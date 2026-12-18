// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/jobs-and-triggers", {
  ko: `<h2 id="the-quartz-api">Quartz API</h2>
<p>Quartz API의 주요 인터페이스 및 클래스는 다음과 같습니다.</p>
<ul>
<li>IScheduler - 스케줄러와 상호 작용하는 주요 API.</li>
<li>IJob - 스케줄러가 실행한 구성 요소에 의해 구현되는 인터페이스.</li>
<li>IJobDetail - 작업의 인스턴스를 정의하는 데 사용됩니다.</li>
<li>ITrigger - 주어진 작업이 실행될 때 일정을 정의하는 구성 요소.</li>
<li><code>JobBuilder</code> - <code>JobDetail</code> 인스턴스를 정의/구축하기 위해 사용되며, 작업의 인스턴스를 정의합니다.</li>
<li><code>TriggerBuilder</code> - Trigger 인스턴스를 정의/build하기 위해 사용됩니다.</li>
</ul>
<p>읽을 수 있는 술에 대한이 튜토리얼에서 다음과 같은 용어는 교환 할 수 있습니다 : IScheduler 및 Scheduler, IJob 및 작업, I<code>JobDetail</code> 및 <code>JobDetail</code>, ITrigger 및 Trigger.</p>
<p><strong>Scheduler</strong>의 수명주기는 <strong>SchedulerFactory</strong>을 통해 생성되고 Shutdown() 메소드에 호출됩니다. IScheduler 인터페이스를 생성하면 추가, 제거 및 목록 작업 및 트리거를 사용하여 다른 스케줄링 관련 작업을 수행 할 수 있습니다 (예 : 트리거를 포장). 그러나, Scheduler는 실제로 수업 1에서 보이는 것처럼 시작될 때까지 트리거 (execute job)에 행동하지 않을 것입니다. <a href="#/quartz-2.x/tutorial/using-quartz">↗ 1강 · Quartz 사용하기</a></p>
<p>Quartz은 도메인 특정 언어 (또는 DSL)을 정의하는 "빌더" 클래스를 제공하며 때로는 "플래시 인터페이스"라고도합니다. 이전 수업에서 예를 본 다음의 부분을 다시 제시합니다.</p>
<pre data-lang="csharp"><code> // define the job and tie it to our HelloJob class
 IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
  .WithIdentity("myJob", "group1") // name "myJob", group "group1"
  .Build();
  
 // Trigger the job to run now, and then every 40 seconds
 ITrigger trigger = TriggerBuilder.Create()
  .WithIdentity("myTrigger", "group1")
  .StartNow()
  .WithSimpleSchedule(x =&gt; x
   .WithIntervalInSeconds(40)
   .RepeatForever())            
  .Build();
  
 // Tell Quartz to schedule the job using our trigger
 sched.scheduleJob(job, trigger);</code></pre>
<p>작업 정의를 구축하는 코드의 블록은 <code>JobBuilder</code>을 사용하여 플런트 인터페이스를 사용하여 제품을 만들 수 있습니다. IJobDetail. 마찬가지로 트리거를 구축하는 코드의 블록은 트리거 유형에 특정 <code>TriggerBuilder</code>의 유창한 인터페이스 및 확장 방법을 사용하여 사용됩니다. 가능한 일정 확장 방법은 다음과 같습니다:</p>
<ul>
<li>WithCalendarIntervalSchedule</li>
<li>WithCronSchedule</li>
<li>WithDailyTimeIntervalSchedule</li>
<li>WithSimpleSchedule</li>
</ul>
<p><code>DateBuilder</code> 클래스는 <code>DateTimeOffset</code> 인스턴스를 쉽게 구성하는 다양한 방법을 포함합니다. 특정 시점에 (다음 시간도 나타내는 날짜와 같은 - 또는 다른 단어 10:00:00 경우 현재 9:43:27).</p>
<h2 id="jobs-and-triggers">작업과 트리거</h2>
<p>작업은 IJob 인터페이스를 구현하는 클래스입니다. 즉, 하나의 간단한 방법만 가지고 있습니다.</p>
<p><strong>IJob 인터페이스</strong></p>
<pre data-lang="csharp"><code>    namespace Quartz
    {
        public interface IJob
        {
            void Execute(JobExecutionContext context);
        }
    }</code></pre>
<p>작업의 트리거 실행 (때에 더 많은), 실행 (..) 방법은 스케줄러의 노동자 스레드 중 하나에 의해 호출됩니다. 이 메소드에 전달되는 <code>JobExecutionContext</code> 객체는 "run-time" 환경에 대한 정보를 제공하는 작업 인스턴스를 제공합니다. 실행되는 Scheduler에 핸들, 실행을 트리거하는 트리거에 핸들, 작업의 <code>JobDetail</code> 객체 및 다른 항목.</p>
<p><code>JobDetail</code> 객체는 <code>Quartz.NET</code> 클라이언트(당신의 프로그램)에 의해 생성됩니다. 작업에 대한 다양한 속성 설정뿐만 아니라 <code>JobDataMap</code>, 이는 작업 클래스의 주어진 인스턴스에 대한 상태 정보를 저장하는 데 사용할 수 있습니다. 그것은 필수적으로 일 인스턴스의 정의, 그리고 다음 레슨에서 더 자세히 논의됩니다.</p>
<p>Trigger 개체는 작업의 실행 (또는 'firing')을 트리거하는 데 사용됩니다. 일을 계획하고 싶을 때, 당신은 트리거와 'tune'의 속성을 즉시 수행 할 수 있습니다. 트리거는 또한 <code>JobDataMap</code>과 관련이있을 수 있습니다 - 이것은 트리거의 실행에 특정한 작업에 매개 변수를 전달하는 데 유용합니다. 다른 트리거 유형의 손이 있는 Quartz 배, 그러나 가장 통용되는 유형은 <code>SimpleTrigger</code> (interface I<code>SimpleTrigger</code>)와 <code>CronTrigger</code> (interface I<code>CronTrigger</code>)입니다.</p>
<p><code>SimpleTrigger</code>은 'one-shot' 실행 (시간에 주어진 순간에 작업의 단일 실행)을 필요로하거나 주어진 시간에 작업을 불릴 필요가 있다면, 실행 사이 T의 지연과 N 시간을 반복해야 합니다. <code>CronTrigger</code>는 캘린더와 같은 일정을 기반으로 트리거 할 경우 유용합니다. "언론에서 금요일"또는 "매달 10 일 15:15"과 같은 "모든 달의 10 일"과 같은.</p>
<p>왜 작업과 트리거? 많은 작업 스케줄러는 일과 트리거의 분리되지 않습니다. 일부 작은 작업 식별자와 함께 '작업'을 간단히 실행 시간 (또는 일정) 정의합니다. 다른 사람은 Quartz의 일과 트리거 목표의 조합 같이 다량 입니다. Quartz 개발 동안, 우리는 일정과 그 일정에 수행 할 작업 사이의 분리를 만드는 감각을 결정했다. 이것은 많은 혜택을 얻고 있습니다.</p>
<p>예를 들어, 작업은 트리거의 작업 스케줄러에 생성하고 저장 할 수 있으며, 많은 트리거는 동일한 작업과 관련 될 수 있습니다. 이 느슨한 코업의 또 다른 이점은 그들의 관련 트리거가 만료된 후에 스케줄러에서 남아있는 일을 구성하는 능력입니다, 그래서 나중에 재개 될 수 있다, 그것을 재 정의하지 않고. 또한, 관련 작업을 재 정의하지 않고 트리거를 수정하거나 교체 할 수 있습니다.</p>
<h2 id="identities">식별자</h2>
<p>작업과 삼투는 Quartz 스케줄러에 등록되어 있는 것과 같이 키 식별을 합니다. 작업과 삼투어의 열쇠 (<code>JobKey</code>와 <code>TriggerKey</code>)는 "작업"과 "주요 작업"과 같은 범주로 나누어질 수있는 '그룹'으로 배치 할 수 있습니다. 작업의 열쇠의 이름 부분 또는 트리거는 그룹 안에 독특해야 합니다</p>
<ul>
<li>또는 다른 단어에서, 작업 또는 트리거의 완전한 키 (또는 식별자)는 이름과 그룹의 화합물입니다.</li>
</ul>
<p>이제는 작업과 트리거가 무엇인지에 대한 일반적인 아이디어가 있습니다. 제 3과 제 3과 제 4과 제 4과제에 대해 더 많은 정보를 얻을 수 있습니다. 트리거에 대해 더 알아보기 <a href="#/quartz-2.x/tutorial/more-about-jobs">↗ 3강 · 작업과 JobDetail 자세히 보기</a> <a href="#/quartz-2.x/tutorial/more-about-triggers">↗ 4강 · 트리거 자세히 보기</a></p>
`,
  en: `<h2 id="the-quartz-api">The Quartz API</h2>
<p>The key interfaces and classes of the Quartz API are:</p>
<ul>
<li>IScheduler - the main API for interacting with the scheduler.</li>
<li>IJob - an interface to be implemented by components that you wish to have executed by the scheduler.</li>
<li>IJobDetail - used to define instances of Jobs.</li>
<li>ITrigger - a component that defines the schedule upon which a given Job will be executed.</li>
<li>JobBuilder - used to define/build JobDetail instances, which define instances of Jobs.</li>
<li>TriggerBuilder - used to define/build Trigger instances.</li>
</ul>
<p>In this tutorial for readability's sake following terms are used interchangeably: IScheduler and Scheduler, IJob and Job, IJobDetail and JobDetail, ITrigger and Trigger.</p>
<p>A <strong>Scheduler</strong>'s life-cycle is bounded by it's creation, via a <strong>SchedulerFactory</strong> and a call to its Shutdown() method.
Once created the IScheduler interface can be used to add, remove, and list Jobs and Triggers, and perform other scheduling-related operations (such as pausing a trigger).
However, the Scheduler will not actually act on any triggers (execute jobs) until it has been started with the Start() method, as shown in <a href="#/quartz-2.x/tutorial/using-quartz">Lesson 1</a>.</p>
<p>Quartz provides "builder" classes that define a Domain Specific Language (or DSL, also sometimes referred to as a "fluent interface"). In the previous lesson you saw an example of it, which we present a portion of here again:</p>
<pre data-lang="csharp"><code> // define the job and tie it to our HelloJob class
 IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
  .WithIdentity("myJob", "group1") // name "myJob", group "group1"
  .Build();
  
 // Trigger the job to run now, and then every 40 seconds
 ITrigger trigger = TriggerBuilder.Create()
  .WithIdentity("myTrigger", "group1")
  .StartNow()
  .WithSimpleSchedule(x =&gt; x
   .WithIntervalInSeconds(40)
   .RepeatForever())            
  .Build();
  
 // Tell Quartz to schedule the job using our trigger
 sched.scheduleJob(job, trigger);</code></pre>
<p>The block of code that builds the job definition is using JobBuilder using fluent interface to create the product, IJobDetail.
Likewise, the block of code that builds the trigger is using TriggerBuilder's fluent interface and extension methods that are specific to given trigger type.
Possible schedule extension methods are:</p>
<ul>
<li>WithCalendarIntervalSchedule</li>
<li>WithCronSchedule</li>
<li>WithDailyTimeIntervalSchedule</li>
<li>WithSimpleSchedule</li>
</ul>
<p>The DateBuilder class contains various methods for easily constructing DateTimeOffset instances for particular points in time (such as a date that represents the next even hour - or in other words 10:00:00 if it is currently 9:43:27).</p>
<h2 id="jobs-and-triggers">Jobs and Triggers</h2>
<p>A Job is a class that implements the IJob interface, which has only one simple method:</p>
<p><strong>IJob Interface</strong></p>
<pre data-lang="csharp"><code>    namespace Quartz
    {
        public interface IJob
        {
            void Execute(JobExecutionContext context);
        }
    }</code></pre>
<p>When the Job's trigger fires (more on that in a moment), the Execute(..) method is invoked by one of the scheduler's worker threads.
The JobExecutionContext object that is passed to this method provides the job instance with information about its "run-time" environment -
a handle to the Scheduler that executed it, a handle to the Trigger that triggered the execution, the job's JobDetail object, and a few other items.</p>
<p>The JobDetail object is created by the Quartz.NET client (your program) at the time the Job is added to the scheduler.
It contains various property settings for the Job, as well as a JobDataMap, which can be used to store state information for a given instance of your job class.
It is essentially the definition of the job instance, and is discussed in further detail in the next lesson.</p>
<p>Trigger objects are used to trigger the execution (or 'firing') of jobs. When you wish to schedule a job, you instantiate a trigger and 'tune' its properties
to provide the scheduling you wish to have. Triggers may also have a JobDataMap associated with them - this is useful to passing parameters to a
Job that are specific to the firings of the trigger. Quartz ships with a handful of different trigger types, but the most commonly used types
are SimpleTrigger (interface ISimpleTrigger) and CronTrigger (interface ICronTrigger).</p>
<p>SimpleTrigger is handy if you need 'one-shot' execution (just single execution of a job at a given moment in time), or if you need to fire a job at a given time,
and have it repeat N times, with a delay of T between executions. CronTrigger is useful if you wish to have triggering based on calendar-like schedules -
such as "every Friday, at noon" or "at 10:15 on the 10th day of every month."</p>
<p>Why Jobs AND Triggers? Many job schedulers do not have separate notions of jobs and triggers. Some define a 'job' as simply an execution time (or schedule)
along with some small job identifier. Others are much like the union of Quartz's job and trigger objects. While developing Quartz, we decided that it made sense
 to create a separation between the schedule and the work to be performed on that schedule. This has (in our opinion) many benefits.</p>
<p>For example, Jobs can be created and stored in the job scheduler independent of a trigger, and many triggers can be associated with the same job.
Another benefit of this loose-coupling is the ability to configure jobs that remain in the scheduler after their associated triggers have expired,
so that that it can be rescheduled later, without having to re-define it. It also allows you to modify or replace a trigger without having to re-define
its associated job.</p>
<h2 id="identities">Identities</h2>
<p>Jobs and Triggers are given identifying keys as they are registered with the Quartz scheduler.
The keys of Jobs and Triggers (JobKey and TriggerKey) allow them to be placed into 'groups' which can be useful for organizing your jobs and
 triggers into categories such as "reporting jobs" and "maintenance jobs". The name portion of the key of a job or trigger must be unique within the group</p>
<ul>
<li>or in other words, the complete key (or identifier) of a job or trigger is the compound of the name and group.</li>
</ul>
<p>You now have a general idea about what Jobs and Triggers are, you can learn more about them in
<a href="#/quartz-2.x/tutorial/more-about-jobs">Lesson 3: More About Jobs &amp; JobDetails</a> and <a href="#/quartz-2.x/tutorial/more-about-triggers">Lesson 4: More About Triggers</a></p>
`
})
