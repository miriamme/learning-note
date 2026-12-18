// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/trigger-and-job-listeners", {
  ko: `<p>인스트럭터는 스케줄러에서 활동합니다. <code>TriggerListeners</code>는 트리거 이벤트를받습니다. <code>JobListeners</code>는 작업 이벤트를받습니다. 애플리케이션이 그것을 지적하지 않고 이벤트의 통지를 할 때 그들을 사용; 대부분의 사용자는 그들을 필요로하지 않습니다.</p>
<p>트리거 사건: 실행, 불 (트리거에 관하여 더 많은 것을 보십시오), 및 완료 (트리거에 의해 실행된 일은 완료했습니다). <a href="#/quartz-3.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></p>
<blockquote class="danger">
<p><strong>DANGER</strong> 당신의 트리거 및 일 리스너는 예외를 던지지 않아야합니다 (시험을 사용) 내부 문제를 스스로 처리해야 합니다. 리스너 알림이 실패할 때, Quartz은 리스너의 필요한 논리가 완료된지 여부를 알려지지 않으며, 작업이 갇혀질 수 있습니다.</p>
</blockquote>
<p><strong>ITriggerListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>public interface ITriggerListener
{
  string Name { get; }
  
  Task TriggerFired(ITrigger trigger, IJobExecutionContext context);
  
  Task&lt;bool&gt; VetoJobExecution(ITrigger trigger, IJobExecutionContext context);
  
  Task TriggerMisfired(ITrigger trigger);
  
  Task TriggerComplete(ITrigger trigger, IJobExecutionContext context, int triggerInstructionCode);
}</code></pre>
<p>작업: 작업은 실행될 정도이며, 작업은 완료된 실행을 가지고 있습니다.</p>
<p><strong>IJobListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>public interface IJobListener
{
 string Name { get; }

 Task JobToBeExecuted(IJobExecutionContext context);

 Task JobExecutionVetoed(IJobExecutionContext context);

 Task JobWasExecuted(IJobExecutionContext context, JobExecutionException jobException);
} </code></pre>
<h2 id="using-your-own-listeners">자신의 인스트럭터를 사용하여</h2>
<p>리스너는 <code>ITriggerListener</code> 및/또는 <code>IJobListener</code>를 구현하거나 <code>JobListenerSupport</code> 또는 <code>TriggerListenerSupport</code>을 확장하고 이벤트를 통해 필요한 것입니다. 그것은 그 이름 속성에서 이름을 반환해야 합니다.</p>
<p>스케줄러의 <code>ListenerManager</code>을 사용하여 실행 시간에 등록하는 리스너는 작업 / 트리거를 선택하여 리스너에게 이벤트를받습니다.</p>
<blockquote>
<p><strong>TIP</strong> 인스트럭터는 일반적으로 애플리케이션과 통합 포인트이기 때문에 <code>JobStore</code>에 저장되지 않습니다. 각번에 등록하면 앱이 실행됩니다.</p>
</blockquote>
<p><strong>특정 작업에 관심이있는 JobListener 추가 :</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, KeyMatcher&lt;JobKey&gt;.KeyEquals(new JobKey("myJobName", "myJobGroup")));</code></pre>
<p>특정 그룹의 모든 작업에 관심이있는 <code>JobListener</code>을 추가 :</p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup"));</code></pre>
<p><code>JobListener</code>을 추가하면 특정 그룹의 모든 작업에 관심이 있습니다.</p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener,
 OrMatcher&lt;JobKey&gt;.Or(GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup"), GroupMatcher&lt;JobKey&gt;.GroupEquals("yourGroup")));</code></pre>
<p>모든 작업에 관심이있는 <code>JobListener</code> 추가 :</p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, GroupMatcher&lt;JobKey&gt;.AnyGroup());</code></pre>
`,
  en: `<p>Listeners act on events in the scheduler. TriggerListeners receive trigger events; JobListeners receive job events. Use them when your application needs to be notified of events without the job notifying it; most users do not need them.</p>
<p>Trigger events: firings, misfires (see <a href="#/quartz-3.x/tutorial/more-about-triggers">More About Triggers</a>), and completions (the job fired by the trigger has finished).</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Your trigger and job listeners must never throw an exception (use a try-catch) and must handle internal problems themselves.
When a listener notification fails, Quartz cannot tell whether the listener's required logic completed, and jobs can get stuck.</p>
</blockquote>
<p><strong>The ITriggerListener Interface</strong></p>
<pre data-lang="csharp"><code>public interface ITriggerListener
{
  string Name { get; }
  
  Task TriggerFired(ITrigger trigger, IJobExecutionContext context);
  
  Task&lt;bool&gt; VetoJobExecution(ITrigger trigger, IJobExecutionContext context);
  
  Task TriggerMisfired(ITrigger trigger);
  
  Task TriggerComplete(ITrigger trigger, IJobExecutionContext context, int triggerInstructionCode);
}</code></pre>
<p>Job events: the job is about to be executed, and the job has completed execution.</p>
<p><strong>The IJobListener Interface</strong></p>
<pre data-lang="csharp"><code>public interface IJobListener
{
 string Name { get; }

 Task JobToBeExecuted(IJobExecutionContext context);

 Task JobExecutionVetoed(IJobExecutionContext context);

 Task JobWasExecuted(IJobExecutionContext context, JobExecutionException jobException);
} </code></pre>
<h2 id="using-your-own-listeners">Using Your Own Listeners</h2>
<p>A listener implements <code>ITriggerListener</code> and/or <code>IJobListener</code>, or extends <code>JobListenerSupport</code> or <code>TriggerListenerSupport</code> and overrides only the events it needs. It must return its name from its Name property.</p>
<p>Register listeners at run time with the scheduler's <code>ListenerManager</code>, together with a Matcher that selects the Jobs/Triggers the listener receives events for.</p>
<blockquote>
<p><strong>TIP</strong> 
Listeners are <strong>NOT</strong> stored in the JobStore with the jobs and triggers, because they are usually an integration point with your application.
Register them again each time your application runs.</p>
</blockquote>
<p><strong>Adding a JobListener that is interested in a particular job:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, KeyMatcher&lt;JobKey&gt;.KeyEquals(new JobKey("myJobName", "myJobGroup")));</code></pre>
<p><strong>Adding a JobListener that is interested in all jobs of a particular group:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup"));</code></pre>
<p><strong>Adding a JobListener that is interested in all jobs of two particular groups:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener,
 OrMatcher&lt;JobKey&gt;.Or(GroupMatcher&lt;JobKey&gt;.GroupEquals("myJobGroup"), GroupMatcher&lt;JobKey&gt;.GroupEquals("yourGroup")));</code></pre>
<p><strong>Adding a JobListener that is interested in all jobs:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddJobListener(myJobListener, GroupMatcher&lt;JobKey&gt;.AnyGroup());</code></pre>
`
})
