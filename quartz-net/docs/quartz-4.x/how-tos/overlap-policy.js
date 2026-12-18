// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/overlap-policy", {
  ko: `<p>트리거의 겹침 정책은 그 발포 중 하나가 동일한 트리거의 이전 실행가 여전히 실행되는 동안 무슨 일이 일어나는지 말한다. 4.3에서.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("report"));

    q.AddTrigger(t =&gt; t
        .ForJob("report")
        .WithIdentity("every-five-minutes")
        .WithCronSchedule("0 0/5 * * * ?")
        // A report that is still running when the next one is due: drop the next one.
        .WithOverlapPolicy(OverlapPolicy.Skip));
});</code></pre>
<h2 id="the-policies">학회소개</h2>
<table>
<thead>
<tr>
<th><code>OverlapPolicy</code></th>
<th>회사 소개</th>
</tr>
</thead>
<tbody><tr>
<td><code>Default</code></td>
<td>실행 한 옆에 시작. 모든 트리거가 4.3 전에 수행 한 것</td>
</tr>
<tr>
<td><code>Skip</code></td>
<td>떨어졌다; 트리거는 다음 발생에 이동</td>
</tr>
<tr>
<td><code>BufferOne</code></td>
<td>실행을 위해 기다리는 것은 끝, 다음 시작. 대부분의 경우 유지</td>
</tr>
<tr>
<td><code>CancelPrevious</code></td>
<td>시작을 설명합니다. 실행 중 하나는 중단됩니다.</td>
</tr>
<tr>
<td><code>AllowAll</code></td>
<td>실행중인 것 외에도 명시적으로</td>
</tr>
</tbody></table>
<ul>
<li>트리거의 자신의 실행 수만. 다른 트리거의 동일한 작업 실행은 오버랩하지 않습니다.</li>
<li>재채무는 결코 건너뛰지 않고, 개최되거나 취소됩니다: 이미 시작된 발생이 계속됩니다.</li>
<li><code>[DisallowConcurrentExecution]</code> 승리. 작업의 실행 중 하나가 달리는 동안, 그 트리거의 아무도, 어떤 정책 말한다; 슬롯은 놓인 meanwhile는 misfire 명령의, 그것은 항상이었다.</li>
<li>완료에서 측정 된 간단한 트리거는 결코 겹치지 않습니다. 그것은 실행 중에 개최됩니다. 그래서 정책은 결코 물어 있지 않습니다. 모든 정책은 <code>AllowAll</code> 포함, 아무것도 변경하지 않습니다. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></li>
</ul>
<h2 id="skip">Skip에</h2>
<ul>
<li>떨어졌다는 것은 잉태가 되기 때문에 불이익이 아닙니다. 불이 움직여서 <code>TriggerMisfired</code>은 자랐고, 불이 섞지 않는 것은 아닙니다.</li>
<li><code>ITriggerListener.TriggerSkipped</code>은 <code>NextFireTimeUtc</code>로 증가하여 여전히 발생했습니다.</li>
<li>실행 역사와 함께, 건너뛰는 <code>Reason = MisfireReason.Overlap</code>과 misfire-history 행입니다: <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></li>
</ul>
<pre data-lang="csharp"><code>PagedResult&lt;MisfireHistoryEntry&gt; page = await history.QueryMisfires(
    new MisfireHistoryQuery { SchedulerName = schedulerName, Take = 50 });

foreach (MisfireHistoryEntry entry in page.Items)
{
    // Overlap: the trigger's Skip policy dropped the firing. Missed: a misfire.
    Console.WriteLine($"{entry.TriggerName} {entry.ScheduledFireTimeUtc:u} {entry.Reason}");
}</code></pre>
<ul>
<li>곤잘못된 파업이 마지막이었다는 트리거; 실행 스레드행 실행의 완료는 그것을 제거합니다.</li>
<li>로그 이벤트 <a href="#/quartz-4.x/log-events">2007</a> (메모리에서) 또는 <a href="#/quartz-4.x/log-events">3043</a> (수동 저장소).</li>
</ul>
<h2 id="bufferone">BufferOne</h2>
<p>실행 동안, 그 트리거는 <code>Blocked</code>, <code>[DisallowConcurrentExecution]</code> 작업의 트리거로 정확히, 그러나이 트리거 혼자. 실행가 종료 될 때:</p>
<table>
<thead>
<tr>
<th>인해 발생 한 발생</th>
<th>다음</th>
</tr>
</thead>
<tbody><tr>
<td>불 임계 값 내에서</td>
<td>지금 불</td>
</tr>
<tr>
<td>misfire 임계값</td>
<td>트리거의 불 명령은 결정합니다. cron 트리거의 기본 실행는 한 번, 지금</td>
</tr>
</tbody></table>
<p>불 임계 값은 트리거의 소유 또는 저장 <code>MisfireThreshold</code> (메모리의 1 분 지속, 5 초)입니다. 긴 실행가 실행되는 버퍼 트리거는 저장소의 모든 트리거를 높이기보다는 그 자체의 임계값을 수행해야 합니다. 패싱과 버퍼 트리거를 재채화하고 잉여가 끝날 때까지 개최합니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></p>
<h2 id="cancelprevious">CancelPrevious</h2>
<p>실행 스레드행의 취소 토큰은 신호되고 새로운 실행 시작입니다. 취소는 협력적이므로, 작업은 토큰을 볼 수 있습니다.</p>
<pre data-lang="csharp"><code>public sealed class ReportJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        foreach (int page in Enumerable.Range(1, 40))
        {
            // CancelPrevious signals this token when the next firing starts; a job that ignores it
            // runs on beside the new one.
            cancellationToken.ThrowIfCancellationRequested();
            await RenderPage(page, cancellationToken);
        }
    }

    private static Task RenderPage(int page, CancellationToken cancellationToken) =&gt; Task.Delay(100, cancellationToken);
}</code></pre>
<table>
<thead>
<tr>
<th>실행 스레드행는 위에 있습니다</th>
<th>다음</th>
</tr>
</thead>
<tbody><tr>
<td>이 노드</td>
<td>중단됩니다: <code>JobInterrupted</code>은 올리고, 로그 이벤트 <a href="#/quartz-4.x/log-events">1037</a></td>
</tr>
<tr>
<td>클러스터의 또 다른 4.6 노드</td>
<td>새로운 실행 시작; 요청은 실행 스레드행에 기록됩니다 (로그 이벤트 <a href="#/quartz-4.x/log-events">3519</a>), 그리고 그 노드는 다음 체크 인 후 중단 (로그 행사 <a href="#/quartz-4.x/log-events">1039</a>). 에서 4.6</td>
</tr>
<tr>
<td>4.6 이상 노드</td>
<td>그것은 물어도 할 수 없습니다, 그래서 트리거는 <code>BufferOne</code>로 대기; 로그 이벤트 <a href="#/quartz-4.x/log-events">3044</a></td>
</tr>
</tbody></table>
<ul>
<li>새로운 회계 외에도 토큰을 무시하는 작업.</li>
<li>Across 노드는 최대 1개의 체크 인 간격을 위한 2개의 실행 오버랩, 기본값로 7.5 초를 실행합니다. 다른 노드에 실행를 방해하십시오. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">↗ 다른 노드에서 실행 중인 작업 중단하기</a></li>
</ul>
<h2 id="change-a-policy">정책을 변경합니다</h2>
<p><code>TriggerDetailsUpdate.WithOverlapPolicy</code>, 또는 동일한 트리거는 <code>WithOverlapPolicy</code>로 재건 :</p>
<pre data-lang="csharp"><code>// Decides from the next firing that comes due; the running one keeps its own.
await scheduler.UpdateTriggerDetails(
    new TriggerKey("every-five-minutes"),
    new TriggerDetailsUpdate().WithOverlapPolicy(OverlapPolicy.BufferOne));</code></pre>
<ul>
<li>새 정책은 다음 실행 시점부터 적용됩니다. 이미 실행 중인 작업은 시작할 때의 정책을 유지하며 <code>BufferOne</code>에 따라 대기하던 실행도 기존 실행이 끝나면 시작합니다.</li>
<li>다른 정책에서 시작된 <code>CancelPrevious</code>의 실행가 다른 노드 실행에 실행되는 동안 트리거는 그것을 기다리지 않고, 실행할 때까지 다른 노드 실행에서 실행되는 것을 피합니다.</li>
</ul>
<h2 id="where-it-is-set">설정된 곳</h2>
<table>
<thead>
<tr>
<th>어디</th>
<th>어떻게</th>
</tr>
</thead>
<tbody><tr>
<td>Code</td>
<td><code>TriggerBuilder.WithOverlapPolicy</code>, <code>ITriggerConfigurator.WithOverlapPolicy</code></td>
</tr>
<tr>
<td><code>quartz_jobs.xml</code></td>
<td><code>&lt;overlap-policy&gt;Skip&lt;/overlap-policy&gt;</code>, <code>continuation-condition</code> 이후</td>
</tr>
<tr>
<td><code>appsettings.json</code> <code>Quartz:Schedule</code>, <code>quartz_jobs.json</code></td>
<td><code>"OverlapPolicy": "Skip"</code></td>
</tr>
<tr>
<td>HTTP API</td>
<td>트리거 바디와 <code>PATCH …/triggers/{group}/{name}</code>에 <code>overlapPolicy</code></td>
</tr>
<tr>
<td>대시보드</td>
<td>트리거의 페이지가 보여줍니다.</td>
</tr>
</tbody></table>
<p>이름은 어떤 경우에 읽습니다. 다른 사람은 파일로 거부됩니다.</p>
<h2 id="persistent-store">Persistent 저장소</h2>
<ul>
<li>정책은 <code>QRTZ_TRIGGERS.OVERLAP_POLICY</code>입니다. <a href="#/database/schema-changes#version-4-3">4.3/add_overlap_policy_&lt;db&gt;.sql</a>을 먼저 실행하십시오. 4.3 노드는 사용하지 않고 시작을 거부합니다.</li>
<li>불화의 이유는 <code>QRTZ_MISFIRE_HISTORY.REASON</code>이며, <code>UseExecutionHistory()</code>의 요구 사항 만 저장하는 옵션 <code>4.3/add_misfire_reason_&lt;db&gt;.sql</code>에 의해 추가됩니다.</li>
<li>모든 노드를 4.3으로 돌리기 전에 정책을 제공합니다. 4.2 노드는 열을 무시하고 <code>Default</code>이, 과잉으로 트리거를 불립니다.</li>
<li><code>TRIGGER_ACCESS</code> 잠금에서 모든 결정이 이루어졌으므로 <code>Skip</code>는 클러스터 전체를 한 번 발생시킵니다.</li>
</ul>
`,
  en: `<p>A trigger's overlap policy says what happens when one of its firings comes due while an earlier firing of
the same trigger is still running. From 4.3.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("report"));

    q.AddTrigger(t =&gt; t
        .ForJob("report")
        .WithIdentity("every-five-minutes")
        .WithCronSchedule("0 0/5 * * * ?")
        // A report that is still running when the next one is due: drop the next one.
        .WithOverlapPolicy(OverlapPolicy.Skip));
});</code></pre>
<h2 id="the-policies">The policies</h2>
<table>
<thead>
<tr>
<th><code>OverlapPolicy</code></th>
<th>The due firing</th>
</tr>
</thead>
<tbody><tr>
<td><code>Default</code></td>
<td>Starts beside the running one. What every trigger did before 4.3</td>
</tr>
<tr>
<td><code>Skip</code></td>
<td>Is dropped; the trigger moves on to its next occurrence</td>
</tr>
<tr>
<td><code>BufferOne</code></td>
<td>Waits for the running one to end, then starts. At most one is kept</td>
</tr>
<tr>
<td><code>CancelPrevious</code></td>
<td>Starts; the running one is interrupted</td>
</tr>
<tr>
<td><code>AllowAll</code></td>
<td>Starts beside the running one, stated explicitly</td>
</tr>
</tbody></table>
<ul>
<li>Only the trigger's own firings count. Another trigger of the same job running is not an overlap.</li>
<li>A retry is never skipped, held or cancelled: it continues an occurrence that already started.</li>
<li><code>[DisallowConcurrentExecution]</code> wins. While one of the job's firings runs, none of its triggers fires,
whatever the policy says; a slot missed meanwhile is the misfire instruction's, as it always was.</li>
<li>A simple trigger <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a> never
overlaps itself: it is held while it runs, so its policy is never asked. Any policy is accepted on it,
<code>AllowAll</code> included, and none changes anything.</li>
</ul>
<h2 id="skip">Skip</h2>
<ul>
<li>The dropped occurrence is advanced past as a firing would, so it is <strong>not a misfire</strong>: the misfire
instruction is not applied, <code>TriggerMisfired</code> is not raised, and the misfire count does not include it.</li>
<li><code>ITriggerListener.TriggerSkipped</code> is raised, with <code>NextFireTimeUtc</code> still the dropped occurrence.</li>
<li>With <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">execution history</a> on, the skip is a
misfire-history row with <code>Reason = MisfireReason.Overlap</code>:</li>
</ul>
<pre data-lang="csharp"><code>PagedResult&lt;MisfireHistoryEntry&gt; page = await history.QueryMisfires(
    new MisfireHistoryQuery { SchedulerName = schedulerName, Take = 50 });

foreach (MisfireHistoryEntry entry in page.Items)
{
    // Overlap: the trigger's Skip policy dropped the firing. Missed: a misfire.
    Console.WriteLine($"{entry.TriggerName} {entry.ScheduledFireTimeUtc:u} {entry.Reason}");
}</code></pre>
<ul>
<li>A trigger whose skipped occurrence was its last is complete; the running firing's completion removes it.</li>
<li>Log event <a href="#/quartz-4.x/log-events"><code>2007</code></a> (in memory) or <a href="#/quartz-4.x/log-events"><code>3043</code></a> (persistent store).</li>
</ul>
<h2 id="bufferone">BufferOne</h2>
<p>While a firing runs, its trigger is <code>Blocked</code>, exactly as a <code>[DisallowConcurrentExecution]</code> job's triggers
are, but for this trigger alone. When the firing ends:</p>
<table>
<thead>
<tr>
<th>The occurrence that came due was</th>
<th>Then</th>
</tr>
</thead>
<tbody><tr>
<td>Within the misfire threshold</td>
<td>It fires now</td>
</tr>
<tr>
<td>Past the misfire threshold</td>
<td>The trigger's misfire instruction decides. A cron trigger's default fires once, now</td>
</tr>
</tbody></table>
<p>The misfire threshold is the trigger's own, or the store's <code>MisfireThreshold</code> (one minute persistent, five
seconds in memory). A buffered trigger whose firings run long should carry
<a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">a threshold of its own</a> rather than
raise the store's for every trigger. Pausing and resuming a buffered trigger keeps it held until the firing
ends.</p>
<h2 id="cancelprevious">CancelPrevious</h2>
<p>The running firing's cancellation token is signalled and the new firing starts. Cancellation is
cooperative, so the job has to watch its token:</p>
<pre data-lang="csharp"><code>public sealed class ReportJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        foreach (int page in Enumerable.Range(1, 40))
        {
            // CancelPrevious signals this token when the next firing starts; a job that ignores it
            // runs on beside the new one.
            cancellationToken.ThrowIfCancellationRequested();
            await RenderPage(page, cancellationToken);
        }
    }

    private static Task RenderPage(int page, CancellationToken cancellationToken) =&gt; Task.Delay(100, cancellationToken);
}</code></pre>
<table>
<thead>
<tr>
<th>The running firing is on</th>
<th>Then</th>
</tr>
</thead>
<tbody><tr>
<td>This node</td>
<td>It is interrupted: <code>JobInterrupted</code> is raised, and log event <a href="#/quartz-4.x/log-events"><code>1037</code></a></td>
</tr>
<tr>
<td>Another 4.6 node of a cluster</td>
<td>The new firing starts; a request is recorded on the running firing (log event <a href="#/quartz-4.x/log-events"><code>3519</code></a>), and that node interrupts it after its next check-in (log event <a href="#/quartz-4.x/log-events"><code>1039</code></a>). From 4.6</td>
</tr>
<tr>
<td>A node older than 4.6</td>
<td>It cannot be asked, so the trigger waits for it, as <code>BufferOne</code>; log event <a href="#/quartz-4.x/log-events"><code>3044</code></a></td>
</tr>
</tbody></table>
<ul>
<li>A job that ignores its token runs on beside the new firing.</li>
<li>Across nodes the two firings overlap for up to one check-in interval, 7.5 seconds by default. See
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">Interrupting a firing on another node</a>.</li>
</ul>
<h2 id="change-a-policy">Change a policy</h2>
<p><code>TriggerDetailsUpdate.WithOverlapPolicy</code>, or the same trigger rebuilt with <code>WithOverlapPolicy</code>:</p>
<pre data-lang="csharp"><code>// Decides from the next firing that comes due; the running one keeps its own.
await scheduler.UpdateTriggerDetails(
    new TriggerKey("every-five-minutes"),
    new TriggerDetailsUpdate().WithOverlapPolicy(OverlapPolicy.BufferOne));</code></pre>
<ul>
<li>The new policy decides from the next firing that comes due. A firing already running keeps what it
started with, and one held behind it under <code>BufferOne</code> still starts when it ends.</li>
<li>A trigger given <code>CancelPrevious</code> while a firing of it that started under another policy runs on another
node fires beside that firing rather than waiting for it, until no firing of it is running.</li>
</ul>
<h2 id="where-it-is-set">Where it is set</h2>
<table>
<thead>
<tr>
<th>Where</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>Code</td>
<td><code>TriggerBuilder.WithOverlapPolicy</code>, <code>ITriggerConfigurator.WithOverlapPolicy</code></td>
</tr>
<tr>
<td><code>quartz_jobs.xml</code></td>
<td><code>&lt;overlap-policy&gt;Skip&lt;/overlap-policy&gt;</code>, after <code>continuation-condition</code></td>
</tr>
<tr>
<td><code>appsettings.json</code> <code>Quartz:Schedule</code>, <code>quartz_jobs.json</code></td>
<td><code>"OverlapPolicy": "Skip"</code></td>
</tr>
<tr>
<td>HTTP API</td>
<td><code>overlapPolicy</code> on the trigger body and on <code>PATCH …/triggers/{group}/{name}</code></td>
</tr>
<tr>
<td>Dashboard</td>
<td>The trigger's page shows it</td>
</tr>
</tbody></table>
<p>Names are read in any case. Anything else is refused as the file is read.</p>
<h2 id="persistent-store">Persistent store</h2>
<ul>
<li>The policy is <code>QRTZ_TRIGGERS.OVERLAP_POLICY</code>. Run
<a href="#/database/schema-changes#version-4-3"><code>4.3/add_overlap_policy_&lt;db&gt;.sql</code></a> first; a 4.3 node
refuses to start without it.</li>
<li>The misfire-history reason is <code>QRTZ_MISFIRE_HISTORY.REASON</code>, added by the optional
<code>4.3/add_misfire_reason_&lt;db&gt;.sql</code>, which only a store with <code>UseExecutionHistory()</code> needs.</li>
<li><strong>Roll every node to 4.3 before giving a trigger a policy.</strong> A 4.2 node ignores the column and fires the
trigger as <code>Default</code> does, overlapping.</li>
<li>Every decision is made under the <code>TRIGGER_ACCESS</code> lock, so <code>Skip</code> drops an occurrence once cluster-wide.</li>
</ul>
`
})
