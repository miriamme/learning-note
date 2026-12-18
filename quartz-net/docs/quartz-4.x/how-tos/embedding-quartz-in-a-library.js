// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/embedding-quartz-in-a-library", {
  ko: `<p>작업 일정 (메시지 버스 통합, 토큰 푸딩, 멀티텐트 프레임워크, 아웃 박스) 내부의 라이브러리의 저자는 스케줄러를 소유합니다. Wolverine <code>Quartz.NET</code>은 하나의 실제 라이브러리에 동일한 조언을 적용합니다. <a href="#/quartz-4.x/how-tos/wolverine">↗ Wolverine과 Quartz.NET 함께 사용하기</a></p>
<h2 id="who-owns-the-scheduler">스케줄러를 소유하는 것</h2>
<table>
<thead>
<tr>
<th>Arrangement</th>
<th>때 사용</th>
</tr>
</thead>
<tbody><tr>
<td>스케줄러 — <code>AddQuartz("mylib", …)</code>이라는 이름</td>
<td>작업은 자체 스레드 풀, 저장소, 시작 및 중지를 필요로</td>
</tr>
<tr>
<td>어떤 스케줄러가 존재한다는 것을 이해 — <code>ConfigureAllQuartzSchedulers(…)</code></td>
<td>작지만 정기적인 관리입니다.</td>
</tr>
<tr>
<td><strong>공유 스케줄러 내부의 실행 그룹</strong></td>
<td>애플리케이션의 스케줄러를 공유하지만, 공유를 캡</td>
</tr>
</tbody></table>
<p>Scheduler라는 이름은 두 번째 스레드 풀, 인수 루프 및 시계의 비용에서 애플리케이션의 부하를 격리. 어떤 비용을 관리하고 아무것도 고립시키는. 대부분의 라이브러리는 세 번째를 원합니다. 하나의 스케줄러는 이름의 실행 그룹과 제한이 있습니다. <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></p>
<blockquote class="warn">
<p><strong>WARNING</strong>은 컨테이너가 라이브러리 내부 <code>QuartzSchedulerBuilder</code>에 대해 알 수 없는 스케줄러를 <code>ISchedulerRegistry</code>, 대시보드, 건강 체크 및 호스트의 종료가 볼 수 없습니다. 같은 테이블에 대해 두 개의 라이브러리는 서로의 불이 켜진 트리거를 시작합니다. 애플리케이션의 컨테이너를 통해 등록.</p>
</blockquote>
<h3 id="a-scheduler-of-your-own">자신의 일정</h3>
<pre data-lang="csharp"><code>// Everything this library registers lands under the scheduler's own service key: its thread
// pool, its job store, its listeners. Nothing it does can starve the application's scheduler,
// and nothing the application configures reaches this one.
services.AddQuartz("acme.outbox", q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));
    q.UseDefaultThreadPool(maxConcurrency: 4);
});</code></pre>
<p>그것의 스레드 풀, 일 저장소, 리스너 및 미들웨어는 그것의 이름에 의해 열쇠가 됩니다. 열쇠가 없는 서비스로 해결하십시오:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = provider.GetRequiredKeyedService&lt;IScheduler&gt;("acme.outbox");</code></pre>
<p>이름 연산자를 사용하여 역방향 DNS 접두사와 같은 당신의 이름으로 인식합니다. 동일한 이름의 두 번째 스케줄러 (case-insensitive)는 등록에 거부됩니다. 다중 스케줄러를 참조하십시오. <a href="#/quartz-4.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></p>
<h3 id="an-execution-group-if-you-are-sharing">실행 그룹, 당신이 공유하는 경우</h3>
<p>그룹 이름에 의해 한 한 한 한 한도 설정; 그 그룹에 모든 트리거는 그것에 대해 계산:</p>
<pre data-lang="csharp"><code>services.ConfigureAllQuartzSchedulers(q =&gt; q.UseExecutionLimits(limits =&gt; limits
    .ForGroup("acme.outbox", maxConcurrent: 4)
    .ForOtherGroups(int.MaxValue)));</code></pre>
<p><code>WithExecutionGroup("acme.outbox")</code> 또는 <code>OneOffJobOptions.ExecutionGroup</code>로 태그 트리거. 노드-경로와 <a href="#/quartz-4.x/tutorial/execution-groups">실행 그룹</a>에 클러스터-경로 제한을 선택합니다.</p>
<h2 id="contributing-to-a-scheduler-you-do-not-own">스케줄러에 기여하지 않는</h2>
<p><code>ConfigureAllQuartzSchedulers</code>은 이미 등록된 모든 스케줄러에 delegate를 적용하고, <code>AddQuartz</code>의 일부로 각 등록한 후, 라이브러리에는 많은 스케줄러가 있는지, 그 이름, 또는 먼저 등록한지 알 수 없습니다.</p>
<pre data-lang="csharp"><code>public static IServiceCollection AddAcmeOutbox(this IServiceCollection services)
{
    // Contributing twice is contributing twice: Quartz will not apply one delegate instance to one
    // scheduler more than once, but a second call here creates a second delegate. Guard the
    // extension method, not the delegate.
    if (services.Any(descriptor =&gt; descriptor.ServiceType == typeof(AcmeOutboxMarker)))
    {
        return services;
    }

    services.AddSingleton&lt;AcmeOutboxMarker&gt;();

    // Applied to every scheduler in the container - those registered before this call, and those
    // registered after it. The application decides how many schedulers there are and what they are
    // called; this does not have to know.
    services.ConfigureAllQuartzSchedulers(q =&gt;
    {
        q.AddJob&lt;DrainOutboxJob&gt;(j =&gt; j
            .WithIdentity(DrainOutboxJob.Key)
            .StoreDurably());

        q.AddTrigger(t =&gt; t
            .WithIdentity("drain", DrainOutboxJob.Key.Group)
            .ForJob(DrainOutboxJob.Key)
            .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(30)).RepeatForever()));
    });

    return services;
}

private sealed class AcmeOutboxMarker;</code></pre>
<ul>
<li>delegate는 스케줄러당 빌더를 얻고, 그 스케줄러의 키 아래 토지를 등록하면 <code>AddQuartz(name, q =&gt; …)</code> 내부에 기록됩니다. 리스너 또는 플러그인이 방법이 스케줄러당 하나 개의 인스턴스를 추가했습니다.</li>
<li>각 스케줄러의 콜백이 끝난 후 실행됩니다. 등록은 첫 번째 윈 (애플리케이션의 작업 저장소가 유지됩니다); 옵션은 마지막 윈 (당신의 값은 애플리케이션의 무시)입니다.</li>
<li><strong>확장 방법을 감시, delegate하지.</strong> Quartz은 두 번 스케줄러에 하나의 delegate 인스턴스를 적용하지 않습니다 (그래서 두 번째 <code>AddQuartz()</code>은 등록을 두 배가되지 않습니다), 그러나 capturing lambda는 모든 통화에 새로운 delegate입니다. Marker-service 체크를 복사합니다.</li>
<li><code>AddQuartzHttpClient</code>의 원격 스케줄러가 건너뛰고 있습니다. 스케줄러가 호출되지 않은 상태에서는 오류가 발생하므로 상황에 따라 호출합니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 이것은 3.x의 <code>IConfigureOptions&lt;QuartzOptions&gt;</code>를 3.x에 라이브러리에 등록 IConfigureOptionS&lt;Quartzoptions&gt; 및 <code>QuartzOptions.AddJob</code> / <code>AddTrigger</code>라고합니다. <code>OpenIddict</code>의 Quartz 통합이 사용됩니다. Quartz 옵션은 더 이상 작업과 트리거를 보유하지 않습니다. <code>ConfigureAllQuartzSchedulers</code>는 그것을 대체하고, 또한 스케줄러에 도달합니다. <a href="https://github.com/openiddict/openiddict-core/blob/dev/src/OpenIddict.Quartz/OpenIddictQuartzConfiguration.cs">↗ Quartz integration</a> <a href="#/quartz-4.x/migration-guide#quartzoptions-is-no-longer-a-dictionary">↗ QuartzOptions이 더 이상 사전 설명되지 않습니다</a></p>
</blockquote>
<p>한 스케줄러만, <code>IQuartzBuilder.SchedulerName</code>을 체크: 기본 스케줄러의 빈 문자열, 등록한 이름은 그렇지 않습니다.</p>
<pre data-lang="csharp"><code>public static IServiceCollection AddAcmeOutboxToOneScheduler(this IServiceCollection services, string schedulerName)
{
    services.ConfigureAllQuartzSchedulers(q =&gt;
    {
        // "" is the default scheduler; anything else is the name it was registered under.
        if (!string.Equals(q.SchedulerName, schedulerName, StringComparison.Ordinal))
        {
            return;
        }

        q.AddJob&lt;DrainOutboxJob&gt;(j =&gt; j.WithIdentity(DrainOutboxJob.Key).StoreDurably());
    });

    return services;
}</code></pre>
<h2 id="settings-your-consumers-can-set">소비자가 설정할 수 있는 설정 설명입니다</h2>
<p>옵션 파이프라인을 사용, 정적, 단일 톤 또는 두 번째 빌더. <code>q.ConfigureOptions&lt;TOptions&gt;(…)</code>은 이 스케줄러의 옵션 이름 아래 콜백을 등록하므로, 그 스케줄러가 스케줄러의 값을 수신하도록 제작된 작업, 리리스, 플러그인 또는 작업 저장소를 등록합니다.</p>
<pre data-lang="csharp"><code>public static IServiceCollection AddAcmeOutboxScheduler(
    this IServiceCollection services,
    Action&lt;AcmeOutboxOptions&gt;? configure = null)
{
    services.AddQuartz("acme.outbox", q =&gt;
    {
        // The library's own settings, named for this scheduler. A component the container
        // builds for "acme.outbox" and taking IOptions&lt;AcmeOutboxOptions&gt; is handed these.
        q.ConfigureOptions&lt;AcmeOutboxOptions&gt;(options =&gt;
        {
            options.DrainInterval = TimeSpan.FromSeconds(30);
            configure?.Invoke(options);
        });

        // AddPlugin&lt;T, TOptions&gt; is the same thing said for a plugin
        q.AddPlugin&lt;AcmeOutboxPlugin, AcmeOutboxOptions&gt;(name: "acmeOutbox");
    });

    return services;
}</code></pre>
<p><code>AddPlugin&lt;TPlugin, TOptions&gt;(configure, name)</code>은 플러그인과 동일합니다. 소비자는 <code>appsettings.json</code>에서 <code>services.Configure&lt;AcmeOutboxOptions&gt;("acme.outbox", section)</code>로 이름을 지정한 옵션을 구성하거나 다른 <code>ConfigureOptions</code> 통화로 코드에서 주문할 수 있습니다.</p>
<h2 id="what-your-scheduler-costs-an-operator">스케줄러가 작업자를 어떻게 관리하는지</h2>
<p>당신의 readme에서 이러한 상태:</p>
<ul>
<li><strong>가게가 지속되는 경우 스키마.</strong> 모든 행은 <code>SCHED_NAME</code>을 운반하므로 스케줄러는 소비자의 테이블과 <code>TablePrefix</code>를 공유 할 수 있습니다. 당신이 그 가정하는지 말하십시오. <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">ProvisionSchema()</a>에 기본적으로하지 마십시오 : 생산 데이터베이스는 종종 DDL을 deny. <a href="#/quartz-4.x/db/">Database Schema</a> 및 <a href="#/quartz-4.x/multi-tenancy#shared-database">공유 데이터베이스</a>를 참조하십시오.</li>
<li><code>ISchedulerRegistry</code>의 별도의 항목, 대쉬보드의 스케줄러 피커 및 <code>GET /schedulers</code>. 이름 그것은 <code>default2</code>가 아닌 <code>acme.outbox</code>. <a href="#/quartz-4.x/packages/dashboard">↗ 대시보드</a></li>
<li>상태 검사, 원하면. 지명 된 스케줄러는 기본적으로 아무도를 가져옵니다. <code>AddQuartz("acme.outbox", q =&gt; q.AddQuartzHealthChecks())</code> 추가; 상태 검사를 참조하십시오. <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a></li>
</ul>
<h2 id="deriving-keys">Deriving 키</h2>
<ul>
<li>작업 키는 무엇을 실행할지 지정합니다. 작업 상세 정보는 정의이므로 타입마다 영속 작업 하나면 충분합니다. 타입 지정 <code>ScheduleJob</code> 오버로드가 사용하는 키는 <code>SchedulerConstants.ScheduledJobKey&lt;TJob&gt;()</code>이며 값은 <code>(typeof(TJob).Name, SchedulerConstants.ScheduledJobGroup)</code>입니다. 그룹은 예약되어 있으므로 키를 직접 재구성하지 말고 이 메서드로 얻으세요.</li>
<li><strong>트리거 키는 발생한다고 말합니다.</strong> 그 <strong>이름</strong>은 피링입니다. 그 그룹은 상관 관계 ID (사가, 대화, 열등)이므로 세트는 목록, 일시 중지 또는 취소 할 수 있습니다.</li>
</ul>
<pre data-lang="csharp"><code>public sealed record SendReminder(string ConversationId, string MessageId, string Text);

public sealed class SendReminderJob(IReminderSink sink) : IJob&lt;SendReminder&gt;
{
    public ValueTask Execute(
        IJobExecutionContext context,
        SendReminder input,
        CancellationToken cancellationToken = default)
    {
        return sink.Send(input.ConversationId, input.Text, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>public sealed class Conversations(IScheduler scheduler)
{
    public async ValueTask&lt;TriggerKey&gt; Remind(SendReminder reminder, TimeSpan delay, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob scheduled = await scheduler.ScheduleJob&lt;SendReminderJob, SendReminder&gt;(
            reminder,
            delay,
            new OneOffJobOptions
            {
                // The name is this one firing; the group is what the firing is about. Both are the
                // library's own identifiers, so nothing has to be looked up to cancel later.
                Name = reminder.MessageId,
                Group = reminder.ConversationId,
                Replace = true
            },
            cancellationToken);

        // The call answers with the key it stored and the time the store will first fire it at.
        return scheduled.TriggerKey;
    }

    public ValueTask&lt;bool&gt; Cancel(TriggerKey firing, CancellationToken cancellationToken)
    {
        return scheduler.UnscheduleJob(firing, cancellationToken);
    }

    public ValueTask&lt;List&lt;TriggerKey&gt;&gt; CancelConversation(string conversationId, CancellationToken cancellationToken)
    {
        // Everything still scheduled for that conversation, in one store operation, answering with
        // the keys it removed.
        return scheduler.UnscheduleJobs(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(conversationId), cancellationToken);
    }
}</code></pre>
<ul>
<li><code>Replace = true</code>은 <code>ObjectAlreadyExistsException</code> 대신 업데이트로 동일한 이름을 반복합니다.</li>
<li>이미 호출자 (message id, saga id plus step)에서 이름을 딴 것을 알고 있으므로 저장해야 합니다.</li>
<li><code>UnscheduleJobs</code> 그룹은 하나의 원자 호출입니다. 목록은 다른 노드가 그룹으로 일정 할 수 있는 창을 삭제합니다. <code>DeleteJobs(GroupMatcher&lt;JobKey&gt;)</code>는 작업에 동일합니다. 모두 키가 제거됩니다.</li>
</ul>
<blockquote class="warn">
<p>경고는 작업 키에서 상관 ID를 넣지 마십시오 트리거는 발생입니다. 상관 관계 ID 당 작업은 행을 추가하고 아무것도 saga 당 삭제합니다.</p>
</blockquote>
<h3 id="why-this-is-worth-using-rather-than-reinventing">왜 이가 재발동보다 오히려 사용하는 가치가있다</h3>
<p>대부분의 시스템은 항목 당 하나의 불투명 핸들을 반환하고, 설정이 자신의 인덱스를 유지한다는 것을 취소 :</p>
<table>
<thead>
<tr>
<th>시스템 설명</th>
<th>핸들</th>
<th>설정 취소</th>
</tr>
</thead>
<tbody><tr>
<td>Hangfire</td>
<td>작업 ID</td>
<td>자체 인덱스</td>
</tr>
<tr>
<td>Azure Service Bus</td>
<td>순서 번호에</td>
<td>자체 인덱스</td>
</tr>
<tr>
<td><code>MassTransit</code> 원샷</td>
<td>예정된message 토큰</td>
<td>자체 인덱스</td>
</tr>
<tr>
<td><code>MassTransit</code> 재커링 <a href="https://masstransit.io/documentation/configuration/scheduling">↗ recurring</a></td>
<td><code>ScheduleId</code>, <code>ScheduleGroup</code> (Quartz의 트리거 이름 및 그룹)</td>
<td>그룹에 의해</td>
</tr>
<tr>
<td>NServiceBus <a href="https://docs.particular.net/nservicebus/sagas/timeouts">saga timeouts</a></td>
<td>아무도 설명하지 않습니다. 재개 또는 재개 할 수 없습니다.</td>
<td>사가 도착에 그것을 무시합니다.</td>
</tr>
<tr>
<td>Temporal</td>
<td>워크플로이드</td>
<td>검색 속성</td>
</tr>
</tbody></table>
<ul>
<li>작업이 여전히 원할지 여부를 결정하는 것은 항상 옵션이며, 경주 할 수 없습니다. 작업이 비싸거나 큰 세트가 될 때 그룹에 의해 취소하십시오.</li>
<li>사업 객체에서 파생된 ids는 Temporal이 <a href="https://docs.temporal.io/workflow-execution/workflowid-runid">Workflow ID</a>를 추천하고 Hangfire의 재발급 작업으로 id <code>AddOrUpdate</code>의 상부를 권장합니다.</li>
</ul>
<h2 id="a-typed-input-not-a-payload-bag">입력된 입력 , 페이로드 백이 아닙니다</h2>
<p><code>IJob&lt;TInput&gt;</code>는 입력을 하나의 예약 키 아래에 트리거의 데이터로 직렬화하고 입력 작업에 손을; <code>MergedJobDataMap.GetString("CustomerId")</code>는 체크되지 않습니다. 메시지를 같은 입력을 치료하십시오 :</p>
<ul>
<li>ids를 넣어, 아니 entities. 그것은 나중에 읽고, 아마도 새로운 코드 (Hangfire의 인수를 전달; Temporal의 주장 체크, payload 제한으로 구동). <a href="https://docs.hangfire.io/en/latest/background-methods/passing-arguments.html">↗ passing arguments</a> <a href="https://docs.temporal.io/dataconversion">↗ payload limits</a></li>
<li>메시지와 같이 참여하십시오. 선택적 회원이 안전합니다. 1개의 틈을 바꾸거나 제거하십시오. 1개를 추가하지 않는 한 schema 버전이 없습니다.</li>
</ul>
<p>입력된 입력을 보고 작업 데이터에 속하지 않는 것. <a href="#/quartz-4.x/tutorial/job-data-map#a-typed-input-the-third-read-side">↗ 입력된 입력 세 번째 읽기 측면</a> <a href="#/quartz-4.x/tutorial/job-data-map#what-does-not-belong-in-job-data">↗ 작업 데이터에 속하지 않는 것이 무엇인지</a></p>
<h2 id="scheduling-over-what-is-already-there">이미 거기에 대한 일정</h2>
<p>체크, unschedule, 다음 일정: 세 라운드 여행과 경주. <code>ScheduleJob</code> 오버로드 <code>ScheduleJobOptions</code> 저장 잠금 내부 교체:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create&lt;SendReminderJob&gt;(scheduler.TimeProvider)
    .WithIdentity(reminder.MessageId, reminder.ConversationId)
    .ForJob(SchedulerConstants.ScheduledJobKey&lt;SendReminderJob&gt;())
    .StartAt(at)
    .UsingInput(reminder)
    .Build();

await scheduler.ScheduleJob(trigger, ScheduleJobOptions.Replacing, cancellationToken);</code></pre>
<p><code>ScheduleJobOptions.Replacing</code>과 <code>AddJobOptions.Replacing</code>는 일반적인 값입니다. 타입의 원 콜 하중은 <code>OneOffJobOptions.Replace</code>과 동일합니다. 대체 트리거는 이전의 실행 시간을 유지; 원오프 작업을 참조하십시오. <a href="#/quartz-4.x/how-tos/one-off-job#scheduling-over-a-firing-that-is-already-there">↗ 이미 거기있는 실행에 대한 계획</a></p>
<h2 id="starting-at-your-own-moment">자신의 순간부터 시작</h2>
<p>스케줄러가 버스 연결에 기다릴 때, 리더 임대 또는 마이그레이션, <code>AutoStart = false</code>을 설정합니다. 호스트 빌드, 초기화 및 바인딩, 그리고 시작하려면 <code>Created</code>에서 나타낸다:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme.outbox", q =&gt; q.UseInMemoryStore());

// Built, initialized and bound with the host, and then left in Created. The library starts it
// when whatever it depends on - a bus connection, a leader lease, a migration - is ready.
builder.Services.AddQuartzHostedService("acme.outbox", options =&gt; options.AutoStart = false);</code></pre>
<p>대신 호스팅 서비스를 중단하지 마십시오. 폐쇄 처리가 잃을 것입니다. 스케줄러는 <code>ISchedulerRegistry</code> 및 대시보드에 머물러 있습니다.</p>
<p>Health:</p>
<ul>
<li>이 문제를 해결하기 위해, 이 문제를 해결하기 위한 것입니다. 체크는 스케줄러의 <code>QuartzHostedServiceOptions</code>을 소유하는 것을 읽습니다. <code>Created</code> 스케줄러는 <code>AutoStart</code>를 여전히 건강하게 보고하지 못했습니다.</li>
<li>이것은 Quartz의 선택입니다: 마이크로소프트의 읽음 표본 및 <code>MassTransit</code> 보고는 시작 도중 건강합니다. 기본값에 의하여 평가된 대답 HTTP 200와 건강하지 않은 503.</li>
<li><code>QuartzHealthCheckOptions.StandbyStatus</code>은 대기에만 대항하는 것을 설정합니다. <code>Created</code> 창은 괜찮습니다. <code>FailureStatus</code>는 실패에 대한 등록 보고서를 설정합니다.</li>
<li>HTTP 이상, <code>HealthCheckOptions.ResultStatusCodes</code> (Endpoint없이 작업자 프로젝트에서 불가능) 프로브에서 다시 맵.</li>
</ul>
<p>선거가 순간을 결정할 때 외부 지도자 선거에서 상태 검사를보고, 실행하십시오. <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a> <a href="#/quartz-4.x/how-tos/external-leader">↗ 외부 리더 선출 방식으로 실행하기</a></p>
<h2 id="cross-cutting-concerns-are-middleware">Cross-cutting 우려가 미들웨어입니다</h2>
<p><code>IJobExecutionMiddleware</code>을 사용하여 로그 범위, 10ant context, 작업 단위, 맥락, 예외 번역에 대한 서류를 포장합니다. 3.x 라이브러리 (ABP, Elsa, Brighter)는 어댑터 작업을 대신 배송했습니다. <code>IJobListener</code>는 이전과 후만 통보하지 않기 때문입니다. 접합기 일:</p>
<ul>
<li><code>JOB_CLASS_NAME</code>의 래퍼를 기록하므로 목록 이름은 어댑터; ABP의 일반적인 <code>QuartzPeriodicBackgroundWorkerAdapter&lt;T&gt;</code>는 열의 250 문자 (abp #4609)를 과잉했습니다. <a href="https://github.com/abpframework/abp/issues/4609">↗ abp#4609</a></li>
<li>내부 작업의 <code>[DisallowConcurrentExecution]</code>과 <code>[PersistJobDataAfterExecution]</code> 설정을 잃습니다. Quartz는 전달된 타입과 그 기본 타입 및 인터페이스에서 이 특성을 읽습니다.</li>
<li>작업 공장 및 DI 범위를 우회하고, 토큰을 전달하지 않는 한 중단;</li>
<li>작곡하지 마십시오 : 두 개의 라이브러리는 하나의 필링을 감싸는 것은 할 수 없습니다.</li>
</ul>
<pre data-lang="csharp"><code>public sealed class OutboxScopeMiddleware(IOutboxContext outbox) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(
        IJobExecutionContext context,
        JobExecutionDelegate next,
        CancellationToken cancellationToken = default)
    {
        // Ambient state the library's own services read, established around the job rather than
        // inside a wrapper job that has to know how to construct the real one.
        using (outbox.Begin(context.FireInstanceId))
        {
            await next(context, cancellationToken);
        }
    }
}</code></pre>
<pre data-lang="csharp"><code>services.ConfigureAllQuartzSchedulers(q =&gt; q.AddJobMiddleware&lt;OutboxScopeMiddleware&gt;());</code></pre>
<ul>
<li>스케줄러 당 키가 나옵니다. 등록 순서, 가장 먼저 실행하십시오. 스케줄러가 내장되면 구성하십시오. <code>AsyncLocal&lt;T&gt;</code> 또는 작업 범위의 상태에 따라 유지하십시오. 필드가 아닙니다.</li>
<li>루트 컨테이너에서 내장, 그래서 의존은 단일 톤이어야한다. 범위 서비스, <code>IServiceScopeFactory</code>을 가지고 <code>Invoke</code>의 범위를 엽니 다.</li>
<li><code>next</code> 단락을 호출하지 마십시오.</li>
<li>실행 스팬과 지속 시간 측정 내부에서 실행 쉘의 예외 처리 외부, 그래서 <code>JobExecutionException</code> 그것은 명예를 부여.</li>
<li>항상 애플리케이션의 미들웨어에 내부 : <code>ConfigureAllQuartzSchedulers</code> 이전에 스케줄러의 자신의 <code>AddQuartz</code> 콜백 실행은 소스 주문이 모두 적용됩니다.</li>
</ul>
<p><a href="#/quartz-4.x/tutorial/job-execution-middleware">Job Execution Middleware</a>를 참조하십시오.</p>
<h2 id="retry">Retry</h2>
<p>대신 반복을 작성하는 재시험 정책을 트리거하십시오.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob&lt;DrainOutboxJob&gt;(j =&gt; j.WithIdentity(DrainOutboxJob.Key).StoreDurably());
    q.AddTrigger&lt;DrainOutboxJob&gt;(t =&gt; t
        .ForJob(DrainOutboxJob.Key)
        .WithIdentity("drain-outbox", "acme.outbox")
        .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromMinutes(1)).RepeatForever())
        // Four attempts, backing off 10s, 20s, 40s, 80s - but never past the next minute's
        // occurrence, which supersedes a retry that would collide with it.
        .WithRetryPolicy(RetryPolicy.Exponential(4, TimeSpan.FromSeconds(10))));
});</code></pre>
<p>재난을 요청합니다. 트리거 (재난 재시작 및 실패)와 지속될 때까지 기다리며, <code>context.RetryAttempt</code>는 시도 번호를 제공합니다. Retrying 실패한 작업를 참조하십시오. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></p>
<pre data-lang="csharp"><code>throw new JobExecutionException(ex) { RefireImmediately = true };</code></pre>
<p><code>RefireImmediately</code>은 재스트가 아닙니다. 그것은 같은 스레드에 다시 실행 지연, 천장 또는 작업이 던져 때까지 백 오프; 단단한 루프의 아래 데이터베이스에 대하여. 원인이 이미 사라지면만 사용하십시오. 그것은 트리거의 정책을 아웃.</p>
<p>밀리 초에서 명확하게하는 결함을 위해, 작업 (<a href="https://www.pollydocs.org/">Polly</a> 또는 <code>Microsoft.Extensions.Http.Resilience</code>) 안쪽에 탄력 파이프라인을 사용하십시오. 실행를 능가하는 결함을 위한 트리거의 정책을 사용하십시오.</p>
<h2 id="trace-context-across-the-scheduled-gap">예정된 간격을 통해 Trace 컨텍스트</h2>
<p>Quartz은 W3C 추적 상황에 따라 전류를 저장하여 <code>SchedulerConstants.TraceParent</code> 및 <code>SchedulerConstants.TraceState</code>의 밑에 저장되었습니다. 실행의 <code>Quartz.Job.Execute</code> 스팬 링크는 <code>ActivityLink</code>, 부모가 아닌 <code>OpenTelemetry</code>의 메시징 컨벤션 당. 아무것도 구성이 필요. <a href="https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/">↗ messaging conventions</a></p>
<p>트리거의 데이터 맵 당 두 문자열 항목을 요합니다. 그것을 끄려면 :</p>
<pre data-lang="csharp"><code>services.ConfigureAllQuartzSchedulers(q =&gt;
    q.ConfigureScheduler(options =&gt; options.PropagateTraceContext = false));</code></pre>
<p>당신이 나르는 상관 관계의 추적 부분에 대한 이러한 키를 사용합니다; 당신의 자신의 추가하지 마십시오. 그것을 예정된 것에 대한 링크를 참조하십시오. <a href="#/quartz-4.x/packages/opentelemetry-integration#linking-a-firing-to-what-scheduled-it">↗ 예정된 일에 대한 회계를 연결</a></p>
<h2 id="running-inside-somebody-else-s-transaction">다른 사람의 거래에서 실행</h2>
<p>행을 투입하고 스케줄링을 함께 하려면, persistent 저장소가 애플리케이션의 연결 및 트랜잭션을 사용하도록 합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.ConfigureStore(options =&gt; options.AcceptEnlistedTransactions = true);
}));</code></pre>
<pre data-lang="csharp"><code>public sealed class Outbox(IScheduler scheduler)
{
    /// &lt;summary&gt;
    /// Schedules inside a transaction the caller owns, so the scheduling and whatever else that
    /// transaction did commit together or not at all.
    /// &lt;/summary&gt;
    public async ValueTask Enqueue(
        DbTransaction transaction,
        SendReminder reminder,
        DateTimeOffset at,
        CancellationToken cancellationToken)
    {
        // The enlistment flows with the asynchronous context, so it has to be established in the
        // same scope as the calls it covers - which is why this takes the transaction rather than
        // establishing one and handing it back.
        using (scheduler.EnlistTransaction(transaction))
        {
            await scheduler.ScheduleJob&lt;SendReminderJob, SendReminder&gt;(
                reminder,
                at,
                new OneOffJobOptions { Name = reminder.MessageId, Group = reminder.ConversationId, Replace = true },
                cancellationToken);
        }
    }
}</code></pre>
<p>거래가 매개변수로 가져가세요. 비동기 컨텍스트를 가진 열집 교류, 그래서 그것은 그것 덮개로 동일한 범위에서 있어야 합니다; <code>async</code> 돕기 안쪽에 놓는 것은 (더 <code>TransactionScope</code> 필요 <code>TransactionScopeAsyncFlowOption.Enabled</code>)를 흐르지 않습니다.</p>
<ul>
<li>동일한 데이터베이스. 연결 공급자는 저장소의 일치해야 합니다; 그렇지 않으면 등록은 거부됩니다. 다른 데이터베이스의 경우, 자신의 테이블에 거래 아웃 박스를 사용하십시오.</li>
<li>이 애플리케이션은 <code>AcceptEnlistedTransactions</code> (기본으로 떨어져; 던짐없이)로 선택해야 합니다. 저장 잠금을 변경하지 않고 라이브러리를 활성화 할 수 없습니다, 그래서 문서 그것은 명확 메시지와 실패.</li>
<li>잠금은 모든 노드에서 수집, 인수 차단, misfire 핸들러 및 클러스터 체크 인까지 트랜잭션에서 이루어집니다.</li>
<li>Persistent ADO.NET 저장소만; <code>RAMJobStore</code>에 대한 통화는 던졌습니다.</li>
</ul>
<p>기존 거래에 가입하십시오. <a href="#/quartz-4.x/tutorial/job-stores#joining-an-existing-transaction">↗ 기존 거래에 참여하는 설명입니다</a></p>
<h3 id="enlisting-without-each-caller-asking">각 콜러가 묻지 않고 Enlisting</h3>
<p>라이브러리가 트랜잭션 관리자를 소유하면 스케줄러가 트랜잭션을 요청할 수 있습니다. 콜러 목록이 없고, 작업의 <code>context.Scheduler</code> 통화도 참여합니다. <code>EnlistmentSource</code>를 <code>AcceptEnlistedTransactions</code> 옆에 설정하십시오.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.ConfigureStore(options =&gt;
    {
        options.AcceptEnlistedTransactions = true;

        // Called on the caller's thread as each call that reads or writes the store begins, so
        // whatever the application keeps in a thread-static is still there to read.
        options.EnlistmentSource = context =&gt;
            ApplicationUnitOfWork.Current is { } unit ? context.Scheduler.EnlistTransaction(unit.Transaction) : null;
    });
}));</code></pre>
<p><code>ApplicationUnitOfWork</code>은 라이브러리가 현재 거래를 유지하는 곳을 의미합니다. delegate는 <code>EnlistmentSourceContext</code>를 넣었습니다. <code>EnlistTransaction</code> 또는 <code>EnlistConnection</code>을 컨텍스트 <code>Scheduler</code>에 호출하고 그들이 돌아 오는 것을 반환합니다. <code>null</code>를 반환하면 아무것도 할 수 없습니다, 그리고 호출은 저장소의 자신의 거래를 사용합니다.</p>
<table>
<thead>
<tr>
<th>Question</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>어떤 호출</td>
<td>저장을 읽거나 쓰이는 각 <code>IScheduler</code> 일원: 스케줄링, unscheduling, 재조정, 추가, 삭제 및 트리거 작업, 포장 및 재조합, 각 얻고, 질문 및 존재, 달력 구성원, <code>Clear</code></td>
</tr>
<tr>
<td>어느 것도</td>
<td><code>Start</code>, <code>StartDelayed</code>, <code>Standby</code>, <code>Shutdown</code>, 상태 및 메타데이터 회원, <code>Context</code>, <code>ListenerManager</code>, 실행 제한 회원, <code>Interrupt</code>, <code>InterruptFireInstance</code></td>
</tr>
<tr>
<td>왜 중단이 되지 않습니다.</td>
<td>그들은 클러스터 또는 관찰자 저장소에 저장소을 쓰고, 면제를 유지: 중단 요청은 당신의 거래로 다시 구할 수 없습니다</td>
</tr>
<tr>
<td>누가 호출</td>
<td>스케줄러의 모든 호출기: <code>context.Scheduler</code>, Listeners, HTTP API 및 대쉬보드를 통해 작업</td>
</tr>
<tr>
<td>절대로 물어 본다.</td>
<td>스케줄러의 자신의 작업 : 응대, 실행 및 완료 트리거, 불분명 처리, 클러스터 체크 인, 복구. 그것은 자신의 연결을 유지</td>
</tr>
<tr>
<td>Already가 enlisted</td>
<td>순서에 명시된 <code>EnlistTransaction</code>. 소스는 물어지지 않습니다</td>
</tr>
<tr>
<td>스레드</td>
<td>콜러의 첫 번째 <code>await</code> 이전에는 스레드 정적 상태가 여전히 읽기 쉽습니다. 컨테이너의 <code>IScheduler</code>를 통해 스케줄러가 내장되어 있습니다. 호스팅 서비스 호스트 시작에 그것을 구축; 시작에서 그렇지 않으면 <code>await ISchedulerFactory.GetScheduler()</code>. <code>AsyncLocal</code> 또는 <code>Transaction.Current</code>를 읽는 소스는 비범성</td>
</tr>
<tr>
<td>시작하다</td>
<td>작업 단위 밖에서 스케줄러를 시작하세요. 트랜잭션 참여 중 <code>Start</code>를 거부하는 검사는 호출마다 끝나는 원본의 참여를 감지하지 못합니다. 원본을 통해 쓰기를 수행한 작업 단위 안에서 <code>Start</code>를 호출하면 자신의 트랜잭션이 보유한 잠금을 기다리게 됩니다.</td>
</tr>
<tr>
<td>Disposal</td>
<td>스케줄러는 통화가 종료된대로 돌아오는 것을 거부하며 실패하거나 취소할 때</td>
</tr>
<tr>
<td>오류</td>
<td>소스에서 예외, 또는 <code>EnlistTransaction</code>에 의해 refusal, 어떤 저장소 작업 전에 콜러에 도달. 실패한 파산은 성공한 통화 후 콜러에 도달하고 실패한 사람의 예외를 대체하지 않습니다.</td>
</tr>
<tr>
<td>Needs</td>
<td><code>AcceptEnlistedTransactions</code>. 스케줄러가 내장되면 실패한 소스</td>
</tr>
<tr>
<td>키</td>
<td>아무도. 그것은 객체이므로 <code>quartz.*</code> 키가 없습니다.</td>
</tr>
</tbody></table>
<p><code>DbTransaction</code>의 enlistment를 종료하면 호출이 끊어지는 스케줄링 신호를 올리십시오. 스케줄러는 통화가 끝나기 때문에 소스가 반환되는 것을 끝냅니다. 이는 커밋하기 전에, 그래서 트리거가 곧 <code>IdleWaitTime</code>로 볼 수 있습니다. 커밋 후 신호에, 아무것도 종료하고 트랜잭션이 완료되면 인코딩을 종료하는 범위를 반환:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.ConfigureStore(options =&gt;
    {
        options.AcceptEnlistedTransactions = true;
        options.EnlistmentSource = context =&gt;
        {
            if (ApplicationUnitOfWork.Current is not { } unit)
            {
                return null;
            }

            // The scheduler disposes what this returns as the call ends, before the commit. Ending
            // the enlistment is what signals the scheduler, so this one waits for the commit.
            return unit.EndAfterCompletion(context.Scheduler.EnlistTransaction(unit.Transaction));
        };
    });
}));</code></pre>
<p><code>TransactionScope</code>의 <code>EnlistConnection</code> 신호에서 커밋 후.</p>
<p>Await는 한 거래 안쪽에 한 번에 전화를합니다. 소스는 처음 <code>await</code> 이전에 실행해야하기 때문에 동기입니다.</p>
<h2 id="shipping-a-package-that-multi-targets">멀티 - 타겟을 배송하는 패키지</h2>
<p>Quartz 4는 <code>net10.0</code> 이상을 필요로 합니다. <code>net8.0</code> 및 <code>net9.0</code> 소비자를 봉사하기 위해, 조건 <code>PackageReference</code> (<code>NuGet</code> : 대상 프레임워크)를 사용하십시오. <a href="https://learn.microsoft.com/nuget/create-packages/multiple-target-frameworks-project-file">↗ NuGet: target frameworks</a></p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;TargetFrameworks&gt;net8.0;net9.0;net10.0&lt;/TargetFrameworks&gt;
&lt;/PropertyGroup&gt;

&lt;ItemGroup Condition="'$(TargetFramework)' == 'net10.0'"&gt;
  &lt;PackageReference Include="Quartz" Version="4.0.0" /&gt;
&lt;/ItemGroup&gt;

&lt;ItemGroup Condition="'$(TargetFramework)' != 'net10.0'"&gt;
  &lt;PackageReference Include="Quartz" Version="3.20.0" /&gt;
  &lt;PackageReference Include="Quartz.Extensions.DependencyInjection" Version="3.20.0" /&gt;
  &lt;PackageReference Include="Quartz.Extensions.Hosting" Version="3.20.0" /&gt;
&lt;/ItemGroup&gt;</code></pre>
<p><strong>이 작품은 당신의 공중 표면이 모든 대상과 동일합니다.</strong> <code>IJobFactory</code>, 시계, 스케줄러를 노출하거나 <code>Task</code>가 Quartz가 이제 <code>ValueTask</code>가 패키지를 2개의 라이브러리로 만들고 싶어합니다. 그런 다음 별도의 <code>net10.0</code>-only 패키지를 발송하거나 오래된 대상을 떨어뜨립니다. <code>#if</code>s를 더 깊게 추가하지 마십시오.</p>
<h3 id="what-actually-differs">실제로는 다릅니다</h3>
<p>통합 패키지를 변경하면, 지점의 공개 API 기본에 대해 확인. 마이그레이션 가이드의 부록은 전체 목록이 있습니다. <a href="#/quartz-4.x/migration-guide#appendix-what-happened-to-a-name">↗ Appendix 이름에 무슨 일이 있었는지</a></p>
<table>
<thead>
<tr>
<th>3.x</th>
<th>4.x</th>
<th>참고</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task</code> / <code>Task&lt;T&gt;</code>를 모든 비동기 회원에</td>
<td><code>ValueTask</code> / <code>ValueTask&lt;T&gt;</code></td>
<td><code>QuartzHostedService</code> 회원은 <code>Task</code>를 <code>IHostedService</code>로 반환합니다.</td>
</tr>
<tr>
<td><code>ValueTask Execute(IJobExecutionContext context)</code></td>
<td><code>ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)</code></td>
<td>토큰은 매개 변수 뿐 아니라 컨텍스트 멤버입니다.</td>
</tr>
<tr>
<td><code>IScheduler.CheckExists(JobKey | TriggerKey)</code></td>
<td><code>IScheduler.Exists(JobKey | TriggerKey)</code></td>
<td></td>
</tr>
<tr>
<td><code>MisfireInstruction.SimpleTrigger.FireNow</code>과 다른 배열 된 <code>const int</code>s</td>
<td><code>SimpleTriggerMisfireInstruction</code>, <code>CronTriggerMisfireInstruction</code>, <code>CalendarIntervalTriggerMisfireInstruction</code>, <code>DailyTimeIntervalTriggerMisfireInstruction</code>, <code>RecurrenceTriggerMisfireInstruction</code></td>
<td>값은 그대로입니다. <code>IgnoreMisfirePolicy</code>는 <code>IgnoreMisfires</code>로, Cron·캘린더·일별 일정의 <code>FireOnceNow</code>는 <code>FireAndProceed</code>로 바뀌었습니다.</td>
</tr>
<tr>
<td><code>ITrigger.MisfireInstruction</code> (<code>int</code>)</td>
<td><code>ITrigger.MisfireInstructionCode</code> (<code>int</code>)</td>
<td>각 가족 인터페이스에서 Typed <code>MisfireInstruction</code></td>
</tr>
<tr>
<td><code>trigger.GetNextFireTimeUtc()</code>, <code>GetPreviousFireTimeUtc()</code>, <code>GetMayFireAgain()</code></td>
<td>속성 <code>NextFireTimeUtc</code>, <code>PreviousFireTimeUtc</code>, <code>MayFireAgain</code></td>
<td><code>FinalFireTimeUtc</code>은 이미 재산이었다; <code>GetFireTimeAfter(…)</code>는 여전히 방법</td>
</tr>
<tr>
<td><code>new JobExecutionException(ex, refireImmediately: true)</code></td>
<td><code>new JobExecutionException(ex) { RefireImmediately = true }</code></td>
<td>flags는 <code>init</code>, <code>bool</code> 생성기 하중이 사라져, 유형은 밀봉됩니다</td>
</tr>
<tr>
<td><code>Quartz.Util.TimeZoneUtil.FindTimeZoneById(id)</code></td>
<td><code>Quartz.TimeZones.FindById(id)</code></td>
<td></td>
</tr>
<tr>
<td><code>TimeZoneUtil.CustomResolver = resolver</code></td>
<td><code>TimeZones.AddResolver(resolver)</code></td>
<td><code>IDisposable</code>을 반환하는 것은 그 하나의 결실을 제거하는</td>
</tr>
<tr>
<td><code>JobDataMap</code>의 <code>TryGetValue&lt;T&gt;</code> 확장</td>
<td><strong>변경되지 않았습니다. - 그것을 유지.</strong></td>
<td>아래를 참조하십시오.</td>
</tr>
<tr>
<td><code>Quartz.Extensions.DependencyInjection</code>, <code>Quartz.Extensions.Hosting</code> (패키지)</td>
<td>Quartz에 병합</td>
<td>namespace는 양쪽에 Quartz이었다; <code>PackageReference</code> 변경 만</td>
</tr>
<tr>
<td><code>IServiceCollectionQuartzConfigurator</code></td>
<td><code>IQuartzBuilder</code></td>
<td></td>
</tr>
<tr>
<td><code>scheduler.JobFactory = factory</code> (setter-only, <code>IScheduler</code>)에</td>
<td>빌더 <code>q.UseJobFactory(factory)</code> / <code>UseJobFactory&lt;T&gt;()</code></td>
<td>DI 범위를 씨에게 <code>ConfigureJobScope(…)</code> 또는</td>
</tr>
<tr>
<td><code>IJobFactory.NewJob(bundle, scheduler)</code> 반환 <code>IJob</code>; <code>ReturnJob(IJob)</code> 설명.</td>
<td><code>CreateJob(bundle, scheduler, ct)</code> 반환 <code>ValueTask&lt;JobScope&gt;</code>; <code>ReturnJob(JobScope, ct)</code> 설명.</td>
<td></td>
</tr>
<tr>
<td><code>SystemTime.UtcNow = () =&gt; …</code> (공기 점표 필드)</td>
<td><code>q.UseTimeProvider(provider)</code>을 설명하고 <code>IScheduler.TimeProvider</code>로 다시 읽습니다.</td>
<td>스케줄러 당 설명합니다. 프로세스가 전체적으로는 아닙니다.</td>
</tr>
<tr>
<td><code>StdSchedulerFactory</code> / <code>SchedulerBuilder</code></td>
<td><code>QuartzSchedulerBuilder.Create(q =&gt; …)</code></td>
<td><code>Build()</code>이 <code>StandaloneSchedulerFactory</code>를 제공합니다.</td>
</tr>
<tr>
<td><code>TriggerBuilder.ModifiedByCalendar(name)</code></td>
<td><code>WithCalendarName(name)</code></td>
<td></td>
</tr>
<tr>
<td><code>SchedulerMetaData</code> / <code>GetMetaData()</code></td>
<td><code>SchedulerMetadata</code> / <code>GetMetadata()</code></td>
<td>두 개의 하위 케이스 <code>d</code></td>
</tr>
<tr>
<td><code>GetCurrentlyExecutingJobs()</code></td>
<td><code>QueryFireInstances(new FireInstanceQuery())</code></td>
<td><code>PagedResult&lt;FireInstance&gt;</code>을 반환합니다.</td>
</tr>
<tr>
<td><code>IsStarted</code>, <code>InStandbyMode</code>, <code>IsShutdown</code></td>
<td><code>SchedulerStatus Status</code></td>
<td></td>
</tr>
<tr>
<td><code>Interrupt(fireInstanceId)</code></td>
<td><code>InterruptFireInstance(fireInstanceId)</code></td>
<td></td>
</tr>
<tr>
<td><code>Quartz.Spi</code>, <code>Quartz.Simpl</code>, <code>Quartz.Impl.Matchers</code>, <code>Quartz.Util</code>, <code>Quartz.Listener</code></td>
<td><code>Quartz.Extensibility</code>, <code>Quartz.Impl</code>, Quartz (매치 및 <code>Key&lt;T&gt;</code>는 현재 최고 수준입니다), 용해, <code>Quartz.Listeners</code></td>
<td></td>
</tr>
<tr>
<td><code>Quartz.Logging</code> — <code>ILogProvider</code>, <code>LogContext</code>, <code>LogLevel</code></td>
<td><code>LibLog</code>로 갔다; 추상에 대한 보충 없음</td>
<td><code>LogProvider</code>로 <code>Quartz.Diagnostics</code>로 이동하고 <code>ILoggerFactory</code>를 취합니다.</td>
</tr>
</tbody></table>
<ul>
<li>자신의 <strong>TryGetValue&lt;T&gt; 확장을 유지하십시오.</strong> <code>JobDataMap</code>는 여전히 <code>IDictionary&lt;string, object?&gt;</code>을 구현하므로 여전히 바인딩됩니다. 4.x의 <code>TryGet&lt;T&gt;</code>는 변환없이 순수 <code>is T</code> 테스트이며 문자열로 저장 된 값에 <code>false</code>을 반환합니다. <code>TryGetInt</code> 및 그 siblings 변환.</li>
<li><strong>3.x 서명을 가진 리스너는 컴파일한다.</strong> 모든 4.0 리스너는 기본 구현을 가지고 있으므로 <code>Task</code>-returning <code>JobToBeExecuted</code>는 아무것도 무시합니다. Quartz는 등록 및 회원 이름을 소지자 거부합니다. 컴파일러는하지 않습니다.</li>
<li><code>Quartz</code> 네임스페이스에 타입이 약 90개 추가되었습니다. <code>using Quartz;</code>를 사용하면 <code>QuartzSchedulerOptions</code>가 <code>MassTransit</code>의 같은 이름 타입을 가립니다. <code>RetryPolicy</code>, <code>TimeRange</code>, <code>PagedResult&lt;T&gt;</code>, <code>Key&lt;T&gt;</code>, <code>Matchers</code>, <code>ThreadPoolOptions</code>, <code>DataSourceOptions</code>, <code>JobType</code>, <code>SchedulerStatus</code>, <code>TimeZones</code> 및 <code>Newtonsoft.Json</code>에도 있는 <code>JsonSerializationException</code>도 확인하세요. 네임스페이스 가져오기보다 우선하는 별칭 <code>using QuartzSchedulerOptions = Acme.Bus.QuartzSchedulerOptions;</code>를 쓰면 해결됩니다. <a href="#/quartz-4.x/migration-guide#types-4-0-added-to-the-quartz-namespace">↗ Quartz 네임스페이스에 추가된 Types 4.0</a></li>
</ul>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a> – 전체 스케줄러 이름</li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a> — 스케줄러 비용의 공유를 제한</li>
<li>작업 실행 Middleware — 솔기, 및 리스너에 대한 미들웨어 <a href="#/quartz-4.x/tutorial/job-execution-middleware">↗ 작업 실행 미들웨어</a></li>
<li><code>Quartz.NET</code> 와 Wolverine — 이 페이지의 조언은 일한 통합 <a href="#/quartz-4.x/how-tos/wolverine">↗ Wolverine과 Quartz.NET 함께 사용하기</a></li>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — 타입의 원콜 스케줄링 이 페이지의 derives 키</li>
<li>외부 리더 선거에서 실행 — 시작 순간이 다른 사람의 결정 <a href="#/quartz-4.x/how-tos/external-leader">↗ 외부 리더 선출 방식으로 실행하기</a></li>
<li><a href="#/quartz-4.x/migration-guide">마이그레이션 가이드</a> - 배출 3.x에서 4.x 델타</li>
<li>ASP.NET Core — <code>HealthStatus</code>, 읽기 프로브 및 <code>ResultStatusCodes</code>의 상태 검사 <a href="https://learn.microsoft.com/aspnet/core/host-and-deploy/health-checks">↗ Health checks in ASP.NET Core</a></li>
</ul>
`,
  en: `<p>For authors of a <strong>library</strong> that schedules work (a message bus integration, token pruning, a multi-tenant
framework, an outbox) inside an application that owns the scheduler. <a href="#/quartz-4.x/how-tos/wolverine">Quartz.NET with Wolverine</a>
applies the same advice to one real library.</p>
<h2 id="who-owns-the-scheduler">Who owns the scheduler</h2>
<table>
<thead>
<tr>
<th>Arrangement</th>
<th>Use it when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Your own named scheduler</strong> — <code>AddQuartz("mylib", …)</code></td>
<td>the work needs its own thread pool, store, start and stop</td>
</tr>
<tr>
<td><strong>Contribute to whatever schedulers exist</strong> — <code>ConfigureAllQuartzSchedulers(…)</code></td>
<td>the work is small, periodic housekeeping</td>
</tr>
<tr>
<td><strong>An execution group inside a shared scheduler</strong></td>
<td>you share the application's scheduler but cap your share</td>
</tr>
</tbody></table>
<p>A named scheduler isolates your load from the application's, at the cost of a second thread pool,
acquisition loop and thing to watch. Contributing costs nothing to operate and isolates nothing. Most
libraries want the third: one scheduler, with a named <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a>
and a limit.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Never create a scheduler the container does not know about
A <code>QuartzSchedulerBuilder</code> inside a library creates a scheduler that <code>ISchedulerRegistry</code>, the dashboard,
the health check and the host's shutdown cannot see. Two libraries doing it against the same tables each
recover the other's fired triggers at start-up. Register through the application's container.</p>
</blockquote>
<h3 id="a-scheduler-of-your-own">A scheduler of your own</h3>
<pre data-lang="csharp"><code>// Everything this library registers lands under the scheduler's own service key: its thread
// pool, its job store, its listeners. Nothing it does can starve the application's scheduler,
// and nothing the application configures reaches this one.
services.AddQuartz("acme.outbox", q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlServer(connectionString));
    q.UseDefaultThreadPool(maxConcurrency: 4);
});</code></pre>
<p>Its thread pool, job store, listeners and middleware are keyed by its name. Resolve it as a keyed service:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = provider.GetRequiredKeyedService&lt;IScheduler&gt;("acme.outbox");</code></pre>
<p>Use a name operators will recognise as yours, such as a reverse-DNS prefix. A second scheduler under the
same name (case-insensitive) is refused at registration. See
<a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a>.</p>
<h3 id="an-execution-group-if-you-are-sharing">An execution group, if you are sharing</h3>
<p>Set the limit once by group name; every trigger in that group counts against it:</p>
<pre data-lang="csharp"><code>services.ConfigureAllQuartzSchedulers(q =&gt; q.UseExecutionLimits(limits =&gt; limits
    .ForGroup("acme.outbox", maxConcurrent: 4)
    .ForOtherGroups(int.MaxValue)));</code></pre>
<p>Tag triggers with <code>WithExecutionGroup("acme.outbox")</code> or <code>OneOffJobOptions.ExecutionGroup</code>. Choose between
a node-scoped and a cluster-scoped limit in <a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a>.</p>
<h2 id="contributing-to-a-scheduler-you-do-not-own">Contributing to a scheduler you do not own</h2>
<p><code>ConfigureAllQuartzSchedulers</code> applies a delegate to every scheduler already registered, and to each one
registered later as part of its own <code>AddQuartz</code>. The library need not know how many schedulers there are,
their names, or whether they were registered first.</p>
<pre data-lang="csharp"><code>public static IServiceCollection AddAcmeOutbox(this IServiceCollection services)
{
    // Contributing twice is contributing twice: Quartz will not apply one delegate instance to one
    // scheduler more than once, but a second call here creates a second delegate. Guard the
    // extension method, not the delegate.
    if (services.Any(descriptor =&gt; descriptor.ServiceType == typeof(AcmeOutboxMarker)))
    {
        return services;
    }

    services.AddSingleton&lt;AcmeOutboxMarker&gt;();

    // Applied to every scheduler in the container - those registered before this call, and those
    // registered after it. The application decides how many schedulers there are and what they are
    // called; this does not have to know.
    services.ConfigureAllQuartzSchedulers(q =&gt;
    {
        q.AddJob&lt;DrainOutboxJob&gt;(j =&gt; j
            .WithIdentity(DrainOutboxJob.Key)
            .StoreDurably());

        q.AddTrigger(t =&gt; t
            .WithIdentity("drain", DrainOutboxJob.Key.Group)
            .ForJob(DrainOutboxJob.Key)
            .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(30)).RepeatForever()));
    });

    return services;
}

private sealed class AcmeOutboxMarker;</code></pre>
<ul>
<li>The delegate gets a builder <strong>per scheduler</strong>, so what it registers lands under that scheduler's key,
as if written inside its <code>AddQuartz(name, q =&gt; …)</code>. A listener or plugin added this way is one instance
per scheduler.</li>
<li>It runs after each scheduler's own callback. Registration is first-wins (the application's job store is
kept); options are last-wins (your values override the application's).</li>
<li><strong>Guard the extension method, not the delegate.</strong> Quartz never applies one delegate <em>instance</em> to a
scheduler twice (so a second <code>AddQuartz()</code> does not double your registrations), but a capturing lambda
is a new delegate on every call. Copy the marker-service check.</li>
<li>Remote schedulers from <code>AddQuartzHttpClient</code> are skipped. With no scheduler registered the call is not an
error, so call it unconditionally.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>  This replaces 3.x's <code>IConfigureOptions&lt;QuartzOptions&gt;</code>
On 3.x a library registered an <code>IConfigureOptions&lt;QuartzOptions&gt;</code> and called <code>QuartzOptions.AddJob</code> /
<code>AddTrigger</code>, as OpenIddict's
<a href="https://github.com/openiddict/openiddict-core/blob/dev/src/OpenIddict.Quartz/OpenIddictQuartzConfiguration.cs">Quartz integration</a>
does. <code>QuartzOptions</code>
<a href="#/quartz-4.x/migration-guide#quartzoptions-is-no-longer-a-dictionary">no longer holds jobs and triggers</a>.
<code>ConfigureAllQuartzSchedulers</code> replaces it, and also reaches named schedulers.</p>
</blockquote>
<p>For one scheduler only, check <code>IQuartzBuilder.SchedulerName</code>: the empty string for the default scheduler,
the registered name otherwise.</p>
<pre data-lang="csharp"><code>public static IServiceCollection AddAcmeOutboxToOneScheduler(this IServiceCollection services, string schedulerName)
{
    services.ConfigureAllQuartzSchedulers(q =&gt;
    {
        // "" is the default scheduler; anything else is the name it was registered under.
        if (!string.Equals(q.SchedulerName, schedulerName, StringComparison.Ordinal))
        {
            return;
        }

        q.AddJob&lt;DrainOutboxJob&gt;(j =&gt; j.WithIdentity(DrainOutboxJob.Key).StoreDurably());
    });

    return services;
}</code></pre>
<h2 id="settings-your-consumers-can-set">Settings your consumers can set</h2>
<p>Use the options pipeline, not a static, a singleton or a second builder. <code>q.ConfigureOptions&lt;TOptions&gt;(…)</code>
registers a callback under <strong>this scheduler's</strong> options name, so a job, listener, plugin or job store built
for that scheduler receives <em>its</em> scheduler's values:</p>
<pre data-lang="csharp"><code>public static IServiceCollection AddAcmeOutboxScheduler(
    this IServiceCollection services,
    Action&lt;AcmeOutboxOptions&gt;? configure = null)
{
    services.AddQuartz("acme.outbox", q =&gt;
    {
        // The library's own settings, named for this scheduler. A component the container
        // builds for "acme.outbox" and taking IOptions&lt;AcmeOutboxOptions&gt; is handed these.
        q.ConfigureOptions&lt;AcmeOutboxOptions&gt;(options =&gt;
        {
            options.DrainInterval = TimeSpan.FromSeconds(30);
            configure?.Invoke(options);
        });

        // AddPlugin&lt;T, TOptions&gt; is the same thing said for a plugin
        q.AddPlugin&lt;AcmeOutboxPlugin, AcmeOutboxOptions&gt;(name: "acmeOutbox");
    });

    return services;
}</code></pre>
<p><code>AddPlugin&lt;TPlugin, TOptions&gt;(configure, name)</code> does the same for a plugin. Consumers configure the named
options from <code>appsettings.json</code> with <code>services.Configure&lt;AcmeOutboxOptions&gt;("acme.outbox", section)</code>, or
from code with another <code>ConfigureOptions</code> call, in either order.</p>
<h2 id="what-your-scheduler-costs-an-operator">What your scheduler costs an operator</h2>
<p>State these in your readme:</p>
<ul>
<li><strong>A schema, if the store is persistent.</strong> Every row carries <code>SCHED_NAME</code>, so your scheduler can share
the consumer's tables and <code>TablePrefix</code>; say whether you assume that. Do not default to
<a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema"><code>ProvisionSchema()</code></a>: production databases often deny
DDL. See <a href="#/quartz-4.x/db/">Database Schema</a> and <a href="#/quartz-4.x/multi-tenancy#shared-database">Shared database</a>.</li>
<li><strong>A separate entry</strong> in <code>ISchedulerRegistry</code>, the <a href="#/quartz-4.x/packages/dashboard">dashboard's</a> scheduler
picker and <code>GET /schedulers</code>. Name it recognisably: <code>acme.outbox</code>, not <code>default2</code>.</li>
<li><strong>A health check, if wanted.</strong> A named scheduler gets none by default. Add
<code>AddQuartz("acme.outbox", q =&gt; q.AddQuartzHealthChecks())</code>; see
<a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">Health checks</a>.</li>
</ul>
<h2 id="deriving-keys">Deriving keys</h2>
<ul>
<li><strong>The job key says what runs.</strong> A job detail is a definition, so one durable job per type is enough. The
typed <code>ScheduleJob</code> overloads store it at <code>SchedulerConstants.ScheduledJobKey&lt;TJob&gt;()</code>, which is
<code>(typeof(TJob).Name, SchedulerConstants.ScheduledJobGroup)</code>. Ask for this key rather than re-deriving it;
the group is reserved.</li>
<li><strong>The trigger key says which occurrence.</strong> Its <strong>name</strong> is the firing; its <strong>group is the correlation
id</strong> (saga, conversation, tenant), so the set can be listed, paused or cancelled together.</li>
</ul>
<pre data-lang="csharp"><code>public sealed record SendReminder(string ConversationId, string MessageId, string Text);

public sealed class SendReminderJob(IReminderSink sink) : IJob&lt;SendReminder&gt;
{
    public ValueTask Execute(
        IJobExecutionContext context,
        SendReminder input,
        CancellationToken cancellationToken = default)
    {
        return sink.Send(input.ConversationId, input.Text, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>public sealed class Conversations(IScheduler scheduler)
{
    public async ValueTask&lt;TriggerKey&gt; Remind(SendReminder reminder, TimeSpan delay, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob scheduled = await scheduler.ScheduleJob&lt;SendReminderJob, SendReminder&gt;(
            reminder,
            delay,
            new OneOffJobOptions
            {
                // The name is this one firing; the group is what the firing is about. Both are the
                // library's own identifiers, so nothing has to be looked up to cancel later.
                Name = reminder.MessageId,
                Group = reminder.ConversationId,
                Replace = true
            },
            cancellationToken);

        // The call answers with the key it stored and the time the store will first fire it at.
        return scheduled.TriggerKey;
    }

    public ValueTask&lt;bool&gt; Cancel(TriggerKey firing, CancellationToken cancellationToken)
    {
        return scheduler.UnscheduleJob(firing, cancellationToken);
    }

    public ValueTask&lt;List&lt;TriggerKey&gt;&gt; CancelConversation(string conversationId, CancellationToken cancellationToken)
    {
        // Everything still scheduled for that conversation, in one store operation, answering with
        // the keys it removed.
        return scheduler.UnscheduleJobs(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(conversationId), cancellationToken);
    }
}</code></pre>
<ul>
<li><code>Replace = true</code> turns a repeat of the same name into an update instead of an
<code>ObjectAlreadyExistsException</code>.</li>
<li>Derive the name from what the caller already has (message id, saga id plus step), so nothing needs
storing.</li>
<li><code>UnscheduleJobs</code> by group is one atomic call. Listing then deleting leaves a window in which another node
can schedule into the group. <code>DeleteJobs(GroupMatcher&lt;JobKey&gt;)</code> is the same for jobs; both return the
keys removed.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Do not put the correlation id in the job key
The trigger is the occurrence. A job per correlation id adds a row and a delete per saga for nothing.</p>
</blockquote>
<h3 id="why-this-is-worth-using-rather-than-reinventing">Why this is worth using rather than reinventing</h3>
<p>Most systems return one opaque handle per item, and cancelling a set means keeping your own index:</p>
<table>
<thead>
<tr>
<th>System</th>
<th>Handle</th>
<th>Cancel a set</th>
</tr>
</thead>
<tbody><tr>
<td>Hangfire</td>
<td>job id</td>
<td>own index</td>
</tr>
<tr>
<td>Azure Service Bus</td>
<td>sequence number</td>
<td>own index</td>
</tr>
<tr>
<td>MassTransit one-shot</td>
<td>scheduled-message token</td>
<td>own index</td>
</tr>
<tr>
<td>MassTransit <a href="https://masstransit.io/documentation/configuration/scheduling">recurring</a></td>
<td><code>ScheduleId</code>, <code>ScheduleGroup</code> (Quartz's trigger name and group)</td>
<td>by group</td>
</tr>
<tr>
<td>NServiceBus <a href="https://docs.particular.net/nservicebus/sagas/timeouts">saga timeouts</a></td>
<td>none; cannot be rescheduled or revoked</td>
<td>the saga ignores it on arrival</td>
</tr>
<tr>
<td>Temporal</td>
<td>workflow id</td>
<td>Search Attributes</td>
</tr>
</tbody></table>
<ul>
<li>Deciding at the firing whether the work is still wanted is always an option, and cannot race. Cancel by
group when the work is expensive or the set large.</li>
<li>Derive ids from the business object, as Temporal recommends for a
<a href="https://docs.temporal.io/workflow-execution/workflowid-runid">Workflow ID</a> and as Hangfire's recurring
jobs do with the id <code>AddOrUpdate</code> upserts on.</li>
</ul>
<h2 id="a-typed-input-not-a-payload-bag">A typed input, not a payload bag</h2>
<p><code>IJob&lt;TInput&gt;</code> serializes the input into the trigger's data under one reserved key and hands it to the job
typed; <code>MergedJobDataMap.GetString("CustomerId")</code> is unchecked. Treat the input like a message:</p>
<ul>
<li><strong>Put ids in it, not entities.</strong> It is read later, possibly by newer code (Hangfire's
<a href="https://docs.hangfire.io/en/latest/background-methods/passing-arguments.html">passing arguments</a>;
Temporal's claim check, driven by <a href="https://docs.temporal.io/dataconversion">payload limits</a>).</li>
<li><strong>Evolve it like a message.</strong> Adding an optional member is safe; renaming or removing one breaks every
stored firing. There is no schema version unless you add one.</li>
</ul>
<p>See <a href="#/quartz-4.x/tutorial/job-data-map#a-typed-input-the-third-read-side">A typed input</a> and
<a href="#/quartz-4.x/tutorial/job-data-map#what-does-not-belong-in-job-data">What does not belong in job data</a>.</p>
<h2 id="scheduling-over-what-is-already-there">Scheduling over what is already there</h2>
<p>Do not check, unschedule, then schedule: three round trips and a race. The <code>ScheduleJob</code> overloads taking
<code>ScheduleJobOptions</code> replace inside the store's lock:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create&lt;SendReminderJob&gt;(scheduler.TimeProvider)
    .WithIdentity(reminder.MessageId, reminder.ConversationId)
    .ForJob(SchedulerConstants.ScheduledJobKey&lt;SendReminderJob&gt;())
    .StartAt(at)
    .UsingInput(reminder)
    .Build();

await scheduler.ScheduleJob(trigger, ScheduleJobOptions.Replacing, cancellationToken);</code></pre>
<p><code>ScheduleJobOptions.Replacing</code> and <code>AddJobOptions.Replacing</code> are the common values. The typed one-call
overloads do the same with <code>OneOffJobOptions.Replace</code>. A replaced trigger keeps its previous fire time; see
<a href="#/quartz-4.x/how-tos/one-off-job#scheduling-over-a-firing-that-is-already-there">One-Off Job</a>.</p>
<h2 id="starting-at-your-own-moment">Starting at your own moment</h2>
<p>When the scheduler must wait for a bus connection, a leader lease or a migration, set <code>AutoStart = false</code>.
The host builds, initializes and binds it, and leaves it in <code>Created</code> for you to start:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme.outbox", q =&gt; q.UseInMemoryStore());

// Built, initialized and bound with the host, and then left in Created. The library starts it
// when whatever it depends on - a bus connection, a leader lease, a migration - is ready.
builder.Services.AddQuartzHostedService("acme.outbox", options =&gt; options.AutoStart = false);</code></pre>
<p>Do not omit the hosted service instead: you would lose shutdown handling. The scheduler stays in
<code>ISchedulerRegistry</code> and on the dashboard.</p>
<p>Health:</p>
<ul>
<li>While waiting it reports <strong>degraded</strong>, not unhealthy, so the probe does not remove a correctly
configured node. The check reads that scheduler's own <code>QuartzHostedServiceOptions</code>, so a <code>Created</code>
scheduler that did not opt out of <code>AutoStart</code> still reports unhealthy.</li>
<li>This is Quartz's choice: Microsoft's readiness sample and MassTransit report unhealthy while starting. By
default <em>degraded</em> answers HTTP 200 and <em>unhealthy</em> 503.</li>
<li><code>QuartzHealthCheckOptions.StandbyStatus</code> sets the verdict for <strong>standby</strong> only; the <code>Created</code> window stays
degraded. <code>FailureStatus</code> sets what the <em>registration</em> reports on failure.</li>
<li>Over HTTP, remap at the probe with <code>HealthCheckOptions.ResultStatusCodes</code> (not possible in a worker
project with no endpoint).</li>
</ul>
<p>See <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">Health checks</a>, and
<a href="#/quartz-4.x/how-tos/external-leader">Running under an External Leader Election</a> when an election decides the moment.</p>
<h2 id="cross-cutting-concerns-are-middleware">Cross-cutting concerns are middleware</h2>
<p>Use <code>IJobExecutionMiddleware</code> to wrap a firing in a log scope, tenant context, unit of work, consume
context, or exception translation. On 3.x libraries (ABP, Elsa, Brighter) shipped adapter jobs instead,
because <code>IJobListener</code> only notifies before and after. Adapter jobs:</p>
<ul>
<li><strong>record the wrapper</strong> in <code>JOB_CLASS_NAME</code>, so listings name the adapter; ABP's generic
<code>QuartzPeriodicBackgroundWorkerAdapter&lt;T&gt;</code> overflowed the column's 250 characters
(<a href="https://github.com/abpframework/abp/issues/4609">abp#4609</a>);</li>
<li><strong>lose the inner job's <code>[DisallowConcurrentExecution]</code> and <code>[PersistJobDataAfterExecution]</code></strong>, which
Quartz reads from the type it was given, its base types and interfaces;</li>
<li><strong>bypass the job factory and DI scope</strong>, and break interruption unless they forward the token;</li>
<li><strong>do not compose</strong>: two libraries cannot both wrap one firing.</li>
</ul>
<pre data-lang="csharp"><code>public sealed class OutboxScopeMiddleware(IOutboxContext outbox) : IJobExecutionMiddleware
{
    public async ValueTask Invoke(
        IJobExecutionContext context,
        JobExecutionDelegate next,
        CancellationToken cancellationToken = default)
    {
        // Ambient state the library's own services read, established around the job rather than
        // inside a wrapper job that has to know how to construct the real one.
        using (outbox.Begin(context.FireInstanceId))
        {
            await next(context, cancellationToken);
        }
    }
}</code></pre>
<pre data-lang="csharp"><code>services.ConfigureAllQuartzSchedulers(q =&gt; q.AddJobMiddleware&lt;OutboxScopeMiddleware&gt;());</code></pre>
<ul>
<li>Keyed per scheduler; runs in registration order, outermost first; composed once when the scheduler is
built. Keep per-firing state in an <code>AsyncLocal&lt;T&gt;</code> or the job's scope, not a field.</li>
<li>Built from the <em>root</em> container, so dependencies must be singletons. For scoped services, take an
<code>IServiceScopeFactory</code> and open a scope in <code>Invoke</code>.</li>
<li>Not calling <code>next</code> short-circuits the firing.</li>
<li>Runs inside the execution span and duration measurement, outside the run shell's exception handling, so
a <code>JobExecutionException</code> it throws is honoured.</li>
<li><strong>Always inner to the application's middleware</strong>: a scheduler's own <code>AddQuartz</code> callback runs before
<code>ConfigureAllQuartzSchedulers</code> is applied, whatever the source order.</li>
</ul>
<p>See <a href="#/quartz-4.x/tutorial/job-execution-middleware">Job Execution Middleware</a>.</p>
<h2 id="retry">Retry</h2>
<p>Give the trigger a retry policy instead of writing a loop:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob&lt;DrainOutboxJob&gt;(j =&gt; j.WithIdentity(DrainOutboxJob.Key).StoreDurably());
    q.AddTrigger&lt;DrainOutboxJob&gt;(t =&gt; t
        .ForJob(DrainOutboxJob.Key)
        .WithIdentity("drain-outbox", "acme.outbox")
        .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromMinutes(1)).RepeatForever())
        // Four attempts, backing off 10s, 20s, 40s, 80s - but never past the next minute's
        // occurrence, which supersedes a retry that would collide with it.
        .WithRetryPolicy(RetryPolicy.Exponential(4, TimeSpan.FromSeconds(10))));
});</code></pre>
<p>Throwing asks for a retry. Waits persist with the trigger (surviving restart and failover), and
<code>context.RetryAttempt</code> gives the attempt number. See <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a>.</p>
<pre data-lang="csharp"><code>throw new JobExecutionException(ex) { RefireImmediately = true };</code></pre>
<p><strong><code>RefireImmediately</code> is not a retry.</strong> It re-runs on the same thread with no delay, ceiling or backoff until
the job stops throwing; against a down database that is a tight loop. Use it only when the cause has already
gone. It outranks the trigger's policy.</p>
<p>For faults that clear in milliseconds, use a resilience pipeline inside the job
(<a href="https://www.pollydocs.org/">Polly</a> or <code>Microsoft.Extensions.Http.Resilience</code>). Use the trigger's policy for
faults that outlive the firing.</p>
<h2 id="trace-context-across-the-scheduled-gap">Trace context across the scheduled gap</h2>
<p>Quartz stores the W3C trace context current when the trigger was stored, under
<code>SchedulerConstants.TraceParent</code> and <code>SchedulerConstants.TraceState</code>. The firing's <code>Quartz.Job.Execute</code>
span links to it with an <code>ActivityLink</code>, not as a parent, per OpenTelemetry's
<a href="https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/">messaging conventions</a>. Nothing
needs configuring.</p>
<p>It costs two string entries per trigger's data map. To turn it off:</p>
<pre data-lang="csharp"><code>services.ConfigureAllQuartzSchedulers(q =&gt;
    q.ConfigureScheduler(options =&gt; options.PropagateTraceContext = false));</code></pre>
<p>Use these keys for the trace part of any correlation you carry; do not add your own. See
<a href="#/quartz-4.x/packages/opentelemetry-integration#linking-a-firing-to-what-scheduled-it">Linking a firing to what scheduled it</a>.</p>
<h2 id="running-inside-somebody-else-s-transaction">Running inside somebody else's transaction</h2>
<p>To commit your rows and the scheduling together, let the persistent store use the application's
connection and transaction:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.ConfigureStore(options =&gt; options.AcceptEnlistedTransactions = true);
}));</code></pre>
<pre data-lang="csharp"><code>public sealed class Outbox(IScheduler scheduler)
{
    /// &lt;summary&gt;
    /// Schedules inside a transaction the caller owns, so the scheduling and whatever else that
    /// transaction did commit together or not at all.
    /// &lt;/summary&gt;
    public async ValueTask Enqueue(
        DbTransaction transaction,
        SendReminder reminder,
        DateTimeOffset at,
        CancellationToken cancellationToken)
    {
        // The enlistment flows with the asynchronous context, so it has to be established in the
        // same scope as the calls it covers - which is why this takes the transaction rather than
        // establishing one and handing it back.
        using (scheduler.EnlistTransaction(transaction))
        {
            await scheduler.ScheduleJob&lt;SendReminderJob, SendReminder&gt;(
                reminder,
                at,
                new OneOffJobOptions { Name = reminder.MessageId, Group = reminder.ConversationId, Replace = true },
                cancellationToken);
        }
    }
}</code></pre>
<p>Take the transaction as a parameter. The enlistment flows with the asynchronous context, so it must be in
the same scope as the calls it covers; set inside an <code>async</code> helper it does not flow back (the reason
<code>TransactionScope</code> needs <code>TransactionScopeAsyncFlowOption.Enabled</code>).</p>
<ul>
<li><strong>Same database.</strong> The connection's provider must match the store's; otherwise the enlistment is refused.
For different databases, use a transactional outbox in your own tables.</li>
<li><strong>The application must opt in</strong> with <code>AcceptEnlistedTransactions</code> (off by default; enlisting without it
throws). A library cannot enable it without changing how the store locks, so document it and fail with a
clear message.</li>
<li><strong>Locks are held in your transaction</strong> until commit, blocking acquisition, the misfire handler and
cluster check-in on every node.</li>
<li><strong>Persistent ADO.NET store only</strong>; against <code>RAMJobStore</code> the call throws.</li>
</ul>
<p>See <a href="#/quartz-4.x/tutorial/job-stores#joining-an-existing-transaction">Joining an existing transaction</a>.</p>
<h3 id="enlisting-without-each-caller-asking">Enlisting without each caller asking</h3>
<p>If your library owns the transaction manager, let the scheduler ask for the transaction. No caller enlists,
and a job's <code>context.Scheduler</code> calls take part too. Set <code>EnlistmentSource</code> beside
<code>AcceptEnlistedTransactions</code>:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.ConfigureStore(options =&gt;
    {
        options.AcceptEnlistedTransactions = true;

        // Called on the caller's thread as each call that reads or writes the store begins, so
        // whatever the application keeps in a thread-static is still there to read.
        options.EnlistmentSource = context =&gt;
            ApplicationUnitOfWork.Current is { } unit ? context.Scheduler.EnlistTransaction(unit.Transaction) : null;
    });
}));</code></pre>
<p><code>ApplicationUnitOfWork</code> stands for wherever your library keeps its current transaction. The delegate is handed
an <code>EnlistmentSourceContext</code>. It calls <code>EnlistTransaction</code> or <code>EnlistConnection</code> on the context's <code>Scheduler</code>
and returns what they return. It returns <code>null</code> when there is nothing to enlist, and the call uses the
store's own transaction.</p>
<table>
<thead>
<tr>
<th>Question</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>Which calls ask</td>
<td>Every <code>IScheduler</code> member that reads or writes the store: scheduling, unscheduling, rescheduling, adding, deleting and triggering jobs, pausing and resuming, every get, query and exists, the calendar members, <code>Clear</code></td>
</tr>
<tr>
<td>Which do not</td>
<td><code>Start</code>, <code>StartDelayed</code>, <code>Standby</code>, <code>Shutdown</code>, the status and metadata members, <code>Context</code>, <code>ListenerManager</code>, the execution-limit members, <code>Interrupt</code>, <code>InterruptFireInstance</code></td>
</tr>
<tr>
<td>Why the interrupts do not</td>
<td>They write the store on a clustered or observer store, and stay exempt: an interrupt request must not roll back with your transaction</td>
</tr>
<tr>
<td>Whose calls</td>
<td>Every caller of the scheduler: your code, a job through <code>context.Scheduler</code>, listeners, the HTTP API and the dashboard</td>
</tr>
<tr>
<td>Never asked</td>
<td>The scheduler's own work: acquiring, firing and completing triggers, misfire handling, cluster check-in, recovery. It keeps its own connections</td>
</tr>
<tr>
<td>Already enlisted</td>
<td>An explicit <code>EnlistTransaction</code> on the flow wins. The source is not asked</td>
</tr>
<tr>
<td>Thread</td>
<td>The caller's, before the call's first <code>await</code>, so thread-static state is still readable. Through the container's <code>IScheduler</code> that holds once the scheduler is built. The hosted service builds it at host start; otherwise <code>await ISchedulerFactory.GetScheduler()</code> at startup. A source that reads an <code>AsyncLocal</code> or <code>Transaction.Current</code> is unaffected</td>
</tr>
<tr>
<td>Starting</td>
<td>Start the scheduler outside the unit of work. The refusal of <code>Start</code> inside an enlistment cannot see a source's enlistment, because it ends with each call, so a <code>Start</code> inside a unit of work that has written through the source waits on the lock your transaction holds</td>
</tr>
<tr>
<td>Disposal</td>
<td>The scheduler disposes what is returned as the call ends, also when it fails or is cancelled</td>
</tr>
<tr>
<td>Errors</td>
<td>An exception from the source, or a refusal by <code>EnlistTransaction</code>, reaches the caller unchanged before any store work. A failed dispose reaches the caller after a call that succeeded, and never replaces the exception of one that failed</td>
</tr>
<tr>
<td>Needs</td>
<td><code>AcceptEnlistedTransactions</code>. A source without it fails when the scheduler is built</td>
</tr>
<tr>
<td>Key</td>
<td>None. It is an object, so it has no <code>quartz.*</code> key</td>
</tr>
</tbody></table>
<p>Ending a <code>DbTransaction</code> enlistment raises the scheduling signal the call deferred. The scheduler ends what
the source returns as the call ends, which is before your commit, so a trigger due soon can wait up to
<code>IdleWaitTime</code> to be seen. To signal after the commit, return a scope that ends nothing and end the
enlistment when your transaction completes:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.ConfigureStore(options =&gt;
    {
        options.AcceptEnlistedTransactions = true;
        options.EnlistmentSource = context =&gt;
        {
            if (ApplicationUnitOfWork.Current is not { } unit)
            {
                return null;
            }

            // The scheduler disposes what this returns as the call ends, before the commit. Ending
            // the enlistment is what signals the scheduler, so this one waits for the commit.
            return unit.EndAfterCompletion(context.Scheduler.EnlistTransaction(unit.Transaction));
        };
    });
}));</code></pre>
<p>Under a <code>TransactionScope</code>, <code>EnlistConnection</code> signals after the commit by itself.</p>
<p>Await calls one at a time inside one transaction. The source is synchronous because it has to run before the
first <code>await</code>.</p>
<h2 id="shipping-a-package-that-multi-targets">Shipping a package that multi-targets</h2>
<p>Quartz 4 needs <code>net10.0</code> or later. To serve <code>net8.0</code> and <code>net9.0</code> consumers, use a conditional
<code>PackageReference</code>
(<a href="https://learn.microsoft.com/nuget/create-packages/multiple-target-frameworks-project-file">NuGet: target frameworks</a>):</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;TargetFrameworks&gt;net8.0;net9.0;net10.0&lt;/TargetFrameworks&gt;
&lt;/PropertyGroup&gt;

&lt;ItemGroup Condition="'$(TargetFramework)' == 'net10.0'"&gt;
  &lt;PackageReference Include="Quartz" Version="4.0.0" /&gt;
&lt;/ItemGroup&gt;

&lt;ItemGroup Condition="'$(TargetFramework)' != 'net10.0'"&gt;
  &lt;PackageReference Include="Quartz" Version="3.20.0" /&gt;
  &lt;PackageReference Include="Quartz.Extensions.DependencyInjection" Version="3.20.0" /&gt;
  &lt;PackageReference Include="Quartz.Extensions.Hosting" Version="3.20.0" /&gt;
&lt;/ItemGroup&gt;</code></pre>
<p><strong>This works only while your public surface is the same on every target.</strong> Exposing an <code>IJobFactory</code>, a
clock, a scheduler you construct, or a <code>Task</code> that Quartz now wants as <code>ValueTask</code> makes the package two
libraries. Then ship a separate <code>net10.0</code>-only package or drop the old targets; do not add deeper <code>#if</code>s.</p>
<h3 id="what-actually-differs">What actually differs</h3>
<p>The renames an integration package meets, checked against both branches' public API baselines. The
<a href="#/quartz-4.x/migration-guide#appendix-what-happened-to-a-name">migration guide's appendix</a> has the complete list.</p>
<table>
<thead>
<tr>
<th>3.x</th>
<th>4.x</th>
<th>Note</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task</code> / <code>Task&lt;T&gt;</code> on every asynchronous member</td>
<td><code>ValueTask</code> / <code>ValueTask&lt;T&gt;</code></td>
<td>only <code>QuartzHostedService</code>'s members still return <code>Task</code>, because <code>IHostedService</code> does</td>
</tr>
<tr>
<td><code>ValueTask Execute(IJobExecutionContext context)</code></td>
<td><code>ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)</code></td>
<td>the token is a parameter as well as a context member</td>
</tr>
<tr>
<td><code>IScheduler.CheckExists(JobKey | TriggerKey)</code></td>
<td><code>IScheduler.Exists(JobKey | TriggerKey)</code></td>
<td></td>
</tr>
<tr>
<td><code>MisfireInstruction.SimpleTrigger.FireNow</code> and the other nested <code>const int</code>s</td>
<td><code>SimpleTriggerMisfireInstruction</code>, <code>CronTriggerMisfireInstruction</code>, <code>CalendarIntervalTriggerMisfireInstruction</code>, <code>DailyTimeIntervalTriggerMisfireInstruction</code>, <code>RecurrenceTriggerMisfireInstruction</code></td>
<td>values unchanged; <code>IgnoreMisfirePolicy</code> is <code>IgnoreMisfires</code>, and cron's, calendar's and daily's <code>FireOnceNow</code> is <code>FireAndProceed</code></td>
</tr>
<tr>
<td><code>ITrigger.MisfireInstruction</code> (<code>int</code>)</td>
<td><code>ITrigger.MisfireInstructionCode</code> (<code>int</code>)</td>
<td>plus a typed <code>MisfireInstruction</code> on each family interface</td>
</tr>
<tr>
<td><code>trigger.GetNextFireTimeUtc()</code>, <code>GetPreviousFireTimeUtc()</code>, <code>GetMayFireAgain()</code></td>
<td>the properties <code>NextFireTimeUtc</code>, <code>PreviousFireTimeUtc</code>, <code>MayFireAgain</code></td>
<td><code>FinalFireTimeUtc</code> was already a property; <code>GetFireTimeAfter(…)</code> is still a method</td>
</tr>
<tr>
<td><code>new JobExecutionException(ex, refireImmediately: true)</code></td>
<td><code>new JobExecutionException(ex) { RefireImmediately = true }</code></td>
<td>flags are <code>init</code>, the <code>bool</code> constructor overloads are gone, the type is sealed</td>
</tr>
<tr>
<td><code>Quartz.Util.TimeZoneUtil.FindTimeZoneById(id)</code></td>
<td><code>Quartz.TimeZones.FindById(id)</code></td>
<td></td>
</tr>
<tr>
<td><code>TimeZoneUtil.CustomResolver = resolver</code></td>
<td><code>TimeZones.AddResolver(resolver)</code></td>
<td>returns an <code>IDisposable</code> that removes that one resolver</td>
</tr>
<tr>
<td>your own <code>TryGetValue&lt;T&gt;</code> extension on <code>JobDataMap</code></td>
<td><strong>unchanged — keep it</strong></td>
<td>see below</td>
</tr>
<tr>
<td><code>Quartz.Extensions.DependencyInjection</code>, <code>Quartz.Extensions.Hosting</code> (packages)</td>
<td>merged into <code>Quartz</code></td>
<td>namespace was <code>Quartz</code> on both sides; only the <code>PackageReference</code> changes</td>
</tr>
<tr>
<td><code>IServiceCollectionQuartzConfigurator</code></td>
<td><code>IQuartzBuilder</code></td>
<td></td>
</tr>
<tr>
<td><code>scheduler.JobFactory = factory</code> (setter-only, on <code>IScheduler</code>)</td>
<td><code>q.UseJobFactory(factory)</code> / <code>UseJobFactory&lt;T&gt;()</code> on the builder</td>
<td>or <code>ConfigureJobScope(…)</code> to seed the DI scope</td>
</tr>
<tr>
<td><code>IJobFactory.NewJob(bundle, scheduler)</code> returning <code>IJob</code>; <code>ReturnJob(IJob)</code></td>
<td><code>CreateJob(bundle, scheduler, ct)</code> returning <code>ValueTask&lt;JobScope&gt;</code>; <code>ReturnJob(JobScope, ct)</code></td>
<td></td>
</tr>
<tr>
<td><code>SystemTime.UtcNow = () =&gt; …</code> (a public mutable field)</td>
<td><code>q.UseTimeProvider(provider)</code>, read back as <code>IScheduler.TimeProvider</code></td>
<td>per scheduler, not process-wide</td>
</tr>
<tr>
<td><code>StdSchedulerFactory</code> / <code>SchedulerBuilder</code></td>
<td><code>QuartzSchedulerBuilder.Create(q =&gt; …)</code></td>
<td>its <code>Build()</code> gives a <code>StandaloneSchedulerFactory</code></td>
</tr>
<tr>
<td><code>TriggerBuilder.ModifiedByCalendar(name)</code></td>
<td><code>WithCalendarName(name)</code></td>
<td></td>
</tr>
<tr>
<td><code>SchedulerMetaData</code> / <code>GetMetaData()</code></td>
<td><code>SchedulerMetadata</code> / <code>GetMetadata()</code></td>
<td>lower-case <code>d</code> in both</td>
</tr>
<tr>
<td><code>GetCurrentlyExecutingJobs()</code></td>
<td><code>QueryFireInstances(new FireInstanceQuery())</code></td>
<td>returns <code>PagedResult&lt;FireInstance&gt;</code></td>
</tr>
<tr>
<td><code>IsStarted</code>, <code>InStandbyMode</code>, <code>IsShutdown</code></td>
<td>one <code>SchedulerStatus Status</code></td>
<td></td>
</tr>
<tr>
<td><code>Interrupt(fireInstanceId)</code></td>
<td><code>InterruptFireInstance(fireInstanceId)</code></td>
<td></td>
</tr>
<tr>
<td><code>Quartz.Spi</code>, <code>Quartz.Simpl</code>, <code>Quartz.Impl.Matchers</code>, <code>Quartz.Util</code>, <code>Quartz.Listener</code></td>
<td><code>Quartz.Extensibility</code>, <code>Quartz.Impl</code>, <code>Quartz</code> (matchers and <code>Key&lt;T&gt;</code> are top-level now), dissolved, <code>Quartz.Listeners</code></td>
<td></td>
</tr>
<tr>
<td><code>Quartz.Logging</code> — <code>ILogProvider</code>, <code>LogContext</code>, <code>LogLevel</code></td>
<td>gone with LibLog; <strong>no</strong> replacement for the abstraction</td>
<td><code>LogProvider</code> moved to <code>Quartz.Diagnostics</code> and takes an <code>ILoggerFactory</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>Keep your own <code>TryGetValue&lt;T&gt;</code> extension.</strong> <code>JobDataMap</code> still implements
<code>IDictionary&lt;string, object?&gt;</code>, so it still binds. 4.x's <code>TryGet&lt;T&gt;</code> is a pure <code>is T</code> test with no
conversion and returns <code>false</code> for a value stored as a string; <code>TryGetInt</code> and its siblings convert.</li>
<li><strong>A listener with 3.x signatures compiles.</strong> Every 4.0 listener member has a default implementation, so a
<code>Task</code>-returning <code>JobToBeExecuted</code> overrides nothing. Quartz rejects such a listener at registration and
names the member; the compiler does not.</li>
<li><strong>The <code>Quartz</code> namespace gained about ninety types.</strong> <code>QuartzSchedulerOptions</code> shadowed MassTransit's type
of that name under <code>using Quartz;</code>. Also check <code>RetryPolicy</code>, <code>TimeRange</code>, <code>PagedResult&lt;T&gt;</code>, <code>Key&lt;T&gt;</code>,
<code>Matchers</code>, <code>ThreadPoolOptions</code>, <code>DataSourceOptions</code>, <code>JobType</code>, <code>SchedulerStatus</code>, <code>TimeZones</code> and
<code>JsonSerializationException</code> (also in Newtonsoft.Json). Fix with a using-alias, which wins over the
namespace import: <code>using QuartzSchedulerOptions = Acme.Bus.QuartzSchedulerOptions;</code>. Full list:
<a href="#/quartz-4.x/migration-guide#types-4-0-added-to-the-quartz-namespace">types 4.0 added to the <code>Quartz</code> namespace</a>.</li>
</ul>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a> — named schedulers in full</li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a> — limiting what a share of a scheduler costs</li>
<li><a href="#/quartz-4.x/tutorial/job-execution-middleware">Job Execution Middleware</a> — the seam, and middleware against
listeners</li>
<li><a href="#/quartz-4.x/how-tos/wolverine">Quartz.NET with Wolverine</a> — this page's advice as one worked integration</li>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — the typed one-call scheduling this page derives keys for</li>
<li><a href="#/quartz-4.x/how-tos/external-leader">Running under an External Leader Election</a> — when the moment to start is somebody
else's decision</li>
<li><a href="#/quartz-4.x/migration-guide">Migration Guide</a> — the exhaustive 3.x to 4.x delta</li>
<li><a href="https://learn.microsoft.com/aspnet/core/host-and-deploy/health-checks">Health checks in ASP.NET Core</a> —
<code>HealthStatus</code>, readiness probes, and <code>ResultStatusCodes</code></li>
</ul>
`
})
