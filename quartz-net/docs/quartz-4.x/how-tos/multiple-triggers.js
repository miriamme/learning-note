// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/multiple-triggers", {
  ko: `<p>작업은 어떤 수의 트리거를 가질 수 있습니다. 작업에 데이터를 매핑하는 모든 주식을 넣어, 각 실행의 자체 데이터를 트리거에. Quartz은 작업 실행 전에 두 개의 합병; 공유 키에 트리거의 값이 승리합니다.</p>
<p>예 일 모두 읽습니다 :</p>
<pre data-lang="csharp"><code>public sealed class CustomerProcessJob : IJob
{
    public static readonly JobKey Key = new("customer-process", "batch");

    private readonly ILogger&lt;CustomerProcessJob&gt; logger;

    public CustomerProcessJob(ILogger&lt;CustomerProcessJob&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobDataMap data = context.MergedJobDataMap;

        string? customerId = data.GetString("CustomerId");
        int batchSize = data.GetInt("batch-size");

        logger.LogInformation("CustomerId={CustomerId} batch-size={BatchSize}", customerId, batchSize);
        return default;
    }
}</code></pre>
<h2 id="one-job-two-triggers">하나의 작업, 두 개의 트리거</h2>
<p>한 번 작업 등록하고 두 개의 트리거를 제공, 각각의 자신의 데이터:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;CustomerProcessJob&gt;(j =&gt; j
        .WithIdentity(CustomerProcessJob.Key)
        .StoreDurably()
        .UsingJobData("batch-size", 50));

    q.AddTrigger&lt;CustomerProcessJob&gt;(t =&gt; t
        .ForJob(CustomerProcessJob.Key)
        .WithIdentity("customer-1-hourly")
        .UsingJobData("CustomerId", "1")
        .WithCronSchedule("0 0 * ? * *"));

    q.AddTrigger&lt;CustomerProcessJob&gt;(t =&gt; t
        .ForJob(CustomerProcessJob.Key)
        .WithIdentity("customer-2-nightly")
        .UsingJobData("CustomerId", "2")
        .UsingJobData("batch-size", 500)   // this trigger overrides the job's value
        .WithCronSchedule("0 0 2 ? * *"));
});</code></pre>
<p>1 시간의 실행 로그 <code>CustomerId=1 batch-size=50</code>; 밤 하나의 로그 <code>CustomerId=2 batch-size=500</code>.</p>
<p><code>StoreDurably()</code>은 작업이 하나 트리거를 따라 오히려 자신의 등록을 할 수 있습니다. 작업이 끝나면 마지막 트리거가 사라지면 삭제됩니다.</p>
<p>동시에 구축 된 동일한 트리거, 고객에게는 시작에 알려지지 않았습니다.</p>
<pre data-lang="csharp"><code>public async ValueTask ScheduleFor(
    IScheduler scheduler,
    IReadOnlyCollection&lt;string&gt; customers,
    CancellationToken cancellationToken)
{
    IJobDetail job = JobBuilder.Create&lt;CustomerProcessJob&gt;()
        .WithIdentity(CustomerProcessJob.Key)
        .StoreDurably()
        .UsingJobData("batch-size", 50)
        .Build();

    await scheduler.AddJob(job, new AddJobOptions { Replace = true }, cancellationToken);

    foreach (string customer in customers)
    {
        ITrigger trigger = TriggerBuilder.Create()
            .WithIdentity($"customer-{customer}", "batch")
            .ForJob(CustomerProcessJob.Key)
            .UsingJobData("CustomerId", customer)
            .WithCronSchedule("0 0 * ? * *")
            .Build();

        await scheduler.ScheduleJob(trigger, cancellationToken: cancellationToken);
    }
}</code></pre>
<p><code>ScheduleJob(trigger)</code>, 작업 세부 사항없이 과부하, 이미 저장 된 작업에 대한 트리거를 일정. 그것은 왜 작업이 더 크게 먼저 추가되는 이유입니다.</p>
<h2 id="once-each-time-the-scheduler-starts">스케줄러가 시작되면</h2>
<p>4.4에서. <code>RunAtStartup(jobKey)</code>은 스케줄러가 시작될 때마다 일을 한 번 실행합니다. 그것은 crontab의 <code>@reboot</code>가 의미하는 것입니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;CustomerProcessJob&gt;(
        trigger =&gt; trigger.WithIdentity("customer-process-hourly").WithCronSchedule("0 0 * ? * *"),
        job =&gt; job.WithIdentity(CustomerProcessJob.Key));

    // And once each time the scheduler starts, so the first run does not wait for the hour.
    q.RunAtStartup(CustomerProcessJob.Key);
});</code></pre>
<table>
<thead>
<tr>
<th>언제</th>
<th>실행</th>
</tr>
</thead>
<tbody><tr>
<td>스케줄러가 시작된 것</td>
<td>한 번 설명합니다. 곧 할 수 있습니다.</td>
</tr>
<tr>
<td>대기 중 내장되어 나중에 시작된다.</td>
<td>한 번, 그 시작</td>
</tr>
<tr>
<td>대역을 나타낸다.</td>
<td>아무 것도</td>
</tr>
<tr>
<td>애플리케이션 재시작</td>
<td>다시 한번</td>
</tr>
<tr>
<td>클러스터의 각 노드가 시작된다.</td>
<td>노드에 한 번</td>
</tr>
</tbody></table>
<ul>
<li>실행은 <code>SchedulerConstants.StartupGroup</code> (<code>QRTZ_STARTUP</code>)의 한 샷 트리거이며, 각 시작에 새로운 이름을 따서 삭제 한 번 실행을 얻었다. <code>context.Trigger.Key.Group</code>는 예정된 한 번부터 시작 실행을 알려줍니다.</li>
<li>일반 트리거입니다: <code>[DisallowConcurrentExecution]</code>, 리스너 및 역사가 적용됩니다. 4.6에서 그것은 그것의 작업의 실행 그룹을 운반합니다, 그래서 한계 및 여정은 너무 적용. <a href="#/quartz-4.x/tutorial/execution-groups#manual-and-startup-firings">↗ 매뉴얼 및 시작 서류</a></li>
<li>멸망한 저장소에서 실행을 갖게 될 때까지 보관됩니다. 충돌이 다른 모든 발포와 같이 회복된다는 것을 실행하십시오.</li>
<li><strong>충돌 방지가 대체되어, 추가되지 않는다.</strong> 같은 노드의 언 파이어드 스타트 트리거가 작업에 대한 같은 노드의 시작. 클러스터에서 다른 노드를 혼자 나타낸다. 그리고 이미 예약되거나 실행된 것은 끝났다.</li>
<li>클러스터에서 <a href="#/quartz-4.x/tutorial/node-affinity">PreferredNode.For</a>을 사용하여 노드에 핀으로 꼿습니다. 노드가 다운되는 동안 다른 노드에 실패합니다. 작업의 실행 그룹을 거부하는 노드는 실행 대기를 남깁니다. <a href="#/quartz-4.x/tutorial/execution-groups#limitations">↗ 제약 사항</a></li>
<li>작업은 그 후, durably 또는 자체의 트리거로 저장해야 합니다. 그렇지 않으면, 시작은 <code>SchedulerException</code>과 실패합니다.</li>
<li>동일한 일을 두 번 등록 한 실행을 낸다.</li>
</ul>
<h2 id="firing-once-with-data-of-its-own">한 번 Firing</h2>
<p><code>TriggerJob</code>는 즉시 저장 된 작업을 실행, 데이터 맵과 같은 방법을 결합 트리거의입니다. 그것은 트리거를 생성하지 않습니다 : 수요에 작업을 실행하는 데 사용, 그것을 일정하지.</p>
<pre data-lang="csharp"><code>JobDataMap data = new() { { "CustomerId", "3" }, { "batch-size", 10 } };
await scheduler.TriggerJob(CustomerProcessJob.Key, data, cancellationToken);</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> <code>GetString</code>은 엄격한 하나의 숫자 접근법은 위조됩니다. <code>GetInt</code>는 <code>50</code>과 <code>"50"</code> 둘 다를 위해 <code>50</code>을 반환합니다. <code>GetString</code>은: 값에 저장되어 있는 값은 <code>"50"</code>보다 null을 반환하고, <code>TryGetString</code>은 false를 반환합니다. <code>GetString</code>과 읽는 작업은 문자열을 부여해야 합니다. <code>StoreJobDataAsStrings</code>를 사용한 영구 저장소에서는 모든 것이 저장되어 문자열로 다시 읽을 수 없기 때문에 발생합니다.</p>
</blockquote>
`,
  en: `<p>A job can have any number of triggers. Put the data every firing shares on the job, and each firing's own
data on its trigger. Quartz merges the two before the job runs; on a shared key the trigger's value wins.</p>
<p>The example job reads both:</p>
<pre data-lang="csharp"><code>public sealed class CustomerProcessJob : IJob
{
    public static readonly JobKey Key = new("customer-process", "batch");

    private readonly ILogger&lt;CustomerProcessJob&gt; logger;

    public CustomerProcessJob(ILogger&lt;CustomerProcessJob&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobDataMap data = context.MergedJobDataMap;

        string? customerId = data.GetString("CustomerId");
        int batchSize = data.GetInt("batch-size");

        logger.LogInformation("CustomerId={CustomerId} batch-size={BatchSize}", customerId, batchSize);
        return default;
    }
}</code></pre>
<h2 id="one-job-two-triggers">One job, two triggers</h2>
<p>Register the job once and give it two triggers, each with its own data:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;CustomerProcessJob&gt;(j =&gt; j
        .WithIdentity(CustomerProcessJob.Key)
        .StoreDurably()
        .UsingJobData("batch-size", 50));

    q.AddTrigger&lt;CustomerProcessJob&gt;(t =&gt; t
        .ForJob(CustomerProcessJob.Key)
        .WithIdentity("customer-1-hourly")
        .UsingJobData("CustomerId", "1")
        .WithCronSchedule("0 0 * ? * *"));

    q.AddTrigger&lt;CustomerProcessJob&gt;(t =&gt; t
        .ForJob(CustomerProcessJob.Key)
        .WithIdentity("customer-2-nightly")
        .UsingJobData("CustomerId", "2")
        .UsingJobData("batch-size", 500)   // this trigger overrides the job's value
        .WithCronSchedule("0 0 2 ? * *"));
});</code></pre>
<p>The hourly firing logs <code>CustomerId=1 batch-size=50</code>; the nightly one logs <code>CustomerId=2 batch-size=500</code>.</p>
<p><code>StoreDurably()</code> lets the job be registered on its own rather than alongside one trigger. Without it the job
is deleted as soon as its last trigger is gone.</p>
<p>The same triggers built at run time, for customers not known at startup:</p>
<pre data-lang="csharp"><code>public async ValueTask ScheduleFor(
    IScheduler scheduler,
    IReadOnlyCollection&lt;string&gt; customers,
    CancellationToken cancellationToken)
{
    IJobDetail job = JobBuilder.Create&lt;CustomerProcessJob&gt;()
        .WithIdentity(CustomerProcessJob.Key)
        .StoreDurably()
        .UsingJobData("batch-size", 50)
        .Build();

    await scheduler.AddJob(job, new AddJobOptions { Replace = true }, cancellationToken);

    foreach (string customer in customers)
    {
        ITrigger trigger = TriggerBuilder.Create()
            .WithIdentity($"customer-{customer}", "batch")
            .ForJob(CustomerProcessJob.Key)
            .UsingJobData("CustomerId", customer)
            .WithCronSchedule("0 0 * ? * *")
            .Build();

        await scheduler.ScheduleJob(trigger, cancellationToken: cancellationToken);
    }
}</code></pre>
<p><code>ScheduleJob(trigger)</code>, the overload without a job detail, schedules a trigger against a job that is already
stored. That is why the job is added durably first.</p>
<h2 id="once-each-time-the-scheduler-starts">Once each time the scheduler starts</h2>
<p>From 4.4. <code>RunAtStartup(jobKey)</code> runs a job once whenever the scheduler starts, beside its own triggers. It is
what a crontab's <code>@reboot</code> means.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;CustomerProcessJob&gt;(
        trigger =&gt; trigger.WithIdentity("customer-process-hourly").WithCronSchedule("0 0 * ? * *"),
        job =&gt; job.WithIdentity(CustomerProcessJob.Key));

    // And once each time the scheduler starts, so the first run does not wait for the hour.
    q.RunAtStartup(CustomerProcessJob.Key);
});</code></pre>
<table>
<thead>
<tr>
<th>When</th>
<th>Runs</th>
</tr>
</thead>
<tbody><tr>
<td>The scheduler starts</td>
<td>once, as soon as it can</td>
</tr>
<tr>
<td>It is built in standby, and started later</td>
<td>once, at that start</td>
</tr>
<tr>
<td>It leaves standby</td>
<td>no</td>
</tr>
<tr>
<td>The application restarts</td>
<td>once again</td>
</tr>
<tr>
<td>Each node of a cluster starts</td>
<td>once on that node</td>
</tr>
</tbody></table>
<ul>
<li>The run is a one-shot trigger in <code>SchedulerConstants.StartupGroup</code> (<code>QRTZ_STARTUP</code>), named anew on each
start and deleted once it has fired. <code>context.Trigger.Key.Group</code> tells a startup run from a scheduled one.</li>
<li>It is an ordinary trigger: <code>[DisallowConcurrentExecution]</code>, listeners and history apply. From 4.6 it carries
its job's <a href="#/quartz-4.x/tutorial/execution-groups#manual-and-startup-firings">execution group</a>, so limits and routing
apply too.</li>
<li>On a persistent store it is stored until it has fired. A run that a crash interrupts is recovered like any
other firing.</li>
<li><strong>A run that a crash prevented is replaced, not added to.</strong> The next start of the same node unschedules that
node's unfired startup triggers for the job. In a cluster it leaves other nodes' alone, and one already
reserved or running is left to finish.</li>
<li>In a cluster it is pinned to its node with <a href="#/quartz-4.x/tutorial/node-affinity"><code>PreferredNode.For</code></a>. It fails over
to another node only while that node is down. A node that refuses the job's execution group leaves its run
waiting, as for any <a href="#/quartz-4.x/tutorial/execution-groups#limitations">pinned trigger</a>.</li>
<li>The job has to be stored by then, durably or with a trigger of its own. If it is not, the start fails with
<code>SchedulerException</code>.</li>
<li>Naming the same job twice registers one run.</li>
</ul>
<h2 id="firing-once-with-data-of-its-own">Firing once, with data of its own</h2>
<p><code>TriggerJob</code> fires a stored job immediately, with a data map merged the same way a trigger's is. It creates no
trigger: use it to run a job on demand, not to schedule it.</p>
<pre data-lang="csharp"><code>JobDataMap data = new() { { "CustomerId", "3" }, { "batch-size", 10 } };
await scheduler.TriggerJob(CustomerProcessJob.Key, data, cancellationToken);</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> <code>GetString</code> is the strict one
The numeric accessors are forgiving: <code>GetInt</code> returns <code>50</code> for both <code>50</code> and <code>"50"</code>. <code>GetString</code> is not: for
a value stored as an <code>int</code> it returns null rather than <code>"50"</code>, and <code>TryGetString</code> returns false. A job that
reads with <code>GetString</code> must be given strings. On a persistent store with <code>StoreJobDataAsStrings</code> this cannot
happen, because everything is stored and read back as a string.</p>
</blockquote>
`
})
