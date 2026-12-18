// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/crontriggers", {
  ko: `<p>매주 금요일 정오, 평일 오전 9시 30분, 매주 월·수·금 오전 9시부터 10시 사이에 5분 간격처럼 달력 기준으로 반복되는 일정에는 <code>CronTrigger</code>를 사용합니다. <code>SimpleTrigger</code>처럼 일정이 적용되는 시작 시각이 있으며 필요하면 종료 시각도 지정할 수 있습니다.</p>
<h2 id="cron-expressions">Cron 표현식</h2>
<p>Cron 표현식은 공백으로 구분된 6개 또는 7개의 필드로 구성됩니다. 순서대로 초, 분, 시, 일, 월, 요일, 선택 사항인 연도입니다. 각 필드는 단일 값, 목록, 범위, 증분 또는 허용된 특수 문자를 받습니다. <code>0 0 12 ? * WED</code>는 매주 수요일 정오를 의미합니다.</p>
<p><a href="#/quartz-4.x/cron-expressions">Cron 표현식 레퍼런스</a>에서 필드 표와 모든 특수 문자(<code>*</code>, <code>?</code>, <code>-</code>, <code>,</code>, <code>/</code>, <code>L</code>, <code>W</code>, <code>#</code>, 트리거 간 부하를 분산하는 해시 토큰 <code>H</code>), 실제 예제를 확인할 수 있습니다.</p>
<h2 id="example-cron-expressions">Cron 표현식 예제</h2>
<p>더 많은 예제는 <code>CronTrigger</code> API 문서를 참고하세요.</p>
<table>
<thead>
<tr>
<th>표현식</th>
<th>실행 시점</th>
</tr>
</thead>
<tbody><tr>
<td><code>0 0/5 * * * ?</code></td>
<td>5분마다</td>
</tr>
<tr>
<td><code>10 0/5 * * * ?</code></td>
<td>5분마다 해당 분의 10초에 실행(10:00:10, 10:05:10 등)</td>
</tr>
<tr>
<td><code>0 30 10-13 ? * WED,FRI</code></td>
<td>매주 수요일과 금요일 10:30, 11:30, 12:30, 13:30</td>
</tr>
<tr>
<td><code>0 0/30 8-9 5,20 * ?</code></td>
<td>매월 5일과 20일 오전 8시부터 10시 전까지 30분마다 실행합니다. 08:00, 08:30, 09:00, 09:30에 실행하며 10:00은 제외합니다.</td>
</tr>
</tbody></table>
<p>오전 9시부터 10시 사이에는 5분마다, 오후 1시부터 10시 사이에는 20분마다 실행하는 일정처럼 하나의 트리거로 표현하기 어려운 경우가 있습니다. 트리거 두 개를 만들어 같은 작업에 등록하세요.</p>
<h2 id="building-crontriggers">CronTrigger 만들기</h2>
<p><code>TriggerBuilder</code>로 공통 속성을, <code>WithCronSchedule</code> 확장 메서드로 <code>CronTrigger</code> 전용 속성을 설정합니다. <code>CronScheduleBuilder.Create(cronExpression)</code>으로 일정을 별도로 만들면 변수에 저장하거나 여러 트리거가 공유할 수 있습니다. 문자열을 코드로 조립하려면 <a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically">Cron 표현식을 코드로 만들기</a>를 참고하세요.</p>
<p><strong>표현식 문자열 없이 인라인으로 구성하기(4.3)</strong></p>
<pre data-lang="csharp"><code>ITrigger weekdays = TriggerBuilder.Create()
    .WithIdentity("nightly", "group1")
    .WithCronSchedule(cron =&gt; cron.AtTime(new TimeOnly(3, 0)).OnWeekdays())  // "0 0 3 ? * MON-FRI"
    .ForJob("myJob", "group1")
    .Build();

ITrigger everyTenMinutes = TriggerBuilder.Create()
    .WithIdentity("poll", "group1")
    .WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(10)))          // "0 0/10 * ? * *"
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<ul>
<li>람다식은 새로운 <code>CronExpressionBuilder</code>를 구성합니다. <a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically">Cron 표현식을 코드로 만들기</a>를 참고하세요.</li>
<li><code>Every</code>는 시계 기준으로 계산합니다. 10분 간격이면 매시 00분, 10분, 20분 등에 실행합니다. 1분, 1시간 또는 하루를 나머지 없이 나눌 수 있는 간격을 지정합니다. 다른 간격이나 트리거 시작 시각 기준의 반복에는 <code>WithSimpleSchedule(interval)</code>을 사용하세요.</li>
</ul>
<p><strong>매일 오전 8시부터 오후 5시 사이에 2분마다 실행</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>매일 오전 10시 42분에 실행</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 ? * *")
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
    .WithCronSchedule("0 42 10 ? * WED", x =&gt; x
        .InTimeZone(TimeZones.FindById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>여러 트리거가 같은 일정을 공유하도록 일정을 먼저 만들 수도 있습니다.</p>
<pre data-lang="csharp"><code>CronScheduleBuilder schedule = CronScheduleBuilder
    .Create("0 42 10 ? * WED")
    .InTimeZone(TimeZones.FindById("Central America Standard Time"));

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule(schedule)
    .ForJob(myJobKey)
    .Build();</code></pre>
<p><code>TimeZones.FindById</code>는 <code>TimeZoneInfo.FindSystemTimeZoneById</code>에 등록된 시간대 해석기를 더해 사용합니다. <code>TimeZoneConverter</code> 플러그인을 추가하면 Linux에서도 Windows 시간대 ID를 해석할 수 있습니다. <a href="#/quartz-4.x/packages/timezoneconverter-integration">↗ TimeZoneConverter 통합</a></p>
<p><strong>자정부터 오전 7시 59분 사이에 해시로 결정된 시각에 하루 한 번 실행하여 트리거 간 부하 분산</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup", "maintenance")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .ForJob("cleanupJob", "maintenance")
    .Build();</code></pre>
<h2 id="crontrigger-misfire-instructions"><code>CronTrigger</code>의 실행 누락 처리 지침</h2>
<p>실행 누락(misfire)은 <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">트리거 자세히 보기</a>에서 설명합니다. CronTrigger의 처리 지침은 <code>CronTriggerMisfireInstruction</code> 열거형에 정의되어 있으며 API 문서에서 각각의 의미를 확인할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>처리 지침</th>
<th>실행 시점을 놓친 뒤의 동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmartPolicy</code></td>
<td>모든 트리거의 기본값입니다. <code>CronTrigger</code>에서는 <code>FireAndProceed</code>와 같습니다.</td>
</tr>
<tr>
<td><code>CronTriggerMisfireInstruction.FireAndProceed</code></td>
<td>스케줄러가 복구되는 즉시 한 번 실행하고 다음 예약 시각부터 원래 일정을 따릅니다.</td>
</tr>
<tr>
<td><code>CronTriggerMisfireInstruction.DoNothing</code></td>
<td>놓친 실행을 건너뛰고 다음 예약 시각을 기다립니다.</td>
</tr>
<tr>
<td><code>CronTriggerMisfireInstruction.IgnoreMisfires</code></td>
<td>놓친 실행을 모두 따라잡을 때까지 스케줄러가 처리할 수 있는 최대 속도로 실행합니다.</td>
</tr>
</tbody></table>
<p>구체적인 동작은 <code>CronTriggerImpl.UpdateAfterMisfire</code>에서 확인할 수 있습니다. <code>WithCronSchedule</code>에서 처리 지침을 설정하세요.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?", x =&gt; x
        .WithMisfireInstruction(CronTriggerMisfireInstruction.FireAndProceed))
    .ForJob("myJob", "group1")
    .Build();</code></pre>
`,
  en: `<p>Use a CronTrigger for a schedule that recurs on calendar notions rather than at the exact intervals of a
SimpleTrigger: "every Friday at noon", "every weekday at 9:30 am", "every 5 minutes between 9:00 am and
10:00 am on every Monday, Wednesday and Friday". Like a SimpleTrigger, it has a start time, when the
schedule comes into force, and an optional end time, when it stops.</p>
<h2 id="cron-expressions">Cron Expressions</h2>
<p>A cron expression is 6 or 7 whitespace-separated fields: seconds, minutes, hours, day-of-month, month,
day-of-week and an optional year. Each field takes a value, a list, a range, an increment, or a special
character allowed for that field. <code>0 0 12 ? * WED</code> means "every Wednesday at 12:00 pm".</p>
<p>The <a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> has the field table, every special character
(<code>*</code>, <code>?</code>, <code>-</code>, <code>,</code>, <code>/</code>, <code>L</code>, <code>W</code>, <code>#</code> and the <code>H</code> hash token that spreads load across triggers), and
worked examples.</p>
<h2 id="example-cron-expressions">Example Cron Expressions</h2>
<p>More are in the API documentation for CronTrigger.</p>
<table>
<thead>
<tr>
<th>Expression</th>
<th>Fires</th>
</tr>
</thead>
<tbody><tr>
<td><code>0 0/5 * * * ?</code></td>
<td>every 5 minutes</td>
</tr>
<tr>
<td><code>10 0/5 * * * ?</code></td>
<td>every 5 minutes, 10 seconds after the minute (10:00:10 am, 10:05:10 am, …)</td>
</tr>
<tr>
<td><code>0 30 10-13 ? * WED,FRI</code></td>
<td>at 10:30, 11:30, 12:30 and 13:30 every Wednesday and Friday</td>
</tr>
<tr>
<td><code>0 0/30 8-9 5,20 * ?</code></td>
<td>every half hour between 8 am and 10 am on the 5th and 20th of every month: 8:00, 8:30, 9:00 and 9:30, <strong>not</strong> 10:00</td>
</tr>
</tbody></table>
<p>Some schedules need more than one trigger, such as "every 5 minutes between 9:00 am and 10:00 am, and
every 20 minutes between 1:00 pm and 10:00 pm". Create two triggers and register both for the same job.</p>
<h2 id="building-crontriggers">Building CronTriggers</h2>
<p>Build a CronTrigger with <code>TriggerBuilder</code> (the main properties) and its <code>WithCronSchedule</code> extension
method (the CronTrigger-specific properties). <code>CronScheduleBuilder.Create(cronExpression)</code> builds the
same schedule on its own, to hold in a variable or share between triggers. To compose the expression
string in code, see
<a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically">Building cron expressions programmatically</a>.</p>
<p><strong>Assembled inline, with no expression string (4.3):</strong></p>
<pre data-lang="csharp"><code>ITrigger weekdays = TriggerBuilder.Create()
    .WithIdentity("nightly", "group1")
    .WithCronSchedule(cron =&gt; cron.AtTime(new TimeOnly(3, 0)).OnWeekdays())  // "0 0 3 ? * MON-FRI"
    .ForJob("myJob", "group1")
    .Build();

ITrigger everyTenMinutes = TriggerBuilder.Create()
    .WithIdentity("poll", "group1")
    .WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(10)))          // "0 0/10 * ? * *"
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<ul>
<li>The lambda configures a fresh <code>CronExpressionBuilder</code>; see
<a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically">Building cron expressions programmatically</a>.</li>
<li><code>Every</code> counts on the clock: every ten minutes is :00, :10, :20. It takes an interval that divides the
minute, hour or day evenly. For any other interval, or one counted from the trigger's start, use
<code>WithSimpleSchedule(interval)</code>.</li>
</ul>
<p><strong>Every other minute, between 8am and 5pm, every day:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?")
    .ForJob("myJob", "group1")
    .Build();</code></pre>
<p><strong>Daily at 10:42 am:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 42 10 ? * *")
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
    .WithCronSchedule("0 42 10 ? * WED", x =&gt; x
        .InTimeZone(TimeZones.FindById("Central America Standard Time")))
    .ForJob(myJobKey)
    .Build();</code></pre>
<p>or, with the schedule built first so that several triggers can share it:</p>
<pre data-lang="csharp"><code>CronScheduleBuilder schedule = CronScheduleBuilder
    .Create("0 42 10 ? * WED")
    .InTimeZone(TimeZones.FindById("Central America Standard Time"));

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule(schedule)
    .ForJob(myJobKey)
    .Build();</code></pre>
<p><code>TimeZones.FindById</code> is <code>TimeZoneInfo.FindSystemTimeZoneById</code> plus any registered resolvers. With the
<a href="#/quartz-4.x/packages/timezoneconverter-integration">TimeZoneConverter plugin</a> added, a Windows id resolves on
Linux.</p>
<p><strong>Once per day at a hash-derived time between midnight and 7:59 AM, spreading load across triggers:</strong></p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup", "maintenance")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .ForJob("cleanupJob", "maintenance")
    .Build();</code></pre>
<h2 id="crontrigger-misfire-instructions">CronTrigger Misfire Instructions</h2>
<p>Misfires are explained in <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">More About Triggers</a>.
CronTrigger's instructions are on the <code>CronTriggerMisfireInstruction</code> enum, whose API documentation
describes each:</p>
<table>
<thead>
<tr>
<th>Instruction</th>
<th>After a misfire</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmartPolicy</code></td>
<td>the default on every trigger; CronTrigger treats it as <code>FireAndProceed</code></td>
</tr>
<tr>
<td><code>CronTriggerMisfireInstruction.FireAndProceed</code></td>
<td>fires once as soon as the scheduler is back, then continues from the next scheduled time</td>
</tr>
<tr>
<td><code>CronTriggerMisfireInstruction.DoNothing</code></td>
<td>skips the missed firings and waits for the next scheduled time</td>
</tr>
<tr>
<td><code>CronTriggerMisfireInstruction.IgnoreMisfires</code></td>
<td>fires every missed firing, as fast as the scheduler can, until the schedule has caught up</td>
</tr>
</tbody></table>
<p>The behaviour is in <code>CronTriggerImpl.UpdateAfterMisfire</code>. Set the instruction on the cron schedule
(<code>WithCronSchedule</code>):</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("trigger3", "group1")
    .WithCronSchedule("0 0/2 8-17 * * ?", x =&gt; x
        .WithMisfireInstruction(CronTriggerMisfireInstruction.FireAndProceed))
    .ForJob("myJob", "group1")
    .Build();</code></pre>
`
})
