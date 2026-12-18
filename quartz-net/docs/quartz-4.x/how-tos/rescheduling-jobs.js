// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/rescheduling-jobs", {
  ko: `<p>3개의 가동은 재조절이라고 칭합니다. 틀린 것을 선택하고 트리거는 그것의 불 역사를 잃습니다, 또는 우선권은 다음 불 시간을 재시동합니다.</p>
<table>
<thead>
<tr>
<th>당신이 원하는 설명</th>
<th>용도</th>
<th>실행 시간</th>
</tr>
</thead>
<tbody><tr>
<td>작업이 실행될 때 변경</td>
<td><code>RescheduleJob</code></td>
<td>새로운 트리거에서 재결합</td>
</tr>
<tr>
<td>트리거의 메타데이터를 변경합니다.</td>
<td><code>UpdateTriggerDetails</code></td>
<td>보존 된 설명.</td>
</tr>
<tr>
<td>이 회계를 재부탁합니다.</td>
<td><code>JobExecutionException { RefireImmediately = true }</code></td>
<td>untouched</td>
</tr>
</tbody></table>
<h2 id="changing-the-schedule-reschedulejob">일정을 변경 <code>RescheduleJob</code></h2>
<p><code>RescheduleJob</code> 오래된 트리거를 삭제하고 새 것을 저장, 이는 동일한 일을 명명해야 합니다:</p>
<pre data-lang="csharp"><code>ITrigger replacement = TriggerBuilder.Create()
    .WithIdentity("nightly", "reports")
    .ForJob(new JobKey("build-report", "reports"))
    .WithCronSchedule("0 30 2 * * ?")
    .Build();

DateTimeOffset? firstFire = await scheduler.RescheduleJob(
    new TriggerKey("nightly", "reports"),
    replacement,
    cancellationToken);</code></pre>
<ul>
<li>다른 <code>WithIdentity</code>는 트리거를 이름을 변경합니다.</li>
<li>새로운 트리거는 작업 키를 수행해야 합니다. 오래된 것은 저장되기 전에 사라집니다.</li>
<li>그것은 첫 번째 실행 시간, 또는 <code>null</code> 오래된 트리거가 발견되지 않은 경우, 어떤 경우 아무것도 저장되지 않습니다. 누락 된 트리거를 처리하려면 :</li>
</ul>
<pre data-lang="csharp"><code>DateTimeOffset? next = await scheduler.RescheduleJob(key, replacement, cancellationToken);
if (next is null)
{
    // the old trigger was gone; store the new one on its own terms
    await scheduler.ScheduleJob(replacement, cancellationToken: cancellationToken);
}</code></pre>
<p>오래된 트리거 리셋에서 파생된 모든 것: <code>PreviousFireTimeUtc</code>는 빈, <code>SimpleTrigger</code>의 반복 조사는, 그리고 구부리는 떨어졌습니다. 교체는 그 그룹이 그것을 주지 않는다, 그래서 전화가 일시 중지를 유지하지 않는 한, 자신의 트리거는 재개된다. 프로세스 시작은 대부분 유지: 시작 유지를 확인. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">↗ 일시 중지</a> <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></p>
<p>이미 실행중인 실행는 만점되지 않습니다. 오래된 트리거로 완료하고, 지속적 인 저장소는 그 때까지 실행 트리거 기록 체재를 저장합니다. 따라서 요청된 회복은 여전히 노드가 죽으면 회복됩니다. <code>AddJob</code> 및 <code>AddTrigger</code> 등록이 시작되기 전에 모든 프로세스 시작에 재개로 재 승인되는 것이 중요합니다. 비정상, 대비하여, 실행의 기록을 제거하고, 아무것도 복구됩니다.</p>
<p>클러스터에서 노드는 다음의 실행 시간에 인수 된 오래된 트리거를 보유 할 수 있습니다. Reschedule는 인수 (4.8)를 취소합니다. 노드는 이전 트리거의 복사본을 불지 않으며, 노드의 다음 인수에 대한 대체 실행가 발생합니다. 저장 트리거를 대체하는 <code>ScheduleJob</code> 또는 <code>ScheduleTrigger</code>는 동일합니다. 오래된 트리거는 <code>RescheduleJob</code> 반환 후 실행가 발생하지 않으며 다시 작성되지 않습니다.</p>
<h3 id="keeping-a-pause">일시 중지</h3>
<p>4.11에서 <code>RescheduleJobWith</code>은 <code>RescheduleJobOptions</code>를 걸립니다. <code>KeepPause</code>는 트리거의 일시 중지를 유지하여 교체합니다.</p>
<pre data-lang="csharp"><code>// A paused trigger stays paused, with its reason, who asked and when; one that is not paused is
// rescheduled as RescheduleJob reschedules it.
DateTimeOffset? firstFire = await scheduler.RescheduleJobWith(
    new TriggerKey("nightly", "reports"),
    replacement,
    RescheduleJobOptions.KeepingPause,
    cancellationToken);</code></pre>
<p><code>Paused</code>, <code>PauseReason</code> 및 <code>PauseRequestedBy</code>는 자체의 기록과 함께 사용 된 교체를 저장하고 <code>KeepPause</code>를 통해 승리합니다.</p>
<pre data-lang="csharp"><code>// Paused with a record of its own, whatever the trigger it replaces was.
await scheduler.RescheduleJobWith(
    new TriggerKey("nightly", "reports"),
    replacement,
    new RescheduleJobOptions { PauseReason = "new schedule under review", PauseRequestedBy = "alice" },
    cancellationToken);</code></pre>
<table>
<thead>
<tr>
<th>트리거가 대체되었습니다</th>
<th><code>KeepPause</code>과</th>
<th><code>Paused</code> 또는 텍스트로</th>
</tr>
</thead>
<tbody><tr>
<td>Paused, 그 자체 또는 그룹을 통해</td>
<td>Paused, 기록 <code>GetTriggerPause</code> 답변 : 이유, 누가 물었을 때</td>
<td>호출의 기록과 함께 일시적으로 Paused</td>
</tr>
<tr>
<td>일시 중지되지 않음: 정상, 차단, 오류 또는 완료</td>
<td><code>RescheduleJob</code> 저장소으로</td>
<td>호출의 기록과 함께 일시적으로 Paused</td>
</tr>
</tbody></table>
<ul>
<li>저장소은 교체에서 결정, 그것의 자물쇠의 밑에. 전화가 잃지 않는 동안 일시 중지 또는 재시작, 및 교체는 결코 무효하지 않는.</li>
<li>작업이 실행되는 교체는 일시적으로 차단됩니다. 부모의 연속 대기는 <code>KeepPause</code>이 기다리고 있으며 <code>Paused</code>는 거부됩니다.</li>
<li>그 그룹을 통해서만 트리거는 자신의 열쇠 중 하나 방법의 밑에 일시적으로 paused를 체재합니다. 재사용되지 않는 그룹으로 이름을 붙이고, 그것의 자신의 것에 paused입니다.</li>
<li><code>Paused</code>은 <code>TriggerPaused</code>를 스케줄러 리스너에게 발표합니다. 일시 중지는 다시 발표되지 않습니다.</li>
<li>기본 옵션은 <code>RescheduleJob</code>입니다.</li>
<li>이전 4.x에 대한 의거 또는 저장소은 3 개의 통화로 일시 중지를 유지 : 읽는다, 재조정, 일시 중지 다시. 불이 켜져서 멸망을 멸망할 수 있고, 쉼은 새로운 것으로 나타났습니다. <code>HttpScheduler</code>은 4.11보다 오래된 호스트에 동일합니다.</li>
</ul>
<h2 id="what-a-start-keeps">시작할 때 유지되는 정보</h2>
<p><code>OverwriteExistingData</code>을 사용하여 기본, 모든 시작은 각 <code>AddTrigger</code> 및 <code>ScheduleJob</code> 등록을 재 승인하고 각 스케줄링 파일, 트리거가 유지되지 않는 한 저장 보유를 트리거합니다. 트리거는 그것이 수행 한 것을 유지: <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">↗ 연산자가 변경되는 것을 계속</a></p>
<table>
<thead>
<tr>
<th>국가</th>
<th>Kept</th>
</tr>
</thead>
<tbody><tr>
<td><code>PreviousFireTimeUtc</code></td>
<td>항상 (4.6)</td>
</tr>
<tr>
<td>단순하고 매일 간격, 달력 간격 또는 반복 트리거의 <code>TimesTriggered</code></td>
<td>일정이 변경되지 않는 동안 설명합니다 (4.7).</td>
</tr>
<tr>
<td>구속 구속을 설명합니다 : <code>RetryAttempt</code> 및 실행 시간.</td>
<td>일정이 변경되지 않는 동안 설명합니다 (4.7).</td>
</tr>
<tr>
<td>트리거에 일시적으로, 그 이유와</td>
<td>항상 설명합니다 (4.7).</td>
</tr>
<tr>
<td>전체 행, 그것의 국가 및 그것의 취득 포함</td>
<td>등록이 저장 된 트리거를 정확히 설명하는 동안 (4.8)</td>
</tr>
</tbody></table>
<ul>
<li>일정은 트리거의 일정 빌더 세트는 다음과 같습니다. 간격과 반복 수, cron 표현 또는 반복 규칙, 시간대, 그리고 이렇게. 시작과 끝 시간은 그 일부가 아니며, 등록은 이름을 지지 않습니다. 그 하나는 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">DefaultTimeZone</a>에서 저장 될 때.</li>
<li>변경된 일정 또는 트리거의 다른 종류, 신선한 시작: 카운트가 시작되고 보류는 떨어졌다. 그것의 일시 중지는 유지됩니다.</li>
<li>쉼표에 트리거는 그룹에 저장 한 트리거로 일시적으로 일시적으로 남아있다.</li>
<li><code>ScheduleTriggerRelativeToReplacedTrigger</code>은 여전히 다음 실행 시간을 결정합니다. 구출 구출은 승리합니다.</li>
<li>완료 된 트리거는 더 이상 저장소에서, 그래서 시작은 처음부터 일정.</li>
<li>"정확하게"는 모든 분야 등록 세트, 불 시간 및 수를 포함. <code>ScheduleTriggerRelativeToReplacedTrigger</code>을 사용하여, 변경되지 않은 등록은 저장 된 실행 시간을 다시 작동하며, 시작은 행을 그대로 나타냅니다. 트리거의 또 다른 노드의 인수는 유효합니다. 그것을 끄고, 시작 시간은 시작의 소유입니다, 그래서 트리거는 afresh 저장됩니다. <code>ERROR</code>의 트리거는 항상 afresh를 저장하고, 그 일을 해결하는 redeploy가 다시 가져옵니다.</li>
<li>시작은 저장 트리거를 대체하기 전에 읽습니다. 다른 노드가 트리거를 간에 불릴 때, 교체가 이동하고 시작은 다시 읽습니다 (4.8), 그래서 ran이 결코 뒤를 넣지 않는 실행 시간. 읽기와 교체 사이의 불이 트리거는 8 번의 행을 저장하고 경고 <code>5038</code>; 시작은 켜지고, 등록은 다음 시작에 적용됩니다.</li>
</ul>
<h2 id="keeping-what-an-operator-changed">연산자가 변경되는 것을 계속</h2>
<p>4.11에서 <code>SchedulingOptions.ExistingTriggers = ExistingTriggerHandling.Keep</code>은 선언 된 트리거 저장소가 그대로 유지하고 선언 된 작업은 여전히 교체됩니다. 트리거는 첫 시작과 연산자의 후까지 코드의입니다, 그래서 일정은 대쉬보드에서 변경은 적층을 살아.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));

    q.AddJob&lt;ImportJob&gt;(job =&gt; job.WithIdentity("import", "imports"));

    // Created at the first start, the operator's from then on.
    q.AddTrigger(trigger =&gt; trigger
        .WithIdentity("import-hourly", "imports")
        .ForJob("import", "imports")
        .WithCronSchedule("0 0 * * * ?"));

    // Stored over at every start, whatever the scheduler says.
    q.AddTrigger(trigger =&gt; trigger
        .WithIdentity("import-audit", "imports")
        .ForJob("import", "imports")
        .WithCronSchedule("0 0 3 * * ?")
        .WithExistingTriggerHandling(ExistingTriggerHandling.Replace));
});

// Declared jobs are still replaced at every start; a declared trigger already stored is kept as it is.
services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.ExistingTriggers = ExistingTriggerHandling.Keep);</code></pre>
<table>
<thead>
<tr>
<th><code>ExistingTriggerHandling</code></th>
<th>저장소을 파악하는 선언 된 트리거</th>
</tr>
</thead>
<tbody><tr>
<td><code>Default</code></td>
<td><code>OverwriteExistingData</code>과 <code>IgnoreDuplicates</code>가 말한대로, 그 작업에 대해: 대체, 지나거나 거부</td>
</tr>
<tr>
<td><code>Replace</code></td>
<td>모든 시작에 저장, 시작 유지 유지 유지 <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></td>
</tr>
<tr>
<td><code>Keep</code></td>
<td>다음과 같이 왼쪽 : 일정, 국가, 일시, 데이터, 달력 및 작업이 불</td>
</tr>
</tbody></table>
<ul>
<li>노드마다 설정한다. 노드는 <code>Keep</code>이 시작되지 않았거나, 4.11 이전에 버전에서 시작된 경우, 모든 시작이 이전되었던 것처럼 연산자의 편집을 통해 선언을 저장한다.</li>
<li><strong>작업은 영향을받지 않습니다.</strong> <code>OverwriteExistingData</code>과 <code>IgnoreDuplicates</code>는 여전히 작업에 대해 결정하므로 <code>Keep</code> 혼자는 각 선언 된 작업 유형, 내구성, 깃발 및 데이터를 모든 시작으로 대체합니다. <code>[DisallowConcurrentExecution]</code>를 얻는 일 유형, 또는 <code>RequireSuccessWithin</code>를 얻는 일, 저장한 일을 도달하고, 그것의 유지한 트리거는 실행을 붙입니다.</li>
<li>한 트리거는 그렇지 않으면, 방향에서 말할 수 있습니다: <code>AddTrigger</code> 또는 <code>ScheduleJob</code>, 또는 <code>ExistingTriggerHandling</code> <code>Quartz:Schedule</code> 트리거에 <code>WithExistingTriggerHandling(…)</code>. <code>Default</code>는 스케줄러의 대답을 가지고, 그래서 <code>[CronTrigger]</code> 또는 <code>[SimpleTrigger]</code> 트리거를 사용합니다.</li>
<li>누락된 트리거는 생성된다: 트리거는 코드에 추가, 그리고 연산자 삭제. 좋은 트리거를 제거하려면, 그것의 선언을 제거.</li>
<li>트리거는 선언 이름을 만지지 않습니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares">PruneUndeclaredInGroups</a>을 사용하여 삭제합니다.</li>
<li>트리거는 저장 된 일을 유지합니다. 다른 일을 선언 한 지폐 트리거는 <code>5039</code>로 경고됩니다. 교체 된 것은 <code>5029</code>로 저장 된 작업을 너무 유지.</li>
<li>트리거없이 선언 된 비 위험 작업은 거절되지 않습니다. 저장소이 그것을 위해 보관해야 할 모든 트리거. 트리거가 작업자의 내구성이 있는 일을 결정합니다. 마지막 트리거를 삭제하면 비 내구성이 있는 작업을 삭제합니다.</li>
<li><strong>대시보드</strong>는 유지된 트리거를 위한 start-up 경고에 선언하지 않습니다. <a href="#/quartz-4.x/packages/dashboard#a-trigger-declared-at-start-up">↗ 시작에 선언 된 트리거</a></li>
<li>파일이 영향을받지 않습니다. XML 또는 JSON 파일 자체 처리 지침은 선언문을 결정합니다.</li>
<li>in-memory store는 시작을 통해 아무것도 유지하므로 각 시작에 선언 된 트리거가 생성됩니다.</li>
</ul>
<p><code>appsettings.json</code>에서 <code>Quartz:Scheduling:ExistingTriggers</code>는 <code>Default</code>, <code>Replace</code> 또는 <code>Keep</code>를 가지며, 어떠한 경우라도 <code>Quartz:Schedule</code> 트리거 <code>ExistingTriggerHandling</code>을 사용합니다. 플랫 키는 <code>quartz.scheduler.existingTriggers</code>입니다. 정의되지 않은 값은 시작 시점에서 거부됩니다.</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduling": {
      "ExistingTriggers": "Keep"
    },
    "Schedule": {
      "Triggers": [
        {
          "Name": "import-audit",
          "Group": "imports",
          "JobName": "import",
          "JobGroup": "imports",
          "Cron": { "Expression": "0 0 3 * * ?" },
          "ExistingTriggerHandling": "Replace"
        }
      ]
    }
  }
}</code></pre>
<h2 id="removing-what-the-code-no-longer-declares">코드가 더 이상 선언되지 않은 것을 제거</h2>
<p>선언 이름과 삭제가 아무것도 시작, 그래서 작업 또는 트리거 이름이 변경 또는 코드를 제거 영구 저장소에서 실행. 4.9에서 <code>SchedulingOptions.PruneUndeclaredInGroups</code>은 그룹을 선언합니다. 첫 번째 시작에서 저장 된 작업 또는 트리거는 선언 이름이 삭제되지 않습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));

    q.AddJob&lt;ImportJob&gt;(job =&gt; job.WithIdentity("import", "imports"));
    q.AddTrigger(trigger =&gt; trigger
        .WithIdentity("import-hourly", "imports")
        .ForJob("import", "imports")
        .WithCronSchedule("0 0 * * * ?"));
});

// "imports" is the declarations' own: at the first start, a stored job or trigger there that none
// of them names is deleted.
services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.PruneUndeclaredInGroups.Add("imports"));</code></pre>
<p><code>appsettings.json</code>에서 <code>Quartz:Scheduling:PruneUndeclaredInGroups</code>는 배열입니다; 편평한 열쇠 <code>quartz.scheduler.pruneUndeclaredInGroups</code>는 comma 격리됩니다.</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduling": {
      "PruneUndeclaredInGroups": [ "imports" ]
    }
  }
}</code></pre>
<p>첫 번째 시작에서 삭제 된 선언이 이름을 지지 않으면 :</p>
<ul>
<li>모든 트리거와 함께 소유 그룹에 저장 된 작업;</li>
<li>소유 그룹에 저장 된 트리거, 그 작업의 그룹;</li>
<li>트리거의 그룹이 소유 한 그룹에 선언 된 작업의 트리거.</li>
</ul>
<p>Kept, 어떤 그룹에 있습니다:</p>
<ul>
<li><p>수동 실행 (<code>TriggerJob</code>);</p>
</li>
<li><p><code>ScheduleJob&lt;TJob, TInput&gt;</code>의 1 OFF를 구출합니다.</p>
</li>
<li><p>스케줄러의 자체 트리거 : 복구, 실패 오버, <code>RunAtStartup</code>, 백필.</p>
</li>
<li><p>선언은 <code>AddJob</code>, <code>AddTrigger</code> 및 <code>ScheduleJob</code> 등록, <code>AddDeclaredJobs</code>, <code>Quartz:Schedule</code> 섹션 및 모든 작업이며 XML 또는 JSON 스케줄링 파일로드를 start<code>-</code>up에서 트리거합니다. <code>IgnoreDuplicates</code>가 지나고 트리거가 <code>-</code> 카운트로 전환했으며 선언 된 트리거는 작업을 선언합니다. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#switching-one-trigger-off">↗ 한 트리거를 꺼냅니다</a></p>
</li>
<li><p>영구 저장소, 첫번째 <code>Start</code> 전용. 플러그인이 시작되고 스케줄러가 아무것도 불기 전에 실행되므로 노드에 불이 붙지 않는 stale 트리거가됩니다. <code>Start</code> <code>Standby</code> prunes 아무것도 후, 그리고 메모리 저장소는 절대하지 않습니다.</p>
</li>
<li><p>각 탈레는 주의 — 작업에 대한 이벤트 <code>4034</code>, 그 트리거가 이동, 그리고 <code>4035</code> 트리거. Scheduler listeners는 <code>JobDeleted</code> 및 <code>JobUnscheduled</code>를 삭제합니다. 실행 역사는 행을 유지.</p>
</li>
<li><p>실패가 기록되고 시작은 다음과 같습니다. 이벤트 <code>4036</code>, 오류. 목록으로 만들어진 스케줄링 파일이 없고, 로드하지 않거나, 플러그인이 시작되지 않았기 때문에 읽지 않습니다. 그것이 선언이 알려지지 않은 것은, 그래서 아무것도 그 시작에 빠지지 않습니다. 파일 선언을 제거하려면 <code>Files</code>에서 파일을 가져 가라.</p>
</li>
<li><p>실행 스레드행는 기다릴 수 없습니다. 그것은 삭제 된 트리거에 대한 완료, 어떤 <code>DeleteJob</code> 이후.</p>
</li>
<li><p>시작에 다시 융합: 빈 이름, <code>*</code>, <code>RECOVERING_JOBS</code>, <code>FAILED_OVER_JOBS</code>, <code>QRTZ_SCHEDULED</code>, <code>QRTZ_STARTUP</code> 및 <code>backfill:</code>를 시작하는 어떤 그룹.</p>
</li>
</ul>
<blockquote class="warn">
<p>한 번에 <strong>WARNING</strong> One version은 하나의 버전을 실행하는 배포에 속합니다. 롤링 배포 중에, 이전 선언으로 시작하는 노드는 이름을 다시 저장하고, 새로운 노드의 다음 시작은 제거한다. 각 제거는 기록됩니다. 두 역할과 같은 디자인에 의해 다른 콘텐츠를 선언하는 노드는 다른 그룹을 소유하거나, 각 prunes는 다른 시작에.</p>
</blockquote>
<p>소유 그룹에서 작업은 다음 시작에서 삭제됩니다. 옵션을 켜기 전에, 소유 그룹 보유 및 코드를 비교하는 것을 목록 :</p>
<pre data-lang="csharp"><code>// What "imports" holds now. A key here that no declaration names is deleted at the first start
// with the option on, and so is a trigger in another group that fires a declared job of "imports".
List&lt;JobKey&gt; jobs = await scheduler.GetJobKeys(GroupMatcher&lt;JobKey&gt;.GroupEquals("imports"), cancellationToken);
List&lt;TriggerKey&gt; triggers = await scheduler.GetTriggerKeys(GroupMatcher&lt;TriggerKey&gt;.GroupEquals("imports"), cancellationToken);</code></pre>
<h2 id="changing-metadata-in-place-updatetriggerdetails">위치의 메타 데이터를 변경 <code>UpdateTriggerDetails</code></h2>
<p><code>UpdateTriggerDetails</code>는 저장 트리거를 깁습니다; 불 시간 및 국가는 지켜집니다 (10 분에서 10 분에서 남아 있는 동안 일시적으로, 일시적으로 남아 있는):</p>
<pre data-lang="csharp"><code>bool applied = await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "reports"),
    new TriggerDetailsUpdate()
        .WithPriority(10)
        .WithDescription("moved up ahead of the invoice run"),
    cancellationToken);</code></pre>
<p><code>TriggerDetailsUpdate</code>은 패치입니다. 변경 만 설정된 속성. <code>WithCalendarName(null)</code>는 캘린더를 제거; <code>WithCalendarName</code>를 호출하지 않습니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>WithDescription(string?)</code></td>
<td>제품 설명</td>
</tr>
<tr>
<td><code>WithPriority(int)</code></td>
<td>우선 순위</td>
</tr>
<tr>
<td><code>WithJobDataMap(JobDataMap)</code></td>
<td>트리거의 작업 데이터 맵, 도매</td>
</tr>
<tr>
<td><code>WithCalendarName(string?)</code></td>
<td>관련 달력; <code>null</code> 또는 공백 disassociates</td>
</tr>
<tr>
<td><code>WithMisfireInstruction(…)</code></td>
<td>불 정책 — 다섯 가족 유형의 과부하</td>
</tr>
<tr>
<td><code>WithMisfireInstructionCode(int)</code></td>
<td>같은 설명, 원료 코드.</td>
</tr>
<tr>
<td><code>WithExecutionGroup(string?)</code></td>
<td>실행 그룹; <code>null</code>은 모든 그룹에서 제거</td>
</tr>
<tr>
<td><code>WithPreferredNode(PreferredNode)</code></td>
<td>클러스터 노드 핀</td>
</tr>
</tbody></table>
<ul>
<li>트리거가 발견되고 업데이트되면 <code>true</code>을 반환합니다. 키 이름은 아무것도하지 않는 경우 <code>false</code>.</li>
<li>새로운 불 명령은 트리거가 늦어질 때까지 다음 시간을 적용합니다.</li>
<li>새로운 실행 그룹은 다음 인수 사이클에서 적용됩니다; 실행 작업은 그룹에 대해 계산을 유지하고 아래를 취득했습니다.</li>
</ul>
<h3 id="misfire-instructions-are-validated-against-the-trigger-s-family">Misfire 지침은 트리거의 가족에 대한 검증됩니다</h3>
<p>동일한 코드는 가족 당 다른 정책을 의미 (<code>1</code>은 단순 트리거 <code>FireNow</code>, Cron 트리거 <code>FireOnceNow</code>). 유형 오버로드 가족을 수행, 그리고 저장소는 잡각을 거부 :</p>
<pre data-lang="csharp"><code>// fine — the key resolves to a cron trigger
await scheduler.UpdateTriggerDetails(cronKey, new TriggerDetailsUpdate()
    .WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing));

// rejected — the key resolves to a cron trigger, not a simple one
await scheduler.UpdateTriggerDetails(cronKey, new TriggerDetailsUpdate()
    .WithMisfireInstruction(SimpleTriggerMisfireInstruction.FireNow));</code></pre>
<p><code>WithMisfireInstructionCode(int)</code>, 와이어, 구성 또는 <code>ITrigger.MisfireInstructionCode</code>의 베어 번호를 위해 체크를 건너 뛰십시오. 타입 하중을 미리.</p>
<blockquote class="warn">
<p>4.x에서 변경되는 경고 모든 5개의 계획 빌더는 이 <code>WithMisfireInstruction</code>를 덧붙입니다. <code>WithMisfireHandlingInstruction…</code> 및 <code>MisfireInstruction.*</code> 상급이 사라집니다. 형 enums (<code>SimpleTriggerMisfireInstruction</code>, <code>CronTriggerMisfireInstruction</code> 및 3 다른 사람)는 공적 vocabulary입니다.</p>
</blockquote>
<h2 id="choosing-between-them">그들 사이에 선택</h2>
<ul>
<li><strong>일정</strong> 변경 (Cron 표현, 간격, 끝 날짜): <code>RescheduleJob</code>. 일정은 장소에서 편집 할 수 없습니다; 그것은 트리거입니다.</li>
<li>위 표에 아무것도: <code>UpdateTriggerDetails</code>, 1개의 문, 불 시간 변화 없음, 재건한 트리거.</li>
</ul>
<p><code>GetJobBuilder</code> 스타일 리딩, 다시 저장 <code>RescheduleJob</code> 같은 상태를 재설정합니다.</p>
<h2 id="retrying-inside-the-job">작업 내에서 재시동</h2>
<p>작업은 일시적인 실패 후 다시 실행할 수 있습니다.</p>
<pre data-lang="csharp"><code>public sealed class ImportJob(IImportService importer) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await importer.Run(cancellationToken);
        }
        catch (TransientImportException ex) when (context.RefireCount &lt; 3)
        {
            throw new JobExecutionException(ex) { RefireImmediately = true };
        }
    }
}</code></pre>
<p><code>RefireImmediately</code>는 동일한 스레드 풀 슬롯에 한 번에 동일한 발포를 다시 실행합니다. <code>context.RefireCount</code>에 가드, 또는 항상 실패하는 작업은 핫 루프가됩니다.</p>
<p>재발급의 실패를 위해:</p>
<ul>
<li><code>UnscheduleFiringTrigger = true</code>은 실행대를 제거한다.</li>
<li><code>UnscheduleAllTriggers = true</code>은 모든 트리거를 일어줍니다.</li>
</ul>
<pre data-lang="csharp"><code>throw new JobExecutionException($"account {id} no longer exists")
{
    UnscheduleAllTriggers = true,
};</code></pre>
<blockquote class="warn">
<p>4.x <code>JobExecutionException</code>에 변경된 경고는 4개의 생성자 — <code>()</code>, <code>(Exception)</code>, <code>(string)</code> 및 <code>(string, Exception)</code>가 있고 — 3개의 깃발은 건축가 모수 보다는 오히려 init-only 재산입니다. 3.x <code>new JobExecutionException(msg, cause, refireImmediately)</code> 모양이 사라집니다; <code>new JobExecutionException(ex) { RefireImmediately = true }</code>을 작성합니다.</p>
</blockquote>
<h3 id="backoff-without-holding-a-thread">스레드를 붙지 않고 백오프</h3>
<p>in-job retry loop (<code>Task.Delay</code>, Polly, asleep <code>while</code>)는 백오프를 통해 풀 슬롯을 보유하고 있습니다. 10 풀에서 1 분 동안 3 개의 작업가 스케줄러의 세 번째를 차지합니다. 재가 기다릴 수 있다면, 한 번의 트리거를 일정하고 돌아올 수 있습니다.</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    try
    {
        await importer.Run(cancellationToken);
    }
    catch (TransientImportException) when (context.RefireCount == 0)
    {
        ITrigger retry = TriggerBuilder.Create()
            .WithIdentity($"{context.Trigger.Key.Name}-retry-{context.FireInstanceId}", "retries")
            .ForJob(context.JobDetail.Key)
            .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
            .Build();

        await context.Scheduler.ScheduleJob(retry, cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li>이름 각 재try 트리거 독특히 (불 인스턴스 ID는 좋은 스프릭스입니다). 고정 이름은 두 번째 재스트를 던져 <code>ObjectAlreadyExistsException</code> 작업을 내부.</li>
<li>저장소은 다음 실행 시간없이 실행을 붙인 한 오프 트리거를 제거하고, 그것을 가진 비 튼튼한 일, 그래서 retries는 쌓지 않습니다.</li>
</ul>
<h2 id="recovering-triggers-that-failed">실패한 트리거를 복구하는 설명</h2>
<p>스케줄러가 <code>TriggerState.Error</code>과 중지로 핸들링 할 수 없다는 것을 트리거. 그(것)들을 위한 쿼리, 페이지에 반복:</p>
<pre data-lang="csharp"><code>TriggerQuery broken = new() { State = TriggerState.Error, Take = 250 };

while (true)
{
    PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(broken, cancellationToken);
    if (page.Items.Count == 0)
    {
        break;
    }

    List&lt;TriggerKey&gt; keys = page.Items.Select(h =&gt; h.Key).ToList();
    List&lt;TriggerKey&gt; reset = await scheduler.ResetTriggersFromErrorState(keys, cancellationToken);
    logger.LogInformation("Reset {Count} triggers", reset.Count);

    if (!page.HasMore)
    {
        break;
    }
}</code></pre>
<ul>
<li><code>ResetTriggerFromErrorState(key)</code>는 트리거가 존재하고 오류에있을 경우 <code>true</code>를 반환합니다. <code>false</code>는 <code>PauseTrigger</code>, <code>ResumeTrigger</code> 및 <code>UnscheduleJob</code>과 같은 누락 키 규칙을 의미합니다.</li>
<li><code>ResetTriggersFromErrorState(keys)</code>는 한 패스 (ADO 저장소에 한 자물쇠 및 거래)에 설정을 재설정하고 주어진 순서에서 키를 재설정합니다. 다른 사람은 단순히 부패합니다.</li>
<li>재설정은 스케줄러 목록제 이벤트 및 신호가 없습니다. 다음 취득주기는 그것을 선택합니다.</li>
<li>트리거는 <code>Normal</code> 또는 <code>Paused</code>로 반환합니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 리셋은 수정이 아닙니다. 먼저 원인을 고치거나 (긴장은 더 이상 해결되지 않는 작업 유형), 또는 트리거는 다음 실행에서 오류로 반환합니다.</p>
</blockquote>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/job-template">작업 템플릿</a> — 작업 스켈레톤이 스니펫에 맞는</li>
<li>쿼리 작업 및 트리거 - 피싱, 필터 및 계산 idiom <a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">↗ 작업과 트리거 조회</a></li>
<li>더 알아보기 Triggers에 대한 - 전체적으로 불 지침 <a href="#/quartz-4.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></li>
</ul>
`,
  en: `<p>Three operations get called rescheduling. Pick the wrong one and a trigger loses its fire history, or a
priority change resets the next fire time.</p>
<table>
<thead>
<tr>
<th>You want to</th>
<th>Use</th>
<th>Fire times</th>
</tr>
</thead>
<tbody><tr>
<td>Change <strong>when</strong> the job runs</td>
<td><code>RescheduleJob</code></td>
<td>recomputed from the new trigger</td>
</tr>
<tr>
<td>Change the trigger's <strong>metadata</strong></td>
<td><code>UpdateTriggerDetails</code></td>
<td>preserved</td>
</tr>
<tr>
<td>Retry <strong>this firing</strong></td>
<td><code>JobExecutionException { RefireImmediately = true }</code></td>
<td>untouched</td>
</tr>
</tbody></table>
<h2 id="changing-the-schedule-reschedulejob">Changing the schedule: RescheduleJob</h2>
<p><code>RescheduleJob</code> deletes the old trigger and stores the new one, which must name the same job:</p>
<pre data-lang="csharp"><code>ITrigger replacement = TriggerBuilder.Create()
    .WithIdentity("nightly", "reports")
    .ForJob(new JobKey("build-report", "reports"))
    .WithCronSchedule("0 30 2 * * ?")
    .Build();

DateTimeOffset? firstFire = await scheduler.RescheduleJob(
    new TriggerKey("nightly", "reports"),
    replacement,
    cancellationToken);</code></pre>
<ul>
<li>A different <code>WithIdentity</code> renames the trigger.</li>
<li>The new trigger must carry a job key; the old one is gone before it is stored.</li>
<li>It returns the first fire time, or <strong><code>null</code> if the old trigger was not found</strong>, in which case nothing is
stored. To handle a missing trigger:</li>
</ul>
<pre data-lang="csharp"><code>DateTimeOffset? next = await scheduler.RescheduleJob(key, replacement, cancellationToken);
if (next is null)
{
    // the old trigger was gone; store the new one on its own terms
    await scheduler.ScheduleJob(replacement, cancellationToken: cancellationToken);
}</code></pre>
<p>Everything derived from the old trigger resets: <code>PreviousFireTimeUtc</code> is empty, a <code>SimpleTrigger</code>'s repeat
count starts over, and a pending retry is dropped. The replacement takes the state its groups give it, so a
trigger paused on its own is resumed unless the call <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">keeps the pause</a>. A process start keeps
most of it: see <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">What a start keeps</a>.</p>
<p>A firing already running is not touched: it completes as the old trigger, and in a persistent store its
fired-trigger record stays until then, so a job that requested recovery is still recovered if the node dies.
This matters because <code>AddJob</code> and <code>AddTrigger</code> registrations are re-applied as a reschedule on every process
start, before the scheduler starts and recovery runs. Unscheduling, by contrast, removes its executions'
records, and nothing is recovered.</p>
<p>In a cluster, a node may hold the old trigger acquired for its next fire time. The reschedule cancels that
acquisition (4.8): the node does not fire its copy of the old trigger, and the replacement fires on the next
acquisition of any node. A <code>ScheduleJob</code> or <code>ScheduleTrigger</code> that replaces a stored trigger does the same.
The old trigger never fires after <code>RescheduleJob</code> returns, and is never written back.</p>
<h3 id="keeping-a-pause">Keeping a pause</h3>
<p>From 4.11, <code>RescheduleJobWith</code> takes <code>RescheduleJobOptions</code>. <code>KeepPause</code> keeps the pause of the trigger it
replaces:</p>
<pre data-lang="csharp"><code>// A paused trigger stays paused, with its reason, who asked and when; one that is not paused is
// rescheduled as RescheduleJob reschedules it.
DateTimeOffset? firstFire = await scheduler.RescheduleJobWith(
    new TriggerKey("nightly", "reports"),
    replacement,
    RescheduleJobOptions.KeepingPause,
    cancellationToken);</code></pre>
<p><code>Paused</code>, <code>PauseReason</code> and <code>PauseRequestedBy</code> store the replacement paused with a record of its own, and win
over <code>KeepPause</code>:</p>
<pre data-lang="csharp"><code>// Paused with a record of its own, whatever the trigger it replaces was.
await scheduler.RescheduleJobWith(
    new TriggerKey("nightly", "reports"),
    replacement,
    new RescheduleJobOptions { PauseReason = "new schedule under review", PauseRequestedBy = "alice" },
    cancellationToken);</code></pre>
<table>
<thead>
<tr>
<th>The trigger replaced</th>
<th>With <code>KeepPause</code></th>
<th>With <code>Paused</code> or a text</th>
</tr>
</thead>
<tbody><tr>
<td>Paused, on its own or through its group</td>
<td>Paused, with the record <code>GetTriggerPause</code> answered: reason, who asked and when</td>
<td>Paused, with the call's record</td>
</tr>
<tr>
<td>Not paused: normal, blocked, in error or complete</td>
<td>As <code>RescheduleJob</code> stores it</td>
<td>Paused, with the call's record</td>
</tr>
</tbody></table>
<ul>
<li><strong>The store decides in the replace</strong>, under its lock. A pause or resume made while the call runs is not lost,
and the replacement is never acquirable unpaused.</li>
<li>A replacement whose job is running is paused-blocked. A continuation waits for its parent: <code>KeepPause</code> leaves it
awaiting, and <code>Paused</code> is refused.</li>
<li>A trigger paused only through its group stays paused under its own key either way. Renamed into a group that
is not paused, it is paused on its own.</li>
<li><code>Paused</code> announces <code>TriggerPaused</code> to scheduler listeners. A kept pause is not announced again.</li>
<li>Default options are <code>RescheduleJob</code>.</li>
<li>A scheduler or a store written against an earlier 4.x keeps the pause in three calls: read it, reschedule,
pause again. A due trigger can fire in between, and the pause is dated anew. <code>HttpScheduler</code> does the same
for a host older than 4.11.</li>
</ul>
<h2 id="what-a-start-keeps">What a start keeps</h2>
<p>With <code>OverwriteExistingData</code> on, the default, every start re-applies each <code>AddTrigger</code> and <code>ScheduleJob</code>
registration, and each scheduling file, over the trigger the store holds, unless the trigger is
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">kept</a>. The trigger keeps what it has done:</p>
<table>
<thead>
<tr>
<th>State</th>
<th>Kept</th>
</tr>
</thead>
<tbody><tr>
<td><code>PreviousFireTimeUtc</code></td>
<td>Always (4.6)</td>
</tr>
<tr>
<td><code>TimesTriggered</code> of a simple, daily time interval, calendar interval or recurrence trigger</td>
<td>While the schedule is unchanged (4.7)</td>
</tr>
<tr>
<td>A pending retry: <code>RetryAttempt</code> and its fire time</td>
<td>While the schedule is unchanged (4.7)</td>
</tr>
<tr>
<td>A pause on the trigger itself, with its reason</td>
<td>Always (4.7)</td>
</tr>
<tr>
<td>The whole row, its state and an acquisition of it included</td>
<td>While the registration describes the stored trigger exactly (4.8)</td>
</tr>
</tbody></table>
<ul>
<li>The schedule is what the trigger's schedule builder sets: the interval and repeat count, the cron
expression or recurrence rule, the time zone, and so on. Start and end times are not part of it, and
neither is a zone the registration does not name: that one comes from
<a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone"><code>DefaultTimeZone</code></a> when stored.</li>
<li>A changed schedule, or another kind of trigger, starts fresh: the count starts over and a pending retry is
dropped. Its pause is kept.</li>
<li>A trigger in a paused group stays paused, as any trigger stored into the group does.</li>
<li><code>ScheduleTriggerRelativeToReplacedTrigger</code> still decides the next fire time. A pending retry wins over it.</li>
<li>A trigger that has finished is no longer in the store, so a start schedules it from the beginning.</li>
<li>"Exactly" is every field the registration sets, the fire times and the count included. With
<code>ScheduleTriggerRelativeToReplacedTrigger</code> on, an unchanged registration works out the stored fire times
again, and the start leaves the row as it is: another node's acquisition of the trigger stays valid. With
it off, the start time is the start's own, so the trigger is stored afresh. A trigger in <code>ERROR</code> is always
stored afresh, which is how a redeploy that fixes its job brings it back.</li>
<li>The start reads the stored trigger before it replaces it. When another node fires the trigger in between,
the replace finds it moved and the start reads it again (4.8), so a fire time that ran is never put back.
A trigger that fires between the read and the replace eight times in a row is left as stored, with warning
<code>5038</code>; the start goes on, and the registration applies at the next start.</li>
</ul>
<h2 id="keeping-what-an-operator-changed">Keeping what an operator changed</h2>
<p>From 4.11, <code>SchedulingOptions.ExistingTriggers = ExistingTriggerHandling.Keep</code> leaves a declared trigger the
store holds as it is, and declared jobs are still replaced. A trigger is the code's until its first start and
the operator's after it, so a schedule changed in the dashboard survives a redeploy.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));

    q.AddJob&lt;ImportJob&gt;(job =&gt; job.WithIdentity("import", "imports"));

    // Created at the first start, the operator's from then on.
    q.AddTrigger(trigger =&gt; trigger
        .WithIdentity("import-hourly", "imports")
        .ForJob("import", "imports")
        .WithCronSchedule("0 0 * * * ?"));

    // Stored over at every start, whatever the scheduler says.
    q.AddTrigger(trigger =&gt; trigger
        .WithIdentity("import-audit", "imports")
        .ForJob("import", "imports")
        .WithCronSchedule("0 0 3 * * ?")
        .WithExistingTriggerHandling(ExistingTriggerHandling.Replace));
});

// Declared jobs are still replaced at every start; a declared trigger already stored is kept as it is.
services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.ExistingTriggers = ExistingTriggerHandling.Keep);</code></pre>
<table>
<thead>
<tr>
<th><code>ExistingTriggerHandling</code></th>
<th>A declared trigger the store holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>Default</code></td>
<td>As <code>OverwriteExistingData</code> and <code>IgnoreDuplicates</code> say, as for its job: replaced, passed over or refused</td>
</tr>
<tr>
<td><code>Replace</code></td>
<td>Stored over at every start, keeping <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">what a start keeps</a></td>
</tr>
<tr>
<td><code>Keep</code></td>
<td>Left as it is: schedule, state, pause, data, calendar and the job it fires</td>
</tr>
</tbody></table>
<ul>
<li><strong>Set it on every node.</strong> A node started without <code>Keep</code>, or on a version before 4.11, stores the declarations
over the operators' edits at its start, as every start did before.</li>
<li><strong>Jobs are not affected.</strong> <code>OverwriteExistingData</code> and <code>IgnoreDuplicates</code> still decide for jobs, so <code>Keep</code>
alone replaces each declared job's type, durability, flags and data at every start. A job type that gains
<code>[DisallowConcurrentExecution]</code>, or a job that gains <code>RequireSuccessWithin</code>, reaches the stored job, and its
kept triggers fire it.</li>
<li><strong>One trigger can say otherwise</strong>, in either direction: <code>WithExistingTriggerHandling(…)</code> in <code>AddTrigger</code> or
<code>ScheduleJob</code>, or <code>ExistingTriggerHandling</code> on a <code>Quartz:Schedule</code> trigger. <code>Default</code> takes the scheduler's
answer, and so does a <code>[CronTrigger]</code> or <code>[SimpleTrigger]</code> trigger.</li>
<li><strong>A missing trigger is created</strong>: a trigger added to the code, and one an operator deleted. To remove a
trigger for good, remove its declaration.</li>
<li><strong>A trigger no declaration names is not touched.</strong> Own its group with
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares"><code>PruneUndeclaredInGroups</code></a> to delete it.</li>
<li><strong>A trigger keeps its stored job.</strong> A kept trigger whose declaration names another job is warned of with
<code>5039</code>. A replaced one keeps its stored job too, with <code>5029</code>.</li>
<li><strong>A non-durable job declared without a trigger is refused</strong>, whatever triggers the store holds for it.
Declare a job whose triggers are the operator's durable: deleting its last trigger deletes a non-durable job.</li>
<li><strong>The dashboard</strong> shows no <a href="#/quartz-4.x/packages/dashboard#a-trigger-declared-at-start-up">declared at start-up</a>
warning for a kept trigger.</li>
<li><strong>Scheduling files are not affected.</strong> An XML or JSON file's own processing directives decide for what it
declares.</li>
<li>The in-memory store keeps nothing across starts, so every declared trigger is created at each start.</li>
</ul>
<p>In <code>appsettings.json</code>, <code>Quartz:Scheduling:ExistingTriggers</code> takes <code>Default</code>, <code>Replace</code> or <code>Keep</code>, in any case,
and so does a <code>Quartz:Schedule</code> trigger's <code>ExistingTriggerHandling</code>. The flat key is
<code>quartz.scheduler.existingTriggers</code>. An undefined value is refused at start-up.</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduling": {
      "ExistingTriggers": "Keep"
    },
    "Schedule": {
      "Triggers": [
        {
          "Name": "import-audit",
          "Group": "imports",
          "JobName": "import",
          "JobGroup": "imports",
          "Cron": { "Expression": "0 0 3 * * ?" },
          "ExistingTriggerHandling": "Replace"
        }
      ]
    }
  }
}</code></pre>
<h2 id="removing-what-the-code-no-longer-declares">Removing what the code no longer declares</h2>
<p>A start stores what the declarations name and deletes nothing, so a job or trigger renamed or removed in
code keeps firing from a persistent store. From 4.9, <code>SchedulingOptions.PruneUndeclaredInGroups</code> lists the
groups the declarations own. At the first start, a stored job or trigger there that no declaration names is
deleted:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));

    q.AddJob&lt;ImportJob&gt;(job =&gt; job.WithIdentity("import", "imports"));
    q.AddTrigger(trigger =&gt; trigger
        .WithIdentity("import-hourly", "imports")
        .ForJob("import", "imports")
        .WithCronSchedule("0 0 * * * ?"));
});

// "imports" is the declarations' own: at the first start, a stored job or trigger there that none
// of them names is deleted.
services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.PruneUndeclaredInGroups.Add("imports"));</code></pre>
<p>In <code>appsettings.json</code>, <code>Quartz:Scheduling:PruneUndeclaredInGroups</code> is an array; the flat key
<code>quartz.scheduler.pruneUndeclaredInGroups</code> is comma-separated.</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduling": {
      "PruneUndeclaredInGroups": [ "imports" ]
    }
  }
}</code></pre>
<p>Deleted at the first start, unless a declaration names it:</p>
<ul>
<li>a stored job in an owned group, with all its triggers;</li>
<li>a stored trigger in an owned group, whatever its job's group;</li>
<li>a trigger of a declared job in an owned group, whatever the trigger's group.</li>
</ul>
<p>Kept, whatever group it is in:</p>
<ul>
<li><p>a pending manual firing (<code>TriggerJob</code>);</p>
</li>
<li><p>a pending one-off of <code>ScheduleJob&lt;TJob, TInput&gt;</code>;</p>
</li>
<li><p>the scheduler's own triggers: recovery, fail-over, <code>RunAtStartup</code>, backfills.</p>
</li>
<li><p><strong>Declarations</strong> are the <code>AddJob</code>, <code>AddTrigger</code> and <code>ScheduleJob</code> registrations, <code>AddDeclaredJobs</code>, the
<code>Quartz:Schedule</code> section, and every job and trigger an XML or JSON scheduling file loads at start-up. A
key <code>IgnoreDuplicates</code> passed over and a trigger
<a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#switching-one-trigger-off">switched off</a> with <code>-</code> count,
and a declared trigger declares its job.</p>
</li>
<li><p><strong>A persistent store, the first <code>Start</code> only.</strong> It runs after the plugins have started and before the
scheduler fires anything, so a stale trigger that is due never fires on that node. <code>Start</code> after <code>Standby</code>
prunes nothing, and the in-memory store never does.</p>
</li>
<li><p><strong>Each deletion is a warning</strong>: event <code>4034</code> for a job, whose triggers go with it, and <code>4035</code> for a
trigger. Scheduler listeners hear <code>JobDeleted</code> and <code>JobUnscheduled</code>, as from any delete. The execution
history keeps its rows.</p>
</li>
<li><p><strong>A failure is logged and the start goes on</strong>: event <code>4036</code>, an error. A scheduling file that is listed
and not found, does not load, or is not read because its plugin failed to start is one: what it declares
is not known, so nothing is pruned at that start. To remove what a file declares, take the file out of
<code>Files</code>.</p>
</li>
<li><p><strong>A running firing is not waited for.</strong> It completes against the deleted trigger, as after any
<code>DeleteJob</code>.</p>
</li>
<li><p><strong>Refused at start-up</strong>: a blank name, <code>*</code>, <code>RECOVERING_JOBS</code>, <code>FAILED_OVER_JOBS</code>, <code>QRTZ_SCHEDULED</code>,
<code>QRTZ_STARTUP</code> and any group starting <code>backfill:</code>.</p>
</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  One version at a time
Pruning belongs to a deploy that runs one version. During a rolling deploy, a node starting with older
declarations stores again what they name, and the next start of a newer node removes it. Each removal is
logged. Nodes that declare different content by design, such as two roles, must own different groups, or
each prunes the other's at every start.</p>
</blockquote>
<p>An operator's job in an owned group is deleted at the next start. Before turning the option on, list what
the owned groups hold and compare it with the code:</p>
<pre data-lang="csharp"><code>// What "imports" holds now. A key here that no declaration names is deleted at the first start
// with the option on, and so is a trigger in another group that fires a declared job of "imports".
List&lt;JobKey&gt; jobs = await scheduler.GetJobKeys(GroupMatcher&lt;JobKey&gt;.GroupEquals("imports"), cancellationToken);
List&lt;TriggerKey&gt; triggers = await scheduler.GetTriggerKeys(GroupMatcher&lt;TriggerKey&gt;.GroupEquals("imports"), cancellationToken);</code></pre>
<h2 id="changing-metadata-in-place-updatetriggerdetails">Changing metadata in place: UpdateTriggerDetails</h2>
<p><code>UpdateTriggerDetails</code> patches a stored trigger; fire times and state are kept (paused stays paused, due in
ten minutes stays due in ten minutes):</p>
<pre data-lang="csharp"><code>bool applied = await scheduler.UpdateTriggerDetails(
    new TriggerKey("nightly", "reports"),
    new TriggerDetailsUpdate()
        .WithPriority(10)
        .WithDescription("moved up ahead of the invoice run"),
    cancellationToken);</code></pre>
<p><code>TriggerDetailsUpdate</code> is a <strong>patch</strong>: only properties you set change. <code>WithCalendarName(null)</code> removes the
calendar; not calling <code>WithCalendarName</code> keeps it.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>WithDescription(string?)</code></td>
<td>the description</td>
</tr>
<tr>
<td><code>WithPriority(int)</code></td>
<td>acquisition priority</td>
</tr>
<tr>
<td><code>WithJobDataMap(JobDataMap)</code></td>
<td>the trigger's job data map, wholesale</td>
</tr>
<tr>
<td><code>WithCalendarName(string?)</code></td>
<td>the associated calendar; <code>null</code> or blank disassociates</td>
</tr>
<tr>
<td><code>WithMisfireInstruction(…)</code></td>
<td>the misfire policy — five family-typed overloads</td>
</tr>
<tr>
<td><code>WithMisfireInstructionCode(int)</code></td>
<td>the same, as a raw code</td>
</tr>
<tr>
<td><code>WithExecutionGroup(string?)</code></td>
<td>the execution group; <code>null</code> removes it from every group</td>
</tr>
<tr>
<td><code>WithPreferredNode(PreferredNode)</code></td>
<td>the cluster node pin</td>
</tr>
</tbody></table>
<ul>
<li>Returns <code>true</code> if the trigger was found and updated, <code>false</code> if the key names nothing.</li>
<li>A new misfire instruction applies the next time the trigger is late.</li>
<li>A new execution group applies from the next acquisition cycle; a running job keeps counting against the
group it was acquired under.</li>
</ul>
<h3 id="misfire-instructions-are-validated-against-the-trigger-s-family">Misfire instructions are validated against the trigger's family</h3>
<p>The same code means different policies per family (<code>1</code> is <code>FireNow</code> on a simple trigger, <code>FireOnceNow</code> on a
cron trigger). The typed overloads carry the family, and the store rejects a mismatch:</p>
<pre data-lang="csharp"><code>// fine — the key resolves to a cron trigger
await scheduler.UpdateTriggerDetails(cronKey, new TriggerDetailsUpdate()
    .WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing));

// rejected — the key resolves to a cron trigger, not a simple one
await scheduler.UpdateTriggerDetails(cronKey, new TriggerDetailsUpdate()
    .WithMisfireInstruction(SimpleTriggerMisfireInstruction.FireNow));</code></pre>
<p><code>WithMisfireInstructionCode(int)</code>, for a bare number from the wire, configuration or
<code>ITrigger.MisfireInstructionCode</code>, skips the check. Prefer the typed overloads.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
All five schedule builders spell this <code>WithMisfireInstruction</code>. <code>WithMisfireHandlingInstruction…</code> and the
<code>MisfireInstruction.*</code> constant class are gone. The typed enums (<code>SimpleTriggerMisfireInstruction</code>,
<code>CronTriggerMisfireInstruction</code>, and the three others) are the public vocabulary.</p>
</blockquote>
<h2 id="choosing-between-them">Choosing between them</h2>
<ul>
<li>The <strong>schedule</strong> changed (cron expression, interval, end date): <code>RescheduleJob</code>. A schedule cannot be
edited in place; it is the trigger.</li>
<li>Anything in the table above: <code>UpdateTriggerDetails</code>, one statement, no fire-time change, no rebuilt
trigger.</li>
</ul>
<p>Reading, rebuilding <code>GetJobBuilder</code>-style and storing back is a <code>RescheduleJob</code> and resets the same state.</p>
<h2 id="retrying-inside-the-job">Retrying inside the job</h2>
<p>A job can ask to run again immediately after a transient failure:</p>
<pre data-lang="csharp"><code>public sealed class ImportJob(IImportService importer) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await importer.Run(cancellationToken);
        }
        catch (TransientImportException ex) when (context.RefireCount &lt; 3)
        {
            throw new JobExecutionException(ex) { RefireImmediately = true };
        }
    }
}</code></pre>
<p><code>RefireImmediately</code> re-runs the same firing at once, on the same thread-pool slot. Guard on
<code>context.RefireCount</code>, or a job that always fails becomes a hot loop.</p>
<p>For failures not worth retrying:</p>
<ul>
<li><code>UnscheduleFiringTrigger = true</code> removes the trigger that fired</li>
<li><code>UnscheduleAllTriggers = true</code> removes every trigger of the job</li>
</ul>
<pre data-lang="csharp"><code>throw new JobExecutionException($"account {id} no longer exists")
{
    UnscheduleAllTriggers = true,
};</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
<code>JobExecutionException</code> has four constructors — <code>()</code>, <code>(Exception)</code>, <code>(string)</code> and
<code>(string, Exception)</code> — and the three flags are <strong>init-only properties</strong> rather than constructor
parameters. The 3.x <code>new JobExecutionException(msg, cause, refireImmediately)</code> shapes are gone;
write <code>new JobExecutionException(ex) { RefireImmediately = true }</code>.</p>
</blockquote>
<h3 id="backoff-without-holding-a-thread">Backoff without holding a thread</h3>
<p>An in-job retry loop (<code>Task.Delay</code>, Polly, a sleeping <code>while</code>) holds a pool slot through the backoff: three
jobs backing off for a minute on a pool of ten take a third of the scheduler. If the retry can wait, schedule
a one-off trigger and return:</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    try
    {
        await importer.Run(cancellationToken);
    }
    catch (TransientImportException) when (context.RefireCount == 0)
    {
        ITrigger retry = TriggerBuilder.Create()
            .WithIdentity($"{context.Trigger.Key.Name}-retry-{context.FireInstanceId}", "retries")
            .ForJob(context.JobDetail.Key)
            .StartAt(DateTimeOffset.UtcNow.AddMinutes(5))
            .Build();

        await context.Scheduler.ScheduleJob(retry, cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li>Name each retry trigger uniquely (the fire instance id is a good suffix). A fixed name makes the second
retry throw <code>ObjectAlreadyExistsException</code> inside the job.</li>
<li>The store removes a fired one-off trigger with no next fire time, and a non-durable job with it, so
retries do not pile up.</li>
</ul>
<h2 id="recovering-triggers-that-failed">Recovering triggers that failed</h2>
<p>A trigger whose job failed in a way the scheduler could not handle goes to <code>TriggerState.Error</code> and stops.
Query for them, looping over pages:</p>
<pre data-lang="csharp"><code>TriggerQuery broken = new() { State = TriggerState.Error, Take = 250 };

while (true)
{
    PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(broken, cancellationToken);
    if (page.Items.Count == 0)
    {
        break;
    }

    List&lt;TriggerKey&gt; keys = page.Items.Select(h =&gt; h.Key).ToList();
    List&lt;TriggerKey&gt; reset = await scheduler.ResetTriggersFromErrorState(keys, cancellationToken);
    logger.LogInformation("Reset {Count} triggers", reset.Count);

    if (!page.HasMore)
    {
        break;
    }
}</code></pre>
<ul>
<li><code>ResetTriggerFromErrorState(key)</code> returns <code>true</code> only if the trigger exists <em>and</em> was in error; <code>false</code>
otherwise, the same missing-key rule as <code>PauseTrigger</code>, <code>ResumeTrigger</code> and <code>UnscheduleJob</code>.</li>
<li><code>ResetTriggersFromErrorState(keys)</code> resets the set in one pass (one lock and transaction on the ADO store)
and returns the keys it reset, in the given order; others are simply absent.</li>
<li>A reset raises no scheduler-listener event and signals nothing; the next acquisition cycle picks it up.</li>
<li>The trigger returns to <code>Normal</code>, or <code>Paused</code> if its group is paused.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
Reset is not a fix. Fix the cause first (most often a job type that no longer resolves), or the trigger
returns to error on its next fire.</p>
</blockquote>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/job-template">Job Template</a> — the job skeleton these snippets fit into</li>
<li><a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">Querying Jobs and Triggers</a> — paging, filters and the counting idiom</li>
<li><a href="#/quartz-4.x/tutorial/more-about-triggers">More About Triggers</a> — misfire instructions in full</li>
</ul>
`
})
