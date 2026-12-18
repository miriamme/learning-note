// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/cron-expressions", {
  ko: `<p><code>CronTrigger</code>는 ‘월요일부터 금요일까지 매일 오전 8시’나 ‘매월 마지막 금요일 1시 30분’처럼 Cron 표현식으로 작성한 일정에 따라 실행됩니다.</p>
<h2 id="format">형식</h2>
<p>Cron 표현식의 필드는 공백으로 구분하며 6개 또는 7개입니다.</p>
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
<p>간단한 예는 <code>* * * * ? *</code> 입니다. 복잡한 예는 <code>0/5 14,18,3-39,52 * ? JAN,MAR,SEP MON-FRI 2002-2010</code> 입니다.</p>
<blockquote>
<p><strong>참고</strong> — <a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically">CronExpressionBuilder</a>로 표현식을 만들고 <code>Quartz.NET</code>에 다음 실행 시각을 직접 질의해 확인하세요. 온라인 생성기는 Java Quartz나 일반 Unix Cron을 기준으로 만들기 때문에 <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">H</a> 또는 <a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week">MON/2</a>를 지원하지 않을 수 있습니다. 생성 결과는 초안으로 보고 여기서 검증하세요. Unix의 5필드 형식도 그대로 읽을 수 있습니다. <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">Unix 5필드 형식</a>을 참고하세요. <a href="#/quartz-4.x/cron-expressions#checking-an-expression">↗ 표현식 확인</a></p>
</blockquote>
<blockquote class="warn">
<p><strong>주의</strong> — 초 필드의 <code>*</code>는 매초 실행을 뜻합니다. 5필드 표현식 앞에 <code>*</code>를 붙이면 의미가 달라집니다. <code>* */5 * ? * *</code>는 5분마다 해당 분에 매초 총 60번 실행되지만 <code>0 */5 * ? * *</code>는 한 번만 실행됩니다. 초에 <code>0</code>을 쓰거나 <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">CronFormat.Unix</a>로 다섯 필드를 그대로 전달하세요. 매초 실행할 의도라면 <code>0-59</code>라고 적으세요. 분 또는 시를 제한하면서 초에 <code>*</code>를 쓰면 빌드 시 <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield">QZ0007</a> 경고가 발생하고 트리거를 등록할 때 로그 이벤트 <a href="#/quartz-4.x/log-events">5112</a>가 기록됩니다.</p>
</blockquote>
<h2 id="special-characters">특수 문자</h2>
<ul>
<li><code>*</code> — 모든 값을 뜻합니다. 분 필드에 쓰면 매분입니다.</li>
<li><code>?</code> — 특정 값을 지정하지 않습니다. 일과 요일 필드에서만 쓸 수 있으며 <code>*</code>처럼 특정 날짜를 제한하지 않습니다. 일과 요일 중 하나만 지정할 때 사용합니다. 일에 <code>10</code>, 요일에 <code>?</code>를 쓰면 요일과 관계없이 매월 <code>10</code>일에 실행합니다.</li>
<li><code>-</code> — 범위를 뜻합니다. 시 필드의 <code>10-12</code>는 10시, 11시, 12시입니다. 끝이 시작보다 작으면 경계를 넘어갑니다. <code>22-2</code>는 22시, 23시, 0시, 1시, 2시이고 <code>FRI-MON</code>은 금요일부터 월요일까지입니다.</li>
<li>, — 여러 값을 나열합니다. 요일 필드의 <code>MON,WED,FRI</code>는 월요일, 수요일, 금요일입니다.</li>
<li><code>/</code> — 증가 간격입니다. 초 필드의 <code>0/15</code>는 0, 15, 30, 45초이고 <code>5/15</code>는 5, 20, 35, 50초입니다. <code>*/n</code>은 <code>0/n</code>과 같습니다. 일 필드에 <code>1/3</code>을 쓰면 매월 1일부터 3일 간격입니다. 요일 이름도 시작 값으로 쓸 수 있습니다. <code>MON/2</code>는 <code>2/2</code>와 같아 월·수·금에 해당합니다. 3.x에서 가져온 표현식이라면 <code>MON/2</code>의 주간 간격 설명을 확인하세요. 월도 마찬가지입니다. <code>JAN/2</code>는 <code>1/2</code>와 같아 1월부터 격월로, <code>JAN-JUN/2</code>는 <code>1-6/2</code>와 같아 1월, 3월, 5월에 실행합니다. 4.10 이전과 3.x에서는 월 이름 다음의 간격을 무시해 <code>JAN/2</code>는 1월만, <code>JAN-JUN/2</code>는 6개월 전체를 뜻했습니다. <a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week">↗ MON/2이 주를 통해 단계입니다</a></li>
<li><code>L</code> — 마지막을 뜻합니다. 필드에 따라 다르게 해석합니다.<ul>
<li>일 필드에서는 매월 마지막 날입니다. 1월은 31일이고 평년의 2월은 28일입니다. <code>L-3</code>은 마지막 날에서 3일 전이므로 31일까지 있는 달이라면 28일입니다. 목록에도 쓸 수 있습니다. <code>1,15,L</code>은 1일, 15일과 말일이고 <code>L,L-1</code>은 마지막 이틀입니다.</li>
<li>요일 필드에서 단독으로 쓰면 <code>7</code>, 즉 토요일입니다. 값 뒤에 붙이면 그달에 해당 요일이 마지막으로 오는 날입니다. <code>6L</code>은 마지막 금요일입니다.</li>
</ul>
</li>
<li><code>W</code> — 지정일에 가장 가까운 평일(월~금)입니다. 일 필드의 단일 날짜 뒤에만 붙이며 범위나 목록에는 쓸 수 없습니다. <code>15W</code>에서 15일이 토요일이면 14일 금요일, 일요일이면 16일 월요일, 화요일이면 15일에 실행합니다. 다른 달로 넘어가지 않으므로 <code>1W</code>에서 1일이 토요일이면 3일 월요일에 실행합니다.</li>
<li><code>#</code> — 요일 필드에서 그달의 몇 번째 요일인지 지정합니다. <code>6#3</code>은 세 번째 금요일, <code>2#1</code>은 첫 번째 월요일, <code>4#5</code>는 다섯 번째 수요일입니다. 다섯 번째 수요일이 없는 달에는 마지막 예제가 실행되지 않습니다.</li>
<li><code>@</code> — 일정 전체를 가리키는 <a href="#/quartz-4.x/cron-expressions#macros">매크로</a>입니다. <code>@daily</code> 자체가 표현식입니다. 매크로를 참고하세요.</li>
</ul>
<blockquote>
<p><strong>참고</strong> — 일 필드에 <code>L</code>과 <code>W</code>를 합쳐 <code>LW</code>라고 쓰면 그달의 마지막 평일입니다. <code>1,15,LW</code>처럼 목록에도 쓸 수 있습니다. <code>LW-2</code>는 마지막 평일을 찾은 뒤 이틀을 뺍니다.</p>
</blockquote>
<blockquote>
<p>참고 — 특수 문자와 월 및 요일 이름은 대소문자를 구분하지 않습니다. <code>MON</code>과 <code>mon</code>은 같습니다.</p>
</blockquote>
<h2 id="forms-the-parser-refuses">파서가 거부하는 형식</h2>
<p>이 모양은 3.x에 곱하고 마지막 2는 4.10까지, 그러나 그들이 말하는 것과 다른 것을 의미하지 않는다: 특별한 특성 또는 이름의 나머지는 떨어졌다, 또는 단계는 퇴행했다. 4.x는 <code>FormatException</code>을 던져 자신의 메시지는 저자가 의미하는 표현을줍니다.</p>
<table>
<thead>
<tr>
<th align="left">기존 표기</th>
<th align="left">이전 버전의 해석</th>
<th align="left">대체 표기</th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>1-5W</code></td>
<td align="left"><code>W</code>을 떨어졌다, <code>1-5</code>를 떠나.</td>
<td align="left"><code>1W,2W,3W,4W,5W</code>, 또는 <code>W</code>를 드롭합니다. <code>W</code>는 단일 일, 범위 또는 목록이 아닙니다.</td>
</tr>
<tr>
<td align="left"><code>? * L-3</code>, <code>? * LW</code></td>
<td align="left">스프릭스가 떨어졌다고 설명합니다. 토요일을 떠나.</td>
<td align="left"><code>L-3</code>과 <code>LW</code>는 일 개월에 속합니다. 낮의 <code>L</code>는 여전히 토요일입니다.</td>
</tr>
<tr>
<td align="left"><code>MON,FRI#3</code></td>
<td align="left">셋째 월요일; 금요일은 결코 실행을 겪지 않았다</td>
<td align="left">하루에 한 트리거, 또는 <code>#</code>을 드롭. <code>#</code> 전체 필드에 적용</td>
</tr>
<tr>
<td align="left"><code>5C</code>, <code>1C</code></td>
<td align="left"><code>5</code> / <code>1</code> — <code>C</code> ("칼렌다")는 결코 구현되지 않았습니다</td>
<td align="left"><code>WithCalendarName</code>을 설명합니다. 이는 캘린더가 무엇인지</td>
</tr>
<tr>
<td align="left"><code>*/0</code>, <code>5/0</code>, <code>0-10/0</code></td>
<td align="left">모든 단계에서 아무 단계도</td>
<td align="left"><code>*</code>의 모든 값, 또는 1 단계 이상</td>
</tr>
<tr>
<td align="left"><code>0-10/120</code></td>
<td align="left">unchecked 단계; <code>0/120</code>는 이미 거부되었습니다</td>
<td align="left">필드의 범위 내에서 단계</td>
</tr>
<tr>
<td align="left"><code>JANUARY</code>, <code>SEPT</code>, <code>JANUARY-JUNE</code>, <code>MON-FRIDAY</code></td>
<td align="left">각 이름은 첫 번째 세 글자와 나머지는 떨어졌다 : <code>JANUARY-JUNE</code> 혼자 1 월이었다</td>
<td align="left"><code>JAN</code>, <code>SEP</code>, <code>JAN-JUN</code>, <code>MON-FRI</code>. 한 달 또는 하루는 첫 번째 세 글자로 이름을 따서 명명되었습니다. <code>MONDAY</code> 혼자 이미 거부되었습니다.</td>
</tr>
<tr>
<td align="left"><code>JAN#2</code>, <code>JANL</code>, <code>MON-FRI#2</code>, <code>0/15X</code></td>
<td align="left">이름, 범위 또는 단계, 나머지는 떨어졌다: <code>MON-FRI#2</code>는 매주</td>
<td align="left">의미있는 형태. 한 달 이름은 <code>-</code> 및 이름 또는 <code>/</code> 및 단계에 의해 수행 될 수있다, <code>/</code>와 단계에 의해 범위, 그리고 아무것도에 의해 단계</td>
</tr>
</tbody></table>
<p>데이터베이스가 이러한 중 하나를 보유 할 수 있다면 <a href="#/quartz-4.x/migration-guide#before-you-upgrade">업그레이드하기 전에</a> 감사하십시오. 업그레이드하기 전에 쿼리를 가지고 있으며, <a href="#/quartz-4.x/migration-guide#upgrading-from-4-9-to-4-10">4.9에서 4.10로 업그레이드</a>하면 마지막 두를 찾는 방법.</p>
<h2 id="mon-2-is-a-step-through-the-week"><code>MON/2</code>이 주를 통해 단계입니다</h2>
<p>4.1 이후 텍스트의 주간은 단계가 걸릴 수 있으며, 수치 쌍둥이는 의미를 의미합니다. <code>MON/2</code>은 <code>2/2</code>, 월요일, 수요일 및 금요일입니다. <code>MON-FRI/2</code>는 <code>2-6/2</code>, 동일한 3 일입니다. 단계는 토요일에 실행하고 숫자 후로 포장하지 않습니다.</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 3.x에서 수행 한 표현은 3.x에서 다른 것을 의미, <code>MON/2</code>은 매일 두 번째 월요일, 박탈. 4.0은 거부. 4.1 월요일, 수요일, 금요일로 계산: 26 년은 156, 아무것도 기록되지 않습니다, 표현이 유효하기 때문에.</p>
<p>업그레이드 전에 감사 (당신은 업그레이드 쿼리가 있습니다) 당신은 당신이 찾을 것을 다시 작성. 매주 두 번째 월요일은 <code>RecurrenceScheduleBuilder.Create("FREQ=WEEKLY;INTERVAL=2;BYDAY=MO")</code>입니다. <a href="#/quartz-4.x/tutorial/recurrencetrigger">RecurrenceTrigger</a>는 트리거의 시작 시간에 간격을 정박합니다, 그래서 박쥐는 그것의 단계를 지킵니다. 3.x는 수색 시작을, 이렇게 불, 재시작, 실패 또는 대쉬보드 조회 그것을 이동할 수 있는 위치에서 전체 주를 계산했습니다. <a href="#/quartz-4.x/migration-guide#before-you-upgrade">↗ 업그레이드하기 전에</a></p>
</blockquote>
<p>단계는 숫자 철자에 1에서 7까지 전체 수이어야합니다. <code>MON/X</code> 및 <code>SUN/9</code>는 거부됩니다. 메시지는 단계가 있어야하며, 오늘 밤의 삶을 사는 곳을 말합니다.</p>
<h2 id="macros">매크로</h2>
<p><code>@</code> 매크로는 Vixie cron의 뜻과 같은 의미를 가진 것입니다:</p>
<table>
<thead>
<tr>
<th align="left"><strong>매크로</strong></th>
<th align="left"><strong>확대하기</strong></th>
<th align="left"><strong>의미</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>@yearly</code>, <code>@annually</code></td>
<td align="left"><code>0 0 0 1 1 ?</code></td>
<td align="left">1 월 1 일에 Midnight</td>
</tr>
<tr>
<td align="left"><code>@monthly</code></td>
<td align="left"><code>0 0 0 1 * ?</code></td>
<td align="left">매월 1 일에 Midnight</td>
</tr>
<tr>
<td align="left"><code>@weekly</code></td>
<td align="left"><code>0 0 0 ? * SUN</code></td>
<td align="left">매주 일요일에 Midnight</td>
</tr>
<tr>
<td align="left"><code>@daily</code>, <code>@midnight</code></td>
<td align="left"><code>0 0 0 * * ?</code></td>
<td align="left">매일 밤</td>
</tr>
<tr>
<td align="left"><code>@hourly</code></td>
<td align="left"><code>0 0 * * * ?</code></td>
<td align="left">매 시간의 상단</td>
</tr>
</tbody></table>
<p>매크로는 방언과 선택 없음을 필요로 합니다. 표현 문자열이 읽는 곳을 사용합니다. 코드에서 XML 스케줄링 파일의 <code>&lt;cron-expression&gt;@daily&lt;/cron-expression&gt;</code>, 대쉬보드의 표현 상자와 HTTP API를 통해.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly")
    .WithCronSchedule("@daily") // stored, and shown, as "0 0 0 * * ?"
    .Build();</code></pre>
<p>확장은 저장되는 것: <code>@daily</code> 보고 <code>0 0 0 * * ?</code>로 쓴 트리거.</p>
<ul>
<li><code>@reboot</code>은 이름에 의해 거부됩니다 : cron 표현은 즉시 없습니다. 대신 cron 트리거 옆에 <a href="#/quartz-4.x/how-tos/multiple-triggers#once-each-time-the-scheduler-starts">RunAtStartup(jobKey)</a>와 함께 작업을 등록하십시오.</li>
<li>다른 <code>@name</code>은 위의 목록으로 거부됩니다.</li>
<li><code>@every_minute</code> 또는 <code>@every_second</code>가 없습니다. <code>0 * * * * ?</code>는 이미 짧은이며 <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">H</a>는 부하 deterministically 확산합니다.</li>
</ul>
<h2 id="the-unix-five-field-form">Unix 5필드 형식</h2>
<p>쿠버네티스 <code>CronJob</code> 또는 대부분의 온라인 발전기에서 표현은 5개의 필드가 없습니다. 일주일에 0-7의 일은 1-7 대신 일요일에 번호가 0-2입니다. Quartz는 <code>CronFormat.Unix</code>와 함께 물었을 때 양식을 읽습니다.</p>
<pre data-lang="csharp"><code>// "at 04:30 on Mondays", written the way crontab writes it
CronExpression expression = CronExpression.Parse("30 4 * * 1", CronFormat.Unix);

// ...and held the way Quartz writes it: "0 30 4 ? * MON"
string canonical = expression.CronExpressionString;</code></pre>
<p>문자열이 읽는 방법을 변경합니다. 세 가지 방법은 <code>CronExpression.Parse</code>, <code>CronExpression.TryParse</code> 및 <code>CronScheduleBuilder.Create</code>을 가져와 결과가 일반 <code>CronExpression</code>입니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weekday-report")
    .WithSchedule(CronScheduleBuilder.Create("15 10 * * 1-5", CronFormat.Unix))
    .Build();

// WithCronSchedule has no format overload; compose one when you need its other options
ITrigger composed = TriggerBuilder.Create()
    .WithIdentity("weekday-report-2")
    .WithCronSchedule(CronExpression.Parse("15 10 * * 1-5", CronFormat.Unix))
    .Build();</code></pre>
<p>시간대는 동일한 방식으로 구성합니다: <code>CronExpression.Parse(s, CronFormat.Unix).WithTimeZone(tz)</code>.</p>
<p><a href="https://crontab.guru/">crontab.guru</a>는 필드에 의해 다섯 필드 표현 필드를 설명합니다. 문자열을 읽을 수 있도록 다음 문자열을 <code>CronFormat.Unix</code>로 전달합니다. 오히려 손으로 번역하는 것보다.</p>
<table>
<thead>
<tr>
<th align="left"><strong>Crontab</strong></th>
<th align="left">다음과 같이 읽습니다</th>
<th align="left"><strong>의미</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>30 4 * * 1</code></td>
<td align="left"><code>0 30 4 ? * MON</code></td>
<td align="left">매주 월요일 오전 4시 30분에</td>
</tr>
<tr>
<td align="left"><code>0 12 1 * *</code></td>
<td align="left"><code>0 0 12 1 * ?</code></td>
<td align="left">매월 1 일에 Noon</td>
</tr>
<tr>
<td align="left"><code>* * * * *</code></td>
<td align="left"><code>0 * * * * ?</code></td>
<td align="left">매 분마다</td>
</tr>
<tr>
<td align="left"><code>15 10 * * 1-5</code></td>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">평일 10:15</td>
</tr>
<tr>
<td align="left"><code>0 0 * * 0-6</code></td>
<td align="left"><code>0 0 0 * * ?</code></td>
<td align="left">매일 밤을 설명합니다 - <code>0-6</code>은 전체 주입니다.</td>
</tr>
<tr>
<td align="left"><code>0 0 * * 5-1</code></td>
<td align="left"><code>0 0 0 ? * FRI-MON</code></td>
<td align="left">월요일부터 금요일까지 Midnight</td>
</tr>
<tr>
<td align="left"><code>0 0 13 * 5</code></td>
<td align="left"><code>0 0 0 13 * FRI</code></td>
<td align="left">13일과 매주 금요일 - 필드 이름 모두</td>
</tr>
</tbody></table>
<p>두 가지는 방언과 다릅니다.</p>
<ul>
<li>레이아웃: 5개의 분야, 분 첫째로, 초 없음 및 년.</li>
<li>주간 번호 : 0-7, 0과 7 의미 일요일과. <code>1-5</code>은 월요일부터 금요일, crontab에서, <code>5</code>는 금요일, 목요일이 Quartz 표현에 의미하지 않습니다.</li>
</ul>
<p>문법은 그렇지 않으면 동일합니다: <code>L</code>, <code>W</code> 및 <code>#</code>는 다섯 필드 레이아웃에서 작동하며 <code>L</code>은 낮의 주간에만 여전히 토요일입니다.</p>
<blockquote>
<p><strong>TIP</strong> <code>H</code>는 유닉스 형태 <code>CronScheduleBuilder.Create(expression, CronFormat.Unix)</code>와 함께 5 필드 형태로 <code>H</code>을 읽습니다. Quartz 양식을 먼저 바꿔 놓습니다. 트리거의 정체성에 대한 해시 : <code>nightly</code>가 <code>0 13 4 ? * MON</code>가 되게 함으로 식별되는 트리거에 <code>Create("H 4 * * 1", CronFormat.Unix)</code>가 있습니다. <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">ParseWithHash</a> 및 <code>TryParseWithHash</code>은 해시 키 옆에 형식을 가져 와서 먼저 다시 작성합니다. 그래서 <code>ParseWithHash("H 4 * * 1", CronFormat.Unix, "nightly")</code>은 트리거없이 동일한 표현입니다. 다시 쓰기가 먼저 온다, 5 필드의 일 -의 주 <code>H</code>은 Quartz의 1-7에 해치, crontab의 0-7.</p>
<p><code>CronExpression.Parse</code> 및 <code>TryParse</code> 형식을 가지고 있지만 해시 키가 없습니다. <code>H</code>는 해시가 없습니다. <code>ResolveHash</code>는 해시 키가 아니라 형식이 없습니다. 문자열을 반환하므로 Quartz-form 만 유지하고 6 필드 조언으로 다섯 필드 표현을 거부합니다. <code>ParseWithHash</code>를 대신 사용하십시오.</p>
</blockquote>
<blockquote class="warn">
<p>표현식은 Quartz 양식에 정상화되며 원본 텍스트가 손실됩니다. <code>CronExpressionString</code>, 대쉬보드, HTTP API 및 <code>QRTZ_CRON_TRIGGERS.CRON_EXPRESSION</code>는 <code>30 4 * * 1</code>로 쓰여진 트리거를 위한 <code>0 30 4 ? * MON</code>를 보여줍니다. 디자인: 저장소이 멸망하지 않을 때만 멸망한 문자열은 멸망하지 않습니다. 따라서 형식의 열이 없고 아무도 없을 것입니다. <code>mon-fri</code>를 <code>MON-FRI</code>로 회전시키는 위쪽으로 동일한 거래입니다.</p>
<p>그래서 형식은 parse-time 인수입니다. XML 스키마, HTTP API 및 대쉬보드는 하나가 걸리지 않습니다. 5 필드 표현은 C#에 기록되지 않습니다. 매크로는 그런 제한이 없습니다.</p>
</blockquote>
<p><strong>형식은 명시되지 않습니다, 검출하지.</strong> 필드 카운트에서 감지하면 떨어졌다 필드 침묵 : <code>0 0 12 * * ?</code> 월 필드없이 <code>0 0 12 * ?</code>, 12th에 만료 된 크로 텔 라인 의미의 유효 crontab 라인, 매일 noon. 같은 숫자는 또한 각 방언에서 다른 날을 지명합니다. 형식이 실패하지 않고 주어진 다섯 필드 표현은 오류가 읽는 방법을 naming.</p>
<h3 id="an-expression-copied-from-spring">봄에서 복사 된 표현</h3>
<blockquote class="danger">
<p><strong>DANGER</strong>는 숫자 일 주간 일정으로 봄 표현을 갖는 것은 틀린 날의 봄 <code>@Scheduled(cron = …)</code>에는 6개의 분야, 초가 있습니다 — Quartz 표현의 모양 — 그래서 Quartz는 그것을 받아들입니다. 하지만 봄 번호는 유닉스 방법, 0-7 0 과 7 일요일, 어디 Quartz 일요일에서 1-7 사용. 모든 숫자의 날은 쓰기보다 1 일 전에 읽고, 침묵적으로, 모든 Quartz 버전.</p>
<table>
<thead>
<tr>
<th align="left"><code>@Scheduled(cron = …)</code></th>
<th align="left">봄 실행</th>
<th align="left">Quartz이 읽는 것</th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 9 * * 1</code></td>
<td align="left">월요일에 09:00</td>
<td align="left">일요일에 09:00</td>
</tr>
<tr>
<td align="left"><code>0 0 9 * * 1-5</code></td>
<td align="left">09 : 00 월요일부터 금요일에</td>
<td align="left">09 : 00 일요일부터 목요일에</td>
</tr>
<tr>
<td align="left"><code>0 0 9 * * 6</code></td>
<td align="left">토요일에 09:00</td>
<td align="left">금요일에 09:00</td>
</tr>
<tr>
<td align="left"><code>0 0 9 * * MON-FRI</code></td>
<td align="left">09 : 00 월요일부터 금요일에</td>
<td align="left">09 : 00 월요일부터 금요일에</td>
</tr>
</tbody></table>
<p>이름을 딴 날을 씁니다. <code>SUN</code>를 통해 <code>SAT</code>는 봄, 크로네타 및 Quartz에서 같은 날을 의미하므로 이름의 표현은 지난 행 공연과 같이 과거의 방법을 살아남습니다.</p>
<p><code>CronFormat.Spring</code>이 없고, 아무도 검출하지 않습니다. 두 개의 6 필드 방언은 동일한 모양을 가지고 있으므로 문자열은 형식이 명시된 이유 인 그 apart를 말할 수 없습니다. <code>CronFormat.Spring</code> 회원은 아무것도 끊지 않고 나중에 추가 될 수 있습니다. 자동 감지는 기존 6 필드 판독이 한 일정에 따라 달라 지기 때문에 할 수 없습니다. <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">↗ Unix 5필드 형식</a></p>
</blockquote>
<h3 id="if-your-expressions-came-from-another-net-cron-library">표현이 다른 .NET cron 라이브러리에서 나온 경우</h3>
<p>Cronos와 NCrontab 표현은 여기에서 파고, 거의 모든 불은 같은 순간에. 두 가지 차이는 침묵이기 때문에 표현은 다른 것을 의미하는 Quartz Cron을 유효하기 때문입니다.</p>
<ul>
<li><strong>주간 번호의 날.</strong> Quartz 번호 <code>1-7</code> 일요일 <code>1</code>; 일요일 <code>0</code>와 그 라이브러리 번호 <code>0-6</code>, 그리고 모두 일요일 <code>0-7</code>. <code>0 0 2 * * 1</code>는 여기 일요일에 02:<code>0</code><code>0</code>이고 월요일에는 봄 표정과 같은 문제와 같은 문제가 있습니다. 같은 수정 사항 : 이름을 씁니다. <a href="#/quartz-4.x/cron-expressions#an-expression-copied-from-spring">↗ 봄에서 복사 된 표현</a></li>
<li><strong>제한되는 일 분야.</strong> Quartz 실행는 1 개월 및 1 주일의 조합에, crontab로; Cronos는 교차로를 걸립니다. <code>0 0 2 5 * MON</code>은 5 일, 매주 월요일"이며, 5 일, 월요일이면. <code>?</code>를 두 개의 필드 중 하나에 넣어 하나가 적용된다.</li>
</ul>
<p><code>2026-08-21T00:00:00Z</code>에서 검색, Cronos에 대하여 0.11.0:</p>
<table>
<thead>
<tr>
<th align="left">표현식</th>
<th align="left">Quartz</th>
<th align="left">Cronos</th>
<th align="left"></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 2 * * MON</code></td>
<td align="left">2026-08-24 02:00</td>
<td align="left">2026-08-24 02:00</td>
<td align="left">동일합니다.</td>
</tr>
<tr>
<td align="left"><code>0 0 7 * * *</code></td>
<td align="left">2026-08-21 07:00</td>
<td align="left">2026-08-21 07:00</td>
<td align="left">동일합니다.</td>
</tr>
<tr>
<td align="left"><code>0 0 */1 * * *</code></td>
<td align="left">2026-08-21 01:00</td>
<td align="left">2026-08-21 01:00</td>
<td align="left">동일합니다.</td>
</tr>
<tr>
<td align="left"><code>0 */15 * * * *</code></td>
<td align="left">2026-08-21 00:15</td>
<td align="left">2026-08-21 00:15</td>
<td align="left">동일합니다.</td>
</tr>
<tr>
<td align="left"><code>0 30 6 * * MON,TUE,WED,THU,FRI</code></td>
<td align="left">2026-08-21 06:30</td>
<td align="left">2026-08-21 06:30</td>
<td align="left">동일합니다.</td>
</tr>
<tr>
<td align="left"><code>0 0 2 * * 1</code></td>
<td align="left">2026-08-23 (일요일)</td>
<td align="left">2026-08-24 (월요일)</td>
<td align="left"><strong>다른 것</strong></td>
</tr>
<tr>
<td align="left"><code>0 0 2 5 * MON</code></td>
<td align="left">2026-08-24 (union)</td>
<td align="left">2026-10-05 (단면)</td>
<td align="left"><strong>다른 것</strong></td>
</tr>
</tbody></table>
<p>그 라이브러리에서 다섯 필드 표현은 <code>CronFormat.Unix</code>에 의해 읽혀, 이는 일 수를 재수: <code>CronExpression.Parse("0 2 * * 1", CronFormat.Unix)</code>는 월요일, 그것의 저자는 의미. 유닉스 다섯 필드 양식을 참조. <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">↗ Unix 5필드 형식</a></p>
<blockquote>
<p><strong>TIP</strong>는 데이터베이스 3.x에 대한 표현식이 포함 된 3.x에서 업그레이드하여 정확히 한 일 필드에 <code>?</code>을 필요로하므로 하루 종일 필드에 대한 표현을 제한했습니다. 4.0 저장소과 실행. 마이그레이션 가이드는 위의 두 가지 모양에 대한 감사를 가지고 있습니다. 표현이 다른 cron 라이브러리에서 온 경우. <a href="#/quartz-4.x/migration-guide#if-your-expressions-came-from-another-cron-library">↗ 다른 cron 라이브러리에서 나온 표현이 있다면</a></p>
</blockquote>
<h2 id="h-hash-for-load-distribution">로드 배포에 대한 H (hash)</h2>
<p><code>H</code> ("hash")는 표현식을 공유하는 트리거를 확산합니다. <code>0 0 0 * * ?</code> (매일 밤)에 많은 트리거는 한 번에 모든 실행을 발생하고 자원 스파이크를 발생시킵니다. <code>H</code> 값의 자리에서 각각 다른 것을 트리거를줍니다.</p>
<p><code>H</code>은 트리거의 정체성 (이름 및 그룹)에서 파생 된 세균성 가치에 대한 해결. 그것은 정체성가 동안 동일하며 트리거 사이에 다릅니다.</p>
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
<li><code>H</code>은 고정 값이있는 comma-separated 목록에서 나타날 수 있습니다. 예를 들어 <code>H,30,45</code>.</li>
<li><code>H</code>은 년 분야에서 허용되지 않으며 <code>L</code>, <code>W</code> 또는 <code>#</code>과 결합 할 수 없습니다.</li>
</ul>
<h3 id="hash-examples">해시 예제</h3>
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
<p>빌더를 통해 트리거 정체는 해시 씨앗입니다. <code>WithIdentity()</code>을 호출해야하므로 해시는 임의 GUID보다 안정적인 이름에서 온다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .Build();</code></pre>
<p>또는 임의 해시 키를 제공, 트리거 정체성을 필요로하지. <code>CronExpression</code>의 키는 타고, <code>WithCronSchedule</code>는 직접 걸립니다:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithCronSchedule(CronExpression.ParseWithHash("0 H H(0-7) * * ?", "nightly-cleanup"))
    .Build();</code></pre>
<p><code>CronExpression.ParseWithHash</code>은 자체 표현을 해결합니다. <code>CronExpression.TryParseWithHash</code>는 제어 이외의 키와 표현을 위해 비절단 형태입니다. 두는 <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">CronFormat</a>을 Quartz 방식에 쓰지 않는 표현의 두 번째 인수로 가져다줍니다.</p>
<pre data-lang="csharp"><code>CronExpression expr = CronExpression.ParseWithHash("0 H H(0-7) * * ?", "nightly-cleanup");</code></pre>
<blockquote>
<p><strong>TIP</strong> <code>CronExpressionString</code>는 해결된 표현 (예를들면 <code>"0 23 3 * * ?"</code>)를 반환하며 <code>H</code>는 계산된 값으로 대체합니다. 즉, 해결된 형태는 지속되는 것이 무엇인지, 그래서 다시 시작을 통해 안정됩니다.</p>
</blockquote>
<h2 id="building-cron-expressions-programmatically">Cron 표현식을 코드로 만들기</h2>
<p>사용자 입력에서 일정을 구축하려면 드롭다운과 스케줄링 UI와 같은, concatenating 문자열 대신 유창한 <code>CronExpressionBuilder</code>을 사용합니다.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithCronSchedule(CronExpressionBuilder.Create()
        .WithMinuteIncrements(0, 15) // every 15 minutes
        .WithHourRange(8, 17)        // between 8:00 and 17:59
        .OnWeekdays())               // "0 0/15 8-17 ? * MON-FRI"
    .Build();</code></pre>
<p><code>WithCronSchedule</code>은 Builder (또는 내장 <code>CronExpression</code>)를 직접 받아 체인은 <code>CronScheduleBuilder</code>가 필요하지 않습니다. 4.3에서 신선한 빌더를 구성하는 lambda도 걸립니다. <code>WithCronSchedule(cron =&gt; cron.AtTime(new TimeOnly(3, 0)).OnWeekdays())</code>. <code>Build()</code>를 호출하면 <code>CronExpression</code> 값을 원합니다.</p>
<p>각 필드에는 단일 값, 목록, 범위 및 증가 형태 (예 : <code>WithHour</code>, <code>WithHours</code>, <code>WithHourRange</code>, <code>WithHourIncrements</code>)이 있습니다. <code>AtTime</code>는 <code>TimeOnly</code>에서 두 번째, 분 및 시간을 설정합니다. 그 외에도 일 추가 :</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().AtTime(new TimeOnly(9, 30));            // "0 30 9 ? * *"

CronExpressionBuilder.Create()
    .AtTime(new TimeOnly(9, 30))
    .WithDaysOfWeek(DayOfWeek.Monday, DayOfWeek.Thursday);            // "0 30 9 ? * MON,THU"

CronExpressionBuilder.Create()
    .AtTime(new TimeOnly(9, 30))
    .WithDayOfMonth(15);                                              // "0 30 9 15 * ?"</code></pre>
<p>Cron은 전체 두 번째로 해결하므로 <code>TimeOnly</code>의 하위 두 번째 부분은 무시됩니다.</p>
<p><code>Every</code> (4.3) 시계에 계산 간격에 실행. 그것은 간격의 필드와 모든 작은 것을 작성; 더 큰 필드는 여전히 실행 될 때 말한다:</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().Every(TimeSpan.FromMinutes(10));         // "0 0/10 * ? * *"
CronExpressionBuilder.Create().Every(TimeSpan.FromHours(6));            // "0 0 0/6 ? * *"

CronExpressionBuilder.Create()
    .Every(TimeSpan.FromMinutes(15))
    .WithHourRange(8, 17)
    .OnWeekdays();                                                     // "0 0/15 8-17 ? * MON-FRI"</code></pre>
<table>
<thead>
<tr>
<th><code>Every</code>이 걸립니다</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td>1, 2, 3, 4, 5, 6, 10, 12, 15, 20 또는 30 초 또는 분</td>
<td>그들은 분 또는 시간도 분할</td>
</tr>
<tr>
<td>1, 2, 3, 4, 6, 8 또는 12 시간</td>
<td>그들은 심지어 하루를 분할</td>
</tr>
<tr>
<td>다른 것을 설명합니다 : <code>ArgumentOutOfRangeException</code>.</td>
<td>cron은 그것을 위해 형태가 없습니다; <code>WithSimpleSchedule(interval)</code>는 트리거 시작에서 그것을 조사합니다</td>
</tr>
</tbody></table>
<p><code>Every</code>과 <code>AtTime</code> 모두는 표현 실행을 일 때 말할 때, 그래서 그들을 <code>InvalidOperationException</code> 던.</p>
<p>특수 문자는 전용 메소드가 있습니다.</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().OnLastDayOfMonth();                         // "0 * * L * ?"
CronExpressionBuilder.Create().OnNearestWeekdayOfMonth(15);                // "0 * * 15W * ?"
CronExpressionBuilder.Create().OnNthDayOfWeekOfMonth(DayOfWeek.Friday, 3); // "0 * * ? * FRI#3"
CronExpressionBuilder.Create().OnLastDayOfWeekOfMonth(DayOfWeek.Friday);   // "0 * * ? * FRIL"</code></pre>
<p>Rules:</p>
<ul>
<li>구성되지 않은 두 번째는 <code>0</code>이므로 매 분마다 한 번 또는 시간 실행을 짝짓습니다. 그것은 4.7 전에 <code>*</code>였습니다. 두 번째로 <code>WithSecondRange(0, 59)</code>를 호출합니다.</li>
<li>구성되지 않은 분, 시간, 월 또는 주일은 <code>*</code>이며, 월의 구성 일은 <code>?</code>이며, 구성 년은 남았습니다.</li>
<li>각 필드는 한 번 구성 할 수 있습니다. 다시 <code>InvalidOperationException</code>을 던져.</li>
<li>Builder는 하루에 한 필드를 사용합니다. <code>?</code>과 같은 다른 렌더링을 렌더링하면 구성합니다. 그것은 빌더의 규칙, cron의. 의향은 하루 종일의 실행을 섞는 표현입니다 (<code>0 15 10 1,2,3 * MON,FRI</code>)와 <code>CronExpression.Parse</code>는 그것을 받아 들이므로 텍스트로 그 것을 쓰십시오.</li>
<li>값은 각 필드의 범위에 대해 검증되며 <code>Build()</code>은 유효 <code>CronExpression</code>를 반환합니다. 문자열만 필요로 하는 경우 <code>ToString()</code>를 사용하십시오.</li>
<li>주일의 일은 이름 (<code>MON</code>, <code>FRI</code>, ...)로 방출되므로 표현은 평일이 다르게 계산되는 cron 방언에서 같은 날을 의미합니다.</li>
</ul>
<h2 id="checking-an-expression">표현식 확인</h2>
<p>주어진 표현을 넣으십시오 — colleague, 온라인 생성기 또는 오래된 구성 파일 — 스케줄러에 도달하기 전에 파서를 통해. <code>CronExpression.TryParse</code>는 <code>Quartz.NET</code>가 그것을 읽을 수 있는지 말한다; <code>GetNextValidTimeAfter</code>는 그것이 의미하는 것을 말한다:</p>
<pre data-lang="csharp"><code>// does Quartz.NET accept it?
if (!CronExpression.TryParse("0 0/15 8-17 ? * MON-FRI", out CronExpression? expression))
{
    throw new ArgumentException("Quartz.NET cannot read that expression");
}

// what does it mean? - the next five times it fires, in the expression's own time zone
DateTimeOffset after = DateTimeOffset.UtcNow;
for (int i = 0; i &lt; 5; i++)
{
    DateTimeOffset? fireTime = expression.GetNextValidTimeAfter(after);
    if (fireTime is null)
    {
        break;
    }

    Console.WriteLine(TimeZoneInfo.ConvertTime(fireTime.Value, expression.TimeZone));
    after = fireTime.Value;
}</code></pre>
<p>하루 또는 시간 동안의 일정은 문자열로 가리키며 날짜 목록으로 분명합니다. 또한 전체 방언을 다루는 유일한 체크입니다: <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">H</a>, 감싸는 범위 (<code>22-2</code>, <code>FRI-MON</code>), <a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week">MON/2</a> 및 2 일 필드가 각각 Java Quartz, 유닉스 Cron 또는 둘 다와 다른 결합하는 방법, 그리고 외부 공구는 그(것)들을 실행합니다.</p>
<ul>
<li><code>GetNextValidTimeAfter</code>는 <code>null</code>를 돌려 더 불이 없을 때 (예를 들어, 과거 연도를 naming), 그래서 루프가 멈추지 않습니다.</li>
<li>시간은 <code>DateTimeOffset</code>입니다. <code>TimeZone</code>는 영역에서 표현이 읽혀 있습니다 (하나를 지나지 않는 지역 영역); 인쇄 전에 변환은 일광 절약 시간을 볼 수 있습니다. <a href="#/quartz-4.x/cron-expressions#daylight-saving-time">↗ Daylight 저축 시간</a></li>
<li><code>CronExpression.Parse</code> 대신 <code>false</code>를 돌려 놓습니다. 둘 다 <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">CronFormat</a>를 가지고 갑니다.</li>
</ul>
<h2 id="examples">예제</h2>
<table>
<thead>
<tr>
<th align="left"><strong>표현식</strong></th>
<th align="left"><strong>의미</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 12 * * ?</code></td>
<td align="left">매일 12:00 (noon)</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * *</code></td>
<td align="left">매일 10:15</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ?</code></td>
<td align="left">매일 10:15</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? *</code></td>
<td align="left">매일 10:15</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? 2005</code></td>
<td align="left">2005 년 10:15에 매일</td>
</tr>
<tr>
<td align="left"><code>0 * 14 * * ?</code></td>
<td align="left">매일 14:00부터 14:59까지</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14 * * ?</code></td>
<td align="left">매일 오전 10시 ~ 오후 10시 55분</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14,18 * * ?</code></td>
<td align="left">매일 오전 10시 ~ 오후 10시 55분, 오후 6시 ~ 오후 10분</td>
</tr>
<tr>
<td align="left"><code>0 0-5 14 * * ?</code></td>
<td align="left">매일 14:00부터 14:05까지</td>
</tr>
<tr>
<td align="left"><code>0 10,44 14 ? 3 WED</code></td>
<td align="left">3 월 14 : 10 및 14 : 44의 매주 수요일에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">10:15 월요일부터 금요일에</td>
</tr>
<tr>
<td align="left"><code>0 15 10 15 * ?</code></td>
<td align="left">매월 15 일에 10:15</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L * ?</code></td>
<td align="left">매월 마지막 날에 10:15</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L-2 * ?</code></td>
<td align="left">10:15 매월 마지막 날 2 일</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">매월 마지막 금요일에 10:15</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L 2002-2005</code></td>
<td align="left">10:15 에 마지막 금요일의 각 월 2002, 2003, 2004 과 2005</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6#3</code></td>
<td align="left">매월 셋째 금요일에 10:15</td>
</tr>
<tr>
<td align="left"><code>0 0 12 1/5 * ?</code></td>
<td align="left">12:00 매월 5 일, 월 1 일 시작</td>
</tr>
<tr>
<td align="left"><code>0 11 11 11 11 ?</code></td>
<td align="left">11 월 11 일 11:11</td>
</tr>
<tr>
<td align="left"><code>0 15 10 1,2,3 * MON,FRI</code></td>
<td align="left">10:15 제1, 제2, 제3, 매월, 매주 월요일과 금요일</td>
</tr>
<tr>
<td align="left"><code>H H H * * ?</code></td>
<td align="left">해시 파생된 두 번째, 분 및 시간 (바디 건너 뛰기)에서 하루를</td>
</tr>
<tr>
<td align="left"><code>0 H H(0-7) * * ?</code></td>
<td align="left">자정과 7:59 사이 하루가되면, 해시-거시 시간에</td>
</tr>
<tr>
<td align="left"><code>0 H/15 * * * ?</code></td>
<td align="left">해시 파생상품부터 시작되는 매 15분</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> Mind <code>?</code>과 <code>*</code>는 두 일 필드에 있습니다. 정확히 <code>*</code> 또는 <code>?</code> 이름을 정확히 기록 한 일 필드는 아무 일도 제한하지 않고 다른 필드는 결정합니다. <code>0 15 10 1 * *</code>는 1st, <code>0 15 10 * * MON</code>의 실행를 매주 월요일마다 결정합니다. 필드 이름 일 모두 때, 그들의 조합에 표현 불, 위의 <code>0 15 10 1,2,3 * MON,FRI</code>; 할 때, 매일 일치. 이것은 유닉스 <code>crontab(5)</code> 규칙입니다. 다른 일부 cron 구현은 두 가지 필드를 가로 웁니다. 그래서 그 중 하나에서 복사 된 표현은 여기에서 더 자주.</p>
</blockquote>
<h2 id="daylight-saving-time">Daylight 저축 시간</h2>
<p>cron expression은 벽 시간, 일광 절약 전환을 의미하는 벽 시간 누락 또는 주변. <strong>아무것도 건너 뛰고 두 번 불이 없습니다.</strong> 어떤 즉시 실행는 고정 시간 또는 간격을 나타내는지 여부에 따라 달라집니다.</p>
<p>고정 시간 표현은 일반 값 또는 일반 값의 comma 목록, 두 번째, 분 및 시간 필드 - <code>0 30 2 * * ?</code>, <code>0 0,30 2 * * ?</code> :</p>
<ul>
<li>시계는 한 번, 틈의 끝에, 시계를 이동한 즉시 건너 뛰습니다. 매일 <code>0 30 2 * * ?</code> 위에 02:00-03:00 봄을 향해 갭은 밤에 실행을 움직입니다. 즉시 간격의 각 벽시 시간, 그래서 그 중 몇몇을 일치하는 표식은 아직도 실행을 한 번 불립니다. <code>IsSatisfiedBy</code>는 그 불 시간에 동의합니다.</li>
<li>가을 뒤날 불에 두 번 발생 한 시간, 첫 번째 발생.</li>
</ul>
<p>간격 표현은 와일드 카드, <code>0 * * * * ?</code> 또는 <code>0 0/30 * * * ?</code>와 같은 두 번째, 분 또는 시간 필드에 단계 또는 범위를 가지고 있습니다. 반복한 시간을 통해 뽑아서, 둘 다 뛰기. 봄을 향해 갭을 통해, 격침 규칙은 여분의 불로 보여줍니다 : 다음에 시간의 03:30에 대한 경구를 삼키는 발생시 03:00에 <code>0 30 * * * ?</code> 실행.</p>
<p>분기에 기록된 <code>CronCalendar</code>은 동일한 이유에 대한 격차를 제외합니다.</p>
<blockquote class="warn">
<p>Quartz 3.x를 다른 방향으로 실행합니다. 건너 뛰는 시간은 전환의 델타에 의해 앞으로 이동됩니다. 03:30에 실행의 경우 매일 <code>0 30 2 * * ?</code>은 즉시 표현이 일치하지 않습니다. 간격 표정은 한 번 반복 시간 만 불립니다. "모든 분"일정은 각 가을마다 실제 시간의 시간을 잃습니다.</p>
</blockquote>
<p>트리거의 시간대, 또는 스케줄러의 경우. <code>TimeZoneInfo.Local</code>을 사용하지 않는 트리거 : 개발중인 개발자의 기계, 컨테이너에서 종종 UTC. 일광 절약, 시계 변경 및 클러스터 스쿠우는 트리거 제품군의 선택을 커버하고 <a href="#/faq#daylight-saving-time-and-triggers">FAQ</a>는 더 많은 것을 가지고 있습니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">↗ 스케줄러의 기본 시간대</a> <a href="#/best-practices#daylight-saving-clock-changes-and-cluster-skew">↗ 일광 절약, 시계 변화 및 클러스터 skew</a></p>
`,
  en: `<p>A <code>CronTrigger</code> fires on a schedule written as a cron expression, such as "at 8:00 every Monday through
Friday" or "at 1:30 on the last Friday of the month".</p>
<h2 id="format">Format</h2>
<p>A cron expression is 6 or 7 fields separated by white space:</p>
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
<p>Simple: <code>* * * * ? *</code>. Complex: <code>0/5 14,18,3-39,52 * ? JAN,MAR,SEP MON-FRI 2002-2010</code>.</p>
<blockquote>
<p><strong>TIP</strong> 
Build an expression with <a href="#/quartz-4.x/cron-expressions#building-cron-expressions-programmatically"><code>CronExpressionBuilder</code></a>, and
check one by <a href="#/quartz-4.x/cron-expressions#checking-an-expression">asking Quartz.NET when it fires</a>; only the library agrees with
the library. An online generator targets Java Quartz or plain Unix cron and does not know
<a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution"><code>H</code></a> or <a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week"><code>MON/2</code></a>, so treat its
output as a draft and confirm it here. Five-field Unix output can be read as written — see
<a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">The Unix five-field form</a>.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong> <code>*</code> in the seconds field fires every second
Prepending <code>*</code> to a five-field expression does not convert it. <code>* */5 * ? * *</code> fires <strong>every second</strong> of
every fifth minute, 60 times a minute; <code>0 */5 * ? * *</code> fires once. Write <code>0</code> in the seconds field, or pass
the five fields as they are with <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form"><code>CronFormat.Unix</code></a>. Write <code>0-59</code> if every
second is intended. A <code>*</code> seconds field under a restricted minute or hour is warning
<a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield"><code>QZ0007</code></a> at build time, and log event
<a href="#/quartz-4.x/log-events"><code>5112</code></a> when the trigger is scheduled.</p>
</blockquote>
<h2 id="special-characters">Special characters</h2>
<ul>
<li><code>*</code> — all values. <code>*</code> in the minute field is every minute.</li>
<li><code>?</code> — no specific value. Day-of-month and day-of-week only, where it is a synonym for <code>*</code>: the field
names no days. Use it to set one day field and not the other: <code>10</code> in day-of-month and <code>?</code> in
day-of-week fires on the 10th, whatever the weekday.</li>
<li><code>-</code> — a range. <code>10-12</code> in the hour field is 10, 11 and 12. A range whose end is below its start wraps:
<code>22-2</code> in the hour field is 22, 23, 0, 1 and 2, and <code>FRI-MON</code> is Friday to Monday.</li>
<li><code>,</code> — a list. <code>MON,WED,FRI</code> in the day-of-week field is Monday, Wednesday and Friday.</li>
<li><code>/</code> — an increment. <code>0/15</code> in the seconds field is 0, 15, 30 and 45; <code>5/15</code> is 5, 20, 35 and 50. <code>*/n</code>
is <code>0/n</code>. <code>1/3</code> in day-of-month is every 3 days starting on the 1st. A day-of-week step may start from
a name: <code>MON/2</code> is <code>2/2</code>, Monday, Wednesday and Friday — see
<a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week"><code>MON/2</code> is a step through the week</a> if the expression came from 3.x.
So may a month step: <code>JAN/2</code> is <code>1/2</code>, every second month from January, and <code>JAN-JUN/2</code> is <code>1-6/2</code>,
January, March and May. Before 4.10, and on 3.x, the step after a month name was dropped: <code>JAN/2</code> was
January alone and <code>JAN-JUN/2</code> all six months.</li>
<li><code>L</code> — last. Its meaning depends on the field:<ul>
<li>Day-of-month: the last day of the month — 31 for January, 28 for February in a non-leap year.
<code>L-3</code> is three days before the last day: the 28th of a 31-day month. <code>L</code> can be used in a list:
<code>1,15,L</code> is the 1st, the 15th and the last day, and <code>L,L-1</code> is the last two days.</li>
<li>Day-of-week, alone: <code>7</code>, Saturday. After a value: the last such day of the month — <code>6L</code> is the last
Friday.</li>
</ul>
</li>
<li><code>W</code> — the weekday (Monday to Friday) nearest the given day, in day-of-month only, and only after a
single day, not a range or list. <code>15W</code>: a Saturday 15th fires on Friday the 14th, a Sunday 15th on
Monday the 16th, a Tuesday 15th on the 15th. It never crosses into another month: <code>1W</code> on a Saturday
1st fires on Monday the 3rd.</li>
<li><code>#</code> — the nth weekday of the month, in day-of-week. <code>6#3</code> is the third Friday, <code>2#1</code> the first Monday,
<code>4#5</code> the fifth Wednesday. A month without a fifth one does not fire.</li>
<li><code>@</code> — a macro naming a whole schedule: <code>@daily</code> <em>is</em> the expression. See <a href="#/quartz-4.x/cron-expressions#macros">Macros</a>.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>
<code>L</code> and <code>W</code> combine in day-of-month as <code>LW</code>, the last weekday of the month. It can be in a list
(<code>1,15,LW</code>) and take an offset: <code>LW-2</code> finds the last weekday, then subtracts 2.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 
Characters and the names of months and days are case-insensitive: <code>MON</code> is <code>mon</code>.</p>
</blockquote>
<h2 id="forms-the-parser-refuses">Forms the parser refuses</h2>
<p>These shapes parsed on 3.x, and the last two until 4.10, but meant something other than what they said:
a special character or the rest of a name was dropped, or a step degenerated. 4.x throws a
<code>FormatException</code> whose message gives the expression the author meant.</p>
<table>
<thead>
<tr>
<th align="left">Written</th>
<th align="left">What it used to mean</th>
<th align="left">Write instead</th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>1-5W</code></td>
<td align="left">the <code>W</code> was dropped, leaving <code>1-5</code></td>
<td align="left"><code>1W,2W,3W,4W,5W</code>, or drop the <code>W</code>. <code>W</code> applies to a single day, not a range or a list</td>
</tr>
<tr>
<td align="left"><code>? * L-3</code>, <code>? * LW</code></td>
<td align="left">the suffix was dropped, leaving Saturday</td>
<td align="left"><code>L-3</code> and <code>LW</code> belong to day-of-month. A bare <code>L</code> in day-of-week is still Saturday</td>
</tr>
<tr>
<td align="left"><code>MON,FRI#3</code></td>
<td align="left">the third <strong>Monday</strong>; the Friday was never fired</td>
<td align="left">one trigger per day, or drop the <code>#</code>. <code>#</code> applies to the whole field</td>
</tr>
<tr>
<td align="left"><code>5C</code>, <code>1C</code></td>
<td align="left"><code>5</code> / <code>1</code> — <code>C</code> ("calendar") was never implemented</td>
<td align="left"><code>WithCalendarName</code>, which is what a calendar is for</td>
</tr>
<tr>
<td align="left"><code>*/0</code>, <code>5/0</code>, <code>0-10/0</code></td>
<td align="left">no step at all</td>
<td align="left"><code>*</code> for every value, or a step of 1 or more</td>
</tr>
<tr>
<td align="left"><code>0-10/120</code></td>
<td align="left">an unchecked step; <code>0/120</code> was already rejected</td>
<td align="left">a step inside the field's range</td>
</tr>
<tr>
<td align="left"><code>JANUARY</code>, <code>SEPT</code>, <code>JANUARY-JUNE</code>, <code>MON-FRIDAY</code></td>
<td align="left">each name read by its first three letters and the rest dropped: <code>JANUARY-JUNE</code> was January alone</td>
<td align="left"><code>JAN</code>, <code>SEP</code>, <code>JAN-JUN</code>, <code>MON-FRI</code>. A month or a day is named by its first three letters. <code>MONDAY</code> alone was already refused</td>
</tr>
<tr>
<td align="left"><code>JAN#2</code>, <code>JANL</code>, <code>MON-FRI#2</code>, <code>0/15X</code></td>
<td align="left">the name, the range or the step, and the rest dropped: <code>MON-FRI#2</code> was every weekday</td>
<td align="left">the form that was meant. A month name may be followed only by <code>-</code> and a name or <code>/</code> and a step, a range only by <code>/</code> and a step, and a step by nothing</td>
</tr>
</tbody></table>
<p>If a database may hold one of these, audit it before upgrading:
<a href="#/quartz-4.x/migration-guide#before-you-upgrade">Before you upgrade</a> has the query, and
<a href="#/quartz-4.x/migration-guide#upgrading-from-4-9-to-4-10">Upgrading from 4.9 to 4.10</a> how to find the last two.</p>
<h2 id="mon-2-is-a-step-through-the-week"><code>MON/2</code> is a step through the week</h2>
<p>Since 4.1 a textual day-of-week may take a step, and it means what its numeric twin means: <code>MON/2</code> is
<code>2/2</code>, Monday, Wednesday and Friday. <code>MON-FRI/2</code> is <code>2-6/2</code>, the same three days. The step runs to
Saturday and does not wrap, as after a number.</p>
<blockquote class="danger">
<p><strong>DANGER</strong>  An expression carried over from 3.x means something else
On 3.x, <code>MON/2</code> meant <strong>every second Monday</strong>, a fortnight. 4.0 rejected it. 4.1 parses it as Monday,
Wednesday and Friday: <strong>26 fires a year become 156</strong>, and nothing is logged, because the expression is
valid.</p>
<p>Audit for it before upgrading (<a href="#/quartz-4.x/migration-guide#before-you-upgrade">Before you upgrade</a> has the
query) and rewrite what you find. Every second Monday is
<code>RecurrenceScheduleBuilder.Create("FREQ=WEEKLY;INTERVAL=2;BYDAY=MO")</code>.
<a href="#/quartz-4.x/tutorial/recurrencetrigger"><code>RecurrenceTrigger</code></a> anchors the interval on the trigger's start time,
so the fortnight keeps its phase. 3.x counted whole weeks from wherever the search started, so a misfire,
a restart, a failover or a dashboard query could move it.</p>
</blockquote>
<p>The step must be a whole number from 1 to 7, as in the numeric spelling. <code>MON/X</code> and <code>SUN/9</code> are
rejected; the message says what a step must be and where the fortnight lives now.</p>
<h2 id="macros">Macros</h2>
<p>The <code>@</code> macros are Vixie cron's, with the same meanings:</p>
<table>
<thead>
<tr>
<th align="left"><strong>Macro</strong></th>
<th align="left"><strong>Expands to</strong></th>
<th align="left"><strong>Meaning</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>@yearly</code>, <code>@annually</code></td>
<td align="left"><code>0 0 0 1 1 ?</code></td>
<td align="left">Midnight on 1 January</td>
</tr>
<tr>
<td align="left"><code>@monthly</code></td>
<td align="left"><code>0 0 0 1 * ?</code></td>
<td align="left">Midnight on the 1st of every month</td>
</tr>
<tr>
<td align="left"><code>@weekly</code></td>
<td align="left"><code>0 0 0 ? * SUN</code></td>
<td align="left">Midnight every Sunday</td>
</tr>
<tr>
<td align="left"><code>@daily</code>, <code>@midnight</code></td>
<td align="left"><code>0 0 0 * * ?</code></td>
<td align="left">Midnight every day</td>
</tr>
<tr>
<td align="left"><code>@hourly</code></td>
<td align="left"><code>0 0 * * * ?</code></td>
<td align="left">The top of every hour</td>
</tr>
</tbody></table>
<p>A macro needs no dialect and no opt-in. It works wherever an expression string is read: in code, in an
XML scheduling file's <code>&lt;cron-expression&gt;@daily&lt;/cron-expression&gt;</code>, in the dashboard's expression box and
over the HTTP API.</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly")
    .WithCronSchedule("@daily") // stored, and shown, as "0 0 0 * * ?"
    .Build();</code></pre>
<p>The expansion is what is stored: a trigger written with <code>@daily</code> reports <code>0 0 0 * * ?</code>.</p>
<ul>
<li><code>@reboot</code> is rejected by name: a cron expression has no instant for it. Register the job with
<a href="#/quartz-4.x/how-tos/multiple-triggers#once-each-time-the-scheduler-starts"><code>RunAtStartup(jobKey)</code></a> beside its cron
trigger instead.</li>
<li>Any other <code>@name</code> is rejected with the list above.</li>
<li>There is no <code>@every_minute</code> or <code>@every_second</code>: <code>0 * * * * ?</code> is already short, and
<a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution"><code>H</code></a> spreads load deterministically.</li>
</ul>
<h2 id="the-unix-five-field-form">The Unix five-field form</h2>
<p>An expression from a crontab, a Kubernetes <code>CronJob</code> or most online generators has <strong>five</strong> fields: no
seconds, and days of the week numbered 0-7 from Sunday instead of 1-7. Quartz reads that form when asked,
with <code>CronFormat.Unix</code>:</p>
<pre data-lang="csharp"><code>// "at 04:30 on Mondays", written the way crontab writes it
CronExpression expression = CronExpression.Parse("30 4 * * 1", CronFormat.Unix);

// ...and held the way Quartz writes it: "0 30 4 ? * MON"
string canonical = expression.CronExpressionString;</code></pre>
<p>The format only changes how the string is read. Three methods take it — <code>CronExpression.Parse</code>,
<code>CronExpression.TryParse</code> and <code>CronScheduleBuilder.Create</code> — and the result is an ordinary
<code>CronExpression</code>:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("weekday-report")
    .WithSchedule(CronScheduleBuilder.Create("15 10 * * 1-5", CronFormat.Unix))
    .Build();

// WithCronSchedule has no format overload; compose one when you need its other options
ITrigger composed = TriggerBuilder.Create()
    .WithIdentity("weekday-report-2")
    .WithCronSchedule(CronExpression.Parse("15 10 * * 1-5", CronFormat.Unix))
    .Build();</code></pre>
<p>A time zone composes the same way: <code>CronExpression.Parse(s, CronFormat.Unix).WithTimeZone(tz)</code>.</p>
<p><a href="https://crontab.guru/">crontab.guru</a> explains a five-field expression field by field. Use it to read
the string, then pass the string to <code>CronFormat.Unix</code> rather than translating it by hand.</p>
<table>
<thead>
<tr>
<th align="left"><strong>Crontab</strong></th>
<th align="left"><strong>Read as</strong></th>
<th align="left"><strong>Meaning</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>30 4 * * 1</code></td>
<td align="left"><code>0 30 4 ? * MON</code></td>
<td align="left">04:30 every Monday</td>
</tr>
<tr>
<td align="left"><code>0 12 1 * *</code></td>
<td align="left"><code>0 0 12 1 * ?</code></td>
<td align="left">Noon on the 1st of every month</td>
</tr>
<tr>
<td align="left"><code>* * * * *</code></td>
<td align="left"><code>0 * * * * ?</code></td>
<td align="left">Every minute</td>
</tr>
<tr>
<td align="left"><code>15 10 * * 1-5</code></td>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">10:15 on weekdays</td>
</tr>
<tr>
<td align="left"><code>0 0 * * 0-6</code></td>
<td align="left"><code>0 0 0 * * ?</code></td>
<td align="left">Midnight every day - <code>0-6</code> is the whole week</td>
</tr>
<tr>
<td align="left"><code>0 0 * * 5-1</code></td>
<td align="left"><code>0 0 0 ? * FRI-MON</code></td>
<td align="left">Midnight Friday through Monday</td>
</tr>
<tr>
<td align="left"><code>0 0 13 * 5</code></td>
<td align="left"><code>0 0 0 13 * FRI</code></td>
<td align="left">The 13th <strong>and</strong> every Friday - both fields name days</td>
</tr>
</tbody></table>
<p>Only two things differ between the dialects:</p>
<ul>
<li><strong>Layout</strong>: five fields, minutes first, no seconds and no year.</li>
<li><strong>Day-of-week numbering</strong>: 0-7, with both 0 and 7 meaning Sunday. <code>1-5</code> is Monday to Friday, as in
crontab, and <code>5</code> is Friday, not the Thursday it means in a Quartz expression.</li>
</ul>
<p>The grammar is otherwise the same: <code>L</code>, <code>W</code> and <code>#</code> work in the five-field layout, and <code>L</code> alone in
day-of-week is still Saturday, since it is not a number.</p>
<blockquote>
<p><strong>TIP</strong> <code>H</code> composes with the Unix form
<code>CronScheduleBuilder.Create(expression, CronFormat.Unix)</code> reads <code>H</code> in the five-field form. It rewrites
to the Quartz form first, then hashes on the trigger's identity: <code>Create("H 4 * * 1", CronFormat.Unix)</code>
on a trigger identified as <code>nightly</code> becomes <code>0 13 4 ? * MON</code>.
<a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution"><code>ParseWithHash</code></a> and <code>TryParseWithHash</code> take a format beside the hash
key and rewrite first too, so <code>ParseWithHash("H 4 * * 1", CronFormat.Unix, "nightly")</code> is the same
expression without a trigger. Because the rewrite comes first, an <code>H</code> in a five-field day-of-week is
hashed over Quartz's 1-7, not crontab's 0-7.</p>
<p><code>CronExpression.Parse</code> and <code>TryParse</code> take a format but no hash key, so <code>H</code> has nothing to hash.
<code>ResolveHash</code> takes a hash key but no format; it returns a string, so it stays Quartz-form only and
rejects a five-field expression with the six-field advice. Use <code>ParseWithHash</code> instead.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The expression is <strong>normalised</strong> to the Quartz form, and the original text is lost.
<code>CronExpressionString</code>, the dashboard, the HTTP API and <code>QRTZ_CRON_TRIGGERS.CRON_EXPRESSION</code> all show
<code>0 30 4 ? * MON</code> for a trigger written as <code>30 4 * * 1</code>. By design: a stored string that parses
only under a flag the store does not persist would be a trap, so there is no format column and there
will not be one. It is the same trade as the uppercasing that turns <code>mon-fri</code> into <code>MON-FRI</code>.</p>
<p>So the format is a parse-time argument only. The XML schema, the HTTP API and the dashboard do not take
one: a five-field expression is written in C#, not stored. Macros have no such limit.</p>
</blockquote>
<p><strong>The format is stated, never detected.</strong> Detecting it from the field count would make a <em>dropped</em>
field silent: <code>0 0 12 * * ?</code> without its month field is <code>0 0 12 * ?</code>, a valid crontab line meaning
midnight on the 12th, not noon every day. The same digit also names a different day in each dialect. A
five-field expression given without a format fails with an error naming the method that reads it.</p>
<h3 id="an-expression-copied-from-spring">An expression copied from Spring</h3>
<blockquote class="danger">
<p><strong>DANGER</strong>  A Spring expression with a numeric day-of-week schedules the wrong day
Spring's <code>@Scheduled(cron = …)</code> has <strong>six</strong> fields, seconds first — the shape of a Quartz expression — so
Quartz accepts it. But Spring numbers days the Unix way, 0-7 with 0 and 7 both Sunday, where Quartz uses
1-7 from Sunday. Every numeric day reads one day earlier than written, silently, on every Quartz version.</p>
<table>
<thead>
<tr>
<th align="left"><code>@Scheduled(cron = …)</code></th>
<th align="left">Spring fires</th>
<th align="left">Quartz reads it as</th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 9 * * 1</code></td>
<td align="left">09:00 on Mondays</td>
<td align="left">09:00 on <strong>Sundays</strong></td>
</tr>
<tr>
<td align="left"><code>0 0 9 * * 1-5</code></td>
<td align="left">09:00 Monday to Friday</td>
<td align="left">09:00 <strong>Sunday to Thursday</strong></td>
</tr>
<tr>
<td align="left"><code>0 0 9 * * 6</code></td>
<td align="left">09:00 on Saturdays</td>
<td align="left">09:00 on <strong>Fridays</strong></td>
</tr>
<tr>
<td align="left"><code>0 0 9 * * MON-FRI</code></td>
<td align="left">09:00 Monday to Friday</td>
<td align="left">09:00 Monday to Friday</td>
</tr>
</tbody></table>
<p><strong>Write the day as a name.</strong> <code>SUN</code> through <code>SAT</code> mean the same day in Spring, crontab and Quartz, so a
named expression survives being pasted either way, as the last row shows.</p>
<p>There is no <code>CronFormat.Spring</code> and no detection of one. The two six-field dialects have the same shape,
so the string cannot tell them apart — which is why <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">the format is stated</a>.
A <code>CronFormat.Spring</code> member could be added later without breaking anything; auto-detection never
could, because the existing six-field reading is the one schedules depend on.</p>
</blockquote>
<h3 id="if-your-expressions-came-from-another-net-cron-library">If your expressions came from another .NET cron library</h3>
<p>Cronos and NCrontab expressions parse here, and almost all fire at the same instants. Two differences
are silent, because the expression is valid Quartz cron that means something else:</p>
<ul>
<li><strong>Day-of-week numbering.</strong> Quartz numbers <code>1-7</code> with Sunday <code>1</code>; those libraries number <code>0-6</code> with
Sunday <code>0</code>, and crontab <code>0-7</code> with both ends Sunday. <code>0 0 2 * * 1</code> is 02:00 on <strong>Sunday</strong> here and on
<strong>Monday</strong> there — the same issue as <a href="#/quartz-4.x/cron-expressions#an-expression-copied-from-spring">a Spring expression</a>, with the
same fix: write the day as a name.</li>
<li><strong>Both day fields restricted.</strong> Quartz fires on the <strong>union</strong> of day-of-month and day-of-week, as
crontab does; Cronos takes the intersection. <code>0 0 2 5 * MON</code> is "the 5th, and every Monday" here and
"the 5th, if it is a Monday" there. Put <code>?</code> in one of the two fields to say which one applies.</li>
</ul>
<p>Searching from <code>2026-08-21T00:00:00Z</code>, against Cronos 0.11.0:</p>
<table>
<thead>
<tr>
<th align="left">Expression</th>
<th align="left">Quartz</th>
<th align="left">Cronos</th>
<th align="left"></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 2 * * MON</code></td>
<td align="left">2026-08-24 02:00</td>
<td align="left">2026-08-24 02:00</td>
<td align="left">same</td>
</tr>
<tr>
<td align="left"><code>0 0 7 * * *</code></td>
<td align="left">2026-08-21 07:00</td>
<td align="left">2026-08-21 07:00</td>
<td align="left">same</td>
</tr>
<tr>
<td align="left"><code>0 0 */1 * * *</code></td>
<td align="left">2026-08-21 01:00</td>
<td align="left">2026-08-21 01:00</td>
<td align="left">same</td>
</tr>
<tr>
<td align="left"><code>0 */15 * * * *</code></td>
<td align="left">2026-08-21 00:15</td>
<td align="left">2026-08-21 00:15</td>
<td align="left">same</td>
</tr>
<tr>
<td align="left"><code>0 30 6 * * MON,TUE,WED,THU,FRI</code></td>
<td align="left">2026-08-21 06:30</td>
<td align="left">2026-08-21 06:30</td>
<td align="left">same</td>
</tr>
<tr>
<td align="left"><code>0 0 2 * * 1</code></td>
<td align="left">2026-08-23 (<strong>Sunday</strong>)</td>
<td align="left">2026-08-24 (<strong>Monday</strong>)</td>
<td align="left"><strong>differ</strong></td>
</tr>
<tr>
<td align="left"><code>0 0 2 5 * MON</code></td>
<td align="left">2026-08-24 (union)</td>
<td align="left">2026-10-05 (intersection)</td>
<td align="left"><strong>differ</strong></td>
</tr>
</tbody></table>
<p>A <strong>five</strong>-field expression from those libraries is read by <code>CronFormat.Unix</code>, which renumbers the days:
<code>CronExpression.Parse("0 2 * * 1", CronFormat.Unix)</code> is Monday, as its author meant. See
<a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">The Unix five-field form</a>.</p>
<blockquote>
<p><strong>TIP</strong>  Upgrading from 3.x with such an expression in the database
3.x required <code>?</code> in exactly one day field, so it rejected an expression with both day fields restricted;
4.0 stores and fires it. The migration guide has an audit for both shapes above:
<a href="#/quartz-4.x/migration-guide#if-your-expressions-came-from-another-cron-library">If your expressions came from another cron library</a>.</p>
</blockquote>
<h2 id="h-hash-for-load-distribution">H (hash) for load distribution</h2>
<p><code>H</code> ("hash") spreads triggers that share an expression. Many triggers on <code>0 0 0 * * ?</code> (midnight daily)
all fire at once and cause a resource spike; <code>H</code> in place of a value gives each trigger a different one.</p>
<p><code>H</code> resolves to a <strong>deterministic</strong> value derived from the trigger's identity (name and group). It stays
the same while the identity does, and differs between triggers.</p>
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
<li><code>H</code> can appear in a <strong>comma-separated list</strong> with fixed values, e.g. <code>H,30,45</code>.</li>
<li><code>H</code> is <strong>not</strong> allowed in the Year field, and cannot be combined with <code>L</code>, <code>W</code> or <code>#</code>.</li>
</ul>
<h3 id="hash-examples">Hash examples</h3>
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
<p>Through the builder, the trigger identity is the hash seed. You <strong>must</strong> call <code>WithIdentity()</code>, so the
hash comes from a stable name rather than a random GUID:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly-cleanup")
    .WithCronSchedule("0 H H(0-7) * * ?")
    .Build();</code></pre>
<p>Or give an explicit hash key, which needs no trigger identity. The key rides on the <code>CronExpression</code>,
and <code>WithCronSchedule</code> takes one directly:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithCronSchedule(CronExpression.ParseWithHash("0 H H(0-7) * * ?", "nightly-cleanup"))
    .Build();</code></pre>
<p><code>CronExpression.ParseWithHash</code> resolves the expression on its own; <code>CronExpression.TryParseWithHash</code> is
the non-throwing form, for a key and expression from outside your control. Both take a
<a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form"><code>CronFormat</code></a> as their second argument for an expression not written the
Quartz way:</p>
<pre data-lang="csharp"><code>CronExpression expr = CronExpression.ParseWithHash("0 H H(0-7) * * ?", "nightly-cleanup");</code></pre>
<blockquote>
<p><strong>TIP</strong>
<code>CronExpressionString</code> returns the <strong>resolved</strong> expression (e.g., <code>"0 23 3 * * ?"</code>), with <code>H</code> replaced
by its computed value. That resolved form is what is persisted, so it is stable across restarts.</p>
</blockquote>
<h2 id="building-cron-expressions-programmatically">Building cron expressions programmatically</h2>
<p>To build a schedule from user input, such as a scheduling UI with dropdowns, use the fluent
<code>CronExpressionBuilder</code> instead of concatenating strings:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger")
    .WithCronSchedule(CronExpressionBuilder.Create()
        .WithMinuteIncrements(0, 15) // every 15 minutes
        .WithHourRange(8, 17)        // between 8:00 and 17:59
        .OnWeekdays())               // "0 0/15 8-17 ? * MON-FRI"
    .Build();</code></pre>
<p><code>WithCronSchedule</code> accepts the builder (or a built <code>CronExpression</code>) directly, so the chain needs no
<code>CronScheduleBuilder</code>. From 4.3 it also takes a lambda that configures a fresh builder:
<code>WithCronSchedule(cron =&gt; cron.AtTime(new TimeOnly(3, 0)).OnWeekdays())</code>. Call <code>Build()</code> yourself when
you want the <code>CronExpression</code> as a value.</p>
<p>Each field has a single-value, list, range and increment form (e.g. <code>WithHour</code>, <code>WithHours</code>,
<code>WithHourRange</code>, <code>WithHourIncrements</code>). <code>AtTime</code> sets the second, minute and hour together from a
<code>TimeOnly</code>; add the days beside it:</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().AtTime(new TimeOnly(9, 30));            // "0 30 9 ? * *"

CronExpressionBuilder.Create()
    .AtTime(new TimeOnly(9, 30))
    .WithDaysOfWeek(DayOfWeek.Monday, DayOfWeek.Thursday);            // "0 30 9 ? * MON,THU"

CronExpressionBuilder.Create()
    .AtTime(new TimeOnly(9, 30))
    .WithDayOfMonth(15);                                              // "0 30 9 15 * ?"</code></pre>
<p>Cron resolves to a whole second, so the sub-second part of the <code>TimeOnly</code> is ignored.</p>
<p><code>Every</code> (4.3) fires on an interval counted on the clock. It writes the interval's field and every smaller
one; the larger fields still say when it runs:</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().Every(TimeSpan.FromMinutes(10));         // "0 0/10 * ? * *"
CronExpressionBuilder.Create().Every(TimeSpan.FromHours(6));            // "0 0 0/6 ? * *"

CronExpressionBuilder.Create()
    .Every(TimeSpan.FromMinutes(15))
    .WithHourRange(8, 17)
    .OnWeekdays();                                                     // "0 0/15 8-17 ? * MON-FRI"</code></pre>
<table>
<thead>
<tr>
<th><code>Every</code> takes</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td>1, 2, 3, 4, 5, 6, 10, 12, 15, 20 or 30 seconds or minutes</td>
<td>they divide the minute or hour evenly</td>
</tr>
<tr>
<td>1, 2, 3, 4, 6, 8 or 12 hours</td>
<td>they divide the day evenly</td>
</tr>
<tr>
<td>anything else: <code>ArgumentOutOfRangeException</code></td>
<td>cron has no even form for it; <code>WithSimpleSchedule(interval)</code> counts it from the trigger's start</td>
</tr>
</tbody></table>
<p><code>Every</code> and <code>AtTime</code> both say when in the day the expression fires, so combining them throws
<code>InvalidOperationException</code>.</p>
<p>The special characters have dedicated methods:</p>
<pre data-lang="csharp"><code>CronExpressionBuilder.Create().OnLastDayOfMonth();                         // "0 * * L * ?"
CronExpressionBuilder.Create().OnNearestWeekdayOfMonth(15);                // "0 * * 15W * ?"
CronExpressionBuilder.Create().OnNthDayOfWeekOfMonth(DayOfWeek.Friday, 3); // "0 * * ? * FRI#3"
CronExpressionBuilder.Create().OnLastDayOfWeekOfMonth(DayOfWeek.Friday);   // "0 * * ? * FRIL"</code></pre>
<p>Rules:</p>
<ul>
<li>An unconfigured second is <code>0</code>, so naming only a minute or an hour fires once in each minute it matches.
It was <code>*</code> before 4.7. For every second, call <code>WithSecondRange(0, 59)</code>.</li>
<li>An unconfigured minute, hour, month or day of week is <code>*</code>, an unconfigured day of month is <code>?</code>, and an
unconfigured year is left out.</li>
<li>Each field can be configured once; configuring it again throws <code>InvalidOperationException</code>.</li>
<li>The builder uses one day field: it renders the other as <code>?</code> and throws if you configure both. That is
the builder's rule, not cron's. An expression naming both day fields fires on their union
(<code>0 15 10 1,2,3 * MON,FRI</code>) and <code>CronExpression.Parse</code> accepts it, so write that one as text.</li>
<li>Values are validated against each field's range as they are set, and <code>Build()</code> returns a validated
<code>CronExpression</code>. Use <code>ToString()</code> if you only need the string.</li>
<li>Days of the week are emitted as names (<code>MON</code>, <code>FRI</code>, ...), so the expression means the same day in
cron dialects that number weekdays differently.</li>
</ul>
<h2 id="checking-an-expression">Checking an expression</h2>
<p>Put an expression you were given — by a colleague, an online generator or an old configuration file —
through the parser before it reaches a scheduler. <code>CronExpression.TryParse</code> says whether Quartz.NET can
read it; <code>GetNextValidTimeAfter</code> says what it means:</p>
<pre data-lang="csharp"><code>// does Quartz.NET accept it?
if (!CronExpression.TryParse("0 0/15 8-17 ? * MON-FRI", out CronExpression? expression))
{
    throw new ArgumentException("Quartz.NET cannot read that expression");
}

// what does it mean? - the next five times it fires, in the expression's own time zone
DateTimeOffset after = DateTimeOffset.UtcNow;
for (int i = 0; i &lt; 5; i++)
{
    DateTimeOffset? fireTime = expression.GetNextValidTimeAfter(after);
    if (fireTime is null)
    {
        break;
    }

    Console.WriteLine(TimeZoneInfo.ConvertTime(fireTime.Value, expression.TimeZone));
    after = fireTime.Value;
}</code></pre>
<p>A schedule off by a day or an hour looks plausible as a string and obvious as a list of dates. This is
also the only check that covers the whole dialect: <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution"><code>H</code></a>, a wrapping range
(<code>22-2</code>, <code>FRI-MON</code>), <a href="#/quartz-4.x/cron-expressions#mon-2-is-a-step-through-the-week"><code>MON/2</code></a> and how the two day fields combine
each differ from Java Quartz, Unix cron or both, and no external tool implements them.</p>
<ul>
<li><code>GetNextValidTimeAfter</code> returns <code>null</code> when there is no further fire time (for example, an expression
naming a past year), so the loop stops.</li>
<li>The times are <code>DateTimeOffset</code>. <code>TimeZone</code> is the zone the expression is read in (the local zone
unless you passed one); converting before printing makes <a href="#/quartz-4.x/cron-expressions#daylight-saving-time">daylight saving time</a>
visible.</li>
<li><code>CronExpression.Parse</code> throws instead of returning <code>false</code>. Both take a
<a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form"><code>CronFormat</code></a>.</li>
</ul>
<h2 id="examples">Examples</h2>
<table>
<thead>
<tr>
<th align="left"><strong>Expression</strong></th>
<th align="left"><strong>Meaning</strong></th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>0 0 12 * * ?</code></td>
<td align="left">12:00 (noon) every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * *</code></td>
<td align="left">10:15 every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ?</code></td>
<td align="left">10:15 every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? *</code></td>
<td align="left">10:15 every day</td>
</tr>
<tr>
<td align="left"><code>0 15 10 * * ? 2005</code></td>
<td align="left">10:15 every day during 2005</td>
</tr>
<tr>
<td align="left"><code>0 * 14 * * ?</code></td>
<td align="left">Every minute from 14:00 to 14:59, every day</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14 * * ?</code></td>
<td align="left">Every 5 minutes from 14:00 to 14:55, every day</td>
</tr>
<tr>
<td align="left"><code>0 0/5 14,18 * * ?</code></td>
<td align="left">Every 5 minutes from 14:00 to 14:55 and from 18:00 to 18:55, every day</td>
</tr>
<tr>
<td align="left"><code>0 0-5 14 * * ?</code></td>
<td align="left">Every minute from 14:00 to 14:05, every day</td>
</tr>
<tr>
<td align="left"><code>0 10,44 14 ? 3 WED</code></td>
<td align="left">14:10 and 14:44 every Wednesday in March</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * MON-FRI</code></td>
<td align="left">10:15 Monday to Friday</td>
</tr>
<tr>
<td align="left"><code>0 15 10 15 * ?</code></td>
<td align="left">10:15 on the 15th of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L * ?</code></td>
<td align="left">10:15 on the last day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 L-2 * ?</code></td>
<td align="left">10:15 two days before the last day of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L</code></td>
<td align="left">10:15 on the last Friday of every month</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6L 2002-2005</code></td>
<td align="left">10:15 on the last Friday of every month in 2002, 2003, 2004 and 2005</td>
</tr>
<tr>
<td align="left"><code>0 15 10 ? * 6#3</code></td>
<td align="left">10:15 on the third Friday of every month</td>
</tr>
<tr>
<td align="left"><code>0 0 12 1/5 * ?</code></td>
<td align="left">12:00 every 5 days, starting on the 1st of the month</td>
</tr>
<tr>
<td align="left"><code>0 11 11 11 11 ?</code></td>
<td align="left">11:11 every 11 November</td>
</tr>
<tr>
<td align="left"><code>0 15 10 1,2,3 * MON,FRI</code></td>
<td align="left">10:15 on the 1st, 2nd and 3rd of the month, and every Monday and Friday</td>
</tr>
<tr>
<td align="left"><code>H H H * * ?</code></td>
<td align="left">Once a day at a hash-derived second, minute and hour (spread across triggers)</td>
</tr>
<tr>
<td align="left"><code>0 H H(0-7) * * ?</code></td>
<td align="left">Once a day between midnight and 7:59, at a hash-derived time</td>
</tr>
<tr>
<td align="left"><code>0 H/15 * * * ?</code></td>
<td align="left">Every 15 minutes, starting from a hash-derived offset</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> 
Mind <code>?</code> and <code>*</code> in the two day fields. A day field written exactly <code>*</code> or <code>?</code> names no days, so it
restricts nothing and the other field decides: <code>0 15 10 1 * *</code> fires on the 1st, and <code>0 15 10 * * MON</code>
every Monday. When <strong>both</strong> fields name days, the expression fires on their union, as
<code>0 15 10 1,2,3 * MON,FRI</code> above does; when neither does, every day matches. This is the Unix
<code>crontab(5)</code> rule. Some other cron implementations intersect the two fields, so an expression copied
from one of those fires more often here.</p>
</blockquote>
<h2 id="daylight-saving-time">Daylight saving time</h2>
<p>A cron expression names a wall-clock time, and a daylight saving transition makes a wall-clock time
missing or ambiguous. <strong>Nothing is skipped and nothing fires twice.</strong> Which instant fires depends on
whether the expression names a fixed time or an interval.</p>
<p>A <strong>fixed-time</strong> expression has plain values, or comma lists of plain values, in its second, minute and
hour fields — <code>0 30 2 * * ?</code>, <code>0 0,30 2 * * ?</code>:</p>
<ul>
<li>A time the clocks <strong>skip</strong> fires once, at the <strong>end of the gap</strong>, the instant the clocks moved. A daily
<code>0 30 2 * * ?</code> over a 02:00-03:00 spring-forward gap fires at 03:00. Every wall-clock time in the gap
names that instant, so an expression matching several of them still fires once. <code>IsSatisfiedBy</code> agrees
with that fire time.</li>
<li>A time that <strong>occurs twice</strong> on a fall-back day fires once, at the <strong>first</strong> occurrence.</li>
</ul>
<p>An <strong>interval</strong> expression has a wildcard, a step or a range in the second, minute or hour field, such
as <code>0 * * * * ?</code> or <code>0 0/30 * * * ?</code>. It keeps firing through the repeated hour, so both passes run. Over
a spring-forward gap, the gap-end rule shows as an extra fire: <code>0 30 * * * ?</code> fires at 03:00 for the
occurrence the gap swallowed and at 03:30 for the next hour's.</p>
<p>A <code>CronCalendar</code> written over the skipped hour excludes the gap's end for the same reason.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Quartz 3.x behaves differently
On 3.x a skipped time is shifted forward by the transition's delta: the daily <code>0 30 2 * * ?</code> above fires
at 03:30, an instant its expression does not match. An interval expression fires the repeated hour only
once, so an "every minute" schedule loses an hour of real time each autumn.</p>
</blockquote>
<p><strong>Name the time zone</strong>, on the trigger or
<a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">once for the scheduler</a>. A trigger with
neither uses <code>TimeZoneInfo.Local</code>: the developer's machine in development, and often UTC in a container.
<a href="#/best-practices#daylight-saving-clock-changes-and-cluster-skew">Daylight saving, clock changes and cluster skew</a>
covers the choice of trigger family, and the <a href="#/faq#daylight-saving-time-and-triggers">FAQ</a> has more.</p>
`
})
