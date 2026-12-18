registerDocument("/reliability/locks", {
  ko: `<p><code>@nestjs/locks</code>은 예정된 작업 또는 다른 코드, 한 번에 하나의 인스턴스에서, 공유 저장소에서 애플리케이션의 모든 인스턴스를 검사 임대.</p>
<p>고양이 음식과 공급을위한 온라인 상점은 <code>@nestjs/schedule</code>과 함께 두 가지 예약 된 작업을 실행합니다. 매일 밤 02:00 내보내기은 회계 시스템에 일 청구서를 보내, 모든 5 분은 재구성은 전체 재고 수를 창고에 묻고 제품 테이블에 작성합니다. 두 가지 모두 하나의 인스턴스에서 작동합니다. 프로덕션에서 주문 API는 세 가지에서 실행되며 <code>@nestjs/schedule</code>은 각 <code>@Cron()</code>를 각각 불에 웁니다.</p>
<ul>
<li>회계 시스템은 매 청구서 3 번마다 기록합니다.</li>
<li>창고는 5 분마다 세 가지 전체 계산을 요청합니다. 전체 카탈로그를 통해 전체 카운트 페이지, 그리고 월 말까지 5 분 이상 걸립니다, 그래서 다음 진드기는 첫 번째 카운트를 시작, 그 후 세 번째.</li>
</ul>
<p>보통 수정은 구멍이 있습니다. <code>RUN_JOBS=true</code> 인스턴스는 롤링 배포가 2 분 동안 두 가지가있을 때까지 작동하며 작업 인스턴스는 죽는 것입니다. 작업의 상단에 Redis의 <code>SET NX</code> 키는 키의 TTL보다 더 긴 홀더가 일시 정지 - 세계 쓰레기 수집 또는 네트워크 파티션 뒤에 : 또 다른 인스턴스는 키가 걸립니다, 첫 번째는 여전히 그것을 보유하는 그것의 실행 완화를 완료 할 때. 두 작가는 다시, 그리고 알 수 없습니다. <code>waitForCompletion: true</code> on <code>@Cron()</code>는 하나에, 그 자체를 겹쳐 쌓이는 일을 멈추고 있습니다.</p>
<p><code>@nestjs/locks</code>은 한 가지 인스턴스가 붙은 작업으로 전환합니다. 보유자는 갱신을 유지하면서 모든 인스턴스 공유 저장소에서 확인됩니다. 두 개의 데코레이터는 예정된 직업, <code>@OnOneInstance()</code> 및 <code>@WithoutOverlapping()</code>에 넣었습니다. Laravel의 <code>onOneServer()</code> 및 <code>withoutOverlapping()</code>의 정신. 그(것)들의 밑에 분배된 자물쇠는 또한, 2개의 것와 더불어 자물쇠가 신뢰될 필요가 있을 것을 가지고 갈 수 있습니다: 임대가 잃을 때 낙관하는 <code>AbortSignal</code>, 열쇠의 각 취득과 성장하는 검술 토큰, 그래서 그것의 임대료를 거부될 수 있는 홀더에서 쓰기. 리더 선거는 리더가 삶과 같은 임대입니다.</p>
<p>이 튜토리얼에서, 당신은 저장소에 추가 할 것이다, PostgreSQL과 Drizzle:</p>
<ul>
<li>중복 실행을 테스트, 에 세 가지 인스턴스의 앱.</li>
<li>애플리케이션의 데이터베이스의 테이블에 잠금을 유지.</li>
<li>인스턴스가 죽을 때, 한 인스턴스에서 각 작업을 실행합니다.</li>
<li>긴 재고 수를 overlapping 자체에서 유지하십시오.</li>
<li>주식을 담그기, 그래서 일시적인 인스턴스는 더 신선한 계산을 덮지 않을 수 있습니다.</li>
<li>관리자 엔드포인트에서 손으로 내보내기을 실행, 결코 예정된 실행에 따라.</li>
<li>Redis에서 잠금을 유지 대신.</li>
<li>창고의 경고 피드를 하나에 붙일 경우, 리더 선거.</li>
</ul>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/locks</code></pre>
<h2 id="see-the-problem">자주 묻는 질문</h2>
<p>이것은 튜토리얼의 앞에 신청입니다. 야간 내보내기은 송장이 없는 각 두 주문이, 배치를 업로드하고, 배치 ID를 가진 순서를 표합니다:</p>
<pre data-lang='typescript title="invoices/invoice-export.job.step-1"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Cron } from '@nestjs/schedule';
import { and, eq, inArray, isNull } from 'drizzle-orm';
import type { Database } from '../database/drizzle.js';
import { orders } from '../database/schema.js';
import { AccountingClient } from './accounting.client.js';

@Injectable()
export class InvoiceExportJob {
  private readonly logger = new Logger(InvoiceExportJob.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly accountingClient: AccountingClient,
  ) {}

  @Cron(process.env.INVOICE_EXPORT_CRON ?? '0 2 * * *', { name: 'invoice-export', timeZone: 'Europe/Warsaw' })
  async exportInvoices() {
    // Every placed order without an invoice, not "yesterday's orders": a night
    // the export didn't run is caught up the next night.
    const pending = await this.db
      .select()
      .from(orders)
      .where(and(eq(orders.status, 'placed'), isNull(orders.invoicedAt)))
      .orderBy(orders.placedAt);
    if (pending.length === 0) {
      return;
    }

    const batch = await this.accountingClient.uploadInvoices(
      pending.map((order) =&gt; ({
        orderId: order.id,
        userId: order.userId,
        total: order.total,
        placedAt: order.placedAt.toISOString(),
      })),
    );
    await this.db
      .update(orders)
      .set({ invoicedAt: new Date(), invoiceBatch: batch.batchId })
      .where(inArray(orders.id, pending.map((order) =&gt; order.id)));
    this.logger.log(\`Exported \${pending.length} invoices in batch \${batch.batchId}\`);
  }
}</code></pre>
<p>회계 시스템은 모든 일괄 처리가 수신되므로 두 번 업로드 된 일괄 처리가 두 번 기록됩니다. 재구성은 계산을위한 창고를 요청하고 작성합니다.</p>
<pre data-lang='typescript title="inventory/stock-reconciliation.job.step-1"'><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { StockRepository } from './stock.repository.step-1.js';
import { WarehouseClient } from './warehouse.client.js';

@Injectable()
export class StockReconciliationJob {
  private readonly logger = new Logger(StockReconciliationJob.name);

  constructor(
    private readonly warehouseClient: WarehouseClient,
    private readonly stockRepository: StockRepository,
  ) {}

  @Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
  async reconcileStock() {
    const counts = await this.warehouseClient.stockCounts();
    const written = await this.stockRepository.writeStock(counts);
    this.logger.log(\`Reconciled stock for \${written} products\`);
  }
}</code></pre>
<p>cron expressions는 기본적으로 실제 일정과 함께 환경에서 온다, 그래서 테스트 및 시험은 섹션을 가속화 할 수 있습니다 또는 꺼낼 수 있습니다. <code>AccountingClient</code>과 <code>WarehouseClient</code>는 두 개의 외부 시스템에 서 있습니다. 각 계산은 무엇을 할 수 있는지. 데이터베이스는 <code>app.module.ts</code>에서 <code>DrizzleModule</code>에 등록하고 <code>@InjectDrizzle()</code>로 주입 된 애플리케이션입니다. <a href="#/reliability/locks#try-it">↗ Try it</a></p>
<blockquote>
<p><strong>Hint</strong> 자습서는 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서, 유효성 검사 스코마를 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드, 그래서 누락 된 변수는 처음 요청보다 시작시 애플리케이션을 중지하고 <code>ConfigService</code>의 값을 읽습니다.</p>
</blockquote>
<p>아무것도 바꾸기 전에, 문제를 증명합니다. 테스트는 하나의 프로세스에서 애플리케이션의 세 가지 인스턴스를 시작합니다. 하나의 데이터베이스 (PostgreSQL <a href="https://pglite.dev">PGlite</a>와 처리, 또는 PostgreSQL 서버 하나가 구성 될 때), 그리고 <code>@nestjs/schedule</code>의 자신의 레지스트리를 통해 그들 각각 일정을 불, 방법 02:00 할 것이다 :</p>
<pre data-lang='typescript title="test/step-1.duplicate-runs.e2e-spec"'><code>describe.each(targets)('three instances with plain @Cron() jobs, on %s', (_, target) =&gt; {
  let database: TestDatabase;
  let accounting: FakeAccounting;
  let warehouse: FakeWarehouse;
  let instances: TestingModule[];
  let logger: CapturingLogger;

  beforeEach(async (context) =&gt; {
    if (!target) {
      return context.skip();
    }
    database = await openDatabase(target, 'locks_step_1');
    accounting = new FakeAccounting();
    warehouse = new FakeWarehouse();
    logger = new CapturingLogger();
    instances = [];
    for (let i = 0; i &lt; 3; i++) {
      instances.push(await startInstance({ database, module: StepOneApp, accounting, warehouse, logger }));
    }
  });
  afterEach(async () =&gt; {
    for (const app of instances ?? []) {
      await app.close();
    }
    await database?.close();
  });

  /**
   * 02:00: every instance's scheduler fires the job, through @nestjs/schedule's own
   * callback (which doesn't wait for the job to finish).
   */
  const tick = (name: string) =&gt;
    Promise.all(instances.map((app) =&gt; app.get(SchedulerRegistry).getCronJob(name).fireOnTick()));

  it('records every invoice three times', async () =&gt; {
    await tick('invoice-export');
    await until(() =&gt; logger.matching('Exported 3 invoices').length === 3);
    const orders = ['ord_1001', 'ord_1002', 'ord_1004'];
    expect(booked(accounting)).toEqual([orders, orders, orders]);
    // The orders point at whichever batch wrote last; the accounting system has all three.
    const rows = await database.query&lt;{ invoice_batch: string }&gt;(
      "SELECT DISTINCT invoice_batch FROM orders WHERE status = 'placed'",
    );
    expect(rows).toHaveLength(1);
  });

  it('asks the warehouse for three full counts every five minutes', async () =&gt; {
    await tick('stock-reconciliation');
    await until(() =&gt; logger.matching('Reconciled stock').length === 3);
    expect(warehouse.counts).toBe(3);
  });
});</code></pre>
<p>세 개의 배치, 각각 동일한 세 <code>orders</code>, 세 개의 전체 카운트. <code>orders</code> 테이블은 그 후 미세 보인다, 모든 주문은 호출 할 때까지 왜이가 비극적으로 간다는 일괄 ID가 있습니다.</p>
<h2 id="keep-locks-in-your-database">데이터베이스에서 잠금을 유지</h2>
<p><code>@nestjs/locks</code>은 즉시 <code>LocksModule</code>를 가져올 때, in-memory 저장소에 작동합니다. 즉, 하나의 프로세스에서 호출기를 제외하고 : 세 개의 인스턴스는 각각 자신의 것을 가지고, 모든 세는 ""잠금, 아무것도 변경하지 않습니다. 자물쇠는 각 인스턴스 공유를 저장해야하며 패키지는 하나 발송하지 않습니다. 그것은 계약, <code>LockStore</code> 인터페이스를 정의하고, 당신은 데이터베이스와 애플리케이션의 프로바이더에서 그것을 이미 가지고.</p>
<p>두 번 저장 : 먼저 PostgreSQL에 Drizzle, <a href="#/data/drizzle">@nestjs/drizzle</a>을 통해 등록 <code>pg</code> 드라이버, 튜토리얼의 경로이며, 그 다음, 섹션의 끝에서 "TypeORM"에서, ORM이 TypeORM 인 애플리케이션에 대한 동일한 상점. 두 개 중 하나를 가져 오거나 Redis 상점과 Redis의 잠금을 유지하십시오. 드리 즐로, 자물쇠는 열쇠 당 1개의 줄입니다: <a href="#/reliability/locks#the-store-on-redis">↗ the store on Redis</a></p>
<pre data-lang='typescript title="database/schema.ts"'><code>// The locks, read and written by DrizzleLockStore: one row per lock key.

export const locks = pgTable('locks', {
  key: text('key').primaryKey(),
  /** The holder's id; null once released. */
  owner: text('owner'),
  fencingToken: bigint('fencing_token', { mode: 'number' }).notNull(),
  /** On the database's clock: every instance agrees on it. */
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
});

/** Fencing tokens for every key: a sequence never goes back, so they only grow. */
export const locksFencingTokenSeq = pgSequence('locks_fencing_token_seq');</code></pre>
<p>drizzle-kit는 마이그레이션을 작성합니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=locks
$ npx drizzle-kit migrate</code></pre>
<pre data-lang='sql title="drizzle/0002_locks.sql"'><code>CREATE SEQUENCE "public"."locks_fencing_token_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--&gt; statement-breakpoint
CREATE TABLE "locks" (
	"key" text PRIMARY KEY NOT NULL,
	"owner" text,
	"fencing_token" bigint NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);</code></pre>
<p>계약에는 세 가지 방법이 있으며, 각각 잠금 키와 <code>owner</code>을 먼저 취합니다. 임의의 ID 패키지는 각 인수에 대한 그리기입니다. 기간은 전체 밀리 초에 도착합니다.</p>
<ul>
<li><code>acquire(key, owner, ttl)</code>는 라이브 잠금이 그것을 보유하지 않는 경우 열쇠를 취하고 잠금의 검술 토큰을 반환하거나 키가 찍는 것을보고합니다. 그것은 원자이어야한다 : 동시 통화의 수의, 정확히 하나의 승리 할 수 있다.</li>
<li><code>renew(key, owner, ttl)</code>은 심박가져오기니다. <code>owner</code>가 여전히 열쇠에 살아있는 자물쇠를 보유하고 있다면 <code>ttl</code>에 expiry를 이동합니다. 패키지는 잠금이 개최되는 동안 모든 <code>ttl / 3</code>를 호출합니다.</li>
<li><code>release(key, owner)</code>는 잠금을 다시 제공, <code>owner</code> 여전히 그것을 보유 하는 경우.</li>
</ul>
<p>"<code>owner</code>이 여전히 그것을 보유하면"는 동일한 진술에서 검사해야 합니다. 먼저 별도의 읽음에서 체크 아웃하면, 이륙은 사이에 끼울 수 있습니다. 그리고 저장은 <code>ttl</code>를 자신의 시계로 측정하므로, 모든 인스턴스는 잠금이 그들의 시계가 말하는 것을 만료했을 때에 동의합니다. Drizzle로, 그것은 1개의 상태 삽입 및 2개의 상태 갱신입니다:</p>
<pre data-lang='typescript title="database/drizzle-lock.store"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import { and, eq, gt, sql } from 'drizzle-orm';
import type { Database } from './drizzle.js';
import { locks } from './schema.js';

/** \`ttl\` from now, on the database's clock. */
const expiresIn = (ttl: number) =&gt; sql\`clock_timestamp() + \${ttl} * interval '1 millisecond'\`;

/** The lock on \`key\`, if \`owner\` still holds it: the compare-and-set of renew() and release(). */
const heldBy = (key: string, owner: string) =&gt;
  and(eq(locks.key, key), eq(locks.owner, owner), gt(locks.expiresAt, sql\`clock_timestamp()\`));

@Injectable()
export class DrizzleLockStore implements LockStore {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    // One statement: insert the lock, or take over a released or expired one. Of any number
    // of concurrent callers, one inserts or updates the row; the others find it held.
    const [row] = await this.db
      .insert(locks)
      .values({ key, owner, fencingToken: sql\`nextval('locks_fencing_token_seq')\`, expiresAt: expiresIn(ttl) })
      .onConflictDoUpdate({
        target: locks.key,
        // nextval() here runs after the row is locked: a later holder always gets a
        // greater token than the one before it. The row's own token is the floor, so a
        // sequence that went back (a restore, a failover) can't hand a key an old token.
        set: {
          owner,
          fencingToken: sql\`greatest(nextval('locks_fencing_token_seq'), \${locks.fencingToken} + 1)\`,
          expiresAt: expiresIn(ttl),
        },
        setWhere: sql\`\${locks.owner} is null or \${locks.expiresAt} &lt;= clock_timestamp()\`,
      })
      .returning({ fencingToken: locks.fencingToken });
    return row ? { acquired: true, fencingToken: row.fencingToken } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    const rows = await this.db
      .update(locks)
      .set({ expiresAt: expiresIn(ttl) })
      .where(heldBy(key, owner))
      .returning({ key: locks.key });
    return rows.length === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    // Keep the row, so the next acquire() always takes the update path above, whose token is
    // drawn after the row is locked.
    const rows = await this.db
      .update(locks)
      .set({ owner: null })
      .where(heldBy(key, owner))
      .returning({ key: locks.key });
    return rows.length === 1;
  }
}</code></pre>
<p>이 상점에 대한 몇 가지 사항 :</p>
<ul>
<li><code>acquire()</code>은 하나의 문입니다. 삽입은 행이 없는 열쇠를 이깁니다; <code>ON CONFLICT DO UPDATE</code>는 풀어 놓이거나 만료된 것을 가지고 갑니다, 그리고 그것을 잠긴 후에 <code>WHERE</code>가 행에 대하여 <code>WHERE</code>가 다시 검사합니다. 같은 열쇠를 경주하는 많은 콜걸의, 하나는 줄을 뒤로 얻고 나머지는 아무것도 얻을 수 없습니다. <code>SELECT</code>는 <code>INSERT</code>에 따라 몇 가지를 수 있습니다.</li>
<li>검술 토큰은 순서에서, 선 자물쇠 후에 문 안쪽에 그려집니다. 순서가 다시 간다, 그래서 키의 모든 인수는 출시와 만료에 걸쳐, 한보다 더 큰 토큰을 얻을. 그것은 틈이있어, 인종을 잃은 콜러가 여전히 가치를 소비; 그것은 중요하지 않습니다. <code>greatest()</code>은 다음의 층을 소유 한 토큰을 만듭니다. 순서가 다시 이동하면 ( 백업에서 복원, lagged 복제에 실패), 키가 여전히 전에 가지고 토큰을 얻을 수 없습니다. 쓰기를 담은 것은 토큰이 무엇인지 보여줍니다. <a href="#/reliability/locks#fence-the-writes">↗ Fence the writes</a></li>
<li><code>release()</code>은 행을 유지하고 소유자를 명확하게, 그래서 다음 취득은 항상 업데이트 경로를 걸립니다. 삭제로, 초기에 토큰을 인출 한 삽입은 나중에 홀더가 이미 출시 한 후 키를 이길 수 있으며 더 작은 토큰을 손.</li>
<li><strong>clock_timestamp()</strong>, <code>now()</code>: <code>now()</code>는 거래 시작 시간이며, 자물쇠의 만료가 달려서는 안됩니다.</li>
<li>왜 테이블과 <code>pg_advisory_lock()</code>: 자문 자물쇠는 회의에 경계가, 그래서 홀더는 전체적인 중요한 섹션를 위한 수영장에서 검사된 1개의 연결을 지키는 것이, 그 연결 하락이, 그것을 새롭게 할 수 없을 때 알고 없는 자물쇠를 잃을 것입니다, 그리고 파 홀더를 위해 expiry 및 검술 토큰을 얻는 아무 폭발도 없습니다. 모든 것을 가지고, 어떤 풀을 통해.</li>
</ul>
<p>패키지는 테스트 스위트로 계약을 발송하므로, 저장소를 다시 시도할 수 있습니다. <code>lockStoreContract()</code>은 테스트 런너의 경우를 반환하고 <code>concurrent: true</code>는 레이스를 추가합니다.</p>
<pre data-lang='typescript title="test/step-2.drizzle-lock-store.e2e-spec"'><code>describe('DrizzleLockStore on PGlite, the LockStore contract', () =&gt; {
  const client = new PGlite();
  const db = drizzlePglite({ client }) as unknown as Database;
  beforeAll(() =&gt; migratePglite(db as never, { migrationsFolder }));
  afterAll(() =&gt; client.close());

  // The concurrency cases run too; with one connection, PGlite runs them one statement at a time.
  const cases = lockStoreContract(() =&gt; new DrizzleLockStore(db, new LocksStorage()), { concurrent: true });
  for (const c of cases) {
    it(c.name, c.run);
  }
});</code></pre>
<p>예를 들어, PostgreSQL 서버와 같은 스위트를 실행하고 20 연결과 32 경주 칭호, 문이 정말 오버랩을 감독합니다. 프로덕션에서 실행한 PostgreSQL 버전에서 CI에서 그 방법을 실행하십시오.</p>
<p>이제 모듈과 저장을 등록하고, 애플리케이션의 <code>DrizzleModule</code> 옆에. 상점은 일반 프로바이더입니다; 그것의 생성기 등록, 그래서 구성 할 아무것도 없다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { LocksModule } from '@nestjs/locks';
import { ScheduleModule } from '@nestjs/schedule';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DrizzleLockStore } from './database/drizzle-lock.store.js';
import * as schema from './database/schema.js';
import { InventoryModule } from './inventory/inventory.module.js';
import { InvoicesModule } from './invoices/invoices.module.js';

@Module({
  imports: [
    // A pg pool on DATABASE_URL, closed in onApplicationShutdown(), after running jobs
    // finished and handed their locks back. The jobs and the store inject it with @InjectDrizzle().
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    InvoicesModule,
    InventoryModule,
  ],
  providers: [DrizzleLockStore],
})
export class AppModule {}</code></pre>
<p><code>LocksModule.forRoot()</code>은 <code>ttl</code> (기본값은 <code>'30s'</code>입니다. 갱신하지 않고 얼마나 긴 자물쇠 생활, 그래서 얼마나 빨리 또 다른 인스턴스가 충돌 후 걸립니다), <code>storeTimeout</code> (기본값이 <code>'10s'</code>입니다. 실패하기 전에 각 상점 통화를 기다리는 방법, 그래서 응답을 중지하는 저장소는 작업을 걸 수 없습니다, 요청 또는 종료), <code>clock</code> 테스트, <code>allowInMemoryStorage</code>에 대 한. <code>forRootAsync()</code>는 공장에서 동일한 옵션을 걸립니다. 모듈은 글로벌이므로 <code>Locks</code>, <code>LocksContext</code>, <code>LocksStorage</code>은 모두 사용할 수 있습니다. 초기화할 때, 저장을 사용하도록 합니다.</p>
<pre data-lang="bash"><code>[Nest] 1270  - 09/24/2026, 9:44:02 AM     LOG [LocksModule] LocksStorage: DrizzleLockStore</code></pre>
<p>등록된 것은 없습니다. <code>InMemoryLockStore</code> 라인명과 그 의미는 무엇인가. <code>NODE_ENV=production</code> 및 등록하지 않고 애플리케이션은 시작되지 않습니다. 메모리에서 모든 인스턴스는 동일한 잠금을 가지고 동일한 작업을 실행합니다.</p>
<pre data-lang="bash"><code>Error: LocksStorage: no LockStore is registered, and NODE_ENV is "production": in memory, a lock only excludes callers in this process, so every instance of the app would take the same lock and run the same job. Implement LockStore in a provider that injects LocksStorage and calls \`storage.registerSource(this)\` in its constructor, or set \`allowInMemoryStorage: true\` in the LocksModule options to run in memory anyway (one instance).</code></pre>
<p><strong>TypeORM으로</strong> ORM은 TypeORM과 동일한 테이블과 순서에 있는 동일한 상점. Drizzle은 튜토리얼의 경로에 머물 : 위의 하나 대신이 상점을 가져 가라, 그 옆에. 테이블은 엔티티티티티이며, 각 열은 TypeORM CLI를 주므로, 이는 데코레이터 메타데이터없이로드하여 애플리케이션으로 동일한 스키마를 참조하십시오.</p>
<pre data-lang='typescript title="typeorm/lock.entity"'><code>import { Column, Entity, PrimaryColumn } from 'typeorm';

// The locks table, read and written by TypeOrmLockStore: the same table as the Drizzle
// schema in src/database/schema.ts. Every column states its type, so the entity loads the
// same with or without emitted decorator metadata (the TypeORM CLI runs it through tsx,
// which emits none).

@Entity('locks')
export class LockEntity {
  @PrimaryColumn({ type: 'text' })
  key: string;

  /** The holder's id; null once released. */
  @Column({ type: 'text', nullable: true })
  owner: string | null;

  /** Drawn from locks_fencing_token_seq, which the migration creates. \`pg\` returns a bigint as a string. */
  @Column({ type: 'bigint', name: 'fencing_token' })
  fencingToken: string;

  /** On the database's clock: every instance agrees on it. */
  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}</code></pre>
<p>TypeORM CLI 및 <code>TypeOrmModule</code>은 데이터 소스 파일에서 옵션의 한 세트를 공유합니다.</p>
<pre data-lang='typescript title="typeorm/data-source.ts"'><code>import { DataSource, type DataSourceOptions } from 'typeorm';
import { LockEntity } from './lock.entity.js';
import { Locks1790321710846 } from './migrations/1790321710846-Locks.js';

/** What the application's TypeOrmModule and the TypeORM CLI share. */
export const dataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [LockEntity],
  migrations: [Locks1790321710846],
} satisfies DataSourceOptions;

// The TypeORM CLI's data source: \`migration:generate\` compares the entities with this database.
export default new DataSource(dataSourceOptions);</code></pre>
<p>기존 마이그레이션 적용 데이터베이스에 대해 조직에서 마이그레이션을 생성하십시오. CLI는 데이터 소스 파일에 대한 TypeScript 로더를 필요로 합니다. 이 사용 <code>tsx</code>:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Locks -d src/typeorm/data-source.ts --pretty
Migration /store/src/typeorm/migrations/1790321710846-Locks.ts has been generated successfully.</code></pre>
<p>TypeORM은 순서에 대한 엔티티티가 없습니다. 마이그레이션은 테이블을 혼자서 작성합니다. 테이블 앞에 서열을 추가하고 <code>down()</code>에서 드롭하십시오.</p>
<pre data-lang='typescript title="typeorm/migrations/1790321710846-Locks.ts"'><code>import { MigrationInterface, QueryRunner } from "typeorm";

export class Locks1790321710846 implements MigrationInterface {
    name = 'Locks1790321710846'

    public async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
        // Added by hand: TypeORM has no entity for a sequence, so the CLI doesn't generate it.
        await queryRunner.query(\`
            CREATE SEQUENCE "locks_fencing_token_seq"
        \`);
        await queryRunner.query(\`
            CREATE TABLE "locks" (
                "key" text NOT NULL,
                "owner" text,
                "fencing_token" bigint NOT NULL,
                "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL,
                CONSTRAINT "PK_c6e1e10d298aec42ba087dd57e5" PRIMARY KEY ("key")
            )
        \`);
    }

    public async down(queryRunner: QueryRunner): Promise&lt;void&gt; {
        await queryRunner.query(\`
            DROP TABLE "locks"
        \`);
        await queryRunner.query(\`
            DROP SEQUENCE "locks_fencing_token_seq"
        \`);
    }

}</code></pre>
<p><code>migrations</code> 데이터 소스 목록에서. 적용하고, 그 엔티티티티 및 데이터베이스가 동의하는 것을 확인합니다. 체크는 순서도 비교하지 않습니다, 그래서 당신이 추가 한 것은 변경으로 계산하지 않습니다:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:run -d src/typeorm/data-source.ts
$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Check -d src/typeorm/data-source.ts --check
No changes in database schema were found</code></pre>
<p>이제 상점은, 같은 규칙 아래 Drizzle 한:</p>
<pre data-lang='typescript title="typeorm/typeorm-lock.store"'><code>import { Injectable } from '@nestjs/common';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import { DataSource } from 'typeorm';
import { LockEntity } from './lock.entity.js';

/** \`ttl\` from now, on the database's clock. */
const EXPIRES_IN = "clock_timestamp() + :ttl * interval '1 millisecond'";

/** The lock on \`key\`, if \`owner\` still holds it: the compare-and-set of renew() and release(). */
const HELD_BY = 'key = :key AND owner = :owner AND expires_at &gt; clock_timestamp()';

@Injectable()
export class TypeOrmLockStore implements LockStore {
  constructor(
    private readonly dataSource: DataSource,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    // One statement: insert the lock, or take over a released or expired one. It is SQL
    // because the takeover draws its token from the locked row, which orUpdate() can't
    // express: it sets each column from EXCLUDED, whose nextval() ran before the row lock.
    const rows: { fencing_token: string }[] = await this.dataSource.query(
      \`INSERT INTO locks (key, owner, fencing_token, expires_at)
       VALUES ($1, $2, nextval('locks_fencing_token_seq'), clock_timestamp() + $3 * interval '1 millisecond')
       ON CONFLICT (key) DO UPDATE SET
         owner = EXCLUDED.owner,
         fencing_token = greatest(nextval('locks_fencing_token_seq'), locks.fencing_token + 1),
         expires_at = clock_timestamp() + $3 * interval '1 millisecond'
       WHERE locks.owner IS NULL OR locks.expires_at &lt;= clock_timestamp()
       RETURNING fencing_token\`,
      [key, owner, ttl],
    );
    const [row] = rows;
    // \`pg\` returns a bigint as a string; the package takes the token as a number.
    return row ? { acquired: true, fencingToken: Number(row.fencing_token) } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    const { affected } = await this.dataSource
      .createQueryBuilder()
      .update(LockEntity)
      .set({ expiresAt: () =&gt; EXPIRES_IN })
      .where(HELD_BY, { key, owner, ttl })
      .execute();
    return affected === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    // Keep the row, so the next acquire() always takes the update path above, whose token is
    // drawn after the row is locked.
    const { affected } = await this.dataSource
      .createQueryBuilder()
      .update(LockEntity)
      .set({ owner: null })
      .where(HELD_BY, { key, owner })
      .execute();
    return affected === 1;
  }
}</code></pre>
<ul>
<li><code>acquire()</code>은 SQL로 작성된 한 문이며 <code>dataSource.query()</code>를 통해 작성되었습니다. 삽입 쿼리 빌더의 <code>orUpdate()</code>는 <code>ON CONFLICT DO UPDATE</code>를 <code>overwriteCondition</code> 옵션에서 <code>WHERE</code>로 작성하지만 <code>EXCLUDED</code>에서 각 열을 설정합니다. 토큰은 한 번 삽입이 잠겨지기 전에 수행 될 것입니다. 나중에 키의 홀더가 이미 통과 할 수 있습니다. SQL은 <code>SET</code>에서, 행 자물쇠 후에, 드리 노즐 저장소가 행합니다.</li>
<li><code>renew()</code> 및 <code>release()</code>는 <code>WHERE</code>의 소유자와 expiry를 가진 업데이트 쿼리 빌더이며 <code>affected</code>를 읽습니다. <code>save()</code>가 아니라 <code>findOneBy()</code>이 먼저 없습니다. 쓰기 전에 읽은 것은 간에서 테이크 오버 슬립을합니다.</li>
<li>토큰은 <code>Number()</code>로 변환됩니다. <code>pg</code>는 문자열로 <code>bigint</code> 열을 반환하고 패키지는 문자열 토큰을 거부합니다.</li>
<li>Drizzle 저장소의 장소에 그것을 사용: <code>TypeOrmModule.forRoot(dataSourceOptions)</code> <code>AppModule</code>, 그리고 <code>TypeOrmLockStore</code> 대신 <code>DrizzleLockStore</code>. 그것은 <code>TypeOrmModule</code> 제공 <code>DataSource</code>를 주입, 및 시작 라인 이름 <code>TypeOrmLockStore</code>.</li>
</ul>
<p>계약 스위트는 합의한 경우와 함께 변경되지 않습니다. TypeORM은 <code>pg</code>을 통해 연결되므로 스위트는 PostgreSQL 서버를 필요로 하며, 1개가 없는 건너뛰기 때문에 됩니다. 3개의 케이스는 키의 토큰이 순서가 뒤로 갔다가, 그 조직과 마이그레이션은 (<code>migration:generate --check</code> 체크가 무엇인지), 그리고 그 저장은 모듈에서 제공될 때 자체를 등록한다.</p>
<pre data-lang='typescript title="test/typeorm-lock.store.e2e-spec"'><code>/**
 * TypeOrmLockStore against the package's contract suite (\`@nestjs/locks/testing\`), on
 * PostgreSQL (the server in SQL_TEST_PG_URL, else a throwaway local cluster; see
 * test-support/postgres.ts), with the migration the TypeORM CLI generated. A pool, so the
 * concurrency cases race for real. Skipped, with the reason, without a server.
 */
import { Logger } from '@nestjs/common';
import { LocksModule, LocksStorage } from '@nestjs/locks';
import { lockStoreContract } from '@nestjs/locks/testing';
import { Test } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { startPostgres } from '../../../test-support/postgres.js';
import { dataSourceOptions } from '../src/typeorm/data-source.js';
import { TypeOrmLockStore } from '../src/typeorm/typeorm-lock.store.js';

const { postgres, reason } = await startPostgres();
afterAll(() =&gt; postgres?.stop());

describe.skipIf(!postgres)(\`TypeOrmLockStore on PostgreSQL\${postgres ? '' : \` (skipped: \${reason})\`}\`, () =&gt; {
  let dataSource: DataSource;
  let url: string;

  beforeAll(async () =&gt; {
    url = await postgres!.createDatabase('locks_typeorm_store');
    dataSource = await new DataSource({ ...dataSourceOptions, url, poolSize: 20 }).initialize();
    await dataSource.runMigrations();
  });
  afterAll(() =&gt; dataSource?.destroy());

  describe('the LockStore contract', () =&gt; {
    // The expiry cases wait in real time: the store reads the database's clock.
    const cases = lockStoreContract(() =&gt; new TypeOrmLockStore(dataSource, new LocksStorage()), { concurrent: { callers: 32 } });
    for (const c of cases) {
      it(c.name, c.run);
    }
  });

  it("keeps a key's tokens growing after the sequence went back (a restore, a failover to a lagging replica)", async () =&gt; {
    const store = new TypeOrmLockStore(dataSource, new LocksStorage());
    const key = \`reset-\${Date.now()}\`;
    await dataSource.query("SELECT setval('locks_fencing_token_seq', 1000)");
    const before = await store.acquire(key, 'a', 5_000);
    expect(before.acquired).toBe(true);
    expect(await store.release(key, 'a')).toBe(true);
    await dataSource.query('ALTER SEQUENCE locks_fencing_token_seq RESTART WITH 1');
    const after = await store.acquire(key, 'b', 5_000);
    expect(after.acquired).toBe(true);
    expect((after as { fencingToken: number }).fencingToken).toBeGreaterThan((before as { fencingToken: number }).fencingToken);
  });

  it('has a migration that matches the entity (what \`migration:generate --check\` checks)', async () =&gt; {
    const { upQueries } = await dataSource.driver.createSchemaBuilder().log();
    expect(upQueries.map((query) =&gt; query.query)).toEqual([]);
  });

  it('registers itself when provided in a module', async () =&gt; {
    const log = vi.spyOn(Logger.prototype, 'log').mockImplementation(() =&gt; {});
    const app = await Test.createTestingModule({
      imports: [TypeOrmModule.forRoot({ ...dataSourceOptions, url }), LocksModule.forRoot()],
      providers: [TypeOrmLockStore],
    }).compile();
    await app.init();
    try {
      expect(app.get(LocksStorage).source).toBe(app.get(TypeOrmLockStore));
      expect(log).toHaveBeenCalledWith('LocksStorage: TypeOrmLockStore');
    } finally {
      log.mockRestore();
      await app.close();
    }
  });
});</code></pre>
<blockquote>
<p>Prisma를 사용 하 여? 튜토리얼 후, 상점이 보장해야하는 것을 나열하고 Prisma가 원자 방법을 표현하는 방법. 같은 경우의 상점을 테스트합니다. <a href="#/reliability/locks#the-store-contract">↗ The store contract</a></p>
</blockquote>
<h2 id="run-each-job-on-one-instance">각 작업을 한 인스턴스에 실행합니다.</h2>
<p><code>@OnOneInstance()</code>을 <code>@Cron()</code>에 두 가지 작업에 추가하십시오.</p>
<pre data-lang='typescript title="invoices/invoice-export.job.step-3"'><code>import { OnOneInstance } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';</code></pre>
<pre data-lang='typescript title="invoices/invoice-export.job.step-3"'><code>@Cron(process.env.INVOICE_EXPORT_CRON ?? '0 2 * * *', { name: 'invoice-export', timeZone: 'Europe/Warsaw' })
@OnOneInstance({ key: 'invoices:nightly-export' })
async exportInvoices() {</code></pre>
<pre data-lang='typescript title="inventory/stock-reconciliation.job.step-3"'><code>@Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
@OnOneInstance({ key: 'inventory:stock-reconciliation' })
async reconcileStock() {</code></pre>
<p>즉 전체적인 변화입니다. 그것은 무엇을:</p>
<ul>
<li>스케줄러가 작업을 불이행한 첫 번째 인스턴스는 <code>:owner</code> 스프릭스의 키가 끝난 후, 작업의 임대를 취하고 <code>ttl / 3</code>를 갱신하는 것을 계속합니다. 이 진드기를 실행하고 모든 진드기를 후에 실행합니다.</li>
<li>다른 인스턴스에서, 진드기는 건너 뛰는: 호출은 방법을 실행하지 않고 해결, 디버그 라인은 왜 말한다, 그리고 <code>LocksEvents.jobSkips$</code>는 그것을보고 (<a href="#/reliability/locks#events">이벤트</a>). 아무것도 퀴즈되지 않습니다. 작업의 일정은 일정입니다.</li>
<li>소유자가 죽을 때, 갱신 중지, 임대는 <code>ttl</code> (30 초) 나중에 만료, 그리고 그 진드기가 그 일을 지나는 후 오는 첫 번째 인스턴스. 소유자가 깨끗하게 종료되면 진행중인 실행을 완료하고, 임대를 다시 채우고, 다음 틱은 어디에서도 걸립니다.</li>
<li><strong>데코레이터는 방법을 포장합니다.</strong> <code>@nestjs/schedule</code>은 패치되지 않으며, 그 존재는 알지 못합니다. 탐험가는 래퍼의 <code>@Cron()</code> 메타데이터를 찾아서, 데코레이터 주문 중 하나이며, <code>LocksModule</code>를 요청하는 래퍼를 호출합니다. <code>@Interval()</code> 및 <code>@Timeout()</code> 작업은 같은 방법을 작동, 그래서 방법을 직접 호출합니다.</li>
<li><code>ClassName.methodName</code>의 키 기본값입니다. 두 번 실행하지 않으면 작업을 설정하십시오. 이름이 지정된 클래스 또는 메소드는 기본값을 변경하고, 구출 중에 이전을 배치하고 새로운 인스턴스는 각 작업을 한 번 실행합니다. 두 가지 작업과 동일한 기본 키가 시작에 실패, 그래서 키가 다른 작업의 임대 (<code>&lt;key&gt;:owner</code>) 또는 선거의 열쇠가되는 작업을 수행: 그들은 서로 다르게 제외됩니다.</li>
</ul>
<p>소유권은 목적에 끈적 끈적합니다. 진드기에 대한 인종은 단순하지만 진드기는 즉시 없습니다. 예를 들어의 시계는 밀리 초의 10 개와 다르므로, 각 진드기 잠금은 골목에 의해 실행을 능동화해야 합니다. 빠른 작업은 "ran at" 레코드가 다시 틱을 실행하는에서 래깅 인스턴스를 중지해야 합니다. 진드기 사이에 열린 임대는 그 중 하나가 아니라, 일의 진드기를 실행하는 한 인스턴스의 비용에, 이는 거의 마음이 될 예정.</p>
<p>아무도 실행되지 않는 진드기에 대해? 소유자가 아래로, 틱의 <code>ttl</code>까지 건너 뛰고, 밤 내보내기은 그 30 초에 떨어질 수 있습니다. 미쳤다 진드기는 잡을 수 없습니다 : 작업이 마지막 ran 때 아무것도 기록하지 않습니다. "yesterday's"보다는 모든 작업을 작성합니다. 내보내기은 송장없이 모든 주문이 걸립니다. 그래서 밤이 실행되지 않았으므로 다음 밤을 잡습니다. 재건축은 현재 계산을 작성하므로 놓은 진드기는 staleness의 5 분을 차지합니다. 각을 떼어내는 일은 그 자신의 테이블에 기록한다는 것을 확실히 합니다.</p>
<p>문제, 새로운 작업과 상점과 함께 테스트, 이제는 모든 청구서를 한 번 기록, 그리고 갱신에서 인스턴스를 중지하는 테스트 (그 시계는 여전히, 프로세스가 사망 한 경우) 수로를 보여줍니다: <a href="#/reliability/locks#see-the-problem">↗ See the problem</a></p>
<pre data-lang='typescript title="test/step-3.one-instance.e2e-spec"'><code>it('records every invoice once, and counts the stock once per tick', async () =&gt; {
  const apps = [await start(), await start(), await start()];
  await tick(apps, 'export');
  expect(booked(accounting)).toEqual([['ord_1001', 'ord_1002', 'ord_1004']]);
  await tick(apps, 'reconcile');
  await tick(apps, 'reconcile');
  expect(warehouse.counts).toBe(2);
  expect(logger.matching(/runs on this instance \\(lease "inventory:stock-reconciliation:owner"/)).toHaveLength(1);
  expect(logger.matching('Skipped StockReconciliationJob.reconcileStock: it runs on another instance')).toHaveLength(4);
});</code></pre>
<pre data-lang='typescript title="test/step-3.one-instance.e2e-spec"'><code>it('moves the job to another instance when its owner dies, after ttl', async () =&gt; {
  // A's clock stands still: it stops renewing, as if its process died.
  const crashed = await start({ clock: new ManualLockClock(), ttl: '1s' });
  const survivor = await start({ ttl: '1s' });
  await tick([crashed, survivor], 'export');
  expect(booked(accounting)).toHaveLength(1);

  await database.query("INSERT INTO orders (id, user_id, items, total, status, placed_at) VALUES ('ord_1005', 'usr_dave', '[]', 999, 'placed', now())");
  expect(await survivor.get(InvoiceExportJob).exportInvoices()).toBeUndefined(); // the lease is still A's
  await sleep(1_200); // the database's clock passes A's lease
  await survivor.get(InvoiceExportJob).exportInvoices();
  expect(booked(accounting)).toEqual([['ord_1001', 'ord_1002', 'ord_1004'], ['ord_1005']]);
});</code></pre>
<p><code>ManualLockClock</code>은 테스트의 패키지의 시계입니다. 그것은 말할 때만 이동합니다. 그 자체 시계에 데이터베이스가 결코 갱신되지 않습니다. <code>ttl</code> 이후에 인스턴스의 잠금을 해제합니다.</p>
<h2 id="dont-let-a-long-run-overlap-itself">Don't 는 긴 실행을 덮지 않습니다.</h2>
<p><code>@OnOneInstance()</code>은 한 인스턴스에 재채화를 넣습니다. 마지막이 여전히 실행되고 일반 <code>@Cron()</code>는 동작하지 않는 동안 다음 카운트를 시작하면 그 인스턴스가 중지되지 않습니다. 한 달에 카운트가 5 분 이상 걸리는 것을 끝내기 때문에 창고는 두 번째 전체 카운트를 얻고, 그 후 3 분. <code>@WithoutOverlapping()</code>를 추가하십시오:</p>
<pre data-lang='typescript title="inventory/stock-reconciliation.job.step-4"'><code>@Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
@OnOneInstance({ key: 'inventory:stock-reconciliation' })
@WithoutOverlapping()
async reconcileStock() {</code></pre>
<p>이제 실행은 같은 키 (하나의 방법 공유에 두 개의 데코레이터)가 끝나는 경우 전체 실행을 위해 그것을 보유, 그것을 갱신, 및 릴리스. 잠금을 찾을 수 틱은 건너 뛰고, 이 인스턴스 또는 다른 어떤: 긴 카운트 중 진드기, 그리고 첫 번째 진드기 실행 후. 실행 충돌이 발생하면, 잠금은 <code>ttl</code> 이후 만료되고 다음 틱이 실행됩니다. <code>@WithoutOverlapping()</code>는 <code>@OnOneInstance()</code>없이 자체에 "모든 인스턴스, 한 번에 실행"을 의미합니다.</p>
<p>테스트는 <code>ManualLockClock</code>에서 두 개의 인스턴스를 구동하며 카운트가 열리고 3 개의 진드기를 통해 시계를 미리 제공합니다.</p>
<pre data-lang='typescript title="test/step-4.without-overlapping.e2e-spec"'><code>it('with @WithoutOverlapping(), every tick during the run is skipped, then the next one runs', async () =&gt; {
  const [owner, other] = [await start(StepFourJob), await start(StepFourJob)];
  const slow = warehouse.pauseNext();
  const first = owner!.reconcileStock();
  await until(() =&gt; warehouse.counts === 1);
  for (let tick = 0; tick &lt; 3; tick++) {
    await clock.advance('5m'); // the run goes on, its locks renewed
    await Promise.all([owner!.reconcileStock(), other!.reconcileStock()]);
  }
  expect(warehouse.counts).toBe(1);
  expect(logger.matching('Skipped StockReconciliationJob.reconcileStock: a run is still in progress')).toHaveLength(3);
  expect(logger.matching('Skipped StockReconciliationJob.reconcileStock: it runs on another instance')).toHaveLength(3);
  slow.resume();
  await first;
  await clock.advance('5m');
  await Promise.all([owner!.reconcileStock(), other!.reconcileStock()]);
  expect(warehouse.counts).toBe(2);
});</code></pre>
<p><code>clock.advance('5m')</code> 화재는 모든 갱신에 따라, 순서, 그리고 각 상점에 도달하기 위하여 기다리는, 그래서 긴 실행의 15 분이 순간을 가지고, 뛰기 자물쇠로 전체 시간 갱신.</p>
<h2 id="fence-the-writes">울타리 쓰기</h2>
<p>임대는 일시적으로 정지할 수 없습니다. 인스턴스 A에 대한 재조합을 가져 가라: 그것은 창고 (사설 kibble : 12)에서 계산을 읽고, 그 후, 정지 - 세계 쓰레기 수집, 스왑, VM 마이그레이션, 디버거. 리뉴얼을 중지합니다. Thirty seconds later the database는 잠금을 해제하고 B는 다음 진드기에 작업을 수행 : 그것은 신선도를 읽습니다 (그녀는 판매되고 발송 된 이후 : 연어 kibble : 9) 그들을 작성합니다. 그런 다음 깨어난다. 그 실행을 완료하고, 쉼 전에 읽을 수 있습니다. 살몬 키블은 12에 돌아와 상점은 세 개의 가방을 판매하지 않습니다.</p>
<p>A는 다음 갱신에 신호 낙관, 데이터베이스가 거부 할 때, 그러나 이미 그 방법에 대한 쓰기는 통해 간다. 임대가 어떻게 되었는지 알아보세요. 보유자는 자체 마감일을 계산합니다. <code>ttl</code>은 마지막 갱신을 받은 상점이 확인된 후에, 저장 전에 처리되는 것을 확인했습니다: 달리는 홀더는 상점의 만료 보다는 나중에 포기하지 않습니다, 그래서 다른 어떤 인스턴스든지 열쇠를 가지고 갈 수 있는 전에 그것의 신호 낙관. 창은 실행되지 않는 홀더에만 존재 (사용, 중지, 그 이벤트 루프 차단): 상점의 expiry에서 다시 실행할 때까지, 여전히 잠금을 보유 믿는다. 글쓰기는 검술 토큰입니다. 키의 모든 인수는 토큰이 이전보다 크며, 기록 된 리소스는 가장 높은 토큰을 유지하고 더 낮은 것을 거부합니다. A의 토큰은 B보다 낮아서, 그래서 늦은 쓰기 업데이트는 아무것도.</p>
<p>제품 테이블은 열을 얻습니다.</p>
<pre data-lang='typescript title="database/schema.ts"'><code>export const products = pgTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  /** In cents. */
  price: integer('price').notNull(),
  inStock: integer('in_stock').notNull(),
  /** The fencing token of the stock reconciliation run that last wrote \`inStock\`. */
  stockFencingToken: bigint('stock_fencing_token', { mode: 'number' }).notNull().default(0),
});</code></pre>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=stock_fencing_token
$ npx drizzle-kit migrate</code></pre>
<pre data-lang='sql title="drizzle/0003_stock_fencing_token.sql"'><code>ALTER TABLE "products" ADD COLUMN "stock_fencing_token" bigint DEFAULT 0 NOT NULL;</code></pre>
<p>저장소는 더 큰 토큰과 달리 달리는 경우에만 계산을 작성하고, 동일한 문에서 토큰을 기록합니다:</p>
<pre data-lang='typescript title="inventory/stock.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, lte } from 'drizzle-orm';
import type { Database } from '../database/drizzle.js';
import { products } from '../database/schema.js';
import type { StockCount } from './warehouse.client.js';

@Injectable()
export class StockRepository {
  constructor(@InjectDrizzle() private readonly db: Database) {}

  /**
   * Writes the counts a reconciliation run read, fenced by the run's token: a product that a
   * newer run (a greater token) already wrote is left alone.
   */
  async writeStock(counts: StockCount[], fencingToken: number): Promise&lt;{ written: number; stale: number }&gt; {
    let written = 0;
    for (const { productId, count } of counts) {
      const rows = await this.db
        .update(products)
        .set({ inStock: count, stockFencingToken: fencingToken })
        .where(and(eq(products.id, productId), lte(products.stockFencingToken, fencingToken)))
        .returning({ id: products.id });
      written += rows.length;
    }
    return { written, stale: counts.length - written };
  }
}</code></pre>
<p>작업은 토큰을 얻고 <code>LocksContext</code>에서 신호가됩니다. <code>@nestjs/schedule</code>는 인수없이 메소드를 호출하므로 <code>AsyncLocalStorage</code>를 통해 모든 서비스에 대해 상황에 따라 달라질 수 있습니다.</p>
<pre data-lang='typescript title="inventory/stock-reconciliation.job"'><code>import { Injectable, Logger } from '@nestjs/common';
import { LocksContext, OnOneInstance, WithoutOverlapping } from '@nestjs/locks';
import { Cron, CronExpression } from '@nestjs/schedule';
import { StockRepository } from './stock.repository.js';
import { WarehouseClient } from './warehouse.client.js';

@Injectable()
export class StockReconciliationJob {
  private readonly logger = new Logger(StockReconciliationJob.name);

  constructor(
    private readonly warehouseClient: WarehouseClient,
    private readonly stockRepository: StockRepository,
    private readonly locksContext: LocksContext,
  ) {}

  @Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
  @OnOneInstance({ key: 'inventory:stock-reconciliation' })
  @WithoutOverlapping()
  async reconcileStock() {
    const { fencingToken, signal } = this.locksContext;
    // Aborts the count if this run loses its lock...
    const counts = await this.warehouseClient.stockCounts({ signal });
    // ...and the token stops a write that slips through anyway.
    const { written, stale } = await this.stockRepository.writeStock(counts, fencingToken!);
    if (stale &gt; 0) {
      this.logger.warn(\`Skipped \${stale} stale stock writes: a newer run (token &gt; \${fencingToken}) wrote those products\`);
    }
    this.logger.log(\`Reconciled stock for \${written} products (fencing token \${fencingToken})\`);
  }
}</code></pre>
<p>토큰은 실행 잠금의 새로운 것, 모든 실행에 대한 더 높은 것. 실행의 잠금 또는 인스턴스의 임대가 손실 될 때 신호 낙관, 그 이유는 손실이 감지 된 방법 <code>LockLostError</code>입니다: 상점은 저장소에 도달하지 않고 갱신을 거부, <code>ttl</code>를 거부. 작업 호출, <code>fetch</code>, 데이터베이스 드라이버, HTTP 클라이언트에 신호를 전달; 실행을 무시하는 작업, 어떤 프로세스에있을 것. 아무것도 죽어.</p>
<p>PostgreSQL에 대한 일시 중지를 재현합니다. 인스턴스 A는 <code>ManualLockClock</code>에서 실행되므로 갱신을 중지합니다. 창고 클라이언트는 A가 읽는 후 A의 카운트가 열립니다. 선반 변경; B는 1.2 초 이상 걸립니다 (테스트 <code>ttl</code>는 1 초입니다) 그리고 연어 kibble을 쓰기 : 9. 그런 다음 계산은 재시작한다 :</p>
<pre data-lang='typescript title="test/step-5.fencing.e2e-spec"'><code>it('without fencing, the paused instance overwrites the fresh count with its stale one', async () =&gt; {
  const { stale, resume } = await pauseAWhileBTakesOver(UnfencedJob);
  resume(); // A wakes up and writes what it read before the pause
  expect(await stale).toBeUndefined();
  expect(await kibble()).toBe(12); // three bags the store doesn't have
});

it("with the run's fencing token, the database refuses the stale write", async () =&gt; {
  const { stale, resume } = await pauseAWhileBTakesOver(StockReconciliationJob);
  resume(); // A wakes up before it noticed it lost its locks, and writes
  expect(await stale).toBeUndefined();
  expect(await kibble()).toBe(9);
  expect(logger.matching(/WARN Skipped 3 stale stock writes: a newer run \\(token &gt; \\d+\\) wrote those products/)).toHaveLength(1);
  const tokens = await database.query&lt;{ stock_fencing_token: string }&gt;('SELECT DISTINCT stock_fencing_token FROM products');
  expect(tokens).toHaveLength(1); // every product carries B's token
});

it('a run that notices it lost its lock stops at its signal, before writing', async () =&gt; {
  const { stale, resume } = await pauseAWhileBTakesOver(StockReconciliationJob);
  await clockA.advance('1s'); // A's clock moves: its next renewal is refused
  expect(await stale).toBeInstanceOf(LockLostError);
  resume();
  expect(await kibble()).toBe(9);
  expect(logger.matching(/WARN Lost the lock "inventory:stock-reconciliation(:owner)?"/).length).toBeGreaterThan(0);
});</code></pre>
<p>이전 섹션의 작업으로, stale 쓰기가 진행되고 salmon kibble은 12에 다시 돌아갑니다. 토큰으로 데이터베이스는 그것을 거부하고, 작업 로그는 3 개의 stale 쓰기를 건너 뛰었다. 그리고 <code>LockLostError</code>과 같은 신호에서 중지하기 전에 다음 갱신에 도착하고 아무것도 쓰지 않습니다. 패키지는 모든 손실 잠금에 대한 경고를 기록하고 <code>lock-lost</code> 이벤트를 방출, 분실 잠금이 다른 인스턴스가 같은 중요한 섹션에서 될 수 있기 때문에 지금: 만 토큰은 두 개의 출발을 유지합니다.</p>
<h2 id="run-the-export-by-hand">손으로 내보내기을 실행합니다.</h2>
<p>회계는 때때로 02:00 전에 내보내기을 요청합니다. admin endpoint가 실행되고, 예정된 실행과 함께 실행하지 않아야 합니다. 예정된 실행은 그것의 열쇠에 의해 지명된 자물쇠를 붙듭니다; 엔드포인트는 <code>Locks.withLock()</code>를 가진 동일한 자물쇠를, 끝내기 위하여 대략 2 초까지 기다리는 가지고 갑니다:</p>
<pre data-lang='typescript title="invoices/invoice-exports.controller"'><code>import {
  ConflictException,
  Controller,
  HttpCode,
  Post,
  ServiceUnavailableException,
  UseGuards,
} from '@nestjs/common';
import { LockNotAcquiredError, Locks } from '@nestjs/locks';
import { AdminGuard } from '../admin/admin.guard.js';
import { INVOICE_EXPORT_LOCK, InvoiceExportJob } from './invoice-export.job.js';

@Controller('admin/invoice-exports')
@UseGuards(AdminGuard)
export class InvoiceExportsController {
  constructor(
    private readonly locks: Locks,
    private readonly invoiceExportJob: InvoiceExportJob,
  ) {}

  /** Runs the export now, unless a run (scheduled or not) holds its lock. */
  @Post()
  @HttpCode(200)
  async exportNow() {
    try {
      return await this.locks.withLock(INVOICE_EXPORT_LOCK, () =&gt; this.invoiceExportJob.export(), { wait: '2s' });
    } catch (error) {
      if (error instanceof LockNotAcquiredError) {
        if (error.reason === 'shutdown') {
          throw new ServiceUnavailableException('The server is shutting down. Try again.');
        }
        throw new ConflictException('An invoice export is already running. Try again when it has finished.');
      }
      throw error;
    }
  }
}</code></pre>
<p>작업은 일정한 키 내보내기, <code>@WithoutOverlapping()</code>을 너무 얻고, 일정한 방법에서 작업을 분할하여 엔드포인트를 호출하고 결과를 반환 할 수 있습니다.</p>
<pre data-lang='typescript title="invoices/invoice-export.job"'><code>/** The export's lock: held by a run, scheduled or started by hand. */
export const INVOICE_EXPORT_LOCK = 'invoices:nightly-export';

export interface InvoiceExportResult {
  exported: number;
  batchId?: string;
}</code></pre>
<pre data-lang='typescript title="invoices/invoice-export.job"'><code>@Cron(process.env.INVOICE_EXPORT_CRON ?? '0 2 * * *', { name: 'invoice-export', timeZone: 'Europe/Warsaw' })
@OnOneInstance({ key: INVOICE_EXPORT_LOCK })
@WithoutOverlapping()
async exportInvoices() {
  await this.export();
}

/** Call it under the INVOICE_EXPORT_LOCK lock. */
async export(): Promise&lt;InvoiceExportResult&gt; {</code></pre>
<p><code>withLock(key, fn, options)</code>은 잠금에서 <code>fn</code>를 실행하고 <code>fn</code>가 해결하거나 던지기 여부를 해제합니다. <code>wait</code>는 <code>LockNotAcquiredError</code>로 포기하기 전에, backoff와 함께 시도하는 데 얼마나 오래 걸리는지, 기본은 한번 시도하는 것입니다. <code>acquire(key, options)</code>는 콜백없이 동일합니다. 키가 찍거나 애플리케이션이 종료되면 <code>Lock</code> 또는 <code>null</code>을 해결하고 <code>await using</code>과 함께 스스로 해제합니다. <code>Lock</code>는 <code>fencingToken</code>과 <code>signal</code>을 가지고 있으며 <code>withLock()</code> 내부는 <code>LocksContext</code>를 정확히 작업합니다.</p>
<p>둘 다 또한 그들의 자신의 <code>signal</code>를 가지고, 예를 들어 요청의, 기다리는. 저장을 위해 <code>wait</code>를 멈추십시오: 상점의 대답을 위해 아직도 기다리는 것은 <code>signal</code>의 이유로, <code>fn</code>는 달리지 않으며, 그 후에 상점 보조금을 잠그십시오. <code>wait</code>는 이미 상점 통화를 절단하지 않습니다. 모듈 <code>storeTimeout</code>는 이렇게 <code>wait</code> 플러스 <code>storeTimeout</code>에서 통화가 걸립니다. <code>storeTimeout</code> 내의 응답하지 않는 저장소는 <code>LockStoreTimeoutError</code>로 전화가 실패합니다.</p>
<p>Neither <code>LockNotAcquiredError</code> 또는 <code>LockStoreTimeoutError</code>는 HTTP 상태를 나타냅니다 : 콘텐츠 및 저장 된 상점은 콜러의 실수가 아니라 핸들러가 결정합니다. <code>LockNotAcquiredError</code>은 또한 애플리케이션이 종료 될 때 제공, 그것은 그 다음에서 새로운 잠금을 부여 이후: 그것의 <code>reason</code>는 <code>'taken'</code> 또는 <code>'shutdown'</code>입니다. 여기서 촬영 잠금은 <code>409</code>, 다른 인스턴스가 대답 할 수 있는 <code>503</code>의 폐쇄, 다른 모든 것은 재화입니다. 내보내기이 손으로 실행하는 동안, 어떤 인스턴스에서 예정된 진드기는 잠금을 열고 건너뛰기.</p>
<blockquote>
<p><strong>Hint</strong> <code>AdminGuard</code>은 위주자입니다. 애플리케이션의 실제 승인으로 경로를 보호합니다. <a href="#/security/authorization">↗ authorization</a></p>
</blockquote>
<h2 id="the-store-on-redis">Redis의 상점</h2>
<p>저장소는 계약이므로 이미 만나는 인스턴스를 살 수 있습니다. Redis인 경우, 각 메소드는 Redis가 원자로를 실행하는 Lua 스크립트입니다.</p>
<pre data-lang='typescript title="redis/redis-lock.store"'><code>import { Inject, Injectable } from '@nestjs/common';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import { REDIS } from './redis.module.js';

/** The one ioredis method this store needs. */
export interface RedisEval {
  eval(script: string, numKeys: number, ...args: (string | number)[]): Promise&lt;unknown&gt;;
}

// Takes the lock if nobody holds it, expiring on Redis's clock, and draws a fencing token
// from a counter that never goes back. Returns the token, or 0.
const ACQUIRE = \`
if redis.call('SET', KEYS[1], ARGV[1], 'NX', 'PX', ARGV[2]) then
  return redis.call('INCR', KEYS[2])
end
return 0
\`;

// Renews the lock, if it is still ours.
const RENEW = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('PEXPIRE', KEYS[1], ARGV[2])
end
return 0
\`;

// Deletes the lock, if it is still ours.
const RELEASE = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('DEL', KEYS[1])
end
return 0
\`;

/** Where the fencing counter lives; no lock key can be named like it. */
const FENCING_COUNTER = 'locks:fencing-token';

@Injectable()
export class RedisLockStore implements LockStore {
  constructor(
    @Inject(REDIS) private readonly redis: RedisEval,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    const token = Number(await this.redis.eval(ACQUIRE, 2, this.key(key), FENCING_COUNTER, owner, ttl));
    return token &gt; 0 ? { acquired: true, fencingToken: token } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RENEW, 1, this.key(key), owner, ttl)) === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RELEASE, 1, this.key(key), owner)) === 1;
  }

  private key(key: string) {
    return \`locks:key:\${key}\`;
  }
}</code></pre>
<p><code>SET NX PX</code>은 무료이라면 열쇠만 가지고 있으며, Redis의 시계를 밀리초로 끌어올리고, <code>INCR</code>는 동일한 스크립트에서 동일한 키로 한 카운터에서 토큰을 매키로 끌어냅니다. Fencing은 그 카운터로 내구성이 뛰어납니다. 그것은 결코 만료되지 않으며, 다시 갈 필요가 없습니다: Redis persistence (AOF, 또는 RDB 짧은 간격으로) 및 <code>maxmemory-policy noeviction</code>를, 1에서 재시작하는 카운터 때문에 (거의, <code>FLUSHALL</code>) 이미 보유하는 토큰을 밖으로 다시 시작, 기억 압력의 밑에 잠겨 잠그는 자물쇠는 분실했습니다. 비동기 복제에 실패하면 마지막 글을 잃을 수 있습니다. 이전에 찍은 자물쇠는 토큰 덮개이지만, 다음 홀더가 이미 가지고 토큰을 그리는 후 카운터의 마지막 증가도 더 이상 알려지지 않습니다. 토큰은 더 이상 출발을 알려줍니다. 펜싱은 실패를 가로 질러서, 데이터베이스에 잠금을 유지하고, 그 순서는 행과 동일한 WAL에, 또는 복제 Redis 동시.</p>
<p>Redis Cluster에서 <code>ACQUIRE</code>은 <code>CROSSSLOT</code> 오류가 발생했습니다. 클러스터는 동일한 슬롯에 모든 키 해시 만 실행되며 자물쇠의 키와 카운터가 없습니다. 이름 하나 해시 태그, <code>{locks}:key:&lt;key&gt;</code> 및 <code>{locks}:fencing-token</code> 아래 모두 : 클러스터는 <code>locks</code> 만, 카운터 및 모든 잠금 공유 한 슬롯, 한 shard에. 새 이름 아래 카운터, 또는 새 클러스터에서 다시 시작 1, 다시 시작 하는 다시 시작 하지 않습니다. 첫 번째 인수 전에, 이전 키를 사용하는 인스턴스를 중지하고 오래된 값 (<code>SET {locks}:fencing-token &lt;value&gt;</code>)에 새로운 카운터를 설정, 그래서 다음 토큰은 이미 넣을 것보다 더 높다.</p>
<p><code>redis.module</code>은 <code>REDIS</code> 토큰의 클라이언트를 제공합니다. 예를 들어 ioredis의 <code>eval()</code> 서명을 사용하여 최소 클라이언트를 사용하여 의존성의 무료 유지 및 애플리케이션에서 <code>new Redis(process.env.REDIS_URL)</code>입니다.</p>
<pre data-lang='typescript title="redis/redis.module"'><code>import { Global, Inject, Module, type OnApplicationShutdown } from '@nestjs/common';
import { RedisClient } from './redis.client.js';

export const REDIS = Symbol('REDIS');

@Global()
@Module({
  providers: [
    {
      provide: REDIS,
      // With ioredis: new Redis(process.env.REDIS_URL)
      useFactory: () =&gt; new RedisClient(process.env.REDIS_URL ?? 'redis://127.0.0.1:6379'),
    },
  ],
  exports: [REDIS],
})
export class RedisModule implements OnApplicationShutdown {
  constructor(@Inject(REDIS) private readonly redis: RedisClient) {}

  // After onModuleDestroy(), where running jobs finish and hand their locks back.
  async onApplicationShutdown() {
    await this.redis.quit();
  }
}</code></pre>
<p>Application 모듈의 프로바이더를 교환하고 다른 변경 사항이 없습니다.</p>
<pre data-lang='typescript title="app.module.step-7.ts"'><code>@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    RedisModule,
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    InvoicesModule,
    InventoryModule,
  ],
  providers: [RedisLockStore],
})
export class AppModule {}</code></pre>
<p>예는 실제 <code>redis-server</code>에 대한 계약 스위트를 실행, 8 연결 그래서 호출 오버랩, 그리고 그 다음 세 가지 인스턴스에 애플리케이션:</p>
<pre data-lang='typescript title="test/step-7.redis-lock-store.e2e-spec"'><code>describe('the LockStore contract', () =&gt; {
  // Several connections, so calls really overlap; expiry is Redis's own clock (real time).
  const pool = Array.from({ length: 8 }, () =&gt; new RedisLockStore(connect(), new LocksStorage()));
  let next = 0;
  const cases = lockStoreContract(() =&gt; pool[next++ % pool.length]!, { concurrent: true });
  for (const c of cases) {
    it(c.name, c.run);
  }
});</code></pre>
<p>Redis 클라이언트를 <code>onApplicationShutdown()</code>에서 모듈처럼 닫습니다. <code>@nestjs/drizzle</code>는 동일한 단계의 데이터베이스 풀을 닫습니다. Nest는 <code>onModuleDestroy()</code>에서 임대를 핸즈프리하고 <code>beforeApplicationShutdown()</code>에서 여전히 개최되는 모든 잠금을 해제하여 다음의 전체 애플리케이션에 대한 각 폐쇄 단계를 실행합니다. 따라서 모든 모듈의 <code>onApplicationShutdown()</code> 실행에 의해 패키지의 연결이 필요하지 않는 경우, 가져오기 주문이 무엇이든. 종료가 대기 중지 될 때  tick 또는 선거는 여전히 상점을 기다리고 있습니다. 진드기는 건너 뛰고, 그 후에 상점 보조금을 잠그기 때문에, 매점은 배치를 붙들지 않습니다.</p>
<h2 id="hold-the-warehouse-feed-on-one-instance">창고 피드를 한 인스턴스에 파악합니다.</h2>
<p>창고는 상점 당 1개의 연결을 허용하는 급식에 저주 경고를 밀어냅니다. 그것은 예정된 작업이 아닙니다. 그것은 연결 하나 인스턴스는 그것을 삶으로 유지해야하며, 또 다른 경우를 초과해야 합니다. 그것은 지도자 선거이며, 목적에 따라 수행 된 작업의 소유권과 동일한 임대입니다.</p>
<pre data-lang='typescript title="inventory/warehouse-feed.ts"'><code>import { Injectable, Logger } from '@nestjs/common';
import { LeaderElection, type Lock, type OnLeadershipAcquired, type OnLeadershipLost } from '@nestjs/locks';
import { WarehouseClient } from './warehouse.client.js';

/**
 * The warehouse's alert feed allows one connection per shop, so one instance of the app
 * holds it: the leader. When the leader goes down, another instance connects within the
 * lease's \`ttl\`.
 */
@Injectable()
@LeaderElection('inventory:warehouse-feed')
export class WarehouseFeed implements OnLeadershipAcquired, OnLeadershipLost {
  private readonly logger = new Logger(WarehouseFeed.name);

  constructor(private readonly warehouseClient: WarehouseClient) {}

  onLeadershipAcquired(lock: Lock) {
    this.logger.log(\`Connected to the warehouse feed (fencing token \${lock.fencingToken})\`);
    // The connection ends with the leadership: \`lock.signal\` aborts when the lease is lost
    // or this instance steps down.
    this.warehouseClient.subscribe(
      (alert) =&gt; this.logger.warn(\`Low stock: \${alert.count} left of \${alert.productId}\`),
      { signal: lock.signal },
    );
  }

  onLeadershipLost() {
    this.logger.log('Disconnected from the warehouse feed');
  }
}</code></pre>
<pre data-lang='typescript title="inventory/inventory.module"'><code>import { Module } from '@nestjs/common';
import { StockReconciliationJob } from './stock-reconciliation.job.js';
import { StockRepository } from './stock.repository.js';
import { WarehouseClient } from './warehouse.client.js';
import { WarehouseFeed } from './warehouse-feed.js';

@Module({
  providers: [StockReconciliationJob, StockRepository, WarehouseClient, WarehouseFeed],
})
export class InventoryModule {}</code></pre>
<p><code>@LeaderElection(key)</code>은 단일 톤 프로바이더에 간다. <code>onApplicationBootstrap</code>에서 모든 인스턴스는 키에 임대를 가져 와서 모든 <code>ttl / 3</code>을 시도합니다. 갱신 한 것은 그것을 갱신합니다. <code>onLeadershipAcquired(lock)</code>는 이 인스턴스가 리더가 될 때, 임대 <code>signal</code> 및 <code>fencingToken</code>; <code>onLeadershipLost(lock)</code>는 임대가 손실되었기 때문에, 또는 종료 또는 <code>onLeadershipAcquired()</code> threw 후, 종료되었다. <code>ttl</code> 옵션은 임대의 설정; 기본은 단위의 30 초, 그래서 충돌 된 지도자는 반 분 이내에 대체, 그리고 청소를 종료하는 선두 주자는 다른 사람의 다음 시도로 대체.</p>
<p>테스트는 세 가지 인스턴스를 시작하고 한 연결, 폐쇄에서 수동으로, 일시적인 리더의 블라인드 스폿을 보여줍니다.</p>
<pre data-lang='typescript title="test/step-8.leader-election.e2e-spec"'><code>await until(() =&gt; connected().length === 2, 10_000); // the lease expired in the database
warehouse.notify({ productId: 'salmon-kibble-2kg', count: 2 });
// Both receive it: the paused leader hasn't noticed yet. Anything it writes on the feed's
// behalf needs its fencing token, which is lower than the new leader's.
expect(logger.matching('WARN Low stock: 2 left of salmon-kibble-2kg')).toHaveLength(2);
// The old leader wakes up: its renewal is refused, and it learns it lost the lease.
await clock.advance('3s');
expect(leading.get(crashed)).toBe(false);
expect(disconnected()).toHaveLength(1);</code></pre>
<p>파스가 여전히 다음 갱신이 실패할 때까지 연결되고, 피드가 간에게 보내는 것을받습니다. 즉, 같은 글을 담과 같은 블라인드 스팟입니다. 즉, 그룹의 대리가 임대 토큰을 운반하는 것입니다. <a href="#/reliability/locks#fence-the-writes">↗ Fence the writes</a></p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>데이터베이스를 만들고 마이그레이션을 적용:</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/postgres -c 'CREATE DATABASE store'
$ DATABASE_URL=postgres://localhost:5432/store npx drizzle-kit migrate</code></pre>
<p>포트 3001, 3002 및 3003에 세 개의 인스턴스를 시작 <code>ADMIN_TOKEN=s3cret</code> 및 재고 재구성 5 분 대신 10 초마다, 그래서 시계 뭔가가있다: <code>STOCK_RECONCILIATION_CRON='*/10 * * * * *'</code>. 각 로그는 잠금 저장을 등록합니다. 첫 번째는 창고 피드를 리드하고 다른 두가 위로되기 전에 첫 번째 진드기에 대한 재건축을 취합니다.</p>
<pre data-lang="bash"><code>[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [LocksModule] LocksStorage: DrizzleLockStore
[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [NestApplication] Nest application successfully started +9ms
[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [Locks] Leading "inventory:warehouse-feed" (fencing token 1)
[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [WarehouseFeed] Connected to the warehouse feed (fencing token 1)
[Nest] 48817  - 09/25/2026, 8:59:30 AM     LOG [Locks] StockReconciliationJob.reconcileStock runs on this instance (lease "inventory:stock-reconciliation:owner", fencing token 2)
[Nest] 48817  - 09/25/2026, 8:59:30 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48817  - 09/25/2026, 8:59:30 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 3)
[Nest] 48817  - 09/25/2026, 8:59:40 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48817  - 09/25/2026, 8:59:40 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 9)</code></pre>
<p>다른 두 개의 건너뛰기, 디버그 수준에서:</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 8:59:40 AM   DEBUG [Locks] Skipped StockReconciliationJob.reconcileStock: it runs on another instance
[Nest] 48849  - 09/25/2026, 8:59:50 AM   DEBUG [Locks] Skipped StockReconciliationJob.reconcileStock: it runs on another instance</code></pre>
<p>잠금 테이블은 임대, 실행 잠금 (출판, 그래서 그것의 소유자는 null이며, 토큰은 모든 실행으로 성장) 및 피드의 임대. 모든 자물쇠는 마지막 갱신 후에 30rty 초, 데이터베이스의 시계에 만료됩니다:</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/store -c "SELECT key, owner, fencing_token, expires_at - clock_timestamp() AS expires_in FROM locks ORDER BY key"
                 key                  |                owner                 | fencing_token |   expires_in
--------------------------------------+--------------------------------------+---------------+-----------------
 inventory:stock-reconciliation       |                                      |             9 | 00:00:26.026727
 inventory:stock-reconciliation:owner | 1feff401-d3c9-41b1-a559-d7b458e2905f |             2 | 00:00:26.054034
 inventory:warehouse-feed             | a4980740-ae27-4d95-af0b-0935d65fffb9 |             1 | 00:00:22.784351
(3 rows)</code></pre>
<p>검술 토큰은 격차가 있습니다. 거부된 취득은 여전히 순서에서 가치를 소비했습니다. 손으로 내보내기을 실행합니다. 관리자 토큰 없이는 가드 답변 <code>403</code>; 그 후 두 가지 요청을 한 번에 보내, 두 개의 다른 인스턴스:</p>
<pre data-lang="bash"><code>$ curl -s -o /dev/null -w '%{http_code}\\n' -X POST localhost:3002/admin/invoice-exports
403
$ for port in 3002 3003; do (curl -s -X POST localhost:$port/admin/invoice-exports -H 'x-admin-token: s3cret'; echo) &amp; done; wait
{"exported":3,"batchId":"acc_447817af"}
{"exported":0}</code></pre>
<p>한 요청은 잠금을 가져 와서 3 권의 주문을 내보내기했다. 다른 기다린, 그것을 풀어 놓은 때 자물쇠를 가지고, 그리고 아무것도 남겨두지 않았습니다. 2 초 이상 기다리는 요청은 <code>409</code>을 가져옵니다. 내보내기 로그를 ran the layout:</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 8:59:44 AM     LOG [AccountingClient] Booked batch acc_447817af: ord_1001, ord_1002, ord_1004
[Nest] 48849  - 09/25/2026, 8:59:44 AM     LOG [InvoiceExportJob] Exported 3 invoices in batch acc_447817af</code></pre>
<p>이제는 재결합을 실행하고 피드를 리드하는 첫 번째 인스턴스를 죽이고, 그것을 정리 할 수 있는 기회를 제공하지 않고:</p>
<pre data-lang="bash"><code>$ kill -9 48817</code></pre>
<p>아무것도 잠시 동안 발생합니다 : 다른 두는 곤돌이를 유지, 임대가 여전히 테이블에 있기 때문에. 마지막 갱신 후에 1 초는 만료됩니다. 피드의 임대는 첫 번째로, 그것은 자신의 일정에 갱신 된 이후, 다음 진드기는 작업이 계속됩니다:</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 9:00:11 AM     LOG [Locks] Leading "inventory:warehouse-feed" (fencing token 28)
[Nest] 48849  - 09/25/2026, 9:00:11 AM     LOG [WarehouseFeed] Connected to the warehouse feed (fencing token 28)
[Nest] 48849  - 09/25/2026, 9:00:20 AM     LOG [Locks] StockReconciliationJob.reconcileStock runs on this instance (lease "inventory:stock-reconciliation:owner", fencing token 32)
[Nest] 48849  - 09/25/2026, 9:00:20 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48849  - 09/25/2026, 9:00:20 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 34)</code></pre>
<p><code>Ctrl+C</code> 대신 새로운 소유자를 중지합니다. 그것의 폐쇄 후크는 두 임대 다시 (<code>main.ts</code> 통화 <code>app.enableShutdownHooks()</code>) :</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 9:00:35 AM     LOG [Locks] Stepped down from "inventory:warehouse-feed"
[Nest] 48849  - 09/25/2026, 9:00:35 AM     LOG [WarehouseFeed] Disconnected from the warehouse feed</code></pre>
<p>마지막 인스턴스는 다음 진드기에 작업을 취하며 다음 캠페인에서 피드를 갖게 됩니다., 나중에 30 미만의 초:</p>
<pre data-lang="bash"><code>[Nest] 48859  - 09/25/2026, 9:00:40 AM     LOG [Locks] StockReconciliationJob.reconcileStock runs on this instance (lease "inventory:stock-reconciliation:owner", fencing token 41)
[Nest] 48859  - 09/25/2026, 9:00:40 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48859  - 09/25/2026, 9:00:40 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 43)
[Nest] 48859  - 09/25/2026, 9:00:41 AM     LOG [Locks] Leading "inventory:warehouse-feed" (fencing token 45)
[Nest] 48859  - 09/25/2026, 9:00:41 AM     LOG [WarehouseFeed] Connected to the warehouse feed (fencing token 45)</code></pre>
<p>마지막으로 <code>Ctrl+C</code>과 함께 마지막 것을 중지합니다. 그것은 전에 피드에서 아래로 단계 :</p>
<pre data-lang="bash"><code>[Nest] 48859  - 09/25/2026, 9:00:50 AM     LOG [Locks] Stepped down from "inventory:warehouse-feed"
[Nest] 48859  - 09/25/2026, 9:00:50 AM     LOG [WarehouseFeed] Disconnected from the warehouse feed</code></pre>
<h2 id="testing">테스트</h2>
<p><code>LocksModule</code>을 가져 오기 애플리케이션은 저장이 in-memory 저장소에서 실행되지 않습니다. 그래서 하나의 인스턴스의 최종 테스트는 아무것도 필요하지 않습니다. 모든 진드기는 한 번 실행됩니다. 테스트에서 Drizzle 저장소를 유지하려면, 일반 <code>InMemoryLockStore</code>로 프로바이더를 무시; 일반 인스턴스는 자체를 등록하지 않습니다, 그래서 in-memory 기본 적용.</p>
<p>패키지가 무엇인지 테스트하려면, 하나의 프로세스에서 여러 인스턴스를 실행합니다. 인스턴스는 Nest Application입니다. 인스턴스는 1개의 애플리케이션을 저장합니다. 예의 헬퍼는 가짜 및 테스트의 <code>LocksModule</code> 옵션과 함께 공유 데이터베이스에서 하나 시작:</p>
<pre data-lang='typescript title="test/helpers.ts"'><code>export async function startInstance(options: InstanceOptions): Promise&lt;TestingModule&gt; {
  if (options.database.url) {
    process.env.DATABASE_URL = options.database.url;
  }
  let builder = Test.createTestingModule({ imports: [options.module] })
    .overrideProvider(AccountingClient)
    .useValue(options.accounting)
    .overrideProvider(WarehouseClient)
    .useValue(options.warehouse);
  if (options.database.pglite) {
    builder = builder.overrideProvider(getDrizzleToken()).useValue(options.database.pglite);
  }
  if (options.locks) {
    builder = builder.overrideProvider(LOCKS_MODULE_OPTIONS).useValue(options.locks);
  }
  const app = await builder.compile();
  app.useLogger(options.logger);
  options.onCompiled?.(app);
  await app.init();
  return app;
}</code></pre>
<ul>
<li><strong>데이터베이스를 공유합니다.</strong> PGlite에서, 모든 인스턴스는 하나의 <code>DrizzleModule</code> 등록 (<code>getDrizzleToken()</code>)를 overriding하여 동일한 Drizzle 데이터베이스를 가져옵니다. 실제 마이그레이션이 적용 된 <code>DrizzleLockStore</code>는 <code>@InjectDrizzle()</code>로 주입하므로 인스턴스는 프로덕션에서 공유 한대로 잠금 테이블을 공유합니다. PostgreSQL 서버에 대하여 각 인스턴스는 데이터베이스의 URL에서 자체 풀을 엽니다. 데이터베이스가 없다면 <code>LocksStorage.registerSource()</code>과 <code>replace</code> 옵션이 <code>init()</code> 이전에 등록하여 인스턴스 사이에 하나의 <code>InMemoryLockStore</code>를 공유합니다.</li>
<li><strong>직접 작업을 불.</strong> 각 인스턴스의 메서드(<code>await job.exportInvoices()</code>)를 호출하거나 <code>@nestjs/schedule</code>를 <code>schedulerRegistry.getCronJob(name).fireOnTick()</code>로 갑니다. 래퍼를 둘 다 도달합니다. 절대로 오는 날짜에서 실제 일정을 포인트: 예의 <code>vitest.config.mts</code>는 2개의 cron 변수를 2월 29일 3시로 설정합니다.</li>
<li><strong>제어 시간.</strong> 수동락클락과 각 갱신, 마감일 및 대기를 가진 Override <code>LOCKS_MODULE_OPTIONS</code>는 시험이 시계를 전진할 때만 이동합니다: 시계를 기다리십시오.advance ('5m')는 방법, 순서, 그리고 상점에 도달하기 위하여 각 갱신을 위한 무엇을 가을에 불을 붙입니다. 미리는 시간이 없는 경우, 일시적으로는 PGlite 또는 서버에 대하여, 상점의 시계는 순간, 그래서 짧은 <code>ttl</code> (<code>'1s'</code>) 및 잠은 일시적인 인스턴스의 자물쇠를 만료했습니다; in-memory 상점과 더불어, 그것과 동일한 <code>ManualLockClock</code>와 expiries 움직임을 줍니다.</li>
<li>로그 또는 <code>LocksEvents</code>에 대한 지원 : 예를 들어 작업, 모든 건너뛰기 틱 (<code>jobSkips$</code>), 모든 손실 잠금 및 모든 리더십 변경 (<code>events$</code>)을 실행합니다. 이벤트는 <code>nestjs:locks:job-skipped</code>, <code>nestjs:locks:lock-lost</code>, <code>nestjs:locks:leadership-acquired</code> 및 <code>nestjs:locks:leadership-lost</code> 진단 채널에 게시됩니다.</li>
<li>계약 스위트와 함께 매장을 테스트, Drizzle, TypeORM 및 Redis 상점이 생산중인 서버에 대해.</li>
</ul>
<p>테스트 설정에 대한 더 많은 <a href="#/fundamentals/testing#end-to-end-testing">End-to-end 테스트</a>를 참조하십시오.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li>공유 저장소를 등록, 데이터베이스 또는 Redis에, 그리고 프로덕션에서 실행되는 버전에 CI에서 <code>concurrent</code>과 함께 계약 스위트를 실행. <code>allowInMemoryStorage</code>가 설정되지 않는 한, 애플리케이션을 시작하지 않는 한, 단일 인스턴스에만 적합 한 설정.</li>
<li><code>key</code>을 설정하면 두 번 실행할 수 없으므로 이름이나 정류기는 롤링 배포 중에 변경할 수 없습니다.</li>
<li>상점의 왕복과 긴 이벤트 루프 스트래치 위에 <code>ttl</code>을 잘 선택하면 충돌이 너무 많은 진드기를 건너지 않는 것이 충분히 부족합니다. 갱신은 각 <code>ttl / 3</code>를 끄고; 30 초는 대부분의 일을 적합합니다. 긴 작업의 실행 잠금은 동일한 속도로 갱신됩니다, 그래서 <code>ttl</code>는 실행을 커버 할 필요가 없습니다.</li>
<li><code>storeTimeout</code>을 저장의 가장 느린 건강한 대답의 위 잘 남겨두십시오: 과거에 실행되는 상점 외침은, 그래서 진드기는 <code>LockStoreTimeoutError</code>로 실행되지 않으며 <code>acquire()</code>는 거절합니다. 기본적으로 10 초, 또한 긴 저장 된 상점 (배진 풀, 실패, 오프라인 동안 Redis 클라이언트 큐링 명령)이 작업, 요청 또는 갱신을 보유하면서도 바인딩합니다.</li>
<li>스크래치가 무엇인지, 스크래치의 일이 아니고, 스크래치를 쓰지 않는 작업은 다음과 같습니다. 크래프트의 <code>ttl</code>까지 충돌한 소유자가 스크래치, 긴 실행 중에 스크래치를 긁어 버리는 것이 스크래치입니다.</li>
<li><code>LocksContext.signal</code>을 작업 통화로 전달하고 <code>LocksContext.fencingToken</code>를 undone 할 수 없다는 쓰기를 담고, 동일한 진술에서 작성합니다. <code>LocksEvents</code> 또는 진단 채널에서 <code>lock-lost</code>에 경고 : 저장이 제한되거나 이벤트 루프가 차단되었기 때문에 <code>ttl</code>보다 더 이상 갱신이 실패하고 다른 인스턴스가 동일한 중요한 부분을 실행할 수 있음을 의미합니다.</li>
<li><code>app.enableShutdownHooks()</code>을 호출하면, 한 번에 임대를 한 번에 배포합니다. <code>onApplicationShutdown()</code>의 Redis 클라이언트를 닫고 <code>@nestjs/drizzle</code>가 데이터베이스 풀을 닫습니다. 패키지 손은 <code>onModuleDestroy()</code>에서 임대를 드리며 <code>beforeApplicationShutdown()</code>의 모든 잠금을 해제하고, 단계 Nest는 전체 애플리케이션에 대한 완전한 작업을 완료합니다. 종료 전에 두 번째보다 적은을 시작 임대는 두 번째의 나머지를 위해 고정되어, 그래서 예를 들어 같은 진드기를 뛰는 대신 두 번째 시간을 실행하는 대신 그것을 건너.</li>
<li>Redis 상점으로, Redis persistence와 <code>maxmemory-policy noeviction</code>을 주십시오. 검술 카운터는 결코 뒤로 갈 필요가 없고, 자물쇠는 결코 evicted가 아닙니다.</li>
<li>데이터베이스 저장소로 테이블을 만들고 이동을 통해 순서와 연결 풀을 크기로 설정 한 잠금 당 갱신 당, 플러스 하나 당 진드기 당.</li>
<li>NTP로 동기화된 인스턴스의 시계를 유지하십시오. 만료는 상점의 시계에 측정되지만, 홀더는 자체 마감일을 계산하고 <code>@nestjs/schedule</code> 화재는 인스턴스의 시계에 있습니다.</li>
<li>로그 레벨: 스트립된 진드기는 <code>debug</code>에 로그인됩니다. 롤아웃 후, 작업이 한 번에 정착되도록 한 번에 레벨을 유지하십시오. 좋은 것을 보시려면 <code>LocksEvents.jobSkips$</code>를 <code>job</code>로 계산하고 <code>reason</code>를 대신 로그를 파싱합니다.</li>
</ul>
<h2 id="the-store-contract">상점 계약</h2>
<p>튜토리얼은 TypeORM과 Redis와 함께 Drizzle을 가진 상점을 썼습니다. 이 섹션은 <code>LockStore</code>이 다른 데이터베이스 또는 ORM을 사용하여 하나를 작성하는 것을 요약합니다. <code>LockStore</code> 인터페이스 문서 전체 계약 및 레이스 각 규칙은 방지합니다. <a href="https://github.com/nestjs/locks/blob/master/lib/interfaces/lock-store.interface.ts">↗ LockStore interface</a></p>
<p><strong>Registration.</strong> 저장소는 <code>registerSource(this)</code>을 주입 가능한 <code>LocksStorage</code>를 구성기에 호출하는 정규적인 단일턴 프로바이더입니다. 레지스트리는 한 번에 모양을 체크하고 <code>replace: true</code>를 통과하지 않고 두 번째 등록을 거부하고 <code>LocksModule</code> 초기화 될 때 잠금을 해제하고 사용중인 저장소를 기록합니다. 등록된 것은 없는 한 가지 프로세스만 호출기를 제외한 <code>InMemoryLockStore</code> 모듈을 사용합니다. <code>NODE_ENV=production</code>로, 시작은 대신 실패, 당신이 <code>allowInMemoryStorage: true</code>을 설정하지 않는.</p>
<p><strong>이 방법.</strong> 모든 세는 원자입니다. 각 결정은 열쇠를 보유하고, 별도의 쓰기에 의해 두 개의 호출자가 중요한 부분으로 읽습니다. 중복은 패키지가 방지하기 위해 존재합니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>무엇을 의미한다.</th>
<th>원자를 유지하는 방법</th>
</tr>
</thead>
<tbody><tr>
<td><code>acquire(key, owner, ttl)</code></td>
<td>라이브 잠금이 (none, released, 또는 만료)를 보유하지 않으면 키가 모든 토큰보다 큰 펜싱 토큰과 함께 키가 이전되었습니다.</td>
<td>같은 진술에서 출시되거나 만료 된 행을 초과하는 한 삽입물, 쓰기에서 만료를 다시 체크, 그래서 많은 동시 호출자 정확히 하나의 승리; 토큰은 체크 후 그려</td>
</tr>
<tr>
<td><code>renew(key, owner, ttl)</code></td>
<td>소유자의 라이브 잠금의 expiry를 지금 <code>ttl</code>로 이동</td>
<td>비교 및 세트 : 소유자와 만료는 <code>WHERE</code>의 진술에 있습니다.</td>
</tr>
<tr>
<td><code>release(key, owner)</code></td>
<td>소유자의 라이브 잠금 (이 삭제, 또는 그것을 해제), 그래서 다음 캘러는 한 번에 걸립니다. 절대 키의 토큰을 재설정</td>
<td><code>renew()</code>과 비교 및 세트</td>
</tr>
</tbody></table>
<p>다른 상점은 적합해야 할 점은, 모든 스위트에 의해 검사: 만료된 자물쇠는 존재하지 않습니다, 그것이 삭제 된 (<code>expires_at &gt; now</code> 각 조건에서, 또는 서버가 만료); <code>ttl</code>는 밀리 초에서 상점의 시계에 측정되고, 주일 수 있습니다 (32 비트 정수를 몹시: <code>bigint</code>, <code>PEXPIRE</code>); 열쇠는 500 문자의 문자열입니다, 어떤 유니코드, 정확히 유지; 긍정적인 토큰은 안전합니다. PostgreSQL은 ORM이 변환하지 않는 문자열로 <code>bigint</code> 열을 반환합니다. 패키지는 한 번에 그런 토큰을 거부합니다. 수정을 naming하는 메시지와는 달리, 틈을 침묵하게 검술하는 것보다.</p>
<p><strong>Prisma로.</strong> Drizzle 저장소는 동일한 테이블과 순서와 더불어 모형, 입니다; 당신의 데이타베이스에 있는 자물쇠를 유지하십시오 또한 TypeORM로 보여줍니다. <code>acquire()</code>은 <code>SET</code>에서 그려진 토큰과 함께 한 <code>INSERT ... ON CONFLICT (key) DO UPDATE ... WHERE owner IS NULL OR expires_at &lt;= clock_timestamp() RETURNING fencing_token</code>입니다. Prisma의 <code>upsert()</code>에는 업데이트에 조건이 없습니다. 따라서 <code>$queryRaw</code>를 사용하십시오. <code>renew()</code> 및 <code>release()</code> 소유자와 <code>WHERE</code>의 expiry를 <code>updateMany()</code> 및 <code>count === 1</code>을 확인. <code>findUnique()</code> 후 <code>update()</code>이 아닙니다. 먼저 읽습니다. <a href="#/reliability/locks#keep-locks-in-your-database">↗ Keep locks in your database</a></p>
<p><code>@nestjs/locks/testing</code>에서 스위트로 <strong>테스트</strong>합니다. <code>lockStoreContract()</code>는 어떤 테스트 러너에 대 한 케이스를 반환 합니다. <code>concurrent: true</code> 경주 각 키에 대 한 16 <code>callers</code>, 그리고 그것의 <code>callers</code> 옵션은 인상; 연결 풀과 서버에 대 한 실행, 어디 전화 정말 오버랩. <code>advanceTime</code>는 만료된 경우 저장소의 시계를 이동; 실제 시간에 대기하지 않고, <code>ttl</code> (기본적으로 2.5 초, 체크 여전히 반도를 통해 유지하고 6th 과거에 : 둥근 여행이 느리다) 상점에 대한 인상.</p>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>LocksModule.forRoot()</code>은 이러한 옵션을 가지고; <code>forRootAsync()</code>는 <code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> (<code>LocksOptionsFactory</code> 구현 클래스)에서 그들을 취합니다. 저장은 옵션이 아닙니다 : <code>LocksStorage</code>로 등록하여 데이터베이스에 잠금을 유지하십시오. <a href="#/reliability/locks#keep-locks-in-your-database">↗ Keep locks in your database</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>ttl</code></td>
<td><code>'30s'</code></td>
<td>갱신하지 않고 잠그는 얼마나, 그래서 다른 인스턴스가 충돌 후 진행되는지. 모든 자물쇠, 임대 및 선거에 대한 기본 사항. 기간: 밀리 초, 또는 <code>'15s'</code> 또는 <code>'2m'</code>와 같은 문자열</td>
</tr>
<tr>
<td><code>storeTimeout</code></td>
<td><code>'10s'</code></td>
<td>각 상점 통화 (<code>acquire()</code>, <code>renew()</code>, <code>release()</code>)를 기다리는 방법. <code>LockStoreTimeoutError</code>: <code>acquire()</code> 리젝트를 사용해서, 틱이 실행되지 않는 경우, 갱신은 다음 비트에서 다시 시도하고, 그 후에 상점 보조금을 잠그는 자물쇠로 엽니다</td>
</tr>
<tr>
<td><code>clock</code></td>
<td>시스템 클럭</td>
<td><code>LockClock</code>을 설명합니다. <a href="#/reliability/locks#testing">테스트</a>는 <code>ManualLockClock</code> (테스트)를 통과합니다.</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td><code>NODE_ENV=production</code> 및 등록 된 상점과 함께 시작 실패; <code>true</code>는 어쨌든 저장에 실행 (하나의 인스턴스)</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>모듈을 전 세계적으로 등록합니다. <code>forRoot()</code> 및 <code>forRootAsync()</code>의 최고 수준</td>
</tr>
</tbody></table>
<h3 id="decorators-and-methods">Decorators 및 방법</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>옵션</th>
<th>메모</th>
</tr>
</thead>
<tbody><tr>
<td><code>@OnOneInstance()</code></td>
<td><code>key</code>, <code>ttl</code></td>
<td><code>&lt;key&gt;:owner</code> 임대를 유지한 인스턴스에서 작업을 실행합니다. 다른 인스턴스는 tick를 건너 뛰습니다. 한 인스턴스에서 각 작업을 실행하십시오. <a href="#/reliability/locks#run-each-job-on-one-instance">↗ Run each job on one instance</a></td>
</tr>
<tr>
<td><code>@WithoutOverlapping()</code></td>
<td><code>key</code>, <code>ttl</code></td>
<td>실행이 <code>&lt;key&gt;</code> 잠금을 유지하면서 진드기를 건너, 어떤 인스턴스에서. 를 멈춘지 는 긴 실행 오버랩 자체 <a href="#/reliability/locks#dont-let-a-long-run-overlap-itself">↗ Don't let a long run overlap itself</a></td>
</tr>
<tr>
<td><code>@LeaderElection(key)</code></td>
<td><code>ttl</code></td>
<td><code>OnLeadershipAcquired</code>, <code>OnLeadershipLost</code> 또는 둘 다를 구현하는 단일 톤 프로바이더에. 1개의 인스턴스에 창고 급식을 붙들 <a href="#/reliability/locks#hold-the-warehouse-feed-on-one-instance">↗ Hold the warehouse feed on one instance</a></td>
</tr>
<tr>
<td><code>Locks.acquire(key, options)</code></td>
<td><code>ttl</code>, <code>wait</code>, <code>signal</code></td>
<td><code>Lock</code> 또는 <code>null</code>가 키가 찍거나 애플리케이션이 종료되면 해결합니다. 손으로 내보내기을 실행하십시오. <a href="#/reliability/locks#run-the-export-by-hand">↗ Run the export by hand</a></td>
</tr>
<tr>
<td><code>Locks.withLock(key, fn, options)</code></td>
<td><code>ttl</code>, <code>wait</code>, <code>signal</code></td>
<td>자물쇠의 밑에 <code>fn(lock)</code>를 실행하고 그것을 풀어 놓습니다; 열쇠가 가지고 다니는 때 <code>LockNotAcquiredError</code>로, 또는 신청은 아래로 멈춥니다</td>
</tr>
</tbody></table>
<ul>
<li><code>key</code> 기본 <code>ClassName.methodName</code>, 그리고 두 가지 작업 데코레이터는 하나의 메소드에 공유합니다. <code>ttl</code> 기본값은 모듈의.</li>
<li><code>wait</code> 기본 <code>0</code> (시행 한 번); 더 긴 <code>wait</code> retries 와 backoff. <code>signal</code>는 대기를 중지, 또한 비행에 상점 통화. Neither <code>wait</code> 또는 <code>ttl</code>는 상점 통화를 경계합니다. 모듈의 <code>storeTimeout</code>는 작동합니다.</li>
<li>A <code>Lock</code>에는 <code>key</code>, <code>owner</code>, <code>fencingToken</code>, <code>signal</code>, <code>held</code>, <code>release()</code> 및 <code>[Symbol.asyncDispose]</code>가 있습니다. <code>await using</code>가 출시되었습니다.</li>
<li><code>LocksContext</code>에는 <code>lock</code>, <code>fencingToken</code> 및 <code>signal</code>가 작업, <code>withLock()</code> 콜백 또는 <code>run(lock, fn)</code> 내부에 있습니다. 외부 하나, <code>undefined</code>입니다. 쓰기 담 <a href="#/reliability/locks#fence-the-writes">↗ Fence the writes</a></li>
</ul>
<h3 id="events">이벤트</h3>
<p><code>LocksEvents.events$</code>는 각 이벤트를 방출하고 <code>node:diagnostics_channel</code> 채널에 게시합니다. 모든 페이로드에는 <code>type</code>, <code>key</code> 및 <code>fencingToken</code>가 있습니다.</p>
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
<td><code>lock-lost</code></td>
<td><code>nestjs:locks:lock-lost</code></td>
<td><code>detectedBy</code> : <code>'renewal'</code> 또는 <code>'deadline'</code></td>
<td>홀더는 자물쇠를 사용 잃었습니다. 그것을 경고</td>
</tr>
<tr>
<td><code>leadership-acquired</code></td>
<td><code>nestjs:locks:leadership-acquired</code></td>
<td>아무도</td>
<td>이 인스턴스는 <code>key</code>의 리더가 되었습니다.</td>
</tr>
<tr>
<td><code>leadership-lost</code></td>
<td><code>nestjs:locks:leadership-lost</code></td>
<td><code>reason</code> : <code>'lost'</code> 또는 <code>'released'</code></td>
<td>이 인스턴스는 지도를 중단했습니다: 임대가 손실되었거나, 그 결과</td>
</tr>
</tbody></table>
<p><code>LocksEvents.jobSkips$</code>은 <code>onApplicationShutdown()</code> 이전에 실행하지 않고 해결 <code>@OnOneInstance()</code> 또는 <code>@WithoutOverlapping()</code> <code>job</code>에 각 통화에 대한 <code>job-skipped</code> 이벤트를 방출하고 <code>nestjs:locks:job-skipped</code>에 게시합니다. <code>events$</code>: 모든 인스턴스에서 출발하지만, 소유자는 각 진드기를 건너, 그래서 이러한 이벤트는 계산에 대한, 경고하지 않습니다. 페이로드는 <code>type</code>, <code>job</code> (<code>ClassName.methodName</code>), <code>key</code> (<code>job</code>의 <code>key</code>, <code>&lt;key&gt;:owner</code> 대여) 및 <code>reason</code> :</p>
<table>
<thead>
<tr>
<th><code>reason</code></th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>ownership-unavailable</code></td>
<td><code>&lt;key&gt;:owner</code> 임대는 부여되지 않았습니다. 또 다른 인스턴스가 붙거나, 저장은 너무 늦게 사용하도록 부여되었습니다.</td>
</tr>
<tr>
<td><code>run-lock-unavailable</code></td>
<td><code>&lt;key&gt;</code> 런 잠금이 부여되지 않았습니다 : 실행 진행 중이며, 사용하려면 너무 늦게 보관하십시오.</td>
</tr>
<tr>
<td><code>shutdown</code></td>
<td>애플리케이션을 종료합니다.</td>
</tr>
</tbody></table>
<pre data-lang='typescript title="metrics/job-skip-metrics.ts"'><code>@Injectable()
export class JobSkipMetrics implements OnModuleInit {
  constructor(private readonly events: LocksEvents) {}

  onModuleInit() {
    // skippedTicks: a counter from your metrics library
    this.events.jobSkips$.subscribe(({ job, reason }) =&gt; skippedTicks.add(1, { job, reason }));
  }
}</code></pre>
<p>이 사건은 이 예시가 본 것처럼, 그것이 본 것: 그들은 일을 마지막 실행을 기록하지 않으며, 그들은 스케줄러가 불을 수 없습니다. 저장 오류는 건너뛰지 않습니다. 이전의 호출 거부.</p>
<blockquote>
<p><code>events$</code>, <code>jobSkips$</code> 또는 <code>nestjs:locks:*</code> 채널에 가입자는 <code>uncaughtException</code>로 오류를 다시 수정해야 합니다. Skip 구독자는 각 진드기에 실행되므로 틱 내에서 한 번의 쇼에서 버그가 발생했습니다.</p>
</blockquote>
<h3 id="errors">오류</h3>
<p>그들 중 아무도 HTTP 상태를 운반 : contention은 콜러의 실수가 아니며 핸들러는 응답을 선택합니다 (손이 <code>409</code> 또는 <code>503</code>에 의해 내보내기을 중단). <a href="#/reliability/locks#run-the-export-by-hand">↗ Run the export by hand</a></p>
<table>
<thead>
<tr>
<th>오류</th>
<th>(주)이엔</th>
<th>때 제기</th>
</tr>
</thead>
<tbody><tr>
<td><code>LocksError</code></td>
<td>아무도</td>
<td>아래 세 가지 기본 클래스</td>
</tr>
<tr>
<td><code>LockNotAcquiredError</code></td>
<td><code>key</code>, <code>waitMs</code>, <code>reason</code></td>
<td><code>withLock()</code>은 <code>wait</code> (<code>reason: 'taken'</code>) 내에서 잠금을 받지 못하거나 애플리케이션은 종료 (<code>'shutdown'</code>)</td>
</tr>
<tr>
<td><code>LockLostError</code></td>
<td><code>key</code>, <code>fencingToken</code>, <code>detectedBy</code></td>
<td>분실된 자물쇠의 <code>signal</code> 낙관 이유 : 저장은 확인된 한 (<code>'deadline'</code>)없이 <code>'renewal'</code> 또는 <code>ttl</code>를 갱신하지 않는 저장</td>
</tr>
<tr>
<td><code>LockStoreTimeoutError</code></td>
<td><code>key</code>, <code>method</code>, <code>timeoutMs</code></td>
<td>저장 통화 (<code>method</code> : <code>'acquire'</code>, <code>'renew'</code> 또는 <code>'release'</code>)는 <code>storeTimeout</code> 내에서 응답하지 않았습니다.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>@nestjs/locks</code> runs a scheduled job, or any other code, on one instance at a time, with leases that every instance of the application checks in a shared store.</p>
<p>An online store for cat food and supplies runs two scheduled jobs with <code>@nestjs/schedule</code>. Every night at 02:00 an export sends the day's invoices to the accounting system, and every five minutes a reconciliation asks the warehouse for a full stock count and writes it to the products table. Both work on one instance. In production the order API runs on three, and <code>@nestjs/schedule</code> fires every <code>@Cron()</code> on each of them:</p>
<ul>
<li>The accounting system records every invoice three times.</li>
<li>The warehouse is asked for three full counts every five minutes. A full count pages through the whole catalog, and at month end it takes longer than five minutes, so the next tick starts a second count alongside the first, then a third.</li>
</ul>
<p>The usual fixes have holes. A <code>RUN_JOBS=true</code> instance works until a rolling deploy has two of them for a minute, or the job instance is the one that dies. A <code>SET NX</code> key in Redis at the top of the job works until its holder pauses for longer than the key's TTL, in a stop-the-world garbage collection or behind a network partition: another instance takes the key, and when the first one wakes up it finishes its run believing it still holds it. Two writers again, and neither knows. <code>waitForCompletion: true</code> on <code>@Cron()</code> stops a job from overlapping itself, on one instance.</p>
<p><code>@nestjs/locks</code> turns a job into something one instance holds: a <strong>lease</strong> that the holder keeps renewing while it is up, checked in a store every instance shares. Two decorators put it on a scheduled job, <code>@OnOneInstance()</code> and <code>@WithoutOverlapping()</code>, in the spirit of Laravel's <code>onOneServer()</code> and <code>withoutOverlapping()</code>. Under them is a distributed lock you can also take yourself, with the two things a lock needs to be trusted: an <code>AbortSignal</code> that aborts when the lease is lost, and a <strong>fencing token</strong> that grows with every acquisition of a key, so a write from a holder that paused past its lease can be refused. A leader election is the same lease, held for as long as the leader lives.</p>
<p>In this tutorial, you'll add it to the store, on PostgreSQL with Drizzle:</p>
<ul>
<li>Prove the duplicate runs with a test, on three instances of the app.</li>
<li>Keep the locks in a table of the application's database.</li>
<li>Run each job on one instance, with a handover when that instance dies.</li>
<li>Keep a long stock count from overlapping itself.</li>
<li>Fence the stock writes, so a paused instance can't overwrite a fresher count.</li>
<li>Run the export by hand from an admin endpoint, never alongside the scheduled run.</li>
<li>Keep the locks in Redis instead.</li>
<li>Hold the warehouse's alert feed on one instance, with a leader election.</li>
</ul>
<h2 id="installation">Installation</h2>
<p>To get started, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/locks</code></pre>
<h2 id="see-the-problem">See the problem</h2>
<p>This is the application before the tutorial. The nightly export takes every placed order that has no invoice yet, uploads the batch, and marks the orders with the batch id:</p>
<pre data-lang='typescript title="invoices/invoice-export.job.step-1"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Cron } from '@nestjs/schedule';
import { and, eq, inArray, isNull } from 'drizzle-orm';
import type { Database } from '../database/drizzle.js';
import { orders } from '../database/schema.js';
import { AccountingClient } from './accounting.client.js';

@Injectable()
export class InvoiceExportJob {
  private readonly logger = new Logger(InvoiceExportJob.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly accountingClient: AccountingClient,
  ) {}

  @Cron(process.env.INVOICE_EXPORT_CRON ?? '0 2 * * *', { name: 'invoice-export', timeZone: 'Europe/Warsaw' })
  async exportInvoices() {
    // Every placed order without an invoice, not "yesterday's orders": a night
    // the export didn't run is caught up the next night.
    const pending = await this.db
      .select()
      .from(orders)
      .where(and(eq(orders.status, 'placed'), isNull(orders.invoicedAt)))
      .orderBy(orders.placedAt);
    if (pending.length === 0) {
      return;
    }

    const batch = await this.accountingClient.uploadInvoices(
      pending.map((order) =&gt; ({
        orderId: order.id,
        userId: order.userId,
        total: order.total,
        placedAt: order.placedAt.toISOString(),
      })),
    );
    await this.db
      .update(orders)
      .set({ invoicedAt: new Date(), invoiceBatch: batch.batchId })
      .where(inArray(orders.id, pending.map((order) =&gt; order.id)));
    this.logger.log(\`Exported \${pending.length} invoices in batch \${batch.batchId}\`);
  }
}</code></pre>
<p>The accounting system records every batch it receives, so a batch uploaded twice is recorded twice. The reconciliation asks the warehouse for the counts and writes them:</p>
<pre data-lang='typescript title="inventory/stock-reconciliation.job.step-1"'><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { StockRepository } from './stock.repository.step-1.js';
import { WarehouseClient } from './warehouse.client.js';

@Injectable()
export class StockReconciliationJob {
  private readonly logger = new Logger(StockReconciliationJob.name);

  constructor(
    private readonly warehouseClient: WarehouseClient,
    private readonly stockRepository: StockRepository,
  ) {}

  @Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
  async reconcileStock() {
    const counts = await this.warehouseClient.stockCounts();
    const written = await this.stockRepository.writeStock(counts);
    this.logger.log(\`Reconciled stock for \${written} products\`);
  }
}</code></pre>
<p>The cron expressions come from the environment, with the real schedule as the default, so the tests and the <a href="#/reliability/locks#try-it">Try it</a> section can speed them up or turn them off. <code>AccountingClient</code> and <code>WarehouseClient</code> stand in for the two external systems; each counts what it was asked to do. The database is the application's, registered with <code>DrizzleModule</code> in <code>app.module.ts</code> and injected with <code>@InjectDrizzle()</code>.</p>
<blockquote>
<p><strong>Hint</strong> The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, so a missing variable stops the application at startup rather than at the first request, and read the values from <code>ConfigService</code>.</p>
</blockquote>
<p>Before changing anything, prove the problem. The test starts three instances of the application in one process, on one database (PostgreSQL in-process with <a href="https://pglite.dev">PGlite</a>, or a PostgreSQL server when one is configured), and fires the schedules on each of them through <code>@nestjs/schedule</code>'s own registry, the way 02:00 would:</p>
<pre data-lang='typescript title="test/step-1.duplicate-runs.e2e-spec"'><code>describe.each(targets)('three instances with plain @Cron() jobs, on %s', (_, target) =&gt; {
  let database: TestDatabase;
  let accounting: FakeAccounting;
  let warehouse: FakeWarehouse;
  let instances: TestingModule[];
  let logger: CapturingLogger;

  beforeEach(async (context) =&gt; {
    if (!target) {
      return context.skip();
    }
    database = await openDatabase(target, 'locks_step_1');
    accounting = new FakeAccounting();
    warehouse = new FakeWarehouse();
    logger = new CapturingLogger();
    instances = [];
    for (let i = 0; i &lt; 3; i++) {
      instances.push(await startInstance({ database, module: StepOneApp, accounting, warehouse, logger }));
    }
  });
  afterEach(async () =&gt; {
    for (const app of instances ?? []) {
      await app.close();
    }
    await database?.close();
  });

  /**
   * 02:00: every instance's scheduler fires the job, through @nestjs/schedule's own
   * callback (which doesn't wait for the job to finish).
   */
  const tick = (name: string) =&gt;
    Promise.all(instances.map((app) =&gt; app.get(SchedulerRegistry).getCronJob(name).fireOnTick()));

  it('records every invoice three times', async () =&gt; {
    await tick('invoice-export');
    await until(() =&gt; logger.matching('Exported 3 invoices').length === 3);
    const orders = ['ord_1001', 'ord_1002', 'ord_1004'];
    expect(booked(accounting)).toEqual([orders, orders, orders]);
    // The orders point at whichever batch wrote last; the accounting system has all three.
    const rows = await database.query&lt;{ invoice_batch: string }&gt;(
      "SELECT DISTINCT invoice_batch FROM orders WHERE status = 'placed'",
    );
    expect(rows).toHaveLength(1);
  });

  it('asks the warehouse for three full counts every five minutes', async () =&gt; {
    await tick('stock-reconciliation');
    await until(() =&gt; logger.matching('Reconciled stock').length === 3);
    expect(warehouse.counts).toBe(3);
  });
});</code></pre>
<p>Three batches, each with the same three orders, and three full counts. The <code>orders</code> table looks fine afterwards, every order has a batch id, which is why this goes unnoticed until accounting calls.</p>
<h2 id="keep-locks-in-your-database">Keep locks in your database</h2>
<p><code>@nestjs/locks</code> works as soon as you import <code>LocksModule</code>, on an in-memory store. That store excludes callers in one process only: three instances would each have their own, all three would take "the" lock, and nothing would change. The locks need a store every instance shares, and the package doesn't ship one. It defines the contract, the <code>LockStore</code> interface, and you implement it in a provider of your application with the database it already has.</p>
<p>This section shows that store twice: first with Drizzle on PostgreSQL, registered through <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a> with the <code>pg</code> driver, which is the tutorial's path, and then, under "With TypeORM" at the end of the section, the same store for an application whose ORM is TypeORM. Take one of the two, or keep the locks in Redis with <a href="#/reliability/locks#the-store-on-redis">the store on Redis</a>. With Drizzle, a lock is one row per key:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>// The locks, read and written by DrizzleLockStore: one row per lock key.

export const locks = pgTable('locks', {
  key: text('key').primaryKey(),
  /** The holder's id; null once released. */
  owner: text('owner'),
  fencingToken: bigint('fencing_token', { mode: 'number' }).notNull(),
  /** On the database's clock: every instance agrees on it. */
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
});

/** Fencing tokens for every key: a sequence never goes back, so they only grow. */
export const locksFencingTokenSeq = pgSequence('locks_fencing_token_seq');</code></pre>
<p>drizzle-kit writes the migration:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=locks
$ npx drizzle-kit migrate</code></pre>
<pre data-lang='sql title="drizzle/0002_locks.sql"'><code>CREATE SEQUENCE "public"."locks_fencing_token_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--&gt; statement-breakpoint
CREATE TABLE "locks" (
	"key" text PRIMARY KEY NOT NULL,
	"owner" text,
	"fencing_token" bigint NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);</code></pre>
<p>The contract has three methods, and each takes the lock key and an <code>owner</code> first: a random id the package draws for each acquisition. Durations arrive in whole milliseconds.</p>
<ul>
<li><code>acquire(key, owner, ttl)</code> takes the key if no live lock holds it, and returns the lock's fencing token, or reports that the key is taken. It must be atomic: of any number of concurrent callers, exactly one may win.</li>
<li><code>renew(key, owner, ttl)</code> is the heartbeat. It moves the expiry to <code>ttl</code> from now, if <code>owner</code> still holds a live lock on the key. The package calls it every <code>ttl / 3</code> while a lock is held.</li>
<li><code>release(key, owner)</code> gives the lock back, if <code>owner</code> still holds it.</li>
</ul>
<p>"If <code>owner</code> still holds it" has to be checked in the same statement that writes: checked in a separate read first, a takeover could slip in between. And the store measures <code>ttl</code> with its own clock, so every instance agrees on when a lock expires whatever their clocks say. With Drizzle, that is one conditional insert and two conditional updates:</p>
<pre data-lang='typescript title="database/drizzle-lock.store"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import { and, eq, gt, sql } from 'drizzle-orm';
import type { Database } from './drizzle.js';
import { locks } from './schema.js';

/** \`ttl\` from now, on the database's clock. */
const expiresIn = (ttl: number) =&gt; sql\`clock_timestamp() + \${ttl} * interval '1 millisecond'\`;

/** The lock on \`key\`, if \`owner\` still holds it: the compare-and-set of renew() and release(). */
const heldBy = (key: string, owner: string) =&gt;
  and(eq(locks.key, key), eq(locks.owner, owner), gt(locks.expiresAt, sql\`clock_timestamp()\`));

@Injectable()
export class DrizzleLockStore implements LockStore {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    // One statement: insert the lock, or take over a released or expired one. Of any number
    // of concurrent callers, one inserts or updates the row; the others find it held.
    const [row] = await this.db
      .insert(locks)
      .values({ key, owner, fencingToken: sql\`nextval('locks_fencing_token_seq')\`, expiresAt: expiresIn(ttl) })
      .onConflictDoUpdate({
        target: locks.key,
        // nextval() here runs after the row is locked: a later holder always gets a
        // greater token than the one before it. The row's own token is the floor, so a
        // sequence that went back (a restore, a failover) can't hand a key an old token.
        set: {
          owner,
          fencingToken: sql\`greatest(nextval('locks_fencing_token_seq'), \${locks.fencingToken} + 1)\`,
          expiresAt: expiresIn(ttl),
        },
        setWhere: sql\`\${locks.owner} is null or \${locks.expiresAt} &lt;= clock_timestamp()\`,
      })
      .returning({ fencingToken: locks.fencingToken });
    return row ? { acquired: true, fencingToken: row.fencingToken } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    const rows = await this.db
      .update(locks)
      .set({ expiresAt: expiresIn(ttl) })
      .where(heldBy(key, owner))
      .returning({ key: locks.key });
    return rows.length === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    // Keep the row, so the next acquire() always takes the update path above, whose token is
    // drawn after the row is locked.
    const rows = await this.db
      .update(locks)
      .set({ owner: null })
      .where(heldBy(key, owner))
      .returning({ key: locks.key });
    return rows.length === 1;
  }
}</code></pre>
<p>A few things about this store:</p>
<ul>
<li><strong><code>acquire()</code> is one statement.</strong> The insert wins a key that has no row; the <code>ON CONFLICT DO UPDATE</code> with its <code>WHERE</code> takes over a released or expired one, and PostgreSQL re-checks that <code>WHERE</code> against the row after it locked it. Of many callers racing for the same key, one gets a row back and the rest get nothing. A <code>SELECT</code> followed by an <code>INSERT</code> would let several of them in.</li>
<li><strong>The fencing token comes from a sequence</strong>, drawn inside the statement, after the row lock. A sequence never goes back, so every acquisition of a key gets a greater token than the one before, across releases and expiries. It has gaps, because a caller that lost the race still consumed a value; that doesn't matter. The <code>greatest()</code> makes the row's own token the floor of the next one: if the sequence ever does go back (a restore from a backup, a failover to a replica that lagged), a key still can't get a token it had before. <a href="#/reliability/locks#fence-the-writes">Fence the writes</a> shows what the token is for.</li>
<li><strong><code>release()</code> keeps the row</strong> and clears the owner, so the next acquisition always takes the update path. With a delete, an insert that drew its token early could win the key after a later holder had already released it, and hand out a smaller token.</li>
<li><strong><code>clock_timestamp()</code></strong>, not <code>now()</code>: <code>now()</code> is the transaction's start time, which is what a lock's expiry must not depend on.</li>
<li>Why a table and not <code>pg_advisory_lock()</code>: an advisory lock is bound to a session, so the holder would have to keep one connection checked out of the pool for the whole critical section, would lose the lock without knowing when that connection drops, can't renew it, and gets no expiry for a paused holder and no fencing token. A row has all of that, through any pool.</li>
</ul>
<p>The package ships the contract as a test suite, so you can prove the store before you rely on it. <code>lockStoreContract()</code> returns cases for any test runner, and <code>concurrent: true</code> adds the races:</p>
<pre data-lang='typescript title="test/step-2.drizzle-lock-store.e2e-spec"'><code>describe('DrizzleLockStore on PGlite, the LockStore contract', () =&gt; {
  const client = new PGlite();
  const db = drizzlePglite({ client }) as unknown as Database;
  beforeAll(() =&gt; migratePglite(db as never, { migrationsFolder }));
  afterAll(() =&gt; client.close());

  // The concurrency cases run too; with one connection, PGlite runs them one statement at a time.
  const cases = lockStoreContract(() =&gt; new DrizzleLockStore(db, new LocksStorage()), { concurrent: true });
  for (const c of cases) {
    it(c.name, c.run);
  }
});</code></pre>
<p>The example runs the same suite against a PostgreSQL server with a pool of 20 connections and 32 racing callers, where the statements really overlap. Run it that way in CI, on the PostgreSQL version you run in production.</p>
<p>Now register the module and the store, next to the application's <code>DrizzleModule</code>. The store is a plain provider; its constructor registers it, so there is nothing to configure:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { LocksModule } from '@nestjs/locks';
import { ScheduleModule } from '@nestjs/schedule';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DrizzleLockStore } from './database/drizzle-lock.store.js';
import * as schema from './database/schema.js';
import { InventoryModule } from './inventory/inventory.module.js';
import { InvoicesModule } from './invoices/invoices.module.js';

@Module({
  imports: [
    // A pg pool on DATABASE_URL, closed in onApplicationShutdown(), after running jobs
    // finished and handed their locks back. The jobs and the store inject it with @InjectDrizzle().
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    InvoicesModule,
    InventoryModule,
  ],
  providers: [DrizzleLockStore],
})
export class AppModule {}</code></pre>
<p><code>LocksModule.forRoot()</code> takes a <code>ttl</code> (the default is <code>'30s'</code>: how long a lock lives without a renewal, so how soon another instance takes over after a crash), a <code>storeTimeout</code> (the default is <code>'10s'</code>: how long to wait for each store call before it fails, so a store that stops answering can't hang a job, a request or the shutdown), a <code>clock</code> for tests, and <code>allowInMemoryStorage</code>. <code>forRootAsync()</code> takes the same options from a factory. The module is global, so <code>Locks</code>, <code>LocksContext</code> and <code>LocksStorage</code> are available everywhere. When it initializes, it logs the store in use:</p>
<pre data-lang="bash"><code>[Nest] 1270  - 09/24/2026, 9:44:02 AM     LOG [LocksModule] LocksStorage: DrizzleLockStore</code></pre>
<p>With nothing registered, the line names <code>InMemoryLockStore</code> and what that means. With <code>NODE_ENV=production</code> and nothing registered, the application doesn't start, because in memory every instance would take the same lock and run the same job:</p>
<pre data-lang="bash"><code>Error: LocksStorage: no LockStore is registered, and NODE_ENV is "production": in memory, a lock only excludes callers in this process, so every instance of the app would take the same lock and run the same job. Implement LockStore in a provider that injects LocksStorage and calls \`storage.registerSource(this)\` in its constructor, or set \`allowInMemoryStorage: true\` in the LocksModule options to run in memory anyway (one instance).</code></pre>
<p><strong>With TypeORM.</strong> The same store for an application whose ORM is TypeORM, on the same table and sequence. Drizzle stays the tutorial's path: take this store instead of the one above, not next to it. The table is an entity, and every column states its type, so that the TypeORM CLI, which loads it without decorator metadata, sees the same schema as the application:</p>
<pre data-lang='typescript title="typeorm/lock.entity"'><code>import { Column, Entity, PrimaryColumn } from 'typeorm';

// The locks table, read and written by TypeOrmLockStore: the same table as the Drizzle
// schema in src/database/schema.ts. Every column states its type, so the entity loads the
// same with or without emitted decorator metadata (the TypeORM CLI runs it through tsx,
// which emits none).

@Entity('locks')
export class LockEntity {
  @PrimaryColumn({ type: 'text' })
  key: string;

  /** The holder's id; null once released. */
  @Column({ type: 'text', nullable: true })
  owner: string | null;

  /** Drawn from locks_fencing_token_seq, which the migration creates. \`pg\` returns a bigint as a string. */
  @Column({ type: 'bigint', name: 'fencing_token' })
  fencingToken: string;

  /** On the database's clock: every instance agrees on it. */
  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}</code></pre>
<p>The TypeORM CLI and <code>TypeOrmModule</code> share one set of options, in a data source file:</p>
<pre data-lang='typescript title="typeorm/data-source.ts"'><code>import { DataSource, type DataSourceOptions } from 'typeorm';
import { LockEntity } from './lock.entity.js';
import { Locks1790321710846 } from './migrations/1790321710846-Locks.js';

/** What the application's TypeOrmModule and the TypeORM CLI share. */
export const dataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [LockEntity],
  migrations: [Locks1790321710846],
} satisfies DataSourceOptions;

// The TypeORM CLI's data source: \`migration:generate\` compares the entities with this database.
export default new DataSource(dataSourceOptions);</code></pre>
<p>Generate the migration from the entity, against a database with your previous migrations applied. The CLI needs a TypeScript loader for the data source file; this uses <code>tsx</code>:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Locks -d src/typeorm/data-source.ts --pretty
Migration /store/src/typeorm/migrations/1790321710846-Locks.ts has been generated successfully.</code></pre>
<p>TypeORM has no entity for a sequence, so the migration it writes creates the table alone. Add the sequence to it yourself, before the table, and drop it in <code>down()</code>:</p>
<pre data-lang='typescript title="typeorm/migrations/1790321710846-Locks.ts"'><code>import { MigrationInterface, QueryRunner } from "typeorm";

export class Locks1790321710846 implements MigrationInterface {
    name = 'Locks1790321710846'

    public async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
        // Added by hand: TypeORM has no entity for a sequence, so the CLI doesn't generate it.
        await queryRunner.query(\`
            CREATE SEQUENCE "locks_fencing_token_seq"
        \`);
        await queryRunner.query(\`
            CREATE TABLE "locks" (
                "key" text NOT NULL,
                "owner" text,
                "fencing_token" bigint NOT NULL,
                "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL,
                CONSTRAINT "PK_c6e1e10d298aec42ba087dd57e5" PRIMARY KEY ("key")
            )
        \`);
    }

    public async down(queryRunner: QueryRunner): Promise&lt;void&gt; {
        await queryRunner.query(\`
            DROP TABLE "locks"
        \`);
        await queryRunner.query(\`
            DROP SEQUENCE "locks_fencing_token_seq"
        \`);
    }

}</code></pre>
<p><code>migrations</code> in the data source lists it. Apply it, and check that the entity and the database agree. The check doesn't compare sequences, so the one you added doesn't count as a change:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:run -d src/typeorm/data-source.ts
$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Check -d src/typeorm/data-source.ts --check
No changes in database schema were found</code></pre>
<p>Now the store, under the same rules as the Drizzle one:</p>
<pre data-lang='typescript title="typeorm/typeorm-lock.store"'><code>import { Injectable } from '@nestjs/common';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import { DataSource } from 'typeorm';
import { LockEntity } from './lock.entity.js';

/** \`ttl\` from now, on the database's clock. */
const EXPIRES_IN = "clock_timestamp() + :ttl * interval '1 millisecond'";

/** The lock on \`key\`, if \`owner\` still holds it: the compare-and-set of renew() and release(). */
const HELD_BY = 'key = :key AND owner = :owner AND expires_at &gt; clock_timestamp()';

@Injectable()
export class TypeOrmLockStore implements LockStore {
  constructor(
    private readonly dataSource: DataSource,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    // One statement: insert the lock, or take over a released or expired one. It is SQL
    // because the takeover draws its token from the locked row, which orUpdate() can't
    // express: it sets each column from EXCLUDED, whose nextval() ran before the row lock.
    const rows: { fencing_token: string }[] = await this.dataSource.query(
      \`INSERT INTO locks (key, owner, fencing_token, expires_at)
       VALUES ($1, $2, nextval('locks_fencing_token_seq'), clock_timestamp() + $3 * interval '1 millisecond')
       ON CONFLICT (key) DO UPDATE SET
         owner = EXCLUDED.owner,
         fencing_token = greatest(nextval('locks_fencing_token_seq'), locks.fencing_token + 1),
         expires_at = clock_timestamp() + $3 * interval '1 millisecond'
       WHERE locks.owner IS NULL OR locks.expires_at &lt;= clock_timestamp()
       RETURNING fencing_token\`,
      [key, owner, ttl],
    );
    const [row] = rows;
    // \`pg\` returns a bigint as a string; the package takes the token as a number.
    return row ? { acquired: true, fencingToken: Number(row.fencing_token) } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    const { affected } = await this.dataSource
      .createQueryBuilder()
      .update(LockEntity)
      .set({ expiresAt: () =&gt; EXPIRES_IN })
      .where(HELD_BY, { key, owner, ttl })
      .execute();
    return affected === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    // Keep the row, so the next acquire() always takes the update path above, whose token is
    // drawn after the row is locked.
    const { affected } = await this.dataSource
      .createQueryBuilder()
      .update(LockEntity)
      .set({ owner: null })
      .where(HELD_BY, { key, owner })
      .execute();
    return affected === 1;
  }
}</code></pre>
<ul>
<li><strong><code>acquire()</code> is the one statement written as SQL</strong>, through <code>dataSource.query()</code>. The insert query builder's <code>orUpdate()</code> writes an <code>ON CONFLICT DO UPDATE</code>, with the <code>WHERE</code> in its <code>overwriteCondition</code> option, but it sets every column from <code>EXCLUDED</code>: the token would be the one the insert drew before the row was locked, which a later holder of the key may already have passed. The SQL draws it in the <code>SET</code>, after the row lock, as the Drizzle store does.</li>
<li><strong><code>renew()</code> and <code>release()</code></strong> are the update query builder with the owner and the expiry in the <code>WHERE</code>, and read <code>affected</code>. Never <code>save()</code>, and no <code>findOneBy()</code> first: a read before the write lets a takeover slip in between.</li>
<li><strong>The token is converted with <code>Number()</code>.</strong> <code>pg</code> returns a <code>bigint</code> column as a string, and the package refuses a string token.</li>
<li><strong>Use it</strong> in place of the Drizzle store: <code>TypeOrmModule.forRoot(dataSourceOptions)</code> in <code>AppModule</code>, and <code>TypeOrmLockStore</code> in its providers instead of <code>DrizzleLockStore</code>. It injects the <code>DataSource</code> that <code>TypeOrmModule</code> provides, and the startup line names <code>TypeOrmLockStore</code>.</li>
</ul>
<p>The contract suite runs on it unchanged, with the concurrency cases. TypeORM connects through <code>pg</code>, so the suite needs a PostgreSQL server and is skipped without one. Three more cases check that a key's tokens keep growing after the sequence went back, that the entity and the migration agree (what <code>migration:generate --check</code> checks), and that the store registers itself when provided in a module:</p>
<pre data-lang='typescript title="test/typeorm-lock.store.e2e-spec"'><code>/**
 * TypeOrmLockStore against the package's contract suite (\`@nestjs/locks/testing\`), on
 * PostgreSQL (the server in SQL_TEST_PG_URL, else a throwaway local cluster; see
 * test-support/postgres.ts), with the migration the TypeORM CLI generated. A pool, so the
 * concurrency cases race for real. Skipped, with the reason, without a server.
 */
import { Logger } from '@nestjs/common';
import { LocksModule, LocksStorage } from '@nestjs/locks';
import { lockStoreContract } from '@nestjs/locks/testing';
import { Test } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { startPostgres } from '../../../test-support/postgres.js';
import { dataSourceOptions } from '../src/typeorm/data-source.js';
import { TypeOrmLockStore } from '../src/typeorm/typeorm-lock.store.js';

const { postgres, reason } = await startPostgres();
afterAll(() =&gt; postgres?.stop());

describe.skipIf(!postgres)(\`TypeOrmLockStore on PostgreSQL\${postgres ? '' : \` (skipped: \${reason})\`}\`, () =&gt; {
  let dataSource: DataSource;
  let url: string;

  beforeAll(async () =&gt; {
    url = await postgres!.createDatabase('locks_typeorm_store');
    dataSource = await new DataSource({ ...dataSourceOptions, url, poolSize: 20 }).initialize();
    await dataSource.runMigrations();
  });
  afterAll(() =&gt; dataSource?.destroy());

  describe('the LockStore contract', () =&gt; {
    // The expiry cases wait in real time: the store reads the database's clock.
    const cases = lockStoreContract(() =&gt; new TypeOrmLockStore(dataSource, new LocksStorage()), { concurrent: { callers: 32 } });
    for (const c of cases) {
      it(c.name, c.run);
    }
  });

  it("keeps a key's tokens growing after the sequence went back (a restore, a failover to a lagging replica)", async () =&gt; {
    const store = new TypeOrmLockStore(dataSource, new LocksStorage());
    const key = \`reset-\${Date.now()}\`;
    await dataSource.query("SELECT setval('locks_fencing_token_seq', 1000)");
    const before = await store.acquire(key, 'a', 5_000);
    expect(before.acquired).toBe(true);
    expect(await store.release(key, 'a')).toBe(true);
    await dataSource.query('ALTER SEQUENCE locks_fencing_token_seq RESTART WITH 1');
    const after = await store.acquire(key, 'b', 5_000);
    expect(after.acquired).toBe(true);
    expect((after as { fencingToken: number }).fencingToken).toBeGreaterThan((before as { fencingToken: number }).fencingToken);
  });

  it('has a migration that matches the entity (what \`migration:generate --check\` checks)', async () =&gt; {
    const { upQueries } = await dataSource.driver.createSchemaBuilder().log();
    expect(upQueries.map((query) =&gt; query.query)).toEqual([]);
  });

  it('registers itself when provided in a module', async () =&gt; {
    const log = vi.spyOn(Logger.prototype, 'log').mockImplementation(() =&gt; {});
    const app = await Test.createTestingModule({
      imports: [TypeOrmModule.forRoot({ ...dataSourceOptions, url }), LocksModule.forRoot()],
      providers: [TypeOrmLockStore],
    }).compile();
    await app.init();
    try {
      expect(app.get(LocksStorage).source).toBe(app.get(TypeOrmLockStore));
      expect(log).toHaveBeenCalledWith('LocksStorage: TypeOrmLockStore');
    } finally {
      log.mockRestore();
      await app.close();
    }
  });
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Using Prisma? <a href="#/reliability/locks#the-store-contract">The store contract</a>, after the tutorial, lists what the store must guarantee and how Prisma expresses the atomic methods. Test your store against the same cases.</p>
</blockquote>
<h2 id="run-each-job-on-one-instance">Run each job on one instance</h2>
<p>Add <code>@OnOneInstance()</code> to both jobs, next to <code>@Cron()</code>:</p>
<pre data-lang='typescript title="invoices/invoice-export.job.step-3"'><code>import { OnOneInstance } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';</code></pre>
<pre data-lang='typescript title="invoices/invoice-export.job.step-3"'><code>@Cron(process.env.INVOICE_EXPORT_CRON ?? '0 2 * * *', { name: 'invoice-export', timeZone: 'Europe/Warsaw' })
@OnOneInstance({ key: 'invoices:nightly-export' })
async exportInvoices() {</code></pre>
<pre data-lang='typescript title="inventory/stock-reconciliation.job.step-3"'><code>@Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
@OnOneInstance({ key: 'inventory:stock-reconciliation' })
async reconcileStock() {</code></pre>
<p>That is the whole change. What it does:</p>
<ul>
<li><strong>The first instance whose scheduler fires the job takes the job's lease</strong>, a lock named after the key with an <code>:owner</code> suffix, and keeps renewing it every <code>ttl / 3</code> for as long as it is up. It runs this tick and every tick after it.</li>
<li><strong>On the other instances, the tick is skipped</strong>: the call resolves without running the method, a debug line says why, and <code>LocksEvents.jobSkips$</code> reports it (<a href="#/reliability/locks#events">Events</a>). Nothing is queued; the job's schedule is the schedule.</li>
<li><strong>When the owner dies</strong>, it stops renewing, the lease expires <code>ttl</code> (30 seconds) later, and the first instance whose tick comes after that takes the job over. When the owner shuts down cleanly, it finishes the runs in progress, hands the lease back, and the next tick anywhere takes it.</li>
<li><strong>The decorators wrap the method.</strong> <code>@nestjs/schedule</code> isn't patched, and it doesn't know they are there: its explorer finds the <code>@Cron()</code> metadata on the wrapper, in either decorator order, and calls the wrapper, which asks <code>LocksModule</code> whether this call may run. <code>@Interval()</code> and <code>@Timeout()</code> jobs work the same way, and so does calling the method yourself.</li>
<li><strong>The key</strong> defaults to <code>ClassName.methodName</code>. Set it on a job that must never run twice: a renamed class or method changes the default, and during a rolling deploy the old and the new instances would each run the job once. Two jobs with the same default key fail at startup, and so does a job whose key is another job's lease (<code>&lt;key&gt;:owner</code>) or an election's key: they would exclude each other silently.</li>
</ul>
<p>Ownership is sticky on purpose. A race per tick would be simpler, but a tick isn't an instant: the instances' clocks differ by tens of milliseconds, so a per-tick lock would have to outlive the run by the skew, and a fast job would need a "ran at" record to stop a lagging instance from running the tick again. A lease held between ticks has none of that, at the cost of one instance running all of a job's ticks, which a scheduled job rarely minds.</p>
<p>What about a tick that nobody runs? While the owner is down, up to <code>ttl</code> of ticks are skipped, and the nightly export can fall on those thirty seconds. <strong>Missed ticks aren't caught up</strong>: nothing records when a job last ran. Write jobs that do everything that is due rather than "yesterday's". The export takes every order without an invoice, so a night it didn't run is caught up the next night; the reconciliation writes the current counts, so a missed tick costs five minutes of staleness. A job whose ticks each do something distinct keeps that record in its own table.</p>
<p>The test from <a href="#/reliability/locks#see-the-problem">See the problem</a>, with the new jobs and the store, now records every invoice once, and the test that stops an instance from renewing (its clock stands still, as if the process had died) shows the handover:</p>
<pre data-lang='typescript title="test/step-3.one-instance.e2e-spec"'><code>it('records every invoice once, and counts the stock once per tick', async () =&gt; {
  const apps = [await start(), await start(), await start()];
  await tick(apps, 'export');
  expect(booked(accounting)).toEqual([['ord_1001', 'ord_1002', 'ord_1004']]);
  await tick(apps, 'reconcile');
  await tick(apps, 'reconcile');
  expect(warehouse.counts).toBe(2);
  expect(logger.matching(/runs on this instance \\(lease "inventory:stock-reconciliation:owner"/)).toHaveLength(1);
  expect(logger.matching('Skipped StockReconciliationJob.reconcileStock: it runs on another instance')).toHaveLength(4);
});</code></pre>
<pre data-lang='typescript title="test/step-3.one-instance.e2e-spec"'><code>it('moves the job to another instance when its owner dies, after ttl', async () =&gt; {
  // A's clock stands still: it stops renewing, as if its process died.
  const crashed = await start({ clock: new ManualLockClock(), ttl: '1s' });
  const survivor = await start({ ttl: '1s' });
  await tick([crashed, survivor], 'export');
  expect(booked(accounting)).toHaveLength(1);

  await database.query("INSERT INTO orders (id, user_id, items, total, status, placed_at) VALUES ('ord_1005', 'usr_dave', '[]', 999, 'placed', now())");
  expect(await survivor.get(InvoiceExportJob).exportInvoices()).toBeUndefined(); // the lease is still A's
  await sleep(1_200); // the database's clock passes A's lease
  await survivor.get(InvoiceExportJob).exportInvoices();
  expect(booked(accounting)).toEqual([['ord_1001', 'ord_1002', 'ord_1004'], ['ord_1005']]);
});</code></pre>
<p><code>ManualLockClock</code> is the package's clock for tests: it only moves when told to. An instance on it never renews, so the database, on its own clock, expires the instance's locks after <code>ttl</code>.</p>
<h2 id="dont-let-a-long-run-overlap-itself">Don't let a long run overlap itself</h2>
<p><code>@OnOneInstance()</code> puts the reconciliation on one instance. It doesn't stop that instance from starting the next count while the last one is still running, and neither does a plain <code>@Cron()</code>. At month end the count takes longer than five minutes, so the warehouse gets a second full count, then a third. Add <code>@WithoutOverlapping()</code>:</p>
<pre data-lang='typescript title="inventory/stock-reconciliation.job.step-4"'><code>@Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
@OnOneInstance({ key: 'inventory:stock-reconciliation' })
@WithoutOverlapping()
async reconcileStock() {</code></pre>
<p>A run now takes a second lock, named after the same key (the two decorators on one method share it), holds it for the whole run, renewing it, and releases it when the run ends. A tick that finds the lock held is skipped, on this instance or any other: the ticks during a long count are dropped, and the first tick after it runs. If the run crashes, the lock expires after <code>ttl</code> and the next tick runs. <code>@WithoutOverlapping()</code> on its own, without <code>@OnOneInstance()</code>, means "any instance, one run at a time".</p>
<p>The test drives two instances on one <code>ManualLockClock</code>, holds a count open, and advances the clock through three ticks:</p>
<pre data-lang='typescript title="test/step-4.without-overlapping.e2e-spec"'><code>it('with @WithoutOverlapping(), every tick during the run is skipped, then the next one runs', async () =&gt; {
  const [owner, other] = [await start(StepFourJob), await start(StepFourJob)];
  const slow = warehouse.pauseNext();
  const first = owner!.reconcileStock();
  await until(() =&gt; warehouse.counts === 1);
  for (let tick = 0; tick &lt; 3; tick++) {
    await clock.advance('5m'); // the run goes on, its locks renewed
    await Promise.all([owner!.reconcileStock(), other!.reconcileStock()]);
  }
  expect(warehouse.counts).toBe(1);
  expect(logger.matching('Skipped StockReconciliationJob.reconcileStock: a run is still in progress')).toHaveLength(3);
  expect(logger.matching('Skipped StockReconciliationJob.reconcileStock: it runs on another instance')).toHaveLength(3);
  slow.resume();
  await first;
  await clock.advance('5m');
  await Promise.all([owner!.reconcileStock(), other!.reconcileStock()]);
  expect(warehouse.counts).toBe(2);
});</code></pre>
<p><code>clock.advance('5m')</code> fires every renewal that falls due on the way, in order, and waits for each to reach the store, so fifteen minutes of a long run take a moment, with the run's locks renewed the whole time.</p>
<h2 id="fence-the-writes">Fence the writes</h2>
<p>A lease can't stop a holder that is paused. Take the reconciliation on instance A: it reads the counts from the warehouse (salmon kibble: 12), and then A stalls, in a stop-the-world garbage collection, a swap, a VM migration, a debugger. It stops renewing. Thirty seconds later the database expires its locks, and B takes the job over at its next tick: it reads fresher counts (three bags were sold and shipped since: salmon kibble: 9) and writes them. Then A wakes up and finishes its run, with the counts it read before the pause. Salmon kibble is back at 12, and the store sells three bags it doesn't have.</p>
<p>A's signal aborts at its next renewal, when the database refuses it, but a write that is already on its way goes through. Note what the lease does and doesn't promise. A holder counts its own deadline, <code>ttl</code> from the moment it sent the last renewal the store confirmed, which is before the store processed it: a holder that is running gives up no later than the store's expiry, so its signal aborts before any other instance can take the key. The window exists only for a holder that isn't running (paused, stopped, its event loop blocked): from the store's expiry until it runs again, it still believes it holds the lock. What stops its write is the <strong>fencing token</strong>: every acquisition of a key gets a token greater than every token the key had before, and the resource being written keeps the highest token it has seen and refuses a lower one. A's token is lower than B's, so A's late write updates nothing.</p>
<p>The products table gets a column for it:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>export const products = pgTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  /** In cents. */
  price: integer('price').notNull(),
  inStock: integer('in_stock').notNull(),
  /** The fencing token of the stock reconciliation run that last wrote \`inStock\`. */
  stockFencingToken: bigint('stock_fencing_token', { mode: 'number' }).notNull().default(0),
});</code></pre>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=stock_fencing_token
$ npx drizzle-kit migrate</code></pre>
<pre data-lang='sql title="drizzle/0003_stock_fencing_token.sql"'><code>ALTER TABLE "products" ADD COLUMN "stock_fencing_token" bigint DEFAULT 0 NOT NULL;</code></pre>
<p>The repository writes a count only if no run with a greater token has written that product, and records the token it wrote with, in the same statement:</p>
<pre data-lang='typescript title="inventory/stock.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, lte } from 'drizzle-orm';
import type { Database } from '../database/drizzle.js';
import { products } from '../database/schema.js';
import type { StockCount } from './warehouse.client.js';

@Injectable()
export class StockRepository {
  constructor(@InjectDrizzle() private readonly db: Database) {}

  /**
   * Writes the counts a reconciliation run read, fenced by the run's token: a product that a
   * newer run (a greater token) already wrote is left alone.
   */
  async writeStock(counts: StockCount[], fencingToken: number): Promise&lt;{ written: number; stale: number }&gt; {
    let written = 0;
    for (const { productId, count } of counts) {
      const rows = await this.db
        .update(products)
        .set({ inStock: count, stockFencingToken: fencingToken })
        .where(and(eq(products.id, productId), lte(products.stockFencingToken, fencingToken)))
        .returning({ id: products.id });
      written += rows.length;
    }
    return { written, stale: counts.length - written };
  }
}</code></pre>
<p>The job gets its token, and its signal, from <code>LocksContext</code>. <code>@nestjs/schedule</code> calls the method without arguments, so the context carries them, through <code>AsyncLocalStorage</code>, to every service the job calls:</p>
<pre data-lang='typescript title="inventory/stock-reconciliation.job"'><code>import { Injectable, Logger } from '@nestjs/common';
import { LocksContext, OnOneInstance, WithoutOverlapping } from '@nestjs/locks';
import { Cron, CronExpression } from '@nestjs/schedule';
import { StockRepository } from './stock.repository.js';
import { WarehouseClient } from './warehouse.client.js';

@Injectable()
export class StockReconciliationJob {
  private readonly logger = new Logger(StockReconciliationJob.name);

  constructor(
    private readonly warehouseClient: WarehouseClient,
    private readonly stockRepository: StockRepository,
    private readonly locksContext: LocksContext,
  ) {}

  @Cron(process.env.STOCK_RECONCILIATION_CRON ?? CronExpression.EVERY_5_MINUTES, { name: 'stock-reconciliation' })
  @OnOneInstance({ key: 'inventory:stock-reconciliation' })
  @WithoutOverlapping()
  async reconcileStock() {
    const { fencingToken, signal } = this.locksContext;
    // Aborts the count if this run loses its lock...
    const counts = await this.warehouseClient.stockCounts({ signal });
    // ...and the token stops a write that slips through anyway.
    const { written, stale } = await this.stockRepository.writeStock(counts, fencingToken!);
    if (stale &gt; 0) {
      this.logger.warn(\`Skipped \${stale} stale stock writes: a newer run (token &gt; \${fencingToken}) wrote those products\`);
    }
    this.logger.log(\`Reconciled stock for \${written} products (fencing token \${fencingToken})\`);
  }
}</code></pre>
<p>The token is the run lock's, a new and higher one for every run. The signal aborts when the run's lock or the instance's lease is lost, and its reason is a <code>LockLostError</code> that says how the loss was detected: the store refused a renewal, or <code>ttl</code> passed without one reaching the store. Pass the signal to what the job calls, <code>fetch</code>, the database driver, an HTTP client; a job that ignores it keeps running, as it would in any process. Nothing is killed.</p>
<p>The test reproduces the pause against PostgreSQL. Instance A runs on a <code>ManualLockClock</code>, so it stops renewing; the warehouse client holds A's count open after A read it; the shelves change; B takes over 1.2 seconds later (the test's <code>ttl</code> is one second) and writes salmon kibble: 9. Then A's count resumes:</p>
<pre data-lang='typescript title="test/step-5.fencing.e2e-spec"'><code>it('without fencing, the paused instance overwrites the fresh count with its stale one', async () =&gt; {
  const { stale, resume } = await pauseAWhileBTakesOver(UnfencedJob);
  resume(); // A wakes up and writes what it read before the pause
  expect(await stale).toBeUndefined();
  expect(await kibble()).toBe(12); // three bags the store doesn't have
});

it("with the run's fencing token, the database refuses the stale write", async () =&gt; {
  const { stale, resume } = await pauseAWhileBTakesOver(StockReconciliationJob);
  resume(); // A wakes up before it noticed it lost its locks, and writes
  expect(await stale).toBeUndefined();
  expect(await kibble()).toBe(9);
  expect(logger.matching(/WARN Skipped 3 stale stock writes: a newer run \\(token &gt; \\d+\\) wrote those products/)).toHaveLength(1);
  const tokens = await database.query&lt;{ stock_fencing_token: string }&gt;('SELECT DISTINCT stock_fencing_token FROM products');
  expect(tokens).toHaveLength(1); // every product carries B's token
});

it('a run that notices it lost its lock stops at its signal, before writing', async () =&gt; {
  const { stale, resume } = await pauseAWhileBTakesOver(StockReconciliationJob);
  await clockA.advance('1s'); // A's clock moves: its next renewal is refused
  expect(await stale).toBeInstanceOf(LockLostError);
  resume();
  expect(await kibble()).toBe(9);
  expect(logger.matching(/WARN Lost the lock "inventory:stock-reconciliation(:owner)?"/).length).toBeGreaterThan(0);
});</code></pre>
<p>With the previous section's job, the stale write goes through and salmon kibble is back at 12. With the token, the database refuses it, and the job logs that it skipped three stale writes. And a run that gets to its next renewal before writing stops at the signal, with a <code>LockLostError</code>, and writes nothing. The package logs a warning for every lost lock and emits a <code>lock-lost</code> event, because a lost lock means another instance may be in the same critical section right now: only the token keeps the two apart.</p>
<h2 id="run-the-export-by-hand">Run the export by hand</h2>
<p>Accounting sometimes asks for the export before 02:00. An admin endpoint runs it, and it must never run alongside the scheduled run, on any instance. The scheduled run holds the lock named by its key; the endpoint takes the same lock with <code>Locks.withLock()</code>, waiting up to two seconds for a run that is about to finish:</p>
<pre data-lang='typescript title="invoices/invoice-exports.controller"'><code>import {
  ConflictException,
  Controller,
  HttpCode,
  Post,
  ServiceUnavailableException,
  UseGuards,
} from '@nestjs/common';
import { LockNotAcquiredError, Locks } from '@nestjs/locks';
import { AdminGuard } from '../admin/admin.guard.js';
import { INVOICE_EXPORT_LOCK, InvoiceExportJob } from './invoice-export.job.js';

@Controller('admin/invoice-exports')
@UseGuards(AdminGuard)
export class InvoiceExportsController {
  constructor(
    private readonly locks: Locks,
    private readonly invoiceExportJob: InvoiceExportJob,
  ) {}

  /** Runs the export now, unless a run (scheduled or not) holds its lock. */
  @Post()
  @HttpCode(200)
  async exportNow() {
    try {
      return await this.locks.withLock(INVOICE_EXPORT_LOCK, () =&gt; this.invoiceExportJob.export(), { wait: '2s' });
    } catch (error) {
      if (error instanceof LockNotAcquiredError) {
        if (error.reason === 'shutdown') {
          throw new ServiceUnavailableException('The server is shutting down. Try again.');
        }
        throw new ConflictException('An invoice export is already running. Try again when it has finished.');
      }
      throw error;
    }
  }
}</code></pre>
<p>The job exports the key as a constant, gets <code>@WithoutOverlapping()</code> too, and splits the work out of the scheduled method so the endpoint can call it and return its result:</p>
<pre data-lang='typescript title="invoices/invoice-export.job"'><code>/** The export's lock: held by a run, scheduled or started by hand. */
export const INVOICE_EXPORT_LOCK = 'invoices:nightly-export';

export interface InvoiceExportResult {
  exported: number;
  batchId?: string;
}</code></pre>
<pre data-lang='typescript title="invoices/invoice-export.job"'><code>@Cron(process.env.INVOICE_EXPORT_CRON ?? '0 2 * * *', { name: 'invoice-export', timeZone: 'Europe/Warsaw' })
@OnOneInstance({ key: INVOICE_EXPORT_LOCK })
@WithoutOverlapping()
async exportInvoices() {
  await this.export();
}

/** Call it under the INVOICE_EXPORT_LOCK lock. */
async export(): Promise&lt;InvoiceExportResult&gt; {</code></pre>
<p><code>withLock(key, fn, options)</code> runs <code>fn</code> under the lock and releases it whether <code>fn</code> resolves or throws. <code>wait</code> is how long to keep trying, with backoff, before it gives up with a <code>LockNotAcquiredError</code>; the default is to try once. <code>acquire(key, options)</code> is the same without the callback: it resolves a <code>Lock</code>, or <code>null</code> when the key was taken or the application is shutting down, and you release it yourself, or with <code>await using</code>. A <code>Lock</code> has the <code>fencingToken</code> and the <code>signal</code>, and inside <code>withLock()</code> so does <code>LocksContext</code>, exactly as in a job.</p>
<p>Both also take a <code>signal</code> of their own, the request's for example, which stops the waiting. It stops the wait for the store too: a call still waiting for the store's answer rejects with the signal's reason, <code>fn</code> doesn't run, and a lock the store grants after that goes back to it. <code>wait</code> doesn't cut short a store call already on its way; the module's <code>storeTimeout</code> does, so a call takes at most <code>wait</code> plus <code>storeTimeout</code>. A store that doesn't answer within <code>storeTimeout</code> fails the call with a <code>LockStoreTimeoutError</code>.</p>
<p>Neither <code>LockNotAcquiredError</code> nor <code>LockStoreTimeoutError</code> carries an HTTP status: contention and a stalled store aren't the caller's mistake, so the handler decides. A <code>LockNotAcquiredError</code> also comes when the application is shutting down, since it grants no new locks from then on: its <code>reason</code> is <code>'taken'</code> or <code>'shutdown'</code>. Here a taken lock is a <code>409</code>, a shutdown a <code>503</code> that another instance can answer, and anything else is rethrown. While the export runs by hand, the scheduled tick on any instance finds the lock held and skips.</p>
<blockquote>
<p><strong>Hint</strong> <code>AdminGuard</code> is a placeholder. Protect the route with your application's real <a href="#/security/authorization">authorization</a>.</p>
</blockquote>
<h2 id="the-store-on-redis">The store on Redis</h2>
<p>The store is a contract, so it can live wherever your instances already meet. If that is Redis, each method is one Lua script, which Redis runs atomically:</p>
<pre data-lang='typescript title="redis/redis-lock.store"'><code>import { Inject, Injectable } from '@nestjs/common';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import { REDIS } from './redis.module.js';

/** The one ioredis method this store needs. */
export interface RedisEval {
  eval(script: string, numKeys: number, ...args: (string | number)[]): Promise&lt;unknown&gt;;
}

// Takes the lock if nobody holds it, expiring on Redis's clock, and draws a fencing token
// from a counter that never goes back. Returns the token, or 0.
const ACQUIRE = \`
if redis.call('SET', KEYS[1], ARGV[1], 'NX', 'PX', ARGV[2]) then
  return redis.call('INCR', KEYS[2])
end
return 0
\`;

// Renews the lock, if it is still ours.
const RENEW = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('PEXPIRE', KEYS[1], ARGV[2])
end
return 0
\`;

// Deletes the lock, if it is still ours.
const RELEASE = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('DEL', KEYS[1])
end
return 0
\`;

/** Where the fencing counter lives; no lock key can be named like it. */
const FENCING_COUNTER = 'locks:fencing-token';

@Injectable()
export class RedisLockStore implements LockStore {
  constructor(
    @Inject(REDIS) private readonly redis: RedisEval,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    const token = Number(await this.redis.eval(ACQUIRE, 2, this.key(key), FENCING_COUNTER, owner, ttl));
    return token &gt; 0 ? { acquired: true, fencingToken: token } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RENEW, 1, this.key(key), owner, ttl)) === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RELEASE, 1, this.key(key), owner)) === 1;
  }

  private key(key: string) {
    return \`locks:key:\${key}\`;
  }
}</code></pre>
<p><code>SET NX PX</code> takes the key only if it is free, expiring on Redis's clock in milliseconds, and the <code>INCR</code> in the same script draws the token from one counter for every key. Fencing is only as durable as that counter. It never expires, and it must never go back: give Redis persistence (AOF, or RDB with a short interval) and <code>maxmemory-policy noeviction</code>, because a counter that restarts at 1 (a restart without persistence, a <code>FLUSHALL</code>) hands out tokens that holders already have, and a lock evicted under memory pressure is a lock lost. A failover to an asynchronous replica can lose the last writes too: a lock taken just before it, which is the paused-holder case the token covers, but also the counter's last increments, after which the next holder may draw a token the previous one already has, and the token no longer tells them apart. Where fencing must hold across a failover, keep the locks in the database, whose sequence is in the same WAL as the rows, or replicate Redis synchronously.</p>
<p>On Redis Cluster, <code>ACQUIRE</code> fails with a <code>CROSSSLOT</code> error as written: a cluster runs a script only when all its keys hash to the same slot, and the lock's key and the counter don't. Name both under one hash tag, <code>{locks}:key:&lt;key&gt;</code> and <code>{locks}:fencing-token</code>: the cluster then hashes only <code>locks</code>, so the counter and every lock share one slot, on one shard. A counter under a new name, or on a new cluster, starts again at 1, which is the restart it must never make. Before the first acquire on it, stop the instances that use the old keys and set the new counter to the old one's value (<code>SET {locks}:fencing-token &lt;value&gt;</code>), so the next token is higher than any already handed out.</p>
<p>The <code>redis.module</code> provides the client under the <code>REDIS</code> token; the example uses a minimal client with ioredis's <code>eval()</code> signature, to stay free of dependencies, and in your application it is <code>new Redis(process.env.REDIS_URL)</code>:</p>
<pre data-lang='typescript title="redis/redis.module"'><code>import { Global, Inject, Module, type OnApplicationShutdown } from '@nestjs/common';
import { RedisClient } from './redis.client.js';

export const REDIS = Symbol('REDIS');

@Global()
@Module({
  providers: [
    {
      provide: REDIS,
      // With ioredis: new Redis(process.env.REDIS_URL)
      useFactory: () =&gt; new RedisClient(process.env.REDIS_URL ?? 'redis://127.0.0.1:6379'),
    },
  ],
  exports: [REDIS],
})
export class RedisModule implements OnApplicationShutdown {
  constructor(@Inject(REDIS) private readonly redis: RedisClient) {}

  // After onModuleDestroy(), where running jobs finish and hand their locks back.
  async onApplicationShutdown() {
    await this.redis.quit();
  }
}</code></pre>
<p>Swap the provider in the application module, and nothing else changes:</p>
<pre data-lang='typescript title="app.module.step-7.ts"'><code>@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    RedisModule,
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    InvoicesModule,
    InventoryModule,
  ],
  providers: [RedisLockStore],
})
export class AppModule {}</code></pre>
<p>The example runs the contract suite against a real <code>redis-server</code>, on eight connections so the calls overlap, and then three instances of the application on it:</p>
<pre data-lang='typescript title="test/step-7.redis-lock-store.e2e-spec"'><code>describe('the LockStore contract', () =&gt; {
  // Several connections, so calls really overlap; expiry is Redis's own clock (real time).
  const pool = Array.from({ length: 8 }, () =&gt; new RedisLockStore(connect(), new LocksStorage()));
  let next = 0;
  const cases = lockStoreContract(() =&gt; pool[next++ % pool.length]!, { concurrent: true });
  for (const c of cases) {
    it(c.name, c.run);
  }
});</code></pre>
<p>Close the Redis client in <code>onApplicationShutdown()</code>, as the module does; <code>@nestjs/drizzle</code> closes the database pool in the same phase. Nest runs each shutdown phase for the whole application before the next: the package hands the leases back in <code>onModuleDestroy()</code> and releases every other lock still held in <code>beforeApplicationShutdown()</code>, so by the time any module's <code>onApplicationShutdown()</code> runs, nothing of the package's needs the connection, whatever the import order. A tick or an election still waiting for the store when the shutdown begins stops waiting: the tick is skipped, and a lock the store grants after that goes back to it, so a stalled store doesn't hold up the deploy.</p>
<h2 id="hold-the-warehouse-feed-on-one-instance">Hold the warehouse feed on one instance</h2>
<p>The warehouse pushes low-stock alerts over a feed that allows one connection per shop. That isn't a scheduled job; it's a connection one instance should hold for as long as it lives, and another should take over when it goes down. That is a leader election, and it is the same lease as a job's ownership, held on purpose:</p>
<pre data-lang='typescript title="inventory/warehouse-feed.ts"'><code>import { Injectable, Logger } from '@nestjs/common';
import { LeaderElection, type Lock, type OnLeadershipAcquired, type OnLeadershipLost } from '@nestjs/locks';
import { WarehouseClient } from './warehouse.client.js';

/**
 * The warehouse's alert feed allows one connection per shop, so one instance of the app
 * holds it: the leader. When the leader goes down, another instance connects within the
 * lease's \`ttl\`.
 */
@Injectable()
@LeaderElection('inventory:warehouse-feed')
export class WarehouseFeed implements OnLeadershipAcquired, OnLeadershipLost {
  private readonly logger = new Logger(WarehouseFeed.name);

  constructor(private readonly warehouseClient: WarehouseClient) {}

  onLeadershipAcquired(lock: Lock) {
    this.logger.log(\`Connected to the warehouse feed (fencing token \${lock.fencingToken})\`);
    // The connection ends with the leadership: \`lock.signal\` aborts when the lease is lost
    // or this instance steps down.
    this.warehouseClient.subscribe(
      (alert) =&gt; this.logger.warn(\`Low stock: \${alert.count} left of \${alert.productId}\`),
      { signal: lock.signal },
    );
  }

  onLeadershipLost() {
    this.logger.log('Disconnected from the warehouse feed');
  }
}</code></pre>
<pre data-lang='typescript title="inventory/inventory.module"'><code>import { Module } from '@nestjs/common';
import { StockReconciliationJob } from './stock-reconciliation.job.js';
import { StockRepository } from './stock.repository.js';
import { WarehouseClient } from './warehouse.client.js';
import { WarehouseFeed } from './warehouse-feed.js';

@Module({
  providers: [StockReconciliationJob, StockRepository, WarehouseClient, WarehouseFeed],
})
export class InventoryModule {}</code></pre>
<p><code>@LeaderElection(key)</code> goes on a singleton provider. From <code>onApplicationBootstrap</code>, every instance tries to take the lease on the key, and keeps trying every <code>ttl / 3</code>; the one that has it renews it. <code>onLeadershipAcquired(lock)</code> runs when this instance becomes the leader, with the lease's <code>signal</code> and <code>fencingToken</code>; <code>onLeadershipLost(lock)</code> when it stops leading, because the lease was lost or because it stepped down, at shutdown or after <code>onLeadershipAcquired()</code> threw. The <code>ttl</code> option sets the lease's; the default is the module's 30 seconds, so a crashed leader is replaced within half a minute, and a leader that shuts down cleanly is replaced at the others' next try.</p>
<p>The test starts three instances and shows one connection, a handover at shutdown, and the paused leader's blind spot:</p>
<pre data-lang='typescript title="test/step-8.leader-election.e2e-spec"'><code>await until(() =&gt; connected().length === 2, 10_000); // the lease expired in the database
warehouse.notify({ productId: 'salmon-kibble-2kg', count: 2 });
// Both receive it: the paused leader hasn't noticed yet. Anything it writes on the feed's
// behalf needs its fencing token, which is lower than the new leader's.
expect(logger.matching('WARN Low stock: 2 left of salmon-kibble-2kg')).toHaveLength(2);
// The old leader wakes up: its renewal is refused, and it learns it lost the lease.
await clock.advance('3s');
expect(leading.get(crashed)).toBe(false);
expect(disconnected()).toHaveLength(1);</code></pre>
<p>A leader that pauses is still connected until its next renewal fails, and receives what the feed sends in between. That is the same blind spot as in <a href="#/reliability/locks#fence-the-writes">Fence the writes</a>, with the same answer: what the leader does on the group's behalf carries the lease's token.</p>
<h2 id="try-it">Try it</h2>
<p>Create the database and apply the migrations:</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/postgres -c 'CREATE DATABASE store'
$ DATABASE_URL=postgres://localhost:5432/store npx drizzle-kit migrate</code></pre>
<p>Start three instances on ports 3001, 3002 and 3003, with <code>ADMIN_TOKEN=s3cret</code> and a stock reconciliation every ten seconds instead of five minutes, so there is something to watch: <code>STOCK_RECONCILIATION_CRON='*/10 * * * * *'</code>. Each logs the lock store it registered. The first one up leads the warehouse feed, and takes the reconciliation at the first tick, before the other two are up:</p>
<pre data-lang="bash"><code>[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [LocksModule] LocksStorage: DrizzleLockStore
[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [NestApplication] Nest application successfully started +9ms
[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [Locks] Leading "inventory:warehouse-feed" (fencing token 1)
[Nest] 48817  - 09/25/2026, 8:59:26 AM     LOG [WarehouseFeed] Connected to the warehouse feed (fencing token 1)
[Nest] 48817  - 09/25/2026, 8:59:30 AM     LOG [Locks] StockReconciliationJob.reconcileStock runs on this instance (lease "inventory:stock-reconciliation:owner", fencing token 2)
[Nest] 48817  - 09/25/2026, 8:59:30 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48817  - 09/25/2026, 8:59:30 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 3)
[Nest] 48817  - 09/25/2026, 8:59:40 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48817  - 09/25/2026, 8:59:40 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 9)</code></pre>
<p>The other two skip every tick, at debug level:</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 8:59:40 AM   DEBUG [Locks] Skipped StockReconciliationJob.reconcileStock: it runs on another instance
[Nest] 48849  - 09/25/2026, 8:59:50 AM   DEBUG [Locks] Skipped StockReconciliationJob.reconcileStock: it runs on another instance</code></pre>
<p>The locks table shows the lease, the run lock (released, so its owner is null, and its token grows with every run) and the feed's lease. Every lock expires thirty seconds after its last renewal, on the database's clock:</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/store -c "SELECT key, owner, fencing_token, expires_at - clock_timestamp() AS expires_in FROM locks ORDER BY key"
                 key                  |                owner                 | fencing_token |   expires_in
--------------------------------------+--------------------------------------+---------------+-----------------
 inventory:stock-reconciliation       |                                      |             9 | 00:00:26.026727
 inventory:stock-reconciliation:owner | 1feff401-d3c9-41b1-a559-d7b458e2905f |             2 | 00:00:26.054034
 inventory:warehouse-feed             | a4980740-ae27-4d95-af0b-0935d65fffb9 |             1 | 00:00:22.784351
(3 rows)</code></pre>
<p>The fencing tokens have gaps: a refused acquisition still consumed a value from the sequence. Run the export by hand. Without the admin token the guard answers <code>403</code>; then send two requests at once, to two different instances:</p>
<pre data-lang="bash"><code>$ curl -s -o /dev/null -w '%{http_code}\\n' -X POST localhost:3002/admin/invoice-exports
403
$ for port in 3002 3003; do (curl -s -X POST localhost:$port/admin/invoice-exports -H 'x-admin-token: s3cret'; echo) &amp; done; wait
{"exported":3,"batchId":"acc_447817af"}
{"exported":0}</code></pre>
<p>One request took the lock and exported the three pending orders. The other waited for it, took the lock when it was released, and found nothing left. A request that waits more than two seconds gets a <code>409</code>. The instance that ran the export logs the batch:</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 8:59:44 AM     LOG [AccountingClient] Booked batch acc_447817af: ord_1001, ord_1002, ord_1004
[Nest] 48849  - 09/25/2026, 8:59:44 AM     LOG [InvoiceExportJob] Exported 3 invoices in batch acc_447817af</code></pre>
<p>Now kill the first instance, which runs the reconciliation and leads the feed, without giving it a chance to clean up:</p>
<pre data-lang="bash"><code>$ kill -9 48817</code></pre>
<p>Nothing happens for a while: the other two keep skipping, because the leases are still in the table. Thirty seconds after its last renewal each one expires. The feed's lease goes first, since it was renewed on its own schedule, and the next tick takes the job over:</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 9:00:11 AM     LOG [Locks] Leading "inventory:warehouse-feed" (fencing token 28)
[Nest] 48849  - 09/25/2026, 9:00:11 AM     LOG [WarehouseFeed] Connected to the warehouse feed (fencing token 28)
[Nest] 48849  - 09/25/2026, 9:00:20 AM     LOG [Locks] StockReconciliationJob.reconcileStock runs on this instance (lease "inventory:stock-reconciliation:owner", fencing token 32)
[Nest] 48849  - 09/25/2026, 9:00:20 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48849  - 09/25/2026, 9:00:20 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 34)</code></pre>
<p>Stop the new owner with <code>Ctrl+C</code> instead. Its shutdown hooks hand both leases back (<code>main.ts</code> calls <code>app.enableShutdownHooks()</code>):</p>
<pre data-lang="bash"><code>[Nest] 48849  - 09/25/2026, 9:00:35 AM     LOG [Locks] Stepped down from "inventory:warehouse-feed"
[Nest] 48849  - 09/25/2026, 9:00:35 AM     LOG [WarehouseFeed] Disconnected from the warehouse feed</code></pre>
<p>The last instance takes the job at its next tick, and the feed at its next campaign, seconds later rather than thirty:</p>
<pre data-lang="bash"><code>[Nest] 48859  - 09/25/2026, 9:00:40 AM     LOG [Locks] StockReconciliationJob.reconcileStock runs on this instance (lease "inventory:stock-reconciliation:owner", fencing token 41)
[Nest] 48859  - 09/25/2026, 9:00:40 AM     LOG [WarehouseClient] Counted 3 products
[Nest] 48859  - 09/25/2026, 9:00:40 AM     LOG [StockReconciliationJob] Reconciled stock for 3 products (fencing token 43)
[Nest] 48859  - 09/25/2026, 9:00:41 AM     LOG [Locks] Leading "inventory:warehouse-feed" (fencing token 45)
[Nest] 48859  - 09/25/2026, 9:00:41 AM     LOG [WarehouseFeed] Connected to the warehouse feed (fencing token 45)</code></pre>
<p>Finally stop the last one with <code>Ctrl+C</code>. It steps down from the feed before it goes:</p>
<pre data-lang="bash"><code>[Nest] 48859  - 09/25/2026, 9:00:50 AM     LOG [Locks] Stepped down from "inventory:warehouse-feed"
[Nest] 48859  - 09/25/2026, 9:00:50 AM     LOG [WarehouseFeed] Disconnected from the warehouse feed</code></pre>
<h2 id="testing">Testing</h2>
<p>An application that imports <code>LocksModule</code> and registers no store runs on the in-memory store, so an end-to-end test of one instance needs nothing: every tick runs, once. To keep the Drizzle store out of a test, override its provider with a plain <code>InMemoryLockStore</code>; a plain instance doesn't register itself, so the in-memory default applies.</p>
<p>To test what the package is for, run several instances in one process. An instance is a Nest application; instances of one application share a store. The example's helper starts one on the shared database, with the fakes and the test's <code>LocksModule</code> options:</p>
<pre data-lang='typescript title="test/helpers.ts"'><code>export async function startInstance(options: InstanceOptions): Promise&lt;TestingModule&gt; {
  if (options.database.url) {
    process.env.DATABASE_URL = options.database.url;
  }
  let builder = Test.createTestingModule({ imports: [options.module] })
    .overrideProvider(AccountingClient)
    .useValue(options.accounting)
    .overrideProvider(WarehouseClient)
    .useValue(options.warehouse);
  if (options.database.pglite) {
    builder = builder.overrideProvider(getDrizzleToken()).useValue(options.database.pglite);
  }
  if (options.locks) {
    builder = builder.overrideProvider(LOCKS_MODULE_OPTIONS).useValue(options.locks);
  }
  const app = await builder.compile();
  app.useLogger(options.logger);
  options.onCompiled?.(app);
  await app.init();
  return app;
}</code></pre>
<ul>
<li><strong>Share the database.</strong> On PGlite, every instance gets the same Drizzle database by overriding the one <code>DrizzleModule</code> registers (<code>getDrizzleToken()</code>), with the real migrations applied; <code>DrizzleLockStore</code> injects it with <code>@InjectDrizzle()</code>, so the instances share the locks table as they share it in production. Against a PostgreSQL server, each instance opens its own pool from the database's URL. Without a database, share one <code>InMemoryLockStore</code> between the instances by registering it in each with <code>LocksStorage.registerSource()</code> and its <code>replace</code> option before <code>init()</code>.</li>
<li><strong>Fire the jobs yourself.</strong> Call the method (<code>await job.exportInvoices()</code>) on each instance, or go through <code>@nestjs/schedule</code> with <code>schedulerRegistry.getCronJob(name).fireOnTick()</code>. Both reach the wrapper. Point the real schedules at a date that never comes: the example's <code>vitest.config.mts</code> sets the two cron variables to February 29th at 3 AM.</li>
<li><strong>Control time.</strong> Override <code>LOCKS_MODULE_OPTIONS</code> with a <code>ManualLockClock</code>, and every renewal, deadline and <code>wait</code> in that instance moves only when the test advances the clock: <code>await clock.advance('5m')</code> fires what falls due on the way, in order, and waits for each renewal to reach the store. An instance whose clock you don't advance is a paused process. Against PGlite or a server, the store's clock is real time, so a short <code>ttl</code> (<code>'1s'</code>) and a <code>sleep</code> expire a paused instance's locks; with the in-memory store, give it the same <code>ManualLockClock</code> and expiries move with it.</li>
<li><strong>Assert on the log</strong> or on <code>LocksEvents</code>: which instance runs a job, every skipped tick (<code>jobSkips$</code>), every lost lock and every leadership change (<code>events$</code>). The events are also published on the <code>nestjs:locks:job-skipped</code>, <code>nestjs:locks:lock-lost</code>, <code>nestjs:locks:leadership-acquired</code> and <code>nestjs:locks:leadership-lost</code> diagnostics channels.</li>
<li><strong>Test your store</strong> with the contract suite, as the Drizzle, TypeORM and Redis stores do, against the server you run in production.</li>
</ul>
<p>See <a href="#/fundamentals/testing#end-to-end-testing">End-to-end testing</a> for more about the testing setup.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li>Register a shared store, on your database or Redis, and run the contract suite against it with <code>concurrent</code> on, in CI, on the version you run in production. In production the application refuses to start without one, unless <code>allowInMemoryStorage</code> is set, which is only right for a single instance.</li>
<li>Set <code>key</code> on every job that must never run twice, so a rename or a minifier can't change it during a rolling deploy.</li>
<li>Pick a <code>ttl</code> well above the store's round trip and the longest event-loop stall you accept, and short enough that a crash doesn't skip too many ticks. Renewals go out every <code>ttl / 3</code>; 30 seconds fits most jobs. A long job's run lock is renewed at the same pace, so its <code>ttl</code> doesn't need to cover the run.</li>
<li>Leave <code>storeTimeout</code> well above the store's slowest healthy answer: a store call that runs past it fails, so the tick doesn't run and <code>acquire()</code> rejects with <code>LockStoreTimeoutError</code>. The default, 10 seconds, also bounds how long a stalled store (an exhausted pool, a failover, a Redis client queueing commands while offline) holds up a job, a request or a renewal.</li>
<li>Write jobs that do what is due, not what the tick was for. Missed ticks aren't caught up: a crashed owner costs up to <code>ttl</code> of ticks, and ticks during a long run are skipped.</li>
<li>Pass <code>LocksContext.signal</code> to what a job calls, and fence the writes that can't be undone with <code>LocksContext.fencingToken</code>, in the same statement that writes. Alert on <code>lock-lost</code> from <code>LocksEvents</code> or the diagnostics channel: it means renewals failed for longer than <code>ttl</code>, because the store was unreachable or the event loop was blocked, and another instance may be running the same critical section.</li>
<li>Call <code>app.enableShutdownHooks()</code>, so a deploy hands the leases over at once instead of leaving them to expire. Close the Redis client in <code>onApplicationShutdown()</code>, the phase in which <code>@nestjs/drizzle</code> closes the database pool: the package hands the leases back in <code>onModuleDestroy()</code> and releases every other lock in <code>beforeApplicationShutdown()</code>, phases Nest completes for the whole application first. A lease whose job started less than a second before the shutdown is kept for the rest of that second rather than handed back, so that instances firing the same tick skip it instead of running it a second time.</li>
<li>With the Redis store, give Redis persistence and <code>maxmemory-policy noeviction</code>. The fencing counter must never go back, and a lock must never be evicted.</li>
<li>With the database store, create the table and the sequence through your migrations, and size the connection pool for one short statement per renewal per held lock, plus one per tick per instance.</li>
<li>Keep the instances' clocks synchronized with NTP anyway. Expiry is measured on the store's clock, but a holder counts its own deadline, and <code>@nestjs/schedule</code> fires on the instance's clock.</li>
<li>Log level: the skipped ticks are logged at <code>debug</code>. Keep that level on for a while after the rollout, to see the jobs settle on one instance. To watch them for good, count <code>LocksEvents.jobSkips$</code> by <code>job</code> and <code>reason</code> instead of parsing the log.</li>
</ul>
<h2 id="the-store-contract">The store contract</h2>
<p>The tutorial wrote the store with Drizzle, with TypeORM and with Redis. This section sums up what any <code>LockStore</code> must do, for writing one with another database or ORM. The <a href="https://github.com/nestjs/locks/blob/master/lib/interfaces/lock-store.interface.ts"><code>LockStore</code> interface</a> documents the full contract and the races each rule prevents.</p>
<p><strong>Registration.</strong> The store is an ordinary singleton provider that calls <code>registerSource(this)</code> on the injectable <code>LocksStorage</code> in its constructor. The registry checks the shape at once, refuses a second registration unless it passes <code>replace: true</code>, and locks when <code>LocksModule</code> initializes, logging the store in use. With nothing registered, the module uses <code>InMemoryLockStore</code>, which excludes callers in one process only. With <code>NODE_ENV=production</code>, startup fails instead, unless you set <code>allowInMemoryStorage: true</code>.</p>
<p><strong>The methods.</strong> All three are atomic: each decides who holds a key, and a read followed by a separate write lets two callers into the critical section, which is the duplicate run the package exists to prevent.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>What it does</th>
<th>How it stays atomic</th>
</tr>
</thead>
<tbody><tr>
<td><code>acquire(key, owner, ttl)</code></td>
<td>Takes the key if no live lock holds it (none, released, or expired), with a fencing token greater than every token the key had before</td>
<td>One insert that takes over a released or expired row in the same statement, re-checking the expiry in the write, so of many concurrent callers exactly one wins; the token is drawn after the check</td>
</tr>
<tr>
<td><code>renew(key, owner, ttl)</code></td>
<td>Moves the owner's live lock's expiry to <code>ttl</code> from now</td>
<td>A compare-and-set: the owner and the expiry are in the <code>WHERE</code> of the statement that writes</td>
</tr>
<tr>
<td><code>release(key, owner)</code></td>
<td>Frees the owner's live lock (deletes it, or marks it released), so the next caller takes it at once. Never resets the key's token</td>
<td>A compare-and-set, as <code>renew()</code></td>
</tr>
</tbody></table>
<p><strong>What else the store must get right</strong>, all of it checked by the suite: an expired lock doesn't exist, for every method, whether or not it has been deleted (<code>expires_at &gt; now</code> in every condition, or let the server expire it); <code>ttl</code> is measured on the store's clock, in milliseconds, and can be weeks (past a 32-bit integer: <code>bigint</code>, <code>PEXPIRE</code>); keys are strings of up to 500 characters, any Unicode, kept apart exactly; tokens are positive safe integers returned as numbers. PostgreSQL returns a <code>bigint</code> column as a string unless the ORM converts it; the package refuses such a token at once, with a message naming the fix, rather than let fencing break silently.</p>
<p><strong>With Prisma.</strong> The Drizzle store is the model, with the same table and sequence; <a href="#/reliability/locks#keep-locks-in-your-database">Keep locks in your database</a> also shows it with TypeORM. <code>acquire()</code> is one <code>INSERT ... ON CONFLICT (key) DO UPDATE ... WHERE owner IS NULL OR expires_at &lt;= clock_timestamp() RETURNING fencing_token</code>, with the token drawn in the <code>SET</code>, after the row lock. Prisma's <code>upsert()</code> has no condition on the update, so use <code>$queryRaw</code>. <code>renew()</code> and <code>release()</code> put the owner and the expiry in the <code>WHERE</code> of <code>updateMany()</code> and check <code>count === 1</code>. Not <code>update()</code> after a <code>findUnique()</code>: it reads first.</p>
<p><strong>Test it</strong> with the suite from <code>@nestjs/locks/testing</code>. <code>lockStoreContract()</code> returns cases for any test runner. <code>concurrent: true</code> races 16 callers for each key, and its <code>callers</code> option raises that; run it against a server with a connection pool, where the calls really overlap. <code>advanceTime</code> moves the store's clock for the expiry cases; without it they wait in real time, about twenty-five seconds in total, on locks of <code>ttl</code> (2.5 seconds by default, checked still held halfway through and free a sixth past it: raise it for a store whose round trips are slow).</p>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>LocksModule.forRoot()</code> takes these options; <code>forRootAsync()</code> takes them from <code>useFactory</code>, <code>useClass</code> or <code>useExisting</code> (a class implementing <code>LocksOptionsFactory</code>). The store isn't an option: register it with <code>LocksStorage</code>, as in <a href="#/reliability/locks#keep-locks-in-your-database">Keep locks in your database</a>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>ttl</code></td>
<td><code>'30s'</code></td>
<td>How long a lock lives without a renewal, so how soon another instance takes over after a crash. The default for every lock, lease and election. A duration: milliseconds, or a string such as <code>'15s'</code> or <code>'2m'</code></td>
</tr>
<tr>
<td><code>storeTimeout</code></td>
<td><code>'10s'</code></td>
<td>How long to wait for each store call (<code>acquire()</code>, <code>renew()</code>, <code>release()</code>). Past it, the call fails with <code>LockStoreTimeoutError</code>: <code>acquire()</code> rejects, a tick doesn't run, a renewal is tried again at the next beat, and a lock the store grants after that goes back to it</td>
</tr>
<tr>
<td><code>clock</code></td>
<td>The system clock</td>
<td>A <code>LockClock</code>. Tests pass a <code>ManualLockClock</code> (<a href="#/reliability/locks#testing">Testing</a>)</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td>With <code>NODE_ENV=production</code> and no registered store, startup fails; <code>true</code> runs on the in-memory store anyway (one instance)</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Registers the module globally. Top level of <code>forRoot()</code> and <code>forRootAsync()</code></td>
</tr>
</tbody></table>
<h3 id="decorators-and-methods">Decorators and methods</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>Options</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>@OnOneInstance()</code></td>
<td><code>key</code>, <code>ttl</code></td>
<td>Runs the job on the instance holding the <code>&lt;key&gt;:owner</code> lease; other instances skip the tick. <a href="#/reliability/locks#run-each-job-on-one-instance">Run each job on one instance</a></td>
</tr>
<tr>
<td><code>@WithoutOverlapping()</code></td>
<td><code>key</code>, <code>ttl</code></td>
<td>Skips a tick while a run holds the <code>&lt;key&gt;</code> lock, on any instance. <a href="#/reliability/locks#dont-let-a-long-run-overlap-itself">Don't let a long run overlap itself</a></td>
</tr>
<tr>
<td><code>@LeaderElection(key)</code></td>
<td><code>ttl</code></td>
<td>On a singleton provider implementing <code>OnLeadershipAcquired</code>, <code>OnLeadershipLost</code> or both. <a href="#/reliability/locks#hold-the-warehouse-feed-on-one-instance">Hold the warehouse feed on one instance</a></td>
</tr>
<tr>
<td><code>Locks.acquire(key, options)</code></td>
<td><code>ttl</code>, <code>wait</code>, <code>signal</code></td>
<td>Resolves a <code>Lock</code>, or <code>null</code> when the key stayed taken or the application is shutting down. <a href="#/reliability/locks#run-the-export-by-hand">Run the export by hand</a></td>
</tr>
<tr>
<td><code>Locks.withLock(key, fn, options)</code></td>
<td><code>ttl</code>, <code>wait</code>, <code>signal</code></td>
<td>Runs <code>fn(lock)</code> under the lock and releases it; rejects with <code>LockNotAcquiredError</code> when the key stayed taken, or the application is shutting down</td>
</tr>
</tbody></table>
<ul>
<li><code>key</code> defaults to <code>ClassName.methodName</code>, and the two job decorators on one method share it. <code>ttl</code> defaults to the module's.</li>
<li><code>wait</code> defaults to <code>0</code> (try once); a longer wait retries with backoff. <code>signal</code> stops the waiting, also for a store call in flight. Neither <code>wait</code> nor <code>ttl</code> bounds a store call: the module's <code>storeTimeout</code> does.</li>
<li>A <code>Lock</code> has <code>key</code>, <code>owner</code>, <code>fencingToken</code>, <code>signal</code>, <code>held</code>, <code>release()</code> and <code>[Symbol.asyncDispose]</code>, so <code>await using</code> releases it.</li>
<li><code>LocksContext</code> has <code>lock</code>, <code>fencingToken</code> and <code>signal</code> inside a job, a <code>withLock()</code> callback, or <code>run(lock, fn)</code>; outside one, they are <code>undefined</code>. <a href="#/reliability/locks#fence-the-writes">Fence the writes</a></li>
</ul>
<h3 id="events">Events</h3>
<p><code>LocksEvents.events$</code> emits each event, and publishes it on its <code>node:diagnostics_channel</code> channel. Every payload has <code>type</code>, <code>key</code> and <code>fencingToken</code>.</p>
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
<td><code>lock-lost</code></td>
<td><code>nestjs:locks:lock-lost</code></td>
<td><code>detectedBy</code>: <code>'renewal'</code> or <code>'deadline'</code></td>
<td>A holder lost a lock it was using. Alert on it</td>
</tr>
<tr>
<td><code>leadership-acquired</code></td>
<td><code>nestjs:locks:leadership-acquired</code></td>
<td>None</td>
<td>This instance became the leader of <code>key</code></td>
</tr>
<tr>
<td><code>leadership-lost</code></td>
<td><code>nestjs:locks:leadership-lost</code></td>
<td><code>reason</code>: <code>'lost'</code> or <code>'released'</code></td>
<td>This instance stopped leading: the lease was lost, or it stepped down</td>
</tr>
</tbody></table>
<p><code>LocksEvents.jobSkips$</code> emits a <code>job-skipped</code> event for each call to an <code>@OnOneInstance()</code> or <code>@WithoutOverlapping()</code> job that resolved without running before <code>onApplicationShutdown()</code>, and publishes it on <code>nestjs:locks:job-skipped</code>. It is apart from <code>events$</code>: every instance but the owner skips each tick, so these events are for counting, not alerting. The payload has <code>type</code>, <code>job</code> (<code>ClassName.methodName</code>), <code>key</code> (the job's key, not its <code>&lt;key&gt;:owner</code> lease) and <code>reason</code>:</p>
<table>
<thead>
<tr>
<th><code>reason</code></th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>ownership-unavailable</code></td>
<td>The <code>&lt;key&gt;:owner</code> lease wasn't granted: another instance holds it, or the store granted it too late to use</td>
</tr>
<tr>
<td><code>run-lock-unavailable</code></td>
<td>The <code>&lt;key&gt;</code> run lock wasn't granted: a run is in progress, or the store granted it too late to use</td>
</tr>
<tr>
<td><code>shutdown</code></td>
<td>The application is shutting down</td>
</tr>
</tbody></table>
<pre data-lang='typescript title="metrics/job-skip-metrics.ts"'><code>@Injectable()
export class JobSkipMetrics implements OnModuleInit {
  constructor(private readonly events: LocksEvents) {}

  onModuleInit() {
    // skippedTicks: a counter from your metrics library
    this.events.jobSkips$.subscribe(({ job, reason }) =&gt; skippedTicks.add(1, { job, reason }));
  }
}</code></pre>
<p>The events are what this instance saw, as it saw it: they don't record a job's last run, and they don't count ticks the scheduler never fired. A store error isn't a skip: the call rejects, as before.</p>
<blockquote>
<p><strong>Warning</strong> A subscriber to <code>events$</code>, <code>jobSkips$</code> or a <code>nestjs:locks:*</code> channel must not throw: rxjs and Node rethrow its error as an <code>uncaughtException</code>. A skip subscriber runs on every tick, so a bug in one shows within a tick.</p>
</blockquote>
<h3 id="errors">Errors</h3>
<p>None of them carries an HTTP status: contention isn't the caller's mistake, so the handler picks the response (<a href="#/reliability/locks#run-the-export-by-hand">Run the export by hand</a> answers <code>409</code>, or <code>503</code> during shutdown).</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>Properties</th>
<th>Raised when</th>
</tr>
</thead>
<tbody><tr>
<td><code>LocksError</code></td>
<td>None</td>
<td>The base class of the three below</td>
</tr>
<tr>
<td><code>LockNotAcquiredError</code></td>
<td><code>key</code>, <code>waitMs</code>, <code>reason</code></td>
<td><code>withLock()</code> couldn't take the lock within <code>wait</code> (<code>reason: 'taken'</code>), or the application is shutting down (<code>'shutdown'</code>)</td>
</tr>
<tr>
<td><code>LockLostError</code></td>
<td><code>key</code>, <code>fencingToken</code>, <code>detectedBy</code></td>
<td>The reason a lost lock's <code>signal</code> aborts with: the store refused a renewal (<code>'renewal'</code>), or <code>ttl</code> passed without a confirmed one (<code>'deadline'</code>)</td>
</tr>
<tr>
<td><code>LockStoreTimeoutError</code></td>
<td><code>key</code>, <code>method</code>, <code>timeoutMs</code></td>
<td>A store call (<code>method</code>: <code>'acquire'</code>, <code>'renew'</code> or <code>'release'</code>) didn't answer within <code>storeTimeout</code></td>
</tr>
</tbody></table>
`
})
