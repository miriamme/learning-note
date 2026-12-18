// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/delegate-jobs", {
  ko: `<blockquote>
<p>Quartz 4.3 이상에 적용됩니다.</p>
</blockquote>
<p>delegate 작업은 어떤 매개 변수가 무엇인지 알 수 있는 lambda입니다. <code>ScheduleJob</code>은 트리거와 하나씩 추가하고 <code>AddJob</code>는 그 자체에 대해 하나가 추가됩니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.ScheduleJob(
        "session-cleanup",
        static async (ISessionStore sessions, ILogger&lt;SessionCleanup&gt; log, CancellationToken cancellationToken) =&gt;
        {
            int purged = await sessions.PurgeExpired(cancellationToken);
            log.LogInformation("Purged {Count} expired sessions", purged);
        },
        trigger =&gt; trigger.WithCronSchedule("0 0 * * * ?"));
});

services.AddQuartzHostedService();</code></pre>
<h2 id="what-each-parameter-is-handed">각 매개 변수가 왼손잡이는 것</h2>
<table>
<thead>
<tr>
<th>Parameter type</th>
<th>Handed</th>
</tr>
</thead>
<tbody><tr>
<td><code>IJobExecutionContext</code></td>
<td>제출하기</td>
</tr>
<tr>
<td><code>CancellationToken</code></td>
<td>firing의 토큰, 같은 <code>context.CancellationToken</code> 운반</td>
</tr>
<tr>
<td><code>IServiceProvider</code></td>
<td>실행의 DI 범위</td>
</tr>
<tr>
<td>다른 유형</td>
<td><code>GetRequiredService</code>을 그 범위에서</td>
</tr>
</tbody></table>
<ul>
<li>모든 매개 변수의 유형을 작성합니다. 그들은 delegate 유형이 없으며 컴파일하지 않습니다.</li>
<li><code>Task</code>, <code>ValueTask</code> 또는 아무것도 반환합니다. <code>AddJob</code> 및 <code>ScheduleJob</code>는 다른 반환 유형, <code>async void</code>, <code>ref</code>, <code>out</code>, <code>in</code>, 포인터 또는 <code>ref</code> 구조 매개 변수 및 결합된 delegate를 위해 <code>ArgumentException</code>를 던졌습니다.</li>
<li><code>async () =&gt; await repo.Count()</code> 반환 <code>Task&lt;int&gt;</code>, 그리고 거부. 작업이 결과가 없습니다. 블록 바디를 사용하거나 <code>IJobExecutionContext.Result</code>을 설정합니다.</li>
<li>누락된 서비스는 등록이 아닌, 실패합니다: 런 쉘은 <code>JobExecutionException</code>을 내부 예외가 컨테이너의 경우를 보여줍니다.</li>
<li>스케줄러의 자체 부품은 시작시 실패한 유효성 검사를 실패: <code>IScheduler</code>, <code>ISchedulerFactory</code>, 스케줄러의 옵션. <code>IJobExecutionContext</code>을 가져와 <code>context.Scheduler</code>를 읽으십시오. 등록 된 작업의 생성자에 대한 규칙입니다. <a href="#/quartz-4.x/multi-tenancy#which-scheduler-s-parts-a-job-is-built-from">↗ 어떤 스케줄러의 작업이 내장되어 있습니다</a></li>
<li><strong>작업 데이터</strong>는 <code>context.MergedJobDataMap</code>입니다. 그것은 재산에 적용되지 않습니다, lambda가 none 이후.</li>
</ul>
<h2 id="bound-at-compile-time">컴파일 시간에 Bound</h2>
<p>Quartz의 소스 생성기는 프로젝트 컴파일시 lambda 또는 방법 그룹으로 작성된 핸들러를 바인딩합니다. <code>AddJob</code> 또는 <code>ScheduleJob</code> 통화를 가로지르며 각 매개 변수를 해결하고 핸들러를 호출하는 코드를 작성합니다. 다음의 헌팅턴은 반사가 없고 인수에 대한 아무것도 할당하지 않습니다.</p>
<p>다른 핸들러는 작업이 추가될 때 반사에 의해 경계됩니다. 두 경로는 동일한 인수를 손으로하고 같은 예외로 실패하고, 둘 다 workmed 손질과 네이티브 AOT의 밑에.</p>
<table>
<thead>
<tr>
<th>회사 소개</th>
<th>Bound</th>
</tr>
</thead>
<tbody><tr>
<td>lambda 또는 방법 그룹, C# 11 이상</td>
<td>컴파일 시간에</td>
</tr>
<tr>
<td><code>Delegate</code> 변수 또는 매개 변수, 캐스트, <code>new Func&lt;…&gt;(…)</code></td>
<td>반영에 의해</td>
</tr>
<tr>
<td>매개변수 유형 다른 <code>file</code>는 이름 할 수 없습니다: 유형 매개변수, <code>private</code> 또는 <code>file</code> 유형, 튜플</td>
<td>반영에 의해</td>
</tr>
<tr>
<td>Quartz 형태는 다음과 같습니다. 결과, <code>async void</code>, <code>ref</code>, <code>ref</code> 구조</td>
<td>통화에 의해 재 융화</td>
</tr>
<tr>
<td>C # 10에서 모든 것</td>
<td>반영에 의해</td>
</tr>
<tr>
<td><code>&lt;DisableQuartzAnalyzers&gt;true&lt;/DisableQuartzAnalyzers&gt;</code>과 함께 모든 것</td>
<td>반영에 의해</td>
</tr>
</tbody></table>
<p>패키지의 빌드 파일은 <code>Quartz.Generated</code>을 <code>InterceptorsNamespaces</code>로 추가합니다. 반사로 바인딩을 제거하는 프로젝트.</p>
<h2 id="adding-one">더 보기</h2>
<table>
<thead>
<tr>
<th>호출</th>
<th>한국어</th>
<th>그것의 트리거</th>
</tr>
</thead>
<tbody><tr>
<td><code>ScheduleJob(name, handler, trigger)</code></td>
<td>트리거의 정체성을 가지고 설명합니다. 내구성이 없습니다.</td>
<td><code>trigger</code>가 이름을 변경하지 않는 <code>name</code>을 명명했습니다.</td>
</tr>
<tr>
<td><code>AddJob(name, handler, configure)</code></td>
<td><code>name</code>은 기본 그룹에서, <code>configure</code>가 정체성을 설정하지 않는 한; 내구성</td>
<td>아무도 설명합니다 : <code>AddTrigger</code>과 함께 하나 추가하거나 <code>TriggerJob</code>로 불립니다.</td>
</tr>
</tbody></table>
<p>각에는 <code>IServiceProvider</code>이 걸리는 트윈이 있으며, 구성은 서비스에서 읽습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // Durable, and fired only by a trigger of its own or by TriggerJob.
    q.AddJob("send-digest", static (IEmailSender email, CancellationToken cancellationToken) =&gt;
        email.SendDigest(cancellationToken));

    q.AddTrigger(trigger =&gt; trigger
        .ForJob("send-digest")
        .WithCronSchedule("0 0 7 ? * MON-FRI"));
});</code></pre>
<p>1-off 발포는 자신의 데이터로 불린 이름의 작업입니다.</p>
<pre data-lang="csharp"><code>// A one-off firing of the named job, carrying data of its own.
await scheduler.TriggerJob(
    new JobKey("send-digest"),
    new JobDataMap { ["recipient"] = "ada@example.com" },
    cancellationToken);</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob("send-digest", static (IJobExecutionContext context, ILogger&lt;SessionCleanup&gt; log) =&gt;
    {
        string? recipient = context.MergedJobDataMap.GetString("recipient");
        log.LogInformation("Digest for {Recipient}, fired by {Trigger}", recipient, context.Trigger.Key);
    });
});</code></pre>
<h2 id="persistence-and-clusters">Persistence와 clusters</h2>
<ul>
<li>모든 delegate 작업은 <code>Quartz.Impl.DelegateJob, Quartz</code>로 저장됩니다. 이름은 모든 노드에 해결되므로 다른 어떤 것과 같은 작업 persists 및 클러스터를 사용합니다. <code>Description</code> 기본값은 <code>Delegate job '&lt;name&gt;'</code>입니다.</li>
<li>작업 키는 정체성입니다. 핸들러는 코드이며 저장되지 않습니다. 실행는 작업의 열쇠에 의해 발견, 일정에 실행을.</li>
<li>스케줄러를 실행하는 모든 노드에서 작업 등록. 노드가 <code>JobExecutionException</code> 의 를 의로 의하면 키와 스케줄러를 의문하고 트리거의 재량 정책과 <code>SchedulerError</code>가 적용된다.</li>
<li>1개의 스케줄러에 한 키 아래 두 핸들러가 스케줄러가 시작될 때 거부됩니다.</li>
<li>Named Schedulers는 자신의 핸들러를 유지합니다. 두 스케줄러의 동일한 키는 두 개의 작업입니다.</li>
<li><code>IsJobTypeAllowed</code>은 <a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">HTTP API</a> 또는 대쉬보드에 대한 허용 목록은 <code>Quartz.Impl.DelegateJob, Quartz</code>를 호출하여 입력 이름을 입력하여 delegate 작업을 추가할 수 있어야 합니다. 이러한 작업은 핸들러가 키에 등록되면만 실행됩니다. <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">↗ 작업 유형이 명명 될 수 있는 좁은 설명</a></li>
</ul>
<h2 id="what-composes">어떤 작곡</h2>
<table>
<thead>
<tr>
<th>제품 정보</th>
<th>delegate 작업과</th>
</tr>
</thead>
<tbody><tr>
<td><code>[DisallowConcurrentExecution]</code></td>
<td><code>AddJob</code>의 <code>configure</code>에서 <code>.DisallowConcurrentExecution()</code>을 설명합니다. 두 저장소 모두는 그것을 시행합니다.</td>
</tr>
<tr>
<td><code>[PersistJobDataAfterExecution]</code></td>
<td><code>.PersistJobDataAfterExecution()</code> <code>AddJob</code>의 <code>configure</code></td>
</tr>
<tr>
<td><code>[JobTimeout]</code></td>
<td>작업에 <code>WithJobTimeout</code> 또는 트리거, 또는 모든 일을 위해 <code>AddJobTimeout(defaultTimeout)</code>; lambda에 넣어하는 특성이 없습니다 <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></td>
</tr>
<tr>
<td>Retry 정책, 작업 시간, 실행 그룹, 선호 노드, 달력</td>
<td>트리거에 설명합니다. 어떤 작업.</td>
</tr>
<tr>
<td>Middleware, 리스너, 실행 기록, 미터</td>
<td>변경되지 않습니다. 그들이 보고서를 <code>DelegateJob</code>.</td>
</tr>
<tr>
<td><code>ConfigureJobScope</code></td>
<td>핸들러의 서비스 앞에 실행은 해결됩니다.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // DelegateJob carries no [JobTimeout], so a budget of the job's or the trigger's own, or the scheduler-wide default, bounds it.
    q.AddJobTimeout(TimeSpan.FromMinutes(5));

    q.AddJob(
        "reindex",
        static async (ISessionStore sessions, CancellationToken cancellationToken) =&gt;
        {
            await sessions.PurgeExpired(cancellationToken);
        },
        job =&gt; job
            .WithIdentity("reindex", "maintenance")
            .WithDescription("Rebuilds the session index")
            // The attribute's builder form: every delegate job shares one type.
            .DisallowConcurrentExecution());

    q.AddTrigger(trigger =&gt; trigger
        .ForJob("reindex", "maintenance")
        .WithCronSchedule("0 0/15 * * * ?")
        .WithJobTimeout(TimeSpan.FromMinutes(10))
        .WithRetryPolicy(RetryPolicy.Exponential(3, TimeSpan.FromSeconds(30))));
});</code></pre>
<h2 id="when-to-write-an-ijob-class-instead"><code>IJob</code> 클래스를 대신 작성할 때</h2>
<ul>
<li>작업은 유형 입력을 필요로 합니다: <code>IJob&lt;TInput&gt;</code>와 <code>ScheduleJob&lt;TJob, TInput&gt;</code>는 종류가 갑니다.</li>
<li>그것은 테스트해야, 재사용 또는 코드베이스의 이름으로 찾을.</li>
<li>작업 데이터는 속성으로 도착해야 합니다.</li>
<li>스케줄러가 동일한 작업을 실행하는 모든 노드가 아닙니다. 클래스는 유형 이름에 의해 해결됩니다. delegate 작업은 핸들러가 등록해야 합니다.</li>
</ul>
<h2 id="related">관련 설명</h2>
<ul>
<li>Quartz : <code>AddJob&lt;T&gt;</code>, <code>AddTrigger&lt;T&gt;</code> 및 <code>ScheduleJob&lt;T&gt;</code>을 사용하여 <a href="#/quartz-4.x/tutorial/using-quartz">↗ Quartz 사용하기</a></li>
<li>Attributes와 작업 선언 : <code>[QuartzJob]</code> 및 <code>[CronTrigger]</code> 또는 <code>[SimpleTrigger]</code>로 선언 된 클래스 <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">↗ 특성으로 작업 선언하기</a></li>
<li>일하는 일: 1개의 일의 많은 부족한 발포 <a href="#/quartz-4.x/how-tos/one-off-job">↗ 일회성 작업</a></li>
</ul>
`,
  en: `<blockquote>
<p>Applies to Quartz 4.3 and later.</p>
</blockquote>
<p>A delegate job is a lambda whose parameters are what it needs. <code>ScheduleJob</code> adds one with its trigger,
and <code>AddJob</code> adds one on its own.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.ScheduleJob(
        "session-cleanup",
        static async (ISessionStore sessions, ILogger&lt;SessionCleanup&gt; log, CancellationToken cancellationToken) =&gt;
        {
            int purged = await sessions.PurgeExpired(cancellationToken);
            log.LogInformation("Purged {Count} expired sessions", purged);
        },
        trigger =&gt; trigger.WithCronSchedule("0 0 * * * ?"));
});

services.AddQuartzHostedService();</code></pre>
<h2 id="what-each-parameter-is-handed">What each parameter is handed</h2>
<table>
<thead>
<tr>
<th>Parameter type</th>
<th>Handed</th>
</tr>
</thead>
<tbody><tr>
<td><code>IJobExecutionContext</code></td>
<td>the firing</td>
</tr>
<tr>
<td><code>CancellationToken</code></td>
<td>the firing's token, the same one <code>context.CancellationToken</code> carries</td>
</tr>
<tr>
<td><code>IServiceProvider</code></td>
<td>the firing's DI scope</td>
</tr>
<tr>
<td>any other type</td>
<td><code>GetRequiredService</code> from that scope</td>
</tr>
</tbody></table>
<ul>
<li><strong>Write every parameter's type.</strong> A lambda without them has no delegate type and does not compile.</li>
<li><strong>Return <code>Task</code>, <code>ValueTask</code> or nothing.</strong> <code>AddJob</code> and <code>ScheduleJob</code> throw <code>ArgumentException</code> for
any other return type, <code>async void</code>, a <code>ref</code>, <code>out</code>, <code>in</code>, pointer or ref struct parameter, and a
combined delegate.</li>
<li><strong><code>async () =&gt; await repo.Count()</code> returns <code>Task&lt;int&gt;</code>, and is refused.</strong> A job has no result. Use a
block body, or set <code>IJobExecutionContext.Result</code>.</li>
<li><strong>A missing service fails the firing</strong>, not the registration: the run shell reports a
<code>JobExecutionException</code> whose inner exception is the container's.</li>
<li><strong>A scheduler's own parts fail validation at startup</strong>: <code>IScheduler</code>, <code>ISchedulerFactory</code>, a
scheduler's options. Take <code>IJobExecutionContext</code> and read <code>context.Scheduler</code>. It is the rule for
<a href="#/quartz-4.x/multi-tenancy#which-scheduler-s-parts-a-job-is-built-from">a registered job's constructor</a>.</li>
<li><strong>Job data</strong> is <code>context.MergedJobDataMap</code>. It is not applied to properties, since a lambda has none.</li>
</ul>
<h2 id="bound-at-compile-time">Bound at compile time</h2>
<p>Quartz's source generator binds a handler written as a lambda or a method group when the project
compiles. It intercepts the <code>AddJob</code> or <code>ScheduleJob</code> call and writes code that resolves each parameter
and calls the handler. A firing then runs no reflection and allocates nothing for the arguments.</p>
<p>Any other handler is bound by reflection when the job is added. Both paths hand the same arguments and
fail with the same exceptions, and both work trimmed and under native AOT.</p>
<table>
<thead>
<tr>
<th>The handler</th>
<th>Bound</th>
</tr>
</thead>
<tbody><tr>
<td>A lambda or a method group, C# 11 or later</td>
<td>At compile time</td>
</tr>
<tr>
<td>A <code>Delegate</code> variable or parameter, a cast, <code>new Func&lt;…&gt;(…)</code></td>
<td>By reflection</td>
</tr>
<tr>
<td>A parameter type another file cannot name: a type parameter, a <code>private</code> or <code>file</code> type, a tuple</td>
<td>By reflection</td>
</tr>
<tr>
<td>A shape Quartz refuses: a result, <code>async void</code>, <code>ref</code>, a ref struct</td>
<td>Refused by the call</td>
</tr>
<tr>
<td>Any, in C# 10</td>
<td>By reflection</td>
</tr>
<tr>
<td>Any, with <code>&lt;DisableQuartzAnalyzers&gt;true&lt;/DisableQuartzAnalyzers&gt;</code></td>
<td>By reflection</td>
</tr>
</tbody></table>
<p>The package's build file adds <code>Quartz.Generated</code> to <code>InterceptorsNamespaces</code>. A project that removes it
binds by reflection.</p>
<h2 id="adding-one">Adding one</h2>
<table>
<thead>
<tr>
<th>Call</th>
<th>The job</th>
<th>Its trigger</th>
</tr>
</thead>
<tbody><tr>
<td><code>ScheduleJob(name, handler, trigger)</code></td>
<td>takes its trigger's identity; not durable</td>
<td>named <code>name</code> unless <code>trigger</code> renames it</td>
</tr>
<tr>
<td><code>AddJob(name, handler, configure)</code></td>
<td><code>name</code> in the default group, unless <code>configure</code> sets an identity; durable</td>
<td>none: add one with <code>AddTrigger</code>, or fire it with <code>TriggerJob</code></td>
</tr>
</tbody></table>
<p>Each has a twin whose callback also takes the <code>IServiceProvider</code>, for configuration read from services.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // Durable, and fired only by a trigger of its own or by TriggerJob.
    q.AddJob("send-digest", static (IEmailSender email, CancellationToken cancellationToken) =&gt;
        email.SendDigest(cancellationToken));

    q.AddTrigger(trigger =&gt; trigger
        .ForJob("send-digest")
        .WithCronSchedule("0 0 7 ? * MON-FRI"));
});</code></pre>
<p>A one-off firing is the named job fired with data of its own:</p>
<pre data-lang="csharp"><code>// A one-off firing of the named job, carrying data of its own.
await scheduler.TriggerJob(
    new JobKey("send-digest"),
    new JobDataMap { ["recipient"] = "ada@example.com" },
    cancellationToken);</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob("send-digest", static (IJobExecutionContext context, ILogger&lt;SessionCleanup&gt; log) =&gt;
    {
        string? recipient = context.MergedJobDataMap.GetString("recipient");
        log.LogInformation("Digest for {Recipient}, fired by {Trigger}", recipient, context.Trigger.Key);
    });
});</code></pre>
<h2 id="persistence-and-clusters">Persistence and clusters</h2>
<ul>
<li><strong>Every delegate job is stored as <code>Quartz.Impl.DelegateJob, Quartz</code>.</strong> The name resolves on every
node, so the job persists and clusters like any other. Its <code>Description</code> defaults to
<code>Delegate job '&lt;name&gt;'</code>.</li>
<li><strong>The job key is the identity.</strong> The handler is code and is not stored. A firing finds it by the job's
key, on the scheduler that fires it.</li>
<li><strong>Register the job on every node</strong> that runs the scheduler. A node without it fails the firing with a
<code>JobExecutionException</code> naming the key and the scheduler, so the trigger's retry policy and
<code>SchedulerError</code> apply.</li>
<li><strong>Two handlers under one key on one scheduler</strong> are refused when the scheduler starts.</li>
<li><strong>Named schedulers keep their own handlers.</strong> The same key on two schedulers is two jobs.</li>
<li><strong>An <code>IsJobTypeAllowed</code> allow-list</strong> on the <a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">HTTP API</a>
or the <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">dashboard</a> must allow
<code>Quartz.Impl.DelegateJob, Quartz</code> for a caller to add a delegate job by type name. Such a job runs
only if a handler is registered under its key.</li>
</ul>
<h2 id="what-composes">What composes</h2>
<table>
<thead>
<tr>
<th>Feature</th>
<th>With a delegate job</th>
</tr>
</thead>
<tbody><tr>
<td><code>[DisallowConcurrentExecution]</code></td>
<td><code>.DisallowConcurrentExecution()</code> in <code>AddJob</code>'s <code>configure</code>; both stores enforce it</td>
</tr>
<tr>
<td><code>[PersistJobDataAfterExecution]</code></td>
<td><code>.PersistJobDataAfterExecution()</code> in <code>AddJob</code>'s <code>configure</code></td>
</tr>
<tr>
<td><code>[JobTimeout]</code></td>
<td><a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out"><code>WithJobTimeout</code> on the job or the trigger, or <code>AddJobTimeout(defaultTimeout)</code> for every job</a>; there is no attribute to put on a lambda</td>
</tr>
<tr>
<td>Retry policy, job timeout, execution group, preferred node, calendar</td>
<td>on the trigger, as for any job</td>
</tr>
<tr>
<td>Middleware, listeners, execution history, metrics</td>
<td>unchanged; the job type they report is <code>DelegateJob</code></td>
</tr>
<tr>
<td><code>ConfigureJobScope</code></td>
<td>runs before the handler's services are resolved</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // DelegateJob carries no [JobTimeout], so a budget of the job's or the trigger's own, or the scheduler-wide default, bounds it.
    q.AddJobTimeout(TimeSpan.FromMinutes(5));

    q.AddJob(
        "reindex",
        static async (ISessionStore sessions, CancellationToken cancellationToken) =&gt;
        {
            await sessions.PurgeExpired(cancellationToken);
        },
        job =&gt; job
            .WithIdentity("reindex", "maintenance")
            .WithDescription("Rebuilds the session index")
            // The attribute's builder form: every delegate job shares one type.
            .DisallowConcurrentExecution());

    q.AddTrigger(trigger =&gt; trigger
        .ForJob("reindex", "maintenance")
        .WithCronSchedule("0 0/15 * * * ?")
        .WithJobTimeout(TimeSpan.FromMinutes(10))
        .WithRetryPolicy(RetryPolicy.Exponential(3, TimeSpan.FromSeconds(30))));
});</code></pre>
<h2 id="when-to-write-an-ijob-class-instead">When to write an <code>IJob</code> class instead</h2>
<ul>
<li>The job needs a typed input: <code>IJob&lt;TInput&gt;</code> and <code>ScheduleJob&lt;TJob, TInput&gt;</code> take a class.</li>
<li>It should be tested, reused or found by name in the code base.</li>
<li>Job data should arrive as properties.</li>
<li>Not every node that runs the scheduler registers the same jobs. A class resolves by its type name; a
delegate job needs its handler registered.</li>
</ul>
<h2 id="related">Related</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/using-quartz">Using Quartz</a>: <code>AddJob&lt;T&gt;</code>, <code>AddTrigger&lt;T&gt;</code> and <code>ScheduleJob&lt;T&gt;</code></li>
<li><a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">Declaring Jobs with Attributes</a>: a class declared with
<code>[QuartzJob]</code> and <code>[CronTrigger]</code> or <code>[SimpleTrigger]</code></li>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a>: many short-lived firings of one job</li>
</ul>
`
})
