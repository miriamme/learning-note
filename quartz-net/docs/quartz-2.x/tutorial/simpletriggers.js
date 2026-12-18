// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/simpletriggers", {
  ko: `<p><code>SimpleTrigger</code>은 일정한 요구사항을 충족해야 합니다. 작업이 한 번에 특정한 순간에 실행해야 하는 경우, 또는 특정한 간격으로 반복하여 특정한 순간에 특정한 순간을 따라야 합니다. 또는 일반 영어, 당신이 트리거를 원하면 정확히 11 : 23 : 54 1 월 13, 2005에서 오전, 그리고 그 다음 5 번 더 불, 10 초.</p>
<p>이 설명으로 <code>SimpleTrigger</code>의 속성이 포함된다는 것을 발견 할 수 없습니다. 시작 시간 및 최종 시간, 반복 카운트 및 반복 간격. 이 모든 속성은 정확히 당신이 기대하는 것, 단 몇 가지 특별한 노트와 함께 최종 시간 속성.</p>
<p>반복 조사는 0, 긍정적인 정수, 또는 일정한 가치 <code>SimpleTrigger</code>.<code>RepeatIndefinitely</code>일 수 있습니다. 반복 간격 속성은 <code>TimeSpan</code>.Zero, 또는 긍정적인 <code>TimeSpan</code> 값이어야 합니다. 0의 반복 간격이 'repeat count'를 유발할 수 있는 트리거의 실행를 유발할 수 있습니다.</p>
<p><code>DateTime</code> 클래스에 이미 익숙하지 않은 경우, 당신은 당신이 만들려고하는 startTimeUtc (또는 endTimeUtc)에 따라 트리거 Fire-times를 컴퓨팅에 도움이 될 수 있습니다.</p>
<p><code>EndTimeUtc</code> 속성 (이 지정되면) 반복적인 수 속성을 무시합니다. 이 트리거를 만들려면, 당신은 시간이 지남에 따라 주어진 순간까지 10 초마다 불 같은 트리거를 만들 것을 권장합니다 - 오히려 시작 시간과 끝 시간 사이에 반복 할 때의 수를 계산하는 것보다, 당신은 단순히 최종 시간을 지정할 수 있으며 <code>RepeatIndefinitely</code>의 반복 카운트를 사용할 수 있습니다 (당신은 트리거가 실제로 실행보다 더 많은 것을 확실하게 몇 거대한 수의 반복 수를 지정할 수 있습니다).</p>
<p><code>SimpleTrigger</code> 인스턴스는 <strong>TriggerBuilder</strong>(tributer의 주요 속성) 및 <strong>WithSimpleSchedule</strong> 확장 방법(<code>SimpleTrigger</code>-specific 속성)을 사용하여 구축됩니다.</p>
<p><strong>시간에 특정 순간에 대한 트리거를 구축, 반복없이:</strong></p>
<pre data-lang="csharp"><code>// trigger builder creates simple trigger by default, actually an ITrigger is returned
ISimpleTrigger trigger = (ISimpleTrigger) TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartAt(myStartTime) // some Date 
    .ForJob("job1", "group1") // identify job with name, group strings
    .Build();</code></pre>
<p><strong>시간에 특정 순간에 대한 트리거를 구축, 다음 10 초마다 반복 10 시간:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .StartAt(myTimeToStartFiring) // if a start time is not given (if this line were omitted), "now" is implied
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(10)
        .WithRepeatCount(10)) // note that 10 repeats will give a total of 11 firings
    .ForJob(myJob) // identify job with handle to its JobDetail itself                   
    .Build();
</code></pre>
<p><strong>한 번 실행을 던지는 트리거를 구축, 미래에 5 분 :</strong></p>
<pre data-lang="csharp"><code>trigger = (ISimpleTrigger) TriggerBuilder.Create()
    .WithIdentity("trigger5", "group1")
    .StartAt(DateBuilder.FutureDate(5, IntervalUnit.Minute)) // use DateBuilder to create a date in the future
    .ForJob(myJobKey) // identify job with its JobKey
    .Build();</code></pre>
<p><strong>지금 실행을 낼 트리거를 구축, 다음 5 분마다 반복, 시간까지 22:00:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever())
    .EndAt(DateBuilder.DateOf(22, 0, 0))
    .Build();</code></pre>
<p><strong>다음 시간의 상단에 실행을 것이다 트리거를 구축, 다음 각 2 시간 반복, 영원히:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger8") // because group is not specified, "trigger8" will be in the default group
    .StartAt(DateBuilder.EvenHourDate(null)) // get the next even-hour (minutes and seconds zero ("00:00"))
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInHours(2)
        .RepeatForever())
    // note that in this example, 'forJob(..)' is not called 
    //  - which is valid if the trigger is passed to the scheduler along with the job  
    .Build();

scheduler.scheduleJob(trigger, job);</code></pre>
<p><strong>TriggerBuilder</strong>과 그 확장 방식 <strong>WithSimpleSchedule</strong>에 의해 정의된 언어의 모든 가능한 방법을 찾고 몇 시간 동안, 당신은 위의 예에서 설명되지 않은 경우 사용할 수 있는 옵션과 익숙해질 수 있습니다.</p>
<h2 id="simpletrigger-misfire-instructions"><code>SimpleTrigger</code>의 실행 누락 처리 지침</h2>
<p><code>SimpleTrigger</code>은 <code>Quartz.NET</code>를 알 수 있는 몇 가지 지침을 가지고 있는데, 이는 불이 발생했을 때 해야 합니다. (Misfire 상황은 이 튜토리얼의 Triggers 섹션에 소개되었습니다). 이 지침은 <code>MisfirePolicy</code>.<code>SimpleTrigger</code>의 상수로 정의됩니다 (API 문서를 포함하여 행동을 설명합니다). 이 지침은 다음과 같습니다 :</p>
<p><code>SimpleTrigger</code>의 Misfire Instruction Constants</p>
<ul>
<li>MisfireInstruction.IgnoreMisfirePolicy</li>
<li>MisfirePolicy.SimpleTrigger.FireNow</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithExistingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithRemainingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithRemainingCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithExistingCount</li>
</ul>
<p>모든 트리거가 사용 가능한 <code>MisfirePolicy</code>.<code>SmartPolicy</code> 명령어를 가지고 있는 이전 레슨에서 리콜해야 하며, 이 명령은 모든 트리거 유형에 대한 기본입니다.</p>
<p>'스마트 정책' 명령이 사용되는 경우 <code>SimpleTrigger</code> 동적으로 주어진 <code>SimpleTrigger</code> 인스턴스의 구성 및 상태에 따라 다양한 MISFIRE 지침을 선택합니다. <code>SimpleTrigger</code>.<code>UpdateAfterMisfire</code>() 메소드의 문서는 이 동적 동작의 정확한 세부 사항을 설명합니다.</p>
<p><code>SimpleTriggers</code>을 구축하면 간단한 일정의 일부로 misfire 명령을 지정합니다 (<code>SimpleSchedulerBuilder</code>) :</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever()
        .WithMisfireHandlingInstructionNextWithExistingCount())
    .Build();</code></pre>
`,
  en: `<p>SimpleTrigger should meet your scheduling needs if you need to have a job execute exactly once at a specific moment in time,
or at a specific moment in time followed by repeats at a specific interval. Or plainer English, if you want the trigger to
fire at exactly 11:23:54 AM on January 13, 2005, and then fire five more times, every ten seconds.</p>
<p>With this description, you may not find it surprising to find that the properties of a SimpleTrigger include: a start-time,
and end-time, a repeat count, and a repeat interval. All of these properties are exactly what you'd expect them to be, with
only a couple special notes related to the end-time property.</p>
<p>The repeat count can be zero, a positive integer, or the constant value SimpleTrigger.RepeatIndefinitely.
The repeat interval property must be TimeSpan.Zero, or a positive TimeSpan value.
Note that a repeat interval of zero will cause 'repeat count' firings of the trigger to happen concurrently
(or as close to concurrently as the scheduler can manage).</p>
<p>If you're not already familiar with the DateTime class, you may find it helpful for computing your trigger fire-times,
depending on the startTimeUtc (or endTimeUtc) that you're trying to create.</p>
<p>The EndTimeUtc property (if it is specified) over-rides the repeat count property. This can be useful if you wish to create a trigger
such as one that fires every 10 seconds until a given moment in time - rather than having to compute the number of times it would
repeat between the start-time and the end-time, you can simply specify the end-time and then use a repeat count of RepeatIndefinitely
(you could even specify a repeat count of some huge number that is sure to be more than the number of times the trigger will actually
fire before the end-time arrives).</p>
<p>SimpleTrigger instances are built using <strong>TriggerBuilder</strong> (for the trigger's main properties) and <strong>WithSimpleSchedule</strong> extension method (for the SimpleTrigger-specific properties).</p>
<p><strong>Build a trigger for a specific moment in time, with no repeats:</strong></p>
<pre data-lang="csharp"><code>// trigger builder creates simple trigger by default, actually an ITrigger is returned
ISimpleTrigger trigger = (ISimpleTrigger) TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartAt(myStartTime) // some Date 
    .ForJob("job1", "group1") // identify job with name, group strings
    .Build();</code></pre>
<p><strong>Build a trigger for a specific moment in time, then repeating every ten seconds ten times:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .StartAt(myTimeToStartFiring) // if a start time is not given (if this line were omitted), "now" is implied
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(10)
        .WithRepeatCount(10)) // note that 10 repeats will give a total of 11 firings
    .ForJob(myJob) // identify job with handle to its JobDetail itself                   
    .Build();
</code></pre>
<p><strong>Build a trigger that will fire once, five minutes in the future:</strong></p>
<pre data-lang="csharp"><code>trigger = (ISimpleTrigger) TriggerBuilder.Create()
    .WithIdentity("trigger5", "group1")
    .StartAt(DateBuilder.FutureDate(5, IntervalUnit.Minute)) // use DateBuilder to create a date in the future
    .ForJob(myJobKey) // identify job with its JobKey
    .Build();</code></pre>
<p><strong>Build a trigger that will fire now, then repeat every five minutes, until the hour 22:00:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever())
    .EndAt(DateBuilder.DateOf(22, 0, 0))
    .Build();</code></pre>
<p><strong>Build a trigger that will fire at the top of the next hour, then repeat every 2 hours, forever:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger8") // because group is not specified, "trigger8" will be in the default group
    .StartAt(DateBuilder.EvenHourDate(null)) // get the next even-hour (minutes and seconds zero ("00:00"))
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInHours(2)
        .RepeatForever())
    // note that in this example, 'forJob(..)' is not called 
    //  - which is valid if the trigger is passed to the scheduler along with the job  
    .Build();

scheduler.scheduleJob(trigger, job);</code></pre>
<p>Spend some time looking at all of the available methods in the language defined by <strong>TriggerBuilder</strong> and its extension method <strong>WithSimpleSchedule</strong> so that you can be familiar with options available to you that may not have been demonstrated in the examples above.</p>
<h2 id="simpletrigger-misfire-instructions">SimpleTrigger Misfire Instructions</h2>
<p>SimpleTrigger has several instructions that can be used to inform Quartz.NET what it should do when a misfire occurs.
(Misfire situations were introduced in the More About Triggers section of this tutorial).
These instructions are defined as constants on MisfirePolicy.SimpleTrigger (including API documentation describing their behavior).
The instructions include:</p>
<p><strong>Misfire Instruction Constants for SimpleTrigger</strong></p>
<ul>
<li>MisfireInstruction.IgnoreMisfirePolicy</li>
<li>MisfirePolicy.SimpleTrigger.FireNow</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithExistingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithRemainingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithRemainingCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithExistingCount</li>
</ul>
<p>You should recall from the earlier lessons that all triggers have the MisfirePolicy.SmartPolicy instruction available for use,
and this instruction is also the default for all trigger types.</p>
<p>If the 'smart policy' instruction is used, SimpleTrigger dynamically chooses between its various MISFIRE instructions, based on the configuration
and state of the given SimpleTrigger instance. The documentation for the SimpleTrigger.UpdateAfterMisfire() method explains the exact details of
this dynamic behavior.</p>
<p>When building SimpleTriggers, you specify the misfire instruction as part of the simple schedule (via SimpleSchedulerBuilder):</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInMinutes(5)
        .RepeatForever()
        .WithMisfireHandlingInstructionNextWithExistingCount())
    .Build();</code></pre>
`
})
