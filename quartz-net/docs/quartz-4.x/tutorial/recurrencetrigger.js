// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/recurrencetrigger", {
  ko: `<p><code>RecurrenceTrigger</code> iCalendar RFC 5545 재발행 규칙 (RRULE)와 함께 일정. <code>CronTrigger</code> 및 <code>SimpleTrigger</code>가 표현할 수 없는 패턴을 위해 사용: "달의 2 월요일", "월요일, 수요일 및 금요일에 다른 주", "매년 3 월 마지막 주일" 그것은 표준 RRULE 문자열을 가지고 모든 발생을 재료화하지 않고, 불 시간 lazily를 계산합니다.</p>
<h2 id="rrule-basics">RRULE Basics</h2>
<p>RRULE는 반투명한 열쇠 가치 쌍입니다. <code>FREQ</code>의 기본적인 빈도는, 요구됩니다; 다른 재산은 그것을 정제합니다:</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>설명</th>
<th>예제</th>
</tr>
</thead>
<tbody><tr>
<td><code>FREQ</code></td>
<td>기본 주파수 (필수)</td>
<td><code>YEARLY</code>, <code>MONTHLY</code>, <code>WEEKLY</code>, <code>DAILY</code>, <code>HOURLY</code>, <code>MINUTELY</code>, <code>SECONDLY</code></td>
</tr>
<tr>
<td><code>INTERVAL</code></td>
<td>종종 반복 (기본값: 1)</td>
<td><code>INTERVAL=2</code> (다른 것)</td>
</tr>
<tr>
<td><code>COUNT</code></td>
<td>트리거의 최대 수는 실행을 것입니다</td>
<td><code>COUNT=10</code></td>
</tr>
<tr>
<td><code>UNTIL</code></td>
<td>재발행에 대한 종료일/시간</td>
<td><code>UNTIL=20251231T235959Z</code></td>
</tr>
<tr>
<td><code>BYDAY</code></td>
<td>선택적으로 주간의 일, 또는 종.</td>
<td><code>BYDAY=MO,WE,FR</code> 또는 <code>BYDAY=2MO</code> (2 월요일)</td>
</tr>
<tr>
<td><code>BYMONTHDAY</code></td>
<td>월의 일 (1-31 또는 -1에서 -31)</td>
<td><code>BYMONTHDAY=15</code> 또는 <code>BYMONTHDAY=-1</code> (마지막 날)</td>
</tr>
<tr>
<td><code>BYMONTH</code></td>
<td>1-12 년의 달</td>
<td><code>BYMONTH=1,6,12</code></td>
</tr>
<tr>
<td><code>BYSETPOS</code></td>
<td>확장 된 세트 내에서 위치</td>
<td><code>BYSETPOS=-1</code> (마지막 발생)</td>
</tr>
<tr>
<td><code>BYHOUR</code></td>
<td>시간 (0-23)</td>
<td><code>BYHOUR=9,17</code></td>
</tr>
<tr>
<td><code>BYMINUTE</code></td>
<td>분 (0-59)</td>
<td><code>BYMINUTE=0,30</code></td>
</tr>
<tr>
<td><code>BYSECOND</code></td>
<td>두 번째 (0-59)</td>
<td><code>BYSECOND=0</code></td>
</tr>
<tr>
<td><code>BYWEEKNO</code></td>
<td>주 번호 (1-53 또는 -53에서 -1)</td>
<td><code>BYWEEKNO=1,26</code></td>
</tr>
<tr>
<td><code>BYYEARDAY</code></td>
<td>1-366 또는 -366에서 -1)의 일</td>
<td><code>BYYEARDAY=1,100,200</code></td>
</tr>
<tr>
<td><code>WKST</code></td>
<td>주간 시작 일 (기본값: <code>MO</code>)</td>
<td><code>WKST=SU</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> <code>COUNT</code>과 <code>UNTIL</code>는 상호적으로 독점적으로 - 당신은 같은 RRULE에서 둘 다 사용할 수 없습니다.</p>
</blockquote>
<blockquote class="warn">
<p><code>COUNT</code> 계산 실제 실행 (<code>TimesTriggered</code>), 반복 발생하지, 엄격한 RFC 5545 계산과 다른:</p>
<ul>
<li>곤돌이는 비난된 발생(<code>DoNothing</code> 불의 정책에 의해 예)는 계산되지 않습니다.</li>
<li>불 정책에 기인 한 즉각적인 실행 (예 : <code>FireAndProceed</code>)는 계산합니다.</li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<p><strong>매주 월요일 9:00 AM:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("monthlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
    .StartAt(DateBuilder.Create().InYear(2025).InMonthOnDay(1, 1).AtHourMinuteAndSecond(9, 0, 0).Build())
    .Build();</code></pre>
<p><strong>매주 월요일, 수요일, 금요일:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weeklyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,WE,FR")
    .StartNow()
    .Build();</code></pre>
<p><strong>매년 3 월의 마지막 주일 :</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("yearlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=YEARLY;BYMONTH=3;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1")
    .StartNow()
    .Build();</code></pre>
<p><strong>매일,하지만 평일에만 (스키프 주말) :</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weekdayTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=DAILY;BYDAY=MO,TU,WE,TH,FR")
    .StartNow()
    .Build();</code></pre>
<p><strong>매달 마지막 날:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("lastDayTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYMONTHDAY=-1")
    .StartNow()
    .Build();</code></pre>
<p><strong>1과 15에 3 개월마다 10 가지 발생에 제한 :</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("quarterlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=1,15;COUNT=10")
    .StartNow()
    .Build();</code></pre>
<h2 id="time-zone-support">Time Zone Support</h2>
<p>재발 계산은 스케줄러의 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">DefaultTimeZone</a>, 설정하지 않는 시스템의 로컬 영역을 사용합니다. <code>InTimeZone</code>로 다른 설정:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO", b =&gt; b
        .InTimeZone(TimeZones.FindById("Eastern Standard Time")))
    .StartNow()
    .Build();</code></pre>
<h2 id="di-hosted-service-configuration">DI / Hosted Service 구성</h2>
<p><code>AddQuartz()</code>에서 트리거에 <code>WithRecurrenceSchedule</code>를 사용합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob&lt;MyJob&gt;(j =&gt; j.WithIdentity("myJob"));
    q.AddTrigger(t =&gt; t
        .ForJob("myJob")
        .WithIdentity("myTrigger")
        .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
        .StartNow());
});</code></pre>
<h2 id="recurrencetrigger-misfire-instructions"><code>RecurrenceTrigger</code> Misfire 지침</h2>
<p><code>RecurrenceTriggerMisfireInstruction</code> enum에는 <code>CronTrigger</code>의 동일한 semantics와 <code>IgnoreMisfires</code>와 같은 두 개의 트리거 별 지침이 있으며, 모든 가족이 있습니다. <a href="#/quartz-4.x/tutorial/crontriggers#crontrigger-misfire-instructions">↗ CronTrigger의 실행 누락 처리 지침</a></p>
<ul>
<li><code>RecurrenceTriggerMisfireInstruction.FireAndProceed</code></li>
<li><code>RecurrenceTriggerMisfireInstruction.DoNothing</code></li>
<li><code>RecurrenceTriggerMisfireInstruction.IgnoreMisfires</code></li>
</ul>
<p><code>SmartPolicy</code>, 기본값은 <code>FireAndProceed</code>로 해결됩니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=WEEKLY;BYDAY=MO", b =&gt; b
        .WithMisfireInstruction(RecurrenceTriggerMisfireInstruction.DoNothing))
    .Build();</code></pre>
<h2 id="when-to-use-recurrencetrigger-vs-other-triggers"><code>RecurrenceTrigger</code> 대 다른 Triggers를 사용할 때</h2>
<table>
<thead>
<tr>
<th>Scenario</th>
<th>권장 트러거</th>
</tr>
</thead>
<tbody><tr>
<td>고정 간격 (각 10 초마다)</td>
<td>SimpleTrigger</td>
</tr>
<tr>
<td>Cron-expressible 패턴 (매주 9am에서)</td>
<td>CronTrigger</td>
</tr>
<tr>
<td>매월 N 일의 주 (2 월요일)</td>
<td><strong><code>RecurrenceTrigger</code> (반복 규칙 트리거)</strong></td>
</tr>
<tr>
<td>월의 마지막 주일</td>
<td><strong><code>RecurrenceTrigger</code> (반복 규칙 트리거)</strong></td>
</tr>
<tr>
<td>특정 일마다 다른 주</td>
<td><strong><code>RecurrenceTrigger</code> (반복 규칙 트리거)</strong></td>
</tr>
<tr>
<td>BYSETPOS와 복잡한 해체 패턴</td>
<td><strong><code>RecurrenceTrigger</code> (반복 규칙 트리거)</strong></td>
</tr>
<tr>
<td>캘린더 간격(각 5개월마다)</td>
<td>CalendarIntervalTrigger</td>
</tr>
</tbody></table>
<h2 id="persistence">Persistence</h2>
<table>
<thead>
<tr>
<th>저장소에</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td>테이블</td>
<td><code>QRTZ_SIMPROP_TRIGGERS</code> (예를 들면, 스키마 변경 없음)</td>
</tr>
<tr>
<td>RRULE 문자열</td>
<td><code>STR_PROP_1</code> 열, 최대 512 문자</td>
</tr>
<tr>
<td>트리거 유형의 디코더</td>
<td><code>RECUR</code></td>
</tr>
</tbody></table>
`,
  en: `<p>RecurrenceTrigger schedules with an iCalendar RFC 5545 recurrence rule (RRULE). Use it for patterns that
CronTrigger and SimpleTrigger cannot express: "every 2nd Monday of the month", "every other week on
Monday, Wednesday and Friday", "the last weekday of March each year". It takes a standard RRULE string
and computes fire times lazily, without materializing all occurrences.</p>
<h2 id="rrule-basics">RRULE Basics</h2>
<p>An RRULE is semicolon-separated key-value pairs. <code>FREQ</code>, the base frequency, is required; the other
properties refine it:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>FREQ</code></td>
<td>Base frequency (required)</td>
<td><code>YEARLY</code>, <code>MONTHLY</code>, <code>WEEKLY</code>, <code>DAILY</code>, <code>HOURLY</code>, <code>MINUTELY</code>, <code>SECONDLY</code></td>
</tr>
<tr>
<td><code>INTERVAL</code></td>
<td>How often the recurrence repeats (default: 1)</td>
<td><code>INTERVAL=2</code> (every other)</td>
</tr>
<tr>
<td><code>COUNT</code></td>
<td>Maximum number of times the trigger will fire</td>
<td><code>COUNT=10</code></td>
</tr>
<tr>
<td><code>UNTIL</code></td>
<td>End date/time for the recurrence</td>
<td><code>UNTIL=20251231T235959Z</code></td>
</tr>
<tr>
<td><code>BYDAY</code></td>
<td>Days of the week, optionally with ordinal</td>
<td><code>BYDAY=MO,WE,FR</code> or <code>BYDAY=2MO</code> (2nd Monday)</td>
</tr>
<tr>
<td><code>BYMONTHDAY</code></td>
<td>Days of the month (1-31 or -1 to -31)</td>
<td><code>BYMONTHDAY=15</code> or <code>BYMONTHDAY=-1</code> (last day)</td>
</tr>
<tr>
<td><code>BYMONTH</code></td>
<td>Months of the year (1-12)</td>
<td><code>BYMONTH=1,6,12</code></td>
</tr>
<tr>
<td><code>BYSETPOS</code></td>
<td>Position within the expanded set</td>
<td><code>BYSETPOS=-1</code> (last occurrence)</td>
</tr>
<tr>
<td><code>BYHOUR</code></td>
<td>Hours (0-23)</td>
<td><code>BYHOUR=9,17</code></td>
</tr>
<tr>
<td><code>BYMINUTE</code></td>
<td>Minutes (0-59)</td>
<td><code>BYMINUTE=0,30</code></td>
</tr>
<tr>
<td><code>BYSECOND</code></td>
<td>Seconds (0-59)</td>
<td><code>BYSECOND=0</code></td>
</tr>
<tr>
<td><code>BYWEEKNO</code></td>
<td>Week numbers (1-53 or -53 to -1)</td>
<td><code>BYWEEKNO=1,26</code></td>
</tr>
<tr>
<td><code>BYYEARDAY</code></td>
<td>Day of year (1-366 or -366 to -1)</td>
<td><code>BYYEARDAY=1,100,200</code></td>
</tr>
<tr>
<td><code>WKST</code></td>
<td>Week start day (default: <code>MO</code>)</td>
<td><code>WKST=SU</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong>
<code>COUNT</code> and <code>UNTIL</code> are mutually exclusive - you cannot use both in the same RRULE.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>COUNT</code> counts actual firings (<code>TimesTriggered</code>), not recurrence occurrences, which differs from strict
RFC 5545 counting:</p>
<ul>
<li>a misfired occurrence that is skipped (e.g. by the <code>DoNothing</code> misfire policy) does <strong>not</strong> count;</li>
<li>an immediate fire caused by the misfire policy (e.g. <code>FireAndProceed</code>) <strong>does</strong> count.</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<p><strong>Every 2nd Monday of the month at 9:00 AM:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("monthlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
    .StartAt(DateBuilder.Create().InYear(2025).InMonthOnDay(1, 1).AtHourMinuteAndSecond(9, 0, 0).Build())
    .Build();</code></pre>
<p><strong>Every other week on Monday, Wednesday, and Friday:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weeklyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,WE,FR")
    .StartNow()
    .Build();</code></pre>
<p><strong>Last weekday of March each year:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("yearlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=YEARLY;BYMONTH=3;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1")
    .StartNow()
    .Build();</code></pre>
<p><strong>Every day, but only on weekdays (skip weekends):</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weekdayTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=DAILY;BYDAY=MO,TU,WE,TH,FR")
    .StartNow()
    .Build();</code></pre>
<p><strong>Last day of every month:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("lastDayTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYMONTHDAY=-1")
    .StartNow()
    .Build();</code></pre>
<p><strong>Every 3 months on the 1st and 15th, limited to 10 occurrences:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("quarterlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=1,15;COUNT=10")
    .StartNow()
    .Build();</code></pre>
<h2 id="time-zone-support">Time Zone Support</h2>
<p>Recurrence calculations use the scheduler's
<a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone"><code>DefaultTimeZone</code></a>, the system's local zone
unless set. Set another with <code>InTimeZone</code>:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO", b =&gt; b
        .InTimeZone(TimeZones.FindById("Eastern Standard Time")))
    .StartNow()
    .Build();</code></pre>
<h2 id="di-hosted-service-configuration">DI / Hosted Service Configuration</h2>
<p>Under <code>AddQuartz()</code>, use <code>WithRecurrenceSchedule</code> on the trigger:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.AddJob&lt;MyJob&gt;(j =&gt; j.WithIdentity("myJob"));
    q.AddTrigger(t =&gt; t
        .ForJob("myJob")
        .WithIdentity("myTrigger")
        .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
        .StartNow());
});</code></pre>
<h2 id="recurrencetrigger-misfire-instructions">RecurrenceTrigger Misfire Instructions</h2>
<p>The <code>RecurrenceTriggerMisfireInstruction</code> enum has two trigger-specific instructions, with the same
semantics as <a href="#/quartz-4.x/tutorial/crontriggers#crontrigger-misfire-instructions">CronTrigger's</a>, plus <code>IgnoreMisfires</code>,
which every family has:</p>
<ul>
<li><code>RecurrenceTriggerMisfireInstruction.FireAndProceed</code></li>
<li><code>RecurrenceTriggerMisfireInstruction.DoNothing</code></li>
<li><code>RecurrenceTriggerMisfireInstruction.IgnoreMisfires</code></li>
</ul>
<p><code>SmartPolicy</code>, the default, resolves to <code>FireAndProceed</code>.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=WEEKLY;BYDAY=MO", b =&gt; b
        .WithMisfireInstruction(RecurrenceTriggerMisfireInstruction.DoNothing))
    .Build();</code></pre>
<h2 id="when-to-use-recurrencetrigger-vs-other-triggers">When to Use RecurrenceTrigger vs Other Triggers</h2>
<table>
<thead>
<tr>
<th>Scenario</th>
<th>Recommended Trigger</th>
</tr>
</thead>
<tbody><tr>
<td>Fixed interval (every 10 seconds)</td>
<td>SimpleTrigger</td>
</tr>
<tr>
<td>Cron-expressible pattern (every weekday at 9am)</td>
<td>CronTrigger</td>
</tr>
<tr>
<td>Nth day-of-week in month (2nd Monday)</td>
<td><strong>RecurrenceTrigger</strong></td>
</tr>
<tr>
<td>Last weekday of a month</td>
<td><strong>RecurrenceTrigger</strong></td>
</tr>
<tr>
<td>Every other week on specific days</td>
<td><strong>RecurrenceTrigger</strong></td>
</tr>
<tr>
<td>Complex yearly patterns with BYSETPOS</td>
<td><strong>RecurrenceTrigger</strong></td>
</tr>
<tr>
<td>Calendar interval (every 5 months)</td>
<td>CalendarIntervalTrigger</td>
</tr>
</tbody></table>
<h2 id="persistence">Persistence</h2>
<table>
<thead>
<tr>
<th>Stored in</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>table</td>
<td><code>QRTZ_SIMPROP_TRIGGERS</code> (existing; no schema change)</td>
</tr>
<tr>
<td>RRULE string</td>
<td><code>STR_PROP_1</code> column, max 512 characters</td>
</tr>
<tr>
<td>trigger type discriminator</td>
<td><code>RECUR</code></td>
</tr>
</tbody></table>
`
})
