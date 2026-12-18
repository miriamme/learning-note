// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/overview", {
  ko: `<h2 id="the-quartz-api">Quartz API</h2>
<p>Quartz API의 주요 인터페이스 및 클래스:</p>
<table>
<thead>
<tr>
<th>타입</th>
<th>제품정보</th>
</tr>
</thead>
<tbody><tr>
<td><code>IScheduler</code></td>
<td>스케줄러와 상호작용하는 핵심 API</td>
</tr>
<tr>
<td><code>IJob</code></td>
<td>구성 요소에 의해 구현 스케줄러 실행</td>
</tr>
<tr>
<td><code>IJobDetail</code></td>
<td>작업의 인스턴스를 정의합니다.</td>
</tr>
<tr>
<td><code>ITrigger</code></td>
<td>작업이 실행되는 일정을 정의합니다. 작업은 여러 트리거가있을 수 있습니다.</td>
</tr>
<tr>
<td><code>JobBuilder</code></td>
<td><code>JobDetail</code> 인스턴스를 빌드하여 작업의 인스턴스를 정의합니다.</td>
</tr>
<tr>
<td><code>TriggerBuilder</code></td>
<td>Trigger 인스턴스를 빌드합니다.</td>
</tr>
<tr>
<td><code>SchedulerBuilder</code></td>
<td>스케줄러 인스턴스를 빌드; Quartz 3.1 이상 필요</td>
</tr>
</tbody></table>
<p>이 튜토리얼은 <code>IScheduler</code> 및 <code>Scheduler</code>, <code>IJob</code> 및 <code>Job</code>, <code>IJobDetail</code> 및 <code>JobDetail</code>, <code>ITrigger</code> 및 <code>Trigger</code>을 교환 할 수 있습니다.</p>
<p><code>Scheduler</code>은 <code>SchedulerFactory</code>가 <code>Shutdown()</code> 방식이 호출될 때까지 생성에서 살아갑니다. 생성되면 <code>IScheduler</code> 인터페이스는 추가, 제거 및 목록 작업 및 트리거를 할 수 있으며 다른 스케줄링 작업을 수행 (예 : 트리거를 포장). <code>Scheduler</code>은 <code>Start()</code>로 시작될 때까지 모든 트리거 (완료 작업)에 행동하지 않습니다. <a href="#/quartz-3.x/tutorial/using-quartz">↗ Quartz 사용하기</a></p>
<p>Quartz의 "빌더" 클래스는 유창한 인터페이스 (A Domain Specific Language, 또는 DSL)를 형성합니다. 이전 수업에서:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity(name: "myJob", group: "group1")
    .Build();
    
// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity(name: "myTrigger", group: "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(40)
        .RepeatForever())            
    .Build();

var sched = scheduleFactory.GetScheduler();

// Tell Quartz to schedule the job using our trigger
await sched.ScheduleJob(job, trigger);</code></pre>
<p><code>JobBuilder</code>은 <code>IJobDetail</code>를 만들고 <code>TriggerBuilder</code>의 유창한 인터페이스는 트리거를 만듭니다.</p>
<p>일정 연장 방법은 다음과 같습니다:</p>
<ul>
<li><code>WithCalendarIntervalSchedule</code></li>
<li><code>WithCronSchedule</code></li>
<li><code>WithDailyTimeIntervalSchedule</code></li>
<li><code>WithRecurrenceSchedule</code>: <a href="#/quartz-3.x/tutorial/recurrencetrigger">RFC 5545 RRULE</a>을 사용하여 복잡한 패턴을 "2 월요일"(Quartz 3.18+)</li>
<li><code>WithSimpleSchedule</code></li>
</ul>
<p><code>DateBuilder</code>은 다음 시간 (10 : 00)과 같은 특정 지점에 대한 <code>DateTimeOffset</code> 인스턴스를 구축하기위한 방법을 가지고 있습니다. 9 : 43 : 27).</p>
`,
  en: `<h2 id="the-quartz-api">The Quartz API</h2>
<p>The key interfaces and classes of the Quartz API:</p>
<table>
<thead>
<tr>
<th>Type</th>
<th>Purpose</th>
</tr>
</thead>
<tbody><tr>
<td><code>IScheduler</code></td>
<td>the main API for interacting with the scheduler</td>
</tr>
<tr>
<td><code>IJob</code></td>
<td>implemented by components the scheduler executes</td>
</tr>
<tr>
<td><code>IJobDetail</code></td>
<td>defines instances of Jobs</td>
</tr>
<tr>
<td><code>ITrigger</code></td>
<td>defines the schedule on which a Job executes; a job can have several triggers</td>
</tr>
<tr>
<td><code>JobBuilder</code></td>
<td>builds JobDetail instances, which define instances of Jobs</td>
</tr>
<tr>
<td><code>TriggerBuilder</code></td>
<td>builds Trigger instances</td>
</tr>
<tr>
<td><code>SchedulerBuilder</code></td>
<td>builds scheduler instances; requires Quartz 3.1 or later</td>
</tr>
</tbody></table>
<p>This tutorial uses <code>IScheduler</code> and <code>Scheduler</code>, <code>IJob</code> and <code>Job</code>, <code>IJobDetail</code> and <code>JobDetail</code>, <code>ITrigger</code> and <code>Trigger</code> interchangeably.</p>
<p>A <code>Scheduler</code> lives from its creation by a <code>SchedulerFactory</code> until its <code>Shutdown()</code> method is called. Once created, the <code>IScheduler</code> interface can add, remove and list Jobs and Triggers, and perform other scheduling operations (such as pausing a trigger). The Scheduler does not act on any triggers (execute jobs) until it is started with <code>Start()</code>, as shown in <a href="#/quartz-3.x/tutorial/using-quartz">Lesson 1</a>.</p>
<p>Quartz's "builder" classes form a fluent interface (a Domain Specific Language, or DSL). From the previous lesson:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity(name: "myJob", group: "group1")
    .Build();
    
// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity(name: "myTrigger", group: "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithIntervalInSeconds(40)
        .RepeatForever())            
    .Build();

var sched = scheduleFactory.GetScheduler();

// Tell Quartz to schedule the job using our trigger
await sched.ScheduleJob(job, trigger);</code></pre>
<p><code>JobBuilder</code> creates the <code>IJobDetail</code>, and <code>TriggerBuilder</code>'s fluent interface creates the trigger.</p>
<p>The schedule extension methods are:</p>
<ul>
<li><code>WithCalendarIntervalSchedule</code></li>
<li><code>WithCronSchedule</code></li>
<li><code>WithDailyTimeIntervalSchedule</code></li>
<li><code>WithRecurrenceSchedule</code>: uses <a href="#/quartz-3.x/tutorial/recurrencetrigger">RFC 5545 RRULE</a> for complex patterns like "2nd Monday of the month" (Quartz 3.18+)</li>
<li><code>WithSimpleSchedule</code></li>
</ul>
<p><code>DateBuilder</code> has methods for building <code>DateTimeOffset</code> instances for particular points in time, such as the next even hour (10:00:00 if it is now 9:43:27).</p>
`
})
