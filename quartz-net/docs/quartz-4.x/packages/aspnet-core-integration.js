// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/aspnet-core-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.AspNetCore">Quartz.AspNetCore</a>는 ASP.NET Core 호스팅 서비스로 스케줄러를 실행합니다. 일반 호스트를 위해서 일반 호스트 통합이 충분합니다. <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">↗ ASP.NET Core hosted service</a> <a href="#/quartz-4.x/packages/hosted-services-integration">↗ 호스팅 서비스 통합</a></p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.AspNetCore</code></pre>
<h2 id="using">사용</h2>
<p>웹 애플리케이션 빌더의 <code>AddQuartzHostedService</code>가 시작되고 애플리케이션을 일정한 상태로 유지합니다. 스케줄러 구성, 작업 및 트리거는 <a href="#/quartz-4.x/packages/microsoft-di-integration">Microsoft DI 통합</a>에 덮여 있습니다.</p>
<blockquote>
<p><strong>TIP</strong> <code>AddQuartzHostedService</code> 및 상태 검사는 핵심 Quartz 포장에 있습니다. Quartz 3의 <code>AddQuartzServer</code>는, 둘 다 등록한, 갔다: 그것의 자신의 이름에 의해 각각에게 부르십시오.</p>
</blockquote>
<p><strong>example Program.cs 구성</strong></p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz(q =&gt;
{
    // base Quartz scheduler, job and trigger configuration
});

// ASP.NET Core hosting
builder.AddQuartzHostedService(options =&gt;
{
    // when shutting down we want jobs to complete gracefully
    options.WaitForJobsToComplete = true;
});

WebApplication app = builder.Build();</code></pre>
<h2 id="a-practical-example-of-the-setup">설정의 실용적인 예</h2>
<p>작업은 <code>IJob</code>과 <code>Execute</code> 방법을 구현하는 클래스입니다. 예를 들어 MVC 프로젝트의 <code>Jobs</code> 폴더에 있습니다.</p>
<p><strong>SendEmailJob.cs 구성</strong></p>
<pre data-lang="csharp"><code>public sealed class SendEmailJob : IJob
{
    private readonly IEmailSender sender;

    public SendEmailJob(IEmailSender sender)
    {
        this.sender = sender;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Code that sends a periodic email to the user (for example)
        return sender.SendDigest(cancellationToken);
    }
}</code></pre>
<ul>
<li>비동기 일: 보통 <code>async ValueTask</code>를 씁니다.</li>
<li>한 통화 만 전달하는 일은 위에, 직접 돌아갈 수 있습니다.</li>
<li><code>default</code>을 반환하는 것은 아무것도하지 않고, 완료 <code>ValueTask</code>는 아무것도 할당.</li>
<li>절대 차단: 작업은 노동자 슬롯을 보유.</li>
</ul>
<p>그런 다음 <code>Program.cs</code>에서 일정합니다. <code>ScheduleJob&lt;TJob&gt;</code>는 1개의 트리거를 가진 1개의 일을 등록하고 트리거 후에 일을 이름을 붙입니다, 그래서 단계에서 지키는 <code>JobKey</code> 또는 <code>ForJob</code>가 없습니다. 여러 트리거에 의해 공유된 작업에 대해 <code>AddJob</code> 및 <code>AddTrigger</code>를 사용하십시오. <a href="#/quartz-4.x/packages/microsoft-di-integration#a-worked-configuration">Microsoft DI 통합</a>을 참조하십시오.</p>
<p><strong>example Program.cs 구성</strong></p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // One job and the one trigger that fires it. The job class you wrote in the
    // Jobs folder is the type argument; the job takes its identity from the trigger.
    q.ScheduleJob&lt;SendEmailJob&gt;(trigger =&gt; trigger
        .WithIdentity("SendEmailJob-trigger")
        // This Cron interval can be described as "run every minute" (when second is zero)
        .WithCronSchedule("0 * * ? * *"));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p><code>CronTriggers</code> 레슨과 Cron Expression 참조를 참조하십시오. <a href="#/quartz-4.x/tutorial/crontriggers">↗ Cron 트리거</a> <a href="#/quartz-4.x/cron-expressions">↗ Cron 표현식 레퍼런스</a></p>
<h2 id="health-checks">상태 검사</h2>
<p>스케줄러 상태 검사는 핵심 Quartz 포장에 있습니다: 그것은 <code>IScheduler.Status</code>를 읽고 ASP.NET 핵심 의존도 없이, 일을 조사합니다. 등록, naming 및 tagging 그것은 Hosted Services 통합에 덮여있다. ASP.NET Core는 endpoint와 상태 코드 매핑을 추가합니다. <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a></p>
<pre data-lang="csharp"><code>app.MapHealthChecks("/healthz/ready", new HealthCheckOptions
{
    Predicate = registration =&gt; registration.Tags.Contains("ready")
});</code></pre>
<p><code>Degraded</code> 맵은 기본적으로 <code>Healthy</code>와 같은 <strong>200</strong>로, 대기 시간의 스케줄러는 상태 코드를 읽는 것에 건강한 모습입니다. 회전 중 대기 노드를 가져 오기 위해 <code>Degraded</code>에서 503로 맵을 <a href="https://learn.microsoft.com/aspnet/core/host-and-deploy/health-checks">HealthCheckOptions.ResultStatusCodes</a>로 변환하십시오.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.AspNetCore">Quartz.AspNetCore</a> runs the scheduler as an
<a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">ASP.NET Core hosted service</a>.
For the generic host alone, <a href="#/quartz-4.x/packages/hosted-services-integration">generic host integration</a> is enough.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.AspNetCore</code></pre>
<h2 id="using">Using</h2>
<p><code>AddQuartzHostedService</code> on the web application builder starts and stops the scheduler with the application.
Configuring the scheduler, jobs and triggers is covered in <a href="#/quartz-4.x/packages/microsoft-di-integration">Microsoft DI Integration</a>.</p>
<blockquote>
<p><strong>TIP</strong>
<code>AddQuartzHostedService</code> and the health check are in the core <code>Quartz</code> package. Quartz 3's <code>AddQuartzServer</code>,
which registered both, is gone: call each by its own name.</p>
</blockquote>
<p><strong>Example Program.cs configuration</strong></p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz(q =&gt;
{
    // base Quartz scheduler, job and trigger configuration
});

// ASP.NET Core hosting
builder.AddQuartzHostedService(options =&gt;
{
    // when shutting down we want jobs to complete gracefully
    options.WaitForJobsToComplete = true;
});

WebApplication app = builder.Build();</code></pre>
<h2 id="a-practical-example-of-the-setup">A practical example of the setup</h2>
<p>A job is a class that implements <code>IJob</code> and its <code>Execute</code> method, for example in a <code>Jobs</code> folder of an MVC
project.</p>
<p><strong>Example SendEmailJob.cs configuration</strong></p>
<pre data-lang="csharp"><code>public sealed class SendEmailJob : IJob
{
    private readonly IEmailSender sender;

    public SendEmailJob(IEmailSender sender)
    {
        this.sender = sender;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Code that sends a periodic email to the user (for example)
        return sender.SendDigest(cancellationToken);
    }
}</code></pre>
<ul>
<li>Asynchronous work: write <code>async ValueTask</code> as usual.</li>
<li>A job that only forwards one call can return it directly, as above.</li>
<li>A job with nothing to await returns <code>default</code>, a completed <code>ValueTask</code> that allocates nothing.</li>
<li>Never block: the job holds a worker slot.</li>
</ul>
<p>Then schedule it in <code>Program.cs</code>. <code>ScheduleJob&lt;TJob&gt;</code> registers one job with one trigger and names the job
after the trigger, so there is no <code>JobKey</code> or <code>ForJob</code> to keep in step. For a job shared by several triggers,
use <code>AddJob</code> and <code>AddTrigger</code>; see
<a href="#/quartz-4.x/packages/microsoft-di-integration#a-worked-configuration">Microsoft DI Integration</a>.</p>
<p><strong>Example Program.cs configuration</strong></p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // One job and the one trigger that fires it. The job class you wrote in the
    // Jobs folder is the type argument; the job takes its identity from the trigger.
    q.ScheduleJob&lt;SendEmailJob&gt;(trigger =&gt; trigger
        .WithIdentity("SendEmailJob-trigger")
        // This Cron interval can be described as "run every minute" (when second is zero)
        .WithCronSchedule("0 * * ? * *"));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>See the <a href="#/quartz-4.x/tutorial/crontriggers">CronTriggers lesson</a> and the
<a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a>.</p>
<h2 id="health-checks">Health checks</h2>
<p>The scheduler health check is in the core <code>Quartz</code> package: it reads <code>IScheduler.Status</code> and probes the job
store, with no ASP.NET Core dependency. Registering, naming and tagging it is covered in
<a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">Hosted Services Integration</a>. ASP.NET Core adds the endpoint and
the status-code mapping:</p>
<pre data-lang="csharp"><code>app.MapHealthChecks("/healthz/ready", new HealthCheckOptions
{
    Predicate = registration =&gt; registration.Tags.Contains("ready")
});</code></pre>
<p><code>Degraded</code> maps to <strong>200</strong> by default, like <code>Healthy</code>, so a scheduler in standby looks healthy to anything that
reads only the status code. To take a standby node out of rotation, map <code>Degraded</code> to 503 in
<a href="https://learn.microsoft.com/aspnet/core/host-and-deploy/health-checks"><code>HealthCheckOptions.ResultStatusCodes</code></a>.</p>
`
})
