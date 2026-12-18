// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/microsoft-di-integration", {
  ko: `<p>Microsoft의 신뢰성 사출 컨테이너는 스케줄러를 구축합니다. <code>AddQuartz</code>은 객체 그래프를 등록합니다. 작업 저장소, 스레드 풀, 리스너, 플러그인 및 작업은 컨테이너에서 해결됩니다. 어떤 유형 이름에서 반사적으로 구축되지 않습니다. <a href="https://learn.microsoft.com/dotnet/core/extensions/dependency-injection">↗ Microsoft's dependency injection container</a></p>
<p>이것은 핵심 <a href="https://www.nuget.org/packages/Quartz">Quartz</a> 포장에서 입니다; 3.x는 분리되는 <code>Quartz.Extensions.DependencyInjection</code> 포장에서 그것을 가지고 있었습니다.</p>
<blockquote>
<p><strong>TIP</strong> <a href="#/quartz-4.x/packages/hosted-services-integration">호스팅 서비스</a>는 시작 및 스케줄러를 애플리케이션으로 중지합니다.</p>
<p>몇 가지 독립적 인 스케줄러가 하나 애플리케이션에 필요하십니까? 여러 스케줄러를 참조하십시오. <a href="#/quartz-4.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></p>
</blockquote>
<h2 id="registering-a-scheduler">스케줄러 등록</h2>
<p>Quartz 설치:</p>
<pre data-lang="shell"><code>dotnet add package Quartz</code></pre>
<p><code>Host.CreateApplicationBuilder</code>와 <code>WebApplication.CreateBuilder</code>를 사용하는 호스트 구성에는 <code>Microsoft.Extensions.Hosting</code>이 필요합니다. <code>worker</code> 및 <code>web</code> 템플릿은 이를 참조하지만 일반 <code>console</code> 프로젝트에는 직접 추가해야 합니다.</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Extensions.Hosting</code></pre>
<p>이 페이지에 걸쳐 사용 된 <code>ExampleJob</code>은 정규 수업입니다.</p>
<pre data-lang="csharp"><code>public sealed class ExampleJob : IJob
{
    private readonly ILogger&lt;ExampleJob&gt; logger;

    public ExampleJob(ILogger&lt;ExampleJob&gt; logger)
    {
        this.logger = logger;
    }

    // Job data is applied onto properties of matching name and type before Execute runs,
    // so each one needs a setter. Nothing here reads the job data map.
    public string InjectedString { get; set; } = "";

    public bool InjectedBool { get; set; }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        logger.LogInformation(
            "ExampleJob fired: InjectedString={InjectedString} InjectedBool={InjectedBool}",
            InjectedString,
            InjectedBool);

        return default;
    }
}</code></pre>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;ExampleJob&gt;(trigger =&gt; trigger
        .WithIdentity("example")
        // every ten seconds, so a first run reports itself quickly;
        // "0 0/5 * * * ?" is every five minutes
        .WithCronSchedule("0/10 * * * * ?"));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>파일은 <code>using Microsoft.Extensions.Hosting;</code> 및 <code>using Quartz;</code>를 필요로 합니다. 10초의 일정은 첫 번째 등록 작업이 있는지 신속하게 보여줍니다.</p>
<p><code>AddQuartz</code>과 <code>AddQuartzHostedService</code>는 <code>IHostApplicationBuilder</code>에 있으며 <code>WebApplication.CreateBuilder(args)</code>도 함께 작동합니다. 둘 다 <code>IServiceCollection</code>도 (<code>builder.Services.AddQuartz(q =&gt; …)</code>)에 있으며 컬렉션 만 가지고있는 코드에 사용됩니다.</p>
<h2 id="configuration-from-appsettings-json">appsettings.json에서 구성</h2>
<p>모든 구성 코드에서 바인딩 Quartz 구성 섹션, 옵션의 자신의 이름 아래:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": {
      "InstanceName": "Sample Scheduler",
      "MaxBatchSize": 5
    },
    "ThreadPool": {
      "MaxConcurrency": 20
    }
  }
}</code></pre>
<p><code>IHostApplicationBuilder</code> 을 통해 등록 Quartz 섹션을 자동으로 바인딩합니다. <code>IServiceCollection</code>에서 섹션을 통과하십시오.</p>
<pre data-lang="csharp"><code>services.AddQuartz(configuration.GetSection("Quartz"), q =&gt;
{
    // code configuration on top of what the file says; code wins
    q.ConfigureScheduler(options =&gt; options.InstanceId = "Scheduler-Core");
});</code></pre>
<p>섹션 이름, 옵션 및 일정 구성 형식은 구성 참조 및 <a href="#/quartz-4.x/configuration/json">JSON 구성</a>에 있습니다. 3.x 플랫 키 (<code>quartz.scheduler.instanceName</code> 스타일)은 여전히 작동 및 동일한 옵션으로지도; 새로운 애플리케이션에 사용하지 마십시오. <a href="#/quartz-4.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<h2 id="how-jobs-are-constructed">작업이 어떻게 구성되는지</h2>
<p>작업은 컨테이너에서 해결됩니다.</p>
<ul>
<li><code>AddJob&lt;T&gt;()</code>, <code>AddJob(type, …)</code> 및 <code>ScheduleJob&lt;T&gt;()</code>는 범위 서비스로 작업 유형을 등록합니다.</li>
<li>자신의 등록의 작업 공장과 일정은 <code>UseJobFactory</code>이 이전 또는 그 후에도 그 작업 유형의 none을 기록합니다. 공장은 그들을 건설합니다. <code>MicrosoftDependencyInjectionJobFactory</code>에서 파생 된 공장 컨테이너에서 해결, 그래서 그 스케줄러는 여전히 그들을 등록.</li>
<li>작업 공장은 실행 당 범위를 열고 작업이 시작되고 작업이 반환될 때 범위를 분해하고 작업이 데이터베이스 컨텍스트와 같은 범위의 의존성을 취할 수 있습니다.</li>
<li>등록이 없는 작업 유형은 <code>ActivatorUtilities</code>로 제작되어 XML 또는 JSON 파일 작업이 가능합니다.</li>
<li>등록 및 하나의 공공 건설자를 가진 작업 유형, 매개 변수를 복용하지 않고, 컨테이너에서 아무것도 필요로 : <code>ConfigureJobScope</code>이 설정되지 않는 범위없이 구축되고, 반환 할 때 처분됩니다.</li>
<li>작업은 하나의 공공 건설자만 있어야 합니다.</li>
</ul>
<p>등록은 <code>TryAdd</code>이므로 등록이 승리합니다.</p>
<pre data-lang="csharp"><code>// your lifetime, your factory, your implementation type - kept
services.AddSingleton&lt;SendReportsJob&gt;(_ =&gt; SendReportsJob.ForTenant("acme"));

services.AddQuartz(q =&gt;
{
    q.AddJob&lt;SendReportsJob&gt;(j =&gt; j.WithIdentity("send-reports"));
});</code></pre>
<blockquote class="warn">
<p>단일 톤 작업은 모든 실행를 하나의 인스턴스에서 제공합니다. 스레드 안전이어야하며 범위의 의존성을 취할 수 없습니다. <code>AddJob</code> 등록자가되는 예비 범위.</p>
</blockquote>
<blockquote class="warn">
<p>등록 된 작업을 경고하면 constructor <code>IScheduler</code>, <code>ISchedulerFactory</code>, <code>IJobStore</code>, <code>IThreadPool</code> 및 <code>IOptions&lt;QuartzSchedulerOptions&gt;</code>가 한 스케줄러에 속하지만 컨테이너는 일정를 알 수없이 언키드를 해결합니다. 시작은 같은 생성자를 거부, 작업과 매개 변수를 명명. Instead:</p>
<ul>
<li>실행를 위한 <code>IJobExecutionContext.Scheduler</code>를 사용하십시오 실행을;</li>
<li><code>IJobExecutionContextAccessor</code>에서 읽는 것은 컨텍스트가 전달되지 않는 곳에;</li>
<li><code>AddJobType&lt;T&gt;(provider =&gt; …)</code>과 스케줄러 부분으로 구성해야 하는 작업을 등록하고, 키로 부분이 해결되지 않습니다.</li>
</ul>
<p>스케줄러의 부품이 내장되어 있습니다. <a href="#/quartz-4.x/multi-tenancy#which-scheduler-s-parts-a-job-is-built-from">↗ 어떤 스케줄러의 작업이 내장되어 있습니다</a></p>
</blockquote>
<p>공장 교체없이 공장의 범위를 추가하기 위해 (씨에 주위 임계인, 말), <code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt; …)</code>을 사용합니다.</p>
<h3 id="failing-fast-when-job-dependencies-cannot-be-resolved">작업의 의존이 해결 될 수 있을 때 빠른 문제</h3>
<p>작업 유형은 등록되어 있으므로 <code>ValidateOnBuild</code> (개발 환경에서 기본적으로)는 생성자를 확인합니다. 컨테이너가 내장될 때 unregistered Dependency를 가진 일은 실패합니다, 일과 신뢰성을 naming:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.AddJob&lt;SendReportsJob&gt;(j =&gt; j.WithIdentity("send-reports")));

// throws: Unable to resolve service for type 'IReportStore' while attempting to activate 'SendReportsJob'</code></pre>
<p>4.0 이전의 작업 유형이 등록되지 않았으므로 실패가 실행 시간에 왔습니다. 트리거는 실행을 앓고, 작업은 결코 ran이고, <code>IScheduler.ResetTriggerFromErrorState</code>가 호출 될 때까지 <code>TriggerState.Error</code>로 이동 한 모든 트리거.</p>
<p>XML 또는 JSON 일정에 의해 구분되지 않은 작업은 여전히 그 방법을 실패 할 수 있습니다. 실행 시간에 반응하려면, 예를 들어 어떤 일정을 계획하지 못하면 <code>ISchedulerListener.SchedulerError</code>을 처리합니다. <code>SchedulerErrorContext</code>는 트리거, 일 및 실행 인스턴스를 이름을 붙이고 <code>JobInstantiationException</code>를 동일한 세 가지로 운반합니다.</p>
<pre data-lang="csharp"><code>public sealed class InstantiationFailureListener(ILogger&lt;InstantiationFailureListener&gt; logger) : ISchedulerListener
{
    public ValueTask SchedulerError(IScheduler scheduler, SchedulerErrorContext errorContext, CancellationToken cancellationToken = default)
    {
        if (errorContext.Exception is JobInstantiationException failure)
        {
            logger.LogError(failure, "Job {Job} could not be built for trigger {Trigger}, fire {FireInstanceId}, on scheduler {SchedulerName}",
                errorContext.JobKey, errorContext.TriggerKey, errorContext.FireInstanceId, scheduler.SchedulerName);
        }

        return default;
    }
}</code></pre>
<p><code>ISchedulerListener.TriggersInError</code>은 너무 상승 : 그 작업의 모든 트리거는 이제 오류 상태에 있습니다.</p>
<p>건설에 참여하기 위해 ( 실패 또는 상황에 추가), <code>MicrosoftDependencyInjectionJobFactory</code> 및 override <code>CreateJobInstance</code>에서 파생. <code>TriggerFiredBundle</code>는 트리거, 작업 세부 사항 및 <code>bundle.Trigger.FireInstanceId</code>를 운반합니다.</p>
<h2 id="persistent-job-stores">Persistent 작업 저장소</h2>
<p>모든 시작에 등록이 데이터베이스와 비교되고 저장된 일정은 일치하도록 업데이트됩니다. 저장 된 트리거는 일시 중지를 유지하고, 그 일정이 변경되지 않는 한 실행 상태 : 시작을 유지하는 것을 참조하십시오. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></p>
<blockquote class="warn">
<p>지속적인 작업 저장소를 사용하여, 항상 작업을 제공하고 명시된 이름을 트리거합니다. 한 번에, 각 시작에 새로운 생성 된 이름을 얻을, 존재 체크는 아무것도 찾을, 그리고 일정은 중복을 축적. 이름은 충분합니다. 그룹은 매번 동일한 값으로 기본값입니다. 스케줄러는 경고 <a href="#/quartz-4.x/log-events">4030</a>을 경고하지 않습니다.</p>
</blockquote>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseSystemTextJsonSerializer();

        store.ConfigureStore(options =&gt;
        {
            options.TablePrefix = "QRTZ_";        // the default
            options.StoreJobDataAsStrings = true; // preferred, but not the default
            options.SchemaProvisioning = SchemaProvisioning.Validate; // the default
        });

        store.UseClustering(cluster =&gt;
        {
            cluster.CheckinInterval = TimeSpan.FromSeconds(10);
            cluster.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
        });
    });
});</code></pre>
<p>저장 설정 <code>store.ConfigureStore(...)</code>을 통해 이동, 이는 <code>AdoJobStoreOptions</code> 구성; 데이터베이스와 클러스터링 통화는 빌더에 있습니다. 중복 스케줄링 데이터는 자체 설정이 있습니다:</p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt;
{
    // Pass over a declared job or trigger whose key is already stored, rather than replacing it.
    // OverwriteExistingData defaults to true, and this turns that default off; writing both down
    // is asking for opposite things and is refused at startup.
    options.Scheduling.IgnoreDuplicates = true; // default: false
});</code></pre>
<h2 id="a-worked-configuration">작업 구성</h2>
<p>1 등록, 부품.</p>
<p>작업 및 트리거. <code>ScheduleJob&lt;T&gt;</code>는 한 트리거를 가진 일을 등록합니다. <code>AddJob</code> 플러스 <code>AddTrigger</code>는 몇몇 트리거에 의해 공유한 일을, 그것의 자신의 자료로 각각 기록합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;ExampleJob&gt;(trigger =&gt; trigger
        .WithIdentity("Combined Configuration Trigger")
        .StartAt(DateTimeOffset.UtcNow.AddSeconds(7))
        .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
        .WithDescription("my awesome trigger configured for a job with single call"));

    JobKey jobKey = new("awesome job", "awesome group");

    q.AddJob&lt;ExampleJob&gt;(j =&gt; j
        .WithIdentity(jobKey)
        .WithDescription("my awesome job")
        // job data can name the job property it is meant for instead of spelling its key,
        // which makes a mistyped key or a wrong-typed value a compile error
        .UsingJobData(x =&gt; x.InjectedString, "Hello")
        .UsingJobData(x =&gt; x.InjectedBool, true));

    q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
        .WithIdentity("Simple Trigger")
        .ForJob(jobKey)
        .StartNow()
        .WithSimpleSchedule(TimeSpan.FromSeconds(10)));

    q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
        .WithIdentity("Cron Trigger")
        .ForJob(jobKey)
        .StartAt(DateTimeOffset.UtcNow.AddSeconds(3))
        .WithCronSchedule("0/3 * * * * ?"));

    // use H (hash) to spread trigger fire times based on trigger identity
    q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
        .WithIdentity("Spread Cron Trigger")
        .ForJob(jobKey)
        .WithCronSchedule("H * * * * ?")
        .WithDescription("fires once per minute at a hash-derived second"));
});</code></pre>
<p>각 실행 전에 <code>MicrosoftDependencyInjectionJobFactory</code> (<code>PropertySettingJobFactory</code>)는 동일한 이름의 작업 속성에 합병 작업 데이터 맵의 각 항목 복사. <code>ExampleJob</code>는 <code>context.MergedJobDataMap</code>를 읽지 않고 <code>InjectedString</code> 세트를 참조하십시오. <code>UsingJobData(x =&gt; x.InjectedString, "Hello")</code>는 그 항목에 쓰입니다.</p>
<ul>
<li>속성은 세터가 필요하며, 그 유형은 값을 일치해야 합니다.</li>
<li>속성에 일치하지 않는 항목은 기본적으로 무시됩니다; <a href="#/quartz-4.x/tutorial/job-data-map#property-injection-the-other-read-side">PropertyMismatchBehavior</a>는 경고 또는 실패를 만듭니다.</li>
<li>지도를 직접 읽는 것은, 재산 없이 가치를 위해, 작동합니다.</li>
</ul>
<p>일정에서 일당일을 제외한 일정:</p>
<pre data-lang="csharp"><code>const string calendarName = "myHolidayCalendar";

q.AddCalendar&lt;HolidayCalendar&gt;(
    name: calendarName,
    options: new AddCalendarOptions { Replace = true, UpdateTriggers = true },
    configure: calendar =&gt; calendar.AddExcludedDay(new DateOnly(2026, 5, 15)));

q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
    .WithIdentity("Daily Trigger")
    .ForJob(jobKey)
    .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
    .WithCalendarName(calendarName));</code></pre>
<p>일반 하중은 <code>new T()</code>로 달력을 구성합니다. 종속력이있는 달력 (데이터베이스, 시계)에서 휴가 목록은 공장을 통과합니다. 스케줄러-경찰 서비스 제공 업체를 받으므로 스케줄러의 캘린더가 스케줄러의 부품을 얻는다.</p>
<pre data-lang="csharp"><code>// A calendar that needs a dependency cannot be built by the generic overloads, which
// construct it with new T(). This one is handed the scheduler's service provider.
q.AddCalendar("businessDays", serviceProvider =&gt;
{
    HolidayCalendar calendar = new() { TimeZone = TimeZoneInfo.Utc };
    foreach (DateOnly day in serviceProvider.GetRequiredService&lt;IHolidayList&gt;().Days)
    {
        calendar.AddExcludedDay(day);
    }

    return calendar;
});</code></pre>
<p>파일에 보관된 일정을 포함하여 <strong>플러그인</strong>과 변경 사항에 대한 시청:</p>
<pre data-lang="csharp"><code>q.UseJsonSchedulingConfiguration(x =&gt;
{
    x.Files.Add("~/quartz_jobs.json");
    x.ScanInterval = TimeSpan.FromSeconds(2);
    x.FailOnSchedulingError = true;
});

// resolve Windows and IANA time zone ids on either operating system
q.UseTimeZoneConverter();</code></pre>
<p>모든 배송 <a href="#/quartz-4.x/packages/quartz-plugins">플러그인</a>은 확장; 플러그인 참조.</p>
<p>타임 아웃, 코어 패키지에 중간웨어 :</p>
<pre data-lang="csharp"><code>// interrupt a job that runs longer than it should; a job saying [JobTimeout("00:00:05")]
// gets five seconds instead
q.AddJobTimeout(TimeSpan.FromMinutes(5));

q.ScheduleJob&lt;SlowJob&gt;(
    trigger =&gt; trigger
        .WithIdentity("slowJobTrigger")
        .StartNow()
        .WithSimpleSchedule(TimeSpan.FromSeconds(5)),
    job =&gt; job.WithIdentity("slowJob"));</code></pre>
<p>작업 실행 Middleware는 트리거에 어떤 타임 아웃이 어떻게되고 시간 초과 발포가 재시동할 수 있는 실패를 다룹니다. <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></p>
<p>컨테이너에 의해 구축 된 인커터 및 스케줄러가 시작되기 전에 장소 :</p>
<pre data-lang="csharp"><code>q.AddSchedulerListener&lt;SampleSchedulerListener&gt;();
q.AddJobListener&lt;SampleJobListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("awesome group"));
q.AddTriggerListener&lt;SampleTriggerListener&gt;();</code></pre>
<p>자체 구성에 따라 등록. 일반 코드에서 일정을 결정하는 경우, 트리거가 내장 될 때 컨테이너에서 트리거의 필요성을 읽으십시오.</p>
<pre data-lang="csharp"><code>services.Configure&lt;SampleOptions&gt;(configuration.GetSection("Sample"));

services.AddQuartz(q =&gt;
{
    if (!string.IsNullOrWhiteSpace(configuration.GetSection("Sample")["CronSchedule"]))
    {
        JobKey customJobKey = new("options-custom-job", "custom");

        q.AddJob&lt;ExampleJob&gt;(j =&gt; j.WithIdentity(customJobKey));

        q.AddTrigger&lt;ExampleJob&gt;((serviceProvider, trigger) =&gt; trigger
            .WithIdentity("options-custom-trigger", "custom")
            .ForJob(customJobKey)
            .WithCronSchedule(serviceProvider.GetRequiredService&lt;IOptions&lt;SampleOptions&gt;&gt;().Value.CronSchedule));
    }
});</code></pre>
<p><strong>서비스에 따라 달라지는 구성.</strong> builder 콜백은 컨테이너가 존재하기 전에 실행됩니다. 이 회원은 스케줄러가 내장될 때 서비스 제공업체를 수신하는 하중을 가지고 있습니다: <code>AddJob</code>, <code>AddTrigger</code>, <code>ScheduleJob</code>, <code>AddCalendar</code>, <code>UseJobStore</code>, <code>AddPlugin</code>, 3 <code>Add*Listener</code> 방법, <code>AddJobMiddleware</code>, <code>UseExecutionLimits</code> 및 <code>AddJobTimeout</code>.</p>
<pre data-lang="csharp"><code>services.AddOptions&lt;SampleOptions&gt;()
    .Bind(configuration.GetSection("Sample"))
    .Validate(options =&gt; options.MaxConcurrent &gt; 0, "Sample:MaxConcurrent must be positive")
    .ValidateOnStart();

services.AddQuartz(q =&gt;
{
    // Read when the scheduler is built, so the options have been bound, post-configured and
    // validated by the time the number is asked for.
    q.UseExecutionLimits((serviceProvider, limits) =&gt; limits.ForGroup(
        "reports",
        serviceProvider.GetRequiredService&lt;IOptions&lt;SampleOptions&gt;&gt;().Value.MaxConcurrent));

    q.AddJobTimeout(serviceProvider =&gt;
        serviceProvider.GetRequiredService&lt;IOptions&lt;SampleOptions&gt;&gt;().Value.JobTimeout);
});</code></pre>
<p>섹션을 직접 읽으십시오 (<code>configuration.GetSection("Sample").Get&lt;SampleOptions&gt;()</code>)는 모든 <code>Configure</code>, <code>PostConfigure</code> 및 그 옵션에 등록 된 유효성을 건너 뛸 것입니다.</p>
<p>다른 설정의 경우, 서비스에 따라 옵션 패턴을 사용합니다. 스케줄러의 옵션은 스케줄러의 이름인 이름을 지정합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz("reporting", q =&gt; q.UsePersistentStore(store =&gt; store.UseSqlServer("...")));

// The scheduler's name is its options name, so a named scheduler is configured under it.
services.AddOptions&lt;AdoJobStoreOptions&gt;("reporting")
    .Configure&lt;ITablePrefixSource&gt;((options, source) =&gt; options.TablePrefix = source.TablePrefix);</code></pre>
`,
  en: `<p><a href="https://learn.microsoft.com/dotnet/core/extensions/dependency-injection">Microsoft's dependency injection container</a>
builds the scheduler. <code>AddQuartz</code> registers the object graph; the job store, thread pool, listeners, plugins and
your jobs are resolved from the container. Nothing is built reflectively from type names.</p>
<p>This is in the core <a href="https://www.nuget.org/packages/Quartz">Quartz</a> package; 3.x had it in the separate
<code>Quartz.Extensions.DependencyInjection</code> package.</p>
<blockquote>
<p><strong>TIP</strong>
<a href="#/quartz-4.x/packages/hosted-services-integration">The hosted service</a> starts and stops the scheduler with the application.</p>
<p>Need several independent schedulers in one application? See <a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a>.</p>
</blockquote>
<h2 id="registering-a-scheduler">Registering a scheduler</h2>
<p>Install Quartz:</p>
<pre data-lang="shell"><code>dotnet add package Quartz</code></pre>
<p><code>Host.CreateApplicationBuilder</code> and <code>WebApplication.CreateBuilder</code> come from <code>Microsoft.Extensions.Hosting</code>. The
<code>worker</code> and <code>web</code> templates reference it; a plain <code>console</code> project needs it added:</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Extensions.Hosting</code></pre>
<p><code>ExampleJob</code>, used throughout this page, is an ordinary class:</p>
<pre data-lang="csharp"><code>public sealed class ExampleJob : IJob
{
    private readonly ILogger&lt;ExampleJob&gt; logger;

    public ExampleJob(ILogger&lt;ExampleJob&gt; logger)
    {
        this.logger = logger;
    }

    // Job data is applied onto properties of matching name and type before Execute runs,
    // so each one needs a setter. Nothing here reads the job data map.
    public string InjectedString { get; set; } = "";

    public bool InjectedBool { get; set; }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        logger.LogInformation(
            "ExampleJob fired: InjectedString={InjectedString} InjectedBool={InjectedBool}",
            InjectedString,
            InjectedBool);

        return default;
    }
}</code></pre>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;ExampleJob&gt;(trigger =&gt; trigger
        .WithIdentity("example")
        // every ten seconds, so a first run reports itself quickly;
        // "0 0/5 * * * ?" is every five minutes
        .WithCronSchedule("0/10 * * * * ?"));
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>The file needs <code>using Microsoft.Extensions.Hosting;</code> and <code>using Quartz;</code>. The ten-second schedule shows quickly
whether a first registration works.</p>
<p><code>AddQuartz</code> and <code>AddQuartzHostedService</code> are on <code>IHostApplicationBuilder</code>, so they also work with
<code>WebApplication.CreateBuilder(args)</code>. Both are on <code>IServiceCollection</code> too (<code>builder.Services.AddQuartz(q =&gt; …)</code>),
for code that has only the collection.</p>
<h2 id="configuration-from-appsettings-json">Configuration from appsettings.json</h2>
<p>Everything configurable in code binds from the <code>Quartz</code> configuration section, under the option's own name:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": {
      "InstanceName": "Sample Scheduler",
      "MaxBatchSize": 5
    },
    "ThreadPool": {
      "MaxConcurrency": 20
    }
  }
}</code></pre>
<p>Registration through <code>IHostApplicationBuilder</code> binds the <code>Quartz</code> section automatically. On <code>IServiceCollection</code>,
pass the section:</p>
<pre data-lang="csharp"><code>services.AddQuartz(configuration.GetSection("Quartz"), q =&gt;
{
    // code configuration on top of what the file says; code wins
    q.ConfigureScheduler(options =&gt; options.InstanceId = "Scheduler-Core");
});</code></pre>
<p>Section names, their options and the schedule-in-configuration format are in
<a href="#/quartz-4.x/configuration/reference">Configuration Reference</a> and <a href="#/quartz-4.x/configuration/json">JSON configuration</a>. The
3.x flat keys (<code>quartz.scheduler.instanceName</code> style) still work and map to the same options; do not use them in
a new application.</p>
<h2 id="how-jobs-are-constructed">How jobs are constructed</h2>
<p>Jobs are resolved from the container.</p>
<ul>
<li><code>AddJob&lt;T&gt;()</code>, <code>AddJob(type, …)</code> and <code>ScheduleJob&lt;T&gt;()</code> register the job type as a <strong>scoped</strong> service.</li>
<li>A scheduler with a job factory of your own registers none of its job types, whether <code>UseJobFactory</code> comes
before or after them: your factory builds them. A factory derived from <code>MicrosoftDependencyInjectionJobFactory</code>
resolves from the container, so its scheduler still registers them.</li>
<li>The job factory opens a scope per fire, resolves the job from it, and disposes the scope when the job
returns, so a job can take scoped dependencies such as a database context.</li>
<li>A job type with no registration is built with <code>ActivatorUtilities</code>, so jobs from XML or JSON files work.</li>
<li>A job type with no registration and one public constructor, taking no parameters, needs nothing from the
container: it is built without a scope, unless <code>ConfigureJobScope</code> is set, and disposed when it returns.</li>
<li>A job should have only one public constructor.</li>
</ul>
<p>The registration is a <code>TryAdd</code>, so your own registration wins:</p>
<pre data-lang="csharp"><code>// your lifetime, your factory, your implementation type - kept
services.AddSingleton&lt;SendReportsJob&gt;(_ =&gt; SendReportsJob.ForTenant("acme"));

services.AddQuartz(q =&gt;
{
    q.AddJob&lt;SendReportsJob&gt;(j =&gt; j.WithIdentity("send-reports"));
});</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A singleton job serves every fire from one instance: it must be thread-safe and cannot take scoped
dependencies. Prefer scoped, which is what <code>AddJob</code> registers.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>  A registered job may not take a scheduler's parts by constructor
<code>IScheduler</code>, <code>ISchedulerFactory</code>, <code>IJobStore</code>, <code>IThreadPool</code> and <code>IOptions&lt;QuartzSchedulerOptions&gt;</code> belong to
one scheduler, but the container resolves them unkeyed, without knowing which scheduler fires the job. Startup
refuses such a constructor, naming the job and the parameter. Instead:</p>
<ul>
<li>use <code>IJobExecutionContext.Scheduler</code> for the scheduler running the fire;</li>
<li>read the firing from <code>IJobExecutionContextAccessor</code> where the context is not passed in;</li>
<li>register a job that must be <em>constructed</em> with a scheduler part with <code>AddJobType&lt;T&gt;(provider =&gt; …)</code>, which
resolves the part by key and is not checked.</li>
</ul>
<p>See <a href="#/quartz-4.x/multi-tenancy#which-scheduler-s-parts-a-job-is-built-from">which scheduler's parts a job is built from</a>.</p>
</blockquote>
<p>To add to the factory's scope without replacing the factory (to seed an ambient tenant, say), use
<code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt; …)</code>.</p>
<h3 id="failing-fast-when-job-dependencies-cannot-be-resolved">Failing fast when job dependencies cannot be resolved</h3>
<p>The job type is registered, so <code>ValidateOnBuild</code> (on by default in the Development environment) checks its
constructor. A job with an unregistered dependency fails when the container is built, naming the job and the
dependency:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.AddJob&lt;SendReportsJob&gt;(j =&gt; j.WithIdentity("send-reports")));

// throws: Unable to resolve service for type 'IReportStore' while attempting to activate 'SendReportsJob'</code></pre>
<p>Before 4.0 the job type was not registered, so the failure came at fire time: the trigger fired, the job never
ran, and every trigger of the job moved to <code>TriggerState.Error</code> until <code>IScheduler.ResetTriggerFromErrorState</code>
was called.</p>
<p>Unregistered jobs (named by an XML or JSON schedule, or built by your own job factory) can still fail that way.
To react at fire time, for example to fail whatever scheduled the work, handle
<code>ISchedulerListener.SchedulerError</code>. Its <code>SchedulerErrorContext</code> names the trigger, the job and the fire
instance, and wraps a <code>JobInstantiationException</code> carrying the same three:</p>
<pre data-lang="csharp"><code>public sealed class InstantiationFailureListener(ILogger&lt;InstantiationFailureListener&gt; logger) : ISchedulerListener
{
    public ValueTask SchedulerError(IScheduler scheduler, SchedulerErrorContext errorContext, CancellationToken cancellationToken = default)
    {
        if (errorContext.Exception is JobInstantiationException failure)
        {
            logger.LogError(failure, "Job {Job} could not be built for trigger {Trigger}, fire {FireInstanceId}, on scheduler {SchedulerName}",
                errorContext.JobKey, errorContext.TriggerKey, errorContext.FireInstanceId, scheduler.SchedulerName);
        }

        return default;
    }
}</code></pre>
<p><code>ISchedulerListener.TriggersInError</code> is raised too: every trigger of that job is now in the error state.</p>
<p>To take part in construction (to record the failure or add context), derive from
<code>MicrosoftDependencyInjectionJobFactory</code> and override <code>CreateJobInstance</code>. Its <code>TriggerFiredBundle</code> carries the
trigger, the job detail and <code>bundle.Trigger.FireInstanceId</code>.</p>
<h2 id="persistent-job-stores">Persistent job stores</h2>
<p>On every start, what you register is compared with the database and the stored schedule is updated to match.
A stored trigger keeps its pause, and its run state unless its schedule changed: see
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">What a start keeps</a>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
With a persistent job store, always give jobs and triggers explicit names. Without one, each gets a new
generated name on every start, the existence check finds nothing, and the schedule accumulates duplicates. A
name is enough; the group defaults to the same value every time. The scheduler logs warning
<a href="#/quartz-4.x/log-events"><code>4030</code></a> for each registration that gives none.</p>
</blockquote>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseSystemTextJsonSerializer();

        store.ConfigureStore(options =&gt;
        {
            options.TablePrefix = "QRTZ_";        // the default
            options.StoreJobDataAsStrings = true; // preferred, but not the default
            options.SchemaProvisioning = SchemaProvisioning.Validate; // the default
        });

        store.UseClustering(cluster =&gt;
        {
            cluster.CheckinInterval = TimeSpan.FromSeconds(10);
            cluster.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
        });
    });
});</code></pre>
<p>Store settings go through <code>store.ConfigureStore(...)</code>, which configures <code>AdoJobStoreOptions</code>; the database and
clustering calls are on the builder. Duplicate scheduling data has its own setting:</p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt;
{
    // Pass over a declared job or trigger whose key is already stored, rather than replacing it.
    // OverwriteExistingData defaults to true, and this turns that default off; writing both down
    // is asking for opposite things and is refused at startup.
    options.Scheduling.IgnoreDuplicates = true; // default: false
});</code></pre>
<h2 id="a-worked-configuration">A worked configuration</h2>
<p>One registration, in parts.</p>
<p><strong>Jobs and triggers.</strong> <code>ScheduleJob&lt;T&gt;</code> registers a job with one trigger. <code>AddJob</code> plus <code>AddTrigger</code> registers a
job shared by several triggers, each with its own data.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;ExampleJob&gt;(trigger =&gt; trigger
        .WithIdentity("Combined Configuration Trigger")
        .StartAt(DateTimeOffset.UtcNow.AddSeconds(7))
        .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
        .WithDescription("my awesome trigger configured for a job with single call"));

    JobKey jobKey = new("awesome job", "awesome group");

    q.AddJob&lt;ExampleJob&gt;(j =&gt; j
        .WithIdentity(jobKey)
        .WithDescription("my awesome job")
        // job data can name the job property it is meant for instead of spelling its key,
        // which makes a mistyped key or a wrong-typed value a compile error
        .UsingJobData(x =&gt; x.InjectedString, "Hello")
        .UsingJobData(x =&gt; x.InjectedBool, true));

    q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
        .WithIdentity("Simple Trigger")
        .ForJob(jobKey)
        .StartNow()
        .WithSimpleSchedule(TimeSpan.FromSeconds(10)));

    q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
        .WithIdentity("Cron Trigger")
        .ForJob(jobKey)
        .StartAt(DateTimeOffset.UtcNow.AddSeconds(3))
        .WithCronSchedule("0/3 * * * * ?"));

    // use H (hash) to spread trigger fire times based on trigger identity
    q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
        .WithIdentity("Spread Cron Trigger")
        .ForJob(jobKey)
        .WithCronSchedule("H * * * * ?")
        .WithDescription("fires once per minute at a hash-derived second"));
});</code></pre>
<p>Before each fire, <code>MicrosoftDependencyInjectionJobFactory</code> (derived from <code>PropertySettingJobFactory</code>) copies each
entry of the merged job data map onto the job property of the same name. <code>ExampleJob</code> sees <code>InjectedString</code> set
without reading <code>context.MergedJobDataMap</code>; <code>UsingJobData(x =&gt; x.InjectedString, "Hello")</code> writes that entry.</p>
<ul>
<li>A property needs a <strong>setter</strong>, and its type must match the value.</li>
<li>An entry that matches no property is ignored by default;
<a href="#/quartz-4.x/tutorial/job-data-map#property-injection-the-other-read-side"><code>PropertyMismatchBehavior</code></a> makes it a
warning or a failure.</li>
<li>Reading the map directly still works, for values with no property.</li>
</ul>
<p><strong>Calendars</strong>, to exclude days from a schedule:</p>
<pre data-lang="csharp"><code>const string calendarName = "myHolidayCalendar";

q.AddCalendar&lt;HolidayCalendar&gt;(
    name: calendarName,
    options: new AddCalendarOptions { Replace = true, UpdateTriggers = true },
    configure: calendar =&gt; calendar.AddExcludedDay(new DateOnly(2026, 5, 15)));

q.AddTrigger&lt;ExampleJob&gt;(t =&gt; t
    .WithIdentity("Daily Trigger")
    .ForJob(jobKey)
    .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
    .WithCalendarName(calendarName));</code></pre>
<p>The generic overloads construct the calendar with <code>new T()</code>. For a calendar with a dependency (a holiday list
from a database, a clock), pass a factory. It receives the scheduler-scoped service provider, so a named
scheduler's calendar gets that scheduler's parts:</p>
<pre data-lang="csharp"><code>// A calendar that needs a dependency cannot be built by the generic overloads, which
// construct it with new T(). This one is handed the scheduler's service provider.
q.AddCalendar("businessDays", serviceProvider =&gt;
{
    HolidayCalendar calendar = new() { TimeZone = TimeZoneInfo.Utc };
    foreach (DateOnly day in serviceProvider.GetRequiredService&lt;IHolidayList&gt;().Days)
    {
        calendar.AddExcludedDay(day);
    }

    return calendar;
});</code></pre>
<p><strong>Plugins</strong>, including a schedule kept in a file and watched for changes:</p>
<pre data-lang="csharp"><code>q.UseJsonSchedulingConfiguration(x =&gt;
{
    x.Files.Add("~/quartz_jobs.json");
    x.ScanInterval = TimeSpan.FromSeconds(2);
    x.FailOnSchedulingError = true;
});

// resolve Windows and IANA time zone ids on either operating system
q.UseTimeZoneConverter();</code></pre>
<p>Every shipped plugin has such an extension; see <a href="#/quartz-4.x/packages/quartz-plugins">Plugins</a>.</p>
<p><strong>A timeout</strong>, a middleware in the core package:</p>
<pre data-lang="csharp"><code>// interrupt a job that runs longer than it should; a job saying [JobTimeout("00:00:05")]
// gets five seconds instead
q.AddJobTimeout(TimeSpan.FromMinutes(5));

q.ScheduleJob&lt;SlowJob&gt;(
    trigger =&gt; trigger
        .WithIdentity("slowJobTrigger")
        .StartNow()
        .WithSimpleSchedule(TimeSpan.FromSeconds(5)),
    job =&gt; job.WithIdentity("slowJob"));</code></pre>
<p><a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">Job Execution Middleware</a> covers what a timeout does to
the trigger and how a timed-out firing becomes a retryable failure.</p>
<p><strong>Listeners</strong>, built by the container and in place before the scheduler starts:</p>
<pre data-lang="csharp"><code>q.AddSchedulerListener&lt;SampleSchedulerListener&gt;();
q.AddJobListener&lt;SampleJobListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("awesome group"));
q.AddTriggerListener&lt;SampleTriggerListener&gt;();</code></pre>
<p><strong>Registration that depends on your own configuration.</strong> Decide whether to schedule in ordinary code; read
values the trigger needs from the container when the trigger is built:</p>
<pre data-lang="csharp"><code>services.Configure&lt;SampleOptions&gt;(configuration.GetSection("Sample"));

services.AddQuartz(q =&gt;
{
    if (!string.IsNullOrWhiteSpace(configuration.GetSection("Sample")["CronSchedule"]))
    {
        JobKey customJobKey = new("options-custom-job", "custom");

        q.AddJob&lt;ExampleJob&gt;(j =&gt; j.WithIdentity(customJobKey));

        q.AddTrigger&lt;ExampleJob&gt;((serviceProvider, trigger) =&gt; trigger
            .WithIdentity("options-custom-trigger", "custom")
            .ForJob(customJobKey)
            .WithCronSchedule(serviceProvider.GetRequiredService&lt;IOptions&lt;SampleOptions&gt;&gt;().Value.CronSchedule));
    }
});</code></pre>
<p><strong>Configuration that depends on a service.</strong> The builder callback runs before the container exists. These
members have an overload that receives the service provider when the scheduler is built: <code>AddJob</code>, <code>AddTrigger</code>,
<code>ScheduleJob</code>, <code>AddCalendar</code>, <code>UseJobStore</code>, <code>AddPlugin</code>, the three <code>Add*Listener</code> methods, <code>AddJobMiddleware</code>,
<code>UseExecutionLimits</code> and <code>AddJobTimeout</code>.</p>
<pre data-lang="csharp"><code>services.AddOptions&lt;SampleOptions&gt;()
    .Bind(configuration.GetSection("Sample"))
    .Validate(options =&gt; options.MaxConcurrent &gt; 0, "Sample:MaxConcurrent must be positive")
    .ValidateOnStart();

services.AddQuartz(q =&gt;
{
    // Read when the scheduler is built, so the options have been bound, post-configured and
    // validated by the time the number is asked for.
    q.UseExecutionLimits((serviceProvider, limits) =&gt; limits.ForGroup(
        "reports",
        serviceProvider.GetRequiredService&lt;IOptions&lt;SampleOptions&gt;&gt;().Value.MaxConcurrent));

    q.AddJobTimeout(serviceProvider =&gt;
        serviceProvider.GetRequiredService&lt;IOptions&lt;SampleOptions&gt;&gt;().Value.JobTimeout);
});</code></pre>
<p>Reading the section yourself (<code>configuration.GetSection("Sample").Get&lt;SampleOptions&gt;()</code>) would skip every
<code>Configure</code>, <code>PostConfigure</code> and validation registered for those options.</p>
<p>For any other setting, use the options pattern with the service it depends on. A scheduler's options are a named
instance whose name is the scheduler's name:</p>
<pre data-lang="csharp"><code>services.AddQuartz("reporting", q =&gt; q.UsePersistentStore(store =&gt; store.UseSqlServer("...")));

// The scheduler's name is its options name, so a named scheduler is configured under it.
services.AddOptions&lt;AdoJobStoreOptions&gt;("reporting")
    .Configure&lt;ITablePrefixSource&gt;((options, source) =&gt; options.TablePrefix = source.TablePrefix);</code></pre>
`
})
