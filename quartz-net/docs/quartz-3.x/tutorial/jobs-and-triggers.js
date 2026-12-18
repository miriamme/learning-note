// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/jobs-and-triggers", {
  ko: `<h2 id="jobs-and-triggers">작업과 트리거</h2>
<p><strong>작업</strong>과 <strong>트리거</strong>는 Quartz 라이브러리의 핵심입니다.</p>
<h2 id="jobs">작업</h2>
<p>작업은 <code>IJob</code> 인터페이스를 구현하는 클래스입니다. 즉, 하나의 방법이 있습니다.</p>
<pre data-lang="csharp"><code>namespace Quartz
{
    public interface IJob
    {
        Task Execute(JobExecutionContext context);
    }
}</code></pre>
<p>작업의 트리거 실행가 발생하면, 스케줄러의 작업 실 중 하나가 <code>Execute(..)</code>을 호출합니다. <code>JobExecutionContext</code>는 작업의 실행 환경을 설명하기 위해 통과 : 실행 <code>IScheduler</code>, 그것을 실행, 작업의 <code>IJobDetail</code> 객체, 그리고 몇 가지 다른 항목.</p>
<p>당신의 프로그램은 스케줄러에게 작업를 추가 할 때 <code>IJobDetail</code>을 만듭니다. 작업 인스턴스의 정의입니다: 작업에 대한 속성 설정, 그리고 <code>JobDataMap</code>는 작업 클래스의 주어진 인스턴스에 대한 상태를 저장할 수 있습니다. 다음 수업은 세부 사항에서 다룹니다.</p>
<h2 id="triggers">트리거</h2>
<p>트리거는 일의 실행을 불. 일을 계획하려면 트리거를 만들고 원하는 일정에 속성을 설정합니다. 트리거는 자신의 <code>JobDataMap</code>을 가질 수 있으며, 그 트리거의 실행에 특정 작업 매개 변수를 통과 할 수 있습니다. Quartz에는 여러 트리거 유형이 있습니다. 가장 많이 사용되는 것은 간단한 트리거 (interface <code>ISimpleTrigger</code>) 및 cron 트리거 (Interface <code>ICronTrigger</code>)입니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> <a href="https://en.wikipedia.org/wiki/Cron">cron</a>은 자체 일정 형식과 초기 Linux 명령 줄 작업 스케줄러입니다. <code>CronTrigger</code>는 다른 형식을 사용하며, 초는 첫 번째 필드로 사용합니다. 더 많은... <a href="#/quartz-3.x/tutorial/crontrigger">↗ CronTrigger 튜토리얼</a></p>
</blockquote>
<p><strong>SimpleTrigger</strong>는 'one-shot' 실행 (한 순간에 단일 실행) 또는 주어진 시간에 실행하고 실행 사이 <code>T</code>의 지연으로 <code>N</code> 시간을 반복하는 경우, .<code>N</code>E<code>T</code> 타이머 클래스와 같은 많은.</p>
<pre data-lang="csharp"><code>var example = TriggerBuilder.Create()
    .WithIdentity("trigger-name", "trigger-group")
    .ForJob("job-name", "job-group")
    .WithSimpleSchedule(o =&gt;
    {
        o.WithRepeatCount(5)
            .WithInterval(TimeSpan.FromMinutes(5));
    })
    .Build();</code></pre>
<p><a href="#/quartz-3.x/tutorial/crontrigger">CronTrigger</a>는 "언론에서 금요일"또는 "매달 10 일 10:15"과 같은 캘린더 같은 일정에 대한 것입니다. <code>WithCronSchedule</code>은 <code>H</code> (hash) 토큰을 지원하여 트리거를 통해 실행 시간을 확산합니다. 구문 <strong>CronTrigger</strong>를 보시고 <code>CronExpressionBuilder</code>를 문자열을 작성하지 않고 표현식을 구성합니다. <a href="#/quartz-3.x/tutorial/crontrigger#h-hash-for-load-distribution">↗ 로드 배포에 대한 H (hash)</a></p>
<pre data-lang="csharp"><code>var example = TriggerBuilder.Create()
    .WithIdentity("trigger-name", "trigger-group")
    .ForJob("job-name", "job-group")
    .WithCronSchedule("45 23 * * 6")
    .Build();</code></pre>
<p><strong>RecurrenceTrigger</strong> (Quartz 3.18+)는 달력 본 Cron을 위해 “달의 2 월요일에”, “특정 일에 다른 주” 또는 “올해 3월의 마지막 주일 표현할 수 없습니다. RFC 5545 RRULE 문자열을 사용합니다.</p>
<pre data-lang="csharp"><code>var example = TriggerBuilder.Create()
    .WithIdentity("trigger-name", "trigger-group")
    .ForJob("job-name", "job-group")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
    .Build();</code></pre>
<h2 id="why-jobs-and-triggers">왜 작업과 트리거?</h2>
<p>Quartz은 작업 (작업)에서 일정 (trigger)을 분리합니다. 결과적으로:</p>
<ul>
<li>작업은 트리거없이 스케줄러에 저장 될 수 있으며 많은 트리거는 동일한 작업을 사용할 수 있습니다.</li>
<li>트리거가 만료된 후 스케줄러에 작업이 유지되며 재 정의되지 않고 나중에 재개됩니다.</li>
<li>트리거는 수정되거나 교체 할 수 없습니다.</li>
</ul>
<h2 id="identities">식별자</h2>
<p>작업과 트리거는 스케줄러에 등록될 때 열쇠 (<code>JobKey</code>와 <code>TriggerKey</code>)를 식별합니다. 중요한 것은 이름과 그룹이 있습니다. 그룹은 "작업을"및 "주요 작업"과 같은 범주로 작업을 구성하고 트리거합니다. 이름은 그룹 내에서 독특해야하며, 이름과 그룹은 완전한 키입니다.</p>
<p>제4과: 작업에 대해 더 &amp; <code>JobDetails</code>과 제5과: 더 자세한 내용은 트리거. <a href="#/quartz-3.x/tutorial/more-about-jobs">↗ 작업 자세히 보기</a> <a href="#/quartz-3.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></p>
`,
  en: `<h2 id="jobs-and-triggers">Jobs and Triggers</h2>
<p><strong>Jobs</strong> and <strong>Triggers</strong> are the core of the Quartz library.</p>
<h2 id="jobs">Jobs</h2>
<p>A job is a class that implements the <code>IJob</code> interface, which has one method:</p>
<pre data-lang="csharp"><code>namespace Quartz
{
    public interface IJob
    {
        Task Execute(JobExecutionContext context);
    }
}</code></pre>
<p>When the job's trigger fires, one of the scheduler's worker threads calls <code>Execute(..)</code>. The <code>JobExecutionContext</code> passed to it describes the job's run-time environment: the <code>IScheduler</code> that executed it, the Trigger that fired it, the job's <code>IJobDetail</code> object, and a few other items.</p>
<p>Your program creates the <code>IJobDetail</code> when it adds the job to the scheduler. It is the definition of the job instance: property settings for the job, and a <code>JobDataMap</code> that can store state for a given instance of your job class. The next lesson covers it in detail.</p>
<h2 id="triggers">Triggers</h2>
<p>A trigger fires the execution of a job. To schedule a job, create a trigger and set its properties to the schedule you want. A trigger can have its own <code>JobDataMap</code>, to pass the job parameters specific to that trigger's firings. Quartz has several trigger types; the most used are the simple trigger (interface <code>ISimpleTrigger</code>) and the cron trigger (interface <code>ICronTrigger</code>).</p>
<blockquote class="warn">
<p><strong>WARNING</strong>
<a href="https://en.wikipedia.org/wiki/Cron"><code>cron</code></a> is an early Linux command-line job scheduler with its own schedule format. <code>CronTrigger</code> uses a different format, with seconds as the first field. <a href="#/quartz-3.x/tutorial/crontrigger">More...</a></p>
</blockquote>
<p><strong>SimpleTrigger</strong> is for 'one-shot' execution (a single execution at a given moment), or for firing at a given time and repeating <code>N</code> times with a delay of <code>T</code> between executions, much like the .NET Timer class.</p>
<pre data-lang="csharp"><code>var example = TriggerBuilder.Create()
    .WithIdentity("trigger-name", "trigger-group")
    .ForJob("job-name", "job-group")
    .WithSimpleSchedule(o =&gt;
    {
        o.WithRepeatCount(5)
            .WithInterval(TimeSpan.FromMinutes(5));
    })
    .Build();</code></pre>
<p><strong>CronTrigger</strong> is for calendar-like schedules, such as "every Friday, at noon" or "at 10:15 on the 10th day of every month". <code>WithCronSchedule</code> supports <code>H</code> (hash) tokens to <a href="#/quartz-3.x/tutorial/crontrigger#h-hash-for-load-distribution">spread fire times across triggers</a>. See <a href="#/quartz-3.x/tutorial/crontrigger">CronTrigger</a> for the syntax, and <code>CronExpressionBuilder</code> to compose an expression without writing the string.</p>
<pre data-lang="csharp"><code>var example = TriggerBuilder.Create()
    .WithIdentity("trigger-name", "trigger-group")
    .ForJob("job-name", "job-group")
    .WithCronSchedule("45 23 * * 6")
    .Build();</code></pre>
<p><strong><a href="#/quartz-3.x/tutorial/recurrencetrigger">RecurrenceTrigger</a></strong> (Quartz 3.18+) is for calendar patterns cron cannot express, such as "every 2nd Monday of the month", "every other week on specific days" or "the last weekday of March each year". It uses RFC 5545 RRULE strings.</p>
<pre data-lang="csharp"><code>var example = TriggerBuilder.Create()
    .WithIdentity("trigger-name", "trigger-group")
    .ForJob("job-name", "job-group")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
    .Build();</code></pre>
<h2 id="why-jobs-and-triggers">Why Jobs and Triggers?</h2>
<p>Quartz separates the schedule (trigger) from the work (job). As a result:</p>
<ul>
<li>Jobs can be stored in the scheduler without a trigger, and many triggers can use the same job.</li>
<li>A job can stay in the scheduler after its triggers have expired, and be rescheduled later without being re-defined.</li>
<li>A trigger can be modified or replaced without re-defining its job.</li>
</ul>
<h2 id="identities">Identities</h2>
<p>Jobs and triggers get identifying keys (<code>JobKey</code> and <code>TriggerKey</code>) when they are registered with the scheduler. A key has a name and a group; groups organize jobs and triggers into categories such as "reporting jobs" and "maintenance jobs". The name must be unique within the group, and name plus group is the complete key.</p>
<p>More in <a href="#/quartz-3.x/tutorial/more-about-jobs">Lesson 4: More About Jobs &amp; JobDetails</a> and <a href="#/quartz-3.x/tutorial/more-about-triggers">Lesson 5: More About Triggers</a>.</p>
`
})
