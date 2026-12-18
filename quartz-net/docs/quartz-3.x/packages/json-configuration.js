// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/json-configuration", {
  ko: `<p><code>appsettings.json</code>은 플랫 속성 키 대신 계층 JSON으로 <code>Quartz.NET</code>를 구성 할 수 있습니다. 두 스케줄러 속성과 작업/trigger 정의.</p>
<blockquote>
<p><strong>TIP</strong>는 Quartz 3.18 또는 <code>Quartz.Extensions.DependencyInjection</code> 포장으로 나중에 요구합니다.</p>
</blockquote>
<h2 id="hierarchical-properties">Hierarchical Properties</h2>
<p><code>"quartz.threadPool.maxConcurrency": "10"</code>과 같은 플랫 키 대신 JSON을 배열합니다.</p>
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
      "Type": "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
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
        "Type": "Quartz.Plugin.History.LoggingJobHistoryPlugin, Quartz.Plugins"
      }
    },
    "Serializer": {
      "Type": "stj"
    }
  }
}</code></pre>
<h3 id="mapping-rules">Mapping Rules</h3>
<p>JSON 경로의 각 구간은 점으로 구분된 키로 펼쳐지고 <code>PascalCase</code>는 <code>camelCase</code>로 변환됩니다. 3.22.7부터 직접 정한 실행 제한 그룹, <code>Context:Key</code> 키, 데이터 원본, 작업 리스너, 트리거 리스너의 이름은 대소문자를 유지합니다. 실행 제한 키의 :도 유지됩니다. XML 플러그인은 플러그인 이름으로 저장할 작업의 이름을 정하므로 플러그인 이름에는 계속 <code>camelCase</code>를 적용합니다.</p>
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
<td><code>ExecutionLimit:Reports</code></td>
<td><code>quartz.executionLimit.Reports</code> (3.22.7; <code>reports</code> 전에)</td>
</tr>
<tr>
<td><code>Plugin:JobHistory:Type</code></td>
<td><code>quartz.plugin.jobHistory.type</code></td>
</tr>
</tbody></table>
<h3 id="usage-with-di">DI와 함께 사용</h3>
<pre data-lang="csharp"><code>services.AddQuartz(Configuration.GetSection("Quartz"), q =&gt;
{
    // Additional code-based configuration still works alongside JSON
    q.AddJob&lt;MyJob&gt;(j =&gt; j.WithIdentity("codeJob").StoreDurably());
});</code></pre>
<h3 id="usage-without-di">DI없이 사용</h3>
<pre data-lang="csharp"><code>var properties = QuartzConfigurationHelper.ToNameValueCollection(
    Configuration.GetSection("Quartz"));
var factory = new StdSchedulerFactory();
factory.Initialize(properties);</code></pre>
<h3 id="backward-compatibility">백워드 호환성</h3>
<p>편평한 열쇠는 아직도 일하고, 작풍은 1개의 섹션에서 섞일 수 있습니다:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.scheduler.instanceId": "AUTO",
    "ThreadPool": {
      "MaxConcurrency": 10
    }
  }
}</code></pre>
<h2 id="json-scheduling-data">JSON Scheduling Data</h2>
<p><code>Schedule</code> 하위 섹션에서 <code>appsettings.json</code>에서 작업과 트리거를 정의하십시오.</p>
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
<p>각 트리거는 정확히 1개의 계획 목표가 있습니다; 어느 것이 출석하 트리거 유형.</p>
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
<li><code>RepeatCount</code>: 반복하는 시간의 수. 실행을 위한 <code>-1</code>를, 실행을 위한 <code>0</code> 한 번 사용하십시오.</li>
<li><code>Interval</code>은 <code>TimeSpan</code> 형식의 문자열입니다. 예를 들어 10초는 <code>"00:00:10"</code>, 1시간은 <code>"01:00:00"</code>입니다.</li>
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
<h3 id="common-trigger-fields">Common Trigger Fields</h3>
<p>모든 트리거 유형은 이 분야를 지원합니다:</p>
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
<p>각 지명된 스케줄러 섹션는 <code>Jobs</code>/<code>Triggers</code>를 가진 동일한 hierarchical 재산, <code>Schedule</code> 이하 섹션 및 부호 근거한 overrides를 지원합니다.</p>
<p>명시적으로 한 명명 된 스케줄러를 등록하려면 스케줄러의 자신의 섹션 또는 루트 Quartz 섹션 중 이름을 넘겨줍니다. 루트에서 일치 <code>Schedulers:{name}</code> 하위 섹션을 찾습니다.</p>
<pre data-lang="csharp"><code>// Both lines are equivalent
services.AddQuartz("Primary", Configuration.GetSection("Quartz"));
services.AddQuartz("Primary", Configuration.GetSection("Quartz:Schedulers:Primary"));</code></pre>
<blockquote class="warn">
<p><code>Schedulers</code> 하위 섹션을 상단 레벨 스케줄러 구성 (예 : <code>Scheduler</code>, <code>ThreadPool</code>)과 함께 경고하면 오류가 발생합니다. 하나 또는 다른 것을 사용하십시오. <code>Schedule</code>/<code>Scheduling</code> 섹션을 <code>Schedulers</code>과 결합할 수 없습니다. 오른쪽 <code>Schedulers:{name}</code> 항목 아래쪽으로 이동하십시오.</p>
</blockquote>
<h2 id="standalone-json-files-quartz-jobs-json">독립 JSON 파일(quartz_jobs.json)</h2>
<p>파일 기반 스케줄링 핫 리로드, <code>Quartz.Plugins</code> 패키지에서 <code>JsonSchedulingDataProcessorPlugin</code>을 사용; Quartz 플러그인을 참조하십시오. <a href="#/quartz-3.x/packages/quartz-plugins">↗ 플러그인</a></p>
<p>파일은 <code>Jobs</code>과 <code>Triggers</code> 형식을 <code>Schedule</code> 섹션으로 사용하여 선택 <code>PreProcessingCommands</code> 및 <code>ProcessingDirectives</code>를 사용하여 봉투를 사용합니다.</p>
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
    "OverWriteExistingData": true,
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
<td>그룹 이름의 배열. 모든 그룹에서 작업을 삭제 <code>"*"</code>을 사용합니다.</td>
</tr>
<tr>
<td><code>DeleteTriggersInGroup</code></td>
<td>그룹 이름의 배열. 모든 그룹에서 트리거를 삭제하려면 <code>"*"</code>을 사용하십시오.</td>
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
<td><code>OverWriteExistingData</code></td>
<td><code>true</code></td>
<td>기존 작업/트레이더를 동일한 정체성을 가진 대체하십시오.</td>
</tr>
<tr>
<td><code>IgnoreDuplicates</code></td>
<td><code>false</code></td>
<td><code>OverWriteExistingData</code>이 <code>false</code>일 때, 실전적으로 오류가 발생하지 않는 중복을 건너 뛰기.</td>
</tr>
<tr>
<td><code>ScheduleTriggerRelativeToReplacedTrigger</code></td>
<td><code>false</code></td>
<td>오래된 트리거의 마지막 불 시간에 근거를 둔 새로운 트리거 타이밍을 조정하십시오.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>appsettings.json</code> can configure Quartz.NET with hierarchical JSON instead of flat property keys: both scheduler properties and job/trigger definitions.</p>
<blockquote>
<p><strong>TIP</strong> 
Requires Quartz 3.18 or later with the <code>Quartz.Extensions.DependencyInjection</code> package.</p>
</blockquote>
<h2 id="hierarchical-properties">Hierarchical Properties</h2>
<p>Instead of flat keys like <code>"quartz.threadPool.maxConcurrency": "10"</code>, nest the JSON:</p>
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
      "Type": "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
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
        "Type": "Quartz.Plugin.History.LoggingJobHistoryPlugin, Quartz.Plugins"
      }
    },
    "Serializer": {
      "Type": "stj"
    }
  }
}</code></pre>
<h3 id="mapping-rules">Mapping Rules</h3>
<p>Each JSON path segment becomes a dot-separated segment of the flat key, with PascalCase converted to camelCase.
From 3.22.7 a name you choose keeps its case: an execution-limit group, a <code>Context:Key</code> key, and a data source,
job listener or trigger listener name. An execution-limit key keeps its <code>:</code>. A plugin's name is still
camel-cased, because the XML plugin names its stored jobs after it.</p>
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
<td><code>ExecutionLimit:Reports</code></td>
<td><code>quartz.executionLimit.Reports</code> (3.22.7; <code>reports</code> before)</td>
</tr>
<tr>
<td><code>Plugin:JobHistory:Type</code></td>
<td><code>quartz.plugin.jobHistory.type</code></td>
</tr>
</tbody></table>
<h3 id="usage-with-di">Usage with DI</h3>
<pre data-lang="csharp"><code>services.AddQuartz(Configuration.GetSection("Quartz"), q =&gt;
{
    // Additional code-based configuration still works alongside JSON
    q.AddJob&lt;MyJob&gt;(j =&gt; j.WithIdentity("codeJob").StoreDurably());
});</code></pre>
<h3 id="usage-without-di">Usage without DI</h3>
<pre data-lang="csharp"><code>var properties = QuartzConfigurationHelper.ToNameValueCollection(
    Configuration.GetSection("Quartz"));
var factory = new StdSchedulerFactory();
factory.Initialize(properties);</code></pre>
<h3 id="backward-compatibility">Backward Compatibility</h3>
<p>Flat keys still work, and both styles can be mixed in one section:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "quartz.scheduler.instanceId": "AUTO",
    "ThreadPool": {
      "MaxConcurrency": 10
    }
  }
}</code></pre>
<h2 id="json-scheduling-data">JSON Scheduling Data</h2>
<p>Define jobs and triggers in <code>appsettings.json</code> under a <code>Schedule</code> sub-section:</p>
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
<p>Each trigger has exactly one schedule object; which one is present sets the trigger type.</p>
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
<li><code>RepeatCount</code>: Number of times to repeat. Use <code>-1</code> for indefinite, <code>0</code> for fire once.</li>
<li><code>Interval</code>: TimeSpan string (e.g., <code>"00:00:10"</code> for 10 seconds, <code>"01:00:00"</code> for 1 hour).</li>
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
<h3 id="common-trigger-fields">Common Trigger Fields</h3>
<p>All trigger types support these fields:</p>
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
<p>Each named scheduler section supports the same hierarchical properties, a <code>Schedule</code> sub-section with <code>Jobs</code>/<code>Triggers</code>, and code-based overrides.</p>
<p>To register one named scheduler explicitly, pass the named overload either the scheduler's own section
or the root <code>Quartz</code> section; from the root it finds the matching <code>Schedulers:{name}</code> sub-section:</p>
<pre data-lang="csharp"><code>// Both lines are equivalent
services.AddQuartz("Primary", Configuration.GetSection("Quartz"));
services.AddQuartz("Primary", Configuration.GetSection("Quartz:Schedulers:Primary"));</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A <code>Schedulers</code> sub-section together with top-level scheduler configuration (e.g., <code>Scheduler</code>, <code>ThreadPool</code>) is an error; use one or the other. A top-level <code>Schedule</code>/<code>Scheduling</code> section cannot be combined with <code>Schedulers</code> either: move it under the right <code>Schedulers:{name}</code> entry.</p>
</blockquote>
<h2 id="standalone-json-files-quartz-jobs-json">Standalone JSON Files (quartz_jobs.json)</h2>
<p>For file-based scheduling with hot reload, use <code>JsonSchedulingDataProcessorPlugin</code> from the <code>Quartz.Plugins</code> package; see <a href="#/quartz-3.x/packages/quartz-plugins">Quartz Plugins</a>.</p>
<p>The file uses the same <code>Jobs</code> and <code>Triggers</code> format as the <code>Schedule</code> section, in an envelope with optional <code>PreProcessingCommands</code> and <code>ProcessingDirectives</code>:</p>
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
    "OverWriteExistingData": true,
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
<td>Array of group names. Use <code>"*"</code> to delete jobs in all groups.</td>
</tr>
<tr>
<td><code>DeleteTriggersInGroup</code></td>
<td>Array of group names. Use <code>"*"</code> to delete triggers in all groups.</td>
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
<td><code>OverWriteExistingData</code></td>
<td><code>true</code></td>
<td>Replace existing jobs/triggers with the same identity.</td>
</tr>
<tr>
<td><code>IgnoreDuplicates</code></td>
<td><code>false</code></td>
<td>When <code>OverWriteExistingData</code> is <code>false</code>, silently skip duplicates instead of erroring.</td>
</tr>
<tr>
<td><code>ScheduleTriggerRelativeToReplacedTrigger</code></td>
<td><code>false</code></td>
<td>Adjust new trigger timing based on old trigger's last fire time.</td>
</tr>
</tbody></table>
`
})
