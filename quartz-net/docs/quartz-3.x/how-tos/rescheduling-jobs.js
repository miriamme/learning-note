// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/how-tos/rescheduling-jobs", {
  ko: `<p>일회성에 대한 재개념</p>
<h2 id="manually-retry">수동으로 재량</h2>
<p><code>IJob</code> 실행을 멈춰서 예외가 멈춰서 그 일정에 트리거가 남아 있다. 어떤 방법든지 당신의 체계를 적응시키는 것에 의하여 일을 재개했다.</p>
<p>Quartz는 작업이 내장 될 수 없을 때 <code>Error</code> 상태에 트리거를 설정하거나 3.22.4 이후, 실행가 <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures">quartz.jobStore.maxConsecutiveFireFailures</a> 번 연속 실패. <code>IScheduler.ResetTriggerFromErrorState</code>는 다시 가져옵니다.</p>
<h2 id="using-jobexecutionexception"><code>JobExecutionException</code>을 사용하여</h2>
<p><code>JobExecutionException</code>은 즉시 재난을 통제합니다.</p>
<pre data-lang="csharp"><code>public async Task Execute(IJobExecutionContext context)
{
    try 
    {
        // do work
    } catch (Exception ex)
    {
        throw new JobExecutionException(ex, refireImmediately: true)
        {
            UnscheduleFiringTrigger = true,
            UnscheduleAllTriggers = true
        };
    }
}</code></pre>
<h2 id="polly-retries">Polly Retries</h2>
<p>작업의 작업을 재시행하려면 <a href="https://github.com/App-vNext/Polly">Polly</a> 재시행 정책에 포장하십시오. Long-running Polly retries는 작업 슬롯을 잡고 있으므로 스케줄러는 다른 작업을 수행 할 수 있습니다.</p>
<h2 id="self-rescheduling">자기 재조합 설명</h2>
<p>작업이 대기 할 필요가 있다면 5 분, <code>IJobExecutionContext</code>의 스케줄러를 통해 재개하고 일반적으로 종료하십시오.</p>
<pre data-lang="csharp"><code>public async Task Execute(IJobExecutionContext context)
{
    // something happens, that tells you to delay the processing
    // like getting an HTTP 429 - Too Many requests
    var oldTrigger = context.Trigger;
    var newTrigger = TriggerBuilder.Create()
        .ForJob(context.JobDetail)
        .WithIdentity($"{oldTrigger.Key.Name}-retry", oldTrigger.Key.Group)
        .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
        .Build();
    await context.Scheduler.ScheduleJob(newTrigger);
}</code></pre>
<h2 id="self-descheduling">자기 분리 설명</h2>
<p>5 분마다 일을 실행 (또는 다른 적당한 교양) 그리고 그것은 성공 후에 자체를 펼치지 않았습니다. 이것은 이유가 더 쉽습니다, 하지만 작업은 여전히 다운스트림 서비스를 호출 할 수 있습니다.</p>
<pre data-lang="csharp"><code>public async Task Execute(IJobExecutionContext context)
{
    // work succeeds
    if(success)
    {
        await context.Scheduler.UnscheduleJob(context.Trigger.Key);
    }
}</code></pre>
<hr/>
<p><code>GitHub</code> 토론 <a href="https://github.com/quartznet/quartznet/discussions/2073">↗ GitHub의 토론</a></p>
`,
  en: `<p>Ways to reschedule a job.</p>
<h2 id="manually-retry">Manually Retry</h2>
<p>An unhandled exception escaping a running <code>IJob</code> ends that firing, and the trigger stays on its schedule. Reschedule the job by whatever method suits your system.</p>
<p>Quartz sets a trigger to the <code>Error</code> state only when its job cannot be built, or, since 3.22.4, when its fire fails <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures"><code>quartz.jobStore.maxConsecutiveFireFailures</code></a> times in a row. <code>IScheduler.ResetTriggerFromErrorState</code> brings it back.</p>
<h2 id="using-jobexecutionexception">Using JobExecutionException</h2>
<p><code>JobExecutionException</code> controls whether the job refires immediately.</p>
<pre data-lang="csharp"><code>public async Task Execute(IJobExecutionContext context)
{
    try 
    {
        // do work
    } catch (Exception ex)
    {
        throw new JobExecutionException(ex, refireImmediately: true)
        {
            UnscheduleFiringTrigger = true,
            UnscheduleAllTriggers = true
        };
    }
}</code></pre>
<h2 id="polly-retries">Polly Retries</h2>
<p>To retry the job's work, wrap it in a <a href="https://github.com/App-vNext/Polly">Polly</a> retry policy. Long-running Polly retries hold a job slot, so the scheduler can do less other work.</p>
<h2 id="self-rescheduling">Self-Rescheduling</h2>
<p>If the job needs to wait, say 5 minutes, reschedule it through the scheduler on <code>IJobExecutionContext</code> and let it exit normally.</p>
<pre data-lang="csharp"><code>public async Task Execute(IJobExecutionContext context)
{
    // something happens, that tells you to delay the processing
    // like getting an HTTP 429 - Too Many requests
    var oldTrigger = context.Trigger;
    var newTrigger = TriggerBuilder.Create()
        .ForJob(context.JobDetail)
        .WithIdentity($"{oldTrigger.Key.Name}-retry", oldTrigger.Key.Group)
        .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
        .Build();
    await context.Scheduler.ScheduleJob(newTrigger);
}</code></pre>
<h2 id="self-descheduling">Self-Descheduling</h2>
<p>Run the job every 5 minutes (or another suitable cadence) and have it unschedule itself after it succeeds. This is easier to reason about, but the job may still be calling the downstream services.</p>
<pre data-lang="csharp"><code>public async Task Execute(IJobExecutionContext context)
{
    // work succeeds
    if(success)
    {
        await context.Scheduler.UnscheduleJob(context.Trigger.Key);
    }
}</code></pre>
<hr/>
<p><a href="https://github.com/quartznet/quartznet/discussions/2073">GitHub Discussion</a></p>
`
})
