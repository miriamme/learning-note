// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/declaring-jobs-with-attributes", {
  ko: `<blockquote>
<p>Quartz 4.2 이상에 적용됩니다.</p>
</blockquote>
<p><code>[QuartzJob]</code>은 클래스에 대한 일을 선언합니다. <code>[CronTrigger]</code> 및 <code>[SimpleTrigger]</code> (4.3)은 일정을 선언합니다. <code>Quartz.nupkg</code> 내부의 소스 생성기는 등록을 작성합니다 : 동일한 <code>AddJob&lt;T&gt;</code> 및 <code>AddTrigger&lt;T&gt;</code> 통화는 당신이 작성하고 읽고 읽을 수있는 파일에서 작성됩니다.</p>
<p>아무것도 실행 시간에 읽습니다: 스캐닝 없음, <code>Type.GetType</code> 없음, 반사 없음. 컴파일러는 속성을 읽고 스케줄러는 정규 C#를 얻으므로 선언된 작업은 손 쓰기 등록으로 삼기 쉽고 네이티브 AOT 깨끗합니다. 저장소의 트리밍 카나리아는 이렇게 유지하는이 방법 중 하나를 선언합니다.</p>
<h2 id="declaring-a-job">일을 선언합니다</h2>
<pre data-lang="csharp"><code>[QuartzJob(Name = "cleanup", Group = "maintenance", Description = "removes rows nobody reads")]
[CronTrigger("0 0 0/6 * * ?")]
[CronTrigger("0 0 12 ? * MON-FRI", Name = "cleanup-weekday-noon", TimeZone = "Europe/Helsinki")]
public sealed class CleanupJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<h2 id="registering-what-was-declared">선언 된 내용을 등록</h2>
<p><code>AddDeclaredJobs()</code>은 현재 어셈블리 선언을 각 작업을 추가합니다. 그것은 일반 등록 통화이므로 모든 속성을 다음과 같이 말할 수 없습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // Every job in this assembly that carries [QuartzJob], with the schedules it declares.
    q.AddDeclaredJobs();

    // Anything an attribute cannot say is still written here, beside it.
    q.AddTrigger&lt;CleanupJob&gt;(trigger =&gt; trigger
        .WithIdentity("cleanup-on-start")
        .ForJob("cleanup", "maintenance")
        .StartNow());
});

services.AddQuartzHostedService();</code></pre>
<p>이 방법은 조립에서 한 번 뭔가가 <code>[QuartzJob]</code>을 운반합니다. 작업이 생성 된 파일과 방법이 없다는 것을 선언하는 프로젝트.</p>
<p>발전기는 집합 당 1개의 <code>internal</code> 종류를, 이렇게 아무것도 집합의 공중 표면 도달합니다. 각 작업을 선언하는 2 개의 집합은 자신의 자신을 얻을; 단지 <code>InternalsVisibleTo</code>는 한 번에 범위에 두 넣어 (<a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1004-declaredjobsregistrationrenamed">QZ1004</a>). 위의 작업에 대해 쓰기:</p>
<pre data-lang="csharp"><code>// &lt;auto-generated/&gt;
#nullable enable

namespace Quartz
{
    internal static class QuartzDeclaredJobs
    {
        public static global::Quartz.IQuartzBuilder AddDeclaredJobs(this global::Quartz.IQuartzBuilder builder)
        {
            builder.AddJob&lt;global::MyApp.CleanupJob&gt;(job =&gt; job
                .WithIdentity("cleanup", "maintenance")
                .WithDescription("removes rows nobody reads"));

            builder.AddTrigger&lt;global::MyApp.CleanupJob&gt;(trigger =&gt; trigger
                .WithIdentity("cleanup", "maintenance")
                .ForJob("cleanup", "maintenance")
                .WithCronSchedule("0 0 0/6 * * ?"));

            builder.AddTrigger&lt;global::MyApp.CleanupJob&gt;(trigger =&gt; trigger
                .WithIdentity("cleanup-weekday-noon", "maintenance")
                .ForJob("cleanup", "maintenance")
                .WithCronSchedule("0 0 12 ? * MON-FRI", cron =&gt; cron
                    .InTimeZone(global::Quartz.TimeZones.FindById("Europe/Helsinki"))));

            return builder;
        }

        public static global::Quartz.IQuartzBuilder AddDeclaredJobsFromMyApp(this global::Quartz.IQuartzBuilder builder)
        {
            return AddDeclaredJobs(builder);
        }
    }
}</code></pre>
<ul>
<li>기본값은 왼쪽, 그래서 파일은 요청한 속성이 무엇인지 말한다.</li>
<li><code>AddDeclaredJobsFrom&lt;assembly&gt;()</code> (4.3)은 집합의 자신의 이름의 밑에 동일한 등록, 그러나 다른 집합의 등록이 눈에 보이는 그러나 묶는; <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1004-declaredjobsregistrationrenamed">QZ1004</a>를 보십시오.</li>
<li>파일은 일반 C # 8 (이름 스페이스, 파일 복사되지 않음)이므로 <code>LangVersion</code> 이전 컴파일에 그려진 프로젝트가 컴파일됩니다. 속성의 이름은 <code>init</code>-only이며, 한 가지를 설정 C # 9 : C # 8 프로젝트는 <code>[QuartzJob]</code> 및 <code>[CronTrigger("…")]</code>를 이름을 가진 인용 할 수 있습니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 파일을 읽기 위해 자신의 빌드 생성, 설정 <code>&lt;EmitCompilerGeneratedFiles&gt;true&lt;/EmitCompilerGeneratedFiles&gt;</code> 및 <code>obj/…/generated/Quartz.Analyzers/Quartz.Analyzers.DeclaredJobsGenerator/QuartzDeclaredJobs.g.cs</code>에서 볼.</p>
</blockquote>
<h2 id="what-quartzjob-says"><code>[QuartzJob]</code> 말한다</h2>
<table>
<thead>
<tr>
<th>속성</th>
<th>기본값</th>
<th>어떤 설정이</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td>클래스의 이름</td>
<td>작업 키의 이름</td>
</tr>
<tr>
<td><code>Group</code></td>
<td><code>DEFAULT</code></td>
<td>작업 키 그룹에</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>아무도</td>
<td>작업 세부 사항에 따라 수행 된 설명</td>
</tr>
<tr>
<td><code>Durable</code></td>
<td><code>false</code>, <code>true</code>를 강제로 일정을 선언하는 작업</td>
<td>가게에 있는 일들이 트리거가 없는 점에</td>
</tr>
<tr>
<td><code>RequestRecovery</code></td>
<td><code>false</code></td>
<td>하드 폐쇄에 의해 중단되는 실행는 복구에 재 실행됩니다.</td>
</tr>
<tr>
<td><code>Scheduler</code></td>
<td>모든 스케줄러</td>
<td>이 작업에 속한 한 스케줄러가 여러 가지 스케줄러를 볼 수 있습니다. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#one-scheduler-out-of-several">↗ 여러 번의 스케줄러</a></td>
</tr>
</tbody></table>
<p><code>Durable</code>은 일정없이 작업에 강제로, 트리거가 저장되지 않고 비 위험한 작업이 삭제되기 때문에. 그런 일을 하게 , 코드 또는 스케줄링 파일에서.</p>
<h2 id="what-crontrigger-says"><code>[CronTrigger]</code> 말한다</h2>
<p>일정당 한 번 작성; 3 개의 작업을 3 개의 트리거를 가져옵니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>기본값</th>
<th>어떤 설정이</th>
</tr>
</thead>
<tbody><tr>
<td>constructor 인수</td>
<td>—</td>
<td>Quartz의 6 또는 7 필드 형태로 cron 표현 <a href="#/quartz-4.x/cron-expressions">↗ Cron 표현식 레퍼런스</a></td>
</tr>
<tr>
<td><code>Name</code></td>
<td>작업의 이름을 설명, 그 다음 <code>-2</code>, <code>-3</code> ....</td>
<td>트리거 키의 이름</td>
</tr>
<tr>
<td><code>Group</code></td>
<td>작업의 그룹</td>
<td>트리거 키 그룹</td>
</tr>
<tr>
<td><code>TimeZone</code></td>
<td>스케줄러의 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">DefaultTimeZone</a>, 다른 지역 영역</td>
<td>영역 일정은 id <code>TimeZones.FindById</code>이 해결한 경우, 읽습니다. - IANA 또는 Windows</td>
</tr>
<tr>
<td><code>MisfireInstruction</code></td>
<td>스케줄러의 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">기본값</a></td>
<td>트리거가 놓은 발포에 대해 무엇을 의미합니까; 서면, <code>SmartPolicy</code> 포함, 그것은 명시되어 있습니다</td>
</tr>
<tr>
<td><code>MisfireThreshold</code> (4.6)</td>
<td>저장소의 설명.</td>
<td>어떻게 늦게도 실행을 겪을 수 있습니다, invariant <code>TimeSpan</code> 문자열로 - <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">트리거의 자신의 불 임계값</a>을 볼</td>
</tr>
<tr>
<td><code>Priority</code></td>
<td><code>5</code></td>
<td>두 개의 트리거가 같은 순간을 원할 때 승리하고 한 노동자는 무료입니다.</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>아무도</td>
<td>트리거에 수행 된 설명</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>아무도</td>
<td>실행 그룹에 대한 회계 계산 <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></td>
</tr>
<tr>
<td><code>ConfigurationKey</code> (4.3)</td>
<td>아무도</td>
<td>value가 표현을 대체하는 구성키 — <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">구성에서 일정</a>을 참조</td>
</tr>
</tbody></table>
<p>첫 번째 일정은 일 후, 단일 손 - 웜 트리거가 될 것입니다. 나중에는 계산합니다: <code>cleanup</code>, <code>cleanup-2</code>, <code>cleanup-3</code>. <code>Name</code>는 나머지를 재수치하지 않고 자체의 배속을 얻었다. <code>[CronTrigger]</code> 및 <code>[SimpleTrigger]</code> 카운트는 함께, 그들이 쓴 순서.</p>
<h2 id="what-simpletrigger-says"><code>[SimpleTrigger]</code> 말한다</h2>
<p><code>[SimpleTrigger]</code> (4.3)는 고정 간격입니다: 시작 시간 없이 간단한 트리거. 어떤 <code>[CronTrigger]</code>외 일정 당 1개를, 쓰십시오: <a href="#/quartz-4.x/tutorial/simpletriggers">↗ 단순 트리거</a></p>
<pre data-lang="csharp"><code>// Fires as the scheduler starts, then every ten minutes. Jobs:Inbox:Interval, when it is set, replaces
// the ten minutes; the warm-up polls four times, five seconds apart, and stops.
[QuartzJob(Name = "poll-inbox")]
[SimpleTrigger("00:10:00", ConfigurationKey = "Jobs:Inbox:Interval")]
[SimpleTrigger("00:00:05", Name = "poll-inbox-warm-up", RepeatCount = 3)]
public sealed class PollInboxJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<table>
<thead>
<tr>
<th>속성</th>
<th>기본값</th>
<th>어떤 설정이</th>
</tr>
</thead>
<tbody><tr>
<td>constructor 인수</td>
<td>—</td>
<td>invariant <code>TimeSpan</code> 문자열로 간격: <code>"00:10:00"</code>는 10 분, <code>"1.00:00:00"</code> 하루입니다</td>
</tr>
<tr>
<td><code>RepeatCount</code></td>
<td><code>-1</code>, 영원히</td>
<td>몇 번 반복 후 첫 번째 실행</td>
</tr>
<tr>
<td><code>Name</code></td>
<td>작업의 이름을 설명, 그 다음 <code>-2</code>, <code>-3</code> ....</td>
<td>트리거 키의 이름</td>
</tr>
<tr>
<td><code>Group</code></td>
<td>작업의 그룹</td>
<td>트리거 키 그룹</td>
</tr>
<tr>
<td><code>MisfireInstruction</code></td>
<td>스케줄러의 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">기본값</a></td>
<td><code>SimpleTriggerMisfireInstruction</code>: 트리거가 놓은 것을 피하는 것에 대해 무엇을 의미합니까; 쓰여진 <code>SmartPolicy</code>는, 그것은 명시됩니다</td>
</tr>
<tr>
<td><code>MisfireThreshold</code> (4.6)</td>
<td>저장소의 설명.</td>
<td>어떻게 늦게 그것은 실행을 앞뒤로, invariant <code>TimeSpan</code> 문자열로</td>
</tr>
<tr>
<td><code>MeasureIntervalFromCompletion</code> (4.7)</td>
<td><code>false</code>, 고정 속도</td>
<td><code>true</code>은 이전 완료 후 간격을 실행합니다. - 완료에서 측정을 참조하십시오. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
</tr>
<tr>
<td><code>Priority</code></td>
<td><code>5</code></td>
<td>두 개의 트리거가 같은 순간을 원할 때 승리하고 한 노동자는 무료입니다.</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>아무도</td>
<td>트리거에 수행 된 설명</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>아무도</td>
<td>실행 그룹에 대한 회계 계산 <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></td>
</tr>
<tr>
<td><code>ConfigurationKey</code></td>
<td>아무도</td>
<td>설정 키는 값이 간격을 대체합니다. — <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">구성에서 일정</a>을 참조하십시오.</td>
</tr>
</tbody></table>
<ul>
<li>일정가 시작된대로 실행가 발생했습니다. <code>StartAt</code>가 없는 <code>AddTrigger&lt;T&gt;</code>처럼 트리거가 스케줄러가 내장될 때 시작됩니다. <code>RepeatCount = 0</code>는 1개의 실행가 됩니다.</li>
<li>간격은 빌드할 때 해석하여 틱 단위로 등록하므로 런타임에 다시 해석하지 않습니다. 양수인 <code>TimeSpan</code>이 아니거나 <code>RepeatCount</code>가 <code>-1</code>보다 작으면 <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0005-invalidsimpletriggerschedule"><code>QZ0005</code></a>가 발생합니다. <code>MisfireThreshold</code>가 밀리초 단위의 양수인 <code>TimeSpan</code>이 아니면 <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0008-invalidmisfirethreshold"><code>QZ0008</code></a>이 발생합니다.</li>
</ul>
<h2 id="a-schedule-from-configuration">구성에서 일정</h2>
<p><code>ConfigurationKey</code> (4.3)는 표현을 읽거나 <code>[SimpleTrigger]</code>의 간격은 스케줄러가 내장 된 컨테이너 <code>IConfiguration</code>에서 간격을 나타냅니다. 생성자의 값은 미끄러운 것입니다.</p>
<pre data-lang="csharp"><code>// Jobs:Report:Cron in appsettings.json, or Jobs__Report__Cron in the environment, replaces the
// expression. Without it, the report runs at 06:00.
[QuartzJob(Name = "report")]
[CronTrigger("0 0 6 * * ?", ConfigurationKey = "Jobs:Report:Cron")]
public sealed class DailyReportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<pre data-lang="json"><code>{
  "Jobs": {
    "Report": {
      "Cron": "0 30 5 * * ?"
    }
  }
}</code></pre>
<table>
<thead>
<tr>
<th>키</th>
<th>일정</th>
</tr>
</thead>
<tbody><tr>
<td>설정</td>
<td>구성 된 값</td>
</tr>
<tr>
<td>설정되지 않습니다, 또는 <code>IConfiguration</code> 등록하지 않습니다.</td>
<td>속성의 표현 또는 간격</td>
</tr>
<tr>
<td><code>-</code> (4.7)로 설정</td>
<td>아무도: 트리거는 예정되지 않으며, 그것의 열쇠의 밑에 저장소 파악을 복사는 시작에 unscheduled</td>
</tr>
<tr>
<td>parser가 거부하는 값으로 설정, 빈 포함</td>
<td>아무도: 스케줄러가 <code>FormatException</code>을 던지므로 호스트가 시작되지 않습니다.</td>
</tr>
</tbody></table>
<ul>
<li>구성 된 간격은 속성의 다음과 같이 invariant <code>TimeSpan</code> 문자열입니다. <code>"00:05:00"</code>. 파싱하지 않는 한, 또는 긍정적이지 않습니다, <code>FormatException</code>를 키로 묶습니다.</li>
<li>속성의 자신의 값은 여전히 요구되고 여전히 <code>QZ0001</code> 또는 <code>QZ0005</code>에 의해 체크됩니다.</li>
<li>설정된 값은 런타임에서만 확인되며, 스케줄러가 내장될 때만 확인됩니다.</li>
<li>표현이나 간격만 구성에서 나옵니다. <code>Name</code>, <code>TimeZone</code>, <code>RepeatCount</code>, 나머지는 속성을 유지합니다.</li>
<li>생성된 등록은 <code>IConfiguration</code>의 키와 같은 검색을 읽으며, 손으로 쓰기를 읽으며 <code>AddConfiguredTrigger</code>의 값을 읽습니다. 아무것도 반영되지 않습니다, 그래서 그것은 트리밍 - 및 AOT - 안전.</li>
<li><code>Microsoft.Extensions.Configuration.Abstractions</code>을 참조하지 않는 어셈블리는 키를 읽을 수 없습니다 : <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1005-configurationkeywithoutconfiguration">QZ1005</a>.</li>
</ul>
<h3 id="switching-one-trigger-off">한 트리거를 꺼냅니다</h3>
<p>4.7에서 <code>-</code>의 구성 값은 트리거를 꺼냅니다. 봄의 <code>CRON_DISABLED</code>는 다음과 같습니다.</p>
<pre data-lang="json"><code>{
  "Jobs": {
    "Report": {
      "Cron": "-"
    }
  }
}</code></pre>
<ul>
<li>트리거는 예정되지 않습니다. 중요한 점에서 영구 저장소을 복사하면 시작될 수 없습니다.</li>
<li>각 스위블 오프 트리거는 시작시 <code>4032</code> (정보)를 한 번 로그로 기록합니다.</li>
<li>비 내구성 작업은 항상 마지막 트리거로 삭제됩니다. 모든 트리거가 꺼지지 않는 한.</li>
<li><code>-</code> 자체만, 주변 공간은 <code>--</code> 또는 <code>-00:10:00</code>가 파서가 거부하는 값입니다.</li>
<li><code>Quartz:Schedule</code> 섹션은 동일한 맞춤법이 필요합니다. <a href="#/quartz-4.x/configuration/json#switching-a-trigger-off">↗ 트리거를 차단하는 것</a></li>
</ul>
<p>속성을 제거하거나 트리거를 가로 지르거나 그룹이 소유하지 않는 영구 저장소에서 아무것도 삭제합니다. 코드를 더 이상 선언하지 않는 제거하십시오. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares">↗ 코드가 더 이상 선언되지 않은 것을 제거</a></p>
<h2 id="one-scheduler-out-of-several">여러 번의 스케줄러</h2>
<p><code>AddDeclaredJobs()</code>는 빌더에 등록합니다. 지정된 스케줄러를 지정하려면, 거기에 전화하십시오; 속성이 필요하지 않습니다. <a href="#/quartz-4.x/multi-tenancy">↗ 멀티테넌시</a></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("reporting", q =&gt; q.AddDeclaredJobs());</code></pre>
<p>한 집합이 여러 스케줄러에 대해 작업을 선언하면, 작업에 <code>Scheduler</code>을 설정합니다. 생성 된 등록은 빌더의 이름에 체크에 싸여 있습니다.</p>
<pre data-lang="csharp"><code>[QuartzJob(Name = "nightly-report", Scheduler = "reporting")]
[CronTrigger("0 0 6 * * ?")]
public sealed class ReportJob : IJob { /* … */ }</code></pre>
<pre data-lang="csharp"><code>// generated
if (builder.SchedulerName == "reporting")
{
    builder.AddJob&lt;global::MyApp.ReportJob&gt;(job =&gt; job.WithIdentity("nightly-report"));
    // …
}</code></pre>
<ul>
<li>스케줄러를 묶는 작업은 다른 모든 사람이 건너 뛰고, 이름이 빈 문자열이다는 것을 명명한 스케줄러를 포함하여 건너 뛰고 있습니다.</li>
<li>어떤 일이 모든 빌더 <code>AddDeclaredJobs()</code>에 등록되어 있지 않습니다.</li>
</ul>
<h2 id="the-compiler-checks-the-cron">컴파일러가 cron을 확인합니다</h2>
<p><code>[CronTrigger]</code>의 표현은 실행 시간 파서가 빌드 시간에 읽습니다. 그래서 파서가 빌드 오류가 아니라 호스트 시작에 예외가 아닙니다.</p>
<pre data-lang="csharp"><code>// error QZ0001: '0 0 12 * *' is not a valid cron expression: ... has 5 fields, but 6 or 7 are
// required: seconds, minutes, hours, day-of-month, month, day-of-week, and optionally year.
[QuartzJob]
[CronTrigger("0 0 12 * *")]
public sealed class CleanupJob : IJob { /* … */ }</code></pre>
<ul>
<li>속성에 한 번보고됩니다. 생성 된 파일은 동일한 리터럴을 운반하지만 생성 된 코드는 분석되지 않습니다.</li>
<li>읽힌 표현, <code>[CronTrigger(null!)]</code> 또는 <code>[CronTrigger("")]</code>는 동일한 방법을보고, 발전기는 그것을 위해 일정을 작성하지 않습니다.</li>
<li><code>H</code>은 <code>WithCronSchedule</code>로 구성되어 있으므로 트리거의 키에 대한 <code>H</code>을 해결합니다.</li>
</ul>
<p><code>[SimpleTrigger]</code>의 간격과 <code>RepeatCount</code>는 <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0005-invalidsimpletriggerschedule">QZ0005</a>에 의해 동일한 방법을 검사하고, 계획은 그것 보고는 생성되지 않습니다.</p>
<p><a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a>는 분석가 검사를 수행하는 데있어.</p>
<h2 id="what-the-generator-reports">어떤 발전기 보고서</h2>
<p>4개의 빌드 오류, 각 작업 또는 일정에 대해 다른 것은 선언되지 않고 사용하지 않고, 이름에 대한 한 메모. <code>DisableQuartzAnalyzers</code>는 발전기를 제거하고이 진단을 사용하여; 창을 보거나, 그것을 끄십시오. <a href="#/quartz-4.x/tutorial/compile-time-checks#changing-a-severity-or-turning-it-off">↗ 창의력, 또는 그것을 꺼</a></p>
<h3 id="qz1001-declaredjobtypenotschedulable">QZ1001 DeclaredJobTypeNotSchedulable</h3>
<p><code>AddJob&lt;T&gt;</code> 타입 <code>[QuartzJob]</code>을 보고하면 <code>IJob</code>을 구현하지 못하는 것은 추상적이지 않거나, 일반적이거나, 집합에서 다른 <code>file</code>로 이름을 지정할 수 없습니다. (<code>private</code> 배열 클래스 또는 <code>file</code>-local one). <code>IJob&lt;TInput&gt;</code> 구현자는 벌금; <code>IJob</code>입니다.</p>
<p>type을 <strong>수정</strong>하여 할당하거나 속성을 제거하십시오.</p>
<h3 id="qz1002-duplicatedeclaredidentity">QZ1002 DuplicateDeclaredIdentity</h3>
<p>작업 키나 트리거 키가 같은 두 선언을 보고합니다. 키는 식별자이므로 두 번째 등록이 첫 번째 등록을 대체합니다. 키는 스케줄러 안에서 비교합니다. 따라서 <code>Scheduler</code> 이름이 다른 두 작업은 키가 같아도 충돌하지 않습니다.</p>
<p><code>Name</code> 또는 <code>Group</code>를 소유하는 것을 돕는 것에 의해 <strong>수정</strong>.</p>
<h3 id="qz1003-crontriggerwithoutquartzjob">QZ1003 CronTriggerWithoutQuartzJob</h3>
<p><code>[CronTrigger]</code> 또는 <code>[SimpleTrigger]</code> 클래스에 <code>[QuartzJob]</code>, 클래스 당 한 번. 일정은 <code>[QuartzJob]</code> 선언의 일부로 읽습니다, 그래서 자신의에 침묵적으로 아무것도 등록 할 것입니다.</p>
<p><code>[QuartzJob]</code>을 클래스에 추가하여 <strong>수정</strong>합니다.</p>
<h3 id="qz1004-declaredjobsregistrationrenamed">QZ1004 DeclaredJobsRegistrationRenamed</h3>
<p>정보 (4.3 이전의 경고)로보고, 등록이 이름을 짓는 집합. 작업이 <code>InternalsVisibleTo</code>을 다른 사람에게 부여하는 집합이되면 생성 된 <code>QuartzDeclaredJobs</code> 클래스는 두 번째 범위에 있습니다. <code>AddDeclaredJobs()</code>는 주변이 될 것이며, 클래스를 naming은 너무 될 것입니다. 따라서 두 번째 어셈블리의 등록은 집합 후 명명됩니다 : <code>MyApp.Worker</code> 그것은 <code>QuartzDeclaredJobs_MyApp_Worker.AddDeclaredJobsFromMyApp_Worker()</code>입니다. 식별자는 <code>_</code>이 될 수 없으며, 숫자로 시작하는 이름은 <code>_</code>을 이끌어 낼 수 없습니다.</p>
<p><code>AddDeclaredJobs()</code> 어셈블리는 여전히 다른 어셈블리의 작업을 의미합니다. 참고, 어셈블리의 첫 번째 <code>[QuartzJob]</code>에, 이렇게 말한다 :</p>
<pre data-lang="text"><code>info QZ1004: AddDeclaredJobs() in this assembly resolves to 'MyApp.Jobs''s declared jobs, which are
visible through InternalsVisibleTo; call AddDeclaredJobsFromMyApp_Worker() for this assembly's own</code></pre>
<p>4.3에서 모든 등록은 어셈블리가 끝난 후 이름을 따서 명명 된 방법이 있으므로 선언 된 작업의 각 세트는 바인딩 된 철자가 있습니다.</p>
<table>
<thead>
<tr>
<th>애플리케이션에 눈에 띄는</th>
<th>호출</th>
</tr>
</thead>
<tbody><tr>
<td>그것의 자신의 등록 만</td>
<td><code>AddDeclaredJobs()</code>, 또는 <code>AddDeclaredJobsFrom&lt;App&gt;()</code></td>
</tr>
<tr>
<td>자체와 하나의 라이브러리</td>
<td><code>AddDeclaredJobsFrom&lt;App&gt;()</code> 자체; <code>AddDeclaredJobs()</code> 또는 <code>AddDeclaredJobsFrom&lt;Library&gt;()</code> 라이브러리의</td>
</tr>
<tr>
<td>두 개의 라이브러리</td>
<td><code>AddDeclaredJobsFrom&lt;Library&gt;()</code>을 각각 설명합니다. <code>AddDeclaredJobs()</code>는 주변입니다.</td>
</tr>
</tbody></table>
<p><strong>수정</strong> : 아무것도 깨어있다. 1명 이상의 등록이 눈에 띄는 경우, 집합명에 따라 각각 호출합니다. 주의는 전화가 말하는 것을 보고있다; <code>dotnet_diagnostic.QZ1004.severity = none</code>는 그것을 숨깁니다. 어셈블리 <code>InternalsVisibleTo</code> 이름은 다른 등록을보고 <code>QuartzDeclaredJobs.AddDeclaredJobs()</code>을 유지합니다.</p>
<h3 id="qz1005-configurationkeywithoutconfiguration">QZ1005 ConfigurationKeyWithoutConfiguration</h3>
<p><code>Microsoft.Extensions.Configuration.Abstractions</code>를 참조하지 않는 어셈블리에서 <code>ConfigurationKey</code> <code>[CronTrigger]</code> 또는 <code>[SimpleTrigger]</code>를보고합니다. 생성 된 등록은 <code>IConfiguration</code>를 통해 키를 읽습니다. 따라서 유형없이 키가 읽을 수 없으며 일정은 속성이 될 것입니다.</p>
<p>패키지를 참조하여 <strong>수정</strong> (Quartz 패키지는 자산이 제외되지 않는 한, 그것을 가져옵니다), 또는 <code>ConfigurationKey</code>를 제거하여.</p>
<h2 id="what-an-attribute-does-not-say">어떤 속성이 말할 수 없습니다</h2>
<p><code>AddDeclaredJobs()</code>에 등록한 것과 같이 씁니다:</p>
<ul>
<li><strong>시작 또는 종료 시간, 달력, 작업 데이터, 선호 노드.</strong> <code>AddTrigger&lt;T&gt;</code> 사용. 재시험 정책은 클래스에 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">[RetryPolicy]</a>입니다. 선언 된 작업을 더 트리거를 제공하기 위해 <code>ForJob</code>를 키로 사용하여 선언 된 속성을 사용합니다.</li>
<li>달력 간격, 일일간간간간격 또는 재발견 일정. Cron과 고정 간격은 빌더가없는 속성을 수행 할 수 있습니다 일정입니다.</li>
<li>구성에서 표현이나 간격이 나지 않습니다. <code>ConfigurationKey</code>은 혼자서 교체합니다. 전체 일정을 스케줄링 파일이나 <code>Quartz:Schedule</code> 섹션에서 배포 변경하십시오. <a href="#/quartz-4.x/configuration/json">↗ JSON 설정</a></li>
<li><strong>다른 집합에서 일.</strong> <code>AddDeclaredJobs()</code>은 조립 당 생성되며 조립 작업에 등록하고 <code>internal</code>입니다. <code>InternalsVisibleTo</code>없이, 애플리케이션은 라이브러리의 생성 방법을 볼 수 없습니다, 그래서 라이브러리는 자신의 등록 통화를 노출, 또는 애플리케이션은 하나 작성. <code>InternalsVisibleTo</code>로, 애플리케이션은 라이브러리 <code>AddDeclaredJobsFrom&lt;Library&gt;()</code>를 호출; <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1004-declaredjobsregistrationrenamed">QZ1004</a> 테이블을 가지고.</li>
</ul>
<h2 id="related">관련 설명</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a> — 분석가 보고서, <code>QZ0001</code> 및 <code>QZ0005</code>를 진단하는 5가지 진단</li>
<li><a href="#/quartz-4.x/tutorial/crontriggers">Cron Triggers</a>와 <a href="#/quartz-4.x/cron-expressions">Cron Expressions</a> — <code>[CronTrigger]</code>의 표현은 다음과 같이 말할 수 있습니다.</li>
<li>간단한 트리거를 설명합니다. 트리거 <code>[SimpleTrigger]</code>은 선언합니다. <a href="#/quartz-4.x/tutorial/simpletriggers">↗ 단순 트리거</a></li>
<li>Quartz 사용 — 등록은 생성된 파일이 용어로 작성됩니다. <a href="#/quartz-4.x/tutorial/using-quartz">↗ Quartz 사용하기</a></li>
</ul>
`,
  en: `<blockquote>
<p>Applies to Quartz 4.2 and later.</p>
</blockquote>
<p><code>[QuartzJob]</code> declares a job on its class; <code>[CronTrigger]</code> and <code>[SimpleTrigger]</code> (4.3) declare its
schedules. The source generator inside <code>Quartz.nupkg</code> writes the registration: the same <code>AddJob&lt;T&gt;</code> and
<code>AddTrigger&lt;T&gt;</code> calls you would have written, in a file you can open and read.</p>
<p>Nothing is read at run time: no scanning, no <code>Type.GetType</code>, no reflection. The compiler reads the
attributes and the scheduler gets ordinary C#, so a declared job is as trimmable and native-AOT clean as a
hand-written registration. The repository's trimming canary declares one of its jobs this way to keep it
so.</p>
<h2 id="declaring-a-job">Declaring a job</h2>
<pre data-lang="csharp"><code>[QuartzJob(Name = "cleanup", Group = "maintenance", Description = "removes rows nobody reads")]
[CronTrigger("0 0 0/6 * * ?")]
[CronTrigger("0 0 12 ? * MON-FRI", Name = "cleanup-weekday-noon", TimeZone = "Europe/Helsinki")]
public sealed class CleanupJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<h2 id="registering-what-was-declared">Registering what was declared</h2>
<p><code>AddDeclaredJobs()</code> adds every job the <em>current assembly</em> declares. It is an ordinary registration call,
so write anything the attributes cannot say beside it:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // Every job in this assembly that carries [QuartzJob], with the schedules it declares.
    q.AddDeclaredJobs();

    // Anything an attribute cannot say is still written here, beside it.
    q.AddTrigger&lt;CleanupJob&gt;(trigger =&gt; trigger
        .WithIdentity("cleanup-on-start")
        .ForJob("cleanup", "maintenance")
        .StartNow());
});

services.AddQuartzHostedService();</code></pre>
<p>The method exists once something in the assembly carries <code>[QuartzJob]</code>; a project that declares no job
gets no generated file and no method.</p>
<p>The generator writes one <code>internal</code> class per assembly, so nothing reaches the assembly's public
surface. Two assemblies that declare jobs each get their own; only <code>InternalsVisibleTo</code> puts both in
scope at once (see <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1004-declaredjobsregistrationrenamed"><code>QZ1004</code></a>). For the job above it writes:</p>
<pre data-lang="csharp"><code>// &lt;auto-generated/&gt;
#nullable enable

namespace Quartz
{
    internal static class QuartzDeclaredJobs
    {
        public static global::Quartz.IQuartzBuilder AddDeclaredJobs(this global::Quartz.IQuartzBuilder builder)
        {
            builder.AddJob&lt;global::MyApp.CleanupJob&gt;(job =&gt; job
                .WithIdentity("cleanup", "maintenance")
                .WithDescription("removes rows nobody reads"));

            builder.AddTrigger&lt;global::MyApp.CleanupJob&gt;(trigger =&gt; trigger
                .WithIdentity("cleanup", "maintenance")
                .ForJob("cleanup", "maintenance")
                .WithCronSchedule("0 0 0/6 * * ?"));

            builder.AddTrigger&lt;global::MyApp.CleanupJob&gt;(trigger =&gt; trigger
                .WithIdentity("cleanup-weekday-noon", "maintenance")
                .ForJob("cleanup", "maintenance")
                .WithCronSchedule("0 0 12 ? * MON-FRI", cron =&gt; cron
                    .InTimeZone(global::Quartz.TimeZones.FindById("Europe/Helsinki"))));

            return builder;
        }

        public static global::Quartz.IQuartzBuilder AddDeclaredJobsFromMyApp(this global::Quartz.IQuartzBuilder builder)
        {
            return AddDeclaredJobs(builder);
        }
    }
}</code></pre>
<ul>
<li>Defaults are left out, so the file says only what the attributes asked for.</li>
<li><code>AddDeclaredJobsFrom&lt;assembly&gt;()</code> (4.3) is the same registration under the assembly's own name, which
binds however many other assemblies' registrations are visible; see
<a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1004-declaredjobsregistrationrenamed"><code>QZ1004</code></a>.</li>
<li>The file is plain C# 8 (a block namespace, not file-scoped), so a project pinned to an older
<code>LangVersion</code> compiles it. The attributes' named properties are <code>init</code>-only, so <strong>setting one needs
C# 9</strong>: a C# 8 project can write <code>[QuartzJob]</code> and <code>[CronTrigger("…")]</code> with no named properties.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
To read the file your own build produced, set
<code>&lt;EmitCompilerGeneratedFiles&gt;true&lt;/EmitCompilerGeneratedFiles&gt;</code> and look in
<code>obj/…/generated/Quartz.Analyzers/Quartz.Analyzers.DeclaredJobsGenerator/QuartzDeclaredJobs.g.cs</code>.</p>
</blockquote>
<h2 id="what-quartzjob-says">What <code>[QuartzJob]</code> says</h2>
<table>
<thead>
<tr>
<th>Property</th>
<th>Default</th>
<th>What it sets</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td>the class's own name</td>
<td>the job key's name</td>
</tr>
<tr>
<td><code>Group</code></td>
<td><code>DEFAULT</code></td>
<td>the job key's group</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>none</td>
<td>the description carried on the job detail</td>
</tr>
<tr>
<td><code>Durable</code></td>
<td><code>false</code>, and forced <code>true</code> for a job that declares no schedule</td>
<td>whether the job stays in the store when no trigger points at it</td>
</tr>
<tr>
<td><code>RequestRecovery</code></td>
<td><code>false</code></td>
<td>whether a firing interrupted by a hard shutdown is re-fired on recovery</td>
</tr>
<tr>
<td><code>Scheduler</code></td>
<td>every scheduler</td>
<td>the one scheduler this job belongs to — see <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#one-scheduler-out-of-several">One scheduler out of several</a></td>
</tr>
</tbody></table>
<p><code>Durable</code> is forced on for a job with no schedule, because a non-durable job with no trigger is
deleted as soon as it is stored. Give such a job its trigger later, from code or a scheduling file.</p>
<h2 id="what-crontrigger-says">What <code>[CronTrigger]</code> says</h2>
<p>Write one per schedule; a job with three gets three triggers.</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Default</th>
<th>What it sets</th>
</tr>
</thead>
<tbody><tr>
<td>the constructor argument</td>
<td>—</td>
<td>the cron expression, in Quartz's <a href="#/quartz-4.x/cron-expressions">six- or seven-field form</a></td>
</tr>
<tr>
<td><code>Name</code></td>
<td>the job's name, then <code>-2</code>, <code>-3</code> …</td>
<td>the trigger key's name</td>
</tr>
<tr>
<td><code>Group</code></td>
<td>the job's group</td>
<td>the trigger key's group</td>
</tr>
<tr>
<td><code>TimeZone</code></td>
<td>the scheduler's <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone"><code>DefaultTimeZone</code></a>, else the local zone</td>
<td>the zone the schedule is read in, by the id <code>TimeZones.FindById</code> resolves — IANA or Windows</td>
</tr>
<tr>
<td><code>MisfireInstruction</code></td>
<td>the scheduler's <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">default</a></td>
<td>what the trigger does about a firing it missed; written, <code>SmartPolicy</code> included, it is stated</td>
</tr>
<tr>
<td><code>MisfireThreshold</code> (4.6)</td>
<td>the store's</td>
<td>how late it may fire before it misfires, as an invariant <code>TimeSpan</code> string — see <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">A trigger's own misfire threshold</a></td>
</tr>
<tr>
<td><code>Priority</code></td>
<td><code>5</code></td>
<td>who wins when two triggers want the same moment and one worker is free</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>none</td>
<td>the description carried on the trigger</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>none</td>
<td>the <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> the firing counts against</td>
</tr>
<tr>
<td><code>ConfigurationKey</code> (4.3)</td>
<td>none</td>
<td>a configuration key whose value replaces the expression — see <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">A schedule from configuration</a></td>
</tr>
</tbody></table>
<p>The first schedule is named after the job, as a single hand-written trigger would be. Later ones count
up: <code>cleanup</code>, <code>cleanup-2</code>, <code>cleanup-3</code>. A <code>Name</code> of its own overrides one without renumbering the rest.
<code>[CronTrigger]</code> and <code>[SimpleTrigger]</code> count together, in the order they are written.</p>
<h2 id="what-simpletrigger-says">What <code>[SimpleTrigger]</code> says</h2>
<p><code>[SimpleTrigger]</code> (4.3) is a fixed interval: a <a href="#/quartz-4.x/tutorial/simpletriggers">simple trigger</a> with no start time.
Write one per schedule, beside any <code>[CronTrigger]</code>:</p>
<pre data-lang="csharp"><code>// Fires as the scheduler starts, then every ten minutes. Jobs:Inbox:Interval, when it is set, replaces
// the ten minutes; the warm-up polls four times, five seconds apart, and stops.
[QuartzJob(Name = "poll-inbox")]
[SimpleTrigger("00:10:00", ConfigurationKey = "Jobs:Inbox:Interval")]
[SimpleTrigger("00:00:05", Name = "poll-inbox-warm-up", RepeatCount = 3)]
public sealed class PollInboxJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<table>
<thead>
<tr>
<th>Property</th>
<th>Default</th>
<th>What it sets</th>
</tr>
</thead>
<tbody><tr>
<td>the constructor argument</td>
<td>—</td>
<td>the interval, as an invariant <code>TimeSpan</code> string: <code>"00:10:00"</code> is ten minutes, <code>"1.00:00:00"</code> a day</td>
</tr>
<tr>
<td><code>RepeatCount</code></td>
<td><code>-1</code>, forever</td>
<td>how many times it repeats after the first firing</td>
</tr>
<tr>
<td><code>Name</code></td>
<td>the job's name, then <code>-2</code>, <code>-3</code> …</td>
<td>the trigger key's name</td>
</tr>
<tr>
<td><code>Group</code></td>
<td>the job's group</td>
<td>the trigger key's group</td>
</tr>
<tr>
<td><code>MisfireInstruction</code></td>
<td>the scheduler's <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">default</a></td>
<td>a <code>SimpleTriggerMisfireInstruction</code>: what the trigger does about a firing it missed; written, <code>SmartPolicy</code> included, it is stated</td>
</tr>
<tr>
<td><code>MisfireThreshold</code> (4.6)</td>
<td>the store's</td>
<td>how late it may fire before it misfires, as an invariant <code>TimeSpan</code> string</td>
</tr>
<tr>
<td><code>MeasureIntervalFromCompletion</code> (4.7)</td>
<td><code>false</code>, a fixed rate</td>
<td><code>true</code> starts each run an interval after the previous one completes — see <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">Measured from completion</a></td>
</tr>
<tr>
<td><code>Priority</code></td>
<td><code>5</code></td>
<td>who wins when two triggers want the same moment and one worker is free</td>
</tr>
<tr>
<td><code>Description</code></td>
<td>none</td>
<td>the description carried on the trigger</td>
</tr>
<tr>
<td><code>ExecutionGroup</code></td>
<td>none</td>
<td>the <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> the firing counts against</td>
</tr>
<tr>
<td><code>ConfigurationKey</code></td>
<td>none</td>
<td>a configuration key whose value replaces the interval — see <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">A schedule from configuration</a></td>
</tr>
</tbody></table>
<ul>
<li><strong>It fires as the scheduler starts.</strong> Like an <code>AddTrigger&lt;T&gt;</code> without <code>StartAt</code>, the trigger starts
when the scheduler is built. <code>RepeatCount = 0</code> is that one firing.</li>
<li>The interval is parsed at build time and written into the registration as ticks, so nothing parses it
at run time. One that is not a positive <code>TimeSpan</code>, and a <code>RepeatCount</code> below <code>-1</code>, are
<a href="#/quartz-4.x/tutorial/compile-time-checks#qz0005-invalidsimpletriggerschedule"><code>QZ0005</code></a>. A <code>MisfireThreshold</code> that is not
a positive <code>TimeSpan</code> in whole milliseconds is <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0008-invalidmisfirethreshold"><code>QZ0008</code></a>.</li>
</ul>
<h2 id="a-schedule-from-configuration">A schedule from configuration</h2>
<p><code>ConfigurationKey</code> (4.3) reads the expression, or on <code>[SimpleTrigger]</code> the interval, from the container's
<code>IConfiguration</code> as the scheduler is built. The constructor's value is the fallback:</p>
<pre data-lang="csharp"><code>// Jobs:Report:Cron in appsettings.json, or Jobs__Report__Cron in the environment, replaces the
// expression. Without it, the report runs at 06:00.
[QuartzJob(Name = "report")]
[CronTrigger("0 0 6 * * ?", ConfigurationKey = "Jobs:Report:Cron")]
public sealed class DailyReportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        return default;
    }
}</code></pre>
<pre data-lang="json"><code>{
  "Jobs": {
    "Report": {
      "Cron": "0 30 5 * * ?"
    }
  }
}</code></pre>
<table>
<thead>
<tr>
<th>Key</th>
<th>Schedule</th>
</tr>
</thead>
<tbody><tr>
<td>set</td>
<td>the configured value</td>
</tr>
<tr>
<td>not set, or no <code>IConfiguration</code> registered</td>
<td>the attribute's expression or interval</td>
</tr>
<tr>
<td>set to <code>-</code> (4.7)</td>
<td>none: the trigger is not scheduled, and a copy the store holds under its key is unscheduled at startup</td>
</tr>
<tr>
<td>set to a value the parser refuses, empty included</td>
<td>none: building the scheduler throws <code>FormatException</code>, so the host does not start</td>
</tr>
</tbody></table>
<ul>
<li>A configured interval is an invariant <code>TimeSpan</code> string, as the attribute's is: <code>"00:05:00"</code>. One that
does not parse, or is not positive, throws a <code>FormatException</code> naming the key.</li>
<li>The attribute's own value is still required and still checked, by <code>QZ0001</code> or <code>QZ0005</code>.</li>
<li>A configured value is checked only at run time, when the scheduler is built.</li>
<li>Only the expression or interval comes from configuration; <code>Name</code>, <code>TimeZone</code>, <code>RepeatCount</code> and the
rest stay the attribute's.</li>
<li>The generated registration reads the key with <code>IConfiguration</code>, the same lookup a hand-written one
makes, and hands the value to <code>AddConfiguredTrigger</code>. Nothing is reflected, so it stays trimming- and
AOT-safe.</li>
<li>An assembly that does not reference <code>Microsoft.Extensions.Configuration.Abstractions</code> cannot read the
key: <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1005-configurationkeywithoutconfiguration"><code>QZ1005</code></a>.</li>
</ul>
<h3 id="switching-one-trigger-off">Switching one trigger off</h3>
<p>From 4.7, a configured value of <code>-</code> switches the trigger off, as Spring's <code>CRON_DISABLED</code> does:</p>
<pre data-lang="json"><code>{
  "Jobs": {
    "Report": {
      "Cron": "-"
    }
  }
}</code></pre>
<ul>
<li>The trigger is not scheduled. A copy a persistent store holds under its key is unscheduled at startup.</li>
<li>Each switched-off trigger logs event <code>4032</code> (Information) once at startup, naming the key.</li>
<li>A non-durable job is deleted with its last trigger, as always. One whose every trigger is switched off
is not stored.</li>
<li>Only <code>-</code> itself, surrounding spaces aside: <code>--</code> or <code>-00:10:00</code> is a value the parser refuses.</li>
<li>The <a href="#/quartz-4.x/configuration/json#switching-a-trigger-off"><code>Quartz:Schedule</code> section</a> takes the same spelling.</li>
</ul>
<p>Removing an attribute, or renaming its trigger, deletes nothing from a persistent store unless the group is
owned: see <a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares">Removing what the code no longer declares</a>.</p>
<h2 id="one-scheduler-out-of-several">One scheduler out of several</h2>
<p><code>AddDeclaredJobs()</code> registers on the builder it is called on. To give a
<a href="#/quartz-4.x/multi-tenancy">named scheduler</a> its declared jobs, call it there; no attribute is needed:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("reporting", q =&gt; q.AddDeclaredJobs());</code></pre>
<p>When one assembly declares jobs for several schedulers, set <code>Scheduler</code> on the job. The generated
registration is wrapped in a check on the builder's name:</p>
<pre data-lang="csharp"><code>[QuartzJob(Name = "nightly-report", Scheduler = "reporting")]
[CronTrigger("0 0 6 * * ?")]
public sealed class ReportJob : IJob { /* … */ }</code></pre>
<pre data-lang="csharp"><code>// generated
if (builder.SchedulerName == "reporting")
{
    builder.AddJob&lt;global::MyApp.ReportJob&gt;(job =&gt; job.WithIdentity("nightly-report"));
    // …
}</code></pre>
<ul>
<li>A job naming a scheduler is skipped by every other one, including the unnamed scheduler, whose name is
the empty string.</li>
<li>A job naming none is registered on every builder <code>AddDeclaredJobs()</code> is called on.</li>
</ul>
<h2 id="the-compiler-checks-the-cron">The compiler checks the cron</h2>
<p>The expression on <code>[CronTrigger]</code> is read at build time by the run-time parser, so one that cannot parse
is a build error, not an exception at host start:</p>
<pre data-lang="csharp"><code>// error QZ0001: '0 0 12 * *' is not a valid cron expression: ... has 5 fields, but 6 or 7 are
// required: seconds, minutes, hours, day-of-month, month, day-of-week, and optionally year.
[QuartzJob]
[CronTrigger("0 0 12 * *")]
public sealed class CleanupJob : IJob { /* … */ }</code></pre>
<ul>
<li>It is reported once, on the attribute. The generated file carries the same literal, but generated
code is not analysed.</li>
<li>A missing expression, <code>[CronTrigger(null!)]</code> or <code>[CronTrigger("")]</code>, is reported the same way, and the
generator writes no schedule for it.</li>
<li><code>H</code> is accepted, because the schedule is built with <code>WithCronSchedule</code>, which resolves <code>H</code> against the
trigger's key.</li>
</ul>
<p><code>[SimpleTrigger]</code>'s interval and <code>RepeatCount</code> are checked the same way, by
<a href="#/quartz-4.x/tutorial/compile-time-checks#qz0005-invalidsimpletriggerschedule"><code>QZ0005</code></a>, and a schedule it reports is not
generated either.</p>
<p><a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a> has the rest of what the analyzer checks.</p>
<h2 id="what-the-generator-reports">What the generator reports</h2>
<p>Four build errors, each for a job or schedule that would otherwise be declared and never used, and one
note about a name. <code>DisableQuartzAnalyzers</code> removes the generator and these diagnostics with it; see
<a href="#/quartz-4.x/tutorial/compile-time-checks#changing-a-severity-or-turning-it-off">Changing a severity, or turning it off</a>.</p>
<h3 id="qz1001-declaredjobtypenotschedulable">QZ1001 DeclaredJobTypeNotSchedulable</h3>
<p><strong>Reports</strong> <code>[QuartzJob]</code> on a type <code>AddJob&lt;T&gt;</code> cannot take: one that does not implement <code>IJob</code>, is
abstract, is generic, or cannot be named from another file in the assembly (a <code>private</code> nested class, or
a <code>file</code>-local one). An <code>IJob&lt;TInput&gt;</code> implementer is fine; it is an <code>IJob</code>.</p>
<p><strong>Fix</strong> the type so it qualifies, or remove the attribute.</p>
<h3 id="qz1002-duplicatedeclaredidentity">QZ1002 DuplicateDeclaredIdentity</h3>
<p><strong>Reports</strong> two declarations that resolve to one job key or one trigger key. A key is an identity: the
second registration replaces the first. Keys are compared within a scheduler, so the same key on two jobs
naming different <code>Scheduler</code>s is two jobs, not a clash.</p>
<p><strong>Fix</strong> by giving one of them its own <code>Name</code> or <code>Group</code>.</p>
<h3 id="qz1003-crontriggerwithoutquartzjob">QZ1003 CronTriggerWithoutQuartzJob</h3>
<p><strong>Reports</strong> <code>[CronTrigger]</code> or <code>[SimpleTrigger]</code> on a class with no <code>[QuartzJob]</code>, once per class. The
schedule is read as part of the job <code>[QuartzJob]</code> declares, so on its own it would silently register
nothing.</p>
<p><strong>Fix</strong> by adding <code>[QuartzJob]</code> to the class.</p>
<h3 id="qz1004-declaredjobsregistrationrenamed">QZ1004 DeclaredJobsRegistrationRenamed</h3>
<p><strong>Reports</strong>, as information (a warning before 4.3), an assembly whose registration was renamed. When an
assembly that declares jobs grants <code>InternalsVisibleTo</code> to another that declares jobs, both generated
<code>QuartzDeclaredJobs</code> classes are in scope in the second. <code>AddDeclaredJobs()</code> there would be ambiguous,
and naming the class would be too. So the second assembly's registration is named after the assembly:
in <code>MyApp.Worker</code> it is <code>QuartzDeclaredJobs_MyApp_Worker.AddDeclaredJobsFromMyApp_Worker()</code>. Characters
an identifier cannot hold become <code>_</code>, and a name starting with a digit gets a leading <code>_</code>.</p>
<p><code>AddDeclaredJobs()</code> in that assembly still means the other assembly's jobs. The note, on the assembly's
first <code>[QuartzJob]</code>, says so:</p>
<pre data-lang="text"><code>info QZ1004: AddDeclaredJobs() in this assembly resolves to 'MyApp.Jobs''s declared jobs, which are
visible through InternalsVisibleTo; call AddDeclaredJobsFromMyApp_Worker() for this assembly's own</code></pre>
<p>From 4.3 every registration also has the method named after its assembly, so each set of declared jobs
has a spelling that binds:</p>
<table>
<thead>
<tr>
<th>Visible in the application</th>
<th>Call</th>
</tr>
</thead>
<tbody><tr>
<td>its own registration only</td>
<td><code>AddDeclaredJobs()</code>, or <code>AddDeclaredJobsFrom&lt;App&gt;()</code></td>
</tr>
<tr>
<td>its own and one library's</td>
<td><code>AddDeclaredJobsFrom&lt;App&gt;()</code> for its own; <code>AddDeclaredJobs()</code> or <code>AddDeclaredJobsFrom&lt;Library&gt;()</code> for the library's</td>
</tr>
<tr>
<td>two libraries'</td>
<td><code>AddDeclaredJobsFrom&lt;Library&gt;()</code> for each; <code>AddDeclaredJobs()</code> is ambiguous</td>
</tr>
</tbody></table>
<p><strong>Fix</strong>: nothing is broken. Where more than one registration is visible, call each by its assembly's
name. The note is reported whatever the calls say; <code>dotnet_diagnostic.QZ1004.severity = none</code> hides it.
An assembly no <code>InternalsVisibleTo</code> names sees no other registration and keeps
<code>QuartzDeclaredJobs.AddDeclaredJobs()</code>.</p>
<h3 id="qz1005-configurationkeywithoutconfiguration">QZ1005 ConfigurationKeyWithoutConfiguration</h3>
<p><strong>Reports</strong> a <code>[CronTrigger]</code> or <code>[SimpleTrigger]</code> with a <code>ConfigurationKey</code> in an assembly that does
not reference <code>Microsoft.Extensions.Configuration.Abstractions</code>. The generated registration reads the key
through <code>IConfiguration</code>, so without the type the key could never be read, and the schedule would
silently be the attribute's.</p>
<p><strong>Fix</strong> by referencing the package (the <code>Quartz</code> package brings it, unless its assets are excluded), or by
removing <code>ConfigurationKey</code>.</p>
<h2 id="what-an-attribute-does-not-say">What an attribute does not say</h2>
<p>Write these as registrations beside <code>AddDeclaredJobs()</code>:</p>
<ul>
<li><strong>A start or end time, a calendar, job data, a preferred node.</strong> Use <code>AddTrigger&lt;T&gt;</code>. A retry policy is
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default"><code>[RetryPolicy]</code></a> on the class.
To give a declared job more triggers, use <code>ForJob</code> with the key the attribute declared.</li>
<li><strong>A calendar-interval, daily-time-interval or recurrence schedule.</strong> Cron and a fixed interval are
the schedules an attribute can carry without becoming a builder.</li>
<li><strong>Anything but the expression or interval from configuration.</strong> <code>ConfigurationKey</code> replaces that
alone. Put a whole schedule a deployment changes in
<a href="#/quartz-4.x/configuration/json">a scheduling file or the <code>Quartz:Schedule</code> section</a>.</li>
<li><strong>Jobs from another assembly.</strong> <code>AddDeclaredJobs()</code> is generated per assembly, registers that
assembly's jobs, and is <code>internal</code>. Without <code>InternalsVisibleTo</code>, an application cannot see a
library's generated method, so the library exposes a registration call of its own, or the application
writes one. With <code>InternalsVisibleTo</code>, the application calls the library's
<code>AddDeclaredJobsFrom&lt;Library&gt;()</code>; <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#qz1004-declaredjobsregistrationrenamed"><code>QZ1004</code></a> has the table.</li>
</ul>
<h2 id="related">Related</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a> — the five diagnostics the analyzer reports, <code>QZ0001</code>
and <code>QZ0005</code> among them</li>
<li><a href="#/quartz-4.x/tutorial/crontriggers">Cron Triggers</a> and <a href="#/quartz-4.x/cron-expressions">Cron Expressions</a> — what the expression
on <code>[CronTrigger]</code> may say</li>
<li><a href="#/quartz-4.x/tutorial/simpletriggers">Simple Triggers</a> — the trigger <code>[SimpleTrigger]</code> declares</li>
<li><a href="#/quartz-4.x/tutorial/using-quartz">Using Quartz</a> — the registration calls the generated file is written in terms of</li>
</ul>
`
})
