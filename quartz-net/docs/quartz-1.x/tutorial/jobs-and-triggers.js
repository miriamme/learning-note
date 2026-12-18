// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-1.x/tutorial/jobs-and-triggers", {
  ko: `<p>이전에 언급했듯이, IJob 인터페이스를 구현하여 스케줄러가 .NET 구성 요소를 실행할 수 있습니다. 여기서는 인터페이스입니다.</p>
<p><strong>IJob 인터페이스</strong></p>
<pre data-lang="csharp"><code>    namespace Quartz
    {
        public interface IJob
        {
            void Execute(JobExecutionContext context);
        }
    }</code></pre>
<p>작업의 트리거가 실행을 일 때 (그 순간에 더), 실행 (..) 방법은 스케줄러에 의해 부과됩니다. 이 메소드에 전달되는 <code>JobExecutionContext</code> 객체는 "run-time" 환경에 대한 정보를 제공하는 작업 인스턴스를 제공합니다. 실행되는 IScheduler에 핸들, 실행을 트리거하는 트리거에 핸들, 작업의 <code>JobDetail</code> 객체 및 다른 몇 항목.</p>
<p><code>JobDetail</code> 객체는 <code>Quartz.NET</code> 클라이언트(당신의 프로그램)에 의해 생성됩니다. 작업에 대한 다양한 속성 설정뿐만 아니라 <code>JobDataMap</code>, 이는 작업 클래스의 주어진 인스턴스에 대한 상태 정보를 저장하는 데 사용할 수 있습니다.</p>
<p>Trigger 개체는 작업의 실행 (또는 'firing')을 트리거하는 데 사용됩니다. 일을 계획하고 싶을 때, 당신은 트리거와 'tune'의 속성을 즉시 수행 할 수 있습니다. 트리거는 또한 <code>JobDataMap</code>과 관련이있을 수 있습니다 - 이것은 트리거의 실행에 특정한 작업에 매개 변수를 전달하는 데 유용합니다. 다른 트리거 유형의 손이 달린 <code>Quartz.NET</code> 배, 그러나 가장 일반적으로 사용되는 유형은 <code>SimpleTrigger</code> 및 <code>CronTrigger</code>입니다.</p>
<p><code>SimpleTrigger</code>은 'one-shot' 실행 (시간에 주어진 순간에 작업의 단일 실행)을 필요로하거나 주어진 시간에 작업을 불릴 필요가 있다면, 실행 사이 T의 지연과 N 시간을 반복해야 합니다. <code>CronTrigger</code>는 캘린더와 같은 일정을 기반으로 트리거 할 경우 유용합니다. "언론에서 금요일"또는 "매달 10 일 15:15"과 같은 "모든 달의 10 일"과 같은.</p>
<h2 id="why-jobs-and-triggers">왜 작업과 트리거?</h2>
<p>많은 작업 스케줄러는 일과 트리거의 분리되지 않습니다. 일부 작은 작업 식별자와 함께 '작업'을 간단히 실행 시간 (또는 일정) 정의합니다. 다른 사람은 <code>Quartz.NET</code>의 일과 트리거 목표의 조합 같이 다량 입니다. Java를 위한 Quartz 개발 동안, Quartz 팀은 일정과 그 일정에 수행 할 작업 사이의 분리를 만드는 감각을 결정했습니다. 이것은 많은 혜택을 얻고 있습니다.</p>
<p>예를 들어, 작업은 트리거의 독립적 인 작업 스케줄러에서 생성하고 저장 할 수 있으며 많은 트리거는 동일한 작업과 관련 될 수 있습니다. 이 느슨한 코업의 또 다른 이점은 그들의 관련 트리거가 만료된 후에 스케줄러에서 남아있는 일을 구성하는 능력입니다, 그래서 나중에 재개 될 수 있다, 그것을 재 정의하지 않고. 또한, 관련 작업을 재 정의하지 않고 트리거를 수정하거나 교체 할 수 있습니다.</p>
<h2 id="identifiers">Identifiers</h2>
<p>작업 및 트리거는 <code>Quartz.NET</code> 스케줄러에 등록되어 있는 것과 같이 이름을 식별합니다. 작업과 트리거는 또한 당신의 일을 조직하고 나중에 정비를 위한 종류로 트리거를 카테고리로 낙관할 수 있는 '그룹'로 둘 수 있습니다. 작업의 이름 또는 트리거는 그룹 내에서 고유해야 합니다 - 또는 다른 단어, 작업의 진정한 식별자 또는 트리거의 이름은 이름 + 그룹입니다. 작업 또는 트리거 'null'의 그룹을 떠날 경우 지정된 <code>SchedulerConstants</code>.<code>DefaultGroup</code>를 가지고와 동일합니다.</p>
<p>이제는 작업과 트리거가 무엇인지에 대한 일반적인 아이디어가 있습니다. 제 3과 제 3과 제 4과 제 4과제에 대해 더 많은 정보를 얻을 수 있습니다. 트리거에 대해 더 알아보기 <a href="#/quartz-1.x/tutorial/more-about-jobs">↗ 3강 · 작업과 JobDetail 자세히 보기</a> <a href="#/quartz-1.x/tutorial/more-about-triggers">↗ 4강 · 트리거 자세히 보기</a></p>
`,
  en: `<p>As mentioned previously, you can make .NET component executable by the scheduler simply by making it
implement the IJob interface. Here is the interface:</p>
<p><strong>IJob Interface</strong></p>
<pre data-lang="csharp"><code>    namespace Quartz
    {
        public interface IJob
        {
            void Execute(JobExecutionContext context);
        }
    }</code></pre>
<p>In case you couldn't guess, when the job's trigger fires (more on that in a moment), the Execute(..) method
is invoked by the scheduler. The JobExecutionContext object that is passed to this method provides
the job instance with information about its "run-time" environment - a handle to the IScheduler that executed it,
a handle to the Trigger that triggered the execution, the job's JobDetail object, and a few other items.</p>
<p>The JobDetail object is created by the Quartz.NET client (your program) at the time the Job is added
to the scheduler. It contains various property settings for the Job, as well as a JobDataMap, which can be used
to store state information for a given instance of your job class.</p>
<p>Trigger objects are used to trigger the execution (or 'firing') of jobs. When you wish to schedule a job,
you instantiate a trigger and 'tune' its properties to provide the scheduling you wish to have.
Triggers may also have a JobDataMap associated with them - this is useful to passing parameters to a Job
that are specific to the firings of the trigger. Quartz.NET ships with a handful of different trigger types,
but the most commonly used types are SimpleTrigger and CronTrigger.</p>
<p>SimpleTrigger is handy if you need 'one-shot' execution (just single execution of a job at a given moment in time),
or if you need to fire a job at a given time, and have it repeat N times, with a delay of T between executions.
CronTrigger is useful if you wish to have triggering based on calendar-like schedules - such as "every Friday,
at noon" or "at 10:15 on the 10th day of every month."</p>
<h2 id="why-jobs-and-triggers">Why Jobs AND Triggers?</h2>
<p>Many job schedulers do not have separate notions of jobs and triggers. Some define a 'job' as simply an
execution time (or schedule) along with some small job identifier. Others are much like the union
of Quartz.NET's job and trigger objects. While developing Quartz for Java, Quartz team decided that it made sense to create
a separation between the schedule and the work to be performed on that schedule. This has (in our opinion)
many benefits.</p>
<p>For example, jobs can be created and stored in the job scheduler independent of a trigger, and many triggers
can be associated with the same job. Another benefit of this loose-coupling is the ability to configure jobs
that remain in the scheduler after their associated triggers have expired, so that that it can be rescheduled
later, without having to re-define it. It also allows you to modify or replace a trigger without having to
re-define its associated job.</p>
<h2 id="identifiers">Identifiers</h2>
<p>Jobs and Triggers are given identifying names as they are registered with the Quartz.NET scheduler.
Jobs and triggers can also be placed into 'groups' which can be useful for organizing your jobs and triggers
into categories for later maintenance. The name of a job or trigger must be unique within its group - or in other
words, the true identifier of a job or trigger is its name + group. If you leave the group of the
Job or Trigger 'null', it is equivalent to having specified SchedulerConstants.DefaultGroup.</p>
<p>You now have a general idea about what Jobs and Triggers are, you can learn more about them in
<a href="#/quartz-1.x/tutorial/more-about-jobs">Lesson 3: More About Jobs &amp; JobDetails</a> and <a href="#/quartz-1.x/tutorial/more-about-triggers">Lesson 4: More About Triggers</a></p>
`
})
