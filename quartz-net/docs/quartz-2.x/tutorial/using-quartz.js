// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/using-quartz", {
  ko: `<p>스케줄러를 사용할 수 있기 전에 즉시 (잘 짐작했습니까?)해야 합니다. 이것을하려면 ISchedulerFactory의 구현기를 사용합니다.</p>
<p>스케줄러가 즉시 진행되면, 시작될 수 있고, 대기 모드에 배치되고, 종료합니다. 스케줄러가 종료되면 재입력 없이 재시작할 수 없습니다. 트리거는 시퀀서가 시작될 때까지 (작업은 실행되지 않습니다)를 불지 않습니다. 또는 일시적으로는 일시적으로 사용됩니다.</p>
<p>코드의 빠른 스니펫, 즉 즉시 시작하고 스케줄러를 시작하고, 실행을위한 작업을 일정 :</p>
<p><strong>Quartz.NET을 사용하여</strong></p>
<pre data-lang="csharp"><code>    // construct a scheduler factory
    ISchedulerFactory schedFact = new StdSchedulerFactory();
    
    // get a scheduler
    IScheduler sched = schedFact.GetScheduler();
    sched.Start();
    
 // define the job and tie it to our HelloJob class
 IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
  .WithIdentity("myJob", "group1")
  .Build();

 // Trigger the job to run now, and then every 40 seconds
 ITrigger trigger = TriggerBuilder.Create()
      .WithIdentity("myTrigger", "group1")
      .StartNow()
      .WithSimpleSchedule(x =&gt; x
          .WithIntervalInSeconds(40)
          .RepeatForever())
      .Build();
   
    sched.ScheduleJob(job, trigger);</code></pre>
<p><code>Quartz.NET</code>과 함께 일하는 것은 오히려 간단합니다. 제 2과에서는 작업과 트리거의 빠른 개요를 제공하므로이 예제를 완전히 이해할 수 있습니다. <a href="#/quartz-2.x/tutorial/jobs-and-triggers">↗ 2강 · 작업과 트리거</a></p>
`,
  en: `<p>Before you can use the scheduler, it needs to be instantiated (who'd have guessed?).
To do this, you use an implementor of ISchedulerFactory.</p>
<p>Once a scheduler is instantiated, it can be started, placed in stand-by mode, and shutdown.
Note that once a scheduler is shutdown, it cannot be restarted without being re-instantiated.
Triggers do not fire (jobs do not execute) until the scheduler has been started, nor while it is
in the paused state.</p>
<p>Here's a quick snippet of code, that instantiates and starts a scheduler, and schedules a job for execution:</p>
<p><strong>Using Quartz.NET</strong></p>
<pre data-lang="csharp"><code>    // construct a scheduler factory
    ISchedulerFactory schedFact = new StdSchedulerFactory();
    
    // get a scheduler
    IScheduler sched = schedFact.GetScheduler();
    sched.Start();
    
 // define the job and tie it to our HelloJob class
 IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
  .WithIdentity("myJob", "group1")
  .Build();

 // Trigger the job to run now, and then every 40 seconds
 ITrigger trigger = TriggerBuilder.Create()
      .WithIdentity("myTrigger", "group1")
      .StartNow()
      .WithSimpleSchedule(x =&gt; x
          .WithIntervalInSeconds(40)
          .RepeatForever())
      .Build();
   
    sched.ScheduleJob(job, trigger);</code></pre>
<p>As you can see, working with Quartz.NET is rather simple. In <a href="#/quartz-2.x/tutorial/jobs-and-triggers">Lesson 2</a> we'll give a quick overview of Jobs and Triggers, so that you can more fully understand this example.</p>
`
})
