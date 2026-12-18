// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/backfill", {
  ko: `<p><code>Backfill</code>은 당신이 선택하는 과거 범위에 트리거의 일정을 실행합니다 : 각 실행 시간 동안 작업의 한 번의 실행는 범위에있었습니다. 4.3에서.</p>
<pre data-lang="csharp"><code>// The nightly export did not run on the 1st, 2nd and 3rd: run each of those nights now,
// five minutes apart.
BackfillResult result = await scheduler.Backfill(
    new TriggerKey("nightly-export", "reports"),
    from: new DateTimeOffset(2026, 9, 1, 0, 0, 0, TimeSpan.Zero),
    to: new DateTimeOffset(2026, 9, 4, 0, 0, 0, TimeSpan.Zero),
    new BackfillOptions { Spacing = TimeSpan.FromMinutes(5) },
    cancellationToken);

Console.WriteLine($"{result.SlotsFound} slots: {result.Scheduled} scheduled, {result.AlreadyScheduled} already scheduled");</code></pre>
<h2 id="backfill-or-misfire">백필 또는 불</h2>
<table>
<thead>
<tr>
<th></th>
<th>실행 누락 처리 지침</th>
<th>과거 일정 소급 실행</th>
</tr>
</thead>
<tbody><tr>
<td>용도</td>
<td>실행 시간 동안 놓은 스케줄러 또는 바쁜</td>
<td>이름의 범위, 이후</td>
</tr>
<tr>
<td>Decided</td>
<td>트리거에, 시간의 앞에</td>
<td>호출에 의해</td>
</tr>
<tr>
<td>실행 시점</td>
<td>어떤 명령은 말한다 : 아무도, 하나, 또는 모든 놓은 시간</td>
<td>범위의 슬롯 당 한 번</td>
</tr>
</tbody></table>
<p>Misfire 지침을 참조하십시오. <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">↗ 실행 누락 처리 지침</a></p>
<h2 id="which-slots">어떤 슬롯</h2>
<p>슬롯은 <code>[from, to)</code>의 트리거의 실행 시간입니다.</p>
<ul>
<li><code>from</code>은 포함; <code>to</code>는 제외됩니다.</li>
<li>트리거의 시작과 끝 시간은 범위를 경계합니다. 그것의 시작 시간의 앞에 구멍이 없습니다.</li>
<li>트리거의 달력 제외는 슬롯이 아닙니다.</li>
</ul>
<p>트리거 빌더는 시작 시간을 설정하여 그렇지 않으면 말하지 않는 한 빌드합니다. cron 트리거가 예정되기 전에 다시 채우기 위해, 과거에 시작 시간을 주었다; 첫 번째 실행 시간은 그 다음 과거에 너무, 그것의 불 명령은 그것을 취급한다. 과거에 시작된 간단한 트리거, 또는 불에 의해 재개, 대신에서 시작.</p>
<h2 id="what-is-scheduled">예정된 내용</h2>
<p>슬롯 당 하나의 샷 트리거, 같은 작업에 대한:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>그룹</td>
<td><code>backfill:</code>과 트리거 그룹을 설명합니다. <code>SchedulerConstants.BackfillGroupPrefix</code>.</td>
</tr>
<tr>
<td>이름</td>
<td>트리거의 이름, <code>@</code>, UTC의 슬롯 : <code>nightly-export@2026-09-01T02:00:00Z</code></td>
</tr>
<tr>
<td>작업 데이터</td>
<td>트리거의, <code>SchedulerConstants.BackfillOriginalFireTime</code>의 밑에 구멍 플러스, 그리고 <code>BackfillOptions.RequestedBy</code> 어떤 requester의 장소에서 열거된 트리거의 자료</td>
</tr>
<tr>
<td>우선, 재시험 정책, 작업 시간 초과, 선호 노드</td>
<td>트리거의 설명입니다.</td>
</tr>
<tr>
<td>Execution 그룹</td>
<td><code>BackfillOptions.ExecutionGroup</code>, 다른 트리거의 설명.</td>
</tr>
<tr>
<td>캘린더</td>
<td>아무도; 구멍은 그것에 대하여 검사되었습니다</td>
</tr>
<tr>
<td>실행 누락 처리 지침</td>
<td><code>FireNow</code></td>
</tr>
<tr>
<td>시작 시간</td>
<td>이제 설명하고, 슬롯의 인덱스 타임 <code>BackfillOptions.Spacing</code>.</td>
</tr>
</tbody></table>
<p><code>[DisallowConcurrentExecution]</code> 작업은 한 번에 백필 된 발포를 실행합니다.</p>
<h2 id="the-slot-in-the-job">작업의 슬롯</h2>
<p>다시 채워진 발포는 이제 실행되므로 <code>ScheduledFireTimeUtc</code>은 슬롯이 아닙니다. <code>GetBackfillSlot()</code>는이고 <code>null</code>는 다시 채우지 않는 실행에 있습니다.</p>
<pre data-lang="csharp"><code>public sealed class NightlyExportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // A backfilled firing runs now: the night it is for is its slot.
        DateTimeOffset night = context.GetBackfillSlot() ?? context.ScheduledFireTimeUtc ?? context.FireTimeUtc;
        return Export(night, cancellationToken);
    }

    private static ValueTask Export(DateTimeOffset night, CancellationToken cancellationToken) =&gt; ValueTask.CompletedTask;
}</code></pre>
<h2 id="which-occurrence-a-firing-serves">회계 봉사를 수행하는 데</h2>
<p><code>context.GetOccurrence()</code>은 실행 봉사와 왜 실행되는지, 그래서 발생 당 deduplicates를 deduplicate는 안정되어 있는 열쇠를 파생할 수 있는 소비자에게 말하고. 4.8에서.</p>
<table>
<thead>
<tr>
<th><code>Origin</code></th>
<th>언제</th>
<th><code>OccurrenceUtc</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Backfill</code></td>
<td><code>GetBackfillSlot()</code>이 <code>null</code>가 아닌</td>
<td>제품 설명</td>
</tr>
<tr>
<td><code>Manual</code></td>
<td><code>TriggerJob</code>이 실행에 대해 물었다.</td>
<td>실행이 요청되었을 때</td>
</tr>
<tr>
<td><code>Schedule</code></td>
<td>그렇지 않다.</td>
<td>실행 시간 지정된 일정</td>
</tr>
</tbody></table>
<ul>
<li><code>OccurrenceUtc</code> 및 <code>Origin</code>는 모든 재시동과 복구에 동일합니다. <code>RetryAttempt</code> 및 <code>Recovering</code>는 시도하는 것을 말합니다.</li>
<li>오해피 캐치업은 <code>Schedule</code>이며, 놓친 시간입니다. 늦은 <code>FireTimeUtc</code>는 늦은 것을 보여줍니다.</li>
<li>트리거 <code>TriggerJob</code>의 백필은 두 표를 운반하고 <code>Backfill</code>입니다.</li>
<li>한 슬롯 공유 <code>OccurrenceUtc</code> 및 <code>context.Trigger.Key</code>의 두 개의 백필 : 슬롯 후 트리거 이름을 다시 채우십시오. <code>ScheduledFireTimeUtc</code>, 각 백필이 실행되면, 그 부채의 재채를 말하고, 그 부채가 되다.</li>
<li>재시동의 회복 또는 캐치업은 발생을 봉사, <code>RetryAttempt</code>과 함께, 실행하는 시도는, 4.9 노드를 기록 (<a href="https://github.com/quartznet/quartznet/issues/4272">#4272</a>).</li>
<li>Quartz 형식 키가 없습니다. 형식은 다음과 같습니다.</li>
</ul>
<pre data-lang="csharp"><code>public sealed class PublishSettlementJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        FiringOccurrence occurrence = context.GetOccurrence();

        // The schedule: this trigger, or on a recovery the trigger it stands in for.
        TriggerKey schedule = context.RecoveringTriggerKey ?? context.Trigger.Key;

        // One key per occurrence: the same on its retries and on its recovery.
        string key = occurrence.Origin switch
        {
            FiringOrigin.Schedule =&gt; $"{schedule}:{occurrence.OccurrenceUtc:O}",
            FiringOrigin.Manual =&gt; $"{schedule}:manual:{occurrence.OccurrenceUtc:O}",

            // Two backfills of one slot share the slot and the trigger key: when each started tells them apart.
            FiringOrigin.Backfill =&gt; $"{schedule}:backfill:{occurrence.OccurrenceUtc:O}:{context.ScheduledFireTimeUtc:O}",
            _ =&gt; throw new UnreachableException()
        };

        return Publish(key, cancellationToken);
    }

    private static ValueTask Publish(string deduplicationKey, CancellationToken cancellationToken) =&gt; ValueTask.CompletedTask;
}</code></pre>
<h2 id="options">옵션</h2>
<table>
<thead>
<tr>
<th><code>BackfillOptions</code></th>
<th>기본값</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>MaxSlots</code></td>
<td><code>1000</code></td>
<td>더 많은 것을 보유하는 범위가 전체를 거부합니다.</td>
</tr>
<tr>
<td><code>Spacing</code></td>
<td>0 댓글</td>
<td>실행 사이에 시간. 0에서 그들은 함께 시작, 가게가 그들을 인수 주문에서</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>트리거의 설명입니다.</td>
<td>그룹은 대변 계산을 계산합니다. 이름, 서면으로 저장</td>
</tr>
<tr>
<td><code>RequestedBy</code></td>
<td>아무도</td>
<td>4.10에서 백필에 대해 물었다 : 각 실행의 <code>FiringOccurrence.RequestedBy</code> 및 역사 행 이름. 200 문자로 잘라. <a href="#/quartz-4.x/how-tos/one-off-job#who-asked-for-the-run">누가 실행에 대해 물었다.</a></td>
</tr>
</tbody></table>
<h2 id="refusals">Refusals</h2>
<p>각은 모두 예정되기 전에 제기됩니다.</p>
<table>
<thead>
<tr>
<th>사례</th>
<th>Exception</th>
</tr>
</thead>
<tbody><tr>
<td><code>to</code>이 <code>from</code> 이후에는 설명하지 않습니다.</td>
<td><code>ArgumentException</code></td>
</tr>
<tr>
<td><code>to</code>이 스케줄러의 시계에 대한 후입니다.</td>
<td><code>ArgumentException</code>을 설명합니다. 트리거는 미래의 자체를 불립니다.</td>
</tr>
<tr>
<td><code>MaxSlots</code>보다 더 많은 슬롯</td>
<td><code>ArgumentException</code>, 계산을 명명합니다.</td>
</tr>
<tr>
<td>범위에서 옵션</td>
<td><code>ArgumentException</code></td>
</tr>
<tr>
<td>같은 트리거가 없습니다.</td>
<td><code>ObjectDoesNotExistException</code></td>
</tr>
</tbody></table>
<h2 id="running-a-range-again">다시 범위를 실행</h2>
<ul>
<li>트리거가 여전히 저장되고 대기, 일시 중지되거나 실행되는 슬롯은 <code>AlreadyScheduled</code>에서 건너 뛰고 계산됩니다.</li>
<li>트리거가 실행을 붙은 슬롯은 더 이상 저장되지 않으며 다시 예정되어 있습니다.</li>
<li>슬롯은 각각 한 호출을 예정하고 있습니다. 실패 또는 취소 부분 방법은 이미 예정된 사람들을 유지; 나머지를 위해 다시 범위를 실행합니다.</li>
</ul>
<h2 id="over-http-and-in-the-dashboard">HTTP 이상과 대시보드에서</h2>
<table>
<thead>
<tr>
<th>어디</th>
<th>어떻게</th>
</tr>
</thead>
<tbody><tr>
<td>HTTP API</td>
<td><code>POST …/triggers/{triggerGroup}/{triggerName}/backfill</code>; 트리거를 다시 채우기. <code>requestedBy</code>없이 몸은 정통 사용자를 기록 <a href="#/quartz-4.x/packages/http-api#backfilling-a-trigger">↗ 트리거를 다시 채우는 것</a></td>
</tr>
<tr>
<td><code>HttpScheduler</code></td>
<td>그 경로에 대한 하나의 요청, 슬롯 수: 호스트의 시계는 "지금"을 결정하고, 호스트 감사 하나 <code>BackfillTrigger</code></td>
</tr>
<tr>
<td>대시보드</td>
<td>Backfill... 트리거의 페이지에, 방문자에 의해 물었다; 트리거를 다시 채우기 <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">↗ 트리거를 다시 채우는 것</a></td>
</tr>
</tbody></table>
<h2 id="in-the-history">역사에</h2>
<p>슬롯의 실행은 자체 트리거 키와 <code>FiringOrigin.Backfill</code> 아래에 기록됩니다. 작업의 역사는 슬롯이 같은 일을 불기 때문에 나열합니다. 트리거의, 정확히 일치하지 않는, 물어도하지 않는:</p>
<table>
<thead>
<tr>
<th>어디</th>
<th>어떻게</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionHistoryQuery</code>, <code>MisfireHistoryQuery</code>, <code>ExecutionStatisticsQuery</code></td>
<td><code>Trigger</code> 및 <code>IncludeBackfills = true</code>, 4.9에서. 키에 일치, 그래서 4.9 전에 작성된 행은 너무 나열되어</td>
</tr>
<tr>
<td>HTTP API</td>
<td><code>includeBackfills=true</code> <code>triggerGroup</code> 및 <code>triggerName</code> 외에도 작업, 시간 및 결과 필터링 <a href="#/quartz-4.x/packages/http-api#filtering-by-job-time-and-result">↗ 작업, 시간 및 결과에 의해 필터링</a></td>
</tr>
<tr>
<td>대시보드</td>
<td>트리거의 보행 기록; 실행 역사와 실행을 참조하십시오 <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></td>
</tr>
</tbody></table>
<p>마지막 <code>@</code> 뒤가 슬롯입니다. <code>a@b@2026-09-01T02:00:00Z</code>는 <code>a@b</code>의 슬롯이며 <code>a</code>의 슬롯이 아닙니다.</p>
<h2 id="a-mixed-4-2-and-4-3-cluster">4.2 및 4.3 클러스터를 혼합합니다</h2>
<p>슬롯은 일반 한 샷 간단한 트리거이므로 4.2 노드가 불립니다. 슬롯 키만 새로운 기능: 4.2 노드의 작업은 문자열로 <code>context.Trigger.JobDataMap</code>에서 읽습니다. A 4.2 HTTP 호스트는 <code>backfill</code> 경로가 없으며 <code>404</code>를 답합니다. <code>HttpScheduler</code>는 슬롯 당 4.2의 요청을 통해 다시 채울 수 있습니다.</p>
`,
  en: `<p><code>Backfill</code> runs a trigger's schedule over a past range you choose: one firing of its job for each fire time
the trigger had in the range. From 4.3.</p>
<pre data-lang="csharp"><code>// The nightly export did not run on the 1st, 2nd and 3rd: run each of those nights now,
// five minutes apart.
BackfillResult result = await scheduler.Backfill(
    new TriggerKey("nightly-export", "reports"),
    from: new DateTimeOffset(2026, 9, 1, 0, 0, 0, TimeSpan.Zero),
    to: new DateTimeOffset(2026, 9, 4, 0, 0, 0, TimeSpan.Zero),
    new BackfillOptions { Spacing = TimeSpan.FromMinutes(5) },
    cancellationToken);

Console.WriteLine($"{result.SlotsFound} slots: {result.Scheduled} scheduled, {result.AlreadyScheduled} already scheduled");</code></pre>
<h2 id="backfill-or-misfire">Backfill or misfire</h2>
<table>
<thead>
<tr>
<th></th>
<th>Misfire instruction</th>
<th>Backfill</th>
</tr>
</thead>
<tbody><tr>
<td>For</td>
<td>fire times the scheduler missed while down or busy</td>
<td>a range you name, afterwards</td>
</tr>
<tr>
<td>Decided</td>
<td>on the trigger, ahead of time</td>
<td>by the call</td>
</tr>
<tr>
<td>Fires</td>
<td>what the instruction says: none, one, or every missed time</td>
<td>once per slot in the range</td>
</tr>
</tbody></table>
<p>See <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">Misfire Instructions</a>.</p>
<h2 id="which-slots">Which slots</h2>
<p>A slot is a fire time of the trigger in <code>[from, to)</code>:</p>
<ul>
<li><code>from</code> is included; <code>to</code> is excluded.</li>
<li>The trigger's start and end time bound the range. There are no slots before its start time.</li>
<li>A time the trigger's calendar excludes is not a slot.</li>
</ul>
<p>A trigger builder sets the start time to the moment it builds unless told otherwise. To backfill from before a
cron trigger was scheduled, give it a start time in the past; its first fire time is then past too, and its
misfire instruction handles it. A simple trigger stored with a start in the past, or rescheduled by a misfire,
starts from then instead.</p>
<h2 id="what-is-scheduled">What is scheduled</h2>
<p>One one-shot trigger per slot, for the same job:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Group</td>
<td><code>backfill:</code> and the trigger's group; <code>SchedulerConstants.BackfillGroupPrefix</code></td>
</tr>
<tr>
<td>Name</td>
<td>the trigger's name, <code>@</code>, the slot in UTC: <code>nightly-export@2026-09-01T02:00:00Z</code></td>
</tr>
<tr>
<td>Job data</td>
<td>the trigger's, plus the slot under <code>SchedulerConstants.BackfillOriginalFireTime</code>, and <code>BackfillOptions.RequestedBy</code> in place of any requester the trigger's data held</td>
</tr>
<tr>
<td>Priority, retry policy, job timeout, preferred node</td>
<td>the trigger's</td>
</tr>
<tr>
<td>Execution group</td>
<td><code>BackfillOptions.ExecutionGroup</code>, else the trigger's</td>
</tr>
<tr>
<td>Calendar</td>
<td>none; the slot has been checked against it</td>
</tr>
<tr>
<td>Misfire instruction</td>
<td><code>FireNow</code></td>
</tr>
<tr>
<td>Start time</td>
<td>now, plus the slot's index times <code>BackfillOptions.Spacing</code></td>
</tr>
</tbody></table>
<p>A <code>[DisallowConcurrentExecution]</code> job runs its backfilled firings one at a time.</p>
<h2 id="the-slot-in-the-job">The slot in the job</h2>
<p>A backfilled firing runs now, so <code>ScheduledFireTimeUtc</code> is not the slot. <code>GetBackfillSlot()</code> is, and is <code>null</code>
on a firing that is not a backfill:</p>
<pre data-lang="csharp"><code>public sealed class NightlyExportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // A backfilled firing runs now: the night it is for is its slot.
        DateTimeOffset night = context.GetBackfillSlot() ?? context.ScheduledFireTimeUtc ?? context.FireTimeUtc;
        return Export(night, cancellationToken);
    }

    private static ValueTask Export(DateTimeOffset night, CancellationToken cancellationToken) =&gt; ValueTask.CompletedTask;
}</code></pre>
<h2 id="which-occurrence-a-firing-serves">Which occurrence a firing serves</h2>
<p><code>context.GetOccurrence()</code> says which occurrence a firing serves and why it runs, so a consumer that
deduplicates per occurrence can derive a stable key. From 4.8.</p>
<table>
<thead>
<tr>
<th><code>Origin</code></th>
<th>When</th>
<th><code>OccurrenceUtc</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Backfill</code></td>
<td><code>GetBackfillSlot()</code> is not <code>null</code></td>
<td>the slot</td>
</tr>
<tr>
<td><code>Manual</code></td>
<td><code>TriggerJob</code> asked for the run</td>
<td>when the run was asked for</td>
</tr>
<tr>
<td><code>Schedule</code></td>
<td>otherwise</td>
<td>the fire time the schedule named</td>
</tr>
</tbody></table>
<ul>
<li><code>OccurrenceUtc</code> and <code>Origin</code> are the same on every retry and on a recovery. <code>RetryAttempt</code> and <code>Recovering</code>
say which attempt it is.</li>
<li>A misfire catch-up is <code>Schedule</code>, with the missed time. A late <code>FireTimeUtc</code> shows how late it ran.</li>
<li>A backfill of a trigger <code>TriggerJob</code> stored carries both marks, and is a <code>Backfill</code>.</li>
<li>Two backfills of one slot share <code>OccurrenceUtc</code> and <code>context.Trigger.Key</code>: a backfill names its trigger
after the slot. <code>ScheduledFireTimeUtc</code>, when each backfill started its firing, tells them apart, and is
the same on that backfill's retries.</li>
<li>A recovery of a retry or a catch-up serves the occurrence, with <code>RetryAttempt</code> the attempt that firing was,
for firings a 4.9 node recorded (<a href="https://github.com/quartznet/quartznet/issues/4272">#4272</a>).</li>
<li>Quartz formats no key. The format is yours:</li>
</ul>
<pre data-lang="csharp"><code>public sealed class PublishSettlementJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        FiringOccurrence occurrence = context.GetOccurrence();

        // The schedule: this trigger, or on a recovery the trigger it stands in for.
        TriggerKey schedule = context.RecoveringTriggerKey ?? context.Trigger.Key;

        // One key per occurrence: the same on its retries and on its recovery.
        string key = occurrence.Origin switch
        {
            FiringOrigin.Schedule =&gt; $"{schedule}:{occurrence.OccurrenceUtc:O}",
            FiringOrigin.Manual =&gt; $"{schedule}:manual:{occurrence.OccurrenceUtc:O}",

            // Two backfills of one slot share the slot and the trigger key: when each started tells them apart.
            FiringOrigin.Backfill =&gt; $"{schedule}:backfill:{occurrence.OccurrenceUtc:O}:{context.ScheduledFireTimeUtc:O}",
            _ =&gt; throw new UnreachableException()
        };

        return Publish(key, cancellationToken);
    }

    private static ValueTask Publish(string deduplicationKey, CancellationToken cancellationToken) =&gt; ValueTask.CompletedTask;
}</code></pre>
<h2 id="options">Options</h2>
<table>
<thead>
<tr>
<th><code>BackfillOptions</code></th>
<th>Default</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>MaxSlots</code></td>
<td><code>1000</code></td>
<td>A range holding more is refused whole</td>
</tr>
<tr>
<td><code>Spacing</code></td>
<td>zero</td>
<td>Time between the firings' starts. At zero they start together, in the order the store acquires them</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>the trigger's</td>
<td>The group the firings count against. A name, stored as written</td>
</tr>
<tr>
<td><code>RequestedBy</code></td>
<td>nobody</td>
<td>Who asked for the backfill, from 4.10: each firing's <code>FiringOccurrence.RequestedBy</code> and history row name it. Cut to 200 characters. See <a href="#/quartz-4.x/how-tos/one-off-job#who-asked-for-the-run">Who asked for the run</a></td>
</tr>
</tbody></table>
<h2 id="refusals">Refusals</h2>
<p>Each is raised before anything is scheduled.</p>
<table>
<thead>
<tr>
<th>Case</th>
<th>Exception</th>
</tr>
</thead>
<tbody><tr>
<td><code>to</code> is not after <code>from</code></td>
<td><code>ArgumentException</code></td>
</tr>
<tr>
<td><code>to</code> is after now on the scheduler's clock</td>
<td><code>ArgumentException</code>; the trigger fires the future itself</td>
</tr>
<tr>
<td>More slots than <code>MaxSlots</code></td>
<td><code>ArgumentException</code>, naming the count</td>
</tr>
<tr>
<td>An option out of range</td>
<td><code>ArgumentException</code></td>
</tr>
<tr>
<td>No such trigger</td>
<td><code>ObjectDoesNotExistException</code></td>
</tr>
</tbody></table>
<h2 id="running-a-range-again">Running a range again</h2>
<ul>
<li>A slot whose trigger is still stored, waiting, paused or firing, is skipped and counted in
<code>AlreadyScheduled</code>.</li>
<li>A slot whose trigger has fired is no longer stored, and is scheduled again.</li>
<li>The slots are scheduled one call each. A failure or cancellation part way keeps those already scheduled;
run the range again for the rest.</li>
</ul>
<h2 id="over-http-and-in-the-dashboard">Over HTTP and in the dashboard</h2>
<table>
<thead>
<tr>
<th>Where</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>HTTP API</td>
<td><code>POST …/triggers/{triggerGroup}/{triggerName}/backfill</code>; see <a href="#/quartz-4.x/packages/http-api#backfilling-a-trigger">Backfilling a trigger</a>. A body without <code>requestedBy</code> records the authenticated user</td>
</tr>
<tr>
<td><code>HttpScheduler</code></td>
<td>One request to that route, whatever the slot count: the host's clock decides "now", and the host audits one <code>BackfillTrigger</code></td>
</tr>
<tr>
<td>Dashboard</td>
<td><em>Backfill…</em> on a trigger's page, recorded as asked for by the visitor; see <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">Backfilling a trigger</a></td>
</tr>
</tbody></table>
<h2 id="in-the-history">In the history</h2>
<p>A slot's runs are recorded under its own trigger key and <code>FiringOrigin.Backfill</code>. The job's history lists them,
because a slot fires the same job. The trigger's, matched exactly, does not, unless asked:</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionHistoryQuery</code>, <code>MisfireHistoryQuery</code>, <code>ExecutionStatisticsQuery</code></td>
<td><code>Trigger</code> and <code>IncludeBackfills = true</code>, from 4.9. Matched on the key, so rows written before 4.9 are listed too</td>
</tr>
<tr>
<td>HTTP API</td>
<td><code>includeBackfills=true</code> beside <code>triggerGroup</code> and <code>triggerName</code>; see <a href="#/quartz-4.x/packages/http-api#filtering-by-job-time-and-result">Filtering by job, time and result</a></td>
</tr>
<tr>
<td>Dashboard</td>
<td>A trigger's <em>View execution history</em>; see <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">Execution history and misfires</a></td>
</tr>
</tbody></table>
<p>The slot is after the last <code>@</code>: <code>a@b@2026-09-01T02:00:00Z</code> is a slot of <code>a@b</code>, never of <code>a</code>.</p>
<h2 id="a-mixed-4-2-and-4-3-cluster">A mixed 4.2 and 4.3 cluster</h2>
<p>The slots are plain one-shot simple triggers, so a 4.2 node fires them. Only the slot key is new: a job on a
4.2 node reads it from <code>context.Trigger.JobDataMap</code> as a string. A 4.2 HTTP host has no <code>backfill</code> route and
answers it <code>404</code>; an <code>HttpScheduler</code> then backfills through the routes 4.2 has, a request per slot.</p>
`
})
