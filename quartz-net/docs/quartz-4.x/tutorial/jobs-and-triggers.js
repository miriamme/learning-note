// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/jobs-and-triggers", {
  ko: `<h2 id="the-quartz-api">Quartz API</h2>
<table>
<thead>
<tr>
<th>타입</th>
<th>역할</th>
</tr>
</thead>
<tbody><tr>
<td><code>IScheduler</code></td>
<td>스케줄러와 상호작용하는 핵심 API</td>
</tr>
<tr>
<td><code>IJob</code></td>
<td>스케줄러가 실행할 작업이 구현하는 인터페이스</td>
</tr>
<tr>
<td><code>IJobDetail</code></td>
<td>작업 인스턴스의 정의</td>
</tr>
<tr>
<td><code>ITrigger</code></td>
<td>작업 실행 일정입니다. 작업 하나에 여러 트리거를 연결할 수 있습니다.</td>
</tr>
<tr>
<td><code>JobBuilder</code></td>
<td><code>IJobDetail</code> 인스턴스 생성</td>
</tr>
<tr>
<td><code>TriggerBuilder</code></td>
<td><code>ITrigger</code> 인스턴스 생성</td>
</tr>
<tr>
<td><code>QuartzSchedulerBuilder</code></td>
<td>Quartz를 등록할 호스트가 없을 때 스케줄러 생성</td>
</tr>
</tbody></table>
<p>이 튜토리얼에서는 <code>IScheduler</code>와 <code>Scheduler</code>, <code>IJob</code>과 <code>Job</code>, <code>IJobDetail</code>과 <code>JobDetail</code>, <code>ITrigger</code>와 <code>Trigger</code>를 각각 같은 뜻으로 사용합니다.</p>
<p>스케줄러는 컨테이너가 만든 순간부터 <code>Shutdown()</code>을 호출할 때까지 존재합니다. <code>IScheduler</code>를 통해 작업이나 트리거를 추가, 삭제, 조회하고 트리거를 일시 중지할 수도 있습니다. <code>Start()</code>를 호출하기 전에는 트리거가 실행되지 않습니다. 1강에서 살펴본 것처럼 호스팅 서비스가 <code>Start()</code>를 호출합니다. <a href="#/quartz-4.x/tutorial/using-quartz">↗ Quartz 사용하기</a></p>
<p>메서드 호출을 이어 가는 빌더로 작업과 트리거를 정의합니다. 이전 장의 예제를 다시 살펴봅시다.</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("myJob", "group1") // name "myJob", group "group1"
    .Build();

// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(40))
        .RepeatForever())
    .Build();

// Tell Quartz to schedule the job using our trigger
await scheduler.ScheduleJob(job, trigger);</code></pre>
<p><code>JobBuilder</code>는 <code>IJobDetail</code>을 만들고 <code>TriggerBuilder</code>는 트리거를 만듭니다. 트리거 종류마다 일정을 정의하는 메서드가 따로 있습니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>일정</th>
</tr>
</thead>
<tbody><tr>
<td><code>WithSimpleSchedule</code></td>
<td>고정 간격으로 지정한 횟수만큼 또는 무기한 반복합니다. <a href="#/quartz-4.x/tutorial/simpletriggers">↗ 단순 트리거</a></td>
</tr>
<tr>
<td><code>WithCronSchedule</code></td>
<td>cron expression (<a href="#/quartz-4.x/tutorial/crontriggers">CronTriggers</a>); <code>H</code> 토큰은 트리거를 통해 실행 시간을 확산 <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">↗ 로드 배포에 대한 H (hash)</a></td>
</tr>
<tr>
<td><code>WithRecurrenceSchedule</code></td>
<td><a href="#/quartz-4.x/tutorial/recurrencetrigger">RFC 5545 RRULE</a>, 패턴 Cron은 "달 2 월요일"과 같은 말을 할 수 없습니다</td>
</tr>
<tr>
<td><code>WithCalendarIntervalSchedule</code></td>
<td>달력 단위의 간격: "달"는 달의 날을 지킵니다, "모든 일"는 일광 저축 변화의 맞은편에 벽 시 시간을 지킵니다</td>
</tr>
<tr>
<td><code>WithDailyTimeIntervalSchedule</code></td>
<td>일주일에 한 번씩 창 안쪽 간격</td>
</tr>
</tbody></table>
<p><code>StartingDailyAt(new TimeOnly(9, 0))</code>, <code>EndingDailyAt(new TimeOnly(17, 0))</code>, <code>OnMondayThroughFriday()</code>과 같은 일상 간격 스케줄이 보입니다. 하루 시간은 4.0의 <code>TimeOnly</code>입니다. 3.x는 <code>TimeOfDay</code> 유형이 있었습니다.</p>
<p><code>DateBuilder</code>는 <code>DateTimeOffset</code>를 작성하는 어도비입니다. <code>DateBuilder.Create().AtHourMinuteAndSecond(22, 0, 0).Build()</code>는 오늘 22:00:00이며 <code>DateBuilder.CreateInTimeZone(timeZone)</code>는 주어진 영역과 동일합니다. 스케줄러의 <code>TimeProvider</code>를 통과하면, 둘 다 시계를 통해 읽습니다. 그래서 가짜 시간이 가짜 시간을 볼 수 있도록 테스트합니다.</p>
<h2 id="jobs-and-triggers">작업과 트리거</h2>
<p>작업은 <code>IJob</code> 인터페이스를 구현하는 클래스입니다. 이 인터페이스에는 다음 메서드 하나만 있습니다.</p>
<p><strong>IJob 인터페이스</strong></p>
<pre data-lang="csharp"><code>namespace Quartz
{
    public interface IJob
    {
        ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default);
    }
}</code></pre>
<p>트리거가 작동하면 스케줄러의 워커 스레드 중 하나가 <code>Execute</code>를 호출합니다. <code>IJobExecutionContext</code>에는 작업을 실행한 스케줄러, 실행을 유발한 트리거, 작업의 <code>JobDetail</code> 등 런타임 정보가 담깁니다.</p>
<p><code>cancellationToken</code>은 <code>context.CancellationToken</code>과 같은 토큰입니다. 매개변수로 따로 받는 이유는 토큰을 전달하지 않는 코드를 분석 규칙 CA2016으로 찾기 위해서입니다.</p>
<p>작업을 스케줄러에 추가할 때 프로그램이 <code>JobDetail</code>을 만듭니다. 여기에는 작업 설정과 상태를 저장하는 <code>JobDataMap</code>이 포함됩니다. 다음 장에서 자세히 살펴봅니다. <a href="#/quartz-4.x/tutorial/more-about-jobs">↗ 작업과 JobDetail 자세히 보기</a></p>
<p>트리거는 작업 실행을 유발합니다. 해당 트리거로 실행할 때만 필요한 매개변수를 담은 <code>JobDataMap</code>을 둘 수도 있습니다. 일반적인 트리거 종류는 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>트리거</th>
<th>인터페이스</th>
<th>사용 목적</th>
</tr>
</thead>
<tbody><tr>
<td>SimpleTrigger</td>
<td><code>ISimpleTrigger</code></td>
<td>특정 시각에 한 번 실행하거나 시작 시각부터 T 간격으로 N번 반복합니다.</td>
</tr>
<tr>
<td>CronTrigger</td>
<td><code>ICronTrigger</code></td>
<td>일정과 같은 일정: "언론에서 금요일", "매달 10 일 10:15"</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/recurrencetrigger"><code>RecurrenceTrigger</code> (반복 규칙 트리거)</a></td>
<td><code>IRecurrenceTrigger</code></td>
<td>RFC 5545 RRULE 패턴 Cron은 표현할 수 없습니다 : "달의 2 월요일", "특정 일에 다른 주", "매년 3 월 마지막 주일"</td>
</tr>
</tbody></table>
<p>작업과 트리거를 분리하면 다음과 같은 이점이 있습니다.</p>
<ul>
<li>트리거 없이 작업을 저장할 수 있고, 여러 트리거로 같은 작업을 실행할 수 있습니다.</li>
<li>모든 트리거가 만료된 뒤에도 스케줄러에 작업을 보관해 두었다가 다시 정의하지 않고 새 일정을 지정할 수 있습니다.</li>
<li>작업을 다시 정의하지 않고 트리거만 수정하거나 교체할 수 있습니다.</li>
</ul>
<h2 id="identities">식별자</h2>
<p>작업과 트리거는 열쇠 (<code>JobKey</code>와 <code>TriggerKey</code>)에 의해, 각 이름 플러스 그룹 확인됩니다. 그룹은 "작업을"및 "주요 작업"과 같은 범주로 작업을 구성하고 트리거합니다. 이름은 그룹 내에서 고유해야 합니다. 주어진 키는 그룹 <code>Key&lt;T&gt;.DefaultGroup</code>, <code>"DEFAULT"</code>에서 이름만 부여됩니다.</p>
<p>다음으로 3강 작업과 JobDetail 자세히 보기와 5강 트리거 자세히 보기를 살펴보세요. <a href="#/quartz-4.x/tutorial/more-about-jobs">↗ 작업과 JobDetail 자세히 보기</a> <a href="#/quartz-4.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></p>
`,
  en: `<h2 id="the-quartz-api">The Quartz API</h2>
<table>
<thead>
<tr>
<th>Type</th>
<th>Role</th>
</tr>
</thead>
<tbody><tr>
<td><code>IScheduler</code></td>
<td>the main API for interacting with the scheduler</td>
</tr>
<tr>
<td><code>IJob</code></td>
<td>implemented by the work the scheduler runs</td>
</tr>
<tr>
<td><code>IJobDetail</code></td>
<td>defines an instance of a job</td>
</tr>
<tr>
<td><code>ITrigger</code></td>
<td>the schedule a job runs on; a job can have several triggers</td>
</tr>
<tr>
<td><code>JobBuilder</code></td>
<td>builds <code>IJobDetail</code> instances</td>
</tr>
<tr>
<td><code>TriggerBuilder</code></td>
<td>builds <code>ITrigger</code> instances</td>
</tr>
<tr>
<td><code>QuartzSchedulerBuilder</code></td>
<td>builds a scheduler when there is no host to register Quartz with</td>
</tr>
</tbody></table>
<p>The tutorial uses <code>IScheduler</code> and <code>Scheduler</code>, <code>IJob</code> and <code>Job</code>, <code>IJobDetail</code> and <code>JobDetail</code>, and
<code>ITrigger</code> and <code>Trigger</code> interchangeably.</p>
<p>A scheduler exists from the moment the container builds it until <code>Shutdown()</code>. Meanwhile <code>IScheduler</code>
adds, removes and lists jobs and triggers and performs other operations such as pausing a trigger.
Triggers do not fire until <code>Start()</code> is called; the hosted service calls it, as shown in
<a href="#/quartz-4.x/tutorial/using-quartz">Lesson 1</a>.</p>
<p>Jobs and triggers are defined with fluent builders. The example from the previous lesson:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("myJob", "group1") // name "myJob", group "group1"
    .Build();

// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(40))
        .RepeatForever())
    .Build();

// Tell Quartz to schedule the job using our trigger
await scheduler.ScheduleJob(job, trigger);</code></pre>
<p><code>JobBuilder</code> builds the <code>IJobDetail</code>. <code>TriggerBuilder</code> builds the trigger, with one schedule method per
trigger type:</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Schedule</th>
</tr>
</thead>
<tbody><tr>
<td><code>WithSimpleSchedule</code></td>
<td>a fixed interval, repeated a number of times or forever (<a href="#/quartz-4.x/tutorial/simpletriggers">SimpleTriggers</a>)</td>
</tr>
<tr>
<td><code>WithCronSchedule</code></td>
<td>a cron expression (<a href="#/quartz-4.x/tutorial/crontriggers">CronTriggers</a>); <code>H</code> tokens <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">spread fire times across triggers</a></td>
</tr>
<tr>
<td><code>WithRecurrenceSchedule</code></td>
<td>an <a href="#/quartz-4.x/tutorial/recurrencetrigger">RFC 5545 RRULE</a>, for patterns cron cannot say, such as "the 2nd Monday of the month"</td>
</tr>
<tr>
<td><code>WithCalendarIntervalSchedule</code></td>
<td>an interval in calendar units: "every month" keeps the day of the month, "every day" keeps the wall-clock hour across a daylight saving change</td>
</tr>
<tr>
<td><code>WithDailyTimeIntervalSchedule</code></td>
<td>an interval inside a daily time window on chosen days of the week</td>
</tr>
</tbody></table>
<p>A daily time interval schedule looks like <code>StartingDailyAt(new TimeOnly(9, 0))</code>,
<code>EndingDailyAt(new TimeOnly(17, 0))</code>, <code>OnMondayThroughFriday()</code>. Times of day are <code>TimeOnly</code> in 4.0;
3.x had its own <code>TimeOfDay</code> type.</p>
<p><code>DateBuilder</code> builds a <code>DateTimeOffset</code> that is awkward to write out:
<code>DateBuilder.Create().AtHourMinuteAndSecond(22, 0, 0).Build()</code> is today at 22:00:00, and
<code>DateBuilder.CreateInTimeZone(timeZone)</code> does the same in a given zone. When you pass the scheduler's
<code>TimeProvider</code>, both read the clock through it, so a test that fakes time sees the faked time.</p>
<h2 id="jobs-and-triggers">Jobs and Triggers</h2>
<p>A job is a class that implements the <code>IJob</code> interface, which has only one simple method:</p>
<p><strong>IJob Interface</strong></p>
<pre data-lang="csharp"><code>namespace Quartz
{
    public interface IJob
    {
        ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default);
    }
}</code></pre>
<p>When the job's trigger fires, one of the scheduler's worker threads calls <code>Execute</code>. The
<code>IJobExecutionContext</code> carries the run-time environment: the scheduler that ran the job, the trigger that
fired it, the job's <code>JobDetail</code>, and a few other items.</p>
<p><code>cancellationToken</code> is the same token as <code>context.CancellationToken</code>. It is a separate parameter so that
analysis (CA2016) catches a job that does not forward it.</p>
<p>Your program creates the <code>JobDetail</code> when it adds the job to the scheduler. It holds the job's settings
and a <code>JobDataMap</code> for state; <a href="#/quartz-4.x/tutorial/more-about-jobs">the next lesson</a> covers it.</p>
<p>A trigger fires a job. It can also carry a <code>JobDataMap</code>, for parameters specific to its firings. The
common trigger types:</p>
<table>
<thead>
<tr>
<th>Trigger</th>
<th>Interface</th>
<th>Use for</th>
</tr>
</thead>
<tbody><tr>
<td>SimpleTrigger</td>
<td><code>ISimpleTrigger</code></td>
<td>one-shot execution at a moment, or a start time repeated N times with a delay of T between executions</td>
</tr>
<tr>
<td>CronTrigger</td>
<td><code>ICronTrigger</code></td>
<td>calendar-like schedules: "every Friday, at noon", "at 10:15 on the 10th day of every month"</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/recurrencetrigger">RecurrenceTrigger</a></td>
<td><code>IRecurrenceTrigger</code></td>
<td>RFC 5545 RRULE patterns cron cannot express: "every 2nd Monday of the month", "every other week on specific days", "the last weekday of March each year"</td>
</tr>
</tbody></table>
<p>Jobs and triggers are separate so that:</p>
<ul>
<li>a job can be stored without a trigger, and many triggers can fire the same job;</li>
<li>a job can stay in the scheduler after its triggers expire and be rescheduled later without being
re-defined;</li>
<li>a trigger can be changed or replaced without re-defining its job.</li>
</ul>
<h2 id="identities">Identities</h2>
<p>Jobs and triggers are identified by keys (<code>JobKey</code> and <code>TriggerKey</code>), each a name plus a group. Groups
organize jobs and triggers into categories such as "reporting jobs" and "maintenance jobs". A name must
be unique within its group. A key given only a name is in the group <code>Key&lt;T&gt;.DefaultGroup</code>, <code>"DEFAULT"</code>.</p>
<p>Next: <a href="#/quartz-4.x/tutorial/more-about-jobs">Lesson 3: More About Jobs &amp; JobDetails</a> and
<a href="#/quartz-4.x/tutorial/more-about-triggers">Lesson 5: More About Triggers</a>.</p>
`
})
