// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/comparison", {
  ko: `<p>다섯 .NET 라이브러리 일정 배경 작업. 아래 모든 셀은 핀 버전의 이름 프로젝트 자체 문서 또는 소스에서 읽었으며 Quartz의 소스를 링크를 포함하지 않는 모든 셀을 읽었습니다. <code>Quartz.NET</code>가 더 비싼 대답이 그렇게 말하고있는 줄; <code>Quartz.NET</code>가 그 것을 수집하는 것보다 더 많은 비용이 든다. <a href="#/quartz-4.x/comparison#where-quartz-net-costs-more-than-it-is-worth">↗ Quartz.NET 비용이 더 많은 것</a></p>
<p>9월 29일, 그리고 19일 11월 2026일의 Wolverine 열로 읽으십시오. 세포가 더 이상 그것의 연결을 일치하지 않는 경우에, 연결은 맞습니다 — 문제점을 열으십시오. <a href="https://github.com/quartznet/quartznet/issues">↗ open an issue</a></p>
<ul>
<li><strong>"None"</strong>: 프로젝트의 문서에는 그러한 개념이 없으며 핀 버전의 소스는 아무도 없습니다. 당신은 일반적으로 코드를 직접 작성할 수 있습니다.</li>
<li><strong>"—"</strong>: 행은 그 라이브러리에 적용되지 않습니다.</li>
</ul>
<table>
<thead>
<tr>
<th>도서관</th>
<th>버전 읽기</th>
<th>Pinned at에</th>
</tr>
</thead>
<tbody><tr>
<td>Quartz.NET</td>
<td>4.7</td>
<td>이 저장소</td>
</tr>
<tr>
<td>Hangfire</td>
<td>1.8.25</td>
<td><a href="https://github.com/HangfireIO/Hangfire/tree/v1.8.25">v1.8.25 태그</a></td>
</tr>
<tr>
<td>TickerQ</td>
<td>10.4.0</td>
<td><code>c6ed1e7d</code>을 10.4.0 패키지 <code>SourceLink</code>에 의해 이름을 붙인다. <code>v10.4.0</code> 태그가 없습니다. <a href="https://github.com/Arcenox-co/TickerQ/tree/c6ed1e7daa90ab3f4c65b40319a153126a910093">↗ commit c6ed1e7d</a></td>
</tr>
<tr>
<td>Wolverine</td>
<td>6.64.2</td>
<td><code>V6.64.2</code> 태그 <a href="https://github.com/JasperFx/wolverine/tree/V6.64.2">↗ 태그 V6.64.2</a></td>
</tr>
<tr>
<td>Coravel</td>
<td>6.0.2</td>
<td><code>88ea3e89</code>을 커밋하고 6.0.2 nuspec에 의해 이름을 붙인다. 마지막 태그는 <code>4.0.3</code>입니다. <a href="https://github.com/jamesmh/coravel/tree/88ea3e892cfa3ce3d50054c7b430f16457b4d919">↗ commit 88ea3e89</a></td>
</tr>
</tbody></table>
<h2 id="what-each-one-is">각 것이 무엇인지</h2>
<ul>
<li><strong>Quartz.NET</strong>은 스케줄러입니다. 트리거는 일정, 시간대, 불임 명령, 달력 및 우선 순위를 가진 저장 객체이며, 스케줄러는 한 번에 한 번 실행을 켜고 있지만 많은 노드가 실행됩니다.</li>
<li><strong>Hangfire</strong>는 배경 작업 프로세서 첫째: 튼튼한 상태 기계 (수동, 처리, 성공, 실패) 및 대시보드에 대 한 큐입니다. 재발견 작업은 cron 문자열로 호출합니다.</li>
<li><strong>TickerQ</strong>는 소스 생성 된 파견자입니다 : 방법의 속성, 등록을위한 Roslyn 발전기, 파견 경로에 대한 반사. 한 샷 틱 및 cron 틱거가 있습니다.</li>
<li>울버린은 6.34년부터 Cron을 가진 메시지 버스입니다. <code>opts.Schedules.ScheduleRecurring</code>은 버스의 납품, 내구성 및 재생을 사용하여 일정에 메시지를 게시합니다. 스케줄러가 아닙니다. <strong>Wolverine</strong> 커버가있는 <code>Quartz.NET</code>는 두 가지가 일정을 소유해야 합니다. <a href="#/quartz-4.x/how-tos/wolverine">↗ Wolverine과 Quartz.NET 함께 사용하기</a></li>
<li><strong>Coravel</strong>은 ASP.NET Core의 공정한 편익층입니다. 스케줄러, 큐, 캐시, 이벤트 디스패너, 메모리 모두, 하나의 작은 패키지로 구성되어 있습니다.</li>
</ul>
<h2 id="declaring-a-job">일을 선언합니다</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>작업의 단위</td>
<td><code>IJob</code> 또는 <code>IJob&lt;TInput&gt;</code> 또는 lambda를 구현하는 클래스 <a href="#/quartz-4.x/tutorial/delegate-jobs">↗ 대리자 작업</a></td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/calling-methods-in-background.html">메서드를 naming하는 표현 트리</a></td>
<td><code>[TickerFunction("name")]</code>과 메서드 <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/Base/TickerFunctionAttribute.cs">↗ [TickerFunction("name")] 의 메소드</a></td>
<td><a href="https://wolverinefx.net/guide/messaging/recurring.html">메시지 유형과 핸들러</a></td>
<td><a href="https://docs.coravel.net/Invocables/">IInvocable을 구현하는 클래스</a></td>
</tr>
<tr>
<td>Scheduling it</td>
<td><code>AddJob&lt;T&gt;</code> + <code>AddTrigger&lt;T&gt;</code>, <code>ScheduleJob&lt;TJob, TInput&gt;(input, delay)</code> 또는 <code>ScheduleJob(name, lambda, trigger)</code>; <a href="#/quartz-4.x/how-tos/one-off-job#a-stored-typed-job-run-now">TriggerJob(jobKey, input)</a>는 저장 한 것을 지금 실행</td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html"><code>BackgroundJob.Enqueue</code>, <code>.Schedule</code>, <code>RecurringJob.AddOrUpdate(id, …, cron)</code></a></td>
<td>함수 이름, <code>new TimeTickerEntity { Function = "send-welcome" }</code> 또는 <code>MapTicker&lt;T&gt;()</code> 이후 타입에 의해 <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/getting-started/quick-start.mdx">↗ by function name, new TimeTickerEntity { Function = "send-welcome" }</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessageCollection.cs"><code>opts.Schedules.ScheduleRecurring&lt;T&gt;("0 2 * * *")</code></a></td>
<td><a href="https://docs.coravel.net/Scheduler/"><code>scheduler.Schedule&lt;T&gt;().EveryTenMinutes()</code></a></td>
</tr>
<tr>
<td>이름 *</td>
<td><code>builder.AddQuartz()</code> + <code>builder.AddQuartzHostedService()</code></td>
<td><a href="https://docs.hangfire.io/en/latest/getting-started/aspnet-core-applications.html"><code>services.AddHangfire(…)</code> + <code>services.AddHangfireServer()</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/getting-started/quick-start.mdx"><code>builder.Services.AddTickerQ();</code> + <code>app.UseTickerQ();</code></a></td>
<td><a href="https://wolverinefx.net/guide/configuration.html">UseWolverine 내부에</a></td>
<td><a href="https://docs.coravel.net/Scheduler/"><code>services.AddScheduler()</code> + <code>app.Services.UseScheduler(…)</code></a></td>
</tr>
<tr>
<td>Compiler 체크</td>
<td>작업 유형; <code>IJob&lt;TInput&gt;</code>에 대 한 급여 유형; cron 리터럴 또는 <code>const</code> (<a href="#/quartz-4.x/tutorial/compile-time-checks">QZ0001</a>), 그리고 <code>*</code> 초가 실수로 각 초를 불 한 사람; <code>[JobTimeout]</code>, <code>[SimpleTrigger]</code>, <code>[RetryPolicy]</code> 또는 <code>MisfireThreshold</code> 인수 <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield">↗ QZ0007 WildcardSecondsField</a></td>
<td>메서드 호출; recurring id는 문자열입니다 <a href="https://docs.hangfire.io/en/latest/background-methods/calling-methods-in-background.html">↗ the method call</a></td>
<td>기능 이름, 서명 및 cron 리터럴 (<code>TQ003</code>) <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.SourceGenerator/Validation/DiagnosticDescriptors.cs">↗ function name, signature and cron literal ( TQ003 )</a></td>
<td>메시지 유형; 나쁜 cron는 등록 선에 던졌습니다. <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">↗ at the registration line</a></td>
<td>invocable 유형; cron는 가동 시간에 동위했습니다 <a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Cron/CronExpression.cs">↗ cron parsed at run time</a></td>
</tr>
<tr>
<td>일정이 사는 곳</td>
<td>작업 저장; 어떤 노드로 실행 시간에 변경, 또는 구성에서 시작, <code>-</code> 스위치 트리거 떨어져 <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">↗ 구성에서 일정</a> <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#switching-one-trigger-off">↗ 한 트리거를 꺼냅니다</a></td>
<td>저장을 설명합니다. 실행 시간에 변경. <a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">↗ the storage</a></td>
<td>지속적 공급자; 실행 시간 또는 대시보드에서 변경</td>
<td><code>UseWolverine</code>에서 코드,</td>
<td><code>UseScheduler</code>에서 코드, 설명합니다. 주장하지 않습니다. <a href="https://docs.coravel.net/Scheduler/">↗ code, at UseScheduler</a></td>
</tr>
</tbody></table>
<p>4.2 Quartz은 실행 시간에만 cron을 덮고, TickerQ의 발전기는 이 줄을 이겼습니다. 이제 분석가 <code>Quartz.nupkg</code> 내부는 cron 리터럴 또는 <code>const</code>를 실행 시간 파서로 파서로 파고 오류 (<a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a>)에 빌드를 실패하고 <code>[QuartzJob]</code> 및 <code>[CronTrigger]</code>는 소스 생성기를 등록하기 위해 클래스의 작업과 일정을 선언합니다. 실행 시간에 내장 된 표현은 여전히 실행 시간에 체크, <code>CronExpressionBuilder</code>와 "이 실행을하지 않는"수용자. <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">↗ 특성으로 작업 선언하기</a> <a href="#/quartz-4.x/cron-expressions#checking-an-expression">↗ 표현식 확인</a></p>
<p>Coravel은 캐비티 당 방법을 가지고 있습니다 : <code>EveryTenMinutes()</code>, <code>DailyAt(3, 0)</code>, <code>Weekday()</code>. Quartz은 아이디어 당 하나의 회원이 있고 일정 인라인을 작성합니다 : <code>t.WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(10)))</code>, <code>cron.AtTime(new TimeOnly(3, 0))</code>, <code>cron.OnWeekdays()</code>. <code>CronTriggers</code> 빌딩을 참조하십시오. <a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Interfaces/IScheduleInterval.cs">↗ a method per cadence</a> <a href="#/quartz-4.x/tutorial/crontriggers#building-crontriggers">↗ CronTrigger 만들기</a></p>
<h2 id="trigger-kinds-and-cron-grammar">트리거 종류와 Cron 문법</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>일정 종류</td>
<td>5: <a href="#/quartz-4.x/tutorial/crontriggers">cron</a>, 고정 속도 또는 고정 지연, 달력 간격, 일상 시간 간격, RFC 5545 재발 <a href="#/quartz-4.x/tutorial/simpletriggers">↗ 단순 트리거</a> <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a> <a href="#/quartz-4.x/tutorial/recurrencetrigger">↗ 반복 규칙 트리거</a></td>
<td>실행 및 용제, 지연, 재발, 오염; 유료 계층에 배치 <a href="https://docs.hangfire.io/en/latest/background-methods/index.html">↗ fire-and-forget, delayed, recurring, continuation</a></td>
<td><code>TimeTicker</code> (원샷)과 <code>CronTicker</code> (수수) <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/what-is-tickerq.mdx">↗ TimeTicker (원샷) 및 CronTicker (수동)</a></td>
<td><a href="https://wolverinefx.net/guide/messaging/recurring.html">예정된 설명과 cron에 재발견.</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">유창한 간격, 또는 cron</a></td>
</tr>
<tr>
<td>Cron 파서</td>
<td>Quartz의 자체</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Hangfire.Core.csproj">Cronos 0.11.1, Hangfire.Core로 내부화</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/TickerQ.Utilities.csproj">NCrontab 3.3.0</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">Cronos</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Cron/CronExpression.cs">손으로 작성합니다.</a></td>
</tr>
<tr>
<td>필드</td>
<td>6, 또는 7 년을 설명합니다. <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form">CronFormat.Unix</a>과 5. <a href="#/quartz-4.x/cron-expressions">↗ Cron 표현식 레퍼런스</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/RecurringJobEntity.cs">5, 또는 6을 주요 초로</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/scheduling/cron-ticker.mdx">6을 설명합니다. 5는 0 초로 확장됩니다.</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">5, 또는 6을 주요 초로</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">5 가지</a></td>
</tr>
<tr>
<td><code>* , - /</code>을 넘어</td>
<td><code>L</code>, <code>W</code>, <code>#</code>, <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution">H</a>의 감싸는 범위 <a href="#/quartz-4.x/cron-expressions#special-characters">↗ 특수 문자</a></td>
<td><code>L</code>, <code>W</code>, <code>#</code> (Cron즈) <a href="https://github.com/HangfireIO/Cronos">↗ L , W , # (Cronos)</a></td>
<td><a href="https://github.com/atifaziz/NCrontab">아무도</a></td>
<td><a href="https://github.com/HangfireIO/Cronos">Cronos 문법</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Cron/CronExpression.cs">아무도</a></td>
</tr>
<tr>
<td>Finest cadence</td>
<td>바닥이 없습니다. 초는 초를 의미합니다.</td>
<td><code>SchedulePollingInterval</code>, 15 s 기본적으로; 재발급 작업은 분 기반으로 문서화됩니다. <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJobServerOptions.cs">↗ SchedulePollingInterval , 15 s by default</a> <a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">↗ documented as minute-based</a></td>
<td><code>MinPollingInterval</code>, 1 s를 기본으로 <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">↗ MinPollingInterval , 1 s by default</a></td>
<td>1 s; 더 빨리 거절되고, 15 분의 밑에 간격은 타이머 대리인에 달립니다 <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">↗ 1 s; quicker is refused</a> <a href="https://wolverinefx.net/guide/messaging/recurring.html#short-cadences-timer-agents">↗ a gap under 15 minutes runs on a timer agent</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Scheduler.cs">유창한 간격을 위한 1 s; 분에서만 cron</a></td>
</tr>
<tr>
<td>한 번에 두 사이 동점</td>
<td>트리거에서 <code>Priority</code></td>
<td>2022년부터는 아무 것도; SQL 서버는 알파누크 순서에 있는 큐를 배수합니다 <a href="https://github.com/HangfireIO/Hangfire/issues/2109">↗ none (requested since 2022)</a> <a href="https://docs.hangfire.io/en/latest/background-processing/configuring-queues.html">↗ alphanumeric order</a></td>
<td>기능 당 <code>TickerTaskPriority</code>를 설명합니다: 파견 순서. <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/api-reference/attributes.mdx">↗ 기능 당 TickerTaskPriority: 파견 순서</a></td>
<td><a href="https://wolverinefx.net/guide/messaging/listeners.html">수신 엔드포인트 결정</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">아무도</a></td>
</tr>
</tbody></table>
<h2 id="a-firing-the-process-was-down-for">프로세스를 치르는 것은</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>관련 기사</td>
<td>트리거 당 불 명령 : 건너뛰기, 불 하나 캐치 업, 또는 모든 놓은 것; 그리고 당신이 선택하는 과거의 범위의 backfill <a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">↗ 실행 누락 처리 지침</a> <a href="#/quartz-4.x/how-tos/backfill">↗ 과거 일정 소급 실행</a></td>
<td><code>MisfireHandlingMode</code>: <code>Relaxed</code> (기본값, 일), <code>Strict</code> (가치한 발생 당 하나), <code>Ignorable</code> (none) <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/MisfireHandlingMode.cs">↗ MisfireHandlingMode : Relaxed (default, one job), Strict (one per missed occurrence), Ignorable (none)</a></td>
<td>none: 낙하물 청소는 오해한 줄을 늦게 실행합니다; <code>SkipStaleCronOccurrencesOnStartup()</code> 방울 stale 발생, 기본값로 떨어져 <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/TickerOptionsBuilder.cs">↗ SkipStaleCronOccurrencesOnStartup() drops stale occurrences, off by default</a></td>
<td>다시 채우지 마십시오. 예정된 물질 경로에 1 개의 사전 구식 발생 실행가 손실됩니다. 타이머 경로에 실패 창에서 발생하면 손실됩니다. <a href="https://wolverinefx.net/guide/messaging/recurring.html">↗ no back-fill; on the scheduled-message path the one pre-scheduled occurrence fires, the rest is lost</a> <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringTimerAgent.cs">↗ on the timer path, occurrences in a failover window are lost</a></td>
<td>아무것도; 진드기 캐치 업은 프로세스 시작에 시드, 그래서 그것은 재시작하지 않는 캘리브레이션 타이머를 다룹니다 <a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/HostedService/SchedulerHost.cs">↗ the tick catch-up is seeded at process start</a></td>
</tr>
<tr>
<td>Chosen per</td>
<td>트리거는 설정하면 자체의 misfire 임계값과 함께; 명령이 없는 트리거의 스케줄러 전체 기본값 <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a> <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">↗ 스케줄러의 기본 명령</a></td>
<td>재발급 일</td>
<td>—</td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="calendars-and-time-zones">캘린더 및 시간대</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>날짜에 불이 켜지지 않아야합니다.</td>
<td>6 캘린더를 설명합니다. <code>HolidayCalendar</code>, <code>CronCalendar</code>, <code>DailyCalendar</code>, <code>WeeklyCalendar</code>, <code>AnnualCalendar</code>, <code>MonthlyCalendar</code>.</td>
<td>아무도</td>
<td>아무도</td>
<td>아무도</td>
<td>아무도</td>
</tr>
<tr>
<td>시간대에</td>
<td>트리거 당, <code>InTimeZone</code>; 다른 스케줄러의 <code>DefaultTimeZone</code>, 기본적으로 기계-현렬 <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">↗ 스케줄러의 기본 시간대</a></td>
<td><code>RecurringJobOptions.TimeZone</code>, UTC를 기본으로 <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/RecurringJobOptions.cs">↗ RecurringJobOptions.TimeZone , UTC by default</a></td>
<td>기본적으로 1 <code>SchedulerTimeZone</code>, 기계 로컬 <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">↗ one SchedulerTimeZone , machine-local by default</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">일정 당 설명합니다. UTC by default.</a></td>
<td>일정 당 <code>.Zoned(TimeZoneInfo)</code>, 기본으로 UTC <a href="https://docs.coravel.net/Scheduler/">↗ .Zoned(TimeZoneInfo), 일정 당 UTC</a></td>
</tr>
</tbody></table>
<p>Elsewhere, "공기 휴일"은 작업에서 확인입니다.</p>
<h2 id="running-once-when-several-nodes-are-up">여러 노드가 올 때 한 번 실행</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>하나의 노드가 어떻게 이뤄지는지</td>
<td>작업이 실행되기 전에 트리거 취득에 대한 청구 : 행 잠금, 또는, 자체 옆에 실행 할 수 있는 작업, 행의 실행 시간에 비교 및 교환, 잠금 없음 (SQL Server에 <code>READ_COMMITTED_SNAPSHOT</code>과 라이브 4.7 피어; SQLite에 절대) <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">↗ 클러스터링</a> <a href="#/quartz-4.x/operations#lock-free-firing-rounds">↗ Lock-free 실행 라운드</a></td>
<td>recurring enqueue 주위에 분산 잠금; dequeue에 첫 번째 서버는 그것을 실행 <a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">↗ a distributed lock around the recurring enqueue</a></td>
<td>조건 <code>UPDATE</code>의 영향을 줄 수, 행 잠금 없음, <code>SKIP LOCKED</code> 또는 잠금 테이블; Redis에 Lua 스크립트 <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.EntityFrameworkCore/Infrastructure/BasePersistenceProvider.cs">↗ a conditional UPDATE 's affected-row count</a></td>
<td>예정된message 경로에 대한 클러스터 당 하나의 <code>SingularAgent</code>, 빠른 일정 당 한 타이머 에이전트, 그리고 deterministic deduplication id <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessageAgent.cs">↗ one SingularAgent per cluster for the scheduled-message path</a> <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringTimerAgentFamily.cs">↗ one timer agent per fast schedule</a></td>
<td>아무것도: 프로세스 로컬 <code>Timer</code>, 그래서 모든 인스턴스는 모든 일정을 실행</td>
</tr>
<tr>
<td>노드가 중간에 execution을 죽는다.</td>
<td>check-in 그것을 감지; 요청 복구 재 실행 작업 <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">↗ 복구에 대해 물어</a></td>
<td><code>ServerTimeout</code> 이후 제거 (5 분); 작업은 재조합 <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Server/ServerWatchdog.cs">↗ ServerTimeout (5 분); 작업이 재조합된 후 제거</a></td>
<td>fallback 스윕은 스털링으로 행을 갖는다. Redis는 죽은 노드 스크립트를 가지고 있다.</td>
<td>에이전트가 다른 노드로 이동하도록</td>
<td>—</td>
</tr>
<tr>
<td>Pinning 작업에서 하나의 노드로</td>
<td>트리거의 <code>PreferredNode</code>; 노드는 실행 그룹을 거부합니다. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></td>
<td><a href="https://docs.hangfire.io/en/latest/background-processing/configuring-queues.html">서버 당 queue 이름</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">NodeIdentifier</a> 이름 임대 홀더; 그것은 경로가 없습니다</td>
<td>에이전트의 할당</td>
<td>—</td>
</tr>
</tbody></table>
<p>Quartz 실행는 각 트리거를 한번에 인수하면 작업이 실행되기 전에 트리거의 행을 주장합니다. 한 번에 한 번에 실행하면 복구가 요구되지 않는 한, 적어도 한 번. 여기 라이브러리는 정확히 한 번 약속합니다. Hangfire의 모범 사례는 재입력 방법을 요청합니다. 그것은 retries이기 때문에, 그 throttling 페이지는 mutex가 하나의 작업의 동시 실행을 방지하지 않습니다. 작업이 너무 두 번째 실행이 무해하다 — 모범 사례. <a href="https://docs.hangfire.io/en/latest/best-practices.html">↗ best practices</a> <a href="https://docs.hangfire.io/en/latest/background-processing/throttling.html">↗ throttling page</a> <a href="#/best-practices#assume-the-job-will-run-more-than-once">↗ 작업이 한 번 이상 실행되도록</a></p>
<h2 id="concurrency-control">Concurrency 제어</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>전반적인 병렬</td>
<td><code>MaxConcurrency</code>, 10을 기본으로</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJobServerOptions.cs"><code>WorkerCount</code>, <code>min(ProcessorCount × 5, 20)</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx"><code>MaxConcurrency</code>, <code>Environment.ProcessorCount</code></a></td>
<td><a href="https://wolverinefx.net/guide/messaging/listeners.html">엔드포인트의 수신</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">문서화되지 않았습니다.</a></td>
</tr>
<tr>
<td>하나 개의 일을 설명하지 않습니다.</td>
<td><code>[DisallowConcurrentExecution]</code>: 저장소, 대기, 또는 per-trigger overlap 정책에 의해 시행된 영구 저장소와 함께 클러스터 전체: 건너뛰기, 버퍼 하나, 또는 이전 실행 취소; 또는 완료에서 측정된 간격 <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a> <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
<td><code>DisableConcurrentExecution(timeoutSeconds)</code>: 기다리는 분산 잠금, 다음 <code>DistributedLockTimeoutException</code>를 던집니다 <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/DisableConcurrentExecutionAttribute.cs">↗ DisableConcurrentExecution(timeoutSeconds) : a distributed lock that waits , then throws DistributedLockTimeoutException</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/Src/TickerFunctionConcurrencyGate.cs"><code>maxConcurrency</code> on <code>[TickerFunction]</code>, a per-process <code>SemaphoreSlim</code></a></td>
<td><a href="https://wolverinefx.net/guide/messaging/recurring.html#skipping-an-occurrence-while-the-previous-one-runs">SkipWhileRunning()</a>: Skip, 타이머 경로에, 각 발생을 파출 대신에</td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Mutex/InMemoryMutex.cs"><code>PreventOverlapping</code>, an in-memory mutex</a></td>
</tr>
<tr>
<td>작업의 범주를 씌우는</td>
<td>노드당 실행 그룹, 또는 각 노드 공유 저장소에 걸쳐; prefix에 의해 10ant 당 한 제한 <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a> <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">↗ Per-tenant limits</a></td>
<td><code>Hangfire.Throttling</code>, 비즈니스 계층; 최고의 노력, 수백 가지 작업에 대한 하나의 semaphore <a href="https://www.hangfire.io/ace/">↗ Hangfire.Throttling , Business tier</a> <a href="https://docs.hangfire.io/en/latest/background-processing/throttling.html">↗ best-effort, not for hundreds of jobs on one semaphore</a></td>
<td>함수당, 프로세스당에만</td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<p>Quartz은 노드의 한계를 무료로 계산합니다. "이 열렬한 8개의 스레드를 얻지만 많은 노드가 저장되어 있지 않지만 프로세스 당하지 않습니다.</p>
<h2 id="retries-and-failure">Retries와 실패</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>실패에 대한 재시동</td>
<td>트리거 <code>RetryPolicy</code> : <code>Fixed</code>, <code>Exponential</code>, <code>Explicit</code>; 선택 -; 또한 작업 유형 또는 스케줄러 기본으로 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a> <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">↗ 작업에 Declare를 설명하거나 기본값을 설정한다</a></td>
<td><code>AutomaticRetryAttribute</code> 과 모든 작업에 의해 기본적으로: 10 시도, <code>(attempt − 1)⁴ + 15 + rand(30) × attempt</code> 초 출발 <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/AutomaticRetryAttribute.cs">↗ default: 10개의 시도, (attempt − 1)4 + 15 + rand(30) × 시도 초에 의해 각 작업에 대한 automaticRetryAttribute</a></td>
<td>진드기에 대한 <code>Retries</code> 및 <code>RetryIntervals</code> (seconds) <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/error-handling.mdx">↗ ticker 당 Retries와 RetryIntervals (둘째로)</a></td>
<td>메시지의 재량 정책 및 죽은 LETTER 큐</td>
<td>아무도 설명합니다 : <code>OnError</code> 및 <code>ScheduledEventFailed</code> 방송. <a href="https://docs.coravel.net/Scheduler/">↗ none: OnError 및 ScheduledEventFailed 방송</a></td>
</tr>
<tr>
<td>무엇을 기다리고 있습니다.</td>
<td>작업 저장소: 트리거에 새로운 실행 시간, 어떤 노드에서 다시 시작을 생존하고 실행</td>
<td>저장을 설명합니다. 작업은 <code>Scheduled</code>에서 기다립니다.</td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/Src/TickerExecutionTaskHandler.cs">실행 중 <code>Task.Delay</code>로 대기하는 동안 워커 슬롯과 임대를 유지합니다. 프로세스가 종료되면 대기도 사라집니다.</a></td>
<td>메시지 저장소</td>
<td>—</td>
</tr>
<tr>
<td>Jitter</td>
<td><code>Exponential</code>에서 선택 설명합니다. 각 대기 × <code>[1 − jitter, 1 + jitter]</code>. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#give-the-trigger-a-policy">↗ 트리거가 정책을 줘</a></td>
<td>항상 <code>rand(30) × attempt</code> 초 <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/AutomaticRetryAttribute.cs">↗ 항상 rand(30) × 시도 초</a></td>
<td>아무도</td>
<td>버스의 정책</td>
<td>—</td>
</tr>
<tr>
<td>Attempts가 실행됩니다.</td>
<td>정규 일정으로 돌아가는 오류 상태 또는 일시 중지되지 않는 경우 오류로 오류가 발생했습니다. <code>ITriggerListener.TriggerRetriesExhausted</code>, 로그 이벤트, 카운터 및 최종 기록 행에 의해보고 <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">↗ retries가 실행될 때 Pausing</a> <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up">↗ 정책이 포기할 때</a></td>
<td><code>Failed</code>, 결코 만료되지 않습니다; 대쉬보드에서 requeue <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/States/FailedState.cs">↗ Failed , never expires</a></td>
<td>실패로 기록 된 설명.</td>
<td>죽은 letter 큐</td>
<td>—</td>
</tr>
<tr>
<td>Per-job timeout</td>
<td><code>[JobTimeout]</code>는 일 또는 트리거에, 또는 <code>WithJobTimeout</code>에, 한 번 <code>AddJobTimeout</code>는 미들웨어를 등록 <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></td>
<td>아무도</td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">아무도</a></td>
<td>메시지의 자체</td>
<td>아무도</td>
</tr>
</tbody></table>
<p>기본적으로 행방불 반송; Quartz retries when the 트리거, 그것의 작업 유형 또는 스케줄러는 정책, 그리고 jitters only when the policy says so. Quartz은 저장소에서 대기를 유지하므로, 백오프 중에 다이스 노드가 재스트를 잃지 않습니다.</p>
<h2 id="continuations-and-chaining">지속 및 체인링</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>A 후 실행 B</td>
<td><a href="#/quartz-4.x/how-tos/job-continuations">StartAfter(parentTriggerKey, condition)</a>, 또는 <code>ScheduleJob&lt;TJob, TInput&gt;(input, Continuation.After(…))</code>를 하나의 오프에</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJob.cs"><code>BackgroundJob.ContinueJobWith(parentId, …)</code></a></td>
<td>부모 / 어린이 <code>TimeTickers</code> <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/job-chaining.mdx">↗ parent/child TimeTicker s</a></td>
<td>핸들러가 다음 메시지를 게시합니다.</td>
<td>아무도</td>
</tr>
<tr>
<td>outcome에 대한 조건</td>
<td><a href="#/quartz-4.x/how-tos/job-continuations">ContinuationCondition</a> 깃발을 설명합니다: <code>OnSuccess</code> (기본값), <code>OnFailure</code>, <code>OnCancellation</code>, <code>OnVeto</code>, <code>OnAnyOutcome</code>.</td>
<td><code>JobContinuationOptions</code>를 설명합니다: <code>OnAnyFinishedState</code>, <code>OnlyOnSucceededState</code> (기본값), <code>OnlyOnDeletedState</code>. <a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/JobContinuationOptions.cs">↗ JobContinuationOptions : OnAnyFinishedState , OnlyOnSucceededState (default), OnlyOnDeletedState</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/Enums/RunCondition.cs"><code>RunCondition</code>: <code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancelled</code>, <code>OnFailureOrCancelled</code>, <code>OnAnyCompletedStatus</code>, <code>InProgress</code></a></td>
<td>핸들러가 결정합니다.</td>
<td>—</td>
</tr>
<tr>
<td>링크가 유지되는 곳</td>
<td>작업 저장: <code>Awaiting</code>의 트리거, 어떤 노드에서 부모의 완성 거래에서 해제 또는 해제; 대쉬보드에 표시</td>
<td>저장을 설명합니다. <code>Awaiting</code> 대시보드에.</td>
<td>자녀의 행에 대한 지속적인 공급 업체</td>
<td>코드</td>
<td>—</td>
</tr>
<tr>
<td>재발견 일정에</td>
<td>예, 어떤 일정과; <code>JobChainingJobListener</code> 링크는 같은 조건으로 작업을 재조정</td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">예: 재발견 작업은 정규직을 수 있습니다.</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/job-chaining.mdx">TimeTicker 만</a></td>
<td>예</td>
<td>—</td>
</tr>
</tbody></table>
<p>4.2 Quartz 이전에 <code>JobChainingJobListener</code>: 링크는 인식되지 않았으며, 부모의 노드에 따라 후속 ran, 부모의 threw가 될 때도 ran을 ran. 이제 링크는 저장소에 있으므로 부모의 마무리와 릴리스가 잃을 수 없으며, 조건이 훼손되지 않은 오염이 없습니다. <a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a>를 참조하십시오.</p>
<h2 id="persistence">Persistence</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>기본값</td>
<td>in-memory <code>RAMJobStore</code>에</td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/index.html">아무도 설명합니다. 저장이 필요합니다.</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/getting-started/installation.mdx">in-memory</a></td>
<td>일정에 대해 아무도</td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Scheduler.cs">in-memory 만</a></td>
</tr>
<tr>
<td>프로젝트에서 배송 된 데이터베이스</td>
<td><a href="#/quartz-4.x/db/">SQL Server, PostgreSQL, MySQL, Oracle, SQLite, Firebird</a>, ADO.NET을 통해</td>
<td>SQL Server 및 <code>Hangfire.InMemory</code>을 설명합니다. Redis (<code>Hangfire.Pro.Redis</code>)는 지불됩니다. <a href="https://www.hangfire.io/pricing/">↗ SQL Server and Hangfire.InMemory ; Redis ( Hangfire.Pro.Redis ) is paid</a></td>
<td>EF Core — <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/what-is-tickerq.mdx">SQL Server, PostgreSQL, SQLite in the docs</a>, <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/README.md">MySQL in the readme</a> — Redis</td>
<td><a href="https://github.com/JasperFx/wolverine/tree/V6.64.2/src/Persistence">PostgreSQL, SQL Server, MySQL, Oracle, SQLite</a>, 메시지 저장소</td>
<td>—</td>
</tr>
<tr>
<td>다른 것</td>
<td>자신의 저장소 또는 자신의 방언 <a href="#/quartz-4.x/how-tos/dialect-delegate">↗ 새 데이터베이스용 드라이버 델리게이트</a></td>
<td><a href="https://www.hangfire.io/extensions.html">커뮤니티 패키지 (PostgreSQL, MongoDB, MySQL, SQLite), 공식적으로 지원되지 않음</a></td>
<td>당신의 자신의 공급자</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>스키마 생성</td>
<td><code>ProvisionSchema()</code>, 또는 DDL 자신을; 또는 Weasel, <code>Quartz.Weasel</code>를 통해, 마텐과 Wolverine는, 모든 배송 데이터베이스에; 또는 자신의 EF 코어 마이그레이션, <code>Quartz.EntityFrameworkCore</code>를 통해 <a href="#/quartz-4.x/quick-start#creating-and-initializing-the-database">↗ 데이터베이스 생성과 초기화</a> <a href="#/quartz-4.x/packages/weasel">↗ Weasel 스키마 관리</a> <a href="#/quartz-4.x/packages/entity-framework-core">↗ Entity Framework Core</a></td>
<td><code>PrepareSchemaIfNecessary</code>이 꺼지지 않는 자동 <a href="https://docs.hangfire.io/en/latest/configuration/using-sql-server.html">↗ PrepareSchemaIfNecessary가 꺼지지 않는 한 자동</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/entity-framework/migrations.mdx">EF Core migration</a></td>
<td><a href="https://wolverinefx.net/guide/durability/">Wolverine이 테이블을 제공합니다.</a></td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="the-dashboard-and-what-it-allows-before-you-configure-anything">대시보드, 어떤 것을 구성하기 전에 허용</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>상자에</td>
<td><code>Quartz.Dashboard</code>는 14개 화면을 제공하는 무료 <a href="#/quartz-4.x/packages/dashboard">대시보드</a>입니다. <a href="#/quartz-4.x/packages/dashboard-agent"><code>Quartz.Dashboard.Agent</code></a>를 쓰면 워커가 <code>SignalR</code>로 외부 연결을 열어 인바운드 포트 없이 대시보드에 접속합니다. <a href="#/quartz-4.x/packages/mcp"><code>Quartz.Mcp</code></a>는 동일한 운영자 역할을 적용하며 기본적으로 읽기 전용인 AI 에이전트용 MCP 엔드포인트입니다.</td>
<td><code>Hangfire.Core</code>, 무료 <a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">↗ in Hangfire.Core , free</a></td>
<td><code>TickerQ.Dashboard</code>, 무료 <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/index.mdx">↗ TickerQ.Dashboard , free</a></td>
<td>none; <code>CritterWatch</code>의 계획 탐색기는 무료입니다; 그 행동은 지불됩니다. <a href="https://critterwatch.jasperfx.net/ui/schedule-explorer">↗ CritterWatch's Schedule Explorer</a> <a href="https://jasperfx.net/news/recurring-jobs-with-wolverine-and-critterwatch.html">↗ free to read; its actions are paid</a></td>
<td>아무도 설명합니다. Coravel Pro는 별도입니다. <a href="https://www.pro.coravel.net/">↗ Coravel Pro is separate</a></td>
</tr>
<tr>
<td>기본적으로 도달 할 수 있는 것</td>
<td><strong>아무도</strong>: <code>RequireAuthorization</code> 또는 <code>AllowAnonymous</code>와 매핑, 미끄러운 정책이 없는 호스트, 시작에 실패, 그래서 토큰과 정책의 에이전트 허브를하지 않습니다 <a href="#/quartz-4.x/packages/dashboard#production-hardening">↗ 생산 경화</a> <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">↗ 다른 기계에 스케줄러를 프론트링하는 것</a></td>
<td>로컬 요청만; 그렇지 않으면 <code>IDashboardAuthorizationFilter</code>을 실행 <a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">↗ local requests only</a></td>
<td>모두 설명합니다. <code>AuthMode.None</code>은 기본입니다. <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/authentication.mdx">↗ 모두 설명합니다. AuthMode.None는 기본값입니다.</a></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>읽기 전용 모드</td>
<td>예, 또한 그것을 통해 스케줄에 대한 작업 유형 허용 목록; 노동자에 에이전트 좁은 및 <code>IsJobTypeAllowed</code>이 설정 될 때까지 모든 작업 유형을 거부 <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">↗ 작업 유형이 명명 될 수 있는 좁은 설명</a> <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">↗ 에이전트가 수락하는 것</a></td>
<td><code>IsReadOnlyFunc</code>, 기본값으로 꺼집니다. <a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">↗ IsReadOnlyFunc , off by default</a></td>
<td>아무 것도</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>최고의 설명.</td>
<td>클러스터: 노드 체크 인, 실행 그룹, misfires, 노드가 실행되는 중단, 동작 로그; 데이터베이스에 지적, 모든 스케줄러는 실행하지 않고, 포함 된 중단; 함대 키 <a href="#/quartz-4.x/packages/dashboard#identity-is-target-name">target/name</a>, HTTP 대상 및 로컬 스케줄러 옆에 창을 저장하고 클러스터 페이지가 각 노드에 도달 한 행으로 한 클러스터 저장소에 대상; 모든 트리거의 다가오는 실행, 장소 또는 뒤집기, 목록 및 대량 필터링, 대량 필터 및 재개 목록 및 대량 필터 및 재시작에 트리거 된 후, <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">↗ 다른 노드에서 실행 중인 작업 중단하기</a> <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a> <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">↗ 어떤 창을 할 수 없으며 할 수 없습니다</a> <a href="#/quartz-4.x/packages/dashboard#several-processes-whose-schedulers-share-a-name">↗ 몇 가지 프로세스는 스케줄러가 이름을 공유합니다</a> <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a> <a href="#/quartz-4.x/packages/dashboard#cluster">↗ 클러스터</a> <a href="#/quartz-4.x/packages/dashboard#upcoming-fires">↗ 다가오는 실행</a> <a href="#/quartz-4.x/packages/dashboard#editing-a-trigger">↗ 트리거를 편집합니다</a> <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">↗ 트리거를 다시 채우는 것</a> <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">↗ 목록 필터링</a> <a href="#/quartz-4.x/packages/dashboard#acting-on-a-selection">↗ 선택에 대한 행동</a></td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">주 기계: 국가 당 페이지, 실패한 일의 1 누르기 requeue 또는 삭제, singly 또는 대량에서</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/index.mdx">live SignalR 모니터링, 스크래너 모두 편집, 시작 및 호스트 중지</a></td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<p>Hangfire의 per-state lists는 친절 하 고 그것은 어떤 실패 작업에 의해 검색 실패에 대 한 더 나은. Quartz의 역사 페이지에는 retries 필터가 끝난 후 실패하고 각 발생에 다시 버튼을 실행 (정책이 올 때). 다시 실행은 여전히 저장 작업이 필요합니다 : 비 내구성 작업은 마지막 트리거로 삭제됩니다. 페이지는 또한 결과 필터 (Succeedededed, Skipped, 실패, 취소) 및 한 작업 또는 트리거로, 차트는 시간이 지남에 따라 실행됩니다. 작업 페이지는 각 작업의 마지막 실행, 마지막 성공 및 실패 ×N의 카운트에서 실행 상태. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up">↗ 정책이 포기할 때</a> <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a> <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">↗ 작업의 상태를 읽습니다</a></p>
<p>한 대쉬보드는 함대를 앞다. 각 <code>AddQuartzHttpClient</code> 등록 설정 <code>HttpClientOptions.Target</code> : <code>w1/QuartzScheduler</code>, <code>w2/QuartzScheduler</code>의 경우 <code>QuartzScheduler</code> 목록을 모두 실행하는 노동자. 대시보드는 <a href="#/quartz-4.x/packages/dashboard-agent#setup">UseDashboardAgent</a>를 대신 호출할 수 없으며, 대시보드가 <code>AcceptAgents</code>과 함께 허용됩니다.</p>
<h2 id="observability">관측 가능성</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Traces</td>
<td>2개의 일 경간, 30rty 구리 저장소 경간, Quartz 활동 근원 <a href="#/quartz-4.x/packages/opentelemetry-integration">↗ 관측 가능성</a></td>
<td>상자에 none; <code>OpenTelemetry</code> 커뮤니티 패키지는 사전 릴리스입니다. <a href="https://github.com/HangfireIO/Hangfire/tree/v1.8.25/src/Hangfire.Core">↗ none in the box</a> <a href="https://www.nuget.org/packages/OpenTelemetry.Instrumentation.Hangfire">↗ OpenTelemetry community package</a></td>
<td><code>TickerQ.Instrumentation.OpenTelemetry</code> : <code>tickerq.job.execute.*</code> 스팬 <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/opentelemetry/index.mdx">↗ TickerQ.Instrumentation.OpenTelemetry : tickerq.job.execute.* spans</a></td>
<td>버스의 메시지 스팬, <code>wolverine.recurring.occurrence</code> 스팬 아래 발생 태그 <code>wolverine.schedule.name</code> 및 <code>wolverine.schedule.occurrence</code> <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/WolverineTracing.cs">↗ a wolverine.recurring.occurrence span per occurrence tagged wolverine.schedule.name and wolverine.schedule.occurrence</a></td>
<td>아무도</td>
</tr>
<tr>
<td>미터법</td>
<td>Quartz 미터의 eleven 악기 <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></td>
<td>아무도</td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/opentelemetry/index.mdx">아무도 설명합니다; 추적 및 ILogger 이벤트 만.</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/WolverineRuntime.cs">예, Wolverine의 미터</a></td>
<td>아무도</td>
</tr>
<tr>
<td>상태 검사</td>
<td>핵심 패키지에서; 그것은 성공 중지 작업을보고 할 수 있습니다, 그리고 노드에 경로, 그룹은 라이브 노드가 봉사하지 않습니다 <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a> <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a> <a href="#/quartz-4.x/tutorial/execution-groups#seeing-an-unserved-group">↗ 예약된 그룹을 보고</a></td>
<td>아무도</td>
<td>아무도</td>
<td><code>WolverineFx.HealthChecks</code>, 별도의 패키지 <a href="https://www.nuget.org/packages/WolverineFx.HealthChecks">↗ WolverineFx.HealthChecks , separate package</a></td>
<td>아무도</td>
</tr>
<tr>
<td>.NET Aspire</td>
<td><a href="#/quartz-4.x/packages/aspire">Quartz.Aspire</a>: 연결 이름은 telemetry와 상태 검사로 저장소이 됩니다</td>
<td>아무도</td>
<td>아무도</td>
<td>—</td>
<td>아무도</td>
</tr>
</tbody></table>
<h2 id="trimming-and-native-aot">트리밍과 네이티브 AOT</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>수정하기</td>
<td>Quartz 및 7 측면 패키지에 <code>IsAotCompatible</code> <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#which-packages-say-whether-they-can-be-trimmed">↗ 어떤 패키지는 트리밍 할 수 있는지 말</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Hangfire.Core.csproj">아무 것도</a></td>
<td><code>IsAotCompatible</code>는 6개의 라이브러리의 4개에; EF 핵심 공급자 또는 <code>OpenTelemetry</code> 포장 아닙니다 <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/TickerQ.csproj">↗ IsAotCompatible on 4 of 6 라이브러리; EF 코어 공급자 또는 OpenTelemetry 패키지가 아닙니다</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Wolverine.csproj"><code>IsAotCompatible</code></a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Coravel.csproj">아무 것도</a></td>
</tr>
<tr>
<td>Checked</td>
<td>두 가지 양의 수당, 그 8 패키지를 덮고, 기본적으로 Windows, Linux 및 macOS에서 모든 Pull 요청에 게시됩니다. Quartz에 대한 트림 또는 AOT 경고는 빌드가 실패하고 아무도 없습니다.</td>
<td><a href="https://github.com/HangfireIO/Hangfire/issues/2478">아직 지원되지 않습니다.</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/tree/c6ed1e7daa90ab3f4c65b40319a153126a910093/samples">AOT 샘플이 기본적으로 출판됩니다.</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Wolverine.csproj">트림 및 AOT 분석기, 두 개의 대상 프레임워크</a></td>
<td>—</td>
</tr>
<tr>
<td>여전히해야 할 일</td>
<td><code>AddJob&lt;T&gt;</code>을 가진 일 유형을 등록하십시오; 운전사의 공장에 손을; 당신의 일 자료 및 입력 유형을 위한 <code>JsonSerializerContext</code>에 <code>AddJsonTypeInfoResolver</code>를 통과하십시오 <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#name-job-types-as-types">↗ 이름 작업 유형</a> <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#register-the-store-with-the-driver-s-factory">↗ 드라이버의 공장과 저장소을 등록</a> <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">↗ 자신의 작업 데이터와 입력 유형에 대한 Declare</a></td>
<td>—</td>
<td><code>WithJsonContext</code>를 통해 <code>JsonSerializerContext</code>을 전달합니다. <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">↗ payloads를 위한 WithJsonContext를 통해 JsonSerializerContext를 통과하십시오</a></td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="target-frameworks">Target frameworks</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Targets</td>
<td><code>net10.0</code>; 유지 보수 3.x 라인 커버 .NET 표준 2.0 및 .NET 프레임워크 <a href="#/quartz-3.x/quick-start">↗ Quartz 3 빠른 시작</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Hangfire.Core.csproj"><code>net451</code>, <code>net46</code>, <code>netstandard1.3</code>, <code>netstandard2.0</code></a></td>
<td><code>net10.0</code>, 8.x 및 9.x 라인 대상 <code>net8.0</code> 및 <code>net9.0</code> <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/Directory.Build.props">↗ net10.0 ; 8.x and 9.x lines target net8.0 and net9.0</a></td>
<td><code>net9.0</code>과 <code>net10.0</code> <a href="https://www.nuget.org/packages/WolverineFx/6.64.2">↗ net9.0 및 net10.0</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Coravel.csproj"><code>net6.0</code></a></td>
</tr>
<tr>
<td>저장되는 일련화</td>
<td>System.Text.Json; Newtonsoft.Json은 두 번째 serializer로 <a href="#/quartz-4.x/packages/json-serialization">↗ JSON 직렬화</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Common/SerializationHelper.cs">Newtonsoft.Json 만</a></td>
<td>System.Text.Json을 설명합니다. <code>JsonSerializerContext</code>은 트리밍 할 때 <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">↗ System.Text.Json; 트리메이드 때 JsonSerializerContext</a></td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="licence-and-price">Licence 및 가격</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>코라벨 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Licence</td>
<td>Apache-2.0</td>
<td><a href="https://www.hangfire.io/pricing/">LGPL v3 또는 상업적</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/LICENSE">MIT OR Apache-2.0</a>, contributor CLA와 <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/CLA.md">↗ a contributor CLA</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/LICENSE">MIT</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/LICENSE">MIT</a></td>
</tr>
<tr>
<td>무료 계층</td>
<td>모든 것</td>
<td><a href="https://www.hangfire.io/pricing/">Open: SQL Server 및 메모리 저장, 커뮤니티 지원</a></td>
<td>모든 것</td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/LICENSE">Wolverine의 모든 것</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/LICENSE">라이브러리</a></td>
</tr>
<tr>
<td>Paid tiers</td>
<td>아무도</td>
<td><a href="https://www.hangfire.io/pricing/">스타트업 $500, 비즈니스 $1,500, 기업 $4,500, 조직 당 연; 배치 및 Redis는 프로, 스로틀링은 에이스</a></td>
<td>none; 8월 3일에 제안된 상업 모델은 기존 MIT 및 Apache가 무료 릴리스를 유지합니다. <a href="https://github.com/Arcenox-co/TickerQ/discussions/886">↗ a commercial model proposed on 3 August 2026</a></td>
<td>Wolverine에 대한 아무도; AI Skills and <code>CritterWatch</code>은 유료이지만 <code>CritterWatch</code>의 읽기 전용 모니터링은 무료입니다. <a href="https://jasperfx.net/our-products/">↗ none for Wolverine; AI Skills and CritterWatch are paid</a> <a href="https://jasperfx.net/news/recurring-jobs-with-wolverine-and-critterwatch.html">↗ CritterWatch's read-only monitoring is free</a></td>
<td><a href="https://www.pro.coravel.net/">Coravel Pro: 개인용 무료, $299 1 년 상업</a></td>
</tr>
</tbody></table>
<h2 id="where-quartz-net-costs-more-than-it-is-worth"><code>Quartz.NET</code> 비용이 더 많은 것</h2>
<ul>
<li><strong>첫 번째 5 분은 더 길습니다.</strong> TickerQ는 두 개의 등록 라인이며 속성입니다. Coravel은 두 개의 라인과 유창한 체인입니다. Quartz의 가장 짧은 형태는 comparable이고, delegate 일은 lambda로 일하는 것을 가진 1개의 전화입니다. 데이터베이스에 재순환 일정은 여전히 빌더 체인, 연결 문자열, 드라이버 패키지 및 스키마를 추가합니다. <a href="#/quartz-4.x/quick-start#the-shortest-thing-that-works">↗ 최소 구성으로 작업 실행하기</a> <a href="#/quartz-4.x/tutorial/delegate-jobs">↗ 대리자 작업</a></li>
<li><strong>일정은 행입니다.</strong> 지속 가능한 저장소을 통해 일정을 추가하는 것은 <code>INSERT</code>과 왕복이며, 각 회계 비용은 몇 가지 더 많은 것입니다. TickerQ의 in-memory 기본값이며 Coravel은 사전 삽입입니다. 수천 개의 짧은 라이브 한 오프 실행를 위해, 실행 당 트리거를 가진 일 유형 당 1개의 튼튼한 일을 사용하십시오. <a href="#/quartz-4.x/how-tos/one-off-job">↗ 일회성 작업</a></li>
<li>Retry 및 <code>jitter</code>는 선택 사항입니다. Hangfire는 기본적으로 모든 일을 retries하고 시도를 확산. Quartz는 트리거까지 아무것도, 일 유형 (<code>[RetryPolicy]</code>) 또는 스케줄러 (<code>UseDefaultRetryPolicy</code>)는 정책 이름을 붙이고, <code>jitter</code>를 지명하지 않는 한, 정확히 정책의 기대를 기다립니다. 한 줄은 전체 스케줄러를 선택합니다.</li>
<li><strong>Routing은 실행 그룹에 의해, 큐에 의해.</strong> Hangfire의 <code>[Queue]</code>, 서버가 다른 세트로 서브스 크리빙, 경로 작업. 노드는 동일한 형태인 실행 그룹을 거부하거나 거부합니다. 그룹에 제한은 한 번에 실행하는 방법을 경계합니다. 다른 체재: 거기는 당queue 순서가 없고, 그룹은 트리거에, 일 유형에 특성 아닙니다. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></li>
<li><strong>메시지는 버스에 속할 수 있습니다.</strong> 이미 아웃 박스와 Wolverine을 실행하는 애플리케이션은 " 03:00에서 매주 매주 X를 원하고, 두 번째 실행 시간보다 Wolverine의 일정을 사용해야 합니다 - Wolverine과 <code>Quartz.NET</code>은 두 방향을 다룹니다. <a href="#/quartz-4.x/how-tos/wolverine">↗ Wolverine과 Quartz.NET 함께 사용하기</a></li>
<li><strong>.NET Framework는 3.x 영토입니다.</strong> Quartz 4.x는 .NET 10 이상 필요; Hangfire는 여전히 <code>net451</code>를 발송하고, 현재 .NET Framework 애플리케이션을 취할 수 있는 다섯 개 중 하나입니다.</li>
</ul>
<p>Choose:</p>
<ul>
<li><strong>Quartz.NET</strong>은 캘린더, 시간대, 불파이어 정책 및 우선 사항으로 저장된 일정을 위해 저장합니다. 한 노드에 각 트리거를 불이 켜지는 클러스터; 노드를 가로지르는 한계; 저장소에 보관된 편지.</li>
<li>state-machine 대쉬보드를 사용하여 큐를 위한 행렬은, 현재 선에 .NET Framework에 의해, 또는 .NET Framework로 재부팅합니다.</li>
<li>짧은 설정에 대한 <strong>TickerQ</strong> 또는 <strong>Coravel</strong>, 또는 많은 짧은 수명의 in-memory 실행.</li>
<li>Wolverine의 자신의 일정 때 발생이 Wolverine에 이미 애플리케이션에 메시지입니다.</li>
</ul>
<h2 id="coming-from-one-of-these">이것 중 하나에서 오는 설명</h2>
<ul>
<li>Hangfire에서 오는 — API 매핑, 그리고 다른 semantics <a href="#/quartz-4.x/how-tos/coming-from-hangfire">↗ Hangfire에서 이전</a></li>
<li>TickerQ에서 Coming을 설명합니다. — 동일, 더 짧은. <a href="#/quartz-4.x/how-tos/coming-from-tickerq">↗ TickerQ에서 이전</a></li>
<li><code>Quartz.NET</code> 와 Wolverine — 모두에서 실행, 그리고 일정을 소유하는 결정 <a href="#/quartz-4.x/how-tos/wolverine">↗ Wolverine과 Quartz.NET 함께 사용하기</a></li>
</ul>
`,
  en: `<p>Five .NET libraries schedule background work. Every cell below was read from the named project's own
documentation or source at a pinned version, and every cell that is not Quartz's links its source.
Rows where Quartz.NET is the more expensive answer say so;
<a href="#/quartz-4.x/comparison#where-quartz-net-costs-more-than-it-is-worth">Where Quartz.NET costs more than it is worth</a> collects
them.</p>
<p>Read as of <strong>29 September 2026</strong>, and the Wolverine column as of <strong>19 November 2026</strong>. If a cell no longer matches its link, the link is right —
please <a href="https://github.com/quartznet/quartznet/issues">open an issue</a>.</p>
<ul>
<li><strong>"None"</strong>: the project's documentation has no such concept, and its source at the pinned version has
none. You can usually still write the code yourself.</li>
<li><strong>"—"</strong>: the row does not apply to that library.</li>
</ul>
<table>
<thead>
<tr>
<th>Library</th>
<th>Version read</th>
<th>Pinned at</th>
</tr>
</thead>
<tbody><tr>
<td>Quartz.NET</td>
<td>4.7</td>
<td>this repository</td>
</tr>
<tr>
<td>Hangfire</td>
<td>1.8.25</td>
<td><a href="https://github.com/HangfireIO/Hangfire/tree/v1.8.25">tag <code>v1.8.25</code></a></td>
</tr>
<tr>
<td>TickerQ</td>
<td>10.4.0</td>
<td><a href="https://github.com/Arcenox-co/TickerQ/tree/c6ed1e7daa90ab3f4c65b40319a153126a910093">commit <code>c6ed1e7d</code></a>, named by the 10.4.0 packages' SourceLink; there is no <code>v10.4.0</code> tag</td>
</tr>
<tr>
<td>Wolverine</td>
<td>6.64.2</td>
<td><a href="https://github.com/JasperFx/wolverine/tree/V6.64.2">tag <code>V6.64.2</code></a></td>
</tr>
<tr>
<td>Coravel</td>
<td>6.0.2</td>
<td><a href="https://github.com/jamesmh/coravel/tree/88ea3e892cfa3ce3d50054c7b430f16457b4d919">commit <code>88ea3e89</code></a>, named by the 6.0.2 nuspec; the last tag is <code>4.0.3</code></td>
</tr>
</tbody></table>
<h2 id="what-each-one-is">What each one is</h2>
<ul>
<li><strong>Quartz.NET</strong> is a scheduler. A trigger is a stored object with a schedule, time zone, misfire
instruction, calendar and priority, and the scheduler fires it once, on time, on one node of however
many are running.</li>
<li><strong>Hangfire</strong> is a background job processor first: a queue with a durable state machine (enqueued,
processing, succeeded, failed) and a dashboard built around it. A recurring job is a cron string that
enqueues into it.</li>
<li><strong>TickerQ</strong> is a source-generated dispatcher: an attribute on a method, a Roslyn generator for the
registration, no reflection on the dispatch path. It has a one-shot ticker and a cron ticker.</li>
<li><strong>Wolverine</strong> is a message bus with cron since 6.34. <code>opts.Schedules.ScheduleRecurring</code> publishes a
message on a schedule, using the bus's delivery, durability and replay. It is not a scheduler;
<a href="#/quartz-4.x/how-tos/wolverine">Quartz.NET with Wolverine</a> covers which of the two should own a schedule.</li>
<li><strong>Coravel</strong> is an in-process convenience layer for ASP.NET Core: a scheduler, a queue, a cache and an
event dispatcher, all in memory, in one small package.</li>
</ul>
<h2 id="declaring-a-job">Declaring a job</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>The unit of work</td>
<td>a class implementing <code>IJob</code> or <code>IJob&lt;TInput&gt;</code>, or <a href="#/quartz-4.x/tutorial/delegate-jobs">a lambda</a></td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/calling-methods-in-background.html">an expression tree naming a method</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/Base/TickerFunctionAttribute.cs">a method with <code>[TickerFunction("name")]</code></a></td>
<td><a href="https://wolverinefx.net/guide/messaging/recurring.html">a message type and its handler</a></td>
<td><a href="https://docs.coravel.net/Invocables/">a class implementing <code>IInvocable</code></a></td>
</tr>
<tr>
<td>Scheduling it</td>
<td><code>AddJob&lt;T&gt;</code> + <code>AddTrigger&lt;T&gt;</code>, <code>ScheduleJob&lt;TJob, TInput&gt;(input, delay)</code>, or <code>ScheduleJob(name, lambda, trigger)</code>; <a href="#/quartz-4.x/how-tos/one-off-job#a-stored-typed-job-run-now"><code>TriggerJob(jobKey, input)</code></a> runs a stored one now</td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html"><code>BackgroundJob.Enqueue</code>, <code>.Schedule</code>, <code>RecurringJob.AddOrUpdate(id, …, cron)</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/getting-started/quick-start.mdx">by function name, <code>new TimeTickerEntity { Function = "send-welcome" }</code></a>, or by type after <code>MapTicker&lt;T&gt;()</code></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessageCollection.cs"><code>opts.Schedules.ScheduleRecurring&lt;T&gt;("0 2 * * *")</code></a></td>
<td><a href="https://docs.coravel.net/Scheduler/"><code>scheduler.Schedule&lt;T&gt;().EveryTenMinutes()</code></a></td>
</tr>
<tr>
<td>Registration</td>
<td><code>builder.AddQuartz()</code> + <code>builder.AddQuartzHostedService()</code></td>
<td><a href="https://docs.hangfire.io/en/latest/getting-started/aspnet-core-applications.html"><code>services.AddHangfire(…)</code> + <code>services.AddHangfireServer()</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/getting-started/quick-start.mdx"><code>builder.Services.AddTickerQ();</code> + <code>app.UseTickerQ();</code></a></td>
<td><a href="https://wolverinefx.net/guide/configuration.html">inside <code>UseWolverine</code></a></td>
<td><a href="https://docs.coravel.net/Scheduler/"><code>services.AddScheduler()</code> + <code>app.Services.UseScheduler(…)</code></a></td>
</tr>
<tr>
<td>Compiler checks</td>
<td>job type; payload type for <code>IJob&lt;TInput&gt;</code>; a cron literal or <code>const</code> (<a href="#/quartz-4.x/tutorial/compile-time-checks"><code>QZ0001</code></a>), and one whose <code>*</code> seconds <a href="#/quartz-4.x/tutorial/compile-time-checks#qz0007-wildcardsecondsfield">fire every second by mistake</a>; a <code>[JobTimeout]</code>, <code>[SimpleTrigger]</code>, <code>[RetryPolicy]</code> or <code>MisfireThreshold</code> argument</td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/calling-methods-in-background.html">the method call</a>; the recurring id is a string</td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.SourceGenerator/Validation/DiagnosticDescriptors.cs">function name, signature and cron literal (<code>TQ003</code>)</a></td>
<td>the message type; a bad cron throws <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">at the registration line</a></td>
<td>the invocable type; <a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Cron/CronExpression.cs">cron parsed at run time</a></td>
</tr>
<tr>
<td>Where the schedule lives</td>
<td>the job store; changed at run time by any node, or at startup <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#a-schedule-from-configuration">from configuration</a>, where <code>-</code> <a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes#switching-one-trigger-off">switches a trigger off</a></td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">the storage</a>; changed at run time</td>
<td>the persistence provider; changed at run time or from the dashboard</td>
<td>code, at <code>UseWolverine</code></td>
<td><a href="https://docs.coravel.net/Scheduler/">code, at <code>UseScheduler</code></a>; not persisted</td>
</tr>
</tbody></table>
<p>Before 4.2 Quartz parsed cron only at run time, and TickerQ's generator won this row. Now an analyzer
inside <code>Quartz.nupkg</code> parses a cron literal or <code>const</code> with the run-time parser and fails the build on
an error (<a href="#/quartz-4.x/tutorial/compile-time-checks">Compile-Time Checks</a>), and
<a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes"><code>[QuartzJob]</code> and <code>[CronTrigger]</code></a> declare a job and its
schedule on the class for a source generator to register. An expression built at run time is still
checked at run time, with <a href="#/quartz-4.x/cron-expressions#checking-an-expression"><code>CronExpressionBuilder</code> and the "when does this fire"
helper</a>.</p>
<p>Coravel has <a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Interfaces/IScheduleInterval.cs">a method per cadence</a>:
<code>EveryTenMinutes()</code>, <code>DailyAt(3, 0)</code>, <code>Weekday()</code>. Quartz has one member per idea, and writes the
schedule inline: <code>t.WithCronSchedule(cron =&gt; cron.Every(TimeSpan.FromMinutes(10)))</code>,
<code>cron.AtTime(new TimeOnly(3, 0))</code>, <code>cron.OnWeekdays()</code>. See
<a href="#/quartz-4.x/tutorial/crontriggers#building-crontriggers">Building CronTriggers</a>.</p>
<h2 id="trigger-kinds-and-cron-grammar">Trigger kinds and cron grammar</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Schedule kinds</td>
<td>five: <a href="#/quartz-4.x/tutorial/crontriggers">cron</a>, <a href="#/quartz-4.x/tutorial/simpletriggers">simple</a> at a fixed rate or <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">a fixed delay</a>, calendar-interval, daily-time-interval, <a href="#/quartz-4.x/tutorial/recurrencetrigger">RFC 5545 recurrence</a></td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/index.html">fire-and-forget, delayed, recurring, continuation</a>; batches on the paid tier</td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/what-is-tickerq.mdx"><code>TimeTicker</code> (one-shot) and <code>CronTicker</code> (recurring)</a></td>
<td><a href="https://wolverinefx.net/guide/messaging/recurring.html">scheduled, and recurring on cron</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">fluent intervals, or cron</a></td>
</tr>
<tr>
<td>Cron parser</td>
<td>Quartz's own</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Hangfire.Core.csproj">Cronos 0.11.1, internalized into <code>Hangfire.Core</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/TickerQ.Utilities.csproj">NCrontab 3.3.0</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">Cronos</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Cron/CronExpression.cs">hand-written</a></td>
</tr>
<tr>
<td>Fields</td>
<td><a href="#/quartz-4.x/cron-expressions">six, or seven with a year</a>; five with <a href="#/quartz-4.x/cron-expressions#the-unix-five-field-form"><code>CronFormat.Unix</code></a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/RecurringJobEntity.cs">five, or six with leading seconds</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/scheduling/cron-ticker.mdx">six; five is expanded with <code>0</code> seconds</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">five, or six with leading seconds</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">five</a></td>
</tr>
<tr>
<td>Beyond <code>* , - /</code></td>
<td><code>L</code>, <code>W</code>, <code>#</code>, <a href="#/quartz-4.x/cron-expressions#h-hash-for-load-distribution"><code>H</code></a>, <a href="#/quartz-4.x/cron-expressions#special-characters">wrapping ranges</a></td>
<td><a href="https://github.com/HangfireIO/Cronos"><code>L</code>, <code>W</code>, <code>#</code> (Cronos)</a></td>
<td><a href="https://github.com/atifaziz/NCrontab">none</a></td>
<td><a href="https://github.com/HangfireIO/Cronos">the Cronos grammar</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Cron/CronExpression.cs">none</a></td>
</tr>
<tr>
<td>Finest cadence</td>
<td>no floor; seconds mean seconds</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJobServerOptions.cs"><code>SchedulePollingInterval</code>, 15 s by default</a>; recurring jobs are <a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">documented as minute-based</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx"><code>MinPollingInterval</code>, 1 s by default</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">1 s; quicker is refused</a>, and <a href="https://wolverinefx.net/guide/messaging/recurring.html#short-cadences-timer-agents">a gap under 15 minutes runs on a timer agent</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Scheduler.cs">1 s for a fluent interval; cron only on the minute</a></td>
</tr>
<tr>
<td>Tie between two due at once</td>
<td><code>Priority</code> on the trigger</td>
<td><a href="https://github.com/HangfireIO/Hangfire/issues/2109">none (requested since 2022)</a>; SQL Server drains queues in <a href="https://docs.hangfire.io/en/latest/background-processing/configuring-queues.html">alphanumeric order</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/api-reference/attributes.mdx"><code>TickerTaskPriority</code> per function: dispatch order</a></td>
<td><a href="https://wolverinefx.net/guide/messaging/listeners.html">the receiving endpoint decides</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">none</a></td>
</tr>
</tbody></table>
<h2 id="a-firing-the-process-was-down-for">A firing the process was down for</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>The policy</td>
<td><a href="#/quartz-4.x/tutorial/more-about-triggers#misfire-instructions">a misfire instruction per trigger</a>: skip, fire one catch-up, or fire every missed one; and <a href="#/quartz-4.x/how-tos/backfill">a backfill of a past range you choose</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/MisfireHandlingMode.cs"><code>MisfireHandlingMode</code>: <code>Relaxed</code> (default, one job), <code>Strict</code> (one per missed occurrence), <code>Ignorable</code> (none)</a></td>
<td>none: the fallback sweep runs an overdue row late; <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/TickerOptionsBuilder.cs"><code>SkipStaleCronOccurrencesOnStartup()</code> drops stale occurrences, off by default</a></td>
<td><a href="https://wolverinefx.net/guide/messaging/recurring.html">no back-fill; on the scheduled-message path the one pre-scheduled occurrence fires, the rest is lost</a>; <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringTimerAgent.cs">on the timer path, occurrences in a failover window are lost</a></td>
<td>nothing; <a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/HostedService/SchedulerHost.cs">the tick catch-up is seeded at process start</a>, so it covers a stalled timer, not a restart</td>
</tr>
<tr>
<td>Chosen per</td>
<td>trigger, with <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">its own misfire threshold</a> if set; <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">a scheduler-wide default</a> for a trigger that names no instruction</td>
<td>recurring job</td>
<td>—</td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="calendars-and-time-zones">Calendars and time zones</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Dates it must not fire on</td>
<td>six calendars: <code>HolidayCalendar</code>, <code>CronCalendar</code>, <code>DailyCalendar</code>, <code>WeeklyCalendar</code>, <code>AnnualCalendar</code>, <code>MonthlyCalendar</code></td>
<td>none</td>
<td>none</td>
<td>none</td>
<td>none</td>
</tr>
<tr>
<td>Time zone</td>
<td>per trigger, <code>InTimeZone</code>; else <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-time-zone">the scheduler's <code>DefaultTimeZone</code></a>, machine-local by default</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/RecurringJobOptions.cs"><code>RecurringJobOptions.TimeZone</code>, UTC by default</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">one <code>SchedulerTimeZone</code>, machine-local by default</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/CronSchedule.cs">per schedule, UTC by default</a></td>
<td><a href="https://docs.coravel.net/Scheduler/"><code>.Zoned(TimeZoneInfo)</code> per schedule, UTC by default</a></td>
</tr>
</tbody></table>
<p>Elsewhere, "not on public holidays" is a check in the job body.</p>
<h2 id="running-once-when-several-nodes-are-up">Running once when several nodes are up</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>How one node wins</td>
<td>a claim at trigger acquisition, before the job runs: <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">a row lock</a>, or, for work that may run beside itself, <a href="#/quartz-4.x/operations#lock-free-firing-rounds">a compare-and-swap on the row's fire time, with no lock</a> (on SQL Server only with <code>READ_COMMITTED_SNAPSHOT</code> on and a live 4.7 peer; never on SQLite)</td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">a distributed lock around the recurring enqueue</a>; the first server to dequeue runs it</td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.EntityFrameworkCore/Infrastructure/BasePersistenceProvider.cs">a conditional <code>UPDATE</code>'s affected-row count</a>, with no row lock, <code>SKIP LOCKED</code> or lock table; Lua scripts on Redis</td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringMessageAgent.cs">one <code>SingularAgent</code> per cluster for the scheduled-message path</a>, <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/Recurring/RecurringTimerAgentFamily.cs">one timer agent per fast schedule</a>, plus a deterministic deduplication id</td>
<td>nothing: a process-local <code>Timer</code>, so every instance runs every schedule</td>
</tr>
<tr>
<td>A node dies mid-execution</td>
<td>check-in detects it; a job that <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">requests recovery</a> re-runs</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Server/ServerWatchdog.cs">removed after <code>ServerTimeout</code> (5 minutes); its jobs are requeued</a></td>
<td>the fallback sweep takes rows with a stale lease; Redis has a dead-node script</td>
<td>the agent moves to another node</td>
<td>—</td>
</tr>
<tr>
<td>Pinning work to one node</td>
<td><code>PreferredNode</code> on the trigger; <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">a node serves or refuses execution groups</a></td>
<td><a href="https://docs.hangfire.io/en/latest/background-processing/configuring-queues.html">queue names per server</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx"><code>NodeIdentifier</code></a> names the lease holder; it does not route</td>
<td>the agent's assignment</td>
<td>—</td>
</tr>
</tbody></table>
<p>Quartz fires each trigger once, because acquisition claims the trigger's row before the job runs. A firing is
<strong>at most once</strong> unless recovery is requested, which makes it at least once. No library here promises
exactly once; Hangfire's <a href="https://docs.hangfire.io/en/latest/best-practices.html">best practices</a> ask for
re-entrant methods because it retries, and its
<a href="https://docs.hangfire.io/en/latest/background-processing/throttling.html">throttling page</a> says a mutex
does not prevent simultaneous execution of one job. Write jobs so a second run is harmless —
<a href="#/best-practices#assume-the-job-will-run-more-than-once">Best Practices</a>.</p>
<h2 id="concurrency-control">Concurrency control</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Overall parallelism</td>
<td><code>MaxConcurrency</code>, ten by default</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJobServerOptions.cs"><code>WorkerCount</code>, <code>min(ProcessorCount × 5, 20)</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx"><code>MaxConcurrency</code>, <code>Environment.ProcessorCount</code></a></td>
<td><a href="https://wolverinefx.net/guide/messaging/listeners.html">the receiving endpoint's</a></td>
<td><a href="https://docs.coravel.net/Scheduler/">none documented</a></td>
</tr>
<tr>
<td>One job not overlapping itself</td>
<td><code>[DisallowConcurrentExecution]</code>: cluster-wide with a persistent store, enforced by the store, no waiting; or <a href="#/quartz-4.x/how-tos/overlap-policy">a per-trigger overlap policy</a>: skip, buffer one, or cancel the previous firing; or <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">an interval measured from completion</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/DisableConcurrentExecutionAttribute.cs"><code>DisableConcurrentExecution(timeoutSeconds)</code>: a distributed lock that <strong>waits</strong>, then throws <code>DistributedLockTimeoutException</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/Src/TickerFunctionConcurrencyGate.cs"><code>maxConcurrency</code> on <code>[TickerFunction]</code>, a per-process <code>SemaphoreSlim</code></a></td>
<td><a href="https://wolverinefx.net/guide/messaging/recurring.html#skipping-an-occurrence-while-the-previous-one-runs"><code>SkipWhileRunning()</code></a>: skip, on the timer path only, invoking each occurrence instead of publishing it</td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Mutex/InMemoryMutex.cs"><code>PreventOverlapping</code>, an in-memory mutex</a></td>
</tr>
<tr>
<td>Capping a category of work</td>
<td><a href="#/quartz-4.x/tutorial/execution-groups">execution groups</a>, per node or <strong>across every node sharing the store</strong>; <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">one limit per tenant by prefix</a></td>
<td><a href="https://www.hangfire.io/ace/"><code>Hangfire.Throttling</code>, Business tier</a>; <a href="https://docs.hangfire.io/en/latest/background-processing/throttling.html">best-effort, not for hundreds of jobs on one semaphore</a></td>
<td>per function and per process only</td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<p>Only Quartz counts a limit across nodes for free: "this tenant gets eight threads, however many nodes are
up" is counted by the store, not per process.</p>
<h2 id="retries-and-failure">Retries and failure</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Retry on failure</td>
<td><a href="#/quartz-4.x/how-tos/retrying-failed-jobs"><code>RetryPolicy</code> on the trigger</a>: <code>Fixed</code>, <code>Exponential</code>, <code>Explicit</code>; opt-in; also <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#declare-it-on-the-job-or-set-a-default">on the job type or as a scheduler default</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/AutomaticRetryAttribute.cs"><code>AutomaticRetryAttribute</code> on every job by default: ten attempts, <code>(attempt − 1)⁴ + 15 + rand(30) × attempt</code> seconds apart</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/error-handling.mdx"><code>Retries</code> and <code>RetryIntervals</code> (seconds) per ticker</a></td>
<td>the message's retry policies and dead-letter queue</td>
<td><a href="https://docs.coravel.net/Scheduler/">none: <code>OnError</code> and a <code>ScheduledEventFailed</code> broadcast</a></td>
</tr>
<tr>
<td>What holds the wait</td>
<td>the job store: a new fire time on the trigger, which survives a restart and runs on any node</td>
<td>the storage: the job waits in <code>Scheduled</code></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/Src/TickerExecutionTaskHandler.cs">a <code>Task.Delay</code> in the execution, holding the worker slot and the lease; lost with the process</a></td>
<td>the message store</td>
<td>—</td>
</tr>
<tr>
<td>Jitter</td>
<td><a href="#/quartz-4.x/how-tos/retrying-failed-jobs#give-the-trigger-a-policy">opt-in on <code>Exponential</code>: each wait × <code>[1 − jitter, 1 + jitter]</code></a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/AutomaticRetryAttribute.cs">always, <code>rand(30) × attempt</code> seconds</a></td>
<td>none</td>
<td>the bus's policy</td>
<td>—</td>
</tr>
<tr>
<td>Attempts run out</td>
<td>back to the ordinary schedule, not an error state, or <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#pausing-when-retries-run-out">paused, with the error as the reason</a> when you ask; reported by <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up"><code>ITriggerListener.TriggerRetriesExhausted</code>, a log event, a counter and a final history row</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/States/FailedState.cs"><code>Failed</code>, never expires</a>; requeue from the dashboard</td>
<td>recorded as failed</td>
<td>dead-letter queue</td>
<td>—</td>
</tr>
<tr>
<td>Per-job timeout</td>
<td><a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out"><code>[JobTimeout]</code> on the type, or <code>WithJobTimeout</code> on the job or trigger, enforced once <code>AddJobTimeout</code> registers the middleware</a></td>
<td>none</td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">none</a></td>
<td>the message's own</td>
<td>none</td>
</tr>
</tbody></table>
<p>Hangfire retries by default; Quartz retries when the trigger, its job type or the scheduler names a policy,
and jitters only when the policy says so. Quartz holds the wait in the store, so a node that dies during a backoff does not lose the retry.</p>
<h2 id="continuations-and-chaining">Continuations and chaining</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Run B after A</td>
<td><a href="#/quartz-4.x/how-tos/job-continuations"><code>StartAfter(parentTriggerKey, condition)</code></a>, or <code>ScheduleJob&lt;TJob, TInput&gt;(input, Continuation.After(…))</code> for a one-off</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/BackgroundJob.cs"><code>BackgroundJob.ContinueJobWith(parentId, …)</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/job-chaining.mdx">parent/child <code>TimeTicker</code>s</a></td>
<td>a handler publishes the next message</td>
<td>none</td>
</tr>
<tr>
<td>Conditional on the outcome</td>
<td><a href="#/quartz-4.x/how-tos/job-continuations"><code>ContinuationCondition</code></a> flags: <code>OnSuccess</code> (default), <code>OnFailure</code>, <code>OnCancellation</code>, <code>OnVeto</code>, <code>OnAnyOutcome</code></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/JobContinuationOptions.cs"><code>JobContinuationOptions</code>: <code>OnAnyFinishedState</code>, <code>OnlyOnSucceededState</code> (default), <code>OnlyOnDeletedState</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ.Utilities/Enums/RunCondition.cs"><code>RunCondition</code>: <code>OnSuccess</code>, <code>OnFailure</code>, <code>OnCancelled</code>, <code>OnFailureOrCancelled</code>, <code>OnAnyCompletedStatus</code>, <code>InProgress</code></a></td>
<td>the handler decides</td>
<td>—</td>
</tr>
<tr>
<td>Where the link is kept</td>
<td>the job store: a trigger in <code>Awaiting</code>, released or discarded in the parent's completion transaction on any node; shown in the dashboard</td>
<td>the storage; <code>Awaiting</code> in the dashboard</td>
<td>the persistence provider, on the child row</td>
<td>code</td>
<td>—</td>
</tr>
<tr>
<td>On a recurring schedule</td>
<td>yes, with any schedule; <code>JobChainingJobListener</code> links recurring jobs with the same conditions</td>
<td><a href="https://docs.hangfire.io/en/latest/background-methods/performing-recurrent-tasks.html">yes: recurring jobs enqueue ordinary jobs, which can be continued</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/job-chaining.mdx">no, <code>TimeTicker</code> only</a></td>
<td>yes</td>
<td>—</td>
</tr>
</tbody></table>
<p>Before 4.2 Quartz had only <code>JobChainingJobListener</code>: links were not persisted, the follow-up ran on the
parent's node, and it ran even when the parent threw. Now the link is in the store, so a crash between
the parent finishing and the release cannot lose it, and a continuation whose condition was not met is
discarded. See <a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a>.</p>
<h2 id="persistence">Persistence</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Default</td>
<td>in-memory <code>RAMJobStore</code></td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/index.html">none; a storage is required</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/getting-started/installation.mdx">in-memory</a></td>
<td>none for the schedule</td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Scheduling/Schedule/Scheduler.cs">in-memory only</a></td>
</tr>
<tr>
<td>Databases shipped by the project</td>
<td><a href="#/quartz-4.x/db/">SQL Server, PostgreSQL, MySQL, Oracle, SQLite, Firebird</a>, through ADO.NET</td>
<td><a href="https://www.hangfire.io/pricing/">SQL Server and <code>Hangfire.InMemory</code>; Redis (<code>Hangfire.Pro.Redis</code>) is paid</a></td>
<td>EF Core — <a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/what-is-tickerq.mdx">SQL Server, PostgreSQL, SQLite in the docs</a>, <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/README.md">MySQL in the readme</a> — plus Redis</td>
<td><a href="https://github.com/JasperFx/wolverine/tree/V6.64.2/src/Persistence">PostgreSQL, SQL Server, MySQL, Oracle, SQLite</a>, for the message store</td>
<td>—</td>
</tr>
<tr>
<td>Anything else</td>
<td>your own store, or your own <a href="#/quartz-4.x/how-tos/dialect-delegate">dialect</a></td>
<td><a href="https://www.hangfire.io/extensions.html">community packages (PostgreSQL, MongoDB, MySQL, SQLite), officially unsupported</a></td>
<td>your own provider</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>Creating the schema</td>
<td><a href="#/quartz-4.x/quick-start#creating-and-initializing-the-database"><code>ProvisionSchema()</code>, or the DDL yourself</a>; or <a href="#/quartz-4.x/packages/weasel">Weasel, through <code>Quartz.Weasel</code></a>, as Marten and Wolverine do, on every shipped database; or <a href="#/quartz-4.x/packages/entity-framework-core">your own EF Core migrations, through <code>Quartz.EntityFrameworkCore</code></a></td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/using-sql-server.html">automatic unless <code>PrepareSchemaIfNecessary</code> is off</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/entity-framework/migrations.mdx">your own EF Core migration</a></td>
<td><a href="https://wolverinefx.net/guide/durability/">Wolverine provisions its tables</a></td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="the-dashboard-and-what-it-allows-before-you-configure-anything">The dashboard, and what it allows before you configure anything</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>In the box</td>
<td><a href="#/quartz-4.x/packages/dashboard"><code>Quartz.Dashboard</code>, free, fourteen pages</a>; <a href="#/quartz-4.x/packages/dashboard-agent"><code>Quartz.Dashboard.Agent</code></a>: a worker dials out to it over SignalR, opening no inbound port; <a href="#/quartz-4.x/packages/mcp"><code>Quartz.Mcp</code></a>: an MCP endpoint for AI agents, read-only by default, under the same operator roles</td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">in <code>Hangfire.Core</code>, free</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/index.mdx"><code>TickerQ.Dashboard</code>, free</a></td>
<td>none; <a href="https://critterwatch.jasperfx.net/ui/schedule-explorer">CritterWatch's Schedule Explorer</a> is <a href="https://jasperfx.net/news/recurring-jobs-with-wolverine-and-critterwatch.html">free to read; its actions are paid</a></td>
<td>none; <a href="https://www.pro.coravel.net/">Coravel Pro is separate</a></td>
</tr>
<tr>
<td>Who may reach it by default</td>
<td><strong>nobody</strong>: a mapping with neither <code>RequireAuthorization</code> nor <code>AllowAnonymous</code>, under a host with no fallback policy, <a href="#/quartz-4.x/packages/dashboard#production-hardening">fails at start-up</a>, and so does an <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">agent hub</a> with neither tokens nor a policy</td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">local requests only</a>; otherwise implement <code>IDashboardAuthorizationFilter</code></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/authentication.mdx">everyone: <code>AuthMode.None</code> is the default</a></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>Read-only mode</td>
<td>yes, plus a <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">job-type allow-list</a> for scheduling through it; an agent <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">narrows on the worker</a> and refuses every job type until <code>IsJobTypeAllowed</code> is set</td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html"><code>IsReadOnlyFunc</code>, off by default</a></td>
<td>no</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>Best at</td>
<td>the cluster: node check-ins, execution groups, misfires, <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">an interrupt that reaches whichever node runs the firing</a>, an action log; <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">pointed at a database</a>, every scheduler in it without running them, <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">interrupts included</a>; a fleet keyed <a href="#/quartz-4.x/packages/dashboard#identity-is-target-name"><code>target/name</code></a>, <a href="#/quartz-4.x/packages/dashboard#several-processes-whose-schedulers-share-a-name">HTTP targets</a> and store windows beside the local schedulers, and <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">targets on one clustered store as one row</a> whose <a href="#/quartz-4.x/packages/dashboard#cluster">Cluster page</a> reaches each node; <a href="#/quartz-4.x/packages/dashboard#upcoming-fires">every trigger's upcoming fires</a>, <a href="#/quartz-4.x/packages/dashboard#editing-a-trigger">a trigger edited in place</a> or <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">backfilled</a>, <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">filtered listings</a> and <a href="#/quartz-4.x/packages/dashboard#acting-on-a-selection">bulk pause, resume and unschedule</a></td>
<td><a href="https://docs.hangfire.io/en/latest/configuration/using-dashboard.html">the state machine: a page per state, one-click requeue or delete of failed jobs, singly or in bulk</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/dashboard/index.mdx">live SignalR monitoring, editing both ticker kinds, starting and stopping the host</a></td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<p>Hangfire's per-state lists are better for browsing failures by kind, and it requeues any failed job. Quartz's
History page has a <strong>Failed after retries</strong> filter and a <strong>Run again</strong> button on each occurrence that gave up
(<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#when-the-policy-gives-up">When the policy gives up</a>). Run again needs the job
<a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">still stored</a>: a non-durable job is deleted with its last
trigger. The page also filters by result (<em>Succeeded</em>, <em>Skipped</em>, <em>Failed</em>, <em>Cancelled</em>) and by one
job or trigger, and charts runs over time. The Jobs page shows each job's last run, last success and a <em>failing ×N</em> count
from its <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">run status</a>.</p>
<p>One dashboard fronts a fleet. Workers that all run <code>QuartzScheduler</code> list apart when each
<code>AddQuartzHttpClient</code> registration sets <code>HttpClientOptions.Target</code>: <code>w1/QuartzScheduler</code>, <code>w2/QuartzScheduler</code>.
A worker the dashboard cannot dial calls <a href="#/quartz-4.x/packages/dashboard-agent#setup"><code>UseDashboardAgent</code></a> instead, and
the dashboard accepts it with <code>AcceptAgents</code>.</p>
<h2 id="observability">Observability</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Traces</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration">two job spans, thirty-five store spans, <code>Quartz</code> activity source</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/tree/v1.8.25/src/Hangfire.Core">none in the box</a>; the <a href="https://www.nuget.org/packages/OpenTelemetry.Instrumentation.Hangfire">OpenTelemetry community package</a> is pre-release</td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/opentelemetry/index.mdx"><code>TickerQ.Instrumentation.OpenTelemetry</code>: <code>tickerq.job.execute.*</code> spans</a></td>
<td>the bus's message spans, under <a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/WolverineTracing.cs">a <code>wolverine.recurring.occurrence</code> span per occurrence tagged <code>wolverine.schedule.name</code> and <code>wolverine.schedule.occurrence</code></a></td>
<td>none</td>
</tr>
<tr>
<td>Metrics</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">eleven instruments on the <code>Quartz</code> meter</a></td>
<td>none</td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/opentelemetry/index.mdx">none; traces and <code>ILogger</code> events only</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Runtime/WolverineRuntime.cs">yes, Wolverine's meter</a></td>
<td>none</td>
</tr>
<tr>
<td>Health check</td>
<td><a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">in the core package</a>; it can <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">report a job that stopped succeeding</a>, and on a node that routes, <a href="#/quartz-4.x/tutorial/execution-groups#seeing-an-unserved-group">a group no live node serves</a></td>
<td>none</td>
<td>none</td>
<td><a href="https://www.nuget.org/packages/WolverineFx.HealthChecks"><code>WolverineFx.HealthChecks</code>, separate package</a></td>
<td>none</td>
</tr>
<tr>
<td>.NET Aspire</td>
<td><a href="#/quartz-4.x/packages/aspire"><code>Quartz.Aspire</code></a>: a connection name becomes a store with telemetry and health check</td>
<td>none</td>
<td>none</td>
<td>—</td>
<td>none</td>
</tr>
</tbody></table>
<h2 id="trimming-and-native-aot">Trimming and native AOT</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Declared</td>
<td><a href="#/quartz-4.x/how-tos/trimming-and-native-aot#which-packages-say-whether-they-can-be-trimmed"><code>IsAotCompatible</code> on <code>Quartz</code> and seven side packages</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Hangfire.Core.csproj">no</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/TickerQ/TickerQ.csproj"><code>IsAotCompatible</code> on four of six libraries; not the EF Core provider or OpenTelemetry package</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Wolverine.csproj"><code>IsAotCompatible</code></a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Coravel.csproj">no</a></td>
</tr>
<tr>
<td>Checked</td>
<td>two canaries, covering those eight packages, are published natively and <strong>run</strong> on Windows, Linux and macOS on every pull request; a trim or AOT warning against Quartz fails the build, and there is none</td>
<td><a href="https://github.com/HangfireIO/Hangfire/issues/2478">not supported yet</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/tree/c6ed1e7daa90ab3f4c65b40319a153126a910093/samples">an AOT sample publishes natively</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/src/Wolverine/Wolverine.csproj">trim and AOT analyzers, both target frameworks</a></td>
<td>—</td>
</tr>
<tr>
<td>What you must still do</td>
<td><a href="#/quartz-4.x/how-tos/trimming-and-native-aot#name-job-types-as-types">register job types</a> with <code>AddJob&lt;T&gt;</code>; <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#register-the-store-with-the-driver-s-factory">hand over the driver's factory</a>; <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">pass a <code>JsonSerializerContext</code> to <code>AddJsonTypeInfoResolver</code></a> for your job-data and input types</td>
<td>—</td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">pass a <code>JsonSerializerContext</code> via <code>WithJsonContext</code> for payloads</a></td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="target-frameworks">Target frameworks</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Targets</td>
<td><code>net10.0</code>; the maintained <a href="#/quartz-3.x/quick-start">3.x line</a> covers .NET Standard 2.0 and .NET Framework</td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Hangfire.Core.csproj"><code>net451</code>, <code>net46</code>, <code>netstandard1.3</code>, <code>netstandard2.0</code></a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/src/Directory.Build.props"><code>net10.0</code>; 8.x and 9.x lines target <code>net8.0</code> and <code>net9.0</code></a></td>
<td><a href="https://www.nuget.org/packages/WolverineFx/6.64.2"><code>net9.0</code> and <code>net10.0</code></a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/Src/Coravel/Coravel.csproj"><code>net6.0</code></a></td>
</tr>
<tr>
<td>Serializing what is stored</td>
<td>System.Text.Json; Newtonsoft.Json as a <a href="#/quartz-4.x/packages/json-serialization">second serializer</a></td>
<td><a href="https://github.com/HangfireIO/Hangfire/blob/v1.8.25/src/Hangfire.Core/Common/SerializationHelper.cs">Newtonsoft.Json only</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ-UI/blob/main/content/docs/guides/configuration.mdx">System.Text.Json; a <code>JsonSerializerContext</code> when trimmed</a></td>
<td>—</td>
<td>—</td>
</tr>
</tbody></table>
<h2 id="licence-and-price">Licence and price</h2>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET 4.7</th>
<th>Hangfire 1.8.25</th>
<th>TickerQ 10.4.0</th>
<th>Wolverine 6.64</th>
<th>Coravel 6.0.2</th>
</tr>
</thead>
<tbody><tr>
<td>Licence</td>
<td>Apache-2.0</td>
<td><a href="https://www.hangfire.io/pricing/">LGPL v3, or commercial</a></td>
<td><a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/LICENSE"><code>MIT OR Apache-2.0</code></a>, with <a href="https://github.com/Arcenox-co/TickerQ/blob/c6ed1e7daa90ab3f4c65b40319a153126a910093/CLA.md">a contributor CLA</a></td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/LICENSE">MIT</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/LICENSE">MIT</a></td>
</tr>
<tr>
<td>Free tier</td>
<td>everything</td>
<td><a href="https://www.hangfire.io/pricing/">Open: SQL Server and in-memory storage, community support</a></td>
<td>everything</td>
<td><a href="https://github.com/JasperFx/wolverine/blob/V6.64.2/LICENSE">everything in Wolverine</a></td>
<td><a href="https://github.com/jamesmh/coravel/blob/88ea3e892cfa3ce3d50054c7b430f16457b4d919/LICENSE">the library</a></td>
</tr>
<tr>
<td>Paid tiers</td>
<td>none</td>
<td><a href="https://www.hangfire.io/pricing/">Startup $500, Business $1,500, Enterprise $4,500 per organization per year; batches and Redis are Pro, throttling is Ace</a></td>
<td>none; <a href="https://github.com/Arcenox-co/TickerQ/discussions/886">a commercial model proposed on 3 August 2026</a> keeps existing MIT and Apache releases free</td>
<td><a href="https://jasperfx.net/our-products/">none for Wolverine; AI Skills and CritterWatch are paid</a>, though <a href="https://jasperfx.net/news/recurring-jobs-with-wolverine-and-critterwatch.html">CritterWatch's read-only monitoring is free</a></td>
<td><a href="https://www.pro.coravel.net/">Coravel Pro: free for personal use, $299 a year commercial</a></td>
</tr>
</tbody></table>
<h2 id="where-quartz-net-costs-more-than-it-is-worth">Where Quartz.NET costs more than it is worth</h2>
<ul>
<li><strong>The first five minutes are longer.</strong> TickerQ is two registration lines and an attribute; Coravel is
two lines and a fluent chain. Quartz's <a href="#/quartz-4.x/quick-start#the-shortest-thing-that-works">shortest form</a>
is comparable, and a <a href="#/quartz-4.x/tutorial/delegate-jobs">delegate job</a> is one call with the job as a lambda. A
recurring schedule on a database still adds a builder chain, a connection string, a driver package and
a schema.</li>
<li><strong>A schedule costs a row.</strong> With a persistent store, adding a schedule is an <code>INSERT</code> and a round trip,
and each firing costs a few more. TickerQ's in-memory default and Coravel are a dictionary insert. For
thousands of short-lived one-off firings, use
<a href="#/quartz-4.x/how-tos/one-off-job">one durable job per job type with a trigger per firing</a>.</li>
<li><strong>Retry and jitter are opt-in.</strong> Hangfire retries every job by default and spreads the attempts. Quartz
retries nothing until a trigger, a job type (<code>[RetryPolicy]</code>) or the scheduler (<code>UseDefaultRetryPolicy</code>)
names a policy, and waits exactly the policy's waits unless it names a <code>jitter</code>. One line opts a
whole scheduler in.</li>
<li><strong>Routing is by execution group, not by queue.</strong> Hangfire's <code>[Queue]</code>, with servers subscribing to
different sets, routes work. A node
<a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">serves or refuses execution groups</a>,
which is the same shape; a limit on the group bounds how much of it runs at once. What stays different:
there is no per-queue ordering, and the group is on the trigger, not an attribute on the job type.</li>
<li><strong>A message may belong to a bus.</strong> An application already running Wolverine with an outbox, wanting
"publish X every weekday at 03:00", should use Wolverine's schedule rather than a second runtime and
set of tables — <a href="#/quartz-4.x/how-tos/wolverine">Quartz.NET with Wolverine</a> covers both directions.</li>
<li><strong>.NET Framework is 3.x territory.</strong> Quartz 4.x needs .NET 10 or later; Hangfire still ships <code>net451</code>, and is
the only one of the five whose current line a .NET Framework application can take.</li>
</ul>
<p>Choose:</p>
<ul>
<li><strong>Quartz.NET</strong> for stored schedules with calendars, time zones, misfire policies and priorities; a
cluster that fires each trigger on one node; limits counted across nodes; retries held in the store.</li>
<li><strong>Hangfire</strong> for a queue with a state-machine dashboard, retry on by default, or .NET Framework on a
current line.</li>
<li><strong>TickerQ</strong> or <strong>Coravel</strong> for the shortest setup, or many short-lived in-memory firings.</li>
<li><strong>Wolverine's own schedule</strong> when the occurrence is a message in an application already on Wolverine.</li>
</ul>
<h2 id="coming-from-one-of-these">Coming from one of these</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/coming-from-hangfire">Coming from Hangfire</a> — the API mapping, and the semantics that differ</li>
<li><a href="#/quartz-4.x/how-tos/coming-from-tickerq">Coming from TickerQ</a> — the same, shorter</li>
<li><a href="#/quartz-4.x/how-tos/wolverine">Quartz.NET with Wolverine</a> — running both in one host, and deciding which owns a schedule</li>
</ul>
`
})
