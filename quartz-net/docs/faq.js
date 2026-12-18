// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/faq", {
  ko: `<h2 id="faq">자주 묻는 질문</h2>
<blockquote>
<p><strong>TIP</strong> 문제? 일반적인 문제 및 솔루션에 대한 문제 해결 가이드를 확인하십시오. <a href="#/troubleshooting">↗ 문제 해결</a></p>
</blockquote>
<h2 id="general-questions">일반적인 질문 설명</h2>
<h2 id="what-is-quartz">Quartz이란</h2>
<p>Quartz은 작업 스케줄러입니다. (또는 통보) 다른 소프트웨어 구성 요소를 실행하는 시스템. 그것은 거의 다른 소프트웨어와 함께 사용할 수 있습니다.</p>
<ul>
<li>그것은 경량이며, 기본 요구에 약간의 설정이 필요합니다.</li>
<li>그것은 몇몇 사용법 작풍, 혼자 또는 결합해, 그래서 당신의 부호는 당신의 프로젝트를 적응시키는 모양을 가지고 갈 수 있습니다.</li>
<li>잘못된 관행이며, 재시작을 통해 예약된 구인을 확인할 수 있습니다.</li>
<li>시스템 프로세스를 실행하는 경우 애플리케이션의 비즈니스 프로세스를 구동할 수 있습니다.</li>
</ul>
<h2 id="what-is-quartz-from-a-software-component-view">Quartz은 무엇입니까?</h2>
<p>Quartz는 모든 핵심 기능을 포함하는 작은 라이브러리 (<code>.dll</code>)입니다.</p>
<ul>
<li>메인 API는 스케줄러 인터페이스입니다: 일정 및 일정 작업; 시작, 중지 및 스케줄러를 일시 중지.</li>
<li>실행할 컴포넌트는 작업 인터페이스와 실행 방법을 구현해야 합니다.</li>
<li>실행 시간이 트리거 리스너 또는 작업 리스너 인터페이스를 구현할 때 알림을 원할 수 있는 구성 요소.</li>
</ul>
<p>스케줄러는 자신의 애플리케이션 내에서 실행할 수 있으며, 원격 인터페이스를 가진 독립 애플리케이션입니다.</p>
<h2 id="why-not-just-use-system-timers-timer">왜 그냥 System.Timers.Timer를 사용 하지?</h2>
<p><code>System.Timers.Timer</code>은 .NET의 내장 타이머입니다. Quartz와 비교:</p>
<ul>
<li>타이머에는 아무 persistence도 없습니다.</li>
<li>Timers Schedule inflexibly: 시작 시간과 반복 간격, 하루 날짜 또는 시간에 근거하지 않는.</li>
<li>타이머에는 통화 제한이 없습니다. 각 <code>Elapsed</code> 콜백은 .NET 스레드 풀에서 실행되며, 다음 번의 간격을 초과하는 실행됩니다.</li>
<li>Timers는 관리가 없습니다. 이름에 의해 작업을 기억하고 정리하고 찾아내는 것은 당신에게 달려 있습니다.</li>
</ul>
<p>간단한 애플리케이션을 위해 이러한 문제가되지 않을 수 있으며 <code>Quartz.NET</code>은 올바른 선택이 될 수 없습니다.</p>
<h2 id="miscellaneous-questions">Miscellaneous 질문</h2>
<h2 id="how-many-jobs-is-quartz-capable-of-running">몇 가지 작업이 실행 가능한 Quartz는?</h2>
<p>이 요인에 따라 달라집니다.</p>
<p>작업 저장소의 공간에 의해 몇 가지 저장이 제한 될 수 있습니다: RAM <code>RAMJobStore</code>, ADO.NET 저장소에 대한 디스크.</p>
<ul>
<li>RAM 기반 저장소은 1000x에 대해 훨씬 빠릅니다. ADO.NET 저장소보다는 디스크보다 RAM이 적습니다.</li>
<li>ADO.NET 저장소의 속도는 데이터베이스 연결, 데이터베이스 시스템 및 데이터베이스 하드웨어에 거의 완전히 의존합니다. Quartz 자체는 매우 작은 처리; 거의 모든 시간은 데이터베이스에 보냈다. <a href="#/faq#how-do-i-improve-the-performance-of-adojobstore">AdoJobStore의 성능을 어떻게 개선합니까?</a></li>
</ul>
<p>한 번에 실행할 수 있는 방법은 스레드 풀 최대 통화(기본 10)에 의해 제한됩니다. 최대 5개의 작업이 한 번에 실행됩니다.</p>
<ul>
<li>기본 풀은 .NET 스레드 풀을 통해 허용 수, 전용 스레드의 세트. 작업 차단 여전히 그것을 별; 참조 최대 concurrency는 허용 수입니다. <a href="#/best-practices#max-concurrency-is-a-permit-count-not-a-thread-count">↗ 최대 통화는 허용 수, 스레드 수 없습니다</a></li>
<li>리스너의 처리 시간은 각 작업의 실행 시간에 더해집니다. <code>TriggerListener</code>, <code>JobListener</code>, <code>SchedulerListener</code>를 등록할 때는 전역 리스너보다 특정 대상에 한정된 리스너를 사용하고 비용이 큰 작업은 피하세요. 이력 플러그인을 비롯한 많은 플러그인도 리스너입니다.</li>
<li>긴 실행 또는 CPU 집중 작업 제한 몇 번에 실행하고 주어진 시간에.</li>
</ul>
<p>한 인스턴스가 충분하지 않다면, 다른 기계에서 여러 Quartz 인스턴스를로드합니다. 각 작업은 공유 데이터베이스에서 먼저 보존 된 작업을 실행하고, 신속하게 트리거가 필요 발포로.</p>
<p>스케일: 일부 Quartz (Java) 설치는 수천 개의 작업를 관리하고 공격을하고 부하 균형없이 모든 순간에 작업의 수십을 실행합니다.</p>
<h2 id="questions-about-jobs">작업에 대한 질문 설명</h2>
<h2 id="how-can-i-control-the-instantiation-of-jobs">어떻게 작업의 순간을 제어 할 수 있습니까?</h2>
<p><code>IJobFactory</code> (<code>Quartz.Spi.IJobFactory</code> Quartz 3.x, Quartz 4.x의 <code>Quartz.Extensibility.IJobFactory</code>)를 구현하고 스케줄러를 사용하여 사용하도록하십시오.</p>
<table>
<thead>
<tr>
<th>버전</th>
<th>어떻게</th>
</tr>
</thead>
<tbody><tr>
<td>3.x</td>
<td><code>IScheduler.JobFactory</code> 속성에 할당하거나 <code>quartz.scheduler.jobFactory.type</code> 키의 유형 이름을 지정하십시오.</td>
</tr>
<tr>
<td>4.x</td>
<td><code>UseJobFactory&lt;MyJobFactory&gt;()</code> 또는 <code>UseJobFactory(new MyJobFactory())</code>는 빌더에; <code>quartz.scheduler.jobFactory.type</code> 키는 여전히 작동합니다. 스케줄러에는 <code>JobFactory</code> 속성이 없습니다.</td>
</tr>
</tbody></table>
<p>두 버전에서 Microsoft Dependency 주입 통합은 그것의 자신의 일 공장을 설치합니다. 생성기 주입을 작업으로 위해, 당신은 하나를 작성할 필요가 없습니다.</p>
<h2 id="how-do-i-keep-a-job-from-being-removed-after-it-completes">어떻게 완료 후 제거 된 작업이 어떻게 유지합니까?</h2>
<p><code>JobBuilder.Create&lt;MyJob&gt;().StoreDurably()</code>로 빌드하십시오. Quartz는 트리거가 그것을 언급하지 않고 "오판"이되면 작업을 삭제하지 않습니다. <code>IJobDetail.Durable</code>는 플래그를보고; 세부 사항이 내장되면 설정됩니다.</p>
<h2 id="how-do-i-keep-a-job-from-firing-concurrently">나는 동시에서 일을 유지합니까?</h2>
<ul>
<li><code>Quartz.NET</code> 2.x, 3.x 및 4.x : <code>IJob</code>을 구현하고 <code>[DisallowConcurrentExecution]</code>로 작업 클래스를 장식합니다. <code>DisallowConcurrentExecutionAttribute</code>에 대한 API 문서를 참조하십시오.</li>
<li><strong>Quartz.NET 1.x:</strong> <code>IJob</code> 대신 <code>IStatefulJob</code>을 구현합니다. <code>IStatefulJob</code>의 API 문서를 참조하십시오.</li>
</ul>
<p>클러스터화된 지속성으로 각 노드의 속성을 저장합니다. in-memory 저장소과 노드는 아무것도 공유하므로, 각 작업은 동시에 실행할 수 있습니다. 4.3 이후 트리거는 대신 결정할 수 있으며, 오버랩 정책이 있습니다. <a href="#/best-practices#disallowconcurrentexecution-bounds-one-job-key">↗ DisallowConcurrentExecution을 하나의 작업 키에 바인딩합니다</a> <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></p>
<h2 id="how-do-i-stop-a-job-that-is-currently-executing">현재 실행중인 작업은 어떻게 중지합니까?</h2>
<p>Quartz 1.x와 2.x : <code>Quartz.IInterruptableJob</code> 인터페이스와 <code>IScheduler.Interrupt(string, string)</code> 방법을 참조하십시오.</p>
<p>Quartz 3.x 및 4.x : 일정을 중단하도록 요청하십시오.</p>
<ul>
<li><code>IScheduler.Interrupt(jobKey)</code>은 모든 작업을 중단합니다.</li>
<li>실행 인스턴스 ID에 의해 하나의 실행 : 4.x의 <code>InterruptFireInstance(id)</code>, 3.x의 <code>Interrupt(string)</code> 과부하.</li>
<li>4.x에서 <code>IScheduler.QueryFireInstances(new FireInstanceQuery())</code>과 함께 선택할 수 있는 실행을 나열합니다. 지속 가능한 작업 저장소를 사용하면 노드가 실행을 중단 할 수 있지만 전체 클러스터를 볼 수 있습니다.</li>
</ul>
<p>토큰을 취소하면, 작업이 공동 작업해야 합니다. <code>IJobExecutionContext.CancellationToken.IsCancellationRequested</code>을 확인하거나, 토큰을 기다리는 것을 확인하고, 취소가 요청될 때 초기 수익이 반환됩니다. 4.x에서 토큰은 <code>Execute</code>의 매개 변수이므로, 기본적으로 전달합니다.</p>
<h2 id="how-does-a-job-know-it-is-running-for-the-first-time">작업은 처음에 실행되는 것을 알고 있습니까?</h2>
<table>
<thead>
<tr>
<th>체크</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>context.PreviousFireTimeUtc is null</code></td>
<td>이 트리거가 전에 실행을 앓지 않았습니다.</td>
</tr>
<tr>
<td><code>IExecutionHistoryStore.GetJobRunStatus(schedulerName, jobKey)</code> 반환 <code>null</code> (4.4)</td>
<td>이 작업의 실행이 기록되지 않습니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>PreviousFireTimeUtc</code>는 트리거에 속합니다. 작업의 또 다른 트리거와 <code>TriggerJob</code> 실행는 <code>null</code>에서 시작합니다.</li>
<li><code>ScheduleJob</code> 교체 같은 키에 트리거를 유지, 그래서 다시 응용 시작 <code>AddTrigger</code> 또는 <code>ScheduleJob</code> 등록을 persistent 저장소 (4.6). <code>RescheduleJob</code> 새로운 트리거는하지 않습니다.</li>
<li>실행 상태는 실행 역사를 필요로한다. 실행은 종료 될 때 기록됩니다, 그래서 <code>JobRunStatus.RunCount</code>은이 것의 앞에 실행을 계산합니다. <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">↗ 작업의 상태를 읽습니다</a></li>
</ul>
<h2 id="questions-about-triggers">Triggers에 대한 질문 설명</h2>
<h2 id="how-do-i-chain-job-execution-or-how-do-i-create-a-workflow">어떻게 작업 실행을 체인? 또는, 어떻게 워크플로우를 만들 수 있습니까?</h2>
<p>"이 작업이 완료되면, 그 것을 실행, Quartz는 <code>JobChainingJobListener</code> 배. 체인에 쌍으로 등록, 그리고 그것은 첫 번째 완료 될 때 두 번째 작업을 트리거 :</p>
<pre data-lang="csharp"><code>JobChainingJobListener chain = new("chain");
chain.AddJobChainLink(new JobKey("extract"), new JobKey("transform"));
chain.AddJobChainLink(new JobKey("transform"), new JobKey("load"));

scheduler.ListenerManager.AddJobListener(chain);</code></pre>
<ul>
<li>링크는 리스너와 메모리에 살고, 그래서 모든 시작에 그들을 등록.</li>
<li>두 번째 일은 불이 켜지지 않습니다. 저장소에서 볼 트리거가 없습니다.</li>
</ul>
<p>4.x에서 하나의 작업은 여러 후속 (팬 아웃)에 체인 할 수 있습니다 : <code>AddJobChainLink</code>을 다시 동일한 첫 번째 작업으로 호출하거나 <code>AddJobChainLinks</code>로 이름을 지정하십시오. 각 후속은 자체 실행이므로 스레드 풀이 실을 가지고있는 한 번에 동시 뛰기 때문에 :</p>
<pre data-lang="csharp"><code>JobChainingJobListener chain = new("chain");
chain.AddJobChainLinks(new JobKey("transform"), [new JobKey("load-warehouse"), new JobKey("load-cache")]);
chain.AddJobChainLink(new JobKey("transform"), new JobKey("notify"));

scheduler.ListenerManager.AddJobListener(chain);</code></pre>
<ul>
<li>sibling을 기다리는 후속은 같은 작업에서 두 번째 링크가 아니라 그 sibling에서 링크입니다.</li>
<li>두 번의 작업에 동일한 후속을 체인질, 한 번의 완료를 위해 두 번 실행을.</li>
<li>3.x에서, 동일한 첫 번째 작업에서 두 번째 링크가 던져.</li>
</ul>
<p>더 많은 것을 위해:</p>
<ul>
<li>연속 (4.2). 다른 트리거의 실행를 기다리고있는 트리거는 당신이 선택한 결과에 끝과 실행을. 작업 계속 참조. <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></li>
<li>리스너 (<code>TriggerListener</code>, <code>JobListener</code> 또는 <code>SchedulerListener</code>)은 작업 완료 및 한 번에 새로운 트리거를 일정합니다. 다음 작업을 수행 할 수 있는 리스너에게 알려 주어야하며, 그 결과에 따라야 할 수도 있습니다.</li>
<li><strong>다음을 계획하는 일.</strong> <code>JobDataMap</code>의 다음 작업 이름을 넣어, 작업 일정을 <code>Execute()</code>의 마지막 단계로. 일반적인 모양은 알려진 키 아래지도에서 다음 작업 이름과 그룹을 읽는 요약 기본 작업이며, 각 실제 작업 파생물을 사용하여 자신의 작업을 추가합니다.</li>
</ul>
<h2 id="why-isn-t-my-trigger-firing">왜 내 트리거를 뽑지 않습니까?</h2>
<ol>
<li>대부분, <code>Scheduler.Start()</code> 라고 하지 않았다. 아무것도 불 때까지.</li>
<li>다음 가장 자주, 트리거 또는 트리거 그룹은 일시적으로 일시적으로.</li>
</ol>
<p>4.x에서, 이 역시 체크하십시오:</p>
<table>
<thead>
<tr>
<th>원인</th>
<th>그것을 볼 수있는 방법</th>
<th>수정</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHostedService()</code>이 아닌, 스케줄러가 시작되지 않습니다.</td>
<td><code>IScheduler.Status</code>은 <code>Created</code>입니다. 이벤트 <code>1002</code> (스타트 됨)은 절대로 기록되지 않습니다. 상태 검사는 건강하지 않습니다.</td>
<td><code>AddQuartzHostedService()</code>을 추가하거나 <code>Start()</code>를 호출합니다.</td>
</tr>
<tr>
<td>일시적인 트리거 그룹 또는 작업 그룹</td>
<td>트리거 상태 <code>Paused</code>; 대쉬보드의 <code>Paused</code> 그룹 타일; <code>GetPausedTriggerGroups()</code>, <code>IsJobGroupPaused(group)</code></td>
<td><code>ResumeTriggerGroups</code>, <code>ResumeJobGroups</code> 또는 대시보드에 이력서</td>
</tr>
<tr>
<td>부모를 위한 지속적인 대기 (4.2) <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></td>
<td>트리거 상태 <strong>Awaiting</strong>; 트리거에 대 한 대쉬보드 <code>Awaiting</code> 필터</td>
<td>아무도 필요 : 부모의 발포가 그 상태 이름을 붙일 때 불</td>
</tr>
<tr>
<td>실행 그룹은 라이브 노드가 (4.6)</td>
<td>상태 검사 등급; 대쉬보드의 과다한 란; 사건 <code>3609</code>와 <code>1093</code></td>
<td>그룹을 제공하는 노드를 실행합니다. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">Routing</a>을 참조하십시오.</td>
</tr>
<tr>
<td><code>0</code>의 실행 제한, 이는 그룹을 강제</td>
<td>대쉬보드의 개요는 <code>0 (forbidden)</code>; <code>GetExecutionLimits()</code>를 보여줍니다.</td>
<td>그것을 올려. 노드에서 그룹을 유지하려면 <code>RefuseExecutionGroups</code>로 거부</td>
</tr>
<tr>
<td><code>DoNothing</code> 아래의 불빛은 놓친 발생을 건너</td>
<td>대쉬보드의 <strong>Misfires</strong> 목록; <code>ITriggerListener.TriggerMisfired</code>; <code>quartz.trigger.misfire</code> 카운터</td>
<td><code>FireAndProceed</code>, 미사일 발생이 여전히 실행되어야하는 경우. 불교를 선택 <a href="#/best-practices#choosing-a-misfire-instruction-by-its-consequence">↗ 그 결과에 의한 불교수 선택</a></td>
</tr>
<tr>
<td><code>Blocked</code>: <code>[DisallowConcurrentExecution]</code> 작업의 실행, 또는 <code>BufferOne</code>의 밑에 자체의, 실행</td>
<td>트리거 상태 <code>Blocked</code>을 설명합니다. <code>QueryFireInstances</code>는 실행를 나열합니다.</td>
<td>그것을 기다리고, 또는 그 끝을 결코 쫓아 찾기 : 불이 트리거 : backlog 또는 누출 <a href="#/quartz-4.x/operations#fired-triggers-backlog-or-leak">↗ Fired 트리거 backlog 또는 누출</a></td>
</tr>
</tbody></table>
<ul>
<li>일시 중지가 저장되므로 다시 시작을 살아남습니다. 4.x에 트리거가 나중에 일시 중지 된 그룹에 추가되었습니다.</li>
<li>대기, <code>Error</code> 및 잘못 테이블 접두사는 아무 것도 발포합니다. <a href="#/quartz-4.x/operations#nothing-is-firing">↗ 아무것도 겨냥하고 있습니다</a></li>
</ul>
<h2 id="daylight-saving-time-and-triggers">Daylight Saving Time과 Triggers</h2>
<p><code>SimpleTrigger</code> 및 <code>CronTrigger</code>는 각 핸들 일광 절약 시간으로 자연적으로 트리거 유형에. 이 규칙은 국가 (오버 뷰)와 다릅니다. 두 날짜와 교대 시간은 다를 수 있으며, 2 : 00에서 많은 장소가 이동하지만 1 : 00 오전, 3 : 00 오전 또는 자정. <a href="http://webexhibits.org/daylightsaving/g.html">↗ overview</a></p>
<p><code>SimpleTrigger</code> 실행는 매일의 시간에 관계 없이 모든 N 밀리 초, 그래서 전환은 아무것도 변경. 오전 3시 30분에서 오후 3시 사이에 12시간마다 트리거를 넣고 4시 00분에서 4시 00분으로 전방 실행가 발생했습니다. 즉 버그가 아닙니다 : 간격은 변경되지 않습니다, 즉시 이동의 벽시 이름.</p>
<p><code>CronTrigger</code> 실행는 일 시대에. 매일 오전 10시에 트리거는 오전 10시에서 피를 유지하므로 봄이나 가을 전환의 간격은 23 또는 25 시간입니다.</p>
<p><code>CronTrigger</code>은 전환에 의해 결코 건너지지 않으며, 한 번의 예약 된 발생에 대해 두 번 불이 없습니다. 전환은 즉시 누락되거나 반복된 벽시 시간 맵을 결정하고, 그 표현의 종류에 따라 달라집니다:</p>
<ul>
<li>고정 시간 : 두 번째, 분 및 시간 필드는 일반 값 또는 <code>0 15 2 * * ?</code> 또는 <code>0 0,30 2 * * ?</code>와 같은 일반 값의 comma 목록입니다.</li>
<li>간격: 두 번째, 분 또는 시간 분야의 와일드 카드, 단계 또는 범위는 매 시간의 15 분마다 트리거와 같은.</li>
</ul>
<p>고정 시간 트리거에 대한 2:15 미국에서 매일, 어디 전환이 2:00 오전에 발생:</p>
<table>
<thead>
<tr>
<th>일</th>
<th>4.x</th>
<th>3.x</th>
</tr>
</thead>
<tbody><tr>
<td>Daylight 저축은 시작됩니다: 2:15는 존재하지 않습니다</td>
<td>불 한 번, 3:00 오전, 틈의 끝</td>
<td>실행는 1 회, 3:15 오전에 델타로 이동</td>
</tr>
<tr>
<td>일광 절약 끝: 2:15는 2번을 일어납니다</td>
<td>첫 번째 발생시 실행를 한번</td>
<td>4.x와 동일하게</td>
</tr>
</tbody></table>
<ul>
<li>4.x에서 격차는 즉시 표정 경기를 즉시 한 개입니다. <code>IsSatisfiedBy</code>은 실행 시간과 동의합니다.</li>
<li>델타가 호주/Lord_Howe와 같은 전체 시간이 아니라, 그 자신의 숫자에 동일한 두 가지 방법을 분할.</li>
<li><code>0 0,15,30,45 2 * * ?</code>과 같은 제비 시간의 여러 가지를 매칭하는 표현은 여전히 한 번 실행을 앓고 있습니다. 그들은 모든 이름은 똑같은 즉시입니다.</li>
</ul>
<p>Interval 표현은 버전이 가장 다르는 곳이다:</p>
<ul>
<li><strong>4.x</strong>는 반복한 시간을 통해서 실행를, 그래서 둘 다 통행 달리.</li>
<li><strong>3.x</strong>는 반복한 시간을 한 번 불립니다. 낮에는 일광 절약 끝에서, 실시간 통행은 실행 없이: 2:00에 시계 반환은 1:00 오전, 1 시경 실행는 이미 일어났습니다, 다음 불 시간은 이미 2:00 오전입니다.</li>
<li>봄을 향해 갭을 뚫고 4.x의 격차 규칙은 실행을 추가합니다 : 3:00에서 시간당 <code>0 30 * * * ?</code> 실행가 발생하면 갭이 삼키고 다음 시간 동안 3:30에서 다시 움직입니다. 3.x는 교대로 3:30 및 실행에서 한 번 재개합니다.</li>
</ul>
<p>일정이 무엇이든 시간대를 지정합니다. 이 영역의 트리거는 <code>TimeZoneInfo.Local</code>을 사용하므로 동일한 표현식은 개발자의 기계와 컨테이너에 다른 것들을 의미합니다. 4.x의 Cron Expression 참조는 자신의 규칙을 주며, Daylight 저축, 시계 변경 및 클러스터 스쿠우 커버는 당신이 의미하는 트리거 가족을 선택. <a href="#/quartz-4.x/cron-expressions#daylight-saving-time">↗ Daylight 저축 시간</a> <a href="#/best-practices#daylight-saving-clock-changes-and-cluster-skew">↗ 일광 절약, 시계 변화 및 클러스터 skew</a></p>
<h2 id="system-clock-changes-ntp-corrections-manual-adjustments">시스템 클럭 변경 (NTP 보정, 수동 조정)</h2>
<p>NTP 보정, 수동 변경 또는 중단 및 재시작 가상 머신은 어느 방향으로든 시스템 클럭을 이동할 수 있습니다.</p>
<p>Quartz는 벽 시계에 대한 일정을 계획합니다. 시계가 한 시간 동안 다시 움직이면, 다음 실행 시간이 이미 시계가 쳐질 때까지 기다리는 트리거는 두 번 시간 동안 생활. 예상된다 : 다음 실행 시간은 달력의 점, "지금"에서 오프셋하지 않습니다.</p>
<p>Quartz는 결코 벽 시계에서 파생된 1개의 비행한 잠에 기다리지 않습니다. 그것은 경계한 간격에 시간을 재읽습니다, 그래서 그것 어떤 시계 변화, 안에 후에 그것의 자신의 재개합니다:</p>
<table>
<thead>
<tr>
<th>부분</th>
<th>Recovers 안에</th>
</tr>
</thead>
<tbody><tr>
<td>Firing 루프</td>
<td>1 <code>quartz.scheduler.idleWaitTime</code> (30 초 기본)</td>
</tr>
<tr>
<td>Misfire 처리 (<code>AdoJobStore</code>)</td>
<td>One <code>quartz.jobStore.misfireHandlerFrequency</code></td>
</tr>
<tr>
<td>클러스터 체크인 (<code>AdoJobStore</code>)</td>
<td>One <code>quartz.jobStore.clusterCheckinInterval</code></td>
</tr>
</tbody></table>
<p>시계가 정정된 후 그 간격 중 하나까지 허용. 시계 변화를 시험하기 위하여, 가짜는 기계 시계를 바꾸기 보다는 오히려 시계 (<code>TimeProvider</code>)를, 그래서 벽 시계 움직임 및 단색 타이머가 비범한 것 보다는.</p>
<h2 id="questions-about-adojobstore"><code>AdoJobStore</code>에 대한 질문 설명</h2>
<h2 id="how-do-i-improve-the-performance-of-adojobstore"><code>AdoJobStore</code>의 성능을 어떻게 개선합니까?</h2>
<ul>
<li><code>SqlServerDelegate</code>과 같은 데이터베이스에 특정 드라이버 delegate를 사용합니다. 이것은 실제 하나입니다.</li>
<li>Quartz 기계와 데이터베이스 기계 사이의 빠른 네트워크.</li>
<li>더 강력한 데이터베이스 기계.</li>
<li>더 나은 RDBMS.</li>
<li>라이브러리의 최신 버전을 사용합니다.</li>
</ul>
<h2 id="quartz-in-web-environment">웹 환경에서 Quartz</h2>
<h2 id="scheduler-keeps-stopping-when-application-pool-gets-recycled">Scheduler는 애플리케이션 풀이 재생될 때 멈추지 않습니다</h2>
<p>기본적으로 IIS 재생 및 중지 앱 풀 시간에서 시간. 심지어 <code>Application_Start</code>이 처음 요청에서 Quartz 시작하더라도, 스케줄러는 나중에 사이트가 유휴이기 때문에 나중에 처분 할 수 있습니다.</p>
<p>IIS 8에서는 사이트가 사전 로드되고 유지되는 작업을 구성합니다. 이 블로그 게시물을 참조하십시오. 웹 환경, IIS 및 호스팅 서비스는 더 자세히 설명하고, 문제 해결 가이드를 참조하십시오. <a href="https://blogs.msdn.microsoft.com/vijaysk/2012/10/11/iis-8-whats-new-website-settings/">↗ this blog post</a> <a href="#/troubleshooting#scheduler-in-web-environments">↗ Web Environments의 Scheduler</a></p>
<h2 id="quartz-net-4-x-questions"><code>Quartz.NET</code> 4.x 질문</h2>
<h2 id="what-net-version-does-quartz-4-x-require">Quartz 4.x가 필요한 경우 .NET 버전이 무엇인가요?</h2>
<p>.NET 10.0 이상. <code>Quartz.NET</code> 4.x 대상 .NET 10.0.</p>
<h2 id="can-i-use-task-instead-of-valuetask-in-quartz-4-x">Quartz 4.x에서 <code>ValueTask</code> 대신 작업이 가능합니까?</h2>
<p>Quartz 4.x는 <code>ValueTask</code>에 모든 <code>Task</code> 반환 유형 변경, 그래서 <code>IJob.Execute</code>는 <code>ValueTask</code>를 반환해야 합니다 :</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    // your job logic
}</code></pre>
<p><code>Task</code> semantics 다른 곳에 필요한 경우 (예를 들어, 여러 번의 결과를 기다리고 있습니다), <code>.AsTask()</code>를 <code>ValueTask</code>에 한 번 호출하고 <code>Task</code>을 사용. <a href="#/quartz-4.x/migration-guide#tasks-changed-to-valuetask">마이그레이션 가이드</a>를 참조하십시오.</p>
<h2 id="what-happened-to-quartz-extensions-dependencyinjection-and-quartz-extensions-hosting"><code>Quartz.Extensions.DependencyInjection</code>과 <code>Quartz.Extensions.Hosting</code>은 어떻게 바뀌었나요?</h2>
<p>4.x의 주요 Quartz 패키지로 병합되었습니다. 별도의 패키지 참조를 제거하십시오. <code>AddQuartz()</code> 및 <code>AddQuartzHostedService()</code>는 Quartz 패키지에서 제공됩니다.</p>
<h2 id="how-do-i-replace-systemtime-in-quartz-4-x">Quartz 4.x에서 <code>SystemTime</code>을 어떻게 교체합니까?</h2>
<p><code>SystemTime</code>은 4.x에서 제거되었습니다. 대신 .NET의 <code>TimeProvider</code> 요약을 사용하며, 예를 들어 단위 테스트에서 시간을 제어합니다.</p>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder builder = QuartzSchedulerBuilder.Create(q =&gt; q.UseTimeProvider(new FakeTimeProvider()));</code></pre>
`,
  en: `<h2 id="faq">FAQ</h2>
<blockquote>
<p><strong>TIP</strong> 
Having problems? Check the <a href="#/troubleshooting">Troubleshooting Guide</a> for common issues and solutions.</p>
</blockquote>
<h2 id="general-questions">General Questions</h2>
<h2 id="what-is-quartz">What is Quartz</h2>
<p>Quartz is a job scheduler: a system that runs (or notifies) other software components when a
scheduled time arrives. It can be used alongside almost any other software.</p>
<ul>
<li>It is lightweight, and needs little setup for basic needs.</li>
<li>It supports several usage styles, alone or combined, so your code can take the shape that suits
your project.</li>
<li>It is fault-tolerant, and can persist scheduled jobs across restarts.</li>
<li>Beyond running system processes on a schedule, it can drive your application's business processes.</li>
</ul>
<h2 id="what-is-quartz-from-a-software-component-view">What is Quartz - From a Software Component View?</h2>
<p>Quartz is a small library (<code>.dll</code>) containing all the core functionality.</p>
<ul>
<li>The main API is the scheduler interface: schedule and unschedule jobs; start, stop and pause the
scheduler.</li>
<li>Components you want run must implement the job interface and its execute method.</li>
<li>Components you want notified when a fire time arrives implement the trigger listener or job
listener interface.</li>
</ul>
<p>The scheduler can run inside your own application, or as a stand-alone application with a remote
interface.</p>
<h2 id="why-not-just-use-system-timers-timer">Why not just use System.Timers.Timer?</h2>
<p><code>System.Timers.Timer</code> is .NET's built-in timer. Compared with Quartz:</p>
<ul>
<li>Timers have no persistence.</li>
<li>Timers schedule inflexibly: a start time and a repeat interval, nothing based on dates or time of
day.</li>
<li>Timers have no concurrency limit: each <code>Elapsed</code> callback runs on the .NET thread pool, and a run
that outlasts the interval overlaps the next one.</li>
<li>Timers have no management: remembering, organizing and finding tasks by name is up to you.</li>
</ul>
<p>For a simple application these may not matter, and then Quartz.NET may not be the right choice.</p>
<h2 id="miscellaneous-questions">Miscellaneous Questions</h2>
<h2 id="how-many-jobs-is-quartz-capable-of-running">How many jobs is Quartz capable of running?</h2>
<p>It depends on these factors.</p>
<p><strong>How many can be stored</strong> is limited by the job store's space: RAM for <code>RAMJobStore</code>, disk for the
ADO.NET store.</p>
<ul>
<li>The RAM-based store is much faster, about 1000x, than the ADO.NET store, but you have less RAM
than disk.</li>
<li>The ADO.NET store's speed depends almost entirely on the database connection, the database system
and the database hardware. Quartz itself does very little processing; nearly all the time is spent
in the database. See <a href="#/faq#how-do-i-improve-the-performance-of-adojobstore">How do I improve the performance of AdoJobStore?</a></li>
</ul>
<p><strong>How many can run at once</strong> is limited by the thread pool's maximum concurrency (default 10): with
a maximum of five, at most five jobs run at a time.</p>
<ul>
<li>The default pool is a permit count over the .NET thread pool, not a set of dedicated threads.
Blocking jobs still starve it; see
<a href="#/best-practices#max-concurrency-is-a-permit-count-not-a-thread-count">Max concurrency is a permit count</a>.</li>
<li>Listeners slow the scheduler. Time spent in <code>TriggerListener</code>s, <code>JobListener</code>s and
<code>SchedulerListener</code>s is added to each execution. Prefer specific listeners to global ones, avoid
expensive work in them, and remember that many plugins (such as the history plugin) are listeners.</li>
<li>Long-running or CPU-intensive jobs limit how many run at once and in a given time.</li>
</ul>
<p>If one instance is not enough, load-balance several Quartz instances on separate machines. Each runs
jobs out of the shared database first-come first-served, as quickly as the triggers need firing.</p>
<p>For scale: some Quartz (Java) installations manage hundreds of thousands of jobs and triggers and
run dozens of jobs at any moment, without load-balancing.</p>
<h2 id="questions-about-jobs">Questions About Jobs</h2>
<h2 id="how-can-i-control-the-instantiation-of-jobs">How can I control the instantiation of Jobs?</h2>
<p>Implement <code>IJobFactory</code> (<code>Quartz.Spi.IJobFactory</code> in Quartz 3.x, <code>Quartz.Extensibility.IJobFactory</code>
in Quartz 4.x) and tell the scheduler to use it:</p>
<table>
<thead>
<tr>
<th>Version</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>3.x</td>
<td>Assign it to the <code>IScheduler.JobFactory</code> property, or name the type in the <code>quartz.scheduler.jobFactory.type</code> key</td>
</tr>
<tr>
<td>4.x</td>
<td><code>UseJobFactory&lt;MyJobFactory&gt;()</code> or <code>UseJobFactory(new MyJobFactory())</code> on the builder; the <code>quartz.scheduler.jobFactory.type</code> key still works. The scheduler has no <code>JobFactory</code> property.</td>
</tr>
</tbody></table>
<p>On both versions the Microsoft dependency injection integration installs its own job factory. For
constructor injection into jobs, you do not need to write one.</p>
<h2 id="how-do-i-keep-a-job-from-being-removed-after-it-completes">How do I keep a Job from being removed after it completes?</h2>
<p>Build it with <code>JobBuilder.Create&lt;MyJob&gt;().StoreDurably()</code>. Quartz then does not delete the job when it
becomes an "orphan", with no trigger referencing it. <code>IJobDetail.Durable</code> reports the flag; it is set
when the detail is built.</p>
<h2 id="how-do-i-keep-a-job-from-firing-concurrently">How do I keep a Job from firing concurrently?</h2>
<ul>
<li><strong>Quartz.NET 2.x, 3.x and 4.x:</strong> implement <code>IJob</code> and decorate the job class with
<code>[DisallowConcurrentExecution]</code>. See the API documentation for <code>DisallowConcurrentExecutionAttribute</code>.</li>
<li><strong>Quartz.NET 1.x:</strong> implement <code>IStatefulJob</code> instead of <code>IJob</code>. See the API documentation for
<code>IStatefulJob</code>.</li>
</ul>
<p>With a clustered persistent store the attribute holds
<a href="#/best-practices#disallowconcurrentexecution-bounds-one-job-key">across every node</a>. Nodes with
in-memory stores share nothing, so each can run the job at the same time. In 4.3 and later a trigger can
decide instead, with an <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a>.</p>
<h2 id="how-do-i-stop-a-job-that-is-currently-executing">How do I stop a Job that is currently executing?</h2>
<p><strong>Quartz 1.x and 2.x:</strong> see the <code>Quartz.IInterruptableJob</code> interface and the
<code>IScheduler.Interrupt(string, string)</code> method.</p>
<p><strong>Quartz 3.x and 4.x:</strong> ask the scheduler to interrupt it.</p>
<ul>
<li><code>IScheduler.Interrupt(jobKey)</code> interrupts every execution of the job.</li>
<li>One firing, by its fire instance id: <code>InterruptFireInstance(id)</code> in 4.x, the <code>Interrupt(string)</code>
overload in 3.x.</li>
<li>In 4.x, list the executions to choose from with
<code>IScheduler.QueryFireInstances(new FireInstanceQuery())</code>. With a persistent job store this sees the
whole cluster, though the node running the execution handles the interrupt.</li>
</ul>
<p>Both cancel the token the execution was given, so the job must co-operate: check
<code>IJobExecutionContext.CancellationToken.IsCancellationRequested</code>, or forward the token to what you
await, and return early when cancellation is requested. In 4.x the token is also a parameter of
<code>Execute</code>, so forwarding it is the default.</p>
<h2 id="how-does-a-job-know-it-is-running-for-the-first-time">How does a Job know it is running for the first time?</h2>
<table>
<thead>
<tr>
<th>Check</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>context.PreviousFireTimeUtc is null</code></td>
<td>This trigger has not fired before</td>
</tr>
<tr>
<td><code>IExecutionHistoryStore.GetJobRunStatus(schedulerName, jobKey)</code> returns <code>null</code> (4.4)</td>
<td>No run of this job has been recorded</td>
</tr>
</tbody></table>
<ul>
<li><code>PreviousFireTimeUtc</code> belongs to the trigger. Another trigger of the job and a <code>TriggerJob</code> firing start
at <code>null</code>.</li>
<li><code>ScheduleJob</code> replacing a trigger under the same key keeps it, and so does a start that re-applies an
<code>AddTrigger</code> or <code>ScheduleJob</code> registration to a persistent store (4.6). <code>RescheduleJob</code> with a new
trigger does not.</li>
<li>The run status needs the <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">execution history</a>. A
run is recorded when it ends, so <code>JobRunStatus.RunCount</code> counts the runs before this one.</li>
</ul>
<h2 id="questions-about-triggers">Questions About Triggers</h2>
<h2 id="how-do-i-chain-job-execution-or-how-do-i-create-a-workflow">How do I chain Job execution? Or, how do I create a workflow?</h2>
<p>For "when this job finishes, run that one", Quartz ships <code>JobChainingJobListener</code>. Register it with
the pairs to chain, and it triggers the second job when the first completes:</p>
<pre data-lang="csharp"><code>JobChainingJobListener chain = new("chain");
chain.AddJobChainLink(new JobKey("extract"), new JobKey("transform"));
chain.AddJobChainLink(new JobKey("transform"), new JobKey("load"));

scheduler.ListenerManager.AddJobListener(chain);</code></pre>
<ul>
<li>The links live in memory with the listener, so register them on every start.</li>
<li>The second job is fired, not scheduled: there is no trigger to see in the store.</li>
</ul>
<p>In 4.x one job can chain to several follow-ups (a fan-out): call <code>AddJobChainLink</code> again with the
same first job, or name them all with <code>AddJobChainLinks</code>. Each follow-up is its own firing, so they
run concurrently, as many at a time as the thread pool has threads:</p>
<pre data-lang="csharp"><code>JobChainingJobListener chain = new("chain");
chain.AddJobChainLinks(new JobKey("transform"), [new JobKey("load-warehouse"), new JobKey("load-cache")]);
chain.AddJobChainLink(new JobKey("transform"), new JobKey("notify"));

scheduler.ListenerManager.AddJobListener(chain);</code></pre>
<ul>
<li>A follow-up that must wait for a sibling is a link from <em>that</em> sibling, not a second link from the
same job.</li>
<li>Chaining the same follow-up to one job twice is rejected, since it would fire twice for one
completion.</li>
<li>On 3.x, a second link from the same first job throws.</li>
</ul>
<p>For anything more:</p>
<ul>
<li><strong>A continuation (4.2).</strong> A trigger that waits for another trigger's firing to end and fires on
the outcomes you choose. See <a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a>.</li>
<li><strong>A listener</strong> (<code>TriggerListener</code>, <code>JobListener</code> or <code>SchedulerListener</code>) notices a job completing
and schedules a new trigger at once. You have to tell the listener which job follows which, and
may need to persist that.</li>
<li><strong>A job that schedules the next one.</strong> Put the next job's name in the <code>JobDataMap</code>, and have the
job schedule it as the last step of <code>Execute()</code>. A common shape is an abstract base job that reads
the next job's name and group from the map under known keys and schedules it; each real job
derives from it and adds its own work.</li>
</ul>
<h2 id="why-isn-t-my-trigger-firing">Why isn't my trigger firing?</h2>
<ol>
<li>Most often, <code>Scheduler.Start()</code> was not called. Nothing fires until it is.</li>
<li>Next most often, the trigger or its trigger group is paused.</li>
</ol>
<p>On 4.x, check these too:</p>
<table>
<thead>
<tr>
<th>Cause</th>
<th>How to see it</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>No <code>AddQuartzHostedService()</code>, so nothing starts the scheduler</td>
<td><code>IScheduler.Status</code> is <code>Created</code>; event <code>1002</code> (<em>started</em>) is never logged; the health check is <em>Unhealthy</em></td>
<td>Add <code>AddQuartzHostedService()</code>, or call <code>Start()</code></td>
</tr>
<tr>
<td>A paused trigger group or job group</td>
<td>Trigger state <code>Paused</code>; the dashboard's <strong>Paused groups</strong> tile; <code>GetPausedTriggerGroups()</code>, <code>IsJobGroupPaused(group)</code></td>
<td><code>ResumeTriggerGroups</code>, <code>ResumeJobGroups</code>, or <em>Resume</em> on the dashboard</td>
</tr>
<tr>
<td>A <a href="#/quartz-4.x/how-tos/job-continuations">continuation</a> waiting for its parent (4.2)</td>
<td>Trigger state <code>Awaiting</code>; the dashboard's <strong>Awaiting</strong> filter on Triggers</td>
<td>None needed: it fires when the parent's firing ends with an outcome its condition names</td>
</tr>
<tr>
<td>An execution group no live node serves (4.6)</td>
<td>Health check <em>Degraded</em>; the dashboard's <strong>Overdue</strong> column; events <code>3609</code> and <code>1093</code></td>
<td>Run a node that serves the group. See <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">Routing</a></td>
</tr>
<tr>
<td>An execution limit of <code>0</code>, which forbids the group</td>
<td>The dashboard's Overview shows <code>0 (forbidden)</code>; <code>GetExecutionLimits()</code></td>
<td>Raise it. To keep a group off a node, refuse it with <code>RefuseExecutionGroups</code></td>
</tr>
<tr>
<td>A misfire under <code>DoNothing</code>, which skips the missed occurrence</td>
<td>The dashboard's <strong>Misfires</strong> list; <code>ITriggerListener.TriggerMisfired</code>; the <code>quartz.trigger.misfire</code> counter</td>
<td><code>FireAndProceed</code>, if a missed occurrence must still run. See <a href="#/best-practices#choosing-a-misfire-instruction-by-its-consequence">Choosing a misfire instruction</a></td>
</tr>
<tr>
<td><code>Blocked</code>: a firing of its <code>[DisallowConcurrentExecution]</code> job, or of itself under <code>BufferOne</code>, is running</td>
<td>Trigger state <code>Blocked</code>; <code>QueryFireInstances</code> lists the firing</td>
<td>Wait for it, or find the firing that never ends: <a href="#/quartz-4.x/operations#fired-triggers-backlog-or-leak">Fired triggers: backlog or leak</a></td>
</tr>
</tbody></table>
<ul>
<li>A pause is stored, so it survives a restart. On 4.x a trigger added later to a paused group is stored
paused.</li>
<li>Standby, <code>Error</code> and a mistyped table prefix are in
<a href="#/quartz-4.x/operations#nothing-is-firing">Nothing is firing</a>.</li>
</ul>
<h2 id="daylight-saving-time-and-triggers">Daylight Saving Time and Triggers</h2>
<p><code>SimpleTrigger</code> and <code>CronTrigger</code> each handle daylight saving time in the way natural to the trigger
type. Transition rules differ by country (<a href="http://webexhibits.org/daylightsaving/g.html">overview</a>):
both the date and the time of the shift vary, and many places shift at 2:00 am but others at
1:00 am, 3:00 am or midnight.</p>
<p><strong><code>SimpleTrigger</code> fires every N milliseconds</strong>, with no relation to the time of day, so a transition
changes nothing. A trigger firing every 12 hours at 3:00 am and 3:00 pm before a transition fires at
4:00 am and 4:00 pm after it. That is not a bug: the interval is unchanged, only the wall-clock name
of the instant moved.</p>
<p><strong><code>CronTrigger</code> fires at times of day.</strong> A trigger for 10:00 am every day keeps firing at 10:00 am,
so the interval across a spring or autumn transition is 23 or 25 hours.</p>
<p>A <code>CronTrigger</code> is <strong>never skipped</strong> by a transition, and never fires twice for one scheduled
occurrence. The transition decides <em>which instant</em> a missing or repeated wall-clock time maps to,
and that depends on the kind of expression:</p>
<ul>
<li><strong>Fixed-time:</strong> the second, minute and hour fields are plain values or comma lists of plain values,
such as <code>0 15 2 * * ?</code> or <code>0 0,30 2 * * ?</code>.</li>
<li><strong>Interval:</strong> a wildcard, step or range in the second, minute or hour field, such as a trigger
every 15 minutes of every hour.</li>
</ul>
<p>For a fixed-time trigger at 2:15 am daily in the United States, where transitions happen at 2:00 am:</p>
<table>
<thead>
<tr>
<th>Day</th>
<th>4.x</th>
<th>3.x</th>
</tr>
</thead>
<tbody><tr>
<td>Daylight saving <strong>begins</strong>: 2:15 am does not exist</td>
<td>Fires once, at 3:00 am, the end of the gap</td>
<td>Fires once, shifted forward by the delta, at 3:15 am</td>
</tr>
<tr>
<td>Daylight saving <strong>ends</strong>: 2:15 am occurs twice</td>
<td>Fires once, at the first occurrence</td>
<td>Same as 4.x</td>
</tr>
</tbody></table>
<ul>
<li>On 4.x, the gap-end instant is the one in-gap instant the expression matches, so <code>IsSatisfiedBy</code>
agrees with the fire time.</li>
<li>A zone whose delta is not a whole hour, such as Australia/Lord_Howe, splits the same two ways on
its own numbers.</li>
<li>An expression matching several of the swallowed times, such as <code>0 0,15,30,45 2 * * ?</code>, still fires
once: they all name the same instant.</li>
</ul>
<p>Interval expressions are where the versions differ most:</p>
<ul>
<li><strong>4.x</strong> keeps firing through the repeated hour, so both passes run.</li>
<li><strong>3.x</strong> fires the repeated hour once. On the day daylight saving ends, an hour of real time passes
with no firing: at 2:00 am the clock returns to 1:00 am, the one o'clock firings have already
happened, and the next fire time is already 2:00 am.</li>
<li>Over a spring-forward gap, 4.x's gap-end rule adds a fire: an hourly <code>0 30 * * * ?</code> fires at 3:00
for the occurrence the gap swallowed and again at 3:30 for the next hour. 3.x resumes from the
shifted 3:30 and fires once.</li>
</ul>
<p>Whatever the schedule, <strong>name the time zone</strong>. A trigger with no zone uses <code>TimeZoneInfo.Local</code>, so
the same expression means different things on a developer's machine and in a container. 4.x's
<a href="#/quartz-4.x/cron-expressions#daylight-saving-time">Cron Expression Reference</a> states the rules on
their own, and
<a href="#/best-practices#daylight-saving-clock-changes-and-cluster-skew">Daylight saving, clock changes and cluster skew</a>
covers choosing the trigger family that means what you meant.</p>
<h2 id="system-clock-changes-ntp-corrections-manual-adjustments">System clock changes (NTP corrections, manual adjustments)</h2>
<p>An NTP correction, a manual change or a suspended and resumed virtual machine can move the system
clock by any amount, in either direction.</p>
<p>Quartz schedules against the wall clock. If the clock moves <em>backward</em> an hour, a trigger whose next
fire time was already computed waits until the clock catches up, living through the hour twice. That
is expected: a next fire time is a point on the calendar, not an offset from "now".</p>
<p>Quartz never waits on one unbounded sleep derived from the wall clock. It re-reads the time at
bounded intervals, so it resumes on its own after any clock change, within:</p>
<table>
<thead>
<tr>
<th>Part</th>
<th>Recovers within</th>
</tr>
</thead>
<tbody><tr>
<td>Firing loop</td>
<td>One <code>quartz.scheduler.idleWaitTime</code> (30 seconds by default)</td>
</tr>
<tr>
<td>Misfire handling (AdoJobStore)</td>
<td>One <code>quartz.jobStore.misfireHandlerFrequency</code></td>
</tr>
<tr>
<td>Cluster check-in (AdoJobStore)</td>
<td>One <code>quartz.jobStore.clusterCheckinInterval</code></td>
</tr>
</tbody></table>
<p>Allow up to one of those intervals after the clock is corrected. To test clock changes, fake the
clock (see <code>TimeProvider</code>) rather than changing the machine clock, so only the wall clock moves and
monotonic timers are unaffected.</p>
<h2 id="questions-about-adojobstore">Questions About AdoJobStore</h2>
<h2 id="how-do-i-improve-the-performance-of-adojobstore">How do I improve the performance of AdoJobStore?</h2>
<ul>
<li>Use the driver delegate specific to your database, such as <code>SqlServerDelegate</code>. This is the
practical one.</li>
<li>A faster network between the Quartz machine and the database machine.</li>
<li>A more powerful database machine.</li>
<li>A better RDBMS.</li>
<li>Use the latest version of the library.</li>
</ul>
<h2 id="quartz-in-web-environment">Quartz in web environment</h2>
<h2 id="scheduler-keeps-stopping-when-application-pool-gets-recycled">Scheduler keeps stopping when application pool gets recycled</h2>
<p>By default IIS recycles and stops app pools from time to time. Even if <code>Application_Start</code> starts
Quartz on the first request, the scheduler can be disposed later because the site is idle.</p>
<p>On IIS 8, configure the site to be preloaded and kept running; see
<a href="https://blogs.msdn.microsoft.com/vijaysk/2012/10/11/iis-8-whats-new-website-settings/">this blog post</a>.
For web environments, IIS and hosted services in more detail, see the
<a href="#/troubleshooting#scheduler-in-web-environments">Troubleshooting Guide</a>.</p>
<h2 id="quartz-net-4-x-questions">Quartz.NET 4.x Questions</h2>
<h2 id="what-net-version-does-quartz-4-x-require">What .NET version does Quartz 4.x require?</h2>
<p>.NET 10.0 or later. Quartz.NET 4.x targets .NET 10.0.</p>
<h2 id="can-i-use-task-instead-of-valuetask-in-quartz-4-x">Can I use Task instead of ValueTask in Quartz 4.x?</h2>
<p>No. Quartz 4.x changed all <code>Task</code> return types to <code>ValueTask</code>, so <code>IJob.Execute</code> must return
<code>ValueTask</code>:</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    // your job logic
}</code></pre>
<p>If you need <code>Task</code> semantics elsewhere (for example, to await a result several times), call
<code>.AsTask()</code> on the <code>ValueTask</code> once and use the resulting <code>Task</code>. See the
<a href="#/quartz-4.x/migration-guide#tasks-changed-to-valuetask">Migration Guide</a>.</p>
<h2 id="what-happened-to-quartz-extensions-dependencyinjection-and-quartz-extensions-hosting">What happened to Quartz.Extensions.DependencyInjection and Quartz.Extensions.Hosting?</h2>
<p>They were merged into the main <code>Quartz</code> package in 4.x. Remove the separate package references;
<code>AddQuartz()</code> and <code>AddQuartzHostedService()</code> come from the <code>Quartz</code> package.</p>
<h2 id="how-do-i-replace-systemtime-in-quartz-4-x">How do I replace SystemTime in Quartz 4.x?</h2>
<p><code>SystemTime</code> was removed in 4.x. Use .NET's <code>TimeProvider</code> abstraction instead, for example to
control time in unit tests:</p>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder builder = QuartzSchedulerBuilder.Create(q =&gt; q.UseTimeProvider(new FakeTimeProvider()));</code></pre>
`
})
