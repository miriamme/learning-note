// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/opentelemetry-integration", {
  ko: `<p><code>Quartz</code>는 <code>System.Diagnostics</code>를 통해 추적 데이터와 메트릭을 제공합니다. <code>ActivitySource</code>와 <code>Meter</code>의 이름은 모두 <code>Quartz</code>입니다. 별도의 <code>Quartz</code> 계측 패키지 없이 수집기만 설치하면 됩니다. 다음 공개 상수로 구독하세요.</p>
<pre data-lang="csharp"><code>builder.Services.AddOpenTelemetry()
    .WithTracing(tracing =&gt; tracing
        .AddSource(QuartzInstrumentation.ActivitySourceName)
        .AddOtlpExporter())
    .WithMetrics(metrics =&gt; metrics
        .AddMeter(QuartzInstrumentation.MeterName)
        .AddOtlpExporter());</code></pre>
<p><code>QuartzInstrumentation</code>은 <code>Quartz.Diagnostics</code> 네임스페이스에 있습니다. 두 가지 상수는 <code>"Quartz"</code>이므로 기존 <code>AddSource("Quartz")</code>가 작동하도록 합니다.</p>
<blockquote class="warn">
<p>3.x 4.0에서 업그레이드하는 모든 기기와 속성을 이름, 3.x의 4개의 기기를 제거하고, 오해, 취득, 클러스터 체크인 및 복구를 위해 다섯을 추가하고, 왕복을 저장합니다. 오래된 이름의 휴식에 대 한 대시보드 및 경고; 전체 오래된 → 새로운 테이블을 참조. <a href="#/quartz-4.x/migration-guide#old-and-new-telemetry-names">↗ 오래된 새로운 원격 측정 이름 설명</a></p>
</blockquote>
<h2 id="traces">Traces</h2>
<table>
<thead>
<tr>
<th>스팬</th>
<th>Kind</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Job.Execute</code></td>
<td><code>Internal</code></td>
<td>작업 실행; 전체 실행를 커버하고 그 결과를 운반</td>
</tr>
<tr>
<td><code>Quartz.Job.Veto</code></td>
<td><code>Internal</code></td>
<td>트리거 리스너는 실행을 낳았다; 작업은 실행되지 않았다</td>
</tr>
<tr>
<td><code>Quartz.JobStore.&lt;operation&gt;</code></td>
<td><code>Client</code></td>
<td>1개 저장소 운영; 이름은 <code>Quartz.Diagnostics.OperationName.JobStore</code>의 일원입니다</td>
</tr>
</tbody></table>
<p>30점 이상의 저장소 운영은 일정에 뭔가나 손 일을 변경하는 사람들입니다.</p>
<p><code>AcquireNextTriggers</code>, <code>TriggersFired</code>, <code>TriggeredJobComplete</code>, <code>ReleaseAcquiredTrigger</code>, <code>ScheduleJob</code>,
<code>ScheduleJobs</code>, <code>AddJob</code>, <code>AddTrigger</code>, <code>StoreTrigger</code>, <code>AddCalendar</code>, <code>DeleteJob</code>, <code>DeleteJobs</code>,
<code>DeleteTrigger</code>, <code>DeleteTriggers</code>, <code>DeleteCalendar</code>, <code>ReplaceTrigger</code>, <code>UpdateTriggerDetails</code>, <code>PauseTrigger</code>,
<code>PauseTriggers</code>, <code>PauseTriggerGroups</code>, <code>PauseJob</code>, <code>PauseJobs</code>, <code>PauseJobGroups</code>, <code>ResumeTrigger</code>,
<code>ResumeTriggers</code>, <code>ResumeTriggerGroups</code>, <code>ResumeJob</code>, <code>ResumeJobs</code>, <code>ResumeJobGroups</code>,
<code>PauseAll</code>, <code>ResumeAll</code>, <code>ResetTriggerFromErrorState</code>, <code>ResetTriggersFromErrorState</code>, <code>RequestInterrupt</code>,
<code>Clear</code>.</p>
<ul>
<li>그룹 매커가 서로 다른 스팬을 넣는 열쇠와 패싱. 첫 번째는 주어진 트리거를 이동합니다; 두 번째는 그룹이 일시적으로 태아를 잡고 나중에 트리거를 잡습니다.</li>
<li>읽기 (<code>GetJob</code>, <code>Exists</code>, <code>Query*</code> 회원)은 스팬이 아니라, 대쉬보드 목록 트리거는 페이지 당 스팬을 생산하지 않습니다.</li>
</ul>
<h3 id="how-the-spans-are-shaped-into-traces">스팬이 추적으로 형성되는 방법</h3>
<ul>
<li><strong>의 은 자신의 흔적입니다.</strong> <code>Quartz.Job.Execute</code>과 <code>Quartz.Job.Veto</code>는 항상 뿌리를 추적하고 부모로 주위 <code>Activity</code>를 결코 가지고 있지 않습니다. 어떤 작업 추적 (<code>HttpClient</code> 호출, EF Core 쿼리, 당신의 자신의 스팬)은 발포의 어린이입니다.</li>
<li>저장 스팬은 콜러에 속합니다. HTTP 요청에 <code>scheduler.ScheduleJob(…)</code>은 해당 요청의 추적에 <code>Quartz.JobStore.ScheduleJob</code>를 넣어.</li>
<li>스케줄러 루프의 저장 통화는 루트입니다. <code>AcquireNextTriggers</code>, <code>TriggersFired</code> 및 <code>TriggeredJobComplete</code>는 요청이 없고 반복은 프로세스의 수명을 위해 실행됩니다.</li>
</ul>
<p>4.8에서 주변 <code>Activity</code>로 만든 통화에 대한 저장소 스팬을 방출하려면</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt; options.TraceRootStoreOperations = false));</code></pre>
<ul>
<li>왜: 루프는 <code>IdleWaitTime</code> 당 적어도 한 번 트리거를 저장하는 것을 요구하고, 때문에 또는 아닙니다, 그래서 idle 스케줄r는 아직도 각 둥근 추적을 수출합니다.</li>
<li><strong>그들의 아이들이 그들을 돕고 있습니다.</strong> 호출은 현재 부모 기반 샘플러, <code>OpenTelemetry</code>의 기본, <code>SqlClient</code> 또는 Npgsql 스팬 아래에서 샘플링되지 않는 활동으로 만들어졌습니다. 아무것도 현재 그들은 각각 뿌리, 쿼리 당 하나의 흔적이 될 것입니다. <code>AlwaysOnSampler</code>과 같은 부모 기반이 아닌 샘플러는 여전히 수출되지 않은 부모의 밑에 그들, 수출합니다.</li>
<li><strong>4.9에서 ADO.NET 저장소의 자체 루프가 너무 따라 달라집니다.</strong> 그 불 체크와 클러스터에, 그것의 체크 인 및 그 실행의 읽음은 각 한 쿼리 데이터베이스를 외부 어떤 저장소 전화. 첫 번째 두의 각 패스, 각 읽기, 동일한 unsampled 활동 아래 실행, 그래서 그들의 드라이버 스팬 너무 떨어졌다, 오히려 각 체크 인 자신의 흔적.</li>
<li><strong>규칙은 주변 활동, 루프가 아닙니다.</strong> 요청 안에 있는 저장소 통화는 그 요청의 추적에 있는 그것의 경간을 지킵니다. 예를 들어 시작시 어떤 활동도 밖으로 전화하면 루프가 끊어지게 됩니다. <code>Start()</code>에서 첫 번째 체크 인 실행되므로 요청 시 해당 요청의 추적에 머물러 있습니다.</li>
<li>미터는 변경되지 않습니다. <code>quartz.jobstore.operation.duration</code>, <code>quartz.cluster.checkin.duration</code> 및 취득 장비는 어느 정도 기록됩니다.</li>
</ul>
<blockquote class="warn">
<p>4.2.0 전에 고정 된 경고, 각 스팬의 루프가 열린 다음의 부모가되고, 각 실행가 파견에서 현재가 떨어졌다. 스케줄러는 프로세스의 수명을 위해 자랐던 한 가지 추적을 제작했습니다. 조용한 시술 팟의 하루는 수천 개의 스팬과 작업의 <code>HttpClient</code> 및 EF Core 스팬이 저장소했습니다. (<a href="https://github.com/quartznet/quartznet/issues/3797">#3797</a>). 업그레이드 수정; 구성 변경이 필요하지 않습니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 모든 저장소, 데이터베이스 하나 저장소 추적은 <code>IJobStore</code>에 대한 장식자, 어떤 저장소에 적용: in-memory, 커뮤니티 패키지, 또는 당신의 자신의. 4.0.0만 ADO.NET 저장소이 방출된 저장소 경간.</p>
</blockquote>
<p>스팬 이름은 <code>Quartz.Diagnostics.OperationName</code>에 상수입니다. 속성은 네임스페이스 <code>quartz.*</code>이며 <code>Quartz.Diagnostics.ActivityTags</code>에 상수도입니다.</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>On</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code></td>
<td>모든 스팬</td>
</tr>
<tr>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code>, <code>quartz.job.type</code></td>
<td>작업의 스팬</td>
</tr>
<tr>
<td><code>quartz.trigger.name</code>, <code>quartz.trigger.group</code></td>
<td>작업의 스팬을 설명합니다. 1 트리거에 대한 스팬을 저장합니다.</td>
</tr>
<tr>
<td><code>quartz.execution.group</code></td>
<td>작업 스팬, 트리거가 실행 그룹을 이름을 지정할 때</td>
</tr>
<tr>
<td><code>quartz.fire.instance.id</code></td>
<td>작업의 스팬</td>
</tr>
<tr>
<td><code>quartz.job.result</code></td>
<td><code>Quartz.Job.Execute</code> : <code>succeeded</code>, <code>failed</code>, <code>cancelled</code> 또는 <code>skipped</code>, 4.4에서</td>
</tr>
<tr>
<td><code>quartz.trigger.scheduled_fire_time</code></td>
<td><code>Quartz.Job.Execute</code>, 4.8: <code>ScheduledFireTimeUtc</code> in ISO 8601 왕복형, UTC. 실행가 없는 경우</td>
</tr>
<tr>
<td><code>quartz.firing.origin</code></td>
<td><code>Quartz.Job.Execute</code>, 4.8에서: <code>schedule</code>, <code>manual</code> 또는 <code>backfill</code>, <a href="#/quartz-4.x/how-tos/backfill#which-occurrence-a-firing-serves">GetOccurrence()</a>에서</td>
</tr>
<tr>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code></td>
<td>1 일 정도의 가게</td>
</tr>
<tr>
<td><code>quartz.jobstore.batch.size</code></td>
<td><code>Quartz.JobStore.AcquireNextTriggers</code> : 요청된 트리거</td>
</tr>
<tr>
<td><code>quartz.jobstore.trigger.count</code></td>
<td><code>Quartz.JobStore.AcquireNextTriggers</code> (반환)과 <code>.TriggersFired</code> (불)</td>
</tr>
<tr>
<td><code>quartz.jobstore.trigger.fired_on_acquire</code></td>
<td><code>Quartz.JobStore.AcquireNextTriggers</code>: 그 반환의, 얼마나 많은 저장소이 그들을 인수로 불. 그들은 <code>.TriggersFired</code> 스팬을 얻을</td>
</tr>
<tr>
<td><code>quartz.jobstore.lock</code>, <code>quartz.jobstore.lock.reason</code></td>
<td>4.6에서 ADO.NET 저장소에 <code>Quartz.JobStore.AcquireNextTriggers</code> : 잠금에서 둥근 랜 아래, <code>TRIGGER_ACCESS</code> 또는 <code>none</code>, 왜 그것을 가지고. 잠금을 해제 <a href="#/quartz-4.x/operations#lock-free-firing-rounds">↗ Lock-free 실행 라운드</a></td>
</tr>
<tr>
<td><code>error.type</code></td>
<td>실패로 끝나는 어떤 경간; 4.4에서 점간</td>
</tr>
</tbody></table>
<p><code>quartz.fire.instance.id</code>은 하나의 파이링을 식별합니다. id <code>IScheduler.InterruptFireInstance</code>가 걸립니다. <code>quartz.job.result</code>는 기간의 히드로그램과 실행 기록의 값입니다. 번호를 읽으십시오. <a href="#/quartz-4.x/packages/opentelemetry-integration#reading-the-numbers">↗ 숫자를 읽는 설명</a></p>
<h3 id="failed-spans">실패 스팬</h3>
<p>실행이 실패 할 때 <code>Error</code>의 스팬은 종료, 던지고보고, 저장 작업이 종료 될 때 :</p>
<table>
<thead>
<tr>
<th></th>
<th>상태</th>
<th>설명</th>
<th><code>error.type</code></th>
<th><code>exception</code> 이벤트</th>
</tr>
</thead>
<tbody><tr>
<td>작업 또는 미들웨어</td>
<td><code>Error</code></td>
<td>예외의 메시지</td>
<td>예외 유형</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">기본적으로</a></td>
</tr>
<tr>
<td><code>JobRunReport</code>은 <code>Failed</code>, 4.10에서</td>
<td><code>Error</code></td>
<td>보고서 요약</td>
<td><code>Quartz.JobReportedFailureException</code></td>
<td>결코 설명하지 않았다 : 아무것도 던졌다.</td>
</tr>
<tr>
<td>실행이 취소되었습니다.</td>
<td><code>Unset</code></td>
<td>—</td>
<td>부패</td>
<td>결코</td>
</tr>
<tr>
<td>저장소 작업 threw</td>
<td><code>Error</code></td>
<td>예외의 메시지</td>
<td>예외 유형</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">기본적으로</a></td>
</tr>
</tbody></table>
<p><code>quartz.job.result</code>은 <code>failed</code> 실행의 두 종류에 대한 <code>failed</code>입니다.</p>
<h3 id="exceptions-as-span-events">스팬 이벤트로 예외</h3>
<p><code>OpenTelemetry</code>는 스팬 이벤트, 예외 이벤트 포함, 로그로 예외. Quartz는 기본적으로 기록합니다. 중지하려면: <a href="https://opentelemetry.io/blog/2026/deprecating-span-events/">↗ deprecated span events</a></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt; options.RecordExceptionSpanEvents = false));</code></pre>
<table>
<thead>
<tr>
<th><code>RecordExceptionSpanEvents</code></th>
<th><code>OTEL_SEMCONV_EXCEPTION_SIGNAL_OPT_IN</code></th>
<th><code>exception</code> 이벤트</th>
</tr>
</thead>
<tbody><tr>
<td><code>null</code> (기본값)</td>
<td>unset, <code>logs/dup</code> 또는 다른 값</td>
<td>기록 된 설명.</td>
</tr>
<tr>
<td><code>null</code> (기본값)</td>
<td><code>logs</code></td>
<td>기록되지 않습니다.</td>
</tr>
<tr>
<td><code>true</code></td>
<td>아무것도</td>
<td>기록 된 설명.</td>
</tr>
<tr>
<td><code>false</code></td>
<td>아무것도</td>
<td>기록되지 않습니다.</td>
</tr>
</tbody></table>
<ul>
<li>스팬은 상태, 설명 및 <code>error.type</code>을 어느 방식으로 유지한다.</li>
<li>옵션은 변수를 초과합니다. 변수는 스케줄러가 내장될 때 읽습니다. 값은 case-insensitive입니다. 변수는 <code>OpenTelemetry</code>의 <a href="https://opentelemetry.io/docs/specs/semconv/exceptions/exceptions-spans/">semantic-convention opt-in</a>입니다.</li>
<li><code>ILogger</code>을 통해 작업 예외가 기록됩니다. 그 경간은 현재이므로 <code>OpenTelemetry</code> 로그 내보내기는 것은 추적에 달려 있습니다. 저장소 작업 예외는 콜러에 달려 있습니다.</li>
</ul>
<h3 id="linking-a-firing-to-what-scheduled-it">예정된 일에 대한 회계를 연결</h3>
<p>스케줄링 콜은 <code>Activity</code> 내부에서 실행될 때, 스케줄러는 W3C 트래커에 대한 트래커를 저장하고, 예약된 키 <code>SchedulerConstants.TraceParent</code> 및 <code>SchedulerConstants.TraceState</code> 아래에서 저장합니다. 실행 <code>Quartz.Job.Execute</code> 스팬, <code>Quartz.Job.Veto</code> 스팬, <code>ActivityLink</code>를 다시 수행.</p>
<ul>
<li>실행는 나중에 다른 노드에 달릴 수 있습니다. 그것은 연결되지 않습니다, 그래서 흔적은 대기를 통해 열려. <code>OpenTelemetry</code>의 비동기 생산자와 소비자의 모양입니다.</li>
<li>아무것도 구성이 필요. HTTP API 요청은 ASP.NET Core의 서버 스팬 내부에서 실행되기 때문에 자동으로 가져옵니다.</li>
<li>비용: 각 트리거의 데이터 맵에 두 개의 문자열 항목, <code>MergedJobDataMap</code>에서 볼, 대쉬보드와 <code>GET /triggers</code>.</li>
</ul>
<p>그것을 끄는 것과:</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt; options.PropagateTraceContext = false);</code></pre>
<blockquote>
<p><strong>TIP</strong> 트리거의지도, 작업의 <code>[PersistJobDataAfterExecution]</code> 쓰기는 작업의지도 만, 그래서 주장 작업은 <code>traceparent</code>을 다음 실행로 수행 할 수 없습니다.</p>
</blockquote>
<h2 id="metrics">미터법</h2>
<p>Quartz 미터의 모든 악기. 모든 측정은 <code>quartz.scheduler.name</code> 및 <code>quartz.scheduler.id</code>를 운반합니다. 이름은 스케줄러를 식별하고 클러스터의 노드를 id합니다.</p>
<p>각 계기 이름은 <code>QuartzInstrumentation.Instruments</code>에 <code>const string</code>입니다; 예를 들어 <code>QuartzInstrumentation.Instruments.JobExecutionDuration</code>는 <code>quartz.job.execution.duration</code>입니다. 테스트는 미터 방출과 같은 일정을 잡고 모든 악기의 이름, 종류, 단위 및 설명 스냅.</p>
<table>
<thead>
<tr>
<th>(주)씨티</th>
<th>타입</th>
<th>Unit</th>
<th>추가 속성</th>
<th>연구분야</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.job.execution.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.trigger.name</code>, <code>quartz.job.group</code>, <code>quartz.job.name</code>, <code>quartz.execution.group</code>¹, <code>quartz.job.result</code>³, <code>error.type</code>²</td>
<td>작업 지속을 설명합니다. <strong>count</strong> = 실행.</td>
</tr>
<tr>
<td><code>quartz.job.execution.start_delay</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td>동일한 식별 속성과 <code>quartz.execution.group</code>¹, <code>quartz.firing.origin</code>⁶</td>
<td>그 시도가 발생했을 때 어떻게 시작된 작업이 4.8에서; 결코 부정적인</td>
</tr>
<tr>
<td><code>quartz.job.execution.active</code></td>
<td><code>UpDownCounter&lt;long&gt;</code></td>
<td><code>{job}</code></td>
<td>동일한 식별 속성과 <code>quartz.execution.group</code>¹</td>
<td>현재 실행중인 작업</td>
</tr>
<tr>
<td><code>quartz.trigger.misfire</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.execution.group</code>¹</td>
<td>시간에 Firings</td>
</tr>
<tr>
<td><code>quartz.trigger.retry</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.execution.group</code>¹</td>
<td>작업이 실패한 후 예약 된 재량</td>
</tr>
<tr>
<td><code>quartz.trigger.retries_exhausted</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.execution.group</code>¹</td>
<td>실패한 발생은 재난 정책이 ran out</td>
</tr>
<tr>
<td><code>quartz.trigger.acquisition.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.jobstore.lock</code>⁴, <code>quartz.jobstore.lock.reason</code>⁵</td>
<td>루프의 다음 배치에 대한 저장소에 대기, 이미 포함 된 트리거의 불</td>
</tr>
<tr>
<td><code>quartz.trigger.acquired</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.jobstore.lock</code>⁴, <code>quartz.jobstore.lock.reason</code>⁵</td>
<td>그 라운드, 실행을 얻거나 멸망하는 트리거</td>
</tr>
<tr>
<td><code>quartz.trigger.due</code></td>
<td><code>ObservableGauge&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.execution.group</code>¹</td>
<td>대기 트리거 그의 실행 시간이 통과, 에서 4.9. 확인 된 backlog <a href="#/quartz-4.x/packages/opentelemetry-integration#the-due-backlog">↗ 백로그라운드</a></td>
</tr>
<tr>
<td><code>quartz.trigger.due.age</code></td>
<td><code>ObservableGauge&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.execution.group</code>¹</td>
<td>그 불 시대의 귀가부터 4.9</td>
</tr>
<tr>
<td><code>quartz.cluster.checkin.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>error.type</code>²</td>
<td>클러스터 검사에서 지속 시간이</td>
</tr>
<tr>
<td><code>quartz.cluster.recovery.trigger</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.cluster.recovered.instance.id</code></td>
<td>Fired-trigger rows는 실패한 노드에서 회복됩니다.</td>
</tr>
<tr>
<td><code>quartz.jobstore.operation.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.jobstore.operation</code>, <code>error.type</code>²</td>
<td>모든 저장소 왕복, 작업에 의해</td>
</tr>
<tr>
<td><code>quartz.jobstore.lock.wait.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.jobstore.lock</code>, <code>error.type</code>²</td>
<td>작업 저장소 잠금을 가져 오는 원 시도</td>
</tr>
</tbody></table>
<p>1 단 트리거가 실행 그룹을 명명할 때. 그룹에 트리거는 그런 속성이 없습니다 (비어있는 것 아닙니다), 그래서 두는 분리 된 시리즈입니다. 2 작업 <code>failed</code> 때만. 값은 예외 유형의 완전 자격이 된 이름입니다. 3 항상. <code>succeeded</code>, <code>failed</code>, <code>cancelled</code> 또는 <code>skipped</code>: 실행 기록으로 실행되는 <a href="#/quartz-4.x/how-tos/job-outcomes">JobRunResult</a>, 낮 케이스, 실행 기록 기록. 일정한: <code>ActivityTags.JobResult</code>. 4 ADO.NET 저장소에서, 4.6에서: <code>TRIGGER_ACCESS</code> 또는 <code>none</code>는, 둥근 ran를 아래에 잠급니다. in-memory 저장소에는 이러한 속성이 없습니다. 그래서 시리즈가 모양을 유지. 5 잠금을 걸었다 라운드에만. 왜. 값은 Lock-free 발포 라운드에서 테이블입니다. 일정: <code>ActivityTags.JobStoreLockReason</code>. 6 항상. <code>schedule</code>, <code>manual</code> 또는 <code>backfill</code> : <a href="#/quartz-4.x/how-tos/backfill#which-occurrence-a-firing-serves">GetOccurrence()</a> 답변으로 실행란이 왜. 일정한: <code>ActivityTags.FiringOrigin</code>. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">↗ Lock-free 실행 라운드</a></p>
<ul>
<li><code>quartz.trigger.retry</code>은 예정된 retries, 설정하지 않는 시도를 계산합니다. 사용하지 않는 정책은 아무것도 추가합니다.</li>
<li><code>quartz.trigger.retries_exhausted</code>은 일단 발생 당 한 번 계산, 시도 당 절대. 그것은 <code>quartz.trigger.retry</code>와 같은 속성이, 그래서 두 배 분할.</li>
<li><code>quartz.cluster.checkin.duration</code>은 각 시도를 기록합니다. 검색된 체크 인은 두 가지 측정입니다.</li>
<li><code>quartz.jobstore.lock.wait.duration</code>은 재입력 취득을 기록하지 않습니다.</li>
<li><code>quartz.jobstore.operation</code>은 위의 30rty-five <code>Quartz.JobStore.*</code> 이름 중 하나입니다. 그래서 하나의 문자열은 추적 및 미터의 느린 작동을 찾습니다. histogram count는 각 작업의 수입니다. <code>error.type</code>- 태그 부분은 실패입니다.</li>
<li><code>quartz.jobstore.lock</code>은 <code>LOCK_NAME</code> 값입니다: <code>TRIGGER_ACCESS</code> (스케일링 작업에 의해 수행) 또는 <code>STATE_ACCESS</code> ( 클러스터 체크인에 의해 유지). 두 개의 인수 악기에 <code>none</code>, 를 위해 실행 라운드를 갖지 않은 잠금을했다.</li>
</ul>
<p>자물쇠 낭비 histogram은 한 계기가 쌓아올리는 동안 보고합니다. 다른 세션이 돌아와 아무것도 던져, 그래서 작업 또는 실패가 기록되지 않습니다. 일치하는 경고는 사건 3716에 로그인 이벤트입니다; 케이스는 <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">Gone이 연결에 의해 잠금을 해제합니다.</a> <a href="#/quartz-4.x/log-events">↗ 로그 이벤트</a></p>
<p>두 개의 클러스터 악기, 잠금-무늬 histogram 및 두 개의 무성한 게이지는 ADO.NET 저장소에서 온다. 다른 9 개의 작품은 어떤 저장소.</p>
<h3 id="reading-the-numbers">숫자를 읽는 설명</h3>
<ul>
<li><p>실행 카운터와 오류 카운터가 없습니다. 실행은 <code>quartz.job.execution.duration</code>의 수입니다. 각 결과에 대한 <code>quartz.job.result</code>에 의해 그룹.</p>
</li>
<li><p><code>error.type</code> 이름은 실패한 실행을 종료, 그래서 모든 실패에 아무것도 다른:</p>
<table>
<thead>
<tr>
<th><code>quartz.job.result</code></th>
<th><code>error.type</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>succeeded</code>, <code>skipped</code>, <code>cancelled</code></td>
<td>부패</td>
</tr>
<tr>
<td><code>failed</code>, 작업 threw</td>
<td>예외 유형</td>
</tr>
<tr>
<td><code>failed</code>, <code>JobRunReport.Failed</code>에서</td>
<td>4.10에서 <code>Quartz.JobReportedFailureException</code></td>
</tr>
</tbody></table>
</li>
<li><p><code>error.type</code>은 <code>OpenTelemetry</code> 컨벤션입니다. <code>quartz.job.result</code>는 <code>quartz.job.execution.active</code>에 있습니다. 위아래 카운터의 증가 및 감소는 동일한 속성을 필요로하며, 결과는 시작으로 알려지지 않습니다.</p>
</li>
<li><p><code>quartz.job.execution.start_delay</code>은 스케줄러가 작업의 미들웨어를 호출하기 전에 종료하거나 아무도 없을 때 작업합니다. 트리거와 일 리스너 및 작업의 구조는 그것에 있습니다; 미들웨어는 아닙니다. 그것은 유휴 대기 및 인수 라운드, 전체 스레드 풀 또는 실행 그룹, 잠금을 클러스터링 저장소에 대기, 그리고 느린 작업 건설. 발포 당 1개의 표본:</p>
<table>
<thead>
<tr>
<th>Firing</th>
<th>에서 측정</th>
</tr>
</thead>
<tbody><tr>
<td>자주 묻는 질문</td>
<td>실행 시간</td>
</tr>
<tr>
<td>재시동</td>
<td>재부의 자신의 결실. <code>ScheduledFireTimeUtc</code>는 발생에 머물고 백오프를 계산합니다.</td>
</tr>
<tr>
<td>불 붙잡기 업</td>
<td>그 불 정책이 준 시간, 백필 포함 (<code>FireNow</code>). <code>quartz.trigger.misfire</code>는 실행을 계산</td>
</tr>
<tr>
<td>기타 제품</td>
<td>시간 backfill은 그것을 위해 예정된, 그것의 구멍 아닙니다</td>
</tr>
<tr>
<td>수동 실행</td>
<td>요청했을 때 설명합니다. 그래서 0 근처.</td>
</tr>
<tr>
<td>A 복구</td>
<td>시도가 다시 시작되었을 때, 그래서 정전이 그것에, 그리고 복구 재시너의 백 오프 또는 캐치 업의 놓은 시간은 아니다. 그 트리거 그룹은 <code>RECOVERING_JOBS</code>입니다</td>
</tr>
<tr>
<td>재파이드 (<code>RefireImmediately</code>)</td>
<td>다시 측정하지 않습니다.</td>
</tr>
<tr>
<td><code>BatchTriggerAcquisitionFireAheadTimeWindow</code>의 밑에, 때문에 시작되기 전에</td>
<td><code>0</code>으로 기록됩니다.</td>
</tr>
</tbody></table>
</li>
<li><p>그 때의 불은 저장으로 트리거의 다음 실행 시간입니다. 둘 다 저장소 보고서를 발송합니다. 자신의 저장소은 아니고, 그 실행는 <code>ScheduledFireTimeUtc</code>에서 측정됩니다.</p>
</li>
</ul>
<blockquote class="warn">
<p>Cardinality <code>quartz.job.name</code> 및 <code>quartz.trigger.name</code>를 가져 오는 것은 작업 당이며 트리거 당 <code>quartz.scheduler.id</code>는 노드 당이므로, 레이디 당 노드 당 일련의 것을 얻을 수 있습니다. 당신이 그들을 필요로하지 않고,보기에서 이름 속성을 드롭; 그룹 속성은 일반적으로 유지하는 것. <code>quartz.job.result</code>에는 4개의 가치, <code>quartz.firing.origin</code> 3가 있습니다.</p>
</blockquote>
<p>미터는 컨테이너의 <code>IMeterFactory</code>에서 하나있을 때 만들어집니다. <code>AddMetrics()</code>, 그래서 모든 일반적인 호스트 애플리케이션, 그것을 등록. 이 두 스케줄러의 측정을 유지하거나, 하나의 테스트 프로세스에서 두 호스트, apart.</p>
<h3 id="alerting-on-late-starts">늦은 시작에 Alerting</h3>
<p>P95 시작 지연이 30 초 이상 유지되는 트리거 :</p>
<pre data-lang="promql"><code># scheduled firings only: a manual run starts at once, and a large backfill queues by design
histogram_quantile(0.95,
  sum by (le, quartz_trigger_group, quartz_trigger_name) (
    rate(quartz_job_execution_start_delay_bucket{quartz_firing_origin="schedule", quartz_trigger_group!="RECOVERING_JOBS"}[10m])
  )
) &gt; 30</code></pre>
<ul>
<li>복구는 <code>RECOVERING_JOBS</code> 트리거 그룹에서 실행하고 아웃을 포함, 그래서 쿼리는 그들을 나타.</li>
<li>저장의 불 임계값 아래 임계값을 유지하십시오: ADO.NET 저장소에서 1 분, 기억에 있는 5 초. 트리거는 그 불보다 나중에 인수, <code>quartz.trigger.misfire</code> 대신 계산.</li>
<li><code>OpenTelemetry</code>의 기본 버킷은 <code>0, 5, 10, 25, …</code>이며, 각 버킷에서 5 초 이내에 모든 시작을 넣습니다. 미세 퍼센트로일을 위해, 화면에 악기를 명시한 경계를 설정하십시오.</li>
<li>일부 수출자는 시리즈 이름에 단위를 추가합니다 : <code>quartz_job_execution_start_delay_seconds_bucket</code>.</li>
</ul>
<h3 id="the-due-backlog">백로그라운드</h3>
<p><code>quartz.trigger.due</code>은 실행 그룹 당 실행 시간이 통과 한 <code>WAITING</code> 트리거를 계산합니다. <code>quartz.trigger.due.age</code>는 그 중의 가장 귀가 된 방법입니다. 함께 그들은 어떤 작업 시작 전에 작업이 종료됩니다 : 섀시 클러스터, 또는 제한의 실행 그룹.</p>
<ul>
<li><code>max</code>, 결코 <code>sum</code>와 함께. 모든 노드는 전체 스케줄러의 백로를 계산하고 그룹이 아닌 자체 <code>quartz.scheduler.id</code>에 따라 보고서를 계산합니다. <code>sum</code>는 노드의 수에 의해 백로그를 다룹니다.</li>
<li><strong>불에 넣는 패스.</strong> 저장소는 패스 당 한 번 계산, 모든 <code>MisfireHandlerFrequency</code>, 이는 기본값은 misfire 임계 값입니다. 뒤에 왼쪽 실행을 왼쪽 패스의 빠른 재회는 다시 계산하지 않습니다. 측정된 측정값은 측정된 측정값을 보여줍니다. 더 신선한 숫자를 위해, 더 낮은 <code>MisfireHandlerFrequency</code>: 불 통행은 그 때 수시로 뛰기.</li>
<li>데이터가 현재 카운트가 없습니다. 두 개 이상의 두 개 이상의 카운트가 보고되지 않습니다. 따라서 마지막 값이 아닌 누락 된 데이터로 표시를 중지 한 저장소이 있습니다.</li>
<li><code>quartz.execution.group</code>이 없는 시리즈는 항상 <code>0</code>가 발생하면 건강 스케줄러의 평소 상태입니다. 그룹 시리즈는 첫 번째 결투로 나타나며 <code>0</code>를 다시 한번 보며 클리어를 보여줍니다.</li>
<li>파용, 차단 및 인수 트리거는 계산되지 않습니다. 일시적으로 사용되거나 차단된 트리거는 목적에 따라 대기하고, 인수 된 것은 실행에 관한 것입니다.</li>
<li>쿼리는 무언가가 하나의 게이지를 수집하는 동안만 실행됩니다. Quartz 미터를 사용하지 않고, 두 개의 악기를 볼 수 있습니다 (<code>MetricStreamConfiguration.Drop</code>).</li>
<li>쿼리는 모든 행을 읽습니다. 그래서 비용이 backlog로 성장합니다.</li>
</ul>
<blockquote class="warn">
<p>불 임계값에서 나이 재설정을 경고 Misfire 핸들러의 다음 실행 시간을 다시 씁니다. 기본 <code>FireNow</code> 명령을 가진 한 오프 트리거는 이제 각 시간에 다시 시간화되어 임계값을 통과하므로 나이가 0으로 떨어지는 반면 여전히 대기합니다. 계산은 맞습니다. misfire 임계값을 붙여, 대신 <code>quartz.trigger.misfire</code>의 비율에 경고합니다.</p>
</blockquote>
<h2 id="opentelemetry-instrumentation-quartz">OpenTelemetry.Instrumentation.Quartz</h2>
<p><a href="https://www.nuget.org/packages/OpenTelemetry.Instrumentation.Quartz">OpenTelemetry.Instrumentation.Quartz</a>는 <code>OpenTelemetry</code> 커뮤니티의 계측 라이브러리이며 3.x에 쓰여 있습니다.</p>
<blockquote class="danger">
<p>DANGER 그것은 4.0에 대하여 아무것도를 일으키고, 이렇게 <code>AddQuartzInstrumentation()</code>는 Quartz 4.x에 영 경간을 수확하지 않습니다. 아무것도 던져 또는 <strong>경고</strong>와 통화는 여전히 컴파일; 격상된 애플리케이션은 조용히 그것의 작업의 스팬을 잃습니다.</p>
</blockquote>
<table>
<thead>
<tr>
<th></th>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td>자주 묻는 질문</td>
<td>Quartz, <code>new Activity(...)</code>라는 <code>DiagnosticListener</code>을 <code>ActivitySource</code>로</td>
<td><code>ActivitySource</code>라는 Quartz</td>
</tr>
<tr>
<td>패키지 구독</td>
<td><code>DiagnosticSourceSubscriber</code>을 듣는 리스너, <code>AddLegacySource("Quartz.Job.Execute")</code> 및 <code>AddLegacySource("Quartz.Job.Veto")</code></td>
<td>아무것도 일치합니다.</td>
</tr>
</tbody></table>
<p><code>OpenTelemetry</code> SDK에서 "자기적 소스"는 <code>ActivitySource</code>과 함께 활동하고 있습니다. 4.x 활동에는 하나가 있고, 4.x는 <code>DiagnosticListener</code>에 아무것도 쓰지 않습니다. 따라서 구독 일치의 절반은 없습니다.</p>
<p>이 페이지의 상단에 두 개의 통화로 바꾸기, <code>AddSource(QuartzInstrumentation.ActivitySourceName)</code> 및 <code>AddMeter(QuartzInstrumentation.MeterName)</code>, 패키지를 제거:</p>
<pre data-lang="diff"><code>- builder.Services.AddOpenTelemetry()
-     .WithTracing(tracing =&gt; tracing.AddQuartzInstrumentation());
+ builder.Services.AddOpenTelemetry()
+     .WithTracing(tracing =&gt; tracing.AddSource(QuartzInstrumentation.ActivitySourceName))
+     .WithMetrics(metrics =&gt; metrics.AddMeter(QuartzInstrumentation.MeterName));</code></pre>
<pre data-lang="diff"><code>- &lt;PackageReference Include="OpenTelemetry.Instrumentation.Quartz" Version="1.*" /&gt;</code></pre>
<ul>
<li>분실 : 패키지의 <code>QuartzInstrumentationOptions.TracedOperations</code> 필터. <code>Quartz.Job.Execute</code> 및 <code>Quartz.Job.Veto</code>를 직접 기록; <code>OpenTelemetry</code> 프로세서 또는 샘플러와 함께 한 드롭. <a href="https://opentelemetry.io/docs/languages/dotnet/">↗ processor or sampler</a></li>
<li>이익: 모든 4.x는 저장소 경간과 모든 4teen 계기를 포함하여, 추가했습니다.</li>
</ul>
<h2 id="older-packages">이전 패키지</h2>
<p><code>Quartz.OpenTelemetry.Instrumentation</code>은 4.x의 일부가 아니며,이 페이지의 상단과 마찬가지로 활동 소스에 직접 구독하십시오.</p>
<h3 id="coming-from-quartz-opentracing"><code>Quartz.OpenTracing</code>에서 잉어</h3>
<p><code>Quartz.OpenTracing</code>은 4.x의 일부가 아니며 4.x 릴리스가 없습니다. OpenTracing 프로젝트는 아카이브입니다. <code>DiagnosticSource</code> 이벤트를 <code>System.Diagnostics.Activity</code>로 대체했습니다. <code>AddQuartzOpenTracing</code> 통화를 <code>OpenTelemetry</code> 설정으로 이 페이지의 상단에 대체합니다.</p>
<h2 id="logging">로깅</h2>
<p>석 영은 <code>Microsoft.Extensions.Logging</code>을 통해 로그, 애플리케이션의 구성을 사용하여; 와이어에 아무것도. 컨테이너 빌드 (리스너 또는 트리거가 건설되었거나, 정적 헬퍼, <code>Quartz.Jobs</code>)의 작업은 <code>Quartz.Diagnostics.LogProvider.SetLogProvider(loggerFactory)</code>로 설정된 공장을 사용합니다.</p>
<table>
<thead>
<tr>
<th>로그 범위</th>
<th>Carries</th>
<th>오픈</th>
</tr>
</thead>
<tbody><tr>
<td>스케줄러의 설명입니다.</td>
<td><code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code></td>
<td>스케줄링 루프 당 한 번 설명합니다. 항상.</td>
</tr>
<tr>
<td>실행의 설명입니다.</td>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code>, <code>quartz.trigger.name</code>, <code>quartz.trigger.group</code>, <code>quartz.fire.instance.id</code></td>
<td>1회, 4.3에서 <code>q.AddJobLogScope()</code>과 함께 - 실행 당 로그 범위를 참조하십시오 <a href="#/quartz-4.x/tutorial/job-execution-middleware#a-log-scope-per-firing">↗ 회계 당 로그 범위</a></td>
</tr>
</tbody></table>
<p>이름은 위의 스팬 속성입니다. <code>IncludeScopes = true</code>을 <code>OpenTelemetry</code>로 저장하여 내보내기합니다.</p>
<p>작업 및 트리거 역사는 로그 항목보다 오히려 추적, 역사 플러그인을 사용. <a href="#/quartz-4.x/packages/quartz-plugins">↗ 플러그인</a></p>
`,
  en: `<p>Quartz publishes traces and metrics through <code>System.Diagnostics</code>: an <code>ActivitySource</code> and a <code>Meter</code>, both named
<code>Quartz</code>. No Quartz package is needed; install only the collector. Subscribe with the public constants:</p>
<pre data-lang="csharp"><code>builder.Services.AddOpenTelemetry()
    .WithTracing(tracing =&gt; tracing
        .AddSource(QuartzInstrumentation.ActivitySourceName)
        .AddOtlpExporter())
    .WithMetrics(metrics =&gt; metrics
        .AddMeter(QuartzInstrumentation.MeterName)
        .AddOtlpExporter());</code></pre>
<p><code>QuartzInstrumentation</code> is in the <code>Quartz.Diagnostics</code> namespace. Both constants are <code>"Quartz"</code>, so an existing
<code>AddSource("Quartz")</code> keeps working.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Upgrading from 3.x
4.0 renamed every instrument and attribute, removed two of 3.x's four instruments, and added five for misfires,
acquisition, cluster check-in and recovery, and store round trips. Dashboards and alerts on the old names break;
see the <a href="#/quartz-4.x/migration-guide#old-and-new-telemetry-names">complete old → new table</a>.</p>
</blockquote>
<h2 id="traces">Traces</h2>
<table>
<thead>
<tr>
<th>Span</th>
<th>Kind</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Job.Execute</code></td>
<td><code>Internal</code></td>
<td>A job runs; covers the whole fire and carries its result</td>
</tr>
<tr>
<td><code>Quartz.Job.Veto</code></td>
<td><code>Internal</code></td>
<td>A trigger listener vetoed the fire; the job did not run</td>
</tr>
<tr>
<td><code>Quartz.JobStore.&lt;operation&gt;</code></td>
<td><code>Client</code></td>
<td>One per store operation; names are the members of <code>Quartz.Diagnostics.OperationName.JobStore</code></td>
</tr>
</tbody></table>
<p>The thirty-five store operations are those that change something or hand work to the scheduler:</p>
<p><code>AcquireNextTriggers</code>, <code>TriggersFired</code>, <code>TriggeredJobComplete</code>, <code>ReleaseAcquiredTrigger</code>, <code>ScheduleJob</code>,
<code>ScheduleJobs</code>, <code>AddJob</code>, <code>AddTrigger</code>, <code>StoreTrigger</code>, <code>AddCalendar</code>, <code>DeleteJob</code>, <code>DeleteJobs</code>,
<code>DeleteTrigger</code>, <code>DeleteTriggers</code>, <code>DeleteCalendar</code>, <code>ReplaceTrigger</code>, <code>UpdateTriggerDetails</code>, <code>PauseTrigger</code>,
<code>PauseTriggers</code>, <code>PauseTriggerGroups</code>, <code>PauseJob</code>, <code>PauseJobs</code>, <code>PauseJobGroups</code>, <code>ResumeTrigger</code>,
<code>ResumeTriggers</code>, <code>ResumeTriggerGroups</code>, <code>ResumeJob</code>, <code>ResumeJobs</code>, <code>ResumeJobGroups</code>,
<code>PauseAll</code>, <code>ResumeAll</code>, <code>ResetTriggerFromErrorState</code>, <code>ResetTriggersFromErrorState</code>, <code>RequestInterrupt</code>,
<code>Clear</code>.</p>
<ul>
<li>Pausing by key and pausing by group matcher are separate spans. The first moves the given triggers; the second
records that a group is paused and also catches triggers added to it later.</li>
<li>Reads (<code>GetJob</code>, <code>Exists</code>, the <code>Query*</code> members) are not spans, so a dashboard listing triggers does not
produce a span per page.</li>
</ul>
<h3 id="how-the-spans-are-shaped-into-traces">How the spans are shaped into traces</h3>
<ul>
<li><strong>A firing is its own trace.</strong> <code>Quartz.Job.Execute</code> and <code>Quartz.Job.Veto</code> are always trace roots and never
take the ambient <code>Activity</code> as parent. What the job traces (an <code>HttpClient</code> call, an EF Core query, your own
spans) are children of the firing.</li>
<li><strong>A store span belongs to the caller.</strong> <code>scheduler.ScheduleJob(…)</code> inside an HTTP request puts
<code>Quartz.JobStore.ScheduleJob</code> in that request's trace.</li>
<li><strong>The scheduler loop's store calls are roots.</strong> <code>AcquireNextTriggers</code>, <code>TriggersFired</code> and
<code>TriggeredJobComplete</code> belong to no request, and the loop runs for the life of the process.</li>
</ul>
<p>To stop emitting a store span for a call made with no ambient <code>Activity</code>, from 4.8:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt; options.TraceRootStoreOperations = false));</code></pre>
<ul>
<li><strong>Why:</strong> the loop asks the store for triggers at least once per <code>IdleWaitTime</code>, due or not, so an idle scheduler
still exports a trace each round.</li>
<li><strong>Their children go with them.</strong> The call is made current as an activity that is not sampled, so under a
parent-based sampler, OpenTelemetry's default, the SqlClient or Npgsql spans beneath it are dropped too. With
nothing current they would each be a root, one trace per query. A sampler that is not parent-based, such as
<code>AlwaysOnSampler</code>, still exports them, under a parent that is never exported.</li>
<li><strong>From 4.9, the ADO.NET store's own loops follow it too.</strong> Its misfire check and, on a cluster, its check-in
and the read of its firings' interrupt requests after each one query the database outside any store call. Each
pass of the first two, and each read, runs under the same unsampled activity, so their driver spans are dropped
too, rather than each check-in being a trace of its own.</li>
<li><strong>The rule is the ambient activity, not the loop.</strong> A store call made inside a request keeps its span in that
request's trace. A call made outside any activity, at startup for example, loses its span as the loop's do. The
first check-in runs from <code>Start()</code>, so started inside a request it stays in that request's trace.</li>
<li><strong>Metrics are unchanged.</strong> <code>quartz.jobstore.operation.duration</code>, <code>quartz.cluster.checkin.duration</code> and the
acquisition instruments are recorded either way.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Fixed in 4.2.0
Before 4.2.0, each span the scheduler's loop opened became the parent of the next, and each firing hung off
whichever span was current at dispatch. A scheduler produced one trace that grew for the life of the process: a
day of a quiet staging pod was one tree of several thousand spans, with the jobs' <code>HttpClient</code> and EF Core spans
buried in it (<a href="https://github.com/quartznet/quartznet/issues/3797">#3797</a>). Upgrading fixes it; no configuration
change is needed.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong>  Every store, not just the database one
Store tracing is a decorator over <code>IJobStore</code>, applied to any store: in-memory, a community package's, or your
own. Before 4.0.0 only the ADO.NET store emitted store spans.</p>
</blockquote>
<p>Span names are constants on <code>Quartz.Diagnostics.OperationName</code>. Attributes are namespaced <code>quartz.*</code> and are
constants on <code>Quartz.Diagnostics.ActivityTags</code>:</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>On</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code></td>
<td>every span</td>
</tr>
<tr>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code>, <code>quartz.job.type</code></td>
<td>job spans</td>
</tr>
<tr>
<td><code>quartz.trigger.name</code>, <code>quartz.trigger.group</code></td>
<td>job spans; store spans about one trigger</td>
</tr>
<tr>
<td><code>quartz.execution.group</code></td>
<td>job spans, when the trigger names an execution group</td>
</tr>
<tr>
<td><code>quartz.fire.instance.id</code></td>
<td>job spans</td>
</tr>
<tr>
<td><code>quartz.job.result</code></td>
<td><code>Quartz.Job.Execute</code>: <code>succeeded</code>, <code>failed</code>, <code>cancelled</code> or <code>skipped</code>, from 4.4</td>
</tr>
<tr>
<td><code>quartz.trigger.scheduled_fire_time</code></td>
<td><code>Quartz.Job.Execute</code>, from 4.8: <code>ScheduledFireTimeUtc</code> in ISO 8601 round-trip form, UTC. Absent when the firing has none</td>
</tr>
<tr>
<td><code>quartz.firing.origin</code></td>
<td><code>Quartz.Job.Execute</code>, from 4.8: <code>schedule</code>, <code>manual</code> or <code>backfill</code>, from <a href="#/quartz-4.x/how-tos/backfill#which-occurrence-a-firing-serves"><code>GetOccurrence()</code></a></td>
</tr>
<tr>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code></td>
<td>store spans about one job</td>
</tr>
<tr>
<td><code>quartz.jobstore.batch.size</code></td>
<td><code>Quartz.JobStore.AcquireNextTriggers</code>: triggers requested</td>
</tr>
<tr>
<td><code>quartz.jobstore.trigger.count</code></td>
<td><code>Quartz.JobStore.AcquireNextTriggers</code> (returned) and <code>.TriggersFired</code> (fired)</td>
</tr>
<tr>
<td><code>quartz.jobstore.trigger.fired_on_acquire</code></td>
<td><code>Quartz.JobStore.AcquireNextTriggers</code>: of those returned, how many the store fired as it acquired them. They get no <code>.TriggersFired</code> span</td>
</tr>
<tr>
<td><code>quartz.jobstore.lock</code>, <code>quartz.jobstore.lock.reason</code></td>
<td><code>Quartz.JobStore.AcquireNextTriggers</code> on the ADO.NET store, from 4.6: the lock the round ran under, <code>TRIGGER_ACCESS</code> or <code>none</code>, and why it took it. See <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a></td>
</tr>
<tr>
<td><code>error.type</code></td>
<td>any span that ended in a failure; store spans from 4.4</td>
</tr>
</tbody></table>
<p><code>quartz.fire.instance.id</code> identifies one firing; it is the id <code>IScheduler.InterruptFireInstance</code> takes.
<code>quartz.job.result</code> is the value the duration histogram and the execution history record; see
<a href="#/quartz-4.x/packages/opentelemetry-integration#reading-the-numbers">Reading the numbers</a>.</p>
<h3 id="failed-spans">Failed spans</h3>
<p>A span ends in <code>Error</code> when the run failed, thrown or reported, and when a store operation threw:</p>
<table>
<thead>
<tr>
<th></th>
<th>Status</th>
<th>Description</th>
<th><code>error.type</code></th>
<th><code>exception</code> event</th>
</tr>
</thead>
<tbody><tr>
<td>The job or a middleware threw</td>
<td><code>Error</code></td>
<td>the exception's message</td>
<td>the exception type</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">by default</a></td>
</tr>
<tr>
<td>The job's <code>JobRunReport</code> says <code>Failed</code>, from 4.10</td>
<td><code>Error</code></td>
<td>the report's summary</td>
<td><code>Quartz.JobReportedFailureException</code></td>
<td>never: nothing was thrown</td>
</tr>
<tr>
<td>The run was cancelled</td>
<td><code>Unset</code></td>
<td>—</td>
<td>absent</td>
<td>never</td>
</tr>
<tr>
<td>A store operation threw</td>
<td><code>Error</code></td>
<td>the exception's message</td>
<td>the exception type</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">by default</a></td>
</tr>
</tbody></table>
<p><code>quartz.job.result</code> is <code>failed</code> for both kinds of failed run.</p>
<h3 id="exceptions-as-span-events">Exceptions as span events</h3>
<p>OpenTelemetry <a href="https://opentelemetry.io/blog/2026/deprecating-span-events/">deprecated span events</a>, exception
events included, in favour of exceptions as logs. Quartz records them by default. To stop:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt; options.RecordExceptionSpanEvents = false));</code></pre>
<table>
<thead>
<tr>
<th><code>RecordExceptionSpanEvents</code></th>
<th><code>OTEL_SEMCONV_EXCEPTION_SIGNAL_OPT_IN</code></th>
<th><code>exception</code> event</th>
</tr>
</thead>
<tbody><tr>
<td><code>null</code> (default)</td>
<td>unset, <code>logs/dup</code> or another value</td>
<td>recorded</td>
</tr>
<tr>
<td><code>null</code> (default)</td>
<td><code>logs</code></td>
<td>not recorded</td>
</tr>
<tr>
<td><code>true</code></td>
<td>anything</td>
<td>recorded</td>
</tr>
<tr>
<td><code>false</code></td>
<td>anything</td>
<td>not recorded</td>
</tr>
</tbody></table>
<ul>
<li>The span keeps its status, description and <code>error.type</code> either way.</li>
<li>The option wins over the variable. The variable is read when the scheduler is built; its value is
case-insensitive. The variable is OpenTelemetry's
<a href="https://opentelemetry.io/docs/specs/semconv/exceptions/exceptions-spans/">semantic-convention opt-in</a>.</li>
<li>A job's exception is logged through <code>ILogger</code> while its span is current, so an OpenTelemetry log exporter
ties it to the trace. A store operation's exception goes to its caller.</li>
</ul>
<h3 id="linking-a-firing-to-what-scheduled-it">Linking a firing to what scheduled it</h3>
<p>When the scheduling call runs inside an <code>Activity</code>, the scheduler stores its W3C trace context on the trigger,
under the reserved keys <code>SchedulerConstants.TraceParent</code> and <code>SchedulerConstants.TraceState</code>. The firing's
<code>Quartz.Job.Execute</code> span, and a <code>Quartz.Job.Veto</code> span, carry an <code>ActivityLink</code> back to it.</p>
<ul>
<li>The firing may run much later and on another node. It is linked, not parented, so no trace stays open across
the wait. This is OpenTelemetry's shape for an asynchronous producer and consumer.</li>
<li>Nothing needs configuring. An HTTP API request gets it automatically, because the endpoint runs inside ASP.NET
Core's server span.</li>
<li>Cost: two string entries on each trigger's data map, visible in <code>MergedJobDataMap</code>, the dashboard and
<code>GET /triggers</code>.</li>
</ul>
<p>Turn it off with:</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt; options.PropagateTraceContext = false);</code></pre>
<blockquote>
<p><strong>TIP</strong>  The trigger's map, never the job's
<code>[PersistJobDataAfterExecution]</code> writes back only the job's map, so a persisted job cannot carry a <code>traceparent</code>
into its next firing.</p>
</blockquote>
<h2 id="metrics">Metrics</h2>
<p>Fourteen instruments, all on the <code>Quartz</code> meter. <strong>Every measurement carries <code>quartz.scheduler.name</code> and
<code>quartz.scheduler.id</code></strong>: the name identifies the scheduler, the id its node in a cluster.</p>
<p>Each instrument name is a <code>const string</code> on <code>QuartzInstrumentation.Instruments</code>; for example
<code>QuartzInstrumentation.Instruments.JobExecutionDuration</code> is <code>quartz.job.execution.duration</code>. Tests hold the
constants equal to what the meter emits and snapshot the name, kind, unit and description of every instrument.</p>
<table>
<thead>
<tr>
<th>Instrument</th>
<th>Type</th>
<th>Unit</th>
<th>Extra attributes</th>
<th>Measures</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.job.execution.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.trigger.name</code>, <code>quartz.job.group</code>, <code>quartz.job.name</code>, <code>quartz.execution.group</code>¹, <code>quartz.job.result</code>³, <code>error.type</code>²</td>
<td>Job duration; <strong>count</strong> = executions</td>
</tr>
<tr>
<td><code>quartz.job.execution.start_delay</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td>the same identity attributes, <code>quartz.execution.group</code>¹, <code>quartz.firing.origin</code>⁶</td>
<td>How late the job started against when its attempt was due, from 4.8; never negative</td>
</tr>
<tr>
<td><code>quartz.job.execution.active</code></td>
<td><code>UpDownCounter&lt;long&gt;</code></td>
<td><code>{job}</code></td>
<td>the same identity attributes, <code>quartz.execution.group</code>¹</td>
<td>Jobs running now</td>
</tr>
<tr>
<td><code>quartz.trigger.misfire</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.execution.group</code>¹</td>
<td>Firings not made on time</td>
</tr>
<tr>
<td><code>quartz.trigger.retry</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.execution.group</code>¹</td>
<td>Retries scheduled after a job failed</td>
</tr>
<tr>
<td><code>quartz.trigger.retries_exhausted</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.trigger.group</code>, <code>quartz.execution.group</code>¹</td>
<td>Failed occurrences whose retry policy ran out</td>
</tr>
<tr>
<td><code>quartz.trigger.acquisition.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.jobstore.lock</code>⁴, <code>quartz.jobstore.lock.reason</code>⁵</td>
<td>Loop's wait on the store for the next batch, the fire of the triggers already due included</td>
</tr>
<tr>
<td><code>quartz.trigger.acquired</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.jobstore.lock</code>⁴, <code>quartz.jobstore.lock.reason</code>⁵</td>
<td>Triggers returned by those rounds, fired or pending</td>
</tr>
<tr>
<td><code>quartz.trigger.due</code></td>
<td><code>ObservableGauge&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.execution.group</code>¹</td>
<td>Waiting triggers whose fire time has passed, from 4.9. See <a href="#/quartz-4.x/packages/opentelemetry-integration#the-due-backlog">The due backlog</a></td>
</tr>
<tr>
<td><code>quartz.trigger.due.age</code></td>
<td><code>ObservableGauge&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.execution.group</code>¹</td>
<td>Time since the earliest of those fire times, from 4.9</td>
</tr>
<tr>
<td><code>quartz.cluster.checkin.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>error.type</code>²</td>
<td>Cluster check-in duration, per attempt</td>
</tr>
<tr>
<td><code>quartz.cluster.recovery.trigger</code></td>
<td><code>Counter&lt;long&gt;</code></td>
<td><code>{trigger}</code></td>
<td><code>quartz.cluster.recovered.instance.id</code></td>
<td>Fired-trigger rows recovered from a failed node</td>
</tr>
<tr>
<td><code>quartz.jobstore.operation.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.jobstore.operation</code>, <code>error.type</code>²</td>
<td>Every store round trip, by operation</td>
</tr>
<tr>
<td><code>quartz.jobstore.lock.wait.duration</code></td>
<td><code>Histogram&lt;double&gt;</code></td>
<td><code>s</code></td>
<td><code>quartz.jobstore.lock</code>, <code>error.type</code>²</td>
<td>One attempt to take a job store lock</td>
</tr>
</tbody></table>
<p>¹ Only when the trigger names an execution group. A trigger in no group has no such attribute (not an empty
one), so the two are separate series.
² Only when the operation failed. The value is the exception type's fully-qualified name.
³ Always. <code>succeeded</code>, <code>failed</code>, <code>cancelled</code> or <code>skipped</code>: the run's <a href="#/quartz-4.x/how-tos/job-outcomes"><code>JobRunResult</code></a>,
lower-cased, as the execution history records it. Constant: <code>ActivityTags.JobResult</code>.
⁴ On the ADO.NET store, from 4.6: <code>TRIGGER_ACCESS</code> or <code>none</code>, the lock the round ran under. The in-memory
store has no such attribute, so its series keep their shape.
⁵ Only on a round that took the lock: why. The values are the table in
<a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a>. Constant: <code>ActivityTags.JobStoreLockReason</code>.
⁶ Always. <code>schedule</code>, <code>manual</code> or <code>backfill</code>: why the firing ran, as
<a href="#/quartz-4.x/how-tos/backfill#which-occurrence-a-firing-serves"><code>GetOccurrence()</code></a> answers. Constant:
<code>ActivityTags.FiringOrigin</code>.</p>
<ul>
<li><code>quartz.trigger.retry</code> counts retries scheduled, not attempts configured: an unused policy adds nothing.</li>
<li><code>quartz.trigger.retries_exhausted</code> counts once per occurrence that gave up, never per attempt. It has the same
attributes as <code>quartz.trigger.retry</code>, so the two divide.</li>
<li><code>quartz.cluster.checkin.duration</code> records each attempt: a retried check-in is two measurements.</li>
<li><code>quartz.jobstore.lock.wait.duration</code> does not record a re-entrant acquisition, which waited for nothing.</li>
<li><code>quartz.jobstore.operation</code> is one of the thirty-five <code>Quartz.JobStore.*</code> names above, so one string finds
a slow operation in traces and metrics. The histogram count is the number of each operation; the
<code>error.type</code>-tagged part is the failures.</li>
<li><code>quartz.jobstore.lock</code> is the <code>LOCK_NAME</code> value: <code>TRIGGER_ACCESS</code> (taken by scheduling operations) or
<code>STATE_ACCESS</code> (taken by cluster check-in). On the two acquisition instruments it is also <code>none</code>, for a
firing round that took no lock.</li>
</ul>
<p>The lock-wait histogram is the one instrument that reports <em>during</em> a stall. A lock statement blocked behind
another session returns and throws nothing, so no operation or failure is recorded. The matching warning is
event 3716 in <a href="#/quartz-4.x/log-events">Log Events</a>; the case is
<a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</a>.</p>
<p>The two cluster instruments, the lock-wait histogram and the two due-trigger gauges come from the ADO.NET store.
The other nine work with any store.</p>
<h3 id="reading-the-numbers">Reading the numbers</h3>
<ul>
<li><p>There is no execution counter and no error counter. Executions are the count of
<code>quartz.job.execution.duration</code>; group it by <code>quartz.job.result</code> for each result.</p>
</li>
<li><p><code>error.type</code> names what ended a failed run, so it is on every failure and on nothing else:</p>
<table>
<thead>
<tr>
<th><code>quartz.job.result</code></th>
<th><code>error.type</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>succeeded</code>, <code>skipped</code>, <code>cancelled</code></td>
<td>absent</td>
</tr>
<tr>
<td><code>failed</code>, the job threw</td>
<td>the exception type</td>
</tr>
<tr>
<td><code>failed</code>, from <code>JobRunReport.Failed</code></td>
<td><code>Quartz.JobReportedFailureException</code>, from 4.10</td>
</tr>
</tbody></table>
</li>
<li><p><code>error.type</code> is the OpenTelemetry convention. Neither it nor <code>quartz.job.result</code> is on
<code>quartz.job.execution.active</code>: an up-down counter's increment and decrement need identical attributes, and
the result is not known at start.</p>
</li>
<li><p><code>quartz.job.execution.start_delay</code> ends just before the scheduler calls the job's middleware, or the job when
there is none. The trigger and job listeners and the job's construction are in it; the middleware is not. It
shows the idle wait and acquisition rounds, a full thread pool or execution group, lock waits on a clustered
store, and slow job construction. One sample per firing:</p>
<table>
<thead>
<tr>
<th>Firing</th>
<th>Measured from</th>
</tr>
</thead>
<tbody><tr>
<td>On schedule</td>
<td>its fire time</td>
</tr>
<tr>
<td>A retry</td>
<td>the retry's own due time. <code>ScheduledFireTimeUtc</code> stays on the occurrence and would count the backoff</td>
</tr>
<tr>
<td>A misfire catch-up</td>
<td>the time its misfire policy gave it, a backfill's included (<code>FireNow</code>). <code>quartz.trigger.misfire</code> counts the misfire</td>
</tr>
<tr>
<td>A backfill</td>
<td>the time the backfill scheduled it for, not its slot</td>
</tr>
<tr>
<td>A manual run</td>
<td>when it was asked for, so near zero</td>
</tr>
<tr>
<td>A recovery</td>
<td>when the attempt it runs again was due, so the outage is in it, and a recovered retry's backoff or catch-up's missed time is not. Its trigger group is <code>RECOVERING_JOBS</code></td>
</tr>
<tr>
<td>A refire (<code>RefireImmediately</code>)</td>
<td>not measured again</td>
</tr>
<tr>
<td>Started before it was due, under <code>BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td>recorded as <code>0</code></td>
</tr>
</tbody></table>
</li>
<li><p>The due time is the trigger's next fire time as the store fired it. Both shipped stores report it. A store of
your own does not, and its firings are measured from <code>ScheduledFireTimeUtc</code>.</p>
</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Cardinality
<code>quartz.job.name</code> and <code>quartz.trigger.name</code> are per job and per trigger, and <code>quartz.scheduler.id</code> is per node,
so a backend can get a series per node per trigger. Unless you need them, drop the name attributes in a view;
the group attributes are usually the ones to keep. <code>quartz.job.result</code> has four values, <code>quartz.firing.origin</code>
three.</p>
</blockquote>
<p>The meter is created from the container's <code>IMeterFactory</code> when there is one. <code>AddMetrics()</code>, and so every
generic-host application, registers it. This keeps measurements of two schedulers, or two hosts in one test
process, apart.</p>
<h3 id="alerting-on-late-starts">Alerting on late starts</h3>
<p>A trigger whose p95 start delay stays above 30 seconds:</p>
<pre data-lang="promql"><code># scheduled firings only: a manual run starts at once, and a large backfill queues by design
histogram_quantile(0.95,
  sum by (le, quartz_trigger_group, quartz_trigger_name) (
    rate(quartz_job_execution_start_delay_bucket{quartz_firing_origin="schedule", quartz_trigger_group!="RECOVERING_JOBS"}[10m])
  )
) &gt; 30</code></pre>
<ul>
<li>Recoveries run in the <code>RECOVERING_JOBS</code> trigger group and include the outage, so the query leaves them out.</li>
<li>Keep the threshold below the store's misfire threshold: 1 minute on the ADO.NET store, 5 seconds in memory. A
trigger acquired later than that misfires, and <code>quartz.trigger.misfire</code> counts it instead.</li>
<li>OpenTelemetry's default buckets are <code>0, 5, 10, 25, …</code> and put every start under five seconds in one bucket. For
finer percentiles, set explicit boundaries for the instrument in a view.</li>
<li>Some exporters add the unit to the series name: <code>quartz_job_execution_start_delay_seconds_bucket</code>.</li>
</ul>
<h3 id="the-due-backlog">The due backlog</h3>
<p><code>quartz.trigger.due</code> counts the <code>WAITING</code> triggers whose fire time has passed, per execution group.
<code>quartz.trigger.due.age</code> is how long the earliest of them has been due. Together they show work piling up
before any job starts: a stalled cluster, or an execution group at its limit.</p>
<ul>
<li><strong>Aggregate with <code>max</code>, never <code>sum</code>.</strong> Every node counts the whole scheduler's backlog, not only the groups it
serves, and reports it under its own <code>quartz.scheduler.id</code>. A sum multiplies the backlog by the number of nodes.</li>
<li><strong>Counted in the misfire pass.</strong> The store counts once per pass, every <code>MisfireHandlerFrequency</code>, which defaults
to the misfire threshold. The quick reruns of a pass that left misfires behind do not count again. The gauges report that count, measured when it was taken. For fresher numbers, lower
<code>MisfireHandlerFrequency</code>: the misfire pass then runs as often.</li>
<li><strong>No data means no current count.</strong> A count older than two intervals is not reported, so a store that has
stopped passing shows as missing data, not as its last value.</li>
<li><strong>The series without <code>quartz.execution.group</code> is always there</strong>, <code>0</code> when nothing is due, which is a healthy
scheduler's usual state. A group's series appears with its first due trigger and reports <code>0</code> once its backlog
clears.</li>
<li><strong>Paused, blocked and acquired triggers are not counted.</strong> A paused or blocked trigger waits on purpose, and
an acquired one is about to fire.</li>
<li><strong>The query runs only while something collects either gauge.</strong> To collect the <code>Quartz</code> meter without it,
drop both instruments in a view (<code>MetricStreamConfiguration.Drop</code>).</li>
<li>The query reads every due row, so its cost grows with the backlog.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  The age resets at the misfire threshold
Misfire handling rewrites a trigger's next fire time. A one-off trigger with the default <code>FireNow</code> instruction is
re-timed to now each time it passes the threshold, so its age drops back to zero while it still waits. The count
stays right. Past the misfire threshold, alert on the rate of <code>quartz.trigger.misfire</code> instead.</p>
</blockquote>
<h2 id="opentelemetry-instrumentation-quartz">OpenTelemetry.Instrumentation.Quartz</h2>
<p><a href="https://www.nuget.org/packages/OpenTelemetry.Instrumentation.Quartz">OpenTelemetry.Instrumentation.Quartz</a> is
the OpenTelemetry community's instrumentation library, written for 3.x.</p>
<blockquote class="danger">
<p><strong>DANGER</strong>  It produces nothing against 4.0, and does not say so
<code>AddQuartzInstrumentation()</code> yields <strong>zero spans</strong> on Quartz 4.x. Nothing throws or warns and the call still
compiles; an upgraded application silently loses its job spans.</p>
</blockquote>
<table>
<thead>
<tr>
<th></th>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td>Publishes through</td>
<td>a <code>DiagnosticListener</code> named <code>Quartz</code>, <code>new Activity(...)</code> with no <code>ActivitySource</code></td>
<td>an <code>ActivitySource</code> named <code>Quartz</code></td>
</tr>
<tr>
<td>The package subscribes with</td>
<td><code>DiagnosticSourceSubscriber</code> for that listener, plus <code>AddLegacySource("Quartz.Job.Execute")</code> and <code>AddLegacySource("Quartz.Job.Veto")</code></td>
<td>matches nothing</td>
</tr>
</tbody></table>
<p>In the OpenTelemetry SDK a "legacy source" is an activity with <em>no</em> <code>ActivitySource</code>. 4.x activities have one,
and 4.x writes nothing to a <code>DiagnosticListener</code>, so neither half of the subscription matches.</p>
<p>Replace it with the two calls at the top of this page, <code>AddSource(QuartzInstrumentation.ActivitySourceName)</code> and
<code>AddMeter(QuartzInstrumentation.MeterName)</code>, and remove the package:</p>
<pre data-lang="diff"><code>- builder.Services.AddOpenTelemetry()
-     .WithTracing(tracing =&gt; tracing.AddQuartzInstrumentation());
+ builder.Services.AddOpenTelemetry()
+     .WithTracing(tracing =&gt; tracing.AddSource(QuartzInstrumentation.ActivitySourceName))
+     .WithMetrics(metrics =&gt; metrics.AddMeter(QuartzInstrumentation.MeterName));</code></pre>
<pre data-lang="diff"><code>- &lt;PackageReference Include="OpenTelemetry.Instrumentation.Quartz" Version="1.*" /&gt;</code></pre>
<ul>
<li>Lost: the package's <code>QuartzInstrumentationOptions.TracedOperations</code> filter. Subscribing directly records both
<code>Quartz.Job.Execute</code> and <code>Quartz.Job.Veto</code>; drop one with an OpenTelemetry
<a href="https://opentelemetry.io/docs/languages/dotnet/">processor or sampler</a>.</li>
<li>Gained: everything 4.x added, including the store spans and all fourteen instruments.</li>
</ul>
<h2 id="older-packages">Older packages</h2>
<p><code>Quartz.OpenTelemetry.Instrumentation</code> is obsolete and not part of 4.x. Subscribe to the activity source
directly, as at the top of this page.</p>
<h3 id="coming-from-quartz-opentracing">Coming from Quartz.OpenTracing</h3>
<p><code>Quartz.OpenTracing</code> is not part of 4.x and has no 4.x release; the OpenTracing project is archived. It used the
<code>DiagnosticSource</code> events that 4.x replaced with <code>System.Diagnostics.Activity</code>. Replace an
<code>AddQuartzOpenTracing</code> call with the OpenTelemetry setup at the top of this page.</p>
<h2 id="logging">Logging</h2>
<p>Quartz logs through <code>Microsoft.Extensions.Logging</code>, using the application's configuration; nothing to wire up.
Types no container builds (a listener or trigger you constructed, the static helpers, the jobs in <code>Quartz.Jobs</code>)
use the factory set with <code>Quartz.Diagnostics.LogProvider.SetLogProvider(loggerFactory)</code>.</p>
<table>
<thead>
<tr>
<th>Log scope</th>
<th>Carries</th>
<th>Opened</th>
</tr>
</thead>
<tbody><tr>
<td>the scheduler's</td>
<td><code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code></td>
<td>once per scheduling loop; always</td>
</tr>
<tr>
<td>the firing's</td>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code>, <code>quartz.trigger.name</code>, <code>quartz.trigger.group</code>, <code>quartz.fire.instance.id</code></td>
<td>once per firing, from 4.3, with <code>q.AddJobLogScope()</code> — see <a href="#/quartz-4.x/tutorial/job-execution-middleware#a-log-scope-per-firing">A log scope per firing</a></td>
</tr>
</tbody></table>
<p>The names are the span attributes above. Set <code>IncludeScopes = true</code> on the OpenTelemetry logger to export
them.</p>
<p>For job and trigger history as log entries rather than traces, use the <a href="#/quartz-4.x/packages/quartz-plugins">history plugins</a>.</p>
`
})
