// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/more-about-triggers", {
  ko: `<p>모든 트리거 유형에 공통인 옵션을 설명합니다. 각 트리거의 특성은 별도의 장에서 다룹니다.</p>
<h2 id="common-trigger-attributes">트리거 공통 속성</h2>
<p>모든 트리거에는 <code>TriggerKey</code> 식별자와 다음 속성이 있습니다. <code>TriggerBuilder</code>로 설정합니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobKey</code></td>
<td>트리거가 작동할 때 실행할 작업</td>
</tr>
<tr>
<td><code>StartTimeUtc</code></td>
<td>일정이 적용되기 시작하는 시각(<code>DateTimeOffset</code>)</td>
</tr>
<tr>
<td><code>EndTimeUtc</code></td>
<td>일정의 적용이 끝나는 시각</td>
</tr>
</tbody></table>
<ul>
<li>시작 시각에 바로 실행되는 트리거도 있고, 시작 시각이 일정의 적용 시점만 정하는 트리거도 있습니다. 1월에 ‘매월 5일’ 일정을 저장하고 <code>StartTimeUtc</code>를 4월 1일로 지정하면 몇 달 뒤에 처음 실행됩니다.</li>
<li>종료 시각은 트리거가 실행될 수 있는 마지막 순간입니다. 정확히 그 시각에 예약된 작업까지 실행되고 그 직후부터는 실행되지 않습니다. ‘매월 5일’ 일정의 종료 시각이 7월 1일이면 마지막 실행은 6월 5일입니다. 모든 트리거 유형에 같은 규칙이 적용됩니다.</li>
</ul>
<h2 id="priority">우선순위</h2>
<p>같은 시각에 실행할 트리거가 사용 가능한 워커 스레드보다 많으면 우선순위에 따라 실행 순서를 정합니다. 트리거가 N개이고 사용 가능한 스레드가 Z개라면 우선순위가 가장 높은 Z개가 먼저 실행됩니다.</p>
<ul>
<li>기본: 5.</li>
<li>어떤 정수, 긍정적 또는 부정적인. 더 큰 것은 더 높습니다 : 7은 5.를 이깁니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 우선 순위는 트리거가 같은 실행 시간이있을 때에만 비교됩니다. 10:59에서 실행로 예정된 트리거는 항상 11시에서 실행로 예정되어 있습니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 트리거의 작업이 복구를 요구하도록 감지되면, 그 복구는 원래 트리거와 동일한 우선 순위로 계획됩니다.</p>
</blockquote>
<h2 id="time-zones">Time Zones</h2>
<p>Cron, 캘린더-interval, 일일 시간-interval 및 재발 트리는 시간대에 일정을 읽습니다. 트리거는 <code>TimeZoneInfo.Local</code>로 아무도 읽었습니다 : 개발중인 개발자의 기계, 컨테이너에서 종종 UTC. 트리거에 <code>InTimeZone(…)</code>로 이름을 붙이고, 스케줄러에 한 번.</p>
<h3 id="the-scheduler-s-default-time-zone">스케줄러의 기본 시간대</h3>
<p>아무도 명시되지 않은 트리거는 스케줄러의 <code>DefaultTimeZone</code>이 예정될 때 (4.7):</p>
<pre data-lang="csharp"><code>// A cron, calendar-interval, daily or recurrence trigger that names no zone reads its schedule in UTC,
// whatever zone the machine is in.
services.AddQuartz(q =&gt; q.UseDefaultTimeZone(TimeZoneInfo.Utc));</code></pre>
<ul>
<li>기본 <code>null</code>: <code>TimeZoneInfo.Local</code>, 4.7 이전.</li>
<li>주된 승리, <code>TimeZoneInfo.Local</code> 포함. <code>InTimeZone(…)</code>, <code>CronExpression</code>는 영역, 속성 또는 JSON 일정의 <code>TimeZone</code>, XML 파일 <code>&lt;time-zone&gt;</code> 및 트리거가 저장 또는 모든 상태에서 읽기를 읽습니다. <code>InTimeZone(null)</code> 상태 없음.</li>
<li><code>ScheduleJob</code>, <code>ScheduleJobs</code>, <code>ScheduleTrigger</code> 및 <code>RescheduleJob</code>에 의해 해결, 첫 번째 실행 시간이 계산되기 전에, 그래서 저장소은 영역을 보유. Triggers 이미 저장 유지 그들의. HTTP API에 예정된 트리거는 탈선을 도착하므로 클라이언트가 그것을 준 영역을 유지하십시오.</li>
<li>간단한 트리거와 <code>TriggerJob</code>의 한 샷 트리거는 영역이 없습니다. <code>CronExpression</code>는 자체에 사용되어 자체를 읽습니다.</li>
<li>매일 시간 간격 계획의 <code>EndingDailyAfterCount</code>는 트리거가 내장될 때 창의 끝에서, 그것의 <code>InTimeZone</code> 지역 또는 다른 기계에서 작동합니다: 기본값는 그것을 도달할 수 없습니다. 두 개의는 일 어느 지역에는 시계를 변경합니다. <code>InTimeZone</code>로 이름을 이름을 지정하면 그 날이 중요하게 됩니다.</li>
<li>구성: <code>Scheduler:DefaultTimeZone</code> 또는 플랫 키 <code>quartz.scheduler.defaultTimeZone</code>, IANA 또는 Windows ID; 시스템이 스케줄러를 시작 중지 할 수 없습니다. 각 노드는 자체적으로 적용하므로 각 노드에 동일하게 설정됩니다.</li>
</ul>
<h2 id="misfire-instructions">실행 누락 처리 지침</h2>
<p>임파이프는 스태커가 끊어지기 때문에 멈춤나사 방대한 풀이 자유 스레드가 없었다는 것을 놓을 때 발생합니다. 스케줄러가 시작되면, 각 불 명령에 의해 잘못된 지속적 트리거를 발견하고 업데이트합니다.</p>
<p>각 트리거 가족은 지시의 그것의 자신의 enum를 비치하고 있습니다: <code>SimpleTriggerMisfireInstruction</code>, <code>CronTriggerMisfireInstruction</code>, <code>CalendarIntervalTriggerMisfireInstruction</code>, <code>DailyTimeIntervalTriggerMisfireInstruction</code> 및 <code>RecurrenceTriggerMisfireInstruction</code>. 그것의 가정 계획 건축업자에 그것을 놓기, 그래서 그것의 가치는 범위에서 있습니다:</p>
<pre data-lang="csharp"><code>.WithSimpleSchedule(x =&gt; x
    .WithInterval(TimeSpan.FromMinutes(5))
    .RepeatForever()
    .WithMisfireInstruction(SimpleTriggerMisfireInstruction.NextWithRemainingCount))</code></pre>
<p>모든 가족이 있습니다 :</p>
<ul>
<li><code>SmartPolicy</code>, 스케줄러의 기본 명령이 그렇지 않으면 기본값이 아닌 기본값입니다. 트리거는 불이 처리 될 때 자체 지침 중 하나에 그것을 해결합니다. <code>SimpleTrigger</code> 만 결정하는 것은 아무것도에서 보입니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">↗ 스케줄러의 기본 명령</a></li>
<li><code>IgnoreMisfires</code>, 모든 놓은 실행를 한 번 스케줄러가 다시 될 수만큼 빨리 실행.</li>
</ul>
<table>
<thead>
<tr>
<th>트리거 가족</th>
<th><code>SmartPolicy</code>이 해결합니다</th>
<th>어떤 의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>RepeatCount = 0</code>의 간단한 설명입니다.</td>
<td><code>SimpleTriggerMisfireInstruction.FireNow</code></td>
<td>불은 즉시 발생합니다.</td>
</tr>
<tr>
<td>단순하고 반복적인 설명입니다.</td>
<td><code>SimpleTriggerMisfireInstruction.NextWithRemainingCount</code></td>
<td>다음 일정 시간에 대해 놓고 기다리는 것을 건너 뛰십시오.</td>
</tr>
<tr>
<td>단순, 무한 반복 수</td>
<td><code>SimpleTriggerMisfireInstruction.NowWithExistingCount</code></td>
<td>실행을 지금 유지하고 나머지 카운트를 유지, 그래서 시리즈는 전체 길이로 실행</td>
</tr>
<tr>
<td><strong>Cron</strong></td>
<td><code>CronTriggerMisfireInstruction.FireAndProceed</code></td>
<td>이제 실행을 설명하고, 그 다음 일정을 계속합니다.</td>
</tr>
<tr>
<td><strong>캘린더 간격</strong></td>
<td><code>CalendarIntervalTriggerMisfireInstruction.FireAndProceed</code></td>
<td>동일합니다.</td>
</tr>
<tr>
<td><strong>매일 시간 간격</strong></td>
<td><code>DailyTimeIntervalTriggerMisfireInstruction.FireAndProceed</code></td>
<td>동일합니다.</td>
</tr>
<tr>
<td><strong>Recurrence (RRULE)</strong></td>
<td><code>RecurrenceTriggerMisfireInstruction.FireAndProceed</code></td>
<td>동일합니다.</td>
</tr>
</tbody></table>
<p>그러나 많은 발포가 놓여 있었다, 해결 된 명령 실행는 대부분에서 한 번: 트리거는 앞으로 이동하고 재생되지 않습니다. <code>IgnoreMisfires</code>만 재생합니다. 당신이 선택한 과거 범위를 실행하려면, 어떤 명령이 있었는지, <a href="#/quartz-4.x/how-tos/backfill">Backfill</a>을 참조하십시오.</p>
<h3 id="a-trigger-s-own-misfire-threshold">트리거의 자신의 불 임계값</h3>
<p>불 임계 값보다 나중에 실행하면 불입니다. 임계 값은 저장 <code>MisfireThreshold</code> (한 분 지속, 기억에 5 초) 트리거가 소유 한 (4.6) 중 하나가없는 경우 :</p>
<pre data-lang="csharp"><code>// Behind a quota, this report may start up to fifteen minutes late and still be worth running.
// Every other trigger keeps the store's threshold.
ITrigger report = TriggerBuilder.Create()
    .WithIdentity("nightly-report")
    .ForJob("report")
    .WithCronSchedule("0 0 2 * * ?")
    .WithMisfireThreshold(TimeSpan.FromMinutes(15))
    .Build();</code></pre>
<ul>
<li>저장소보다 더 짧거나 더 긴. 긍정적 인, 전체 밀리 초.</li>
<li>두 저장소 모두는 실행을 결정하는 곳을 적용합니다 : 인수, 불 검사, 트리거는 <code>BLOCKED</code>, 재시작 트리거, 대체 된 캘린더에서 이동하십시오.</li>
<li>할당량이나 <a href="#/quartz-4.x/how-tos/overlap-policy">BufferOne</a> 뒤에 기다리는 작업에 대해 설정하면, 저장의 임계값을 모든 트리거에 올리는 대신. <a href="#/quartz-4.x/tutorial/execution-groups#configuring-execution-limits">↗ Configuring 실행 제한</a></li>
<li><code>[CronTrigger]</code> 및 <code>[SimpleTrigger]</code>에서도 JSON 스케줄, XML 파일 <code>&lt;misfire-threshold&gt;</code>, <code>TriggerDetailsUpdate.WithMisfireThreshold</code> 및 대쉬보드의 편집 세부 사항입니다. <code>null</code> 업데이트는 저장에 트리거를 다시 넣어줍니다. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">↗ 특성으로 작업 선언하기</a> <a href="#/quartz-4.x/configuration/json">↗ JSON 설정</a></li>
<li>클러스터: <code>QRTZ_TRIGGERS.MISFIRE_THRESHOLD</code>에 저장. 4.5 노드는 그것을 무시하고 저장의 임계값에 의해 트리거를 판단, 그래서 당신이 그것에 의존하기 전에 모든 노드를 4.6 롤. 참조 <a href="#/database/schema-changes#version-4-6">버전 4.6</a>.</li>
</ul>
<h3 id="a-trigger-s-own-job-timeout">트리거의 자신의 작업 타임 아웃</h3>
<p>4.10에서 <code>WithJobTimeout</code>은 트리거의 예산을 겨냥하여 데이터에 보관하고 작업의 앞, 작업 유형의 <code>[JobTimeout]</code> 및 스케줄러의 기본; <code>TimeSpan.Zero</code>는 타임 아웃을 의미합니다. <code>AddJobTimeout</code>없이 아무런 영향을 미치지 않습니다. 작업을 알아보세요. <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></p>
<h3 id="the-scheduler-s-default-instruction">스케줄러의 기본 명령</h3>
<p>지시가 명시되지 않은 트리거는 스케줄러의 <code>DefaultMisfireHandling</code>가 예정될 때 (4.6):</p>
<pre data-lang="csharp"><code>// A trigger nobody gave an instruction skips what it missed and waits for its next time.
services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt;
    options.DefaultMisfireHandling = Quartz.DefaultMisfireHandling.DoNothing));</code></pre>
<table>
<thead>
<tr>
<th><code>DefaultMisfireHandling</code></th>
<th>간단한 트리거</th>
<th>Cron, 달력 간격, 매일 시간 간격, recurrence</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmartPolicy</code> (기본값)</td>
<td><code>SmartPolicy</code></td>
<td><code>SmartPolicy</code></td>
</tr>
<tr>
<td><code>IgnoreMisfires</code></td>
<td><code>IgnoreMisfires</code></td>
<td><code>IgnoreMisfires</code></td>
</tr>
<tr>
<td><code>FireAndProceed</code></td>
<td><code>FireNow</code></td>
<td><code>FireAndProceed</code></td>
</tr>
<tr>
<td><code>DoNothing</code></td>
<td><code>NextWithRemainingCount</code></td>
<td><code>DoNothing</code></td>
</tr>
</tbody></table>
<ul>
<li>간단한 트리거는 마지막 두 가지에 대한 정확한 일치가 없습니다. <code>FireNow</code> 실행 이제 한 번 및 반복 트리거의 나머지 반복을 다시 한번. <code>NextWithRemainingCount</code>는 실행된 실행로 실행된 실행를, 그래서 시리즈 끝이 있는 곳에 있습니다; 불이 불이 실행을 불이 켜지 않는 한발 트리거.</li>
<li>당신의 자신의 트리거 유형은 자신의 스마트 정책을 유지합니다.</li>
<li>주된 승리, <code>SmartPolicy</code> 포함. <code>WithMisfireInstruction(…)</code> 통화, <code>MisfireInstructionCode</code>, 속성 또는 JSON 일정의 <code>MisfireInstruction</code>의 할당, 그리고 트리거는 저장소에서 읽거나 모든 상태에 강제로 읽습니다. 명령이 왼쪽된 unset은 기본값을 가지고 있습니다.</li>
<li><code>ScheduleJob</code>, <code>ScheduleJobs</code>, <code>ScheduleTrigger</code>, <code>RescheduleJob</code>에 의해 해결 된 저장소은 맵핑 된 지시를 보유하고 있습니다. Triggers 이미 저장 유지 그들의. HTTP API에 예정된 트리거는 탈선을 도착하므로 명령을 유지시켜서 보내졌습니다.</li>
<li>Flat key: <code>quartz.scheduler.defaultMisfireHandling</code>. 각 노드는 자체적으로 적용하므로 각 노드에 동일하게 설정한다.</li>
</ul>
<h2 id="retry-policies">Retry Policies</h2>
<p>재발 정책은 작업이 끝나고, 고정, 폭발 또는 대기의 명시적 인 테이블에 트리거를 다시 불립니다. (무불은 결코 일어난 걸려있는 징수입니다; 재발은 실패한 발포를 따릅니다.)</p>
<pre data-lang="csharp"><code>.WithRetryPolicy(RetryPolicy.Exponential(maxAttempts: 3, initialDelay: TimeSpan.FromSeconds(30)))</code></pre>
<ul>
<li>자체의 정책이없는 트리거는 작업 유형의 <code>[RetryPolicy]</code> 또는 스케줄러 <code>UseDefaultRetryPolicy</code>를 상속합니다. <code>RetryPolicy.None</code>는 모두 거부합니다.</li>
<li>재발행은 트리거의 다음 예정된 발생을 방해하지 않으며 반복적인 수를 사용하지 않습니다.</li>
<li>시도가 실행되면 트리거는 일반 일정으로 돌아갑니다. 오류 상태는 아닙니다.</li>
</ul>
<p><code>RefireImmediately</code>이 0 지연 재량이 아닌 이유를 포함하여 재량 작업이 재량. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></p>
<h2 id="continuations">후속 작업</h2>
<p><code>StartAfter</code>은 다른 트리거의 실행 후에 트리거 시작을 한 번에 대신합니다. 트리거는 <code>TriggerState.Awaiting</code>에 저장되며 아무것도 취득하지 않습니다. 부모의 발포가 끝난 방법에 따라, 그 완료는 일반 일정으로 트리거를 해제하거나 그것을 버려.</p>
<pre data-lang="csharp"><code>public sealed class TutorialContinuation
{
    public async ValueTask Schedule(IScheduler scheduler, CancellationToken cancellationToken)
    {
        // The trigger is ordinary in every way except when it fires: it is stored in
        // TriggerState.Awaiting, nothing acquires it, and the import's completion settles it.
        ITrigger reconcile = TriggerBuilder.Create&lt;ReconcileJob&gt;(scheduler.TimeProvider)
            .WithIdentity("reconcile", "nightly")
            .ForJob("reconcile", "nightly")
            .StartAfter(new TriggerKey("import", "nightly"), ContinuationCondition.OnSuccess)
            .Build();

        await scheduler.ScheduleJob(reconcile, cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li>조건은 플래그입니다: <code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancellation</code>, <code>OnVeto</code>, 또는 <code>OnAnyOutcome</code> 모든 4.</li>
<li>트리거의 일정으로 구성 : <code>StartAfter</code> 플러스 <code>WithCronSchedule</code>는 "이 cron을 한번 가져 오기가 완료되었습니다"</li>
<li>저장은 대기를 보유하므로 다시 시작을 살아납니다. 릴리스 또는 디카운트가 노드가 될 필요가 없습니다.</li>
<li>연속은 한 번 출시되거나 버려집니다. "밤 근무가 실패 할 때마다 정리를 실행, <code>JobChainingJobListener</code>을 사용하여 "와 같은 재순환 조건 사슬을 위해.</li>
</ul>
<p>삭제 된 부모가 왜 재발행이 아무것도 방출하지 않는지를 포함하여 <a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a>를보십시오.</p>
<h2 id="overlap-policies">Overlap Policies</h2>
<p>4.3에서 트리거는 그 후의 첫 번째는 여전히 실행되는 동안 그 실행 중 하나가 될 때 무슨 일이 일어나는지 말한다 :</p>
<pre data-lang="csharp"><code>.WithOverlapPolicy(OverlapPolicy.Skip) // or BufferOne, CancelPrevious, AllowAll</code></pre>
<ul>
<li><code>Default</code>은 실행 한 옆에 시작, 모든 트리거는 4.3 전에했다.</li>
<li><code>[DisallowConcurrentExecution]</code> 에 작업 여전히 승리, 어떤 정책.</li>
</ul>
<p>Overlap 정책을 참조하십시오. <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></p>
<h2 id="execution-groups">실행 그룹</h2>
<p>실행 그룹은 작업의 리소스 요구 (예를 들어, 트리거에 옵션 태그입니다. <code>"batch-jobs"</code>, <code>"high-cpu"</code>). 각 스케줄러 노드는 그룹이 한 번에 사용하는 방법을 제한 할 수 있으므로 리소스 - 무거운 작업은 다른 작업을 수행하지 않습니다.</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithExecutionGroup("batch-jobs")
    // ...
    .Build();</code></pre>
<p><a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a>를 참조하십시오. 클러스터 노드가 트리거를 실행하는 제어하려면 <a href="#/quartz-4.x/tutorial/node-affinity">Node Affinity</a>를 참조하십시오.</p>
<h2 id="calendars">캘린더</h2>
<p>트리거의 일정에서 시간의 블록을 제외 : 예를 들어, 오전 9시 30 분에 매주 실행을 불이 켜져 비즈니스의 휴일을 제외하는 캘린더. 트리거가 저장될 때 트리거와 관련이 있습니다. 캘린더는 <code>ICalendar</code>을 구현하는 객체입니다.</p>
<pre data-lang="csharp"><code>namespace Quartz
{
    public interface ICalendar
    {
        string? Description { get; set; }

        ICalendar? CalendarBase { get; set; }

        bool IsTimeIncluded(DateTimeOffset timeUtc);

        DateTimeOffset GetNextIncludedTimeUtc(DateTimeOffset timeUtc);

        ICalendar Clone();
    }
}</code></pre>
<ul>
<li><code>CalendarBase</code> 체인 캘린더 : 캘린더 또는 기본이 제외되면 시간이 제외됩니다. "공휴일 및 영업 시간"은 두 가지 캘린더이며 다른 사람에 따라 하나.</li>
<li><code>RAMJobStore</code>은 캘린더 인스턴스를 보유하고 복제를 반환합니다.</li>
<li>영구 저장소은 serialized blob로 달력을, 그래서 형성한 serializer는 그것을 뒤 읽을 수 있어야 합니다. <code>Quartz.Impl.Calendar</code>의 캘린더는 JSON serializers를 위한 serializers로 배송됩니다. 자체의 캘린더는 <code>CalendarSerializer&lt;T&gt;</code>가 등록해야 합니다. <a href="#/quartz-4.x/packages/system-text-json">System.Text.Json serialization</a>를 참조하십시오.</li>
</ul>
<p>달력은 밀리 초로 좁은 시간, 그러나 일반적으로 <code>HolidayCalendar</code>가하는 전체 일 제외. <code>AddExcludedDay(DateOnly day)</code>로 채우십시오.</p>
<p>일정은 이름 아래 스케줄러에 등록되며 트리거는 그 이름에 의해 참조됩니다. 트리거의 모든 수는 하나의 캘린더를 사용할 수 있습니다.</p>
<pre data-lang="csharp"><code>HolidayCalendar holidays = new();
holidays.AddExcludedDay(new DateOnly(2026, 12, 24));

await scheduler.AddCalendar("myHolidays", holidays);

ITrigger t = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob("myJob")
    .WithCronSchedule("0 30 9 ? * *")  // execute job daily at 9:30
    .WithCalendarName("myHolidays")    // but not on holidays
    .Build();

ITrigger t2 = TriggerBuilder.Create()
    .WithIdentity("myTrigger2")
    .ForJob("myJob2")
    .WithCronSchedule("0 30 11 ? * *") // execute job daily at 11:30
    .WithCalendarName("myHolidays")    // but not on holidays
    .Build();

// Use H (hash) to spread triggers across time instead of a fixed schedule.
// The trigger identity is used as the hash seed, so each trigger fires at a unique time.
ITrigger t3 = TriggerBuilder.Create()
    .WithIdentity("myTrigger3")
    .ForJob("myJob3")
    .WithCronSchedule("0 H H(9-17) * * ?") // a hash-derived time during business hours
    .WithCalendarName("myHolidays")
    .Build();

// .. schedule jobs with triggers</code></pre>
<p>제외된 기간에 떨어지는 것은 건너뛰는 것입니다.</p>
<p>이미 찍은 이름 아래 캘린더를 등록하면 <code>AddCalendarOptions</code>의 두 부분 모두 설정하지 않는 한 거부됩니다.</p>
<pre data-lang="csharp"><code>await scheduler.AddCalendar("myHolidays", holidays, new AddCalendarOptions
{
    Replace = true,        // there is already a calendar under this name
    UpdateTriggers = true, // recompute the next fire time of every trigger using it
});</code></pre>
<p><code>UpdateTriggers</code>없이, 트리거는 이미 오래된 달력에 대해 예정되어있는 실행 시간을 유지; 새로운 배아는 다음 시간을 적용한다 각 트리거는 자신의에 재결합.</p>
<p>설정 시간에 캘린더를 등록하려면 <code>q.AddCalendar&lt;T&gt;</code>을 사용하십시오.</p>
<pre data-lang="csharp"><code>q.AddCalendar&lt;HolidayCalendar&gt;("myHolidays", new AddCalendarOptions { Replace = true }, calendar =&gt;
{
    calendar.AddExcludedDay(new DateOnly(2026, 12, 24));
});</code></pre>
<p><code>Quartz.Impl.Calendar</code> 네임스페이스의 다른 <code>ICalendar</code> 구현: <code>AnnualCalendar</code> (매년 동일일), <code>CronCalendar</code>, <code>DailyCalendar</code> (매일 시간 범위), <code>HolidayCalendar</code>, <code>MonthlyCalendar</code> 및 <code>WeeklyCalendar</code>.</p>
<h2 id="upcoming-fire-times">다가오는 실행 시간</h2>
<p>4.7에서 <code>GetUpcomingFireTimes</code>은 예정된 트리거가 다음 실행를 답합니다.</p>
<pre data-lang="csharp"><code>// The next ten fire times, in UTC; null when there is no such trigger.
List&lt;DateTimeOffset&gt;? fireTimes = await scheduler.GetUpcomingFireTimes(new TriggerKey("myTrigger"), count: 10);</code></pre>
<ul>
<li>모든 트리거 유형에 대 한 작동 합니다. 이 목록은 트리거의 다음 실행 시간에서 시작되며 트리거의 자신의 시간대에 일정을 따르고 캘린더를 제외한 모든 것을 건너 뛰고 그 끝에서 중지합니다.</li>
<li><code>count</code>은 1 ~ 100입니다. 일정이 더 빨리 종료 될 때 목록이 단축되고, 다시 실행을 불지 않는 트리거를 비우는 것입니다.</li>
<li>다음 실행 시간 만 완료에서 측정 된 간단한 트리거 : 나중에 완료하기 전에 한 번의 간격을 시작합니다. 실행 동안, 그 다음 시간은 규정입니다. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></li>
<li>일시 중지된 트리거는 재개 전에 한 번 다시 실행을 밝힙니다.</li>
<li><code>HttpScheduler</code>에서 하나의 요청입니다. 호스트는 시간을 계산합니다. HTTP API에서 <a href="#/quartz-4.x/packages/http-api#upcoming-fire-times">다가오는 실행 시간</a>을 참조하십시오.</li>
<li>트리거를 위해 당신은 예정되지 않은, <a href="#/quartz-4.x/tutorial/testing#level-0-schedules-with-no-scheduler">TriggerFireTimes</a>을 사용합니다.</li>
</ul>
<h2 id="describing-a-schedule">일정을 설명하는 설명</h2>
<p>4.8에서 <code>DescribeSchedule()</code>은 트리거의 자신의 시간대에 영어의 트리거의 일정을 말한다 :</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weekday-report")
    .ForJob("report")
    .WithCronSchedule("0 0 7 ? * MON-FRI", x =&gt; x.InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("America/Chicago")))
    .Build();

// "Every weekday at 07:00 (America/Chicago)": for a person to read, never to parse.
string? schedule = trigger.DescribeSchedule();</code></pre>
<p>디스플레이 전용. 단어는 어떤 릴리스에서 변경할 수 있습니다: 그것을 파싱하지 마십시오, 그것을 비교하거나 저장하십시오. 일정에 대한 트리거의 자신의 구성원을 읽으십시오.</p>
<table>
<thead>
<tr>
<th>트리거</th>
<th>예제</th>
</tr>
</thead>
<tbody><tr>
<td>Cron</td>
<td><code>Every weekday at 07:00 (America/Chicago)</code>, <code>At 12:00 on the last day of every month (UTC)</code></td>
</tr>
<tr>
<td>간단한 설명.</td>
<td><code>Every 5 minutes, 3 times</code>, <code>30 seconds after each run completes</code>, <code>Once</code>을 설명합니다. 시간대가 없습니다.</td>
</tr>
<tr>
<td>캘린더 간격</td>
<td><code>Every 2 months (UTC)</code></td>
</tr>
<tr>
<td>매일 시간 간격</td>
<td><code>Every 15 minutes from 09:00 to 17:00, Monday to Friday (UTC)</code></td>
</tr>
<tr>
<td>재발견</td>
<td><code>Monthly on the second Tuesday (UTC)</code></td>
</tr>
</tbody></table>
<ul>
<li>Cron은 초, 범위, 단계, 목록, 이름, <code>L</code>, <code>LW</code>, <code>W</code>, <code>#</code>, 년 필드 및 <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">CronFormat.Unix</a>를 포함합니다. 구문은 표현 자체가 아닌 모양: <code>0 0-5 9-17 * * ? (UTC)</code>. <code>BYSETPOS</code>, <code>BYWEEKNO</code> 또는 <code>BYYEARDAY</code>의 재발행 규칙입니다.</li>
<li>달력이있는 트리거는 <code>, excluding calendar 'holidays'</code>을 추가합니다.</li>
<li>달력 간격 또는 재발견 트리거의 일의 시간은 시작 시간에서 온다, 텍스트가 나타낸다.</li>
<li>그것은 트리거를 위해 <code>null</code>를 대답합니다 그것은 당신의 자신의 <code>ITrigger</code>와 같은 알고 있지 않습니다.</li>
<li>대쉬보드는 이 텍스트를 보여준다. <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">HTTP API</a>의 트리거 목록은 <code>scheduleDescription</code>로 나뉩니다. <a href="#/quartz-4.x/packages/dashboard#the-schedule-and-fire-times">↗ 일정과 실행 시간</a></li>
</ul>
`,
  en: `<p>Options common to every trigger type. The types themselves have lessons of their own.</p>
<h2 id="common-trigger-attributes">Common Trigger Attributes</h2>
<p>Every trigger has a <code>TriggerKey</code> identity and these properties, set with <code>TriggerBuilder</code>:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobKey</code></td>
<td>the job to execute when the trigger fires</td>
</tr>
<tr>
<td><code>StartTimeUtc</code></td>
<td>when the schedule comes into effect, as a <code>DateTimeOffset</code></td>
</tr>
<tr>
<td><code>EndTimeUtc</code></td>
<td>when the schedule stops being in effect</td>
</tr>
</tbody></table>
<ul>
<li>For some trigger types the trigger fires at the start time; for others the start time only marks when
the schedule begins. A trigger stored in January with the schedule "every 5th day of the month" and a
<code>StartTimeUtc</code> of April 1st first fires months later.</li>
<li>The end time is the last instant at which the trigger may fire. A fire time exactly equal to it fires;
the schedule stops at the first instant after it. With "every 5th day of the month" and an end time of
July 1st, the last firing is June 5th. The rule is the same for every trigger type.</li>
</ul>
<h2 id="priority">Priority</h2>
<p>When more triggers are due at once than there are free worker threads, priority decides which fire
first. If N triggers are due and Z threads are free, the Z triggers with the highest priority run first.</p>
<ul>
<li>Default: 5.</li>
<li>Any integer, positive or negative. Larger is higher: 7 beats 5.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
Priorities are only compared when triggers have the same fire time. A trigger scheduled to fire at 10:59 will always fire before one scheduled to fire at 11:00.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 
When a trigger's job is detected to require recovery, its recovery is scheduled with the same priority as the original trigger.</p>
</blockquote>
<h2 id="time-zones">Time Zones</h2>
<p>Cron, calendar-interval, daily time-interval and recurrence triggers read their schedule in a time zone. A
trigger given none reads as <code>TimeZoneInfo.Local</code>: the developer's machine in development, and often UTC in
a container. Name it with <code>InTimeZone(…)</code> on the trigger, or once for the scheduler.</p>
<h3 id="the-scheduler-s-default-time-zone">The scheduler's default time zone</h3>
<p>A trigger whose zone nobody stated takes the scheduler's <code>DefaultTimeZone</code> when it is scheduled (4.7):</p>
<pre data-lang="csharp"><code>// A cron, calendar-interval, daily or recurrence trigger that names no zone reads its schedule in UTC,
// whatever zone the machine is in.
services.AddQuartz(q =&gt; q.UseDefaultTimeZone(TimeZoneInfo.Utc));</code></pre>
<ul>
<li>Default <code>null</code>: <code>TimeZoneInfo.Local</code>, as before 4.7.</li>
<li><strong>Stated wins, <code>TimeZoneInfo.Local</code> included.</strong> <code>InTimeZone(…)</code>, a <code>CronExpression</code> built with a zone,
an attribute's or the JSON schedule's <code>TimeZone</code>, the XML file's <code>&lt;time-zone&gt;</code>, and a trigger read from
a store or deserialized all state it. <code>InTimeZone(null)</code> states none.</li>
<li>Resolved by <code>ScheduleJob</code>, <code>ScheduleJobs</code>, <code>ScheduleTrigger</code> and <code>RescheduleJob</code>, before the first fire
time is computed, so the store holds the zone. Triggers already stored keep theirs. A trigger scheduled
over the HTTP API arrives deserialized, so it keeps the zone the client gave it.</li>
<li>Simple triggers and <code>TriggerJob</code>'s one-shot triggers have no zone. A <code>CronExpression</code> used on its own
reads its own.</li>
<li>A daily time-interval schedule's <code>EndingDailyAfterCount</code> works out the window's end when the trigger is
built, in its <code>InTimeZone</code> zone or else the machine's: the default does not reach it. The two give the
same end except on a day either zone changes its clocks. Name the zone with <code>InTimeZone</code> if that day
matters.</li>
<li>Configuration: <code>Scheduler:DefaultTimeZone</code> or the flat key <code>quartz.scheduler.defaultTimeZone</code>, an IANA
or Windows id; an id the system cannot resolve stops the scheduler starting. Each node applies its own,
so set the same on every node.</li>
</ul>
<h2 id="misfire-instructions">Misfire Instructions</h2>
<p>A misfire occurs when a persistent trigger misses its firing time because the scheduler was shut down or
the thread pool had no free thread. When the scheduler starts, it finds misfired persistent triggers and
updates each by its own misfire instruction.</p>
<p>Each trigger family has its own enum of instructions: <code>SimpleTriggerMisfireInstruction</code>,
<code>CronTriggerMisfireInstruction</code>, <code>CalendarIntervalTriggerMisfireInstruction</code>,
<code>DailyTimeIntervalTriggerMisfireInstruction</code> and <code>RecurrenceTriggerMisfireInstruction</code>. Set it on that
family's schedule builder, so only its values are in scope:</p>
<pre data-lang="csharp"><code>.WithSimpleSchedule(x =&gt; x
    .WithInterval(TimeSpan.FromMinutes(5))
    .RepeatForever()
    .WithMisfireInstruction(SimpleTriggerMisfireInstruction.NextWithRemainingCount))</code></pre>
<p>Every family has:</p>
<ul>
<li><code>SmartPolicy</code>, the default unless the scheduler's
<a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">default instruction</a> says otherwise. The trigger resolves it to
one of its own instructions when the misfire is handled; only <code>SimpleTrigger</code> looks at anything to decide.</li>
<li><code>IgnoreMisfires</code>, which fires every missed firing as fast as it can once the scheduler is back.</li>
</ul>
<table>
<thead>
<tr>
<th>Trigger family</th>
<th><code>SmartPolicy</code> resolves to</th>
<th>Which means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Simple</strong>, <code>RepeatCount = 0</code></td>
<td><code>SimpleTriggerMisfireInstruction.FireNow</code></td>
<td>fire the missed occurrence immediately</td>
</tr>
<tr>
<td><strong>Simple</strong>, repeating forever</td>
<td><code>SimpleTriggerMisfireInstruction.NextWithRemainingCount</code></td>
<td>skip what was missed and wait for the next scheduled time</td>
</tr>
<tr>
<td><strong>Simple</strong>, a finite repeat count</td>
<td><code>SimpleTriggerMisfireInstruction.NowWithExistingCount</code></td>
<td>fire now and keep the remaining count, so the series runs to its full length</td>
</tr>
<tr>
<td><strong>Cron</strong></td>
<td><code>CronTriggerMisfireInstruction.FireAndProceed</code></td>
<td>fire once now, then continue the schedule</td>
</tr>
<tr>
<td><strong>Calendar interval</strong></td>
<td><code>CalendarIntervalTriggerMisfireInstruction.FireAndProceed</code></td>
<td>the same</td>
</tr>
<tr>
<td><strong>Daily time interval</strong></td>
<td><code>DailyTimeIntervalTriggerMisfireInstruction.FireAndProceed</code></td>
<td>the same</td>
</tr>
<tr>
<td><strong>Recurrence (RRULE)</strong></td>
<td><code>RecurrenceTriggerMisfireInstruction.FireAndProceed</code></td>
<td>the same</td>
</tr>
</tbody></table>
<p>However many firings were missed, a resolved instruction fires <strong>once</strong> at most: the trigger moves
forward and is not replayed. Only <code>IgnoreMisfires</code> replays them. To run a past range you choose, whatever
the instruction did, see <a href="#/quartz-4.x/how-tos/backfill">Backfill</a>.</p>
<h3 id="a-trigger-s-own-misfire-threshold">A trigger's own misfire threshold</h3>
<p>A firing later than the misfire threshold is a misfire. The threshold is the store's <code>MisfireThreshold</code>
(one minute persistent, five seconds in memory) unless the trigger has one of its own (4.6):</p>
<pre data-lang="csharp"><code>// Behind a quota, this report may start up to fifteen minutes late and still be worth running.
// Every other trigger keeps the store's threshold.
ITrigger report = TriggerBuilder.Create()
    .WithIdentity("nightly-report")
    .ForJob("report")
    .WithCronSchedule("0 0 2 * * ?")
    .WithMisfireThreshold(TimeSpan.FromMinutes(15))
    .Build();</code></pre>
<ul>
<li>Shorter or longer than the store's. Positive, in whole milliseconds.</li>
<li>Both stores apply it everywhere they decide a misfire: acquisition, the misfire scan, a trigger let go
from <code>BLOCKED</code>, a resumed trigger, a replaced calendar.</li>
<li>Set it for work that waits behind a <a href="#/quartz-4.x/tutorial/execution-groups#configuring-execution-limits">quota</a> or
<a href="#/quartz-4.x/how-tos/overlap-policy"><code>BufferOne</code></a>, instead of raising the store's threshold for every trigger.</li>
<li>Also on <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes"><code>[CronTrigger]</code> and <code>[SimpleTrigger]</code></a>, the
<a href="#/quartz-4.x/configuration/json">JSON schedule</a>, the XML file's <code>&lt;misfire-threshold&gt;</code>,
<code>TriggerDetailsUpdate.WithMisfireThreshold</code> and the dashboard's <em>Edit details</em>. <code>null</code> in an update puts
the trigger back on the store's.</li>
<li><strong>Cluster:</strong> stored in <code>QRTZ_TRIGGERS.MISFIRE_THRESHOLD</code>. A 4.5 node ignores it and judges every trigger
by the store's threshold, so roll every node to 4.6 before you rely on it. See
<a href="#/database/schema-changes#version-4-6">Version 4.6</a>.</li>
</ul>
<h3 id="a-trigger-s-own-job-timeout">A trigger's own job timeout</h3>
<p>From 4.10, <code>WithJobTimeout</code> gives a trigger's firings a budget of their own, kept in its data, ahead of its
job's, the job type's <code>[JobTimeout]</code> and the scheduler's default; <code>TimeSpan.Zero</code> means no timeout. Nothing
enforces it without <code>AddJobTimeout</code>. See <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">Timing a job out</a>.</p>
<h3 id="the-scheduler-s-default-instruction">The scheduler's default instruction</h3>
<p>A trigger whose instruction nobody stated takes the scheduler's <code>DefaultMisfireHandling</code> when it is
scheduled (4.6):</p>
<pre data-lang="csharp"><code>// A trigger nobody gave an instruction skips what it missed and waits for its next time.
services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt;
    options.DefaultMisfireHandling = Quartz.DefaultMisfireHandling.DoNothing));</code></pre>
<table>
<thead>
<tr>
<th><code>DefaultMisfireHandling</code></th>
<th>Simple trigger</th>
<th>Cron, calendar interval, daily time interval, recurrence</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmartPolicy</code> (default)</td>
<td><code>SmartPolicy</code></td>
<td><code>SmartPolicy</code></td>
</tr>
<tr>
<td><code>IgnoreMisfires</code></td>
<td><code>IgnoreMisfires</code></td>
<td><code>IgnoreMisfires</code></td>
</tr>
<tr>
<td><code>FireAndProceed</code></td>
<td><code>FireNow</code></td>
<td><code>FireAndProceed</code></td>
</tr>
<tr>
<td><code>DoNothing</code></td>
<td><code>NextWithRemainingCount</code></td>
<td><code>DoNothing</code></td>
</tr>
</tbody></table>
<ul>
<li>A simple trigger has no exact match for the last two. <code>FireNow</code> fires once now and re-anchors a
repeating trigger's remaining repeats there. <code>NextWithRemainingCount</code> counts the missed firings as
fired, so the series ends where it would have; a one-shot trigger that misfires never fires.</li>
<li>A trigger type of your own keeps its own smart policy.</li>
<li><strong>Stated wins, <code>SmartPolicy</code> included.</strong> A <code>WithMisfireInstruction(…)</code> call, an assignment of
<code>MisfireInstructionCode</code>, an attribute's or the JSON schedule's <code>MisfireInstruction</code>, and a trigger read
from a store or deserialized all state it. Only an instruction left unset takes the default.</li>
<li>Resolved by <code>ScheduleJob</code>, <code>ScheduleJobs</code>, <code>ScheduleTrigger</code> and <code>RescheduleJob</code>, so the store holds the
mapped instruction. Triggers already stored keep theirs. A trigger scheduled over the HTTP API arrives
deserialized, so it keeps the instruction it was sent with.</li>
<li>Flat key: <code>quartz.scheduler.defaultMisfireHandling</code>. Each node applies its own, so set the same on every
node.</li>
</ul>
<h2 id="retry-policies">Retry Policies</h2>
<p>A retry policy re-fires a trigger after its job throws, on a fixed, exponential or explicit table of
waits. (A misfire is a firing that never happened; a retry follows a firing that failed.)</p>
<pre data-lang="csharp"><code>.WithRetryPolicy(RetryPolicy.Exponential(maxAttempts: 3, initialDelay: TimeSpan.FromSeconds(30)))</code></pre>
<ul>
<li>A trigger with no policy of its own inherits its job type's <code>[RetryPolicy]</code> or the scheduler's
<code>UseDefaultRetryPolicy</code>. <code>RetryPolicy.None</code> refuses both.</li>
<li>A retry never displaces the trigger's next scheduled occurrence and uses no repeat count.</li>
<li>When attempts run out, the trigger returns to its ordinary schedule, not to an error state.</li>
</ul>
<p>See <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a>, including why <code>RefireImmediately</code> is not
a zero-delay retry.</p>
<h2 id="continuations">Continuations</h2>
<p><code>StartAfter</code> makes a trigger start after another trigger's firing instead of at a time. The trigger is
stored in <code>TriggerState.Awaiting</code> and nothing acquires it. Depending on how the parent's firing ended,
its completion releases the trigger into the ordinary schedule or discards it.</p>
<pre data-lang="csharp"><code>public sealed class TutorialContinuation
{
    public async ValueTask Schedule(IScheduler scheduler, CancellationToken cancellationToken)
    {
        // The trigger is ordinary in every way except when it fires: it is stored in
        // TriggerState.Awaiting, nothing acquires it, and the import's completion settles it.
        ITrigger reconcile = TriggerBuilder.Create&lt;ReconcileJob&gt;(scheduler.TimeProvider)
            .WithIdentity("reconcile", "nightly")
            .ForJob("reconcile", "nightly")
            .StartAfter(new TriggerKey("import", "nightly"), ContinuationCondition.OnSuccess)
            .Build();

        await scheduler.ScheduleJob(reconcile, cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li>The condition is flags: <code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancellation</code>, <code>OnVeto</code>, or <code>OnAnyOutcome</code> for all
four.</li>
<li>It composes with the trigger's schedule: <code>StartAfter</code> plus <code>WithCronSchedule</code> is "start this cron once
the import has finished".</li>
<li>The store holds the wait, so it survives a restart. The node that releases or discards it need not be
the node that scheduled it.</li>
<li>A continuation is released or discarded <strong>once</strong>. For a recurring conditional chain, such as "run the
cleanup whenever the nightly job fails", use <code>JobChainingJobListener</code>.</li>
</ul>
<p>See <a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a>, including what a deleted parent does and why a
retry releases nothing.</p>
<h2 id="overlap-policies">Overlap Policies</h2>
<p>From 4.3, a trigger says what happens when one of its firings comes due while its last one still runs:</p>
<pre data-lang="csharp"><code>.WithOverlapPolicy(OverlapPolicy.Skip) // or BufferOne, CancelPrevious, AllowAll</code></pre>
<ul>
<li><code>Default</code> starts it beside the running one, as every trigger did before 4.3.</li>
<li><code>[DisallowConcurrentExecution]</code> on the job still wins, whatever the policy.</li>
</ul>
<p>See <a href="#/quartz-4.x/how-tos/overlap-policy">Overlap Policy</a>.</p>
<h2 id="execution-groups">Execution Groups</h2>
<p>An <strong>execution group</strong> is an optional tag on a trigger that names the job's resource needs (e.g.
<code>"batch-jobs"</code>, <code>"high-cpu"</code>). Each scheduler node can limit how many threads a group uses at once, so
resource-heavy jobs do not starve other work.</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithExecutionGroup("batch-jobs")
    // ...
    .Build();</code></pre>
<p>See <a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a>. To control <em>which cluster node</em> runs a trigger, see
<a href="#/quartz-4.x/tutorial/node-affinity">Node Affinity</a>.</p>
<h2 id="calendars">Calendars</h2>
<p>A calendar excludes blocks of time from a trigger's schedule: for example, a trigger that fires every
weekday at 9:30 am, with a calendar that excludes the business's holidays. Calendars are associated with
triggers when the trigger is stored. A calendar is any object implementing <code>ICalendar</code>:</p>
<pre data-lang="csharp"><code>namespace Quartz
{
    public interface ICalendar
    {
        string? Description { get; set; }

        ICalendar? CalendarBase { get; set; }

        bool IsTimeIncluded(DateTimeOffset timeUtc);

        DateTimeOffset GetNextIncludedTimeUtc(DateTimeOffset timeUtc);

        ICalendar Clone();
    }
}</code></pre>
<ul>
<li><code>CalendarBase</code> chains calendars: a time is excluded if the calendar or its base excludes it. "Not on
holidays and not outside business hours" is two calendars, one based on the other.</li>
<li><code>RAMJobStore</code> holds your calendar instance and returns clones.</li>
<li>A persistent store writes the calendar as a serialized blob, so the configured serializer must be able
to read it back. The calendars in <code>Quartz.Impl.Calendar</code> ship with serializers for both JSON serializers;
a calendar of your own needs a <code>CalendarSerializer&lt;T&gt;</code> registered with it. See
<a href="#/quartz-4.x/packages/system-text-json">System.Text.Json serialization</a>.</li>
</ul>
<p>Calendars can exclude time as narrow as a millisecond, but usually exclude whole days, which
<code>HolidayCalendar</code> does. Fill it with <code>AddExcludedDay(DateOnly day)</code>.</p>
<p>Calendars are registered with the scheduler under a name, and triggers refer to them by that name. Any
number of triggers can use one calendar:</p>
<pre data-lang="csharp"><code>HolidayCalendar holidays = new();
holidays.AddExcludedDay(new DateOnly(2026, 12, 24));

await scheduler.AddCalendar("myHolidays", holidays);

ITrigger t = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob("myJob")
    .WithCronSchedule("0 30 9 ? * *")  // execute job daily at 9:30
    .WithCalendarName("myHolidays")    // but not on holidays
    .Build();

ITrigger t2 = TriggerBuilder.Create()
    .WithIdentity("myTrigger2")
    .ForJob("myJob2")
    .WithCronSchedule("0 30 11 ? * *") // execute job daily at 11:30
    .WithCalendarName("myHolidays")    // but not on holidays
    .Build();

// Use H (hash) to spread triggers across time instead of a fixed schedule.
// The trigger identity is used as the hash seed, so each trigger fires at a unique time.
ITrigger t3 = TriggerBuilder.Create()
    .WithIdentity("myTrigger3")
    .ForJob("myJob3")
    .WithCronSchedule("0 H H(9-17) * * ?") // a hash-derived time during business hours
    .WithCalendarName("myHolidays")
    .Build();

// .. schedule jobs with triggers</code></pre>
<p>A firing that falls in an excluded period is skipped.</p>
<p>Registering a calendar under a name that is already taken is refused unless you set both parts of
<code>AddCalendarOptions</code>:</p>
<pre data-lang="csharp"><code>await scheduler.AddCalendar("myHolidays", holidays, new AddCalendarOptions
{
    Replace = true,        // there is already a calendar under this name
    UpdateTriggers = true, // recompute the next fire time of every trigger using it
});</code></pre>
<p>Without <code>UpdateTriggers</code>, triggers already scheduled against the old calendar keep their computed fire
times; the new exclusions apply the next time each trigger recomputes on its own.</p>
<p>To register a calendar at configuration time, use <code>q.AddCalendar&lt;T&gt;</code>:</p>
<pre data-lang="csharp"><code>q.AddCalendar&lt;HolidayCalendar&gt;("myHolidays", new AddCalendarOptions { Replace = true }, calendar =&gt;
{
    calendar.AddExcludedDay(new DateOnly(2026, 12, 24));
});</code></pre>
<p>Other <code>ICalendar</code> implementations in the <code>Quartz.Impl.Calendar</code> namespace: <code>AnnualCalendar</code> (the same
days every year), <code>CronCalendar</code>, <code>DailyCalendar</code> (a time range each day), <code>HolidayCalendar</code>,
<code>MonthlyCalendar</code> and <code>WeeklyCalendar</code>.</p>
<h2 id="upcoming-fire-times">Upcoming fire times</h2>
<p>From 4.7, <code>GetUpcomingFireTimes</code> answers what a scheduled trigger fires next:</p>
<pre data-lang="csharp"><code>// The next ten fire times, in UTC; null when there is no such trigger.
List&lt;DateTimeOffset&gt;? fireTimes = await scheduler.GetUpcomingFireTimes(new TriggerKey("myTrigger"), count: 10);</code></pre>
<ul>
<li>It works for every trigger type. The list starts at the trigger's next fire time and follows its schedule
in the trigger's own time zone, skipping what its calendar excludes and stopping at its end time.</li>
<li><code>count</code> is 1 to 100. The list is shorter when the schedule ends sooner, and empty for a trigger that does
not fire again.</li>
<li>A simple trigger <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a> answers its next
fire time only: each later run starts an interval after the one before it completes. While a firing runs,
that next time is provisional.</li>
<li>A paused trigger answers the times it would fire once resumed, before misfire handling.</li>
<li>On an <code>HttpScheduler</code> it is one request; the host computes the times. See
<a href="#/quartz-4.x/packages/http-api#upcoming-fire-times">Upcoming fire times</a> in the HTTP API.</li>
<li>For a trigger you have not scheduled, use <a href="#/quartz-4.x/tutorial/testing#level-0-schedules-with-no-scheduler"><code>TriggerFireTimes</code></a>.</li>
</ul>
<h2 id="describing-a-schedule">Describing a schedule</h2>
<p>From 4.8, <code>DescribeSchedule()</code> says a trigger's schedule in English, in the trigger's own time zone:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weekday-report")
    .ForJob("report")
    .WithCronSchedule("0 0 7 ? * MON-FRI", x =&gt; x.InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("America/Chicago")))
    .Build();

// "Every weekday at 07:00 (America/Chicago)": for a person to read, never to parse.
string? schedule = trigger.DescribeSchedule();</code></pre>
<p><strong>For display only.</strong> The wording may change in any release: do not parse it, compare it or store it. Read the
trigger's own members for the schedule.</p>
<table>
<thead>
<tr>
<th>Trigger</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Cron</td>
<td><code>Every weekday at 07:00 (America/Chicago)</code>, <code>At 12:00 on the last day of every month (UTC)</code></td>
</tr>
<tr>
<td>Simple</td>
<td><code>Every 5 minutes, 3 times</code>, <code>30 seconds after each run completes</code>, <code>Once</code>. No time zone</td>
</tr>
<tr>
<td>Calendar interval</td>
<td><code>Every 2 months (UTC)</code></td>
</tr>
<tr>
<td>Daily time interval</td>
<td><code>Every 15 minutes from 09:00 to 17:00, Monday to Friday (UTC)</code></td>
</tr>
<tr>
<td>Recurrence</td>
<td><code>Monthly on the second Tuesday (UTC)</code></td>
</tr>
</tbody></table>
<ul>
<li>Cron covers seconds, ranges, steps, lists, names, <code>L</code>, <code>LW</code>, <code>W</code>, <code>#</code>, the year field and
<a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form"><code>CronFormat.Unix</code></a>. A shape it cannot phrase is the expression itself:
<code>0 0-5 9-17 * * ? (UTC)</code>. So is a recurrence rule with <code>BYSETPOS</code>, <code>BYWEEKNO</code> or <code>BYYEARDAY</code>.</li>
<li>A trigger with a calendar adds <code>, excluding calendar 'holidays'</code>.</li>
<li>The time of day of a calendar-interval or recurrence trigger comes from its start time, which the text leaves out.</li>
<li>It answers <code>null</code> for a trigger kind it does not know, such as an <code>ITrigger</code> of your own.</li>
<li>The <a href="#/quartz-4.x/packages/dashboard#the-schedule-and-fire-times">dashboard</a> shows this text, and the
<a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">HTTP API</a>'s trigger listing carries it as
<code>scheduleDescription</code>.</li>
</ul>
`
})
