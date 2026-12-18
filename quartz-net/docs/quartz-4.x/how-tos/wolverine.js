// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/wolverine", {
  ko: `<p>6.34.0 (<a href="https://github.com/JasperFx/wolverine/pull/4307">JasperFx/wolverine#4307</a>) 이후, <a href="https://wolverinefx.net">Wolverine</a>은 <code>opts.Schedules.ScheduleRecurring</code>과의 cron expression에 메시지를 게시 할 수 있습니다. <a href="https://github.com/HangfireIO/Cronos">Cronos</a>에 의해 파싱. Wolverine의 메시징의 상단에 cron, deliberately not a scheduler. 이 페이지는 Quartz를 사용할 때 사용 할 때, 그리고 둘 다 실행하는 방법 커버합니다.</p>
<p>통합 패키지가 없습니다 (<code>WolverineFx.Quartz</code>, <code>Quartz.Wolverine</code>); 하나는 Wolverine 6에 계획되었지만 배송되지 않았습니다. 이것은 Wolverine 6.64.2 (tag <a href="https://github.com/JasperFx/wolverine/tree/V6.64.2">V6.64.2</a>)에 대한 검사 된 요리법입니다. Wolverine의 Hook을 사용하여 스케줄링 라이브러리, <a href="https://wolverinefx.net/guide/messaging/message-bus.html">"Sending Raw Message Data"</a>를 직렬화 된 봉투를 디퍼링합니다. <a href="https://github.com/JasperFx/wolverine/issues/2715">↗ planned for Wolverine 6</a> <a href="#/quartz-4.x/how-tos/wolverine#deferring-a-serialized-envelope">↗ 일련 된 봉투를 디퍼링합니다</a></p>
<blockquote>
<p><code>Quartz.NET</code> 저장소의 <code>src/Quartz.Examples.Wolverine</code>의 모든 작업 복사는 하나의 콘솔 애플리케이션으로이 페이지입니다, 솔루션으로 구축; 각 C # 블록 아래 라인에 대해 확인. <code>dotnet run --project src/Quartz.Examples.Wolverine -- --smoke</code>는 인 메모리 저장소에 모든 7 개의 부품을 실행하고 실패에 비 제로를 종료합니다. <code>WolverineSmoke</code> 빌드 대상은 모든 풀 요청에 따라 데이터베이스가없는 세 가지 운영 체제에서 실행됩니다. <a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.Wolverine">↗ Quartz.NET repository</a></p>
</blockquote>
<h2 id="which-library-should-own-the-schedule">어떤 라이브러리가 일정을 소유해야 하는지</h2>
<table>
<thead>
<tr>
<th>용도</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td>Wolverine의 <code>opts.Schedules</code></td>
<td>cron에 메시지를 게시, 어떤 프로세스가 아래로 건너 뛰고, <code>SkipWhileRunning()</code> 이전의 실행이 진행되는 동안 발생</td>
</tr>
<tr>
<td>Quartz 트리거</td>
<td>놓은 발포는 결정된 결과를 필요로 합니다; 일정은 호스트가 실행되는 동안 변경됩니다; 일부 날짜는 제외됩니다; 과거 범위는 backfilled; 또는 과잉 실행은 대기해야, 또는 1 전에 취소해야 합니다.</td>
</tr>
</tbody></table>
<p>첫 번째 경우 Wolverine의 일정은 <code>UseWolverine</code>의 세 줄이며 기존의 아웃 박스를 타고 두 번째 실행 시간이 필요하지 않습니다.</p>
<p>수송 지연은 하나의 메시지에 적용; 재발은 그 메시지를 능가하는 규칙입니다. 다른 스택:</p>
<table>
<thead>
<tr>
<th>스택</th>
<th>재회 일정</th>
</tr>
</thead>
<tbody><tr>
<td>Azure Service Bus</td>
<td><a href="https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-sequencing">지원되지 않습니다.</a> 스케줄링은 메시지 당입니다.</td>
</tr>
<tr>
<td>Amazon SQS</td>
<td>15 분에 넣을 지연; <code>EventBridge</code> 스케줄러 그 이상 <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-delay-queues.html">↗ 15 minutes</a></td>
</tr>
<tr>
<td><code>RabbitMQ</code> 지연 된-message-exchange 플러그인</td>
<td>초 또는 두, 하나의 비공개 테이블; Mnesia가 <code>RabbitMQ</code> 4.3.0에서 제거 된 이후 <a href="https://github.com/rabbitmq/rabbitmq-delayed-message-exchange">unmaintained</a></td>
</tr>
<tr>
<td>NServiceBus</td>
<td>스케줄러는 Hangfire, Quartz 및 <code>FluentScheduler</code>와 같은 sagas 및 스케줄러의 호의에 감탄했습니다. <a href="https://docs.particular.net/nservicebus/upgrades/7to8/">↗ deprecated</a></td>
</tr>
<tr>
<td>Rebus</td>
<td>아무도</td>
</tr>
<tr>
<td><a href="https://brightercommand.gitbook.io/paramore-brighter-documentation/scheduler/brighterschedulersupport">더 밝게</a></td>
<td>"이번에"그리고 "이 지연 후"; cron 왼쪽으로 백엔드, Quartz 하나</td>
</tr>
<tr>
<td>MassTransit</td>
<td>2024년부터 작업 서비스에 있는 cron 파서; 아직도 <code>MassTransit.Quartz</code>를, <code>Quartz.NET</code> 3.x를 필요로 하는 아직도 배 <a href="https://masstransit.io/documentation/patterns/job-consumers">↗ Job Service</a> <a href="#/quartz-4.x/packages/quartz-3rd-party-plugins#message-buses">↗ 메시지 버스</a></td>
</tr>
<tr>
<td>Wolverine</td>
<td><code>opts.Schedules</code> 이후 6.34: 발생이 출판 될 때의 Cron 결정</td>
</tr>
</tbody></table>
<p>비교는 Hangfire, TickerQ 및 Coravel을 포함한 전체 측면에 따라 다릅니다. <a href="#/quartz-4.x/comparison">↗ 다른 스케줄러와 비교</a></p>
<h2 id="setting-the-two-up">두 개를 설정</h2>
<p>둘 다 1개의 주인에 있는 호스팅된 서비스입니다. 등록 Wolverine 첫째로, 그래서 그것은 어떤 출판물의 앞에 달리고 있습니다:</p>
<pre data-lang="csharp"><code>builder.UseWolverine(opts =&gt;
{
    // Handlers live in this assembly. Setting it explicitly rather than letting Wolverine walk the
    // stack is what keeps discovery working under a test runner and under a second host in the same
    // process (JasperFx/wolverine#3776, #3778).
    opts.ApplicationAssembly = typeof(OrderPlaced).Assembly;

    // Part 3 sends raw bytes to an endpoint by name, and a name is the whole of what it can address —
    // there is no live message for Wolverine to route on. A local queue keeps that free of a broker.
    opts.PublishMessage&lt;ArchiveOrders&gt;().ToLocalQueue(Part3RawMessageData.EndpointName);

    // Part 7: Wolverine's own recurring schedule, registered here rather than inside AddQuartz because
    // it is Wolverine's. Since 6.34 this is what most of part 1 would otherwise be reaching for.
    Part7WolverineSchedules.Register(opts, options.ExpiryCron);

    if (options.HasDatabase)
    {
        // The outbox, the inbox and the node table part 5's agent needs. Quartz's own tables go in the
        // same database, because part 6's single transaction cannot span two servers.
        opts.PersistMessagesWithPostgresql(options.PostgresConnectionString!);

        // Part 1's job stamps a deduplication id; enforcing it needs a store that deduplicates.
        Part1RecurringPublishing.RequireDeduplication(opts);
    }
});</code></pre>
<p>Wolverine 6은 핵심 패키지에 Roslyn이 포함되지 않아 <code>WolverineFx.RuntimeCompilation</code>이 필요합니다. 이 패키지를 참조하거나 <code>codegen write</code>로 핸들러를 미리 생성하지 않으면 기본 모드인 <code>TypeLoadMode.Dynamic</code>에서 호스트 시작 시 "no <code>IAssemblyGenerator</code> (Roslyn) is registered" 예외가 발생합니다.</p>
<p>Quartz을 평소처럼 등록하십시오. 지속적 인 지점은 마지막 두 개의 섹션에 있습니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    Part1RecurringPublishing.Register(q, options.ReconciliationCron);
    Part4TunedLatency.Register(q);

    if (options.HasDatabase)
    {
        q.UsePersistentStore(store =&gt;
        {
            store.UsePostgres(options.PostgresConnectionString!);
            store.UseSystemTextJsonSerializer();

            // Weasel creates and migrates Quartz's tables with Wolverine's: at startup, and from
            // db-apply and resources setup. Quartz.Weasel.PostgreSQL; ProvisionSchema() without it.
            store.UseWeaselForPostgres();

            // Part 6 throws without this, rather than silently scheduling outside the caller's
            // transaction.
            store.ConfigureStore(o =&gt; o.AcceptEnlistedTransactions = true);
        });
    }

    // Nothing else: the in-memory store is what a scheduler falls back to, so UseInMemoryStore() would
    // only restate the default.
});</code></pre>
<p>Use<a href="#/quartz-4.x/packages/weasel">Weasel</a>ForPostgres() 손 Quartz의 테이블 Weasel, 도구 Wolverine은 자신의 테이블을 사용하여, 그래서 <code>db-apply</code>, <code>db-assert</code> 및 <code>resources setup</code> 커버 모두. <code>Quartz.Weasel.PostgreSQL</code> 패키지가 필요합니다. <code>ProvisionSchema()</code>과 <code>database/migrations/</code> 아래 스크립트를 사용하지 않고.</p>
<h2 id="wolverine-s-own-schedules">Wolverine의 자신의 일정</h2>
<p><code>UseWolverine</code> 내부에 등록하십시오. Quartz 스케줄러가 보이지 않습니다.</p>
<pre data-lang="csharp"><code>public static void Register(WolverineOptions opts, string cron)
{
    // Cronos' grammar, not Quartz's. The zone is the schedule's own, so a deployment that means
    // "03:15 local" says so here rather than hoping the host agrees — the same decision part 1
    // makes with InTimeZone, and one of the few this feature and a Quartz trigger both let you make.
    CronSchedule schedule = new(cron, TimeZoneInfo.Utc);

    // The factory is handed the occurrence time, which is this feature's answer to reading
    // context.ScheduledFireTimeUtc rather than the clock: the message describes the window the
    // schedule says it is for. Without a name the schedule is named for its message type, and
    // ScheduleRecurring&lt;T&gt;(cron) is the whole registration for a message with a parameterless
    // constructor.
    opts.Schedules.ScheduleRecurring(ScheduleName, schedule, occurrence =&gt; new ExpireUnpaidOrders(occurrence));
}</code></pre>
<p>6.52 (<a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessage.cs">RecurringMessage.cs</a>) 이후, 일정은 두 가지 경로 중 하나에 실행됩니다.</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>Chosen for</th>
<th>어떻게 실행하는지</th>
</tr>
</thead>
<tbody><tr>
<td>타이머 에이전트</td>
<td>일주일에 가장 짧은 간격이 <code>opts.Schedules.TimerThreshold</code>, 15 분 미만인 일정은 기본적으로</td>
<td>일정 당 한 에이전트는 각 발생을 게시 할 때 발생; 아니 inbox 행, 아니 poller</td>
</tr>
<tr>
<td>일정한 메시지</td>
<td>다른 일정</td>
<td>클러스터 당 하나의 <code>SingularAgent</code>은 정규적인 예정 메시지로 다음 발생을 유지, 그래서 배달, 내구성 및 재생은 Wolverine의</td>
</tr>
</tbody></table>
<ul>
<li><code>UseTimer()</code>과 <code>UseScheduledMessages()</code>는 경로에 강제합니다.</li>
<li>각 발생에는 세분화 id, <code>{name}:{occurrenceUtc:O}</code>, 그래서 소비에 에이전트가 실패 후 재 게시. 수동 실행 <code>{name}:manual:{requestedUtc:O}</code>입니다.</li>
<li>관계 메시지 저장소와 함께 예정된 메시지 경로에, <code>wolverine_recurring_messages</code>는 계획 자체를 종료 envelope; 에이전트는 여전히 inbox에 체크, 그리고 성공자는 대신 게시를 채택한다.</li>
<li><code>IRecurringScheduleControl</code> 패러세서, 이력서 및 쿼리 일정, 그리고 <code>TriggerAsync</code>는 지금 한 번 실행.</li>
</ul>
<p>문서 제한: <a href="https://wolverinefx.net/guide/messaging/recurring.html">↗ Documented</a></p>
<ul>
<li>각 초보다 더 빠르지다 (6.61, <code>CronSchedule.MinimumCadence</code>); 그것은 5 초였습니다. 5 초 미만의 간격, 기본 <code>ScheduledJobPollingTime</code>, 항상 타이머 에이전트에서 실행, <code>UseScheduledMessages()</code> 그것을 거부. 그래서 연기는 <code>*/2 * * * * *</code>를 여기에 사용합니다, <code>--smoke</code>의 Quartz 트리거 부분의 캐비티.</li>
<li><strong>SkipWhileRunning()</strong> (6.61)는 이전의 경우 여전히 처리되고있는 동안 발생되는 발생을 건너 뛰고 있습니다. 그것은 타이머 경로 만 작동, 그것은 출판 대신 각 발생을 호출하는 곳: 아니 inbox 행, 죽은 편지 큐, 다른 가입자는 그것을 수신하지.</li>
<li>미끄러운 발생은 <code>PauseAsync</code> / <code>ResumeAsync</code> 창을 포함한 결코 뒤로 채워지지 않습니다. 실패한 경우, 예정된 메시지 경로는 여전히 1개의 사전스케일 발생을 불화하고, 타이머 경로가 죽은 노드의 에이전트가 재 할당된 동안 발생되는 발생을 잃습니다. Quartz 트리거의 주요 차이점입니다.</li>
<li>메시지 저장 (시작 경고) 없이, 재시작 창에서 발생 잃어버린 및 저장 백업된 복제가 없습니다. <code>Serverless</code>, <code>ServerlessWithOutbox</code> 및 <code>MediatorOnly</code>는 에이전트가 없어 일정이 시작될 수 있도록 호스트를 실행합니다.</li>
</ul>
<h2 id="when-the-schedule-still-belongs-in-quartz">Quartz에서 여전히 일정이 들어있을 때</h2>
<p>위의 테이블의 경우, 출판 Quartz 작업을 사용합니다. 생성자 <code>IMessageBus</code> 가져 오기; Quartz는 실행 당 신선한 범위에서 작업을 해결하므로 범위 <code>IMessageBus</code>은 오른쪽입니다. <a href="#/quartz-4.x/how-tos/wolverine#which-library-should-own-the-schedule">↗ 어떤 라이브러리가 일정을 소유해야 하는지</a></p>
<pre data-lang="csharp"><code>public sealed class ReconciliationJob : IJob&lt;ReconciliationWindow&gt;
{
    /// &lt;summary&gt;
    /// The name Wolverine's telemetry knows this schedule by. Not a name registered with
    /// &lt;c&gt;opts.Schedules&lt;/c&gt;: the two would share deduplication ids, metric tags and dead letters.
    /// &lt;/summary&gt;
    public const string ScheduleName = "reconciliation";

    private readonly IMessageBus bus;
    private readonly ILogger&lt;ReconciliationJob&gt; logger;

    public ReconciliationJob(IMessageBus bus, ILogger&lt;ReconciliationJob&gt; logger)
    {
        this.bus = bus;
        this.logger = logger;
    }

    public async ValueTask Execute(
        IJobExecutionContext context,
        ReconciliationWindow input,
        CancellationToken cancellationToken = default)
    {
        // The occurrence this firing serves, not the clock: the same instant on a retry, a late
        // misfire catch-up and a recovery, and the slot on a backfill. The window is the one it names.
        FiringOccurrence occurrence = context.GetOccurrence();
        DateTimeOffset to = occurrence.OccurrenceUtc;

        RunReconciliation message = new(to - input.Length, to);
        await bus.PublishAsync(message, WolverineOccurrence.For(ScheduleName, context, occurrence));

        logger.LogInformation("Published {Message} for the window ending {To:O}", nameof(RunReconciliation), to);
    }
}</code></pre>
<p><code>IJob&lt;TInput&gt;</code>은 <code>JobDataMap</code> 룩업이 아닌 매개 변수로 페이로드를받습니다. cron 트리거와 <code>UsingInput</code>로 등록하십시오.</p>
<pre data-lang="csharp"><code>q.ScheduleJob&lt;ReconciliationJob&gt;(trigger =&gt; trigger
    .WithIdentity("reconciliation", "recurring")
    .WithCronSchedule(cron, x =&gt; x
        // The expression is read in this zone, so a deployment that means "03:00 local" says
        // so here rather than hoping the host agrees.
        .InTimeZone(TimeZoneInfo.Utc)
        // What happens when the process was down at 03:00. DoNothing skips to the next
        // firing, which is what part 7's schedule does and all it does; FireAndProceed
        // publishes one catch-up message, which is the choice Wolverine's own schedules do
        // not offer.
        .WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing))
    .UsingInput(new ReconciliationWindow(TimeSpan.FromDays(1))));</code></pre>
<p><code>context.GetOccurrence().OccurrenceUtc</code>을 읽으십시오. 그것은 실행 봉사, 재기와 같은, 늦은 불 붙잡음 및 회복, 그리고 뒷면에 구멍 (그냥 실행 봉사를 방해). <a href="#/quartz-4.x/how-tos/backfill#which-occurrence-a-firing-serves">↗ 회계 봉사를 수행하는 데</a></p>
<h2 id="joining-wolverine-s-schedule-telemetry">Wolverine의 일정 원격 측정에 참여하는 설명입니다</h2>
<p>deduplication id와 두 개의 헤더 Wolverine 스탬프를 자신의 발생에 배치, 그리고 핸들러 측은 그들 중 하나로 메시지를 대우. 6.64.2에 대해 확인:</p>
<table>
<thead>
<tr>
<th>설정</th>
<th>핸들러 측에 영향을 미칩니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>DeliveryOptions.DeduplicationId</code>의 형태로 <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessage.cs">RecurringMessage.DeduplicationIdFor</a></td>
<td>재발 또는 복구가 소비에 붕괴 한 후 재발견</td>
</tr>
<tr>
<td>헤더 <code>RecurringMessage.HeaderKey</code> (<code>recurring-schedule</code>) = 이름</td>
<td><code>wolverine.schedule.name</code>의 스팬과 <code>schedule.name</code>의 메트릭 (<a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Envelope.Internals.cs">Envelope.Internals.cs</a>); <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Persistence/Durability/DeadLetterManagement/DeadLetterEnvelopeQuery.cs">DeadLetterEnvelopeQuery.Header</a>로 드문 문자 필터</td>
</tr>
<tr>
<td>헤더 <code>RecurringMessage.OccurrenceHeaderKey</code> (<code>recurring-occurrence</code>) = 발생, <code>O</code> 형식</td>
<td><code>wolverine.schedule.occurrence</code>을 스팬에</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>public static DeliveryOptions For(string scheduleName, IJobExecutionContext context, FiringOccurrence occurrence)
{
    // Wolverine internals, not an integration point it documents for other schedulers: re-check
    // the id's form and the two header names on every Wolverine update.
    string at = occurrence.OccurrenceUtc.ToString("O", CultureInfo.InvariantCulture);

    DeliveryOptions options = new()
    {
        DeduplicationId = occurrence.Origin switch
        {
            // RecurringMessage.DeduplicationIdFor's form: a republish collapses at consumption.
            FiringOrigin.Schedule =&gt; $"{scheduleName}:{at}",

            // ManualDeduplicationIdFor's form: a run asked for by TriggerJob is a run of its own.
            FiringOrigin.Manual =&gt; $"{scheduleName}:manual:{at}",

            // A form of its own. The scheduled form would collapse a backfill into the run it
            // repeats; when each backfill started tells two backfills of one slot apart.
            FiringOrigin.Backfill =&gt; $"{scheduleName}:backfill:{at}:{context.ScheduledFireTimeUtc:O}",

            _ =&gt; throw new UnreachableException()
        }
    };

    // wolverine.schedule.name on the handler's span and schedule.name on its metrics, and what
    // DeadLetterEnvelopeQuery.Header filters dead letters by.
    options.Headers[RecurringMessage.HeaderKey] = scheduleName;

    // wolverine.schedule.occurrence on the handler's span.
    options.Headers[RecurringMessage.OccurrenceHeaderKey] = at;

    return options;
}</code></pre>
<p><code>context.GetOccurrence()</code>는 발생을 공급하고 <code>Origin</code>는 id를 설정합니다.</p>
<ul>
<li><code>Schedule</code>, 또한 재기, 불 붙잡음 및 회복에: <code>{name}:{occurrence:O}</code>, Wolverine의 자신의 모양.</li>
<li><code>Manual</code>, <code>TriggerJob</code> 실행 : <code>{name}:manual:{requested:O}</code>, <code>TriggerAsync</code> 실행의 형태. 그것은 예정된 실행으로 붕괴하지 않습니다.</li>
<li><code>Backfill</code>: 자신의 형태. 예정된 형태는 반복 실행으로 backfill을 붕괴 할 것입니다.</li>
</ul>
<p><strong>핸들러는 id를 시행해야 합니다.</strong> Wolverine은 <code>opts.Schedules</code> (<a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringDeduplicationPolicy.cs">RecurringDeduplicationPolicy</a>)에 등록된 메시지 유형에 의해서만 deduplication을 추가합니다. 핸들러 <code>[Deduplicated]</code>를 표시하거나 정책에 이름을 지정하고 <code>MessageDeduplicationMode</code>를 설정합니다. deduplicate 할 수없는 저장소에, deduplicated 핸들러는 첫 번째 메시지에서 던집니다. 그래서 예를 들어 데이터베이스와 함께이 작업을 수행합니다.</p>
<pre data-lang="csharp"><code>public static void RequireDeduplication(WolverineOptions opts)
{
    // Wolverine does this by itself only for message types registered with opts.Schedules.
    // [Deduplicated] on the handler says the same. On a store that cannot deduplicate, either form
    // throws at the first message, which is why the in-memory run leaves it off.
    opts.Durability.MessageDeduplicationMode = MessageDeduplicationMode.CompareByHash;
    opts.Policies.RequireDeduplicationId(chain =&gt; chain.MessageType == typeof(RunReconciliation));
}</code></pre>
<ul>
<li><code>opts.Schedules</code>에 등록 된 이름을 재사용하지 마십시오. 두 개의 복제 ids, 메트 태그 및 죽은 문자를 공유 할 것입니다.</li>
<li><code>CritterWatch</code>의 Schedule Explorer는 이 일정을 나열하지 않습니다. 그것은 <code>opts.Schedules</code> 등록을 나열합니다. 핸들러의 스팬과 메트릭스는 모든 이름을 동일하게 수행합니다.</li>
<li>파이링의 추적은 전체 실행을 보유합니다. Quartz 실행는 추적 루트이므로, 추적의 발행 및 핸들러 랜드는 <code>wolverine.recurring.occurrence</code>의 Wolverine 일정에 따라 착륙합니다. <a href="#/quartz-4.x/packages/opentelemetry-integration#how-the-spans-are-shaped-into-traces">↗ 스팬이 추적으로 형성되는 방법</a></li>
<li>이 Wolverine 내부는 다른 스케줄러의 통합 포인트 Wolverine 문서가 아닙니다. Wolverine 업데이트에서 다시 체크하십시오.</li>
</ul>
<h2 id="scheduling-one-firing-from-a-handler">핸들러에서 1 개의 서류를 계획</h2>
<p>핸들러는 <code>IScheduler</code>을 가지고 가서 한 통화에서 실행를 일정 할 수 있습니다. <code>OneOffJobOptions.Group</code>는 트리거 그룹을 설정, 하나의 주문, saga 또는 10ant에 대한 상관 축을 설정합니다.</p>
<pre data-lang="csharp"><code>public static class OrderPlacedHandler
{
    public static async Task Handle(OrderPlaced message, IScheduler scheduler, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob scheduled = await scheduler.ScheduleJob&lt;PaymentReminderJob, PaymentReminder&gt;(
            new PaymentReminder(message.OrderId, message.Amount),
            ExampleOptions.Current.ReminderDelay,
            new OneOffJobOptions { Group = OrderGroup.For(message.OrderId) },
            cancellationToken);

        // The call answers with the trigger's key and the time the store says it will first fire, so
        // "scheduled for" is what will happen rather than what was asked for.
        Ledger.Record(Events.ReminderScheduled, $"{scheduled.TriggerKey} at {scheduled.FirstFireTimeUtc:u}");
    }
}</code></pre>
<p><code>Group</code> 이름은 트리거, 작업이 아닙니다. 작업 유형 당 하나의 튼튼한 작업 세부 사항은 <code>QRTZ_SCHEDULED</code> 그룹 아래에 저장되며 각 통화는 트리거를 추가합니다.</p>
<h3 id="cancelling-by-correlation">상관 관계에 의해 취소</h3>
<p>1개의 순서를 위한 모든 것을 인출하는 것은 저장소에서 평가된 성냥꾼과 더불어 1개의 저장소 가동입니다:</p>
<pre data-lang="csharp"><code>public static class OrderPaidHandler
{
    public static async Task Handle(OrderPaid message, IScheduler scheduler, CancellationToken cancellationToken)
    {
        // The whole cancellation, in one store operation. The matcher is evaluated where the triggers
        // are, so no key list round-trips through this process and there is no window in which a
        // trigger listed a moment ago fires before it can be removed. What comes back is the keys that
        // were actually withdrawn, which is how the caller learns whether it beat the firing.
        List&lt;TriggerKey&gt; cancelled = await scheduler.UnscheduleJobs(
            GroupMatcher&lt;TriggerKey&gt;.GroupEquals(OrderGroup.For(message.OrderId)),
            cancellationToken);

        Ledger.Record(Events.RemindersCancelled, $"{cancelled.Count} for {message.OrderId}");
    }
}</code></pre>
<p>Azure Service Bus (<code>CancelScheduledMessageAsync</code> 순서 번호), <code>MassTransit</code> (<code>CancelScheduledMessage</code> <code>TokenId</code>) 및 Hangfire (<code>BackgroundJob.Delete</code> 작업 ID)는 전화 당 한 일정을 취소, 당신이 유지 한 핸들에 의해. NServiceBus 사가 타임 아웃은 취소 할 수 없습니다. 사가 도착에 그들을 무시합니다. Quartz의 그룹 매커 (<code>GetTriggerKeys</code>, <code>UnscheduleJobs</code>, <code>PauseTriggerGroups</code>, <code>DeleteJobs</code>)는 "이 열렬한 소유"를 쿼리합니다.</p>
<h2 id="deferring-a-serialized-envelope">일련 된 봉투를 디퍼링합니다</h2>
<p>Wolverine의 <code>SendRawMessageAsync</code>는 <code>byte[]</code>를 가지고 있습니다. <code>WolverineOptions.DefaultSerializer.WriteMessage(message)</code>로 제작하고 유형 작업 입력으로 저장하십시오.</p>
<pre data-lang="csharp"><code>public static async ValueTask&lt;TriggerKey&gt; ScheduleSend&lt;TMessage&gt;(
    IScheduler scheduler,
    IWolverineRuntime runtime,
    TMessage message,
    TimeSpan delay,
    CancellationToken cancellationToken = default) where TMessage : notnull
{
    // Serialized here, at the moment the decision was made, rather than at fire time.
    DeferredEnvelope envelope = new(
        EndpointName,
        typeof(TMessage).ToMessageTypeName(),
        runtime.Options.DefaultSerializer.WriteMessage(message));

    ScheduledOneOffJob scheduled = await scheduler.ScheduleJob&lt;DeferredEnvelopeJob, DeferredEnvelope&gt;(
        envelope,
        delay,
        new OneOffJobOptions { Group = "deferred-envelopes" },
        cancellationToken);

    return scheduled.TriggerKey;
}</code></pre>
<p>실행 시간 작업 손 Wolverine로 바이트를 다시 :</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(
    IJobExecutionContext context,
    DeferredEnvelope input,
    CancellationToken cancellationToken = default)
{
    IDestinationEndpoint endpoint = bus.EndpointFor(input.EndpointName);

    await endpoint.SendRawMessageAsync(input.Data, configure: envelope =&gt;
    {
        // The stored name rather than SetMessageType&lt;T&gt;(): the type this envelope describes is
        // whatever was serialized, which this job has no static knowledge of.
        envelope.MessageType = input.MessageTypeName;

        // Setting Destination is not optional, and Wolverine 6.64.2 does not do it for you.
        // DestinationEndpoint.SendRawMessageAsync assigns Sender but leaves Destination null, and
        // Executor.ExecuteAsync logs both success and failure through envelope.Destination!, so a
        // raw message that is handled perfectly still ends the pipeline with a
        // NullReferenceException out of the logging call. One line here avoids it.
        envelope.Destination = endpoint.Uri;
    });
}</code></pre>
<ul>
<li><code>Envelope.MessageType</code>은 저장 된 이름에서 온다, 작업이 유형의 statically 알지 못하기 때문에. <code>typeof(T).ToMessageTypeName()</code>는 <code>[MessageIdentity]</code> 별명을 명예; 원 <code>FullName</code>는하지 않을 것이다.</li>
<li><code>Envelope.Destination</code>을 손으로 설정하십시오. Wolverine 6.64.2에서 <code>SendRawMessageAsync</code>는 <code>Sender</code>을 설정하지만 <code>Destination</code>가 아닌 <code>Executor.ExecuteAsync</code>는 <code>envelope.Destination!</code>을 통해 로그합니다. 메시지가 아직 전달되지 않고 <code>NullReferenceException</code>은 <code>Executor.ExecuteAsync</code>에서 로그입니다.</li>
</ul>
<p>이 사용은 결제가 결정의 순간에 고정되어야합니다. 저장 된 바이트는 나중에 애플리케이션 상태 또는 메시지-계약 변경으로 변경하지 않습니다.</p>
<h2 id="what-the-latency-settings-actually-do">실제로 무슨 지연 설정이</h2>
<p>Quartz의 Wolverine의 5 초 <code>ScheduledJobPollingTime</code> 옆에 30 초 <code>IdleWaitTime</code>은 Quartz를 6 번 느리게 만들지 않습니다.</p>
<ul>
<li><code>QuartzSchedulerThread</code>는 다음 <code>IdleWaitTime</code> 내에서 트리거를 인수하고 정확한 실행 시간을 기다립니다.</li>
<li>모든 in-process <code>ScheduleJob</code>, <code>AddTrigger</code>, <code>RescheduleJob</code> 또는 <code>DeleteJob</code>는 트리거가 루프의 다음 모양 후 발생하지 않는 한 루프를 깨어냅니다. 어쨌든 찾을 수 있습니다. 이 프로세스의 <code>IScheduler</code>를 통해 핸들러에서 트리거가 닿지 않는 것은 청소를 기다리지 않습니다.</li>
<li><code>IdleWaitTime</code>는 다른 곳에서 계획된 작업의 픽업만 경계합니다 (다른 노드, 복구된 트리거) 그리고 한 번의 인수의 모습. 그것은 마지막 섹션에서 중요. <a href="#/quartz-4.x/how-tos/wolverine#sharing-the-outbox-s-transaction">↗ outbox의 트랜잭션을 공유하는 설명입니다</a></li>
</ul>
<p>버스 앞의 변화의 세 가지 설정:</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt;
{
    // Default 30 s. Only affects how quickly this node notices triggers it did not schedule
    // itself, so it is a clustering setting, not a latency setting.
    options.IdleWaitTime = TimeSpan.FromSeconds(10);

    // Default automatic: the pool on a persistent store, clustered or not, 1 in memory.
    // Must not exceed ThreadPoolOptions.MaxConcurrency, which defaults to 10.
    options.MaxBatchSize = 10;

    // Default TimeSpan.Zero, which batches only triggers already due. This also batches
    // triggers due up to half a second after the first, and fires them that much early.
    options.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.FromMilliseconds(500);
});</code></pre>
<p><code>TimeSpan.Zero</code>의 기본 창을 사용하여 배치는 이미 발생하거나 같은 순간에 발생하면 트리거가 발생합니다. 창을 초기에 실행하는 방법을 설정할 수 있습니다. <code>MaxBatchSize</code>는 스레드 풀 <code>MaxConcurrency</code>를 초과하지 않아야합니다. <code>IdleWaitTime</code>에는 1 초 바닥이 있습니다.</p>
<h2 id="letting-wolverine-start-the-scheduler">Wolverine을 시작 스케줄러</h2>
<p><code>AutoStart = false</code>을 사용하면 스케줄러가 내장되어 초기화되고 경계가 있고 <code>SchedulerStatus.Created</code>에서 <code>Start</code>를 호출 할 때까지 기다리십시오. Shutdown은 비범죄가됩니다. 호스팅 서비스는 모든 스케줄러를 생성합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHostedService(hosted =&gt;
{
    hosted.AutoStart = false;
    hosted.WaitForJobsToComplete = true;
});</code></pre>
<p>지속 없이, Wolverine는 대리인의 아무도를 운영합니다: <code>WolverineRuntime.startAgentsAsync</code>는 Wolverine의 자신의 재회화에 의하여 schedule 대리인, 그래서 <code>AddSingularAgent&lt;T&gt;()</code>가 침묵하게 결코 시작되지 않는 <code>if (Storage is NullMessageStore) { ...; return; }</code>로 시작합니다. <code>IHostedService</code> 등록 후 <code>UseWolverine</code> (등록 주문에서 호스팅 서비스 시작):</p>
<pre data-lang="csharp"><code>public sealed class SchedulerStarter : IHostedService
{
    private readonly ISchedulerFactory schedulerFactory;
    private readonly ILogger&lt;SchedulerStarter&gt; logger;

    public SchedulerStarter(ISchedulerFactory schedulerFactory, ILogger&lt;SchedulerStarter&gt; logger)
    {
        this.schedulerFactory = schedulerFactory;
        this.logger = logger;
    }

    public async Task StartAsync(CancellationToken cancellationToken)
    {
        IScheduler scheduler = await schedulerFactory.GetScheduler(cancellationToken);
        await scheduler.Start(cancellationToken);

        logger.LogInformation("Scheduler '{Name}' started after the Wolverine runtime", scheduler.SchedulerName);
        Ledger.Record(Events.SchedulerStartedByWolverine, "IHostedService ordered after UseWolverine");
    }

    // Nothing to do: the Quartz hosted service shuts the scheduler down whether or not it started it.
    public Task StopAsync(CancellationToken cancellationToken) =&gt; Task.CompletedTask;
}</code></pre>
<p>persistence를 사용하면 클러스터의 한 노드에서 실행되는 <code>SingularAgent</code>을 사용합니다.</p>
<pre data-lang="csharp"><code>protected override async Task startAsync(CancellationToken cancellationToken)
{
    started = await schedulerFactory.GetScheduler(cancellationToken);
    await started.Start(cancellationToken);

    logger.LogInformation("Scheduler '{Name}' started on this node by Wolverine", started.SchedulerName);
    Ledger.Record(Events.SchedulerStartedByWolverine, "Wolverine SingularAgent");
}

protected override async Task stopAsync(CancellationToken cancellationToken)
{
    // The scheduler the agent started, not a fresh ISchedulerFactory.GetScheduler(): on host
    // shutdown Wolverine stops its agents after the Quartz hosted service has already shut the
    // scheduler down, and asking the factory for it again throws rather than handing back the
    // shut-down instance. Holding the reference and checking Status keeps the stop quiet.
    if (started is null || started.Status is SchedulerStatus.ShuttingDown or SchedulerStatus.Shutdown)
    {
        return;
    }

    // Standby rather than Shutdown: the agent may be re-assigned to this node later, and a
    // shut-down scheduler cannot be started again in the same container.
    await started.Standby(cancellationToken);
}</code></pre>
<ul>
<li><code>SingularAgent</code>은 리더 핀이 아닙니다. <code>EvaluateAssignmentsAsync</code>는 노드에서 <code>serving.FirstOrDefault(x =&gt; !x.IsLeader) ?? serving.FirstOrDefault()</code>를 따뜻하게하지 않고 비 리드러를 선호합니다. Wolverine의 리더 핀 가족은 운송 리스너 만을위한 것입니다. 리더 전용, <code>AssignmentGrid.RunOnLeader</code>를 호출 <code>IAgentFamily</code>을 작성합니다.</li>
<li>이 노드가 트리거를 불이 켜지 않는다는 것을 결정하지 않습니다. 클러스터화된 persistent Quartz 저장소는 자체 잠금을 가진 것입니다. 첫 번째 작업이 게시되기 전에 버스 시작을 만하면 됩니다.</li>
</ul>
<h2 id="sharing-the-outbox-s-transaction">outbox의 트랜잭션을 공유하는 설명입니다</h2>
<p>행을 만들기 위해, 메시지와 함께 예정된 후속 조치, Wolverine의 아웃 박스에 <code>IScheduler.EnlistTransaction</code>을 추가합니다. 반환 범위가 열려 있지만, 현재 비동기 흐름에, 지속적 작업 저장소는 주어진 거래와 연결을 사용, 그래서 롤백 <code>QRTZ_TRIGGERS</code> 행을 제거.</p>
<pre data-lang="csharp"><code>public static async Task Handle(
    ApproveRefund message,
    MessageContext context,
    IWolverineRuntime runtime,
    IScheduler scheduler,
    CancellationToken cancellationToken)
{
    IMessageDatabase database = (IMessageDatabase) runtime.Storage;

    await using NpgsqlConnection connection = new(ExampleOptions.Current.PostgresConnectionString!);
    await connection.OpenAsync(cancellationToken);
    await using DbTransaction transaction = await connection.BeginTransactionAsync(cancellationToken);

    // Wolverine's outgoing envelopes are now written into this transaction rather than sent
    // immediately. This is the manual form of what [Transactional] does for a Marten or EF Core
    // application.
    await context.EnlistInOutboxAsync(new DatabaseEnvelopeTransaction(database, transaction));

    // 1. the application's own state
    await using (NpgsqlCommand command = new(
        "insert into refunds (order_id, amount) values (@order_id, @amount)",
        connection,
        (NpgsqlTransaction) transaction))
    {
        command.Parameters.AddWithValue("order_id", message.OrderId);
        command.Parameters.AddWithValue("amount", message.Amount);
        await command.ExecuteNonQueryAsync(cancellationToken);
    }

    // 2. a message that must not be sent unless the row above survives
    await context.PublishAsync(new SendPaymentReminder(message.OrderId, message.Amount));

    // 3. the trigger, in the same transaction as both, with the commit inside the scope so the
    // scheduler is signalled once the trigger is visible to it
    using (scheduler.EnlistTransaction(transaction))
    {
        await scheduler.ScheduleJob&lt;PaymentReminderJob, PaymentReminder&gt;(
            new PaymentReminder(message.OrderId, message.Amount),
            TimeSpan.FromDays(7),
            new OneOffJobOptions { Group = OrderGroup.For(message.OrderId) },
            cancellationToken);

        await transaction.CommitAsync(cancellationToken);
    }

    // Releases the envelopes the outbox held back. Nothing left the process before the commit.
    await context.FlushOutgoingMessagesAsync();

    Ledger.Record(Events.RefundApprovedInTransaction, message.OrderId);</code></pre>
<p><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/SchedulerEnlistmentExtensions.cs">SchedulerEnlistmentExtensions</a>에서:</p>
<ul>
<li><code>ConfigureStore(o =&gt; o.AcceptEnlistedTransactions = true)</code> 또는 <code>quartz.jobStore.acceptEnlistedTransactions</code>로 켜십시오. 그렇지 않으면 서리를 끕니다.</li>
<li>혼자 주위 <code>TransactionScope</code>는 충분하지 않습니다 : 저장소은 자체 연결을 유지. Npgsql이 지원하지 않는 분산 거래로 홍보를 피합니다.</li>
<li>스케줄러 호출과 같은 범위의 목록; <code>async</code> 헬퍼 내부 설정, 그것은 다시 흐름하지 않습니다.</li>
<li><code>using</code> <strong>블록 내부에 옵니다.</strong> 신호를 분배하십시오. 커밋 전에 처분 된 루프는 아무것도 발견하고, 트리거는 다음 스윕을 기다립니다 (<code>IdleWaitTime</code>).</li>
<li>거래가 짧은 상태로 유지됩니다. 저장소의 잠금은 완료 될 때까지 유지되며, 취득을 차단하고, 불 핸들러와 클러스터 체크 인.</li>
<li>하나의 데이터베이스. 다른 스키마는 벌금; 하나 <code>DbTransaction</code> 두 서버를 스릴 수 없습니다.</li>
</ul>
<p>거래는 6.64.2로 인해 손이 열리고, Wolverine의 <code>[Transactional]</code>은 원시 ADO.NET Postgres 패키지에서 아무것도 가져옵니다 : <code>Wolverine.Postgresql</code> 또는 <code>Wolverine.RDBMS</code>는 <code>IPersistenceFrameProvider</code>를 정의합니다. <code>[Transactional] Handle(T msg, NpgsqlTransaction tx)</code> 일반 <code>PersistMessagesWithPostgresql</code> 컴파일, 다음 "<code>JasperFx</code>은 Npgsql.NpgsqlTransaction의 변수를 해결하지 못했습니다. Marten 또는 EF Core를 사용하면 <code>[Transactional]</code>은 공급자의 세션 또는 <code>DbContext</code>을 공급할 수 있지만, 생성 된 커밋은 핸들러가 반환된 후, 엔리스트먼트 범위가 분해된 후 실행됩니다. 트리거는 다음 스윕을 기다립니다.</p>
<h2 id="what-this-recipe-does-not-do">이 요리법이 수행되지 않는 것</h2>
<ul>
<li><strong>패키지가 아닙니다.</strong> Quartz 및 <code>WolverineFx</code> 및 <code>Quartz.Weasel.PostgreSQL</code>를 스키마에 설치하십시오. 여기에서 배선은 <code>Quartz.NET</code>의 API 호환성 약속에 의해 포함되지 않습니다. Wolverine 7.0 <code>JasperFx</code>의 경우 <code>Quartz.NET</code> 4를 <code>opts.Schedules</code>의 대안 실행 경로로 계획; 그것을 배하는 경우 그것을 선호합니다. Quartz의 발생의 정체성의 측면은 <code>GetOccurrence()</code> (<a href="https://github.com/quartznet/quartznet/issues/4246">#4246</a>)입니다. <a href="https://jasperfx.net/news/recurring-jobs-with-wolverine-and-critterwatch.html">↗ tentatively plans</a></li>
<li>Wolverine의 리더 선거에서 Quartz를 넣지 않습니다. <code>UseClustering()</code>의 지속점은 트리거를 소유합니다. Letting Wolverine의 에이전트는 스케줄러를 시작으로 노드가 스케줄러를 실행하는 것을 결정합니다. <a href="#/quartz-4.x/how-tos/wolverine#letting-wolverine-start-the-scheduler">↗ Wolverine을 시작 스케줄러</a></li>
<li>그것은 in-memory 스케줄링 내구성을하지 않습니다. 재시작은 Wolverine의 in-memries 예약 봉투를 잃는 것과 같이 모든 시동 트리거를 잃습니다.</li>
<li><strong>Wolverine의 스케줄을 대체하지 않습니다.</strong> 지연된 메시지와 사가 타임아웃, <code>opts.Schedules</code> (6.34+)를 위한 <code>ScheduleAsync</code> 및 <code>TimeoutMessage</code>를 사용하여 놓인 실행을 건너뛰는 출판물들을 재발급합니다. 잘못된 정책, 달력, 백필, 우선, 노드 친화성, 1-trigger retry policy, 변경, 실행 또는 실행 기록에 대한 Quartz를 사용하십시오. 두 대시보드가 있습니다: <code>CritterWatch</code>의 Schedule Explorer는 <code>opts.Schedules</code>를 보여줍니다.</li>
</ul>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — 고립에 있는 <code>ScheduleJob&lt;TJob, TInput&gt;</code> 1 강선</li>
<li>재조합 작업 — 라이브 일정을 변경하고 실패한 트리거 복구 <a href="#/quartz-4.x/how-tos/rescheduling-jobs">↗ 작업 일정 변경</a></li>
<li><a href="#/quartz-4.x/how-tos/job-template">작업 템플릿</a> — 작업 클래스에 대한 권장 스켈레톤</li>
<li>Aspire의 Quartz 실행 - 원격 측정, 건강 및 데이터베이스, <code>AppHost</code>에 유선 <a href="#/quartz-4.x/how-tos/aspire">↗ Aspire에서 Quartz 실행하기</a></li>
<li><a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> – Cron 필드와 특수문자 구문</li>
<li><a href="#/quartz-4.x/configuration/reference">설정 레퍼런스</a> — 타입 기반 옵션과 기존 형식의 옵션을 모두 확인합니다.</li>
</ul>
`,
  en: `<p>Since 6.34.0 (<a href="https://github.com/JasperFx/wolverine/pull/4307">JasperFx/wolverine#4307</a>),
<a href="https://wolverinefx.net">Wolverine</a> can publish a message on a cron expression with
<code>opts.Schedules.ScheduleRecurring</code>, parsed by <a href="https://github.com/HangfireIO/Cronos">Cronos</a>. It is a cron
on top of Wolverine's messaging, deliberately not a scheduler. This page covers when to use it, when to use
Quartz, and how to run both.</p>
<p>There is no integration package (no <code>WolverineFx.Quartz</code>, no <code>Quartz.Wolverine</code>); one was
<a href="https://github.com/JasperFx/wolverine/issues/2715">planned for Wolverine 6</a> but has not shipped. This is a
recipe, checked against Wolverine 6.64.2 (tag <a href="https://github.com/JasperFx/wolverine/tree/V6.64.2"><code>V6.64.2</code></a>).
It uses Wolverine's hook for scheduling libraries,
<a href="https://wolverinefx.net/guide/messaging/message-bus.html">"Sending Raw Message Data"</a>, in
<a href="#/quartz-4.x/how-tos/wolverine#deferring-a-serialized-envelope">Deferring a serialized envelope</a>.</p>
<blockquote>
<p><strong>TIP</strong>  A working copy of all of this
<code>src/Quartz.Examples.Wolverine</code> in the
<a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.Wolverine">Quartz.NET repository</a> is
this page as one console application, built with the solution; every C# block below is checked against it
line for line. <code>dotnet run --project src/Quartz.Examples.Wolverine -- --smoke</code> runs all seven parts on the
in-memory store and exits non-zero on failure. The <code>WolverineSmoke</code> build target runs it on every pull
request, on all three operating systems, with no database.</p>
</blockquote>
<h2 id="which-library-should-own-the-schedule">Which library should own the schedule</h2>
<table>
<thead>
<tr>
<th>Use</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td>Wolverine's <code>opts.Schedules</code></td>
<td>publish a message on a cron, skipping whatever the process was down for, and with <code>SkipWhileRunning()</code> an occurrence due while the previous one runs</td>
</tr>
<tr>
<td>a Quartz trigger that publishes</td>
<td>a missed firing needs a <em>decided</em> outcome; the schedule changes while the host runs; some dates are excluded; a past range is backfilled; or an overlapping run must wait, or cancel the one before</td>
</tr>
</tbody></table>
<p>For the first case Wolverine's schedule is three lines in <code>UseWolverine</code>, rides the existing outbox, and
needs no second runtime.</p>
<p>A transport delay applies to one message; a recurrence is a rule that outlives its messages. Other stacks:</p>
<table>
<thead>
<tr>
<th>Stack</th>
<th>Recurring schedules</th>
</tr>
</thead>
<tbody><tr>
<td>Azure Service Bus</td>
<td><a href="https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-sequencing">not supported</a>; scheduling is per message</td>
</tr>
<tr>
<td>Amazon SQS</td>
<td>delay capped at <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-delay-queues.html">15 minutes</a>; EventBridge Scheduler beyond that</td>
</tr>
<tr>
<td>RabbitMQ delayed-message-exchange plugin</td>
<td>seconds to a day or two, one unreplicated table; <a href="https://github.com/rabbitmq/rabbitmq-delayed-message-exchange">unmaintained</a> since Mnesia was removed in RabbitMQ 4.3.0</td>
</tr>
<tr>
<td>NServiceBus</td>
<td>scheduler <a href="https://docs.particular.net/nservicebus/upgrades/7to8/">deprecated</a> in favour of sagas and schedulers such as Hangfire, Quartz and FluentScheduler</td>
</tr>
<tr>
<td>Rebus</td>
<td>none</td>
</tr>
<tr>
<td><a href="https://brightercommand.gitbook.io/paramore-brighter-documentation/scheduler/brighterschedulersupport">Brighter</a></td>
<td>"at this time" and "after this delay"; cron left to the backend, Quartz being one</td>
</tr>
<tr>
<td>MassTransit</td>
<td>a cron parser in its <a href="https://masstransit.io/documentation/patterns/job-consumers">Job Service</a> since 2024; still ships <code>MassTransit.Quartz</code>, which <a href="#/quartz-4.x/packages/quartz-3rd-party-plugins#message-buses">needs Quartz.NET 3.x</a></td>
</tr>
<tr>
<td>Wolverine</td>
<td><code>opts.Schedules</code> since 6.34: a cron deciding <em>when</em> an occurrence is published</td>
</tr>
</tbody></table>
<p><a href="#/quartz-4.x/comparison">Comparison</a> has the full side-by-side, including Hangfire, TickerQ and Coravel.</p>
<h2 id="setting-the-two-up">Setting the two up</h2>
<p>Both are hosted services in one host. Register Wolverine first, so it is running before anything publishes:</p>
<pre data-lang="csharp"><code>builder.UseWolverine(opts =&gt;
{
    // Handlers live in this assembly. Setting it explicitly rather than letting Wolverine walk the
    // stack is what keeps discovery working under a test runner and under a second host in the same
    // process (JasperFx/wolverine#3776, #3778).
    opts.ApplicationAssembly = typeof(OrderPlaced).Assembly;

    // Part 3 sends raw bytes to an endpoint by name, and a name is the whole of what it can address —
    // there is no live message for Wolverine to route on. A local queue keeps that free of a broker.
    opts.PublishMessage&lt;ArchiveOrders&gt;().ToLocalQueue(Part3RawMessageData.EndpointName);

    // Part 7: Wolverine's own recurring schedule, registered here rather than inside AddQuartz because
    // it is Wolverine's. Since 6.34 this is what most of part 1 would otherwise be reaching for.
    Part7WolverineSchedules.Register(opts, options.ExpiryCron);

    if (options.HasDatabase)
    {
        // The outbox, the inbox and the node table part 5's agent needs. Quartz's own tables go in the
        // same database, because part 6's single transaction cannot span two servers.
        opts.PersistMessagesWithPostgresql(options.PostgresConnectionString!);

        // Part 1's job stamps a deduplication id; enforcing it needs a store that deduplicates.
        Part1RecurringPublishing.RequireDeduplication(opts);
    }
});</code></pre>
<p>Wolverine 6 requires <code>WolverineFx.RuntimeCompilation</code>: the core no longer ships Roslyn, and a host in the
default <code>TypeLoadMode.Dynamic</code> throws "no <code>IAssemblyGenerator</code> (Roslyn) is registered" at startup unless
that package is referenced or handlers were pre-generated with <code>codegen write</code>.</p>
<p>Register Quartz as usual; the persistent branch is for the last two sections:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    Part1RecurringPublishing.Register(q, options.ReconciliationCron);
    Part4TunedLatency.Register(q);

    if (options.HasDatabase)
    {
        q.UsePersistentStore(store =&gt;
        {
            store.UsePostgres(options.PostgresConnectionString!);
            store.UseSystemTextJsonSerializer();

            // Weasel creates and migrates Quartz's tables with Wolverine's: at startup, and from
            // db-apply and resources setup. Quartz.Weasel.PostgreSQL; ProvisionSchema() without it.
            store.UseWeaselForPostgres();

            // Part 6 throws without this, rather than silently scheduling outside the caller's
            // transaction.
            store.ConfigureStore(o =&gt; o.AcceptEnlistedTransactions = true);
        });
    }

    // Nothing else: the in-memory store is what a scheduler falls back to, so UseInMemoryStore() would
    // only restate the default.
});</code></pre>
<p><code>UseWeaselForPostgres()</code> hands Quartz's tables to <a href="#/quartz-4.x/packages/weasel">Weasel</a>, the tool Wolverine migrates
its own tables with, so <code>db-apply</code>, <code>db-assert</code> and <code>resources setup</code> cover both. It needs the
<code>Quartz.Weasel.PostgreSQL</code> package. Without it, use <code>ProvisionSchema()</code> and the scripts under
<code>database/migrations/</code>.</p>
<h2 id="wolverine-s-own-schedules">Wolverine's own schedules</h2>
<p>Register it inside <code>UseWolverine</code>; the Quartz scheduler never sees it.</p>
<pre data-lang="csharp"><code>public static void Register(WolverineOptions opts, string cron)
{
    // Cronos' grammar, not Quartz's. The zone is the schedule's own, so a deployment that means
    // "03:15 local" says so here rather than hoping the host agrees — the same decision part 1
    // makes with InTimeZone, and one of the few this feature and a Quartz trigger both let you make.
    CronSchedule schedule = new(cron, TimeZoneInfo.Utc);

    // The factory is handed the occurrence time, which is this feature's answer to reading
    // context.ScheduledFireTimeUtc rather than the clock: the message describes the window the
    // schedule says it is for. Without a name the schedule is named for its message type, and
    // ScheduleRecurring&lt;T&gt;(cron) is the whole registration for a message with a parameterless
    // constructor.
    opts.Schedules.ScheduleRecurring(ScheduleName, schedule, occurrence =&gt; new ExpireUnpaidOrders(occurrence));
}</code></pre>
<p>Since 6.52 (<a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessage.cs"><code>RecurringMessage.cs</code></a>),
a schedule runs on one of two paths:</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>Chosen for</th>
<th>How it runs</th>
</tr>
</thead>
<tbody><tr>
<td>Timer agent</td>
<td>a schedule whose shortest gap over a week is under <code>opts.Schedules.TimerThreshold</code>, 15 minutes by default</td>
<td>one agent per schedule publishes each occurrence when it comes due; no inbox row, no poller</td>
</tr>
<tr>
<td>Scheduled message</td>
<td>every other schedule</td>
<td>one <code>SingularAgent</code> per cluster keeps the <em>next</em> occurrence queued as an ordinary scheduled message, so delivery, durability and replay are Wolverine's</td>
</tr>
</tbody></table>
<ul>
<li><code>UseTimer()</code> and <code>UseScheduledMessages()</code> force a path.</li>
<li>Each occurrence has a deterministic deduplication id, <code>{name}:{occurrenceUtc:O}</code>, so a re-publish after
agent failover collapses at consumption. A manual run's is <code>{name}:manual:{requestedUtc:O}</code>.</li>
<li>On the scheduled-message path with a relational message store, <code>wolverine_recurring_messages</code> records
which schedule owns which pending envelope; the agent checks it is still in the inbox, and a successor
adopts it instead of publishing again.</li>
<li><code>IRecurringScheduleControl</code> pauses, resumes and queries a schedule, and <code>TriggerAsync</code> runs it once now.</li>
</ul>
<p><a href="https://wolverinefx.net/guide/messaging/recurring.html">Documented</a> limits:</p>
<ul>
<li><strong>Nothing faster than every second</strong> (6.61, <code>CronSchedule.MinimumCadence</code>); it was five seconds. A gap
under five seconds, the default <code>ScheduledJobPollingTime</code>, always runs on a timer agent, and
<code>UseScheduledMessages()</code> refuses it. So the smoke run uses <code>*/2 * * * * *</code> here, the cadence of part 1's
Quartz trigger under <code>--smoke</code>.</li>
<li><strong><code>SkipWhileRunning()</code></strong> (6.61) skips an occurrence that comes due while the previous one is still being
handled. It works on the timer path only, where it <em>invokes</em> each occurrence instead of publishing it:
no inbox row, no dead letter queue, and no other subscriber receives it.</li>
<li><strong>Missed occurrences are skipped, never back-filled</strong>, including during a <code>PauseAsync</code> / <code>ResumeAsync</code>
window. On a failover, the scheduled-message path still fires its one pre-scheduled occurrence, while the
timer path loses the occurrences that fall due while the dead node's agent is reassigned. This is the main
difference from a Quartz trigger.</li>
<li><strong>Without a message store</strong> (a startup warning), occurrences in a restart window are lost and there is no
store-backed deduplication. <code>Serverless</code>, <code>ServerlessWithOutbox</code> and <code>MediatorOnly</code> run no agents, so a
host in those modes with a schedule refuses to start.</li>
</ul>
<h2 id="when-the-schedule-still-belongs-in-quartz">When the schedule still belongs in Quartz</h2>
<p>For the cases in the <a href="#/quartz-4.x/how-tos/wolverine#which-library-should-own-the-schedule">table above</a>, use a Quartz job that
publishes. Take <code>IMessageBus</code> in the constructor; Quartz resolves the job in a fresh scope per firing, so a
scoped <code>IMessageBus</code> is right.</p>
<pre data-lang="csharp"><code>public sealed class ReconciliationJob : IJob&lt;ReconciliationWindow&gt;
{
    /// &lt;summary&gt;
    /// The name Wolverine's telemetry knows this schedule by. Not a name registered with
    /// &lt;c&gt;opts.Schedules&lt;/c&gt;: the two would share deduplication ids, metric tags and dead letters.
    /// &lt;/summary&gt;
    public const string ScheduleName = "reconciliation";

    private readonly IMessageBus bus;
    private readonly ILogger&lt;ReconciliationJob&gt; logger;

    public ReconciliationJob(IMessageBus bus, ILogger&lt;ReconciliationJob&gt; logger)
    {
        this.bus = bus;
        this.logger = logger;
    }

    public async ValueTask Execute(
        IJobExecutionContext context,
        ReconciliationWindow input,
        CancellationToken cancellationToken = default)
    {
        // The occurrence this firing serves, not the clock: the same instant on a retry, a late
        // misfire catch-up and a recovery, and the slot on a backfill. The window is the one it names.
        FiringOccurrence occurrence = context.GetOccurrence();
        DateTimeOffset to = occurrence.OccurrenceUtc;

        RunReconciliation message = new(to - input.Length, to);
        await bus.PublishAsync(message, WolverineOccurrence.For(ScheduleName, context, occurrence));

        logger.LogInformation("Published {Message} for the window ending {To:O}", nameof(RunReconciliation), to);
    }
}</code></pre>
<p><code>IJob&lt;TInput&gt;</code> receives the payload as a parameter, not a <code>JobDataMap</code> lookup. Register it with a cron trigger
and <code>UsingInput</code>:</p>
<pre data-lang="csharp"><code>q.ScheduleJob&lt;ReconciliationJob&gt;(trigger =&gt; trigger
    .WithIdentity("reconciliation", "recurring")
    .WithCronSchedule(cron, x =&gt; x
        // The expression is read in this zone, so a deployment that means "03:00 local" says
        // so here rather than hoping the host agrees.
        .InTimeZone(TimeZoneInfo.Utc)
        // What happens when the process was down at 03:00. DoNothing skips to the next
        // firing, which is what part 7's schedule does and all it does; FireAndProceed
        // publishes one catch-up message, which is the choice Wolverine's own schedules do
        // not offer.
        .WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing))
    .UsingInput(new ReconciliationWindow(TimeSpan.FromDays(1))));</code></pre>
<p>Read <code>context.GetOccurrence().OccurrenceUtc</code>, not the clock. It is the occurrence the firing serves, the
same on a retry, a late misfire catch-up and a recovery, and the slot on a backfill
(<a href="#/quartz-4.x/how-tos/backfill#which-occurrence-a-firing-serves">Which occurrence a firing serves</a>).</p>
<h2 id="joining-wolverine-s-schedule-telemetry">Joining Wolverine's schedule telemetry</h2>
<p>Publish with the deduplication id and the two headers Wolverine stamps on its own occurrences, and the
handler side treats the message as one of them. Checked against 6.64.2:</p>
<table>
<thead>
<tr>
<th>Set</th>
<th>Effect on the handler side</th>
</tr>
</thead>
<tbody><tr>
<td><code>DeliveryOptions.DeduplicationId</code>, in the form of <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessage.cs"><code>RecurringMessage.DeduplicationIdFor</code></a></td>
<td>a republish after a retry or a recovery collapses at consumption</td>
</tr>
<tr>
<td>header <code>RecurringMessage.HeaderKey</code> (<code>recurring-schedule</code>) = the name</td>
<td><code>wolverine.schedule.name</code> on the span and <code>schedule.name</code> on the metrics (<a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Envelope.Internals.cs"><code>Envelope.Internals.cs</code></a>); dead letters filter by it with <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Persistence/Durability/DeadLetterManagement/DeadLetterEnvelopeQuery.cs"><code>DeadLetterEnvelopeQuery.Header</code></a></td>
</tr>
<tr>
<td>header <code>RecurringMessage.OccurrenceHeaderKey</code> (<code>recurring-occurrence</code>) = the occurrence, <code>O</code> format</td>
<td><code>wolverine.schedule.occurrence</code> on the span</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>public static DeliveryOptions For(string scheduleName, IJobExecutionContext context, FiringOccurrence occurrence)
{
    // Wolverine internals, not an integration point it documents for other schedulers: re-check
    // the id's form and the two header names on every Wolverine update.
    string at = occurrence.OccurrenceUtc.ToString("O", CultureInfo.InvariantCulture);

    DeliveryOptions options = new()
    {
        DeduplicationId = occurrence.Origin switch
        {
            // RecurringMessage.DeduplicationIdFor's form: a republish collapses at consumption.
            FiringOrigin.Schedule =&gt; $"{scheduleName}:{at}",

            // ManualDeduplicationIdFor's form: a run asked for by TriggerJob is a run of its own.
            FiringOrigin.Manual =&gt; $"{scheduleName}:manual:{at}",

            // A form of its own. The scheduled form would collapse a backfill into the run it
            // repeats; when each backfill started tells two backfills of one slot apart.
            FiringOrigin.Backfill =&gt; $"{scheduleName}:backfill:{at}:{context.ScheduledFireTimeUtc:O}",

            _ =&gt; throw new UnreachableException()
        }
    };

    // wolverine.schedule.name on the handler's span and schedule.name on its metrics, and what
    // DeadLetterEnvelopeQuery.Header filters dead letters by.
    options.Headers[RecurringMessage.HeaderKey] = scheduleName;

    // wolverine.schedule.occurrence on the handler's span.
    options.Headers[RecurringMessage.OccurrenceHeaderKey] = at;

    return options;
}</code></pre>
<p><code>context.GetOccurrence()</code> supplies the occurrence, and its <code>Origin</code> sets the id:</p>
<ul>
<li><code>Schedule</code>, also on a retry, a misfire catch-up and a recovery: <code>{name}:{occurrence:O}</code>, Wolverine's own
form.</li>
<li><code>Manual</code>, a <code>TriggerJob</code> run: <code>{name}:manual:{requested:O}</code>, the form of a <code>TriggerAsync</code> run. It never
collapses into a scheduled run.</li>
<li><code>Backfill</code>: a form of its own. The scheduled form would collapse a backfill into the run it repeats.</li>
</ul>
<p><strong>The handler must enforce the id.</strong> Wolverine adds deduplication by itself only to message types
registered with <code>opts.Schedules</code>
(<a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringDeduplicationPolicy.cs"><code>RecurringDeduplicationPolicy</code></a>).
Mark the handler <code>[Deduplicated]</code>, or name it in a policy, and set <code>MessageDeduplicationMode</code>. On a store
that cannot deduplicate, a deduplicated handler throws at its first message, so the example does this
only with a database:</p>
<pre data-lang="csharp"><code>public static void RequireDeduplication(WolverineOptions opts)
{
    // Wolverine does this by itself only for message types registered with opts.Schedules.
    // [Deduplicated] on the handler says the same. On a store that cannot deduplicate, either form
    // throws at the first message, which is why the in-memory run leaves it off.
    opts.Durability.MessageDeduplicationMode = MessageDeduplicationMode.CompareByHash;
    opts.Policies.RequireDeduplicationId(chain =&gt; chain.MessageType == typeof(RunReconciliation));
}</code></pre>
<ul>
<li><strong>Don't reuse a name registered with <code>opts.Schedules</code>.</strong> The two would share deduplication ids, metric
tags and dead letters.</li>
<li><strong>CritterWatch's <a href="https://critterwatch.jasperfx.net/ui/schedule-explorer">Schedule Explorer</a> does not
list this schedule.</strong> It lists <code>opts.Schedules</code> registrations. The handler's spans and metrics carry the
name all the same.</li>
<li><strong>The firing's trace holds the whole run.</strong> A Quartz firing is a
<a href="#/quartz-4.x/packages/opentelemetry-integration#how-the-spans-are-shaped-into-traces">trace root</a>, so the
publish and the handler land in its trace, as they land under <code>wolverine.recurring.occurrence</code> for a
Wolverine schedule.</li>
<li><strong>These are Wolverine internals</strong>, not an integration point Wolverine documents for other schedulers.
Re-check them on every Wolverine update.</li>
</ul>
<h2 id="scheduling-one-firing-from-a-handler">Scheduling one firing from a handler</h2>
<p>A handler can take <code>IScheduler</code> and schedule a firing in one call. <code>OneOffJobOptions.Group</code> sets the
trigger's group, the correlation axis for one order, saga or tenant:</p>
<pre data-lang="csharp"><code>public static class OrderPlacedHandler
{
    public static async Task Handle(OrderPlaced message, IScheduler scheduler, CancellationToken cancellationToken)
    {
        ScheduledOneOffJob scheduled = await scheduler.ScheduleJob&lt;PaymentReminderJob, PaymentReminder&gt;(
            new PaymentReminder(message.OrderId, message.Amount),
            ExampleOptions.Current.ReminderDelay,
            new OneOffJobOptions { Group = OrderGroup.For(message.OrderId) },
            cancellationToken);

        // The call answers with the trigger's key and the time the store says it will first fire, so
        // "scheduled for" is what will happen rather than what was asked for.
        Ledger.Record(Events.ReminderScheduled, $"{scheduled.TriggerKey} at {scheduled.FirstFireTimeUtc:u}");
    }
}</code></pre>
<p><code>Group</code> names the trigger, not the job: one durable job detail per job type is stored under the
<code>QRTZ_SCHEDULED</code> group, and each call adds a trigger.</p>
<h3 id="cancelling-by-correlation">Cancelling by correlation</h3>
<p>Withdrawing everything for one order is one store operation, with the matcher evaluated in the store:</p>
<pre data-lang="csharp"><code>public static class OrderPaidHandler
{
    public static async Task Handle(OrderPaid message, IScheduler scheduler, CancellationToken cancellationToken)
    {
        // The whole cancellation, in one store operation. The matcher is evaluated where the triggers
        // are, so no key list round-trips through this process and there is no window in which a
        // trigger listed a moment ago fires before it can be removed. What comes back is the keys that
        // were actually withdrawn, which is how the caller learns whether it beat the firing.
        List&lt;TriggerKey&gt; cancelled = await scheduler.UnscheduleJobs(
            GroupMatcher&lt;TriggerKey&gt;.GroupEquals(OrderGroup.For(message.OrderId)),
            cancellationToken);

        Ledger.Record(Events.RemindersCancelled, $"{cancelled.Count} for {message.OrderId}");
    }
}</code></pre>
<p>Azure Service Bus (<code>CancelScheduledMessageAsync</code> with a sequence number), MassTransit
(<code>CancelScheduledMessage</code> with a <code>TokenId</code>) and Hangfire (<code>BackgroundJob.Delete</code> with a job id) cancel one
schedule per call, by a handle you keep. NServiceBus saga timeouts cannot be cancelled; the saga ignores
them on arrival. Quartz's group matchers (<code>GetTriggerKeys</code>, <code>UnscheduleJobs</code>, <code>PauseTriggerGroups</code>,
<code>DeleteJobs</code>) make "everything this tenant owns" a query.</p>
<h2 id="deferring-a-serialized-envelope">Deferring a serialized envelope</h2>
<p>Wolverine's <code>SendRawMessageAsync</code> takes a <code>byte[]</code>. Produce it with
<code>WolverineOptions.DefaultSerializer.WriteMessage(message)</code> and store it as a typed job input:</p>
<pre data-lang="csharp"><code>public static async ValueTask&lt;TriggerKey&gt; ScheduleSend&lt;TMessage&gt;(
    IScheduler scheduler,
    IWolverineRuntime runtime,
    TMessage message,
    TimeSpan delay,
    CancellationToken cancellationToken = default) where TMessage : notnull
{
    // Serialized here, at the moment the decision was made, rather than at fire time.
    DeferredEnvelope envelope = new(
        EndpointName,
        typeof(TMessage).ToMessageTypeName(),
        runtime.Options.DefaultSerializer.WriteMessage(message));

    ScheduledOneOffJob scheduled = await scheduler.ScheduleJob&lt;DeferredEnvelopeJob, DeferredEnvelope&gt;(
        envelope,
        delay,
        new OneOffJobOptions { Group = "deferred-envelopes" },
        cancellationToken);

    return scheduled.TriggerKey;
}</code></pre>
<p>At fire time the job hands the bytes back to Wolverine:</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(
    IJobExecutionContext context,
    DeferredEnvelope input,
    CancellationToken cancellationToken = default)
{
    IDestinationEndpoint endpoint = bus.EndpointFor(input.EndpointName);

    await endpoint.SendRawMessageAsync(input.Data, configure: envelope =&gt;
    {
        // The stored name rather than SetMessageType&lt;T&gt;(): the type this envelope describes is
        // whatever was serialized, which this job has no static knowledge of.
        envelope.MessageType = input.MessageTypeName;

        // Setting Destination is not optional, and Wolverine 6.64.2 does not do it for you.
        // DestinationEndpoint.SendRawMessageAsync assigns Sender but leaves Destination null, and
        // Executor.ExecuteAsync logs both success and failure through envelope.Destination!, so a
        // raw message that is handled perfectly still ends the pipeline with a
        // NullReferenceException out of the logging call. One line here avoids it.
        envelope.Destination = endpoint.Uri;
    });
}</code></pre>
<ul>
<li><code>Envelope.MessageType</code> comes from the stored name, because the job does not know the type statically.
<code>typeof(T).ToMessageTypeName()</code> honours a <code>[MessageIdentity]</code> alias; a raw <code>FullName</code> would not.</li>
<li><strong>Set <code>Envelope.Destination</code> by hand.</strong> In Wolverine 6.64.2, <code>SendRawMessageAsync</code> sets <code>Sender</code> but not
<code>Destination</code>, and <code>Executor.ExecuteAsync</code> logs through <code>envelope.Destination!</code>. Without that line the
message is still delivered, but a <code>NullReferenceException</code> from <code>Executor.ExecuteAsync</code> is logged.</li>
</ul>
<p>Use this when the payload must be fixed at the moment of the decision: stored bytes do not change with later
application state or message-contract changes.</p>
<h2 id="what-the-latency-settings-actually-do">What the latency settings actually do</h2>
<p>Quartz's 30-second <code>IdleWaitTime</code> beside Wolverine's 5-second <code>ScheduledJobPollingTime</code> does not make Quartz
six times slower to deliver a due message:</p>
<ul>
<li><code>QuartzSchedulerThread</code> acquires triggers due within the next <code>IdleWaitTime</code> and waits for the exact
fire time.</li>
<li>Every in-process <code>ScheduleJob</code>, <code>AddTrigger</code>, <code>RescheduleJob</code> or <code>DeleteJob</code> wakes the loop, unless the
trigger is due after the loop's next look, which finds it anyway. A trigger scheduled from a handler
through this process's <code>IScheduler</code> never waits for a sweep.</li>
<li><code>IdleWaitTime</code> bounds only the pickup of work scheduled elsewhere (another node, a recovered trigger) and
the look-ahead of one acquisition. It matters in the <a href="#/quartz-4.x/how-tos/wolverine#sharing-the-outbox-s-transaction">last section</a>.</li>
</ul>
<p>The three settings worth changing in front of a bus:</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt;
{
    // Default 30 s. Only affects how quickly this node notices triggers it did not schedule
    // itself, so it is a clustering setting, not a latency setting.
    options.IdleWaitTime = TimeSpan.FromSeconds(10);

    // Default automatic: the pool on a persistent store, clustered or not, 1 in memory.
    // Must not exceed ThreadPoolOptions.MaxConcurrency, which defaults to 10.
    options.MaxBatchSize = 10;

    // Default TimeSpan.Zero, which batches only triggers already due. This also batches
    // triggers due up to half a second after the first, and fires them that much early.
    options.BatchTriggerAcquisitionFireAheadTimeWindow = TimeSpan.FromMilliseconds(500);
});</code></pre>
<p>With the default window of <code>TimeSpan.Zero</code> a batch takes the triggers already due, or due at the same
instant as the first. Set the window to how early a firing may run. <code>MaxBatchSize</code> must not exceed the
thread pool's <code>MaxConcurrency</code>; <code>IdleWaitTime</code> has a floor of one second.</p>
<h2 id="letting-wolverine-start-the-scheduler">Letting Wolverine start the scheduler</h2>
<p>With <code>AutoStart = false</code> the scheduler is built, initialized and bound, and waits in
<code>SchedulerStatus.Created</code> until something calls <code>Start</code>. Shutdown is unaffected: the hosted service stops
every scheduler it created.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHostedService(hosted =&gt;
{
    hosted.AutoStart = false;
    hosted.WaitForJobsToComplete = true;
});</code></pre>
<p><strong>Without persistence</strong>, Wolverine runs none of your agents: <code>WolverineRuntime.startAgentsAsync</code> begins with
<code>if (Storage is NullMessageStore) { ...; return; }</code>, which starts only Wolverine's own recurring-schedule
agents, so <code>AddSingularAgent&lt;T&gt;()</code> silently never starts. Register an <code>IHostedService</code> after <code>UseWolverine</code>
(hosted services start in registration order):</p>
<pre data-lang="csharp"><code>public sealed class SchedulerStarter : IHostedService
{
    private readonly ISchedulerFactory schedulerFactory;
    private readonly ILogger&lt;SchedulerStarter&gt; logger;

    public SchedulerStarter(ISchedulerFactory schedulerFactory, ILogger&lt;SchedulerStarter&gt; logger)
    {
        this.schedulerFactory = schedulerFactory;
        this.logger = logger;
    }

    public async Task StartAsync(CancellationToken cancellationToken)
    {
        IScheduler scheduler = await schedulerFactory.GetScheduler(cancellationToken);
        await scheduler.Start(cancellationToken);

        logger.LogInformation("Scheduler '{Name}' started after the Wolverine runtime", scheduler.SchedulerName);
        Ledger.Record(Events.SchedulerStartedByWolverine, "IHostedService ordered after UseWolverine");
    }

    // Nothing to do: the Quartz hosted service shuts the scheduler down whether or not it started it.
    public Task StopAsync(CancellationToken cancellationToken) =&gt; Task.CompletedTask;
}</code></pre>
<p><strong>With persistence</strong>, use a <code>SingularAgent</code>, which runs on one node in the cluster:</p>
<pre data-lang="csharp"><code>protected override async Task startAsync(CancellationToken cancellationToken)
{
    started = await schedulerFactory.GetScheduler(cancellationToken);
    await started.Start(cancellationToken);

    logger.LogInformation("Scheduler '{Name}' started on this node by Wolverine", started.SchedulerName);
    Ledger.Record(Events.SchedulerStartedByWolverine, "Wolverine SingularAgent");
}

protected override async Task stopAsync(CancellationToken cancellationToken)
{
    // The scheduler the agent started, not a fresh ISchedulerFactory.GetScheduler(): on host
    // shutdown Wolverine stops its agents after the Quartz hosted service has already shut the
    // scheduler down, and asking the factory for it again throws rather than handing back the
    // shut-down instance. Holding the reference and checking Status keeps the stop quiet.
    if (started is null || started.Status is SchedulerStatus.ShuttingDown or SchedulerStatus.Shutdown)
    {
        return;
    }

    // Standby rather than Shutdown: the agent may be re-assigned to this node later, and a
    // shut-down scheduler cannot be started again in the same container.
    await started.Standby(cancellationToken);
}</code></pre>
<ul>
<li><code>SingularAgent</code> is <em>not</em> leader-pinned: <code>EvaluateAssignmentsAsync</code> picks
<code>serving.FirstOrDefault(x =&gt; !x.IsLeader) ?? serving.FirstOrDefault()</code> from the nodes not warming up,
preferring a non-leader. Wolverine's leader-pinned family is for transport listeners only. For
leader-only, write an <code>IAgentFamily</code> that calls <code>AssignmentGrid.RunOnLeader</code>.</li>
<li>This does not decide which node fires a trigger; a clustered persistent Quartz store does that with its
own lock. It only makes the bus start before the first job can publish.</li>
</ul>
<h2 id="sharing-the-outbox-s-transaction">Sharing the outbox's transaction</h2>
<p>To make a row, a message and a scheduled follow-up commit together, add <code>IScheduler.EnlistTransaction</code> to
Wolverine's outbox. While the returned scope is open, on the current asynchronous flow, the persistent job
store uses the given transaction and connection, so a rollback removes the <code>QRTZ_TRIGGERS</code> row too.</p>
<pre data-lang="csharp"><code>public static async Task Handle(
    ApproveRefund message,
    MessageContext context,
    IWolverineRuntime runtime,
    IScheduler scheduler,
    CancellationToken cancellationToken)
{
    IMessageDatabase database = (IMessageDatabase) runtime.Storage;

    await using NpgsqlConnection connection = new(ExampleOptions.Current.PostgresConnectionString!);
    await connection.OpenAsync(cancellationToken);
    await using DbTransaction transaction = await connection.BeginTransactionAsync(cancellationToken);

    // Wolverine's outgoing envelopes are now written into this transaction rather than sent
    // immediately. This is the manual form of what [Transactional] does for a Marten or EF Core
    // application.
    await context.EnlistInOutboxAsync(new DatabaseEnvelopeTransaction(database, transaction));

    // 1. the application's own state
    await using (NpgsqlCommand command = new(
        "insert into refunds (order_id, amount) values (@order_id, @amount)",
        connection,
        (NpgsqlTransaction) transaction))
    {
        command.Parameters.AddWithValue("order_id", message.OrderId);
        command.Parameters.AddWithValue("amount", message.Amount);
        await command.ExecuteNonQueryAsync(cancellationToken);
    }

    // 2. a message that must not be sent unless the row above survives
    await context.PublishAsync(new SendPaymentReminder(message.OrderId, message.Amount));

    // 3. the trigger, in the same transaction as both, with the commit inside the scope so the
    // scheduler is signalled once the trigger is visible to it
    using (scheduler.EnlistTransaction(transaction))
    {
        await scheduler.ScheduleJob&lt;PaymentReminderJob, PaymentReminder&gt;(
            new PaymentReminder(message.OrderId, message.Amount),
            TimeSpan.FromDays(7),
            new OneOffJobOptions { Group = OrderGroup.For(message.OrderId) },
            cancellationToken);

        await transaction.CommitAsync(cancellationToken);
    }

    // Releases the envelopes the outbox held back. Nothing left the process before the commit.
    await context.FlushOutgoingMessagesAsync();

    Ledger.Record(Events.RefundApprovedInTransaction, message.OrderId);</code></pre>
<p>From <a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/SchedulerEnlistmentExtensions.cs"><code>SchedulerEnlistmentExtensions</code></a>:</p>
<ul>
<li><strong>Turn it on</strong> with <code>ConfigureStore(o =&gt; o.AcceptEnlistedTransactions = true)</code> or
<code>quartz.jobStore.acceptEnlistedTransactions</code>; otherwise enlisting throws.</li>
<li><strong>An ambient <code>TransactionScope</code> alone is not enough</strong>: the store keeps its own connections out of it.
Sharing one connection also avoids promotion to a distributed transaction, which Npgsql does not support.</li>
<li><strong>Enlist in the same scope as the scheduler calls</strong>; set inside an <code>async</code> helper, it does not flow back.</li>
<li><strong>Commit inside the <code>using</code> block.</strong> Disposing signals the loop; disposed before the commit, the loop
finds nothing, and the trigger waits for the next sweep (bounded by <code>IdleWaitTime</code>).</li>
<li><strong>Keep the transaction short.</strong> The store's locks are held until it completes, blocking acquisition, the
misfire handler and cluster check-in.</li>
<li><strong>One database.</strong> Different schemas are fine; one <code>DbTransaction</code> cannot span two servers.</li>
</ul>
<p>The transaction is opened by hand because, as of 6.64.2, Wolverine's <code>[Transactional]</code> gets nothing from the
raw-ADO.NET Postgres package: neither <code>Wolverine.Postgresql</code> nor <code>Wolverine.RDBMS</code> defines an
<code>IPersistenceFrameProvider</code>. <code>[Transactional] Handle(T msg, NpgsqlTransaction tx)</code> with plain
<code>PersistMessagesWithPostgresql</code> compiles, then fails with "JasperFx was unable to resolve a variable of type
Npgsql.NpgsqlTransaction". With Marten or EF Core, <code>[Transactional]</code> can supply the provider's session or
<code>DbContext</code>, but its generated commit runs after the handler returns, after the enlistment scope has disposed;
the trigger then waits for the next sweep.</p>
<h2 id="what-this-recipe-does-not-do">What this recipe does not do</h2>
<ul>
<li><strong>It is not a package.</strong> Install <code>Quartz</code> and <code>WolverineFx</code>, and <code>Quartz.Weasel.PostgreSQL</code> for the schema.
The wiring here is not covered by Quartz.NET's API compatibility promises. For Wolverine 7.0 JasperFx
<a href="https://jasperfx.net/news/recurring-jobs-with-wolverine-and-critterwatch.html">tentatively plans</a>
Quartz.NET 4 as an alternative execution path for <code>opts.Schedules</code>; prefer it if it ships. Quartz's side
of an occurrence's identity is <code>GetOccurrence()</code> (<a href="https://github.com/quartznet/quartznet/issues/4246">#4246</a>).</li>
<li><strong>It does not put Quartz under Wolverine's leader election.</strong> A persistent store with <code>UseClustering()</code>
owns triggers; the agent in <a href="#/quartz-4.x/how-tos/wolverine#letting-wolverine-start-the-scheduler">Letting Wolverine start the scheduler</a>
only decides which node <em>runs a scheduler</em>.</li>
<li><strong>It does not make in-memory scheduling durable.</strong> A restart loses every pending trigger, as it loses
Wolverine's in-memory scheduled envelopes.</li>
<li><strong>It does not replace Wolverine's scheduling.</strong> Use <code>ScheduleAsync</code> and <code>TimeoutMessage</code> for delayed
messages and saga timeouts, and <code>opts.Schedules</code> (6.34+) for recurring publishes that may skip missed
runs. Use Quartz for a misfire policy, a calendar, a backfill, priorities, node affinity, a per-trigger
retry policy, changes while running, or execution history. Both have a dashboard: CritterWatch's Schedule
Explorer shows <code>opts.Schedules</code>.</li>
</ul>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — the <code>ScheduleJob&lt;TJob, TInput&gt;</code> one-liner in isolation</li>
<li><a href="#/quartz-4.x/how-tos/rescheduling-jobs">Rescheduling Jobs</a> — changing a live schedule, and recovering a failed trigger</li>
<li><a href="#/quartz-4.x/how-tos/job-template">Job Template</a> — the recommended skeleton for a job class</li>
<li><a href="#/quartz-4.x/how-tos/aspire">Running Quartz under Aspire</a> — telemetry, health and the database, wired to an AppHost</li>
<li><a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> — the cron field and special-character syntax</li>
<li><a href="#/quartz-4.x/configuration/reference">Configuration Reference</a> — every option, typed and legacy</li>
</ul>
`
})
