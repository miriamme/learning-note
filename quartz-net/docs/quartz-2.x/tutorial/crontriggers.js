// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/crontriggers", {
  ko: `<p><code>CronTriggers</code>은 <code>SimpleTrigger</code>보다 훨씬 더 유용하며, <code>SimpleTrigger</code>의 정확히 지정된 간격보다 일정과 같은 양의 일정을 재개하는 작업 서류가 필요합니다.</p>
<p><code>CronTrigger</code>을 사용하면 "언론에서 금요일"또는 "어떤 주일 및 9 : 30 오전"또는 9 : 00 오전 10시 사이에 5 분과 매주 월요일, 수요일 및 금요일에 오전 10시 사이에 "이제있는"과 같은 서류를 지정할 수 있습니다.</p>
<p><code>SimpleTrigger</code>과 같은 <code>CronTrigger</code>는 일정이 강제로 인하면 지정하는 startTime을 가지고 일정이 중단되면 지정하는 (선택 사항) endTime을 지정합니다.</p>
<h3 id="cron-expressions">Cron 표현식</h3>
<p>Cron-Expressions는 <code>CronTrigger</code>의 인스턴스를 구성하는 데 사용됩니다. Cron-Expressions는 실제로 7 개의 하위 압축을 구성하고있는 문자열입니다. 일정의 개별 세부 사항을 설명합니다. 이 하위 압축은 흰색 공간과 분리되며, 대표:</p>
<ul>
<li><code>1. Seconds</code></li>
<li><code>2. Minutes</code></li>
<li><code>3. Hours</code></li>
<li><code>4. Day-of-Month</code></li>
<li><code>5. Month</code></li>
<li><code>6. Day-of-Week</code></li>
<li><code>7. Year (optional field)</code></li>
</ul>
<p>완전한 Cron 압축의 예는 문자열 "0 0 12 ? * WED" - 이는 "12 pm에 수요일을 의미합니다.</p>
<p>개별 서브-엑스프레션은 범위와/또는 목록을 포함할 수 있습니다. 예를 들어, 이전의 주 필드의 날 ( "WED"를 읽는) 예는 "MON-FRI", "MON, WED, FRI", 또는 "MON-WED, SAT"로 대체 할 수 있습니다.</p>
<p>와일드 카드 ('' 문자)는이 필드의 "every"가능한 값을 말할 수 있습니다. 그러므로 이전 예의 "달"필드의 '' 캐릭터는 "달"을 의미합니다. '*'는 Day-Of-Week 필드에서 분명히 "주중의 하루"를 의미 할 것입니다.</p>
<p>모든 필드는 지정된 유효 값의 집합이 있습니다. 이 값은 상당히 명백해야 합니다 - 숫자 0 ~ 59 초 및 분 동안, 값 0 ~ 23 시간 동안. Day-of-Month는 1-31의 값이 될 수 있지만, 주어진 달에 몇 일 정도의 주의해야 합니다! 달은 1과 12 사이 가치로 지정될 수 있습니다, 또는 끈 JAN, FEB, MAR, APR, MAY, JUN, JUL, AUG, SEP, OCT, NOV 및 DEC를 사용하여. 일의 - 윙크는 1과 7 사이의 값으로 지정할 수 있습니다 (1 = 일요일) 또는 문자열을 사용하여 SUN, MON, TUE, WED, THU, FRI 및 SAT.</p>
<p>'/' 문자는 값을 정수로 지정할 수 있습니다. 예를 들어, 분 필드에서 '0/15'을 넣으면, '1분 0'에서 시작하면 15분이 걸립니다. 분 필드에서 '3/20'을 사용한다면, 분 3 분에서 시작 한 시간 동안 20 분 동안 '이상 20 분을 의미 할 것입니다. 또는 다른 단어는 분 필드에서 ' 3,23,43'을 지정하는 것과 동일합니다.</p>
<p>'?' 캐릭터는 일 개월 및 일 주간 필드에 허용됩니다. "특정 값"을 지정하는 데 사용됩니다. 두 필드 중 하나에 무언가를 지정할 필요가 있을 때 유용하지만 다른 것은 아닙니다. 아래 예제를 참조하십시오 (및 <code>CronTrigger</code> API 문서) clarification.</p>
<p>'L' 문자는 1개월과 1주일 필드에 허용됩니다. 이 문자는 "마지막"을 위해 짧은 손으로이지만 두 개의 필드의 각 의미가 다릅니다. 예를 들어, 하루의 현장의 값 "L"은 "달의 마지막 날"을 의미합니다. - 1 월 31 일, 2 월 28 일, 비-일 년. 그 자체로 일주 분야에서 사용한다면 "7"또는 "SAT"를 의미합니다. 그러나 다른 값 후 일 -의 주간 필드에서 사용 하는 경우, 그것은 "달의 마지막 xxx 일"- 예를 들어 "6L"또는 "FRIL" 두 의미 모두 "달의 마지막 금요일". 'L' 옵션을 사용할 때 목록 또는 값의 범위를 지정하지 않는 것이 중요합니다. 혼란스러운 결과를 얻을 수 있습니다.</p>
<p>'W'는 주일 (월요일-금요일)을 가장 가까운 날 지정하는 데 사용됩니다. 예를 들어, "15W"를 하루 개월 필드의 값으로 지정한 경우, 의미는 "달 15 일에 가장 가까운 주일"입니다.</p>
<p>'#'는 "nth" XXX 주일의 달을 지정하는 데 사용됩니다. 예를 들어, "6 #3"또는 "FRI #3"의 값은 일 -의 주 필드에서 "달의 세 번째 금요일"을 의미합니다.</p>
<h2 id="example-cron-expressions">Cron 표현식 예제</h2>
<p>몇 가지 예의 표현과 의미가 있습니다. <code>CronTrigger</code>의 API 문서에서 더 많은 것을 찾을 수 있습니다.</p>
<p><code>CronTrigger</code> 예제 1 - 5 분마다 잔해하는 트리거를 만드는 표현</p>
<p><code>0 0/5 * * * ?</code></p>
<p><code>CronTrigger</code> 예제 2 - 분 (즉, 오전 10시 10분, 오전 10시 5분, 오전 10:05:10, 등) 후 10초마다 실행가 발생하게 하는 트리거를 만들 수 있는 표현입니다.</p>
<p><code>10 0/5 * * * ?</code></p>
<p><code>CronTrigger</code> 예제 3 - 매주 수요일과 금요일에 10:30, 11:30, 12:30 및 13:30에 실행가 발생하는 트리거를 만들 수 있습니다.</p>
<p><code>0 30 10-13 ? * WED,FRI</code></p>
<p><code>CronTrigger</code> 예제 4 - 매 달의 5 및 20th에 8 am 및 10 am 사이의 시간마다 반 시간마다 실행을 유발하는 트리거를 만들 수 있습니다. 트리거가 오전 10시, 오전 8시, 오전 8 시부 터 오전 8시 30 분, 오전 9시 30 분에 실행가 발생하지 않습니다.</p>
<p><code>0 0/30 8-9 5,20 * ?</code></p>
<p>일부 스케줄 요건은 단일 트리거로 표현하기 때문에 복잡합니다. " 오전 9시 ~ 오전 10시 사이에 5 분, 오후 1시 ~ 오후 10시 사이에 20 분마다. 이 시나리오의 솔루션은 단순히 두 개의 트리거를 만들 것입니다, 그리고 같은 일을 실행하기 위해 그들 모두 등록.</p>
<h2 id="building-crontriggers">CronTrigger 만들기</h2>
<p><code>CronTrigger</code> 인스턴스는 <strong>TriggerBuilder</strong>(tributer의 주요 속성) 및 <strong>WithCronSchedule</strong> 확장 방법(<code>CronTrigger</code>-specific 속성)을 사용하여 구축됩니다.</p>
<p>일정을 만들 수있는 <code>CronScheduleBuilder</code>의 정적 방법을 사용할 수 있습니다.</p>
<p><strong>8am과 5pm 사이 다른 분을 불이 켜져있는 트리거를 매일 만드십시오:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>10:42 오전에 매일 실행을 것이다 트리거를 구축하십시오 :</strong></p>
<pre data-lang="csharp"><code>// we use CronScheduleBuilder's static helper methods here
trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(10, 42))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>설명하거나 -.</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p>10:42 오전 수요일에 실행가 발생하면 시스템의 기본보다 <code>TimeZone</code> 다른 트리거를 만듭니다.</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder
        .WeeklyOnDayAndHourAndMinute(DayOfWeek.Wednesday, 10, 42)
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>설명하거나 -.</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 ? * WED", x =&gt; x
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<h2 id="crontrigger-misfire-instructions"><code>CronTrigger</code>의 실행 누락 처리 지침</h2>
<p>다음 지침은 <code>CronTrigger</code>에 대한 불이 발생했을 때 Quartz을 알 수 있습니다. (Misfire 상황은이 튜토리얼의 Triggers 섹션에 소개되었습니다). 이러한 지침은 일정한 (및 API 문서는 자신의 행동에 대한 설명이 있습니다)로 정의됩니다. 이 지침은 다음과 같습니다 :</p>
<ul>
<li>MisfireInstruction.IgnoreMisfirePolicy</li>
<li>MisfireInstruction.CronTrigger.DoNothing</li>
<li>MisfireInstruction.CronTrigger.FireOnceNow</li>
</ul>
<p>모든 트리거에는 사용 가능한 <code>MisfireInstruction</code>.<code>SmartPolicy</code> 명령어가 있으며, 이 명령은 모든 트리거 유형의 기본입니다. '스마트 정책'은 <code>CronTrigger</code>에서 <code>MisfireInstruction</code>.<code>CronTrigger</code>.<code>FireOnceNow</code>로 해석됩니다. <code>CronTrigger</code>.<code>UpdateAfterMisfire</code>() 메소드의 API 문서는 이 행동의 정확한 세부 사항을 설명합니다.</p>
<p><code>CronTriggers</code>을 구축하면, cron 스케줄의 일부로 misfire 명령어를 지정합니다. (<code>WithCronSchedule</code> 확장 방법):</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?", x =&gt; x
        .WithMisfireHandlingInstructionFireAndProceed())
    .ForJob("myJob", "group1")
    .Build();</code></pre>
`,
  en: `<p>CronTriggers are often more useful than SimpleTrigger, if you need a job-firing schedule that recurs based on calendar-like notions,
rather than on the exactly specified intervals of SimpleTrigger.</p>
<p>With CronTrigger, you can specify firing-schedules such as "every Friday at noon", or "every weekday and 9:30 am",
or even "every 5 minutes between 9:00 am and 10:00 am on every Monday, Wednesday and Friday".</p>
<p>Even so, like SimpleTrigger, CronTrigger has a startTime which specifies when the schedule is in force, and an (optional)
endTime that specifies when the schedule should be discontinued.</p>
<h3 id="cron-expressions">Cron Expressions</h3>
<p><em>Cron-Expressions</em> are used to configure instances of CronTrigger. Cron-Expressions are strings that are actually made up
of seven sub-expressions, that describe individual details of the schedule. These sub-expression are separated with white-space, and represent:</p>
<ul>
<li><code>1. Seconds</code></li>
<li><code>2. Minutes</code></li>
<li><code>3. Hours</code></li>
<li><code>4. Day-of-Month</code></li>
<li><code>5. Month</code></li>
<li><code>6. Day-of-Week</code></li>
<li><code>7. Year (optional field)</code></li>
</ul>
<p>An example of a complete cron-expression is the string "0 0 12 ? * WED" - which means "every Wednesday at 12:00 pm".</p>
<p>Individual sub-expressions can contain ranges and/or lists. For example, the day of week field in the previous (which reads "WED")
example could be replaces with "MON-FRI", "MON, WED, FRI", or even "MON-WED,SAT".</p>
<p>Wild-cards (the '<em>' character) can be used to say "every" possible value of this field. Therefore the '</em>' character in the
"Month" field of the previous example simply means "every month". A '*' in the Day-Of-Week field would obviously mean "every day of the week".</p>
<p>All of the fields have a set of valid values that can be specified. These values should be fairly obvious - such as the numbers
0 to 59 for seconds and minutes, and the values 0 to 23 for hours. Day-of-Month can be any value 1-31, but you need to be careful
about how many days are in a given month! Months can be specified as values between 1 and 12, or by using the strings
JAN, FEB, MAR, APR, MAY, JUN, JUL, AUG, SEP, OCT, NOV and DEC. Days-of-Week can be specified as values between 1 and 7 (1 = Sunday)
or by using the strings SUN, MON, TUE, WED, THU, FRI and SAT.</p>
<p>The '/' character can be used to specify increments to values. For example, if you put '0/15' in the Minutes field, it means 'every 15 minutes,
starting at minute zero'. If you used '3/20' in the Minutes field, it would mean 'every 20 minutes during the hour,
starting at minute three' - or in other words it is the same as specifying '3,23,43' in the Minutes field.</p>
<p>The '?' character is allowed for the day-of-month and day-of-week fields. It is used to specify "no specific value".
This is useful when you need to specify something in one of the two fields, but not the other.
See the examples below (and CronTrigger API documentation) for clarification.</p>
<p>The 'L' character is allowed for the day-of-month and day-of-week fields. This character is short-hand for "last",
but it has different meaning in each of the two fields. For example, the value "L" in the day-of-month field means
"the last day of the month" - day 31 for January, day 28 for February on non-leap years. If used in the day-of-week field by itself,
it simply means "7" or "SAT". But if used in the day-of-week field after another value, it means "the last xxx day of the month" -
for example "6L" or "FRIL" both mean "the last Friday of the month". When using the 'L' option, it is important not to specify lists,
or ranges of values, as you'll get confusing results.</p>
<p>The 'W' is used to specify the weekday (Monday-Friday) nearest the given day. As an example, if you were to specify "15W" as the value for the day-of-month field, the meaning is: "the nearest weekday to the 15th of the month".</p>
<p>The '#' is used to specify "the nth" XXX weekday of the month. For example, the value of "6#3" or "FRI#3" in the day-of-week field means "the third Friday of the month".</p>
<h2 id="example-cron-expressions">Example Cron Expressions</h2>
<p>Here are a few more examples of expressions and their meanings - you can find even more in the API documentation for CronTrigger</p>
<p><strong>CronTrigger Example 1 - an expression to create a trigger that simply fires every 5 minutes</strong></p>
<p><code>0 0/5 * * * ?</code></p>
<p><strong>CronTrigger Example 2 - an expression to create a trigger that fires every 5 minutes, at 10 seconds after the minute (i.e. 10:00:10 am, 10:05:10 am, etc.).</strong></p>
<p><code>10 0/5 * * * ?</code></p>
<p><strong>CronTrigger Example 3 - an expression to create a trigger that fires at 10:30, 11:30, 12:30, and 13:30, on every Wednesday and Friday.</strong></p>
<p><code>0 30 10-13 ? * WED,FRI</code></p>
<p><strong>CronTrigger Example 4 - an expression to create a trigger that fires every half hour between the hours of 8 am and 10 am on the 5th and 20th of every month.
Note that the trigger will NOT fire at 10:00 am, just at 8:00, 8:30, 9:00 and 9:30</strong></p>
<p><code>0 0/30 8-9 5,20 * ?</code></p>
<p>Note that some scheduling requirements are too complicated to express with a single trigger - such as "every 5 minutes between 9:00 am and 10:00 am,
and every 20 minutes between 1:00 pm and 10:00 pm". The solution in this scenario is to simply create two triggers, and register both of them to run the same job.</p>
<h2 id="building-crontriggers">Building CronTriggers</h2>
<p>CronTrigger instances are built using <strong>TriggerBuilder</strong> (for the trigger's main properties) and <strong>WithCronSchedule</strong> extension method (for the CronTrigger-specific properties).</p>
<p>You can also use CronScheduleBuilder's static methods to create schedules.</p>
<p><strong>Build a trigger that will fire every other minute, between 8am and 5pm, every day:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>Build a trigger that will fire daily at 10:42 am:</strong></p>
<pre data-lang="csharp"><code>// we use CronScheduleBuilder's static helper methods here
trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(10, 42))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>or -</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>Build a trigger that will fire on Wednesdays at 10:42 am, in a TimeZone other than the system's default:</strong></p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder
        .WeeklyOnDayAndHourAndMinute(DayOfWeek.Wednesday, 10, 42)
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>or -</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 ? * WED", x =&gt; x
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<h2 id="crontrigger-misfire-instructions">CronTrigger Misfire Instructions</h2>
<p>The following instructions can be used to inform Quartz what it should do when a misfire occurs for CronTrigger.
(Misfire situations were introduced in the More About Triggers section of this tutorial). These instructions are defined in  as
constants (and API documentation has description for their behavior). The instructions include:</p>
<ul>
<li>MisfireInstruction.IgnoreMisfirePolicy</li>
<li>MisfireInstruction.CronTrigger.DoNothing</li>
<li>MisfireInstruction.CronTrigger.FireOnceNow</li>
</ul>
<p>All triggers have the MisfireInstruction.SmartPolicy instruction available for use, and this instruction is also the default for all trigger types.
The 'smart policy' instruction is interpreted by CronTrigger as MisfireInstruction.CronTrigger.FireOnceNow. The API documentation for the
CronTrigger.UpdateAfterMisfire() method explains the exact details of this behavior.</p>
<p>When building CronTriggers, you specify the misfire instruction as part of the cron schedule (via WithCronSchedule extension method):</p>
<pre data-lang="csharp"><code>trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?", x =&gt; x
        .WithMisfireHandlingInstructionFireAndProceed())
    .ForJob("myJob", "group1")
    .Build();</code></pre>
`
})
