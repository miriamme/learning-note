// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/", {
  ko: `<h2 id="why-quartz-net"><code>Quartz.NET</code>을 사용하는 이유</h2>
<p>아래 기능은 모두 Quartz 공식 패키지에서 제공합니다. 별도의 서드파티 패키지를 설치할 필요가 없습니다.</p>
<ul>
<li><a href="#/quartz-4.x/packages/dashboard">대시보드</a>와 <a href="#/quartz-4.x/packages/http-api">HTTP API</a>는 화면 16개와 경로 76개를 제공합니다. 두 기능 모두 접근 권한을 전혀 설정하지 않은 매핑이 있으면 안전을 위해 시작을 거부합니다. <a href="#/quartz-4.x/packages/dashboard#production-hardening">↗ 생산 경화</a></li>
<li>별도 계측 패키지 없이 원격 측정 데이터를 수집합니다. Quartz의 ActivitySource와 Meter에는 작업 관련 스팬 2개, 저장소 관련 스팬 35개, 측정 도구 11개가 있습니다. 작업 실행, 트리거 확보, 클러스터 체크인, 저장소와의 모든 통신을 추적합니다. 자세한 내용은 <a href="#/quartz-4.x/packages/opentelemetry-integration">OpenTelemetry</a>를 참고하세요. 스케줄러 <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">상태 검사</a>는 핵심 패키지에 포함됩니다. <a href="#/quartz-4.x/packages/aspire">Quartz.Aspire</a>는 Aspire 연결 이름으로 영구 저장소를 구성하고 원격 측정과 상태 검사도 설정합니다.</li>
<li>트리밍과 네이티브 AOT를 테스트합니다. Quartz는 <code>IL3050</code> 경고를 발생시키지 않습니다. 풀 리퀘스트마다 검증용 앱을 네이티브 실행 파일로 게시하고 Windows, Linux, macOS에서 실행합니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot">트리밍 및 네이티브 AOT 게시</a>를 참고하세요.</li>
<li>클러스터는 같은 데이터베이스에 연결되는 여러 스케줄러 인스턴스입니다. <code>UseClustering()</code>을 호출하면 노드 간 조정이 활성화됩니다. 행 잠금으로 트리거를 확보하므로 노드를 추가하면 같은 작업을 중복 실행하지 않고 처리량을 늘릴 수 있습니다. 기본적으로 각 실행은 최대 한 번 이루어지며, 복구를 요청했다면 담당 노드가 중단될 때 다시 실행됩니다. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">클러스터링</a>을 참고하세요. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">↗ 복구에 대해 물어</a></li>
<li>동시 실행은 두 가지 방식으로 제한합니다. <code>[DisallowConcurrentExecution]</code>은 같은 작업이 겹쳐 실행되지 않도록 합니다. 실행 그룹은 작업 유형별 한도를 노드마다 적용하거나 저장소를 공유하는 모든 노드에 걸쳐 적용합니다. <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></li>
<li>재시도 정책으로 <code>RetryPolicy.Fixed</code>, <code>Exponential</code>, <code>Explicit</code>를 제공합니다. 트리거에 설정하거나 <code>[RetryPolicy]</code>로 작업 타입에 지정하거나 스케줄러 기본값으로 정할 수 있습니다. 예약한 재시도는 저장되므로 재시작 후에도 유지되고 모든 노드에서 확인할 수 있습니다. 재시도 횟수를 소진하면 리스너, 카운터, 실행 이력에 기록합니다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">실패한 작업 재시도</a>를 참고하세요.</li>
<li>클래스에 선언한 작업을 컴파일러가 검사합니다. <code>[QuartzJob]</code>, <code>[CronTrigger]</code>, <code>[SimpleTrigger]</code>로 작업과 일정을 선언하면 소스 생성기가 등록 코드를 작성합니다. Cron 표현식이나 <code>[JobTimeout]</code>을 해석할 수 없으면 패키지 분석기가 빌드를 실패시킵니다. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">특성으로 작업 선언하기</a>와 <a href="#/quartz-4.x/tutorial/compile-time-checks">컴파일 시점 검사</a>를 참고하세요.</li>
<li><a href="#/quartz-4.x/how-tos/job-continuations">후속 작업</a>은 상위 작업이 끝날 때까지 저장소에서 대기하는 트리거입니다. 상위 작업과 같은 트랜잭션 안에서 실행 가능 상태로 바꾸거나 폐기하므로 장애가 발생해도 연결 관계가 사라지지 않습니다.</li>
<li><code>UseExecutionHistory()</code>를 사용하면 데이터베이스에서 클러스터 전체의 실행 이력을 통합 관리합니다. 데이터베이스에 연결한 대시보드는 스케줄러를 직접 실행하지 않고도 저장된 모든 스케줄러를 표시합니다. <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></li>
</ul>
<p><a href="#/quartz-4.x/comparison">다른 스케줄러와 비교</a>에서는 Hangfire, TickerQ, Wolverine, Coravel과 Quartz를 근거 자료와 함께 비교하며 Quartz가 불리한 경우도 살펴봅니다.</p>
<h2 id="reading-order">읽는 순서</h2>
<ul>
<li><a href="#/quartz-4.x/quick-start">빠른 시작</a> — 패키지를 설치하고 첫 작업을 실행합니다.</li>
<li><a href="#/quartz-4.x/tutorial/">튜토리얼</a> — 첫 스케줄러 구성부터 클러스터링까지 배웁니다.</li>
<li><a href="#/quartz-4.x/how-tos/">실전 활용법</a> — 해결하려는 과제에 맞는 구현 방법을 찾습니다.</li>
<li><a href="#/quartz-4.x/configuration/reference">설정 레퍼런스</a> — 타입 기반 옵션과 기존 형식의 옵션을 모두 확인합니다.</li>
<li><a href="#/quartz-4.x/configuration/json">JSON 설정</a> — 일정 파일 형식을 살펴봅니다.</li>
<li><a href="#/quartz-4.x/cron-expressions">Cron 표현식 레퍼런스</a> — Cron 문법을 확인합니다.</li>
<li><a href="#/quartz-4.x/multi-tenancy">멀티테넌시</a> — 테넌트를 분리하는 세 가지 방법과 각각의 격리 범위를 살펴봅니다.</li>
</ul>
<p>프로덕션 환경에 배포할 때</p>
<ul>
<li><a href="#/quartz-4.x/production-checklist">프로덕션 배포 전 점검</a> — 항목마다 설명 문서가 연결된 체크리스트입니다.</li>
<li><a href="#/quartz-4.x/operations">클러스터 운영</a> — 순차 업그레이드, 장애 조치, 용량 산정, 백업, 상태 검사를 다룹니다.</li>
<li><a href="#/quartz-4.x/db/">데이터베이스 스키마</a> — 테이블에 저장되는 내용과 주요 인덱스를 확인합니다.</li>
<li><a href="#/quartz-4.x/log-events">로그 이벤트</a> — 모든 이벤트 ID와 로그 수준, 메시지 템플릿을 살펴봅니다.</li>
</ul>
<p>3.x에서 이전할 때</p>
<ul>
<li><a href="#/quartz-4.x/migration-guide">마이그레이션 가이드</a> — 3.x에서 변경된 내용과 대응 방법을 확인합니다.</li>
<li><a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">운영 중인 배포 환경 업그레이드</a> — 실제 작업 순서에 따른 절차서입니다.</li>
</ul>
`,
  en: `<h2 id="why-quartz-net">Why Quartz.NET</h2>
<p>All of this ships in Quartz's own packages; none of it needs a third-party package.</p>
<ul>
<li><strong>Dashboard and HTTP API.</strong> Sixteen pages and seventy-six routes —
<a href="#/quartz-4.x/packages/dashboard">dashboard</a>, <a href="#/quartz-4.x/packages/http-api">HTTP API</a>. Both are
<a href="#/quartz-4.x/packages/dashboard#production-hardening">fail-closed</a>: a mapping that authorizes nothing refuses
to start.</li>
<li><strong>Telemetry without an instrumentation package.</strong> Two job spans, thirty-five store spans and eleven
instruments on the <code>Quartz</code> activity source and meter. They cover job execution, trigger acquisition,
cluster check-in and every store round trip — <a href="#/quartz-4.x/packages/opentelemetry-integration">OpenTelemetry</a>.
The scheduler <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">health check</a> is in the core
package. <a href="#/quartz-4.x/packages/aspire">Quartz.Aspire</a> turns an Aspire connection name into a persistent store
with its telemetry and health check.</li>
<li><strong>Trimming and native AOT are tested.</strong> <code>Quartz</code> produces no <code>IL3050</code>. Every pull request publishes a
canary application as a native executable and runs it on Windows, Linux and macOS —
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot">Publishing Trimmed and Native AOT</a>.</li>
<li><strong>A cluster is the same scheduler pointed at one database.</strong> <code>UseClustering()</code> turns coordination on.
A trigger is acquired under a row lock, so a second node adds throughput, not a second firing —
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a>. A firing is at-most-once by default;
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">asking for recovery</a> re-runs it when
its node dies.</li>
<li><strong>Two concurrency limits.</strong> <code>[DisallowConcurrentExecution]</code> stops a job overlapping itself. An
<a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> caps a category of work, per node or across every
node sharing the store.</li>
<li><strong>Retry policies.</strong> <code>RetryPolicy.Fixed</code>, <code>Exponential</code> and <code>Explicit</code>, on a trigger, on a job type with
<code>[RetryPolicy]</code> or as the scheduler's default. A scheduled retry is persisted, survives a restart and is
visible to every node. A policy that runs out is reported to a listener, a
counter and the history — <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a>.</li>
<li><strong>Jobs declared on the class, checked by the compiler.</strong> <code>[QuartzJob]</code>, <code>[CronTrigger]</code> and
<code>[SimpleTrigger]</code> declare a job and its schedules, and a source generator writes the registration. An analyzer in the package
fails the build on a cron expression or <code>[JobTimeout]</code> that does not parse —
<a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">Declaring Jobs with Attributes</a>,
<a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a>.</li>
<li><strong>Continuations.</strong> A continuation is a trigger the store holds until its parent's firing ends. It is
released or discarded inside the parent's own transaction, so a crash cannot lose the link —
<a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a>.</li>
<li><strong>Execution history in the database.</strong> <code>UseExecutionHistory()</code> keeps one history for a cluster
instead of one per node. A dashboard <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">pointed at the database</a>
shows every scheduler in it without running any of them.</li>
</ul>
<p><a href="#/quartz-4.x/comparison">Comparison</a> sets Quartz against Hangfire, TickerQ, Wolverine and Coravel, with sources,
including where Quartz loses.</p>
<h2 id="reading-order">Reading order</h2>
<ul>
<li><a href="#/quartz-4.x/quick-start">Quick Start</a> — install the package and run a first job</li>
<li><a href="#/quartz-4.x/tutorial/">Tutorial</a> — from a first scheduler to clustering</li>
<li><a href="#/quartz-4.x/how-tos/">How To's</a> — one recipe per task</li>
<li><a href="#/quartz-4.x/configuration/reference">Configuration Reference</a> — every option, typed and legacy</li>
<li><a href="#/quartz-4.x/configuration/json">JSON Configuration</a> — the schedule file format</li>
<li><a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> — the cron syntax</li>
<li><a href="#/quartz-4.x/multi-tenancy">Multi-Tenancy</a> — three ways to separate tenants, and what each isolates</li>
</ul>
<p>Going to production:</p>
<ul>
<li><a href="#/quartz-4.x/production-checklist">Before you go live</a> — the checklist, each line linking its page</li>
<li><a href="#/quartz-4.x/operations">Operations</a> — rolling upgrades, failover, sizing, backup, health checks</li>
<li><a href="#/quartz-4.x/db/">Database Schema</a> — what the tables hold and which indexes matter</li>
<li><a href="#/quartz-4.x/log-events">Log Events</a> — every event id, with its level and template</li>
</ul>
<p>Coming from 3.x:</p>
<ul>
<li><a href="#/quartz-4.x/migration-guide">Migration Guide</a> — what changed from 3.x, and what to do about it</li>
<li><a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">Upgrading a running deployment</a> — the ordered runbook</li>
</ul>
`
})
