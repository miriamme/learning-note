// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/microsoft-di-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.DependencyInjection">Quartz.Extensions.DependencyInjection</a>는 Microsoft Dependency 주입을 가진 Quartz를 통합합니다. <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection">↗ Microsoft Dependency Injection</a></p>
<blockquote>
<p><strong>TIP</strong> Quartz 3.1 이상 필요.</p>
</blockquote>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Extensions.DependencyInjection</code></pre>
<h2 id="using">사용</h2>
<p><code>IServiceCollection</code>의 <code>AddQuartz</code> 확장 메소드를 호출합니다. 그것은 강하게 유형의 API에서 구성 속성을 감싸줍니다. <code>appsettings.json</code>의 Quartz 섹션에서 속성을 설정할 수 있습니다. <a href="#/quartz-3.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<blockquote>
<p><code>AddOptions</code> 또는 <code>Configure</code>로 <code>QuartzOptions</code>에 섹션을 삽입하면이 예에서. <a href="https://github.com/quartznet/quartznet/blob/a4511ef0703206cf483c6331d5b2ac7fb69d26d3/src/Quartz.Examples.AspNetCore/Startup.cs#L71">↗ this example</a></p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> <a href="#/quartz-3.x/packages/hosted-services-integration">Quartz.Extensions.Hosting</a>은 스케줄러를 시작하고 중지하는 배경 서비스를 추가합니다.</p>
<p>하나의 애플리케이션에 여러 독립적 인 스케줄러를 들어, 여러 스케줄러를 참조하십시오. <a href="#/quartz-3.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></p>
</blockquote>
<p><strong>appsettings.json 예제</strong></p>
<pre data-lang="json"><code>{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft": "Warning",
      "Microsoft.Hosting.Lifetime": "Information"
    }
  },
  "Quartz": {
    "quartz.scheduler.instanceName": "Quartz ASP.NET Core Sample Scheduler"
  }
}</code></pre>
<h2 id="di-aware-job-factories">DI aware 작업 공장</h2>
<p>Quartz에는 <code>UseMicrosoftDependencyInjectionJobFactory</code> 또는 <code>UseMicrosoftDependencyInjectionScopedJobFactory</code> (deprecated)로 설정된 두 개의 내장 작업 공장이 있습니다.</p>
<blockquote>
<p><code>Quartz.NET</code> 3.3.2부터 기본 작업 공장은 범위 작업 만 생산; <code>UseMicrosoftDependencyInjectionJobFactory</code> 또는 <code>UseMicrosoftDependencyInjectionScopedJobFactory</code>를 더 이상 사용하지 마십시오.</p>
</blockquote>
<h3 id="job-instance-construction">작업 인스턴스 건설</h3>
<p>Quartz는 컨테이너에서 작업의 유형을 해결합니다. 명시적 등록 없이 <code>ActivatorUtilities</code>과 함께 작업을 구성하고, 생성자를 통해 의존성을 주입합니다. 작업은 하나의 공공 건설자만 있어야 합니다.</p>
<h3 id="failing-fast-when-job-dependencies-cannot-be-resolved">작업의 의존이 해결 될 수 있을 때 빠른 문제</h3>
<p><code>AddJob&lt;T&gt;()</code>은 컨테이너로 작업 유형을 등록하지 않습니다. 스케줄러에 대해서만 설명합니다. 따라서 <code>ValidateOnBuild</code>는, 호스트가 개발 환경에서 기본적으로 활성화 할 수 있도록 작업의 생성자가 만족 할 수 있다는 것을 결코 검사하지 않습니다.</p>
<p>불연성 의존도는 재시작에 실패한 후, 작업을 즉시하는 실패로 실패합니다. 작업이 결코 실행되지 않으며, <code>IScheduler.ResetTriggerFromErrorState</code>가 호출 될 때까지 <code>TriggerState.Error</code>로 이동하는 모든 트리거가 호출됩니다.</p>
<p>작업 유형 등록을 명시적으로 그래서 시작 검증은 그들을 커버:</p>
<pre data-lang="csharp"><code>services.AddScoped&lt;SendReportsJob&gt;();   // now ValidateOnBuild checks its constructor

services.AddQuartz(q =&gt;
{
    q.AddJob&lt;SendReportsJob&gt;(j =&gt; j.WithIdentity("send-reports"));
});</code></pre>
<p>대신 실행 시간에 이러한 실패에 반응하려면, 예를 들어 어떤 일이 계획된 작업을 실패, <code>ISchedulerListener.SchedulerError</code>을 처리. 트리거, 일 및 실행 인스턴스를 naming <code>JobInstantiationException</code>를받습니다.</p>
<pre data-lang="csharp"><code>public class InstantiationFailureListener : SchedulerListenerSupport
{
    public override Task SchedulerError(string msg, SchedulerException cause, CancellationToken cancellationToken = default)
    {
        if (cause is JobInstantiationException failure)
        {
            logger.LogError(failure, "Job {Job} could not be built for trigger {Trigger}, fire {FireInstanceId}",
                failure.JobDetail.Key, failure.Trigger.Key, failure.FireInstanceId);
        }

        return Task.CompletedTask;
    }
}</code></pre>
<p>건설 자체에 참여하려면 실패를 기록하거나 상황에 추가 할 예를 들어 <code>MicrosoftDependencyInjectionJobFactory</code> 및 <code>InstantiateJob</code>를 무시합니다. <code>TriggerFiredBundle</code>는 트리거, 작업 세부 사항 및 <code>bundle.Trigger.FireInstanceId</code>를 운반합니다.</p>
<h3 id="persistent-job-stores">Persistent 작업 저장소</h3>
<p>모든 애플리케이션은 시작 및 일정을 평가, 스케줄링 구성은 데이터베이스에 대해 확인 및 업데이트.</p>
<blockquote class="warn">
<p>지속 가능한 작업 저장소와 함께, 항상 당신의 작업과 트리거 이름을, 그래서 존재 체크는 데이터베이스에서 이미 데이터를 일치.</p>
<p>명시된 정체 없이 구성된 작업과 트리거는 각 시간마다 다른 생성된 이름을 얻고, 구성이 평가됩니다. omitted 그룹은 매번 동일한 기본 그룹을 가져옵니다.</p>
</blockquote>
<p><strong>example Startup.ConfigureServices 구성</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    // base configuration from appsettings.json
    services.Configure&lt;QuartzOptions&gt;(Configuration.GetSection("Quartz"));

    // if you are using persistent job store, you might want to alter some options
    services.Configure&lt;QuartzOptions&gt;(options =&gt;
    {
        options.Scheduling.IgnoreDuplicates = true; // default: false
        options.Scheduling.OverWriteExistingData = true; // default: true
    });

    services.AddQuartz(q =&gt;
    {
        // handy when part of cluster or you want to otherwise identify multiple schedulers
        q.SchedulerId = "Scheduler-Core";

        // we take this from appsettings.json, just show it's possible
        // q.SchedulerName = "Quartz ASP.NET Core Sample Scheduler";

        // these are the defaults
        q.UseSimpleTypeLoader();
        q.UseInMemoryStore();
        q.UseDefaultThreadPool(tp =&gt;
        {
            tp.MaxConcurrency = 10;
        });

        // quickest way to create a job with single trigger is to use ScheduleJob
        // (requires version 3.2)
        q.ScheduleJob&lt;ExampleJob&gt;(trigger =&gt; trigger
            .WithIdentity("Combined Configuration Trigger")
            .StartAt(DateBuilder.EvenSecondDate(DateTimeOffset.UtcNow.AddSeconds(7)))
            .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
            .WithDescription("my awesome trigger configured for a job with single call")
        );

        // you can also configure individual jobs and triggers with code
        // this allows you to associated multiple triggers with same job
        // (if you want to have different job data map per trigger for example)
        q.AddJob&lt;ExampleJob&gt;(j =&gt; j
            .StoreDurably() // we need to store durably if no trigger is associated
            .WithDescription("my awesome job")
        );

        // here's a known job for triggers
        var jobKey = new JobKey("awesome job", "awesome group");
        q.AddJob&lt;ExampleJob&gt;(jobKey, j =&gt; j
            .WithDescription("my awesome job")
        );

        q.AddTrigger(t =&gt; t
            .WithIdentity("Simple Trigger")
            .ForJob(jobKey)
            .StartNow()
            .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(10)).RepeatForever())
            .WithDescription("my awesome simple trigger")
        );

        q.AddTrigger(t =&gt; t
            .WithIdentity("Cron Trigger")
            .ForJob(jobKey)
            .StartAt(DateBuilder.EvenSecondDate(DateTimeOffset.UtcNow.AddSeconds(3)))
            .WithCronSchedule("0/3 * * * * ?")
            .WithDescription("my awesome cron trigger")
        );

        // use H (hash) to spread trigger fire times based on trigger identity
        q.AddTrigger(t =&gt; t
            .WithIdentity("Spread Cron Trigger")
            .ForJob(jobKey)
            .WithCronSchedule("H * * * * ?")
            .WithDescription("fires once per minute at a hash-derived second")
        );

        // you can add calendars too (requires version 3.2)
        const string calendarName = "myHolidayCalendar";
        q.AddCalendar&lt;HolidayCalendar&gt;(
            name: calendarName,
            replace: true,
            updateTriggers: true,
            x =&gt; x.AddExcludedDate(new DateTime(2020, 5, 15))
        );

        q.AddTrigger(t =&gt; t
            .WithIdentity("Daily Trigger")
            .ForJob(jobKey)
            .StartAt(DateBuilder.EvenSecondDate(DateTimeOffset.UtcNow.AddSeconds(5)))
            .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
            .WithDescription("my awesome daily time interval trigger")
            .ModifiedByCalendar(calendarName)
        );

        // also add XML configuration and poll it for changes
        q.UseXmlSchedulingConfiguration(x =&gt;
        {
            x.Files = new[] { "~/quartz_jobs.config" };
            x.ScanInterval = TimeSpan.FromSeconds(2);
            x.FailOnFileNotFound = true;
            x.FailOnSchedulingError = true;
        });

        // convert time zones using converter that can handle Windows/Linux differences
        q.UseTimeZoneConverter();

        // auto-interrupt long-running job
        q.UseJobAutoInterrupt(options =&gt;
        {
            // this is the default
            options.DefaultMaxRunTime = TimeSpan.FromMinutes(5);
        });
        q.ScheduleJob&lt;SlowJob&gt;(
            triggerConfigurator =&gt; triggerConfigurator
                .WithIdentity("slowJobTrigger")
                .StartNow()
                .WithSimpleSchedule(x =&gt; x.WithIntervalInSeconds(5).RepeatForever()),
            jobConfigurator =&gt; jobConfigurator
                .WithIdentity("slowJob")
                .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyAutoInterruptable, true)
                // allow only five seconds for this job, overriding default configuration
                .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyMaxRunTime, TimeSpan.FromSeconds(5).TotalMilliseconds.ToString(CultureInfo.InvariantCulture)));

        // add some listeners
        q.AddSchedulerListener&lt;SampleSchedulerListener&gt;();
        q.AddJobListener&lt;SampleJobListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals(jobKey.Group));
        q.AddTriggerListener&lt;SampleTriggerListener&gt;();

        // example of persistent job store using JSON serializer as an example
        /*
        q.UsePersistentStore(s =&gt;
        {
            s.PerformSchemaValidation = true; // default
            s.UseProperties = true; // preferred, but not default
            s.RetryInterval = TimeSpan.FromSeconds(15);
            s.UseSqlServer(sqlServer =&gt;
            {
                sqlServer.ConnectionString = "some connection string";
                // this is the default
                sqlServer.TablePrefix = "QRTZ_";
            });
            s.UseJsonSerializer();
            s.UseClustering(c =&gt;
            {
                c.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
                c.CheckinInterval = TimeSpan.FromSeconds(10);
            });
        });
        */
    });

 // we can use options pattern to support hooking your own configuration
 // because we don't use service registration api,
 // we need to manually ensure the job is present in DI
 services.AddTransient&lt;ExampleJob&gt;();

 services.Configure&lt;SampleOptions&gt;(Configuration.GetSection("Sample"));
 services.AddOptions&lt;QuartzOptions&gt;()
  .Configure&lt;IOptions&lt;SampleOptions&gt;&gt;((options, dep) =&gt;
  {
   if (!string.IsNullOrWhiteSpace(dep.Value.CronSchedule))
   {
    var jobKey = new JobKey("options-custom-job", "custom");
    options.AddJob&lt;ExampleJob&gt;(j =&gt; j.WithIdentity(jobKey));
    options.AddTrigger(trigger =&gt; trigger
     .WithIdentity("options-custom-trigger", "custom")
     .ForJob(jobKey)
     .WithCronSchedule(dep.Value.CronSchedule));
   }
  });

    // Quartz.Extensions.Hosting allows you to fire background service that handles scheduler lifecycle
    services.AddQuartzHostedService(options =&gt;
    {
        // when shutting down we want jobs to complete gracefully
        options.WaitForJobsToComplete = true;
    });
}</code></pre>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.DependencyInjection">Quartz.Extensions.DependencyInjection</a>
integrates Quartz with <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection">Microsoft Dependency Injection</a>.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz 3.1 or later required.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Extensions.DependencyInjection</code></pre>
<h2 id="using">Using</h2>
<p>Call the <code>AddQuartz</code> extension method on <code>IServiceCollection</code>. It wraps the <a href="#/quartz-3.x/configuration/reference">configuration properties</a> in a strongly-typed API. You can also set properties in the <code>Quartz</code> section of <code>appsettings.json</code>.</p>
<blockquote>
<p><strong>TIP</strong> 
Bind the section to <code>QuartzOptions</code> yourself with <code>AddOptions</code> or <code>Configure</code>, as in <a href="https://github.com/quartznet/quartznet/blob/a4511ef0703206cf483c6331d5b2ac7fb69d26d3/src/Quartz.Examples.AspNetCore/Startup.cs#L71">this example</a>.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong>
<a href="#/quartz-3.x/packages/hosted-services-integration">Quartz.Extensions.Hosting</a> adds a background service that starts and stops the scheduler.</p>
<p>For several independent schedulers in one application, see <a href="#/quartz-3.x/packages/multiple-schedulers">Multiple Schedulers</a>.</p>
</blockquote>
<p><strong>Example appsettings.json</strong></p>
<pre data-lang="json"><code>{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft": "Warning",
      "Microsoft.Hosting.Lifetime": "Information"
    }
  },
  "Quartz": {
    "quartz.scheduler.instanceName": "Quartz ASP.NET Core Sample Scheduler"
  }
}</code></pre>
<h2 id="di-aware-job-factories">DI aware job factories</h2>
<p>Quartz has two built-in job factories, set with <code>UseMicrosoftDependencyInjectionJobFactory</code> or <code>UseMicrosoftDependencyInjectionScopedJobFactory</code> (deprecated).</p>
<blockquote>
<p><strong>TIP</strong> 
Since Quartz.NET 3.3.2 the default job factory produces only scoped jobs; do not use <code>UseMicrosoftDependencyInjectionJobFactory</code> or <code>UseMicrosoftDependencyInjectionScopedJobFactory</code> any more.</p>
</blockquote>
<h3 id="job-instance-construction">Job instance construction</h3>
<p>Quartz resolves the job's type from the container. Without an explicit registration, it constructs the job with <code>ActivatorUtilities</code>, injecting dependencies through the constructor. A job should have only one public constructor.</p>
<h3 id="failing-fast-when-job-dependencies-cannot-be-resolved">Failing fast when job dependencies cannot be resolved</h3>
<p><code>AddJob&lt;T&gt;()</code> does <strong>not</strong> register the job type with the container; it only describes the job to the
scheduler. So <code>ValidateOnBuild</code>, which the host enables by default in the Development environment,
never checks that the job's constructor can be satisfied.</p>
<p>An unresolvable dependency then fails at fire time, not at startup, as a failure to instantiate the
job. The job never runs, and every trigger of that job moves to <code>TriggerState.Error</code> until
<code>IScheduler.ResetTriggerFromErrorState</code> is called.</p>
<p>Register your job types explicitly so startup validation covers them:</p>
<pre data-lang="csharp"><code>services.AddScoped&lt;SendReportsJob&gt;();   // now ValidateOnBuild checks its constructor

services.AddQuartz(q =&gt;
{
    q.AddJob&lt;SendReportsJob&gt;(j =&gt; j.WithIdentity("send-reports"));
});</code></pre>
<p>To react to such a failure at fire time instead, for example to fail whatever scheduled the work,
handle <code>ISchedulerListener.SchedulerError</code>. It receives a <code>JobInstantiationException</code> naming the
trigger, the job and the fire instance:</p>
<pre data-lang="csharp"><code>public class InstantiationFailureListener : SchedulerListenerSupport
{
    public override Task SchedulerError(string msg, SchedulerException cause, CancellationToken cancellationToken = default)
    {
        if (cause is JobInstantiationException failure)
        {
            logger.LogError(failure, "Job {Job} could not be built for trigger {Trigger}, fire {FireInstanceId}",
                failure.JobDetail.Key, failure.Trigger.Key, failure.FireInstanceId);
        }

        return Task.CompletedTask;
    }
}</code></pre>
<p>To take part in construction itself, for example to record the failure or add context to it, derive
from <code>MicrosoftDependencyInjectionJobFactory</code> and override <code>InstantiateJob</code>. Its <code>TriggerFiredBundle</code>
carries the trigger, the job detail and <code>bundle.Trigger.FireInstanceId</code>.</p>
<h3 id="persistent-job-stores">Persistent job stores</h3>
<p>Every time your application starts and evaluates the schedule, the scheduling configuration is checked against the database and updated.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
With a persistent job store, always name your jobs and triggers, so that existence checks match the data already in your database.</p>
<p>Jobs and triggers configured without an explicit identity get a different generated name each time the configuration is evaluated. An omitted group gets the same default group every time.</p>
</blockquote>
<p><strong>Example Startup.ConfigureServices configuration</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    // base configuration from appsettings.json
    services.Configure&lt;QuartzOptions&gt;(Configuration.GetSection("Quartz"));

    // if you are using persistent job store, you might want to alter some options
    services.Configure&lt;QuartzOptions&gt;(options =&gt;
    {
        options.Scheduling.IgnoreDuplicates = true; // default: false
        options.Scheduling.OverWriteExistingData = true; // default: true
    });

    services.AddQuartz(q =&gt;
    {
        // handy when part of cluster or you want to otherwise identify multiple schedulers
        q.SchedulerId = "Scheduler-Core";

        // we take this from appsettings.json, just show it's possible
        // q.SchedulerName = "Quartz ASP.NET Core Sample Scheduler";

        // these are the defaults
        q.UseSimpleTypeLoader();
        q.UseInMemoryStore();
        q.UseDefaultThreadPool(tp =&gt;
        {
            tp.MaxConcurrency = 10;
        });

        // quickest way to create a job with single trigger is to use ScheduleJob
        // (requires version 3.2)
        q.ScheduleJob&lt;ExampleJob&gt;(trigger =&gt; trigger
            .WithIdentity("Combined Configuration Trigger")
            .StartAt(DateBuilder.EvenSecondDate(DateTimeOffset.UtcNow.AddSeconds(7)))
            .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
            .WithDescription("my awesome trigger configured for a job with single call")
        );

        // you can also configure individual jobs and triggers with code
        // this allows you to associated multiple triggers with same job
        // (if you want to have different job data map per trigger for example)
        q.AddJob&lt;ExampleJob&gt;(j =&gt; j
            .StoreDurably() // we need to store durably if no trigger is associated
            .WithDescription("my awesome job")
        );

        // here's a known job for triggers
        var jobKey = new JobKey("awesome job", "awesome group");
        q.AddJob&lt;ExampleJob&gt;(jobKey, j =&gt; j
            .WithDescription("my awesome job")
        );

        q.AddTrigger(t =&gt; t
            .WithIdentity("Simple Trigger")
            .ForJob(jobKey)
            .StartNow()
            .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(10)).RepeatForever())
            .WithDescription("my awesome simple trigger")
        );

        q.AddTrigger(t =&gt; t
            .WithIdentity("Cron Trigger")
            .ForJob(jobKey)
            .StartAt(DateBuilder.EvenSecondDate(DateTimeOffset.UtcNow.AddSeconds(3)))
            .WithCronSchedule("0/3 * * * * ?")
            .WithDescription("my awesome cron trigger")
        );

        // use H (hash) to spread trigger fire times based on trigger identity
        q.AddTrigger(t =&gt; t
            .WithIdentity("Spread Cron Trigger")
            .ForJob(jobKey)
            .WithCronSchedule("H * * * * ?")
            .WithDescription("fires once per minute at a hash-derived second")
        );

        // you can add calendars too (requires version 3.2)
        const string calendarName = "myHolidayCalendar";
        q.AddCalendar&lt;HolidayCalendar&gt;(
            name: calendarName,
            replace: true,
            updateTriggers: true,
            x =&gt; x.AddExcludedDate(new DateTime(2020, 5, 15))
        );

        q.AddTrigger(t =&gt; t
            .WithIdentity("Daily Trigger")
            .ForJob(jobKey)
            .StartAt(DateBuilder.EvenSecondDate(DateTimeOffset.UtcNow.AddSeconds(5)))
            .WithDailyTimeIntervalSchedule(x =&gt; x.WithInterval(10, IntervalUnit.Second))
            .WithDescription("my awesome daily time interval trigger")
            .ModifiedByCalendar(calendarName)
        );

        // also add XML configuration and poll it for changes
        q.UseXmlSchedulingConfiguration(x =&gt;
        {
            x.Files = new[] { "~/quartz_jobs.config" };
            x.ScanInterval = TimeSpan.FromSeconds(2);
            x.FailOnFileNotFound = true;
            x.FailOnSchedulingError = true;
        });

        // convert time zones using converter that can handle Windows/Linux differences
        q.UseTimeZoneConverter();

        // auto-interrupt long-running job
        q.UseJobAutoInterrupt(options =&gt;
        {
            // this is the default
            options.DefaultMaxRunTime = TimeSpan.FromMinutes(5);
        });
        q.ScheduleJob&lt;SlowJob&gt;(
            triggerConfigurator =&gt; triggerConfigurator
                .WithIdentity("slowJobTrigger")
                .StartNow()
                .WithSimpleSchedule(x =&gt; x.WithIntervalInSeconds(5).RepeatForever()),
            jobConfigurator =&gt; jobConfigurator
                .WithIdentity("slowJob")
                .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyAutoInterruptable, true)
                // allow only five seconds for this job, overriding default configuration
                .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyMaxRunTime, TimeSpan.FromSeconds(5).TotalMilliseconds.ToString(CultureInfo.InvariantCulture)));

        // add some listeners
        q.AddSchedulerListener&lt;SampleSchedulerListener&gt;();
        q.AddJobListener&lt;SampleJobListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals(jobKey.Group));
        q.AddTriggerListener&lt;SampleTriggerListener&gt;();

        // example of persistent job store using JSON serializer as an example
        /*
        q.UsePersistentStore(s =&gt;
        {
            s.PerformSchemaValidation = true; // default
            s.UseProperties = true; // preferred, but not default
            s.RetryInterval = TimeSpan.FromSeconds(15);
            s.UseSqlServer(sqlServer =&gt;
            {
                sqlServer.ConnectionString = "some connection string";
                // this is the default
                sqlServer.TablePrefix = "QRTZ_";
            });
            s.UseJsonSerializer();
            s.UseClustering(c =&gt;
            {
                c.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
                c.CheckinInterval = TimeSpan.FromSeconds(10);
            });
        });
        */
    });

 // we can use options pattern to support hooking your own configuration
 // because we don't use service registration api,
 // we need to manually ensure the job is present in DI
 services.AddTransient&lt;ExampleJob&gt;();

 services.Configure&lt;SampleOptions&gt;(Configuration.GetSection("Sample"));
 services.AddOptions&lt;QuartzOptions&gt;()
  .Configure&lt;IOptions&lt;SampleOptions&gt;&gt;((options, dep) =&gt;
  {
   if (!string.IsNullOrWhiteSpace(dep.Value.CronSchedule))
   {
    var jobKey = new JobKey("options-custom-job", "custom");
    options.AddJob&lt;ExampleJob&gt;(j =&gt; j.WithIdentity(jobKey));
    options.AddTrigger(trigger =&gt; trigger
     .WithIdentity("options-custom-trigger", "custom")
     .ForJob(jobKey)
     .WithCronSchedule(dep.Value.CronSchedule));
   }
  });

    // Quartz.Extensions.Hosting allows you to fire background service that handles scheduler lifecycle
    services.AddQuartzHostedService(options =&gt;
    {
        // when shutting down we want jobs to complete gracefully
        options.WaitForJobsToComplete = true;
    });
}</code></pre>
`
})
