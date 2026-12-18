// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/one-off-job", {
  ko: `<p>한 번 일을 실행하려면, 이제 또는 선택한 시간에 저장 작업을 트리거하거나 현장에 내장 된 작업과 트리거를 일정.</p>
<h2 id="a-job-registered-ahead-of-time-triggered-on-demand">처음 등록 된 작업, 수요에 트리거</h2>
<p>시작 작업 등록:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;AnExampleJob&gt;(j =&gt; j
        .WithIdentity("name", "group")
        .StoreDurably());
});</code></pre>
<p><code>StoreDurably()</code>은 저장소에서 트리거없이 일을 유지; 그렇지 않으면 아무도 없을 때 삭제됩니다.</p>
<p>스케줄러와 어디에서나 트리거. <code>TriggerJob</code>는 한 번 실행을 떼어 내고, 즉시, 그리고 뒤에 아무것도 나타날 수 있습니다.</p>
<pre data-lang="csharp"><code>public async ValueTask RunNow(IScheduler scheduler, CancellationToken cancellationToken)
{
    await scheduler.TriggerJob(new JobKey("name", "group"), cancellationToken: cancellationToken);
}</code></pre>
<p><code>JobDataMap</code>은 이 회계에 대한 작업의 데이터에 병합됩니다.</p>
<pre data-lang="csharp"><code>public async ValueTask RunNow(IScheduler scheduler, string customer, CancellationToken cancellationToken)
{
    JobDataMap data = new() { { "CustomerId", customer } };
    await scheduler.TriggerJob(new JobKey("name", "group"), data, cancellationToken);
}</code></pre>
<p>시작에 등록하지 않는 작업의 경우, <code>AddJob</code>을 사용하십시오.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;AnExampleJob&gt;()
    .WithIdentity("name", "group")
    .StoreDurably()
    .Build();

await scheduler.AddJob(job, new AddJobOptions { Replace = true }, cancellationToken);</code></pre>
<ul>
<li><code>Replace</code>은 촬영 이름을 다시 등록 할 수 있습니다. 전화가 <code>ObjectAlreadyExistsException</code>를 던지지지지 않고.</li>
<li><code>StoreNonDurableWhileAwaitingScheduling</code>는 트리거없이 비 튼튼한 일을 저장하고, 하나를 기대. 트리거가 도착하면 작업이 일반적, 그것을 가지고 트리거가 왼쪽이 없을 때 삭제됩니다.</li>
</ul>
<h2 id="a-job-and-a-trigger-built-on-the-spot">작업과 트리거가 자리에 내장되어 있습니다</h2>
<pre data-lang="csharp"><code>public async ValueTask ScheduleOnce(IScheduler scheduler, CancellationToken cancellationToken)
{
    IJobDetail job = JobBuilder.Create&lt;AnExampleJob&gt;()
        .WithIdentity("name", "group")
        .Build();

    ITrigger trigger = TriggerBuilder.Create()
        .WithIdentity("name", "group")
        .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
        .Build();

    await scheduler.ScheduleJob(job, trigger, cancellationToken: cancellationToken);
}</code></pre>
<p><code>StoreDurably()</code>: 트리거가 실행을 앓고있는 두 번 제거하고 아무것도하지 않습니다.</p>
<p>일정 불이 한 번에 트리거, 시작 시간에; <code>StartNow()</code>은 스케줄러가 그것을 얻는 것처럼 곧 의미한다. <code>.WithSimpleSchedule()</code>가 아무것도 바뀝니다. 그래서 구성 할 만 추가하십시오 :</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("name", "group")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithMisfireInstruction(SimpleTriggerMisfireInstruction.FireNow))
    .Build();</code></pre>
<blockquote>
<p><strong>TIP</strong> Misfire 행동 기본 <code>SmartPolicy</code>에 한 샷 트리거는 <code>FireNow</code>에 해결 : 스케줄러가 다운되면 실행되는 동안 실행 된 실행 된 실행. <a href="#/quartz-4.x/tutorial/simpletriggers#simpletrigger-misfire-instructions">SimpleTriggers</a>를 참조하십시오.</p>
</blockquote>
<h2 id="a-payload-and-a-time-in-one-call">1 호출에서 페이로드 및 시간</h2>
<p>입력된 입력을 가진 일을 위해, 일 유형, 입력 및 시간을 통과하십시오: <a href="#/quartz-4.x/tutorial/job-data-map#a-typed-input-the-third-read-side">↗ 입력된 입력 세 번째 읽기 측면</a></p>
<pre data-lang="csharp"><code>public sealed record SendInvoice(string CustomerId, decimal Amount);

public sealed class SendInvoiceJob : IJob&lt;SendInvoice&gt;
{
    public ValueTask Execute(IJobExecutionContext context, SendInvoice input, CancellationToken cancellationToken = default)
    {
        // input.CustomerId, input.Amount
        return default;
    }
}

public sealed class Invoicing
{
    public async ValueTask Remind(IScheduler scheduler, ILogger logger, SendInvoice invoice, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob firing = await scheduler.ScheduleJob&lt;SendInvoiceJob, SendInvoice&gt;(
            invoice,
            TimeSpan.FromDays(7),
            // Named, so it can be replaced or cancelled; grouped by the thing it is about, so the
            // whole conversation can be cancelled at once. Replacing(name) is the preset for the
            // pair, because a firing with no name of its own has nothing to replace.
            OneOffJobOptions.Replacing($"invoice-{invoice.CustomerId}") with { Group = invoice.CustomerId },
            cancellationToken);

        // What was arranged: the trigger's key, and when the store says it will first fire.
        logger.LogInformation("Reminder {Trigger} scheduled for {At}", firing.TriggerKey, firing.FirstFireTimeUtc);

        // ... and to call it off:
        await scheduler.UnscheduleJob(firing.TriggerKey, cancellationToken);
    }
}</code></pre>
<p>한 하중 초과는 <code>DateTimeOffset</code>, 다른 <code>TimeSpan</code>를 이제까지 가져갑니다. 둘 다 <code>ScheduledOneOffJob</code>를 돌려줍니다.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerKey</code></td>
<td>저장 된 서류;이로 취소, 또는 다시 동일한 이름을 스케줄로 대체</td>
</tr>
<tr>
<td><code>FirstFireTimeUtc</code></td>
<td>저장소이 실행을 말한다면, 보관 된 실행를 위해, 그 한 불이</td>
</tr>
<tr>
<td><code>Outcome</code></td>
<td><code>Created</code>, <code>Replaced</code> 또는 <code>Kept</code>; 같은 이름을 두 번 스케줄링 <a href="#/quartz-4.x/how-tos/one-off-job#scheduling-the-same-name-twice">↗ 동일한 이름을 두 번 스케줄링합니다</a></td>
</tr>
</tbody></table>
<p><code>GetTrigger</code>과 다른 것을 읽으십시오.</p>
<p>저장되는:</p>
<ul>
<li><code>SchedulerConstants.ScheduledJobKey&lt;TJob&gt;()</code>에서 작업 유형 당 하나의 튼튼한 작업, <code>(typeof(TJob).Name, SchedulerConstants.ScheduledJobGroup)</code>, 플러스 호출 당 하나 트리거, 그래서 많은 실행가 종료되지 않는 그러나 많은 실행가 없다.</li>
<li>작업은 스케줄러의 첫 번째 호출에 idempotently 저장되어, 다음 기억 : 한 번에 여러 노드에서 안전, 두 번째 호출에서 두 개의 라운드 여행.</li>
<li>마지막 회계 후 유지됩니다: 일 유형 당 한 행.</li>
</ul>
<p><code>OneOffJobOptions</code>은 <code>TriggerBuilder</code> 설정을 보유하고 있습니다. <code>Name</code> 및 <code>Group</code> (기본적으로 생성 된 식별자, 그룹에서 작업 유형 이름을 따서), <code>Description</code>, <code>Priority</code>, <code>ExecutionGroup</code>, <code>MisfireInstruction</code> 및 <code>OnConflict</code>. 그룹은 상관 관계 축입니다: 하나의 사가, 임계인 또는 대화 하나 그룹을 목록으로, 일시 또는 함께 그 실행를 펼치십시오.</p>
<h2 id="a-stored-typed-job-run-now">저장된 유형의 작업을 설명하고, 지금 실행합니다</h2>
<p>4.7에서. <code>TriggerJob</code>을 <code>JobDataMap</code> 대신 입력을 통과합니다. 저장 <code>IJob&lt;TInput&gt;</code>을 불이 켜져 트리거의 키를 돌려줍니다.</p>
<pre data-lang="csharp"><code>public async ValueTask RunNow(IScheduler scheduler, ILogger logger, SendInvoice invoice, CancellationToken cancellationToken)
{
    // A durable SendInvoiceJob stored under this key, fired now with its input.
    TriggerKey firing = await scheduler.TriggerJob(new JobKey("send-invoice", "billing"), invoice, cancellationToken);

    // The manual run's trigger: ExecutionHistoryQuery.Trigger finds the run once it has ended.
    logger.LogInformation("Invoice run {Trigger} requested", firing);
}</code></pre>
<ul>
<li><code>TriggerJob(jobKey)</code>을 실행하는 것은 다음과 같습니다. 기본 그룹에서 1 샷 트리거는 작업의 실행 그룹에서 수동으로 기록됩니다. <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></li>
<li>입력은 <code>UsingInput</code>가 일정의 <code>IJobInputSerializer</code>에 의해 저장됩니다.</li>
<li>키와 함께 실행을 찾습니다: <code>ExecutionHistoryQuery.Trigger</code> 역사, 또는 <code>FireInstanceQuery.TriggerName</code>는 실행 중입니다. <a href="#/quartz-4.x/how-tos/job-outcomes#read-one-firing-s-outcome">↗ 1 개의 실행기의 결과</a></li>
<li>Trimmed 또는 native AOT : <code>q.AddJsonTypeInfoResolver(…)</code> 입력 유형을 선언합니다. 입력 유형은 자신의 작업 데이터와 입력 유형을 결정합니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">↗ 자신의 작업 데이터와 입력 유형에 대한 Declare</a></li>
<li><code>HttpScheduler</code> 이상 문자열을 전달합니다. 구조 입력은 전송되기 전에 거부됩니다. 와이어가 작업 데이터 값으로 운반하기 때문에. JSON에 직렬화 된 호스트의 serializer 읽기.</li>
<li><code>TriggerJob(jobKey, token)</code>는 <code>TriggerJob(jobKey, cancellationToken: token)</code>가 아닌 입력 없이 작업을 불립니다.</li>
</ul>
<h2 id="trigger-it-and-wait-for-the-outcome">트리거를 설명하고 outcome를 기다립니다</h2>
<p>4.9. <code>TriggerJobAndWait</code> 실행는 저장 된 작업을 지금 실행하고 종료 된 방법을 기다리고 있습니다. 타임 아웃은 대기를 멈추지 않고, 작업이 결코 : 다시 묻는 열쇠 <code>Pending</code>를 다시 실행하는 대기.</p>
<pre data-lang="csharp"><code>app.MapPost("/reports/{name}/run", async (string name, IScheduler scheduler, CancellationToken cancellationToken) =&gt;
{
    // Fires the stored job now and waits up to 30 seconds. The timeout stops the wait, never the job.
    FiringResult result = await scheduler.TriggerJobAndWait(new JobKey(name, "reports"), TimeSpan.FromSeconds(30), cancellationToken);

    return result.Status switch
    {
        // Still running: hand back the key to ask again with.
        FiringWaitStatus.Pending =&gt; Results.Accepted($"/reports/runs/{result.TriggerKey.Name}"),
        FiringWaitStatus.Ended when result.Outcome == ExecutionOutcome.Succeeded =&gt; Results.Ok(result.Execution?.Summary),
        _ =&gt; Results.Problem(result.Execution?.ExceptionMessage ?? result.Message)
    };
});</code></pre>
<p><code>WaitForFiring</code>는 이미 트리거를 뚫고, 트리거의 열쇠에 의해 기다립니다:</p>
<pre data-lang="csharp"><code>app.MapGet("/reports/runs/{run}", async (string run, IScheduler scheduler, CancellationToken cancellationToken) =&gt;
{
    // TimeSpan.Zero looks once. A run that has ended is read from the execution history.
    FiringResult result = await scheduler.WaitForFiring(new TriggerKey(run), TimeSpan.Zero, cancellationToken);

    return result.Status == FiringWaitStatus.Pending
        ? Results.Accepted()
        : Results.Ok(new { result.Status, result.Outcome, result.Execution?.Summary });
});</code></pre>
<p>둘 다 <code>FiringResult</code>를 대답하십시오:</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerKey</code></td>
<td>불이 켜져있는 트리거 : <code>MT_</code> 원 오프 또는 키 <code>WaitForFiring</code>가 주었다.</td>
</tr>
<tr>
<td><code>Status</code></td>
<td><code>Ended</code>; <code>Pending</code> : 타임 아웃은 먼저 ran; <code>Unknown</code> : 트리거가 사라지고 아무것도 그 발포가 종료 된 방법을 말한다</td>
</tr>
<tr>
<td><code>Outcome</code></td>
<td><code>Succeeded</code>, <code>Failed</code>, <code>Cancelled</code>, <code>Vetoed</code> 또는 <code>NotExecuted</code>를 종료하는 방법</td>
</tr>
<tr>
<td><code>Execution</code></td>
<td>작업이 ran일 때 실행의 역사 행 <a href="#/quartz-4.x/how-tos/job-outcomes#read-one-firing-s-outcome">↗ 1 개의 실행기의 결과</a></td>
</tr>
<tr>
<td><code>Misfire</code></td>
<td>veto, misfire 또는 overlap 건너뛰기의 행</td>
</tr>
<tr>
<td><code>Message</code></td>
<td><code>NotExecuted</code>의 작업이 결코 란을하지 않는 이유</td>
</tr>
</tbody></table>
<ul>
<li>대기 후 트리거의 다음 최종 완료가 시작됩니다. 트리거를 위해 이미 사라, 역사의 가장 새로운 마지막 줄. 검색 결과를 찾을 수 없음 한국어 사전에 veto, 그리고 건축 할 수없는 작업, 그것을 너무 종료.</li>
<li>이력에는 <code>Outcome</code>이 기록됩니다. 예외를 던지지 않고 <code>JobRunReport.Failed</code>를 보고해도 예외를 던진 작업과 마찬가지로 <code>Failed</code>가 됩니다. 이때 <code>Execution.ExceptionMessage</code>는 <code>null</code>이며 <code>Summary</code>에 이유가 표시됩니다.</li>
<li>완료된 답변을 처리하면 저장소가 커밋하므로, 한 번의 클릭이 사라질 때.</li>
<li><code>TimeSpan.Zero</code>은 한 번 봐, <code>Timeout.InfiniteTimeSpan</code>는 제한이 없습니다. 둘 다 시스템 시계를 사용합니다. 토큰은 <code>OperationCanceledException</code>을 던지고 작업을 실행합니다.</li>
<li>종료가 종료되면 <code>SchedulerException</code>을 종료하면 종료 창이 종료되었습니다.</li>
<li><strong>Unknown</strong>: 트리거가 unscheduled 또는 그 작업이 삭제되었거나, 대기가 실행 역사없이 스케줄러에서 시작되기 전에 종료되거나, 그 행을 트리밍. <a href="#/quartz-4.x/how-tos/job-outcomes">↗ 작업 결과</a></li>
<li>Quartz로 구성하지 않은 자체 스케줄러는 <code>NotSupportedException</code>으로 거부됩니다. Quartz 스케줄러를 감싼 <code>DelegatingScheduler</code>는 허용됩니다.</li>
</ul>
<h3 id="on-a-cluster">클러스터에</h3>
<p>실행는 또 다른 노드에서 실행할 수 있습니다. 대기는 데이터베이스와 트리거의 상태에 대한 실행 기록을 읽고, 첫 번째로 200 ms의 출발을 polling하고 5 s로 투수합니다. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></p>
<ul>
<li>모든 노드에서 <code>store.UseExecutionHistory()</code> 호출. 클러스터링 스케줄러는 <code>NotSupportedException</code>로 호출을 거부하지 않고, 아무것도 저장되기 전에.</li>
<li>뒤에 쓴 행은 기다렸다 : 트리거는 5 s 플러스 두 배 <code>WriteBehindInterval</code>를 위해 다시 볼. <a href="#/quartz-4.x/tutorial/job-stores#write-behind">↗ 뒤에 쓰기</a></li>
<li>각 대기 콜러는 투표당 최대 두 번 데이터베이스를 읽습니다.</li>
<li><a href="#/quartz-4.x/packages/http-client#history">HttpScheduler</a> 이상 대기 오염은 호스트의 역사와 트리거 경로가 같은 방법을 경로를 보여줍니다.</li>
</ul>
<h3 id="naming-the-trigger-s-key">트리거의 열쇠를 남는</h3>
<p><code>TriggerJob(jobKey, data, triggerKey)</code>는 키 아래에 실행를 저장합니다. 여전히 저장, 대기 또는 실행, <code>ObjectAlreadyExistsException</code>와 거부 결코 다시 키. 끝난 런의 트리거가 사라지므로 동일한 키가 다시 작업을 불이 켜집니다. 작업이 불이행합니다.</p>
<pre data-lang="csharp"><code>public async ValueTask&lt;FiringResult&gt; RunOnce(IScheduler scheduler, string requestId, CancellationToken cancellationToken)
{
    // The request's id is the trigger's key: a retry is refused while the first run is still stored.
    TriggerKey firing = new(requestId, "report-requests");
    try
    {
        await scheduler.TriggerJob(new JobKey("monthly", "reports"), data: null, firing, cancellationToken);
    }
    catch (ObjectAlreadyExistsException)
    {
        // The first attempt is still stored: wait for it rather than firing again.
    }

    return await scheduler.WaitForFiring(firing, TimeSpan.FromSeconds(30), cancellationToken);
}</code></pre>
<h2 id="who-asked-for-the-run">누가 실행에 대해 물었다</h2>
<p>4.10에서. 수동 실행을 요청한 <code>TriggerJobOptions</code> 이름. 역사 행은 <code>RequestedBy</code>로 기록하고, 대쉬보드는 역사와 실행 페이지에 표시됩니다.</p>
<pre data-lang="csharp"><code>app.MapPost("/admin/jobs/{group}/{name}/run", async (string group, string name, HttpContext http, IScheduler scheduler, CancellationToken cancellationToken) =&gt;
{
    // Who asked: the signed-in user here, or your own audit entry's id. Recorded on the run's history row.
    TriggerJobOptions options = new() { RequestedBy = http.User.Identity?.Name };
    await scheduler.TriggerJob(new JobKey(name, group), options, cancellationToken);
    return Results.Accepted();
});</code></pre>
<p>작업은 발생으로부터 읽습니다.</p>
<pre data-lang="csharp"><code>public sealed class AuditedExportJob(ILogger&lt;AuditedExportJob&gt; logger) : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        FiringOccurrence occurrence = context.GetOccurrence();
        if (occurrence.Origin != FiringOrigin.Schedule)
        {
            // A manual run or a backfill: who asked for it, or null when nobody was named.
            logger.LogInformation("Export asked for by {RequestedBy}", occurrence.RequestedBy ?? "(nobody named)");
        }

        return default;
    }
}</code></pre>
<p>페이지 목록은 여전히 퀴즈드가 저장 된 트리거에서 그들을 읽었습니다.</p>
<pre data-lang="csharp"><code>public static async ValueTask&lt;List&lt;string&gt;&gt; Describe(IScheduler scheduler, JobKey jobKey, CancellationToken cancellationToken)
{
    List&lt;string&gt; queued = [];
    foreach (ITrigger trigger in await scheduler.GetTriggersOfJob(jobKey, cancellationToken))
    {
        FiringOrigin origin = trigger.GetFiringOrigin();
        if (origin != FiringOrigin.Schedule)
        {
            // A manual run or a backfill slot not yet fired: who asked for it, or null when nobody was named.
            queued.Add($"{trigger.Key}: {origin}, asked for by {trigger.GetRequestedBy() ?? "(nobody named)"}");
        }
    }

    return queued;
}</code></pre>
<table>
<thead>
<tr>
<th><code>TriggerJobOptions</code></th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>RequestedBy</code></td>
<td>사용자 이름 또는 애플리케이션의 자신의 감사 항목 ID : Quartz에 opaque, 200 문자로 잘라. 빈 레코드 nobody</td>
</tr>
<tr>
<td><code>Data</code></td>
<td>firing's 자신의 작업 데이터, 그것의 트리거에 복사</td>
</tr>
<tr>
<td><code>TriggerKey</code></td>
<td>키 트리거는 아래에 저장되어, 촬영 할 때 거부, <a href="#/quartz-4.x/how-tos/one-off-job#naming-the-trigger-s-key">트리거의 열쇠를 남는</a>; <code>null</code> <code>MT_</code> 하나</td>
</tr>
</tbody></table>
<ul>
<li>모든 방법의 요청이 걸립니다: <code>TriggerJob(jobKey, options)</code>, <code>TriggerJob(jobKey, input, options)</code>, <code>TriggerJobAndWait(jobKey, options, timeout)</code> 및 <code>TriggerJobAndWait(jobKey, input, options, timeout)</code>. <code>default</code> 옵션은 <code>TriggerJob</code> 데이터가 없습니다.</li>
<li>그것은 트리거의 자신의 데이터에 타고, <code>QRTZ_REQUESTED_BY</code> 아래, 수동 마크 옆에: 모든 저장소은 그것을 유지, 그리고 모든 재시동 및 실행 이름의 복구 같은 requester. <code>MergedJobDataMap</code> 보여줍니다.</li>
<li><strong>FiringOccurrence.RequestedBy</strong>는 수동 실행 및 백필에 대한 이름을, 그리고 예정된 실행를 위해 <code>null</code>입니다. 그것은 발생의 평등에 참여하지 않습니다: 누가 발생 하지 않는 그것은.</li>
<li>저장 된 트리거는 4.11 : <code>trigger.GetFiringOrigin()</code> 및 <code>trigger.GetRequestedBy()</code>에서 실행가 발생하면 실행의 발생이 무엇인지 대답합니다. <code>HttpScheduler</code>를 통해 트리거가 데이터를 읽습니다. 그래서 그들은 같은 것을 읽습니다.</li>
<li><strong>HTTP API, MCP 및 대쉬보드가 작성되었습니다.</strong> HTTP API는 신체 <code>requestedBy</code>, 다른 정통 사용자를 기록합니다. MCP는 <code>&lt;name&gt; via MCP</code>로 콜러를 호출합니다. 방문자를 대시보드입니다. 그것은 작업 데이터가 아니라, 그 이름은 requester를 이름을 붙이고 <code>Operate</code> 역할에서 데이터가 없다는 것을 실행합니다.</li>
<li>백필은 자체를 기록합니다: <a href="#/quartz-4.x/how-tos/backfill#options">BackfillOptions.RequestedBy</a>.</li>
<li>데이터베이스 역사로 <a href="#/database/schema-changes#version-4-10">4.10/add_execution_requested_by_&lt;db&gt;.sql</a>을 실행합니다.</li>
</ul>
<h2 id="scheduling-the-same-name-twice">동일한 이름을 두 번 스케줄링합니다</h2>
<p><code>OnConflict</code>은 <code>Name</code> 아래에서 이미 예정된 통화가 무엇인지 결정합니다.</p>
<pre data-lang="csharp"><code>public async ValueTask SyncAccount(IScheduler scheduler, ILogger logger, string accountId, CancellationToken cancellationToken)
{
    // Idempotent enqueue: "make sure a sync is scheduled". A second call while one is pending
    // stores nothing and answers with the pending one.
    ScheduledOneOffJob sync = await scheduler.ScheduleJob&lt;SendInvoiceJob, SendInvoice&gt;(
        new SendInvoice(accountId, 0m),
        TimeSpan.FromMinutes(5),
        new OneOffJobOptions { Name = $"sync-{accountId}", OnConflict = TriggerConflict.Keep },
        cancellationToken);

    if (sync.Outcome == ScheduleOutcome.Kept)
    {
        logger.LogInformation("A sync was already pending, at {At}", sync.FirstFireTimeUtc);
    }
}</code></pre>
<table>
<thead>
<tr>
<th><code>OnConflict</code></th>
<th>이름 아래에서 이미 종료</th>
<th>사용하기</th>
</tr>
</thead>
<tbody><tr>
<td><code>Throw</code> (기본값)</td>
<td>통화가 <code>ObjectAlreadyExistsException</code>을 던집니다.</td>
<td>새로운 이름을</td>
</tr>
<tr>
<td><code>Replace</code></td>
<td>새로운 실행가 대체합니다. <code>Outcome</code>은 <code>Replaced</code>입니다.</td>
<td><strong>debounce</strong>를 설명합니다. 마지막 호출 실행 만.</td>
</tr>
<tr>
<td><code>Keep</code></td>
<td>그것이 유지, 아무것도 저장되지 않습니다; <code>Outcome</code>은 <code>Kept</code>입니다.</td>
<td>idempotent 수 : "이 예정된 것을 확인합니다"</td>
</tr>
<tr>
<td><code>KeepEarlier</code></td>
<td>첫 번째 숙박을 불문하는 것</td>
<td>더 가까운 이동 마감일과 debounce</td>
</tr>
</tbody></table>
<ul>
<li>저장소은 자물쇠 아래 결정합니다. 한 번에 한 개의 이름을 가진 두 개의 전화는 하나의 실행를 저장합니다. 하나는 <code>Created</code>, 다른 <code>Kept</code>에 말했다.</li>
<li>는 불이 났을 때. 일시적으로 뽑아주는 것은 끊어지다. 시작된 실행는 아니기 때문에 <code>Keep</code>는 새로운 것을 그 후에 저장합니다.</li>
<li><code>Replace = true</code>은 <code>OnConflict = TriggerConflict.Replace</code>의 이전 철자이며 <code>OneOffJobOptions.Replacing(name)</code>는 <code>OnConflict</code>를 설정합니다. <code>Replace = true</code> 다른 <code>OnConflict</code> 옆에 <code>ArgumentException</code>를 던집니다.</li>
<li>유지된 통화는 아무 <code>JobScheduled</code>, 아무것도 예정되지 않았기 때문에.</li>
<li>"작업 ran 후 기간에 적합"은 포함되지 않습니다 : 완성 된 실행는 충돌하지 않습니다.</li>
</ul>
<blockquote class="warn">
<p>취소 계약이 <code>Group</code> 기본에 대해 알고있는 그룹 기본 경고, <code>TriggerKey.DefaultGroup</code>. <code>new TriggerKey(id)</code>와 취소 코드는 기본 그룹을 대상으로하므로 <code>Group = TriggerKey.DefaultGroup</code>없이 여기에 계획 된 서류에 대해 아무것도 침묵적으로 발견합니다. 기존의 트리거 키 컨트랙트에 따라 하나의 라이너로 이동하는 통합은 콜러가 기대하는 그룹을 설정해야 합니다.</p>
</blockquote>
<p>단속한 실행 제한을 위해, 통화 사이트의 10ant's 그룹을 이름을 지정합니다: <code>new OneOffJobOptions { ExecutionGroup = $"tenant:{invoice.CustomerId}" }</code>. <code>ExecutionGroup</code>는 기록되어 있습니다. 작업 유형의 <code>[ExecutionGroup]</code>는 <code>ExecutionGroup</code>가 설정되지 않을 때 적용되며, 위주자가 없는 경우, <code>FormatException</code>를 호출하는 경우, 1-off 트리거의 작업 데이터가 입력되기 때문입니다. <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">↗ Per-tenant limits</a></p>
<p><code>RequestRecovery</code>은 트리거가 아니라 내구성이 뛰어난 작업에 대해 설명합니다. 작업은 <code>RequestsRecovery</code> 표시되므로 스케줄러가 반환될 때 하드 폐쇄 재 실행에 의해 짧은 절단을 절단합니다.</p>
<pre data-lang="csharp"><code>public async ValueTask Remind(IScheduler scheduler, SendInvoice invoice, CancellationToken cancellationToken)
{
    await scheduler.ScheduleJob&lt;SendInvoiceJob, SendInvoice&gt;(
        invoice,
        TimeSpan.FromDays(7),
        new OneOffJobOptions { RequestRecovery = true },
        cancellationToken);
}</code></pre>
<p>작업은 스케줄러 인스턴스당 한 번 저장되므로 작업의 설명, 내구성 및 유형과 같은 프로세스의 수명을 위해 첫 번째 호출의 값이 승리합니다.</p>
<h2 id="a-schedule-of-your-own-on-the-same-job">동일한 일에 자신의 일정</h2>
<p><code>ScheduledJobKey&lt;TJob&gt;()</code>에서 자신의 재발 트리거 포인트; 예약 된 그룹에 자신의 일을 추가하지 마십시오 :</p>
<pre data-lang="csharp"><code>public async ValueTask Nightly(IScheduler scheduler, CancellationToken cancellationToken)
{
    // A schedule of its own, pointed at the job the one-liner keeps rather than at a second job
    // built here: same job, same payload shape, one more trigger.
    ITrigger nightly = TriggerBuilder.Create&lt;SendInvoiceJob&gt;(scheduler.TimeProvider)
        .WithIdentity("nightly", "invoicing")
        .ForJob(SchedulerConstants.ScheduledJobKey&lt;SendInvoiceJob&gt;())
        .WithCronSchedule("0 0 2 * * ?")
        .UsingInput(new SendInvoice("all", 0m))
        .Build();

    await scheduler.ScheduleJob(nightly, cancellationToken: cancellationToken);
}</code></pre>
<ul>
<li><code>SchedulerConstants.ScheduledJobGroup</code>은 한 라이너의 작업에 대해 예약되지만, 작업은 지적하는 것이 아닙니다.</li>
<li>키는 유형에서 온다, 그래서 그것은 아무것도 예정되기 전에 알려져; 작업은 첫 번째 1 회 콜 하중에 나타납니다.</li>
<li>저장은 그 일을 누락 한 트리거를 거부합니다. 경로를 먼저 실행할 수 있다면, 같은 키와 <code>AddJobOptions.Replacing</code> 아래 <code>AddJob</code>로 작업하십시오. 이는 한 라이너로 불쾌합니다.</li>
</ul>
<h2 id="a-firing-whose-time-is-another-firing-s-completion">그 시간이 또 다른 발포의 완료</h2>
<p>제 3의 과부하가 <code>TriggerKey</code>을 처음 접목한 후, 연속성을 저장합니다. <code>TriggerState.Awaiting</code>에서 열리고, 인수하지 않고, 첫 번째 실행의 결과에 의해 해제 또는 해제됩니다. <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></p>
<pre data-lang="csharp"><code>public sealed class InvoiceRun
{
    public async ValueTask Send(IScheduler scheduler, ImportRequest request, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob import = await scheduler.ScheduleJob&lt;DataImportJob, ImportRequest&gt;(
            request,
            TimeSpan.FromMinutes(5),
            cancellationToken: cancellationToken);

        // The second firing's time is the first firing's completion, so the overload takes a
        // Continuation where the others take a DateTimeOffset or a TimeSpan.
        await scheduler.ScheduleJob&lt;ReconcileJob, ImportRequest&gt;(
            request,
            Continuation.After(import.TriggerKey, ContinuationCondition.OnSuccess),
            cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li><code>Continuation.After(parent)</code>은 성공을 기다립니다. <a href="#/quartz-4.x/how-tos/job-continuations#declaring-one">ContinuationCondition</a>를 다른 사람들에게 전달하십시오. <code>OnAnyOutcome</code>는 정리를 위해.</li>
<li>바닥 ("및 9 전에 결코"), <code>StartAfter</code> 및 <code>StartAt</code>로 손으로 트리거를 구축.</li>
</ul>
<h2 id="reading-input-written-by-an-older-schema">이전 스키마에 의해 작성된 읽기 입력</h2>
<p><code>IJob&lt;TInput&gt;</code>는 입력이 누락된 실행 스레드패. 3.x 작업을 변환하는 방법을 통해 저장소은 여전히 <code>JobDataMap</code> 키의 유료로드와 <code>QRTZ_JOB_INPUT</code>의 밑에 아무것도 트리거를 보유하므로 각각이 던질 것입니다. <code>IJob</code>를 두 형태 모두 존재하면서 작업을 유지하십시오.</p>
<pre data-lang="csharp"><code>public sealed class SendInvoiceCompatJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // A firing scheduled by 4.x carries the whole payload under one key. One scheduled before the
        // upgrade carries the flat keys the 3.x job wrote, and there is nothing to read there — which
        // is an answer here, where an IJob&lt;SendInvoice&gt; would have failed the firing instead.
        if (!context.TryGetInput(out SendInvoice? invoice) || invoice is null)
        {
            invoice = new SendInvoice(
                context.MergedJobDataMap.GetString("CustomerId")!,
                context.MergedJobDataMap.Get&lt;decimal&gt;("Amount"));
        }

        return Send(invoice, cancellationToken);
    }

    private static ValueTask Send(SendInvoice invoice, CancellationToken cancellationToken) =&gt; default;
}</code></pre>
<p><code>TryGetInput</code>는 <code>false</code>를 키가 부패 할 때만 반환합니다. 현재하지만 읽을 수없는 값은 여전히 던졌습니다. 오래된 트리거가 배수되면 <code>IJob&lt;TInput&gt;</code>로 전환하십시오.</p>
<h2 id="calling-off-a-whole-correlation">전체적인 상관관계를 차단하는 설명</h2>
<pre data-lang="csharp"><code>public async ValueTask&lt;int&gt; CustomerWentAway(IScheduler scheduler, string customerId, CancellationToken cancellationToken)
{
    // Every firing scheduled under this customer's group goes in one call: the group the one-liner
    // put them in is the handle for calling all of them off, and nothing has to list the keys first.
    List&lt;TriggerKey&gt; calledOff = await scheduler.UnscheduleJobs(
        GroupMatcher&lt;TriggerKey&gt;.GroupEquals(customerId),
        cancellationToken);

    // The answer names what went, so "there was nothing left to cancel" is a count, not a guess.
    return calledOff.Count;
}</code></pre>
<ul>
<li><code>UnscheduleJobs(GroupMatcher&lt;TriggerKey&gt;)</code>은 매 트리거를 매칭 그룹에 제거하고 제거 된 키를 반환합니다 (무제한 경우).</li>
<li>저장소는 그 혐의를 받지 않는 자물쇠의 밑에 그룹을 해결합니다, 그래서 다른 노드를 추가하는 것은 너무 이른 제거됩니다.</li>
<li><code>DeleteJobs(GroupMatcher&lt;JobKey&gt;)</code>은 작업과 트리거에 동일합니다. 상관관계를 취소하는 데 사용하지 마십시오. 한 라이너의 내구성있는 작업은 모든 유형의 실행에 의해 공유됩니다.</li>
</ul>
<blockquote class="warn">
<p>일치자는 모두 <code>ArgumentNullException</code>을 <code>null</code> 매커에 던져, 일시 중지와 같은 그룹 양식을 다시, 기본 그룹으로 읽는. 실수로 일시 중지가 재시작될 수 있습니다. 삭제는 불가능합니다.</p>
</blockquote>
<h2 id="scheduling-over-a-firing-that-is-already-there">이미 거기있는 실행에 대한 계획</h2>
<p><code>ScheduleJobOptions</code>를 복용하는 <code>ScheduleJob</code> 하중 초과는 저장소의 자물쇠 안쪽에 1개의 전화에 있는 기존하는 트리거를 대체합니다:</p>
<pre data-lang="csharp"><code>// Trigger only - the job it names is already stored.
await scheduler.ScheduleJob(trigger, new ScheduleJobOptions { Replace = true }, cancellationToken);

// Job and trigger together, in one store operation.
await scheduler.ScheduleJob(job, trigger, new ScheduleJobOptions { Replace = true }, cancellationToken);</code></pre>
<ul>
<li><code>CheckExists</code> → <code>UnscheduleJob</code> → <code>ScheduleJob</code> : 3 라운드 여행 및 다른 노드와 경주를 교체합니다.</li>
<li><code>options</code>은 기본적으로 없습니다. 또는 <code>scheduler.ScheduleJob(trigger)</code>는 주변이 될 것입니다.</li>
<li>대체 트리거는 이전의 실행 시간을 유지하므로 <code>context.PreviousFireTimeUtc</code>은 재쓰기를 살아줍니다. 새로운 트리거에서 <code>PreviousFireTimeUtc</code>를 오버라이드로 설정하십시오.</li>
</ul>
<p>트리거의 다른 충돌 모드를 위해, <code>ScheduleTrigger</code>을 사용합니다:</p>
<pre data-lang="csharp"><code>public async ValueTask&lt;ScheduleOutcome&gt; ScheduleOnce(IScheduler scheduler, ITrigger trigger, CancellationToken cancellationToken)
{
    // Any trigger, not only the one-liner's: the store decides under its lock.
    ScheduleTriggerResult result = await scheduler.ScheduleTrigger(trigger, TriggerConflict.KeepEarlier, cancellationToken);

    // Created, Replaced or Kept; result.NextFireTimeUtc is when the stored trigger fires.
    return result.Outcome;
}</code></pre>
<p>동일한 4 <a href="#/quartz-4.x/how-tos/one-off-job#scheduling-the-same-name-twice">TriggerConflict</a> 값과 outcome와 저장 트리거의 다음 실행 시간을 응답합니다. HTTP에 <code>onConflict</code> <a href="#/quartz-4.x/packages/http-api">…/triggers/schedule</a>입니다.</p>
`,
  en: `<p>To run a job once, now or at a chosen time, trigger a stored job on demand or schedule a job and trigger
built on the spot.</p>
<h2 id="a-job-registered-ahead-of-time-triggered-on-demand">A job registered ahead of time, triggered on demand</h2>
<p>Register the job at startup:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;AnExampleJob&gt;(j =&gt; j
        .WithIdentity("name", "group")
        .StoreDurably());
});</code></pre>
<p><code>StoreDurably()</code> keeps a job with no triggers in the store; otherwise it is deleted when it has none.</p>
<p>Trigger it from anywhere with the scheduler. <code>TriggerJob</code> fires it once, immediately, and leaves nothing
behind:</p>
<pre data-lang="csharp"><code>public async ValueTask RunNow(IScheduler scheduler, CancellationToken cancellationToken)
{
    await scheduler.TriggerJob(new JobKey("name", "group"), cancellationToken: cancellationToken);
}</code></pre>
<p>A <code>JobDataMap</code> passed to it is merged over the job's data for this firing only:</p>
<pre data-lang="csharp"><code>public async ValueTask RunNow(IScheduler scheduler, string customer, CancellationToken cancellationToken)
{
    JobDataMap data = new() { { "CustomerId", customer } };
    await scheduler.TriggerJob(new JobKey("name", "group"), data, cancellationToken);
}</code></pre>
<p>For a job not registered at startup, use <code>AddJob</code>:</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;AnExampleJob&gt;()
    .WithIdentity("name", "group")
    .StoreDurably()
    .Build();

await scheduler.AddJob(job, new AddJobOptions { Replace = true }, cancellationToken);</code></pre>
<ul>
<li><code>Replace</code> allows re-registering a taken name; without it the call throws <code>ObjectAlreadyExistsException</code>.</li>
<li><code>StoreNonDurableWhileAwaitingScheduling</code> stores a <em>non</em>-durable job with no trigger, expecting one. Once a
trigger arrives the job is ordinary, deleted when it has no triggers left.</li>
</ul>
<h2 id="a-job-and-a-trigger-built-on-the-spot">A job and a trigger built on the spot</h2>
<pre data-lang="csharp"><code>public async ValueTask ScheduleOnce(IScheduler scheduler, CancellationToken cancellationToken)
{
    IJobDetail job = JobBuilder.Create&lt;AnExampleJob&gt;()
        .WithIdentity("name", "group")
        .Build();

    ITrigger trigger = TriggerBuilder.Create()
        .WithIdentity("name", "group")
        .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
        .Build();

    await scheduler.ScheduleJob(job, trigger, cancellationToken: cancellationToken);
}</code></pre>
<p>No <code>StoreDurably()</code>: both are removed once the trigger has fired and has nothing left to do.</p>
<p>A trigger with no schedule fires once, at its start time; <code>StartNow()</code> means as soon as the scheduler gets to
it. A bare <code>.WithSimpleSchedule()</code> changes nothing, so add one only to configure it:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("name", "group")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithMisfireInstruction(SimpleTriggerMisfireInstruction.FireNow))
    .Build();</code></pre>
<blockquote>
<p><strong>TIP</strong>  Misfire behaviour
A one-shot trigger on the default <code>SmartPolicy</code> resolves to <code>FireNow</code>: a firing missed while the scheduler
was down runs when it returns. See <a href="#/quartz-4.x/tutorial/simpletriggers#simpletrigger-misfire-instructions">SimpleTriggers</a>.</p>
</blockquote>
<h2 id="a-payload-and-a-time-in-one-call">A payload and a time, in one call</h2>
<p>For a job with <a href="#/quartz-4.x/tutorial/job-data-map#a-typed-input-the-third-read-side">a typed input</a>, pass the job
type, the input and the time:</p>
<pre data-lang="csharp"><code>public sealed record SendInvoice(string CustomerId, decimal Amount);

public sealed class SendInvoiceJob : IJob&lt;SendInvoice&gt;
{
    public ValueTask Execute(IJobExecutionContext context, SendInvoice input, CancellationToken cancellationToken = default)
    {
        // input.CustomerId, input.Amount
        return default;
    }
}

public sealed class Invoicing
{
    public async ValueTask Remind(IScheduler scheduler, ILogger logger, SendInvoice invoice, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob firing = await scheduler.ScheduleJob&lt;SendInvoiceJob, SendInvoice&gt;(
            invoice,
            TimeSpan.FromDays(7),
            // Named, so it can be replaced or cancelled; grouped by the thing it is about, so the
            // whole conversation can be cancelled at once. Replacing(name) is the preset for the
            // pair, because a firing with no name of its own has nothing to replace.
            OneOffJobOptions.Replacing($"invoice-{invoice.CustomerId}") with { Group = invoice.CustomerId },
            cancellationToken);

        // What was arranged: the trigger's key, and when the store says it will first fire.
        logger.LogInformation("Reminder {Trigger} scheduled for {At}", firing.TriggerKey, firing.FirstFireTimeUtc);

        // ... and to call it off:
        await scheduler.UnscheduleJob(firing.TriggerKey, cancellationToken);
    }
}</code></pre>
<p>One overload takes a <code>DateTimeOffset</code>, the other a <code>TimeSpan</code> from now. Both return a <code>ScheduledOneOffJob</code>:</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerKey</code></td>
<td>the stored firing; cancel it with this, or replace it by scheduling the same name again</td>
</tr>
<tr>
<td><code>FirstFireTimeUtc</code></td>
<td>when the store says it will fire; for a kept firing, when that one fires</td>
</tr>
<tr>
<td><code>Outcome</code></td>
<td><code>Created</code>, <code>Replaced</code> or <code>Kept</code>; see <a href="#/quartz-4.x/how-tos/one-off-job#scheduling-the-same-name-twice">Scheduling the same name twice</a></td>
</tr>
</tbody></table>
<p>Read anything else with <code>GetTrigger</code>.</p>
<p>What is stored:</p>
<ul>
<li><strong>One durable job per job type</strong> at <code>SchedulerConstants.ScheduledJobKey&lt;TJob&gt;()</code>, which is
<code>(typeof(TJob).Name, SchedulerConstants.ScheduledJobGroup)</code>, plus one trigger per call, so there is no job
churn however many firings are pending.</li>
<li>The job is stored idempotently on the first call on a scheduler, then remembered: safe from several nodes
at once, and one round trip instead of two from the second call.</li>
<li>It stays after the last firing is cancelled: one row per job type.</li>
</ul>
<p><code>OneOffJobOptions</code> holds the <code>TriggerBuilder</code> settings: <code>Name</code> and <code>Group</code> (by default a generated
identifier, in a group named after the job type), <code>Description</code>, <code>Priority</code>, <code>ExecutionGroup</code>,
<code>MisfireInstruction</code>, and <code>OnConflict</code>. <strong>The group is the correlation axis</strong>: give one saga, tenant or
conversation one group to list, pause or unschedule its firings together.</p>
<h2 id="a-stored-typed-job-run-now">A stored typed job, run now</h2>
<p>From 4.7. Pass <code>TriggerJob</code> the input instead of a <code>JobDataMap</code>. It fires a stored <code>IJob&lt;TInput&gt;</code> now and
returns the key of the trigger that fires it:</p>
<pre data-lang="csharp"><code>public async ValueTask RunNow(IScheduler scheduler, ILogger logger, SendInvoice invoice, CancellationToken cancellationToken)
{
    // A durable SendInvoiceJob stored under this key, fired now with its input.
    TriggerKey firing = await scheduler.TriggerJob(new JobKey("send-invoice", "billing"), invoice, cancellationToken);

    // The manual run's trigger: ExecutionHistoryQuery.Trigger finds the run once it has ended.
    logger.LogInformation("Invoice run {Trigger} requested", firing);
}</code></pre>
<ul>
<li>It is the firing <code>TriggerJob(jobKey)</code> makes: a one-shot trigger in the default group, recorded as manual,
in the job's <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a>.</li>
<li>The input is stored as <code>UsingInput</code> stores it, by the scheduler's <code>IJobInputSerializer</code>.</li>
<li>Find the run with the key: <code>ExecutionHistoryQuery.Trigger</code> in the
<a href="#/quartz-4.x/how-tos/job-outcomes#read-one-firing-s-outcome">history</a>, or <code>FireInstanceQuery.TriggerName</code> while it runs.</li>
<li>Trimmed or native AOT: declare the input type with <code>q.AddJsonTypeInfoResolver(…)</code>; see
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">Declare your own job-data and input types</a>.</li>
<li>Over <code>HttpScheduler</code>, pass a string. A structured input is refused before it is sent, because the wire
carries it as a job data value. Serialize it to the JSON the host's serializer reads.</li>
<li><code>TriggerJob(jobKey, token)</code> fires the job with no input, as <code>TriggerJob(jobKey, cancellationToken: token)</code> does.</li>
</ul>
<h2 id="trigger-it-and-wait-for-the-outcome">Trigger it and wait for the outcome</h2>
<p>From 4.9. <code>TriggerJobAndWait</code> fires a stored job now and waits for how its run ended. The timeout stops the
wait, never the job: a wait that runs out answers <code>Pending</code> with the key to ask again with.</p>
<pre data-lang="csharp"><code>app.MapPost("/reports/{name}/run", async (string name, IScheduler scheduler, CancellationToken cancellationToken) =&gt;
{
    // Fires the stored job now and waits up to 30 seconds. The timeout stops the wait, never the job.
    FiringResult result = await scheduler.TriggerJobAndWait(new JobKey(name, "reports"), TimeSpan.FromSeconds(30), cancellationToken);

    return result.Status switch
    {
        // Still running: hand back the key to ask again with.
        FiringWaitStatus.Pending =&gt; Results.Accepted($"/reports/runs/{result.TriggerKey.Name}"),
        FiringWaitStatus.Ended when result.Outcome == ExecutionOutcome.Succeeded =&gt; Results.Ok(result.Execution?.Summary),
        _ =&gt; Results.Problem(result.Execution?.ExceptionMessage ?? result.Message)
    };
});</code></pre>
<p><code>WaitForFiring</code> waits for a firing already triggered, by its trigger's key:</p>
<pre data-lang="csharp"><code>app.MapGet("/reports/runs/{run}", async (string run, IScheduler scheduler, CancellationToken cancellationToken) =&gt;
{
    // TimeSpan.Zero looks once. A run that has ended is read from the execution history.
    FiringResult result = await scheduler.WaitForFiring(new TriggerKey(run), TimeSpan.Zero, cancellationToken);

    return result.Status == FiringWaitStatus.Pending
        ? Results.Accepted()
        : Results.Ok(new { result.Status, result.Outcome, result.Execution?.Summary });
});</code></pre>
<p>Both answer a <code>FiringResult</code>:</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerKey</code></td>
<td>the trigger that fires: the <code>MT_</code> one-off, or the key <code>WaitForFiring</code> was given</td>
</tr>
<tr>
<td><code>Status</code></td>
<td><code>Ended</code>; <code>Pending</code>: the timeout ran out first; <code>Unknown</code>: the trigger is gone and nothing says how its firing ended</td>
</tr>
<tr>
<td><code>Outcome</code></td>
<td>how it ended: <code>Succeeded</code>, <code>Failed</code>, <code>Cancelled</code>, <code>Vetoed</code> or <code>NotExecuted</code></td>
</tr>
<tr>
<td><code>Execution</code></td>
<td>the run's <a href="#/quartz-4.x/how-tos/job-outcomes#read-one-firing-s-outcome">history row</a>, when the job ran</td>
</tr>
<tr>
<td><code>Misfire</code></td>
<td>the row of a veto, a misfire or an overlap skip</td>
</tr>
<tr>
<td><code>Message</code></td>
<td>why the job never ran, for <code>NotExecuted</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>What ends a wait:</strong> the trigger's next final completion after the wait begins. For a trigger already gone,
its newest final row in the history. A retried occurrence ends at its last attempt. A veto, and a job that
could not be built, end it too.</li>
<li><strong><code>Outcome</code> is what the history records.</strong> A job that reported <code>JobRunReport.Failed</code> without throwing is
<code>Failed</code>, as one that threw is; its <code>Execution.ExceptionMessage</code> is <code>null</code> and its <code>Summary</code> says why.</li>
<li><strong>In process</strong> the completion answers the wait as the store commits it, so when it returns the one-off is gone.</li>
<li><code>TimeSpan.Zero</code> looks once, and <code>Timeout.InfiniteTimeSpan</code> has no limit. Both use the system clock. The
token throws <code>OperationCanceledException</code> and leaves the job running.</li>
<li><strong>A wait still open at shutdown</strong> throws <code>SchedulerException</code> once running firings have had the shutdown's
window to end.</li>
<li><strong><code>Unknown</code></strong>: the trigger was unscheduled or its job deleted, it ended before the wait began on a scheduler
without an <a href="#/quartz-4.x/how-tos/job-outcomes">execution history</a>, or retention trimmed its row.</li>
<li>A scheduler of your own, not built by Quartz, is refused with <code>NotSupportedException</code>. A
<code>DelegatingScheduler</code> over Quartz's is not.</li>
</ul>
<h3 id="on-a-cluster">On a cluster</h3>
<p>The firing may run on another node. The wait then reads the
<a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">execution history in the database</a> and the
trigger's state, polling 200 ms apart at first and doubling to 5 s.</p>
<ul>
<li>Call <code>store.UseExecutionHistory()</code> on every node. A clustered scheduler without it refuses both calls with
<code>NotSupportedException</code>, before anything is stored.</li>
<li>A row <a href="#/quartz-4.x/tutorial/job-stores#write-behind">written behind</a> is waited for: a trigger seen gone is looked at
again for 5 s plus twice <code>WriteBehindInterval</code>.</li>
<li>Each waiting caller reads the database at most twice per poll.</li>
<li>Over <a href="#/quartz-4.x/packages/http-client#history"><code>HttpScheduler</code></a> the wait polls the host's history and trigger
routes the same way.</li>
</ul>
<h3 id="naming-the-trigger-s-key">Naming the trigger's key</h3>
<p><code>TriggerJob(jobKey, data, triggerKey)</code> stores the firing under a key the caller names. A key still stored, waiting or
running, is refused with <code>ObjectAlreadyExistsException</code> and never re-keyed. A finished run's trigger is gone, so the
same key fires the job again: keep the work idempotent.</p>
<pre data-lang="csharp"><code>public async ValueTask&lt;FiringResult&gt; RunOnce(IScheduler scheduler, string requestId, CancellationToken cancellationToken)
{
    // The request's id is the trigger's key: a retry is refused while the first run is still stored.
    TriggerKey firing = new(requestId, "report-requests");
    try
    {
        await scheduler.TriggerJob(new JobKey("monthly", "reports"), data: null, firing, cancellationToken);
    }
    catch (ObjectAlreadyExistsException)
    {
        // The first attempt is still stored: wait for it rather than firing again.
    }

    return await scheduler.WaitForFiring(firing, TimeSpan.FromSeconds(30), cancellationToken);
}</code></pre>
<h2 id="who-asked-for-the-run">Who asked for the run</h2>
<p>From 4.10. <code>TriggerJobOptions</code> names who asked for a manual run. The history row records it as <code>RequestedBy</code>,
and the dashboard shows it on History and the run's page.</p>
<pre data-lang="csharp"><code>app.MapPost("/admin/jobs/{group}/{name}/run", async (string group, string name, HttpContext http, IScheduler scheduler, CancellationToken cancellationToken) =&gt;
{
    // Who asked: the signed-in user here, or your own audit entry's id. Recorded on the run's history row.
    TriggerJobOptions options = new() { RequestedBy = http.User.Identity?.Name };
    await scheduler.TriggerJob(new JobKey(name, group), options, cancellationToken);
    return Results.Accepted();
});</code></pre>
<p>The job reads it from its occurrence:</p>
<pre data-lang="csharp"><code>public sealed class AuditedExportJob(ILogger&lt;AuditedExportJob&gt; logger) : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        FiringOccurrence occurrence = context.GetOccurrence();
        if (occurrence.Origin != FiringOrigin.Schedule)
        {
            // A manual run or a backfill: who asked for it, or null when nobody was named.
            logger.LogInformation("Export asked for by {RequestedBy}", occurrence.RequestedBy ?? "(nobody named)");
        }

        return default;
    }
}</code></pre>
<p>A page listing the runs still queued reads them from the stored triggers:</p>
<pre data-lang="csharp"><code>public static async ValueTask&lt;List&lt;string&gt;&gt; Describe(IScheduler scheduler, JobKey jobKey, CancellationToken cancellationToken)
{
    List&lt;string&gt; queued = [];
    foreach (ITrigger trigger in await scheduler.GetTriggersOfJob(jobKey, cancellationToken))
    {
        FiringOrigin origin = trigger.GetFiringOrigin();
        if (origin != FiringOrigin.Schedule)
        {
            // A manual run or a backfill slot not yet fired: who asked for it, or null when nobody was named.
            queued.Add($"{trigger.Key}: {origin}, asked for by {trigger.GetRequestedBy() ?? "(nobody named)"}");
        }
    }

    return queued;
}</code></pre>
<table>
<thead>
<tr>
<th><code>TriggerJobOptions</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>RequestedBy</code></td>
<td>a user name, or your application's own audit entry id: opaque to Quartz, cut to 200 characters. Blank records nobody</td>
</tr>
<tr>
<td><code>Data</code></td>
<td>the firing's own job data, copied onto its trigger</td>
</tr>
<tr>
<td><code>TriggerKey</code></td>
<td>the key the trigger is stored under, refused when taken, as in <a href="#/quartz-4.x/how-tos/one-off-job#naming-the-trigger-s-key">Naming the trigger's key</a>; <code>null</code> for an <code>MT_</code> one</td>
</tr>
</tbody></table>
<ul>
<li><strong>Every way of asking takes it:</strong> <code>TriggerJob(jobKey, options)</code>, <code>TriggerJob(jobKey, input, options)</code>,
<code>TriggerJobAndWait(jobKey, options, timeout)</code> and <code>TriggerJobAndWait(jobKey, input, options, timeout)</code>.
<code>default</code> options is <code>TriggerJob</code> with no data.</li>
<li><strong>It rides on the trigger's own data</strong>, under <code>QRTZ_REQUESTED_BY</code>, beside the manual mark: every store keeps it,
and every retry and recovery of the run names the same requester. <code>MergedJobDataMap</code> shows it.</li>
<li><strong><code>FiringOccurrence.RequestedBy</code></strong> names it for a manual run and a backfill, and is <code>null</code> for a scheduled
firing. It takes no part in the occurrence's equality: who asked is not which occurrence it is.</li>
<li><strong>A stored trigger says the same before it fires</strong>, from 4.11: <code>trigger.GetFiringOrigin()</code> and
<code>trigger.GetRequestedBy()</code> answer what the firing's occurrence will. A trigger read through <code>HttpScheduler</code>
carries its data, so they read the same there.</li>
<li><strong>The HTTP API, MCP and the dashboard fill it in.</strong> The HTTP API records the body's <code>requestedBy</code>, else the
authenticated user; MCP its caller, as <code>&lt;name&gt; via MCP</code>; the dashboard its visitor. It is not job data, so a
run that names a requester and carries no data stays at the <code>Operate</code> role.</li>
<li><strong>A backfill records its own:</strong> <a href="#/quartz-4.x/how-tos/backfill#options"><code>BackfillOptions.RequestedBy</code></a>.</li>
<li>With the database history, run <a href="#/database/schema-changes#version-4-10"><code>4.10/add_execution_requested_by_&lt;db&gt;.sql</code></a>.</li>
</ul>
<h2 id="scheduling-the-same-name-twice">Scheduling the same name twice</h2>
<p><code>OnConflict</code> decides what a call does when a firing is already scheduled under its <code>Name</code>:</p>
<pre data-lang="csharp"><code>public async ValueTask SyncAccount(IScheduler scheduler, ILogger logger, string accountId, CancellationToken cancellationToken)
{
    // Idempotent enqueue: "make sure a sync is scheduled". A second call while one is pending
    // stores nothing and answers with the pending one.
    ScheduledOneOffJob sync = await scheduler.ScheduleJob&lt;SendInvoiceJob, SendInvoice&gt;(
        new SendInvoice(accountId, 0m),
        TimeSpan.FromMinutes(5),
        new OneOffJobOptions { Name = $"sync-{accountId}", OnConflict = TriggerConflict.Keep },
        cancellationToken);

    if (sync.Outcome == ScheduleOutcome.Kept)
    {
        logger.LogInformation("A sync was already pending, at {At}", sync.FirstFireTimeUtc);
    }
}</code></pre>
<table>
<thead>
<tr>
<th><code>OnConflict</code></th>
<th>A firing already pending under the name</th>
<th>Use it for</th>
</tr>
</thead>
<tbody><tr>
<td><code>Throw</code> (default)</td>
<td>the call throws <code>ObjectAlreadyExistsException</code></td>
<td>a name that must be new</td>
</tr>
<tr>
<td><code>Replace</code></td>
<td>the new firing replaces it; <code>Outcome</code> is <code>Replaced</code></td>
<td><strong>debounce</strong>: only the last call fires</td>
</tr>
<tr>
<td><code>Keep</code></td>
<td>it stays, nothing is stored; <code>Outcome</code> is <code>Kept</code></td>
<td><strong>idempotent enqueue</strong>: "make sure this is scheduled"</td>
</tr>
<tr>
<td><code>KeepEarlier</code></td>
<td>whichever fires first stays</td>
<td>debounce with a deadline that only moves closer</td>
</tr>
</tbody></table>
<ul>
<li><strong>The store decides under its lock.</strong> Two calls with one name at once store one firing; one is told
<code>Created</code>, the other <code>Kept</code>.</li>
<li><strong>Pending means a fire time ahead.</strong> A paused firing is pending. A firing that has started running is
not, so <code>Keep</code> stores a new one after it.</li>
<li><code>Replace = true</code> is the older spelling of <code>OnConflict = TriggerConflict.Replace</code>, and
<code>OneOffJobOptions.Replacing(name)</code> sets <code>OnConflict</code>. <code>Replace = true</code> beside another <code>OnConflict</code>
throws <code>ArgumentException</code>.</li>
<li>A kept call raises no <code>JobScheduled</code>, because nothing was scheduled.</li>
<li>"Unique for a period after the job ran" is not covered: a finished firing leaves nothing to conflict
with.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  A group default that a cancellation contract has to know about
<code>Group</code> defaults to the job type's name, not <code>TriggerKey.DefaultGroup</code>. Code cancelling with
<code>new TriggerKey(id)</code> targets the <em>default</em> group, so it silently finds nothing for firings scheduled here
without <code>Group = TriggerKey.DefaultGroup</code>. An integration moving to the one-liner under an existing
trigger-key contract must set the group its callers expect.</p>
</blockquote>
<p>For a per-tenant <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">execution limit</a>, name the tenant's
group at the call site: <code>new OneOffJobOptions { ExecutionGroup = $"tenant:{invoice.CustomerId}" }</code>.
<code>ExecutionGroup</code> is stored as written. A job type's <code>[ExecutionGroup]</code> applies when <code>ExecutionGroup</code> is not set, if it has no placeholders; with
placeholders the call throws <code>FormatException</code>, because a one-off trigger's job data is its input.</p>
<p><code>RequestRecovery</code> describes the durable job, not the trigger: the job is marked <code>RequestsRecovery</code>, so a
firing cut short by a hard shutdown re-runs when the scheduler returns:</p>
<pre data-lang="csharp"><code>public async ValueTask Remind(IScheduler scheduler, SendInvoice invoice, CancellationToken cancellationToken)
{
    await scheduler.ScheduleJob&lt;SendInvoiceJob, SendInvoice&gt;(
        invoice,
        TimeSpan.FromDays(7),
        new OneOffJobOptions { RequestRecovery = true },
        cancellationToken);
}</code></pre>
<p>The job is stored once per scheduler instance, so <strong>the first call's value wins for the life of the
process</strong>, like the job's description, durability and type.</p>
<h2 id="a-schedule-of-your-own-on-the-same-job">A schedule of your own on the same job</h2>
<p>Point a recurring trigger of your own at <code>ScheduledJobKey&lt;TJob&gt;()</code>; do not add your own job to the reserved
group:</p>
<pre data-lang="csharp"><code>public async ValueTask Nightly(IScheduler scheduler, CancellationToken cancellationToken)
{
    // A schedule of its own, pointed at the job the one-liner keeps rather than at a second job
    // built here: same job, same payload shape, one more trigger.
    ITrigger nightly = TriggerBuilder.Create&lt;SendInvoiceJob&gt;(scheduler.TimeProvider)
        .WithIdentity("nightly", "invoicing")
        .ForJob(SchedulerConstants.ScheduledJobKey&lt;SendInvoiceJob&gt;())
        .WithCronSchedule("0 0 2 * * ?")
        .UsingInput(new SendInvoice("all", 0m))
        .Build();

    await scheduler.ScheduleJob(nightly, cancellationToken: cancellationToken);
}</code></pre>
<ul>
<li><code>SchedulerConstants.ScheduledJobGroup</code> is reserved for the one-liner's jobs, but its job is meant to be
pointed at.</li>
<li>The key comes from the type, so it is known before anything is scheduled; the job appears on the first
one-call overload.</li>
<li>A store refuses a trigger whose job is missing. If your path can run first, store the job yourself with
<code>AddJob</code> under the same key and <code>AddJobOptions.Replacing</code>, which is idempotent with the one-liner.</li>
</ul>
<h2 id="a-firing-whose-time-is-another-firing-s-completion">A firing whose time is another firing's completion</h2>
<p>The third overload takes the <code>TriggerKey</code> of an earlier firing instead of a time, and stores a
<a href="#/quartz-4.x/how-tos/job-continuations">continuation</a>: held in <code>TriggerState.Awaiting</code>, never acquired, and released or
discarded by the first firing's outcome.</p>
<pre data-lang="csharp"><code>public sealed class InvoiceRun
{
    public async ValueTask Send(IScheduler scheduler, ImportRequest request, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob import = await scheduler.ScheduleJob&lt;DataImportJob, ImportRequest&gt;(
            request,
            TimeSpan.FromMinutes(5),
            cancellationToken: cancellationToken);

        // The second firing's time is the first firing's completion, so the overload takes a
        // Continuation where the others take a DateTimeOffset or a TimeSpan.
        await scheduler.ScheduleJob&lt;ReconcileJob, ImportRequest&gt;(
            request,
            Continuation.After(import.TriggerKey, ContinuationCondition.OnSuccess),
            cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li><code>Continuation.After(parent)</code> waits for success; pass a
<a href="#/quartz-4.x/how-tos/job-continuations#declaring-one"><code>ContinuationCondition</code></a> for others, such as <code>OnAnyOutcome</code> for a
cleanup.</li>
<li>For a floor ("and never before nine"), build the trigger by hand with <code>StartAfter</code> and <code>StartAt</code>.</li>
</ul>
<h2 id="reading-input-written-by-an-older-schema">Reading input written by an older schema</h2>
<p><code>IJob&lt;TInput&gt;</code> fails a firing whose input is missing. Midway through converting a 3.x job, the store still
holds triggers with the payload in flat <code>JobDataMap</code> keys and nothing under <code>QRTZ_JOB_INPUT</code>, so each would
throw. Keep the job an <code>IJob</code> while both shapes exist:</p>
<pre data-lang="csharp"><code>public sealed class SendInvoiceCompatJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // A firing scheduled by 4.x carries the whole payload under one key. One scheduled before the
        // upgrade carries the flat keys the 3.x job wrote, and there is nothing to read there — which
        // is an answer here, where an IJob&lt;SendInvoice&gt; would have failed the firing instead.
        if (!context.TryGetInput(out SendInvoice? invoice) || invoice is null)
        {
            invoice = new SendInvoice(
                context.MergedJobDataMap.GetString("CustomerId")!,
                context.MergedJobDataMap.Get&lt;decimal&gt;("Amount"));
        }

        return Send(invoice, cancellationToken);
    }

    private static ValueTask Send(SendInvoice invoice, CancellationToken cancellationToken) =&gt; default;
}</code></pre>
<p><code>TryGetInput</code> returns <code>false</code> only when the key is absent; a present but unreadable value still throws.
Once the old triggers have drained, switch to <code>IJob&lt;TInput&gt;</code>.</p>
<h2 id="calling-off-a-whole-correlation">Calling off a whole correlation</h2>
<pre data-lang="csharp"><code>public async ValueTask&lt;int&gt; CustomerWentAway(IScheduler scheduler, string customerId, CancellationToken cancellationToken)
{
    // Every firing scheduled under this customer's group goes in one call: the group the one-liner
    // put them in is the handle for calling all of them off, and nothing has to list the keys first.
    List&lt;TriggerKey&gt; calledOff = await scheduler.UnscheduleJobs(
        GroupMatcher&lt;TriggerKey&gt;.GroupEquals(customerId),
        cancellationToken);

    // The answer names what went, so "there was nothing left to cancel" is a count, not a guess.
    return calledOff.Count;
}</code></pre>
<ul>
<li><code>UnscheduleJobs(GroupMatcher&lt;TriggerKey&gt;)</code> removes every trigger in the matching groups and returns the
removed keys (empty if none).</li>
<li>The store resolves the group under the lock that empties it, so a firing another node added a moment
earlier is removed too.</li>
<li><code>DeleteJobs(GroupMatcher&lt;JobKey&gt;)</code> does the same for jobs and their triggers. Do not use it to cancel a
correlation: the one-liner's durable job is shared by every firing of its type.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  A matcher is required
Both throw <code>ArgumentNullException</code> on a <code>null</code> matcher, unlike the pause and resume group forms, which read
it as the default group. A mistaken pause can be resumed; a delete cannot.</p>
</blockquote>
<h2 id="scheduling-over-a-firing-that-is-already-there">Scheduling over a firing that is already there</h2>
<p>The <code>ScheduleJob</code> overloads taking <code>ScheduleJobOptions</code> replace an existing trigger in one call, inside the
store's lock:</p>
<pre data-lang="csharp"><code>// Trigger only - the job it names is already stored.
await scheduler.ScheduleJob(trigger, new ScheduleJobOptions { Replace = true }, cancellationToken);

// Job and trigger together, in one store operation.
await scheduler.ScheduleJob(job, trigger, new ScheduleJobOptions { Replace = true }, cancellationToken);</code></pre>
<ul>
<li>They replace <code>CheckExists</code> → <code>UnscheduleJob</code> → <code>ScheduleJob</code>: three round trips and a race with other
nodes.</li>
<li><code>options</code> has no default here, or <code>scheduler.ScheduleJob(trigger)</code> would be ambiguous.</li>
<li>A replaced trigger <strong>keeps its previous fire time</strong>, so <code>context.PreviousFireTimeUtc</code> survives the
rewrite. Set <code>PreviousFireTimeUtc</code> on the new trigger to override it.</li>
</ul>
<p>For the other conflict modes on a trigger you built yourself, use <code>ScheduleTrigger</code>:</p>
<pre data-lang="csharp"><code>public async ValueTask&lt;ScheduleOutcome&gt; ScheduleOnce(IScheduler scheduler, ITrigger trigger, CancellationToken cancellationToken)
{
    // Any trigger, not only the one-liner's: the store decides under its lock.
    ScheduleTriggerResult result = await scheduler.ScheduleTrigger(trigger, TriggerConflict.KeepEarlier, cancellationToken);

    // Created, Replaced or Kept; result.NextFireTimeUtc is when the stored trigger fires.
    return result.Outcome;
}</code></pre>
<p>It takes the same four <a href="#/quartz-4.x/how-tos/one-off-job#scheduling-the-same-name-twice"><code>TriggerConflict</code></a> values and answers with the
outcome and the stored trigger's next fire time. Over HTTP it is <code>onConflict</code> on
<a href="#/quartz-4.x/packages/http-api"><code>…/triggers/schedule</code></a>.</p>
`
})
