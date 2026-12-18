// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/hosted-services-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.Hosting">Quartz.Extensions.Hosting</a>는 호스팅 서비스 Quartz을 통합합니다. <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">↗ hosted services</a></p>
<blockquote>
<p><strong>TIP</strong> Quartz.Extensions.Hosting은 Quartz 3.2 이상을 요구합니다. 3.1에서는 Quartz.<code>AspNetCore</code> 패키지를 사용합니다.</p>
</blockquote>
<h2 id="installation">설치</h2>
<p><strong>Quartz 3.1</strong></p>
<pre data-lang="shell"><code>Install-Package Quartz.AspNetCore </code></pre>
<p><strong>Quartz 3.2 onwards</strong></p>
<pre data-lang="shell"><code>Install-Package Quartz.Extensions.Hosting</code></pre>
<h2 id="using">사용</h2>
<p><code>AddQuartzHostedService</code> 확장 방법은 <code>IServiceCollection</code>에서 호스팅 된 Quartz 서버를 프로세스에 추가하고 애플리케이션의 수명을 시작 및 중지합니다.</p>
<blockquote>
<p><strong>TIP</strong> Quartz.Extensions.<code>DependencyInjection</code> 문서는 스케줄러, 작업 및 트리거를 구성합니다. <a href="#/quartz-3.x/packages/microsoft-di-integration">↗ Microsoft DI 통합</a></p>
<p>하나의 애플리케이션에 여러 독립적 인 스케줄러를 들어, 여러 스케줄러를 참조하십시오. <a href="#/quartz-3.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></p>
</blockquote>
<p><strong>호스팅 서비스 구성을 활용한 예 프로그램</strong></p>
<pre data-lang="csharp"><code>public class Program
{
    public static void Main(string[] args)
    {
        Log.Logger = new LoggerConfiguration()
            .Enrich.FromLogContext()
            .WriteTo.Console()
            .CreateLogger();
        
        CreateHostBuilder(args).Build().Run();
    }

    public static IHostBuilder CreateHostBuilder(string[] args) =&gt;
        Host.CreateDefaultBuilder(args)
            .UseSerilog()
            .ConfigureServices((hostContext, services) =&gt;
            {
                // see Quartz.Extensions.DependencyInjection documentation about how to configure different configuration aspects
                services.AddQuartz(q =&gt;
                {
                    // your configuration here
                });

                // Quartz.Extensions.Hosting hosting
                services.AddQuartzHostedService(options =&gt;
                {
                    // when shutting down we want jobs to complete gracefully
                    options.WaitForJobsToComplete = true;
                });
            });
}
</code></pre>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.Hosting">Quartz.Extensions.Hosting</a>
integrates Quartz with <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">hosted services</a>.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz.Extensions.Hosting requires Quartz 3.2 or later. On 3.1, use the Quartz.AspNetCore package.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p><strong>Quartz 3.1</strong></p>
<pre data-lang="shell"><code>Install-Package Quartz.AspNetCore </code></pre>
<p><strong>Quartz 3.2 onwards</strong></p>
<pre data-lang="shell"><code>Install-Package Quartz.Extensions.Hosting</code></pre>
<h2 id="using">Using</h2>
<p>The <code>AddQuartzHostedService</code> extension method on <code>IServiceCollection</code> adds a hosted Quartz server to the process, started and stopped with the application's lifetime.</p>
<blockquote>
<p><strong>TIP</strong> 
The <a href="#/quartz-3.x/packages/microsoft-di-integration">Quartz.Extensions.DependencyInjection documentation</a> covers configuring the scheduler, jobs and triggers.</p>
<p>For several independent schedulers in one application, see <a href="#/quartz-3.x/packages/multiple-schedulers">Multiple Schedulers</a>.</p>
</blockquote>
<p><strong>Example program utilizing hosted services configuration</strong></p>
<pre data-lang="csharp"><code>public class Program
{
    public static void Main(string[] args)
    {
        Log.Logger = new LoggerConfiguration()
            .Enrich.FromLogContext()
            .WriteTo.Console()
            .CreateLogger();
        
        CreateHostBuilder(args).Build().Run();
    }

    public static IHostBuilder CreateHostBuilder(string[] args) =&gt;
        Host.CreateDefaultBuilder(args)
            .UseSerilog()
            .ConfigureServices((hostContext, services) =&gt;
            {
                // see Quartz.Extensions.DependencyInjection documentation about how to configure different configuration aspects
                services.AddQuartz(q =&gt;
                {
                    // your configuration here
                });

                // Quartz.Extensions.Hosting hosting
                services.AddQuartzHostedService(options =&gt;
                {
                    // when shutting down we want jobs to complete gracefully
                    options.WaitForJobsToComplete = true;
                });
            });
}
</code></pre>
`
})
