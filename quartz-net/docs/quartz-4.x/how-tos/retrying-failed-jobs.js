// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/retrying-failed-jobs", {
  ko: `<p>재시행 정책은 얼마나 많은 시간, 그리고 얼마나 멀리 떨어져, 스케줄러는 그 작업이 실패했을 때 트리거를 재시. 정책 설정으로, 던지기가 재조합되고 성공하는 것은 아닙니다. 이 정책은 트리거의 자체, 그 작업 유형의 또는 스케줄러의 기본입니다. 작업에 Declare를 참조하거나 기본값을 설정합니다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">↗ 작업에 Declare를 설명하거나 기본값을 설정한다</a></p>
<h2 id="give-the-trigger-a-policy">트리거가 정책을 줘</h2>
<p>정확히 세 가지 종류가 있습니다 : 고정, exponential 및 명시. 고정 정책은 반송 사이의 동시에 기다립니다 :</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // Three retries, five minutes apart, after a failure.
        .WithRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(5))));
});</code></pre>
<p>exponential 정책은 천장까지, 선택적으로 뒤로 웁니다:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // 30s, 1m, 2m, 4m, 8m — but never longer than ten minutes.
        .WithRetryPolicy(RetryPolicy.Exponential(
            maxAttempts: 5,
            initialDelay: TimeSpan.FromSeconds(30),
            factor: 2,
            maxDelay: TimeSpan.FromMinutes(10))));
});</code></pre>
<p>폭발 정책은 지터링 될 수 있으므로, 함께 실패하는 트리거는 함께 돌아 다니지 않습니다. 각 대기는 <code>[1 - jitter, 1 + jitter]</code>에서 균일하게 그려진 값에 의해 다 곱합니다. 천장에 의해 아직도 경계 :</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // The same backoff as above, spread by a fifth either way: the first retry lands
        // between 24 and 36 seconds after the failure, the second between 48 and 72, and so
        // on. A hundred triggers that failed on the same outage come back at a hundred
        // different instants instead of all at once.
        .WithRetryPolicy(RetryPolicy.Exponential(
            maxAttempts: 5,
            initialDelay: TimeSpan.FromSeconds(30),
            factor: 2,
            maxDelay: TimeSpan.FromMinutes(10),
            jitter: 0.2)));
});</code></pre>
<p><code>0</code> (기본값)의 지터는 <code>RETRY_POLICY</code> 열의 바이트로 4-argument 하중을 동등합니다.</p>
<blockquote class="warn">
<p>지터 정책이 4.2 이상 노드에 의해 읽을 수 없습니다 비-저장 지터는 정책의 저장 형태로 <code>;j&lt;value&gt;</code> 토큰으로 저장됩니다. 4.1 노드가 파싱할 수 없으며 읽을 수 없는 행을 보고 할 수 없습니다. 혼합 클러스터에서, jitter를 사용하기 전에 각 노드를 4.2롤합니다.</p>
</blockquote>
<p>명시된 정책은 대기를 나열합니다. 목록의 길이는 시도 수이며 마지막 항목은 반복합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // Try again quickly twice, then give the upstream system an hour.
        .WithRetryPolicy(RetryPolicy.Explicit(
            TimeSpan.FromSeconds(10),
            TimeSpan.FromMinutes(1),
            TimeSpan.FromHours(1))));
});</code></pre>
<p><code>MaxAttempts</code>은 첫 번째 실패 후 재채를 계산합니다. <code>Fixed(3, …)</code>는 4 번 실패하는 작업을 실행합니다.</p>
<h2 id="declare-it-on-the-job-or-set-a-default">작업에 Declare를 설명하거나 기본값을 설정한다</h2>
<p>첫 번째 정책은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>주문</th>
<th>설정하기</th>
<th>Applies to</th>
</tr>
</thead>
<tbody><tr>
<td>1. 트리거의 자체</td>
<td><code>.WithRetryPolicy(…)</code></td>
<td>그 트리거</td>
</tr>
<tr>
<td>설명합니다 2. 작업 유형의.</td>
<td><code>[RetryPolicy(…)]</code> 클래스, 기본 클래스 또는 인터페이스</td>
<td>자신의 자신의 정책없이 작업의 트리거</td>
</tr>
<tr>
<td>3. 스케줄러의 기본값</td>
<td><code>q.UseDefaultRetryPolicy(…)</code></td>
<td>트리거와 작업 유형 이름 없음을 트리거</td>
</tr>
<tr>
<td>찾을 수 없습니다.</td>
<td>—</td>
<td>실패한 일을보고, 재발견되지 않습니다.</td>
</tr>
</tbody></table>
<p><code>RetryPolicy.None</code>은 어떤 수준에서 발견되지 않습니다.</p>
<p>재발급이 그것의 부호의 재산인 안전하다는 것을 인지할 때 일에 정책 결정하십시오:</p>
<pre data-lang="csharp"><code>// Five retries, 30s, 1m, 2m, 4m and 8m apart, but never more than ten minutes, for
// every trigger of this job that names no policy of its own.
[RetryPolicy(5, "00:00:30", 2, MaxDelay = "00:10:00")]
public sealed class FeedImportJob : IJob
{
    private readonly IImportService importer;

    public FeedImportJob(IImportService importer)
    {
        this.importer = importer;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await importer.Run(cancellationToken);
    }
}</code></pre>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>정책</th>
</tr>
</thead>
<tbody><tr>
<td><code>[RetryPolicy(3, "00:05:00")]</code></td>
<td><code>RetryPolicy.Fixed(3, …)</code></td>
</tr>
<tr>
<td><code>[RetryPolicy(5, "00:00:30", 2, MaxDelay = "00:10:00", Jitter = 0.2)]</code></td>
<td><code>RetryPolicy.Exponential(…)</code></td>
</tr>
<tr>
<td><code>[RetryPolicy("00:00:10", "00:01:00", "01:00:00")]</code></td>
<td><code>RetryPolicy.Explicit(…)</code></td>
</tr>
<tr>
<td><code>[RetryPolicy(0)]</code></td>
<td><code>RetryPolicy.None</code></td>
</tr>
</tbody></table>
<p>기한은 invariant <code>TimeSpan</code> 문자열입니다. 인수가 정책이 <code>AddJob</code> 및 <code>ScheduleJob</code>가 <code>SchedulerException</code> naming 작업 유형에 실패한 속성입니다.</p>
<p>다른 모든 것에 대한 기본 설정:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Any trigger whose own policy and job type name none: three retries, one minute apart.
    q.UseDefaultRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(1)));
});</code></pre>
<p>작업 유형 또는 그 상속을 끄는 것의 트리거를 옵트십시오:</p>
<pre data-lang="csharp"><code>// Charging a card twice is worse than not charging it: never retried, whatever the
// scheduler's default says.
[RetryPolicy(0)]
public sealed class ChargeCardJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // Never retried, whatever ImportJob declares or the scheduler defaults to.
        .WithRetryPolicy(RetryPolicy.None));
});</code></pre>
<p><strong>이 정책은 작업이 실패했을 때 볼 수 있습니다.</strong> 트리거에 기록되지 않은 것은, 그래서 작업 유형의 정책과 기본 커버 트리거는 그들 앞에 저장, <code>RETRY_POLICY</code> 열은 트리거의 소유를 유지. <code>IJobExecutionContext.RetryPolicy</code>는 발포에 적용된 정책입니다.</p>
<p><strong>노드마다 결정한다.</strong> 노드는 자체 빌드에서 속성을 읽고, 기본 설정에서, 그래서 모든 노드에 동일하게 배치합니다. 4.4 이상 노드는 모두 무시합니다.</p>
<p><strong>수동 실행은 너무 상속.</strong> <code>TriggerJob</code>과 대쉬보드의 실행은 이제 실행하고 자체의 정책 없이 트리거에 다시 실행을 실행하므로 작업 유형의 정책 또는 기본은 그들을 포위합니다. <code>[RetryPolicy(0)]</code> 작업에 그.</p>
<p><strong>복구는 트리거의 정책을 유지합니다.</strong> 죽은 노드를 복구하는 트리거는 실행중인 시도에서 실행된 트리거의 정책에 따라 재향된다. 트리거가 자체의 정책이 없을 때만 상속합니다. 백필의 슬롯은 트리거의 수동 실행이 없습니다. 4.10 이전에 항상 상속되고, 4.9 노드 저장소를 복구하는 것은 여전히 작동합니다. <a href="#/quartz-4.x/tutorial/more-about-jobs">↗ 작업과 JobDetail 자세히 보기</a></p>
<p><code>[RetryPolicy(0)]</code>과 두 번 실행하지 않는 작업을 표시하십시오. 그것은 코드에 살고, 그래서 노드가 그것을 떨어질 수 없습니다. 트리거의 <code>RetryPolicy.None</code>는 트리거를 불릴 때 4.3 노드가 비난하는 저장 값입니다. <code>SendMailJob</code> 및 <code>NativeJob</code>가 수행됩니다.</p>
<blockquote class="warn">
<p>주의 — 트리거에 <code>RetryPolicy.None</code>을 사용하려면 모든 노드가 4.4여야 합니다. <code>None</code>은 <code>none</code>으로 저장됩니다. 4.3 노드는 이 값을 정책 없음으로 해석하므로 동작은 같지만, 트리거를 실행할 때 해당 열을 비웁니다. 이후 4.4 노드에서는 이 트리거가 상위 정책을 상속합니다.</p>
</blockquote>
<h2 id="what-counts-as-a-failure">실패로 어떤 계산</h2>
<p><code>Execute</code>이 아무것도 던질 때 작업이 실패합니다. 구현 또는 주석이 없습니다. 실패하지 마십시오.</p>
<ul>
<li><code>RefireImmediately</code>, <code>UnscheduleFiringTrigger</code> 또는 <code>UnscheduleAllTriggers</code>에 대한 <code>JobExecutionException</code> : 작업의 자신의 결정은 정책에 승리합니다.</li>
<li>스케줄러의 자체 토큰(슈트다운, 중단)에 대한 취소. 노드가 중첩을 파괴하는 경우 <a href="#/quartz-4.x/tutorial/more-about-jobs">RequestsRecovery</a>을 사용하십시오. 종료시 종료된 작업을 종료합니다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">↗ 종료 중지를 수행하는 작업 설명</a></li>
<li>아무것도, 정책이 적용되지 않을 때 (기본값).</li>
</ul>
<p>재발행이 해결되지 않고 반품 할 수없는 실패를 잡을 수 있습니다. 시도 :</p>
<pre data-lang="csharp"><code>public sealed class SelectiveImportJob : IJob
{
    private readonly IImportService importer;
    private readonly ILogger&lt;SelectiveImportJob&gt; logger;

    public SelectiveImportJob(IImportService importer, ILogger&lt;SelectiveImportJob&gt; logger)
    {
        this.importer = importer;
        this.logger = logger;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await importer.Run(cancellationToken);
        }
        catch (TransientImportException)
        {
            // Let it out. Throwing is what asks for a retry, so the trigger's policy takes over.
            throw;
        }
        catch (InvalidOperationException e)
        {
            // A failure no amount of retrying can fix - bad input, not a flaky dependency. Report
            // it and return: the occurrence is over, and the trigger goes back to its ordinary
            // schedule instead of spending its attempts on a certainty.
            logger.LogError(e, "Import cannot succeed for this occurrence and will not be retried");
        }
    }
}</code></pre>
<h2 id="a-job-a-shutdown-stops">종료 중지를 수행하는 작업 설명</h2>
<p>폐쇄의 취소는 실패가 아니라, 정책이 그것을 retries. 4.4에서 지속되는 저장소는 대신 복구를 위해 다시 실행 할 수 있습니다: 작업은 동료의 다음 인수에 다시 실행, 또는이 노드에서 시작. 기본값으로.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // The shutdown asks running jobs to stop, and waits for them.
    q.ConfigureScheduler(options =&gt; options.ShutdownJobInterruption = ShutdownJobInterruption.WhenWaitingForJobs);

    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.ConfigureStore(options =&gt; options.RecoverFiringsCancelledByShutdown = true);
    });

    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly").RequestRecovery());
});

builder.Services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<table>
<thead>
<tr>
<th>무엇</th>
<th>반드시</th>
</tr>
</thead>
<tbody><tr>
<td>저장소안내</td>
<td><code>RecoverFiringsCancelledByShutdown</code> (flat key <code>quartz.jobStore.recoverFiringsCancelledByShutdown</code>)와 Persistent. in-memory 저장소는 다시 손으로 아무것도 없다; 설정은 존재하지 않습니다</td>
</tr>
<tr>
<td>한국어</td>
<td><code>RequestRecovery()</code>, 그리고 그것은 <code>OperationCanceledException</code>를 던지고 중지. 반환 하는 작업은 완료</td>
</tr>
<tr>
<td>예약 취소</td>
<td><a href="#/quartz-4.x/configuration/reference#scheduler">ShutdownJobInterruption</a>을 통해 폐쇄의. <code>Interrupt</code>, <code>InterruptFireInstance</code> 및 <code>[JobTimeout]</code>는 결코 손을 다시</td>
</tr>
</tbody></table>
<p>손 뒤는 무엇을:</p>
<ul>
<li><code>RECOVERING_JOBS</code>에서 복구 트리거를 저장, 완료의 거래에서, 클러스터 복구 충돌 후. 작업은 <code>Recovering</code> 및 <code>RecoveringTriggerKey</code>을 참조하십시오.</li>
<li>재발행 없음: <code>RetryAttempt</code>은 이동하지 않으며, 정책은 상담되지 않습니다.</li>
<li>회복 트리거에 트리거를 기다리고있는 것을 이동하므로 재생의 결과가 해결됩니다. <code>OnSuccess</code> 윤곽은 다시 플레이가 성공하면 <code>OnFailure</code>가 왼쪽으로 실패합니다. 1 샷 트리거를 평소처럼 삭제했습니다.</li>
<li><code>[PersistJobDataAfterExecution]</code>과는 달리 작업의 데이터를 작성하지 않습니다. 재플레이는 취소된 실행에서 시작된 데이터에서 시작합니다.</li>
<li><code>[DisallowConcurrentExecution]</code> 작업의 다른 트리거 및 <code>BufferOne</code> 또는 <code>CancelPrevious</code> 트리거의 보유를 해제하면 완료가됩니다.</li>
<li><code>Cancelled</code> 역사의 행을 복구에 대한 요약 손으로 다시 기록 : 스케줄러가 ran 동안 종료. 로그 이벤트 <code>3054</code> 복구 트리거 이름.</li>
</ul>
<p>재생은 일반 복구 트리거입니다, 충돌 후: 실패 재생은 원래 트리거의 정책에 따라 재생, 취소 실행에서; 참조 Declare 그것은 작업에, 또는 기본 설정. 다시 손을 잡고 원래의 실행의 마커를 유지합니다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">↗ 작업에 Declare를 설명하거나 기본값을 설정한다</a></p>
<p>점포가 닫히는 후 도착 완료는 전날로 거절됩니다. 그것의 방화관절은, 회복은 동료가, 또는 다음 시작에 이 노드가 될 때 일을 재생합니다. 4.3 노드가 설정 무시하고 복구 트리거를 4.4 노드 저장합니다.</p>
<h2 id="what-the-job-sees">작업이 보는 것</h2>
<p><code>IJobExecutionContext.RetryAttempt</code>은 <code>0</code>는 일반 실행와 n의 n의 재원에 있습니다.</p>
<pre data-lang="csharp"><code>public sealed class RetryAwareImportJob : IJob
{
    private readonly IImportService importer;
    private readonly ILogger&lt;RetryAwareImportJob&gt; logger;

    public RetryAwareImportJob(IImportService importer, ILogger&lt;RetryAwareImportJob&gt; logger)
    {
        this.importer = importer;
        this.logger = logger;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        if (context.RetryAttempt &gt; 0)
        {
            logger.LogWarning(
                "Import retry {Attempt} for the occurrence scheduled at {Scheduled}",
                context.RetryAttempt,
                context.ScheduledFireTimeUtc);
        }

        // Throwing anything is what asks for a retry. There is nothing to opt into.
        await importer.Run(cancellationToken);
    }
}</code></pre>
<p><code>ScheduledFireTimeUtc</code>은 모든 재발행과 동일합니다. 재발행이 ran이 아닌 일정을 발생시킵니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> <code>RetryAttempt</code>이 <code>RefireCount</code>가 아닌</p>
<table>
<thead>
<tr>
<th></th>
<th><code>RefireCount</code></th>
<th><code>RetryAttempt</code></th>
</tr>
</thead>
<tbody><tr>
<td>계산</td>
<td>in-process refire 루프의 반복</td>
<td>발생의 반향</td>
</tr>
<tr>
<td>에 뛰기</td>
<td>동일한 컨텍스트 및 스레드; 실행 슬롯은 결코 출시되지 않습니다</td>
<td>신선한 서류</td>
</tr>
<tr>
<td>Delay</td>
<td>아무도</td>
<td>나중에 즉시까지</td>
</tr>
<tr>
<td>천장</td>
<td>아무도</td>
<td>회사연혁</td>
</tr>
<tr>
<td>Persisted</td>
<td>아무 것도</td>
<td>작업 저장소에서; 다시 시작을 살아, 클러스터의 모든 노드에 볼</td>
</tr>
</tbody></table>
<p><code>RefireImmediately</code>은 0 지연 재시입니다. 두 개의 카운터는 독립적입니다.</p>
</blockquote>
<h2 id="when-the-policy-gives-up">정책이 포기할 때</h2>
<p>1. 실행 상황. <code>IJobExecutionContext.Outcome</code>은 실행 종료하는 방법이다; <code>IJobExecutionContext.RetryScheduled</code>는 다른 시도가 다음과 같다. 둘 다 완료 알림 전에 설정된다, 그래서 <code>JobWasExecuted</code> 및 <code>TriggerComplete</code> 그들을 읽을 수 있습니다:</p>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// A job listener that tells an attempt from a verdict, which before 4.2 only a trigger listener
/// could do — and only by comparing an instruction against &lt;c&gt;RetryTrigger&lt;/c&gt;.
/// &lt;/summary&gt;
public sealed class OutcomeReadingListener : IJobListener
{
    private readonly ILogger&lt;OutcomeReadingListener&gt; logger;

    public OutcomeReadingListener(ILogger&lt;OutcomeReadingListener&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask JobWasExecuted(
        IJobExecutionContext context,
        JobExecutionException? jobException,
        CancellationToken cancellationToken = default)
    {
        if (context.Outcome == ExecutionOutcome.Failed &amp;&amp; !context.RetryScheduled)
        {
            logger.LogError("{Job} failed for the last time", context.JobDetail.Key);
        }

        return default;
    }
}</code></pre>
<p>threw가 <code>ExecutionOutcome.Failed</code>인지 여부 또는 자극되지 않는 작업; <code>RetryScheduled</code>는 발생이 완료되는지 여부를 말한다.</p>
<p><strong>2. ITriggerListener.TriggerRetriesExhausted</strong>, 발생 당 한 번 제기, <code>JobWasExecuted</code>와 <code>TriggerComplete</code> 사이, 정책이 적용 될 때, 작업 threw, 및 시도는 다음과 같이:</p>
<ul>
<li>정책의 시도를 보냈다..</li>
<li>방의 부족으로 재부는 쇠퇴했다 : 그것은 다음 발생의 두 번째 내에서 착륙 할 것, 트리거의 끝 시간 후, 또는 기존 시간의 끝을 과거 (규정), 그래서 시도는 왼쪽. 트리거의 자신의 정책의 밑에만: 아래에 경고를 보십시오; <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#the-rules-worth-knowing">↗ 알고있는 규칙</a></li>
<li><code>UnscheduleFiringTrigger</code> 또는 <code>UnscheduleAllTriggers</code>에 대한 작업의 <code>JobExecutionException</code> 요청, 그래서 재 시도하지 않았다.</li>
</ul>
<p><code>context.RetryPolicy.MaxAttempts</code>에 대한 <code>context.RetryAttempt</code>과 <code>TriggerComplete</code>의 지시를 밝히십시오.</p>
<blockquote class="warn">
<p>방이 없는 상속 정책은 <code>[RetryPolicy]</code>의 작업 유형과 스케줄러의 기본을 사용하지 않고 트리거의 일정을 알 수 없습니다. 그 중 하나가 재부에 방을 나타낼 때, 발생은 조용히 정착 : <code>TriggerRetriesExhausted</code>, <code>quartz.trigger.retries_exhausted</code> 카운트 없음, 일시 중지 없음, 만 디버그 이벤트 <code>1062</code>. 5 분 미만의 기본이 결코 재발하지 않고 보고하지 않습니다. 그런 트리거를 갖는 것은 그 일정이나 <code>RetryPolicy.None</code>에 맞는 것의 정책을 제시합니다. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">↗ retries가 실행될 때 Pausing</a></p>
</blockquote>
<p><code>TriggerBase.ExecutionComplete</code>을 완료 한 트리거 만 상속 정책에 적용. <code>TriggerBase</code>에서 파생되지 않는 자신의 트리거, 또는베이스를 호출하지 않고 <code>ExecutionComplete</code>를 오버라이드, 혼자 자신의 정책에 의해보고.</p>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// Raises an alert when an occurrence has run out of retries, and says nothing while it is still
/// trying.
/// &lt;/summary&gt;
public sealed class GaveUpListener : ITriggerListener
{
    private readonly ILogger&lt;GaveUpListener&gt; logger;

    public GaveUpListener(ILogger&lt;GaveUpListener&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask TriggerRetriesExhausted(
        ITrigger trigger,
        IJobExecutionContext context,
        JobExecutionException exception,
        CancellationToken cancellationToken = default)
    {
        // context.RetryAttempt is how many retries this occurrence spent before giving up, and
        // context.RetryScheduled is false: there is no further attempt coming.
        logger.LogError(
            exception,
            "{Job} gave up after {Attempts} retries; the occurrence scheduled for {Scheduled} never succeeded",
            context.JobDetail.Key,
            context.RetryAttempt,
            context.ScheduledFireTimeUtc);

        return default;
    }
}</code></pre>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddTriggerListener&lt;GaveUpListener&gt;(Matchers.AllTriggers());
});</code></pre>
<p>정책이 적용되지 않을 때 결코 제기하지 않고, 불법 행위, vetoed 또는 성공적인 피링, 또는 <code>RefireImmediately</code>은 실행를 종료 한 것보다 다른 것을 실행. 기본 인터페이스 멤버이므로, 4.0 또는 4.1에 쓰인 리스너는 변경되지 않습니다.</p>
<p>3. 실행 기록. 각 행은 <code>RetryAttempt</code>와 <code>RetryScheduled</code>를 나릅니다. <code>RetryScheduled</code> false를 가진 실패한 행은 <code>ExecutionHistoryQuery.FailedFinally</code> (HTTP API: <code>failedFinally</code> <code>GET …/history/executions</code>)에 의해 선정된 최종 실패입니다. <code>Succeeded</code> 혼자 할 수 없습니다 : 세 개의 정책은 4 개의 실패 행을 1 개의 악한 밤.</p>
<p>대쉬보드의 역사 페이지는 실패(retrying) 또는 실패를 보여줍니다. 아웃컴 필터의 저장소 옵션이 끝난 후 실패한 후 실패한 후, 다시 버튼을 실행할 수 있습니다(작동 로그에 기록; 읽기 전용).</p>
<p>4. 대신 트리거를 일시 중지합니다. 4.3에서 <code>q.PauseTriggerWhenRetriesExhausted()</code>은 트리거를 포기하고, 예외의 메시지와 함께, 누군가가 그것을 재시작 할 때까지. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">retries가 실행될 때 Pausing</a>를 보십시오.</p>
<h2 id="the-rules-worth-knowing">알고있는 규칙</h2>
<p><strong>재발은 트리거의 다음 발생을 방해하지 않습니다.</strong> 그 중 하나가 착륙하거나 두 번째 안에 다음 실행 시간이 떨어졌다 : 90 분 대기 시간의 트리거는 결코 다시 자극되지 않습니다. <code>EndTimeUtc</code> 또는 달력의 끝 (전반 대기는 <code>DateTimeOffset</code>)를 지나서 예정된 재기입니다. 발생은 종료되고 일정은 계속됩니다.</p>
<p>재기 구부리는 아무것도: <code>SimpleTrigger</code> 반복 조사 없음, 재발 <code>COUNT</code> 구멍 또는 <code>TimesTriggered</code>. 그 후 일정은 실패 없이 거기 거기 1개 있습니다.</p>
<p>시도를 실행하는 것은 오류가 아닙니다. 트리거는 <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">PauseTriggerWhenRetriesExhausted()</a>가 그것을 일시 중지하지 않는 <code>TriggerState.Error</code>에 대한 시도 재설정으로 일정을 반환합니다.</p>
<p>놓은 재기는 일반 불입니다. 트리거의 불 명령은 결정하고, 시도는 그것의 발생으로 명확합니다. 분리 된 재기 - 미화 정책이 없습니다.</p>
<h2 id="changing-a-policy-on-a-stored-trigger">저장 된 트리거에 대한 정책을 변경</h2>
<p><code>UpdateTriggerDetails</code>는 재조정 없이 정책을 변경합니다:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "imports"),
    new TriggerDetailsUpdate().WithRetryPolicy(RetryPolicy.Fixed(5, TimeSpan.FromMinutes(2))),
    cancellationToken);</code></pre>
<p><code>RetryPolicy.None</code> 정지:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "imports"),
    new TriggerDetailsUpdate().WithRetryPolicy(RetryPolicy.None),
    cancellationToken);</code></pre>
<p><code>null</code>는 트리거의 자신의 정책을 제거하므로 작업 유형의 또는 스케줄러의 기본을 상속합니다. 도 없으면, 그것은 또한 retries를 중지합니다.</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "imports"),
    new TriggerDetailsUpdate().WithRetryPolicy(null),
    cancellationToken);</code></pre>
<p>변경은 다음 실패에서 적용됩니다. 보류는 시간을 유지. 시도는 설정할 수 없습니다 : 그것은 비행의 발생에 속합니다.</p>
<h2 id="watching-it-happen">그것을 볼 수 있습니다</h2>
<ul>
<li>미터 <code>quartz.trigger.retry</code>: 각 계획된 재기, 표를 가진 스케줄러, 트리거 그룹 및 실행 그룹 (<code>quartz.trigger.misfire</code>로 동일한 꼬리표).</li>
<li>미터 <code>quartz.trigger.retries_exhausted</code>: 각 발생은, 동일한 태그를 준. 두 가지 비교하여 정책이 아무것도 얻을 수 있습니다.</li>
<li>로그 이벤트 <code>1056</code> (<code>Information</code>) : 트리거, 시도 및 재발견. <code>1057</code> : 포기 된 발생, 지출 시도, 마지막 예외.</li>
<li><code>ITriggerListener.TriggerComplete</code> <code>SchedulerInstruction.RetryTrigger</code>, <code>ITriggerListener.TriggerRetriesExhausted</code>를 한 번에 한 번 발생하면 포기합니다.</li>
<li><code>QRTZ_TRIGGERS</code> 열: <code>RETRY_POLICY</code> (그것의 저장한 끈 모양, <code>none</code>, 또는 그것을 상속할 때 트리거의 자신의 정책) 및 <code>RETRY_ATTEMPT</code> (현재 발생의 금지, 어느것이건 정책 적용하십시오). 두 쿼리; 대쉬보드의 트리거 페이지에서 표시.</li>
<li><code>QRTZ_EXECUTION_HISTORY</code>, 역사는 데이터베이스에 있습니다 : <code>RETRY_ATTEMPT</code> 및 <code>RETRY_SCHEDULED</code> 행 당.</li>
</ul>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>더 알아보기 Triggers - 불 지침, 우선 및 달력 <a href="#/quartz-4.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></li>
<li>재조합 작업 — 라이브 일정 변경, 과 오류의 트리거 복구 <a href="#/quartz-4.x/how-tos/rescheduling-jobs">↗ 작업 일정 변경</a></li>
<li>Reason과 함께 패싱 — retries가 밖으로 ran를 쫓아 <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">↗ 사유를 기록하며 일시 중지하기</a></li>
</ul>
`,
  en: `<p>A <strong>retry policy</strong> says how many times, and how far apart, the scheduler re-fires a trigger when its job
fails. With a policy set, a job that throws is retried and one that succeeds is not. The policy is the
trigger's own, its job type's or the scheduler's default: see
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">Declare it on the job, or set a default</a>.</p>
<h2 id="give-the-trigger-a-policy">Give the trigger a policy</h2>
<p>There are exactly three kinds: fixed, exponential and explicit. A fixed policy waits the same time
between retries:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // Three retries, five minutes apart, after a failure.
        .WithRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(5))));
});</code></pre>
<p>An exponential policy backs off, optionally up to a ceiling:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // 30s, 1m, 2m, 4m, 8m — but never longer than ten minutes.
        .WithRetryPolicy(RetryPolicy.Exponential(
            maxAttempts: 5,
            initialDelay: TimeSpan.FromSeconds(30),
            factor: 2,
            maxDelay: TimeSpan.FromMinutes(10))));
});</code></pre>
<p>An exponential policy can be <strong>jittered</strong>, so triggers that failed together do not return together. Each
wait is multiplied by a value drawn uniformly from <code>[1 - jitter, 1 + jitter]</code>, still bounded by the ceiling:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // The same backoff as above, spread by a fifth either way: the first retry lands
        // between 24 and 36 seconds after the failure, the second between 48 and 72, and so
        // on. A hundred triggers that failed on the same outage come back at a hundred
        // different instants instead of all at once.
        .WithRetryPolicy(RetryPolicy.Exponential(
            maxAttempts: 5,
            initialDelay: TimeSpan.FromSeconds(30),
            factor: 2,
            maxDelay: TimeSpan.FromMinutes(10),
            jitter: 0.2)));
});</code></pre>
<p>A jitter of <code>0</code> (the default) equals the four-argument overload, down to the bytes in the <code>RETRY_POLICY</code>
column.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  A jittered policy is not readable by a node older than 4.2
A non-zero jitter is stored as a <code>;j&lt;value&gt;</code> token appended to the policy's stored form. A 4.1 node cannot
parse it and reports the row as unreadable. In a mixed cluster, roll every node to 4.2 before using jitter.</p>
</blockquote>
<p>An explicit policy lists the waits; the list's length is the number of attempts, and its last entry
repeats:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // Try again quickly twice, then give the upstream system an hour.
        .WithRetryPolicy(RetryPolicy.Explicit(
            TimeSpan.FromSeconds(10),
            TimeSpan.FromMinutes(1),
            TimeSpan.FromHours(1))));
});</code></pre>
<p><code>MaxAttempts</code> counts retries <em>after</em> the first failure: <code>Fixed(3, …)</code> runs a job that keeps failing four
times.</p>
<h2 id="declare-it-on-the-job-or-set-a-default">Declare it on the job, or set a default</h2>
<p>The first policy found applies:</p>
<table>
<thead>
<tr>
<th>Order</th>
<th>Set with</th>
<th>Applies to</th>
</tr>
</thead>
<tbody><tr>
<td>1. The trigger's own</td>
<td><code>.WithRetryPolicy(…)</code></td>
<td>that trigger</td>
</tr>
<tr>
<td>2. The job type's</td>
<td><code>[RetryPolicy(…)]</code> on the class, a base class or an interface</td>
<td>the job's triggers with no policy of their own</td>
</tr>
<tr>
<td>3. The scheduler's default</td>
<td><code>q.UseDefaultRetryPolicy(…)</code></td>
<td>triggers whose trigger and job type name none</td>
</tr>
<tr>
<td>None found</td>
<td>—</td>
<td>a failed job is reported, not retried</td>
</tr>
</tbody></table>
<p><code>RetryPolicy.None</code> found at any level means no retry.</p>
<p>Declare the policy on the job when whether it is safe to retry is a property of its code:</p>
<pre data-lang="csharp"><code>// Five retries, 30s, 1m, 2m, 4m and 8m apart, but never more than ten minutes, for
// every trigger of this job that names no policy of its own.
[RetryPolicy(5, "00:00:30", 2, MaxDelay = "00:10:00")]
public sealed class FeedImportJob : IJob
{
    private readonly IImportService importer;

    public FeedImportJob(IImportService importer)
    {
        this.importer = importer;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await importer.Run(cancellationToken);
    }
}</code></pre>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Policy</th>
</tr>
</thead>
<tbody><tr>
<td><code>[RetryPolicy(3, "00:05:00")]</code></td>
<td><code>RetryPolicy.Fixed(3, …)</code></td>
</tr>
<tr>
<td><code>[RetryPolicy(5, "00:00:30", 2, MaxDelay = "00:10:00", Jitter = 0.2)]</code></td>
<td><code>RetryPolicy.Exponential(…)</code></td>
</tr>
<tr>
<td><code>[RetryPolicy("00:00:10", "00:01:00", "01:00:00")]</code></td>
<td><code>RetryPolicy.Explicit(…)</code></td>
</tr>
<tr>
<td><code>[RetryPolicy(0)]</code></td>
<td><code>RetryPolicy.None</code></td>
</tr>
</tbody></table>
<p>Durations are invariant <code>TimeSpan</code> strings. An attribute whose arguments are not a policy fails
<code>AddJob</code> and <code>ScheduleJob</code> with a <code>SchedulerException</code> naming the job type.</p>
<p>Set a default for everything else:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Any trigger whose own policy and job type name none: three retries, one minute apart.
    q.UseDefaultRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(1)));
});</code></pre>
<p>Opt a job type or a trigger out of what it would inherit:</p>
<pre data-lang="csharp"><code>// Charging a card twice is worse than not charging it: never retried, whatever the
// scheduler's default says.
[RetryPolicy(0)]
public sealed class ChargeCardJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;ImportJob&gt;(t =&gt; t
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?")
        // Never retried, whatever ImportJob declares or the scheduler defaults to.
        .WithRetryPolicy(RetryPolicy.None));
});</code></pre>
<p><strong>The policy is looked up when the job fails.</strong> Nothing is written to the trigger, so the job type's policy
and the default cover triggers stored before them, and the <code>RETRY_POLICY</code> column stays the trigger's own.
<code>IJobExecutionContext.RetryPolicy</code> is the policy that applies to a firing.</p>
<p><strong>Every node decides for itself.</strong> A node reads the attribute from its own build and the default from its
own configuration, so deploy the same on every node. A node older than 4.4 ignores both.</p>
<p><strong>Manual runs inherit too.</strong> <code>TriggerJob</code> and the dashboard's <em>Run now</em> and <em>Run again</em> fire on a trigger with
no policy of its own, so the job type's policy or the default retries them. <code>[RetryPolicy(0)]</code> on the job stops
that.</p>
<p><strong>Recovery keeps the trigger's policy.</strong> The trigger that <a href="#/quartz-4.x/tutorial/more-about-jobs">recovers</a> a job a
dead node was running is retried under the policy of the trigger that fired, from the attempt that firing was.
It inherits only when that trigger has no policy of its own: a backfill's slot has its trigger's, a manual run
none. Before 4.10 it always inherited, and a recovery a 4.9 node stores still does.</p>
<p><strong>Mark a job that must not run twice with <code>[RetryPolicy(0)]</code>.</strong> It lives in code, so no node can drop it. A
trigger's <code>RetryPolicy.None</code> is a stored value, which a 4.3 node empties when it fires the trigger.
<code>SendMailJob</code> and <code>NativeJob</code> carry it.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  RetryPolicy.None on a trigger needs every node on 4.4
<code>None</code> is stored as <code>none</code>. A 4.3 node reads it as no policy, which means the same there, but writes the
column back empty when it fires the trigger. The trigger then inherits on a 4.4 node.</p>
</blockquote>
<h2 id="what-counts-as-a-failure">What counts as a failure</h2>
<p>A job fails when <code>Execute</code> throws anything; there is nothing to implement or annotate. Not failures:</p>
<ul>
<li>A <code>JobExecutionException</code> asking for <code>RefireImmediately</code>, <code>UnscheduleFiringTrigger</code> or
<code>UnscheduleAllTriggers</code>: the job's own decision wins over the policy.</li>
<li>A cancellation on the scheduler's own token (shutdown, interrupt). For a node vanishing mid-execution, use
<a href="#/quartz-4.x/tutorial/more-about-jobs"><code>RequestsRecovery</code></a>; for a shutdown, see
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">A job a shutdown stops</a>.</li>
<li>Anything, when no policy applies (the default).</li>
</ul>
<p>A job can catch a failure that retrying cannot fix and return, saving its attempts:</p>
<pre data-lang="csharp"><code>public sealed class SelectiveImportJob : IJob
{
    private readonly IImportService importer;
    private readonly ILogger&lt;SelectiveImportJob&gt; logger;

    public SelectiveImportJob(IImportService importer, ILogger&lt;SelectiveImportJob&gt; logger)
    {
        this.importer = importer;
        this.logger = logger;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await importer.Run(cancellationToken);
        }
        catch (TransientImportException)
        {
            // Let it out. Throwing is what asks for a retry, so the trigger's policy takes over.
            throw;
        }
        catch (InvalidOperationException e)
        {
            // A failure no amount of retrying can fix - bad input, not a flaky dependency. Report
            // it and return: the occurrence is over, and the trigger goes back to its ordinary
            // schedule instead of spending its attempts on a certainty.
            logger.LogError(e, "Import cannot succeed for this occurrence and will not be retried");
        }
    }
}</code></pre>
<h2 id="a-job-a-shutdown-stops">A job a shutdown stops</h2>
<p>A shutdown's cancellation is not a failure, so no policy retries it. From 4.4 a persistent store can hand
the firing back for recovery instead: the job runs again on a peer's next acquisition, or on this node when
it starts. Off by default.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // The shutdown asks running jobs to stop, and waits for them.
    q.ConfigureScheduler(options =&gt; options.ShutdownJobInterruption = ShutdownJobInterruption.WhenWaitingForJobs);

    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.ConfigureStore(options =&gt; options.RecoverFiringsCancelledByShutdown = true);
    });

    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly").RequestRecovery());
});

builder.Services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<table>
<thead>
<tr>
<th>What</th>
<th>Must be</th>
</tr>
</thead>
<tbody><tr>
<td>The store</td>
<td>Persistent, with <code>RecoverFiringsCancelledByShutdown</code> (flat key <code>quartz.jobStore.recoverFiringsCancelledByShutdown</code>). The in-memory store has nothing to hand back to; the setting does not exist there</td>
</tr>
<tr>
<td>The job</td>
<td><code>RequestRecovery()</code>, and it stops by throwing <code>OperationCanceledException</code>. A job that returns has finished</td>
</tr>
<tr>
<td>The cancellation</td>
<td>The shutdown's, through <a href="#/quartz-4.x/configuration/reference#scheduler"><code>ShutdownJobInterruption</code></a>. <code>Interrupt</code>, <code>InterruptFireInstance</code> and <code>[JobTimeout]</code> never hand back</td>
</tr>
</tbody></table>
<p>What a hand-back does:</p>
<ul>
<li>Stores a recovery trigger in <code>RECOVERING_JOBS</code>, in the completion's transaction, as cluster recovery does
after a crash. The job sees <code>Recovering</code> and <code>RecoveringTriggerKey</code>.</li>
<li>Counts no retry: <code>RetryAttempt</code> does not move, and the policy is not consulted.</li>
<li>Moves what awaits the trigger onto the recovery trigger, so the replay's outcome settles it: an
<code>OnSuccess</code> continuation runs once the replay succeeds, an <code>OnFailure</code> one once it fails with no retry
left. A spent one-shot trigger is deleted as usual.</li>
<li>Does not write the job's data, even with <code>[PersistJobDataAfterExecution]</code>: the replay starts from the data
the cancelled run started with.</li>
<li>Releases a <code>[DisallowConcurrentExecution]</code> job's other triggers, and a <code>BufferOne</code> or <code>CancelPrevious</code>
trigger's hold, as any completion does.</li>
<li>Records a <code>Cancelled</code> history row with the summary <em>Handed back for recovery: the scheduler shut down
while it ran.</em> Log event <code>3054</code> names the recovery trigger.</li>
</ul>
<p>The replay is an ordinary recovery trigger, as after a crash: a failed replay is retried under the original
trigger's policy, from the attempt the cancelled firing was; see
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">Declare it on the job, or set a default</a>. Handed back again, it
keeps the markers of the original firing.</p>
<p>A completion that arrives after the store has closed is refused, as before. Its fired-trigger row stays, and
recovery replays the job when a peer, or this node at its next start, recovers it. A 4.3 node ignores the
setting, and fires a recovery trigger a 4.4 node stored.</p>
<h2 id="what-the-job-sees">What the job sees</h2>
<p><code>IJobExecutionContext.RetryAttempt</code> is <code>0</code> on a regular fire and <em>n</em> on the <em>n</em>-th retry:</p>
<pre data-lang="csharp"><code>public sealed class RetryAwareImportJob : IJob
{
    private readonly IImportService importer;
    private readonly ILogger&lt;RetryAwareImportJob&gt; logger;

    public RetryAwareImportJob(IImportService importer, ILogger&lt;RetryAwareImportJob&gt; logger)
    {
        this.importer = importer;
        this.logger = logger;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        if (context.RetryAttempt &gt; 0)
        {
            logger.LogWarning(
                "Import retry {Attempt} for the occurrence scheduled at {Scheduled}",
                context.RetryAttempt,
                context.ScheduledFireTimeUtc);
        }

        // Throwing anything is what asks for a retry. There is nothing to opt into.
        await importer.Run(cancellationToken);
    }
}</code></pre>
<p><code>ScheduledFireTimeUtc</code> is the same on every retry: the occurrence the schedule called for, not when the retry
ran.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  RetryAttempt is not RefireCount</p>
<table>
<thead>
<tr>
<th></th>
<th><code>RefireCount</code></th>
<th><code>RetryAttempt</code></th>
</tr>
</thead>
<tbody><tr>
<td>Counts</td>
<td>iterations of the in-process refire loop</td>
<td>retries of an occurrence</td>
</tr>
<tr>
<td>Runs in</td>
<td>the same context and thread; the execution slot is never released</td>
<td>a fresh firing</td>
</tr>
<tr>
<td>Delay</td>
<td>none</td>
<td>until a later instant</td>
</tr>
<tr>
<td>Ceiling</td>
<td>none</td>
<td>the policy</td>
</tr>
<tr>
<td>Persisted</td>
<td>no</td>
<td>in the job store; survives a restart, visible to every node in a cluster</td>
</tr>
</tbody></table>
<p><strong><code>RefireImmediately</code> is not a zero-delay retry</strong>; the two counters are independent.</p>
</blockquote>
<h2 id="when-the-policy-gives-up">When the policy gives up</h2>
<p><strong>1. The execution context.</strong> <code>IJobExecutionContext.Outcome</code> is how the firing ended;
<code>IJobExecutionContext.RetryScheduled</code> is whether another attempt follows. Both are set before completion
notifications, so <code>JobWasExecuted</code> and <code>TriggerComplete</code> can read them:</p>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// A job listener that tells an attempt from a verdict, which before 4.2 only a trigger listener
/// could do — and only by comparing an instruction against &lt;c&gt;RetryTrigger&lt;/c&gt;.
/// &lt;/summary&gt;
public sealed class OutcomeReadingListener : IJobListener
{
    private readonly ILogger&lt;OutcomeReadingListener&gt; logger;

    public OutcomeReadingListener(ILogger&lt;OutcomeReadingListener&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask JobWasExecuted(
        IJobExecutionContext context,
        JobExecutionException? jobException,
        CancellationToken cancellationToken = default)
    {
        if (context.Outcome == ExecutionOutcome.Failed &amp;&amp; !context.RetryScheduled)
        {
            logger.LogError("{Job} failed for the last time", context.JobDetail.Key);
        }

        return default;
    }
}</code></pre>
<p>A job that threw is <code>ExecutionOutcome.Failed</code> whether or not it will be retried; <code>RetryScheduled</code> says
whether the occurrence is finished.</p>
<p><strong>2. <code>ITriggerListener.TriggerRetriesExhausted</code></strong>, raised once per occurrence, between <code>JobWasExecuted</code> and
<code>TriggerComplete</code>, when a policy applies, the job threw, and no attempt follows because:</p>
<ul>
<li>the policy's attempts are <strong>spent</strong>;</li>
<li>a retry was <strong>declined for lack of room</strong>: it would land at or within a second of the next occurrence,
after the trigger's end time, or past the end of representable time (<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#the-rules-worth-knowing">the rules</a>),
so attempts are left. Only under the trigger's own policy: see the warning below;</li>
<li>the job's <code>JobExecutionException</code> asked for <strong><code>UnscheduleFiringTrigger</code> or <code>UnscheduleAllTriggers</code></strong>, so no
retry was attempted.</li>
</ul>
<p>Tell them apart with <code>context.RetryAttempt</code> against <code>context.RetryPolicy.MaxAttempts</code>, and
<code>TriggerComplete</code>'s instruction.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  An inherited policy with no room is not exhausted
A job type's <code>[RetryPolicy]</code> and the scheduler's default are chosen without knowing a trigger's schedule. When
one of them leaves no room for a retry, the occurrence settles quietly: no <code>TriggerRetriesExhausted</code>, no
<code>quartz.trigger.retries_exhausted</code> count, no <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">pause</a>,
only debug event <code>1062</code>. A minutely trigger under a five-minute default is never retried and never reported.
Give such a trigger a policy of its own that fits its schedule, or <code>RetryPolicy.None</code>.</p>
</blockquote>
<p>Only a trigger whose completion <code>TriggerBase.ExecutionComplete</code> decides applies an inherited policy. A trigger
of your own that does not derive from <code>TriggerBase</code>, or overrides <code>ExecutionComplete</code> without calling the base,
is reported by its own policy alone.</p>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// Raises an alert when an occurrence has run out of retries, and says nothing while it is still
/// trying.
/// &lt;/summary&gt;
public sealed class GaveUpListener : ITriggerListener
{
    private readonly ILogger&lt;GaveUpListener&gt; logger;

    public GaveUpListener(ILogger&lt;GaveUpListener&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask TriggerRetriesExhausted(
        ITrigger trigger,
        IJobExecutionContext context,
        JobExecutionException exception,
        CancellationToken cancellationToken = default)
    {
        // context.RetryAttempt is how many retries this occurrence spent before giving up, and
        // context.RetryScheduled is false: there is no further attempt coming.
        logger.LogError(
            exception,
            "{Job} gave up after {Attempts} retries; the occurrence scheduled for {Scheduled} never succeeded",
            context.JobDetail.Key,
            context.RetryAttempt,
            context.ScheduledFireTimeUtc);

        return default;
    }
}</code></pre>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddTriggerListener&lt;GaveUpListener&gt;(Matchers.AllTriggers());
});</code></pre>
<p>Never raised when <strong>no</strong> policy applies, nor for a failure being retried, a cancelled, vetoed or successful
firing, or a <code>RefireImmediately</code> run other than the one that ends the firing. It is a default interface
member, so listeners written for 4.0 or 4.1 are unchanged.</p>
<p><strong>3. The execution history.</strong> Each row carries <code>RetryAttempt</code> and <code>RetryScheduled</code>. A failed row with
<code>RetryScheduled</code> false is a <em>final</em> failure, selected by <code>ExecutionHistoryQuery.FailedFinally</code> (HTTP API:
<code>failedFinally</code> on <code>GET …/history/executions</code>). <code>Succeeded</code> alone cannot do this: a policy of three writes
four failed rows for one bad night.</p>
<p>The dashboard's <strong>History</strong> page shows <em>Failed (retrying)</em> or <em>Failed</em>, has a <em>Failed after retries</em> option
in its <strong>Outcome</strong> filter, and gives a final failure a <strong>Run again</strong> button (recorded in the action log;
absent when read-only).</p>
<p><strong>4. Pause the trigger instead.</strong> From 4.3, <code>q.PauseTriggerWhenRetriesExhausted()</code> pauses a trigger that
gives up, with the exception's message as the reason, until someone resumes it. See
<a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">Pausing when retries run out</a>.</p>
<h2 id="the-rules-worth-knowing">The rules worth knowing</h2>
<p><strong>A retry never displaces the trigger's next occurrence.</strong> One that would land at, or within a second of,
the next fire time is dropped: an hourly trigger with a 90-minute wait is never retried. Nor is a retry
scheduled past <code>EndTimeUtc</code> or the end of the calendar (an exponential wait can outgrow <code>DateTimeOffset</code>).
The occurrence ends and the schedule continues.</p>
<p><strong>A retry burns nothing</strong>: no <code>SimpleTrigger</code> repeat count, recurrence <code>COUNT</code> slot or <code>TimesTriggered</code>. The
schedule afterwards is the one there would have been without the failure.</p>
<p><strong>Running out of attempts is not an error.</strong> The trigger returns to its schedule with the attempt reset, not
to <code>TriggerState.Error</code>, unless <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out"><code>PauseTriggerWhenRetriesExhausted()</code></a>
pauses it.</p>
<p><strong>A missed retry is an ordinary misfire.</strong> The trigger's misfire instruction decides, and the attempt is
cleared with its occurrence. There is no separate retry-misfire policy.</p>
<h2 id="changing-a-policy-on-a-stored-trigger">Changing a policy on a stored trigger</h2>
<p><code>UpdateTriggerDetails</code> changes the policy without rescheduling:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "imports"),
    new TriggerDetailsUpdate().WithRetryPolicy(RetryPolicy.Fixed(5, TimeSpan.FromMinutes(2))),
    cancellationToken);</code></pre>
<p><code>RetryPolicy.None</code> stops retries:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "imports"),
    new TriggerDetailsUpdate().WithRetryPolicy(RetryPolicy.None),
    cancellationToken);</code></pre>
<p><code>null</code> removes the trigger's own policy, so it inherits its job type's or the scheduler's default. With
neither, that also stops retries:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "imports"),
    new TriggerDetailsUpdate().WithRetryPolicy(null),
    cancellationToken);</code></pre>
<p>The change applies from the next failure; a pending retry keeps its time. The <em>attempt</em> cannot be set: it
belongs to the occurrence in flight.</p>
<h2 id="watching-it-happen">Watching it happen</h2>
<ul>
<li>Meter <code>quartz.trigger.retry</code>: each scheduled retry, tagged with scheduler, trigger group and execution
group (the same tags as <code>quartz.trigger.misfire</code>).</li>
<li>Meter <code>quartz.trigger.retries_exhausted</code>: each occurrence that gave up, same tags. Compare the two to see
where a policy gains nothing.</li>
<li>Log event <code>1056</code> (<code>Information</code>): trigger, attempt and retry instant. <code>1057</code>: the occurrence that gave up,
attempts spent, and the last exception.</li>
<li><code>ITriggerListener.TriggerComplete</code> with <code>SchedulerInstruction.RetryTrigger</code>, and
<code>ITriggerListener.TriggerRetriesExhausted</code> once per occurrence that gives up.</li>
<li><code>QRTZ_TRIGGERS</code> columns: <code>RETRY_POLICY</code> (the trigger's own policy in its stored string form, <code>none</code>, or
empty when it inherits) and <code>RETRY_ATTEMPT</code> (progress of the current occurrence, whichever policy applies).
Both queryable; shown on the dashboard's trigger page.</li>
<li><code>QRTZ_EXECUTION_HISTORY</code>, where history is in the database: <code>RETRY_ATTEMPT</code> and <code>RETRY_SCHEDULED</code> per row.</li>
</ul>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/more-about-triggers">More About Triggers</a> — misfire instructions, priorities and calendars</li>
<li><a href="#/quartz-4.x/how-tos/rescheduling-jobs">Rescheduling Jobs</a> — changing a live schedule, and recovering a trigger in error</li>
<li><a href="#/quartz-4.x/how-tos/pausing-with-a-reason">Pausing with a Reason</a> — pausing a trigger whose retries ran out</li>
</ul>
`
})
