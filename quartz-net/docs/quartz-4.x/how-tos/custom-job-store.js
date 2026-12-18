// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/custom-job-store", {
  ko: `<p><code>IJobStore</code>은 스케줄링 데이터를 보유합니다. Quartz는 인 메모리 저장소와 ADO.NET 저장소를 발송합니다. 다른 데이터를 유지하기위한 공공 인터페이스를 구현합니다 (문서 데이터베이스, 키 값 저장소, 서비스).</p>
<table>
<thead>
<tr>
<th>당신이 원하는 설명</th>
<th>이 름</th>
</tr>
</thead>
<tbody><tr>
<td>기존 저장소에 대한 행동 추가 - 로깅, 메트릭스, 임산부 라우팅, 결함 주입</td>
<td><code>DelegatingJobStore</code>에서 파생 된 설명.</td>
</tr>
<tr>
<td>관계 데이터베이스 Quartz을 지원하지 않는 배송에 대한 방언</td>
<td><a href="#/quartz-4.x/how-tos/dialect-delegate">IDriverDelegate</a>을 작성, 저장하지 않습니다.</td>
</tr>
<tr>
<td>관계 데이터베이스가 아닌 어딘가에 대한 스케줄링 데이터 유지</td>
<td><code>IJobStore</code>을 직접 구현합니다.</td>
</tr>
<tr>
<td>ADO.NET 저장소에서 거래가 다르게 관리</td>
<td><code>IJobStore</code>을 직접 구현합니다. <a href="#/quartz-4.x/how-tos/custom-job-store#the-ado-net-store-is-not-a-base-class">ADO.NET 저장소는 기본 클래스가 아닙니다.</a></td>
</tr>
</tbody></table>
<h2 id="decorating-a-store">저장소을 장식하는 설명</h2>
<p><code>DelegatingJobStore</code>는 다른 저장소에 각 가동을 전달합니다; 각 일원은 <code>virtual</code>입니다:</p>
<pre data-lang="csharp"><code>public sealed class MetricsJobStore(IJobStore inner, IMeterFactory meters) : DelegatingJobStore(inner)
{
    private readonly Histogram&lt;double&gt; acquireDuration = meters
        .Create("App.Quartz")
        .CreateHistogram&lt;double&gt;("app.quartz.acquire.duration", "s");

    public override async ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        long start = Stopwatch.GetTimestamp();
        try
        {
            return await base.AcquireNextTriggers(request, cancellationToken);
        }
        finally
        {
            acquireDuration.Record(Stopwatch.GetElapsedTime(start).TotalSeconds);
        }
    }
}</code></pre>
<pre data-lang="csharp"><code>q.UseJobStore(sp =&gt; new MetricsJobStore(
    ActivatorUtilities.CreateInstance&lt;RAMJobStore&gt;(sp),
    sp.GetRequiredService&lt;IMeterFactory&gt;()));</code></pre>
<p><code>protected IJobStore InnerJobStore</code>은 레이어의 모든 수를 통해 실제 저장소에 도달합니다. 데이터 어딘가에 새로운 <code>IJobStore</code>를 구현하는 저장.</p>
<blockquote>
<p><strong>TIP</strong> 배송품은 <code>RAMJobStore</code>이 밀봉되어 ADO.NET 저장소이 내부에 있습니다. <code>RAMJobStore</code>는 고정 주문에 한 자물쇠 아래 여러 인덱스를 mutates하고, 그 후에 배포를 하지 않고, 과도가 보존 할 수 있습니다. 대신에 그것을 포장.</p>
</blockquote>
<h3 id="forward-acquirenexttriggersandfiredue-to-keep-firing-on-acquisition"><code>AcquireNextTriggersAndFireDue</code>을 앞두고 인수에 대한 자금을 계속합니다</h3>
<p>스케줄러는 <code>AcquireNextTriggersAndFireDue</code>을 호출합니다. 출하된 저장소은 이미 트리거를 인수하는 작업에서 발생했습니다. 영구 저장소에 거래가 라운드를 저장합니다. <code>DelegatingJobStore</code>는 그것을 전달하지 않습니다 : 그것은 자신의 <code>AcquireNextTriggers</code>을 통해 답변하고 아무것도 불립니다. <code>AcquireNextTriggers</code> 또는 <code>TriggersFired</code>의 과도한은 여전히 모든 트리거를 볼 수 있습니다. 꾸러미는 2개의 거래에서 일하고, 일합니다. 저장을 지키는 전화를 앞으로:</p>
<pre data-lang="csharp"><code>public sealed class RoundCountingJobStore(IJobStore inner) : DelegatingJobStore(inner)
{
    private long rounds;

    public long Rounds =&gt; Interlocked.Read(ref rounds);

    // The member the scheduler calls. Forwarded, the inner store fires what is already due in the
    // transaction that acquires it. Left to DelegatingJobStore, it fires nothing, and the scheduler
    // fires every trigger in a second transaction.
    public override ValueTask&lt;TriggerAcquisitionResult&gt; AcquireNextTriggersAndFireDue(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        Interlocked.Increment(ref rounds);
        return InnerJobStore.AcquireNextTriggersAndFireDue(request, cancellationToken);
    }
}</code></pre>
<p>요청을 다시 작성하는 장식자는 노드가 무엇을 선택했는지 좁은 <code>BudgetedJobStore</code>로, rewritten을 전달합니다. <a href="#/quartz-4.x/how-tos/custom-job-store#narrowing-what-a-node-picks-up">↗ 노드가 어떻게 떠난지</a></p>
<h2 id="registering-a-store">저장소 등록 설명</h2>
<p>모든 4개의 하중은 싱글턴을 등록하고, 스케줄러 이름을 기준으로 키워집니다:</p>
<pre data-lang="csharp"><code>q.UseJobStore&lt;MyStore&gt;();                          // container-constructed
q.UseJobStore&lt;MyStore, MyStoreOptions&gt;(o =&gt; …);    // plus its own options type
q.UseJobStore(existingInstance);                   // one you built
q.UseJobStore(sp =&gt; new MyStore(…));               // a factory, e.g. for a decorator</code></pre>
<p>일반적인 형태는 컨테이너의 스케줄러-경시보기에서 <code>ActivatorUtilities</code> 저장소를 구성하므로, 지정된 스케줄러에서 동일하게 동작합니다. 필요한 것을 가져다:</p>
<pre data-lang="csharp"><code>public sealed class DocumentJobStore(
    ISchedulerSignaler signaler,
    ITypeLoader typeLoader,
    TimeProvider timeProvider,
    IObjectSerializer serializer,
    IOptions&lt;MyStoreOptions&gt; options,
    ILogger&lt;DocumentJobStore&gt; logger) : IJobStore
{
    // ...
}</code></pre>
<blockquote class="warn">
<p>등록을 경고하는 것은 <code>TryAdd</code>이므로 먼저 승리합니다. <code>UseInMemoryStore()</code> 및 <code>UsePersistentStore(…)</code>는 또한 저장소을 등록합니다. <code>UseJobStore&lt;MyStore&gt;()</code> 대신 그 후에 전화하십시오.</p>
<p><code>IOptions&lt;TOptions&gt;</code>를 통해 해결 된 <code>TOptions</code>은 애플리케이션이 트리밍 될 때 공개 매개 변수가없는 생성기를 유지해야 합니다.</p>
</blockquote>
<h2 id="initialize-and-identity">초기화 및 정체성</h2>
<pre data-lang="csharp"><code>ValueTask Initialize(SchedulerIdentity identity, CancellationToken cancellationToken = default);</code></pre>
<p>스케줄러가 내장된 후, 플러그인 초기화하기 전에 호출됩니다. 구성자 공급 유형 장전기, 신호기 및 시간 공급자; <code>Initialize</code>는 도표가 건축되고, schema를 확인하는 곳에, 연결을 열고 배경 검사를 시작하다 후에만 침입되는 ID를 공급합니다.</p>
<p><code>SchedulerIdentity</code>은 <code>SchedulerName</code> 및 <code>InstanceId</code>를 모두 요구했습니다. 이 노드를 겨냥하는 데 필요한 인스턴스 ID를 기록하므로 <code>QueryFireInstances</code>는 노드가 어떻게 실행될 수 있다고 말할 수 있습니다.</p>
<h2 id="starting-resuming-and-shutting-down">시작, 재시작 및 종료</h2>
<table>
<thead>
<tr>
<th>회원</th>
<th>통화</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerStarted(ct)</code></td>
<td>스케줄러의 첫 시작에, 그것을 반환 할 때까지. 다음 시작에 의해 그 후,</td>
</tr>
<tr>
<td><code>SchedulerPaused(ct)</code></td>
<td>스케줄러가 실행 중지할 때: <code>Standby</code>, <code>Shutdown</code>의 시작</td>
</tr>
<tr>
<td><code>SchedulerResumed(ct)</code></td>
<td><code>Standby</code> 이후 시작. 반환되지 않은 <code>SchedulerStarted</code> 대신하지 마십시오</td>
</tr>
<tr>
<td><code>Shutdown(ct)</code></td>
<td>일단, 그것이 전에 온, <code>SchedulerStarted</code> 그 threw 포함</td>
</tr>
</tbody></table>
<ul>
<li><code>SchedulerStarted</code>는 그것을 설정하는 것을 해제합니다 : 루프, 타이머, 등록. 다음 시작은 다시 호출하고 중복하거나 나판 (4.11)을 찾을 수 없습니다.</li>
<li><strong>끊임없이 노력하는 일은 기억하고 건너날 수 있습니다.</strong> 영구 저장소는 시작이 실패하기 전에 최선을 다하고 복구를 다시 실행하지 않습니다 : 스케줄러는 이후 아무것도 불었다.</li>
<li><strong>종료는 그것을 기다립니다.</strong> 토큰을 취소하고, 종료된 토큰 안에 반환하기를 기다리십시오. 어떤 대기에서 토큰을 보유하고 있습니다. <code>Shutdown</code>을 찾아서 시작된 것을 중지합니다.</li>
<li><code>RAMJobStore</code>로 설정할 수 없는 가게는 아무것도 없습니다.</li>
</ul>
<h2 id="the-contract-that-is-easy-to-get-wrong">잘못된 것을 쉽게 얻을 수있는 계약 설명</h2>
<h3 id="the-fire-cycle">실행 사이클</h3>
<p>취득 배치 당 한 번, 순서에서:</p>
<ol>
<li><strong>AcquireNextTriggersAndFireDue(TriggerAcquisitionRequest request, ct)</strong> — 스케줄러의 호출. 기본 인터페이스 멤버는 <code>AcquireNextTriggers</code>를 호출하고 <code>Pending</code>의 모든 것을 반환하므로 저장소은 구현하지 않습니다. <code>TriggersFired</code>로 인해 트리거를 이미 불이 켜지면 <code>TriggerAcquisitionResult.Due</code> 및 <code>Fired</code>, 색인 정렬 및 <code>Pending</code>에서 나머지를 반환합니다.</li>
<li><strong>AcquireNextTriggers(TriggerAcquisitionRequest request, ct)</strong> - 예비 트리거. <code>request.NoLaterThan</code>보다 1 대의 실행를 결코 반환하지 마십시오, 또는 <code>request.MaxCount</code>보다 더.</li>
<li><strong>TriggersFired(triggers, ct)</strong> - <code>Pending</code> 트리거에 호출하면됩니다. 목록이 입력, 인덱스 정렬과 같은 길이를 반환합니다. 콜러는 <code>triggers[i]</code>에 대한 <code>results[i]</code>를 읽습니다. 처리 할 수없는 한 가지에 대해 모든 <code>TriggerFiredResult.Failed(exception)</code> 후 실행을 피해야한다 트리거 <code>TriggerFiredResult.NotFired</code>를 사용하십시오.</li>
<li><strong>TriggeredJobComplete(trigger, jobDetail, instruction, ct)</strong> - 실행는 위에 있습니다. 이 <code>[DisallowConcurrentExecution]</code> 작업의 주사를 해제하고, 심지어는 일이 결코 ran 일 때 호출됩니다. <code>ReleaseAcquiredTrigger</code>는 트리거에 불과하지 않고 실행을 얻지 않습니다.</li>
</ol>
<p><code>TimeSpan GetAcquireRetryDelay(int failureCount)</code>은 <code>AcquireNextTriggers</code> 실패를 반복 한 후 호출됩니다. 20 밀리 초와 10 분 사이에 반환합니다.</p>
<h3 id="trigger-state">트리거 상태</h3>
<p>모든 저장소 <code>StoredTriggerState</code> (nine member) 및 <code>TriggerState</code>를 한 가지 기능을 통해보고, 그래서 저장 동의 :</p>
<pre data-lang="csharp"><code>TriggerState reported = TriggerStateResolver.Resolve(stored, isExecuting);</code></pre>
<ul>
<li>선행: <strong>None &gt; Error &gt; Paused &gt; Executing &gt; Blocked &gt; Complete &gt; Normal</strong>. 연산자가 그에 행동해야하기 때문에 일시 중지 및 오류 승리; 이 뒤에 siblings에서 실행 트리거를 말하는 것을 막힌 동작.</li>
<li><code>Waiting</code>로 저장된 값이 <code>Normal</code>로 읽을 수 없는 인식이 없습니다.</li>
<li>누락된 트리거는 <code>Deleted</code>로보고 된 <code>TriggerState.None</code>로 읽습니다.</li>
<li><code>StoredTriggerStates.ToStoredValue()</code> / <code>FromStoredValue()</code> 맵을 사용하여 persisted 문자열에서.</li>
</ul>
<h3 id="queries">Queries</h3>
<p>6 페이지 <code>Query…</code> 회원은 요약됩니다.</p>
<ul>
<li>그룹에 의해 주문, 그 이름, ordinal. 실행 인스턴스는 실행 인스턴스를 세 번째 키로 추가, 한 트리거는 비행에서 몇 가지를 가질 수 있기 때문에.</li>
<li><code>HasMore</code>은 정확합니다. <code>Take</code>를 과거에 한 줄을 읽으십시오.</li>
<li><code>TotalCount</code>은 요청 시에만 가능합니다. <code>Take = 0</code>는 <code>IncludeTotalCount = true</code>의 행 쿼리를 건너 뛰고 있습니다.</li>
</ul>
<p><code>QueryFireInstances</code>은 클러스터를 덮는 경우 두드러지게 저장됩니다. 그렇지 않으면이 프로세스. <code>FireInstance.JobKey</code>는 <code>null</code>이고 실행는 <code>Acquired</code>만입니다.</p>
<h3 id="cluster-nodes">클러스터 노드</h3>
<p><code>QueryClusterNodes(ct)</code> 반환 <code>ClusterNode</code>s, unpaged:</p>
<ul>
<li>현재 노드는 항상 먼저, <code>IsCurrentNode = true</code>과는 하나, 또는 저장이 기록이 없다는 것을. 나머지는 인스턴스 ID, ordinal에 따라.</li>
<li>회원없이 저장은 노드, <code>ClusterNodeState.Alive</code>, <code>LastCheckInUtc</code> 및 <code>CheckInInterval</code> <code>null</code>, 그래서 콜러는 <code>Clustered</code>를 먼저 체크하지 않아야 합니다.</li>
<li>회원 목록으로 저장되어 있는 모든 기록된 노드는 아직 swept를 포함하지 않고, <code>State</code>을 실패한 패스로 동일한 사전화하기로 결정합니다. <code>Overdue</code>는 놓인 체크 인입니다. <code>Failed</code>는 저장이 노드의 작업을 수행 할 때입니다.</li>
</ul>
<h3 id="interrupt-requests">Interrupt 요청</h3>
<p>4.6에서 두 개의 기본 인터페이스 멤버는 다른 노드가 실행하는 것을 중단하는 것을 수행합니다.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>스케줄러가 호출합니다</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>ValueTask&lt;bool&gt; RequestInterrupt(fireInstanceId)</code></td>
<td><code>Interrupt</code>과 <code>InterruptFireInstance</code>에서 <code>Clustered</code>가 <code>true</code>인 경우, 각 실행을 위해 스스로 중단하지 않았습니다. 요청이 기록되었을 때 <code>true</code> 응답</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>ValueTask&lt;List&lt;string&gt;&gt; GetInterruptRequests()</code></td>
<td>이 노드의 요청을 수행 할 때, 그 다음 중단</td>
<td>빈 목록</td>
</tr>
</tbody></table>
<ul>
<li>제출 서류 제출 서류 제출 서류는 제출 완료 시 진행됩니다.</li>
<li>응답은 실행만 실행하고, <code>GetInterruptRequests</code>에서 이 노드의 만.</li>
<li>4.6 스케줄러는 ADO.NET 저장소의 체크 인 후 <code>GetInterruptRequests</code>을 읽습니다. 자신의 저장소은 요청되지 않습니다. 따라서 스케줄러가 전달되지 않습니다.</li>
<li>4.9에서 스케줄러는 읽는 동안 읽는 것을 건너 뛰고 있습니다.</li>
<li>4.7에서 <code>QueryFireInstances</code>은 요청을 운반하는 실행에 <code>FireInstance.InterruptRequestedUtc</code>를 설정할 수 있으므로 대쉬보드와 HTTP API는 종료를 보여줍니다. 왼쪽 <code>null</code>, 아무것도 표시되지 않습니다.</li>
<li><code>DelegatingJobStore</code> 모두 전달.</li>
</ul>
<h3 id="bulk-members">대량 회원</h3>
<p><code>PauseJobs(keys)</code>, <code>ResumeTriggers(keys)</code> 및 <code>DeleteJobs(keys)</code> 기본과 같은 키 세트 회원은 단일 키 회원 (키 당 한 잠금 또는 둥근 여행)을 반복합니다. 저장소이 한 패스에서 할 수 있다는 것을 배제하십시오.</p>
<h3 id="storing-a-trigger-paused">트리거를 일시적으로 중단하는 것</h3>
<p>4.4에서, <code>AddTriggerOptions</code> 및 <code>ScheduleJobOptions</code>는 <code>Paused</code>, <code>PauseReason</code> 및 <code>PauseRequestedBy</code>를 나릅니다.</p>
<table>
<thead>
<tr>
<th><code>bool SupportsStoringPaused</code></th>
<th>스케줄러가 무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code>, 기본값</td>
<td><code>Replace</code>을 혼자 저장 한 후 <code>PauseTriggerWith</code>로 각 트리거를 일시 중지합니다. 부적 트리거는 사이에서 실행을 수 있습니다.</td>
</tr>
<tr>
<td><code>true</code></td>
<td>저장소을 옵션으로 손; 저장소은 각 트리거를 일시적으로 저장합니다</td>
</tr>
</tbody></table>
<p><code>true</code>에 응답하려면 <code>AddTrigger</code> 또는 <code>ScheduleJobs</code>의 나머지와 동일한 작업에서 각 트리거를 일시적으로 저장하십시오.</p>
<ul>
<li><code>[DisallowConcurrentExecution]</code> 작업이 실행되는 동안 일시적으로 차단.</li>
<li><code>PauseTriggerWith</code>로 기록, 잘라서 각인된 것과 같이. 대체된 트리거에, 그것은 오래된 기록을 대체합니다.</li>
<li>계속 유지; 스케줄러는 저장소에 도달하기 전에 하나를 거부.</li>
</ul>
<p><code>DelegatingJobStore</code>는 내부 저장소 답변을 답변합니다.</p>
<h3 id="replacing-a-trigger-keeping-its-pause">트리거를 눌려서 일시 중지를 유지한다</h3>
<p>4.11에서 <code>ReplaceTriggerWith(key, trigger, RescheduleJobOptions)</code>은 <code>RescheduleJobWith</code> 통화이며, 시작이 선포 된 트리거를 통해 전달하고 일시 중지를 유지하고 있습니다. 스케줄러는 <code>ReplaceTrigger</code>을 아무 것도 묻지 않는 옵션으로 호출합니다.</p>
<table>
<thead>
<tr>
<th>당신의 저장소</th>
<th>무슨 일이 일어나는지</th>
</tr>
</thead>
<tbody><tr>
<td>설명하지 않는 것이, 기본값입니다.</td>
<td><code>GetTriggerState</code> 및 <code>GetTriggerPause</code>를 읽고 <code>ReplaceTrigger</code>를 호출하면 <code>PauseTriggerWith</code>로 교체를 일시 중지합니다. 교체는 사이로 인수 될 수 있으며 일시 중지는 새로운 날짜입니다.</td>
</tr>
<tr>
<td>Overrides it</td>
<td>교체로 동일한 작업에 일시 중지를 결정합니다.</td>
</tr>
</tbody></table>
<p>그것을 override하기 위해, 교체되는 트리거에서 결정하십시오, 자물쇠의 밑에 파악:</p>
<ul>
<li><code>Paused</code> 또는 텍스트 : <code>PauseTriggerWith</code> 스탬프로 각인 된 그 기록과 함께 교체 일시 중지합니다.</li>
<li><code>KeepPause</code>, 트리거가 일시적으로 교체 될 때 : 기록 <code>GetTriggerPause</code> 답변과 함께 사용 된 교체를 저장, 그 시간이 포함.</li>
<li>그렇지 않으면 <code>ReplaceTrigger</code>이 무엇인지. 작업이 실행되는 동안 일시 차단; 연속 유지는 기다리고 있습니다.</li>
</ul>
<p><code>DelegatingJobStore</code>는 그것을 전달합니다. <code>DelegatingJobStore</code>에서 파생하지 않고 다른 저장소은 너무 전달하거나, 각 시작은 3 개의 통화로 일시적 트리거의 일시 중지를 유지합니다.</p>
<h3 id="two-properties-that-are-answers-not-settings">두 가지 속성은 답변, 설정하지 않습니다</h3>
<p><code>bool Clustered</code>과 <code>bool SupportsPersistence</code>는 읽기 전용입니다. 저장이 무엇인지 설명합니다. <code>false</code>를 반환하지 않는 저장소.</p>
<h2 id="narrowing-what-a-node-picks-up">노드가 어떻게 떠난지</h2>
<p><code>TriggerAcquisitionRequest</code>은 기록이므로 <code>DelegatingJobStore</code>는 <code>with</code> <code>with</code>을 다시 작성할 수 있으므로 대부분의 5개의 트리거를 한 번에 가져가야 합니다.</p>
<pre data-lang="csharp"><code>public sealed class BudgetedJobStore(IJobStore inner, int nodeBudget) : DelegatingJobStore(inner)
{
    public override ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        return base.AcquireNextTriggers(Narrow(request), cancellationToken);
    }

    // The same request, rewritten the same way, so the inner store still fires what is due on acquisition.
    public override ValueTask&lt;TriggerAcquisitionResult&gt; AcquireNextTriggersAndFireDue(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        return InnerJobStore.AcquireNextTriggersAndFireDue(Narrow(request), cancellationToken);
    }

    private TriggerAcquisitionRequest Narrow(TriggerAcquisitionRequest request)
    {
        return request with { MaxCount = Math.Min(request.MaxCount, nodeBudget) };
    }
}</code></pre>
<blockquote class="warn">
<p><code>MaxCount</code> 규칙을 낮추는 <code>MaxCount</code>, 결코 그것을 올리지 마십시오. Lock-free 또는 lock 취득은 원래 요청에서 선택되므로, 제기 된 수는 그 후만 붙잡고 surplus는 해제 및 재조합 : 침묵 성능 비용, 손상되지 않습니다.</p>
</blockquote>
<p>장식자는 모든 인수 시도에서 실행되므로 시간 기반 규칙 (보존 창과 같이)은 다시 시작없이 효과를 가져다줍니다.</p>
<h3 id="excluding-job-types-from-acquisition">인수로부터 작업 유형</h3>
<p><code>ExcludedJobTypeNames</code>을 전체 작업 유형을 쇠퇴로 설정하십시오. 모든 배송된 저장소은 <code>MaxCount</code>에 대한 행 수를 전합니다. SQL, <code>RAMJobStore</code>의 ADO.NET 저장소는 후보자를 건너 뛰기 위해.</p>
<pre data-lang="csharp"><code>public sealed class MaintenanceWindowJobStore(IJobStore inner, IMaintenanceWindow window)
    : DelegatingJobStore(inner)
{
    // JobType.FullName is the spelling the store persists - "Namespace.TypeName, AssemblyName".
    // Type.FullName carries no assembly name and would never match a stored row.
    private static readonly string reportingJobTypeName = new JobType(typeof(ReportingJob)).FullName;

    public override ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        // Asked again on every acquisition, so a window that opens between two of them takes effect on
        // the next one without restarting anything.
        if (!window.IsOpen)
        {
            return base.AcquireNextTriggers(request, cancellationToken);
        }

        return base.AcquireNextTriggers(
            request with { ExcludedJobTypeNames = [reportingJobTypeName] },
            cancellationToken);
    }
}</code></pre>
<ul>
<li><code>JobType.FullName</code> (<code>Namespace.TypeName, AssemblyName</code>), <code>TriggerAcquireResult.JobTypeName</code> 및 <code>JOB_CLASS_NAME</code>의 문자열을 사용합니다. <code>Type.FullName</code>는 어셈블리가 부족하고 결코 일치하지 않습니다.</li>
<li>일치는 prefix 또는 wildcard가없는 정확한 것입니다. SQL에서 <code>JOB_CLASS_NAME</code> 콜레이션을 따르십시오. 메모리에서 ordinal입니다.</li>
<li>Quartz 2.x 또는 3.x에 의해 작성된 행은 구형 철자, 결코 rewritten을 사용하지 않으며 일치하지 않을지도 모릅니다.</li>
<li>대부분의 1000 비 빈 항목 (Oracle's <code>IN</code> 목록 제한)에서 요청이 내장되면 확인.</li>
</ul>
<h2 id="the-ado-net-store-is-not-a-base-class">ADO.NET 저장소는 기본 클래스가 아닙니다</h2>
<p><code>AdoJobStoreBase</code>, <code>LocalTransactionJobStore</code> 및 <code>ExternalTransactionJobStore</code>는 내부입니다. <code>quartz.jobStore.type</code>는 여전히 그 이름을 붙이고, 그래서 구성 파일이 변경할 필요가 없습니다. 코드에서 <code>UsePersistentStore()</code>는 로컬 트랜스 액션 스토어와 <code>store.UseAmbientTransactions()</code>를 다른 콜백 내부에 구축합니다.</p>
<p>결코 잘 일하지 않았다 : 두 개의 추상 중 하나 아래 각 <code>protected</code> 구성원은 <code>AddJob(job, …)</code> 이외의 공공 회원 (<code>AddJob(conn, …)</code>)의 연결 스테이킹 트윈입니다. 공개 한 자물쇠와 쌍둥이는 작업을 수행하므로 절반의 작업을 overriding합니다.</p>
<table>
<thead>
<tr>
<th>당신이 overriding</th>
<th>조치 방법</th>
</tr>
</thead>
<tbody><tr>
<td>Narrowing 인수</td>
<td><code>DelegatingJobStore</code>, 요청을 다시 작성 — 노드가 어떻게 선택했는지 좁은보기 <a href="#/quartz-4.x/how-tos/custom-job-store#narrowing-what-a-node-picks-up">↗ 노드가 어떻게 떠난지</a></td>
</tr>
<tr>
<td>로깅, 미터, 임산부 라우팅, 결함 주입</td>
<td><code>DelegatingJobStore</code> 설명 — 저장을 장식. <a href="#/quartz-4.x/how-tos/custom-job-store#decorating-a-store">↗ 저장소을 장식하는 설명</a></td>
</tr>
<tr>
<td>관계 데이터베이스 Quartz 배는 방언을 위한</td>
<td><a href="#/quartz-4.x/how-tos/dialect-delegate">새 데이터베이스용 드라이버 델리게이트</a></td>
</tr>
<tr>
<td>드라이버의 고장을 재발급으로 분류</td>
<td><code>AdoJobStoreOptions.IsTransient</code> 설명 — 어떤 계산을 일시적으로 볼 수 있습니다. <a href="#/quartz-4.x/operations#what-counts-as-transient">↗ 일시적 오류 판단 기준</a></td>
</tr>
<tr>
<td>배송된 저장소에서 다른 거래 모델</td>
<td><code>IJobStore</code>을 구현; 배송이 거의 맞으면, 문제가 열립니다 <a href="https://github.com/quartznet/quartznet/issues">↗ open an issue</a></td>
</tr>
</tbody></table>
<h2 id="rebuilding-jobs-and-triggers">Rebuilding 작업과 트리거</h2>
<p>데이터 백업 재구성 <code>IJobDetail</code> 및 <code>IOperableTrigger</code>를 읽는 저장소 :</p>
<ul>
<li><code>JobBuilder</code>을 통해 작업, 유일한 지원 경로 (<code>JobDetailImpl</code> 내부), ADO 저장소에서.</li>
<li><strong>Triggers는 직접 건설될 수 있습니다.</strong> <code>Quartz.Impl.Triggers.*TriggerImpl</code>과 추상 <code>TriggerBase</code>는 공개이며, 모든 5는 하위 클래스입니다. 내장 serializer에서 파생 된 serializer와 함께 subclassed 트리거를 쌍; <code>BuiltInTriggerSerializerDerivationTest</code>는 JSON 패키지 모두에서 모두 감시합니다. 사용자 정의 트리거 유형의 Persisting 참조. <a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">↗ 사용자 정의 트리거 저장하기</a></li>
</ul>
<h2 id="testing-one">테스트 하나</h2>
<ul>
<li><strong>Behaviour</strong>: <code>UseJobStore&lt;MyStore&gt;()</code>과 <code>IScheduler</code>를 통해 Assert로 저장소에 실제 스케줄러를 실행; 이 운동은 실행 사이클의 주문.</li>
<li>계약: 주문, <code>HasMore</code> 및 <code>Take = 0</code> 카운트는 혼자 저장소에서 테스트 할 수 있습니다.</li>
<li>결함 취급: <code>DelegatingJobStore</code>에 저장소을 감싸고 한 회원이 실패합니다.</li>
</ul>
<p><a href="#/quartz-4.x/tutorial/testing">테스트</a> 보기</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>작업 스토어 — 배송된 저장소과 그들이 보장하는 것 <a href="#/quartz-4.x/tutorial/job-stores">↗ 작업 저장소</a></li>
<li>새로운 데이터베이스의 드라이버 Delegate - 관계 데이터베이스에 적합한 솔기 <a href="#/quartz-4.x/how-tos/dialect-delegate">↗ 새 데이터베이스용 드라이버 델리게이트</a></li>
<li><a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">Querying Jobs and Triggers</a> — 촉구에서 쿼리 계약,</li>
</ul>
`,
  en: `<p><code>IJobStore</code> holds scheduling data. Quartz ships an in-memory store and an ADO.NET store; implement the public
interface to keep the data elsewhere (a document database, a key-value store, a service).</p>
<table>
<thead>
<tr>
<th>You want to</th>
<th>Do this</th>
</tr>
</thead>
<tbody><tr>
<td>Add behaviour around an existing store — logging, metrics, tenant routing, fault injection</td>
<td>derive from <code>DelegatingJobStore</code></td>
</tr>
<tr>
<td>Support a <strong>relational</strong> database Quartz does not ship a dialect for</td>
<td>write an <a href="#/quartz-4.x/how-tos/dialect-delegate"><code>IDriverDelegate</code></a>, not a store</td>
</tr>
<tr>
<td>Keep scheduling data somewhere that is not a relational database</td>
<td>implement <code>IJobStore</code> directly</td>
</tr>
<tr>
<td>Manage transactions differently from either shipped ADO.NET store</td>
<td>implement <code>IJobStore</code> directly — see <a href="#/quartz-4.x/how-tos/custom-job-store#the-ado-net-store-is-not-a-base-class">The ADO.NET store is not a base class</a></td>
</tr>
</tbody></table>
<h2 id="decorating-a-store">Decorating a store</h2>
<p><code>DelegatingJobStore</code> forwards every operation to another store; every member is <code>virtual</code>:</p>
<pre data-lang="csharp"><code>public sealed class MetricsJobStore(IJobStore inner, IMeterFactory meters) : DelegatingJobStore(inner)
{
    private readonly Histogram&lt;double&gt; acquireDuration = meters
        .Create("App.Quartz")
        .CreateHistogram&lt;double&gt;("app.quartz.acquire.duration", "s");

    public override async ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        long start = Stopwatch.GetTimestamp();
        try
        {
            return await base.AcquireNextTriggers(request, cancellationToken);
        }
        finally
        {
            acquireDuration.Record(Stopwatch.GetElapsedTime(start).TotalSeconds);
        }
    }
}</code></pre>
<pre data-lang="csharp"><code>q.UseJobStore(sp =&gt; new MetricsJobStore(
    ActivatorUtilities.CreateInstance&lt;RAMJobStore&gt;(sp),
    sp.GetRequiredService&lt;IMeterFactory&gt;()));</code></pre>
<p><code>protected IJobStore InnerJobStore</code> reaches the real store through any number of layers. A store that keeps
data somewhere new implements <code>IJobStore</code> instead.</p>
<blockquote>
<p><strong>TIP</strong> 
The shipped stores cannot be derived from: <code>RAMJobStore</code> is sealed and the ADO.NET stores are internal.
<code>RAMJobStore</code> mutates several indexes under one lock in a fixed order and notifies after releasing it, which
no override could preserve. Wrap it instead.</p>
</blockquote>
<h3 id="forward-acquirenexttriggersandfiredue-to-keep-firing-on-acquisition">Forward <code>AcquireNextTriggersAndFireDue</code> to keep firing on acquisition</h3>
<p>The scheduler calls <code>AcquireNextTriggersAndFireDue</code>. The shipped stores fire the triggers already due in the
operation that acquires them; on a persistent store that saves a transaction a round.
<code>DelegatingJobStore</code> does not forward it: it answers through its own <code>AcquireNextTriggers</code> and fires
nothing, so an override of <code>AcquireNextTriggers</code> or <code>TriggersFired</code> still sees every trigger. The decorator
keeps working, at two transactions a round. Forward the call to keep the saving:</p>
<pre data-lang="csharp"><code>public sealed class RoundCountingJobStore(IJobStore inner) : DelegatingJobStore(inner)
{
    private long rounds;

    public long Rounds =&gt; Interlocked.Read(ref rounds);

    // The member the scheduler calls. Forwarded, the inner store fires what is already due in the
    // transaction that acquires it. Left to DelegatingJobStore, it fires nothing, and the scheduler
    // fires every trigger in a second transaction.
    public override ValueTask&lt;TriggerAcquisitionResult&gt; AcquireNextTriggersAndFireDue(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        Interlocked.Increment(ref rounds);
        return InnerJobStore.AcquireNextTriggersAndFireDue(request, cancellationToken);
    }
}</code></pre>
<p>A decorator that rewrites the request forwards it rewritten, as <code>BudgetedJobStore</code> in
<a href="#/quartz-4.x/how-tos/custom-job-store#narrowing-what-a-node-picks-up">Narrowing what a node picks up</a> does.</p>
<h2 id="registering-a-store">Registering a store</h2>
<p>All four overloads register a singleton, keyed by scheduler name for a named scheduler:</p>
<pre data-lang="csharp"><code>q.UseJobStore&lt;MyStore&gt;();                          // container-constructed
q.UseJobStore&lt;MyStore, MyStoreOptions&gt;(o =&gt; …);    // plus its own options type
q.UseJobStore(existingInstance);                   // one you built
q.UseJobStore(sp =&gt; new MyStore(…));               // a factory, e.g. for a decorator</code></pre>
<p>The generic forms construct the store with <code>ActivatorUtilities</code> from a <em>scheduler-scoped</em> view of the
container, so it behaves the same under a named scheduler. Take what you need:</p>
<pre data-lang="csharp"><code>public sealed class DocumentJobStore(
    ISchedulerSignaler signaler,
    ITypeLoader typeLoader,
    TimeProvider timeProvider,
    IObjectSerializer serializer,
    IOptions&lt;MyStoreOptions&gt; options,
    ILogger&lt;DocumentJobStore&gt; logger) : IJobStore
{
    // ...
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Registration is <code>TryAdd</code>, so <strong>first wins</strong>. <code>UseInMemoryStore()</code> and <code>UsePersistentStore(…)</code> also register
a store: call <code>UseJobStore&lt;MyStore&gt;()</code> instead of them, not after.</p>
<p>A <code>TOptions</code> resolved through <code>IOptions&lt;TOptions&gt;</code> must keep its public parameterless constructor when the
application is trimmed.</p>
</blockquote>
<h2 id="initialize-and-identity">Initialize and identity</h2>
<pre data-lang="csharp"><code>ValueTask Initialize(SchedulerIdentity identity, CancellationToken cancellationToken = default);</code></pre>
<p>Called once, after the scheduler is built and before plugins initialize. The constructor supplies the type
loader, signaler and time provider; <code>Initialize</code> supplies the identity, which is settled only after the
graph is built, and is where to verify a schema, open a connection or start a background scan.</p>
<p><code>SchedulerIdentity</code> carries <code>SchedulerName</code> and <code>InstanceId</code>, both required. <strong>Record the instance id against
the firings this node owns</strong>, so <code>QueryFireInstances</code> can say which node runs what.</p>
<h2 id="starting-resuming-and-shutting-down">Starting, resuming and shutting down</h2>
<table>
<thead>
<tr>
<th>Member</th>
<th>Called</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerStarted(ct)</code></td>
<td>On the scheduler's first start, until it returns. <strong>Again after it threw</strong>, by the next start</td>
</tr>
<tr>
<td><code>SchedulerPaused(ct)</code></td>
<td>When the scheduler stops firing: <code>Standby</code>, and the start of <code>Shutdown</code></td>
</tr>
<tr>
<td><code>SchedulerResumed(ct)</code></td>
<td>On a start after <code>Standby</code>. Never instead of a <code>SchedulerStarted</code> that has not returned</td>
</tr>
<tr>
<td><code>Shutdown(ct)</code></td>
<td>Once, whatever came before it, a <code>SchedulerStarted</code> that threw included</td>
</tr>
</tbody></table>
<ul>
<li><strong>A <code>SchedulerStarted</code> that throws releases what it set up</strong>: a loop, a timer, a registration. The next start
calls it again, and must find nothing to duplicate or orphan (4.11).</li>
<li><strong>Work that committed may be remembered and skipped.</strong> The persistent store does not run a recovery again
that committed before its start failed: the scheduler has fired nothing since.</li>
<li><strong>A shutdown waits for it.</strong> It cancels its token and waits for it to return, within the shutdown's own
token. Honour the token in any wait. A call that outlasts that finds <code>Shutdown</code> called beside it, and stops
what it started.</li>
<li>A store with nothing to set up, as <code>RAMJobStore</code>, has nothing to do.</li>
</ul>
<h2 id="the-contract-that-is-easy-to-get-wrong">The contract that is easy to get wrong</h2>
<h3 id="the-fire-cycle">The fire cycle</h3>
<p>Once per acquisition batch, in order:</p>
<ol>
<li><strong><code>AcquireNextTriggersAndFireDue(TriggerAcquisitionRequest request, ct)</code></strong> — the scheduler's call. The
default interface member calls <code>AcquireNextTriggers</code> and returns everything in <code>Pending</code>, so a store need
not implement it. One that does fires the triggers already due as <code>TriggersFired</code> would, in
<code>TriggerAcquisitionResult.Due</code> and <code>Fired</code>, index-aligned, and returns the rest in <code>Pending</code>.</li>
<li><strong><code>AcquireNextTriggers(TriggerAcquisitionRequest request, ct)</code></strong> — reserve triggers. Never return one
firing later than <code>request.NoLaterThan</code>, or more than <code>request.MaxCount</code>.</li>
<li><strong><code>TriggersFired(triggers, ct)</code></strong> — called for the <code>Pending</code> triggers once they are due. <strong>Return a list
the same length as the input, index-aligned</strong>; the caller reads <code>results[i]</code> against <code>triggers[i]</code>. Use
<code>TriggerFiredResult.NotFired</code> for a trigger that should not fire after all and
<code>TriggerFiredResult.Failed(exception)</code> for one that could not be processed.</li>
<li><strong><code>TriggeredJobComplete(trigger, jobDetail, instruction, ct)</code></strong> — the firing is over. This releases a
<code>[DisallowConcurrentExecution]</code> job's siblings, and is called even when the job never ran.
<code>ReleaseAcquiredTrigger</code> is only for a trigger acquired and never fired.</li>
</ol>
<p><code>TimeSpan GetAcquireRetryDelay(int failureCount)</code> is called after repeated <code>AcquireNextTriggers</code> failures.
Return between 20 milliseconds and 10 minutes.</p>
<h3 id="trigger-state">Trigger state</h3>
<p>Every store stores <code>StoredTriggerState</code> (nine members) and reports <code>TriggerState</code> through one function, so
stores agree:</p>
<pre data-lang="csharp"><code>TriggerState reported = TriggerStateResolver.Resolve(stored, isExecuting);</code></pre>
<ul>
<li>Precedence: <strong><code>None &gt; Error &gt; Paused &gt; Executing &gt; Blocked &gt; Complete &gt; Normal</code></strong>. Paused and error win
because an operator must act on them; executing beats blocked to tell the running trigger from siblings
gated behind it.</li>
<li>An unrecognised stored value reads as <code>Waiting</code>, reported as <code>Normal</code>.</li>
<li>A missing trigger reads as <code>Deleted</code>, reported as <code>TriggerState.None</code>.</li>
<li><code>StoredTriggerStates.ToStoredValue()</code> / <code>FromStoredValue()</code> map to and from the persisted strings.</li>
</ul>
<h3 id="queries">Queries</h3>
<p>The six paged <code>Query…</code> members are abstract:</p>
<ul>
<li><strong>Order by group, then name, ordinal.</strong> Fire instances add fire instance id as a third key, since one
trigger can have several in flight.</li>
<li><strong><code>HasMore</code> is exact.</strong> Read one row past <code>Take</code>.</li>
<li><strong><code>TotalCount</code> only when asked.</strong> <code>Take = 0</code> with <code>IncludeTotalCount = true</code> skips the row query.</li>
</ul>
<p><code>QueryFireInstances</code> covers the cluster if firings are stored durably, otherwise this process.
<code>FireInstance.JobKey</code> is <code>null</code> while a firing is only <code>Acquired</code>.</p>
<h3 id="cluster-nodes">Cluster nodes</h3>
<p><code>QueryClusterNodes(ct)</code> returns <code>ClusterNode</code>s, unpaged:</p>
<ul>
<li><strong>The current node is always first, and the only one with <code>IsCurrentNode = true</code></strong>, whether or not the
store has a record of it. The rest follow by instance id, ordinal.</li>
<li><strong>A store without membership returns only that node</strong>, <code>ClusterNodeState.Alive</code>, with <code>LastCheckInUtc</code> and
<code>CheckInInterval</code> <code>null</code>, so callers need not check <code>Clustered</code> first.</li>
<li>A store with membership lists every recorded node, including dead ones not yet swept, and decides
<code>State</code> with <strong>the same predicate as its failover pass</strong>. <code>Overdue</code> is a missed check-in; <code>Failed</code> is
when the store takes over the node's work.</li>
</ul>
<h3 id="interrupt-requests">Interrupt requests</h3>
<p>From 4.6, two default interface members carry an interrupt asked of a firing another node runs:</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>The scheduler calls it</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>ValueTask&lt;bool&gt; RequestInterrupt(fireInstanceId)</code></td>
<td>From <code>Interrupt</code> and <code>InterruptFireInstance</code> when <code>Clustered</code> is <code>true</code>, for each executing firing it did not interrupt itself. Answer <code>true</code> when the request was recorded</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>ValueTask&lt;List&lt;string&gt;&gt; GetInterruptRequests()</code></td>
<td>To find this node's firings that carry a request, which it then interrupts</td>
<td>an empty list</td>
</tr>
</tbody></table>
<ul>
<li>Record the request on the firing's own record, so it goes when the firing completes.</li>
<li>Answer only executing firings, and only this node's from <code>GetInterruptRequests</code>.</li>
<li>In 4.6 the scheduler reads <code>GetInterruptRequests</code> only after a check-in of the ADO.NET store. A store of
your own is not asked, so a request it records is not delivered by the scheduler.</li>
<li>From 4.9 the scheduler skips that read while it runs no firing.</li>
<li>From 4.7, <code>QueryFireInstances</code> can set <code>FireInstance.InterruptRequestedUtc</code> on a firing that carries a request,
so the dashboard and the HTTP API show it pending. Left <code>null</code>, nothing is shown.</li>
<li><code>DelegatingJobStore</code> forwards both.</li>
</ul>
<h3 id="bulk-members">Bulk members</h3>
<p>Key-set members such as <code>PauseJobs(keys)</code>, <code>ResumeTriggers(keys)</code> and <code>DeleteJobs(keys)</code> default to looping
the single-key member (one lock or round trip per key). Override those your store can do in one pass.</p>
<h3 id="storing-a-trigger-paused">Storing a trigger paused</h3>
<p>From 4.4, <code>AddTriggerOptions</code> and <code>ScheduleJobOptions</code> carry <code>Paused</code>, <code>PauseReason</code> and <code>PauseRequestedBy</code>.</p>
<table>
<thead>
<tr>
<th><code>bool SupportsStoringPaused</code></th>
<th>What the scheduler does</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code>, the default</td>
<td>Hands the store <code>Replace</code> alone, then pauses each trigger with <code>PauseTriggerWith</code>. A due trigger can fire in between</td>
</tr>
<tr>
<td><code>true</code></td>
<td>Hands the store the options; the store stores each trigger paused</td>
</tr>
</tbody></table>
<p>To answer <code>true</code>, store each trigger paused in the same operation as the rest of <code>AddTrigger</code> or <code>ScheduleJobs</code>:</p>
<ul>
<li>Paused-blocked while a <code>[DisallowConcurrentExecution]</code> job of it is running.</li>
<li>With its record, cut and stamped as <code>PauseTriggerWith</code> writes one. Over a replaced trigger, it replaces the old
record.</li>
<li>A continuation stays awaiting; the scheduler refuses one before it reaches the store.</li>
</ul>
<p><code>DelegatingJobStore</code> answers what its inner store answers.</p>
<h3 id="replacing-a-trigger-keeping-its-pause">Replacing a trigger, keeping its pause</h3>
<p>From 4.11, <code>ReplaceTriggerWith(key, trigger, RescheduleJobOptions)</code> is what <code>RescheduleJobWith</code> calls, and what
a start re-applies a declared trigger through, keeping its pause. The scheduler calls <code>ReplaceTrigger</code> for options
that ask for nothing.</p>
<table>
<thead>
<tr>
<th>Your store</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td>Does not override it, the default</td>
<td>Reads <code>GetTriggerState</code> and <code>GetTriggerPause</code>, calls <code>ReplaceTrigger</code>, then pauses the replacement with <code>PauseTriggerWith</code>. The replacement can be acquired in between, and the pause is dated anew</td>
</tr>
<tr>
<td>Overrides it</td>
<td>Decides the pause in the same operation as the replace</td>
</tr>
</tbody></table>
<p>To override it, decide from the trigger being replaced, under the lock the replace holds:</p>
<ul>
<li><code>Paused</code> or a text: store the replacement paused with that record, stamped as <code>PauseTriggerWith</code> stamps one.</li>
<li><code>KeepPause</code>, when the trigger replaced is paused: store the replacement paused with the record <code>GetTriggerPause</code>
answers for it, its time included.</li>
<li>Otherwise, what <code>ReplaceTrigger</code> does. Paused-blocked while the job runs; a continuation stays awaiting.</li>
</ul>
<p><code>DelegatingJobStore</code> forwards it. A store that wraps another without deriving from <code>DelegatingJobStore</code> forwards
it too, or every start keeps a paused trigger's pause in three calls.</p>
<h3 id="two-properties-that-are-answers-not-settings">Two properties that are answers, not settings</h3>
<p><code>bool Clustered</code> and <code>bool SupportsPersistence</code> are read-only: they describe what the store <em>is</em>. A store
that cannot cluster returns <code>false</code>.</p>
<h2 id="narrowing-what-a-node-picks-up">Narrowing what a node picks up</h2>
<p><code>TriggerAcquisitionRequest</code> is a record, so a <code>DelegatingJobStore</code> can rewrite it with <code>with</code>, for example to
take at most five triggers at a time:</p>
<pre data-lang="csharp"><code>public sealed class BudgetedJobStore(IJobStore inner, int nodeBudget) : DelegatingJobStore(inner)
{
    public override ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        return base.AcquireNextTriggers(Narrow(request), cancellationToken);
    }

    // The same request, rewritten the same way, so the inner store still fires what is due on acquisition.
    public override ValueTask&lt;TriggerAcquisitionResult&gt; AcquireNextTriggersAndFireDue(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        return InnerJobStore.AcquireNextTriggersAndFireDue(Narrow(request), cancellationToken);
    }

    private TriggerAcquisitionRequest Narrow(TriggerAcquisitionRequest request)
    {
        return request with { MaxCount = Math.Min(request.MaxCount, nodeBudget) };
    }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  The MaxCount rule
<strong>Lower</strong> <code>MaxCount</code>, never raise it. Lock-free or locked acquisition is chosen from the original request,
so a raised count is caught only afterwards and the surplus released and retried: a silent performance
cost, not corruption.</p>
</blockquote>
<p>The decorator runs on every acquisition attempt, so time-based rules (like the maintenance window below)
take effect without a restart.</p>
<h3 id="excluding-job-types-from-acquisition">Excluding job types from acquisition</h3>
<p>Set <code>ExcludedJobTypeNames</code> to decline whole job types. <strong>Every shipped store honours it</strong> before rows count
against <code>MaxCount</code>: the ADO.NET store in SQL, <code>RAMJobStore</code> by skipping candidates.</p>
<pre data-lang="csharp"><code>public sealed class MaintenanceWindowJobStore(IJobStore inner, IMaintenanceWindow window)
    : DelegatingJobStore(inner)
{
    // JobType.FullName is the spelling the store persists - "Namespace.TypeName, AssemblyName".
    // Type.FullName carries no assembly name and would never match a stored row.
    private static readonly string reportingJobTypeName = new JobType(typeof(ReportingJob)).FullName;

    public override ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        // Asked again on every acquisition, so a window that opens between two of them takes effect on
        // the next one without restarting anything.
        if (!window.IsOpen)
        {
            return base.AcquireNextTriggers(request, cancellationToken);
        }

        return base.AcquireNextTriggers(
            request with { ExcludedJobTypeNames = [reportingJobTypeName] },
            cancellationToken);
    }
}</code></pre>
<ul>
<li><strong>Use <code>JobType.FullName</code></strong> (<code>Namespace.TypeName, AssemblyName</code>), the string in
<code>TriggerAcquireResult.JobTypeName</code> and <code>JOB_CLASS_NAME</code>. <code>Type.FullName</code> lacks the assembly and never
matches.</li>
<li><strong>Matching is exact</strong>, with no prefix or wildcard. In SQL it follows the <code>JOB_CLASS_NAME</code> collation; in
memory it is ordinal.</li>
<li>Rows written by Quartz 2.x or 3.x may use an older spelling, which is never rewritten and will not match.</li>
<li>At most 1000 non-blank entries (Oracle's <code>IN</code> list limit), checked when the request is built.</li>
</ul>
<h2 id="the-ado-net-store-is-not-a-base-class">The ADO.NET store is not a base class</h2>
<p><code>AdoJobStoreBase</code>, <code>LocalTransactionJobStore</code> and <code>ExternalTransactionJobStore</code> are internal.
<code>quartz.jobStore.type</code> still names them, so configuration files need no change. In code, <code>UsePersistentStore()</code>
builds the local-transaction store and <code>store.UseAmbientTransactions()</code> inside its callback the other.</p>
<p>Deriving never worked well: each <code>protected</code> member below the two abstract ones is the connection-taking twin
of a public member (<code>AddJob(conn, …)</code> beside <code>AddJob(job, …)</code>); the public one locks and the twin does the
work, so overriding one changes half an operation.</p>
<table>
<thead>
<tr>
<th>What you were overriding for</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td>Narrowing acquisition</td>
<td><code>DelegatingJobStore</code>, rewriting the request — see <a href="#/quartz-4.x/how-tos/custom-job-store#narrowing-what-a-node-picks-up">Narrowing what a node picks up</a></td>
</tr>
<tr>
<td>Logging, metrics, tenant routing, fault injection</td>
<td><code>DelegatingJobStore</code> — see <a href="#/quartz-4.x/how-tos/custom-job-store#decorating-a-store">Decorating a store</a></td>
</tr>
<tr>
<td>A relational database Quartz ships no dialect for</td>
<td><a href="#/quartz-4.x/how-tos/dialect-delegate">A Driver Delegate for a New Database</a></td>
</tr>
<tr>
<td>Classifying one more of your driver's failures as retryable</td>
<td><code>AdoJobStoreOptions.IsTransient</code> — see <a href="#/quartz-4.x/operations#what-counts-as-transient">What counts as transient</a></td>
</tr>
<tr>
<td>A different transaction model from either shipped store</td>
<td>implement <code>IJobStore</code>; if the shipped stores nearly fit, <a href="https://github.com/quartznet/quartznet/issues">open an issue</a></td>
</tr>
</tbody></table>
<h2 id="rebuilding-jobs-and-triggers">Rebuilding jobs and triggers</h2>
<p>A store that reads data back reconstructs <code>IJobDetail</code> and <code>IOperableTrigger</code>:</p>
<ul>
<li><strong>Jobs go through <code>JobBuilder</code></strong>, the only supported path (<code>JobDetailImpl</code> is internal), as in the ADO
store.</li>
<li><strong>Triggers can be constructed directly.</strong> <code>Quartz.Impl.Triggers.*TriggerImpl</code> and the abstract
<code>TriggerBase</code> are public, and all five are subclassable. Pair a subclassed trigger with a serializer
derived from its public, unsealed built-in serializer; <code>BuiltInTriggerSerializerDerivationTest</code> guards
both, in both JSON packages. See <a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">Persisting a Custom Trigger Type</a>.</li>
</ul>
<h2 id="testing-one">Testing one</h2>
<ul>
<li><strong>Behaviour</strong>: run a real scheduler over your store with <code>UseJobStore&lt;MyStore&gt;()</code> and assert through
<code>IScheduler</code>; only this exercises the fire cycle's ordering.</li>
<li><strong>The contract</strong>: ordering, <code>HasMore</code> and the <code>Take = 0</code> count are testable on the store alone.</li>
<li><strong>Fault handling</strong>: wrap <em>your</em> store in a <code>DelegatingJobStore</code> to make one member fail.</li>
</ul>
<p>See <a href="#/quartz-4.x/tutorial/testing">Testing</a>.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/job-stores">Job Stores</a> — the shipped stores and what they guarantee</li>
<li><a href="#/quartz-4.x/how-tos/dialect-delegate">A Driver Delegate for a New Database</a> — the right seam for a relational database</li>
<li><a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">Querying Jobs and Triggers</a> — the query contract, from the caller's side</li>
</ul>
`
})
