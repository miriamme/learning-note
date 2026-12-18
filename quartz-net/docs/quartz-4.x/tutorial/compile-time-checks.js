// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/compile-time-checks", {
  ko: `<blockquote>
<p>Quartz 4.2 이상에 적용됩니다.</p>
</blockquote>
<p>Quartz는 보고서를 분석하는 분석기를 배로, 빌드 시간, 실수는 달리 실행 시간에 던집니다:</p>
<table>
<thead>
<tr>
<th>Mistake</th>
<th>다른 사람이 던졌다</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartz</code>에서 파싱 할 수없는 Cron 표현</td>
<td>호스트가 시작되는 동안</td>
</tr>
<tr>
<td><code>ScheduleJob</code>에서 동일하게</td>
<td>스케줄링 코드가 실행될 때</td>
</tr>
<tr>
<td><code>[JobTimeout("5 minutes")]</code></td>
<td>처음으로 timeout 미들웨어가 작업을 반영, 후 배포</td>
</tr>
<tr>
<td><code>[SimpleTrigger("10 minutes")]</code></td>
<td>절대: 발전기는 일정을 작성할 수 없습니다, 그래서 일 조용히 그것을 부족</td>
</tr>
</tbody></table>
<p>해석기는 <code>analyzers/dotnet/cs</code>의 밑에 포장 안쪽에, 그래서 Quartz를 참조하는 것은 충분합니다:</p>
<pre data-lang="xml"><code>&lt;PackageReference Include="Quartz" Version="4.2.0" /&gt;</code></pre>
<p>동시에 동일한 파서 Quartz 사용과 cron을 읽습니다. <code>H</code>, 포장 범위, <code>L</code>, <code>W</code>, <code>#</code>, <code>@</code> 매크로 및 5 필드 유닉스 방언은 같은 것을 의미하며 컴파일러는 예외가 수행 될 메시지를 인쇄합니다.</p>
<h2 id="what-it-checks">확인하는 것</h2>
<table>
<thead>
<tr>
<th>Id</th>
<th>Severity</th>
<th>말한다</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0001-invalidcronexpression"><code>QZ0001</code></a></td>
<td>오류</td>
<td>cron 리터럴 또는 파서가 거부하는 상수</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0002-invalidjobtimeout"><code>QZ0002</code></a></td>
<td>오류</td>
<td><code>TimeSpan</code>가 아닌 <code>[JobTimeout]</code> 인수는, 또는 부정적인</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0003-persistjobdatawithoutdisallowconcurrent"><code>QZ0003</code></a></td>
<td>(주)오토텍</td>
<td>데이터 맵을 멸망하고 동시 뚫을 수 있는 작업</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0004-cancellationtokennotobserved"><code>QZ0004</code></a></td>
<td>정보</td>
<td>취소 토큰을 읽지 않고 또는 루프를 기다리는 작업 몸</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0005-invalidsimpletriggerschedule"><code>QZ0005</code></a></td>
<td>오류</td>
<td><code>[SimpleTrigger]</code> 간격이 양수인 <code>TimeSpan</code>이 아니거나 <code>RepeatCount</code>가 <code>-1</code>보다 작은 경우</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0006-invalidretrypolicydelay"><code>QZ0006</code></a></td>
<td>오류</td>
<td><code>TimeSpan</code>가 아닌 <code>[RetryPolicy]</code> 지연이거나 부정적인</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield"><code>QZ0007</code></a></td>
<td>(주)오토텍</td>
<td>트리거의 Cron 일정은 제한적인 분 또는 시간의 밑에 <code>*</code> 초로, 각 초를 불이 켜집니다</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0008-invalidmisfirethreshold"><code>QZ0008</code></a></td>
<td>오류</td>
<td><code>[CronTrigger]</code> 또는 <code>[SimpleTrigger]</code> <code>MisfireThreshold</code>는 전체 밀리 초에 긍정적 인 <code>TimeSpan</code>가 아닙니다.</td>
</tr>
</tbody></table>
<p>컴파일러는 이미 알고있는 값만 체크한다: 문자열 리터럴, <code>const</code>, 어떤 잘못되지 않은 문자열. 실행 시간에 내장 된 값은 구성에서 읽거나 변수에서 전달 된 값은 침묵적으로 건너 뛰기 때문에 추측되지 않습니다.</p>
<p>severity를 변경하거나 체크를 해제하려면, severity 변경, 또는 해제. <a href="#/quartz-4.x/tutorial/compile-time-checks#changing-a-severity-or-turning-it-off">↗ 창의력, 또는 그것을 꺼</a></p>
<h3 id="qz0001-invalidcronexpression">QZ0001 InvalidCronExpression</h3>
<p>, 를 갖지 않는 cron 문자열을 보고, 모든 호출에서 하나 걸립니다: <code>CronScheduleBuilder.Create</code>, <code>WithCronSchedule</code>, <code>CronExpression</code> 생성자, <code>CronExpression.Parse</code>, <code>TryParse</code>, <code>ParseWithHash</code>, <code>TryParseWithHash</code> 및 <code>ResolveHash</code>, <code>CronCalendar</code> 생성자 및 <code>CronTriggerImpl</code>의. 또한 <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">[CronTrigger]</a> 속성에.</p>
<pre data-lang="csharp"><code>// error QZ0001: '0 0 12 * *' is not a valid cron expression: ... has 5 fields, but 6 or 7 are
// required: seconds, minutes, hours, day-of-month, month, day-of-week, and optionally year.
_ = TriggerBuilder.Create().WithCronSchedule("0 0 12 * *").Build();</code></pre>
<p>통화는 리터럴이 읽는 방법을 결정합니다.</p>
<ul>
<li><strong>스트레칭</strong> <code>CronFormat</code> 인수가 영광을 갖는 경우: <code>CronExpression.Parse("30 4 * * 1", CronFormat.Unix)</code>는 유효 crontab 라인이며, 해당 5 필드는 아닙니다. <code>CronFormat</code> 컴파일러는 동일한 숫자가 서로 다른 일들을 의미하기 때문에 체크를 건너지 못합니다.</li>
<li><code>H</code>이 해결되는지 여부. <code>WithCronSchedule("0 H 3 * * ?")</code>는 유효합니다: 제작자는 트리거 열쇠에 대하여 해시를 나중에 해결합니다. <code>CronExpression.Parse("0 H 3 * * ?")</code>는 아닙니다: 그것은 열쇠가 없습니다. 분석가 보고서 각 항목 포인트가 던질 것.</li>
<li><code>TryParse</code>은 너무 검사됩니다. 벌레는 <code>TryParse</code>을 반환 할 수 있는 리터럴은 버그 인 <code>false</code>를 반환 할 수 없습니다.</li>
<li><strong>미스링 표현.</strong> <code>null</code>, 빈 또는 백스페이스가 누락된 것으로, <code>error QZ0001: The cron expression is missing: the argument is null</code>가 됩니다. <code>null</code>은 매개 변수가 <code>string?</code> : <code>TryParse</code> 및 <code>TryParseWithHash</code> 반환 <code>false</code>이 허용됩니다. 다른 모든 항목은 던지기를합니다.</li>
</ul>
<p>표현을 <strong>수정</strong>, <code>CronFormat</code>을 전달, 또는 <code>H</code>를 해결하는 항목 포인트를 사용합니다. <code>.editorconfig</code>의 <code>dotnet_diagnostic.QZ0001.severity</code>로 <strong>Suppress</strong>.</p>
<h3 id="qz0002-invalidjobtimeout">QZ0002 InvalidJobTimeout</h3>
<p>invariant <code>TimeSpan</code> 문자열이 아닌 <a href="#/quartz-4.x/tutorial/job-execution-middleware">[JobTimeout]</a> 인수를 보고, 또는 부정적인 값입니다. 인수는 속성 인수가 <code>TimeSpan</code>가 될 수 없기 때문에 문자열이며, 타임 아웃 미들웨어가 작업 유형에 반영 될 때까지 아무것도 파스합니다.</p>
<pre data-lang="csharp"><code>[JobTimeout("5 minutes")] // error QZ0002: '5 minutes' is not a TimeSpan. Spell the job's timeout the
public class ReportJob : IJob // way TimeSpan does, invariantly: "00:05:00" for five minutes.</code></pre>
<p><code>TimeSpan</code>로 예산을 맞춤법으로 <strong>수정</strong>하십시오. <code>"00:05:00"</code>는 5 분 동안. <code>"00:00:00"</code>는보고되지 않습니다. 0은 스케줄러의 기본이 무엇인지, 작업이 없습니다. <code>dotnet_diagnostic.QZ0002.severity</code>로 <code>.editorconfig</code>로 <strong>Suppress</strong>.</p>
<h3 id="qz0003-persistjobdatawithoutdisallowconcurrent">QZ0003 PersistJobDataWithoutDisallowConcurrent</h3>
<p><code>[PersistJobDataAfterExecution]</code>과 <code>[DisallowConcurrentExecution]</code>없이 작업보고. 데이터 맵은 총을 뽑을 때 복원됩니다. 동시 실행로 두 개의 동일한 맵을 읽고 독립적으로 변경하고 차례로 저장하므로 첫 번째 글은 침묵적으로 손실됩니다.</p>
<pre data-lang="csharp"><code>[PersistJobDataAfterExecution]
[DisallowConcurrentExecution] // without this line: warning QZ0003
public class CounterJob : IJob</code></pre>
<p>두 속성은 Quartz로 읽습니다. 실행 시간: 유형, 기본 클래스 또는 어떤 인터페이스에서 실행합니다. 인터페이스에서 <code>[DisallowConcurrentExecution]</code>을 얻는 일은 보고되지 않습니다; 그 중 하나는 <code>[PersistJobDataAfterExecution]</code>를 상속하는 것은.</p>
<p><code>[DisallowConcurrentExecution]</code>을 추가하여 <strong>수정</strong>합니다. <code>dotnet_diagnostic.QZ0003.severity</code>로 <strong>Suppress</strong>를 <code>.editorconfig</code>로 바꿔줍니다.</p>
<h3 id="qz0004-cancellationtokennotobserved">QZ0004 CancellationTokenNotObserved</h3>
<p>또는 루프를 기다리는 작업 몸을보고 취소 토큰을 읽지 마십시오. 매개 변수 또는 <code>IJobExecutionContext.CancellationToken</code>는 동일한 토큰입니다. 스케줄러는 폐쇄 및 <code>IScheduler.Interrupt</code>에서 취소합니다. 무시하는 신체는 불충분하게 수행됩니다.</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    await Task.Delay(TimeSpan.FromMinutes(5)); // info QZ0004
}</code></pre>
<ul>
<li>몸은 <code>IJob.Execute</code>을위한 스케줄러 실행 중 하나입니다 : 구현 (explicit 또는 not), 가상 또는 추상 기지에서 일하는 <code>override</code>, 또는 몸과 <code>partial</code> 방법의 절반. <code>new</code>의 기본 작업을 숨기는 <code>Execute</code>는 읽지 않습니다.</li>
<li>그것은 정보, 주의 — 작업이 중단 될 수 있는지 여부 판단 분석가 만들 수 없습니다, 밀리 초에 반환 작업은 토큰을 무시하기 위해 권리. 대기압 상태는 취소를 존중하지 못하는 작업을 중단합니다.</li>
<li><code>CA2016</code>, .NET SDK로 배송, 관련 사례를 다룹니다. 1을 가지고 있는 통화로 전달되지 않는 토큰입니다.</li>
</ul>
<p>토큰을 읽으려면 다음 작업을 기다리고 있는지 확인하거나 루프에서 확인하십시오. <code>dotnet_diagnostic.QZ0004.severity</code> in <code>.editorconfig</code>로 <strong>Suppress</strong>, 아래 예로.</p>
<h3 id="qz0005-invalidsimpletriggerschedule">QZ0005 InvalidSimpleTriggerSchedule</h3>
<p><a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#what-simpletrigger-says">[SimpleTrigger]</a> (4.3)의 간격이 긍정적 인 invariant <code>TimeSpan</code> 문자열이 아니라 <code>-1</code> 아래 <code>RepeatCount</code>가 있는지 보여줍니다. 발전기는 진드기로 등록으로 간격을 쓰고 있으므로 일정을 작성할 수 없습니다.</p>
<pre data-lang="csharp"><code>[QuartzJob]
[SimpleTrigger("10 minutes")] // error QZ0005: '10 minutes' is not a TimeSpan. Spell the trigger's
public class PollJob : IJob   // interval the way TimeSpan does, invariantly: "00:10:00" for ten minutes.</code></pre>
<table>
<thead>
<tr>
<th>기존 표기</th>
<th>보고</th>
</tr>
</thead>
<tbody><tr>
<td><code>"10 minutes"</code>, <code>""</code></td>
<td><code>TimeSpan</code>이 아닌</td>
</tr>
<tr>
<td><code>"00:00:00"</code>, <code>"-00:10:00"</code></td>
<td>0보다 더 이상 설명하지 않습니다.</td>
</tr>
<tr>
<td><code>null</code></td>
<td>누락 된 설명.</td>
</tr>
<tr>
<td><code>RepeatCount = -2</code></td>
<td><code>-1</code> 아래 설명합니다. <code>-1</code>은 영원히 반복합니다.</td>
</tr>
</tbody></table>
<p><code>TimeSpan</code>로 간격을 맞춤법으로 <strong>수정</strong>하십시오. 10 분 동안 <code>"00:10:00"</code>. 보고된 일정은 생성되지 않습니다, 그래서 그 없이 작업 빌드를 낮춘. <code>.editorconfig</code>에서 <code>dotnet_diagnostic.QZ0005.severity</code>로 압축합니다.</p>
<h3 id="qz0006-invalidretrypolicydelay">QZ0006 InvalidRetryPolicyDelay</h3>
<p><a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">[RetryPolicy]</a> (4.4) 지연이 invariant <code>TimeSpan</code> 문자열이 아닌지, 또는 부정적인지: 고정 및 exponential 형태의 두 번째 인수, 명시된 형태의 각 인수, <code>MaxDelay</code>. 업무가 스케줄러에 추가될 때까지 아무 것도 파멸하지 않고, 그 다음 일을 거부합니다.</p>
<pre data-lang="csharp"><code>[RetryPolicy(3, "5 minutes")] // error QZ0006: '5 minutes' is not a TimeSpan. Spell a retry delay the
public class ImportJob : IJob  // way TimeSpan does, invariantly: "00:00:30" for thirty seconds.</code></pre>
<p><code>TimeSpan</code>로 지연을 철자에 의해 <strong>수정</strong> : 5 분 동안 <code>"00:05:00"</code>. 시도 수, 인자 및 지터는 여기에 검사되지 않습니다; 속성은 그 때 작업을 추가합니다. <code>.editorconfig</code>에서 <code>dotnet_diagnostic.QZ0006.severity</code>로 압축합니다.</p>
<h3 id="qz0007-wildcardsecondsfield">QZ0007 WildcardSecondsField</h3>
<p>4.6초 필드가 <code>*</code>이고, 1분 또는 1시간 필드가 제한되어 있는 트리의 Cron 일정(4.6)을 보고합니다. <code>*</code>은 모든 60 초 일치하므로 트리거는 매 분마다 두 번째로 불립니다. <code>*</code>을 5 필드 크로 텔 라인에 우선 순위가 무엇인지입니다.</p>
<pre data-lang="csharp"><code>// warning QZ0007: '* */5 * ? * *' fires 60 times in each minute it matches, because its seconds field
// is '*'; write '0 */5 * ? * *' to fire once in each of those minutes, or '0-59' for the seconds if
// every second is intended
_ = TriggerBuilder.Create().WithCronSchedule("* */5 * ? * *").Build();</code></pre>
<table>
<thead>
<tr>
<th>기존 표기</th>
<th>보고서</th>
</tr>
</thead>
<tbody><tr>
<td><code>* */5 * ? * *</code>, <code>* 0 9 * * ?</code>, <code>* * 9-17 * * ?</code></td>
<td>예</td>
</tr>
<tr>
<td><code>* * * * * ?</code></td>
<td>아무 것도 설명하지 않습니다. 제한되지 않습니다.</td>
</tr>
<tr>
<td><code>0-59 */5 * ? * *</code>, <code>*/1 */5 * ? * *</code></td>
<td>다음과 같이 설명합니다. 각 두 번째는 목적에 쓰여집니다.</td>
</tr>
<tr>
<td><code>0 */5 * ? * *</code>, 또는 <code>CronFormat.Unix</code>와 5 필드</td>
<td>아무 것도 설명하지 않습니다. 한 분.</td>
</tr>
</tbody></table>
<ul>
<li><code>CronScheduleBuilder.Create</code>, <code>WithCronSchedule</code>, <code>[CronTrigger]</code> 및 <code>CronTriggerImpl</code>의 생성자. <code>CronCalendar</code> 또는 베어 <code>CronExpression</code>는 체크되지 않습니다. <code>* * 0-7 ? * *</code>은 자정에서 8까지 창이 어떻게 작성되었는지 보여줍니다.</li>
<li>실행 시간. 스케줄러는 같은 트리거가 예정되거나 재스케일될 때 이벤트 <a href="#/quartz-4.x/log-events">5112</a>을 로그, 구성, 스케줄링 파일 또는 데이터베이스에서 표현합니다.</li>
</ul>
<p><code>0</code>을 초 필드에 작성하거나 <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">CronFormat.Unix</a>로 다섯 필드를 통과하여 <strong>수정</strong>하십시오. 각 두 번째가 의도되면 <code>0-59</code>을 작성하십시오. <code>dotnet_diagnostic.QZ0007.severity</code>를 <code>.editorconfig</code>로 <strong>Suppress</strong>.</p>
<h3 id="qz0008-invalidmisfirethreshold">QZ0008 InvalidMisfireThreshold</h3>
<p><code>[CronTrigger]</code> 또는 <code>[SimpleTrigger]</code> <code>MisfireThreshold</code> (4.6)를 보고하면 invariant <code>TimeSpan</code> 문자열이 전혀 없습니다. 발전기는 임계값을 등록으로 스크래치로 작성하므로, 읽을 수 없습니다.</p>
<pre data-lang="csharp"><code>[QuartzJob]
[CronTrigger("0 0 * * * ?", MisfireThreshold = "5 minutes")] // error QZ0008: '5 minutes' is not a TimeSpan.
public class ReportJob : IJob</code></pre>
<table>
<thead>
<tr>
<th>기존 표기</th>
<th>보고</th>
</tr>
</thead>
<tbody><tr>
<td><code>"5 minutes"</code>, <code>""</code></td>
<td><code>TimeSpan</code>이 아닌</td>
</tr>
<tr>
<td><code>"00:00:00"</code>, <code>"-00:05:00"</code></td>
<td>0보다 더 이상 설명하지 않습니다.</td>
</tr>
<tr>
<td><code>"00:00:00.0001"</code></td>
<td>전체 밀리 초</td>
</tr>
</tbody></table>
<p><code>TimeSpan</code>로 임계값을 맞춤법으로 <strong>수정</strong>합니다. <code>"00:05:00"</code>는 5분 동안 수정됩니다. 보고된 임계 값은 생성되지 않습니다. 따라서 저장의 임계 값에 트리거 빌드를 낮췄습니다. <code>.editorconfig</code>에서 <code>dotnet_diagnostic.QZ0008.severity</code>로 압축합니다.</p>
<h2 id="changing-a-severity-or-turning-it-off">창의력, 또는 그것을 꺼</h2>
<p>각 진단은 정규적인 컴파일러 진단, 그래서 <code>.editorconfig</code>는 그것의 엄격함을 놓습니다:</p>
<pre data-lang="ini"><code>[*.cs]
# A cron literal that cannot parse is only a warning here
dotnet_diagnostic.QZ0001.severity = warning

# This codebase does not want the cancellation-token hint
dotnet_diagnostic.QZ0004.severity = none</code></pre>
<p>완전히 빌드에서 분석기를 제거하려면 프로젝트 파일에 한 속성을 설정하십시오.</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;DisableQuartzAnalyzers&gt;true&lt;/DisableQuartzAnalyzers&gt;
&lt;/PropertyGroup&gt;</code></pre>
<blockquote>
<p><strong>TIP</strong> 재산은 전체적인 집합을 제거합니다, 그래서 근원 발전기 및 그것의 <code>AddDeclaredJobs()</code>는 진단으로 갑니다, delegate 일은 반영에 의해 경계됩니다; 다른 Quartz가 영향을 미치지 않습니다. 한 규칙을 조용히하려면 <code>.editorconfig</code>를 대신 사용하십시오. 패키지 참조 <code>ExcludeAssets="analyzers"</code>는 작동하지 않습니다 : .NET 10 SDK는 여전히 컴파일러에 어셈블리를 전달합니다. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">↗ 특성으로 작업 선언하기</a> <a href="#/quartz-4.x/tutorial/delegate-jobs#bound-at-compile-time">↗ 컴파일 시간에 Bound</a></p>
</blockquote>
<h2 id="what-it-does-not-check">확인하지 않는 것</h2>
<ul>
<li>RRULE 리터 (<code>RecurrenceScheduleBuilder.Create</code>). 재발견 파서는 BCL-clean가 아니라, 컴파일러 부하 조립에 연결할 수 없습니다.</li>
<li><strong>Time-zone ids</strong> (<code>TimeZones.FindById</code>). 빌드 머신의 영역 데이터베이스는 실행 시간 기계의; 호스트를 거부하면 서버가 체크보다 악화 될 것입니다.</li>
<li>저장 형 재시행 정책, <code>[RetryPolicy]</code>의 카운트 및 인자, 선호 노드, 키 이름 및 유형 이름 문자열. 각각은 코드에서 드물며, 시작시 이름에 의해 거부, 또는 이미 <code>[RequiresUnreferencedCode]</code>.</li>
</ul>
<h2 id="related">관련 설명</h2>
<p>Attributes와 작업 선언은 4.2 컴파일 시간 작업의 나머지를 다룹니다. 작업 클래스의 작업 일정을 선언하는 속성, 소스 생성기, 같은 집합에서, 그 등록합니다. <code>QZ1001</code>에서 <code>QZ1005</code>까지의 진단은 <code>QZ0001</code> 및 <code>QZ0007</code>의 속성에 대한 Cron 표현은 <code>QZ0005</code>의 간격과 <code>QZ0008</code>의 임화 임계값을 검사합니다. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">↗ 특성으로 작업 선언하기</a></p>
`,
  en: `<blockquote>
<p>Applies to Quartz 4.2 and later.</p>
</blockquote>
<p><code>Quartz</code> ships an analyzer that reports, at build time, mistakes that otherwise throw at run time:</p>
<table>
<thead>
<tr>
<th>Mistake</th>
<th>Otherwise throws</th>
</tr>
</thead>
<tbody><tr>
<td>a cron expression that cannot parse, in <code>AddQuartz</code></td>
<td>while the host starts</td>
</tr>
<tr>
<td>the same, in <code>ScheduleJob</code></td>
<td>when the scheduling code runs</td>
</tr>
<tr>
<td><code>[JobTimeout("5 minutes")]</code></td>
<td>the first time the timeout middleware reflects over the job, after deployment</td>
</tr>
<tr>
<td><code>[SimpleTrigger("10 minutes")]</code></td>
<td>never: the generator cannot write the schedule, so the job silently lacks it</td>
</tr>
</tbody></table>
<p>The analyzer is inside the package, under <code>analyzers/dotnet/cs</code>, so referencing <code>Quartz</code> is enough:</p>
<pre data-lang="xml"><code>&lt;PackageReference Include="Quartz" Version="4.2.0" /&gt;</code></pre>
<p>It reads cron with the same parser Quartz uses at run time. <code>H</code>, wrapping ranges, <code>L</code>, <code>W</code>, <code>#</code>, the <code>@</code>
macros and the five-field Unix dialect mean the same thing, and the compiler prints the message the
exception would have carried.</p>
<h2 id="what-it-checks">What it checks</h2>
<table>
<thead>
<tr>
<th>Id</th>
<th>Severity</th>
<th>What it says</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0001-invalidcronexpression"><code>QZ0001</code></a></td>
<td>Error</td>
<td>A cron literal or constant that the parser refuses</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0002-invalidjobtimeout"><code>QZ0002</code></a></td>
<td>Error</td>
<td>A <code>[JobTimeout]</code> argument that is not a <code>TimeSpan</code>, or is negative</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0003-persistjobdatawithoutdisallowconcurrent"><code>QZ0003</code></a></td>
<td>Warning</td>
<td>A job that persists its data map and allows concurrent firings</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0004-cancellationtokennotobserved"><code>QZ0004</code></a></td>
<td>Info</td>
<td>A job body that awaits or loops without reading its cancellation token</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0005-invalidsimpletriggerschedule"><code>QZ0005</code></a></td>
<td>Error</td>
<td>A <code>[SimpleTrigger]</code> interval that is not a positive <code>TimeSpan</code>, or a <code>RepeatCount</code> below <code>-1</code></td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0006-invalidretrypolicydelay"><code>QZ0006</code></a></td>
<td>Error</td>
<td>A <code>[RetryPolicy]</code> delay that is not a <code>TimeSpan</code>, or is negative</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield"><code>QZ0007</code></a></td>
<td>Warning</td>
<td>A trigger's cron schedule with <code>*</code> seconds under a restricted minute or hour, which fires every second</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/compile-time-checks#qz0008-invalidmisfirethreshold"><code>QZ0008</code></a></td>
<td>Error</td>
<td>A <code>[CronTrigger]</code> or <code>[SimpleTrigger]</code> <code>MisfireThreshold</code> that is not a positive <code>TimeSpan</code> in whole milliseconds</td>
</tr>
</tbody></table>
<p>Only values the compiler already knows are checked: a string literal, a <code>const</code>, an interpolated string
with nothing interpolated. A value built at run time, read from configuration or passed in a variable is
skipped silently, rather than guessed at.</p>
<p>To change a severity or turn a check off, see
<a href="#/quartz-4.x/tutorial/compile-time-checks#changing-a-severity-or-turning-it-off">Changing a severity, or turning it off</a>.</p>
<h3 id="qz0001-invalidcronexpression">QZ0001 InvalidCronExpression</h3>
<p><strong>Reports</strong> a cron string that cannot parse, at every call that takes one: <code>CronScheduleBuilder.Create</code>,
<code>WithCronSchedule</code>, the <code>CronExpression</code> constructors, <code>CronExpression.Parse</code>, <code>TryParse</code>,
<code>ParseWithHash</code>, <code>TryParseWithHash</code> and <code>ResolveHash</code>, the <code>CronCalendar</code> constructors and
<code>CronTriggerImpl</code>'s. Also on the <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes"><code>[CronTrigger]</code></a> attribute.</p>
<pre data-lang="csharp"><code>// error QZ0001: '0 0 12 * *' is not a valid cron expression: ... has 5 fields, but 6 or 7 are
// required: seconds, minutes, hours, day-of-month, month, day-of-week, and optionally year.
_ = TriggerBuilder.Create().WithCronSchedule("0 0 12 * *").Build();</code></pre>
<p>The call decides how the literal is read:</p>
<ul>
<li><strong>The dialect.</strong> A sibling <code>CronFormat</code> argument is honoured: <code>CronExpression.Parse("30 4 * * 1", CronFormat.Unix)</code> is a valid crontab line, and the same five fields without it are not. A <code>CronFormat</code>
the compiler cannot evaluate skips the check, because the same digits mean different days in each
dialect.</li>
<li><strong>Whether <code>H</code> is resolved.</strong> <code>WithCronSchedule("0 H 3 * * ?")</code> is valid: the builder resolves the hash
against the trigger key later. <code>CronExpression.Parse("0 H 3 * * ?")</code> is not: it has no key. The
analyzer reports what each entry point would throw.</li>
<li><strong><code>TryParse</code> is checked too.</strong> A literal that can never parse makes a <code>TryParse</code> that can only return
<code>false</code>, which is a bug.</li>
<li><strong>Missing expressions.</strong> A constant that is <code>null</code>, empty or whitespace is reported as missing:
<code>error QZ0001: The cron expression is missing: the argument is null</code>. A <code>null</code> is allowed only where
the parameter is <code>string?</code>: <code>TryParse</code> and <code>TryParseWithHash</code> return <code>false</code> for it; every other entry
point throws.</li>
</ul>
<p><strong>Fix</strong> the expression, pass the <code>CronFormat</code> it is written in, or use an entry point that resolves <code>H</code>.
<strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0001.severity</code> in <code>.editorconfig</code>.</p>
<h3 id="qz0002-invalidjobtimeout">QZ0002 InvalidJobTimeout</h3>
<p><strong>Reports</strong> a <a href="#/quartz-4.x/tutorial/job-execution-middleware"><code>[JobTimeout]</code></a> argument that is not an invariant <code>TimeSpan</code>
string, or is negative. The argument is a string because an attribute argument cannot be a <code>TimeSpan</code>,
and nothing parses it until the timeout middleware reflects over the job type.</p>
<pre data-lang="csharp"><code>[JobTimeout("5 minutes")] // error QZ0002: '5 minutes' is not a TimeSpan. Spell the job's timeout the
public class ReportJob : IJob // way TimeSpan does, invariantly: "00:05:00" for five minutes.</code></pre>
<p><strong>Fix</strong> by spelling the budget as <code>TimeSpan</code> does: <code>"00:05:00"</code> for five minutes. <code>"00:00:00"</code> is not
reported: zero means the job has no timeout, whatever the scheduler's default.
<strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0002.severity</code> in <code>.editorconfig</code>.</p>
<h3 id="qz0003-persistjobdatawithoutdisallowconcurrent">QZ0003 PersistJobDataWithoutDisallowConcurrent</h3>
<p><strong>Reports</strong> a job with <code>[PersistJobDataAfterExecution]</code> and without <code>[DisallowConcurrentExecution]</code>. The
data map is re-stored when a firing completes; with concurrent firings, two read the same map, change it
independently and store it in turn, so the first write is silently lost.</p>
<pre data-lang="csharp"><code>[PersistJobDataAfterExecution]
[DisallowConcurrentExecution] // without this line: warning QZ0003
public class CounterJob : IJob</code></pre>
<p>Both attributes are read as Quartz reads them at run time: on the type, a base class, or any interface
it implements. A job that gets <code>[DisallowConcurrentExecution]</code> from an interface is not reported; one
that inherits <code>[PersistJobDataAfterExecution]</code> from one is.</p>
<p><strong>Fix</strong> by adding <code>[DisallowConcurrentExecution]</code>.
<strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0003.severity</code> in <code>.editorconfig</code>.</p>
<h3 id="qz0004-cancellationtokennotobserved">QZ0004 CancellationTokenNotObserved</h3>
<p><strong>Reports</strong> a job body that awaits or loops and never reads its cancellation token: neither the
parameter nor <code>IJobExecutionContext.CancellationToken</code>, which is the same token. The scheduler cancels
it on shutdown and on <code>IScheduler.Interrupt</code>; a body that ignores it runs to completion regardless.</p>
<pre data-lang="csharp"><code>public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
{
    await Task.Delay(TimeSpan.FromMinutes(5)); // info QZ0004
}</code></pre>
<ul>
<li>The body read is the one the scheduler runs for <code>IJob.Execute</code>: the implementation (explicit or not),
an <code>override</code> in a job deriving from a virtual or abstract base, or the half of a <code>partial</code> method
with the body. An <code>Execute</code> that hides the base job's with <code>new</code> is not read.</li>
<li>It is information, not a warning: whether work is interruptible is a judgement no analyzer can make,
and a job that returns in a millisecond is right to ignore the token. The await-or-loop condition
keeps it off jobs that could not honour a cancellation anyway.</li>
<li><code>CA2016</code>, shipped with the .NET SDK, covers the related case: a token that is not forwarded to a call
that takes one.</li>
</ul>
<p><strong>Fix</strong> by reading the token: pass it to what the job awaits, or check it in the loop.
<strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0004.severity</code> in <code>.editorconfig</code>, as in the example below.</p>
<h3 id="qz0005-invalidsimpletriggerschedule">QZ0005 InvalidSimpleTriggerSchedule</h3>
<p><strong>Reports</strong> a <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#what-simpletrigger-says"><code>[SimpleTrigger]</code></a> (4.3) whose
interval is not a positive invariant <code>TimeSpan</code> string, or whose <code>RepeatCount</code> is below <code>-1</code>. The
generator writes the interval into the registration as ticks, so it cannot write a schedule it cannot
read.</p>
<pre data-lang="csharp"><code>[QuartzJob]
[SimpleTrigger("10 minutes")] // error QZ0005: '10 minutes' is not a TimeSpan. Spell the trigger's
public class PollJob : IJob   // interval the way TimeSpan does, invariantly: "00:10:00" for ten minutes.</code></pre>
<table>
<thead>
<tr>
<th>Written</th>
<th>Reported as</th>
</tr>
</thead>
<tbody><tr>
<td><code>"10 minutes"</code>, <code>""</code></td>
<td>not a <code>TimeSpan</code></td>
</tr>
<tr>
<td><code>"00:00:00"</code>, <code>"-00:10:00"</code></td>
<td>not longer than zero</td>
</tr>
<tr>
<td><code>null</code></td>
<td>missing</td>
</tr>
<tr>
<td><code>RepeatCount = -2</code></td>
<td>below <code>-1</code>; <code>-1</code> repeats forever</td>
</tr>
</tbody></table>
<p><strong>Fix</strong> by spelling the interval as <code>TimeSpan</code> does: <code>"00:10:00"</code> for ten minutes. A reported schedule
is not generated, so with the severity lowered the job builds without it.
<strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0005.severity</code> in <code>.editorconfig</code>.</p>
<h3 id="qz0006-invalidretrypolicydelay">QZ0006 InvalidRetryPolicyDelay</h3>
<p><strong>Reports</strong> a <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default"><code>[RetryPolicy]</code></a> (4.4)
delay that is not an invariant <code>TimeSpan</code> string, or is negative: the second argument of the fixed and
exponential forms, each argument of the explicit form, and <code>MaxDelay</code>. Nothing parses it until the job is added
to a scheduler, which then refuses the job.</p>
<pre data-lang="csharp"><code>[RetryPolicy(3, "5 minutes")] // error QZ0006: '5 minutes' is not a TimeSpan. Spell a retry delay the
public class ImportJob : IJob  // way TimeSpan does, invariantly: "00:00:30" for thirty seconds.</code></pre>
<p><strong>Fix</strong> by spelling the delay as <code>TimeSpan</code> does: <code>"00:05:00"</code> for five minutes. The attempt count, the
factor and the jitter are not checked here; the attribute refuses them when the job is added.
<strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0006.severity</code> in <code>.editorconfig</code>.</p>
<h3 id="qz0007-wildcardsecondsfield">QZ0007 WildcardSecondsField</h3>
<p><strong>Reports</strong> a trigger's cron schedule (4.6) whose seconds field is <code>*</code> while the minute or the hour field
is restricted. <code>*</code> matches all 60 seconds, so the trigger fires every second of each minute it matches.
It is what prepending <code>*</code> to a five-field crontab line gives.</p>
<pre data-lang="csharp"><code>// warning QZ0007: '* */5 * ? * *' fires 60 times in each minute it matches, because its seconds field
// is '*'; write '0 */5 * ? * *' to fire once in each of those minutes, or '0-59' for the seconds if
// every second is intended
_ = TriggerBuilder.Create().WithCronSchedule("* */5 * ? * *").Build();</code></pre>
<table>
<thead>
<tr>
<th>Written</th>
<th>Reported</th>
</tr>
</thead>
<tbody><tr>
<td><code>* */5 * ? * *</code>, <code>* 0 9 * * ?</code>, <code>* * 9-17 * * ?</code></td>
<td>yes</td>
</tr>
<tr>
<td><code>* * * * * ?</code></td>
<td>no: nothing is restricted</td>
</tr>
<tr>
<td><code>0-59 */5 * ? * *</code>, <code>*/1 */5 * ? * *</code></td>
<td>no: every second, written on purpose</td>
</tr>
<tr>
<td><code>0 */5 * ? * *</code>, or five fields with <code>CronFormat.Unix</code></td>
<td>no: once a minute</td>
</tr>
</tbody></table>
<ul>
<li><strong>Where.</strong> <code>CronScheduleBuilder.Create</code>, <code>WithCronSchedule</code>, <code>[CronTrigger]</code> and <code>CronTriggerImpl</code>'s
constructors. A <code>CronCalendar</code> or a bare <code>CronExpression</code> is not checked: <code>* * 0-7 ? * *</code> is how a
window from midnight to eight is written.</li>
<li><strong>At run time.</strong> The scheduler logs event <a href="#/quartz-4.x/log-events"><code>5112</code></a> when such a trigger is scheduled
or rescheduled, for an expression from configuration, a scheduling file or a database.</li>
</ul>
<p><strong>Fix</strong> by writing <code>0</code> in the seconds field, or by passing the five fields with
<a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form"><code>CronFormat.Unix</code></a>. Write <code>0-59</code> if every second is
intended. <strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0007.severity</code> in <code>.editorconfig</code>.</p>
<h3 id="qz0008-invalidmisfirethreshold">QZ0008 InvalidMisfireThreshold</h3>
<p><strong>Reports</strong> a <code>[CronTrigger]</code> or <code>[SimpleTrigger]</code> <code>MisfireThreshold</code> (4.6) that is not an invariant
<code>TimeSpan</code> string longer than zero in whole milliseconds. The generator writes the threshold into the
registration as ticks, so it cannot write one it cannot read.</p>
<pre data-lang="csharp"><code>[QuartzJob]
[CronTrigger("0 0 * * * ?", MisfireThreshold = "5 minutes")] // error QZ0008: '5 minutes' is not a TimeSpan.
public class ReportJob : IJob</code></pre>
<table>
<thead>
<tr>
<th>Written</th>
<th>Reported as</th>
</tr>
</thead>
<tbody><tr>
<td><code>"5 minutes"</code>, <code>""</code></td>
<td>not a <code>TimeSpan</code></td>
</tr>
<tr>
<td><code>"00:00:00"</code>, <code>"-00:05:00"</code></td>
<td>not longer than zero</td>
</tr>
<tr>
<td><code>"00:00:00.0001"</code></td>
<td>not whole milliseconds</td>
</tr>
</tbody></table>
<p><strong>Fix</strong> by spelling the threshold as <code>TimeSpan</code> does: <code>"00:05:00"</code> for five minutes. A reported threshold
is not generated, so with the severity lowered the trigger builds on the store's threshold.
<strong>Suppress</strong> with <code>dotnet_diagnostic.QZ0008.severity</code> in <code>.editorconfig</code>.</p>
<h2 id="changing-a-severity-or-turning-it-off">Changing a severity, or turning it off</h2>
<p>Each diagnostic is an ordinary compiler diagnostic, so <code>.editorconfig</code> sets its severity:</p>
<pre data-lang="ini"><code>[*.cs]
# A cron literal that cannot parse is only a warning here
dotnet_diagnostic.QZ0001.severity = warning

# This codebase does not want the cancellation-token hint
dotnet_diagnostic.QZ0004.severity = none</code></pre>
<p>To remove the analyzer from the build entirely, set one property in the project file:</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;DisableQuartzAnalyzers&gt;true&lt;/DisableQuartzAnalyzers&gt;
&lt;/PropertyGroup&gt;</code></pre>
<blockquote>
<p><strong>TIP</strong> 
The property removes the whole assembly, so the <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">source generator</a>
and its <code>AddDeclaredJobs()</code> go with the diagnostics, and <a href="#/quartz-4.x/tutorial/delegate-jobs#bound-at-compile-time">delegate jobs</a>
are bound by reflection; nothing else Quartz does is affected. To quiet
one rule, use <code>.editorconfig</code> instead. <code>ExcludeAssets="analyzers"</code> on the package reference does not
work: the .NET 10 SDK still passes the assembly to the compiler.</p>
</blockquote>
<h2 id="what-it-does-not-check">What it does not check</h2>
<ul>
<li><strong>RRULE literals</strong> (<code>RecurrenceScheduleBuilder.Create</code>). The recurrence parser is not BCL-clean, so it
cannot be linked into an assembly the compiler loads.</li>
<li><strong>Time-zone ids</strong> (<code>TimeZones.FindById</code>). The build machine's zone database is not the run-time
machine's; refusing a zone your server has would be worse than no check.</li>
<li><strong>Stored-form retry policies, a <code>[RetryPolicy]</code>'s counts and factor, preferred nodes, key names and type-name strings.</strong> Each is rare in code, refused by
name at startup, or already <code>[RequiresUnreferencedCode]</code>.</li>
</ul>
<h2 id="related">Related</h2>
<p><a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">Declaring Jobs with Attributes</a> covers the rest of the 4.2
compile-time work: attributes that declare a job's schedule on the job class, and a source generator,
in the same assembly, that registers them. Its diagnostics are <code>QZ1001</code> to <code>QZ1005</code>; the cron
expression on an attribute is checked by <code>QZ0001</code> and <code>QZ0007</code> above, the interval by <code>QZ0005</code>, and the
misfire threshold by <code>QZ0008</code>.</p>
`
})
