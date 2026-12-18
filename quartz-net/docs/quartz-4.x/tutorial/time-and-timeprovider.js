// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/time-and-timeprovider", {
  ko: `<p>4.x의 모든 부분에서 스케줄러는 다른 서비스와 같이 주사된 한 <code>TimeProvider</code>에서 현재 시간을 읽습니다: 스케줄링 루프, 각 트리거의 불 시간 계산, misfire 핸들러 및 클러스터 체크 인.</p>
<h2 id="systemtime-is-gone"><code>SystemTime</code>이 사라집니다</h2>
<p>3.x는 <code>SystemTime.UtcNow</code>, mutable 정체되는 <code>Func&lt;DateTimeOffset&gt;</code>가 당신에 할당했습니다. 그것은 세계적이었습니다, 그래서 각 원한 가짜 시계가 동시에 달릴 수 없는 2개의 시험.</p>
<p>4.x는 .NET <code>TimeProvider</code>을 per-scheduler 서비스로 사용합니다. 시계는 주사되지 않으며, 할당되지 않으며, 1개의 스케줄러의 가짜 시계는 다른 것에 영향을 미치지 않습니다.</p>
<blockquote>
<p><strong>TIP</strong> <code>DateTime.Now</code>, <code>DateTime.Today</code>, <code>DateTimeOffset.Now</code>, <code>DateTimeOffset.Today</code> 및 임플란트 <code>DateTime</code> → <code>DateTimeOffset</code> 변환은 분석가 Quartz 코베이스에서 금지됩니다. <code>UtcNow</code>은 스케줄러가 묻지 않는 곳에 허용됩니다. 자신의 작업에서 그들을 피하십시오. <code>DateTime.Now</code>을 읽는 일은 가짜 시계에서 테스트 할 수 없습니다.</p>
</blockquote>
<h2 id="setting-the-clock">시계를 설정하는 설명입니다</h2>
<p>하나의 호출, 빌더 중:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UseTimeProvider(myTimeProvider);
});</code></pre>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q.UseTimeProvider(myTimeProvider))
    .BuildScheduler();</code></pre>
<h3 id="precedence">(주)태국</h3>
<p>가장 특정한 첫번째:</p>
<ol>
<li><code>UseTimeProvider(...)</code> 이 스케줄러. 모든 것을 승리.</li>
<li>컨테이너에 등록 된 <code>TimeProvider</code>. 자체의 시계가없는 스케줄러라는 이름으로 애플리케이션의 상속합니다.</li>
<li>레거시 <code>quartz.timeProvider.type</code> 속성 키.</li>
<li><strong><code>TimeProvider.System</code>.</strong></li>
</ol>
<ul>
<li>컨테이너 전체 기본값은 <code>TryAddSingleton</code>로 등록됩니다. 이미 <code>TimeProvider</code> (<code>services.AddSingleton(TimeProvider.System)</code>, 또는 테스트 시계)를 등록하고 모든 스케줄러가 사용합니다.</li>
<li><code>UseTimeProvider</code> 의 이름이 스케줄러는 그 스케줄러의 이름을 키워 시계를 등록합니다. 기본 스케줄러에서 컨테이너의 unkeyed <code>TimeProvider</code>를 대체합니다. 그래서 1 명명 된 스케줄러에 주어진 가짜 시계는 다른 사람을 바꿀 수 없습니다.</li>
</ul>
<h2 id="how-far-the-clock-reaches">얼마나 멀리 시계 도달</h2>
<p>모든 컨테이너는 스케줄러가 스케줄러의 시계를 얻는다.</p>
<table>
<thead>
<tr>
<th>구성 요소</th>
<th>시계를 사용하는 것</th>
</tr>
</thead>
<tbody><tr>
<td><code>QuartzScheduler</code> / 스케줄링 루프</td>
<td>트리거가 발생 여부를 결정, 그것을 기다리고, <code>StartDelayed</code></td>
</tr>
<tr>
<td><code>RAMJobStore</code></td>
<td>실행 시간, 불 검출</td>
</tr>
<tr>
<td>ADO.NET 저장소에</td>
<td>동일, 플러스 재스트 백 오프</td>
</tr>
<tr>
<td><code>IDriverDelegate</code> (via <code>DriverDelegateContext.TimeProvider</code>)</td>
<td>데이터베이스에 쓴 타임스탬프</td>
</tr>
<tr>
<td><code>ILockHandler</code> (via <code>LockHandlerContext.TimeProvider</code>)</td>
<td>잠금 장치 백 오프</td>
</tr>
<tr>
<td><code>MisfireHandler</code></td>
<td>그것의 검사 간격</td>
</tr>
<tr>
<td><code>ClusterManager</code></td>
<td>체크 인 간격 및 실패 양극 탐지</td>
</tr>
</tbody></table>
<p>사용자 정의 작업 저장소, 드라이버 delegate 또는 잠금 핸들러는 <code>TimeProvider</code> 생성기 매개 변수를 복용하여 동일한 시계를 얻을 또는 하나의 상황에 대한 내용을 읽습니다. 스케줄러에 대한 해결은 컴포넌트가 속합니다.</p>
<h2 id="builders-and-the-clock">Builders와 시계</h2>
<p>트리거 빌더만 시계를 갖는다:</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create(TimeProvider? timeProvider = null);
TriggerBuilder.Create&lt;TJob&gt;(TimeProvider? timeProvider = null);</code></pre>
<p>빌더는 시계를 사용합니다:</p>
<ul>
<li><code>StartAt</code>를 호출하지 않을 때 기본 <code>StartTimeUtc</code>로;</li>
<li><code>StartNow()</code>에</li>
<li><code>Build()</code>에서 일정 빌더로 전달되므로 일정은 같은 시계를 사용합니다 (<code>DailyTimeIntervalScheduleBuilder.EndingDailyAfterCount(n)</code>)</li>
<li>트리거에 전달, 유지. <a href="#/quartz-4.x/tutorial/time-and-timeprovider#which-clock-a-trigger-holds">트리거가 붙는 것</a>을 볼 수 있습니다.</li>
</ul>
<p>5개의 스케줄 빌더는 시계가 없습니다. 그들은 모양을 설명합니다 (예 : 09 : 00, 15 분, 제 3 화요일); 한 번의 필요 "지금", 그것은 트리거 빌더에서 그것을 가져옵니다.</p>
<pre data-lang="csharp"><code>CronScheduleBuilder.Create(cronExpression);
SimpleScheduleBuilder.Create();
CalendarIntervalScheduleBuilder.Create();
DailyTimeIntervalScheduleBuilder.Create();
RecurrenceScheduleBuilder.Create(recurrenceRule);</code></pre>
<p><code>DateBuilder</code>에는 2개의 정체되는, 선택 시계를 가지고 가는 둘 다 있습니다:</p>
<pre data-lang="csharp"><code>DateTimeOffset when = DateBuilder.Create(timeProvider).InYear(2027).InMonthOnDay(3, 15).AtHourOfDay(9).Build();
DateTimeOffset local = DateBuilder.CreateInTimeZone(tz, timeProvider).AtHourMinuteAndSecond(9, 30, 0).Build();</code></pre>
<blockquote class="warn">
<p>4.x <code>DateBuilder.NewDate</code> / <code>NewDateInTimeZone</code>에서 변경되는 경고는 이제 <code>Create</code> / <code>CreateInTimeZone</code>이고 <code>CronScheduleBuilder.CronSchedule(...)</code>는 <code>CronScheduleBuilder.Create(...)</code>입니다. 전체 제품군은 <code>Create</code> 공장을 사용합니다. <code>DailyTimeIntervalScheduleBuilder.Create()</code>은 <code>TimeProvider</code> 매개 변수를 잃었다. 트리거 빌더의 시계가 걸립니다. <code>EndingDailyAfterCount</code>는 가짜 시계를 존중합니다.</p>
</blockquote>
<h2 id="the-trap-triggers-built-outside-the-container">함정 : 컨테이너 밖에 내장 된 트리거</h2>
<p>DI 구성의 <code>AddTrigger&lt;TJob&gt;</code> 및 <code>ScheduleJob&lt;T&gt;</code>는 <code>TriggerBuilder.Create&lt;TJob&gt;(serviceProvider.GetService&lt;TimeProvider&gt;())</code>로 빌더를 만들므로 스케줄러의 시계에서 시작되는 트리거 :</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UseTimeProvider(fakeClock);

    // this trigger's implicit start time is the fake clock's now
    q.AddTrigger&lt;ReportJob&gt;(t =&gt; t
        .WithSimpleSchedule(s =&gt; s.WithInterval(TimeSpan.FromHours(1)).RepeatForever()));
});</code></pre>
<p>너 자신을 짓는 트리거는 하지 않습니다:</p>
<pre data-lang="csharp"><code>// StartTimeUtc is the WALL CLOCK, whatever the scheduler's TimeProvider says
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("hourly")
    .WithSimpleSchedule(s =&gt; s.WithInterval(TimeSpan.FromHours(1)).RepeatForever())
    .Build();</code></pre>
<p>이것은 가짜 시 시험에서 가장 일반적인 놀라움입니다 : 스케줄러는 2024-01-01에 있지만 트리거는 실제 현재 시간에 시작합니다. 시계를 통과 :</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create(fakeClock)
    .WithIdentity("hourly")
    .StartAt(fakeClock.GetUtcNow())
    .WithSimpleSchedule(s =&gt; s.WithInterval(TimeSpan.FromHours(1)).RepeatForever())
    .Build();</code></pre>
<p>테스트에서 <code>StartAt</code>을 명시적으로 설정하십시오. 그러면 빌더의 시계는 중요하지 않습니다.</p>
<h2 id="which-clock-a-trigger-holds">트리거가 붙는 것</h2>
<p>트리거는 만들 때 시계를 주어 유지. 나중에 "지금"으로 읽는다 (<code>ComputeFirstFireTimeUtc</code>의 과거에듀 클램프, <code>UpdateAfterMisfire</code>의 모든) 그 시계에서 온다.</p>
<table>
<thead>
<tr>
<th>생성 된 트리거</th>
<th>파악합니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerBuilder.Create(clock)</code></td>
<td><code>clock</code></td>
</tr>
<tr>
<td><code>TriggerBuilder.Create()</code></td>
<td><code>TimeProvider.System</code></td>
</tr>
<tr>
<td>DI 구성의 <code>AddTrigger&lt;TJob&gt;</code> / <code>ScheduleJob&lt;T&gt;</code></td>
<td>스케줄러의 <code>TimeProvider</code></td>
</tr>
<tr>
<td><code>trigger.GetTriggerBuilder().Build()</code></td>
<td><code>trigger</code>이 개최되는 것</td>
</tr>
<tr>
<td><code>new CronTriggerImpl(clock)</code>과 그 siblings</td>
<td><code>clock</code>, 또는 <code>TimeProvider.System</code></td>
</tr>
<tr>
<td>작업 저장소를 다시 읽습니다.</td>
<td>저장소 스케줄러가 실행되는 시계</td>
</tr>
</tbody></table>
<p>마지막 줄을 위해:</p>
<ul>
<li><code>RAMJobStore</code>는 객체를 반환하므로 저장 트리거는 그것을 내장 한 시계를 유지합니다.</li>
<li>ADO.NET 저장소은 모든 읽는에 새로운 트리거를 건설하고 저장소의 시계를 줍니다. 시계 분야가 serialized 때문에 <code>BLOB_TRIGGERS</code>에서 탈선을 포함합니다.</li>
</ul>
<p>저장소은 자신의 시계에 의해 실행을 감지하고 트리거는 자신의 시계에 의해 회복을 방지합니다. 그들은 동일한 시계이어야한다; 그렇지 않으면 <code>FakeTimeProvider</code>의 스케줄러는 오늘 2024의 실행을 복구합니다.</p>
<blockquote class="warn">
<p>시계는 트리거의 공중 표면의 부분이 아닙니다: <code>ITrigger.TimeProvider</code>가 읽거나 할당할 수 없습니다. 트리거가 건설 될 때 설정, 또는 그것을 재료화하는 저장소, 다른 변경 아무것도.</p>
</blockquote>
<h2 id="time-zones-are-a-separate-axis">시간대가 별도의 축입니다</h2>
<p><code>TimeProvider</code>은 즉시 그것이 무엇인지 말한다. <code>TimeZoneInfo</code>는 일정 생활 어디에 같은 즉시 모습 말한다. 그들은 독립적 인: 가짜 시계는 시간 영역을 가짜하지 않습니다.</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create()
    .WithCronSchedule("0 0 9 * * ?", x =&gt; x.InTimeZone(TimeZones.FindById("Europe/Helsinki")))
    .Build();</code></pre>
<table>
<thead>
<tr>
<th><code>TimeZones</code> 회원</th>
<th>역할</th>
</tr>
</thead>
<tbody><tr>
<td><code>FindById(string id)</code></td>
<td>영역이 나타납니다. <code>TimeZoneInfo.FindSystemTimeZoneById</code> 대신 사용하십시오.</td>
</tr>
<tr>
<td><code>GetUtcOffset(DateTime, TimeZoneInfo)</code></td>
<td>오프셋을 반환; 주위 (repeated) 현지 시간은 일광 인스턴스에 해결, 두 번째</td>
</tr>
<tr>
<td><code>AddResolver(Func&lt;string, TimeZoneInfo?&gt;)</code></td>
<td>가을 룩업 등록; <code>IDisposable</code>을 반환하여 제거</td>
</tr>
</tbody></table>
<ul>
<li><code>FindById</code>는 순서에서, 덧붙입니다: 플랫폼, 붙박이 별표 테이블 (<code>UTC</code>, <code>CET</code>, <code>US/Eastern</code> 및 친구), IANA에 Windows 변환, 그 후에 등록한 결심자. 먼저 <code>US/Eastern</code>를 <code>Eastern Standard Time</code>로 바꿔 줄 것이므로 먼저 플랫폼이 진행되며, 작업 저장소는 <code>TIME_ZONE_ID</code>로 다시 다시 id를 쓸 것입니다.</li>
<li>Resolvers는 가장 정확한 추가된 것을 상담하고, <code>FindById</code>가 스케줄러가 범위에 없는지 호출하기 때문에 프로세스 전체를 진행합니다 (클론 표현을 비교하면 blob에서 트리거를 탈수). <code>Quartz.Plugins.TimeZoneConverter</code>는 스케줄러 종료에 한 번 설치하고 해제합니다.</li>
</ul>
<blockquote class="warn">
<p>4.x <code>TimeZoneUtil</code>에서 변경된 경고는 이제 <code>TimeZones</code>이고 <code>CustomResolver</code>는 <code>AddResolver</code>이며, 이는 귀하가 할당하는 속성보다 오히려 불행하게도 등록을 반환합니다.</p>
</blockquote>
<p>Daylight 저축 행동은 트리거 가족에 의해 다릅니다:</p>
<ul>
<li><a href="#/quartz-4.x/tutorial/crontriggers">CronTriggers</a>: 봄을 향한 날에 존재하지 않는 한 Cron 시간, 그리고 가을에 두 번 일어나는 일</li>
<li>더 자세한 정보 트리거 : 캘린더 - 인터벌 트리거, <code>PreserveHourOfDayAcrossDaylightSavings</code> 및 <code>SkipDayIfHourDoesNotExist</code> <a href="#/quartz-4.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></li>
<li><a href="#/quartz-4.x/tutorial/testing#crossing-a-daylight-saving-transition">테스트</a>: microseconds에서 일정을 확인하는 방법 및 스케줄러 없이</li>
</ul>
<h2 id="testing-with-a-fake-clock">가짜 시계로 테스트</h2>
<p><code>Microsoft.Extensions.TimeProvider.Testing</code>는 <code>FakeTimeProvider</code>를 제공합니다:</p>
<pre data-lang="csharp"><code>FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 1, 0, 0, 0, TimeSpan.Zero));

builder.Services.AddQuartz(q =&gt; q.UseTimeProvider(clock));</code></pre>
<p>가짜 시계를 옹호하는 것은 스케줄러의 대기뿐만 아니라 계산을 이동합니다. <code>clock.Advance(TimeSpan.FromHours(1))</code>는 그 시간에 발생 한 트리거를 불립니다.</p>
<ul>
<li>스케줄링 루프의 대기, 요들, 실행 전에 서비, <code>TimeProvider</code>에 타이머입니다.</li>
<li>불 핸들러의 스캔과 클러스터 체크 인 수면도.</li>
<li>ADO 저장소에서 실행 시간 계산, 불연성 검출, <code>StartDelayed</code> 및 재기 및 백 오프 지연을합니다.</li>
<li>종료는 시계를 기다릴 수 없습니다 : 모든 대기를 취소하고 즉시 보관 전화 또는 여전히 실행 작업에 제공합니다.</li>
</ul>
<p><a href="#/quartz-4.x/tutorial/testing#controlling-time">테스트</a>는 시계를 미리 보여 주며, 일정한 시간 없이 컴퓨팅 실행 시간을 시작 Quartz 테스트의 4 레벨을 다룹니다. <code>IdleWaitTime</code>, misfire 임계 값 및 기타 타이밍은 구성 참조에 있습니다. <a href="#/quartz-4.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<h2 id="legacy-the-property-key">레거시 속성 키</h2>
<p><code>quartz.timeProvider.type</code>은 여전히 작동합니다. 그것은 매개 변수 생성기와 유형 이름을 지정합니다.</p>
<pre data-lang="text"><code>quartz.timeProvider.type = MyApp.TestClock, MyApp</code></pre>
<ul>
<li><code>TryAdd</code> semantics로 등록됩니다. 구성 콜백은 먼저 실행되므로 <code>UseTimeProvider</code>가 이깁니다.</li>
<li>Quartz의 <code>TimeProvider.System</code>의 떨어짐을 대체하는 것이지만 키는 결코 읽지 않고 무시하지 않습니다.</li>
</ul>
`,
  en: `<p>In 4.x every part of a scheduler reads the current time from one <code>TimeProvider</code>, injected like any other
service: the scheduling loop, every trigger's fire-time computation, the misfire handler and the cluster
check-in.</p>
<h2 id="systemtime-is-gone">SystemTime is gone</h2>
<p>3.x had <code>SystemTime.UtcNow</code>, a mutable static <code>Func&lt;DateTimeOffset&gt;</code> you assigned to. It was global, so
two tests that each wanted a fake clock could not run at the same time.</p>
<p>4.x uses the .NET <code>TimeProvider</code> as a <em>per-scheduler</em> service. The clock is injected, not assigned, and
one scheduler's fake clock does not affect another.</p>
<blockquote>
<p><strong>TIP</strong>
<code>DateTime.Now</code>, <code>DateTime.Today</code>, <code>DateTimeOffset.Now</code>, <code>DateTimeOffset.Today</code> and the implicit
<code>DateTime</code> → <code>DateTimeOffset</code> conversion are banned in the Quartz codebase by an analyzer. <code>UtcNow</code> is
allowed where there is no scheduler to ask. Avoid them in your own jobs too: a job that reads
<code>DateTime.Now</code> cannot be tested on a fake clock.</p>
</blockquote>
<h2 id="setting-the-clock">Setting the clock</h2>
<p>One call, on either builder:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UseTimeProvider(myTimeProvider);
});</code></pre>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q.UseTimeProvider(myTimeProvider))
    .BuildScheduler();</code></pre>
<h3 id="precedence">Precedence</h3>
<p>Most specific first:</p>
<ol>
<li><strong><code>UseTimeProvider(...)</code> on this scheduler.</strong> Wins over everything.</li>
<li><strong>A <code>TimeProvider</code> registered in the container.</strong> A named scheduler with no clock of its own
inherits the application's.</li>
<li><strong>The legacy <code>quartz.timeProvider.type</code> property key.</strong></li>
<li><strong><code>TimeProvider.System</code>.</strong></li>
</ol>
<ul>
<li>The container-wide default is registered with <code>TryAddSingleton</code>. An application that already registers
a <code>TimeProvider</code> (<code>services.AddSingleton(TimeProvider.System)</code>, or a test clock) keeps it, and every
scheduler uses it.</li>
<li><code>UseTimeProvider</code> on a <strong>named</strong> scheduler registers the clock keyed by that scheduler's name. On the
<strong>default</strong> scheduler it replaces the container's unkeyed <code>TimeProvider</code>. So a fake clock given to one
named scheduler does not change the others.</li>
</ul>
<h2 id="how-far-the-clock-reaches">How far the clock reaches</h2>
<p>Everything the container builds for a scheduler gets that scheduler's clock:</p>
<table>
<thead>
<tr>
<th>Component</th>
<th>What it uses the clock for</th>
</tr>
</thead>
<tbody><tr>
<td><code>QuartzScheduler</code> / the scheduling loop</td>
<td>deciding whether a trigger is due, waiting for it, <code>StartDelayed</code></td>
</tr>
<tr>
<td><code>RAMJobStore</code></td>
<td>fire times, misfire detection</td>
</tr>
<tr>
<td>The ADO.NET store</td>
<td>the same, plus retry backoff</td>
</tr>
<tr>
<td><code>IDriverDelegate</code> (via <code>DriverDelegateContext.TimeProvider</code>)</td>
<td>timestamps written to the database</td>
</tr>
<tr>
<td><code>ILockHandler</code> (via <code>LockHandlerContext.TimeProvider</code>)</td>
<td>lock-acquisition backoff</td>
</tr>
<tr>
<td><code>MisfireHandler</code></td>
<td>its scan interval</td>
</tr>
<tr>
<td><code>ClusterManager</code></td>
<td>check-in interval and failed-node detection</td>
</tr>
</tbody></table>
<p>A custom job store, driver delegate or lock handler gets the same clock by taking a <code>TimeProvider</code>
constructor parameter or reading the one its context carries. It is resolved for the scheduler the
component belongs to.</p>
<h2 id="builders-and-the-clock">Builders and the clock</h2>
<p>Only the trigger builder takes a clock:</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create(TimeProvider? timeProvider = null);
TriggerBuilder.Create&lt;TJob&gt;(TimeProvider? timeProvider = null);</code></pre>
<p>The builder uses the clock:</p>
<ul>
<li>as the default <code>StartTimeUtc</code> when you do not call <code>StartAt</code>;</li>
<li>in <code>StartNow()</code>;</li>
<li>passed to the schedule builder at <code>Build()</code>, so a schedule computed there
(<code>DailyTimeIntervalScheduleBuilder.EndingDailyAfterCount(n)</code>) uses the same clock;</li>
<li>passed to the trigger, which keeps it. See <a href="#/quartz-4.x/tutorial/time-and-timeprovider#which-clock-a-trigger-holds">Which clock a trigger holds</a>.</li>
</ul>
<p>The five schedule builders take <strong>no</strong> clock. They describe a shape (every day at 09:00, every 15
minutes, the third Tuesday); when one needs "now", it gets it from the trigger builder.</p>
<pre data-lang="csharp"><code>CronScheduleBuilder.Create(cronExpression);
SimpleScheduleBuilder.Create();
CalendarIntervalScheduleBuilder.Create();
DailyTimeIntervalScheduleBuilder.Create();
RecurrenceScheduleBuilder.Create(recurrenceRule);</code></pre>
<p><code>DateBuilder</code> has two statics, both taking an optional clock:</p>
<pre data-lang="csharp"><code>DateTimeOffset when = DateBuilder.Create(timeProvider).InYear(2027).InMonthOnDay(3, 15).AtHourOfDay(9).Build();
DateTimeOffset local = DateBuilder.CreateInTimeZone(tz, timeProvider).AtHourMinuteAndSecond(9, 30, 0).Build();</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
<code>DateBuilder.NewDate</code> / <code>NewDateInTimeZone</code> are now <code>Create</code> / <code>CreateInTimeZone</code>, and
<code>CronScheduleBuilder.CronSchedule(...)</code> is <code>CronScheduleBuilder.Create(...)</code>: the whole family uses a
<code>Create</code> factory. <code>DailyTimeIntervalScheduleBuilder.Create()</code> also <strong>lost its <code>TimeProvider</code>
parameter</strong>; it takes the trigger builder's clock, so <code>EndingDailyAfterCount</code> respects a fake clock.</p>
</blockquote>
<h2 id="the-trap-triggers-built-outside-the-container">The trap: triggers built outside the container</h2>
<p><code>AddTrigger&lt;TJob&gt;</code> and <code>ScheduleJob&lt;T&gt;</code> in DI configuration create their builder as
<code>TriggerBuilder.Create&lt;TJob&gt;(serviceProvider.GetService&lt;TimeProvider&gt;())</code>, so a trigger configured there
starts on the scheduler's clock:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UseTimeProvider(fakeClock);

    // this trigger's implicit start time is the fake clock's now
    q.AddTrigger&lt;ReportJob&gt;(t =&gt; t
        .WithSimpleSchedule(s =&gt; s.WithInterval(TimeSpan.FromHours(1)).RepeatForever()));
});</code></pre>
<p>A trigger you build yourself does not:</p>
<pre data-lang="csharp"><code>// StartTimeUtc is the WALL CLOCK, whatever the scheduler's TimeProvider says
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("hourly")
    .WithSimpleSchedule(s =&gt; s.WithInterval(TimeSpan.FromHours(1)).RepeatForever())
    .Build();</code></pre>
<p>This is the most common surprise in a fake-clock test: the scheduler is on 2024-01-01, but the trigger
starts at the real current time. Pass the clock:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create(fakeClock)
    .WithIdentity("hourly")
    .StartAt(fakeClock.GetUtcNow())
    .WithSimpleSchedule(s =&gt; s.WithInterval(TimeSpan.FromHours(1)).RepeatForever())
    .Build();</code></pre>
<p>In tests, set <code>StartAt</code> explicitly; then the builder's clock does not matter.</p>
<h2 id="which-clock-a-trigger-holds">Which clock a trigger holds</h2>
<p>A trigger is given a clock when it is created and keeps it. Everything it later reads as "now" (the
past-due clamp in <code>ComputeFirstFireTimeUtc</code>, and all of <code>UpdateAfterMisfire</code>) comes from that clock.</p>
<table>
<thead>
<tr>
<th>A trigger produced by</th>
<th>holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerBuilder.Create(clock)</code></td>
<td><code>clock</code></td>
</tr>
<tr>
<td><code>TriggerBuilder.Create()</code></td>
<td><code>TimeProvider.System</code></td>
</tr>
<tr>
<td><code>AddTrigger&lt;TJob&gt;</code> / <code>ScheduleJob&lt;T&gt;</code> in DI configuration</td>
<td>the scheduler's <code>TimeProvider</code></td>
</tr>
<tr>
<td><code>trigger.GetTriggerBuilder().Build()</code></td>
<td>whatever <code>trigger</code> held</td>
</tr>
<tr>
<td><code>new CronTriggerImpl(clock)</code> and its siblings</td>
<td><code>clock</code>, or <code>TimeProvider.System</code> when omitted</td>
</tr>
<tr>
<td>a job store reading it back</td>
<td>the clock that store's scheduler runs on</td>
</tr>
</tbody></table>
<p>For the last row:</p>
<ul>
<li><code>RAMJobStore</code> returns the object it was given, so a stored trigger keeps the clock that built it.</li>
<li>The ADO.NET store builds a new trigger on every read and gives it the store's clock. That includes a
trigger deserialized from <code>BLOB_TRIGGERS</code>, because the clock field is not serialized.</li>
</ul>
<p>The store detects a misfire by its own clock, and the trigger computes the recovery by its own clock.
They must be the same clock; otherwise a scheduler on a <code>FakeTimeProvider</code> recovers a 2024 misfire onto
today.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The clock is not part of a trigger's public surface: there is no <code>ITrigger.TimeProvider</code> to read or
assign. It is set when the trigger is constructed, or by the store that materialized it, and nothing
else changes it.</p>
</blockquote>
<h2 id="time-zones-are-a-separate-axis">Time zones are a separate axis</h2>
<p><code>TimeProvider</code> says what instant it is. <code>TimeZoneInfo</code> says what that instant looks like where the
schedule lives. They are independent: a fake clock does not fake a time zone.</p>
<pre data-lang="csharp"><code>TriggerBuilder.Create()
    .WithCronSchedule("0 0 9 * * ?", x =&gt; x.InTimeZone(TimeZones.FindById("Europe/Helsinki")))
    .Build();</code></pre>
<table>
<thead>
<tr>
<th><code>TimeZones</code> member</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>FindById(string id)</code></td>
<td>looks up a zone; use it instead of <code>TimeZoneInfo.FindSystemTimeZoneById</code></td>
</tr>
<tr>
<td><code>GetUtcOffset(DateTime, TimeZoneInfo)</code></td>
<td>returns the offset; an ambiguous (repeated) local time resolves to the <em>daylight</em> instance, the first of the two</td>
</tr>
<tr>
<td><code>AddResolver(Func&lt;string, TimeZoneInfo?&gt;)</code></td>
<td>registers a fallback lookup; returns an <code>IDisposable</code> that removes it</td>
</tr>
</tbody></table>
<ul>
<li><code>FindById</code> tries, in order: the platform, a built-in alias table (<code>UTC</code>, <code>CET</code>, <code>US/Eastern</code> and
friends), IANA-to-Windows conversion, then registered resolvers. The platform goes first because
converting first would rewrite <code>US/Eastern</code> to <code>Eastern Standard Time</code>, and a job store would write
the rewritten id back into <code>TIME_ZONE_ID</code>.</li>
<li>Resolvers are consulted most-recently-added first, and are process-wide, because <code>FindById</code> is called
where no scheduler is in scope (parsing a cron expression, deserializing a trigger from a blob).
<code>Quartz.Plugins.TimeZoneConverter</code> installs one and disposes it at scheduler shutdown.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
<code>TimeZoneUtil</code> is now <code>TimeZones</code>, and <code>CustomResolver</code> is <code>AddResolver</code>, which returns a registration
you dispose rather than a property you assign.</p>
</blockquote>
<p>Daylight saving behaviour differs by trigger family:</p>
<ul>
<li><a href="#/quartz-4.x/tutorial/crontriggers">CronTriggers</a>: a cron time that does not exist on a spring-forward day, and one that
happens twice on a fall-back day</li>
<li><a href="#/quartz-4.x/tutorial/more-about-triggers">More About Triggers</a>: calendar-interval triggers,
<code>PreserveHourOfDayAcrossDaylightSavings</code> and <code>SkipDayIfHourDoesNotExist</code></li>
<li><a href="#/quartz-4.x/tutorial/testing#crossing-a-daylight-saving-transition">Testing</a>: how to check <em>your</em> schedule, in
microseconds and with no scheduler</li>
</ul>
<h2 id="testing-with-a-fake-clock">Testing with a fake clock</h2>
<p><code>Microsoft.Extensions.TimeProvider.Testing</code> provides <code>FakeTimeProvider</code>:</p>
<pre data-lang="csharp"><code>FakeTimeProvider clock = new(new DateTimeOffset(2026, 3, 1, 0, 0, 0, TimeSpan.Zero));

builder.Services.AddQuartz(q =&gt; q.UseTimeProvider(clock));</code></pre>
<p>Advancing the fake clock moves the scheduler's waits as well as its computations.
<code>clock.Advance(TimeSpan.FromHours(1))</code> fires a trigger that came due in that hour.</p>
<ul>
<li>The scheduling loop's waits, idle, before a firing and in standby, are timers on the <code>TimeProvider</code>.</li>
<li>The misfire handler's scan and the cluster check-in sleep on it too.</li>
<li>So do fire-time computation, misfire detection, <code>StartDelayed</code>, and the retry and backoff delays in the
ADO store.</li>
<li>A shutdown does not wait for the clock: it cancels every wait, and gives up on a stuck store call or a
still-running job in real time.</li>
</ul>
<p><a href="#/quartz-4.x/tutorial/testing#controlling-time">Testing</a> shows a test that advances the clock, and covers the four levels of
Quartz test, starting with computing fire times with no scheduler.
<code>IdleWaitTime</code>, misfire thresholds and the other timings are in the
<a href="#/quartz-4.x/configuration/reference">Configuration Reference</a>.</p>
<h2 id="legacy-the-property-key">Legacy: the property key</h2>
<p><code>quartz.timeProvider.type</code> still works. It names a type with a parameterless constructor:</p>
<pre data-lang="text"><code>quartz.timeProvider.type = MyApp.TestClock, MyApp</code></pre>
<ul>
<li>It is registered with <code>TryAdd</code> semantics. The configuration callback runs first, so <code>UseTimeProvider</code>
wins.</li>
<li>It does replace Quartz's own <code>TimeProvider.System</code> fallback, so the key is never read and then
ignored.</li>
</ul>
`
})
