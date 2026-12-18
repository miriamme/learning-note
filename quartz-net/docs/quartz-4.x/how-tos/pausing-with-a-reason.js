// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/pausing-with-a-reason", {
  ko: `<p>일시 중지는 왜 말을 할 수 있으며 누가 물었다. 저장소이 추가 될 때. 각 일시 중지 회원은 <code>*With</code> 트윈 <code>PauseDetails</code>를 가지고있다. 4.3에서.</p>
<pre data-lang="csharp"><code>await scheduler.PauseTriggerWith(
    new TriggerKey("nightly-export"),
    new PauseDetails { Reason = "vendor API is down until 18:00", RequestedBy = "alice" });</code></pre>
<h2 id="the-members">회원에게</h2>
<table>
<thead>
<tr>
<th>회원</th>
<th>Pauses</th>
<th>일시 중지</th>
</tr>
</thead>
<tbody><tr>
<td><code>PauseTriggerWith(key, details)</code></td>
<td>한 트리거</td>
<td>트리거</td>
</tr>
<tr>
<td><code>PauseJobWith(key, details)</code></td>
<td>작업의 모든 트리거</td>
<td>각 트리거를 일시적으로</td>
</tr>
<tr>
<td><code>PauseTriggersWith(keys, details)</code></td>
<td>4.4에서 트리거 세트</td>
<td>각 트리거를 일시적으로</td>
</tr>
<tr>
<td><code>PauseJobsWith(keys, details)</code></td>
<td>4.4에서 작업의 세트의 각 트리거</td>
<td>각 트리거를 일시적으로</td>
</tr>
<tr>
<td><code>PauseTriggerGroupsWith(matcher, details)</code></td>
<td>일치하는 트리거 그룹</td>
<td>각 그룹을 설명하고 각 트리거는 일시적으로 사용.</td>
</tr>
<tr>
<td><code>PauseJobGroupsWith(matcher, details)</code></td>
<td>일치하는 작업 그룹</td>
<td>각 그룹을 설명하고 각 트리거는 일시적으로 사용.</td>
</tr>
<tr>
<td><code>PauseAllWith(details)</code></td>
<td>모든 트리거 그룹</td>
<td>각 그룹을 설명하고 각 트리거는 일시적으로 사용.</td>
</tr>
</tbody></table>
<ul>
<li>각 답변은 무소속 트윈 답변과 같은 청취 사건을 제기합니다.</li>
<li>설정 양식은 하나의 호출입니다: 배송된 저장소에서 한 개의 잠금 및 하나의 트랜잭션, HTTP에 대한 하나의 요청.</li>
<li>이미 일시적인 트리거 또는 그룹은 일시 중지를 계속합니다.</li>
<li><code>null</code>, 또는 두 텍스트 공백과 세부 사항, 무소한 일시 중지입니다. 그것은 아무것도 기록하고 무소한 회원으로 정확히 만들 수 있습니다.</li>
<li>지속 가능한 저장소은 <code>IDriverDelegate</code> 회원 4.2를 통해 무소한 일시 중지를 만듭니다. <code>StdAdoDelegate</code> 서브 클래스는 이러한 일시 중지가 기록되는 방법을 감쇄합니다.</li>
<li>4.3에 대한 자신의 기록 된 일정 또는 저장 <code>PauseTriggersWith</code> 및 <code>PauseJobsWith</code> 기본으로 <code>PauseTriggerWith</code> 및 <code>PauseJobWith</code> 키를 한 번 호출하므로 여전히 이유를 기록합니다.</li>
</ul>
<pre data-lang="csharp"><code>List&lt;TriggerKey&gt; paused = await scheduler.PauseTriggersWith(
    [new TriggerKey("nightly-export"), new TriggerKey("hourly-sync")],
    new PauseDetails { Reason = "vendor API is down until 18:00", RequestedBy = "alice" });

// The keys this call paused: a missing or already paused trigger is absent.
return paused.Count;</code></pre>
<pre data-lang="csharp"><code>await scheduler.PauseJobGroupsWith(
    GroupMatcher&lt;JobKey&gt;.GroupEquals("billing"),
    new PauseDetails { Reason = "quarter close", RequestedBy = "finance-ops" });</code></pre>
<table>
<thead>
<tr>
<th><code>PauseDetails</code></th>
<th>가장 긴 유지</th>
<th>공백</th>
</tr>
</thead>
<tbody><tr>
<td><code>Reason</code></td>
<td>250 UTF-16 코드 단위, <code>PauseDetails.MaxReasonLength</code>; 더 긴 잘라.</td>
<td><code>null</code>을 설명합니다. 공백은 무소한 일시 중지입니다.</td>
</tr>
<tr>
<td><code>RequestedBy</code></td>
<td>200, <code>PauseDetails.MaxRequestedByLength</code>을 설명합니다. 더 긴 절단입니다.</td>
<td><code>null</code>을 설명합니다. 공백은 무소한 일시 중지입니다.</td>
</tr>
</tbody></table>
<p><code>PausedAtUtc</code>은 스케줄러의 시계, <code>TimeProvider</code>입니다.</p>
<h2 id="reading-it-back">다시 읽기</h2>
<pre data-lang="csharp"><code>PauseInfo? pause = await scheduler.GetTriggerPause(new TriggerKey("nightly-export"));
if (pause is not null)
{
    // Either text may be null; a pause that said neither recorded nothing, so reads as null.
    Console.WriteLine($"Paused {pause.PausedAtUtc:u} by {pause.RequestedBy ?? "?"}: {pause.Reason}");
}</code></pre>
<table>
<thead>
<tr>
<th>회원</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetTriggerPause(key)</code></td>
<td>트리거의 자신의 기록; 쉼표로 일시적으로 태아를 태아, 트리거 그룹, 그 다음의 작업 그룹</td>
</tr>
<tr>
<td><code>GetTriggerGroupPause(group)</code></td>
<td>트리거 그룹의 기록</td>
</tr>
<tr>
<td><code>GetJobGroupPause(group)</code></td>
<td>작업 그룹의 기록</td>
</tr>
<tr>
<td><code>TriggerHeader.Pause</code></td>
<td>트리거의 자신의 기록, 각 <a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers#headers-not-entities">QueryTriggers</a> 행에</td>
</tr>
</tbody></table>
<p>각은 트리거 나 그룹이 일시적으로 사용하지 않을 때 <code>null</code>이며, 존재하지 않는 경우, 대신 4.2 노드에 의해 일시적으로 일시적으로 사용되었거나 (<a href="#/quartz-4.x/how-tos/pausing-with-a-reason#a-mixed-cluster">아래</a> 참조). 기록을 정리하고, 그래서 트리거를 사용하지 않는 대체합니다; 일시적으로 유지되는 것을 한. 선언 된 트리거가 <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">일시 중지</a> 및 기록 (4.7)을 유지한다는 것을 다시 승인하는 시작 : 시작을 유지하십시오. 4.11에서 애플리케이션의 재조달은 다음과 같은 수 있습니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></p>
<h2 id="scheduling-a-trigger-paused">트리거 일시 중지</h2>
<p>4.4에서. <code>ScheduleJobOptions</code>은 트리거를 일시적으로 저장 할 수 있으므로 저장소에서, 그 자리에서 아무도 먼저 실행을 수 있습니다. 일정 및 그 후 일시 중지는 불일 수 있는 트리거가 순간을 나타낸다.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;ExportJob&gt;().WithIdentity("export").Build();
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-export")
    .ForJob(job)
    .WithCronSchedule("0 0 2 * * ?")
    .Build();

// Stored paused by the call that stores it, so it cannot fire before somebody resumes it.
await scheduler.ScheduleJob(job, trigger, new ScheduleJobOptions
{
    PauseReason = "awaiting sign-off from finance",
    PauseRequestedBy = "alice"
});</code></pre>
<table>
<thead>
<tr>
<th><code>ScheduleJobOptions</code></th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>Paused</code></td>
<td>트리거를 일시적으로 저장합니다. 텍스트가 너무나 설정하면</td>
</tr>
<tr>
<td><code>PauseReason</code></td>
<td>기록의 <code>Reason</code></td>
</tr>
<tr>
<td><code>PauseRequestedBy</code></td>
<td>기록의 <code>RequestedBy</code></td>
</tr>
</tbody></table>
<ul>
<li><code>ScheduleJob</code>과 <code>ScheduleJobs</code> 과부하가 <code>ScheduleJobOptions</code>가 그것을 존중합니다. <code>ScheduleTrigger</code>는 옵션이 없습니다.</li>
<li>트리거의 자신의 이유는 그룹에 승리 : <code>GetTriggerPause</code>은 일시적인 그룹 내부에 답변합니다.</li>
<li><code>Replace</code>로, 교체는 이 기록으로 paused 저장됩니다.</li>
<li><code>[DisallowConcurrentExecution]</code> 작업이 실행되는 트리거는 <code>PauseTrigger</code>가 그대로 남아있는 것과 같이 일시적으로 차단됩니다.</li>
<li>인라이브 듣기 <code>JobScheduled</code>, 그 다음 <code>TriggerPaused</code>.</li>
<li>연속 (<code>StartAfter</code>)는 부모에게 기다린다, 이력서가 아니라, <code>SchedulerException</code>로 거부됩니다.</li>
<li>기본적으로 <a href="#/quartz-4.x/how-tos/custom-job-store#storing-a-trigger-paused">SupportsStoringPaused</a> <code>false</code>의 자신의 대답의 저장소. 스케줄러는 그 후에 각 트리거를 저장한 후에, 한 번에 실행을 수 있는 트리거를 쉼표로 씁니다.</li>
</ul>
<h2 id="pausing-when-retries-run-out">retries가 실행될 때 Pausing</h2>
<p><code>PauseTriggerWhenRetriesExhausted()</code>는 재량 정책이 포기하는 트리거를 쉼표로 옮기고 다시 실패합니다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // A trigger whose retry policy gives up is paused, with the job's exception message as
    // the reason, until somebody resumes it.
    q.PauseTriggerWhenRetriesExhausted();

    q.AddJob&lt;ExportJob&gt;(j =&gt; j.WithIdentity("export"));
    q.AddTrigger(t =&gt; t
        .ForJob("export")
        .WithIdentity("nightly-export")
        .WithCronSchedule("0 0 2 * * ?")
        .WithRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(5))));
});</code></pre>
<ul>
<li><code>Reason</code>은 예외의 메시지입니다. 작업 세레우, 250로 잘라.</li>
<li><code>RequestedBy</code>은 <code>quartz:retries-exhausted</code>이므로 목록은 연산자의 일시 중지에서 알려줍니다.</li>
<li>단, 이 트리거는 사용되지 않습니다. 다음 발생이 없는 한 가지는 대신 완료됩니다.</li>
<li><code>[RetryPolicy]</code> 또는 <code>UseDefaultRetryPolicy</code>에서 트리거 상속을 정책, 시도가 보류 될 때만 일시 중지. 다음 발생 전 방과 재시행은 조용히 정착하므로 긴 기본 아래 빈번한 트리거는 결코 일시적으로 사용하지 않습니다. 그 자체 정책은 그것을 두 가지 방법으로 포장.</li>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up">TriggerRetriesExhausted</a>에 트리거 리스너입니다. 두 번 등록을 한 번 호출합니다.</li>
<li>트리거를 한 번에 구문하면 고정됩니다. 대쉬보드의 재량은 그것을 합니다.</li>
</ul>
<h2 id="over-http">HTTP에</h2>
<p>단일 키, 그룹 및 일시 정지 모든 경로는 선택적 JSON 몸을 가지고. 4.4에서 키 세트 <code>…/keys/pause</code> 경로는 <code>reason</code> 및 <code>requestedBy</code> 키를 제외한.</p>
<pre data-lang="http"><code>POST /quartz-api/schedulers/core/triggers/reports/nightly-export/pause
Content-Type: application/json

{ "reason": "vendor API is down until 18:00", "requestedBy": "alice" }</code></pre>
<ul>
<li>몸은 4.2 일시 중지입니다 : 무소속 회원, 아무것도 기록되지, 호출기 이름을 붙지 않습니다.</li>
<li>몸으로 <code>requestedBy</code> 왼쪽은 정통 사용자 이름, <code>HttpContext.User.Identity.Name</code>입니다.</li>
<li>텍스트가없는 키 세트 바디는 정통 콜러에서 무소한 일시 중지입니다. 모든 4.3 클라이언트가 보낸 신체입니다.</li>
<li><code>AddQuartzHttpClient</code>은 몸이나 열쇠를 혼자 보내고, 아무 것도 말하지 않는 세부 사항에 대해.</li>
<li>4.4 이상 호스트는 키로만 키로만 키가 키로 읽고, 그 이유없이 세트를 일시 중지합니다.</li>
<li>상태, 그룹 일시 중지 및 트리거 목록 답변은 <code>pause</code> 객체를 수행한다. 세부 사항 : <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">HTTP API</a>.</li>
<li><code>AddQuartzHttpClient</code>은 나머지를 읽고, 원격 스케줄러에 <code>PauseTriggerWith</code>가 서버의 이유를 기록합니다.</li>
<li>4.4에서 일정 경로는 <code>paused</code>, <code>pauseReason</code> 및 <code>pauseRequestedBy</code>을 가지고 있습니다. 트리거는 <code>paused</code>을 예정 할 수 있습니다. 4.3 호스트에 대해 <code>AddQuartzHttpClient</code>는 <code>NotSupportedException</code>를 <code>paused</code> 일정에 던져 아무것도 저장합니다. <a href="#/quartz-4.x/packages/http-api#a-trigger-can-be-scheduled-paused">↗ 트리거가 예정된 일시 중지 될 수 있습니다</a></li>
</ul>
<h2 id="in-the-dashboard">대시보드에</h2>
<ul>
<li>일시 중지, 일시 중지 그룹, 일시 중지 및 일시 정지 선택한 선택된 이유, 한 번 클릭.</li>
<li>4.4에서 선택한 일시는 1 <code>PauseTriggersWith</code> 통화이며, 그 이유가 없거나.</li>
<li>4.8에서 Pause 그룹은 1 <code>PauseJobGroupWith</code> 또는 <code>PauseTriggerGroupWith</code> 통화이며, 기록은 그룹의 것입니다. 나중에 그룹에 추가되거나 트리거가 일시적으로 사용되어 있습니다.</li>
<li>requester는 로그인된 사용자 이름입니다. 어떤 이유가 무소한 일시 중지를 하지 않는 익명 방문자.</li>
<li>일시적으로는 일시적으로는, 그 페이지와 목록에서, 그 페이지에, 그 페이지에 대한 그 기록이 표시됩니다.</li>
<li>읽기 전용 모드는 프롬프트를 숨기고 메모를 유지합니다.</li>
<li>4.4에서 <code>IQuartzApiClient.ScheduleJob</code>는 <code>ScheduleJobRequest.Paused</code>가 설정되면 트리거를 일시적으로 저장합니다.</li>
</ul>
<h2 id="a-mixed-cluster">혼합 클러스터</h2>
<p>지속 가능한 저장소은 <code>QRTZ_TRIGGERS</code> 및 두 개의 일시적인 그룹 테이블에 3 개의 열, <code>PAUSE_REASON</code>, <code>PAUSED_BY</code> 및 <code>PAUSED_AT</code>의 기록을 유지합니다. <a href="#/database/schema-changes#the-pause-columns">4.3/add_pause_reason</a>는 그들을 추가하고 4.3 노드는 그없이 시작을 거부합니다. A 4.2 노드는 데이터베이스를 공유하지 않고 그(것)들을 명확하게 합니다.</p>
<table>
<thead>
<tr>
<th>클러스터가 모두 실행하는 동안</th>
<th>4.3 노드가 읽는 것</th>
</tr>
</thead>
<tbody><tr>
<td>4.2 노드 파스</td>
<td><code>null</code> : 기록이 없습니다.</td>
</tr>
<tr>
<td>4.3 노드 파스, 4.2 노드 재시작</td>
<td><code>null</code>: 기록은 트리거가 일시적으로 일시적으로 또는 그룹 행이 존재하는 동안만 읽습니다</td>
</tr>
<tr>
<td>4.3 노드는 트리거를 쉼표로 쉼표로 파는 것은 4.2 노드가 그 뒤 노드가 1개 없이 파를 쉼표</td>
<td>stale의 첫 번째 일시 중지 레코드</td>
</tr>
</tbody></table>
<p>썼던 이유는 썼는 것을 썼습니다. 4.2가 왼편에 왼편에 삭제할 수 없습니다. 기록에 의존하기 전에 각 노드를 4.3으로 롤합니다.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>재난 작업 — 재난 정책, 그리고 그것이 제공하는 경우 무슨 일이 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></li>
<li><a href="#/quartz-4.x/packages/dashboard#jobs-triggers-and-calendars">Dashboard</a> - 일시 중지, 재시작 및 트리거 페이지</li>
<li><a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">HTTP API</a>를 설명합니다. — <code>pause</code> 몸과 <code>pause</code> 필드.</li>
</ul>
`,
  en: `<p>A pause can say why and who asked; the store adds when. Each pause member has a <code>*With</code> twin that takes a
<code>PauseDetails</code>. From 4.3.</p>
<pre data-lang="csharp"><code>await scheduler.PauseTriggerWith(
    new TriggerKey("nightly-export"),
    new PauseDetails { Reason = "vendor API is down until 18:00", RequestedBy = "alice" });</code></pre>
<h2 id="the-members">The members</h2>
<table>
<thead>
<tr>
<th>Member</th>
<th>Pauses</th>
<th>Records the pause on</th>
</tr>
</thead>
<tbody><tr>
<td><code>PauseTriggerWith(key, details)</code></td>
<td>one trigger</td>
<td>the trigger</td>
</tr>
<tr>
<td><code>PauseJobWith(key, details)</code></td>
<td>every trigger of the job</td>
<td>each trigger it paused</td>
</tr>
<tr>
<td><code>PauseTriggersWith(keys, details)</code></td>
<td>a set of triggers, from 4.4</td>
<td>each trigger it paused</td>
</tr>
<tr>
<td><code>PauseJobsWith(keys, details)</code></td>
<td>every trigger of a set of jobs, from 4.4</td>
<td>each trigger it paused</td>
</tr>
<tr>
<td><code>PauseTriggerGroupsWith(matcher, details)</code></td>
<td>the matching trigger groups</td>
<td>each group, and each trigger it paused</td>
</tr>
<tr>
<td><code>PauseJobGroupsWith(matcher, details)</code></td>
<td>the matching job groups</td>
<td>each group, and each trigger it paused</td>
</tr>
<tr>
<td><code>PauseAllWith(details)</code></td>
<td>every trigger group</td>
<td>each group, and each trigger it paused</td>
</tr>
</tbody></table>
<ul>
<li>Each answers what its reasonless twin answers and raises the same listener events.</li>
<li>The set forms are one call: one lock and one transaction in a shipped store, one request over HTTP.</li>
<li>An already paused trigger or group <strong>keeps the pause it had</strong>.</li>
<li><strong><code>null</code>, or details with both texts blank, is the reasonless pause.</strong> It records nothing and is made exactly
as the reasonless member makes it.</li>
<li>A persistent store makes a reasonless pause through the <code>IDriverDelegate</code> members 4.2 used. A
<code>StdAdoDelegate</code> subclass that overrides them keeps deciding how such a pause is written.</li>
<li>A scheduler or store of your own written against 4.3 gets <code>PauseTriggersWith</code> and <code>PauseJobsWith</code> as
defaults that call its <code>PauseTriggerWith</code> and <code>PauseJobWith</code> once per key, so it still records the reason.</li>
</ul>
<pre data-lang="csharp"><code>List&lt;TriggerKey&gt; paused = await scheduler.PauseTriggersWith(
    [new TriggerKey("nightly-export"), new TriggerKey("hourly-sync")],
    new PauseDetails { Reason = "vendor API is down until 18:00", RequestedBy = "alice" });

// The keys this call paused: a missing or already paused trigger is absent.
return paused.Count;</code></pre>
<pre data-lang="csharp"><code>await scheduler.PauseJobGroupsWith(
    GroupMatcher&lt;JobKey&gt;.GroupEquals("billing"),
    new PauseDetails { Reason = "quarter close", RequestedBy = "finance-ops" });</code></pre>
<table>
<thead>
<tr>
<th><code>PauseDetails</code></th>
<th>Longest kept</th>
<th>Blank</th>
</tr>
</thead>
<tbody><tr>
<td><code>Reason</code></td>
<td>250 UTF-16 code units, <code>PauseDetails.MaxReasonLength</code>; longer is cut</td>
<td><code>null</code>; both blank is the reasonless pause</td>
</tr>
<tr>
<td><code>RequestedBy</code></td>
<td>200, <code>PauseDetails.MaxRequestedByLength</code>; longer is cut</td>
<td><code>null</code>; both blank is the reasonless pause</td>
</tr>
</tbody></table>
<p><code>PausedAtUtc</code> is the scheduler's clock, its <code>TimeProvider</code>.</p>
<h2 id="reading-it-back">Reading it back</h2>
<pre data-lang="csharp"><code>PauseInfo? pause = await scheduler.GetTriggerPause(new TriggerKey("nightly-export"));
if (pause is not null)
{
    // Either text may be null; a pause that said neither recorded nothing, so reads as null.
    Console.WriteLine($"Paused {pause.PausedAtUtc:u} by {pause.RequestedBy ?? "?"}: {pause.Reason}");
}</code></pre>
<table>
<thead>
<tr>
<th>Member</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetTriggerPause(key)</code></td>
<td>the trigger's own record; for a trigger born paused into a paused group, the trigger group's, then the job group's</td>
</tr>
<tr>
<td><code>GetTriggerGroupPause(group)</code></td>
<td>the trigger group's record</td>
</tr>
<tr>
<td><code>GetJobGroupPause(group)</code></td>
<td>the job group's record</td>
</tr>
<tr>
<td><code>TriggerHeader.Pause</code></td>
<td>the trigger's own record, on every <a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers#headers-not-entities"><code>QueryTriggers</code></a> row</td>
</tr>
</tbody></table>
<p>Each is <code>null</code> when the trigger or group is not paused, does not exist, was paused without a reason, or was paused
by a 4.2 node (see <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#a-mixed-cluster">below</a>). <strong>Resuming clears the record</strong>, and so does a replace that leaves
the trigger unpaused; one that stays paused keeps it. A start that re-applies a declared trigger keeps its pause
and the record (4.7): see <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">What a start keeps</a>. From 4.11, an
application's reschedule can too: see <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">Keeping a pause</a>.</p>
<h2 id="scheduling-a-trigger-paused">Scheduling a trigger paused</h2>
<p>From 4.4. <code>ScheduleJobOptions</code> can store the triggers paused, in the call that stores them, so none can fire
first. Scheduling and then pausing leaves a moment in which a trigger that is due can fire.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;ExportJob&gt;().WithIdentity("export").Build();
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-export")
    .ForJob(job)
    .WithCronSchedule("0 0 2 * * ?")
    .Build();

// Stored paused by the call that stores it, so it cannot fire before somebody resumes it.
await scheduler.ScheduleJob(job, trigger, new ScheduleJobOptions
{
    PauseReason = "awaiting sign-off from finance",
    PauseRequestedBy = "alice"
});</code></pre>
<table>
<thead>
<tr>
<th><code>ScheduleJobOptions</code></th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Paused</code></td>
<td>Store the triggers paused. Either text sets it too</td>
</tr>
<tr>
<td><code>PauseReason</code></td>
<td>The record's <code>Reason</code></td>
</tr>
<tr>
<td><code>PauseRequestedBy</code></td>
<td>The record's <code>RequestedBy</code></td>
</tr>
</tbody></table>
<ul>
<li>Every <code>ScheduleJob</code> and <code>ScheduleJobs</code> overload that takes <code>ScheduleJobOptions</code> honours it. <code>ScheduleTrigger</code>
takes no options.</li>
<li><strong>The trigger's own reason wins</strong> over its group's: <code>GetTriggerPause</code> answers it inside a paused group.</li>
<li>With <code>Replace</code>, the replacement is stored paused with this record.</li>
<li>A trigger whose <code>[DisallowConcurrentExecution]</code> job is running is stored paused-blocked, as <code>PauseTrigger</code>
would leave it.</li>
<li>Listeners hear <code>JobScheduled</code>, then <code>TriggerPaused</code>.</li>
<li>A continuation (<code>StartAfter</code>) waits for its parent, not a resume, so it is refused with <code>SchedulerException</code>.</li>
<li>A store of your own answers <a href="#/quartz-4.x/how-tos/custom-job-store#storing-a-trigger-paused"><code>SupportsStoringPaused</code></a> <code>false</code> by
default. The scheduler then pauses each trigger straight after storing it, and <strong>a trigger due at once can fire
in between</strong>.</li>
</ul>
<h2 id="pausing-when-retries-run-out">Pausing when retries run out</h2>
<p><code>PauseTriggerWhenRetriesExhausted()</code> pauses a trigger whose <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> gives up,
instead of letting it return to its schedule and fail again.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // A trigger whose retry policy gives up is paused, with the job's exception message as
    // the reason, until somebody resumes it.
    q.PauseTriggerWhenRetriesExhausted();

    q.AddJob&lt;ExportJob&gt;(j =&gt; j.WithIdentity("export"));
    q.AddTrigger(t =&gt; t
        .ForJob("export")
        .WithIdentity("nightly-export")
        .WithCronSchedule("0 0 2 * * ?")
        .WithRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(5))));
});</code></pre>
<ul>
<li><code>Reason</code> is the message of the exception the job threw, cut to 250.</li>
<li><code>RequestedBy</code> is <code>quartz:retries-exhausted</code>, so a listing tells it from an operator's pause.</li>
<li>Only a trigger a policy applies to is ever paused; one with no next occurrence is finished instead.</li>
<li>A policy the trigger inherits, from <code>[RetryPolicy]</code> or <code>UseDefaultRetryPolicy</code>, pauses it only when its attempts
are spent. A retry with no room before the next occurrence settles quietly, so a frequent trigger under a long
default is never paused. Its own policy pauses it either way.</li>
<li>It is a trigger listener on <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up"><code>TriggerRetriesExhausted</code></a>.
Calling it twice registers one.</li>
<li>Resume the trigger once the cause is fixed. The dashboard's <em>Resume</em> does it.</li>
</ul>
<h2 id="over-http">Over HTTP</h2>
<p>The single-key, group and pause-all routes take an optional JSON body. From 4.4, the key-set <code>…/keys/pause</code>
routes take <code>reason</code> and <code>requestedBy</code> beside the keys.</p>
<pre data-lang="http"><code>POST /quartz-api/schedulers/core/triggers/reports/nightly-export/pause
Content-Type: application/json

{ "reason": "vendor API is down until 18:00", "requestedBy": "alice" }</code></pre>
<ul>
<li><strong>No body is the 4.2 pause:</strong> the reasonless member, nothing recorded, the caller not named.</li>
<li>With a body, <code>requestedBy</code> left out is the authenticated user's name, <code>HttpContext.User.Identity.Name</code>.</li>
<li><strong>A key-set body with neither text is the reasonless pause, even from an authenticated caller.</strong> It is the
body every 4.3 client sends.</li>
<li><code>AddQuartzHttpClient</code> sends no body, or the keys alone, for details that say nothing.</li>
<li>A host older than 4.4 reads a key-set body as the keys alone, and pauses the set without the reason.</li>
<li>The state, group-paused and trigger-listing answers carry a <code>pause</code> object. Details:
<a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">HTTP API</a>.</li>
<li><code>AddQuartzHttpClient</code> sends and reads the rest, so <code>PauseTriggerWith</code> on a remote scheduler records the reason
on the server.</li>
<li>From 4.4, the schedule routes take <code>paused</code>, <code>pauseReason</code> and <code>pauseRequestedBy</code>: see
<a href="#/quartz-4.x/packages/http-api#a-trigger-can-be-scheduled-paused">A trigger can be scheduled paused</a>. Against a 4.3
host, <code>AddQuartzHttpClient</code> throws <code>NotSupportedException</code> for a paused schedule and stores nothing.</li>
</ul>
<h2 id="in-the-dashboard">In the dashboard</h2>
<ul>
<li><em>Pause</em>, <em>Pause group</em>, <em>Pause all</em> and <em>Pause selected</em> ask for an optional reason, once per click.</li>
<li>From 4.4, <em>Pause selected</em> is one <code>PauseTriggersWith</code> call, with or without a reason.</li>
<li>From 4.8, <em>Pause group</em> is one <code>PauseJobGroupWith</code> or <code>PauseTriggerGroupWith</code> call, and the record is the
group's: a job or trigger added to the group later is paused under it.</li>
<li>The requester is the signed-in user's name. An anonymous visitor who types no reason makes the reasonless
pause.</li>
<li>A paused trigger shows <strong>Paused: reason (by who, when)</strong> on its page and in the listings; a paused job group
shows its record on the Jobs page.</li>
<li>Read-only mode hides the prompts and keeps the notes.</li>
<li>From 4.4, <code>IQuartzApiClient.ScheduleJob</code> stores the trigger paused when <code>ScheduleJobRequest.Paused</code> is set.</li>
</ul>
<h2 id="a-mixed-cluster">A mixed cluster</h2>
<p>A persistent store keeps the record in three columns, <code>PAUSE_REASON</code>, <code>PAUSED_BY</code> and <code>PAUSED_AT</code>, on
<code>QRTZ_TRIGGERS</code> and both paused-group tables. <a href="#/database/schema-changes#the-pause-columns"><code>4.3/add_pause_reason</code></a>
adds them, and a 4.3 node refuses to start without them. A 4.2 node sharing the database neither writes nor
clears them.</p>
<table>
<thead>
<tr>
<th>While the cluster runs both</th>
<th>What a 4.3 node reads</th>
</tr>
</thead>
<tbody><tr>
<td>A 4.2 node pauses</td>
<td><code>null</code>: no record</td>
</tr>
<tr>
<td>A 4.3 node pauses, a 4.2 node resumes</td>
<td><code>null</code>: a record is read only while the trigger is paused or the group row exists</td>
</tr>
<tr>
<td>A 4.3 node pauses a trigger with a reason, a 4.2 node resumes it, then any node pauses it without one</td>
<td><strong>the first pause's record</strong>, which is stale</td>
</tr>
</tbody></table>
<p>A pause without a reason writes what 4.2 wrote, so it cannot clear what a 4.2 resume left. Roll every node to
4.3 before relying on the record.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a> — the retry policy, and what happens when it gives up</li>
<li><a href="#/quartz-4.x/packages/dashboard#jobs-triggers-and-calendars">Dashboard</a> — pause, resume and the trigger pages</li>
<li><a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">HTTP API</a> — the pause body and the <code>pause</code> field</li>
</ul>
`
})
