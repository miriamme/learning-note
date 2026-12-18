// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/crontrigger", {
  ko: `<h2 id="introduction">소개</h2>
<p>cron은 오랜 시간 동안 주변에 있었던 UNIX 도구이므로 스케줄링 기능은 강력하고 입증되었습니다. <code>CronTrigger</code> 클래스는 cron의 스케줄링 기능을 기반으로합니다.</p>
<p><code>CronTrigger</code>은 "cron expressions"를 사용합니다. 즉, 매주 월요일부터 금요일"또는 "At 1:30am을 매월 마지막 금요일"과 같은 일정을 만들 수 있습니다.</p>
<p>Cron 표현은 강력하지만 꽤 혼란스럽습니다. 이 튜토리얼은 클러스터의 일부를 만들기 위해 목적의 일부가에서 클러스터 표현을 생성, 사용자가 포럼 또는 메일링 목록에 요청하기 전에 방문 할 수 있는 리소스를 제공.</p>
<h2 id="format">형식</h2>
<p>cron expression은 흰색 공간으로 분리된 6 또는 7개의 필드로 구성된 문자열입니다. 필드는 허용된 값의 모든 것을 포함할 수 있으며, 해당 필드의 허용된 특수 문자의 다양한 조합과 함께 사용할 수 있습니다. 필드는 다음과 같습니다.</p>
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
<td>, - * /</td>
</tr>
<tr>
<td>분</td>
<td>예</td>
<td>0-59</td>
<td>, - * /</td>
</tr>
<tr>
<td>시</td>
<td>예</td>
<td>0-23</td>
<td>, - * /</td>
</tr>
<tr>
<td>일</td>
<td>예</td>
<td>1-31</td>
<td>, - * ? / L W</td>
</tr>
<tr>
<td>월</td>
<td>예</td>
<td>1-12 또는 JAN-DEC</td>
<td>, - * /</td>
</tr>
<tr>
<td>요일</td>
<td>예</td>
<td>1-7 또는 SUN-SAT</td>
<td>, - * ? / L #</td>
</tr>
<tr>
<td>연도</td>
<td>아니요</td>
<td>생략 가능, 1970-2099</td>
<td>, - * /</td>
</tr>
</tbody></table>
<p>그래서 cron 표현은 다음과 같이 간단 할 수 있습니다 : **** ? *</p>
<p>또는 더 복잡한, 다음과 같이: 0/5 14,18,3-39,52 * ? JAN, MAR, SEP MON-FRI 2002-2010</p>
<h2 id="special-characters">특수 문자</h2>
<ul>
<li>("모든 값") - 필드 내에서 모든 값을 선택하기 위해 사용됩니다. 예를 들어, ""분 필드에서 ""모든 분"을 의미합니다.</li>
<li><strong>?</strong> ("특정 값") - 문자가 허용되지 않는 두 필드 중 하나에 무언가를 지정할 필요가있을 때 유용합니다. 그러나 다른 것은 아닙니다. 예를 들어, 나는 내 트리거를 달 (say, 10th)의 특정 날에 실행을 원하지만, 일이 일어나는 주의 하루를 걱정하지 마십시오, 나는 하루 개월 필드에서 "10"을 넣어 것입니다, 그리고 "?" 일 - 주간 필드. 아래 예제를 참고하십시오.</li>
<li><strong>-</strong> 범위를 지정하는 데 사용됩니다. 예를 들어, "10-12"는 시간 필드에서 "시간 10, 11 및 12"를 의미합니다.</li>
<li><strong>,</strong> - 추가 값을 지정하는 데 사용됩니다. 예를 들어, "MON, WED, FRI"는 낮의 현장에서 "일 월요일, 수요일, 금요일"을 의미합니다.</li>
<li><strong>/</strong> - 증가를 지정하는 데 사용됩니다. 예를 들어, 초 필드의 "0/15"은 "초 0, 15, 30 및 45"를 의미합니다. 그리고 초 필드에서 "5/15"은 "초 5, 20, 35 및 50"을 의미합니다. '' 캐릭터가 '/'를 지정할 수 있습니다. - 이 경우 ''는 '/' 이전의 '0'을 갖는 것과 같습니다. '1/3'은 일개월 필드에서 "매일 3 일마다 실행을 의미합니다.</li>
<li><strong>L</strong> ("마지막") - 허용되는 두 가지 필드의 각각 다른 의미가 있습니다. 예를 들어, 하루의 현장의 값 "L"은 "달의 마지막 날"을 의미합니다. - 1 월 31 일, 2 월 28 일, 비-일 년. 그 자체로 일주 분야에서 사용한다면 "7"또는 "SAT"를 의미합니다. 그러나 다른 값 후 일 -의 주간 필드에서 사용 하는 경우, 그것은 "달의 마지막 xxx 일"- 예를 들어 "6L"는 "달의 마지막 금요일"을 의미합니다. 또한 달력 달의 세 번째 마지막 날을 의미 할 수 있는 "L-3"과 같은 달의 마지막 날로부터 오프셋을 지정할 수 있습니다. 'L' 옵션을 사용할 때 목록 또는 값의 범위를 지정하지 않는 것이 중요합니다. confusing/unexpected 결과를 얻을 수 있습니다.</li>
<li><strong>W</strong> ("주일") - 주일 (월요일-금요일)을 가장 가까운 날 지정하는 데 사용됩니다. 예를 들어, "15W"를 하루 개월 필드의 값으로 지정한 경우, 의미는 "달 15 일에 가장 가까운 주일"입니다. 15일이 토요일이라면 트리거는 14일 금요일에 실행을 것입니다. 15일이 일요일이라면 트리거는 16일 월요일에 실행을 것입니다. 15일이 화요일이라면 15일 화요일에 실행을 것입니다. 그러나 하루의 가치로 "1W"를 지정하면 1st는 토요일이며, 트리거는 월요일 3rd에 실행을 붙일 것입니다. 한 달의 경계에 'jump'가되지 않습니다. 'W' 문자는 일 개월의 일일일일일일이 아닌 범위 또는 일 목록일 때만 지정할 수 있습니다. ** 'L'과 'W' 문자도 'LW'를 산출하는 일개월 필드에서 결합할 수 있습니다. 즉, "달의 마지막 주일"로 번역됩니다.</li>
<li><strong>#</strong> - "nth"를 지정하는 데 사용 XXX 일의 달. 예를 들어, 일 - 주간 필드의 "6 #3"의 값은 "달의 세 번째 금요일"(일 6 = 금요일과 "3" = 월 3rd)를 의미합니다. 다른 예: "2#1" = 월 첫 월요일과 "4#5" = 월 다섯 번째 수요일. "#5"를 지정하면 주 5 일 주일의 주 5가 아닌 경우, 그 달에는 필링이 발생하지 않습니다. ** 법적 문자와 주일의 이름은 민감한 경우 아닙니다. MON는 월요일과 동일합니다.</li>
</ul>
<h2 id="examples">예제</h2>
<p>다음은 몇 가지 전체 예입니다.</p>
<table>
<thead>
<tr>
<th align="left"><strong>표현식</strong></th>
<th align="left"><strong>의미</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 12 * * ?</code></td>
<td align="left">매일 12pm (noon)에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * *</code></td>
<td align="left">매일 오전 10시 15 분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ?</code></td>
<td align="left">매일 오전 10시 15 분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? *</code></td>
<td align="left">매일 오전 10시 15 분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? 2005</code></td>
<td align="left">2005 년 10:15am에서 매일 실행</td>
</tr>
<tr>
<td align="left"><code>0 * 14 * * ?</code></td>
<td align="left">매일 오후 2시에서 시작하여 오후 2시 59분에 종료합니다.</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14 * * ?</code></td>
<td align="left">매일 오후 2시에서 시작하여 오후 2시 55분에 종료합니다.</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14,18 * * ?</code></td>
<td align="left">오후 2시에서 시작하여 오후 2시 55분에 종료되며, 매일 오후 6시에서 시작하여 오후 6시 55분에서 종료됩니다.</td>
</tr>
<tr>
<td align="left"><code>0 0-5 14 * * ?</code></td>
<td align="left">매일 오후 2시에서 시작하여 오후 2시 5분에서 종료됩니다.</td>
</tr>
<tr>
<td align="left"><code>0 10,44 14 ? 3 WED</code></td>
<td align="left">3월 2일(수) 오후 10시와 오후 2시 44분에 실행가 발생했습니다.</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">매주 월요일, 화요일, 수요일, 목요일, 금요일 오전 10시 15분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 15 * ?</code></td>
<td align="left">매월 15 일 15시 15 분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L * ?</code></td>
<td align="left">매월 마지막 날 오전 10시 15분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L-2 * ?</code></td>
<td align="left">매월 둘째날 오전 10시 15분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">매월 마지막 금요일 오전 10시 15분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">매월 마지막 금요일 오전 10시 15분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L 2002-2005</code></td>
<td align="left">실행 10 : 15 년 동안 매월 마지막 금요일에 오전 10 : 15, 2003, 2004 및 2005</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6#3</code></td>
<td align="left">매월 셋째 금요일 오전 10시 15분에 실행</td>
</tr>
<tr>
<td align="left"><code>0 0 12 1/5 * ?</code></td>
<td align="left">12pm (noon)에서 실행 매월 5 일, 매월 첫날 시작.</td>
</tr>
<tr>
<td align="left"><code>0 11 11 11 11 ?</code></td>
<td align="left">11 월 11 일 11 : 11am에서 실행.</td>
</tr>
</tbody></table>
<ul>
<li>'?'과 '*'의 효과에주의를 기울여 하루 주간 및 일 개월 필드에주의하십시오!</li>
</ul>
<h2 id="notes">참고 사항</h2>
<ul>
<li>하루 주간과 일별 값 지정 지원은 완료되지 않습니다 (현재는 '?'문자를 사용해야 함).</li>
<li>아침 시간 사이에 실행을 설정할 때주의하십시오. "일광 절약"이 로컬에서 발생합니다 (미국 지역 주민을위한 경우 일반적으로 오전 2시 이후 시간이 될 것입니다. 시간이 지남에 따라 건너 뛰거나 앞으로 점프 할 수 있기 때문에 시간이 지남에 따라서 반복 할 수 있기 때문입니다. 당신은이 Wikipedia 항목을 찾을 수 있습니다. 특정 지역에 결정:</li>
</ul>
<p><a href="https://secure.wikimedia.org/wikipedia/en/wiki/Daylight_saving_time_around_the_world">https://secure.wikimedia.org/wikipedia/en/wiki/Daylight_saving_time_around_the_world</a></p>
`,
  en: `<h2 id="introduction">Introduction</h2>
<p>cron is a UNIX tool that has been around for a long time, so its scheduling capabilities are powerful and proven. The CronTrigger class is based on the scheduling capabilities of cron.</p>
<p>CronTrigger uses "cron expressions", which are able to create firing schedules such as: "At 8:00am every Monday through Friday" or "At 1:30am every last Friday of the month".</p>
<p>Cron expressions are powerful, but can be pretty confusing. This tutorial aims to take some of the mystery out of creating a cron expression, giving users a resource which they can visit before having to ask in a forum or mailing list.</p>
<h2 id="format">Format</h2>
<p>A cron expression is a string comprised of 6 or 7 fields separated by white space.
Fields can contain any of the allowed values, along with various combinations of the allowed special characters for that field. The fields are as follows:</p>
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
<td>, - * /</td>
</tr>
<tr>
<td>Minutes</td>
<td>YES</td>
<td>0-59</td>
<td>, - * /</td>
</tr>
<tr>
<td>Hours</td>
<td>YES</td>
<td>0-23</td>
<td>, - * /</td>
</tr>
<tr>
<td>Day of month</td>
<td>YES</td>
<td>1-31</td>
<td>, - * ? / L W</td>
</tr>
<tr>
<td>Month</td>
<td>YES</td>
<td>1-12 or JAN-DEC</td>
<td>, - * /</td>
</tr>
<tr>
<td>Day of week</td>
<td>YES</td>
<td>1-7 or SUN-SAT</td>
<td>, - * ? / L #</td>
</tr>
<tr>
<td>Year</td>
<td>NO</td>
<td>empty, 1970-2099</td>
<td>, - * /</td>
</tr>
</tbody></table>
<p>So cron expressions can be as simple as this: **** ? *</p>
<p>or more complex, like this: 0/5 14,18,3-39,52 * ? JAN,MAR,SEP MON-FRI 2002-2010</p>
<h2 id="special-characters">Special characters</h2>
<ul>
<li><em>("all values") - used to select all values within a field. For example, "" in the minute field means</em>"every minute".</li>
<li><strong>?</strong> ("no specific value") - useful when you need to specify something in one of the two fields in which the character is allowed, but not the other. For example, if I want my trigger to fire on a particular day of the month (say, the 10th), but don't care what day of the week that happens to be, I would put "10" in the day-of-month field, and "?" in the day-of-week field. See the examples below for clarification.</li>
<li><strong>-</strong> - used to specify ranges. For example, "10-12" in the hour field means "the hours 10, 11 and 12".</li>
<li><strong>,</strong> - used to specify additional values. For example, "MON,WED,FRI" in the day-of-week field means "the days Monday, Wednesday, and Friday".</li>
<li><strong>/</strong> - used to specify increments. For example, "0/15" in the seconds field means "the seconds 0, 15, 30, and 45". And "5/15" in the seconds field means "the seconds 5, 20, 35, and 50". You can also specify '/' after the '' character - in this case '' is equivalent to having '0' before the '/'. '1/3' in the day-of-month field means "fire every 3 days starting on the first day of the month".</li>
<li><strong>L</strong> ("last") - has different meaning in each of the two fields in which it is allowed. For example, the value "L" in the day-of-month field means "the last day of the month" - day 31 for January, day 28 for February on non-leap years. If used in the day-of-week field by itself, it simply means "7" or "SAT". But if used in the day-of-week field after another value, it means "the last xxx day of the month" - for example "6L" means "the last Friday of the month". You can also specify an offset from the last day of the month, such as "L-3" which would mean the third-to-last day of the calendar month. When using the 'L' option, it is important not to specify lists, or ranges of values, as you'll get confusing/unexpected results.</li>
<li><strong>W</strong> ("weekday") - used to specify the weekday (Monday-Friday) nearest the given day. As an example, if you were to specify "15W" as the value for the day-of-month field, the meaning is: "the nearest weekday to the 15th of the month". So if the 15th is a Saturday, the trigger will fire on Friday the 14th. If the 15th is a Sunday, the trigger will fire on Monday the 16th. If the 15th is a Tuesday, then it will fire on Tuesday the 15th. However if you specify "1W" as the value for day-of-month, and the 1st is a Saturday, the trigger will fire on Monday the 3rd, as it will not 'jump' over the boundary of a month's days. The 'W' character can only be specified when the day-of-month is a single day, not a range or list of days.
** The 'L' and 'W' characters can also be combined in the day-of-month field to yield 'LW', which translates to <em>"last weekday of the month"</em>.</li>
<li><strong>#</strong> - used to specify "the nth" XXX day of the month. For example, the value of "6#3" in the day-of-week field means "the third Friday of the month" (day 6 = Friday and "#3" = the 3rd one in the month). Other examples: "2#1" = the first Monday of the month and "4#5" = the fifth Wednesday of the month. Note that if you specify "#5" and there is not 5 of the given day-of-week in the month, then no firing will occur that month.
** The legal characters and the names of months and days of the week are not case sensitive. MON is the same as mon.</li>
</ul>
<h2 id="examples">Examples</h2>
<p>Here are some full examples:</p>
<table>
<thead>
<tr>
<th align="left"><strong>Expression</strong></th>
<th align="left"><strong>Meaning</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 12 * * ?</code></td>
<td align="left">Fire at 12pm (noon) every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * *</code></td>
<td align="left">Fire at 10:15am every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ?</code></td>
<td align="left">Fire at 10:15am every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? *</code></td>
<td align="left">Fire at 10:15am every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? 2005</code></td>
<td align="left">Fire at 10:15am every day during the year 2005</td>
</tr>
<tr>
<td align="left"><code>0 * 14 * * ?</code></td>
<td align="left">Fire every minute starting at 2pm and ending at 2:59pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14 * * ?</code></td>
<td align="left">Fire every 5 minutes starting at 2pm and ending at 2:55pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14,18 * * ?</code></td>
<td align="left">Fire every 5 minutes starting at 2pm and ending at 2:55pm, AND fire every 5 minutes starting at 6pm and ending at 6:55pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 0-5 14 * * ?</code></td>
<td align="left">Fire every minute starting at 2pm and ending at 2:05pm, every day</td>
</tr>
<tr>
<td align="left"><code>0 10,44 14 ? 3 WED</code></td>
<td align="left">Fire at 2:10pm and at 2:44pm every Wednesday in the month of March.</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">Fire at 10:15am every Monday, Tuesday, Wednesday, Thursday and Friday</td>
</tr>
<tr>
<td align="left"><code>0 15 10 15 * ?</code></td>
<td align="left">Fire at 10:15am on the 15th day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L * ?</code></td>
<td align="left">Fire at 10:15am on the last day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L-2 * ?</code></td>
<td align="left">Fire at 10:15am on the 2nd-to-last last day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">Fire at 10:15am on the last Friday of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">Fire at 10:15am on the last Friday of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L 2002-2005</code></td>
<td align="left">Fire at 10:15am on every last Friday of every month during the years 2002, 2003, 2004 and 2005</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6#3</code></td>
<td align="left">Fire at 10:15am on the third Friday of every month</td>
</tr>
<tr>
<td align="left"><code>0 0 12 1/5 * ?</code></td>
<td align="left">Fire at 12pm (noon) every 5 days every month, starting on the first day of the month.</td>
</tr>
<tr>
<td align="left"><code>0 11 11 11 11 ?</code></td>
<td align="left">Fire every November 11th at 11:11am.</td>
</tr>
</tbody></table>
<ul>
<li>Pay attention to the effects of '?' and '*' in the day-of-week and day-of-month fields!</li>
</ul>
<h2 id="notes">Notes</h2>
<ul>
<li>Support for specifying both a day-of-week and a day-of-month value is not complete (you must currently use the '?' character in one of these fields).</li>
<li>Be careful when setting fire times between the hours of the morning when "daylight savings" changes occur in your locale (for US locales, this would typically be the hour before and after 2:00 AM - because the time shift can cause a skip or a repeat depending on whether the time moves back or jumps forward. You may find this Wikipedia entry helpful in determining the specifics to your locale:</li>
</ul>
<p><a href="https://secure.wikimedia.org/wikipedia/en/wiki/Daylight_saving_time_around_the_world">https://secure.wikimedia.org/wikipedia/en/wiki/Daylight_saving_time_around_the_world</a></p>
`
})
