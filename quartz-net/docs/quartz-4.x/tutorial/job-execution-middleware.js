// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/job-execution-middleware", {
  ko: `<p>Middleware는 모든 작업 스케줄러가 실행됩니다. 작업에 대한 통화를 둘러싼 횡단점에 대해 사용: 로그 범위, 10ant context, 메트릭, 속도 제한, 제 3 자 라이브러리의 예외를 번역. <a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">↗ 제한 비율</a></p>
<p>리스너는이 작업을 수행 할 수 없습니다 : 작업은 두 개의 알림 사이에 실행되므로 작업의 <code>await using</code>을 열 수 없으며 예외를 잡을 수 없습니다. 4.0 이전의 코드는 다른 일을 감싸는 일이었다. <a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">↗ 트리거 및 작업 리스너</a></p>
<h2 id="the-interface">인터페이스</h2>
<pre data-lang="csharp"><code>public delegate ValueTask JobExecutionDelegate(IJobExecutionContext context, CancellationToken cancellationToken);

public interface IJobExecutionMiddleware
{
    ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default);
}</code></pre>
<p><code>next</code>은 체인의 나머지, 작업에 종료. 일을 실행하는 것이 었습니다. 그렇지 않으면, 작업이 실행되지 않습니다. 두 번의 작업을 실행하고 두 번의 피링; 즉 재부가되지 않습니다 (<a href="#/quartz-4.x/tutorial/job-execution-middleware#translating-exceptions">Translating 예외</a> 참조).</p>
<h2 id="writing-one">하나의 글</h2>
<p>모든 선에 실행된 실행체를 넣는 중간체는 작업 로그를 기록합니다:</p>
<pre data-lang="csharp"><code>public sealed class TenantLogScopeMiddleware(ILogger&lt;TenantLogScopeMiddleware&gt; logger) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // Which firing a line belongs to is AddJobLogScope's; this adds what only the application knows.
        using IDisposable? scope = logger.BeginScope(new Dictionary&lt;string, object?&gt;
        {
            ["tenant"] = context.MergedJobDataMap.GetString("tenant"),
        });

        await next(context, cancellationToken);
    }
}</code></pre>
<p>의제한의 경우, 대신에 내장된 로그 범위를 사용합니다. <a href="#/quartz-4.x/tutorial/job-execution-middleware#a-log-scope-per-firing">↗ 회계 당 로그 범위</a></p>
<h2 id="registering">이름 *</h2>
<p>스케줄러가 구성되는 중간웨어를 등록하면, 리스너와 동일한 세 가지 모양으로: 컨테이너에 의해 구축, 컨테이너에서 구축, 또는 이미 가지고있는 인스턴스.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // built by the container, so it can take dependencies of its own
    q.AddJobMiddleware&lt;TenantLogScopeMiddleware&gt;();

    // built by you, from this scheduler's services
    q.AddJobMiddleware(provider =&gt; new MeteredMiddleware(provider.GetRequiredService&lt;IMeterFactory&gt;()));

    // one you already have
    q.AddJobMiddleware(new TenantScopeMiddleware());
});</code></pre>
<p>독립 구조로 인하여 <code>IQuartzBuilder</code>이므로 동일한 통화를 걸립니다.</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .AddJobMiddleware&lt;TenantLogScopeMiddleware&gt;())
    .BuildScheduler();</code></pre>
<blockquote>
<p><code>AddQuartz("reporting", …)</code>의 중간에 등록하는 <strong>TIP</strong>는 리스너와 작업 저장소과 같은 그 스케줄러의 파이프라인에 넣어.</p>
</blockquote>
<blockquote class="warn">
<p>중간체를 잃는 것은 컨테이너의 뿌리에서 한 번, 스케줄러의 다른 자원과 함께 구축됩니다. 그것의 constructor 의존성은 싱글턴이어야 합니다. 범위의 한 던지기 <code>Cannot resolve scoped service … from root provider</code> 범위의 유효성 검사는 (개발의 호스트의 기본)에 있으며, 다른 사람은 일정대로 살아가는 captive Dependency가됩니다.</p>
<p><code>IServiceScopeFactory</code>을 가져와 <code>Invoke</code> 내부의 범위를 엽니 다.</p>
<pre data-lang="csharp"><code>public sealed class AuditMiddleware(IServiceScopeFactory scopeFactory) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // A middleware is built once, from the container's root, so a scoped service cannot be a
        // constructor parameter. Resolve it per firing instead.
        await using AsyncServiceScope scope = scopeFactory.CreateAsyncScope();
        AuditLog audit = scope.ServiceProvider.GetRequiredService&lt;AuditLog&gt;();

        await audit.Starting(context.JobDetail.Key, cancellationToken);
        await next(context, cancellationToken);
    }
}</code></pre>
<p>실행의 자신의 범위, 하나는 작업에서 해결되었다, <code>IJobExecutionContextAccessor</code>을 통해 도달; <a href="#/quartz-4.x/tutorial/job-execution-middleware#per-firing-state">Per-firing 상태</a>를 참조하십시오.</p>
</blockquote>
<h2 id="order">주문</h2>
<p>Middleware는 등록 순서, 가장 먼저 실행합니다. 첫번째 등록은 두 번째 전에 실행를보고 그 결과를 볼 수 있습니다. 로그 범위 또는 거래 계획이 주변:</p>
<pre data-lang="text"><code>q.AddJobMiddleware&lt;A&gt;();     A ─┐
q.AddJobMiddleware&lt;B&gt;();        B ─┐
                                   job
                                B ─┘
                             A ─┘</code></pre>
<ul>
<li>각 호출은 단계 추가; 두 번 입력을 두 번 입력 체인에 두 번 넣어.</li>
<li>체인은 일단 구성되며 스케줄러가 내장되어 있고 각 중간웨어의 한 인스턴스는 모든 발포를 제공합니다. 필드에 per-firing 상태를 유지하십시오. <a href="#/quartz-4.x/tutorial/job-execution-middleware#per-firing-state">Per-firing 상태</a>를 참조하십시오.</li>
<li><code>ConfigureAllQuartzSchedulers</code>을 통해 등록 된 중간웨어는 스케줄러의 <code>AddQuartz</code> 콜백에 등록되어 있으며, 이는 먼저 호출됩니다. 그래서 어떤 라이브러리 embedding 석 영 랩 (밖의 상자, 작업의 단위) 애플리케이션 랩 (그들 10 턴 범위) 내부 실행, 및 라이브러리 이전 등록에 의해 변경할 수 없습니다.</li>
</ul>
<h2 id="where-it-runs">어디에서 실행하는 설명</h2>
<table>
<thead>
<tr>
<th>Middleware가 실행됩니다</th>
<th>이렇게</th>
</tr>
</thead>
<tbody><tr>
<td>트리거와 작업 리스너가 인정 된 후</td>
<td>실행을 듣는 vetoed 결코 파이프 라인에 도달하지</td>
</tr>
<tr>
<td>실행경과 지속측정</td>
<td>그 비용은 실행의 것으로 계산되며, 모든 추적은 <code>Quartz.Job.Execute</code>의 어린이입니다.</td>
</tr>
<tr>
<td>run shell의 예외 처리 밖에서</td>
<td>그것이 던지는 것은 작업이 그것을 threw 비록로 분류됩니다</td>
</tr>
<tr>
<td>저장소의 통화 취급 내부</td>
<td><code>[DisallowConcurrentExecution]</code>은 파이프라인의 위 시행되어, 이렇게 한 일의 2개의 발포를 결코 볼 수 없습니다</td>
</tr>
</tbody></table>
<h2 id="short-circuiting">단락시키기</h2>
<p><code>next</code> 호출하지 않는 중간웨어는 실행에서 작업을 중지합니다. 다른 모든 것은 피링에 대한 변경되지 않습니다 : 리스너는 평소와 동일하지 않으며, 트리거는 성공적인 실행이 떠난 곳을 떠났습니다.</p>
<pre data-lang="csharp"><code>public sealed class FeatureFlagMiddleware(FeatureFlags flags) : IJobExecutionMiddleware
{
    public ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // Not calling next means the job does not run. The firing still completes, the listeners are
        // still notified, and the trigger is left where a successful execution leaves it.
        return flags.IsEnabled(context.JobDetail.Key) ? next(context, cancellationToken) : default;
    }
}</code></pre>
<p>이것은 veto가 아닙니다. 트리거 리스너의 <code>VetoJobExecution</code>는 스케줄러의 refusal입니다. <code>JobExecutionVetoed</code>를 올리고 실행를 끝납니다. 작업을 건너뛰는 중간체는 외부에서 보이지 않습니다.</p>
<h2 id="translating-exceptions">Translating 예외</h2>
<p>런 쉘의 예외 분류 밖에서 중간웨어가 실행됩니다. <code>JobExecutionException</code> 던지기는 <code>RefireImmediately</code> 및 unschedule 플래그를 포함한 한 가지 작업과 같은 영광이며, 일반 예외는 동일한 방법을 감싸고 있습니다. Quartz를 말하는 미들웨어를 사용하여 라이브러리의 실패가 의미하는 것을 말합니다.</p>
<pre data-lang="csharp"><code>public sealed class TransientFailureMiddleware : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        try
        {
            await next(context, cancellationToken);
        }
        catch (HttpRequestException e) when (e.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
        {
            // Quartz understands this; it does not understand HttpRequestException.
            throw new JobExecutionException(e) { RefireImmediately = true };
        }
    }
}</code></pre>
<blockquote class="warn">
<p>실패를 훔쳐서 <code>next</code>를 호출하기 전에 지연을 기다리는 것은 재발이 아닙니다. 전체적인 대기를 위한 스레드 풀 슬롯을 보유하며, 프로세스가 중지되면 시도가 손실됩니다. 트리거의 재부칙 정책을 사용하십시오. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></p>
</blockquote>
<h2 id="per-firing-state">Per-firing 상태</h2>
<p>하나의 미들웨어 인스턴스는 모든 서류를 제공하므로 필드에 국가를 제출하지 마십시오. 이러한 중 하나를 사용하십시오.</p>
<p><code>AsyncLocal&lt;T&gt;</code>. 이 값은 실행 컨텍스트로 여행하므로 작업과 모든 것은 호출이 자신의 실행 세트를 읽는 값을 읽습니다.</p>
<pre data-lang="csharp"><code>public sealed class TenantScopeMiddleware : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // An AsyncLocal, not a field: one instance of this middleware serves every firing the scheduler
        // performs, and several of them can be in flight at once.
        TenantScope.Current.Value = context.Trigger.Key.Group;
        try
        {
            await next(context, cancellationToken);
        }
        finally
        {
            TenantScope.Current.Value = null;
        }
    }
}</code></pre>
<p><strong>작업의 의존성 주입 범위.</strong> <code>ConfigureJobScope</code>은 범위를 해결하기 전에, 실행 당 한 번 실행하고 <code>TriggerFiredBundle</code>를 수신 (더 많은 작업 참조) : <a href="#/quartz-4.x/tutorial/more-about-jobs#jobfactory">↗ JobFactory</a></p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // Populated once per firing, before anything in the job's scope is resolved.
    q.ConfigureJobScope((scope, bundle, scheduler) =&gt;
        scope.ServiceProvider.GetRequiredService&lt;TenantHolder&gt;().Tenant = bundle.Trigger.Key.Group);
});</code></pre>
<p><code>Invoke</code>은 <code>IServiceScope</code>를 통과하지 않기 때문에 범위를 발포에 속하므로 중간에. 실행가 <code>IJobExecutionContextAccessor.Current</code>를 읽는 데 필요한 코드는 전체 실행을 설정하고, 내부 파이프 라인과 밖으로.</p>
<p><code>context.MergedJobDataMap</code>, 리스너에게 무언가를 전달합니다. <code>AsyncLocal</code>는 하나의 동기화 방법을 복원합니다. 콜러의 실행 컨텍스트를 복원하므로 <code>Invoke</code>의 값은 런 쉘이 청취를 통지 할 때 사라집니다.</p>
<ul>
<li>합병 된지도는 작업의 자체 사본과 트리거의 데이터, 모두에 의해 공유 컨텍스트를 보유. 작업에 표시된 값은 파이프라인의 나머지와 전체적인 실행를 위한 리스너에 볼 수 있습니다.</li>
<li>아무 것도 멸망하지 않는지도를 썼습니다.</li>
<li>을 능가해야 하는 데이터는 <code>context.JobDetail.JobDataMap</code> 에서 작업 표시 <code>[PersistJobDataAfterExecution]</code>, 작업 저장 다시 쓰기.</li>
</ul>
<h2 id="the-cancellation-token">취소 토큰</h2>
<p>토큰을 전달합니다. <code>next</code>에 다른 하나를 전달하는 것은 작업의 <code>Execute</code> 매개 변수를 변경하지만 <code>IJobExecutionContext.CancellationToken</code>, 그래서 상황에 대한 읽는 작업은 잘못된 토큰을 볼 수. 내장된 타임아웃이 새로운 토큰을 전달하는 대신의 발포를 중단하는 이유.</p>
<h2 id="a-log-scope-per-firing">회계 당 로그 범위</h2>
<p><code>AddJobLogScope</code> (4.3) 로그 범위 미들웨어 Quartz 배를 등록합니다. 모든 라인은 파이프 라인의 이름을 입력하여 실행합니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // first, so that what every other middleware logs names the firing too
    q.AddJobLogScope();
});</code></pre>
<table>
<thead>
<tr>
<th>Scope 항목</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code></td>
<td>작업의 열쇠</td>
</tr>
<tr>
<td><code>quartz.trigger.name</code>, <code>quartz.trigger.group</code></td>
<td>트리거의 열쇠</td>
</tr>
<tr>
<td><code>quartz.fire.instance.id</code></td>
<td>이 실행의 <code>FireInstanceId</code></td>
</tr>
</tbody></table>
<ul>
<li>이름은 실행 스팬의 속성이므로 로그 쿼리와 추적 쿼리는 동일한 값을 사용합니다.</li>
<li>범위가 <code>AsyncLocal</code> 쓰기 때문에 모든 실행에 실행 컨텍스트를 복사합니다. 스케줄러의 범위 (<code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code>)은 스케줄링 루프 당 한 번 열리고 전화가 필요하지 않습니다.</li>
<li>먼저 등록하면 다른 미들웨어의 라인도 수행됩니다. 인센서 알림과 런 쉘의 자체 라인은 파이프 라인 밖에서,하지 않습니다.</li>
<li>1개의 스케줄러에 대해 두 번 호출하면 한 범위를 엽니다.</li>
<li>공급자는 포함될 때만 범위를 보여줍니다: 콘솔 formatter에 <code>IncludeScopes = true</code> 또는 <code>OpenTelemetry</code>의 logger에.</li>
</ul>
<h2 id="timing-a-job-out">작업을 타이밍</h2>
<p><code>AddJobTimeout</code>는 타임 아웃 미들웨어 Quartz 배를 등록합니다. <code>JobInterruptMonitorPlugin</code>를 대체합니다. <code>"AutoInterruptable"</code> 및 <code>"MaxRunTime"</code> 작업 데이터 맵 키와 함께 4.0에서 사라집니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // every job gets five minutes, unless it says otherwise
    q.AddJobTimeout(TimeSpan.FromMinutes(5));

    // or: no scheduler-wide budget, and only the jobs and triggers that carry one are bounded
    q.AddJobTimeout();
});</code></pre>
<p><code>[JobTimeout]</code>과 함께 자신의 예산을 설정, 그것은 <code>[DisallowConcurrentExecution]</code> 선언. 속성은 기본 클래스에서 상속됩니다 또는 인터페이스에서 작업 구현, 그래서 계약은 그것을 구현하는 모든 예산을 설정할 수 있습니다:</p>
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
<p>4.10에서, 코드가 작업 또는 트리거에 간다는 것보다 오히려 데이터가 예산. <code>WithJobTimeout</code>은 데이터로 작성하므로 애플리케이션의 자체 테이블에 보관 된 일정은 각 작업을 제공하거나 예산을 트리거합니다.</p>
<pre data-lang="csharp"><code>// A schedule kept as data: each row holds a cron expression and a budget.
foreach (ScheduledReport report in reports)
{
    ITrigger trigger = TriggerBuilder.Create()
        .WithIdentity(report.Name, "reports")
        .ForJob("report", "reports")
        .WithCronSchedule(report.Cron)
        // null for none of its own; TimeSpan.Zero for no timeout, whatever the job or the scheduler says
        .WithJobTimeout(report.Timeout)
        .Build();

    await scheduler.ScheduleJob(trigger);
}</code></pre>
<p><strong>Precedence:</strong></p>
<ol>
<li>트리거의 <code>WithJobTimeout</code>.</li>
<li>작업 <code>WithJobTimeout</code>.</li>
<li>작업 유형의 <code>[JobTimeout]</code>.</li>
<li><code>AddJobTimeout</code>의 인수.</li>
<li>인수가 없거나 <code>AddJobTimeout</code>이 결코 호출되지 않았다면 아무것도 경계가 없습니다.</li>
</ol>
<p>어떤 수준에서 영은 타임 아웃을 의미하지 않습니다 : 그것의 발포는 그것이 오는 것에서 면제됩니다. <code>0</code>으로 기본값은 각 행을 뺀 표 열; <code>null</code>을 "그들의 예산"으로 전달한다.</p>
<p><strong>예산이 어디로 간다:</strong></p>
<ul>
<li>그것은 <code>SchedulerConstants.JobTimeout</code> (<code>QRTZ_JOB_TIMEOUT</code>)의 밑에 일의 또는 트리거의 자료입니다, <code>TimeSpan</code>의 <code>"c"</code> 모양으로: 각 저장소, serializer 및 철사 체재는 그것을 지키고, 데이터베이스 이동은 필요하지 않습니다.</li>
<li>작업의 예산은 모든 실행를 포함, 수동 <code>TriggerJob</code> 포함. 백필 슬롯과 복구 실행는 트리거를 유지합니다.</li>
<li><code>GetJobTimeout()</code>은 다시 읽습니다. <code>GetTriggerBuilder()</code>로 재건 된 트리거는 그것을 유지하고 <code>WithJobTimeout(null)</code>는 멀리 걸립니다.</li>
<li><code>Quartz:Schedule</code> 섹션, <code>quartz_jobs.json</code> 및 <code>quartz_jobs.xml</code>는 <code>JobTimeout</code> 및 <code>&lt;job-timeout&gt;</code>로 트리거를 취합니다. 대쉬보드는 작업 및 트리거 페이지에서 볼 수 있으며, 트리거의 편집 세부 정보입니다.</li>
<li><code>"c"</code> 양식에 <code>TimeSpan</code> 이상이 아닌 값은, 손으로 키에 매핑 된 값은 예산이 없습니다. 중간 파일 로그 이벤트 1095 다음 레벨을 사용합니다. 베어 <code>300</code>는 거절되지 않습니다, 일로 읽지 않습니다.</li>
</ul>
<blockquote class="warn">
<p><code>AddJobTimeout</code>없이 아무것도 덮어. 작업이나 트리거가 예산을 운반하는 실행를 실행하는 스케줄러는 없지만, 타임 아웃 미들웨어가 없으며, 한 번 1094을 로그하고 언바운드를 실행합니다. 4.10보다 오래된 노드는 데이터를 유지하고 무시하므로 예산에 의존하기 전에 모든 노드를 롤합니다.</p>
</blockquote>
<p><strong>타임 아웃은:</strong></p>
<ol>
<li>실행는 <code>IScheduler.InterruptFireInstance</code>를 통해 중단됩니다. 연산자의 중단과 같은 경로. <code>IJobExecutionContext.CancellationToken</code>, 토큰은 보유, 취소 및 <code>ISchedulerListener.JobInterrupted</code>는 제기, 이후 및 타이머 스레드에: 그것은 실행 <code>JobWasExecuted</code> 후 <code>Shutdown(waitForJobsToComplete: true)</code> 반환 후 도착 수 있습니다. 중단을 경고하십시오. <a href="#/quartz-4.x/tutorial/scheduler-listeners#hearing-an-interrupt">↗ 중단을 표하는 설명</a></li>
<li>과란이 중단되는 것을 제외하고, 그 불 인스턴스 ID; 한 일의 두 동시 실행은 별도로 시간됩니다.</li>
<li>미들웨어는 예산을 횡단하는 <code>JobExecutionException</code>를 제기합니다. 런 쉘이 완료된 후 취소된 컨텍스트 토큰을 처리하기 때문에, 타임아웃이 성공적이지 않을 것 같을 것 같을 것 입니다. 런치 쉘이 생성되지 않고, 아무런 오류가 발생하지 않을 것도 없습니다. 4.11에서 <code>InnerException</code>는 <code>JobTimeoutException</code>입니다.</li>
</ol>
<p><strong>타임아웃은 재발동 실패입니다.</strong> <code>JobExecutionException</code>로 도착하므로 트리거 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">RetryPolicy</a>는 어떤 실패로 인해 발생하는 것을 결정합니다. 재스트리는 새로운 실행 인스턴스와 새로운 인수이므로 파이프라인은 다시 전체 예산으로 실행됩니다.</p>
<p>예산은 타이머가 기다릴 수보다 더 길 수 있습니다. 약 49.7 일, <code>System.Threading.Timer</code>의 한계는 거부보다 몇 가지 대기 중입니다.</p>
<blockquote class="warn">
<p><code>CancellationToken</code>을 무시하는 작업을 잃어버리면 중지 할 수 없습니다. 취소는 협력적이고 아무것도 .NET 낙태 실행 코드. 그런 작업은 완료, 스레드 풀 슬롯을 들고, 그것은 반환 할 때만 시간을 내어보고, 그래서 예산은 무료로 용량이되지 않습니다. <code>CA2016</code>에 턴, 분석가는 토큰을 전달하지 않는 작업을 플래그.</p>
<p>예산이 만료되었을 때에도 취소가 유지되지 않는 작업이 중단되지 않는 예외는, 그것이 잘못되었는지 더 많은 것을 말한다. 과런은 어느 방법이라고 기록됩니다.</p>
</blockquote>
<h3 id="telling-a-timeout-apart">타임 아웃을 알리는 설명</h3>
<p>4.11에서, 타임 아웃은 유형에 의해 인식되고, 실행는 왜 그것의 토큰이 신호되었는지 말한다.</p>
<ul>
<li><strong>실패.</strong> 리스너는 여전히 밀봉 된 <code>JobExecutionException</code>을 넣었습니다. <code>InnerException</code>는 <code>JobTimeoutException</code>입니다: <code>Timeout</code>는 예산이며, <code>InnerException</code>는 작업의 <code>OperationCanceledException</code>이며, 스택 추적을 위해 보관됩니다. 토큰을 무시하고 반환 한 작업은 아무도 없습니다.</li>
<li>리스너를 테스트하려면 <code>JobExecutionException.FromTimeout(timeout, context, cancellation)</code>은 잡힌 것을 구축합니다. 미들웨어는 던지고 모두 구축합니다. 스스로를 던지는 일은 중단되지 않았고 <code>GetCancellationCause()</code>는 <code>None</code>을 유지합니다.</li>
<li>아직 "작업이 취소되었습니다."라는 대답을 <code>GetBaseException()</code>하지 않는 유형 테스트를 수행했습니다.</li>
<li>시간 초과도 다른 실패와 같은 항목에서 원인을 확인할 수 있습니다. 스팬과 <code>quartz.job.execution.duration</code>의 <code>error.type</code> 및 실행 이력의 예외 타입은 <code>Quartz.JobTimeoutException</code>입니다. 대시보드와 HTTP API, MCP에 이 값이 표시됩니다.</li>
<li>원인. <code>context.GetCancellationCause()</code>는 순간부터 토큰이 신호, 작업 및 실행 후 리스너 내부입니다. 먼저 승리를 요청합니다.</li>
</ul>
<table>
<thead>
<tr>
<th><code>FiringCancellationCause</code></th>
<th>토큰이 신호되었습니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>None</code></td>
<td>아직 아무것도</td>
</tr>
<tr>
<td><code>Interrupt</code></td>
<td><code>Interrupt</code>, <code>InterruptFireInstance</code>, 대쉬보드, HTTP API, MCP, <code>CancelPrevious</code> 실행, 또는 다른 노드의 중단 요청</td>
</tr>
<tr>
<td><code>Shutdown</code></td>
<td>종료, <a href="#/quartz-4.x/configuration/reference#scheduler">ShutdownJobInterruption</a> 결정으로, 다음을 넣을 수 복구 포함</td>
</tr>
<tr>
<td><code>Timeout</code></td>
<td>타임 아웃 미들웨어</td>
</tr>
<tr>
<td><code>External</code></td>
<td><code>JobExecutionContextBuilder</code> 컨텍스트가 연결되었거나, 어떤 신호가 context Quartz가 빌드하지 않았다.</td>
</tr>
</tbody></table>
<p>연산자의 중단을 무시 한 작업과 그 예산 응답 <code>Interrupt</code>을 과거에 ran, 그리고 실행 여전히 <code>JobTimeoutException</code> 실패.</p>
<p><code>AddJobTimeout</code> 이전에 등록 된 미들웨어는 자신의 손으로 <code>next</code>를 감싸는 맥락을 기록하는 것은 아무것도를 남깁니다 : <code>Interrupt</code>를 읽고, 작업, 래퍼를 보유, <code>External</code>를 읽습니다.</p>
<pre data-lang="csharp"><code>public sealed class SyncJob(ILogger&lt;SyncJob&gt; logger) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await Task.Delay(TimeSpan.FromMinutes(1), cancellationToken);
        }
        catch (OperationCanceledException)
        {
            // Interrupt, Shutdown or Timeout: whichever asked first.
            logger.LogInformation("Sync stopped: {Cause}", context.GetCancellationCause());
            throw;
        }
    }
}</code></pre>
<pre data-lang="csharp"><code>public sealed class OverrunAlertListener(ILogger&lt;OverrunAlertListener&gt; logger) : IJobListener
{
    public string Name =&gt; "overrun-alert";

    public ValueTask JobWasExecuted(IJobExecutionContext context, JobExecutionException? jobException, CancellationToken cancellationToken = default)
    {
        // A timeout is a failure whose cause is a JobTimeoutException carrying the budget.
        if (jobException?.InnerException is JobTimeoutException timeout)
        {
            logger.LogError("{JobKey} ran past its {Timeout} budget", context.JobDetail.Key, timeout.Timeout);
        }
        else if (context.GetCancellationCause() == FiringCancellationCause.Shutdown)
        {
            logger.LogInformation("{JobKey} was stopped by a shutdown", context.JobDetail.Key);
        }

        return default;
    }
}</code></pre>
<h2 id="a-random-delay-before-each-run">각 실행 전에 무작위 지연</h2>
<p>같은 두 번째로 일정을 공유하는 작업, 그래서 원격 서비스에 통화를 수행. 미들웨어는 무작위 금액으로 다시 한 번 잡아볼 수 있습니다 (논문 <a href="https://github.com/quartznet/quartznet/discussions/2227">#2227</a> 및 <a href="https://github.com/quartznet/quartznet/discussions/1482">#1482</a>에 대해 상담). 작업은 작업 데이터 키로 선택:</p>
<pre data-lang="csharp"><code>public static class StartJitter
{
    // The job-data key a job sets to opt in: the most seconds its start may be delayed by.
    public const string MaxDelaySeconds = "start-jitter-max-seconds";
}

public sealed class StartJitterMiddleware(TimeProvider timeProvider, Random random) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        if (context.MergedJobDataMap.TryGetDouble(StartJitter.MaxDelaySeconds, out double maxSeconds) &amp;&amp; maxSeconds &gt; 0)
        {
            TimeSpan delay = TimeSpan.FromSeconds(random.NextDouble() * maxSeconds);

            // The firing's token, so interrupting the firing ends the wait and the job does not run.
            // ScheduledFireTimeUtc is left alone, so the firing's occurrence stays what the trigger said.
            await Task.Delay(delay, timeProvider, cancellationToken);
        }

        await next(context, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.AddJobMiddleware(provider =&gt; new StartJitterMiddleware(
        provider.GetService&lt;TimeProvider&gt;() ?? TimeProvider.System,
        Random.Shared));

    // each firing of this job waits a random time of up to 30 seconds before it runs
    q.AddJob&lt;ReportJob&gt;(job =&gt; job
        .WithIdentity("report")
        .UsingJobData(StartJitter.MaxDelaySeconds, 30));
});</code></pre>
<ul>
<li>트리거와 <code>ScheduledFireTimeUtc</code>은 변하지 않습니다. 그래서 발생은 일정이 말했다.</li>
<li>대기는 실행의 일부입니다. <code>JobRunTime</code>, 역사 <code>Duration</code> 및 <code>quartz.job.execution.duration</code>는 그것을 포함합니다. 역사의 실행 시간 및 <code>quartz.job.execution.start_delay</code>는 하지 않습니다: 둘 다 파이프라인이 호출되기 전에 가지고 있습니다.</li>
<li>대기는 노동자 실 슬롯을 보유하고 있습니다. 스레드 풀을 크기 또는 최대의 작은 유지하십시오.</li>
<li>고정의 경우, 작업 당 결정적인 스프레드, cron 트리거는 <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">H</a>를 사용할 수 있습니다.</li>
</ul>
<h2 id="middleware-or-a-listener">중간 또는 리스너?</h2>
<table>
<thead>
<tr>
<th>필요한 경우 중간웨어를 사용합니다</th>
<th>필요한 경우 리스너를 사용합니다</th>
</tr>
</thead>
<tbody><tr>
<td>실행을 감싸 — 범위, stopwatch, 거래</td>
<td>무슨 일이 있었는지 말해</td>
</tr>
<tr>
<td>모든 일에 작업이 실행되는지 결정합니다.</td>
<td>불 (<code>ITriggerListener.VetoJobExecution</code>)을 veto</td>
</tr>
<tr>
<td>잡거나 작업이 threw를 번역하는 것</td>
<td>실패에 반응 런 쉘 보고서</td>
</tr>
<tr>
<td>set ambient 상태 그만큼 일 읽을 것이다</td>
<td>모든에서 실행되지 않는 일정 이벤트에 반응 - 트리거 일시 중지, 스케줄러</td>
</tr>
<tr>
<td>이 스케줄러의 작업 실행에만 행동</td>
<td>어떤 작업이나 트리거를 선택하면, 일치함</td>
</tr>
</tbody></table>
<p>인센티브는 알림만 유지한다. 두 개의 구성: 미들웨어는 작업과 리스너 기록 무슨 일이 있었는지.</p>
`,
  en: `<p>Middleware wraps every job a scheduler executes. Use it for a cross-cutting concern that must <em>surround</em>
the call to the job: a log scope, a tenant context, a metric, a
<a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">rate limit</a>, translating a third-party library's exceptions.</p>
<p>A <a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">listener</a> cannot do this: the job runs <em>between</em> its two notifications,
so it cannot open an <code>await using</code> around the job, skip it, or catch its exception. Before 4.0 such code
had to be a job that wrapped another job.</p>
<h2 id="the-interface">The interface</h2>
<pre data-lang="csharp"><code>public delegate ValueTask JobExecutionDelegate(IJobExecutionContext context, CancellationToken cancellationToken);

public interface IJobExecutionMiddleware
{
    ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default);
}</code></pre>
<p><code>next</code> is the rest of the chain, ending in the job. Await it to run the job; if you do not, the job does
not run. Awaiting it twice runs the job twice in one firing; that is not a retry (see
<a href="#/quartz-4.x/tutorial/job-execution-middleware#translating-exceptions">Translating exceptions</a>).</p>
<h2 id="writing-one">Writing one</h2>
<p>A middleware that puts the firing's tenant on every line the job logs:</p>
<pre data-lang="csharp"><code>public sealed class TenantLogScopeMiddleware(ILogger&lt;TenantLogScopeMiddleware&gt; logger) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // Which firing a line belongs to is AddJobLogScope's; this adds what only the application knows.
        using IDisposable? scope = logger.BeginScope(new Dictionary&lt;string, object?&gt;
        {
            ["tenant"] = context.MergedJobDataMap.GetString("tenant"),
        });

        await next(context, cancellationToken);
    }
}</code></pre>
<p>For the firing's own identity, use the built-in <a href="#/quartz-4.x/tutorial/job-execution-middleware#a-log-scope-per-firing">log scope</a> instead of writing one.</p>
<h2 id="registering">Registering</h2>
<p>Register middleware where the scheduler is configured, in the same three shapes as listeners: built by
the container, built by you from the container, or an instance you already have.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // built by the container, so it can take dependencies of its own
    q.AddJobMiddleware&lt;TenantLogScopeMiddleware&gt;();

    // built by you, from this scheduler's services
    q.AddJobMiddleware(provider =&gt; new MeteredMiddleware(provider.GetRequiredService&lt;IMeterFactory&gt;()));

    // one you already have
    q.AddJobMiddleware(new TenantScopeMiddleware());
});</code></pre>
<p>The standalone builder takes the same calls, because it is an <code>IQuartzBuilder</code>:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .AddJobMiddleware&lt;TenantLogScopeMiddleware&gt;())
    .BuildScheduler();</code></pre>
<blockquote>
<p><strong>TIP</strong> 
Registering a middleware for <code>AddQuartz("reporting", …)</code> puts it in that scheduler's pipeline only,
like its listeners and job store.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A middleware is built <strong>once, from the container's root</strong>, with the scheduler's other resources. Its
constructor dependencies must be singletons. A scoped one throws
<code>Cannot resolve scoped service … from root provider</code> where scope validation is on (the Host's default in
Development), and elsewhere becomes a captive dependency that lives as long as the scheduler.</p>
<p>Take an <code>IServiceScopeFactory</code> and open a scope inside <code>Invoke</code> instead:</p>
<pre data-lang="csharp"><code>public sealed class AuditMiddleware(IServiceScopeFactory scopeFactory) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // A middleware is built once, from the container's root, so a scoped service cannot be a
        // constructor parameter. Resolve it per firing instead.
        await using AsyncServiceScope scope = scopeFactory.CreateAsyncScope();
        AuditLog audit = scope.ServiceProvider.GetRequiredService&lt;AuditLog&gt;();

        await audit.Starting(context.JobDetail.Key, cancellationToken);
        await next(context, cancellationToken);
    }
}</code></pre>
<p>The firing's own scope, the one the job was resolved from, is reachable through
<code>IJobExecutionContextAccessor</code>; see <a href="#/quartz-4.x/tutorial/job-execution-middleware#per-firing-state">Per-firing state</a>.</p>
</blockquote>
<h2 id="order">Order</h2>
<p>Middleware runs in registration order, <strong>outermost first</strong>. The first registered sees the firing before
the second and sees its result after it. Plan a log scope or a transaction around this:</p>
<pre data-lang="text"><code>q.AddJobMiddleware&lt;A&gt;();     A ─┐
q.AddJobMiddleware&lt;B&gt;();        B ─┐
                                   job
                                B ─┘
                             A ─┘</code></pre>
<ul>
<li>Each call adds a stage; registering a type twice puts it in the chain twice.</li>
<li>The chain is composed <strong>once</strong>, when the scheduler is built, and one instance of each middleware serves
every firing. Keep no per-firing state in a field; see <a href="#/quartz-4.x/tutorial/job-execution-middleware#per-firing-state">Per-firing state</a>.</li>
<li>A middleware registered through <code>ConfigureAllQuartzSchedulers</code> always runs <strong>inside</strong> one registered in
a scheduler's own <code>AddQuartz</code> callback, whichever call comes first. So what a library embedding Quartz
wraps (an outbox, a unit of work) runs inside what the application wraps (its tenant scope), and a
library cannot change that by registering earlier.</li>
</ul>
<h2 id="where-it-runs">Where it runs</h2>
<table>
<thead>
<tr>
<th>Middleware runs</th>
<th>So</th>
</tr>
</thead>
<tbody><tr>
<td>after the trigger and job listeners have been notified</td>
<td>a fire a listener vetoed never reaches the pipeline</td>
</tr>
<tr>
<td>inside the execution span and the duration measurement</td>
<td>its cost counts as the firing's, and anything it traces is a child of <code>Quartz.Job.Execute</code></td>
</tr>
<tr>
<td>outside the run shell's exception handling</td>
<td>what it throws is classified as though the job threw it</td>
</tr>
<tr>
<td>inside the store's concurrency handling</td>
<td><code>[DisallowConcurrentExecution]</code> is enforced above the pipeline, so it never sees two firings of one job overlap</td>
</tr>
</tbody></table>
<h2 id="short-circuiting">Short-circuiting</h2>
<p>A middleware that does not call <code>next</code> stops the job from running. Everything else about the firing is
unchanged: listeners are notified as usual, and the trigger is left where a successful execution leaves
it.</p>
<pre data-lang="csharp"><code>public sealed class FeatureFlagMiddleware(FeatureFlags flags) : IJobExecutionMiddleware
{
    public ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // Not calling next means the job does not run. The firing still completes, the listeners are
        // still notified, and the trigger is left where a successful execution leaves it.
        return flags.IsEnabled(context.JobDetail.Key) ? next(context, cancellationToken) : default;
    }
}</code></pre>
<p>This is not a veto. A trigger listener's <code>VetoJobExecution</code> is the <em>scheduler's</em> refusal: it raises
<code>JobExecutionVetoed</code> and ends the firing. A middleware that skips the job is invisible from outside.</p>
<h2 id="translating-exceptions">Translating exceptions</h2>
<p>A middleware runs outside the run shell's exception classification. A <code>JobExecutionException</code> it throws
is honoured like one the job raised, including <code>RefireImmediately</code> and the unschedule flags, and a plain
exception is wrapped the same way. Use middleware to tell Quartz what a library's failures mean:</p>
<pre data-lang="csharp"><code>public sealed class TransientFailureMiddleware : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        try
        {
            await next(context, cancellationToken);
        }
        catch (HttpRequestException e) when (e.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
        {
            // Quartz understands this; it does not understand HttpRequestException.
            throw new JobExecutionException(e) { RefireImmediately = true };
        }
    }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Catching a failure and awaiting a delay before calling <code>next</code> again is not a retry. It holds a
thread-pool slot for the whole wait, and the attempt is lost if the process stops. Use a trigger's
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a>.</p>
</blockquote>
<h2 id="per-firing-state">Per-firing state</h2>
<p>One middleware instance serves every firing, so do not keep firing state in a field. Use one of these:</p>
<p><strong>An <code>AsyncLocal&lt;T&gt;</code>.</strong> The value travels with the execution context, so the job and everything it calls
read the value their own firing set:</p>
<pre data-lang="csharp"><code>public sealed class TenantScopeMiddleware : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        // An AsyncLocal, not a field: one instance of this middleware serves every firing the scheduler
        // performs, and several of them can be in flight at once.
        TenantScope.Current.Value = context.Trigger.Key.Group;
        try
        {
            await next(context, cancellationToken);
        }
        finally
        {
            TenantScope.Current.Value = null;
        }
    }
}</code></pre>
<p><strong>The job's dependency-injection scope.</strong> <code>ConfigureJobScope</code> runs once per firing, before anything in
the scope is resolved, and receives the <code>TriggerFiredBundle</code> (see also
<a href="#/quartz-4.x/tutorial/more-about-jobs#jobfactory">More About Jobs</a>):</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // Populated once per firing, before anything in the job's scope is resolved.
    q.ConfigureJobScope((scope, bundle, scheduler) =&gt;
        scope.ServiceProvider.GetRequiredService&lt;TenantHolder&gt;().Tenant = bundle.Trigger.Key.Group);
});</code></pre>
<p><code>Invoke</code> is not passed an <code>IServiceScope</code>, because the scope belongs to the firing, not to a middleware.
Code that needs the firing reads <code>IJobExecutionContextAccessor.Current</code>, which is set for the whole
execution, including inside the pipeline on the way in and out.</p>
<p><strong><code>context.MergedJobDataMap</code>,</strong> to pass something to a <em>listener</em>. An <code>AsyncLocal</code> does not reach one:
an async method restores its caller's execution context, so a value set in <code>Invoke</code> is gone when the run
shell notifies listeners.</p>
<ul>
<li>The merged map is this firing's own copy of the job's and trigger's data, shared by everything that
holds the context. A value put in it is visible to the job, the rest of the pipeline and the listeners
for the whole firing.</li>
<li>Writing to it persists nothing; neither stored map is touched.</li>
<li>Data that must outlive the firing goes in <code>context.JobDetail.JobDataMap</code> on a job marked
<code>[PersistJobDataAfterExecution]</code>, which the job store writes back.</li>
</ul>
<h2 id="the-cancellation-token">The cancellation token</h2>
<p>Forward the token you were given. Passing a different one to <code>next</code> changes the job's <code>Execute</code>
parameter but not <code>IJobExecutionContext.CancellationToken</code>, so a job that reads the context sees the
wrong token. For that reason the built-in timeout interrupts the firing instead of passing a new token.</p>
<h2 id="a-log-scope-per-firing">A log scope per firing</h2>
<p><code>AddJobLogScope</code> (4.3) registers the log scope middleware Quartz ships. Every line logged inside the
pipeline names its firing:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // first, so that what every other middleware logs names the firing too
    q.AddJobLogScope();
});</code></pre>
<table>
<thead>
<tr>
<th>Scope entry</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.job.name</code>, <code>quartz.job.group</code></td>
<td>the job's key</td>
</tr>
<tr>
<td><code>quartz.trigger.name</code>, <code>quartz.trigger.group</code></td>
<td>the trigger's key</td>
</tr>
<tr>
<td><code>quartz.fire.instance.id</code></td>
<td>this firing's <code>FireInstanceId</code></td>
</tr>
</tbody></table>
<ul>
<li>The names are the execution span's attributes, so a log query and a trace query use the same values.</li>
<li><strong>Opt-in</strong>, because a scope is an <code>AsyncLocal</code> write that copies the execution context on every firing.
The scheduler's scope (<code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code>) is opened once per scheduling
loop and needs no call.</li>
<li>Register it first, so every other middleware's lines carry it too. Listener notifications and the run
shell's own lines about the firing are outside the pipeline, and do not.</li>
<li>Calling it twice for one scheduler opens one scope.</li>
<li>A provider shows scopes only when it includes them: <code>IncludeScopes = true</code> on the console formatter or
on OpenTelemetry's logger.</li>
</ul>
<h2 id="timing-a-job-out">Timing a job out</h2>
<p><code>AddJobTimeout</code> registers the timeout middleware Quartz ships. It replaces <code>JobInterruptMonitorPlugin</code>,
which is gone in 4.0 along with its <code>"AutoInterruptable"</code> and <code>"MaxRunTime"</code> job-data-map keys.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // every job gets five minutes, unless it says otherwise
    q.AddJobTimeout(TimeSpan.FromMinutes(5));

    // or: no scheduler-wide budget, and only the jobs and triggers that carry one are bounded
    q.AddJobTimeout();
});</code></pre>
<p>A job sets its own budget with <code>[JobTimeout]</code>, as it declares <code>[DisallowConcurrentExecution]</code>. The
attribute is inherited from a base class or from an interface the job implements, so a contract can set
the budget for everything that implements it:</p>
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
<p>From 4.10, a budget that is data rather than code goes on the job or the trigger. <code>WithJobTimeout</code> writes it
into their data, so a schedule kept in an application's own table gives each job or trigger the budget its row
holds:</p>
<pre data-lang="csharp"><code>// A schedule kept as data: each row holds a cron expression and a budget.
foreach (ScheduledReport report in reports)
{
    ITrigger trigger = TriggerBuilder.Create()
        .WithIdentity(report.Name, "reports")
        .ForJob("report", "reports")
        .WithCronSchedule(report.Cron)
        // null for none of its own; TimeSpan.Zero for no timeout, whatever the job or the scheduler says
        .WithJobTimeout(report.Timeout)
        .Build();

    await scheduler.ScheduleJob(trigger);
}</code></pre>
<p><strong>Precedence:</strong></p>
<ol>
<li>The trigger's <code>WithJobTimeout</code>.</li>
<li>The job's <code>WithJobTimeout</code>.</li>
<li>The job type's <code>[JobTimeout]</code>.</li>
<li><code>AddJobTimeout</code>'s argument.</li>
<li>Without an argument, or when <code>AddJobTimeout</code> was never called, nothing is bounded.</li>
</ol>
<p>Zero at any level means no timeout: its firings are exempt from what comes after it. A table column that
defaults to <code>0</code> passed straight through exempts every row; pass <code>null</code> for "no budget of its own".</p>
<p><strong>Where the budget goes:</strong></p>
<ul>
<li>It is the job's or the trigger's data, under <code>SchedulerConstants.JobTimeout</code> (<code>QRTZ_JOB_TIMEOUT</code>), as the
<code>TimeSpan</code>'s <code>"c"</code> form: every store, serializer and wire format keeps it, and no database migration is needed.</li>
<li>A job's budget bounds every firing of it, a manual <code>TriggerJob</code> included. A backfill slot and a recovered
firing keep their trigger's.</li>
<li><code>GetJobTimeout()</code> reads it back. A trigger rebuilt with <code>GetTriggerBuilder()</code> keeps it, and
<code>WithJobTimeout(null)</code> takes it away.</li>
<li>The <code>Quartz:Schedule</code> section, <code>quartz_jobs.json</code> and <code>quartz_jobs.xml</code> take a trigger's as <code>JobTimeout</code> and
<code>&lt;job-timeout&gt;</code>. The dashboard shows it on the job and trigger pages, and edits a trigger's in <strong>Edit details</strong>.</li>
<li>A value that is not a <code>TimeSpan</code> of zero or more in <code>"c"</code> form, spelled into the key by hand, is no budget:
the middleware logs event 1095 and uses the next level. A bare <code>300</code> is refused, not read as days.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>
<strong>Nothing is bounded without <code>AddJobTimeout</code>.</strong> A scheduler that runs a firing whose job or trigger carries a
budget, but has no timeout middleware, logs event 1094 once and runs it unbounded. A node older than 4.10
keeps the data and ignores it, so roll every node before relying on a budget.</p>
</blockquote>
<p><strong>What a timeout does:</strong></p>
<ol>
<li>The firing is interrupted through <code>IScheduler.InterruptFireInstance</code>, the same path as an operator's
interrupt. <code>IJobExecutionContext.CancellationToken</code>, the token the job holds, is cancelled and
<code>ISchedulerListener.JobInterrupted</code> is raised, afterwards and on the timer's thread: it can arrive after the
firing's <code>JobWasExecuted</code> and after <code>Shutdown(waitForJobsToComplete: true)</code> has returned. See
<a href="#/quartz-4.x/tutorial/scheduler-listeners#hearing-an-interrupt">Hearing an interrupt</a>.</li>
<li>Only the firing that overran is interrupted, by its fire instance id; two concurrent executions of one
job are timed separately.</li>
<li>The middleware raises a <code>JobExecutionException</code> naming the budget. Without it the timeout would look
like success, because the run shell treats a cancelled context token as a completed firing: no
listener would hear of it, no error would be produced, and nothing would retry. From 4.11 its
<code>InnerException</code> is a <code>JobTimeoutException</code>.</li>
</ol>
<p><strong>A timeout is a retryable failure.</strong> It arrives as a <code>JobExecutionException</code>, so the trigger's
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs"><code>RetryPolicy</code></a> decides what happens next, as for any failure. A
retry is a new acquisition with a new fire instance, so the pipeline runs again with the full budget.</p>
<p><strong>A budget may be longer than a timer can wait.</strong> One past about 49.7 days, the limit of
<code>System.Threading.Timer</code>, is timed in several waits rather than refused.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>
<strong>A job that ignores its <code>CancellationToken</code> cannot be stopped.</strong> Cancellation is cooperative and
nothing in .NET aborts running code. Such a job runs to completion, holding its thread-pool slot, and is
reported as timed out only when it returns, so a budget does not free capacity for it. Turn on
<code>CA2016</code>, the analyzer that flags a job not forwarding its token.</p>
<p>An exception the job threw that is <em>not</em> a cancellation is kept even when the budget had expired,
because it says more about what went wrong. The overrun is logged either way.</p>
</blockquote>
<h3 id="telling-a-timeout-apart">Telling a timeout apart</h3>
<p>From 4.11, a timeout is recognisable by type, and a firing says why its token was signalled.</p>
<ul>
<li><strong>The failure.</strong> A listener is still handed a <code>JobExecutionException</code>, which stays sealed. Its
<code>InnerException</code> is a <code>JobTimeoutException</code>: <code>Timeout</code> is the budget, and its own <code>InnerException</code> is the
job's <code>OperationCanceledException</code>, kept for its stack trace. A job that ignored its token and returned has
none.</li>
<li><strong>To test a listener,</strong> <code>JobExecutionException.FromTimeout(timeout, context, cancellation)</code> builds what it is
handed: the middleware builds both of its throws with it. A job that throws it itself was not interrupted, and
<code>GetCancellationCause()</code> stays <code>None</code>.</li>
<li><strong>Test the type, not <code>GetBaseException()</code>,</strong> which still answers "The operation was canceled." for a job
that stopped.</li>
<li><strong>What names a failure names the timeout.</strong> <code>error.type</code> on the span and on
<code>quartz.job.execution.duration</code> is <code>Quartz.JobTimeoutException</code>, and so is the execution history's exception
type, which the dashboard, the HTTP API and MCP show.</li>
<li><strong>The cause.</strong> <code>context.GetCancellationCause()</code> answers from the moment the token is signalled, inside the
job and in a listener after the run. The first to ask wins:</li>
</ul>
<table>
<thead>
<tr>
<th><code>FiringCancellationCause</code></th>
<th>The token was signalled by</th>
</tr>
</thead>
<tbody><tr>
<td><code>None</code></td>
<td>nothing yet</td>
</tr>
<tr>
<td><code>Interrupt</code></td>
<td><code>Interrupt</code>, <code>InterruptFireInstance</code>, the dashboard, the HTTP API, MCP, a <code>CancelPrevious</code> fire, or another node's interrupt request</td>
</tr>
<tr>
<td><code>Shutdown</code></td>
<td>the shutdown, as <a href="#/quartz-4.x/configuration/reference#scheduler"><code>ShutdownJobInterruption</code></a> decides, a firing then handed back for recovery included</td>
</tr>
<tr>
<td><code>Timeout</code></td>
<td>the timeout middleware</td>
</tr>
<tr>
<td><code>External</code></td>
<td>the token a <code>JobExecutionContextBuilder</code> context was linked to, or whatever signals a context Quartz did not build</td>
</tr>
</tbody></table>
<p>A job that ignored an operator's interrupt and then ran past its budget answers <code>Interrupt</code>, and the firing
still fails with a <code>JobTimeoutException</code>.</p>
<p>A middleware registered before <code>AddJobTimeout</code> that hands <code>next</code> a wrapping context of its own leaves the timeout
nothing to record on: listeners read <code>Interrupt</code>, and the job, which holds the wrapper, reads <code>External</code>.</p>
<pre data-lang="csharp"><code>public sealed class SyncJob(ILogger&lt;SyncJob&gt; logger) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await Task.Delay(TimeSpan.FromMinutes(1), cancellationToken);
        }
        catch (OperationCanceledException)
        {
            // Interrupt, Shutdown or Timeout: whichever asked first.
            logger.LogInformation("Sync stopped: {Cause}", context.GetCancellationCause());
            throw;
        }
    }
}</code></pre>
<pre data-lang="csharp"><code>public sealed class OverrunAlertListener(ILogger&lt;OverrunAlertListener&gt; logger) : IJobListener
{
    public string Name =&gt; "overrun-alert";

    public ValueTask JobWasExecuted(IJobExecutionContext context, JobExecutionException? jobException, CancellationToken cancellationToken = default)
    {
        // A timeout is a failure whose cause is a JobTimeoutException carrying the budget.
        if (jobException?.InnerException is JobTimeoutException timeout)
        {
            logger.LogError("{JobKey} ran past its {Timeout} budget", context.JobDetail.Key, timeout.Timeout);
        }
        else if (context.GetCancellationCause() == FiringCancellationCause.Shutdown)
        {
            logger.LogInformation("{JobKey} was stopped by a shutdown", context.JobDetail.Key);
        }

        return default;
    }
}</code></pre>
<h2 id="a-random-delay-before-each-run">A random delay before each run</h2>
<p>Jobs that share a schedule start in the same second, and so do their calls to a remote service. A
middleware can hold each firing back by a random amount first
(asked for in discussions <a href="https://github.com/quartznet/quartznet/discussions/2227">#2227</a> and
<a href="https://github.com/quartznet/quartznet/discussions/1482">#1482</a>). A job opts in with a job-data key:</p>
<pre data-lang="csharp"><code>public static class StartJitter
{
    // The job-data key a job sets to opt in: the most seconds its start may be delayed by.
    public const string MaxDelaySeconds = "start-jitter-max-seconds";
}

public sealed class StartJitterMiddleware(TimeProvider timeProvider, Random random) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(IJobExecutionContext context, JobExecutionDelegate next, CancellationToken cancellationToken = default)
    {
        if (context.MergedJobDataMap.TryGetDouble(StartJitter.MaxDelaySeconds, out double maxSeconds) &amp;&amp; maxSeconds &gt; 0)
        {
            TimeSpan delay = TimeSpan.FromSeconds(random.NextDouble() * maxSeconds);

            // The firing's token, so interrupting the firing ends the wait and the job does not run.
            // ScheduledFireTimeUtc is left alone, so the firing's occurrence stays what the trigger said.
            await Task.Delay(delay, timeProvider, cancellationToken);
        }

        await next(context, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.AddJobMiddleware(provider =&gt; new StartJitterMiddleware(
        provider.GetService&lt;TimeProvider&gt;() ?? TimeProvider.System,
        Random.Shared));

    // each firing of this job waits a random time of up to 30 seconds before it runs
    q.AddJob&lt;ReportJob&gt;(job =&gt; job
        .WithIdentity("report")
        .UsingJobData(StartJitter.MaxDelaySeconds, 30));
});</code></pre>
<ul>
<li>The trigger and its <code>ScheduledFireTimeUtc</code> are unchanged, so the occurrence is what the schedule said.</li>
<li>The wait is part of the run. <code>JobRunTime</code>, the history's <code>Duration</code> and <code>quartz.job.execution.duration</code>
include it. The history's fired-at time and <code>quartz.job.execution.start_delay</code> do not: both are taken
before the pipeline is called.</li>
<li>The wait holds a worker thread slot. Size the thread pool for it, or keep the maximum small.</li>
<li>For a fixed, deterministic spread per job, a cron trigger can use
<a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution"><code>H</code></a>.</li>
</ul>
<h2 id="middleware-or-a-listener">Middleware or a listener?</h2>
<table>
<thead>
<tr>
<th>Use middleware when you need to</th>
<th>Use a listener when you need to</th>
</tr>
</thead>
<tbody><tr>
<td>wrap the execution — a scope, a stopwatch, a transaction</td>
<td>be told that something happened</td>
</tr>
<tr>
<td>decide whether the job runs at all</td>
<td>veto a fire (<code>ITriggerListener.VetoJobExecution</code>)</td>
</tr>
<tr>
<td>catch or translate what the job threw</td>
<td>react to the failure the run shell reports</td>
</tr>
<tr>
<td>set ambient state the job will read</td>
<td>react to scheduling events that are not executions at all — a trigger paused, the scheduler shutting down</td>
</tr>
<tr>
<td>act only on this scheduler's job executions</td>
<td>select which jobs or triggers you hear about, with a matcher</td>
</tr>
</tbody></table>
<p>Listeners stay notification-only. The two compose: a middleware does its work and a listener records
what happened.</p>
`
})
