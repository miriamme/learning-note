// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/using-quartz", {
  ko: `<p><code>ISchedulerFactory</code> 구현은 스케줄러를 만듭니다. 일단 생성되면 스케줄러가 시작될 수 있으며, 대기 모드에 넣어서 종료합니다.</p>
<ul>
<li>종료 스케줄러가 재시작할 수 없습니다. 새 것을 만들 수 있습니다.</li>
<li>트리거는 시퀀서가 시작되기 전에 (작업은 실행되지 않습니다)를 불지 않습니다.</li>
</ul>
<p>아래 코드는 스케줄러를 시작하고 작업 일정을 시작합니다.</p>
<h3 id="install-quartz-net-nugets"><code>Quartz.NET</code> <code>NuGets</code> 설치</h3>
<pre data-lang="sh"><code>Install-Package Microsoft.Extensions.Hosting
Install-Package Quartz
Install-Package Quartz.Extensions.DependencyInjection
Install-Package Quartz.Extensions.Hosting</code></pre>
<h3 id="configure-program-cs"><code>Program.cs</code>을 구성합니다</h3>
<p>Microsoft 호스팅 프레임워크가있는 최소 <code>Quartz.NET</code> 설정 :</p>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Hosting;
using Quartz;

var builder = Host.CreateDefaultBuilder()
    .ConfigureServices((cxt, services) =&gt;
    {
        services.AddQuartz();
        services.AddQuartzHostedService(opt =&gt;
        {
            opt.WaitForJobsToComplete = true;
        });
    }).Build();

// will block until the last running job completes
await builder.RunAsync();</code></pre>
<p>작업 :</p>
<pre data-lang="csharp"><code>
using Microsoft.Extensions.Hosting;
using Quartz;

var builder = Host.CreateDefaultBuilder()
    .ConfigureServices((cxt, services) =&gt;
    {
        services.AddQuartz(q =&gt;
        {
            q.UseMicrosoftDependencyInjectionJobFactory();
        });
        services.AddQuartzHostedService(opt =&gt;
        {
            opt.WaitForJobsToComplete = true;
        });
    }).Build();

var schedulerFactory = builder.Services.GetRequiredService&lt;ISchedulerFactory&gt;();
var scheduler = await schedulerFactory.GetScheduler();

// define the job and tie it to our HelloJob class
var job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("myJob", "group1")
    .Build();

// Trigger the job to run now, and then every 40 seconds
var trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(40)
        .RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);

// will block until the last running job completes
await builder.RunAsync();</code></pre>
<p><a href="#/quartz-3.x/tutorial/jobs-and-triggers">작업과 트리거</a>는이 예제의 부분을 설명합니다.</p>
<h2 id="traditional-program-cs">Traditional Program.cs</h2>
<p>최소 API없이 프로젝트는 고전적인 <code>Program.cs</code> 구조를 사용할 수 있습니다.</p>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Hosting;
using Quartz;

namespace Example;

public class Program
{
    public static async Task Main(string[] args) {
        var builder = Host.CreateDefaultBuilder()
            .ConfigureServices((cxt, services) =&gt;
            {
                services.AddQuartz(q =&gt;
                {
                    q.UseMicrosoftDependencyInjectionJobFactory();
                });
                services.AddQuartzHostedService(opt =&gt;
                {
                    opt.WaitForJobsToComplete = true;
                });
            }).Build();

        // will block until the last running job completes
        await builder.RunAsync();
    }
}</code></pre>
`,
  en: `<p>An <code>ISchedulerFactory</code> implementation creates the scheduler. Once created, a scheduler can be started, put in stand-by mode, and shut down.</p>
<ul>
<li>A shut-down scheduler cannot be restarted; create a new one.</li>
<li>Triggers do not fire (jobs do not execute) before the scheduler is started, nor while it is paused.</li>
</ul>
<p>The code below creates and starts a scheduler and schedules a job.</p>
<h3 id="install-quartz-net-nugets">Install Quartz.NET NuGets</h3>
<pre data-lang="sh"><code>Install-Package Microsoft.Extensions.Hosting
Install-Package Quartz
Install-Package Quartz.Extensions.DependencyInjection
Install-Package Quartz.Extensions.Hosting</code></pre>
<h3 id="configure-program-cs">Configure <code>Program.cs</code></h3>
<p>A minimal Quartz.NET setup with the Microsoft Hosting framework:</p>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Hosting;
using Quartz;

var builder = Host.CreateDefaultBuilder()
    .ConfigureServices((cxt, services) =&gt;
    {
        services.AddQuartz();
        services.AddQuartzHostedService(opt =&gt;
        {
            opt.WaitForJobsToComplete = true;
        });
    }).Build();

// will block until the last running job completes
await builder.RunAsync();</code></pre>
<p>With a job:</p>
<pre data-lang="csharp"><code>
using Microsoft.Extensions.Hosting;
using Quartz;

var builder = Host.CreateDefaultBuilder()
    .ConfigureServices((cxt, services) =&gt;
    {
        services.AddQuartz(q =&gt;
        {
            q.UseMicrosoftDependencyInjectionJobFactory();
        });
        services.AddQuartzHostedService(opt =&gt;
        {
            opt.WaitForJobsToComplete = true;
        });
    }).Build();

var schedulerFactory = builder.Services.GetRequiredService&lt;ISchedulerFactory&gt;();
var scheduler = await schedulerFactory.GetScheduler();

// define the job and tie it to our HelloJob class
var job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("myJob", "group1")
    .Build();

// Trigger the job to run now, and then every 40 seconds
var trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(40)
        .RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);

// will block until the last running job completes
await builder.RunAsync();</code></pre>
<p><a href="#/quartz-3.x/tutorial/jobs-and-triggers">Jobs and Triggers</a> explains the parts of this example.</p>
<h2 id="traditional-program-cs">Traditional Program.cs</h2>
<p>A project without minimal APIs can use the classic <code>Program.cs</code> structure:</p>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Hosting;
using Quartz;

namespace Example;

public class Program
{
    public static async Task Main(string[] args) {
        var builder = Host.CreateDefaultBuilder()
            .ConfigureServices((cxt, services) =&gt;
            {
                services.AddQuartz(q =&gt;
                {
                    q.UseMicrosoftDependencyInjectionJobFactory();
                });
                services.AddQuartzHostedService(opt =&gt;
                {
                    opt.WaitForJobsToComplete = true;
                });
            }).Build();

        // will block until the last running job completes
        await builder.RunAsync();
    }
}</code></pre>
`
})
