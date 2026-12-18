// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/aspnet-core-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.AspNetCore">Quartz.AspNetCore</a>는 ASP.NET Core 호스팅 서비스를 가진 Quartz을 통합합니다. <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">↗ ASP.NET Core hosted services</a></p>
<blockquote>
<p><strong>TIP</strong> 만약 당신이 일반 호스트만 필요로 하는 경우, 일반 호스트 통합 충분할 수 있습니다. <a href="#/quartz-3.x/packages/hosted-services-integration">↗ 호스팅 서비스 통합</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.AspNetCore</code></pre>
<h2 id="using">사용</h2>
<p><code>IServiceCollection</code>의 <code>AddQuartzServer</code> 확장 방법은 ASP.NET 핵심 프로세스에 호스팅 된 Quartz 서버를 추가하고 애플리케이션의 수명을 중단합니다.</p>
<blockquote>
<p><strong>TIP</strong> <code>Quartz.Extensions.DependencyInjection</code> 문서는 스케줄러, 작업 및 트리거를 구성합니다. <a href="#/quartz-3.x/packages/microsoft-di-integration">↗ Microsoft DI 통합</a></p>
</blockquote>
<p><strong>example Startup.ConfigureServices 구성</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    services.AddQuartz(q =&gt;
    {
        // base Quartz scheduler, job and trigger configuration
    });

    // ASP.NET Core hosting
    services.AddQuartzServer(options =&gt;
    {
        // when shutting down we want jobs to complete gracefully
        options.WaitForJobsToComplete = true;
    });
}</code></pre>
<h2 id="health-checks">상태 검사</h2>
<p><code>AddQuartzServer</code>은 건강검진 지원과 대상 프레임워크에 <code>quartz-scheduler</code>라는 ASP.NET 핵심 건강검진을 등록합니다. 일정은 실행되지 않거나 저장소에 도달 할 수 없을 때 건강이 표시됩니다. <a href="https://learn.microsoft.com/aspnet/core/host-and-deploy/health-checks">↗ ASP.NET Core health check</a></p>
<p>태그는 체크를 필터링 할 수 있습니다, 예를 들어 별도의 비명과 읽기 프로브 :</p>
<pre data-lang="csharp"><code>services.AddQuartzServer(
    options =&gt; options.WaitForJobsToComplete = true,
    healthCheckTags: ["ready", "live"]);</code></pre>
<pre data-lang="csharp"><code>app.MapHealthChecks("/healthz/ready", new HealthCheckOptions
{
    Predicate = registration =&gt; registration.Tags.Contains("ready")
});</code></pre>
<h2 id="a-practical-example-of-the-setup">설정의 실용적인 예</h2>
<p>MVC 템플릿 <code>Program.cs</code> 및 <code>Jobs</code> 폴더와 ASP.NET 코어 MVC 애플리케이션 Quartz 배경 작업을 보유.</p>
<p><code>Jobs</code> 폴더에서 <code>IJob</code> 인터페이스와 <code>Execute</code> 방법을 구현하는 클래스를 만듭니다.</p>
<p><strong>SendEmailJob.cs 구성</strong></p>
<pre data-lang="csharp"><code>public class SendEmailJob : IJob
{
    public Task Execute(IJobExecutionContext context)
    {
        // Code that sends a periodic email to the user (for example)
        // Note: This method must always return a value 
        // This is especially important for trigger listeners watching job execution 
        return Task.CompletedTask;
    }
}        </code></pre>
<p>그런 다음 작업과 <code>Program.cs</code>에 트리거를 추가하십시오. 그래서 작업은 트리거의 일정에 달려 있습니다.</p>
<p><strong>example Program.cs 구성</strong></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Just use the name of your job that you created in the Jobs folder.
    var jobKey = new JobKey("SendEmailJob");
    q.AddJob&lt;SendEmailJob&gt;(opts =&gt; opts.WithIdentity(jobKey));
    
    q.AddTrigger(opts =&gt; opts
        .ForJob(jobKey)
        .WithIdentity("SendEmailJob-trigger")
         //This Cron interval can be described as "run every minute" (when second is zero)
        .WithCronSchedule("0 * * ? * *")
    );
});
builder.Services.AddQuartzHostedService(q =&gt; q.WaitForJobsToComplete = true);</code></pre>
<p><a href="#/quartz-3.x/tutorial/crontriggers">Cron Triggers</a>는 cron 트리거와 그들의 체재를 포함합니다.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.AspNetCore">Quartz.AspNetCore</a>
integrates Quartz with <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">ASP.NET Core hosted services</a>.</p>
<blockquote>
<p><strong>TIP</strong> 
If you only need the generic host, <a href="#/quartz-3.x/packages/hosted-services-integration">generic host integration</a> may be enough.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.AspNetCore</code></pre>
<h2 id="using">Using</h2>
<p>The <code>AddQuartzServer</code> extension method on <code>IServiceCollection</code> adds a hosted Quartz server to the ASP.NET Core process, started and stopped with the application's lifetime.</p>
<blockquote>
<p><strong>TIP</strong> 
The <a href="#/quartz-3.x/packages/microsoft-di-integration">Quartz.Extensions.DependencyInjection documentation</a> covers configuring the scheduler, jobs and triggers.</p>
</blockquote>
<p><strong>Example Startup.ConfigureServices configuration</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    services.AddQuartz(q =&gt;
    {
        // base Quartz scheduler, job and trigger configuration
    });

    // ASP.NET Core hosting
    services.AddQuartzServer(options =&gt;
    {
        // when shutting down we want jobs to complete gracefully
        options.WaitForJobsToComplete = true;
    });
}</code></pre>
<h2 id="health-checks">Health checks</h2>
<p>On target frameworks with health check support, <code>AddQuartzServer</code> also registers an
<a href="https://learn.microsoft.com/aspnet/core/host-and-deploy/health-checks">ASP.NET Core health check</a>
named <code>quartz-scheduler</code>. It reports unhealthy when the scheduler is not running or cannot reach its store.</p>
<p>Tags let you filter the check, for example into separate liveness and readiness probes:</p>
<pre data-lang="csharp"><code>services.AddQuartzServer(
    options =&gt; options.WaitForJobsToComplete = true,
    healthCheckTags: ["ready", "live"]);</code></pre>
<pre data-lang="csharp"><code>app.MapHealthChecks("/healthz/ready", new HealthCheckOptions
{
    Predicate = registration =&gt; registration.Tags.Contains("ready")
});</code></pre>
<h2 id="a-practical-example-of-the-setup">A practical example of the setup</h2>
<p>An ASP.NET Core MVC application with the MVC template's <code>Program.cs</code> and a <code>Jobs</code> folder holding the background tasks for Quartz.</p>
<p>In the <code>Jobs</code> folder, create a class that implements the <code>IJob</code> interface and its <code>Execute</code> method.</p>
<p><strong>Example SendEmailJob.cs configuration</strong></p>
<pre data-lang="csharp"><code>public class SendEmailJob : IJob
{
    public Task Execute(IJobExecutionContext context)
    {
        // Code that sends a periodic email to the user (for example)
        // Note: This method must always return a value 
        // This is especially important for trigger listeners watching job execution 
        return Task.CompletedTask;
    }
}        </code></pre>
<p>Then add the job and its trigger in <code>Program.cs</code>, so the job runs on the trigger's schedule.</p>
<p><strong>Example Program.cs configuration</strong></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Just use the name of your job that you created in the Jobs folder.
    var jobKey = new JobKey("SendEmailJob");
    q.AddJob&lt;SendEmailJob&gt;(opts =&gt; opts.WithIdentity(jobKey));
    
    q.AddTrigger(opts =&gt; opts
        .ForJob(jobKey)
        .WithIdentity("SendEmailJob-trigger")
         //This Cron interval can be described as "run every minute" (when second is zero)
        .WithCronSchedule("0 * * ? * *")
    );
});
builder.Services.AddQuartzHostedService(q =&gt; q.WaitForJobsToComplete = true);</code></pre>
<p><a href="#/quartz-3.x/tutorial/crontriggers">Cron Triggers</a> covers cron triggers and their format.</p>
`
})
