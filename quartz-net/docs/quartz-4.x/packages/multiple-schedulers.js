// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/multiple-schedulers", {
  ko: `<p><code>AddQuartz(string name, ...)</code>은 지명된 스케줄러를 등록합니다. 각은 일반적인 DI 플런트 API를 통해 자체 구성, 작업, 트리거, 청취 및 캘린더를 가져옵니다. <code>ISchedulerRepository</code>는 이름에 의해 스케줄러를 내장했습니다.</p>
<blockquote>
<p>Microsoft DI없이, <code>Create(q =&gt; q.ConfigureScheduler(options =&gt; options.InstanceName = ...))</code>와 함께 <code>QuartzSchedulerBuilder</code>에서 각 스케줄러를 구축하고 <code>BuildScheduler()</code>를 호출합니다.</p>
</blockquote>
<h2 id="when-to-use-named-schedulers">Named Schedulers를 사용할 때</h2>
<ul>
<li>다른 작업 저장소: 일시적인 작업에 대 한 in-memory, 튼튼한 작업에 대 한 영구 저장소.</li>
<li><strong>Workload isolation</strong>: 독립적 인 스레드 풀에 중요한 작업 및 배경 유지.</li>
<li>다른 구성: misfire 문턱, 일괄 크기 또는 클러스터 설정.</li>
</ul>
<h2 id="basic-configuration">Basic Configuration</h2>
<p>각 <code>AddQuartz(string name, ...)</code> 호출을 고유 한 이름:</p>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

// First scheduler: fast in-memory jobs
builder.Services.AddQuartz("FastScheduler", q =&gt;
{
    q.UseInMemoryStore();
    q.UseDefaultThreadPool(tp =&gt; tp.MaxConcurrency = 5);

    q.ScheduleJob&lt;NotificationJob&gt;(trigger =&gt; trigger
        .WithIdentity("notify-trigger")
        .WithSimpleSchedule(TimeSpan.FromSeconds(30)));
});

// Second scheduler: persistent database jobs
builder.Services.AddQuartz("DurableScheduler", q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseSqlServer(sqlServer =&gt;
        {
            sqlServer.ConnectionString = "your connection string";
        });
        s.UseSystemTextJsonSerializer();
    });

    q.ScheduleJob&lt;ReportJob&gt;(trigger =&gt; trigger
        .WithIdentity("report-trigger")
        .WithCronSchedule("0 0 2 * * ?"));
});

// Single call starts all named schedulers
builder.Services.AddQuartzHostedService(options =&gt;
{
    options.WaitForJobsToComplete = true;
});

builder.Build().Run();</code></pre>
<h2 id="per-scheduler-listeners-and-calendars">Per-Scheduler Listeners 및 캘린더</h2>
<p><code>AddQuartz</code> 호출에 등록 된 인스트럭터 및 캘린더는 그 스케줄러에만 적용됩니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("Scheduler1", q =&gt;
{
    q.AddSchedulerListener&lt;AuditSchedulerListener&gt;();
    q.AddJobListener&lt;LoggingJobListener&gt;();
    q.AddTriggerListener&lt;MetricsTriggerListener&gt;();

    q.AddCalendar&lt;HolidayCalendar&gt;("holidays", new AddCalendarOptions { Replace = true, UpdateTriggers = true },
        cal =&gt; cal.AddExcludedDay(new DateOnly(2025, 12, 25)));
    // These listeners and calendars only apply to Scheduler1
});

builder.Services.AddQuartz("Scheduler2", q =&gt;
{
    // Scheduler2 has no listeners or calendars unless explicitly added here
});</code></pre>
<h2 id="injecting-a-named-scheduler">Named Scheduler를 주사합니다</h2>
<p>스케줄러의 이름은 서비스 키이므로 키가 큰 서비스로 주사하십시오.</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly IScheduler scheduler;

    public MyService([FromKeyedServices("FastScheduler")] IScheduler scheduler)
    {
        this.scheduler = scheduler;
    }

    public async Task DoWork()
    {
        await scheduler.TriggerJob(new JobKey("my-job"));
    }
}</code></pre>
<p>또는 직접 해결:</p>
<pre data-lang="csharp"><code>var fast = provider.GetRequiredKeyedService&lt;IScheduler&gt;("FastScheduler");
var standard = provider.GetRequiredService&lt;IScheduler&gt;();   // the default scheduler, if one is registered</code></pre>
<p>지정된 스케줄러의 모든 부분은 키 아래에 등록되어 있습니다. 예를 들어 <code>GetRequiredKeyedService&lt;ISchedulerFactory&gt;("FastScheduler")</code>. Unkeyed 등록은 기본 스케줄러에 속합니다.</p>
<blockquote class="warn">
<p>을 경고하는 주사 <code>IScheduler</code>는 처음 사용에 스케줄러를 구축하는 핸들이며, 건물이 비동기적이고 컨테이너는 비동기적으로 건설합니다.</p>
<ul>
<li>비동기 회원은 빌드를 기다리고 항상 안전합니다.</li>
<li><code>Status</code>, <code>SchedulerInstanceId</code>, <code>Context</code> 및 <code>ListenerManager</code>는 <code>InvalidOperationException</code>를 던지고, 스케줄러를 구축해야 합니다.</li>
<li><code>SchedulerName</code>은 아무것도 결코 빌드하지 않습니다.</li>
</ul>
<p><code>AddQuartzHostedService()</code>에서 동시 회원은 호스트가 시작되면 안전합니다. 호스트가 시작되기 전에 모든 스케줄러를 호스팅하는 호스팅 서비스입니다. <code>AwaitApplicationStarted</code>가 꺼지지 않는 한 <code>ApplicationStarted</code> 실행가 나중에 시작됩니다.</p>
</blockquote>
<h3 id="finding-a-scheduler-at-runtime">런타임에서 스케줄러 찾기</h3>
<p>이름은 runtime에서만 알려져있을 때, 예를 들어 대쉬보드 또는 요청은 스케줄러를 사용하여 컨테이너의 <code>ISchedulerRepository</code>을 사용합니다. 내장 된 모든 스케줄러를 보유합니다.</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly ISchedulerRepository schedulerRepository;

    public MyService(ISchedulerRepository schedulerRepository)
    {
        this.schedulerRepository = schedulerRepository;
    }

    public async Task DoWork()
    {
        var scheduler = schedulerRepository.Lookup("FastScheduler");
        if (scheduler != null)
        {
            await scheduler.TriggerJob(new JobKey("my-job"));
        }

        // Or every scheduler this container has built
        var all = schedulerRepository.LookupAll();
    }
}</code></pre>
<blockquote class="warn">
<p><strong>주의</strong></p>
<ul>
<li>저장소는 시작 중에만 내장된 스케줄러만 보유하므로 모두 파악할 수 없습니다. 키에 의해 주사하는 것은 이 문제가 없습니다. 핸들은 스케줄러를 이름을 짓습니다.</li>
<li>저장소는 컨테이너 당, 프로세스 당 아닙니다. 자신의 <code>QuartzSchedulerBuilder</code>에 의해 구축 된 스케줄러는 그것에 없습니다; 이동 가이드를 참조하십시오. <a href="#/quartz-4.x/migration-guide#no-process-global-scheduler-or-connection-state">↗ 프로세스-글로벌 스케줄러 또는 연결 상태 없음</a></li>
</ul>
</blockquote>
<p>컨테이너가 등록 된 경우, 내장 또는 그렇지 않은 경우, <code>ISchedulerRegistry</code>을 해결하고 <code>QuerySchedulers()</code>를 호출합니다. 등록 당 1 <code>SchedulerRegistration</code>를 반환하고, 스케줄러가 등록없이 저장소에 바인딩합니다. 아직 생성되지 않은 스케줄러는 <code>null</code> <code>Status</code>를 가지고 있으며 생성되지 않습니다. 재고를 위해 그것을 사용하십시오; 살아있는 스케줄러를 위한 <code>LookupAll</code>를 사용하십시오.</p>
<h2 id="mixing-default-and-named-schedulers">Mixing Default와 Named Schedulers</h2>
<p>unnamed <code>AddQuartz()</code> 및 지명된 스케줄러는 결합될 수 있습니다:</p>
<pre data-lang="csharp"><code>// Default scheduler (traditional single-scheduler usage)
builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;MainJob&gt;(trigger =&gt; trigger
        .WithIdentity("main-trigger")
        .WithSimpleSchedule(TimeSpan.FromMinutes(1)));
});

// Additional named scheduler
builder.Services.AddQuartz("Auxiliary", q =&gt;
{
    q.ScheduleJob&lt;CleanupJob&gt;(trigger =&gt; trigger
        .WithIdentity("cleanup-trigger")
        .WithCronSchedule("0 0 3 * * ?"));
});

// Starts both the default and the named scheduler
builder.Services.AddQuartzHostedService();</code></pre>
<blockquote>
<p><strong>TIP</strong> 통화 주문은 사정이 아닙니다. 호스팅 서비스는 호스트가 시작될 때 스케줄러를 해결하므로 <code>AddQuartz</code>이 이전 또는 그 이후에 호출되었는지 매 등록 스케줄러가 시작됩니다. 스케줄러가 없는 용기는 시작시 보고됩니다.</p>
</blockquote>
<h2 id="configuration-via-appsettings-json">appsettings.json을 통해 구성</h2>
<p>루트 Quartz 섹션을 통과; 지정된 스케줄러의 설정은 <code>Schedulers:{name}</code>에서 읽습니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartz("DurableScheduler");
// or, naming the section yourself:
builder.Services.AddQuartz("DurableScheduler", builder.Configuration.GetSection("Quartz"));</code></pre>
<p><code>AddQuartzSchedulers</code>는 <code>Schedulers</code>의 어린이 당 스케줄러를 등록합니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartzSchedulers();
// or:
builder.Services.AddQuartzSchedulers(builder.Configuration.GetSection("Quartz"));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "Schedulers": {
      "DurableScheduler": {
        "Scheduler": {
          "InstanceId": "AUTO"
        },
        "JobStore": {
          "Type": "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz"
        }
      }
    }
  }
}</code></pre>
<p>플러그인의 자체 설정과 같은 유형 옵션이 없는 플랫 키는, 이름의 옵션 <code>Properties</code> 사전으로 이동:</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzOptions&gt;("DurableScheduler",
    options =&gt; options.Properties["quartz.plugin.myPlugin.someSetting"] = "value");</code></pre>
<h2 id="per-scheduler-startup-and-shutdown">Per-Scheduler Startup 및 Shutdown</h2>
<p><code>AddQuartzHostedService(configure)</code>은 모든 스케줄러를 구성합니다. 호출 순서 중 한 스케줄러에 대해 호출을 덮어줍니다.</p>
<pre data-lang="csharp"><code>// shared by every scheduler
builder.Services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

// ...except this one, which waits longer before its first fire
builder.Services.AddQuartzHostedService("DurableScheduler", options =&gt;
{
    options.StartDelay = TimeSpan.FromMinutes(2);
});</code></pre>
<h2 id="configuring-every-scheduler-at-once">한 번에 모든 스케줄러 구성</h2>
<p><code>ConfigureAllQuartzSchedulers(configure)</code>은 <code>AddQuartz</code>, <code>AddQuartz(name, …)</code> 또는 <code>AddQuartzSchedulers</code>을 통해 등록된 모든 스케줄러 콜백을 호출합니다.</p>
<ul>
<li>각 스케줄러는 콜백이 추가되는 것의 자체 인스턴스를 가져옵니다: 플러그인은 세 개의 스케줄러에 추가됩니다.</li>
<li><code>AddQuartzHttpClient</code>의 원격 스케줄러는 빌더가 없으며 건너 뛰지 않습니다.</li>
</ul>
<p>멀티-Tenancy를 참조하십시오. <a href="#/quartz-4.x/multi-tenancy#giving-every-scheduler-the-same-thing">↗ 모든 스케줄러를 동일한 것</a></p>
<h2 id="limitations">제약 사항</h2>
<ul>
<li>Scheduler 이름은 ignoring 케이스와 비교하여 독특해야 합니다.</li>
</ul>
<p>작업 유형은 제한이 없습니다. <code>AddJob&lt;T&gt;</code>는 유형 unkeyed를 등록합니다, 그래서 1개의 일 종류는 각 스케줄러 봉사할 수 있습니다. <code>AddJobType&lt;TJob, TImplementation&gt;()</code>, <code>AddJobType&lt;TJob&gt;(lifetime)</code> 및 <code>AddJobType&lt;TJob&gt;(factory)</code>는 한 스케줄러의 키 아래 등록; 작업 공장은 컨테이너의 비틀림 된 등록 전에 그 키를 확인합니다. 두 스케줄러는 이렇게 동일한 작업 유형을 다르게 구축할 수 있습니다. 멀티-Tenancy를 참조하십시오. <a href="#/quartz-4.x/multi-tenancy#job-types">↗ 작업 유형</a></p>
`,
  en: `<p><code>AddQuartz(string name, ...)</code> registers a named scheduler. Each gets its own configuration, jobs, triggers,
listeners and calendars, through the usual DI fluent API. <code>ISchedulerRepository</code> tracks built schedulers by name.</p>
<blockquote>
<p><strong>TIP</strong> 
Without Microsoft DI, build each scheduler from its own <code>QuartzSchedulerBuilder</code>, with
<code>Create(q =&gt; q.ConfigureScheduler(options =&gt; options.InstanceName = ...))</code>, and call <code>BuildScheduler()</code> on each.</p>
</blockquote>
<h2 id="when-to-use-named-schedulers">When to Use Named Schedulers</h2>
<ul>
<li><strong>Different job stores</strong>: in-memory for transient jobs, a persistent store for durable jobs.</li>
<li><strong>Workload isolation</strong>: critical jobs and background maintenance on independent thread pools.</li>
<li><strong>Different configurations</strong>: misfire thresholds, batch sizes or clustering settings.</li>
</ul>
<h2 id="basic-configuration">Basic Configuration</h2>
<p>Give each <code>AddQuartz(string name, ...)</code> call a unique name:</p>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

// First scheduler: fast in-memory jobs
builder.Services.AddQuartz("FastScheduler", q =&gt;
{
    q.UseInMemoryStore();
    q.UseDefaultThreadPool(tp =&gt; tp.MaxConcurrency = 5);

    q.ScheduleJob&lt;NotificationJob&gt;(trigger =&gt; trigger
        .WithIdentity("notify-trigger")
        .WithSimpleSchedule(TimeSpan.FromSeconds(30)));
});

// Second scheduler: persistent database jobs
builder.Services.AddQuartz("DurableScheduler", q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseSqlServer(sqlServer =&gt;
        {
            sqlServer.ConnectionString = "your connection string";
        });
        s.UseSystemTextJsonSerializer();
    });

    q.ScheduleJob&lt;ReportJob&gt;(trigger =&gt; trigger
        .WithIdentity("report-trigger")
        .WithCronSchedule("0 0 2 * * ?"));
});

// Single call starts all named schedulers
builder.Services.AddQuartzHostedService(options =&gt;
{
    options.WaitForJobsToComplete = true;
});

builder.Build().Run();</code></pre>
<h2 id="per-scheduler-listeners-and-calendars">Per-Scheduler Listeners and Calendars</h2>
<p>Listeners and calendars registered inside a named <code>AddQuartz</code> call apply to that scheduler only:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("Scheduler1", q =&gt;
{
    q.AddSchedulerListener&lt;AuditSchedulerListener&gt;();
    q.AddJobListener&lt;LoggingJobListener&gt;();
    q.AddTriggerListener&lt;MetricsTriggerListener&gt;();

    q.AddCalendar&lt;HolidayCalendar&gt;("holidays", new AddCalendarOptions { Replace = true, UpdateTriggers = true },
        cal =&gt; cal.AddExcludedDay(new DateOnly(2025, 12, 25)));
    // These listeners and calendars only apply to Scheduler1
});

builder.Services.AddQuartz("Scheduler2", q =&gt;
{
    // Scheduler2 has no listeners or calendars unless explicitly added here
});</code></pre>
<h2 id="injecting-a-named-scheduler">Injecting a Named Scheduler</h2>
<p>The scheduler's name is its service key, so inject it as a keyed service:</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly IScheduler scheduler;

    public MyService([FromKeyedServices("FastScheduler")] IScheduler scheduler)
    {
        this.scheduler = scheduler;
    }

    public async Task DoWork()
    {
        await scheduler.TriggerJob(new JobKey("my-job"));
    }
}</code></pre>
<p>Or resolve it directly:</p>
<pre data-lang="csharp"><code>var fast = provider.GetRequiredKeyedService&lt;IScheduler&gt;("FastScheduler");
var standard = provider.GetRequiredService&lt;IScheduler&gt;();   // the default scheduler, if one is registered</code></pre>
<p>Every part of a named scheduler is registered under its key, for example
<code>GetRequiredKeyedService&lt;ISchedulerFactory&gt;("FastScheduler")</code>. Unkeyed registrations belong to the default
scheduler.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The injected <code>IScheduler</code> is a handle that builds the scheduler on first use, because building is asynchronous
and a container constructs synchronously.</p>
<ul>
<li>Asynchronous members await the build and are always safe.</li>
<li><code>Status</code>, <code>SchedulerInstanceId</code>, <code>Context</code> and <code>ListenerManager</code> throw <code>InvalidOperationException</code> if reading
them would have to build the scheduler.</li>
<li><code>SchedulerName</code> never builds anything.</li>
</ul>
<p>Under <code>AddQuartzHostedService()</code> the synchronous members are safe once the host has started: the hosted
service builds every scheduler while the host starts, before your code runs. It <em>starts</em> them later, once
<code>ApplicationStarted</code> fires, unless <code>AwaitApplicationStarted</code> is off.</p>
</blockquote>
<h3 id="finding-a-scheduler-at-runtime">Finding a scheduler at runtime</h3>
<p>When the name is known only at runtime, for example a dashboard or a request naming its scheduler, use the
container's <code>ISchedulerRepository</code>. It holds every scheduler that has been built:</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly ISchedulerRepository schedulerRepository;

    public MyService(ISchedulerRepository schedulerRepository)
    {
        this.schedulerRepository = schedulerRepository;
    }

    public async Task DoWork()
    {
        var scheduler = schedulerRepository.Lookup("FastScheduler");
        if (scheduler != null)
        {
            await scheduler.TriggerJob(new JobKey("my-job"));
        }

        // Or every scheduler this container has built
        var all = schedulerRepository.LookupAll();
    }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> </p>
<ul>
<li>The repository holds only <em>built</em> schedulers, so during startup it may not hold them all. Injecting by key
does not have this problem: the handle builds the scheduler it names.</li>
<li>The repository is per container, not per process. A scheduler built by its own <code>QuartzSchedulerBuilder</code> is
not in it; see <a href="#/quartz-4.x/migration-guide#no-process-global-scheduler-or-connection-state">the migration guide</a>.</li>
</ul>
</blockquote>
<p>For what the container has <em>registered</em>, built or not, resolve <code>ISchedulerRegistry</code> and call
<code>QuerySchedulers()</code>. It returns one <code>SchedulerRegistration</code> per registration, plus one per scheduler bound into
the repository without a registration. A scheduler not yet created has a <code>null</code> <code>Status</code> and is not created.
Use it for an inventory; use <code>LookupAll</code> for the live schedulers.</p>
<h2 id="mixing-default-and-named-schedulers">Mixing Default and Named Schedulers</h2>
<p>The unnamed <code>AddQuartz()</code> and named schedulers can be combined:</p>
<pre data-lang="csharp"><code>// Default scheduler (traditional single-scheduler usage)
builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;MainJob&gt;(trigger =&gt; trigger
        .WithIdentity("main-trigger")
        .WithSimpleSchedule(TimeSpan.FromMinutes(1)));
});

// Additional named scheduler
builder.Services.AddQuartz("Auxiliary", q =&gt;
{
    q.ScheduleJob&lt;CleanupJob&gt;(trigger =&gt; trigger
        .WithIdentity("cleanup-trigger")
        .WithCronSchedule("0 0 3 * * ?"));
});

// Starts both the default and the named scheduler
builder.Services.AddQuartzHostedService();</code></pre>
<blockquote>
<p><strong>TIP</strong> 
Call order does not matter. The hosted service resolves schedulers when the host starts, so it starts every
registered scheduler whether <code>AddQuartz</code> was called before or after it. A container with no scheduler is
reported at startup.</p>
</blockquote>
<h2 id="configuration-via-appsettings-json">Configuration via appsettings.json</h2>
<p>Pass the root <code>Quartz</code> section; a named scheduler's settings are read from <code>Schedulers:{name}</code>:</p>
<pre data-lang="csharp"><code>builder.AddQuartz("DurableScheduler");
// or, naming the section yourself:
builder.Services.AddQuartz("DurableScheduler", builder.Configuration.GetSection("Quartz"));</code></pre>
<p><code>AddQuartzSchedulers</code> registers one named scheduler per child of <code>Schedulers</code>:</p>
<pre data-lang="csharp"><code>builder.AddQuartzSchedulers();
// or:
builder.Services.AddQuartzSchedulers(builder.Configuration.GetSection("Quartz"));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "Schedulers": {
      "DurableScheduler": {
        "Scheduler": {
          "InstanceId": "AUTO"
        },
        "JobStore": {
          "Type": "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz"
        }
      }
    }
  }
}</code></pre>
<p>Flat keys with no typed option, such as a plugin's own settings, go in the named options' <code>Properties</code>
dictionary:</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzOptions&gt;("DurableScheduler",
    options =&gt; options.Properties["quartz.plugin.myPlugin.someSetting"] = "value");</code></pre>
<h2 id="per-scheduler-startup-and-shutdown">Per-Scheduler Startup and Shutdown</h2>
<p><code>AddQuartzHostedService(configure)</code> configures every scheduler. A named call overrides it for one scheduler,
in either call order:</p>
<pre data-lang="csharp"><code>// shared by every scheduler
builder.Services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

// ...except this one, which waits longer before its first fire
builder.Services.AddQuartzHostedService("DurableScheduler", options =&gt;
{
    options.StartDelay = TimeSpan.FromMinutes(2);
});</code></pre>
<h2 id="configuring-every-scheduler-at-once">Configuring every scheduler at once</h2>
<p><code>ConfigureAllQuartzSchedulers(configure)</code> applies a builder callback to every scheduler registered through
<code>AddQuartz</code>, <code>AddQuartz(name, …)</code> or <code>AddQuartzSchedulers</code>, before or after the call.</p>
<ul>
<li>Each scheduler gets its own instance of what the callback adds: a plugin added to three schedulers is three
plugin instances.</li>
<li>Remote schedulers from <code>AddQuartzHttpClient</code> have no builder and are skipped.</li>
</ul>
<p>See <a href="#/quartz-4.x/multi-tenancy#giving-every-scheduler-the-same-thing">Multi-Tenancy</a>.</p>
<h2 id="limitations">Limitations</h2>
<ul>
<li><strong>Scheduler names must be unique</strong>, compared ignoring case.</li>
</ul>
<p>Job types are not a limitation. <code>AddJob&lt;T&gt;</code> registers the type unkeyed, so one job class can serve every
scheduler. <code>AddJobType&lt;TJob, TImplementation&gt;()</code>, <code>AddJobType&lt;TJob&gt;(lifetime)</code> and <code>AddJobType&lt;TJob&gt;(factory)</code>
register under one scheduler's key; the job factory checks that key before the container's unkeyed
registration. Two schedulers can therefore build the same job type differently. See
<a href="#/quartz-4.x/multi-tenancy#job-types">Multi-Tenancy</a>.</p>
`
})
