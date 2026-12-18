// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/configuration/reference", {
  ko: `<h2 id="quartz-net-configuration-reference"><code>Quartz.NET</code> 설정 레퍼런스</h2>

<p>옵션은 강력하게 입력되며, 각 코드와 구성 파일에서 동일한 이름을 가지고 있습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt; options.MaxBatchSize = 5));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": { "MaxBatchSize": 5 }
  }
}</code></pre>
<p>옵션은 Quartz 섹션에서 섹션 이름과 시작시 유효성에 따라 경계이므로 잘못된 설정에 대해 나쁜 값이보고됩니다. 바인딩은 소스 생성이므로, 파일에서 구성하는 것은 <code>PublishTrimmed</code> 및 <code>PublishAot</code>에서 코드 구성으로 안전하므로 애플리케이션의 아무런 물도 묻지 않습니다.</p>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>옵션</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler</code></td>
<td><code>QuartzSchedulerOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#scheduler">아래</a></td>
</tr>
<tr>
<td><code>ThreadPool</code></td>
<td><code>ThreadPoolOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#thread-pool">아래</a></td>
</tr>
<tr>
<td><code>JobStore</code></td>
<td><code>InMemoryJobStoreOptions</code> 또는 <code>AdoJobStoreOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#in-memory-job-store">아래</a></td>
</tr>
<tr>
<td><code>JobStore:Clustering</code></td>
<td><code>ClusteringOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#clustering">아래</a></td>
</tr>
<tr>
<td><code>DataSource</code></td>
<td><code>DataSourceOptions</code>, 이름의 데이터 소스 당 하나</td>
<td><a href="#/quartz-4.x/configuration/reference#data-source">아래</a></td>
</tr>
<tr>
<td><code>Scheduling</code></td>
<td><code>SchedulingOptions</code>: 등록한 작업과 트리거가 이미 저장소에 존재할 때</td>
<td><a href="#/quartz-4.x/configuration/reference#scheduling">아래</a></td>
</tr>
<tr>
<td><code>TypeLoader</code></td>
<td><code>TypeLoaderOptions</code>, 컨테이너의 스케줄러보다는</td>
<td><a href="#/quartz-4.x/configuration/reference#type-loader">아래</a></td>
</tr>
<tr>
<td><code>Schedulers</code></td>
<td>지정된 스케줄러당 1개의 하위 섹션</td>
<td><a href="#/quartz-4.x/configuration/reference#several-schedulers">아래</a></td>
</tr>
<tr>
<td><code>Schedule</code>, <code>ProcessingDirectives</code></td>
<td>작업 및 트리거는 구성에 선언</td>
<td><a href="#/quartz-4.x/configuration/json">JSON 구성</a></td>
</tr>
</tbody></table>
<blockquote>
<p>이 페이지의 <strong>TIP</strong> 모든 것은 플랫 <code>quartz.*</code> 키 이전 버전으로 쓸 수 있습니다. Quartz는 여전히 그들을 받아들입니다. <a href="#/quartz-4.x/configuration/reference#legacy-property-keys">레거시 속성 키</a>를 참조하십시오.</p>
</blockquote>
<h2 id="scheduler">스케줄러</h2>
<p><code>QuartzSchedulerOptions</code>, <code>Quartz:Scheduler</code>에서 경계.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>InstanceName</code></td>
<td>string</td>
<td><code>QuartzScheduler</code></td>
<td>Distinguishes Schedulers in one process. 클러스터의 모든 노드는 공유해야 합니다.</td>
</tr>
<tr>
<td><code>InstanceId</code></td>
<td>string</td>
<td><code>NON_CLUSTERED</code></td>
<td>클러스터의 노드 중의 독특해야 한다.</td>
</tr>
<tr>
<td><code>GenerateInstanceId</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>등록 된 <code>IInstanceIdGenerator</code>에서 시작되는 Derives <code>InstanceId</code>. <code>NON_CLUSTERED</code>에서 왼쪽 클러스터 된 스케줄러에 켜집니다.</td>
</tr>
<tr>
<td><code>IdleWaitTime</code></td>
<td>TimeSpan</td>
<td><code>00:00:30</code></td>
<td>어떤 일이 발생했을 때 작업 저장소를 재 채우기 전에 기다릴 수 얼마나. 적어도 1 초.</td>
</tr>
<tr>
<td><code>MaxBatchSize</code></td>
<td>int</td>
<td><code>0</code>: 지속점에 풀, <code>1</code> 메모리</td>
<td>한 번에 인수 된 트리거에 위 경계; <code>ThreadPool:MaxConcurrency</code>을 초과하지 않을 수 있습니다. 배팅 트리거 취득을 참조하십시오. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#batching-trigger-acquisition">↗ Batching 트리거 인수</a></td>
</tr>
<tr>
<td><code>BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td>TimeSpan</td>
<td><code>00:00:00</code></td>
<td>트리거가 현재 배치에 가입 할 때 얼마나 멀리 실행 시간보다 앞서. 0에서, 배치는 이미 트리거를 가지고.</td>
</tr>
<tr>
<td><code>ShutdownJobInterruption</code></td>
<td><code>ShutdownJobInterruption</code></td>
<td><code>Never</code></td>
<td>종료된 스케줄러 신호가 작업에 취소될 때.</td>
</tr>
<tr>
<td><code>PropagateTraceContext</code></td>
<td>bool</td>
<td><code>true</code></td>
<td><code>Activity</code> 내부에 예정된 트리거에 주위 추적 컨텍스트를 저장하므로, 실행의 스팬 링크가 다시 있습니다. 아래를 참조하십시오.</td>
</tr>
<tr>
<td><code>RecordExceptionSpanEvents</code></td>
<td>bool?</td>
<td><code>null</code>이면 <code>OTEL_SEMCONV_EXCEPTION_SIGNAL_OPT_IN</code>을 따르며 값이 <code>logs</code>일 때만 기록하지 않습니다.</td>
<td><code>exception</code>을 실패한 경간에 <code>exception</code> 이벤트로 기록합니다. <a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">↗ 스팬 이벤트로 예외</a></td>
</tr>
<tr>
<td><code>TraceRootStoreOperations</code></td>
<td>bool</td>
<td><code>true</code></td>
<td><code>false</code>: 주위 <code>Activity</code>가 아무 얻지 않는 저장소 외침은 아무 뼘으로 잽니다. 경간이 추적으로 형성되는지 보십시오. <a href="#/quartz-4.x/packages/opentelemetry-integration#how-the-spans-are-shaped-into-traces">↗ 스팬이 추적으로 형성되는 방법</a></td>
</tr>
<tr>
<td><code>DefaultMisfireHandling</code></td>
<td><code>DefaultMisfireHandling</code></td>
<td><code>SmartPolicy</code></td>
<td>불 명령은 아무런 상태도 없을 때, 타입의 자체로 매핑됩니다: <code>SmartPolicy</code>, <code>IgnoreMisfires</code>, <code>FireAndProceed</code> 또는 <code>DoNothing</code>. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">스케줄러의 기본 명령</a>을 참조하십시오.</td>
</tr>
<tr>
<td><code>DefaultTimeZone</code></td>
<td>TimeZoneInfo?</td>
<td><code>null</code>: <code>TimeZoneInfo.Local</code></td>
<td>해당 지역은 cron, 캘린더-interval, 일일 또는 재발견 트리거가 나열되면 아무도 주어진 것이 아닙니다. 구성은 IANA 또는 Windows id로 작성합니다. <code>UseDefaultTimeZone(…)</code> 코드. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">스케줄러의 기본 시간대</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>Context</code></td>
<td>한국어 (Korean)</td>
<td>empty</td>
<td><code>SchedulerContext</code>로 시드 값. Get-only: 추가 (<code>options.Context["environment"] = "staging"</code>).</td>
</tr>
<tr>
<td><code>ServedExecutionGroups</code></td>
<td>List&lt;string&gt;</td>
<td>empty</td>
<td>이 노드가 인수 및 불허를 얻고 다른 것은 아닙니다. <code>_</code>은 그룹이 없는 트리거입니다. 빈: 모든 그룹은 거부하지 않습니다. <code>RefusedExecutionGroups</code> 전용. 관련 기사 <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></td>
</tr>
<tr>
<td><code>RefusedExecutionGroups</code></td>
<td>List&lt;string&gt;</td>
<td>empty</td>
<td>실행 그룹이 노드는 결코 인수 또는 misfire-handles. 빈: 없음. 같은 철자.</td>
</tr>
</tbody></table>
<ul>
<li><code>MaxBatchSize</code>에서 <code>0</code>는 스케줄러가 내장되었을 때 해결합니다. <code>ThreadPool:MaxConcurrency</code>는 영구 저장소, 클러스터 또는 아니, <code>1</code>는 메모리에 있습니다. 값이 승리합니다. <code>1</code>는 4.2의 행동입니다.</li>
<li><code>MaxBatchSize</code>은 상단 경계만 있습니다. 첫 번째 트리거의 실행 시간에서 일괄 처리가 종료되거나 그 후 <code>BatchTriggerAcquisitionFireAheadTimeWindow</code>보다 더 많은 경우.</li>
<li><code>PropagateTraceContext</code>은 두 개의 예약된 작업 데이터 키를 기록합니다. 그들은 여기서 트리거 데이터가 있는지 볼 수 있습니다. <code>MergedJobDataMap</code>, 대시보드, <code>GET /triggers</code>, <code>QRTZ_TRIGGERS.JOB_DATA</code>. 저장 중 유지하려면 꺼집니다. <code>OpenTelemetry</code> 통합을 참조하십시오. <a href="#/quartz-4.x/packages/opentelemetry-integration">↗ 관측 가능성</a></li>
</ul>
<p><code>ShutdownJobInterruption</code> 값:</p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>Never</code></td>
<td>작업이 중단되지 않습니다.</td>
</tr>
<tr>
<td><code>WhenNotWaitingForJobs</code></td>
<td>그들을 기다리지 않는 폐쇄에만 흩어져.</td>
</tr>
<tr>
<td><code>WhenWaitingForJobs</code></td>
<td>중단에만 중단됩니다. 대기 시간이 여전히 발생하므로 취소 토큰을 깨끗하게 풀 수 있습니다.</td>
</tr>
<tr>
<td><code>Always</code></td>
<td>각 폐쇄에 맞출.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt;
{
    options.InstanceName = "core";
    options.InstanceId = "node-1";
    options.MaxBatchSize = 5;
    options.ShutdownJobInterruption = ShutdownJobInterruption.Always;
}));</code></pre>
<h2 id="thread-pool">스레드 풀</h2>
<p><code>ThreadPoolOptions</code>, <code>Quartz:ThreadPool</code>에서 경계.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>MaxConcurrency</code></td>
<td>int</td>
<td><code>10</code></td>
<td>몇 가지 작업이 한 번에 실행 될 수 있습니다.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseDefaultThreadPool(maxConcurrency: 20));</code></pre>
<p>당신의 자신의 구현:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseThreadPool&lt;MyThreadPool&gt;());</code></pre>
<p>2개의 배송된 풀은 <code>UseThreadPool&lt;T&gt;()</code>을 통해 도달됩니다:</p>
<ul>
<li><strong>Quartz.Impl.ZeroSizeThreadPool</strong> — 스케줄러만 작성하고 시작하지 않는 스케줄러입니다. 스레드를 생성하고, 두 명의 회원들은 런닝 스케줄러 통화를 <code>NotSupportedException</code>로 호출합니다. 시작을 멈추지 않습니다. 저장소의 시작은 풀이 아무것도 묻지 않기 전에 노드의 실행를 복구하므로 <code>UseClusterObserver()</code>로 쌍을 <code>Start()</code>를 거부합니다. <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">일정을 작성하는 프로세스</a>를 참조하십시오. 이러한 프로세스는 작업 클래스의 집합과 <code>ITypeLoader</code> 자체의 참조가 필요하지 않습니다. 지속적 저장소는 혼자 저장된 유형 이름으로 일정을 편집합니다.</li>
<li><strong>Quartz.Impl.TaskSchedulingThreadPool</strong> - <code>DefaultThreadPool</code>의 개방형베이스. <code>IThreadPool</code>의 모든 6을 구현하는 대신 <code>GetDefaultScheduler()</code>, 그것에서 파생.</li>
</ul>
<p><code>ThreadPoolOptions</code>는 내장 풀에 속합니다 (그렇게 <code>MaxConcurrency</code>), 그래서 <code>UseThreadPool&lt;T&gt;()</code>는 그것을 위해 콜백이 없습니다. 당신의 자신의 풀은 그것의 자신의 선택권이 있습니다:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.ConfigureOptions&lt;MyThreadPoolOptions&gt;(options =&gt; options.Slots = 20);
    q.UseThreadPool&lt;MyThreadPool&gt;();
});</code></pre>
<p><code>ConfigureOptions&lt;TOptions&gt;</code>은 이 스케줄러의 옵션 이름 아래 콜백을 등록하고 스케줄러의 이름을 선언합니다. <code>IOptions&lt;MyThreadPoolOptions&gt;</code>가 걸리는 구성 요소는 스케줄러에 구성된 값을 얻고, unnamed 인스턴스가 아닙니다. 그것은 어떤 컨테이너 내장 구성 요소에 대 한 작동- 작업 저장소, 잠금 핸들러, 청취, 작업 공장-그리고 <code>AddPlugin&lt;T, TOptions&gt;()</code> 그것을 구축.</p>
<h2 id="in-memory-job-store">In-memory 작업 저장소</h2>
<p><code>InMemoryJobStoreOptions</code>, <code>Quartz:JobStore</code>에서 경계. 기본 저장소; 그것은 프로세스 재시작을 살아남지 않습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>MisfireThreshold</code></td>
<td>TimeSpan</td>
<td><code>00:00:05</code></td>
<td>트리거가 실행을 앓기 전에 어떻게 실행을 낼 수 있습니까?</td>
</tr>
<tr>
<td><code>MaxConsecutiveFireFailures</code></td>
<td>int</td>
<td><code>5</code></td>
<td>트리거가 <code>ERROR</code>을 설정 한 후 행에 실패 실행. <code>0</code> : 결코. 실행에 실패 한 트리거를 참조하십시오. <a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">↗ 불에 실패하는 트리거</a></td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseInMemoryStore(options =&gt; options.MisfireThreshold = TimeSpan.FromSeconds(30)));</code></pre>
<h2 id="persistent-job-store">Persistent 작업 저장소</h2>
<p><code>AdoJobStoreOptions</code>, <code>Quartz:JobStore</code>에서 바인딩. 데이터베이스를 선택하면 SQL 방언을 위해 드라이버 delegate를 선택하므로 연결 문자열은 일반적으로 공급됩니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
}));</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>TablePrefix</code></td>
<td>string</td>
<td><code>QRTZ_</code></td>
<td>모든 Quartz 테이블 이름에 접두사.</td>
</tr>
<tr>
<td><code>StoreJobDataAsStrings</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Persists 작업 데이터 이름으로 이름/값 문자열, 직렬화 된 개체, 그래서 그것은 읽기 및 버전 tolerant 유지. 한 저장소에 대한 모든 프로세스는 그것을 좋아합니다; <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">문자열로 작업 데이터를 저장합니다.</a></td>
</tr>
<tr>
<td><code>MisfireThreshold</code></td>
<td>TimeSpan</td>
<td><code>00:01:00</code></td>
<td>트리거가 실행을 앓기 전에 어떻게 실행을 낼 수 있습니까?</td>
</tr>
<tr>
<td><code>MisfireHandlerFrequency</code></td>
<td>TimeSpan?</td>
<td><code>MisfireThreshold</code></td>
<td>자주 불이 처리되는 방법.</td>
</tr>
<tr>
<td><code>MaxMisfiresToHandleAtATime</code></td>
<td>int</td>
<td><code>20</code></td>
<td>Misfired 트리거는 통행 당 취급했습니다.</td>
</tr>
<tr>
<td><code>CommandTimeout</code></td>
<td>TimeSpan?</td>
<td>공급자의 기본값</td>
<td>각 문에 대한 타임 아웃 저장소 문제, 잠금 핸들러의 포함. 아래 참조.</td>
</tr>
<tr>
<td><code>LockWaitWarningThreshold</code></td>
<td>TimeSpan?</td>
<td><code>00:00:30</code></td>
<td>작업 저장소 잠금을 가져 오는 방법 얼마나 긴 시도는 경고 <strong>3716</strong>이 로그온하기 전에 기다릴 수 있습니다. 아래를 참조하십시오.</td>
</tr>
<tr>
<td><code>DbRetryInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:15</code></td>
<td>데이터베이스 실패 후 다시, misfire 루프 및 체크 인 루프. 아래 참조.</td>
</tr>
<tr>
<td><code>MaxTransientRetries</code></td>
<td>int</td>
<td><code>3</code></td>
<td>몇 번의 일시적인 실패는 죽은 자물쇠와 같은 재발합니다. 아래를 참조하십시오.</td>
</tr>
<tr>
<td><code>TransientRetryInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:01</code></td>
<td>일시적인 retries 사이 지연.</td>
</tr>
<tr>
<td><code>RetryableActionErrorLogThreshold</code></td>
<td>int</td>
<td><code>4</code></td>
<td>오류로 로그인하기 전에 실패를 방지합니다.</td>
</tr>
<tr>
<td><code>IsTransient</code></td>
<td><code>Func&lt;Exception, bool&gt;?</code></td>
<td><code>null</code></td>
<td>드라이버에 대한 추가 일시적 테스트 내장 목록 놓습니다. 코드 만. 아래 참조.</td>
</tr>
<tr>
<td><code>MaxConsecutiveFireFailures</code></td>
<td>int</td>
<td><code>5</code></td>
<td>트리거가 <code>ERROR</code> 저장 한 후 행에 실패 실행. <code>0</code> : 결코. 아래 참조.</td>
</tr>
<tr>
<td><code>RecoverFiringsCancelledByShutdown</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>복구를 위해 종료 취소 된 후 손을 잡고, 작업 요청 복구 할 때. 작업 종료 중지 중지를 참조하십시오. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">↗ 종료 중지를 수행하는 작업 설명</a></td>
</tr>
<tr>
<td><code>UseDbLocks</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>데이터베이스 행 잠금을 사용합니다. 클러스터링에 필요한 경우 <code>UseClustering()</code>과, 4.11 이후 <code>UseClusterObserver()</code>에 의해 임의합니다.</td>
</tr>
<tr>
<td><code>LockOnInsert</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>행을 삽입할 때 자물쇠를 테이크아웃합니다.</td>
</tr>
<tr>
<td><code>AcquireTriggersWithinLock</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>데이터베이스 잠금에서 트리거를 취득.</td>
</tr>
<tr>
<td><code>LockFreeFiringRounds</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>모든 트리거가 <code>TRIGGER_ACCESS</code> 잠금을 해제하지 않는 것 외에도 실행할 수 있는 실행 라운드를 실행합니다. <code>false</code>는 4.5을 복원합니다. 콘텐츠 아래, 라운드는 backlog가 명확하게 될 때까지 잠금을 테이크 아웃. SQL Server에서 2 개 이상의 클러스터에서 <a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot">READ_COMMITTED_SNAPSHOT</a>로 4.7 노드를 실행합니다. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free 실행 라운드</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>TransactionIsolationLevel</code></td>
<td>IsolationLevel?</td>
<td>아무도</td>
<td>저장소의 자체 거래의 고립 수준. 설정: <code>ReadCommitted</code>. 다른 사람은 또한 각 실행 라운드를 잠그. 아래 참조.</td>
</tr>
<tr>
<td><code>AcceptEnlistedTransactions</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>저장은 <code>SchedulerEnlistmentExtensions.EnlistTransaction</code>과 통합된 애플리케이션을 사용하여 애플리케이션을 사용할 수 있도록, 그래서 애플리케이션의 작업과 커밋을 스케줄링. 기존의 거래를 가입 참조. <a href="#/quartz-4.x/tutorial/job-stores#joining-an-existing-transaction">↗ 기존 거래에 참여하는 설명입니다</a></td>
</tr>
<tr>
<td><code>EnlistmentSource</code></td>
<td><code>Func&lt;EnlistmentSourceContext, IDisposable?&gt;?</code></td>
<td><code>null</code></td>
<td>각 <code>IScheduler</code> 호출로 요청하여 저장을 시작하거나 작성합니다. 애플리케이션의 트랜잭션을 나열합니다. <code>AcceptEnlistedTransactions</code>가 필요합니다. 코드 만. 각 콜러없이 Enlisting을 참조하십시오. <a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library#enlisting-without-each-caller-asking">↗ 각 콜러가 묻지 않고 Enlisting</a></td>
</tr>
<tr>
<td><code>DoubleCheckLockMisfireHandler</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>재검사는 잘못을 취급하기 전에 자물쇠를 검사합니다.</td>
</tr>
<tr>
<td><code>UseBackgroundThreads</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>프로세스를 살아 남기지 않는 배경 스레드에 misfire 핸들러와 클러스터 관리자를 실행합니다. 그들은 유일한 실제 스레드 Quartz 생성입니다.</td>
</tr>
<tr>
<td><code>SchemaProvisioning</code></td>
<td><code>SchemaProvisioning</code></td>
<td><code>Validate</code></td>
<td>시작: <code>None</code> 아무것도, <code>Validate</code> 예상 테이블 존재 확인, <code>CreateIfMissing</code>는 누락하고 그 다음 체크를 생성.</td>
</tr>
<tr>
<td><code>SelectWithLockSql</code></td>
<td>문자열?</td>
<td>아무도</td>
<td>행 잠금 문 삭제; SQL Server의 <code>WITH (UPDLOCK,ROWLOCK)</code> 양식에 SQL Server의 X 1 기본. 잠금을 참조하십시오. <a href="#/quartz-4.x/configuration/reference#locking">↗ Locking</a></td>
</tr>
<tr>
<td><code>OpenConnection</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>주변 교통 저장소이 연결이 생성되는지 여부. 아래 참조.</td>
</tr>
<tr>
<td><code>ClusterObserver</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>노드가 없는 클러스터의 저장 및 스케줄러 이름을 공유하는 스케줄러: <code>Start()</code>는 저장소의 시작 전에 거부되며 <code>QueryClusterNodes()</code>는 노드를 검사하는 것을 나열합니다. 데이터베이스, 클러스터 또는 (4.11)로 잠금합니다. <code>UseClusterObserver()</code>는 그것을 놓습니다. 에 추가 4.9.2. <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">일정을 작성하는 프로세스</a>를 참조하십시오.</td>
</tr>
</tbody></table>
<ul>
<li><strong>CommandTimeout</strong>: 각 공급자의 기본, 보통 30 초를 놓지 않는. ADO.NET은 전체 초를 계산하므로 값은 <code>00:00:01.500</code>이 2 초가 됩니다. 아래를 돌리면 <code>0</code>으로 하위 두번째 값을 턴합니다. 즉, "timeout"을 의미합니다.</li>
<li><strong>LockWaitWarningThreshold</strong>: 한번에 한번에 인수, 잠금을 naming하고 지금까지 기다리십시오. 블록된 문이 반환되지 않고 던지는 것을 막기 때문에 노드의 유일한 보고서입니다. 대기를 종료하지 않습니다. <code>CommandTimeout</code> 또는 잠금 문에서 대기 시간. <code>null</code>가 꺼집니다. 0은 거부됩니다. Gone이 연결하여 잠금을 해제하십시오. <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">↗ Gone이 연결에 의해 잠금을 해제합니다</a></li>
<li><strong>DbRetryInterval</strong>: 체크 인 루프는 실패한 체크 인이 한 번 기다리는 것은 동료가 (<code>CheckinInterval</code> + <code>CheckinMisfireThreshold</code>)를 줄 창을 보냈다. 그 창에서 그것은 곧 retries, 그리고이 단지 대기를 캡.</li>
<li><strong>MaxTransientRetries</strong>: 일시적으로 드라이버의 <code>DbException.IsTransient</code>를 의미한다; 클래스 <code>40</code> ("전환 롤백": 직렬화 실패 또는 deadlock, 어느 공급자가 그것을보고), <code>40002</code>를 제외하고, 같은 방식으로 실패하는 헌트 변형 위반; SQL Server의 일시적 오류 번호; SQLite의 바쁜 및 잠금 코드; 또는 타이머.</li>
<li><strong>IsTransient</strong>: 먼저 상담하고 만 첨가제 — <code>false</code>는 내장 목록으로 떨어졌다, 그래서 그것은 이미 재스트 Quartz를 중지 할 수 없습니다. 저장소의 자신의 예외를받습니다; <code>GetBaseException()</code> 드라이버에 도달합니다. delegate에 대한 <code>quartz.*</code> 키가 없습니다.</li>
<li><strong>MaxConsecutiveFireFailures</strong>: 재기절이 치료되지 않을 이유에 실패한 실행를 계산하고, 일정이 <code>MisfireThreshold</code> 당 한 번에, 가장 불쾌한 상태. 트리거는 <code>ERROR</code>에 저장되며, <code>TriggerInError</code>를 듣고, 이벤트 <strong>3050</strong>은 로그입니다. <a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">불에 실패하는 트리거</a>를 보십시오.<ul>
<li>계산되지 않음 : 일시적 실패, 전체 배치의 실패, 실패한 취득. 데이터베이스 아웃리지는 먼저 취득 실패, 그래서 아무것도 주차.</li>
<li>어떤 노드에서, 어떤 노드에서, 다시 계산을 시작합니다.</li>
<li>각 노드는 혼자서, 클러스터가 노드당 이 많은 시간을 트리거 할 수 있도록 합니다.</li>
<li>정말 일시적으로 <code>IsTransient</code>에 속한 실패는 대신에 retries.</li>
</ul>
</li>
<li><strong>TransactionIsolationLevel</strong>: <code>ReadCommitted</code> 기본값은 Quartz의, 공급자의 (제공자는 다를 수 있음). SQLite에서 <code>Serializable</code>에 강제. 애플리케이션을 통합하여 애플리케이션의 레벨에서 실행하는 애플리케이션을 무시합니다.</li>
<li><strong>SelectWithLockSql</strong>은 저장이 데이터베이스 잠금 핸들러를 자체에 구축 할 때만 읽습니다.</li>
<li><strong>OpenConnection</strong>은 <code>ExternalTransactionJobStore</code>에 의해만 읽습니다, 저장 <code>UsePersistentStore(store =&gt; store.UseAmbientTransactions())</code>는 선택합니다. 그것은 <code>quartz.jobStore.openConnection</code>에 의해 뿐 아니라 섹션 입장에 의해 기록됩니다.</li>
</ul>
<p>사용자 정의 트리거 지속 delegate는 <code>UsePersistentStore(s =&gt; s.UseTriggerPersistenceDelegate&lt;T&gt;())</code>로 등록되어 옵션이 아닙니다. 레거시 <code>quartz.jobStore.driverDelegateInitString</code> 키는 동일한 등록으로 번역합니다.</p>
<h3 id="databases">데이터베이스</h3>
<table>
<thead>
<tr>
<th>메서드</th>
<th>데이터베이스</th>
<th>드라이버 패키지를 프로젝트에 참조합니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseSqlServer</code></td>
<td>Microsoft SQL Server</td>
<td><code>Microsoft.Data.SqlClient</code></td>
</tr>
<tr>
<td><code>UsePostgres</code></td>
<td>PostgreSQL</td>
<td><code>Npgsql</code></td>
</tr>
<tr>
<td><code>UseMySql</code></td>
<td><code>MySql.Data</code> 드라이버를 사용하여 <code>MySQL</code></td>
<td><code>MySql.Data</code></td>
</tr>
<tr>
<td><code>UseMySqlConnector</code></td>
<td><code>MySQL</code> 드라이버를 사용하여 <code>MySqlConnector</code></td>
<td><code>MySqlConnector</code></td>
</tr>
<tr>
<td><code>UseOracle</code></td>
<td>Oracle</td>
<td><code>Oracle.ManagedDataAccess.Core</code></td>
</tr>
<tr>
<td><code>UseFirebird</code></td>
<td>Firebird</td>
<td><code>FirebirdSql.Data.FirebirdClient</code></td>
</tr>
<tr>
<td><code>UseSqlite</code></td>
<td>SQLite, Microsoft.Data.Sqlite 드라이버를 사용하여</td>
<td><code>Microsoft.Data.Sqlite</code></td>
</tr>
<tr>
<td><code>UseSystemDataSqlite</code></td>
<td>레거시 System.Data.SQLite 드라이버를 사용하여 SQLite</td>
<td><code>System.Data.SQLite.Core</code></td>
</tr>
<tr>
<td><code>UseGenericDatabase</code></td>
<td>다른 것들, 일반적인 SQL 방언과; 자신의 드라이버를 설명 할 수 있는 유일한 것 <a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">↗ 드라이버 Quartz을 설명하는 것은 몰랐다</a></td>
<td>당신의 운전사는 안으로 발송합니다</td>
</tr>
</tbody></table>
<p>Quartz 참조 이러한 패키지의 아무도; 애플리케이션은 자체를 추가. <a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">누락 된 드라이버 패키지</a>를 참조하십시오.</p>
<p>SQL Server에서 잠금 해제 실행 라운드는 2 개 이상의 라이브 4.7 노드 및 <a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot">READ_COMMITTED_SNAPSHOT</a>의 클러스터가 필요합니다. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">↗ Lock-free 실행 라운드</a></p>
<p>각은 연결 문자열을 가져 오거나 <code>DataSourceOptions</code> 이상의 콜백을 갖는다.</p>
<pre data-lang="csharp"><code>store.UseSqlServer(connectionString);
store.UseSqlServer(db =&gt; db.ConnectionStringName = "Scheduler");</code></pre>
<p>대신 컨테이너에 <code>DbDataSource</code>을 통해 연결하려면 <code>store.UseSqlServer(db =&gt; db.UseRegisteredDataSource = true)</code>를 설정합니다.</p>
<h4 id="naming-a-driver-or-handing-over-its-factory">운전사를 둥글거나, 그 공장에 손을 내기</h4>
<p>이름의 위 두 개의 철자. <code>SqlServer</code>는 연결, 명령 및 매개 변수 유형의 설명에 대한 설명을 즉석으로, Quartz는 문자열에서 이러한 유형을 해결, 그것은 드라이버 패키지를 참조하기 때문에. 가장 많이 사용하는 애플리케이션</p>
<p>트리밍 또는 네이티브 AOT 애플리케이션은 의존 할 수 없습니다 : 트리머는 유형 이름을 따르지 않으며 그 점에 점유 된 것을 제거하고, 등록은 컨테이너가 <code>Cannot instantiate type which has no empty constructor</code>로 내장 된 동안 실패합니다. 위의 모든 방법은 드라이버의 <code>DbProviderFactory</code>를 가지고 있습니다.</p>
<pre data-lang="csharp"><code>store.UseSqlServer(SqlClientFactory.Instance, connectionString);
store.UsePostgres(NpgsqlFactory.Instance, connectionString);
store.UseMySqlConnector(MySqlConnectorFactory.Instance, connectionString);
store.UseSqlite(SqliteFactory.Instance, connectionString);
store.UseSystemDataSqlite(SQLiteFactory.Instance, connectionString);
store.UseFirebird(FirebirdClientFactory.Instance, connectionString);
store.UseMySql(MySqlClientFactory.Instance, connectionString);</code></pre>
<p>공장 연결, 연결 명령, 명령의 매개 변수를 생성, 그래서 아무것도 이름이 또는 반사에 의해 내장. 공급자 이름은 여전히 당신을 위해 선택, 그것이 드라이버가 매개 변수를 어떻게 쌓아 결정, 하지만 그 설명의 일부는 어떤 유형이 읽기.</p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>Use&lt;Db&gt;(connectionString)</code></td>
<td>일반 케이스. Carries <code>[RequiresUnreferencedCode]</code>, 그래서 트리밍 게시 보고서.</td>
</tr>
<tr>
<td><code>Use&lt;Db&gt;(factory, connectionString)</code></td>
<td><code>PublishTrimmed</code> 또는 <code>PublishAot</code> 또는 어느 곳에서도 문자열에서 해결된 유형을 원하지 않습니다.</td>
</tr>
<tr>
<td><code>db.UseRegisteredDataSource = true</code></td>
<td>컨테이너의 <code>DbDataSource</code>은 이미 연결 세부 사항이 있습니다. - 풀링, 유형 매퍼, 로깅. 또한 유형 이름의 무료.</td>
</tr>
</tbody></table>
<p>Oracle은 Quartz이 반사 및 공장 이름에 의해 세 가지 유형에 도달하기 때문에 공장보다 더 많은 것을 필요로합니다. 코드에 대해 말하십시오.</p>
<pre data-lang="csharp"><code>store.UseOracle(
    OracleClientFactory.Instance,
    connectionString,
    configureCommand: command =&gt; ((OracleCommand) command).BindByName = true,
    configureBinaryParameter: parameter =&gt; ((OracleParameter) parameter).OracleDbType = OracleDbType.Blob,
    configureLargeTextParameter: parameter =&gt; ((OracleParameter) parameter).OracleDbType = OracleDbType.Clob);</code></pre>
<ul>
<li><code>configureCommand</code>, ODP.NET가 위치에 의해 매개 변수를 바인딩하고 저장소는 잘못된 열을 읽습니다.</li>
<li><code>configureBinaryParameter</code>없이, 2 킬 바이트 이상 작업 데이터지도가 적합하지 않을 것입니다, 드라이버는 <code>DbType.Binary</code>에서 <code>OracleDbType.Raw</code>로, <code>Blob</code>가 아닌.</li>
<li><code>configureLargeTextParameter</code>이 없다면 4,000 바이트 이상의 캡처 로그가 <code>ORA-01461</code>로 기록 된 기록을 실패합니다. 문자열은 <code>Varchar2</code>로 경계되기 때문입니다. <code>UseExecutionHistory()</code> 및 <code>UseExecutionLogCapture()</code>에서만 문제입니다. <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">↗ 작업의 로그 라인을 유지</a></li>
</ul>
<p>공장이 당신을 위해 3개를 전부 통과하는 대신 운전사를 남기기.</p>
<p>공장 하중 초과는 연결 문자열을 직접 가져, 그래서 <code>ConnectionStringName</code> 적용되지 않습니다; <code>IConfiguration</code>에서 연결 문자열을 읽고 그것을 전달합니다.</p>
<h4 id="postgresql-discard-all-on-every-connection-return"><code>PostgreSQL</code> : <code>DISCARD ALL</code>을 모든 연결 반환에</h4>
<p>Npgsql은 <code>DISCARD ALL</code>을 전송하여 반품에 풀 연결 재설정 : 서버가 자체 거래로 기록 된 한 왕복, 그래서 <code>PostgreSQL</code>는 거래 Quartz가 열 두 배에 대해 계산합니다. 출하된 기본은 3개의 연결(액체, 실행 및 완료는 별도의 거래)를 빌려서 Quartz 배포판의 <code>pg_stat_database</code> 판독을 3개의 <code>DISCARD ALL</code> 왕복과 3개의 추가 커밋을 비용으로 합니다.</p>
<p><code>No Reset On Close=true</code> 연결 문자열에서 해제:</p>
<pre data-lang="text"><code>Host=db;Database=quartznet;Username=quartz;Password=…;No Reset On Close=true</code></pre>
<p><code>fsync=on</code>, 풀 사이즈 10(<code>dotnet run -c Release --project src/Quartz.Benchmark -- --one-off-census</code>)와 <code>PostgreSQL</code> 15.1에 대하여 500개 원오프 실행의 배수에 측정:</p>
<table>
<thead>
<tr>
<th></th>
<th align="right">회계 당 커밋</th>
<th align="right">회계 당 진술</th>
</tr>
</thead>
<tbody><tr>
<td>기본을 배송합니다.</td>
<td align="right">6.01</td>
<td align="right">23.0</td>
</tr>
<tr>
<td><code>No Reset On Close=true</code>과</td>
<td align="right">3.01</td>
<td align="right">20.0</td>
</tr>
</tbody></table>
<p>연결 문자열 결정이며 Quartz은 당신을 위해 변경하지 않습니다.</p>
<ul>
<li>루프백 위에, 초당 실행를 넘어 이동하지 않았다. 네트워크, 또는 관리 된 데이터베이스의 연결 프록시 뒤에, 계산 당 3 개의 약간의 둥근 여행을 측정.</li>
<li>세션 상태를 나르는 풀에 연결 반환: <code>SET</code> 문, 준비된 문, 듣기/등록, 임시 테이블. Quartz 세트는 아무도, 그래서 그것은 Quartz 용도만 데이터 소스에 안전합니다 — 세션 상태를 설정하는 응용 코드와 공유되지 않습니다.</li>
</ul>
<h4 id="describing-a-driver-quartz-does-not-know">드라이버 Quartz을 설명하는 것은 몰랐다</h4>
<p>공급자 이름 (<code>SqlServer</code>, <code>Npgsql</code>, ...) ADO.NET 드라이버의 설명 이름 : 즉, 매개 변수가 명명되는 방법, 그리고 값이 "binary Column"을 의미하는 방법, 즉, 연결, 명령 및 매개 변수 유형. Quartz는 위의 모든 데이터베이스에 대한 설명을 제공합니다. 다른 모든 경우 <code>UseGenericDatabase</code> 통화의 드라이버를 설명합니다.</p>
<pre data-lang="csharp"><code>store.UseGenericDatabase("MyDatabase", connectionString, () =&gt; new DbMetadata
{
    ProductName = "My Database",
    AssemblyName = typeof(MyConnection).Assembly.FullName,
    ConnectionType = typeof(MyConnection),
    CommandType = typeof(MyCommand),
    ParameterType = typeof(MyParameter),
    ParameterDbType = typeof(MyDbType),
    ParameterDbTypePropertyName = nameof(MyParameter.MyDbType),
    ParameterNamePrefix = "@",
    ExceptionType = typeof(MyException),
    UseParameterNamePrefixInParameterCollection = true,
    BindByName = true,
    DbBinaryTypeName = "VarBinary",
});</code></pre>
<p>4-argument overload는 연결 문자열 대신 <code>DataSourceOptions</code> 콜백을 걸립니다. 즉, 지정된 연결 문자열을 가진 기술 드라이버.</p>
<p>자체 공장을 통해 도달 한 드라이버는 동일한 방법을 설명하고 공급자 이름을 필요로하지 않습니다 :</p>
<pre data-lang="csharp"><code>store.UseGenericDatabase(MyFactory.Instance, connectionString, new DbMetadata
{
    ProductName = "My Database",
    ParameterNamePrefix = "@",
    UseParameterNamePrefixInParameterCollection = true,
    BindByName = true,
    ConfigureBinaryParameter = parameter =&gt; ((MyParameter) parameter).MyDbType = MyDbType.Blob,
});</code></pre>
<ul>
<li><code>ConfigureCommand</code>과 <code>ConfigureBinaryParameter</code>는 <code>DbMetadata</code>에 두 가지 유형의 솔기입니다. <code>CommandType</code>과 <code>ParameterType</code>를 반영하여 이름 경로가 어떤 의미인지, 그래서 이름을 입력하지 않는 설명은 여전히 완료. 어느 것일지도 모른다: 해무도 없는 바이너리 매개 변수는 <code>DbType.Binary</code>로 경계되어 있으며, 모든 드라이버는 공장지도 자체를 발송합니다.</li>
<li><code>DbLargeTextTypeName</code>과 <code>ConfigureLargeTextParameter</code>는 실행 기록의 캡처 로그에 동일하다고 말하며, 문자열 매개 변수가 큰 텍스트 열 (Oracle's <code>Clob</code>)에 도달 할 수 없다는 드라이버를 위해. 설정되지 않은, 로그는 문자열로 경계, 다른 모든 배송 드라이버가 걸립니다.</li>
<li>설명은 컨테이너 등록, 프로세스 전체 상태, 그래서 하나의 프로세스에 두 개의 컨테이너는 공급자 이름에 동의하지 않습니다. 1개의 콘테이너 안에 이름은 1개의 것을 의미합니다; 2개의 스케줄러 필요는 2개의 운전사 사용 2개의 이름.</li>
<li>Quartz 이미 배가 대체하는 이름을 설명합니다. <code>quartz.dbprovider.*</code> 키에 코드에 등록 된 설명. 여러 드라이버는 여러 통화를 의미, 이름 당 하나.</li>
</ul>
<p>속성과 같은 설명, 3.x 양식, 이제 <code>IConfiguration</code>을 통해 읽으십시오 :</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.dbprovider.MyDatabase.productName": "My Database",
    "quartz.dbprovider.MyDatabase.connectionType": "MyNamespace.MyConnection, MyDriver",
    "quartz.dbprovider.MyDatabase.commandType": "MyNamespace.MyCommand, MyDriver",
    "quartz.dbprovider.MyDatabase.parameterType": "MyNamespace.MyParameter, MyDriver",
    "quartz.dbprovider.MyDatabase.parameterDbType": "MyNamespace.MyDbType, MyDriver",
    "quartz.dbprovider.MyDatabase.parameterDbTypePropertyName": "MyDbType",
    "quartz.dbprovider.MyDatabase.parameterNamePrefix": "@",
    "quartz.dbprovider.MyDatabase.exceptionType": "MyNamespace.MyException, MyDriver",
    "quartz.dbprovider.MyDatabase.useParameterNamePrefixInParameterCollection": "true",
    "quartz.dbprovider.MyDatabase.bindByName": "true",
    "quartz.dbprovider.MyDatabase.dbBinaryTypeName": "VarBinary"
  }
}</code></pre>
<h3 id="locking">Locking</h3>
<p>잠금 핸들러를 해제하고 저장은 데이터베이스를 알고있다 : 클러스터 관찰자가 될 때 클러스터가 붙을 때 데이터베이스 행 잠금, 또는 <code>UseDbLocks</code>이 켜지면, in-process 모니터 그렇지 않으면. <code>UseLockHandler&lt;T&gt;()</code> overrides; <code>UseLockHandler(factory)</code>는 <code>UseRedisLockHandler()</code>가 있어야하는 핸들러와 동일합니다.</p>
<ul>
<li><code>SelectWithLockSql</code>은 핸들러에 속합니다. 저장소은 자체를 구축합니다. <code>UseLockHandler</code>의 핸들러는 자체 생성기를 통해 성명을 취하므로 옵션이 사용하지 않고 저장은 시작시 경고를 기록합니다.</li>
<li><code>SelectWithLockSql</code>은 서버 측 잠금 대기 시간 이동이 Oracle에서 유일한 장소 인 유일한 곳이기도합니다. <code>FOR UPDATE WAIT 20</code>가 잠금을 해제하는 대신 <code>ORA-30006</code>로 실패한 성명은 잠금이 해제됩니다. Gone은 연결에 의해 잠금을 해제합니다. <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">↗ Gone이 연결에 의해 잠금을 해제합니다</a></li>
<li><code>UseSerializer</code>은 저장을 소유하는 스케줄러에 대한 등록. <code>ILockHandler</code> 또는 <code>IObjectSerializer</code>는 <code>Services</code>에 직접 등록되어 컨테이너에 등록되어 있으며, 지정된 스케줄러가 볼 수 없습니다.</li>
<li>저장소는 일정한 모든 핸들을 알려줍니다., 그리고 그것의 시계와 <code>CommandTimeout</code>, <code>ILockHandler.Initialize(LockHandlerContext)</code>를 통해 첫 번째 자물쇠; 당신의 자신의 핸들러는 그들을 위해 구성하지 않습니다.</li>
<li>클러스터링 저장소에 타임아웃을 설정: 잠금 문이 올 때까지 행 일정을 해제하지 않고 중단 된 동료 뒤에 <code>QRTZ_LOCKS</code>에 노드 대기.</li>
</ul>
<h3 id="data-source">데이터 소스</h3>
<p><code>DataSourceOptions</code>, <code>Quartz:DataSource</code>에서 경계.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>Provider</code></td>
<td>string</td>
<td>사용 설명서. 데이터베이스 방법에 의해 설정; 아래 일정을 참조, 그리고 드라이버 Quartz 설명하지 않습니다. <a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">↗ 드라이버 Quartz을 설명하는 것은 몰랐다</a></td>
</tr>
<tr>
<td><code>ConnectionString</code></td>
<td>문자열?</td>
<td>연결 문자열. <code>ConnectionStringName</code>에 대한 precedence를 가져 가라.</td>
</tr>
<tr>
<td><code>ConnectionStringName</code></td>
<td>문자열?</td>
<td><code>IConfiguration</code>에서 해결하는 연결 문자열.</td>
</tr>
<tr>
<td><code>UseRegisteredDataSource</code></td>
<td>bool</td>
<td>연결은 컨테이너의 unkeyed <code>DbDataSource</code>에서 온다. 연결 문자열 설정에서 승리.</td>
</tr>
<tr>
<td><code>DataSourceServiceKey</code></td>
<td>대상?</td>
<td><code>DbDataSource</code>의 서비스 키, 여러 컨테이너를 들고. <code>UseRegisteredDataSource</code>를 의미한다. 코드 만.</td>
</tr>
<tr>
<td><code>DataSourceFactory</code></td>
<td>Func&lt;IServiceProvider, <code>DbDataSource</code>&gt;는?</td>
<td><code>DbDataSource</code>을 직접 공급합니다. 위 두 개 이상의 승리. 코드 만.</td>
</tr>
</tbody></table>
<p>공급자 이름은 Quartz 배 <code>DataSourceOptions.Providers</code>에 상수로, 설명을 배로합니다.</p>
<table>
<thead>
<tr>
<th>Constant</th>
<th>값</th>
<th>드라이버</th>
</tr>
</thead>
<tbody><tr>
<td><code>DataSourceOptions.Providers.SqlServer</code></td>
<td><code>SqlServer</code></td>
<td><code>Microsoft.Data.SqlClient</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Npgsql</code></td>
<td><code>Npgsql</code></td>
<td><code>Npgsql</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.MySql</code></td>
<td><code>MySql</code></td>
<td><code>MySql.Data</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.MySqlConnector</code></td>
<td><code>MySqlConnector</code></td>
<td><code>MySqlConnector</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Oracle</code></td>
<td><code>OracleODPManaged</code></td>
<td>ODP.NET 관리</td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Sqlite</code></td>
<td><code>SQLite-Microsoft</code></td>
<td><code>Microsoft.Data.Sqlite</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.SystemDataSqlite</code></td>
<td><code>SQLite</code></td>
<td><code>System.Data.SQLite</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Firebird</code></td>
<td><code>Firebird</code></td>
<td><code>FirebirdSql.Data.FirebirdClient</code></td>
</tr>
</tbody></table>
<p><code>Provider</code>은 문자열, enum이 아닌, 설정이 열려 있기 때문에: <code>UseGenericDatabase</code>는 드라이버 Quartz는 모른다.</p>
<p>컨테이너에 등록 된 <code>DbDataSource</code>을 통해 연결하려면 <code>AddNpgsqlDataSource</code>의 예 :</p>
<pre data-lang="csharp"><code>services.AddNpgsqlDataSource(connectionString);
services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UsePostgres(db =&gt; db.UseRegisteredDataSource = true);
}));</code></pre>
<p><code>UseRegisteredDataSource</code>은 컨테이너의 한 개의 unkeyed <code>DbDataSource</code>에 대해 묻습니다. 이는 하나의 데이터베이스와 애플리케이션에 적합합니다. 여러 개의 컨테이너 (연속 당 스케줄러, 또는 애플리케이션의 옆에있는 기자 회견) 키, <code>DataSourceServiceKey</code>이 저장소의 키 이름을 가진:</p>
<pre data-lang="csharp"><code>services.AddNpgsqlDataSource(tenantA, serviceKey: "tenant-a");
services.AddNpgsqlDataSource(tenantB, serviceKey: "tenant-b");

services.AddQuartz("tenant-a", q =&gt; q.UsePersistentStore(store =&gt;
    store.UsePostgres(db =&gt; db.DataSourceServiceKey = "tenant-a")));
services.AddQuartz("tenant-b", q =&gt; q.UsePersistentStore(store =&gt;
    store.UsePostgres(db =&gt; db.DataSourceServiceKey = "tenant-b")));</code></pre>
<p>등록보다 오히려 빌드하는 데이터 소스는 <code>DataSourceFactory</code>에서 간다. 이는 모두 승리 :</p>
<pre data-lang="csharp"><code>store.UsePostgres(db =&gt; db.DataSourceFactory = _ =&gt; BuildDataSource());</code></pre>
<ul>
<li>둘 다 부호에서 놓입니다: 서비스 열쇠는 어떤 목표든지 일 수 있고 공장은 delegate, 어떤 윤곽 바인더가 생성할 수 있는지. 어느 쪽이든 Quartz은 연결 문자열이 필요하지 않습니다.</li>
<li>이 경로에서 연결은 명령을 만들 수 있으므로 드라이버 설명이 아니라 <code>NpgsqlDataSource</code>의 유형 매퍼 인 로깅, 복합 유형 등록이 구성되며 Quartz의 문에 적용됩니다.</li>
</ul>
<p>저장 데이터 소스는 일정한 후에 이름을 붙이고, 또는 <code>quartz</code>는 기본 스케줄러를 위해 이름을 붙입니다. 명시적으로 이름을 하려면, 데이터베이스를 선택하기 전에 <code>store.UseDataSource("reporting-db")</code>를 호출 (이름은 데이터 소스가 구성되면 고정) - 두 개의 저장소이 동일한 <code>Quartz:DataSource:&lt;name&gt;</code> 설정을 읽거나, 선택의 이름으로 설정이 생길 때.</p>
<p>3개의 자료 근원 항목:</p>
<ul>
<li><code>UseDataSource(configure)</code>은 하나의 정의 : 드라이버, 데이터베이스에 도달하는 방법. 데이터베이스 방법은 그것을 위해 간결합니다.</li>
<li><code>UseDataSource(name)</code>은 <code>Quartz:DataSource:&lt;name&gt;</code> 섹션과 같은 다른 곳에서 설정을 등록하기 위해 이름을 지정합니다.</li>
<li>연결이 <code>DataSourceOptions</code>에 설정되어 다른 방법으로는 안됩니다.</li>
</ul>
<h4 id="bringing-your-own-connection-provider">자신의 연결 공급자를 가져 오는 설명</h4>
<p>연결이 기술될 수 없을 때 - 풀 또는 압흔 회전 공장, 또는 연결이 생성 후 설정하는 드라이버 - 손으로 Quartz 그 객체를 만드는:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);          // still selects the driver delegate
    store.UseConnectionProvider&lt;MyDbProvider&gt;();   // …but connections come from here
}));</code></pre>
<ul>
<li><code>UseConnectionProvider(factory)</code>은 건물을 필요로 하는 공급자를 위해 동일합니다.</li>
<li>그것은 defers보다 오히려 대체하는 하나의 빌더 방법입니다 : 그것은 하나의 순서에 데이터베이스 방법의 공급자에 승리.</li>
<li>그것은 또한 저장소의 데이터 소스를 이름, 그래서 그것은 자신의 전체 구성입니다; 데이터베이스 방법은 드라이버 delegate를 선택.</li>
<li>공급자는 저장소을 소유하는 스케줄러에 속합니다. <code>IDbProvider</code>에 등록 된 <code>Services</code>는 컨테이너의이며, 지명 된 스케줄러는 그것을 볼 수 없습니다.</li>
</ul>
<p>속성으로, 3.x 철자, 여전히 읽기 :</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.jobStore.dataSource": "myDs",
    "quartz.dataSource.myDs.connectionProvider.type": "MyNamespace.MyDbProvider, MyAssembly"
  }
}</code></pre>
<h3 id="clustering">클러스터링</h3>
<p>여러 스케줄러는 하나의 데이터베이스를 공유하고 노드의 트리거는 다이가 죽으면 다른 것으로 복구됩니다. 모든 노드는 동일한 <code>InstanceName</code>과 다른 <code>InstanceId</code>를 사용합니다.</p>
<p><code>ClusteringOptions</code>, <code>Quartz:JobStore:Clustering</code>에서 경계 - 클러스터링 만 구성됩니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>Enabled</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>클러스터 공유에 참여합니다. <code>UseClustering()</code>은 그것을 설정합니다.</td>
</tr>
<tr>
<td><code>CheckinInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:07.5</code></td>
<td>그것이 살아 있는 노드 레코드는 얼마나 자주.</td>
</tr>
<tr>
<td><code>CheckinMisfireThreshold</code></td>
<td>TimeSpan</td>
<td><code>00:00:07.5</code></td>
<td>노드가 실패하기 전에 그레이스 기간이 처리됩니다. 노드의 자체가 실패한 체크 인은 내부에 재발되므로 짧은 데이터베이스 blip가 노드를 얻지 않습니다.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        options.InstanceName = "core";
        options.GenerateInstanceId = true;
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseClustering(cluster =&gt;
        {
            cluster.CheckinInterval = TimeSpan.FromSeconds(10);
            cluster.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
        });
    });
});</code></pre>
<p><code>UseClustering()</code>은 데이터베이스 잠금을 가능하게합니다. 클러스터링은 사용하지 않습니다.</p>
<h2 id="serialization">직렬화 설명</h2>
<p>어떤 영구 저장소가 <code>IObjectSerializer</code>을 통해 문자열로 쓸 수 없습니다. 이름이 붙지 않는 저장 <code>SystemTextJsonObjectSerializer</code>, 드라이버 delegate와 같은 가을백으로 등록, 그래서 <code>UseSystemTextJsonSerializer()</code> 인수가 아무것도 변경하지 않습니다. 두 개의 호출은 무언가를 변경합니다.</p>
<pre data-lang="csharp"><code>// Newtonsoft.Json, from the Quartz.Serialization.Newtonsoft package: what reads data
// a 3.x scheduler's Newtonsoft serializer wrote
store.UseNewtonsoftJsonSerializer();

// System.Text.Json with something to say about it — a trigger or calendar type of
// your own that the built-in serializers do not know
store.UseSystemTextJsonSerializer(json =&gt;
    json.AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer()));</code></pre>
<h2 id="scheduling">Scheduling</h2>
<p><code>SchedulingOptions</code>, <code>Quartz:Scheduling</code>에서 경계 : 코드 또는 <code>Quartz:Schedule</code> 섹션에서 등록 된 작업 및 트리거가 동일한 이름 아래 저장소에 존재하고 저장 된 것으로 알려진 경우 발생한다. 스케줄링 파일 자체 <a href="#/quartz-4.x/configuration/json#processingdirectives">ProcessingDirectives</a>는 선언을 결정합니다. <code>PruneUndeclaredInGroups</code>만 계산합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>OverwriteExistingData</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>등록은 저장된 작업 또는 트리거를 같은 이름으로 대체합니다. <code>IgnoreDuplicates</code> 설정은 기본값을 해제합니다.</td>
</tr>
<tr>
<td><code>IgnoreDuplicates</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>기존 이름은 던지고 대신 건너 뛰고 있습니다. <code>OverwriteExistingData</code>을 꺼냅니다. 둘 다 명시적으로 시작될 때 두 가지를 두십시오.</td>
</tr>
<tr>
<td><code>ExistingTriggers</code></td>
<td><code>ExistingTriggerHandling</code></td>
<td><code>Default</code></td>
<td>트리거 전용 : <code>Keep</code>은 저장 된 선언 트리거를 그대로두고 <code>Replace</code>는 선언을 저장합니다. <code>Default</code>는 위의 두 가지를 따릅니다. 1개의 트리거는 그렇지 않으면 말할 수 있습니다. 작업자가 변경되는 것을 계속하십시오. 4.11에 추가 <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">↗ 연산자가 변경되는 것을 계속</a></td>
</tr>
<tr>
<td><code>ScheduleTriggerRelativeToReplacedTrigger</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>대체된 트리거의 다음 실행 시간은 오래된 트리거의 마지막 실행 시간에서 계산됩니다.</td>
</tr>
<tr>
<td><code>PruneUndeclaredInGroups</code></td>
<td><code>List&lt;string&gt;</code></td>
<td>empty</td>
<td>그룹은 선언을 소유합니다. 첫 번째 시작에서 지속점, 저장 작업 또는 트리거 자신의 범위에서 선언 이름이 삭제되지 않습니다. 4.9에 추가</td>
</tr>
</tbody></table>
<p>이 저장 파일이나 등록을 비교합니다. 그 중 하나는 동일한 작업을 선언하거나 키 두 번 트리거 한 스케줄링 데이터 파일, 항상 오류가 — <a href="#/quartz-4.x/configuration/json#processingdirectives">ProcessingDirectives</a>을 참조하십시오.</p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.IgnoreDuplicates = true);</code></pre>
<p><code>PruneUndeclaredInGroups</code>는 소유합니다:</p>
<ul>
<li>목록 그룹에 있는 각 저장한 일, 그것의 트리거로;</li>
<li>모든 저장 트리거에 나열된 그룹, 어떤 작업의 그룹;</li>
<li>나열된 그룹에 선언 된 작업의 모든 트리거, 트리거의 그룹.</li>
</ul>
<p>수동 실행, <code>ScheduleJob&lt;TJob, TInput&gt;</code>의 1-offs를 종료하고 스케줄러의 자체 트리거가 유지됩니다. Pruning은 하나의 버전이 실행되는 배포에 속합니다. 이전 선언으로 시작하는 노드는 이름을 다시 저장합니다. 더 이상 선언하지 않는 코드를 제거하십시오. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares">↗ 코드가 더 이상 선언되지 않은 것을 제거</a></p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.PruneUndeclaredInGroups.Add("reports"));</code></pre>
<h2 id="job-factory">일 공장</h2>
<p>기본 작업은 컨테이너에서 해결되므로, 발포 당 범위에서 작업은 범위의 의존도를 취할 수 있습니다. 공장을 교체하려면</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseJobFactory&lt;MyJobFactory&gt;());</code></pre>
<p>그것을 유지하고 범위를 추가하려면 다음과 같습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureJobScope((scope, bundle, scheduler) =&gt; { /* … */ }));</code></pre>
<h2 id="type-loader">Type loader</h2>
<p><code>TypeLoaderOptions</code>, <code>Quartz:TypeLoader</code>에서 경계. 한 <code>ITypeLoader</code>가 컨테이너의 모든 스케줄러를 컨테이너에 봉사하기 때문에 컨테이너의 하나의 옵션 유형.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>Aliases</code></td>
<td><code>Dictionary&lt;string, string&gt;</code></td>
<td>empty</td>
<td>더 이상 존재하지 않는 유형의 이름을 저장하거나 구성하는 것과 같이, 그것을 대체하는 유형에.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseTypeLoader(loader =&gt;
    loader.Map("Acme.Jobs.NightlyReport, Acme.Jobs", typeof(NightlyRollupJob))));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "TypeLoader": {
      "Aliases": {
        "Acme.Jobs.NightlyReport, Acme.Jobs": "Acme.Jobs.NightlyRollupJob, Acme.Jobs"
      }
    }
  }
}</code></pre>
<ul>
<li>별명은 Quartz가 실행 시간에 입력을 턴하는 곳을 적용합니다: XML 또는 JSON 스케줄링 데이터, <code>quartz.plugin.&lt;name&gt;.type</code> 키에 이름을 붙인 저장 <code>JOB_CLASS_NAME</code>.</li>
<li>스케줄러의 자체 구성품을 묶는 플랫키는 서비스 컬렉션이 내장되어 있기 때문에 옵션이 존재하기 전에, 별칭이 없습니다.</li>
<li>대상 이름의 별명으로 로드 가능한 유형이 시작시 옵션 유효성을 실패합니다.</li>
<li>트리밍에서 대상을 게시하려면 등록 유형이 있어야 합니다. <code>Map(name, typeof(T))</code>은 그것을 등록하고, 구성 별칭은하지 않습니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">기능 스위치</a>를 참조하십시오.</li>
<li>아무것도 작성되지 않습니다., 그래서 별명을 다시 전송하는 것은 여전히 SQL <code>UPDATE</code>을 필요로 — 다시 공장 후 작업 deserialization 실패를 참조하십시오. <a href="#/troubleshooting#job-deserialization-failures-after-refactoring">↗ 재공장 후 작업 탈주 실패</a></li>
</ul>
<h2 id="the-other-seams">다른 솔기</h2>
<p>각 스케줄러의 한 콜라보레이터를 교체합니다. 모든 <code>IQuartzBuilder</code> 회원이므로 <code>AddQuartz</code> 및 <code>QuartzSchedulerBuilder.Create(q =&gt; …)</code>와 동일하게 작동합니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>기타 제품</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseTimeProvider(timeProvider)</code></td>
<td>시계 각 트리거, 저장소 및 misfire 계산은 읽습니다</td>
<td><code>TimeProvider.System</code>, 또는 컨테이너의 등록은 어떤 경우</td>
</tr>
<tr>
<td><code>UseTypeLoader&lt;T&gt;()</code></td>
<td>문자열에 의해 이름을 입력하는 방법 (<code>JOB_CLASS_NAME</code> 저장, <code>.type</code> 키) 해결</td>
<td>컨테이너의 집합을 통해 해결, 3.x 네임스페이스의 fallbacks</td>
</tr>
<tr>
<td><code>UseTypeLoader(configure)</code></td>
<td>대신 로더를 구성: <code>loader.Map(oldName, typeof(NewType))</code>, <code>Quartz:TypeLoader:Aliases</code>와 같은 맵</td>
<td>없음 aliases</td>
</tr>
<tr>
<td><code>UseSimpleTypeLoader()</code></td>
<td>내부 인 내장 로더를 선택하므로 <code>UseTypeLoader&lt;SimpleTypeLoader&gt;()</code>이 없습니다. 다른 사람이 로더를 먼저 등록하면 Matters 만</td>
<td>기본값입니다.</td>
</tr>
<tr>
<td><code>UseInstanceIdGenerator&lt;T&gt;()</code></td>
<td><code>GenerateInstanceId</code>가 켜지면 <code>InstanceId</code>이 어떻게 파생되는지</td>
<td><code>SimpleInstanceIdGenerator</code> : 호스트 이름과 타임스탬프</td>
</tr>
<tr>
<td><code>UseJobStore&lt;T&gt;()</code>, <code>UseJobStore&lt;T, TOptions&gt;()</code></td>
<td>작업 저장소를 설명합니다., 하나 Quartz은 배가되지 않습니다.</td>
<td>in-memory 저장소</td>
</tr>
<tr>
<td><code>UseDriverDelegate&lt;T&gt;()</code>, <code>UseDriverDelegate(factory)</code> (수동점 빌더)</td>
<td>ADO.NET 저장소의 SQL 방언</td>
<td>데이터베이스 방법으로 선택: <code>UseSqlServer</code> <code>SqlServerDelegate</code>를 선택, 등</td>
</tr>
</tbody></table>
<p><code>UseTimeProvider</code>은 테스트에 사용됩니다. <code>FakeTimeProvider</code>는 <code>TriggerBuilder</code>, <code>GetFireTimeAfter</code> 및 misfire 계산을 설정 한 시간을보고 스케줄러의 자신의 대기를 깨어 웁니다.</p>
<h2 id="health-check">상태 검사</h2>
<p><code>QuartzHealthCheckOptions</code>, <code>AddHealthChecks().AddQuartz(configure)</code> 또는 스케줄러의 <code>AddQuartzHealthChecks(configure)</code>로 설정. 옵션은 스케줄러 이름에 따라 다릅니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td>문자열?</td>
<td><code>quartz-scheduler</code>, 또는 <code>quartz-scheduler-&lt;scheduler name&gt;</code></td>
<td>본문내용 바로가기</td>
</tr>
<tr>
<td><code>Tags</code></td>
<td>List&lt;string&gt;</td>
<td>empty</td>
<td>프로브 필터가 무엇인지. 그것에 추가; 공백 또는 반복 태그는 시작에 거부됩니다.</td>
</tr>
<tr>
<td><code>FailureStatus</code></td>
<td>HealthStatus?</td>
<td><code>Unhealthy</code></td>
<td>실패한 확인 보고서.</td>
</tr>
<tr>
<td><code>StandbyStatus</code></td>
<td>HealthStatus?</td>
<td><code>Degraded</code></td>
<td>대기 보고서의 스케줄러가 무엇인지. 대기 : 신리스너는 degraded를 시작으로 기다리는 스케줄러.</td>
</tr>
<tr>
<td><code>ClusterCheckinTolerance</code></td>
<td>더블?</td>
<td><code>3</code></td>
<td>자체 검사에서 클러스터 노드가 체크 보고서를 degraded 전에 놓을 수 있는 몇 가지가 있습니다. <code>null</code> 또는 <code>0</code>: 쿼리가 없습니다. 클러스터를 읽지 않은 스케줄러는 아무것도 읽지 않습니다.</td>
</tr>
<tr>
<td><code>StaleFiringTolerance</code></td>
<td>더블?</td>
<td><code>null</code></td>
<td>저장소의 불 임계 값의 몇 가지가 schedulable 트리거가 분해되기 전에 과다 할 수 있다; 두 번은 건강하지 않습니다. <code>null</code> 또는 <code>0</code> : 쿼리가 없습니다. <code>3</code>는 시작 값입니다. 노드에서 경로, 그룹만 계산합니다.</td>
</tr>
<tr>
<td><code>UnservedExecutionGroupTolerance</code></td>
<td>더블?</td>
<td><code>3</code></td>
<td>저장소의 불 임계 값의 많은 것은 그룹에서 스케일 수 있는 트리거를 이 노드에 전달하지 않는 것이 그룹과 가장 오래된 실행 시간의 이름을 따서 명명되기 전에 과언 될 수 없습니다. 노드 경로 (<code>Scheduler:ServedExecutionGroups</code> 또는 <code>RefusedExecutionGroups</code> 세트)만 읽으십시오. <code>null</code> 또는 <code>0</code> : 쿼리가 없습니다. 관련 기사 <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></td>
</tr>
<tr>
<td><code>RequiredJobs</code></td>
<td>List&lt;RequiredJobOptions&gt;</td>
<td>empty</td>
<td>창 내에서 성공해야 하는 작업. <code>RequireSuccessWithin(job, window, status)</code>에 추가. 건강 확인을 참조. <a href="#/quartz-4.x/how-tos/job-outcomes#the-health-check">↗ 상태 검사</a></td>
</tr>
<tr>
<td><code>ReadDeclaredWindows</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>체크가 <code>RequireSuccessWithin</code>로 창을 선언하는 작업을 필요로 할 경우 매 저장 된 작업의 데이터 맵에서 1 분마다 읽습니다. <code>false</code>: <code>RequiredJobs</code>만, 저장 작업의 아무것도 읽습니다.</td>
</tr>
</tbody></table>
<p><code>StaleFiringTolerance</code>은 기본적으로 어떤 counts as overdue가 application's call이기 때문에 꺼집니다. 대기 및 일시 정지 보고서 평소와 같이. 검사와 조사를 참조하면, 검사가 검사되지 않는지 여부를 결정합니다. <a href="#/quartz-4.x/operations#health-checks-and-probes">↗ 상태 검사와 프로브</a></p>
<h2 id="hosted-service">Hosted 서비스</h2>
<p><code>QuartzHostedServiceOptions</code>, 각 스케줄러에 대한 <code>AddQuartzHostedService(configure)</code>로 설정, 또는 <code>AddQuartzHostedService(name, configure)</code> 하나. 옵션은 스케줄러 이름 당. Quartz은 구성 섹션이나 <code>quartz.*</code> 키가 없습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>WaitForJobsToComplete</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>종료는 호스트의 종료 시간 내에 작업을 실행하는 대기.</td>
</tr>
<tr>
<td><code>AwaitApplicationStarted</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>호스트가 시작된 후 시작된 후 시작하면 시작된 시점보다는 시작한다.</td>
</tr>
<tr>
<td><code>StartDelay</code></td>
<td>TimeSpan?</td>
<td><code>null</code></td>
<td>시작하기 전에이 오래 기다리십시오. 호스트 시작 또는 <code>AwaitApplicationStarted</code>로 끝나는 시점에서 계산됩니다. 약 49.7 일까지.</td>
</tr>
<tr>
<td><code>AutoStart</code></td>
<td>bool</td>
<td><code>true</code></td>
<td><code>false</code>: 내장 및 경계, <code>Created</code>에서 왼쪽 애플리케이션에 시작.</td>
</tr>
<tr>
<td><code>StartFailureBehavior</code></td>
<td><code>SchedulerStartFailureBehavior</code></td>
<td><code>Ignore</code></td>
<td>호스트가 시작된 후 실패한 시작은 무엇입니까. <code>Ignore</code>: <code>4038</code>로 로그인하고, 애플리케이션은 실행을 유지. <code>StopHost</code>: 로그, 그 호스트가 중지되고 그 중지는 실패를 던져, 그래서 프로세스가 비 제로 종료. 호스트의 시작은이 말한다면 호스트가 실패합니다.</td>
</tr>
</tbody></table>
<p>Hosted Services 통합을 참조하십시오. <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">↗ 스케줄러가 시작할 때</a></p>
<h2 id="execution-history">실행의 역사</h2>
<p><code>ExecutionHistoryOptions</code>, <code>AddQuartzExecutionHistory(configure)</code>로 설정. 컨테이너에 대한 한 세트. 대쉬보드의 <code>HistoryRetention</code> 및 <code>HistoryMaxEntriesPerScheduler</code>는 기본으로 변경되며 <code>Retention</code> 및 <code>MaxEntriesPerScheduler</code>을 대체합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>Retention</code></td>
<td>TimeSpan</td>
<td><code>1.00:00:00</code></td>
<td>모든 결과 <code>RetentionByResult</code>의 나이는 이름이 아닙니다.</td>
</tr>
<tr>
<td><code>RetentionByResult</code></td>
<td>Dictionary&lt;JobRunResult, TimeSpan&gt;</td>
<td>empty</td>
<td>결과에 따라 나이, <code>EffectiveResult</code>에 일치. 그것에 추가.</td>
</tr>
<tr>
<td><code>MisfireRetention</code></td>
<td>TimeSpan?</td>
<td><code>null</code>: <code>Retention</code></td>
<td>불 피드의 나이.</td>
</tr>
<tr>
<td><code>MaxEntriesPerJob</code></td>
<td>int</td>
<td><code>0</code> : 캡이 없습니다.</td>
<td>행은 일 당 유지, 초기 실행을 내리고. <code>Failed</code> 행은 면제됩니다.</td>
</tr>
<tr>
<td><code>MaxEntriesPerScheduler</code></td>
<td>int</td>
<td><code>2000</code></td>
<td>각 피드에 스케줄러 당 행을 유지, 가장 오래된 첫 번째. <code>0</code> 기록 아무것도.</td>
</tr>
<tr>
<td><code>WriteBehindInterval</code></td>
<td>TimeSpan?</td>
<td><code>null</code>을 설명합니다. 각 실행은 완료로 작성되었습니다.</td>
<td>데이터베이스 역사 만: 큐 실행 하 고 모든 간격을 작성, 작업 당 하나의 상태 업데이트. 다시 쓰기 참조. <a href="#/quartz-4.x/tutorial/job-stores#write-behind">↗ 뒤에 쓰기</a></td>
</tr>
</tbody></table>
<p>0 또는 부정적인 나이 또는 간격, 또는 부정적인 조사, 시작에 실패. 데이터베이스 역사는 클러스터 당 하나의 노드에서 청소에 의해 다섯 개의 경계를 적용합니다. 데이터베이스의 실행 내역을 확인하고 결과에 의해 역사를 유지하십시오. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a> <a href="#/quartz-4.x/how-tos/job-outcomes#keep-history-by-result">↗ 결과에 의해 역사를 유지</a></p>
<p>데이터베이스 역사, 클러스터 관찰자 또는 첨부된 저장소에 대 한 대쉬보드 창을 읽는 과정, 그 주만 적용, 그리고 그 기본 숨기는 나이는 아무것도. <code>Retention</code>은 24 시간으로 설정하지 않습니다. 읽기만 하면 됩니다. <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">↗ 읽기만 하는 과정 설명</a></p>
<h2 id="listeners-calendars-and-plugins">Listeners, 캘린더 및 플러그인</h2>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddSchedulerListener&lt;MySchedulerListener&gt;();
    q.AddJobListener&lt;MyJobListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("reports"));
    q.AddTriggerListener&lt;MyTriggerListener&gt;();
    q.AddPlugin&lt;MyPlugin&gt;();
});</code></pre>
<p>Listeners와 plugins는 일반 서비스이며, 건설자를 통해 의존성을 갖습니다.</p>
<h2 id="several-schedulers">여러 스케줄러</h2>
<p>이름에 등록된 스케줄러는 자체 작업 저장소, 스레드 풀, 작업 및 구성을 가지고 있습니다. 이름은 그 인스턴스 이름이며, 그 서비스는 아래에 등록되어 있으며, 옵션의 이름입니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz("reporting", q =&gt; q.UsePersistentStore(store =&gt; store.UseSqlServer(reportingDb)));
services.AddQuartz("ingest", q =&gt; q.UseInMemoryStore());</code></pre>
<p>이름에 의해 해결:</p>
<pre data-lang="csharp"><code>var reporting = await serviceProvider
    .GetRequiredKeyedService&lt;ISchedulerFactory&gt;("reporting")
    .GetScheduler();</code></pre>
<p>구성에서 <code>Schedulers</code> 섹션을 사용하십시오.</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Schedulers": {
      "reporting": { "ThreadPool": { "MaxConcurrency": 5 } },
      "ingest":    { "ThreadPool": { "MaxConcurrency": 20 } }
    }
  }
}</code></pre>
<h2 id="without-a-container">컨테이너없이</h2>
<p>콘솔 애플리케이션 및 테스트 호스트 사용 <code>QuartzSchedulerBuilder</code>. <code>Create</code>는 <code>AddQuartz(q =&gt; …)</code>가 컨테이너에, 그 자체를 생성하는 동일한 <code>IQuartzBuilder</code>를 호출합니다:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(options =&gt; options.InstanceName = "reporting")
        .UseDefaultThreadPool(maxConcurrency: 20)
        .UseInMemoryStore())
    .BuildScheduler();</code></pre>
<p>그것은 단지 터미널 방법 추가: <code>Build()</code> 공장 및 <code>BuildScheduler()</code> 스케줄러에 대 한. <code>AddJob</code>, <code>AddTrigger</code>, <code>ScheduleJob</code>, <code>AddCalendar</code> 및 각 패키지의 확장 호스트 아래 콜백 내부 이동.</p>
<p>평면 <code>quartz.*</code> 키로 구성된 스케줄러:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .BuildScheduler();</code></pre>
<p><code>UseProperties</code>는 Quartz에 대한 키가 읽고 mnot을보고보고 확인합니다. <code>quartz.checkConfiguration</code>를 <code>false</code>로 설정하여 키를 자신의 수 있습니다. 코드는 속성에 승리, 어느 쪽이 먼저 적용됩니다.</p>
<p>체크는 당신이 쓴 재산 부대를, <code>appsettings.json</code> 아닙니다 포함합니다.</p>
<ul>
<li><code>UseProperties</code>과 <code>AddQuartz(services, properties, …)</code> 하중을 위해 실행되며, 3.x 애플리케이션 마이그레이션을 형성합니다.</li>
<li><code>IConfiguration</code> 섹션의 키는 체크되지 않습니다. <code>Quartz:</code>의 모든 키는 Quartz이 그것을 읽거나하지 않은지 여부를 <code>quartz.*</code> 키가됩니다. 그래서 자신의 설정이 거부 될 것입니다.</li>
<li><code>appsettings.json</code>의 미들펠드 키는 침묵적으로 무시됩니다. <code>Quartz:Scheduler:IdelWaitTime</code>는 기본 공격 초를 강제로 나타냅니다. 위의 테이블에 대한 새로운 키를 확인하십시오.</li>
<li>케이싱은 위험이 없습니다. 구성 키는 케이스 민감성이므로 <code>Quartz:Jobstore:TablePrefix</code>은 <code>Quartz:JobStore:TablePrefix</code>입니다. 당신이 선택한 이름은 <code>Quartz:ExecutionLimit:Reports</code> 그룹 <code>Reports</code>을 제한하고 <code>Quartz:DataSource:MyDS</code>는 데이터 소스 <code>MyDS</code>입니다.</li>
</ul>
<p><strong>업무는 어느 정도 검사됩니다.</strong> 지속 가능한 저장소은 <code>quartz.jobStore.*</code> 키가 아무것도 읽지 않은, 쓰기 편한 또는 <code>Quartz:JobStore:TabelPrefix</code>로 거부합니다. <a href="#/quartz-4.x/configuration/reference#unknown-job-store-keys">알려진 작업 저장소 키</a>를 참조하십시오. 접두사는 일반적으로 알려져 있습니다. 저장소의 옵션, 클러스터링 하위 섹션, 잠금 핸들러의 키, 그리고 두 개의 키는 유형을 선택.</p>
<h2 id="legacy-property-keys">레거시 속성 키</h2>
<p>이어 버전은 플랫 <code>quartz.*</code> 문자열 키를 사용했습니다. 그들은 여전히 작동 : 각각 위의 옵션으로 번역되고 동일한 결과를 생성합니다.</p>
<ul>
<li>플랫 형식의 지속 시간은 정수 밀리 초 (<code>quartz.scheduler.idleWaitTime = 30000</code>); 유형 옵션은 <code>TimeSpan</code> (<code>"00:00:30"</code>)입니다.</li>
<li><code>.type</code> 키는 구현을 의미합니다. 코드에서 컴파일러가 체크하는 <code>Use*</code> 메소드를 사용합니다.</li>
<li><code>PublishTrimmed</code> 또는 <code>PublishAot</code>를 사용하면 <code>QuartzLegacyComponentKeysSupport</code>가 <code>true</code>일 때만 <code>.type</code> 키, <code>quartz.jobStore.driverDelegateInitString</code>, <code>quartz.dbprovider.NAME.*</code>, <code>quartz.plugin.NAME.*</code> 및 구성 요소의 나머지 키를 허용합니다. Quartz 자체 표기인 <code>quartz.jobStore.type</code>, <code>quartz.threadPool.type</code>, <code>quartz.serializer.type</code>과 <code>SYS_PROP</code>는 계속 작동합니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">↗ 기능 스위치</a></li>
</ul>
<table>
<thead>
<tr>
<th>Flat key</th>
<th>옵션</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.scheduler.instanceName</code></td>
<td><code>Scheduler:InstanceName</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.instanceId</code></td>
<td><code>Scheduler:InstanceId</code> (<code>AUTO</code> 및 <code>SYS_PROP</code> 세트 <code>GenerateInstanceId</code>)</td>
</tr>
<tr>
<td><code>quartz.scheduler.idleWaitTime</code></td>
<td><code>Scheduler:IdleWaitTime</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code></td>
<td><code>Scheduler:MaxBatchSize</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>Scheduler:BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.interruptJobsOnShutdown</code></td>
<td><code>Scheduler:ShutdownJobInterruption</code> — <code>true</code>는 혼자 <code>WhenNotWaitingForJobs</code>을 의미한다.</td>
</tr>
<tr>
<td><code>quartz.scheduler.interruptJobsOnShutdownWithWait</code></td>
<td><code>Scheduler:ShutdownJobInterruption</code> - <code>true</code> 혼자 <code>WhenWaitingForJobs</code>를 의미; 두 키 <code>true</code>는 <code>Always</code>를 의미</td>
</tr>
<tr>
<td><code>quartz.scheduler.servedExecutionGroups</code></td>
<td><code>Scheduler:ServedExecutionGroups</code>, 또는 <code>ServeExecutionGroups(…)</code> — comma-separated, 항목 트리밍; <code>_</code>는 ungrouped 물통입니다. 4.6에 추가</td>
</tr>
<tr>
<td><code>quartz.scheduler.refusedExecutionGroups</code></td>
<td><code>Scheduler:RefusedExecutionGroups</code>, 또는 <code>RefuseExecutionGroups(…)</code> — 동일한 철자. 4.6에 추가</td>
</tr>
<tr>
<td><code>quartz.scheduler.defaultMisfireHandling</code></td>
<td><code>Scheduler:DefaultMisfireHandling</code> - <code>SmartPolicy</code>, <code>IgnoreMisfires</code>, <code>FireAndProceed</code> 또는 <code>DoNothing</code>. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">스케줄러의 기본 명령</a>을 참조하십시오. 4.6에 추가</td>
</tr>
<tr>
<td><code>quartz.scheduler.defaultTimeZone</code></td>
<td><code>Scheduler:DefaultTimeZone</code>, 또는 <code>UseDefaultTimeZone(…)</code> — IANA 또는 Windows id. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">스케줄러의 기본 시간대</a>를 참조하십시오. 4.7에 추가됨</td>
</tr>
<tr>
<td><code>quartz.scheduler.pruneUndeclaredInGroups</code></td>
<td><a href="#/quartz-4.x/configuration/reference#scheduling">Scheduling</a>:PruneUndeclaredInGroups - comma-separated, 항목 트리메드. Scheduling을 참조하십시오. 4.9에 추가</td>
</tr>
<tr>
<td><code>quartz.scheduler.existingTriggers</code></td>
<td><a href="#/quartz-4.x/configuration/reference#scheduling">Scheduling</a>:ExistingTriggers - <code>Default</code>, <code>Replace</code> 또는 <code>Keep</code>. 일정 참조. 에 추가 4.11</td>
</tr>
<tr>
<td><code>quartz.context.key.NAME</code></td>
<td><code>Scheduler:Context:NAME</code></td>
</tr>
<tr>
<td><code>quartz.executionLimit.GROUP</code>, <code>quartz.clusterExecutionLimit.GROUP</code></td>
<td><code>UseExecutionLimits(…)</code>; <code>appsettings.json</code>, <code>ExecutionLimit:GROUP</code> 및 <code>ClusterExecutionLimit:GROUP</code>에서, <code>tenant:*</code>가 접두사입니다. 설정 제한을 참조하십시오 <a href="#/quartz-4.x/tutorial/execution-groups#configuring-execution-limits">↗ Configuring 실행 제한</a></td>
</tr>
<tr>
<td><code>quartz.threadPool.maxConcurrency</code> (또는 <code>threadCount</code>)</td>
<td><code>ThreadPool:MaxConcurrency</code></td>
</tr>
<tr>
<td><code>quartz.threadPool.type</code></td>
<td><code>UseThreadPool&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.type</code></td>
<td><code>UseInMemoryStore()</code> / <code>UsePersistentStore()</code>, <code>JobStoreCMT</code>라는 저장소 3.x에 대한 내부 <code>UseAmbientTransactions()</code>와 함께; <code>UsePersistentStore&lt;T&gt;()</code> 자신의 지속점에 대한</td>
</tr>
<tr>
<td><code>quartz.jobStore.misfireThreshold</code></td>
<td><code>JobStore:MisfireThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.tablePrefix</code></td>
<td><code>JobStore:TablePrefix</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.useProperties</code></td>
<td><code>JobStore:StoreJobDataAsStrings</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.makeThreadsDaemons</code></td>
<td><code>JobStore:UseBackgroundThreads</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clustered</code></td>
<td><code>JobStore:Clustering:Enabled</code>, 또는 <code>UseClustering()</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.acceptEnlistedTransactions</code></td>
<td><code>JobStore:AcceptEnlistedTransactions</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.openConnection</code></td>
<td><code>JobStore:OpenConnection</code>, 주변 교통 저장소에서만 읽으십시오</td>
</tr>
<tr>
<td><code>quartz.jobStore.clusterCheckinInterval</code></td>
<td><code>JobStore:Clustering:CheckinInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clusterCheckinMisfireThreshold</code></td>
<td><code>JobStore:Clustering:CheckinMisfireThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clustering.enabled</code></td>
<td><code>JobStore:Clustering:Enabled</code>을 설명합니다. <code>quartz.jobStore.clustered</code>의 계층적인 맞춤법.</td>
</tr>
<tr>
<td><code>quartz.jobStore.clustering.checkinInterval</code></td>
<td><code>JobStore:Clustering:CheckinInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clustering.checkinMisfireThreshold</code></td>
<td><code>JobStore:Clustering:CheckinMisfireThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.driverDelegateType</code></td>
<td><code>JobStore:DriverDelegateType</code>을 설명합니다. <code>UseSqlServer()</code> 제품군은 그것을 설정합니다.</td>
</tr>
<tr>
<td><code>quartz.jobStore.schemaProvisioning</code></td>
<td><code>JobStore:SchemaProvisioning</code> — <code>None</code>, <code>Validate</code> 또는 <code>Create</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.performSchemaValidation</code></td>
<td><code>JobStore:SchemaProvisioning</code> — <code>true</code>는 <code>Validate</code>, <code>false</code>는 <code>None</code>를 의미합니다. 위의 키는 3 가지를 말한다.</td>
</tr>
<tr>
<td><code>quartz.jobStore.executionHistory</code></td>
<td><code>UseExecutionHistory()</code>는 이 스케줄러의 데이터베이스에 실행 이력을 보관합니다. <code>database/migrations/4.2/add_execution_history_&lt;db&gt;.sql</code>부터 추가된 이력 테이블과 열이 필요합니다. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></td>
</tr>
<tr>
<td><code>quartz.jobStore.clusterObserver</code></td>
<td><code>JobStore:ClusterObserver</code>, 또는 <code>UseClusterObserver()</code> — <code>Start()</code>를 거부하고 <code>QueryClusterNodes()</code>에서이 스케줄러를 유지합니다. 4.9.2에 추가됨</td>
</tr>
<tr>
<td><code>quartz.jobStore.useDBLocks</code></td>
<td><code>JobStore:UseDbLocks</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.lockOnInsert</code></td>
<td><code>JobStore:LockOnInsert</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.acquireTriggersWithinLock</code></td>
<td><code>JobStore:AcquireTriggersWithinLock</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.lockFreeFiringRounds</code></td>
<td><code>JobStore:LockFreeFiringRounds</code> - 4.6에 추가; <code>false</code>는 4.5의 고정 라운드를 복원</td>
</tr>
<tr>
<td><code>quartz.jobStore.selectWithLockSQL</code></td>
<td><code>JobStore:SelectWithLockSql</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.txIsolationLevelSerializable</code></td>
<td><code>JobStore:TransactionIsolationLevel</code> — <code>true</code>는 <code>Serializable</code>를 의미합니다; unset는 <code>ReadCommitted</code>가 아닌 아무것도 말한다</td>
</tr>
<tr>
<td><code>quartz.jobStore.misfireHandlerFrequency</code></td>
<td><code>JobStore:MisfireHandlerFrequency</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.maxMisfiresToHandleAtATime</code></td>
<td><code>JobStore:MaxMisfiresToHandleAtATime</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.doubleCheckLockMisfireHandler</code></td>
<td><code>JobStore:DoubleCheckLockMisfireHandler</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.maxTransientRetries</code></td>
<td><code>JobStore:MaxTransientRetries</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.transientRetryInterval</code></td>
<td><code>JobStore:TransientRetryInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.dbRetryInterval</code></td>
<td><code>JobStore:DbRetryInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.commandTimeout</code></td>
<td><code>JobStore:CommandTimeout</code> - 밀리 초에서 3.22에 추가; <code>0</code>는 공급자의 기본을 의미, 즉. 옵션은 unset를 왼쪽</td>
</tr>
<tr>
<td><code>quartz.jobStore.retryableActionErrorLogThreshold</code></td>
<td><code>JobStore:RetryableActionErrorLogThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.maxConsecutiveFireFailures</code></td>
<td><code>JobStore:MaxConsecutiveFireFailures</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.recoverFiringsCancelledByShutdown</code></td>
<td><code>JobStore:RecoverFiringsCancelledByShutdown</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.dataSource</code></td>
<td>데이터베이스 메소드에 의해 설정</td>
</tr>
<tr>
<td><code>quartz.dataSource.NAME.provider</code></td>
<td><code>DataSource:NAME:Provider</code></td>
</tr>
<tr>
<td><code>quartz.dataSource.NAME.connectionString</code></td>
<td><code>DataSource:NAME:ConnectionString</code></td>
</tr>
<tr>
<td><code>quartz.dataSource.NAME.connectionStringName</code></td>
<td><code>DataSource:NAME:ConnectionStringName</code></td>
</tr>
<tr>
<td><code>quartz.dbprovider.NAME.*</code></td>
<td><code>UseGenericDatabase</code>에 메타 데이터 공장; 키는 여전히 작동</td>
</tr>
<tr>
<td><code>quartz.serializer.type</code></td>
<td><code>UseSystemTextJsonSerializer()</code> / <code>UseNewtonsoftJsonSerializer()</code></td>
</tr>
<tr>
<td><code>quartz.serializer.PROPERTY</code></td>
<td>serializer에 속성을 설정합니다 - 예를 들어 <code>quartz.serializer.RegisterTriggerConverters = true</code></td>
</tr>
<tr>
<td><code>quartz.plugin.NAME.type</code></td>
<td><code>AddPlugin&lt;T&gt;()</code> 또는 플러그인 자체 <code>Use*</code> 방법</td>
</tr>
<tr>
<td><code>quartz.jobStore.lockHandler.type</code></td>
<td><code>UseLockHandler&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.jobFactory.type</code></td>
<td><code>UseJobFactory&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.typeLoadHelper.type</code></td>
<td><code>UseTypeLoader&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.instanceIdGenerator.type</code></td>
<td><code>UseInstanceIdGenerator&lt;T&gt;()</code>을 설명합니다. 다른 <code>quartz.scheduler.instanceIdGenerator.*</code> 키는 구성합니다.</td>
</tr>
<tr>
<td><code>quartz.timeProvider.type</code></td>
<td><code>UseTimeProvider(timeProvider)</code></td>
</tr>
</tbody></table>
<p>나인 키 접두사는 무시하지 않고 거절됩니다. 그들은 더 이상 아무것도 구성하지 않기 때문에. 각은 다음과 같은 속성이 아닌 대체로 이름을 따서 보고됩니다. 구성이 수행되기 때문에 실제 무언가를 구성했습니다.</p>
<table>
<thead>
<tr>
<th>거절 된 키 설명</th>
<th>왜</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.scheduler.threadName</code>, <code>quartz.scheduler.makeSchedulerThreadDaemon</code></td>
<td>스케줄링 루프는 <code>Task</code>이 아닌 <code>Thread</code>가 아닙니다. 이름이 없고 프로세스가 열리지 않았습니다.</td>
<td>제거; 임파이드와 클러스터 스레드, 실제 스레드, 사용 <code>quartz.jobStore.makeThreadsDaemons</code> / <code>JobStore:UseBackgroundThreads</code></td>
</tr>
<tr>
<td><code>quartz.jobListener.NAME.type</code>, <code>quartz.triggerListener.NAME.type</code></td>
<td>속성에 의해 지명 된 리스너는 일치하지 않았다, 그래서 그것은 모든 것을 듣고, 그것의 유형은 반사에 의해 발견되었다</td>
<td><code>AddJobListener&lt;T&gt;(matchers)</code> 및 <code>AddTriggerListener&lt;T&gt;(matchers)</code>, 일치를 취하고 용기를 통해 리스너를 구축</td>
</tr>
<tr>
<td><code>quartz.jobStore.lockHandler.tablePrefix</code>, <code>quartz.jobStore.lockHandler.schedName</code>, <code>quartz.jobStore.lockHandler.schedulerName</code></td>
<td>작업 저장소는 잠금 핸들 핸들러를 <code>ILockHandler.Initialize</code>을 통해 테이블 접두사 및 스케줄러 이름을 알려줍니다.</td>
<td><code>quartz.jobStore.tablePrefix</code> 및 <code>quartz.scheduler.instanceName</code>를 설정; 이 설정하는 3.x 구성은 시작시에 실패</td>
</tr>
<tr>
<td><code>quartz.scheduler.proxy*</code>, <code>quartz.scheduler.exporter*</code></td>
<td>remoting을 설명합니다. .NET은 더 이상 지원하지 않습니다.</td>
<td>아무것도</td>
</tr>
</tbody></table>
<p>4.x에서 제거, 교체없이 : <code>quartz.scheduler.proxy*</code> 및 <code>quartz.scheduler.exporter*</code> ( 예외로 거부, 위와 같이, 무시하지 않음) <code>quartz.threadExecutor*</code> (선택하지 않는 구현).</p>
<ul>
<li>모든 키에는 구현을 선택하는 사람들을 포함하여 두 개의 철자가 있습니다. <code>JobStore:Type</code>, <code>JobStore:DriverDelegateType</code>, <code>JobStore:LockHandler:Type</code>, <code>ThreadPool:Type</code> 및 나머지. 파일이 양식을 섞지 못하고, 자체의 옵션 유형이 여전히 구성이 불가능하지 않은 구성 요소는, 설정이 평평한 키로 읽기 때문에.</li>
<li>지속 시간은 <code>00:00:30</code> 또는 베어 <code>30000</code>, 3.x 구성 파일에 대한 밀리 초로 읽을 수 있습니다.</li>
<li>코드는 설정이 두 번 부여 될 때 승리 : 코드의 <code>UsePersistentStore</code>은 왼쪽 <code>quartz.jobStore.type</code>를 이길, <code>ConfigureScheduler</code>는 <code>appsettings.json</code>를 이길. 내장된 fallbacks (드라이버 delegate 및 serializer)는 마지막으로 등록되어 있으므로 다른 슬롯을 주장 할 때만 적용하십시오.</li>
</ul>
<h3 id="unknown-job-store-keys">알려진 작업 저장소 키</h3>
<p>지속 가능한 저장소은 이름, <code>quartz.jobStore</code>의 핵심에 의해, 아무것도 읽을 수 없습니다, 그것이 설정 (시작 유효성 <code>UsePersistentStore</code> 선언에서, 또는 저장소이 내장 될 때)을 해결 할 때 :</p>
<pre data-lang="text"><code>Unknown configuration property 'quartz.jobStore.dbRetryIntreval'. It is not a setting of the ADO.NET
job store, and no other reader consults it. Set 'quartz.checkConfiguration' to false to allow keys
Quartz does not read.</code></pre>
<p>(3.x는 같은 키에 실패했습니다. 4.0는 그것을 무시, 그래서 태풍, 또는 4.x가 아직 번역되지 않았는지 추가 된 새로운 3.x 라인은, 침묵적으로 강제로 기본을 왼쪽.)</p>
<p>읽음으로 계산:</p>
<ul>
<li>위의 테이블에 모든 평면 키</li>
<li><code>AdoJobStoreOptions</code>의 모든 속성과 <code>Clustering</code> 하위 섹션, 옵션 유형으로 매핑;</li>
<li>모든 <code>quartz.jobStore.lockHandler.*</code> 키, 이름으로 잠금 핸들러에 작성, 알 수없는 것을보고;</li>
<li><code>quartz.jobStore.driverDelegateInitString</code>, 그 내용이 파쇄되어 있는 것으로 확인됩니다.</li>
</ul>
<p>케이스는 중요하지 않습니다 : <code>quartz.jobstore.tableprefix</code>은 <code>quartz.jobStore.tablePrefix</code>입니다.</p>
<p>적용되지 않음:</p>
<ul>
<li>자체의 옵션 유형이 없으면 (귀하의, 또는 다른 패키지) 여전히이 접두사에 의해 작성된 아래의 왼쪽 키가 있습니다. 그래서 알 수없는 하나는 같은 메시지와 함께 실패합니다.</li>
<li>in-memory store는 아무것도 거절하지 않습니다. 이 접두사에서 한 키를 읽고 다른 사람은 설정이 아닙니다.</li>
</ul>
`,
  en: `<h2 id="quartz-net-configuration-reference">Quartz.NET Configuration Reference</h2>

<p>Options are strongly typed, and each has the same name in code and in a configuration file:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt; options.MaxBatchSize = 5));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": { "MaxBatchSize": 5 }
  }
}</code></pre>
<p>Options are bound from the <code>Quartz</code> section by section name and validated at startup, so a bad value is
reported against the setting that is wrong. The binding is source-generated, so configuring from a file
is as safe under <code>PublishTrimmed</code> and <code>PublishAot</code> as configuring in code, with nothing asked of your
application.</p>
<table>
<thead>
<tr>
<th>Section</th>
<th>Options</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler</code></td>
<td><code>QuartzSchedulerOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#scheduler">below</a></td>
</tr>
<tr>
<td><code>ThreadPool</code></td>
<td><code>ThreadPoolOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#thread-pool">below</a></td>
</tr>
<tr>
<td><code>JobStore</code></td>
<td><code>InMemoryJobStoreOptions</code> or <code>AdoJobStoreOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#in-memory-job-store">below</a></td>
</tr>
<tr>
<td><code>JobStore:Clustering</code></td>
<td><code>ClusteringOptions</code></td>
<td><a href="#/quartz-4.x/configuration/reference#clustering">below</a></td>
</tr>
<tr>
<td><code>DataSource</code></td>
<td><code>DataSourceOptions</code>, one per named data source</td>
<td><a href="#/quartz-4.x/configuration/reference#data-source">below</a></td>
</tr>
<tr>
<td><code>Scheduling</code></td>
<td><code>SchedulingOptions</code>: when registered jobs and triggers already exist in the store</td>
<td><a href="#/quartz-4.x/configuration/reference#scheduling">below</a></td>
</tr>
<tr>
<td><code>TypeLoader</code></td>
<td><code>TypeLoaderOptions</code>, the container's rather than a scheduler's</td>
<td><a href="#/quartz-4.x/configuration/reference#type-loader">below</a></td>
</tr>
<tr>
<td><code>Schedulers</code></td>
<td>one sub-section per named scheduler</td>
<td><a href="#/quartz-4.x/configuration/reference#several-schedulers">below</a></td>
</tr>
<tr>
<td><code>Schedule</code>, <code>ProcessingDirectives</code></td>
<td>jobs and triggers declared in configuration</td>
<td><a href="#/quartz-4.x/configuration/json">JSON configuration</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> 
Everything on this page can also be written as the flat <code>quartz.*</code> keys earlier versions used; Quartz
still accepts them. See <a href="#/quartz-4.x/configuration/reference#legacy-property-keys">Legacy property keys</a>.</p>
</blockquote>
<h2 id="scheduler">Scheduler</h2>
<p><code>QuartzSchedulerOptions</code>, bound from <code>Quartz:Scheduler</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>InstanceName</code></td>
<td>string</td>
<td><code>QuartzScheduler</code></td>
<td>Distinguishes schedulers in one process. Every node in a cluster must share it.</td>
</tr>
<tr>
<td><code>InstanceId</code></td>
<td>string</td>
<td><code>NON_CLUSTERED</code></td>
<td>Must be unique among the nodes of a cluster.</td>
</tr>
<tr>
<td><code>GenerateInstanceId</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Derives <code>InstanceId</code> at startup from the registered <code>IInstanceIdGenerator</code>. Turned on for a clustered scheduler left at <code>NON_CLUSTERED</code>.</td>
</tr>
<tr>
<td><code>IdleWaitTime</code></td>
<td>TimeSpan</td>
<td><code>00:00:30</code></td>
<td>How long to wait before re-querying the job store when nothing is due. At least one second.</td>
</tr>
<tr>
<td><code>MaxBatchSize</code></td>
<td>int</td>
<td><code>0</code>: the pool on a persistent store, <code>1</code> in memory</td>
<td>Upper bound on triggers acquired at once; may not exceed <code>ThreadPool:MaxConcurrency</code>. See <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#batching-trigger-acquisition">Batching trigger acquisition</a>.</td>
</tr>
<tr>
<td><code>BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td>TimeSpan</td>
<td><code>00:00:00</code></td>
<td>How far ahead of its fire time a trigger may join the current batch. At zero, a batch takes the triggers already due.</td>
</tr>
<tr>
<td><code>ShutdownJobInterruption</code></td>
<td><code>ShutdownJobInterruption</code></td>
<td><code>Never</code></td>
<td>When a shutting-down scheduler signals cancellation to running jobs.</td>
</tr>
<tr>
<td><code>PropagateTraceContext</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>Stores the ambient trace context on a trigger scheduled inside an <code>Activity</code>, so the firing's span links back. See below.</td>
</tr>
<tr>
<td><code>RecordExceptionSpanEvents</code></td>
<td>bool?</td>
<td><code>null</code>: follows <code>OTEL_SEMCONV_EXCEPTION_SIGNAL_OPT_IN</code>, which records them unless it is <code>logs</code></td>
<td>Records a thrown exception as an <code>exception</code> event on the failed span. See <a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">Exceptions as span events</a>.</td>
</tr>
<tr>
<td><code>TraceRootStoreOperations</code></td>
<td>bool</td>
<td><code>true</code></td>
<td><code>false</code>: a store call made with no ambient <code>Activity</code> gets no span. See <a href="#/quartz-4.x/packages/opentelemetry-integration#how-the-spans-are-shaped-into-traces">How the spans are shaped into traces</a>.</td>
</tr>
<tr>
<td><code>DefaultMisfireHandling</code></td>
<td><code>DefaultMisfireHandling</code></td>
<td><code>SmartPolicy</code></td>
<td>The misfire instruction a trigger that states none is given when it is scheduled, mapped to its type's own: <code>SmartPolicy</code>, <code>IgnoreMisfires</code>, <code>FireAndProceed</code> or <code>DoNothing</code>. See <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">The scheduler's default instruction</a>.</td>
</tr>
<tr>
<td><code>DefaultTimeZone</code></td>
<td>TimeZoneInfo?</td>
<td><code>null</code>: <code>TimeZoneInfo.Local</code></td>
<td>The zone a cron, calendar-interval, daily or recurrence trigger that names none is given when it is scheduled. Configuration writes it as an IANA or Windows id; <code>UseDefaultTimeZone(…)</code> in code. See <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">The scheduler's default time zone</a>.</td>
</tr>
<tr>
<td><code>Context</code></td>
<td>dictionary</td>
<td>empty</td>
<td>Values seeded into <code>SchedulerContext</code>. Get-only: add to it (<code>options.Context["environment"] = "staging"</code>).</td>
</tr>
<tr>
<td><code>ServedExecutionGroups</code></td>
<td>List&lt;string&gt;</td>
<td>empty</td>
<td>The execution groups this node acquires and misfire-handles, and nothing else; <code>_</code> is the triggers with no group. Empty: every group not refused. Exclusive with <code>RefusedExecutionGroups</code>. See <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">Routing</a>.</td>
</tr>
<tr>
<td><code>RefusedExecutionGroups</code></td>
<td>List&lt;string&gt;</td>
<td>empty</td>
<td>The execution groups this node never acquires or misfire-handles. Empty: none. Same spellings.</td>
</tr>
</tbody></table>
<ul>
<li><code>MaxBatchSize</code> at <code>0</code> resolves when the scheduler is built: <code>ThreadPool:MaxConcurrency</code> on a persistent
store, clustered or not, and <code>1</code> in memory. An explicit value wins; <code>1</code> is 4.2's behaviour.</li>
<li><code>MaxBatchSize</code> is only an upper bound. A batch ends at the first trigger's fire time, or now if that is
later, plus <code>BatchTriggerAcquisitionFireAheadTimeWindow</code>.</li>
<li><code>PropagateTraceContext</code> writes two reserved job-data keys. They are visible wherever trigger data is:
<code>MergedJobDataMap</code>, the dashboard, <code>GET /triggers</code>, <code>QRTZ_TRIGGERS.JOB_DATA</code>. Turn it off to keep
them out of the store. See <a href="#/quartz-4.x/packages/opentelemetry-integration">OpenTelemetry integration</a>.</li>
</ul>
<p><code>ShutdownJobInterruption</code> values:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Never</code></td>
<td>Running jobs are never interrupted.</td>
</tr>
<tr>
<td><code>WhenNotWaitingForJobs</code></td>
<td>Interrupted only on a shutdown that does not wait for them.</td>
</tr>
<tr>
<td><code>WhenWaitingForJobs</code></td>
<td>Interrupted only on a shutdown that waits. The wait still happens, so a job that checks its cancellation token can unwind cleanly.</td>
</tr>
<tr>
<td><code>Always</code></td>
<td>Interrupted on every shutdown.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureScheduler(options =&gt;
{
    options.InstanceName = "core";
    options.InstanceId = "node-1";
    options.MaxBatchSize = 5;
    options.ShutdownJobInterruption = ShutdownJobInterruption.Always;
}));</code></pre>
<h2 id="thread-pool">Thread pool</h2>
<p><code>ThreadPoolOptions</code>, bound from <code>Quartz:ThreadPool</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>MaxConcurrency</code></td>
<td>int</td>
<td><code>10</code></td>
<td>How many jobs may run at once.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseDefaultThreadPool(maxConcurrency: 20));</code></pre>
<p>Your own implementation:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseThreadPool&lt;MyThreadPool&gt;());</code></pre>
<p>Two shipped pools are reached through <code>UseThreadPool&lt;T&gt;()</code>:</p>
<ul>
<li><strong><code>Quartz.Impl.ZeroSizeThreadPool</code></strong> — for a scheduler that only <em>writes</em> the schedule and is never
started. It creates no threads, and the two members a running scheduler calls throw
<code>NotSupportedException</code>. It does not stop a start: the store's start-up recovers the nodes' firings
before the pool is asked for anything, so pair it with <code>UseClusterObserver()</code>, which refuses
<code>Start()</code>. See <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">A process that only writes the schedule</a>.
Such a process needs no reference to the job classes' assemblies and no <code>ITypeLoader</code> of its own: the
persistent store edits the schedule by stored type name alone.</li>
<li><strong><code>Quartz.Impl.TaskSchedulingThreadPool</code></strong> — the open base of <code>DefaultThreadPool</code>. Derive from it and
override one member, <code>GetDefaultScheduler()</code>, instead of implementing all six of <code>IThreadPool</code>'s.</li>
</ul>
<p><code>ThreadPoolOptions</code> belongs to the built-in pools (they read <code>MaxConcurrency</code>), so <code>UseThreadPool&lt;T&gt;()</code>
takes no callback for it. Your own pool has its own options:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.ConfigureOptions&lt;MyThreadPoolOptions&gt;(options =&gt; options.Slots = 20);
    q.UseThreadPool&lt;MyThreadPool&gt;();
});</code></pre>
<p><code>ConfigureOptions&lt;TOptions&gt;</code> registers the callback under this scheduler's options name and declares the
type as the scheduler's own. A component that takes <code>IOptions&lt;MyThreadPoolOptions&gt;</code> then gets the values
configured for <em>its</em> scheduler, not the unnamed instance. It works for any container-built component — a
job store, a lock handler, a listener, a job factory — and <code>AddPlugin&lt;T, TOptions&gt;()</code> builds on it.</p>
<h2 id="in-memory-job-store">In-memory job store</h2>
<p><code>InMemoryJobStoreOptions</code>, bound from <code>Quartz:JobStore</code>. The default store; it does not survive a
process restart.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>MisfireThreshold</code></td>
<td>TimeSpan</td>
<td><code>00:00:05</code></td>
<td>How late a trigger may fire before it counts as misfired.</td>
</tr>
<tr>
<td><code>MaxConsecutiveFireFailures</code></td>
<td>int</td>
<td><code>5</code></td>
<td>Failed fires in a row after which a trigger is set <code>ERROR</code>. <code>0</code>: never. See <a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">A trigger that fails to fire</a>.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseInMemoryStore(options =&gt; options.MisfireThreshold = TimeSpan.FromSeconds(30)));</code></pre>
<h2 id="persistent-job-store">Persistent job store</h2>
<p><code>AdoJobStoreOptions</code>, bound from <code>Quartz:JobStore</code>. Choosing a database also selects the driver delegate
for its SQL dialect, so a connection string is usually all you supply:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
}));</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>TablePrefix</code></td>
<td>string</td>
<td><code>QRTZ_</code></td>
<td>Prefix on every Quartz table name.</td>
</tr>
<tr>
<td><code>StoreJobDataAsStrings</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Persists job data as name/value strings, not serialized objects, so it stays readable and version tolerant. Every process over one store sets it alike; see <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">Storing job data as strings</a>.</td>
</tr>
<tr>
<td><code>MisfireThreshold</code></td>
<td>TimeSpan</td>
<td><code>00:01:00</code></td>
<td>How late a trigger may fire before it counts as misfired.</td>
</tr>
<tr>
<td><code>MisfireHandlerFrequency</code></td>
<td>TimeSpan?</td>
<td><code>MisfireThreshold</code></td>
<td>How often misfires are handled.</td>
</tr>
<tr>
<td><code>MaxMisfiresToHandleAtATime</code></td>
<td>int</td>
<td><code>20</code></td>
<td>Misfired triggers handled per pass.</td>
</tr>
<tr>
<td><code>CommandTimeout</code></td>
<td>TimeSpan?</td>
<td>provider default</td>
<td>Timeout for every statement the store issues, the lock handler's included. See below.</td>
</tr>
<tr>
<td><code>LockWaitWarningThreshold</code></td>
<td>TimeSpan?</td>
<td><code>00:00:30</code></td>
<td>How long one attempt to take a job store lock may wait before warning <strong>3716</strong> is logged. See below.</td>
</tr>
<tr>
<td><code>DbRetryInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:15</code></td>
<td>Back-off after a database failure, for the misfire loop and the check-in loop. See below.</td>
</tr>
<tr>
<td><code>MaxTransientRetries</code></td>
<td>int</td>
<td><code>3</code></td>
<td>How many times a transient failure, such as a deadlock, is retried. See below.</td>
</tr>
<tr>
<td><code>TransientRetryInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:01</code></td>
<td>Delay between transient retries.</td>
</tr>
<tr>
<td><code>RetryableActionErrorLogThreshold</code></td>
<td>int</td>
<td><code>4</code></td>
<td>Consecutive failures before they are logged as errors.</td>
</tr>
<tr>
<td><code>IsTransient</code></td>
<td><code>Func&lt;Exception, bool&gt;?</code></td>
<td><code>null</code></td>
<td>Extra transient test for a driver the built-in list misses. Code only. See below.</td>
</tr>
<tr>
<td><code>MaxConsecutiveFireFailures</code></td>
<td>int</td>
<td><code>5</code></td>
<td>Failed fires in a row after which a trigger is stored <code>ERROR</code>. <code>0</code>: never. See below.</td>
</tr>
<tr>
<td><code>RecoverFiringsCancelledByShutdown</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Hands a firing the shutdown cancelled back for recovery, when its job requests recovery. See <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">A job a shutdown stops</a>.</td>
</tr>
<tr>
<td><code>UseDbLocks</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Uses database row locks. Required for clustering, and implied by <code>UseClustering()</code> and, since 4.11, <code>UseClusterObserver()</code>.</td>
</tr>
<tr>
<td><code>LockOnInsert</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>Takes a lock when inserting rows.</td>
</tr>
<tr>
<td><code>AcquireTriggersWithinLock</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Acquires triggers inside the database lock.</td>
</tr>
<tr>
<td><code>LockFreeFiringRounds</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>A firing round whose every trigger may run beside itself takes no <code>TRIGGER_ACCESS</code> lock. <code>false</code> restores 4.5. Under contention, rounds take the lock until the backlog clears. On SQL Server, only in a cluster of two or more live 4.7 nodes with <a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot"><code>READ_COMMITTED_SNAPSHOT</code></a> on. See <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a>.</td>
</tr>
<tr>
<td><code>TransactionIsolationLevel</code></td>
<td>IsolationLevel?</td>
<td>none</td>
<td>Isolation level of the store's own transactions. Unset: <code>ReadCommitted</code>. Anything else also locks every firing round. See below.</td>
</tr>
<tr>
<td><code>AcceptEnlistedTransactions</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Lets the store use a connection the application enlisted with <code>SchedulerEnlistmentExtensions.EnlistTransaction</code>, so scheduling commits with the application's work. See <a href="#/quartz-4.x/tutorial/job-stores#joining-an-existing-transaction">Joining an existing transaction</a>.</td>
</tr>
<tr>
<td><code>EnlistmentSource</code></td>
<td><code>Func&lt;EnlistmentSourceContext, IDisposable?&gt;?</code></td>
<td><code>null</code></td>
<td>Asked as each <code>IScheduler</code> call that reads or writes the store begins; enlists the application's transaction for it. Needs <code>AcceptEnlistedTransactions</code>. Code only. See <a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library#enlisting-without-each-caller-asking">Enlisting without each caller asking</a>.</td>
</tr>
<tr>
<td><code>DoubleCheckLockMisfireHandler</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>Re-checks the lock before handling misfires.</td>
</tr>
<tr>
<td><code>UseBackgroundThreads</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Runs the misfire handler and cluster manager on background threads, which do not keep the process alive. They are the only real threads Quartz creates.</td>
</tr>
<tr>
<td><code>SchemaProvisioning</code></td>
<td><code>SchemaProvisioning</code></td>
<td><code>Validate</code></td>
<td>At startup: <code>None</code> does nothing, <code>Validate</code> checks the expected tables exist, <code>CreateIfMissing</code> creates what is missing and then checks.</td>
</tr>
<tr>
<td><code>SelectWithLockSql</code></td>
<td>string?</td>
<td>none</td>
<td>Overrides the row-lock statement; defaults to SQL Server's <code>WITH (UPDLOCK,ROWLOCK)</code> form on SQL Server. See <a href="#/quartz-4.x/configuration/reference#locking">Locking</a>.</td>
</tr>
<tr>
<td><code>OpenConnection</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Whether the ambient-transaction store opens the connections it creates. See below.</td>
</tr>
<tr>
<td><code>ClusterObserver</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>A scheduler that shares a cluster's store and scheduler name without being a node: <code>Start()</code> is refused before the store's start-up, and <code>QueryClusterNodes()</code> lists the nodes that check in, never this one. It locks with the database, clustered or not (4.11). <code>UseClusterObserver()</code> sets it. Added in 4.9.2. See <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">A process that only writes the schedule</a>.</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>CommandTimeout</code></strong>: unset leaves each provider's default, usually 30 seconds. ADO.NET counts whole
seconds, so the value is rounded <strong>up</strong> — <code>00:00:01.500</code> becomes 2 seconds — because rounding down
would turn a sub-second value into <code>0</code>, which means "no timeout".</li>
<li><strong><code>LockWaitWarningThreshold</code></strong>: logged once per acquisition, naming the lock and the wait so far. It is
the only report of a node stalled on a lock, since a blocked statement neither returns nor throws. It
does not end the wait; <code>CommandTimeout</code> or a wait timeout in the lock statement does. <code>null</code> turns it
off; zero is refused. See
<a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</a>.</li>
<li><strong><code>DbRetryInterval</code></strong>: the check-in loop waits this long once a failed check-in has spent the window its
peers give it (<code>CheckinInterval</code> + <code>CheckinMisfireThreshold</code>). Inside that window it retries sooner,
and this only caps the wait.</li>
<li><strong><code>MaxTransientRetries</code></strong>: transient means the driver's own <code>DbException.IsTransient</code>; a SQLSTATE in
class <code>40</code> ("transaction rollback": a serialization failure or deadlock, whichever provider reports
it), except <code>40002</code>, a deferred constraint violation that fails the same way every time; SQL Server's
transient error numbers; SQLite's busy and locked codes; or a timeout.</li>
<li><strong><code>IsTransient</code></strong>: consulted first and only additive — <code>false</code> falls through to the built-in list, so
it cannot stop a retry Quartz already makes. It receives the store's own exception; reach the driver's
with <code>GetBaseException()</code>. There is no <code>quartz.*</code> key for a delegate.</li>
<li><strong><code>MaxConsecutiveFireFailures</code></strong>: counts fires that fail for a reason a retry will not cure, such as a
constraint violation, and misfires whose calendar throws, at most once per <code>MisfireThreshold</code>. The
trigger is stored <code>ERROR</code>, listeners hear <code>TriggerInError</code>, and event <strong>3050</strong> is logged. See
<a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">A trigger that fails to fire</a>.<ul>
<li>Not counted: a transient failure, a failure of the whole batch, a failed acquisition. A database
outage fails acquisition first, so it parks nothing.</li>
<li>A fire that commits, on any node, starts the count again.</li>
<li>Each node counts alone, so a cluster may try a trigger this many times per node.</li>
<li>A failure that is really transient belongs in <code>IsTransient</code>, which retries it instead.</li>
</ul>
</li>
<li><strong><code>TransactionIsolationLevel</code></strong>: the <code>ReadCommitted</code> default is Quartz's, not the provider's (providers
vary). Forced to <code>Serializable</code> on SQLite. Ignored for a connection the application enlisted, which
runs at the application's level.</li>
<li><strong><code>SelectWithLockSql</code></strong> is read only when the store builds a database-locking handler for itself.</li>
<li><strong><code>OpenConnection</code></strong> is read only by <code>ExternalTransactionJobStore</code>, the store
<code>UsePersistentStore(store =&gt; store.UseAmbientTransactions())</code> selects. It is written by
<code>quartz.jobStore.openConnection</code> as well as by the section entry.</li>
</ul>
<p>A custom trigger persistence delegate is registered with
<code>UsePersistentStore(s =&gt; s.UseTriggerPersistenceDelegate&lt;T&gt;())</code>, not an option; the legacy
<code>quartz.jobStore.driverDelegateInitString</code> key translates to the same registrations.</p>
<h3 id="databases">Databases</h3>
<table>
<thead>
<tr>
<th>Method</th>
<th>Database</th>
<th>Driver package your project references</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseSqlServer</code></td>
<td>Microsoft SQL Server</td>
<td><code>Microsoft.Data.SqlClient</code></td>
</tr>
<tr>
<td><code>UsePostgres</code></td>
<td>PostgreSQL</td>
<td><code>Npgsql</code></td>
</tr>
<tr>
<td><code>UseMySql</code></td>
<td>MySQL, using the MySql.Data driver</td>
<td><code>MySql.Data</code></td>
</tr>
<tr>
<td><code>UseMySqlConnector</code></td>
<td>MySQL, using the MySqlConnector driver</td>
<td><code>MySqlConnector</code></td>
</tr>
<tr>
<td><code>UseOracle</code></td>
<td>Oracle</td>
<td><code>Oracle.ManagedDataAccess.Core</code></td>
</tr>
<tr>
<td><code>UseFirebird</code></td>
<td>Firebird</td>
<td><code>FirebirdSql.Data.FirebirdClient</code></td>
</tr>
<tr>
<td><code>UseSqlite</code></td>
<td>SQLite, using the Microsoft.Data.Sqlite driver</td>
<td><code>Microsoft.Data.Sqlite</code></td>
</tr>
<tr>
<td><code>UseSystemDataSqlite</code></td>
<td>SQLite, using the legacy System.Data.SQLite driver</td>
<td><code>System.Data.SQLite.Core</code></td>
</tr>
<tr>
<td><code>UseGenericDatabase</code></td>
<td>Anything else, with the generic SQL dialect; the only one that can <a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">describe its own driver</a></td>
<td>the one your driver ships in</td>
</tr>
</tbody></table>
<p>Quartz references none of these packages; the application adds its own. See
<a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">A missing driver package</a>.</p>
<p>On SQL Server, <a href="#/quartz-4.x/operations#lock-free-firing-rounds">lock-free firing rounds</a> need a cluster of two
or more live 4.7 nodes and <a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot"><code>READ_COMMITTED_SNAPSHOT</code></a> on.</p>
<p>Each takes a connection string or a callback over <code>DataSourceOptions</code>:</p>
<pre data-lang="csharp"><code>store.UseSqlServer(connectionString);
store.UseSqlServer(db =&gt; db.ConnectionStringName = "Scheduler");</code></pre>
<p>To connect through a <code>DbDataSource</code> registered in the container instead, set
<code>store.UseSqlServer(db =&gt; db.UseRegisteredDataSource = true)</code>.</p>
<h4 id="naming-a-driver-or-handing-over-its-factory">Naming a driver, or handing over its factory</h4>
<p>Both spellings above name the driver. <code>SqlServer</code> names a description of which connection, command and
parameter types to instantiate, and Quartz resolves those types from strings, since it references no
driver package. Most applications want this.</p>
<p>A <strong>trimmed or native AOT</strong> application cannot rely on it: the trimmer does not follow a type name and
removes what it pointed at, and the registration fails while the container is built with
<code>Cannot instantiate type which has no empty constructor</code>. Every method above also takes the driver's
<code>DbProviderFactory</code>:</p>
<pre data-lang="csharp"><code>store.UseSqlServer(SqlClientFactory.Instance, connectionString);
store.UsePostgres(NpgsqlFactory.Instance, connectionString);
store.UseMySqlConnector(MySqlConnectorFactory.Instance, connectionString);
store.UseSqlite(SqliteFactory.Instance, connectionString);
store.UseSystemDataSqlite(SQLiteFactory.Instance, connectionString);
store.UseFirebird(FirebirdClientFactory.Instance, connectionString);
store.UseMySql(MySqlClientFactory.Instance, connectionString);</code></pre>
<p>The factory creates the connection, the connection the command, and the command its parameters, so
nothing is named or built by reflection. The provider name is still chosen for you, since it decides how
the driver spells a parameter, but only the part of its description that names no type is read.</p>
<table>
<thead>
<tr>
<th>Registration</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>Use&lt;Db&gt;(connectionString)</code></td>
<td>The ordinary case. Carries <code>[RequiresUnreferencedCode]</code>, so a trimmed publish reports it.</td>
</tr>
<tr>
<td><code>Use&lt;Db&gt;(factory, connectionString)</code></td>
<td><code>PublishTrimmed</code> or <code>PublishAot</code>, or anywhere you do not want a type resolved from a string.</td>
</tr>
<tr>
<td><code>db.UseRegisteredDataSource = true</code></td>
<td>A <code>DbDataSource</code> in the container already holds the connection details — pooling, type mappers, logging. Also free of type names.</td>
</tr>
</tbody></table>
<p>Oracle needs more than a factory, because Quartz reaches three things on its types by reflection and a
factory names none of them. Say them in code:</p>
<pre data-lang="csharp"><code>store.UseOracle(
    OracleClientFactory.Instance,
    connectionString,
    configureCommand: command =&gt; ((OracleCommand) command).BindByName = true,
    configureBinaryParameter: parameter =&gt; ((OracleParameter) parameter).OracleDbType = OracleDbType.Blob,
    configureLargeTextParameter: parameter =&gt; ((OracleParameter) parameter).OracleDbType = OracleDbType.Clob);</code></pre>
<ul>
<li>Without <code>configureCommand</code>, ODP.NET binds parameters by position and the store reads the wrong columns.</li>
<li>Without <code>configureBinaryParameter</code>, a job data map over two kilobytes will not fit, because that driver
maps <code>DbType.Binary</code> to <code>OracleDbType.Raw</code>, not <code>Blob</code>.</li>
<li>Without <code>configureLargeTextParameter</code>, a <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">captured log</a>
over 4,000 bytes fails its history row with <code>ORA-01461</code>, because a string is bound as <code>Varchar2</code>. It
matters only with <code>UseExecutionHistory()</code> and <code>UseExecutionLogCapture()</code>.</li>
</ul>
<p>Naming the driver instead of passing its factory sets all three for you.</p>
<p>The factory overloads take the connection string directly, so <code>ConnectionStringName</code> does not apply; read
the connection string from <code>IConfiguration</code> and pass it in.</p>
<h4 id="postgresql-discard-all-on-every-connection-return">PostgreSQL: <code>DISCARD ALL</code> on every connection return</h4>
<p>Npgsql resets a pooled connection on return by sending <code>DISCARD ALL</code>: one round trip per return, recorded
by the server as a transaction of its own, so PostgreSQL counts about twice the transactions Quartz
opens. At the shipped defaults a firing borrows three connections (acquisition, fire and completion are
separate transactions), so it costs three <code>DISCARD ALL</code> round trips and three extra commits — most of a
<code>pg_stat_database</code> reading of a Quartz deployment.</p>
<p><code>No Reset On Close=true</code> on the connection string turns it off:</p>
<pre data-lang="text"><code>Host=db;Database=quartznet;Username=quartz;Password=…;No Reset On Close=true</code></pre>
<p>Measured on a drain of 500 one-off firings against PostgreSQL 15.1 with <code>fsync=on</code>, pool size 10
(<code>dotnet run -c Release --project src/Quartz.Benchmark -- --one-off-census</code>):</p>
<table>
<thead>
<tr>
<th></th>
<th align="right">commits per firing</th>
<th align="right">statements per firing</th>
</tr>
</thead>
<tbody><tr>
<td>shipped defaults</td>
<td align="right">6.01</td>
<td align="right">23.0</td>
</tr>
<tr>
<td>with <code>No Reset On Close=true</code></td>
<td align="right">3.01</td>
<td align="right">20.0</td>
</tr>
</tbody></table>
<p><strong>It is a connection-string decision, and Quartz does not change it for you.</strong></p>
<ul>
<li>Over loopback, firings per second did not move beyond run-to-run variance. Across a network, or behind
a managed database's connection proxy, measure what three fewer round trips per firing buy.</li>
<li>A connection returns to the pool carrying its session state: <code>SET</code> statements, prepared statements,
listen/notify registrations, temporary tables. Quartz sets none, so it is safe for a data source only
Quartz uses — not for one shared with application code that sets session state.</li>
</ul>
<h4 id="describing-a-driver-quartz-does-not-know">Describing a driver Quartz does not know</h4>
<p>A provider name (<code>SqlServer</code>, <code>Npgsql</code>, …) names a description of an ADO.NET driver: which connection,
command and parameter types to instantiate, how parameters are named, and which enum value means "binary
column". Quartz ships descriptions for every database above. For anything else, describe the driver in
the <code>UseGenericDatabase</code> call:</p>
<pre data-lang="csharp"><code>store.UseGenericDatabase("MyDatabase", connectionString, () =&gt; new DbMetadata
{
    ProductName = "My Database",
    AssemblyName = typeof(MyConnection).Assembly.FullName,
    ConnectionType = typeof(MyConnection),
    CommandType = typeof(MyCommand),
    ParameterType = typeof(MyParameter),
    ParameterDbType = typeof(MyDbType),
    ParameterDbTypePropertyName = nameof(MyParameter.MyDbType),
    ParameterNamePrefix = "@",
    ExceptionType = typeof(MyException),
    UseParameterNamePrefixInParameterCollection = true,
    BindByName = true,
    DbBinaryTypeName = "VarBinary",
});</code></pre>
<p>A four-argument overload takes a <code>DataSourceOptions</code> callback instead of a connection string, for a
described driver with a named connection string.</p>
<p>A driver reached through its own factory is described the same way and needs no provider name:</p>
<pre data-lang="csharp"><code>store.UseGenericDatabase(MyFactory.Instance, connectionString, new DbMetadata
{
    ProductName = "My Database",
    ParameterNamePrefix = "@",
    UseParameterNamePrefixInParameterCollection = true,
    BindByName = true,
    ConfigureBinaryParameter = parameter =&gt; ((MyParameter) parameter).MyDbType = MyDbType.Blob,
});</code></pre>
<ul>
<li><code>ConfigureCommand</code> and <code>ConfigureBinaryParameter</code> are the two typed seams on <code>DbMetadata</code>. They say what
the name path reaches by reflecting over <code>CommandType</code> and <code>ParameterType</code>, so a description that names
no type is still complete. Either may be unset: a binary parameter with neither a seam nor a described
parameter type is bound as <code>DbType.Binary</code>, which every driver that ships a factory maps itself.</li>
<li><code>DbLargeTextTypeName</code> and <code>ConfigureLargeTextParameter</code> say the same for the execution history's captured
log, for a driver whose string parameter cannot reach a large text column (Oracle's <code>Clob</code>). Unset, the
log is bound as a string, which every other shipped driver takes.</li>
<li>A description is a container registration, not process-wide state, so two containers in one process
need not agree on a provider name. Within one container a name means one thing; two schedulers needing
two drivers use two names.</li>
<li>Describing a name Quartz already ships replaces it. A description registered in code wins over
<code>quartz.dbprovider.*</code> keys. Several drivers mean several calls, one per name.</li>
</ul>
<p>The same description as properties, the 3.x form, now read through <code>IConfiguration</code>:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.dbprovider.MyDatabase.productName": "My Database",
    "quartz.dbprovider.MyDatabase.connectionType": "MyNamespace.MyConnection, MyDriver",
    "quartz.dbprovider.MyDatabase.commandType": "MyNamespace.MyCommand, MyDriver",
    "quartz.dbprovider.MyDatabase.parameterType": "MyNamespace.MyParameter, MyDriver",
    "quartz.dbprovider.MyDatabase.parameterDbType": "MyNamespace.MyDbType, MyDriver",
    "quartz.dbprovider.MyDatabase.parameterDbTypePropertyName": "MyDbType",
    "quartz.dbprovider.MyDatabase.parameterNamePrefix": "@",
    "quartz.dbprovider.MyDatabase.exceptionType": "MyNamespace.MyException, MyDriver",
    "quartz.dbprovider.MyDatabase.useParameterNamePrefixInParameterCollection": "true",
    "quartz.dbprovider.MyDatabase.bindByName": "true",
    "quartz.dbprovider.MyDatabase.dbBinaryTypeName": "VarBinary"
  }
}</code></pre>
<h3 id="locking">Locking</h3>
<p>Leave the lock handler unset and the store picks one once it knows the database: database row locks when
clustered, when a cluster observer, or when <code>UseDbLocks</code> is on, an in-process monitor otherwise. <code>UseLockHandler&lt;T&gt;()</code> overrides
that; <code>UseLockHandler(factory)</code> does the same for a handler that needs building, as
<code>UseRedisLockHandler()</code> does.</p>
<ul>
<li><code>SelectWithLockSql</code> belongs to the handler the store builds for itself. A handler from <code>UseLockHandler</code>
takes its statement through its own constructor, so setting both leaves the option unused, and the
store logs a warning at startup.</li>
<li><code>SelectWithLockSql</code> is also where a server-side lock wait timeout goes — on Oracle, the only place. A
statement ending <code>FOR UPDATE WAIT 20</code> fails with <code>ORA-30006</code> instead of waiting behind a lock nobody
will release — see <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</a>.</li>
<li>This and <code>UseSerializer</code> register against the scheduler that owns the store. <code>ILockHandler</code> or
<code>IObjectSerializer</code> registered directly on <code>Services</code> is registered for the container, and a named
scheduler does not see it.</li>
<li>The store tells any handler which scheduler it locks for, and its clock and <code>CommandTimeout</code>, through
<code>ILockHandler.Initialize(LockHandlerContext)</code> before the first lock; a handler of your own needs no
configuring for them.</li>
<li>Set the timeout on a clustered store: a node waiting on <code>QRTZ_LOCKS</code> behind a peer that stopped
without releasing the row schedules nothing until the lock statement gives up.</li>
</ul>
<h3 id="data-source">Data source</h3>
<p><code>DataSourceOptions</code>, bound from <code>Quartz:DataSource</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>Provider</code></td>
<td>string</td>
<td>The driver description to use. Set by the database methods; see the constants below, and <a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">Describing a driver Quartz does not know</a>.</td>
</tr>
<tr>
<td><code>ConnectionString</code></td>
<td>string?</td>
<td>The connection string. Takes precedence over <code>ConnectionStringName</code>.</td>
</tr>
<tr>
<td><code>ConnectionStringName</code></td>
<td>string?</td>
<td>A connection string to resolve from <code>IConfiguration</code>.</td>
</tr>
<tr>
<td><code>UseRegisteredDataSource</code></td>
<td>bool</td>
<td>Connections come from the container's unkeyed <code>DbDataSource</code>. Wins over both connection string settings.</td>
</tr>
<tr>
<td><code>DataSourceServiceKey</code></td>
<td>object?</td>
<td>The service key of the <code>DbDataSource</code>, for a container holding several. Implies <code>UseRegisteredDataSource</code>. Code only.</td>
</tr>
<tr>
<td><code>DataSourceFactory</code></td>
<td>Func&lt;IServiceProvider, DbDataSource&gt;?</td>
<td>Supplies the <code>DbDataSource</code> directly. Wins over both of the above. Code only.</td>
</tr>
</tbody></table>
<p>The provider names Quartz ships a description for, as constants on <code>DataSourceOptions.Providers</code>:</p>
<table>
<thead>
<tr>
<th>Constant</th>
<th>Value</th>
<th>Driver</th>
</tr>
</thead>
<tbody><tr>
<td><code>DataSourceOptions.Providers.SqlServer</code></td>
<td><code>SqlServer</code></td>
<td><code>Microsoft.Data.SqlClient</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Npgsql</code></td>
<td><code>Npgsql</code></td>
<td><code>Npgsql</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.MySql</code></td>
<td><code>MySql</code></td>
<td><code>MySql.Data</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.MySqlConnector</code></td>
<td><code>MySqlConnector</code></td>
<td><code>MySqlConnector</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Oracle</code></td>
<td><code>OracleODPManaged</code></td>
<td>managed ODP.NET</td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Sqlite</code></td>
<td><code>SQLite-Microsoft</code></td>
<td><code>Microsoft.Data.Sqlite</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.SystemDataSqlite</code></td>
<td><code>SQLite</code></td>
<td><code>System.Data.SQLite</code></td>
</tr>
<tr>
<td><code>DataSourceOptions.Providers.Firebird</code></td>
<td><code>Firebird</code></td>
<td><code>FirebirdSql.Data.FirebirdClient</code></td>
</tr>
</tbody></table>
<p><code>Provider</code> is a string, not an enum, because the set is open: <code>UseGenericDatabase</code> describes drivers
Quartz does not know.</p>
<p>To connect through a <code>DbDataSource</code> registered in the container, for example by <code>AddNpgsqlDataSource</code>:</p>
<pre data-lang="csharp"><code>services.AddNpgsqlDataSource(connectionString);
services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UsePostgres(db =&gt; db.UseRegisteredDataSource = true);
}));</code></pre>
<p><code>UseRegisteredDataSource</code> asks for the container's one unkeyed <code>DbDataSource</code>, which fits an application
with one database. A container with several (a scheduler per tenant, or a reporting scheduler beside the
application's) keys them, and <code>DataSourceServiceKey</code> names this store's key:</p>
<pre data-lang="csharp"><code>services.AddNpgsqlDataSource(tenantA, serviceKey: "tenant-a");
services.AddNpgsqlDataSource(tenantB, serviceKey: "tenant-b");

services.AddQuartz("tenant-a", q =&gt; q.UsePersistentStore(store =&gt;
    store.UsePostgres(db =&gt; db.DataSourceServiceKey = "tenant-a")));
services.AddQuartz("tenant-b", q =&gt; q.UsePersistentStore(store =&gt;
    store.UsePostgres(db =&gt; db.DataSourceServiceKey = "tenant-b")));</code></pre>
<p>A data source you build rather than register goes in <code>DataSourceFactory</code>, which wins over both:</p>
<pre data-lang="csharp"><code>store.UsePostgres(db =&gt; db.DataSourceFactory = _ =&gt; BuildDataSource());</code></pre>
<ul>
<li>Both are set in code: a service key can be any object and a factory is a delegate, neither of which a
configuration binder can produce. With either, Quartz needs no connection string.</li>
<li>On this path the connection makes the commands, not the driver description, so whatever the data source
configured — an <code>NpgsqlDataSource</code>'s type mappers, logging, composite type registrations — applies to
Quartz's statements too.</li>
</ul>
<p>A store's data source is named after the scheduler that owns it, or <code>quartz</code> for the default scheduler.
To name it explicitly, call <code>store.UseDataSource("reporting-db")</code> <strong>before</strong> choosing the database (the
name is fixed once the data source is configured) — when two stores should read the same
<code>Quartz:DataSource:&lt;name&gt;</code> settings, or the settings live under a name of your choosing.</p>
<p>The three data-source entry points:</p>
<ul>
<li><code>UseDataSource(configure)</code> <strong>defines</strong> one: which driver, and how to reach the database. The database
methods are shorthands for it.</li>
<li><code>UseDataSource(name)</code> <strong>refers to</strong> one by name, to pick up settings registered elsewhere, such as a
<code>Quartz:DataSource:&lt;name&gt;</code> section.</li>
<li>Where the connection comes from is set on <code>DataSourceOptions</code>, not by another method.</li>
</ul>
<h4 id="bringing-your-own-connection-provider">Bringing your own connection provider</h4>
<p>When connections cannot be described — a pooled or credential-rotating factory, or a driver whose
connections need setting up after creation — hand Quartz the object that makes them:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);          // still selects the driver delegate
    store.UseConnectionProvider&lt;MyDbProvider&gt;();   // …but connections come from here
}));</code></pre>
<ul>
<li><code>UseConnectionProvider(factory)</code> does the same for a provider that needs building.</li>
<li>It is the one builder method that <strong>replaces</strong> rather than defers: it wins over the database method's
provider in either order.</li>
<li>It also names the store's data source, so it is a complete configuration on its own; the database
method only selects the driver delegate.</li>
<li>The provider belongs to the scheduler that owns the store. <code>IDbProvider</code> registered on <code>Services</code> is
the container's, and a named scheduler does not see it.</li>
</ul>
<p>As properties, the 3.x spelling, still read:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.jobStore.dataSource": "myDs",
    "quartz.dataSource.myDs.connectionProvider.type": "MyNamespace.MyDbProvider, MyAssembly"
  }
}</code></pre>
<h3 id="clustering">Clustering</h3>
<p>Several schedulers share one database, and a node's triggers are recovered by another if it dies. Every
node uses the same <code>InstanceName</code> and a different <code>InstanceId</code>.</p>
<p><code>ClusteringOptions</code>, bound from <code>Quartz:JobStore:Clustering</code> — the only place clustering is configured.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>Enabled</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Takes part in a cluster sharing this database. <code>UseClustering()</code> sets it.</td>
</tr>
<tr>
<td><code>CheckinInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:07.5</code></td>
<td>How often a node records that it is alive.</td>
</tr>
<tr>
<td><code>CheckinMisfireThreshold</code></td>
<td>TimeSpan</td>
<td><code>00:00:07.5</code></td>
<td>Grace period before a node is treated as failed. The node's own failed check-in is retried inside it, so a shorter database blip does not get the node written off.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        options.InstanceName = "core";
        options.GenerateInstanceId = true;
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseClustering(cluster =&gt;
        {
            cluster.CheckinInterval = TimeSpan.FromSeconds(10);
            cluster.CheckinMisfireThreshold = TimeSpan.FromSeconds(20);
        });
    });
});</code></pre>
<p><code>UseClustering()</code> also enables database locking; clustering does not work without it.</p>
<h2 id="serialization">Serialization</h2>
<p>What a persistent store cannot write as a string goes through an <code>IObjectSerializer</code>. <strong>A store that
names none gets <code>SystemTextJsonObjectSerializer</code></strong>, registered as a fallback like the driver delegate, so
<code>UseSystemTextJsonSerializer()</code> with no argument changes nothing. Two calls do change something:</p>
<pre data-lang="csharp"><code>// Newtonsoft.Json, from the Quartz.Serialization.Newtonsoft package: what reads data
// a 3.x scheduler's Newtonsoft serializer wrote
store.UseNewtonsoftJsonSerializer();

// System.Text.Json with something to say about it — a trigger or calendar type of
// your own that the built-in serializers do not know
store.UseSystemTextJsonSerializer(json =&gt;
    json.AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer()));</code></pre>
<h2 id="scheduling">Scheduling</h2>
<p><code>SchedulingOptions</code>, bound from <code>Quartz:Scheduling</code>: what happens when jobs and triggers registered in
code or in the <code>Quartz:Schedule</code> section already exist in the store under the same names, and to the stored
ones no declaration names. A scheduling file's own <a href="#/quartz-4.x/configuration/json#processingdirectives">ProcessingDirectives</a> decide
for what it declares; only <code>PruneUndeclaredInGroups</code> counts it.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>OverwriteExistingData</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>A registration replaces the stored job or trigger of the same name. Setting <code>IgnoreDuplicates</code> turns this default off.</td>
</tr>
<tr>
<td><code>IgnoreDuplicates</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>An existing name is skipped instead of throwing. Turns <code>OverwriteExistingData</code> off; setting both explicitly is refused at startup.</td>
</tr>
<tr>
<td><code>ExistingTriggers</code></td>
<td><code>ExistingTriggerHandling</code></td>
<td><code>Default</code></td>
<td>For triggers only: <code>Keep</code> leaves a stored declared trigger as it is, <code>Replace</code> stores the declaration over it, <code>Default</code> follows the two above. One trigger can say otherwise. See <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">Keeping what an operator changed</a>. Added in 4.11</td>
</tr>
<tr>
<td><code>ScheduleTriggerRelativeToReplacedTrigger</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>A replaced trigger's next fire time is computed from the old trigger's last fire time, not from now.</td>
</tr>
<tr>
<td><code>PruneUndeclaredInGroups</code></td>
<td><code>List&lt;string&gt;</code></td>
<td>empty</td>
<td>The groups the declarations own. At the first start on a persistent store, a stored job or trigger in their scope that no declaration names is deleted. Added in 4.9</td>
</tr>
</tbody></table>
<p>These compare a file or registration with the store. None of them covers one scheduling data file that
declares the same job or trigger key twice, which is always an error — see
<a href="#/quartz-4.x/configuration/json#processingdirectives">ProcessingDirectives</a>.</p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.IgnoreDuplicates = true);</code></pre>
<p><code>PruneUndeclaredInGroups</code> owns:</p>
<ul>
<li>every stored job in a listed group, with its triggers;</li>
<li>every stored trigger in a listed group, whatever its job's group;</li>
<li>every trigger of a declared job in a listed group, whatever the trigger's group.</li>
</ul>
<p>Pending manual firings, pending one-offs of <code>ScheduleJob&lt;TJob, TInput&gt;</code> and the scheduler's own triggers
are kept. Pruning belongs to a deploy that runs one version: a node starting with older declarations stores
again what they name. See
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares">Removing what the code no longer declares</a>.</p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.PruneUndeclaredInGroups.Add("reports"));</code></pre>
<h2 id="job-factory">Job factory</h2>
<p>By default jobs are resolved from the container, in a scope per firing, so a job may take scoped
dependencies. To replace the factory:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseJobFactory&lt;MyJobFactory&gt;());</code></pre>
<p>To keep it and add to the scope it opens:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.ConfigureJobScope((scope, bundle, scheduler) =&gt; { /* … */ }));</code></pre>
<h2 id="type-loader">Type loader</h2>
<p><code>TypeLoaderOptions</code>, bound from <code>Quartz:TypeLoader</code>. The one options type that is the <strong>container's</strong>,
because one <code>ITypeLoader</code> serves every scheduler in the container.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>Aliases</code></td>
<td><code>Dictionary&lt;string, string&gt;</code></td>
<td>empty</td>
<td>Maps a type name that no longer exists, as stored or configured, to the type that replaced it.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseTypeLoader(loader =&gt;
    loader.Map("Acme.Jobs.NightlyReport, Acme.Jobs", typeof(NightlyRollupJob))));</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "TypeLoader": {
      "Aliases": {
        "Acme.Jobs.NightlyReport, Acme.Jobs": "Acme.Jobs.NightlyRollupJob, Acme.Jobs"
      }
    }
  }
}</code></pre>
<ul>
<li>An alias applies wherever Quartz turns a string into a type at run time: a stored <code>JOB_CLASS_NAME</code>, a
job named in XML or JSON scheduling data, a <code>quartz.plugin.&lt;name&gt;.type</code> key.</li>
<li>Flat keys naming a scheduler's own components are read while the service collection is built, before
options exist, and are not aliased.</li>
<li>An alias whose target names no loadable type fails options validation at startup.</li>
<li>In a trimmed publish the target must be a registered type: <code>Map(name, typeof(T))</code> registers it, a
configured alias does not. See <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">Feature switches</a>.</li>
<li>Nothing is written back, so retiring an alias still needs the SQL <code>UPDATE</code> — see
<a href="#/troubleshooting#job-deserialization-failures-after-refactoring">Job deserialization failures after refactoring</a>.</li>
</ul>
<h2 id="the-other-seams">The other seams</h2>
<p>Each replaces one collaborator of the scheduler. All are <code>IQuartzBuilder</code> members, so they work the same
under <code>AddQuartz</code> and <code>QuartzSchedulerBuilder.Create(q =&gt; …)</code>.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Replaces</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseTimeProvider(timeProvider)</code></td>
<td>the clock every trigger, store and misfire calculation reads</td>
<td><code>TimeProvider.System</code>, or the container's registration if any</td>
</tr>
<tr>
<td><code>UseTypeLoader&lt;T&gt;()</code></td>
<td>how a type named by a string (a stored <code>JOB_CLASS_NAME</code>, a <code>.type</code> key) is resolved</td>
<td>resolution through the container's assemblies, with the 3.x namespace fallbacks</td>
</tr>
<tr>
<td><code>UseTypeLoader(configure)</code></td>
<td><em>configures</em> the loader instead: <code>loader.Map(oldName, typeof(NewType))</code>, the same map as <code>Quartz:TypeLoader:Aliases</code></td>
<td>no aliases</td>
</tr>
<tr>
<td><code>UseSimpleTypeLoader()</code></td>
<td>selects the built-in loader, which is internal, so there is no <code>UseTypeLoader&lt;SimpleTypeLoader&gt;()</code>. Matters only if something else registered a loader first</td>
<td>this is the default</td>
</tr>
<tr>
<td><code>UseInstanceIdGenerator&lt;T&gt;()</code></td>
<td>how <code>InstanceId</code> is derived when <code>GenerateInstanceId</code> is on</td>
<td><code>SimpleInstanceIdGenerator</code>: host name plus a timestamp</td>
</tr>
<tr>
<td><code>UseJobStore&lt;T&gt;()</code>, <code>UseJobStore&lt;T, TOptions&gt;()</code></td>
<td>the job store, for one Quartz does not ship</td>
<td>the in-memory store</td>
</tr>
<tr>
<td><code>UseDriverDelegate&lt;T&gt;()</code>, <code>UseDriverDelegate(factory)</code> (persistent store builder)</td>
<td>the SQL dialect of the ADO.NET store</td>
<td>chosen by the database method: <code>UseSqlServer</code> picks <code>SqlServerDelegate</code>, and so on</td>
</tr>
</tbody></table>
<p><code>UseTimeProvider</code> is for tests: a <code>FakeTimeProvider</code> makes <code>TriggerBuilder</code>, <code>GetFireTimeAfter</code> and
misfire calculations see the time you set, and advancing it wakes the scheduler's own waits.</p>
<h2 id="health-check">Health check</h2>
<p><code>QuartzHealthCheckOptions</code>, set by <code>AddHealthChecks().AddQuartz(configure)</code> or the scheduler's own
<code>AddQuartzHealthChecks(configure)</code>. Options are per scheduler name.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td>string?</td>
<td><code>quartz-scheduler</code>, or <code>quartz-scheduler-&lt;scheduler name&gt;</code></td>
<td>The check's registered name.</td>
</tr>
<tr>
<td><code>Tags</code></td>
<td>List&lt;string&gt;</td>
<td>empty</td>
<td>What a probe filters on. Add to it; a blank or repeated tag is refused at startup.</td>
</tr>
<tr>
<td><code>FailureStatus</code></td>
<td>HealthStatus?</td>
<td><code>Unhealthy</code></td>
<td>What a failed check reports.</td>
</tr>
<tr>
<td><code>StandbyStatus</code></td>
<td>HealthStatus?</td>
<td><code>Degraded</code></td>
<td>What a scheduler in standby reports. Standby only: a scheduler waiting for the application to start it stays degraded.</td>
</tr>
<tr>
<td><code>ClusterCheckinTolerance</code></td>
<td>double?</td>
<td><code>3</code></td>
<td>How many of its own check-in intervals a <strong>clustered</strong> node may miss before the check reports degraded. <code>null</code> or <code>0</code>: no query. Unclustered schedulers read nothing.</td>
</tr>
<tr>
<td><code>StaleFiringTolerance</code></td>
<td>double?</td>
<td><code>null</code></td>
<td>How many of the store's misfire thresholds a schedulable trigger may be overdue before degraded; twice that is unhealthy. <code>null</code> or <code>0</code>: no query. <code>3</code> is a starting value. On a node that routes, only the groups it serves count.</td>
</tr>
<tr>
<td><code>UnservedExecutionGroupTolerance</code></td>
<td>double?</td>
<td><code>3</code></td>
<td>How many of the store's misfire thresholds a schedulable trigger in a group <strong>this node does not serve</strong> may be overdue before degraded, naming the groups and the oldest fire time. Read only when the node routes (<code>Scheduler:ServedExecutionGroups</code> or <code>RefusedExecutionGroups</code> set). <code>null</code> or <code>0</code>: no query. See <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">Routing</a>.</td>
</tr>
<tr>
<td><code>RequiredJobs</code></td>
<td>List&lt;RequiredJobOptions&gt;</td>
<td>empty</td>
<td>Jobs that must have succeeded within a window. Add with <code>RequireSuccessWithin(job, window, status)</code>. See <a href="#/quartz-4.x/how-tos/job-outcomes#the-health-check">The health check</a>.</td>
</tr>
<tr>
<td><code>ReadDeclaredWindows</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>Whether the check also requires the jobs that declare a window with <code>RequireSuccessWithin</code>, read from every stored job's data map at most once a minute. <code>false</code>: <code>RequiredJobs</code> only, and nothing of the stored jobs is read.</td>
</tr>
</tbody></table>
<p><code>StaleFiringTolerance</code> is off by default because what counts as overdue is the application's call.
Standby and paused schedulers report as usual with it on. See
<a href="#/quartz-4.x/operations#health-checks-and-probes">Health checks and probes</a> for what each verdict means to a
probe and what the check does not assert.</p>
<h2 id="hosted-service">Hosted service</h2>
<p><code>QuartzHostedServiceOptions</code>, set by <code>AddQuartzHostedService(configure)</code> for every scheduler, or
<code>AddQuartzHostedService(name, configure)</code> for one. Options are per scheduler name. Quartz binds no
configuration section or <code>quartz.*</code> key to them.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>WaitForJobsToComplete</code></td>
<td>bool</td>
<td><code>false</code></td>
<td>Shutdown waits for running jobs, within the host's shutdown timeout.</td>
</tr>
<tr>
<td><code>AwaitApplicationStarted</code></td>
<td>bool</td>
<td><code>true</code></td>
<td>Start after the host has started, rather than inside its start.</td>
</tr>
<tr>
<td><code>StartDelay</code></td>
<td>TimeSpan?</td>
<td><code>null</code></td>
<td>Wait this long before starting, counted from the host's start, or from its end with <code>AwaitApplicationStarted</code>. Up to about 49.7 days.</td>
</tr>
<tr>
<td><code>AutoStart</code></td>
<td>bool</td>
<td><code>true</code></td>
<td><code>false</code>: built and bound, left in <code>Created</code> for the application to start.</td>
</tr>
<tr>
<td><code>StartFailureBehavior</code></td>
<td><code>SchedulerStartFailureBehavior</code></td>
<td><code>Ignore</code></td>
<td>What a failed start after the host has started does. <code>Ignore</code>: logged as <code>4038</code>, and the application keeps running. <code>StopHost</code>: logged, then the host is stopped and its stop throws the failure, so the process exits non-zero. A start inside the host's start fails the host whatever this says.</td>
</tr>
</tbody></table>
<p>See <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">Hosted Services Integration</a>.</p>
<h2 id="execution-history">Execution history</h2>
<p><code>ExecutionHistoryOptions</code>, set by <code>AddQuartzExecutionHistory(configure)</code>. One set for the container. The dashboard's
<code>HistoryRetention</code> and <code>HistoryMaxEntriesPerScheduler</code>, changed from their defaults, replace <code>Retention</code> and
<code>MaxEntriesPerScheduler</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>Retention</code></td>
<td>TimeSpan</td>
<td><code>1.00:00:00</code></td>
<td>Age of every result <code>RetentionByResult</code> does not name.</td>
</tr>
<tr>
<td><code>RetentionByResult</code></td>
<td>Dictionary&lt;JobRunResult, TimeSpan&gt;</td>
<td>empty</td>
<td>Age per result, matched on <code>EffectiveResult</code>. Add to it.</td>
</tr>
<tr>
<td><code>MisfireRetention</code></td>
<td>TimeSpan?</td>
<td><code>null</code>: <code>Retention</code></td>
<td>Age of the misfire feed.</td>
</tr>
<tr>
<td><code>MaxEntriesPerJob</code></td>
<td>int</td>
<td><code>0</code>: no cap</td>
<td>Rows kept per job, earliest-fired out first. <code>Failed</code> rows are exempt.</td>
</tr>
<tr>
<td><code>MaxEntriesPerScheduler</code></td>
<td>int</td>
<td><code>2000</code></td>
<td>Rows kept per scheduler in each feed, oldest out first. <code>0</code> records nothing.</td>
</tr>
<tr>
<td><code>WriteBehindInterval</code></td>
<td>TimeSpan?</td>
<td><code>null</code>: each run written as it completes</td>
<td>Database history only: queue runs and write them every interval, one status update per job. See <a href="#/quartz-4.x/tutorial/job-stores#write-behind">Write behind</a>.</td>
</tr>
</tbody></table>
<p>A zero or negative age or interval, or a negative count, fails at startup. The database history applies the
five bounds by a sweep, from one node per cluster; see <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">Execution history in the database</a>
and <a href="#/quartz-4.x/how-tos/job-outcomes#keep-history-by-result">Keep history by result</a>.</p>
<p>A process that only reads the database history, a cluster observer or a dashboard's window onto an attached store,
applies only the ages it states, and an age left at its default hides nothing there. <code>Retention</code> set to 24 hours
states nothing. See <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">A process that only reads</a>.</p>
<h2 id="listeners-calendars-and-plugins">Listeners, calendars and plugins</h2>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddSchedulerListener&lt;MySchedulerListener&gt;();
    q.AddJobListener&lt;MyJobListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("reports"));
    q.AddTriggerListener&lt;MyTriggerListener&gt;();
    q.AddPlugin&lt;MyPlugin&gt;();
});</code></pre>
<p>Listeners and plugins are ordinary services and take dependencies through their constructors.</p>
<h2 id="several-schedulers">Several schedulers</h2>
<p>A scheduler registered under a name has its own job store, thread pool, jobs and configuration. The name
is its instance name, the key its services are registered under, and the name of its options.</p>
<pre data-lang="csharp"><code>services.AddQuartz("reporting", q =&gt; q.UsePersistentStore(store =&gt; store.UseSqlServer(reportingDb)));
services.AddQuartz("ingest", q =&gt; q.UseInMemoryStore());</code></pre>
<p>Resolve them by name:</p>
<pre data-lang="csharp"><code>var reporting = await serviceProvider
    .GetRequiredKeyedService&lt;ISchedulerFactory&gt;("reporting")
    .GetScheduler();</code></pre>
<p>In configuration, use a <code>Schedulers</code> section:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Schedulers": {
      "reporting": { "ThreadPool": { "MaxConcurrency": 5 } },
      "ingest":    { "ThreadPool": { "MaxConcurrency": 20 } }
    }
  }
}</code></pre>
<h2 id="without-a-container">Without a container</h2>
<p>Console applications and tests without a host use <code>QuartzSchedulerBuilder</code>. <code>Create</code> hands the callback
the same <code>IQuartzBuilder</code> that <code>AddQuartz(q =&gt; …)</code> does, over a container it creates itself:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(options =&gt; options.InstanceName = "reporting")
        .UseDefaultThreadPool(maxConcurrency: 20)
        .UseInMemoryStore())
    .BuildScheduler();</code></pre>
<p>It adds only the terminal methods: <code>Build()</code> for the factory and <code>BuildScheduler()</code> for the scheduler.
<code>AddJob</code>, <code>AddTrigger</code>, <code>ScheduleJob</code>, <code>AddCalendar</code> and every package's extensions go inside the
callback, as under a host.</p>
<p>A scheduler configured entirely by flat <code>quartz.*</code> keys:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .BuildScheduler();</code></pre>
<p><code>UseProperties</code> checks keys against the ones Quartz reads and reports a misspelling; set
<code>quartz.checkConfiguration</code> to <code>false</code> to allow keys of your own. Code wins over properties, whichever
is applied first.</p>
<p><strong>The check covers a property bag you wrote, not <code>appsettings.json</code>.</strong></p>
<ul>
<li>It runs for <code>UseProperties</code> and the <code>AddQuartz(services, properties, …)</code> overloads, the shape a 3.x
application migrates in.</li>
<li>Keys from an <code>IConfiguration</code> section are not checked: every key under <code>Quartz:</code> becomes a <code>quartz.*</code>
key whether Quartz reads it or not, so your own settings there would be rejected.</li>
<li>So a misspelled key in <code>appsettings.json</code> is silently ignored: <code>Quartz:Scheduler:IdelWaitTime</code> leaves
the default thirty seconds in force. Check a new key against the tables above.</li>
<li>Casing is not the risk: configuration keys are case-insensitive, so <code>Quartz:Jobstore:TablePrefix</code> is
<code>Quartz:JobStore:TablePrefix</code>. A name you choose keeps its case: <code>Quartz:ExecutionLimit:Reports</code> limits
the group <code>Reports</code>, and <code>Quartz:DataSource:MyDS</code> is the data source <code>MyDS</code>.</li>
</ul>
<p><strong>The job store is checked either way.</strong> A persistent store refuses a <code>quartz.jobStore.*</code> key that
nothing reads, written flat or as <code>Quartz:JobStore:TabelPrefix</code> — see
<a href="#/quartz-4.x/configuration/reference#unknown-job-store-keys">Unknown job store keys</a>. The keys under that prefix are known exhaustively: the
store's options, its clustering sub-section, its lock handler's keys, and the two keys that select a type.</p>
<h2 id="legacy-property-keys">Legacy property keys</h2>
<p>Earlier versions used flat <code>quartz.*</code> string keys. They still work: each is translated into the option
above and produces the same result.</p>
<ul>
<li>Flat-format durations are integer <strong>milliseconds</strong> (<code>quartz.scheduler.idleWaitTime = 30000</code>); typed
options are <code>TimeSpan</code> (<code>"00:00:30"</code>).</li>
<li>A <code>.type</code> key names an implementation. In code, use the matching <code>Use*</code> method, which the compiler
checks.</li>
<li>Under <code>PublishTrimmed</code> or <code>PublishAot</code>, a <code>.type</code> key, <code>quartz.jobStore.driverDelegateInitString</code>,
<code>quartz.dbprovider.NAME.*</code>, <code>quartz.plugin.NAME.*</code> and a component's leftover keys are refused unless
<code>QuartzLegacyComponentKeysSupport</code> is <code>true</code>. Quartz's own spellings of <code>quartz.jobStore.type</code>,
<code>quartz.threadPool.type</code> and <code>quartz.serializer.type</code>, and <code>SYS_PROP</code>, still work. See
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">Feature switches</a>.</li>
</ul>
<table>
<thead>
<tr>
<th>Flat key</th>
<th>Option</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.scheduler.instanceName</code></td>
<td><code>Scheduler:InstanceName</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.instanceId</code></td>
<td><code>Scheduler:InstanceId</code> (<code>AUTO</code> and <code>SYS_PROP</code> set <code>GenerateInstanceId</code>)</td>
</tr>
<tr>
<td><code>quartz.scheduler.idleWaitTime</code></td>
<td><code>Scheduler:IdleWaitTime</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code></td>
<td><code>Scheduler:MaxBatchSize</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</code></td>
<td><code>Scheduler:BatchTriggerAcquisitionFireAheadTimeWindow</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.interruptJobsOnShutdown</code></td>
<td><code>Scheduler:ShutdownJobInterruption</code> — <code>true</code> alone means <code>WhenNotWaitingForJobs</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.interruptJobsOnShutdownWithWait</code></td>
<td><code>Scheduler:ShutdownJobInterruption</code> — <code>true</code> alone means <code>WhenWaitingForJobs</code>; both keys <code>true</code> means <code>Always</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.servedExecutionGroups</code></td>
<td><code>Scheduler:ServedExecutionGroups</code>, or <code>ServeExecutionGroups(…)</code> — comma-separated, entries trimmed; <code>_</code> is the ungrouped bucket. Added in 4.6</td>
</tr>
<tr>
<td><code>quartz.scheduler.refusedExecutionGroups</code></td>
<td><code>Scheduler:RefusedExecutionGroups</code>, or <code>RefuseExecutionGroups(…)</code> — the same spellings. Added in 4.6</td>
</tr>
<tr>
<td><code>quartz.scheduler.defaultMisfireHandling</code></td>
<td><code>Scheduler:DefaultMisfireHandling</code> — <code>SmartPolicy</code>, <code>IgnoreMisfires</code>, <code>FireAndProceed</code> or <code>DoNothing</code>. See <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">The scheduler's default instruction</a>. Added in 4.6</td>
</tr>
<tr>
<td><code>quartz.scheduler.defaultTimeZone</code></td>
<td><code>Scheduler:DefaultTimeZone</code>, or <code>UseDefaultTimeZone(…)</code> — an IANA or Windows id. See <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">The scheduler's default time zone</a>. Added in 4.7</td>
</tr>
<tr>
<td><code>quartz.scheduler.pruneUndeclaredInGroups</code></td>
<td><code>Scheduling:PruneUndeclaredInGroups</code> — comma-separated, entries trimmed. See <a href="#/quartz-4.x/configuration/reference#scheduling">Scheduling</a>. Added in 4.9</td>
</tr>
<tr>
<td><code>quartz.scheduler.existingTriggers</code></td>
<td><code>Scheduling:ExistingTriggers</code> — <code>Default</code>, <code>Replace</code> or <code>Keep</code>. See <a href="#/quartz-4.x/configuration/reference#scheduling">Scheduling</a>. Added in 4.11</td>
</tr>
<tr>
<td><code>quartz.context.key.NAME</code></td>
<td><code>Scheduler:Context:NAME</code></td>
</tr>
<tr>
<td><code>quartz.executionLimit.GROUP</code>, <code>quartz.clusterExecutionLimit.GROUP</code></td>
<td><code>UseExecutionLimits(…)</code>; in <code>appsettings.json</code>, <code>ExecutionLimit:GROUP</code> and <code>ClusterExecutionLimit:GROUP</code>, where <code>tenant:*</code> is a prefix. See <a href="#/quartz-4.x/tutorial/execution-groups#configuring-execution-limits">Configuring execution limits</a></td>
</tr>
<tr>
<td><code>quartz.threadPool.maxConcurrency</code> (or <code>threadCount</code>)</td>
<td><code>ThreadPool:MaxConcurrency</code></td>
</tr>
<tr>
<td><code>quartz.threadPool.type</code></td>
<td><code>UseThreadPool&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.type</code></td>
<td><code>UseInMemoryStore()</code> / <code>UsePersistentStore()</code>, with <code>UseAmbientTransactions()</code> inside it for the store 3.x called <code>JobStoreCMT</code>; <code>UsePersistentStore&lt;T&gt;()</code> for a persistent store of your own</td>
</tr>
<tr>
<td><code>quartz.jobStore.misfireThreshold</code></td>
<td><code>JobStore:MisfireThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.tablePrefix</code></td>
<td><code>JobStore:TablePrefix</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.useProperties</code></td>
<td><code>JobStore:StoreJobDataAsStrings</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.makeThreadsDaemons</code></td>
<td><code>JobStore:UseBackgroundThreads</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clustered</code></td>
<td><code>JobStore:Clustering:Enabled</code>, or <code>UseClustering()</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.acceptEnlistedTransactions</code></td>
<td><code>JobStore:AcceptEnlistedTransactions</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.openConnection</code></td>
<td><code>JobStore:OpenConnection</code>, read only by the ambient-transaction store</td>
</tr>
<tr>
<td><code>quartz.jobStore.clusterCheckinInterval</code></td>
<td><code>JobStore:Clustering:CheckinInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clusterCheckinMisfireThreshold</code></td>
<td><code>JobStore:Clustering:CheckinMisfireThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clustering.enabled</code></td>
<td><code>JobStore:Clustering:Enabled</code> — the hierarchical spelling of <code>quartz.jobStore.clustered</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clustering.checkinInterval</code></td>
<td><code>JobStore:Clustering:CheckinInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.clustering.checkinMisfireThreshold</code></td>
<td><code>JobStore:Clustering:CheckinMisfireThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.driverDelegateType</code></td>
<td><code>JobStore:DriverDelegateType</code>; the <code>UseSqlServer()</code> family sets it</td>
</tr>
<tr>
<td><code>quartz.jobStore.schemaProvisioning</code></td>
<td><code>JobStore:SchemaProvisioning</code> — <code>None</code>, <code>Validate</code> or <code>Create</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.performSchemaValidation</code></td>
<td><code>JobStore:SchemaProvisioning</code> — <code>true</code> means <code>Validate</code>, <code>false</code> means <code>None</code>; the key above says all three</td>
</tr>
<tr>
<td><code>quartz.jobStore.executionHistory</code></td>
<td><code>UseExecutionHistory()</code> — keeps the execution history in this scheduler's database. Needs the history's tables and columns, from <code>database/migrations/4.2/add_execution_history_&lt;db&gt;.sql</code> onwards; see <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">Execution history in the database</a></td>
</tr>
<tr>
<td><code>quartz.jobStore.clusterObserver</code></td>
<td><code>JobStore:ClusterObserver</code>, or <code>UseClusterObserver()</code> — refuses <code>Start()</code> and keeps this scheduler out of <code>QueryClusterNodes()</code>. Added in 4.9.2</td>
</tr>
<tr>
<td><code>quartz.jobStore.useDBLocks</code></td>
<td><code>JobStore:UseDbLocks</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.lockOnInsert</code></td>
<td><code>JobStore:LockOnInsert</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.acquireTriggersWithinLock</code></td>
<td><code>JobStore:AcquireTriggersWithinLock</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.lockFreeFiringRounds</code></td>
<td><code>JobStore:LockFreeFiringRounds</code> — added in 4.6; <code>false</code> restores 4.5's locked rounds</td>
</tr>
<tr>
<td><code>quartz.jobStore.selectWithLockSQL</code></td>
<td><code>JobStore:SelectWithLockSql</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.txIsolationLevelSerializable</code></td>
<td><code>JobStore:TransactionIsolationLevel</code> — <code>true</code> means <code>Serializable</code>; unset says nothing, not <code>ReadCommitted</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.misfireHandlerFrequency</code></td>
<td><code>JobStore:MisfireHandlerFrequency</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.maxMisfiresToHandleAtATime</code></td>
<td><code>JobStore:MaxMisfiresToHandleAtATime</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.doubleCheckLockMisfireHandler</code></td>
<td><code>JobStore:DoubleCheckLockMisfireHandler</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.maxTransientRetries</code></td>
<td><code>JobStore:MaxTransientRetries</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.transientRetryInterval</code></td>
<td><code>JobStore:TransientRetryInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.dbRetryInterval</code></td>
<td><code>JobStore:DbRetryInterval</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.commandTimeout</code></td>
<td><code>JobStore:CommandTimeout</code> — added in 3.22, in milliseconds; <code>0</code> means the provider's default, i.e. the option left unset</td>
</tr>
<tr>
<td><code>quartz.jobStore.retryableActionErrorLogThreshold</code></td>
<td><code>JobStore:RetryableActionErrorLogThreshold</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.maxConsecutiveFireFailures</code></td>
<td><code>JobStore:MaxConsecutiveFireFailures</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.recoverFiringsCancelledByShutdown</code></td>
<td><code>JobStore:RecoverFiringsCancelledByShutdown</code></td>
</tr>
<tr>
<td><code>quartz.jobStore.dataSource</code></td>
<td>set by the database methods</td>
</tr>
<tr>
<td><code>quartz.dataSource.NAME.provider</code></td>
<td><code>DataSource:NAME:Provider</code></td>
</tr>
<tr>
<td><code>quartz.dataSource.NAME.connectionString</code></td>
<td><code>DataSource:NAME:ConnectionString</code></td>
</tr>
<tr>
<td><code>quartz.dataSource.NAME.connectionStringName</code></td>
<td><code>DataSource:NAME:ConnectionStringName</code></td>
</tr>
<tr>
<td><code>quartz.dbprovider.NAME.*</code></td>
<td>the metadata factory on <code>UseGenericDatabase</code>; the keys still work</td>
</tr>
<tr>
<td><code>quartz.serializer.type</code></td>
<td><code>UseSystemTextJsonSerializer()</code> / <code>UseNewtonsoftJsonSerializer()</code></td>
</tr>
<tr>
<td><code>quartz.serializer.PROPERTY</code></td>
<td>sets that property on the serializer — e.g. <code>quartz.serializer.RegisterTriggerConverters = true</code></td>
</tr>
<tr>
<td><code>quartz.plugin.NAME.type</code></td>
<td><code>AddPlugin&lt;T&gt;()</code> or the plugin's own <code>Use*</code> method</td>
</tr>
<tr>
<td><code>quartz.jobStore.lockHandler.type</code></td>
<td><code>UseLockHandler&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.jobFactory.type</code></td>
<td><code>UseJobFactory&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.typeLoadHelper.type</code></td>
<td><code>UseTypeLoader&lt;T&gt;()</code></td>
</tr>
<tr>
<td><code>quartz.scheduler.instanceIdGenerator.type</code></td>
<td><code>UseInstanceIdGenerator&lt;T&gt;()</code>; other <code>quartz.scheduler.instanceIdGenerator.*</code> keys configure it</td>
</tr>
<tr>
<td><code>quartz.timeProvider.type</code></td>
<td><code>UseTimeProvider(timeProvider)</code></td>
</tr>
</tbody></table>
<p><strong>Nine key prefixes are rejected rather than ignored</strong>, because they no longer configure anything. Each
is reported by name with its replacement, not as an unknown property, since a configuration carrying one
was configuring something real:</p>
<table>
<thead>
<tr>
<th>Rejected key</th>
<th>Why</th>
<th>Instead</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.scheduler.threadName</code>, <code>quartz.scheduler.makeSchedulerThreadDaemon</code></td>
<td>the scheduling loop is a <code>Task</code>, not a <code>Thread</code>: it has no name and never held a process open</td>
<td>remove them; for the misfire and cluster threads, which are real threads, use <code>quartz.jobStore.makeThreadsDaemons</code> / <code>JobStore:UseBackgroundThreads</code></td>
</tr>
<tr>
<td><code>quartz.jobListener.NAME.type</code>, <code>quartz.triggerListener.NAME.type</code></td>
<td>a listener named by properties had no matchers, so it heard everything, and its type was found by reflection</td>
<td><code>AddJobListener&lt;T&gt;(matchers)</code> and <code>AddTriggerListener&lt;T&gt;(matchers)</code>, which take the matchers and build the listener through the container</td>
</tr>
<tr>
<td><code>quartz.jobStore.lockHandler.tablePrefix</code>, <code>quartz.jobStore.lockHandler.schedName</code>, <code>quartz.jobStore.lockHandler.schedulerName</code></td>
<td>the job store tells the lock handler its table prefix and scheduler name through <code>ILockHandler.Initialize</code></td>
<td>set <code>quartz.jobStore.tablePrefix</code> and <code>quartz.scheduler.instanceName</code>; a 3.x configuration that sets these fails at startup</td>
</tr>
<tr>
<td><code>quartz.scheduler.proxy*</code>, <code>quartz.scheduler.exporter*</code></td>
<td>remoting, which .NET no longer supports</td>
<td>nothing</td>
</tr>
</tbody></table>
<p><strong>Removed in 4.x</strong>, with no replacement: <code>quartz.scheduler.proxy*</code> and <code>quartz.scheduler.exporter*</code>
(rejected with an exception, as above, not ignored) and <code>quartz.threadExecutor*</code> (no implementation left
to choose).</p>
<ul>
<li><strong>Every key has both spellings</strong>, including those that select an implementation: <code>JobStore:Type</code>,
<code>JobStore:DriverDelegateType</code>, <code>JobStore:LockHandler:Type</code>, <code>ThreadPool:Type</code> and the rest. A file never
has to mix the forms, and a component with no options type of its own is still configurable, since its
settings are read as flat keys either way.</li>
<li><strong>Durations</strong> may be <code>00:00:30</code> or a bare <code>30000</code>, read as milliseconds for 3.x configuration files.</li>
<li><strong>Code wins</strong> when a setting is given twice: a <code>UsePersistentStore</code> in code beats a leftover
<code>quartz.jobStore.type</code>, and <code>ConfigureScheduler</code> beats <code>appsettings.json</code>. The built-in fallbacks (the
driver delegate and the serializer) are registered last, so they apply only when nothing else claimed
the slot.</li>
</ul>
<h3 id="unknown-job-store-keys">Unknown job store keys</h3>
<p>A persistent store refuses, by name, a key under <code>quartz.jobStore</code> that nothing reads, when it resolves
its settings (in the startup validation <code>UsePersistentStore</code> declares, or when the store is built):</p>
<pre data-lang="text"><code>Unknown configuration property 'quartz.jobStore.dbRetryIntreval'. It is not a setting of the ADO.NET
job store, and no other reader consults it. Set 'quartz.checkConfiguration' to false to allow keys
Quartz does not read.</code></pre>
<p>(3.x failed on such a key too. 4.0 ignored it, so a typo, or a key a newer 3.x line added that 4.x did
not yet translate, left the default in force silently.)</p>
<p>Counted as read:</p>
<ul>
<li>every flat key in the tables above;</li>
<li>every property of <code>AdoJobStoreOptions</code> and its <code>Clustering</code> sub-section, spelled as the options type
spells it;</li>
<li>every <code>quartz.jobStore.lockHandler.*</code> key, written onto the lock handler by name, which reports an
unknown one itself;</li>
<li><code>quartz.jobStore.driverDelegateInitString</code>, whose contents are checked as they are parsed.</li>
</ul>
<p>Case does not matter: <code>quartz.jobstore.tableprefix</code> is <code>quartz.jobStore.tablePrefix</code>.</p>
<p>Not covered:</p>
<ul>
<li>A store with no options type of its own (yours, or another package's) still has leftover keys under
this prefix written onto it by name, so an unknown one fails there, with the same message.</li>
<li>An in-memory store refuses nothing: it reads one key under this prefix, and the others are not its
settings.</li>
</ul>
`
})
