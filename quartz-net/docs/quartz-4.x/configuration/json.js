// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/configuration/json", {
  ko: `<p><code>appsettings.json</code>은 평면 속성 키 대신 배열 된 JSON과 같은 스케줄러 설정을 모두 보유 할 수 있으며, 작업 및 트리거 정의.</p>
<blockquote>
<p><strong>TIP</strong> JSON 구성은 코어 Quartz 패키지에 있습니다. 구성 참조 목록은 모든 옵션입니다. <a href="#/quartz-4.x/configuration/reference">↗ 설정 레퍼런스</a></p>
</blockquote>
<h2 id="hierarchical-properties">Hierarchical Properties</h2>
<p><code>"quartz.threadPool.maxConcurrency": "10"</code>과 같은 플랫 키 대신 설정 둥지 :</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": {
      "InstanceName": "My Scheduler",
      "InstanceId": "AUTO"
    },
    "ThreadPool": {
      "MaxConcurrency": 10
    },
    "JobStore": {
      "Type": "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
      "DataSource": "default",
      "TablePrefix": "QRTZ_"
    },
    "DataSource": {
      "default": {
        "Provider": "SqlServer",
        "ConnectionString": "Server=localhost;Database=quartznet"
      }
    },
    "Plugin": {
      "jobHistory": {
        "Type": "Quartz.Plugins.History.LoggingJobHistoryPlugin, Quartz.Plugins"
      }
    },
    "Serializer": {
      "Type": "stj"
    }
  }
}</code></pre>
<p><code>PublishTrimmed</code> 또는 <code>PublishAot</code>에서 <code>Serializer:Type</code> = <code>stj</code>가 작동을 유지하고 <code>JobStore:Type</code> naming Quartz의 메모리 저장소를 사용합니다. <code>JobStore:Type</code>는 위와 같이 persistent 저장소를 이름을 붙이고, 트리밍된 게시는 코드에서 구성합니다 — <code>UsePersistentStore(s =&gt; s.UseSqlServer(SqlClientFactory.Instance, connectionString))</code>, 자료 소스 <code>Provider</code>는 드라이버 이름이기 때문에 — 그 후에 그것을 제외하고 열쇠를 받아들입니다. <code>Plugin:&lt;name&gt;:Type</code>은 거부되며 플러그인은 <code>UseJobHistoryLogging()</code> 또는 <code>AddPlugin&lt;T&gt;()</code>과 함께 코드에 추가됩니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">기능 스위치</a>를 보십시오.</p>
<h3 id="mapping-rules">Mapping Rules</h3>
<p>JSON 경로를 점으로 구분한 키로 펼치면서 각 구간의 <code>PascalCase</code>를 <code>camelCase</code>로 변환합니다. 직접 지정하는 데이터 원본 이름, <code>DbProvider</code>, <code>Context:Key</code> 이름과 실행 제한 키의 대소문자는 유지합니다. 실행 제한 키의 구간은 :로 다시 연결합니다. XML 플러그인은 플러그인 이름으로 저장할 작업의 이름을 정하므로 플러그인 이름에는 계속 <code>camelCase</code>를 적용합니다.</p>
<table>
<thead>
<tr>
<th>JSON Path</th>
<th>Flat Property Key</th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler:InstanceName</code></td>
<td><code>quartz.scheduler.instanceName</code></td>
</tr>
<tr>
<td><code>ThreadPool:MaxConcurrency</code></td>
<td><code>quartz.threadPool.maxConcurrency</code></td>
</tr>
<tr>
<td><code>DataSource:default:Provider</code></td>
<td><code>quartz.dataSource.default.provider</code></td>
</tr>
<tr>
<td><code>DataSource:MyDS:Provider</code></td>
<td><code>quartz.dataSource.MyDS.provider</code></td>
</tr>
<tr>
<td><code>Plugin:jobHistory:Type</code></td>
<td><code>quartz.plugin.jobHistory.type</code></td>
</tr>
<tr>
<td><code>ExecutionLimit:Reports</code></td>
<td><code>quartz.executionLimit.Reports</code></td>
</tr>
<tr>
<td><code>ClusterExecutionLimit:tenant:*</code></td>
<td><code>quartz.clusterExecutionLimit.tenant:*</code></td>
</tr>
</tbody></table>
<h3 id="usage-with-di">DI와 함께 사용</h3>
<pre data-lang="csharp"><code>services.AddQuartz(Configuration.GetSection("Quartz"), q =&gt;
{
    // Additional code-based configuration still works alongside JSON
    q.AddJob&lt;MyJob&gt;(j =&gt; j.WithIdentity("codeJob").StoreDurably());
});</code></pre>
<h3 id="usage-without-di">DI없이 사용</h3>
<p><code>QuartzSchedulerBuilder</code>은 동일한 섹션을 읽습니다. <code>IConfiguration</code>를 손으로 잡고 Typed 옵션을 바인딩하고 <code>AddQuartz</code>과 같은 평면 키를 번역합니다.</p>
<pre data-lang="csharp"><code>ISchedulerFactory factory = QuartzSchedulerBuilder.Create()
    .UseConfiguration(Configuration.GetSection("Quartz"))
    .Build();</code></pre>
<p><code>NameValueCollection</code>을 사용하면 (특성 파일에서 환경 변수)가 <code>UseProperties(properties)</code>를 통해 이동합니다.</p>
<h3 id="backward-compatibility">백워드 호환성</h3>
<p>플랫 속성 키는 여전히 작동, 그리고 두 스타일은 한 부분에서 혼합 될 수 있습니다:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.scheduler.instanceId": "AUTO",
    "ThreadPool": {
      "MaxConcurrency": 10
    }
  }
}</code></pre>
<h2 id="json-scheduling-data">JSON Scheduling Data</h2>
<p>작업과 트리거는 <code>Schedule</code> 이하 섹션의 밑에 <code>appsettings.json</code>에서 선언될 수 있습니다:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": {
      "InstanceName": "My Scheduler"
    },
    "Schedule": {
      "Jobs": [
        {
          "Name": "sampleJob",
          "Group": "sampleGroup",
          "JobType": "MyApp.Jobs.SampleJob, MyApp",
          "Description": "A sample job",
          "Durable": true,
          "Recover": false,
          "JobDataMap": {
            "connectionString": "Server=localhost",
            "retryCount": "3"
          }
        }
      ],
      "Triggers": [
        {
          "Name": "cronTrigger",
          "JobName": "sampleJob",
          "JobGroup": "sampleGroup",
          "Description": "Fires every 10 seconds",
          "Cron": {
            "Expression": "0/10 * * * * ?",
            "TimeZone": "UTC"
          }
        }
      ]
    }
  }
}</code></pre>
<h3 id="trigger-types">트리거 유형</h3>
<p>각 트리거는 정확히 하나의 일정 객체 — <code>Simple</code>, <code>Cron</code>, <code>CalendarInterval</code>, <code>DailyTimeInterval</code> 또는 <code>Recurrence</code> — 그리고 그 객체는 트리거 유형을 결정합니다.</p>
<h4 id="simple-trigger">간단한 트리거</h4>
<pre data-lang="json"><code>{
  "Name": "simpleTrigger",
  "JobName": "myJob",
  "Simple": {
    "RepeatCount": -1,
    "Interval": "00:00:10",
    "MisfireInstruction": "SmartPolicy"
  }
}</code></pre>
<ul>
<li><code>RepeatCount</code>: 얼마나 많은 시간 반복; 무한한, <code>0</code>를 위한 <code>-1</code>는 한 번 불에 던집니다.</li>
<li><code>Interval</code>: <code>TimeSpan</code> 문자열, 예를 들어 <code>"00:00:10"</code> 10 초, <code>"01:00:00"</code> 1 시간.</li>
<li><code>MeasureIntervalFromCompletion</code> (4.7): <code>true</code>는 이전의 완료 후 간격을 실행합니다. Omitted: <code>false</code>, 고정 속도. 완료에서 측정 참조하십시오. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></li>
</ul>
<h4 id="cron-trigger">Cron Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "cronTrigger",
  "JobName": "myJob",
  "Cron": {
    "Expression": "0/30 * * * * ?",
    "TimeZone": "America/New_York",
    "MisfireInstruction": "DoNothing"
  }
}</code></pre>
<h4 id="calendar-interval-trigger">캘린더 간격 트리거</h4>
<pre data-lang="json"><code>{
  "Name": "calendarTrigger",
  "JobName": "myJob",
  "CalendarInterval": {
    "RepeatInterval": 1,
    "RepeatIntervalUnit": "Day",
    "MisfireInstruction": "SmartPolicy"
  }
}</code></pre>
<p><code>RepeatIntervalUnit</code> 값: <code>Second</code>, <code>Minute</code>, <code>Hour</code>, <code>Day</code>, <code>Week</code>, <code>Month</code>, <code>Year</code>.</p>
<h4 id="daily-time-interval-trigger">Daily Time Interval Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "businessHoursTrigger",
  "JobName": "myJob",
  "DailyTimeInterval": {
    "RepeatInterval": 15,
    "RepeatIntervalUnit": "Minute",
    "RepeatCount": -1,
    "StartTimeOfDay": "08:00:00",
    "EndTimeOfDay": "17:00:00",
    "DaysOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "TimeZone": "America/Chicago"
  }
}</code></pre>
<h4 id="recurrence-trigger">Recurrence Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "recurrenceTrigger",
  "JobName": "myJob",
  "StartTime": "2026-01-05T09:00:00Z",
  "Recurrence": {
    "Rule": "FREQ=WEEKLY;INTERVAL=2;BYDAY=MO",
    "TimeZone": "America/New_York",
    "MisfireInstruction": "DoNothing"
  }
}</code></pre>
<ul>
<li><code>Rule</code>: RFC 5545 재발행 규칙, 요구. 재발견을 보십시오. <a href="#/quartz-4.x/tutorial/recurrencetrigger">↗ 반복 규칙 트리거</a></li>
<li><code>TimeZone</code>: 영역 규칙의 일 및 시간은 읽습니다. 스케줄러의 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">DefaultTimeZone</a>, 설정하지 않는 기계의 로컬 영역으로 기본값은 일정이 실행되는 것과 같은 것을 의미해야 할 경우, 이렇게 이름입니다.</li>
<li><code>MisfireInstruction</code>: <code>SmartPolicy</code> (기본값), <code>FireOnceNow</code>, <code>DoNothing</code> 또는 <code>IgnoreMisfirePolicy</code>.</li>
</ul>
<p>트리거의 <code>StartTime</code>는 규칙을, <code>DTSTART</code>로 iCalendar에서 합니다: <code>FREQ=WEEKLY;INTERVAL=2</code>는 시작 시간에서 계산된 각 두번째 주입니다. <code>StartTime</code>이 없다면 앵커는 스케줄러가 선언을 읽습니다. 파는 것은 거부되지 않는 규칙, 의 이름을 낸, 파일이 읽을 때.</p>
<blockquote>
<p><strong>TIP</strong> 이 트리거는 JSON 전용입니다. XML 형식은 세 트리거 종류에 얼어지고 <code>&lt;recurrence&gt;</code> 요소를 얻지 않습니다. JSON 또는 코드의 재발적 규칙을 선언합니다. <a href="#/quartz-4.x/packages/quartz-plugins#the-xml-trigger-kinds-are-frozen">↗ XML 트리거 종류가 얼어붙습니다</a></p>
</blockquote>
<h3 id="switching-a-trigger-off">트리거를 차단하는 것</h3>
<p>4.7에서 <code>-</code>의 일정 문자열은 트리거를 해제합니다. <code>Cron.Expression</code>, <code>Simple.Interval</code> 또는 <code>Recurrence.Rule</code>. <code>Quartz__Schedule__Triggers__0__Cron__Expression=-</code>와 같은 환경 변수는 파일을 편집하지 않고 한 트리거를 끕니다.</p>
<pre data-lang="json"><code>{
  "Name": "nightlyReport",
  "JobName": "reportJob",
  "Cron": { "Expression": "-" }
}</code></pre>
<ul>
<li>트리거는 예정되지 않으며 <code>Name</code>, <code>Group</code>, <code>JobName</code> 및 <code>JobGroup</code>를 읽는 것은 다른 것은 없습니다.</li>
<li>의 주요 아래 서점은 시작에 공개되지 않습니다.</li>
<li>각 스위블 오프 트리거는 한 번 시작으로 <code>4032</code> (Information)을 기록하여 설정의 경로를 명명합니다.</li>
<li>비 내구성 작업은 항상 마지막 트리거로 삭제됩니다. 모든 트리거가 꺼지지 않는 한.</li>
<li>빈 또는 비할 수없는 일정 문자열은 여전히 거부됩니다.</li>
</ul>
<h3 id="common-trigger-fields">Common Trigger Fields</h3>
<table>
<thead>
<tr>
<th>필드</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td>트리거 이름 (필수)</td>
</tr>
<tr>
<td><code>Group</code></td>
<td>Trigger 그룹 (디폴트에서 DEFAULT)</td>
</tr>
<tr>
<td><code>JobName</code></td>
<td>Associated job name (required)</td>
</tr>
<tr>
<td><code>JobGroup</code></td>
<td>준공 작업 그룹 (DEFAULT에 대한 기본)</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>Trigger 묘사</td>
</tr>
<tr>
<td><code>Priority</code></td>
<td>Trigger 우선 순위 (integer)</td>
</tr>
<tr>
<td><code>CalendarName</code></td>
<td>적용 할 캘린더</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>트리거의 실행 그룹 <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></td>
</tr>
<tr>
<td><code>RetryPolicy</code></td>
<td>저장 된 형태로 트리거의 재부 정책, 예를 들어 <code>fixed;3;00:00:30</code> <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></td>
</tr>
<tr>
<td><code>PreferredNode</code></td>
<td>클러스터 노드는 트리거를 선호합니다. 스케줄러 인스턴스 ID 또는 <code>"*"</code>는 노드가 먼저 실행을 붙입니다. Omitted: unpinned <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a></td>
</tr>
<tr>
<td><code>ContinuesAfter</code></td>
<td>트리거는 <code>Name</code>/<code>Group</code> 쌍으로, 이 것을 기다립니다. Omitted: 자신의 일정에 불 <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></td>
</tr>
<tr>
<td><code>ContinuationCondition</code></td>
<td><code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancellation</code>, <code>OnVeto</code> 또는 <code>OnAnyOutcome</code>가 기다린 것을 <code>|</code>과 결합한 것을 의미합니다. Omitted: <code>OnSuccess</code></td>
</tr>
<tr>
<td><code>OverlapPolicy</code></td>
<td>실행가 마지막 한 실행 동안 발생하면 어떤 일이 발생: <code>Skip</code>, <code>BufferOne</code>, <code>CancelPrevious</code>, <code>AllowAll</code> 또는 <code>Default</code>- 오버랩 정책. 오므라이스: <code>Default</code> <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></td>
</tr>
<tr>
<td><code>MisfireThreshold</code></td>
<td>트리거가 <code>TimeSpan</code> : <code>"00:15:00"</code> - 자체 임계값으로 인해 실행을 피할 수 있습니다. Omitted : 저장소의. 4.6 <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></td>
</tr>
<tr>
<td><code>JobTimeout</code></td>
<td>작업을 중단하기 전까지 허용할 시간을 <code>TimeSpan</code>으로 설정합니다. 예를 들어 <code>"00:10:00"</code>은 10분, <code>"00:00:00"</code>은 제한 없음입니다. <code>AddJobTimeout</code>을 호출하면 해당 실행의 제한 시간을 적용합니다. 생략하면 작업 설정, 작업 타입의 <code>[JobTimeout]</code>, 스케줄러 기본값 순으로 적용합니다. 숫자만 입력하면 거부됩니다. 4.10부터 지원합니다. <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></td>
</tr>
<tr>
<td><code>ExistingTriggerHandling</code></td>
<td>트리거가 이미 저장 될 때 어떤 시작이: <code>Keep</code>는 그것이 그대로 잎, <code>Replace</code>는이 하나가 그것을 저장 — 연산자가 변경되는 것을 유지. Omitted 또는 <code>Default</code>: <code>Scheduling:ExistingTriggers</code>. <code>Schedule</code> 섹션 만: 독립 파일 무시. 4.11 <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">↗ 연산자가 변경되는 것을 계속</a></td>
</tr>
<tr>
<td><code>StartTime</code></td>
<td>ISO 8601 시작 시간 (예 : <code>"2024-01-01T00:00:00Z"</code>)</td>
</tr>
<tr>
<td><code>StartTimeSecondsInFuture</code></td>
<td>지금 초로 시작하십시오 (<code>StartTime</code>)와 함께 전적으로 독점적으로</td>
</tr>
<tr>
<td><code>EndTime</code></td>
<td>ISO 8601 엔드 타임</td>
</tr>
<tr>
<td><code>JobDataMap</code></td>
<td>트리거의 데이터 맵에 대한 키 값 쌍</td>
</tr>
</tbody></table>
<p><code>PreferredNode</code>은 배포, 일정이 아닙니다. 파일 핀을 노드에 트리거를 읽는 모든 기계가 이름을 붙입니다.</p>
<pre data-lang="json"><code>{
  "Name": "nightlyReport",
  "JobName": "reportJob",
  "PreferredNode": "production-node-1",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 값은 스케줄러 인스턴스 id와 일치해야 합니다. 핀은 데이터베이스의 콜레이션과 SQL과 비교되므로, 케이스에 다른 노드는 케이스에 민감한 데이터베이스에 있습니다. 무시되지 않은 노드에 핀: 노드가 다시 살고 있을 때까지 트리거를 불이 켜집니다. <code>"*"</code> 이름은 노드가 아닙니다. 트리거가 주장하는 첫 번째 노드는 노드가 검사를 중지하면 핀이 출시됩니다.</p>
</blockquote>
<p>XML 형식에서 필드는 <code>&lt;preferred-node&gt;</code>입니다.</p>
<h3 id="waiting-for-another-trigger">다른 트리거를 기대합니다</h3>
<p><code>ContinuesAfter</code>는 <code>Name</code> 및 옵션 <code>Group</code> (기본 <code>DEFAULT</code>)에 의해 트리거 이름을 삭제 명령으로합니다. 트리거는 대기를 선언하고, 예정되지 않습니다 : <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></p>
<pre data-lang="json"><code>{
  "Name": "reconcile",
  "Group": "nightly",
  "JobName": "reconcileJob",
  "ContinuesAfter": { "Name": "import", "Group": "nightly" },
  "ContinuationCondition": "OnFailure|OnCancellation",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<ul>
<li>부모는 파일을 예약 할 때 볼 수 있습니다, 읽지 마십시오. 같은 파일 (파일의 트리거가 저장 된 부모 먼저)에 나중에 선언 될 수 있습니다. 또는 이미 저장소에 있습니다.</li>
<li>파일이 예정될 때 부모는, <code>ObjectDoesNotExistException</code>과 함께 거부되지 않습니다.</li>
<li><code>ContinuesAfter</code>없이 <code>ContinuationCondition</code>을 알 수없는 결과, 파일이 읽을 때 거부됩니다, 트리거를 naming.</li>
</ul>
<p>XML 형식에서 쌍은 <code>&lt;continues-after&gt;</code> 및 <code>&lt;continuation-condition&gt;</code>입니다.</p>
<h2 id="multiple-named-schedulers">여러 Named Schedulers</h2>
<p><code>Schedulers</code> 하위 섹션의 각 어린이는 이름의 스케줄러로 등록됩니다.</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Schedulers": {
      "Primary": {
        "Scheduler": {
          "InstanceId": "AUTO"
        },
        "ThreadPool": {
          "MaxConcurrency": 10
        },
        "Schedule": {
          "Jobs": [
            {
              "Name": "primaryJob",
              "JobType": "MyApp.Jobs.PrimaryJob, MyApp",
              "Durable": true
            }
          ],
          "Triggers": [
            {
              "Name": "primaryTrigger",
              "JobName": "primaryJob",
              "Cron": { "Expression": "0/10 * * * * ?" }
            }
          ]
        }
      },
      "Secondary": {
        "ThreadPool": {
          "MaxConcurrency": 5
        }
      }
    }
  }
}</code></pre>
<pre data-lang="csharp"><code>// Registers "Primary" and "Secondary" named schedulers automatically
services.AddQuartz(Configuration.GetSection("Quartz"));
services.AddQuartzHostedService();</code></pre>
<p>각 명명 섹션은 <code>Jobs</code>/<code>Triggers</code>와 동일한 속성, <code>Schedule</code> 하위 섹션 및 코드 기반 오버라이드를 지원합니다.</p>
<p>명시적으로 한 명명 된 스케줄러를 등록하려면 자신의 섹션 또는 루트 Quartz 섹션을 통과하십시오. 루트를 부여하면, 과부하가 <code>Schedulers:{name}</code> 자체를 찾습니다.</p>
<pre data-lang="csharp"><code>// Both lines are equivalent
services.AddQuartz("Primary", Configuration.GetSection("Quartz"));
services.AddQuartz("Primary", Configuration.GetSection("Quartz:Schedulers:Primary"));</code></pre>
<blockquote class="warn">
<p><code>Schedulers</code> 하위 섹션을 잃는 것은 최상위 스케줄러 구성 (<code>Scheduler</code>, <code>ThreadPool</code>, ...) 또는 최고 수준의 <code>Schedule</code> / <code>Scheduling</code> 섹션과 결합 할 수 없습니다. 일치 <code>Schedulers:{name}</code> 항목 아래를 이동합니다.</p>
</blockquote>
<h2 id="standalone-json-files-quartz-jobs-json">독립 JSON 파일(quartz_jobs.json)</h2>
<p>파일 기반 스케줄링을 위한 핫 리로드, <code>JsonSchedulingDataProcessorPlugin</code>을 <code>Quartz.Plugins</code> 패키지에서 사용 — Quartz 플러그인을 참조하십시오. <a href="#/quartz-4.x/packages/quartz-plugins">↗ 플러그인</a></p>
<p>독립 파일은 <code>Jobs</code>과 <code>Triggers</code> 형식을 <code>Schedule</code> 섹션으로 사용하여 선택 <code>PreProcessingCommands</code> 및 <code>ProcessingDirectives</code>를 가진 봉투를 사용합니다.</p>
<pre data-lang="json"><code>{
  "PreProcessingCommands": {
    "DeleteJobsInGroup": ["obsoleteGroup"],
    "DeleteTriggersInGroup": ["oldTriggerGroup"],
    "DeleteJobs": [
      { "Name": "oldJob", "Group": "DEFAULT" }
    ],
    "DeleteTriggers": [
      { "Name": "oldTrigger" }
    ]
  },
  "ProcessingDirectives": {
    "OverwriteExistingData": true,
    "IgnoreDuplicates": false,
    "ScheduleTriggerRelativeToReplacedTrigger": false
  },
  "Schedule": {
    "Jobs": [
      {
        "Name": "myJob",
        "JobType": "MyApp.Jobs.MyJob, MyApp",
        "Durable": true
      }
    ],
    "Triggers": [
      {
        "Name": "myTrigger",
        "JobName": "myJob",
        "Cron": {
          "Expression": "0/30 * * * * ?"
        }
      }
    ]
  }
}</code></pre>
<h3 id="preprocessingcommands">PreProcessingCommands</h3>
<p>스케줄링 전에 실행. 모든 필드는 선택 사항입니다:</p>
<table>
<thead>
<tr>
<th>필드</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>DeleteJobsInGroup</code></td>
<td>그룹 이름의 배열. <code>"*"</code>은 모든 그룹에서 작업을 삭제합니다.</td>
</tr>
<tr>
<td><code>DeleteTriggersInGroup</code></td>
<td>그룹 이름의 배열. <code>"*"</code>는 모든 그룹에 트리거를 삭제합니다.</td>
</tr>
<tr>
<td><code>DeleteJobs</code></td>
<td><code>{ "Name": "...", "Group": "..." }</code> 객체의 배열. 그룹은 선택 사항입니다.</td>
</tr>
<tr>
<td><code>DeleteTriggers</code></td>
<td><code>{ "Name": "...", "Group": "..." }</code> 객체의 배열. 그룹은 선택 사항입니다.</td>
</tr>
</tbody></table>
<p>이 파일은 삭제 된 파일입니다. 파일을 읽습니다. 파일을 더 이상 선언하지 않도록하려면 <a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares">PruneUndeclaredInGroups</a>과 그룹을 소유하십시오. 작업 및 선언 된대로 start-up count에 파일로드를 트리거하십시오.</p>
<h3 id="processingdirectives">ProcessingDirectives</h3>
<table>
<thead>
<tr>
<th>필드</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>OverwriteExistingData</code></td>
<td><code>true</code></td>
<td>동일한 정체성을 가진 기존 작업/트레이더를 대체하십시오; 대체된 트리거는 그것의 주 상태를 지킵니다. 기본은 파일이 <code>IgnoreDuplicates</code>를 나르지 않는 경우에만 적용합니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></td>
</tr>
<tr>
<td><code>IgnoreDuplicates</code></td>
<td><code>false</code></td>
<td>실패 대신 중복을 건너 뛰기. 이 파일과 <code>OverwriteExistingData</code>은 과잉을 해제합니다.</td>
</tr>
<tr>
<td><code>ScheduleTriggerRelativeToReplacedTrigger</code></td>
<td><code>false</code></td>
<td>이전 트리거의 마지막 실행 시간에서 교체 트리거.</td>
</tr>
</tbody></table>
<p>파일은 자체 지침 만 읽습니다. <code>Quartz:Scheduling</code>, <code>ExistingTriggers</code> 포함, 도달하지 않습니다.</p>
<blockquote class="warn">
<p>파일에서 한 키 두 번 선언하는 것은 오류입니다. 지시는 파일이 스케줄러에 다시울 수 있는지 설명합니다. 그 중 하나는 작업 또는 트리거 키 (이름 및 그룹)에 대한 오류를 억제 한 파일에서 두 번 선언 :</p>
<pre data-lang="text"><code>Trigger 'DEFAULT.myTrigger' is defined more than once in the scheduling data.</code></pre>
<p>XML 형식의 <code>&lt;overwrite-existing-data&gt;</code> 및 <code>&lt;ignore-duplicates&gt;</code>에 대한 동일한 보유. <code>Quartz.NET</code> 4 전에, 마지막 정의는 <code>Debug</code>에서만 기록.</p>
</blockquote>
<h2 id="when-a-file-is-wrong">파일이 잘못되었을 때</h2>
<p><a href="#/quartz-4.x/packages/quartz-plugins#configuration">FileSchedulingOptions</a>의 두 가지 설정은 나쁜 파일이 무엇인지 결정합니다. 아래 모든 것은 XML 형식으로도 적용됩니다.</p>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>기본값</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td><code>FailOnFileNotFound</code></td>
<td><strong><code>true</code></strong></td>
<td><code>SchedulerException</code> naming과 함께 스케줄러를 구축하지 않는 이름의 파일. <code>false</code>는 로그를 기록하고 선택적 오버레이 파일을 위해 그것을 건너 뛰고 있습니다.</td>
</tr>
<tr>
<td><code>FailOnSchedulingError</code></td>
<td><strong><code>false</code></strong></td>
<td>존재하지 않는 파일이지만 잘못은 로그되고 보고; <code>true</code>는 이렇게 배포 중지합니다.</td>
</tr>
</tbody></table>
<p>누락된 파일 오류:</p>
<pre data-lang="text"><code>File named 'quartz_jobs.json' does not exist.</code></pre>
<p>거기에있는 파일이 잘못되어 있습니다. - 두 개의 일정 블록이있는 트리거 인 JSON을 변형시킨, <code>JobType</code>은로드되지 않습니다. 키는 두 번 선언했습니다. 플러그인은 <code>SchedulerException</code> naming 파일에 그것을 감싸고 <code>SchedulerError</code>를 통해 모든 등록 <code>ISchedulerListener</code>에 전달합니다. <code>FailOnSchedulingError</code>가 <code>true</code>이 아닌, 스케줄러는 그 파일이 일정하지 않고 시작합니다.</p>
<p><strong>당신이 얻는 어떤 예외:</strong></p>
<ul>
<li><code>Quartz.SchedulingDataValidationException</code>, <code>SchedulerException</code>, 모든 위반을 발견: <code>ValidationExceptions</code>는 목록이며, <code>Message</code>는 라인 당 하나의 메시지가 있습니다. 문서는 스키마에 대해 검사하고, 복제 키에 대한, 그것은 어떤 적용하기 전에, 그래서 세 실수는 세 가지를보고.</li>
<li>다른 것들 - <code>JobType</code>는로드되지 않습니다, 트리거없이 비 위험한 작업 - 그것이 발생하는 일반 <code>SchedulerException</code>, 실패 한 것들을 naming.</li>
</ul>
<p>파일이 저장에 대한 거래가 아닙니다. <code>PreProcessingCommands</code>은 작업이 저장되어 있으며 여러 작업이 한 번에 적용됩니다.</p>
`,
  en: `<p><code>appsettings.json</code> can hold both scheduler settings, as nested JSON instead of flat property keys, and
job and trigger definitions.</p>
<blockquote>
<p><strong>TIP</strong> 
JSON configuration is in the core <code>Quartz</code> package. The <a href="#/quartz-4.x/configuration/reference">Configuration Reference</a> lists
every option.</p>
</blockquote>
<h2 id="hierarchical-properties">Hierarchical Properties</h2>
<p>Instead of flat keys like <code>"quartz.threadPool.maxConcurrency": "10"</code>, nest the settings:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": {
      "InstanceName": "My Scheduler",
      "InstanceId": "AUTO"
    },
    "ThreadPool": {
      "MaxConcurrency": 10
    },
    "JobStore": {
      "Type": "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
      "DataSource": "default",
      "TablePrefix": "QRTZ_"
    },
    "DataSource": {
      "default": {
        "Provider": "SqlServer",
        "ConnectionString": "Server=localhost;Database=quartznet"
      }
    },
    "Plugin": {
      "jobHistory": {
        "Type": "Quartz.Plugins.History.LoggingJobHistoryPlugin, Quartz.Plugins"
      }
    },
    "Serializer": {
      "Type": "stj"
    }
  }
}</code></pre>
<p>Under <code>PublishTrimmed</code> or <code>PublishAot</code>, <code>Serializer:Type</code> = <code>stj</code> keeps working, and so does <code>JobStore:Type</code>
naming Quartz's in-memory store. <code>JobStore:Type</code> as above names a persistent store, which a trimmed publish
configures in code — <code>UsePersistentStore(s =&gt; s.UseSqlServer(SqlClientFactory.Instance, connectionString))</code>,
because the data source's <code>Provider</code> is a driver name — and then accepts the key beside it. <code>Plugin:&lt;name&gt;:Type</code>
is refused, and the plugin is added in code with <code>UseJobHistoryLogging()</code> or <code>AddPlugin&lt;T&gt;()</code>. See
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">Feature switches</a>.</p>
<h3 id="mapping-rules">Mapping Rules</h3>
<p>Each JSON path segment becomes a dot-separated segment of the flat key, with PascalCase converted to
camelCase. A name you choose keeps its case: a data source, <code>DbProvider</code> or <code>Context:Key</code> name, and an
execution-limit key, whose segments are rejoined with <code>:</code>. A plugin's name is still camel-cased, because the
XML plugin names its stored jobs after it.</p>
<table>
<thead>
<tr>
<th>JSON Path</th>
<th>Flat Property Key</th>
</tr>
</thead>
<tbody><tr>
<td><code>Scheduler:InstanceName</code></td>
<td><code>quartz.scheduler.instanceName</code></td>
</tr>
<tr>
<td><code>ThreadPool:MaxConcurrency</code></td>
<td><code>quartz.threadPool.maxConcurrency</code></td>
</tr>
<tr>
<td><code>DataSource:default:Provider</code></td>
<td><code>quartz.dataSource.default.provider</code></td>
</tr>
<tr>
<td><code>DataSource:MyDS:Provider</code></td>
<td><code>quartz.dataSource.MyDS.provider</code></td>
</tr>
<tr>
<td><code>Plugin:jobHistory:Type</code></td>
<td><code>quartz.plugin.jobHistory.type</code></td>
</tr>
<tr>
<td><code>ExecutionLimit:Reports</code></td>
<td><code>quartz.executionLimit.Reports</code></td>
</tr>
<tr>
<td><code>ClusterExecutionLimit:tenant:*</code></td>
<td><code>quartz.clusterExecutionLimit.tenant:*</code></td>
</tr>
</tbody></table>
<h3 id="usage-with-di">Usage with DI</h3>
<pre data-lang="csharp"><code>services.AddQuartz(Configuration.GetSection("Quartz"), q =&gt;
{
    // Additional code-based configuration still works alongside JSON
    q.AddJob&lt;MyJob&gt;(j =&gt; j.WithIdentity("codeJob").StoreDurably());
});</code></pre>
<h3 id="usage-without-di">Usage without DI</h3>
<p><code>QuartzSchedulerBuilder</code> reads the same section: hand it the <code>IConfiguration</code>, and it binds the typed
options and translates the flat keys, as <code>AddQuartz</code> does.</p>
<pre data-lang="csharp"><code>ISchedulerFactory factory = QuartzSchedulerBuilder.Create()
    .UseConfiguration(Configuration.GetSection("Quartz"))
    .Build();</code></pre>
<p>A <code>NameValueCollection</code> you built yourself (from a properties file, from environment variables) goes in
through <code>UseProperties(properties)</code>.</p>
<h3 id="backward-compatibility">Backward Compatibility</h3>
<p>Flat property keys still work, and both styles can be mixed in one section:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.scheduler.instanceId": "AUTO",
    "ThreadPool": {
      "MaxConcurrency": 10
    }
  }
}</code></pre>
<h2 id="json-scheduling-data">JSON Scheduling Data</h2>
<p>Jobs and triggers can be declared in <code>appsettings.json</code> under a <code>Schedule</code> sub-section:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Scheduler": {
      "InstanceName": "My Scheduler"
    },
    "Schedule": {
      "Jobs": [
        {
          "Name": "sampleJob",
          "Group": "sampleGroup",
          "JobType": "MyApp.Jobs.SampleJob, MyApp",
          "Description": "A sample job",
          "Durable": true,
          "Recover": false,
          "JobDataMap": {
            "connectionString": "Server=localhost",
            "retryCount": "3"
          }
        }
      ],
      "Triggers": [
        {
          "Name": "cronTrigger",
          "JobName": "sampleJob",
          "JobGroup": "sampleGroup",
          "Description": "Fires every 10 seconds",
          "Cron": {
            "Expression": "0/10 * * * * ?",
            "TimeZone": "UTC"
          }
        }
      ]
    }
  }
}</code></pre>
<h3 id="trigger-types">Trigger Types</h3>
<p>Each trigger has exactly one schedule object — <code>Simple</code>, <code>Cron</code>, <code>CalendarInterval</code>, <code>DailyTimeInterval</code>
or <code>Recurrence</code> — and that object decides the trigger type.</p>
<h4 id="simple-trigger">Simple Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "simpleTrigger",
  "JobName": "myJob",
  "Simple": {
    "RepeatCount": -1,
    "Interval": "00:00:10",
    "MisfireInstruction": "SmartPolicy"
  }
}</code></pre>
<ul>
<li><code>RepeatCount</code>: how many times to repeat; <code>-1</code> for indefinite, <code>0</code> to fire once.</li>
<li><code>Interval</code>: a TimeSpan string, e.g. <code>"00:00:10"</code> for 10 seconds, <code>"01:00:00"</code> for 1 hour.</li>
<li><code>MeasureIntervalFromCompletion</code> (4.7): <code>true</code> starts each run an interval after the previous one
completes. Omitted: <code>false</code>, a fixed rate. See <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">Measured from completion</a>.</li>
</ul>
<h4 id="cron-trigger">Cron Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "cronTrigger",
  "JobName": "myJob",
  "Cron": {
    "Expression": "0/30 * * * * ?",
    "TimeZone": "America/New_York",
    "MisfireInstruction": "DoNothing"
  }
}</code></pre>
<h4 id="calendar-interval-trigger">Calendar Interval Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "calendarTrigger",
  "JobName": "myJob",
  "CalendarInterval": {
    "RepeatInterval": 1,
    "RepeatIntervalUnit": "Day",
    "MisfireInstruction": "SmartPolicy"
  }
}</code></pre>
<p><code>RepeatIntervalUnit</code> values: <code>Second</code>, <code>Minute</code>, <code>Hour</code>, <code>Day</code>, <code>Week</code>, <code>Month</code>, <code>Year</code>.</p>
<h4 id="daily-time-interval-trigger">Daily Time Interval Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "businessHoursTrigger",
  "JobName": "myJob",
  "DailyTimeInterval": {
    "RepeatInterval": 15,
    "RepeatIntervalUnit": "Minute",
    "RepeatCount": -1,
    "StartTimeOfDay": "08:00:00",
    "EndTimeOfDay": "17:00:00",
    "DaysOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "TimeZone": "America/Chicago"
  }
}</code></pre>
<h4 id="recurrence-trigger">Recurrence Trigger</h4>
<pre data-lang="json"><code>{
  "Name": "recurrenceTrigger",
  "JobName": "myJob",
  "StartTime": "2026-01-05T09:00:00Z",
  "Recurrence": {
    "Rule": "FREQ=WEEKLY;INTERVAL=2;BYDAY=MO",
    "TimeZone": "America/New_York",
    "MisfireInstruction": "DoNothing"
  }
}</code></pre>
<ul>
<li><code>Rule</code>: the RFC 5545 recurrence rule, required. See <a href="#/quartz-4.x/tutorial/recurrencetrigger">Recurrence Triggers</a>.</li>
<li><code>TimeZone</code>: the zone the rule's days and times are read in. Defaults to the scheduler's
<a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone"><code>DefaultTimeZone</code></a>, the machine's
local zone unless set, so name one if the schedule must mean the same thing wherever it runs.</li>
<li><code>MisfireInstruction</code>: <code>SmartPolicy</code> (the default), <code>FireOnceNow</code>, <code>DoNothing</code> or <code>IgnoreMisfirePolicy</code>.</li>
</ul>
<p>The trigger's <code>StartTime</code> anchors the rule, as <code>DTSTART</code> does in iCalendar: <code>FREQ=WEEKLY;INTERVAL=2</code> is
every second week counted from the start time. Without a <code>StartTime</code>, the anchor is the moment the
scheduler read the declaration. A rule that does not parse is refused, naming the rule, when the file is
read.</p>
<blockquote>
<p><strong>TIP</strong> 
This trigger kind is JSON only. The XML format is
<a href="#/quartz-4.x/packages/quartz-plugins#the-xml-trigger-kinds-are-frozen">frozen</a> at its three trigger kinds and
will not gain a <code>&lt;recurrence&gt;</code> element; declare a recurrence rule in JSON or in code.</p>
</blockquote>
<h3 id="switching-a-trigger-off">Switching a trigger off</h3>
<p>From 4.7, a schedule string of <code>-</code> switches the trigger off: <code>Cron.Expression</code>, <code>Simple.Interval</code> or
<code>Recurrence.Rule</code>. An environment variable such as <code>Quartz__Schedule__Triggers__0__Cron__Expression=-</code>
turns one trigger off without editing the file.</p>
<pre data-lang="json"><code>{
  "Name": "nightlyReport",
  "JobName": "reportJob",
  "Cron": { "Expression": "-" }
}</code></pre>
<ul>
<li>The trigger is not scheduled, and nothing else in it is read past <code>Name</code>, <code>Group</code>, <code>JobName</code> and
<code>JobGroup</code>.</li>
<li>A copy a persistent store holds under its key is unscheduled at startup.</li>
<li>Each switched-off trigger logs event <code>4032</code> (Information) once at startup, naming the setting's path.</li>
<li>A non-durable job is deleted with its last trigger, as always. One whose every trigger is switched off is
not stored.</li>
<li>An empty or unparsable schedule string is still refused.</li>
</ul>
<h3 id="common-trigger-fields">Common Trigger Fields</h3>
<table>
<thead>
<tr>
<th>Field</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td>Trigger name (required)</td>
</tr>
<tr>
<td><code>Group</code></td>
<td>Trigger group (defaults to DEFAULT)</td>
</tr>
<tr>
<td><code>JobName</code></td>
<td>Associated job name (required)</td>
</tr>
<tr>
<td><code>JobGroup</code></td>
<td>Associated job group (defaults to DEFAULT)</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>Trigger description</td>
</tr>
<tr>
<td><code>Priority</code></td>
<td>Trigger priority (integer)</td>
</tr>
<tr>
<td><code>CalendarName</code></td>
<td>Calendar to apply</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>The trigger's <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a></td>
</tr>
<tr>
<td><code>RetryPolicy</code></td>
<td>The trigger's <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> in stored form, e.g. <code>fixed;3;00:00:30</code></td>
</tr>
<tr>
<td><code>PreferredNode</code></td>
<td>The cluster node the trigger <a href="#/quartz-4.x/tutorial/node-affinity">prefers</a>: a scheduler instance id, or <code>"*"</code> for whichever node fires it first. Omitted: unpinned</td>
</tr>
<tr>
<td><code>ContinuesAfter</code></td>
<td>The trigger this one waits for, as a <code>Name</code>/<code>Group</code> pair — a <a href="#/quartz-4.x/how-tos/job-continuations">continuation</a>. Omitted: fires on its own schedule</td>
</tr>
<tr>
<td><code>ContinuationCondition</code></td>
<td>Which outcomes release the wait: <code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancellation</code>, <code>OnVeto</code> or <code>OnAnyOutcome</code>, joined with <code>|</code>. Omitted: <code>OnSuccess</code></td>
</tr>
<tr>
<td><code>OverlapPolicy</code></td>
<td>What happens when a firing comes due while the last one runs: <code>Skip</code>, <code>BufferOne</code>, <code>CancelPrevious</code>, <code>AllowAll</code> or <code>Default</code> — an <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a>. Omitted: <code>Default</code></td>
</tr>
<tr>
<td><code>MisfireThreshold</code></td>
<td>How late the trigger may fire before it misfires, as a <code>TimeSpan</code>: <code>"00:15:00"</code> — its <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">own threshold</a>. Omitted: the store's. 4.6</td>
</tr>
<tr>
<td><code>JobTimeout</code></td>
<td>How long a firing may run before it is interrupted, as a <code>TimeSpan</code>: <code>"00:10:00"</code>, or <code>"00:00:00"</code> for none — its <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">own job timeout</a>, enforced once <code>AddJobTimeout</code> is called. Omitted: the job's, the job type's <code>[JobTimeout]</code> or the scheduler's default. A bare number is refused. 4.10</td>
</tr>
<tr>
<td><code>ExistingTriggerHandling</code></td>
<td>What a start does when the trigger is already stored: <code>Keep</code> leaves it as it is, <code>Replace</code> stores this one over it — <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">keeping what an operator changed</a>. Omitted or <code>Default</code>: <code>Scheduling:ExistingTriggers</code>. The <code>Schedule</code> section only: a standalone file ignores it. 4.11</td>
</tr>
<tr>
<td><code>StartTime</code></td>
<td>ISO 8601 start time (e.g., <code>"2024-01-01T00:00:00Z"</code>)</td>
</tr>
<tr>
<td><code>StartTimeSecondsInFuture</code></td>
<td>Start time as seconds from now (mutually exclusive with StartTime)</td>
</tr>
<tr>
<td><code>EndTime</code></td>
<td>ISO 8601 end time</td>
</tr>
<tr>
<td><code>JobDataMap</code></td>
<td>Key-value pairs for the trigger's data map</td>
</tr>
</tbody></table>
<p><code>PreferredNode</code> describes the deployment, not the schedule: every machine that reads the file pins the
trigger to the node it names.</p>
<pre data-lang="json"><code>{
  "Name": "nightlyReport",
  "JobName": "reportJob",
  "PreferredNode": "production-node-1",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The value must match a scheduler instance id <strong>exactly</strong>. Pins are compared in SQL with the database's
collation, so a value differing only in case is a different node on a case-sensitive database. A pin
to a node that is not checking in is ignored: any node fires the trigger until the named node is live
again. <code>"*"</code> names no node: the first node to
fire the trigger claims it, and the pin is released if that node stops checking in.</p>
</blockquote>
<p>In the XML format the field is <code>&lt;preferred-node&gt;</code>.</p>
<h3 id="waiting-for-another-trigger">Waiting for another trigger</h3>
<p><code>ContinuesAfter</code> names a trigger by <code>Name</code> and optional <code>Group</code> (default <code>DEFAULT</code>), as a delete command
does. The trigger declared with it is stored <a href="#/quartz-4.x/how-tos/job-continuations">waiting</a>, not scheduled:</p>
<pre data-lang="json"><code>{
  "Name": "reconcile",
  "Group": "nightly",
  "JobName": "reconcileJob",
  "ContinuesAfter": { "Name": "import", "Group": "nightly" },
  "ContinuationCondition": "OnFailure|OnCancellation",
  "Cron": { "Expression": "0 0 2 * * ?" }
}</code></pre>
<ul>
<li>The parent is looked up when the file is scheduled, not read. It may be declared later in the same file
(the file's triggers are stored parent first) or already be in the store.</li>
<li>A parent in neither is refused when the file is scheduled, with <code>ObjectDoesNotExistException</code>.</li>
<li>An unknown outcome, or a <code>ContinuationCondition</code> without <code>ContinuesAfter</code>, is refused when the file is
read, naming the trigger.</li>
</ul>
<p>In the XML format the pair is <code>&lt;continues-after&gt;</code> and <code>&lt;continuation-condition&gt;</code>.</p>
<h2 id="multiple-named-schedulers">Multiple Named Schedulers</h2>
<p>Each child of a <code>Schedulers</code> sub-section is registered as a named scheduler:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "Schedulers": {
      "Primary": {
        "Scheduler": {
          "InstanceId": "AUTO"
        },
        "ThreadPool": {
          "MaxConcurrency": 10
        },
        "Schedule": {
          "Jobs": [
            {
              "Name": "primaryJob",
              "JobType": "MyApp.Jobs.PrimaryJob, MyApp",
              "Durable": true
            }
          ],
          "Triggers": [
            {
              "Name": "primaryTrigger",
              "JobName": "primaryJob",
              "Cron": { "Expression": "0/10 * * * * ?" }
            }
          ]
        }
      },
      "Secondary": {
        "ThreadPool": {
          "MaxConcurrency": 5
        }
      }
    }
  }
}</code></pre>
<pre data-lang="csharp"><code>// Registers "Primary" and "Secondary" named schedulers automatically
services.AddQuartz(Configuration.GetSection("Quartz"));
services.AddQuartzHostedService();</code></pre>
<p>Each named section supports the same properties, a <code>Schedule</code> sub-section with <code>Jobs</code>/<code>Triggers</code>, and
code-based overrides.</p>
<p>To register one named scheduler explicitly, pass either its own section or the root <code>Quartz</code> section;
given the root, the overload finds <code>Schedulers:{name}</code> itself:</p>
<pre data-lang="csharp"><code>// Both lines are equivalent
services.AddQuartz("Primary", Configuration.GetSection("Quartz"));
services.AddQuartz("Primary", Configuration.GetSection("Quartz:Schedulers:Primary"));</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A <code>Schedulers</code> sub-section cannot be combined with top-level scheduler configuration (<code>Scheduler</code>,
<code>ThreadPool</code>, …) or with a top-level <code>Schedule</code>/<code>Scheduling</code> section. Move those under the matching
<code>Schedulers:{name}</code> entry.</p>
</blockquote>
<h2 id="standalone-json-files-quartz-jobs-json">Standalone JSON Files (quartz_jobs.json)</h2>
<p>For file-based scheduling with hot reload, use <code>JsonSchedulingDataProcessorPlugin</code> from the
<code>Quartz.Plugins</code> package — see <a href="#/quartz-4.x/packages/quartz-plugins">Quartz Plugins</a>.</p>
<p>A standalone file uses the same <code>Jobs</code> and <code>Triggers</code> format as the <code>Schedule</code> section, in an envelope
with optional <code>PreProcessingCommands</code> and <code>ProcessingDirectives</code>:</p>
<pre data-lang="json"><code>{
  "PreProcessingCommands": {
    "DeleteJobsInGroup": ["obsoleteGroup"],
    "DeleteTriggersInGroup": ["oldTriggerGroup"],
    "DeleteJobs": [
      { "Name": "oldJob", "Group": "DEFAULT" }
    ],
    "DeleteTriggers": [
      { "Name": "oldTrigger" }
    ]
  },
  "ProcessingDirectives": {
    "OverwriteExistingData": true,
    "IgnoreDuplicates": false,
    "ScheduleTriggerRelativeToReplacedTrigger": false
  },
  "Schedule": {
    "Jobs": [
      {
        "Name": "myJob",
        "JobType": "MyApp.Jobs.MyJob, MyApp",
        "Durable": true
      }
    ],
    "Triggers": [
      {
        "Name": "myTrigger",
        "JobName": "myJob",
        "Cron": {
          "Expression": "0/30 * * * * ?"
        }
      }
    ]
  }
}</code></pre>
<h3 id="preprocessingcommands">PreProcessingCommands</h3>
<p>Run before scheduling. All fields are optional:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>DeleteJobsInGroup</code></td>
<td>Array of group names. <code>"*"</code> deletes jobs in all groups.</td>
</tr>
<tr>
<td><code>DeleteTriggersInGroup</code></td>
<td>Array of group names. <code>"*"</code> deletes triggers in all groups.</td>
</tr>
<tr>
<td><code>DeleteJobs</code></td>
<td>Array of <code>{ "Name": "...", "Group": "..." }</code> objects. Group is optional.</td>
</tr>
<tr>
<td><code>DeleteTriggers</code></td>
<td>Array of <code>{ "Name": "...", "Group": "..." }</code> objects. Group is optional.</td>
</tr>
</tbody></table>
<p>These are the file's own deletes, run each time the file is read. To delete what the file no longer
declares, own the group with
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares"><code>PruneUndeclaredInGroups</code></a>: the
jobs and triggers a file loads at start-up count as declared.</p>
<h3 id="processingdirectives">ProcessingDirectives</h3>
<table>
<thead>
<tr>
<th>Field</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>OverwriteExistingData</code></td>
<td><code>true</code></td>
<td>Replace existing jobs/triggers with the same identity; a replaced trigger keeps <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">its run state</a>. The default applies only when the file does not carry <code>IgnoreDuplicates</code>.</td>
</tr>
<tr>
<td><code>IgnoreDuplicates</code></td>
<td><code>false</code></td>
<td>Skip duplicates instead of failing. A file with this and no <code>OverwriteExistingData</code> gets overwriting turned off.</td>
</tr>
<tr>
<td><code>ScheduleTriggerRelativeToReplacedTrigger</code></td>
<td><code>false</code></td>
<td>Time a replacing trigger from the old trigger's last fire time.</td>
</tr>
</tbody></table>
<p>A file reads only its own directives: <code>Quartz:Scheduling</code>, <code>ExistingTriggers</code> included, does not reach it.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Declaring one key twice in a file is an error
The directives describe how the file relates to the scheduler, not to itself. None of them suppresses the
error for a job or trigger key (name <strong>and</strong> group) declared twice in one file:</p>
<pre data-lang="text"><code>Trigger 'DEFAULT.myTrigger' is defined more than once in the scheduling data.</code></pre>
<p>The same holds for the XML format's <code>&lt;overwrite-existing-data&gt;</code> and <code>&lt;ignore-duplicates&gt;</code>. Before
Quartz.NET 4, the last definition won, logged only at <code>Debug</code>.</p>
</blockquote>
<h2 id="when-a-file-is-wrong">When a file is wrong</h2>
<p>Two settings on <a href="#/quartz-4.x/packages/quartz-plugins#configuration"><code>FileSchedulingOptions</code></a> decide what a bad
file does. Everything below applies to the XML format too.</p>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Default</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>FailOnFileNotFound</code></td>
<td><strong><code>true</code></strong></td>
<td>A named file that does not exist stops the scheduler being built, with a <code>SchedulerException</code> naming it. <code>false</code> logs it and skips it, for an optional overlay file.</td>
</tr>
<tr>
<td><code>FailOnSchedulingError</code></td>
<td><strong><code>false</code></strong></td>
<td>A file that exists but is wrong is logged and reported; <code>true</code> rethrows so the deployment stops.</td>
</tr>
</tbody></table>
<p>The missing-file error:</p>
<pre data-lang="text"><code>File named 'quartz_jobs.json' does not exist.</code></pre>
<p><strong>A file that is there and is wrong</strong> — malformed JSON, a trigger with two schedule blocks, a <code>JobType</code>
that will not load, a key declared twice. The plugin logs it, wraps it in a <code>SchedulerException</code> naming
the file, and passes it to every registered <code>ISchedulerListener</code> through <code>SchedulerError</code>. Unless
<code>FailOnSchedulingError</code> is <code>true</code>, the scheduler starts without that file's schedule.</p>
<p><strong>Which exception you get:</strong></p>
<ul>
<li><code>Quartz.SchedulingDataValidationException</code>, a <code>SchedulerException</code>, carries <strong>every</strong> violation found:
<code>ValidationExceptions</code> is the list, and <code>Message</code> has one message per line. A document is checked
against the schema, and for duplicate keys, before any of it is applied, so three mistakes report
three.</li>
<li>Anything else — a <code>JobType</code> that will not load, a non-durable job with no trigger — is an ordinary
<code>SchedulerException</code> raised where it happens, naming the one thing that failed.</li>
</ul>
<p>A file is not a transaction against the store: <code>PreProcessingCommands</code> have run by the time a job is
stored, and several jobs are applied one at a time.</p>
`
})
