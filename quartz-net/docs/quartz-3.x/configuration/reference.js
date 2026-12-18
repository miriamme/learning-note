// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/configuration/reference", {
  ko: `<h2 id="quartz-net-configuration-reference"><code>Quartz.NET</code> 설정 레퍼런스</h2>

<p><code>StdSchedulerFactory</code>는 현재 작업 디렉터리에서 <code>quartz.config</code>를로드합니다. 실패하면 <code>quartz.config</code>가 Quartz dll에 내장되어 있습니다. 다른 파일을 사용하려면 시스템 속성 <code>quartz.properties</code>을 경로로 설정하거나 <code>Initialize(xx)</code> 방법 중 하나를 <code>GetScheduler()</code> 이전에 호출하십시오.</p>
<p>공장은 <code>IJobStore</code>, <code>IThreadPool</code> 및 다른 SPI 유형 이름을 입력하여 일치 속성 세터를 통해 더 많은 속성을 설정합니다. 예를 들어 <code>quartz.jobStore.myProp = 10</code>는 작업 저장소에 <code>MyProp</code>의 setter를 호출합니다. 값은 원시 유형 (int, long, float, double, boolean 및 string)로 변환됩니다.</p>
<p>값은 <code>$@other.property.name</code>과 다른 속성을 참조 할 수 있습니다. 예를 들어 <code>$@quartz.scheduler.instanceName</code>.</p>
<blockquote>
<p><strong>TIP</strong> Code-based 구성은 이 동일한 열쇠를 건설합니다.</p>
</blockquote>
<h2 id="main-configuration">Main Configuration</h2>
<p>Scheduler identity 및 기타 최상위 설정.</p>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>필수 여부</th>
<th>타입</th>
<th>기본 값</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.scheduler.instanceName</td>
<td>아무 것도</td>
<td>string</td>
<td>'QuartzScheduler'</td>
</tr>
<tr>
<td>quartz.scheduler.instanceId</td>
<td>아무 것도</td>
<td>string</td>
<td>'NON_CLUSTERED'</td>
</tr>
<tr>
<td>quartz.scheduler.instanceIdGenerator.type</td>
<td>아무 것도</td>
<td>string</td>
<td>Quartz.Simpl.SimpleInstanceIdGenerator, Quartz</td>
</tr>
<tr>
<td>quartz.scheduler.threadName</td>
<td>아무 것도</td>
<td>string</td>
<td>인스턴스 이름 + '_QuartzSchedulerThread'</td>
</tr>
<tr>
<td>quartz.scheduler.makeSchedulerThreadDaemon</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.scheduler.idleWaitTime</td>
<td>아무 것도</td>
<td>long</td>
<td>30000</td>
</tr>
<tr>
<td>quartz.scheduler.typeLoadHelper.type</td>
<td>아무 것도</td>
<td>string</td>
<td>Quartz.Simpl.SimpleTypeLoadHelper</td>
</tr>
<tr>
<td>quartz.scheduler.jobFactory.type</td>
<td>아무 것도</td>
<td>string</td>
<td>Quartz.Simpl.PropertySettingJobFactory</td>
</tr>
<tr>
<td>quartz.context.key.SOME_KEY</td>
<td>아무 것도</td>
<td>string</td>
<td>아무도</td>
</tr>
<tr>
<td>quartz.scheduler.wrapJobExecutionInUserTransaction</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.scheduler.batchTriggerAcquisitionMaxCount</td>
<td>아무 것도</td>
<td>int</td>
<td>1</td>
</tr>
<tr>
<td>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</td>
<td>아무 것도</td>
<td>long</td>
<td>0</td>
</tr>
</tbody></table>
<h3 id="quartz-scheduler-instancename"><code>quartz.scheduler.instanceName</code></h3>
<p>모든 문자열. 스케줄러는 의미가 없습니다. 클라이언트 코드는 스케줄러에게 한 프로그램에서 할당하는 것을 말합니다. 클러스터에서 동일한 논리 스케줄러의 모든 인스턴스는 동일한 이름을 사용해야 합니다.</p>
<h3 id="quartz-scheduler-instanceid"><code>quartz.scheduler.instanceId</code></h3>
<p>클러스터의 한 논리 스케줄러의 인스턴스 중 고유 한 문자열. <code>AUTO</code>은 id를 생성합니다. <code>SYS_PROP</code>는 시스템 속성 <code>quartz.scheduler.instanceId</code>에서 그것을 읽습니다.</p>
<h3 id="quartz-scheduler-instanceidgenerator-type"><code>quartz.scheduler.instanceIdGenerator.type</code></h3>
<p><code>quartz.scheduler.instanceId</code>이 <code>AUTO</code>일 때만 사용됨. 기본값은 <code>Quartz.Simpl.SimpleInstanceIdGenerator</code>이며 호스트 이름과 타임 스탬프에서 ID를 생성합니다. 다른 구현:</p>
<ul>
<li><code>SystemPropertyInstanceIdGenerator</code>: 시스템 속성 <code>quartz.scheduler.instanceId</code>를 읽습니다.</li>
<li><code>HostnameInstanceIdGenerator</code>: 로컬 호스트 이름(<code>Dns.GetHostEntry(Dns.GetHostName())</code>)을 사용합니다.</li>
</ul>
<p><code>InstanceIdGenerator</code> 인터페이스를 직접 구현할 수 있습니다.</p>
<h3 id="quartz-scheduler-threadname"><code>quartz.scheduler.threadName</code></h3>
<p>메인 스케줄러 스레드의 이름. <code>quartz.scheduler.instanceName</code> 플러스 <code>_QuartzSchedulerThread</code>에 기본값.</p>
<h3 id="quartz-scheduler-makeschedulerthreaddaemon"><code>quartz.scheduler.makeSchedulerThreadDaemon</code></h3>
<p><code>true</code> 또는 <code>false</code> : 메인 스케줄러 스레드가 데몬 스레드인지 여부.</p>
<h3 id="quartz-scheduler-idlewaittime"><code>quartz.scheduler.idleWaitTime</code></h3>
<p>Milliseconds 스케줄러는 idle이 될 때 사용할 수 있는 트리거를 다시 채우기 전에 기다립니다. XA 트랜잭션을 사용하지 않고 즉시 실행을 갖는 트리거의 지연된 실행를 볼 필요가 없습니다. 5000 ms 미만의 값은 과도한 데이터베이스 쿼리를 발생시키고 권장되지 않습니다. 1000 미만의 값은 법적이 아닙니다.</p>
<h3 id="quartz-scheduler-typeloadhelper-type"><code>quartz.scheduler.typeLoadHelper.type</code></h3>
<p><code>Quartz.Simpl.SimpleTypeLoadHelper</code>에 기본, <code>Type.GetType()</code>로 유형의 가장 강력한 선택.</p>
<h3 id="quartz-scheduler-jobfactory-type"><code>quartz.scheduler.jobFactory.type</code></h3>
<p><code>IJobFactory</code>을 생성하는 <code>IJob</code> 인스턴스. 기본값은 <code>Quartz.Simpl.PropertySettingJobFactory</code>, <code>Activator.CreateInstance</code>를 호출하여 모든 실행 전에 새로운 인스턴스를 호출합니다. 또한 스케줄러 컨텍스트와 작업과 트리거 <code>JobDataMaps</code>에서 반사하여 작업의 속성을 설정합니다.</p>
<h3 id="quartz-context-key-some-key"><code>quartz.context.key.SOME_KEY</code></h3>
<p>문자열로 스케줄러 컨텍스트에 배치된 이름값 쌍(<code>IScheduler.Context</code>). <code>quartz.context.key.MyKey = MyValue</code>는 <code>scheduler.Context.Put("MyKey", "MyValue")</code>와 동일합니다.</p>
<h3 id="quartz-scheduler-batchtriggeracquisitionmaxcount"><code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code></h3>
<p>노드의 최대 수는 한 번에 발포할 수 있습니다. 기본 1 더 큰 값은 클러스터 노드 사이에 불균형 부하의 비용에서 한 번에 매우 많은 트리거가 실행을 때보다 효율적으로 실행을줍니다.</p>
<p><code>AdoJobStore</code>와 값 &gt; 1, <code>quartz.jobStore.acquireTriggersWithinLock</code>을 <code>true</code>로 설정하여 데이터 손상을 방지합니다.</p>
<h3 id="quartz-scheduler-batchtriggeracquisitionfireaheadtimewindow"><code>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</code></h3>
<p>Milliseconds는 트리거를 인수하고 예정된 실행 시간의 앞서 실행을 붙일 수 있습니다. 기본 0. 더 큰 값은 일괄 처리가 한 번에 1 트리거를 선택하여 정밀 비용 : 트리거는이 훨씬 일찍 불릴 수 있습니다. 매우 많은 트리거가 동시에 실행을 떨어질 때 성능에 그것을 사용하십시오.</p>
<h2 id="threadpool">ThreadPool</h2>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>필수 여부</th>
<th>타입</th>
<th>기본 값</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.threadPool.type</td>
<td>아무 것도</td>
<td>string</td>
<td>Quartz.Simpl.DefaultThreadPool</td>
</tr>
<tr>
<td>quartz.threadPool.maxConcurrency</td>
<td>아무 것도</td>
<td>int</td>
<td>10</td>
</tr>
</tbody></table>
<h3 id="quartz-threadpool-type"><code>quartz.threadPool.type</code></h3>
<p>스레드 풀 구현. <code>Quartz.Simpl.DefaultThreadPool</code>는 Quartz과 소송을 거의 모든 사용자와 함께 배송합니다. .NET 작업 큐에 작업을 파견하고 동시 작업의 구성 된 최대를 시행합니다. CLR 레벨에서 스레드 풀을 조정하려면 CLR의 관리 스레드 풀을 참조하십시오. <a href="https://docs.microsoft.com/en-us/dotnet/standard/threading/the-managed-thread-pool">↗ CLR's managed thread pool</a></p>
<h3 id="quartz-threadpool-maxconcurrency"><code>quartz.threadPool.maxConcurrency</code></h3>
<p>CLR 스레드 풀에 파견될 수 있는 동시 작업의 수. 며칠 만 1 일 몇 번의 작업을 수행. 수천 건의 작업를 갖는 데, 매 분마다 많은 회계가 필요 할 수 있습니다 50 또는 100, 작업에 따라 작업의 작업과 시스템의 리소스. CLR 스레드 풀은 Quartz에서 별도로 구성됩니다.</p>
<h3 id="custom-threadpools">Custom ThreadPools</h3>
<p>사용자 정의 스레드 풀의 속성은 다음과 같은 이름을 지정할 때 반영에 의해 설정된다:</p>
<pre data-lang="text"><code>quartz.threadPool.type = MyLibrary.FooThreadPool, MyLibrary
quartz.threadPool.somePropOfFooThreadPool = someValue</code></pre>
<h2 id="listeners">Listeners</h2>
<p><code>StdSchedulerFactory</code>은 글로벌 리스너를 만들 수 있으며, 애플리케이션은 실행시에 등록 할 수 있습니다. 글로벌 리스너는 모든 작업 또는 트리거의 사건을, 그것 참고하는 그들의 뿐만 아니라 받습니다.</p>
<p>구성 파일에서 각 리스너는 이름, 유형 및 설정할 속성을 부여합니다. 유형은 no-arg constructor를 필요로 합니다. 속성은 반사로 설정되며, primitive 값(문자 포함)만 지원됩니다.</p>
<p>글로벌 <code>TriggerListener</code>:</p>
<pre data-lang="text"><code>quartz.triggerListener.NAME.type = MyLibrary.MyListenerType, MyLibrary
quartz.triggerListener.NAME.propName = propValue
quartz.triggerListener.NAME.prop2Name = prop2Value</code></pre>
<p>글로벌 <code>JobListener</code>:</p>
<pre data-lang="text"><code>quartz.jobListener.NAME.type = MyLibrary.MyListenerType, MyLibrary
quartz.jobListener.NAME.propName = propValue
quartz.jobListener.NAME.prop2Name = prop2Value</code></pre>
<h2 id="plug-ins">플러그인</h2>
<p>플러그 인은 리스너와 같은 구성됩니다. 이름, 유형 및 모든 속성. 유형은 no-arg constructor를 필요로 합니다. 속성은 반사로 설정되며, primitive 값(문자 포함)만 지원됩니다.</p>
<pre data-lang="text"><code>quartz.plugin.NAME.type = MyLibrary.MyPluginType, MyLibrary
quartz.plugin.NAME.propName = propValue
quartz.plugin.NAME.prop2Name = prop2Value</code></pre>
<p><a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a> 패키지는 여러 플러그인을 발송합니다. 예제는 다음과 같습니다.</p>
<h3 id="sample-configuration-of-logging-trigger-history-plugin">Logging Trigger History Plugin의 샘플 구성</h3>
<p>로그인한 트리거를 통해 이벤트를 트리거합니다.</p>
<pre data-lang="text"><code>quartz.plugin.triggHistory.type = Quartz.Plugin.History.LoggingTriggerHistoryPlugin, Quartz.Plugins
quartz.plugin.triggHistory.triggerFiredMessage = Trigger {1}.{0} fired job {6}.{5} at: {4:HH:mm:ss MM/dd/yyyy}
quartz.plugin.triggHistory.triggerCompleteMessage = Trigger {1}.{0} completed firing job {6}.{5} at {4:HH:mm:ss MM/dd/yyyy} with resulting trigger instruction code: {9}</code></pre>
<h3 id="sample-configuration-of-structured-logging-plugins">Structured Logging Plugins의 샘플 구성</h3>
<p>로깅 트리거 / 작업 역사 플러그인에 대안. 그들은 메시지 템플릿 매개 변수 (e.g. <code>{JobName}</code>) 대신 지수 기반 위주자(<code>{0}</code>) 대신 Serilog 및 NLog와 같은 구조화된 로깅 싱크를 위한. Message Templates는 속성을 통해 사용자 정의 할 수 있으며, 같은 이름의 매개 변수와 함께.</p>
<p><strong>StructuredLoggingJobHistoryPlugin</strong></p>
<pre data-lang="text"><code>quartz.plugin.structuredJobLogging.type = Quartz.Plugin.History.StructuredLoggingJobHistoryPlugin, Quartz.Plugins
quartz.plugin.structuredJobLogging.jobToBeFiredMessage = Job {JobGroup}.{JobName} fired by trigger {TriggerGroup}.{TriggerName} at {FireTime} scheduled at {ScheduledFireTime} next fire at {NextFireTime} refire count {RefireCount}
quartz.plugin.structuredJobLogging.jobSuccessMessage = Job {JobGroup}.{JobName} execution complete at {FireTime} triggered by {TriggerGroup}.{TriggerName} with result {Result}</code></pre>
<p><strong>StructuredLoggingTriggerHistoryPlugin</strong></p>
<pre data-lang="text"><code>quartz.plugin.structuredTriggerLogging.type = Quartz.Plugin.History.StructuredLoggingTriggerHistoryPlugin, Quartz.Plugins
quartz.plugin.structuredTriggerLogging.triggerFiredMessage = Trigger {TriggerGroup}.{TriggerName} fired job {JobGroup}.{JobName} at {FireTime} scheduled at {ScheduledFireTime} next fire at {NextFireTime} refire count {RefireCount}
quartz.plugin.structuredTriggerLogging.triggerCompleteMessage = Trigger {TriggerGroup}.{TriggerName} completed firing job {JobGroup}.{JobName} at {CompletedTime} scheduled at {ScheduledFireTime} next fire at {NextFireTime} with instruction {TriggerInstructionCode}</code></pre>
<h3 id="sample-configuration-of-xml-scheduling-data-processor-plugin">XML Scheduling Data Processor Plugin의 샘플 구성</h3>
<p>XML 파일에서 작업과 트리거를 읽고 초기화 중에 스케줄러에 추가합니다. 기존 데이터를 삭제할 수도 있습니다.</p>
<pre data-lang="text"><code>quartz.plugin.jobInitializer.type = Quartz.Plugin.Xml.XMLSchedulingDataProcessorPlugin, Quartz.Plugins
quartz.plugin.jobInitializer.fileNames = data/my_job_data.xml
quartz.plugin.jobInitializer.failOnFileNotFound = true</code></pre>
<p>파일의 스키마는 <a href="https://github.com/quartznet/quartznet/blob/master/src/Quartz/Xml/job_scheduling_data_2_0.xsd">job_scheduling_data_2_0.xsd</a>입니다.</p>
<h3 id="sample-configuration-of-shutdown-hook-plugin">Shutdown Hook Plugin의 샘플 구성</h3>
<p>CLR가 종료될 때 스케줄러에 종료합니다.</p>
<pre data-lang="text"><code>quartz.plugin.shutdownhook.type = Quartz.Plugin.Management.ShutdownHookPlugin, Quartz.Plugins
quartz.plugin.shutdownhook.cleanShutdown = true</code></pre>
<h3 id="sample-configuration-of-job-interrupt-monitor-plugin">작업 Interrupt Monitor Plugin의 샘플 구성</h3>
<p>활성화되면, 스케줄러가 구성된 최대보다 더 긴 작업을 중단하려고 합니다. 기본 최대는 5분입니다. 구성 값은 밀리초입니다.</p>
<pre data-lang="text"><code>quartz.plugin.jobAutoInterrupt.type = Quartz.Plugin.Interrupt.JobInterruptMonitorPlugin, Quartz.Plugins
quartz.plugin.jobAutoInterrupt.defaultMaxRunTime = 3000000</code></pre>
<h2 id="remoting-server-and-client">Remoting Server 및 Client</h2>
<blockquote class="warn">
<p>.NET Full Framework에서만 작동되는 경고. 또한 안전하지 않다.</p>
</blockquote>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>필수 여부</th>
<th>타입</th>
<th>기본 값</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.scheduler.exporter.type</td>
<td>예</td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.scheduler.exporter.port</td>
<td>예</td>
<td>int</td>
<td></td>
</tr>
<tr>
<td>quartz.scheduler.exporter.bindName</td>
<td>아무 것도</td>
<td>string</td>
<td>'QuartzScheduler'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.channelType</td>
<td>아무 것도</td>
<td>string</td>
<td>'tcp'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.channelName</td>
<td>아무 것도</td>
<td>string</td>
<td>'http'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.typeFilterLevel</td>
<td>아무 것도</td>
<td>string</td>
<td>'Full'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.rejectRemoteRequests</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false</td>
</tr>
</tbody></table>
<p>재조정 서버로 스케줄러를 내보내려면 <code>quartz.scheduler.exporter.type</code>을 <code>Quartz.Simpl.RemotingSchedulerExporter, Quartz</code>로 설정하십시오.</p>
<h3 id="quartz-scheduler-exporter-type"><code>quartz.scheduler.exporter.type</code></h3>
<p><code>ISchedulerExporter</code> 타입. <code>Quartz.Simpl.RemotingSchedulerExporter, Quartz</code>만 지원됩니다.</p>
<h3 id="quartz-scheduler-exporter-port"><code>quartz.scheduler.exporter.port</code></h3>
<p>들을 수 있는 포트</p>
<h3 id="quartz-scheduler-exporter-bindname"><code>quartz.scheduler.exporter.bindName</code></h3>
<p>재조정 인프라에 바인딩 할 때 사용하는 이름.</p>
<h3 id="quartz-scheduler-exporter-channeltype"><code>quartz.scheduler.exporter.channelType</code></h3>
<p><code>tcp</code> 또는 <code>http</code>. TCP가 빠릅니다.</p>
<h3 id="quartz-scheduler-exporter-channelname"><code>quartz.scheduler.exporter.channelName</code></h3>
<p>재조정 인프라에 바인딩 할 때 사용되는 채널 이름.</p>
<h3 id="quartz-scheduler-exporter-typefilterlevel"><code>quartz.scheduler.exporter.typeFilterLevel</code></h3>
<p>.NET Framework는 탈중앙화 수준을 재개합니다:</p>
<ul>
<li>낮은: 기본적인 재조정 기능과 관련한 유형.</li>
<li>전체 : 모든 유형의 재조합 지원, 모든 상황에서.</li>
</ul>
<h3 id="quartz-scheduler-exporter-rejectremoterequests"><code>quartz.scheduler.exporter.rejectRemoteRequests</code></h3>
<p><code>true</code>은 다른 컴퓨터에서 요청을 거부하며 로컬 컴퓨터에서 통화를 재시작 할 수 있습니다.</p>
<h2 id="ramjobstore">RAMJobStore</h2>
<p>저장 작업, 트리거 및 메모리의 캘린더. 빠르고 경량,하지만 모든 스케줄 데이터는 프로세스가 종료 될 때 손실됩니다.</p>
<p><code>quartz.jobStore.type</code>로 선택:</p>
<pre data-lang="text"><code>quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</code></pre>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>필수 여부</th>
<th>타입</th>
<th>기본 값</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.jobStore.misfireThreshold</td>
<td>아무 것도</td>
<td>int</td>
<td>60000</td>
</tr>
<tr>
<td>quartz.jobStore.maxConsecutiveFireFailures</td>
<td>아무 것도</td>
<td>int</td>
<td>5</td>
</tr>
</tbody></table>
<h3 id="quartz-jobstore-misfirethreshold"><code>quartz.jobStore.misfireThreshold</code></h3>
<p>트리거는 불이 되기 전에 다음 해적 시간을 통과 할 수 있습니다. 기본 60000 (60 초).</p>
<p>RAMJobStore는 <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures">quartz.jobStore.maxConsecutiveFireFailures</a>을 너무 읽습니다. 메모리에서 트리거의 달력 또는 당신의 자신의 트리거 유형이 던지면 실행가 실패합니다.</p>
<h2 id="jobstoretx-ado-net">JobStoreTX (ADO.NET)</h2>
<p><code>AdoJobStore</code> 저장소 작업, 트리거 및 관계 데이터베이스의 캘린더. 그것은 두 가지 구현; 당신이 필요로하는 거래 행동에 의해 선택.</p>
<p><code>JobStoreTX</code>는 <code>Commit()</code> (또는 <code>Rollback()</code>)를 호출하여 모든 작업에 추가합니다. 트랜잭션 인식 프레임워크와 통합하지 않는 한 사용. <code>quartz.jobStore.type</code>로 선택하십시오.</p>
<pre data-lang="text"><code>quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX, Quartz</code></pre>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>필수 여부</th>
<th>타입</th>
<th>기본 값</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.jobStore.commandTimeout</td>
<td>아무 것도</td>
<td>long</td>
<td>0 (제공자의 기본)</td>
</tr>
<tr>
<td>quartz.jobStore.dbRetryInterval</td>
<td>아무 것도</td>
<td>long</td>
<td>15000 (15 초)</td>
</tr>
<tr>
<td>quartz.jobStore.driverDelegateType</td>
<td>예</td>
<td>string</td>
<td>null</td>
</tr>
<tr>
<td>quartz.jobStore.dataSource</td>
<td>예</td>
<td>string</td>
<td>null</td>
</tr>
<tr>
<td>quartz.jobStore.tablePrefix</td>
<td>아무 것도</td>
<td>string</td>
<td>"QRTZ_"</td>
</tr>
<tr>
<td>quartz.jobStore.useProperties</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.misfireThreshold</td>
<td>아무 것도</td>
<td>int</td>
<td>60000</td>
</tr>
<tr>
<td>quartz.jobStore.clustered</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.clusterCheckinInterval</td>
<td>아무 것도</td>
<td>long</td>
<td>7500 (7.5 초)</td>
</tr>
<tr>
<td>quartz.jobStore.clusterCheckinMisfireThreshold</td>
<td>아무 것도</td>
<td>long</td>
<td>7500 (7.5 초)</td>
</tr>
<tr>
<td>quartz.jobStore.maxMisfiresToHandleAtATime</td>
<td>아무 것도</td>
<td>int</td>
<td>20</td>
</tr>
<tr>
<td>quartz.jobStore.maxConsecutiveFireFailures</td>
<td>아무 것도</td>
<td>int</td>
<td>5</td>
</tr>
<tr>
<td>quartz.jobStore.selectWithLockSQL</td>
<td>아무 것도</td>
<td>string</td>
<td>"선택 * {0}LOCKS WHERE SCHED_NAME = {1} 및 LOCK_NAME = ? 업데이트"</td>
</tr>
<tr>
<td>quartz.jobStore.txIsolationLevelSerializable</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.acceptEnlistedTransactions</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.acquireTriggersWithinLock</td>
<td>아무 것도</td>
<td>boolean</td>
<td>false (또는 true - 아래 doc 참조)</td>
</tr>
<tr>
<td>quartz.jobStore.lockHandler.type</td>
<td>아무 것도</td>
<td>string</td>
<td>null</td>
</tr>
<tr>
<td>quartz.jobStore.driverDelegateInitString</td>
<td>아무 것도</td>
<td>string</td>
<td>null</td>
</tr>
</tbody></table>
<h3 id="quartz-jobstore-commandtimeout"><code>quartz.jobStore.commandTimeout</code></h3>
<p>3.22.0 이후. 작업 저장 문은 ADO.NET 공급자가 취소하기 전에 실행될 수 있습니다. 0, 기본값은 공급자의 새로운 명령을 기본으로 유지한다.</p>
<p>모든 문에 적용된 작업 저장소 문제, 같은 자물쇠 핸들러의 행 잠금을 포함. 즉, 대부분의 경우: 노드가 <code>QRTZ_LOCKS</code>에 대기하고 있는 경우, 행을 해제하지 않고 중지하지 않고, 문이 올 때까지 아무것도 일정할 수 없습니다.</p>
<p><code>System.Data.Common.DbCommand.CommandTimeout</code>는 전체 초를 계산하므로 값은 2 초로 돌립니다. 아래 라운드는 0으로 하위 두 번째 값을 켭니다. 모든 공급자는 "wait forever"로 읽습니다.</p>
<p>Gone이 추가된 경우를 설명하는 연결에 의해 Lock Held는 서버 측 설정에 추가되었습니다. <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">↗ Gone이 연결에 의해 잠금을 해제합니다</a></p>
<h3 id="quartz-jobstore-dbretryinterval"><code>quartz.jobStore.dbRetryInterval</code></h3>
<p>Milliseconds 스케줄러는 작업 저장소 내의 연결성을 잃은 후의 retries 사이의 대기 (예를 들어 데이터베이스에). RAMJobStore에 대해 의미하지 않습니다.</p>
<p>3.22.0 이후, 클러스터 체크 인 루프는 실패한 체크 인 후에이 값에 의해 다시 돌아 갔다. 그 동료가 그것을 줄 창을 사용했습니다 (<code>clusterCheckinInterval</code> + <code>clusterCheckinMisfireThreshold</code>). 그 창에서 그것은 곧 retries, 이 값은 단지 그 retries 사이에 기다리는 캡.</p>
<p>3.22.0 이전에, 1은 체크 인이 전체 <code>dbRetryInterval</code>을 휩쓸었다. 기본적으로 다음 행이 마지막 후 22.5 초, 동료가 노드를 신뢰하지 못한 후 7.5 초, 체크 인 동안 하나의 데이터베이스 blip을 가지고 피어에 의해 복구 된 라이브 노드를 얻었다.</p>
<h3 id="quartz-jobstore-driverdelegatetype"><code>quartz.jobStore.driverDelegateType</code></h3>
<p>데이터베이스의 방언을 이해하는 데일게이트. 내장된 선택:</p>
<ul>
<li>Quartz.Impl.<code>AdoJobStore</code>.<code>StdAdoDelegate</code>, Quartz - 특정 구현이 불가할 때 기본값</li>
<li>Quartz.Impl.<code>AdoJobStore</code>.<code>SqlServerDelegate</code>, Quartz - Microsoft SQL Server에 대한</li>
<li>Quartz.Impl.AdoJobStore.PostgreSQLDelegate, Quartz</li>
<li>Quartz.Impl.AdoJobStore.OracleDelegate, Quartz</li>
<li>Quartz.Impl.AdoJobStore.SQLiteDelegate, Quartz</li>
<li>Quartz.Impl.AdoJobStore.MySQLDelegate, Quartz</li>
</ul>
<h3 id="quartz-jobstore-datasource"><code>quartz.jobStore.dataSource</code></h3>
<p><code>DataSources</code>의 이름은 구성에 정의되어 있습니다.</p>
<h3 id="quartz-jobstore-tableprefix"><code>quartz.jobStore.tablePrefix</code></h3>
<p>데이터베이스의 Quartz 테이블의 접두사. 다른 접두사는 Quartz 테이블의 여러 세트를 하나의 데이터베이스 공유 할 수 있습니다.</p>
<p><strong>tablePrefix에 schema 이름을 포함 하 여 설명 합니다.</strong></p>
<p>schemas (Microsoft SQL Server와 같은) 데이터베이스에 접두사는 schema를 포함 할 수 있습니다. <code>foo</code>라는 스키마를 위해 :</p>
<pre data-lang="sql"><code>[foo].QRTZ_</code></pre>
<p>참고: 테이블은 명시된 스키마 (<code>dbo</code>)와 같은 스크립트를 만들 수 있습니다.</p>
<h3 id="quartz-jobstore-useproperties"><code>quartz.jobStore.useProperties</code></h3>
<p><code>AdoJobStore</code>을 <code>JobDataMap</code> 값이 문자열이므로 BLOB 칼럼에 직렬화 된 객체 대신 name-value 쌍으로 저장됩니다. 이것은 BLOB에 serializing 비 끈 유형의 유형 묶는 문제점을 피합니다.</p>
<h3 id="quartz-jobstore-clustered"><code>quartz.jobStore.clustered</code></h3>
<p><a href="#/quartz-3.x/configuration/reference#clustering">클러스터링</a>을 활성화하려면 <code>true</code>로 설정하십시오. 여러 Quartz 인스턴스가 테이블의 동일한 세트를 사용할 때 필요합니다. 그렇지 않으면 havoc을 경험할 것입니다. 클러스터링을 참조하십시오.</p>
<h3 id="quartz-jobstore-clustercheckininterval"><code>quartz.jobStore.clusterCheckinInterval</code></h3>
<p>종종 밀리 초에서이 인스턴스는 클러스터의 다른 인스턴스와 함께 체크합니다. 그것은 신속하게 인스턴스를 감지하는 방법을 설정합니다.</p>
<h3 id="quartz-jobstore-clustercheckinmisfirethreshold"><code>quartz.jobStore.clusterCheckinMisfireThreshold</code></h3>
<p>3.1 이후 Milliseconds 체크 인은 다른 인스턴스가 실패하고 작업을 복구하기 전에 늦을 수 있습니다. 동료는 마지막 체크 인이 체크 인 간격보다 더 오래 된 한 번에 인스턴스를 작성합니다. 이 임계 값 : 15 초 기본값.</p>
<p>환경의 최악의 일시 (긴 쓰레기 수집, 일시적 가상 기계, 데이터베이스 실패) 위에 올려. 비용: 실패한 인스턴스의 작업은 더 이상 가지고 갈 것을 기다립니다.</p>
<p>3.22.0 이후 이 인스턴스가 실패한 체크 인을 retries하는 창이이므로 임계값보다 데이터베이스 blip 단축이 제거되지 않습니다.</p>
<h3 id="quartz-jobstore-maxmisfirestohandleatatime"><code>quartz.jobStore.maxMisfiresToHandleAtATime</code></h3>
<p>최대의 불이행은 작업 저장소를 한 패스로 취급합니다. 한 번에 수십 개 이상의 취급은 테이블을 잠금 할 수 있지만 불쾌하지 않고 다른의 실행를 느리게하는 것이 충분히 긴.</p>
<h3 id="quartz-jobstore-maxconsecutivefirefailures"><code>quartz.jobStore.maxConsecutiveFireFailures</code></h3>
<p>3.22.4 이후. 행에 한 트리거의 많은 불이 트리거가 <code>ERROR</code> 저장되기 전에 실패 할 수 있습니다; 기본값은 5.입니다. <code>0</code>는이 <code>ERROR</code>을 저장하지 않습니다. 즉, 3.22.3과 이전 행동하는 방법 : 트리거가 출시되고 모든 라운드에서 다시 획득 한, 그래서 <code>[DisallowConcurrentExecution]</code> 작업의 다른 트리거는 결코 실행을 수 없습니다. <code>JobStoreTX</code>, <code>JobStoreCMT</code> 및 RAMJobStore는 모두 읽었습니다.</p>
<table>
<thead>
<tr>
<th>실패한 불로 계산</th>
<th>계산하지 않습니다</th>
</tr>
</thead>
<tbody><tr>
<td>재류가 치료되지 않을 이유에 실패하는 실행는 제약 위반과 같은</td>
<td>일시적인 실패, 이는 retried</td>
</tr>
<tr>
<td>그 캘린더 또는 트리거 유형의 당신의 자신의, 불로 던져</td>
<td>전체 배치의 실패</td>
</tr>
<tr>
<td>달력이 던져진 불이, <code>misfireThreshold</code> 당 한 번에</td>
<td>실패한 취득, 그래서 데이터베이스 아웃리지 공원 아무것도</td>
</tr>
</tbody></table>
<ul>
<li>앱 자체가 계산되지 않은 트랜잭션 내부의 misfire 실패.</li>
<li>어떤 노드에서, 어떤 노드에서, 다시 카운트를 시작합니다. 그래서 misfire 핸들.</li>
<li>각 노드는 혼자서, 클러스터가 각 노드에서 이 많은 시간을 트리거 할 수 있습니다.</li>
<li>한계에 도달하는 실패는 오류로 기록되고 트리거는 <code>TriggerState.Error</code>을 읽습니다. 원인을 수정하고 <code>IScheduler.ResetTriggerFromErrorState</code>를 호출합니다.</li>
</ul>
<h3 id="quartz-jobstore-selectwithlocksql"><code>quartz.jobStore.selectWithLockSQL</code></h3>
<p>LOCKS 테이블에서 행을 선택하고 잠금을 선택합니다. 기본값은 <code>SELECT * FROM {0}LOCKS WHERE SCHED_NAME = {1} AND LOCK_NAME = ? FOR UPDATE</code>, 대부분의 데이터베이스에 대한 작업입니다. 런타임 <code>{0}</code>는 테이블 접두사와 <code>{1}</code>로 대체되어 스케줄러의 이름을 갖습니다.</p>
<h3 id="quartz-jobstore-txisolationlevelserializable"><code>quartz.jobStore.txIsolationLevelSerializable</code></h3>
<p><code>true</code>은 ADO.NET 연결 (<code>JobStoreTX</code> 또는 CMT)에 serializable에 트랜잭션 고립 수준을 설정합니다. 이 높은 부하 및 긴 거래와 함께 일부 데이터베이스에 잠금 타임 아웃을 방지 할 수 있습니다.</p>
<h3 id="quartz-jobstore-acceptenlistedtransactions"><code>quartz.jobStore.acceptEnlistedTransactions</code></h3>
<p><code>true</code>은 이미 ADO.NET 트랜잭션을 관리하는 대신 ADO.NET 거래의 애플리케이션을 소유하는 거래에 참여합니다. 그것은 당신이 그 비동기 교류에 가동을 위해 <code>IScheduler.EnlistTransaction</code> 또는 <code>IScheduler.EnlistConnection</code>로 enlisted 연결을 사용합니다. 귀하의 애플리케이션은 커밋을 소유, 그래서 스케줄링 커밋 또는 롤은 작업의 나머지와 함께.</p>
<ul>
<li>연결에 손을 잡고 부분이 걸릴 수있는 유일한 방법입니다. 작업의 자체에 대해 아무것도 목록으로 만들어진 작업과 작업의 연결을 사용, 그리고이 설정은 켜져, 그 연결은 어떤 주위 <code>System.Transactions.TransactionScope</code>을 유지.</li>
<li>잠금은 트랜잭션이 완료 될 때까지 개최됩니다, 그래서이 설정은 <code>quartz.jobStore.lockHandler.type</code>이 명시적으로 설정되지 않는 데이터베이스 잠금을 전환.</li>
</ul>
<p>이 작업을 수행하는 방법을 위한 기존 거래에 가입하고, 무엇을 볼 수 있습니다. <a href="#/quartz-3.x/tutorial/job-stores#joining-an-existing-transaction">↗ 기존 거래에 참여하는 설명입니다</a></p>
<h3 id="quartz-jobstore-acquiretriggerswithinlock"><code>quartz.jobStore.acquireTriggersWithinLock</code></h3>
<p>다음 트리거를 사용하여 실행을 실행을 갖는 것은 명시된 데이터베이스 자물쇠 안쪽에 일어나지 않습니다. 이전 Quartz 버전은 일부 데이터베이스에서 deadlocks를 방지하기 위해 필요합니다. 더 이상 필요하지 않습니다. 그래서 기본은 <code>false</code>입니다.</p>
<p><code>AdoJobStore</code> 및 <code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code> &gt; 1을 사용하면 데이터 손상을 피하기 위해 <code>true</code>가되어야합니다. Quartz 2 이후 <code>true</code>는 <code>batchTriggerAcquisitionMaxCount</code> &gt; 1이 기본으로 표시됩니다.</p>
<h3 id="quartz-jobstore-lockhandler-type"><code>quartz.jobStore.lockHandler.type</code></h3>
<p><code>Quartz.Impl.AdoJobStore.ISemaphore</code>의 유형 이름은 작업 저장 데이터를 잠그기 위해 사용되었습니다. 대부분의 사용자가 사용되지 않는 고급 설정. 기본 Quartz은 가장 적합한 번들 된 semaphore를 선택합니다.</p>
<h3 id="customizing-stdrowlocksemaphore"><code>StdRowLockSemaphore</code>을 사용자 정의하는 것</h3>
<p>이 데이터베이스 semaphore를 명시적으로 선택하면 데이터베이스 잠금에 대한 설문 조사를 설정할 수 있습니다.</p>
<pre data-lang="text"><code>quartz.jobStore.lockHandler.type = Quartz.Impl.AdoJobStore.StdRowLockSemaphore
quartz.jobStore.lockHandler.maxRetry = 7     # Default is 3
quartz.jobStore.lockHandler.retryPeriod = 3000  # Default is 1000 millis</code></pre>
<h3 id="quartz-jobstore-driverdelegateinitstring"><code>quartz.jobStore.driverDelegateInitString</code></h3>
<p>초기화에서 <code>DriverDelegate</code>에 전달된 설정의 파이프 고정 목록:</p>
<p><code>settingName=settingValue|otherSettingName=otherSettingValue|...</code></p>
<p><code>StdAdoDelegate</code> 및 Quartz 지원 <code>triggerPersistenceDelegateTypes</code>로 배송되는 모든 위임장 : <code>ITriggerPersistenceDelegate</code>를 구현하는 유형의 통일 목록, 사용자 정의 트리거 유형을 저장합니다. <code>SimplePropertiesTriggerPersistenceDelegateSupport</code>는 이러한 지속적 delegate의 예입니다.</p>
<h2 id="datasources-ado-net-jobstores">DataSources (ADO.NET JobStores)</h2>
<p><code>AdoJobStore</code>은 <code>DataSource</code> (<code>JobStoreCMT</code>는 두 가지가 필요합니다)를 필요로합니다. 각 <code>DataSource</code> 이름을 부여하고 그 속성 키에 이름을 넣어. 이름은 <code>AdoJobStore</code>에 할당 된 <code>DataSource</code> 만 식별합니다.</p>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>필수 여부</th>
<th>타입</th>
<th>기본 값</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.dataSource.NAME.provider</td>
<td>예</td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.dataSource.NAME.connectionString</td>
<td></td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.dataSource.NAME.connectionStringName</td>
<td></td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.dataSource.NAME.connectionProvider.type</td>
<td></td>
<td>string</td>
<td></td>
</tr>
</tbody></table>
<h3 id="quartz-datasource-name-provider"><code>quartz.dataSource.NAME.provider</code></h3>
<p>지원된 데이터베이스 공급자:</p>
<ul>
<li><code>SqlServer</code> - Microsoft SQL Server</li>
<li><code>OracleODP</code> - Oracle의 Oracle 드라이버</li>
<li><code>OracleODPManaged</code> - Oracle 11 용 Oracle의 관리 드라이버</li>
<li><code>MySql</code> - <code>MySQL</code> 연결관/.NET</li>
<li><code>SQLite</code> - <code>SQLite</code> ADO.NET 공급자</li>
<li><code>SQLite-Microsoft</code> - Microsoft SQLite ADO.NET 공급자</li>
<li><code>Firebird</code> - <code>Firebird</code> ADO.NET 공급자</li>
<li><code>Npgsql</code> - PostgreSQL Npgsql</li>
</ul>
<h3 id="quartz-datasource-name-connectionstring"><code>quartz.dataSource.NAME.connectionString</code></h3>
<p>ADO.NET 연결 문자열. <code>connectionStringName</code>을 설정하면 필요하지 않습니다.</p>
<h3 id="quartz-datasource-name-connectionstringname"><code>quartz.dataSource.NAME.connectionStringName</code></h3>
<p>app.config 또는 appsettings.json 에 정의된 연결 문자열의 이름.</p>
<h3 id="quartz-datasource-name-connectionprovider-type"><code>quartz.dataSource.NAME.connectionProvider.type</code></h3>
<p><code>IDbProvider</code>을 구현하는 사용자 정의 연결 제공 업체.</p>
<pre data-lang="text"><code>quartz.dataSource.myDS.provider = SqlServer
quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartznet;User Id=quartznet;Password=quartznet;</code></pre>
<h2 id="clustering">클러스터링</h2>
<p>클러스터링은 고장 오버 및 로드 밸런싱을 통해 높은 가용성과 확장성을 제공합니다. <code>AdoJobStore</code> (<code>JobStoreTX</code> 또는 <code>JobStoreCMT</code>)에서만 작동합니다. 모든 노드는 동일한 데이터베이스를 공유합니다.</p>
<ul>
<li>짐 밸런싱은 자동 입니다. 트리거의 불 시간이 올 때, 첫 번째 노드는 그것을 실행을 잠그게합니다. 각 실행는 정확히 하나의 노드에서 실행됩니다: 10 초마다 트리거가 실행됩니다. 1 노드에서 12:00:00, 1 노드에서 12:00:10, 그래서. 노드가 변화합니다. Busy Schedulers (many 트리거)는 거의 randomly를 선택; 비 버스 한 사람은 동일한 노드를 선호합니다.</li>
<li>실패 오버는 노드가 작업을 실행하면서 실패합니다. 다른 노드는 데이터베이스에서 in-progress 작업을 감지하고 찾을 수 있습니다. <code>JobDetail</code>)의 복구(requests recovery)에 표시된 작업은 나머지 노드에 의해 재 컴파일됩니다. 다른 작업은 관련 트리거 다음 실행가 실행 될 수 있습니다.</li>
</ul>
<p>클러스터링 소송의 긴 실행 또는 CPU 집중 작업. 수천 개의 짧은 실행 (예를 들어 1 초) 작업, 여러 가지 다른 스케줄러를 통해 파티션, HA에 클러스터링. Scheduler는 클러스터 전체 잠금을 사용하여 데이터베이스에 따라 3개의 노드를 넘어 성능이 향상됩니다.</p>
<p>클러스터링을 활성화하려면:</p>
<ol>
<li><code>quartz.jobStore.clustered</code>을 <code>true</code>로 설정하십시오.</li>
<li>각 노드에 동일한 속성을 사용합니다. 허용된 차이는 스레드 풀 크기와 <code>quartz.scheduler.instanceId</code>입니다.</li>
<li>각 노드를 고유 <code>instanceId</code>로 가져가세요. <code>AUTO</code>는 별도의 파일 없이 이것을 합니다.</li>
</ol>
<blockquote class="danger">
<p><strong>DANGER</strong> 절대 클러스터는 다른 두 번째로도 매우 정기적으로 실행되는 시간 동기화 서비스로 동기화되지 않는 한 별도의 기계를 클러스터를 분리합니다. <a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its">https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its</a>를 참조하면 이 작업을 수행하는 방법에 대한 무죄가 있습니다.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 결코 시작 (<code>scheduler.Start()</code>) 다른 시작 인스턴스 사용 테이블의 동일한 세트에 대해 비 클러스터된 인스턴스. 당신은 심각한 데이터 손상을 얻을 수 있으며, erratic 행동을 볼 수 있습니다.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong>는 노드가 충분한 CPU를 완료해야 합니다. 100% CPU의 노드는 작업 저장소를 업데이트할 수 없으며 다른 노드는 작업을 잃어버린 것으로 간주하고 재 실행에 의해 복구 할 수 있습니다.</p>
</blockquote>
<p>클러스터된 스케줄러의 예 속성:</p>
<pre data-lang="text"><code>#============================================================================
# Configure Main Scheduler Properties
#============================================================================

quartz.scheduler.instanceName = MyClusteredScheduler
quartz.scheduler.instanceId = AUTO

#============================================================================
# Configure ThreadPool
#============================================================================

quartz.threadPool.type = Quartz.Simpl.DefaultThreadPool, Quartz
quartz.threadPool.threadCount = 25
quartz.threadPool.threadPriority = 5

#============================================================================
# Configure JobStore
#============================================================================

quartz.jobStore.misfireThreshold = 60000

quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX
quartz.jobStore.driverDelegateType = Quartz.Impl.AdoJobStore.SqlServerDelegate
quartz.jobStore.useProperties = true
quartz.jobStore.dataSource = myDS
quartz.jobStore.tablePrefix = QRTZ_

quartz.jobStore.clustered = true
quartz.jobStore.clusterCheckinInterval = 20000

#============================================================================
# Configure Datasources
#============================================================================

quartz.dataSource.myDS.provider = SqlServer
quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartznet;User Id=quartznet;Password=quartznet;</code></pre>
<h2 id="execution-limits">실행 제한</h2>
<p>실행 제한은 각 실행 그룹이 한 스케줄러 노드에 동시 사용할 수 있는지 얼마나 많은 스레드를 제한합니다. 자세한 내용은 Execution Groups 튜토리얼을 참조하고, 트리거를 특정 클러스터 노드로 핑하기위한 Node Affinity 튜토리얼을 참조하십시오. <a href="#/quartz-3.x/tutorial/execution-groups">↗ 실행 그룹</a> <a href="#/quartz-3.x/tutorial/node-affinity">↗ 노드 선호도</a></p>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>필수 여부</th>
<th>타입</th>
<th>기본 값</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.executionLimit.{groupName}</td>
<td>아무 것도</td>
<td>int 또는 string</td>
<td></td>
</tr>
</tbody></table>
<p><strong>Values:</strong></p>
<ul>
<li>비 부정 정수: 그룹 최대 동시 스레드 (0 = 이 노드에 금지)</li>
<li><code>unlimited</code>, <code>none</code>, <code>null</code>: 제한 없음 (그룹을 나열하지 않음)</li>
</ul>
<p><strong>특별한 그룹 열쇠:</strong></p>
<ul>
<li><code>_</code> (underscore) 또는 <code>null</code> : 실행 그룹이없는 트리거의 한계. 키 <code>null</code>는 <code>_</code>의 경우 민감성 별입니다; 값 <code>null</code>은 무제한을 의미합니다.</li>
<li><code>*</code> (asterisk) : 목록이 아닌 그룹에 대한 기본 제한. 그것은 ungrouped 트리거에 적용되지 않습니다.</li>
</ul>
<pre data-lang="text"><code>quartz.executionLimit.batch-jobs = 2
quartz.executionLimit.high-cpu = 3
quartz.executionLimit._ = 10
quartz.executionLimit.* = 5</code></pre>
`,
  en: `<h2 id="quartz-net-configuration-reference">Quartz.NET Configuration Reference</h2>

<p><code>StdSchedulerFactory</code> loads <code>quartz.config</code> from the current working directory. If that fails, it loads the <code>quartz.config</code> embedded in the Quartz dll. To use another file, set the system property <code>quartz.properties</code> to its path, or call one of the <code>Initialize(xx)</code> methods before <code>GetScheduler()</code>.</p>
<p>The factory creates <code>IJobStore</code>, <code>IThreadPool</code> and the other SPI types by type name, then sets any further properties through the matching property setter. For example, <code>quartz.jobStore.myProp = 10</code> calls the setter of <code>MyProp</code> on the job store. Values are converted to primitive types (int, long, float, double, boolean and string) first.</p>
<p>A value can reference another property with <code>$@other.property.name</code>, for example <code>$@quartz.scheduler.instanceName</code>.</p>
<blockquote>
<p><strong>TIP</strong> 
Code-based configuration builds these same keys.</p>
</blockquote>
<h2 id="main-configuration">Main Configuration</h2>
<p>Scheduler identity and other top-level settings.</p>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Required</th>
<th>Type</th>
<th>Default Value</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.scheduler.instanceName</td>
<td>no</td>
<td>string</td>
<td>'QuartzScheduler'</td>
</tr>
<tr>
<td>quartz.scheduler.instanceId</td>
<td>no</td>
<td>string</td>
<td>'NON_CLUSTERED'</td>
</tr>
<tr>
<td>quartz.scheduler.instanceIdGenerator.type</td>
<td>no</td>
<td>string</td>
<td>Quartz.Simpl.SimpleInstanceIdGenerator, Quartz</td>
</tr>
<tr>
<td>quartz.scheduler.threadName</td>
<td>no</td>
<td>string</td>
<td>instanceName + '_QuartzSchedulerThread'</td>
</tr>
<tr>
<td>quartz.scheduler.makeSchedulerThreadDaemon</td>
<td>no</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.scheduler.idleWaitTime</td>
<td>no</td>
<td>long</td>
<td>30000</td>
</tr>
<tr>
<td>quartz.scheduler.typeLoadHelper.type</td>
<td>no</td>
<td>string</td>
<td>Quartz.Simpl.SimpleTypeLoadHelper</td>
</tr>
<tr>
<td>quartz.scheduler.jobFactory.type</td>
<td>no</td>
<td>string</td>
<td>Quartz.Simpl.PropertySettingJobFactory</td>
</tr>
<tr>
<td>quartz.context.key.SOME_KEY</td>
<td>no</td>
<td>string</td>
<td>none</td>
</tr>
<tr>
<td>quartz.scheduler.wrapJobExecutionInUserTransaction</td>
<td>no</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.scheduler.batchTriggerAcquisitionMaxCount</td>
<td>no</td>
<td>int</td>
<td>1</td>
</tr>
<tr>
<td>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</td>
<td>no</td>
<td>long</td>
<td>0</td>
</tr>
</tbody></table>
<h3 id="quartz-scheduler-instancename"><code>quartz.scheduler.instanceName</code></h3>
<p>Any string. The scheduler gives it no meaning; client code uses it to tell schedulers apart in one program. In a cluster, every instance of the same logical scheduler must use the same name.</p>
<h3 id="quartz-scheduler-instanceid"><code>quartz.scheduler.instanceId</code></h3>
<p>Any string, unique among the instances of one logical scheduler in a cluster. <code>AUTO</code> generates the id. <code>SYS_PROP</code> reads it from the system property <code>quartz.scheduler.instanceId</code>.</p>
<h3 id="quartz-scheduler-instanceidgenerator-type"><code>quartz.scheduler.instanceIdGenerator.type</code></h3>
<p>Used only when <code>quartz.scheduler.instanceId</code> is <code>AUTO</code>. The default, <code>Quartz.Simpl.SimpleInstanceIdGenerator</code>, builds an id from the host name and a time stamp. Other implementations:</p>
<ul>
<li><code>SystemPropertyInstanceIdGenerator</code>: reads the system property <code>quartz.scheduler.instanceId</code>.</li>
<li><code>HostnameInstanceIdGenerator</code>: uses the local host name (<code>Dns.GetHostEntry(Dns.GetHostName())</code>).</li>
</ul>
<p>You can also implement the InstanceIdGenerator interface yourself.</p>
<h3 id="quartz-scheduler-threadname"><code>quartz.scheduler.threadName</code></h3>
<p>Name of the main scheduler thread. Defaults to <code>quartz.scheduler.instanceName</code> plus <code>_QuartzSchedulerThread</code>.</p>
<h3 id="quartz-scheduler-makeschedulerthreaddaemon"><code>quartz.scheduler.makeSchedulerThreadDaemon</code></h3>
<p><code>true</code> or <code>false</code>: whether the main scheduler thread is a daemon thread.</p>
<h3 id="quartz-scheduler-idlewaittime"><code>quartz.scheduler.idleWaitTime</code></h3>
<p>Milliseconds the scheduler waits before re-querying for available triggers when it is idle. You rarely need to tune it, unless you use XA transactions and see delayed firings of triggers that should fire immediately. Values under 5000 ms cause excessive database querying and are not recommended. Values under 1000 are not legal.</p>
<h3 id="quartz-scheduler-typeloadhelper-type"><code>quartz.scheduler.typeLoadHelper.type</code></h3>
<p>Defaults to <code>Quartz.Simpl.SimpleTypeLoadHelper</code>, the most robust choice, which loads types with <code>Type.GetType()</code>.</p>
<h3 id="quartz-scheduler-jobfactory-type"><code>quartz.scheduler.jobFactory.type</code></h3>
<p>The <code>IJobFactory</code> that creates <code>IJob</code> instances. The default, <code>Quartz.Simpl.PropertySettingJobFactory</code>, calls <code>Activator.CreateInstance</code> for a new instance before every execution. It also sets the job's properties by reflection from the scheduler context and the job and trigger JobDataMaps.</p>
<h3 id="quartz-context-key-some-key"><code>quartz.context.key.SOME_KEY</code></h3>
<p>A name-value pair placed into the scheduler context as strings (see <code>IScheduler.Context</code>). <code>quartz.context.key.MyKey = MyValue</code> is the same as <code>scheduler.Context.Put("MyKey", "MyValue")</code>.</p>
<h3 id="quartz-scheduler-batchtriggeracquisitionmaxcount"><code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code></h3>
<p>Maximum number of triggers a node may acquire for firing at once. Default 1. A larger value fires more efficiently when very many triggers fire at once, at the cost of possibly unbalanced load between cluster nodes.</p>
<p>With AdoJobStore and a value &gt; 1, set <code>quartz.jobStore.acquireTriggersWithinLock</code> to <code>true</code> to avoid data corruption.</p>
<h3 id="quartz-scheduler-batchtriggeracquisitionfireaheadtimewindow"><code>quartz.scheduler.batchTriggerAcquisitionFireAheadTimeWindow</code></h3>
<p>Milliseconds a trigger may be acquired and fired ahead of its scheduled fire time. Default 0. A larger value lets batch acquisition select more than 1 trigger at a time, at the cost of precision: triggers may fire this much early. Use it for performance when very many triggers fire at or near the same time.</p>
<h2 id="threadpool">ThreadPool</h2>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Required</th>
<th>Type</th>
<th>Default Value</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.threadPool.type</td>
<td>no</td>
<td>string</td>
<td>Quartz.Simpl.DefaultThreadPool</td>
</tr>
<tr>
<td>quartz.threadPool.maxConcurrency</td>
<td>no</td>
<td>int</td>
<td>10</td>
</tr>
</tbody></table>
<h3 id="quartz-threadpool-type"><code>quartz.threadPool.type</code></h3>
<p>The thread pool implementation. <code>Quartz.Simpl.DefaultThreadPool</code> ships with Quartz and suits nearly every user. It dispatches tasks to the .NET task queue and enforces the configured maximum of concurrent tasks. To tune thread pools at CLR level, see <a href="https://docs.microsoft.com/en-us/dotnet/standard/threading/the-managed-thread-pool">CLR's managed thread pool</a>.</p>
<h3 id="quartz-threadpool-maxconcurrency"><code>quartz.threadPool.maxConcurrency</code></h3>
<p>Number of concurrent tasks that can be dispatched to the CLR thread pool. A few jobs firing a few times a day need only 1. Tens of thousands of jobs, many firing every minute, may need 50 or 100, depending on the work your jobs do and your system's resources. The CLR thread pool is configured separately from Quartz.</p>
<h3 id="custom-threadpools">Custom ThreadPools</h3>
<p>Properties of a custom thread pool are set by reflection when named like this:</p>
<pre data-lang="text"><code>quartz.threadPool.type = MyLibrary.FooThreadPool, MyLibrary
quartz.threadPool.somePropOfFooThreadPool = someValue</code></pre>
<h2 id="listeners">Listeners</h2>
<p><code>StdSchedulerFactory</code> can create and configure global listeners, or your application can register them at runtime. A global listener receives the events of every job or trigger, not only of those that reference it.</p>
<p>In the configuration file, give each listener a name, its type and any properties to set. The type needs a no-arg constructor. Properties are set by reflection, and only primitive values (including strings) are supported.</p>
<p>A global TriggerListener:</p>
<pre data-lang="text"><code>quartz.triggerListener.NAME.type = MyLibrary.MyListenerType, MyLibrary
quartz.triggerListener.NAME.propName = propValue
quartz.triggerListener.NAME.prop2Name = prop2Value</code></pre>
<p>A global JobListener:</p>
<pre data-lang="text"><code>quartz.jobListener.NAME.type = MyLibrary.MyListenerType, MyLibrary
quartz.jobListener.NAME.propName = propValue
quartz.jobListener.NAME.prop2Name = prop2Value</code></pre>
<h2 id="plug-ins">Plug-Ins</h2>
<p>Plug-ins are configured like listeners: a name, the type and any properties. The type needs a no-arg constructor. Properties are set by reflection, and only primitive values (including strings) are supported.</p>
<pre data-lang="text"><code>quartz.plugin.NAME.type = MyLibrary.MyPluginType, MyLibrary
quartz.plugin.NAME.propName = propValue
quartz.plugin.NAME.prop2Name = prop2Value</code></pre>
<p>The <a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a> package ships several plug-ins. Examples follow.</p>
<h3 id="sample-configuration-of-logging-trigger-history-plugin">Sample configuration of Logging Trigger History Plugin</h3>
<p>A trigger listener that logs trigger events through the logging infrastructure.</p>
<pre data-lang="text"><code>quartz.plugin.triggHistory.type = Quartz.Plugin.History.LoggingTriggerHistoryPlugin, Quartz.Plugins
quartz.plugin.triggHistory.triggerFiredMessage = Trigger {1}.{0} fired job {6}.{5} at: {4:HH:mm:ss MM/dd/yyyy}
quartz.plugin.triggHistory.triggerCompleteMessage = Trigger {1}.{0} completed firing job {6}.{5} at {4:HH:mm:ss MM/dd/yyyy} with resulting trigger instruction code: {9}</code></pre>
<h3 id="sample-configuration-of-structured-logging-plugins">Sample configuration of Structured Logging Plugins</h3>
<p>Alternatives to the logging trigger/job history plugins. They use named message template parameters (e.g. <code>{JobName}</code>) instead of index-based placeholders (<code>{0}</code>), for structured logging sinks such as Serilog and NLog. Message templates can be customized through properties, with the same named parameters.</p>
<p><strong>StructuredLoggingJobHistoryPlugin</strong></p>
<pre data-lang="text"><code>quartz.plugin.structuredJobLogging.type = Quartz.Plugin.History.StructuredLoggingJobHistoryPlugin, Quartz.Plugins
quartz.plugin.structuredJobLogging.jobToBeFiredMessage = Job {JobGroup}.{JobName} fired by trigger {TriggerGroup}.{TriggerName} at {FireTime} scheduled at {ScheduledFireTime} next fire at {NextFireTime} refire count {RefireCount}
quartz.plugin.structuredJobLogging.jobSuccessMessage = Job {JobGroup}.{JobName} execution complete at {FireTime} triggered by {TriggerGroup}.{TriggerName} with result {Result}</code></pre>
<p><strong>StructuredLoggingTriggerHistoryPlugin</strong></p>
<pre data-lang="text"><code>quartz.plugin.structuredTriggerLogging.type = Quartz.Plugin.History.StructuredLoggingTriggerHistoryPlugin, Quartz.Plugins
quartz.plugin.structuredTriggerLogging.triggerFiredMessage = Trigger {TriggerGroup}.{TriggerName} fired job {JobGroup}.{JobName} at {FireTime} scheduled at {ScheduledFireTime} next fire at {NextFireTime} refire count {RefireCount}
quartz.plugin.structuredTriggerLogging.triggerCompleteMessage = Trigger {TriggerGroup}.{TriggerName} completed firing job {JobGroup}.{JobName} at {CompletedTime} scheduled at {ScheduledFireTime} next fire at {NextFireTime} with instruction {TriggerInstructionCode}</code></pre>
<h3 id="sample-configuration-of-xml-scheduling-data-processor-plugin">Sample configuration of XML Scheduling Data Processor Plugin</h3>
<p>Reads jobs and triggers from an XML file and adds them to the scheduler during initialization. It can also delete existing data.</p>
<pre data-lang="text"><code>quartz.plugin.jobInitializer.type = Quartz.Plugin.Xml.XMLSchedulingDataProcessorPlugin, Quartz.Plugins
quartz.plugin.jobInitializer.fileNames = data/my_job_data.xml
quartz.plugin.jobInitializer.failOnFileNotFound = true</code></pre>
<p>The file's schema is <a href="https://github.com/quartznet/quartznet/blob/master/src/Quartz/Xml/job_scheduling_data_2_0.xsd">job_scheduling_data_2_0.xsd</a>.</p>
<h3 id="sample-configuration-of-shutdown-hook-plugin">Sample configuration of Shutdown Hook Plugin</h3>
<p>Calls shutdown on the scheduler when the CLR terminates.</p>
<pre data-lang="text"><code>quartz.plugin.shutdownhook.type = Quartz.Plugin.Management.ShutdownHookPlugin, Quartz.Plugins
quartz.plugin.shutdownhook.cleanShutdown = true</code></pre>
<h3 id="sample-configuration-of-job-interrupt-monitor-plugin">Sample configuration of Job Interrupt Monitor Plugin</h3>
<p>If enabled, asks the scheduler to try interrupting a job that runs longer than the configured maximum. The default maximum is 5 minutes; the configured value is in milliseconds.</p>
<pre data-lang="text"><code>quartz.plugin.jobAutoInterrupt.type = Quartz.Plugin.Interrupt.JobInterruptMonitorPlugin, Quartz.Plugins
quartz.plugin.jobAutoInterrupt.defaultMaxRunTime = 3000000</code></pre>
<h2 id="remoting-server-and-client">Remoting Server and Client</h2>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Remoting only works with .NET Full Framework. It is also considered unsafe.</p>
</blockquote>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Required</th>
<th>Type</th>
<th>Default Value</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.scheduler.exporter.type</td>
<td>yes</td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.scheduler.exporter.port</td>
<td>yes</td>
<td>int</td>
<td></td>
</tr>
<tr>
<td>quartz.scheduler.exporter.bindName</td>
<td>no</td>
<td>string</td>
<td>'QuartzScheduler'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.channelType</td>
<td>no</td>
<td>string</td>
<td>'tcp'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.channelName</td>
<td>no</td>
<td>string</td>
<td>'http'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.typeFilterLevel</td>
<td>no</td>
<td>string</td>
<td>'Full'</td>
</tr>
<tr>
<td>quartz.scheduler.exporter.rejectRemoteRequests</td>
<td>no</td>
<td>boolean</td>
<td>false</td>
</tr>
</tbody></table>
<p>To export the scheduler as a remoting server, set <code>quartz.scheduler.exporter.type</code> to <code>Quartz.Simpl.RemotingSchedulerExporter, Quartz</code>.</p>
<h3 id="quartz-scheduler-exporter-type"><code>quartz.scheduler.exporter.type</code></h3>
<p>The <code>ISchedulerExporter</code> type. Only <code>Quartz.Simpl.RemotingSchedulerExporter, Quartz</code> is supported.</p>
<h3 id="quartz-scheduler-exporter-port"><code>quartz.scheduler.exporter.port</code></h3>
<p>The port to listen on.</p>
<h3 id="quartz-scheduler-exporter-bindname"><code>quartz.scheduler.exporter.bindName</code></h3>
<p>Name used when binding to the remoting infrastructure.</p>
<h3 id="quartz-scheduler-exporter-channeltype"><code>quartz.scheduler.exporter.channelType</code></h3>
<p><code>tcp</code> or <code>http</code>. TCP is faster.</p>
<h3 id="quartz-scheduler-exporter-channelname"><code>quartz.scheduler.exporter.channelName</code></h3>
<p>Channel name used when binding to the remoting infrastructure.</p>
<h3 id="quartz-scheduler-exporter-typefilterlevel"><code>quartz.scheduler.exporter.typeFilterLevel</code></h3>
<p>The .NET Framework remoting deserialization level:</p>
<ul>
<li><strong>Low</strong>: types associated with basic remoting functionality.</li>
<li><strong>Full</strong>: all types remoting supports, in all situations.</li>
</ul>
<h3 id="quartz-scheduler-exporter-rejectremoterequests"><code>quartz.scheduler.exporter.rejectRemoteRequests</code></h3>
<p><code>true</code> refuses requests from other computers, allowing only remoting calls from the local computer.</p>
<h2 id="ramjobstore">RAMJobStore</h2>
<p>Stores jobs, triggers and calendars in memory. Fast and lightweight, but all scheduling data is lost when the process ends.</p>
<p>Select it with <code>quartz.jobStore.type</code>:</p>
<pre data-lang="text"><code>quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</code></pre>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Required</th>
<th>Type</th>
<th>Default Value</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.jobStore.misfireThreshold</td>
<td>no</td>
<td>int</td>
<td>60000</td>
</tr>
<tr>
<td>quartz.jobStore.maxConsecutiveFireFailures</td>
<td>no</td>
<td>int</td>
<td>5</td>
</tr>
</tbody></table>
<h3 id="quartz-jobstore-misfirethreshold"><code>quartz.jobStore.misfireThreshold</code></h3>
<p>Milliseconds a trigger may pass its next-fire-time before it counts as misfired. Default 60000 (60 seconds).</p>
<p>RAMJobStore reads <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures"><code>quartz.jobStore.maxConsecutiveFireFailures</code></a>
too. In memory a fire fails only when the trigger's calendar, or a trigger type of your own, throws.</p>
<h2 id="jobstoretx-ado-net">JobStoreTX (ADO.NET)</h2>
<p>AdoJobStore stores jobs, triggers and calendars in a relational database. It has two implementations; pick by the transaction behaviour you need.</p>
<p>JobStoreTX calls <code>Commit()</code> (or <code>Rollback()</code>) on the connection after every action, such as adding a job. Use it unless you integrate with a transaction-aware framework. Select it with <code>quartz.jobStore.type</code>:</p>
<pre data-lang="text"><code>quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX, Quartz</code></pre>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Required</th>
<th>Type</th>
<th>Default Value</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.jobStore.commandTimeout</td>
<td>no</td>
<td>long</td>
<td>0 (the provider's own default)</td>
</tr>
<tr>
<td>quartz.jobStore.dbRetryInterval</td>
<td>no</td>
<td>long</td>
<td>15000 (15 seconds)</td>
</tr>
<tr>
<td>quartz.jobStore.driverDelegateType</td>
<td>yes</td>
<td>string</td>
<td>null</td>
</tr>
<tr>
<td>quartz.jobStore.dataSource</td>
<td>yes</td>
<td>string</td>
<td>null</td>
</tr>
<tr>
<td>quartz.jobStore.tablePrefix</td>
<td>no</td>
<td>string</td>
<td>"QRTZ_"</td>
</tr>
<tr>
<td>quartz.jobStore.useProperties</td>
<td>no</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.misfireThreshold</td>
<td>no</td>
<td>int</td>
<td>60000</td>
</tr>
<tr>
<td>quartz.jobStore.clustered</td>
<td>no</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.clusterCheckinInterval</td>
<td>no</td>
<td>long</td>
<td>7500 (7.5 seconds)</td>
</tr>
<tr>
<td>quartz.jobStore.clusterCheckinMisfireThreshold</td>
<td>no</td>
<td>long</td>
<td>7500 (7.5 seconds)</td>
</tr>
<tr>
<td>quartz.jobStore.maxMisfiresToHandleAtATime</td>
<td>no</td>
<td>int</td>
<td>20</td>
</tr>
<tr>
<td>quartz.jobStore.maxConsecutiveFireFailures</td>
<td>no</td>
<td>int</td>
<td>5</td>
</tr>
<tr>
<td>quartz.jobStore.selectWithLockSQL</td>
<td>no</td>
<td>string</td>
<td>"SELECT * FROM {0}LOCKS WHERE SCHED_NAME = {1} AND LOCK_NAME = ? FOR UPDATE"</td>
</tr>
<tr>
<td>quartz.jobStore.txIsolationLevelSerializable</td>
<td>no</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.acceptEnlistedTransactions</td>
<td>no</td>
<td>boolean</td>
<td>false</td>
</tr>
<tr>
<td>quartz.jobStore.acquireTriggersWithinLock</td>
<td>no</td>
<td>boolean</td>
<td>false (or true - see doc below)</td>
</tr>
<tr>
<td>quartz.jobStore.lockHandler.type</td>
<td>no</td>
<td>string</td>
<td>null</td>
</tr>
<tr>
<td>quartz.jobStore.driverDelegateInitString</td>
<td>no</td>
<td>string</td>
<td>null</td>
</tr>
</tbody></table>
<h3 id="quartz-jobstore-commandtimeout"><code>quartz.jobStore.commandTimeout</code></h3>
<p>Since 3.22.0. Milliseconds a job store statement may run before the ADO.NET provider cancels it. Zero, the default, keeps the provider's default for a new command.</p>
<p>It applies to every statement the job store issues, including the lock handler's row lock. That is where it matters most: a node waiting on <code>QRTZ_LOCKS</code> behind a peer that stopped without releasing the row cannot schedule anything until the statement gives up.</p>
<p><code>System.Data.Common.DbCommand.CommandTimeout</code> counts whole seconds, so the value is rounded <em>up</em>: 1500 is applied as 2 seconds. Rounding down would turn a sub-second value into 0, which every provider reads as "wait forever".</p>
<p><a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</a> describes the case this was added for and the server-side settings that go with it.</p>
<h3 id="quartz-jobstore-dbretryinterval"><code>quartz.jobStore.dbRetryInterval</code></h3>
<p>Milliseconds the scheduler waits between retries after losing connectivity within the job store (e.g. to the database). Not meaningful for RAMJobStore.</p>
<p>Since 3.22.0, the cluster check-in loop backs off by this value only after a failed check-in has used up the window its peers give it (<code>clusterCheckinInterval</code> + <code>clusterCheckinMisfireThreshold</code>). Inside that window it retries sooner, and this value only caps the wait between those retries.</p>
<p>Before 3.22.0, one failed check-in slept the full <code>dbRetryInterval</code>. On the defaults the next row was written 22.5 seconds after the last one, 7.5 seconds after the peers had stopped trusting the node, so one database blip during a check-in got a live node recovered by its peers.</p>
<h3 id="quartz-jobstore-driverdelegatetype"><code>quartz.jobStore.driverDelegateType</code></h3>
<p>The delegate that understands a database's dialect. Built-in choices:</p>
<ul>
<li>Quartz.Impl.AdoJobStore.StdAdoDelegate, Quartz - default when no specific implementation available</li>
<li>Quartz.Impl.AdoJobStore.SqlServerDelegate, Quartz - for Microsoft SQL Server</li>
<li>Quartz.Impl.AdoJobStore.PostgreSQLDelegate, Quartz</li>
<li>Quartz.Impl.AdoJobStore.OracleDelegate, Quartz</li>
<li>Quartz.Impl.AdoJobStore.SQLiteDelegate, Quartz</li>
<li>Quartz.Impl.AdoJobStore.MySQLDelegate, Quartz</li>
</ul>
<h3 id="quartz-jobstore-datasource"><code>quartz.jobStore.dataSource</code></h3>
<p>Name of one of the DataSources defined in the configuration.</p>
<h3 id="quartz-jobstore-tableprefix"><code>quartz.jobStore.tablePrefix</code></h3>
<p>Prefix of the Quartz tables in your database. Different prefixes let several sets of Quartz tables share one database.</p>
<p><strong>Including schema name in tablePrefix</strong></p>
<p>On databases with schemas (such as Microsoft SQL Server), the prefix can include the schema. For a schema named <code>foo</code>:</p>
<pre data-lang="sql"><code>[foo].QRTZ_</code></pre>
<p><strong>Note:</strong> Table create scripts that were run with an explicit schema (such as <code>dbo</code>) must be changed to match.</p>
<h3 id="quartz-jobstore-useproperties"><code>quartz.jobStore.useProperties</code></h3>
<p>Tells AdoJobStore that all JobDataMap values are strings, so they are stored as name-value pairs instead of serialized objects in the BLOB column. This avoids the type versioning issues of serializing non-string types into a BLOB.</p>
<h3 id="quartz-jobstore-clustered"><code>quartz.jobStore.clustered</code></h3>
<p>Set to <code>true</code> to enable clustering. Required when several Quartz instances use the same set of tables; otherwise you will experience havoc. See <a href="#/quartz-3.x/configuration/reference#clustering">Clustering</a>.</p>
<h3 id="quartz-jobstore-clustercheckininterval"><code>quartz.jobStore.clusterCheckinInterval</code></h3>
<p>How often, in milliseconds, this instance checks in with the other instances of the cluster. It sets how quickly failed instances are detected.</p>
<h3 id="quartz-jobstore-clustercheckinmisfirethreshold"><code>quartz.jobStore.clusterCheckinMisfireThreshold</code></h3>
<p>Since 3.1. Milliseconds a check-in may be late before the other instances consider this instance failed and recover its work. A peer writes an instance off once its last check-in is older than its check-in interval plus this threshold: 15 seconds on the defaults.</p>
<p>Raise it above your environment's worst <em>pause</em> (a long garbage collection, a paused virtual machine, a database failover). The cost: a failed instance's work waits that much longer to be taken over.</p>
<p>Since 3.22.0 it is also the window in which this instance retries a failed check-in, so a database blip shorter than the threshold does not get the instance written off.</p>
<h3 id="quartz-jobstore-maxmisfirestohandleatatime"><code>quartz.jobStore.maxMisfiresToHandleAtATime</code></h3>
<p>Maximum number of misfired triggers the job store handles in one pass. Handling more than a couple dozen at once can lock the tables long enough to slow the firing of other, not yet misfired, triggers.</p>
<h3 id="quartz-jobstore-maxconsecutivefirefailures"><code>quartz.jobStore.maxConsecutiveFireFailures</code></h3>
<p>Since 3.22.4. How many fires of one trigger in a row may fail before the trigger is stored <code>ERROR</code>; the
default is 5. <code>0</code> never stores it <code>ERROR</code> for this, which is how 3.22.3 and earlier behaved: the trigger was
released and acquired again forever, first in every round, so a <code>[DisallowConcurrentExecution]</code> job's other
triggers never fired. JobStoreTX, JobStoreCMT and RAMJobStore all read it.</p>
<table>
<thead>
<tr>
<th>Counts as a failed fire</th>
<th>Does not count</th>
</tr>
</thead>
<tbody><tr>
<td>A fire that fails for a reason a retry will not cure, such as a constraint violation</td>
<td>A transient failure, which is retried</td>
</tr>
<tr>
<td>A trigger whose calendar, or a trigger type of your own, throws as it fires</td>
<td>A failure of the whole batch</td>
</tr>
<tr>
<td>A misfire whose calendar throws, at most once per <code>misfireThreshold</code></td>
<td>A failed acquisition, so a database outage parks nothing</td>
</tr>
</tbody></table>
<ul>
<li>A misfire failure inside a transaction your application owns is not counted.</li>
<li>A fire that commits, on any node, starts the count again. So does a misfire handled.</li>
<li>Each node counts alone, so a cluster may try a trigger this many times on each node.</li>
<li>The failure that reaches the limit is logged as an error, and the trigger reads <code>TriggerState.Error</code>. Fix
the cause, then call <code>IScheduler.ResetTriggerFromErrorState</code>.</li>
</ul>
<h3 id="quartz-jobstore-selectwithlocksql"><code>quartz.jobStore.selectWithLockSQL</code></h3>
<p>SQL that selects a row in the LOCKS table and locks it. The default, <code>SELECT * FROM {0}LOCKS WHERE SCHED_NAME = {1} AND LOCK_NAME = ? FOR UPDATE</code>, works for most databases. At run time <code>{0}</code> is replaced with the table prefix and <code>{1}</code> with the scheduler's name.</p>
<h3 id="quartz-jobstore-txisolationlevelserializable"><code>quartz.jobStore.txIsolationLevelSerializable</code></h3>
<p><code>true</code> sets the transaction isolation level to serializable on ADO.NET connections (JobStoreTX or CMT). This can prevent lock timeouts on some databases under high load and with long-lasting transactions.</p>
<h3 id="quartz-jobstore-acceptenlistedtransactions"><code>quartz.jobStore.acceptEnlistedTransactions</code></h3>
<p><code>true</code> lets the job store take part in a transaction your application already owns, instead of always managing an ADO.NET transaction of its own. It uses the connection you enlisted with <code>IScheduler.EnlistTransaction</code> or <code>IScheduler.EnlistConnection</code> for operations on that asynchronous flow. Your application owns the commit, so scheduling commits or rolls back together with the rest of its work.</p>
<ul>
<li>Handing over a connection is the only way to take part. Operations with nothing enlisted use a connection of the job store's own, and while this setting is on, that connection is kept out of any ambient <code>System.Transactions.TransactionScope</code>.</li>
<li>Locks are held until your transaction completes, so this setting also switches locking to database locks unless <code>quartz.jobStore.lockHandler.type</code> is set explicitly.</li>
</ul>
<p>See <a href="#/quartz-3.x/tutorial/job-stores#joining-an-existing-transaction">Joining an existing transaction</a> for how this works in practice and what to watch out for.</p>
<h3 id="quartz-jobstore-acquiretriggerswithinlock"><code>quartz.jobStore.acquireTriggersWithinLock</code></h3>
<p>Whether acquiring the next triggers to fire happens inside an explicit database lock. Older Quartz versions needed it to avoid deadlocks on some databases. It is no longer needed, so the default is <code>false</code>.</p>
<p>With AdoJobStore and <code>quartz.scheduler.batchTriggerAcquisitionMaxCount</code> &gt; 1, this must be <code>true</code> to avoid data corruption. Since Quartz 2, <code>true</code> is the default when <code>batchTriggerAcquisitionMaxCount</code> &gt; 1.</p>
<h3 id="quartz-jobstore-lockhandler-type"><code>quartz.jobStore.lockHandler.type</code></h3>
<p>Type name of the <code>Quartz.Impl.AdoJobStore.ISemaphore</code> used to lock job store data. An advanced setting that most users should not use. By default Quartz picks the most appropriate bundled semaphore.</p>
<h3 id="customizing-stdrowlocksemaphore">Customizing StdRowLockSemaphore</h3>
<p>If you choose this database semaphore explicitly, you can set how often it polls for database locks:</p>
<pre data-lang="text"><code>quartz.jobStore.lockHandler.type = Quartz.Impl.AdoJobStore.StdRowLockSemaphore
quartz.jobStore.lockHandler.maxRetry = 7     # Default is 3
quartz.jobStore.lockHandler.retryPeriod = 3000  # Default is 1000 millis</code></pre>
<h3 id="quartz-jobstore-driverdelegateinitstring"><code>quartz.jobStore.driverDelegateInitString</code></h3>
<p>A pipe-delimited list of settings passed to the DriverDelegate at initialization:</p>
<p><code>settingName=settingValue|otherSettingName=otherSettingValue|...</code></p>
<p><code>StdAdoDelegate</code> and all delegates that ship with Quartz support <code>triggerPersistenceDelegateTypes</code>: a comma-separated list of types implementing <code>ITriggerPersistenceDelegate</code>, for storing custom trigger types. <code>SimplePropertiesTriggerPersistenceDelegateSupport</code> is an example of such a persistence delegate.</p>
<h2 id="datasources-ado-net-jobstores">DataSources (ADO.NET JobStores)</h2>
<p>AdoJobStore needs a DataSource (JobStoreCMT needs two). Give each DataSource a name and put that name in its property keys, as below. The name only identifies the DataSource when it is assigned to the AdoJobStore.</p>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Required</th>
<th>Type</th>
<th>Default Value</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.dataSource.NAME.provider</td>
<td>yes</td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.dataSource.NAME.connectionString</td>
<td></td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.dataSource.NAME.connectionStringName</td>
<td></td>
<td>string</td>
<td></td>
</tr>
<tr>
<td>quartz.dataSource.NAME.connectionProvider.type</td>
<td></td>
<td>string</td>
<td></td>
</tr>
</tbody></table>
<h3 id="quartz-datasource-name-provider"><code>quartz.dataSource.NAME.provider</code></h3>
<p>Supported database providers:</p>
<ul>
<li><code>SqlServer</code> - Microsoft SQL Server</li>
<li><code>OracleODP</code> - Oracle's Oracle Driver</li>
<li><code>OracleODPManaged</code> - Oracle's managed driver for Oracle 11</li>
<li><code>MySql</code> - MySQL Connector/.NET</li>
<li><code>SQLite</code> - SQLite ADO.NET Provider</li>
<li><code>SQLite-Microsoft</code> - Microsoft SQLite ADO.NET Provider</li>
<li><code>Firebird</code> - Firebird ADO.NET Provider</li>
<li><code>Npgsql</code> - PostgreSQL Npgsql</li>
</ul>
<h3 id="quartz-datasource-name-connectionstring"><code>quartz.dataSource.NAME.connectionString</code></h3>
<p>ADO.NET connection string. Not needed if you set <code>connectionStringName</code>.</p>
<h3 id="quartz-datasource-name-connectionstringname"><code>quartz.dataSource.NAME.connectionStringName</code></h3>
<p>Name of a connection string defined in app.config or appsettings.json.</p>
<h3 id="quartz-datasource-name-connectionprovider-type"><code>quartz.dataSource.NAME.connectionProvider.type</code></h3>
<p>A custom connection provider implementing <code>IDbProvider</code>.</p>
<pre data-lang="text"><code>quartz.dataSource.myDS.provider = SqlServer
quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartznet;User Id=quartznet;Password=quartznet;</code></pre>
<h2 id="clustering">Clustering</h2>
<p>Clustering gives high availability and scalability through fail-over and load balancing. It works only with AdoJobStore (<code>JobStoreTX</code> or <code>JobStoreCMT</code>): every node shares the same database.</p>
<ul>
<li><strong>Load balancing</strong> is automatic. When a trigger's fire time comes, the first node to lock it fires it. Each firing runs on exactly one node: a trigger firing every 10 seconds runs the job on one node at 12:00:00, on one node at 12:00:10, and so on. The node varies. Busy schedulers (many triggers) pick it near-randomly; non-busy ones favor the same node.</li>
<li><strong>Fail-over</strong> happens when a node fails while executing jobs. The other nodes detect it and find its in-progress jobs in the database. Jobs marked for recovery ("requests recovery" on the JobDetail) are re-executed by the remaining nodes. Other jobs are freed to run when a related trigger next fires.</li>
</ul>
<p>Clustering suits long-running or CPU-intensive jobs. For thousands of short-running (e.g. 1 second) jobs, partition them across several distinct schedulers, clustered for HA if needed. The scheduler uses a cluster-wide lock, which degrades performance beyond about three nodes, depending on your database.</p>
<p>To enable clustering:</p>
<ol>
<li>Set <code>quartz.jobStore.clustered</code> to <code>true</code>.</li>
<li>Use the same properties on every node. The allowed differences are the thread pool size and <code>quartz.scheduler.instanceId</code>.</li>
<li>Give each node a unique <code>instanceId</code>. <code>AUTO</code> does this without separate files.</li>
</ol>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Never cluster separate machines unless their clocks are synchronized by a time-sync service that runs very regularly (clocks within a second of each other).
See <a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its">https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its</a> if you are unfamiliar with how to do this.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Never start (<code>scheduler.Start()</code>) a non-clustered instance against the same set of tables that any other started instance uses.
You may get serious data corruption, and will see erratic behavior.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Make sure your nodes have enough CPU to complete jobs.
A node at 100% CPU may be unable to update the job store, and other nodes can then consider its jobs lost and recover them by re-running.</p>
</blockquote>
<p>Example properties for a clustered scheduler:</p>
<pre data-lang="text"><code>#============================================================================
# Configure Main Scheduler Properties
#============================================================================

quartz.scheduler.instanceName = MyClusteredScheduler
quartz.scheduler.instanceId = AUTO

#============================================================================
# Configure ThreadPool
#============================================================================

quartz.threadPool.type = Quartz.Simpl.DefaultThreadPool, Quartz
quartz.threadPool.threadCount = 25
quartz.threadPool.threadPriority = 5

#============================================================================
# Configure JobStore
#============================================================================

quartz.jobStore.misfireThreshold = 60000

quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX
quartz.jobStore.driverDelegateType = Quartz.Impl.AdoJobStore.SqlServerDelegate
quartz.jobStore.useProperties = true
quartz.jobStore.dataSource = myDS
quartz.jobStore.tablePrefix = QRTZ_

quartz.jobStore.clustered = true
quartz.jobStore.clusterCheckinInterval = 20000

#============================================================================
# Configure Datasources
#============================================================================

quartz.dataSource.myDS.provider = SqlServer
quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartznet;User Id=quartznet;Password=quartznet;</code></pre>
<h2 id="execution-limits">Execution Limits</h2>
<p>Execution limits cap how many threads each execution group may use concurrently on one scheduler node. See the <a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups tutorial</a> for details, and the <a href="#/quartz-3.x/tutorial/node-affinity">Node Affinity tutorial</a> for pinning a trigger to a specific cluster node.</p>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Required</th>
<th>Type</th>
<th>Default Value</th>
</tr>
</thead>
<tbody><tr>
<td>quartz.executionLimit.{groupName}</td>
<td>no</td>
<td>int or string</td>
<td></td>
</tr>
</tbody></table>
<p><strong>Values:</strong></p>
<ul>
<li>A non-negative integer: maximum concurrent threads for the group (0 = forbidden on this node)</li>
<li><code>unlimited</code>, <code>none</code>, or <code>null</code>: no limit (same as not listing the group)</li>
</ul>
<p><strong>Special group keys:</strong></p>
<ul>
<li><code>_</code> (underscore) or <code>null</code>: limit for triggers with no execution group. The key <code>null</code> is a case-insensitive alias for <code>_</code>; the <em>value</em> <code>null</code> means unlimited.</li>
<li><code>*</code> (asterisk): default limit for named groups not listed. It does not apply to ungrouped triggers.</li>
</ul>
<pre data-lang="text"><code>quartz.executionLimit.batch-jobs = 2
quartz.executionLimit.high-cpu = 3
quartz.executionLimit._ = 10
quartz.executionLimit.* = 5</code></pre>
`
})
