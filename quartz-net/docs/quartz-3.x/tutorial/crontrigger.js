// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/crontrigger", {
  ko: `<h2 id="introduction">소개</h2>
<p><code>CronTrigger</code>은 UNIX cron 도구의 스케줄링을 기반으로합니다. 매주 월요일부터 금요일까지 8시, 1시 30분마다 매주 금요일까지는 일정을 작성하는 것이 좋습니다.</p>
<h2 id="format">형식</h2>
<p>cron expression은 흰색 공간에 의해 분리 된 6 또는 7 필드의 문자열입니다. 각 필드는 허용 된 값과 특수 문자를 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th><strong>필드 이름</strong></th>
<th><strong>필수 여부</strong></th>
<th><strong>허용 값</strong></th>
<th><strong>허용 특수 문자</strong></th>
</tr>
</thead>
<tbody><tr>
<td>초</td>
<td>예</td>
<td>0-59</td>
<td>, - * / H</td>
</tr>
<tr>
<td>분</td>
<td>예</td>
<td>0-59</td>
<td>, - * / H</td>
</tr>
<tr>
<td>시</td>
<td>예</td>
<td>0-23</td>
<td>, - * / H</td>
</tr>
<tr>
<td>일</td>
<td>예</td>
<td>1-31</td>
<td>, - * ? / L W H</td>
</tr>
<tr>
<td>월</td>
<td>예</td>
<td>1-12 또는 JAN-DEC</td>
<td>, - * / H</td>
</tr>
<tr>
<td>요일</td>
<td>예</td>
<td>1-7 또는 SUN-SAT</td>
<td>, - * ? / L # H</td>
</tr>
<tr>
<td>연도</td>
<td>아니요</td>
<td>생략 가능, 1970-2099</td>
<td>, - * /</td>
</tr>
</tbody></table>
<p>간단한 표현을 설명합니다: <code>* * * * ? *</code>.</p>
<p>복잡한 것을 설명합니다: <code>0/5 14,18,3-39,52 * ? JAN,MAR,SEP MON-FRI 2002-2010</code>.</p>
<h2 id="special-characters">특수 문자</h2>
<ul>
<li><code>*</code> ("모든 값") : 필드의 모든 값. 분 필드의 <code>*</code>은 "모든 분"을 의미합니다.</li>
<li><code>?</code> ("특정 값"): 일 -의 월과 일 -의 주에 허용, 하나 설정하고 다른 열을 남길. 일주일에 <code>10</code> 일 동안 실행을 끄는 것은 <code>10</code>를 낮의 날과 <code>?</code>을 낮의 날에 두십시오.</li>
<li><code>-</code>: 범위. <code>10-12</code>는 시간 필드에서 "시간 10, 11 및 12"를 의미합니다.</li>
<li>,: 추가 값. <code>MON,WED,FRI</code>는 낮의 주 필드에 "월요일, 수요일 및 금요일"을 의미합니다.</li>
<li><code>/</code>: 증가. 초 필드의 <code>0/15</code>는 "초 <code>0</code>, 15, 30 및 45"를 의미합니다. <code>5/15</code>는 "초 5, 20, 35 및 50"를 의미합니다. <code>*</code> 이전에 <code>/</code>은 <code>0</code>와 동일합니다. <code>1/3</code>의 일 개월 필드는 "달의 첫날부터 3 일 동안"을 의미합니다.</li>
<li><code>L</code> ("마지막") : 두 가지 필드의 각각 다른 것을 의미합니다.<ul>
<li>1월 31일, 1월 28일, 2월 28일은 1월 31일까지입니다. <code>L-3</code>는 지난날 3일 전입니다: 31일 월 28일.</li>
<li>그 자체에 일-of-week에서, 그것은 "7"또는 "SAT"을 의미합니다. 다른 값이 "달의 마지막 xxx 일": <code>6L</code>은 월의 마지막 금요일입니다.</li>
<li>목록 또는 범위로 <code>L</code>을 결합하지 마십시오. 결과가 혼란스럽습니다.</li>
</ul>
</li>
<li><code>W</code> ("주일"): 주일 (월요일-금요일) 가장 가까운 날. <code>15W</code>의 일-의 월은 "15 일 가장 가까운 주일": 15 일 토요일, 월요일 16 일 화요일 화요일 15 일 화요일입니다. 또 다른 달에 횡단하지 마십시오 : 1 월 <code>1W</code>는 월요일에 토요일 실행입니다. 3rd. <code>W</code>는 단일만 작동하며, 범위나 목록이 아닙니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> <code>L</code>과 <code>W</code>는 <code>LW</code>로 일 개월 필드에 결합합니다. "달의 마지막 주일"</p>
</blockquote>
<ul>
<li><code>#</code>: "nth" XXX 일의 달. <code>6#3</code>는 1주일 3주일(금)입니다. (일 6=금, <code>#3</code>=3번째) <code>2#1</code>는 첫 월요일과 <code>4#5</code>는 다섯 번째 수요일입니다. 한 달이 5 일이 없다면 <code>#5</code>는 그 달을 불지 않습니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 특수 문자와 주의 달과 일의 이름은 민감하지 않습니다. MON는 수도와 동일합니다.</p>
</blockquote>
<h2 id="h-hash-for-load-distribution">로드 배포에 대한 H (hash)</h2>
<p><code>H</code> ("hash") 값의 자리에서 트리거를 시간 전체에 확산합니다. <code>0 0 0 * * ?</code> (일부)와 같은 동일한 표현으로 많은 트리거, 그렇지 않으면 모든 실행을 한 번에하고 자원 스파이크를 유발합니다.</p>
<p><code>H</code>은 트리거의 정체성 (이름 및 그룹)에서 파생 된 세분화 가치에 대한 해결. 그것은 정체성이 변경되지 않는 동안 안정 유지하고 트리거 사이에 다릅니다.</p>
<h3 id="syntax">Syntax</h3>
<table>
<thead>
<tr>
<th align="left"><strong>표현식</strong></th>
<th align="left"><strong>의미</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>H</code></td>
<td align="left">필드의 전체 범위 내에서 Hash 값</td>
</tr>
<tr>
<td align="left"><code>H(0-7)</code></td>
<td align="left">Hash 값은 범위 0에서 7으로 변형되었습니다.</td>
</tr>
<tr>
<td align="left"><code>H/15</code></td>
<td align="left">Hash-derived 오프셋, 그 다음 각 15 (예 : 7, 22, 37, 52)</td>
</tr>
<tr>
<td align="left"><code>H(0-29)/10</code></td>
<td align="left">0-29의 해시 파생 된 오프셋, 그 다음 10 (예 : 3, 13, 23)</td>
</tr>
</tbody></table>
<ul>
<li><code>H</code>은 고정 값 (예, <code>H,30,45</code>)을 가진 comma-separated 목록에서 나타날 수 있습니다.</li>
<li><code>H</code>은 년 분야에서 지원되지 않으며 <code>L</code>, <code>W</code> 또는 <code>#</code>과 결합 할 수 없습니다.</li>
</ul>
<h3 id="examples">예제</h3>
<table>
<thead>
<tr>
<th align="left"><strong>표현식</strong></th>
<th align="left"><strong>설명</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 H H * * ?</code></td>
<td align="left">1일 1시간, 1분</td>
</tr>
<tr>
<td align="left"><code>0 H H(0-7) * * ?</code></td>
<td align="left">중심과 7:59 AM 사이에 하루에 한 번</td>
</tr>
<tr>
<td align="left"><code>0 H/15 * * * ?</code></td>
<td align="left">해시 파생상품부터 시작되는 매 15분</td>
</tr>
<tr>
<td align="left"><code>H H H * * ?</code></td>
<td align="left">독특한 두 번째, 분, 시간에서 하루에 한 번</td>
</tr>
</tbody></table>
<h3 id="usage-with-triggerbuilder"><code>TriggerBuilder</code>과 함께 사용</h3>
<p>빌더는 해시 씨앗으로 트리거 정체성을 사용합니다. <code>WithIdentity()</code>을 호출하거나 해시는 임의 GUID에서 파생됩니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .Build();</code></pre>
<p>명시된 해시 키는 트리거 ID가 필요하지 않습니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithCronSchedule("0 H H(0-7) * * ?", "nightly-cleanup")
    .Build();</code></pre>
<p>또는 <code>CronExpression</code>을 직접 구성:</p>
<pre data-lang="csharp"><code>var expr = new CronExpression("0 H H(0-7) * * ?", "nightly-cleanup");</code></pre>
<blockquote>
<p><strong>TIP</strong> <code>CronExpressionString</code>은 해결된 표현(예: <code>"0 23 3 * * ?"</code>)을 반환하며, H 토큰이 계산된 값으로 대체됩니다. 해결 된 양식은 데이터베이스 저장소이 무엇인지, 그래서 스케줄러 재시작을 통해 안정 유지.</p>
</blockquote>
<h2 id="building-cron-expressions-programmatically">Cron 표현식을 코드로 만들기</h2>
<p>사용자 입력에서 표현을 만들기 위해, 드롭다운과 스케줄링 UI와 같은, concatenating 문자열 대신에 유창한 <code>CronExpressionBuilder</code>을 사용합니다:</p>
<pre data-lang="csharp"><code>CronExpression expression = CronExpressionBuilder.Create()
    .WithSecond(0)
    .WithMinuteIncrements(0, 15) // every 15 minutes
    .WithHourRange(8, 17)        // between 8:00 and 17:59
    .OnWeekdays()                // Monday through Friday
    .Build(); // "0 0/15 8-17 ? * MON-FRI"

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithSchedule(CronScheduleBuilder.CronSchedule(expression))
    .Build();</code></pre>
<p>각 필드에는 단일 값, 목록, 범위 및 증가 형태 (예 : <code>WithHour</code>, <code>WithHours</code>, <code>WithHourRange</code>, <code>WithHourIncrements</code>)이 있습니다. 특수 문자는 자신의 방법을 가지고 있습니다.</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().OnLastDayOfMonth();                         // "* * * L * ?"
CronExpressionBuilder.Create().OnNearestWeekdayOfMonth(15);                // "* * * 15W * ?"
CronExpressionBuilder.Create().OnNthDayOfWeekOfMonth(DayOfWeek.Friday, 3); // "* * * ? * FRI#3"
CronExpressionBuilder.Create().OnLastDayOfWeekOfMonth(DayOfWeek.Friday);   // "* * * ? * FRIL"</code></pre>
<p>Rules:</p>
<ul>
<li><code>*</code> (모든 값)에 기본 설정된 필드.</li>
<li>각 필드는 한 번 구성 할 수 있습니다. 다시 <code>InvalidOperationException</code>을 던져.</li>
<li>Day-of-month과 day-of-week는 상호적으로 독점적으로 입니다. 빌더는 <code>?</code>로 사용되지 않는 것을 렌더링하고 둘 다 구성하면 던집니다.</li>
<li>값은 각 필드의 허용 범위에 대해 검증 된 eagerly입니다. <code>Build()</code>은 완전히 검증 된 <code>CronExpression</code>를 반환합니다. <code>ToString()</code>은 표현 문자열 만 반환합니다.</li>
<li>주일의 일은 이름 (<code>MON</code>, <code>FRI</code>, ...)로 방출되므로 주일마다 다른 숫자가 서로 다른 cron 방언을 통해 표현이 비추어납니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> <code>CronExpressionBuilder</code>은 <code>Quartz.NET</code> 3.19에서 사용할 수 있습니다.</p>
</blockquote>
<h2 id="examples-1">예제</h2>
<table>
<thead>
<tr>
<th align="left"><strong>표현식</strong></th>
<th align="left"><strong>의미</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 12 * * ?</code></td>
<td align="left">매일 오후 12시 (noon)에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * *</code></td>
<td align="left">매일 오전 10시 15 분에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ?</code></td>
<td align="left">매일 오전 10시 15 분에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? *</code></td>
<td align="left">매일 오전 10시 15 분에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? 2005</code></td>
<td align="left">2005 년 동안 매일 오전 10시 15 분에</td>
</tr>
<tr>
<td align="left"><code>0 * 14 * * ?</code></td>
<td align="left">매일 오후 2시에서 시작하며 오후 2시 59분에 종료됩니다.</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14 * * ?</code></td>
<td align="left">매일 오후 2시에서 시작하여 오후 2시 55분에 마감됩니다.</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14,18 * * ?</code></td>
<td align="left">오후 2시 이후부터 시작하여 오후 2시 55분에 마감되며, 오후 6시 이후 5분마다 운행되며, 매일 오후 6시 55분까지 운행</td>
</tr>
<tr>
<td align="left"><code>0 0-5 14 * * ?</code></td>
<td align="left">매일 오후 2시에서 시작하여 오후 2시 5분에서 종료</td>
</tr>
<tr>
<td align="left"><code>0 10,44 14 ? 3 WED</code></td>
<td align="left">오후 2시 10분과 오후 2시 44분은 3월의 달에 매주 수요일입니다.</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">매주 월요일, 화요일, 수요일, 목요일, 금요일</td>
</tr>
<tr>
<td align="left"><code>0 15 10 15 * ?</code></td>
<td align="left">매월 15 일 15시 15 분에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L * ?</code></td>
<td align="left">매월 마지막 날 오전 10시 15 분에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L-2 * ?</code></td>
<td align="left">10:15에서 2 일 매월 마지막 날</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">매월 마지막 금요일 오전 10시 15분</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L 2002-2005</code></td>
<td align="left">10:15에서 매년 매주 금요일의 10:15에 2002, 2003, 2004 및 2005 년</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6#3</code></td>
<td align="left">매월 셋째 금요일 오전 10시 15분</td>
</tr>
<tr>
<td align="left"><code>0 0 12 1/5 * ?</code></td>
<td align="left">12pm (noon) 매월 5 일마다 매월 첫날부터 시작합니다.</td>
</tr>
<tr>
<td align="left"><code>0 11 11 11 11 ?</code></td>
<td align="left">11월 11일 오전 11시 11분</td>
</tr>
<tr>
<td align="left"><code>H H H * * ?</code></td>
<td align="left">해시 파생된 두 번째, 분, 시간 (바디 건너 뛰기)에서 하루에 한 번</td>
</tr>
<tr>
<td align="left"><code>0 H H(0-7) * * ?</code></td>
<td align="left">낮과 저녁 7시 59 분 사이에 하루를 한 번, 해시-거시 시간에</td>
</tr>
<tr>
<td align="left"><code>0 H/15 * * * ?</code></td>
<td align="left">해시 파생상품부터 시작되는 매 15분</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong>는 <code>?</code>과 <code>*</code>의 효과를 낮의 주 및 낮의 달 필드에 마쳤습니다.</p>
</blockquote>
<h2 id="notes">참고 사항</h2>
<blockquote class="warn">
<p>하루 주간과 일 개월의 값 모두 설정 경고는 완전히 지원되지 않습니다 :이 필드 중 하나에서 <code>?</code>을 사용합니다. 걷기 일찍 morning 시간에 실행 시간을 돌보는 것은 현지 시간의 변경을 절약 할 때 (미국 현지에서 일반적으로 2:00 AM 이후 1 시간). 이동은 뒤로 이동하거나 앞으로 이동하는지 여부에 따라, 뛰거나 반복 할 수 있습니다. 당신의 Locale의 특정을 위해 전 세계 일광 절약 시간을 보십시오. <a href="https://secure.wikimedia.org/wikipedia/en/wiki/Daylight_saving_time_around_the_world">↗ Daylight saving time around the world</a></p>
</blockquote>
`,
  en: `<h2 id="introduction">Introduction</h2>
<p><code>CronTrigger</code> is based on the scheduling of the UNIX cron tool. It uses cron expressions to build schedules such as "at 8:00am every Monday through Friday" or "at 1:30am every last Friday of the month".</p>
<h2 id="format">Format</h2>
<p>A cron expression is a string of 6 or 7 fields separated by white space. Each field takes its allowed values and special characters:</p>
<table>
<thead>
<tr>
<th><strong>Field Name</strong></th>
<th><strong>Mandatory</strong></th>
<th><strong>Allowed Values</strong></th>
<th><strong>Allowed Special Characters</strong></th>
</tr>
</thead>
<tbody><tr>
<td>Seconds</td>
<td>YES</td>
<td>0-59</td>
<td>, - * / H</td>
</tr>
<tr>
<td>Minutes</td>
<td>YES</td>
<td>0-59</td>
<td>, - * / H</td>
</tr>
<tr>
<td>Hours</td>
<td>YES</td>
<td>0-23</td>
<td>, - * / H</td>
</tr>
<tr>
<td>Day of month</td>
<td>YES</td>
<td>1-31</td>
<td>, - * ? / L W H</td>
</tr>
<tr>
<td>Month</td>
<td>YES</td>
<td>1-12 or JAN-DEC</td>
<td>, - * / H</td>
</tr>
<tr>
<td>Day of week</td>
<td>YES</td>
<td>1-7 or SUN-SAT</td>
<td>, - * ? / L # H</td>
</tr>
<tr>
<td>Year</td>
<td>NO</td>
<td>empty, 1970-2099</td>
<td>, - * /</td>
</tr>
</tbody></table>
<p>A simple expression: <code>* * * * ? *</code></p>
<p>A complex one: <code>0/5 14,18,3-39,52 * ? JAN,MAR,SEP MON-FRI 2002-2010</code></p>
<h2 id="special-characters">Special characters</h2>
<ul>
<li><code>*</code> ("all values"): every value in the field. <code>*</code> in the minute field means "every minute".</li>
<li><code>?</code> ("no specific value"): allowed in day-of-month and day-of-week, to set one and leave the other open. To fire on the 10th of the month whatever the weekday, put <code>10</code> in day-of-month and <code>?</code> in day-of-week.</li>
<li><code>-</code>: a range. <code>10-12</code> in the hour field means "the hours 10, 11 and 12".</li>
<li><code>,</code>: additional values. <code>MON,WED,FRI</code> in the day-of-week field means "Monday, Wednesday and Friday".</li>
<li><code>/</code>: increments. <code>0/15</code> in the seconds field means "the seconds 0, 15, 30 and 45"; <code>5/15</code> means "the seconds 5, 20, 35 and 50". <code>*</code> before the <code>/</code> is the same as <code>0</code>. <code>1/3</code> in the day-of-month field means "every 3 days starting on the first day of the month".</li>
<li><code>L</code> ("last"): means something different in each of its two fields.<ul>
<li>In day-of-month, <code>L</code> is the last day of the month: day 31 for January, day 28 for February in non-leap years. <code>L-3</code> is three days before the last day: the 28th of a 31-day month.</li>
<li>In day-of-week on its own, it means "7" or "SAT". After another value it means "the last xxx day of the month": <code>6L</code> is the last Friday of the month.</li>
<li>Do not combine <code>L</code> with lists or ranges; the results are confusing.</li>
</ul>
</li>
<li><code>W</code> ("weekday"): the weekday (Monday-Friday) nearest the given day. <code>15W</code> in day-of-month means "the nearest weekday to the 15th": Friday the 14th if the 15th is a Saturday, Monday the 16th if it is a Sunday, Tuesday the 15th if it is a Tuesday. It never crosses into another month: <code>1W</code> on a month whose 1st is a Saturday fires on Monday the 3rd. <code>W</code> works only with a single day, not a range or list.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>
<code>L</code> and <code>W</code> combine in the day-of-month field as <code>LW</code>: <em>"last weekday of the month"</em>.</p>
</blockquote>
<ul>
<li><code>#</code>: "the nth" XXX day of the month. <code>6#3</code> in day-of-week is the third Friday of the month (day 6 = Friday, <code>#3</code> = the 3rd one). <code>2#1</code> is the first Monday and <code>4#5</code> the fifth Wednesday. If the month has no 5th such day, <code>#5</code> does not fire that month.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
Special characters and the names of months and days of the week are not case sensitive. MON is the same as mon.</p>
</blockquote>
<h2 id="h-hash-for-load-distribution">H (hash) for load distribution</h2>
<p><code>H</code> ("hash") in place of a value spreads triggers across time. Many triggers with the same expression, such as <code>0 0 0 * * ?</code> (midnight daily), otherwise all fire at once and cause resource spikes.</p>
<p><code>H</code> resolves to a <strong>deterministic</strong> value derived from the trigger's identity (name and group). It stays stable while the identity does not change, and differs between triggers.</p>
<h3 id="syntax">Syntax</h3>
<table>
<thead>
<tr>
<th align="left"><strong>Expression</strong></th>
<th align="left"><strong>Meaning</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>H</code></td>
<td align="left">Hash value within the full range of the field</td>
</tr>
<tr>
<td align="left"><code>H(0-7)</code></td>
<td align="left">Hash value constrained to the range 0 through 7</td>
</tr>
<tr>
<td align="left"><code>H/15</code></td>
<td align="left">Hash-derived offset, then repeat every 15 (e.g., 7, 22, 37, 52)</td>
</tr>
<tr>
<td align="left"><code>H(0-29)/10</code></td>
<td align="left">Hash-derived offset in 0-29, then repeat every 10 (e.g., 3, 13, 23)</td>
</tr>
</tbody></table>
<ul>
<li><code>H</code> can appear in <strong>comma-separated lists</strong> with fixed values (e.g., <code>H,30,45</code>).</li>
<li><code>H</code> is <strong>not</strong> supported in the Year field, and cannot be combined with <code>L</code>, <code>W</code> or <code>#</code>.</li>
</ul>
<h3 id="examples">Examples</h3>
<table>
<thead>
<tr>
<th align="left"><strong>Expression</strong></th>
<th align="left"><strong>Description</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 H H * * ?</code></td>
<td align="left">Once per day at a hash-derived hour and minute</td>
</tr>
<tr>
<td align="left"><code>0 H H(0-7) * * ?</code></td>
<td align="left">Once per day between midnight and 7:59 AM</td>
</tr>
<tr>
<td align="left"><code>0 H/15 * * * ?</code></td>
<td align="left">Every 15 minutes, starting from a hash-derived offset</td>
</tr>
<tr>
<td align="left"><code>H H H * * ?</code></td>
<td align="left">Once per day at a unique second, minute, and hour</td>
</tr>
</tbody></table>
<h3 id="usage-with-triggerbuilder">Usage with TriggerBuilder</h3>
<p>The builder uses the trigger identity as the hash seed. You <strong>must</strong> call <code>WithIdentity()</code>, or the hash is derived from a random GUID:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .Build();</code></pre>
<p>An explicit hash key needs no trigger identity:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithCronSchedule("0 H H(0-7) * * ?", "nightly-cleanup")
    .Build();</code></pre>
<p>Or construct a <code>CronExpression</code> directly:</p>
<pre data-lang="csharp"><code>var expr = new CronExpression("0 H H(0-7) * * ?", "nightly-cleanup");</code></pre>
<blockquote>
<p><strong>TIP</strong>
<code>CronExpressionString</code> returns the <strong>resolved</strong> expression (e.g., <code>"0 23 3 * * ?"</code>), with H tokens replaced by their computed values. The resolved form is what the database stores, so it stays stable across scheduler restarts.</p>
</blockquote>
<h2 id="building-cron-expressions-programmatically">Building cron expressions programmatically</h2>
<p>To build an expression from user input, such as a scheduling UI with dropdowns, use the fluent <code>CronExpressionBuilder</code> instead of concatenating strings:</p>
<pre data-lang="csharp"><code>CronExpression expression = CronExpressionBuilder.Create()
    .WithSecond(0)
    .WithMinuteIncrements(0, 15) // every 15 minutes
    .WithHourRange(8, 17)        // between 8:00 and 17:59
    .OnWeekdays()                // Monday through Friday
    .Build(); // "0 0/15 8-17 ? * MON-FRI"

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithSchedule(CronScheduleBuilder.CronSchedule(expression))
    .Build();</code></pre>
<p>Each field has a single value, list, range and increment form (e.g. <code>WithHour</code>, <code>WithHours</code>, <code>WithHourRange</code>, <code>WithHourIncrements</code>). The special characters have their own methods:</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().OnLastDayOfMonth();                         // "* * * L * ?"
CronExpressionBuilder.Create().OnNearestWeekdayOfMonth(15);                // "* * * 15W * ?"
CronExpressionBuilder.Create().OnNthDayOfWeekOfMonth(DayOfWeek.Friday, 3); // "* * * ? * FRI#3"
CronExpressionBuilder.Create().OnLastDayOfWeekOfMonth(DayOfWeek.Friday);   // "* * * ? * FRIL"</code></pre>
<p>Rules:</p>
<ul>
<li>Unconfigured fields default to <code>*</code> (every value).</li>
<li>Each field can be configured once; configuring it again throws <code>InvalidOperationException</code>.</li>
<li>Day-of-month and day-of-week are mutually exclusive. The builder renders the unused one as <code>?</code> and throws if you configure both.</li>
<li>Values are validated eagerly against each field's allowed range. <code>Build()</code> returns a fully validated <code>CronExpression</code>; <code>ToString()</code> returns only the expression string.</li>
<li>Days of the week are emitted as names (<code>MON</code>, <code>FRI</code>, ...), so the expressions stay unambiguous across cron dialects that number weekdays differently.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>
<code>CronExpressionBuilder</code> is available from Quartz.NET 3.19 onwards.</p>
</blockquote>
<h2 id="examples-1">Examples</h2>
<table>
<thead>
<tr>
<th align="left"><strong>Expression</strong></th>
<th align="left"><strong>Meaning</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 12 * * ?</code></td>
<td align="left">At 12pm (noon) every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * *</code></td>
<td align="left">At 10:15am every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ?</code></td>
<td align="left">At 10:15am every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? *</code></td>
<td align="left">At 10:15am every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? 2005</code></td>
<td align="left">At 10:15am every day during the year 2005</td>
</tr>
<tr>
<td align="left"><code>0 * 14 * * ?</code></td>
<td align="left">Every minute starting at 2pm and ending at 2:59pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14 * * ?</code></td>
<td align="left">Every 5 minutes starting at 2pm and ending at 2:55pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14,18 * * ?</code></td>
<td align="left">Every 5 minutes starting at 2pm and ending at 2:55pm, AND every 5 minutes starting at 6pm and ending at 6:55pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 0-5 14 * * ?</code></td>
<td align="left">Every minute starting at 2pm and ending at 2:05pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 10,44 14 ? 3 WED</code></td>
<td align="left">At 2:10pm and at 2:44pm every Wednesday in the month of March.</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">At 10:15am every Monday, Tuesday, Wednesday, Thursday and Friday</td>
</tr>
<tr>
<td align="left"><code>0 15 10 15 * ?</code></td>
<td align="left">At 10:15am on the 15th day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L * ?</code></td>
<td align="left">At 10:15am on the last day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L-2 * ?</code></td>
<td align="left">At 10:15am two days before the last day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">At 10:15am on the last Friday of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L 2002-2005</code></td>
<td align="left">At 10:15am on every last Friday of every month during the years 2002, 2003, 2004 and 2005</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6#3</code></td>
<td align="left">At 10:15am on the third Friday of every month</td>
</tr>
<tr>
<td align="left"><code>0 0 12 1/5 * ?</code></td>
<td align="left">At 12pm (noon) every 5 days every month, starting on the first day of the month.</td>
</tr>
<tr>
<td align="left"><code>0 11 11 11 11 ?</code></td>
<td align="left">Every November 11th at 11:11am.</td>
</tr>
<tr>
<td align="left"><code>H H H * * ?</code></td>
<td align="left">Once per day at a hash-derived second, minute, and hour (spread across triggers)</td>
</tr>
<tr>
<td align="left"><code>0 H H(0-7) * * ?</code></td>
<td align="left">Once per day between midnight and 7:59 AM, at a hash-derived time</td>
</tr>
<tr>
<td align="left"><code>0 H/15 * * * ?</code></td>
<td align="left">Every 15 minutes, starting from a hash-derived offset</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> 
Mind the effect of <code>?</code> and <code>*</code> in the day-of-week and day-of-month fields.</p>
</blockquote>
<h2 id="notes">Notes</h2>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Setting both a day-of-week and a day-of-month value is not fully supported: use <code>?</code> in one of these fields.
<strong>WARNING</strong> 
Take care with fire times in the early-morning hours when daylight saving time changes in your locale (in US locales, typically the hour before and after 2:00 AM). The shift can skip or repeat a firing, depending on whether the clock moves back or forward. See <a href="https://secure.wikimedia.org/wikipedia/en/wiki/Daylight_saving_time_around_the_world">Daylight saving time around the world</a> for your locale's specifics.</p>
</blockquote>
`
})
