// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/quartz-plugins", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a>는 준비된 스케줄러 플러그인을 제공합니다: 시작, 및 로깅 작업 및 트리거 역사에서 파일에서 스케줄링 작업을 제공합니다. 플러그인은 <code>ISchedulerPlugin</code>, <code>Quartz.Extensibility</code> 네임스페이스에서 구현합니다.</p>
<p>플러그인은 <code>Quartz.Plugins.History</code>, <code>Quartz.Plugins.Json</code> 및 <code>Quartz.Plugins.Xml</code> 네임스페이스에 있으며 어셈블리 및 패키지 이름과 일치합니다. 3.x에서 그들은 단 <code>Quartz.Plugin.*</code>이었다; 오래된 철자에 <code>quartz.plugin.&lt;name&gt;.type</code>는 여전히 경고와 함께, 해결.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Plugins</code></pre>
<h2 id="configuration">설정</h2>
<p>확장 방법과 각 플러그인을 추가하고 구성합니다. 3.x 플랫 키, <code>quartz.plugin.{name-to-refer-with}.{property}</code>, 여전히 작업, 트리밍 또는 네이티브 게시를 제외하고, <code>QuartzLegacyComponentKeysSupport</code>가 <code>true</code>이 아닌 경우를 거부 : 거기, 확장 방법 또는 <code>AddPlugin&lt;T&gt;()</code>을 사용합니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">기능 스위치</a>를 보십시오.</p>
<table>
<thead>
<tr>
<th>플러그인</th>
<th>확장 설명</th>
<th>옵션</th>
</tr>
</thead>
<tbody><tr>
<td><code>LoggingJobHistoryPlugin</code></td>
<td><code>UseJobHistoryLogging(…)</code></td>
<td><code>JobHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>LoggingTriggerHistoryPlugin</code></td>
<td><code>UseTriggerHistoryLogging(…)</code></td>
<td><code>TriggerHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>StructuredLoggingJobHistoryPlugin</code></td>
<td><code>UseStructuredJobLogging(…)</code></td>
<td><code>JobHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>StructuredLoggingTriggerHistoryPlugin</code></td>
<td><code>UseStructuredTriggerLogging(…)</code></td>
<td><code>TriggerHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>JsonSchedulingDataProcessorPlugin</code></td>
<td><code>UseJsonSchedulingConfiguration(…)</code></td>
<td><code>FileSchedulingOptions</code></td>
</tr>
<tr>
<td><code>XmlSchedulingDataProcessorPlugin</code></td>
<td><code>UseXmlSchedulingConfiguration(…)</code></td>
<td><code>FileSchedulingOptions</code></td>
</tr>
</tbody></table>
<p>확장은 <code>IQuartzBuilder</code>에, 그래서 그들은 <code>AddQuartz</code> 내부 <code>QuartzSchedulerBuilder.Create(q =&gt; …)</code>에서 작동. 플러그인이 등록되어 구성 참조에 이름이 표시됩니다. <a href="#/quartz-4.x/configuration/reference#listeners-calendars-and-plugins">↗ Listeners, 캘린더 및 플러그인</a></p>
<p><code>FileSchedulingOptions</code>, 두 개의 스케줄 파일 플러그인에 대한:</p>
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
<td><code>Files</code></td>
<td><code>List&lt;string&gt;</code></td>
<td>empty</td>
<td>일정을 읽는 파일; get-only, 그래서 그것을 추가</td>
</tr>
<tr>
<td><code>FailOnFileNotFound</code></td>
<td>bool</td>
<td><strong><code>true</code></strong></td>
<td>누락된 파일이 시작된 스케줄러를 중지합니다.</td>
</tr>
<tr>
<td><code>FailOnSchedulingError</code></td>
<td>bool</td>
<td><code>false</code></td>
<td><code>false</code>: 예약 할 수없는 내용이 기록되고 건너 뛰지 않습니다. <code>true</code> : 시작은 실패</td>
</tr>
<tr>
<td><code>ScanInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:00</code></td>
<td>파일이 재읽는 방법; 0은 한 번, 시작에서</td>
</tr>
</tbody></table>
<p><code>ScanInterval</code> Zero로 변경된 파일이 다시 시작해야 합니다.</p>
<p><code>JobHistoryLoggingOptions</code> 및 <code>TriggerHistoryLoggingOptions</code>는 메시지 템플릿만 보유하며, <code>null</code> ( 플러그인 자체)에 각각 기본적으로 저장됩니다. <a href="#/quartz-4.x/packages/quartz-plugins#loggingjobhistoryplugin">LoggingJobHistoryPlugin</a>는 모양을 보여줍니다.</p>
<p>이 옵션 유형은 스케줄러의 이름을 옵션이므로 구성 섹션은 다음과 같습니다.</p>
<pre data-lang="csharp"><code>// A plugin's options are the scheduler's own named options, so a configuration section binds
// onto them like any other. The callback below is applied over whatever the section said.
services.Configure&lt;FileSchedulingOptions&gt;(configuration.GetSection("Quartz:Json"));

services.AddQuartz(q =&gt; q.UseJsonSchedulingConfiguration(x =&gt; x.ScanInterval = TimeSpan.FromMinutes(1)));</code></pre>
<p>소스는이 순서, 마지막 우승에 적용:</p>
<ol>
<li>플랫 <code>quartz.plugin.{name}.{property}</code> 키에</li>
<li>값은 옵션에 바인딩;</li>
<li>extension 메소드에 전달된 콜백.</li>
</ol>
<p>콜백은 설정만 설정합니다. <code>AddQuartz("name", …)</code>의 옵션은 스케줄러의 경우: <code>services.Configure&lt;TOptions&gt;("name", section)</code>로 바인딩됩니다.</p>
<h2 id="features">기능</h2>
<h3 id="loggingjobhistoryplugin">LoggingJobHistoryPlugin</h3>
<p>모든 작업 실행 및 실행 veto를 구성 로깅 인프라에 로그. <code>LoggingTriggerHistoryPlugin</code>는 트리거 실행, 불화 및 완료에 동일합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseJobHistoryLogging(options =&gt;
    {
        // each message left unset keeps the plugin's own default
        options.JobSuccessMessage = "Job {1}.{0} completed";
    });

    q.UseTriggerHistoryLogging();
});</code></pre>
<p>두 가지 사용 색인 기반 위주자. 기존 메시지 템플릿이 없는 경우 아래 구조화된 플러그인을 미리 작성합니다.</p>
<h3 id="structuredloggingjobhistoryplugin">StructuredLoggingJobHistoryPlugin</h3>
<p><code>LoggingJobHistoryPlugin</code>에 구조화된 대안. 템플릿 매개 변수 (<code>{JobName}</code>, <code>{TriggerGroup}</code>) 대신 인덱스 기반 위너와 같은 구조 된 싱크를 사용하므로 Serilog 및 NLog와 같은 출력을 사용할 수 있습니다. 템플릿 캐시 메모리가 원래 플러그인을 누출하는 것을 피합니다.</p>
<p>매개변수는 위치로 맵핑됩니다: 사용자 정의 템플릿은 기본 순서로 유지해야 합니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>매개변수 (주문에서)</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobToBeFiredMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>JobSuccessMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{Result}</code></td>
</tr>
<tr>
<td><code>JobFailedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{ExceptionMessage}</code></td>
</tr>
<tr>
<td><code>JobWasVetoedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code></td>
</tr>
</tbody></table>
<p><strong>DI 윤곽:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredJobLogging(options =&gt;
    {
        // Optional; each template left unset keeps the plugin's own default.
        options.JobFailedMessage = "Job {JobGroup}.{JobName} failed: {ExceptionMessage}";
    });
});</code></pre>
<blockquote>
<p>구조화된 로깅 제공업체(Serilog, NLog 등)를 가진 <code>LoggingJobHistoryPlugin</code>에 추천된 <strong>TIP</strong>.</p>
</blockquote>
<h3 id="structuredloggingtriggerhistoryplugin">StructuredLoggingTriggerHistoryPlugin</h3>
<p><code>LoggingTriggerHistoryPlugin</code>에 구조 된 대안 : 로그 트리거 실행, 불화 및 템플릿 매개 변수로 완료. 매개변수는 위치로 맵핑됩니다: 사용자 정의 템플릿은 기본 순서로 유지해야 합니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>매개변수 (주문에서)</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerFiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>TriggerMisfiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code></td>
</tr>
<tr>
<td><code>TriggerCompleteMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{CompletedTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{TriggerInstructionCode}</code></td>
</tr>
</tbody></table>
<p><strong>DI 윤곽:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredTriggerLogging(options =&gt;
    {
        // Optional; each template left unset keeps the plugin's own default.
        options.TriggerMisfiredMessage = "Trigger {TriggerGroup}.{TriggerName} misfired at {FireTime}";
    });
});</code></pre>
<blockquote>
<p>구조화된 로깅 제공업체(Serilog, NLog 등)를 가진 <code>LoggingTriggerHistoryPlugin</code>에 추천된 <strong>TIP</strong>.</p>
</blockquote>
<h3 id="jsonschedulingdataprocessorplugin">JsonSchedulingDataProcessorPlugin</h3>
<p>스케줄러가 초기화될 때 JSON 파일에서 작업과 트리거를 불러오고, 변경할 파일을 다시 사용할 수 있습니다. JSON은 유지 보수 된 스케줄링 파일 형식입니다. XML 트리거 종류가 세 가지에 얼어 있습니다 동안 각 새로운 트리거 모양을 얻습니다. 모든 트리거 설정은 선호 노드를 포함한 필드를 가지고 있습니다. <a href="#/quartz-4.x/configuration/json#common-trigger-fields">Common Trigger Fields</a>를 참조하십시오. <a href="#/quartz-4.x/packages/quartz-plugins#the-xml-trigger-kinds-are-frozen">↗ XML 트리거 종류가 얼어붙습니다</a> <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a></p>
<blockquote class="warn">
<p>파일 변경을 위한 <strong>WARNING</strong> Periodic 스캐닝은 클러스터화된 환경에서 지원되지 않습니다.</p>
</blockquote>
<p><strong>DI 윤곽:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseJsonSchedulingConfiguration(x =&gt;
    {
        x.Files.Add("quartz_jobs.json");
        x.ScanInterval = TimeSpan.FromMinutes(1);
        x.FailOnSchedulingError = true;
    });
});</code></pre>
<p>한 파일에 대해 한 번 읽으십시오. 파일 이름을 전달하십시오.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseJsonSchedulingConfiguration("quartz_jobs.json"));</code></pre>
<p><code>Files</code>에 간단히 추가하므로 콜백 양식과 함께 결합합니다. <code>UseXmlSchedulingConfiguration</code>는 동일한 쌍을 가지고 있습니다.</p>
<p>파일 형식과 트리거 유형은 JSON 구성입니다. <a href="#/quartz-4.x/configuration/json">↗ JSON 설정</a></p>
<h3 id="xmlschedulingdataprocessorplugin">XmlSchedulingDataProcessorPlugin</h3>
<p><code>JsonSchedulingDataProcessorPlugin</code>의 XML 트윈 : 초기화에서 XML 파일에서 작업 및 트리거를로드하고 동일한 설정과 함께 다시 사용할 수 있습니다. 형식은 세 개의 트리거 종류에 얼어 있습니다. <a href="#/quartz-4.x/packages/quartz-plugins#the-xml-trigger-kinds-are-frozen">↗ XML 트리거 종류가 얼어붙습니다</a></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseXmlSchedulingConfiguration(x =&gt;
    {
        x.Files.Add("~/quartz_jobs.config");
        x.ScanInterval = TimeSpan.FromMinutes(1);
        x.FailOnSchedulingError = true;
    });
});</code></pre>
<blockquote class="warn">
<p>파일 변경을 위한 <strong>WARNING</strong> Periodic 스캐닝은 클러스터화된 환경에서 지원되지 않습니다.</p>
</blockquote>
<p>동일한 작업 또는 트리거 열쇠 (이름 및 그룹)를 두번 선언하는 파일은, 그것의 <code>&lt;processing-directives&gt;</code> 무엇이든, 거절됩니다. <code>&lt;overwrite-existing-data&gt;</code> 및 <code>&lt;ignore-duplicates&gt;</code>는 스케줄러에 대한 파일을 지칭하여 자체에 대해하지 않습니다. <a href="#/quartz-4.x/configuration/json#processingdirectives">ProcessingDirectives</a>를 참조; 그것은 두 가지 형식으로 적용.</p>
<h4 id="the-xml-trigger-kinds-are-frozen">XML 트리거 종류가 얼어붙습니다</h4>
<p>XML 스케줄링 파일에 대한 <code>job_scheduling_data_2_0.xsd</code>, 스키마, 세 개의 트리거 종류를 선언 : <code>simple</code>, <code>cron</code> 및 <code>calendar-interval</code>. 그것은 네 번째를 얻을 수 없습니다.</p>
<table>
<thead>
<tr>
<th>자주 묻는 질문</th>
<th>XML</th>
<th>JSON</th>
</tr>
</thead>
<tbody><tr>
<td>단순, cron 또는 달력 - 인터벌 트리거</td>
<td><code>&lt;simple&gt;</code>, <code>&lt;cron&gt;</code>, <code>&lt;calendar-interval&gt;</code></td>
<td><code>Simple</code>, <code>Cron</code>, <code>CalendarInterval</code></td>
</tr>
<tr>
<td>매일 시간 간격 트리거</td>
<td>표현할 수 없으며, 할 수 없습니다.</td>
<td><code>DailyTimeInterval</code></td>
</tr>
<tr>
<td>재발견 트리거 <a href="#/quartz-4.x/tutorial/recurrencetrigger">↗ 반복 규칙 트리거</a></td>
<td>표현할 수 없으며, 할 수 없습니다.</td>
<td><a href="#/quartz-4.x/configuration/json#recurrence-trigger"><code>Recurrence</code></a></td>
</tr>
<tr>
<td>실행 그룹에 트리거 <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></td>
<td><code>&lt;execution-group&gt;</code></td>
<td><code>ExecutionGroup</code></td>
</tr>
<tr>
<td>재량 정책으로 트리거 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></td>
<td><code>&lt;retry-policy&gt;</code></td>
<td><code>RetryPolicy</code></td>
</tr>
<tr>
<td>선호하는 노드로 트리거 <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a></td>
<td><code>&lt;preferred-node&gt;</code></td>
<td><code>PreferredNode</code></td>
</tr>
<tr>
<td><a href="#/quartz-4.x/how-tos/job-continuations">continuation</a> (다른 트리거의 발포를 위한 낭비)</td>
<td><code>&lt;continues-after&gt;</code>, <code>&lt;continuation-condition&gt;</code></td>
<td><code>ContinuesAfter</code>, <code>ContinuationCondition</code></td>
</tr>
<tr>
<td>오버랩 정책을 가진 트리거 <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></td>
<td><code>&lt;overlap-policy&gt;</code></td>
<td><code>OverlapPolicy</code></td>
</tr>
<tr>
<td>자체 불 임계값을 가진 트리거 <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></td>
<td><code>&lt;misfire-threshold&gt;</code></td>
<td><code>MisfireThreshold</code></td>
</tr>
<tr>
<td>자체 작업 타임 아웃, 4.10과 트리거 <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></td>
<td><code>&lt;job-timeout&gt;</code></td>
<td><code>JobTimeout</code></td>
</tr>
<tr>
<td>완료에서 측정 된 간단한 트리거 <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
<td><code>&lt;measure-interval-from-completion&gt;</code>에 <code>&lt;simple&gt;</code></td>
<td><code>MeasureIntervalFromCompletion</code>에 <code>Simple</code></td>
</tr>
</tbody></table>
<ul>
<li>XML 스케줄링은 deprecated되지 않으며 4.x에서 멀리 갈 수 없습니다. 3.x에서 일한 <code>quartz_jobs.xml</code>은 여기에서 작동합니다.</li>
<li>JSON으로 다른 트리거 종류를 필요로 하는 일정을 작성합니다. 스키마를 표현할 수 없는 모양을 필요로 할 때 XML 일정을 JSON으로 이동합니다.</li>
</ul>
<p>새로운 트리거 종류는 자체 파서, 불 구급차 및 스키마 지점을 필요로하므로 JSON에만 추가됩니다. 아래 4개의 줄은 기존 트리거에 설정되어 새로운 종류가 아니라 XML은 각 요소에 대한 선택적 요소가 있습니다. 첫번째 세는 4.1에 추가되었고 4.2의 연속은 <code>&lt;calendar-name&gt;</code>과 <code>&lt;job-data-map&gt;</code> 사이입니다. schema는 <code>2.0</code> 버전과 <code>http://quartznet.sourceforge.net/JobSchedulingData</code> 네임스페이스를 유지하고, 이 요소의 앞에 쓰인 파일은 여전히 동일한 의미를 가진 검증을 유지한다.</p>
<pre data-lang="xml"><code>&lt;trigger&gt;
  &lt;cron&gt;
    &lt;name&gt;nightlyReport&lt;/name&gt;
    &lt;job-name&gt;reportJob&lt;/job-name&gt;
    &lt;calendar-name&gt;holidays&lt;/calendar-name&gt;
    &lt;execution-group&gt;batch&lt;/execution-group&gt;
    &lt;retry-policy&gt;fixed;3;00:00:30&lt;/retry-policy&gt;
    &lt;preferred-node&gt;production-node-1&lt;/preferred-node&gt;
    &lt;continues-after&gt;
      &lt;name&gt;import&lt;/name&gt;
      &lt;group&gt;nightly&lt;/group&gt;
    &lt;/continues-after&gt;
    &lt;continuation-condition&gt;OnFailure|OnCancellation&lt;/continuation-condition&gt;
    &lt;cron-expression&gt;0 0 2 * * ?&lt;/cron-expression&gt;
  &lt;/cron&gt;
&lt;/trigger&gt;</code></pre>
<ul>
<li>순서 문제. schema는 순서입니다, 그래서 5개의 성분은 위에 보이는 곳에 갑니다.</li>
<li><code>&lt;preferred-node&gt;</code>은 자동 핀에 대한 스케줄러 인스턴스 ID 또는 <code>*</code>가 걸립니다. <a href="#/quartz-4.x/tutorial/node-affinity#auto-pin-mode">↗ Auto-pin 모드</a></li>
<li><code>&lt;retry-policy&gt;</code>은 정책의 저장 양식을 가지고, 또는 <code>none</code>는 작업 유형의 정책과 스케줄러의 기본을 거부합니다. 그들을 상속하기 위해 그것을 떠나십시오.</li>
<li>파일이 읽을 때 읽을 수없는 값이 거부됩니다. 트리거 이름을 딴다.</li>
</ul>
<p><code>&lt;continues-after&gt;</code> 이름은 <code>&lt;delete-trigger&gt;</code>와 같은 트리거를 의미합니다 : <code>&lt;name&gt;</code> 및 옵션 <code>&lt;group&gt;</code> (기본 <code>DEFAULT</code>). 트리거는 예정된 대신 트리거의 다음 실행를 위해 대기됩니다. <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></p>
<ul>
<li><code>&lt;continuation-condition&gt;</code>는 <code>|</code>와 함께 대기를 해제하는 결과를 나열합니다. 기본값 : <code>OnSuccess</code>.</li>
<li>부모는 파일이 읽을 때 해결되지 않습니다. 나중에 동일한 파일 (파일의 트리거는 저장 부모 먼저) 또는 이미 저장소에 선언 될 수 있습니다.</li>
<li>파일이 예정될 때, <code>ObjectDoesNotExistException</code>과 함께 하실 때에는 부모가 거절되지 않습니다.</li>
<li><code>&lt;continues-after&gt;</code>없이 알 수없는 결과, 파일이 읽을 때 거부됩니다.</li>
</ul>
<h3 id="jobinterruptmonitorplugin-—-retired"><code>JobInterruptMonitorPlugin</code> 은퇴</h3>
<p><code>JobInterruptMonitorPlugin</code>은 4.0에서 제거되었습니다. <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">AddJobTimeout(…)</a> 코어 Quartz 패키지에서 <code>JobDataMap</code> 키가 필요없는 중간웨어를 사용하십시오.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // every job gets five minutes, unless it says otherwise
    q.AddJobTimeout(TimeSpan.FromMinutes(5));

    // or: no scheduler-wide budget, and only the jobs and triggers that carry one are bounded
    q.AddJobTimeout();
});</code></pre>
<p>작업은 <code>[DisallowConcurrentExecution]</code>과 같은 속성으로 자신의 예산을 설정:</p>
<pre data-lang="csharp"><code>// Thirty seconds for this job, whatever the scheduler's default is.
[JobTimeout("00:00:30")]
public sealed class ReportJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Forward the token: a job that never looks at it cannot be stopped by anything, and is simply
        // reported as having timed out once it finally returns.
        await Task.Delay(TimeSpan.FromSeconds(1), cancellationToken);
    }
}

// No timeout at all, whatever the scheduler's default is.
[JobTimeout("00:00:00")]
public sealed class NightlyRebuildJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<p>예산은 데이터로 유지, 이는 플러그인이 작업의 또는 트리거의 <code>"MaxRunTime"</code>에서 읽는, 작업에 <code>.WithJobTimeout(TimeSpan.FromSeconds(5))</code> 또는 트리거 4.10, 또는 트리거 <code>JobTimeout</code> 및 <code>&lt;job-timeout&gt;</code> 스케줄링 파일.</p>
<p>플러그인 <code>JobDataMap</code> 키, <code>"AutoInterruptable"</code> 및 <code>"MaxRunTime"</code>, 이제 무시; 작업 및 트리거 데이터에서 삭제. 이전 및 후의 이동 가이드를 참조하고, 작업 실행 중첩에 어떤 타임 아웃이 수행하는지. <a href="#/quartz-4.x/migration-guide">↗ 마이그레이션 가이드</a> <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></p>
<h3 id="shutdownhookplugin-—-retired"><code>ShutdownHookPlugin</code> 은퇴</h3>
<p><code>ShutdownHookPlugin</code>, <code>UseShutdownHook</code> 및 <code>ShutdownHookOptions</code>는 4.0에서 제거되었습니다. <code>AppDomain.CurrentDomain.ProcessExit</code>의 플러그인 <code>async void</code> 핸들러는 결코 기다리고 없었습니다. 따라서 프로세스는 중간 <code>Shutdown</code>을 종료 할 수 있습니다.</p>
<p>호스트에서 호스팅 서비스는 애플리케이션의 종료 부분으로 모든 등록 된 스케줄러를 중단합니다. <code>QuartzHostedServiceOptions.WaitForJobsToComplete</code>은 <code>CleanShutdown</code>를 대체합니다. <a href="#/quartz-4.x/packages/hosted-services-integration">↗ 호스팅 서비스 통합</a></p>
<pre data-lang="csharp"><code>services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>호스트가 없다면, 어플리케이션 자체 출구 경로에 스케줄러를 닫습니다 (<code>Main</code>, <code>Ctrl+C</code> 핸들러, 범위의 처리), 폐쇄가 기다리고있는 곳 :</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create().Build();
IScheduler scheduler = await schedulerFactory.GetScheduler();
await scheduler.Start();

// ... the application runs ...

await scheduler.Shutdown(waitForJobsToComplete: true);</code></pre>
<h2 id="adding-a-plugin">플러그인을 추가</h2>
<p><code>AddPlugin</code>은 리스너 등록과 동일한 세 가지 모양을 가지고 있습니다. 컨테이너는 플러그인을 구축하거나 구성 옵션을 가지고 있습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // the container constructs it, so it gets constructor injection
    q.AddPlugin&lt;MyPlugin&gt;();

    // you construct it
    q.AddPlugin(provider =&gt; new MyPlugin(provider.GetRequiredService&lt;IMyPluginDependency&gt;()));

    // it takes an IOptions&lt;MyPluginOptions&gt; of its own
    q.AddPlugin&lt;MyPlugin, MyPluginOptions&gt;(options =&gt; options.SomeSetting = "value");
});</code></pre>
<p>각 모양은 마지막 인수로 선택 이름을 갖는다.</p>
<pre data-lang="csharp"><code>q.AddPlugin&lt;MyPlugin&gt;("myPlugin");
q.AddPlugin(provider =&gt; new MyPlugin(), "myPlugin");
q.AddPlugin&lt;MyPlugin, MyPluginOptions&gt;(options =&gt; options.SomeSetting = "value", "myPlugin");</code></pre>
<ul>
<li>이름은 스케줄러가 플러그인을 의미하는 방법입니다. 일부 플러그인은 실행 작업과 트리거 키를 주장, 그래서 배포를 통해 안정 유지.</li>
<li><code>quartz.plugin.{name}.*</code> 키는 그 이름과 플러그인을 구성하므로, 코드에 추가된 플러그인은 파일에서 구성할 수 있습니다.</li>
<li>기본: 플러그인의 유형 이름. 배송 플러그인 사용 짧은 이름 (<code>xml</code>, <code>json</code>, <code>jobHistory</code>, ...).</li>
</ul>
<p>세 번째 모양의 옵션은 스케줄러에 속해 있으며, 두 스케줄러는 동일한 옵션 유형과 다른 값과 동일한 플러그인을 추가할 수 있습니다. 그들은 스케줄러의 이름 아래 옵션으로 지정됩니다: <code>services.AddQuartz("reporting", …)</code> 플러그인도 <code>services.Configure&lt;MyPluginOptions&gt;("reporting", …)</code>로 구성됩니다. 일반 <code>services.Configure&lt;MyPluginOptions&gt;(…)</code>는 기본 스케줄러를 구성합니다.</p>
<table>
<thead>
<tr>
<th>Inject</th>
<th>용도</th>
</tr>
</thead>
<tbody><tr>
<td><code>IOptions&lt;MyPluginOptions&gt;</code></td>
<td>고정 값 설명.</td>
</tr>
<tr>
<td><code>IOptionsMonitor&lt;MyPluginOptions&gt;</code></td>
<td>reloading 구성 소스에 따라</td>
</tr>
</tbody></table>
<p><code>IOptionsMonitor</code>에서 <code>CurrentValue</code>는 스케줄러의 인스턴스이며 <code>Get(name)</code>는 스케줄러의 옵션에 대해 <code>OnChange</code>의 불명칭입니다.</p>
<h2 id="authoring-plugin-configuration-extensions">Authoring 플러그인 구성 확장</h2>
<p><code>ISchedulerPlugin</code>에는 3 명의 회원이 있습니다. <code>Initialize</code> 만 필요합니다. <code>Start</code> 및 <code>Shutdown</code> 기본 아무것도하지 않고 초기화에서 모든 작업을 수행하는 플러그인 (듣기, 옹호자 등록). 실행 스케줄러가 필요한 작업에 대해, 또는 리소스가 정지에 해제.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>통화</th>
</tr>
</thead>
<tbody><tr>
<td><code>Initialize</code></td>
<td>스케줄러가 내장되어 있는 것처럼 한번</td>
</tr>
<tr>
<td><code>Start</code></td>
<td>첫 번째 시작에 저장소의 시작 후, 플러그인이 추가되었습니다. 다음 시작으로 그 threw 후 다시; 플러그인은 다시 시작되지 않습니다 (4.11)</td>
</tr>
<tr>
<td><code>Shutdown</code></td>
<td><code>Start</code>이 완료되었는지, threw 또는 결코 ran인지, 모든 플러그인에. <code>Start</code>이 진행중인 후, 종료의 토큰을 종료하지 않는 한, 반환</td>
</tr>
</tbody></table>
<p>던지는 <code>Start</code>은 두 번째 호출이 두 번째 타이머 또는 두 번째 이름 아래 예약 된 작업과 같은 중복되지 않거나 던지기 전에 그것을 해제해야 합니다. 종료는 <code>Start</code>의 토큰을 취소하고, 종료의 자체 토큰 내에서 반환을 기다립니다.</p>
<p>플러그인을 <code>IQuartzBuilder</code>에 확장 방법을 제공, 내장 된 것들처럼: 옵션 개체를 가지고, 플러그인에 적용, 그리고 기존 이름 아래 플러그인을 등록.</p>
<pre data-lang="csharp"><code>public static class MyPluginConfigurationExtensions
{
    public static IQuartzBuilder UseMyPlugin(
        this IQuartzBuilder builder,
        Action&lt;MyPluginOptions&gt;? configure = null)
    {
        ArgumentNullException.ThrowIfNull(builder);

        var options = new MyPluginOptions();
        configure?.Invoke(options);

        // companion services your plugin needs injected
        builder.Services.TryAddSingleton&lt;IMyPluginDependency, MyPluginDependency&gt;();

        return builder.AddPlugin&lt;MyPlugin&gt;(
            provider =&gt;
            {
                var plugin = ActivatorUtilities.CreateInstance&lt;MyPlugin&gt;(provider);
                plugin.SomeSetting = options.SomeSetting;
                return plugin;
            },
            name: "myPlugin");
    }
}

public sealed class MyPluginOptions
{
    public string? SomeSetting { get; set; }
}</code></pre>
<p><code>IQuartzBuilder</code>이 모두 구성 스타일에서, 어디에나 작동합니다.</p>
<pre data-lang="csharp"><code>// under a host
services.AddQuartz(q =&gt; q.UseMyPlugin(options =&gt; options.SomeSetting = "value"));

// standalone, without an application container — the same callback, a different receiver
IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q.UseMyPlugin(options =&gt; options.SomeSetting = "value"))
    .BuildScheduler();</code></pre>
<p>이 확장 및 <code>quartz.plugin.myPlugin.someSetting</code> 키는 같은 이름을 사용했기 때문에 동일한 플러그인 인스턴스를 구성합니다. 속성은 등록 된 플러그인에 적용됩니다; 두 번째 사본이 내장되지 않습니다.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a> provides ready-made scheduler plugins: scheduling
jobs from a file at startup, and logging job and trigger history. A plugin implements <code>ISchedulerPlugin</code>, in the
<code>Quartz.Extensibility</code> namespace.</p>
<p>The plugins are in the <code>Quartz.Plugins.History</code>, <code>Quartz.Plugins.Json</code> and <code>Quartz.Plugins.Xml</code> namespaces,
matching the assembly and package name. In 3.x they were the singular <code>Quartz.Plugin.*</code>; a
<code>quartz.plugin.&lt;name&gt;.type</code> with the old spelling still resolves, with a warning.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Plugins</code></pre>
<h2 id="configuration">Configuration</h2>
<p>Add and configure each plugin with its extension method. The 3.x flat keys,
<code>quartz.plugin.{name-to-refer-with}.{property}</code>, still work, except in a trimmed or native publish, which
refuses them unless <code>QuartzLegacyComponentKeysSupport</code> is <code>true</code>: there, use the extension method or
<code>AddPlugin&lt;T&gt;()</code>. See <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">Feature switches</a>.</p>
<table>
<thead>
<tr>
<th>Plugin</th>
<th>Extension</th>
<th>Options</th>
</tr>
</thead>
<tbody><tr>
<td><code>LoggingJobHistoryPlugin</code></td>
<td><code>UseJobHistoryLogging(…)</code></td>
<td><code>JobHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>LoggingTriggerHistoryPlugin</code></td>
<td><code>UseTriggerHistoryLogging(…)</code></td>
<td><code>TriggerHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>StructuredLoggingJobHistoryPlugin</code></td>
<td><code>UseStructuredJobLogging(…)</code></td>
<td><code>JobHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>StructuredLoggingTriggerHistoryPlugin</code></td>
<td><code>UseStructuredTriggerLogging(…)</code></td>
<td><code>TriggerHistoryLoggingOptions</code></td>
</tr>
<tr>
<td><code>JsonSchedulingDataProcessorPlugin</code></td>
<td><code>UseJsonSchedulingConfiguration(…)</code></td>
<td><code>FileSchedulingOptions</code></td>
</tr>
<tr>
<td><code>XmlSchedulingDataProcessorPlugin</code></td>
<td><code>UseXmlSchedulingConfiguration(…)</code></td>
<td><code>FileSchedulingOptions</code></td>
</tr>
</tbody></table>
<p>The extensions are on <code>IQuartzBuilder</code>, so they work under <code>AddQuartz</code> and inside
<code>QuartzSchedulerBuilder.Create(q =&gt; …)</code>. How a plugin is registered and named is in the
<a href="#/quartz-4.x/configuration/reference#listeners-calendars-and-plugins">configuration reference</a>.</p>
<p><code>FileSchedulingOptions</code>, for the two schedule-file plugins:</p>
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
<td><code>Files</code></td>
<td><code>List&lt;string&gt;</code></td>
<td>empty</td>
<td>Files to read the schedule from; get-only, so add to it</td>
</tr>
<tr>
<td><code>FailOnFileNotFound</code></td>
<td>bool</td>
<td><strong><code>true</code></strong></td>
<td>A missing file stops the scheduler from starting</td>
</tr>
<tr>
<td><code>FailOnSchedulingError</code></td>
<td>bool</td>
<td><code>false</code></td>
<td><code>false</code>: contents that cannot be scheduled are logged and skipped; <code>true</code>: startup fails</td>
</tr>
<tr>
<td><code>ScanInterval</code></td>
<td>TimeSpan</td>
<td><code>00:00:00</code></td>
<td>How often files are re-read; <strong>zero means once</strong>, at startup</td>
</tr>
</tbody></table>
<p>With <code>ScanInterval</code> zero, a changed file needs a restart.</p>
<p><code>JobHistoryLoggingOptions</code> and <code>TriggerHistoryLoggingOptions</code> hold only message templates, each defaulting to
<code>null</code> (the plugin's own). <a href="#/quartz-4.x/packages/quartz-plugins#loggingjobhistoryplugin">LoggingJobHistoryPlugin</a> shows their shape.</p>
<p>These options types are the scheduler's named options, so a configuration section binds onto them:</p>
<pre data-lang="csharp"><code>// A plugin's options are the scheduler's own named options, so a configuration section binds
// onto them like any other. The callback below is applied over whatever the section said.
services.Configure&lt;FileSchedulingOptions&gt;(configuration.GetSection("Quartz:Json"));

services.AddQuartz(q =&gt; q.UseJsonSchedulingConfiguration(x =&gt; x.ScanInterval = TimeSpan.FromMinutes(1)));</code></pre>
<p>Sources apply in this order, the last winning:</p>
<ol>
<li>the flat <code>quartz.plugin.{name}.{property}</code> keys;</li>
<li>values bound onto the options;</li>
<li>the callback passed to the extension method.</li>
</ol>
<p>The callback overrides only the settings it sets. Under <code>AddQuartz("name", …)</code> the options are that scheduler's:
bind them with <code>services.Configure&lt;TOptions&gt;("name", section)</code>.</p>
<h2 id="features">Features</h2>
<h3 id="loggingjobhistoryplugin">LoggingJobHistoryPlugin</h3>
<p>Logs every job execution and execution veto to the configured logging infrastructure.
<code>LoggingTriggerHistoryPlugin</code> does the same for trigger firings, misfires and completions.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseJobHistoryLogging(options =&gt;
    {
        // each message left unset keeps the plugin's own default
        options.JobSuccessMessage = "Job {1}.{0} completed";
    });

    q.UseTriggerHistoryLogging();
});</code></pre>
<p>Both use index-based placeholders. Prefer the structured plugins below unless you have existing message
templates to keep.</p>
<h3 id="structuredloggingjobhistoryplugin">StructuredLoggingJobHistoryPlugin</h3>
<p>The structured alternative to <code>LoggingJobHistoryPlugin</code>. It uses named template parameters (such as <code>{JobName}</code>,
<code>{TriggerGroup}</code>) instead of index-based placeholders, so structured sinks such as Serilog and NLog can use the
output. It also avoids the template cache memory leaks the original plugin can cause.</p>
<p>Parameters are mapped by position: a customized template must keep them in the default order.</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Parameters (in order)</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobToBeFiredMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>JobSuccessMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{Result}</code></td>
</tr>
<tr>
<td><code>JobFailedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{ExceptionMessage}</code></td>
</tr>
<tr>
<td><code>JobWasVetoedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code></td>
</tr>
</tbody></table>
<p><strong>DI configuration:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredJobLogging(options =&gt;
    {
        // Optional; each template left unset keeps the plugin's own default.
        options.JobFailedMessage = "Job {JobGroup}.{JobName} failed: {ExceptionMessage}";
    });
});</code></pre>
<blockquote>
<p><strong>TIP</strong> 
Recommended over <code>LoggingJobHistoryPlugin</code> with structured logging providers (Serilog, NLog, etc.).</p>
</blockquote>
<h3 id="structuredloggingtriggerhistoryplugin">StructuredLoggingTriggerHistoryPlugin</h3>
<p>The structured alternative to <code>LoggingTriggerHistoryPlugin</code>: logs trigger firings, misfires and completions with
named template parameters. Parameters are mapped by position: a customized template must keep them in the default
order.</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Parameters (in order)</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerFiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>TriggerMisfiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code></td>
</tr>
<tr>
<td><code>TriggerCompleteMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{CompletedTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{TriggerInstructionCode}</code></td>
</tr>
</tbody></table>
<p><strong>DI configuration:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredTriggerLogging(options =&gt;
    {
        // Optional; each template left unset keeps the plugin's own default.
        options.TriggerMisfiredMessage = "Trigger {TriggerGroup}.{TriggerName} misfired at {FireTime}";
    });
});</code></pre>
<blockquote>
<p><strong>TIP</strong> 
Recommended over <code>LoggingTriggerHistoryPlugin</code> with structured logging providers (Serilog, NLog, etc.).</p>
</blockquote>
<h3 id="jsonschedulingdataprocessorplugin">JsonSchedulingDataProcessorPlugin</h3>
<p>Loads jobs and triggers from JSON files when the scheduler initializes, and can re-scan the files for changes.
JSON is the maintained scheduling-file format: it gains each new trigger shape, while
<a href="#/quartz-4.x/packages/quartz-plugins#the-xml-trigger-kinds-are-frozen">the XML trigger kinds are frozen</a> at three. Every trigger setting has a
field, including the <a href="#/quartz-4.x/tutorial/node-affinity">preferred node</a>; see
<a href="#/quartz-4.x/configuration/json#common-trigger-fields">Common Trigger Fields</a>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Periodic scanning for file changes is not supported in a clustered environment.</p>
</blockquote>
<p><strong>DI configuration:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseJsonSchedulingConfiguration(x =&gt;
    {
        x.Files.Add("quartz_jobs.json");
        x.ScanInterval = TimeSpan.FromMinutes(1);
        x.FailOnSchedulingError = true;
    });
});</code></pre>
<p>For one file, read once, pass just the file name:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseJsonSchedulingConfiguration("quartz_jobs.json"));</code></pre>
<p>The shorthand adds to <code>Files</code>, so it combines with the callback form and with itself.
<code>UseXmlSchedulingConfiguration</code> has the same pair.</p>
<p>The file format and trigger types are in <a href="#/quartz-4.x/configuration/json">JSON Configuration</a>.</p>
<h3 id="xmlschedulingdataprocessorplugin">XmlSchedulingDataProcessorPlugin</h3>
<p>The XML twin of <code>JsonSchedulingDataProcessorPlugin</code>: loads jobs and triggers from XML files at initialization and
can re-scan them, with the same settings. The format is <a href="#/quartz-4.x/packages/quartz-plugins#the-xml-trigger-kinds-are-frozen">frozen at three trigger kinds</a>.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseXmlSchedulingConfiguration(x =&gt;
    {
        x.Files.Add("~/quartz_jobs.config");
        x.ScanInterval = TimeSpan.FromMinutes(1);
        x.FailOnSchedulingError = true;
    });
});</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Periodic scanning for file changes is not supported in a clustered environment.</p>
</blockquote>
<p>A file that declares the same job or trigger key (name <strong>and</strong> group) twice is rejected, whatever its
<code>&lt;processing-directives&gt;</code>. <code>&lt;overwrite-existing-data&gt;</code> and <code>&lt;ignore-duplicates&gt;</code> govern the file against the
scheduler, not against itself. See <a href="#/quartz-4.x/configuration/json#processingdirectives">ProcessingDirectives</a>; it
applies to both formats.</p>
<h4 id="the-xml-trigger-kinds-are-frozen">The XML trigger kinds are frozen</h4>
<p><code>job_scheduling_data_2_0.xsd</code>, the schema for XML scheduling files, declares three trigger kinds: <code>simple</code>,
<code>cron</code> and <code>calendar-interval</code>. It will not gain a fourth.</p>
<table>
<thead>
<tr>
<th>To schedule</th>
<th>XML</th>
<th>JSON</th>
</tr>
</thead>
<tbody><tr>
<td>a simple, cron or calendar-interval trigger</td>
<td><code>&lt;simple&gt;</code>, <code>&lt;cron&gt;</code>, <code>&lt;calendar-interval&gt;</code></td>
<td><code>Simple</code>, <code>Cron</code>, <code>CalendarInterval</code></td>
</tr>
<tr>
<td>a daily time interval trigger</td>
<td>not expressible, and will not be</td>
<td><code>DailyTimeInterval</code></td>
</tr>
<tr>
<td>a <a href="#/quartz-4.x/tutorial/recurrencetrigger">recurrence trigger</a></td>
<td>not expressible, and will not be</td>
<td><a href="#/quartz-4.x/configuration/json#recurrence-trigger"><code>Recurrence</code></a></td>
</tr>
<tr>
<td>a trigger in an <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a></td>
<td><code>&lt;execution-group&gt;</code></td>
<td><code>ExecutionGroup</code></td>
</tr>
<tr>
<td>a trigger with a <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a></td>
<td><code>&lt;retry-policy&gt;</code></td>
<td><code>RetryPolicy</code></td>
</tr>
<tr>
<td>a trigger with a <a href="#/quartz-4.x/tutorial/node-affinity">preferred node</a></td>
<td><code>&lt;preferred-node&gt;</code></td>
<td><code>PreferredNode</code></td>
</tr>
<tr>
<td>a <a href="#/quartz-4.x/how-tos/job-continuations">continuation</a> (waits for another trigger's firing)</td>
<td><code>&lt;continues-after&gt;</code>, <code>&lt;continuation-condition&gt;</code></td>
<td><code>ContinuesAfter</code>, <code>ContinuationCondition</code></td>
</tr>
<tr>
<td>a trigger with an <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a></td>
<td><code>&lt;overlap-policy&gt;</code></td>
<td><code>OverlapPolicy</code></td>
</tr>
<tr>
<td>a trigger with its <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">own misfire threshold</a></td>
<td><code>&lt;misfire-threshold&gt;</code></td>
<td><code>MisfireThreshold</code></td>
</tr>
<tr>
<td>a trigger with its <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">own job timeout</a>, 4.10</td>
<td><code>&lt;job-timeout&gt;</code></td>
<td><code>JobTimeout</code></td>
</tr>
<tr>
<td>a simple trigger <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a></td>
<td><code>&lt;measure-interval-from-completion&gt;</code> in <code>&lt;simple&gt;</code></td>
<td><code>MeasureIntervalFromCompletion</code> in <code>Simple</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>XML scheduling is not deprecated and is not going away in 4.x.</strong> A <code>quartz_jobs.xml</code> that worked on 3.x
works here.</li>
<li>Write a schedule that needs another trigger kind as JSON. Move an XML schedule to JSON when it needs a shape
the schema cannot express.</li>
</ul>
<p>A new trigger kind needs its own parser, misfire vocabulary and schema branch, so it is added to JSON only.
The bottom four rows are settings on an existing trigger, not new kinds, so XML has an optional element for
each. The first three were added in 4.1 and the continuation in 4.2, all between <code>&lt;calendar-name&gt;</code> and
<code>&lt;job-data-map&gt;</code>. The schema keeps its <code>2.0</code> version and its <code>http://quartznet.sourceforge.net/JobSchedulingData</code>
namespace, and a file written before these elements existed still validates with the same meaning:</p>
<pre data-lang="xml"><code>&lt;trigger&gt;
  &lt;cron&gt;
    &lt;name&gt;nightlyReport&lt;/name&gt;
    &lt;job-name&gt;reportJob&lt;/job-name&gt;
    &lt;calendar-name&gt;holidays&lt;/calendar-name&gt;
    &lt;execution-group&gt;batch&lt;/execution-group&gt;
    &lt;retry-policy&gt;fixed;3;00:00:30&lt;/retry-policy&gt;
    &lt;preferred-node&gt;production-node-1&lt;/preferred-node&gt;
    &lt;continues-after&gt;
      &lt;name&gt;import&lt;/name&gt;
      &lt;group&gt;nightly&lt;/group&gt;
    &lt;/continues-after&gt;
    &lt;continuation-condition&gt;OnFailure|OnCancellation&lt;/continuation-condition&gt;
    &lt;cron-expression&gt;0 0 2 * * ?&lt;/cron-expression&gt;
  &lt;/cron&gt;
&lt;/trigger&gt;</code></pre>
<ul>
<li><strong>Order matters.</strong> The schema is a sequence, so the five elements go where shown above.</li>
<li><code>&lt;preferred-node&gt;</code> takes a scheduler instance id, or <code>*</code> for
<a href="#/quartz-4.x/tutorial/node-affinity#auto-pin-mode">an automatic pin</a>.</li>
<li><code>&lt;retry-policy&gt;</code> takes the policy's stored form, or <code>none</code> to refuse the job type's policy and the
scheduler's default. Leave it out to inherit them.</li>
<li>An unreadable value is refused when the file is read, naming the trigger.</li>
</ul>
<p><code>&lt;continues-after&gt;</code> names a trigger like <code>&lt;delete-trigger&gt;</code> does: a <code>&lt;name&gt;</code> and an optional <code>&lt;group&gt;</code>
(default <code>DEFAULT</code>). The trigger is stored <a href="#/quartz-4.x/how-tos/job-continuations">waiting</a> for that trigger's next
firing instead of being scheduled.</p>
<ul>
<li><code>&lt;continuation-condition&gt;</code> lists the outcomes that release the wait, joined with <code>|</code>. Default: <code>OnSuccess</code>.</li>
<li>The parent is <strong>named, not resolved when the file is read</strong>. It may be declared later in the same file (the
file's triggers are stored parent first) or already be in the store.</li>
<li>A parent in neither place is refused when the file is scheduled, with <code>ObjectDoesNotExistException</code>.</li>
<li>An unknown outcome, or a condition without <code>&lt;continues-after&gt;</code>, is refused when the file is read.</li>
</ul>
<h3 id="jobinterruptmonitorplugin-—-retired">JobInterruptMonitorPlugin — retired</h3>
<p><code>JobInterruptMonitorPlugin</code> was removed in 4.0. Use
<a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out"><code>AddJobTimeout(…)</code></a> in the core <code>Quartz</code> package, a
middleware that needs no <code>JobDataMap</code> keys:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // every job gets five minutes, unless it says otherwise
    q.AddJobTimeout(TimeSpan.FromMinutes(5));

    // or: no scheduler-wide budget, and only the jobs and triggers that carry one are bounded
    q.AddJobTimeout();
});</code></pre>
<p>A job sets its own budget with an attribute, like <code>[DisallowConcurrentExecution]</code>:</p>
<pre data-lang="csharp"><code>// Thirty seconds for this job, whatever the scheduler's default is.
[JobTimeout("00:00:30")]
public sealed class ReportJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Forward the token: a job that never looks at it cannot be stopped by anything, and is simply
        // reported as having timed out once it finally returns.
        await Task.Delay(TimeSpan.FromSeconds(1), cancellationToken);
    }
}

// No timeout at all, whatever the scheduler's default is.
[JobTimeout("00:00:00")]
public sealed class NightlyRebuildJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<p>A budget kept as data, which the plugin read from the job's or the trigger's <code>"MaxRunTime"</code>, is
<code>.WithJobTimeout(TimeSpan.FromSeconds(5))</code> on the job or the trigger from 4.10, or a trigger's <code>JobTimeout</code> and
<code>&lt;job-timeout&gt;</code> in a scheduling file.</p>
<p>The plugin's <code>JobDataMap</code> keys, <code>"AutoInterruptable"</code> and <code>"MaxRunTime"</code>, are now ignored; delete them from job
and trigger data. See the <a href="#/quartz-4.x/migration-guide">migration guide</a> for before and after, and
<a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">Job Execution Middleware</a> for what a timeout does to
the trigger.</p>
<h3 id="shutdownhookplugin-—-retired">ShutdownHookPlugin — retired</h3>
<p><code>ShutdownHookPlugin</code>, <code>UseShutdownHook</code> and <code>ShutdownHookOptions</code> were removed in 4.0. The plugin's
<code>async void</code> handler on <code>AppDomain.CurrentDomain.ProcessExit</code> was never awaited, so the process could exit
mid-<code>Shutdown</code>.</p>
<p>Under a host, <a href="#/quartz-4.x/packages/hosted-services-integration">the hosted service</a> stops every registered scheduler as part of
the application's shutdown, awaited. <code>QuartzHostedServiceOptions.WaitForJobsToComplete</code> replaces <code>CleanShutdown</code>:</p>
<pre data-lang="csharp"><code>services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>Without a host, shut the scheduler down on the application's own exit path (the end of <code>Main</code>, a <code>Ctrl+C</code>
handler, a scope's disposal), where the shutdown can be awaited:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create().Build();
IScheduler scheduler = await schedulerFactory.GetScheduler();
await scheduler.Start();

// ... the application runs ...

await scheduler.Shutdown(waitForJobsToComplete: true);</code></pre>
<h2 id="adding-a-plugin">Adding a plugin</h2>
<p><code>AddPlugin</code> has the same three shapes as listener registration: the container builds the plugin, you build it,
or it takes options you configure.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // the container constructs it, so it gets constructor injection
    q.AddPlugin&lt;MyPlugin&gt;();

    // you construct it
    q.AddPlugin(provider =&gt; new MyPlugin(provider.GetRequiredService&lt;IMyPluginDependency&gt;()));

    // it takes an IOptions&lt;MyPluginOptions&gt; of its own
    q.AddPlugin&lt;MyPlugin, MyPluginOptions&gt;(options =&gt; options.SomeSetting = "value");
});</code></pre>
<p>Every shape takes an optional name as its last argument:</p>
<pre data-lang="csharp"><code>q.AddPlugin&lt;MyPlugin&gt;("myPlugin");
q.AddPlugin(provider =&gt; new MyPlugin(), "myPlugin");
q.AddPlugin&lt;MyPlugin, MyPluginOptions&gt;(options =&gt; options.SomeSetting = "value", "myPlugin");</code></pre>
<ul>
<li>The name is how the scheduler refers to the plugin. Some plugins derive persisted job and trigger keys from
it, so keep it stable across deployments.</li>
<li>A <code>quartz.plugin.{name}.*</code> key configures the plugin with that name, so a plugin added in code can be
configured from a file.</li>
<li>Default: the plugin's type name. The shipped plugins use short names (<code>xml</code>, <code>json</code>, <code>jobHistory</code>, …).</li>
</ul>
<p>Options of the third shape belong to the scheduler they were added to, so two schedulers can add the same plugin
with the same options type and different values. They are named options under the scheduler's name: a plugin on
<code>services.AddQuartz("reporting", …)</code> is also configured by <code>services.Configure&lt;MyPluginOptions&gt;("reporting", …)</code>.
A plain <code>services.Configure&lt;MyPluginOptions&gt;(…)</code> configures the default scheduler's.</p>
<table>
<thead>
<tr>
<th>Inject</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td><code>IOptions&lt;MyPluginOptions&gt;</code></td>
<td>A fixed value</td>
</tr>
<tr>
<td><code>IOptionsMonitor&lt;MyPluginOptions&gt;</code></td>
<td>Following a reloading configuration source</td>
</tr>
</tbody></table>
<p>On <code>IOptionsMonitor</code>, <code>CurrentValue</code> is your scheduler's instance, <code>Get(name)</code> is the named one, and <code>OnChange</code>
fires for your scheduler's options only.</p>
<h2 id="authoring-plugin-configuration-extensions">Authoring plugin configuration extensions</h2>
<p><code>ISchedulerPlugin</code> has three members; only <code>Initialize</code> is required. <code>Start</code> and <code>Shutdown</code> default to doing
nothing, for a plugin that does all its work at initialization (attaching a listener, registering a resolver).
Implement them for work that needs a running scheduler, or resources to release on stop.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Called</th>
</tr>
</thead>
<tbody><tr>
<td><code>Initialize</code></td>
<td>Once, as the scheduler is built</td>
</tr>
<tr>
<td><code>Start</code></td>
<td>On the first start, after the store's start-up, in the order the plugins were added. <strong>Again after it threw</strong>, by the next start; the plugins before it are not started again (4.11)</td>
</tr>
<tr>
<td><code>Shutdown</code></td>
<td>Once, on every plugin, whether its <code>Start</code> completed, threw or never ran. After a <code>Start</code> in progress has returned, unless it outlasts the shutdown's token</td>
</tr>
</tbody></table>
<p>A <code>Start</code> that throws must leave nothing a second call would duplicate, such as a second timer or a job
scheduled under a second name, or release it before it throws. A shutdown cancels <code>Start</code>'s token and waits
for it to return, within the shutdown's own token.</p>
<p>Give your plugin an extension method on <code>IQuartzBuilder</code>, like the built-in ones: take an options object, apply
it to the plugin, and register the plugin under its conventional name.</p>
<pre data-lang="csharp"><code>public static class MyPluginConfigurationExtensions
{
    public static IQuartzBuilder UseMyPlugin(
        this IQuartzBuilder builder,
        Action&lt;MyPluginOptions&gt;? configure = null)
    {
        ArgumentNullException.ThrowIfNull(builder);

        var options = new MyPluginOptions();
        configure?.Invoke(options);

        // companion services your plugin needs injected
        builder.Services.TryAddSingleton&lt;IMyPluginDependency, MyPluginDependency&gt;();

        return builder.AddPlugin&lt;MyPlugin&gt;(
            provider =&gt;
            {
                var plugin = ActivatorUtilities.CreateInstance&lt;MyPlugin&gt;(provider);
                plugin.SomeSetting = options.SomeSetting;
                return plugin;
            },
            name: "myPlugin");
    }
}

public sealed class MyPluginOptions
{
    public string? SomeSetting { get; set; }
}</code></pre>
<p>It works wherever an <code>IQuartzBuilder</code> does, in both configuration styles:</p>
<pre data-lang="csharp"><code>// under a host
services.AddQuartz(q =&gt; q.UseMyPlugin(options =&gt; options.SomeSetting = "value"));

// standalone, without an application container — the same callback, a different receiver
IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q.UseMyPlugin(options =&gt; options.SomeSetting = "value"))
    .BuildScheduler();</code></pre>
<p>This extension and a <code>quartz.plugin.myPlugin.someSetting</code> key configure the same plugin instance, because they
use the same name. The properties are applied to the registered plugin; no second copy is built.</p>
`
})
