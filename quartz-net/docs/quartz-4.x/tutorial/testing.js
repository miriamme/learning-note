// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/testing", {
  ko: `<p>질문에 대한 답을 가장 싼 수준에서 Quartz 코드를 테스트합니다. 스케줄러를 시작하면 2초를 잠그고 카운터가 로컬로 전달되며 CI에서 실패합니다. 더 긴 수면은 더 느립니다. 대부분의 질문은 스케줄러 또는 시계가 필요없는 수준 0과 1에 응답됩니다.</p>
<table>
<thead>
<tr>
<th>레벨</th>
<th>운동이 무엇인지</th>
<th>비용 설명</th>
</tr>
</thead>
<tbody><tr>
<td><strong>0</strong></td>
<td>일정 arithmetic -이 불일 때?</td>
<td>microseconds, 완전 세분화</td>
</tr>
<tr>
<td><strong>1</strong></td>
<td>빌드를 할 컨텍스트에 대해 하나의 작업의 <code>Execute</code></td>
<td>microseconds, 완전 세분화</td>
</tr>
<tr>
<td><strong>2</strong></td>
<td>실제 in-memory 스케줄러</td>
<td>밀리 초를 설명하고, 완료 신호를 필요로합니다.</td>
</tr>
<tr>
<td><strong>3</strong></td>
<td>전체 호스트 또는 실제 데이터베이스</td>
<td>수 분</td>
</tr>
</tbody></table>
<h2 id="level-0-schedules-with-no-scheduler">레벨 0 : 스케줄러가없는 일정</h2>
<p>트리거는 시작 시간에서 실행 시간의 순서로 순수한 기능입니다. 직접 호출하십시오. 가짜 시계는 여기에 완전히 작동하며 대부분의 일정 버그가 있습니다.</p>
<pre data-lang="csharp"><code>[Test]
public void CronScheduleSkipsWeekends()
{
    FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 6, 0, 0, 0, TimeSpan.Zero)); // a Friday

    ITrigger trigger = TriggerBuilder.Create(clock)
        .WithIdentity("weekdays")
        .StartAt(clock.GetUtcNow())
        .WithCronSchedule("0 0 9 ? * MON-FRI", x =&gt; x.InTimeZone(TimeZoneInfo.Utc))
        .Build();

    List&lt;DateTimeOffset&gt; fires = TriggerFireTimes.Compute(trigger, calendar: null, numberOfTimes: 3);

    fires[0].Should().Be(new DateTimeOffset(2026, 3, 6, 9, 0, 0, TimeSpan.Zero));
    fires[1].Should().Be(new DateTimeOffset(2026, 3, 9, 9, 0, 0, TimeSpan.Zero));  // Monday
    fires[2].Should().Be(new DateTimeOffset(2026, 3, 10, 9, 0, 0, TimeSpan.Zero));
}</code></pre>
<p><code>TriggerFireTimes</code>은 <code>Quartz.Extensibility</code>에 살고 있으며 3 명의 회원이 있습니다.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>Compute(trigger, calendar, numberOfTimes)</code></td>
<td>다음 n 실행 시간</td>
</tr>
<tr>
<td><code>ComputeBetween(trigger, calendar, from, to)</code></td>
<td>창에서 모든 실행 시간</td>
</tr>
<tr>
<td><code>ComputeEndTimeForCount(trigger, calendar, numberOfTimes)</code></td>
<td><code>EndAt</code>을 설명합니다. 즉 n을 뽑을 수 있습니다.</td>
</tr>
</tbody></table>
<ul>
<li>각 <code>ITrigger</code> 오버로드와 <code>IOperableTrigger</code> 하나가 있습니다. <code>ITrigger</code> 양식은 당신을 위해 캐스팅하고 <code>ArgumentException</code>를 던지고 고급 할 수없는 자신의 트리거의 유형에 대해 이름을 던집니다.</li>
<li>그들은 트리거를 곱하고 그 자체를 전합니다. <code>ComputeFirstFireTimeUtc</code>을 먼저 호출하지 않고, 트리거를 통과하지 않습니다.</li>
<li>단일 단계의 경우, <code>ITrigger.GetFireTimeAfter(DateTimeOffset?)</code>는 일정에서 계산, 저장 상태에서, 그래서 그것은 결코 예정되지 않은 트리거에 작동.</li>
<li>트리거를 위해 이미 예정된, <code>scheduler.GetUpcomingFireTimes(triggerKey, count)</code>는 당신을 위해 그것의 달력을 읽습니다. 다가오는 불 시간을 보십시오. <a href="#/quartz-4.x/tutorial/more-about-triggers#upcoming-fire-times">↗ 다가오는 실행 시간</a></li>
</ul>
<blockquote class="warn">
<p>인수가 기본적으로 <code>TriggerBuilder.Create()</code>을 잃는 것은 <code>FakeTimeProvider</code>를 붙들고 테스트 내부의 벽 시계에 시작 시간을 기본으로 합니다. 시계를 통과 — <code>TriggerBuilder.Create(clock)</code> — 그리고 <code>StartAt</code>를 명시적으로 설정합니다. TimeProvider를 참조하십시오. <a href="#/quartz-4.x/tutorial/time-and-timeprovider#the-trap-triggers-built-outside-the-container">↗ 함정 : 컨테이너 밖에 내장 된 트리거</a></p>
<p>내장 트리거는 시계를 유지, 그래서 나중에 "지금"그것은 읽습니다 (<code>ComputeFirstFireTimeUtc</code>의 cron 트리거의 과거 디프 클램프, 그리고 <code>UpdateAfterMisfire</code>의 모든 기계에서, 그것에서 온다.</p>
</blockquote>
<p>캘린더는 같은 방법을 테스트합니다. <code>ICalendar.IsTimeIncluded(when)</code>은 아무것도 필요하지만 달력.</p>
<h3 id="crossing-a-daylight-saving-transition">일광 절약 전환을 교차하는 설명</h3>
<p>2 일 동안 일정을 테스트하려면 현지 시계는 모노토닉이 아닙니다. 전환 전에 하루 가짜 시계를 설정하고 실제 시간대에 트리거를 넣어 창을 계산합니다. 스케줄러 및 대기 없음.</p>
<pre data-lang="csharp"><code>[Test]
public void DailyCronKeepsItsLocalTimeAcrossSpringForward()
{
    // Europe/Helsinki springs forward at 03:00 local on 2026-03-29
    TimeZoneInfo helsinki = TimeZoneInfo.FindSystemTimeZoneById("Europe/Helsinki");
    FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 27, 0, 0, 0, TimeSpan.Zero));

    ITrigger trigger = TriggerBuilder.Create(clock)
        .WithIdentity("nightly")
        .StartAt(clock.GetUtcNow())
        .WithCronSchedule("0 30 2 * * ?", x =&gt; x.InTimeZone(helsinki))
        .Build();

    List&lt;DateTimeOffset&gt; fires = TriggerFireTimes.ComputeBetween(
        trigger,
        calendar: null,
        from: new DateTimeOffset(2026, 3, 27, 0, 0, 0, TimeSpan.Zero),
        to: new DateTimeOffset(2026, 3, 31, 0, 0, 0, TimeSpan.Zero));

    // 02:30 local every day: +02:00 before the transition, +03:00 after it
    fires.Select(fire =&gt; TimeZoneInfo.ConvertTime(fire, helsinki).TimeOfDay)
        .Should().AllBeEquivalentTo(new TimeSpan(2, 30, 0),
            "a cron trigger keeps its local wall-clock time, so the UTC instant moves instead");
}</code></pre>
<p>이 세 가지 사례를 테스트하십시오.</p>
<ul>
<li>존재하지 않는 시간, 시간 봄에 대 한 건너 뛰기: <code>0 30 3 * * ?</code> 위 영역. 즉시 트리거 픽업에 대한 알림. 2026-03-29에서 시계가 점프 할 때, 01 / 04의 실행를 일정하게하는 것은 오프셋의 03 : 30에.</li>
<li>두 번 발생 한 시간, 시간의 가을 뒤 반복. 창에서 실행의 수에 대한 지원: 하나 또는 두.</li>
<li><strong>경계선의 간격 일정.</strong> Interval 트리거는 기본값에 의해 재발된 시간을 조사합니다, 그래서 02:30에 불이 켜지는 24 시간 <code>SimpleTrigger</code>는 03:30 국부적으로 후에. <code>PreserveHourOfDayAcrossDaylightSavings()</code>를 호출하지 않는 한 1 일 <code>CalendarIntervalTrigger</code>는 02:30을 유지. 시험은 두 가지 일정이 표시됩니다.</li>
</ul>
<p>.NET 6부터 <code>TimeZoneInfo.FindSystemTimeZoneById("Europe/Helsinki")</code>는 Windows에서도 <code>IANA</code> ID를 인식합니다. 인식하지 못하는 환경에서는 <a href="#/quartz-4.x/packages/timezoneconverter-integration"><code>Quartz.Plugins.TimeZoneConverter</code></a>를 사용하세요.</p>
<h2 id="level-1-one-job-one-context">1 단계 일, 한 개의 컨텍스트</h2>
<p><code>Execute</code>은 <code>IJobExecutionContext</code>가 걸립니다. <code>JobExecutionContextBuilder</code>에서 <code>Quartz.Extensibility</code>로 하나씩 빌드하고, 작업을 호출합니다.</p>
<pre data-lang="csharp"><code>IJobDetail detail = JobBuilder.Create&lt;ImportJob&gt;()
    .WithIdentity("import", "sync")
    .UsingJobData("source", "orders")
    .Build();

ImportJob job = new(importer);
using JobExecutionContextImpl context = JobExecutionContextBuilder.For(job)
    .WithJob(detail)
    .FiredAt(new DateTimeOffset(2026, 3, 6, 9, 0, 0, TimeSpan.Zero))
    .Build();

await job.Execute(context, context.CancellationToken);</code></pre>
<p>그런 다음 작업에 대한 경고 : <code>importer.LastSource.Should().Be("orders")</code>.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>설정</th>
<th>왼쪽으로</th>
</tr>
</thead>
<tbody><tr>
<td><code>For(job)</code></td>
<td><code>Execute</code>이 실행되는 인스턴스</td>
<td>*필수</td>
</tr>
<tr>
<td><code>WithJob(detail)</code></td>
<td><code>context.JobDetail</code>과 그 작업 데이터</td>
<td>작업 유형의 작업 세부 사항</td>
</tr>
<tr>
<td><code>WithTrigger(trigger)</code></td>
<td><code>context.Trigger</code>, 즉 작업 데이터가 <code>MergedJobDataMap</code>에서 승리합니다.</td>
<td>한 번 실행을 뿜는 트리거</td>
</tr>
<tr>
<td><code>FiredAt(fireTime, scheduledFireTime)</code></td>
<td><code>FireTimeUtc</code>과 <code>ScheduledFireTimeUtc</code></td>
<td>지금, 시간에</td>
</tr>
<tr>
<td><code>WithInput(input)</code></td>
<td><code>IJob&lt;TInput&gt;</code>이 왼손이고 <code>GetInput&lt;T&gt;()</code>가 읽는 것</td>
<td>입력이 없습니다.</td>
</tr>
<tr>
<td><code>WithScheduler(scheduler)</code></td>
<td><code>context.Scheduler</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>Recovering()</code></td>
<td><code>Recovering</code>, <code>RecoveringTriggerKey</code>를 트리거의 키로</td>
<td>복구하지 않습니다.</td>
</tr>
<tr>
<td><code>WithRetryAttempt(n)</code></td>
<td><code>RetryAttempt</code></td>
<td>트리거의 자체를 설명합니다. <code>0</code>.</td>
</tr>
<tr>
<td><code>WithRefireCount(n)</code></td>
<td><code>RefireCount</code></td>
<td><code>0</code></td>
</tr>
<tr>
<td><code>WithCalendar(calendar)</code></td>
<td><code>Calendar</code>을 설명합니다. <code>NextFireTimeUtc</code>는 제외되는 것을 건너 뛸 수 있습니다.</td>
<td>캘린더가 없습니다.</td>
</tr>
<tr>
<td><code>WithCancellation(token)</code></td>
<td><code>context.CancellationToken</code>을 취소하는 토큰</td>
<td>중단에 의해서만 취소됩니다.</td>
</tr>
<tr>
<td><code>WithTimeProvider(clock)</code></td>
<td>"지금", 시계 <code>JobRunTime</code>을 측정합니다.</td>
<td><code>TimeProvider.System</code></td>
</tr>
</tbody></table>
<ul>
<li>트리거는 복사, 작업 저장소 복사 트리거 그것은 실행을 복사, 그래서 당신이 통과 한 것은 변하지 않습니다.</li>
<li><code>NextFireTimeUtc</code>은 트리거의 일정을 제공합니다. 작업 저장소가 보고됩니다.</li>
<li><code>context.Scheduler</code>은 <code>null</code>입니다. 작업이 사용했을 때 스케줄러를 넣으십시오.</li>
<li>빌더는 시계의 스케줄러를 묻지 않습니다. <code>WithTimeProvider</code> 시계를 통과하십시오.</li>
<li><code>JobRunTime</code>은 <code>Build()</code>에서 계산합니다. <code>FakeTimeProvider</code>에서 미리 정확히 무엇을 했는지 확인하십시오.</li>
<li><code>context.CancellationToken</code>을 <code>Execute</code>로 전달하여 스케줄러가 수행되므로 작업은 <code>WithCancellation</code>의 토큰을 취소합니다.</li>
<li>컨텍스트를 처리: 작업이 토큰을 읽으면 취소 소스를 소유합니다.</li>
</ul>
<h3 id="a-recovering-job">재난 작업 설명</h3>
<p>요청 복구가 충돌 후 다시 실행되는 작업, <code>context.Recovering</code> 세트. <code>Recovering()</code>는 실행를 구축:</p>
<pre data-lang="csharp"><code>public sealed class ResumableImportJob(ICheckpointedImporter importer) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // A recovered firing resumes where the interrupted one stopped; any other starts over.
        long from = context.Recovering ? await importer.LastCheckpoint(cancellationToken) : 0;
        await importer.ImportFrom(from, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>IJobDetail detail = JobBuilder.Create&lt;ResumableImportJob&gt;()
    .RequestRecovery()
    .Build();

ResumableImportJob job = new(importer);
using JobExecutionContextImpl context = JobExecutionContextBuilder.For(job)
    .WithJob(detail)
    .Recovering()
    .Build();

await job.Execute(context, context.CancellationToken);</code></pre>
<p>그런 다음 가짜가 반환된 체크 포인트에서 가져온 작업이 증명합니다.</p>
<h3 id="the-last-attempt">마지막 시도</h3>
<p>마지막으로 시도는 <code>RetryAttempt</code>이 정책 <code>MaxAttempts</code> 인 것을 한 것입니다. <code>DeliveryJob</code>는 유형의 정책이 적용됩니다.</p>
<pre data-lang="csharp"><code>[RetryPolicy(3, "00:05:00")]
public sealed class DeliveryJob(IOutbox outbox) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await outbox.Deliver(cancellationToken);
        }
        catch (HttpRequestException) when (IsLastAttempt(context))
        {
            await outbox.DeadLetter(cancellationToken);
            throw;
        }
    }

    // No retry follows the last attempt: the policy's attempts are spent, or there is no policy.
    private static bool IsLastAttempt(IJobExecutionContext context)
        =&gt; context.RetryPolicy is not { } policy || context.RetryAttempt &gt;= policy.MaxAttempts;
}</code></pre>
<pre data-lang="csharp"><code>DeliveryJob job = new(outbox);
using JobExecutionContextImpl context = JobExecutionContextBuilder.For(job)
    .WithRetryAttempt(3)
    .Build();

Func&lt;Task&gt; deliver = async () =&gt; await job.Execute(context, context.CancellationToken);</code></pre>
<p>가짜 아웃 박스 던지고, assert <code>await deliver.Should().ThrowAsync&lt;HttpRequestException&gt;()</code> 및 그 메시지가 죽은 - lettered. <code>WithRetryAttempt(2)</code>에서 그것은 아니었다. 무슨 일을 볼 수 있습니다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#what-the-job-sees">↗ 작업이 보는 것</a></p>
<h3 id="keeping-jobs-testable">시험할 수 있는 작업 유지</h3>
<ul>
<li>생성기를 통해 의존성을 주사합니다. 자체 <code>HttpClient</code>을 생성하는 작업은 네트워크없이 테스트 할 수 없습니다.</li>
<li><code>MergedJobDataMap</code>에서 입력을 읽거나, 작업 공장 설정 속성을 하자. 테스트가 데이터로 공급하는 방법.</li>
<li><strong>취소 토큰을 전달합니다.</strong> <code>Execute(context, cancellationToken)</code>의 매개 변수이므로 <code>CA2016</code>가 떨어지는 작업을 시작합니다. 그런 작업은 취소를 위해 테스트 할 수 없습니다.</li>
</ul>
<h3 id="jobs-the-container-builds">컨테이너 구축 작업</h3>
<p>작업이 건설자 의존도를 취하면 스케줄러가 해결됩니다. 작업 공장은 <code>TriggerFiredBundle</code>을 작업 저장소 손을 잡고 스케줄러를 구축하므로 다음과 같은 작업을 수행합니다.</p>
<pre data-lang="csharp"><code>ServiceCollection services = new();
services.AddSingleton&lt;IImporter, FakeImporter&gt;();
services.AddTransient&lt;ImportJob&gt;();
ServiceProvider provider = services.BuildServiceProvider();

DateTimeOffset firedAt = new(2026, 3, 6, 9, 0, 0, TimeSpan.Zero);
TriggerFiredBundle bundle = new()
{
    JobDetail = detail,
    Trigger = (IOperableTrigger) TriggerBuilder.Create().ForJob(detail).StartAt(firedAt).Build(),
    Recovering = false,
    FireTimeUtc = firedAt,
    ScheduledFireTimeUtc = firedAt,
    PreviousFireTimeUtc = null,
    NextFireTimeUtc = null,
};

MicrosoftDependencyInjectionJobFactory factory = new(provider);
JobScope scope = await factory.CreateJob(bundle, scheduler);
try
{
    using JobExecutionContextImpl context = JobExecutionContextBuilder.For(scope.Job)
        .WithJob(detail)
        .FiredAt(firedAt)
        .Build();

    await scope.Job.Execute(context, CancellationToken.None);
}
finally
{
    await factory.ReturnJob(scope);
}</code></pre>
<p><code>TriggerFiredBundle</code>은 필수 입력 기록입니다: 3개의 무효 회원을 위한 <code>null</code>를 명시적으로 쓰십시오.</p>
<p>이 테스트는 범위 생성, 속성 주입, <code>ConfigureJobScope</code> 훅 등 인스턴스 생성 전 과정을 다룹니다. 실행마다 사용하는 <code>AsyncLocal</code>도 여기서 검사하세요. 훅이 동기식이므로 설정한 값이 <code>Execute</code>까지 전달되며 이 테스트로 확인할 수 있습니다.</p>
<blockquote class="warn">
<p>4.x에서 변경되는 경고 스케줄러 컨텍스트는 더 이상 속성에 병합되지 않고, <code>context.MergedJobDataMap</code>로 더 이상 병합되지 않습니다. 이제 <code>context.Scheduler.Context</code>에서 스케줄러 전체 값을 읽는 작업.</p>
</blockquote>
<h2 id="level-2-a-real-in-memory-scheduler">Level 2 : 실제 in-memory 스케줄러</h2>
<p>배선을 테스트하기 위해 (아트리아는 일을 도달, 리스너 vetoes, <code>[DisallowConcurrentExecution]</code> 작품), 메모리에서 실제 스케줄러를 실행:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .ConfigureScheduler(o =&gt; o.InstanceName = $"test-{Guid.NewGuid():N}"))
    .Build();

IScheduler scheduler = await factory.GetScheduler();
await scheduler.Start();</code></pre>
<p>테스트에서 <code>BuildScheduler()</code>을 사용하지 않고 공장을 보유하십시오. 일정을 제거하고 컨테이너를 해제합니다.</p>
<h3 id="signal-completion-never-sleep">신호 완료 결코 잠을</h3>
<p>작업은 테스트가 완료되면 알려줍니다. 리스너 <code>TaskCompletionSource</code>을 사용하십시오. <code>IJobListener</code>는 모든 회원을위한 기본 구현이 있으므로 필요한 것을 작성하십시오.</p>
<pre data-lang="csharp"><code>internal sealed class CompletionListener : IJobListener
{
    private readonly TaskCompletionSource&lt;JobExecutionException?&gt; completed =
        new(TaskCreationOptions.RunContinuationsAsynchronously);

    public Task&lt;JobExecutionException?&gt; Completed =&gt; completed.Task;

    public ValueTask JobWasExecuted(
        IJobExecutionContext context,
        JobExecutionException? jobException,
        CancellationToken cancellationToken = default)
    {
        completed.TrySetResult(jobException);
        return default;
    }
}</code></pre>
<pre data-lang="csharp"><code>CompletionListener listener = new();
scheduler.ListenerManager.AddJobListener(listener);

await scheduler.ScheduleJob(detail, trigger);

JobExecutionException? failure = await listener.Completed.WaitAsync(TimeSpan.FromSeconds(30));
failure.Should().BeNull();</code></pre>
<ul>
<li><code>RunContinuationsAsynchronously</code>. continuation가 스케줄러의 실에 실행하지 않고, 알림 내부, 그리고 그 다음 스케줄러를 막는 테스트.</li>
<li>관대 한 마감일, 타이밍 assertion 절대. Thirty 초는 "그러나 여전히 대기, 뭔가 깨어있는 경우"작업은 30 초 걸립니다.</li>
<li>모든 일을 듣지 않는 리스너.</li>
<li><code>IJobListener.Name</code> 기본값은 type의 이름입니다. 1개의 스케줄러로 등록된 동일한 유형의 두 번째 인스턴스는 첫번째를 대체합니다. x2를 두번 등록하려면 override <code>Name</code>를 초과합니다.</li>
<li>같은 방식으로 <code>ITriggerListener</code>와 <code>ISchedulerListener</code>도 구현할 수 있습니다. <code>ITriggerListener</code>의 <code>VetoJobExecution</code>은 기본적으로 아무 실행도 거부하지 않습니다.</li>
</ul>
<blockquote class="warn">
<p>4.x <code>JobListenerSupport</code>, <code>TriggerListenerSupport</code> 및 <code>SchedulerListenerSupport</code>에 변경된 경고는 사라집니다. 인터페이스는 기본적으로 구현이 있으므로 인터페이스를 직접 구현합니다. 배송된 리스너명은 <code>Quartz.Listeners</code>, 복수입니다.</p>
</blockquote>
<h3 id="asserting-on-the-outcome">outcome에 대한 애정</h3>
<pre data-lang="csharp"><code>// what state did the trigger end in?
PagedResult&lt;TriggerHeader&gt; triggers = await scheduler.QueryTriggersInError();
triggers.Items.Should().BeEmpty();

// what is running right now?
PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances();

// what did the job produce?
context.Result.Should().Be(42);</code></pre>
<p>쿼리 페이지: <code>Take</code> 기본 250, 그래서 큰 결과 설정에 assertion <code>Take = PagedQuery.All</code> 또는 루프. Querying 작업과 트리거를 참조하십시오. <a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers#paging">↗ Paging</a></p>
<blockquote class="warn">
<p>4.x <code>GetCurrentlyExecutingJobs()</code>에 변경된 경고는 사라집니다. <code>QueryFireInstances()</code>는 클러스터를 가로지르는 뒤, 노드에 응답하지 않는 한, 그 목록이 나타납니다.</p>
</blockquote>
<h3 id="controlling-time">제어 시간</h3>
<p><code>FakeTimeProvider</code>, 스케줄러가 가짜 시계를 준수하고 기다립니다.</p>
<pre data-lang="csharp"><code>FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 6, 8, 0, 0, TimeSpan.Zero));

await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .UseTimeProvider(clock))
    .Build();</code></pre>
<p>시계를 연습을 깨어. 스케줄링 루프의 대기는 <code>TimeProvider</code>의 타이머이므로 <code>Advance</code>는 불이 발생 한 것을 불이 켜져있는 트리거를 불이 켜집니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create(clock)
    .ForJob(detail)
    .StartAt(clock.GetUtcNow().AddHours(1))
    .Build();

await scheduler.ScheduleJob(detail, trigger);
clock.Advance(TimeSpan.FromHours(1));

JobExecutionException? failure = await listener.Completed.WaitAsync(TimeSpan.FromSeconds(30));</code></pre>
<ul>
<li>작업은 여전히 풀 스레드에서 실행됩니다. 실제 마감 기한으로 완료 신호를 기다립니다. 미리 트리거를 발생시키고, 그것은 일을 실행하지 않습니다. <a href="#/quartz-4.x/tutorial/testing#signal-completion-never-sleep">↗ 신호 완료 결코 잠을</a></li>
<li>불 핸들러의 검사와 <code>TimeProvider</code>의 클러스터 체크 인 수면 너무 <code>Advance</code>는 불 회복과 체크 인을 구동합니다.</li>
<li>단계별 사전 불이 닿는 불이 닿지 않는 불이 닿은 불이 닿을 때, 트리거의 불이 덮여 버리는 불이 흘러나옵니다.</li>
<li>종료는 시계를 기다릴 수 없습니다 : 그것은 모든 대기를 취소합니다.</li>
</ul>
<h3 id="testing-misfire-behaviour">misfire 행동을 테스트합니다</h3>
<p>불빛은 현재 트리거의 예정된 시간을 비교합니다. 그래서 가짜 시계와 작은 문턱은 한 가지를 생성합니다.</p>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder.Create(q =&gt; q
    .UseInMemoryStore(o =&gt; o.MisfireThreshold = TimeSpan.FromMilliseconds(50))
    .UseTimeProvider(clock))</code></pre>
<table>
<thead>
<tr>
<th>저장소</th>
<th><code>MisfireThreshold</code> 기본 설명</th>
<th>최소한</th>
</tr>
</thead>
<tbody><tr>
<td>in-memory</td>
<td>5초 만</td>
<td>1 밀리 초</td>
</tr>
<tr>
<td>ADO</td>
<td>1 분</td>
<td>1 밀리 초</td>
</tr>
</tbody></table>
<p>대기 시간의 스케줄러를 넣어, 실행 시간을 지나서 시계를 이동, 다음 시작: 트리거는 늦게, 잠자는없이.</p>
<h3 id="fault-injection">Fault injection</h3>
<p><code>DelegatingJobStore</code>는 공공, 비 밀봉 및 가상이며,이 목적을 위해:</p>
<pre data-lang="csharp"><code>internal sealed class FlakyJobStore(IJobStore inner) : DelegatingJobStore(inner)
{
    public int AcquireCalls { get; private set; }

    public override ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        AcquireCalls++;
        if (AcquireCalls == 1)
        {
            throw new JobPersistenceException("simulated outage");
        }

        return base.AcquireNextTriggers(request, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder.Create(q =&gt; q
    .UseJobStore(sp =&gt; new FlakyJobStore(ActivatorUtilities.CreateInstance&lt;RAMJobStore&gt;(sp))))</code></pre>
<p>계산, 씰 및 실패 저장소 호출을 테스트 재시험 및 데이터베이스없이 백오프. <code>DelegatingScheduler</code>는 동일한 레이어를한다.</p>
<h2 id="level-3-the-host-and-a-real-database">Level 3 : 호스트 및 실제 데이터베이스</h2>
<h3 id="under-a-host">호스트의 설명입니다</h3>
<p><code>AddQuartz</code> 플러스 <code>AddQuartzHostedService</code> 내부 <code>WebApplicationFactory&lt;TProgram&gt;</code> 연습 구성 바인딩 및 호스팅 서비스 주문 포함 실제 시작 경로:</p>
<pre data-lang="csharp"><code>await using WebApplicationFactory&lt;Program&gt; app = new();
IScheduler scheduler = app.Services.GetRequiredService&lt;IScheduler&gt;();</code></pre>
<ul>
<li><code>QuartzHostedServiceOptions</code>에서 <code>WaitForJobsToComplete = true</code>을 설정하므로 찢어짐은 실행 작업을 경주하지 않습니다.</li>
<li><code>AwaitApplicationStarted</code> 및 <code>StartDelay</code> 변경 작업이 우선되면 자격이됩니다. 테스트에서 명시적으로 설정하십시오.</li>
</ul>
<h3 id="against-a-persistent-store-without-docker">도커없이 지속되는 저장소에 대하여</h3>
<p>테스트 지속 (작업은 재시작, 일 데이터 라운드 스트립을 통해 직렬화, 당신의 트리거의 지속 delegate는 어떤 서버가 필요)를 작성합니다. SQLite 데이터베이스 플러스 <code>ProvisionSchema()</code>는 컨테이너가없는 밀리 초에 실제 ADO 작업 저장소를 제공합니다.</p>
<pre data-lang="csharp"><code>string databasePath = Path.Combine(Path.GetTempPath(), $"quartz-{Guid.NewGuid():N}.db");

await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt;
    {
        q.ConfigureScheduler(options =&gt; options.InstanceName = $"test-{Guid.NewGuid():N}");
        q.UsePersistentStore(store =&gt;
        {
            store.UseSqlite($"Data Source={databasePath}");

            // creates the twelve tables in the empty file; see Creating the schema
            store.ProvisionSchema();
        });
    })
    .Build();</code></pre>
<ul>
<li><code>:memory:</code>이 아닌 파일로 사용하세요. in-memory SQLite 데이터베이스는 연결이 길어지고 저장은 작업 당 하나씩 열리고 작업 사이에 테이블을 멸종시킵니다. 눈물의 파일 삭제.</li>
<li>그것은 당신이 아무 방언 특정하지 않습니다: SQL <code>SqlServerDelegate</code> 방출, 어떻게 Postgres는 색인이 사용되는지, 행을 잠그는 방법.</li>
<li>클러스터링할 수 없습니다: SQLite는 프로세스에 잠금을 해제하고 <code>UseClustering()</code>은 시작에 거부됩니다. <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">↗ 지속 가능한 저장소을 구성하는 설명</a></li>
</ul>
<p>그대는 실제 데이터베이스를 사용합니다.</p>
<h3 id="against-a-real-database">실제 데이터베이스</h3>
<p>SQL (드라이버 delegate, lock 핸들러, 마이그레이션, 인덱스)의 테스트는 엔진이 작성됩니다.</p>
<ul>
<li>Testcontainers를 가진 정착물 당 Provision 하나, 시험 당 아닙니다: SQL 서버 시작은 종류에 있는 각 시험 보다는 더 길게 가지고 갑니다.</li>
<li>출하된 DDL, <code>database/tables/tables_&lt;dialect&gt;.sql</code>에서 스카마를 손으로 막는 사본에서 창조하십시오.</li>
<li>방사형의 배치 분리기 (<code>GO</code>, <code>/</code>, <code>SET TERM</code>)를 처리하는 엔진의 자신의 클라이언트로 그것을 적용하십시오; 전체적인 파일에 일반 <code>ExecuteNonQuery</code>는 아닙니다.</li>
</ul>
<h2 id="isolation-rules">고립 규칙</h2>
<ul>
<li>테스트 당 고유 한 인스턴스 이름. 스케줄러 저장소는 이름에 의해 색인을 표시하고 동일한 이름과 인스턴스 ID가 던지는 두 번째 스케줄러를 바인딩합니다. <code>$"test-{Guid.NewGuid():N}"</code>은 충분합니다.</li>
<li><strong>시험 당 1개의 콘테이너.</strong> <code>QuartzSchedulerBuilder.Build()</code>은 자체 서비스 제공 업체 및 스케줄러 저장소를 만들 수 있으므로 두 개의 빌더는 서로의 스케줄러를 볼 수 없습니다. 병렬 검사는 안전하, 시험은 다른 시험 스케줄러를 볼 수 없습니다.</li>
<li><code>await using</code> 공장. <code>StandaloneSchedulerFactory</code>를 처리하는 것은 스케줄러를 아래로 폐쇄하고 컨테이너를 분배합니다. 누출 된 스케줄러는 실행의 나머지를 위해 실행되는 스케줄링 루프를 유지합니다.</li>
<li><strong>Shutdown(waitForJobsToComplete: true)</strong> 작업이 여전히 실행 될 수 있고 assertions 또는 정리 전에 완료해야 합니다.</li>
</ul>
<p>영구 저장소으로, 국가는 과정을 능가합니다, 그래서 또한:</p>
<ul>
<li><strong>SCHED_NAME은 파티션입니다.</strong> Quartz 테이블에는 모든 저장소 문 필터가 있습니다. 테스트 당 고유 <code>InstanceName</code>는 하나의 데이터베이스 내부 테스트를 격리합니다. 그것은 정착물 당 콘테이너를 적당한 만듭니다.</li>
<li><strong>각 테스트 자체 데이터베이스 파일 또는 정리를하십시오.</strong> 고유의 이름 작품과 공유된 파일이지만 성장; 테스트 당 파일은 SQLite와 간단하고 저렴합니다. 공유 설비의 경우, <code>IScheduler.Clear()</code> 리셋은 스케줄러 이름을 지었다. 작업, 모든 유형의 트리거, 달력, 일시적인 작업 및 트리거 그룹 및 트리거 행을 삭제합니다. 노드의 <code>QRTZ_SCHEDULER_STATE</code> 체크 인 행을 나타낸다. <code>QueryClusterNodes()</code>에서 테스트 asserting은 다른 이름을 사용하지 않는 것이 필요하다.</li>
</ul>
<h2 id="anti-patterns">Anti-patterns</h2>
<ul>
<li>실행를 위해 자. <code>await Task.Delay(2000)</code>은 로드 된 CI 에이전트에 무작위로 실패. 신호.</li>
<li>테스트에 대한 한 스케줄러 공유. 국가 (쉼표, 저장 작업, 리스너)는 다음 테스트로 누출되며 실패는 어느 테스트가 두 번째로 실행됩니다.</li>
<li>벽시 시간에 대응. <code>firedAt.Should().BeCloseTo(expected, 100.Milliseconds())</code>은 느리날에 실패합니다. 실행 시간에 트리거 보상 (level 0), 주문 및 다른 계산에주의하십시오.</li>
<li>Quartz 테스트. Quartz의 자체 테스트 커버 <code>SimpleTrigger</code> 반복 또는 그 그룹을 쉼으로 넣는 것은 그것을 실행. 일정과 작업을 테스트.</li>
</ul>
<p>시계는 Time과 <code>TimeProvider</code>에 덮여 있으며, Host 없이 Scheduler를 구축하는 데 이러한 테스트 사용. <a href="#/quartz-4.x/tutorial/time-and-timeprovider">↗ 시간과 TimeProvider</a> <a href="#/quartz-4.x/tutorial/standalone-scheduler">↗ 호스트 없이 스케줄러 만들기</a></p>
`,
  en: `<p>Test Quartz code at the cheapest level that answers the question. A test that starts a scheduler, sleeps
two seconds and checks a counter passes locally and fails in CI; a longer sleep only makes it slower.
Most questions are answered at levels 0 and 1, which need no scheduler or no clock.</p>
<table>
<thead>
<tr>
<th>Level</th>
<th>What it exercises</th>
<th>Cost</th>
</tr>
</thead>
<tbody><tr>
<td><strong>0</strong></td>
<td>schedule arithmetic — when <em>would</em> this fire?</td>
<td>microseconds, fully deterministic</td>
</tr>
<tr>
<td><strong>1</strong></td>
<td>one job's <code>Execute</code>, against a context you build</td>
<td>microseconds, fully deterministic</td>
</tr>
<tr>
<td><strong>2</strong></td>
<td>a real in-memory scheduler</td>
<td>milliseconds, needs a completion signal</td>
</tr>
<tr>
<td><strong>3</strong></td>
<td>the whole host, or a real database</td>
<td>seconds</td>
</tr>
</tbody></table>
<h2 id="level-0-schedules-with-no-scheduler">Level 0: schedules, with no scheduler</h2>
<p>A trigger is a pure function from a start time to a sequence of fire times; call it directly. A fake
clock works fully here, and most schedule bugs are found here.</p>
<pre data-lang="csharp"><code>[Test]
public void CronScheduleSkipsWeekends()
{
    FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 6, 0, 0, 0, TimeSpan.Zero)); // a Friday

    ITrigger trigger = TriggerBuilder.Create(clock)
        .WithIdentity("weekdays")
        .StartAt(clock.GetUtcNow())
        .WithCronSchedule("0 0 9 ? * MON-FRI", x =&gt; x.InTimeZone(TimeZoneInfo.Utc))
        .Build();

    List&lt;DateTimeOffset&gt; fires = TriggerFireTimes.Compute(trigger, calendar: null, numberOfTimes: 3);

    fires[0].Should().Be(new DateTimeOffset(2026, 3, 6, 9, 0, 0, TimeSpan.Zero));
    fires[1].Should().Be(new DateTimeOffset(2026, 3, 9, 9, 0, 0, TimeSpan.Zero));  // Monday
    fires[2].Should().Be(new DateTimeOffset(2026, 3, 10, 9, 0, 0, TimeSpan.Zero));
}</code></pre>
<p><code>TriggerFireTimes</code> lives in <code>Quartz.Extensibility</code> and has three members:</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>Compute(trigger, calendar, numberOfTimes)</code></td>
<td>the next <em>n</em> fire times</td>
</tr>
<tr>
<td><code>ComputeBetween(trigger, calendar, from, to)</code></td>
<td>every fire time in a window</td>
</tr>
<tr>
<td><code>ComputeEndTimeForCount(trigger, calendar, numberOfTimes)</code></td>
<td>the <code>EndAt</code> that would allow exactly <em>n</em> firings</td>
</tr>
</tbody></table>
<ul>
<li>Each has an <code>ITrigger</code> overload and an <code>IOperableTrigger</code> one. The <code>ITrigger</code> form casts for you, and
throws an <code>ArgumentException</code> naming the type for a trigger of your own that cannot be advanced.</li>
<li>They clone the trigger and prime it themselves: you need not call <code>ComputeFirstFireTimeUtc</code> first, and
the trigger you passed is untouched.</li>
<li>For a single step, <code>ITrigger.GetFireTimeAfter(DateTimeOffset?)</code> computes from the schedule, not from
stored state, so it works on a trigger that was never scheduled.</li>
<li>For a trigger already scheduled, <code>scheduler.GetUpcomingFireTimes(triggerKey, count)</code> reads it and its
calendar for you. See <a href="#/quartz-4.x/tutorial/more-about-triggers#upcoming-fire-times">Upcoming fire times</a>.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>TriggerBuilder.Create()</code> with no argument defaults its start time to the <strong>wall clock</strong>, even inside a
test holding a <code>FakeTimeProvider</code>. Pass the clock — <code>TriggerBuilder.Create(clock)</code> — and set <code>StartAt</code>
explicitly. See <a href="#/quartz-4.x/tutorial/time-and-timeprovider#the-trap-triggers-built-outside-the-container">Time and TimeProvider</a>.</p>
<p>The built trigger keeps the clock, so every later "now" it reads (a cron trigger's past-due clamp in
<code>ComputeFirstFireTimeUtc</code>, and all of <code>UpdateAfterMisfire</code>) comes from it, not from the machine.</p>
</blockquote>
<p>Calendars are testable the same way: <code>ICalendar.IsTimeIncluded(when)</code> needs nothing but the calendar.</p>
<h3 id="crossing-a-daylight-saving-transition">Crossing a daylight-saving transition</h3>
<p>To test what a schedule does on the two days a year the local clock is not monotonic: set the fake clock
a day before a transition, put the trigger in a real time zone, and compute the window. No scheduler and
no waiting.</p>
<pre data-lang="csharp"><code>[Test]
public void DailyCronKeepsItsLocalTimeAcrossSpringForward()
{
    // Europe/Helsinki springs forward at 03:00 local on 2026-03-29
    TimeZoneInfo helsinki = TimeZoneInfo.FindSystemTimeZoneById("Europe/Helsinki");
    FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 27, 0, 0, 0, TimeSpan.Zero));

    ITrigger trigger = TriggerBuilder.Create(clock)
        .WithIdentity("nightly")
        .StartAt(clock.GetUtcNow())
        .WithCronSchedule("0 30 2 * * ?", x =&gt; x.InTimeZone(helsinki))
        .Build();

    List&lt;DateTimeOffset&gt; fires = TriggerFireTimes.ComputeBetween(
        trigger,
        calendar: null,
        from: new DateTimeOffset(2026, 3, 27, 0, 0, 0, TimeSpan.Zero),
        to: new DateTimeOffset(2026, 3, 31, 0, 0, 0, TimeSpan.Zero));

    // 02:30 local every day: +02:00 before the transition, +03:00 after it
    fires.Select(fire =&gt; TimeZoneInfo.ConvertTime(fire, helsinki).TimeOfDay)
        .Should().AllBeEquivalentTo(new TimeSpan(2, 30, 0),
            "a cron trigger keeps its local wall-clock time, so the UTC instant moves instead");
}</code></pre>
<p>Test these three cases the same way:</p>
<ul>
<li><strong>A time that does not exist</strong>, in the hour spring-forward skips: <code>0 30 3 * * ?</code> in the zone above.
Assert on the instant the trigger picks. On 2026-03-29 that schedule fires at 04:00 local, when the
clock jumps, not at 03:30 of either offset.</li>
<li><strong>A time that happens twice</strong>, in the hour fall-back repeats. Assert on the <em>count</em> of firings in the
window: one or two.</li>
<li><strong>An interval schedule across the boundary.</strong> Interval triggers count <em>elapsed time</em> by default, so a
24-hour <code>SimpleTrigger</code> that fired at 02:30 fires at 03:30 local afterwards. So does a one-day
<code>CalendarIntervalTrigger</code>, unless you call <code>PreserveHourOfDayAcrossDaylightSavings()</code>, which keeps
02:30. The test shows which of the two your schedule does.</li>
</ul>
<p><code>TimeZoneInfo.FindSystemTimeZoneById("Europe/Helsinki")</code> resolves IANA ids on Windows too since .NET 6.
Use <a href="#/quartz-4.x/packages/timezoneconverter-integration">Quartz.Plugins.TimeZoneConverter</a> where it still
cannot.</p>
<h2 id="level-1-one-job-one-context">Level 1: one job, one context</h2>
<p>A job's <code>Execute</code> takes an <code>IJobExecutionContext</code>. Build one with <code>JobExecutionContextBuilder</code>, from
<code>Quartz.Extensibility</code>, and call the job:</p>
<pre data-lang="csharp"><code>IJobDetail detail = JobBuilder.Create&lt;ImportJob&gt;()
    .WithIdentity("import", "sync")
    .UsingJobData("source", "orders")
    .Build();

ImportJob job = new(importer);
using JobExecutionContextImpl context = JobExecutionContextBuilder.For(job)
    .WithJob(detail)
    .FiredAt(new DateTimeOffset(2026, 3, 6, 9, 0, 0, TimeSpan.Zero))
    .Build();

await job.Execute(context, context.CancellationToken);</code></pre>
<p>Then assert on what the job did: <code>importer.LastSource.Should().Be("orders")</code>.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Sets</th>
<th>When left out</th>
</tr>
</thead>
<tbody><tr>
<td><code>For(job)</code></td>
<td>the instance whose <code>Execute</code> runs</td>
<td>required</td>
</tr>
<tr>
<td><code>WithJob(detail)</code></td>
<td><code>context.JobDetail</code> and its job data</td>
<td>a job detail of the job's type</td>
</tr>
<tr>
<td><code>WithTrigger(trigger)</code></td>
<td><code>context.Trigger</code>, whose job data wins in <code>MergedJobDataMap</code></td>
<td>a trigger that fires once</td>
</tr>
<tr>
<td><code>FiredAt(fireTime, scheduledFireTime)</code></td>
<td><code>FireTimeUtc</code> and <code>ScheduledFireTimeUtc</code></td>
<td>now, on time</td>
</tr>
<tr>
<td><code>WithInput(input)</code></td>
<td>what an <code>IJob&lt;TInput&gt;</code> is handed and <code>GetInput&lt;T&gt;()</code> reads</td>
<td>no input</td>
</tr>
<tr>
<td><code>WithScheduler(scheduler)</code></td>
<td><code>context.Scheduler</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>Recovering()</code></td>
<td><code>Recovering</code>, and <code>RecoveringTriggerKey</code> as the trigger's key</td>
<td>not recovering</td>
</tr>
<tr>
<td><code>WithRetryAttempt(n)</code></td>
<td><code>RetryAttempt</code></td>
<td>the trigger's own: <code>0</code></td>
</tr>
<tr>
<td><code>WithRefireCount(n)</code></td>
<td><code>RefireCount</code></td>
<td><code>0</code></td>
</tr>
<tr>
<td><code>WithCalendar(calendar)</code></td>
<td><code>Calendar</code>; <code>NextFireTimeUtc</code> skips what it excludes</td>
<td>no calendar</td>
</tr>
<tr>
<td><code>WithCancellation(token)</code></td>
<td>a token that cancels <code>context.CancellationToken</code></td>
<td>cancelled only by an interrupt</td>
</tr>
<tr>
<td><code>WithTimeProvider(clock)</code></td>
<td>"now", and the clock <code>JobRunTime</code> is measured on</td>
<td><code>TimeProvider.System</code></td>
</tr>
</tbody></table>
<ul>
<li>The trigger is copied, as a job store copies the trigger it fires, so the one you pass is unchanged.</li>
<li><code>NextFireTimeUtc</code> is the next time the trigger's schedule gives, as a job store reports it.</li>
<li><code>context.Scheduler</code> is <code>null</code> unless you pass one. Fake the scheduler when the job uses it.</li>
<li>The builder does not ask the scheduler for its clock. Pass the clock with <code>WithTimeProvider</code>.</li>
<li><code>JobRunTime</code> counts from <code>Build()</code>. Under a <code>FakeTimeProvider</code> it advances by exactly what you advance.</li>
<li>Pass <code>context.CancellationToken</code> to <code>Execute</code>, as the scheduler does, so the job sees <code>WithCancellation</code>'s
token cancel.</li>
<li>Dispose the context: it owns a cancellation source once the job reads its token.</li>
</ul>
<h3 id="a-recovering-job">A recovering job</h3>
<p>A job that requests recovery runs again after a crash, with <code>context.Recovering</code> set. <code>Recovering()</code> builds
that firing:</p>
<pre data-lang="csharp"><code>public sealed class ResumableImportJob(ICheckpointedImporter importer) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // A recovered firing resumes where the interrupted one stopped; any other starts over.
        long from = context.Recovering ? await importer.LastCheckpoint(cancellationToken) : 0;
        await importer.ImportFrom(from, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>IJobDetail detail = JobBuilder.Create&lt;ResumableImportJob&gt;()
    .RequestRecovery()
    .Build();

ResumableImportJob job = new(importer);
using JobExecutionContextImpl context = JobExecutionContextBuilder.For(job)
    .WithJob(detail)
    .Recovering()
    .Build();

await job.Execute(context, context.CancellationToken);</code></pre>
<p>Then assert that the job imported from the checkpoint the fake returned.</p>
<h3 id="the-last-attempt">The last attempt</h3>
<p>The last attempt is the one whose <code>RetryAttempt</code> is the policy's <code>MaxAttempts</code>. <code>DeliveryJob</code> takes its
policy from its type:</p>
<pre data-lang="csharp"><code>[RetryPolicy(3, "00:05:00")]
public sealed class DeliveryJob(IOutbox outbox) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await outbox.Deliver(cancellationToken);
        }
        catch (HttpRequestException) when (IsLastAttempt(context))
        {
            await outbox.DeadLetter(cancellationToken);
            throw;
        }
    }

    // No retry follows the last attempt: the policy's attempts are spent, or there is no policy.
    private static bool IsLastAttempt(IJobExecutionContext context)
        =&gt; context.RetryPolicy is not { } policy || context.RetryAttempt &gt;= policy.MaxAttempts;
}</code></pre>
<pre data-lang="csharp"><code>DeliveryJob job = new(outbox);
using JobExecutionContextImpl context = JobExecutionContextBuilder.For(job)
    .WithRetryAttempt(3)
    .Build();

Func&lt;Task&gt; deliver = async () =&gt; await job.Execute(context, context.CancellationToken);</code></pre>
<p>With the fake outbox throwing, assert <code>await deliver.Should().ThrowAsync&lt;HttpRequestException&gt;()</code> and that
the message was dead-lettered. At <code>WithRetryAttempt(2)</code> it was not. See
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#what-the-job-sees">What the job sees</a>.</p>
<h3 id="keeping-jobs-testable">Keeping jobs testable</h3>
<ul>
<li><strong>Inject dependencies through the constructor.</strong> A job that creates its own <code>HttpClient</code> cannot be
tested without a network.</li>
<li><strong>Read inputs from <code>MergedJobDataMap</code></strong>, or let the job factory set properties. Either way the test
supplies them as data.</li>
<li><strong>Forward the cancellation token.</strong> It is a parameter of <code>Execute(context, cancellationToken)</code> so that
<code>CA2016</code> flags a job that drops it; such a job cannot be tested for cancellation.</li>
</ul>
<h3 id="jobs-the-container-builds">Jobs the container builds</h3>
<p>When a job takes constructor dependencies, resolve it the way the scheduler will. A job factory takes the
<code>TriggerFiredBundle</code> a job store hands the scheduler, so build that as well:</p>
<pre data-lang="csharp"><code>ServiceCollection services = new();
services.AddSingleton&lt;IImporter, FakeImporter&gt;();
services.AddTransient&lt;ImportJob&gt;();
ServiceProvider provider = services.BuildServiceProvider();

DateTimeOffset firedAt = new(2026, 3, 6, 9, 0, 0, TimeSpan.Zero);
TriggerFiredBundle bundle = new()
{
    JobDetail = detail,
    Trigger = (IOperableTrigger) TriggerBuilder.Create().ForJob(detail).StartAt(firedAt).Build(),
    Recovering = false,
    FireTimeUtc = firedAt,
    ScheduledFireTimeUtc = firedAt,
    PreviousFireTimeUtc = null,
    NextFireTimeUtc = null,
};

MicrosoftDependencyInjectionJobFactory factory = new(provider);
JobScope scope = await factory.CreateJob(bundle, scheduler);
try
{
    using JobExecutionContextImpl context = JobExecutionContextBuilder.For(scope.Job)
        .WithJob(detail)
        .FiredAt(firedAt)
        .Build();

    await scope.Job.Execute(context, CancellationToken.None);
}
finally
{
    await factory.ReturnJob(scope);
}</code></pre>
<p><code>TriggerFiredBundle</code> is a required-init record: write <code>null</code> for the three nullable members explicitly.</p>
<p>This exercises the whole instantiation path: the scope, property injection, and any
<code>ConfigureJobScope</code> hook. Test a per-firing <code>AsyncLocal</code> here: the hook is synchronous so that values it
sets flow into <code>Execute</code>, and this test proves they do.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
The scheduler context is <strong>no longer</strong> merged into the properties the job factory sets, and no longer
merged into <code>context.MergedJobDataMap</code>. A job that read a scheduler-wide value from either now reads it
from <code>context.Scheduler.Context</code>.</p>
</blockquote>
<h2 id="level-2-a-real-in-memory-scheduler">Level 2: a real in-memory scheduler</h2>
<p>To test the <em>wiring</em> (a trigger reaches a job, a listener vetoes, <code>[DisallowConcurrentExecution]</code>
works), run a real scheduler in memory:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .ConfigureScheduler(o =&gt; o.InstanceName = $"test-{Guid.NewGuid():N}"))
    .Build();

IScheduler scheduler = await factory.GetScheduler();
await scheduler.Start();</code></pre>
<p>In a test, hold the factory rather than using <code>BuildScheduler()</code>: disposing it shuts the scheduler down
and releases its container.</p>
<h3 id="signal-completion-never-sleep">Signal completion; never sleep</h3>
<p><strong>The job tells the test when it is done.</strong> Use a <code>TaskCompletionSource</code> on a listener. <code>IJobListener</code>
has a default implementation for every member, so write only the one you need:</p>
<pre data-lang="csharp"><code>internal sealed class CompletionListener : IJobListener
{
    private readonly TaskCompletionSource&lt;JobExecutionException?&gt; completed =
        new(TaskCreationOptions.RunContinuationsAsynchronously);

    public Task&lt;JobExecutionException?&gt; Completed =&gt; completed.Task;

    public ValueTask JobWasExecuted(
        IJobExecutionContext context,
        JobExecutionException? jobException,
        CancellationToken cancellationToken = default)
    {
        completed.TrySetResult(jobException);
        return default;
    }
}</code></pre>
<pre data-lang="csharp"><code>CompletionListener listener = new();
scheduler.ListenerManager.AddJobListener(listener);

await scheduler.ScheduleJob(detail, trigger);

JobExecutionException? failure = await listener.Completed.WaitAsync(TimeSpan.FromSeconds(30));
failure.Should().BeNull();</code></pre>
<ul>
<li><strong><code>RunContinuationsAsynchronously</code>.</strong> Without it the continuation runs on the scheduler's thread,
inside the notification, and a test that then blocks deadlocks the scheduler.</li>
<li><strong>A generous deadline, never a timing assertion.</strong> Thirty seconds means "if still waiting, something
is broken", not "the job takes thirty seconds".</li>
<li>A listener with no matchers hears every job.</li>
<li><code>IJobListener.Name</code> defaults to the type's name. A second instance of the same type registered with
one scheduler replaces the first; override <code>Name</code> to register both.</li>
<li>The same shape works for <code>ITriggerListener</code> (whose <code>VetoJobExecution</code> defaults to vetoing nothing) and
<code>ISchedulerListener</code>.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
<code>JobListenerSupport</code>, <code>TriggerListenerSupport</code> and <code>SchedulerListenerSupport</code> are gone. The interfaces
have default implementations, so implement the interface directly. The shipped listeners' namespace is
<code>Quartz.Listeners</code>, plural.</p>
</blockquote>
<h3 id="asserting-on-the-outcome">Asserting on the outcome</h3>
<pre data-lang="csharp"><code>// what state did the trigger end in?
PagedResult&lt;TriggerHeader&gt; triggers = await scheduler.QueryTriggersInError();
triggers.Items.Should().BeEmpty();

// what is running right now?
PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances();

// what did the job produce?
context.Result.Should().Be(42);</code></pre>
<p>Queries page: <code>Take</code> defaults to 250, so an assertion on a large result set needs
<code>Take = PagedQuery.All</code> or a loop. See
<a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers#paging">Querying Jobs and Triggers</a>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
<code>GetCurrentlyExecutingJobs()</code> is gone. <code>QueryFireInstances()</code> replaces it and lists firings across the
cluster, not only on the node that answered.</p>
</blockquote>
<h3 id="controlling-time">Controlling time</h3>
<p>With a <code>FakeTimeProvider</code>, the scheduler computes <em>and waits</em> on the fake clock:</p>
<pre data-lang="csharp"><code>FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 6, 8, 0, 0, TimeSpan.Zero));

await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .UseInMemoryStore()
        .UseTimeProvider(clock))
    .Build();</code></pre>
<p><strong>Advancing the clock wakes the scheduler.</strong> The scheduling loop's waits are timers on the
<code>TimeProvider</code>, so <code>Advance</code> fires the ones that came due, and a trigger that came due fires:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create(clock)
    .ForJob(detail)
    .StartAt(clock.GetUtcNow().AddHours(1))
    .Build();

await scheduler.ScheduleJob(detail, trigger);
clock.Advance(TimeSpan.FromHours(1));

JobExecutionException? failure = await listener.Completed.WaitAsync(TimeSpan.FromSeconds(30));</code></pre>
<ul>
<li>The job still runs on a pool thread. Wait for its <a href="#/quartz-4.x/tutorial/testing#signal-completion-never-sleep">completion signal</a>
with a real deadline; the advance makes the trigger due, it does not run the job.</li>
<li>The misfire handler's scan and the cluster check-in sleep on the <code>TimeProvider</code> too, so <code>Advance</code> drives
misfire recovery and check-in.</li>
<li>Advance in steps. A jump past a fire time by more than the misfire threshold is a misfire, which the
trigger's misfire instruction handles, not a replay of every firing in between.</li>
<li>A shutdown never waits for the clock: it cancels every wait.</li>
</ul>
<h3 id="testing-misfire-behaviour">Testing misfire behaviour</h3>
<p>A misfire compares a trigger's scheduled time with now, so a fake clock and a small threshold produce
one:</p>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder.Create(q =&gt; q
    .UseInMemoryStore(o =&gt; o.MisfireThreshold = TimeSpan.FromMilliseconds(50))
    .UseTimeProvider(clock))</code></pre>
<table>
<thead>
<tr>
<th>Store</th>
<th><code>MisfireThreshold</code> default</th>
<th>Minimum</th>
</tr>
</thead>
<tbody><tr>
<td>in-memory</td>
<td>five seconds</td>
<td>one millisecond</td>
</tr>
<tr>
<td>ADO</td>
<td>one minute</td>
<td>one millisecond</td>
</tr>
</tbody></table>
<p>Put the scheduler in standby, move the clock past the fire time, then start it: the trigger is late,
with no sleeping.</p>
<h3 id="fault-injection">Fault injection</h3>
<p><code>DelegatingJobStore</code> is public, non-sealed and virtual throughout, for this purpose:</p>
<pre data-lang="csharp"><code>internal sealed class FlakyJobStore(IJobStore inner) : DelegatingJobStore(inner)
{
    public int AcquireCalls { get; private set; }

    public override ValueTask&lt;List&lt;IOperableTrigger&gt;&gt; AcquireNextTriggers(
        TriggerAcquisitionRequest request,
        CancellationToken cancellationToken = default)
    {
        AcquireCalls++;
        if (AcquireCalls == 1)
        {
            throw new JobPersistenceException("simulated outage");
        }

        return base.AcquireNextTriggers(request, cancellationToken);
    }
}</code></pre>
<pre data-lang="csharp"><code>QuartzSchedulerBuilder.Create(q =&gt; q
    .UseJobStore(sp =&gt; new FlakyJobStore(ActivatorUtilities.CreateInstance&lt;RAMJobStore&gt;(sp))))</code></pre>
<p>Count, stall and fail store calls to test retry and backoff without a database. <code>DelegatingScheduler</code>
does the same one layer up.</p>
<h2 id="level-3-the-host-and-a-real-database">Level 3: the host, and a real database</h2>
<h3 id="under-a-host">Under a host</h3>
<p><code>AddQuartz</code> plus <code>AddQuartzHostedService</code> inside <code>WebApplicationFactory&lt;TProgram&gt;</code> exercises the real
startup path, including configuration binding and hosted-service ordering:</p>
<pre data-lang="csharp"><code>await using WebApplicationFactory&lt;Program&gt; app = new();
IScheduler scheduler = app.Services.GetRequiredService&lt;IScheduler&gt;();</code></pre>
<ul>
<li>Set <code>WaitForJobsToComplete = true</code> on <code>QuartzHostedServiceOptions</code>, so teardown does not race a
running job.</li>
<li><code>AwaitApplicationStarted</code> and <code>StartDelay</code> change <em>when</em> jobs first become eligible; set them
explicitly in tests.</li>
</ul>
<h3 id="against-a-persistent-store-without-docker">Against a persistent store, without Docker</h3>
<p>Testing <em>persistence</em> (a job survives a restart, job data round-trips through the serializer, your
trigger's persistence delegate writes what it reads) needs no server. A <strong>file</strong> SQLite database plus
<code>ProvisionSchema()</code> gives a real ADO job store in milliseconds, with no container:</p>
<pre data-lang="csharp"><code>string databasePath = Path.Combine(Path.GetTempPath(), $"quartz-{Guid.NewGuid():N}.db");

await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =&gt;
    {
        q.ConfigureScheduler(options =&gt; options.InstanceName = $"test-{Guid.NewGuid():N}");
        q.UsePersistentStore(store =&gt;
        {
            store.UseSqlite($"Data Source={databasePath}");

            // creates the twelve tables in the empty file; see Creating the schema
            store.ProvisionSchema();
        });
    })
    .Build();</code></pre>
<ul>
<li>Use a file, not <code>:memory:</code>. An in-memory SQLite database lives as long as its connection, and the
store opens one per operation, so the tables vanish between operations. Delete the file in teardown.</li>
<li>It tells you nothing dialect-specific: the SQL a <code>SqlServerDelegate</code> emits, how Postgres locks a row,
whether an index is used.</li>
<li>It <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">cannot be clustered</a>: SQLite locks in process, and
<code>UseClustering()</code> with it is refused at startup.</li>
</ul>
<p>For those, use a real database.</p>
<h3 id="against-a-real-database">Against a real database</h3>
<p>A test of SQL (a driver delegate, a lock handler, a migration, an index) needs the engine it is written
for.</p>
<ul>
<li>Provision one per fixture with Testcontainers, not per test: starting SQL Server takes longer than
every test in the class.</li>
<li><strong>Create the schema from the shipped DDL</strong>, <code>database/tables/tables_&lt;dialect&gt;.sql</code>, not from a
hand-maintained copy.</li>
<li>Apply it with the engine's own client, which handles the dialect's batch separator (<code>GO</code>, <code>/</code>,
<code>SET TERM</code>); a plain <code>ExecuteNonQuery</code> over the whole file does not.</li>
</ul>
<h2 id="isolation-rules">Isolation rules</h2>
<ul>
<li><strong>A unique instance name per test.</strong> The scheduler repository indexes by name, and binding a second
scheduler with the same name <em>and</em> instance id throws. <code>$"test-{Guid.NewGuid():N}"</code> is enough.</li>
<li><strong>One container per test.</strong> <code>QuartzSchedulerBuilder.Build()</code> creates its own service provider and
scheduler repository, so two builders never see each other's schedulers. Parallel tests are safe, and
a test cannot look up another test's scheduler.</li>
<li><strong><code>await using</code> the factory.</strong> Disposing <code>StandaloneSchedulerFactory</code> shuts the scheduler down and
disposes its container. A leaked scheduler keeps a scheduling loop running for the rest of the run.</li>
<li><strong><code>Shutdown(waitForJobsToComplete: true)</code></strong> when a job may still be running and must finish before
assertions or cleanup.</li>
</ul>
<p>With a persistent store, state outlives the process, so also:</p>
<ul>
<li><strong><code>SCHED_NAME</code> is the partition.</strong> Every Quartz table has it and every store statement filters on it,
so the unique <code>InstanceName</code> per test also isolates tests <em>inside one database</em>. That makes a
container per fixture affordable.</li>
<li><strong>Give each test its own database file, or clean up.</strong> A shared file with unique names works but
grows; a file per test is simpler and cheap with SQLite. For a shared fixture, <code>IScheduler.Clear()</code>
resets that scheduler name: it deletes the jobs, the triggers of every type, the calendars, the paused
job and trigger groups, and the fired-trigger rows. It leaves the node's own <code>QRTZ_SCHEDULER_STATE</code>
check-in row, so a test asserting on <code>QueryClusterNodes()</code> needs a name nothing else has used.</li>
</ul>
<h2 id="anti-patterns">Anti-patterns</h2>
<ul>
<li><strong>Sleeping for a fire.</strong> <code>await Task.Delay(2000)</code> fails at random on a loaded CI agent. Signal.</li>
<li><strong>Sharing one scheduler across tests.</strong> State (a paused group, a stored job, a listener) leaks into
the next test, and the failure appears in whichever test runs second.</li>
<li><strong>Asserting on wall-clock times.</strong> <code>firedAt.Should().BeCloseTo(expected, 100.Milliseconds())</code> fails on
a slow day. Assert on the fire times the trigger <em>computes</em> (level 0), and on order and counts
elsewhere.</li>
<li><strong>Testing Quartz.</strong> Quartz's own tests cover that a <code>SimpleTrigger</code> repeats or that pausing a group
stops it firing. Test your schedule and your job.</li>
</ul>
<p>The clock is covered in <a href="#/quartz-4.x/tutorial/time-and-timeprovider">Time and TimeProvider</a>, and the builder these tests
use in <a href="#/quartz-4.x/tutorial/standalone-scheduler">Building a Scheduler Without a Host</a>.</p>
`
})
