// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/standalone-scheduler", {
  ko: `<p><code>QuartzSchedulerBuilder</code>을 사용하면 <code>IServiceCollection</code>가 일정을 등록 할 때에는 콘솔 도구, 라이브러리, 테스트, 자체 라이프사이클을 관리하는 작업자가 없습니다. 자체 컨테이너를 생성하고, 같은 API를 <code>AddQuartz</code>로 구성하고, 무언가를 반환하면 분배할 수 있습니다.</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(o =&gt; o.InstanceName = "reporting")
        .UseDefaultThreadPool(maxConcurrency: 20)
        .UseInMemoryStore())
    .BuildScheduler();

await scheduler.Start();</code></pre>
<h2 id="one-configuration-api-two-entry-points">하나의 구성 API, 두 항목 포인트</h2>
<p><code>Create</code>는 <code>IQuartzBuilder</code>를 호출합니다. 동일한 인터페이스는 <code>AddQuartz</code> 콜백이 얻고, <code>q =&gt; q.ConfigureScheduler(…)</code>는 두 곳에서 동일한 방법입니다. 즉, 커버 :</p>
<p><code>ConfigureScheduler</code>, <code>ConfigureOptions&lt;TOptions&gt;</code>, <code>UseDefaultThreadPool</code>, <code>UseThreadPool&lt;T&gt;</code>, <code>UseInMemoryStore</code>, <code>UsePersistentStore</code>, <code>UseJobStore&lt;T&gt;</code>, <code>UseJobFactory&lt;T&gt;</code>, <code>UseTypeLoader&lt;T&gt;</code>, <code>UseInstanceIdGenerator&lt;T&gt;</code>, <code>UseTimeProvider</code>, <code>UseExecutionLimits</code>, <code>AddPlugin&lt;T&gt;</code>, <code>AddSchedulerListener&lt;T&gt;</code>, <code>AddJobListener&lt;T&gt;</code>, <code>AddTriggerListener&lt;T&gt;</code>, 확장 방법 <code>AddJob&lt;T&gt;</code>, <code>AddTrigger&lt;TJob&gt;</code>, <code>ScheduleJob&lt;T&gt;</code> 및 <code>AddCalendar</code>, 그리고 당신의 자신의 기여의 패키지를 모든 확장.</p>
<p>빌더의 자체 회원은 <code>Create(configure)</code>, <code>Build()</code>, <code>BuildScheduler()</code>, <code>UseConfiguration(IConfiguration)</code> 및 2 <code>UseProperties</code> 과부하 만 있습니다. 그것은 자체의 구성 멤버가 아니고 <code>AddQuartz</code> 뒤에는 떨어질 수 없습니다.</p>
<p>콜백은 즉시 실행되며 터미널 방법은 빌더에 반환되므로 전체적인 것은 한 가지 표현입니다.</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .UseDefaultThreadPool(10))
    .Build();</code></pre>
<h2 id="build-or-buildscheduler">빌드 또는 <code>BuildScheduler</code></h2>
<pre data-lang="csharp"><code>// I want the scheduler
IScheduler scheduler = await QuartzSchedulerBuilder.Create(q =&gt; q.UseInMemoryStore()).BuildScheduler();</code></pre>
<pre data-lang="csharp"><code>// I want to own the lifetime
await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder.Create(q =&gt; q.UseInMemoryStore()).Build();
IScheduler scheduler = await factory.GetScheduler();</code></pre>
<ul>
<li><code>BuildScheduler()</code>는 <code>Build().GetScheduler()</code>이고 공장을 훼손합니다. 스케줄러가 과정으로 생활할 때, 무언가가 청소해야 할 때 사용하십시오.</li>
<li><code>Build()</code>은 컨테이너를 생성 (<code>ValidateOnBuild</code>, <code>ValidateScopes</code>), 그래서 등록 실수는 첫 번째 작업 실행보다 오히려 실패.</li>
</ul>
<h2 id="the-factory-owns-the-container">공장을 소유합니다 콘테이너</h2>
<p><code>StandaloneSchedulerFactory</code>은 <code>IDisposable</code> 및 <code>IAsyncDisposable</code>을 구현하는 <code>ISchedulerFactory</code>입니다. 그것은 일정을 아래로 닫고, 그 후에 서비스 제공자를 분해하고 컨테이너가 생성한 모든 것을: 작업 저장소, 스레드 풀, 당신의 등록한 서비스. 호스팅 서비스는 동일한 순서를 사용하므로 컨테이너가 실행 스케줄러에 의해 분해되어 더 이상 빌드 할 수없는 작업을 끊는 트리거를 나타 냈습니다.</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q.UseInMemoryStore())
    .Build();

IScheduler scheduler = await factory.GetScheduler();
await scheduler.Start();

// ... do work ...

// leaving the scope shuts the scheduler down, then disposes the container</code></pre>
<ul>
<li>Prefer <code>await using</code>. 동기 <code>Dispose()</code>는 동기화가 불가능하고, 동일한 종료에 블록을 사용할 수 있는 코드에 대한 존재입니다.</li>
<li>종료는 실행 작업을 기다릴 수 없습니다, <code>QuartzHostedServiceOptions.WaitForJobsToComplete</code> 및 <code>IScheduler.Shutdown()</code>와 같은 기본. 대기, 먼저 종료; 처리 다음 종료 아무것도 남아:</li>
</ul>
<pre data-lang="csharp"><code>await scheduler.Shutdown(waitForJobsToComplete: true);</code></pre>
<ul>
<li>두 번의 처분은 두 번째 시간 아무것도하지 않습니다. <code>GetScheduler()</code>이 아무것도하지 않는 공장의 분해; 스케줄러는 아래로 토런되지 않는 것이 아닙니다.</li>
<li><strong>절대 분해는 지원된 선택입니다.</strong> 이전 버전의 프로세스 수명 스케줄러로 프로세스가 종료될 때까지 스케줄러가 실행되는 콘솔 애플리케이션입니다. Disposal은 프로세스보다 짧은 시간 동안 지속됩니다. 테스트, CLI subcommand, 플러그인 호스트.</li>
</ul>
<blockquote class="warn">
<p>종료된 스케줄러를 경고하지 않았습니다. 컨테이너는 부품의 수명을 소유하므로 <code>GetScheduler()</code>은 <code>Shutdown()</code>가 죽은 인스턴스를 반환하지 않고 던집니다. 새로운 공장을 건설하십시오. <code>Standby()</code> / <code>Start()</code>는 일시 및 볼륨 쌍입니다. 컨테이너와 함께 애플리케이션에서 <a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler">ISchedulerRuntime.Restart</a>는 오래된 것을 요리법에서 새로운 것을 구축했습니다.</p>
</blockquote>
<h2 id="jobs-triggers-and-calendars">작업, 트리거 및 달력</h2>
<p><code>IQuartzBuilder</code> 확장 방법은 콜백 내부에 변경되지 않고 체인을 작동 :</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("nightly", "reports").StoreDurably())
        .AddTrigger&lt;ReportJob&gt;(t =&gt; t
            .ForJob("nightly", "reports")
            .WithIdentity("nightly-trigger", "reports")
            .WithCronSchedule("0 30 2 * * ?"))
        .AddCalendar&lt;HolidayCalendar&gt;("holidays", configure: c =&gt; c.AddExcludedDay(new DateOnly(2026, 12, 25))))
    .Build();</code></pre>
<p>이 방법을 선언한 작업은 컨테이너에 등록되어 있으므로, 생성자 의존성을 취할 수 있습니다. <code>q.Services</code>은 실제 <code>IServiceCollection</code>입니다. 애플리케이션 컨테이너에 등록 할 필요가있는 모든 것을 등록하십시오.</p>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder builder = QuartzSchedulerBuilder.Create(q =&gt;
{
    q.Services.AddSingleton&lt;IReportRenderer, PdfReportRenderer&gt;();
    q.Services.AddHttpClient();
    q.UseInMemoryStore().AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("nightly"));
});</code></pre>
<h2 id="configuration-from-a-file">파일에서 구성</h2>
<p><code>UseConfiguration</code>은 <code>AddQuartz(configuration)</code>의 독립 부분이며 호스트가 다음과 같이 섹션을 읽습니다. 계층 <code>Scheduler</code> 및 <code>ThreadPool</code> 섹션은 유형 옵션에 바인딩되어 <code>Schedule</code> 섹션은 작업과 트리거가되고 평평한 <code>quartz.*</code> 키는 의미를 유지합니다.</p>
<pre data-lang="csharp"><code>IConfiguration configuration = new ConfigurationBuilder()
    .AddJsonFile("appsettings.json")
    .AddEnvironmentVariables()
    .Build();

await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder.Create()
    .UseConfiguration(configuration.GetSection("Quartz"))
    .Build();</code></pre>
<p><code>UseProperties</code>은 속성 파일 또는 <code>StdSchedulerFactory</code>로 환경 파생 가방에서 플랫 키가 걸립니다.</p>
<pre data-lang="csharp"><code>NameValueCollection properties = new()
{
    ["quartz.scheduler.instanceName"] = "reporting",
    ["quartz.threadPool.maxConcurrency"] = "20",
};

QuartzSchedulerBuilder.Create().UseProperties(properties);</code></pre>
<p>또 다른 하중은 <code>IEnumerable&lt;KeyValuePair&lt;string, string?&gt;&gt;</code>, <code>Dictionary&lt;string, string?&gt;</code> 및 <code>QuartzOptions.Properties</code>의 모양을 걸립니다.</p>
<ul>
<li><strong>코드 승리, 어느 쪽이 전화를 작성.</strong> 구성과 속성의 값은 빌더가 말한 것 전에 적용되며, 옵션이 최후의 윈과 등록을 하기 때문에 이름이 등록되어 있습니다.</li>
<li>속성 키는 Quartz 읽기에 대해 확인하므로 mnot이보고됩니다. 동일한 가방에서 자신의 키를 유지하면 <code>quartz.checkConfiguration</code>을 <code>false</code>로 설정하십시오.</li>
</ul>
<h2 id="persistent-and-clustered-standalone">지속적이고 클러스터화된 독립</h2>
<p>Persistence는 호스트가 필요하지 않습니다.</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(o =&gt;
        {
            o.InstanceName = "orders";
            o.InstanceId = Environment.MachineName;
        })
        .UsePersistentStore(s =&gt;
        {
            s.UseSqlServer(connectionString);
            s.UseClustering(c =&gt; c.CheckinInterval = TimeSpan.FromSeconds(10));
            s.ConfigureStore(o =&gt; o.TablePrefix = "QRTZ_");
        }))
    .Build();</code></pre>
<p>방언 방법 (<code>UseSqlServer</code>, <code>UsePostgres</code>, <code>UseMySql</code>, <code>UseMySqlConnector</code>, <code>UseSqlite</code>, <code>UseSystemDataSqlite</code>, <code>UseOracle</code>, <code>UseFirebird</code>, <code>UseGenericDatabase</code>) 각각은 연결 문자열이나 <code>Action&lt;DataSourceOptions&gt;</code>을 가져다줍니다.</p>
<blockquote>
<p>호스트없이 <strong>TIP</strong>, 옵션 검증은 나중에 실행됩니다. <code>ValidateOnStart</code>은 어느 방향으로 묶어 있지만, 호스트없이 호스팅되는 서비스이므로, 나쁜 옵션 값이 처음에 표시되는 옵션이 읽습니다. <code>GetScheduler()</code> 대신 애플리케이션 시작.</p>
</blockquote>
<h2 id="scheduler-isolation">Scheduler 고립</h2>
<p>각 <code>Build()</code>은 자체 <code>ISchedulerRepository</code>를 가진 자체 컨테이너를 만듭니다. 두 독립 공장은 서로의 스케줄러를 결코 볼 수 없습니다 : <code>GetAllSchedulers()</code>는 한 번에 한 번만 구축하고 <code>LookupScheduler(name)</code>는 다른 것을 찾을 수 없습니다. 그것은 병렬 테스트 안전을 유지.</p>
<p>몇 항목 점 사이의 한 저장소를 공유하려면, 건물 전에 공유된 인스턴스를 등록하십시오. Quartz의 자체 등록은 <code>TryAdd</code>이므로, 당신의 승리 :</p>
<pre data-lang="csharp"><code>ISchedulerRepository shared = new SchedulerRepository();

QuartzSchedulerBuilder first = QuartzSchedulerBuilder.Create(q =&gt; q.Services.AddSingleton(shared));
QuartzSchedulerBuilder second = QuartzSchedulerBuilder.Create(q =&gt; q.Services.AddSingleton(shared));</code></pre>
<h2 id="what-the-container-first-path-adds">컨테이너 첫 번째 경로가 추가하는 것</h2>
<table>
<thead>
<tr>
<th>컨테이너 우선</th>
<th>(주)대일</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHostedService</code>을 설명합니다. 시작, 우아한 폐쇄, <code>WaitForJobsToComplete</code>, <code>StartDelay</code>.</td>
<td><code>Start()</code>과 <code>Shutdown()</code>를 호출합니다.</td>
</tr>
<tr>
<td><code>AddQuartz(name, …)</code> — 여러 개의 이름 스케줄러, 이름에 의해 키</td>
<td>빌더당 1개의 스케줄러</td>
</tr>
<tr>
<td><code>AddHealthChecks().AddQuartz()</code> / <code>q.AddQuartzHealthChecks()</code></td>
<td>—</td>
</tr>
<tr>
<td><code>AddQuartzHttpApi</code> / 대시보드</td>
<td>—</td>
</tr>
<tr>
<td>애플리케이션 시작에서 유효한 옵션</td>
<td>첫 번째 사용에서 검증 된 설명.</td>
</tr>
<tr>
<td>호스트에 의해 설정</td>
<td><code>UseConfiguration(section)</code></td>
</tr>
<tr>
<td>이미 등록 된 애플리케이션 서비스</td>
<td><code>q.Services</code>에 등록합니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>q.SchedulerName</code> 내부 콜백은 <code>""</code>: 독립형 빌더는 기본 스케줄러를 구성합니다. 인스턴스 이름은 <code>ConfigureScheduler(o =&gt; o.InstanceName = …)</code>에서 나옵니다.</li>
<li>이미 <code>HostApplicationBuilder</code> 또는 <code>WebApplicationBuilder</code>가 있다면 <code>AddQuartz</code> (Configuration, Resource Usage 및 Building a Scheduler, <a href="#/quartz-4.x/packages/microsoft-di-integration">Microsoft DI Integration</a>)을 사용하십시오. <a href="#/quartz-4.x/tutorial/configuration-resource-usage-and-scheduler-factory">↗ 설정과 리소스 사용 및 스케줄러 구성</a></li>
</ul>
<p>독립 구조로 만드는 것은 시험의 입장 점입니다; 시험을 보십시오. 각 선택권, 유형 및 유산은 윤곽 참고에서 입니다. <a href="#/quartz-4.x/tutorial/testing">↗ 테스트</a> <a href="#/quartz-4.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<h2 id="coming-from-3-x">3.x에서 오는 설명</h2>
<table>
<thead>
<tr>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td><code>StdSchedulerFactory.GetDefaultScheduler()</code></td>
<td><code>QuartzSchedulerBuilder.Create(q =&gt; q.UseInMemoryStore()).BuildScheduler()</code></td>
</tr>
<tr>
<td><code>new StdSchedulerFactory(properties)</code></td>
<td><code>QuartzSchedulerBuilder.Create().UseProperties(properties)</code></td>
</tr>
<tr>
<td><code>DirectSchedulerFactory.Instance.CreateScheduler(…)</code></td>
<td>콜백의 <code>Use…</code> 회원 — 즉, 직접 경로입니다</td>
</tr>
<tr>
<td><code>SchedulerBuilder.Create()</code></td>
<td><code>QuartzSchedulerBuilder.Create(q =&gt; …)</code></td>
</tr>
<tr>
<td><code>quartz.config</code>을 설명합니다. 불용하게.</td>
<td><code>UseConfiguration</code> 또는 <code>UseProperties</code></td>
</tr>
</tbody></table>
<p>주요 변화는 소유권입니다: 3.x의 공장은 영원히 살았던 스케줄러를 밖으로 먹이는 가공 넓은 단 하나 톤이었습니다; 4.x의 공장은 당신이 붙들고 궤란하는 목표입니다. 나머지는 이름입니다.</p>
`,
  en: `<p>Use <code>QuartzSchedulerBuilder</code> when there is no <code>IServiceCollection</code> to register a scheduler with: a
console tool, a library, a test, a worker that manages its own lifecycle. It creates its own container,
configures the scheduler with the <em>same</em> API as <code>AddQuartz</code>, and returns something you can dispose.</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(o =&gt; o.InstanceName = "reporting")
        .UseDefaultThreadPool(maxConcurrency: 20)
        .UseInMemoryStore())
    .BuildScheduler();

await scheduler.Start();</code></pre>
<h2 id="one-configuration-api-two-entry-points">One configuration API, two entry points</h2>
<p><code>Create</code> passes the callback an <code>IQuartzBuilder</code>, the same interface the <code>AddQuartz</code> callback gets, so
<code>q =&gt; q.ConfigureScheduler(…)</code> is the same method in both places. That covers:</p>
<p><code>ConfigureScheduler</code>, <code>ConfigureOptions&lt;TOptions&gt;</code>, <code>UseDefaultThreadPool</code>, <code>UseThreadPool&lt;T&gt;</code>,
<code>UseInMemoryStore</code>, <code>UsePersistentStore</code>, <code>UseJobStore&lt;T&gt;</code>, <code>UseJobFactory&lt;T&gt;</code>, <code>UseTypeLoader&lt;T&gt;</code>,
<code>UseInstanceIdGenerator&lt;T&gt;</code>, <code>UseTimeProvider</code>, <code>UseExecutionLimits</code>, <code>AddPlugin&lt;T&gt;</code>,
<code>AddSchedulerListener&lt;T&gt;</code>, <code>AddJobListener&lt;T&gt;</code>, <code>AddTriggerListener&lt;T&gt;</code>, the extension methods
<code>AddJob&lt;T&gt;</code>, <code>AddTrigger&lt;TJob&gt;</code>, <code>ScheduleJob&lt;T&gt;</code> and <code>AddCalendar</code>, and every extension a package of
your own contributes.</p>
<p>The builder's own members are only <code>Create(configure)</code>, <code>Build()</code>, <code>BuildScheduler()</code>,
<code>UseConfiguration(IConfiguration)</code> and the two <code>UseProperties</code> overloads. It declares no configuration
member of its own, so it cannot fall behind <code>AddQuartz</code>.</p>
<p>The callback runs immediately, and the terminal methods are on the builder it returns, so the whole thing
is one expression:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .UseDefaultThreadPool(10))
    .Build();</code></pre>
<h2 id="build-or-buildscheduler">Build, or BuildScheduler</h2>
<pre data-lang="csharp"><code>// I want the scheduler
IScheduler scheduler = await QuartzSchedulerBuilder.Create(q =&gt; q.UseInMemoryStore()).BuildScheduler();</code></pre>
<pre data-lang="csharp"><code>// I want to own the lifetime
await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder.Create(q =&gt; q.UseInMemoryStore()).Build();
IScheduler scheduler = await factory.GetScheduler();</code></pre>
<ul>
<li><code>BuildScheduler()</code> is <code>Build().GetScheduler()</code> and discards the factory. Use it when the scheduler
lives as long as the process, not when something must clean up.</li>
<li><code>Build()</code> validates the container it creates (<code>ValidateOnBuild</code>, <code>ValidateScopes</code>), so a registration
mistake fails there rather than at the first job execution.</li>
</ul>
<h2 id="the-factory-owns-the-container">The factory owns the container</h2>
<p><code>StandaloneSchedulerFactory</code> is an <code>ISchedulerFactory</code> that also implements <code>IDisposable</code> and
<code>IAsyncDisposable</code>. Disposing it shuts the scheduler down, <em>then</em> disposes the service provider and
everything that container created: the job store, the thread pool, your registered services. The hosted
service uses the same order, because a container disposed under a running scheduler leaves it firing
triggers whose jobs it can no longer build.</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q.UseInMemoryStore())
    .Build();

IScheduler scheduler = await factory.GetScheduler();
await scheduler.Start();

// ... do work ...

// leaving the scope shuts the scheduler down, then disposes the container</code></pre>
<ul>
<li>Prefer <code>await using</code>. The synchronous <code>Dispose()</code> exists for code that cannot be async, and blocks on
the same shutdown.</li>
<li>The shutdown does not wait for running jobs, the same default as
<code>QuartzHostedServiceOptions.WaitForJobsToComplete</code> and <code>IScheduler.Shutdown()</code>. To wait, shut down
yourself first; disposal then finds nothing left to shut down:</li>
</ul>
<pre data-lang="csharp"><code>await scheduler.Shutdown(waitForJobsToComplete: true);</code></pre>
<ul>
<li>Disposing twice does nothing the second time. Disposing a factory whose <code>GetScheduler()</code> was never
called does nothing; no scheduler is built just to be torn down.</li>
<li><strong>Never disposing is a supported choice.</strong> A console application whose scheduler runs until the
process ends behaves as the process-lifetime scheduler of earlier versions did. Disposal is for a
scheduler <em>shorter</em>-lived than the process: a test, a CLI subcommand, a plug-in host.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A scheduler that has been shut down is not restarted in place. The container owns its parts' lifetimes,
so <code>GetScheduler()</code> after a <code>Shutdown()</code> throws instead of returning a dead instance; build a new factory.
<code>Standby()</code> / <code>Start()</code> is the pause-and-resume pair. In an application with a container,
<a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler"><code>ISchedulerRuntime.Restart</code></a> builds the new one for you from
the recipe the old one was built with.</p>
</blockquote>
<h2 id="jobs-triggers-and-calendars">Jobs, triggers and calendars</h2>
<p>The <code>IQuartzBuilder</code> extension methods work unchanged and chain inside the callback:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("nightly", "reports").StoreDurably())
        .AddTrigger&lt;ReportJob&gt;(t =&gt; t
            .ForJob("nightly", "reports")
            .WithIdentity("nightly-trigger", "reports")
            .WithCronSchedule("0 30 2 * * ?"))
        .AddCalendar&lt;HolidayCalendar&gt;("holidays", configure: c =&gt; c.AddExcludedDay(new DateOnly(2026, 12, 25))))
    .Build();</code></pre>
<p>Jobs declared this way are registered with the container, so they can take constructor dependencies.
<code>q.Services</code> is a real <code>IServiceCollection</code>; register anything there you would register in an
application container:</p>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder builder = QuartzSchedulerBuilder.Create(q =&gt;
{
    q.Services.AddSingleton&lt;IReportRenderer, PdfReportRenderer&gt;();
    q.Services.AddHttpClient();
    q.UseInMemoryStore().AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("nightly"));
});</code></pre>
<h2 id="configuration-from-a-file">Configuration from a file</h2>
<p><code>UseConfiguration</code> is the standalone counterpart of <code>AddQuartz(configuration)</code> and reads the section as
a host does: hierarchical <code>Scheduler</code> and <code>ThreadPool</code> sections bind to the typed options, a <code>Schedule</code>
section becomes jobs and triggers, and flat <code>quartz.*</code> keys keep their meaning.</p>
<pre data-lang="csharp"><code>IConfiguration configuration = new ConfigurationBuilder()
    .AddJsonFile("appsettings.json")
    .AddEnvironmentVariables()
    .Build();

await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder.Create()
    .UseConfiguration(configuration.GetSection("Quartz"))
    .Build();</code></pre>
<p><code>UseProperties</code> takes flat keys, from a properties file or an environment-derived bag, as
<code>StdSchedulerFactory</code> did:</p>
<pre data-lang="csharp"><code>NameValueCollection properties = new()
{
    ["quartz.scheduler.instanceName"] = "reporting",
    ["quartz.threadPool.maxConcurrency"] = "20",
};

QuartzSchedulerBuilder.Create().UseProperties(properties);</code></pre>
<p>Another overload takes <code>IEnumerable&lt;KeyValuePair&lt;string, string?&gt;&gt;</code>, the shape of a
<code>Dictionary&lt;string, string?&gt;</code> and of <code>QuartzOptions.Properties</code>.</p>
<ul>
<li><strong>Code wins, whichever order the calls are written in.</strong> Values from configuration and properties are
applied <em>before</em> anything the builder was told, and implementations they name are registered <em>after</em>,
because options are last-wins and registrations first-wins.</li>
<li>Property keys are checked against the ones Quartz reads, so a misspelling is reported. Set
<code>quartz.checkConfiguration</code> to <code>false</code> when you keep keys of your own in the same bag.</li>
</ul>
<h2 id="persistent-and-clustered-standalone">Persistent and clustered, standalone</h2>
<p>Persistence needs no host:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(o =&gt;
        {
            o.InstanceName = "orders";
            o.InstanceId = Environment.MachineName;
        })
        .UsePersistentStore(s =&gt;
        {
            s.UseSqlServer(connectionString);
            s.UseClustering(c =&gt; c.CheckinInterval = TimeSpan.FromSeconds(10));
            s.ConfigureStore(o =&gt; o.TablePrefix = "QRTZ_");
        }))
    .Build();</code></pre>
<p>The dialect methods (<code>UseSqlServer</code>, <code>UsePostgres</code>, <code>UseMySql</code>, <code>UseMySqlConnector</code>, <code>UseSqlite</code>,
<code>UseSystemDataSqlite</code>, <code>UseOracle</code>, <code>UseFirebird</code>, <code>UseGenericDatabase</code>) each take a connection string or
an <code>Action&lt;DataSourceOptions&gt;</code>.</p>
<blockquote>
<p><strong>TIP</strong> 
Without a host, options validation runs later. <code>ValidateOnStart</code> is wired up either way, but the
validator that runs it is a hosted service, so without a host a bad option value is reported the first
time the options are read, during <code>GetScheduler()</code>, instead of at application start.</p>
</blockquote>
<h2 id="scheduler-isolation">Scheduler isolation</h2>
<p>Each <code>Build()</code> creates its own container with its own <code>ISchedulerRepository</code>. Two standalone factories
never see each other's schedulers: <code>GetAllSchedulers()</code> on one returns only what it built, and
<code>LookupScheduler(name)</code> cannot find the other's. That keeps parallel tests safe.</p>
<p>To share one repository between several entry points, register a shared instance before building.
Quartz's own registration is <code>TryAdd</code>, so yours wins:</p>
<pre data-lang="csharp"><code>ISchedulerRepository shared = new SchedulerRepository();

QuartzSchedulerBuilder first = QuartzSchedulerBuilder.Create(q =&gt; q.Services.AddSingleton(shared));
QuartzSchedulerBuilder second = QuartzSchedulerBuilder.Create(q =&gt; q.Services.AddSingleton(shared));</code></pre>
<h2 id="what-the-container-first-path-adds">What the container-first path adds</h2>
<table>
<thead>
<tr>
<th>Container-first</th>
<th>Standalone</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHostedService</code> — start, graceful shutdown, <code>WaitForJobsToComplete</code>, <code>StartDelay</code></td>
<td>you call <code>Start()</code> and <code>Shutdown()</code></td>
</tr>
<tr>
<td><code>AddQuartz(name, …)</code> — several named schedulers, keyed by name</td>
<td>one scheduler per builder</td>
</tr>
<tr>
<td><code>AddHealthChecks().AddQuartz()</code> / <code>q.AddQuartzHealthChecks()</code></td>
<td>—</td>
</tr>
<tr>
<td><code>AddQuartzHttpApi</code> / the dashboard</td>
<td>—</td>
</tr>
<tr>
<td>Options validated at application start</td>
<td>validated on first use</td>
</tr>
<tr>
<td>Configuration bound by the host</td>
<td><code>UseConfiguration(section)</code></td>
</tr>
<tr>
<td>Application services already registered</td>
<td>register them on <code>q.Services</code> yourself</td>
</tr>
</tbody></table>
<ul>
<li><code>q.SchedulerName</code> inside the callback is <code>""</code>: the standalone builder configures the default
scheduler. The instance name comes from <code>ConfigureScheduler(o =&gt; o.InstanceName = …)</code>.</li>
<li>If the process already has a <code>HostApplicationBuilder</code> or <code>WebApplicationBuilder</code>, use <code>AddQuartz</code>
(<a href="#/quartz-4.x/tutorial/configuration-resource-usage-and-scheduler-factory">Configuration, Resource Usage and Building a Scheduler</a>,
<a href="#/quartz-4.x/packages/microsoft-di-integration">Microsoft DI Integration</a>).</li>
</ul>
<p>The standalone builder is the entry point for tests; see <a href="#/quartz-4.x/tutorial/testing">Testing</a>. Every option, typed and
legacy, is in the <a href="#/quartz-4.x/configuration/reference">Configuration Reference</a>.</p>
<h2 id="coming-from-3-x">Coming from 3.x</h2>
<table>
<thead>
<tr>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td><code>StdSchedulerFactory.GetDefaultScheduler()</code></td>
<td><code>QuartzSchedulerBuilder.Create(q =&gt; q.UseInMemoryStore()).BuildScheduler()</code></td>
</tr>
<tr>
<td><code>new StdSchedulerFactory(properties)</code></td>
<td><code>QuartzSchedulerBuilder.Create().UseProperties(properties)</code></td>
</tr>
<tr>
<td><code>DirectSchedulerFactory.Instance.CreateScheduler(…)</code></td>
<td>the <code>Use…</code> members in the callback — that <em>is</em> the direct path</td>
</tr>
<tr>
<td><code>SchedulerBuilder.Create()</code></td>
<td><code>QuartzSchedulerBuilder.Create(q =&gt; …)</code></td>
</tr>
<tr>
<td><code>quartz.config</code> picked up implicitly</td>
<td><code>UseConfiguration</code> or <code>UseProperties</code>, explicitly</td>
</tr>
</tbody></table>
<p>The main change is ownership: 3.x's factory was a process-wide singleton handing out schedulers that
lived forever; 4.x's factory is an object you hold and dispose. The rest are renames.</p>
`
})
