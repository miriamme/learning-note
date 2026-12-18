// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/node-affinity", {
  ko: `<p>클러스터 노드가 트리거를 실행하는 Node affinity set. 동작간 in-memory 상태를 유지하는 작업에 사용, 캐시 또는 온화한 연결과 같은, 하나 노드에 머물러야 한다.</p>
<p><a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups</a>는 여러 스레드가 노드에서 사용할 수 있는 범주를 제한합니다. 두 개의 결합 : 친화는 트리거가 실행되는 곳을 결정하고, 노드의 여러 그룹을 실행합니다.</p>
<h2 id="concepts">회사 소개</h2>
<p>선호 노드는 <strong>트리거</strong>의 옵션 속성으로, Scheduler 인스턴스를 인수해야 합니다. 그것은 트리거 당 설정, 작업 당, 그래서 작업 수준 친화는 작업의 트리거의 모든에 동일한 값을 설정.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td>스케줄러 인스턴스 ID (예: <code>"node-1"</code>, 매칭 <code>quartz.scheduler.instanceId</code>)</td>
<td>트리거를 노드에 핀</td>
</tr>
<tr>
<td><code>"*"</code></td>
<td><strong>auto-pin</strong>: 트리거가 주장하는 첫 번째 노드</td>
</tr>
<tr>
<td><code>null</code> (기본값)</td>
<td>선호도가 없습니다. 표준 Quartz 행동.</td>
</tr>
</tbody></table>
<p>선호하는 노드는 자동 장애가 있는 강력한 환경이며, 하드 제약이 아닙니다. 인수는 트리거가 노드에 핀을 묶어, 하지만 핀 노드가 검사를 중지하는 경우, 다른 노드가 넘습니다. 실패 행위를 참조하십시오. <a href="#/quartz-3.x/tutorial/node-affinity#failover-behavior">↗ Failover 행동</a></p>
<p><code>QRTZ_TRIGGERS</code>에 2개의 란 그것을 저장합니다:</p>
<table>
<thead>
<tr>
<th><code>PREFERRED_NODE</code></th>
<th><code>PREFERRED_NODE_AUTO</code></th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>false</td>
<td>아무 친화도 (기본값)</td>
</tr>
<tr>
<td><code>'*'</code></td>
<td>false</td>
<td>요청되지 않은 자동 핀</td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>true</td>
<td><code>node-1</code>에 의해 자동 인용 설명.</td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>false</td>
<td><code>node-1</code>에 Explicit 핀</td>
</tr>
</tbody></table>
<p>노드 이름은 동사각형과 자동 선고를 별도로 저장하므로, 인스턴스 ID가 예약되지 않습니다. 노드는 <code>auto:thing</code> 또는 <code>*-west</code>라고 할 수 있습니다.</p>
<h2 id="setting-the-preferred-node">선호 노드를 설정하는 설명입니다</h2>
<p><code>TriggerBuilder.WithPreferredNode()</code>를 사용하십시오:</p>
<pre data-lang="csharp"><code>// Pin to a specific node
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode("production-node-1")
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<pre data-lang="csharp"><code>// Auto-pin: the first node to fire it claims it
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode("*")
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<p><code>AbstractTrigger</code>로 주조하여 다시 읽으십시오. 3.x에서 속성은 <code>ITrigger</code>에 없습니다. 끊기 변화없이 구성원을 얻을 수 없습니다.</p>
<pre data-lang="csharp"><code>ITrigger t = await scheduler.GetTrigger(new TriggerKey("myTrigger"));
var at = (AbstractTrigger) t;
string? node = at.PreferredNode;      // "production-node-1"
bool auto = at.IsPreferredNodeAuto;   // false for an explicit pin</code></pre>
<blockquote class="warn">
<p>값을 무시하면 인스턴스 ID를 정확히 일치해야 합니다. 핀은 데이터베이스의 문자열 콜레이션과 SQL과 비교되므로, 케이스의 값은 다른 노드이며, 케이스 감지된 데이터베이스에서 결코 일치하지 않습니다.</p>
</blockquote>
<h2 id="auto-pin-mode">Auto-pin 모드</h2>
<p>트리거가 선호하는 노드가 <code>"*"</code>일 때:</p>
<ol>
<li>어떤 노드는 트리거를 평소처럼 얻을 수 있습니다.</li>
<li>첫 번째 노드는 <code>PREFERRED_NODE</code>과 <code>PREFERRED_NODE_AUTO</code>를 설정하는 자체 인스턴스 ID를 작성합니다. 쓰기는 인수에서 볼 가치가 비교 및 교환, 그래서 concurrent re-pin 또는 명확한 승리 주장.</li>
<li>노드가 트리거를 취득할 때, 검사를 중지할 때까지.</li>
</ol>
<p>구성 시간에 노드 이름을 알 수 없게 되면 트리거를 원한다.</p>
<p>자동 핀 트리거를 재건하는 것은 자동 선구를 유지합니다.</p>
<pre data-lang="csharp"><code>// The rebuilt trigger is still auto-pinned, so it will still fail over if that node dies
ITrigger rebuilt = trigger.GetTriggerBuilder().WithDescription("updated").Build();</code></pre>
<p><code>PreferredNode</code>을 직접 할당하면 명시된 핀을 기록합니다.</p>
<pre data-lang="csharp"><code>trigger.PreferredNode = "node-2";   // explicit pin; IsPreferredNodeAuto becomes false</code></pre>
<h2 id="failover-behavior">Failover 행동</h2>
<p>선호 노드가 검사를 중지할 때:</p>
<ol>
<li><strong>Acquisition.</strong> 인수 쿼리는 마지막 체크 인이 죽은으로 클러스터 체크 인 임계값보다 오래 된 노드를 치료하므로 노드를 한 번에 핀 트리거를 획득 할 수 있으므로 클러스터 복구를 기다리지 않고도.</li>
<li>실행에 대한 훔치는. 트리거가 여전히 스테이플 노드가 비교 및 교환으로 핀을 덮는 노드. 친화성은 붕싱 대신 라이브 노드에 통합됩니다.</li>
<li><strong>클러스터 복구.</strong> 복구가 죽은 노드를 확인하면 자동 인용 핀이 <code>"*"</code>으로 재설정됩니다. 모든 노드는 그에 대해 청구할 수 있습니다. 즉, 실행 그룹 제한을 존중합니다.</li>
<li>Explicit 핀은 유지됩니다. 그들은 결코 재봉되지 않습니다. 노드가 다른 노드가 트리거를 실행하는 동안; 다시 체크하면, 그것은 그것을 다시 감수합니다.</li>
</ol>
<h2 id="updating-the-preferred-node-at-runtime">runtime에서 선호하는 노드를 업데이트합니다</h2>
<p>재봉하지 않고 재봉:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode("node-2"));</code></pre>
<p><code>null</code>을 통과하여 선호도를 지우십시오.</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode(null));</code></pre>
<h2 id="requirements-and-limitations">요구 사항 및 제한</h2>
<ul>
<li><strong>클러스터링 및 안정적인 인스턴스 ID.</strong> Affinity는 <code>quartz.jobStore.clustered = true</code>과 안정적인 <code>quartz.scheduler.instanceId</code>에서만 작동합니다. <code>AUTO</code>로, 모든 재시작에 ID 변경 및 저장 핀은 더 이상 존재하지 않는 노드를 이름을 지정합니다. Quartz는 자동 생성 된 ID를 감지 할 때 시작에 경고합니다.</li>
<li>RAMJobStore는 그것을 무시합니다. 핀은 메타 데이터로 저장되고 반환되지만 필터링을 결코 막지 않습니다. 단일 노드 인 메모리 스케줄러는 항상 트리거를 실행합니다.</li>
<li>사용자 정의 드라이버 델리게이트에서 <code>SelectTriggerToAcquire</code> 또는 <code>GetSelectNextTriggerToAcquire*Sql</code> 빌더를 재정의해 트리거 확보 방식을 변경하면서 선호 노드용 변형을 확장하지 않았다면 Quartz는 해당 델리게이트의 기존 경로를 유지하고 경고를 기록합니다. 사용자 정의 SQL은 계속 작동하지만 SQL 단계에서 노드 선호도를 기준으로 필터링하지 않습니다.</li>
<li>절대 등록하지 않는 노드. 대상 인스턴스 ID가 절대로 체크되지 않은 경우, 트리거는 어디에서나 자격이 됩니다. id의 맞춤법 확인.</li>
<li><strong>라이브하지만 포화 노드는 핀을 유지합니다.</strong> 핀 노드가 올라갈 경우, 실행 그룹은 한계에 있습니다. 트리거는 그 노드를 기다립니다. 실패는 노드 사망에 반응, 로드하지. <a href="#/quartz-3.x/tutorial/execution-groups">↗ 실행 그룹</a></li>
<li>실패 중에 간결. 노드 죽고 소유권 고정 사이, 빠른 실행 트리거는 하나의 생존 노드보다 더 많은 것을 실행할 수 있습니다.</li>
</ul>
<h2 id="schema">Schema</h2>
<p><code>PREFERRED_NODE</code> 및 <code>PREFERRED_NODE_AUTO</code>는 3.x의 <code>QRTZ_TRIGGERS</code>에 선택적 열입니다. <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.19">database/migrations/3.19/</a>의 데이터베이스에 대한 스크립트와 함께 추가하십시오. 데이터베이스 Schema 변경을 참조하십시오. <a href="#/database/schema-changes#version-3-19">↗ 버전 3.19</a></p>
<p>Quartz 프로브는 스타트업에서 그 기능을 사용하지 않고: 스케줄러는 경고를 기록, 핀은 무시하고, 다른 모든 것은 이전으로 작동, 그래서 데이터베이스를 만지지 않고 어셈블리를 업그레이드하는 것은 안전합니다. 데이터베이스가 시작시 비정상적 인 경우, 첫 성공적인 작업에 대한 조사 보고서.</p>
<p>두 열은 4.x에 필수이므로, 핀을 같은 방법으로 저장하므로 업그레이드는 데이터 마이그레이션이 필요하지 않습니다.</p>
`,
  en: `<p>Node affinity sets <strong>which cluster node runs a trigger</strong>. Use it for a job that keeps in-memory state
between runs, such as a cache or a warmed-up connection, and should stay on one node.</p>
<p><a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups</a> limit <em>how many</em> threads a category of job may use on a node.
The two combine: affinity decides <em>where</em> a trigger runs, execution groups <em>how much</em> of a node it uses.</p>
<h2 id="concepts">Concepts</h2>
<p>A <strong>preferred node</strong> is an optional property of a <strong>trigger</strong> naming the scheduler instance that should
acquire it. It is set per trigger, not per job, so for job-level affinity set the same value on all of
a job's triggers.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td>a scheduler instance id (e.g. <code>"node-1"</code>, matching <code>quartz.scheduler.instanceId</code>)</td>
<td>pins the trigger to that node</td>
</tr>
<tr>
<td><code>"*"</code></td>
<td><strong>auto-pin</strong>: the first node to fire the trigger claims it</td>
</tr>
<tr>
<td><code>null</code> (default)</td>
<td>no preference; standard Quartz behavior</td>
</tr>
</tbody></table>
<p>A preferred node is a <strong>strong preference with automatic failover</strong>, not a hard constraint. Acquisition
skips triggers pinned to <em>live</em> nodes, but if the pinned node stops checking in, other nodes take over.
See <a href="#/quartz-3.x/tutorial/node-affinity#failover-behavior">Failover behavior</a>.</p>
<p>Two columns on <code>QRTZ_TRIGGERS</code> store it:</p>
<table>
<thead>
<tr>
<th><code>PREFERRED_NODE</code></th>
<th><code>PREFERRED_NODE_AUTO</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>false</td>
<td>No affinity (default)</td>
</tr>
<tr>
<td><code>'*'</code></td>
<td>false</td>
<td>Auto-pin requested, not yet claimed</td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>true</td>
<td>Auto-claimed by <code>node-1</code></td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>false</td>
<td>Explicit pin to <code>node-1</code></td>
</tr>
</tbody></table>
<p>The node name is stored verbatim and the auto-claim separately, so <strong>no instance id is reserved</strong>: a
node may be called <code>auto:thing</code> or <code>*-west</code>.</p>
<h2 id="setting-the-preferred-node">Setting the preferred node</h2>
<p>Use <code>TriggerBuilder.WithPreferredNode()</code>:</p>
<pre data-lang="csharp"><code>// Pin to a specific node
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode("production-node-1")
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<pre data-lang="csharp"><code>// Auto-pin: the first node to fire it claims it
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode("*")
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<p>Read it back by casting to <code>AbstractTrigger</code>. In 3.x the properties are there, not on <code>ITrigger</code>,
which cannot gain members without a breaking change:</p>
<pre data-lang="csharp"><code>ITrigger t = await scheduler.GetTrigger(new TriggerKey("myTrigger"));
var at = (AbstractTrigger) t;
string? node = at.PreferredNode;      // "production-node-1"
bool auto = at.IsPreferredNodeAuto;   // false for an explicit pin</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The value must match the instance id <strong>exactly</strong>. Pins are compared in SQL with the database's string
collation, so a value differing only in case is a different node, and on a case-sensitive database it
never matches.</p>
</blockquote>
<h2 id="auto-pin-mode">Auto-pin mode</h2>
<p>When a trigger's preferred node is <code>"*"</code>:</p>
<ol>
<li>Any node can acquire the trigger, as usual.</li>
<li>The first node to fire it writes its own instance id to <code>PREFERRED_NODE</code> and sets
<code>PREFERRED_NODE_AUTO</code>. The write is a compare-and-swap against the value seen at acquisition, so a
concurrent re-pin or clear wins over the claim.</li>
<li>From then on only that node acquires the trigger, until it stops checking in.</li>
</ol>
<p>Use it when you do not know node names at configuration time but want a trigger to stay put.</p>
<p>Rebuilding an auto-pinned trigger keeps the auto-claim:</p>
<pre data-lang="csharp"><code>// The rebuilt trigger is still auto-pinned, so it will still fail over if that node dies
ITrigger rebuilt = trigger.GetTriggerBuilder().WithDescription("updated").Build();</code></pre>
<p>Assigning <code>PreferredNode</code> directly always records an <strong>explicit</strong> pin:</p>
<pre data-lang="csharp"><code>trigger.PreferredNode = "node-2";   // explicit pin; IsPreferredNodeAuto becomes false</code></pre>
<h2 id="failover-behavior">Failover behavior</h2>
<p>When the preferred node stops checking in:</p>
<ol>
<li><strong>Acquisition.</strong> The acquisition query treats a node whose last check-in is older than the cluster
check-in threshold as dead, so surviving nodes can acquire its pinned triggers at once, without
waiting for cluster recovery.</li>
<li><strong>Steal on fire.</strong> A node that fires a trigger still auto-claimed by a stale node takes over the pin
by compare-and-swap. Affinity converges on a live node instead of bouncing.</li>
<li><strong>Cluster recovery.</strong> When recovery confirms a node dead, its auto-claimed pins are reset to <code>"*"</code>
before its state row is deleted. Any <em>eligible</em> node can then claim them, which respects execution
group limits.</li>
<li><strong>Explicit pins are kept.</strong> They are never re-pinned. While the node is down other nodes run the
trigger; when it checks in again, it reclaims it.</li>
</ol>
<h2 id="updating-the-preferred-node-at-runtime">Updating the preferred node at runtime</h2>
<p>Re-pin without rescheduling:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode("node-2"));</code></pre>
<p>Pass <code>null</code> to clear the preference:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode(null));</code></pre>
<h2 id="requirements-and-limitations">Requirements and limitations</h2>
<ul>
<li><strong>Clustering and a stable instance id.</strong> Affinity works only with <code>quartz.jobStore.clustered = true</code>
and a <em>stable</em> <code>quartz.scheduler.instanceId</code>. With <code>AUTO</code>, the id changes on every restart and a
stored pin names a node that no longer exists. Quartz warns at startup when it detects an
auto-generated id.</li>
<li><strong>RAMJobStore ignores it.</strong> A pin is stored and returned as metadata but never filters acquisition;
a single-node in-memory scheduler always runs the trigger.</li>
<li><strong>Custom driver delegates.</strong> If a delegate customizes trigger acquisition (overriding
<code>SelectTriggerToAcquire</code> or the <code>GetSelectNextTriggerToAcquire*Sql</code> builders) without extending the
preferred-node variants, Quartz keeps acquisition on the delegate's own path and logs a warning. The
custom SQL keeps working, without SQL-level affinity filtering.</li>
<li><strong>A node that never registers.</strong> If the target instance id has never checked in, the trigger is
eligible everywhere. Check the id's spelling.</li>
<li><strong>A live but saturated node keeps its pin.</strong> If the pinned node is up but its
<a href="#/quartz-3.x/tutorial/execution-groups">execution group</a> is at its limit, the trigger waits for that node. Failover
reacts to node death, not to load.</li>
<li><strong>Brief spread during failover.</strong> Between a node dying and ownership settling, a fast-firing trigger
may run on more than one surviving node.</li>
</ul>
<h2 id="schema">Schema</h2>
<p><code>PREFERRED_NODE</code> and <code>PREFERRED_NODE_AUTO</code> are <strong>optional</strong> columns on <code>QRTZ_TRIGGERS</code> in 3.x. Add both
together with the script for your database in <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.19"><code>database/migrations/3.19/</code></a>.
See <a href="#/database/schema-changes#version-3-19">Database Schema Changes</a>.</p>
<p>Quartz probes for them at startup. Without them the feature is unavailable: the scheduler logs a
warning, pins are ignored, and everything else works as before, so upgrading the assembly without
touching the database is safe. If the database is unreachable at startup, the probe retries on the
first successful operation.</p>
<p>Both columns are mandatory in 4.x, which stores pins the same way, so upgrading needs no data
migration.</p>
`
})
