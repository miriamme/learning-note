// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-1.x/tutorial/scheduler-listeners", {
  ko: `<p><code>SchedulerListeners</code>은 ITriggerListeners와 IJobListeners와 같은 많은 것, 그들은 일정한 자체 내에서 이벤트의 알림을받을 제외하고 - 특정 트리거 또는 작업과 관련된 반드시 이벤트가 아닙니다.</p>
<p>Scheduler-related event include: job/trigger, job/trigger의 제거, 스케줄러 내에서 심각한 오류, 스케줄러의 알림, 다른 사람.</p>
<p><strong>ISchedulerListener 인터페이스</strong></p>
<pre data-lang="csharp"><code>    public interface ISchedulerListener
    {
        void JobScheduled(Trigger trigger);
    
        void JobUnscheduled(string triggerName, string triggerGroup);
    
        void TriggerFinalized(Trigger trigger);
    
        void TriggersPaused(string triggerName, string triggerGroup);
    
        void TriggersResumed(string triggerName, string triggerGroup);
    
        void JobsPaused(string jobName, string jobGroup);
    
        void JobsResumed(string jobName, string jobGroup);
    
        void SchedulerError(string msg, SchedulerException cause);
    
        void SchedulerShutdown();
    } </code></pre>
<p>ISchedulerListener 인스턴스는 다른 리스너 유형과 동일한 방식으로 생성되고 등록되어 있으며, 글로벌 및 비글로벌 리스너 간의 구별이 없습니다. Scheduler listeners는 ISchedulerListener 인터페이스를 구현하는 거의 모든 객체가 될 수 있습니다.</p>
`,
  en: `<p>SchedulerListeners are much like ITriggerListeners and IJobListeners, except they receive notification of
events within the scheduler itself - not necessarily events related to a specific trigger or job.</p>
<p>Scheduler-related events include: the addition of a job/trigger, the removal of a job/trigger, a serious error
within the scheduler, notification of the scheduler being shutdown, and others.</p>
<p><strong>The ISchedulerListener Interface</strong></p>
<pre data-lang="csharp"><code>    public interface ISchedulerListener
    {
        void JobScheduled(Trigger trigger);
    
        void JobUnscheduled(string triggerName, string triggerGroup);
    
        void TriggerFinalized(Trigger trigger);
    
        void TriggersPaused(string triggerName, string triggerGroup);
    
        void TriggersResumed(string triggerName, string triggerGroup);
    
        void JobsPaused(string jobName, string jobGroup);
    
        void JobsResumed(string jobName, string jobGroup);
    
        void SchedulerError(string msg, SchedulerException cause);
    
        void SchedulerShutdown();
    } </code></pre>
<p>ISchedulerListener instances are created and registered in much the same way as the other listener types,
except there is no distinction between global and non-global listeners. Scheduler listeners can be
virtually any object that implements the ISchedulerListener interface.</p>
`
})
