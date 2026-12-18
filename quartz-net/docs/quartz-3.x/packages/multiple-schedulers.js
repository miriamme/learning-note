// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/multiple-schedulers", {
  ko: `<p><code>AddQuartz(string name, ...)</code> 과부하는 Microsoft DI 컨테이너에 여러 스케줄러를 등록합니다. 각 지명된 스케줄러에는 자체 구성, 작업, 트리거, 리스너 및 캘린더가 있습니다.</p>
<blockquote>
<p>Microsoft DI없이 <strong>TIP</strong>, 스케줄러당 <code>StdSchedulerFactory</code>을 생성하고, 서로 다른 <code>quartz.scheduler.instanceName</code>로 각각 <code>GetScheduler()</code>를 호출합니다. <code>SchedulerRepository</code>는 이름을 추적합니다.</p>
</blockquote>
<h2 id="when-to-use-named-schedulers">Named Schedulers를 사용할 때</h2>
<ul>
<li>다른 작업 저장소: 일시적인 작업에 대 한 메모리 저장소, 튼튼한 작업에 대 한 영구적인 데이터베이스 저장소.</li>
<li>작업대 고립: 긴요한 일 및 배경 정비를 위한 분리되는 스레드 풀.</li>
<li>다른 윤곽: 다른 misfire 문턱, 일괄 크기 또는 클러스터링 설정.</li>
</ul>
<h2 id="basic-configuration">Basic Configuration</h2>
<p><code>AddQuartz(string name, ...)</code>과 함께 고유 한 이름 아래 각 스케줄러를 등록하십시오.</p>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

// First scheduler: fast in-memory jobs
builder.Services.AddQuartz("FastScheduler", q =&gt;
{
    q.UseInMemoryStore();
    q.UseDefaultThreadPool(tp =&gt; tp.MaxConcurrency = 5);

    q.ScheduleJob&lt;NotificationJob&gt;(trigger =&gt; trigger
        .WithIdentity("notify-trigger")
        .WithSimpleSchedule(x =&gt; x.WithIntervalInSeconds(30).RepeatForever()));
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

    q.AddCalendar&lt;HolidayCalendar&gt;("holidays", replace: true, updateTriggers: true,
        cal =&gt; cal.AddExcludedDate(new DateTime(2025, 12, 25)));
    // These listeners and calendars only apply to Scheduler1
});

builder.Services.AddQuartz("Scheduler2", q =&gt;
{
    // Scheduler2 has no listeners or calendars unless explicitly added here
});</code></pre>
<h2 id="accessing-named-schedulers-programmatically">Named Schedulers Programmatically에 접속</h2>
<p>DI를 통해 생성 된 스케줄러는 컨테이너의 <code>ISchedulerRepository</code>에 있습니다. 이름을 찾다:</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly ISchedulerRepository schedulerRepository;

    public MyService(ISchedulerRepository schedulerRepository)
    {
        this.schedulerRepository = schedulerRepository;
    }

    public async Task DoWork()
    {
        // Get a specific named scheduler
        var scheduler = schedulerRepository.Lookup("FastScheduler");
        if (scheduler != null)
        {
            await scheduler.TriggerJob(new JobKey("my-job"));
        }

        // Or get all schedulers
        var all = schedulerRepository.LookupAll();
    }
}</code></pre>
<p>기본 스케줄러가 있는 경우 (<code>AddQuartz()</code>)를 사용하지 않고 <code>ISchedulerFactory</code>를 주사하고 <code>GetScheduler(name)</code>를 호출할 수 있습니다.</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly ISchedulerFactory schedulerFactory;

    public MyService(ISchedulerFactory schedulerFactory)
    {
        this.schedulerFactory = schedulerFactory;
    }

    public async Task DoWork()
    {
        var scheduler = await schedulerFactory.GetScheduler("FastScheduler");
    }
}</code></pre>
<blockquote class="warn">
<p>Named 스케줄러는 호스팅 서비스가 생성된 후만 사용할 수 있으며, 애플리케이션 시작 중에 저장소에 아직 없을 수 있습니다.</p>
<p><code>ISchedulerFactory</code>은 기본 (이름) <code>AddQuartz()</code> 통화 후 컨테이너에만 있습니다. 스케줄러만 <code>ISchedulerRepository</code>를 주사합니다.</p>
<p>두 개의 저장소가 있습니다. DI 통합은 <code>ISchedulerRepository</code> 싱글톤을 등록하고, 베어 <code>StdSchedulerFactory</code> 또는 <code>DirectSchedulerFactory</code>는 프로세스 전체 정적 <code>SchedulerRepository.Instance</code>로 바뀝니다. 컨테이너 밖에서 만든 스케줄러는 주사된 저장소에서 누락되어 Dashboard에서 읽을 수 있습니다. 그(것)들을 가입하기 위하여, subclass <code>StdSchedulerFactory</code>와 override <code>GetSchedulerRepository()</code>는 콘테이너의 인스턴스를 돌려보내도록 합니다.</p>
</blockquote>
<h2 id="mixing-default-and-named-schedulers">Mixing Default와 Named Schedulers</h2>
<p>unnamed <code>AddQuartz()</code> 및 지명된 스케줄러는 결합될 수 있습니다:</p>
<pre data-lang="csharp"><code>// Default scheduler (traditional single-scheduler usage)
builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;MainJob&gt;(trigger =&gt; trigger
        .WithIdentity("main-trigger")
        .WithSimpleSchedule(x =&gt; x.WithIntervalInMinutes(1).RepeatForever()));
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
<blockquote class="warn">
<p>unnamed default scheduler로 경고, <code>services.AddQuartz(...)</code>를 <code>services.AddQuartzHostedService(...)</code> 이전 호출합니다. <code>AddQuartzHostedService()</code>는 <code>ISchedulerFactory</code>가 이미 서비스 컬렉션에있을 때만 기본 호스팅 서비스를 등록합니다. 역순으로 기본 스케줄러가 시작되지 않습니다.</p>
</blockquote>
<h2 id="configuration-via-appsettings-json">appsettings.json을 통해 구성</h2>
<p>옵션 패턴을 통해 스케줄러 속성을 지정한 공급:</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzOptions&gt;("DurableScheduler",
    builder.Configuration.GetSection("Quartz:DurableScheduler"));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "DurableScheduler": {
      "quartz.scheduler.instanceId": "AUTO",
      "quartz.jobStore.type": "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz"
    }
  }
}</code></pre>
<h2 id="limitations">제약 사항</h2>
<ul>
<li>호스팅 서비스 옵션은 글로벌: <code>QuartzHostedServiceOptions</code> (<code>WaitForJobsToComplete</code>, <code>StartDelay</code>, <code>AwaitApplicationStarted</code>와 같은) 모든 스케줄러에 적용.</li>
<li>작업 유형은 공유 : 작업 클래스는 공유 DI 컨테이너에서 해결되므로, 한 작업 유형은 여러 스케줄러에 의해 사용될 수 있습니다.</li>
<li>Scheduler 이름은 고유해야 합니다 : 각 <code>AddQuartz(name, ...)</code> 통화는 명백한 이름을 필요로합니다.</li>
</ul>
<h2 id="see-also">또한 참조</h2>
<p>10 당 스케줄러는 분할 임계인에 세 가지 방법 중 하나입니다.</p>
<ul>
<li>멀티 스타일: 3개의 분리 3.x 제안 및 제한 <a href="#/quartz-3.x/multi-tenancy">↗ 멀티테넌시</a></li>
<li>Tenancy 패턴 : 다른 스케줄러 파티션 임계인 및 선택하는 방법 <a href="#/tenancy-patterns">↗ 테넌트 분리 패턴</a></li>
</ul>
`,
  en: `<p>The named <code>AddQuartz(string name, ...)</code> overload registers several schedulers in one Microsoft DI container. Each named scheduler has its own configuration, jobs, triggers, listeners and calendars.</p>
<blockquote>
<p><strong>TIP</strong> 
Without Microsoft DI, create one <code>StdSchedulerFactory</code> per scheduler, each with a different <code>quartz.scheduler.instanceName</code>, and call <code>GetScheduler()</code> on each. The <code>SchedulerRepository</code> tracks them by name.</p>
</blockquote>
<h2 id="when-to-use-named-schedulers">When to Use Named Schedulers</h2>
<ul>
<li><strong>Different job stores:</strong> in-memory storage for transient jobs, a persistent database store for durable jobs.</li>
<li><strong>Workload isolation:</strong> separate thread pools for critical jobs and background maintenance.</li>
<li><strong>Different configurations:</strong> different misfire thresholds, batch sizes or clustering settings.</li>
</ul>
<h2 id="basic-configuration">Basic Configuration</h2>
<p>Register each scheduler under a unique name with <code>AddQuartz(string name, ...)</code>:</p>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

// First scheduler: fast in-memory jobs
builder.Services.AddQuartz("FastScheduler", q =&gt;
{
    q.UseInMemoryStore();
    q.UseDefaultThreadPool(tp =&gt; tp.MaxConcurrency = 5);

    q.ScheduleJob&lt;NotificationJob&gt;(trigger =&gt; trigger
        .WithIdentity("notify-trigger")
        .WithSimpleSchedule(x =&gt; x.WithIntervalInSeconds(30).RepeatForever()));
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
<p>Listeners and calendars registered in a named <code>AddQuartz</code> call apply to that scheduler only:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("Scheduler1", q =&gt;
{
    q.AddSchedulerListener&lt;AuditSchedulerListener&gt;();
    q.AddJobListener&lt;LoggingJobListener&gt;();
    q.AddTriggerListener&lt;MetricsTriggerListener&gt;();

    q.AddCalendar&lt;HolidayCalendar&gt;("holidays", replace: true, updateTriggers: true,
        cal =&gt; cal.AddExcludedDate(new DateTime(2025, 12, 25)));
    // These listeners and calendars only apply to Scheduler1
});

builder.Services.AddQuartz("Scheduler2", q =&gt;
{
    // Scheduler2 has no listeners or calendars unless explicitly added here
});</code></pre>
<h2 id="accessing-named-schedulers-programmatically">Accessing Named Schedulers Programmatically</h2>
<p>Schedulers created through DI are in the container's <code>ISchedulerRepository</code>. Look them up by name:</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly ISchedulerRepository schedulerRepository;

    public MyService(ISchedulerRepository schedulerRepository)
    {
        this.schedulerRepository = schedulerRepository;
    }

    public async Task DoWork()
    {
        // Get a specific named scheduler
        var scheduler = schedulerRepository.Lookup("FastScheduler");
        if (scheduler != null)
        {
            await scheduler.TriggerJob(new JobKey("my-job"));
        }

        // Or get all schedulers
        var all = schedulerRepository.LookupAll();
    }
}</code></pre>
<p>If you also have a default scheduler (unnamed <code>AddQuartz()</code>), you can inject <code>ISchedulerFactory</code> and call <code>GetScheduler(name)</code>:</p>
<pre data-lang="csharp"><code>public class MyService
{
    private readonly ISchedulerFactory schedulerFactory;

    public MyService(ISchedulerFactory schedulerFactory)
    {
        this.schedulerFactory = schedulerFactory;
    }

    public async Task DoWork()
    {
        var scheduler = await schedulerFactory.GetScheduler("FastScheduler");
    }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Named schedulers are available only after the hosted service has created and started them; during application startup they may not be in the repository yet.</p>
<p><code>ISchedulerFactory</code> is in the container only after a default (unnamed) <code>AddQuartz()</code> call. With only named schedulers, inject <code>ISchedulerRepository</code>.</p>
<p>There are <strong>two</strong> repositories. The DI integration registers its own <code>ISchedulerRepository</code> singleton,
while a bare <code>StdSchedulerFactory</code> or <code>DirectSchedulerFactory</code> binds into the process-wide static
<code>SchedulerRepository.Instance</code>. A scheduler created outside the container is therefore missing from the
injected repository and from the Dashboard, which reads it. To join them, subclass
<code>StdSchedulerFactory</code> and override <code>GetSchedulerRepository()</code> to return the container's instance.</p>
</blockquote>
<h2 id="mixing-default-and-named-schedulers">Mixing Default and Named Schedulers</h2>
<p>The unnamed <code>AddQuartz()</code> and named schedulers can be combined:</p>
<pre data-lang="csharp"><code>// Default scheduler (traditional single-scheduler usage)
builder.Services.AddQuartz(q =&gt;
{
    q.ScheduleJob&lt;MainJob&gt;(trigger =&gt; trigger
        .WithIdentity("main-trigger")
        .WithSimpleSchedule(x =&gt; x.WithIntervalInMinutes(1).RepeatForever()));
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
<blockquote class="warn">
<p><strong>WARNING</strong> 
With the unnamed default scheduler, call <code>services.AddQuartz(...)</code> before <code>services.AddQuartzHostedService(...)</code>.
<code>AddQuartzHostedService()</code> registers the default hosted service only when <code>ISchedulerFactory</code> is already in the service collection; in the reverse order the default scheduler is not started.</p>
</blockquote>
<h2 id="configuration-via-appsettings-json">Configuration via appsettings.json</h2>
<p>Supply named scheduler properties through the options pattern:</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzOptions&gt;("DurableScheduler",
    builder.Configuration.GetSection("Quartz:DurableScheduler"));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "DurableScheduler": {
      "quartz.scheduler.instanceId": "AUTO",
      "quartz.jobStore.type": "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz"
    }
  }
}</code></pre>
<h2 id="limitations">Limitations</h2>
<ul>
<li><strong>Hosted service options are global:</strong> <code>QuartzHostedServiceOptions</code> (such as <code>WaitForJobsToComplete</code>, <code>StartDelay</code>, <code>AwaitApplicationStarted</code>) apply to all schedulers.</li>
<li><strong>Job types are shared:</strong> job classes are resolved from the shared DI container, so one job type can be used by several schedulers.</li>
<li><strong>Scheduler names must be unique:</strong> each <code>AddQuartz(name, ...)</code> call needs a distinct name.</li>
</ul>
<h2 id="see-also">See Also</h2>
<p>A scheduler per tenant is one of three ways to partition tenants.</p>
<ul>
<li><a href="#/quartz-3.x/multi-tenancy">Multi-Tenancy</a>: the three separations 3.x offers, and their limits</li>
<li><a href="#/tenancy-patterns">Tenancy Patterns</a>: how other schedulers partition tenants, and how to choose</li>
</ul>
`
})
