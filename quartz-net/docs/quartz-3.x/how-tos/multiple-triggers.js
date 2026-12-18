// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/how-tos/multiple-triggers", {
  ko: `<p>작업에는 여러 트리거가 있습니다. 작업은 기본 데이터를 수행하고 각 트리거를 자체적으로 수행 할 수 있습니다. Quartz 실행에서 데이터가 중복 작업 데이터를 유발합니다.</p>
<p>예 일 :</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
    public static readonly JobKey Key = new JobKey("customer-process", "group");

    public async Task Execute(IJobExecutionContext context)
    {
        var customerId = context.MergedJobDataMap.GetString("CustomerId");
        var batchSize = context.MergedJobDataMap.GetString("batch-size");

        await Console.WriteLineAsync($"CustomerId={customerId} batch-size={batchSize}")
    }
}</code></pre>
<p>두 트리거, 각 자신의 데이터, 하나의 등록 작업에 대 한:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;HelloJob&gt;()
                        .WithIdentity(HelloJob.Key)
                        .Build();
    
    await scheduler.AddJob(job, replace: true, storeNonDurableWhileAwaitingScheduling: true, ct);

    // Trigger 1
    var jobData1 = new JobDataMap { { "CustomerId", "1" } };
    await scheduler.TriggerJob(HelloJob.Key, jobData1, ct);

    // Trigger 2
    var jobData2 = new JobDataMap { { "CustomerId", "2" } };
    await scheduler.TriggerJob(HelloJob.Key, jobData2, ct);
}</code></pre>
<p>Output:</p>
<pre data-lang="text"><code>CustomerId=1 batch-size=
CustomerId=2 batch-size=</code></pre>
<h3 id="job-data-and-trigger-data">작업 데이터와 트리거 데이터</h3>
<p>작업 자체에 일반적인 데이터를 설정:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity(HelloJob.Key)
                        .UsingJobData("batch-size", "50")
                        .Build();
    
    await scheduler.AddJob(job, replace: true, storeNonDurableWhileAwaitingScheduling: true, ct);

    // Trigger 1
    var jobData1 = new JobDataMap { { "CustomerId", 1 } };
    await scheduler.TriggerJob(HelloJob.Key, jobData1, ct);

    // Trigger 2
    var jobData2 = new JobDataMap { { "CustomerId", 2 } };
    await scheduler.TriggerJob(HelloJob.Key, jobData2, ct);
}</code></pre>
<p>Output:</p>
<pre data-lang="text"><code>CustomerId=1 batch-size=50
CustomerId=2 batch-size=50</code></pre>
`,
  en: `<p>A job can have several triggers. The job can carry baseline data and each trigger its own; at execution Quartz merges them, and trigger data overrides job data.</p>
<p>The example job:</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
    public static readonly JobKey Key = new JobKey("customer-process", "group");

    public async Task Execute(IJobExecutionContext context)
    {
        var customerId = context.MergedJobDataMap.GetString("CustomerId");
        var batchSize = context.MergedJobDataMap.GetString("batch-size");

        await Console.WriteLineAsync($"CustomerId={customerId} batch-size={batchSize}")
    }
}</code></pre>
<p>Two triggers, each with its own data, for one registered job:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;HelloJob&gt;()
                        .WithIdentity(HelloJob.Key)
                        .Build();
    
    await scheduler.AddJob(job, replace: true, storeNonDurableWhileAwaitingScheduling: true, ct);

    // Trigger 1
    var jobData1 = new JobDataMap { { "CustomerId", "1" } };
    await scheduler.TriggerJob(HelloJob.Key, jobData1, ct);

    // Trigger 2
    var jobData2 = new JobDataMap { { "CustomerId", "2" } };
    await scheduler.TriggerJob(HelloJob.Key, jobData2, ct);
}</code></pre>
<p>Output:</p>
<pre data-lang="text"><code>CustomerId=1 batch-size=
CustomerId=2 batch-size=</code></pre>
<h3 id="job-data-and-trigger-data">Job Data and Trigger Data</h3>
<p>Set common data on the job itself:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity(HelloJob.Key)
                        .UsingJobData("batch-size", "50")
                        .Build();
    
    await scheduler.AddJob(job, replace: true, storeNonDurableWhileAwaitingScheduling: true, ct);

    // Trigger 1
    var jobData1 = new JobDataMap { { "CustomerId", 1 } };
    await scheduler.TriggerJob(HelloJob.Key, jobData1, ct);

    // Trigger 2
    var jobData2 = new JobDataMap { { "CustomerId", 2 } };
    await scheduler.TriggerJob(HelloJob.Key, jobData2, ct);
}</code></pre>
<p>Output:</p>
<pre data-lang="text"><code>CustomerId=1 batch-size=50
CustomerId=2 batch-size=50</code></pre>
`
})
