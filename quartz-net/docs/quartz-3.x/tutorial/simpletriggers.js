// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/simpletriggers", {
  ko: `<p><code>SimpleTrigger</code>을 사용하여 특정 순간에 한 번 작업을 정확하게 수행하거나 특정 순간에 반복적으로 고정 간격으로 작업을 수행하십시오. 예를 들어 : 정확히 실행 11 : 23 : 54 AM 1 월 13, 2005, 그 다음 5 번, 10 초.</p>
<p><code>SimpleTrigger</code>에는 시작 시간, 끝 시간, 반복 조사 및 반복 간격이 있습니다:</p>
<ul>
<li>반복 조사는 0, 긍정적인 정수, 또는 일정한 <code>SimpleTrigger.RepeatIndefinitely</code>일 수 있습니다.</li>
<li>반복 간격은 <code>TimeSpan.Zero</code> 또는 긍정적인 TimeSpan이어야 합니다. 0의 간격으로, 'repeat count' 발포는 동시적으로 발생합니다 (또는 스케줄러 관리로 닫아).</li>
<li><code>EndTimeUtc</code>, 설정하면 반복 수를 덮습니다. 공격을 위해 모든 10 초마다 주어진 순간까지 실행를 발생, 최종 시간 설정 및 반복의 <code>RepeatIndefinitely</code> 대신 반복의 수. (큰 반복은 최종 시간 전에 실행를 초과하는 것을 확인합니다.)</li>
</ul>
<p><code>DateTime</code> 클래스는 startTimeUtc (또는 endTimeUtc)에 대한 실행 시간을 계산하는 데 도움이됩니다.</p>
<p><code>SimpleTrigger</code> 인스턴스를 <code>TriggerBuilder</code> (트리거의 주요 속성) 및 <code>WithSimpleSchedule</code> 확장 방법 (<code>SimpleTrigger</code>- 별 속성)로 빌드하십시오.</p>
<p><strong>시간에 특정 순간에 대한 트리거를 구축, 반복없이:</strong></p>
<pre data-lang="csharp"><code>// trigger builder creates simple trigger by default, actually an ITrigger is returned
ISimpleTrigger trigger = (ISimpleTrigger) TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartAt(myStartTime) // some Date 
    .ForJob("job1", "group1") // identify job with name, group strings
    .Build();</code></pre>
<p><strong>시간에 특정 순간에 대한 트리거를 구축, 다음 10 초마다 반복 10 시간:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .StartAt(myTimeToStartFiring) // if a start time is not given (if this line were omitted), "now" is implied
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(10)
        .WithRepeatCount(10)) // note that 10 repeats will give a total of 11 firings
    .ForJob(myJob) // identify job with handle to its JobDetail itself                   
    .Build();
</code></pre>
<p><strong>한 번 실행을 던지는 트리거를 구축, 미래에 5 분 :</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger5", "group1")
    .StartAt(DateBuilder.FutureDate(5, IntervalUnit.Minute)) // use DateBuilder to create a date in the future
    .ForJob(myJobKey) // identify job with its JobKey
    .Build();</code></pre>
<p><strong>지금 실행을 낼 트리거를 구축, 다음 5 분마다 반복, 시간까지 22:00:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever())
    .EndAt(DateBuilder.DateOf(22, 0, 0))
    .Build();</code></pre>
<p><strong>다음 시간의 상단에 실행을 것이다 트리거를 구축, 다음 각 2 시간 반복, 영원히:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger8") // because group is not specified, "trigger8" will be in the default group
    .StartAt(DateBuilder.EvenHourDate(null)) // get the next even-hour (minutes and seconds zero ("00:00"))
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInHours(2)
        .RepeatForever())
    // note that in this example, 'forJob(..)' is not called 
    //  - which is valid if the trigger is passed to the scheduler along with the job  
    .Build();

await scheduler.scheduleJob(trigger, job);</code></pre>
<p><code>TriggerBuilder</code>과 <code>WithSimpleSchedule</code> 확장 방법은 이러한 예시보다 더 많은 옵션이 있습니다.</p>
<h2 id="simpletrigger-misfire-instructions"><code>SimpleTrigger</code>의 실행 누락 처리 지침</h2>
<p>이 지침은 <code>Quartz.NET</code>에게 SimpleTrigger misfires가 될 때해야 할 것을 말합니다 (무화를위한 Triggers에 대해 더 자세히 알아보십시오). <code>MisfirePolicy.SimpleTrigger</code>에 대한 일정이며 API 문서는 각 것을 설명합니다. <a href="#/quartz-3.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></p>
<p><code>SimpleTrigger</code>의 Misfire Instruction Constants</p>
<ul>
<li><code>MisfireInstruction.IgnoreMisfirePolicy</code></li>
<li><code>MisfirePolicy.SimpleTrigger.FireNow</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNowWithExistingRepeatCount</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNowWithRemainingRepeatCount</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNextWithRemainingCount</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNextWithExistingCount</code></li>
</ul>
<p>모든 트리거 유형에는 <code>MisfirePolicy.SmartPolicy</code>, 기본이 있습니다. SimpleTrigger는 트리거의 구성과 상태에 따라 불 지침 중 하나를 선택합니다. <code>SimpleTrigger.UpdateAfterMisfire()</code>의 문서는 세부 사항이 있습니다.</p>
<p>간단한 일정의 일부로 불 명령을 설정합니다 (<code>SimpleSchedulerBuilder</code>) :</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever()
        .WithMisfireHandlingInstructionNextWithExistingCount())
    .Build();</code></pre>
`,
  en: `<p>Use SimpleTrigger to execute a job exactly once at a specific moment, or at a specific moment and then repeatedly at a fixed interval. For example: fire at exactly 11:23:54 AM on January 13, 2005, then five more times, every ten seconds.</p>
<p>A SimpleTrigger has a start time, an end time, a repeat count and a repeat interval:</p>
<ul>
<li>The repeat count can be zero, a positive integer, or the constant <code>SimpleTrigger.RepeatIndefinitely</code>.</li>
<li>The repeat interval must be <code>TimeSpan.Zero</code> or a positive TimeSpan. With an interval of zero, the 'repeat count' firings happen concurrently (or as close to it as the scheduler manages).</li>
<li><code>EndTimeUtc</code>, if set, overrides the repeat count. For a trigger that fires every 10 seconds until a given moment, set the end time and a repeat count of RepeatIndefinitely instead of computing the number of repeats. (A huge repeat count sure to exceed the firings before the end time also works.)</li>
</ul>
<p>The <code>DateTime</code> class helps compute fire times for the startTimeUtc (or endTimeUtc) you want.</p>
<p>Build SimpleTrigger instances with <code>TriggerBuilder</code> (the trigger's main properties) and the <code>WithSimpleSchedule</code> extension method (the SimpleTrigger-specific properties).</p>
<p><strong>Build a trigger for a specific moment in time, with no repeats:</strong></p>
<pre data-lang="csharp"><code>// trigger builder creates simple trigger by default, actually an ITrigger is returned
ISimpleTrigger trigger = (ISimpleTrigger) TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartAt(myStartTime) // some Date 
    .ForJob("job1", "group1") // identify job with name, group strings
    .Build();</code></pre>
<p><strong>Build a trigger for a specific moment in time, then repeating every ten seconds ten times:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .StartAt(myTimeToStartFiring) // if a start time is not given (if this line were omitted), "now" is implied
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(10)
        .WithRepeatCount(10)) // note that 10 repeats will give a total of 11 firings
    .ForJob(myJob) // identify job with handle to its JobDetail itself                   
    .Build();
</code></pre>
<p><strong>Build a trigger that will fire once, five minutes in the future:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger5", "group1")
    .StartAt(DateBuilder.FutureDate(5, IntervalUnit.Minute)) // use DateBuilder to create a date in the future
    .ForJob(myJobKey) // identify job with its JobKey
    .Build();</code></pre>
<p><strong>Build a trigger that will fire now, then repeat every five minutes, until the hour 22:00:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever())
    .EndAt(DateBuilder.DateOf(22, 0, 0))
    .Build();</code></pre>
<p><strong>Build a trigger that will fire at the top of the next hour, then repeat every 2 hours, forever:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger8") // because group is not specified, "trigger8" will be in the default group
    .StartAt(DateBuilder.EvenHourDate(null)) // get the next even-hour (minutes and seconds zero ("00:00"))
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInHours(2)
        .RepeatForever())
    // note that in this example, 'forJob(..)' is not called 
    //  - which is valid if the trigger is passed to the scheduler along with the job  
    .Build();

await scheduler.scheduleJob(trigger, job);</code></pre>
<p><code>TriggerBuilder</code> and its <code>WithSimpleSchedule</code> extension method have more options than these examples show.</p>
<h2 id="simpletrigger-misfire-instructions">SimpleTrigger Misfire Instructions</h2>
<p>These instructions tell Quartz.NET what to do when a SimpleTrigger misfires (see <a href="#/quartz-3.x/tutorial/more-about-triggers">More About Triggers</a> for misfires). They are constants on <code>MisfirePolicy.SimpleTrigger</code>, and their API documentation describes each one:</p>
<p><strong>Misfire Instruction Constants for SimpleTrigger</strong></p>
<ul>
<li><code>MisfireInstruction.IgnoreMisfirePolicy</code></li>
<li><code>MisfirePolicy.SimpleTrigger.FireNow</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNowWithExistingRepeatCount</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNowWithRemainingRepeatCount</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNextWithRemainingCount</code></li>
<li><code>MisfirePolicy.SimpleTrigger.RescheduleNextWithExistingCount</code></li>
</ul>
<p>Every trigger type also has <code>MisfirePolicy.SmartPolicy</code>, the default. With it, SimpleTrigger chooses among its misfire instructions based on the trigger's configuration and state; the documentation of <code>SimpleTrigger.UpdateAfterMisfire()</code> has the details.</p>
<p>Set the misfire instruction as part of the simple schedule (via SimpleSchedulerBuilder):</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever()
        .WithMisfireHandlingInstructionNextWithExistingCount())
    .Build();</code></pre>
`
})
