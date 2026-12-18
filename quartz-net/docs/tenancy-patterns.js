// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/tenancy-patterns", {
  ko: `<p><code>Quartz.NET</code>에는 <code>Tenant</code> 타입이 없으며 하나가 얻지 않습니다. 3개의 분리에서 공존을 구축: 스케줄러, 그룹 및 <code>SCHED_NAME</code>. 생산에 12 개의 임계인이 있고, 글쓰기를 돕기 전에 그들 사이에서 선택하십시오. 기계학은 per-version 가이드에 있습니다:</p>
<ul>
<li>멀티 톤 (Quartz 4.x) <a href="#/quartz-4.x/multi-tenancy">↗ 멀티테넌시</a></li>
<li>멀티 톤 (Quartz 3.x) <a href="#/quartz-3.x/multi-tenancy">↗ 멀티테넌시</a></li>
</ul>
<h2 id="isolation-is-not-authorization-and-partitioning-is-not-isolation">고립은 허가가 아니며, 파티션은 고립이 아닙니다</h2>
<ul>
<li><strong>고립은 인증 및 승인이 아닙니다.</strong> 인증된 사용자들은 여전히 다른 10개의 리소스에 도달 할 수 있습니다. Isolation는 모든 요청에 도달 할 수 있는 리소스를 바인딩하는 10 지연 컨텍스트의 시행 사용입니다.</li>
<li>파티션은 고립되지 않습니다. 열에 10 지연 ID, 키 접두사 또는 그룹 이름은 10ant에 의해 데이터를 배열합니다. 그것은 경계를 통해 코드 독서를 중지하지 않습니다.</li>
<li><strong>고립은 층 당 선택됩니다.</strong> 스케줄러의 질문은 스케줄링 루프, 스레드 풀, 작업 저장소 및 데이터베이스가 공유되고, 전용입니다. 그들은 서로 응답 할 수 있으며, 일반적으로해야 합니다.</li>
</ul>
<h3 id="two-vocabularies-for-the-same-thing">같은 것을 두 개의 어휘</h3>
<p>AWS (실로, 수영장 및 교량) 및 Microsoft (텐시브 모델)는 동일한 모델에 대한 다른 단어를 사용합니다. <a href="https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html">↗ silo, pool and bridge</a> <a href="https://learn.microsoft.com/azure/architecture/guide/multitenant/considerations/tenancy-models">↗ tenancy models</a></p>
<table>
<thead>
<tr>
<th>AWS</th>
<th>Microsoft</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td>Silo</td>
<td>자동화 된 단일 텐션 배포</td>
<td>각 종족이 전용 스택을 가져옵니다.</td>
</tr>
<tr>
<td>Pool</td>
<td>완전히 다국적 배포</td>
<td>모든 10개의 공유 인프라</td>
</tr>
<tr>
<td>브리지</td>
<td>수직 분할 배포</td>
<td>일부 열거, 일부 풀; 보통 프리미엄 층</td>
</tr>
<tr>
<td>Bridge (층 당 승인)</td>
<td>수평으로 분할 된 배포</td>
<td>공유, 10 당 전용 데이터 저장소</td>
</tr>
<tr>
<td>제품정보</td>
<td>Deployment 스탬프</td>
<td>10여 명의 직원을 대상으로 한 시스템의 전체 사본</td>
</tr>
</tbody></table>
<p>세포 또는 우표는 많은 열가, 아무도 붙듭니다. silo는 접근을 경계합니다; 세포는 폭발 반경을 경계합니다. 당신은 다른 없이 하나를 원할 수 있습니다.</p>
<h2 id="how-other-systems-partition-tenants">다른 시스템 파티션 임계인</h2>
<p>거의 모든 시스템에서 tenancy primitive는 naming, 구성 및 액세스 경계, 공정성 경계가 아닙니다. 할당량과 비율 제한은 일반적으로 1 레벨 업 (계좌, 클러스터 또는 프로세스)을 첨부하고, 단결 공정은 종종 유료 계층입니다.</p>
<table>
<thead>
<tr>
<th>시스템 설명</th>
<th>Primitive</th>
<th>Enforced by</th>
<th>Quota가 첨부된 것</th>
<th>런타임에 추가된 텐트?</th>
</tr>
</thead>
<tbody><tr>
<td>Temporal</td>
<td>Namespace</td>
<td>Server</td>
<td>Namespace와 cluster</td>
<td>예, <code>RegisterNamespace</code></td>
</tr>
<tr>
<td>Cadence</td>
<td>도메인</td>
<td>Server</td>
<td>도메인 및 작업 목록</td>
<td>예</td>
</tr>
<tr>
<td>쿠버네티스 <code>CronJob</code></td>
<td>Namespace</td>
<td>API 서버 + RBAC</td>
<td><code>ResourceQuota</code>을 통해 Namespace</td>
<td>예, 1 API 호출</td>
</tr>
<tr>
<td>AWS EventBridge Scheduler</td>
<td>일정 그룹</td>
<td>ARN을 통해 IAM</td>
<td><strong>계정과 지역, 그룹이 아닌</strong></td>
<td>예, <code>CreateScheduleGroup</code></td>
</tr>
<tr>
<td>Azure 튼튼한 기능</td>
<td>작업 허브</td>
<td>관리된 공급자에 저장 naming, 또는 RBAC</td>
<td>Scheduler 리소스를 설명합니다. 허브가 아닙니다.</td>
<td>예, implicitly</td>
</tr>
<tr>
<td>HashiCorp Nomad</td>
<td>Namespace</td>
<td>Server + ACL</td>
<td>Namespace를 설명합니다. quotas는 Enterprise-only입니다.</td>
<td>예</td>
</tr>
<tr>
<td>Google Cloud Scheduler</td>
<td>프로젝트 설명.</td>
<td>IAM</td>
<td>프로젝트 설명.</td>
<td>프로젝트를 만들기에 의해서만</td>
</tr>
<tr>
<td>Hangfire</td>
<td>Queue, 서버, 저장</td>
<td>(주)태영</td>
<td>Server 프로세스</td>
<td>저장 그렇습니다, 큐 세트</td>
</tr>
<tr>
<td>Celery</td>
<td>Queue, 브로커 vhost</td>
<td>브로커</td>
<td><strong>클러스터가 아닌 Worker 프로세스</strong></td>
<td>예, <code>add_consumer</code></td>
</tr>
<tr>
<td>Sidekiq</td>
<td>Queue, Redis 인스턴스</td>
<td>(주)태영</td>
<td>Process, 또는 캡슐</td>
<td>시작에 고정된 Queue</td>
</tr>
<tr>
<td>Airflow</td>
<td>팀, 풀, 큐</td>
<td>풀: 메타데이터 데이터베이스. 팀: API 레이어</td>
<td>Pool, cluster-wide</td>
<td>풀 예를 설명합니다. 팀은 새로운 프로세스를 필요로합니다.</td>
</tr>
<tr>
<td>Quartz (Java)</td>
<td><code>instanceName</code>, 그룹</td>
<td>모든 문에서 <code>SCHED_NAME</code></td>
<td>Scheduler, 그룹이 아닌</td>
<td>예, <code>DirectSchedulerFactory</code></td>
</tr>
</tbody></table>
<h3 id="what-carries-over-to-quartz-net"><code>Quartz.NET</code>에 어떤 운반</h3>
<ul>
<li><strong>제한이 가장 많이 계산되는 곳.</strong> Celery의 <code>rate_limit</code>는 노동자 당, 그래서 4명의 노동자의 맞은편에 10/s입니다 40/s입니다. 에어 플로우의 풀은 클러스터를 가로지르지만, <code>[core] parallelism</code>는 스케줄러에 따라 다릅니다. <code>Quartz.NET</code>의 실행 제한은 기본적으로 노드 당입니다. <code>Quartz.NET</code>가 당신에게 제공하지 않는 것을 볼 수 있습니다. <a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">↗ Quartz.NET이 당신에게 줄 수 없다는 것</a></li>
<li><strong>10개의 디스크를 가진 공유된 파티션은 10개의 경계보다 더 확장합니다.</strong> Temporal은 10개의 종당 명물에 10개의 종당 일체당 작업 쿼리를 추천하고, 약 50개의 종자만 10개의 종당 종당 명물들을 건의합니다. 10 당 그룹은 동일한 무역입니다.</li>
<li><strong>1개의 칸막이 이름의 2명의 사용자는 콜드를 붙입니다.</strong> Azure 튼튼한 기능 앱은 메시지에 대한 작업 허브를 공유하고 갇혀 얻을 수 있습니다. 그래서 Azure derives 앱 이름의 기본 허브 이름. <code>SCHED_NAME</code>과 두 개의 관련 스케줄러는 같은 방식으로 실패합니다.</li>
<li><strong>접두사는 naming을 사고 다른 것도 없다.</strong> Sidekiq 7.0 제거 <code>redis-namespace</code> : 키 접두사는 모든 작업에 비용을 추가하고 별도의 튜닝, 내구성 또는 실패 도메인을 갖지 않았습니다. 각 단자 테이블 접두사는 동일한 모양을 비치하고 있습니다.</li>
<li><strong>인덱스를 떨어뜨리는 명령은 공정하지 않습니다.</strong> SQL Server fetches queues에 Hangfire는 이름 순서에, 그래서 바쁜 <code>acme</code>는 <code>zeta</code>를 starve 수 있습니다. 그것의 per-tenant throttling는 유료 Hangfire 에이스 세트, 제일 노력 및 그것의 저장에 배열됩니다.</li>
<li>Java Quartz에는 공시 안내가 없습니다. 그룹은 그룹에 대한 다른 통화에 대한 다른 통화의 제한이없는 범주이며, 두 번째 스케줄러입니다. 클러스터 전체 잠금이 3개의 노드를 넘어선 것을 끊기 때문에 여러 스케줄러에서 수천 개의 짧은 작업을 나누는 것이 좋습니다.</li>
</ul>
<h2 id="the-axes-that-decide">결정하는 axes</h2>
<p>자주 각이 결정하는 방법에 의해 주문 :</p>
<table>
<thead>
<tr>
<th>축선</th>
<th>자주 묻는 질문</th>
<th>공유를 향해 푸시</th>
<th>Pushes를 전용으로</th>
</tr>
</thead>
<tbody><tr>
<td>온보드 캐비테이션</td>
<td>프로세스가 실행되는 동안 10 개의 표시가 있습니까?</td>
<td>Runtime 도착</td>
<td>배포 시간에 알려진 Tenants</td>
</tr>
<tr>
<td>Tenant 카운트</td>
<td>얼마나 많은, 그리고 어떻게 꼬치?</td>
<td>수백 또는 수천</td>
<td>Tens 또는 몇 개의 고래</td>
</tr>
<tr>
<td>폭발 반경</td>
<td>모든 것을 가지고하는 1개의 나쁜 신중한 비용은 무엇입니까?</td>
<td>Tolerable</td>
<td>불허 할 수 있습니다.</td>
</tr>
<tr>
<td>Noisy neighbours</td>
<td>한 개의 10ant의 작업이 다른 것의 별을 얻을 수 있습니까?</td>
<td>Workloads가 작고 유사합니다.</td>
<td>Workloads가 파열되거나 무거운 것</td>
</tr>
<tr>
<td>Per-tenant quotas와 SLA</td>
<td>다른 보증으로 계층을 판매합니까?</td>
<td>1 층</td>
<td>계약적 제한</td>
</tr>
<tr>
<td>Data residency</td>
<td>10개의 데이터가 어딘가에 특정하거나, 그 자체 키에 있니?</td>
<td>제약이 없습니다.</td>
<td>Regulated 또는 sovereign 데이터</td>
</tr>
<tr>
<td>idle tenant 당 비용</td>
<td>어떤 일정이 없을 때 10년 비용은 무엇입니까?</td>
<td>~zero가 될 수 있습니다.</td>
<td>계약에 의해 수정.</td>
</tr>
<tr>
<td>Customisation</td>
<td>10개가 구성, 달력, 스키마에 다를 수 있습니까?</td>
<td>Uniform</td>
<td>Divergent</td>
</tr>
<tr>
<td>관측 가능성</td>
<td>당신은 "지금 열렬한 X는 무엇입니까?"</td>
<td>그룹 차원이 충분합니다.</td>
<td>자체 대시보드가 필요합니다.</td>
</tr>
</tbody></table>
<h3 id="onboarding-cadence-decides-more-than-anything-else">내장 cadence는 다른 것보다 더 많은 것을 결정합니다</h3>
<p>이 첫 번째를 평가 : 그것은 종종 옵션이 나옵니다. 10 당 그룹으로, onboarding는 트리거를 씁니다. 10대당 스케줄러가 배치에 더 가까이 있습니다. Neither 버전은 redeploy를 필요로 합니다 (공정 실행 동안 10 년을 내장 하 여), 하지만 <code>ScheduleJob</code> 통화 보다 훨씬 더 작업. <a href="#/tenancy-patterns#onboarding-a-tenant-while-the-process-runs">↗ 프로세스가 실행되는 동안 10ant를 내장</a></p>
<h3 id="tenant-count-and-the-shape-of-the-distribution">Tenant count 및 유통의 모양</h3>
<p>10개당 스케줄러는 스케줄링 루프, 실풀, 연결 풀, 클러스터 체크인을 담당하는 영구적인 저장소과 함께 제공됩니다. 프로세스의 스케줄러의 10은 일반적입니다. 수천은 다른 프로그램입니다. AWS는 20개의 종가 관리 가능한 한 수천 명의 부담을 호출합니다.</p>
<p>협곡의 분포를 위해 다리를 사용합니다. 10개 당 그룹과 함께 공유된 스케줄러에 긴 꼬리, 그리고 각 큰 10개에 대한 전용 스케줄러. Microsoft는 수직 분할 배포를 호출, 전용 계층과 함께 종종 더 높은 속도로 판매.</p>
<h3 id="blast-radius-and-noisy-neighbours-are-different-problems">폭발 반경 및 noisy neighbours는 다른 문제입니다</h3>
<table>
<thead>
<tr>
<th>문제 설명</th>
<th>Kind</th>
<th>Remedy</th>
</tr>
</thead>
<tbody><tr>
<td>Noisy neighbours</td>
<td>용량 : 1 개의 10ant는 분산 공유를합니다.</td>
<td>Quotas, throttling, 우선 순위</td>
</tr>
<tr>
<td>폭발 반경</td>
<td>실패: 1개의 tenant의 실패는 다른 사람 아래로 가지고 갑니다</td>
<td>독립 실패 도메인: 셀, 스탬프, 별도의 배포</td>
</tr>
</tbody></table>
<p>오프 피크 시간에 시간 감지되지 않는 작업은 Cron 표현 만 필요로하며 종종 고립 메커니즘보다 저렴합니다. 한 스케줄러가 실행되면 시작에서 두 번 실행되므로 코드가 하나 밖에 없다는 것을 가정합니다.</p>
<h3 id="cost-per-idle-tenant">idle tenant 당 비용</h3>
<p>1 박 작업과 함께 10 %의 시간을 거들입니다. 그룹은 행을 요하는 10가지의 원정. 스케줄러는 일정한 반복을 갖는 데 있어, 자신의 아이들 타이머를 하거나, 풀과 같이 작업하지 않는 것이 아니라, 그 풀을 갖는 것이 좋습니다. 선택하기 전에 기숙사 형의 수에 곱합니다.</p>
<h3 id="observability">관측 가능성</h3>
<ul>
<li>10월 그룹으로, 그룹은 10분의 10분의 10개입니다. 그룹을 만들기 원시적 인 ID, 장식 문자열이 아닙니다. 10일당 스케줄러로, 스케줄러 이름은 차원입니다.</li>
<li>심장병 시계. 10 차원 시간 일과 트리거 이름은 트리거 당 10 당 시리즈입니다. 그들이 백엔드에 도달하기 전에보기에서 이름을 태그를 드롭, 당신이 필요로하지 않는 한.</li>
<li>그룹은 4.x (3.x에는 미터가 없습니다)의 두 가지 버전에서 실행 추적에 태그입니다. Neither 버전은 로깅 범위로 넣습니다. per-tenant log 상관관계를 추가하십시오.</li>
</ul>
<h2 id="mapping-the-axes-onto-quartz-net"><code>Quartz.NET</code>에 axes를 넣는</h2>
<p>세 가지 분리 작곡, 유용한 디자인은 하나 이상의 사용.</p>
<ul>
<li><strong>스케줄러</strong>는 과정에서 가장 강한 경계입니다. 각 작업 저장소, 스레드 풀, 리스너, 플러그인 및 달력을 소유하고, 영구적으로 연결 풀 및 클러스터 체크인을 저장합니다. 10일 당 스케줄러는 실로즈의 보상입니다.</li>
<li>그룹은 <code>JobKey</code>과 <code>TriggerKey</code>의 절반입니다. 논리적인 파티션은, 시행되지 않는 한: 아무것도 터치 그룹 <code>initech</code>에서 그룹 <code>acme</code>에서 작업을 중지. 모든 matcher-taking API (listing, pausing, resuming, deleting) tenant-scoped를 만들고, 이미 실행 추적에 태그입니다. 10개당 그룹은 10개입자에 대한 보상을 받습니다.</li>
<li><strong>SCHED_NAME</strong>은 Quartz 테이블의 기본 키의 첫 번째 열이며, 각 문 필터가 켜집니다. 다른 이름 공유 테이블과 두 개의 스케줄러는 서로의 행을 볼 수 없습니다. 이것은 스키마의 재산, 코드 경로의 아닙니다.</li>
<li>테이블 접두사는 하나의 데이터베이스에 별도의 테이블 세트를 제공합니다. 그것은 백업, 복원 및 권한 결정, 고립되지 않습니다.</li>
</ul>
<h3 id="which-mechanism-exists-on-which-version">어떤 메커니즘이 어떤 버전에 존재한다는 것</h3>
<table>
<thead>
<tr>
<th>메커니즘</th>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td>하나의 프로세스에서 여러 스케줄러</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td>Microsoft DI를 통해 Named 스케줄러</td>
<td>예, <code>AddQuartz(name, …)</code></td>
<td>예, <code>AddQuartz(name, …)</code></td>
</tr>
<tr>
<td>이름에 의해 한 해결 설명.</td>
<td><code>ISchedulerRepository</code></td>
<td>키드 <code>IScheduler</code> 또는 <code>ISchedulerRepository</code></td>
</tr>
<tr>
<td>그룹과 그룹 매커</td>
<td>예, <code>GroupMatcher&lt;T&gt;</code></td>
<td>예, Paged 쿼리 API</td>
</tr>
<tr>
<td><code>SCHED_NAME</code> 줄 별거</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td>Per-scheduler 테이블 접두사</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td>스타트업 스키마 검증</td>
<td>예, <code>PerformSchemaValidation</code>을 기본으로</td>
<td>예, <code>SchemaProvisioning.Validate</code>을 기본으로</td>
</tr>
<tr>
<td>공유 데이터베이스, mis matching 테이블 접두사</td>
<td>없음: 침묵하는, 각 스케줄러는 빈 테이블 세트를 봅니다</td>
<td>예, warns는 두 스케줄러와 접두사 모두를 명망합니다</td>
</tr>
<tr>
<td>그(것)들을 시작하지 않고 열거</td>
<td>No: 저장소 목록 라이브 스케줄러만</td>
<td>예, <code>ISchedulerRegistry.QuerySchedulers()</code></td>
</tr>
<tr>
<td>실행 그룹과 노드 제한</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td>실행 그룹으로 Trigger 그룹</td>
<td>설명합니다: 태그는 각 트리거 명시적으로.</td>
<td>예, <code>UseTriggerGroupWhenUnset()</code></td>
</tr>
<tr>
<td>클러스터 전체 통화 할당량</td>
<td>No</td>
<td>예, <code>ExecutionLimitScope.Cluster</code>을 설명합니다. <code>AcquireTriggersWithinLock</code>가 아닌 대략.</td>
</tr>
<tr>
<td>제한률 (창당 N)</td>
<td>No</td>
<td>노드당, 작업 중개사로 등록 <a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">↗ 제한 비율</a></td>
</tr>
<tr>
<td>Node affinity (persisted, cluster-aware)</td>
<td>예, <code>WithPreferredNode</code></td>
<td>예, <code>WithPreferredNode</code></td>
</tr>
<tr>
<td>Per-scheduler 작업 유형 등록</td>
<td>No : 1 개의 언키드 등록, 첫 번째 승리</td>
<td>예, <code>AddJobType&lt;TJob, TImplementation&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.plugin.*</code>에서 Per-scheduler 플러그인 인스턴스</td>
<td>예, 활성화된 유형의 경우, 등록 된 한</td>
<td>예를 설명합니다. 프로브는 스케줄러에 의해 키워집니다.</td>
</tr>
<tr>
<td>작업의 DI 범위를 준비하는 설명.</td>
<td>Subclass 및 override <code>ConfigureScope</code></td>
<td><code>ConfigureJobScope(…)</code> delegate</td>
</tr>
<tr>
<td>덧붙여도 현재 실행를 읽으십시오</td>
<td>아니오를 설명합니다. 당신의 자신의 <code>AsyncLocal</code>.</td>
<td>예, <code>IJobExecutionContextAccessor</code></td>
</tr>
<tr>
<td>Per-scheduler 상태 검사</td>
<td>No : 기본 스케줄러에 한 체크</td>
<td>스케줄러 당 예, <code>q.AddQuartzHealthChecks()</code></td>
</tr>
<tr>
<td>미터법</td>
<td>No</td>
<td>예</td>
</tr>
<tr>
<td>컨테이너 없이 실행 시간의 10ant onboarding</td>
<td>예, <code>StdSchedulerFactory</code> / <code>DirectSchedulerFactory</code></td>
<td>예, <code>QuartzSchedulerBuilder</code></td>
</tr>
<tr>
<td>애플리케이션의 컨테이너로 실행 시간의 10ant</td>
<td>No</td>
<td>예, <code>ISchedulerRuntime.Add</code> / <code>Remove</code></td>
</tr>
</tbody></table>
<h3 id="choosing">Choosing</h3>
<p>적용된 첫 번째에서 중지:</p>
<ol>
<li><strong>Tenants의 데이터는 물리적으로 분리되어야하며, 특정 장소에서는 특정합니다.</strong> 10개 당 데이터베이스, 그리고 10개 당 일정한, 작업 저장소가 1개의 자료 근원에 묶기 때문에. 이것은 사일로의 내장 비용과 함께 사일로입니다.</li>
<li><strong>몇 개의 열거가 필요하고 나머지는하지 않습니다.</strong> 다리 : 긴 꼬리를 위해 연선 당 그룹과 공유 된 스케줄러와 고립을 샀던 각 10ant의 전용 스케줄러. SaaS의 가장 일반적인 형태, 그리고 3과 4가 명확하게 적용되지 않을 때 기본.</li>
<li><strong>Tenants는 프로세스가 실행되고, 많은 것이 있습니다.</strong> 10개당 그룹 Onboarding는 <code>ScheduleJob</code> 통화이며 등록이 필요없고 재시작하지 않고 행을 초과하는 비용도 없습니다.</li>
<li>Tenants는 배포에서 몇 가지 알려진 구성과 다릅니다. 10 당 10 당 일정에 이름을 붙이고, per-scheduler 옵션과 상태 검사를 포함합니다.</li>
</ol>
<p>모든 임차인과 달리는 일은 그 자체를 위해 아무도 아무도 필요로 할 수 없습니다. 한 일은 각 불에 10만 개의 목록을 읽고 각 종을 실행하거나, 10만에 달하는 것을 읽습니다. 3.x 및 4.x와 같은 작업; 각 10 종족에 한 일을 참조하십시오. <a href="#/quartz-4.x/multi-tenancy#one-job-over-every-tenant">↗ 각 10 종족에 대해 하나의 일</a></p>
<p>그런 다음 데이터베이스를 별도로 결정하십시오.</p>
<ul>
<li>10 당 하나의 <code>SCHED_NAME</code>을 설명하는 것은 보통 충분합니다.</li>
<li>백업 또는 권한이 별도의 테이블을 필요로 하는 경우 10ant 당 테이블 접fix;</li>
<li>데이터가 다른 10ant의 옆에 앉아서는 안되는 경우에만 별도의 데이터베이스.</li>
</ul>
<h2 id="what-quartz-net-does-not-give-you"><code>Quartz.NET</code>이 당신에게 줄 수 없다는 것</h2>
<p>이 적용은 제외되지 않는 한 3.x와 4.x 모두.</p>
<p><strong>Concurrency limits는 그렇지 않으면 노드 당입니다. 3.x에서 유일한 옵션입니다.</strong> 기본적으로 실행 그룹의 실행 카운트는 스케줄러 스레드에서 메모리에 살고있다. 각 노드는 서로 다른 노드가 조정되지 않습니다. 따라서 그룹은 N-node 클러스터를 통해 3×N까지 실행할 수 있습니다. 3.x에서 가장 가까운 대역은 노드가 다운될 때마다 잘못된 노드 수로 노드 수로 캡을 분할한다.</p>
<p>4.x에서 <code>ForGroup("acme", 8, ExecutionLimitScope.Cluster)</code>은 <code>QRTZ_FIRED_TRIGGERS</code>에서 계산되며 클러스터의 예약 ledger가 있습니다. 한계를 알 수 있습니다.</p>
<ul>
<li>천장은 한 번의 인수 라운드에서 보유하지만 <code>nodes − 1</code> (노드당 1 트리거)까지 오버워치 할 수 있습니다. 오버랩을 할 수 있는 잠금없는 취득 경로는 라운드가 단일 트리거를 취득할 때만 촬영됩니다.</li>
<li>닫히지 못합니다: 저장 불에 도달 할 수없는 노드는 무해하지 않는 것보다 아무것도 없습니다.</li>
</ul>
<p><strong>내장된 속도 제한이 없습니다.</strong> 실행 제한 캡 concurrency, 처리하지. 3.x에서 "이 10ant는 작업에 100 일"을 실행하거나 작업 통화로. 4.x에서 작업 미들웨어는 <code>System.Threading.RateLimiting</code> 허용이 무료 때까지 각 시작을 보유 할 수 있으며 노드 당 계산 : 제한 속도를 참조하십시오. <a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">↗ 제한 비율</a></p>
<p><strong>별표 그룹 불; 그것은 큐하지 않습니다.</strong> 제한에 그룹은 인수에 건너 뛰는 트리거를 가지고 있습니다. 그들은 원래 다음 실행 시간을 유지, 그래서 스타브레이션이 불 임계값을 견딜 경우, 그리고 트리거의 불 명령, 한계가 아닌, 발생이 건너 뛰거나 재개 여부 결정. 해당 그룹에 있는 트리거를 갖는 불쾌한 지침을 선택하여 마음속에 닿는</p>
<p><strong>그룹 접두사에 의해 패싱은 나중에 그룹을 추가하지 않습니다.</strong> <code>Quartz.NET</code>은 그룹을 일치하고, 그 숙박 일시 중지; 접두사 란이 일치하지 않은 경우 아무것도 개최 그룹. 파용된 작업 그룹은 두 번째 동굴을 가지고 있습니다 : 3.x의 ADO 저장소은 그들을 주장하지 않으며 4.x는 그들에 대해 주장하지만 나중에 추가 작업에 일시 중지를 부과하지 않습니다. 트리거 그룹에 의해 10 년을 중단.</p>
<p><strong>3.x에서, 작업 유형은 스케줄러에 의해 키가되지 않습니다.</strong> 작업은 타입에 의해 한 컨테이너에서 해결, 스케줄러 키가 없습니다. 한 컨테이너의 두 3.x 스케줄러는 동일한 작업 유형의 다른 구현 또는 수명이있을 수 없습니다. 애플리케이션은 모든 스케줄러가 얻는 것입니다. 4.x는 기본으로 unkeyed 등록을 유지 (<code>AddJob&lt;T&gt;</code>은 <code>TryAdd</code> semantics로 입력), 하지만 <code>AddJobType&lt;TJob, TImplementation&gt;()</code>, <code>AddJobType&lt;TJob&gt;(lifetime)</code> 및 <code>AddJobType&lt;TJob&gt;(factory)</code>는 하나의 스케줄러의 키 아래 등록, 그리고 작업 공장은 먼저 그것을 읽습니다. 한 버전에서, 10 인당 작업 유형은 그룹 전에 긴 흩어져. 파이링에서 그 10종을 읽는 한 가지 작업 유형을 미리 작성하고 당신이 좋아하는 경우 키 <code>Execute</code> 내부에 필요한 것을 해결합니다.</p>
<p><strong>다른 10개의 데이터에 도달하는 일을 멈추지 않습니다.</strong> 그룹은 naming 파티션입니다. <code>Quartz.NET</code>은 파티션을 제공합니다; 고립은 애플리케이션의 작업입니다 : 임계 id는 실행에서 읽고 각 쿼리를 통과합니다.</p>
<p><strong>3.x에서 대쉬보드 인증은 프로세스 당, 모든 또는 아무것도.</strong> 1개의 정책, 1개의 읽기 전용 깃발, 1개의 scheduler 정책 및 스케줄러 이름 요구 체크 없음. 3.x의 10개가 자신의 스케줄러만 도달해야 하는 경우, <code>Quartz.NET</code> 밖에 시행: 10개 당 과정, 또는 스케줄러 이름 경로 세그먼트에 승인되는 중간웨어.</p>
<p>4.x는 각 칭거를 표면에 소유 스케줄러에 붙듭니다. <code>QuartzDashboardOptions.SchedulerAuthorizationPolicy</code>과 <code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code>는 <code>SchedulerResource</code>에 대한 요청에 따라 평가 된 정책으로 스케줄러의 이름을 운반하므로 <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code>는 모든 경로와 페이지를 다룹니다. 호출기는 일정에 할 수 있습니다. 즉, 여전히 프로세스 전체 (대시보드의 읽기 전용 플래그)이므로 "이 열거는 볼 수 있습니다. 즉 한 가지 행동"은 <code>Quartz.NET</code> 버전 밖에있을 수 있습니다.</p>
<p><strong>종료 스케줄러는 시작되지 않습니다.</strong> <code>Standby()</code> / <code>Start()</code> 일시 중지 및 재시작. Shutdown은 터미널입니다. 스케줄러는 다시 시작하고 다른 모든 작업이 던집니다. 같은 이름으로 새로운 스케줄러를 만들 수 있습니다. 4.1 이상, <a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler">ISchedulerRuntime.Restart</a>는 다음과 같습니다. 일정가 등록 된 조리법을 재생하고, 1의 작업을 진행하고 동일한 이름을 밑으로 바꿉니다.</p>
<p><strong>10일은 로그에 도달하지 않습니다.</strong> 작업과 트리거 그룹은 실행 추적에 태그, 그리고 4.x의 미터에, 하지만 버전은 로깅 범위로 넣어. 실행 그룹에서만 수행 한 10 년은 그 신호에 보이지 않습니다. 트리거 그룹을 만드는 데 더 많은 이유입니다.</p>
<h3 id="onboarding-a-tenant-while-the-process-runs">프로세스가 실행되는 동안 10ant를 내장</h3>
<p>10월 1일 그룹으로, 온보드는 새로운 그룹을 위한 정규적인 <code>ScheduleJob</code> 호출입니다.</p>
<p>10일당 스케줄러로 DI 경로가 컨테이너가 구축되면 닫습니다. <code>AddQuartz</code>은 <code>IServiceCollection</code>를 변경하고, 호스팅된 서비스는 시작시 스케줄러를 다시 삽입합니다. 두 버전은 컨테이너 밖에 런타임에 스케줄러를 구축할 수 있습니다. <code>StdSchedulerFactory</code> 또는 <code>DirectSchedulerFactory</code>, <code>QuartzSchedulerBuilder</code>를 통해 4.x, 자체 컨테이너를 생성하고 소유합니다. 스케줄러는이 방법을 구축했습니다.</p>
<ul>
<li>호스팅 서비스 수명을 얻지 못합니다 (당신은 그것을 시작하고 분해);</li>
<li>자체 컨테이너에서 작업이 해결되면 애플리케이션의 일이 아니라 다리를 잡는 작업 공장을 포기하지 않습니다.</li>
<li>시작에 등록 된 상태 검사에 의해 포함되지 않습니다.</li>
</ul>
<p>4.1 <code>ISchedulerRuntime.Add(name, configure)</code>과 함께 모든 세를 수정합니다. 애플리케이션의 서비스, 작업 및 옵션이 해결하는 자체의 컨테이너로 10 년을 구축합니다. 10개의 작업은 일반 응용 구성 요소이며, 호스트가 중지될 때 배출되며, 그 이름의 밑에 등록된 상태 검사는 그것을 찾아냅니다. <code>Remove</code>는 그것을 폐쇄하고 그것을 위해 건설된 모든 것을 풀어 놓습니다. per-version 가이드는 API와 거래 오프를 커버합니다.</p>
<h2 id="anti-patterns">Anti-patterns</h2>
<p><strong>작업 이름에 임차를 넣고 다시 쫓아.</strong> <code>JobKey("nightly-report-acme")</code>은 모든 일을 임의로 필요로 할 때까지 무해한 보인다, 유일한 방법은 모든 키와 분할 문자열을 fetch하는 것입니다. 10대를 위한 열쇠의 그룹 반을 사용하고, 어떤 일을 위한 이름.</p>
<p><strong>수천 명의 참가자 중 한 명의 스케줄러.</strong> 각 스케줄러는 자체 타이머, 스레드 풀, 연결 풀 및 클러스터 체크인에 깨어있는 스케줄링 루프입니다. 그렇지 않으면 10ant가 실행하는 것이 아무것도 없습니다. 20 년 벌금, 천에 심각한 운영 부담. 스케줄러가 아닌 그룹 스케일.</p>
<p><strong>잘못된 테이블 접두사와 공유된 데이터베이스.</strong> DDL 또는 DDL에서 접두사를 derives; 당신은 접두사로 스크립트를 실행한다. 존재하지 않는 테이블에 접두사 포인팅은 시작 (3.x <code>PerformSchemaValidation</code>, 4.x <code>SchemaProvisioning.Validate</code>, 기본적으로 모두)에서 잡혀 있으며 오류는 누락된 테이블을 명명합니다. 존재하고 다른 10ant에 속한 테이블에 접두사 지적은 붙잡지 않습니다: 그것은 정확하고 잘못된 자료에 달합니다. 코드의 임계부 ID에서 접두사를 습득, per-environment 구성에서.</p>
<p>두 개의 관련 스케줄러는 동일한 <code>SCHED_NAME</code> 데이터베이스를 공유합니다. 스키마에 그들은 하나의 클러스터의 두 노드가 있으며, 그들은 서로의 트리거를 취할 것입니다. 중복 이름 체크는 한 컨테이너 내에서만 작동합니다. 프로세스 전반에 걸쳐, 이름을 구별하는 것은 당신까지입니다. 구성 파일에서 다른 사람보다 더 적은 10 id에서 스케줄러 이름을 복사 할 수 있습니다.</p>
<p><strong>각 노드의 한계를 모을 수 있는 것은 각 클러스터의 한계입니다.</strong> 더 보기 그것은 생산에서 실패, 두 번째 노드가 추가 된 후, 여전히 4.x에 기본입니다: 한계는 <code>ExecutionLimitScope.Cluster</code>을 말한다 때 클러스터 전체입니다. <a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">↗ Quartz.NET이 당신에게 줄 수 없다는 것</a></p>
<p><strong>볼 없이 짝지어주는 미터법</strong> 트리거 이름 차원은 트리거 당 트리거 당 시리즈입니다. 데이터의 이전의 Aggregate는 프로세스를 나타낸다.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>멀티 스타일 (Quartz 4.x) : 전체 4.x 기계 <a href="#/quartz-4.x/multi-tenancy">↗ 멀티테넌시</a></li>
<li>멀티 스타일 (Quartz 3.x) : 전체 3.x 기계 <a href="#/quartz-3.x/multi-tenancy">↗ 멀티테넌시</a></li>
<li>모범 사례: 왜 하나의 데이터베이스에서 2 개의 비 클러스터 된 스케줄러를 지적하지 않는 이유 <a href="#/best-practices#one-name-per-cluster-one-id-per-node">↗ 클러스터 당 하나의 이름 노드 당 하나의 ID</a></li>
<li><a href="#/troubleshooting">문제 해결</a></li>
</ul>
`,
  en: `<p>Quartz.NET has no <code>Tenant</code> type and will not get one. You build tenancy from three separations: a
scheduler, a group and a <code>SCHED_NAME</code>. Choose between them before you have twelve tenants in
production and a migration to write. The mechanics are in the per-version guides:</p>
<ul>
<li><a href="#/quartz-4.x/multi-tenancy">Multi-Tenancy (Quartz 4.x)</a></li>
<li><a href="#/quartz-3.x/multi-tenancy">Multi-Tenancy (Quartz 3.x)</a></li>
</ul>
<h2 id="isolation-is-not-authorization-and-partitioning-is-not-isolation">Isolation is not authorization, and partitioning is not isolation</h2>
<ul>
<li><strong>Isolation is not authentication and authorization.</strong> An authenticated, authorized user can still
reach another tenant's resources. Isolation is the enforced use of tenant context to bound which
resources a request can reach at all.</li>
<li><strong>Partitioning is not isolation.</strong> A tenant id in a column, a key prefix or a group name arranges
data by tenant. It does not stop code reading across the boundary.</li>
<li><strong>Isolation is chosen per layer.</strong> For a scheduler the question is which of the scheduling loop,
the thread pool, the job store and the database are shared, and which are dedicated. They can be
answered differently, and usually should be.</li>
</ul>
<h3 id="two-vocabularies-for-the-same-thing">Two vocabularies for the same thing</h3>
<p>AWS (<a href="https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html">silo, pool and bridge</a>)
and Microsoft (<a href="https://learn.microsoft.com/azure/architecture/guide/multitenant/considerations/tenancy-models">tenancy models</a>)
use different words for the same models:</p>
<table>
<thead>
<tr>
<th>AWS</th>
<th>Microsoft</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Silo</td>
<td>Automated single-tenant deployments</td>
<td>Each tenant gets a dedicated stack</td>
</tr>
<tr>
<td>Pool</td>
<td>Fully multitenant deployments</td>
<td>Every tenant shares one set of infrastructure</td>
</tr>
<tr>
<td>Bridge</td>
<td>Vertically partitioned deployments</td>
<td>Some tenants siloed, some pooled; usually a premium tier</td>
</tr>
<tr>
<td>Bridge (applied per layer)</td>
<td>Horizontally partitioned deployments</td>
<td>Shared compute, dedicated data store per tenant</td>
</tr>
<tr>
<td>Cell</td>
<td>Deployment stamp</td>
<td>A whole copy of the system serving a bounded set of tenants</td>
</tr>
</tbody></table>
<p>A cell or stamp holds <strong>many</strong> tenants, not one. A silo bounds <em>access</em>; a cell bounds <em>blast
radius</em>. You can want one without the other.</p>
<h2 id="how-other-systems-partition-tenants">How other systems partition tenants</h2>
<p>In almost every system the tenancy primitive is a naming, configuration and access boundary, not a
fairness boundary. Quotas and rate limits usually attach one level up (the account, the cluster or
the process), and per-tenant fairness is often a paid tier.</p>
<table>
<thead>
<tr>
<th>System</th>
<th>Primitive</th>
<th>Enforced by</th>
<th>Quota attaches to</th>
<th>Tenant added at runtime?</th>
</tr>
</thead>
<tbody><tr>
<td>Temporal</td>
<td>Namespace</td>
<td>Server</td>
<td>Namespace <em>and</em> cluster</td>
<td>Yes, <code>RegisterNamespace</code></td>
</tr>
<tr>
<td>Cadence</td>
<td>Domain</td>
<td>Server</td>
<td>Domain and task list</td>
<td>Yes</td>
</tr>
<tr>
<td>Kubernetes <code>CronJob</code></td>
<td>Namespace</td>
<td>API server + RBAC</td>
<td>Namespace, via <code>ResourceQuota</code></td>
<td>Yes, one API call</td>
</tr>
<tr>
<td>AWS EventBridge Scheduler</td>
<td>Schedule group</td>
<td>IAM, via the ARN</td>
<td><strong>Account and Region, never the group</strong></td>
<td>Yes, <code>CreateScheduleGroup</code></td>
</tr>
<tr>
<td>Azure Durable Functions</td>
<td>Task hub</td>
<td>Storage naming, or RBAC on the managed provider</td>
<td>Scheduler resource, not the hub</td>
<td>Yes, implicitly</td>
</tr>
<tr>
<td>HashiCorp Nomad</td>
<td>Namespace</td>
<td>Server + ACL</td>
<td>Namespace; quotas are Enterprise-only</td>
<td>Yes</td>
</tr>
<tr>
<td>Google Cloud Scheduler</td>
<td>Project</td>
<td>IAM</td>
<td>Project</td>
<td>Only by creating a project</td>
</tr>
<tr>
<td>Hangfire</td>
<td>Queue, server, storage</td>
<td>Convention</td>
<td>Server process</td>
<td>Storage yes, queue set no</td>
</tr>
<tr>
<td>Celery</td>
<td>Queue, broker vhost</td>
<td>Broker</td>
<td><strong>Worker process, not the cluster</strong></td>
<td>Yes, <code>add_consumer</code></td>
</tr>
<tr>
<td>Sidekiq</td>
<td>Queue, Redis instance</td>
<td>Convention</td>
<td>Process, or capsule</td>
<td>Queue set fixed at start</td>
</tr>
<tr>
<td>Airflow</td>
<td>Team, pool, queue</td>
<td>Pools: the metadata database. Teams: the API layer</td>
<td>Pool, cluster-wide</td>
<td>A pool yes; a team needs new processes</td>
</tr>
<tr>
<td>Quartz (Java)</td>
<td><code>instanceName</code>, group</td>
<td><code>SCHED_NAME</code> in every statement</td>
<td>Scheduler, not the group</td>
<td>Yes, <code>DirectSchedulerFactory</code></td>
</tr>
</tbody></table>
<h3 id="what-carries-over-to-quartz-net">What carries over to Quartz.NET</h3>
<ul>
<li><strong>Where a limit is counted matters most.</strong> Celery's <code>rate_limit</code> is per worker, so 10/s across
four workers is 40/s. Airflow's pools hold cluster-wide, but <code>[core] parallelism</code> is per
scheduler. Quartz.NET's execution limits are per node by default; see
<a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">What Quartz.NET does not give you</a>.</li>
<li><strong>A shared partition with a tenant discriminator scales further than a boundary per tenant.</strong>
Temporal recommends a task queue per tenant over a namespace per tenant, and suggests namespaces
per tenant only below about 50 tenants. A group per tenant is the same trade.</li>
<li><strong>Two users of one partition name collide.</strong> Azure Durable Functions apps that share a task hub
compete for messages and can get stuck, so Azure derives the default hub name from the app name.
Two unrelated schedulers with one <code>SCHED_NAME</code> fail the same way.</li>
<li><strong>A prefix buys naming and nothing else.</strong> Sidekiq 7.0 removed <code>redis-namespace</code>: a key prefix
added cost to every operation and gave no separate tuning, durability or failure domain. A
per-tenant table prefix has the same shape.</li>
<li><strong>Ordering that falls out of an index is not fairness.</strong> Hangfire on SQL Server fetches queues in
name order, so a busy <code>acme</code> can starve <code>zeta</code>. Its per-tenant throttling is in the paid Hangfire
Ace set, best-effort, and scoped to its storage.</li>
<li><strong>Java Quartz has no tenancy guidance.</strong> Its groups are categories with no per-group concurrency
limit, and its answer to different concurrency for different jobs is a second scheduler. It
recommends splitting thousands of short jobs across several schedulers because the cluster-wide
lock degrades beyond about three nodes.</li>
</ul>
<h2 id="the-axes-that-decide">The axes that decide</h2>
<p>Ordered roughly by how often each turns out to decide:</p>
<table>
<thead>
<tr>
<th>Axis</th>
<th>Ask yourself</th>
<th>Pushes toward shared</th>
<th>Pushes toward dedicated</th>
</tr>
</thead>
<tbody><tr>
<td>Onboarding cadence</td>
<td>Does a tenant appear while the process runs?</td>
<td>Runtime arrival</td>
<td>Tenants known at deploy time</td>
</tr>
<tr>
<td>Tenant count</td>
<td>How many, and how skewed?</td>
<td>Hundreds or thousands</td>
<td>Tens, or a few whales</td>
</tr>
<tr>
<td>Blast radius</td>
<td>What is the cost of one bad tenant taking everything down?</td>
<td>Tolerable</td>
<td>Unacceptable</td>
</tr>
<tr>
<td>Noisy neighbours</td>
<td>Can one tenant's work starve another's?</td>
<td>Workloads are small and similar</td>
<td>Workloads are bursty or heavy</td>
</tr>
<tr>
<td>Per-tenant quotas and SLAs</td>
<td>Do you sell tiers with different guarantees?</td>
<td>One tier</td>
<td>Contractual per-tenant limits</td>
</tr>
<tr>
<td>Data residency</td>
<td>Must a tenant's data live somewhere specific, or under its own key?</td>
<td>No constraint</td>
<td>Regulated or sovereign data</td>
</tr>
<tr>
<td>Cost per idle tenant</td>
<td>What does a tenant cost when it schedules nothing?</td>
<td>Must be ~zero</td>
<td>Amortised by the contract</td>
</tr>
<tr>
<td>Customisation</td>
<td>Do tenants differ in configuration, calendars, or schema?</td>
<td>Uniform</td>
<td>Divergent</td>
</tr>
<tr>
<td>Observability</td>
<td>Must you answer "what is tenant X doing right now?"</td>
<td>Group dimension is enough</td>
<td>Needs its own dashboards</td>
</tr>
</tbody></table>
<h3 id="onboarding-cadence-decides-more-than-anything-else">Onboarding cadence decides more than anything else</h3>
<p>Evaluate this first: it often rules an option out. With a group per tenant, onboarding is writing a
trigger. With a scheduler per tenant it is closer to a deployment. Neither version needs a
<em>redeploy</em> for it (see
<a href="#/tenancy-patterns#onboarding-a-tenant-while-the-process-runs">Onboarding a tenant while the process runs</a>), but it
is far more work than a <code>ScheduleJob</code> call.</p>
<h3 id="tenant-count-and-the-shape-of-the-distribution">Tenant count, and the shape of the distribution</h3>
<p>A scheduler per tenant costs a scheduling loop, a thread pool and, with a persistent store, a
connection pool and a cluster check-in. Tens of schedulers in a process is ordinary; thousands is a
different program. AWS calls 20 siloed tenants manageable and a thousand a burden to operate.</p>
<p>For a skewed distribution, use the bridge: the long tail on one shared scheduler with a group per
tenant, and a dedicated scheduler for each large tenant. Microsoft calls this a vertically
partitioned deployment, with the dedicated tier often sold at a higher rate.</p>
<h3 id="blast-radius-and-noisy-neighbours-are-different-problems">Blast radius and noisy neighbours are different problems</h3>
<table>
<thead>
<tr>
<th>Problem</th>
<th>Kind</th>
<th>Remedy</th>
</tr>
</thead>
<tbody><tr>
<td>Noisy neighbours</td>
<td>Capacity: one tenant takes a disproportionate share</td>
<td>Quotas, throttling, priorities</td>
</tr>
<tr>
<td>Blast radius</td>
<td>Failure: one tenant's failure takes others down</td>
<td>Independent failure domains: cells, stamps, separate deployments</td>
</tr>
</tbody></table>
<p>Moving work that is not time-sensitive to off-peak hours needs only a cron expression, and is often
cheaper than any isolation mechanism. If you will ever run more than one scheduler, run two from the start,
so no code assumes there is only one.</p>
<h3 id="cost-per-idle-tenant">Cost per idle tenant</h3>
<p>A tenant with one nightly job is idle 99.9% of the time. A tenant that is a group costs a row. A
tenant that is a scheduler costs a scheduling loop that wakes on its own idle timer whether or not
it has work, plus its pools. Multiply by the number of dormant tenants before choosing.</p>
<h3 id="observability">Observability</h3>
<ul>
<li>With a group per tenant, the group is the tenant dimension. Make the group the raw tenant id, not
a decorated string. With a scheduler per tenant, the scheduler name is the dimension.</li>
<li>Watch cardinality. A tenant dimension times job and trigger names is a series per tenant per
trigger. Drop the name tags in a view before they reach the backend, unless you need them.</li>
<li>The group is a tag on execution traces on both versions, and on metrics on 4.x (3.x has no
metrics). Neither version puts it into a logging scope; add per-tenant log correlation yourself.</li>
</ul>
<h2 id="mapping-the-axes-onto-quartz-net">Mapping the axes onto Quartz.NET</h2>
<p>The three separations compose, and useful designs use more than one.</p>
<ul>
<li><strong>The scheduler</strong> is the strongest boundary in the process. Each owns its job store, thread pool,
listeners, plugins and calendars, and with a persistent store its connection pool and cluster
check-in. A scheduler per tenant is siloed compute.</li>
<li><strong>The group</strong> is the group half of every <code>JobKey</code> and <code>TriggerKey</code>. It is a logical partition,
not an enforced one: nothing stops a job in group <code>acme</code> from touching group <code>initech</code>. It makes
every matcher-taking API (listing, pausing, resuming, deleting) tenant-scoped, and it is already
a tag on the execution traces. A group per tenant is pooled compute with a tenant discriminator.</li>
<li><strong><code>SCHED_NAME</code></strong> is the first column of every Quartz table's primary key, and every statement
filters on it. Two schedulers with different names share tables without seeing each other's
rows. This is a property of the schema, not of the code paths.</li>
<li><strong>The table prefix</strong> gives separate table <em>sets</em> in one database. It is a backup, restore and
permissions decision, not an isolation one.</li>
</ul>
<h3 id="which-mechanism-exists-on-which-version">Which mechanism exists on which version</h3>
<table>
<thead>
<tr>
<th>Mechanism</th>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td>Multiple schedulers in one process</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>Named schedulers through Microsoft DI</td>
<td>Yes, <code>AddQuartz(name, …)</code></td>
<td>Yes, <code>AddQuartz(name, …)</code></td>
</tr>
<tr>
<td>Resolving one by name</td>
<td><code>ISchedulerRepository</code></td>
<td>Keyed <code>IScheduler</code>, or <code>ISchedulerRepository</code></td>
</tr>
<tr>
<td>Groups and group matchers</td>
<td>Yes, <code>GroupMatcher&lt;T&gt;</code></td>
<td>Yes, plus the paged query API</td>
</tr>
<tr>
<td><code>SCHED_NAME</code> row separation</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>Per-scheduler table prefix</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>Startup schema validation</td>
<td>Yes, <code>PerformSchemaValidation</code> on by default</td>
<td>Yes, <code>SchemaProvisioning.Validate</code> by default</td>
</tr>
<tr>
<td>Shared database, mismatched table prefix</td>
<td>No: silent, each scheduler sees an empty table set</td>
<td>Yes, warns naming both schedulers and both prefixes</td>
</tr>
<tr>
<td>Listing tenants without starting them</td>
<td>No: the repository lists live schedulers only</td>
<td>Yes, <code>ISchedulerRegistry.QuerySchedulers()</code></td>
</tr>
<tr>
<td>Execution groups and per-node limits</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>Trigger group as the execution group</td>
<td>No: tag every trigger explicitly</td>
<td>Yes, <code>UseTriggerGroupWhenUnset()</code></td>
</tr>
<tr>
<td>Cluster-wide concurrency quota</td>
<td>No</td>
<td>Yes, <code>ExecutionLimitScope.Cluster</code>; approximate unless <code>AcquireTriggersWithinLock</code></td>
</tr>
<tr>
<td>Rate limiting (N per window)</td>
<td>No</td>
<td>Per node, as a <a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">job middleware</a> you register</td>
</tr>
<tr>
<td>Node affinity (persisted, cluster-aware)</td>
<td>Yes, <code>WithPreferredNode</code></td>
<td>Yes, <code>WithPreferredNode</code></td>
</tr>
<tr>
<td>Per-scheduler job type registration</td>
<td>No: one unkeyed registration, first wins</td>
<td>Yes, <code>AddJobType&lt;TJob, TImplementation&gt;()</code></td>
</tr>
<tr>
<td>Per-scheduler plugin instance from <code>quartz.plugin.*</code></td>
<td>Yes for an activated type, no for a registered one</td>
<td>Yes; the probe is keyed by scheduler</td>
</tr>
<tr>
<td>Preparing the job's DI scope</td>
<td>Subclass and override <code>ConfigureScope</code></td>
<td><code>ConfigureJobScope(…)</code> delegate</td>
</tr>
<tr>
<td>Reading the current firing without being handed it</td>
<td>No: your own <code>AsyncLocal</code></td>
<td>Yes, <code>IJobExecutionContextAccessor</code></td>
</tr>
<tr>
<td>Per-scheduler health check</td>
<td>No: one check, on the default scheduler</td>
<td>Yes, <code>q.AddQuartzHealthChecks()</code> per scheduler</td>
</tr>
<tr>
<td>Metrics</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Runtime tenant onboarding without a container</td>
<td>Yes, <code>StdSchedulerFactory</code> / <code>DirectSchedulerFactory</code></td>
<td>Yes, <code>QuartzSchedulerBuilder</code></td>
</tr>
<tr>
<td>Runtime tenant onboarding into the application's container</td>
<td>No</td>
<td>Yes, <code>ISchedulerRuntime.Add</code> / <code>Remove</code></td>
</tr>
</tbody></table>
<h3 id="choosing">Choosing</h3>
<p>Stop at the first that applies:</p>
<ol>
<li><strong>Tenants' data must be physically separate, or in a particular place.</strong> A database per tenant,
and so a scheduler per tenant, because a job store binds to one data source. This is the silo,
with the silo's onboarding cost.</li>
<li><strong>A few tenants need isolation and the rest do not.</strong> The bridge: one shared scheduler with a
group per tenant for the long tail, and a dedicated scheduler for each tenant that bought
isolation. The most common shape for SaaS, and the default when 3 and 4 do not clearly apply.</li>
<li><strong>Tenants arrive while the process runs, and there are many.</strong> A group per tenant. Onboarding is
a <code>ScheduleJob</code> call, with no registration, no restart and no per-tenant cost beyond the rows.</li>
<li><strong>Tenants are few, known at deployment, and differ in configuration.</strong> A named scheduler per
tenant, with per-scheduler options and health checks.</li>
</ol>
<p>Work that is identical for every tenant and runs on one schedule needs none of these for itself. One
job reads the tenant list on each fire and runs every tenant, or dispatches a run per tenant. This
works on 3.x and 4.x alike; see
<a href="#/quartz-4.x/multi-tenancy#one-job-over-every-tenant">One job over every tenant</a>.</p>
<p>Then decide the database separately:</p>
<ul>
<li>one <code>SCHED_NAME</code> per tenant is usually enough;</li>
<li>a table prefix per tenant if backup or permissions need separate tables;</li>
<li>a separate database only if the data must not sit beside another tenant's.</li>
</ul>
<h2 id="what-quartz-net-does-not-give-you">What Quartz.NET does not give you</h2>
<p>These apply to both 3.x and 4.x unless noted.</p>
<p><strong>Concurrency limits are per node unless you say otherwise; on 3.x that is the only option.</strong> By
default an execution group's running count lives in memory on the scheduler thread. Nothing is
persisted and nodes do not coordinate, so a group limited to 3 can run up to 3×N across an N-node
cluster. On 3.x the closest approximation is dividing the cap by the node count, which is wrong
whenever a node is down.</p>
<p>On 4.x, <code>ForGroup("acme", 8, ExecutionLimitScope.Cluster)</code> is counted from <code>QRTZ_FIRED_TRIGGERS</code>,
the cluster's reservation ledger. Know its limits:</p>
<ul>
<li>The ceiling holds within one acquisition round, but can overshoot by up to <code>nodes − 1</code> (one
trigger per node). The lock-free acquisition path that allows the overshoot is taken only when a
round acquires a single trigger.</li>
<li>It fails closed: a node that cannot reach the store fires nothing rather than firing unmetered.</li>
</ul>
<p><strong>There is no built-in rate limiting.</strong> Execution limits cap <em>concurrency</em>, not throughput. On 3.x,
build "this tenant may run 100 jobs an hour" into the job, or into what the job calls. On 4.x, a job
middleware can hold each start until a <code>System.Threading.RateLimiting</code> permit is free, counted per
node: see <a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">Rate limiting</a>.</p>
<p><strong>A starved group misfires; it does not queue.</strong> A group at its limit has its triggers skipped at
acquisition. They keep their original next fire time, so if the starvation outlasts the misfire
threshold they misfire, and the trigger's misfire instruction, not the limit, decides whether the
occurrence is skipped or rescheduled. Choose misfire instructions for triggers in limited groups
with that in mind.</p>
<p><strong>Pausing by group prefix does not catch groups added later.</strong> Quartz.NET records the groups a
prefix <em>matched</em>, and those stay paused; a group that held nothing when the prefix ran was never
matched. Paused <em>job</em> groups have a second caveat: 3.x's ADO store does not persist them, and 4.x
persists them but does not impose the pause on jobs added afterwards. Suspend a tenant by <em>trigger</em>
group.</p>
<p><strong>On 3.x, job types are not keyed by scheduler.</strong> Jobs resolve from the one container by type, with
no scheduler key. Two 3.x schedulers in one container cannot have different implementations or
lifetimes of the same job type: whatever the application registered is what every scheduler gets.
4.x keeps the unkeyed registration as the default (<code>AddJob&lt;T&gt;</code> still registers the type with
<code>TryAdd</code> semantics), but <code>AddJobType&lt;TJob, TImplementation&gt;()</code>, <code>AddJobType&lt;TJob&gt;(lifetime)</code> and
<code>AddJobType&lt;TJob&gt;(factory)</code> register under one scheduler's key, and the job factory reads that key
first. On either version, a job type per tenant stops scaling long before groups do. Prefer one job
type that reads its tenant from the firing and resolves what it needs inside <code>Execute</code>, by key if
you like.</p>
<p><strong>Nothing stops a job reaching another tenant's data.</strong> Groups are a naming partition. Quartz.NET
gives you partitioning; isolation is your application's job: a tenant id read from the firing and
passed through every query.</p>
<p><strong>On 3.x, dashboard authorization is per process, all or nothing.</strong> One policy, one read-only flag,
no per-scheduler policy and no scheduler-name claim check. If 3.x tenants must reach only their own
scheduler, enforce it outside Quartz.NET: a process per tenant, or middleware that authorizes on the
scheduler-name route segment.</p>
<p>4.x holds each caller to its own scheduler on both surfaces.
<code>QuartzDashboardOptions.SchedulerAuthorizationPolicy</code> and
<code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code> name a policy evaluated per request against a
<code>SchedulerResource</code> carrying the scheduler's name, so one
<code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code> covers every route and page. What a caller
may <em>do</em> to the scheduler it reaches is still process-wide (the dashboard's read-only flag), so
"this tenant may look, that one may act" stays outside Quartz.NET on either version.</p>
<p><strong>A shut-down scheduler is not restarted in place.</strong> <code>Standby()</code> / <code>Start()</code> pause and resume.
Shutdown is terminal: the scheduler refuses to start again and every other operation throws. You can
build a <em>new</em> scheduler with the same name. On 4.1 and later,
<a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler"><code>ISchedulerRuntime.Restart</code></a> does that: it
replays the recipe the scheduler was registered with, waits for the outgoing one's jobs, and binds
the result under the same name.</p>
<p><strong>The tenant does not reach your logs by itself.</strong> The job and trigger group are tags on execution
traces, and on 4.x's metrics, but neither version puts them into a logging scope. A tenant carried
only in an <em>execution</em> group is invisible to those signals, which is one more reason to make the
trigger group the tenant.</p>
<h3 id="onboarding-a-tenant-while-the-process-runs">Onboarding a tenant while the process runs</h3>
<p>With a group per tenant, onboarding is an ordinary <code>ScheduleJob</code> call for a new group.</p>
<p>With a scheduler per tenant, the DI path closes once the container is built: <code>AddQuartz</code> changes
<code>IServiceCollection</code>, and the hosted service enumerates schedulers once, at start. Both versions can
still build a scheduler at runtime <em>outside</em> the container: 3.x through <code>StdSchedulerFactory</code> or
<code>DirectSchedulerFactory</code>, 4.x through <code>QuartzSchedulerBuilder</code>, which creates and owns a container of
its own. A scheduler built this way:</p>
<ul>
<li>gets no hosted-service lifetime (you start and dispose it);</li>
<li>resolves its jobs from its own container, not the application's, unless you give it a job
factory that bridges;</li>
<li>is not covered by health checks registered at startup.</li>
</ul>
<p>4.1 fixes all three with <code>ISchedulerRuntime.Add(name, configure)</code>. It builds the tenant into a
container of its own that resolves the application's services, jobs and options from the
application's. The tenant's jobs are ordinary application components, the host drains it when it
stops, and a health check registered under its name finds it. <code>Remove</code> shuts it down and releases
everything built for it. The per-version guides cover the API and the trade-offs.</p>
<h2 id="anti-patterns">Anti-patterns</h2>
<p><strong>Putting the tenant in a job name and parsing it back out.</strong> <code>JobKey("nightly-report-acme")</code> looks
harmless until something needs every job for a tenant, and the only way is to fetch every key and
split strings. Use the group half of the key for the tenant, and the name for what the job <em>is</em>.</p>
<p><strong>One scheduler per tenant at thousands of tenants.</strong> Each scheduler is a scheduling loop that wakes
on its own timer, a thread pool, a connection pool and a cluster check-in, whether or not the tenant
has anything to run. Fine at twenty, a serious operational burden at a thousand. Groups scale where
schedulers do not.</p>
<p><strong>A shared database with a mismatched table prefix.</strong> Nothing derives the prefix from the DDL or the
DDL from the prefix; you run the scripts with the prefix substituted. A prefix pointing at tables
that do not exist is caught at startup (3.x <code>PerformSchemaValidation</code>, 4.x
<code>SchemaProvisioning.Validate</code>, both on by default), and the error names the missing table. A prefix
pointing at tables that <em>do</em> exist and belong to another tenant is not caught: it looks correct and
runs on the wrong data. Derive the prefix from the tenant id in code, not from per-environment
configuration.</p>
<p><strong>Two unrelated schedulers sharing a database with the same <code>SCHED_NAME</code>.</strong> To the schema they are
two nodes of one cluster, and they will take each other's triggers. Duplicate-name checks work only
within one container; across processes, keeping names distinct is up to you. Derive the scheduler
name from the tenant id rather than from a configuration file someone can copy.</p>
<p><strong>Assuming a per-node limit is a per-cluster limit.</strong> See
<a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">above</a>. It fails only in production, after the second node is
added, and it is still the default on 4.x: a limit is cluster-wide only when it says
<code>ExecutionLimitScope.Cluster</code>.</p>
<p><strong>Letting per-tenant metrics multiply without a view.</strong> A tenant dimension times a trigger-name
dimension is a series per tenant per trigger. Aggregate before the data leaves the process.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/multi-tenancy">Multi-Tenancy (Quartz 4.x)</a>: the 4.x mechanics in full</li>
<li><a href="#/quartz-3.x/multi-tenancy">Multi-Tenancy (Quartz 3.x)</a>: the 3.x mechanics in full</li>
<li><a href="#/best-practices#one-name-per-cluster-one-id-per-node">Best Practices</a>: why never to point two
non-clustered schedulers at one database</li>
<li><a href="#/troubleshooting">Troubleshooting</a></li>
</ul>
`
})
