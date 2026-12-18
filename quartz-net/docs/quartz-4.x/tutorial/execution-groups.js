// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/execution-groups", {
  ko: `<p>실행 그룹 제한 얼마나 많은 스레드 작업의 범주를 사용할 수 있는지, 그래서 자원 - 무거운 작업 스레드의 경량 하나를 starve하지 않습니다.</p>
<h2 id="concepts">회사 소개</h2>
<p>실행 그룹은 <code>"batch-jobs"</code>, <code>"high-cpu"</code>, <code>"large-ram"</code> 또는 <code>"reports"</code>와 같은 작업의 리소스 요구 이름을 지정하는 트리거에 옵션 태그입니다.</p>
<p>실행 제한은 그룹이 사용할 수 있는 많은 스레드는 다음과 같습니다 :</p>
<table>
<thead>
<tr>
<th>제한</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td>긍정적 인 정수 (예 : <code>5</code>)</td>
<td>대부분의 많은 동시 실행</td>
</tr>
<tr>
<td><code>0</code></td>
<td>그룹이 결코 실행되지 않습니다.</td>
</tr>
<tr>
<td>구성되지 않습니다.</td>
<td>무제한</td>
</tr>
</tbody></table>
<p>각 제한은 <code>ExecutionLimitScope</code>에 대해 계산됩니다.</p>
<table>
<thead>
<tr>
<th>Scope</th>
<th>번호입니다</th>
<th>사용하기</th>
</tr>
</thead>
<tbody><tr>
<td><code>Node</code> (기본값)</td>
<td>이 노드가 한 번에 실행될 수 있는 것; 각 노드는 자체 복사를 시행하므로 N 노드는 N 시간을 실행할 수 있습니다.</td>
<td>다른 하드웨어: 일괄 노드와 API 노드는 다른 숫자를 원한다</td>
</tr>
<tr>
<td><code>Cluster</code></td>
<td>모든 노드가 작업 저장소를 공유하는 것은 그들 사이에 실행될 수 있습니다.</td>
<td>quotas: "이 열거는 8 개의 스레드를 얻을, 그러나 많은 노드가</td>
</tr>
</tbody></table>
<p>한 세트의 한계는 범위를 모두 섞을 수 있습니다. 범위가 없는 한계는 항상 실행 한계로 노드로 스코프됩니다.</p>
<p>4.6: 노드는 그룹을 봉사하거나 거부할 수 있으므로 <code>gpu</code> 트리거는 GPU가 있는 노드에서만 실행됩니다. 루팅을 참조하십시오: 노드는 그룹에 봉사합니다. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></p>
<h2 id="setting-execution-groups-on-triggers">트리거에서 실행 그룹을 설정</h2>
<p><code>TriggerBuilder.WithExecutionGroup()</code>를 사용하십시오:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithExecutionGroup("batch-jobs")
    .WithCronSchedule("0 0 2 * * ?")
    .Build();</code></pre>
<p>실행 그룹 (<code>null</code>)없이 트리거는 기본 동작을 사용합니다. 작업의 모든 트리거는 동일한 실행 그룹을 공유해야 합니다.</p>
<p>그룹 사이에 저장 된 트리거를 이동하여 재조정하지 않고:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    trigger.Key,
    new TriggerDetailsUpdate().WithExecutionGroup("batch-jobs"));

// pass null to take the trigger out of every group
await scheduler.UpdateTriggerDetails(
    trigger.Key,
    new TriggerDetailsUpdate().WithExecutionGroup(null));</code></pre>
<p>새로운 그룹은 다음 인수 사이클에서 적용됩니다. 실행 작업은 그룹에 대해 계산을 유지하고 아래를 취득했습니다.</p>
<p>그룹을 실행할 수 없는 이름:</p>
<table>
<thead>
<tr>
<th>이름</th>
<th>관련 제품</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>the "other groups" catch-all limit</td>
</tr>
<tr>
<td><code>_</code></td>
<td>default (ungrouped) 트리거에 대한 속성 구성 별</td>
</tr>
<tr>
<td><code>null</code> (case-insensitive)</td>
<td><code>_</code>과 같은 별명</td>
</tr>
</tbody></table>
<p>빈 또는 whitespace-only 문자열은 <code>null</code> (그룹 없음)이 됩니다. 이름은 <code>{key}</code> 위주자를 나타낼 수 있습니다. <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">Per-tenant limits</a>를 참조하십시오.</p>
<h3 id="manual-and-startup-firings">매뉴얼 및 시작 서류</h3>
<p><code>TriggerJob</code>은 자체의 트리거를 구축하고, 이제 대쉬보드의 트리거를 수행, HTTP API, 에이전트, 작업 체인의 다음 링크 및 <code>RunAtStartup</code>. 4.6에서 트리거는 적용 된 첫 번째 그룹을 가지고:</p>
<table>
<thead>
<tr>
<th>주문</th>
<th>그룹</th>
<th>때  Skipped</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>작업 유형의 <code>[ExecutionGroup]</code>; 위주자는 실행의 <code>JobDataMap</code> 과속을 읽습니다</td>
<td>속성이 없거나 값이 없는 위주자는 이 노드를 로드할 수 없습니다.</td>
</tr>
<tr>
<td>2</td>
<td>일의 모든 트리거는 운반합니다</td>
<td>트리거 없음, 2 그룹, 또는 ungrouped 트리거</td>
</tr>
<tr>
<td>3</td>
<td>아무도</td>
<td>—</td>
</tr>
</tbody></table>
<p>제한 및 라우팅은 다른 트리거에 적용. 값이없는 템플릿은 결코 필링을 실패하지 않습니다.</p>
<h2 id="configuring-execution-limits">Configuring 실행 제한</h2>
<h3 id="via-properties">Via 속성</h3>
<pre data-lang="properties"><code>quartz.executionLimit.batch-jobs = 2
quartz.executionLimit.high-cpu = 3
quartz.executionLimit._ = 10
quartz.executionLimit.* = 5

quartz.clusterExecutionLimit.tenant-acme = 8
quartz.clusterExecutionLimit.tenant:* = 2</code></pre>
<table>
<thead>
<tr>
<th>키</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.executionLimit.batch-jobs</code></td>
<td>대부분의 2 concurrent "batch-jobs"이 노드에 트리거</td>
</tr>
<tr>
<td><code>quartz.executionLimit.high-cpu</code></td>
<td>이 노드에서 가장 3개의 동시 "high-cpu" 트리거</td>
</tr>
<tr>
<td><code>quartz.executionLimit._</code> (underscore)</td>
<td>이 노드에서 실행 그룹이 없는 10개의 동시 트리거에서</td>
</tr>
<tr>
<td><code>quartz.executionLimit.*</code> (asterisk)</td>
<td>명시적으로 나열되지 않은 모든 그룹에 대한 5의 기본 제한</td>
</tr>
<tr>
<td><code>quartz.clusterExecutionLimit.tenant-acme</code></td>
<td>대부분의 8 동시 "tenant-acme"는 전체 클러스터를 통해 트리거합니다.</td>
</tr>
<tr>
<td><code>quartz.clusterExecutionLimit.tenant:*</code></td>
<td><code>tenant:</code>을 시작으로 각 그룹에 대해 2에서 클러스터를 가로지르는 것을 알 수 있습니다. <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">Per-tenant limits</a>를 참조하세요.</td>
</tr>
</tbody></table>
<p><code>quartz.clusterExecutionLimit.*</code>은 <code>_</code> 및 <code>*</code>, <code>quartz.executionLimit.*</code>과 같은 값과 같은 그룹 키가 걸립니다. 범위는 다를 수 있습니다. <code>quartz.executionLimit</code>의 모든 키가 그룹 이름이며 각 값은 범위를 위해 맞춤법이 없는 것을 제외하고는 별도의 접두사입니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>unlimited</code>, <code>none</code> 또는 <code>null</code></td>
<td>제한 없음, 그룹을 나열하지 않는 것과 동일; 범위 없음</td>
</tr>
<tr>
<td><code>0</code></td>
<td>완전히 금지합니다.</td>
</tr>
</tbody></table>
<h3 id="via-appsettings-json"><code>appsettings.json</code>을 통해</h3>
<p>동일한 열쇠, 섹션로:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "ExecutionLimit": {
      "batch-jobs": 2,
      "_": 10,
      "*": 5
    },
    "ClusterExecutionLimit": {
      "tenant-acme": 8,
      "tenant:*": 2
    }
  }
}</code></pre>
<ul>
<li>그룹 이름은 그 경우를 유지합니다 : <code>"Reports"</code>은 그룹 <code>Reports</code>를 제한합니다.</li>
<li>접두사 열쇠는 읽음으로 썼습니다. <code>"tenant:*": 2</code>와 <code>"tenant": { "*": 2 }</code>는 동일한 열쇠입니다.</li>
<li>환경 변수로서, 플랫폼은 <code>*</code>을 이름을 지정합니다. <code>Quartz__ClusterExecutionLimit__tenant__*=2</code>.</li>
</ul>
<h3 id="via-dependency-injection">의존성 주입을 통해</h3>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseExecutionLimits(limits =&gt;
    {
        limits.ForGroup("batch-jobs", maxConcurrent: 2);                        // per node
        limits.ForGroup("high-cpu", maxConcurrent: 3);                          // per node
        limits.ForGroup("tenant-acme", 8, ExecutionLimitScope.Cluster);         // per cluster
        limits.ForDefaultGroup(maxConcurrent: 10);
        limits.ForOtherGroups(maxConcurrent: 5);
    });
});</code></pre>
<p><code>ForGroup</code>, <code>ForGroupsWithPrefix</code>, <code>ForDefaultGroup</code> 및 <code>ForOtherGroups</code>는 <code>Node</code>에 기본적으로 <code>ExecutionLimitScope</code>를 선택적 트레일을 가지고 있습니다.</p>
<p>서비스에서 온 제한을 위해, per-tenant quotas와 같은 응용 구성을 구성, 컨테이너를 수신하는 하중 초과를 사용합니다. 콜백은 스케줄러가 내장되면 옵션이 경계, 포스트 구성 및 검증된 후 실행됩니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseExecutionLimits((serviceProvider, limits) =&gt;
{
    TenantQuotaOptions quotas = serviceProvider.GetRequiredService&lt;IOptions&lt;TenantQuotaOptions&gt;&gt;().Value;

    foreach ((string tenant, int maxConcurrent) in quotas.PerTenant)
    {
        limits.ForGroup(tenant, maxConcurrent, ExecutionLimitScope.Cluster);
    }
}));</code></pre>
<h3 id="via-scheduler-api-at-runtime">runtime에서 Scheduler API를 통해</h3>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(
    ExecutionLimitsBuilder.Create()
        .ForGroup("batch-jobs", 2)
        .ForDefaultGroup(10)
        .ForOtherGroups(5)
        .Build());</code></pre>
<p><code>ExecutionLimitsBuilder</code>은 mutable입니다; <code>ExecutionLimits</code>, <code>Build()</code> 반환 및 스케줄러가 읽고, 그렇지 않다, 그래서 제한은 스케줄러 스레드에서 변경할 수 없습니다.</p>
<h3 id="letting-the-trigger-group-stand-in">트리거 그룹 스탠드를 하자</h3>
<p>일정이 이미 트리거 그룹 (제 10 당 그룹, 하위 시스템 당)에 의해 작동 할 때, 같은 이름의 실행 그룹과 각 트리거 대신 <code>UseTriggerGroupWhenUnset()</code>을 사용합니다.</p>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(
    ExecutionLimitsBuilder.Create()
        .UseTriggerGroupWhenUnset()
        .ForGroup("tenant-a", 4)   // names a trigger group here, because none of its triggers name one
        .ForOtherGroups(2)         // every other tenant gets two
        .Build());</code></pre>
<p>실행 그룹이 없는 트리거는 <code>TriggerKey.Group</code>이 아니었지만,</p>
<ul>
<li>명시된 실행 그룹은 항상 승리합니다. 파생는 단지 간격을 채웁니다.</li>
<li><strong>아무것도 서로 멸망하지 않습니다.</strong> <code>ITrigger.ExecutionGroup</code>은 <code>null</code>를 읽고 저장은 <code>null</code>를 <code>EXECUTION_GROUP</code>로 쓸 수 있습니다. 규칙은 제한이 평가되는 유일한 것만 적용됩니다: 스케줄러 스레드의 불빛 계산 및 작업 저장소의 취득 필터. 변경을 해제하면 제한이 읽는 방법 만.</li>
<li>회복된 실행는 그것의 자신의 트리거의 그룹에 대하여 조사합니다. 회복 트리거는 <code>RECOVERING_JOBS</code>에서 저장됩니다, 그러나 4.7에서 그것의 실행는 트리거의 밑에 그것 재생합니다 제한됩니다.</li>
<li><code>ForDefaultGroup</code>는 적용 중지합니다. 트리거가 ungrouped되지 않습니다. <code>ForGroup</code>/<code>ForOtherGroups</code> 아래 떨어지는 것입니다. 예외 : 그룹이 예약 된 이름 (<code>*</code>, <code>_</code>, <code>null</code>)과 같은 맹세 함은 ungrouped를 유지합니다.</li>
<li>코드 전용입니다. <code>quartz.executionLimit.*</code> 속성이 없습니다. 그 접두사의 모든 키가 그룹 이름입니다.</li>
</ul>
<p><code>TryGetLimit(group, out int? maxConcurrent)</code>로 다시 한도를 읽거나 <code>Groups</code>를 삽입합니다. 각 항목의 <code>Group</code>는 <code>ExecutionGroupScope</code>, 4 개의 케이스 중 하나입니다 : <code>Default</code> (노 실행 그룹과 트리거), <code>OtherGroups</code> (캐치 올), <code>Named(name)</code> 및 <code>GroupsWithPrefix(prefix)</code>, 그래서 sentinel 문자열이 포함되지 않습니다. <code>Scope</code>는 숫자가 계산 된 것을 말한다 :</p>
<pre data-lang="csharp"><code>ExecutionLimits? limits = await scheduler.GetExecutionLimits();
foreach (ExecutionGroupLimit limit in limits?.Groups ?? [])
{
    string group = limit.Group.IsDefault ? "(no group)"
        : limit.Group.IsOtherGroups ? "(other groups)"
        : limit.Group.IsPrefix ? $"(each group starting with {limit.Group.Prefix})"
        : limit.Group.Name!;
    Console.WriteLine($"{group}: {limit.MaxConcurrent?.ToString() ?? "unlimited"} per {limit.Scope}");
}

limits?.TryGetLimit(ExecutionGroupScope.Named("batch-jobs"), out int? batchLimit);</code></pre>
<p>한계는 다음 트리거 취득 사이클에 영향을받습니다. <code>null</code>을 통과하여 모든 제한을 지우십시오.</p>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(null);</code></pre>
<h3 id="the-in-configuration-keys-and-the-other">구성 키의 <code>*</code>, 다른 <code>*</code></h3>
<p>구성은 기본 그룹 <code>_</code> (또는 <code>null</code>) 및 캐치-all <code>*</code>를 사용합니다. Quartz의 다른 <code>*</code>는 선호 노드 핀으로 꼿기에서 다른 것을 의미합니다.</p>
<table>
<thead>
<tr>
<th>어디에서 나타낸다</th>
<th><code>*</code>이 있음</th>
<th>Typed 판독</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.executionLimit.*</code> 또는 <code>quartz.clusterExecutionLimit.*</code> 키 / 실행 제한 HTTP 몸</td>
<td>자신의 한계가 없는 명명 그룹에 적용되는 캐치 - 모든 제한 (단일 트리거에 해당)</td>
<td><code>ExecutionGroupScope.OtherGroups</code></td>
</tr>
<tr>
<td>동일한 키, <code>quartz.executionLimit.tenant:*</code> / <code>"tenant:*"</code>의 접두사 후</td>
<td><code>tenant:</code> 을 시작하는 제한 각 그룹은 얻다</td>
<td><code>ExecutionGroupScope.GroupsWithPrefix("tenant:")</code></td>
</tr>
<tr>
<td>트리거 행의 선호 노드 열</td>
<td>자동 핀 노드가 아직 주장하지 않았습니다. 트리거는 한 노드가 먼저 실행을 때까지 어디에서 실행하고 그것을 유지</td>
<td><code>PreferredNode.Auto</code></td>
</tr>
</tbody></table>
<p><code>*</code>은 모두 예약됩니다. 트리거는 <code>*</code>을 실행 그룹으로 가질 수 없으며 노드는 <code>*</code>을 스케줄러 인스턴스 ID로 가질 수 없습니다.</p>
<h2 id="per-tenant-limits">Per-tenant limits</h2>
<p>10개가 넘는 참가자가 등록하지 않고 모든 10개의 권한을 부여하려면, 각 10개의 그룹에서 그 이름을 붙이고, 접두사로 가족을 제한하십시오:</p>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt; limits
    .ForGroupsWithPrefix("tenant:", 2, ExecutionLimitScope.Cluster) // two for each tenant
    .ForGroup("tenant:vip", 8, ExecutionLimitScope.Cluster));       // a group's own limit wins</code></pre>
<p>어떤 제한 그룹을 지배, <code>tenant:acme</code> 예를 들어:</p>
<table>
<thead>
<tr>
<th>주문</th>
<th>제한</th>
<th>예제</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>그룹의 자체</td>
<td><code>ForGroup("tenant:acme", 8)</code> 또는 <code>Unlimited("tenant:acme")</code></td>
</tr>
<tr>
<td>2</td>
<td>가장 긴 접두사 그룹이 시작</td>
<td><code>ForGroupsWithPrefix("tenant:", 2)</code></td>
</tr>
<tr>
<td>3</td>
<td>the catch-all</td>
<td><code>ForOtherGroups(5)</code></td>
</tr>
</tbody></table>
<ul>
<li>각 그룹은 자신의 한계를 얻습니다. <code>tenant:acme</code>과 <code>tenant:initech</code>는 각각 두 개를 실행하고 두 개는 두 개가 아닙니다.</li>
<li>이름 그룹은 동일한 텍스트의 접두사를 이룹니다. <code>ForGroup("tenant:", 1)</code>과 <code>ForGroupsWithPrefix("tenant:", 2)</code>로, 그룹 <code>tenant:</code>은 하나씩 실행합니다. <code>tenant:acme</code>는 두 가지를 실행합니다.</li>
<li>실행 그룹이 없는 트리거는 접두사에 결코 일치하지 않습니다.</li>
<li>노드와 클러스터 범위는 제한이 없습니다.</li>
<li>접두사는 카운트가 걸립니다. 무제한이 될 수 없으며 <code>*</code>과는 끝이 없습니다.</li>
<li><code>ForGroup</code>과 <code>Unlimited</code>는 <code>*</code>에서 이름을 구부릴 수 있으므로 구성이 접두사에 매겨지는 것을 방지합니다.</li>
</ul>
<table>
<thead>
<tr>
<th>어디</th>
<th>Spelling</th>
</tr>
</thead>
<tbody><tr>
<td>속성</td>
<td><code>quartz.executionLimit.tenant:* = 2</code>, <code>quartz.clusterExecutionLimit.tenant:* = 2</code></td>
</tr>
<tr>
<td><code>appsettings.json</code></td>
<td><code>"ClusterExecutionLimit": { "tenant:*": 2 }</code>을 설명합니다. <code>appsettings.json</code>를 참조하십시오. <a href="#/quartz-4.x/tutorial/execution-groups#via-appsettings-json">↗ appsettings.json을 통해</a></td>
</tr>
<tr>
<td>HTTP API 몸, <code>HttpScheduler</code></td>
<td>키 <code>"tenant:*"</code></td>
</tr>
<tr>
<td>다시 읽기 제한</td>
<td><code>ExecutionGroupScope.GroupsWithPrefix("tenant:")</code>: <code>IsPrefix</code>, <code>Prefix</code></td>
</tr>
<tr>
<td>대시보드</td>
<td>"그룹은 'tenant:'"열로 시작; 각 10ant의 행은 <code>(tenant:*)</code>을 제한 옆에 상속합니다.</td>
</tr>
</tbody></table>
<h3 id="naming-the-group-after-the-tenant">10만 건의 후 그룹을 칭한다</h3>
<p><code>WithExecutionGroup</code>은 <code>{key}</code> 위주자를 수용합니다. <code>Build()</code>는 트리거 자체 <code>JobDataMap</code>에서 해결하며, 현재는 Cron 표현에서 <code>H</code>를 해결하고 트리거는 해결 된 이름을 저장합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .ForJob(job)
    .UsingJobData("TenantId", tenantId)
    .WithExecutionGroup("tenant:{TenantId}")   // stored as "tenant:acme"
    .StartNow()
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>규칙</th>
<th>Behaviour</th>
</tr>
</thead>
<tbody><tr>
<td>값이 나온다.</td>
<td>트리거의 <code>JobDataMap</code>; 작업이 아니라, 빌더는하지 않습니다</td>
</tr>
<tr>
<td>Missing 또는 <code>null</code> 키</td>
<td><code>Build()</code>이 <code>FormatException</code>를 키로 묶는 것</td>
</tr>
<tr>
<td><code>{{</code>, <code>}}</code></td>
<td>리터 <code>{</code>, <code>}</code></td>
</tr>
<tr>
<td>동봉 <code>{</code>, 혼자 <code>}</code>, 빈 <code>{}</code></td>
<td><code>WithExecutionGroup</code>이 <code>ArgumentException</code>를 던졌습니다.</td>
</tr>
<tr>
<td>공백 또는 예약된 이름에 대한 해결</td>
<td><code>Build()</code>이 <code>FormatException</code>를 던졌습니다.</td>
</tr>
<tr>
<td>파일 형식</td>
<td>invariant 문화</td>
</tr>
<tr>
<td><code>GetTriggerBuilder()</code></td>
<td>기록 된 이름으로 저장 된 이름을 재구성합니다.</td>
</tr>
<tr>
<td>Scheduling 파일, <code>TriggerDetailsUpdate</code>, HTTP API</td>
<td>작성된 이름으로 이름을 갖는다. 위주자 없음.</td>
</tr>
</tbody></table>
<p>작업 유형에 대해 한 번 그룹을 선언하려면 <code>[ExecutionGroup]</code>을 사용하십시오. 그 자리는 트리거 <code>JobDataMap</code>를 너무 읽습니다.</p>
<pre data-lang="csharp"><code>[ExecutionGroup("tenant:{TenantId}")]
public sealed class TenantReportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create&lt;TenantReportJob&gt;()
    .ForJob("tenant-report")
    .UsingJobData("TenantId", tenantId)   // the attribute's {TenantId}
    .StartNow()
    .Build();                             // stored as "tenant:acme"</code></pre>
<table>
<thead>
<tr>
<th>Trigger가 내장 된 것</th>
<th><code>[ExecutionGroup]</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerBuilder.Create&lt;TJob&gt;()</code>, <code>q.AddTrigger&lt;TJob&gt;</code>, <code>q.ScheduleJob&lt;TJob&gt;</code>, <code>[CronTrigger]</code>, <code>[SimpleTrigger]</code></td>
<td>적용; placeholders는 트리거의 <code>JobDataMap</code>를 읽습니다</td>
</tr>
<tr>
<td><code>ScheduleJob&lt;TJob, TInput&gt;(input, …)</code></td>
<td>해당 소유자가 없을 때 적용; 위주자와 함께, <code>OneOffJobOptions.ExecutionGroup</code>가 설정되지 않는 한 통화는 <code>FormatException</code>을 던집니다</td>
</tr>
<tr>
<td><code>TriggerJob</code>, <strong>Trigger now</strong>, <code>RunAtStartup</code></td>
<td>적용; placeholders는 작업의 및 발포의 데이터를 읽습니다. 수동 및 시작 실행 발포를 참조하십시오 <a href="#/quartz-4.x/tutorial/execution-groups#manual-and-startup-firings">↗ 매뉴얼 및 시작 서류</a></td>
</tr>
<tr>
<td><code>TriggerBuilder.Create()</code>, for <code>IJob</code></td>
<td>읽지 않은 설명입니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>WithExecutionGroup</code> 또는 <code>OneOffJobOptions.ExecutionGroup</code>는 속성을 통해 이깁니다. <code>WithExecutionGroup(null)</code>는 한 트리거를 끕니다.</li>
<li>속성은 기본 클래스에서 상속되며 인터페이스에서 읽지 않습니다.</li>
<li>속성이 추가되기 전에 트리거가 저장 된 그룹을 유지했다.</li>
</ul>
<p>한쪽에, 호출 사이트에서 tenant 이름을. <code>OneOffJobOptions.ExecutionGroup</code>은 기록 된 이름으로 저장됩니다. 한-오프 트리거의 작업 데이터는 입력, 저장 전체이므로, 다음을 읽을 수있는 위주자에 대한 아무것도 없습니다.</p>
<pre data-lang="csharp"><code>await scheduler.ScheduleJob&lt;TenantExportJob, TenantExport&gt;(
    export,
    TimeSpan.FromMinutes(5),
    new OneOffJobOptions { ExecutionGroup = $"tenant:{export.TenantId}" },
    cancellationToken);</code></pre>
<h3 id="many-tenants">많은 10 명의 참가자</h3>
<p>각 종자는 자신의 것에 얽혀있다. 스케줄러 스레드는 0에 도달 할 때 그룹의 카운트를 떨어 뜨리고, 그래서 메모리는 이제까지 10 종을 실행하지 않습니다. 클러스터의 접두사는 클러스터의 한계와 동일한 <code>QRTZ_FIRED_TRIGGERS</code> 골재에 의해 계산됩니다.</p>
<blockquote>
<p><strong>TIP</strong> 선택 지수는 여기에 적용됩니다. 클러스터의 투여 한계를 실행하고 일상적으로 비행에서 작업의 4 가지 숫자를 보유하면 클러스터의 투과율이 집계 속도를 높입니다. 표준 스키마에 있지 않습니다, 쓰기 비용에 그것은 모든 발포에 추가: <a href="#/quartz-4.x/tutorial/execution-groups#cluster-scoped-limits">↗ 클러스터 -scoped 한계</a></p>
<pre data-lang="sql"><code>CREATE INDEX IDX_QRTZ_FT_EG_TG ON QRTZ_FIRED_TRIGGERS (SCHED_NAME, EXECUTION_GROUP, TRIGGER_GROUP);</code></pre>
</blockquote>
<h2 id="rate-limiting">제한 비율</h2>
<p>실행 제한 캡 몇 번에 실행되는 몇 가지 서류, 시간 당 몇 번 시작 하지. 캡은 창당 시작하려면 <code>System.Threading.RateLimiting</code>을 기다리는 작업 미들웨어를 등록하십시오. <a href="#/quartz-4.x/tutorial/job-execution-middleware">↗ 작업 실행 미들웨어</a></p>
<pre data-lang="csharp"><code>public sealed class RateLimitMiddleware(PartitionedRateLimiter&lt;IJobExecutionContext&gt; limiter) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // The firing's token, so interrupting the firing ends the wait and the job does not run.
        using RateLimitLease lease = await limiter.AcquireAsync(context, permitCount: 1, cancellationToken);

        if (!lease.IsAcquired)
        {
            // The limiter's queue is full. A failure, so the trigger's retry policy decides what follows.
            throw new JobExecutionException($"No start permit for execution group '{context.Trigger.ExecutionGroup}'.");
        }

        await next(context, cancellationToken);
    }
}</code></pre>
<p>이 제한자는 실행 그룹에 의해 분할, 그리고 같은 그룹에 대한 실행 제한을 제공합니다:</p>
<pre data-lang="csharp"><code>// 100 starts an hour for each tenant's group, counted in ten-minute segments
PartitionedRateLimiter&lt;IJobExecutionContext&gt; limiter = PartitionedRateLimiter.Create&lt;IJobExecutionContext, string&gt;(context =&gt;
    context.Trigger.ExecutionGroup is { } group &amp;&amp; group.StartsWith("tenant:", StringComparison.Ordinal)
        ? RateLimitPartition.GetSlidingWindowLimiter(group, _ =&gt; new SlidingWindowRateLimiterOptions
        {
            PermitLimit = 100,
            Window = TimeSpan.FromHours(1),
            SegmentsPerWindow = 6,
            QueueLimit = int.MaxValue, // the execution limit below bounds what can wait
        })
        : RateLimitPartition.GetNoLimiter(string.Empty));

services.AddQuartz(q =&gt;
{
    // before AddJobTimeout, so waiting for a permit does not spend the job's budget
    q.AddJobMiddleware(new RateLimitMiddleware(limiter));

    // a waiting firing holds a thread and counts here: two per tenant, waiting or running
    q.UseExecutionLimits(limits =&gt; limits.ForGroupsWithPrefix("tenant:", 2));
});</code></pre>
<table>
<thead>
<tr>
<th>사례</th>
<th>무슨 일이 일어나는지</th>
</tr>
</thead>
<tbody><tr>
<td>제한을 통해 제출</td>
<td>허용을 기다리는 다음 실행</td>
</tr>
<tr>
<td>Misfire</td>
<td>아무도: 트리거는 대기의 앞에 인수되었습니다</td>
</tr>
<tr>
<td><code>ScheduledFireTimeUtc</code>, retries, continuations</td>
<td>변경되지 않습니다.</td>
</tr>
<tr>
<td>기다리는 동안 Interrupted</td>
<td>작업이 실행되지 않습니다; 취소 된 후 실행 종료</td>
</tr>
<tr>
<td>제한자의 큐가 가득합니다.</td>
<td><code>JobExecutionException</code>을 설명하므로 트리거의 재량 정책이 결정합니다.</td>
</tr>
</tbody></table>
<p><strong>비용은 대기 중의 스레드입니다.</strong> 대기 중에는 실행중인 것입니다. 스레드 풀 스레드와 그룹의 실행 제한의 슬롯을 보유하고 있으며 <code>[DisallowConcurrentExecution]</code>은 그것을 계산합니다.</p>
<ul>
<li>한 번에 기다릴 수 있는 것은 스레드 풀과 그룹의 실행 제한에 의해 경계됩니다. 샘플이거나, 스로틀 그룹이 풀을 채울 수 있도록 한 것을 설정하십시오.</li>
<li>실행 제한을 과거에, 그룹의 트리거는 저장소에 체재하고 어떤 열거한 일 (Cluster-scoped 한계의 4를 실행합니다) 같이 실행을 수 있습니다. <a href="#/quartz-4.x/tutorial/execution-groups#cluster-scoped-limits">↗ 클러스터 -scoped 한계</a></li>
<li><code>AddJobTimeout</code> 이전 등록, 또는 대기는 작업의 타임 아웃을 소비.</li>
<li>작업이 허용하는 종료는 허용하지 않습니다. 대신 <a href="#/quartz-4.x/configuration/reference#scheduler">ShutdownJobInterruption</a>을 설정하십시오.</li>
<li>실행의 실행 경간 및 지속의 대기 조사.</li>
</ul>
<p><strong>이 충분하지 않을 때.</strong> 한 프로세스에서 제한적 인 삶 : <code>N</code> 노드는 <code>N</code> 시간을 허용하고 재시작은 새로운 창을 시작합니다. 클러스터 전체 "<code>N</code>은 창 당 시작"은 작업 저장소가 시작될 필요가있다. <a href="https://github.com/quartznet/quartznet/issues/3347">#3347</a>, 지금 쇠퇴.</p>
<h2 id="how-it-works">동작 방식</h2>
<p>각 트리거 취득 주기에, 스케줄러 실:</p>
<ol>
<li>노드스코프의 한계에서 실행되는 카운트를 빼기로 그룹당 무료 슬롯을 Computes합니다. 클러스터의 한계는 구성으로 전달됩니다. 이 노드의 실행는 이미 저장소 보유 예약이며 두 번의 할당량을 가장 바쁜 노드에 반올릴 것입니다.</li>
<li>트리거 취득 중에 이 제한을 통과합니다.</li>
<li>작업 저장소는 클러스터가 비행에 있는 것을 통해 각 클러스터의 한계를 낮춥니다. 그 후 그룹이 무료 슬롯이 없는 트리거를 건너뛰십시오.</li>
<li>작업이 시작될 때 그룹의 실행 수를 증가시키고, 작업이 완료될 때 결정합니다. 마지막 인수에 불이행한 트리거를 다시 열었던 그룹의 슬롯을 무료로 사용하면 스케줄러 스레드를 한 번에 깨어 나갑니다. 다른 모든 완료는 아닙니다. 4.5 전에 트리거는 다음 유휴 대기 또는 스케줄 변경 (<a href="https://github.com/quartznet/quartznet/issues/4033">#4033</a>)을 기다립니다.</li>
</ol>
<p>So:</p>
<ul>
<li>스레드 풀 제한 (<code>quartz.threadPool.threadCount</code>)은 여전히 글로벌 캡입니다.</li>
<li>실행 그룹 제한은 내부에 per-group 캡을 추가합니다.</li>
<li>최악의 경우, 그룹은 약간의 언젠가 계산과 취득 사이에 슬롯이 열리면 한 사이클 동안 사용된다.</li>
</ul>
<h2 id="clustering-considerations">클러스터링 고려사항</h2>
<h3 id="node-scoped-limits">Node-scoped 한계</h3>
<p>각 노드는 자체 노드의 한계를 선언하고 시행합니다. 따라서 다른 하드웨어와 노드는 다를 수 있습니다. 예를 들어, 전용 배치 노드 및 API 노드:</p>
<pre data-lang="properties"><code># batch-node.properties
quartz.executionLimit.batch-jobs = 8
quartz.executionLimit.* = 2

# api-node.properties
quartz.executionLimit.batch-jobs = 0
quartz.executionLimit.* = 10</code></pre>
<p>각 구성 된 <code>batch-jobs = 8</code> 3 노드는 24 일괄 작업을 실행할 수 있습니다. 하드웨어 용량에 대한 권리, 할당량에 대한 잘못.</p>
<h3 id="cluster-scoped-limits">클러스터 -scoped 한계</h3>
<p>클러스터의 한계는 모든 노드에 의해 시행되는 전체 클러스터의 한 번호입니다.</p>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt; limits
    .ForGroup("tenant-acme", 8, ExecutionLimitScope.Cluster));</code></pre>
<p>카운트는 이미 모든 예약을 기록하는 <code>QRTZ_FIRED_TRIGGERS</code>에서 온다: 행은 트리거를 취득하면 실행 스레드행 실행이되고, 작업이 완료되거나 클러스터 복구가 노드 이후에 정리 될 때 삭제됩니다. <code>EXECUTION_GROUP</code> 열을 사용하여 실행 그룹에 의해 통합, 이미 4.x 스키마를 사용, 그래서 테이블 없음, 열 또는 마이그레이션이 추가됩니다.</p>
<p>1. 그것은 4.6부터 정확하고 자물쇠를 요합니다. 클러스터의 <code>TRIGGER_ACCESS</code> 잠금을 갖는 라운드는 클러스터의 X 1 잠금을 가지고, 한 개의 포함의 라운드, 그래서 두 개의 노드는 마지막 무료 스레드에 각각은 모두 "2의 3 비행"을 읽을 수 없습니다. 클러스터의 한계가 있는 노드의 각 라운드는, 어떤 그룹이 트리거가 안으로 잠겨있다; 인수 메트릭 <code>quartz.jobstore.lock.reason</code>는 <code>cluster_limit</code> 말한다. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free 실행 라운드</a>를 참조하십시오.</p>
<ul>
<li><code>LockFreeFiringRounds = false</code>는 4.5을 복원합니다. 한 둥글게 되었으므로 천장은 한 번의 인수 라운드에서 개최되었으며, 노드 당 가장 <code>limit + (nodes − 1)</code>, 하나에 설치되었습니다. 한 개 이상의 반요가 잠겨 있었다면 자동 <code>MaxBatchSize</code>는 최종 무료 스레드로 노드에 대한 오버워치를 유지했습니다.</li>
<li><code>AcquireTriggersWithinLock = true</code>은 4.1~4.5에 천장을 고정하고 각 라운드 클러스터 전체, 제한 또는 아닙니다. 여기에 구입하는 것은 아무것도 남아 없습니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> SQLite <code>AcquireTriggersWithinLock</code>는 시작에 SQLite를 위해 <code>true</code>에 강제됩니다, 잠그는 이유를 위해, 그래서 천장은 각 버전에 정확한 거기 있었습니다. SQLite 테스트는 SQL Server 또는 <code>PostgreSQL</code>에 4.5 경계에 대해 아무것도 증명합니다.</p>
</blockquote>
<p>2. 그것은 닫히지 않습니다. count와 작업 큐는 같은 데이터베이스에 있습니다. 저장이 제한되거나 노드가 분할되면 노드의 <code>AcquireNextTriggers</code>가 던져진 경우, 스케줄러 스레드가 <code>SchedulerError</code>를 올리고, 노드가 실행을 끄는 것은 없습니다. 데이터베이스 아웃리지가 실행됩니다. 천장을 제거하지 않습니다.</p>
<p>3. 죽은 노드의 슬롯은 복구 될 때까지 개최됩니다. <code>ClusterRecover</code>는 체크 인 캐비티 (<code>CheckinInterval</code> + <code>CheckinMisfireThreshold</code>)에서 실패한 노드의 방화관절 행을 삭제합니다. 그 후 예약은 여전히 계산되므로, 할당량은 짧게 보존되지 않고, 결코 보존되지 않습니다. 카운트 deliberately는 체크 인을 놓친 노드를 포함합니다. 여전히 작업이 다르게 축소되고 클러스터가 천장을 초과 할 수 있도록합니다.</p>
<p>4. Held-back 작업은 실행을 수 있습니다. 천장에 의해 다시 개최되는 트리거는 <code>WAITING</code>을 유지하고, 인수는 그 불 임계값보다 오래 아무것도 제외합니다 (점수 <code>MisfireThreshold</code>, 기본으로 1 분). 천장에 그룹은 <code>RecoverMisfiredJobs</code>에 백로그를 보내며 각 트리거의 불쾌한 지시를 적용합니다. 클러스터의 한계가 있는 것 같습니다. 포화 노드는 트리거를 피어로 잃고, 포화 클러스터는 동료가 없습니다. 백로그가 중요하면 제한된 그룹의 트리거가 <code>WithMisfireThreshold</code> 또는 <code>IgnoreMisfires</code>로 소유 한 임계값을 부여합니다. 저장소 <code>MisfireThreshold</code>를 올리는 것은 모든 트리거를 위해 그것을합니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></p>
<p>비용. 인수 시도 당 1개의 추가 집계, 트리거 당 아닙니다, 그리고 적어도 1개의 한계가 클러스터로 스코프 때만. 1개의 급여 없는 윤곽은 아무것도 지불하지 않습니다.</p>
<p><code>PostgreSQL</code> 15 및 SQL Server 2022에 대한 측정 <code>QRTZ_FIRED_TRIGGERS</code>는 10 ~ 10 천 행 (<code>ExecutionCeilingBenchmark</code> <code>src/Quartz.Benchmark</code>에서 실행하는 방법을 말한다). 개발자 기계에 컨테이너에서 <code>BenchmarkDotNet</code>의 오류가 발생했습니다. 모양을 읽으면 절대 마이크로 초가 아닌지:</p>
<table>
<thead>
<tr>
<th>비행, 그룹에 행</th>
<th>Aggregate, PostgreSQL</th>
<th>Aggregate, SQL Server</th>
<th>후보 선택, <code>PostgreSQL</code></th>
<th>Candidate 선택, SQL Server</th>
</tr>
</thead>
<tbody><tr>
<td>1,000, eight</td>
<td>672 µs (± 10)</td>
<td>1,311 µs (± 34)</td>
<td>627 µs (± 7)</td>
<td>2,992 µs (± 68)</td>
</tr>
<tr>
<td>10,000, sixty-four</td>
<td>2,723 µs (± 116)</td>
<td>7,821 µs (± 167)</td>
<td></td>
<td></td>
</tr>
</tbody></table>
<ul>
<li><strong>천 줄에 대한 아래 집계는 1 라운드 여행과 거의 작동하지 않습니다.</strong> 그것은 두 데이터베이스 (자본 후보는 다를 수 있음)과 같은 비용, 그리고 10에서 천 행과 동일. 천장은 1 개의 여분의 왕복을 원하며, 1 개의 추가 스캔이 아닙니다. 일괄 처리 라운드, 기본, 배치에 확산; <code>MaxBatchSize = 1</code> 그것은 하나의 라운드 여행 실행.</li>
<li><strong>스캔 쇼의 위.</strong> <code>QRTZ_FIRED_TRIGGERS</code>은 예약 또는 실행 스레드행 당 한 행을 가지고 있으므로 10 천은 현실적인 클러스터의 스레드 풀 보유보다 더 많은 것입니다. 클러스터는 <code>ClusterRecover</code>보다 더 빠르게 노드를 잃어버리는 데에 도달합니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 매우 큰 클러스터에 대한 인덱스, deliberately에 표준 schema A 커버 인덱스 <code>(SCHED_NAME, EXECUTION_GROUP, TRIGGER_GROUP)</code> 속도에 집계:</p>
<table>
<thead>
<tr>
<th>비행에서 행</th>
<th>PostgreSQL</th>
<th>SQL Server</th>
</tr>
</thead>
<tbody><tr>
<td>1,000</td>
<td></td>
<td>1,311 µs → 714 µs</td>
</tr>
<tr>
<td>10,000</td>
<td>2,723 µs → 1,350 µs</td>
<td>7,821 µs → 1,870 µs</td>
</tr>
</tbody></table>
<p>100개의 줄에서 다름의 밑에 측정 과실 안쪽에 입니다.</p>
<p>표준 스키마에 있지 않습니다 : <code>QRTZ_FIRED_TRIGGERS</code>은 삽입을 얻고 모든 실행에 삭제되므로 모든 배포는 문 전용 클러스터로 구성된 천장 문제의 쓰기 비용을 지불 할 것입니다. concurrency 대부분의 클러스터는 결코 도달하지 않습니다. 클러스터로 구성된 천장을 실행하고 일상적으로 비행에서 4 가지 그림을 잡아라.</p>
<pre data-lang="sql"><code>CREATE INDEX IDX_QRTZ_FT_EG_TG ON QRTZ_FIRED_TRIGGERS (SCHED_NAME, EXECUTION_GROUP, TRIGGER_GROUP);</code></pre>
<p>여분의 왕복 여행이 아닌 스캔보다는 우려 (천 행 아래), 수정은 후보 선택으로 계산을 접하는 것입니다, 테이블을 색인하지.</p>
</blockquote>
<p><strong>RAMJobStore</strong>는 클러스터가 없으므로 클러스터는 하나의 프로세스입니다. 자체 예약 및 실행 스레드행을 계산하고 클러스터의 한계는 노드로 동일한 번호를 제공합니다. 두 저장소은 <code>JobStoreContractTest</code>의 동일한 assertions에 개최됩니다.</p>
<h2 id="routing-which-node-serves-a-group">Routing 노드는 그룹을 제공합니다</h2>
<p>한 번에 그룹이 운영하는 방법에 대한 제한이 말한다. Routing 노드가 실행하는 것을 말한다. 4.6에서 노드 목록은 그룹이거나 그룹이 거부하고 다른 것을 취득합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>Flat key</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler:ServedExecutionGroups</code></td>
<td><code>quartz.scheduler.servedExecutionGroups</code></td>
<td>이 노드는이 그룹을 인수하고 다른 것도 없습니다. 빈: 모든 그룹은 거부하지 않습니다</td>
</tr>
<tr>
<td><code>Scheduler:RefusedExecutionGroups</code></td>
<td><code>quartz.scheduler.refusedExecutionGroups</code></td>
<td>이 노드는이 그룹을 결코 인수하지 않습니다. 빈: 불문</td>
</tr>
</tbody></table>
<ul>
<li>한 목록, 결코 둘 다 놓으십시오. 둘 다 시작에 실패합니다.</li>
<li>입력은 그룹 이름, 또는 <code>_</code> (또는 <code>null</code>)는 실행 그룹이 없이 트리거합니다. - 제한의 키 사용은 절대로 사용됩니다. omits <code>_</code>가 ungrouped 트리거를 제공하지 않는 역할을 담당하는 역할을 담당합니다.</li>
<li>평면 키는 기념식입니다. 와일드 카드 없음, 접두사 없음: <code>*</code> 및 <code>tenant:*</code>는 시작에 거부됩니다.</li>
<li>목록 당 1,000 그룹에서. 이름은 메모리에 비해 또는 일반적으로 SQL의 <code>EXECUTION_GROUP</code> 열의 콜레이션에 의해.</li>
</ul>
<pre data-lang="csharp"><code>// This node acquires "reports" triggers and triggers with no execution group, and nothing else.
q.ServeExecutionGroups("reports", "_");</code></pre>
<pre data-lang="csharp"><code>// This node acquires everything except "gpu" triggers.
q.RefuseExecutionGroups("gpu");</code></pre>
<pre data-lang="properties"><code># the same two nodes, in properties
quartz.scheduler.servedExecutionGroups = reports, _
quartz.scheduler.refusedExecutionGroups = gpu</code></pre>
<p>Routing and limits compose: routing는 노드가 트리거를 읽는지 결정합니다. 한계는 얼마나 많은 것을 실행하는지 결정합니다. <code>quartz.executionLimit.gpu = 0</code>은 여전히 "대략"을 의미합니다. 행을 읽고 각 라운드를 거부합니다. 경로가 결코 읽지 않은 곳에.</p>
<h3 id="what-a-routed-node-does">routed 노드가 무엇인지</h3>
<table>
<thead>
<tr>
<th></th>
<th>Served 그룹</th>
<th>비예약 그룹</th>
</tr>
</thead>
<tbody><tr>
<td>문의 사항</td>
<td>읽기 및 불</td>
<td>SQL <code>WHERE</code> 절이 행을 나타낸다.</td>
</tr>
<tr>
<td>Misfire 스윕</td>
<td>트리거의 불 명령을 적용합니다.</td>
<td>행을 untouched 나뭇잎</td>
</tr>
<tr>
<td><code>quartz.trigger.misfire</code></td>
<td>계산</td>
<td>tick가 아닌</td>
</tr>
<tr>
<td>클러스터 복구</td>
<td>복구 트리거는 firing의 그룹을 유지하므로 서빙 노드가 실행됩니다.</td>
<td>동일합니다.</td>
</tr>
<tr>
<td>매뉴얼 및 시작 서류</td>
<td>트리거는 작업의 그룹을 운반하므로 서빙 노드가 실행됩니다. <a href="#/quartz-4.x/tutorial/execution-groups#manual-and-startup-firings">↗ 매뉴얼 및 시작 서류</a></td>
<td>동일합니다.</td>
</tr>
</tbody></table>
<p>그룹에 트리거가 살아있는 노드가 대기, unmodified, 서빙 노드가 도착 때까지. 즉, 노드는 트리거의 불행한 명령을 한 번에 적용합니다: <code>FireNow</code>는 한 번 실행되며, <code>DoNothing</code>는 다음 발생에 건너 뛰습니다. 아무것도는 모든 분 meanwhile, 어떤 저장을 조용히 유지하고 트랩 볼 수 있습니다.</p>
<h3 id="seeing-an-unserved-group">예약된 그룹을 보고</h3>
<table>
<thead>
<tr>
<th>신호</th>
<th>어디</th>
<th>말한다</th>
</tr>
</thead>
<tbody><tr>
<td>상태 검사, <code>Degraded</code></td>
<td><code>UnservedExecutionGroupTolerance</code> (기본 <code>3</code>), 노드 경로가 언제든</td>
<td>이 노드의 <code>Normal</code> 트리거는 3 × 이상에서 제공되지 않습니다. 저장소의 불 임계값 : <code>'gpu' (12)</code>, 420 s 전에 가장 오래된. 상태 검사 <a href="#/quartz-4.x/configuration/reference#health-check">↗ 상태 검사</a></td>
</tr>
<tr>
<td>대시보드</td>
<td>개요 → 실행 그룹: 여기와 과다한 열을 봉사; 클러스터 → 봉사</td>
<td>이 노드가 제공하지 않는 것을 과다한 트리거 그룹은 표시되지 않습니다. <a href="#/quartz-4.x/packages/dashboard#execution-groups">실행 그룹</a></td>
</tr>
<tr>
<td>로그 1093</td>
<td>스케줄러 시작에</td>
<td>이 노드가 제공하는 것 또는 거부; "이 저장소는 클러스터되지 않습니다, 그래서 아무것도 다른 것은" in-memory 또는 unclustered store</td>
</tr>
<tr>
<td>로그 3609 / 3610</td>
<td>misfire 핸들러</td>
<td>불악한 불이 등장 (따뜻한, 그때 대부분의 시간) / 갔다</td>
</tr>
</tbody></table>
<p>혼자 저장소에서 상태 검사 : 서빙 노드의 청소는 약 1 임계값에서 불이 떨어졌다, 그래서 <code>WAITING</code> 트리거 세 임계값 늦게는 서빙 노드가 도달하지 않았다.</p>
<h3 id="limitations">제약 사항</h3>
<ul>
<li>in-memory store는 하나의 노드입니다. 거절된 그룹은 결코 실행되지 않습니다. 이벤트 1093은 이렇게 말합니다. 모든 인수 라운드는 여전히 인해 트리거를 걸고 있습니다.</li>
<li><code>UseTriggerGroupWhenUnset</code>은 제한 규칙, 라우팅 규칙이 아닙니다. 라우팅은 저장 된 실행 그룹을 읽습니다. 트리거를 태그하거나 <code>_</code>로 경로를 읽으십시오.</li>
<li>노드가 살고 있는 동안 그룹이 대기를 거부하는 노드에 덧붙여서 트리거가 발생했습니다. 노드의 상태 검사 보고서는 모두 적용됩니다. 노드의 친화성을 참조하십시오. <a href="#/quartz-4.x/tutorial/node-affinity#requirements-and-limitations">↗ 요구 사항 및 제한</a></li>
<li>4.5 및 4.6 노드를 혼합합니다. 4.5 노드는 모든 그룹을 제공하고 모든 실행을 청소합니다. 4.6 노드에 그룹을 혼란시켜 4.5 노드를 차단하지 않습니다. 4.5에서 4.6로 회전하십시오. <a href="#/quartz-4.x/operations#rolling-4-5-to-4-6">↗ 4.5에서 4.6로 롤링</a></li>
<li><strong>아니다 색인.</strong> 이 항목은 Node-affinity 항목이 이미 <code>IDX_QRTZ_T_NFT_ST</code>을 반환하는 행에 잔여입니다. <code>EXECUTION_GROUP</code>가 제공하는 인덱스를 추가하기 전에 측정하는 것은 아무런 경로가 없는 모든 노드를 위해 주문한 찾기를 잃습니다.</li>
<li>사용자 정의 작업 저장소은 <code>TriggerAcquisitionRequest.ServedExecutionGroups</code> 및 <code>RefusedExecutionGroups</code>로 목록을보고, 그들에게 또는 명예; 사용자 정의 <code>IDriverDelegate</code> 답변 <code>FiltersAcquisitionExecutionGroups</code> 또는 저장소 필터는 후보자를 위해. 실행시 목록 변경은 지원되지 않습니다.: 노드를 다시 시작하십시오.</li>
</ul>
<h2 id="interaction-with-disallowconcurrentexecution"><code>DisallowConcurrentExecution</code>과 상호 작용</h2>
<p><code>[DisallowConcurrentExecution]</code>은 항상 존중됩니다. 트리거는 그것을 만족시키고 실행 그룹의 제한을 취득해야 합니다. ADO 작업 저장소에서 SQL predicate는 없습니다. 후보자는 각 트리거의 실행 그룹을 반환, delegate는 줄을 읽기로 슬롯을 계산, <code>[DisallowConcurrentExecution]</code>는 인수 루프에서 후 검사됩니다. 한 개의 문은 각 제한 구성을 제공하므로 트리거 그룹은 자체의 방언 SQL이 필요 없습니다. <a href="#/quartz-4.x/tutorial/execution-groups#letting-the-trigger-group-stand-in">↗ 트리거 그룹 스탠드를 하자</a></p>
<h2 id="database-schema">데이터베이스 스키마</h2>
<p>4.x에서 <code>EXECUTION_GROUP</code> 열 <code>QRTZ_TRIGGERS</code>는 ADO.NET 작업 저장소에 필요한 표준 스키마의 일부이며, 모든 테이블 생성 스크립트에서. 3.x 데이터베이스를 업그레이드하면 다음을 추가하십시오.</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;

-- PostgreSQL / MySQL / SQLite
ALTER TABLE QRTZ_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;

-- Oracle
ALTER TABLE QRTZ_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);</code></pre>
<p><code>QRTZ_FIRED_TRIGGERS</code>은 <code>EXECUTION_GROUP</code> 열을 가지고 있으며 그룹을 녹화는 속임수가 있습니다. <code>IScheduler.QueryFireInstances</code>는 노드에서 보고, 클러스터의 한계는 그것에서 계산됩니다. 후보 트리거는 여전히 <code>QRTZ_TRIGGERS</code>에서 선택됩니다. 3.x에서 업그레이드 할 때, 그것을 너무 추가하십시오:</p>
<pre data-lang="sql"><code>ALTER TABLE QRTZ_FIRED_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;  -- SQL Server
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;  -- PostgreSQL/MySQL/SQLite
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);  -- Oracle</code></pre>
<p>RAMJobStore는 스키마가 변경되지 않습니다.</p>
<h2 id="dashboard">대시보드</h2>
<p>Quartz 대시보드는 실행 그룹을 보여줍니다:</p>
<ul>
<li>개요 페이지: 한도에 그룹 당 한 줄, 그것의 범위, 비행에 있는 무엇 및 맨 위실 왼쪽 (각각각 저장소과 함께 클러스터). 천장이 다시 작업했는지를 볼 수 있습니다. 루트의 노드에서 두 개의 더 많은 컬럼: 그룹이 여기에 제공 여부, 그리고 그 트리거의 많은 것은 5 분 이상 과다. <a href="#/quartz-4.x/packages/dashboard#execution-groups">Dashboard</a>를 참조하십시오.</li>
<li>클러스터 페이지, 노드당 <strong>Serves</strong> 열으로;</li>
<li>트리거 목록 페이지는 "Execution Group"열로;</li>
<li>트리거 세부 페이지</li>
<li>현재 실행중인 작업에 대한 페이지 실행.</li>
</ul>
<h2 id="common-scenarios">Common 시나리오</h2>
<h3 id="preventing-batch-jobs-from-starving-interactive-work">starving interactive 작업에서 일괄 작업 방지</h3>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt;
{
    limits.ForGroup("batch", maxConcurrent: 3);    // max 3 batch jobs
    limits.ForOtherGroups(maxConcurrent: 10);      // everything else gets up to 10
});</code></pre>
<h3 id="dedicating-a-node-to-specific-workloads">노드를 특정 작업 부하로 분리하는 것</h3>
<pre data-lang="properties"><code># This node runs "reports" triggers and nothing else, at most ten at a time
quartz.scheduler.servedExecutionGroups = reports
quartz.executionLimit.reports = 10</code></pre>
<p>4.5 요리법은 여전히 경로보다 제한적 인 것으로 간주됩니다. <code>quartz.executionLimit.* = 0</code>은 각 라운드를 트리거하고 거절 한 각 그룹에 대한 모든 다른 그룹의 공격을 읽고, 제공 그룹 당 제한없이 "만약"을 말할 수 없습니다. 관련 기사 <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></p>
<h3 id="multi-tenant-isolation">Multi-tenant 고립</h3>
<p>10개의 quota는 tenant에, 기계가 아닙니다, 그래서 그것을 막는 만듭니다:</p>
<pre data-lang="csharp"><code>limits.ForGroup("tenant-a", 5, ExecutionLimitScope.Cluster);
limits.ForGroup("tenant-b", 5, ExecutionLimitScope.Cluster);
limits.ForGroup("tenant-c", 5, ExecutionLimitScope.Cluster);</code></pre>
<p>Node-scoped (<code>limits.ForGroup("tenant-a", 5)</code>)는 노드당 각 10개의 스레드를 부여할 것입니다: 3개의 노드 클러스터에서 15개의 스레드를 생성합니다. 10명은 목록이 불가능할 수 있으며, 접두사: <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">Per-tenant limits</a>를 참조하세요. 각 단계 설정의 나머지에 대해 다층을 참조하십시오. <a href="#/quartz-4.x/multi-tenancy">↗ 멀티테넌시</a></p>
`,
  en: `<p>Execution groups limit how many threads a category of job can use at once, so resource-heavy jobs do not
starve lightweight ones of threads.</p>
<h2 id="concepts">Concepts</h2>
<p>An <strong>execution group</strong> is an optional tag on a trigger that names its job's resource needs, such as
<code>"batch-jobs"</code>, <code>"high-cpu"</code>, <code>"large-ram"</code> or <code>"reports"</code>.</p>
<p>An <strong>execution limit</strong> says how many threads a group may use:</p>
<table>
<thead>
<tr>
<th>Limit</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>a positive integer (e.g. <code>5</code>)</td>
<td>at most that many concurrent executions</td>
</tr>
<tr>
<td><code>0</code></td>
<td>the group never runs</td>
</tr>
<tr>
<td>none configured</td>
<td>unlimited</td>
</tr>
</tbody></table>
<p>Each limit is counted against an <code>ExecutionLimitScope</code>:</p>
<table>
<thead>
<tr>
<th>Scope</th>
<th>The number is</th>
<th>Use it for</th>
</tr>
</thead>
<tbody><tr>
<td><code>Node</code> (the default)</td>
<td>what <em>this</em> node may run at once; each node enforces its own copy, so N nodes can run N times the number</td>
<td>different hardware: a batch node and an API node want different numbers</td>
</tr>
<tr>
<td><code>Cluster</code></td>
<td>what <em>all nodes sharing the job store</em> may run between them</td>
<td>quotas: "this tenant gets eight threads", however many nodes are up</td>
</tr>
</tbody></table>
<p>One set of limits can mix both scopes. A limit with no scope is node-scoped, as execution limits always
were.</p>
<p>A group also <strong>routes</strong>, from 4.6: a node can serve or refuse groups, so a <code>gpu</code> trigger runs only on a
node that has a GPU. See <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">Routing: which node serves a group</a>.</p>
<h2 id="setting-execution-groups-on-triggers">Setting execution groups on triggers</h2>
<p>Use <code>TriggerBuilder.WithExecutionGroup()</code>:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithExecutionGroup("batch-jobs")
    .WithCronSchedule("0 0 2 * * ?")
    .Build();</code></pre>
<p>Triggers without an execution group (<code>null</code>) use the default behavior. All triggers of a job should share
the same execution group.</p>
<p>Move a stored trigger between groups without rescheduling it:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    trigger.Key,
    new TriggerDetailsUpdate().WithExecutionGroup("batch-jobs"));

// pass null to take the trigger out of every group
await scheduler.UpdateTriggerDetails(
    trigger.Key,
    new TriggerDetailsUpdate().WithExecutionGroup(null));</code></pre>
<p>The new group applies from the next acquisition cycle; a running job keeps counting against the group it
was acquired under.</p>
<p>Reserved names, which cannot be execution groups:</p>
<table>
<thead>
<tr>
<th>Name</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>the "other groups" catch-all limit</td>
</tr>
<tr>
<td><code>_</code></td>
<td>the property-config alias for the default (ungrouped) triggers</td>
</tr>
<tr>
<td><code>null</code> (case-insensitive)</td>
<td>same alias as <code>_</code></td>
</tr>
</tbody></table>
<p>Empty or whitespace-only strings become <code>null</code> (no group). A name may carry <code>{key}</code> placeholders; see
<a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">Per-tenant limits</a>.</p>
<h3 id="manual-and-startup-firings">Manual and startup firings</h3>
<p><code>TriggerJob</code> builds a trigger of its own, and so do the dashboard's <strong>Trigger now</strong>, the HTTP API, an agent,
a job chain's next link and <code>RunAtStartup</code>. From 4.6 that trigger takes the first group that applies:</p>
<table>
<thead>
<tr>
<th>Order</th>
<th>Group</th>
<th>Skipped when</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>the job type's <code>[ExecutionGroup]</code>; placeholders read the job's <code>JobDataMap</code> overlaid by the firing's</td>
<td>no attribute, a placeholder with no value, or a job type this node cannot load</td>
</tr>
<tr>
<td>2</td>
<td>the one group every trigger of the job carries</td>
<td>no triggers, two groups, or an ungrouped trigger</td>
</tr>
<tr>
<td>3</td>
<td>none</td>
<td>—</td>
</tr>
</tbody></table>
<p>Limits and routing then apply as for any other trigger. A template with no value never fails the firing.</p>
<h2 id="configuring-execution-limits">Configuring execution limits</h2>
<h3 id="via-properties">Via properties</h3>
<pre data-lang="properties"><code>quartz.executionLimit.batch-jobs = 2
quartz.executionLimit.high-cpu = 3
quartz.executionLimit._ = 10
quartz.executionLimit.* = 5

quartz.clusterExecutionLimit.tenant-acme = 8
quartz.clusterExecutionLimit.tenant:* = 2</code></pre>
<table>
<thead>
<tr>
<th>Key</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.executionLimit.batch-jobs</code></td>
<td>At most 2 concurrent "batch-jobs" triggers <strong>on this node</strong></td>
</tr>
<tr>
<td><code>quartz.executionLimit.high-cpu</code></td>
<td>At most 3 concurrent "high-cpu" triggers on this node</td>
</tr>
<tr>
<td><code>quartz.executionLimit._</code> (underscore)</td>
<td>At most 10 concurrent triggers with no execution group, on this node</td>
</tr>
<tr>
<td><code>quartz.executionLimit.*</code> (asterisk)</td>
<td>Default limit of 5 for any group not explicitly listed</td>
</tr>
<tr>
<td><code>quartz.clusterExecutionLimit.tenant-acme</code></td>
<td>At most 8 concurrent "tenant-acme" triggers <strong>across the whole cluster</strong></td>
</tr>
<tr>
<td><code>quartz.clusterExecutionLimit.tenant:*</code></td>
<td>At most 2 for <strong>each</strong> group starting with <code>tenant:</code>, across the cluster. See <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">Per-tenant limits</a></td>
</tr>
</tbody></table>
<p><code>quartz.clusterExecutionLimit.*</code> takes the same group keys, including <code>_</code> and <code>*</code>, and the same values as
<code>quartz.executionLimit.*</code>; only the scope differs. It is a separate prefix because every key under
<code>quartz.executionLimit</code> is a group name and every value a count, leaving no spelling for a scope.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>unlimited</code>, <code>none</code> or <code>null</code></td>
<td>no restriction, the same as not listing the group; takes no scope</td>
</tr>
<tr>
<td><code>0</code></td>
<td>completely forbidden</td>
</tr>
</tbody></table>
<h3 id="via-appsettings-json">Via <code>appsettings.json</code></h3>
<p>The same keys, as sections:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "ExecutionLimit": {
      "batch-jobs": 2,
      "_": 10,
      "*": 5
    },
    "ClusterExecutionLimit": {
      "tenant-acme": 8,
      "tenant:*": 2
    }
  }
}</code></pre>
<ul>
<li>A group name keeps its case: <code>"Reports"</code> limits the group <code>Reports</code>.</li>
<li>A prefix key is written as it reads. <code>"tenant:*": 2</code> and <code>"tenant": { "*": 2 }</code> are the same key.</li>
<li>As an environment variable, where the platform allows <code>*</code> in a name: <code>Quartz__ClusterExecutionLimit__tenant__*=2</code>.</li>
</ul>
<h3 id="via-dependency-injection">Via dependency injection</h3>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseExecutionLimits(limits =&gt;
    {
        limits.ForGroup("batch-jobs", maxConcurrent: 2);                        // per node
        limits.ForGroup("high-cpu", maxConcurrent: 3);                          // per node
        limits.ForGroup("tenant-acme", 8, ExecutionLimitScope.Cluster);         // per cluster
        limits.ForDefaultGroup(maxConcurrent: 10);
        limits.ForOtherGroups(maxConcurrent: 5);
    });
});</code></pre>
<p><code>ForGroup</code>, <code>ForGroupsWithPrefix</code>, <code>ForDefaultGroup</code> and <code>ForOtherGroups</code> take an optional trailing
<code>ExecutionLimitScope</code>, defaulting to <code>Node</code>.</p>
<p>For limits that come from a service, such as per-tenant quotas the application configures, use the
overload that receives the container. The callback runs when the scheduler is built, after options are
bound, post-configured and validated:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseExecutionLimits((serviceProvider, limits) =&gt;
{
    TenantQuotaOptions quotas = serviceProvider.GetRequiredService&lt;IOptions&lt;TenantQuotaOptions&gt;&gt;().Value;

    foreach ((string tenant, int maxConcurrent) in quotas.PerTenant)
    {
        limits.ForGroup(tenant, maxConcurrent, ExecutionLimitScope.Cluster);
    }
}));</code></pre>
<h3 id="via-scheduler-api-at-runtime">Via scheduler API at runtime</h3>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(
    ExecutionLimitsBuilder.Create()
        .ForGroup("batch-jobs", 2)
        .ForDefaultGroup(10)
        .ForOtherGroups(5)
        .Build());</code></pre>
<p><code>ExecutionLimitsBuilder</code> is mutable; <code>ExecutionLimits</code>, which <code>Build()</code> returns and the scheduler reads,
is not, so limits cannot change under the scheduler thread while it acquires triggers.</p>
<h3 id="letting-the-trigger-group-stand-in">Letting the trigger group stand in</h3>
<p>When a schedule already partitions work by trigger group (a group per tenant, per subsystem), use
<code>UseTriggerGroupWhenUnset()</code> instead of tagging each trigger with an execution group of the same name:</p>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(
    ExecutionLimitsBuilder.Create()
        .UseTriggerGroupWhenUnset()
        .ForGroup("tenant-a", 4)   // names a trigger group here, because none of its triggers name one
        .ForOtherGroups(2)         // every other tenant gets two
        .Build());</code></pre>
<p>A trigger with no execution group is then limited as though its group were its <code>TriggerKey.Group</code>.</p>
<ul>
<li><strong>An explicit execution group always wins.</strong> The derivation only fills a gap.</li>
<li><strong>Nothing is persisted differently.</strong> <code>ITrigger.ExecutionGroup</code> still reads <code>null</code>, and the store still
writes <code>null</code> to <code>EXECUTION_GROUP</code>. The rule applies only where a limit is evaluated: the scheduler
thread's in-flight counting and both job stores' acquisition filters. Turning it off changes only how
limits are read.</li>
<li><strong>A recovered firing counts against its own trigger's group.</strong> A recovery trigger is stored in
<code>RECOVERING_JOBS</code>, but from 4.7 its firing is limited under the group of the trigger it replays.</li>
<li><strong><code>ForDefaultGroup</code> stops applying.</strong> No trigger is ungrouped, so they fall under
<code>ForGroup</code>/<code>ForOtherGroups</code>. Exception: a trigger whose group is spelled like a reserved name (<code>*</code>, <code>_</code>,
<code>null</code>) stays ungrouped.</li>
<li>It is code-only. There is no <code>quartz.executionLimit.*</code> property for it, because every key under that
prefix is a group name.</li>
</ul>
<p>Read limits back with <code>TryGetLimit(group, out int? maxConcurrent)</code>, or enumerate <code>Groups</code>. Each entry's
<code>Group</code> is an <code>ExecutionGroupScope</code>, one of four cases: <code>Default</code> (triggers with no execution group),
<code>OtherGroups</code> (the catch-all), <code>Named(name)</code> and <code>GroupsWithPrefix(prefix)</code>, so no sentinel strings are
involved. Its <code>Scope</code> says which scope the number is counted in:</p>
<pre data-lang="csharp"><code>ExecutionLimits? limits = await scheduler.GetExecutionLimits();
foreach (ExecutionGroupLimit limit in limits?.Groups ?? [])
{
    string group = limit.Group.IsDefault ? "(no group)"
        : limit.Group.IsOtherGroups ? "(other groups)"
        : limit.Group.IsPrefix ? $"(each group starting with {limit.Group.Prefix})"
        : limit.Group.Name!;
    Console.WriteLine($"{group}: {limit.MaxConcurrent?.ToString() ?? "unlimited"} per {limit.Scope}");
}

limits?.TryGetLimit(ExecutionGroupScope.Named("batch-jobs"), out int? batchLimit);</code></pre>
<p>Limits take effect on the next trigger acquisition cycle. Pass <code>null</code> to clear all limits:</p>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(null);</code></pre>
<h3 id="the-in-configuration-keys-and-the-other">The <code>*</code> in configuration keys, and the other <code>*</code></h3>
<p>Configuration uses <code>_</code> (or <code>null</code>) for the default group and <code>*</code> for the catch-all. Quartz's other <code>*</code>,
in preferred-node pinning, means something else:</p>
<table>
<thead>
<tr>
<th>Where it appears</th>
<th>What <code>*</code> means there</th>
<th>Typed reading</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.executionLimit.*</code> or <code>quartz.clusterExecutionLimit.*</code> key / execution-limits HTTP body</td>
<td>The catch-all limit applied to any <em>named</em> group without a limit of its own (never to ungrouped triggers)</td>
<td><code>ExecutionGroupScope.OtherGroups</code></td>
</tr>
<tr>
<td>After a prefix in the same key, <code>quartz.executionLimit.tenant:*</code> / <code>"tenant:*"</code></td>
<td>The limit each group starting with <code>tenant:</code> gets</td>
<td><code>ExecutionGroupScope.GroupsWithPrefix("tenant:")</code></td>
</tr>
<tr>
<td>A trigger row's preferred-node column</td>
<td>An automatic pin no node has claimed yet — the trigger runs anywhere until one node fires it first and keeps it</td>
<td><code>PreferredNode.Auto</code></td>
</tr>
</tbody></table>
<p>In both places <code>*</code> is reserved: a trigger cannot have <code>*</code> as its execution group, and a node cannot have
<code>*</code> as its scheduler instance id.</p>
<h2 id="per-tenant-limits">Per-tenant limits</h2>
<p>To give every tenant its own allowance without listing the tenants, put each tenant's work in a group
named after it and limit the family by prefix:</p>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt; limits
    .ForGroupsWithPrefix("tenant:", 2, ExecutionLimitScope.Cluster) // two for each tenant
    .ForGroup("tenant:vip", 8, ExecutionLimitScope.Cluster));       // a group's own limit wins</code></pre>
<p>Which limit governs a group, <code>tenant:acme</code> for example:</p>
<table>
<thead>
<tr>
<th>Order</th>
<th>Limit</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>the group's own</td>
<td><code>ForGroup("tenant:acme", 8)</code> or <code>Unlimited("tenant:acme")</code></td>
</tr>
<tr>
<td>2</td>
<td>the longest prefix the group starts with</td>
<td><code>ForGroupsWithPrefix("tenant:", 2)</code></td>
</tr>
<tr>
<td>3</td>
<td>the catch-all</td>
<td><code>ForOtherGroups(5)</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>Each group gets the limit on its own.</strong> <code>tenant:acme</code> and <code>tenant:initech</code> run two each, not two
between them.</li>
<li><strong>A named group beats a prefix of the same text.</strong> With <code>ForGroup("tenant:", 1)</code> and
<code>ForGroupsWithPrefix("tenant:", 2)</code>, the group <code>tenant:</code> runs one; <code>tenant:acme</code> runs two.</li>
<li>Triggers with no execution group never match a prefix.</li>
<li>Node and cluster scope count as for any limit.</li>
<li>A prefix takes a count: it cannot be unlimited, and it does not end with <code>*</code>.</li>
<li><code>ForGroup</code> and <code>Unlimited</code> refuse a name ending in <code>*</code>, because that is how configuration spells a
prefix.</li>
</ul>
<table>
<thead>
<tr>
<th>Where</th>
<th>Spelling</th>
</tr>
</thead>
<tbody><tr>
<td>Properties</td>
<td><code>quartz.executionLimit.tenant:* = 2</code>, <code>quartz.clusterExecutionLimit.tenant:* = 2</code></td>
</tr>
<tr>
<td><code>appsettings.json</code></td>
<td><code>"ClusterExecutionLimit": { "tenant:*": 2 }</code>. See <a href="#/quartz-4.x/tutorial/execution-groups#via-appsettings-json">Via <code>appsettings.json</code></a></td>
</tr>
<tr>
<td>HTTP API body, <code>HttpScheduler</code></td>
<td>the key <code>"tenant:*"</code></td>
</tr>
<tr>
<td>Reading limits back</td>
<td><code>ExecutionGroupScope.GroupsWithPrefix("tenant:")</code>: <code>IsPrefix</code>, <code>Prefix</code></td>
</tr>
<tr>
<td>Dashboard</td>
<td>a "groups starting with 'tenant:'" row; each tenant's row says <code>(tenant:*)</code> beside the limit it inherited</td>
</tr>
</tbody></table>
<h3 id="naming-the-group-after-the-tenant">Naming the group after the tenant</h3>
<p><code>WithExecutionGroup</code> accepts <code>{key}</code> placeholders. <code>Build()</code> resolves them from the trigger's own
<code>JobDataMap</code>, the moment it resolves <code>H</code> in a cron expression, and the trigger stores the resolved name:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .ForJob(job)
    .UsingJobData("TenantId", tenantId)
    .WithExecutionGroup("tenant:{TenantId}")   // stored as "tenant:acme"
    .StartNow()
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>Rule</th>
<th>Behaviour</th>
</tr>
</thead>
<tbody><tr>
<td>Values come from</td>
<td>the trigger's <code>JobDataMap</code>; not the job's, which the builder does not have</td>
</tr>
<tr>
<td>Missing or <code>null</code> key</td>
<td><code>Build()</code> throws <code>FormatException</code> naming the key</td>
</tr>
<tr>
<td><code>{{</code>, <code>}}</code></td>
<td>a literal <code>{</code>, <code>}</code></td>
</tr>
<tr>
<td>Unclosed <code>{</code>, lone <code>}</code>, empty <code>{}</code></td>
<td><code>WithExecutionGroup</code> throws <code>ArgumentException</code></td>
</tr>
<tr>
<td>Resolves to blank or a reserved name</td>
<td><code>Build()</code> throws <code>FormatException</code></td>
</tr>
<tr>
<td>Formatting</td>
<td>invariant culture</td>
</tr>
<tr>
<td><code>GetTriggerBuilder()</code></td>
<td>rebuilds the stored name as written</td>
</tr>
<tr>
<td>Scheduling files, <code>TriggerDetailsUpdate</code>, the HTTP API</td>
<td>take the name as written; no placeholders</td>
</tr>
</tbody></table>
<p>To declare the group once for a job type, use <code>[ExecutionGroup]</code>. Its placeholders read the trigger's
<code>JobDataMap</code> too:</p>
<pre data-lang="csharp"><code>[ExecutionGroup("tenant:{TenantId}")]
public sealed class TenantReportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create&lt;TenantReportJob&gt;()
    .ForJob("tenant-report")
    .UsingJobData("TenantId", tenantId)   // the attribute's {TenantId}
    .StartNow()
    .Build();                             // stored as "tenant:acme"</code></pre>
<table>
<thead>
<tr>
<th>Trigger built by</th>
<th><code>[ExecutionGroup]</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerBuilder.Create&lt;TJob&gt;()</code>, <code>q.AddTrigger&lt;TJob&gt;</code>, <code>q.ScheduleJob&lt;TJob&gt;</code>, <code>[CronTrigger]</code>, <code>[SimpleTrigger]</code></td>
<td>applied; placeholders read the trigger's <code>JobDataMap</code></td>
</tr>
<tr>
<td><code>ScheduleJob&lt;TJob, TInput&gt;(input, …)</code></td>
<td>applied when it has no placeholders; with placeholders, the call throws <code>FormatException</code> unless <code>OneOffJobOptions.ExecutionGroup</code> is set</td>
</tr>
<tr>
<td><code>TriggerJob</code>, <strong>Trigger now</strong>, <code>RunAtStartup</code></td>
<td>applied; placeholders read the job's and the firing's data. See <a href="#/quartz-4.x/tutorial/execution-groups#manual-and-startup-firings">Manual and startup firings</a></td>
</tr>
<tr>
<td><code>TriggerBuilder.Create()</code>, for <code>IJob</code></td>
<td>not read</td>
</tr>
</tbody></table>
<ul>
<li><code>WithExecutionGroup</code> or <code>OneOffJobOptions.ExecutionGroup</code> wins over the attribute.
<code>WithExecutionGroup(null)</code> opts one trigger out.</li>
<li>The attribute is inherited from a base class, and not read from interfaces.</li>
<li>A trigger built before the attribute was added keeps the group it stored.</li>
</ul>
<p>For a one-off, name the tenant at the call site. <code>OneOffJobOptions.ExecutionGroup</code> is a name, stored as
written; a one-off trigger's job data is the input, stored whole, so there is nothing for a placeholder
to read:</p>
<pre data-lang="csharp"><code>await scheduler.ScheduleJob&lt;TenantExportJob, TenantExport&gt;(
    export,
    TimeSpan.FromMinutes(5),
    new OneOffJobOptions { ExecutionGroup = $"tenant:{export.TenantId}" },
    cancellationToken);</code></pre>
<h3 id="many-tenants">Many tenants</h3>
<p>Each tenant is counted on its own. The scheduler thread drops a group's count when it reaches zero, so
memory follows the tenants running now, not every tenant ever seen. A cluster-scoped prefix is counted by
the same <code>QRTZ_FIRED_TRIGGERS</code> aggregate as any cluster-scoped limit.</p>
<blockquote>
<p><strong>TIP</strong>  The optional index applies here too
If you run cluster-scoped tenant limits <em>and</em> routinely hold four figures of work in flight, the covering
index from <a href="#/quartz-4.x/tutorial/execution-groups#cluster-scoped-limits">Cluster-scoped limits</a> speeds up the aggregate. It is not in the
standard schema, for the write cost it adds to every firing:</p>
<pre data-lang="sql"><code>CREATE INDEX IDX_QRTZ_FT_EG_TG ON QRTZ_FIRED_TRIGGERS (SCHED_NAME, EXECUTION_GROUP, TRIGGER_GROUP);</code></pre>
</blockquote>
<h2 id="rate-limiting">Rate limiting</h2>
<p>Execution limits cap how many firings run <em>at once</em>, not how many <em>start</em> per hour. To cap starts per
window, register a <a href="#/quartz-4.x/tutorial/job-execution-middleware">job middleware</a> that waits for a
<code>System.Threading.RateLimiting</code> permit before it calls the job:</p>
<pre data-lang="csharp"><code>public sealed class RateLimitMiddleware(PartitionedRateLimiter&lt;IJobExecutionContext&gt; limiter) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // The firing's token, so interrupting the firing ends the wait and the job does not run.
        using RateLimitLease lease = await limiter.AcquireAsync(context, permitCount: 1, cancellationToken);

        if (!lease.IsAcquired)
        {
            // The limiter's queue is full. A failure, so the trigger's retry policy decides what follows.
            throw new JobExecutionException($"No start permit for execution group '{context.Trigger.ExecutionGroup}'.");
        }

        await next(context, cancellationToken);
    }
}</code></pre>
<p>Give it a limiter partitioned by execution group, and an execution limit for the same groups:</p>
<pre data-lang="csharp"><code>// 100 starts an hour for each tenant's group, counted in ten-minute segments
PartitionedRateLimiter&lt;IJobExecutionContext&gt; limiter = PartitionedRateLimiter.Create&lt;IJobExecutionContext, string&gt;(context =&gt;
    context.Trigger.ExecutionGroup is { } group &amp;&amp; group.StartsWith("tenant:", StringComparison.Ordinal)
        ? RateLimitPartition.GetSlidingWindowLimiter(group, _ =&gt; new SlidingWindowRateLimiterOptions
        {
            PermitLimit = 100,
            Window = TimeSpan.FromHours(1),
            SegmentsPerWindow = 6,
            QueueLimit = int.MaxValue, // the execution limit below bounds what can wait
        })
        : RateLimitPartition.GetNoLimiter(string.Empty));

services.AddQuartz(q =&gt;
{
    // before AddJobTimeout, so waiting for a permit does not spend the job's budget
    q.AddJobMiddleware(new RateLimitMiddleware(limiter));

    // a waiting firing holds a thread and counts here: two per tenant, waiting or running
    q.UseExecutionLimits(limits =&gt; limits.ForGroupsWithPrefix("tenant:", 2));
});</code></pre>
<table>
<thead>
<tr>
<th>Case</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td>A firing over the limit</td>
<td>waits for a permit, then runs</td>
</tr>
<tr>
<td>Misfire</td>
<td>none: the trigger was acquired before the wait</td>
</tr>
<tr>
<td><code>ScheduledFireTimeUtc</code>, retries, continuations</td>
<td>unchanged</td>
</tr>
<tr>
<td>Interrupted while waiting</td>
<td>the job does not run; the firing ends as cancelled</td>
</tr>
<tr>
<td>The limiter's queue is full</td>
<td><code>JobExecutionException</code>, so the trigger's retry policy decides</td>
</tr>
</tbody></table>
<p><strong>The cost is a thread per waiting firing.</strong> A waiting firing is a running one: it holds a thread-pool
thread and a slot of its group's execution limit, and <code>[DisallowConcurrentExecution]</code> counts it.</p>
<ul>
<li>What can wait at once is bounded by the thread pool and by the group's execution limit. Set one, as the
sample does, or a throttled group can fill the pool.</li>
<li>Past its execution limit, a group's triggers stay in the store and can misfire, like any held-back work
(item 4 of <a href="#/quartz-4.x/tutorial/execution-groups#cluster-scoped-limits">Cluster-scoped limits</a>).</li>
<li>Register it before <code>AddJobTimeout</code>, or the wait spends the job's timeout.</li>
<li>A shutdown that waits for its jobs waits for their permits too. Set
<a href="#/quartz-4.x/configuration/reference#scheduler"><code>ShutdownJobInterruption</code></a> to cancel them instead.</li>
<li>The wait counts in the firing's execution span and duration.</li>
</ul>
<p><strong>When this is not enough.</strong> The limiter lives in one process: <code>N</code> nodes allow <code>N</code> times the rate, and a
restart starts a new window. A cluster-wide "N starts per window" needs the job store to count starts.
That is <a href="https://github.com/quartznet/quartznet/issues/3347">#3347</a>, declined for now.</p>
<h2 id="how-it-works">How it works</h2>
<p>On each trigger acquisition cycle, the scheduler thread:</p>
<ol>
<li>Computes the free slots per group by subtracting running counts from the <strong>node-scoped</strong> limits.
Cluster-scoped limits are passed as configured: this node's firings are already reservations the store
holds, and subtracting them twice would halve the quota on the busiest node.</li>
<li>Passes these limits to the job store during trigger acquisition.</li>
<li>The job store lowers each <strong>cluster-scoped</strong> limit by what the cluster has in flight, then skips
triggers whose group has no free slot.</li>
<li>Increments a group's running count when a job starts, and decrements it when the job completes. A
completion that frees a slot of a group whose limit held a due trigger back in the last acquisition
wakes the scheduler thread at once; any other completion does not. Before 4.5 the trigger waited for
the next idle wait or scheduling change (<a href="https://github.com/quartznet/quartznet/issues/4033">#4033</a>).</li>
</ol>
<p>So:</p>
<ul>
<li>The thread pool limit (<code>quartz.threadPool.threadCount</code>) is still the global cap.</li>
<li>Execution group limits add per-group caps inside it.</li>
<li>At worst, a group is slightly under-used for one cycle if a slot opens between computation and
acquisition.</li>
</ul>
<h2 id="clustering-considerations">Clustering considerations</h2>
<h3 id="node-scoped-limits">Node-scoped limits</h3>
<p>Each node declares and enforces its own node-scoped limits, so nodes with different hardware can differ.
For example, dedicated batch nodes and API nodes:</p>
<pre data-lang="properties"><code># batch-node.properties
quartz.executionLimit.batch-jobs = 8
quartz.executionLimit.* = 2

# api-node.properties
quartz.executionLimit.batch-jobs = 0
quartz.executionLimit.* = 10</code></pre>
<p>Three nodes each configured <code>batch-jobs = 8</code> can run 24 batch jobs: right for hardware capacity, wrong
for a quota.</p>
<h3 id="cluster-scoped-limits">Cluster-scoped limits</h3>
<p>A cluster-scoped limit is one number for the whole cluster, enforced by every node:</p>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt; limits
    .ForGroup("tenant-acme", 8, ExecutionLimitScope.Cluster));</code></pre>
<p>The count comes from <code>QRTZ_FIRED_TRIGGERS</code>, which already records every reservation: a row appears when
any node acquires a trigger, becomes the running execution, and is deleted when the job completes or
cluster recovery cleans up after its node. Acquisition aggregates it by execution group, using the
<code>EXECUTION_GROUP</code> column the 4.x schema already has, so no table, column or migration is added.</p>
<p><strong>1. It is exact since 4.6, and costs the lock.</strong> A round that counts against a cluster-scoped limit takes
the cluster's <code>TRIGGER_ACCESS</code> lock, a round of one included, so two nodes each down to their last free
thread cannot both read "2 of 3 in flight". Every round of a node with a cluster-scoped limit is locked,
whatever group its triggers are in; the acquisition metric's <code>quartz.jobstore.lock.reason</code> says
<code>cluster_limit</code>. See <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a>.</p>
<ul>
<li><code>LockFreeFiringRounds = false</code> restores 4.5: a round of one took no lock, so the ceiling held within one
acquisition round and the overshoot was at most <code>limit + (nodes − 1)</code>, one per node, until the losers
noticed. A round asking for more than one was locked, so the automatic <code>MaxBatchSize</code> kept the overshoot
to nodes down to their last free thread.</li>
<li><code>AcquireTriggersWithinLock = true</code> made the ceiling exact on 4.1–4.5 and serializes every round
cluster-wide, limit or not. It has nothing left to buy here.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>  SQLite
<code>AcquireTriggersWithinLock</code> is forced to <code>true</code> for SQLite at startup, for locking reasons, so the ceiling
was exact there on every version. A SQLite test proves nothing about the 4.5 bound on SQL Server or
PostgreSQL.</p>
</blockquote>
<p><strong>2. It fails closed.</strong> The count and the work queue are in the same database. If the store is
unreachable or a node is partitioned from it, that node's <code>AcquireNextTriggers</code> throws, the scheduler
thread raises <code>SchedulerError</code> and backs off, and the node fires <strong>nothing</strong>. A database outage stops
firing; it does not remove the ceiling.</p>
<p><strong>3. A dead node's slots are held until recovery.</strong> <code>ClusterRecover</code> deletes a failed node's
fired-trigger rows on the check-in cadence (<code>CheckinInterval</code> + <code>CheckinMisfireThreshold</code>). Until then
its reservations still count, so the quota is briefly <strong>under</strong>-served, never over-served. The count
deliberately includes nodes that have missed a check-in: one still running jobs would otherwise stop
counting and let the cluster exceed the ceiling.</p>
<p><strong>4. Held-back work can misfire.</strong> A trigger held back by a ceiling stays <code>WAITING</code>, and acquisition
excludes anything older than its misfire threshold (the store's <code>MisfireThreshold</code>, one minute by default).
A group at its ceiling for longer sends its backlog to <code>RecoverMisfiredJobs</code>, which applies each trigger's
misfire instruction. This is likelier with a cluster-scoped limit: a saturated node loses the trigger to a
peer, but a saturated cluster has no peer. If the backlog matters, give the limited group's triggers a
<a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">threshold of their own</a> with
<code>WithMisfireThreshold</code>, or <code>IgnoreMisfires</code>. Raising the store's <code>MisfireThreshold</code> does it for every
trigger.</p>
<p><strong>Cost.</strong> One extra aggregate per acquisition attempt, not per trigger, and only when at least one limit
is cluster-scoped. A configuration without one pays nothing.</p>
<p>Measured against PostgreSQL 15 and SQL Server 2022 with <code>QRTZ_FIRED_TRIGGERS</code> seeded from ten to ten
thousand rows (<code>ExecutionCeilingBenchmark</code> in <code>src/Quartz.Benchmark</code>, which says how to run it). Means
with BenchmarkDotNet's error, from containers on a developer machine; read the shape, not the absolute
microseconds:</p>
<table>
<thead>
<tr>
<th>Rows in flight, groups</th>
<th>Aggregate, PostgreSQL</th>
<th>Aggregate, SQL Server</th>
<th>Candidate select, PostgreSQL</th>
<th>Candidate select, SQL Server</th>
</tr>
</thead>
<tbody><tr>
<td>1,000, eight</td>
<td>672 µs (± 10)</td>
<td>1,311 µs (± 34)</td>
<td>627 µs (± 7)</td>
<td>2,992 µs (± 68)</td>
</tr>
<tr>
<td>10,000, sixty-four</td>
<td>2,723 µs (± 116)</td>
<td>7,821 µs (± 167)</td>
<td></td>
<td></td>
</tr>
</tbody></table>
<ul>
<li><strong>Below about a thousand rows the aggregate is one round trip and almost no work.</strong> It costs about the
same on both databases (their candidate selects differ), and about the same at a thousand rows as at
ten. The ceiling costs <em>one extra round trip</em> a round, not one extra scan. A batched round, the default,
spreads it over the batch; at <code>MaxBatchSize = 1</code> it is one round trip a firing.</li>
<li><strong>Above that the scan shows.</strong> <code>QRTZ_FIRED_TRIGGERS</code> has one row per reservation or running execution,
so ten thousand is more than a realistic cluster's thread pools hold. A cluster reaches it by losing
nodes faster than <code>ClusterRecover</code> cleans up after them.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>  An index for very large clusters, deliberately not in the standard schema
A covering index on <code>(SCHED_NAME, EXECUTION_GROUP, TRIGGER_GROUP)</code> speeds up the aggregate:</p>
<table>
<thead>
<tr>
<th>Rows in flight</th>
<th>PostgreSQL</th>
<th>SQL Server</th>
</tr>
</thead>
<tbody><tr>
<td>1,000</td>
<td></td>
<td>1,311 µs → 714 µs</td>
</tr>
<tr>
<td>10,000</td>
<td>2,723 µs → 1,350 µs</td>
<td>7,821 µs → 1,870 µs</td>
</tr>
</tbody></table>
<p>At a hundred rows and below the difference is inside the measurement error.</p>
<p>It is <strong>not</strong> in the standard schema: <code>QRTZ_FIRED_TRIGGERS</code> gets an insert and a delete on every firing,
so every deployment would pay the write cost for a statement only cluster-scoped ceilings issue, at
concurrency most clusters never reach. Add it if you run a cluster-scoped ceiling <em>and</em> routinely hold
four figures of work in flight:</p>
<pre data-lang="sql"><code>CREATE INDEX IDX_QRTZ_FT_EG_TG ON QRTZ_FIRED_TRIGGERS (SCHED_NAME, EXECUTION_GROUP, TRIGGER_GROUP);</code></pre>
<p>If the extra round trip, rather than the scan, is the concern (as it is below ten thousand rows), the fix
is to fold the count into the candidate select, not to index the table.</p>
</blockquote>
<p><strong>RAMJobStore</strong> is never clustered, so its cluster is the one process. It counts its own reservations
and running executions, and a cluster-scoped limit gives the same number as a node-scoped one. Both
stores are held to the same assertions in <code>JobStoreContractTest</code>.</p>
<h2 id="routing-which-node-serves-a-group">Routing: which node serves a group</h2>
<p>A limit says how many of a group run at once. Routing says <strong>which nodes</strong> run it. From 4.6 a node lists
either the groups it serves or the groups it refuses, and acquires nothing else.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Flat key</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler:ServedExecutionGroups</code></td>
<td><code>quartz.scheduler.servedExecutionGroups</code></td>
<td>This node acquires these groups and nothing else. Empty: every group not refused</td>
</tr>
<tr>
<td><code>Scheduler:RefusedExecutionGroups</code></td>
<td><code>quartz.scheduler.refusedExecutionGroups</code></td>
<td>This node never acquires these groups. Empty: refuses none</td>
</tr>
</tbody></table>
<ul>
<li>Set one list, never both. Both set fails at startup.</li>
<li>An entry is a group name, or <code>_</code> (or <code>null</code>) for triggers with no execution group — the spelling a
limit's key uses. A serve-list that omits <code>_</code> does not serve ungrouped triggers; a refuse-list that omits
it does.</li>
<li>The flat key is comma-separated. No wildcard, no prefix: <code>*</code> and <code>tenant:*</code> are refused at startup.</li>
<li>At most 1,000 groups per list. Names are compared ordinally in memory and by the <code>EXECUTION_GROUP</code>
column's collation in SQL.</li>
</ul>
<pre data-lang="csharp"><code>// This node acquires "reports" triggers and triggers with no execution group, and nothing else.
q.ServeExecutionGroups("reports", "_");</code></pre>
<pre data-lang="csharp"><code>// This node acquires everything except "gpu" triggers.
q.RefuseExecutionGroups("gpu");</code></pre>
<pre data-lang="properties"><code># the same two nodes, in properties
quartz.scheduler.servedExecutionGroups = reports, _
quartz.scheduler.refusedExecutionGroups = gpu</code></pre>
<p>Routing and limits compose: routing decides whether a node reads a trigger, limits decide how many it
runs. <code>quartz.executionLimit.gpu = 0</code> still means "forbidden here"; it reads the rows and refuses them
every round, where a route never reads them.</p>
<h3 id="what-a-routed-node-does">What a routed node does</h3>
<table>
<thead>
<tr>
<th></th>
<th>Served group</th>
<th>Unserved group</th>
</tr>
</thead>
<tbody><tr>
<td>Acquisition</td>
<td>reads and fires</td>
<td>the SQL <code>WHERE</code> clause leaves the row out</td>
</tr>
<tr>
<td>Misfire sweep</td>
<td>applies the trigger's misfire instruction</td>
<td>leaves the row untouched</td>
</tr>
<tr>
<td><code>quartz.trigger.misfire</code></td>
<td>counts</td>
<td>does not tick</td>
</tr>
<tr>
<td>Cluster recovery</td>
<td>the recovery trigger keeps the firing's group, so a serving node runs it</td>
<td>same</td>
</tr>
<tr>
<td>Manual and startup firings</td>
<td>the trigger <a href="#/quartz-4.x/tutorial/execution-groups#manual-and-startup-firings">carries the job's group</a>, so a serving node runs it</td>
<td>same</td>
</tr>
</tbody></table>
<p>A trigger in a group <strong>no live node serves</strong> waits, unmodified, until a serving node arrives. That node
applies the trigger's misfire instruction once: <code>FireNow</code> runs it once, <code>DoNothing</code> skips to the next
occurrence. Nothing re-arms it every minute meanwhile, which is what keeps the store quiet and the trap
visible.</p>
<h3 id="seeing-an-unserved-group">Seeing an unserved group</h3>
<table>
<thead>
<tr>
<th>Signal</th>
<th>Where</th>
<th>What it says</th>
</tr>
</thead>
<tbody><tr>
<td>Health check, <code>Degraded</code></td>
<td><code>UnservedExecutionGroupTolerance</code> (default <code>3</code>), on whenever the node routes</td>
<td>a <code>Normal</code> trigger in a group this node does not serve is overdue by more than 3 × the store's misfire threshold: <code>'gpu' (12)</code>, oldest due 420 s ago. <a href="#/quartz-4.x/configuration/reference#health-check">Health check</a></td>
</tr>
<tr>
<td>Dashboard</td>
<td>Overview → Execution groups: <strong>Served here</strong> and <strong>Overdue</strong> columns; Cluster → <strong>Serves</strong></td>
<td>a group with overdue triggers that this node does not serve is marked. <a href="#/quartz-4.x/packages/dashboard#execution-groups">Execution groups</a></td>
</tr>
<tr>
<td>Log 1093</td>
<td>at scheduler start</td>
<td>what this node serves or refuses; "this store is not clustered, so nothing else runs them" on an in-memory or unclustered store</td>
</tr>
<tr>
<td>Log 3609 / 3610</td>
<td>the misfire handler</td>
<td>unserved misfires appeared (warning, then at most hourly) / are gone</td>
</tr>
</tbody></table>
<p>The health check infers it from the store alone: a serving node's sweep re-arms a misfired trigger within
about one threshold, so a <code>WAITING</code> trigger three thresholds late has had no serving node reach it.</p>
<h3 id="limitations">Limitations</h3>
<ul>
<li><strong>An in-memory store is one node.</strong> A refused group there never runs; event 1093 says so. Every
acquisition round still walks the due triggers it refuses.</li>
<li><strong><code>UseTriggerGroupWhenUnset</code> is a limits rule, not a routing rule.</strong> Routing reads the stored execution
group only. Tag the triggers, or route by <code>_</code>.</li>
<li><strong>A trigger pinned to a node that refuses its group waits while that node is live.</strong> Both predicates
apply. That node's health check reports it. See
<a href="#/quartz-4.x/tutorial/node-affinity#requirements-and-limitations">Node affinity</a>.</li>
<li><strong>Mixed 4.5 and 4.6 nodes.</strong> A 4.5 node serves every group and sweeps every misfire, so refusing a
group on the 4.6 nodes does not keep a 4.5 node off it. See
<a href="#/quartz-4.x/operations#rolling-4-5-to-4-6">Rolling 4.5 to 4.6</a>.</li>
<li><strong>No index.</strong> The clause is a residual on the rows <code>IDX_QRTZ_T_NFT_ST</code> already returns, as the
node-affinity clause is. Measure before adding one: an index leading with <code>EXECUTION_GROUP</code> loses the
ordered seek for every node that routes nothing.</li>
<li><strong>Custom job stores</strong> see the lists as <code>TriggerAcquisitionRequest.ServedExecutionGroups</code> and
<code>RefusedExecutionGroups</code>, and honour them or not; a custom <code>IDriverDelegate</code> answers
<code>FiltersAcquisitionExecutionGroups</code> or the store filters the candidates for it. Changing the lists at
runtime is not supported: restart the node.</li>
</ul>
<h2 id="interaction-with-disallowconcurrentexecution">Interaction with DisallowConcurrentExecution</h2>
<p><code>[DisallowConcurrentExecution]</code> is always respected: a trigger must satisfy it and its execution group's
limit to be acquired. In the ADO job store neither is a SQL predicate. The candidate select returns each
trigger's execution group, the delegate counts slots down as it reads the rows, and
<code>[DisallowConcurrentExecution]</code> is checked afterwards in the acquisition loop. One statement serves every
limits configuration, so <a href="#/quartz-4.x/tutorial/execution-groups#letting-the-trigger-group-stand-in">letting the trigger group stand in</a> needs
no dialect SQL of its own.</p>
<h2 id="database-schema">Database schema</h2>
<p>In 4.x the <code>EXECUTION_GROUP</code> column on <code>QRTZ_TRIGGERS</code> is part of the standard schema, <strong>required</strong> for
ADO.NET job stores, and in every table creation script. When upgrading a 3.x database, add it:</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;

-- PostgreSQL / MySQL / SQLite
ALTER TABLE QRTZ_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;

-- Oracle
ALTER TABLE QRTZ_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);</code></pre>
<p><code>QRTZ_FIRED_TRIGGERS</code> also has an <code>EXECUTION_GROUP</code> column, recording the group a firing belongs to.
<code>IScheduler.QueryFireInstances</code> reports it from any node, and a <strong>cluster-scoped</strong> limit is counted from
it. Candidate triggers are still chosen from <code>QRTZ_TRIGGERS</code>. When upgrading from 3.x, add it too:</p>
<pre data-lang="sql"><code>ALTER TABLE QRTZ_FIRED_TRIGGERS ADD EXECUTION_GROUP NVARCHAR(200) NULL;  -- SQL Server
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD COLUMN EXECUTION_GROUP VARCHAR(200) NULL;  -- PostgreSQL/MySQL/SQLite
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD (EXECUTION_GROUP VARCHAR2(200) NULL);  -- Oracle</code></pre>
<p>RAMJobStore requires no schema changes.</p>
<h2 id="dashboard">Dashboard</h2>
<p>The Quartz Dashboard shows execution groups on:</p>
<ul>
<li>the overview page: one row per group with its limit, its scope, what it has in flight and the headroom
left (cluster-wide with a persistent store). Look here to see whether a ceiling is holding work back.
On a node that routes, two more columns: whether the group is served here, and how many of its triggers
are more than five minutes overdue. See <a href="#/quartz-4.x/packages/dashboard#execution-groups">Dashboard</a>.</li>
<li>the cluster page, as a <strong>Serves</strong> column per node;</li>
<li>the trigger list page, as an "Execution Group" column;</li>
<li>the trigger detail page;</li>
<li>the currently executing page, for each running job.</li>
</ul>
<h2 id="common-scenarios">Common scenarios</h2>
<h3 id="preventing-batch-jobs-from-starving-interactive-work">Preventing batch jobs from starving interactive work</h3>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt;
{
    limits.ForGroup("batch", maxConcurrent: 3);    // max 3 batch jobs
    limits.ForOtherGroups(maxConcurrent: 10);      // everything else gets up to 10
});</code></pre>
<h3 id="dedicating-a-node-to-specific-workloads">Dedicating a node to specific workloads</h3>
<pre data-lang="properties"><code># This node runs "reports" triggers and nothing else, at most ten at a time
quartz.scheduler.servedExecutionGroups = reports
quartz.executionLimit.reports = 10</code></pre>
<p>The 4.5 recipe still works, as a limit rather than a route: <code>quartz.executionLimit.* = 0</code> reads every
other group's due triggers each round and refuses them, and cannot say "serve only these" without a limit
per served group. See <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">Routing</a>.</p>
<h3 id="multi-tenant-isolation">Multi-tenant isolation</h3>
<p>A tenant quota belongs to the tenant, not the machine, so make it cluster-scoped:</p>
<pre data-lang="csharp"><code>limits.ForGroup("tenant-a", 5, ExecutionLimitScope.Cluster);
limits.ForGroup("tenant-b", 5, ExecutionLimitScope.Cluster);
limits.ForGroup("tenant-c", 5, ExecutionLimitScope.Cluster);</code></pre>
<p>Node-scoped (<code>limits.ForGroup("tenant-a", 5)</code>) would give each tenant five threads <em>per node</em>: fifteen on
a three-node cluster. For tenants you cannot list, use a prefix: see
<a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">Per-tenant limits</a>. See <a href="#/quartz-4.x/multi-tenancy">Multi-tenancy</a> for the rest of
per-tenant setup.</p>
`
})
