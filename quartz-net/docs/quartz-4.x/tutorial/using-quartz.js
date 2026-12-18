// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/using-quartz", {
  ko: `<p>이번 장에서는 작업 하나를 실행하는 스케줄러를 구성합니다. 다음 장부터 각 구성 요소를 자세히 살펴봅니다.</p>
<h2 id="install-the-package">패키지 설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz</code></pre>
<p>호스트에서 실행하는 애플리케이션은 이 패키지만 설치하면 됩니다. 3.x에서 <code>Quartz.Extensions.DependencyInjection</code>과 <code>Quartz.Extensions.Hosting</code>으로 나뉘었던 의존성 주입과 호스팅 서비스가 핵심 패키지에 포함되었습니다.</p>
<h2 id="write-a-job">작업 작성</h2>
<p>작업은 <code>IJob</code> 인터페이스를 구현한 클래스입니다.</p>
<pre data-lang="csharp"><code>public sealed class HelloJob : IJob
{
    private readonly ILogger&lt;HelloJob&gt; logger;

    public HelloJob(ILogger&lt;HelloJob&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        logger.LogInformation("Hello from {JobKey}", context.JobDetail.Key);
        return default;
    }
}</code></pre>
<ul>
<li>작업이 실행될 때마다 컨테이너가 작업 객체를 생성하므로 로거, <code>DbContext</code>, 타입이 지정된 <code>HttpClient</code> 등 어떤 서비스든 주입받을 수 있습니다.</li>
<li><code>cancellationToken</code>과 <code>context.CancellationToken</code>은 같은 토큰입니다. 종료 요청이나 <code>Interrupt</code> 호출이 작업에 전달되도록 await로 대기하는 모든 비동기 작업에 이 토큰을 전달하세요.</li>
</ul>
<h2 id="configure-the-host">호스트 설정</h2>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // run HelloJob now, and then every 40 seconds
    q.ScheduleJob&lt;HelloJob&gt;(trigger =&gt; trigger
        .WithIdentity("helloTrigger")
        .StartNow()
        .WithSimpleSchedule(x =&gt; x
            .WithInterval(TimeSpan.FromSeconds(40))
            .RepeatForever()));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

IHost host = builder.Build();

// blocks until the host is stopped, and then until the last running job completes
await host.RunAsync();</code></pre>
<table>
<thead>
<tr>
<th>호출</th>
<th>역할</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartz</code></td>
<td>스케줄러와 필요한 모든 구성 요소를 등록합니다.</td>
</tr>
<tr>
<td><code>AddQuartzHostedService</code></td>
<td>호스트가 시작할 때 스케줄러도 시작하고, 호스트가 멈출 때 함께 종료합니다.</td>
</tr>
<tr>
<td><code>WaitForJobsToComplete</code></td>
<td>종료할 때 실행 중인 작업을 취소하지 않고 완료될 때까지 기다립니다.</td>
</tr>
</tbody></table>
<p>두 메서드는 모두 <code>IHostApplicationBuilder</code>의 확장 메서드이므로 <code>WebApplication.CreateBuilder(args)</code>에서도 사용할 수 있습니다. 서비스 컬렉션만 있다면 <code>IServiceCollection</code> 오버로드인 <code>builder.Services.AddQuartz(…)</code>를 사용하세요.</p>
<h2 id="describing-jobs-and-triggers">작업과 트리거 정의</h2>
<p><code>q.ScheduleJob&lt;TJob&gt;(…)</code>은 작업 하나와 트리거 하나를 함께 등록합니다. 이때 작업의 식별자는 트리거의 식별자를 따릅니다. 작업 하나에 트리거가 여러 개 붙거나 작업과 일정을 서로 다른 곳에서 등록한다면 다음과 같이 분리하세요.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    JobKey jobKey = new("reportJob");

    q.AddJob&lt;ReportJob&gt;(j =&gt; j
        .WithIdentity(jobKey)
        .WithDescription("nightly and on-demand sales report"));

    q.AddTrigger&lt;ReportJob&gt;(t =&gt; t
        .ForJob(jobKey)
        .WithIdentity("nightly")
        .WithCronSchedule("0 0 2 * * ?"));

    q.AddTrigger&lt;ReportJob&gt;(t =&gt; t
        .ForJob(jobKey)
        .WithIdentity("hourly-on-weekdays")
        .WithCronSchedule("0 0 9-17 ? * MON-FRI"));
});</code></pre>
<p><code>AddTrigger&lt;TJob&gt;</code>의 타입 인수는 트리거가 실행할 작업입니다. 작업의 속성 이름으로 트리거 데이터를 지정할 수 있습니다. <a href="#/quartz-4.x/tutorial/more-about-jobs#naming-the-property-instead-of-the-key">작업과 JobDetail 자세히 보기</a>를 참고하세요. 키만으로 작업을 지정할 때는 타입 인수가 없는 <code>AddTrigger</code>를 사용합니다.</p>
<p><code>"0 0 2 * * ?"</code>는 초, 분, 시, 일, 월, 요일 순으로 작성한 Cron 표현식이며 매일 02:00을 뜻합니다. <a href="#/quartz-4.x/cron-expressions">Cron 표현식 레퍼런스</a>를 참고하세요. Cron은 다섯 가지 일정 유형 중 하나입니다. 나머지 유형은 2강에서 다룹니다. <a href="#/quartz-4.x/tutorial/jobs-and-triggers">↗ 작업과 트리거</a></p>
<p>스케줄러를 시작할 때도 작업을 실행하려면 <code>q.RunAtStartup(jobKey)</code>를 추가하세요. <a href="#/quartz-4.x/how-tos/multiple-triggers#once-each-time-the-scheduler-starts">여러 트리거 사용하기</a>를 참고하세요.</p>
<p>이 방식으로 등록한 항목은 스케줄러가 시작할 때 저장됩니다. 영구 저장소에서는 기본적으로 같은 이름의 기존 정의를 덮어씁니다. 따라서 이 목록은 처음 한 번만 쓰는 초기값이 아니라 시작할 때마다 적용할 일정을 나타냅니다.</p>
<blockquote class="warn">
<p><strong>주의</strong> — 영구 저장소에서는 모든 작업과 트리거에 이름을 지정하세요. <code>WithIdentity</code>를 생략하면 시작할 때마다 새 키가 생성됩니다. 영구 저장소에는 이전 등록도 남으므로 각 트리거가 모두 실행됩니다. 시작 시 스케줄러는 이런 항목마다 경고 <a href="#/quartz-4.x/log-events">4030</a>을 기록합니다.</p>
</blockquote>
<h2 id="scheduling-at-run-time">실행 중 일정 등록</h2>
<p>애플리케이션 자체에 포함되는 일정에는 앞에서 설명한 선언적 등록 방식을 권장합니다. 시작할 때마다 스케줄러가 저장소를 등록 내용과 일치시킵니다.</p>
<p>시작할 때 알 수 없는 일정은 <code>IScheduler</code>를 주입받아 필요할 때 등록합니다.</p>
<pre data-lang="csharp"><code>public sealed class ReportRequests
{
    private readonly IScheduler scheduler;

    public ReportRequests(IScheduler scheduler)
    {
        this.scheduler = scheduler;
    }

    public async ValueTask QueueFor(string customer, CancellationToken cancellationToken)
    {
        IJobDetail job = JobBuilder.Create&lt;ReportJob&gt;()
            .WithIdentity(customer, "reports")
            .UsingJobData("customer", customer)
            .Build();

        ITrigger trigger = TriggerBuilder.Create()
            .WithIdentity(customer, "reports")
            .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
            .Build();

        await scheduler.ScheduleJob(job, trigger, cancellationToken: cancellationToken);
    }
}</code></pre>
<p>스케줄러가 여러 개라면 각각 이름으로 등록됩니다. <code>[FromKeyedServices("reporting")] IScheduler scheduler</code>처럼 지정해 하나를 주입받으세요. <a href="#/quartz-4.x/packages/multiple-schedulers">여러 스케줄러 구성</a>을 참고하세요.</p>
<h2 id="the-scheduler-s-lifecycle">스케줄러의 생명주기</h2>
<ul>
<li>스케줄러를 시작하기 전에는 트리거가 작동하지 않습니다. 호스팅 서비스가 스케줄러를 시작합니다.</li>
<li><code>Standby()</code>는 스케줄러를 종료하지 않고 새 실행만 일시 중지합니다. <code>Start()</code>로 재개합니다. 이미 실행 중인 작업은 계속 진행됩니다.</li>
<li><code>Shutdown()</code>은 완전한 종료입니다. 종료한 스케줄러는 다시 시작할 수 없으므로 새로 만들어야 합니다.</li>
<li>스케줄러는 <code>IAsyncDisposable</code>을 구현합니다. 객체를 해제하면 스케줄러가 종료되고 보유한 리소스도 정리됩니다. 호스트 환경에서는 호스트가 이 과정을 담당합니다.</li>
</ul>
<p>다음 장인 2강에서 작업과 트리거를 살펴봅니다. <a href="#/quartz-4.x/tutorial/jobs-and-triggers">↗ 작업과 트리거</a></p>
`,
  en: `<p>This lesson wires up a scheduler that runs one job; the lessons that follow explain each piece of it.</p>
<h2 id="install-the-package">Install the package</h2>
<pre data-lang="shell"><code>dotnet add package Quartz</code></pre>
<p>That is the whole install for a hosted application. Dependency injection and the hosted service are in the
core package; in 3.x they were the separate <code>Quartz.Extensions.DependencyInjection</code> and
<code>Quartz.Extensions.Hosting</code> packages.</p>
<h2 id="write-a-job">Write a job</h2>
<p>A job is a class that implements <code>IJob</code>:</p>
<pre data-lang="csharp"><code>public sealed class HelloJob : IJob
{
    private readonly ILogger&lt;HelloJob&gt; logger;

    public HelloJob(ILogger&lt;HelloJob&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        logger.LogInformation("Hello from {JobKey}", context.JobDetail.Key);
        return default;
    }
}</code></pre>
<ul>
<li>The container constructs the job for every fire, so it can take any service: a logger, a <code>DbContext</code>, a
typed <code>HttpClient</code>.</li>
<li><code>cancellationToken</code> is the same token as <code>context.CancellationToken</code>. Pass it to everything you await,
so a shutdown or an <code>Interrupt</code> call reaches your work.</li>
</ul>
<h2 id="configure-the-host">Configure the host</h2>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // run HelloJob now, and then every 40 seconds
    q.ScheduleJob&lt;HelloJob&gt;(trigger =&gt; trigger
        .WithIdentity("helloTrigger")
        .StartNow()
        .WithSimpleSchedule(x =&gt; x
            .WithInterval(TimeSpan.FromSeconds(40))
            .RepeatForever()));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

IHost host = builder.Build();

// blocks until the host is stopped, and then until the last running job completes
await host.RunAsync();</code></pre>
<table>
<thead>
<tr>
<th>Call</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartz</code></td>
<td>registers the scheduler and everything it is made of</td>
</tr>
<tr>
<td><code>AddQuartzHostedService</code></td>
<td>starts the scheduler with the host and shuts it down when the host stops</td>
</tr>
<tr>
<td><code>WaitForJobsToComplete</code></td>
<td>makes shutdown wait for running jobs instead of cancelling them</td>
</tr>
</tbody></table>
<p>Both methods extend <code>IHostApplicationBuilder</code>, so they also work with <code>WebApplication.CreateBuilder(args)</code>.
When you only have the collection, use the <code>IServiceCollection</code> overloads
(<code>builder.Services.AddQuartz(…)</code>).</p>
<h2 id="describing-jobs-and-triggers">Describing jobs and triggers</h2>
<p><code>q.ScheduleJob&lt;TJob&gt;(…)</code> registers one job with one trigger and takes the job's identity from the
trigger's. When a job has several triggers, or is registered somewhere other than its schedule, register
them separately:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    JobKey jobKey = new("reportJob");

    q.AddJob&lt;ReportJob&gt;(j =&gt; j
        .WithIdentity(jobKey)
        .WithDescription("nightly and on-demand sales report"));

    q.AddTrigger&lt;ReportJob&gt;(t =&gt; t
        .ForJob(jobKey)
        .WithIdentity("nightly")
        .WithCronSchedule("0 0 2 * * ?"));

    q.AddTrigger&lt;ReportJob&gt;(t =&gt; t
        .ForJob(jobKey)
        .WithIdentity("hourly-on-weekdays")
        .WithCronSchedule("0 0 9-17 ? * MON-FRI"));
});</code></pre>
<p>The type argument on <code>AddTrigger&lt;TJob&gt;</code> is the job the trigger fires. It lets the trigger's data be named
as properties of that job; see
<a href="#/quartz-4.x/tutorial/more-about-jobs#naming-the-property-instead-of-the-key">More About Jobs &amp; JobDetails</a>. Use the bare
<code>AddTrigger</code> when the trigger only names its job by key.</p>
<p><code>"0 0 2 * * ?"</code> is a cron expression (second, minute, hour, day-of-month, month, day-of-week): every day
at 02:00. See the <a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a>. Cron is one of five schedule
kinds; the others are in <a href="#/quartz-4.x/tutorial/jobs-and-triggers">Lesson 2</a>.</p>
<p>To also run a job each time the scheduler starts, add <code>q.RunAtStartup(jobKey)</code>: see
<a href="#/quartz-4.x/how-tos/multiple-triggers#once-each-time-the-scheduler-starts">Multiple Triggers</a>.</p>
<p>Everything registered this way is stored when the scheduler starts. With a persistent job store,
registrations replace stored definitions of the same name by default, so this list describes the
schedule on every start rather than seeding it once.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Name every job and trigger when the store persists
A registration with no <code>WithIdentity</code> gets a generated key, new on every start. A persistent store keeps
each start's copy, and every copy of a trigger fires. The scheduler logs warning
<a href="#/quartz-4.x/log-events"><code>4030</code></a> for each such registration as it starts.</p>
</blockquote>
<h2 id="scheduling-at-run-time">Scheduling at run time</h2>
<p>Prefer the declarative registrations above for a schedule that is part of the application: the scheduler
makes the store match them on every start.</p>
<p>For a schedule not known at startup, inject <code>IScheduler</code> and schedule whenever you like:</p>
<pre data-lang="csharp"><code>public sealed class ReportRequests
{
    private readonly IScheduler scheduler;

    public ReportRequests(IScheduler scheduler)
    {
        this.scheduler = scheduler;
    }

    public async ValueTask QueueFor(string customer, CancellationToken cancellationToken)
    {
        IJobDetail job = JobBuilder.Create&lt;ReportJob&gt;()
            .WithIdentity(customer, "reports")
            .UsingJobData("customer", customer)
            .Build();

        ITrigger trigger = TriggerBuilder.Create()
            .WithIdentity(customer, "reports")
            .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
            .Build();

        await scheduler.ScheduleJob(job, trigger, cancellationToken: cancellationToken);
    }
}</code></pre>
<p>With several schedulers, each is registered under a name; inject one with
<code>[FromKeyedServices("reporting")] IScheduler scheduler</code>. See
<a href="#/quartz-4.x/packages/multiple-schedulers">Multiple schedulers</a>.</p>
<h2 id="the-scheduler-s-lifecycle">The scheduler's lifecycle</h2>
<ul>
<li>Triggers do not fire until the scheduler is started. The hosted service starts it.</li>
<li><code>Standby()</code> stops firing without shutting anything down; <code>Start()</code> resumes. Running jobs keep running.</li>
<li><code>Shutdown()</code> is final. A shut-down scheduler cannot be started again; build a new one.</li>
<li>The scheduler is <code>IAsyncDisposable</code>. Disposing it shuts it down and releases what it owns. Under a host,
the host does that.</li>
</ul>
<p>Next: <a href="#/quartz-4.x/tutorial/jobs-and-triggers">Lesson 2</a>, a tour of jobs and triggers.</p>
`
})
