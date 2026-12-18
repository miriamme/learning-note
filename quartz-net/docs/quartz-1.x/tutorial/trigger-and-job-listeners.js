// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-1.x/tutorial/trigger-and-job-listeners", {
  ko: `<p>Listeners는 스케줄러 내에서 발생하는 사건에 따라 작업을 수행하도록 만드는 객체입니다. <code>TriggerListeners</code>은 아마 추측 할 수 있으므로 트리거와 관련된 이벤트를 수신하고 <code>JobListeners</code>는 작업과 관련된 이벤트를받습니다.</p>
<p>트리거 관련 사건은 다음을 포함합니다: 트리거 실행, 트리거 mis-firings (이 문서의 "트리거" 섹션에서 분리해), 및 트리거 완료 (이 트리거에 의해 불린 일은 완료됩니다).</p>
<p><strong>ITriggerListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>    public interface ITriggerListener
    {
         string Name { get; }
         
         void TriggerFired(Trigger trigger, JobExecutionContext context);
         
         bool VetoJobExecution(Trigger trigger, JobExecutionContext context);
         
         void TriggerMisfired(Trigger trigger);
         
         void TriggerComplete(Trigger trigger, JobExecutionContext context, int triggerInstructionCode);
    }</code></pre>
<p>직무 관련 행사에는 다음과 같습니다. 작업이 실행될 수 있는 알림 및 작업이 완료된 실행될 때 알림.</p>
<p><strong>IJobListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>    public interface IJobListener
    {
        string Name { get; }
    
        void JobToBeExecuted(JobExecutionContext context);
    
        void JobExecutionVetoed(JobExecutionContext context);
    
        void JobWasExecuted(JobExecutionContext context, JobExecutionException jobException);
    } </code></pre>
<h2 id="using-your-own-listeners">자신의 인스트럭터를 사용하여</h2>
<p>리스너를 만들려면, 단순히 ITriggerListener 및/또는 IJobListener 인터페이스를 구현하는 객체를 만듭니다. Listeners는 그 때 런타임 동안 스케줄러에 등록되며, 이름(또는 그 이름)을 통해 자신의 이름을 광고해야 합니다. 인가자는 "글로벌"또는 "non-global"로 등록 할 수 있습니다. 글로벌 리스너들은 모든 트리거/작업을 위한 이벤트를 받고, 비글로벌 리스너는 <code>GetTriggerListenerNames</code>() 또는 <code>GetJobListenerNames</code>() 속성에서 리스너를 명시적으로 이름을 명시적으로 지정하는 특정 트리거/문제에만 이벤트를 받습니다.</p>
<p>위에서 설명한 대로, 리스너는 런타임 동안 스케줄러에 등록되며, 작업과 트리거와 함께 <code>JobStore</code>에 저장되지 않습니다. 작업과 트리거는 그와 함께 저장된 관련 리스너의 이름을 가지고 있습니다. Hence, 각 시간의 애플리케이션은 실행, 리스너는 스케줄러에 등록해야 합니다.</p>
<p><code>JobListener</code>을 Scheduler에 추가합니다.</p>
<pre data-lang="csharp"><code>    scheduler.AddGlobalJobListener(myJobListener);</code></pre>
<p>설명하거나.</p>
<pre data-lang="csharp"><code>    scheduler.AddJobListener(myJobListener);</code></pre>
<p>Listeners는 대부분의 사용자의 <code>Quartz.NET</code>에 의해 사용되지 않지만, 응용 요건이 적용되지 않는 작업 자체가 명시적으로 언급하지 않고 이벤트의 알림에 대한 필요성을 만들 때 편리합니다.</p>
`,
  en: `<p>Listeners are objects that you create to perform actions based on events occurring within the scheduler.
As you can probably guess, TriggerListeners receive events related to triggers, and JobListeners receive events related to jobs.</p>
<p>Trigger-related events include: trigger firings, trigger mis-firings (discussed in the "Triggers" section of this document),
and trigger completions (the jobs fired off by the trigger is finished).</p>
<p><strong>The ITriggerListener Interface</strong></p>
<pre data-lang="csharp"><code>    public interface ITriggerListener
    {
         string Name { get; }
         
         void TriggerFired(Trigger trigger, JobExecutionContext context);
         
         bool VetoJobExecution(Trigger trigger, JobExecutionContext context);
         
         void TriggerMisfired(Trigger trigger);
         
         void TriggerComplete(Trigger trigger, JobExecutionContext context, int triggerInstructionCode);
    }</code></pre>
<p>Job-related events include: a notification that the job is about to be executed, and a notification when the job has completed execution.</p>
<p><strong>The IJobListener Interface</strong></p>
<pre data-lang="csharp"><code>    public interface IJobListener
    {
        string Name { get; }
    
        void JobToBeExecuted(JobExecutionContext context);
    
        void JobExecutionVetoed(JobExecutionContext context);
    
        void JobWasExecuted(JobExecutionContext context, JobExecutionException jobException);
    } </code></pre>
<h2 id="using-your-own-listeners">Using Your Own Listeners</h2>
<p>To create a listener, simply create an object the implements either the ITriggerListener and/or IJobListener interface.
Listeners are then registered with the scheduler during run time, and must be given a name (or rather, they must advertise their own
name via their Name property. Listeners can be registered as either "global" or "non-global".
Global listeners receive events for ALL triggers/jobs, and non-global listeners receive events only for the specific triggers/jobs that
explicitly name the listener in their GetTriggerListenerNames() or GetJobListenerNames() properties.</p>
<p>As described above, listeners are registered with the scheduler during run time, and are NOT stored in the JobStore along with the jobs and triggers.
The jobs and triggers only have the names of the related listeners stored with them. Hence, each time your application runs, the listeners
need to be re-registered with the scheduler.</p>
<p><strong>Adding a JobListener to the Scheduler</strong></p>
<pre data-lang="csharp"><code>    scheduler.AddGlobalJobListener(myJobListener);</code></pre>
<p>or</p>
<pre data-lang="csharp"><code>    scheduler.AddJobListener(myJobListener);</code></pre>
<p>Listeners are not used by most users of Quartz.NET, but are handy when application requirements create the need
for the notification of events, without the Job itself explicitly notifying the application.</p>
`
})
