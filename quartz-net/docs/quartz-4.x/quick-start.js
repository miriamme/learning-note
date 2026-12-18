// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/quick-start", {
  ko: `<h2 id="install">설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz</code></pre>
<p>호스트에서 스케줄러를 사용하는 데 필요한 패키지는 이것뿐입니다. 의존성 주입, 호스팅, 스케줄러 <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">상태 검사</a>, System.Text.Json 직렬화 기능이 핵심 패키지에 포함됩니다. 3.x에서는 이 기능들을 <code>Quartz.Extensions.DependencyInjection</code>, <code>Quartz.Extensions.Hosting</code>, <code>Quartz.AspNetCore</code>, <code>Quartz.Serialization.Json</code>으로 따로 제공했습니다.</p>
<p>필요에 따라 다음 패키지를 추가할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>패키지</th>
<th>용도</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/quartz-4.x/packages/json-serialization">Quartz.Serialization.Newtonsoft</a></td>
<td>System.Text.Json 대신 Newtonsoft.Json으로 데이터를 직렬화하여 저장합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/quartz-jobs">Quartz.Jobs</a></td>
<td>파일 검색, 메일 발송, 프로세스 실행 등 미리 구현된 작업을 제공합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/quartz-plugins">Quartz.Plugins</a></td>
<td>이력 로깅, JSON 및 XML 일정 파일, 실행 중단 모니터를 제공합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/timezoneconverter-integration">Quartz.Plugins.TimeZoneConverter</a></td>
<td>Windows와 IANA 시간대 ID를 두 운영체제에서 모두 해석합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/aspnet-core-integration">Quartz.AspNetCore</a></td>
<td>HTTP API를 제공합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/dashboard">Quartz.Dashboard</a></td>
<td>웹 대시보드를 제공합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/dashboard-agent">Quartz.Dashboard.Agent</a></td>
<td>아웃바운드 연결 하나로 다른 곳에 있는 대시보드에 스케줄러를 연결합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/http-client">Quartz.HttpClient</a></td>
<td>HTTP API로 원격 스케줄러를 제어합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/mcp">Quartz.Mcp</a></td>
<td>AI 에이전트가 운영자 역할에 부여된 권한으로 스케줄러를 조회하고 제어하는 MCP 엔드포인트를 제공합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/aspire">Quartz.Aspire</a></td>
<td>Aspire 연결 이름으로 영구 저장소와 원격 측정, 상태 검사를 구성합니다.</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/redis">Quartz.Extensions.Redis</a></td>
<td>클러스터에 Redis 분산 잠금을 제공합니다.</td>
</tr>
</tbody></table>
<h2 id="the-shortest-thing-that-works">최소 구성으로 작업 실행하기</h2>
<p>두 번의 메서드 호출로 스케줄러를 등록하고 호스트와 함께 시작합니다. 세 번째 호출에서는 입력 데이터를 전달해 작업을 한 번 실행하도록 예약합니다. 컴파일러가 작업 타입과 입력 데이터 타입을 모두 검사합니다.</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

IHost host = builder.Build();
await host.StartAsync();

// Anything the container builds can do this — an endpoint, a consumer, a hosted service of
// your own. The job type and its payload type are both checked by the compiler.
IScheduler scheduler = host.Services.GetRequiredService&lt;IScheduler&gt;();
await scheduler.ScheduleJob&lt;SendWelcomeEmail, string&gt;("ada@example.com", TimeSpan.FromMinutes(5));

await host.WaitForShutdownAsync();</code></pre>
<p><code>IJob&lt;TInput&gt;</code>은 타입을 지정할 수 있는 <code>IJob</code>입니다. 입력 데이터가 <code>JobDataMap</code>을 거치지 않고 매개변수로 전달됩니다.</p>
<pre data-lang="csharp"><code>public sealed class SendWelcomeEmail : IJob&lt;string&gt;
{
    public async ValueTask Execute(IJobExecutionContext context, string emailAddress, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync($"Welcome, {emailAddress}");
    }
}</code></pre>
<p>인수 없이 <code>AddQuartz()</code>를 호출하면 메모리 저장소, 동시 실행 한도 10인 스레드 풀, System.Text.Json 직렬화를 기본으로 사용합니다. 호출할 때마다 작업 타입별로 독립적으로 유지되는 작업 하나와 트리거 하나를 저장합니다. 반환되는 <code>ScheduledOneOffJob</code>에는 예약을 취소하거나 교체하는 데 쓰는 <code>TriggerKey</code>가 있습니다. 여러 실행에 이름과 그룹을 지정해 한 대화에 해당하는 예약 전체를 취소하는 방법 등은 <a href="#/quartz-4.x/how-tos/one-off-job">일회성 작업</a>을 참고하세요.</p>
<p>반복 일정은 작업 클래스에 선언할 수 있습니다. 컴파일러가 일정을 읽기 때문에 해석할 수 없는 표현식은 빌드 과정에서 오류로 드러납니다.</p>
<pre data-lang="csharp"><code>[QuartzJob(Name = "cleanup", Group = "maintenance", Description = "removes rows nobody reads")]
[CronTrigger("0 0 0/6 * * ?")]
[CronTrigger("0 0 12 ? * MON-FRI", Name = "cleanup-weekday-noon", TimeZone = "Europe/Helsinki")]
public sealed class CleanupJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<p>다음 한 줄로 어셈블리에 선언된 모든 작업을 등록합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // Every job in this assembly that carries [QuartzJob], with the schedules it declares.
    q.AddDeclaredJobs();

    // Anything an attribute cannot say is still written here, beside it.
    q.AddTrigger&lt;CleanupJob&gt;(trigger =&gt; trigger
        .WithIdentity("cleanup-on-start")
        .ForJob("cleanup", "maintenance")
        .StartNow());
});

services.AddQuartzHostedService();</code></pre>
<p><a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">특성으로 작업 선언하기</a>를 참고하세요.</p>
<h2 id="configuration">설정</h2>
<p>옵션에는 명확한 타입이 있으며 코드와 설정 파일에서 같은 이름을 사용합니다.</p>
<h3 id="in-an-application-with-a-host">호스트를 사용하는 애플리케이션</h3>
<p><code>Host.CreateApplicationBuilder</code>와 <code>WebApplication.CreateBuilder</code>를 사용하는 호스트 구성에는 <code>Microsoft.Extensions.Hosting</code>이 필요합니다. <code>worker</code> 및 <code>web</code> 템플릿은 이를 참조하지만 일반 <code>console</code> 프로젝트에는 직접 추가해야 합니다.</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Extensions.Hosting</code></pre>
<p>아래에서 실행 일정을 등록할 작업입니다.</p>
<pre data-lang="csharp"><code>public sealed class HelloJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync("Greetings from HelloJob!");
    }
}</code></pre>
<p>다음은 워커 서비스와 영구 저장소를 구성하고 작업 하나를 10초마다 실행하는 전체 <code>Program.cs</code>입니다.</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt; options.InstanceName = "MyScheduler");

    // default max concurrency is 10
    q.UseDefaultThreadPool(maxConcurrency: 5);

    q.UsePersistentStore(store =&gt;
    {
        // there are other databases supported too
        store.UseSqlServer("my connection string");
        store.UseClustering();

        store.ConfigureStore(options =&gt;
        {
            // store job data as strings, which avoids surprises when a serialized
            // type changes shape later
            options.StoreJobDataAsStrings = true;
        });
    });

    // run HelloJob now, and then every ten seconds
    q.ScheduleJob&lt;HelloJob&gt;(trigger =&gt; trigger
        .WithIdentity("helloTrigger")
        .StartNow()
        .WithSimpleSchedule(x =&gt; x
            .WithInterval(TimeSpan.FromSeconds(10))
            .RepeatForever()));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

IHost host = builder.Build();

// blocks until the host stops, and then until the last running job completes
await host.RunAsync();</code></pre>
<ul>
<li>이렇게 등록한 작업은 실행될 때마다 컨테이너가 생성합니다. 따라서 생성자에서 로거, <code>DbContext</code>, 타입이 지정된 <code>HttpClient</code> 등을 주입받을 수 있습니다.</li>
<li><code>WebApplication.CreateBuilder(args)</code>에서도 동일하게 동작합니다. <code>AddQuartz</code>와 <code>AddQuartzHostedService</code>는 <code>IHostApplicationBuilder</code>의 확장 메서드입니다.</li>
<li>호스팅 서비스는 애플리케이션과 함께 스케줄러를 시작하고 종료합니다.</li>
<li><code>UseClustering()</code>을 호출하면 여러 애플리케이션 인스턴스가 저장소를 공유할 수 있습니다. 각 인스턴스는 시작할 때 자체 ID를 생성합니다. 파드 이름 등으로 노드를 직접 지정하려면 <code>ConfigureScheduler</code>에서 <code>options.InstanceId</code>를 설정하세요. <a href="#/quartz-4.x/operations#naming-a-node-in-a-container">컨테이너에서 노드 이름 지정하기</a>를 참고하세요.</li>
</ul>
<p>ADO.NET 드라이버 패키지는 직접 추가해야 합니다. <code>UseSqlServer</code>를 사용하려면 다음 패키지가 필요합니다.</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Data.SqlClient</code></pre>
<p>데이터베이스별 패키지와 누락 시 나타나는 오류는 <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">작업 저장소</a>에서 다룹니다. 기본 직렬화 도구는 System.Text.Json이므로 별도 지정이 필요 없습니다. <a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">↗ 누락 된 드라이버 패키지</a></p>
<p>데이터베이스 없이 실행하려면 <code>UsePersistentStore(…)</code>를 <code>UseInMemoryStore()</code>로 바꾸세요. 드라이버 패키지나 연결 문자열이 필요 없습니다. 다음으로 영구 저장소를 간단히 시험하려면 SQLite 파일이 적합합니다. <a href="#/quartz-4.x/tutorial/job-stores#the-cheapest-persistent-store-to-try">↗ 가장 싼 persistent 저장소</a></p>
<p>대부분의 일정은 <code>ScheduleJob</code>, <code>AddJob</code>, <code>AddTrigger</code>로 구성할 수 있습니다. 1강에서 이 세 가지를 배웁니다. 다시 빌드하지 않고 일정을 변경하려면 파일에서 읽도록 설정할 수 있습니다. 이 기능에는 <code>Quartz.Plugins</code>가 필요합니다. <a href="#/quartz-4.x/tutorial/using-quartz">↗ Quartz 사용하기</a></p>
<pre data-lang="csharp"><code>// reads jobs and triggers from JSON; requires the Quartz.Plugins package
q.UseJsonSchedulingConfiguration(x =&gt;
{
    x.Files.Add("~/quartz_jobs.json");
    x.FailOnSchedulingError = true;
});</code></pre>
<p>작업 하나를 10초마다 실행하는 <code>quartz_jobs.json</code> 예제입니다.</p>
<pre data-lang="json"><code>{
  "Schedule": {
    "Jobs": [
      {
        "Name": "helloJob",
        "JobType": "MyApp.HelloJob, MyApp",
        "Durable": true
      }
    ],
    "Triggers": [
      {
        "Name": "helloTrigger",
        "JobName": "helloJob",
        "Simple": {
          "RepeatCount": -1,
          "Interval": "00:00:10"
        }
      }
    ]
  }
}</code></pre>
<p>모든 트리거 유형과 전처리 명령, 처리 지시문을 포함한 전체 형식은 <a href="#/quartz-4.x/configuration/json">JSON 설정</a>을 참고하세요. <code>UseXmlSchedulingConfiguration</code>은 XML을 계속 읽을 수 있지만 XML 스키마에는 더 이상 기능이 추가되지 않으므로 새 일정은 JSON으로 작성하세요. <a href="#/quartz-4.x/packages/quartz-plugins#xmlschedulingdataprocessorplugin">↗ XmlSchedulingDataProcessorPlugin</a></p>
<h3 id="without-a-host">호스트 없이 사용하기</h3>
<p>콘솔 앱과 테스트에서는 동일한 설정 API로 스케줄러를 직접 생성합니다.</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(options =&gt; options.InstanceName = "MyScheduler")
        .UseDefaultThreadPool(maxConcurrency: 5)
        .UseInMemoryStore())
    .BuildScheduler();

await scheduler.Start();</code></pre>
<h3 id="from-configuration-files">설정 파일에서 읽기</h3>
<p><code>appsettings.json</code>이나 <code>IConfiguration</code>이 읽을 수 있는 다른 원본에서도 같은 이름으로 설정을 불러올 수 있습니다.</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": { "InstanceName": "MyScheduler" },
    "ThreadPool": { "MaxConcurrency": 3 }
  }
}</code></pre>
<p><code>builder.AddQuartz(...)</code>는 해당 섹션을 자동으로 읽습니다. <code>IServiceCollection</code>만 있다면 직접 전달하세요.</p>
<pre data-lang="csharp"><code>services.AddQuartz(configuration.GetSection("Quartz"));</code></pre>
<p>위 설정으로 다음과 같은 스케줄러를 만듭니다.</p>
<ul>
<li>스케줄러 이름은 <code>MyScheduler</code>입니다(<code>Scheduler:InstanceName</code>).</li>
<li>동시에 최대 3개 작업을 실행합니다(<code>ThreadPool:MaxConcurrency</code>의 기본값은 10입니다).</li>
<li>작업 저장소를 지정하지 않았으므로 작업, 트리거와 그 상태를 메모리에 보관합니다.</li>
</ul>
<p>이전 버전의 <code>quartz.*</code> 형식 키도 같은 의미로 사용할 수 있습니다. <a href="#/quartz-4.x/configuration/reference">설정 레퍼런스</a>를 참고하세요.</p>
<p>데이터베이스를 추가하기 전에 먼저 메모리 저장소로 Quartz를 실행해 보세요.</p>
<blockquote>
<p><strong>참고</strong> — 위 설정은 모두 선택 사항입니다. 기본값으로도 실행할 수 있습니다.</p>
</blockquote>
<h2 id="a-first-console-application">첫 콘솔 애플리케이션</h2>
<p>이 프로그램은 기본 설정으로 스케줄러를 만들어 시작한 뒤 종료합니다.</p>
<p><strong>Program.cs</strong></p>
<pre data-lang="csharp"><code>using Quartz;

// Build a scheduler with the default configuration
IScheduler scheduler = await QuartzSchedulerBuilder.Create().BuildScheduler();

// and start it off
await scheduler.Start();

// some sleep to show what's happening
await Task.Delay(TimeSpan.FromSeconds(10));

// and last shut down the scheduler when you are ready to close your program
await scheduler.Shutdown();</code></pre>
<p>스케줄러가 실행 중이어도 프로세스가 자동으로 유지되지는 않습니다. <code>scheduler.Shutdown()</code> 이후 실행할 코드가 없으면 프로그램이 끝납니다. 실행을 유지하려면 명시적으로 대기하거나 호스트를 사용하세요.</p>
<p>지금 실행하면 별도 출력 없이 10초가 지나고 프로그램이 종료됩니다. 다음으로 로깅을 추가해 봅시다.</p>
<h2 id="adding-logging">로깅 추가하기</h2>
<p>Quartz는 <code>Microsoft.Extensions.Logging</code>으로 로그를 남깁니다. 호스트가 있는 환경에서는 별도 설정 없이 앱의 로깅을 사용합니다. 컨테이너가 없는 콘솔 앱에서는 스케줄러를 만들 때 로거가 생성되므로 그 전에 <code>LogProvider</code>에 로거 팩토리를 전달하세요.</p>
<p><code>AddSimpleConsole</code>은 별도 패키지에 있습니다.</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Extensions.Logging.Console</code></pre>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Logging;
using Quartz.Diagnostics;

ILoggerFactory loggerFactory = LoggerFactory.Create(logging =&gt; logging
    .SetMinimumLevel(LogLevel.Debug)
    .AddSimpleConsole(options =&gt;
    {
        options.SingleLine = true;
        options.TimestampFormat = "HH:mm:ss ";
    }));

LogProvider.SetLogProvider(loggerFactory);</code></pre>
<h2 id="trying-out-the-application-and-adding-jobs">애플리케이션 실행과 작업 추가</h2>
<p>이제 애플리케이션을 시작하면 다음 로그가 표시됩니다.</p>
<pre data-lang="log"><code>12:51:10 info: Quartz.Core.QuartzScheduler[0] Quartz Scheduler created
12:51:10 info: Quartz.Impl.RAMJobStore[0] RAMJobStore initialized.
12:51:10 info: Quartz.Impl.DefaultSchedulerFactory[0] Quartz Scheduler 4.0.0.0 - 'MyScheduler' with instanceId 'NON_CLUSTERED' initialized
12:51:10 info: Quartz.Impl.DefaultSchedulerFactory[0] Using thread pool 'Quartz.Impl.DefaultThreadPool', size: 10
12:51:10 info: Quartz.Impl.DefaultSchedulerFactory[0] Using job store 'Quartz.Impl.RAMJobStore', supports persistence: False, clustered: False
12:51:10 info: Quartz.Core.QuartzScheduler[0] Scheduler MyScheduler_$_NON_CLUSTERED started.</code></pre>
<p>앞에서 만든 <code>HelloJob</code>을 사용합니다. <code>Start()</code> 바로 뒤, <code>Task.Delay</code> 앞에 다음 코드를 추가하세요. <a href="#/quartz-4.x/quick-start#in-an-application-with-a-host">↗ 호스트를 사용하는 애플리케이션</a></p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("job1", "group1")
    .Build();

// Trigger the job to run now, and then repeat every 10 seconds forever
// (pass a repeat count as the second argument to stop after a while)
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartNow()
    .WithSimpleSchedule(TimeSpan.FromSeconds(10))
    .Build();

// Tell Quartz to schedule the job using our trigger
await scheduler.ScheduleJob(job, trigger);

// several triggers for one job go together, in one call
// await scheduler.ScheduleJob(job, [trigger1, trigger2], ScheduleJobOptions.Replacing);</code></pre>
<p>완성한 콘솔 애플리케이션입니다.</p>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Logging;

using Quartz;
using Quartz.Diagnostics;

ILoggerFactory loggerFactory = LoggerFactory.Create(logging =&gt; logging
    .SetMinimumLevel(LogLevel.Debug)
    .AddSimpleConsole(options =&gt;
    {
        options.SingleLine = true;
        options.TimestampFormat = "HH:mm:ss ";
    }));

LogProvider.SetLogProvider(loggerFactory);

// Build a scheduler with the default configuration
IScheduler scheduler = await QuartzSchedulerBuilder.Create().BuildScheduler();

await scheduler.Start();

IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("job1", "group1")
    .Build();

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(10))
        .RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);

// let it run for a while
await Task.Delay(TimeSpan.FromSeconds(60));

await scheduler.Shutdown();

public sealed class HelloJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync("Greetings from HelloJob!");
    }
}</code></pre>
<h2 id="creating-and-initializing-the-database">데이터베이스 생성과 초기화</h2>
<p>SQL 영구 저장과 이에 의존하는 클러스터링 등의 기능은 Quartz용 데이터베이스가 필요합니다. 테이블과 인덱스는 스케줄러에 생성을 맡기거나 직접 만들 수 있습니다.</p>
<p>저장소에서 자동으로 만들려면 <code>ProvisionSchema()</code>를 사용합니다. 스케줄러 시작 전에 지정한 데이터베이스에 맞는 DDL을 실행해 누락된 객체를 만듭니다.</p>
<pre data-lang="csharp"><code>q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer("my connection string");
    store.ProvisionSchema();
});</code></pre>
<ul>
<li>이 기능은 새 객체만 생성하고 기존 객체를 삭제하거나 변경하지 않습니다. 테이블이 이미 있거나 두 번째 노드가 동시에 시작하는 경우에도 사용할 수 있습니다.</li>
<li>이 기능으로 스키마를 업그레이드할 수는 없습니다. 이전 Quartz 버전에서 만든 스키마에는 마이그레이션 스크립트를 적용하세요.</li>
<li>운영 데이터베이스에서는 일반적으로 테이블 생성 권한을 주지 않기 때문에 기본값은 비활성화입니다. 활성화했지만 권한이 없으면 시작에 실패하고 실행할 스크립트 이름이 표시됩니다.</li>
</ul>
<p>운영 환경에서는 보통 스크립트를 직접 실행합니다. <code>Quartz.NET</code> 저장소에 데이터베이스별 DDL 파일이 있습니다. 각 스크립트는 기본적으로 기존 Quartz 스키마를 삭제한 뒤 다시 생성하므로 주의하세요. 이 동작을 끄는 방법은 파일 머리말에 있습니다. 이전 버전에서 업그레이드하려면 <a href="#/database/schema-changes">데이터베이스 스키마 변경 이력</a>을 참고하세요. <a href="#/quartz-4.x/db/">데이터베이스 스키마</a>에서는 테이블을, <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">스키마 생성</a>에서는 관련 설정과 지원 데이터베이스를 설명합니다. <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">↗ the Quartz.NET repository</a></p>
<h2 id="something-to-run">실행해 볼 예제</h2>
<p>저장소에는 13개의 작은 프로그램으로 구성된 콘솔 예제 모음이 있습니다. 각 프로그램은 작업을 예약하고 스케줄러를 시작한 뒤 트리거가 작동할 때까지 기다립니다.</p>
<pre data-lang="shell"><code>git clone https://github.com/quartznet/quartznet.git
cd quartznet
dotnet run --project src/Quartz.Examples</code></pre>
<p>메뉴에서 선택하거나 번호를 지정하세요. 예를 들어 <code>-- 5</code>는 실행 시점을 놓친 경우를 다룹니다. 각 예제의 내용은 예제 모음의 README에 정리되어 있습니다. <a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Examples/README.md">↗ The tour's readme</a></p>
<p>튜토리얼로 이어서 학습하세요. <a href="#/quartz-4.x/tutorial/">↗ Quartz.NET 튜토리얼</a></p>
`,
  en: `<h2 id="install">Install</h2>
<pre data-lang="shell"><code>dotnet add package Quartz</code></pre>
<p>That is all a scheduler needs. Dependency injection, hosting, the scheduler
<a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">health check</a> and System.Text.Json serialization
are in the core package. (3.x shipped them as <code>Quartz.Extensions.DependencyInjection</code>,
<code>Quartz.Extensions.Hosting</code>, <code>Quartz.AspNetCore</code> and <code>Quartz.Serialization.Json</code>.)</p>
<p>Optional packages:</p>
<table>
<thead>
<tr>
<th>Package</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/quartz-4.x/packages/json-serialization">Quartz.Serialization.Newtonsoft</a></td>
<td>persisting with Newtonsoft.Json instead of System.Text.Json</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/quartz-jobs">Quartz.Jobs</a></td>
<td>ready-made jobs — file scanning, sending mail, running a process</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/quartz-plugins">Quartz.Plugins</a></td>
<td>history logging, JSON (and XML) schedule files, the interrupt monitor</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/timezoneconverter-integration">Quartz.Plugins.TimeZoneConverter</a></td>
<td>Windows and IANA time zone ids resolving on either operating system</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/aspnet-core-integration">Quartz.AspNetCore</a></td>
<td>the HTTP API</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/dashboard">Quartz.Dashboard</a></td>
<td>the web dashboard</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/dashboard-agent">Quartz.Dashboard.Agent</a></td>
<td>putting a scheduler on a dashboard elsewhere, over one outbound connection</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/http-client">Quartz.HttpClient</a></td>
<td>driving a remote scheduler over that API</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/mcp">Quartz.Mcp</a></td>
<td>an MCP endpoint an AI agent reads and operates schedulers through, under the operator roles</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/aspire">Quartz.Aspire</a></td>
<td>a persistent store, its telemetry and its health check from an Aspire connection name</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/packages/redis">Quartz.Extensions.Redis</a></td>
<td>Redis distributed locks for a cluster</td>
</tr>
</tbody></table>
<h2 id="the-shortest-thing-that-works">The shortest thing that works</h2>
<p>Two calls register a scheduler and start it with the host. A third schedules one firing of a job with a
payload; the compiler checks both the job type and the payload type.</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

IHost host = builder.Build();
await host.StartAsync();

// Anything the container builds can do this — an endpoint, a consumer, a hosted service of
// your own. The job type and its payload type are both checked by the compiler.
IScheduler scheduler = host.Services.GetRequiredService&lt;IScheduler&gt;();
await scheduler.ScheduleJob&lt;SendWelcomeEmail, string&gt;("ada@example.com", TimeSpan.FromMinutes(5));

await host.WaitForShutdownAsync();</code></pre>
<p><code>IJob&lt;TInput&gt;</code> is the typed form of <code>IJob</code>: the payload arrives as a parameter instead of through a
<code>JobDataMap</code>.</p>
<pre data-lang="csharp"><code>public sealed class SendWelcomeEmail : IJob&lt;string&gt;
{
    public async ValueTask Execute(IJobExecutionContext context, string emailAddress, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync($"Welcome, {emailAddress}");
    }
}</code></pre>
<p><code>AddQuartz()</code> with no arguments uses the defaults: the in-memory store, a thread pool of ten, and
System.Text.Json for anything serialized. Each call stores one durable job per job type and one trigger.
The returned <code>ScheduledOneOffJob</code> carries the <code>TriggerKey</code> to cancel or replace the firing by.
<a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> covers the rest, including naming and grouping firings so a whole
conversation can be cancelled at once.</p>
<p>A recurring job can be declared on its class. The compiler reads the schedule, so an expression that does
not parse is a build error, not a start-up exception:</p>
<pre data-lang="csharp"><code>[QuartzJob(Name = "cleanup", Group = "maintenance", Description = "removes rows nobody reads")]
[CronTrigger("0 0 0/6 * * ?")]
[CronTrigger("0 0 12 ? * MON-FRI", Name = "cleanup-weekday-noon", TimeZone = "Europe/Helsinki")]
public sealed class CleanupJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<p>One call registers every job the assembly declares:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // Every job in this assembly that carries [QuartzJob], with the schedules it declares.
    q.AddDeclaredJobs();

    // Anything an attribute cannot say is still written here, beside it.
    q.AddTrigger&lt;CleanupJob&gt;(trigger =&gt; trigger
        .WithIdentity("cleanup-on-start")
        .ForJob("cleanup", "maintenance")
        .StartNow());
});

services.AddQuartzHostedService();</code></pre>
<p>See <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">Declaring Jobs with Attributes</a>.</p>
<h2 id="configuration">Configuration</h2>
<p>Options are strongly typed, and an option has the same name in code and in configuration files.</p>
<h3 id="in-an-application-with-a-host">In an application with a host</h3>
<p><code>Host.CreateApplicationBuilder</code> and <code>WebApplication.CreateBuilder</code> come from
<code>Microsoft.Extensions.Hosting</code>. The <code>worker</code> and <code>web</code> templates reference it; a plain <code>console</code> project
needs it added:</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Extensions.Hosting</code></pre>
<p>The job the registration below schedules:</p>
<pre data-lang="csharp"><code>public sealed class HelloJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync("Greetings from HelloJob!");
    }
}</code></pre>
<p>A whole <code>Program.cs</code> — a worker service, a persistent store, and one job that runs every ten seconds:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt; options.InstanceName = "MyScheduler");

    // default max concurrency is 10
    q.UseDefaultThreadPool(maxConcurrency: 5);

    q.UsePersistentStore(store =&gt;
    {
        // there are other databases supported too
        store.UseSqlServer("my connection string");
        store.UseClustering();

        store.ConfigureStore(options =&gt;
        {
            // store job data as strings, which avoids surprises when a serialized
            // type changes shape later
            options.StoreJobDataAsStrings = true;
        });
    });

    // run HelloJob now, and then every ten seconds
    q.ScheduleJob&lt;HelloJob&gt;(trigger =&gt; trigger
        .WithIdentity("helloTrigger")
        .StartNow()
        .WithSimpleSchedule(x =&gt; x
            .WithInterval(TimeSpan.FromSeconds(10))
            .RepeatForever()));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

IHost host = builder.Build();

// blocks until the host stops, and then until the last running job completes
await host.RunAsync();</code></pre>
<ul>
<li>A job registered this way is built from the container for every fire, so its constructor can take a
logger, a <code>DbContext</code> or a typed <code>HttpClient</code>.</li>
<li><code>WebApplication.CreateBuilder(args)</code> works the same way: <code>AddQuartz</code> and <code>AddQuartzHostedService</code> are
extensions on <code>IHostApplicationBuilder</code>.</li>
<li>The hosted service starts the scheduler with the application and shuts it down with it.</li>
<li><code>UseClustering()</code> lets several copies of the application share the store. Each copy generates its own
instance id as it starts. To name a node yourself, for example after its pod, set <code>options.InstanceId</code> in
<code>ConfigureScheduler</code>; see <a href="#/quartz-4.x/operations#naming-a-node-in-a-container">Naming a node in a container</a>.</li>
</ul>
<p><strong>Add the ADO.NET driver package yourself.</strong> <code>UseSqlServer</code> needs:</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Data.SqlClient</code></pre>
<p>The package for each database is in <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">Job Stores</a>,
with <a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">what a missing one looks like</a>. No serializer needs
naming: System.Text.Json is the default.</p>
<p>To run the sample without a database, replace <code>UsePersistentStore(…)</code> with <code>UseInMemoryStore()</code> — no
driver package, no connection string. The cheapest persistent store to try next is
<a href="#/quartz-4.x/tutorial/job-stores#the-cheapest-persistent-store-to-try">a SQLite file</a>.</p>
<p><code>ScheduleJob</code>, <code>AddJob</code> and <code>AddTrigger</code> cover the schedule for most applications;
<a href="#/quartz-4.x/tutorial/using-quartz">Lesson 1</a> teaches them. A schedule that has to change without a rebuild can
come from a file, which needs the <code>Quartz.Plugins</code> package:</p>
<pre data-lang="csharp"><code>// reads jobs and triggers from JSON; requires the Quartz.Plugins package
q.UseJsonSchedulingConfiguration(x =&gt;
{
    x.Files.Add("~/quartz_jobs.json");
    x.FailOnSchedulingError = true;
});</code></pre>
<p><code>quartz_jobs.json</code>, scheduling one job every ten seconds:</p>
<pre data-lang="json"><code>{
  "Schedule": {
    "Jobs": [
      {
        "Name": "helloJob",
        "JobType": "MyApp.HelloJob, MyApp",
        "Durable": true
      }
    ],
    "Triggers": [
      {
        "Name": "helloTrigger",
        "JobName": "helloJob",
        "Simple": {
          "RepeatCount": -1,
          "Interval": "00:00:10"
        }
      }
    ]
  }
}</code></pre>
<p><a href="#/quartz-4.x/configuration/json">JSON Configuration</a> has the whole format: every trigger kind, the pre-processing
commands and the processing directives. <code>UseXmlSchedulingConfiguration</code> still reads XML files, but the
XML schema is <a href="#/quartz-4.x/packages/quartz-plugins#xmlschedulingdataprocessorplugin">frozen</a>, so write new
schedules in JSON.</p>
<h3 id="without-a-host">Without a host</h3>
<p>Console applications and tests build a scheduler directly, with the same configuration API:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(options =&gt; options.InstanceName = "MyScheduler")
        .UseDefaultThreadPool(maxConcurrency: 5)
        .UseInMemoryStore())
    .BuildScheduler();

await scheduler.Start();</code></pre>
<h3 id="from-configuration-files">From configuration files</h3>
<p>Settings can come from <code>appsettings.json</code>, or anywhere else <code>IConfiguration</code> reads, under the same names:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": { "InstanceName": "MyScheduler" },
    "ThreadPool": { "MaxConcurrency": 3 }
  }
}</code></pre>
<p><code>builder.AddQuartz(...)</code> reads that section by itself. On a bare <code>IServiceCollection</code>, pass it:</p>
<pre data-lang="csharp"><code>services.AddQuartz(configuration.GetSection("Quartz"));</code></pre>
<p>This configuration gives a scheduler that:</p>
<ul>
<li>is named "MyScheduler" (<code>Scheduler:InstanceName</code>);</li>
<li>runs at most 3 jobs at once (<code>ThreadPool:MaxConcurrency</code>; the default is 10);</li>
<li>keeps jobs, triggers and their state in memory, because no job store is configured.</li>
</ul>
<p>Flat <code>quartz.*</code> keys from earlier versions are still accepted and mean the same thing — see the
<a href="#/quartz-4.x/configuration/reference">Quartz Configuration Reference</a>.</p>
<p>Get Quartz working with the in-memory store before adding a database.</p>
<blockquote>
<p><strong>TIP</strong> 
Every one of these settings is optional; the defaults work.</p>
</blockquote>
<h2 id="a-first-console-application">A first console application</h2>
<p>This program builds a scheduler with the default configuration, starts it, and shuts it down:</p>
<p><strong>Program.cs</strong></p>
<pre data-lang="csharp"><code>using Quartz;

// Build a scheduler with the default configuration
IScheduler scheduler = await QuartzSchedulerBuilder.Create().BuildScheduler();

// and start it off
await scheduler.Start();

// some sleep to show what's happening
await Task.Delay(TimeSpan.FromSeconds(10));

// and last shut down the scheduler when you are ready to close your program
await scheduler.Shutdown();</code></pre>
<p>A running scheduler does not keep the process alive. The program ends when no code is left after
<code>scheduler.Shutdown()</code>; block explicitly, or use the host, to keep it running.</p>
<p>Run it now and nothing happens: ten seconds pass and the program ends. Add logging next.</p>
<h2 id="adding-logging">Adding logging</h2>
<p>Quartz logs through <code>Microsoft.Extensions.Logging</code>. Under a host it uses the application's logging with
no setup. A console application without a container hands <code>LogProvider</code> a logger factory, before
building the scheduler, since that is when the loggers are created.</p>
<p><code>AddSimpleConsole</code> is in its own package:</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Extensions.Logging.Console</code></pre>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Logging;
using Quartz.Diagnostics;

ILoggerFactory loggerFactory = LoggerFactory.Create(logging =&gt; logging
    .SetMinimumLevel(LogLevel.Debug)
    .AddSimpleConsole(options =&gt;
    {
        options.SingleLine = true;
        options.TimestampFormat = "HH:mm:ss ";
    }));

LogProvider.SetLogProvider(loggerFactory);</code></pre>
<h2 id="trying-out-the-application-and-adding-jobs">Trying out the application and adding jobs</h2>
<p>Starting the application now logs:</p>
<pre data-lang="log"><code>12:51:10 info: Quartz.Core.QuartzScheduler[0] Quartz Scheduler created
12:51:10 info: Quartz.Impl.RAMJobStore[0] RAMJobStore initialized.
12:51:10 info: Quartz.Impl.DefaultSchedulerFactory[0] Quartz Scheduler 4.0.0.0 - 'MyScheduler' with instanceId 'NON_CLUSTERED' initialized
12:51:10 info: Quartz.Impl.DefaultSchedulerFactory[0] Using thread pool 'Quartz.Impl.DefaultThreadPool', size: 10
12:51:10 info: Quartz.Impl.DefaultSchedulerFactory[0] Using job store 'Quartz.Impl.RAMJobStore', supports persistence: False, clustered: False
12:51:10 info: Quartz.Core.QuartzScheduler[0] Scheduler MyScheduler_$_NON_CLUSTERED started.</code></pre>
<p>Using the <code>HelloJob</code> from <a href="#/quartz-4.x/quick-start#in-an-application-with-a-host">above</a>, add this just after <code>Start()</code>, before
the <code>Task.Delay</code>:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("job1", "group1")
    .Build();

// Trigger the job to run now, and then repeat every 10 seconds forever
// (pass a repeat count as the second argument to stop after a while)
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartNow()
    .WithSimpleSchedule(TimeSpan.FromSeconds(10))
    .Build();

// Tell Quartz to schedule the job using our trigger
await scheduler.ScheduleJob(job, trigger);

// several triggers for one job go together, in one call
// await scheduler.ScheduleJob(job, [trigger1, trigger2], ScheduleJobOptions.Replacing);</code></pre>
<p>The complete console application:</p>
<pre data-lang="csharp"><code>using Microsoft.Extensions.Logging;

using Quartz;
using Quartz.Diagnostics;

ILoggerFactory loggerFactory = LoggerFactory.Create(logging =&gt; logging
    .SetMinimumLevel(LogLevel.Debug)
    .AddSimpleConsole(options =&gt;
    {
        options.SingleLine = true;
        options.TimestampFormat = "HH:mm:ss ";
    }));

LogProvider.SetLogProvider(loggerFactory);

// Build a scheduler with the default configuration
IScheduler scheduler = await QuartzSchedulerBuilder.Create().BuildScheduler();

await scheduler.Start();

IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("job1", "group1")
    .Build();

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(10))
        .RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);

// let it run for a while
await Task.Delay(TimeSpan.FromSeconds(60));

await scheduler.Shutdown();

public sealed class HelloJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync("Greetings from HelloJob!");
    }
}</code></pre>
<h2 id="creating-and-initializing-the-database">Creating and initializing the database</h2>
<p>SQL persistence, and features that depend on it such as clustering, need a database for Quartz. The
scheduler can create the tables and indexes, or you can.</p>
<p><strong>Let the store create them.</strong> <code>ProvisionSchema()</code> runs the DDL for the configured database and creates
whatever is missing before the scheduler starts:</p>
<pre data-lang="csharp"><code>q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer("my connection string");
    store.ProvisionSchema();
});</code></pre>
<ul>
<li>It only creates; it never drops or alters. It is safe against a database that already has the
tables, and with a second node starting at the same time.</li>
<li>It is not an upgrade. A schema from an earlier Quartz version is moved forward by the migration
scripts.</li>
<li>It is off by default, because creating tables needs a permission production databases usually do not
grant. Without that permission, startup fails and names the script to run.</li>
</ul>
<p><strong>Run the script yourself</strong> — what production usually wants. The DDL is in
<a href="https://github.com/quartznet/quartznet/tree/main/database/tables">the Quartz.NET repository</a>, one file
per database. Each script drops an existing Quartz schema before recreating it; its header says how to
turn that off. To upgrade a schema from an earlier version, see
<a href="#/database/schema-changes">Database Schema Changes</a>. <a href="#/quartz-4.x/db/">Database Schema</a> describes the tables,
and <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">Creating the schema</a> covers the setting and which
databases support it.</p>
<h2 id="something-to-run">Something to run</h2>
<p>The repository has a console tour: thirteen small programs, each of which schedules something, starts a
scheduler and waits while it fires.</p>
<pre data-lang="shell"><code>git clone https://github.com/quartznet/quartznet.git
cd quartznet
dotnet run --project src/Quartz.Examples</code></pre>
<p>Pick one from the menu, or name it — <code>-- 5</code> runs the misfire example.
<a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Examples/README.md">The tour's readme</a> lists
what each one shows.</p>
<p>Continue with <a href="#/quartz-4.x/tutorial/">the tutorial</a>.</p>
`
})
