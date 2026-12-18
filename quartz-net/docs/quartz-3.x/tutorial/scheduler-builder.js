// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/scheduler-builder", {
  ko: `<table>
<thead>
<tr>
<th>속성</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Scheduler Name</td>
<td>클러스터링을 할 때 사용한 인스턴스명 <a href="#/quartz-3.x/configuration/reference#main-configuration">↗ Main Configuration</a></td>
</tr>
<tr>
<td>Scheduler Id</td>
<td>인스턴스 ID를 설명합니다. 자동 생성 될 수 있습니다. <a href="#/quartz-3.x/configuration/reference#main-configuration">↗ Main Configuration</a></td>
</tr>
<tr>
<td>Max Batch Size</td>
<td>한 번에 실행하기 위해 최대의 작업</td>
</tr>
<tr>
<td>InterruptJobsOnShutdown</td>
<td>..</td>
</tr>
<tr>
<td>InterruptJobsOnShutdownWithWait</td>
<td>..</td>
</tr>
<tr>
<td>BatchTriggerAcquisitionFireAheadTimeWindow</td>
<td>..</td>
</tr>
</tbody></table>
<h2 id="microsoft-hosting-extensions">Microsoft Hosting Extensions</h2>
<pre data-lang="csharp"><code>var host = Host.CreateDefaultBuilder()
    .ConfigureServices(services =&gt; 
    {
        services.AddQuartz(opt =&gt; 
        {
            opt.SchedulerId = "";
            opt.SchedulerName = "";
            opt.MaxBatchSize = "";
            opt.InterruptJobsOnShutdown = true;
            opt.InterruptJobsOnShutdownWithWait = true;
            opt.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.Zero;
        });
    })
    .Build();</code></pre>
<h2 id="building-by-hand">직접 구성하기</h2>
<pre data-lang="csharp"><code>var scheduler = ScheduleBuilder().Create()
    .WithMisfireThreshold(TimeSpan.FromDays(1))
    .WithId("")
    .WithName("")
    .WithMaxBatchSize(2)
    .WithInterruptJobsOnShutdown(true)
    .WithInterruptJobsOnShutdownWithWait(true)
    .WithBatchTriggerAcquisitionFireAheadTimeWindow(TimeSpan.FromMilliseconds(1))
    .Build();</code></pre>
`,
  en: `<table>
<thead>
<tr>
<th>Property</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Scheduler Name</td>
<td>The <a href="#/quartz-3.x/configuration/reference#main-configuration">instance name</a>, used when clustering</td>
</tr>
<tr>
<td>Scheduler Id</td>
<td>The <a href="#/quartz-3.x/configuration/reference#main-configuration">instance id</a>. Can be auto-generated</td>
</tr>
<tr>
<td>Max Batch Size</td>
<td>max number of jobs to run at one time</td>
</tr>
<tr>
<td>InterruptJobsOnShutdown</td>
<td>..</td>
</tr>
<tr>
<td>InterruptJobsOnShutdownWithWait</td>
<td>..</td>
</tr>
<tr>
<td>BatchTriggerAcquisitionFireAheadTimeWindow</td>
<td>..</td>
</tr>
</tbody></table>
<h2 id="microsoft-hosting-extensions">Microsoft Hosting Extensions</h2>
<pre data-lang="csharp"><code>var host = Host.CreateDefaultBuilder()
    .ConfigureServices(services =&gt; 
    {
        services.AddQuartz(opt =&gt; 
        {
            opt.SchedulerId = "";
            opt.SchedulerName = "";
            opt.MaxBatchSize = "";
            opt.InterruptJobsOnShutdown = true;
            opt.InterruptJobsOnShutdownWithWait = true;
            opt.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.Zero;
        });
    })
    .Build();</code></pre>
<h2 id="building-by-hand">Building By Hand</h2>
<pre data-lang="csharp"><code>var scheduler = ScheduleBuilder().Create()
    .WithMisfireThreshold(TimeSpan.FromDays(1))
    .WithId("")
    .WithName("")
    .WithMaxBatchSize(2)
    .WithInterruptJobsOnShutdown(true)
    .WithInterruptJobsOnShutdownWithWait(true)
    .WithBatchTriggerAcquisitionFireAheadTimeWindow(TimeSpan.FromMilliseconds(1))
    .Build();</code></pre>
`
})
