// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/production-checklist", {
  ko: `<p>각 선은 다른 페이지가 설명하는 결정입니다. 링크는 그 페이지에 간다. 어떤 적용을 하지 않는 것을 건너 뛰기: 단일 노드 인 메모리 스케줄러는 스키마 라인을 건너 뛰고, 웹 스택 보안을 가진 노동자.</p>
<h2 id="configuration">설정</h2>
<ol>
<li><p><strong>InstanceName은 설정되고 클러스터의 모든 노드에 동일합니다.</strong> 각 행의 <code>SCHED_NAME</code> 열입니다: 데이터베이스를 공유하는 다른 이름과 두 개의 노드는 클러스터가 아닌 두 개의 스케줄러입니다. 클러스터를 <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#enabling-it">클러스터링</a>합니다.</p>
</li>
<li><p><code>InstanceId</code>은 노드 당 독특하며 노드 친화성을 사용하는 경우 재시작을 통해 안정된 상태입니다. <code>InstanceId</code>이 없는 클러스터화된 노드는 모든 시작에서 하나씩 생성한다: 독특하고 안정적이지 않다. 컨테이너의 경우, 컨테이너에 노드를 묶는 것을 볼 수 있습니다. 노드가 다른 실행 그룹을 봉사한다면, 모든 그룹은 실제 노드가 존재하며, 건강 체크가 켜집니다. <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a> <a href="#/quartz-4.x/operations#naming-a-node-in-a-container">↗ 컨테이너에서 노드 이름 지정하기</a> <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></p>
</li>
<li><p><code>StoreJobDataAsStrings</code>은, 작업 데이터가 문자열이 아닌 무언가를 보유하지 않는 한,. 그것은 저장 된지도 읽기 및 클래스 버전 문제의 무료 - 문자열로 작업 데이터를 저장. <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">↗ 문자열로 작업 데이터를 저장합니다</a></p>
</li>
<li><p><code>MaxConcurrency</code>은 선택한 숫자이며, 데이터베이스가 각 노드를 가로지르는 것을 통해 파생된 숫자는 <strong>10</strong>의 기본으로 남아 있지 않습니다. 클러스터를 섞는 것은 아닙니다. <code>MaxBatchSize</code>를 경계하고 2개의 불멸시를 겪을 때 시작 주의 — <a href="#/quartz-4.x/operations#sizing-a-cluster">↗ 클러스터를 섞는 설명</a></p>
<pre data-lang="text"><code>MaxBatchSize is 25, which is more than the thread pool's MaxConcurrency of 10. Triggers acquired
beyond the number of threads available to run them are held by this node until the pool drains.</code></pre>
</li>
<li><p>연결 풀은 적어도 <code>MaxConcurrency</code> 플러스 3입니다. 스케줄링 루프, misfire 핸들러 및 클러스터 체크 인 각 필요의 연결이 필요합니다. <a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">연결 풀은 스레드 풀 플러스 3입니다</a>.</p>
</li>
<li><p><a href="#/quartz-4.x/operations#commandtimeout">CommandTimeout</a>은 설정된다. 공급자는 기본적으로 30 초이며, 이미 시작된 진술에 적용됩니다. <code>CommandTimeout</code>.</p>
</li>
<li><p><code>WaitForJobsToComplete</code>과 <code>HostOptions.ShutdownTimeout</code>는 가장 긴 일을 적합합니다. 작업보다 짧은 예산을 단축하면 모든 배포에 중간 기쁨을 얻습니다. Shutdown은 예산이 있습니다. <a href="#/quartz-4.x/packages/hosted-services-integration#shutdown-has-a-budget">↗ Shutdown 예산을 가지고</a></p>
</li>
<li><p>모든 작업과 트리거는 당신이 선택한 이름을 가지고 있습니다. 생성 된 이름은 모든 시작에 새로운 행입니다, 그래서 지속적 일정은 성장 유지 — <a href="#/quartz-4.x/packages/microsoft-di-integration#persistent-job-stores">Persistent 작업 저장소</a>.</p>
</li>
</ol>
<h2 id="schema">Schema</h2>
<ol>
<li><code>SchemaProvisioning</code>은 <code>Validate</code>에서 왼쪽, Quartz의 스키마는 당신의 나머지를 적용하는 데 적용됩니다. 테이블 만들기 권한 생산 데이터베이스는 일반적으로 부여하지 않습니다 - schema 만들기. <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">↗ 스키마 생성</a></li>
<li>신선한 설치 스크립트의 드롭 스위치는 이미 데이터가 있는 데이터베이스에 대해 하나씩 실행할 때 <code>0</code>입니다. 그것은 기본적으로 드롭 - <a href="#/quartz-4.x/operations#schema-first-then-nodes">Schema first, then nodes</a>.</li>
<li><strong>3.x에서 업그레이드 : cron 감사가 실행되었습니다. 그 후 4.0 마이그레이션이 적용됩니다.</strong> 마이그레이션은 모든 선택 3.x 하나 - 데이터베이스 Schema Migration을 가지고있는 데이터베이스에 대해 필수입니다. 저장 식 4.x 거부는 트리거의 읽음을 실패, 뿐만 아니라 그것의 실행 — <a href="#/quartz-4.x/migration-guide#before-you-upgrade">업그레이드하기 전에</a>. 전체 순서는 실행 배포를 업그레이드. <a href="#/quartz-4.x/migration-guide#database-schema-migration">↗ Database Schema Migration</a> <a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">↗ 운영 중인 배포 환경 업그레이드</a></li>
<li>목록 및 인수 인덱스는 한 번 스키마가 표시하는 스캔에 충분히 크다 — 인덱스, 그리고 특정의 인수 인덱스. <a href="#/quartz-4.x/db/#indexes-and-the-acquisition-index-in-particular">↗ Indexes 및 특정 인수 지수</a></li>
</ol>
<h2 id="monitor">모니터</h2>
<ol>
<li><code>quartz.job.execution.duration</code>은 수출됩니다. 그 계산은 실행의 수이며, <code>error.type</code>는 실패의 수입니다. - 미터. <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></li>
<li><strong>정기적으로 볼 것으로 예상되는 일에 경고가 있습니다.</strong> 상태 검사는 아무런 치명적인 것은 아닙니다; 빈 일정로 스케줄러는 건강합니다 — 상태 검사 및 조사. <a href="#/quartz-4.x/operations#health-checks-and-probes">↗ 상태 검사와 프로브</a></li>
<li><code>quartz.trigger.misfire</code> 및 <code>quartz.cluster.recovery.trigger</code>는 경고됩니다. 두 카운터는 일반적으로 평평하게 유지됩니다. - 미터. <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></li>
<li>Somebody는 노드 목록 — <code>QueryClusterNodes()</code>, <code>GET /schedulers/{name}/nodes</code> 또는 대쉬보드의 클러스터 페이지 — 클러스터를 읽습니다. <a href="#/quartz-4.x/operations#reading-the-cluster">↗ 클러스터를 읽는 설명</a></li>
<li>name 속성은 뒤쪽에 도달하기 전에보기로 떨어졌다, 작업과 트리거 이름은 경계 세트. 의 각 단호한 트리거 이름은 unbounded cardinality — <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">Metrics</a>입니다.</li>
<li>이벤트는 경고를 기록합니다. Ids는 릴리스의 맞은편에 안정적입니다. 메시지 wording은 아닙니다. <a href="#/quartz-4.x/log-events">로그 이벤트</a>.</li>
<li>경고 3716 및 <code>quartz.jobstore.lock.wait.duration</code> 경고. 작업 저장소 잠금에 블록 노드는 다른 신호가 생성되지 않습니다 - <a href="#/quartz-4.x/log-events">로그 이벤트</a> 및 미터. <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></li>
</ol>
<h2 id="secure">보안</h2>
<ol>
<li><code>MapQuartzHttpApi()</code>은 승인, <code>IncludeStackTraceInProblemDetails</code>가 꺼져 있으며 <code>MaxPageSize</code>는 왼쪽 설정입니다. 요청에서 문자열에 API 이름을 통해 예약된 작업은 — <a href="#/quartz-4.x/packages/http-api#production-hardening">생산 경화</a>.</li>
<li>대시보드는 정책, 읽기 전용 또는 둘 다 뒤에 있습니다. 그 페이지 시작, 대기, 종료, 일시 중지, 재시작, 삭제 및 트리거 - <a href="#/quartz-4.x/packages/dashboard#production-hardening">생산 경화</a>.</li>
<li>비밀은 <code>JobDataMap</code>에 없습니다. 데이터베이스에서 지속되고 읽기가 가능하며 API 및 대시보드에 모든 목록에서 작업 데이터를 작고 끈적한 상태로 유지하며 비밀을 해방합니다. <a href="#/best-practices#keep-job-data-small-string-safe-and-free-of-secrets">↗ 작업 데이터를 작은, string-safe 및 비밀의 무료 유지</a></li>
</ol>
<h2 id="rehearse">Rehearse</h2>
<ol>
<li>일정은 시간대에 멈춰서 실행되며, 일광 절약 전환을 통해 한 번에 횡단합니다. 이 스케줄러가 필요 없으며 microseconds가 필요 없습니다. - 레벨 0 : 일정, 스케줄러가 없으며 낮잠 절약 전환을 교차하지 않습니다. <a href="#/quartz-4.x/tutorial/testing#level-0-schedules-with-no-scheduler">↗ 레벨 0 : 스케줄러가없는 일정</a> <a href="#/quartz-4.x/tutorial/testing#crossing-a-daylight-saving-transition">↗ 일광 절약 전환을 교차하는 설명</a></li>
<li><strong>실패한 사람은 재발견되었습니다.</strong> 노드 중 작업 죽이고 복구를보고 작업을 두 번 실행하지 않았다 (작업의 속성, 스케줄러의 아닙니다) - <a href="#/quartz-4.x/operations#when-a-peer-takes-over">동료가 넘을 때</a> 작업이 한 번 이상 실행됩니다. <a href="#/best-practices#assume-the-job-will-run-more-than-once">↗ 작업이 한 번 이상 실행되도록</a></li>
<li>한 복원은 복사본에 다시 중단되어 백업 시간에 비행하는 작업을 수행하는 것을 볼 수 있습니다. <a href="#/quartz-4.x/operations#backup-and-restore">백업 및 복원</a>.</li>
<li><strong>잠금을 유지하면서 멸망하는 노드는 살아남았습니다.</strong> 노드의 네트워크는 죽이는 다른 테스트입니다: 단지 첫번째는 잠금을 떠난다 — Gone는 연결에 의해 자물쇠 Held. <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">↗ Gone이 연결에 의해 잠금을 해제합니다</a></li>
</ol>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/operations">클러스터 운영</a> — 이 목록의 일 2 반</li>
<li>모범 사례 — 위의 대부분의 선 뒤에 결정 <a href="#/best-practices">↗ 권장 사항</a></li>
<li><a href="#/troubleshooting">문제 해결</a> — 그들 중 하나가 놓칠 때</li>
</ul>
`,
  en: `<p>Each line is a decision another page explains; the link goes to that page. Skip what does not apply: a
single-node in-memory scheduler can skip the schema lines, and a worker with no web stack the security
ones.</p>
<h2 id="configuration">Configuration</h2>
<ol>
<li><p><strong><code>InstanceName</code> is set, and the same on every node of the cluster.</strong> It is the <code>SCHED_NAME</code> column
of every row: two nodes with different names sharing a database are two schedulers, not one cluster —
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#enabling-it">Clustering</a>.</p>
</li>
<li><p><strong><code>InstanceId</code> is unique per node</strong>, and stable across restarts if you use
<a href="#/quartz-4.x/tutorial/node-affinity">node affinity</a>. A clustered node with no <code>InstanceId</code> generates one at every
start: unique, not stable. For containers, see
<a href="#/quartz-4.x/operations#naming-a-node-in-a-container">Naming a node in a container</a>. If nodes
<a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">serve different execution groups</a>,
every group in use has a live node that serves it, and the health check is on.</p>
</li>
<li><p><strong><code>StoreJobDataAsStrings</code> is on</strong>, unless your job data holds something that is not a string. It keeps
a stored map readable and free of class-versioning problems —
<a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">Storing job data as strings</a>.</p>
</li>
<li><p><strong><code>MaxConcurrency</code> is a number you chose</strong>, derived from what the database can serve across every node,
not left at the default of <strong>10</strong> — <a href="#/quartz-4.x/operations#sizing-a-cluster">Sizing a cluster</a>. It bounds
<code>MaxBatchSize</code>, and startup warns when the two disagree:</p>
<pre data-lang="text"><code>MaxBatchSize is 25, which is more than the thread pool's MaxConcurrency of 10. Triggers acquired
beyond the number of threads available to run them are held by this node until the pool drains.</code></pre>
</li>
<li><p><strong>The connection pool is at least <code>MaxConcurrency</code> plus three.</strong> The scheduling loop, the misfire handler
and the cluster check-in each need a connection of their own —
<a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">The connection pool is the thread pool plus three</a>.</p>
</li>
<li><p><strong><code>CommandTimeout</code> is set.</strong> The provider default is usually thirty seconds and applies to a statement
that has already started — <a href="#/quartz-4.x/operations#commandtimeout">CommandTimeout</a>.</p>
</li>
<li><p><strong><code>WaitForJobsToComplete</code> and <code>HostOptions.ShutdownTimeout</code> fit your longest job.</strong> A shutdown budget
shorter than the job kills it mid-flight on every deploy —
<a href="#/quartz-4.x/packages/hosted-services-integration#shutdown-has-a-budget">Shutdown has a budget</a>.</p>
</li>
<li><p><strong>Every job and trigger has a name you chose.</strong> A generated name is a new row on every start, so a
persistent schedule keeps growing —
<a href="#/quartz-4.x/packages/microsoft-di-integration#persistent-job-stores">Persistent job stores</a>.</p>
</li>
</ol>
<h2 id="schema">Schema</h2>
<ol>
<li><strong><code>SchemaProvisioning</code> is left at <code>Validate</code></strong>, and Quartz's schema is applied by whatever applies the
rest of yours. Creating tables needs a permission production databases usually do not grant —
<a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">Creating the schema</a>.</li>
<li><strong>The fresh-install script's drop switch is <code>0</code></strong> when you run one against a database that already
has data. It defaults to <em>drop</em> — <a href="#/quartz-4.x/operations#schema-first-then-nodes">Schema first, then nodes</a>.</li>
<li><strong>Upgrading from 3.x: the cron audit was run, then the 4.0 migration was applied.</strong> The migration is
mandatory even for a database that took every optional 3.x one —
<a href="#/quartz-4.x/migration-guide#database-schema-migration">Database Schema Migration</a>. A stored expression 4.x
rejects fails the <em>read</em> of the trigger, not only its firing —
<a href="#/quartz-4.x/migration-guide#before-you-upgrade">Before you upgrade</a>. The full sequence is
<a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">Upgrading a running deployment</a>.</li>
<li><strong>The listing and acquisition indexes are present</strong> once the schema is large enough for a scan to
show — <a href="#/quartz-4.x/db/#indexes-and-the-acquisition-index-in-particular">Indexes, and the acquisition index in particular</a>.</li>
</ol>
<h2 id="monitor">Monitor</h2>
<ol>
<li><strong><code>quartz.job.execution.duration</code> is exported.</strong> Its <em>count</em> is the number of executions, and the part
tagged <code>error.type</code> is the number of failures — <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">Metrics</a>.</li>
<li><strong>There is an alert on a job you expect to see regularly.</strong> The health check does not assert that
anything is firing; a scheduler with an empty schedule is healthy —
<a href="#/quartz-4.x/operations#health-checks-and-probes">Health checks and probes</a>.</li>
<li><strong><code>quartz.trigger.misfire</code> and <code>quartz.cluster.recovery.trigger</code> are alerted on.</strong> Both counters
normally stay flat — <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">Metrics</a>.</li>
<li><strong>Somebody watches the node listing</strong> — <code>QueryClusterNodes()</code>, <code>GET /schedulers/{name}/nodes</code>, or the
dashboard's Cluster page — <a href="#/quartz-4.x/operations#reading-the-cluster">Reading the cluster</a>.</li>
<li><strong>The name attributes are dropped in a view</strong> before they reach the backend, unless job and trigger
names are a bounded set. A per-tenant trigger name is unbounded cardinality —
<a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">Metrics</a>.</li>
<li><strong>The event ids you alert on are written down.</strong> Ids are stable across releases; message wording is
not — <a href="#/quartz-4.x/log-events">Log Events</a>.</li>
<li><strong>Warning 3716 and <code>quartz.jobstore.lock.wait.duration</code> are alerted on.</strong> A node blocked on the job
store lock produces no other signal — <a href="#/quartz-4.x/log-events">Log Events</a> and
<a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">Metrics</a>.</li>
</ol>
<h2 id="secure">Secure</h2>
<ol>
<li><strong><code>MapQuartzHttpApi()</code> states its authorization</strong>, <code>IncludeStackTraceInProblemDetails</code> is off, and
<code>MaxPageSize</code> is left set. A job scheduled through the API names its type in a string from the
request — <a href="#/quartz-4.x/packages/http-api#production-hardening">Production hardening</a>.</li>
<li><strong>The dashboard is behind a policy, read-only, or both.</strong> Its pages start, stand by, shut down, pause,
resume, delete and trigger — <a href="#/quartz-4.x/packages/dashboard#production-hardening">Production hardening</a>.</li>
<li><strong>No secrets are in a <code>JobDataMap</code>.</strong> It is persisted, readable in the database, and on every listing
the API and the dashboard serve —
<a href="#/best-practices#keep-job-data-small-string-safe-and-free-of-secrets">Keep job data small, string-safe and free of secrets</a>.</li>
</ol>
<h2 id="rehearse">Rehearse</h2>
<ol>
<li><strong>The schedules are asserted</strong> in the time zone they will run in, and across a daylight-saving
transition if they cross one. This needs no scheduler and takes microseconds —
<a href="#/quartz-4.x/tutorial/testing#level-0-schedules-with-no-scheduler">Level 0: schedules, with no scheduler</a> and
<a href="#/quartz-4.x/tutorial/testing#crossing-a-daylight-saving-transition">Crossing a daylight-saving transition</a>.</li>
<li><strong>One failover has been rehearsed.</strong> Kill a node mid-job, watch the recovery, and confirm the work did
not run twice (a property of your job, not of the scheduler) —
<a href="#/quartz-4.x/operations#when-a-peer-takes-over">When a peer takes over</a> and
<a href="#/best-practices#assume-the-job-will-run-more-than-once">Assume the job will run more than once</a>.</li>
<li><strong>One restore has been rehearsed on a copy</strong>, to see what a restore does to work that was in flight
at backup time — <a href="#/quartz-4.x/operations#backup-and-restore">Backup and restore</a>.</li>
<li><strong>A node that vanishes while holding the lock has been survived.</strong> Cutting a node's network is a
different test from killing it: only the first leaves the lock held —
<a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</a>.</li>
</ol>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/operations">Operating a Cluster</a> — the day-two half of this list</li>
<li><a href="#/best-practices">Best Practices</a> — the decisions behind most of the lines above</li>
<li><a href="#/troubleshooting">Troubleshooting</a> — for when one of them was missed</li>
</ul>
`
})
