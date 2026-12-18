// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-1.x/tutorial/more-about-triggers", {
  ko: `<p>작업처럼 트리거는 상대적으로 쉽게 작업 할 수 있지만 <code>Quartz.NET</code>의 전체 사용을 만들 수 있기 전에 인식하고 이해해야하는 다양한 맞춤형 옵션을 포함합니다. 또한, 이전되지 않은 것과 같은 트리거의 다른 유형이 있습니다. 다른 스케줄링 요구에 맞게 선택할 수 있습니다.</p>
<h2 id="calendars">캘린더</h2>
<p>Quartz 캘린더 객체는 트리거와 관련이있을 수 있습니다. 트리거는 스케줄러에 저장됩니다. 달력은 트리거의 발포 일정에서 시간의 블록을 제외하는 데 유용합니다. 예를 들어, 매주 오전 9시 30 분에서 일을 불이 켜져 있지만 비즈니스의 휴일을 제외한 모든 캘린더를 추가 할 수 있습니다.</p>
<p>달력은 ICalendar 인터페이스를 구현하는 일련 번호가 될 수 있습니다.</p>
<pre data-lang="csharp"><code>    namespace Quartz
    {
        public interface ICalendar
        {
            string Description { get; set; }
    
            ICalendar CalendarBase { set; get; }
    
            bool IsTimeIncluded(DateTime timeUtc);
    
            DateTime GetNextIncludedTimeUtc(DateTime timeUtc);
        }
    }</code></pre>
<p>이 방법의 매개 변수는 긴 유형입니다. 추측할 수 있는 것처럼, 그들은 밀리 초 형식의 타임스탬프입니다. 이것은 캘린더가 '블록 아웃'섹션을 밀리 초로 축소 할 수 있다는 것을 의미합니다. 가장 가능성이, 당신은 '블록 아웃'에 관심이있을 것입니다. 편의를 위해 Quartz은 클래스 <code>HolidayCalendar</code>를 포함, 즉.</p>
<p>일정은 <code>AddCalendar</code>(..) 방법을 통해 스케줄러로 즉시 등록해야 합니다. <code>HolidayCalendar</code>를 사용한다면 즉시 <code>AddExcludedDate</code>(<code>DateTime</code> date) 메소드를 사용하여 스케줄링에서 제외된 일로 변환해야 합니다. 동일한 캘린더 인스턴스는 다음과 같은 여러 트리거와 함께 사용할 수 있습니다.</p>
<p><strong>캘린더를 사용하여</strong></p>
<pre data-lang="csharp"><code>    HolidayCalendar cal = new HolidayCalendar();
    cal.AddExcludedDate(someDate);
    
    sched.AddCalendar("myHolidays", cal, false);
    
    // fire every one hour interval
    Trigger trigger = TriggerUtils.MakeHourlyTrigger();
    // start on the next even hour
    trigger.StartTimeUtc = TriggerUtils.GetEvenHourDate(DateTime.Now); 
    trigger.Name = "myTrigger1";
    
    trigger.CalendarName = "myHolidays";
    
    // .. schedule job with trigger
    
    // fire every day at 08:00
    Trigger trigger2 = TriggerUtils.MakeDailyTrigger(8, 0);
    // begin immediately
    trigger.StartTimeUtc = DateTime.UtcNow; 
    trigger2.Name = "myTrigger2";
    trigger2.CalendarName = "myHolidays";
    
    // .. schedule job with trigger2 </code></pre>
<p><code>SimpleTrigger</code> 생성자에서 전달된 값의 세부 사항은 다음 섹션에서 설명될 것입니다. 이제 위의 코드를 두 개의 트리거를 만듭니다. 60 초마다 반복 할 것, 그리고 5 번을 5 번 반복 할 것. 그러나 달력이 제외된 기간 동안 발생한 모든 서류는 건너 뛰게 됩니다.</p>
<h2 id="priority">우선순위</h2>
<p>때로는 많은 트리거 (또는 <code>Quartz.NET</code> 스레드 풀에서 몇 명의 노동자 스레드)가있을 때 <code>Quartz.NET</code>은 즉시 같은 시간에 실행로 예정되는 트리거의 모든 불에 충분한 자원이있을 수 없습니다. 이 경우, Triggers의 제어를 사용 가능한 <code>Quartz.NET</code> 노동자 스레드에서 첫 번째 균열을 얻을 수 있습니다. 이 목적을 위해, 당신은 트리거에 우선권을 놓을 수 있습니다. N Triggers가 동시에 실행을 갖는 경우, Z 노동자 실은 현재 사용할 수 있지만, 가장 높은 우선 순위를 가진 첫 번째 Z Triggers는 첫 번째 디bs를 얻을 것이다. 트리거의 우선 순위를 설정하지 않으면, 5의 기본 우선 순위를 사용합니다. 어떤 정수 값은 우선, 긍정적인 또는 부정적인 것에 허용됩니다.</p>
<p>참고 : 트리거가 복구를 요구하도록 감지되면 복구는 원래 트리거와 동일한 우선 순위로 계획됩니다.</p>
<p><strong>우선 순위 예제</strong></p>
<pre data-lang="csharp"><code>    // All three Triggers will be scheduled to fire 5 minutes from now.
    DateTime d = DateTime.UtcNow.AddMinutes(5);
    
    Trigger trig1 = new SimpleTrigger("T1", "MyGroup", d);
    Trigger trig2 = new SimpleTrigger("T2", "MyGroup", d);
    Trigger trig3 = new SimpleTrigger("T3", "MyGroup", d);
    
    JobDetail jobDetail = new JobDetail("MyJob", "MyGroup", typeof(NoOpJob));
    
    // Trigger1 does not have its priority set, so it defaults to 5
    sched.ScheduleJob(jobDetail, trig1);
    
    // Trigger2 has its priority set to 10
    trig2.JobName = jobDetail.Name;
    trig2.Priority = 10;
    sched.ScheduleJob(trig2);
    
    // Trigger2 has its priority set to 1
    trig3.JobName = jobDetail.Name;
    trig3.Priority = 1;
    sched.ScheduleJob(trig3);
    
    // Five minutes from now, when the scheduler invokes these three triggers
    // they will be allocated worker threads in decreasing order of their
    // priority: Trigger2(10), Trigger1(5), Trigger3(1) </code></pre>
<h2 id="misfire-instructions">실행 누락 처리 지침</h2>
<p>트리거의 또 다른 중요한 속성은 "misfire Instruction"입니다. 임파이프는 종료되는 스케줄러가 멈출 때, 또는 Quartz의 스레드 풀에서 사용할 수 없는 스레드가 없기 때문에, 임파이프는 "종료"가 실패한 시간 동안 발생합니다. 다른 트리거 유형에는 그들에 유효한 다른 불 지시가 있습니다. 기본적으로 'smart policy' 명령어를 사용합니다.</p>
<ul>
<li>트리거 타입과 구성에 따라 동적 동작이 있습니다. 스케줄러가 시작될 때, 불쾌한 트리거를 찾아서 각각 개별적으로 구성된 불 지시를 기반으로 합니다.</li>
</ul>
<p>Quartz을 자신의 프로젝트에서 사용하려면 주어진 트리거 유형에 정의 된 불균형 지침에 익숙해야하며 API 문서에 설명 된 것을 고려해야 합니다. misfire 지침에 대한 자세한 내용은 각 트리거 유형에 특정 튜토리얼 레슨 내에서 제공됩니다. 주어진 트리거 인스턴스의 불행한 명령은 <code>MisfireInstruction</code> 속성을 사용하여 구성될 수 있습니다.</p>
<h2 id="triggerutils-triggers-made-easy"><code>TriggerUtils</code> - Triggers가 쉽게 만들었습니다</h2>
<p><code>TriggerUtils</code> 클래스는 <code>DateTime</code> 개체와 원숭이를 가지고하지 않고 트리거 및 날짜를 만들 수있는 편의 시설을 포함합니다. 이 클래스를 사용하여 쉽게 트리거를 만들려면 모든 분, 시간, 일, 주, 월, 등. 또한이 클래스를 사용하여 가장 가까운 두 번째, 분 또는 시간에 둥근 날짜를 생성 할 수 있습니다 - 이것은 트리거 시작 시간 설정에 매우 유용합니다.</p>
<h2 id="trigger-listeners">트리거 리스너</h2>
<p>마지막으로, 트리거는 등록 된 리스너가있을 수 있습니다. ITriggerListener 인터페이스를 구현하는 개체는 트리거로 알림을 받게됩니다.</p>
`,
  en: `<p>Like jobs, triggers are relatively easy to work with, but do contain a variety of customizable options that you need to
be aware of and understand before you can make full use of Quartz.NET. Also, as noted earlier, there are different types of triggers,
that you can select to meet different scheduling needs.</p>
<h2 id="calendars">Calendars</h2>
<p>Quartz Calendar objects can be associated with triggers at the time the trigger is stored in the scheduler.
Calendars are useful for excluding blocks of time from the the trigger's firing schedule. For instance, you could
create a trigger that fires a job every weekday at 9:30 am, but then add a Calendar that excludes all of the business's holidays.</p>
<p>Calendar's can be any serializable objects that implement the ICalendar interface, which looks like this:</p>
<pre data-lang="csharp"><code>    namespace Quartz
    {
        public interface ICalendar
        {
            string Description { get; set; }
    
            ICalendar CalendarBase { set; get; }
    
            bool IsTimeIncluded(DateTime timeUtc);
    
            DateTime GetNextIncludedTimeUtc(DateTime timeUtc);
        }
    }</code></pre>
<p>Notice that the parameters to these methods are of the long type. As you may guess, they are timestamps in millisecond format.
This means that calendars can 'block out' sections of time as narrow as a millisecond. Most likely, you'll be interested in
'blocking-out' entire days. As a convenience, Quartz includes the class HolidayCalendar, which does just that.</p>
<p>Calendars must be instantiated and registered with the scheduler via the AddCalendar(..) method. If you use HolidayCalendar,
after instantiating it, you should use its AddExcludedDate(DateTime date) method in order to populate it with the days you wish
to have excluded from scheduling. The same calendar instance can be used with multiple triggers such as this:</p>
<p><strong>Using Calendars</strong></p>
<pre data-lang="csharp"><code>    HolidayCalendar cal = new HolidayCalendar();
    cal.AddExcludedDate(someDate);
    
    sched.AddCalendar("myHolidays", cal, false);
    
    // fire every one hour interval
    Trigger trigger = TriggerUtils.MakeHourlyTrigger();
    // start on the next even hour
    trigger.StartTimeUtc = TriggerUtils.GetEvenHourDate(DateTime.Now); 
    trigger.Name = "myTrigger1";
    
    trigger.CalendarName = "myHolidays";
    
    // .. schedule job with trigger
    
    // fire every day at 08:00
    Trigger trigger2 = TriggerUtils.MakeDailyTrigger(8, 0);
    // begin immediately
    trigger.StartTimeUtc = DateTime.UtcNow; 
    trigger2.Name = "myTrigger2";
    trigger2.CalendarName = "myHolidays";
    
    // .. schedule job with trigger2 </code></pre>
<p>The details of the values passed in the SimpleTrigger constructors will be explained in the next section.
For now, just believe that the code above creates two triggers: one that will repeat every 60 seconds forever, and one that
will repeat five times with a five day interval between firings. However, any of the firings that would have
occurred during the period excluded by the calendar will be skipped.</p>
<h2 id="priority">Priority</h2>
<p>Sometimes, when you have many Triggers (or few worker threads in your Quartz.NET thread pool), Quartz.NET may not have enough resources to
immediately fire all of the Triggers that are scheduled to fire at the same time.  In this case, you may want to control
which of your Triggers get first crack at the available Quartz.NET worker threads.  For this purpose, you can set the priority property on a Trigger.
If N Triggers are to fire at the same time, but there are only Z worker threads currently available, then the first Z Triggers with the highest priority will get first dibs.
If you do not set a priority on a Trigger, then it will use the default priority of 5.
Any integer value is allowed for priority, positive or negative.</p>
<p>Note: When a Trigger is detected to require recovery, its recovery is scheduled with the same priority as the original Trigger.</p>
<p><strong>Priority Example</strong></p>
<pre data-lang="csharp"><code>    // All three Triggers will be scheduled to fire 5 minutes from now.
    DateTime d = DateTime.UtcNow.AddMinutes(5);
    
    Trigger trig1 = new SimpleTrigger("T1", "MyGroup", d);
    Trigger trig2 = new SimpleTrigger("T2", "MyGroup", d);
    Trigger trig3 = new SimpleTrigger("T3", "MyGroup", d);
    
    JobDetail jobDetail = new JobDetail("MyJob", "MyGroup", typeof(NoOpJob));
    
    // Trigger1 does not have its priority set, so it defaults to 5
    sched.ScheduleJob(jobDetail, trig1);
    
    // Trigger2 has its priority set to 10
    trig2.JobName = jobDetail.Name;
    trig2.Priority = 10;
    sched.ScheduleJob(trig2);
    
    // Trigger2 has its priority set to 1
    trig3.JobName = jobDetail.Name;
    trig3.Priority = 1;
    sched.ScheduleJob(trig3);
    
    // Five minutes from now, when the scheduler invokes these three triggers
    // they will be allocated worker threads in decreasing order of their
    // priority: Trigger2(10), Trigger1(5), Trigger3(1) </code></pre>
<h2 id="misfire-instructions">Misfire Instructions</h2>
<p>Another important property of a Trigger is its "misfire instruction". A misfire occurs if a persistent trigger "misses"
its firing time because of the scheduler being shutdown, or because there are no available threads in Quartz's thread pool for executing the job.
The different trigger types have different misfire instructions available to them. By default they use a 'smart policy' instruction</p>
<ul>
<li>which has dynamic behavior based on trigger type and configuration. When the scheduler starts, it searches for any persistent triggers that
have misfired, and it then updates each of them based on their individually configured misfire instructions.</li>
</ul>
<p>When you start using Quartz in your
own projects, you should make yourself familiar with the misfire instructions that are defined on the given trigger types,
and explained in their API documentation. More specific information about misfire instructions will be given within
the tutorial lessons specific to each trigger type. The misfire instruction for a given trigger instance can be configured
using the MisfireInstruction property.</p>
<h2 id="triggerutils-triggers-made-easy">TriggerUtils - Triggers Made Easy</h2>
<p>The TriggerUtils class contains conveniences to help you create triggers and dates without
having to monkey around with DateTime objects. Use this class to easily make triggers that fire every minute,
hour, day, week, month, etc. Also use this class to generate dates that are rounded to the nearest second, minute or hour -
this can be very useful for setting trigger start-times.</p>
<h2 id="trigger-listeners">Trigger Listeners</h2>
<p>Finally, triggers may have registered listeners, just as jobs may.
Objects implementing the ITriggerListener interface will receive notifications as a trigger is fired.</p>
`
})
