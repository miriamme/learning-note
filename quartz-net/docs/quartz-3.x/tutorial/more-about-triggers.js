// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/more-about-triggers", {
  ko: `<p>다른 스케줄링 요구에 대한 여러 트리거 유형이 있습니다. 그들은 아래의 옵션을 공유합니다.</p>
<h2 id="common-trigger-attributes">트리거 공통 속성</h2>
<p>모든 트리거 유형에는 정체성을위한 <code>TriggerKey</code>, 이 속성과 함께 트리거를 구축 할 때 <code>TriggerBuilder</code>로 설정 :</p>
<ul>
<li><code>JobKey</code>: 트리거가 실행을 떨어뜨릴 때 실행하는 작업의 정체성.</li>
<li><code>StartTimeUtc</code>: 트리거의 일정이 먼저 <code>DateTimeOffset</code>로 효과를 낼 때. 시작 시간에 일부 트리거 유형 실행; 다른 사람에 대 한 일정이 다음 시작 될 때만 표시. 1 월 트리거는 일정 "달의 5 일"과 <code>StartTimeUtc</code>은 4 월 1 일 첫 번째 실행로 설정됩니다.</li>
<li><code>EndTimeUtc</code>: 트리거의 일정 중지 때. 일정 "달의 5 일 동안"과 마지막 시간 7 월 1 일 실행의 마지막 시간 6 월 5 일에 트리거.</li>
</ul>
<p>더 많은 설명이 따르는 속성.</p>
<h2 id="priority">우선순위</h2>
<p>같은 시간에 많은 트리거가 실행을 때 (또는 스레드 풀에는 몇몇 노동자 실이 있습니다), <code>Quartz.NET</code>는 실이 한 번에 실행을 것이다 없을지도 모릅니다. 트리거의 우선 순위를 설정하여, 어느 것을 먼저 무료 스레드를 얻을 수 있습니다. N 트리거가 동시에 실행을 켜면 Z 노동자 실은 무료입니다. Z 트리거는 가장 높은 우선 순위가 먼저 실행됩니다.</p>
<ul>
<li>기본 우선 순위는 5.입니다.</li>
<li>어떤 정수는 허용, 긍정적 또는 부정적인. 더 큰 수는 더 높은 우선 순위입니다: 7 비트 5.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 우선 순위는 트리거가 같은 실행 시간이있을 때에만 비교됩니다. 10:59에서 실행로 예정된 트리거는 항상 11시에서 실행로 예정되어 있습니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 트리거의 작업이 복구를 필요로 할 때, 복구는 원래 트리거와 같은 우선 순위로 예정된다.</p>
</blockquote>
<h2 id="misfire-instructions">실행 누락 처리 지침</h2>
<p>불이 발생하면, 멈춤나사가 멈춰서 스레드 풀이 자유 스레드가 없었다는 것을 낳는 시간. 각 트리거 유형은 그것의 자신의 misfire 지시가 있습니다. 기본적으로는 '스마트 정책' 명령이며, 그 행동은 트리거 유형과 구성에 달려 있습니다.</p>
<p>스케줄러가 시작될 때, 각 불 명령에 따라 불이 켜지고 업데이트된 지속적 트리거를 발견합니다. 트리거 유형의 불완전한 지침을 알아보세요. API 문서는 설명하고, 각 트리거 유형의 수업은 그에 대해 설명합니다.</p>
<p>불 명령을 적용하면 트리거의 달력을 참조합니다. 3.22.4 이후, 혼자 트리거를 끊는 달력 :</p>
<ul>
<li>트리거는 불 시간을 유지, 예외는 기록된다, 그리고 그것의 불은 나중에 패스에 다시 처리된다. 통행의 나머지, 또는 그것을 막아, 운반하는 완료.</li>
<li><code>quartz.jobStore.misfireThreshold</code> 당 <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures">quartz.jobStore.maxConsecutiveFireFailures</a>을 향해 실패는 5 개의 실패가 발생 한 후 5 개의 실패 후 트리거 <code>ERROR</code>를 유지하는 달력을 나타냅니다. 핸들링 된 불은 다시 카운트를 시작합니다.</li>
<li>트리거를 넓히는 것은 사용중인 동안 잘못을 덮습니다. <code>ResumeTrigger</code>, <code>ResumeTriggers</code>, <code>ResumeJob</code>, <code>ResumeJobs</code> 및 <code>ResumeAll</code>는 캘린더 예외를 기록하여 버리고 트리거를 다시 시작합니다. <code>GetTriggerState</code>를 읽는 것은 오히려 잡기 보다는 오히려 읽습니다.</li>
</ul>
<h2 id="execution-groups">실행 그룹</h2>
<p>트리거는 실행 그룹이 될 수 있습니다 : 작업의 리소스 필요성을 설명하는 태그 (예 : <code>"batch-jobs"</code>, <code>"high-cpu"</code>). 각 스케줄러 노드는 그룹이 동시 사용할 수 있는 수 있는 방법을 제한할 수 있으므로 리소스 기반 작업은 다른 작업을 수행할 수 없습니다.</p>
<p><code>TriggerBuilder</code>로 설정:</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithExecutionGroup("batch-jobs")
    // ...
    .Build();</code></pre>
<p>설정 및 사용을위한 실행 그룹 튜토리얼을 참조하십시오. 클러스터 노드가 트리거를 실행하는 제어하려면 Node Affinity 튜토리얼을 참조하십시오. <a href="#/quartz-3.x/tutorial/execution-groups">↗ 실행 그룹</a> <a href="#/quartz-3.x/tutorial/node-affinity">↗ 노드 선호도</a></p>
<h2 id="calendars">캘린더</h2>
<p>트리거와 관련된 달력 (<code>ICalendar</code> 구현) 트리거의 일정에서 시간 차단을 제외. 트리거가 스케줄러에 저장될 때 그것을 연관시킵니다. 예를 들어, 트리거는 매주 오전 9시 30 분에 일을 불고, 달력은 비즈니스의 휴일을 제외합니다.</p>
<p>달력은 <code>ICalendar</code>을 구현하는 일련 가능한 객체일 수 있습니다.</p>
<pre data-lang="csharp"><code>namespace Quartz
{
 public interface ICalendar
 {
  string Description { get; set; }

  ICalendar CalendarBase { set; get; }

  bool IsTimeIncluded(DateTimeOffset timeUtc);

  DateTime GetNextIncludedTimeUtc(DateTimeOffset timeUtc);

  ICalendar Clone();
 }
} </code></pre>
<p>달력은 밀리 초로 좁은 시간을 차단 할 수 있지만 일반적으로 하루를 차단합니다. <code>HolidayCalendar</code>은 그 것입니다.</p>
<p>순간 달력을 등록하고 스케줄러의 <code>AddCalendar(..)</code> 메소드를 등록하십시오. <code>AddExcludedDate(DateTime date)</code> 메소드를 사용하여 제외할 일과 함께 <code>HolidayCalendar</code>를 채우십시오. 몇몇 트리거는 동일한 달력 예를 이용할 수 있습니다:</p>
<p><strong>캘린더 예제</strong></p>
<pre data-lang="csharp"><code>    HolidayCalendar cal = new HolidayCalendar();
    cal.AddExcludedDate(someDate);
    
    await sched.AddCalendar("myHolidays", cal, false);
    
 ITrigger t = TriggerBuilder.Create()
  .WithIdentity("myTrigger")
  .ForJob("myJob")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(9, 30)) // execute job daily at 9:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();

 // .. schedule job with trigger

 ITrigger t2 = TriggerBuilder.Create()
  .WithIdentity("myTrigger2")
  .ForJob("myJob2")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(11, 30)) // execute job daily at 11:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();

	// Use H (hash) to spread triggers across time instead of a fixed schedule.
	// The trigger identity is used as the hash seed, so each trigger fires at a unique time.
	ITrigger t3 = TriggerBuilder.Create()
		.WithIdentity("myTrigger3")
		.ForJob("myJob3")
		.WithCronSchedule("0 H H(9-17) * * ?") // execute at a hash-derived time during business hours
		.ModifiedByCalendar("myHolidays")
		.Build();

    // .. schedule jobs with triggers</code></pre>
<p>매일 실행을 떼어내고, 달력을 제외한 기간에 떨어지는 모든 피링을 건너 뛰고 있습니다. 다음 강의 표지 건물 트리거를 세부적으로 포함합니다.</p>
<p>달력은 당신의 코드이며, 던질 수 있습니다. 3.22.4 이후의 캘린더는 자체 트리거의 불만 실패 : 배치 실행의 나머지, 트리거는 그것이 이었기 때문에, 실패는 <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures">quartz.jobStore.maxConsecutiveFireFailures</a> (기본 5)를 향해 계산, 트리거가 <code>ERROR</code>를 설정 한 후. 3.22.3까지 그것은 그것이 주위에 무슨을 좌초했습니다:</p>
<table>
<thead>
<tr>
<th>저장소</th>
<th>3.22.3과 이전</th>
</tr>
</thead>
<tbody><tr>
<td>RAMJobStore</td>
<td>전체 실행 배치 또는 취득 패스; 연속 작업의 다른 트리거는 <code>Blocked</code> 유지</td>
</tr>
<tr>
<td>JobStoreTX, JobStoreCMT</td>
<td>완료는 종료 될 때까지 재향 군인, 그리고 작업은 <code>BLOCKED</code>을 유지</td>
</tr>
</tbody></table>
<p>Quartz.Impl.Calendar 네임스페이스는 <code>ICalendar</code> 구현을 더했습니다.</p>
`,
  en: `<p>There are several trigger types for different scheduling needs. They share the options below.</p>
<h2 id="common-trigger-attributes">Common Trigger Attributes</h2>
<p>Every trigger type has a <code>TriggerKey</code> for its identity, plus these properties, set with the TriggerBuilder when you build the trigger:</p>
<ul>
<li><code>JobKey</code>: the identity of the job to execute when the trigger fires.</li>
<li><code>StartTimeUtc</code>: when the trigger's schedule first takes effect, as a DateTimeOffset. Some trigger types fire at the start time; for others it only marks when the schedule starts being followed. A trigger stored in January with the schedule "every 5th day of the month" and <code>StartTimeUtc</code> set to April 1st first fires months later.</li>
<li><code>EndTimeUtc</code>: when the trigger's schedule stops. A trigger with the schedule "every 5th day of the month" and an end time of July 1st fires for the last time on June 5th.</li>
</ul>
<p>The properties that need more explanation follow.</p>
<h2 id="priority">Priority</h2>
<p>When many triggers fire at the same time (or the thread pool has few worker threads), Quartz.NET may not have the threads to fire them all at once. Set a trigger's priority to decide which ones get the free threads first. If N triggers fire at the same time and only Z worker threads are free, the Z triggers with the highest priority run first.</p>
<ul>
<li>The default priority is 5.</li>
<li>Any integer is allowed, positive or negative. A larger number is a higher priority: 7 beats 5.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
Priorities are only compared when triggers have the same fire time. A trigger scheduled to fire at 10:59 will always fire before one scheduled to fire at 11:00.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 
When a trigger's job needs recovery, the recovery is scheduled with the same priority as the original trigger.</p>
</blockquote>
<h2 id="misfire-instructions">Misfire Instructions</h2>
<p>A misfire happens when a persistent trigger misses its firing time because the scheduler was shut down or the thread pool had no free thread. Each trigger type has its own misfire instructions. The default is a 'smart policy' instruction, whose behavior depends on the trigger type and configuration.</p>
<p>When the scheduler starts, it finds persistent triggers that have misfired and updates each according to its misfire instruction. Learn the misfire instructions of the trigger types you use; their API documentation explains them, and the lesson for each trigger type covers them.</p>
<p>Applying a misfire instruction consults the trigger's calendar. Since 3.22.4, a calendar that throws there
fails that trigger alone:</p>
<ul>
<li>The trigger keeps its fire time, the exception is logged, and its misfire is handled again on a later pass.
The rest of the pass, or of the completion that unblocked it, carries on.</li>
<li>The failure counts toward
<a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures"><code>quartz.jobStore.maxConsecutiveFireFailures</code></a>
at most once per <code>quartz.jobStore.misfireThreshold</code>, so a calendar that keeps throwing parks its trigger
<code>ERROR</code> after five failures that far apart. A misfire handled starts the count again.</li>
<li>Resuming a trigger handles the misfires it accrued while paused. <code>ResumeTrigger</code>, <code>ResumeTriggers</code>,
<code>ResumeJob</code>, <code>ResumeJobs</code> and <code>ResumeAll</code> log a calendar's exception rather than throw it, and resume the
trigger as it was. Read <code>GetTriggerState</code> rather than catching.</li>
</ul>
<h2 id="execution-groups">Execution Groups</h2>
<p>A trigger can have an <strong>execution group</strong>: a tag describing the resource needs of its job (e.g. <code>"batch-jobs"</code>, <code>"high-cpu"</code>). Each scheduler node can limit how many threads a group may use concurrently, so resource-intensive jobs cannot starve other work.</p>
<p>Set it with <code>TriggerBuilder</code>:</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithExecutionGroup("batch-jobs")
    // ...
    .Build();</code></pre>
<p>See the <a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups tutorial</a> for configuration and usage. To control <em>which cluster node</em> runs a trigger, see the <a href="#/quartz-3.x/tutorial/node-affinity">Node Affinity tutorial</a>.</p>
<h2 id="calendars">Calendars</h2>
<p>A calendar (an <code>ICalendar</code> implementation) associated with a trigger excludes blocks of time from the trigger's schedule. Associate it when the trigger is stored in the scheduler. For instance, a trigger fires a job every weekday at 9:30 am, and a calendar excludes the business's holidays.</p>
<p>A calendar can be any serializable object implementing <code>ICalendar</code>:</p>
<pre data-lang="csharp"><code>namespace Quartz
{
 public interface ICalendar
 {
  string Description { get; set; }

  ICalendar CalendarBase { set; get; }

  bool IsTimeIncluded(DateTimeOffset timeUtc);

  DateTime GetNextIncludedTimeUtc(DateTimeOffset timeUtc);

  ICalendar Clone();
 }
} </code></pre>
<p>Calendars can block out time as narrow as a millisecond, but you will usually block out whole days. <code>HolidayCalendar</code> does that.</p>
<p>Instantiate calendars and register them with the scheduler's <code>AddCalendar(..)</code> method. Fill a <code>HolidayCalendar</code> with the days to exclude using its <code>AddExcludedDate(DateTime date)</code> method. Several triggers can use the same calendar instance:</p>
<p><strong>Calendar Example</strong></p>
<pre data-lang="csharp"><code>    HolidayCalendar cal = new HolidayCalendar();
    cal.AddExcludedDate(someDate);
    
    await sched.AddCalendar("myHolidays", cal, false);
    
 ITrigger t = TriggerBuilder.Create()
  .WithIdentity("myTrigger")
  .ForJob("myJob")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(9, 30)) // execute job daily at 9:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();

 // .. schedule job with trigger

 ITrigger t2 = TriggerBuilder.Create()
  .WithIdentity("myTrigger2")
  .ForJob("myJob2")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(11, 30)) // execute job daily at 11:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();

	// Use H (hash) to spread triggers across time instead of a fixed schedule.
	// The trigger identity is used as the hash seed, so each trigger fires at a unique time.
	ITrigger t3 = TriggerBuilder.Create()
		.WithIdentity("myTrigger3")
		.ForJob("myJob3")
		.WithCronSchedule("0 H H(9-17) * * ?") // execute at a hash-derived time during business hours
		.ModifiedByCalendar("myHolidays")
		.Build();

    // .. schedule jobs with triggers</code></pre>
<p>The triggers above fire daily, and skip any firing that falls in a period the calendar excludes. The next lessons cover building triggers in detail.</p>
<p>A calendar is your code, and it can throw. Since 3.22.4 a calendar that throws fails only its own trigger's
fire: the rest of the batch fires, the trigger is left as it was, and the failure counts toward
<a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures"><code>quartz.jobStore.maxConsecutiveFireFailures</code></a>
(default 5), after which the trigger is set <code>ERROR</code>. Up to 3.22.3 it stranded what was around it:</p>
<table>
<thead>
<tr>
<th>Store</th>
<th>3.22.3 and earlier</th>
</tr>
</thead>
<tbody><tr>
<td>RAMJobStore</td>
<td>The whole fire batch or acquisition pass; a serial job's other triggers stayed <code>Blocked</code></td>
</tr>
<tr>
<td>JobStoreTX, JobStoreCMT</td>
<td>The completion was retried until shutdown, and the job stayed <code>BLOCKED</code></td>
</tr>
</tbody></table>
<p>The Quartz.Impl.Calendar namespace has more <code>ICalendar</code> implementations.</p>
`
})
