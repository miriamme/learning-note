// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/external-leader", {
  ko: `<p>애플리케이션이 이미 리더를 선거할 때 ( Kubernetes <code>Lease</code>, Wolverine의 리더 인 pinned Agent, Consul 또는 etcd Session, 데이터베이스 자문 잠금, 단일 버스 소비자), 클러스터링을 가진 지속적 작업 저장소를 실행, 한 번에 스케줄링, Quartz 내부의 두 번째 선거 대신 해당 선거로 시작 및 중지.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 이것은 기본적으로 <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">클러스터링</a>을 사용하지 않는 이유가 없는 경우, 이 오류가 발생하지 않는 경우, 여기에 아무것도하지 않는 죽은 노드의 실행를 복구하고 모든 노드 작업을 할 수 있습니다. 이미 존재하고 몇몇 성분을 문해야 할 때 외부 선거를 선택하십시오, 또는 모든 플랫폼 제안이 있을 때.</p>
</blockquote>
<h2 id="not-clustering-and-staying-that-way">클러스터링하지 않고 그 길을 묵어줍니다</h2>
<p><code>UseClustering()</code>을 호출하지 않고 클러스터링을 해제하고, 호출하지 않고 그것을 비활성화 :</p>
<pre data-lang="csharp"><code>// Refused at startup
q.UsePersistentStore(store =&gt; store.UseClustering(c =&gt; c.Enabled = false));</code></pre>
<p><code>UseClustering</code> 세트 <code>ClusteringOptions.Enabled</code> 및 <code>AdoJobStoreOptions.UseDbLocks</code>. <code>Enabled</code>를 다시 켜기 (callback 또는 나중에 <code>Configure&lt;ClusteringOptions&gt;</code>)는 클러스터 관리자 또는 체크 인 행없이 데이터베이스 잠금을 해제 할 수 있으므로 <code>ClusteringStaysEnabledValidator</code>는 호스트가 시작될 때 그것을 거부합니다 (<code>ValidateOnStart</code>). 체크는 스케줄러당이므로, sibling 스케줄러는 받지 못하게 실행할 수 있습니다.</p>
<p>비 클러스터 된 persistent 저장소 :</p>
<ul>
<li><code>QRTZ_SCHEDULER_STATE</code> 행을 작성하고 체크 인이 실행되지 않습니다. <code>QueryClusterNodes()</code>는 요청 프로세스를 혼자 나열합니다.</li>
<li>실패를 끄는 것은 결코, 그래서 동료는 죽은 노드의 발포를 넘지 않습니다;</li>
<li><code>TRIGGER_ACCESS</code> 잠금을 처리 (<code>InProcessLockHandler</code>), 1 개의 스케줄러 스레드를 제외;</li>
<li>클러스터 노드가 일정 이름 아래에서 체크를 하면서 <code>Start()</code>을 거부하고, 오류를 기록합니다. 1개의 저장소에 각 프로세스를 참조하십시오. <a href="#/quartz-4.x/operations#every-process-over-one-store">↗ 각 프로세스를 하나의 저장소에</a></li>
</ul>
<p>그래서 선거는 정정에 필요한; 한 번에 두 명의 지도자를 참조하십시오. <a href="#/quartz-4.x/how-tos/external-leader#two-leaders-at-once">↗ 두 명의 지도자들을 한 번에</a></p>
<h2 id="building-it">오시는 길</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));

    // No UseClustering(). Exactly one process is meant to be scheduling, and the election
    // outside Quartz is what says which one.
});

builder.Services.AddQuartzHostedService(options =&gt;
{
    // Built, initialized and bound with the host - and then left alone. The leader starts it.
    options.AutoStart = false;

    // A leader that is stepping down because the host is stopping should finish what it began.
    options.WaitForJobsToComplete = true;
});

builder.Services.AddHealthChecks().AddQuartz();</code></pre>
<p><code>AutoStart = false</code> 빌드, 초기화 및 호스트와 스케줄러를 바인딩하고 <code>Created</code>에서 나타낸다. Shutdown은 여전히 실행, 여부 또는 시작되지 않았다. 호스팅 서비스 페이지를 참조하십시오. <a href="#/quartz-4.x/packages/hosted-services-integration#a-scheduler-the-application-starts-itself">↗ 스케줄러가 애플리케이션을 시작한다</a></p>
<h2 id="starting-and-standing-down">시작 및 서서히</h2>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// The two callbacks every leader election has, whatever it calls them.
/// &lt;/summary&gt;
public sealed class SchedulerLeadership(IScheduler scheduler)
{
    public ValueTask OnStartedLeading(CancellationToken cancellationToken)
    {
        // The first acquisition starts the scheduler and every later one resumes it from standby.
        // Start does both, and does nothing when the scheduler is already running.
        return scheduler.Start(cancellationToken);
    }

    public ValueTask OnStoppedLeading(CancellationToken cancellationToken)
    {
        // Standby, not Shutdown: a shut-down scheduler cannot be started again, and this process
        // may well be elected once more in a minute. Losing the lease while the host is already
        // stopping is ordinary, and Standby throws once the scheduler has shut down.
        return scheduler.Status == SchedulerStatus.Running
            ? scheduler.Standby(cancellationToken)
            : default;
    }
}</code></pre>
<p>이 선거에 와이어: <code>OnStartedLeading</code>/<code>OnStoppedLeading</code> 쿠버네티스 C# 클라이언트의 <a href="https://github.com/kubernetes-client/csharp">LeaderElector</a>, Wolverine 에이전트의 시작 및 중지, <code>PostCreate</code>/<code>PreStop</code> <code>MassTransit</code> 버스 관찰자, 또는 분산 잠금의 인수 및 릴리스에.</p>
<ul>
<li><code>Start</code>은 idempotent이며 대기에서 이력서입니다. 첫 번째 통화 만 시작 복구를 실행하고 플러그인을 시작하므로 재election은 저렴합니다.</li>
<li><code>Standby</code>을 사용하지 않고 <code>Shutdown</code>를 사용합니다. 폐쇄 후 <code>Start</code>는 <code>Shutdown</code>()가 호출된 후 "스케일러가 재시작할 수 없습니다."; <a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler">ISchedulerRuntime.Restart</a>는 전체적인 새로운 스케줄러를 구축할 것입니다.</li>
<li><code>Standby</code> 종료 후 <code>SchedulerException("The Scheduler has been Shutdown.")</code>를 던졌습니다. 호스트가 정상 인 동안 임대를 잃는 것은 <code>Status</code>를 먼저 검사합니다.</li>
</ul>
<p><code>SchedulerStatus</code> (<code>Created</code>, <code>Running</code>, <code>Standby</code>, <code>ShuttingDown</code>, <code>Shutdown</code>)은 3.x의 <code>IsStarted</code> / <code>InStandbyMode</code> / <code>IsShutdown</code>을 대체합니다. 절대로 시작된 스케줄러는 <code>Created</code>로 나뉩니다.</p>
<h3 id="what-standby-does-and-what-it-does-not">어떤 대기를 설명하고, 그것은하지 않습니다</h3>
<p>대기는 스케줄링 루프를 일시 중지하고 저장소을 알려줍니다. 그것은 아닙니다 :</p>
<ul>
<li>작업을 중지. 시계 <code>IJobExecutionContext.CancellationToken</code>을 중지해야 작업.</li>
<li>이미 트리거를 인수했습니다. 단, 아래는 <code>MaxBatchSize</code> 트리거까지 실행을 수 있는 노드로 <code>IdleWaitTime</code>로 떨어졌습니다. 단, 종료된 일괄 처리만 종료됩니다.</li>
<li><strong>불 핸들러를 중지합니다.</strong> 첫 번째 시작을 시작, 종료에 중지, 모든 <code>MisfireHandlerFrequency</code> (기본 <code>MisfireThreshold</code>, ADO 저장소에 대한 1 분), 트리거 상태를 작성.</li>
</ul>
<p>대기는 "오류"를 ""데이터베이스를 터치하지 않는"를 의미하지 않습니다. 절대 충전 프로세스는 inert (최초 <code>Start()</code>까지 misfire 핸들러 없음); led가되고 서둘러하지 않습니다.</p>
<p>상태 검사 보고서는 <code>AutoStart = false</code> 및 <code>Standby</code>로 <code>Created</code>에서 건강하지 않다, 그래서 비 납기 복제가 회전에 남아. 상태 검사를 참조하십시오. <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a></p>
<p>관리자 API와 같은 선거를 의미하지 않는 프로세스는 복제가 없습니다. <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">일정을 작성하는 프로세스</a>를 참조하십시오.</p>
<h2 id="a-process-that-only-writes-the-schedule">일정을 작성하는 프로세스</h2>
<p>선출되지 않은 프로세스 (관리자 API, 마이그레이션 도구) 노드의 저장 및 스케줄러 이름을 공유, 아무것도 실행, 클러스터 관찰자:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // The nodes' scheduler name, so this process reads and edits their schedule.
    q.ConfigureScheduler(options =&gt; options.InstanceName = "orders");

    // No threads: nothing runs here.
    q.UseThreadPool&lt;ZeroSizeThreadPool&gt;();

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);

        // Start() is refused before the store's start-up touches the nodes' rows, and
        // QueryClusterNodes() lists the nodes that check in, never this process.
        store.UseClusterObserver();
    });
});

// No AddQuartzHostedService(), or one with AutoStart = false: a start is refused.</code></pre>
<table>
<thead>
<tr>
<th>호출</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseThreadPool&lt;ZeroSizeThreadPool&gt;()</code></td>
<td>스레드를 만들지 않습니다. 풀 타입은 이것을 위해 공개됩니다.</td>
</tr>
<tr>
<td><code>UseClusterObserver()</code></td>
<td><code>Start()</code>을 재사용, <code>QueryClusterNodes()</code>에서이 과정을 유지, 데이터베이스와 잠금. 에 추가 4.9.2</td>
</tr>
</tbody></table>
<ul>
<li><strong>ZeroSizeThreadPool 혼자 시작을 멈추지 않습니다.</strong> <code>Start()</code>는 저장소의 시작을 실행하기 전에 그것은 아무것도 풀을 요청합니다. 외부 선거에서 클러스터가 없는 저장소는 노드의 <code>ACQUIRED</code> 및 <code>BLOCKED</code> 트리거를 <code>WAITING</code>로 넣고 스케줄러 이름의 방화구 행을 삭제하므로 진행 중에 두 번 실행할 수 있습니다. 클러스터링 저장소는 노드로 체크하며, 첫 번째 체크인에서 복구합니다. 그 후 스케줄링 루프가 실패합니다. 첫 번째 호출에서 풀에.</li>
<li><code>UseClusterObserver()</code>은 <code>Start()</code>를 <code>SchedulerException</code>로 모든 것을 거부하며, 스케줄러는 <code>Created</code>를 유지하며, 그 중 어느 쪽이든 호출합니다. 애플리케이션, HTTP API의 시작 경로, 호스팅 서비스. 호스팅 서비스 등록, 또는 <code>AutoStart = false</code>로 하나.</li>
<li><code>QueryClusterNodes()</code>은 노드를 검사하고, 이 프로세스가 결코 없고, <code>IsCurrentNode</code>는 없습니다. 스위치 없이, 묻는 과정은 첫번째 목록으로 만들어, 안으로 검사합니다 또는 아닙니다. 클러스터가 없는 노드는 체크인을 작성하지 않습니다. 그래서 외부 선거에서 목록이 빈어 있습니다.</li>
<li><code>Interrupt(…)</code> 및 <code>InterruptFireInstance(…)</code>는 노드가 다음 체크인에서 행동하는 데 필요한 실행 서류에 대한 요청을 기록합니다. 노드의 체크인이 생길 때 4.6 이상 스탬프됩니다. 외부 선거에서 리더가 체크 인을 작성하지 않도록 <code>SchedulerException</code>를 naming 노드를 던짐, 그들은 <code>false</code>에 응답하지 않고. 리더 자체를 통해 인터루프: HTTP API 또는 그 대리인.</li>
<li>그것은 저장 유형 이름에 의해 읽고 쓰기: 편집, 일시 정지, 재개, 트리거 및 삭제. 그것은 당신의 일을 참조하지 않아도.</li>
<li>데이터베이스, 클러스터 또는 (4.11)로 잠금합니다. 클러스터링 노드가 작성된 것은 그들의 일종으로 일관되게 됩니다. 클러스터링되지 않은 리더 옆에, 프로세스에 잠그지 않고, 아무런 연속화도 없습니다. SQL Server의 메모리 최적화 테이블 위에 노드의 핸들러를 등록, <code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code>: 저장소 빌드는 첫 번째 잠금이 실패합니다.</li>
<li><code>UseExecutionHistory()</code>을 통해 노드가 유지되는 역사를 보여줍니다. 기록이나 붓기가 아니라 4.11에서 주만을 보존합니다. 24시간이 아무 것도 숨겨지지 않습니다. <code>AddExecution</code>와 <code>AddMisfire</code>를 <code>NotSupportedException</code>로 교체합니다. 읽기만 하면 됩니다. <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">↗ 읽기만 하는 과정 설명</a></li>
<li><strong>노드가 할 때 작업 데이터를 저장합니다.</strong> <code>StoreJobDataAsStrings</code> (flat key <code>quartz.jobStore.useProperties</code>)를 둘 다에서 같이 놓으십시오. 읽는 것은 떨어 뜨리고, 그 위에 읽는, 수 또는 불린은 한 번 이벤트 <a href="#/quartz-4.x/log-events">3065</a>와 함께, 그리고 목표, 또는 한 번 붙은 배열, 트리거 <code>ERROR</code>를 저장합니다. 그것에 글을 읽고 그것을 읽으십시오, 작업은 문자열을 얻을 수 있는 숫자를 기대합니다. <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">문자열로 작업 데이터를 저장합니다.</a></li>
<li><strong>로그인하지 않고 일정 이름.</strong> 데이터베이스가 체크 인 행을 보유 할 때, 관찰자의 이름 아래 트리거 또는 작업, 다른 이름, 일정로 <code>3531</code> 이름을 붙입니다.</li>
<li>플랫 키는 <code>quartz.jobStore.clusterObserver</code>입니다. <code>appsettings.json</code>, <code>Quartz:JobStore:ClusterObserver</code>.</li>
</ul>
<p>노드가 ran이 무엇인지 읽으려면 <code>store.UseExecutionHistory()</code>을 추가하고 역사 (4.11)의 스케줄러를 요청하십시오. <code>QuartzSchedulerBuilder</code>로 구축 된 프로세스는 컨테이너가에서 해결하지 못합니다.</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder.Create(q =&gt;
{
    q.ConfigureScheduler(options =&gt; options.InstanceName = "orders");
    q.UseThreadPool&lt;ZeroSizeThreadPool&gt;();

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseClusterObserver();

        // The history the nodes write, in the database they share.
        store.UseExecutionHistory();
    });
}).Build();

IScheduler admin = await factory.GetScheduler(cancellationToken);
IExecutionHistoryStore history = (await admin.GetExecutionHistoryStore(cancellationToken))!;

PagedResult&lt;JobRunStatus&gt; failing = await history.QueryJobRunStatuses(
    new JobRunStatusQuery { SchedulerName = admin.SchedulerName, Failing = true },
    cancellationToken);</code></pre>
<p>클러스터 관찰자로서, 위의 목록으로 그 역사를 읽습니다. 노드가 유지되는 행을 보여 주며, 해당 저장소는 쓰기를 거부하므로 이 프로세스는 결코 붓습니다. 읽는 과정과 저장소의 답변을 위해, 역사에 도달. <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">↗ 읽기만 하는 과정 설명</a> <a href="#/quartz-4.x/how-tos/job-outcomes#reach-the-history">↗ 역사에 도달합니다</a></p>
<p>대쉬보드의 <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">AttachStore</a>는 스케줄러당 하나가 데이터베이스에 발견됩니다.</p>
<h2 id="what-the-loop-costs-while-it-waits">반복 비용이 들지만 대기 중입니다</h2>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>기본값</th>
<th>결정하는 것</th>
</tr>
</thead>
<tbody><tr>
<td><code>QuartzSchedulerOptions.IdleWaitTime</code></td>
<td>30 초</td>
<td>어떤 것도 발견 할 때 저장소을 다시 묻기 전에 얼마나 긴 반복 대기; 적어도 1 초</td>
</tr>
<tr>
<td><code>QuartzSchedulerOptions.MaxBatchSize</code></td>
<td><code>0</code> : 수영장,이 저장소에</td>
<td>라운드 당 인수 된 가장 트리거; <code>ThreadPoolOptions.MaxConcurrency</code>을 초과하지 않아야한다.</td>
</tr>
<tr>
<td><code>QuartzSchedulerOptions.BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>TimeSpan.Zero</code></td>
<td>초기 트리거가 이미 형성 된 배치에 참여하는 데 어떻게 실행을 수 있습니까?</td>
</tr>
</tbody></table>
<ul>
<li><code>IdleWaitTime</code>은 이 과정에서 예정된 작업에 대한 지연이 없습니다. 모든 스케줄링 호출은 루프를 신호합니다. 또 다른 프로세스 (API 노드, 마이그레이션, 손 - 쓰기 행); 아무것도 외부에서 루프를 신호하지 않습니다.</li>
<li>대기는 <code>[0.8 × IdleWaitTime, IdleWaitTime)</code> 내에서 무작위로 설정되므로 노드는 단계에 영향을 미치지 않습니다.</li>
<li>다음 <code>IdleWaitTime</code> 내에서의 트리거를 인수, 그래서 잠이 늦은 동안 트리거는, 잃지 않습니다.</li>
<li>배치는 <code>MaxBatchSize</code>까지, 이미 각 트리거를 가지고 갑니다. 불 머리 창은 그 첫번째의 그것 안에 불기저를 추가하고, 그 다량에 의해 그(것)들을 초기에 불.</li>
</ul>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        // How long a trigger written by another process may sit before this one looks again.
        options.IdleWaitTime = TimeSpan.FromSeconds(5);

        // A store that is not clustered already batches every trigger already due, up to the
        // pool; this caps it lower. The window adds triggers due up to two seconds after the
        // first, and fires them up to two seconds early.
        options.MaxBatchSize = 5;
        options.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.FromSeconds(2);
    });

    // MaxBatchSize may not exceed this: triggers acquired beyond the number of threads there
    // are to run them on are held by this node, unfireable by any other, until the pool drains.
    q.UseDefaultThreadPool(maxConcurrency: 10);
});</code></pre>
<p>순차 작업이나 <code>Skip</code>, <code>BufferOne</code>, <code>CancelPrevious</code> 트리거처럼 필요한 항목이 있을 때만 <code>TRIGGER_ACCESS</code> 잠금을 얻습니다. 이 저장소에서는 프로세스 내부 잠금입니다. 시간 창이 넓으면 트리거가 일찍 실행되고 확보한 묶음을 더 오래 보유합니다. 중단된 프로세스가 보유하던 묶음은 해당 스케줄러를 다시 시작하기 전까지 복구되지 않습니다.</p>
<h2 id="when-the-leader-moves">리더가 움직이는 때</h2>
<p>ADO.NET 저장소에 새로운 리더는 트리거 액세스 잠금에서이 복구 패스를 실행:</p>
<ol>
<li><code>ACQUIRED</code>과 <code>BLOCKED</code> 트리거의 이 스케줄러는 <code>WAITING</code>로 돌아가고 <code>PAUSED_BLOCKED</code>에서 <code>PAUSED</code>로 이동합니다. 스케줄러 이름에 의해 스코프를 썼으므로 이전의 리더가 왼쪽을 멈춰줍니다.</li>
<li>모든 불은 배치 제한없이 해결됩니다. <code>MaxMisfiresToHandleAtATime</code> (20 기본적으로) 배경 핸들러 만 경계합니다.</li>
<li>복구에 표시된 작업은 <code>REQUESTS_RECOVERY</code>을 가진 실행대 줄에서 재조정됩니다: 각각은 <code>IgnoreMisfires</code>를 가진 실행대의 예정된 시간에 실행하는 <code>SchedulerConstants.DefaultRecoveryGroup</code>에 있는 <code>recover_&lt;instanceId&gt;_&lt;n&gt;</code> 트리거가, 본래 일 자료 플러스 4 <code>QRTZ_FAILED_JOB_ORIG_*</code> 입장을 나르. 작업은 <code>IJobExecutionContext.Recovering</code>를 봅니다.</li>
<li>Lingering <code>COMPLETE</code> 트리거는 삭제되어, 이 스케줄러의 모든 방화관절이 행해지며, 인스턴스 필터가 없습니다.</li>
</ol>
<h3 id="the-instance-id-decides-whether-recovery-survives-a-leader-move">인스턴스 ID는 복구가 리더 이동을 살아남는지 결정합니다</h3>
<p>단계 3는 <code>INSTANCE_NAME</code>이 저장의 인스턴스 ID 인 행을 선택합니다. 4 단계는 모든 행을 삭제합니다. 다른 ID와 새로운 리더는 아무것도 회복하고 행을 삭제합니다 : <code>RequestsRecovery</code> 작업은 침묵하지 않습니다 (그런 이력서를 재 실행).</p>
<table>
<thead>
<tr>
<th>Instance id 설정</th>
<th>비 클러스터링 저장소를 사용합니다</th>
<th>리더 이동을 통해 복구</th>
</tr>
</thead>
<tbody><tr>
<td>기본적으로</td>
<td><code>"NON_CLUSTERED"</code>, 모든 프로세스와 동일합니다.</td>
<td>작동합니다.</td>
</tr>
<tr>
<td>생성 된 설명 : <code>GenerateInstanceId</code>, 플랫 <code>quartz.scheduler.instanceId = AUTO</code>, 또는 <code>UseInstanceIdGenerator(...)</code>.</td>
<td>무시; 여전히 <code>"NON_CLUSTERED"</code>.</td>
<td>작동합니다.</td>
</tr>
<tr>
<td>과정당 리터 <code>InstanceId</code> (pod name, 호스트 이름)</td>
<td>명예를 얻고 있습니다.</td>
<td>잃어버린 설명 — 이 것을하지 않습니다.</td>
</tr>
</tbody></table>
<p>클러스터는 노드 당 구별을 필요로 (컨테이너 노드를 제거); 여기에는 id 이름은 리더, 그 중 하나. <a href="#/quartz-4.x/operations#naming-a-node-in-a-container">↗ 컨테이너에서 노드 이름 지정하기</a></p>
<p>작업은 복구를 요청해야 합니다 :</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ReportingJob&gt;(j =&gt; j
        .WithIdentity("nightly-close", "reporting")
        .RequestRecovery()
        .StoreDurably());
});</code></pre>
<blockquote>
<p><strong>TIP</strong> Recovery는 재 실행되지 않고 재시작을 시작으로 재시작을 시작하므로 재시작을 안전해야 합니다.</p>
</blockquote>
<h2 id="two-leaders-at-once">두 명의 지도자들을 한 번에</h2>
<p>모든 선거는 상호 배제없이 창을 가지고 있습니다 : 소유자가 쓰레기 수집 또는 냉동 컨테이너, 시계 편류, 치유 된 파티션에 의해 일시적으로 파열되는 동안 임대 expiring. 이 문서 (Kubernetes' <a href="https://pkg.go.dev/k8s.io/client-go/tools/leaderelection">client-go/tools/leaderelection</a>, Apache Curator's <a href="https://curator.apache.org/docs/tech-note-10">Tech Note 10</a>). 토큰 (등의 개정, Consul의 <code>LockIndex</code>)를 검술하는 것은 도움이 되지 않습니다: 그것은 단지 그것을 유효한 자원 (<a href="https://etcd.io/docs/v3.6/learning/why/">etcd</a>) 담, 및 <code>QRTZ_*</code>에는 epoch 란이 없습니다. in-process <code>TRIGGER_ACCESS</code> 자물쇠는 두번째 스케줄러를 제외하지 않습니다.</p>
<p>두번째 프로세스가 처음이 여전히 리드를 시작하면:</p>
<ul>
<li>그것의 회복은 <code>WAITING</code>에 incumbent의 <code>ACQUIRED</code> 트리거를, 이렇게 둘 다 그(것)들을 실행을 수 있습니다 재시동합니다;</li>
<li><code>"NON_CLUSTERED"</code> 공유, 그것의 단계 3는 incumbent의 in-flight 일을 위한 회복을 계획합니다;</li>
<li>그것의 단계 4는 incumbent의 방화관절 행을 삭제하고, <code>QueryFireInstances</code>에서 숨깁니다;</li>
<li><code>[DisallowConcurrentExecution]</code>은 스케줄러 내에서 2 사이, 붙습니다.</li>
</ul>
<p>정의는 손상되지 않습니다, 하지만 작업 이중 실행 및 상태는 잘못 도착. 그래서:</p>
<ul>
<li>두 번 실행을 허용하기 위해 작업 쓰기. 이 토폴로지가 필요합니다.</li>
<li><strong>출발점이 종료됩니다.</strong> 대기는 작업 실행 및 인수 배치를 유지, 그래서 <code>WaitForJobsToComplete</code>, <code>HostOptions.ShutdownTimeout</code>, 그리고 <code>terminationGracePeriodSeconds</code> 가장 긴 작업보다 더 긴; Shutdown 예산을 참조. Consul의 <a href="https://developer.hashicorp.com/consul/docs/automate/session">LockDelay</a> (기본적으로 15 초)는 그것을 보장하지 않고 동일한 이유에 대한 재 취득을 지연합니다. <a href="#/quartz-4.x/packages/hosted-services-integration#shutdown-has-a-budget">↗ Shutdown 예산을 가지고</a></li>
<li><strong>동일한 데이터베이스의 선거를 예언합니다.</strong> <code>pg_advisory_lock</code> 또는 <code>sp_getapplock</code>를 <code>QRTZ_*</code>를 쓰는 연결에 테이블에 실패합니다. 그러나 <code>PostgreSQL</code>는 서버 당 자문 잠금을 부여, 뜨거운 대기에 포함, 그래서 실패 오래된 새로운 primaries는 모두 하나 (뜨거운 대기)을 보유 할 수 있습니다. <a href="https://www.postgresql.org/docs/current/hot-standby.html">↗ Hot Standby</a></li>
<li>안전한 가드 추가는 리딩을 의미한다. 클러스터 관리자가 저장 작업을 직렬화하지 않고 <code>UseDbLocks</code>을 일련하지만 여전히 실행을 처리합니다. <code>UseClustering()</code>는 작고 지원되는 변경입니다.</li>
</ul>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Advanced Enterprise Features</a> — 클러스터링, 이 페이지는 대안입니다.</li>
<li><a href="#/quartz-4.x/operations">클러스터 운영</a> — 체크인, 실패 및 테이블이 당신에게 말할 때, 당신이 당신의 마음을 변경할 때</li>
<li><a href="#/quartz-4.x/packages/hosted-services-integration">Hosted Services Integration</a> — <code>AutoStart</code>, 상태 검사 및 폐쇄 예산</li>
<li>라이브러리에서 Quartz을 엠베드링 - 다른 절반의이, 애플리케이션에 적합해야 패키지를 위해 그것은 소유하지 않습니다 <a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">↗ 라이브러리에 Quartz 포함하기</a></li>
<li>Dashboard - Store-attached targets - 공유 저장소에 절대로 시작된 스케줄러, 발견과 UI를 통해 <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></li>
<li>Wolverine <code>Quartz.NET</code> - 한 콘크리트 선거 : 버스의 리더 핀 에이전트는 스케줄러에 시작을 눌러 <a href="#/quartz-4.x/how-tos/wolverine#letting-wolverine-start-the-scheduler">↗ Wolverine을 시작 스케줄러</a></li>
<li><a href="#/quartz-4.x/configuration/reference#persistent-job-store">Configuration Reference</a> — 모든 설정은 여기에, 기본값으로</li>
<li><code>DistributedLock</code> — 다른 화제 — 갱신 시간 위험, 그리고 왜 보호된 데이터베이스의 연결 파악에 자물쇠 <a href="https://github.com/madelson/DistributedLock/blob/master/docs/Other%20topics.md">↗ DistributedLock — Other topics</a></li>
</ul>
`,
  en: `<p>When an application already elects a leader (a Kubernetes <code>Lease</code>, Wolverine's leader-pinned agents, a
Consul or etcd session, a database advisory lock, a single bus consumer), run <strong>a persistent job store with
clustering off, one process scheduling at a time, started and stopped by that election</strong>, instead of a
second election inside Quartz.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  This is not the default answer
Use <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">clustering</a> unless you have a reason not to: it recovers
a dead node's firings, which nothing here does, and lets every node work. Choose an external election when
it already exists and must gate several components, or when it is all your platform offers.</p>
</blockquote>
<h2 id="not-clustering-and-staying-that-way">Not clustering, and staying that way</h2>
<p>Leave clustering off by not calling <code>UseClustering()</code>, not by calling it and disabling it:</p>
<pre data-lang="csharp"><code>// Refused at startup
q.UsePersistentStore(store =&gt; store.UseClustering(c =&gt; c.Enabled = false));</code></pre>
<p><code>UseClustering</code> sets <code>ClusteringOptions.Enabled</code> and also <code>AdoJobStoreOptions.UseDbLocks</code>. Turning <code>Enabled</code>
off again (in the callback or a later <code>Configure&lt;ClusteringOptions&gt;</code>) would leave database locking with no
cluster manager or check-in row, so <code>ClusteringStaysEnabledValidator</code> refuses it when the host starts
(<code>ValidateOnStart</code>). The check is per scheduler, so a sibling scheduler can run un-clustered.</p>
<p>A non-clustered persistent store:</p>
<ul>
<li>writes no <code>QRTZ_SCHEDULER_STATE</code> row and runs no check-in, so <code>QueryClusterNodes()</code> lists the asking
process alone;</li>
<li>never runs the failover sweep, so no peer takes over a dead node's firings;</li>
<li>takes its <code>TRIGGER_ACCESS</code> lock <strong>in process</strong> (<code>InProcessLockHandler</code>), excluding only one scheduler's
threads;</li>
<li>refuses <code>Start()</code> while a clustered node checks in under its scheduler name, and logs an error if one starts
beside it (4.11). See <a href="#/quartz-4.x/operations#every-process-over-one-store">Every process over one store</a>.</li>
</ul>
<p>So the election is required for correctness; see <a href="#/quartz-4.x/how-tos/external-leader#two-leaders-at-once">Two leaders at once</a>.</p>
<h2 id="building-it">Building it</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));

    // No UseClustering(). Exactly one process is meant to be scheduling, and the election
    // outside Quartz is what says which one.
});

builder.Services.AddQuartzHostedService(options =&gt;
{
    // Built, initialized and bound with the host - and then left alone. The leader starts it.
    options.AutoStart = false;

    // A leader that is stepping down because the host is stopping should finish what it began.
    options.WaitForJobsToComplete = true;
});

builder.Services.AddHealthChecks().AddQuartz();</code></pre>
<p><code>AutoStart = false</code> builds, initializes and binds the scheduler with the host and leaves it in <code>Created</code>.
Shutdown still runs, whether or not it was started. See the
<a href="#/quartz-4.x/packages/hosted-services-integration#a-scheduler-the-application-starts-itself">hosted service page</a>.</p>
<h2 id="starting-and-standing-down">Starting and standing down</h2>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// The two callbacks every leader election has, whatever it calls them.
/// &lt;/summary&gt;
public sealed class SchedulerLeadership(IScheduler scheduler)
{
    public ValueTask OnStartedLeading(CancellationToken cancellationToken)
    {
        // The first acquisition starts the scheduler and every later one resumes it from standby.
        // Start does both, and does nothing when the scheduler is already running.
        return scheduler.Start(cancellationToken);
    }

    public ValueTask OnStoppedLeading(CancellationToken cancellationToken)
    {
        // Standby, not Shutdown: a shut-down scheduler cannot be started again, and this process
        // may well be elected once more in a minute. Losing the lease while the host is already
        // stopping is ordinary, and Standby throws once the scheduler has shut down.
        return scheduler.Status == SchedulerStatus.Running
            ? scheduler.Standby(cancellationToken)
            : default;
    }
}</code></pre>
<p>Wire these to your election: <code>OnStartedLeading</code>/<code>OnStoppedLeading</code> on the Kubernetes C# client's
<a href="https://github.com/kubernetes-client/csharp"><code>LeaderElector</code></a>, a Wolverine agent's start and stop,
<code>PostCreate</code>/<code>PreStop</code> on a MassTransit bus observer, or a distributed lock's acquire and release.</p>
<ul>
<li><strong><code>Start</code> is idempotent and resumes from standby.</strong> Only the first call runs start-up recovery and starts
plugins, so re-election is cheap.</li>
<li><strong>Use <code>Standby</code>, not <code>Shutdown</code>.</strong> After shutdown, <code>Start</code> throws
<em>"The Scheduler cannot be restarted after Shutdown() has been called."</em>;
<a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler"><code>ISchedulerRuntime.Restart</code></a> would build a whole new
scheduler.</li>
<li><strong><code>Standby</code> after shutdown throws</strong> <code>SchedulerException("The Scheduler has been Shutdown.")</code>. Losing the
lease while the host stops is normal, so check <code>Status</code> first.</li>
</ul>
<p><code>SchedulerStatus</code> (<code>Created</code>, <code>Running</code>, <code>Standby</code>, <code>ShuttingDown</code>, <code>Shutdown</code>) replaces 3.x's
<code>IsStarted</code> / <code>InStandbyMode</code> / <code>IsShutdown</code>. A never-started scheduler stands down to <code>Created</code>.</p>
<h3 id="what-standby-does-and-what-it-does-not">What standby does, and what it does not</h3>
<p>Standby pauses the scheduling loop and tells the store. It does <strong>not</strong>:</p>
<ul>
<li><strong>stop running jobs.</strong> A job that must stop watches <code>IJobExecutionContext.CancellationToken</code>.</li>
<li><strong>release already acquired triggers.</strong> A node that just stood down can still fire up to <code>MaxBatchSize</code>
triggers, up to <code>IdleWaitTime</code> later. Only shutdown releases an acquired batch.</li>
<li><strong>stop the misfire handler.</strong> It starts on the first start, stops only on shutdown, and keeps scanning
every <code>MisfireHandlerFrequency</code> (default <code>MisfireThreshold</code>, one minute for the ADO store), writing
trigger state.</li>
</ul>
<p><strong>Standby means "not acquiring", not "not touching the database".</strong> A never-elected process is inert (no
misfire handler until the first <code>Start()</code>); one that led and stood down is not.</p>
<p>The health check reports <em>degraded</em>, not <em>unhealthy</em>, in <code>Created</code> with <code>AutoStart = false</code> and in
<code>Standby</code>, so a non-leader replica stays in rotation. See
<a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">Health checks</a>.</p>
<p>A process that never stands for election, such as an admin API, is no replica; see
<a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">A process that only writes the schedule</a>.</p>
<h2 id="a-process-that-only-writes-the-schedule">A process that only writes the schedule</h2>
<p>A process that is never elected (an admin API, a migration tool) shares the nodes' store and scheduler name,
runs nothing, and is a cluster observer:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // The nodes' scheduler name, so this process reads and edits their schedule.
    q.ConfigureScheduler(options =&gt; options.InstanceName = "orders");

    // No threads: nothing runs here.
    q.UseThreadPool&lt;ZeroSizeThreadPool&gt;();

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);

        // Start() is refused before the store's start-up touches the nodes' rows, and
        // QueryClusterNodes() lists the nodes that check in, never this process.
        store.UseClusterObserver();
    });
});

// No AddQuartzHostedService(), or one with AutoStart = false: a start is refused.</code></pre>
<table>
<thead>
<tr>
<th>Call</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseThreadPool&lt;ZeroSizeThreadPool&gt;()</code></td>
<td>Creates no threads. The pool type is public for this</td>
</tr>
<tr>
<td><code>UseClusterObserver()</code></td>
<td>Refuses <code>Start()</code>, keeps this process out of <code>QueryClusterNodes()</code>, and locks with the database. Added in 4.9.2</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>ZeroSizeThreadPool</code> alone does not stop a start.</strong> <code>Start()</code> runs the store's start-up before it asks
the pool for anything. A store that is not clustered, as under an external election, puts the nodes'
<code>ACQUIRED</code> and <code>BLOCKED</code> triggers back to <code>WAITING</code> and deletes the scheduler name's fired-trigger rows,
so a firing in progress can run twice. A clustered store checks in as a node instead, and recovers at its
first check-in. Only then does the scheduling loop fail, at its first call to the pool.</li>
<li><strong><code>UseClusterObserver()</code> refuses <code>Start()</code></strong> with a <code>SchedulerException</code> before any of that, and the
scheduler stays <code>Created</code>, whoever calls it: the application, the HTTP API's start route, a hosted
service. So register no hosted service, or one with <code>AutoStart = false</code>.</li>
<li><strong><code>QueryClusterNodes()</code> lists the nodes that check in, never this process</strong>, and none as
<code>IsCurrentNode</code>. Without the switch, the asking process is listed first, checked in or not. A node that is
not clustered writes no check-in, so under an external election the list is empty.</li>
<li><strong><code>Interrupt(…)</code> and <code>InterruptFireInstance(…)</code> record a request</strong> on a running firing, for its node to
act on at its next check-in, when that node's check-in is live and stamped 4.6 or later. Under an external
election the leader writes no check-in, so they throw a <code>SchedulerException</code> naming the node, where without
the switch they answer <code>false</code>. Interrupt through the leader itself: its HTTP API or its agent.</li>
<li><strong>It reads and writes by stored type name</strong>: edits, pauses, reschedules, triggers and deletes. It need not
reference your job assemblies.</li>
<li><strong>It locks with the database</strong>, clustered or not (4.11). Beside clustered nodes its writes are serialized
with theirs; beside a leader that is not clustered, which locks in process, nothing serializes them. Over
SQL Server's memory-optimized tables, register the nodes' handler,
<code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code>: the one the store builds fails its first
lock there.</li>
<li><strong>With <code>UseExecutionHistory()</code>, it shows the history the nodes keep.</strong> It never writes or sweeps the history, so
it applies only the retention it states, from 4.11; its unstated 24 hours hides nothing. Its history store
refuses <code>AddExecution</code> and <code>AddMisfire</code> with <code>NotSupportedException</code>. See
<a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">A process that only reads</a>.</li>
<li><strong>It stores job data as the nodes do.</strong> Set <code>StoreJobDataAsStrings</code> (flat key
<code>quartz.jobStore.useProperties</code>) alike in both. Written with it off and read with it on, a number or a
boolean reaches the job as a string, with event <a href="#/quartz-4.x/log-events"><code>3065</code></a> once, and an object, or an array
that holds one or another array, stores the trigger <code>ERROR</code>. Written with it on and read with it off, the job gets strings where it expects
numbers. See <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">Storing job data as strings</a>.</li>
<li><strong>A scheduler name with nothing under it is logged.</strong> When the database holds no check-in row, trigger or
job under the observer's name, and holds other names, event <code>3531</code> names them as the scheduler is built.</li>
<li>The flat key is <code>quartz.jobStore.clusterObserver</code>; in <code>appsettings.json</code>, <code>Quartz:JobStore:ClusterObserver</code>.</li>
</ul>
<p>To read what the nodes ran, add <code>store.UseExecutionHistory()</code> and ask the scheduler for its history (4.11). A process
built with <code>QuartzSchedulerBuilder</code> has no container to resolve it from:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder.Create(q =&gt;
{
    q.ConfigureScheduler(options =&gt; options.InstanceName = "orders");
    q.UseThreadPool&lt;ZeroSizeThreadPool&gt;();

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseClusterObserver();

        // The history the nodes write, in the database they share.
        store.UseExecutionHistory();
    });
}).Build();

IScheduler admin = await factory.GetScheduler(cancellationToken);
IExecutionHistoryStore history = (await admin.GetExecutionHistoryStore(cancellationToken))!;

PagedResult&lt;JobRunStatus&gt; failing = await history.QueryJobRunStatuses(
    new JobRunStatusQuery { SchedulerName = admin.SchedulerName, Failing = true },
    cancellationToken);</code></pre>
<p>As a cluster observer it only reads that history, as the list above says: it shows the rows the nodes keep, and its
store refuses writes, so this process never sweeps them. See
<a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">A process that only reads</a>, and for what the store answers,
<a href="#/quartz-4.x/how-tos/job-outcomes#reach-the-history">Reach the history</a>.</p>
<p>The dashboard's <a href="#/quartz-4.x/packages/dashboard#store-attached-targets"><code>AttachStore</code></a> builds one of these per
scheduler it discovers in a database.</p>
<h2 id="what-the-loop-costs-while-it-waits">What the loop costs while it waits</h2>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Default</th>
<th>What it decides</th>
</tr>
</thead>
<tbody><tr>
<td><code>QuartzSchedulerOptions.IdleWaitTime</code></td>
<td>30 seconds</td>
<td>how long the loop waits before asking the store again when it found nothing; at least one second</td>
</tr>
<tr>
<td><code>QuartzSchedulerOptions.MaxBatchSize</code></td>
<td><code>0</code>: the pool, on this store</td>
<td>the most triggers acquired per round; must not exceed <code>ThreadPoolOptions.MaxConcurrency</code></td>
</tr>
<tr>
<td><code>QuartzSchedulerOptions.BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>TimeSpan.Zero</code></td>
<td>how early a trigger may fire to join a batch already forming</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>IdleWaitTime</code> is not latency for work scheduled in this process</strong>: every scheduling call signals the
loop. It bounds pickup of triggers written by <strong>another process</strong> (an API node, a migration, a
hand-written row); nothing signals the loop from outside.</li>
<li>The wait is randomized within <code>[0.8 × IdleWaitTime, IdleWaitTime)</code>, so nodes do not poll in step.</li>
<li>A round acquires triggers due within the next <code>IdleWaitTime</code>, so a trigger due during the sleep is late,
not lost.</li>
<li>A batch takes every trigger already due, up to <code>MaxBatchSize</code>. The fire-ahead window adds triggers due
within it of the first, and fires them early by up to that much.</li>
</ul>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        // How long a trigger written by another process may sit before this one looks again.
        options.IdleWaitTime = TimeSpan.FromSeconds(5);

        // A store that is not clustered already batches every trigger already due, up to the
        // pool; this caps it lower. The window adds triggers due up to two seconds after the
        // first, and fires them up to two seconds early.
        options.MaxBatchSize = 5;
        options.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.FromSeconds(2);
    });

    // MaxBatchSize may not exceed this: triggers acquired beyond the number of threads there
    // are to run them on are held by this node, unfireable by any other, until the pool drains.
    q.UseDefaultThreadPool(maxConcurrency: 10);
});</code></pre>
<p>Costs: a round takes the <code>TRIGGER_ACCESS</code> lock only when something in it needs it — a serial job, a
<code>Skip</code>, <code>BufferOne</code> or <code>CancelPrevious</code> trigger — and on this store that lock is in process. A wide window
fires triggers early and holds an acquired batch longer, and here nothing recovers a batch held by a dead
process until that scheduler starts again.</p>
<h2 id="when-the-leader-moves">When the leader moves</h2>
<p>A new leader on a non-clustered ADO.NET store runs this recovery pass under the trigger-access lock:</p>
<ol>
<li><strong><code>ACQUIRED</code> and <code>BLOCKED</code> triggers of this scheduler go back to <code>WAITING</code></strong>, and <code>PAUSED_BLOCKED</code> to
<code>PAUSED</code>. Scoped by scheduler name, so it frees what the previous leader left.</li>
<li><strong>Every misfire is resolved, with no batch limit.</strong> <code>MaxMisfiresToHandleAtATime</code> (20 by default) bounds
only the background handler.</li>
<li><strong>Jobs marked for recovery are re-scheduled</strong> from fired-trigger rows with <code>REQUESTS_RECOVERY</code>: each
becomes a <code>recover_&lt;instanceId&gt;_&lt;n&gt;</code> trigger in <code>SchedulerConstants.DefaultRecoveryGroup</code>, starting at
the firing's scheduled time with <code>IgnoreMisfires</code>, carrying the original job data plus the four
<code>QRTZ_FAILED_JOB_ORIG_*</code> entries. The job sees <code>IJobExecutionContext.Recovering</code>.</li>
<li><strong>Lingering <code>COMPLETE</code> triggers are deleted, then every fired-trigger row of this scheduler</strong>, with no
instance filter.</li>
</ol>
<h3 id="the-instance-id-decides-whether-recovery-survives-a-leader-move">The instance id decides whether recovery survives a leader move</h3>
<p>Step 3 selects rows whose <code>INSTANCE_NAME</code> is <em>this store's</em> instance id; step 4 deletes all rows. A new
leader with a <strong>different</strong> id recovers nothing and deletes the rows: <code>RequestsRecovery</code> jobs are silently
not re-run (scheduling still resumes).</p>
<table>
<thead>
<tr>
<th>Instance id setting</th>
<th>Non-clustered store uses</th>
<th>Recovery across a leader move</th>
</tr>
</thead>
<tbody><tr>
<td>default</td>
<td><code>"NON_CLUSTERED"</code>, the same in every process</td>
<td>works</td>
</tr>
<tr>
<td>generated: <code>GenerateInstanceId</code>, flat <code>quartz.scheduler.instanceId = AUTO</code>, or any <code>UseInstanceIdGenerator(...)</code></td>
<td>ignored; still <code>"NON_CLUSTERED"</code></td>
<td>works</td>
</tr>
<tr>
<td>a literal <code>InstanceId</code> per process (pod name, host name)</td>
<td>honoured</td>
<td><strong>lost</strong> — do not do this here</td>
</tr>
</tbody></table>
<p>Clusters need a distinct id per node (<a href="#/quartz-4.x/operations#naming-a-node-in-a-container">Naming a node in a container</a>);
here the id names <em>the leader</em>, of which there is one.</p>
<p>Jobs must ask for recovery:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ReportingJob&gt;(j =&gt; j
        .WithIdentity("nightly-close", "reporting")
        .RequestRecovery()
        .StoreDurably());
});</code></pre>
<blockquote>
<p><strong>TIP</strong>  Recovery is a re-run, not a resume
A recovered firing starts the job from the beginning, so it must be safe to re-run.</p>
</blockquote>
<h2 id="two-leaders-at-once">Two leaders at once</h2>
<p>Every election has windows without mutual exclusion: a lease expiring while its holder is paused by
garbage collection or a frozen container, clock drift, a healed partition. Election libraries document
this (Kubernetes'
<a href="https://pkg.go.dev/k8s.io/client-go/tools/leaderelection"><code>client-go/tools/leaderelection</code></a>, Apache
Curator's <a href="https://curator.apache.org/docs/tech-note-10">Tech Note 10</a>). A fencing token (etcd's revision,
Consul's <code>LockIndex</code>) does not help: it only fences a resource that validates it
(<a href="https://etcd.io/docs/v3.6/learning/why/">etcd</a>), and <code>QRTZ_*</code> has no epoch column. The in-process
<code>TRIGGER_ACCESS</code> lock does not exclude a second scheduler.</p>
<p>If a second process starts while the first still leads:</p>
<ul>
<li>its recovery resets the incumbent's <code>ACQUIRED</code> triggers to <code>WAITING</code>, so both can fire them;</li>
<li>sharing <code>"NON_CLUSTERED"</code>, its step 3 schedules recovery for the incumbent's <em>in-flight</em> jobs;</li>
<li>its step 4 deletes the incumbent's fired-trigger rows, hiding them from <code>QueryFireInstances</code>;</li>
<li><code>[DisallowConcurrentExecution]</code> holds within a scheduler, not between two.</li>
</ul>
<p>Definitions are not corrupted, but jobs double-fire and state is mis-reported. So:</p>
<ul>
<li><strong>Write jobs to tolerate running twice.</strong> This topology requires it.</li>
<li><strong>Let the departing leader finish.</strong> Standby keeps jobs running and the acquired batch, so set
<code>WaitForJobsToComplete</code>, <code>HostOptions.ShutdownTimeout</code>, and a <code>terminationGracePeriodSeconds</code> longer than
the longest job; see <a href="#/quartz-4.x/packages/hosted-services-integration#shutdown-has-a-budget">Shutdown has a budget</a>.
Consul's <a href="https://developer.hashicorp.com/consul/docs/automate/session"><code>LockDelay</code></a> (fifteen seconds by
default) delays re-acquisition for the same reason, without guaranteeing it.</li>
<li><strong>Prefer an election in the same database.</strong> A <code>pg_advisory_lock</code> or <code>sp_getapplock</code> on the connection
that writes <code>QRTZ_*</code> fails with the tables. But PostgreSQL grants advisory locks per server, including on
a hot standby, so after a failover old and new primaries can both hold one
(<a href="https://www.postgresql.org/docs/current/hot-standby.html">Hot Standby</a>).</li>
<li><strong>Adding safeguards means rebuilding clustering.</strong> <code>UseDbLocks</code> without a cluster manager serializes store
operations but both processes still fire. <code>UseClustering()</code> is the smaller, supported change.</li>
</ul>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Advanced Enterprise Features</a> — clustering, which this page
is the alternative to</li>
<li><a href="#/quartz-4.x/operations">Operating a Cluster</a> — check-in, failover and what the tables are telling you, for
when you change your mind</li>
<li><a href="#/quartz-4.x/packages/hosted-services-integration">Hosted Services Integration</a> — <code>AutoStart</code>, the health
check and the shutdown budget</li>
<li><a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">Embedding Quartz in a Library</a> — the other half of this, for a package
that must fit into an application it does not own</li>
<li><a href="#/quartz-4.x/packages/dashboard#store-attached-targets">Dashboard — Store-attached targets</a> — the never-started
scheduler over a shared store, with discovery and a UI over it</li>
<li><a href="#/quartz-4.x/how-tos/wolverine#letting-wolverine-start-the-scheduler">Quartz.NET with Wolverine</a> — one concrete election: a bus's
leader-pinned agent pressing start on the scheduler</li>
<li><a href="#/quartz-4.x/configuration/reference#persistent-job-store">Configuration Reference</a> — every setting named here,
with its default</li>
<li><a href="https://github.com/madelson/DistributedLock/blob/master/docs/Other%20topics.md">DistributedLock — Other topics</a>
— the renewal-timeout risk, and why a lock on the protected database's connection holds</li>
</ul>
`
})
