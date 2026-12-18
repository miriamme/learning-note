// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/scheduler-listeners", {
  ko: `<p><code>SchedulerListeners</code>는 <code>ITriggerListener</code>s와 <code>IJobListener</code>s와 같지만, 스케줄러 자체에서 이벤트를 수신하지 않고 특정 트리거 또는 작업에 대해 반드시: 작업 또는 트리거 추가 또는 제거, 스케줄러의 심각한 오류, 스케줄러 종료, 다른 사람.</p>
<blockquote class="danger">
<p><strong>DANGER</strong>는 일정한 리스너가 예외를 던지지지지 않도록 합니다. (시험을 사용하세요) Quartz은 리스너 알림이 실패할 때 반드시 필요한 논리가 완료되었을 때 예측할 수 없는 상태로 얻을 수 있습니다.</p>
</blockquote>
<p><strong>ISchedulerListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>public interface ISchedulerListener
{
    string Name =&gt; GetType().Name;

    ValueTask JobScheduled(IScheduler scheduler, ITrigger trigger, CancellationToken cancellationToken = default);

    ValueTask JobUnscheduled(IScheduler scheduler, TriggerKey triggerKey, CancellationToken cancellationToken = default);

    ValueTask TriggerFinalized(IScheduler scheduler, ITrigger trigger, CancellationToken cancellationToken = default);

    ValueTask TriggersPaused(IScheduler scheduler, string? triggerGroup, CancellationToken cancellationToken = default);

    ValueTask TriggersResumed(IScheduler scheduler, string? triggerGroup, CancellationToken cancellationToken = default);

    ValueTask JobsPaused(IScheduler scheduler, string? jobGroup, CancellationToken cancellationToken = default);

    ValueTask JobsResumed(IScheduler scheduler, string? jobGroup, CancellationToken cancellationToken = default);

    ValueTask SchedulerError(IScheduler scheduler, SchedulerErrorContext errorContext, CancellationToken cancellationToken = default);

    ValueTask SchedulerShutdown(IScheduler scheduler, CancellationToken cancellationToken = default);

    // ...and the rest; every member has a do-nothing default implementation, so implement only what you care about
}</code></pre>
<p><code>JobsPaused</code>, <code>JobsResumed</code>, <code>TriggersPaused</code> 또는 <code>TriggersResumed</code>의 null 그룹은 각 그룹을 의미합니다.</p>
<h2 id="every-callback-names-its-scheduler">모든 콜백의 스케줄러 이름</h2>
<p>Scheduler-listener 콜백은 펀딩 내부에서 실행되지 않습니다. 그래서 모든 회원은 스케줄러를 첫 번째 인수로 취합니다. 한 명의 리스너 인스턴스는 한 호스트에 여러 스케줄러를 봉사하고, 그 중 하나는 청취를 알고 있습니다.</p>
<pre data-lang="csharp"><code>public sealed class AuditSchedulerListener : ISchedulerListener
{
    public ValueTask TriggerPaused(IScheduler scheduler, TriggerKey triggerKey, CancellationToken cancellationToken = default)
    {
        logger.LogInformation("{SchedulerName} paused {TriggerKey}", scheduler.SchedulerName, triggerKey);
        return default;
    }
}</code></pre>
<p>인수는 스케줄러 자체이므로, 리스너는 그것을 행동 할 수 있습니다 : 트리거를 일시 중지, <code>Status</code>을 읽으십시오. 정체성을 위해 <code>SchedulerName</code> 및 <code>SchedulerInstanceId</code>을 읽으십시오</p>
<h2 id="hearing-a-reschedule">reschedule를 깎기</h2>
<p>리스케일 콜백이 없습니다. <code>RescheduleJob</code>은이 순서에서 두 가지를 제기 한 후 저장소이 트리거를 교체했습니다.</p>
<table>
<thead>
<tr>
<th>주문</th>
<th>Callback</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td><code>JobUnscheduled</code></td>
<td>오래된 트리거의 열쇠</td>
</tr>
<tr>
<td>2</td>
<td><code>JobScheduled</code></td>
<td>새로운 트리거</td>
</tr>
</tbody></table>
<ul>
<li>오래된 트리거가 발견되지 않을 때 아무 것도 제기되지 않습니다.</li>
<li><code>AddTrigger</code> 또는 <code>ScheduleJob</code> 등록을 영구 저장소에 다시 승인하는 시작은 이미 저장 된 각 트리거를 다시 놓습니다. 그래서 쌍이 너무 제기됩니다. 트리거는 실행 상태와 그 일시 정지를 유지 (시작 유지를 참조), 그리고 <code>TriggerPaused</code>는 일시 중지에 대 한 제기. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></li>
<li><code>UpdateTriggerDetails</code>는 실행 시간을 유지하고 아무것도 제기합니다.</li>
<li>호출을 만드는 스케줄러만 그 자리에 올리는다. 클러스터의 다른 노드는 아무것도 듣지 않는다.</li>
</ul>
<h2 id="hearing-an-interrupt">중단을 표하는 설명</h2>
<p><code>JobInterrupted</code>는 실행 인스턴스 ID에 의해 실행 이름을, <code>IJobExecutionContext.FireInstanceId</code> 작업 리스너는 볼. 그것은 그 실행 <code>IJobListener.JobWasExecuted</code>에 대해 명령하지 않습니다:</p>
<ul>
<li>스케줄러는 첫 번째 실행의 토큰을 취소하고, <code>JobInterrupted</code>을 중단한 스레드에 올리고, <code>JobWasExecuted</code>가 실행될 수 있습니다.</li>
<li>작업 타임 아웃은 타이머의 스레드에 중단하므로 <code>JobInterrupted</code>은 <code>Shutdown(waitForJobsToComplete: true)</code>가 반환 된 후 도착 할 수 있습니다. <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></li>
<li>실행 스레드행를 추적하는 리스너는 이미 떨어졌다는 실행를 위해 <code>JobInterrupted</code>을 받아 들일 수 있습니다.</li>
</ul>
<h2 id="reporting-an-error">오류를보고</h2>
<p><code>SchedulerError</code>은 무언가가 심각하게 잘못되었을 때 제기됩니다. 내장 할 수없는 작업, 실패를 유지하는 작업 저장소, 그 threw. <code>SchedulerErrorContext</code>는 잘못되었는지, 스케줄러가 알고있는, 어느 트리거, 작업 및 회계 :</p>
<pre data-lang="csharp"><code>public sealed record SchedulerErrorContext
{
    public required string Message { get; init; }
    public required SchedulerException Exception { get; init; }
    public TriggerKey? TriggerKey { get; init; }
    public JobKey? JobKey { get; init; }
    public string? FireInstanceId { get; init; }
}</code></pre>
<p>세 개의 키는 트리거 또는 연결 복원에 도달하지 않는 스캔과 같은 이름에 아무것도 없을 때 null입니다. 모든 3개의 필링 채우기 안쪽에 각 실패:</p>
<pre data-lang="csharp"><code>public ValueTask SchedulerError(IScheduler scheduler, SchedulerErrorContext errorContext, CancellationToken cancellationToken = default)
{
    if (errorContext.TriggerKey is { } triggerKey)
    {
        return scheduler.PauseTrigger(triggerKey, cancellationToken);
    }

    logger.LogError(errorContext.Exception, "{Message}", errorContext.Message);
    return default;
}</code></pre>
<h2 id="registering">이름 *</h2>
<p><code>ISchedulerListener</code>을 구현하는 모든 객체는 스케줄러 <code>ListenerManager</code>로 등록할 수 있습니다.</p>
<p>스케줄러 리스너는 <code>Name</code>에 의해 식별되며, 기본적으로 타입의 이름을 지정합니다. 주어진 이름의 두 번째 리스너는 첫 번째를 대체하므로 <code>Name</code>을 통해 동일한 스케줄러와 하나의 유형의 여러 인스턴스를 등록하면 됩니다.</p>
<p><strong>SchedulerListener 추가:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddSchedulerListener(mySchedListener);</code></pre>
<p><code>SchedulerListener</code> 제거 :</p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.RemoveSchedulerListener(mySchedListener.Name);</code></pre>
<p>스케줄러가 구성되는 애플리케이션에 속한 리스너 등록. 컨테이너는 그것을 건설하고, 스케줄러가 시작되기 전에 장소로, 그래서 시작을 듣고 알림을 시작:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.AddSchedulerListener&lt;AuditSchedulerListener&gt;();
});</code></pre>
<p>Overloads는 인스턴스를 구축하거나 서비스 제공 업체에 공장, 작업 및 트리거 리스너를위한 것들과 같은. <a href="#/quartz-4.x/tutorial/trigger-and-job-listeners#registering-listeners-with-the-container">↗ 컨테이너와 함께 청취를 등록합니다</a></p>
`,
  en: `<p>SchedulerListeners are like <code>ITriggerListener</code>s and <code>IJobListener</code>s, but receive events from the scheduler
itself, not necessarily about a specific trigger or job: a job or trigger added or removed, a serious error
in the scheduler, the scheduler shutting down, and others.</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Make sure your scheduler listeners never throw an exception (use a try-catch) and that they can handle internal problems.
Quartz can get in unpredictable state when it is unable to determine whether required logic in listener was completed successfully when listener notification failed.</p>
</blockquote>
<p><strong>The ISchedulerListener Interface</strong></p>
<pre data-lang="csharp"><code>public interface ISchedulerListener
{
    string Name =&gt; GetType().Name;

    ValueTask JobScheduled(IScheduler scheduler, ITrigger trigger, CancellationToken cancellationToken = default);

    ValueTask JobUnscheduled(IScheduler scheduler, TriggerKey triggerKey, CancellationToken cancellationToken = default);

    ValueTask TriggerFinalized(IScheduler scheduler, ITrigger trigger, CancellationToken cancellationToken = default);

    ValueTask TriggersPaused(IScheduler scheduler, string? triggerGroup, CancellationToken cancellationToken = default);

    ValueTask TriggersResumed(IScheduler scheduler, string? triggerGroup, CancellationToken cancellationToken = default);

    ValueTask JobsPaused(IScheduler scheduler, string? jobGroup, CancellationToken cancellationToken = default);

    ValueTask JobsResumed(IScheduler scheduler, string? jobGroup, CancellationToken cancellationToken = default);

    ValueTask SchedulerError(IScheduler scheduler, SchedulerErrorContext errorContext, CancellationToken cancellationToken = default);

    ValueTask SchedulerShutdown(IScheduler scheduler, CancellationToken cancellationToken = default);

    // ...and the rest; every member has a do-nothing default implementation, so implement only what you care about
}</code></pre>
<p>A null group in <code>JobsPaused</code>, <code>JobsResumed</code>, <code>TriggersPaused</code> or <code>TriggersResumed</code> means every group.</p>
<h2 id="every-callback-names-its-scheduler">Every callback names its scheduler</h2>
<p>No scheduler-listener callback runs inside a firing, so every member takes the scheduler as its first
argument. One listener instance can then serve several schedulers in one host and know which one it is
hearing from:</p>
<pre data-lang="csharp"><code>public sealed class AuditSchedulerListener : ISchedulerListener
{
    public ValueTask TriggerPaused(IScheduler scheduler, TriggerKey triggerKey, CancellationToken cancellationToken = default)
    {
        logger.LogInformation("{SchedulerName} paused {TriggerKey}", scheduler.SchedulerName, triggerKey);
        return default;
    }
}</code></pre>
<p>The argument is the scheduler itself, so the listener can act on it: pause the trigger, read <code>Status</code>,
ask for the job. For identity only, read <code>SchedulerName</code> and <code>SchedulerInstanceId</code>.</p>
<h2 id="hearing-a-reschedule">Hearing a reschedule</h2>
<p>There is no reschedule callback. <code>RescheduleJob</code> raises two, in this order, once the store has replaced the
trigger:</p>
<table>
<thead>
<tr>
<th>Order</th>
<th>Callback</th>
<th>Receives</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td><code>JobUnscheduled</code></td>
<td>the old trigger's key</td>
</tr>
<tr>
<td>2</td>
<td><code>JobScheduled</code></td>
<td>the new trigger</td>
</tr>
</tbody></table>
<ul>
<li>Nothing is raised when the old trigger is not found.</li>
<li>A start that re-applies an <code>AddTrigger</code> or <code>ScheduleJob</code> registration to a persistent store reschedules
each trigger already stored, so the pair is raised then too. The trigger keeps its run state and its pause
(see <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">What a start keeps</a>), and no <code>TriggerPaused</code> is
raised for a pause it kept.</li>
<li><code>UpdateTriggerDetails</code> keeps the fire times and raises nothing.</li>
<li>Only the scheduler that made the call raises them. Other nodes of a cluster hear nothing.</li>
</ul>
<h2 id="hearing-an-interrupt">Hearing an interrupt</h2>
<p><code>JobInterrupted</code> names the firing by its fire instance id, the <code>IJobExecutionContext.FireInstanceId</code> job
listeners see. It is not ordered against that firing's <code>IJobListener.JobWasExecuted</code>:</p>
<ul>
<li>The scheduler cancels the firing's token first, then raises <code>JobInterrupted</code> on the thread that
interrupted. The job can stop, and <code>JobWasExecuted</code> run, before it arrives.</li>
<li>A <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">job timeout</a> interrupts on its timer's thread, so its
<code>JobInterrupted</code> can arrive after <code>Shutdown(waitForJobsToComplete: true)</code> has returned.</li>
<li>A listener that tracks running firings must accept a <code>JobInterrupted</code> for a firing it has already dropped.</li>
</ul>
<h2 id="reporting-an-error">Reporting an error</h2>
<p><code>SchedulerError</code> is raised when something goes seriously wrong: a job that could not be built, a job store
that keeps failing, a job that threw. Its <code>SchedulerErrorContext</code> says what went wrong and, where the
scheduler knows, for which trigger, job and firing:</p>
<pre data-lang="csharp"><code>public sealed record SchedulerErrorContext
{
    public required string Message { get; init; }
    public required SchedulerException Exception { get; init; }
    public TriggerKey? TriggerKey { get; init; }
    public JobKey? JobKey { get; init; }
    public string? FireInstanceId { get; init; }
}</code></pre>
<p>The three keys are null when there is nothing to name, such as a scan that never reached a trigger or a
store retrying a connection. Every failure inside a firing fills in all three:</p>
<pre data-lang="csharp"><code>public ValueTask SchedulerError(IScheduler scheduler, SchedulerErrorContext errorContext, CancellationToken cancellationToken = default)
{
    if (errorContext.TriggerKey is { } triggerKey)
    {
        return scheduler.PauseTrigger(triggerKey, cancellationToken);
    }

    logger.LogError(errorContext.Exception, "{Message}", errorContext.Message);
    return default;
}</code></pre>
<h2 id="registering">Registering</h2>
<p>Any object implementing <code>ISchedulerListener</code> can be registered with the scheduler's <code>ListenerManager</code>.</p>
<p>A scheduler listener is identified by its <code>Name</code>, which defaults to the type's name. Registering a second
listener under a taken name replaces the first, so override <code>Name</code> if you register several instances of
one type with the same scheduler.</p>
<p><strong>Adding a SchedulerListener:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddSchedulerListener(mySchedListener);</code></pre>
<p><strong>Removing a SchedulerListener:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.RemoveSchedulerListener(mySchedListener.Name);</code></pre>
<p>Register a listener that belongs to the application where the scheduler is configured. The container
constructs it, and it is in place before the scheduler starts, so it also hears the starting and started
notifications:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.AddSchedulerListener&lt;AuditSchedulerListener&gt;();
});</code></pre>
<p>Overloads take an instance you built or a factory over the service provider, like
<a href="#/quartz-4.x/tutorial/trigger-and-job-listeners#registering-listeners-with-the-container">the ones for job and trigger listeners</a>.</p>
`
})
