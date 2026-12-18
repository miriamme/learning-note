// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/scheduler-listeners", {
  ko: `<p><code>SchedulerListeners</code>는 <code>ITriggerListener</code>s와 <code>IJobListener</code>s와 같지만, 일정한 트리거 또는 작업의 반드시 아닌 일정한 이벤트를 수신합니다. 작업/trigger 추가 또는 제거, 스케줄러의 심각한 오류, 스케줄러 종료 및 기타.</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 일정 리스너는 예외를 받지 못하고 내부 문제를 스스로 처리해야 합니다. 리스너 알림이 실패할 때, Quartz은 리스너의 필요한 논리가 완료된지 알려지지 않으며, 예측할 수없는 상태로 끝날 수 없습니다.</p>
</blockquote>
<p><strong>ISchedulerListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>public interface ISchedulerListener
{
 Task JobScheduled(Trigger trigger);

 Task JobUnscheduled(string triggerName, string triggerGroup);

 Task TriggerFinalized(Trigger trigger);

 Task TriggersPaused(string triggerName, string triggerGroup);

 Task TriggersResumed(string triggerName, string triggerGroup);

 Task JobsPaused(string jobName, string jobGroup);

 Task JobsResumed(string jobName, string jobGroup);

 Task SchedulerError(string msg, SchedulerException cause);

 Task SchedulerShutdown();
} </code></pre>
<p><code>ISchedulerListener</code>을 구현하는 모든 객체는 스케줄러 <code>ListenerManager</code>로 등록할 수 있습니다.</p>
<p><strong>SchedulerListener 추가:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddSchedulerListener(mySchedListener);</code></pre>
<p><code>SchedulerListener</code> 제거 :</p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.RemoveSchedulerListener(mySchedListener);</code></pre>
`,
  en: `<p>SchedulerListeners are like <code>ITriggerListener</code>s and <code>IJobListener</code>s, but receive events of the scheduler itself, not necessarily of a specific trigger or job: a job/trigger added or removed, a serious error in the scheduler, the scheduler shutting down, and others.</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Your scheduler listeners must never throw an exception (use a try-catch) and must handle internal problems themselves.
When a listener notification fails, Quartz cannot tell whether the listener's required logic completed, and can end up in an unpredictable state.</p>
</blockquote>
<p><strong>The ISchedulerListener Interface</strong></p>
<pre data-lang="csharp"><code>public interface ISchedulerListener
{
 Task JobScheduled(Trigger trigger);

 Task JobUnscheduled(string triggerName, string triggerGroup);

 Task TriggerFinalized(Trigger trigger);

 Task TriggersPaused(string triggerName, string triggerGroup);

 Task TriggersResumed(string triggerName, string triggerGroup);

 Task JobsPaused(string jobName, string jobGroup);

 Task JobsResumed(string jobName, string jobGroup);

 Task SchedulerError(string msg, SchedulerException cause);

 Task SchedulerShutdown();
} </code></pre>
<p>Any object implementing <code>ISchedulerListener</code> can be registered with the scheduler's <code>ListenerManager</code>.</p>
<p><strong>Adding a SchedulerListener:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.AddSchedulerListener(mySchedListener);</code></pre>
<p><strong>Removing a SchedulerListener:</strong></p>
<pre data-lang="csharp"><code>scheduler.ListenerManager.RemoveSchedulerListener(mySchedListener);</code></pre>
`
})
