// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/best-practices", {
  ko: `<p>이 관행은 Quartz 3.x와 4.x에 적용합니다; 2개의 다른 곳에, 원본은 이렇게 말합니다. C# 표본은 4.x이고, 원본은 3.x를 다른 곳에 붙들습니다.</p>
<h2 id="designing-a-job">일을 디자인</h2>
<h3 id="assume-the-job-will-run-more-than-once">작업이 한 번 이상 실행되도록</h3>
<p>기본적으로 한 번에 실행됩니다. 노드가 중간-execution을 죽일 경우, 그 방화관절은 정리되어 발생하며, 그 결과가 잃어버린 경우, 트리거는 다음 일정한 시간에 계속됩니다. 복구를 요청하면 적어도 한 번에이 변경됩니다. <a href="#/best-practices#what-requestsrecovery-re-runs-and-when">↗ RequestsRecovery 재 실행, 그리고 언제</a></p>
<p>작업은 또한이 경우 두 번 실행할 수 있습니다.</p>
<ul>
<li><strong>잘못된 노드가 죽은 것을 선언합니다.</strong> 그 동료들은 인수된 트리거를 방출하고 복구 요청 실행을 재개합니다. 클러스터에서 시계를 참조하십시오. <a href="#/best-practices#clocks-in-a-cluster">↗ 클러스터의 시계</a></li>
<li><strong>Misfire catch-up.</strong> 트리거는 풀로 빠른 것처럼 모든 놓은 발생을 무시합니다. 불교를 선택 참조하십시오. <a href="#/best-practices#choosing-a-misfire-instruction-by-its-consequence">↗ 그 결과에 의한 불교수 선택</a></li>
<li>재파이어. <code>JobExecutionException.RefireImmediately</code>는 동일한 노동자에 동일한 실행를 재 실행합니다.</li>
<li>두 개의 스케줄러는 클러스터가 아닙니다. 연습에서 가장 일반적인 원인. 클러스터당 하나의 이름을 참조, 노드당 하나의 ID. <a href="#/best-practices#one-name-per-cluster-one-id-per-node">↗ 클러스터 당 하나의 이름 노드 당 하나의 ID</a></li>
</ul>
<p>Sidekiq, Hangfire 및 Kubernetes <code>CronJob</code>은 정확히 온스가 어느 것을 약속하지 않고, 세 가지는 idempotent 작업에 대해 묻습니다. 두 번째 실행이 해가 없다 그래야 설계 작업 :</p>
<ul>
<li>절대 국가를 준수하고 그것을 업스템 (롤 업, 캐시 새로 고침, 재생 된 보고서)는 더 이상 필요하지 않습니다.</li>
<li>외부 측 효력에 일은 idempotency 열쇠를 필요로 합니다.</li>
</ul>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    // Key the occurrence, not the firing: a recovered execution has a new trigger and a new
    // fire instance id.
    string period = context.MergedJobDataMap.GetString("period")!;
    string idempotencyKey = $"{context.JobDetail.Key}:{period}";

    // Record the key and do the work in one transaction, with a unique index on the key.
    await ledger.ChargeOnce(idempotencyKey, period, cancellationToken);
}</code></pre>
<p>키의 규칙 :</p>
<ul>
<li>발생에서, <code>FireInstanceId</code> 또는 트리거에서하지. 복구된 실행은 새로운 실행 인스턴스 ID와 <code>RECOVERING_JOBS</code> 그룹에서 새로운 트리거에서 실행되므로, 실행이 반복되지 않을 것입니다. <code>FireInstanceId</code>을 사용하여 한 실행을 중단 (<code>IScheduler.InterruptFireInstance</code>), 복제하지 않습니다.</li>
<li>키와 하나의 트랜잭션의 효과를 키에 쓰기, 키에 고유 한 인덱스. 쓰기에 의해 다음 읽기 두 실행 사이의 레이스를 나타.</li>
<li>작업이 재생 될 수만큼 키 유지. 복구 실행은 원래 후 분 도착 할 수 있습니다; 수동 리 트리거는 몇 개월 후 도착 할 수 있습니다.</li>
</ul>
<p>Quartz 3.x에서 서명은 <code>Task Execute(IJobExecutionContext context)</code>입니다. 나머지는 동일합니다.</p>
<h3 id="what-requestsrecovery-re-runs-and-when"><code>RequestsRecovery</code> 재 실행, 그리고 언제</h3>
<p><code>RequestRecovery</code>은 기본적으로 꺼집니다. 지속 가능한 저장소가 필요합니다. <code>RAMJobStore</code>는 프로세스를 가진 상태를 잃습니다.</p>
<pre data-lang="csharp"><code>q.AddJob&lt;ChargeInvoicesJob&gt;(j =&gt; j
    .WithIdentity("charge-invoices")
    .RequestRecovery());</code></pre>
<p>복구는 지속점이 시작된 스케줄러가 실행될 때, 클러스터의 클러스터 관리자가 피어를 체크 아웃 중지할 때 실행됩니다. 각 방화관절에 대한 실패한 인스턴스가 뒤에 남아있는 것을:</p>
<ul>
<li>작업 요청 복구가되면, 행은 <code>RECOVERING_JOBS</code> 그룹에 새로운 트리거가됩니다. 스케줄러가 실행될 수 있으므로 원래 트리거의 작업 데이터를 운반합니다.</li>
<li>그렇지 않으면 행이 삭제되고 발생이 손실됩니다.</li>
</ul>
<p>복구 재 실행은 결코 완료하지 않는 실행:</p>
<ul>
<li>과정은 사망하거나 기계가 멀리 갔다;</li>
<li>작업이 여전히 종료가 대기 중지 될 때 실행되었거나 대기하지 않았다 ( 4.x, 이벤트 1006 또는 1020). 그 늦은 완료는 저장소이 종료되면 거절됩니다. 그래서 행은 유지됩니다. 4.3에서 4.7까지, 동시 실행을 완료하고 행을 잃을 수있는 작업 (#4260).</li>
</ul>
<p>그것은 재가 아닙니다 : threw가 그 회계를 완료 한 작업.</p>
<p>인수 된 트리거는 결코 불이 회복되지 않습니다. 불 트리거 행은 작업 이름과 <code>REQUESTS_RECOVERY</code> 거짓을 인수하여 삽입되며 트리거 불이 있을 때 <code>EXECUTING</code>에 업데이트됩니다. 클러스터 복구는 <code>WAITING</code>로 돌아 가기 같은 예약을 해제하므로 자체 트리거는 정규 방식으로 다시 불립니다.</p>
<p>복구 된 실행은 다음과 같이 말할 수 있습니다:</p>
<pre data-lang="csharp"><code>if (context.Recovering)
{
    TriggerKey original = context.RecoveringTriggerKey!;
    string firstFiredAt = context.MergedJobDataMap.GetString(
        SchedulerConstants.FailedJobOriginalTriggerFireTime)!;

    logger.LogWarning(
        "Recovering work that {Trigger} started at {FirstFiredAt} on a node that did not finish it.",
        original, firstFiredAt);
}</code></pre>
<p><code>SchedulerConstants.FailedJobOriginalTriggerName</code>과 <code>…OriginalTriggerGroup</code>는 동일한지도에 있습니다.</p>
<p>두 버전에서 <code>[DisallowConcurrentExecution]</code> 작업의 복구는 첫 번째 탐지에 방어되며, 대략 두 개의 체크 인 간격과 체크 인 misfire 임계값을 위해 한 체크 인을 놓은 노드가 여전히 작업을 실행 할 수 있기 때문에.</p>
<p>턴링 복구는 결코 ran을하지 않는 작업에 두 번 ran을 선호하는. 보고 및 재조합은 보통 그것을 원합니다. 5 분마다 뭔가를 새로 고침하는 일은 일반적으로하지 않습니다. 다음 실행가 곧.</p>
<h3 id="what-happens-when-a-job-throws">작업이 던질 때 무슨 일이 일어나는지</h3>
<p><code>Execute</code>을 탈출하는 예외는 <code>JobExecutionException</code>에 감싸고 일반적으로 실행를 완료하는 트리거에 넣었다. 작업은 재 실행되지 않으며 일정은 변경되지 않습니다. Java Quartz의 모범 사례 페이지가 모두 말한다.</p>
<p><code>RefireImmediately</code>는 동일한 노동자에 동일한 실행를, 한 번에, 그리고 증가 <code>IJobExecutionContext.RefireCount</code> 재 실행합니다. 그것은 backoff가 없습니다, 그래서 비행되지 않은 재파이드는 단단한 실패 반복입니다. 그것을 경계:</p>
<pre data-lang="csharp"><code>try
{
    await gateway.Publish(context.JobDetail.Key, cancellationToken);
}
catch (HttpRequestException ex) when (context.RefireCount &lt; 3)
{
    // A refire runs this firing again immediately, on the same worker, with no delay of its own.
    throw new JobExecutionException(ex) { RefireImmediately = true };
}</code></pre>
<p>Quartz 3.x에서 flag는 생성자 인수입니다. <code>throw new JobExecutionException(ex, refireImmediately: true)</code>.</p>
<p>동일한 예외에는 2 개의 더 많은 플래그가 있습니다.</p>
<ul>
<li><code>UnscheduleFiringTrigger</code>는 실행을 떼어냅니다.</li>
<li><code>UnscheduleAllTriggers</code>은 작업에 대한 모든 트리거를 제거합니다.</li>
</ul>
<p><code>RefireImmediately</code> 모두 승리.</p>
<p>취소 토큰이 실패하지 않기 때문에 종료되는 작업 : 스케줄러는 정보 수준에서 로그를 기록하고 발포를 완료합니다.</p>
<h3 id="give-the-trigger-a-retry-policy">트리거를 재량 정책에</h3>
<p>Quartz 4.x는 트리거에 재량 정책을 넣는다. 3.x는 아무도 없다.</p>
<p>4.x에서는 트리거에 <code>RetryPolicy</code>를 지정할 수 있습니다. <code>Fixed</code>, <code>Exponential</code>, <code>Explicit</code> 중 하나로 정책을 만들면 작업이 예외를 던졌을 때 지정한 간격으로 재실행됩니다. 추가 설정은 필요 없습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob&lt;PublishReportJob&gt;(j =&gt; j.WithIdentity("report", "nightly"));
    q.AddTrigger&lt;PublishReportJob&gt;(t =&gt; t
        .ForJob("report", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // 30s, 1m, 2m, 4m, 8m — never longer than ten minutes, and never past the trigger's
        // own next occurrence.
        .WithRetryPolicy(RetryPolicy.Exponential(
            maxAttempts: 5,
            initialDelay: TimeSpan.FromSeconds(30),
            factor: 2,
            maxDelay: TimeSpan.FromMinutes(10))));
});</code></pre>
<p>재량은 나중에 동일한 발생의 새로운 실행입니다:</p>
<ul>
<li>작업 저장소에 기록되어 다시 시작을 살아, 클러스터의 모든 노드가 그것을 볼 수 있습니다.</li>
<li><code>IJobExecutionContext.RetryAttempt</code>는 그것을 조사합니다.</li>
<li><code>ScheduledFireTimeUtc</code>은 여전히 예정된 발생을보고, 재참가 ran의 시간.</li>
</ul>
<p>재스트는 지연으로 <code>RefireImmediately</code>이 아닙니다. 재파이드는 프로세스에서 실행되며, 아무런 동작을 유지하고, 두 개의 카운터가 독립적으로 이동합니다.</p>
<p>3 규칙은 정책이 아무것도 할 것인지 결정합니다.</p>
<ul>
<li>땅에 착륙하거나 두 번째 안에 트리거의 다음 발생은 떨어졌다. 그 동안의 기대는 아무것도하지 않습니다.</li>
<li>시도를 실행하는 것은 오류가 아닙니다. 트리거는 <code>TriggerState.Error</code>에 대한 일정에 반환합니다.</li>
<li>재기에는 아무것도 사용하지 않습니다 : <code>SimpleTrigger</code> 반복 수 없음, 재발 <code>COUNT</code> 없음, <code>TimesTriggered</code> 없음.</li>
</ul>
<p>재난된 작업을 참조하십시오. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></p>
<p><a href="#/quartz-3.x/how-tos/rescheduling-jobs">3.x</a>에는 즉각적인 재화가 있으며 다음의 예정된 발생이 있습니다. 나중에 재해하려면 <code>Task.Delay</code>이 작업 중이며 전체 대기를위한 근로자를 보유하고 있습니다. 한 번에 한 번 트리거를 저장하고 몇 분 전에 반환, 또는 다음 발생을 시키려면 작업을 선택, 작업이 입력에 의해 정의되는 경우. 재조합 작업은 모두 (3.x)를 보여줍니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#retrying-inside-the-job">↗ 작업 내에서 재시동</a></p>
<h3 id="keep-job-data-small-string-safe-and-free-of-secrets">작업 데이터를 작은, string-safe 및 비밀의 무료 유지</h3>
<p>작업 데이터에 식별자를 넣고 작업이 실행될 때 이름을 불러올 수 있습니다. 작업 데이터는 트리거로 오래 살고 있으므로 저장 된 객체가 stale입니다. 큰 값은 저장소를 bloat; 코드 변경으로 직렬화 된 유형의 브레이크. Java Quartz, Hangfire 및 Sidekiq는 동일한 규칙을 제공합니다.</p>
<ul>
<li>자격 증명, 토큰 또는 연결 문자열이 없습니다. 작업 데이터는 대쉬보드와 HTTP API에서 모든 백업에 나타납니다. 컨테이너에서 비밀을 가져옵니다.</li>
<li><strong>String-only storage는 versioning 문제를 제거합니다.</strong> 4.x에서 (<code>StoreJobDataAsStrings</code>, 둘 다에 편평한 열쇠 <code>quartz.jobStore.useProperties</code>)에 그것으로, 각 가치는 끈이어야 합니다. 프로젝트의 시작에 턴, 중간에.</li>
<li><code>IJobExecutionContext.MergedJobDataMap</code> 읽기 : 트리거의 갖는 작업의지도가 떨어졌다. 이 여러 트리거 드라이브는 다른 입력으로 하나의 작업을 수행 할 수 있습니다. 4.x에서 스케줄러 컨텍스트는 합병의 일부가 아닙니다. <code>context.Scheduler.Context</code>의 스케줄러 전체 값을 읽으십시오.</li>
<li>작업의 열쇠를 한 번에 구하십시오. 작업 종류를 <code>public static readonly JobKey</code>에게 주고 어디에나 사용하십시오. 이 (<a href="#/quartz-3.x/how-tos/job-template">3.x</a>)를 하는 일 템플렛. <a href="#/quartz-4.x/how-tos/job-template">↗ 작업 템플릿</a></li>
</ul>
<p><a href="#/quartz-4.x/tutorial/job-data-map">Job Data Map (4.x)</a> 및 기타 작업에 대해 자세히 알아보기 (3.x). <a href="#/quartz-3.x/tutorial/more-about-jobs">↗ 작업 자세히 보기</a></p>
<h2 id="deciding-what-may-run-at-the-same-time">같은 시간에 실행할 수 있는 것을 결정합니다</h2>
<table>
<thead>
<tr>
<th>제한 사항</th>
<th>용도</th>
</tr>
</thead>
<tbody><tr>
<td>한 일 키의 Overlapping 실행</td>
<td><a href="#/best-practices#disallowconcurrentexecution-bounds-one-job-key"><code>[DisallowConcurrentExecution]</code></a></td>
</tr>
<tr>
<td>한 번에 작업의 범주의 몇 가지가 실행됩니다.</td>
<td><a href="#/best-practices#execution-groups-bound-a-category-of-work">실행 그룹</a></td>
</tr>
</tbody></table>
<p>두 번에 적용; 트리거는 모두 인수되어야한다. 네이터는 큐입니다 : Held-back 작업 misfires를 참조하십시오. <a href="#/best-practices#held-back-work-misfires-it-does-not-queue">↗ Held-back 작업 misfires; 그것은 큐가 아닙니다</a></p>
<h3 id="disallowconcurrentexecution-bounds-one-job-key"><code>DisallowConcurrentExecution</code>을 하나의 작업 키에 바인딩합니다</h3>
<p>속성은 동일한 작업 세부 overlapping의 두 실행을 중지합니다. 그것은 클래스 당 아닙니다 : 다른 키와 동일한 클래스의 두 가지 작업은 동시 실행; 세 개의 트리거와 하나의 작업은하지 않습니다.</p>
<pre data-lang="csharp"><code>[DisallowConcurrentExecution]
public sealed class RebuildSearchIndexJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // One execution of this job key at a time — across the whole cluster, with a persistent store.
        return default;
    }
}</code></pre>
<p>클러스터를 가로지르는 persistent 저장소를 통해 Trigger 취득은 이미 <code>QRTZ_FIRED_TRIGGERS</code>의 라이브 행을 가지고 있으며, 실행 전체 <code>TRIGGER_ACCESS</code> 잠금에서 실행 경로가 다시 실행되어 실행를 뽑기 전에 확인합니다. 작업의 다른 트리거는 <code>BLOCKED</code>의 의미입니다. 체크와 발포는 하나의 데이터베이스 잠금에서 함께 커밋, 클라이언트 측 임대.</p>
<p>보증은 소화기 테이블만큼 좋습니다. 잘못된 노드는 죽은 행이 삭제되었지만 작업이 여전히 실행되는 동안. 첫 번째 탐지에 대한 경우 복구 디스펜서, 그러나 창은 남아; <a href="#/best-practices#clocks-in-a-cluster">클러스터의 시계</a>를 참조하십시오. 정상적인 경우를 순서대로 유지하고, 비정상적인 케이스를 정확한 유지하기 위해 idempotence를 사용하십시오.</p>
<p><code>[PersistJobDataAfterExecution]</code> 작업은 <code>[DisallowConcurrentExecution]</code>를 수행해야 합니다. 그렇지 않으면 두 동시 실행은 작업 데이터가 저장됩니다.</p>
<h3 id="execution-groups-bound-a-category-of-work">Execution 그룹이 작업의 범주를 경계합니다</h3>
<p>실행 그룹은 트리거에 태그입니다. 실행 제한은 그 그룹이 한 번에 실행하는 몇 개의 트리거를 어떻게 캡. "reindexing은 대부분의 두 명의 근로자에서 사용할 수 있습니다": 속성은 많은 작업 키이기 때문에 표현할 수 없으며 작은 스레드 풀은 다른 모든 것을 엄밀하게 할 것입니다.</p>
<pre data-lang="csharp"><code>q.AddTrigger&lt;ReindexTenantJob&gt;(t =&gt; t
    .WithIdentity("reindex-acme")
    .WithExecutionGroup("reindex")
    .WithCronSchedule("0 0 3 * * ?"));

q.UseExecutionLimits(limits =&gt;
{
    limits.ForGroup("reindex", maxConcurrent: 2);
    limits.ForOtherGroups(maxConcurrent: 8);
});</code></pre>
<p>한계는 기본적으로 노드당입니다: <code>2</code>로 구성된 3개의 노드는 6개의 노드를 실행할 수 있습니다. 그것은 하드웨어 용량, 할당량이 아닙니다. 할당량의 경우 Quartz 4.x는 <code>ExecutionLimitScope.Cluster</code>를 추가하여, 실행체 테이블에서 계산; 3.x는 단 하나 양극 모양을 가지고 있습니다.</p>
<p>클러스터의 한계 보증 및 비용은 <a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups (4.x)</a> 및 <a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups (3.x)</a>에 있습니다.</p>
<h3 id="held-back-work-misfires-it-does-not-queue">Held-back 작업 misfires; 그것은 큐가 아닙니다</h3>
<p>인수를 얻은 트리거는, 그것의 일 실행 또는 그것의 그룹은 그것의 한계에, 그것의 본래 다음 불 시간을 지킵니다. 불 임계값을 지나서 다시 열면 불이 켜져 있고 트리거의 불이행이 건너서 그 후반을 달리거나 그 뒤에 한쪽을 따라 실행할 것인지 결정합니다.</p>
<p><code>[DisallowConcurrentExecution]</code> 작업이 한 번에 발생합니다. 실행 스레드행 완료되면 저장은 같은 트랜잭션에서 각 불행한 트리거의 불행한 정책을 적용합니다.</p>
<p>그래서 concurrency limit과 misfire 명령을 함께 선택하십시오 :</p>
<ul>
<li>Occurrences는 떨어뜨리지 않아야합니다.</li>
<li>신선한 경우만 Occurrences: 건너뛰는 지시를 사용합니다.</li>
</ul>
<h2 id="choosing-a-misfire-instruction-by-its-consequence">그 결과에 의한 불교수 선택</h2>
<p>불은 예정된 시간의 불 임계 내에서 실행되지 않은 실행입니다. 원인: 스케줄러가 내려졌고, 스레드 풀이 가득 되었거나 트리거가 다시 개최되었습니다. 기계학은 <a href="#/troubleshooting#misfire-handling">문제 해결</a>에 있습니다.</p>
<table>
<thead>
<tr>
<th>Consequence</th>
<th>Cron, 재발, 달력, 일일 - 인터벌</th>
<th>간단한 설명</th>
</tr>
</thead>
<tbody><tr>
<td>모든 놓친 발생을 실행합니다.</td>
<td><code>IgnoreMisfires</code></td>
<td><code>IgnoreMisfires</code></td>
</tr>
<tr>
<td>이제 한 번 실행을 설명하고, 그 다음 일정을 다시 시작합니다.</td>
<td><code>FireAndProceed</code></td>
<td><code>FireNow</code> 또는 <code>Now…</code> 변형</td>
</tr>
<tr>
<td>왜 그런지, 다음 일정 시간에 이력서</td>
<td><code>DoNothing</code></td>
<td><code>NextWithExistingCount</code> 또는 <code>NextWithRemainingCount</code></td>
</tr>
</tbody></table>
<p><code>IgnoreMisfires</code>는 스레드 풀로 빠르게 잡아줍니다. 5 분 동안 아래로 5 초마다 실행 된 트리거를 연속으로 실행합니다.</p>
<p>각 트리거의 기본값은 <code>SmartPolicy</code>입니다. 그것은 다음과 같이 해결합니다.</p>
<table>
<thead>
<tr>
<th>트리거</th>
<th><code>SmartPolicy</code>이</th>
</tr>
</thead>
<tbody><tr>
<td>Cron, 재발, 달력, 일일 - 인터벌</td>
<td>이제 한 번 실행을 설명하고, 다음 이력서.</td>
</tr>
<tr>
<td>간단한, 원샷</td>
<td>실행을 지금</td>
</tr>
<tr>
<td>간단한 설명, 영원히 반복.</td>
<td>다음 발생을 건너, 나머지 수를 유지</td>
</tr>
<tr>
<td>단순, finite 반복 카운트</td>
<td>실행을 지금 설명하고, 그 수를 유지.</td>
</tr>
</tbody></table>
<p>선택하려면, 파업이 순간에 대해 또는 백 로그에 대해 묻습니다.</p>
<ul>
<li>놓은 밤 합의 02:00 여전히 실행되어야, 늦게 한 번: 기본값은 오른쪽입니다.</li>
<li>6 시간의 시간을 보냈습니다 : <code>DoNothing</code> 보고서가 "지금"라고 설명하면 <code>IgnoreMisfires</code>는 각 보고서가 자신의 시간을 설명합니다.</li>
<li>캐시는 아무것도 놓칠 것을 새로 고침하면 다음 일을해야 합니다.</li>
</ul>
<pre data-lang="csharp"><code>q.AddTrigger&lt;NightlyRollupJob&gt;(t =&gt; t
    .WithIdentity("nightly-rollup")
    .WithCronSchedule("0 0 2 * * ?", x =&gt; x
        .InTimeZone(TimeZones.FindById("Europe/Helsinki"))
        .WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing)));</code></pre>
<p>Quartz 3.x에서 <code>.WithMisfireHandlingInstructionDoNothing()</code>입니다. 4.x는 <code>WithMisfireInstruction</code>로 이름을 바꾸고, per-family enum을 복용합니다.</p>
<p>2개의 함정:</p>
<ul>
<li><code>IgnoreMisfires</code>는 잡아; 그것은 건너뛰지 않습니다. 불완전한 정책이 무시합니다. 트리거는 불분명 취급에서 제외되며, 반감기가 늦어도 불이 켜져 턴에 있는 모든 미사일 발생을 불이 켜집니다.</li>
<li><strong>문턱은 저장소과 다릅니다.</strong> 지속 가능한 저장소은 6 초 늦게에 불이 뿌려진 것과 함께 쫓아냅니다. 5 초에 <code>RAMJobStore</code>. 이 버전의 기본값은 입니다. 불쾌한 행동은 in-memory 저장소에 대하여만 시험해 생산 문턱을 만나지 않았습니다.</li>
</ul>
<h3 id="do-not-start-a-trigger-in-the-past">과거에 트리거를 시작하지 않습니다</h3>
<p>처음 시작 시간이 이미 오해 임계값을 지나서 저장된 트리거는 첫 번째 실행 전에 잘못되었습니다. 그것의 불 명령은 무슨 일이 일어나는지 결정합니다; 기본적으로 그것은 즉시 실행을. 이것은 신체가 예상 할 때 일정의 가장 일반적인 원인입니다.</p>
<p>두 가지 습관이 발생합니다.</p>
<ul>
<li><code>GetTriggerBuilder()</code>의 트리거를 재건하는 것은 몇 달 전에 원래 시작 시간을 유지.</li>
<li>재등록 트리거는 모든 배포에 시작 시간의 "지금 플러스 몇 초"각 프로세스가 달력 대신 시작으로 일정을 ties.</li>
</ul>
<p>지속적 저장소으로, 반복 트리거 고정 시작 시간을 제공하고 누락 된 경우만 추가하십시오.</p>
<pre data-lang="csharp"><code>q.AddTrigger&lt;HourlySyncJob&gt;(t =&gt; t
    .WithIdentity("hourly-sync")
    .StartAt(new DateTimeOffset(2026, 1, 1, 0, 0, 0, TimeSpan.Zero))
    .WithSimpleSchedule(s =&gt; s
        .WithInterval(TimeSpan.FromHours(1))
        .RepeatForever()));</code></pre>
<h2 id="daylight-saving-clock-changes-and-cluster-skew">일광 절약, 시계 변화 및 클러스터 skew</h2>
<h3 id="say-the-schedule-in-the-trigger-type-that-means-it">트리거 유형의 일정을 말하면</h3>
<p>대부분의 일광 절약 놀라움은 트리거 유형의 선택에서 온다.</p>
<table>
<thead>
<tr>
<th>너는 의미한다</th>
<th>트리거</th>
<th>일광 절약 전환을 가로 질러</th>
</tr>
</thead>
<tbody><tr>
<td>모든 N 초, 즉시 분 또는 시간</td>
<td><code>SimpleTrigger</code></td>
<td>비정형을 끄는; 벽시 시간은 이동 (03:00가 04:00)</td>
</tr>
<tr>
<td>이 영역에서 일의이 시간에</td>
<td><code>CronTrigger</code>, <code>RecurrenceTrigger</code></td>
<td><a href="#/best-practices#the-two-daylight-saving-rules">아래의 두 가지 규칙</a></td>
</tr>
<tr>
<td>모든 N 캘린더 일, 달 또는 년</td>
<td><code>CalendarIntervalTrigger</code></td>
<td>전환 델타로 이동하면 <code>PreserveHourOfDayAcrossDaylightSavings</code>이 설정되지 않는 한 (기본값으로 이동)</td>
</tr>
<tr>
<td>매일 창 안쪽에 반복적으로</td>
<td><code>DailyTimeIntervalTrigger</code></td>
<td>벽시 창, 그래서 하루가 더 길거나 더 짧은</td>
</tr>
</tbody></table>
<p>Quartz Cron은 대부분의 클론 방언을 주지 않습니다. <code>0 0 0 ? * MON#2</code>은 3 월의 마지막 주일 인 월과 <code>0 0 0 LW 3 ?</code>의 두 번째 월요일입니다. 그것은 주 수 없습니다.</p>
<ul>
<li>한 달 말부터 계산된 위치는, 마지막보다 다른 (<code>#</code>는 5까지 앞으로,);</li>
<li>오늘 밤</li>
<li>필드를 나눌 수 없습니다. <code>0 0 0 1/3 * ?</code>은 매월 1 일에 재시작하므로 1 월 31은 2 월 1에 따라 다릅니다.</li>
</ul>
<p><code>RecurrenceTrigger</code> 및 RFC 5545 규칙은 <a href="#/quartz-4.x/tutorial/recurrencetrigger">4.x</a> 및 <a href="#/quartz-3.x/tutorial/recurrencetrigger">3.x</a>에서 모든 3을 주지합니다. 여러 개의 cron 트리거 또는 표현 내부의 운동이 필요한 경우 하나 사용.</p>
<table>
<thead>
<tr>
<th>일정</th>
<th>RFC 5545 규칙</th>
</tr>
</thead>
<tbody><tr>
<td>매월 둘째로 마지막 금요일에</td>
<td><code>FREQ=MONTHLY;BYDAY=-2FR</code></td>
</tr>
<tr>
<td>매주 월요일에</td>
<td><code>FREQ=WEEKLY;INTERVAL=2;BYDAY=MO</code></td>
</tr>
<tr>
<td>매월 재설정하지 않는 3 일마다</td>
<td><code>FREQ=DAILY;INTERVAL=3</code></td>
</tr>
</tbody></table>
<p><code>0 0 0 ? * MON/2</code>은 세 가지 다른 것을 의미합니다. 그것은 단계로 교과적 일의 일입니다.</p>
<table>
<thead>
<tr>
<th>버전</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td>3.x</td>
<td>매주 월요일에</td>
</tr>
<tr>
<td>4.0</td>
<td><code>FormatException</code></td>
</tr>
<tr>
<td>4.1 이상</td>
<td><code>0 0 0 ? * 2/2</code>과 동일 : 월요일, 수요일 및 금요일. 156 불연의 1 년 대신 26, 아무것도 기록</td>
</tr>
</tbody></table>
<p>3.x에서 4.x로 업그레이드하기 전에 감사. <code>MON/2</code>을 참조하면 일주일에 한 단계이며, 파서가 허용 된 6 모양 4.x 거부를 거부합니다. <a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week">↗ MON/2이 주를 통해 단계입니다</a> <a href="#/quartz-4.x/cron-expressions#forms-the-parser-refuses">↗ 파서가 거부하는 형식</a></p>
<p>4.x는 마지막에 정의된 단계가 정해진대로, 불행, 재시작 또는 실패한 날로부터 재조정된대로, 그날에 따라 달라집니다. 트리거의 시작 시간에 <code>FREQ=WEEKLY;INTERVAL=2;BYDAY=MO</code> 앵커 대신.</p>
<h3 id="the-two-daylight-saving-rules">두 일광 절약 규칙</h3>
<p>cron expression은 전환에 의해 결코 건너지지 않으며, 두 번 실행을 한 번의 예정된 발생. 불이 표현과 버전에 따라 달라집니다:</p>
<ul>
<li>고정 시간 표현은 일반 값이나 comma 목록이 두 번째, 분 및 시간 필드에 있습니다. <code>0 30 2 * * ?</code>, <code>0 0,30 2 * * ?</code>.</li>
<li>간격 표현은 와일드 카드, 단계 또는 범위가 있습니다. <code>0 * * * * ?</code>, <code>0 0/30 * * * ?</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>사례</th>
<th>4.x</th>
<th>3.x</th>
</tr>
</thead>
<tbody><tr>
<td>고정 시간, 시간은 존재하지 않습니다 (봄 앞으로)</td>
<td>불 한 번, 틈의 끝에 : 매일 02:30 에 02:00–03:00 격침 실행 에 03:00</td>
<td>실행가 한 번, 델타로 이동, 03:30</td>
</tr>
<tr>
<td>고정 시간, 시간은 두 번 발생합니다 (뒤로)</td>
<td>첫 번째 발생시 실행를 한번</td>
<td>4.x와 동일하게</td>
</tr>
<tr>
<td>Interval, 반복 시간 (뒤로)</td>
<td>모두 통과를 통해 불</td>
<td>한 번 실행을 뿜는다. "매분"은 각 가을의 시간당 잃습니다.</td>
</tr>
<tr>
<td>Interval, 갭 (봄 앞으로)</td>
<td><code>0 30 * * * ?</code> 실행에 03:00, 발생에 대한 간격 삼키고, 03:30</td>
<td>한 번 실행을 설명합니다. 교대 03:30.</td>
</tr>
</tbody></table>
<ul>
<li>델타가 전체 시간 (호주/로드_어떻게, 02:00가 02:30), 매일 <code>0 15 2 * * ?</code> 실행 02:30에 4.x 및 02:45에 3.x.</li>
<li>4.x의 간격 실행 시간이 표현에 일치합니다 : <code>IsSatisfiedBy</code>은 4.x에 예를 말한다. 그리고 3.x에 없습니다.</li>
</ul>
<p><strong>시간대를 이름.</strong> Cron 트리거는 <code>TimeZoneInfo.Local</code>을 사용하지 않습니다 : 개발중인 개발자의 기계, 컨테이너에서 종종 UTC. <code>TimeZoneInfo.FindSystemTimeZoneById</code>보다 <code>TimeZones.FindById</code> ( 3.x, <code>TimeZoneUtil</code>)으로 영역을 찾습니다. Windows 및 IANA 식별자를 플랫폼에 해결합니다. FAQ의 일광 절약 섹션을 참조하고, 4.x의 시간 및 <code>TimeProvider</code> 시계와 영역의 설정으로 분리. <a href="#/faq#daylight-saving-time-and-triggers">↗ Daylight Saving Time과 Triggers</a> <a href="#/quartz-4.x/tutorial/time-and-timeprovider">↗ 시간과 TimeProvider</a></p>
<p>Quartz cron은 초를 먼저 넣습니다. 이것은 더 많은 "my job ran fifty times"일광 절약보다 보고서를 발생합니다. <code>* 0/5 * * * ?</code>은 5 분마다 두 번째입니다. 5 분마다 <code>0 0/5 * * * ?</code>입니다. 5 필드 크로 텔 라인은 Quartz 표현이 아닙니다 : <code>0</code>가 레이아웃을 수정하지만 낮의 주간 번호가 아닌, 크래 텔에서 <code>0</code>-6 일요일과 일요일에서 1-7이 아닌.</p>
<ul>
<li><strong>4.x:</strong> <code>CronExpression.Parse(line, CronFormat.Unix)</code>와 <code>CronScheduleBuilder.Create(line, CronFormat.Unix)</code>는 서면으로 5 필드 양식을 읽고, 포함 된 재 번호로 저장하고, canonical Quartz 맞춤법을 저장합니다.</li>
<li><strong>3.x:</strong> 손으로 번역하고, 일의 손가락을 검사하십시오.</li>
</ul>
<p><a href="#/quartz-4.x/tutorial/crontriggers">Cron Triggers (4.x)</a> 및 Cron Trigger (3.x)를 참조하십시오. <a href="#/quartz-3.x/tutorial/crontriggers">↗ Cron 트리거</a></p>
<h3 id="when-the-clock-moves-for-other-reasons">다른 이유를 위해 시계가 이동할 때</h3>
<p>Quartz는 벽 시계에 대한 일정을 계획, NTP 보정, 수동 변경 및 중단 가상 기계 모든 이동. 계산 된 실행 시간은 달력에 포인트이므로 뒤쪽으로 이동하면 시계를 잡을 때까지 기다립니다. Quartz는 어떠한 변화가 발생하면, 1 <code>IdleWaitTime</code>(기본값으로 30초) 이내에 실행 루프를 위한 1개의 불화 처리기 기간, 클러스터 체크인을 위한 1개의 체크인 간격으로 나뉩니다. <a href="#/faq#system-clock-changes-ntp-corrections-manual-adjustments">FAQ</a>를 참조하십시오. 시계 운동을 시험하기 위하여, 가짜는 기계의 이동하는 대신 시계를.</p>
<h3 id="clocks-in-a-cluster">클러스터의 시계</h3>
<p>클러스터 노드는 한 노드에 의해 작성된 타임스탬프를 다른 시계로 비교하므로, 시계는 동의해야 합니다.</p>
<ul>
<li>각 노드는 스케줄러-state table에 체크 인 시간을 보냅니다.</li>
<li>피어의 시계가 한번 실패한 노드가 노드의 체크 인 간격과 체크 인 misfire 임계값을 배정하는 것을 선언합니다.</li>
<li>기본적으로 7.5 초에 두십시오. 노드는 마지막 체크인 후 약 15초 동안 작성되며, 7.5초마다 체크를 했기 때문에 다른 7.5초만 슬랙입니다.</li>
</ul>
<p>클럭이 약 7초 이상 실행되는 노드는 건강한 동료를 쓸 수 있습니다. declaring 노드는 여전히 작동되는 노드에 대한 클러스터 복구를 실행합니다.</p>
<ul>
<li>노드의 인수 트리거가 이렇게 다른 노드가 그(것)들을 취할 수 있다는 것을 공개한다;</li>
<li>복구 작업에 대한 복구 트리거를 일정;</li>
<li>그것은 그것의 방화관 줄을 삭제합니다, 그래서 <code>[DisallowConcurrentExecution]</code> 정지 보유.</li>
</ul>
<p>희생자는이 선을 기록; 그것에 주의 —</p>
<pre data-lang="text"><code>This scheduler instance (…) is still active but was recovered by another instance in the cluster.</code></pre>
<p>시계는 체크인을 놓는 유일한 방법이 아닙니다. 완벽한 시계로, 이 놓인 체크 인은 다음과 같습니다.</p>
<ul>
<li>100% CPU에 핀으로 꼿는 노드, 또는 긴 쓰레기 수집 일시;</li>
<li>파용 가상 머신. Azure는 메모리 보존 유지 보수 중에 최대 30 초 동안 가상 머신을 일시 중지 할 수 있으며, 기본 감지 창을 두 번;</li>
<li>3.22 및 4.1 이전의 거부된 데이터베이스 연결. 한 개의 실패 체크 인 전체 <code>DbRetryInterval</code> (15 초)를 다시 백업하고 동료가 그것을 신뢰하지 못 한 후 다음 행을 썼다. 그런 다음 창 안쪽의 체크 인 루프 리트리가 있으므로 문턱보다 더 짧은 Blip가 노드를 더 이상 줄 비용으로 줄을 더 이상 비용합니다.</li>
</ul>
<p>환경의 최악의 일시 중지에 대한 마진을 크기, 그것의 최악의 시계 오류.</p>
<p>무엇을 할, 순서에서:</p>
<ol>
<li>각 노드에 타임 동기화를 실행하고, 일정한 CPU 헤드룸을 제공하여 시간에 체크인합니다. NTP는 LAN에 몇 밀리 초 이내에 있습니다. 연습의 실패는 동기화 또는 전염 기계입니다.</li>
<li><strong>둘 다 보장할 수 없는 경우에, 창을 넓히십시오.</strong> <code>quartz.jobStore.clusterCheckinMisfireThreshold</code>을 올리거나, 체크 인 간격 (<code>quartz.jobStore.clusterCheckinInterval</code>)을 얻고, 환경의 최악의 일시 중지를 지나십시오. 유지 보수자는이를 명중하는 분에게 제안합니다. 죽은 노드의 작업은 그 이상에 걸려 버리는 것을 기다립니다.</li>
<li>작업이 길어지도록 유지하십시오. 마진은 확률을 낮춥니 다. 제거하지 않습니다.</li>
</ol>
<p>클러스터링 구성은 고급 엔터프라이즈 기능 (4.x) 및 <a href="#/quartz-3.x/tutorial/advanced-enterprise-features">(3.x)</a>에 있습니다. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">↗ 클러스터링</a></p>
<h2 id="sizing-the-thread-pool-and-the-connection-pool">스레드 풀과 연결 풀을 조정</h2>
<h3 id="max-concurrency-is-a-permit-count-not-a-thread-count">최대 통화는 허용 수, 스레드 수 없습니다</h3>
<p>기본 스레드 풀은 <code>MaxConcurrency</code>의 semaphore는 .NET 스레드 풀을 통해 허용, 전용 스레드 세트. 두 버전 기본적으로 <strong>10</strong>.</p>
<table>
<thead>
<tr>
<th>어디</th>
<th>Spelling</th>
</tr>
</thead>
<tbody><tr>
<td>Flat key, 두 버전 모두</td>
<td><code>quartz.threadPool.threadCount</code></td>
</tr>
<tr>
<td>Code</td>
<td><code>UseDefaultThreadPool(maxConcurrency)</code></td>
</tr>
<tr>
<td>4.x 구성</td>
<td><code>ThreadPool:MaxConcurrency</code></td>
</tr>
</tbody></table>
<ul>
<li>작업이 <code>await</code>로 I/O 완료를 기다리는 동안 실행 허가는 유지하지만 스레드는 반환합니다. 따라서 HTTP 응답을 기다리는 작업이 20개라도 스레드 20개를 점유하지 않습니다.</li>
<li>블록 작업 (<code>.Result</code>, <code>.Wait()</code>, <code>Thread.Sleep</code>) 모두 보유. .NET 스레드 풀은 초당 약 1 또는 2에 블록 스레드를 교체하므로 블록 작업의 파열은 거의 CPU에서 분 동안 전체 애플리케이션을 느립니다. 차단하지 마십시오.</li>
<li><code>await Task.Delay</code>과 함께 허가를 개최하는 일. 기록에 대한 시간을 기다리는 일은 시간 동안 슬롯을 차지합니다. 출구를 나와 나중에 실행 작업을 수행하십시오.</li>
</ul>
<p>Java Quartz의 스레드 카운트 조언은 전용 스레드에 대해이며이 풀에 적용되지 않습니다. 영구 저장소가있는 경우 데이터베이스 연결 크기가 대신 참조하십시오. <a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">↗ 연결 풀은 스레드 풀 플러스 3입니다</a></p>
<h3 id="the-connection-pool-is-the-thread-pool-plus-three">연결 풀은 스레드 풀 플러스 3입니다</h3>
<p>최소 <code>MaxConcurrency + 3</code>에 연결 풀을 크기로 설정합니다. 규칙은 Java Quartz에서 제공되며 <code>Quartz.NET</code> 4.x에 대한 보유:</p>
<table>
<thead>
<tr>
<th>소비자에게</th>
<th>연결하기</th>
</tr>
</thead>
<tbody><tr>
<td>실행 작업 설명.</td>
<td><code>MaxConcurrency</code></td>
</tr>
<tr>
<td>Scheduler 스레드, 액압 및 발포 트리거</td>
<td>1</td>
</tr>
<tr>
<td>Misfire 핸들러, 클러스터 또는 아닙니다.</td>
<td>1</td>
</tr>
<tr>
<td>클러스터링이 켜지면 클러스터 관리자가</td>
<td>1</td>
</tr>
</tbody></table>
<p>작업은 연결이 없으므로 실행 중 : 저장소은 작업 시작 전에 스케줄러 스레드에 사용되며, 다시 완료 할 때. 하지만 모든 노동자는 같은 즉시에 완료 쓰기 수 있습니다, 그래서 <code>MaxConcurrency</code>는 파열 천장입니다. <code>+ 3</code> 클러스터링과 <code>+ 2</code>를 다른 방식으로 만듭니다. 클러스터 전체 잠금을 다른 연결 비용을 지불하지 않습니다; 행 잠금 핸들러는 콜러를 사용합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseDefaultThreadPool(maxConcurrency: 20);

    q.UsePersistentStore(s =&gt;
    {
        s.UseSystemTextJsonSerializer();
        s.UseClustering();

        // 20 workers, the scheduler thread, the misfire handler and the cluster manager
        s.UseSqlServer($"{connectionString};Max Pool Size=25");
    });
});</code></pre>
<p>프로세스의 다른 모든 것은 동일한 풀을 사용하고 Quartz 설정을 경계하지 않습니다.</p>
<ul>
<li>HTTP API와 대쉬보드는 in-flight 요청 당 연결을 취합니다.</li>
<li><code>IScheduler</code> 호출 작업은 두 번째를 가지고, 그 자신과 함께;</li>
<li>모든 범위 <code>DbContext</code> 작업이 다른 것을 엽니 다.</li>
</ul>
<p>프로세스가 어떤 경우 풀을 크기, 스케줄러에만.</p>
<p><strong>풀을 올리는 풀 타임 아웃에 응답하지 마십시오.</strong> <code>Microsoft.Data.SqlClient</code> 및 Npgsql 기본 <code>Max Pool Size</code>에서 100으로 두 번 실패하면 메시지가 발생하면 15 초가 기다립니다. 데이터베이스는 몇 가지 활성 연결과 함께 작동합니다. <code>HikariCP</code>의 풀 조정 가이드는 <code>(core_count × 2) + effective_spindle_count</code>에 대해 권장합니다. 즉, 예산은 각 노드에 의해 공유됩니다. 10 스케줄러는 25개의 풀을 가진 각각 250개의 연결이 하나 서버에 있습니다. <a href="https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing">↗ pool-sizing guide</a></p>
<p><code>MaxConcurrency</code>을 이용하여 입학 통제를 위해 사용합니다. 노드 수에 의해 분할된 데이터베이스의 연결 예산에 설정하고, 그 위에 풀을. 스케줄러에서 쿼리는 눈에 띄고, 다행하고 잘못된 지시에 의해 지배됩니다. ADO.NET 내부의 대기 질과 표면은 풀 타임 아웃으로, 원인이 아닙니다.</p>
<h3 id="batching-changes-the-round-trips-not-the-connections">배팅은 왕복을 변경, 연결이 아닌</h3>
<p><code>MaxBatchSize</code> (flat key <code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code>) 기본값은 1 ~ <code>Quartz.NET</code> 4.2입니다. 4.3에서 자동 : 지속적 저장소, 클러스터 또는 아닙니다, 1 메모리 (배치 트리거 취득)에 풀. 일괄 처리는 한 라운드 여행에서 여러 트리거를 취득. 그것은 연결이 추가되지 않습니다, 하지만: <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#batching-trigger-acquisition">↗ Batching 트리거 인수</a></p>
<ul>
<li>한 트리거를 더 이상 요청하는 둥근은 클러스터 전체 트리거 접근 자물쇠를 가지고 있습니다; 단일 트리거 둥근은 아닙니다.</li>
<li>클러스터 노드의 부하가 언데일 수 있습니다: 10개의 트리거를 취득하는 노드가 실행될 때까지 그 것을 보유합니다.</li>
<li>Quartz 4.x는 <code>MaxConcurrency</code>보다 큰 <code>MaxBatchSize</code>을 시작으로, 사용 가능한 근로자를 넘어 인수하는 트리거가 풀 드레인 때까지 노드에 의해 수행됩니다.</li>
<li><code>BatchTriggerAcquisitionFireAheadTimeWindow</code>은 더 큰 배치에 대한 비-제로가 훨씬 효과; 그렇지 않으면 배치는 이미 때문에 트리거 만 보유.</li>
</ul>
<h3 id="scheduling-many-jobs-at-once">한 번에 많은 작업를 계획</h3>
<p><code>ScheduleJob</code> 루프 비용 하나 잠금 취득 및 일 당 하나의 거래. <code>ScheduleJobs</code> 작업의 사전을 취하고 각 중 하나를 사용:</p>
<pre data-lang="csharp"><code>Dictionary&lt;IJobDetail, IReadOnlyCollection&lt;ITrigger&gt;&gt; jobsDictionary = new();
foreach (var data in allData)
{
    var triggerSet = new HashSet&lt;ITrigger&gt;();
    IJobDetail job = JobBuilder.Create&lt;JobName&gt;()
        .UsingJobData("jobData", data.ToString())
        .Build();
    ITrigger trigger = TriggerBuilder.Create()
        .ForJob(job)
        .Build();
    triggerSet.Add(trigger);
    jobsDictionary.Add(job, triggerSet);
}
await scheduler.ScheduleJobs(jobsDictionary, new ScheduleJobOptions { Replace = true });</code></pre>
<p>읽기, 4.x의 페이지를, 계획 된 쿼리 및 대량 <code>GetJobDetails(keys)</code> / <code>GetTriggers(keys)</code> 키 당 하나 대신 하나의 라운드 여행에서 키의 페이지를 fetch.</p>
<p>이를 흩어지기 전에, 당신은 성을 당 트리거를 필요로하는지 물어보십시오. 행의 트리거는 수천에, 그러나 결점 행을 위한 검사하는 단 하나 트리거는 보통 운영하고 일체 변화의 세트가 때 아무 이동도 필요로 하는 더 간단합니다.</p>
<h2 id="operating-a-scheduler">스케줄러를 운영합니다</h2>
<h3 id="shutdown-has-a-deadline">Shutdown이 마감일</h3>
<p><code>WaitForJobsToComplete</code>은 기본적으로 꺼져있어 작업이 여전히 실행되는 동안 종료됩니다. Quartz 4.1에서, 그런 폐쇄는 여전히 스레드 풀을 닫기 전에 실행를 중지하고 완료를보고 몇 초 비행에서 실행을 제공합니다, 그래서 동료를 복구하는 데 아무것도 남겨두고있는 작업.</p>
<p><code>WaitForJobsToComplete</code>을 통해 스케줄러는 작업에 대한 대기, 호스트가 허용하는 한:</p>
<pre data-lang="csharp"><code>// The scheduler's wait for running jobs is bounded by the host's shutdown budget,
// which is 30 seconds unless you say otherwise.
services.Configure&lt;HostOptions&gt;(options =&gt; options.ShutdownTimeout = TimeSpan.FromMinutes(2));

services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt;
    options.ShutdownJobInterruption = ShutdownJobInterruption.Always));

services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>호스팅 서비스는 호스트의 종료 토큰을 대기 상태로 전달합니다. <code>HostOptions.ShutdownTimeout</code> 기본값은 <strong>30 초</strong>입니다.</p>
<ul>
<li><strong>4.x:</strong> 배수는 토큰을 관찰합니다. 예산이 실행되면, 스케줄러는 대기를 포기한 다음 풀, 플러그인 및 작업 저장소를 찢어 마무리합니다.</li>
<li><strong>3.x:</strong> 수영장의 폐쇄는 작업 끝까지 토큰과 블록을 무시하므로 긴 작업은 호스트의 중지가 작업만큼 길게됩니다.</li>
</ul>
<p>Interrupting는 대기 중 별도의 설정입니다. 두 버전 모두 실행 작업을 중단하지 않습니다.</p>
<ul>
<li><strong>4.x:</strong> 1개의 조정, <code>ShutdownJobInterruption</code>.</li>
<li><strong>3.x:</strong> 편평한 열쇠 <code>quartz.scheduler.interruptJobsOnShutdown</code>와 <code>…interruptJobsOnShutdownWithWait</code>.</li>
</ul>
<p>을 방해하는 유일한 신호 취소 토큰. 토큰을 확인하지 않는 작업, 또는 그것이 기다리고있는 것을 전달, 무관하게 수행.</p>
<p>이들의 계획:</p>
<ul>
<li><strong>플랫폼의 예산은 애플리케이션의보다 더 커야 합니다.</strong> 쿠버네티스 <code>terminationGracePeriodSeconds</code>은 30초로 기본적으로 콜드의 두 가지 기본값을 사용합니다. 어떤 프로세스를 감독 (오케스트라터, Windows 서비스 관리자, 앱 풀 리사이클) 자체 예산을 가지고; 애플리케이션을 내부에 맞게.</li>
<li><code>Shutdown</code>는 터미널입니다. 폐쇄 스케줄러는 재시작할 수 없습니다. <code>Standby()</code> 및 <code>Start()</code> 일시 중지 및 재시작. 호스팅 서비스가 스케줄러를 소유할 때 <code>Shutdown</code>를 직접 호출하지 마십시오. 호스트는 호출합니다.</li>
<li><strong>더 긴 타임 아웃은 드문 수정입니다.</strong> 노드가 evicted 또는 기계 다이가 될 때 모든 배포를 느리게합니다. 모든 사람이 살아남을 일은 중단하고 다시 실행할 수 있는 일입니다. <a href="#/best-practices#assume-the-job-will-run-more-than-once">↗ 작업이 한 번 이상 실행되도록</a></li>
</ul>
<h3 id="one-name-per-cluster-one-id-per-node">클러스터 당 하나의 이름 노드 당 하나의 ID</h3>
<p>"my job ran 2"의 가장 일반적인 원인은 클러스터가없는 두 개의 스케줄러입니다. 모두 5을 확인하십시오.</p>
<ul>
<li><strong>클러스터의 모든 노드는 동일한 스케줄러 이름을 사용합니다.</strong> 이름은 데이터베이스의 행을 하나의 논리 스케줄러에 속합니다. 노드 당 이름은 각 노드마다 트리거를 불이 켜는 독립적 인 스케줄러를 만듭니다.</li>
<li>모든 노드는 고유한 인스턴스 ID가 있습니다. <code>AUTO</code>은 클러스터 노드에서 4.6에서 id가 하나씩 생성하지 않습니다. 노드 사이에 id를 공유하지 마십시오.</li>
<li>클러스터링은 모든 노드에 있습니다. 하나의 노드가 클러스터를 깰 때 모든 노드를 깰 수 있습니다.</li>
<li>저장소은 지속됩니다. 인 메모리 저장소과 두 가지 프로세스는 일정의 두 사본과 두 개의 스케줄러이며, 두 개의 불이 있습니다.</li>
<li>두 번째는, 비 클러스터의 스케줄러는 동일한 테이블을 사용합니다. 결과는 deadlocks 및 손상된 상태에 실행하지 않고 밴싱을 유발하는 트리거에서 범위.</li>
</ul>
<p>구성으로 topology 계산. 동일한 데이터베이스에 대한 동일한 구성을 실행하는 데 staging 슬롯, 캐러리 또는 두 번째 복제 세트는 클러스터 회원입니다. 스케줄러 이름 일치가면 작업이 걸립니다.</p>
<p><strong>Quartz의 테이블에 직접 쓰기.</strong> 주 기계는 여러 테이블을 뼘으로 재는, 손 편집 행은 위의 증상을 발생합니다. 수동 수리가 마지막 리조트 인 경우, <a href="#/troubleshooting#triggers-stuck-in-acquired-state">문제 해결</a>은 문과 경고가 있습니다.</p>
<h3 id="what-the-trigger-states-mean">트리거 상태가 의미하는 것</h3>
<p><code>QRTZ_TRIGGERS</code>에서 읽는 것과 같이:</p>
<table>
<thead>
<tr>
<th>국가</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>WAITING</code></td>
<td>정상. 그것의 다음 불 시간 도착했을 때 사용 가능.</td>
</tr>
<tr>
<td><code>ACQUIRED</code></td>
<td>노드는 불에 저장되어 있습니다. 여기에서 멈춰: 노드가 보존과 피링 사이에 멈추게 됩니다.</td>
</tr>
<tr>
<td><code>BLOCKED</code></td>
<td>동일한 <code>[DisallowConcurrentExecution]</code> 작업의 또 다른 실행은 실행됩니다.</td>
</tr>
<tr>
<td><code>PAUSED</code> / <code>PAUSED_BLOCKED</code></td>
<td>API 또는 그룹 매커를 통해 일시적으로.</td>
</tr>
<tr>
<td><code>ERROR</code></td>
<td>작업이 내장되지 않을 수 있습니다. 4.4에서 실행가 5 번 연속으로 실패 한 트리거.</td>
</tr>
<tr>
<td><code>COMPLETE</code></td>
<td>불에 남아 없다.</td>
</tr>
</tbody></table>
<p>두 주는 종종 잘못되어 있습니다 :</p>
<ul>
<li><code>BLOCKED</code>에 트리거는 거의 항상 결코 돌려보내는 일을 의미합니다: 의 비동기 호출은 걸려, deadlock, unawaited 작업.</li>
<li><strong>ERROR</strong>은 작업의 생성기 threw를 의미, 컨테이너가 그것을 해결할 수 없습니다, 또는 저장소은 작업 세부 사항을 읽을 수 없습니다. 버려지는 작업 몸은 여기에 착륙하지 않습니다. 그것은 일반 완성 된 실행입니다. 구성 루트 실패이므로, 일반적으로 작업을 재현하는 통합 테스트. 4.4에서, 지속점도 실행 데이터베이스가 5 번 연속을 거부 한 트리거를 주차 : 실행에 실패하는 트리거를 참조하십시오. <a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">↗ 불에 실패하는 트리거</a></li>
</ul>
<p>두 버전에서 <code>IScheduler.ResetTriggerFromErrorState(triggerKey)</code>로 트리거를 재설정; 4.x 키 세트를 복용 과부하를 추가합니다. 실패한 트리거를 복구, 그 페이지는 오히려 하나의 쿼리를 모두 볼 수 있기 때문에. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#recovering-triggers-that-failed">↗ 실패한 트리거를 복구하는 설명</a></p>
<h3 id="listeners-run-in-the-middle-of-everything">Listeners가 모든 것을 중간에 실행하는 것</h3>
<p>리스너는 작업 노동자 또는 스케줄러 스레드에서 실행되며, 그 비용은 모든 응모에 추가됩니다. 역사 플러그인은 리스너도 있습니다. 리스너 부족을 유지하고, 리스너는 글로벌 일체의 특정 작업에 일치합니다.</p>
<p>리스너 내부의 캐치 예외:</p>
<ul>
<li>작업이 실행되기 전에 던지는 트리거 또는 일 리스너는 일을 멈추게합니다. 스케줄러는 "Job이 실행되지 않습니다!"를 로그, 스케줄러 청취를 말해, 아무것도 실행하지 않고 필기를 완료합니다.</li>
<li>그 후의 던지는 것은 남아있는 청취를 멈추지 않는다.</li>
</ul>
<p>실행는 어떤 방법든지 완료됩니다, 그래서 던지는 리스너는 트리거를 쐐지 않습니다, 그러나 그것은 침묵하게 당신을 실행할 수 있습니다.</p>
<h3 id="do-not-let-users-choose-the-job-type">사용자가 작업 유형을 선택하지 못합니다</h3>
<p>애플리케이션이 사용자 일정 작업을 할 수 있다면, 작업 유형은 선택 중 하나가 될 수 없습니다. <code>Quartz.Jobs</code>는 임의 운영 체제 명령과 <code>SendMailJob</code>을 실행하는 <code>NativeJob</code>를 배로합니다. 작업 유형 이름을 지정할 수 있는 사용자와 그 데이터는 모두 실행할 수 있습니다. 작업 유형의 고정 세트를 제공하며 매개 변수를 검증합니다.</p>
<p>관리 표면은 동일한 배려를 필요로 합니다:</p>
<ul>
<li><strong>3.x:</strong> 대쉬보드에는 단일 권한화 정책과 단일 읽기 전용 플래그가 있으며, per-scheduler 정책이 없습니다. 다른 사람들이 다른 스케줄러에 도달해야하는 경우, <code>Quartz.NET</code> 외부에 적용하십시오.</li>
<li><strong>4.x:</strong> <code>QuartzDashboardOptions</code>와 <code>QuartzHttpApiOptions</code> 둘 다 <code>SchedulerAuthorizationPolicy</code>를 가지고 가고, 스케줄러를 naming <code>SchedulerResource</code>에 대하여 요구에 의하여 평가되는. <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code>는 각 호출기를 자신의 스케줄러에 붙듭니다. 호출기는 스케줄러가 여전히 처리가 가능한데, 대쉬보드의 읽기 전용 플래그를 통해.</li>
</ul>
<p>자신의 스케줄러와 Tenancy 패턴에 대한 10만 건의를 작성하십시오. <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">↗ 자체 스케줄러에 대한 열거</a> <a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">↗ Quartz.NET이 당신에게 줄 수 없다는 것</a></p>
<h2 id="what-to-watch">무엇을 볼 수</h2>
<p>이 페이지의 실패 (별표 풀, 노드는 잘못 선언, 그룹은 한계에 붙어) 일어나지 않는 작업으로 보여줍니다. ran이 조용한 밤에서 말할 수없는 것을 보여주는 대시보드.</p>
<p>두 버전에서, <code>ActivitySource</code>라는 Quartz에서 온다 :</p>
<table>
<thead>
<tr>
<th>(주)태영</th>
<th>에뮬레이트</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Job.Execute</code></td>
<td>각 업무 실행; thrown 예외를 기록</td>
</tr>
<tr>
<td><code>Quartz.Job.Veto</code></td>
<td>A vetoed firing</td>
</tr>
<tr>
<td><code>Quartz.JobStore.AcquireNextTriggers</code>, <code>.TriggersFired</code> 및 나머지</td>
<td>각 작업 저장소 작업</td>
</tr>
</tbody></table>
<p>작업과 트리거 이름과 그룹, 일 유형 및 불 인스턴스 ID는 특성입니다. 저장소 운영 스팬을보십시오 : 대기 시간 및 예외를 취득하면 struggling 데이터베이스가 첫 번째 쇼를 시작합니다.</p>
<p>미터는 4.x 만; Quartz 3.x는 아무도 게시합니다. 계기는 Quartz라는 미터에 있습니다; 이것은 시계에 한개입니다. 모든 측정은 <code>quartz.scheduler.name</code> 및 <code>quartz.scheduler.id</code>를 운반하므로 노드에 의해 분할하고 일정한 상태로 자신의 기기를 사용하지 않도록 할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>(주)씨티</th>
<th>주요 기능</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.job.execution.duration</code></td>
<td>몇 초 안에 히스로그램, 실패에 태그 <code>error.type</code>; 그것의 카운트 실행 및 실패 수를 제공합니다</td>
</tr>
<tr>
<td><code>quartz.job.execution.active</code></td>
<td>비행에서 실행; 천장에 붙어있는 것은 별이 든 풀 또는 포화 그룹을 의미합니다.</td>
</tr>
<tr>
<td><code>quartz.trigger.misfire</code></td>
<td>시간이 지남에 따라 발생하지 않은 Firings; 슬립 일정 또는 그룹에 대한 경고는 한계에 붙어</td>
</tr>
<tr>
<td><code>quartz.trigger.acquisition.duration</code></td>
<td>저장에 기다리는 긴 스케줄링 루프; struggling 데이터베이스는 여기 첫 번째를 보여줍니다</td>
</tr>
<tr>
<td><code>quartz.trigger.acquired</code></td>
<td>Triggers 인수</td>
</tr>
<tr>
<td><code>quartz.trigger.due</code>, <code>quartz.trigger.due.age</code></td>
<td>4.9에서 ADO.NET 스토어 만: 트리거가 발생하지 않고 아직 픽업, 실행 그룹 당, 그리고 얼마나 오래 기다려온. <code>max</code>과 함께 노드</td>
</tr>
<tr>
<td><code>quartz.cluster.checkin.duration</code></td>
<td>클러스터 체크인 시간</td>
</tr>
<tr>
<td><code>quartz.cluster.recovery.trigger</code></td>
<td>노드의 작업이 수행됩니다.</td>
</tr>
<tr>
<td><code>quartz.jobstore.operation.duration</code></td>
<td>저장 작업, 작업의 이름과 태그</td>
</tr>
</tbody></table>
<p><code>OpenTelemetry</code> 페이지는 각 기기의 속성을 나열합니다. <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></p>
<p><strong>트리거-state 게이지는 backlog의입니다.</strong> 다른 모든 국가를 위해, 저장소을 쿼리: <code>QRTZ_TRIGGERS</code> <code>TRIGGER_STATE</code>에 의해 계산, <code>ERROR</code>에 경고 및 <code>BLOCKED</code> 가장 긴 작업보다 이전 행. 클러스터가 실행되는 것을 볼 수 <code>QRTZ_FIRED_TRIGGERS</code>를 계산합니다. 4.x에서 SQL없이 <code>IScheduler.QueryFireInstances</code> 답변.</p>
<p>상태 검사는 스케줄러가 실행을 수 있는 상태에 있다는 것을 뿐 아니라 작업 저장소는 쿼리를 대답합니다. 어떤 트리거가 뽑아 버리는 것은 아니지만, 평소에 볼 것으로 예상되는 작업에 경고를 켤 수 있습니다.</p>
<ul>
<li><strong>4.x:</strong> 코어 패키지에서, 웹 스택 필요 없이. 등록 그것은 명시적으로: <code>services.AddHealthChecks().AddQuartz()</code>, 또는 <code>q.AddQuartzHealthChecks()</code> 내부의 이름 스케줄러 <code>AddQuartz(name, …)</code> 콜백. 대기 스케줄러 보고서를 degraded.</li>
<li><strong>3.x:</strong> <code>Quartz.AspNetCore</code>에서, <code>AddQuartzServer()</code>에 의해 등록. 그것은 <code>IsStarted</code> 혼자서 건강하거나 건강하지보고, 그래서 대기 패스의 스케줄러.</li>
</ul>
<p><strong>로깅은 첫 번째 진단 단계입니다.</strong> Misfire 처리 및 모든 클러스터 회복 결정 로그 정보 수준에서 행동; 디버그에 수집 로그를 트리거. "무엇이 인수되지 않았다"고 생각하면 "이 노드를 복구"가 실제로 읽을 수 있습니다. 이 프로젝트의 문제 추적기에서 가장 조사는 한 번에 로깅이 켜집니다. 당신이 그것을 필요로하기 전에 구성하십시오.</p>
<p>설정은 <a href="#/quartz-4.x/packages/opentelemetry-integration">Observability (4.x)</a> 및 <code>OpenTelemetry</code> 통합 (3.x)에 있습니다. <a href="#/quartz-3.x/packages/opentelemetry-integration">↗ OpenTelemetry 통합</a></p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/troubleshooting">문제 해결</a> : 증상 및 각 것에 대해 무엇을 할</li>
<li><a href="#/faq">FAQ</a>: 일광 절약과 시계 변화는 더 상세하게 합니다</li>
<li>Tenancy 패턴 : 10ants 사이의 스케줄러를 분할 <a href="#/tenancy-patterns">↗ 테넌트 분리 패턴</a></li>
<li>구성 참조 (4.x) 및 <a href="#/quartz-3.x/configuration/reference">(3.x)</a> : 모든 설정은 여기에 이름을 지정하고 기본값으로 <a href="#/quartz-4.x/configuration/reference">↗ 설정 레퍼런스</a></li>
</ul>
`,
  en: `<p>These practices apply to <strong>Quartz 3.x and 4.x</strong>; where the two differ, the text says so. The C#
samples are 4.x, and the text gives the 3.x spelling where it differs.</p>
<h2 id="designing-a-job">Designing a job</h2>
<h3 id="assume-the-job-will-run-more-than-once">Assume the job will run more than once</h3>
<p>By default a firing runs <strong>at most once</strong>. If a node dies mid-execution, its fired-trigger row is
cleaned up and that occurrence is lost; the trigger continues from its next scheduled time.
<a href="#/best-practices#what-requestsrecovery-re-runs-and-when">Requesting recovery</a> changes this to <strong>at least once</strong>.</p>
<p>Work can also run twice in these cases:</p>
<ul>
<li><strong>A node wrongly declared dead.</strong> Its peers release its acquired triggers and re-schedule its
recovery-requesting executions while it is still running them. See
<a href="#/best-practices#clocks-in-a-cluster">Clocks in a cluster</a>.</li>
<li><strong>Misfire catch-up.</strong> A trigger set to ignore misfires fires every missed occurrence, as fast as
the pool allows. See <a href="#/best-practices#choosing-a-misfire-instruction-by-its-consequence">Choosing a misfire instruction</a>.</li>
<li><strong>A refire.</strong> <code>JobExecutionException.RefireImmediately</code> re-runs the same firing on the same worker.</li>
<li><strong>Two schedulers that are not one cluster.</strong> The most common cause in practice. See
<a href="#/best-practices#one-name-per-cluster-one-id-per-node">One name per cluster, one id per node</a>.</li>
</ul>
<p>Sidekiq, Hangfire and Kubernetes <code>CronJob</code> make no exactly-once promise either, and all three ask
for idempotent jobs. Design jobs so that a second run does no harm:</p>
<ul>
<li>A job that computes an absolute state and upserts it (a rollup, a cache refresh, a regenerated
report) needs nothing more.</li>
<li>A job with an external side effect needs an idempotency key.</li>
</ul>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    // Key the occurrence, not the firing: a recovered execution has a new trigger and a new
    // fire instance id.
    string period = context.MergedJobDataMap.GetString("period")!;
    string idempotencyKey = $"{context.JobDetail.Key}:{period}";

    // Record the key and do the work in one transaction, with a unique index on the key.
    await ledger.ChargeOnce(idempotencyKey, period, cancellationToken);
}</code></pre>
<p>Rules for the key:</p>
<ul>
<li><strong>Derive it from the occurrence, not from <code>FireInstanceId</code> or the trigger.</strong> A recovered execution
runs on a new trigger in the <code>RECOVERING_JOBS</code> group with a new fire instance id, so a key built
from either would not match the run it repeats. Use <code>FireInstanceId</code> to interrupt one execution
(<code>IScheduler.InterruptFireInstance</code>), not to deduplicate.</li>
<li><strong>Write the key and the effect in one transaction, with a unique index on the key.</strong> A read
followed by a write leaves a race between two executions.</li>
<li><strong>Keep the keys for as long as work can be replayed.</strong> A recovery run can arrive minutes after the
original; a manual re-trigger can arrive months after.</li>
</ul>
<p>On Quartz 3.x the signature is <code>Task Execute(IJobExecutionContext context)</code>; the rest is the same.</p>
<h3 id="what-requestsrecovery-re-runs-and-when">What RequestsRecovery re-runs, and when</h3>
<p><code>RequestRecovery</code> is off by default. It needs a persistent store: <code>RAMJobStore</code> loses its state with
the process.</p>
<pre data-lang="csharp"><code>q.AddJob&lt;ChargeInvoicesJob&gt;(j =&gt; j
    .WithIdentity("charge-invoices")
    .RequestRecovery());</code></pre>
<p>Recovery runs when a scheduler with a persistent store starts, and when a clustered scheduler's
cluster manager decides a peer has stopped checking in. For each fired-trigger row the failed
instance left behind:</p>
<ul>
<li>If the job <strong>requests recovery</strong>, the row becomes a new trigger in the <code>RECOVERING_JOBS</code> group. It
fires as soon as the scheduler can run it and carries the original trigger's job data.</li>
<li>Otherwise the row is deleted and that occurrence is lost.</li>
</ul>
<p>Recovery re-runs only executions whose firing never completed:</p>
<ul>
<li>the process died or the machine went away;</li>
<li>the job was still running when shutdown stopped waiting for it, or did not wait (on 4.x, event
1006 or 1020). Its late completion is refused once the store has shut down, so the row stays.
On 4.3 to 4.7, a job that allows concurrent execution completed anyway and lost its row (#4260).</li>
</ul>
<p>It is not a retry: a job that threw has completed its firing.</p>
<p>A trigger that was acquired but never fired is not recovered. The fired-trigger row is inserted at
acquisition with no job name and <code>REQUESTS_RECOVERY</code> false, and is updated to <code>EXECUTING</code> with the
job's real flags only when the trigger fires. Cluster recovery also releases such a reservation back
to <code>WAITING</code>, so its own trigger fires it again in the ordinary way.</p>
<p>A recovered execution can tell that it is one:</p>
<pre data-lang="csharp"><code>if (context.Recovering)
{
    TriggerKey original = context.RecoveringTriggerKey!;
    string firstFiredAt = context.MergedJobDataMap.GetString(
        SchedulerConstants.FailedJobOriginalTriggerFireTime)!;

    logger.LogWarning(
        "Recovering work that {Trigger} started at {FirstFiredAt} on a node that did not finish it.",
        original, firstFiredAt);
}</code></pre>
<p><code>SchedulerConstants.FailedJobOriginalTriggerName</code> and <code>…OriginalTriggerGroup</code> are in the same map.</p>
<p>On both versions, recovery of a <code>[DisallowConcurrentExecution]</code> job is deferred on first detection,
for roughly two check-in intervals plus the check-in misfire threshold, because a node that missed
one check-in may still be running the job.</p>
<p>Turning recovery on means preferring a job that ran twice to work that never ran. Reports and
reconciliations usually want it. A job that refreshes something every five minutes usually does
not, because the next firing is soon.</p>
<h3 id="what-happens-when-a-job-throws">What happens when a job throws</h3>
<p>An exception that escapes <code>Execute</code> is caught, logged, wrapped in a <code>JobExecutionException</code> and
handed to the trigger, which completes the firing normally. <strong>The job is not re-executed and the
schedule is unchanged</strong>, on both versions, whatever Java Quartz's best-practices page says.</p>
<p><code>RefireImmediately</code> re-runs the same firing on the same worker, at once, and increments
<code>IJobExecutionContext.RefireCount</code>. It has no backoff, so an unbounded refire is a tight failure
loop. Bound it:</p>
<pre data-lang="csharp"><code>try
{
    await gateway.Publish(context.JobDetail.Key, cancellationToken);
}
catch (HttpRequestException ex) when (context.RefireCount &lt; 3)
{
    // A refire runs this firing again immediately, on the same worker, with no delay of its own.
    throw new JobExecutionException(ex) { RefireImmediately = true };
}</code></pre>
<p>On Quartz 3.x the flag is a constructor argument:
<code>throw new JobExecutionException(ex, refireImmediately: true)</code>.</p>
<p>The same exception has two more flags:</p>
<ul>
<li><code>UnscheduleFiringTrigger</code> removes the trigger that fired.</li>
<li><code>UnscheduleAllTriggers</code> removes every trigger for the job.</li>
</ul>
<p><code>RefireImmediately</code> wins over both.</p>
<p>A job that ends because its cancellation token fired is <strong>not</strong> a failure: the scheduler logs it at
information level and completes the firing.</p>
<h3 id="give-the-trigger-a-retry-policy">Give the trigger a retry policy</h3>
<p><strong>Quartz 4.x puts a retry policy on the trigger; 3.x has none.</strong></p>
<p>On 4.x a trigger carries a <code>RetryPolicy</code>, made only by <code>Fixed</code>, <code>Exponential</code> or <code>Explicit</code>. A job
that throws is re-fired at the stated waits, with nothing else to opt into:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob&lt;PublishReportJob&gt;(j =&gt; j.WithIdentity("report", "nightly"));
    q.AddTrigger&lt;PublishReportJob&gt;(t =&gt; t
        .ForJob("report", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // 30s, 1m, 2m, 4m, 8m — never longer than ten minutes, and never past the trigger's
        // own next occurrence.
        .WithRetryPolicy(RetryPolicy.Exponential(
            maxAttempts: 5,
            initialDelay: TimeSpan.FromSeconds(30),
            factor: 2,
            maxDelay: TimeSpan.FromMinutes(10))));
});</code></pre>
<p>A retry is a new firing of the same occurrence at a later time:</p>
<ul>
<li>It is written to the job store, survives a restart, and every node in the cluster sees it.</li>
<li><code>IJobExecutionContext.RetryAttempt</code> counts it.</li>
<li><code>ScheduledFireTimeUtc</code> still reports the scheduled occurrence, not the time the retry ran.</li>
</ul>
<p>A retry is not <code>RefireImmediately</code> with a delay. A refire runs in process, persists nothing and keeps
the execution slot, and the two counters move independently.</p>
<p>Three rules decide whether a policy does anything:</p>
<ul>
<li>A retry that would land at, or within a second of, the trigger's next occurrence is dropped. A
policy whose waits are longer than the gap between occurrences does nothing.</li>
<li>Running out of attempts is not an error. The trigger returns to its schedule, not to
<code>TriggerState.Error</code>.</li>
<li>A retry uses up nothing: no <code>SimpleTrigger</code> repeat count, no recurrence <code>COUNT</code>, no
<code>TimesTriggered</code>.</li>
</ul>
<p>See <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a>.</p>
<p><strong>On 3.x there is only immediate refire and the next scheduled occurrence.</strong> To retry later, do not
<code>Task.Delay</code> inside the job, which holds a worker for the whole wait. Either store a one-off trigger
a few minutes ahead and return, or let the next occurrence pick the work up, if the work is defined
by its inputs. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#retrying-inside-the-job">Rescheduling Jobs</a>
shows both (<a href="#/quartz-3.x/how-tos/rescheduling-jobs">3.x</a>).</p>
<h3 id="keep-job-data-small-string-safe-and-free-of-secrets">Keep job data small, string-safe and free of secrets</h3>
<p>Put an identifier in the job data and load what it names when the job runs. Job data lives as long
as the trigger, so a stored object goes stale; large values bloat the store; and serialized types
break as code changes. Java Quartz, Hangfire and Sidekiq give the same rule.</p>
<ul>
<li><strong>No credentials, tokens or connection strings.</strong> Job data appears in every backup, in the
dashboard and in the HTTP API. Get secrets from the container.</li>
<li><strong>String-only storage removes the versioning problem.</strong> With it on (<code>StoreJobDataAsStrings</code> in
4.x, the flat key <code>quartz.jobStore.useProperties</code> on both), every value must be a string. Turn it
on at the start of a project, not in the middle.</li>
<li><strong>Read <code>IJobExecutionContext.MergedJobDataMap</code></strong>: the job's map with the trigger's laid over it.
This lets several triggers drive one job with different inputs. In 4.x the scheduler context is
not part of the merge; read scheduler-wide values from <code>context.Scheduler.Context</code>.</li>
<li><strong>Spell a job's key once.</strong> Give the job class a <code>public static readonly JobKey</code> and use it
everywhere. The <a href="#/quartz-4.x/how-tos/job-template">job template how-to</a> does this
(<a href="#/quartz-3.x/how-tos/job-template">3.x</a>).</li>
</ul>
<p>See <a href="#/quartz-4.x/tutorial/job-data-map">Job Data Map (4.x)</a> and
<a href="#/quartz-3.x/tutorial/more-about-jobs">More About Jobs (3.x)</a>.</p>
<h2 id="deciding-what-may-run-at-the-same-time">Deciding what may run at the same time</h2>
<table>
<thead>
<tr>
<th>To limit</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>Overlapping executions of one job key</td>
<td><a href="#/best-practices#disallowconcurrentexecution-bounds-one-job-key"><code>[DisallowConcurrentExecution]</code></a></td>
</tr>
<tr>
<td>How many of a category of work run at once</td>
<td><a href="#/best-practices#execution-groups-bound-a-category-of-work">Execution groups</a></td>
</tr>
</tbody></table>
<p>Both apply at once; a trigger must satisfy both to be acquired. Neither is a queue: see
<a href="#/best-practices#held-back-work-misfires-it-does-not-queue">Held-back work misfires</a>.</p>
<h3 id="disallowconcurrentexecution-bounds-one-job-key">DisallowConcurrentExecution bounds one job key</h3>
<p>The attribute stops two executions of <strong>the same job detail</strong> overlapping. It is not per class: two
jobs of the same class with different keys run concurrently; one job with three triggers does not.</p>
<pre data-lang="csharp"><code>[DisallowConcurrentExecution]
public sealed class RebuildSearchIndexJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // One execution of this job key at a time — across the whole cluster, with a persistent store.
        return default;
    }
}</code></pre>
<p>With a persistent store this holds <strong>across the cluster</strong>. Trigger acquisition skips a job that
already has a live row in <code>QRTZ_FIRED_TRIGGERS</code>, and the fire path checks again under the
cluster-wide <code>TRIGGER_ACCESS</code> lock before committing the firing. The job's other triggers are
<code>BLOCKED</code> meanwhile. The check and the firing commit together under one database lock, not a
client-side lease.</p>
<p>The guarantee is only as good as the fired-triggers table. A node wrongly declared dead has its rows
deleted while its job is still running. Recovery defers that case on first detection, but a window
remains; see <a href="#/best-practices#clocks-in-a-cluster">Clocks in a cluster</a>. Use the attribute to keep the normal case
orderly, and idempotence to keep the abnormal case correct.</p>
<p>A job with <code>[PersistJobDataAfterExecution]</code> should also carry <code>[DisallowConcurrentExecution]</code>.
Otherwise two concurrent executions race over which job data is stored.</p>
<h3 id="execution-groups-bound-a-category-of-work">Execution groups bound a category of work</h3>
<p>An execution group is a tag on a trigger. An execution limit caps how many triggers of that group
run at once. Use it for rules like "reindexing may use at most two workers": the attribute cannot
express that because reindexing is many job keys, and a smaller thread pool would throttle
everything else too.</p>
<pre data-lang="csharp"><code>q.AddTrigger&lt;ReindexTenantJob&gt;(t =&gt; t
    .WithIdentity("reindex-acme")
    .WithExecutionGroup("reindex")
    .WithCronSchedule("0 0 3 * * ?"));

q.UseExecutionLimits(limits =&gt;
{
    limits.ForGroup("reindex", maxConcurrent: 2);
    limits.ForOtherGroups(maxConcurrent: 8);
});</code></pre>
<p>A limit is <strong>per node</strong> by default: three nodes each configured with <code>2</code> can run six. That fits
hardware capacity, not a quota. For a quota, Quartz 4.x adds <code>ExecutionLimitScope.Cluster</code>, counted
from the fired-triggers table; 3.x has only the per-node form.</p>
<p>The cluster-scoped limit's guarantees and cost are on
<a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups (4.x)</a> and
<a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups (3.x)</a>.</p>
<h3 id="held-back-work-misfires-it-does-not-queue">Held-back work misfires; it does not queue</h3>
<p>A trigger that acquisition skips, because its job is running or its group is at its limit, keeps its
original next fire time. If it is held back past the misfire threshold, it misfires, and the
<strong>trigger's misfire instruction</strong> decides whether that occurrence is skipped, run late, or run
alongside the ones behind it.</p>
<p>For a <code>[DisallowConcurrentExecution]</code> job this happens at once: when the running execution
completes, the store applies each unblocked trigger's misfire policy in the same transaction that
unblocks it.</p>
<p>So choose the concurrency limit and the misfire instruction together:</p>
<ul>
<li>Occurrences must not be dropped: use an instruction that catches up.</li>
<li>Occurrences only matter when fresh: use an instruction that skips.</li>
</ul>
<h2 id="choosing-a-misfire-instruction-by-its-consequence">Choosing a misfire instruction by its consequence</h2>
<p>A misfire is a firing that did not run within the misfire threshold of its scheduled time. Causes:
the scheduler was down, the thread pool was full, or the trigger was held back. The mechanics are in
<a href="#/troubleshooting#misfire-handling">Troubleshooting</a>.</p>
<table>
<thead>
<tr>
<th>Consequence</th>
<th>Cron, recurrence, calendar-interval, daily-time-interval</th>
<th>Simple</th>
</tr>
</thead>
<tbody><tr>
<td>Run every missed occurrence</td>
<td><code>IgnoreMisfires</code></td>
<td><code>IgnoreMisfires</code></td>
</tr>
<tr>
<td>Run one now, then resume the schedule</td>
<td><code>FireAndProceed</code></td>
<td><code>FireNow</code> or a <code>Now…</code> variant</td>
</tr>
<tr>
<td>Skip what was missed; resume at the next scheduled time</td>
<td><code>DoNothing</code></td>
<td><code>NextWithExistingCount</code> or <code>NextWithRemainingCount</code></td>
</tr>
</tbody></table>
<p><code>IgnoreMisfires</code> catches up as fast as the thread pool allows: a trigger firing every fifteen
seconds that was down for five minutes fires twenty times in a row.</p>
<p>The default on every trigger is <code>SmartPolicy</code>. It resolves to:</p>
<table>
<thead>
<tr>
<th>Trigger</th>
<th><code>SmartPolicy</code> does</th>
</tr>
</thead>
<tbody><tr>
<td>Cron, recurrence, calendar-interval, daily-time-interval</td>
<td>Fire once now, then resume</td>
</tr>
<tr>
<td>Simple, one-shot</td>
<td>Fire now</td>
</tr>
<tr>
<td>Simple, repeats forever</td>
<td>Skip to the next occurrence, keeping the remaining count</td>
</tr>
<tr>
<td>Simple, finite repeat count</td>
<td>Fire now, keeping the count it has</td>
</tr>
</tbody></table>
<p>To choose, ask whether an occurrence is about a moment or about a backlog:</p>
<ul>
<li>A nightly settlement that missed 02:00 should still run, late and once: the default is right.</li>
<li>An hourly report that missed six hours: <code>DoNothing</code> if the report describes "now";
<code>IgnoreMisfires</code> if each report describes its own hour.</li>
<li>A cache refresh that missed anything should just do the next one.</li>
</ul>
<pre data-lang="csharp"><code>q.AddTrigger&lt;NightlyRollupJob&gt;(t =&gt; t
    .WithIdentity("nightly-rollup")
    .WithCronSchedule("0 0 2 * * ?", x =&gt; x
        .InTimeZone(TimeZones.FindById("Europe/Helsinki"))
        .WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing)));</code></pre>
<p>On Quartz 3.x that is <code>.WithMisfireHandlingInstructionDoNothing()</code>. 4.x replaced the named methods
with <code>WithMisfireInstruction</code>, taking a per-family enum.</p>
<p>Two traps:</p>
<ul>
<li><strong><code>IgnoreMisfires</code> catches up; it does not skip.</strong> It ignores the misfire <em>policy</em>: the trigger is
excluded from misfire handling, stays acquirable however late it is, and fires every missed
occurrence in turn.</li>
<li><strong>The threshold differs by store.</strong> A persistent store treats a firing as misfired at sixty
seconds late; <code>RAMJobStore</code> at five seconds. These are the defaults on both versions. Misfire
behaviour tested only against the in-memory store has not met the production threshold.</li>
</ul>
<h3 id="do-not-start-a-trigger-in-the-past">Do not start a trigger in the past</h3>
<p>A trigger whose start time is already past the misfire threshold when it is stored has misfired
before its first firing. Its misfire instruction decides what happens; by default it fires
immediately. This is the most common cause of a schedule firing when nobody expected it.</p>
<p>Two habits cause it:</p>
<ul>
<li>Rebuilding a trigger from <code>GetTriggerBuilder()</code> keeps the <em>original</em> start time, which may be
months old.</li>
<li>Re-registering triggers on every deployment with a start time of "now plus a few seconds" ties the
schedule to each process start instead of the calendar.</li>
</ul>
<p>With a persistent store, give a repeating trigger a fixed start time and add it only if it is
missing:</p>
<pre data-lang="csharp"><code>q.AddTrigger&lt;HourlySyncJob&gt;(t =&gt; t
    .WithIdentity("hourly-sync")
    .StartAt(new DateTimeOffset(2026, 1, 1, 0, 0, 0, TimeSpan.Zero))
    .WithSimpleSchedule(s =&gt; s
        .WithInterval(TimeSpan.FromHours(1))
        .RepeatForever()));</code></pre>
<h2 id="daylight-saving-clock-changes-and-cluster-skew">Daylight saving, clock changes and cluster skew</h2>
<h3 id="say-the-schedule-in-the-trigger-type-that-means-it">Say the schedule in the trigger type that means it</h3>
<p>Most daylight saving surprises come from the choice of trigger type.</p>
<table>
<thead>
<tr>
<th>You mean</th>
<th>Trigger</th>
<th>Across a daylight saving transition</th>
</tr>
</thead>
<tbody><tr>
<td>Every N seconds, minutes or hours of real time</td>
<td><code>SimpleTrigger</code></td>
<td>Spacing unchanged; the wall-clock time moves (03:00 becomes 04:00)</td>
</tr>
<tr>
<td>At this time of day, in this zone</td>
<td><code>CronTrigger</code>, <code>RecurrenceTrigger</code></td>
<td><a href="#/best-practices#the-two-daylight-saving-rules">The two rules below</a></td>
</tr>
<tr>
<td>Every N calendar days, months or years</td>
<td><code>CalendarIntervalTrigger</code></td>
<td>Shifts by the transition delta, unless <code>PreserveHourOfDayAcrossDaylightSavings</code> is set (off by default)</td>
</tr>
<tr>
<td>Repeatedly inside a daily window</td>
<td><code>DailyTimeIntervalTrigger</code></td>
<td>Wall-clock window, so the day's run gets longer or shorter</td>
</tr>
</tbody></table>
<p>Quartz cron states more than most cron dialects: <code>0 0 0 ? * MON#2</code> is the second Monday of the month
and <code>0 0 0 LW 3 ?</code> the last weekday of March. It cannot state:</p>
<ul>
<li>a position counted from the end of a month, other than the last (<code>#</code> counts forwards, up to 5);</li>
<li>a fortnight;</li>
<li>a cadence its fields cannot divide. <code>0 0 0 1/3 * ?</code> restarts on the 1st of each month, so
31 January is followed by 1 February.</li>
</ul>
<p><code>RecurrenceTrigger</code> and its RFC 5545 rule state all three, on
<a href="#/quartz-4.x/tutorial/recurrencetrigger">4.x</a> and
<a href="#/quartz-3.x/tutorial/recurrencetrigger">3.x</a>. If you need several cron triggers, or a
workaround inside an expression, use one.</p>
<table>
<thead>
<tr>
<th>Schedule</th>
<th>RFC 5545 rule</th>
</tr>
</thead>
<tbody><tr>
<td>Second-to-last Friday of the month</td>
<td><code>FREQ=MONTHLY;BYDAY=-2FR</code></td>
</tr>
<tr>
<td>Every other Monday</td>
<td><code>FREQ=WEEKLY;INTERVAL=2;BYDAY=MO</code></td>
</tr>
<tr>
<td>Every three days, not reset each month</td>
<td><code>FREQ=DAILY;INTERVAL=3</code></td>
</tr>
</tbody></table>
<p><strong><code>0 0 0 ? * MON/2</code> means three different things.</strong> It is a textual day-of-week with a step:</p>
<table>
<thead>
<tr>
<th>Version</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>3.x</td>
<td>Every other Monday</td>
</tr>
<tr>
<td>4.0</td>
<td><code>FormatException</code></td>
</tr>
<tr>
<td>4.1 and later</td>
<td>Same as <code>0 0 0 ? * 2/2</code>: Monday, Wednesday and Friday. 156 fires a year instead of 26, with nothing logged</td>
</tr>
</tbody></table>
<p>Audit for it before upgrading from 3.x to any 4.x. See
<a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week"><code>MON/2</code> is a step through the week</a>,
and <a href="#/quartz-4.x/cron-expressions#forms-the-parser-refuses">Forms the parser refuses</a>
for the six shapes 4.x rejects that 3.x accepted and reinterpreted.</p>
<p>4.x dropped the fortnight because its phase depended on whatever last evaluated the expression: a
misfire, a restart or a failover recomputed it from a different day. <code>FREQ=WEEKLY;INTERVAL=2;BYDAY=MO</code>
anchors on the trigger's start time instead.</p>
<h3 id="the-two-daylight-saving-rules">The two daylight saving rules</h3>
<p>A cron expression is never skipped by a transition, and never fires twice for one scheduled
occurrence. Where it fires depends on the expression and the version:</p>
<ul>
<li>A <strong>fixed-time</strong> expression has plain values or comma lists in the second, minute and hour fields:
<code>0 30 2 * * ?</code>, <code>0 0,30 2 * * ?</code>.</li>
<li>An <strong>interval</strong> expression has a wildcard, step or range in one of them: <code>0 * * * * ?</code>,
<code>0 0/30 * * * ?</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>Case</th>
<th>4.x</th>
<th>3.x</th>
</tr>
</thead>
<tbody><tr>
<td>Fixed-time, the time does not exist (spring forward)</td>
<td>Fires once, at the <strong>end of the gap</strong>: a daily 02:30 over a 02:00–03:00 gap fires at 03:00</td>
<td>Fires once, shifted forward by the delta, at 03:30</td>
</tr>
<tr>
<td>Fixed-time, the time occurs twice (fall back)</td>
<td>Fires once, at the first occurrence</td>
<td>Same as 4.x</td>
</tr>
<tr>
<td>Interval, the repeated hour (fall back)</td>
<td>Fires through <strong>both</strong> passes</td>
<td>Fires the hour once; "every minute" loses an hour of real time each autumn</td>
</tr>
<tr>
<td>Interval, the gap (spring forward)</td>
<td><code>0 30 * * * ?</code> fires at 03:00, for the occurrence the gap swallowed, and at 03:30</td>
<td>Fires once, at the shifted 03:30</td>
</tr>
</tbody></table>
<ul>
<li>Where the delta is not a whole hour (Australia/Lord_Howe, where 02:00 becomes 02:30), a daily
<code>0 15 2 * * ?</code> fires at 02:30 on 4.x and 02:45 on 3.x.</li>
<li>Only 4.x's gap fire time matches the expression: <code>IsSatisfiedBy</code> says yes on 4.x and no on 3.x.</li>
</ul>
<p><strong>Name the time zone.</strong> A cron trigger with no zone uses <code>TimeZoneInfo.Local</code>: the developer's
machine in development, and often UTC in a container. Look zones up with <code>TimeZones.FindById</code> (on
3.x, <code>TimeZoneUtil</code>) rather than <code>TimeZoneInfo.FindSystemTimeZoneById</code>; it resolves Windows and IANA
identifiers on either platform. See the
<a href="#/faq#daylight-saving-time-and-triggers">FAQ's daylight saving section</a>, and 4.x's
<a href="#/quartz-4.x/tutorial/time-and-timeprovider">Time and TimeProvider</a> on the clock and
the zone as separate settings.</p>
<p><strong>Quartz cron puts seconds first.</strong> This causes more "my job ran fifty times" reports than daylight
saving does. <code>* 0/5 * * * ?</code> is every second of every fifth minute; every five minutes is
<code>0 0/5 * * * ?</code>. A five-field crontab line is not a Quartz expression: prepending <code>0</code> fixes the
layout but not the day-of-week numbering, which is 0-6 from Sunday in crontab and 1-7 from Sunday
here.</p>
<ul>
<li><strong>4.x:</strong> <code>CronExpression.Parse(line, CronFormat.Unix)</code> and
<code>CronScheduleBuilder.Create(line, CronFormat.Unix)</code> read the five-field form as written,
renumbering included, and store the canonical Quartz spelling.</li>
<li><strong>3.x:</strong> translate by hand, and check the day-of-week digit.</li>
</ul>
<p>See <a href="#/quartz-4.x/tutorial/crontriggers">Cron Triggers (4.x)</a> and
<a href="#/quartz-3.x/tutorial/crontriggers">Cron Triggers (3.x)</a>.</p>
<h3 id="when-the-clock-moves-for-other-reasons">When the clock moves for other reasons</h3>
<p>Quartz schedules against the wall clock, which NTP corrections, manual changes and suspended virtual
machines all move. A computed fire time is a point on the calendar, so after a backwards move it
waits for the clock to catch up. Quartz resumes on its own after any change, within one
<code>IdleWaitTime</code> (30 seconds by default) for the firing loop, one misfire handler period for misfire
handling, and one check-in interval for cluster check-in; see the
<a href="#/faq#system-clock-changes-ntp-corrections-manual-adjustments">FAQ</a>. To test clock movement, fake
the clock instead of moving the machine's.</p>
<h3 id="clocks-in-a-cluster">Clocks in a cluster</h3>
<p>Cluster nodes compare a timestamp written by one node with the clock of another, so the clocks must
agree.</p>
<ul>
<li>Each node writes its check-in time to the scheduler-state table.</li>
<li>A peer declares that node failed once <em>the peer's</em> clock passes that timestamp plus the node's
check-in interval plus the check-in misfire threshold.</li>
<li>Both default to 7.5 seconds. A node is written off about fifteen seconds after its last check-in,
and since it checks in every 7.5 seconds, only the other 7.5 seconds are slack.</li>
</ul>
<p><strong>A node whose clock runs more than about seven seconds ahead of a peer's can write off a healthy
peer.</strong> The declaring node then runs cluster recovery against a node that is still working:</p>
<ul>
<li>it releases that node's acquired triggers so another node can take them;</li>
<li>it schedules recovery triggers for its recovery-requesting jobs;</li>
<li>it deletes its fired-trigger rows, so <code>[DisallowConcurrentExecution]</code> stops holding.</li>
</ul>
<p>The victim logs this line; alert on it:</p>
<pre data-lang="text"><code>This scheduler instance (…) is still active but was recovered by another instance in the cluster.</code></pre>
<p><strong>A clock is not the only way to miss a check-in.</strong> With a perfect clock, these miss check-ins too:</p>
<ul>
<li>a node pinned at 100% CPU, or a long garbage collection pause;</li>
<li>a paused virtual machine. Azure can pause virtual machines for up to 30 seconds during
memory-preserving maintenance, twice the default detection window;</li>
<li>before 3.22 and 4.1, a refused database connection. One failed check-in backed off the full
<code>DbRetryInterval</code> (15 seconds) and wrote its next row after the peers had stopped trusting it.
Since then the check-in loop retries inside the window, so a blip shorter than the threshold no
longer costs the node its row.</li>
</ul>
<p>Size the margin for the environment's worst <em>pause</em>, not its worst clock error.</p>
<p>What to do, in order:</p>
<ol>
<li><strong>Run time synchronisation on every node</strong>, and give the scheduler enough CPU headroom to check
in on time. NTP is within a few milliseconds on a LAN; the failures in practice are
unsynchronised or starved machines.</li>
<li><strong>If you cannot guarantee both, widen the window.</strong> Raise
<code>quartz.jobStore.clusterCheckinMisfireThreshold</code>, or the check-in interval
(<code>quartz.jobStore.clusterCheckinInterval</code>), past your environment's worst pause. The maintainer
suggests a minute to people who hit this. A dead node's work then waits that much longer to be
taken over.</li>
<li><strong>Keep the jobs idempotent anyway.</strong> The margin lowers the odds; it does not remove them.</li>
</ol>
<p>Clustering configuration is on
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Advanced Enterprise Features (4.x)</a>
and <a href="#/quartz-3.x/tutorial/advanced-enterprise-features">(3.x)</a>.</p>
<h2 id="sizing-the-thread-pool-and-the-connection-pool">Sizing the thread pool and the connection pool</h2>
<h3 id="max-concurrency-is-a-permit-count-not-a-thread-count">Max concurrency is a permit count, not a thread count</h3>
<p>The default thread pool is a semaphore of <code>MaxConcurrency</code> permits over the .NET thread pool, not a
set of dedicated threads. Both versions default it to <strong>10</strong>.</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>Spelling</th>
</tr>
</thead>
<tbody><tr>
<td>Flat key, both versions</td>
<td><code>quartz.threadPool.threadCount</code></td>
</tr>
<tr>
<td>Code</td>
<td><code>UseDefaultThreadPool(maxConcurrency)</code></td>
</tr>
<tr>
<td>4.x configuration</td>
<td><code>ThreadPool:MaxConcurrency</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>A job that <code>await</code>s I/O</strong> holds its permit but releases the thread. Twenty jobs waiting on HTTP
calls do not hold twenty threads.</li>
<li><strong>A job that blocks</strong> (<code>.Result</code>, <code>.Wait()</code>, <code>Thread.Sleep</code>) holds both. The .NET thread pool
replaces a blocked thread at roughly one or two per second, so a burst of blocking work slows the
whole application for minutes at almost no CPU. Do not block.</li>
<li><strong>A job that waits</strong> holds a permit, even with <code>await Task.Delay</code>. A job waiting an hour for a
record to appear occupies a slot for an hour. Exit, and let a later firing do the work.</li>
</ul>
<p>Java Quartz's thread-count advice is about dedicated threads and does not apply to this pool. With a
persistent store, size by database connections instead:
<a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">see below</a>.</p>
<h3 id="the-connection-pool-is-the-thread-pool-plus-three">The connection pool is the thread pool plus three</h3>
<p>Size the connection pool to at least <code>MaxConcurrency + 3</code>. The rule comes from Java Quartz and holds
for Quartz.NET 4.x:</p>
<table>
<thead>
<tr>
<th>Consumer</th>
<th>Connections</th>
</tr>
</thead>
<tbody><tr>
<td>Executing jobs</td>
<td><code>MaxConcurrency</code></td>
</tr>
<tr>
<td>Scheduler thread, acquiring and firing triggers</td>
<td>1</td>
</tr>
<tr>
<td>Misfire handler, clustered or not</td>
<td>1</td>
</tr>
<tr>
<td>Cluster manager, when clustering is on</td>
<td>1</td>
</tr>
</tbody></table>
<p>A job holds no connection while it runs: the store is used on the scheduler thread before the job
starts, and again when it finishes. But every worker can be in its completion write at the same
instant, so <code>MaxConcurrency</code> is the burst ceiling. That makes <code>+ 3</code> clustered and <code>+ 2</code> otherwise.
Taking the cluster-wide lock does not cost another connection; the row-lock handler uses the
caller's.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseDefaultThreadPool(maxConcurrency: 20);

    q.UsePersistentStore(s =&gt;
    {
        s.UseSystemTextJsonSerializer();
        s.UseClustering();

        // 20 workers, the scheduler thread, the misfire handler and the cluster manager
        s.UseSqlServer($"{connectionString};Max Pool Size=25");
    });
});</code></pre>
<p><strong>Everything else in the process uses the same pool, and no Quartz setting bounds it:</strong></p>
<ul>
<li>the HTTP API and the dashboard take a connection per in-flight request;</li>
<li>a job that calls <code>IScheduler</code> takes a second one, alongside its own;</li>
<li>every scoped <code>DbContext</code> a job opens takes another.</li>
</ul>
<p>Size the pool for what the process does, not only for the scheduler.</p>
<p><strong>Do not answer a pool timeout by raising the pool.</strong> <code>Microsoft.Data.SqlClient</code> and Npgsql both
default <code>Max Pool Size</code> to 100, and both fail after a fifteen-second wait with a message suggesting
you raise it. A database works best with few active connections: HikariCP's
<a href="https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing">pool-sizing guide</a> recommends
about <code>(core_count × 2) + effective_spindle_count</code>. That budget is shared by every node: ten
schedulers with a pool of 25 each present 250 connections to one server.</p>
<p><strong>Use <code>MaxConcurrency</code> for admission control.</strong> Set it to the database's connection budget divided
by the number of nodes, and the pool just above it. Queueing at the scheduler is visible, tunable
and governed by your misfire instructions. Queueing inside ADO.NET is invisible and surfaces as a
pool timeout that names the pool, not the cause.</p>
<h3 id="batching-changes-the-round-trips-not-the-connections">Batching changes the round trips, not the connections</h3>
<p><code>MaxBatchSize</code> (flat key <code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code>) defaults to 1 up to
Quartz.NET 4.2. From 4.3 it is automatic: the pool on a persistent store, clustered or not, and 1 in
memory (<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#batching-trigger-acquisition">Batching trigger acquisition</a>).
A batch acquires several triggers in one round trip. It adds no connections, but:</p>
<ul>
<li>A round that asks for more than one trigger takes the cluster-wide trigger-access lock; a
single-trigger round does not.</li>
<li>Load across cluster nodes can become uneven: a node that acquires ten triggers holds them until it
can run them.</li>
<li>Quartz 4.x refuses a <code>MaxBatchSize</code> larger than <code>MaxConcurrency</code> at startup, because triggers
acquired beyond the available workers are held by that node until its pool drains.</li>
<li><code>BatchTriggerAcquisitionFireAheadTimeWindow</code> must be non-zero for a larger batch to have much
effect; otherwise a batch holds only triggers that are already due.</li>
</ul>
<h3 id="scheduling-many-jobs-at-once">Scheduling many jobs at once</h3>
<p><code>ScheduleJob</code> in a loop costs one lock acquisition and one transaction per job. <code>ScheduleJobs</code> takes
a dictionary of jobs and their triggers and uses one of each:</p>
<pre data-lang="csharp"><code>Dictionary&lt;IJobDetail, IReadOnlyCollection&lt;ITrigger&gt;&gt; jobsDictionary = new();
foreach (var data in allData)
{
    var triggerSet = new HashSet&lt;ITrigger&gt;();
    IJobDetail job = JobBuilder.Create&lt;JobName&gt;()
        .UsingJobData("jobData", data.ToString())
        .Build();
    ITrigger trigger = TriggerBuilder.Create()
        .ForJob(job)
        .Build();
    triggerSet.Add(trigger);
    jobsDictionary.Add(job, triggerSet);
}
await scheduler.ScheduleJobs(jobsDictionary, new ScheduleJobOptions { Replace = true });</code></pre>
<p>For reads, 4.x's paged, projected queries and the bulk <code>GetJobDetails(keys)</code> / <code>GetTriggers(keys)</code>
fetch a page of keys in one round trip instead of one per key.</p>
<p>Before scaling this, ask whether you need a trigger per entity. A trigger per row scales to
thousands, but a single trigger that scans for due rows is usually simpler to operate and needs no
migration when the set of entities changes.</p>
<h2 id="operating-a-scheduler">Operating a scheduler</h2>
<h3 id="shutdown-has-a-deadline">Shutdown has a deadline</h3>
<p><code>WaitForJobsToComplete</code> is off by default, so a shutdown returns while jobs are still running. From
Quartz 4.1, such a shutdown still stops firing before it closes its thread pool, and gives the
executions in flight a couple of seconds to report completion, so a job that was about to finish
leaves nothing for a peer to recover.</p>
<p>With <code>WaitForJobsToComplete</code> on, the scheduler waits for the jobs, for as long as the host allows:</p>
<pre data-lang="csharp"><code>// The scheduler's wait for running jobs is bounded by the host's shutdown budget,
// which is 30 seconds unless you say otherwise.
services.Configure&lt;HostOptions&gt;(options =&gt; options.ShutdownTimeout = TimeSpan.FromMinutes(2));

services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt;
    options.ShutdownJobInterruption = ShutdownJobInterruption.Always));

services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>The hosted service passes the host's shutdown token into the wait. <code>HostOptions.ShutdownTimeout</code>
defaults to <strong>30 seconds</strong>.</p>
<ul>
<li><strong>4.x:</strong> the drain observes the token. When the budget runs out, the scheduler logs that it gave up
waiting, then finishes tearing down the pool, the plugins and the job store.</li>
<li><strong>3.x:</strong> the pool's shutdown ignores the token and blocks until the jobs finish, so a long job
makes the host's stop take as long as the job.</li>
</ul>
<p>Interrupting is a separate setting from waiting. Both versions default to <strong>not</strong> interrupting
running jobs.</p>
<ul>
<li><strong>4.x:</strong> one setting, <code>ShutdownJobInterruption</code>.</li>
<li><strong>3.x:</strong> the flat keys <code>quartz.scheduler.interruptJobsOnShutdown</code> and
<code>…interruptJobsOnShutdownWithWait</code>.</li>
</ul>
<p>Interrupting only signals the cancellation token. A job that does not check the token, or pass it to
what it awaits, runs to completion regardless.</p>
<p>Plan for these:</p>
<ul>
<li><strong>The platform's budget must be larger than the application's.</strong> Kubernetes'
<code>terminationGracePeriodSeconds</code> also defaults to 30 seconds, so the two defaults collide. Whatever
supervises the process (an orchestrator, a Windows service manager, an app-pool recycle) has its
own budget; fit the application's inside it.</li>
<li><strong>Shutdown is terminal.</strong> A shut-down scheduler cannot restart; <code>Standby()</code> and <code>Start()</code> pause
and resume. Do not call <code>Shutdown</code> yourself when a hosted service owns the scheduler; the host
calls it.</li>
<li><strong>A longer timeout is rarely the fix.</strong> It slows every deployment and does not help when a node is
evicted or a machine dies. What survives all of those is a job that can be interrupted and
<a href="#/best-practices#assume-the-job-will-run-more-than-once">run again</a>.</li>
</ul>
<h3 id="one-name-per-cluster-one-id-per-node">One name per cluster, one id per node</h3>
<p>The most common cause of "my job ran twice" is two schedulers that were never one cluster. Check
all five:</p>
<ul>
<li><strong>Every node of a cluster uses the same scheduler name.</strong> The name makes rows in the database
belong to one logical scheduler. A name per node makes each node an independent scheduler that
fires every trigger.</li>
<li><strong>Every node has a unique instance id.</strong> <code>AUTO</code> generates one; from 4.6 a clustered node with no id
generates one by itself. Never share an id between nodes.</li>
<li><strong>Clustering is on for every node.</strong> One node with it off breaks the cluster for all of them.</li>
<li><strong>The store is persistent.</strong> Two processes with in-memory stores are two schedulers with two
copies of the schedule, and both fire it.</li>
<li><strong>No second, non-clustered scheduler uses the same tables.</strong> Results range from triggers that
vanish without executing to deadlocks and corrupted state.</li>
</ul>
<p>Deployment topology counts as configuration. A staging slot, a canary or a second replica set that
runs the same configuration against the same database is a cluster member; if its scheduler name
matches, it takes work.</p>
<p><strong>Never write to Quartz's tables directly.</strong> The state machine spans several tables, and a
hand-edited row causes the symptoms above. If a manual repair is the last resort,
<a href="#/troubleshooting#triggers-stuck-in-acquired-state">Troubleshooting</a> has the statements and the
warning that goes with them.</p>
<h3 id="what-the-trigger-states-mean">What the trigger states mean</h3>
<p>As read from <code>QRTZ_TRIGGERS</code>:</p>
<table>
<thead>
<tr>
<th>State</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>WAITING</code></td>
<td>Normal. Acquirable when its next fire time arrives.</td>
</tr>
<tr>
<td><code>ACQUIRED</code></td>
<td>A node has reserved it to fire. Stuck here: that node stopped between reserving and firing.</td>
</tr>
<tr>
<td><code>BLOCKED</code></td>
<td>Another execution of the same <code>[DisallowConcurrentExecution]</code> job is running.</td>
</tr>
<tr>
<td><code>PAUSED</code> / <code>PAUSED_BLOCKED</code></td>
<td>Paused through the API or a group matcher.</td>
</tr>
<tr>
<td><code>ERROR</code></td>
<td>The job could not be <strong>built</strong>. From 4.4, also a trigger whose fire failed five times in a row.</td>
</tr>
<tr>
<td><code>COMPLETE</code></td>
<td>Nothing left to fire.</td>
</tr>
</tbody></table>
<p>Two states are often misdiagnosed:</p>
<ul>
<li><strong>A trigger stuck in <code>BLOCKED</code></strong> almost always means a job that never returned: a synchronous call
that hangs, a deadlock, an unawaited task.</li>
<li><strong><code>ERROR</code></strong> means the job's constructor threw, the container could not resolve it, or the store
could not read the job detail. A job body that throws does <em>not</em> land here; that is an ordinary
completed firing. Because it is a composition-root failure, an integration test that resolves the
job usually reproduces it. From 4.4, a persistent store also parks a trigger whose <em>fire</em> the database
refused five times in a row: see
<a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">A trigger that fails to fire</a>.</li>
</ul>
<p>Reset a trigger with <code>IScheduler.ResetTriggerFromErrorState(triggerKey)</code> on both versions; 4.x adds
an overload taking a set of keys. See
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#recovering-triggers-that-failed">Recovering triggers that failed</a>,
which pages through them rather than assuming one query sees them all.</p>
<h3 id="listeners-run-in-the-middle-of-everything">Listeners run in the middle of everything</h3>
<p>A listener runs on the job's worker or on the scheduler thread, and its cost is added to every
firing it matches. The history plugins are listeners too. Keep listeners short, and prefer
listeners matched to specific jobs over global ones.</p>
<p>Catch exceptions inside a listener:</p>
<ul>
<li>A trigger or job listener that throws <em>before</em> the job runs stops the job running. The scheduler
logs "Job will NOT be executed!", tells the scheduler listeners, and completes the firing without
executing anything.</li>
<li>One that throws afterwards stops the remaining listeners being notified.</li>
</ul>
<p>The firing is completed either way, so a throwing listener does not wedge a trigger, but it can
silently cost you the execution.</p>
<h3 id="do-not-let-users-choose-the-job-type">Do not let users choose the job type</h3>
<p>If an application lets users schedule jobs, the job type must not be one of their choices.
<code>Quartz.Jobs</code> ships <code>NativeJob</code>, which runs an arbitrary operating-system command, and
<code>SendMailJob</code>. A user who can name a job type and its data can run either, which amounts to command
injection. Offer a fixed set of job types and validate their parameters.</p>
<p>The management surfaces need the same care:</p>
<ul>
<li><strong>3.x:</strong> the dashboard has a single authorization policy and a single read-only flag, with no
per-scheduler policy. If different people should reach different schedulers, enforce that
outside Quartz.NET.</li>
<li><strong>4.x:</strong> <code>QuartzDashboardOptions</code> and <code>QuartzHttpApiOptions</code> both take a
<code>SchedulerAuthorizationPolicy</code>, evaluated per request against a <code>SchedulerResource</code> naming the
scheduler. One <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code> holds each caller to its
own scheduler. What a caller may <em>do</em> to that scheduler is still process-wide, through the
dashboard's read-only flag.</li>
</ul>
<p>See
<a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">Authorizing a tenant on its own scheduler</a>
and <a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">Tenancy Patterns</a>.</p>
<h2 id="what-to-watch">What to watch</h2>
<p>The failures on this page (a starved pool, a node wrongly declared dead, a group stuck at its
limit) show up as work that did <em>not</em> happen. A dashboard that only shows what ran cannot tell that
from a quiet night.</p>
<p><strong>Traces</strong>, on both versions, come from an <code>ActivitySource</code> named <code>Quartz</code>:</p>
<table>
<thead>
<tr>
<th>Activity</th>
<th>Emitted for</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Job.Execute</code></td>
<td>Each job execution; records a thrown exception</td>
</tr>
<tr>
<td><code>Quartz.Job.Veto</code></td>
<td>A vetoed firing</td>
</tr>
<tr>
<td><code>Quartz.JobStore.AcquireNextTriggers</code>, <code>.TriggersFired</code> and the rest</td>
<td>Each job store operation</td>
</tr>
</tbody></table>
<p>The job and trigger name and group, the job type and the fire instance id are attributes. Watch the
store-operation spans: acquisition latency and its exceptions are where a struggling database first
shows.</p>
<p><strong>Metrics are 4.x only</strong>; Quartz 3.x publishes none. The instruments are on a meter named <code>Quartz</code>;
these are the ones to watch. <strong>Every measurement carries <code>quartz.scheduler.name</code> and <code>quartz.scheduler.id</code></strong>, so you
can split by node and by scheduler with no instrumentation of your own.</p>
<table>
<thead>
<tr>
<th>Instrument</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.job.execution.duration</code></td>
<td>Histogram in seconds, tagged <code>error.type</code> on failure; its count gives execution and failure counts</td>
</tr>
<tr>
<td><code>quartz.job.execution.active</code></td>
<td>Executions in flight; stuck at a ceiling means a starved pool or a saturated group</td>
</tr>
<tr>
<td><code>quartz.trigger.misfire</code></td>
<td>Firings that did not happen on time; alert on it for a slipping schedule or a group stuck at its limit</td>
</tr>
<tr>
<td><code>quartz.trigger.acquisition.duration</code></td>
<td>How long the scheduling loop waited on the store; a struggling database shows here first</td>
</tr>
<tr>
<td><code>quartz.trigger.acquired</code></td>
<td>Triggers acquired</td>
</tr>
<tr>
<td><code>quartz.trigger.due</code>, <code>quartz.trigger.due.age</code></td>
<td>From 4.9, ADO.NET store only: triggers due and not yet picked up, per execution group, and how long the oldest has waited. Aggregate nodes with <code>max</code></td>
</tr>
<tr>
<td><code>quartz.cluster.checkin.duration</code></td>
<td>Cluster check-in time</td>
</tr>
<tr>
<td><code>quartz.cluster.recovery.trigger</code></td>
<td>A node's work being taken over</td>
</tr>
<tr>
<td><code>quartz.jobstore.operation.duration</code></td>
<td>Store operations, tagged with the operation's name</td>
</tr>
</tbody></table>
<p>The <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">OpenTelemetry page</a> lists each
instrument's attributes.</p>
<p><strong>The only trigger-state gauges are the due backlog's.</strong> For any other state, query the store: count
<code>QRTZ_TRIGGERS</code> by <code>TRIGGER_STATE</code>, and alert on <code>ERROR</code> and on <code>BLOCKED</code> rows older than your longest job. Count
<code>QRTZ_FIRED_TRIGGERS</code> to see what the cluster believes is running; in 4.x,
<code>IScheduler.QueryFireInstances</code> answers that without SQL.</p>
<p><strong>The health check</strong> asserts only that the scheduler is in a state that can fire and that the job
store answers a query. It does <strong>not</strong> assert that any trigger is firing, so pair it with an alert
on a job you expect to see regularly.</p>
<ul>
<li><strong>4.x:</strong> in the core package, with no web stack required. Register it explicitly:
<code>services.AddHealthChecks().AddQuartz()</code>, or <code>q.AddQuartzHealthChecks()</code> inside a named
scheduler's <code>AddQuartz(name, …)</code> callback. A standby scheduler reports <em>degraded</em>.</li>
<li><strong>3.x:</strong> in <code>Quartz.AspNetCore</code>, registered by <code>AddQuartzServer()</code>. It reports healthy or
unhealthy from <code>IsStarted</code> alone, so a scheduler in standby passes.</li>
</ul>
<p><strong>Logging is the first diagnostic step.</strong> Misfire handling and every cluster-recovery decision log
at information level when they act; trigger acquisition logs at debug. That makes "no triggers were
acquired" and "someone recovered this node" readable after the fact. Most investigations in this
project's issue tracker end once logging is on. Configure it before you need it.</p>
<p>Setup is on <a href="#/quartz-4.x/packages/opentelemetry-integration">Observability (4.x)</a> and
<a href="#/quartz-3.x/packages/opentelemetry-integration">OpenTelemetry Integration (3.x)</a>.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/troubleshooting">Troubleshooting</a>: symptoms, and what to do about each</li>
<li><a href="#/faq">FAQ</a>: daylight saving and clock changes in more detail</li>
<li><a href="#/tenancy-patterns">Tenancy Patterns</a>: partitioning a scheduler between tenants</li>
<li><a href="#/quartz-4.x/configuration/reference">Configuration Reference (4.x)</a> and
<a href="#/quartz-3.x/configuration/reference">(3.x)</a>: every setting named here, with its
default</li>
</ul>
`
})
