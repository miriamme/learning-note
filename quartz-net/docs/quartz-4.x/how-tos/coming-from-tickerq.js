// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/coming-from-tickerq", {
  ko: `<p>이 페이지는 <strong>TickerQ 10.4.0</strong> (이 릴리스의 패키지 이름 인 <code>c6ed1e7d</code>에 대한 리소스; <code>Quartz.NET</code> 4.1에 <code>v10.4.0</code> 태그가 없습니다). 두 무게를 다는 것은 비교를 참조하십시오. <a href="https://github.com/Arcenox-co/TickerQ/tree/c6ed1e7daa90ab3f4c65b40319a153126a910093">↗ commit c6ed1e7d</a> <a href="#/quartz-4.x/comparison">↗ 다른 스케줄러와 비교</a></p>
<p>주요 차이점: TickerQ 작업은 소스 생성기에 의해 발견 된 속성 방법이며 문자열 이름에 의해 예정; Quartz 작업은 유형, 등록 및 그 유형에 의해 예정, 그래서 방법이 단계에 유지 하는 이름이 없습니다.</p>
<pre data-lang="csharp"><code>// [TickerFunction("cleanup", "0 */6 * * *")] on a method
services.AddQuartz(q =&gt;
{
    q.AddJob&lt;CleanupJob&gt;(j =&gt; j.WithIdentity("cleanup"));
    q.AddTrigger&lt;CleanupJob&gt;(t =&gt; t
        .ForJob("cleanup")
        // NCrontab takes '*' in both day fields; Quartz wants '?' in one of them, and it
        // reads six fields with seconds first.
        .WithCronSchedule("0 0 0/6 * * ?"));
});</code></pre>
<ul>
<li>Build-time cron checks가 수행됩니다. TickerQ는 <code>TQ003</code>과 비교할 수없는 표현을 보여줍니다. Quartz 4.2는 실행 시간 파서와 동일합니다. <a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a>를 참조하십시오.</li>
<li>따라서 속성을 수행합니다. <code>[QuartzJob]</code> 및 <code>[CronTrigger]</code>는 클래스의 작업 및 일정을 선언합니다. 소스 생성기는 등록을 작성합니다. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">↗ 특성으로 작업 선언하기</a></li>
<li>작업은 Lambda가 될 수 있습니다. 4.3. <code>q.ScheduleJob("cleanup", (IRepo repo, CancellationToken ct) =&gt; …, t =&gt; t.WithCronSchedule(…))</code>은 매개 변수로 <code>[TickerFunction]</code> 방법 역할을합니다. <a href="#/quartz-4.x/tutorial/delegate-jobs">Delegate Jobs</a>를 참조하십시오.</li>
<li>일정은 4.3에서 방언을 건너 뛸 수 있습니다. <code>t.WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(5)))</code>은 6 필드 리쓰없이 <code>*/5 * * * *</code>이며 <code>cron.AtTime(new TimeOnly(3, 0)).OnWeekdays()</code>는 <code>0 3 * * 1-5</code>입니다. <a href="#/quartz-4.x/tutorial/crontriggers#building-crontriggers">Cron Triggers</a>를 참조하십시오.</li>
<li>실행 시간에 내장 된 표현은 실행 시간에 체크됩니다. <a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically">CronExpressionBuilder</a>과 함께 하나 구축하거나 불이 켜지면 트리거를 묻지 않도록하십시오. <a href="#/quartz-4.x/cron-expressions#checking-an-expression">↗ 표현식 확인</a></li>
</ul>
<h2 id="the-api-side-by-side">API, 측에 의해</h2>
<table>
<thead>
<tr>
<th>TickerQ</th>
<th>Quartz.NET</th>
<th>주요특징</th>
</tr>
</thead>
<tbody><tr>
<td><code>[TickerFunction("name")]</code>을 방법에</td>
<td><code>IJob</code>을 구현하는 클래스는 <code>q.AddJob&lt;T&gt;(…)</code> 또는 <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">[QuartzJob]</a> 클래스에 등록; 4.3에서, <a href="#/quartz-4.x/tutorial/delegate-jobs">q.AddJob("name", …)</a>와 lambda</td>
<td>일정은 클래스 또는 lambda의 키 이름을 지정합니다.</td>
</tr>
<tr>
<td><code>[TickerFunction("name", "*/5 * * * *")]</code></td>
<td><code>q.AddTrigger&lt;T&gt;(t =&gt; t.WithCronSchedule(…))</code>, <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">[CronTrigger("0 0/5 * * * ?")]</a> 클래스에 대해 설명합니다. 또는 4.3 <code>q.ScheduleJob("name", lambda, t =&gt; t.WithCronSchedule(…))</code>.</td>
<td>일정은 자체 트리거이므로, 한 작업은 몇 가지가 있습니다.</td>
</tr>
<tr>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/TickerFunctionProvider.cs">[TickerFunction("name", "%Jobs:Cleanup%")]</a>에서 <code>IConfiguration</code>의 표현식</td>
<td>4.3, <code>[CronTrigger("0 0 0/6 * * ?", ConfigurationKey = "Jobs:Cleanup")]</code> — 설정에서 일정을 참조 <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">↗ 구성에서 일정</a></td>
<td>리터럴은 낙하이며 빌드 시간에 체크됩니다. 파싱이 호스트를 중지하지 않는 구성 값</td>
</tr>
<tr>
<td><code>new TimeTickerEntity { Function = "name", ExecutionTime = … }</code></td>
<td><code>scheduler.ScheduleJob&lt;TJob, TInput&gt;(input, at)</code></td>
<td></td>
</tr>
<tr>
<td><code>timeTicker.AddAsync&lt;WelcomeJob&gt;(executionTime)</code></td>
<td>동일한 통화</td>
<td>두 유형; Quartz의 또한 탑재량 유형을 나릅니다</td>
</tr>
<tr>
<td><code>new CronTickerEntity { Expression = … }</code></td>
<td><code>TriggerBuilder</code>을 통해 cron 트리거</td>
<td></td>
</tr>
<tr>
<td>반환하기 전에 자신의 다음 <code>TimeTicker</code>을 추가하는 기능, 일시 중지 후 다시 실행</td>
<td>4.7에서 설명합니다. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">MeasureIntervalFromCompletion()</a>과 간단한 트리거.</td>
<td>저장은 다음 실행 때 실행를 완료, 그러나 종료, 그리고 한 번에 두 번 실행하지</td>
</tr>
<tr>
<td>어린이  ticker에서 <code>RunCondition</code></td>
<td><code>.StartAfter(parentTriggerKey, condition)</code>을 따라 위로의 트리거에</td>
<td><a href="#/quartz-4.x/how-tos/coming-from-tickerq#chaining-and-its-condition">Chaining</a>을 참조하십시오.</td>
</tr>
<tr>
<td><code>Retries</code> + <code>RetryIntervals = [30, 120, 600]</code></td>
<td>트리거에서 <code>RetryPolicy.Explicit(…)</code></td>
<td>대기는 저장소에서 개최, 프로세스가 아닌</td>
</tr>
<tr>
<td><code>maxConcurrency</code>에 <code>[TickerFunction]</code></td>
<td>실행 그룹과 제한 <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></td>
<td>한계가 클러스터 전체일 수 있음</td>
</tr>
<tr>
<td><code>TickerTaskPriority</code></td>
<td>트리거에서 <code>Priority</code></td>
<td>TickerQ의 함수 당 주문 파견; Quartz는 트리거 사이 ties를 함께 끊습니다</td>
</tr>
<tr>
<td><code>TickerFunctionContext</code></td>
<td><code>IJobExecutionContext</code></td>
<td></td>
</tr>
<tr>
<td><code>TerminateExecutionException</code></td>
<td>일반적으로 반환, 또는 unschedule 명령어로 <code>JobExecutionException</code>을 던</td>
<td></td>
</tr>
</tbody></table>
<p>한 샷 틱은 페이로드와 시간을 복용하는 과부하입니다. <code>SendWelcomeEmailJob</code>은 <code>IJob&lt;string&gt;</code>이므로 페이로드 유형은 전화 사이트에서 확인됩니다.</p>
<pre data-lang="csharp"><code>// await timeTicker.AddAsync(new TimeTickerEntity { Function = "send-welcome", ... })
await scheduler.ScheduleJob&lt;SendWelcomeEmailJob, string&gt;(
    "ada@example.com",
    TimeSpan.FromSeconds(30),
    cancellationToken: cancellationToken);</code></pre>
<h3 id="configuration">설정</h3>
<table>
<thead>
<tr>
<th>TickerQ</th>
<th>Quartz.NET</th>
</tr>
</thead>
<tbody><tr>
<td><code>builder.Services.AddTickerQ(opt =&gt; …)</code></td>
<td><code>builder.AddQuartz(q =&gt; …)</code></td>
</tr>
<tr>
<td><code>app.UseTickerQ()</code></td>
<td><code>builder.AddQuartzHostedService()</code></td>
</tr>
<tr>
<td><code>app.UseTickerQ(TickerQStartMode.Manual)</code></td>
<td><code>builder.AddQuartzHostedService(o =&gt; o.AutoStart = false)</code>, 그 다음 <code>scheduler.Start()</code></td>
</tr>
<tr>
<td><code>s.MaxConcurrency = 16</code></td>
<td><code>q.UseDefaultThreadPool(maxConcurrency: 16)</code></td>
</tr>
<tr>
<td><code>s.SchedulerTimeZone = …</code></td>
<td><code>q.UseDefaultTimeZone(…)</code>, 4.7에서; <code>InTimeZone(…)</code> 트리거에 배속</td>
</tr>
<tr>
<td><code>s.NodeIdentifier = …</code></td>
<td><code>QuartzSchedulerOptions.InstanceId</code>, <a href="#/quartz-4.x/tutorial/node-affinity">PreferredNode</a>를 노드에 트리거를 핀으로</td>
</tr>
<tr>
<td><code>s.MinPollingInterval</code></td>
<td><code>IdleWaitTime</code>을 설명합니다. 천장은 바닥이 아닙니다. <a href="#/quartz-4.x/how-tos/coming-from-tickerq#there-is-no-polling-floor">아래</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>s.FallbackIntervalChecker</code></td>
<td>불 핸들러, 그 cadence는 <code>MisfireThreshold</code>을 따르는</td>
</tr>
<tr>
<td><code>SkipStaleCronOccurrencesOnStartup()</code></td>
<td><code>DoNothing</code> 불 명령, 트리거 당 <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">↗ 실행 누락 처리 지침</a></td>
</tr>
<tr>
<td><code>opt.AddOperationalStore(ef =&gt; …)</code></td>
<td><code>q.UsePersistentStore(s =&gt; s.UsePostgres(cs))</code> — ADO.NET, EF Core가 아닌 <a href="#/quartz-4.x/tutorial/job-stores">↗ 작업 저장소</a></td>
</tr>
<tr>
<td><code>opt.AddDashboard()</code></td>
<td><code>services.AddQuartzDashboard()</code> + <code>app.MapQuartzDashboard()</code>, 권한 결정 설명.</td>
</tr>
<tr>
<td><code>opt.AddOpenTelemetryInstrumentation()</code></td>
<td><code>AddSource(QuartzInstrumentation.ActivitySourceName)</code>과 <code>AddMeter(QuartzInstrumentation.MeterName)</code>를 설명합니다. - 패키지가 필요하지 않습니다. <a href="#/quartz-4.x/packages/opentelemetry-integration">↗ 관측 가능성</a></td>
</tr>
<tr>
<td><code>opt.WithJsonContext(AppJsonContext.Default)</code></td>
<td><code>q.AddJsonTypeInfoResolver(AppJsonContext.Default)</code>을 설명합니다. - 트림 및 네이티브 AOT을 출판합니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">↗ 자신의 작업 데이터와 입력 유형에 대한 Declare</a></td>
</tr>
</tbody></table>
<h2 id="the-differences-that-bite">비트의 차이</h2>
<h3 id="the-cron-dialect-is-not-the-same-one">cron 방언이 동일하지 않다는 것</h3>
<table>
<thead>
<tr>
<th></th>
<th>TickerQ (<a href="https://github.com/atifaziz/NCrontab">NCrontab</a>)</th>
<th>Quartz (<a href="#/quartz-4.x/cron-expressions">reference</a>)</th>
</tr>
</thead>
<tbody><tr>
<td>필드</td>
<td>6, 초 첫째로; 또는 5개는, <code>0</code> 초 분야로 확장했습니다</td>
<td>6 또는 7</td>
</tr>
<tr>
<td>특수 문자</td>
<td><code>*</code>, ,, <code>-</code>, <code>/</code>, 자리 및 이름</td>
<td><code>L</code>, <code>W</code>, <code>#</code> 및 <code>H</code>과 같은 것</td>
</tr>
<tr>
<td>Day 필드</td>
<td><code>*</code>을 모두</td>
<td>두 중 하나는 <code>?</code>이어야한다 (두는 조합입니다)</td>
</tr>
</tbody></table>
<ul>
<li><code>*/5 * * * * *</code>은 <code>*/5 * * * * ?</code>가 됩니다. 5 필드 <code>0 */6 * * *</code>는 <code>0 0 0/6 * * ?</code>가 됩니다.</li>
<li>기본 형식의 다섯 필드 표현은 리깅을 naming 오류, 침묵 다른 일정하지. <code>CronFormat.Unix</code> 작성으로 그것을 읽는다.</li>
</ul>
<h3 id="there-is-no-polling-floor">오염 바닥이 없습니다</h3>
<p>TickerQ의 <code>MinPollingInterval</code> (기본값으로 1 초)는 데이터베이스 설문 조사 사이의 최소 일시적이므로 미세 일정을 경계합니다. Quartz의 <code>IdleWaitTime</code> (기본적으로 세 번째)는 천장입니다. 실은 초기 트리거가 발생하기까지 기다리며 일정은 일찍 일어나게됩니다. 1개의 TickerQ를 포함하여 그것의 명시된 cadence에 초급 Cron 불이 켜져 있었습니다. 반복 비용을 보고 대기 중. <a href="#/quartz-4.x/how-tos/external-leader#what-the-loop-costs-while-it-waits">↗ 반복 비용이 들지만 대기 중입니다</a></p>
<h3 id="time-zones-are-per-trigger-and-the-default-is-the-machine-s">시간대는 트리거 당이며, 기본값은 기계의</h3>
<p>기계의 영역 (TickerQ의 <code>SchedulerTimeZone</code>, Quartz의 <code>TimeZoneInfo.Local</code>)에 기본적으로. 4.7에서 <code>q.UseDefaultTimeZone(…)</code>는 스케줄러 전체 설정입니다. 모든 cron, 캘린더 - 인터벌, 매일 및 반복 트리거는 이름이 영역이 가져 오기 및 <code>InTimeZone(…)</code> 트리거 승리에. 4.6 이전에는 모든 트리거에 <code>InTimeZone(…)</code>를 설정합니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">스케줄러의 기본 시간대</a>를 참조하십시오.</p>
<h3 id="a-missed-occurrence-is-a-decision-not-a-late-run">놓친 파업은 결정이 아니라 늦은 실행</h3>
<p>TickerQ의 낙하수는 <code>SkipStaleCronOccurrencesOnStartup()</code>가 임계값보다 오래 발생하지 않는 한, 과다한 행을 실행합니다. Quartz는 트리거 당 결정합니다: <code>FireAndProceed</code>, <code>IgnoreMisfires</code> 또는 <code>DoNothing</code>. <code>SmartPolicy</code>는 cron (한 캐치 업, 그 다음 일정)에 <code>FireAndProceed</code>입니다. <code>DoNothing</code>는 <code>SkipStaleCronOccurrencesOnStartup</code>에 가장 가까운, 시작 업 스윕 대신 트리거 당 설정. <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">↗ 실행 누락 처리 지침</a></p>
<h3 id="retries-wait-in-the-store-not-in-the-worker">저장소에 대기, 노동자에하지</h3>
<p>시도 사이에 <code>Task.Delay</code>과 실행중인 TickerQ retries, 노동자 슬롯과 행의 임대를 들고 프로세스를 종료. Quartz 재시에는 새로운 실행 시간입니다. <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/Src/TickerExecutionTaskHandler.cs">↗ Task.Delay between attempts</a></p>
<pre data-lang="csharp"><code>// Retries = 3, RetryIntervals = [30, 120, 600]
services.AddQuartz(q =&gt;
{
    q.AddJob&lt;CleanupJob&gt;(j =&gt; j.WithIdentity("cleanup"));
    q.AddTrigger&lt;CleanupJob&gt;(t =&gt; t
        .ForJob("cleanup")
        .WithCronSchedule("0 0 0/6 * * ?")
        .WithRetryPolicy(RetryPolicy.Explicit(
            TimeSpan.FromSeconds(30),
            TimeSpan.FromMinutes(2),
            TimeSpan.FromMinutes(10))));
});</code></pre>
<ul>
<li>슬롯은 시도 사이에 출시되며, 리트리는 노드 죽을 수 있으며 노드가 실행할 수 있습니다.</li>
<li>간격은 정수 대신 <code>TimeSpan</code>으로 지정합니다.</li>
<li>다음 발생 후 착륙 할 재시행은 떨어졌다 : 10 분은 5 분 일정을 기다리지 않습니다. 실패한 작업를 참조하십시오. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></li>
<li>시도가 실행되면 TickerQ는  ticker가 실패했습니다. Quartz는 일정에 트리거를 돌려 <code>ITriggerListener.TriggerRetriesExhausted</code>, 로그 이벤트, 카운터 및 최종 기록 행을 통해보고합니다. 4.3에서 <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">PauseTriggerWhenRetriesExhausted()</a>는 대신에 중지, 오류로 일시 중지, 이는 TickerQ의 실패 ticker에 더 가까이. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up">↗ 정책이 포기할 때</a></li>
</ul>
<h3 id="concurrency-has-two-settings-and-one-of-them-can-be-the-cluster-s">Concurrency에는 두 가지 설정이 있으며 클러스터의 일 수 있습니다</h3>
<table>
<thead>
<tr>
<th>제한</th>
<th>TickerQ</th>
<th>Quartz</th>
</tr>
</thead>
<tbody><tr>
<td>이 프로세스</td>
<td><code>MaxConcurrency</code>에 <code>ConfigureScheduler</code></td>
<td>스레드 풀 크기 설명.</td>
</tr>
<tr>
<td>하나의 함수 또는 범주</td>
<td><code>maxConcurrency</code>에서 <code>[TickerFunction]</code>, <code>SemaphoreSlim</code> 프로세스에</td>
<td>실행 그룹 제한, 선택적으로 각 노드 공유 저장소에 걸쳐 계산</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // s.MaxConcurrency = 16 — how much this process runs at once
    q.UseDefaultThreadPool(maxConcurrency: 16);

    // maxConcurrency on [TickerFunction] — how much of one category runs at once, except
    // that the scope is yours to choose
    q.UseExecutionLimits(limits =&gt;
    {
        limits.ForGroup("cleanup", maxConcurrent: 1, ExecutionLimitScope.Cluster);
    });
});</code></pre>
<p><code>[DisallowConcurrentExecution]</code>은 더 좁습니다: 일 열쇠 당 1개의 발포는, 영구 저장소과 함께 클러스터 넓은. 4.3에서 오버랩 정책은 트리거 당 결정합니다. 건너뛰기, 버퍼 하나, 또는 실행 스레드행 실행를 취소하십시오. 4.7에서 간단한 트리거는 완료에서 간격을 측정 할 수 있으므로 전혀 극복하지 마십시오. <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a> <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></p>
<h3 id="the-dashboard-will-not-start-until-you-say-who-may-reach-it">대시보드가 도달 할 수 있다고 말할 때까지 시작하지 않습니다</h3>
<p>TickerQ의 대쉬보드는 <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/authentication.mdx">AuthMode.None</a>에 기본적으로 기본값입니다. Quartz의 웹 호스트가 맵핑이 <code>RequireAuthorization</code> 또는 <code>AllowAnonymous</code>이 아닌 호스트가 낙관하지 않은 경우 리스너를 바인딩하기 전에 실패합니다. <code>AddQuartzDashboard()</code> 후 <code>app.MapQuartzDashboard().RequireAuthorization(…)</code>를 추가하십시오. 읽기 전용 모드와 작업 유형 허용 목록을 위해 <a href="#/quartz-4.x/packages/dashboard#production-hardening">생산 경화</a>를 참조하십시오.</p>
<h3 id="chaining-and-its-condition">Chaining과 그 조건</h3>
<p>TickerQ의 <code>RunCondition</code>은 <code>TriggerState.Awaiting</code>의 저장에 의해 개최되는 후속의 트리거에 <code>StartAfter(parentTriggerKey, condition)</code>가되고 부모의 거래 안쪽에 출시됩니다. 부모는 트리거의 실행, 행이 아닙니다. <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></p>
<table>
<thead>
<tr>
<th>TickerQ <code>RunCondition</code></th>
<th>Quartz <code>ContinuationCondition</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>OnSuccess</code></td>
<td><code>OnSuccess</code></td>
</tr>
<tr>
<td><code>OnFailure</code></td>
<td><code>OnFailure</code></td>
</tr>
<tr>
<td><code>OnCancelled</code></td>
<td><code>OnCancellation</code></td>
</tr>
<tr>
<td><code>OnFailureOrCancelled</code></td>
<td><code>OnFailure</code>과 <code>OnCancellation</code> 결합; enum은 플래그입니다.</td>
</tr>
<tr>
<td><code>OnAnyCompletedStatus</code></td>
<td><code>OnAnyOutcome</code></td>
</tr>
<tr>
<td><code>InProgress</code></td>
<td>아무도: 윤곽은 outcome에 의해 풀어 놓이고, 달리는 실행는 아무도 없습니다</td>
</tr>
<tr>
<td>—</td>
<td><code>OnVeto</code>을 설명합니다. <code>ITriggerListener</code>가 거부합니다.</td>
</tr>
</tbody></table>
<p>TickerQ의 chaining은 <code>TimeTicker</code> 전용입니다. <code>JobChainingJobListener</code>는 작업 키에서 작동하므로 cron 트리거의 작업은 후속 작업을 가질 수 있습니다. <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/job-chaining.mdx">↗ TimeTicker -only</a></p>
<h3 id="the-store-is-ado-net-not-ef-core">ADO.NET, EF Core가 아닌 저장소</h3>
<p>TickerQ의 <code>AddOperationalStore(ef =&gt; …)</code>는 <code>DbContext</code>에 테이블을 추가합니다. Quartz는 <code>DbContext</code> 또는 EF 마이그레이션이 없는 자체 테이블(<code>QRTZ_</code>-prefixed, prefix configurable)을 사용합니다. <a href="#/quartz-4.x/quick-start#creating-and-initializing-the-database">ProvisionSchema()</a> 또는 데이터베이스의 스크립트로 만들 수 있습니다. 일정 변경은 <code>SaveChanges</code>의 일부가 아닙니다. 데이터와 하나의 거래에 대한 주위 거래를 사용합니다. <a href="#/quartz-4.x/db/">↗ 데이터베이스 스키마</a> <a href="#/quartz-4.x/tutorial/job-stores">↗ 작업 저장소</a></p>
<h2 id="running-both-while-you-move">이동 중에 모두 실행</h2>
<p>별도의 스키마에 별도의 호스팅 서비스이므로 호스트를 공유 할 수 있습니다. 두 번 불에 등록 된 재발견 작업, 비출발 : 다른 사람에게 추가하기 전에 하나에서 제거하십시오.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>비교 — 두 가지는 서로에 대해 무게를 달고, sourced <a href="#/quartz-4.x/comparison">↗ 다른 스케줄러와 비교</a></li>
<li>한 오프 작업 설명 — 전체 <code>ScheduleJob&lt;TJob, TInput&gt;</code> 과부하. <a href="#/quartz-4.x/how-tos/one-off-job">↗ 일회성 작업</a></li>
<li>재난 작업 — 재난 정책 및 규칙 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></li>
<li><a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> – 방언, 그리고 어떻게 표현을 확인하는 방법</li>
<li>출판 트림과 네이티브 AOT — <code>WithJsonContext</code>의 해당 <a href="#/quartz-4.x/how-tos/trimming-and-native-aot">↗ 트리밍 및 네이티브 AOT 게시</a></li>
</ul>
`,
  en: `<p>This page maps <strong>TickerQ 10.4.0</strong> (source at
<a href="https://github.com/Arcenox-co/TickerQ/tree/c6ed1e7daa90ab3f4c65b40319a153126a910093">commit <code>c6ed1e7d</code></a>,
which that release's packages name; there is no <code>v10.4.0</code> tag) to Quartz.NET 4.1. To weigh the two, see
<a href="#/quartz-4.x/comparison">Comparison</a>.</p>
<p>The main difference: <strong>a TickerQ job is an attributed method, found by a source generator and scheduled by
its string name; a Quartz job is a type, registered and scheduled by that type</strong>, so there is no name to
keep in step with a method.</p>
<pre data-lang="csharp"><code>// [TickerFunction("cleanup", "0 */6 * * *")] on a method
services.AddQuartz(q =&gt;
{
    q.AddJob&lt;CleanupJob&gt;(j =&gt; j.WithIdentity("cleanup"));
    q.AddTrigger&lt;CleanupJob&gt;(t =&gt; t
        .ForJob("cleanup")
        // NCrontab takes '*' in both day fields; Quartz wants '?' in one of them, and it
        // reads six fields with seconds first.
        .WithCronSchedule("0 0 0/6 * * ?"));
});</code></pre>
<ul>
<li><strong>Build-time cron checks carry over.</strong> TickerQ reports an unparseable expression as <code>TQ003</code>; Quartz 4.2
does the same with its run-time parser. See <a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a>.</li>
<li><strong>So do attributes.</strong> <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes"><code>[QuartzJob]</code> and <code>[CronTrigger]</code></a>
declare a job and schedule on the class; a source generator writes the registration.</li>
<li><strong>A job can be a lambda, from 4.3.</strong> <code>q.ScheduleJob("cleanup", (IRepo repo, CancellationToken ct) =&gt; …, t =&gt; t.WithCronSchedule(…))</code> takes its services as parameters, as a <code>[TickerFunction]</code> method does. See
<a href="#/quartz-4.x/tutorial/delegate-jobs">Delegate Jobs</a>.</li>
<li><strong>A schedule can skip the dialect, from 4.3.</strong> <code>t.WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(5)))</code>
is <code>*/5 * * * *</code> without the six-field rewrite, and <code>cron.AtTime(new TimeOnly(3, 0)).OnWeekdays()</code> is
<code>0 3 * * 1-5</code>. See <a href="#/quartz-4.x/tutorial/crontriggers#building-crontriggers">Cron Triggers</a>.</li>
<li>An expression built at run time is checked at run time. Build one with
<a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically"><code>CronExpressionBuilder</code></a>, or check
one by <a href="#/quartz-4.x/cron-expressions#checking-an-expression">asking the trigger when it fires</a>.</li>
</ul>
<h2 id="the-api-side-by-side">The API, side by side</h2>
<table>
<thead>
<tr>
<th>TickerQ</th>
<th>Quartz.NET</th>
<th>Difference</th>
</tr>
</thead>
<tbody><tr>
<td><code>[TickerFunction("name")]</code> on a method</td>
<td>a class implementing <code>IJob</code>, registered with <code>q.AddJob&lt;T&gt;(…)</code> or with <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes"><code>[QuartzJob]</code></a> on the class; from 4.3, a lambda with <a href="#/quartz-4.x/tutorial/delegate-jobs"><code>q.AddJob("name", …)</code></a></td>
<td>the schedule names the class, or the lambda's key</td>
</tr>
<tr>
<td><code>[TickerFunction("name", "*/5 * * * *")]</code></td>
<td><code>q.AddTrigger&lt;T&gt;(t =&gt; t.WithCronSchedule(…))</code>, <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes"><code>[CronTrigger("0 0/5 * * * ?")]</code></a> on the class, or from 4.3 <code>q.ScheduleJob("name", lambda, t =&gt; t.WithCronSchedule(…))</code></td>
<td>the schedule is its own trigger, so one job can have several</td>
</tr>
<tr>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/TickerFunctionProvider.cs"><code>[TickerFunction("name", "%Jobs:Cleanup%")]</code></a>, an expression from <code>IConfiguration</code></td>
<td>from 4.3, <code>[CronTrigger("0 0 0/6 * * ?", ConfigurationKey = "Jobs:Cleanup")]</code> — see <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">A schedule from configuration</a></td>
<td>the literal is the fallback and is checked at build time; a configured value that does not parse stops the host</td>
</tr>
<tr>
<td><code>new TimeTickerEntity { Function = "name", ExecutionTime = … }</code></td>
<td><code>scheduler.ScheduleJob&lt;TJob, TInput&gt;(input, at)</code></td>
<td></td>
</tr>
<tr>
<td><code>timeTicker.AddAsync&lt;WelcomeJob&gt;(executionTime)</code></td>
<td>the same call</td>
<td>both typed; Quartz's also carries the payload type</td>
</tr>
<tr>
<td><code>new CronTickerEntity { Expression = … }</code></td>
<td>a cron trigger through <code>TriggerBuilder</code></td>
<td></td>
</tr>
<tr>
<td>A function that adds its own next <code>TimeTicker</code> before it returns, to run again after a pause</td>
<td>from 4.7, a simple trigger with <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion"><code>MeasureIntervalFromCompletion()</code></a></td>
<td>the store schedules the next run when the firing completes, however it ended, and never runs it twice at once</td>
</tr>
<tr>
<td><code>RunCondition</code> on a child ticker</td>
<td><code>.StartAfter(parentTriggerKey, condition)</code> on the follow-up's trigger</td>
<td>see <a href="#/quartz-4.x/how-tos/coming-from-tickerq#chaining-and-its-condition">Chaining</a></td>
</tr>
<tr>
<td><code>Retries</code> + <code>RetryIntervals = [30, 120, 600]</code></td>
<td><code>RetryPolicy.Explicit(…)</code> on the trigger</td>
<td>the wait is held in the store, not the process</td>
</tr>
<tr>
<td><code>maxConcurrency</code> on <code>[TickerFunction]</code></td>
<td>an <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> and a limit</td>
<td>the limit can be cluster-wide</td>
</tr>
<tr>
<td><code>TickerTaskPriority</code></td>
<td><code>Priority</code> on the trigger</td>
<td>TickerQ's orders dispatch per function; Quartz's breaks ties between triggers due together</td>
</tr>
<tr>
<td><code>TickerFunctionContext</code></td>
<td><code>IJobExecutionContext</code></td>
<td></td>
</tr>
<tr>
<td><code>TerminateExecutionException</code></td>
<td>return normally, or throw <code>JobExecutionException</code> with an unschedule instruction</td>
<td></td>
</tr>
</tbody></table>
<p>A one-shot ticker is the overload taking a payload and a time. <code>SendWelcomeEmailJob</code> is an
<code>IJob&lt;string&gt;</code>, so the payload type is checked at the call site:</p>
<pre data-lang="csharp"><code>// await timeTicker.AddAsync(new TimeTickerEntity { Function = "send-welcome", ... })
await scheduler.ScheduleJob&lt;SendWelcomeEmailJob, string&gt;(
    "ada@example.com",
    TimeSpan.FromSeconds(30),
    cancellationToken: cancellationToken);</code></pre>
<h3 id="configuration">Configuration</h3>
<table>
<thead>
<tr>
<th>TickerQ</th>
<th>Quartz.NET</th>
</tr>
</thead>
<tbody><tr>
<td><code>builder.Services.AddTickerQ(opt =&gt; …)</code></td>
<td><code>builder.AddQuartz(q =&gt; …)</code></td>
</tr>
<tr>
<td><code>app.UseTickerQ()</code></td>
<td><code>builder.AddQuartzHostedService()</code></td>
</tr>
<tr>
<td><code>app.UseTickerQ(TickerQStartMode.Manual)</code></td>
<td><code>builder.AddQuartzHostedService(o =&gt; o.AutoStart = false)</code>, then <code>scheduler.Start()</code></td>
</tr>
<tr>
<td><code>s.MaxConcurrency = 16</code></td>
<td><code>q.UseDefaultThreadPool(maxConcurrency: 16)</code></td>
</tr>
<tr>
<td><code>s.SchedulerTimeZone = …</code></td>
<td><code>q.UseDefaultTimeZone(…)</code>, from 4.7; <code>InTimeZone(…)</code> on a trigger overrides it</td>
</tr>
<tr>
<td><code>s.NodeIdentifier = …</code></td>
<td><code>QuartzSchedulerOptions.InstanceId</code>, and <a href="#/quartz-4.x/tutorial/node-affinity"><code>PreferredNode</code></a> to pin a trigger to a node</td>
</tr>
<tr>
<td><code>s.MinPollingInterval</code></td>
<td><code>IdleWaitTime</code> — a ceiling, not a floor: see <a href="#/quartz-4.x/how-tos/coming-from-tickerq#there-is-no-polling-floor">below</a></td>
</tr>
<tr>
<td><code>s.FallbackIntervalChecker</code></td>
<td>the misfire handler, whose cadence follows <code>MisfireThreshold</code></td>
</tr>
<tr>
<td><code>SkipStaleCronOccurrencesOnStartup()</code></td>
<td>the <code>DoNothing</code> <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">misfire instruction</a>, per trigger</td>
</tr>
<tr>
<td><code>opt.AddOperationalStore(ef =&gt; …)</code></td>
<td><code>q.UsePersistentStore(s =&gt; s.UsePostgres(cs))</code> — <a href="#/quartz-4.x/tutorial/job-stores">ADO.NET, not EF Core</a></td>
</tr>
<tr>
<td><code>opt.AddDashboard()</code></td>
<td><code>services.AddQuartzDashboard()</code> + <code>app.MapQuartzDashboard()</code>, plus an authorization decision</td>
</tr>
<tr>
<td><code>opt.AddOpenTelemetryInstrumentation()</code></td>
<td><code>AddSource(QuartzInstrumentation.ActivitySourceName)</code> and <code>AddMeter(QuartzInstrumentation.MeterName)</code> — <a href="#/quartz-4.x/packages/opentelemetry-integration">no package needed</a></td>
</tr>
<tr>
<td><code>opt.WithJsonContext(AppJsonContext.Default)</code></td>
<td><code>q.AddJsonTypeInfoResolver(AppJsonContext.Default)</code> — <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">Publishing Trimmed and Native AOT</a></td>
</tr>
</tbody></table>
<h2 id="the-differences-that-bite">The differences that bite</h2>
<h3 id="the-cron-dialect-is-not-the-same-one">The cron dialect is not the same one</h3>
<table>
<thead>
<tr>
<th></th>
<th>TickerQ (<a href="https://github.com/atifaziz/NCrontab">NCrontab</a>)</th>
<th>Quartz (<a href="#/quartz-4.x/cron-expressions">reference</a>)</th>
</tr>
</thead>
<tbody><tr>
<td>Fields</td>
<td>six, seconds first; or five, expanded with a <code>0</code> seconds field</td>
<td>six or seven</td>
</tr>
<tr>
<td>Special characters</td>
<td><code>*</code>, <code>,</code>, <code>-</code>, <code>/</code>, digits and names</td>
<td>those, plus <code>L</code>, <code>W</code>, <code>#</code> and <code>H</code></td>
</tr>
<tr>
<td>Day fields</td>
<td><code>*</code> in both</td>
<td><strong>one of the two must be <code>?</code></strong> (the two are a union)</td>
</tr>
</tbody></table>
<ul>
<li><code>*/5 * * * * *</code> becomes <code>*/5 * * * * ?</code>; five-field <code>0 */6 * * *</code> becomes <code>0 0 0/6 * * ?</code>.</li>
<li>A five-field expression in the default format is an error naming the rewrite, not a silently different
schedule. <code>CronFormat.Unix</code> reads it as written.</li>
</ul>
<h3 id="there-is-no-polling-floor">There is no polling floor</h3>
<p>TickerQ's <code>MinPollingInterval</code> (one second by default) is the minimum pause between database polls, so it
bounds finer schedules. Quartz's <code>IdleWaitTime</code> (thirty seconds by default) is a ceiling: the thread waits
until the earliest trigger due within it, and a schedule change wakes it early. A seconds-level cron fires
at its stated cadence, including one TickerQ was rounding up. See
<a href="#/quartz-4.x/how-tos/external-leader#what-the-loop-costs-while-it-waits">What the loop costs while it waits</a>.</p>
<h3 id="time-zones-are-per-trigger-and-the-default-is-the-machine-s">Time zones are per trigger, and the default is the machine's</h3>
<p>Both default to the machine's zone (TickerQ's <code>SchedulerTimeZone</code>, Quartz's <code>TimeZoneInfo.Local</code>). From 4.7,
<code>q.UseDefaultTimeZone(…)</code> is the scheduler-wide setting: every cron, calendar-interval, daily and
recurrence trigger that names no zone takes it, and <code>InTimeZone(…)</code> on a trigger wins. On 4.6 and earlier,
set <code>InTimeZone(…)</code> on every trigger. See
<a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">The scheduler's default time zone</a>.</p>
<h3 id="a-missed-occurrence-is-a-decision-not-a-late-run">A missed occurrence is a decision, not a late run</h3>
<p>TickerQ's fallback sweep runs an overdue row late, unless <code>SkipStaleCronOccurrencesOnStartup()</code> drops
occurrences older than its threshold. Quartz decides per trigger:
<a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions"><code>FireAndProceed</code>, <code>IgnoreMisfires</code> or <code>DoNothing</code></a>.
The default <code>SmartPolicy</code> is <code>FireAndProceed</code> for cron (one catch-up, then on schedule). <code>DoNothing</code> is the
nearest to <code>SkipStaleCronOccurrencesOnStartup</code>, set per trigger instead of by a start-up sweep.</p>
<h3 id="retries-wait-in-the-store-not-in-the-worker">Retries wait in the store, not in the worker</h3>
<p>TickerQ retries inside the execution with a
<a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/Src/TickerExecutionTaskHandler.cs"><code>Task.Delay</code> between attempts</a>,
holding the worker slot and the row's lease, and ending with the process. A Quartz retry is a new fire time
in the store:</p>
<pre data-lang="csharp"><code>// Retries = 3, RetryIntervals = [30, 120, 600]
services.AddQuartz(q =&gt;
{
    q.AddJob&lt;CleanupJob&gt;(j =&gt; j.WithIdentity("cleanup"));
    q.AddTrigger&lt;CleanupJob&gt;(t =&gt; t
        .ForJob("cleanup")
        .WithCronSchedule("0 0 0/6 * * ?")
        .WithRetryPolicy(RetryPolicy.Explicit(
            TimeSpan.FromSeconds(30),
            TimeSpan.FromMinutes(2),
            TimeSpan.FromMinutes(10))));
});</code></pre>
<ul>
<li>The slot is released between attempts, a retry survives a node dying, and any node can run it.</li>
<li>Intervals are <code>TimeSpan</code>s, not integers.</li>
<li>A retry that would land at or after the next occurrence is dropped: a ten-minute wait on a five-minute
schedule does nothing. See <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a>.</li>
<li>When attempts run out, TickerQ marks the ticker failed; Quartz returns the trigger to its schedule and
reports it through
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up"><code>ITriggerListener.TriggerRetriesExhausted</code>, a log event, a counter and a final history row</a>.
From 4.3, <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out"><code>PauseTriggerWhenRetriesExhausted()</code></a>
stops it instead, paused with the error as the reason, which is closer to TickerQ's failed ticker.</li>
</ul>
<h3 id="concurrency-has-two-settings-and-one-of-them-can-be-the-cluster-s">Concurrency has two settings, and one of them can be the cluster's</h3>
<table>
<thead>
<tr>
<th>Limit</th>
<th>TickerQ</th>
<th>Quartz</th>
</tr>
</thead>
<tbody><tr>
<td>This process</td>
<td><code>MaxConcurrency</code> in <code>ConfigureScheduler</code></td>
<td>the thread pool size</td>
</tr>
<tr>
<td>One function or category</td>
<td><code>maxConcurrency</code> on <code>[TickerFunction]</code>, a <code>SemaphoreSlim</code> in the process</td>
<td>an execution group limit, optionally counted across every node sharing the store</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // s.MaxConcurrency = 16 — how much this process runs at once
    q.UseDefaultThreadPool(maxConcurrency: 16);

    // maxConcurrency on [TickerFunction] — how much of one category runs at once, except
    // that the scope is yours to choose
    q.UseExecutionLimits(limits =&gt;
    {
        limits.ForGroup("cleanup", maxConcurrent: 1, ExecutionLimitScope.Cluster);
    });
});</code></pre>
<p><code>[DisallowConcurrentExecution]</code> is narrower: one firing per job key at a time, cluster-wide with a persistent
store. From 4.3 an <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a> decides it per trigger: skip, buffer one, or cancel
the running firing. From 4.7 a simple trigger can
<a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measure its interval from completion</a>, so it never
overlaps itself at all.</p>
<h3 id="the-dashboard-will-not-start-until-you-say-who-may-reach-it">The dashboard will not start until you say who may reach it</h3>
<p>TickerQ's dashboard defaults to
<a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/authentication.mdx"><code>AuthMode.None</code></a>.
Quartz's fails before the web host binds a listener if the mapping has neither <code>RequireAuthorization</code> nor
<code>AllowAnonymous</code> and the host has no fallback policy. Add one call:
<code>app.MapQuartzDashboard().RequireAuthorization(…)</code> after <code>AddQuartzDashboard()</code>. See
<a href="#/quartz-4.x/packages/dashboard#production-hardening">Production hardening</a> for read-only mode and the job type
allow-list.</p>
<h3 id="chaining-and-its-condition">Chaining and its condition</h3>
<p>TickerQ's <code>RunCondition</code> becomes <a href="#/quartz-4.x/how-tos/job-continuations">a continuation</a>:
<code>StartAfter(parentTriggerKey, condition)</code> on the follow-up's trigger, held by the <strong>store</strong> in
<code>TriggerState.Awaiting</code> and released inside the parent's transaction. The parent is a <em>trigger's firing</em>,
not a row.</p>
<table>
<thead>
<tr>
<th>TickerQ <code>RunCondition</code></th>
<th>Quartz <code>ContinuationCondition</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>OnSuccess</code></td>
<td><code>OnSuccess</code></td>
</tr>
<tr>
<td><code>OnFailure</code></td>
<td><code>OnFailure</code></td>
</tr>
<tr>
<td><code>OnCancelled</code></td>
<td><code>OnCancellation</code></td>
</tr>
<tr>
<td><code>OnFailureOrCancelled</code></td>
<td><code>OnFailure</code> and <code>OnCancellation</code> combined; the enum is flags</td>
</tr>
<tr>
<td><code>OnAnyCompletedStatus</code></td>
<td><code>OnAnyOutcome</code></td>
</tr>
<tr>
<td><code>InProgress</code></td>
<td>none: a continuation is released by an outcome, and a running firing has none</td>
</tr>
<tr>
<td>—</td>
<td><code>OnVeto</code>, for a firing an <code>ITriggerListener</code> refused</td>
</tr>
</tbody></table>
<p>TickerQ's chaining is <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/job-chaining.mdx"><code>TimeTicker</code>-only</a>;
<code>JobChainingJobListener</code> works on job keys, so a cron trigger's job can have a follow-up.</p>
<h3 id="the-store-is-ado-net-not-ef-core">The store is ADO.NET, not EF Core</h3>
<p>TickerQ's <code>AddOperationalStore(ef =&gt; …)</code> adds tables to your <code>DbContext</code>. Quartz uses
<a href="#/quartz-4.x/db/">its own tables</a> (<code>QRTZ_</code>-prefixed, prefix configurable) with no <code>DbContext</code> or EF migration; create
them with <a href="#/quartz-4.x/quick-start#creating-and-initializing-the-database"><code>ProvisionSchema()</code></a> or the script for
your database. A schedule change is not part of <code>SaveChanges</code>; for one transaction with your data, use an
<a href="#/quartz-4.x/tutorial/job-stores">ambient transaction</a>.</p>
<h2 id="running-both-while-you-move">Running both while you move</h2>
<p>They are separate hosted services on separate schemas, so they can share a host. A recurring job registered
in both fires twice, unreported: remove it from one before adding it to the other.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/comparison">Comparison</a> — the two weighed against each other, sourced</li>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — the <code>ScheduleJob&lt;TJob, TInput&gt;</code> overloads in full</li>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a> — the retry policy and its rules</li>
<li><a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> — the dialect, and how to check an expression</li>
<li><a href="#/quartz-4.x/how-tos/trimming-and-native-aot">Publishing Trimmed and Native AOT</a> — the equivalent of <code>WithJsonContext</code></li>
</ul>
`
})
