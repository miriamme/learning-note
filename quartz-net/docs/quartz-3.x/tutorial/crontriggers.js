// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/crontriggers", {
  ko: `<p><code>SimpleTrigger</code>의 고정 간격보다 달력 기준이 적합한 일정에는 <code>CronTrigger</code>를 사용하세요. 예를 들면 매주 금요일 정오, 평일 오전 9시 30분, 매주 월·수·금 오전 9시부터 10시 사이에 5분 간격으로 실행하는 경우입니다.</p>
<p><code>SimpleTrigger</code> 처럼, <code>CronTrigger</code>는 일정이 힘에 있고, 그 때 선택적 최종 시간에서 시작 시간을 가지고 있습니다.</p>
<h2 id="cron-expressions">Cron 표현식</h2>
<p>cron expression은 흰색 공간에 의해 분리 된 6 또는 7 필드의 문자열입니다. 각 필드는 허용 된 값과 특수 문자를 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th>필드 이름</th>
<th>필수 여부</th>
<th>허용 값</th>
<th>허용 특수 문자</th>
</tr>
</thead>
<tbody><tr>
<td>초</td>
<td>예</td>
<td>0-59</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>분</td>
<td>예</td>
<td>0-59</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>시</td>
<td>예</td>
<td>0-23</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>일</td>
<td>예</td>
<td>1-31</td>
<td><code>, - * ? / L W H</code></td>
</tr>
<tr>
<td>월</td>
<td>예</td>
<td>1-12 또는 JAN-DEC</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>요일</td>
<td>예</td>
<td>1-7 또는 SUN-SAT</td>
<td><code>, - * ? / L # H</code></td>
</tr>
<tr>
<td>연도</td>
<td>아니요</td>
<td>생략 가능, 1970-2099</td>
<td><code>, - * /</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> 당신은 온라인 발전기를 필요로 하지 않습니다. <code>CronExpressionBuilder</code>는 유형의 통화 (건축 Cron 표현을 programmatically 참조)에서 표현식을 구성하고, <code>CronExpression</code>은 한 번 다시 읽기 : <code>CronExpression.IsValidExpression</code>은 <code>Quartz.NET</code>이 문자열을 허용한다는 것을 말한다, <code>GetExpressionSummary()</code> 필드에 설명, <code>GetNextValidTimeAfter</code>는 실행을 것이다 시간. <a href="#/quartz-3.x/tutorial/crontrigger#building-cron-expressions-programmatically">↗ Cron 표현식을 코드로 만들기</a></p>
<p>많은 Cron 표준이 있으므로 온라인 발전기는 <code>Quartz.NET</code>에 동의하지 않을 수 있습니다. <code>H</code>을 모르는 것입니다. 라이브러리에 대해 모든 것을 확인하십시오.</p>
</blockquote>
<p><code>0 0 12 ? * WED</code>은 "모든 수요일 오후 12시"를 의미합니다.</p>
<ul>
<li>범위와 목록. 일의 주 분야 <code>WED</code>는 <code>MON-FRI</code>, <code>MON, WED, FRI</code> 또는 <code>MON-WED,SAT</code>일 수 있었습니다.</li>
<li>와일드 카드. <code>*</code>은 필드의 모든 값을 의미합니다. 월 필드의 모든 달, Day-Of-Week 필드의 매일.</li>
<li><strong>Values.</strong> 둘째와 분 0 ~ 59; 시간 0 ~ 23; 일 -의 월 1-31 (월이 얼마나 많은 일); 개월 1 ~ 12 또는 JAN, FEB, MAR, APR, MAY, JUN, JUL, AUG, SEP, OCT, NOV 및 DEC; 일 -의 주 1 ~ 7 (1 = 일요일) 또는 SUN, MON, TUE, WED, THU, FRI 및 SAT.</li>
<li><strong>/</strong> 세트 증가. <code>0/15</code>는 분에서 각 15 분을 0에서 시작하는 것을 의미합니다. <code>3/20</code>는 분 3에서 시작하는 20 분, <code>3,23,43</code>와 동일을 의미합니다.</li>
<li><strong>?</strong> ("특정 값")은 2 개 중 하나를 설정하고 다른 개방을 떠나기 위해 일 개월 및 일의 일에서 허용됩니다.</li>
<li><strong>L</strong> ("마지막")은 매월 및 일 주간에 허용되며, 각 의미와 다릅니다. 1 월 31 일, 1 월 28 일, 비-레프 년 2 월 28 일. 그 자체에 하루의 주간에서 "7"또는 "SAT"을 의미합니다. 다른 값이 "달의 마지막 xxx 일", 그래서 <code>6L</code> 및 <code>FRIL</code> 모두는 달의 마지막 금요일을 의미합니다. 목록 또는 범위로 <code>L</code>을 결합하지 마십시오. 결과가 혼란스럽습니다.</li>
<li><strong>W</strong>은 주일 (월요일 - 금요일) 가장 가까운 날입니다. <code>15W</code>는 하루 -of 개월 동안 가장 가까운 주일을 15th로 의미합니다.</li>
<li><strong>#</strong>은 "nth" XXX 주일의 달입니다. <code>6#3</code> 또는 <code>FRI#3</code>는 일-의 주에 3 월 금요일을 의미합니다.</li>
<li><strong>H</strong> (hash)는 시간 전도적으로 트리거를 확산합니다. 트리거의 정체성(이름과 그룹)에서 파생된 세분화 값으로 인해 다른 시간에 동일한 표현 실행을 뚫습니다. <code>0 H H(0-7) * * ?</code> 실행는 1 일 중반과 7 : 59 AM 사이에 한 번 트리거 별 시간에; <code>0 H/15 * * * ?</code> 실행는 해시 파생 된 오프셋에서 15 분마다. Builder API를 사용하면 <code>WithIdentity()</code>를 호출하므로 해시는 안정적인 정체성에서 제공됩니다.</li>
</ul>
<p><a href="#/quartz-3.x/tutorial/crontrigger">CronTrigger 튜토리얼</a>은 전체 문법과 더 많은 예제를 가지고 있습니다.</p>
<h2 id="example-cron-expressions">Cron 표현식 예제</h2>
<p>더 많은 예제는 <code>CronTrigger</code>의 API 문서에 있습니다.</p>
<p><strong>5 분마다:</strong></p>
<pre data-lang="text"><code>    "0 0/5 * * * ?"</code></pre>
<p><strong>매 5 분, 분 후 10 초 (10 : 10 오전, 10 : 10 오전, 등) :</strong></p>
<pre data-lang="text"><code>    "10 0/5 * * * ?"</code></pre>
<p><strong>오전 10시 30분, 오전 11시 30분, 오후 12시 30분, 수요일, 금요일:</strong></p>
<pre data-lang="text"><code>    "0 30 10-13 ? * WED,FRI"</code></pre>
<p>8시 반 시간마다 10시와 매월 20시 사이에 매일 반 시간. 오전 10시 반, 오전 8시 반, 오전 9시 반, 오전 10시 반에 불이 없습니다.</p>
<pre data-lang="text"><code>    "0 0/30 8-9 5,20 * ?"</code></pre>
<p>일부 일정은 오전 9 시부 터 오전 10 시까 지 "모두 5 분과 같은 한 트리거에 너무 복잡하며 오후 1 시부 터 오후 10시 사이에 20 분마다. 두 개의 트리거를 만들고 같은 일을 모두 등록하십시오.</p>
<h2 id="building-crontriggers">CronTrigger 만들기</h2>
<p><code>CronTrigger</code> 인스턴스를 <code>TriggerBuilder</code> (트리거의 주요 속성) 및 <code>WithCronSchedule</code> 확장 방법 (<code>CronTrigger</code> 별 속성)로 빌드하십시오. <code>CronScheduleBuilder</code>의 정적 방법은 일정을 만듭니다. 코드에서 표현 문자열을 구성하려면, cron expressions programmatically를 참조하십시오. <a href="#/quartz-3.x/tutorial/crontrigger#building-cron-expressions-programmatically">↗ Cron 표현식을 코드로 만들기</a></p>
<p><strong>매일 오전 8시부터 오후 5시 사이에 2분마다 실행</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>매일 오전 10시 42분에 실행</strong></p>
<pre data-lang="csharp"><code>// we use CronScheduleBuilder's static helper methods here
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(10, 42))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>또는 다음과 같이 작성합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>시스템 기본 시간대와 다른 시간대에서 매주 수요일 오전 10시 42분에 실행</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder
        .WeeklyOnDayAndHourAndMinute(DayOfWeek.Wednesday, 10, 42)
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>또는 다음과 같이 작성합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 ? * WED", x =&gt; x
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p><strong>자정부터 오전 7시 59분 사이에 해시로 결정된 시각에 하루 한 번 실행하여 트리거 간 부하 분산</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup", "maintenance")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .ForJob("cleanupJob", "maintenance")
    .Build();</code></pre>
<h2 id="crontrigger-misfire-instructions"><code>CronTrigger</code>의 실행 누락 처리 지침</h2>
<p>이러한 상수는 <code>CronTrigger</code> misfires (더 자세한 내용을 참조하십시오 Triggers에 대한 불 임; API 문서는 각 것을 설명): <a href="#/quartz-3.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></p>
<ul>
<li><code>MisfireInstruction.IgnoreMisfirePolicy</code></li>
<li><code>MisfireInstruction.CronTrigger.DoNothing</code></li>
<li><code>MisfireInstruction.CronTrigger.FireOnceNow</code></li>
</ul>
<p>모든 트리거 유형에는 <code>MisfireInstruction.SmartPolicy</code>, 기본값이 있습니다. CronTrigger는 <code>MisfireInstruction.CronTrigger.FireOnceNow</code>로 해석합니다. <code>CronTrigger.UpdateAfterMisfire()</code>의 API 문서에는 세부 정보가 있습니다.</p>
<p><code>WithCronSchedule</code>에서 cron 일정의 일부로 불 명령을 설정합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?", x =&gt; x
        .WithMisfireHandlingInstructionFireAndProceed())
    .ForJob("myJob", "group1")
    .Build();</code></pre>
`,
  en: `<p>Use CronTrigger for schedules based on calendar notions rather than the fixed intervals of SimpleTrigger: "every Friday at noon", "every weekday at 9:30 am", or "every 5 minutes between 9:00 am and 10:00 am on every Monday, Wednesday and Friday".</p>
<p>Like SimpleTrigger, CronTrigger has a start time from which the schedule is in force, and an optional end time at which it stops.</p>
<h2 id="cron-expressions">Cron Expressions</h2>
<p>A cron expression is a string of 6 or 7 fields separated by white space. Each field takes its allowed values and special characters:</p>
<table>
<thead>
<tr>
<th>Field Name</th>
<th>Mandatory</th>
<th>Allowed Values</th>
<th>Allowed Special Characters</th>
</tr>
</thead>
<tbody><tr>
<td>Seconds</td>
<td>YES</td>
<td>0-59</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>Minutes</td>
<td>YES</td>
<td>0-59</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>Hours</td>
<td>YES</td>
<td>0-23</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>Day of month</td>
<td>YES</td>
<td>1-31</td>
<td><code>, - * ? / L W H</code></td>
</tr>
<tr>
<td>Month</td>
<td>YES</td>
<td>1-12 or JAN-DEC</td>
<td><code>, - * / H</code></td>
</tr>
<tr>
<td>Day of week</td>
<td>YES</td>
<td>1-7 or SUN-SAT</td>
<td><code>, - * ? / L # H</code></td>
</tr>
<tr>
<td>Year</td>
<td>NO</td>
<td>empty, 1970-2099</td>
<td><code>, - * /</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> 
You do not need an online generator. <code>CronExpressionBuilder</code> composes an expression from typed calls
(see <a href="#/quartz-3.x/tutorial/crontrigger#building-cron-expressions-programmatically">Building cron expressions programmatically</a>),
and <code>CronExpression</code> reads one back: <code>CronExpression.IsValidExpression</code> says whether Quartz.NET
accepts the string, <code>GetExpressionSummary()</code> describes it field by field, and
<code>GetNextValidTimeAfter</code> gives the times it will fire.</p>
<p>There are many cron standards, so an online generator may not agree with Quartz.NET; it will not
know <code>H</code>, for one. Check anything it gives you against the library.</p>
</blockquote>
<p><code>0 0 12 ? * WED</code> means "every Wednesday at 12:00 pm".</p>
<ul>
<li><strong>Ranges and lists.</strong> The day-of-week field <code>WED</code> could be <code>MON-FRI</code>, <code>MON, WED, FRI</code> or <code>MON-WED,SAT</code>.</li>
<li><strong>Wild-card.</strong> <code>*</code> means every value of the field: every month in the Month field, every day in the Day-Of-Week field.</li>
<li><strong>Values.</strong> Seconds and minutes 0 to 59; hours 0 to 23; day-of-month 1-31 (mind how many days a month has); months 1 to 12 or JAN, FEB, MAR, APR, MAY, JUN, JUL, AUG, SEP, OCT, NOV and DEC; days-of-week 1 to 7 (1 = Sunday) or SUN, MON, TUE, WED, THU, FRI and SAT.</li>
<li><strong><code>/</code></strong> sets increments. <code>0/15</code> in Minutes means every 15 minutes starting at minute zero. <code>3/20</code> means every 20 minutes starting at minute three, the same as <code>3,23,43</code>.</li>
<li><strong><code>?</code></strong> ("no specific value") is allowed in day-of-month and day-of-week, to set one of the two and leave the other open.</li>
<li><strong><code>L</code></strong> ("last") is allowed in day-of-month and day-of-week, with a different meaning in each. In day-of-month it is the last day of the month: day 31 for January, day 28 for February in non-leap years. In day-of-week on its own it means "7" or "SAT"; after another value it means "the last xxx day of the month", so <code>6L</code> and <code>FRIL</code> both mean the last Friday of the month. Do not combine <code>L</code> with lists or ranges; the results are confusing.</li>
<li><strong><code>W</code></strong> is the weekday (Monday-Friday) nearest the given day. <code>15W</code> in day-of-month means the nearest weekday to the 15th.</li>
<li><strong><code>#</code></strong> is "the nth" XXX weekday of the month. <code>6#3</code> or <code>FRI#3</code> in day-of-week means the third Friday of the month.</li>
<li><strong><code>H</code></strong> (hash) spreads triggers evenly across time. It resolves to a deterministic value derived from the trigger's identity (name and group), so triggers with the same expression fire at different times. <code>0 H H(0-7) * * ?</code> fires once per day between midnight and 7:59 AM at a trigger-specific time; <code>0 H/15 * * * ?</code> fires every 15 minutes from a hash-derived offset. With the builder API, call <code>WithIdentity()</code> so the hash comes from a stable identity.</li>
</ul>
<p>The <a href="#/quartz-3.x/tutorial/crontrigger">CronTrigger Tutorial</a> has the full syntax and more examples.</p>
<h2 id="example-cron-expressions">Example Cron Expressions</h2>
<p>More examples are in the API documentation for CronTrigger.</p>
<p><strong>Every 5 minutes:</strong></p>
<pre data-lang="text"><code>    "0 0/5 * * * ?"</code></pre>
<p><strong>Every 5 minutes, at 10 seconds after the minute (10:00:10 am, 10:05:10 am, etc.):</strong></p>
<pre data-lang="text"><code>    "10 0/5 * * * ?"</code></pre>
<p><strong>At 10:30, 11:30, 12:30 and 13:30, every Wednesday and Friday:</strong></p>
<pre data-lang="text"><code>    "0 30 10-13 ? * WED,FRI"</code></pre>
<p><strong>Every half hour between 8 am and 10 am on the 5th and 20th of every month.</strong> It does NOT fire at 10:00 am, only at 8:00, 8:30, 9:00 and 9:30:</p>
<pre data-lang="text"><code>    "0 0/30 8-9 5,20 * ?"</code></pre>
<p>Some schedules are too complex for one trigger, such as "every 5 minutes between 9:00 am and 10:00 am, and every 20 minutes between 1:00 pm and 10:00 pm". Create two triggers and register both for the same job.</p>
<h2 id="building-crontriggers">Building CronTriggers</h2>
<p>Build CronTrigger instances with <code>TriggerBuilder</code> (the trigger's main properties) and the <code>WithCronSchedule</code> extension method (the CronTrigger-specific properties). <code>CronScheduleBuilder</code>'s static methods also create schedules. To compose the expression string itself in code, see <a href="#/quartz-3.x/tutorial/crontrigger#building-cron-expressions-programmatically">Building cron expressions programmatically</a>.</p>
<p><strong>Every other minute, between 8am and 5pm, every day:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>Daily at 10:42 am:</strong></p>
<pre data-lang="csharp"><code>// we use CronScheduleBuilder's static helper methods here
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder.DailyAtHourAndMinute(10, 42))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>or:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>Wednesdays at 10:42 am, in a time zone other than the system's default:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithSchedule(CronScheduleBuilder
        .WeeklyOnDayAndHourAndMinute(DayOfWeek.Wednesday, 10, 42)
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>or:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 ? * WED", x =&gt; x
        .InTimeZone(TimeZoneInfo.FindSystemTimeZoneById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p><strong>Once per day at a hash-derived time between midnight and 7:59 AM, spreading load across triggers:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup", "maintenance")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .ForJob("cleanupJob", "maintenance")
    .Build();</code></pre>
<h2 id="crontrigger-misfire-instructions">CronTrigger Misfire Instructions</h2>
<p>These constants tell Quartz what to do when a CronTrigger misfires (see <a href="#/quartz-3.x/tutorial/more-about-triggers">More About Triggers</a> for misfires; the API documentation describes each one):</p>
<ul>
<li><code>MisfireInstruction.IgnoreMisfirePolicy</code></li>
<li><code>MisfireInstruction.CronTrigger.DoNothing</code></li>
<li><code>MisfireInstruction.CronTrigger.FireOnceNow</code></li>
</ul>
<p>Every trigger type also has <code>MisfireInstruction.SmartPolicy</code>, the default. CronTrigger interprets it as <code>MisfireInstruction.CronTrigger.FireOnceNow</code>; the API documentation for <code>CronTrigger.UpdateAfterMisfire()</code> has the details.</p>
<p>Set the misfire instruction as part of the cron schedule, in <code>WithCronSchedule</code>:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?", x =&gt; x
        .WithMisfireHandlingInstructionFireAndProceed())
    .ForJob("myJob", "group1")
    .Build();</code></pre>
`
})
