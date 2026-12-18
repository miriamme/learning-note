// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/trigger-and-job-listeners", {
  ko: `<p>Listeners는 스케줄러에서 이벤트를 하는 객체입니다. 대부분의 애플리케이션은 그(것)들을 필요로 하지 않습니다; 애플리케이션은 그것을 지적하지 않고 이벤트에 대해 듣는 경우에 하나를 사용.</p>
<table>
<thead>
<tr>
<th>Listener</th>
<th>이벤트</th>
</tr>
</thead>
<tbody><tr>
<td><code>ITriggerListener</code></td>
<td>트리거 실행, 불, 및 완료 (일은 트리거가 완료되었습니다)</td>
</tr>
<tr>
<td><code>IJobListener</code></td>
<td>작업은 실행에 관한 것입니다, vetoed, 보고 진행, 또는 완료</td>
</tr>
</tbody></table>
<blockquote class="danger">
<p><strong>DANGER</strong>는 트리거와 작업 리스너가 예외를 던지지 않도록하십시오 (시험을 사용) 그리고 그들은 내부 문제를 처리 할 수 있습니다. 리스너는 필링 비용을 절감합니다.</p>
<ul>
<li>작업이 버려지기 전에 던지는 것은 실행되지 않습니다.</li>
<li>그 후 던져는 것은 그것을 할 수 없습니다 : 작업이 실행되고 트리거는 그것이 무엇을하고 있는지 결정했습니다.</li>
</ul>
<p>실패가 <code>ISchedulerListener.SchedulerError</code>을 통해 스케줄러 리스너에게 보고되는 방법, 리스너 및 청취를 지명하는 <code>JobExecutionProcessException</code>에 감싸인다. 트리거는 <code>[DisallowConcurrentExecution]</code> 작업이 차단 된 것을 포함하여 출시됩니다. 아무것도 찔러 져 버리지 않습니다.</p>
</blockquote>
<p><strong>ITriggerListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>public interface ITriggerListener
{
    string Name =&gt; GetType().Name;

    ValueTask TriggerFired(ITrigger trigger, IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask&lt;bool&gt; VetoJobExecution(ITrigger trigger, IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask TriggerMisfired(ITrigger trigger, IScheduler scheduler, CancellationToken cancellationToken = default);

    ValueTask TriggerComplete(ITrigger trigger, IJobExecutionContext context, SchedulerInstruction triggerInstructionCode, CancellationToken cancellationToken = default);
}</code></pre>
<ul>
<li><code>triggerInstructionCode</code>은 <code>SchedulerInstruction</code>의 트리거가 이 실행을 반환합니다 : 스케줄러가 <code>NoInstruction</code>에서 <code>SetTriggerComplete</code>로 <code>DeleteTrigger</code>로 트리거로 할 것입니다.</li>
<li>모든 콜백은 트리거로 이동합니다. 그 중 세는 실행 안쪽에 실행하고 <code>context.Scheduler</code>을 통해 스케줄러에 도달합니다. <code>TriggerMisfired</code>는 실행이 없으므로 스케줄러가 직접 걸립니다.</li>
</ul>
<pre data-lang="csharp"><code>public ValueTask TriggerMisfired(ITrigger trigger, IScheduler scheduler, CancellationToken cancellationToken = default)
{
    logger.LogWarning("{SchedulerName} missed {TriggerKey}", scheduler.SchedulerName, trigger.Key);
    return default;
}</code></pre>
<p><strong>IJobListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>public interface IJobListener
{
    string Name =&gt; GetType().Name;

    ValueTask JobToBeExecuted(IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask JobExecutionVetoed(IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask JobWasExecuted(IJobExecutionContext context, JobExecutionException? jobException, CancellationToken cancellationToken = default);

    ValueTask JobProgressChanged(IJobExecutionContext context, FireInstanceProgress progress, CancellationToken cancellationToken = default);
}</code></pre>
<ul>
<li>실행이 성공하거나 취소되면 <code>jobException</code>이 null이므로 기록하기 전에 null 여부를 확인하세요. <code>JobRunReport.Failed</code>를 보고하고 반환한 경우에는 요약이 메시지로 들어 있는 <code>JobExecutionException</code>이 전달되며 <code>InnerException</code>은 <code>JobReportedFailureException</code>입니다. <a href="#/quartz-4.x/how-tos/job-outcomes#report-or-throw">↗ 보고서 또는 던지기</a></li>
<li><code>JobProgressChanged</code>은 이 과정에서 <code>context.ReportProgress</code>를 듣고, 최대 두 번째를 한 번에 실행하고 변경 만. 여기에 던지는 청중들은 기록되어 아무것도 쫓아냅니다. <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#hear-progress-in-a-listener">리스너에서 Hear 진행 상황</a>을 보십시오.</li>
</ul>
<h2 id="using-your-own-listeners">자신의 인스트럭터를 사용하여</h2>
<p><code>ITriggerListener</code>, <code>IJobListener</code> 또는 둘 다 구현. 인스트럭터는 <code>Name</code> 속성 반환 이름으로 실행 시간에 스케줄러에 등록됩니다.</p>
<p>모든 인터페이스의 구성원은 기본 구현이 있습니다: 알림은 아무것도하지 않으며 <code>Name</code>은 유형의 이름을 반환합니다. 필요한 이벤트 만 구현합니다. Declare <code>Name</code>은 같은 스케줄러와 하나의 유형의 여러 인스턴스를 등록할 때만만 가능합니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 그 기본값 때문에, 그 서명이 컴파일 오류가 아니라면, 인터페이스의 일치하지 않는 메소드. 그것은 아무것도 구현, 과 기본은 대신 실행. Quartz은 등록할 때 이러한 청취를 거부하며, 방법과 서명을 해서는 안됩니다.</p>
</blockquote>
<p>Listeners는 Scheduler's <code>ListenerManager</code>에 등록되어, 작업 선택 또는 리스너가 듣는 일치점과 함께 등록됩니다.</p>
<blockquote>
<p><strong>TIP</strong> 인스트럭터는 실행 시간에 등록되어 있으며 작업 및 트리거로 <code>JobStore</code>에 저장되지 않습니다. 그들은 일반적으로 애플리케이션과 통합 포인트이므로 애플리케이션을 다시 등록합니다.</p>
</blockquote>
<p><strong>1개의 일:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, Matchers.Key(new JobKey("myJobName", "myJobGroup")));</code></pre>
<p><strong>그룹의 모든 작업:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup"));</code></pre>
<p><strong>두 그룹의 모든 작업:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener,
    GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup").Or(GroupMatcher&lt;JobKey&gt;.GroupEquals("yourGroup")));</code></pre>
<p><strong>모든 작업:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, Matchers.AllJobs());</code></pre>
<ul>
<li>매직은 또한 각 일을 의미하지 않습니다: <code>AddJobListener(myJobListener)</code>.</li>
<li>매칭자는 등록에만 적용됩니다. 변경하려면, 같은 이름 아래를 등록하십시오. 새로운 등록은 리스너와 일치자를 함께 대체합니다.</li>
<li>인스트럭터는 등록 순서로 표기되며, 그 순서는 보장됩니다. 그래서 한 명의 리스너는 다음 읽음을 준비 할 수 있습니다. 같은 이름으로 등록은 리스너의 장소를 유지. 다른 후 등록 된 리스너는 마지막으로 통보됩니다.</li>
<li><code>Matchers</code>는 루트를 구축: <code>Matchers.AllJobs()</code>, <code>Matchers.AllTriggers()</code>, <code>Matchers.Key(key)</code>, <code>Matchers.Group&lt;JobKey&gt;(StringOperator.StartsWith, "a")</code>, <code>Matchers.Name&lt;JobKey&gt;(…)</code>. 어떤 매치자는 <code>And</code>, <code>Or</code> 및 <code>Not</code> 확장 방법과 구성.</li>
</ul>
<h2 id="registering-listeners-with-the-container">컨테이너와 함께 청취를 등록합니다</h2>
<p>스케줄러가 구성되는 애플리케이션에 속한 리스너를 등록하십시오. 컨테이너는 다음과 같이 구성됩니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // every job
    q.AddJobListener&lt;AuditListener&gt;();

    // only the reporting group, and only triggers whose name starts with "nightly"
    q.AddJobListener&lt;ReportAuditListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("reports"));
    q.AddTriggerListener&lt;NightlyListener&gt;(NameMatcher&lt;TriggerKey&gt;.NameStartsWith("nightly"));

    // an instance you built yourself, or a factory over the provider
    q.AddTriggerListener(new VetoWeekends(), Matchers.AllTriggers());
    q.AddJobListener(provider =&gt; new MeteredListener(provider.GetRequiredService&lt;IMeterFactory&gt;()));
});</code></pre>
<p><code>ListenerManager</code> 통화는 동일한 등록이므로 스케줄러가 시작되기 전에 완료되므로 호스트의 시작 후크가 없는 재시작을 살아야 합니다.</p>
<h2 id="holding-on-to-a-running-job-s-context">실행 작업의 상황에 파악</h2>
<p>이 과정에서 실행되는 실행을 유지하려면, 작업 리스너를 사용합니다. <code>IScheduler.QueryFireInstances</code>은 클러스터를 가로지르는 <code>FireInstance</code>의 투사로 키, 시간, 소유 노드를 갖습니다. 작업 인스턴스가 포함되지 않습니다, 합병 작업 데이터 맵, 결과 또는 취소 핸들, 그 존재는 작업 실행.</p>
<p>리스너는 상황에 따라 유지하고 <code>IJobExecutionContext.FireInstanceId</code>에 의해 키가 붙은 실행을 위해 유지하여 목록에서 행을 일치시킵니다. 마이그레이션 가이드는 코드, 약 30 줄, 어떤 실행중인 목록입니다. <a href="#/quartz-4.x/migration-guide#what-is-running-is-a-listing-not-a-list-of-contexts">↗ 실행은 목록이 아니라, context의 목록이 아닙니다</a></p>
<h2 id="a-listener-or-a-middleware">리스너 또는 미들웨어?</h2>
<p>Listeners 만 통지합니다. 리스너는 작업이 실행되고 무슨 일이 있었는지 말해주고, 실행은 알림 사이에 발생합니다. 리스너는 범위 또는 스탑 워치에서 전화를 감싸지 못하거나, 그것을 건너거나, 또는 캐치하거나 예외를 번역할 수 없습니다. 예외는 이미 분류되고 트리거의 운명은 결정됩니다.</p>
<table>
<thead>
<tr>
<th>필요</th>
<th>용도</th>
</tr>
</thead>
<tbody><tr>
<td>실행을 둘러싼: 로그 범위, 10ant context, 타이밍, 제3자 예외를 번역</td>
<td>작업 실행 중첩 <a href="#/quartz-4.x/tutorial/job-execution-middleware">↗ 작업 실행 미들웨어</a></td>
</tr>
<tr>
<td>관찰 : 완료 감사, 다음 작업을 체인, 카운트 실패</td>
<td>연인과 연인을 선택하기 위해 연인과 (middleware has none)</td>
</tr>
<tr>
<td>veto it</td>
<td><code>ITriggerListener.VetoJobExecution</code></td>
</tr>
</tbody></table>
<p>veto는 스케줄러의 자체 refusal이며 <code>JobExecutionVetoed</code>을 올리는 것입니다. 작업을 건너뛰는 중간에는 파이프라인 밖에 보이지 않습니다.</p>
`,
  en: `<p>Listeners are objects you create to act on events in the scheduler. Most applications do not need them;
use one when the application must hear about events without the job notifying it.</p>
<table>
<thead>
<tr>
<th>Listener</th>
<th>Events</th>
</tr>
</thead>
<tbody><tr>
<td><code>ITriggerListener</code></td>
<td>trigger firings, misfires, and completions (the job the trigger fired has finished)</td>
</tr>
<tr>
<td><code>IJobListener</code></td>
<td>a job is about to run, was vetoed, reported progress, or has finished</td>
</tr>
</tbody></table>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Make sure your trigger and job listeners never throw an exception (use a try-catch) and that they can handle
internal problems. A throwing listener costs the <em>firing</em>:</p>
<ul>
<li>one that throws before the job runs abandons the firing, so the job does not run;</li>
<li>one that throws after cannot undo it: the job has run and the trigger has decided what it wants done.</li>
</ul>
<p>Either way the failure is reported to the scheduler listeners through <code>ISchedulerListener.SchedulerError</code>,
wrapped in a <code>JobExecutionProcessException</code> that names the listener and the firing. The trigger is
released, including the siblings a <code>[DisallowConcurrentExecution]</code> job was blocking. Nothing gets stuck;
the firing is lost.</p>
</blockquote>
<p><strong>The ITriggerListener Interface</strong></p>
<pre data-lang="csharp"><code>public interface ITriggerListener
{
    string Name =&gt; GetType().Name;

    ValueTask TriggerFired(ITrigger trigger, IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask&lt;bool&gt; VetoJobExecution(ITrigger trigger, IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask TriggerMisfired(ITrigger trigger, IScheduler scheduler, CancellationToken cancellationToken = default);

    ValueTask TriggerComplete(ITrigger trigger, IJobExecutionContext context, SchedulerInstruction triggerInstructionCode, CancellationToken cancellationToken = default);
}</code></pre>
<ul>
<li><code>triggerInstructionCode</code> is the <code>SchedulerInstruction</code> the trigger returned for this fire: what the
scheduler will do with the trigger, from <code>NoInstruction</code> through <code>SetTriggerComplete</code> to
<code>DeleteTrigger</code>.</li>
<li>Every callback leads with the trigger. Three of them run inside a firing and reach the scheduler
through <code>context.Scheduler</code>. <code>TriggerMisfired</code> has no execution, so it takes the scheduler directly:</li>
</ul>
<pre data-lang="csharp"><code>public ValueTask TriggerMisfired(ITrigger trigger, IScheduler scheduler, CancellationToken cancellationToken = default)
{
    logger.LogWarning("{SchedulerName} missed {TriggerKey}", scheduler.SchedulerName, trigger.Key);
    return default;
}</code></pre>
<p><strong>The IJobListener Interface</strong></p>
<pre data-lang="csharp"><code>public interface IJobListener
{
    string Name =&gt; GetType().Name;

    ValueTask JobToBeExecuted(IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask JobExecutionVetoed(IJobExecutionContext context, CancellationToken cancellationToken = default);

    ValueTask JobWasExecuted(IJobExecutionContext context, JobExecutionException? jobException, CancellationToken cancellationToken = default);

    ValueTask JobProgressChanged(IJobExecutionContext context, FireInstanceProgress progress, CancellationToken cancellationToken = default);
}</code></pre>
<ul>
<li><code>jobException</code> is null when the run succeeded or was cancelled, so check for null before logging it. A job
that reported <code>JobRunReport.Failed</code> and returned is handed a <code>JobExecutionException</code> with the summary as
its message, whose <code>InnerException</code> is a <code>JobReportedFailureException</code>. See
<a href="#/quartz-4.x/how-tos/job-outcomes#report-or-throw">Report or throw</a>.</li>
<li><code>JobProgressChanged</code> hears <code>context.ReportProgress</code> in this process, at most once a second per firing
and only on a change. A listener that throws here is logged and costs the firing nothing. See
<a href="#/quartz-4.x/how-tos/progress-and-execution-logs#hear-progress-in-a-listener">Hear progress in a listener</a>.</li>
</ul>
<h2 id="using-your-own-listeners">Using Your Own Listeners</h2>
<p>Implement <code>ITriggerListener</code>, <code>IJobListener</code>, or both. Listeners are registered with the scheduler at run
time under the name their <code>Name</code> property returns.</p>
<p>Every member of both interfaces has a default implementation: notifications do nothing, and <code>Name</code>
returns the type's name. Implement only the events you need. Declare <code>Name</code> only when you register
several instances of one type with the same scheduler.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Because of those defaults, a method whose <em>signature</em> does not match the interface's is not a compile
error. It implements nothing, and the default runs instead. Quartz refuses such a listener when it is
registered, naming the method and the signature it should have.</p>
</blockquote>
<p>Listeners are registered with the scheduler's <code>ListenerManager</code>, with a matcher that selects the jobs or
triggers the listener hears about.</p>
<blockquote>
<p><strong>TIP</strong> 
Listeners are registered at run time and are <strong>NOT</strong> stored in the JobStore with the jobs and triggers.
They are usually an integration point with your application, so re-register them every time the
application runs.</p>
</blockquote>
<p><strong>One job:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, Matchers.Key(new JobKey("myJobName", "myJobGroup")));</code></pre>
<p><strong>All jobs of a group:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup"));</code></pre>
<p><strong>All jobs of two groups:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener,
    GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup").Or(GroupMatcher&lt;JobKey&gt;.GroupEquals("yourGroup")));</code></pre>
<p><strong>All jobs:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, Matchers.AllJobs());</code></pre>
<ul>
<li>No matcher also means every job: <code>AddJobListener(myJobListener)</code>.</li>
<li>Matchers are given only at registration. To change them, register again under the same name; the new
registration replaces the listener and its matchers together.</li>
<li>Listeners are notified in registration order, and that order is guaranteed, so one listener can
prepare something the next reads. Re-registering under the same name keeps the listener's place. A
listener registered after another was removed is notified last.</li>
<li><code>Matchers</code> builds the roots: <code>Matchers.AllJobs()</code>, <code>Matchers.AllTriggers()</code>, <code>Matchers.Key(key)</code>,
<code>Matchers.Group&lt;JobKey&gt;(StringOperator.StartsWith, "a")</code>, <code>Matchers.Name&lt;JobKey&gt;(…)</code>. Any matcher
composes with the <code>And</code>, <code>Or</code> and <code>Not</code> extension methods.</li>
</ul>
<h2 id="registering-listeners-with-the-container">Registering listeners with the container</h2>
<p>Register a listener that belongs to the application where the scheduler is configured. The container
constructs it:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // every job
    q.AddJobListener&lt;AuditListener&gt;();

    // only the reporting group, and only triggers whose name starts with "nightly"
    q.AddJobListener&lt;ReportAuditListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("reports"));
    q.AddTriggerListener&lt;NightlyListener&gt;(NameMatcher&lt;TriggerKey&gt;.NameStartsWith("nightly"));

    // an instance you built yourself, or a factory over the provider
    q.AddTriggerListener(new VetoWeekends(), Matchers.AllTriggers());
    q.AddJobListener(provider =&gt; new MeteredListener(provider.GetRequiredService&lt;IMeterFactory&gt;()));
});</code></pre>
<p>This is the same registration the <code>ListenerManager</code> calls perform, done before the scheduler starts, so
it survives a restart of the host without a startup hook of your own.</p>
<h2 id="holding-on-to-a-running-job-s-context">Holding on to a running job's context</h2>
<p>To keep hold of executions running in this process, use a job listener. <code>IScheduler.QueryFireInstances</code>
lists firings across the cluster as <code>FireInstance</code> projections with keys, times and the owning node. It
does not include the job instance, the merged job data map, the result or the cancellation handle,
because those exist only where the job runs.</p>
<p>A listener gets the context and can keep it for the execution, keyed by
<code>IJobExecutionContext.FireInstanceId</code> to match rows from the listing. The migration guide has the code,
about thirty lines, under
<a href="#/quartz-4.x/migration-guide#what-is-running-is-a-listing-not-a-list-of-contexts">what is running is a listing</a>.</p>
<h2 id="a-listener-or-a-middleware">A listener or a middleware?</h2>
<p>Listeners only notify. A listener is told a job is about to run and told what it did; the execution
happens between the notifications. A listener cannot wrap the call in a scope or a stopwatch, skip it, or
catch or translate its exception: the exception is already classified and the trigger's fate decided.</p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td><em>surround</em> the execution: a log scope, a tenant context, a timing, translating a third-party exception</td>
<td>a <a href="#/quartz-4.x/tutorial/job-execution-middleware">job execution middleware</a></td>
</tr>
<tr>
<td><em>observe</em> it: audit a completion, chain the next job, count failures</td>
<td>a listener, with matchers to choose jobs and triggers (middleware has none)</td>
</tr>
<tr>
<td>veto it</td>
<td><code>ITriggerListener.VetoJobExecution</code></td>
</tr>
</tbody></table>
<p>A veto is the scheduler's own refusal and raises <code>JobExecutionVetoed</code>. A middleware that skips the job is
invisible outside the pipeline.</p>
`
})
