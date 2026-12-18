// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/coming-from-hangfire", {
  ko: `<p>이 페이지는 <strong>Hangfire 1.8.25</strong> (<a href="https://github.com/HangfireIO/Hangfire/tree/v1.8.25">tag v1.8.25</a>)를 <code>Quartz.NET</code> 4.1로 맵니다. 서로에 대해 두 가지를 무게를 다루기 위해 비교를 참조하십시오. <a href="#/quartz-4.x/comparison">↗ 다른 스케줄러와 비교</a></p>
<p>주요 차이: Hangfire의 작업의 단위는 방법 호출입니다; Quartz의 유형입니다. <code>BackgroundJob.Enqueue(() =&gt; mailer.SendWelcome("ada@example.com"))</code>는 표현 나무를 직렬화하고 나중에 전화를 재생합니다. Quartz는 작업 유형과 데이터 맵을 저장하고 컨테이너는 각 서류에 대한 작업을 구축합니다.</p>
<pre data-lang="csharp"><code>// A Hangfire job is a method named by an expression tree; a Quartz job is a type. Its payload is a
// constructor-injected service, a JobDataMap entry, or — as here — the typed input of IJob&lt;TInput&gt;.
public sealed class SendWelcomeEmailJob : IJob&lt;string&gt;
{
    private readonly IMailer mailer;

    public SendWelcomeEmailJob(IMailer mailer) =&gt; this.mailer = mailer;

    public ValueTask Execute(IJobExecutionContext context, string emailAddress, CancellationToken cancellationToken = default)
    {
        return mailer.SendWelcome(emailAddress, cancellationToken);
    }
}</code></pre>
<p>메소드 인수는 <code>JobDataMap</code> 항목 또는 <code>IJob&lt;TInput&gt;</code>의 입력된 생성기 주입된 서비스입니다.</p>
<p>4.3에서 재회 작업도 할 수 있습니다. lambda, 그 서비스 매개 변수: <code>q.ScheduleJob("send-digest", (IMailer mailer, CancellationToken ct) =&gt; …, t =&gt; t.WithCronSchedule(…))</code>. 그것은 그것의 열쇠에 의해 저장됩니다, serialized 호출로, 그래서 각 노드는 그것을 기록합니다. <a href="#/quartz-4.x/tutorial/delegate-jobs">Delegate Jobs</a>를 참조하십시오.</p>
<h2 id="the-api-side-by-side">API, 측에 의해</h2>
<h3 id="scheduling">Scheduling</h3>
<table>
<thead>
<tr>
<th>Hangfire</th>
<th>Quartz.NET</th>
<th>주요특징</th>
</tr>
</thead>
<tbody><tr>
<td><code>BackgroundJob.Enqueue(() =&gt; …)</code></td>
<td><code>scheduler.ScheduleJob&lt;TJob, TInput&gt;(input, TimeSpan.Zero)</code> 또는 4.7 <a href="#/quartz-4.x/how-tos/one-off-job#a-stored-typed-job-run-now">scheduler.TriggerJob(jobKey, input)</a>에서 저장 된 작업</td>
<td>불이 지금 불이 켜져 있지 않는 트리거; <code>TriggerKey</code>과 두 대답</td>
</tr>
<tr>
<td><code>BackgroundJob.Schedule(() =&gt; …, TimeSpan)</code></td>
<td>지연과 같은 통화</td>
<td></td>
</tr>
<tr>
<td><code>BackgroundJob.Schedule(() =&gt; …, DateTimeOffset)</code></td>
<td>동일한 통화의 <code>DateTimeOffset</code> 과부하</td>
<td></td>
</tr>
<tr>
<td><code>BackgroundJob.Delete(jobId)</code></td>
<td><code>scheduler.UnscheduleJob(triggerKey)</code></td>
<td>반환된 <code>ScheduledOneOffJob</code>에 <code>TriggerKey</code> 핸들</td>
</tr>
<tr>
<td><code>BackgroundJob.Requeue(jobId)</code></td>
<td><code>scheduler.TriggerJob(jobKey)</code>, 선택적으로 <code>JobDataMap</code></td>
<td>다시 작업을 불이 켜집니다. requeue에 실패한 기록이 없습니다.</td>
</tr>
<tr>
<td><code>BackgroundJob.Reschedule(jobId, …)</code></td>
<td><code>scheduler.RescheduleJob(triggerKey, newTrigger)</code></td>
<td></td>
</tr>
<tr>
<td><code>BackgroundJob.ContinueJobWith(parentId, …)</code></td>
<td><code>.StartAfter(parentTriggerKey, condition)</code>을 따라 위로의 트리거에</td>
<td><a href="#/quartz-4.x/how-tos/coming-from-hangfire#continuations">Continuations</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>RecurringJob.AddOrUpdate(id, () =&gt; …, cron)</code></td>
<td><code>q.ScheduleJob&lt;T&gt;(t =&gt; t.WithIdentity(id).WithCronSchedule(…))</code> 또는 4.3 <a href="#/quartz-4.x/tutorial/delegate-jobs">q.ScheduleJob(id, lambda, t =&gt; t.WithCronSchedule(…))</a>에서</td>
<td>여섯 개의 cron 필드, 5 개가 아닌 다른 기본 시간대</td>
</tr>
<tr>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Cron.cs"><code>Cron.MinuteInterval(10)</code>, <code>Cron.HourInterval(6)</code>, <code>Cron.Daily(3, 0)</code></a></td>
<td>4.3, <code>t.WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(10)))</code>, <code>cron.Every(TimeSpan.FromHours(6))</code>, <code>cron.AtTime(new TimeOnly(3, 0))</code>에서</td>
<td>시간 또는 일의 분할을하지 않는 간격은 거의 뚫지 않는 대신</td>
</tr>
<tr>
<td>일시 중지 후 <code>BackgroundJob.Schedule(…, delay)</code>로 끝나는 작업</td>
<td>4.7에서 설명합니다. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">MeasureIntervalFromCompletion()</a>과 간단한 트리거.</td>
<td>저장은 다음 실행 때 실행를 완료, 그러나 종료, 그리고 한 번에 두 번 실행하지</td>
</tr>
<tr>
<td><code>RecurringJob.RemoveIfExists(id)</code></td>
<td><code>scheduler.DeleteJob(jobKey)</code> 또는 <code>UnscheduleJob</code>가 작업을 계속합니다.</td>
<td></td>
</tr>
<tr>
<td><code>RecurringJob.TriggerJob(id)</code></td>
<td><code>scheduler.TriggerJob(jobKey)</code></td>
<td></td>
</tr>
<tr>
<td><code>IBackgroundJobClient</code>, <code>IRecurringJobManager</code></td>
<td><code>IScheduler</code>, 주사</td>
<td>둘 다를 위한 1개의 공용영역; 각 일원은 기다릴 수 있습니다</td>
</tr>
</tbody></table>
<p><code>ScheduleJob</code>의 두 배 하중은 <code>TriggerKey</code>와 첫 번째 실행 시간으로 <code>ScheduledOneOffJob</code>를 돌려줍니다. 전체 대화가 한 번 취소 될 수 있도록 그룹화를위한 One-Off 작업을 참조하십시오. <a href="#/quartz-4.x/how-tos/one-off-job">↗ 일회성 작업</a></p>
<pre data-lang="csharp"><code>// BackgroundJob.Enqueue(() =&gt; mailer.SendWelcome("ada@example.com"))
await scheduler.ScheduleJob&lt;SendWelcomeEmailJob, string&gt;(
    "ada@example.com",
    TimeSpan.Zero,
    cancellationToken: cancellationToken);

// BackgroundJob.Schedule(() =&gt; mailer.SendWelcome("ada@example.com"), TimeSpan.FromDays(1))
ScheduledOneOffJob tomorrow = await scheduler.ScheduleJob&lt;SendWelcomeEmailJob, string&gt;(
    "ada@example.com",
    TimeSpan.FromDays(1),
    cancellationToken: cancellationToken);

// BackgroundJob.Delete(jobId) — the TriggerKey is the handle, and it is the trigger that goes
await scheduler.UnscheduleJob(tomorrow.TriggerKey, cancellationToken);</code></pre>
<p>재발견 작업은 작업이되고 그 트리거가, 새로운 cron 형식과 명시된 시간대와 함께 한 호출에 추가됩니다.</p>
<pre data-lang="csharp"><code>// RecurringJob.AddOrUpdate("nightly-import", () =&gt; importer.Run(), "0 2 * * *")
services.AddQuartz(q =&gt;
{
    // One call adds the job and its trigger, and the job takes the trigger's key.
    q.ScheduleJob&lt;NightlyImportJob&gt;(t =&gt; t
        .WithIdentity("nightly-import")
        // Six fields, seconds first. Prepend 0 to Hangfire's five, not '*', which fires
        // every second of the matching minute.
        .WithCronSchedule("0 0 2 * * *", x =&gt; x
            // Hangfire reads a cron in UTC unless RecurringJobOptions says otherwise; a
            // Quartz cron trigger reads it in the machine's local zone unless you say
            // otherwise. Say otherwise.
            .InTimeZone(TimeZoneInfo.Utc)));
});</code></pre>
<p><code>AddJob&lt;T&gt;</code>로 한 번 트리거가 추가되고 <code>AddTrigger&lt;T&gt;</code>로 각 트리거가 있습니다. <a href="#/quartz-4.x/packages/microsoft-di-integration#a-worked-configuration">Microsoft DI 통합</a>을 참조하십시오.</p>
<h3 id="attributes-and-filters">속성 및 필터</h3>
<table>
<thead>
<tr>
<th>Hangfire</th>
<th>Quartz.NET</th>
<th>주요특징</th>
</tr>
</thead>
<tbody><tr>
<td><code>[AutomaticRetry(Attempts = n)]</code></td>
<td>작업 유형에 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">[RetryPolicy(…)]</a>, 또는 트리거 <code>RetryPolicy</code></td>
<td>선택 : 정책없이 재향 군인이 없습니다. <a href="#/quartz-4.x/how-tos/coming-from-hangfire#retry-is-opt-in">Retry</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>[DisableConcurrentExecution(seconds)]</code></td>
<td><code>[DisallowConcurrentExecution]</code></td>
<td>아무 timeout, 아무것도 기다릴 수 없기 때문에; <a href="#/quartz-4.x/how-tos/coming-from-hangfire#disableconcurrentexecution-waits-disallowconcurrentexecution-does-not">아래</a> 참조</td>
</tr>
<tr>
<td><code>[Queue("critical")]</code></td>
<td>트리거 <code>.WithExecutionGroup("critical")</code>, <code>ServeExecutionGroups("critical")</code> 노드에서 실행</td>
<td>트리거에서, 작업 유형이 아닙니다. 한계가 경계합니다. <a href="#/quartz-4.x/how-tos/coming-from-hangfire#queues-become-execution-groups">Queues</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>[JobDisplayName("…")]</code></td>
<td>작업이나 트리거에서 <code>.WithDescription("…")</code></td>
<td></td>
</tr>
<tr>
<td><code>[LatencyTimeout(seconds)]</code> — 시작이 너무 오래 기다리는 일을 삭제</td>
<td><code>DoNothing</code>의 불 명령 <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">↗ 실행 누락 처리 지침</a></td>
<td>어떤 것을 삭제하지 않고 발생하지 않는 건너뛰기</td>
</tr>
<tr>
<td><code>GlobalJobFilters.Filters.Add(…)</code></td>
<td>업무 실행 중첩, 또는 작업 리스너 <a href="#/quartz-4.x/tutorial/job-execution-middleware">↗ 작업 실행 미들웨어</a> <a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">↗ 트리거 및 작업 리스너</a></td>
<td>midware는 실행을 포장합니다. 리스너는 그것을 관찰합니다.</td>
</tr>
<tr>
<td><code>PerformContext</code></td>
<td><code>IJobExecutionContext</code></td>
<td></td>
</tr>
<tr>
<td><code>context.WriteProgressBar()</code> (<a href="https://github.com/pieceofsummer/Hangfire.Console">Hangfire.Console</a>)</td>
<td><code>context.ReportProgress(percent, message)</code></td>
<td>현재 실행에 표시; 진행 및 실행 로그를 참조 <a href="#/quartz-4.x/how-tos/progress-and-execution-logs">↗ 진행 상황과 실행 로그</a></td>
</tr>
<tr>
<td><code>context.WriteLine(…)</code> (Hangfire.Console)</td>
<td><code>q.UseExecutionLogCapture()</code>와 함께 주사 된 <code>ILogger</code></td>
<td>행은 로깅뿐만 아니라 실행의 역사 행에 이동</td>
</tr>
<tr>
<td><code>CancellationToken</code> 매개 변수</td>
<td><code>Execute</code>의 <code>CancellationToken</code> 매개변수</td>
<td><code>IJobExecutionContext.CancellationToken</code>과 동일한 토큰을 설명합니다. <code>Interrupt</code> 및 <code>InterruptFireInstance</code>에 의해 취소.</td>
</tr>
</tbody></table>
<h3 id="hosting-and-configuration">호스팅 및 구성</h3>
<table>
<thead>
<tr>
<th>Hangfire</th>
<th>Quartz.NET</th>
</tr>
</thead>
<tbody><tr>
<td><code>services.AddHangfire(x =&gt; x.UseSqlServerStorage(cs))</code></td>
<td><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(s =&gt; s.UseSqlServer(cs)))</code></td>
</tr>
<tr>
<td><code>services.AddHangfireServer()</code></td>
<td><code>builder.AddQuartzHostedService()</code></td>
</tr>
<tr>
<td><code>BackgroundJobServerOptions.WorkerCount</code></td>
<td><code>q.UseDefaultThreadPool(maxConcurrency: n)</code></td>
</tr>
<tr>
<td><code>BackgroundJobServerOptions.Queues</code></td>
<td><code>q.ServeExecutionGroups("critical", "default")</code>, 또는 <code>Scheduler:ServedExecutionGroups</code>를 설명합니다. <a href="#/quartz-4.x/how-tos/coming-from-hangfire#queues-become-execution-groups">아래</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>BackgroundJobServerOptions.ServerTimeout</code></td>
<td>클러스터링 옵션 <code>CheckinInterval</code> 및 <code>CheckinMisfireThreshold</code> — 체크 인 조정 <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#tuning-the-check-in">↗ 체크 인을 조정하는 설명</a></td>
</tr>
<tr>
<td><code>SchedulePollingInterval</code></td>
<td><code>IdleWaitTime</code> - 천장, 진드기지 않음 : Sub-minute 일정을 참조하십시오. <a href="#/quartz-4.x/how-tos/coming-from-hangfire#sub-minute-schedules-behave-differently">↗ Sub-minute 스케줄을 다르게</a></td>
</tr>
<tr>
<td><code>JobStorage.Current.JobExpirationTimeout</code></td>
<td><a href="#/quartz-4.x/how-tos/coming-from-hangfire#job-expiration-is-not-history-retention"><code>ExecutionHistoryOptions.Retention</code></a>을 설명합니다. 다른 것; Retention을 참조하십시오.</td>
</tr>
<tr>
<td><code>app.UseHangfireDashboard(path, options)</code></td>
<td><code>app.MapQuartzDashboard()</code> — 권한 결정 없이 시작되지 않습니다</td>
</tr>
<tr>
<td><code>IDashboardAuthorizationFilter</code></td>
<td>맵 사이트에 <code>RequireAuthorization(policy)</code></td>
</tr>
<tr>
<td><code>DashboardOptions.IsReadOnlyFunc</code></td>
<td><code>QuartzDashboardOptions.ReadOnly</code></td>
</tr>
<tr>
<td>SQL Server 저장 자체 스키마를 만드는</td>
<td><code>ProvisionSchema()</code>, 기본값으로 꺼집니다. <a href="#/quartz-4.x/quick-start#creating-and-initializing-the-database">↗ 데이터베이스 생성과 초기화</a></td>
</tr>
</tbody></table>
<h2 id="the-differences-that-bite">비트의 차이</h2>
<h3 id="a-cron-expression-has-six-fields-and-a-different-default-time-zone">cron expression에는 6개의 필드가 있으며, 다른 기본 시간대가 있습니다</h3>
<table>
<thead>
<tr>
<th></th>
<th>Hangfire (<a href="https://github.com/HangfireIO/Cronos">Cronos</a>)</th>
<th>Quartz (<a href="#/quartz-4.x/cron-expressions">reference</a>)</th>
</tr>
</thead>
<tbody><tr>
<td>필드</td>
<td>5, 또는 6을 주요 초 필드로</td>
<td>6 또는 7, 초를 먼저</td>
</tr>
<tr>
<td>Day 필드</td>
<td>제한 사항 모두 설명합니다. 그들의 교차점.</td>
<td><code>*</code> 또는 <code>?</code>는 아무것도 제한하지 않습니다. 제한 : 그들의 조합</td>
</tr>
<tr>
<td>주간 번호의 일별 번호</td>
<td>일요일 <code>0</code>입니다.</td>
<td>일요일 <code>1</code>입니다.</td>
</tr>
<tr>
<td>기본 시간대</td>
<td>UTC (<a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/RecurringJobOptions.cs"><code>RecurringJobOptions.TimeZone</code></a>)</td>
<td><code>TimeZoneInfo.Local</code>, 또는 4.7의 스케줄러의 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">DefaultTimeZone</a></td>
</tr>
</tbody></table>
<ul>
<li><code>q.UseDefaultTimeZone(TimeZoneInfo.Utc)</code>은 각 트리거를 사용하여 지역 Hangfire의 기본을 지명하지 않도록 <code>InTimeZone</code>가 각에 동일한 순간에 마이그레이션 된 일정 실행를 제공합니다.</li>
<li>Hangfire의 <code>0 2 * * *</code>은 Quartz의 <code>0 0 2 * * *</code>입니다. <code>*</code>가 아닌 <code>0</code>를 미리 설치했습니다. <code>*</code> 초 필드는 매 초마다 매칭 된 분과 <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield">QZ0007</a>의 경고를 매번 불립니다.</li>
<li>이름으로 주일을 작성합니다. <code>1</code>은 여기 Hangfire와 일요일에 월요일입니다. <code>MON</code>는 모두 월요일입니다. 다른 .NET Cron 라이브러리에서 나온 표현이 있다면 참조하세요. <a href="#/quartz-4.x/cron-expressions#if-your-expressions-came-from-another-net-cron-library">↗ 표현이 다른 .NET cron 라이브러리에서 나온 경우</a></li>
<li>Hangfire의 <code>0 2 13 * FRI</code> 실행는 금요일 13 일. Quartz의 <code>0 0 2 13 * FRI</code> 실행는 13 일과 매주 금요일에.</li>
<li>모든 트리거에 <code>InTimeZone(TimeZoneInfo.Utc)</code>을 설정하면 이동합니다. 그렇지 않으면 서버에서 UTC가 아닌 다른 시간에서 실행, 그리고 두 번 또는 2 일 동안 모든 상쇄 변화가 발생했습니다.</li>
<li><a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">CronFormat.Unix</a>은 다섯 필드 양식을 유지합니다. 형식은 명시되지 않습니다. 검출되지 않은 경우 : 기본 형식의 5 필드 문자열은 다시 쓰기를 naming 오류입니다.</li>
</ul>
<h3 id="sub-minute-schedules-behave-differently">Sub-minute 스케줄을 다르게</h3>
<p>Hangfire는 설문 조사에서 작업를 재개, <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJobServerOptions.cs">BackgroundJobServerOptions.SchedulePollingInterval</a> (기본적으로 15 초), 문서는 분 기반으로 작업을 재개. Quartz는 다음 <code>IdleWaitTime</code> (기본적으로 세분화 초) 내에 트리거를 인수하고 귀를 기다립니다. 일정 변경은 일찍 일어나. <code>IdleWaitTime</code> 제한 유휴 시간, 곧 트리거 불이 얼마나, 그래서 초 필드는 영광. Quartz의 명시된 cadence에서 분의 실행을 둥글게 묶은 표현식 Hangfire. 반복 비용을 보고 대기 중. <a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">↗ documents recurring jobs as minute-based</a> <a href="#/quartz-4.x/how-tos/external-leader#what-the-loop-costs-while-it-waits">↗ 반복 비용이 들지만 대기 중입니다</a></p>
<h3 id="misfires-are-decided-per-trigger-not-per-job">Misfires는 트리거 당 결정, 일 당 아닙니다</h3>
<p>Hangfire의 <code>MisfireHandlingMode</code>은 재발견 작업 당입니다. Quartz의 불쾌한 지시는 트리거 당이고 트리거 종류에 의해 다릅니다: <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">↗ 실행 누락 처리 지침</a></p>
<table>
<thead>
<tr>
<th><code>MisfireHandlingMode</code></th>
<th>가장 가까운 <code>CronTriggerMisfireInstruction</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Relaxed</code> — 일이지만 많은 발생이 놓쳤다.</td>
<td><code>FireAndProceed</code> - 한 캐치 업, 그 다음 일정 이력서</td>
</tr>
<tr>
<td><code>Strict</code>을 설명합니다. — 1 일 1은 미사일 발생 당.</td>
<td><code>IgnoreMisfires</code> - 모든 놓은 발생, 수영장만큼 빠르면</td>
</tr>
<tr>
<td><code>Ignorable</code>을 설명합니다. - none.</td>
<td><code>DoNothing</code> — 다음의 예정된 발생에 건너뛰기</td>
</tr>
</tbody></table>
<ul>
<li>기본적으로 일치: Hangfire의는 <code>Relaxed</code>이고, Quartz의 <code>SmartPolicy</code>는 Cron 트리거를 위한 <code>FireAndProceed</code>를 의미합니다.</li>
<li>"Late"는 Hangfire의 polling 간격이며 Quartz의 <code>MisfireThreshold</code>은 작업 저장소에 있습니다. ADO.NET 저장소의 경우 1 분, 메모리에서 5 초.</li>
</ul>
<h3 id="disableconcurrentexecution-waits-disallowconcurrentexecution-does-not"><code>DisableConcurrentExecution</code> 대기 <code>[DisallowConcurrentExecution]</code>는하지 않습니다</h3>
<p>Hangfire의 속성은 타임 아웃으로 분산 잠금을 걸립니다; <code>DistributedLockTimeoutException</code>을 던져하는 노동자, <code>AutomaticRetry</code> 다음 retries. Quartz의 속성은 타임 아웃이 없습니다 : 작업 키 실행의 실행 동안 다른 트리거는 <code>Blocked</code>이며, 완료되지 않고 노동자가 점유됩니다. 엑서스를 저장하면, 클러스터가 가득합니다. <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/DisableConcurrentExecutionAttribute.cs">↗ throws DistributedLockTimeoutException</a></p>
<p>4.3에서 트리거는 그 작업 대신 결정할 수 있습니다., 오버랩 정책: <code>BufferOne</code>은 실행 한 끝까지 1 개의 실행를 보유, <code>Skip</code>는 그것을 떨어 뜨릴, <code>CancelPrevious</code>는 실행을 중단. 4.7에서 간단한 트리거는 완료에서 간격을 측정 할 수 있으므로 전혀 극복하지 마십시오. <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a> <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></p>
<h3 id="queues-become-execution-groups">Queues가 실행 그룹이 되다</h3>
<p>Hangfire의 <code>[Queue]</code>은 작업과 서버가 큐 이름에 가입합니다. Quartz의 실행 그룹은 트리거의 이름입니다. 노드는 그룹을 거부하거나, 구독이 아닌 그룹을 거부합니다. 그룹에 한계는 실행하는 방법의 한계를 경계합니다. <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a> <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></p>
<pre data-lang="csharp"><code>// [Queue("reports")] on the job, plus a server that subscribes to that queue
services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ReportingJob&gt;(j =&gt; j.WithIdentity("monthly-report"));
    q.AddTrigger&lt;ReportingJob&gt;(t =&gt; t
        .ForJob("monthly-report")
        .WithCronSchedule("0 0 3 1 * ?")
        .WithExecutionGroup("reports"));

    // The server side of BackgroundJobServerOptions.Queues: this node runs "reports" triggers
    // and nothing else. Leave it out on a node that runs everything.
    q.ServeExecutionGroups("reports");

    q.UseExecutionLimits(limits =&gt;
    {
        // Two at a time across every node sharing the store, rather than two per process.
        limits.ForGroup("reports", maxConcurrent: 2, ExecutionLimitScope.Cluster);
    });
});</code></pre>
<ul>
<li><code>ExecutionLimitScope.Cluster</code>은 클러스터(Hangfire's 동등한 것)의 한계를 <code>Hangfire.Throttling</code>, Business tier에 계산합니다.</li>
<li>그룹은 트리거에, 작업 유형에 아닙니다: 한 작업은 여러 그룹에서 실행할 수 있습니다.</li>
<li>대기중인 라이브 노드가없는 그룹; 상태 검사 및 대쉬보드는 이렇게 말했습니다. Hangfire의 동등은 서버가 들을 수 없습니다.</li>
<li>Ungrouped 트리거는 <code>_</code> 그룹입니다. <code>critical</code>를 단독으로 사용하는 노드는 실행되지 않습니다.</li>
<li>특정 기계에서 실행하려면 <a href="#/quartz-4.x/tutorial/node-affinity">PreferredNode</a>을 가진 인스턴스에 트리거를 핀으로 꼿습니다.</li>
</ul>
<h3 id="retry-is-opt-in">Retry가 opt-in입니다</h3>
<p>Hangfire의 <code>AutomaticRetryAttribute</code>은 <code>GlobalJobFilters</code>에 기본적으로 있습니다. 각 작업은 10 번을 차지합니다. Quartz는 정책이 적용될 때만 반송합니다: 트리거의 소유, 작업 유형의 <code>[RetryPolicy]</code>, 또는 스케줄러의 기본. 속성은 <code>[AutomaticRetry]</code>의 반대입니다 :</p>
<pre data-lang="csharp"><code>// [AutomaticRetry(Attempts = 3, DelaysInSeconds = new[] { 60, 300, 900 })]
[RetryPolicy("00:01:00", "00:05:00", "00:15:00")]
public sealed class NightlyImportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<p><code>UseDefaultRetryPolicy</code>은 글로벌 필터의 부분입니다.</p>
<pre data-lang="csharp"><code>// GlobalJobFilters.Filters.Add(new AutomaticRetryAttribute { Attempts = 10 })
services.AddQuartz(q =&gt;
{
    // Every trigger whose own policy and job type name none.
    q.UseDefaultRetryPolicy(RetryPolicy.Exponential(
        maxAttempts: 10,
        initialDelay: TimeSpan.FromSeconds(15),
        factor: 2,
        maxDelay: TimeSpan.FromHours(1),
        jitter: 0.2));
});</code></pre>
<ul>
<li>트리거의 자신의 정책은 작업 유형의 비트를, 그래서 하나의 작업의 두 트리거는 다르게 재시동할 수 있습니다.</li>
<li>예정된 재량은 트리거에 저장되므로 재시작과 노드가 실행됩니다.</li>
<li><code>Exponential</code>의 다섯 번째 인수로 지터를 지정할 때만 Hangfire처럼 대기 시간을 분산합니다. 그 외에는 정확히 지정된 시간만큼 기다립니다.</li>
<li>재try는 트리거의 다음 발생을 방해하지 않으며 실행은 오류가 없으며 재부는 반복적인 수를 사용하지 않습니다. 시도가 실행되면 <code>ITriggerListener.TriggerRetriesExhausted</code>, 로그 이벤트, 카운터 및 최종 역사 행 보고서; 행에는 대쉬보드의 다시 버튼, 리큐어의 해당성을 가지고 있습니다. 4.4에서 기록 입력이 기록될 때 런의 입력을 다시 전달합니다. 정책이 올 때 알아라. <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">↗ 실행의 입력을 기록합니다</a> <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up">↗ 정책이 포기할 때</a></li>
<li>4.3에서 <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">PauseTriggerWhenRetriesExhausted()</a>은 트리거를 포기하고 오류가 발생하므로 재발급 작업이 <code>Failed</code>를 다시 수용 할 때까지 중단됩니다.</li>
</ul>
<h3 id="continuations">후속 작업</h3>
<p><code>ContinueJobWith</code> (<code>JobContinuationOptions</code>, 기본 <code>OnlyOnSucceededState</code>)은 연속성이 됩니다: <code>StartAfter(parentTriggerKey, condition)</code>로 트리거, <code>TriggerState.Awaiting</code> 저장소에 의해 개최 및 부모의 거래 내부에 발표. <code>OnSuccess</code>는 기본입니다. <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></p>
<ul>
<li>부모는 트리거를 실행, 작동하지 않습니다. <code>TriggerKey</code>을 사용 하 여 1 호출 하중 반환; 여러 트리거와 작업에 대 한, 한을 기다려.</li>
<li>조건이 다릅니다. <code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancellation</code> 및 <code>OnVeto</code>는 플래그 (<code>OnFailure | OnCancellation</code>는 회원이 필요하지 않습니다). <code>OnlyOnDeletedState</code> : Quartz은 삭제할 작업 기록을 유지합니다.</li>
<li>재순환 조건 사슬을 위해 <code>JobChainingJobListener</code>을 동일한 조건으로 사용합니다. 모든 완료에 대한 링크 실행이지만 메모리에서 라이브 : 모든 시작에 재등록, 그리고 부모를 ran 노드에서 후속 실행.</li>
</ul>
<h3 id="job-expiration-is-not-history-retention">작업 만료는 역사 유지가 아닙니다</h3>
<p>Hangfire의 <code>JobStorage.Current.JobExpirationTimeout</code>은 성공하고 삭제 된 작업 기록을 1 일 동안 유지; 실패 한 것은 결코 만료되지 않고 대쉬보드에 머물. Quartz는 작업 기록을 유지하지 않습니다 : 실행의 방화관절 행은 완료되면 삭제됩니다. 기본으로 기억에 남는 실행 역사는, 24 시간 동안 스케줄러 당 2,000 항목 (<code>ExecutionHistoryOptions.Retention</code>, <code>MaxEntriesPerScheduler</code>). 그것은 최근의 행동 전망입니다; 당신의 로깅 파이프라인에 있는 튼튼한 기록을 지킵니다. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></p>
<h3 id="the-dashboard-is-fail-closed">대쉬보드가 실패합니다</h3>
<p>Hangfire의 대쉬보드는 기본적으로 localhost에서 읽기 가능합니다. Quartz의 맵핑이 <code>RequireAuthorization</code> 또는 <code>AllowAnonymous</code>가 의미하는 경우, 시작부터 애플리케이션을 중지합니다. <a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">↗ readable from localhost by default</a></p>
<pre data-lang="csharp"><code>// app.UseHangfireDashboard("/hangfire", new DashboardOptions { Authorization = [ ... ] })
app.MapQuartzDashboard().RequireAuthorization("QuartzOperators");</code></pre>
<p>읽기 전용 모드와 작업 유형 허용 목록을 위해 <a href="#/quartz-4.x/packages/dashboard#production-hardening">생산 경화</a>를 참조하십시오.</p>
<h3 id="what-once-means">"once"는 의미</h3>
<p>Hangfire는 예외 또는 종료에 의해 중단 된 작업을 다시 보냅니다. 따라서 re-entrant 메소드를 요청합니다. Quartz에서 노드가 손실된 실행는 <code>RequestRecovery()</code>로 복구를 요청하지 않는 한 작업이 반복되지 않습니다. 안전한 재 실행을 위해 작업 쓰기; 최고의 연습을 참조하십시오. <a href="https://docs.hangfire.io/en/latest/best-practices.html">↗ asks for re-entrant methods</a> <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">↗ 복구에 대해 물어</a> <a href="#/best-practices#assume-the-job-will-run-more-than-once">↗ 작업이 한 번 이상 실행되도록</a></p>
<h2 id="running-both-while-you-move">이동 중에 모두 실행</h2>
<p>별도의 스키마에 별도의 호스팅 서비스이므로 호스트를 공유 할 수 있습니다. 두 번 실행에 등록 된 재회 작업, 비출: Quartz에 추가하기 전에 Hangfire에서 각 일정을 제거.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>비교 — 두 가지는 서로에 대해 무게를 달고, sourced <a href="#/quartz-4.x/comparison">↗ 다른 스케줄러와 비교</a></li>
<li>한 오프 작업 설명 — 전체 <code>ScheduleJob&lt;TJob, TInput&gt;</code> 과부하. <a href="#/quartz-4.x/how-tos/one-off-job">↗ 일회성 작업</a></li>
<li>재난 작업 — 재난 정책 및 규칙 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a>에 대해 설명합니다. — <code>[Queue]</code>이 되는 것.</li>
<li><a href="#/quartz-4.x/migration-guide">마이그레이션 가이드</a> - Quartz 3.x에서 이동을 위해 오히려 Hangfire에서</li>
</ul>
`,
  en: `<p>This page maps <strong>Hangfire 1.8.25</strong> (<a href="https://github.com/HangfireIO/Hangfire/tree/v1.8.25">tag <code>v1.8.25</code></a>)
to Quartz.NET 4.1. To weigh the two against each other, see <a href="#/quartz-4.x/comparison">Comparison</a>.</p>
<p>The main difference: <strong>Hangfire's unit of work is a method call; Quartz's is a type.</strong>
<code>BackgroundJob.Enqueue(() =&gt; mailer.SendWelcome("ada@example.com"))</code> serializes an expression tree and
replays the call later. Quartz stores a job type and a data map, and the container builds the job for each
firing:</p>
<pre data-lang="csharp"><code>// A Hangfire job is a method named by an expression tree; a Quartz job is a type. Its payload is a
// constructor-injected service, a JobDataMap entry, or — as here — the typed input of IJob&lt;TInput&gt;.
public sealed class SendWelcomeEmailJob : IJob&lt;string&gt;
{
    private readonly IMailer mailer;

    public SendWelcomeEmailJob(IMailer mailer) =&gt; this.mailer = mailer;

    public ValueTask Execute(IJobExecutionContext context, string emailAddress, CancellationToken cancellationToken = default)
    {
        return mailer.SendWelcome(emailAddress, cancellationToken);
    }
}</code></pre>
<p>A method argument becomes a constructor-injected service, a <code>JobDataMap</code> entry, or the typed input of
<code>IJob&lt;TInput&gt;</code>.</p>
<p>From 4.3 a recurring job can also be a lambda, with its services as parameters:
<code>q.ScheduleJob("send-digest", (IMailer mailer, CancellationToken ct) =&gt; …, t =&gt; t.WithCronSchedule(…))</code>.
It is stored by its key, not as a serialized call, so every node registers it. See
<a href="#/quartz-4.x/tutorial/delegate-jobs">Delegate Jobs</a>.</p>
<h2 id="the-api-side-by-side">The API, side by side</h2>
<h3 id="scheduling">Scheduling</h3>
<table>
<thead>
<tr>
<th>Hangfire</th>
<th>Quartz.NET</th>
<th>Difference</th>
</tr>
</thead>
<tbody><tr>
<td><code>BackgroundJob.Enqueue(() =&gt; …)</code></td>
<td><code>scheduler.ScheduleJob&lt;TJob, TInput&gt;(input, TimeSpan.Zero)</code>, or from 4.7 <a href="#/quartz-4.x/how-tos/one-off-job#a-stored-typed-job-run-now"><code>scheduler.TriggerJob(jobKey, input)</code></a> for a stored job</td>
<td>a trigger that fires now, not a queue entry; both answer with its <code>TriggerKey</code></td>
</tr>
<tr>
<td><code>BackgroundJob.Schedule(() =&gt; …, TimeSpan)</code></td>
<td>the same call with the delay</td>
<td></td>
</tr>
<tr>
<td><code>BackgroundJob.Schedule(() =&gt; …, DateTimeOffset)</code></td>
<td>the <code>DateTimeOffset</code> overload of the same call</td>
<td></td>
</tr>
<tr>
<td><code>BackgroundJob.Delete(jobId)</code></td>
<td><code>scheduler.UnscheduleJob(triggerKey)</code></td>
<td>the <code>TriggerKey</code> on the returned <code>ScheduledOneOffJob</code> is the handle</td>
</tr>
<tr>
<td><code>BackgroundJob.Requeue(jobId)</code></td>
<td><code>scheduler.TriggerJob(jobKey)</code>, optionally with a <code>JobDataMap</code></td>
<td>fires the job again now; there is no failed record to requeue</td>
</tr>
<tr>
<td><code>BackgroundJob.Reschedule(jobId, …)</code></td>
<td><code>scheduler.RescheduleJob(triggerKey, newTrigger)</code></td>
<td></td>
</tr>
<tr>
<td><code>BackgroundJob.ContinueJobWith(parentId, …)</code></td>
<td><code>.StartAfter(parentTriggerKey, condition)</code> on the follow-up's trigger</td>
<td>see <a href="#/quartz-4.x/how-tos/coming-from-hangfire#continuations">Continuations</a></td>
</tr>
<tr>
<td><code>RecurringJob.AddOrUpdate(id, () =&gt; …, cron)</code></td>
<td><code>q.ScheduleJob&lt;T&gt;(t =&gt; t.WithIdentity(id).WithCronSchedule(…))</code>, or from 4.3 <a href="#/quartz-4.x/tutorial/delegate-jobs"><code>q.ScheduleJob(id, lambda, t =&gt; t.WithCronSchedule(…))</code></a></td>
<td>six cron fields, not five, and a different default time zone</td>
</tr>
<tr>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Cron.cs"><code>Cron.MinuteInterval(10)</code>, <code>Cron.HourInterval(6)</code>, <code>Cron.Daily(3, 0)</code></a></td>
<td>from 4.3, <code>t.WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(10)))</code>, <code>cron.Every(TimeSpan.FromHours(6))</code>, <code>cron.AtTime(new TimeOnly(3, 0))</code></td>
<td>an interval that does not divide the hour or day throws instead of firing unevenly</td>
</tr>
<tr>
<td>A job that ends with <code>BackgroundJob.Schedule(…, delay)</code> to run again after a pause</td>
<td>from 4.7, a simple trigger with <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion"><code>MeasureIntervalFromCompletion()</code></a></td>
<td>the store schedules the next run when the firing completes, however it ended, and never runs it twice at once</td>
</tr>
<tr>
<td><code>RecurringJob.RemoveIfExists(id)</code></td>
<td><code>scheduler.DeleteJob(jobKey)</code>, or <code>UnscheduleJob</code> to keep the job</td>
<td></td>
</tr>
<tr>
<td><code>RecurringJob.TriggerJob(id)</code></td>
<td><code>scheduler.TriggerJob(jobKey)</code></td>
<td></td>
</tr>
<tr>
<td><code>IBackgroundJobClient</code>, <code>IRecurringJobManager</code></td>
<td><code>IScheduler</code>, injected</td>
<td>one interface for both; every member is awaitable</td>
</tr>
</tbody></table>
<p>Both <code>ScheduleJob</code> overloads return a <code>ScheduledOneOffJob</code> with the <code>TriggerKey</code> and the first fire time;
see <a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> for grouping them so a whole conversation can be cancelled at once.</p>
<pre data-lang="csharp"><code>// BackgroundJob.Enqueue(() =&gt; mailer.SendWelcome("ada@example.com"))
await scheduler.ScheduleJob&lt;SendWelcomeEmailJob, string&gt;(
    "ada@example.com",
    TimeSpan.Zero,
    cancellationToken: cancellationToken);

// BackgroundJob.Schedule(() =&gt; mailer.SendWelcome("ada@example.com"), TimeSpan.FromDays(1))
ScheduledOneOffJob tomorrow = await scheduler.ScheduleJob&lt;SendWelcomeEmailJob, string&gt;(
    "ada@example.com",
    TimeSpan.FromDays(1),
    cancellationToken: cancellationToken);

// BackgroundJob.Delete(jobId) — the TriggerKey is the handle, and it is the trigger that goes
await scheduler.UnscheduleJob(tomorrow.TriggerKey, cancellationToken);</code></pre>
<p>A recurring job becomes a job and its trigger, added in one call, with a new cron format and an explicit
time zone:</p>
<pre data-lang="csharp"><code>// RecurringJob.AddOrUpdate("nightly-import", () =&gt; importer.Run(), "0 2 * * *")
services.AddQuartz(q =&gt;
{
    // One call adds the job and its trigger, and the job takes the trigger's key.
    q.ScheduleJob&lt;NightlyImportJob&gt;(t =&gt; t
        .WithIdentity("nightly-import")
        // Six fields, seconds first. Prepend 0 to Hangfire's five, not '*', which fires
        // every second of the matching minute.
        .WithCronSchedule("0 0 2 * * *", x =&gt; x
            // Hangfire reads a cron in UTC unless RecurringJobOptions says otherwise; a
            // Quartz cron trigger reads it in the machine's local zone unless you say
            // otherwise. Say otherwise.
            .InTimeZone(TimeZoneInfo.Utc)));
});</code></pre>
<p>A job that several triggers fire is added once with <code>AddJob&lt;T&gt;</code>, and each trigger with <code>AddTrigger&lt;T&gt;</code>;
see <a href="#/quartz-4.x/packages/microsoft-di-integration#a-worked-configuration">Microsoft DI Integration</a>.</p>
<h3 id="attributes-and-filters">Attributes and filters</h3>
<table>
<thead>
<tr>
<th>Hangfire</th>
<th>Quartz.NET</th>
<th>Difference</th>
</tr>
</thead>
<tbody><tr>
<td><code>[AutomaticRetry(Attempts = n)]</code></td>
<td><a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default"><code>[RetryPolicy(…)]</code></a> on the job type, or <code>RetryPolicy</code> on a trigger</td>
<td><strong>opt-in</strong>: nothing is retried without a policy; see <a href="#/quartz-4.x/how-tos/coming-from-hangfire#retry-is-opt-in">Retry</a></td>
</tr>
<tr>
<td><code>[DisableConcurrentExecution(seconds)]</code></td>
<td><code>[DisallowConcurrentExecution]</code></td>
<td>no timeout, because nothing waits; see <a href="#/quartz-4.x/how-tos/coming-from-hangfire#disableconcurrentexecution-waits-disallowconcurrentexecution-does-not">below</a></td>
</tr>
<tr>
<td><code>[Queue("critical")]</code></td>
<td><code>.WithExecutionGroup("critical")</code> on the trigger, and <code>ServeExecutionGroups("critical")</code> on the nodes that run it</td>
<td>on the trigger, not the job type; a limit bounds it. See <a href="#/quartz-4.x/how-tos/coming-from-hangfire#queues-become-execution-groups">Queues</a></td>
</tr>
<tr>
<td><code>[JobDisplayName("…")]</code></td>
<td><code>.WithDescription("…")</code> on the job or trigger</td>
<td></td>
</tr>
<tr>
<td><code>[LatencyTimeout(seconds)]</code> — delete a job that waited too long to start</td>
<td>the <code>DoNothing</code> <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">misfire instruction</a></td>
<td>skips that occurrence rather than deleting anything</td>
</tr>
<tr>
<td><code>GlobalJobFilters.Filters.Add(…)</code></td>
<td><a href="#/quartz-4.x/tutorial/job-execution-middleware">job execution middleware</a>, or a <a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">job listener</a></td>
<td>middleware wraps the execution; a listener observes it</td>
</tr>
<tr>
<td><code>PerformContext</code></td>
<td><code>IJobExecutionContext</code></td>
<td></td>
</tr>
<tr>
<td><code>context.WriteProgressBar()</code> (<a href="https://github.com/pieceofsummer/Hangfire.Console">Hangfire.Console</a>)</td>
<td><code>context.ReportProgress(percent, message)</code></td>
<td>shown on Currently Executing; see <a href="#/quartz-4.x/how-tos/progress-and-execution-logs">Progress and Execution Logs</a></td>
</tr>
<tr>
<td><code>context.WriteLine(…)</code> (Hangfire.Console)</td>
<td>an injected <code>ILogger</code>, with <code>q.UseExecutionLogCapture()</code></td>
<td>the lines go to your logging as well, and onto the execution's history row</td>
</tr>
<tr>
<td>a <code>CancellationToken</code> parameter</td>
<td>the <code>CancellationToken</code> parameter of <code>Execute</code></td>
<td>same token as <code>IJobExecutionContext.CancellationToken</code>; cancelled by <code>Interrupt</code> and <code>InterruptFireInstance</code></td>
</tr>
</tbody></table>
<h3 id="hosting-and-configuration">Hosting and configuration</h3>
<table>
<thead>
<tr>
<th>Hangfire</th>
<th>Quartz.NET</th>
</tr>
</thead>
<tbody><tr>
<td><code>services.AddHangfire(x =&gt; x.UseSqlServerStorage(cs))</code></td>
<td><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(s =&gt; s.UseSqlServer(cs)))</code></td>
</tr>
<tr>
<td><code>services.AddHangfireServer()</code></td>
<td><code>builder.AddQuartzHostedService()</code></td>
</tr>
<tr>
<td><code>BackgroundJobServerOptions.WorkerCount</code></td>
<td><code>q.UseDefaultThreadPool(maxConcurrency: n)</code></td>
</tr>
<tr>
<td><code>BackgroundJobServerOptions.Queues</code></td>
<td><code>q.ServeExecutionGroups("critical", "default")</code>, or <code>Scheduler:ServedExecutionGroups</code>; see <a href="#/quartz-4.x/how-tos/coming-from-hangfire#queues-become-execution-groups">below</a></td>
</tr>
<tr>
<td><code>BackgroundJobServerOptions.ServerTimeout</code></td>
<td><code>CheckinInterval</code> and <code>CheckinMisfireThreshold</code> on the clustering options — <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#tuning-the-check-in">Tuning the check-in</a></td>
</tr>
<tr>
<td><code>SchedulePollingInterval</code></td>
<td><code>IdleWaitTime</code> — a <em>ceiling</em>, not a tick: see <a href="#/quartz-4.x/how-tos/coming-from-hangfire#sub-minute-schedules-behave-differently">Sub-minute schedules</a></td>
</tr>
<tr>
<td><code>JobStorage.Current.JobExpirationTimeout</code></td>
<td><code>ExecutionHistoryOptions.Retention</code> — a different thing; see <a href="#/quartz-4.x/how-tos/coming-from-hangfire#job-expiration-is-not-history-retention">Retention</a></td>
</tr>
<tr>
<td><code>app.UseHangfireDashboard(path, options)</code></td>
<td><code>app.MapQuartzDashboard()</code> — will not start without an authorization decision</td>
</tr>
<tr>
<td><code>IDashboardAuthorizationFilter</code></td>
<td><code>RequireAuthorization(policy)</code> at the map site</td>
</tr>
<tr>
<td><code>DashboardOptions.IsReadOnlyFunc</code></td>
<td><code>QuartzDashboardOptions.ReadOnly</code></td>
</tr>
<tr>
<td>SQL Server storage creating its own schema</td>
<td><a href="#/quartz-4.x/quick-start#creating-and-initializing-the-database"><code>ProvisionSchema()</code>, off by default</a></td>
</tr>
</tbody></table>
<h2 id="the-differences-that-bite">The differences that bite</h2>
<h3 id="a-cron-expression-has-six-fields-and-a-different-default-time-zone">A cron expression has six fields, and a different default time zone</h3>
<table>
<thead>
<tr>
<th></th>
<th>Hangfire (<a href="https://github.com/HangfireIO/Cronos">Cronos</a>)</th>
<th>Quartz (<a href="#/quartz-4.x/cron-expressions">reference</a>)</th>
</tr>
</thead>
<tbody><tr>
<td>Fields</td>
<td>five, or six with a leading seconds field</td>
<td>six or seven, seconds first</td>
</tr>
<tr>
<td>Day fields</td>
<td>both restricted: their intersection</td>
<td><code>*</code> or <code>?</code> restricts nothing; both restricted: their <strong>union</strong></td>
</tr>
<tr>
<td>Day-of-week numbers</td>
<td>Sunday is <code>0</code></td>
<td>Sunday is <code>1</code></td>
</tr>
<tr>
<td>Default time zone</td>
<td>UTC (<a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/RecurringJobOptions.cs"><code>RecurringJobOptions.TimeZone</code></a>)</td>
<td><code>TimeZoneInfo.Local</code>, or the scheduler's <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone"><code>DefaultTimeZone</code></a> from 4.7</td>
</tr>
</tbody></table>
<ul>
<li><code>q.UseDefaultTimeZone(TimeZoneInfo.Utc)</code> gives every trigger that names no zone Hangfire's default, so a
migrated schedule fires at the same instants without an <code>InTimeZone</code> on each.</li>
<li>Hangfire's <code>0 2 * * *</code> is Quartz's <code>0 0 2 * * *</code>. Prepend <code>0</code>, not <code>*</code>: a <code>*</code> seconds field fires every
second of each matching minute, and
<a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield"><code>QZ0007</code></a> warns of it.</li>
<li>Write days of the week as names. <code>1</code> is Monday in Hangfire and Sunday here; <code>MON</code> is Monday in both. See
<a href="#/quartz-4.x/cron-expressions#if-your-expressions-came-from-another-net-cron-library">If your expressions came from another .NET cron library</a>.</li>
<li>Hangfire's <code>0 2 13 * FRI</code> fires only on a Friday the 13th. Quartz's <code>0 0 2 13 * FRI</code> fires on every 13th
and every Friday.</li>
<li><strong>Set <code>InTimeZone(TimeZoneInfo.Utc)</code> on every trigger you move.</strong> Otherwise, on a server not in UTC, it
fires at a different hour, and twice or not at all on the two days a year the offset changes.</li>
<li><a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form"><code>CronFormat.Unix</code></a> keeps the five-field form. The format
is stated, not detected: a five-field string in the default format is an error naming the rewrite.</li>
</ul>
<h3 id="sub-minute-schedules-behave-differently">Sub-minute schedules behave differently</h3>
<p>Hangfire enqueues recurring jobs on a poll,
<a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJobServerOptions.cs"><code>BackgroundJobServerOptions.SchedulePollingInterval</code></a>
(fifteen seconds by default), and
<a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">documents recurring jobs as minute-based</a>.
Quartz acquires triggers due within the next <code>IdleWaitTime</code> (thirty seconds by default) and waits for the
earliest; a schedule change wakes it early. <code>IdleWaitTime</code> limits idle time, not how soon a trigger fires,
so the seconds field is honoured. An expression Hangfire rounded up to a minute fires at its stated cadence
in Quartz. See <a href="#/quartz-4.x/how-tos/external-leader#what-the-loop-costs-while-it-waits">What the loop costs while it waits</a>.</p>
<h3 id="misfires-are-decided-per-trigger-not-per-job">Misfires are decided per trigger, not per job</h3>
<p>Hangfire's <code>MisfireHandlingMode</code> is per recurring job. Quartz's
<a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">misfire instructions</a> are per trigger and differ
by trigger kind:</p>
<table>
<thead>
<tr>
<th><code>MisfireHandlingMode</code></th>
<th>The nearest <code>CronTriggerMisfireInstruction</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Relaxed</code> — one job however many occurrences were missed</td>
<td><code>FireAndProceed</code> — one catch-up, then the schedule resumes</td>
</tr>
<tr>
<td><code>Strict</code> — one job per missed occurrence</td>
<td><code>IgnoreMisfires</code> — every missed occurrence, as fast as the pool allows</td>
</tr>
<tr>
<td><code>Ignorable</code> — none</td>
<td><code>DoNothing</code> — skips to the next scheduled occurrence</td>
</tr>
</tbody></table>
<ul>
<li>Both defaults match: Hangfire's is <code>Relaxed</code>, and Quartz's <code>SmartPolicy</code> means <code>FireAndProceed</code> for a
cron trigger.</li>
<li>"Late" is Hangfire's polling interval, and Quartz's <code>MisfireThreshold</code> on the job store: one minute for
the ADO.NET store, five seconds in memory.</li>
</ul>
<h3 id="disableconcurrentexecution-waits-disallowconcurrentexecution-does-not"><code>DisableConcurrentExecution</code> waits; <code>[DisallowConcurrentExecution]</code> does not</h3>
<p>Hangfire's attribute takes a distributed lock with a timeout; a worker that times out
<a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/DisableConcurrentExecutionAttribute.cs">throws <code>DistributedLockTimeoutException</code></a>,
which <code>AutomaticRetry</code> then retries. Quartz's attribute has no timeout: while a firing of the job key runs,
its other triggers are <code>Blocked</code> and released on completion, with no worker occupied. With a persistent
store the exclusion is cluster-wide.</p>
<p>From 4.3 a trigger can decide instead of its job, with an <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a>: <code>BufferOne</code>
holds one firing until the running one ends, <code>Skip</code> drops it, <code>CancelPrevious</code> interrupts the running one.
From 4.7 a simple trigger can <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measure its interval from completion</a>,
so it never overlaps itself at all.</p>
<h3 id="queues-become-execution-groups">Queues become execution groups</h3>
<p>Hangfire's <code>[Queue]</code> names the work and a server subscribes to queue names. Quartz's
<a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> is the name, on the trigger; a node
<a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">serves or refuses groups</a>, which is the
subscription; a limit on the group bounds how much of it runs:</p>
<pre data-lang="csharp"><code>// [Queue("reports")] on the job, plus a server that subscribes to that queue
services.AddQuartz(q =&gt;
{
    q.AddJob&lt;ReportingJob&gt;(j =&gt; j.WithIdentity("monthly-report"));
    q.AddTrigger&lt;ReportingJob&gt;(t =&gt; t
        .ForJob("monthly-report")
        .WithCronSchedule("0 0 3 1 * ?")
        .WithExecutionGroup("reports"));

    // The server side of BackgroundJobServerOptions.Queues: this node runs "reports" triggers
    // and nothing else. Leave it out on a node that runs everything.
    q.ServeExecutionGroups("reports");

    q.UseExecutionLimits(limits =&gt;
    {
        // Two at a time across every node sharing the store, rather than two per process.
        limits.ForGroup("reports", maxConcurrent: 2, ExecutionLimitScope.Cluster);
    });
});</code></pre>
<ul>
<li><code>ExecutionLimitScope.Cluster</code> counts the limit across the cluster (Hangfire's equivalent is
<code>Hangfire.Throttling</code>, on the Business tier).</li>
<li>The group is on the trigger, not on the job type: one job can run under several groups.</li>
<li>A group with no live node serving it waits; the health check and the dashboard say so. Hangfire's
equivalent is a queue no server listens to, which grows silently.</li>
<li>Ungrouped triggers are the <code>_</code> group: a node that serves <code>critical</code> alone does not run them.</li>
<li>To run on one particular machine, pin a trigger to an instance with
<a href="#/quartz-4.x/tutorial/node-affinity"><code>PreferredNode</code></a>.</li>
</ul>
<h3 id="retry-is-opt-in">Retry is opt-in</h3>
<p>Hangfire's <code>AutomaticRetryAttribute</code> is in <code>GlobalJobFilters</code> by default: every job retries ten times.
Quartz retries only when a policy applies: the trigger's own, the job type's <code>[RetryPolicy]</code>, or the
scheduler's default. The attribute is the counterpart of <code>[AutomaticRetry]</code>:</p>
<pre data-lang="csharp"><code>// [AutomaticRetry(Attempts = 3, DelaysInSeconds = new[] { 60, 300, 900 })]
[RetryPolicy("00:01:00", "00:05:00", "00:15:00")]
public sealed class NightlyImportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<p><code>UseDefaultRetryPolicy</code> is the counterpart of the global filter:</p>
<pre data-lang="csharp"><code>// GlobalJobFilters.Filters.Add(new AutomaticRetryAttribute { Attempts = 10 })
services.AddQuartz(q =&gt;
{
    // Every trigger whose own policy and job type name none.
    q.UseDefaultRetryPolicy(RetryPolicy.Exponential(
        maxAttempts: 10,
        initialDelay: TimeSpan.FromSeconds(15),
        factor: 2,
        maxDelay: TimeSpan.FromHours(1),
        jitter: 0.2));
});</code></pre>
<ul>
<li>A trigger's own policy beats the job type's, so two triggers of one job can retry differently.</li>
<li>A scheduled retry is stored with the trigger, so it survives a restart and any node runs it.</li>
<li>Waits are exact unless <code>Exponential</code> is given jitter (its fifth argument), which spreads them as
Hangfire's do.</li>
<li>A retry never displaces the trigger's next occurrence, running out is not an error, and a retry uses no
repeat count. When attempts run out, <code>ITriggerListener.TriggerRetriesExhausted</code>, a log event, a counter
and a final history row report it; the row has the dashboard's <em>Run again</em> button, the equivalent of a
requeue. From 4.4 it passes the run's input back when the history <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">records inputs</a>.
See <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up">When the policy gives up</a>.</li>
<li>From 4.3, <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out"><code>PauseTriggerWhenRetriesExhausted()</code></a>
pauses a trigger that gave up, with the error as the reason, so it stays stopped until resumed, as a
Hangfire job stays <code>Failed</code> until requeued.</li>
</ul>
<h3 id="continuations">Continuations</h3>
<p><code>ContinueJobWith</code> (a <code>JobContinuationOptions</code>, default <code>OnlyOnSucceededState</code>) becomes
<a href="#/quartz-4.x/how-tos/job-continuations">a continuation</a>: a trigger with <code>StartAfter(parentTriggerKey, condition)</code>, held by
the <strong>store</strong> in <code>TriggerState.Awaiting</code> and released inside the parent's transaction. <code>OnSuccess</code> is the
default.</p>
<ul>
<li><strong>The parent is a trigger firing, not a job.</strong> Use the <code>TriggerKey</code> the one-call overloads return; for a
job with several triggers, name the one to wait for.</li>
<li><strong>The conditions differ.</strong> <code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancellation</code> and <code>OnVeto</code> are flags
(<code>OnFailure | OnCancellation</code> needs no member). Nothing matches <code>OnlyOnDeletedState</code>: Quartz keeps no job
record to delete.</li>
<li>For a <em>recurring</em> conditional chain, use <code>JobChainingJobListener</code> with the same conditions. Its links fire
on every completion but live in memory: re-registered on every start, and the follow-up runs on the node
that ran the parent.</li>
</ul>
<h3 id="job-expiration-is-not-history-retention">Job expiration is not history retention</h3>
<p>Hangfire's <code>JobStorage.Current.JobExpirationTimeout</code> keeps succeeded and deleted <em>job records</em> for one day;
failed ones never expire and stay in the dashboard. Quartz keeps no job record: a firing's fired-trigger row
is deleted when it completes. What remains is the
<a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">execution history</a>, in memory by default, 2,000
entries per scheduler for 24 hours (<code>ExecutionHistoryOptions.Retention</code>, <code>MaxEntriesPerScheduler</code>). It is a
recent-activity view; keep durable records in your logging pipeline.</p>
<h3 id="the-dashboard-is-fail-closed">The dashboard is fail-closed</h3>
<p>Hangfire's dashboard is
<a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">readable from localhost by default</a>.
Quartz's stops the application from starting until the mapping says <code>RequireAuthorization</code>, or
<code>AllowAnonymous</code> if you mean it:</p>
<pre data-lang="csharp"><code>// app.UseHangfireDashboard("/hangfire", new DashboardOptions { Authorization = [ ... ] })
app.MapQuartzDashboard().RequireAuthorization("QuartzOperators");</code></pre>
<p>See <a href="#/quartz-4.x/packages/dashboard#production-hardening">Production hardening</a> for read-only mode and the job
type allow-list.</p>
<h3 id="what-once-means">What "once" means</h3>
<p>Hangfire retries a job interrupted by an exception or shut-down, so it
<a href="https://docs.hangfire.io/en/latest/best-practices.html">asks for re-entrant methods</a>. In Quartz a firing
lost with its node is <strong>not</strong> repeated unless the job asks for
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">recovery</a> with <code>RequestRecovery()</code>. Write
jobs to be safely re-run either way; see
<a href="#/best-practices#assume-the-job-will-run-more-than-once">Best Practices</a>.</p>
<h2 id="running-both-while-you-move">Running both while you move</h2>
<p>They are separate hosted services on separate schemas, so they can share a host. A recurring job registered
in both runs twice, unreported: remove each schedule from Hangfire before adding it to Quartz.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/comparison">Comparison</a> — the two weighed against each other, sourced</li>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — the <code>ScheduleJob&lt;TJob, TInput&gt;</code> overloads in full</li>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a> — the retry policy and its rules</li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a> — what <code>[Queue]</code> becomes</li>
<li><a href="#/quartz-4.x/migration-guide">Migration Guide</a> — for a move from Quartz 3.x rather than from Hangfire</li>
</ul>
`
})
