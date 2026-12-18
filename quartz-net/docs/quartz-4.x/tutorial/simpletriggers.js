// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/simpletriggers", {
  ko: `<p><code>SimpleTrigger</code>는 지정한 시각에 한 번 실행하거나, 첫 실행 후 일정 간격으로 반복할 때 사용합니다. 예를 들어 2005년 1월 13일 오전 11시 23분 54초에 처음 실행한 다음 10초 간격으로 다섯 번 더 실행하도록 설정할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td>시작 시각</td>
<td><code>DateTimeOffset</code> 타입</td>
</tr>
<tr>
<td>종료 시각(<code>EndTimeUtc</code>)</td>
<td><code>DateTimeOffset</code> 타입이며 반복 횟수보다 우선합니다.</td>
</tr>
<tr>
<td>반복 횟수</td>
<td>0 또는 양의 정수를 지정합니다. 무기한 반복은 <code>SimpleTriggerImpl.RepeatIndefinitely</code>(<code>-1</code>)이며 <code>RepeatForever()</code>로 설정합니다.</td>
</tr>
<tr>
<td>반복 간격</td>
<td>양수인 <code>TimeSpan</code>을 지정합니다. 반복 횟수가 0일 때만 <code>TimeSpan.Zero</code>를 사용할 수 있습니다.</td>
</tr>
</tbody></table>
<ul>
<li>반복 트리거에는 양수 간격이 필요합니다. 0을 지정하면 <code>SchedulerException</code>이 발생합니다(Repeat Interval cannot be zero.). 한 시점에 여러 번 실행하려면 일회성 트리거를 여러 개 등록하세요.</li>
<li>시작과 종료 시각은 UTC 오프셋을 포함하므로 어느 시점을 뜻하는지 명확합니다. <code>DateTimeOffset.UtcNow</code>를 기준으로 계산하세요. 작업이나 테스트처럼 <code>TimeProvider</code>가 있다면 <code>DateBuilder.Create(timeProvider)</code>처럼 해당 공급자에서 현재 시간을 읽으세요.</li>
<li>특정 시각까지 10초마다 실행하려면 반복 횟수를 계산하는 대신 종료 시각을 설정하고 <code>RepeatIndefinitely</code>를 지정하세요. 종료 전 가능한 실행 횟수보다 큰 반복 횟수를 설정해도 됩니다.</li>
</ul>
<p><code>TriggerBuilder</code>로 공통 속성을 지정하고 <code>WithSimpleSchedule</code> 확장 메서드로 <code>SimpleTrigger</code> 전용 속성을 구성하세요.</p>
<p><strong>지정된 시각에 한 번만 실행</strong></p>
<pre data-lang="csharp"><code>// trigger builder creates simple trigger by default
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartAt(myStartTime) // some Date
    .ForJob("job1", "group1") // identify job with name, group strings
    .Build();</code></pre>
<p><code>ISimpleTrigger</code> 같은 트리거 인터페이스는 조회용입니다. 일정을 확인하려면 해당 타입으로 변환하세요. 변경하려면 <code>trigger.GetTriggerBuilder()</code>로 트리거를 다시 구성한 후 <code>IScheduler.RescheduleJob</code>에 전달하세요.</p>
<p><strong>지정된 시각에 처음 실행하고 10초 간격으로 10번 더 실행</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .StartAt(myTimeToStartFiring) // if a start time is not given (if this line were omitted), "now" is implied
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(10))
        .WithRepeatCount(10)) // note that 10 repeats will give a total of 11 firings
    .ForJob(myJob) // identify job with handle to its JobDetail itself
    .Build();</code></pre>
<p><strong>지금부터 5분 후에 한 번 실행</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger5", "group1")
    .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
    .ForJob(myJobKey) // identify job with its JobKey
    .Build();</code></pre>
<p><strong>지금 시작해 22시까지 5분마다 실행</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromMinutes(5))
        .RepeatForever())
    .EndAt(DateBuilder.Create().AtHourMinuteAndSecond(22, 0, 0).Build())
    .Build();</code></pre>
<p><strong>다음 정각부터 2시간마다 무기한 반복</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger8") // because group is not specified, "trigger8" will be in the default group
    .StartAt(DateBuilder.Create().AtMinute(0).AtSecond(0).Build().AddHours(1)) // the next even hour
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromHours(2))
        .RepeatForever())
    // note that in this example, 'ForJob(..)' is not called
    //  - which is valid if the trigger is passed to the scheduler along with the job
    .Build();

await scheduler.ScheduleJob(job, trigger);</code></pre>
<p><code>TriggerBuilder</code>와 <code>WithSimpleSchedule</code>에는 예제에서 보여 준 것 외에도 여러 옵션이 있습니다.</p>
<h2 id="measured-from-completion">완료 시각을 기준으로 반복하기</h2>
<p>4.7부터 <code>MeasureIntervalFromCompletion()</code>으로 고정 지연을 지정할 수 있습니다. 실행 시간과 관계없이 앞선 실행이 끝난 뒤 지정한 간격만큼 기다렸다가 다시 시작합니다. 기본값인 고정 주기는 각 실행의 예정 시각을 기준으로 간격을 계산합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("poll-inbox", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(30))
        .RepeatForever()
        // Thirty seconds after each run ends, however long it took.
        .MeasureIntervalFromCompletion())
    .Build();</code></pre>
<table>
<thead>
<tr>
<th></th>
<th>고정 주기(기본값)</th>
<th>완료 시각을 기준으로 반복하기</th>
</tr>
</thead>
<tbody><tr>
<td>300밀리초 걸리는 작업을 매초 실행할 때의 시작 시점</td>
<td>0초, 1초, 2초</td>
<td>0초, 1.3초, 2.6초</td>
</tr>
<tr>
<td>작업 실행 중</td>
<td>중복 실행 정책에 따라 다음 실행이 겹칠 수 있습니다. <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></td>
<td>모든 노드에서 이 트리거를 보류합니다. 중복 실행 정책을 확인하지 않습니다.</td>
</tr>
<tr>
<td>반복 횟수</td>
<td>실행 횟수를 셉니다.</td>
<td>실행 횟수를 셉니다.</td>
</tr>
<tr>
<td>종료 시각</td>
<td>실행 기한을 제한합니다.</td>
<td>다음 실행이 종료 시각을 넘게 되면 작업 완료 시점에 트리거가 종료됩니다.</td>
</tr>
<tr>
<td>재시도 정책을 적용한 작업이 실패한 경우</td>
<td>다음 정기 실행이 먼저 오지 않으면 재시도합니다.</td>
<td>재시도 시각에 다시 실행하고 마지막 시도 후부터 지연 시간을 계산합니다.</td>
</tr>
<tr>
<td>실행이 거부되었거나 스케줄러가 시작하지 못한 경우</td>
<td>기존 일정을 유지합니다.</td>
<td>저장소가 통지를 받으면 완료한 것으로 간주합니다.</td>
</tr>
</tbody></table>
<ul>
<li>실행 중에는 <code>NextFireTimeUtc</code>가 예정 시각에 간격을 더한 임시 값입니다. 실행이 끝나면 완료 시각에 따라 갱신됩니다.</li>
<li>캘린더에 제외 기간이 있으면 해당 기간을 벗어날 때까지 다음 실행을 지정한 간격 단위로 미룹니다.</li>
<li>이 트리거만 보류됩니다. 같은 작업에 연결된 다른 트리거나 <code>TriggerJob</code>은 동시에 실행될 수 있습니다. 작업 자체의 중복 실행을 막으려면 <a href="#/quartz-4.x/tutorial/more-about-jobs#job-state-and-concurrency">[DisallowConcurrentExecution]</a>을 사용하세요.</li>
<li><code>[SimpleTrigger]</code> 특성, <a href="#/quartz-4.x/configuration/json">JSON</a>의 <code>Simple</code> 일정, XML의 <code>&lt;simple&gt;</code>에서도 각각 <code>MeasureIntervalFromCompletion</code> 또는 <code>&lt;measure-interval-from-completion&gt;</code>으로 설정할 수 있습니다.</li>
<li>영구 저장소에는 4.7 마이그레이션인 <a href="#/database/schema-changes#version-4-7">add_trigger_fixed_delay_&lt;db&gt;.sql</a>이 필요합니다. 클러스터에서는 모든 노드가 4.7 이상이어야 완료 기준으로 동작합니다. 이전 버전의 노드는 고정 주기로 트리거를 실행합니다.</li>
</ul>
<p>각 일정은 이전 작업의 완료 시점부터 계산하므로 스케줄러가 중지되었을 때 실행을 놓쳐도 밀린 작업이 쌓이지 않습니다.</p>
<table>
<thead>
<tr>
<th>실행 누락 처리 지침</th>
<th>완료 시각을 기준으로 반복하기</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmartPolicy</code></td>
<td>즉시 한 번 실행하고 완료 시점부터 간격을 계산합니다.</td>
</tr>
<tr>
<td><code>IgnoreMisfires</code></td>
<td>즉시 한 번 실행합니다.</td>
</tr>
<tr>
<td><code>FireNow</code></td>
<td>즉시 한 번 실행하며 누락된 실행은 횟수에서 차감하지 않습니다.</td>
</tr>
<tr>
<td><code>NowWithExistingCount</code></td>
<td>즉시 한 번 실행하며 누락된 실행은 횟수에서 차감하지 않습니다.</td>
</tr>
<tr>
<td><code>NowWithRemainingCount</code></td>
<td>즉시 한 번 실행하며 누락된 실행도 반복 횟수에 포함합니다.</td>
</tr>
<tr>
<td><code>NextWithExistingCount</code></td>
<td>누락된 실행을 건너뛰고 지금부터 한 간격 후에 실행합니다.</td>
</tr>
<tr>
<td><code>NextWithRemainingCount</code></td>
<td>누락된 실행을 횟수에 포함해 건너뛰고 지금부터 한 간격 후에 실행합니다.</td>
</tr>
</tbody></table>
<p>모든 처리 지침은 종료 시각과 반복 횟수를 준수합니다.</p>
<h2 id="simpletrigger-misfire-instructions"><code>SimpleTrigger</code>의 실행 누락 처리 지침</h2>
<p>Misfires는 Triggers에 대해 더 많은 설명됩니다. SimpleTrigger의 지침은 <code>SimpleTriggerMisfireInstruction</code> enum에 있으며 API 문서는 각각 설명합니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">↗ 실행 누락 처리 지침</a></p>
<ul>
<li><code>SimpleTriggerMisfireInstruction.IgnoreMisfires</code></li>
<li><code>SimpleTriggerMisfireInstruction.FireNow</code></li>
<li><code>SimpleTriggerMisfireInstruction.NowWithExistingCount</code></li>
<li><code>SimpleTriggerMisfireInstruction.NowWithRemainingCount</code></li>
<li><code>SimpleTriggerMisfireInstruction.NextWithRemainingCount</code></li>
<li><code>SimpleTriggerMisfireInstruction.NextWithExistingCount</code></li>
</ul>
<p><code>SmartPolicy</code>은 모든 트리거에서 사용할 수 있으며 기본값입니다. <code>SimpleTrigger</code>에서 반복 카운트로 해결합니다.</p>
<table>
<thead>
<tr>
<th>반복 횟수</th>
<th>적용되는 지침</th>
</tr>
</thead>
<tbody><tr>
<td><code>0</code> — 한 번만 실행</td>
<td><code>FireNow</code></td>
</tr>
<tr>
<td><code>RepeatIndefinitely</code> — 무기한 반복</td>
<td><code>NextWithRemainingCount</code></td>
</tr>
<tr>
<td>유한한 반복 횟수</td>
<td><code>NowWithExistingCount</code></td>
</tr>
</tbody></table>
<p>반복 트리거에 <code>FireNow</code>은 <code>NowWithRemainingCount</code>로 처리되므로 일정의 나머지는 유지됩니다. 행동은 <code>SimpleTriggerImpl.UpdateAfterMisfire</code>입니다.</p>
<p>단순 일정 빌더(<code>SimpleScheduleBuilder</code>)에서 실행 누락 처리 방식을 설정하세요.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromMinutes(5))
        .RepeatForever()
        .WithMisfireInstruction(SimpleTriggerMisfireInstruction.NextWithExistingCount))
    .Build();</code></pre>
`,
  en: `<p>Use a SimpleTrigger to run a job once at a specific moment, or at a moment and then repeatedly at an
interval: for example, at exactly 11:23:54 AM on January 13, 2005, and then five more times, every ten
seconds.</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Values</th>
</tr>
</thead>
<tbody><tr>
<td>start time</td>
<td>a <code>DateTimeOffset</code></td>
</tr>
<tr>
<td>end time (<code>EndTimeUtc</code>)</td>
<td>a <code>DateTimeOffset</code>; overrides the repeat count</td>
</tr>
<tr>
<td>repeat count</td>
<td>zero, a positive integer, or <code>SimpleTriggerImpl.RepeatIndefinitely</code> (<code>-1</code>), which <code>RepeatForever()</code> sets</td>
</tr>
<tr>
<td>repeat interval</td>
<td>a positive <code>TimeSpan</code>; <code>TimeSpan.Zero</code> only with a repeat count of zero</td>
</tr>
</tbody></table>
<ul>
<li>A trigger that repeats needs a positive interval: scheduling one with a zero interval throws
<code>SchedulerException</code> ("Repeat Interval cannot be zero."). To run several firings at once, schedule several
one-shot triggers.</li>
<li>Start and end times carry an offset, so they are unambiguous. Compute one from <code>DateTimeOffset.UtcNow</code>;
in code that has a <code>TimeProvider</code> (a job, a test), read the clock from it, as
<code>DateBuilder.Create(timeProvider)</code> does.</li>
<li>To fire every 10 seconds until a given moment, set the end time and a repeat count of
<code>RepeatIndefinitely</code> instead of computing the number of repeats. A repeat count larger than the number
of firings before the end time also works.</li>
</ul>
<p>Build a SimpleTrigger with <code>TriggerBuilder</code> (the main properties) and its <code>WithSimpleSchedule</code>
extension method (the SimpleTrigger-specific properties).</p>
<p><strong>A specific moment in time, with no repeats:</strong></p>
<pre data-lang="csharp"><code>// trigger builder creates simple trigger by default
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .StartAt(myStartTime) // some Date
    .ForJob("job1", "group1") // identify job with name, group strings
    .Build();</code></pre>
<p>The trigger family interfaces (<code>ISimpleTrigger</code> and friends) are read models: cast to one to <em>inspect</em>
a trigger's schedule, never to change it. To change a schedule, rebuild the trigger with
<code>trigger.GetTriggerBuilder()</code> and pass it to <code>IScheduler.RescheduleJob</code>.</p>
<p><strong>A specific moment in time, then every ten seconds ten times:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .StartAt(myTimeToStartFiring) // if a start time is not given (if this line were omitted), "now" is implied
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(10))
        .WithRepeatCount(10)) // note that 10 repeats will give a total of 11 firings
    .ForJob(myJob) // identify job with handle to its JobDetail itself
    .Build();</code></pre>
<p><strong>Once, five minutes in the future:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger5", "group1")
    .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
    .ForJob(myJobKey) // identify job with its JobKey
    .Build();</code></pre>
<p><strong>Now, then every five minutes, until 22:00:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromMinutes(5))
        .RepeatForever())
    .EndAt(DateBuilder.Create().AtHourMinuteAndSecond(22, 0, 0).Build())
    .Build();</code></pre>
<p><strong>At the top of the next hour, then every 2 hours, forever:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger8") // because group is not specified, "trigger8" will be in the default group
    .StartAt(DateBuilder.Create().AtMinute(0).AtSecond(0).Build().AddHours(1)) // the next even hour
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromHours(2))
        .RepeatForever())
    // note that in this example, 'ForJob(..)' is not called
    //  - which is valid if the trigger is passed to the scheduler along with the job
    .Build();

await scheduler.ScheduleJob(job, trigger);</code></pre>
<p><code>TriggerBuilder</code> and <code>WithSimpleSchedule</code> have more options than these examples show.</p>
<h2 id="measured-from-completion">Measured from completion</h2>
<p><code>MeasureIntervalFromCompletion()</code> makes the interval a fixed delay: the next run starts one interval after
the previous run completes, however long it took. The default is a fixed rate, measured from each run's
scheduled time. From 4.7.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("poll-inbox", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(30))
        .RepeatForever()
        // Thirty seconds after each run ends, however long it took.
        .MeasureIntervalFromCompletion())
    .Build();</code></pre>
<table>
<thead>
<tr>
<th></th>
<th>Fixed rate, the default</th>
<th>Measured from completion</th>
</tr>
</thead>
<tbody><tr>
<td>A 300 ms job every second starts at</td>
<td>0, 1, 2 s</td>
<td>0, 1.3, 2.6 s</td>
</tr>
<tr>
<td>While a run is in progress</td>
<td>The next may start beside it, as the <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a> says</td>
<td>The trigger is held, on every node. The overlap policy is never asked</td>
</tr>
<tr>
<td>Repeat count</td>
<td>Counts runs</td>
<td>Counts runs</td>
</tr>
<tr>
<td>End time</td>
<td>Bounds the runs</td>
<td>Bounds the runs: a completion whose next run would be past it ends the trigger</td>
</tr>
<tr>
<td>A failed run with a retry policy</td>
<td>Retries, unless the next occurrence comes first</td>
<td>Retries at its retry time; the delay follows the last attempt</td>
</tr>
<tr>
<td>A vetoed run, or one the scheduler could not start</td>
<td>Keeps its schedule</td>
<td>Counts as completed when the store hears of it</td>
</tr>
</tbody></table>
<ul>
<li>While a run is in progress, <code>NextFireTimeUtc</code> is provisional: the run's scheduled time plus the
interval. The completion replaces it.</li>
<li>A calendar moves the next run on by whole intervals past what it excludes.</li>
<li>It holds this trigger only. The job's other triggers and <code>TriggerJob</code> still start beside it; use
<a href="#/quartz-4.x/tutorial/more-about-jobs#job-state-and-concurrency"><code>[DisallowConcurrentExecution]</code></a> to hold the job.</li>
<li>The <code>[SimpleTrigger]</code> attribute, the <a href="#/quartz-4.x/configuration/json">JSON</a> <code>Simple</code> schedule and XML's
<code>&lt;simple&gt;</code> carry it as <code>MeasureIntervalFromCompletion</code> and <code>&lt;measure-interval-from-completion&gt;</code>.</li>
<li>A persistent store needs the 4.7 migration,
<a href="#/database/schema-changes#version-4-7"><code>add_trigger_fixed_delay_&lt;db&gt;.sql</code></a>. A cluster measures from
completion only once every node is 4.7 or later: an older node runs the trigger at a fixed rate.</li>
</ul>
<p>A run missed while the scheduler was down has no backlog, because each run is measured from a completion:</p>
<table>
<thead>
<tr>
<th>Misfire instruction</th>
<th>Measured from completion</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmartPolicy</code></td>
<td>Fires once now, then measures from that run's completion</td>
</tr>
<tr>
<td><code>IgnoreMisfires</code></td>
<td>Fires once now</td>
</tr>
<tr>
<td><code>FireNow</code></td>
<td>Fires once now; the missed run does not count</td>
</tr>
<tr>
<td><code>NowWithExistingCount</code></td>
<td>Fires once now; the missed run does not count</td>
</tr>
<tr>
<td><code>NowWithRemainingCount</code></td>
<td>Fires once now; the missed run counts against the repeat count</td>
</tr>
<tr>
<td><code>NextWithExistingCount</code></td>
<td>Skips the missed run; the next is one interval from now</td>
</tr>
<tr>
<td><code>NextWithRemainingCount</code></td>
<td>Skips the missed run, which counts; the next is one interval from now</td>
</tr>
</tbody></table>
<p>Every instruction keeps to the end time and the repeat count.</p>
<h2 id="simpletrigger-misfire-instructions">SimpleTrigger Misfire Instructions</h2>
<p>Misfires are explained in <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">More About Triggers</a>. SimpleTrigger's
instructions are on the <code>SimpleTriggerMisfireInstruction</code> enum, whose API documentation describes each:</p>
<ul>
<li><code>SimpleTriggerMisfireInstruction.IgnoreMisfires</code></li>
<li><code>SimpleTriggerMisfireInstruction.FireNow</code></li>
<li><code>SimpleTriggerMisfireInstruction.NowWithExistingCount</code></li>
<li><code>SimpleTriggerMisfireInstruction.NowWithRemainingCount</code></li>
<li><code>SimpleTriggerMisfireInstruction.NextWithRemainingCount</code></li>
<li><code>SimpleTriggerMisfireInstruction.NextWithExistingCount</code></li>
</ul>
<p><code>SmartPolicy</code> is available on every trigger and is the default. On a SimpleTrigger it resolves by repeat
count:</p>
<table>
<thead>
<tr>
<th>Repeat count</th>
<th>Resolves to</th>
</tr>
</thead>
<tbody><tr>
<td><code>0</code> — fires once</td>
<td><code>FireNow</code></td>
</tr>
<tr>
<td><code>RepeatIndefinitely</code> — repeats forever</td>
<td><code>NextWithRemainingCount</code></td>
</tr>
<tr>
<td>a finite count</td>
<td><code>NowWithExistingCount</code></td>
</tr>
</tbody></table>
<p><code>FireNow</code> on a repeating trigger is treated as <code>NowWithRemainingCount</code>, so the rest of the schedule is
kept. The behaviour is in <code>SimpleTriggerImpl.UpdateAfterMisfire</code>.</p>
<p>Set the misfire instruction on the simple schedule (<code>SimpleScheduleBuilder</code>):</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger7", "group1")
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromMinutes(5))
        .RepeatForever()
        .WithMisfireInstruction(SimpleTriggerMisfireInstruction.NextWithExistingCount))
    .Build();</code></pre>
`
})
