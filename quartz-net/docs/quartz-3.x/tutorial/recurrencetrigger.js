// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/recurrencetrigger", {
  ko: `<blockquote>
<p><strong>TIP</strong> <code>RecurrenceTrigger</code>은 <code>Quartz.NET</code> 3.18에서 가능합니다.</p>
</blockquote>
<p><code>RecurrenceTrigger</code> iCalendar RFC 5545 재발행 규칙 (RRULE)와 일정. <code>CronTrigger</code>와 <code>SimpleTrigger</code>는 "달의 2 월요일"과 같은 표현할 수 없습니다. "월요일, 수요일 및 금요일에 다른 주"또는 매년 3 월의 마지막 주일"을 포함합니다. 그것은 표준 RRULE 문자열을 가지고 모든 발생을 재료화하지 않고, 불 시간 lazily를 계산합니다.</p>
<h2 id="rrule-basics">RRULE Basics</h2>
<p>RRULE는 반투명한 열쇠 가치 쌍입니다. <code>FREQ</code>의 기본적인 빈도는, 요구됩니다; 다른 재산은 본을 냉각합니다:</p>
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
<p><strong>TIP</strong> <code>COUNT</code> 및 <code>UNTIL</code>는 1개의 RRULE에서 상호적으로 독점적으로 입니다.</p>
</blockquote>
<blockquote class="warn">
<p><code>COUNT</code>의 실제 실행 (<code>TimesTriggered</code>)를 계산하는 경고는 이론적 발생이 아닙니다. 미스피드가 뚜렷하게 발생한다 (예: <code>DoNothing</code> 불 정책에 의해) 계산되지 않는다; misfire 정책에 의한 즉각적인 실행 (예: <code>FireOnceNow</code>). 이 <code>Quartz.NET</code> 트리거 매틱을 따르고 엄격한 RFC 5545 발생률과 다릅니다.</p>
</blockquote>
<h2 id="examples">예제</h2>
<p><strong>매주 월요일 9:00 AM:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("monthlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
    .StartAt(DateBuilder.DateOf(9, 0, 0, 1, 1, 2025))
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
<p>재발 계산은 Builder의 <code>InTimeZone</code> 메소드와 다른 설정하지 않는 한 시스템의 현지 시간대를 사용합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO", b =&gt; b
        .InTimeZone(Quartz.Util.TimeZoneUtil.FindTimeZoneById("Eastern Standard Time")))
    .StartNow()
    .Build();</code></pre>
<h2 id="di-hosted-service-configuration">DI / Hosted Service 구성</h2>
<p><code>AddQuartz()</code>로, 트리거에 <code>WithRecurrenceSchedule</code>를 사용합니다.</p>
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
<p><code>CronTrigger</code>의 동일한 semantics와 같은 두 개의 트리거 특정 지침, 그리고 일반 <code>IgnoreMisfirePolicy</code> :</p>
<ul>
<li><code>MisfireInstruction.RecurrenceTrigger.FireOnceNow</code></li>
<li><code>MisfireInstruction.RecurrenceTrigger.DoNothing</code></li>
<li><code>MisfireInstruction.IgnoreMisfirePolicy</code></li>
</ul>
<p>'스마트 정책' 명령 (기본값)은 <code>FireOnceNow</code>을 의미합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=WEEKLY;BYDAY=MO", b =&gt; b
        .WithMisfireHandlingInstructionDoNothing())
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
<p><code>RecurrenceTrigger</code>는 기존 <code>QRTZ_SIMPROP_TRIGGERS</code> 테이블에 저장되므로 스키마가 필요하지 않습니다. RRULE 문자열은 <code>STR_PROP_1</code> 열 (최대 512 문자)이며 트리거 유형 디바이더는 <code>RECUR</code>입니다.</p>
`,
  en: `<blockquote>
<p><strong>TIP</strong> 
RecurrenceTrigger is available from Quartz.NET 3.18 onwards.</p>
</blockquote>
<p>RecurrenceTrigger schedules with iCalendar RFC 5545 recurrence rules (RRULE). It covers patterns CronTrigger and SimpleTrigger
cannot express, such as "every 2nd Monday of the month", "every other week on Monday, Wednesday and Friday", or "the last
weekday of March each year". It takes a standard RRULE string and computes fire times lazily, without materializing all
occurrences.</p>
<h2 id="rrule-basics">RRULE Basics</h2>
<p>An RRULE is semicolon-separated key-value pairs. <code>FREQ</code>, the base frequency, is required; the other properties refine the
pattern:</p>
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
<code>COUNT</code> and <code>UNTIL</code> are mutually exclusive in one RRULE.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>COUNT</code> counts actual firings (<code>TimesTriggered</code>), not theoretical occurrences. Misfired
occurrences that are skipped (e.g., by the <code>DoNothing</code> misfire policy) do <strong>not</strong> count;
an immediate fire caused by the misfire policy (e.g., <code>FireOnceNow</code>) <strong>does</strong>. This follows
Quartz.NET trigger semantics and differs from strict RFC 5545 occurrence counting.</p>
</blockquote>
<h2 id="examples">Examples</h2>
<p><strong>Every 2nd Monday of the month at 9:00 AM:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("monthlyTrigger", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO")
    .StartAt(DateBuilder.DateOf(9, 0, 0, 1, 1, 2025))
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
<p>Recurrence calculations use the system's local time zone unless you set another with the builder's <code>InTimeZone</code> method:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=MONTHLY;BYDAY=2MO", b =&gt; b
        .InTimeZone(Quartz.Util.TimeZoneUtil.FindTimeZoneById("Eastern Standard Time")))
    .StartNow()
    .Build();</code></pre>
<h2 id="di-hosted-service-configuration">DI / Hosted Service Configuration</h2>
<p>With <code>AddQuartz()</code>, use <code>WithRecurrenceSchedule</code> on the trigger:</p>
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
<p>Two trigger-specific instructions, with the same semantics as CronTrigger's, plus the generic <code>IgnoreMisfirePolicy</code>:</p>
<ul>
<li><code>MisfireInstruction.RecurrenceTrigger.FireOnceNow</code></li>
<li><code>MisfireInstruction.RecurrenceTrigger.DoNothing</code></li>
<li><code>MisfireInstruction.IgnoreMisfirePolicy</code></li>
</ul>
<p>The 'smart policy' instruction (the default) means <code>FireOnceNow</code>.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger1", "group1")
    .WithRecurrenceSchedule("FREQ=WEEKLY;BYDAY=MO", b =&gt; b
        .WithMisfireHandlingInstructionDoNothing())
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
<p>RecurrenceTrigger is stored in the existing <code>QRTZ_SIMPROP_TRIGGERS</code> table, so no schema change is needed. The RRULE string is
in the <code>STR_PROP_1</code> column (max 512 characters), and the trigger type discriminator is <code>RECUR</code>.</p>
`
})
