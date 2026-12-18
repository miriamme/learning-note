// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/job-continuations", {
  ko: `<p>연속은 다른 트리거의 실행를 위한 저장소에서 기다리는 정규적인 트리거입니다, 그리고 그것이 끝난 방법에 의해 풀어 놓거나 버려집니다: “1 박의 수입품 일한 후에 재구성하십시오”, “그것을 하지 않는 경우에 페이지 가동”, “일한 무슨을” 청소하십시오.</p>
<p>가게는 물론, 대기를 보유합니다. 아무것도 실행하고 아무 잘못 accrues 동안 기다릴. 부모가 부모의 잠금과 거래 내부의 오염을 해결하는 노드는 절반이 아닌, 노드는 영향을받지 않고 죽을 수 있습니다.</p>
<p>부모 다이를 실행하는 노드가, 클러스터 복구 (인출된 저장)는 원샷 부모를 삭제하므로, 그 오염은 삭제된 잔량 규칙을 따르십시오. <code>Error</code>에 주차되거나 <code>OnAnyOutcome</code>를 기다리면 해제됩니다. 회복 실행는 그것의 자신의 열쇠를 비치하고 아무것도 침전합니다. 왼쪽으로 괄호가 있는 부모는 다음의 영속을 기다리고 있습니다. <a href="#/quartz-4.x/how-tos/job-continuations#when-the-parent-is-deleted">↗ 부모가 삭제 될 때</a></p>
<h2 id="the-model">모델에</h2>
<p><code>Continuation</code>과 트리거는 <code>TriggerState.Awaiting</code>에 저장되어 결코 인수되지 않습니다. 부모의 피싱이 완료되면:</p>
<ul>
<li><code>ContinuationCondition</code>의 이름을 공개한다.<ul>
<li>다음 실행 시간 = 현재 이후와 그 자체 시작 시간, 다음 순간에 이동 그것의 달력은 그 시간을 제외하면 포함;</li>
<li>state = 어떤 트리거가 저장되면 얻을 것이다 : <code>Normal</code>; <code>Paused</code> 그 그룹이 일시 중지되는 경우; <code>Blocked</code> 그 작업이 동시 실행을 허용하고 다른 트리거에서 실행되는 경우, 그 완료 때까지;</li>
<li>그 끝 시간이 그 순간 전에, 그것은 왼쪽을 쫓아 버리지 않고 대신 버려.</li>
</ul>
</li>
<li>다른 어떤 결과를 버리는 것은: 트리거는 삭제되고 그 리스너는 최종화되었습니다.</li>
</ul>
<p>Listeners는 합의 (<code>TriggerFinalized</code> 의 discard, <code>TriggerInError</code> 의 parked continuation) 후 그것은 커밋 후 저장의 잠금 해제, 그래서 트리거 백은 알림을 읽습니다. 저장소이 애플리케이션 소유 거래에서 실행될 때, "committed"은 저장소의 일부가 수행됩니다. 커밋은 애플리케이션의 것입니다.</p>
<p><strong>카드 캐스케이드.</strong> 불멸된 오염에 대한 지속적인 대기는 그것으로 불멸하고 그들과 그들의, 각 완성됩니다. <code>import → reconcile (OnSuccess) → cleanup (OnAnyOutcome)</code>에서 실패한 수입은 둘 다 표를 덮습니다. 삭제 된 부모는 다릅니다. 그것은 연산자를 위해 왼쪽입니다. <a href="#/quartz-4.x/how-tos/job-continuations#when-the-parent-is-deleted">↗ 부모가 삭제 될 때</a></p>
<p><strong>정착은 원샷입니다.</strong> 모든 settling 문명 <code>Awaiting</code>, 그래서 continuation는 한 번 정확하게 풀어 놓거나 버려집니다. 일정의 모든 제출을 따르려면 재커링 체인을 사용하십시오. <a href="#/quartz-4.x/how-tos/job-continuations#a-recurring-chain-is-a-listener">↗ 재순환 체인이 리스너입니다</a></p>
<p>발표 된 오염은 일반 트리거입니다. <code>Continuation</code>은 <code>Continuation.None</code>이며, 더 이상 부모 이름을 나열하지 않으며 <code>GetTriggerBuilder()</code>는 대기를 다시 팔지 않으며 나중에 오류가 재설정되어 일정을 유지합니다.</p>
<p>상위 항목은 <code>TriggerKey</code>로 식별합니다. 작업 하나에 여러 트리거가 있을 수 있고 후속 작업은 특정 실행 한 건을 기다리므로 <code>JobKey</code>만으로는 식별할 수 없습니다.</p>
<h2 id="declaring-one">한 번 선언</h2>
<p><code>StartAfter</code>은 <code>StartAt</code> 및 <code>StartNow</code> 옆에 앉아 일정으로 구성합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;DataImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;DataImportJob&gt;(t =&gt; t
        .WithIdentity("import", "nightly")
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?"));

    // Reconciliation has no schedule of its own: it runs when the import has run, and only
    // if the import worked. Until then the trigger sits in the store in Awaiting.
    q.AddJob&lt;ReconcileJob&gt;(j =&gt; j.WithIdentity("reconcile", "nightly"));
    q.AddTrigger&lt;ReconcileJob&gt;(t =&gt; t
        .WithIdentity("reconcile", "nightly")
        .ForJob("reconcile", "nightly")
        .StartAfter(new TriggerKey("import", "nightly")));
});</code></pre>
<p>조건은 깃발이므로 조합은 자신의 회원이 필요하지 않습니다.</p>
<pre data-lang="csharp"><code>// "Tell operations whenever the import does not get there": a failure the retry policy has
// given up on, or a firing somebody interrupted. A success discards this trigger.
ITrigger alert = TriggerBuilder.Create&lt;AlertOpsJob&gt;(scheduler.TimeProvider)
    .WithIdentity("alert", "nightly")
    .ForJob("alert", "nightly")
    .StartAfter(
        new TriggerKey("import", "nightly"),
        ContinuationCondition.OnFailure | ContinuationCondition.OnCancellation)
    .Build();

await scheduler.ScheduleJob(alert, cancellationToken: cancellationToken);</code></pre>
<table>
<thead>
<tr>
<th><code>ContinuationCondition</code></th>
<th>발매된 설명입니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>OnSuccess</code> (기본값)</td>
<td>부모의 작업 ran 및 반환, 및 실패 없음</td>
</tr>
<tr>
<td><code>OnFailure</code></td>
<td>ran 및 threw, 또는 <code>JobRunReport.Failed</code>을보고, 나머지는 왼쪽으로</td>
</tr>
<tr>
<td><code>OnCancellation</code></td>
<td>firing의 토큰은 신호되고 작업은 오히려 끝났습니다</td>
</tr>
<tr>
<td><code>OnVeto</code></td>
<td>트리거 리스너는 실행를 거부, 그래서 작업은 결코 ran</td>
</tr>
<tr>
<td><code>OnAnyOutcome</code></td>
<td>모든 4</td>
</tr>
</tbody></table>
<p>의 조건은 의거하지 않습니다.</p>
<p><code>StartTimeUtc</code>은 바닥에 머물러 "부가 된 후, 9 전에 결코"작물 :</p>
<pre data-lang="csharp"><code>// StartAfter composes with the rest of the builder rather than replacing it. The start time
// stays a floor, so a continuation released at 03:00 still waits until 09:00; and the
// schedule is the schedule the released trigger then keeps.
ITrigger report = TriggerBuilder.Create&lt;ReconcileJob&gt;(scheduler.TimeProvider)
    .WithIdentity("report", "nightly")
    .ForJob("reconcile", "nightly")
    .StartAfter(new TriggerKey("import", "nightly"))
    .StartAt(DateTimeOffset.UtcNow.Date.AddDays(1).AddHours(9))
    .Build();

await scheduler.ScheduleJob(report, cancellationToken: cancellationToken);</code></pre>
<h2 id="the-parent-has-to-exist">부모가 존재하도록</h2>
<p>저장에 부모가 아니라면 연속성을 저장하지 못합니다. <code>ScheduleJob</code>, <code>AddTrigger</code>, <code>RescheduleJob</code> 및 배치 <code>ScheduleJobs</code>는 <code>ObjectDoesNotExistException</code> (메시지와 <code>TriggerKey</code> 및 <code>MissingTriggerKey</code>로 키)를 던지고 아무 것도 저장하지 않고 재조정의 변경으로 예약 된 작업도 없습니다. 놓은 키는 이제 기다리는 대신 통화에서 실패합니다.</p>
<p>트랩은 이미 실행을 앓은 원샷 부모입니다. 그 발포가 완료되면 삭제되므로, 이후 예정된 연속은 기다리지 않습니다. 부모가 완료하기 전에 계속 일정을 계획하십시오 (그것과 함께, 또는 그 전에), 또는 부모의 열쇠를 검사하십시오. <code>ScheduleJobs</code> 배치는 둘 다, 순서에서 둘 다 나타날지도 모릅니다.</p>
<p>계속적인 것은 스스로를 기다릴 수 없습니다. 동일한 통화는 부모의 체인이 다시 돌아갈 때 트리거를 거부하고 아무것도 저장하지 않습니다.</p>
<table>
<thead>
<tr>
<th>루프</th>
<th>예제</th>
</tr>
</thead>
<tbody><tr>
<td>자체를 이름을 트리거하는 것</td>
<td><code>a</code> 후 <code>a</code></td>
</tr>
<tr>
<td>하나의 <code>ScheduleJobs</code> 배치의 트리거</td>
<td><code>a</code> 후 <code>b</code>, <code>b</code> <code>a</code></td>
</tr>
<tr>
<td>저장 트리거를 통해 대체하거나 재조립</td>
<td><code>b</code> 후 <code>a</code> 및 <code>c</code> 후 <code>b</code> 저장, 다음 <code>a</code>는 <code>c</code> 후 대기로 대체됩니다</td>
</tr>
</tbody></table>
<p><code>JobPersistenceException</code>는 트리거에서 루프를 걷습니다. 거부 : <code>nightly.a -&gt; nightly.c -&gt; nightly.b -&gt; nightly.a</code>. <code>Awaiting</code> 트리거 수만: 해제 한 대기는 아무것도, 그리고 <code>Error</code>에서 주차 한, 오히려 기다릴 때, 그것은 재설정.</p>
<h2 id="the-outcome-table">outcome 테이블</h2>
<table>
<thead>
<tr>
<th>부모의 회계의 결과</th>
<th>릴리스</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionOutcome.Succeeded</code></td>
<td><code>OnSuccess</code>, <code>OnAnyOutcome</code></td>
<td>작업 ran과 반환</td>
</tr>
<tr>
<td><code>ExecutionOutcome.Failed</code></td>
<td><code>OnFailure</code>, <code>OnAnyOutcome</code></td>
<td>작업 ran 및 threw, 또는 실패를 보고하십시오 <a href="#/quartz-4.x/how-tos/job-outcomes#report-or-throw">↗ 보고서 또는 던지기</a></td>
</tr>
<tr>
<td><code>ExecutionOutcome.Cancelled</code></td>
<td><code>OnCancellation</code>, <code>OnAnyOutcome</code></td>
<td>의 토큰은 신호 및 작업이 중지되었거나 보고서는 <code>Cancelled</code></td>
</tr>
<tr>
<td><code>ExecutionOutcome.Vetoed</code></td>
<td><code>OnVeto</code>, <code>OnAnyOutcome</code></td>
<td>트리거 리스너가 필링을 거부합니다.</td>
</tr>
<tr>
<td><code>ExecutionOutcome.NotExecuted</code></td>
<td>아무것도 설명합니다. continuation는 대기를 유지합니다.</td>
<td>발생하지 않았다는 것</td>
</tr>
</tbody></table>
<p><code>NotExecuted</code>: 리스너는 발생을 포기, 작업이 내장되지 않을 수, 또는 스케줄러 그것을 파견 할 수 없습니다.</p>
<p><strong>재채무는 아무것도 정착.</strong> 또 다른 시도와 재량 정책의 답변이 여전히 <code>Failed</code>이지만, 모든 저장소은 <code>SchedulerInstruction.RetryTrigger</code>에 고정 건너 뛰기. <code>OnSuccess</code>는 첫 번째 실패를 생존하고, <code>OnFailure</code>는 시도가 보냈다 때만 출시됩니다. 보고된 실패는 결코 재발하지 않습니다, 그래서 한 번에 정착. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></p>
<h2 id="when-the-parent-is-deleted">부모가 삭제 될 때</h2>
<p>부모가 제거되면 (<code>UnscheduleJob</code>, <code>DeleteJob</code> 또는 다른 트리거 탈수), 또는 다른 키 (<code>RescheduleJob</code>)의 트리거로 대체, 연속 대기 동안, 거기는 결과가 없습니다:</p>
<ul>
<li><code>OnAnyOutcome</code> 윤곽은 어쨌든 풀어 놓입니다.</li>
<li>좁은 한 사람이 <code>TriggerState.Error</code>에 주차, <code>ISchedulerListener.TriggerInError</code>, 연산자, 오히려 삭제 또는 왼쪽 대기.</li>
</ul>
<p>다른 키의 밑에 교체 한 후, 인 메모리 저장소는 통화와 다음 불 패스의 지속적 저장소에서 그들을 정착.</p>
<p>이것은 부모의 결과에 의해 구별되는 오염에 적용되지 않습니다; 그 캐스케이드. <a href="#/quartz-4.x/how-tos/job-continuations#the-model">↗ 모델에</a></p>
<p>주차 된 오염을위한 :</p>
<ul>
<li><code>ResetTriggerFromErrorState</code>은 실행 시간이 방출 될 것이므로 다시 설정은 실행하고, 부모를 명확하게하고, 일반 트리거를 만듭니다.</li>
<li><code>PauseTrigger</code> <code>Awaiting</code> 트리거는 <code>false</code>를 반환합니다. 이미 개최됩니다.</li>
<li>시블링은 이동하지 않습니다 : <code>SetAllJobTriggersError</code> 또는 <code>SetAllJobTriggersComplete</code>에서 작업의 다른 트리거가 종료되면 (작업이 내장되지 않았거나 모든 트리거를 해제하도록 요청), <code>Awaiting</code> 트리거는 부모를 위해 왼쪽입니다.</li>
</ul>
<h2 id="seeing-what-is-waiting">무엇을 기다리고 있는지</h2>
<p>트리거 목록은 각 트리거를 적재하지 않고 오염을 수행한다.</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; waiting = await scheduler.QueryTriggers(
    new TriggerQuery { State = TriggerState.Awaiting },
    cancellationToken);

foreach (TriggerHeader trigger in waiting.Items)
{
    // A listing says what each one is waiting for and what releases it, without loading a
    // trigger per row.
    logger.LogInformation(
        "{Trigger} is waiting for {Parent} ({Condition})",
        trigger.Key,
        trigger.ContinuesAfter,
        trigger.ContinuationCondition);
}</code></pre>
<ul>
<li><a href="#/quartz-4.x/packages/dashboard#continuations">Dashboard</a>: 트리거 목록에 <strong>Awaiting</strong> 필터; 세부 페이지는 부모를 보여 및 outcomes를 해제합니다.</li>
<li><a href="#/quartz-4.x/packages/http-api#continuations">HTTP API</a>: 상태 <code>"Awaiting"</code>; 헤더는 <code>continuesAfterTriggerName</code>, <code>continuesAfterTriggerGroup</code> 및 <code>continuationCondition</code>를 나릅니다.</li>
</ul>
<h2 id="one-call-for-a-firing-whose-time-is-another-firing-s-completion">한 호출, 그의 시간 또 다른 실행의 완료</h2>
<p>입력된 입력을 가진 일을 위해, 1 떨어져 하중 초과는 시간 대신 <code>Continuation</code>를 가지고 갑니다: <a href="#/quartz-4.x/tutorial/job-data-map#a-typed-input-the-third-read-side">↗ 입력된 입력 세 번째 읽기 측면</a> <a href="#/quartz-4.x/how-tos/one-off-job">↗ 일회성 작업</a></p>
<pre data-lang="csharp"><code>// One firing of the import, six hours from now. The key it answers with is the handle.
ScheduledOneOffJob import = await scheduler.ScheduleJob&lt;DataImportJob, ImportRequest&gt;(
    new ImportRequest("eu-west"),
    TimeSpan.FromHours(6),
    cancellationToken: cancellationToken);

// And one firing of the reconciliation after it. There is no time argument, because the
// time is the import's completion.
ScheduledOneOffJob reconcile = await scheduler.ScheduleJob&lt;ReconcileJob, ImportRequest&gt;(
    new ImportRequest("eu-west"),
    Continuation.After(import.TriggerKey),
    cancellationToken: cancellationToken);</code></pre>
<h2 id="declaring-one-in-a-scheduling-file">스케줄링 파일에서 하나를 선언합니다</h2>
<p>scheduling-file 형식은 모든 트리거에 대한 continuation을 허용한다. XML :</p>
<pre data-lang="xml"><code>&lt;trigger&gt;
  &lt;cron&gt;
    &lt;name&gt;reconcile&lt;/name&gt;
    &lt;group&gt;nightly&lt;/group&gt;
    &lt;job-name&gt;reconcileJob&lt;/job-name&gt;
    &lt;continues-after&gt;
      &lt;name&gt;import&lt;/name&gt;
      &lt;group&gt;nightly&lt;/group&gt;
    &lt;/continues-after&gt;
    &lt;continuation-condition&gt;OnFailure|OnCancellation&lt;/continuation-condition&gt;
    &lt;cron-expression&gt;0 0 2 * * ?&lt;/cron-expression&gt;
  &lt;/cron&gt;
&lt;/trigger&gt;</code></pre>
<p>JSON (<code>quartz_jobs.json</code> 또는 <code>Quartz:Schedule</code> 섹션의 <code>appsettings.json</code>) :</p>
<pre data-lang="json"><code>{
  "Name": "reconcile",
  "Group": "nightly",
  "JobName": "reconcileJob",
  "ContinuesAfter": { "Name": "import", "Group": "nightly" },
  "ContinuationCondition": "OnFailure|OnCancellation",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<ul>
<li>Omitted <code>Group</code>: 기본 그룹. Omitted 조건: <code>OnSuccess</code>.</li>
<li>부모는, 읽힌 시간에 해결되지 않습니다: 그것은 파일 (부모는 저장한 첫번째로)에서 나중에 오거나 이미 저장소에서 있을지도 모릅니다. 하나도, 또는 루프, 상기로 파일이 예정될 때 거부됩니다. <a href="#/quartz-4.x/how-tos/job-continuations#the-parent-has-to-exist">↗ 부모가 존재하도록</a></li>
<li>알 수없는 결과, 또는 기다리지 않는 조건, 파일이 읽을 때 거부됩니다, 트리거를 naming.</li>
</ul>
<h2 id="a-recurring-chain-is-a-listener">재순환 체인이 리스너입니다</h2>
<p>"밤 근무가 실패 할 때마다 정리를 실행, 같은 조건을 가지고 <a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">JobChainingJobListener</a>을 사용합니다 :</p>
<pre data-lang="csharp"><code>JobChainingJobListener chain = new("nightly-chain");

// Every time the import fails, run the alert. A listener link fires on every completion,
// where a continuation settles once - which is the difference between the two.
chain.AddJobChainLink(
    new JobKey("import", "nightly"),
    new JobKey("alert", "nightly"),
    ContinuationCondition.OnFailure);

builder.Services.AddQuartz(q =&gt; q.AddJobListener(chain));</code></pre>
<table>
<thead>
<tr>
<th></th>
<th>Listener 링크</th>
<th>관련 기사</th>
</tr>
</thead>
<tbody><tr>
<td>라이브</td>
<td>프로세스에서 노드에서 첫 번째 작업을 ran</td>
<td>저장소에서 행으로</td>
</tr>
<tr>
<td>다시 시작 후</td>
<td>모든 시작에 재등록</td>
<td>살아남</td>
</tr>
<tr>
<td>계정 만들기</td>
<td>실행, 트리거없이 볼, 일시 중지 또는 쿼리</td>
<td>트리거는, 어느 노드가 부모를 ran</td>
</tr>
</tbody></table>
<h2 id="upgrading-a-running-cluster">실행 클러스터를 업그레이드합니다</h2>
<p>연속 열은 4.2에 도착했습니다. 클러스터의 4.1 노드 :</p>
<ul>
<li>한 가지를 침입 할 수 없습니다 : 부모는 그 오염을 느낀다. 4.3 이후 임파이드 패스는 부모 트리거가 사라지게 함 - 삭제 된 부모가 정착 된대로 지출 된 것을 침입 : <code>OnAnyOutcome</code> 출시, 나머지는 <code>ERROR</code>에 주차;</li>
<li><code>AWAITING</code>을 대기로 읽습니다. 그래서 단일 트리거 <code>PauseTrigger</code>는 연속적으로 <code>PAUSED</code>를 쓰고, 그 부모없이 다시 시작;</li>
<li>reschedule에 정규적인 트리거로 continuation를 바꿔 씁니다.</li>
</ul>
<p>Order:</p>
<ol>
<li>마이그레이션을 실행합니다. 4.1 노드가 실행하는 안전: 열은 기본값이 없습니다. <a href="#/database/schema-changes#version-4-2">↗ 버전 4.2</a></li>
<li>모든 노드를 4.2로 롤합니다. 4.2 노드는 열과 스크립트를 naming unmigrated 데이터베이스에서 시작을 거부합니다.</li>
<li>그 후 일정 윤곽. 4.1 노드가 실행되지 않는 동안, 일시 중지, 이력서 또는 반복적으로 계속.</li>
</ol>
<p>이동 가이드를 참조하십시오. <a href="#/quartz-4.x/migration-guide#the-4-2-schema-migration">↗ 4.2 schema 마이그레이션</a></p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — 연속 양식이 하나인 타입의 원콜 하중</li>
<li>재난 작업 — 재난이 무엇인지, 왜 그것은 아무것도 정착 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></li>
<li>더 알아보기 Triggers - 불 지침, 우선 및 달력 <a href="#/quartz-4.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></li>
<li>트리거 및 작업 인 Listeners — <code>JobChainingJobListener</code>, 그리고 무엇 veto는 <a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">↗ 트리거 및 작업 리스너</a></li>
</ul>
`,
  en: `<p>A <strong>continuation</strong> is an ordinary trigger that waits in the store for another trigger's firing to end, and is
released or discarded by <em>how</em> it ended: "reconcile once tonight's import worked", "page operations if it
did not", "clean up whatever happened".</p>
<p>The store, not a process, holds the wait. Nothing runs and no misfire accrues while it waits. The node that
runs the parent settles the continuation inside the parent's own lock and transaction, so it is never
half-settled, and the node that scheduled it may die without effect.</p>
<p>If the node <strong>running the parent</strong> dies, cluster recovery (persistent store) deletes a one-shot parent, so its
continuations follow <a href="#/quartz-4.x/how-tos/job-continuations#when-the-parent-is-deleted">the deleted-parent rule</a>: parked in <code>Error</code>, or released
if they wait on <code>OnAnyOutcome</code>. The recovery firing has its own key and settles nothing. A parent with
firings left keeps its continuations waiting for the next one.</p>
<h2 id="the-model">The model</h2>
<p>A trigger with a <code>Continuation</code> is stored in <code>TriggerState.Awaiting</code> and never acquired there. When the
parent's firing completes:</p>
<ul>
<li>An outcome its <code>ContinuationCondition</code> names <strong>releases</strong> it:<ul>
<li>next fire time = the later of <em>now</em> and its own start time, moved to the next instant its calendar
includes if the calendar excludes that time;</li>
<li>state = what any trigger stored then would get: <code>Normal</code>; <code>Paused</code> if its group is paused; <code>Blocked</code> if
its job disallows concurrent execution and is running under another trigger, until that completes;</li>
<li>if its end time is before that instant, it has no firing left and is discarded instead.</li>
</ul>
</li>
<li>Any other outcome <strong>discards</strong> it: the trigger is deleted and its listeners told it is finalized.</li>
</ul>
<p>Listeners hear of a settlement (<code>TriggerFinalized</code> for a discard, <code>TriggerInError</code> for a parked
continuation) after it commits and the store's lock is released, so reading the trigger back matches the
notification. When the store runs inside an application-owned transaction, "committed" means the store's
part is done; the commit is the application's.</p>
<p><strong>Discards cascade.</strong> Continuations waiting on a discarded continuation are <strong>discarded with it</strong>, and
theirs with them, each finalized. In <code>import → reconcile (OnSuccess) → cleanup (OnAnyOutcome)</code>, a failed
import discards both. A <a href="#/quartz-4.x/how-tos/job-continuations#when-the-parent-is-deleted">deleted parent</a> is different: it is left for an
operator.</p>
<p><strong>Settlement is one-shot.</strong> Every settling statement names <code>Awaiting</code>, so a continuation is released or
discarded exactly once. To follow every firing of a schedule, use
<a href="#/quartz-4.x/how-tos/job-continuations#a-recurring-chain-is-a-listener">a recurring chain</a>.</p>
<p><strong>A released continuation is an ordinary trigger</strong>: its <code>Continuation</code> is <code>Continuation.None</code>, listings no
longer name the parent, <code>GetTriggerBuilder()</code> does not re-arm the wait, and a later error and reset keeps its
schedule.</p>
<p>The parent is a <code>TriggerKey</code>, not a <code>JobKey</code>: a continuation waits for one <em>firing</em>, and a job may have
several triggers.</p>
<h2 id="declaring-one">Declaring one</h2>
<p><code>StartAfter</code> sits beside <code>StartAt</code> and <code>StartNow</code> and composes with a schedule:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;DataImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
    q.AddTrigger&lt;DataImportJob&gt;(t =&gt; t
        .WithIdentity("import", "nightly")
        .ForJob("import", "nightly")
        .WithCronSchedule("0 0 2 * * ?"));

    // Reconciliation has no schedule of its own: it runs when the import has run, and only
    // if the import worked. Until then the trigger sits in the store in Awaiting.
    q.AddJob&lt;ReconcileJob&gt;(j =&gt; j.WithIdentity("reconcile", "nightly"));
    q.AddTrigger&lt;ReconcileJob&gt;(t =&gt; t
        .WithIdentity("reconcile", "nightly")
        .ForJob("reconcile", "nightly")
        .StartAfter(new TriggerKey("import", "nightly")));
});</code></pre>
<p>The condition is flags, so combinations need no member of their own:</p>
<pre data-lang="csharp"><code>// "Tell operations whenever the import does not get there": a failure the retry policy has
// given up on, or a firing somebody interrupted. A success discards this trigger.
ITrigger alert = TriggerBuilder.Create&lt;AlertOpsJob&gt;(scheduler.TimeProvider)
    .WithIdentity("alert", "nightly")
    .ForJob("alert", "nightly")
    .StartAfter(
        new TriggerKey("import", "nightly"),
        ContinuationCondition.OnFailure | ContinuationCondition.OnCancellation)
    .Build();

await scheduler.ScheduleJob(alert, cancellationToken: cancellationToken);</code></pre>
<table>
<thead>
<tr>
<th><code>ContinuationCondition</code></th>
<th>Released by</th>
</tr>
</thead>
<tbody><tr>
<td><code>OnSuccess</code> (the default)</td>
<td>the parent's job ran and returned, and reported no failure</td>
</tr>
<tr>
<td><code>OnFailure</code></td>
<td>it ran and threw, or reported <code>JobRunReport.Failed</code>, with no retry left to take</td>
</tr>
<tr>
<td><code>OnCancellation</code></td>
<td>the firing's token was signalled and the job stopped rather than finished</td>
</tr>
<tr>
<td><code>OnVeto</code></td>
<td>a trigger listener refused the firing, so the job never ran</td>
</tr>
<tr>
<td><code>OnAnyOutcome</code></td>
<td>all four</td>
</tr>
</tbody></table>
<p>A condition naming no outcome is refused.</p>
<p><code>StartTimeUtc</code> stays a <strong>floor</strong>, so "after the import, and never before nine" works:</p>
<pre data-lang="csharp"><code>// StartAfter composes with the rest of the builder rather than replacing it. The start time
// stays a floor, so a continuation released at 03:00 still waits until 09:00; and the
// schedule is the schedule the released trigger then keeps.
ITrigger report = TriggerBuilder.Create&lt;ReconcileJob&gt;(scheduler.TimeProvider)
    .WithIdentity("report", "nightly")
    .ForJob("reconcile", "nightly")
    .StartAfter(new TriggerKey("import", "nightly"))
    .StartAt(DateTimeOffset.UtcNow.Date.AddDays(1).AddHours(9))
    .Build();

await scheduler.ScheduleJob(report, cancellationToken: cancellationToken);</code></pre>
<h2 id="the-parent-has-to-exist">The parent has to exist</h2>
<p>Storing a continuation whose parent is not in the store fails: <code>ScheduleJob</code>, <code>AddTrigger</code>, <code>RescheduleJob</code>
and the batch <code>ScheduleJobs</code> throw <code>ObjectDoesNotExistException</code> (both keys in the message and as
<code>TriggerKey</code> and <code>MissingTriggerKey</code>) and store nothing, neither the job scheduled with it nor a
reschedule's change. A misspelled key fails at the call instead of waiting for ever.</p>
<p>The trap is a <strong>one-shot parent that has already fired</strong>: it is deleted when its firing completes, so a
continuation scheduled afterwards has nothing to wait for. <strong>Schedule the continuation before the parent
can finish</strong> (with it, or before it is due), <strong>or check the parent's key.</strong> A <code>ScheduleJobs</code> batch may
carry both, in either order.</p>
<p><strong>A continuation cannot wait for itself.</strong> The same calls refuse a trigger whose chain of parents leads back
to it, and store nothing:</p>
<table>
<thead>
<tr>
<th>Loop</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>A trigger that names itself</td>
<td><code>a</code> after <code>a</code></td>
</tr>
<tr>
<td>Triggers of one <code>ScheduleJobs</code> batch</td>
<td><code>a</code> after <code>b</code>, <code>b</code> after <code>a</code></td>
</tr>
<tr>
<td>A replace or reschedule through stored triggers</td>
<td><code>b</code> after <code>a</code> and <code>c</code> after <code>b</code> are stored, then <code>a</code> is replaced to wait after <code>c</code></td>
</tr>
</tbody></table>
<p>The <code>JobPersistenceException</code> walks the loop from the trigger refused: <code>nightly.a -&gt; nightly.c -&gt; nightly.b -&gt; nightly.a</code>. Only an <code>Awaiting</code> trigger counts: a released one waits for nothing, and one
parked in <code>Error</code> runs, rather than waits, when it is reset.</p>
<h2 id="the-outcome-table">The outcome table</h2>
<table>
<thead>
<tr>
<th>Outcome of the parent's firing</th>
<th>Releases</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionOutcome.Succeeded</code></td>
<td><code>OnSuccess</code>, <code>OnAnyOutcome</code></td>
<td>the job ran and returned</td>
</tr>
<tr>
<td><code>ExecutionOutcome.Failed</code></td>
<td><code>OnFailure</code>, <code>OnAnyOutcome</code></td>
<td>the job ran and threw, or <a href="#/quartz-4.x/how-tos/job-outcomes#report-or-throw">reported a failure</a></td>
</tr>
<tr>
<td><code>ExecutionOutcome.Cancelled</code></td>
<td><code>OnCancellation</code>, <code>OnAnyOutcome</code></td>
<td>the firing's token was signalled and the job stopped, or its report said <code>Cancelled</code></td>
</tr>
<tr>
<td><code>ExecutionOutcome.Vetoed</code></td>
<td><code>OnVeto</code>, <code>OnAnyOutcome</code></td>
<td>a trigger listener refused the firing</td>
</tr>
<tr>
<td><code>ExecutionOutcome.NotExecuted</code></td>
<td>nothing; the continuation keeps waiting</td>
<td>the occurrence did not happen</td>
</tr>
</tbody></table>
<p><code>NotExecuted</code>: a listener abandoned the occurrence, the job could not be built, or the scheduler could not
dispatch it.</p>
<p><strong>A retry settles nothing.</strong> A failure the <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> answers with another
attempt is still <code>Failed</code>, but every store skips settling on <code>SchedulerInstruction.RetryTrigger</code>. So
<code>OnSuccess</code> survives a first failure, and <code>OnFailure</code> is released only when the attempts are spent. A
reported failure is never retried, so it settles at once.</p>
<h2 id="when-the-parent-is-deleted">When the parent is deleted</h2>
<p>When a parent is removed (<code>UnscheduleJob</code>, <code>DeleteJob</code> or any other trigger deletion), or replaced by a
trigger of another key (<code>RescheduleJob</code>), while continuations wait, there is no outcome:</p>
<ul>
<li><code>OnAnyOutcome</code> continuations are released anyway.</li>
<li>Narrower ones are parked in <code>TriggerState.Error</code>, with <code>ISchedulerListener.TriggerInError</code>, for an
operator, rather than deleted or left waiting.</li>
</ul>
<p>After a replace under another key, the in-memory store settles them in the call and the persistent store at
its next misfire pass.</p>
<p>This does not apply to a continuation <em>discarded</em> by its parent's outcome; that <a href="#/quartz-4.x/how-tos/job-continuations#the-model">cascades</a>.</p>
<p>For a parked continuation:</p>
<ul>
<li><code>ResetTriggerFromErrorState</code> gives it the fire time a release would, so <strong>resetting runs it</strong>, and clears
the parent, making it an ordinary trigger.</li>
<li><code>PauseTrigger</code> on an <code>Awaiting</code> trigger returns <code>false</code>: it is already held.</li>
<li>Siblings do not move it: when another trigger of the job ends in <code>SetAllJobTriggersError</code> or
<code>SetAllJobTriggersComplete</code> (the job could not be built, or asked to unschedule all its triggers), an
<code>Awaiting</code> trigger is left for its parent.</li>
</ul>
<h2 id="seeing-what-is-waiting">Seeing what is waiting</h2>
<p>Trigger listings carry the continuation, without loading each trigger:</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; waiting = await scheduler.QueryTriggers(
    new TriggerQuery { State = TriggerState.Awaiting },
    cancellationToken);

foreach (TriggerHeader trigger in waiting.Items)
{
    // A listing says what each one is waiting for and what releases it, without loading a
    // trigger per row.
    logger.LogInformation(
        "{Trigger} is waiting for {Parent} ({Condition})",
        trigger.Key,
        trigger.ContinuesAfter,
        trigger.ContinuationCondition);
}</code></pre>
<ul>
<li><a href="#/quartz-4.x/packages/dashboard#continuations">Dashboard</a>: an <strong>Awaiting</strong> filter on the trigger listing;
the detail page shows the parent and releasing outcomes.</li>
<li><a href="#/quartz-4.x/packages/http-api#continuations">HTTP API</a>: state <code>"Awaiting"</code>; the header carries
<code>continuesAfterTriggerName</code>, <code>continuesAfterTriggerGroup</code> and <code>continuationCondition</code>.</li>
</ul>
<h2 id="one-call-for-a-firing-whose-time-is-another-firing-s-completion">One call, for a firing whose time is another firing's completion</h2>
<p>For a job with <a href="#/quartz-4.x/tutorial/job-data-map#a-typed-input-the-third-read-side">a typed input</a>, the
<a href="#/quartz-4.x/how-tos/one-off-job">one-off overloads</a> take a <code>Continuation</code> instead of a time:</p>
<pre data-lang="csharp"><code>// One firing of the import, six hours from now. The key it answers with is the handle.
ScheduledOneOffJob import = await scheduler.ScheduleJob&lt;DataImportJob, ImportRequest&gt;(
    new ImportRequest("eu-west"),
    TimeSpan.FromHours(6),
    cancellationToken: cancellationToken);

// And one firing of the reconciliation after it. There is no time argument, because the
// time is the import's completion.
ScheduledOneOffJob reconcile = await scheduler.ScheduleJob&lt;ReconcileJob, ImportRequest&gt;(
    new ImportRequest("eu-west"),
    Continuation.After(import.TriggerKey),
    cancellationToken: cancellationToken);</code></pre>
<h2 id="declaring-one-in-a-scheduling-file">Declaring one in a scheduling file</h2>
<p>Both scheduling-file formats accept a continuation on any trigger they can declare. XML:</p>
<pre data-lang="xml"><code>&lt;trigger&gt;
  &lt;cron&gt;
    &lt;name&gt;reconcile&lt;/name&gt;
    &lt;group&gt;nightly&lt;/group&gt;
    &lt;job-name&gt;reconcileJob&lt;/job-name&gt;
    &lt;continues-after&gt;
      &lt;name&gt;import&lt;/name&gt;
      &lt;group&gt;nightly&lt;/group&gt;
    &lt;/continues-after&gt;
    &lt;continuation-condition&gt;OnFailure|OnCancellation&lt;/continuation-condition&gt;
    &lt;cron-expression&gt;0 0 2 * * ?&lt;/cron-expression&gt;
  &lt;/cron&gt;
&lt;/trigger&gt;</code></pre>
<p>JSON (<code>quartz_jobs.json</code> or the <code>Quartz:Schedule</code> section of <code>appsettings.json</code>):</p>
<pre data-lang="json"><code>{
  "Name": "reconcile",
  "Group": "nightly",
  "JobName": "reconcileJob",
  "ContinuesAfter": { "Name": "import", "Group": "nightly" },
  "ContinuationCondition": "OnFailure|OnCancellation",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<ul>
<li>Omitted <code>Group</code>: the default group. Omitted condition: <code>OnSuccess</code>.</li>
<li>The parent is <strong>named, not resolved at read time</strong>: it may come later in the file (parents are stored
first) or already be in the store. One in neither, or a loop, is refused when the file is scheduled, as
<a href="#/quartz-4.x/how-tos/job-continuations#the-parent-has-to-exist">above</a>.</li>
<li>An unknown outcome, or a condition with nothing to wait for, is refused when the file is read, naming the
trigger.</li>
</ul>
<h2 id="a-recurring-chain-is-a-listener">A recurring chain is a listener</h2>
<p>For "run the cleanup <strong>whenever</strong> the nightly job fails", use
<a href="#/quartz-4.x/tutorial/trigger-and-job-listeners"><code>JobChainingJobListener</code></a>, which takes the same conditions:</p>
<pre data-lang="csharp"><code>JobChainingJobListener chain = new("nightly-chain");

// Every time the import fails, run the alert. A listener link fires on every completion,
// where a continuation settles once - which is the difference between the two.
chain.AddJobChainLink(
    new JobKey("import", "nightly"),
    new JobKey("alert", "nightly"),
    ContinuationCondition.OnFailure);

builder.Services.AddQuartz(q =&gt; q.AddJobListener(chain));</code></pre>
<table>
<thead>
<tr>
<th></th>
<th>Listener link</th>
<th>Continuation</th>
</tr>
</thead>
<tbody><tr>
<td>Lives</td>
<td>in the process, on the node that ran the first job</td>
<td>as a row in the store</td>
</tr>
<tr>
<td>After a restart</td>
<td>re-registered on every start</td>
<td>survives</td>
</tr>
<tr>
<td>Follow-up</td>
<td><em>fired</em>, with no trigger to see, pause or query</td>
<td>a trigger, settled by whichever node ran the parent</td>
</tr>
</tbody></table>
<h2 id="upgrading-a-running-cluster">Upgrading a running cluster</h2>
<p>Continuation columns arrived in 4.2. A 4.1 node in the cluster:</p>
<ul>
<li>cannot settle one: a parent completing there leaves its continuations waiting. Since 4.3 the misfire
pass settles those whose parent trigger is gone — a spent one-off — as a deleted parent is settled:
<code>OnAnyOutcome</code> released, the rest parked in <code>ERROR</code>;</li>
<li>reads <code>AWAITING</code> as waiting, so its single-trigger <code>PauseTrigger</code> writes <code>PAUSED</code> over a continuation,
which a resume then starts without its parent;</li>
<li>rewrites a continuation as an ordinary trigger on reschedule.</li>
</ul>
<p>Order:</p>
<ol>
<li>Run <a href="#/database/schema-changes#version-4-2">the migration</a>. Safe with 4.1 nodes running: the
columns are nullable with no default.</li>
<li>Roll <strong>every</strong> node to 4.2. A 4.2 node refuses to start on an unmigrated database, naming the column and
script.</li>
<li>Only then schedule continuations. While any 4.1 node runs, do not pause, resume or reschedule a
continuation from it.</li>
</ol>
<p>See the <a href="#/quartz-4.x/migration-guide#the-4-2-schema-migration">migration guide</a>.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — the typed one-call overloads, of which the continuation form is one</li>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a> — what a retry is, and why it settles nothing</li>
<li><a href="#/quartz-4.x/tutorial/more-about-triggers">More About Triggers</a> — misfire instructions, priorities and calendars</li>
<li><a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">Trigger and Job Listeners</a> — <code>JobChainingJobListener</code>, and what a veto is</li>
</ul>
`
})
