// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/more-about-triggers", {
  ko: `<p>작업처럼 트리거는 상대적으로 쉽게 작업 할 수 있지만 <code>Quartz.NET</code>의 전체 사용을 만들 수 있기 전에 인식하고 이해해야하는 다양한 맞춤형 옵션을 포함합니다. 또한, 이전되지 않은 것과 같은 트리거의 다른 유형이 있습니다. 다른 스케줄링 요구에 맞게 선택할 수 있습니다.</p>
<h2 id="common-trigger-attributes">트리거 공통 속성</h2>
<p>모든 트리거 유형이 <code>TriggerKey</code> 속성을 가지고 있다는 사실과 함께, 모든 트리거 타입에 공통되는 다른 속성의 수가 있습니다. 이 일반적인 속성은 <code>TriggerBuilder</code>를 사용하여 트리거 정의를 구축 할 때 설정됩니다 (그의 예는 따를 것입니다).</p>
<p>여기 모든 트리거 유형에 공통의 속성 목록입니다:</p>
<ul>
<li><strong>JobKey</strong> 속성은 트리거 실행가 발생하면 실행되어야하는 작업의 정체성을 나타냅니다.</li>
<li><strong>StartTimeUtc</strong> 속성은 트리거의 일정이 처음에 영향을 미칠 때 나타냅니다. 값은 주어진 달력 날짜에 시간에 순간을 정의하는 <code>DateTimeOffset</code> 객체입니다. 일부 트리거 유형의 경우, 트리거는 실제로 시작 시간에 실행을 것입니다, 다른 사람에 대한 그것은 단순히 일정이 다음 시작되어야 시간을 표시. 이것은 1 월 동안 "달의 5 일 동안"과 같은 일정으로 트리거를 저장할 수 있으며 <code>StartTimeUtc</code> 속성이 4 월 1 일부터 설정되면 첫 번째 실행 전에 몇 달이 될 것입니다.</li>
<li><strong>EndTimeUtc</strong> 속성은 트리거의 일정이 더 이상 효과가 없다는 것을 나타냅니다. 다른 말에서, "달의 5 일 동안"및 7 월 1st의 끝 시간으로의 일정을 가진 트리거는 6 월 5 일에 마지막 시간입니다.</li>
</ul>
<p>좀 더 설명이 다음 하위 섹션에서 논의되는 다른 속성.</p>
<h2 id="priority">우선순위</h2>
<p>때로는 많은 트리거 (또는 <code>Quartz.NET</code> 스레드 풀에서 몇 명의 노동자 스레드)가있을 때 <code>Quartz.NET</code>은 즉시 같은 시간에 실행로 예정되는 트리거의 모든 불에 충분한 자원이있을 수 없습니다. 이 경우, Triggers의 제어를 사용 가능한 <code>Quartz.NET</code> 노동자 스레드에서 첫 번째 균열을 얻을 수 있습니다. 이 목적을 위해, 당신은 트리거에 우선권을 놓을 수 있습니다. N Triggers가 동시에 실행을 갖는 경우, Z 노동자 실은 현재 사용 가능하지만, 가장 높은 우선 순위를 가진 첫 번째 Z Triggers는 먼저 실행됩니다. 트리거의 우선 순위를 설정하지 않으면, 5의 기본 우선 순위를 사용합니다. 어떤 정수 값은 우선, 긍정적인 또는 부정적인 것에 허용됩니다.</p>
<p>참고 : 우선은 트리거가 같은 실행 시간이있을 때에만 비교됩니다. 10:59에서 실행로 예정된 트리거는 항상 11시에서 실행로 예정되기 전에 실행가 발생합니다.</p>
<p>참고 : 트리거의 작업이 복구를 필요로하는 감지되면 복구는 원래 트리거와 동일한 우선 순위로 계획됩니다.</p>
<h2 id="misfire-instructions">실행 누락 처리 지침</h2>
<p>트리거의 또 다른 중요한 속성은 "misfire Instruction"입니다. 임파이프는 종료되는 스케줄러가 멈출 때, 또는 <code>Quartz.NET</code>의 스레드 풀에서 사용할 수 없는 스레드가 없기 때문에, 임파이프는 "종료"가 실패한 시간 동안 발생합니다. 다른 트리거 유형에는 그들에 유효한 다른 불 지시가 있습니다. 기본적으로는 트리거 유형과 구성을 기반으로 동적 동작을 갖는 '스마트 정책' 명령어를 사용합니다. 스케줄러가 시작될 때, 불쾌한 트리거를 찾아서 각각 개별적으로 구성된 불 지시를 기반으로 합니다. <code>Quartz.NET</code>을 자신의 프로젝트에서 사용하려면 주어진 트리거 유형에 정의 된 불균형 지침에 익숙해야하며 API 문서에 설명 된 것을 고려해야 합니다. misfire 지침에 대한 자세한 내용은 각 트리거 유형에 특정 튜토리얼 레슨 내에서 제공됩니다.</p>
<h2 id="calendars">캘린더</h2>
<p>ICalendar 인터페이스를 구현하는 <code>Quartz.NET</code> 캘린더 객체는 트리거가 스케줄러에 저장되어 트리거와 관련 될 수 있습니다. 달력은 트리거의 발포 일정에서 시간의 블록을 제외하는 데 유용합니다. 예를 들어, 매주 오전 9시 30 분에서 일을 불이 켜져 있지만 비즈니스의 휴일을 제외한 모든 캘린더를 추가 할 수 있습니다.</p>
<p>달력은 ICalendar 인터페이스를 구현하는 일련 번호가 될 수 있습니다.</p>
<pre data-lang="csharp"><code>namespace Quartz
{
 public interface ICalendar
 {
  string Description { get; set; }

  ICalendar CalendarBase { set; get; }

  bool IsTimeIncluded(DateTimeOffset timeUtc);

  DateTime GetNextIncludedTimeUtc(DateTimeOffset timeUtc);
 }
} </code></pre>
<p>달력이 밀리 초로 좁은 시간의 차단 섹션을 할 수 있지만, 가장 가능성이 가장 가능성이, 당신은 '블록 아웃' 전체 일에 관심이있을 것입니다. 편의를 위해 <code>Quartz.NET</code>은 클래스 <code>HolidayCalendar</code>를 포함, 즉.</p>
<p>일정은 <code>AddCalendar</code>(..) 방법을 통해 스케줄러로 즉시 등록해야 합니다. <code>HolidayCalendar</code>를 사용한다면 즉시 <code>AddExcludedDate</code>(<code>DateTime</code> date) 메소드를 사용하여 스케줄링에서 제외된 일로 변환해야 합니다. 동일한 캘린더 인스턴스는 다음과 같은 여러 트리거와 함께 사용할 수 있습니다.</p>
<p><strong>캘린더 예제</strong></p>
<pre data-lang="csharp"><code>    HolidayCalendar cal = new HolidayCalendar();
    cal.AddExcludedDate(someDate);
    
    sched.AddCalendar("myHolidays", cal, false);
    
 ITrigger t = TriggerBuilder.Create()
  .WithIdentity("myTrigger")
  .ForJob("myJob")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(9, 30)) // execute job daily at 9:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();

 // .. schedule job with trigger

 ITrigger t2 = TriggerBuilder.Create()
  .WithIdentity("myTrigger2")
  .ForJob("myJob2")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(11, 30)) // execute job daily at 11:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();
    
    // .. schedule job with trigger2 </code></pre>
<p>트리거의 건설 / 건물의 세부 사항은 다음 커플 레슨에 부여됩니다. 이제는 위의 코드를 두 개의 트리거를 만듭니다. 각각은 매일 실행을 붙일 것입니다. 그러나 달력이 제외된 기간 동안 발생한 모든 서류는 건너 뛰게 됩니다.</p>
<p>Quartz.Impl.Calendar 네임스페이스를 참조하여 필요한 ICalendar 구현을 위한 다양한</p>
`,
  en: `<p>Like jobs, triggers are relatively easy to work with, but do contain a variety of customizable options that you need to
be aware of and understand before you can make full use of Quartz.NET. Also, as noted earlier, there are different types of triggers,
that you can select to meet different scheduling needs.</p>
<h2 id="common-trigger-attributes">Common Trigger Attributes</h2>
<p>Aside from the fact that all trigger types have TriggerKey properties for tracking their identities,
there are a number of other properties that are common to all trigger types. These common properties are set using the TriggerBuilder
when you are building the trigger definition (examples of that will follow).</p>
<p>Here is a listing of properties common to all trigger types:</p>
<ul>
<li>The <strong>JobKey</strong> property indicates the identity of the job that should be executed when the trigger fires.</li>
<li>The <strong>StartTimeUtc</strong> property indicates when the trigger's schedule first comes into affect.
The value is a DateTimeOffset object that defines a moment in time on a given calendar date.
For some trigger types, the trigger will actually fire at the start time, for others it simply marks the time that the schedule should start being followed.
This means you can store a trigger with a schedule such as "every 5th day of the month" during January, and if the StartTimeUtc property is set to April 1st,
 it will be a few months before the first firing.</li>
<li>The <strong>EndTimeUtc</strong> property indicates when the trigger's schedule should no longer be in effect.
In other words, a trigger with a schedule of "every 5th day of the month" and with an end time of July 1st will fire for it's last time on June 5th.</li>
</ul>
<p>Other properties, which take a bit more explanation are discussed in the following sub-sections.</p>
<h2 id="priority">Priority</h2>
<p>Sometimes, when you have many Triggers (or few worker threads in your Quartz.NET thread pool), Quartz.NET may not have enough resources to immediately fire all
of the Triggers that are scheduled to fire at the same time. In this case, you may want to control which of your Triggers get first crack at the available Quartz.NET worker threads.
For this purpose, you can set the priority property on a Trigger. If N Triggers are to fire at the same time, but there are only Z worker threads currently available,
then the first Z Triggers with the highest priority will be executed first. If you do not set a priority on a Trigger, then it will use the default priority of 5.
Any integer value is allowed for priority, positive or negative.</p>
<p><strong>Note:</strong> Priorities are only compared when triggers have the same fire time. A trigger scheduled to fire at 10:59 will always fire before one scheduled to fire at 11:00.</p>
<p><strong>Note:</strong> When a trigger's job is detected to require recovery, its recovery is scheduled with the same priority as the original trigger.</p>
<h2 id="misfire-instructions">Misfire Instructions</h2>
<p>Another important property of a Trigger is its "misfire instruction". A misfire occurs if a persistent trigger "misses" its firing time because of the scheduler being shutdown,
or because there are no available threads in Quartz.NET's thread pool for executing the job.
The different trigger types have different misfire instructions available to them.
By default they use a 'smart policy' instruction - which has dynamic behavior based on trigger type and configuration.
When the scheduler starts, it searches for any persistent triggers that have misfired, and it then updates each of them based on their individually
configured misfire instructions. When you start using Quartz.NET in your own projects, you should make yourself familiar with the misfire instructions
that are defined on the given trigger types, and explained in their API documentation. More specific information about misfire instructions will be given within
the tutorial lessons specific to each trigger type.</p>
<h2 id="calendars">Calendars</h2>
<p>Quartz.NET Calendar objects implementing ICalendar interface can be associated with triggers at the time the trigger is stored in the scheduler.
Calendars are useful for excluding blocks of time from the the trigger's firing schedule. For instance, you could
create a trigger that fires a job every weekday at 9:30 am, but then add a Calendar that excludes all of the business's holidays.</p>
<p>Calendar's can be any serializable objects that implement the ICalendar interface, which looks like this:</p>
<pre data-lang="csharp"><code>namespace Quartz
{
 public interface ICalendar
 {
  string Description { get; set; }

  ICalendar CalendarBase { set; get; }

  bool IsTimeIncluded(DateTimeOffset timeUtc);

  DateTime GetNextIncludedTimeUtc(DateTimeOffset timeUtc);
 }
} </code></pre>
<p>Even though calendars can 'block out' sections of time as narrow as a millisecond, most likely, you'll be interested in
'blocking-out' entire days. As a convenience, Quartz.NET includes the class HolidayCalendar, which does just that.</p>
<p>Calendars must be instantiated and registered with the scheduler via the AddCalendar(..) method. If you use HolidayCalendar,
after instantiating it, you should use its AddExcludedDate(DateTime date) method in order to populate it with the days you wish
to have excluded from scheduling. The same calendar instance can be used with multiple triggers such as this:</p>
<p><strong>Calendar Example</strong></p>
<pre data-lang="csharp"><code>    HolidayCalendar cal = new HolidayCalendar();
    cal.AddExcludedDate(someDate);
    
    sched.AddCalendar("myHolidays", cal, false);
    
 ITrigger t = TriggerBuilder.Create()
  .WithIdentity("myTrigger")
  .ForJob("myJob")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(9, 30)) // execute job daily at 9:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();

 // .. schedule job with trigger

 ITrigger t2 = TriggerBuilder.Create()
  .WithIdentity("myTrigger2")
  .ForJob("myJob2")
  .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(11, 30)) // execute job daily at 11:30
  .ModifiedByCalendar("myHolidays") // but not on holidays
  .Build();
    
    // .. schedule job with trigger2 </code></pre>
<p>The details of the construction/building of triggers will be given in the next couple lessons.
For now, just believe that the code above creates two triggers, each scheduled to fire daily.
However, any of the firings that would have occurred during the period excluded by the calendar will be skipped.</p>
<p>See the Quartz.Impl.Calendar namespace for a number of ICalendar implementations that may suit your needs.</p>
`
})
