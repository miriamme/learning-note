// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/node-affinity", {
  ko: `<p>클러스터 노드가 특정 트리거를 실행하는 Node affinity controls. 작업이 실행 중 메모리 상태를 유지하면 캐시 또는 온화한 연결과 같은, 동일한 노드에서 실행해야 합니다. Affinity는 트리거가 실행되는 곳을 결정합니다. <a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a>는 노드의 많은 스레드가 작업의 범주를 사용할 수 있는지 결정합니다. 두 개의 퇴비.</p>
<h2 id="concepts">회사 소개</h2>
<p>선호 노드는 <strong>트리거</strong>의 옵션 속성으로, Scheduler 인스턴스를 인수해야 합니다. 그것은 트리거 당, 그래서 작업 수준 친화는 일의 트리거의 전부에 동일한 가치를 놓습니다.</p>
<p><code>ITrigger.PreferredNode</code>는 <code>PreferredNode</code> 값입니다:</p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>PreferredNode.For("node-1")</code></td>
<td>그 스케줄러 인스턴스 ID에 핀이 붙은 ( 노드의 <code>Scheduler:InstanceId</code>)</td>
</tr>
<tr>
<td><code>PreferredNode.Auto</code></td>
<td><strong>auto-pin</strong>: 트리거가 주장하는 첫 번째 노드</td>
</tr>
<tr>
<td><code>PreferredNode.None</code> (기본값)</td>
<td>선호도가 없습니다. 표준 Quartz 행동.</td>
</tr>
</tbody></table>
<p>선호하는 노드는 자동 장애가 있는 강력한 환경이며, 하드 제약이 아닙니다. 인수는 공격 노드에 핀을 묶습니다. 핀 노드가 검사되지 않은 경우 다른 노드가 넘습니다. 실패 행위를 참조하십시오. <a href="#/quartz-4.x/tutorial/node-affinity#failover-behavior">↗ Failover 행동</a></p>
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
<td>비 친화 (<code>PreferredNode.None</code>, 기본값)</td>
</tr>
<tr>
<td><code>'*'</code></td>
<td>false</td>
<td>아직 청구되지 않은 자동 핀 (<code>PreferredNode.Auto</code>)</td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>true</td>
<td><code>node-1</code>에 의해 자동 인용 설명.</td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>false</td>
<td><code>node-1</code> (<code>PreferredNode.For("node-1")</code>)에 이름을 붙인 핀</td>
</tr>
</tbody></table>
<p>노드 이름은 동사각형과 자동 선고를 별도로 저장하므로, 인스턴스 ID가 예약되지 않습니다. 노드는 <code>auto:thing</code> 또는 <code>*-west</code>라고 할 수 있습니다. <code>PreferredNode.For</code>는 프로토콜의 마커만 거부합니다 (<code>*</code>, <code>_</code>, <code>null</code>).</p>
<h2 id="setting-the-preferred-node">선호 노드를 설정하는 설명입니다</h2>
<p><code>TriggerBuilder.WithPreferredNode()</code>를 사용하십시오:</p>
<pre data-lang="csharp"><code>// Pin to a specific node
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode(PreferredNode.For("production-node-1"))
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<pre data-lang="csharp"><code>// Auto-pin: the first node to fire it claims it
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode(PreferredNode.Auto)
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<p><code>ITrigger</code>에서 다시 읽으십시오:</p>
<pre data-lang="csharp"><code>ITrigger? t = await scheduler.GetTrigger(new TriggerKey("myTrigger"));
PreferredNode pin = t!.PreferredNode;   // GetTrigger returns null when there is no such trigger
string? node = pin.Node;         // "production-node-1"; null when unpinned or an unclaimed auto-pin
bool auto = pin.IsAutomatic;     // false for a pin you named
bool unpinned = pin.IsNone;</code></pre>
<blockquote class="warn">
<p>값을 무시하면 인스턴스 ID를 정확히 일치해야 합니다. 핀은 데이터베이스의 문자열 콜레이션과 SQL과 비교되므로, 케이스의 값은 다른 노드이며, 케이스 감지된 데이터베이스에서 결코 일치하지 않습니다.</p>
</blockquote>
<h3 id="in-a-scheduling-file">스케줄링 파일에</h3>
<p>배포 특정 스케줄링 파일 핀을 설정할 수 있습니다. JSON (<code>Quartz:Schedule</code> 섹션 <code>appsettings.json</code>, 또는 독립 <code>quartz_jobs.json</code>)에서 일반적인 트리거 필드입니다. <a href="#/quartz-4.x/configuration/json#common-trigger-fields">↗ Common Trigger Fields</a></p>
<pre data-lang="json"><code>{
  "Name": "nightlyReport",
  "JobName": "reportJob",
  "PreferredNode": "production-node-1",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<p><code>quartz_jobs.xml</code>에서 <code>&lt;retry-policy&gt;</code> 및 <code>&lt;job-data-map&gt;</code> 이전에 선택 <code>&lt;preferred-node&gt;</code> 요소입니다.</p>
<pre data-lang="xml"><code>&lt;trigger&gt;
  &lt;cron&gt;
    &lt;name&gt;nightlyReport&lt;/name&gt;
    &lt;job-name&gt;reportJob&lt;/job-name&gt;
    &lt;preferred-node&gt;production-node-1&lt;/preferred-node&gt;
    &lt;cron-expression&gt;0 0 2 * * ?&lt;/cron-expression&gt;
  &lt;/cron&gt;
&lt;/trigger&gt;</code></pre>
<ul>
<li>두 형식은 자동 핀 <code>*</code>을 덧붙입니다. <a href="#/quartz-4.x/tutorial/node-affinity#auto-pin-mode">↗ Auto-pin 모드</a></li>
<li>둘 다 트리거가 부유 할 때 값을 부풀어 놓지 않도록 파일을 다시 읽는 것은 다른 방법을 설정, 실행 그룹을 명확하게.</li>
<li>파일이 읽을 때 예약된 노드 이름은 거부되며 트리거를 naming합니다.</li>
</ul>
<blockquote class="warn">
<p>이 클러스터가 존재하지 않는 노드를 가로 질러서 트리거를 절대 살지 않는 노드에 핀하지 않도록 노드가 실행을 붙이고 핀은 아무것도 없다. 하나의 배포에 속한 파일에 노드를 이름을 지정합니다. 파일에서 <code>*</code>을 사용해서 1개 이상의 파일로 읽습니다.</p>
</blockquote>
<h2 id="auto-pin-mode">Auto-pin 모드</h2>
<p><code>PreferredNode.Auto</code>로:</p>
<ol>
<li>어떤 노드는 트리거를 평소처럼 얻을 수 있습니다.</li>
<li>첫 번째 노드는 <code>PREFERRED_NODE</code>과 <code>PREFERRED_NODE_AUTO</code>를 설정하는 자체 인스턴스 ID를 작성합니다. 쓰기는 인수에서 볼 가치가 비교 및 교환, 그래서 concurrent re-pin 또는 명확한 승리 주장.</li>
<li>노드가 트리거를 취득할 때, 검사를 중지할 때까지.</li>
</ol>
<p>구성 시간에 노드 이름을 알 수 없게 되면 트리거를 원한다.</p>
<p>자동 핀 트리거를 재건하는 것은 자동 선구를 유지합니다.</p>
<pre data-lang="csharp"><code>// The rebuilt trigger is still auto-pinned, so it will still fail over if that node dies
ITrigger rebuilt = trigger.GetTriggerBuilder().WithDescription("updated").Build();</code></pre>
<p>핀은 자체 자동 선명한 깃발을 운반하므로 핀은 다른 트리거로 이동하여 변경되지 않습니다.</p>
<pre data-lang="csharp"><code>// a pin you named; IsAutomatic is false
ITrigger named = trigger.GetTriggerBuilder()
    .WithPreferredNode(PreferredNode.For("node-2"))
    .Build();

// no preference at all
ITrigger unpinned = trigger.GetTriggerBuilder()
    .WithPreferredNode(PreferredNode.None)
    .Build();</code></pre>
<p><code>ITrigger.PreferredNode</code>은 트리거의 나머지처럼 읽기 전용입니다. 그것을 변경하려면 트리거를 다시 구축하고 <code>IScheduler.RescheduleJob</code>로 전달하거나 트리거를 업데이트하십시오. <a href="#/quartz-4.x/tutorial/node-affinity#updating-the-preferred-node-at-runtime">↗ runtime에서 선호하는 노드를 업데이트합니다</a></p>
<h2 id="failover-behavior">Failover 행동</h2>
<p>선호 노드가 검사를 중지하거나 종료할 때:</p>
<ol>
<li><strong>Acquisition.</strong> 체크 인 행이 없거나 마지막 체크 인이 클러스터 체크 인 임계값보다 오래 된 노드는 죽기 때문에 surviving 노드는 클러스터 복구를 기다리지 않고 즉시 핀 트리거를 획득 할 수 있습니다.</li>
<li>실행에 대한 훔치는. 트리거가 여전히 스테이플 노드가 엑소서스와 스왑을 통해 핀을 갖는 노드이므로 비공개 대신 라이브 노드로 이동합니다.</li>
<li><strong>클러스터 복구.</strong> 복구가 노드가 죽은 것을 확인하면 자동 인용 핀이 상태의 행이 삭제되기 전에 자동 핀을 불평하지 않도록 재설정됩니다. 모든 노드는 그에 대해 청구할 수 있으며, 실행 그룹 제한을 존중합니다.</li>
<li>Named pins are keep. 그들은 결코 다시 핀. 다른 노드는 트리거를 실행하고 노드가 아래로; 다시 체크하면 트리거를 다시 걸립니다.</li>
<li>한 번에 깨끗한 폐쇄 카운트 (4.8). 왼쪽을 떼지 않고 닫는 노드는 체크 인 행을 삭제하고 자동 인용 핀을 복구 할 때 자동 재설정합니다. 지정된 핀은 현재 노드에서 모든 노드에 해당되며 임계값이 없으므로, 롤링 재시작시 다른 노드가 노드가 다시 실행될 때까지 실행됩니다. 4.8 이전에는 15초 정도 기다렸다. 그 시간 안에 노드가 다시 돌아옵니다.</li>
</ol>
<h2 id="updating-the-preferred-node-at-runtime">runtime에서 선호하는 노드를 업데이트합니다</h2>
<p>재봉하지 않고 재봉:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode(PreferredNode.For("node-2")));</code></pre>
<p><code>PreferredNode.None</code>을 통과하여 선호도를 지우십시오.</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode(PreferredNode.None));</code></pre>
<h2 id="requirements-and-limitations">요구 사항 및 제한</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">클러스터링</a> 및 안정적인 인스턴스 ID. Affinity는 클러스터 (<code>store.UseClustering()</code>, Clustering)에 안정된 <code>Scheduler:InstanceId</code>에만 적용됩니다. id 세트가 없으면 <code>UseClustering()</code>가 <code>GenerateInstanceId</code>를 켜고, 모든 재시작에 기본 발전기의 ID 변경이 변경되므로 더 이상 존재하는 노드를 저장하는 핀명. 핀명 또는 <code>PreferredNode.Auto</code>을 사용하는 각 노드에 <code>InstanceId</code>를 설정합니다. 생성된 ID 로그 이벤트 <a href="#/quartz-4.x/log-events">4031</a>을 가진 노드는 선언된 트리거가 <code>PreferredNode.For</code>로 핀으로 되며, 최대 5개까지 이름을 붙여 넣습니다.</li>
<li>RAMJobStore는 그것을 무시합니다. 핀은 저장되고 돌려보내지 만 필터링을 결코 막지 않습니다. 단일 노드 인 메모리 스케줄러는 항상 트리거를 실행합니다.</li>
<li><strong>등록하지 않는 노드에 핀이 팅됩니다.</strong> 대상 인스턴스 ID가 결코 체크하지 않은 경우, 트리거는 어디에나 자격이 있습니다. Affinity는 보장이 아니라는 환경입니다. ID의 철자 확인.</li>
<li><strong>라이브하지만 포화 노드는 핀을 유지합니다.</strong> 핀 노드가 올라갈 경우, 실행 그룹은 한계에 있습니다. 트리거는 그 노드를 기다립니다. 실패는 노드 사망에 반응, 바쁘지 않다. <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></li>
<li><strong>트리거 그룹을 거부하는 노드는 핀을 너무 유지한다.</strong> 노드가 살고있는 동안 실행 그룹을 거부하는 노드에 덧붙여서 트리거가 핀과 경로는 <code>WHERE</code> 항목과 노드가 모두 만족하지 않습니다. 노드의 상태 검사는 그룹을 비공개로 보고합니다. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></li>
<li>실패 중에 간결. 노드 죽고 소유권 이동 사이, 빠른 실행 트리거는 1개 이상 생존 노드에서 실행될 수 있습니다.</li>
</ul>
<h2 id="schema">Schema</h2>
<p><code>PREFERRED_NODE</code> 및 <code>PREFERRED_NODE_AUTO</code>는 4.x <code>QRTZ_TRIGGERS</code> 스키마의 일부입니다. 3.x에서 업그레이드하면 <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0">database/migrations/4.0/</a>의 데이터베이스에 대한 스크립트를 적용합니다. 이미 ran 3.19의 선택적인 노드 친화가 있다면, 열은 존재하지 않으며 데이터 마이그레이션이 필요하지 않습니다. 두 버전은 똑같이 핀을 저장합니다. Database Schema 변경을 참조하십시오. <a href="#/database/schema-changes#version-4-0">↗ 버전 4.0</a></p>
`,
  en: `<p>Node affinity controls <strong>which cluster node runs a specific trigger</strong>. Use it when a job keeps in-memory
state between runs, such as a cache or a warmed-up connection, and should keep running on the same node.
Affinity decides <em>where</em> a trigger runs; <a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a> decide <em>how many</em>
threads of a node a category of job may use. The two compose.</p>
<h2 id="concepts">Concepts</h2>
<p>A <strong>preferred node</strong> is an optional property of a <strong>trigger</strong> naming the scheduler instance that should
acquire it. It is per trigger, so for job-level affinity set the same value on all of a job's triggers.</p>
<p><code>ITrigger.PreferredNode</code> is a <code>PreferredNode</code> value:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>PreferredNode.For("node-1")</code></td>
<td>pinned to that scheduler instance id (the node's <code>Scheduler:InstanceId</code>)</td>
</tr>
<tr>
<td><code>PreferredNode.Auto</code></td>
<td><strong>auto-pin</strong>: the first node to fire the trigger claims it</td>
</tr>
<tr>
<td><code>PreferredNode.None</code> (the default)</td>
<td>no preference; standard Quartz behavior</td>
</tr>
</tbody></table>
<p>A preferred node is a <strong>strong preference with automatic failover</strong>, not a hard constraint. Acquisition
skips triggers pinned to <em>live</em> nodes; if the pinned node is not checking in, other nodes take over. See
<a href="#/quartz-4.x/tutorial/node-affinity#failover-behavior">Failover behavior</a>.</p>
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
<td>No affinity (<code>PreferredNode.None</code>, the default)</td>
</tr>
<tr>
<td><code>'*'</code></td>
<td>false</td>
<td>Auto-pin requested, not yet claimed (<code>PreferredNode.Auto</code>)</td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>true</td>
<td>Auto-claimed by <code>node-1</code></td>
</tr>
<tr>
<td><code>'node-1'</code></td>
<td>false</td>
<td>Named pin to <code>node-1</code> (<code>PreferredNode.For("node-1")</code>)</td>
</tr>
</tbody></table>
<p>The node name is stored verbatim and the auto-claim separately, so <strong>no instance id is reserved</strong>: a
node may be called <code>auto:thing</code> or <code>*-west</code>. <code>PreferredNode.For</code> refuses only the protocol's markers
(<code>*</code>, <code>_</code>, <code>null</code>).</p>
<h2 id="setting-the-preferred-node">Setting the preferred node</h2>
<p>Use <code>TriggerBuilder.WithPreferredNode()</code>:</p>
<pre data-lang="csharp"><code>// Pin to a specific node
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode(PreferredNode.For("production-node-1"))
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<pre data-lang="csharp"><code>// Auto-pin: the first node to fire it claims it
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .ForJob(job)
    .WithPreferredNode(PreferredNode.Auto)
    .WithCronSchedule("0 0/5 * * * ?")
    .Build();</code></pre>
<p>Read it back from any <code>ITrigger</code>:</p>
<pre data-lang="csharp"><code>ITrigger? t = await scheduler.GetTrigger(new TriggerKey("myTrigger"));
PreferredNode pin = t!.PreferredNode;   // GetTrigger returns null when there is no such trigger
string? node = pin.Node;         // "production-node-1"; null when unpinned or an unclaimed auto-pin
bool auto = pin.IsAutomatic;     // false for a pin you named
bool unpinned = pin.IsNone;</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The value must match the instance id <strong>exactly</strong>. Pins are compared in SQL with the database's string
collation, so a value differing only in case is a different node, and on a case-sensitive database it
never matches.</p>
</blockquote>
<h3 id="in-a-scheduling-file">In a scheduling file</h3>
<p>A deployment-specific scheduling file can set a pin. In JSON (the <code>Quartz:Schedule</code> section of
<code>appsettings.json</code>, or a standalone <code>quartz_jobs.json</code>) it is a
<a href="#/quartz-4.x/configuration/json#common-trigger-fields">common trigger field</a>:</p>
<pre data-lang="json"><code>{
  "Name": "nightlyReport",
  "JobName": "reportJob",
  "PreferredNode": "production-node-1",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<p>In <code>quartz_jobs.xml</code> it is an optional <code>&lt;preferred-node&gt;</code> element, after <code>&lt;retry-policy&gt;</code> and before
<code>&lt;job-data-map&gt;</code>:</p>
<pre data-lang="xml"><code>&lt;trigger&gt;
  &lt;cron&gt;
    &lt;name&gt;nightlyReport&lt;/name&gt;
    &lt;job-name&gt;reportJob&lt;/job-name&gt;
    &lt;preferred-node&gt;production-node-1&lt;/preferred-node&gt;
    &lt;cron-expression&gt;0 0 2 * * ?&lt;/cron-expression&gt;
  &lt;/cron&gt;
&lt;/trigger&gt;</code></pre>
<ul>
<li>Both formats spell <code>*</code> for <a href="#/quartz-4.x/tutorial/node-affinity#auto-pin-mode">an automatic pin</a>.</li>
<li>Both leave the trigger unpinned when the value is absent, so re-reading a file clears a pin set some
other way, as it clears an execution group.</li>
<li>A reserved node name is refused when the file is read, naming the trigger.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A file naming a node that this cluster does not have pins the trigger to a node that is never live, so
any node fires it and the pin does nothing. Name a node only in a file that belongs to one deployment;
use <code>*</code> in a file read by more than one.</p>
</blockquote>
<h2 id="auto-pin-mode">Auto-pin mode</h2>
<p>With <code>PreferredNode.Auto</code>:</p>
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
<p>The pin carries its own auto-claim flag, so a pin moved to another trigger arrives unchanged:</p>
<pre data-lang="csharp"><code>// a pin you named; IsAutomatic is false
ITrigger named = trigger.GetTriggerBuilder()
    .WithPreferredNode(PreferredNode.For("node-2"))
    .Build();

// no preference at all
ITrigger unpinned = trigger.GetTriggerBuilder()
    .WithPreferredNode(PreferredNode.None)
    .Build();</code></pre>
<p><code>ITrigger.PreferredNode</code> is read-only, like the rest of a trigger. To change it, rebuild the trigger and
pass it to <code>IScheduler.RescheduleJob</code>, or
<a href="#/quartz-4.x/tutorial/node-affinity#updating-the-preferred-node-at-runtime">update the trigger in place</a>.</p>
<h2 id="failover-behavior">Failover behavior</h2>
<p>When the preferred node stops checking in, or shuts down:</p>
<ol>
<li><strong>Acquisition.</strong> A node with no check-in row, or whose last check-in is older than the cluster
check-in threshold, is treated as dead, so surviving nodes can acquire its pinned triggers
immediately, without waiting for cluster recovery.</li>
<li><strong>Steal on fire.</strong> A node that fires a trigger still auto-claimed by a stale node takes the pin over
by compare-and-swap, so affinity moves to a live node instead of bouncing.</li>
<li><strong>Cluster recovery.</strong> When recovery confirms a node dead, its auto-claimed pins are reset to unclaimed
auto-pins before its state row is deleted. Any <em>eligible</em> node can then claim them, respecting
execution group limits.</li>
<li><strong>Named pins are kept.</strong> They are never re-pinned. Other nodes run the trigger while the node is down;
when it checks in again, it takes the trigger back.</li>
<li><strong>A clean shutdown counts at once</strong> (4.8). A node that shuts down with no firing left deletes its
check-in row and resets its auto-claimed pins itself, as recovery would. Its named pins are eligible
on every node from that moment, not after the threshold, so during a rolling restart another node
runs them until the node is back. Before 4.8 they waited about fifteen seconds, and a node back within
that time ran them itself.</li>
</ol>
<h2 id="updating-the-preferred-node-at-runtime">Updating the preferred node at runtime</h2>
<p>Re-pin without rescheduling:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode(PreferredNode.For("node-2")));</code></pre>
<p>Pass <code>PreferredNode.None</code> to clear the preference:</p>
<pre data-lang="csharp"><code>await scheduler.UpdateTriggerDetails(
    new TriggerKey("myTrigger"),
    new TriggerDetailsUpdate().WithPreferredNode(PreferredNode.None));</code></pre>
<h2 id="requirements-and-limitations">Requirements and limitations</h2>
<ul>
<li><strong>Clustering and a stable instance id.</strong> Affinity only applies in a cluster (<code>store.UseClustering()</code>,
see <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a>) with a <em>stable</em> <code>Scheduler:InstanceId</code>. With no id
set, <code>UseClustering()</code> turns <code>GenerateInstanceId</code> on, and the default generator's id changes on every
restart, so a stored pin names a node that no longer exists. Set <code>InstanceId</code> on each node that a pin
names, or use <code>PreferredNode.Auto</code>. A node with a generated id logs event <a href="#/quartz-4.x/log-events"><code>4031</code></a>
at start when declared triggers are pinned with <code>PreferredNode.For</code>, naming up to five of them.</li>
<li><strong>RAMJobStore ignores it.</strong> The pin is stored and returned but never filters acquisition; a single-node
in-memory scheduler always runs the trigger.</li>
<li><strong>Pinned to a node that never registers.</strong> If the target instance id has never checked in, the trigger
is eligible everywhere. Affinity is a preference, not a guarantee; check the id's spelling.</li>
<li><strong>A live but saturated node keeps its pin.</strong> If the pinned node is up but its
<a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> is at its limit, the trigger waits for that node. Failover
reacts to node death, not to busyness.</li>
<li><strong>A node that refuses the trigger's group keeps its pin too.</strong> A trigger pinned to a node whose
<a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">routing</a> refuses its execution group waits
while that node is live: the pin and the route are both <code>WHERE</code> clauses, and no node satisfies both.
That node's health check reports the group as unserved.</li>
<li><strong>Brief spread during failover.</strong> Between a node dying and ownership moving, a fast-firing trigger may
run on more than one surviving node.</li>
</ul>
<h2 id="schema">Schema</h2>
<p><code>PREFERRED_NODE</code> and <code>PREFERRED_NODE_AUTO</code> are part of the 4.x <code>QRTZ_TRIGGERS</code> schema. When upgrading
from 3.x, apply the script for your database in
<a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0"><code>database/migrations/4.0/</code></a>.
If you already ran 3.19's optional node-affinity migration, the columns exist and no data migration is
needed; both versions store pins identically. See
<a href="#/database/schema-changes#version-4-0">Database Schema Changes</a>.</p>
`
})
