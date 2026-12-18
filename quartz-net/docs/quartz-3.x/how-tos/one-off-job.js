// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/how-tos/one-off-job", {
  ko: `<p>한 번 실행하는 작업.</p>
<blockquote>
<p><strong>TIP</strong> Misfire 모드를 설명합니다. 스마트.</p>
</blockquote>
<h2 id="ahead-of-time-job-registration">Time Job 등록의 머리에</h2>
<p>정적 집합을 등록합니다. <code>durable</code> 세트를 <code>true</code>로 설정하면 작업이 트리거 때까지 기숙사를 유지합니다.</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity("name", "group")
                        .Build();
    
    var replace = true;
    var durable = true;
    await scheduler.AddJob(job, replace, durable, ct);
}</code></pre>
<p><code>TriggerJob</code>로 나중에 트리거를 덫을 놓으십시오:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    await scheduler.TriggerJob(new JobKey("name", "group"), ct);
}</code></pre>
<p><code>JobDataMap</code>로:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var jobData = new JobDataMap();
    await scheduler.TriggerJob(new JobKey("name", "group"), jobData, ct);
}</code></pre>
<h2 id="dynamic-registration">Dynamic Registration</h2>
<p>작업의 동적 집합을 위해, 작업을 만들고 비행에 트리거합니다.</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity("name", "group")
                        .Build();

    var trigger = TriggerBuilder.Create()
        .WithIdentity("name", "group")
        .StartNow()
        .Build();

    await scheduler.ScheduleJob(job, trigger, ct);
}</code></pre>
<p>위는 다음과 같습니다.</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity("name", "group")
                        .Build();

    var trigger = TriggerBuilder.Create()
        .WithIdentity("name", "group")
        .WithSimpleSchedule()
        .StartNow()
        .Build();

    await scheduler.ScheduleJob(job, trigger, ct);
}</code></pre>
`,
  en: `<p>A job that runs once.</p>
<blockquote>
<p><strong>TIP</strong> 
Misfire Mode: Smart</p>
</blockquote>
<h2 id="ahead-of-time-job-registration">Ahead of Time Job Registration</h2>
<p>Register a static set of jobs ahead of time. With <code>durable</code> set to <code>true</code>, the job stays dormant until it is triggered.</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity("name", "group")
                        .Build();
    
    var replace = true;
    var durable = true;
    await scheduler.AddJob(job, replace, durable, ct);
}</code></pre>
<p>Trigger it later with <code>TriggerJob</code>:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    await scheduler.TriggerJob(new JobKey("name", "group"), ct);
}</code></pre>
<p>With a <code>JobDataMap</code>:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var jobData = new JobDataMap();
    await scheduler.TriggerJob(new JobKey("name", "group"), jobData, ct);
}</code></pre>
<h2 id="dynamic-registration">Dynamic Registration</h2>
<p>For a dynamic set of jobs, create the job and trigger on the fly:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity("name", "group")
                        .Build();

    var trigger = TriggerBuilder.Create()
        .WithIdentity("name", "group")
        .StartNow()
        .Build();

    await scheduler.ScheduleJob(job, trigger, ct);
}</code></pre>
<p>The above is the same as:</p>
<pre data-lang="csharp"><code>public async Task DoSomething(IScheduler scheduler, CancellationToken ct)
{
    var job = JobBuilder.Create&lt;AnExampleJob&gt;()
                        .WithIdentity("name", "group")
                        .Build();

    var trigger = TriggerBuilder.Create()
        .WithIdentity("name", "group")
        .WithSimpleSchedule()
        .StartNow()
        .Build();

    await scheduler.ScheduleJob(job, trigger, ct);
}</code></pre>
`
})
