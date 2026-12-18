// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/advanced-enterprise-features", {
  ko: `<p>클러스터는 여러 스케줄러 인스턴스가 하나의 데이터베이스를 공유합니다.</p>
<ul>
<li><strong>Load balancing:</strong> 이 노드는 트리거가 실행되는 것을 얻을 수 있습니다.</li>
<li>실패: 노드가 죽을 때, 다른 사람은 작업을 실행하고, 작업이 <code>RequestRecovery()</code>로 요청한 경우.</li>
</ul>
<p>클러스터링은 지속적 저장소을 필요로 합니다. <code>RAMJobStore</code>은 공유하지 않습니다. <code>LocalTransactionJobStore</code>를 사용하여 <code>UsePersistentStore</code>가 등록합니다.</p>
<h2 id="enabling-it">Enabling it</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        // every node in the cluster shares this name: it is what makes them one cluster
        options.InstanceName = "orders";

        // ...and each needs its own id. Generating one is the easy way to be sure.
        options.GenerateInstanceId = true;
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseClustering();
    });
});</code></pre>
<ul>
<li><code>InstanceName</code>은 각 노드와 동일해야 합니다. 각 행의 <code>SCHED_NAME</code> 열입니다. 다른 이름 공유 데이터베이스와 노드는 서로의 작업을 볼 수없는 두 개의 스케줄러, 클러스터가 아닙니다.</li>
<li><code>InstanceId</code>은 각 노드에 다르어야 합니다. 노드는 자체 체크인 행과 불이 있는 트리거를 인식합니다. <code>GenerateInstanceId = true</code> derives는 등록 된 <code>IInstanceIdGenerator</code> (기본 호스트 이름과 타임스탬프에 의해) 시작에서 시작 한 번; 이 의미하는 플랫 값 <code>AUTO</code>. <code>UseClustering()</code>는 <code>InstanceId</code>을 설정할 때 켜져 있어야 합니다. 위의 라인은 필요보다는 명시되지 않습니다. Quartz 이외의 노드가 노드를 지명할 때 명시된 ID를 설정하면 노드가 id로 트리거를 핀으로 꼿고 재시작을 살아야 하는 것을 필요로 합니다. <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a></li>
<li>저장 구성은 일치해야 합니다. 노드는 스레드 풀 크기와 기타 프로세스 로컬 설정과 다를 수 있지만 동일한 테이블, 테이블 접두사 및 serializer를 사용해야 합니다.</li>
</ul>
<p><code>UseClustering()</code>은 또한 데이터베이스 잠금에 회전; 클러스터링은하지 않고 작동하지 않습니다.</p>
<h2 id="tuning-the-check-in">체크 인을 조정하는 설명</h2>
<pre data-lang="csharp"><code>store.UseClustering(cluster =&gt;
{
    cluster.CheckinInterval = TimeSpan.FromSeconds(10);
    cluster.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
});</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>CheckinInterval</code></td>
<td><code>00:00:07.5</code></td>
<td>이 노드가 <code>QRTZ_SCHEDULER_STATE</code>에 "still live"를 쓰는 방법.</td>
</tr>
<tr>
<td><code>CheckinMisfireThreshold</code></td>
<td><code>00:00:07.5</code></td>
<td>다른 노드가 죽어서 트리거를 복구하기 전에 어떻게 놓친 체크 인 또 다른 노드가 기다립니다.</td>
</tr>
</tbody></table>
<ul>
<li>더 짧은 간격은 모든 노드에서 더 많은 데이터베이스 트래픽의 비용에서 죽은 노드를 곧게 공지합니다.</li>
<li>노드가 단 바빠지거나 느린 데이터베이스에 대해 죽은 경우 임계값을 올리십시오. false 긍정적 인 것은 실행 작업을 회복하므로 두 번 실행하십시오.</li>
</ul>
<blockquote class="danger">
<p><strong>DANGER</strong>는 별도의 기계에 클러스터링을 실행하지 않고 시계는 매우 정기적으로 실행되는 시간 동기화 서비스 (daemon)의 일부 형태로 동기화됩니다 (각 다른 두 번째로는 시계가 있어야합니다). <a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its">https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its</a>를 참조하면 이 작업을 수행하는 방법에 대한 무죄가 있습니다.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 결코 시작 (<code>scheduler.Start()</code>) 다른 인스턴스가 실행되는 데이터베이스 테이블의 동일한 세트에 대한 비 클러스터 된 인스턴스 (<code>Start()</code>). 당신은 심각한 데이터 손상을 얻을 수 있으며 확실히 erratic 행동을 경험할 수 있습니다.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> Monitor를 통해 노드가 충분한 CPU 리소스를 완성할 수 있도록 합니다. 일부 노드가 100 % CPU에있을 때, 그들은 작업 저장소와 다른 노드를 업데이트 할 수 없습니다이 작업을 잃고 재 실행에 의해 복구.</p>
</blockquote>
<h3 id="batching-trigger-acquisition">Batching 트리거 인수</h3>
<p>스케줄러는 트리거를 인수하면 배치에 불이 켜집니다. <code>MaxBatchSize</code> 기본값은 <code>0</code>, 자동 :</p>
<table>
<thead>
<tr>
<th>저장소</th>
<th>인수 당 Triggers</th>
</tr>
</thead>
<tbody><tr>
<td>Persistent, 클러스터 또는 아닙니다.</td>
<td>스레드 풀 <code>MaxConcurrency</code>에</td>
</tr>
<tr>
<td>메모리에</td>
<td>1</td>
</tr>
</tbody></table>
<ul>
<li>영구 저장소 배치. 둥근 거기는 둥근 여행 및 투입, 그래서 1개의 둥근 각 트리거를 위해 이미 실행 당 더 싼.</li>
<li><strong>클러스터에서 둥근은 그것을 필요로 할 때만 잠금을 걸립니다.</strong> 4.6 이후, 그 트리거는 모든 것을 자체에 실행할 수 없습니다 <code>TRIGGER_ACCESS</code> 잠금, 어떤 크기; 연속 작업, <code>Skip</code>, <code>BufferOne</code> 또는 <code>CancelPrevious</code> 트리거 또는 클러스터에 대 한 제한. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free 실행 라운드</a>를 참조하십시오. 4.3에서 일괄 측정된 이득은 클러스터를 섞는 것입니다. <a href="#/quartz-4.x/operations#sizing-a-cluster">↗ 클러스터를 섞는 설명</a></li>
<li><code>MaxBatchSize = 1</code> 더 이상 잠금 자유를 구입하지. 4.3-4.5 그것은 하나의 잠금없는 모양이었다; <code>LockFreeFiringRounds = false</code> 그것을 복원.</li>
<li>메모리에서 일괄 처리는 명확한 승리가 아닙니다. 그것은 1-offs의 파열을 위해 트리거와 느린 반복을 위해 더 빠른 측정, 그래서 기본은 한쪽에 체재합니다.</li>
<li>명시된 값이 이깁니다. <code>MaxBatchSize = 1</code>은 4.2의 모든 저장소에서 동작합니다.</li>
</ul>
<p>두 설정은 일괄의 크기를 결정합니다:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>Flat key</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler:MaxBatchSize</code></td>
<td><code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code></td>
<td><code>0</code> (자동)</td>
</tr>
<tr>
<td><code>Scheduler:BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>00:00:00</code></td>
</tr>
</tbody></table>
<ul>
<li><code>MaxBatchSize</code>은 많은 트리거를 하나의 인수가 걸리는 방법에 대한 상한입니다.</li>
<li>창은 실제로 얼마나 많은 것을 결정합니다: 첫번째 트리거의 불 시간에 배치 끝, 또는 그 후에, 더하기 창. 0에서, 기본, 배치는 이미 발생, 또는 그 때문에 같은 순간에 첫 번째. <code>MaxBatchSize</code> 혼자 배치 백로, 확산-아웃 불 시간.</li>
</ul>
<p>불이 켜져 있는 불이 켜져 두 가지를 바꾸는 것:</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt;
{
    options.MaxBatchSize = 10;
    options.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.FromSeconds(1);
});</code></pre>
<ul>
<li>한 번에 많은 트리거가 실행을 떨어 뜨릴 때 배치 (시간의 정상에 백 개) : 한 번의 인수와 한 <code>TRIGGERS_FIRED</code> 왕복은 트리거 당 각각을 대체합니다. 배치는 분 출발을 트리거하지 않습니다.</li>
<li>창까지 일찍 트리거 실행. 두 번째 수준의 정밀 변화 행동으로 일정에 한 초 창.</li>
<li><code>MaxBatchSize</code>은 스레드 풀 <code>MaxConcurrency</code>를 초과하지 않을 수 있습니다. 시작은 그것을 거부합니다. 사용 가능한 스레드를 초과하는 트리거는이 노드에 의해 수행되며 풀 드레인까지 다른 모든 것이 불연합니다.</li>
</ul>
<h2 id="a-serial-job-across-nodes">노드의 일련 작업</h2>
<p><code>[DisallowConcurrentExecution]</code> 작업은 한 번에 노드에서 실행되며 다른 트리거가 대기합니다. 실행의 끝은 노드만 깨어나, 그 중 하나가 될 수 있습니다. 클러스터에서, 노드는 다른 곳에서 실행할 때 다시 더 빨리 볼 수 없습니다:</p>
<table>
<thead>
<tr>
<th>트리거 (Trad)</th>
<th>노드가 다시 보입니다</th>
</tr>
</thead>
<tbody><tr>
<td>불이 거부되었거나 인수가 지나서, 작업이 다른 곳에서 실행되기 때문에</td>
<td>100ms 후에, 그 후에 두번 각 둥근</td>
</tr>
<tr>
<td>노드에 핀이 붙은, 다른 곳에서 실행 <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a></td>
<td>동일합니다.</td>
</tr>
<tr>
<td>아무도 다시 개최하지 않습니다.</td>
<td><code>IdleWaitTime</code> 이후, 이전.</td>
</tr>
</tbody></table>
<ul>
<li>저장이 여전히 트리거를보고 있지만, 대기는 5 초 또는 <code>IdleWaitTime</code>에서 성장합니다. 실행 종료의 약 5 초 이내에 열린 트리거 실행, 그리고 마지막 시간은 노드가 5 초마다 볼 수 있다는 것을 실행합니다.</li>
<li>아무것도 개최되지 않은 경우, <code>IdleWaitTime</code>에 대기 더블이 있으며 거기에서 머물.</li>
<li>뭔가가 개최되는 동안, 라운드는 노드의 다음 모습 이전에만 트리거를 취득하므로, 노드가 찾고에서 절대 유지하지 않도록 트리거합니다. 나중에는 나중에 라운드로 가져와서 그 시간에 실행을 웁니다. 4.5 이전에는 트리거를 붙이는 노드가 실행을 붙일 때까지 slept (<a href="https://github.com/quartznet/quartznet/issues/4033">#4033</a>).</li>
<li>핀으로 묶인 트리거의 연속 작업이 마지막 모습부터 손을 변경할 때, 대기는 100ms에서 다시 시작되며, 일단 400ms로 성장했습니다.</li>
<li>클러스터의 변경 사항: 실행의 끝은 자체 노드를 깨어. <code>IdleWaitTime</code> 이후의 진행된 드라이버를 통해, 딜게이트가 발견된다. delegate가 도달 할 수 없는 것을 볼 수 있다. <a href="#/quartz-4.x/how-tos/dialect-delegate#what-the-delegate-cannot-reach">↗ delegate가 도달 할 수 없다는 것</a></li>
</ul>
<p>4.4 이전에 노드가 각 케이스에서 전체 <code>IdleWaitTime</code>을 기다렸다. 그리고 핀 트리거는 매번 늦게 (<a href="https://github.com/quartznet/quartznet/issues/3988">#3988</a>)를 불었다.</p>
<h2 id="seeing-the-cluster">클러스터를 참조하는 설명입니다</h2>
<p><code>QRTZ_SCHEDULER_STATE</code>의 육지 확인. <code>IScheduler.QueryClusterNodes()</code>는 SQL없이 그들을 읽습니다.</p>
<pre data-lang="csharp"><code>List&lt;ClusterNode&gt; nodes = await scheduler.QueryClusterNodes();

foreach (ClusterNode node in nodes)
{
    string marker = node.IsCurrentNode ? " (this node)" : "";
    Console.WriteLine($"{node.InstanceId}{marker}: {node.State}, last check-in {node.LastCheckInUtc:u}");
}

// The verdicts come from the same predicate the failover sweep applies, so a node reported
// Failed is one whose in-flight work the cluster is about to take over.
List&lt;ClusterNode&gt; failed = nodes.FindAll(node =&gt; node.State == ClusterNodeState.Failed);</code></pre>
<p>각 <code>ClusterNode</code>은 <code>InstanceId</code>, <code>LastCheckInUtc</code>, <code>CheckInInterval</code> 노드가 <code>IsCurrentNode</code>, <code>State</code>로 구성되었다는 것을 나타냅니다.</p>
<table>
<thead>
<tr>
<th><code>State</code></th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>Alive</code></td>
<td>checking in</td>
</tr>
<tr>
<td><code>Overdue</code></td>
<td>체크인을 놓친; 아무것도 그것에서 회복되지 않습니다</td>
</tr>
<tr>
<td><code>Failed</code></td>
<td>다음 체크인 패스는 작업에 걸릴 것이며 행을 삭제합니다.</td>
</tr>
</tbody></table>
<ul>
<li>응답 노드는 먼저 나열되어 있으며, 인스턴스 ID로 나머지는 표시됩니다. 응답 노드는 항상 목록으로 만들어졌으며 첫 번째 체크 인 이전에도 표시됩니다.</li>
<li>상태는 실패한 스위프트 사용의 동일한 사전화에서 제공되므로 목록과 복구가 무해할 수 없습니다. 실패한 노드는 잠시 동안 나열되어 사라집니다.</li>
<li>이 노드가 믿는 것은, 자신의 시계에 의해; 다른 이유는 시계는 동의해야.</li>
<li>클러스터가 없는 스케줄러는 자체를 반환하지 않는, <code>Alive</code>, 두 번 <code>null</code>과 함께, 그래서 콜러는 클러스터가 있는지 확인하지 않습니다.</li>
</ul>
<p>각 노드가 수행되는 것을 볼 때, <code>SchedulerInstanceId</code>의 <code>QueryFireInstances</code> 목록에 가입하십시오.</p>
<pre data-lang="csharp"><code>List&lt;ClusterNode&gt; nodes = await scheduler.QueryClusterNodes();
PagedResult&lt;FireInstance&gt; firings = await scheduler.QueryFireInstances(new FireInstanceQuery
{
    // both states: what a node is holding is as interesting as what it is running, and a
    // reservation left behind by a dead node is what recovery is about to clear
    State = null
});

foreach (ClusterNode node in nodes)
{
    int running = firings.Items.Count(firing =&gt;
        firing.SchedulerInstanceId == node.InstanceId &amp;&amp; firing.State == FireInstanceState.Executing);

    Console.WriteLine($"{node.InstanceId} ({node.State}) is running {running} job(s)");
}</code></pre>
<p>동일한 목록은 <a href="#/quartz-4.x/packages/http-api#cluster-nodes">HTTP API</a>에서 <code>GET /schedulers/{name}/nodes</code> 뒤에 있으며 <a href="#/quartz-4.x/packages/dashboard">대시보드</a>의 클러스터 페이지입니다.</p>
<h2 id="interrupting-a-firing-on-another-node">다른 노드에서 실행 중인 작업 중단하기</h2>
<p>4.6, <code>Interrupt(jobKey)</code> 및 <code>InterruptFireInstance(fireInstanceId)</code>는 클러스터의 모든 노드에 도달합니다. 즉, 노드가 호출됩니다.</p>
<table>
<thead>
<tr>
<th>실행는 켜집니다</th>
<th>무슨 일이 일어나는지</th>
<th>Returns</th>
</tr>
</thead>
<tbody><tr>
<td>이 노드</td>
<td>해당 토큰은 콜 리턴 전에 취소됩니다.</td>
<td><code>true</code></td>
</tr>
<tr>
<td>또 다른 4.6 노드</td>
<td>요청은 <code>QRTZ_FIRED_TRIGGERS</code> 행에 기록됩니다 (event 3519); 노드는 다음 체크 인 후 토큰을 취소합니다 (예 : 1039)</td>
<td><code>true</code></td>
</tr>
<tr>
<td>4.6 이상 노드</td>
<td>요청은 기록되지 않고 응답되지 않습니다. 이벤트 3520, 노드 당 한 번</td>
<td><code>true</code></td>
</tr>
<tr>
<td>노드가 없습니다. 완료되었습니다.</td>
<td>아무것도</td>
<td><code>false</code></td>
</tr>
</tbody></table>
<ul>
<li>원격 중단은 요청입니다. 그것은 1 <code>CheckinInterval</code>, 7.5 초 이내에 기본으로 착륙합니다.</li>
<li>실행된 노드는 로컬 중단을 위해 <code>JobInterrupted</code>을 올리고 <code>GetCancellationCause()</code>는 <code>Interrupt</code>를 (시간 출발) 를 밝히는 데 있습니다. <a href="#/quartz-4.x/tutorial/job-execution-middleware#telling-a-timeout-apart">↗ 타임 아웃을 알리는 설명</a></li>
<li><a href="#/quartz-4.x/how-tos/overlap-policy#cancelprevious">CancelPrevious</a> 트리거는 이전 실행가 다른 4.6 노드에서 실행될 때 동일한 방법을 묻습니다. <code>CancelPrevious</code>을 참조하십시오.</li>
<li>4.6의 노드와 4.6 마이그레이션이 필요합니다. <a href="#/database/schema-changes#version-4-6">↗ 버전 4.6</a></li>
<li>HTTP API와 대쉬보드는 동일한 통화를 통해 중단되므로 각 노드에 도달합니다.</li>
<li>4.7부터, 보류 요청은 다음과 같습니다. <code>FireInstance.InterruptRequestedUtc</code>은 실행가 끝날 때까지 설정되며, 대쉬보드의 현재 실행은 요청된 Interrupt를 말합니다. HTTP API는 <code>interruptRequestedUtc</code>로 나뉩니다.</li>
<li>4.7부터 대시보드 클러스터 행은 1 4.6 회원을 요청하고, 다음으로 돌아갑니다. 4.6 회원이 직접 요청한 회원입니다. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></li>
<li>4.7부터 저장된 창은 요청을 기록하여 노드에 대한 4.6 이상 체크인 행을 기록합니다. 다른 모든 제출은 <code>SchedulerException</code>과 거부되며 노드를 naming합니다. <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">↗ 어떤 창을 할 수 없으며 할 수 없습니다</a></li>
</ul>
<h2 id="when-a-node-leaves">노드가 나타날 때</h2>
<p>종료되는 노드, 오히려 살해, 손이 어떻게 될 수 있는지.</p>
<p>실행 작업을 중지하기 전에 핑을 중지합니다. 스케줄링 루프는 halted 및 처음에 기다립니다.</p>
<ul>
<li>모든 트리거는 예약되었지만 실행가 <code>WAITING</code>로 해제되어 다른 노드의 다음 패스에 대해;</li>
<li>이미 헌신 한 (불 트리거 행이 작성된 후, 트리거는 다음 순간으로 이동) 파견되지 않습니다.</li>
</ul>
<p>이것은 작업에 대한 종료 대기를 중단하지 않습니다. 4.1 이전에는 unwaited 폐쇄는 자체 루프 아래에 스레드 풀을 닫을 수 있었고 발생을 잃고 <code>RequestRecovery</code>을 통해 복구 할 수 있습니다.</p>
<p><strong>그것은 그것을 할 수 있습니다 실행를 완료합니다.</strong></p>
<table>
<thead>
<tr>
<th>Shutdown</th>
<th>실행 작업 설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>Shutdown(waitForJobsToComplete: true)</code></td>
<td>기다렸다. 아무것도 왼쪽.</td>
</tr>
<tr>
<td><code>Shutdown(waitForJobsToComplete: false)</code> (<code>AddQuartzHostedService</code> 기본)</td>
<td>대기하지 않고, 비행에서 실행은 몇 초 동안 수행하여 작업 저장소이 닫기 전에 완료를보고</td>
</tr>
</tbody></table>
<p>저장소이 닫힌 후 발행 된 완료는 거부됩니다 : 실행는 <code>EXECUTING</code>을 유지하고 <code>[DisallowConcurrentExecution]</code> 일을 위해 트리거는 <code>BLOCKED</code>을 유지합니다. 창이 닫을 때 작업이 버려지고 충돌된 노드가 떠난지가 나타날 때 작업이 여전히 작동. 동료는 <code>CheckinInterval + CheckinMisfireThreshold</code> 이후 검사에서 lapses를 한 번 해결하고 여전히 살아있을 수있는 실행을위한 우아한 기간을 해결합니다.</p>
<p>그것은 그 체크 인 행을 삭제하면 (4.8) 뒤에 아무것도 남지 않습니다. 자체 왼쪽의 방화형 행이 없다면 노드는 <code>QRTZ_SCHEDULER_STATE</code> 행을 삭제하고 트리거를 자동으로 핀으로 꼿습니다. 피어의 복구가 될 것입니다. 그 동료는 노드가 복구하고 로그를 갖지 못합니다 ( 노드에서 <code>3522</code>를 사용하지 말라고 함). 뒤에 실행를 떠난 노드는 행을 유지하고, 동료는 실패하고 충돌 한 것과 같은 일정에 복구합니다 (<code>3523</code>는 얼마나 많은 실행라고 말). 작업에 대한 대기, 위 창을 허용, 그래서 노드가 깨끗하게 나타날. <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a></p>
<h2 id="asking-for-recovery">복구에 대해 물어</h2>
<p>실패는 죽은 노드의 실행을 복구, <code>RequestRecovery()</code> 호출 작업에만:</p>
<pre data-lang="csharp"><code>q.AddJob&lt;ChargeInvoicesJob&gt;(j =&gt; j
    .WithIdentity("charge-invoices")
    .RequestRecovery());</code></pre>
<ul>
<li>기본적으로 꺼져 있고, 영구 저장소 없이 아무것도 하지 않습니다.</li>
<li>클러스터가 체크를 중지 할 때, 그것은 모든 불 트리거 행을 왼쪽으로 검사합니다. 작업이 요청한 복구가되면, 행은 원래 트리거의 작업 데이터를 가진 <code>RECOVERING_JOBS</code> 그룹에 새로운 트리거가됩니다. 그렇지 않으면 행이 삭제되고 발생이 손실됩니다.</li>
<li><code>IJobDetail.RequestsRecovery</code>로 읽으십시오. 복구 실행 세트 <code>IJobExecutionContext.Recovering</code>.</li>
<li>저장소이 이렇게 말하지 않는 한 우아한 폐쇄 취소를 받지 못했습니다. 작업 종료 중지를 참조하십시오. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">↗ 종료 중지를 수행하는 작업 설명</a></li>
</ul>
<p>어떤 작업이 요구되어야, 복구 재 실행 및 무엇하지 않는, 그리고 복구 실행는 자체를 식별하는 방법: <code>RequestsRecovery</code> 재 실행, 그리고 때, 또한 재 실행에 작업의 안전을 커버. 복구는 중단 된 실행에 대한. threw가 그것의 발포를 완료 한 작업; 다시 실행, 그것의 트리거에 재기 정책 사용. <a href="#/best-practices#what-requestsrecovery-re-runs-and-when">↗ RequestsRecovery 재 실행, 그리고 언제</a> <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></p>
<p>Related:</p>
<ul>
<li><a href="#/quartz-4.x/operations">클러스터 운영</a>: 롤링 업그레이드, 컨테이너에 인스턴스 ids, sizing, 백업</li>
<li>외부 지도자 선거에서 실행: 선거가 이미 존재했을 때 <a href="#/quartz-4.x/how-tos/external-leader">↗ 외부 리더 선출 방식으로 실행하기</a></li>
<li><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.Worker">Quartz.Examples.Worker</a>: 이 레슨으로 구성된 지속점과 함께 작업자 서비스</li>
</ul>
`,
  en: `<p>A cluster is several scheduler instances sharing one database.</p>
<ul>
<li><strong>Load balancing:</strong> whichever node acquires a trigger runs it.</li>
<li><strong>Failover:</strong> when a node dies, the others recover the jobs it was running, if the job asked for it with
<code>RequestRecovery()</code>.</li>
</ul>
<p>Clustering needs a persistent store; <code>RAMJobStore</code> has nothing to share. Use <code>LocalTransactionJobStore</code>,
which <code>UsePersistentStore</code> registers.</p>
<h2 id="enabling-it">Enabling it</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        // every node in the cluster shares this name: it is what makes them one cluster
        options.InstanceName = "orders";

        // ...and each needs its own id. Generating one is the easy way to be sure.
        options.GenerateInstanceId = true;
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseClustering();
    });
});</code></pre>
<ul>
<li><strong><code>InstanceName</code> must be the same on every node.</strong> It is the <code>SCHED_NAME</code> column of every row. Nodes
with different names sharing a database are two schedulers that cannot see each other's work, not a
cluster.</li>
<li><strong><code>InstanceId</code> must be different on every node.</strong> A node recognises its own check-in row and fired
triggers by it. <code>GenerateInstanceId = true</code> derives one at startup from the registered
<code>IInstanceIdGenerator</code> (by default host name and timestamp); the flat value <code>AUTO</code> used to mean this.
<code>UseClustering()</code> turns it on when you set no <code>InstanceId</code>, so the line above is explicit rather than
required. Set an explicit id when something outside Quartz names the node, such as
<a href="#/quartz-4.x/tutorial/node-affinity">node affinity</a>, which pins a trigger to an id and needs one that survives a restart.</li>
<li><strong>The store configuration must match.</strong> Nodes may differ in thread pool size and other process-local
settings, but must use the same tables, table prefix and serializer.</li>
</ul>
<p><code>UseClustering()</code> also turns on database locking; clustering does not work without it.</p>
<h2 id="tuning-the-check-in">Tuning the check-in</h2>
<pre data-lang="csharp"><code>store.UseClustering(cluster =&gt;
{
    cluster.CheckinInterval = TimeSpan.FromSeconds(10);
    cluster.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
});</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>CheckinInterval</code></td>
<td><code>00:00:07.5</code></td>
<td>How often this node writes "still alive" to <code>QRTZ_SCHEDULER_STATE</code>.</td>
</tr>
<tr>
<td><code>CheckinMisfireThreshold</code></td>
<td><code>00:00:07.5</code></td>
<td>How long past a missed check-in another node waits before treating this one as dead and recovering its triggers.</td>
</tr>
</tbody></table>
<ul>
<li>A shorter interval notices a dead node sooner, at the cost of more database traffic from every node.</li>
<li>Raise the threshold if a node is declared dead while merely busy or on a slow database. A false positive
recovers its running jobs, so they run twice.</li>
</ul>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Never run clustering on separate machines, unless their clocks are synchronized using some form of time-sync service (daemon) that runs very regularly (the clocks must be within a second of each other).
See <a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its">https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its</a> if you are unfamiliar with how to do this.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Never start (<code>scheduler.Start()</code>) a non-clustered instance against the same set of database tables that any other instance is running (<code>Start()</code>ed) against.
You may get serious data corruption, and will definitely experience erratic behavior.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Monitor and ensure that your nodes have enough CPU resources to complete jobs.
When some nodes are in 100% CPU, they may be unable to update the job store and other nodes can consider these jobs lost and recover them by re-running.</p>
</blockquote>
<h3 id="batching-trigger-acquisition">Batching trigger acquisition</h3>
<p>A scheduler acquires the triggers it is about to fire in batches. <code>MaxBatchSize</code> defaults to <code>0</code>,
automatic:</p>
<table>
<thead>
<tr>
<th>Store</th>
<th>Triggers per acquisition</th>
</tr>
</thead>
<tbody><tr>
<td>Persistent, clustered or not</td>
<td>up to the thread pool's <code>MaxConcurrency</code></td>
</tr>
<tr>
<td>In memory</td>
<td>1</td>
</tr>
</tbody></table>
<ul>
<li><strong>A persistent store batches.</strong> A round there is round trips and a commit, so one round for every
trigger already due is cheaper per firing.</li>
<li><strong>On a cluster a round takes the lock only when something in it needs it.</strong> Since 4.6 a round whose
triggers may all run beside themselves takes no <code>TRIGGER_ACCESS</code> lock, whatever its size; a serial job, a
<code>Skip</code>, <code>BufferOne</code> or <code>CancelPrevious</code> trigger or a cluster-scoped limit in it does. See
<a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a>. The batch's measured gain, from
4.3, is in <a href="#/quartz-4.x/operations#sizing-a-cluster">Sizing a cluster</a>.</li>
<li><strong><code>MaxBatchSize = 1</code> no longer buys lock freedom.</strong> On 4.3–4.5 it was the one lock-free shape;
<code>LockFreeFiringRounds = false</code> restores it.</li>
<li><strong>In memory a batch is not a clear win.</strong> It measured faster for repeating triggers and slower for a
burst of one-offs, so the default stays at one.</li>
<li><strong>An explicit value wins.</strong> <code>MaxBatchSize = 1</code> is 4.2's behaviour on every store.</li>
</ul>
<p>Two settings decide a batch's size:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Flat key</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler:MaxBatchSize</code></td>
<td><code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code></td>
<td><code>0</code> (automatic)</td>
</tr>
<tr>
<td><code>Scheduler:BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>00:00:00</code></td>
</tr>
</tbody></table>
<ul>
<li><code>MaxBatchSize</code> is the upper bound on how many triggers one acquisition takes.</li>
<li>The window decides how many it actually takes: a batch ends at the first trigger's fire time, or now if
that is later, plus the window. At zero, the default, a batch takes the triggers already due, or those
due at the same instant as the first. Raising <code>MaxBatchSize</code> alone batches a backlog, not spread-out fire
times.</li>
</ul>
<p>For fire times that are close but not equal, change both:</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt;
{
    options.MaxBatchSize = 10;
    options.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.FromSeconds(1);
});</code></pre>
<ul>
<li>Batch when many triggers fire at once (a few hundred at the top of the hour): one acquisition and one
<code>TRIGGERS_FIRED</code> round trip replace one of each per trigger. Do not batch triggers a minute apart.</li>
<li>Triggers fire early, by up to the window. A one-second window on a schedule with second-level precision
changes behaviour.</li>
<li><code>MaxBatchSize</code> may not exceed the thread pool's <code>MaxConcurrency</code>; startup rejects it. Triggers acquired
beyond the available threads are held by this node, unfireable by any other, until the pool drains.</li>
</ul>
<h2 id="a-serial-job-across-nodes">A serial job across nodes</h2>
<p>A <code>[DisallowConcurrentExecution]</code> job runs on one node at a time, and its other triggers wait. The run's end
wakes only the node it ran on, which fires the ones it may. On a cluster, a node with nothing to do looks again
sooner when a run elsewhere holds back a trigger of its own:</p>
<table>
<thead>
<tr>
<th>The trigger</th>
<th>Its node looks again</th>
</tr>
</thead>
<tbody><tr>
<td>Its fire was refused, or acquisition passed it over, because the job runs elsewhere</td>
<td>after 100 ms, then twice as long each round</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/node-affinity">Pinned</a> to the node, and held back by a run elsewhere</td>
<td>the same</td>
</tr>
<tr>
<td>None held back</td>
<td>after <code>IdleWaitTime</code>, as before</td>
</tr>
</tbody></table>
<ul>
<li>While the store still reports the trigger held, the wait stops growing at 5 seconds, or <code>IdleWaitTime</code> if
that is shorter. A held trigger fires within about 5 seconds of the run ending, and a run that lasts hours
costs the node a look every 5 seconds.</li>
<li>Once nothing is held, the wait doubles on to <code>IdleWaitTime</code> and stays there.</li>
<li>While something is held, a round acquires only triggers due before the node's next look, so a trigger
the node holds never keeps it from looking: one due later is taken by a later round, and fires at its
time. Before 4.5 a node holding a trigger due later slept until it fired
(<a href="https://github.com/quartznet/quartznet/issues/4033">#4033</a>).</li>
<li>When a pinned trigger's serial job has changed hands since the last look, the wait starts again at 100 ms,
once it has grown to 400 ms.</li>
<li>Off a cluster nothing changes: a run's end wakes its own node. Through a subclassed driver delegate a held
pinned trigger is found after <code>IdleWaitTime</code>; see
<a href="#/quartz-4.x/how-tos/dialect-delegate#what-the-delegate-cannot-reach">What the delegate cannot reach</a>.</li>
</ul>
<p>Before 4.4 a node waited the whole <code>IdleWaitTime</code> in each case, and a pinned trigger fired that late every
time (<a href="https://github.com/quartznet/quartznet/issues/3988">#3988</a>).</p>
<h2 id="seeing-the-cluster">Seeing the cluster</h2>
<p>Check-ins land in <code>QRTZ_SCHEDULER_STATE</code>. <code>IScheduler.QueryClusterNodes()</code> reads them without SQL:</p>
<pre data-lang="csharp"><code>List&lt;ClusterNode&gt; nodes = await scheduler.QueryClusterNodes();

foreach (ClusterNode node in nodes)
{
    string marker = node.IsCurrentNode ? " (this node)" : "";
    Console.WriteLine($"{node.InstanceId}{marker}: {node.State}, last check-in {node.LastCheckInUtc:u}");
}

// The verdicts come from the same predicate the failover sweep applies, so a node reported
// Failed is one whose in-flight work the cluster is about to take over.
List&lt;ClusterNode&gt; failed = nodes.FindAll(node =&gt; node.State == ClusterNodeState.Failed);</code></pre>
<p>Each <code>ClusterNode</code> carries <code>InstanceId</code>, <code>LastCheckInUtc</code>, the <code>CheckInInterval</code> that node was configured
with, <code>IsCurrentNode</code>, and a <code>State</code>:</p>
<table>
<thead>
<tr>
<th><code>State</code></th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Alive</code></td>
<td>checking in</td>
</tr>
<tr>
<td><code>Overdue</code></td>
<td>missed a check-in; nothing is recovered from it</td>
</tr>
<tr>
<td><code>Failed</code></td>
<td>the next check-in pass will take over its work and delete its row</td>
</tr>
</tbody></table>
<ul>
<li>The answering node is listed first, then the rest by instance id. The answering node is always
listed, even before its first check-in.</li>
<li>The state comes from the same predicate the failover sweep uses, so the listing and the recovery cannot
disagree. A failed node is listed for a while, then disappears.</li>
<li>The states are what <em>this</em> node believes, by its own clock; another reason the clocks must agree.</li>
<li>A scheduler that is not clustered returns itself, <code>Alive</code>, with both times <code>null</code>, so a caller need not
check whether clustering is on.</li>
</ul>
<p>To see what each node is doing, join the listing to <code>QueryFireInstances</code> on <code>SchedulerInstanceId</code>:</p>
<pre data-lang="csharp"><code>List&lt;ClusterNode&gt; nodes = await scheduler.QueryClusterNodes();
PagedResult&lt;FireInstance&gt; firings = await scheduler.QueryFireInstances(new FireInstanceQuery
{
    // both states: what a node is holding is as interesting as what it is running, and a
    // reservation left behind by a dead node is what recovery is about to clear
    State = null
});

foreach (ClusterNode node in nodes)
{
    int running = firings.Items.Count(firing =&gt;
        firing.SchedulerInstanceId == node.InstanceId &amp;&amp; firing.State == FireInstanceState.Executing);

    Console.WriteLine($"{node.InstanceId} ({node.State}) is running {running} job(s)");
}</code></pre>
<p>The same listing is behind <code>GET /schedulers/{name}/nodes</code> in the
<a href="#/quartz-4.x/packages/http-api#cluster-nodes">HTTP API</a> and the Cluster page of the
<a href="#/quartz-4.x/packages/dashboard">dashboard</a>.</p>
<h2 id="interrupting-a-firing-on-another-node">Interrupting a firing on another node</h2>
<p>From 4.6, <code>Interrupt(jobKey)</code> and <code>InterruptFireInstance(fireInstanceId)</code> reach every node of the cluster,
whichever node you call them on.</p>
<table>
<thead>
<tr>
<th>The firing runs on</th>
<th>What happens</th>
<th>Returns</th>
</tr>
</thead>
<tbody><tr>
<td>This node</td>
<td>Its token is cancelled before the call returns</td>
<td><code>true</code></td>
</tr>
<tr>
<td>Another 4.6 node</td>
<td>A request is recorded on its <code>QRTZ_FIRED_TRIGGERS</code> row (event 3519); that node cancels the token after its next check-in (event 1039)</td>
<td><code>true</code></td>
</tr>
<tr>
<td>A node older than 4.6</td>
<td>The request is recorded and never answered; event 3520, once per node</td>
<td><code>true</code></td>
</tr>
<tr>
<td>No node: it has completed</td>
<td>Nothing</td>
<td><code>false</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>A remote interrupt is a request.</strong> It lands within one <code>CheckinInterval</code>, 7.5 seconds by default.</li>
<li>The node running the firing raises <code>JobInterrupted</code>, as for a local interrupt, and <code>GetCancellationCause()</code>
answers <code>Interrupt</code> there (<a href="#/quartz-4.x/tutorial/job-execution-middleware#telling-a-timeout-apart">Telling a timeout apart</a>).</li>
<li>A <code>CancelPrevious</code> trigger asks the same way when its previous firing runs on another 4.6 node; see
<a href="#/quartz-4.x/how-tos/overlap-policy#cancelprevious">CancelPrevious</a>.</li>
<li>It needs every node on 4.6, and the <a href="#/database/schema-changes#version-4-6">4.6 migration</a>.</li>
<li>The HTTP API and the dashboard interrupt through the same call, so they reach every node too.</li>
<li>From 4.7, a pending request shows: <code>FireInstance.InterruptRequestedUtc</code> is set until the firing ends, and the
dashboard's Currently Executing says <em>Interrupt requested</em>. The HTTP API carries it as <code>interruptRequestedUtc</code>.</li>
<li>From 4.7, a dashboard <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">cluster row</a> asks one 4.6
member and falls back to the next, instead of every member. A member older than 4.6 is still asked directly.</li>
<li>From 4.7, a <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">store-attached window</a> records the request
too, for a firing on a node with a live 4.6 or later check-in row. Any other firing is refused with
<code>SchedulerException</code>, naming the node.</li>
</ul>
<h2 id="when-a-node-leaves">When a node leaves</h2>
<p>A node that is shut down, rather than killed, hands back what it can.</p>
<p><strong>It stops firing before it stops running jobs.</strong> The scheduling loop is halted and waited for first:</p>
<ul>
<li>every trigger it had reserved but not fired is released to <code>WAITING</code> for another node's next pass;</li>
<li>a firing it had already committed (fired-trigger row written, trigger moved to its next instant) is
dispatched, not dropped.</li>
</ul>
<p>This holds whether or not the shutdown waits for jobs. Before 4.1 an unwaited shutdown could close the
thread pool under its own loop and lose that occurrence, recoverable only through <code>RequestRecovery</code>.</p>
<p><strong>It completes the firings it can.</strong></p>
<table>
<thead>
<tr>
<th>Shutdown</th>
<th>Running jobs</th>
</tr>
</thead>
<tbody><tr>
<td><code>Shutdown(waitForJobsToComplete: true)</code></td>
<td>waited for; nothing is left over</td>
</tr>
<tr>
<td><code>Shutdown(waitForJobsToComplete: false)</code> (the <code>AddQuartzHostedService</code> default)</td>
<td>not waited for, but executions in flight get a couple of seconds to report completion before the job store closes</td>
</tr>
</tbody></table>
<p>A completion issued after the store closes is refused: the firing stays <code>EXECUTING</code> and, for a
<code>[DisallowConcurrentExecution]</code> job, its trigger stays <code>BLOCKED</code>. A job still working when the window
closes is abandoned and leaves what a crashed node leaves. A peer resolves it once the check-in lapses,
after <code>CheckinInterval + CheckinMisfireThreshold</code> plus a grace period for an execution that may still be
alive.</p>
<p><strong>It deletes its check-in row when it leaves nothing behind</strong> (4.8). With no fired-trigger row of its own
left, the node deletes its <code>QRTZ_SCHEDULER_STATE</code> row and releases the triggers it had
<a href="#/quartz-4.x/tutorial/node-affinity">pinned automatically</a>, as a peer's recovery would. Its peers then have no node to
recover and log nothing (event <code>3522</code> on the node says it left). A node that leaves a firing behind keeps
its row, and a peer declares it failed and recovers it on the same schedule as one that crashed (event
<code>3523</code> says how many firings). Wait for jobs, and allow the window above, so the node leaves cleanly.</p>
<h2 id="asking-for-recovery">Asking for recovery</h2>
<p>Failover recovers a dead node's <em>executions</em>, only for jobs that call <code>RequestRecovery()</code>:</p>
<pre data-lang="csharp"><code>q.AddJob&lt;ChargeInvoicesJob&gt;(j =&gt; j
    .WithIdentity("charge-invoices")
    .RequestRecovery());</code></pre>
<ul>
<li>It is off by default and does nothing without a persistent store.</li>
<li>When a clustered scheduler decides a peer stopped checking in, it examines every fired-trigger row the
peer left. If the job requested recovery, the row becomes a new trigger in the <code>RECOVERING_JOBS</code> group
with the original trigger's job data. Otherwise the row is deleted and that occurrence is lost.</li>
<li>Read it with <code>IJobDetail.RequestsRecovery</code>. A recovery firing sets <code>IJobExecutionContext.Recovering</code>.</li>
<li>A firing a graceful shutdown cancels is not recovered unless the store says so; see
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">A job a shutdown stops</a>.</li>
</ul>
<p>Which jobs should ask, what recovery re-runs and what it does not, and how a recovered firing identifies
itself: <a href="#/best-practices#what-requestsrecovery-re-runs-and-when">What RequestsRecovery re-runs, and when</a>,
which also covers making a job safe to re-run. Recovery is for an <em>interrupted</em> execution. A job that
threw completed its firing; to re-run it, use a <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> on its
trigger.</p>
<p>Related:</p>
<ul>
<li><a href="#/quartz-4.x/operations">Operating a Cluster</a>: rolling upgrades, instance ids in containers, sizing, backup</li>
<li><a href="#/quartz-4.x/how-tos/external-leader">Running under an External Leader Election</a>: when the election already
exists</li>
<li><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.Worker"><code>Quartz.Examples.Worker</code></a>:
a worker service with a persistent store, configured as this lesson describes</li>
</ul>
`
})
