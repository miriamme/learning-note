// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/lock-handler", {
  ko: `<p>클러스터링 ADO 작업 저장소는 잠금을 사용하여 작업을 직렬화하므로 두 개의 노드는 동일한 트리거를 취득 할 수 없습니다. 기본적으로 <code>QRTZ_LOCKS</code>의 행입니다. <code>ILockHandler</code>를 구현하여 한 번에 한 홀더를 부여하는 것을 사용합니다. Redis, <code>ZooKeeper</code>, 클라우드 대여.</p>
<h2 id="the-contract">계약 체결</h2>
<pre data-lang="csharp"><code>public interface ILockHandler
{
    bool RequiresConnection { get; }

    void Initialize(LockHandlerContext context) { }

    ValueTask&lt;bool&gt; AcquireLock(Guid requestorId, ConnectionAndTransactionHolder? conn,
        SchedulerLock lockKind, CancellationToken cancellationToken = default);

    ValueTask ReleaseLock(Guid requestorId, SchedulerLock lockKind,
        CancellationToken cancellationToken = default);
}</code></pre>
<p><code>Initialize</code> 기본은 빈으로; 당신의 자물쇠가 스케줄러 정체성에 의해 키가되지 않는 경우에 건너 뛰십시오.</p>
<h3 id="there-are-exactly-two-locks">정확히 두 개의 자물쇠가 있습니다</h3>
<p><code>SchedulerLock</code>에는 2 회원이 있으므로 콜러가 아무것도 보호하는 잠금을 해제 할 수 없습니다.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>가드</th>
<th>으로 저장</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerAccess</code></td>
<td>작업, 트리거 및 달력에 각 변화, 아래 나열된 실행 라운드 및 완료</td>
<td><code>TRIGGER_ACCESS</code></td>
</tr>
<tr>
<td><code>StateAccess</code></td>
<td>클러스터 체크인 및 실패 노드 복구, 자신의 거래에서 (Daklock과 트리거 작업)</td>
<td><code>STATE_ACCESS</code></td>
</tr>
</tbody></table>
<p>작업이 동시 실행 주장을 허용하고 4.6 이후 잠금을 해제하는 트리거의 실행 라운드; 연속 작업, <code>Skip</code>, <code>BufferOne</code> 또는 <code>CancelPrevious</code> 트리거 또는 라운드의 클러스터 기반 제한 <code>TriggerAccess</code> 그것을 위해. 이 목록은 <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free 실행 라운드</a>에 있습니다.</p>
<p>그 작업을 겨냥한 실행을 허용하고 그 트리거는 끝 (<code>NoInstruction</code> 또는 <code>DeleteTrigger</code>)에 아무것도 묻습니다 자물쇠 없이 완료합니다: 그것은 단지 그것의 자신의 줄만 쓰입니다. 핸들러는 잠금이 여전히 유지되도록 읽을 때 완료에 <code>TriggerAccess</code> 인수를 참조하십시오 :</p>
<table>
<thead>
<tr>
<th>회사연혁</th>
<th>왜 자물쇠를 가지고 있는지</th>
</tr>
</thead>
<tbody><tr>
<td><code>[DisallowConcurrentExecution]</code> 일</td>
<td>작업의 다른 트리거를 차단하지 않습니다.</td>
</tr>
<tr>
<td><code>RetryTrigger</code>, <code>SetTrigger*</code>, <code>SetAllJobTriggers*</code></td>
<td>paused 그룹을 상담하거나 다른 행을 작성</td>
</tr>
<tr>
<td><code>BufferOne</code> 또는 <code>CancelPrevious</code> 파이링</td>
<td>열린 트리거로 이동합니다.</td>
</tr>
<tr>
<td>마지막 발생에 <code>Skip</code> 실행</td>
<td>최종적으로 트리거를 삭제할 수 있습니다.</td>
</tr>
<tr>
<td>완료 삭제 된 비 위험 작업의 트리거</td>
<td>작업의 트리거를 계산합니다.</td>
</tr>
<tr>
<td>그것을 기다리고 continuations와 함께 실행한다.</td>
<td>그(것)들을 침입하십시오; 자물쇠는 첫번째 lock-free 읽힌 후에 가지고 갑니다 그(것)들의 찾아냅니다</td>
</tr>
<tr>
<td>SQLite</td>
<td>모든 작업</td>
</tr>
</tbody></table>
<blockquote class="warn">
<p>enum-to-string 매핑을 끄는 것은 내부입니다. 저장된 이름 (열 자물쇠 핸들러와 키 호환성을 위해, 또는 회전 업그레이드를 통해)는 <code>RedisLockHandler</code>와 같은 Redis 키에 대한 혼합 버전 클러스터 contends로 자신의 일정을 선언합니다.</p>
</blockquote>
<h3 id="re-entry-returns-false">Re-entry가 false를 반환합니다</h3>
<p>가장 중요한 규칙: <code>AcquireLock</code>는 동일한 <code>requestorId</code>와 <code>lockKind</code> 반환 <code>false</code>로 다시 불린 2개의 자물쇠를 가지고 갑니다.</p>
<p><code>false</code>은 오류가 없습니다. 저장소은 자체 통화 만 잠금을 해제하여 재 잠금 또는 초기 해제없이 둥지 작업 재원을 해제합니다. <code>true</code>를 돌려서 내부 작동이 외부의 잠금을 해제합니다.</p>
<p>즉, requestor가 자물쇠를 보유 여부를 기록하는 핸들러에 대한 (열 자물쇠 핸들러, <code>InProcessLockHandler</code>). <code>SqliteLockHandler</code> 배송과 같은 수를 계산하는 핸들러는 내부 릴리스 만 줄임이기 때문에 <code>true</code>를 반환 할 수 있습니다. 어느 방법: 콜러는 <code>true</code>에 대해 정확히 공개하고 그렇지 않으면.</p>
<p>비 소유자의 <code>ReleaseLock</code>은 경고해야하며, 던지지 않습니다.</p>
<h3 id="and-false-means-nothing-else">설명하고 <code>false</code>은 다른 것을 의미한다</h3>
<p>잠금을 끊지 않는 인수 : <code>LockException</code>는 거부 할 때, <code>OperationCanceledException</code> 토큰이 실행을 겪을 때.</p>
<blockquote class="danger">
<p><strong>DANGER</strong>는 취소시 <code>false</code>을 반환하지 않습니다. 저장소은 이미 개최 된대로 읽습니다. 그것은 작동을 잠금 해제하고 아무것도 해제합니다. 다음 단계에 의존하지 마십시오 (<code>RequiresConnection = false</code>, 동일한 토큰에 연결이 열리면) 첫 번째를 던졌습니다. 즉, 진술 주문이 보장되지 않습니다.</p>
</blockquote>
<p>버려진 대기는 다음 대기자에 대해 더 의미하지 않아야하며 실패하기 전에 찍은 모든 것을 (원격 잠금 앞에서 지역 게이트) 예외 탈출하기 전에 릴리스됩니다.</p>
<h2 id="deriving-from-dblockhandler"><code>DbLockHandler</code>에서 Deriving</h2>
<p>데이터베이스 행 잠금을 위해, <code>DbLockHandler</code>는 소유권, 재입고 및 접두사 대용을 처리하고, 하나의 방법을 나타낸다:</p>
<pre data-lang="csharp"><code>protected abstract ValueTask ExecuteSql(
    Guid requestorId,
    ConnectionAndTransactionHolder conn,
    string lockName,
    string expandedSql,
    string expandedInsertSql,
    CancellationToken cancellationToken = default);</code></pre>
<p>연속 잠금을 가져와 일반적으로 성공에 반환, 또는 던지기; 소유권은 반환 후 기록됩니다. 두 문장은 접두사 폭발 도착; 삽입은 누락 된 행을 다룹니다. 실패가 트랜잭션을 종료하면 (<code>conn.Transaction.Connection</code>은 null이다 - deadlock 희생자, 메모리 최적화 된 행에 쓰기 충돌), 재try보다 오히려 던진다 : SQL Server는 거래 밖에서 재발견 된 진술을 실행하고 신선한 한 곳에서 전체 작업을 저장합니다. 를 통해 진술을 발행:</p>
<pre data-lang="csharp"><code>protected DbCommand PrepareCommand(ConnectionAndTransactionHolder conn, string commandText);
protected void AddCommandParameter(DbCommand command, string paramName, object? paramValue);</code></pre>
<p>과부하가 공급자 별 유형 또는 크기가 없습니다: 자물쇠 문은 2개의 끈을 묶습니다.</p>
<p><code>public</code>과 unsealed 모두, <code>TimeProvider</code>에 대기 그래서 retries는 테스트할 수 있습니다:</p>
<ul>
<li><code>UpdateRowLockHandler</code>는 <code>UPDATE {0}LOCKS SET LOCK_NAME = LOCK_NAME WHERE SCHED_NAME = @schedulerName AND LOCK_NAME = @lockName</code>을 실행합니다. <code>RetryPeriod</code> 간격으로 <code>RetryCount</code>회(<code>protected virtual</code>, 기본값 2) 재시도하며 갱신된 행이 없으면 삽입합니다. <code>SqlServerMemoryOptimizedUpdateRowLockHandler</code>는 <code>WITH (SNAPSHOT)</code> 힌트를 추가하고 재시도 횟수를 5로 늘립니다. <code>tables_sqlServerMOT.sql</code>의 메모리 최적화 <code>QRTZ_LOCKS</code>는 기본 SQL Server 처리기의 <code>UPDLOCK,ROWLOCK</code> 힌트를 허용하지 않으므로 이 처리기를 사용합니다.</li>
<li><strong>SelectForUpdateLockHandler</strong> — <code>SELECT * FROM {0}LOCKS … FOR UPDATE</code>, <code>PostgreSqlSelectForUpdateLockHandler</code>의 방언 변형으로.</li>
</ul>
<p><code>DbLockHandler</code>는 <code>RequiresConnection</code>를 <code>true</code>로 수정하므로 <code>conn</code>는 절대 null이 없습니다.</p>
<h2 id="implementing-ilockhandler-directly">ILockHandler를 직접 구현하는</h2>
<p>데이터베이스 밖에 잠금을 위해 <code>RequiresConnection</code> <code>false</code> 인터페이스를 구현하십시오.</p>
<pre data-lang="csharp"><code>public sealed class LeaseLockHandler : ILockHandler
{
    private string schedulerName = "";

    public bool RequiresConnection =&gt; false;

    public void Initialize(LockHandlerContext context) =&gt; schedulerName = context.SchedulerName;

    public async ValueTask&lt;bool&gt; AcquireLock(
        Guid requestorId,
        ConnectionAndTransactionHolder? conn,
        SchedulerLock lockKind,
        CancellationToken cancellationToken = default)
    {
        // ... acquire, honouring the re-entry rule ...
        return true;
    }

    public ValueTask ReleaseLock(
        Guid requestorId,
        SchedulerLock lockKind,
        CancellationToken cancellationToken = default)
    {
        // ...
        return default;
    }
}</code></pre>
<p><code>RequiresConnection = false</code>은 저장소이 잠금이 찍은 후만 연결이 열 수 있도록 외부 잠금의 포인트입니다.</p>
<blockquote class="warn">
<p><code>AcceptEnlistedTransactions</code>를 가진 <code>RequiresConnection = false</code>를 경고하는 것은 시작 경고를 기록합니다: 자물쇠는 Quartz의 일 끝이, 신청의 주위에 거래를, 이렇게 그것이라고 창을 커버하지 않기 전에 풀어 놓입니다.</p>
</blockquote>
<h2 id="lockhandlercontext">LockHandlerContext</h2>
<p>작업 저장소는 핸들러를 선택 한 후 <code>Initialize</code>을 호출하고 스키마 유효성 검사 전에, 두 건설 경로 (다른 컨테이너 공급 핸들러는 <code>QRTZ_LOCKS</code>를 null 스케줄러 이름으로 쿼리 할 것) :</p>
<table>
<thead>
<tr>
<th>회원</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerName</code> (필수)</td>
<td>스케줄러는 그 데이터가 자물쇠 보호하는</td>
</tr>
<tr>
<td><code>InstanceId</code> (필수)</td>
<td>이 노드</td>
</tr>
<tr>
<td><code>TablePrefix</code> (필수)</td>
<td>데이터베이스에 잠금되지 않는 핸들러에 의해 무시</td>
</tr>
<tr>
<td><code>TimeProvider</code></td>
<td>벽 시간보다 오히려이를 기다립니다, 그래서 재발 행동은 테스트 가능</td>
</tr>
<tr>
<td><code>CommandTimeout</code></td>
<td><code>AdoJobStoreOptions.CommandTimeout</code>에서</td>
</tr>
<tr>
<td><code>LockWaitWarningThreshold</code></td>
<td><code>AdoJobStoreOptions.LockWaitWarningThreshold</code>에서 설명합니다. <code>null</code>는 손으로 내장 된 컨텍스트에서</td>
</tr>
</tbody></table>
<ul>
<li><code>CommandTimeout</code> 노드가 <code>QRTZ_LOCKS</code>에 갇혀있는 노드를 묶어 줄을 풀어 놓지 않고 중단했습니다.</li>
<li><code>LockWaitWarningThreshold</code>: <code>DbLockHandler</code> 서브 클래스는 느린 인수 당 경고 3716를 한 번 기록합니다. 자신의 핸들러는 무시하거나 자신의 방법을보고 할 수 있습니다.</li>
<li><code>quartz.jobstore.lock.wait.duration</code>에 매수하는 저장소 시간; 핸들러 owe 아무것도 그것에 대해.</li>
</ul>
<h2 id="registering-it">등록 방법</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseLockHandler&lt;LeaseLockHandler&gt;();
        s.UseSqlServer(connectionString);
        s.UseClustering();
    });
});</code></pre>
<p><code>UseClustering()</code>은 <code>InstanceId</code>를 설정하지 않는 생성된 인스턴스 ID를 각 노드에 제공합니다. 즉, <code>LockHandlerContext.InstanceId</code>가 수행하는 것이 무엇인지입니다.</p>
<p><code>UseLockHandler(Func&lt;IServiceProvider, ILockHandler&gt;)</code>은 서비스의 값이 아닌 핸들러의 필요성을 위해; <code>Services</code>에 등록과 달리 스케줄러의 키 아래 등록합니다. <code>Quartz.Extensions.Redis</code>는 다음과 같은 공개 하중을 사용합니다.</p>
<pre data-lang="csharp"><code>s.UseRedisLockHandler(o =&gt;
{
    o.RedisConfiguration = "localhost:6379";
    o.KeyPrefix = "quartz:";
    o.LockTimeToLive = TimeSpan.FromSeconds(30);
});</code></pre>
<p>레거시 키는 <code>quartz.jobStore.lockHandler.type</code>입니다. 3.x 서브 키 <code>.tablePrefix</code> 및 <code>.schedName</code> (<code>ITablePrefixAware</code>에서)는 <code>Initialize</code> 공급이 모두 없기 때문에 사용되지 않고 <code>.schedulerName</code>, 키 4.x 속성 이름 제안입니다.</p>
<h2 id="a-handler-is-always-used">핸들러가 항상 사용됩니다</h2>
<p><code>AdoJobStoreOptions.UseDbLocks</code> 저장소이 구축을 처리하는 것을 선택, 그것은 잠금을 해제 여부:</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Handler</th>
</tr>
</thead>
<tbody><tr>
<td>등록 한 것</td>
<td>당신의 설명, <code>SelectWithLockSql</code> 경고 무시.</td>
</tr>
<tr>
<td><code>UseDbLocks = true</code> (<code>AcceptEnlistedTransactions</code> 및 <code>UseClusterObserver()</code>)에 의해 클러스터링에 의해 강화됨</td>
<td><code>SelectForUpdateLockHandler</code> 또는 <code>PostgreSQL</code> 변형</td>
</tr>
<tr>
<td>그렇지 않다.</td>
<td><code>InProcessLockHandler</code>을 설명합니다. - 처리 모니터.</td>
</tr>
</tbody></table>
<p>메모리에 비 클러스터 잠금을 해제하면 단일 노드에 대한 올바른 것입니다.</p>
<p>저장소은 핸들러가 시작으로 끝나는 것을 기록합니다. 이벤트 3006 또는 3007 한 대 한 그것은 내장, 3048 한 대 한 등록. SQL Server의 메모리 최적화 스키마에서 <code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code>을 등록하고, 모든 노드와 모든 클러스터 관찰자 (4.11)에 등록하십시오. 저장 핸들러는 메모리 최적화 테이블에 대한 테이블 옵션 'rowlock'을 사용하여 첫 번째 잠금을 해제 할 것입니다.</p>
<h2 id="testing-one">테스트 하나</h2>
<p>스케줄러가 필요 없음:</p>
<ul>
<li><code>AcquireLock</code>을 <code>requestorId</code>와 두 번 호출; 두 번째 반환 <code>false</code>을 주장.</li>
<li>이미 실행된 토큰으로 취득; <code>OperationCanceledException</code>, <code>false</code>가 아닌 assert. 그런 다음 다른 <code>requestorId</code>에서 인수하고, 그 성공에 따라, 버려진 시도에 의해 왼쪽 잠금을 잡기.</li>
<li><code>FakeTimeProvider</code>을 <code>LockHandlerContext</code>로 전달하고 재부트 루프를 구동하기 위해 미리.</li>
</ul>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">클러스터링</a> - 잠금이 보호되는 것</li>
<li><a href="#/quartz-4.x/packages/redis">Redis</a>를 설명합니다. - 배송된 외부 잠금 핸들 핸들러.</li>
<li>새로운 데이터베이스의 드라이버 Delegate - 다른 ADO 솔기 <a href="#/quartz-4.x/how-tos/dialect-delegate">↗ 새 데이터베이스용 드라이버 델리게이트</a></li>
</ul>
`,
  en: `<p>A clustered ADO job store serializes its work with a lock so two nodes cannot acquire the same trigger. By
default it is a row in <code>QRTZ_LOCKS</code>. Implement <code>ILockHandler</code> to use anything that grants one holder at a
time: Redis, ZooKeeper, a cloud lease.</p>
<h2 id="the-contract">The contract</h2>
<pre data-lang="csharp"><code>public interface ILockHandler
{
    bool RequiresConnection { get; }

    void Initialize(LockHandlerContext context) { }

    ValueTask&lt;bool&gt; AcquireLock(Guid requestorId, ConnectionAndTransactionHolder? conn,
        SchedulerLock lockKind, CancellationToken cancellationToken = default);

    ValueTask ReleaseLock(Guid requestorId, SchedulerLock lockKind,
        CancellationToken cancellationToken = default);
}</code></pre>
<p><code>Initialize</code> defaults to empty; skip it if your locks are not keyed by scheduler identity.</p>
<h3 id="there-are-exactly-two-locks">There are exactly two locks</h3>
<p><code>SchedulerLock</code> has two members, so no caller can invent a lock that protects nothing:</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Guards</th>
<th>Stored as</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerAccess</code></td>
<td>every change to jobs, triggers and calendars, the firing rounds and completions listed below</td>
<td><code>TRIGGER_ACCESS</code></td>
</tr>
<tr>
<td><code>StateAccess</code></td>
<td>cluster check-in and failed-node recovery, in their own transaction (no deadlock with trigger work)</td>
<td><code>STATE_ACCESS</code></td>
</tr>
</tbody></table>
<p>A firing round of triggers whose jobs allow concurrent execution claims and fires with <strong>no lock</strong> since
4.6; a serial job, a <code>Skip</code>, <code>BufferOne</code> or <code>CancelPrevious</code> trigger or a cluster-scoped limit in the round
takes <code>TriggerAccess</code> for it. The list is in
<a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a>.</p>
<p>A firing whose job allows concurrent execution and whose trigger asks for nothing at the end
(<code>NoInstruction</code> or <code>DeleteTrigger</code>) completes with <strong>no lock</strong>: it writes only its own rows. A handler
sees a <code>TriggerAccess</code> acquisition for a completion only when it has to read what the lock keeps still:</p>
<table>
<thead>
<tr>
<th>Completion</th>
<th>Why it takes the lock</th>
</tr>
</thead>
<tbody><tr>
<td>A <code>[DisallowConcurrentExecution]</code> job</td>
<td>unblocks the job's other triggers</td>
</tr>
<tr>
<td><code>RetryTrigger</code>, <code>SetTrigger*</code>, <code>SetAllJobTriggers*</code></td>
<td>consults paused groups or writes other rows</td>
</tr>
<tr>
<td>A <code>BufferOne</code> or <code>CancelPrevious</code> firing</td>
<td>lets go of a held trigger</td>
</tr>
<tr>
<td>A <code>Skip</code> firing on its last occurrence</td>
<td>may delete a trigger a skip finalized</td>
</tr>
<tr>
<td>A trigger of a non-durable job that the completion deletes</td>
<td>counts the job's triggers</td>
</tr>
<tr>
<td>A firing with continuations awaiting it</td>
<td>settles them; the lock is taken after a first lock-free read finds them</td>
</tr>
<tr>
<td>SQLite</td>
<td>every operation</td>
</tr>
</tbody></table>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The enum-to-string mapping is internal. A handler that needs the stored names (for key compatibility with
the row-lock handler, or across a rolling upgrade) declares its own constants, as <code>RedisLockHandler</code> does so
a mixed-version cluster contends for the same Redis key.</p>
</blockquote>
<h3 id="re-entry-returns-false">Re-entry returns false</h3>
<p>The most important rule: <strong><code>AcquireLock</code> called again with the same <code>requestorId</code> and <code>lockKind</code> returns
<code>false</code> and takes no second lock.</strong></p>
<p><code>false</code> is not an error. The store releases only a lock its own call took, so a nested operation re-enters
without re-locking or releasing early. Returning <code>true</code> would let the inner operation release the outer
one's lock.</p>
<p>That is for a handler that records <em>whether</em> a requestor holds a lock (the row-lock handlers,
<code>InProcessLockHandler</code>). A handler that <em>counts</em> holds, like the shipped <code>SqliteLockHandler</code>, may return
<code>true</code>, because the inner release only decrements. Either way: <strong>the caller releases exactly when it was told
<code>true</code>, and never otherwise.</strong></p>
<p><code>ReleaseLock</code> from a non-owner should warn, not throw.</p>
<h3 id="and-false-means-nothing-else">And <code>false</code> means nothing else</h3>
<p><strong>An acquire that did not take the lock throws</strong>: <code>LockException</code> when refused, <code>OperationCanceledException</code>
when the token fired.</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Never return <code>false</code> on cancellation. The store reads it as <em>already held</em>: it runs the operation unlocked
and releases nothing. Do not rely on the next step (with <code>RequiresConnection = false</code>, a connection open on
the same token) throwing first; that is statement order, not a guarantee.</p>
</blockquote>
<p>A handler that gives up leaves nothing behind: an abandoned wait must not consume a handover meant for the
next waiter, and anything taken before the failure (a local gate in front of a remote lock) is released
before the exception escapes.</p>
<h2 id="deriving-from-dblockhandler">Deriving from DbLockHandler</h2>
<p>For a database row lock, <code>DbLockHandler</code> handles ownership, re-entry and prefix substitution, and leaves one
method:</p>
<pre data-lang="csharp"><code>protected abstract ValueTask ExecuteSql(
    Guid requestorId,
    ConnectionAndTransactionHolder conn,
    string lockName,
    string expandedSql,
    string expandedInsertSql,
    CancellationToken cancellationToken = default);</code></pre>
<p>Take the row lock and <strong>return normally on success, or throw</strong>; ownership is recorded after it returns. Both
statements arrive prefix-expanded; the insert covers a missing row. If a failure ended the transaction
(<code>conn.Transaction.Connection</code> is null — a deadlock victim, a write conflict on a memory-optimized row), throw
rather than retry: SQL Server runs a retried statement outside any transaction, and the store retries the
whole operation on a fresh one. Issue the statements through:</p>
<pre data-lang="csharp"><code>protected DbCommand PrepareCommand(ConnectionAndTransactionHolder conn, string commandText);
protected void AddCommandParameter(DbCommand command, string paramName, object? paramValue);</code></pre>
<p>No overload takes a provider-specific type or size: lock statements bind two strings.</p>
<p>Shipped implementations, both <code>public</code> and unsealed, waiting on the <code>TimeProvider</code> so retries are testable:</p>
<ul>
<li><strong><code>UpdateRowLockHandler</code></strong> — <code>UPDATE {0}LOCKS SET LOCK_NAME = LOCK_NAME WHERE SCHED_NAME = @schedulerName AND LOCK_NAME = @lockName</code>,
retried <code>RetryCount</code> times (<code>protected virtual</code>, 2 by default) with <code>RetryPeriod</code> between attempts,
inserting the row if none was updated. <code>SqlServerMemoryOptimizedUpdateRowLockHandler</code> adds the
<code>WITH (SNAPSHOT)</code> hint and raises the retry count to 5; it is the handler for <code>tables_sqlServerMOT.sql</code>,
whose memory-optimized <code>QRTZ_LOCKS</code> refuses the <code>UPDLOCK,ROWLOCK</code> hints the store's own SQL Server
handler locks with.</li>
<li><strong><code>SelectForUpdateLockHandler</code></strong> — <code>SELECT * FROM {0}LOCKS … FOR UPDATE</code>, with
<code>PostgreSqlSelectForUpdateLockHandler</code> as its dialect variant.</li>
</ul>
<p><code>DbLockHandler</code> fixes <code>RequiresConnection</code> to <code>true</code>, so <code>conn</code> is never null.</p>
<h2 id="implementing-ilockhandler-directly">Implementing ILockHandler directly</h2>
<p>For a lock outside the database, implement the interface with <code>RequiresConnection</code> <code>false</code>:</p>
<pre data-lang="csharp"><code>public sealed class LeaseLockHandler : ILockHandler
{
    private string schedulerName = "";

    public bool RequiresConnection =&gt; false;

    public void Initialize(LockHandlerContext context) =&gt; schedulerName = context.SchedulerName;

    public async ValueTask&lt;bool&gt; AcquireLock(
        Guid requestorId,
        ConnectionAndTransactionHolder? conn,
        SchedulerLock lockKind,
        CancellationToken cancellationToken = default)
    {
        // ... acquire, honouring the re-entry rule ...
        return true;
    }

    public ValueTask ReleaseLock(
        Guid requestorId,
        SchedulerLock lockKind,
        CancellationToken cancellationToken = default)
    {
        // ...
        return default;
    }
}</code></pre>
<p><code>RequiresConnection = false</code> lets the store open its connection only <em>after</em> the lock is taken, which is the
point of an external lock.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>RequiresConnection = false</code> with <code>AcceptEnlistedTransactions</code> logs a startup warning: the lock is released
when Quartz's work ends, <em>before</em> the application commits its ambient transaction, so it does not cover the
window it should.</p>
</blockquote>
<h2 id="lockhandlercontext">LockHandlerContext</h2>
<p>The job store calls <code>Initialize</code> once, after choosing the handler and before schema validation, on both
construction paths (otherwise a container-supplied handler would query <code>QRTZ_LOCKS</code> with a null scheduler
name):</p>
<table>
<thead>
<tr>
<th>Member</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerName</code> (required)</td>
<td>the scheduler whose data the lock protects</td>
</tr>
<tr>
<td><code>InstanceId</code> (required)</td>
<td>this node</td>
</tr>
<tr>
<td><code>TablePrefix</code> (required)</td>
<td>ignored by a handler that does not lock in the database</td>
</tr>
<tr>
<td><code>TimeProvider</code></td>
<td>wait on this rather than on wall time, so retry behaviour is testable</td>
</tr>
<tr>
<td><code>CommandTimeout</code></td>
<td>from <code>AdoJobStoreOptions.CommandTimeout</code></td>
</tr>
<tr>
<td><code>LockWaitWarningThreshold</code></td>
<td>from <code>AdoJobStoreOptions.LockWaitWarningThreshold</code>; <code>null</code> in a context built by hand</td>
</tr>
</tbody></table>
<ul>
<li><code>CommandTimeout</code> bounds a node stuck on <code>QRTZ_LOCKS</code> behind a peer that stopped without releasing the row.</li>
<li><code>LockWaitWarningThreshold</code>: a <code>DbLockHandler</code> subclass logs warning 3716 once per slow acquisition,
unasked; your own handler may ignore it or report its own way.</li>
<li>The store times every acquisition on <code>quartz.jobstore.lock.wait.duration</code>; handlers owe nothing for it.</li>
</ul>
<h2 id="registering-it">Registering it</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseLockHandler&lt;LeaseLockHandler&gt;();
        s.UseSqlServer(connectionString);
        s.UseClustering();
    });
});</code></pre>
<p><code>UseClustering()</code> gives each node a generated instance id unless you set <code>InstanceId</code>; that id is what
<code>LockHandlerContext.InstanceId</code> carries.</p>
<p><code>UseLockHandler(Func&lt;IServiceProvider, ILockHandler&gt;)</code> is for a handler needing values rather than services;
it registers under the scheduler's key, unlike a registration on <code>Services</code>. <code>Quartz.Extensions.Redis</code> uses
this same public overload:</p>
<pre data-lang="csharp"><code>s.UseRedisLockHandler(o =&gt;
{
    o.RedisConfiguration = "localhost:6379";
    o.KeyPrefix = "quartz:";
    o.LockTimeToLive = TimeSpan.FromSeconds(30);
});</code></pre>
<p>The legacy key is <code>quartz.jobStore.lockHandler.type</code>. Its 3.x sub-keys <code>.tablePrefix</code> and <code>.schedName</code> (from
<code>ITablePrefixAware</code>) are rejected as obsolete, since <code>Initialize</code> supplies both, and so is <code>.schedulerName</code>,
the key the 4.x property name suggests.</p>
<h2 id="a-handler-is-always-used">A handler is always used</h2>
<p><code>AdoJobStoreOptions.UseDbLocks</code> picks <em>which</em> handler the store builds, not <em>whether</em> it locks:</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Handler</th>
</tr>
</thead>
<tbody><tr>
<td>You registered one</td>
<td>yours, and <code>SelectWithLockSql</code> is ignored with a warning</td>
</tr>
<tr>
<td><code>UseDbLocks = true</code> (forced on by clustering, by <code>AcceptEnlistedTransactions</code> and by <code>UseClusterObserver()</code>)</td>
<td><code>SelectForUpdateLockHandler</code>, or the PostgreSQL variant</td>
</tr>
<tr>
<td>Otherwise</td>
<td><code>InProcessLockHandler</code> — an in-process monitor</td>
</tr>
</tbody></table>
<p>A non-clustered scheduler locks in memory, which is correct for a single node.</p>
<p>The store logs the handler it ends up with at startup: event 3006 or 3007 for one it built, 3048 for one
you registered. On SQL Server's memory-optimized schema, register
<code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code>, on every node and on every cluster observer
(4.11); the handler the store would build fails its first lock with <em>The table option 'rowlock' is not
supported with memory optimized tables</em>.</p>
<h2 id="testing-one">Testing one</h2>
<p>No scheduler needed:</p>
<ul>
<li>Call <code>AcquireLock</code> twice with the same <code>requestorId</code>; assert the second returns <code>false</code>.</li>
<li>Acquire with an already-fired token; assert <code>OperationCanceledException</code>, not <code>false</code>. Then acquire from
another <code>requestorId</code> and assert it succeeds, catching a lock left held by the abandoned attempt.</li>
<li>Pass a <code>FakeTimeProvider</code> through <code>LockHandlerContext</code> and advance it to drive the retry loop.</li>
</ul>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a> — what the locks are protecting</li>
<li><a href="#/quartz-4.x/packages/redis">Redis</a> — the shipped external lock handler</li>
<li><a href="#/quartz-4.x/how-tos/dialect-delegate">A Driver Delegate for a New Database</a> — the other ADO seam</li>
</ul>
`
})
