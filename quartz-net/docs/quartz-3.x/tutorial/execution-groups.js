// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/execution-groups", {
  ko: `<p>실행 그룹 제한 얼마나 많은 스레드의 범주를 사용할 수 있는지 일정 노드에 동시 사용, 그래서 자원 집중 작업 스레드의 경량 하나를 starve 수 없습니다.</p>
<h2 id="concepts">회사 소개</h2>
<p>실행 그룹은 <code>"batch-jobs"</code>, <code>"high-cpu"</code>, <code>"large-ram"</code> 또는 <code>"reports"</code>와 같은 작업의 리소스 요구를 설명하는 트리거에 옵션 태그입니다.</p>
<p>실행 제한은 노드 당 구성되며 각 그룹이 사용할 수 있는 몇 가지 스레드를 말합니다.</p>
<ul>
<li>긍정적 인 정수 (예 : <code>5</code>)는 많은 동시 실행에 그룹을 제한합니다.</li>
<li><code>0</code>은 이 노드에서 그룹을 지원합니다.</li>
<li>제한은 무제한입니다.</li>
</ul>
<p>각 노드는 이진 클러스터에 맞는 자체 한계를 선언합니다. 일부 노드는 경량, 지연성 작업에 대한 다른 것들을 위해 조정되었습니다.</p>
<h2 id="setting-execution-groups-on-triggers">트리거에서 실행 그룹을 설정</h2>
<p><code>TriggerBuilder.WithExecutionGroup()</code>를 사용하십시오:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithExecutionGroup("batch-jobs")
    .WithCronSchedule("0 0 2 * * ?")
    .Build();</code></pre>
<p>실행 그룹 (<code>null</code>)없이 트리거는 기본 동작을 사용합니다. 모든 트리거는 동일한 실행 그룹을 공유 할 것으로 예상됩니다.</p>
<p>3.22.7에서 <code>IScheduler.TriggerJob</code>은 작업 공유의 모든 트리거를 차지하는 수동을 제공합니다. 그래서 그 그룹의 한계를 기다립니다. 트리거가 없거나 다른 그룹에서 트리거와 함께 일하고 실행을 붙입니다.</p>
<h2 id="configuring-execution-limits">Configuring 실행 제한</h2>
<h3 id="via-properties">Via 속성</h3>
<pre data-lang="text"><code>quartz.executionLimit.batch-jobs = 2
quartz.executionLimit.high-cpu = 3
quartz.executionLimit._ = 10
quartz.executionLimit.* = 5</code></pre>
<table>
<thead>
<tr>
<th>키</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>batch-jobs</code></td>
<td>대부분의 2 동시 "배치 작업" 트리거</td>
</tr>
<tr>
<td><code>high-cpu</code></td>
<td>대부분의 3 동시 "high-cpu"트리거에</td>
</tr>
<tr>
<td><code>_</code> (underscore)</td>
<td>대부분의 10 동시 트리거에서 실행 그룹 없음</td>
</tr>
<tr>
<td><code>*</code> (asterisk)</td>
<td>명시적으로 나열되지 않은 모든 그룹에 대한 5의 기본 제한</td>
</tr>
</tbody></table>
<p>특수한 한계 값:</p>
<ul>
<li><code>unlimited</code>, <code>none</code>, 또는 <code>null</code>: 제한 없음 (그룹을 나열하지 않음)</li>
<li><code>0</code> : 이 노드에 대한 금지.</li>
</ul>
<h3 id="via-dependency-injection">의존성 주입을 통해</h3>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseExecutionLimits(limits =&gt;
    {
        limits.ForGroup("batch-jobs", maxConcurrent: 2);
        limits.ForGroup("high-cpu", maxConcurrent: 3);
        limits.ForDefaultGroup(maxConcurrent: 10);
        limits.ForOtherGroups(maxConcurrent: 5);
    });
});</code></pre>
<h3 id="via-scheduler-api-at-runtime">runtime에서 Scheduler API를 통해</h3>
<pre data-lang="csharp"><code>scheduler.SetExecutionLimits(
    new ExecutionLimits()
        .ForGroup("batch-jobs", 2)
        .ForDefaultGroup(10)
        .ForOtherGroups(5));</code></pre>
<p>한계는 다음 트리거 취득 사이클에 영향을받습니다. <code>null</code>을 통과하여 모든 제한을 지우십시오.</p>
<pre data-lang="csharp"><code>scheduler.SetExecutionLimits(null);</code></pre>
<h2 id="how-it-works">동작 방식</h2>
<p>각 트리거 취득 주기에:</p>
<ol>
<li>Scheduler Thread는 실행 그룹당 무료 슬롯을 계산합니다. 설정된 제한 minus 실행 카운트.</li>
<li>트리거 인수 중에 이 작업 저장소에 전달합니다.</li>
<li>작업 저장소는 실행 그룹이 무료 슬롯을 가지고있는 트리거를 건너.</li>
<li>그룹의 실행 카운트가 시작될 때, 완료할 때.</li>
</ol>
<p>So:</p>
<ul>
<li>전체 스레드 풀 제한 (<code>quartz.threadPool.threadCount</code>)은 여전히 글로벌 캡입니다.</li>
<li>실행 그룹 제한은 해당 풀 내에서 per-group 캡을 추가합니다.</li>
<li>최악의 경우, 그룹은 약간의 언젠가 계산과 취득 사이에 슬롯이 최대화되면 사이클에 사용됩니다.</li>
</ul>
<h2 id="clustering-considerations">클러스터링 고려사항</h2>
<p>실행 제한은 노드 당이다: 각 노드는 선언하고 노드가 다른 하드웨어를 가질 수 있기 때문에 자체를 시행한다.</p>
<p>예제: 전용 일괄 노드와 API 노드와 클러스터:</p>
<pre data-lang="text"><code># batch-node.properties
quartz.executionLimit.batch-jobs = 8
quartz.executionLimit.* = 2

# api-node.properties
quartz.executionLimit.batch-jobs = 0
quartz.executionLimit.* = 10</code></pre>
<h2 id="interaction-with-disallowconcurrentexecution"><code>DisallowConcurrentExecution</code>과 상호 작용</h2>
<p><code>[DisallowConcurrentExecution]</code>은 항상 존중됩니다. 트리거는 인수되기 위해 모두 제약을 만족해야 합니다.</p>
<p>두 개의 체크의 순서는 저장소에 의해 다릅니다. 슬롯이 그 다음 떨어졌다 트리거에 보류 될 수 있기 때문에 그것은 단지 중요.</p>
<ul>
<li><code>RAMJobStore</code>은 <code>[DisallowConcurrentExecution]</code>를 먼저 체크하며, 실행 그룹은 두 번째로 제한됩니다.</li>
<li>ADO 작업 저장소에서 SQL predicate는 없습니다. 후보자는 각 트리거의 실행 그룹을 반환하고 delegate는 줄을 읽기로 슬롯을 계산합니다. <code>[DisallowConcurrentExecution]</code>은 인수 루프에서 나중에 검사됩니다.</li>
</ul>
<p>어느 방법, 떨어졌다 트리거는 어디이고 다음 사이클에 다시 접근된다.</p>
<h2 id="database-migration">데이터베이스 마이그레이션</h2>
<p>ADO.NET 작업은 <code>QRTZ_TRIGGERS</code>의 <code>EXECUTION_GROUP</code> 열에서 실행 그룹을 유지. 열 없이, <code>WithExecutionGroup()</code>로 설정된 값은 지속되지 않고 모든 트리거는 다시 시작 후 ungrouped를 보입니다. RAMJobStore로, 그룹은 schema가 변경하지 않고 작업을 제한합니다.</p>
<p>실행 그룹을 사용하는 ADO 작업 저장소는 열을 필요로한다. <code>QRTZ_TRIGGERS</code>에 추가 :</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;

-- PostgreSQL / MySQL / SQLite
ALTER TABLE QRTZ_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;

-- Oracle
ALTER TABLE QRTZ_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);</code></pre>
<p>선택적으로, 앞으로 겸용성을 위한 <code>QRTZ_FIRED_TRIGGERS</code>에 추가하십시오. 그것은 읽거나 아직 쓰지 않습니다; 그것은 미래 송이 넓은 실행 그룹 계산을 위해 예약됩니다:</p>
<pre data-lang="sql"><code>ALTER TABLE QRTZ_FIRED_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;  -- SQL Server
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;  -- PostgreSQL/MySQL/SQLite
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);  -- Oracle</code></pre>
<p>시작의 열에 대한 스케줄러 프로브와 오류가 누락되면 Debug 레벨에 로그합니다.</p>
<h2 id="dashboard">대시보드</h2>
<p>Quartz 대시보드는 실행 그룹을 보여줍니다.</p>
<ul>
<li>트리거 목록 페이지 ("Execution Group" 열)</li>
<li>트리거 세부 페이지</li>
<li>현재 실행중인 작업에 대한 페이지 실행</li>
</ul>
<h2 id="common-scenarios">Common 시나리오</h2>
<h3 id="preventing-batch-jobs-from-starving-interactive-work">starving interactive 작업에서 일괄 작업 방지</h3>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt;
{
    limits.ForGroup("batch", maxConcurrent: 3);    // max 3 batch jobs
    limits.ForOtherGroups(maxConcurrent: 10);      // everything else gets up to 10
});</code></pre>
<h3 id="dedicating-a-node-to-specific-workloads">노드를 특정 작업 부하로 분리하는 것</h3>
<pre data-lang="text"><code># Only run "reports" group on this node
quartz.executionLimit.reports = 10
quartz.executionLimit.* = 0</code></pre>
<h3 id="multi-tenant-isolation">Multi-tenant 고립</h3>
<pre data-lang="csharp"><code>limits.ForGroup("tenant-a", maxConcurrent: 5);
limits.ForGroup("tenant-b", maxConcurrent: 5);
limits.ForGroup("tenant-c", maxConcurrent: 5);</code></pre>
<ul>
<li>10개의 임계인의 각 트리거는 <code>.WithExecutionGroup("tenant-a")</code>을 실행해야 합니다. 이 그룹은 트리거의 키 그룹에서 파생되지 않는 분리된 꼬리표입니다.</li>
<li>한계는 노드 당이다: 위의 구성을 가진 세 개의 노드 클러스터는 10ant 당 15 개의 동시 작업을 허용, 5하지.</li>
</ul>
<p>다른 방법의 다중 공상 및 공상 패턴을 분리하고 선택할 수 있는 방법을 참조하십시오. <a href="#/quartz-3.x/multi-tenancy">↗ 멀티테넌시</a> <a href="#/tenancy-patterns">↗ 테넌트 분리 패턴</a></p>
`,
  en: `<p>Execution groups limit how many threads a category of job can use concurrently on a scheduler node, so
resource-intensive jobs cannot starve lightweight ones of threads.</p>
<h2 id="concepts">Concepts</h2>
<p>An <strong>execution group</strong> is an optional tag on a trigger describing the resource needs of its job, such as
<code>"batch-jobs"</code>, <code>"high-cpu"</code>, <code>"large-ram"</code> or <code>"reports"</code>.</p>
<p><strong>Execution limits</strong> are configured per node and say how many threads each group may use:</p>
<ul>
<li>A positive integer (e.g. <code>5</code>) limits the group to that many concurrent executions.</li>
<li><code>0</code> forbids the group on this node.</li>
<li>No limit means unlimited.</li>
</ul>
<p>Each node declares its own limits, which suits heterogeneous clusters: some nodes tuned for heavy batch
work, others for lightweight, latency-sensitive jobs.</p>
<h2 id="setting-execution-groups-on-triggers">Setting execution groups on triggers</h2>
<p>Use <code>TriggerBuilder.WithExecutionGroup()</code>:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithExecutionGroup("batch-jobs")
    .WithCronSchedule("0 0 2 * * ?")
    .Build();</code></pre>
<p>Triggers without an execution group (<code>null</code>) use the default behavior. All triggers of a job are expected
to share the same execution group.</p>
<p>From 3.22.7, <code>IScheduler.TriggerJob</code> gives the manual firing the group every trigger of the job shares, so it
waits for that group's limit. A job with no triggers, or with triggers in different groups, fires ungrouped.</p>
<h2 id="configuring-execution-limits">Configuring execution limits</h2>
<h3 id="via-properties">Via properties</h3>
<pre data-lang="text"><code>quartz.executionLimit.batch-jobs = 2
quartz.executionLimit.high-cpu = 3
quartz.executionLimit._ = 10
quartz.executionLimit.* = 5</code></pre>
<table>
<thead>
<tr>
<th>Key</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>batch-jobs</code></td>
<td>At most 2 concurrent "batch-jobs" triggers</td>
</tr>
<tr>
<td><code>high-cpu</code></td>
<td>At most 3 concurrent "high-cpu" triggers</td>
</tr>
<tr>
<td><code>_</code> (underscore)</td>
<td>At most 10 concurrent triggers with no execution group</td>
</tr>
<tr>
<td><code>*</code> (asterisk)</td>
<td>Default limit of 5 for any group not explicitly listed</td>
</tr>
</tbody></table>
<p>Special limit values:</p>
<ul>
<li><code>unlimited</code>, <code>none</code>, or <code>null</code>: no restriction (same as not listing the group)</li>
<li><code>0</code>: forbidden on this node</li>
</ul>
<h3 id="via-dependency-injection">Via dependency injection</h3>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseExecutionLimits(limits =&gt;
    {
        limits.ForGroup("batch-jobs", maxConcurrent: 2);
        limits.ForGroup("high-cpu", maxConcurrent: 3);
        limits.ForDefaultGroup(maxConcurrent: 10);
        limits.ForOtherGroups(maxConcurrent: 5);
    });
});</code></pre>
<h3 id="via-scheduler-api-at-runtime">Via scheduler API at runtime</h3>
<pre data-lang="csharp"><code>scheduler.SetExecutionLimits(
    new ExecutionLimits()
        .ForGroup("batch-jobs", 2)
        .ForDefaultGroup(10)
        .ForOtherGroups(5));</code></pre>
<p>Limits take effect on the next trigger acquisition cycle. Pass <code>null</code> to clear all limits:</p>
<pre data-lang="csharp"><code>scheduler.SetExecutionLimits(null);</code></pre>
<h2 id="how-it-works">How it works</h2>
<p>On each trigger acquisition cycle:</p>
<ol>
<li>The scheduler thread computes the free slots per execution group: configured limit minus running count.</li>
<li>It passes these to the job store during trigger acquisition.</li>
<li>The job store skips triggers whose execution group has no free slot.</li>
<li>A group's running count goes up when a job starts and down when it completes.</li>
</ol>
<p>So:</p>
<ul>
<li>The overall thread pool limit (<code>quartz.threadPool.threadCount</code>) is still the global cap.</li>
<li>Execution group limits add per-group caps within that pool.</li>
<li>At worst, a group is slightly under-used for one cycle if a slot frees up between computation and acquisition.</li>
</ul>
<h2 id="clustering-considerations">Clustering considerations</h2>
<p>Execution limits are <strong>per node</strong>: each node declares and enforces its own, because nodes may have
different hardware.</p>
<p>Example: a cluster with dedicated batch nodes and API nodes:</p>
<pre data-lang="text"><code># batch-node.properties
quartz.executionLimit.batch-jobs = 8
quartz.executionLimit.* = 2

# api-node.properties
quartz.executionLimit.batch-jobs = 0
quartz.executionLimit.* = 10</code></pre>
<h2 id="interaction-with-disallowconcurrentexecution">Interaction with DisallowConcurrentExecution</h2>
<p><code>[DisallowConcurrentExecution]</code> is always respected. A trigger must satisfy both constraints to be
acquired.</p>
<p>The order of the two checks differs by store. It matters only because a slot can be spent on a trigger
that is then dropped.</p>
<ul>
<li><code>RAMJobStore</code> checks <code>[DisallowConcurrentExecution]</code> first, the execution group limit second.</li>
<li>In the ADO job store neither is a SQL predicate. The candidate select returns each trigger's execution
group and the delegate counts slots down as it reads the rows; <code>[DisallowConcurrentExecution]</code> is
checked afterwards in the acquisition loop.</li>
</ul>
<p>Either way, a dropped trigger stays where it is and is reconsidered on the next cycle.</p>
<h2 id="database-migration">Database migration</h2>
<p>ADO.NET job stores keep the execution group in an <code>EXECUTION_GROUP</code> column on <code>QRTZ_TRIGGERS</code>. Without
the column, values set with <code>WithExecutionGroup()</code> are not persisted and every trigger looks ungrouped
after a restart. With RAMJobStore, execution group limits work without schema changes.</p>
<p>An ADO job store that uses execution groups needs the column. Add it to <code>QRTZ_TRIGGERS</code>:</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;

-- PostgreSQL / MySQL / SQLite
ALTER TABLE QRTZ_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;

-- Oracle
ALTER TABLE QRTZ_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);</code></pre>
<p>Optionally, add it to <code>QRTZ_FIRED_TRIGGERS</code> for forward compatibility. It is not read or written yet;
it is reserved for future cluster-wide execution group counting:</p>
<pre data-lang="sql"><code>ALTER TABLE QRTZ_FIRED_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;  -- SQL Server
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;  -- PostgreSQL/MySQL/SQLite
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);  -- Oracle</code></pre>
<p>The scheduler probes for the column at startup and logs at Debug level if it is missing.</p>
<h2 id="dashboard">Dashboard</h2>
<p>The Quartz Dashboard shows the execution group on:</p>
<ul>
<li>the trigger list page (an "Execution Group" column)</li>
<li>the trigger detail page</li>
<li>the currently executing page, for each running job</li>
</ul>
<h2 id="common-scenarios">Common scenarios</h2>
<h3 id="preventing-batch-jobs-from-starving-interactive-work">Preventing batch jobs from starving interactive work</h3>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt;
{
    limits.ForGroup("batch", maxConcurrent: 3);    // max 3 batch jobs
    limits.ForOtherGroups(maxConcurrent: 10);      // everything else gets up to 10
});</code></pre>
<h3 id="dedicating-a-node-to-specific-workloads">Dedicating a node to specific workloads</h3>
<pre data-lang="text"><code># Only run "reports" group on this node
quartz.executionLimit.reports = 10
quartz.executionLimit.* = 0</code></pre>
<h3 id="multi-tenant-isolation">Multi-tenant isolation</h3>
<pre data-lang="csharp"><code>limits.ForGroup("tenant-a", maxConcurrent: 5);
limits.ForGroup("tenant-b", maxConcurrent: 5);
limits.ForGroup("tenant-c", maxConcurrent: 5);</code></pre>
<ul>
<li>Every trigger of a tenant must carry <code>.WithExecutionGroup("tenant-a")</code>. The execution group is a
separate tag, not derived from the trigger's key group.</li>
<li>Limits are per node: a three-node cluster with the configuration above allows fifteen concurrent jobs
per tenant, not five.</li>
</ul>
<p>See <a href="#/quartz-3.x/multi-tenancy">Multi-Tenancy</a> and <a href="#/tenancy-patterns">Tenancy Patterns</a> for the other
ways to separate tenants and how to choose.</p>
`
})
