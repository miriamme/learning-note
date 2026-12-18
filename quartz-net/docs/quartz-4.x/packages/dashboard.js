// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/dashboard", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Dashboard">Quartz.Dashboard</a>는 <code>Quartz.NET</code> 용 Blazor 대쉬보드입니다. ASP.NET 코어 애플리케이션을 실행하고 그 애플리케이션에 등록 된 스케줄러를 렌더링합니다.</p>
<blockquote>
<p><strong>TIP</strong> 웹 애플리케이션은에서 호스트? 4.8에서 대쉬보드는 자체의 프로그램으로 발송되며, 설정에서 혼자 설정한 경우 <code>quartz-dashboard</code> 도구와 <code>ghcr.io/quartznet/quartz-dashboard</code> 이미지가 있습니다. <a href="#/quartz-4.x/packages/dashboard-host">Dashboard Host</a>를 참조하고 Aspire <code>AppHost</code>에서 실행하려면 <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>을하십시오.</p>
</blockquote>
<h2 id="features">기능</h2>
<p><a href="#/quartz-4.x/packages/dashboard#the-pages">페이지</a>의 밑에 나열된 여섯 개의 페이지.</p>
<ul>
<li>컨테이너의 <code>IQuartzApiClient</code>을 통해 자체 컨테이너의 스케줄러를 읽으십시오. 보통 스케줄러가이 프로세스가 실행되지 않고 구성 할 수 없습니다. 다른 프로세스의 스케줄러는 <code>AddQuartzHttpClient</code>로 등록되어 있습니다. HTTP를 통해 다른 프로세스의 스케줄기를 정면으로 볼 수 있습니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">↗ HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</a></li>
<li>또는 데이터베이스의 모든 스케줄러를 보여줍니다. 프로세스가 아무것도 묻지 않습니다. <code>AttachStore</code>은 공유 저장소에 창으로 각을 발견하고 보여줍니다. 로드밸런서 뒤에 클러스터에 사용하세요. <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">Store-attached 대상</a>을 참조하십시오.</li>
<li>모든 스케줄러는 컨테이너가 알고 있으며 등록이 아직 구축되지 않았습니다 (같은 것과 같이 표시). 그 중의 테이너 스위치와 각 페이지는 다음과 같습니다.</li>
<li>클러스터 인식. 지속적 작업 저장소, 실행보기, 실행 조사 및 노드 목록 전체 클러스터를 커버, 페이지는 그들이 보여지는 말을 말한다.</li>
<li>4.3에서 제어판 : 트리거를 배치하여, 뒤집어, 목록을 필터링하고 선택을 수행하십시오. 4.9에서 모든 내장 유형의 캘린더를 만들고 편집합니다. <a href="#/quartz-4.x/packages/dashboard#editing-a-trigger">↗ 트리거를 편집합니다</a> <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">↗ 트리거를 다시 채우는 것</a> <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">↗ 목록 필터링</a> <a href="#/quartz-4.x/packages/dashboard#acting-on-a-selection">↗ 선택에 대한 행동</a> <a href="#/quartz-4.x/packages/dashboard#calendars">↗ 캘린더</a></li>
<li>실행 역사, 자동 설치 및 연령과 수에 의해 경계. 저장소을 줄이면, 다른 프로세스의 스케줄러가 해당 프로세스에서 읽는 것입니다. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></li>
<li>Quartz 자체의 라이브 이벤트 스트림 : 로컬 스케줄러의 프로세스에서, HTTP API의 원격을위한 이벤트 경로. 페이지는 대쉬보드의 허브로 다시 연결하지 않습니다. 허브는 여전히 제공되며 자신만의 고객을 위해 훈제됩니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">↗ HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</a></li>
<li>3개의 퇴비적 허가 수준: 누가 대쉬보드에 도달, 그들은 볼 일정, 누구든지 아무것도 바꿀지도 모른다. <a href="#/quartz-4.x/packages/dashboard#production-hardening">생산 경화</a>를 참조하십시오.</li>
<li>시간대 선택기와 헤더의 테마 toggle. 절대 시간의 선택 영역에서 렌더링; 마지막 체크인 또는 마지막 실행와 같은 연령도 상대를 보여. 4.9에서 넓은 1400 px의 밑에, 둘 다 우두머리의 맞은편에 조정 단추의 뒤에 있습니다, 그래서 우두머리는 1개의 줄에 지킵니다.</li>
<li>트리게, 4.9에서: 트리거의 페이지는 왜 그것은 피하지 않는, 개요는 주의해야 하는 것을 나열합니다, <a href="#/quartz-4.x/packages/dashboard#cluster">클러스터</a> 페이지는 각 노드의 Quartz 버전을 보여줍니다, 헤더는 이름을 통해 작업 또는 트리거를 찾을 수 있습니다. <a href="#/quartz-4.x/packages/dashboard#why-isn-t-it-firing">↗ 왜 그것을 뽑지 않습니까?</a> <a href="#/quartz-4.x/packages/dashboard#needs-attention">↗ 주의해야 합니다</a> <a href="#/quartz-4.x/packages/dashboard#finding-a-job-or-trigger-by-name">↗ 작업을 찾기 또는 이름에 의해 트리거 설명</a></li>
<li>4.10에서 애플리케이션 내에서 : 측면 바의 상단에 다시 방법, 그리고 모든 탭 제목의 끝에 그 이름. 애플리케이션을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#inside-an-application">↗ 애플리케이션에</a></li>
<li>어떤 프로세스가 4.10에서 페이지를 제공: <code>OpenTelemetry</code>의 <code>host.name</code>과 일반 로그의 엔리커 기록 ( 쿠버네티스의 팟 이름), 그래서 스크린 샷은 그 인스턴스에서 온 것을 말한다.</li>
<li><strong>접을 수 있는 측바.</strong> toggle는 아이콘 레일에 접합니다. 선택은 브라우저에 의해 유지됩니다, 테마와 시간대는: 로컬 저장소 및 쿠키 (<code>qz_sidebar_collapsed</code>, <code>qz_theme</code>, <code>qz_tz</code>), 그래서 페이지는 그들에게 도착.</li>
</ul>
<h2 id="installation">설치</h2>
<p>패키지는 <code>Quartz.AspNetCore</code>을 가져다줍니다.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Dashboard</code></pre>
<h2 id="basic-setup">Basic 설정</h2>
<p>Quartz 구성, HTTP API를 활성화하고 대쉬보드 서비스를 추가합니다.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz();

builder.Services.AddQuartzHttpApi(options =&gt;
{
    options.ApiPath = "/quartz-api";
});

builder.Services.AddQuartzDashboard();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>지도 끝점:</p>
<pre data-lang="csharp"><code>WebApplication app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();

// the dashboard's stylesheet and scripts are static web assets, so something
// has to serve them
app.MapStaticAssets();

app.MapQuartzHttpApi().RequireAuthorization();
app.MapQuartzDashboard().RequireAuthorization();</code></pre>
<p>대쉬보드 UI는 <code>/quartz</code>에서 기본적으로 입니다.</p>
<ul>
<li><a href="#/quartz-4.x/packages/http-api">HTTP API</a>는 선택 사항입니다. 페이지는 로컬 스케줄러를 직접 읽습니다.</li>
<li>4 <code>Add…</code> 통화의 순서는 중요하지 않습니다; 서비스 제공자가 될 때까지 아무 것도 내장되지 않습니다.</li>
</ul>
<p>3개의 파이프라인 선은 주인에 의해 요구됩니다:</p>
<ul>
<li><strong>app.MapStaticAssets()</strong> (또는 이전 <code>app.UseStaticFiles()</code>)는 <code>_content/Quartz.Dashboard/</code>에서 대시보드의 스타일 시트 및 스크립트, 정적 웹 자산을 제공합니다. 그들은 404과 페이지를 응답하지 않고 unstyled 및 inert. <code>.razor</code> 파일이 없으면 <a href="#/quartz-4.x/packages/dashboard#api-only-projects-no-razor-files">&lt;RequiresAspNetWebAssets&gt;true&lt;/RequiresAspNetWebAssets&gt;</a>가 필요하거나 <code>/_framework/blazor.web.js</code>가 누락되어 클릭에 응답하지 않습니다.</li>
<li><strong>app.UseAuthentication()</strong>은 <code>AddAuthentication(…).AddCookie()</code> 또는 <code>OpenID</code> 연결 핸들러와 같은 등록 된 계획을 필요로합니다. Quartz는 인증되지 않습니다. 등록 된 계획이없는 <code>UseAuthentication()</code>는 <code>IAuthenticationSchemeProvider</code>를 다시 시작으로 실패합니다.</li>
<li><strong>.RequireAuthorization()</strong>는 아래 시작 체크를 만족시킵니다.</li>
</ul>
<blockquote class="danger">
<p><strong>DANGER</strong> A mapping는 저자화에 대한 아무것도 시작하지 않는 것이 아니라 대쉬보드는 자체의 인증이 없습니다. 그 페이지 시작, 대기, 종료, 일시 중지, 재시작, 삭제 및 트리거, <code>ReadOnly</code>은 <code>false</code> 기본으로. <code>AddJob</code>는 HTTP API에 따라 요청에서 문자열로 작업의 유형이 걸립니다. <code>Type.GetType</code>가 호스트의 프로빙 경로에 대해 나중에 해결되었습니다. <a href="#/quartz-4.x/packages/quartz-jobs">Quartz.Jobs</a>를 사용하면 문자열이 <code>NativeJob</code>에 도달 할 수 있으며 작업 데이터에서 이름을 시작하는 프로세스가 시작됩니다. unauthenticated 대시보드는 원격 코드 실행입니다. 이행 기록은 또한 각 업무 예외의 메시지를 보여줍니다.</p>
<p>그래서 <code>app.MapQuartzDashboard()</code> 권한이 시작되지 않고, 서버가 리스너를 묶기 전에 실패합니다. 메시지는 세 가지 진술을 명명합니다.</p>
<ul>
<li><code>app.MapQuartzDashboard().RequireAuthorization()</code>는 페이지와 살구 허브를 승인;</li>
<li><code>QuartzDashboardOptions.AuthorizationPolicy</code>는 Blazor 회로와 정적 자산을 더해줍니다. 정책과 역할 기반 권한이 있습니다. <a href="#/quartz-4.x/packages/dashboard#policy-and-role-based-authorization">↗ 정책과 역할 기반 권한 설명</a></li>
<li><code>app.MapQuartzDashboard().AllowAnonymous()</code>은 누구나, deliberately에 봉사합니다.</li>
</ul>
<p>비-null <code>AuthorizationOptions.FallbackPolicy</code>도 체크를 만족합니다. <code>AddQuartzDashboard()</code>를 호출하고 지도가 보이지 않는 애플리케이션입니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> <code>MapQuartzDashboard</code>은 <code>IEndpointConventionBuilder</code>가 페이지와 라이브 일러스트 허브를 덮는 것을 반환하므로 <code>RequireAuthorization()</code>는 전체 대시보드를 다룹니다. 혼자 페이지의 <code>RazorComponentsEndpointConventionBuilder</code>는 허브를 놓고 통합 된 오버로드도 호스트 애플리케이션의 자체 페이지를 도달 할 것입니다.</p>
</blockquote>
<h2 id="options">옵션</h2>
<p><code>AddQuartzDashboard(options =&gt; …)</code>은 10개의 설정을 갖습니다. 스케줄러의 대시보드는 없습니다: 컨테이너의 <code>IQuartzApiClient</code>를 통해 자체 애플리케이션에 등록된 스케줄러를 렌더링합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>DashboardPath</code></td>
<td><code>/quartz</code></td>
<td>UI의 기본 경로; <a href="#/quartz-4.x/packages/dashboard#hosting-under-a-custom-path">사용자 정의 경로 아래 호스팅</a> 참조</td>
</tr>
<tr>
<td><code>ApplicationPath</code></td>
<td>아무도</td>
<td>옆바가 다시 ... 링크가 간다, 4.10에서; 애플리케이션을 참조하십시오 <a href="#/quartz-4.x/packages/dashboard#inside-an-application">↗ 애플리케이션에</a></td>
</tr>
<tr>
<td><code>ApplicationName</code></td>
<td>아무도</td>
<td>그 링크에서, 그 모든 탭 제목의 끝에, 4.10에서</td>
</tr>
<tr>
<td><code>AuthorizationPolicy</code></td>
<td>아무도</td>
<td>페이지, 허브, 회로 및 자산에 대한 정책; 정책 및 역할 기반 권한 참조 <a href="#/quartz-4.x/packages/dashboard#policy-and-role-based-authorization">↗ 정책과 역할 기반 권한 설명</a></td>
</tr>
<tr>
<td><code>SchedulerAuthorizationPolicy</code></td>
<td>아무도</td>
<td>각 스케줄러는 각 스케줄러가 개최됩니다. <a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">한 번에 한 스케줄러</a>를 볼 수 있습니다.</td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td>모든 mutating 동작을 숨기기 (쉼, 이력서, 트리거-지금, 재스케일, unschedule, delete, ...)</td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td>아무도</td>
<td>작업 유형 이름에 전해; <code>UnauthorizedAccessException</code>를 제기 거부; 어떤 작업 유형이 명명 될지도 모른다 <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">↗ 작업 유형이 명명 될 수 있는 좁은 설명</a></td>
</tr>
<tr>
<td><code>HistoryRetention</code></td>
<td>24 시간</td>
<td>다른 값은 역사 <code>Retention</code>을 대체합니다. 실행 역사와 실행을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></td>
</tr>
<tr>
<td><code>HistoryMaxEntriesPerScheduler</code></td>
<td><code>2000</code></td>
<td>다른 값이 역사 <code>MaxEntriesPerScheduler</code>을 대체하는 것</td>
</tr>
<tr>
<td><code>ClusterDetectionInterval</code></td>
<td>1 분</td>
<td>한 클러스터를 앞면 어떻게 하나씩 병합됩니다. <code>null</code>은 결코 병합하지 않습니다. 여러 가지 목표를 뒤에 클러스터를 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></td>
</tr>
</tbody></table>
<p>두 역사 경계와 탐지 간격은 긍정적이어야 합니다 또는 시작 실패; 0 창은 모든 실행을 즉시 잊고 누락 된 역사 플러그인처럼 보일 것입니다.</p>
<blockquote>
<p><strong>TIP</strong>는 <code>AddQuartzHttpClient</code>과 스케줄러가 다른 프로세스 등록자에서 대시보드를 포팅합니다. 대시보드는 로컬 하나 옆에 렌더링됩니다. HTTP를 통해 다른 프로세스에서 스케줄러를 프론트링하십시오. <code>AddQuartzDashboard</code>는 <code>TryAdd</code>로 클라이언트를 등록하므로, <code>IQuartzApiClient</code>를 등록하여 페이지를 읽을 수 있습니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">↗ HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</a></p>
</blockquote>
<h3 id="writing-your-own-iquartzapiclient">자신의 <code>IQuartzApiClient</code>을 작성하는 설명</h3>
<p>구현은 인터페이스의 두 약속을 따라야한다. 배송 된 것과 같은 렌더링 :</p>
<ul>
<li>누락된 것은 <code>KeyNotFoundException</code>입니다. <code>schedulerName</code>를 복용하는 모든 구성원은 알 수없는 스케줄러에 던져; <code>GetScheduler</code>, <code>GetJobDetail</code>, <code>GetTrigger</code> 및 <code>GetCalendar</code> 또한 아이템이 사라질 때 던졌습니다. 대쉬보드의 오류 경계는 잘못된 페이지를 보여줍니다. <code>null!</code>의 반환은 대신 페이지가 잘못되었습니다.</li>
<li><strong>비할 수없는 값은 refusal이 아니라 값입니다.</strong> <code>GetExecutionLimits</code>은 소스가 말할 수 없을 때 <code>ExecutionLimitsDto.CannotReport</code>를 반환합니다. 개요는 "제한 없음"에서 다르게 그려집니다.</li>
</ul>
<p>4.x가 기본 인터페이스 멤버로 추가된 회원은, 그래서 당신의 구현은 컴파일을 유지한다. 기본 신체는 <code>CannotReport</code>과 같은 사용할 수없는 datum을보고; 소스가 응답 할 때 무시. <code>GetJobRunStatus</code>, <code>GetJobRunStatuses</code> 및 <code>QueryExecutionStatistics</code> (4.4), <code>QueryJobRunStatuses</code>, <code>QueryTriggerRunStatuses</code> 및 <code>QueryUpcomingFires</code> (4.9), <code>NotSupportedException</code>을 기본으로 던져, 페이지는 그들이 보여지는 것을 남깁니다. <code>GetUpcomingFireTimes</code> (4.7)는 <code>GetTrigger</code>과 <code>GetCalendar</code>에서 기본으로 계산합니다. <code>QueryUpcomingFires</code>은 트리거 당 읽을 것이므로 안됩니다. <code>GetFireInstanceLog</code> (4.9)는 <code>NotSupportedException</code>을 기본으로 던져, 현재 실행 표시 로그는 그 단어에서 이렇게 말한다.</p>
<h2 id="the-pages">페이지</h2>
<p>모든 6teen은 <code>{DashboardPath}</code> (<code>/quartz</code> by default) 아래이며, 헤더의 피커에서 선택한 스케줄러를 렌더링하므로 스케줄러가 동일한 페이지에서 유지하십시오.</p>
<table>
<thead>
<tr>
<th>페이지</th>
<th>노선</th>
</tr>
</thead>
<tbody><tr>
<td>개요</td>
<td><code>/quartz</code></td>
</tr>
<tr>
<td>작업과 일들</td>
<td><code>/quartz/jobs</code>, <code>/quartz/jobs/{Group}/{Name}</code></td>
</tr>
<tr>
<td>트리거와 1 트리거</td>
<td><code>/quartz/triggers</code>, <code>/quartz/triggers/{Group}/{Name}</code></td>
</tr>
<tr>
<td>캘린더와 한 캘린더</td>
<td><code>/quartz/calendars</code>, <code>/quartz/calendars/{CalendarName}</code></td>
</tr>
<tr>
<td>현재 실행</td>
<td><code>/quartz/executing</code></td>
</tr>
<tr>
<td>Schedulers</td>
<td><code>/quartz/schedulers</code></td>
</tr>
<tr>
<td>클러스터</td>
<td><code>/quartz/cluster</code></td>
</tr>
<tr>
<td>실행 기록과 하나의 실행</td>
<td><code>/quartz/history</code>, <code>/quartz/history/{EntryId}</code></td>
</tr>
<tr>
<td>타임 라인에</td>
<td><code>/quartz/timeline</code></td>
</tr>
<tr>
<td>의제</td>
<td><code>/quartz/agenda</code></td>
</tr>
<tr>
<td>라이브 로그</td>
<td><code>/quartz/live</code></td>
</tr>
<tr>
<td>Action Log</td>
<td><code>/quartz/actions</code></td>
</tr>
</tbody></table>
<p>세부 페이지는 아래 목록에 포함됩니다. 문제의 클러스터에 대한 의미는 <a href="#/quartz-4.x/operations">클러스터 운영</a>에 있습니다.</p>
<p>4.10에서 각 페이지는 브라우저의 탭과 기록 항목, 페이지 먼저: <code>Jobs · Quartz.NET</code>, 그 때 애플리케이션의 이름을 설정할 때. 세부 페이지는 첫 번째 이름을 지정합니다. 키 : <code>reports.nightly · Job</code>, <code>· Trigger</code>, <code>· Calendar</code> 및 작업의 실행, <code>reports.nightly · Execution</code>. 대쉬보드의 문서에는 <code>&lt;title&gt;</code>가 없습니다. 일정와 같은 페이지가 없는 프레임은 <code>Quartz.NET</code>을 읽을 수 없습니다. <a href="#/quartz-4.x/packages/dashboard#inside-an-application">↗ 애플리케이션에</a></p>
<p>페이지는 타이머에 다시 읽거나 요청할 때:</p>
<table>
<thead>
<tr>
<th>페이지</th>
<th>다시 읽습니다</th>
</tr>
</thead>
<tbody><tr>
<td>현재 실행, 실행 기록, 그리고 개요의 실행 수</td>
<td>각 두 번째 설명입니다.</td>
</tr>
<tr>
<td>현재 실행 중인 Show log 대화 상자</td>
<td>두 초마다 열립니다.</td>
</tr>
<tr>
<td>클러스터 및 개요 다른 타일, 실행 그룹 및주의 실패 작업 및 과다 수</td>
<td>5 초마다</td>
</tr>
<tr>
<td>지난 24 시간 동안 개요의 실행</td>
<td>30 초마다</td>
</tr>
<tr>
<td>타임 라인에</td>
<td>작업과 트리거의 작업은 간격을 새로 고침</td>
</tr>
<tr>
<td>작업, 트리거, 달력, 스케줄러, 의제, 그리고 일, 트리거, 달력 또는, 4.9에서, 실행</td>
<td>새로 고침을 누르면, 마지막 업데이트</td>
</tr>
</tbody></table>
<ul>
<li>브라우저 탭이 숨겨져있는 동안 타이머 중지합니다. 탭이 다시 표시되면 페이지가 다시 표시됩니다.</li>
<li>또한 헤더의 스케줄러 상태를 읽습니다. 그래서 개요를 수행하면 상태가 변경되었습니다.</li>
<li>페이지를 떠나는 것은 비행에 읽을 수 있습니다. 읽는 것은 취소됩니다 : 일시 중지 또는 삭제, 마감 및 토스트 및 행동 로그 항목과 같은 전송 된 행동은 여전히 그것을보고.</li>
<li>시간대를 변경하고 페이지를 다시 그리기하고 아무것도 읽습니다. 타임 라인에서, bar tooltips는 다음 새로 고침에 새로운 영역을 가져다줍니다.</li>
</ul>
<p>개요, 작업, 트리거, 실행 역사, 달력, 스케줄러, 일, 트리거, 달력 또는 실행에 실패는 페이지가 마지막으로 읽고 마지막 업데이트 옆에 이야기하는 것을 계속하지 않는 새로 고침, 호버의 이유와. 다음의 답은 마크를 지우는 것을 새로 고침합니다. 아직 오류와 재시를 보여 주지 않는 페이지 만. 4.11에서 작업, 트리거 또는 달력은 작업이 발견되지 않았고, 스케줄러가 말하는 것과 목록에 대한 링크, 그리고 재참고가: 다시 가져갈 수 없습니다.</p>
<p>4.11에서 <code>{DashboardPath}</code>의 주소는 이전 버전에 링크와 같은 페이지와 같은 페이지가없는, 404의 대시보드의 자신의 페이지가 발견되지 않은, 그것의 레이아웃에서, 빈 응답이었다. 파일 확장명과 같은 누락된 스크립트는 일반 404를 유지합니다. 애플리케이션의 Blazor 루트에 통합 된 대쉬보드 ( <a href="#/quartz-4.x/packages/dashboard#integrating-with-an-existing-blazor-server-app">기존 Blazor Server 앱과 통합</a>)는 애플리케이션의 라우터에 알 수없는 주소를 나타냅니다.</p>
<h3 id="overview">개요</h3>
<p><code>/quartz</code>은 스케줄러의 컨트롤, 외부 읽기 전용 모드에 열려 있습니다. 시작, 대기, 일시 중지, 모든 재시작 및 종료. 스케줄러의 상태는 피커 옆에 있습니다. 통제하에, 4.11에서, 주의가 필요합니다, 총은 전방 서. 그런 다음 총 (작업, 트리거, 비행에서 실행, 오류, 노드에서 트리거), 4.11에서 각각은 그것이 계산하는 것을 나열하는 페이지에 대한 링크, 그리고 4 고장 : <a href="#/quartz-4.x/packages/dashboard#needs-attention">↗ 주의해야 합니다</a></p>
<ul>
<li>트리거 상태 histogram: <code>Normal</code>, <code>Paused</code>, <code>Blocked</code>, <code>Error</code> 및 <code>Complete</code> 트리거의 조사. 각 링크는 트리거 페이지에 필터링 된 상태, <code>/quartz/triggers?state=Paused</code>는 어떤 국가. 계산은 쿼리를 계산하므로 비용이 트리거트 계산으로 성장하지 않습니다.</li>
<li>일시적인 그룹: 얼마나 많은 트리거 그룹과 일 그룹은 1개의 도와에서 일시적으로, 일시적으로 paused. 그것은 빈 일시적인 그룹을 너무 계산, 어떤 목록이 표시되지 않고 아무것도의 일반적인 침묵 원인은 실행. <a href="#/quartz-4.x/operations#nothing-is-firing">↗ 아무것도 겨냥하고 있습니다</a></li>
<li>창 내의 <strong>Misfires</strong> 역사는 <code>MisfireRetention</code> 또는 다른 <code>Retention</code>에 대한 실행을 유지, 이는 라벨 이름 (<code>Misfires (last 24 h)</code> 기본). 불 피드가 없는 소스는 dash, 0이 아닙니다. <code>/quartz/history#misfires</code>에 연결; 실행 역사와 실행을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></li>
<li><a href="#/quartz-4.x/packages/dashboard#execution-groups">실행 그룹</a>: 제한, 제한의 범위, 비행 및 나머지 헤드룸에서 실행하는 한 행, 그룹이 여기에 제공 여부, 그룹이 과실에 대한 여부, 경로에 노드에, 그룹이 과다한 상태에 대한, 제한의 범위. <strong>실행 그룹</strong>을 참조하십시오. <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></li>
</ul>
<p>노드 타일은 노드 수를 표시하고, 존재하지 않는 경우, 숫자는 <code>Alive</code>, 빨간색을 돌리십시오. 4.9에서 그것은 혼합 된 버전을 추가, amber, 라이브 노드는 다른 Quartz 버전을 실행하는 동안. 클러스터 페이지에 대한 링크. 비 클러스터는 <code>1</code>를 보여줍니다.</p>
<p>페이지는 최근 <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> 항목에 끝납니다.</p>
<h3 id="needs-attention">주의해야 합니다</h3>
<p>4.9에서 개요는 "지금 잘못되었습니까?" 한 패널에서. 각 부분은 한 번 읽습니다. 한 번 연속으로 아무도 없습니다.</p>
<table>
<thead>
<tr>
<th>부분</th>
<th>주요 기능</th>
<th>읽기</th>
</tr>
</thead>
<tbody><tr>
<td>Overdue 트리거</td>
<td><code>Normal</code> (waiting) 트리거가 그 다음에 5 분 이상, 트리거 페이지로 연결하면됩니다.</td>
<td><code>State = Normal</code>, <code>NextFireTimeBefore</code> 및 <code>Take = 0</code>, 5 초마다 <code>QueryTriggers</code></td>
</tr>
<tr>
<td>관심있는 작업</td>
<td>4.10에서, 주의해야 하는 10의 자갈 작업: 각 작업의 상태 칩, 그리고 왜, 이유 당 칩과 <a href="#/quartz-4.x/packages/dashboard#job-health">↗ 작업 건강</a></td>
<td><code>GetJobHealth</code>, 각 5 초</td>
</tr>
<tr>
<td>Failing 작업</td>
<td>소스가 작업이 주의할 수 없다는 것을 말할 수 없습니다 ( 4.10보다 호스트가 자신의 클라이언트) : 10 작업은 행에서 가장 많은 시간을 실패 ×N에 대한 실패가 실행되고 마지막 실패의 시간과 메시지 <a href="#/quartz-4.x/packages/dashboard#job-run-status">↗ 작업 실행 상태</a></td>
<td><code>QueryJobRunStatuses</code>을 <code>Failing = true</code>로 설명합니다. 5 초마다.</td>
</tr>
<tr>
<td>실행, 24 시간 지속</td>
<td>하루의 실행 통계 차트 : 실행, 성공률 및 실패 <a href="#/quartz-4.x/packages/dashboard#run-statistics">↗ 실행 통계</a></td>
<td><code>QueryExecutionStatistics</code>, 30 초마다 역사의 학대</td>
</tr>
</tbody></table>
<ul>
<li>"Overdue"는 대기 중첩 5 분 이상 실행 시간, 실행 그룹 패널 차단 및 왜 그것을 실행하지 않습니까? 너무 사용하십시오.</li>
<li>주의해야 하는 작업은 Unhealthy를 먼저 평가하고, 그 후, 그들은 실패한 행에서 몇 번이 걸리는지, 다음 최신 실패. 위의 문장은 총을 제공합니다.</li>
<li>실패 작업은 250 이상이 실패 할 때 이름에 의해 첫 번째 250에서 순위; 테이블 위의 문장은 이렇게 말한다.</li>
<li>그 소스가 응답 할 수없는 부분은, 작업 페이지가 열을 나타낸 것처럼 : per-job 상태를 유지하지 않는 역사, 실행되지 않은 소스, overdue 카운트에 대한 4.3 이상 호스트.</li>
<li>그것은 처리에서 동일, HTTP 이상, 에이전트와 창에.</li>
</ul>
<h3 id="finding-a-job-or-trigger-by-name">작업을 찾기 또는 이름에 의해 트리거 설명</h3>
<p>4.9에서 헤더 검색 상자는 어떤 페이지에 작업 또는 트리거를 찾을 수 있습니다. 적어도 두 문자를 입력합니다.</p>
<ul>
<li>선택된 스케줄러의 작업 이름과 트리거 이름(<code>NameContains</code>)를 검색하고, 각각 8까지 검색합니다.</li>
<li>각 결과 링크 페이지에. 모두 같은 텍스트에 의해 필터링 작업 또는 트리거 목록이 열립니다.</li>
<li>300ms에 일시적으로 일시적으로 일시 중지됩니다. 키 입력은 비행에서 여전히 읽을 수 있으므로 마지막 텍스트 만 느리게 답변합니다.</li>
<li>키보드에서: ↓ 그리고 ↑ 결과를 통해 이동, 강조 표시된 것을 열고, 탈출은 목록을 닫고 텍스트를 유지합니다. 상자, 또는 결과 뒤에, 그것을 닫습니다. 초점이 끝을 나타낼 때 보이지만 ↓ 찾을 수 있습니다. 상자는 ARIA combobox이므로 화면 리더가 강조 된 결과를 발표합니다.</li>
<li>화면에 768 px 넓거나 더 적은, 상자는 스케줄러 피커의 밑에 그것의 자신의 행을 가지고 갑니다.</li>
<li>HTTP를 느리게 하는 HTTP를 통해 read는 Target의 client timeout에 의해 경계됩니다.</li>
</ul>
<h3 id="jobs-triggers-and-calendars">작업, 트리거 및 캘린더</h3>
<p><code>/quartz/jobs</code>, <code>/quartz/triggers</code> 및 <code>/quartz/calendars</code>는 검색 가능, 페이지별 목록입니다. 각 행 링크는 세부 페이지에 있습니다.</p>
<table>
<thead>
<tr>
<th>관련 기사</th>
<th>세부 페이지 쇼에</th>
<th>읽기 전용 모드 밖에서 동작</th>
</tr>
</thead>
<tbody><tr>
<td><strong>작업</strong>: 일 세부사항과 열쇠; 4.4에서, 각 일의 마지막 달리는, 마지막 성공 및 실패 ×N <a href="#/quartz-4.x/packages/dashboard#job-run-status">↗ 작업 실행 상태</a></td>
<td><code>JobDataMap</code>, 작업에 가리키는 트리거, 그것의 실행 상태; 4.10에서, 그것의 자신의 작업 타임 아웃 <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a></td>
<td>트리거가, 일시 중지, 재시작, 삭제; 4.9에서, 트리거를 추가 <a href="#/quartz-4.x/packages/dashboard#adding-a-trigger">↗ 트리거를 추가</a></td>
</tr>
<tr>
<td><strong>트리거</strong> : 4.8에서, 단어의 일정, 그리고 다음 및 이전 실행; 4.9에서, 각 트리거의 마지막 실행 및 실패 ×N; 국가, 실행 그룹 <a href="#/quartz-4.x/packages/dashboard#the-schedule-and-fire-times">↗ 일정과 실행 시간</a> <a href="#/quartz-4.x/packages/dashboard#trigger-run-status">↗ Trigger run 상태</a></td>
<td>4.7에서, 그것의 다가오는 실행; 4.8에서, 그것의 표현외의 단어의 일정; 트리거의 <code>JobDataMap</code>, 우선, 달력, 불 명령 및 문턱, 간단한 트리거가 완료에서 측정 여부, 선호 노드, 그것의 재try 정책, 현재 발생에 대 한 retries, 4.10에서 자신의 작업 시간, 그것의 오버랩 정책 <a href="#/quartz-4.x/packages/dashboard#upcoming-fires">↗ 다가오는 실행</a> <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a> <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">↗ 작업을 타이밍</a> <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></td>
<td>일시 중지, 재시작, unschedule, 재설정 오류 상태, 일정 편집기 (4.9, cron 전에 모든 종류의) 및, 4.3에서, 세부 사항 및 백필 편집...; 목록에서, 대량 작업 <a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">↗ 트리거를 재개하는 설명</a> <a href="#/quartz-4.x/packages/dashboard#editing-a-trigger">↗ 트리거를 편집합니다</a> <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">↗ 트리거를 다시 채우는 것</a> <a href="#/quartz-4.x/packages/dashboard#acting-on-a-selection">↗ 선택에 대한 행동</a></td>
</tr>
<tr>
<td>달력: 이름; 4.9에서, 각 사람의 유형</td>
<td>4.9에서 캘린더의 규칙, 그 시간대, 그 밑에 달력 및 얼마나 많은 트리거 사용 그것 <a href="#/quartz-4.x/packages/dashboard#calendars">↗ 캘린더</a></td>
<td>4.9에서 생성하거나 6개의 내장 유형의 일정을 편집합니다. 삭제 <a href="#/quartz-4.x/packages/dashboard#calendars">↗ 캘린더</a></td>
</tr>
</tbody></table>
<ul>
<li><code>?state=</code>는 개요의 histogram 링크가 수행 한 트리거 목록 필터를 엽니다. 다른 모든 필터는 쿼리 매개 변수입니다. 목록을 필터링하십시오. <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">↗ 목록 필터링</a></li>
<li>4.11에서 작업 및 트리거 목록은 각 테이블입니다. 그룹은 자체 행동 (쉼 그룹, 이력서 그룹 및 작업, 트리거 그룹), 작업에 그룹의 상태 및 트리거에 선택 상자와 함께, 그것의 머리에 대한 행입니다. 전체 행이 수행되는 것처럼 세부 페이지에 대한 주요 링크가없고 세부 열이 없습니다.</li>
<li>4.11에서 행은 한 줄의 작업을 가지고 있습니다. 작업의 행은 지금 트리거를 제공하고 Pause, Resume 및 Delete와 함께 굉장한 메뉴를 제공합니다. 트리거의 행은 일시 중지 또는 재량, 어느 쪽이 적용될 수 있으며, 펼치는 메뉴가 없습니다. 클릭이나 입력에 닿을 수 있는 험난한 오픈과 탈출이 닫습니다.</li>
<li>작업, 마지막 성공 및 수증은 창 768에서 939 px로 넓은 방식으로, 그래서 테이블은 그 카드를 적합; 작업의 자신의 페이지는 모두 보여줍니다. 768 px의 밑에 테이블은 그것의 카드 안쪽에 스크롤합니다.</li>
<li>4.9에서 목록은 결코 키가 짧은 것을 잘라. 한도에 대한 열 포장, 먼저 그룹의 점, 그 이름을 내부, 그리고 복사는 그것을 제외하고.</li>
<li>4.3, Pause, Pause 그룹 및 Pause에서 모든 요청은 서명된 사용자 이름과 기록됩니다. 일시적으로는 일시적으로는, 그 페이지와 그 목록 행에, 그리고 일시적인 작업 그룹은 작업 페이지에 기록을 보여줍니다. Reason과 Pausing을 참조하십시오. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">↗ 사유를 기록하며 일시 중지하기</a></li>
<li>4.8에서, 일시 그룹과 이력서 그룹 일시 중지 및 그룹 자체를 다시 시작, 한 호출. 일시 중지 그룹에 추가 또는 트리거는 일시 중지에 온다, 작업 페이지의 그룹 헤더는 일시 중지를 읽고, 이력서 그룹은 그룹 일시 중지를 들어하지만 그것은했다. Trigger 그룹은 여전히 각 작업을 불립니다 : 스케줄러에는 그룹 레벨 트리거가 없습니다.</li>
<li>오류 상태가 <code>ERROR</code> 트리거를 한 번 설정하면 됩니다.</li>
<li>4.11에서 작업의 페이지는 건강과 실행으로 이어지고, 그 트리거, 차트, 그리고 그것의 정의와 <code>JobDataMap</code>을 지속. 트리거의 페이지는 창문 1280 px의 속성 옆에 다가오는 실행를 보여줍니다.</li>
<li>4.11에서 세부 페이지는 상태를 허용하는 작업을 제공합니다. 트리거의 페이지는 Pause 또는 Resume을 보여줍니다. 어느 쪽이든 적용되며 <code>ERROR</code>의 트리거에만 오류 상태를 재설정합니다. 작업의 페이지는 일시 중지를 보여줍니다. 그 트리거 중 하나는 일시 중지되지 않고 재량은 하나; 트리거없이 작업, 또는 주를 말하지 않는 소스, 모두 가져옵니다.</li>
<li>일정 편집기는 저장되기 전에 편집 된 일정의 다음 다섯 실행를 미리보기합니다. 트리거를 재개하십시오. <a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">↗ 트리거를 재개하는 설명</a></li>
</ul>
<h3 id="the-schedule-and-fire-times">일정과 실행 시간</h3>
<p>4.8에서 트리거 목록은 각 트리거의 일정을 단어로 보여줍니다. 트리거의 자신의 시간대 : 매주 수요일 07:00 (미국 / 시카고). 텍스트는 <a href="#/quartz-4.x/tutorial/more-about-triggers#describing-a-schedule">DescribeSchedule</a>입니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>주요 기능</th>
</tr>
</thead>
<tbody><tr>
<td>일정</td>
<td>단어의 일정. Cron 표현 또는 재발성 규칙을 위한 Hover. 모양은 표현 자체를 표시할 수 없습니다.</td>
</tr>
<tr>
<td>다음 실행</td>
<td>대쉬보드의 시간대에 시간이 지남에 따라 얼마나 떨어져 있는지: <code>in 3m</code>. 이미 통과된 시간, 일시적으로 쓰여진 트리거의는 <code>due 2h ago</code> 말한다</td>
</tr>
<tr>
<td>이전 실행</td>
<td>대쉬보드의 시간대에 시간, 그리고 얼마나 오래 전: <code>2h ago</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>스케줄러는 페이지에 설명합니다.</strong> 그것은 한 번에 페이지의 트리거를 읽습니다. HTTP를 통해 스케줄러 또는 에이전트를 통해 자체를 설명하고 같은 요청에 목록에서 텍스트를 보냅니다. <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">↗ 목록 엔드포인트가 페이지에</a></li>
<li>스케줄러, 0.8 이전의 HTTP API 또는 에이전트는 설명이 없으며, 열은 <code>—</code>을 보여줍니다.</li>
<li>트리거의 페이지와 트리거의 작업 테이블은 동일한 텍스트를 보여줍니다. 트리거의 페이지는 그 옆에 표현을 유지합니다.</li>
</ul>
<p>좁은 목록은 창보다는 자신의 너비로 단계에 방법을 제공합니다. 사이드바가 열린 1440 px 창은 1120 px에 대해 목록으로 만듭니다. 트리거의 페이지는 모든 단계가 숨깁니다.</p>
<table>
<thead>
<tr>
<th>보다 더 좁은 목록</th>
<th><a href="#/quartz-4.x/packages/dashboard#trigger-run-status">마지막 실행</a> 없이</th>
<th>With it</th>
</tr>
</thead>
<tbody><tr>
<td>어떤 폭</td>
<td></td>
<td>이전 실행가 없습니다 : 마지막 실행은 트리거의 최신 실행를 날짜</td>
</tr>
<tr>
<td>1440 px</td>
<td></td>
<td>실행 그룹은 숨겨져있다; 트리거의 열쇠는 18rem을 유지합니다</td>
</tr>
<tr>
<td>1300 px</td>
<td>Execution 그룹이 숨겨져 있습니다.</td>
<td></td>
</tr>
<tr>
<td>1200 px</td>
<td></td>
<td>일정은 트리거의 열쇠 아래 이동</td>
</tr>
<tr>
<td>1080 px</td>
<td>이전 실행가 숨겨져 있습니다.</td>
<td>다음 실행의 날짜와 시간은 각각 선을 가지고, 마지막은 좁은 뛰기</td>
</tr>
<tr>
<td>920 px</td>
<td>일정은 트리거의 열쇠 아래 이동</td>
<td></td>
</tr>
<tr>
<td>880 px</td>
<td></td>
<td>마지막 실행이 국가 아래 이동, captioned.</td>
</tr>
<tr>
<td>648 px</td>
<td>테이블 스크롤을 카드 안쪽에</td>
<td>테이블 스크롤을 카드 안쪽에</td>
</tr>
</tbody></table>
<p>마지막 런은 폭을 걸립니다, 트리거의 열쇠, 포장 할 수없는 한 열, 그렇지 않으면 줄 것이다. 그래서 이전 실행가 없으며, 잎이 18rem 이상에서 키를 유지하는 폭. 마지막으로 결코 간다: 그것은 일정이 여전히 작동 여부를 말한다. 4.11 세부 사항 열과 세 가지 작업 버튼은 너비를 가져왔다, 좁은 목록에서 두 개의 행에 싸여, 마지막 실행은 1080 px에서 상태 아래 이동.</p>
<h3 id="upcoming-fires">다가오는 실행</h3>
<p>4.7에서, 각 트리거의 페이지는 그 다음 10 실행 시간, 어떤 트리거 유형.</p>
<ul>
<li>스케줄러는 트리거의 자신의 시간대에서, 달력이 제외되는 것을 더 적은, 그것의 최후까지. HTTP를 통해 스케줄러 또는 에이전트를 통해, 한 번에, <code>fire-times</code> 경로. <a href="#/quartz-4.x/packages/http-api#upcoming-fire-times">↗ 다가오는 실행 시간</a></li>
<li>대시보드의 시간대에 표시된 시간은, 각을 통해 얼마나 긴 (<code>in 12h</code>).</li>
<li>실행을 다시하지 않는 트리거는 말한다 : 이 트리거는 다시 실행을하지 않습니다.</li>
<li>일시적으로, 이때는, 의문은, 의문이, 의문, 의문일수, 의문문일수, 이문일수, 성문일수, 일수, 성문, 성문일, 성문일절, 성문일명, 성문일성, 성문일현, 성문일기, 성문일경, 성문일지, 성문일보, 성문일어, 성문일문일, 성수일, 성문, 이문일, 성서, 성문일주, 성문일대, 성문일</li>
<li>완료에서 측정되는 간단한 트리거는 다음 실행 시간을 나열합니다. 그런 다음 각 실행 완료 후 30 s마다.</li>
<li>패널에서 이렇게 말할 수없는 소스, 페이지의 나머지 여전히 쇼. <code>IsOperationAllowed</code>이 <code>GetTriggerFireTimes</code>를 거부하는 대리인은 1개입니다. 4.7가 넘는 대리인은 트리거에서 곱하고 그 달력 대신에 곱합니다.</li>
<li>cron 편집기의 미리보기는 별도입니다: 그것은 저장되기 전에, 편집 된 표현을 보여줍니다, 그리고 한 번 저장 한 것에서 다른. 읽기 전용 모드는 편집기가 없으며 미리보기가 없습니다.</li>
</ul>
<h3 id="why-isn-t-it-firing">왜 그것을 뽑지 않습니까?</h3>
<p>4.9에서, 모든 트리거의 페이지는 아무것도의 체크를 통해 작동하고 각에 대한 verdict를 제공합니다 : ✓ 벌금, 나는 알고 가치가, ⚠ 다시 개최 할 수 있습니다, 😀 다시 개최, ? 말할 수 없습니다. <a href="#/quartz-4.x/operations#nothing-is-firing">↗ 아무것도 겨냥하고 있습니다</a></p>
<ul>
<li>아무것도 발견되지 : 섹션은 하나의 라인, 아무것도이 트리거를 중지 발견., 그것을 옆에 toggle 뒤에 체크와 함께.</li>
<li>발견 된 것: 섹션은 ⚠ 및 😀 발견, 최악의 첫 번째, 그리고 카운트와 함께 열립니다. 통과 된 체크는 토글 뒤에 있습니다.</li>
</ul>
<table>
<thead>
<tr>
<th>체크</th>
<th>다시 파악합니다</th>
<th>Link 또는 동작</th>
</tr>
</thead>
<tbody><tr>
<td>스케줄러</td>
<td>대기 중이며 시작하거나 종료되지 않습니다. 창의 상태는 클러스터의 체크 인에서 온다</td>
<td>개요</td>
</tr>
<tr>
<td>트리거</td>
<td>그것은 일시적으로 (이러한 경우, 왜), 차단, 완료, 또는 오류. 오류, 원인: 삭제 된 부모, 또는 마지막 실행의 실패</td>
<td>실패 실행을 설명합니다. 오류 상태를 재설정합니다.</td>
</tr>
<tr>
<td>Trigger 그룹, 구인 그룹</td>
<td>그룹은 일시적으로, 그 기록과 함께: 누가 그것을 일시적으로, 언제와 왜</td>
<td>그룹에 좁혀진 목록</td>
</tr>
<tr>
<td>작업의 회계</td>
<td>트리거는 <code>BLOCKED</code>: 작업, 노드를 보유하는 실행를 할 때. 또는 <code>BLOCKED</code>이 아닌 경우 : 자체 실행가 실행되므로 <code>EXECUTING</code>를 읽습니다. <code>BLOCKED</code>을 능숙하지 않고 그 작업은 동시 실행을 허용하지 않으며 다음 실행 시간이 통과되었습니다.</td>
<td>Interrupt를 설명합니다. 현재 실행.</td>
</tr>
<tr>
<td>다음 실행</td>
<td>아무도 없습니다 (그런 끝 시간 통과), 또는 대기 트리거는 5 분이 과거에 그것입니다</td>
<td></td>
</tr>
<tr>
<td>Execution 그룹</td>
<td>한계는 0 또는 도달, 또는 <strong>이 노드</strong>는 그룹을 제공하지 않습니다.</td>
<td>현재 실행을 설명합니다. 클러스터.</td>
</tr>
<tr>
<td>실행 누락</td>
<td>역사는이 트리거의 실행을 기록합니다 : 얼마나 많은, 최신 및 왜</td>
<td>역사에 대한 그것의 불</td>
</tr>
<tr>
<td>Retry</td>
<td>실패한 발생의 재발이 종료되면 표시하고, 때</td>
<td></td>
</tr>
</tbody></table>
<ul>
<li>이 페이지는 로드에 여섯 개의 열을 읽을 수 있으며 새로 고침에 결코 타이머에 결코 결코하지 않습니다. 스케줄러, 일시적인 그룹, 일시적인 그룹 기록, 작업의 실행 (<code>DashboardFireInstanceQuery.Job</code>), 실행 스레드행가 트리거를 붙일 때 자체, 제한이 지배할 때 그룹의 실행, 트리거의 불, 그리고 마지막으로 실행 오류.</li>
<li>"이 노드는 제공하지 않습니다"는 " 노드가 없습니다." 노드는 그들이 제공하는 것에 대해 아무것도 게시하므로 응답 노드에 대해 체크가됩니다. 창과 대상의 클러스터는 routing에 대해 아무것도 말하지 않습니다.</li>
<li>실패는 체크 <code>?</code>을 나타낸다, 다른 체크 스탠드. 그래서 대답 할 수없는 페이지는 다음과 같습니다. 250 개 이상의 일시적 그룹과 함께, 1 개의 250 개 중 그룹은 <code>?</code>이며, 그룹의 카운트가 바닥 인 비행에서 실행 한 페이지보다 더 많은 것입니다.</li>
<li>이 노드는 해당 노드가 제공하지 않습니다. 클러스터링 저장소에 해당 노드만 실행을 붙일 수 있으며, 해당 노드가 존재하지 않는 체크가 없습니다. 아무것도 실행하지 않는 저장소에서, 그리고 체크는 😀.</li>
<li>Interrupt 및 재설정 오류 상태는 자신의 작업을 유지: 읽기 전용 모드에서 숨겨진 및 <a href="#/quartz-4.x/packages/dashboard#operator-roles">역할</a> 아래 각 요구. 허용된 Interrupt는 토스트를 보여줍니다, 체크는 다시 읽고, 버튼은 요청된 인터루프를 읽습니다: 다음 취소 토큰을 확인 할 때 작업 중지.</li>
<li>그것은 처리에서 동일, HTTP 이상, 에이전트와 창에.</li>
</ul>
<h3 id="editing-a-trigger">트리거를 편집합니다</h3>
<p>4.3에서 트리거의 페이지에 대한 세부 정보를 편집합니다. <code>IScheduler.UpdateTriggerDetails</code>을 통해 배치합니다. 실행 시간과 상태는 유지됩니다. 일정 편집기는 재개하는 것입니다. <a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">↗ 트리거를 재개하는 설명</a></p>
<table>
<thead>
<tr>
<th>필드</th>
<th>Takes</th>
</tr>
</thead>
<tbody><tr>
<td>설명, 실행 그룹 설명.</td>
<td>텍스트를 설명합니다. 공백은 그것을 명확하게합니다.</td>
</tr>
<tr>
<td>우선순위</td>
<td>전체 번호</td>
</tr>
<tr>
<td>캘린더</td>
<td>달력 이름, 스케줄러에서 제안; 공백은 그것을 명확하게 합니다</td>
</tr>
<tr>
<td>실행 누락 처리 지침</td>
<td>트리거 가족의 지시에 의해 이름; 5의 아무도에 트리거에 대한 베어 코드</td>
</tr>
<tr>
<td>Retry 정책</td>
<td>저장 된 형태, <code>fixed;3;00:05:00</code>, <code>exp;5;00:00:10;2</code> 또는 <code>list;00:00:05;00:01:00</code>; <code>none</code> 결코 retries; 공백은 작업 유형의 또는 스케줄러의 상속</td>
</tr>
<tr>
<td>Preferred 노드</td>
<td>노드, 첫 노드가 실행을 끄거나 노드 이름을 지정합니다.</td>
</tr>
<tr>
<td>Overlap 정책</td>
<td>5 중 하나; 비활성화, 이유, 트리거에 대한 <code>TriggerBase</code>에서 파생하지 않는</td>
</tr>
<tr>
<td>Misfire 임계값</td>
<td><code>TimeSpan</code>, <code>00:15:00</code>; 공백은 저장소의. 무능, 이유, <code>TriggerBase</code>에서 파생하지 않는 트리거를 위해. 4.6</td>
</tr>
<tr>
<td>작업 시간 아웃</td>
<td><code>"c"</code> 양식, <code>00:10:00</code> 또는 <code>00:00:00</code>의 <code>TimeSpan</code>은 타임 아웃이 없습니다. 공백은 작업의 <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">[JobTimeout]</a> 또는 스케줄러의 기본값을 상속합니다. <code>QRTZ_JOB_TIMEOUT</code>로 트리거의 데이터에 서면; 이 필드는 하나의 장소 편집 세부 사항 보여줍니다. 4.10</td>
</tr>
<tr>
<td>완료에서 측정되는 Interval</td>
<td>간단한 트리거에만 체크 박스 : 완료에서 측정을 참조하십시오. 4.7 <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
</tr>
<tr>
<td><code>JobDataMap</code></td>
<td>추가, 편집 및 제거 항목; 항목 nobody edited 유지 그것의 값과 유형</td>
</tr>
</tbody></table>
<ul>
<li>변경된 것은 전송되는 것. 혼자 남아있는 필드는 다시 작성되지 않습니다.</li>
<li>의 퇴거는 필드 옆에 표시되며, 편집기는 열려 있습니다. 스케줄러는 유지되지 않습니다. 읽을 수없는 우선 또는 재량 정책.</li>
<li>모든 저장은 <code>UpdateTriggerDetails</code>으로 Action Log에 있으며, 사용자와 변경된 (<code>priority 5 → 7; calendar holidays → (none)</code>)로 합니다. 맵 값은 로그가 되지 않습니다.</li>
<li><code>UpdateTriggerDetails</code>가 기본적으로 <code>NotSupportedException</code>을 읽지 못하는 자체의 <code>IQuartzApiClient</code>. 버튼은 그 이유와 함께 사용되지 않습니다.</li>
</ul>
<h3 id="rescheduling-a-trigger">트리거를 재개하는 설명</h3>
<p>4.9에서 트리거의 페이지에 일정을 수정하면 <code>RescheduleJob</code>을 통해 다섯 개의 내장 종류의 트리거를 재개합니다. 4.9 전에, 단지 Cron 트리거가 될 수 있습니다.</p>
<table>
<thead>
<tr>
<th>Kind</th>
<th>필드</th>
</tr>
</thead>
<tbody><tr>
<td>Cron</td>
<td>표현을 설명합니다. 시간대.</td>
</tr>
<tr>
<td>간단한 설명.</td>
<td>간격과 그것의 단위; 얼마나 많은 시간 그것은 첫번째 불 후에 반복합니다, 또는 영원히; 간격이 완료에서 측정되는지 여부</td>
</tr>
<tr>
<td>캘린더 간격</td>
<td>간격과 단위, 초에서 년; 시간대; 일광 절약의 맞은편에 일의 시간을 지키는지, 그리고 그 시간에 존재하는 일 건너뛰기 위하여</td>
</tr>
<tr>
<td>매일 시간 간격</td>
<td>창, 및 까지, 시간; 일; 초, 분 또는 시간의 간격; 얼마나 많은 시간 그것은 창 끝까지 각 일, 공백을 반복합니다; 시간대</td>
</tr>
<tr>
<td>재발견</td>
<td>RFC 5545 <code>RRULE</code>을 설명합니다. 시간대.</td>
</tr>
</tbody></table>
<ul>
<li><strong>일정 변경 만.</strong> 트리거는 복제되어 있으므로 달력, 노드 핀, 우선, 데이터 맵 및 유형이 보관됩니다 (#3294). 다른 유형의 트리거, 다섯의 아무도에서 파생 한, 거부, 그리고 편집기는 말한다.</li>
<li>일정은 필드 옆에 미리 표시됩니다 : 즉, 다음 다섯 실행와 함께, 각 트리거의 자신의 시간 영역에서 그 오프셋, 더 적은 그것의 달력 제외. 미리보기는 저장된 일정이나 수정이 아직 저장되지 않는지 말한다.</li>
<li>잘못된 필드는 다음과 같습니다 : 표현 또는 규칙은 파싱되지 않습니다, 그것이 시작하기 전에 종료 창, 아니 일 ticked, 알 수없는 시간대, 다시 실행을하지 않는 일정.</li>
<li>저장은 먼저 물어. 대화 상자는 트리거가 교체 말한다 : 이전 실행 시간, 실행의 계산 및 폐 구부리가 재설정됩니다. 재개 작업을 참조하십시오. <a href="#/quartz-4.x/how-tos/rescheduling-jobs">↗ 작업 일정 변경</a></li>
<li>일시 중지는, 그 이유와, 누가 물었을 때 (4.11). <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">KeepPause</a>과 함께 편집기 재개요, 그래서 저장소은 대체로 일시 중지를 유지, 일시 중지 또는 다른 연산자를 다시 시작하면서 대화 상자가 열린 스탠드. 4.9 및 4.10에서 대쉬보드는 트리거를 다시 일시적으로 일시적으로 일시 중지했습니다. 4.11 이상 호스트, HTTP 이상 또는 에이전트를 통해, 여전히 그 방법을 일시적으로 일시적으로.</li>
<li>첫 번째 실행는 이제 첫 번째로 편집 된 일정의 첫 번째입니다. 캘린더가 제외되는 것을 덜어, 그래서 긴 사라는 불로 저장되지 않습니다. 간단한 트리거는 그 첫 번째 실행에서 시작, 그 반복 수를 거기에서.</li>
<li>모든 저장은 <code>RescheduleTrigger</code>으로 동작 로그에, 이전과 단어 후 일정.</li>
<li>그것은 HTTP와 에이전트를 통해 프로세스에서 동일, <code>Administer</code> <a href="#/quartz-4.x/packages/dashboard#operator-roles">역할</a>.</li>
</ul>
<h3 id="a-trigger-declared-at-start-up">시작에 선언 된 트리거</h3>
<p>4.9에서, 트리거의 모든 편집기는 스케줄러의 시작 선언 말한다: 시작에 선언: 이 변경은 다음 시작 때까지 지속. 일정 편집기, 그 일정 대화 상자 및 편집 세부 사항 표시.</p>
<ul>
<li><strong>Why.</strong> <code>OverwriteExistingData</code>을 사용하여 기본, 모든 시작은 각 <code>AddTrigger</code> 및 <code>ScheduleJob</code> 등록을 저장 트리거 위에 각 스케줄링 파일, 저장합니다. 시작을 알기. 변화를 유지하기 위해 선언에서 그것을 만들거나 저장 된 트리거를 유지합니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a> <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">↗ 연산자가 변경되는 것을 계속</a></li>
<li><strong>어떤 트리거.</strong> 저장된 복사본을 통해 선언명과 저장소 in-memory 저장소에, 시작을 통해 아무것도 유지, 어떤 선언 트리거. <code>IgnoreDuplicates</code>과 지속점에, 또는 일정 또는 트리거에 대한 4.11 <code>ExistingTriggerHandling.Keep</code>에서, 다음 시작은 저장 트리를 유지, 그래서 편집은 지속되고 아무것도 말했다.</li>
<li><strong>스케줄러가 말할 때만.</strong> 처리에서 HTTP와 에이전트를 통해 4.9: <code>IQuartzApiClient.IsTriggerDeclaredAtStartup</code>. 창, 호스트 또는 에이전트 이상 4.9, 그리고 <code>IQuartzApiClient</code> 자신의 구현 하지 않는, 아무것도 말.</li>
<li>스케줄링 파일을 트리거는 rescan에 추가합니다. 첫 번째 시작 후 계산되지 않습니다.</li>
</ul>
<h3 id="adding-a-trigger">트리거를 추가</h3>
<p>4.9에서, 작업의 페이지에 트리거를 추가하면 그 작업의 새로운 트리거를 저장합니다., 5 종류의 모든, <code>ScheduleJob</code>을 통해 아무 작업도 없습니다. 트리거의 페이지에 중복된 같은 양식을 열고, 그 트리거에서 채워.</p>
<table>
<thead>
<tr>
<th>필드</th>
<th>Takes</th>
</tr>
</thead>
<tbody><tr>
<td>이름, 그룹</td>
<td>트리거의 열쇠; 그룹은 다른 사람까지 일의 유형입니다</td>
</tr>
<tr>
<td>설명</td>
<td>텍스트</td>
</tr>
<tr>
<td>Kind와 Schedule</td>
<td>트리거를 재개하는 분야, 선택된 종류 <a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">↗ 트리거를 재개하는 설명</a></td>
</tr>
<tr>
<td>시작</td>
<td>트리거의 시간대 또는 간단한 트리거의 대쉬보드의 날짜와 시간; 공백은 지금이다</td>
</tr>
<tr>
<td>캘린더</td>
<td>일정에서 제안한 달력 이름</td>
</tr>
<tr>
<td>우선순위</td>
<td>전체 번호, <code>5</code>을 기본으로</td>
</tr>
<tr>
<td>실행 누락 처리 지침</td>
<td>의 가족의 지시, 이름에 의해</td>
</tr>
<tr>
<td><code>JobDataMap</code></td>
<td>트리거의 항목</td>
</tr>
</tbody></table>
<ul>
<li>첫 번째 실행는 현재 이후 일정의 첫 번째이며, 트리거는 시작한다. 이제 뒤에 시작은 그 단계를 유지, 그래서 다른 매일 06:00 에서 1st 숙박에서 같은 날.</li>
<li>중복은 트리거의 복사본은 새로운 키 아래, <code>-copy</code> 기본: 그 일정과 다른 모든 것은 그 중의 실행 그룹과 노드 핀을 운반, 그 종류가 유지되는 동안. 이제 시작, <code>QRTZ_</code> 항목 Quartz는지도로 작성, 그들 중 추적 부모, 왼쪽. 페이지는 복사로 이동합니다.</li>
<li>쉼표는 오픈한 양식에 표시됩니다. 이름 필드에 이미 사용중인 키는 물론, 스케줄러가 필드 위에 붙지 않습니다.</li>
<li>모든 추가는 <code>ScheduleTrigger</code>으로 Action Log에 있으며, 단어와 그 작업의 일정이 있습니다.</li>
<li><strong>작업이 생성되지 않습니다.</strong> 타입의 이름을 갖는 작업은 그 유형이, <code>NativeJob</code> 포함, 에이전트가 기본적으로 하나씩 거부합니다. 코드에서 작업을 저장; 대쉬보드는 트리거를 추가합니다.</li>
<li>그것은 HTTP와 에이전트를 통해 프로세스에서 동일, <code>Administer</code> <a href="#/quartz-4.x/packages/dashboard#operator-roles">역할</a>.</li>
</ul>
<h3 id="backfilling-a-trigger">트리거를 다시 채우는 것</h3>
<p>4.3에서, <a href="#/quartz-4.x/how-tos/backfill">Backfill</a>... 트리거의 페이지에는 과거의 범위에서 일정을 실행합니다. 슬롯 당 1개의 발포. Backfill을 참조하십시오.</p>
<table>
<thead>
<tr>
<th>필드</th>
<th>Takes</th>
</tr>
</thead>
<tbody><tr>
<td>From, To</td>
<td>대시보드의 시간대에 날짜와 시간; 에서 포함되지 않습니다. 마지막 날까지 기본으로</td>
</tr>
<tr>
<td>Spacing</td>
<td>실행 사이에 <code>hh:mm:ss</code>; 0이 함께 시작합니다</td>
</tr>
<tr>
<td>Max 슬롯</td>
<td>가장 범위가 붙을 수 있습니다; <code>1000</code> by default</td>
</tr>
</tbody></table>
<ul>
<li>대화 상자는 범위 변경으로 슬롯을 계산합니다. 트리거의 캘린더가 적용됩니다.</li>
<li>슬롯은 자체의 트리거 아래에서 실행되며 <code>backfill:{group}.{name}@{slot}</code>. 4.9에서 트리거의 View Execu history lists its slots with it, 그리고 슬롯의 실행 페이지 링크 뒤 트리거로 다시 백필의.</li>
<li>refusal은 오픈한 대화 상자에서 표시됩니다. 현재는 다음과 같은 슬롯이 허용됩니다.</li>
<li>모든 백필은 <code>BackfillTrigger</code>으로 동작 로그에, 사용자와, 범위와 카운트 (<code>2026-09-01T00:00:00Z to 2026-09-02T00:00:00Z: 24 slots, 20 scheduled, 4 already scheduled</code>).</li>
<li>읽기 전용 모드가 버튼을 숨깁니다. 첨부된 저장소에 창을 다시 채울 수 있습니다. 슬롯은 모든 노드가 저장 실행를 공유합니다.</li>
<li><code>Backfill</code>가 기본적으로 <code>NotSupportedException</code>을 읽지 못하는 자체의 <code>IQuartzApiClient</code>. 버튼은 그 이유와 함께 사용되지 않습니다.</li>
</ul>
<h3 id="calendars">캘린더</h3>
<p>4.9에서 캘린더 페이지는 자체 규칙을 보여 주며, 그 유형을 읽으며 캘린더 페이지는 6가지 내장 유형의 모든 것을 만듭니다. 4.9 페이지가 텍스트로 캘린더 속성을 나열하기 전에, 뿐만 아니라 cron 달력을 만들 수 있습니다.</p>
<table>
<thead>
<tr>
<th>타입</th>
<th>캘린더 세부 사항 표시</th>
<th>편집기가 걸립니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>HolidayCalendar</code></td>
<td>그 날짜, 그 주일마다 각각</td>
<td>날짜 선택 및 추가, 각 날짜 옆에 제거, 그리고 몇 날짜는 <code>yyyy-MM-dd</code>로 선을 과거로</td>
</tr>
<tr>
<td><code>AnnualCalendar</code></td>
<td>일 년마다 제외되는 일의 월별 그리드</td>
<td>같은 그리드에서 진드기; 2 월은 29을 계산합니다. 그리드는 한 탭의 중지입니다. 화살표 키는 일, 홈과 달의 끝으로 이동하고, 공간 진드기</td>
</tr>
<tr>
<td><code>WeeklyCalendar</code></td>
<td>일주일의 일, 진드</td>
<td>ticks; 새로운 것은 토요일과 일요일과 함께 시작합니다. 유형은</td>
</tr>
<tr>
<td><code>MonthlyCalendar</code></td>
<td>달의 일, 진드.</td>
<td>진드기를 설명합니다, 1에서 31.</td>
</tr>
<tr>
<td><code>DailyCalendar</code></td>
<td>범위, 그리고 그것이 거꾸로 인 여부: 범위는 그 다음 포함 된 날의 일부</td>
<td>시작과 두 번 필드로 끝, 두 번째, 그리고 inversion</td>
</tr>
<tr>
<td><code>CronCalendar</code></td>
<td>표현과 다음 5 개의 스팬은 제외</td>
<td>표현식을 설명하고, 타입으로 미리</td>
</tr>
</tbody></table>
<ul>
<li>모든 달력은 그 시간대, 그 일 및 시간은 읽습니다. cron 스팬은 오프셋과 함께 보여줍니다. 새로운 캘린더는 UTC에서 시작되며, 영역은 편집기의 필드입니다.</li>
<li>아래 달력 (<code>CalendarBase</code>)은 아래에서 그려져 레벨에 의해 레벨을 뽑습니다. 각은 달력 안에 저장된 복사본입니다. 다른 이름의 밑에 저장된 달력을 대체하는 것은 그것을 바꾸지 않습니다. 이 문서는 그대로 유지된다.</li>
<li>N 트리거 링크에 의해 사용은 달력에 의해 필터링 트리거 목록. 숫자는 트리거가 읽지 않고, 로드 및 새로 고침에 한 개입니다. 달력 트리거는 아무 링크도 없이 어떤 트리거에 의해 사용되지 않습니다. <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">↗ 목록 필터링</a></li>
<li>목록은 각 달력을 한 번에 입력하여로드 및 새로 고침시 8 번 이상 200 명 이상의 일정 목록이 없습니다. 사용자 정의 유형과 같은 읽을 수없는 캘린더는 hover의 이유와 읽을 수없는 serializer가 없습니다.</li>
<li>휴가, 연중, 주간 또는 월별 캘린더 아무것도  ticked는 저장되기 전에 주의 — 그것은 아무것도 제외합니다.</li>
<li>저장 된 캘린더에 저장은 먼저 묻고, 많은 트리거가 그것을 사용하는 방법을 말한다. 새 달력 (<code>AddCalendarRequest.UpdateTriggers</code>)에 대한 각 한 다음 실행 시간을 재조정하고 업데이트하십시오. 다음 실행 시간이 다 떨어지면 새로운 달력이 제외됩니다.</li>
<li>자신의 달력 유형은 유형 이름과 설명을 보여 주며 코드를 편집합니다. 페이지는 속성을 읽지 않습니다. 일반 <code>BaseCalendar</code>은 동일합니다.</li>
<li>모든 저장은 <code>CreateCalendar</code> 또는 <code>ReplaceCalendar</code>로 동작 로그에, 유형과, 교체, <code>updateTriggers=true</code> 또는 <code>false</code>.</li>
<li><code>AddCalendar</code>, <code>Administer</code> 작업; 읽기는 <code>View</code>입니다. 읽기 전용 모드는 편집기를 숨깁니다.</li>
</ul>
<h3 id="filtering-the-listings">목록 필터링</h3>
<p>4.3에서, 모든 <code>TriggerQuery</code>에 의해 트리거 페이지 필터는 할 수 있습니다 : 그룹과 이름 (콘텐츠), 일 (그룹과 이름, 정확히), 달력, 상태, 그리고 다음 실행 전에. 읽을 수 있습니다. 피스팅은 변하지 않습니다.</p>
<ul>
<li><p><strong>4.9에서, 모든 목록의 필터는 하나의 카드입니다.</strong> 빠른 필터는 상단에 있습니다. Triggers 모든 주, 오류, 실행 및 Awaiting, 프레스에 적용. 이 필드는 대부분 그들 아래 사용, 나머지는 더 많은 필터 뒤에, 그들 중 하나가 적용 될 때, 링크에 의해 사용되는 달력으로:</p>
<ul>
<li>Triggers: 일, 달력 및 다음 실행 전에; 4.11에서 또한 주, 모든 상태와 함께, 이는 제공되지 않는 상태가 빠른 필터가 적용되지 않는 경우 열립니다.</li>
<li>실행 역사: 예외 유형, 결과 및 기원.</li>
<li>타임라인: 페이지 당 행, 작업 새로 고침 및 트리거 새로 고침.</li>
</ul>
</li>
<li><p>각 필터는 쿼리 매개 변수이므로 필터링 목록은 링크입니다. <code>/quartz/triggers?jobGroup=reports&amp;jobName=export&amp;state=Paused</code>.</p>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>필터</th>
</tr>
</thead>
<tbody><tr>
<td><code>group</code>, <code>name</code></td>
<td>포함.</td>
</tr>
<tr>
<td><code>jobGroup</code>, <code>jobName</code></td>
<td>일 일과는 설명합니다. 둘 다 또는 하지.</td>
</tr>
<tr>
<td><code>calendar</code></td>
<td>달력의 이름</td>
</tr>
<tr>
<td><code>state</code></td>
<td><code>TriggerState</code> 이름</td>
</tr>
<tr>
<td><code>before</code></td>
<td>ISO 8601 즉시 그것의 상쇄; 분야는 더 우두머리의 시간대에서 그것을 보여줍니다</td>
</tr>
</tbody></table>
</li>
<li><p>그룹별 작업 페이지 필터와 이름으로 (콘텐츠), <code>?group=</code> 및 <code>?name=</code>.</p>
</li>
<li><p>HTTP API가 4.2 이상인 대상은 <code>before</code>을 무시합니다. 대쉬보드 스팟은 필터를 제외하고 필터를 떨어뜨리고 그 필드를 소멸합니다.</p>
</li>
<li><p><code>JobDataMap</code> 값에 필터가 제공되지 않습니다. 지도는 연속 blob이며, 열이 저장 할 수 없습니다.</p>
</li>
</ul>
<h3 id="acting-on-a-selection">선택에 대한 행동</h3>
<p>4.3에서 각 트리거 행에는 체크 박스와 각 그룹의 헤더가 있습니다. 선택은 선택된 Pause, 선택된 이력서 및 선택된 일정을 제공합니다.</p>
<table>
<thead>
<tr>
<th>행동</th>
<th>작성된 설명입니다</th>
<th>HTTP에</th>
</tr>
</thead>
<tbody><tr>
<td>일시 녹음 아무것도: 아니 이유 유형, 아무도에 서명</td>
<td><code>IScheduler.PauseTriggers(keys)</code> : 한 호출</td>
<td><code>POST …/triggers/keys/pause</code></td>
</tr>
<tr>
<td>Pause는 이유 또는 서명된 사용자를 기록합니다</td>
<td><code>PauseTriggersWith(keys, details)</code> : 한 호출, 4.4에서</td>
<td><code>reason</code> 및 <code>requestedBy</code>로 <code>POST …/triggers/keys/pause</code></td>
</tr>
<tr>
<td>이력서</td>
<td><code>ResumeTriggers(keys)</code></td>
<td><code>POST …/triggers/keys/resume</code></td>
</tr>
<tr>
<td>확인 후 Unschedule</td>
<td><code>UnscheduleJobs(keys)</code></td>
<td><code>POST …/triggers/unschedule</code></td>
</tr>
</tbody></table>
<ul>
<li>일시적 프롬프트는 전체 선택에 대해 한 번 묻습니다.</li>
<li>행은 연기가 멈출 때까지 체류하지 않았다: 사라, 이미 일시 중지, 일시 중지되지, 또는 스케줄러가 말했다. 소멸된 선택의 토스트는 왜, 4.10에서: 2 선택된 트리거의 Paused 0. Refusion: 동결을 변경, 감사가 준 또는 그것을 필요로하는 역할을. <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">↗ 각 변경 사항을 감사 합니다</a></li>
<li>각 키는 하나의 행 동작 이름 아래 자체 동작 로그 항목을 가져옵니다. 선택 중 하나로 표시. <a href="#/quartz-4.x/packages/dashboard#action-log">↗ Action Log</a></li>
<li>필터를 적용하거나 선택을 취소합니다. 읽기 전용 모드는 체크 박스가 없습니다.</li>
</ul>
<h3 id="continuations">후속 작업</h3>
<p>오염은 다른 트리거의 발포를 기다리는 트리거입니다. 그것은 deliberately 자체에 불지 않습니다. <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></p>
<ul>
<li>트리거 목록은 오류 및 실행에 따라 <strong>Awaiting</strong> 빠른 필터를 가지고 있습니다.</li>
<li>대기는 국가 열에 자신의 색상을 가지고, 각 대기 행은 트리거를 대기, hover에 대한 공개 결과와.</li>
<li>세부 페이지는 부모와 연결 한 후 계속됩니다.</li>
<li>제거 된 부모는 링크없이 지명되고 더 이상 예정되지 않습니다. 트리거는 <code>ERROR</code>에서 다음; 오류 상태가 실행, 실행 시간을 방출하는 것은있다.</li>
<li>해제 또는 재설정 트리거는 아무것도 기다릴 수 없으며 필드를 보여줍니다.</li>
</ul>
<h3 id="currently-executing">현재 실행</h3>
<p><code>/quartz/executing</code>에는 실행 당 1개의 줄이 있습니다: 일, 트리거, 노드, 실행 그룹, 불 시간, 뛰기 시간 및 진전. 그것은 불 성분 명부작성, 그래서 persistent 일 저장소으로 전체적인 송이를 커버합니다; <code>Node</code>는 실행를 소유하는 기계입니다.</p>
<ul>
<li><p><strong>Progress</strong>는 <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#report-progress">ReportProgress</a>에서 막대, 비율 및 작업의 메시지입니다. 보고하지 않은 필자는 돌진을 보여줍니다. 저장소에서 읽혀 있으므로 저장소에 넣은 창이 너무 보여 주며, 두 번째로 작업을 추적 할 수 있습니다.</p>
</li>
<li><p>실행 시간의 밑에 요청된 Interrupt는 다른 노드를 멈출 것을 요청했습니다. 그것은 실행 끝까지 체재합니다; 노드는 그것의 다음 체크에서 작동합니다. 4.7에서, <code>FireInstance.InterruptRequestedUtc</code>에서 읽으십시오.</p>
</li>
<li><p>중단은 1개의 발포, 일의 각 발포가 아닙니다. 이 문제는 <code>[DisallowConcurrentExecution]</code> 없이 일하는 것에 대한 문제이며, 비행에서 여러 가지가 있습니다.</p>
</li>
<li><p>각 중단은 실행 인스턴스와 노드로 동작 로그에 기록되며, 그 런닝이 아닌지. <a href="#/quartz-4.x/packages/dashboard#action-log">↗ Action Log</a></p>
</li>
<li><p>과거는 트리거의 실행 역사를 엽니다. 실행는 한 번 그것의 자신의 실행 페이지를 얻습니다. 실행 중, 표시 로그는 다음과 같습니다. <a href="#/quartz-4.x/packages/dashboard#execution-history">↗ 실행 기록 설명</a></p>
</li>
<li><p>노드가 다른 노드의 체크 인 스윕이 끝날 때까지 머물러있는 피링은 결코 떨어져 있지 않습니다. Fired 트리거를보십시오 : backlog 또는 누출. <a href="#/quartz-4.x/operations#fired-triggers-backlog-or-leak">↗ Fired 트리거 backlog 또는 누출</a></p>
</li>
</ul>
<h4 id="following-a-running-firing-s-log">실행중인 firing의 로그</h4>
<p>4.9에서, 행에 로그를 표시는 마지막으로 읽기 이후 로그를 읽는 대화 상자를 엽니다., 두 초마다 열릴 때마다. 라인은 <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">UseExecutionLogCapture()</a>이 유지되며, 실행를 실행하는 과정에서 읽습니다. 이 것, HTTP 대상 뒤에 호스트, 또는 에이전트.</p>
<table>
<thead>
<tr>
<th>대화 상자가 말한다</th>
<th>언제</th>
<th>다음</th>
</tr>
</thead>
<tbody><tr>
<td>다음 설명합니다 · 12 라인 · 업데이트 14:02:31.</td>
<td>실행 및 그 스케줄러 캡처</td>
<td>두 초에 다시 읽습니다. 뒤에, 그것은 한 번에 4 개의 더 많은 페이지를 읽습니다.</td>
</tr>
<tr>
<td>아직 로그를 하지 않습니다.</td>
<td>실행를 설명하고 아무것도 기록했다.</td>
<td>두 초에 다시 읽습니다. 로그 박스는 첫 번째 라인과 나타납니다.</td>
</tr>
<tr>
<td>일시 중지 · 4 새로운 라인 아래와 최신 점프</td>
<td>최신 줄을 스크롤합니다.</td>
<td>그것은 읽고 당신의 장소를 유지, 실행 끝 후에도. 최신으로 점프는 기록에 초점으로 다시; 그래서 아래로 스크롤</td>
</tr>
<tr>
<td>[7 줄은 그들이 보일 수 전에 떨어졌다: ...], 로그에서</td>
<td>캡처는 두 번의 읽기 사이에 떨어졌다 : 그것은 그것의 최신 <code>MaxLines</code>과 <code>MaxBytes</code>를 유지</td>
<td><code>ExecutionLogCaptureOptions.MaxLines</code>을 더 빨리 로그 작업</td>
</tr>
<tr>
<td>실행 종료. 이것은 기록 된대로 로그입니다.</td>
<td>firing의 자체 노드가 더 이상 실행되지 않습니다.</td>
<td>그것은 실행 인스턴스가 5 번까지 id, 두 초 떨어져, 뒤에 기록 된 행에 대한 기록을 읽고, 전체에서 행 로그를 보여줍니다, 그 마지막 읽기 후 기록 된 줄, 실행 시간으로 기록. 로그 아웃을 떠난 목록은 데이터베이스 역사의 수행과 같이: 마지막으로 읽기 후 로그가 기록된 라인과, 실행 페이지에 있습니다. 행 없음: 트리거의 과거 실행. 역사가 없습니다. 이 스케줄러는 역사가 없으므로 로그가 실행 후 보관되지 않습니다. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></td>
</tr>
<tr>
<td>이 스케줄러는 그 발포의 로그 라인을 유지 ...</td>
<td>스케줄러가 <code>UseExecutionLogCapture()</code>을 호출하지 않습니다.</td>
<td>그것을 중지합니다.</td>
</tr>
<tr>
<td>노드 B는이 실행를 실행하고, 이 표적은 노드 A를 도달 ...</td>
<td>대상은 노드가 피링을 실행하지 않습니다. 로드밸런서 뒤에</td>
<td>중지합니다. 노드 B의 자신의 대상을 엽니다.</td>
</tr>
<tr>
<td>이 대시보드가이 실행되는 과정이 없습니다 ...</td>
<td>저장 위치 창, 또는 클러스터 노드 회원 대상 앞 <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">↗ 어떤 창을 할 수 없으며 할 수 없습니다</a></td>
<td>그것을 중지합니다.</td>
</tr>
<tr>
<td>이 대상이 4.9보다 Quartz 이전을 실행합니다. ...</td>
<td>호스트 또는 에이전트는 그런 루트가 없습니다.</td>
<td>그것을 중지합니다.</td>
</tr>
<tr>
<td>3이 행에 읽을 수 없던 후 중지</td>
<td>3 개의 읽기를 연속 실패합니다.</td>
<td>다시 <strong>Retry</strong>를 읽습니다.</td>
</tr>
</tbody></table>
<ul>
<li>이 줄은 지금까지 머물 때 읽었습니다. 과거 2,000 그것은 최신 유지, 아래 [배터 라인은 실행 페이지에 한 번 실행 끝].</li>
<li>로그는 최신 라인에 머물; 스크롤, 그것은 당신의 장소를 유지. 화면 리더는 모든 라인 또는 카운트하지 않는 국가 변경을 듣고.</li>
<li>종료는 행의 쇼 로그에 초점을 맞출 수 있습니다, 또는 행이 사라질 때 페이지의 헤더에.</li>
<li>재스트는 새로운 실행이며, 그 자체의 행과 쇼 로그가 있습니다.</li>
<li><code>View</code>을 실행하는 세부 사항으로 필요로 합니다: 캡처하는 스케줄러는 실행된 실행의 줄을 누구든지 볼 수 있습니다, 또는 역사 유지하지 않는.</li>
<li>페이지를 닫거나, 읽고 중지합니다. 그것은 행동 로그에 없습니다.</li>
<li>대상 클러스터는 한 줄의 노드를 프론트링하는 회원에게만 묻습니다. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></li>
</ul>
<h3 id="schedulers">Schedulers</h3>
<p><code>/quartz/schedulers</code>는 함대입니다: 스케줄러 당 한 줄은 콘테이너가 알고, 건축되거나 아닙니다, 스케줄러 당 1개는 표적을 통해서 도달했습니다. <code>ISchedulerRegistry</code>를 읽습니다. <code>AddQuartz("acme", …)</code>에 등록 된 스케줄러가 아직 해결되지 않은 상태에 나열되지 않았습니다. 목록은 그것을 구축하지 않습니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>어떤 것</th>
</tr>
</thead>
<tbody><tr>
<td>Target</td>
<td>스케줄러가 발견된 곳: HTTP 대상, 에이전트, 첨부된 저장소, 클러스터의 <code>a+b+c</code>. 이 프로세스를 위한 돌진</td>
</tr>
<tr>
<td>관련 기사</td>
<td><code>this process</code>, <code>HTTP</code>, <code>agent</code>, <code>store</code> 또는 <code>cluster</code></td>
</tr>
<tr>
<td>스케줄러</td>
<td>내장할 때, 예를 들어 id가 있는 경우와 연결</td>
</tr>
<tr>
<td>상태</td>
<td>상태에 대해 설명합니다. <code>last seen</code> 에이전트.</td>
</tr>
<tr>
<td>Nodes</td>
<td>클러스터의 회원 수; 다른 클러스터 노드 쿼리, persistent 클러스터 저장소의 만 물었다</td>
</tr>
<tr>
<td>작업 저장소, 스레드, 실행 이후, 작업 실행, 버전</td>
<td><code>SchedulerMetadata</code>에서; 클러스터의 요약 작업은 구성원을 통해 실행</td>
</tr>
</tbody></table>
<p>행은 대상에 의해 정렬, 이 프로세스는 먼저, 그 다음 이름에 의해.</p>
<ul>
<li>스케줄러를 선택하여 헤드러의 피커와 같이 개요를 엽니다.</li>
<li>등록은 아무것도 내장되지 않습니다. 피커는 회색을 보여줍니다, 그래서 시작을 실패한 10ant는 볼 수 있습니다.</li>
<li>그런 등록이 활성화 된 스케줄러가됩니다 (그것은 단지 하나, 또는 실행 하나가 종료되었습니다), 개요는 생성되지 않았습니다.</li>
<li>헤더의 피커 그룹은 대상에 의해 동일한 행을합니다. 이 프로세스는 먼저, 대상 당 하나의 그룹입니다. 선택은 <code>qz_scheduler</code> 쿠키에 기억됩니다. 더 이상 목록이 더 이상 나타나지 않는 것이 존재하는 첫 번째 스케줄러로 돌아갑니다.</li>
</ul>
<h3 id="cluster">클러스터</h3>
<p><code>/quartz/cluster</code>은 선택한 스케줄러 클러스터의 노드당 한 줄을 가지고 있으며, 각 5 초마다 새로 고침된 시간을 가집니다. 따라서 캘거리는 페이지가 표시됩니다.</p>
<ul>
<li>열: 예를 들어 id, state, Quartz 버전, 마지막 체크인, 체크 인 간격, 실행 <code>Acquired</code> 및 <code>Executing</code>, 및 봉사: <code>all</code>, <code>only reports, (no execution group)</code> 또는 <code>all but gpu</code>, 노드의 여정에서. Nodes는 저장소에 아무것도 게시하므로 응답 노드 만 단일 대상에 대한 항목과 나머지는 dash를 보여줍니다. 여러 대상 뒤에 클러스터의 경우, 각 회원의. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></li>
<li>응답 노드가 표시됩니다 (이 노드).</li>
<li>4.9 <strong>버전</strong>: 노드가 체크인 행을 (<code>ClusterNode.QuartzVersion</code>)로 각인한 것.<ul>
<li>4.6 이상: 행에는 스탬프가 없습니다. 노드는 4.6에서 스탬프합니다.</li>
<li>보고되지 않음: 호스트 응답은 4.9 이상이며 버전이 없습니다.</li>
<li>체크 인 행이있는 저장소은 노드의 자체 버전과 나머지를 위해 돌진을 보여줍니다.</li>
</ul>
</li>
<li>라이브 노드가 서로 다른 버전 이름을 실행하는 동안 배너는 각 버전의 노드를 실행합니다. 노드가 4.6 이상 살면서 노드와 그 버전의 이름을 딴데, 각 데이터베이스에 비용을 어떻게 의미하는지 말했습니다. 동시 실행을 허용하는 모든 라운드는 <code>TRIGGER_ACCESS</code> (event <code>3517</code>)를 가지고 있으며, 그 실행의 중단 요청은 절대 응답되지 않습니다 (<code>3520</code>). 그것은 데이터베이스에 따라 아무것도 주장. 실행 배포를 업그레이드하십시오. <a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">↗ 운영 중인 배포 환경 업그레이드</a></li>
<li>state (<code>Alive</code>, <code>Overdue</code> 또는 <code>Failed</code>)는 <code>IScheduler.QueryClusterNodes()</code>의 verdict이며, 같은 저장소의 복구 스위퍼 용도를 사전 사전 처리합니다. 의미, 그리고 <code>Failed</code> 노드가 간단히 나열되어 있고, 바니시: Check-in, 노드 상태 및 장애 발생 및 클러스터를 읽는 이유. <a href="#/quartz-4.x/operations#check-in-node-states-and-failover">↗ Check-in, 노드 상태 및 실패</a> <a href="#/quartz-4.x/operations#reading-the-cluster">↗ 클러스터를 읽는 설명</a></li>
<li>비 클러스터링 저장소는 빈 테이블을 보여주는 대신 말한다: 유일한 노드는이 것입니다.</li>
<li>체크 인 간격은 각 노드의 자신의 구성입니다. Verdicts는 응답 노드의 시계를 사용하므로 스쿠레드 시계 두 노드가 제 3에 대해 동의 할 수 있습니다.</li>
<li>여러 가지 대상 뒤에 클러스터를 들어, 두 개의 더 열: 각 노드를 프론트, 시작, 대기, 종료 및 <strong>Interrupt</strong> 버튼이 그 대상의 자신의 키를 통해 전송. Interrupt는 노드가 실행되는 것을 중지합니다. 노드의 대상이 없는 정면은 돌진을 보여줍니다. <code>ReadOnly</code>는 단추를 숨깁니다. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></li>
</ul>
<h3 id="execution-history">실행 기록 설명</h3>
<p><code>/quartz/history</code>: 노드가 실행할 때마다 행을 한 줄, 그것이 시작된 방법, 노드 필터, 창, 시간 동안 실행의 차트를 열 수 있는 그림의 선, 그리고 불분명한 섹션. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">실행 이력과 실행 누락</a>의 밑에 세부사항.</p>
<p>4.10에서 이 프로세스의 메모리에 보관되면 스케줄러가 클러스터링됩니다. 이 노드의 실행을 보여주는 것은, 각 노드의 (<code>UseExecutionHistory()</code> persistent store)를 볼 수 있는 방법을 보여줍니다. 노드 필터의 모든 노드는 이 노드를 읽습니다. 타임라인은 동일합니다. HTTP 대상 또는 에이전트를 통해 대쉬보드는 역사가 유지되는 곳을 말할 수 없습니다. 그래서 아무것도하지 않습니다.</p>
<p><code>/quartz/history/{EntryId}</code>에 각 행의 실행 시간 링크, 실행의 자신의 페이지 : 작업, 트리거, 노드, 실행 시간, 발생은 그것이 시작, 결과, 요약, 왜 랜, 시도, 그것의 예외 - 유형, 그것이의 모든 실패에 대한 링크, 그 다음 그것이 말했다 - 실행 인스턴스 ID, 미터의 테이블, 그리고 그 스케줄러가 그들을 캡처 할 때 기록 된 줄. 그것은 단지 읽기, 그래서 읽기 전용 모드는 변경되지 않습니다. <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">↗ 작업의 로그 라인을 유지</a></p>
<h3 id="timeline">타임 라인에</h3>
<p><code>/quartz/timeline</code> 플로트 완료 및 현재 실행 시간은 축에 실행. 행은 선택한 창에 ran 작업에만 존재합니다. 각 작업은 트리거 당 하나의 트랙을 보여줍니다 (바와 곧 실행 마커와 함께).</p>
<p><strong>창과 팬.</strong> 창은 10 분에서 7 일까지 실행됩니다. 페이지는 가장 최근의 활동을 보여주는 창에 열립니다. 이전 / 더 새로운 이동이 눈에 보이는 범위; 팬드보기는 <code>pan=</code> 오프셋 (초) URL에 추가합니다.</p>
<p><strong>Filters.</strong> 작업 그룹, 페이지 당 행, 창, 그리고 팬은 쿼리 매개 변수입니다; 페이지 당 행은 4.9에서 더 많은 필터 뒤에 있습니다. 이름 필터는 URL에 없습니다. 그것은 로컬로 작업 이름 일치. Trigger 이름은 <code>NameContains</code>를 가진 1 <code>QueryTriggers</code>를, 500의 결과에 넣었습니다 사용합니다. 캡이 히트되면 트리거 이름 일치가 부당 할 수 있습니다. 모든 눈에 보이는 행에 일치하는 일 이름.</p>
<p>작업 새로 고침 / 트리거 새로 고침. 두 개의 독립적 인 재생 간격, 4.9에서 더 많은 필터와 로컬 저장에 브라우저 당 저장, 자주 페이지 재로드를 제어 :</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>재로드가 무엇인지</th>
<th>기본값</th>
<th>Storage 키</th>
<th>옵션</th>
</tr>
</thead>
<tbody><tr>
<td>작업이 새로 고침</td>
<td>Bar, Headers, 그리고 곧 마크</td>
<td><code>30s</code></td>
<td><code>qz-timeline-jobs-refresh</code></td>
<td><code>30s</code>, <code>1 min</code>, <code>5 min</code>, <code>Off</code></td>
</tr>
<tr>
<td>Triggers 새로 고침</td>
<td>바와 라이브 실행; 실행가 종료 될 때 헤더</td>
<td><code>5s</code></td>
<td><code>qz-timeline-triggers-refresh</code></td>
<td><code>5s</code>, <code>10s</code>, <code>30s</code>, <code>1 min</code>, <code>5 min</code>, <code>Off</code></td>
</tr>
</tbody></table>
<p>루프가 해제되면, 그룹/페이지/window/pan 변경, 그리고 트리거 동작이 여전히 모두 다시 로드됩니다. 탭이 숨겨져있는 동안 루프가 멈추지 않고 다시 볼 때 다시로드됩니다. 더 헤더 배지는 트리거를 새로 고침 간격을 반영합니다. 역사가 창에 500 개 이상의 실행을 반환하면 페이지는 최신 500 실행을 말한다.</p>
<p><strong>Collapse.</strong> 작업 그룹 및 개별 작업 행 붕괴; 브라우저는 로컬 저장 (<code>qz-timeline-collapsed</code>, <code>qz-timeline-collapsed-jobs</code>)에서 모두 기억합니다. 붕괴 작업은 트리거 트랙을 다시 확장 할 때까지 숨깁니다. 작업 헤드 및 상태 평방 숙박이 눈에 띄게 있습니다.</p>
<p><strong>작업 및 트리거 작업.</strong> 각 작업 행은 동작 메뉴를 운반합니다. — <strong>Trigger now</strong>, <strong>Pause</strong> 또는 <strong>Resume</strong>, <strong>Delete</strong> — Jobs listing과 일치합니다. 일시 중지는 열에 어떤 살아있는 트리거가 일시적으로 쓰지 않을 때 나타납니다; 각 살아있는 트리거는 일시적으로 일시적으로 쓰지 않는 경우에 재량; 행이 단지 orphan 막대기만 있을 때도. 각 트리거의 행은 지금, 일시 중지, 재시작, 오류, <strong>Unschedule</strong>, Triggers 목록으로 동일한 허가 규칙을 따르는 것을 나릅니다. 일시 중지는 선택적 이유를 묻는다. 삭제 된 트리거의 Orphan 바는 <strong>Pause</strong>, Unschedule 또는 지금 실행하지 않습니다. 4.11에서 메뉴는 굉장한 버튼입니다 작업과 트리거 행이 있습니다: 그것은 탈출에 닫습니다 또는 그 옆에 클릭, 타임 라인의 헤더 및 스크롤 박스 더 이상 잘라.</p>
<p><strong>작업 상태.</strong> 각 작업 행은 사각형 상태 표시 (trigger rows use circles)를 나릅니다: 어떤 살아있는 트리거가 계획될 때 녹색 (보통), 각 일시적인 트리거는 일시적으로, 어떤 실행할 때 violet든지, 과실/잠금될 때 또는 일 자체가 사라질 때. 아직도 창에서 실행되는 삭제 된 작업은 미싱 붉은 광장, 작업 링크 및 작업 작업 작업 - 창에서 나이까지 역사 막대 만.</p>
<p><strong>Back.</strong> Timeline appends <code>from=timeline</code> 및 현재 창, 그룹, 팬, 페이지 및 pageSize에서 작업, 트리거 또는 실행을 엽니 다. 그 페이지에 다시 링크는 그보기를 복원합니다. 작업 또는 트리거 페이지는 작업 또는 트리거 목록에서 열지 않은 타임 라인 백 링크 (그리고 다른 <code>from=</code>가 설정되지 않는 한 모든에 다시 링크). <code>from=</code>가 없는 실행 페이지는 역사로 돌아갑니다.</p>
<p><strong>역사 없이 먼 스케줄러.</strong> 스케줄러가 다른 프로세스에서 실행되고 HTTP API는 실행 기록을 제공하지 않습니다. 페이지는 메시지가 없거나 트리거 헤더 또는 다가오는 실행가 없습니다.</p>
<p>타임 라인은 여전히 각 행의 곧 실행를 읽습니다. 그것은 의제의 한 번 읽지 않습니다.</p>
<h3 id="agenda">의제</h3>
<p><code>/quartz/agenda</code> (4.9)는 창에서 모든 트리거의 모든 실행를 나열하고, 처음, 시간별 그룹화하고, 그 중에서 선택을 일시 중지합니다. 02:00과 04:00 사이에 실행을 박탈하고, 그것을 일시 중지해야합니까?</p>
<table>
<thead>
<tr>
<th>무엇</th>
<th>어떻게</th>
</tr>
</thead>
<tbody><tr>
<td>창의성</td>
<td>다음 시간, 오늘 휴식, 다음 24 시간 (기본값), 다음 7 일, 또는 에서 및, 헤더의 시간대에 읽으십시오. 7 일, 다음 30 일 이내에 종료. 끝은 제외됩니다. 이 밖에서 창은 헤더의 영역에서 페이지에 거부되며, 고정 될 때까지 아무것도 목록으로 열 수 없습니다.</td>
</tr>
<tr>
<td>필터</td>
<td>트리거 그룹, 포함</td>
</tr>
<tr>
<td>이름 *</td>
<td>미리 설정은 URL (<code>next-hour</code>, <code>rest-of-today</code>, <code>next-24-hours</code>, <code>next-7-days</code>)에서 <code>preset=</code>이며, 다시 다시 다시 <code>from</code>을 다시 다시 다시 다시로드 또는 공유 링크로 계산했습니다. 유형 창은 <code>from</code> 및 <code>to</code>이며, 그대로 유지됩니다. <code>group</code>은 하나에 보관됩니다.</td>
</tr>
<tr>
<td>읽기</td>
<td>부하, 변화에 그리고 새로 고침. 타이머에 절대: 한 번에 읽는 모든 불 임의 트리거에</td>
</tr>
<tr>
<td>시</td>
<td>제목의 페이지 옆에 태그로 헤더의 영역은 다음과 같습니다. 유럽 / 헬린키 (UTC + 02 : 00)의 시간. 반복 된 가을 시간은 2 시간이며, 각 오프셋으로 라벨링됩니다. 건너 뛰는 봄 시간은 none이 없습니다.</td>
</tr>
<tr>
<td>제품정보</td>
<td>시간, 트리거, 일, 단어의 일정, 상태, 실행 그룹</td>
</tr>
<tr>
<td>미국</td>
<td>창에서 모든 트리거는 어떤 국가에서 목록으로 만들어집니다. 일시적으로, 차단되거나 과실 트리거의 불은 목록으로 만들어지고 이렇게 말하십시오</td>
</tr>
<tr>
<td>완료 시각을 기준으로 반복하기</td>
<td>트리거의 다음 불만, 행이 말한다</td>
</tr>
</tbody></table>
<p>실행는 트리거가 저장되는 곳을 계산하고, 적용된 캘린더: 로컬 스케줄러, 이 과정에서 저장 창, HTTP 대상 뒤에 호스트, 또는 에이전트, 한 번에 읽습니다. 대상 클러스터는 선호하는 회원에게 묻습니다. <code>QueryUpcomingFires</code>을 구현하지 않는 자체의 데이터 소스는 대신 메시지를 가져옵니다.</p>
<p><strong>Caps.</strong> 1,000 불. 모자가 목록으로 잘라 때, 페이지는 말한다: 첫 번째 1,000 실행을 표시, 까지 Tue 03:14. 창문의 옆 실행가 나열되지 않습니다 : 창을 좁은 또는 그룹에 의해 필터. 창에서 10,000 개 이상의 트리거가 거부되며 그룹 필터를 naming합니다. 달력이 누락된 트리거는 꺼지고 계산됩니다. 그룹 필터의 밑에 빈 창은 필터를 이름과 명확한 그룹을 제안합니다.</p>
<p>선택된 일시 중지 및 선택된 재량, Operate와 함께, 선택한 실행의 트리거에 행동, 각 한 번: 2개의 트리거 선택 (3개의 실행). 그들은 목록의 상단에 머물러있다. 이 시간 선택은 1 시간의 실행을 선택합니다. 일시 중지는 트리거, 첫 10 그리고 얼마나 많은, 이유를 요청하고 다시 시작 될 때까지 트리거를 일시 중지 말한다: 아무것도 윈도우가 종료 될 때 그들을 다시, 각 트리거의 불 명령은 그것을 놓은 실행로 무슨 일이 일어나는지 결정. 둘 다 Triggers listing의 열쇠 세트 통화, 트리거 당 활동 기록 입장과 더불어 입니다. 까지는 일시 중지가 없습니다.</p>
<p><strong>가장 중요한 것은 무엇입니까?</strong> 의제는 일정의 시간을 나열합니다. 과도한 트리거의 Misfire 취급, <code>[DisallowConcurrentExecution]</code>, 실행 그룹 제한, 대기 및 노드 실행가 계정으로 촬영되지 않습니다. 오버듀트 트리거는 창이 시작된 후 일정의 시간에 나열됩니다. 목록은 읽음의 것입니다.</p>
<h3 id="live-logs">라이브 로그</h3>
<p><code>/quartz/live</code>은 Quartz의 이벤트 스트림에서, 발생으로 스케줄러의 이벤트를 보여줍니다. <code>AddQuartzDashboard()</code>는 <code>AddQuartzSchedulerEvents()</code>을 호출합니다. 컨테이너의 모든 스케줄러에 하나의 게시자를 설치합니다. 페이지는 스크린에 스케줄러에 가입합니다.</p>
<ul>
<li>모든 이벤트는 노드를 지정합니다. 스케줄러는 노드로, 이 프로세스에서 HTTP 대상을 통해, 에이전트를 통해 노드의 이벤트를 혼자 스트리밍합니다. 4.10에서 클러스터링 된 한 페이지를 말한다. 노드를 명명 : 노드의 이벤트 ... 만. 클러스터 대상은 회원의 스트림을 병합하고, 페이지는 각 회원의 이벤트를 말한다, interleaved. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></li>
<li>원격 스케줄러에는 API 이벤트 루트를 통해 피드를 읽습니다. API가 이전하는 대상은 idle을 찾는 대신 그렇게 말합니다. <a href="#/quartz-4.x/packages/http-api#the-event-stream">↗ 이벤트 스트림</a></li>
<li>각 행은 일을, 트리거, 발포, 런타임 및 outcome 보여줍니다.</li>
<li>14 종류의 도착; 13 개의 표시 (심부는 소모됩니다). 헤더에서 유형 필터. 중단 된 손가락 및 트리거 - 오류 종류는 4.1에서 새로운 것입니다.</li>
<li>그것은 라이브 뷰, 로그가 아닙니다 : 페이지가 열릴 때 시작되며 최신 100 이벤트를 유지하고 다시로드를 살아 있지 않습니다. <a href="#/quartz-4.x/packages/dashboard#current-limitations">현재 제한</a>을 참조하십시오.</li>
<li>페이지는 자체의 연결이 없으므로 대쉬보드의 경로만 전달하는 프록시 뒤에 작동합니다. SignalR 허브는 여전히 제공되고 자신의 고객을 위해 먹여있다. 프록시는 <code>{DashboardPath}/hub</code> 만 그에 전달해야 합니다.</li>
<li>클라이언트는 <code>JoinScheduler(key)</code>을 호출하여 스케줄러의 이벤트를 수신합니다. 대시보드는 그룹에 가입하지 않고 아무것도받지 않습니다. 다시 한번 가입하면 목록이 표시됩니다. 4.8에서, 그 스케줄러가 목록으로 된 동안 끝나는 스트림은 1 분 이내에 다시 구독되므로 클라이언트가 수신을 계속합니다. 동일한 표적의 밑에 적은 대리인은 보통 케이스입니다.</li>
</ul>
<h3 id="action-log">Action Log</h3>
<p><code>/quartz/actions</code>은이 과정을 통해 수행 된 목록, 최신 첫 번째 : 시간, 표면이 통해왔다, 스케줄러, 사용자 (4.3에서), 행동, 대상, 어디 착륙, 성공, 어떤 메시지. 그것은 "이를 일시 중지. 4.4에서, 일시적으로 주어진 이유는 <code>reason: …</code>로 메시지를 나타낸다.</p>
<ul>
<li>비아 (4.9)는 표면이 말한다 : 이 대쉬보드의 버튼, <a href="#/quartz-4.x/packages/http-api">HTTP API</a>는 HTTP API에 대한 요청을 대쉬보드 호스트의, <a href="#/quartz-4.x/packages/mcp">MCP 엔드포인트</a>의 도구에 대 한 동일한 프로세스에 매핑,. 모든 API 변경 및 역할에 대한 모든 refusal은 콜러의 이름과 작업의 이름 (<code>PauseTrigger</code>); MCP 변경 및 MCP 변경 거부는 같은 방법으로 입력되며 MCP를 통해 읽는 것은 아닙니다. 그 이름은 배지를 아래에 표시하고, 긴 한 줄에 잘라, 그리고 클라이언트로 도구 끝에서 전체에서, 명시된대로: MCP의 <code>clientInfo</code> (<code>claude-code/2.1</code>), 또는 <code>User-Agent</code>의 첫 번째 제품 토큰. 화면 리더는 (고정되는 것과 같이) 그것을 읽습니다. 클라이언트는 고객의 자신의 주장이며 아무것도 결정합니다. 정체성은 사용자입니다. 테이블 위의 비아 필터는 혼자 한 표면을 읽습니다. <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">↗ HTTP API</a></li>
<li>API 항목의 메시지는 대쉬보드의 자체 버튼이 작성된 것입니다. 일시 중지의 <code>reason: …</code>, 백필의 범위 및 슬롯은 트리거-현재에 작업 데이터와 함께 일부 작업을 수행했습니다. <code>{ "applied": false }</code>의 대답은 달리는 것을 발견한 중단, 대쉬보드가 하나에 들어갑니다 것과 같이, 입력되지 않습니다.</li>
<li>저장소은 전체적으로, 스케줄러와 표면의 마지막 250 작업을 보유. 페이지는 선택한 스케줄러를 대상으로 가장 최근 100개의 결과를 보여 주며 필터를 통과합니다. 바운드 스크립트는 250에서 대쉬보드의 자신의 항목을 밀어 할 수 있습니다.</li>
<li>다른 노드와 다른 대쉬보드의 동작은 여기에 있지 않으며, 다시 시작을 살아남지 않습니다. API 동작은 <code>9007</code> 이벤트로 기록되며, <code>9009</code>로 refusal을 합니다. 4.10에서 페이지는 제목에 따라, 프로세스를 명명하고, 개요의 최근 관리자 작업은이 프로세스를 말한다. 감사 등록으로 모든 작업을 추가 할 수 있습니다 또한 애플리케이션의 감사에 넣습니다. <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">↗ 각 변경 사항을 감사 합니다</a></li>
</ul>
<p><strong>각 행동이 착륙 한 곳 :</strong></p>
<ul>
<li>스케줄러의 기원은 행에 태그입니다. <code>Remote</code>은 다른 프로세스에 추가합니다. 그 스케줄러는 동작을 수행했습니다. 스케줄러의 키는 도구 끝에서 한 줄에 짧은 절단입니다. 1600 px의 절단은 더 좁고 태그는 표시되지 않고 읽습니다. 그래서 1440 px의 각 열이 적합합니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">↗ HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</a></li>
<li>노드 로컬 동작은 노드를 도달했습니다. 실행, 시작, 대기, 종료.</li>
<li>클러스터 전체 동작 (트리거를 뚫고, 일을 삭제) 이름 노드: 모든 노드를 묶는 저장소를 썼다.</li>
<li>이 브라우저 세션은 결코 나열되지 않은 표시되지 않습니다.</li>
</ul>
<p>모든 항목은 애플리케이션의 <code>ILogger</code>를 통해 <code>Information</code>에 기록됩니다 : 성공에 <code>9100</code>, 실패에 <code>9101</code>, 방문자, 행동, 대상 및 스케줄러를 구분, <code>(origin …, node …)</code>로 종료. 운영자 역할 거부는 <code>Warning</code>의 페이지 및 이벤트 <code>9118</code>에 다시 융합되며, 필요한 역할이나 감사자가 주어진 이유와 <code>9119</code> 이벤트가 필요합니다. 이 복사는 재시작을 살아남습니다. 연결 오프닝 및 결산은 <code>Debug</code> (<code>9102</code>, <code>9103</code>)에 기록됩니다. 로그인 이벤트 <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a> <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">↗ 각 변경 사항을 감사 합니다</a> <a href="#/quartz-4.x/log-events">↗ 로그 이벤트</a></p>
<p>방문자는 <code>ClaimsPrincipal.Identity.Name</code>, 또는 <code>(anonymous)</code>는 <code>AllowAnonymous()</code>로 매핑 된 대쉬보드에 대한 모든 항목이 인증되지 않을 때입니다.</p>
<h2 id="execution-groups">실행 그룹</h2>
<p>개요 패널은 스케줄러의 한계(<code>IScheduler.GetExecutionLimits</code>)에 비행에서 실행되는 실행에 참여하므로 구성 천장은 UI에서 볼 수 있습니다.</p>
<ul>
<li>두 개의 서류가 있습니다. 예약은 실행 스레드행 실행과 같은 슬롯을 보유합니다. 수집 필터는 그것을 계산합니다.</li>
<li>숫자는 원시점과 함께 클러스터를 가로지르며, 실행 목록이 있기 때문에, 인문점이 노드의 저장이 있습니다. 패널은 범위를 명명하고 클러스터 전체 수에 비해 노드-경로 제한을 플래그 (각 노드는 그 한계의 자체 사본을 적용합니다).</li>
<li><code>other groups</code>은 규칙, 물통이 아닙니다. 그것은 각 무제한 그룹을 자신의 관용을 제공합니다, 그래서 아무것도 그것에 대해 비행에. A 그룹은 이렇게 말합니다. 그것은 ungrouped 물통을 결코 덮지 않으며, 스케줄러 일치합니다.</li>
<li><strong>파생된 그룹은 레테르를 붙입니다.</strong> <a href="#/quartz-4.x/tutorial/execution-groups#letting-the-trigger-group-stand-in">UseTriggerGroupWhenUnset</a>을 사용하면 실행 그룹이 트리거 그룹 이름을 딴 그룹에 속하지 않는 트리거가 제한됩니다. 패널이 해결하고 동일한 방식으로 표시됩니다.</li>
<li>제한을 보고 할 수없는 스케줄러는 <code>IQuartzApiClient</code> 또는 <code>IScheduler</code>에 대해 알려지지 않습니다.</li>
<li><strong>경로가 2개 더 열을 얻는 노드.</strong> 스케줄러가 <code>ServedExecutionGroups</code> 또는 <code>RefusedExecutionGroups</code>를 보고할 때, 패널은 목록이 무엇인지, 어떤 항공편이든 관계없이 모든 노선 그룹을 나열하고 여기에 Served (<code>✓</code> 또는 <code>—</code>) 및 <strong>Overdue</strong>를 추가합니다. <code>Normal</code>는 그룹의 트리거가 5 분 전에, 하나의 트리거 쿼리를 새로 고침 당. 5 분은 대쉬보드가 저장소의 불 임계값을 알지 못하기 때문에 고정 된 숫자입니다. 임계값의 상태 검사 측정. 이 노드가 제공되지 않는 것을 오버듀트로 그룹은 여기에 제공하지 않습니다. 노드가 실행되는 것을 확인합니다. 아무것도 경로를 지정하는 노드는 추가 쿼리가 없으며 추가 열을 표시하지 않습니다. <a href="#/quartz-4.x/configuration/reference#health-check">↗ 상태 검사</a></li>
</ul>
<h2 id="the-schedulers-the-dashboard-covers">스케줄러를 대시보드 커버에</h2>
<p><code>AddQuartzDashboard()</code>는 <code>AddQuartzExecutionHistory()</code> 및 <code>AddQuartzSchedulerEvents()</code>를 호출합니다. Quartz의 실행 레코더 및 이벤트 게시자를 컨테이너의 모든 스케줄러로 설치하면 <code>ConfigureAllQuartzSchedulers</code>를 통해 전화 주문.</p>
<ul>
<li><code>AddQuartz("acme", …)</code>에 등록 된 스케줄러는 라이브 로그와 기본값처럼 기록이됩니다.</li>
<li>각 스케줄러는 각 인스턴스를, 그 이름으로 초기화합니다. 두 피드는 스케줄러 생성에 속성입니다.</li>
<li><code>DashboardHistoryPlugin</code>과 <code>DashboardLiveEventsPlugin</code>는 여전히 공개되고 <code>quartz.plugin.*.type</code> 키에 이름을 붙일 때 작업이지만 여기에 등록되지 않습니다. 각 실행에 기록된 쌍의 옆에 하나 등록하거나, 각 이벤트를 두 번 밀어.</li>
<li>덮인 스케줄러는 스케줄러 페이지에 있습니다. 모든 등록, 내장 또는 아닙니다. <a href="#/quartz-4.x/packages/dashboard#schedulers">↗ Schedulers</a></li>
</ul>
<h2 id="fronting-a-scheduler-in-another-process-over-http">HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</h2>
<p><code>AddQuartzHttpClient</code> (<a href="#/quartz-4.x/packages/http-client">HTTP 클라이언트</a> 참조)와 다른 프로세스에서 스케줄러를 등록하고 로컬 나타날 수 있습니다.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

// The credential and the timeout are the HttpClient's: the dashboard adds nothing of its own.
// A short timeout matters — every page reading this scheduler waits on it.
builder.Services.AddHttpClient("quartz", client =&gt;
{
    client.BaseAddress = new Uri("https://scheduler.internal/quartz-api/");
    client.Timeout = TimeSpan.FromSeconds(10);
    client.DefaultRequestHeaders.Add("X-Api-Key", "…");
});

// The scheduler's name has to be the one the target goes by: it is in every route.
builder.Services.AddQuartzHttpClient("QuartzScheduler", "quartz");

builder.Services.AddQuartzDashboard();</code></pre>
<p>대상은 HTTP API (<code>app.MapQuartzHttpApi()</code>)를 맵해야 하며, 여기에 주어진 이름은 일정의 이름을 반드시 해야 합니다.</p>
<table>
<thead>
<tr>
<th>페이지</th>
<th>HTTP에</th>
</tr>
</thead>
<tbody><tr>
<td>개요, 작업, 트리거, 달력, 현재 실행, 클러스터</td>
<td>API의 경로를 통해 읽습니다.</td>
</tr>
<tr>
<td>모든 행동 (쉼, 이력서, 트리거 지금, 재스케일, 편집, 대량, 삭제)</td>
<td>대상 스케줄러에 의해 수행, 그 과정에서</td>
</tr>
<tr>
<td>실행 기록 설명.</td>
<td>목표의 자신의 역사</td>
</tr>
<tr>
<td>라이브 로그</td>
<td>대상의 자신의 이벤트; 경로에 대한 대상이 너무 오래 말한다</td>
</tr>
<tr>
<td>Schedulers와 header의 Picker</td>
<td><code>Remote</code>로 나열된 설명입니다.</td>
</tr>
</tbody></table>
<h3 id="several-processes-whose-schedulers-share-a-name">몇 가지 프로세스는 스케줄러가 이름을 공유합니다</h3>
<p>각 등록을 <code>Target</code>. 모든 노동자의 기본 스케줄러는 <code>QuartzScheduler</code>이므로 두 명의 근로자는 두 가지 대상이 아닙니다.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient("worker-1", client =&gt; client.BaseAddress = new Uri("https://worker-1.internal/quartz-api/"));
builder.Services.AddHttpClient("worker-2", client =&gt; client.BaseAddress = new Uri("https://worker-2.internal/quartz-api/"));

// Both workers run the default scheduler, QuartzScheduler. The target tells them apart: the
// dashboard lists w1/QuartzScheduler and w2/QuartzScheduler, and resolves each by that key.
builder.Services.AddQuartzHttpClient(options =&gt;
{
    options.SchedulerName = "QuartzScheduler";
    options.HttpClientName = "worker-1";
    options.Target = "w1";
});

builder.Services.AddQuartzHttpClient(options =&gt;
{
    options.SchedulerName = "QuartzScheduler";
    options.HttpClientName = "worker-2";
    options.Target = "w2";
});

builder.Services.AddQuartzDashboard();</code></pre>
<table>
<thead>
<tr>
<th><code>Target</code>과</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td>키</td>
<td><code>w1/QuartzScheduler</code>: 쑤시는 사람의 가치, 각 <code>IQuartzApiClient</code> 외침, 허브 그룹</td>
</tr>
<tr>
<td>관련 기사</td>
<td>대상 당 한 행; 테이커 그룹 대상 아래</td>
</tr>
<tr>
<td>서비스 키</td>
<td>대상: <code>GetRequiredKeyedService&lt;IScheduler&gt;("w1")</code>, 키가 큰 역사점 및 이벤트 소스</td>
</tr>
<tr>
<td>Bare 이름</td>
<td>아무것도 해결. 베어 키는 일정가 대상을 통해 도달</td>
</tr>
<tr>
<td>중복 대상</td>
<td><code>SchedulerConfigException</code>는 두 번째 <code>AddQuartzHttpClient</code> 또는 그 이름의 첨부된 저장소에 대해 호스트 시작</td>
</tr>
<tr>
<td>클러스터</td>
<td>한 개의 클러스터 된 지속성 저장소에 대상은 한 줄에 병합; 여러 가지 대상 뒤에 클러스터를 참조하십시오 <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></td>
</tr>
</tbody></table>
<p>대상 이름은 <code>/</code> 또는 <code>+</code>를 포함 할 수 없습니다. <code>Target</code>없이 등록은 중복의 이름과 이름을 딴 것입니다.</p>
<p>생산에 1개 지적하기 전에:</p>
<ul>
<li>하나의 타겟은 하나의 프로세스입니다. 로드밸런서 뒤에 노드 로컬 작업 토지는 이들의 밸런스를 파악하고, 두 페이지 렌더링은 두 노드에 도달 할 수 있습니다.<ul>
<li>노드-local: 저장이 클러스터되고 각 노드가 4.6: 이후 실행 노드가 실행된 후, 실행 노드가 실행되는 요청을 기록한 후, 다른 노드에서 실행되는 인터럽트를 참조한다. 시작, 대기 및 종료(활성 노드에), 노드-경우 실행 제한, 스케줄러 세부의 노드의 숫자(인역 ID), 실행 노드(각 노드), 실행 노드의 작업(각 노드). <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">↗ 다른 노드에서 실행 중인 작업 중단하기</a></li>
<li>노드-현지: 영구 저장소, 작업, 트리거 및 비행 중의 실행체가 노드의 답변을 모두 갖춘 것입니다. <a href="#/quartz-4.x/packages/dashboard#currently-executing">↗ 현재 실행</a></li>
<li>각 노드의 자체 주소에서 하나의 대상을 포괄하고, 대쉬보드는 노드를 하나의 클러스터로 보여줍니다. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></li>
</ul>
</li>
<li>자격은 <code>HttpClient</code>의 것입니다. <code>QuartzDashboardOptions.AuthorizationPolicy</code>는 대시보드를 열지 결정합니다. 대상은 지정된 클라이언트가 (머리, 핸들러, 인증서)로 구성되었는지 만 볼 수 있습니다. 로그인 사용자로부터 전달되지 않습니다.</li>
<li><strong>클라이언트에게 짧은 타임 아웃을 제공합니다.</strong> 일정한 일정한 일정을 읽는 페이지는 <code>HttpClient</code>의 기본값은 100 초입니다. 스케줄러 목록은 자체 마감일을 가지고 있으며 <code>Unknown</code>로 비 묶는 스케줄러를 보여줍니다. 그러나 작업과 트리거 페이지는 고객을 기다립니다.</li>
<li>대쉬보드의 <code>ReadOnly</code>과 API는 분리되어 있습니다. <code>QuartzDashboardOptions.ReadOnly</code>는 이 대쉬보드의 컨트롤만 숨깁니다. <a href="#/quartz-4.x/packages/http-api#serving-reads-only">QuartzHttpApiOptions.ReadOnly</a> 대상의 모든 mutating 경로가 거부, 대시보드에서 여전히 표시 버튼을 포함, 그 다음 거부를보고.</li>
</ul>
<p>HTTP API가 4.1 이상이 넘은 대상은 역사가 없습니다. 역사 페이지는 "이 스케줄러는 다른 프로세스에서 실행되며 Quartz HTTP API는 실행 역사를 제공하지 않습니다."라고 개요의 불 타일은 돌진을 보여줍니다. 0. 이러한 대상은 <code>update-details</code> 노선이 없습니다. 세부 정보를 저장하면 필드에 따라 굴절을 보여줍니다. 4.2 이상 하나가 필터 전에 다음 실행를 무시, 그 다음 이유와 함께 비활성화. 4.4 이상은 실행 상태를 유지하지 않습니다, 그래서 작업 열과 작업 세부 패널은 왼쪽, 그리고 역사 페이지의 결과 및 하나 작업 필터는 호스트가 응답 할 수 없습니다 말한다. <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">↗ 목록 필터링</a> <a href="#/quartz-4.x/packages/dashboard#job-run-status">↗ 작업 실행 상태</a></p>
<h2 id="fronting-a-scheduler-on-another-machine">다른 기계에 스케줄러를 프론트링하는 것</h2>
<p>대시보드는 NAT 또는 방화벽 뒤에는 다이얼이 없을 수 있으며, 신뢰 경계의 먼 측면에, 포트가 열리지 않고, <a href="#/quartz-4.x/packages/dashboard-agent">Quartz.Dashboard.Agent</a>와 같이 대시보드를 다이얼을 뺍니다. 대시보드는 <code>AcceptAgents</code>을 사용하여 에이전트를 허용하며, <code>{DashboardPath}/agents</code>의 에이전트 허브를 맵합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // The token every agent presents, as an Authorization: Bearer header. Keep it in a
    // secret store: whoever holds it can register a scheduler on this dashboard.
    agents.Tokens.Primary = builder.Configuration["Dashboard:AgentToken"];
}));</code></pre>
<p>노동자의 측은 한 호출, <a href="#/quartz-4.x/packages/dashboard-agent#setup">UseDashboardAgent</a>입니다. 각 <code>agent</code>는 표적과 그 스케줄러를 등록하고 <code>worker-1/QuartzScheduler</code>로 대쉬보드 목록은 <code>agent</code>를 통해 도달했습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>Tokens.Primary</code>, <code>Tokens.Secondary</code></td>
<td>—</td>
<td>Bearer 토큰 허브는 허용; 2 개의 슬롯이 그래서 회전은 에이전트를 차단하지 않습니다</td>
</tr>
<tr>
<td><code>AuthorizationPolicy</code></td>
<td>—</td>
<td>이 정책은 허브가 개최됩니다. 주인의 자체 자격 증명을 제시하는 에이전트. 토큰 세트와 함께 모두 적용</td>
</tr>
<tr>
<td><code>HeartbeatInterval</code></td>
<td>15 s</td>
<td>각 에이전트 보고서는 얼마나 자주; 에이전트는 등록에 그것을 채택</td>
</tr>
<tr>
<td><code>OfflineAfterMissedHeartbeats</code></td>
<td>3</td>
<td>스케줄러 앞에 미끄러운 심베트는 <code>Unknown</code>로 표시됩니다.</td>
</tr>
<tr>
<td><code>OperationTimeout</code></td>
<td>30 s</td>
<td>에이전트에 대한 긴 한 요청은 양쪽에 취소되기 전에 걸릴 수 있습니다.</td>
</tr>
<tr>
<td><code>MaxMessageBytes</code></td>
<td>4 MiB</td>
<td>가장 하나의 대답은 수행 할 수 있습니다. 에이전트는 <code>413</code>로 더 큰 페이지를 거부하고 <code>take</code>를 낮추는 페이지를 알려줍니다.</td>
</tr>
<tr>
<td><code>ForgetAfter</code></td>
<td>1 h</td>
<td>행이 떨어지기 전에 나열된 단절된 에이전트가 얼마나 오래 유지됩니다.</td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td>—</td>
<td>요청이 전송되기 전에 여기에 적용되는 작업 유형은, 그래서 운영자는 모든 노동자를 만질 없이 대쉬보드에 유형을 중지할 수 있습니다. 그것은 노동자에 아무것도 묶습니다</td>
</tr>
</tbody></table>
<p>토큰과는 달리, 페이지가 시작될 수 없습니다. <code>MapQuartzDashboard().RequireAuthorization()</code>은 허브를 커버하지 않습니다 : 인간과 기계가 다르게 정통하므로 허브가 <code>AcceptAgents</code> 및 다른 곳에서 명시되어 있는지 확인하십시오. 토큰은 <code>Authorization: Bearer</code> 헤더로 여행합니다. URL의 토큰은 읽지 않습니다.</p>
<p>토큰을 회전하려면 에이전트를 롤하는 데 걸리는 시간을 모두 받아 들일 수 있습니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // Both are accepted while the rotation runs: set Secondary to the new token, roll the
    // agents over to it, move it to Primary, and clear Secondary.
    agents.Tokens.Primary = builder.Configuration["Dashboard:AgentToken"];
    agents.Tokens.Secondary = builder.Configuration["Dashboard:NextAgentToken"];
}));</code></pre>
<p>대신 호스트의 인증에 허브를 붙일 수 있습니다:</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("agents", policy =&gt; policy.RequireAuthenticatedUser().RequireRole("quartz-agent"));

builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // No shared secret: the hub is held to the host's own authentication, and an agent
    // presents what its AccessTokenProvider hands it. With Tokens set as well, both apply.
    agents.AuthorizationPolicy = "agents";

    // A liveness judgement of 20 s × 3, instead of 15 s × 3; the agents adopt the interval.
    agents.HeartbeatInterval = TimeSpan.FromSeconds(20);
    agents.OfflineAfterMissedHeartbeats = 3;
}));</code></pre>
<table>
<thead>
<tr>
<th>페이지</th>
<th>에이전트</th>
</tr>
</thead>
<tbody><tr>
<td>개요, 작업, 트리거, 달력, 현재 실행, 클러스터</td>
<td>API의 경로로 연결을 통해 읽으십시오</td>
</tr>
<tr>
<td>모든 행동 (쉼, 이력서, 트리거 지금, 재스케일, 편집, 대량, 삭제)</td>
<td>노동자의 스케줄러가 수행한 경우, 그 과정에서는, 대리인이 그것을 거부하지 않는 한 <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">↗ 에이전트가 수락하는 것</a></td>
</tr>
<tr>
<td>실행 기록 설명.</td>
<td>노동자의 자신의 역사, <code>UseDashboardAgent</code>에 의해 메모리에 기록</td>
</tr>
<tr>
<td>라이브 로그</td>
<td>작업자의 자신의 이벤트, 스트리밍하는 동안 페이지 watches</td>
</tr>
<tr>
<td>Schedulers와 header의 Picker</td>
<td><code>Agent</code>로 나열되어 <code>last seen</code>로 상태에 따라</td>
</tr>
</tbody></table>
<p>행이 시간이 지남에 따라 행동하는 방법 :</p>
<table>
<thead>
<tr>
<th>에이전트</th>
<th>더 보기</th>
</tr>
</thead>
<tbody><tr>
<td>이름 *</td>
<td><code>Running</code> (또는 그 보고서가 무엇인지); <code>last seen</code>는 지금</td>
</tr>
<tr>
<td>3 개의 심박수 (45 s)</td>
<td><code>Unknown</code>과 <code>last seen</code>, 연결에 대기하지 않고; 한 번에 기록 (<code>9116</code>)</td>
</tr>
<tr>
<td>Heartbeats를 다시</td>
<td>다시 묻고 그 상태로 돌아갑니다.</td>
</tr>
<tr>
<td>Disconnects</td>
<td><code>Unknown</code>을 다시 연결하기까지 설명합니다 (<code>9114</code>).</td>
</tr>
<tr>
<td>Shuts down에</td>
<td><code>Shutdown</code>, 그것의 goodbye 후에</td>
</tr>
<tr>
<td><code>ForgetAfter</code>에 대해 멀리 머물고 있습니다.</td>
<td>목록에서 드롭핑 (<code>9115</code>)</td>
</tr>
<tr>
<td>동일한 대상과 인스턴스 ID의 재연결</td>
<td>자신의 행을 위에 테이크합니다.</td>
</tr>
<tr>
<td>2단계는 목표가 살아있는 에이전트를 등록합니다.</td>
<td>Refusion (<code>9113</code>)와 30 s를 회복; 각 프로세스를 자신의 목표</td>
</tr>
</tbody></table>
<ul>
<li><strong>에이전트는 그것을 받아 들일 것을 결정합니다.</strong> <code>ReadOnly</code>는 버튼이 숨깁니다. 노동자의 <a href="#/quartz-4.x/packages/dashboard-agent#options">DashboardAgentOptions</a>는 거부합니다. 에이전트는 <code>IsJobTypeAllowed</code>가 설정될 때까지 입력 이름을 입력하여 작업을 저장하는 것을 거부하므로, 옵션의 refusal naming을 추가하는 작업 페이지가 있습니다.</li>
<li>클러스터 규칙이 적용됩니다. 클러스터가 한 클러스터 저장소를 공유하는 에이전트는 한 클러스터 행에 병합되며 클러스터 페이지는 각 노드에 해당 에이전트를 통해 도달합니다. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></li>
<li><strong>1 대쉬보드 인스턴스.</strong> 허브는 그 과정을 통해 등록을 유지. load balancer 뒤에 있는 대쉬보드는 예를 들어 각 에이전트를 다이얼을 펼칩니다.</li>
<li><code>AddQuartzDashboard()</code>은 에이전트를 수락하는 자체의 스케줄러가 필요하지 않습니다. 공유 서비스 스케줄러 저장소가 필요합니다.</li>
</ul>
<h2 id="store-attached-targets">Store-attached 대상</h2>
<p>데이터베이스의 대시보드를 포인트, 모든 스케줄러는 페이지가 가져옵니다. 작업(항상, 플러그인 또는 변경 없음)을 수행하는 프로세스의 아무 것도 물어도, 그 데이터베이스의 모든 스케줄러와 노드를 다룹니다.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.Services.AddQuartz();

builder.Services.AddQuartzDashboard(options =&gt; options.AttachStore("prod", store =&gt;
{
    // The cluster's own store configuration, not an approximation of it: the window reads
    // the blobs the nodes wrote, so the dialect, the table prefix, the serializer and any
    // custom trigger serializers all have to be the ones they were written with.
    store.UseSqlServer(connectionString);

    // The nodes keep their history in the database, so the window can read it. Leave this
    // out and the window's History page has nothing to show: an in-memory history is the
    // process's own, and no node's process is this one.
    store.UseExecutionHistory();
}));</code></pre>
<p>로드밸런서 뒤에 클러스터에 이것을 사용하십시오. HTTP 대상은 렌더링 당 임의 노드에 도달합니다. 저장소에 배치된 대상은 노드에 대해 이야기합니다.</p>
<h3 id="what-a-window-is">어떤 창이 무엇인지</h3>
<p>윈도우는 <code>ZeroSizeThreadPool</code>과 <code>UseClusterObserver()</code>과 같은 저장소을 통해 계획이 프로세스가 구축되어 있습니다. (그들은 저장을 거부합니다) 시작하고 노드로 나열되지 않습니다. 문서화 된 관리자 프로세스 패턴 (다른 사람을 실행할 계획) 플러스 발견 및 발표. <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">↗ 일정을 작성하는 프로세스</a></p>
<p>클러스터 노드가 (4.11)로 데이터베이스를 가진 창 잠금. SQL Server의 메모리 최적화 테이블 위에 노드의 핸들러를 <code>AttachStore</code> 레시피에 추가, <code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code>: 대쉬보드를 통해 만든 첫 번째 변경 없이 db 행 잠금을 얻을 실패: 테이블 옵션 'rowlock'은 메모리 최적화 테이블과 지원되지 않습니다.</p>
<p><code>QRTZ_SCHEDULER_STATE</code>, <code>QRTZ_TRIGGERS</code> 및 <code>QRTZ_JOB_DETAILS</code>의 디스커버리 큐리티에 대한 <code>SCHED_NAME</code> 값을 곱합니다. 그들 중 어떤 이름은 스케줄러입니다: 비 클러스터된 스케줄러는 체크 인 행을 쓰고, 단지 튼튼한과 함께, unscheduled 작업은 트리거가 없습니다. 디스커버리는 시작과 그 후에 모든 <code>AttachStoreOptions.RediscoveryInterval</code> (기본값 1 분)에 달합니다:</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt; options.AttachStore(
    "prod",
    store =&gt; store.UsePostgres(connectionString),

    // Every five minutes rather than every minute, for a database whose set of schedulers
    // changes rarely. null asks once, at start-up, and never again.
    attach =&gt; attach.RediscoveryInterval = TimeSpan.FromMinutes(5)));</code></pre>
<p>Rediscovery만 추가합니다. 행이 삭제 된 스케줄러는 창을 유지하고 연산자 아래에서 사라지는 페이지보다 빈 일정을 보여줍니다.</p>
<h3 id="identity-is-target-name">ID가 <code>target/name</code>입니다</h3>
<p>모든 스케줄러 대시보드에는 <code>SchedulerRef</code> 파스가 있는 키가 있습니다. <code>target/name</code>는 스케줄러가 대상을 통해 도달한 바에 이름을 하나의 이름을 통해 도달했습니다.</p>
<table>
<thead>
<tr>
<th>스케줄러</th>
<th>키</th>
<th>Target</th>
</tr>
</thead>
<tbody><tr>
<td>이 프로세스의 설명입니다.</td>
<td><code>reporting</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient</code>없이 <code>Target</code></td>
<td><code>QuartzScheduler</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient</code>을 <code>Target = "w1"</code>로</td>
<td><code>w1/QuartzScheduler</code></td>
<td><code>w1</code></td>
</tr>
<tr>
<td><code>prod</code>로 첨부된 저장소에 창</td>
<td><code>prod/reporting</code></td>
<td><code>prod</code></td>
</tr>
<tr>
<td><code>a</code>, <code>b</code>, <code>c</code>의 대상 클러스터</td>
<td><code>a+b+c/QuartzScheduler</code></td>
<td><code>a+b+c</code></td>
</tr>
</tbody></table>
<ul>
<li>키는 피커가 보유하는 것, 모든 <code>IQuartzApiClient</code> 회원이 걸리는 것, 허브의 그룹 이름입니다.</li>
<li>bare 키는 스케줄러에만 해당하지 않고도 접근할 수 있습니다. 대상 보유자는 <code>KeyNotFoundException</code>만 표시된 바에 이름을 붙여서 해결할 열쇠를 남길 수 있습니다. 창은 그 이름을 너무 대답, 그래서 모든 것이 4.4에 대해 작성 작업 유지.</li>
<li>대상 이름은 <code>/</code> 또는 <code>+</code>를 포함 할 수 없으며, 한 이름은 <code>prod</code>라는 점과 HTTP 대상이 두 단어를 naming하는 것을 기록합니다.</li>
<li>이 프로세스의 스케줄러는 <code>/</code>을 이름을 포함 할 수 있습니다. 정확한 이름은 같은 것을 읽는 열쇠를 통해 승리합니다.</li>
<li>이 프로세스를 이미 일정으로 갖는 창의 이름은 <code>4027</code>로 로그인 한 두 가지를 거부하고 있습니다. 데이터베이스의 나머지는 표시됩니다. 즉, refusal은 영구적입니다.</li>
<li>다른 이유를 구축하지 못하는 창은 <code>4029</code>로 기록되며 다른 사람을 멈추지 않고 다음 라운드를 다시 배포합니다.</li>
</ul>
<h3 id="status-comes-from-the-cluster-never-from-the-window">상태는 클러스터에서 제공, 창에서 절대</h3>
<p>창은 결코 시작되지 않습니다, 그래서 자신의 <code>SchedulerStatus</code> 항상 <code>Created</code>입니다. 스케줄러 페이지, 피커 및 <code>QRTZ_SCHEDULER_STATE</code>에서 개요 파생 상태 대신:</p>
<table>
<thead>
<tr>
<th><code>SCHED_NAME</code> 아래에서 체크 인 행</th>
<th>보고서</th>
</tr>
</thead>
<tbody><tr>
<td>체크 인 간격과 임계값에서 적어도 하나의 노드</td>
<td><code>Running</code>을 노드 수와 함께</td>
</tr>
<tr>
<td>행을 설명하지만, 모든 한 번의 논쟁.</td>
<td><code>Shutdown</code>: 체크된 모든 노드는 파산 노드가 없는 중지됨</td>
</tr>
<tr>
<td>행이 없습니다.</td>
<td><code>Unknown</code></td>
</tr>
</tbody></table>
<p>비 클러스터는 체크 인 행을 작성하지 않습니다. 그래서 창은 결코 시작되지 않고 <code>Unknown</code>을 "스톱"보다는보고 할 수 없습니다. 노드가 깨끗하게 종료된 클러스터를 알려줄 수 없습니다. 노드가 행을 삭제하기 때문에 (4.8). 비 클러스터의 생동감에 대한, <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">HTTP</a>에 도달.</p>
<p>창은 체크 인 행을 작성하고 노드로 나열되지 않습니다. 클러스터 페이지는 그 행을 보여줍니다.</p>
<h3 id="what-a-window-can-and-cannot-do">어떤 창을 할 수 없으며 할 수 없습니다</h3>
<p><strong>저장소은 계약입니다.</strong></p>
<table>
<thead>
<tr>
<th>사용할 수 있습니다</th>
<th>사용할 수 없습니다</th>
</tr>
</thead>
<tbody><tr>
<td>작업, 트리거, 달력, 그룹, 일시적인 그룹: 읽고, 추가하고, 편집하고 삭제하는</td>
<td><code>Start</code>, <code>Standby</code>, <code>Shutdown</code></td>
</tr>
<tr>
<td>일시 중지, 재개, 재개, 장소, backfill, unschedule에서 편집, 트리거 지금, 대량 작업</td>
<td>라이브 로그와 라이브 이벤트 스트림</td>
</tr>
<tr>
<td>4.7에서 작업 또는 회계를 중단하는 설명.</td>
<td>노드의 자체 그림: 인스턴스 ID, 이후 실행, 작업 실행</td>
</tr>
<tr>
<td>현재 실행에 대해 설명합니다. <code>QRTZ_FIRED_TRIGGERS</code>.</td>
<td>실행 서류의 로그: 표시 로그는 여기 프로세스가 실행되지 않습니다</td>
</tr>
<tr>
<td>노드의 체크 인에서 클러스터</td>
<td></td>
</tr>
<tr>
<td>의제, 공유 테이블에서이 과정에서 계산</td>
<td></td>
</tr>
<tr>
<td>execation History and the misfire tile, 클러스터가 데이터베이스에 있는 역사를 유지할 때</td>
<td></td>
</tr>
</tbody></table>
<ul>
<li>왼쪽 열은 공유 테이블을 작성하고 노드가 작업이 어떤 클러스터에서든 동일하게 차지합니다.</li>
<li>중단은 실행의 <code>QRTZ_FIRED_TRIGGERS</code> 행에 요구됩니다. 노드는 다음 체크인 후 작동한다. 노드에 대한 4.6 이상 체크 인 행이 노드를 naming <code>SchedulerException</code>로 거부되지 않습니다. 클러스터가 없는 노드는 이전이거나 요청을 읽지 못했습니다.</li>
<li>오른쪽 열은 하나의 프로세스에 속합니다. 데이터베이스는 노드를 파괴 할 수 없습니다. 이 페이지를 제공하지 않고 클라이언트는 그들을 거부하고 개요는 이렇게 말합니다.</li>
<li>창을 들고 처리의 <a href="#/quartz-4.x/packages/http-api">HTTP API</a>는 <code>start</code>, <code>standby</code> 및 <code>shutdown</code>을 <code>400</code>로 거부합니다. 윈도우 스토어는 어디에서나 <code>start</code>을 거부합니다. 시작은 클러스터의 <code>start</code>-up을 실행할 수 있으며, 복구는 노드를 실행하는 실행의 트리거 줄을 삭제합니다.</li>
<li>노드에 도달하려면 HTTP 대상 또는 에이전트를 사용하십시오. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">↗ HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</a> <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">↗ 다른 기계에 스케줄러를 프론트링하는 것</a></li>
</ul>
<h3 id="three-things-to-get-right">오른쪽에 3 가지</h3>
<ul>
<li>클러스터의 저장 레시피를 사용하여 노드가 작성한 것과 같은 방언, 테이블 접두사, serializer 및 <code>UseTriggerPersistenceDelegate</code> 등록. 잘못된 serializer는 첫번째 트리거에 그것을 재건할 수 없습니다 실패합니다. 애플리케이션의 컨테이너 작업에서 연결이 변경되지 않는 (4.9.2): <code>DataSourceServiceKey</code>, <code>UseRegisteredDataSource</code>, <code>ConnectionStringName</code>, <code>DataSourceFactory</code>는 애플리케이션의 서비스 또는 설정이 제공된 공급자로부터 해결합니다. 디스커버리와 각 창은 먼저 컨테이너를 구성하고, 애플리케이션의 데이터 소스를 사용하지 않고, 어느 컨테이너에서 옵션을 읽습니다. <a href="#/quartz-4.x/configuration/reference#persistent-job-store">↗ Persistent 작업 저장소</a></li>
<li>양측에 <code>UseExecutionHistory()</code>. 노드는 데이터베이스 (<a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">UsePersistentStore(store =&gt; store.UseExecutionHistory())</a>)의 역사를 유지해야하며 첨부된 저장소는 이렇게 말해야 합니다. 그렇지 않으면 역사 페이지는 여기에 아무런 역사가 없습니다. 창은 기록이나 청소를 하지 않습니다. 노드와 유지. 4.11에서 창은 각 행을 유지하고, 대쉬보드의 애플리케이션 상태 (<code>AddQuartzExecutionHistory(…)</code> 또는 <code>HistoryRetention</code>)를 유지함으로써만 경계를 나타냅니다. 읽기만 하면 프로세스를 참조하십시오. <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">↗ 읽기만 하는 과정 설명</a></li>
<li>대쉬보드는 데이터베이스의 자격 증명을 보유하고 있으며 노드의 강력한 기능으로도 강력한 기능을 제공합니다. 누가 대시보드를 열고 클러스터의 일정을 작성할 수 있습니다. <a href="#/quartz-4.x/packages/dashboard#read-only-mode">ReadOnly</a> 및 권한 부여 정책을 사용하고 신뢰 경계를 가로지르지 마십시오. 에이전트가 무엇인지. <a href="#/quartz-4.x/packages/dashboard#production-hardening">↗ 생산 경화</a> <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">↗ 다른 기계에 스케줄러를 프론트링하는 것</a></li>
</ul>
<p>윈도우는 상태 검사에보고되지 않습니다 : <code>AddHealthChecks().AddQuartz("reporting")</code> 대쉬보드 프로세스에서, 메시지가 아닌 노드를 확인하는 메시지와 함께, 건강 보고서. <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a></p>
<h2 id="a-cluster-behind-several-targets">여러 차례의 타겟 뒤에 클러스터</h2>
<p>한 클러스터의 노드를 앞면 대상은 한 스케줄러로 표시됩니다. <code>a+b+c/QuartzScheduler</code>, Origin <code>Cluster</code>, Mem<code>b</code>er <code>a</code>, <code>b</code>, <code>c</code>. 구성되지 않습니다. 대쉬보드는 감지합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    // Targets on one clustered persistent store are merged into one row, w1+w2/QuartzScheduler,
    // at host start and then this often; null never merges them.
    options.ClusterDetectionInterval = TimeSpan.FromSeconds(30);
});</code></pre>
<table>
<thead>
<tr>
<th>규칙</th>
<th>세부 사항</th>
</tr>
</thead>
<tbody><tr>
<td>누가 물었다.</td>
<td>다른 대상을 지정하는 모든 HTTP 대상 또는 에이전트는</td>
</tr>
<tr>
<td>(주)대영</td>
<td><code>JobStoreClustered</code> 및 <code>JobStorePersistent</code>. 비 클러스터 된 스케줄러는 <code>NON_CLUSTERED</code>을보고 결코 합병되지 않습니다.</td>
</tr>
<tr>
<td>Merge</td>
<td><code>QueryClusterNodes</code>의 답변이 노드를 공유하고, 자동적으로 공유합니다. 클러스터를 두 개 이상의 형태로 구성합니다.</td>
</tr>
<tr>
<td>키</td>
<td>회원 대상은 <code>+</code>과 함께합니다. 회원 변경은 행을 변경합니다.</td>
</tr>
<tr>
<td>회원에게</td>
<td>Sticky. 응답을 중지하는 회원은 접근 가능한 노드로 유지됩니다. 클러스터가 없는 노드에 응답할 때 나타날 때, 또는 그 대상이 제거됩니다.</td>
</tr>
<tr>
<td>결코 대답하지 않습니다.</td>
<td>결코 합병하지 않습니다.</td>
</tr>
<tr>
<td>언제</td>
<td>호스트 시작, 모든 <code>ClusterDetectionInterval</code>, 그리고 대상이 추가되거나 제거 될 때마다</td>
</tr>
<tr>
<td>로그</td>
<td><code>9105</code> 형성, <code>9106</code> 회원 변경, <code>9107</code> 용해 (정보); <code>9108</code> 라운드 실패 (보존); <code>9109</code> 회원 제한, <code>9110</code> 대상은 대답하지 않았다 (디버그)</td>
</tr>
</tbody></table>
<p>어디로가는:</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>Routed to</th>
</tr>
</thead>
<tbody><tr>
<td>작업, 트리거, 달력, 일시 정지, 재시작, 트리거, 재조정, 대량, 삭제, 클러스터 노드, 의제</td>
<td>선호하는 회원: 대상이 되는 첫 번째, 즉 마지막 라운드에 응답</td>
</tr>
<tr>
<td><code>Interrupt</code> (작업)</td>
<td>4.7부터, 선호하는 회원, 또는 그 실패한 경우, 4.6 이상 모든 회원이; <code>true</code> 어떤 중단 또는 요청을 기록하는 경우. 4.6에 회원 없이, 모든 회원</td>
</tr>
<tr>
<td>잉태</td>
<td>4.7부터, <code>Interrupt</code>로 4.6의 모든 회원과 함께. 그렇지 않으면 노드가 저장 당 실행를 소유 한 회원; 아무도하지 않을 때마다 모든 회원</td>
</tr>
<tr>
<td>실행된 서류의 로그</td>
<td>4.9에서, 회원은 행 노드를 프론트링합니다. 하나가 없다면, 저장 당 발포를 소유하는 노드가 있습니다. <code>Unreachable</code> 회원이 없으면</td>
</tr>
<tr>
<td>실행 제한, 설정</td>
<td>각 회원, 대상 순서; 처음 실패는 회원이 이미 설정 한</td>
</tr>
<tr>
<td>실행 제한, 읽기</td>
<td>선호하는 회원의 설명.</td>
</tr>
<tr>
<td>상태</td>
<td><code>Running</code> 어떤 회원이면 다른 <code>Standby</code>가면 나머지가 말하는 것, <code>Unknown</code>는 아무도 대답 할 때</td>
</tr>
<tr>
<td>Scheduler 세부 사항</td>
<td>선호하는 회원의, 작업이 실행되고 회원과 귀를 통해 요약을 실행</td>
</tr>
<tr>
<td>실행 기록 설명.</td>
<td>선호하는 회원. 공유 테이블인 노드에 <code>UseExecutionHistory()</code>을 사용</td>
</tr>
<tr>
<td>라이브 로그</td>
<td>각 회원의 이벤트, interleaved; 각 이름 노드</td>
</tr>
<tr>
<td>Start, Standby, Shutdown</td>
<td><code>NotSupportedException</code>과 다시 융합. 회원의 키를 통해 이동 클러스터 페이지의 각 노드 버튼 사용 <a href="#/quartz-4.x/packages/dashboard#cluster">↗ 클러스터</a></td>
</tr>
</tbody></table>
<ul>
<li>회원 행은 Schedulers 페이지와 Picker에서 숨겨져 있습니다. 키, <code>a/QuartzScheduler</code>에 의해 재해가집니다.</li>
<li>실패는 라운드 당이다: 다음 라운드 재 선택 때까지 그것의 오류와 죽은 선호 회원 답변.</li>
<li><code>SchedulerAuthorizationPolicy</code>은 <code>SchedulerResource("QuartzScheduler") { Target = "a+b+c" }</code>로 클러스터를 보고, <code>Target = "a"</code>로 멤버를 합니다.</li>
</ul>
<h2 id="hosting-under-a-custom-path">사용자 정의 경로 아래 호스팅</h2>
<p>대쉬보드가 자체 Blazor 루트를 호스트할 때, 지도 사이트에서 사용자 정의 기본 경로 설정:</p>
<pre data-lang="csharp"><code>app.MapQuartzDashboard("/my-api/quartz").RequireAuthorization();</code></pre>
<p>또는 등록시 경로가 설정에서 나온 경우:</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    options.DashboardPath = "/my-api/quartz";
});</code></pre>
<ul>
<li>둘 다 주어진 경우에, <code>MapQuartzDashboard</code> 승리에 통과된 본. 매개변수가 없는 하중 초과는 <code>DashboardPath</code>를 이용합니다.</li>
<li>맵 사이트 패턴은 옵션의 규칙을 따릅니다<code>.</code> <code>/</code>부터 <code>{</code>, <code>}</code>, <code>?</code>, <code>#</code>, <code>.</code> 또는 <code>..</code> 세그먼트 및 빈 것들이 없습니다<code>.</code></li>
</ul>
<p>사용자 정의 경로로 전체 대시보드는 다음과 같습니다. 페이지, 탐색 링크, SignalR 허브, 대화 형 회로 (<code>{DashboardPath}/_blazor</code>), 프레임워크 스크립트 (<code>{DashboardPath}/_framework/blazor.web.js</code>) 및 정적 자산 (<code>{DashboardPath}/_content/Quartz.Dashboard/*</code>). 쉘은 <code>&lt;base href&gt;</code>을 대시보드에 뿌리를 둔다. 호스트의 <code>_framework/*</code> 및 <code>_content/*</code> 파일이 경로에 따라 미러링되어 있으므로, 페이지가 모든 JS 초기화기 호스트의 Razor 클래스 라이브러리 배가 해당 기지에 연결되기 때문입니다.</p>
<ul>
<li>경로베이스 설정 없이 경로 접두사를 전달하는 프록시 뒤에, <code>DashboardPath</code>을 외부 경로로 설정(예를 들어,) <code>/my-api/quartz</code> 프록시가 <code>/my-api/*</code> 동사적을 전달할 때, <code>{DashboardPath}/_blazor</code>의 <code>WebSocket</code> 연결을 전달할 때, 모든 페이지가 필요합니다.</li>
<li><code>{DashboardPath}/hub</code>는 살아있는 일종 허브입니다. 4.1에서 대쉬보드의 자체 페이지는 사용하지 않습니다. 따라서 애플리케이션은 라이브 로그에 대한 자체 공개 주소를 도달하지 않아도됩니다. 당신의 자신의 고객을 위해 단지 전달하십시오.</li>
<li><code>UsePathBase()</code> (또는 경로베이스를 설정 프록시), <code>DashboardPath</code>는 경로베이스와 상대이며, 기본 <code>/quartz</code>은 접두사 아래 작동합니다. 최소 호스팅 (<code>WebApplication</code>), <code>app.UseRouting()</code>를 <code>app.UsePathBase(...)</code> 이후 명시적으로 호출하거나, routing은 험악한 경로와 모든 대쉬보드 경로가 404을 반환합니다.</li>
</ul>
<pre data-lang="csharp"><code>app.UsePathBase("/my-api");
app.UseRouting();</code></pre>
<ul>
<li><p>프록시 뒤에는 접두사 (브라우저는 <code>/my-api/quartz</code>에 요청, 애플리케이션은 <code>/quartz</code>)를받습니다, <code>UsePathBase</code>는 스트립에 아무것도 없다. 기본 <code>DashboardPath</code>을 유지하고 정적 파일과 라우팅 전에 경로베이스를 설정:</p>
<table>
<thead>
<tr>
<th>프록시</th>
<th>경로베이스를 설정</th>
</tr>
</thead>
<tbody><tr>
<td><code>X-Forwarded-Prefix</code>로 스트립 프리픽을 전송합니다.</td>
<td>앞으로의 미들웨어</td>
</tr>
<tr>
<td>아무것도 보내기</td>
<td>알려진 접두사를 쓰는 미들웨어</td>
</tr>
</tbody></table>
</li>
</ul>
<pre data-lang="csharp"><code>// The proxy strips /my-api and names it in X-Forwarded-Prefix, which becomes the path base.
app.UseForwardedHeaders(new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedPrefix
});
app.UseRouting();</code></pre>
<pre data-lang="csharp"><code>// The proxy strips /my-api and says nothing, so the application puts it back.
app.Use((context, next) =&gt;
{
    context.Request.PathBase = "/my-api";
    return next(context);
});
app.UseRouting();</code></pre>
<ul>
<li>forwarded-headers Middleware는 프록시에서 헤더를 무시합니다. 루프백은 기본적으로 알려져 있습니다. 프록시를 <code>KnownProxies</code> 또는 <code>KnownIPNetworks</code>로 추가하십시오.</li>
<li>회로뿐만 아니라 <code>WebSocket</code> 연결을 전달, 여기 <code>/my-api/_blazor</code>.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> Upgrading 기존의 사용자 정의 경로 배포 Blazor 회로는 사이트 루트에 머물기 위해 사용. <code>DashboardPath</code>을 사용하면 <code>{DashboardPath}/_blazor</code>에 연결됩니다. <code>/_blazor</code>에 대한 역 프록시 규칙을 <code>WebSocket</code> 업그레이드 위치로 변경하십시오.</p>
</blockquote>
<blockquote class="warn">
<p>사용자 정의 경로는 <code>MapQuartzDashboard(blazor)</code> ( 기존의 Blazor 애플리케이션에 통합)과 지원되지 않습니다. 페이지 경로는 <code>/quartz</code>에서 고정되어 있으며, 사용자 정의 경로는 원고 예외로 시작되지 않습니다. <code>MapQuartzDashboard(blazor, pattern)</code> 과부하가 없습니다.</p>
</blockquote>
<h2 id="inside-an-application">애플리케이션에</h2>
<p>4.10에서, 기존 관리자 애플리케이션에 탑재 된 대쉬보드는 <code>MapQuartzDashboard("/admin/scheduler")</code>이 애플리케이션의 메뉴에서 열리고, 그 이름을 다시 이끌 수 있습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    // the sidebar's first row reads "Back to Fueling admin" and leads to /admin
    options.ApplicationPath = "/admin";
    // and every tab title ends with the name: "Jobs · Quartz.NET · Fueling admin"
    options.ApplicationName = "Fueling admin";
});</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>ApplicationPath</code></td>
<td>아무도</td>
<td>사이드바의 첫 번째 행, 다시 ..., 거기 리드: <code>DashboardPath</code>로 요청의 경로베이스 아래 애플리케이션의 경로, 또는 절대 <code>http</code> 또는 <code>https</code> URL. 다른 것, 또는 whitespace 또는 제어 문자와 값, 시작 실패, 가치를 명명. 철도에서 그것은 혼자 화살, 그것의 제목에 의해 지명</td>
</tr>
<tr>
<td><code>ApplicationName</code></td>
<td>아무도</td>
<td>링크는 연료 관리에 다시 읽고, 모든 탭 제목은 이름과 끝: <code>Jobs · Quartz.NET · Fueling admin</code>. 이 링크가 애플리케이션에 다시 읽고, 제목 <code>Quartz.NET</code>와 함께 종료</td>
</tr>
</tbody></table>
<ul>
<li>링크는 대쉬보드의 자신의 사이드바에 있습니다, 그래서 그것은 대쉬보드가 블로저 루트를 소유 할 때 그려집니다. 애플리케이션의 Blazor 루트에 통합, 페이지는 애플리케이션의 레이아웃 아래, 이는 방법 뒤에; 탭 제목은 여전히 이름과 끝.</li>
<li><a href="#/quartz-4.x/packages/dashboard-host">Dashboard Host</a>는 어떤 설정이 없습니다. 그것은 자체의 애플리케이션입니다.</li>
</ul>
<h2 id="execution-history-and-misfires">실행 이력과 실행 누락</h2>
<p><code>AddQuartzDashboard()</code> 통화 AddQuartzExecution<strong>History</strong>(), 그래서 <code>/quartz/history</code>의 역사 페이지는 더 설정없이 채웁니다. 각 행: 작업, 트리거, 노드, 실행 시간, 기간, 그것이 시작되는 방법, 결과, 작업 요약 및 메트릭스, 오류가 발생하면.</p>
<ul>
<li><p><strong>결과</strong>: Succeeded, Skipped, Failed, Failed (retrying) 또는 취소; Trigger 지금 Trigger에 대한 런트에 대한 매뉴얼 배지, 그리고 런트에 백필 배지가 일정을 채우었다. 4.10에서 배지 도구 팁은 누가 실행에 대해 물었다고, 화면 리더는 단어 후 그것을 읽는다. 4.4 이전에 작성된 행은 Succeeded 또는 실패를 보여줍니다. <a href="#/quartz-4.x/how-tos/job-outcomes">작업 결과</a> 보기.</p>
</li>
<li><p>항목, 4.10에서 :보고 된 항목은 결과에 따라 칩을 착용, 1 실패, 그의 제목은 계산 라인, 20 항목 : 1 실패; amber는 실행에 작업이 성공, 실패 한 것에 빨간색을 계산. 모든 항목이 잘 보여준 20 항목. <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">↗ 보고서 항목</a></p>
</li>
<li><p>작업 및 트리거: 그 그룹에 이름. 열쇠는 결코 자르지 않습니다: 그것은 그것의 말에 감싸입니다. 각 적어도 유지 12rem (11.5rem 아래의 1440px), 아래 테이블 스크롤 내부의 카드, 절대 페이지.</p>
</li>
<li><p>늦은 : 시도가 호출 될 때까지 시작되는 마지막은 어떻게 시작되었는지 : <code>12 s</code>, <code>4 min 12 s</code>. 초당 공백, 4.9 전에 작성된 행에 돌진.</p>
</li>
<li><p><strong>오류</strong> : 작업이 threw, 한 줄에, 전체 유형과 제목의 메시지와 함께, 작업이 좁아진 목록에 대한 짧은 이름; 그것은 그 유형에 좁혀. 4.9 이전에 작성된 행에 혼자 메시지.</p>
</li>
<li><p>그림, 목록 위에 한 줄, 각 필터를 실행하고 창 일치: 실행, 성공, 실패, 가장 긴 실행, 그들은 읽을 때 그들은 커버와 공유. 시간이 지남에 따라 계산할 수 없는 소스는 성공, 실패, 그리고 이 페이지의 행의 평균과 95 %ile 지속 시간을 보여줍니다. 4.11 이전에는 4개의 통계 카드가 있었습니다.</p>
</li>
<li><p>4.4에서 차트 : 결과적으로 쌓아 버킷 당 실행되며, 미디어 및 95 %의 지속 시간 아래에서 실행됩니다. 4.11에서 닫히는, 그래서 목록은 첫 번째 화면에 시작: 도표, 그림의 오른쪽에, 그들을 밑에 그것을 열고, 브라우저는 그 것을 기억합니다. 그것은 각 여과기 및 창을 따릅니다. 그림에 대한 열을 얻거나, 4.9, 탭에서 차트로 이동하고 화살표 키, 홈 및 끝으로 이동하십시오. 탈출은 그림을 멀리 넣고 화면 리더는 각 열을 읽습니다. 테이블 목록으로 표시하십시오. Run 통계를 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#run-statistics">↗ 실행 통계</a></p>
</li>
<li><p>필터: 창, 작업, 트리거, 노드, 결과 및 4.4에서, 4.9, 기원 및 예외 유형에서, 그리고 4.10, 항목에서 한 작업 정확히.</p>
</li>
<li><p>노드 필터는 하나의 기계로 축소되며, 그 숫자는 그 이름을 지정하므로 노드의 성공률은 함대의 것처럼 읽지 않습니다.</p>
</li>
<li><p>outcome 필터 핸들 retries. 세 개의 재량 정책과 함께 일하면 4 개의 실패한 행이 1 개의 악한 밤을 기록합니다. 실패는 다른 시도에 의해 실패 (재고); retries가 얻은 만 발생 후 실패.</p>
</li>
<li><p>결과 필터는 진드한 결과를 나열합니다. 결과가 표시되지 않은 목록은 없습니다. 호스트가 4.4 이상일 경우, 그 결과 또는 한 일로 필터링 할 수 없는 다른 프로세스의 스케줄러, 페이지는 이렇게 말합니다.</p>
</li>
<li><p>4.9의 원소 필터, 1 개 원소의 실행 목록 : 예약, 설명서 또는 백필. 예외형 필터는 오류 셀의 링크가 들어있는 전체 이름에 의해 정확히 일치 한 한 예외 유형의 실패를 나열합니다. 그림에 적용된 것은 페이지의 행을 계산합니다. 즉, 해당 소스는 모든 것을 계산할 수 없기 때문에, 실행 통계는 원치 또는 예외 유형이 없다는 것을 알고 있습니다. 호스트가 4.9 이상인 다른 프로세스의 스케줄러는 하나씩 필터링 할 수 없으며 페이지는 이렇게 말합니다.</p>
</li>
<li><p>더 많은 필터의 밑에 4.10에서 항목 필터: 실패 항목 목록은 적어도 하나의 실패 항목과 함께 실행, <code>?items=failed</code>로, 결과. 그림에 적용된 상태에서는 페이지의 행을 계산하고, 참고는 왜 말한다: 실행 통계 수는, 항목이 아닙니다. 호스트가 4.10 이상이 항목에 의해 필터 할 수 없다는 다른 프로세스의 스케줄러, 페이지는 이렇게 말합니다.</p>
</li>
<li><p>실행 페이지 이름은 실행이 무엇인지에 의해 봉사를 발생, 그래서 어디 그것이 말, Fired minus Due는 늦은 시작에 대한. 매뉴얼은 4.9 전에 행에만 표시됩니다. 기원은 나중에 말한다. 4.10에서, 수동 또는 백필 실행을 요청한 이름 아래 요청, 또는 dash. 4.10에서 항목이 결과에 실패하는 방법에 대해 이야기, 1의 20 항목 실패, 그리고 항목 섹션은 하나의 카운트 라인 아래 목록, 20 항목 : 18 성공, 1 건너뛰기, 1 실패 : 키, 결과 및 메시지, 처음 실패, 창의 높이의 60 %를 스크롤 박스. 16 KB 만에 맞는 항목 만 보관 한 행은 얼마나 많은 쇼가 있는지 말한다 : 2,000 항목의 464보기; 모든 실패 항목은 먼저 나열됩니다. 항목없이 실행은 섹션이 없습니다.</p>
<table>
<thead>
<tr>
<th>실행</th>
<th>더 보기</th>
<th>늦게 시작된 설명은 측정됩니다</th>
</tr>
</thead>
<tbody><tr>
<td>일정, 설명서, 또는 일반 복구</td>
<td><em>Due</em></td>
<td>그 시간</td>
</tr>
<tr>
<td>기타 제품</td>
<td>슬롯, 슬롯을 채우고 있습니다.</td>
<td>backfill이 ran 때</td>
</tr>
<tr>
<td>재시동, 불 붙잡기, 또는 중의 회복</td>
<td><em>Occurrence</em></td>
<td>그 시도가 발생했을 때: backoff 후, misfire 정책이 이동했을 때</td>
</tr>
</tbody></table>
</li>
<li><p>누가 물었다, 4.10에서: 지금 실행, 다시 실행 및 백필... 기록 서명에서 방문자로 런의 requester, 이름 일시 중지 기록. 작업 데이터가 아니므로 운영자는 여전히 일을 실행할 수 있습니다. 데이터베이스 역사로 <code>4.10/add_execution_requested_by_&lt;db&gt;.sql</code> 및 <code>add_execution_items_&lt;db&gt;.sql</code>를 실행합니다. 누가 런을 요청합니다. <a href="#/database/schema-changes#version-4-10">↗ 버전 4.10</a> <a href="#/quartz-4.x/how-tos/one-off-job#who-asked-for-the-run">↗ 누가 실행에 대해 물었다</a></p>
</li>
<li><p>다시 실행, 그 실패 행에, <code>IScheduler.TriggerJob</code>을 통해 작업을 불. 그것은 동작 로그에 기록하고 읽기 전용 모드에서 숨겨진. 재향 군인이 없는 행이 있습니다. toast는 그것을 사용 한 것을 말한다 : <a href="#/quartz-4.x/packages/dashboard#action-log">↗ Action Log</a> <a href="#/quartz-4.x/packages/dashboard#read-only-mode">↗ 읽기 전용 모드</a></p>
<table>
<thead>
<tr>
<th>더 보기</th>
<th>다시 패스를 실행합니다</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">RecordInput</a>과 4.4에서 입력</td>
<td><code>SchedulerConstants.JobInput</code>의 입력: <code>TriggerJobWithData</code>로 로그인한 원본 입력</td>
</tr>
<tr>
<td>아무도가 없거나 유지하기 위해 너무 큰 것</td>
<td>맵이 없습니다. 입력없이 작업의 자신의 데이터.</td>
</tr>
</tbody></table>
<p>실행 페이지는 입력을 표시하고 같은 버튼이 있고 입력으로 라벨을 붙입니다.</p>
<p>작업은 여전히 저장되어야한다. <code>StoreDurably()</code>없이 작업은 마지막 트리거로 삭제되므로 한 번의 작업을 다시 실행할 수 없습니다. 대시보드는 작업 {group.name}이 더 이상 저장되지 않습니다. 내구성이 없는 작업은 마지막 트리거로 삭제됩니다. <code>StoreDurably()</code>로 저장하여 다시 실행하십시오.</p>
<table>
<thead>
<tr>
<th>페이지</th>
<th>어디</th>
</tr>
</thead>
<tbody><tr>
<td>(주)대영</td>
<td>의문과 페이지의 오류, 한번 다시 실행 스레드패</td>
</tr>
<tr>
<td>계정 관리</td>
<td>다시 실행의 도구 끝, 이는 비활성화</td>
</tr>
</tbody></table>
<p>액션 로그는 스케줄러의 자신의 refusal을 기록합니다. <code>ScheduleJob&lt;TJob, TInput&gt;</code>은 이미 작업이 크게 저장됩니다.</p>
</li>
</ul>
<p>각 필터는 쿼리 매개 변수이므로 좁은 전망은 링크입니다.</p>
<table>
<thead>
<tr>
<th>필터</th>
<th>매개변수</th>
</tr>
</thead>
<tbody><tr>
<td>작업, 파편</td>
<td><code>job</code></td>
</tr>
<tr>
<td>트리거, 파편</td>
<td><code>trigger</code></td>
</tr>
<tr>
<td>Node</td>
<td><code>node</code></td>
</tr>
<tr>
<td>retries 후 실패</td>
<td><code>outcome=failed</code></td>
</tr>
<tr>
<td>제품정보</td>
<td><code>result=failed,cancelled</code></td>
</tr>
<tr>
<td>Origin</td>
<td><code>origin=schedule</code>, <code>manual</code> 또는 <code>backfill</code>을 설명합니다. 4.9에서.</td>
</tr>
<tr>
<td>예외 유형</td>
<td><code>exceptionType=System.InvalidOperationException</code>을 설명합니다. 4.9에서.</td>
</tr>
<tr>
<td>정확히 하나의 작업</td>
<td><code>jobGroup</code> 및 <code>jobName</code>, 작업 세부 페이지의 보기 실행 기록 링크 쓰기</td>
</tr>
<tr>
<td>한 트리거를 정확히</td>
<td><code>triggerGroup</code>과 <code>triggerName</code>, 트리거 세부 페이지의 보기 실행 기록과 현재 실행의 과거 실행 기록. 4.6에서. 4.9에서 트리거를 위해 슬롯을 뒤집어 넣었습니다. 이 트리거와 그 백필. 원산지 : 일정한 나뭇잎, 백필은 혼자 목록, 라벨은 말한다. 4.9 전에 작성된 행은 기원을 운반하지 않습니다. 그래서 선택은 그것을 숨깁니다 <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">↗ 트리거를 다시 채우는 것</a></td>
</tr>
<tr>
<td>창의성</td>
<td><code>window=1h</code>, <code>24h</code>, <code>7d</code> 또는 <code>30d</code>를 설명합니다. absent는 모든 유지됩니다.</td>
</tr>
</tbody></table>
<p>아래, <strong>misfires</strong>는 실행으로 나타나지 않는, 발생하지 않은 실행를 나열합니다: 트리거, 그것의 일, 통지 된 노드, 통지 된 실행 된 실행, 통지 된 경우, 이유 — <code>Misfire</code>, <code>Overlap</code> 하나에 대한 트리거의 과잉 정책 건너뛰기, 또는 <code>Vetoed</code> 하나에 대한 방사성 청취 거부. 개요 타일은 불빛 만을 계산합니다. 한 일 또는 한 트리거 선택, 섹션 목록 그 것, 그리고 그 backfills와 트리거. <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></p>
<ul>
<li><strong>4.9세 이상의 호스트는 트리거의 백필을 나열할 수 없습니다.</strong> 페이지는 4.9 이전의 트리거를 혼자 읽습니다. 필터는이 트리거를 단지 읽습니다. 호스트의 도구의 이유와 함께.</li>
</ul>
<h3 id="job-run-status">작업 실행 상태</h3>
<p>4.4에서 역사는 작업 당 상태를 유지: 그것의 마지막 실행, 마지막 성공, 마지막 실패 및 얼마나 많은 발생은 좋은에 대해 실패. 작업의 상태를 읽으십시오. <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">↗ 작업의 상태를 읽습니다</a></p>
<table>
<thead>
<tr>
<th>페이지</th>
<th>주요 기능</th>
</tr>
</thead>
<tbody><tr>
<td>작업</td>
<td>마지막 실행, 마지막 성공 및 실패 ×N 배지가 그 작업의 최종 실패에 연결; 페이지 당 하나 읽음</td>
</tr>
<tr>
<td>작업 세부 사항</td>
<td>Runs 패널: 마지막 실행은 실행, 그것의 요약, 마지막 성공 및 실패, 조사에 연결</td>
</tr>
</tbody></table>
<p>상태 유지 (하나 <code>IDashboardHistoryStore</code> 자신의, 호스트가 4.4 이상인 다른 프로세스의 스케줄러) 열과 패널을 나타낸다.</p>
<h3 id="job-health">작업 건강</h3>
<p>4.10에서 대시보드는 작업이주의해야 할지 보여줍니다. 왜 대답 <code>GetJobHealth</code>은 상태 검사가 너무 제공된다는 것을 제공합니다. <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></p>
<table>
<thead>
<tr>
<th>Reason 칩</th>
<th>관련 기사</th>
</tr>
</thead>
<tbody><tr>
<td>실패 ×N</td>
<td>역사의 작업의 최종 실패</td>
</tr>
<tr>
<td>ERROR에서 트리거를 설명합니다. group.name.</td>
<td>트리거의 페이지, 왜 그것을 피하지 않는가? 국가를 설명하고 재설정을 제공합니다</td>
</tr>
<tr>
<td>26 h에서 성공하지 않습니다.</td>
<td>아무것도; 그것 외에도, 대쉬보드의 시간대에 마지막 성공, 또는 결코 성공. 건강 창은 위험 색상을 착용</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>페이지</th>
<th>주요 기능</th>
<th>읽기</th>
</tr>
</thead>
<tbody><tr>
<td>개요</td>
<td>주의 사항 : 10 자력 작업과 상태 및 이유 <a href="#/quartz-4.x/packages/dashboard#needs-attention">↗ 주의해야 합니다</a></td>
<td>모든 작업의 답변, 각 5 초</td>
</tr>
<tr>
<td>작업 세부 사항</td>
<td>런 위 건강 패널: 상태, 이유, 창, 26 시간 이내에 성공해야 합니다; 늦게 때 건강하지, 또는 성공 창 없음</td>
<td>혼자 일, 건강한 대답.</td>
</tr>
<tr>
<td>작업</td>
<td>열 안에 수증, 실패 배지 아래 상태 칩은 작업이 늦어지거나 <code>ERROR</code>의 트리거가 있습니다.</td>
<td>페이지 당 한 번 읽음, 건강한 대답</td>
</tr>
</tbody></table>
<ul>
<li>나가는 소스 : 4.10보다 오래된 호스트, 자신의 <code>IQuartzApiClient</code>, 작업 상태를 유지하지 않는 역사. 개요는 4.9 대신 작업 실패를 보여줍니다.</li>
<li><strong>Windows는 여기에 편집되지 않습니다.</strong> 작업은 코드에서 하나 선언하거나 상태 검사의 <code>RequiredJobs</code>은 하나를 구성합니다. 작업 데이터 맵은 <code>QRTZ_SUCCESS_WITHIN</code> 키 읽기 전용을 보여줍니다. 모든 <code>QRTZ_</code> 키.</li>
<li>창은 지속 시간으로 읽습니다, 1 분, 26 h, 3 d 4 h; 정확한 값, <code>1.02:00:00</code>에 대한 hover.</li>
<li>HTTP를 통해 에이전트를 통해 호스트의 자신의 요구 사항을 답변합니다. 저장 위치 창에서 대쉬보드는 데이터베이스의 역사에서 저장된 작업을 판단합니다. <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></li>
</ul>
<h3 id="trigger-run-status">Trigger run 상태</h3>
<p>4.9에서 Triggers 목록은 각 트리거의 마지막 실행을 보여줍니다. 상태에서 역사는 트리거 당 유지됩니다. 트리거의 상태를 읽으십시오. <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-trigger-s-status">↗ 트리거의 상태를 읽습니다</a></p>
<table>
<thead>
<tr>
<th>주요 기능</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>마지막 실행</td>
<td>결과, 얼마나 오래 걸렸고 얼마나 오래 전 실행가 발생했습니다. 대시보드의 시간대, 노드 및 요약에서 실행 시간 동안 Hover</td>
</tr>
<tr>
<td>실패 ×N</td>
<td>아래, 트리거의 최신 발생은 좋은 실패. 마지막 실패의 메시지에 대한 Hover; 그것은 역사의 마지막 실패를 트리거하는 것을 엽니 다</td>
</tr>
<tr>
<td><code>—</code></td>
<td>이 트리거의 실행은 기록되지 않습니다 : 그것은 실행가 없으며 수동 실행, backfills 및 복구는 작업의 ran</td>
</tr>
</tbody></table>
<ul>
<li>페이지 당 한 번 읽고 새로 고침하면 페이지의 트리거에 대한 것입니다. HTTP에 1 <code>POST …/history/trigger-status/fetch</code>입니다.</li>
<li>열은 소스가 트리거 상태를 유지하지 않는 곳에 남아있다 : <code>IDashboardHistoryStore</code>의 자체, <code>QRTZ_TRIGGER_STATUS</code>없이 4.9, 데이터베이스보다 오래된 호스트.</li>
<li>역사 (<code>UseExecutionHistory()</code>)가 <code>QRTZ_TRIGGER_STATUS</code>없이 데이터베이스를 열면 <code>database/migrations/4.9/add_trigger_status_&lt;db&gt;.sql</code>가 실행되지 않는 저장소로 창을 읽습니다. 그 스케줄러는 테이블없이 시작을 거부합니다. 4.4의 <code>QRTZ_JOB_STATUS</code>가없는 것처럼.</li>
<li>롤링 업그레이드 중 4.8 노드의 발포는 계산되지 않습니다. 따라서 마지막 실행은 이전 실행보다 오래 될 수 있으며 4.8 노드의 성공은 배지를 나타냅니다.</li>
<li>트리거의 Trigger Detail 및 작업 세부 사항 테이블은 표시하지 않습니다.</li>
</ul>
<h3 id="run-statistics">실행 통계</h3>
<p>4.4에서 역사 페이지는 필터 목록과 작업 세부 페이지 차트가 무엇인지 차트합니다. 모두 <code>IExecutionHistoryStore.QueryExecutionStatistics</code>을 읽습니다. 카운트가 시간이 지남에 따라 실행됩니다. <a href="#/quartz-4.x/how-tos/job-outcomes#count-runs-over-time">↗ 카운트가 시간 이상 실행</a></p>
<table>
<thead>
<tr>
<th>창의성</th>
<th>버즈 우드</th>
</tr>
</thead>
<tbody><tr>
<td>모든 유지</td>
<td>매일 각; 각 시간은 각 동안 각 3 일 마지막에서 입니다</td>
</tr>
<tr>
<td>지난 시간</td>
<td>5 분</td>
</tr>
<tr>
<td>지난 24 시간</td>
<td>1 시간</td>
</tr>
<tr>
<td>지난 7 일</td>
<td>6 시간</td>
</tr>
<tr>
<td>지난 30 일</td>
<td>하루</td>
</tr>
</tbody></table>
<ul>
<li>창은 물통 경계에서 시작되므로 첫 번째 물통이 전체적입니다. 물통은 UTC입니다. 라벨은 선택한 시간대에 있습니다.</li>
<li>조사와 내구는 1 시간 축선에 2개의 패널, 2개의 가늠자를 가진 1개의 도표 결코 없습니다.</li>
<li>역사 페이지는 필터 변경 및 매 30 초마다 통계를 읽습니다. 행은 각 초마다 새로 고침합니다. 그림의 선은 마지막이 그들을 읽을 때 말한다, 선택한 시간대에서, 그래서 그림과 차트는 피임과 같은 행을 지연 할 수 있습니다. 페이지의 행 수는 테이블 아래 앉아서, ページを.</li>
<li>빈 스트레칭은 갭입니다. 그 행 제한에서 계산을 중단 한 저장소은 차트 아래에서 이렇게 말합니다.</li>
<li>계산할 수 없는 소스 (자신의 <code>IQuartzApiClient</code>, 호스트가 4.4 이상인 다른 프로세스의 스케줄러) 차트를 나타낸다.</li>
<li>데이터베이스 역사로 차트는 <code>PostgreSQL</code>, Oracle, SQL Server 2012+, <code>MySQL</code> 8.0+, SQLite 3.25+ 또는 Firebird 3+를 필요로 합니다. 이전 서버에서 읽힌 실패와 차트가 왼쪽; 숫자는 페이지를 계산합니다. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></li>
</ul>
<p>역사는 Quartz에 속합니다: <code>AddQuartzExecutionHistory()</code>의 기록병은 그것을, 콘테이너의 <code>IExecutionHistoryStore</code> 파악하고, <a href="#/quartz-4.x/packages/http-api#execution-history">HTTP API</a>는 동일한 줄을 봉사합니다. 배송품은 처리 및 재고가 있습니다. 그 경계는 <a href="#/quartz-4.x/configuration/reference#execution-history">ExecutionHistoryOptions</a>, 나이 (24 시간) 및 계산 (스케일러 당 피드 당 2000)이며, 대시보드를 설정 한대로 잎을 추가합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartzExecutionHistory(options =&gt;
{
    options.Retention = TimeSpan.FromDays(7);
    options.MaxEntriesPerScheduler = 20_000;
});

// Leaves those bounds alone.
services.AddQuartzDashboard();</code></pre>
<p>대쉬보드의 <code>HistoryRetention</code> 및 <code>HistoryMaxEntriesPerScheduler</code>는 <code>Retention</code> 및 <code>MaxEntriesPerScheduler</code>를 대체하여 기본(24시간, 2000)에서 변경할 때 등록 순서가 무엇이든지 사용합니다. 기본적으로 그들은 아무것도 대체; 전에 4.9.1 기본은 애플리케이션의 경계를 대체.</p>
<p>연령대는 arbitrarily old execs를 보여주는 조용한 스케줄러를 멈추게 합니다. 스케줄러의 <code>TimeProvider</code>에 측정되며, 쓰기뿐만 아니라, 쓰기를 중지하는 스케줄러에 적용됩니다. 첨부된 저장소에 창은 예외입니다. 4.11에서 아무것도 쓰지 않고 명시된 연령만 적용되며, 데이터베이스 역사가 노드를 계속 보여줍니다. <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></p>
<p>재시작을 통해 역사를 유지하려면 <code>AddQuartzDashboard</code> 이전에 자신의 저장소을 등록하십시오 (배송 등록은 <code>TryAdd</code>). 어떤 솔기 작품 :</p>
<table>
<thead>
<tr>
<th>Seam</th>
<th>Behaviour</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Extensibility.IExecutionHistoryStore</code></td>
<td>선호. 기록자가 작성한 경우, 페이지에 의해 읽고 HTTP API에 의해 제공</td>
</tr>
<tr>
<td><code>IDashboardHistoryStore</code></td>
<td>4.0 솔기, 변하지 않는; 두 방향으로 다른 것에 적응. 같은 다섯 명의 회원, 다른 이름</td>
</tr>
</tbody></table>
<ul>
<li>두 피드는 <code>SchedulerInstanceId</code>을 수행, 그래서 클러스터에 의해 공유 한 저장소는 읽기 쉬운 유지.</li>
<li>두 개의 <code>CountMisfires(name, since)</code>, 데이터베이스 백업 저장소는 하나의 <code>COUNT(*)</code>에 응답 할 수 있습니다.</li>
<li><code>AddQuartzDashboard</code> 더 이상 <code>DashboardHistoryPlugin</code>를 등록하지; 레코더는 작업이다. 유형은 여전히 작동하지만 레코더 레코드 옆에 등록 두 번마다 실행합니다.</li>
</ul>
<h3 id="enabling-the-history-plugins">역사 플러그인을 활성화하는 설명</h3>
<p>또한 응용의 로그에 기록을 작성하려면 Quartz 역사 플러그인을 추가하십시오.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UseJobHistoryLogging();
    q.UseTriggerHistoryLogging();
});</code></pre>
<h2 id="production-hardening">생산 경화</h2>
<h3 id="policy-and-role-based-authorization">정책과 역할 기반 권한 설명</h3>
<p>대시보드 액세스에 대한 명시적 정책을 사용하여 API 엔드포인트를 별도로 보호합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorization(options =&gt;
{
    options.AddPolicy("QuartzDashboardOps", policy =&gt;
    {
        policy.RequireAuthenticatedUser();
        policy.RequireRole("Operations", "SchedulerAdmin");
    });
});

builder.Services.AddQuartzDashboard(options =&gt;
{
    options.AuthorizationPolicy = "QuartzDashboardOps";
});</code></pre>
<pre data-lang="csharp"><code>app.MapQuartzHttpApi().RequireAuthorization("QuartzDashboardOps");
app.MapQuartzDashboard();</code></pre>
<p><code>AuthorizationPolicy</code> 세트로, 정책은 페이지, SignalR 허브, Blazor 회로 (<code>/_blazor</code>) 및 실패 닫힌 <code>FallbackPolicy</code>의 밑에 포함하여 정체되는 자산 엔드포인트를 포함합니다.</p>
<p>정책없이 대시보드는 권한이 없습니다. 시작은 <code>RequireAuthorization()</code> 또는 <code>AllowAnonymous()</code>가 <code>MapQuartzDashboard</code>가 반환되는지 여부를 제외하고 매핑을 거부하거나 실패 닫힌 <code>FallbackPolicy</code>를 거부합니다.</p>
<ul>
<li>정적 자산 엔드포인트 (<code>_content/Quartz.Dashboard/*</code>) 및 Blazor 회로 (<code>/_blazor</code>)는 익명 액세스를 허용하므로 실패 닫힌 <code>FallbackPolicy</code>에서 작업해야 합니다. 그들은 공개 패키지 내용, 시작 체크가 무엇인지.<ul>
<li>.NET 11에 대한 알려진 문제점: 실패 닫힌 <code>FallbackPolicy</code>의 <code>AllowAnonymous()</code>로 매핑된 대쉬보드는 무해한 사용자를 위한 회로를 시작하지 않습니다. ASP.NET Core 11는 <code>StartCircuit</code>, Blazor의 자체 허브의 <code>async</code> 방법을 보유하고 있으며 <code>FallbackPolicy</code>는 엔드포인트가 허용하는지 여부 (<a href="https://github.com/dotnet/aspnetcore/issues/69624">dotnet/aspnetcore#69624</a>). .NET 11의 익명 대시보드가 실패한 <code>FallbackPolicy</code> 없이 호스트를 필요로 합니다.</li>
</ul>
</li>
<li>페이지와 SignalR 허브는 자체의 승인 메타 데이터를 가지고 있지 않습니다. 호스트의 정책은 그들을 지배합니다. 실패 닫힌 <code>FallbackPolicy</code> 아래 <code>/quartz</code>에 대한 무관한 요청은 로그인 및 인증된 사용자를 대시보드를 얻게 됩니다. 이 웹 사이트는 귀하가 웹 사이트를 탐색하는 동안 귀하의 경험을 향상시키기 위해 쿠키를 사용합니다. 이 쿠키들 중에서 필요에 따라 분류 된 쿠키는 웹 사이트의 기본적인 기능을 수행하는 데 필수적이므로 브라우저에 저장됩니다. 또한이 웹 사이트의 사용 방식을 분석하고 이해하는 데 도움이되는 제 3 자 쿠키를 사용합니다. 이러한 쿠키 중 일부를 선택 해제하면 검색 환경에 영향을 미칠 수 있습니다.</li>
</ul>
<blockquote class="warn">
<p><code>MapStaticAssets()</code> 호스트 <code>app.MapStaticAssets()</code> (.NET 9/10 기본값)과 프레임워크 스크립트 <code>_framework/blazor.web.js</code>는 호스트 및 프레임워크 소유 엔드 포인트 Quartz을 사용하지 않는 호스트 <code>FallbackPolicy</code>을 경고. 실패로 <code>FallbackPolicy</code>은 대쉬보드 구성이 없는 사용자에게 차단합니다. 로그인 전에 봉사하기 (스타일 로그인 페이지, 말), <code>app.MapStaticAssets().AllowAnonymous();</code> 사용; 정적 웹 자산은 공개. 고전적인 <code>app.UseStaticFiles()</code> 미들웨어는 허가 전에 실행되며 <code>FallbackPolicy</code>을 무시합니다. <code>RequiresAspNetWebAssets</code>의 API 전용 프로젝트를 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#api-only-projects-no-razor-files">↗ API 전용 프로젝트 (No .razor 파일)</a></p>
<p>사용자 정의 <code>DashboardPath</code>이 대시보드에 적용되지 않습니다. 프레임워크 스크립트와 정적 자산은 대시보드의 권한 메타데이터를 운반하는 대시보드 경로에 의해 제공 됩니다. 호스트의 자체 파일이 다른 라이브러리 JS 초기화기와 같은 다른 파일이 호스트의 자신의 규칙에 개최되고, refusal은 404입니다. <code>MapStaticAssets()</code> 파일은 최종 입장이 인정되는 것을 누구에게도 전달합니다. <code>app.MapStaticAssets().AllowAnonymous()</code>는 무관한 방문자에게도 봉사합니다. <code>UseStaticFiles()</code>의 호스트에서만 웹 루트가 있는 파일은 호스트의 루트보다 엄격한 <code>FallbackPolicy</code>에 보관됩니다. 대쉬보드는 <code>UseStaticFiles()</code>가 권한화하기 전에 실행할 수 없습니다.</p>
</blockquote>
<h3 id="authorizing-the-agent-hub">에이전트 허브를 승인</h3>
<p>에이전트 허브 (<code>{DashboardPath}/agents</code>)는 기계에 대한 세 번째 표면이며 대쉬보드의 자체 허가는 도달하지 않습니다. <code>AcceptAgents</code>에 명시된 두 가지 모드가 있으며, 허브는 시작을 거부하지 않습니다.</p>
<table>
<thead>
<tr>
<th>모드</th>
<th>설정</th>
<th>에이전트가 제시합니다</th>
</tr>
</thead>
<tbody><tr>
<td>공유 비밀</td>
<td><code>Tokens.Primary</code> (및 <code>Secondary</code>는 회전)</td>
<td><code>DashboardAgentOptions.Token</code>, <code>Authorization: Bearer</code> 헤더로</td>
</tr>
<tr>
<td>Host 인증</td>
<td><code>AuthorizationPolicy</code></td>
<td><code>AccessTokenProvider</code>의 손을 설명합니다. 정책은 결정합니다.</td>
</tr>
</tbody></table>
<p>두 세트 모두 모두 적용됩니다. <code>Authorization</code> 헤더가 없거나, 허브가 붙지 않는 토큰은, aborted 및 llogging (<code>9111</code>)입니다. URL의 토큰은 읽지 않습니다. 토큰에 의해 인증 된 허브는 <code>AllowAnonymous</code>을 호스트로, 그래서 실패 닫힌 <code>FallbackPolicy</code>는 모든 에이전트 <code>401</code>에 응답하지 않습니다; 토큰 체크는 허브 방법 전에 실행됩니다. 다른 기계에 스케줄러를 프론트링하십시오. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">↗ 다른 기계에 스케줄러를 프론트링하는 것</a></p>
<h3 id="one-scheduler-at-a-time">한 번에 한 스케줄러</h3>
<p><code>AuthorizationPolicy</code>은 대시보드에 도달하는 것을 결정합니다. 기본적으로 그들은 모든 스케줄러를 볼 수 있습니다. <code>SchedulerAuthorizationPolicy</code>를 설정하여 <code>IAuthorizationService.AuthorizeAsync(user, new SchedulerResource(name), policy)</code>로 각 스케줄러를 별도로 승인하십시오.</p>
<ul>
<li>픽업 및 스케줄러 페이지는 방문자가 패스를 일정로 제공하며, 픽업자는 렌더링 된 목록에서 값이 아닌 것을 거부합니다.</li>
<li>거부된 스케줄러의 페이지는 허가되지 않은 프레임을 렌더링하고 아무것도 읽습니다. 페이지는 결코 생성되지 않습니다. 그래서 <code>IQuartzApiClient</code> 통화가 만들어집니다.</li>
<li>대시보드의 <code>IQuartzApiClient</code>를 통해 모든 호출은 <code>ReadOnly</code>와 같은 권한이 부여되므로 잘못된 스케줄러 이름을 가진 페이지가 거부됩니다.</li>
<li>라이브events 허브는 거부 된 스케줄러 그룹에 가입 거부.</li>
</ul>
<p>설정 구성: <code>AuthorizationPolicy</code>은 누구인지 결정, <code>SchedulerAuthorizationPolicy</code>는 스케줄러가 볼, <a href="#/quartz-4.x/packages/dashboard#operator-roles">OperationAuthorizationPolicy</a> 그들은 거기에 무엇을 할 수, <code>ReadOnly</code> 누구든지 변경할 수 있습니다. <code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code>는 동일한 리소스를 사용하므로 <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code>는 대쉬보드와 HTTP API를 제공합니다. 일한 예: 다 강렬. <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">↗ 자체 스케줄러에 대한 열거</a></p>
<p>대상을 통해 도달 한 스케줄러는 <code>SchedulerResource(name) { Target = target }</code>로 도착합니다. 키 <code>w1/QuartzScheduler</code>는 <code>SchedulerName = "QuartzScheduler"</code>, <code>Target = "w1"</code>입니다. 이름에 일치하는 핸들러는 일치합니다; 이름을 처리하는 것은 <code>Target</code>를 읽습니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> Standalone 호스팅은 오늘 적용되지 않은 프레임이 대쉬보드의 레이아웃에 의해 그려져 있는 반면, 이는 대쉬보드가 블로저 루트를 소유할 때만 렌더링됩니다(부품 빌더 없이 <code>MapQuartzDashboard()</code> 하중). 호스팅 모드 모두에서, 모든 스케줄러 목록, 허브 구독 및 대시보드 <code>IQuartzApiClient</code>를 통해 모든 통화는 필터링되어 있으므로 대시보드는 방문자를 거부 스케줄러로 직접 전달하지 않습니다. 하지만 애플리케이션의 자체 레이아웃 ( 기존의 Blazor Server 앱과 통합) 프레임은 그려지지 않습니다 : 방문자가 스케줄러를 자신의 수단으로 경로를 따라하는 애플리케이션은 그들에 대해 거부 할 수 없습니다. <a href="#/quartz-4.x/packages/dashboard#integrating-with-an-existing-blazor-server-app">↗ 기존 Blazor Server 앱과 통합</a></p>
</blockquote>
<p>설치되지 않은 행동은 이전 릴리스에서 다음과 같습니다. <code>AuthorizationPolicy</code>을 통과하면 모든 스케줄러가 표시됩니다.</p>
<h3 id="operator-roles">연산자 역할</h3>
<p>4.8에서 <code>OperationAuthorizationPolicy</code>은 각 방문자가 운영자 역할의 통제를 제공합니다. <code>RequireSchedulerRoles</code>로 구축 된 정책 :</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("Operations", policy =&gt; policy.RequireAuthenticatedUser())
    .AddPolicy("QuartzOperators", policy =&gt; policy.RequireSchedulerRoles(roles =&gt;
    {
        roles.Viewers.Add("ops-readonly");
        roles.Operators.Add("ops-oncall");
        roles.Administrators.Add("ops-admin");
    }));

builder.Services.AddQuartzDashboard(options =&gt;
{
    // Who reaches the dashboard at all
    options.AuthorizationPolicy = "Operations";

    // What each of them may do once they are in
    options.OperationAuthorizationPolicy = "QuartzOperators";
});</code></pre>
<table>
<thead>
<tr>
<th>(주)</th>
<th>Operation</th>
<th>역할</th>
</tr>
</thead>
<tbody><tr>
<td>모든 페이지, 스케줄러, 라이브 이벤트</td>
<td>읽습니다.</td>
<td><code>View</code></td>
</tr>
<tr>
<td>Show log</td>
<td><code>GetFireInstanceLog</code></td>
<td><code>View</code></td>
</tr>
<tr>
<td>더 많은 정보</td>
<td><code>QueryUpcomingFires</code></td>
<td><code>View</code></td>
</tr>
<tr>
<td>선택된 일시, 일정에 따라 선택된 이력서</td>
<td><code>PauseTriggerKeys</code>, <code>ResumeTriggerKeys</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>시작, 대기</td>
<td><code>Start</code>, <code>Standby</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>모두 Pause</td>
<td><code>PauseAll</code>, <code>ResumeAll</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>일시, 이력서, 작업, 트리거, 그룹 또는 선택</td>
<td><code>PauseJob</code>, <code>ResumeJob</code>, <code>PauseTrigger</code>, <code>ResumeTrigger</code>, <code>PauseJobs</code>, <code>ResumeJobs</code>, <code>PauseTriggers</code>, <code>ResumeTriggers</code>, <code>PauseJobKeys</code>, <code>PauseTriggerKeys</code>, <code>ResumeTriggerKeys</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Trigger now, Trigger group, 다시 실행합니다.</td>
<td><code>TriggerJob</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Interrupt</td>
<td><code>InterruptJob</code>, <code>InterruptJobInstance</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>오류 상태를 재설정합니다.</td>
<td><code>ResetTriggerFromErrorState</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>과거 일정 소급 실행</td>
<td><code>BackfillTrigger</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>overrides를 가진 트리거는, 뛰기 입력으로 다시 달립니다</td>
<td>작업 데이터와 <code>TriggerJob</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>세부 사항을 편집합니다.</td>
<td><code>UpdateTriggerDetails</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Save schedule</td>
<td><code>RescheduleJob</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>트리거를 추가, 중복.</td>
<td><code>ScheduleJob</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Unschedule, 선택된 Unschedule</td>
<td><code>UnscheduleJob</code>, <code>UnscheduleJobs</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>작업을 삭제합니다.</td>
<td><code>DeleteJob</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>캘린더를 만들고 편집하거나 교체하고 캘린더를 삭제</td>
<td><code>AddCalendar</code>, <code>DeleteCalendar</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Shutdown</td>
<td><code>Shutdown</code></td>
<td><code>Administer</code></td>
</tr>
</tbody></table>
<ul>
<li><p>역할과 운영은 HTTP API의; 그 <a href="#/quartz-4.x/packages/http-api#operator-roles">연산자 역할</a>은 각 하나 목록을 나열합니다. 각 역할은 아래의 하나를 포함한다. 하나의 정책은 두 개의 표면을 제공 할 수 있습니다.</p>
</li>
<li><p>페이지는 방문자의 역할만 제어하는 유일한, 회로를 위한 스케줄러 당 한 번 물었다. 어떤 역할에 방문자는 스케줄러가 없습니다. 픽업자는 그것을 나타낸다. 그 페이지는 권한이 없는 프레임을 그릴 수 있으며, 라이브 일러스트 허브는 그룹을 거부합니다.</p>
</li>
<li><p>입력이 <code>Administer</code>을 실행하는 실행의 다시 실행하십시오. 연산자는 입력없이 실행 할 수 없습니다.</p>
<table>
<thead>
<tr>
<th>어디</th>
<th>연산자가 볼 수 있는 것</th>
</tr>
</thead>
<tbody><tr>
<td>실행 페이지에</td>
<td>입력된 입력이 필요한 경우 다시 실행합니다. 다시 실행 중</td>
</tr>
<tr>
<td>목록의 역사 행은 입력을 운반</td>
<td>다시 실행하지 않습니다.</td>
</tr>
<tr>
<td>입력이 눌러서 읽는 기록 행</td>
<td>같은 이유로 경고. 아무것도 전송되지 않습니다, 그래서 액션 로그는 항목이 없습니다</td>
</tr>
</tbody></table>
</li>
<li><p>대시보드의 <code>IQuartzApiClient</code>를 통해 모든 호출은 <code>ReadOnly</code>와 같은 체크되어, 스케줄러에 도달하기 전에. 거부된 통화는 <code>UnauthorizedAccessException</code>를 제기; 페이지는 토스트를 보여줍니다, 액션 로그는 Refusion로 작업을 기록, 애플리케이션의 로그는 이벤트 <code>9118</code>. <a href="#/quartz-4.x/packages/dashboard#action-log">↗ Action Log</a></p>
</li>
<li><p><code>ReadOnly</code>은 천장을 유지 : 읽기 전용 대시보드의 관리자가 읽습니다.</p>
</li>
<li><p>스케줄러의 방문자 권리는 역할과 스케줄러의 자신의 경계를 낮춥니다. 에이전트 <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">MaxAccess</a>은 에이전트가 거부 할 것을 숨깁니다. HTTP 대상은 <code>OperationAuthorizationPolicy</code>를 대쉬보드의 자격 증명에 적용하고 <code>403</code>는 토스트입니다.</p>
</li>
<li><p>방문자의 정체는 전달되지 않습니다 : 에이전트 또는 HTTP 대상은 방문자가 아닌 대시보드를 볼 수 있습니다.</p>
</li>
<li><p>대시보드 호스트를 통해 HTTP API, MCP, 동일한 리소스와 동일한 정책을 요청, <code>Target</code> 세트, 그래서 하나의 정책은 모든 표면을 결정합니다. <a href="#/quartz-4.x/packages/http-api#through-the-dashboard-host-target">↗ 대시보드 호스트를 통해 ?target=</a></p>
</li>
<li><p>대시보드는 <code>SchedulerResource(name) { Access = View }</code>, <code>Operation</code>, 각 변경을 통해 스케줄러를 볼 수 있습니다.</p>
</li>
</ul>
<p>설치되지 않은 모든 방문자는 <code>ReadOnly</code>이 허용 할 수 있으므로 이전 릴리스에서.</p>
<h3 id="auditing-every-change">각 변경 사항을 감사 합니다</h3>
<p>4.10에서 <code>IOperatorActionAuditor</code>은 모든 연산자를 변경하기 전에 요청되며, 그것이 종료된 방법을 알려줍니다. 대쉬보드를 통해 <a href="#/quartz-4.x/packages/http-api#auditing-every-change">HTTP API</a> 및 <a href="#/quartz-4.x/packages/mcp#auditing-every-change">MCP</a>와 같은 HTTP API를 통해 연산자의 범위에서. 모든 번호 등록; 아무도 기본적으로 등록되지 않습니다, 그리고 아무도 아무것도 묻지 않습니다.</p>
<pre data-lang="csharp"><code>// database: your provider, as in options =&gt; options.UseSqlServer(connectionString)
builder.Services.AddDbContextFactory&lt;AuditDbContext&gt;(database);
builder.Services.AddScoped&lt;IOperatorActionAuditor, DatabaseAuditor&gt;();</code></pre>
<table>
<thead>
<tr>
<th>회원</th>
<th>통화</th>
<th>그것이 될 수 있습니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>Authorize(action)</code></td>
<td><code>ReadOnly</code> 및 운영 정책 이후, 스케줄러 전에 <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a></td>
<td>이유와 함께, 또는 <code>Allow(requestedBy)</code>과의 requester 이름을</td>
</tr>
<tr>
<td><code>Record(action, outcome)</code></td>
<td>변경이 종료되면 한 번의 역할이 거부됩니다.</td>
<td>기록 쓰기 설명 : <code>Done</code>, <code>NotApplied</code>, <code>Refused</code> 또는 <code>Failed</code>.</td>
</tr>
</tbody></table>
<ul>
<li>액션은 (<code>User</code>, MCP에 <code>Client</code>는 명시된대로), 를 통해 (<code>Channel</code>), 그것의 경로의 이름 (<code>PauseJob</code>, <code>SchedulerResource.Operation</code>로)의 작동, 역할 (<code>Access</code>), 스케줄러 (<code>SchedulerName</code>, <code>Target</code>), 그리고 그것은 어떤 이름: <code>Jobs</code>, <code>Triggers</code>, <code>Group</code> 필터, <code>CalendarName</code>, <code>FireInstanceId</code>. 선택은 각 키에 1개의 동작을 naming입니다. 일시 정지는 <code>Reason</code>를 나릅니다.</li>
<li><strong>RequestedBy</strong>은 실행 중인, 백필 또는 일시적인 레코드가 요청된 경우: 방문자는 여기, 몸의 <code>requestedBy</code> 또는 HTTP API의 콜러, MCP의 <code>&lt;user&gt; via MCP</code>. <code>Allow("audit:7")</code>는 <code>audit:7</code>를 대신 기록하므로 실행 또는 일시 정지는 감사 입력으로 다시 이동합니다. <code>Record</code>는 작업을 가져옵니다. 요리스너가 요청한 경우, 허용된 감사인이 아닌 요리스너 <code>Record</code>에 대한 거부된 행동은 <code>requestedBy: "audit:3"</code>을 보낼 수 있으므로, 해당 항목이 여전히 열려있고, 이 행동은 샘플이 수행될 수 있도록 감사인이 됩니다.</li>
<li>각 감사관은 등록 순서에 물어, 첫 번째 구속 승리. 모든 감사관은 어떻게 동작 종료, refusal 포함.</li>
<li>refusal은 역할과 같은 모습 : 토스트와 액션 로그 항목은 스케줄러 'acme'에서 <code>PauseJob</code>에 대한 허가를하지 말 : {reason}, 항목은 Refusion, 이벤트 <code>9119</code>은 로그입니다. 통제는 혼자 역할에서 당겨지고, 그래서 감사인은 제안되고, 눌러질 때 거절됩니다. <a href="#/quartz-4.x/packages/dashboard#action-log">↗ Action Log</a></li>
<li><code>Authorize</code>에서 던지는 감사자는 변경을 거부합니다. 감사는 서면, 이벤트 <code>9120</code>가 될 수 없습니다. <code>Record</code>에서 던지는 것은 방문자가 말한 것을 변경하지 않았습니다. 경고 토스트는 변경이 종료되고 (바디 보고서의 행동.nightly 변경 아무것도, 애플리케이션의 감사는 기록 할 수 없습니다.), 및 이벤트 <code>9121</code>는 기록됩니다. 경고 및 오류는 10 초, 다른 토스트 4를 유지.</li>
<li><code>Record</code>의 토큰은 호스트와 함께 종료되며, 방문자의 회로는 닫힌 탭이 여전히 기록됩니다.</li>
<li>감사에 도달하지 않고 <code>ReadOnly</code> 변경을 거부합니다.</li>
<li>Hook은 스케줄러의 거래에 참여하지 않습니다. 저장소은 다른 과정에서 종종 변경을 만듭니다. 변경을 놓치지 않도록 감사하려면 <code>Authorize</code>에 의도를 작성하십시오. 실패한 쓰기가 거부되며 <code>Record</code>에서 완료하십시오.</li>
</ul>
<pre data-lang="csharp"><code>public sealed class AuditEntry
{
    public long Id { get; set; }

    public required string User { get; set; }

    public required string Operation { get; set; }

    public required string Scheduler { get; set; }

    public DateTimeOffset AskedAtUtc { get; set; }

    // Null until the change has ended
    public string? Result { get; set; }

    public string? Message { get; set; }
}

public sealed class AuditDbContext(DbContextOptions&lt;AuditDbContext&gt; options) : DbContext(options)
{
    public DbSet&lt;AuditEntry&gt; Entries =&gt; Set&lt;AuditEntry&gt;();
}

public sealed class DatabaseAuditor(
    IDbContextFactory&lt;AuditDbContext&gt; contexts,
    IHostEnvironment environment,
    TimeProvider time) : IOperatorActionAuditor
{
    private const string Prefix = "audit:";

    public async ValueTask&lt;OperatorActionDecision&gt; Authorize(OperatorAction action, CancellationToken cancellationToken = default)
    {
        // A shared account names nobody
        if (environment.IsProduction() &amp;&amp; action.User.IsInRole("shared-account"))
        {
            return OperatorActionDecision.Refuse("a shared account may not change production; sign in as yourself");
        }

        // Over the HTTP API, requestedBy is the caller's word: hold it to who called. A dashboard calling this
        // host names its visitor, so its own credential may name somebody else.
        if (action.Channel == OperatorChannel.HttpApi
            &amp;&amp; action.RequestedBy is { } named
            &amp;&amp; named != action.User.Identity?.Name
            &amp;&amp; !action.User.IsInRole("quartz-dashboard"))
        {
            return OperatorActionDecision.Refuse("name yourself as the requester");
        }

        // The intent, before the change. If this throws, the change is refused.
        await using AuditDbContext db = await contexts.CreateDbContextAsync(cancellationToken);
        AuditEntry entry = Entry(action);
        db.Entries.Add(entry);
        await db.SaveChangesAsync(cancellationToken);

        // A run or a pause records this as its requester, which leads back to the entry
        return OperatorActionDecision.Allow(Prefix + entry.Id);
    }

    public async ValueTask Record(OperatorAction action, OperatorActionOutcome outcome, CancellationToken cancellationToken = default)
    {
        await using AuditDbContext db = await contexts.CreateDbContextAsync(cancellationToken);

        // On a refusal the requester is the one asked for, which a caller may have spelled like an entry's id.
        // So the intent written above is completed only while it is open and this action's.
        AuditEntry? entry = action.RequestedBy is { } requester
                            &amp;&amp; requester.StartsWith(Prefix, StringComparison.Ordinal)
                            &amp;&amp; long.TryParse(requester.AsSpan(Prefix.Length), out long id)
            ? await db.Entries.FindAsync([id], cancellationToken)
            : null;

        if (entry is null || !IsOpenFor(entry, action))
        {
            entry = Entry(action);
            db.Entries.Add(entry);
        }

        entry.Result = outcome.Result.ToString();
        entry.Message = outcome.Message;
        await db.SaveChangesAsync(cancellationToken);
    }

    private static bool IsOpenFor(AuditEntry entry, OperatorAction action) =&gt;
        entry.Result is null
        &amp;&amp; entry.User == UserOf(action)
        &amp;&amp; entry.Operation == action.Operation
        &amp;&amp; entry.Scheduler == action.SchedulerName;

    private static string UserOf(OperatorAction action) =&gt; action.User.Identity?.Name ?? "(anonymous)";

    private AuditEntry Entry(OperatorAction action) =&gt; new()
    {
        User = UserOf(action),
        Operation = action.Operation,
        Scheduler = action.SchedulerName,
        AskedAtUtc = time.GetUtcNow(),
    };
}</code></pre>
<ul>
<li>회로의 범위는 브라우저 탭으로 오래 살아. <code>IDbContextFactory&lt;T&gt;</code>을 가져, 범위 <code>DbContext</code>하지.</li>
<li>다른 프로세스의 스케줄러에 대한 변경은 여기에서 감사, 운영자가 어디에. HTTP 대상 뒤에는 호스트의 감사관이 다시 감사하며, <code>User</code>과 <code>RequestedBy</code>의 연산자로 대시보드의 자격 증명을 볼 수 있습니다. 에이전트의 호스트는 물어지지 않습니다 : 에이전트는 변경 자체를 적용합니다.</li>
<li>Action Log stays, 그리고 모든 행동이 적용된 타이틀에 따라 말한다.</li>
</ul>
<h3 id="read-only-mode">읽기 전용 모드</h3>
<p><code>ReadOnly = true</code>는 각 mutating 통제를 숨깁니다: 일시 중지, 재시작, 트리거 현재, 트리거로 배부, 재조정, 편집 세부사항, 재조립에서 과실, 중단, 삭제, 명부 및 의 일정한 시작, 대에 의하여, 일시 정지, 재개 및 폐쇄. 모든 목록, 필터, 세부 페이지 및 라이브보기 남아, 현재 실행의 표시 로그와 그 중 의제.</p>
<ul>
<li>처리 당 한 설정, 스케줄러 당 또는 방문자 당. 방문자 당 다른 힘을 위해, <code>ReadOnly</code>가 천장인 밑에 통신수 역할을 이용합니다. <code>SchedulerAuthorizationPolicy</code>는 각 방문자가 볼 수있는 제한입니다. <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a></li>
<li>매핑된 HTTP API에 영향을 미치지 않으며 별도로 허가되지 않습니다. API를 통해 읽기 전용 대시보드는 누구나 볼 수 있을 수 있습니다. <a href="#/quartz-4.x/packages/http-api#serving-reads-only">QuartzHttpApiOptions.ReadOnly</a>은 API 경로를 정량화하고, 다른 프로세스에서 API를 프론트링하는 대시보드를 바인딩합니다.</li>
</ul>
<h3 id="narrowing-which-job-types-may-be-named">작업 유형이 명명 될 수 있는 좁은 설명</h3>
<p><code>IsJobTypeAllowed</code>는 한 종류의 쓰기를 거부합니다. 대쉬보드의 <code>IQuartzApiClient</code> 이름을 통해 작업 유형의 문자열로 추가 또는 스케줄링하기 때문에, <code>NativeJob</code>을 포함한 <code>IJob</code> 이름을 쓸 수 있는 방문자 (Quartz가 실행 가능한 작업 데이터 이름)를 포함하여 <code>NativeJob</code> (을 포함하여) 이름을 입력할 수 있습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    // The predicate sees the job type name as it was written, so a namespace prefix covers
    // every spelling of the same type. The HTTP API takes the same predicate under
    // QuartzHttpApiOptions.IsJobTypeAllowed; the two surfaces are configured separately.
    options.IsJobTypeAllowed = jobType =&gt; jobType.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
});</code></pre>
<ul>
<li>거부된 이름은 <code>UnauthorizedAccessException</code>을 거부한 스케줄러로 나뉩니다.</li>
<li>클라이언트에서 시행되며, 모든 통화가 <code>ReadOnly</code>과 같이 진행됩니다.</li>
<li>사전 작성된 이름으로 이름을 가져옵니다. 아무런 해결되지 않은 대쉬보드가 HTTP API와 같이 작업 유형 이름을 해결하기 때문에, 해결하지 않습니다. 이름 공백을 정확히 입력합니다. <code>Acme.Jobs.Nightly, Acme.Jobs</code>과 <code>Version</code>, <code>Culture</code> 및 <code>PublicKeyToken</code>와 같은 이름은 동일한 유형입니다.</li>
<li>HTTP API를 덮지 않습니다. 둘 다 봉사할 때 그 표면을 위해 <code>QuartzHttpApiOptions.IsJobTypeAllowed</code>를 놓으십시오. <a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">↗ 작업 유형이 명명 될 수 있는 좁은 설명</a></li>
</ul>
<h3 id="browser-security-headers-are-the-host-s">Browser security headers가 호스트의 설명입니다</h3>
<p>Quartz는 CORS 정책 및 브라우저 보안 헤더를 설정합니다. ASP.NET Core는 <code>Access-Control-Allow-Origin</code>이 아닌 요청하지 않고 API가 기본적으로 동일하게 전송됩니다. 하지만 대쉬보드는 짜맞추며, mutating 컨트롤은 한가지가 체크 박스를 체크합니다. 정해진 연산자의 대쉬보드를 떼어내는 페이지는 두 번 클릭 스탬프를 구동할 수 있습니다. header를 다른 admin 표면 보내기 보내기:</p>
<pre data-lang="csharp"><code>app.Use(async (context, next) =&gt;
{
    context.Response.Headers["X-Frame-Options"] = "DENY";
    context.Response.Headers["Content-Security-Policy"] = "frame-ancestors 'none'";
    await next();
});</code></pre>
<p>위의 설정에서 <code>app.UseAntiforgery()</code>은 애플리케이션의 호출입니다; <code>MapRazorComponents</code>는 그것을 요구합니다.</p>
<h3 id="api-key-or-custom-authorization-checks">API 키 또는 사용자 정의 권한 확인</h3>
<p>기계에 기계 접근을 위해, 당신의 API auth 계획 (API 열쇠 핸들러, 말)를 <code>MapQuartzHttpApi()</code>에 의해 이용된 정책에 묶으십시오. 대쉬보드 전용 맞춤 체크를 위해 ASP.NET Core policy/handler 기반 권한이 적용되므로 UI, 허브 및 API가 지속적으로 시행됩니다.</p>
<h3 id="deployment-guidance-for-multi-scheduler-and-clustered-setups">멀티스케일러 및 클러스터 설정에 대한 배포 안내</h3>
<ul>
<li>클러스터를 만들 수 있는 스케줄러 작업: 대쉬보드 작업은 클러스터에 영향을 줄 수 있는 스케줄러 작업을 합니다. <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a></li>
<li>한 호스트의 많은 현지 스케줄러: 모든 등록 된 스케줄러 목록; 사용 명확하고 환경 별명. 10ants의 경우 <code>SchedulerAuthorizationPolicy</code>는 출발을 유지; 멀티 텐시브를 참조하십시오. <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">↗ 자체 스케줄러에 대한 열거</a></li>
<li>역 프록시 및 Blazor 서버: <code>WebSocket</code>/SignalR 전달을 가능하게 하고, 호스팅 스택이 필요한 경우 끈적한 세션을 제공합니다. 회로는 <code>/_blazor</code> (또는 <code>{DashboardPath}/_blazor</code> (Custom <code>DashboardPath</code>)으로 연결됩니다.</li>
<li>Split 연산자 경험: 뷰어, 연산자 및 관리자, 또는 쓰기 지원 하나 옆에 읽기 전용 대시보드 (<code>ReadOnly = true</code>)를 위한 연산자 역할과 하나의 대시보드. <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a></li>
<li>운영 보존: 내장된 역사점은 <code>ExecutionHistoryOptions</code>에 의해 경계된 처리와 메모리에 의하여, 이렇게 각 클러스터 노드는 그것을 소유합니다. 행은 노드 이름을 지정하므로 공유된 <code>IDashboardHistoryStore</code>는 전체 함대를 통해 하나의 페이지를 제공합니다. 외부 유지 또는 장기 분석에 대한 보고를 사용합니다.</li>
</ul>
<h3 id="what-authorization-does-not-narrow">어떤 허가가 좁은하지 않습니다</h3>
<p>두 제한은 <a href="#/quartz-4.x/packages/http-api#production-hardening">HTTP API</a>의 일치합니다.</p>
<ul>
<li><strong>모든 역할과 신뢰받는 방문자는 모든 역할이 허용되며 모든 역할은 모든 것을 읽습니다.</strong> 좁은 <code>ReadOnly</code> (공정 전체), <code>SchedulerAuthorizationPolicy</code> (스케일러) 및 <a href="#/quartz-4.x/packages/dashboard#operator-roles">OperationAuthorizationPolicy</a> (작업)입니다. 마지막으로 쓸 수 있는 방문자가 트리거, 일시 중지, 재개, 중단, 삭제 및 종료 될 수 있습니다. 모든 구직자의 데이터 맵과 모든 예외 메시지가 표시됩니다. 기계에 쉘을 할 때 대시보드를 승인합니다.</li>
</ul>
<blockquote class="warn">
<p>데이터 맵을 경고하는 것은 모든 페이지가 비밀 저장되지 않습니다. 데이터 맵은 일반 텍스트의 값을 보여줍니다.</p>
<ul>
<li>작업 세부 사항은 작업의지도를 보여줍니다, 트리거의 세부 사항, 스케줄러를 볼 수있는 모든 방문자.</li>
<li>overrides 형태와 편집 세부사항을 가진 트리거는 <code>Administer</code>에, 동일한 가치를 미리 채우고 보여줍니다.</li>
<li>실행 페이지는 <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">RecordInput</a>이 켜지면 스케줄러를 볼 수 있는 모든 방문자에 대한 런트의 입력을 보여줍니다.</li>
</ul>
<p><code>IConfiguration</code>, 키 볼트 또는 컨테이너에 비밀을 유지하고 작업이 하나를 찾는 데 필요한 경우지도의 이름을 넣어.</p>
</blockquote>
<ul>
<li><strong>제한이 없습니다.</strong> ASP.NET Core의 rate limiter 미들웨어는 endpoint에 적용되며 Quartz은 none을 구성합니다.</li>
</ul>
<h2 id="integrating-with-an-existing-blazor-server-app">기존 Blazor Server 앱과 통합</h2>
<p>호스트가 이미 Blazor Server (<code>MapRazorComponents&lt;App&gt;().AddInteractiveServerRenderMode()</code>)를 사용한다면 <code>MapQuartzDashboard</code> 과부하를 사용하여 <code>RazorComponentsEndpointConventionBuilder</code>를 걸립니다. 이것은 충돌 할 두 번째 <code>/_blazor</code> SignalR 엔드포인트를 피합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddRazorComponents().AddInteractiveServerComponents();
builder.Services.AddQuartzDashboard();</code></pre>
<p><code>AddQuartzDashboard</code>은 애플리케이션이없는 경우에만 Blazor Server를 등록하므로 응용 회로 옵션, <code>AddHubOptions</code> 설정 및 <code>WebSocketOptions.KeepAliveInterval</code> 스탠드, 두 개의 호출 중 먼저 제공됩니다.</p>
<pre data-lang="csharp"><code>app.UseAntiforgery();

RazorComponentsEndpointConventionBuilder blazor = app.MapRazorComponents&lt;App&gt;()
    .AddInteractiveServerRenderMode();

app.MapQuartzHttpApi().RequireAuthorization();
app.MapQuartzDashboard(blazor).RequireAuthorization();</code></pre>
<p><code>AddAdditionalAssemblies</code>은 대쉬보드의 페이지가 호스트의 엔드포인트에 등록합니다. 대쉬보드 페이지는 대쉬보드의 스크립트를 처음 로드하므로 <code>App.razor</code>는 <code>&lt;script&gt;</code> 태그가 필요 없으며 호스트의 자체 페이지가 로드되지 않습니다. 대쉬보드의 문서와 레이아웃은 사용되지 않습니다. 대쉬보드의 스타일시트, 사이드바 및 헤더 없이 애플리케이션 자체에서 페이지 렌더링을 합니다. 그래서 ... 링크와 발에 의해 봉사는 그려지지 않습니다; 어떤 통합 호스팅 변경을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#what-integrated-hosting-changes">↗ 통합 호스팅 변경 사항</a></p>
<p>호스트의 대화형 라우터는 대쉬보드 어셈블리를 너무 필요로 합니다. <code>&lt;Router&gt;</code>의 <code>AdditionalAssemblies</code>에 <code>Routes.razor</code>에 추가하십시오.</p>
<pre data-lang="razor"><code>&lt;Router AppAssembly="typeof(App).Assembly"
        AdditionalAssemblies="new[] { typeof(Quartz.Dashboard.Components.QuartzDashboardApp).Assembly }"&gt;
    ...
&lt;/Router&gt;</code></pre>
<p>이 없으면, 대쉬보드는 첫 번째 요청에 렌더링을 갖습니다. 그 후 앱의 확립된 페이지는 한 번의 회로가 시작될 것입니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 자신의 <code>MapRazorComponents</code> 옆에 매개 변수 <code>MapQuartzDashboard()</code> 호출하지 마십시오 : 두 <code>/_blazor</code> 엔드 포인트와 대쉬보드의 대화 형 페이지가 실패합니다.</p>
</blockquote>
<h3 id="what-integrated-hosting-changes">통합 호스팅 변경 사항</h3>
<p>이 페이지의 다른 모든 것은 두 모드에 적용됩니다.</p>
<table>
<thead>
<tr>
<th></th>
<th>독립 (<code>MapQuartzDashboard()</code>)</th>
<th>통합 (<code>MapQuartzDashboard(blazor)</code>)</th>
</tr>
</thead>
<tbody><tr>
<td><code>DashboardPath</code></td>
<td>Honoured; 대쉬보드는 그것의 밑에 각자 달성됩니다</td>
<td>거부 : <code>/quartz</code>에서 고정 된 노선; 사용자 정의 경로가 시작 실패</td>
</tr>
<tr>
<td>Blazor 회로 및 프레임워크 자산</td>
<td>대쉬보드 소유의 엔드포인트는 대쉬보드의 승인 메타데이터를 가지고 있습니다.</td>
<td>호스트: 실패 닫힌 <code>FallbackPolicy</code>는 그들을 지배; <code>AllowAnonymous</code> 정적 자산에 당신의 호출</td>
</tr>
<tr>
<td>권한이 없는 프레임</td>
<td>Drawn</td>
<td>그려지지 않습니다. <a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">한 번에 한 스케줄러</a>를 참조하십시오.</td>
</tr>
<tr>
<td>sidebar의 뒤로 ... 링크와 발에 의해 봉사</td>
<td>Drawn, <code>ApplicationPath</code>과의 링크</td>
<td>그려지지 않음: 애플리케이션의 레이아웃은 프레임입니다. <code>ApplicationName</code>은 여전히 탭 제목을 종료하고, 페이지는 여전히 프로세스 또는 노드가 표시하는 것을 말합니다.</td>
</tr>
</tbody></table>
<p>두 모드 모두에서, 모든 스케줄러 목록 및 허브 구독은 <code>SchedulerAuthorizationPolicy</code>에 의해 필터링됩니다. 따라서 대쉬보드는 거부 된 스케줄러를 제공하지 않습니다. 틈은 그 자신의 수단으로 방문자를 routing 만 애플리케이션입니다.</p>
<h2 id="api-only-projects-no-razor-files">API 전용 프로젝트 (No .razor 파일)</h2>
<p>자체 <code>.razor</code> 파일이 없는 호스트 프로젝트( 순수 API 프로젝트, say)는 추가해야 합니다:</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;RequiresAspNetWebAssets&gt;true&lt;/RequiresAspNetWebAssets&gt;
&lt;/PropertyGroup&gt;</code></pre>
<p>이 SDK는 앱의 정적 웹 자산에서 Blazor Framework 스크립트 (<code>_framework/blazor.web.js</code>, <code>blazor.server.js</code>)를 포함합니다. <code>/_framework/blazor.web.js</code>가 HTTP 404를 반환하지 않고: .NET 10 이 파일은 정적 웹 자산이며, ASP.NET 코어 어셈블리에 더 이상 내장되지 않습니다.</p>
<h3 id="the-third-symptom-an-empty-200">세 번째 증상 빈 <code>200</code></h3>
<p><code>MapStaticAssets()</code> 또는 <code>RequiresAspNetWebAssets</code>가 <strong>404</strong>로 표시됩니다. 세 번째 실패는 성공과 같습니다. <code>Content-Length: 0</code>와 모든 정적 자산의 답변 <code>200</code>.</p>
<pre data-lang="text"><code>/_framework/blazor.web.js       200   0 bytes
/_framework/blazor.server.js    200   0 bytes
/YourApp.styles.css             200   0 bytes</code></pre>
<p>페이지 반환 <code>200</code> 및 사전 렌더링, 하지만 대화식이되지 않습니다: 회로는 스크립트가 없습니다. 유일한 큐는 시작 주의 —</p>
<pre data-lang="text"><code>warn: Microsoft.AspNetCore.Hosting.Diagnostics[15]
      The WebRootPath was not found: ...\\wwwroot. Static files may be unavailable.</code></pre>
<p>원인 (ASP.NET 코어, Quartz): 정적 웹 자산은 <code>Development</code> 환경에서만 공개되지 않은 빌드에 대한 해결됩니다. <code>ASPNETCORE_ENVIRONMENT</code>(그래서 제작)과 같은 빌드는 끝점이 없고, 아무것도 해결하지 않습니다. 어떤 수정 작품:</p>
<ul>
<li><code>Development</code> (<code>dotnet run</code> 프로젝트의 시작 프로파일을 일반적으로 실행);</li>
<li><code>dotnet publish</code> 및 출판 출력을 실행, 배포가.</li>
</ul>
<p>실제로 로컬 트랩입니다. <code>dotnet run --no-launch-profile</code>로 시작된 언published 빌드 또는 <code>ASPNETCORE_ENVIRONMENT</code>없이 쉘에서.</p>
<h2 id="current-limitations">현재 제한</h2>
<ul>
<li>HTTP 대상은 하나의 프로세스입니다: 하나의 등록은 하나의 주소입니다; HTTP를 통해 다른 프로세스의 스케줄러를 Fronting. 함대는 <code>Target</code>을 각 공정으로 제공하고, 한 클러스터에 노드가 표시되어 있는 한 개의 클러스터로 표시됩니다. 각 표적의 식별은 대상의 <code>HttpClients</code>입니다. 로드밸런서 뒤에 클러스터를 들어, 저장소을 지정한 타겟을 사용합니다. 다이얼 대신 대시보드에 다이얼하는 프로세스는 에이전트입니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">↗ HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</a> <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a> <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a> <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">↗ 다른 기계에 스케줄러를 프론트링하는 것</a></li>
<li>에이전트가 하나의 인스턴스로 실행되는 대시보드: 허브는 허용된 프로세스에 등록을 유지하므로, load balancer 뒤에 대시보드가 각 에이전트를 보여줍니다. 예를 들어 다이얼을 덮습니다.</li>
<li>클러스터의 실패는 검출 라운드 당이다: 회원은 저장 백업 통화는 모든 <code>ClusterDetectionInterval</code>을 다시 입력하고, 그 다음 때까지 라운드 답변과 함께 죽는 회원.</li>
<li>저장 대상은 노드 로컬에서 할 수 없으며, 생동감은 불타지 않습니다. <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">어떤 창을 할 수 없으며 할 수 없습니다.</a></li>
<li><a href="#/quartz-4.x/packages/dashboard#following-a-running-firing-s-log">실행중인 firing의 로그</a>는 노드에서만 읽습니다. 노드가 실행되는 것을 통해, 해당 노드가 창을 열지 않고 <code>UseExecutionLogCapture()</code>을 호출하는 스케줄러에서만 읽습니다. 실행된 firing의 로그를 따르십시오.</li>
<li><strong>네이터 라이브 로그와 액션 로그는 기록입니다.</strong> 라이브 로그는 페이지가 열리기에서 100 이벤트를 유지; 액션 로그는이 프로세스의 대쉬보드에서 250 유지. Neither는 재시작 또는 무손실을 살아남습니다. 당신이 다시 돌아가야 할 모든 것에 대한 메트릭을 사용합니다. Action Log 항목의 <code>ILogger</code> 사본은 생존합니다. 모든 변화의 튼튼한 기록을 위해, 감사를 등록하십시오. <a href="#/quartz-4.x/packages/opentelemetry-integration">↗ 관측 가능성</a> <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">↗ 각 변경 사항을 감사 합니다</a></li>
<li><strong>타임라인은 대부분의 500개의 런치에서 읽으며, 대부분의 500개의 트리거에서 이름 필터를 읽습니다.</strong> 더 많은 실행과 창은 최신 500을 보여 주었다. 이름 필터의 트리거 이름 일치는 500에서 중지, 그래서 일부 누락 될 수 있습니다; 그것의 일 이름 일치는 캡핑되지 않습니다. <a href="#/quartz-4.x/packages/dashboard#timeline">Timeline</a>을 참조하십시오.</li>
<li>대부분의 1,000 실행에서 <a href="#/quartz-4.x/packages/dashboard#agenda">의제</a> 목록, 대부분의 7 일 창 이상과 대부분의 10,000 부적 트리거에서, 그리고 캡이 그것을 잘라 어디를 말한다. 일정의 시간 목록: misfire 처리, 차단, 실행 그룹 제한, 대기 및 노드 실행가 시뮬레이션되지 않습니다. 의제정보</li>
<li>역사는 기본적으로 인 메모리 및 per-process이므로 클러스터에 부착 된 대쉬보드는 빈 역사 페이지를 보여줍니다. 지속점에서 <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">UsePersistentStore(store =&gt; store.UseExecutionHistory())</a>은 각 노드가 <code>QRTZ_EXECUTION_HISTORY</code> 및 <code>QRTZ_MISFIRE_HISTORY</code>에 쓰기를 합니다. in-memory 작업 저장소에 스케줄러에는 역사에 대한 데이터베이스가 없습니다. 실행 역사와 실행을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></li>
<li><strong>읽기 전용은 공정당 한 설정입니다.</strong> 각 방문자가 자신의 작업 역할이며, 그들은 볼 일정한 스케줄러는 한 번에. "acme may look, globalx may act" needs <code>OperationAuthorizationPolicy</code> 핸들러의 자신의, 이는 <code>SchedulerResource</code>에서 스케줄러와 작업을 읽을 수 있습니다. <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a> <a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">↗ 한 번에 한 스케줄러</a></li>
<li>불 타일과 클러스터 페이지는 저장소가 대답 할 수 있는 것을 보여줍니다 : 불쾌한 피드에 대한 돌진, 체크 인 상태로 저장소를위한 하나의 노드. 네이터는 0의 수입니다.</li>
<li>유형 편집기는 좁은: 작업 데이터 오버라이드, 4.3에서 트리거의 세부 사항과, 4.9, 6 내장 유형의 저장 작업 및 달력에 대한 다섯 내장 종류의 트리거. 작업은 UI에서 생성되지 않습니다., 당신의 자신의 유형의 트리거는 재개되지 않으며, 달력의 기본 달력은 편집되지 않는 것보다 유지됩니다.</li>
<li>스케줄러 콘솔은 작업 툴이 아닙니다. 작업 의존성, DAG 및 비즈니스 프로세스 시각화는 Quartz 모델 밖에 있습니다.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Dashboard">Quartz.Dashboard</a> is a Blazor dashboard for Quartz.NET. It runs
inside your ASP.NET Core application and renders the schedulers registered in that application.</p>
<blockquote>
<p><strong>TIP</strong>  No web application to host it in?
From 4.8 the dashboard also ships as a program of its own, configured from settings alone: the <code>quartz-dashboard</code>
tool and the <code>ghcr.io/quartznet/quartz-dashboard</code> image. See <a href="#/quartz-4.x/packages/dashboard-host">Dashboard Host</a>, and
<a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a> to run it from an Aspire AppHost.</p>
</blockquote>
<h2 id="features">Features</h2>
<p>Sixteen pages, listed under <a href="#/quartz-4.x/packages/dashboard#the-pages">The pages</a>.</p>
<ul>
<li><strong>Reads the schedulers in its own container</strong>, through the container's <code>IQuartzApiClient</code>: usually the
schedulers this process runs, with nothing to configure. A scheduler in <em>another</em> process is registered with
<code>AddQuartzHttpClient</code>; see
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">Fronting a scheduler in another process over HTTP</a>.</li>
<li><strong>Or shows every scheduler in a database</strong>, with nothing asked of the processes running them. <code>AttachStore</code>
discovers them and shows each as a window on the shared store; use it for a cluster behind a load balancer.
See <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">Store-attached targets</a>.</li>
<li><strong>Every scheduler the container knows</strong>, including a registration nothing has built yet (shown as such). The
header's picker switches between them and every page follows.</li>
<li><strong>Cluster-aware.</strong> With a persistent job store, the executing view, fire counts and node listing cover the
whole cluster, and the pages say which scope they show.</li>
<li><strong>A control panel</strong>, from 4.3: <a href="#/quartz-4.x/packages/dashboard#editing-a-trigger">edit a trigger in place</a>,
<a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">backfill it</a>, <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">filter the listings</a> and
<a href="#/quartz-4.x/packages/dashboard#acting-on-a-selection">act on a selection</a>. From 4.9, <a href="#/quartz-4.x/packages/dashboard#calendars">create and edit calendars</a> of every built-in type.</li>
<li><strong>Execution history</strong>, installed automatically and bounded by age and count. It is in-memory and per-process
unless you <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">give it a store</a>; for a scheduler in another process it is read
from that process.</li>
<li><strong>A live event stream</strong> from Quartz itself: in process for a local scheduler, over the HTTP API's event route
for <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">a remote one</a>. The pages do not connect back to the
dashboard's hub; the hub is still served and fed for your own clients.</li>
<li><strong>Three composable authorization levels</strong>: who reaches the dashboard, which schedulers they see, and whether
anyone may change anything. See <a href="#/quartz-4.x/packages/dashboard#production-hardening">Production hardening</a>.</li>
<li><strong>A time zone picker and a theme toggle</strong> in the header. Absolute times render in the picked zone; ages such
as a last check-in or last fire are also shown relative. Below 1400 px wide, from 4.9, both are behind the
settings button at the header's right, so the header keeps to one row.</li>
<li><strong>Triage</strong>, from 4.9: a trigger's page says <a href="#/quartz-4.x/packages/dashboard#why-isn-t-it-firing">why it isn't firing</a>, the Overview lists what
<a href="#/quartz-4.x/packages/dashboard#needs-attention">needs attention</a>, the <a href="#/quartz-4.x/packages/dashboard#cluster">Cluster</a> page shows each node's Quartz version, and the
header <a href="#/quartz-4.x/packages/dashboard#finding-a-job-or-trigger-by-name">finds a job or trigger by name</a>.</li>
<li><strong>Inside an application</strong>, from 4.10: a way back to it at the top of the sidebar, and its name at the end of every
tab title. See <a href="#/quartz-4.x/packages/dashboard#inside-an-application">Inside an application</a>.</li>
<li><strong>Which process served the page</strong>, from 4.10: <em>Served by</em> and the machine name at the foot of the sidebar, as
OpenTelemetry's <code>host.name</code> and the usual log enrichers record it (the pod's name in Kubernetes), so a screenshot
says which instance it came from.</li>
<li><strong>A collapsible sidebar.</strong> Its toggle folds it to an icon rail. The choice is kept per browser, as the theme and
time zone are: in local storage and in a cookie (<code>qz_sidebar_collapsed</code>, <code>qz_theme</code>, <code>qz_tz</code>), so a page arrives
in them.</li>
</ul>
<h2 id="installation">Installation</h2>
<p>The package brings <code>Quartz.AspNetCore</code> with it:</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Dashboard</code></pre>
<h2 id="basic-setup">Basic setup</h2>
<p>Configure Quartz, enable the HTTP API, and add the dashboard services.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz();

builder.Services.AddQuartzHttpApi(options =&gt;
{
    options.ApiPath = "/quartz-api";
});

builder.Services.AddQuartzDashboard();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>Map endpoints:</p>
<pre data-lang="csharp"><code>WebApplication app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();

// the dashboard's stylesheet and scripts are static web assets, so something
// has to serve them
app.MapStaticAssets();

app.MapQuartzHttpApi().RequireAuthorization();
app.MapQuartzDashboard().RequireAuthorization();</code></pre>
<p>The dashboard UI is at <code>/quartz</code> by default.</p>
<ul>
<li>The <a href="#/quartz-4.x/packages/http-api">HTTP API</a> is optional: the pages read local schedulers directly.</li>
<li>The order of the four <code>Add…</code> calls does not matter; nothing is built until the service provider is.</li>
</ul>
<p>Three pipeline lines are required by the host:</p>
<ul>
<li><strong><code>app.MapStaticAssets()</code></strong> (or the older <code>app.UseStaticFiles()</code>) serves the dashboard's stylesheet and
scripts, static web assets under <code>_content/Quartz.Dashboard/</code>. Without it they answer 404 and the pages render
unstyled and inert. A project with no <code>.razor</code> files also needs
<a href="#/quartz-4.x/packages/dashboard#api-only-projects-no-razor-files"><code>&lt;RequiresAspNetWebAssets&gt;true&lt;/RequiresAspNetWebAssets&gt;</code></a>, or
<code>/_framework/blazor.web.js</code> is missing and nothing responds to a click.</li>
<li><strong><code>app.UseAuthentication()</code></strong> needs a registered scheme, such as <code>AddAuthentication(…).AddCookie()</code> or an
OpenID Connect handler. Quartz authorizes but does not authenticate. With no scheme registered,
<code>UseAuthentication()</code> fails at startup, resolving <code>IAuthenticationSchemeProvider</code>.</li>
<li><strong><code>.RequireAuthorization()</code></strong> satisfies the startup check below.</li>
</ul>
<blockquote class="danger">
<p><strong>DANGER</strong>  A mapping that says nothing about authorization does not start
The dashboard has no authentication of its own. Its pages start, stand by, shut down, pause, resume, delete and
trigger, and <code>ReadOnly</code> is <code>false</code> by default. <code>AddJob</code>, as on the HTTP API, takes a job's type as a <strong>string from
the request</strong>, resolved later with <code>Type.GetType</code> against the host's probing path. With
<a href="#/quartz-4.x/packages/quartz-jobs"><code>Quartz.Jobs</code></a> on that path the string can reach <code>NativeJob</code>, which starts a process named in job
data: an unauthenticated dashboard is remote code execution. Its execution history also shows every job
exception's message.</p>
<p>So <code>app.MapQuartzDashboard()</code> with no authorization statement fails at startup, before the server binds its
listener. The message names the three statements:</p>
<ul>
<li><code>app.MapQuartzDashboard().RequireAuthorization()</code> authorizes its pages and live-events hub;</li>
<li><code>QuartzDashboardOptions.AuthorizationPolicy</code> authorizes those plus the Blazor circuit and static assets; see
<a href="#/quartz-4.x/packages/dashboard#policy-and-role-based-authorization">Policy and role-based authorization</a>;</li>
<li><code>app.MapQuartzDashboard().AllowAnonymous()</code> serves it to anyone, deliberately.</li>
</ul>
<p>A non-null <code>AuthorizationOptions.FallbackPolicy</code> also satisfies the check. An application that calls
<code>AddQuartzDashboard()</code> and never maps it is not checked.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong>  What <code>MapQuartzDashboard</code> returns
An <code>IEndpointConventionBuilder</code> covering the pages <strong>and</strong> the live-events hub, so <code>RequireAuthorization()</code> on it
covers the whole dashboard. The <code>RazorComponentsEndpointConventionBuilder</code> of the pages alone would miss the hub,
and in the integrated overload would also reach the host application's own pages.</p>
</blockquote>
<h2 id="options">Options</h2>
<p><code>AddQuartzDashboard(options =&gt; …)</code> takes ten settings. None points the dashboard at a scheduler: <strong>it renders
the schedulers registered in its own application</strong>, through the container's <code>IQuartzApiClient</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>DashboardPath</code></td>
<td><code>/quartz</code></td>
<td>Base path of the UI; see <a href="#/quartz-4.x/packages/dashboard#hosting-under-a-custom-path">Hosting under a custom path</a></td>
</tr>
<tr>
<td><code>ApplicationPath</code></td>
<td>none</td>
<td>Where the sidebar's <em>Back to …</em> link goes, from 4.10; see <a href="#/quartz-4.x/packages/dashboard#inside-an-application">Inside an application</a></td>
</tr>
<tr>
<td><code>ApplicationName</code></td>
<td>none</td>
<td>The application's name, in that link and at the end of every tab title, from 4.10</td>
</tr>
<tr>
<td><code>AuthorizationPolicy</code></td>
<td>none</td>
<td>Policy for pages, hub, circuit and assets; see <a href="#/quartz-4.x/packages/dashboard#policy-and-role-based-authorization">Policy and role-based authorization</a></td>
</tr>
<tr>
<td><code>SchedulerAuthorizationPolicy</code></td>
<td>none</td>
<td>Policy each <em>scheduler</em> is held to; see <a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">One scheduler at a time</a></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td>Hides every mutating action (pause, resume, trigger-now, reschedule, unschedule, delete, …)</td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td>none</td>
<td>Predicate over a job type <em>name</em>; refused raises <code>UnauthorizedAccessException</code>; see <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">Narrowing which job types may be named</a></td>
</tr>
<tr>
<td><code>HistoryRetention</code></td>
<td>24 hours</td>
<td>Any other value replaces the history's <code>Retention</code>; see <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">Execution history and misfires</a></td>
</tr>
<tr>
<td><code>HistoryMaxEntriesPerScheduler</code></td>
<td><code>2000</code></td>
<td>Any other value replaces the history's <code>MaxEntriesPerScheduler</code></td>
</tr>
<tr>
<td><code>ClusterDetectionInterval</code></td>
<td>1 minute</td>
<td>How often targets fronting one cluster are merged into one row; <code>null</code> never merges. See <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">A cluster behind several targets</a></td>
</tr>
</tbody></table>
<p>Both history bounds and the detection interval must be positive or startup fails; a zero window would forget
every execution immediately and look like a missing history plugin.</p>
<blockquote>
<p><strong>TIP</strong>  Pointing a dashboard at another process
Register that scheduler with <code>AddQuartzHttpClient</code>; the dashboard renders it beside the local ones. See
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">Fronting a scheduler in another process over HTTP</a>.
<code>AddQuartzDashboard</code> registers its client with <code>TryAdd</code>, so you can register your own <code>IQuartzApiClient</code> to make
the pages read something else.</p>
</blockquote>
<h3 id="writing-your-own-iquartzapiclient">Writing your own <code>IQuartzApiClient</code></h3>
<p>An implementation must follow the interface's two promises to render like the shipped one:</p>
<ul>
<li><strong>A missing thing is a <code>KeyNotFoundException</code>.</strong> Every member taking a <code>schedulerName</code> throws it for an
unknown scheduler; <code>GetScheduler</code>, <code>GetJobDetail</code>, <code>GetTrigger</code> and <code>GetCalendar</code> also throw it when the item
is gone. The dashboard's error boundary shows the not-found page. Returning <code>null!</code> faults the page instead.</li>
<li><strong>An unreportable value is a value, not a refusal.</strong> <code>GetExecutionLimits</code> returns
<code>ExecutionLimitsDto.CannotReport</code> when the source cannot say; the overview draws that differently from "no
limits".</li>
</ul>
<p><strong>Members added during 4.x arrive as default interface members</strong>, so your implementation keeps compiling. The
default body reports the datum as unavailable, like <code>CannotReport</code>; override it when your source can answer.
<code>GetJobRunStatus</code>, <code>GetJobRunStatuses</code> and <code>QueryExecutionStatistics</code> (4.4), and <code>QueryJobRunStatuses</code>,
<code>QueryTriggerRunStatuses</code> and <code>QueryUpcomingFires</code> (4.9), throw <code>NotSupportedException</code> by default, and the pages
leave out what they would show. <code>GetUpcomingFireTimes</code> (4.7) computes from <code>GetTrigger</code> and <code>GetCalendar</code> by
default; <code>QueryUpcomingFires</code> does not, because that would be a read per trigger. <code>GetFireInstanceLog</code> (4.9) throws
<code>NotSupportedException</code> by default, and Currently Executing's <em>Show log</em> says so in its words.</p>
<h2 id="the-pages">The pages</h2>
<p>All sixteen are under <code>{DashboardPath}</code> (<code>/quartz</code> by default) and render the scheduler selected in the header's
picker, so switching schedulers keeps you on the same page.</p>
<table>
<thead>
<tr>
<th>Page</th>
<th>Route</th>
</tr>
</thead>
<tbody><tr>
<td>Overview</td>
<td><code>/quartz</code></td>
</tr>
<tr>
<td>Jobs, and one job</td>
<td><code>/quartz/jobs</code>, <code>/quartz/jobs/{Group}/{Name}</code></td>
</tr>
<tr>
<td>Triggers, and one trigger</td>
<td><code>/quartz/triggers</code>, <code>/quartz/triggers/{Group}/{Name}</code></td>
</tr>
<tr>
<td>Calendars, and one calendar</td>
<td><code>/quartz/calendars</code>, <code>/quartz/calendars/{CalendarName}</code></td>
</tr>
<tr>
<td>Currently Executing</td>
<td><code>/quartz/executing</code></td>
</tr>
<tr>
<td>Schedulers</td>
<td><code>/quartz/schedulers</code></td>
</tr>
<tr>
<td>Cluster</td>
<td><code>/quartz/cluster</code></td>
</tr>
<tr>
<td>Execution History, and one execution</td>
<td><code>/quartz/history</code>, <code>/quartz/history/{EntryId}</code></td>
</tr>
<tr>
<td>Timeline</td>
<td><code>/quartz/timeline</code></td>
</tr>
<tr>
<td>Agenda</td>
<td><code>/quartz/agenda</code></td>
</tr>
<tr>
<td>Live Logs</td>
<td><code>/quartz/live</code></td>
</tr>
<tr>
<td>Action Log</td>
<td><code>/quartz/actions</code></td>
</tr>
</tbody></table>
<p>Detail pages are covered with their listing below. What the numbers mean for a cluster in trouble is in
<a href="#/quartz-4.x/operations">Operating a Cluster</a>.</p>
<p>From 4.10 each page names the browser's tab and history entry, page first: <code>Jobs · Quartz.NET</code>, then the
<a href="#/quartz-4.x/packages/dashboard#inside-an-application">application's name</a> when one is set. A detail page names its thing first, as it shows the key:
<code>reports.nightly · Job</code>, <code>· Trigger</code>, <code>· Calendar</code>, and an execution by its job, <code>reports.nightly · Execution</code>. The dashboard's document has no <code>&lt;title&gt;</code> of its own;
a frame with no page, such as a scheduler the visitor may not see, reads <code>Quartz.NET</code>.</p>
<p>A page reads again on a timer or when you ask it to:</p>
<table>
<thead>
<tr>
<th>Page</th>
<th>Reads again</th>
</tr>
</thead>
<tbody><tr>
<td>Currently Executing, Execution History, and the Overview's executing count</td>
<td>Every second</td>
</tr>
<tr>
<td>Currently Executing's <em>Show log</em> dialog</td>
<td>Every two seconds while it is open</td>
</tr>
<tr>
<td>Cluster, and the Overview's other tiles, execution groups, and <em>Needs attention</em>'s failing jobs and overdue count</td>
<td>Every five seconds</td>
</tr>
<tr>
<td>The Overview's runs of the last 24 hours</td>
<td>Every 30 seconds</td>
</tr>
<tr>
<td>Timeline</td>
<td>On its Jobs and Triggers refresh intervals</td>
</tr>
<tr>
<td>Jobs, Triggers, Calendars, Schedulers, Agenda, and one job, trigger, calendar or, from 4.9, execution</td>
<td>When you press <strong>Refresh</strong>, beside <em>Last updated</em></td>
</tr>
</tbody></table>
<ul>
<li>A timer stops while the browser tab is hidden. The page reads once when the tab is shown again.</li>
<li><strong>Refresh</strong> also reads the scheduler status in the header. So does the Overview, when the status it read
has changed.</li>
<li>Leaving a page cancels the read it has in flight. Only reads are cancelled: an action that was sent, such
as a pause or a delete, finishes, and its toast and Action Log entry still report it.</li>
<li>Changing the time zone redraws the page and reads nothing. On the Timeline, bar tooltips take the new
zone at its next refresh.</li>
</ul>
<p>On the Overview, Jobs, Triggers, Execution History, Calendars, Schedulers, and one job, trigger, calendar or
execution, a refresh that fails keeps what the page last read and marks it <strong>Stale</strong> beside <em>Last updated</em>, with
the reason on hover. The next refresh that answers clears the mark. Only a page with nothing read yet shows the
error and <em>Retry</em>. From 4.11 a job, trigger or calendar that is not there is said as <em>Job not found</em>, with what the
scheduler said and a link to the listing, and no <em>Retry</em>: asking again cannot bring it back.</p>
<p>From 4.11 an address under <code>{DashboardPath}</code> that names no page, such as a link to a page an older version had,
answers 404 with the dashboard's own <em>Page not found</em>, in its layout, where it was an empty response. An address
with a file extension, such as a missing script, stays a plain 404. A dashboard integrated into an application's
Blazor root (<a href="#/quartz-4.x/packages/dashboard#integrating-with-an-existing-blazor-server-app">Integrating with an existing Blazor Server app</a>)
leaves an unknown address to the application's router.</p>
<h3 id="overview">Overview</h3>
<p><code>/quartz</code> opens on the scheduler's controls, outside read-only mode: start, stand-by, pause all, resume all and
shutdown. The scheduler's status is in the header, beside the picker. Under the controls, from 4.11, is
<a href="#/quartz-4.x/packages/dashboard#needs-attention">Needs attention</a>, which the totals stood over before. Then come the totals (jobs, triggers,
firings in flight, triggers in error, nodes), each from 4.11 a link to the page that lists what it counts, and
four breakdowns:</p>
<ul>
<li><strong>Trigger-state histogram</strong>: counts of <code>Normal</code>, <code>Paused</code>, <code>Blocked</code>, <code>Error</code> and <code>Complete</code> triggers. Each
links to the Triggers page filtered to that state, as <code>/quartz/triggers?state=Paused</code> does for any state. The
counts are counting queries, so cost does not grow with trigger count.</li>
<li><strong>Paused groups</strong>: how many trigger groups and job groups are paused, in one tile. It counts empty paused
groups too, which no listing shows and which are a common silent cause of
<a href="#/quartz-4.x/operations#nothing-is-firing">Nothing is firing</a>.</li>
<li><strong>Misfires</strong> within the window the history keeps misfires for, <code>MisfireRetention</code> or else <code>Retention</code>, which the
label names (<code>Misfires (last 24 h)</code> by default). A source with no misfire feed shows a dash, not a zero. Links
to <code>/quartz/history#misfires</code>; see <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">Execution history and misfires</a>.</li>
<li><strong>Execution groups</strong>: one row per <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> with its limit, the
limit's scope, firings in flight and remaining headroom — and, on a node that routes, whether the group is
served here and how many of its triggers are overdue; see <a href="#/quartz-4.x/packages/dashboard#execution-groups">Execution groups</a>.</li>
</ul>
<p>The <strong>Nodes</strong> tile shows the node count and, when any exist, the number not <code>Alive</code>, turning red then. From 4.9 it
adds <em>mixed versions</em>, in amber, while the live nodes run different Quartz versions. It links to the Cluster page.
A non-clustered scheduler shows <code>1</code>.</p>
<p>The page ends with recent <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> entries.</p>
<h3 id="needs-attention">Needs attention</h3>
<p>From 4.9, the Overview answers "is anything wrong right now?" in one panel. Each part is one read, never one per
row.</p>
<table>
<thead>
<tr>
<th>Part</th>
<th>Shows</th>
<th>Read</th>
</tr>
</thead>
<tbody><tr>
<td>Overdue triggers</td>
<td>How many <code>Normal</code> (waiting) triggers are more than 5 minutes past their next fire time, linking to the Triggers page narrowed to them</td>
<td><code>QueryTriggers</code> with <code>State = Normal</code>, <code>NextFireTimeBefore</code> and <code>Take = 0</code>, every five seconds</td>
</tr>
<tr>
<td>Jobs needing attention</td>
<td>From 4.10, the 10 gravest jobs that <a href="#/quartz-4.x/packages/dashboard#job-health">need attention</a>: each job's status chip, and why, with a chip per reason</td>
<td><code>GetJobHealth</code>, every five seconds</td>
</tr>
<tr>
<td>Failing jobs</td>
<td>Where the source cannot say which jobs need attention (a host older than 4.10, a client of your own): the 10 jobs failing the most <a href="#/quartz-4.x/packages/dashboard#job-run-status">times in a row</a>, with <em>failing ×N</em> linking to their failed runs and the last failure's time and message</td>
<td><code>QueryJobRunStatuses</code> with <code>Failing = true</code>, every five seconds</td>
</tr>
<tr>
<td>Runs, last 24 hours</td>
<td>The <a href="#/quartz-4.x/packages/dashboard#run-statistics">run statistics</a> chart for the day: runs, success rate and failures</td>
<td><code>QueryExecutionStatistics</code>, every 30 seconds, History's cadence</td>
</tr>
</tbody></table>
<ul>
<li><strong>"Overdue" is a waiting trigger more than 5 minutes past its fire time</strong>, the cutoff the execution-groups
panel and <em>Why isn't it firing?</em> use too.</li>
<li><strong>The jobs needing attention are ranked</strong> <em>Unhealthy</em> first, then by how many times in a row they failed, then by
the latest failure. The sentence above the table gives the total.</li>
<li><strong>The failing jobs are ranked from the first 250 by name</strong> when more than 250 are failing; the sentence above
the table says so.</li>
<li><strong>A part whose source cannot answer is left out</strong>, as the Jobs page leaves out its columns: a history that
keeps no per-job status, a source that counts no runs, a host older than 4.3 for the overdue count.</li>
<li>It works the same in process, over HTTP, through an agent and on a window.</li>
</ul>
<h3 id="finding-a-job-or-trigger-by-name">Finding a job or trigger by name</h3>
<p>From 4.9, the header's search box finds a job or trigger on any page. Type at least two characters.</p>
<ul>
<li>It searches the selected scheduler's job names and trigger names (<code>NameContains</code>), up to 8 of each.</li>
<li>Each result links to its page. <em>See all</em> opens the Jobs or Triggers listing filtered by the same text.</li>
<li>It reads once typing pauses for 300 ms. A keystroke cancels the read still in flight, so a slow target answers
only the last text.</li>
<li>From the keyboard: <em>↓</em> and <em>↑</em> move through the results, <em>Enter</em> opens the highlighted one, and <em>Escape</em> closes
the list and keeps the text. Leaving the box, or following a result, closes it too. A lookup still pending
when focus leaves finishes, and <em>↓</em> shows what it found. The box is an ARIA combobox, so a screen reader
announces the highlighted result.</li>
<li>On a screen 768 px wide or less, the box takes a row of its own under the scheduler picker.</li>
<li>Over a slow HTTP target the read is bounded by the target's client timeout.</li>
</ul>
<h3 id="jobs-triggers-and-calendars">Jobs, Triggers and Calendars</h3>
<p><code>/quartz/jobs</code>, <code>/quartz/triggers</code> and <code>/quartz/calendars</code> are searchable, paged listings; each row links to a
detail page.</p>
<table>
<thead>
<tr>
<th>Listing</th>
<th>Detail page shows</th>
<th>Actions outside read-only mode</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Jobs</strong>: job details and keys; from 4.4, each job's <a href="#/quartz-4.x/packages/dashboard#job-run-status">last run, last success and <em>failing ×N</em></a></td>
<td>the <code>JobDataMap</code>, the triggers pointing at the job, and its run status; from 4.10, its own <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">job timeout</a></td>
<td>trigger-now with overrides, pause, resume, delete; from 4.9, <a href="#/quartz-4.x/packages/dashboard#adding-a-trigger"><em>Add trigger</em></a></td>
</tr>
<tr>
<td><strong>Triggers</strong>: from 4.8, <a href="#/quartz-4.x/packages/dashboard#the-schedule-and-fire-times">the schedule in words, and next and previous fire</a>; from 4.9, each trigger's <a href="#/quartz-4.x/packages/dashboard#trigger-run-status">last run and <em>failing ×N</em></a>; state, execution group</td>
<td>from 4.7, its <a href="#/quartz-4.x/packages/dashboard#upcoming-fires">upcoming fires</a>; from 4.8, the schedule in words beside its expression; the trigger's <code>JobDataMap</code>, priority, calendar, misfire instruction and threshold, whether a simple trigger is measured from completion, preferred node, its <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a>, retries made for the current occurrence, from 4.10 its own <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">job timeout</a>, its <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a></td>
<td>pause, resume, unschedule, <em>reset error state</em>, a <a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">schedule editor</a> (for every kind from 4.9, cron before) and, from 4.3, <a href="#/quartz-4.x/packages/dashboard#editing-a-trigger"><em>Edit details</em></a> and <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger"><em>Backfill…</em></a>; on the listing, <a href="#/quartz-4.x/packages/dashboard#acting-on-a-selection">bulk actions</a></td>
</tr>
<tr>
<td><strong>Calendars</strong>: names; from 4.9, each one's type</td>
<td>from 4.9, <a href="#/quartz-4.x/packages/dashboard#calendars">the calendar's own rules</a>, its time zone, the calendars under it and how many triggers use it</td>
<td>from 4.9, <a href="#/quartz-4.x/packages/dashboard#calendars">create or edit</a> a calendar of any of the six built-in types; delete</td>
</tr>
</tbody></table>
<ul>
<li><code>?state=</code> opens the trigger listing filtered, as the overview's histogram links do. Every other filter is a
query parameter too; see <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">Filtering the listings</a>.</li>
<li>From 4.11, the Jobs and Triggers listings are each one table. A group is a heading row of it, with its own
actions (<em>Pause group</em>, <em>Resume group</em> and, on Jobs, <em>Trigger group</em>), the group's state on Jobs and its
selection box on Triggers. A key links to the detail page, as the whole row does, and there is no <em>Details</em>
column.</li>
<li>From 4.11, a row has one line of actions. A job's row offers <em>Trigger now</em> and a <em>⋯</em> menu with <em>Pause</em>,
<em>Resume</em> and <em>Delete</em>. A trigger's row offers <em>Pause</em> or <em>Resume</em>, whichever applies, and a <em>⋯</em> menu with
<em>Unschedule</em>. <em>⋯</em> opens on a click or <em>Enter</em>, and <em>Escape</em> closes it.</li>
<li>On Jobs, <em>Last success</em> and <em>Succeeds within</em> give way in a window 768 to 939 px wide, so the table fits its
card there; the job's own page shows both. Below 768 px the table scrolls inside its card.</li>
<li>From 4.9, a listing never cuts a key short. One too long for its column wraps, first after the group's dot, then
inside the name, and <em>Copy</em> stays beside it.</li>
<li>From 4.3, <em>Pause</em>, <em>Pause group</em> and <em>Pause all</em> ask for an optional reason, recorded with the signed-in
user's name. A paused trigger shows <strong>Paused: reason (by who, when)</strong> on its page and its listing rows, and a
paused job group shows its record on the Jobs page. See <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">Pausing with a Reason</a>.</li>
<li>From 4.8, <em>Pause group</em> and <em>Resume group</em> pause and resume the group itself, in one call. A job or trigger
added to a paused group later comes in paused, the Jobs page's group header reads <strong>Paused</strong>, and <em>Resume
group</em> lifts a group pause however it was made. <em>Trigger group</em> still fires each job: a scheduler has no
group-level trigger.</li>
<li><em>Reset error state</em> clears an <code>ERROR</code> trigger once its cause is fixed.</li>
<li>From 4.11, a job's page leads with its health and its runs, then its triggers, the chart, and last its
definition and its <code>JobDataMap</code>. A trigger's page shows its upcoming fires beside its properties in a window
1280 px wide or more.</li>
<li>From 4.11, a detail page offers the actions the state allows. A trigger's page shows <em>Pause</em> or <em>Resume</em>,
whichever applies, and <em>Reset error state</em> only for a trigger in <code>ERROR</code>. A job's page shows <em>Pause</em> while one of
its triggers is not paused and <em>Resume</em> while one is; a job with no trigger, or a source that does not say the
states, gets both.</li>
<li>The schedule editor previews the next five fires of the edited schedule before it is saved. See
<a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">Rescheduling a trigger</a>.</li>
</ul>
<h3 id="the-schedule-and-fire-times">The schedule and fire times</h3>
<p>From 4.8, the Triggers listing shows each trigger's schedule in words, in the trigger's own time zone:
<em>Every weekday at 07:00 (America/Chicago)</em>. The text is
<a href="#/quartz-4.x/tutorial/more-about-triggers#describing-a-schedule"><code>DescribeSchedule</code></a>'s.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td>Schedule</td>
<td>The schedule in words. Hover for the cron expression or recurrence rule. A shape it cannot phrase shows the expression itself</td>
</tr>
<tr>
<td>Next fire</td>
<td>The time in the dashboard's time zone, and how far off it is: <code>in 3m</code>. A time already passed, as a paused trigger's is, says <code>due 2h ago</code></td>
</tr>
<tr>
<td>Previous fire</td>
<td>The time in the dashboard's time zone, and how long ago: <code>2h ago</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>The scheduler describes the page.</strong> It reads the page's triggers in one batch. A scheduler over HTTP or through
an agent describes its own and sends the text on the <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">listing</a>, in the
same request.</li>
<li><strong>A scheduler, HTTP API or agent older than 4.8</strong> sends no description, and the column shows <code>—</code>.</li>
<li>The trigger's page and the job's table of triggers show the same text. The trigger's page keeps the expression
beside it.</li>
</ul>
<p>A narrower listing gives way in steps, by its own width rather than the window's. A 1440 px window with the sidebar
open gives the listing about 1120 px. The trigger's page shows everything a step hides.</p>
<table>
<thead>
<tr>
<th>Listing narrower than</th>
<th>Without <a href="#/quartz-4.x/packages/dashboard#trigger-run-status"><em>Last run</em></a></th>
<th>With it</th>
</tr>
</thead>
<tbody><tr>
<td>any width</td>
<td></td>
<td>There is no Previous fire: the last run dates the trigger's latest firing</td>
</tr>
<tr>
<td>1440 px</td>
<td></td>
<td>Execution group is hidden; the trigger's key keeps 18rem</td>
</tr>
<tr>
<td>1300 px</td>
<td>Execution group is hidden</td>
<td></td>
</tr>
<tr>
<td>1200 px</td>
<td></td>
<td>The schedule moves under the trigger's key</td>
</tr>
<tr>
<td>1080 px</td>
<td>Previous fire is hidden</td>
<td>The next fire's date and time take a line each, and <em>Last run</em> narrows</td>
</tr>
<tr>
<td>920 px</td>
<td>The schedule moves under the trigger's key</td>
<td></td>
</tr>
<tr>
<td>880 px</td>
<td></td>
<td><em>Last run</em> moves under the state, captioned</td>
</tr>
<tr>
<td>648 px</td>
<td>The table scrolls inside its card</td>
<td>The table scrolls inside its card</td>
</tr>
</tbody></table>
<p><em>Last run</em> takes width, which the trigger's key, the one column that cannot wrap, would otherwise give. So with it
there is no Previous fire, and the width that leaves keeps the key at 18rem or more. <em>Last run</em> never goes: it says
whether the schedule still works. Before 4.11 a <em>Details</em> column and three action buttons took width as well, the
actions wrapped onto two rows in a narrow listing, and <em>Last run</em> moved under the state from 1080 px.</p>
<h3 id="upcoming-fires">Upcoming fires</h3>
<p>From 4.7, every trigger's page lists its next ten fire times, whatever the trigger type.</p>
<ul>
<li><strong>The scheduler computes them</strong>, in the trigger's own time zone, less what its calendar excludes, up to its
end time. A scheduler over HTTP or through an agent computes its own, in one request: the
<a href="#/quartz-4.x/packages/http-api#upcoming-fire-times"><code>fire-times</code> route</a>.</li>
<li><strong>The times show in the dashboard's time zone</strong>, each with how long until it (<code>in 12h</code>).</li>
<li><strong>A trigger that does not fire again</strong> says so: <em>This trigger does not fire again.</em></li>
<li><strong>A paused trigger</strong> says so above the list: these are its schedule's times, and it fires none of them until it
is resumed. A trigger in a paused group is paused.</li>
<li><strong>A simple trigger <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a></strong>
lists its next fire time, then <em>Then every 30 s after each run completes.</em></li>
<li><strong>A source that cannot answer</strong> says so in the panel, and the rest of the page still shows. An agent whose
<code>IsOperationAllowed</code> refuses <code>GetTriggerFireTimes</code> is one; an agent older than 4.7 is computed from the
trigger and its calendar instead.</li>
<li>The cron editor's preview is separate: it shows the expression being edited, before it is saved, and only
once it differs from the saved one. Read-only mode has no editor and no preview.</li>
</ul>
<h3 id="why-isn-t-it-firing">Why isn't it firing?</h3>
<p>From 4.9, every trigger's page works through the checks of <a href="#/quartz-4.x/operations#nothing-is-firing">Nothing is firing</a>
and gives a verdict for each: ✓ fine, ℹ worth knowing, ⚠ may hold it back, ✗ holds it back, ? could not be told.</p>
<ul>
<li><strong>Nothing found</strong>: the section is one line, <em>Nothing found that stops this trigger firing.</em>, with the checks
behind a toggle beside it.</li>
<li><strong>Something found</strong>: the section opens with the ⚠ and ✗ findings, worst first, and a count. The checks that
passed are behind the toggle.</li>
</ul>
<table>
<thead>
<tr>
<th>Check</th>
<th>Holds it back when</th>
<th>Link or action</th>
</tr>
</thead>
<tbody><tr>
<td>Scheduler</td>
<td>It is in standby, not started or shut down. A window's status comes from the cluster's check-ins</td>
<td>Overview</td>
</tr>
<tr>
<td>Trigger</td>
<td>It is paused (by whom, when, why), blocked, complete, or in error. In error, the cause: a deleted parent, or the last run's failure</td>
<td>The failed run; <em>Reset error state</em></td>
</tr>
<tr>
<td>Trigger group, Job group</td>
<td>The group is paused, with its record: who paused it, when and why</td>
<td>The listing narrowed to the group</td>
</tr>
<tr>
<td>Its job's firings</td>
<td>The trigger is <code>BLOCKED</code>: the firing that holds its job, its node and since when. Or it is held without being <code>BLOCKED</code>: its own firing runs, so it reads <code>EXECUTING</code>, which outranks <code>BLOCKED</code>, its job does not allow concurrent execution, and its next fire time has passed</td>
<td><em>Interrupt</em>; Currently Executing</td>
</tr>
<tr>
<td>Next fire</td>
<td>There is none (its end time passed), or a waiting trigger is more than 5 minutes past it</td>
<td></td>
</tr>
<tr>
<td>Execution group</td>
<td>Its limit is 0 or reached, or <strong>this node</strong> does not serve the group</td>
<td>Currently Executing; Cluster</td>
</tr>
<tr>
<td>Misfires</td>
<td>The history records misfires of this trigger: how many, the latest and why</td>
<td>Its misfires on History</td>
</tr>
<tr>
<td>Retry</td>
<td>Shown when a retry of a failed occurrence is pending, and when it is due</td>
<td></td>
</tr>
</tbody></table>
<ul>
<li><strong>The page makes six to eleven reads</strong> on load and on <strong>Refresh</strong>, never on a timer and never per row: the
scheduler, the paused groups, a paused group's record, the job's firings (with
<code>DashboardFireInstanceQuery.Job</code>), the job itself when a running firing may hold the trigger, the execution
limits, the group's firings when a limit governs it, the trigger's misfires, and its last run when it is in
error.</li>
<li><strong>"This node does not serve it", never "no node does."</strong> Nodes publish nothing about what they serve, so the
check speaks for the node that answered. A window and a cluster of targets say nothing about routing.</li>
<li><strong>A read that fails leaves its check <code>?</code></strong>, and the other checks stand. So does a page that cannot answer:
with more than 250 paused groups, a group not among the first 250 is <code>?</code>, and with more than a page of
firings in flight a group's count is a floor.</li>
<li><strong>A group this node does not serve</strong>: on a clustered store only a node that serves it fires it, and the
check claims no such node exists. On a store that is not clustered nothing runs it, and the check is ✗.</li>
<li><em>Interrupt</em> and <em>Reset error state</em> keep their own operations: hidden in read-only mode and below the
<a href="#/quartz-4.x/packages/dashboard#operator-roles">role</a> each needs. An accepted <em>Interrupt</em> shows a toast, the checks are read again, and the
button reads <em>Interrupt requested</em> while the firing is still listed: a job stops when it next checks its
cancellation token.</li>
<li>It works the same in process, over HTTP, through an agent and on a window.</li>
</ul>
<h3 id="editing-a-trigger">Editing a trigger</h3>
<p>From 4.3, <em>Edit details</em> on a trigger's page edits it in place through <code>IScheduler.UpdateTriggerDetails</code>. Fire
times and state are kept; the <a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">schedule editor</a> is the one that reschedules.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Takes</th>
</tr>
</thead>
<tbody><tr>
<td>Description, execution group</td>
<td>text; blank clears it</td>
</tr>
<tr>
<td>Priority</td>
<td>a whole number</td>
</tr>
<tr>
<td>Calendar</td>
<td>a calendar name, suggested from the scheduler's; blank clears it</td>
</tr>
<tr>
<td>Misfire instruction</td>
<td>the trigger family's instructions by name; a bare code for a trigger in none of the five</td>
</tr>
<tr>
<td>Retry policy</td>
<td>the stored form, <code>fixed;3;00:05:00</code>, <code>exp;5;00:00:10;2</code> or <code>list;00:00:05;00:01:00</code>; <code>none</code> never retries; blank inherits the job type's or the scheduler's</td>
</tr>
<tr>
<td>Preferred node</td>
<td>any node, the first node to fire it, or a named node</td>
</tr>
<tr>
<td>Overlap policy</td>
<td>one of the five; disabled, with the reason, for a trigger that does not derive from <code>TriggerBase</code></td>
</tr>
<tr>
<td>Misfire threshold</td>
<td>a <code>TimeSpan</code>, <code>00:15:00</code>; blank is the store's. Disabled, with the reason, for a trigger that does not derive from <code>TriggerBase</code>. 4.6</td>
</tr>
<tr>
<td>Job timeout</td>
<td>a <code>TimeSpan</code> in <code>"c"</code> form, <code>00:10:00</code>, or <code>00:00:00</code> for no timeout; blank inherits the job's, the job type's <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out"><code>[JobTimeout]</code></a> or the scheduler's default. Written into the trigger's data as <code>QRTZ_JOB_TIMEOUT</code>; this field is the one place <em>Edit details</em> shows it. 4.10</td>
</tr>
<tr>
<td>Interval measured from completion</td>
<td>a checkbox, on a simple trigger only: see <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">Measured from completion</a>. 4.7</td>
</tr>
<tr>
<td><code>JobDataMap</code></td>
<td>add, edit and remove entries; an entry nobody edited keeps its value and type</td>
</tr>
</tbody></table>
<ul>
<li><strong>Only what changed is sent.</strong> A field left alone is not written back.</li>
<li><strong>A refusal is shown beside the fields</strong>, and the editor stays open: a calendar the scheduler does not hold,
an unreadable priority or retry policy.</li>
<li><strong>Every save is in the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a></strong> as <code>UpdateTriggerDetails</code>, with the user and what changed
(<code>priority 5 → 7; calendar holidays → (none)</code>). Map values are not logged.</li>
<li>An <code>IQuartzApiClient</code> of your own that does not implement <code>UpdateTriggerDetails</code> answers its default,
<code>NotSupportedException</code>. The button is then disabled with that reason.</li>
</ul>
<h3 id="rescheduling-a-trigger">Rescheduling a trigger</h3>
<p>From 4.9, <em>Edit schedule</em> on a trigger's page reschedules a trigger of any of the five built-in kinds through
<code>RescheduleJob</code>. Before 4.9, only a cron trigger could be.</p>
<table>
<thead>
<tr>
<th>Kind</th>
<th>Fields</th>
</tr>
</thead>
<tbody><tr>
<td>Cron</td>
<td>the expression; the time zone</td>
</tr>
<tr>
<td>Simple</td>
<td>the interval and its unit; how many times it repeats after the first fire, or forever; whether the interval is measured from completion</td>
</tr>
<tr>
<td>Calendar interval</td>
<td>the interval and its unit, seconds to years; the time zone; whether to keep the hour of day across daylight saving, and to skip a day that hour does not exist on</td>
</tr>
<tr>
<td>Daily time interval</td>
<td>the window, from and until, as times; the days; the interval in seconds, minutes or hours; how many times it repeats each day, blank until the window ends; the time zone</td>
</tr>
<tr>
<td>Recurrence</td>
<td>the RFC 5545 <code>RRULE</code>; the time zone</td>
</tr>
</tbody></table>
<ul>
<li><strong>Only the schedule changes.</strong> The trigger is cloned, so its calendar, node pin, priority, data map and type are
kept (#3294). A trigger of another type, one that derives from none of the five, is refused, and the editor
says so.</li>
<li><strong>The schedule is previewed beside its fields</strong>: in words, with its next five fires, each in the trigger's own
time zone with its offset, less what its calendar excludes. The preview says whether it is the saved schedule or
an edit not saved yet.</li>
<li><strong>A wrong field is said beside it</strong>: an expression or rule that does not parse, a window that ends before it
starts, no day ticked, an unknown time zone, a schedule that does not fire again.</li>
<li><strong>Save asks first.</strong> The dialog says the trigger is replaced: its previous fire time, its count of fires and a
pending retry are reset. See <a href="#/quartz-4.x/how-tos/rescheduling-jobs">Rescheduling Jobs</a>.</li>
<li><strong>A pause is kept</strong>, with its reason, who asked and when (4.11). The editor reschedules with
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause"><code>KeepPause</code></a>, so the store keeps the pause in the replace, and a
pause or resume another operator makes while the dialog is open stands. In 4.9 and 4.10 the dashboard paused the
trigger again, dated anew. A host older than 4.11, over HTTP or through an agent, is still paused again that way.</li>
<li><strong>The first fire is the edited schedule's first after now</strong>, less what the calendar excludes, so a start long
gone is not stored as a misfire. A simple trigger starts at that first fire, and its repeat count counts from
there.</li>
<li><strong>Every save is in the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a></strong> as <code>RescheduleTrigger</code>, with the schedule before and after
in words.</li>
<li>It works the same in process, over HTTP and through an agent, at the <code>Administer</code> <a href="#/quartz-4.x/packages/dashboard#operator-roles">role</a>.</li>
</ul>
<h3 id="a-trigger-declared-at-start-up">A trigger declared at start-up</h3>
<p>From 4.9, every editor of a trigger the scheduler's start-up declares says: <strong>Declared at start-up: this change
lasts until the next start.</strong> The schedule editor, its <em>Reschedule</em> dialog and <em>Edit details</em> show it.</p>
<ul>
<li><strong>Why.</strong> With <code>OverwriteExistingData</code> on, the default, every start stores each <code>AddTrigger</code> and <code>ScheduleJob</code>
registration, and each scheduling file, over the stored trigger. See
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">What a start keeps</a>. To keep a change, make it in the
declaration, or <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">keep stored triggers</a>.</li>
<li><strong>Which triggers.</strong> One a declaration names and stores over the stored copy. On the in-memory store, which keeps
nothing across starts, any declared trigger. With <code>IgnoreDuplicates</code> on a persistent store, or from 4.11
<code>ExistingTriggerHandling.Keep</code> for the scheduler or the trigger, the next start keeps the stored trigger, so the
edit lasts and nothing is said.</li>
<li><strong>Only when the scheduler can tell.</strong> In process, over HTTP and through an agent, from 4.9:
<code>IQuartzApiClient.IsTriggerDeclaredAtStartup</code>. A window, a host or agent older than 4.9, and an
<code>IQuartzApiClient</code> of your own that does not implement it, say nothing.</li>
<li>A trigger a scheduling file adds on a rescan, after the first start, is not counted.</li>
</ul>
<h3 id="adding-a-trigger">Adding a trigger</h3>
<p>From 4.9, <em>Add trigger</em> on a job's page stores a new trigger of that job, of any of the five kinds, through
<code>ScheduleJob</code> with no job. <em>Duplicate…</em> on a trigger's page opens the same form, filled from that trigger.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Takes</th>
</tr>
</thead>
<tbody><tr>
<td>Name, group</td>
<td>the trigger's key; the group is the job's until another is typed</td>
</tr>
<tr>
<td>Description</td>
<td>text</td>
</tr>
<tr>
<td>Kind and schedule</td>
<td>the fields of <a href="#/quartz-4.x/packages/dashboard#rescheduling-a-trigger">Rescheduling a trigger</a>, for the kind chosen</td>
</tr>
<tr>
<td>Starts</td>
<td>a date and time in the trigger's time zone, or the dashboard's for a simple trigger; blank is now</td>
</tr>
<tr>
<td>Calendar</td>
<td>a calendar name, suggested from the scheduler's</td>
</tr>
<tr>
<td>Priority</td>
<td>a whole number, <code>5</code> by default</td>
</tr>
<tr>
<td>Misfire instruction</td>
<td>the kind's family of instructions, by name</td>
</tr>
<tr>
<td><code>JobDataMap</code></td>
<td>the trigger's entries</td>
</tr>
</tbody></table>
<ul>
<li><strong>The first fire is the schedule's first after now</strong>, and the trigger starts at it. A start behind now keeps its
phase, so <em>every other day at 06:00 from the 1st</em> stays on the same days.</li>
<li><strong>A duplicate is the trigger's copy</strong> under a new key, <code>-copy</code> by default: its schedule and everything else it
carries, its execution group and node pin among them, while its kind is kept. It starts now, and the <code>QRTZ_</code> entries
Quartz writes into a map, a trace parent among them, are left out. The page then moves to the copy.</li>
<li><strong>A refusal is shown in the form</strong>, which stays open: a key already in use on the name field, a calendar the
scheduler does not hold above the fields.</li>
<li><strong>Every add is in the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a></strong> as <code>ScheduleTrigger</code>, with its schedule in words and its job.</li>
<li><strong>No job is created.</strong> A job built from a type name runs whatever that type does, <code>NativeJob</code> included, and an
agent refuses one by default. Store the job in code; the dashboard adds triggers to it.</li>
<li>It works the same in process, over HTTP and through an agent, at the <code>Administer</code> <a href="#/quartz-4.x/packages/dashboard#operator-roles">role</a>.</li>
</ul>
<h3 id="backfilling-a-trigger">Backfilling a trigger</h3>
<p>From 4.3, <em>Backfill…</em> on a trigger's page runs its schedule over a past range: one firing per slot. See
<a href="#/quartz-4.x/how-tos/backfill">Backfill</a>.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Takes</th>
</tr>
</thead>
<tbody><tr>
<td>From, To</td>
<td>a date and time in the dashboard's time zone; From is included, To is not. The last day up to now by default</td>
</tr>
<tr>
<td>Spacing</td>
<td><code>hh:mm:ss</code> between the firings' starts; zero starts them together</td>
</tr>
<tr>
<td>Max slots</td>
<td>the most the range may hold; <code>1000</code> by default</td>
</tr>
</tbody></table>
<ul>
<li><strong>The dialog counts the slots</strong> as the range changes, the trigger's calendar applied.</li>
<li><strong>A slot runs under a trigger of its own</strong>, <code>backfill:{group}.{name}@{slot}</code>. From 4.9 the trigger's <em>View execution
history</em> lists its slots with it, and a slot's Execution page links back to the trigger as <em>Backfill of</em>.</li>
<li><strong>A refusal is shown in the dialog</strong>, which stays open: a range ending after now, more slots than allowed.</li>
<li><strong>Every backfill is in the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a></strong> as <code>BackfillTrigger</code>, with the user, the range and the
counts (<code>2026-09-01T00:00:00Z to 2026-09-02T00:00:00Z: 24 slots, 20 scheduled, 4 already scheduled</code>).</li>
<li>Read-only mode hides the button. A window onto an attached store may backfill: the slots are rows every node
sharing the store fires.</li>
<li>An <code>IQuartzApiClient</code> of your own that does not implement <code>Backfill</code> answers its default,
<code>NotSupportedException</code>. The button is then disabled with that reason.</li>
</ul>
<h3 id="calendars">Calendars</h3>
<p>From 4.9, a calendar's page shows its own rules, read through its type, and the Calendars page creates any of the
six built-in types. Before 4.9 the page listed the calendar's properties as text, and only a cron calendar could be
created.</p>
<table>
<thead>
<tr>
<th>Type</th>
<th>Calendar Detail shows</th>
<th>The editor takes</th>
</tr>
</thead>
<tbody><tr>
<td><code>HolidayCalendar</code></td>
<td>its dates, each with its weekday</td>
<td>a date picker and <em>Add</em>, <em>Remove</em> beside each date, and several dates pasted one a line as <code>yyyy-MM-dd</code></td>
</tr>
<tr>
<td><code>AnnualCalendar</code></td>
<td>a month-by-day grid of the days excluded every year</td>
<td>ticks in the same grid; February counts 29. The grid is one tab stop: the arrow keys move between days, Home and End to the month's ends, and Space ticks</td>
</tr>
<tr>
<td><code>WeeklyCalendar</code></td>
<td>the days of the week, ticked</td>
<td>ticks; a new one starts with Saturday and Sunday, as the type does</td>
</tr>
<tr>
<td><code>MonthlyCalendar</code></td>
<td>the days of the month, ticked</td>
<td>ticks, 1 to 31</td>
</tr>
<tr>
<td><code>DailyCalendar</code></td>
<td>the range, and whether it is inverted: the range is then the part of the day included</td>
<td>start and end as two time fields, to the second, and the inversion</td>
</tr>
<tr>
<td><code>CronCalendar</code></td>
<td>the expression, and the next five spans it excludes</td>
<td>the expression, previewed as it is typed</td>
</tr>
</tbody></table>
<ul>
<li><strong>Every calendar says its time zone</strong>, the zone its days and times are read in. The cron spans show in it, with
their offset. A new calendar starts in UTC, and the zone is a field of the editor.</li>
<li><strong>The calendars under it</strong> (<code>CalendarBase</code>) are drawn below it, level by level. Each is a copy stored inside the
calendar, not a link: replacing a calendar stored under another name does not change it. The editor keeps them
as they are.</li>
<li><strong>The <em>Used by N triggers</em> link</strong> opens the Triggers listing <a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">filtered</a> by the calendar.
The number is one count, with no trigger read, on load and on <strong>Refresh</strong>. A calendar no trigger uses says
<em>Not used by any trigger</em>, with no link.</li>
<li><strong>The listing reads each calendar once for its type</strong>, on load and on <strong>Refresh</strong>, eight at a time and no more than
200; a scheduler lists names alone. A calendar that cannot be read, such as a custom type the dashboard has no
serializer for, shows <em>unreadable</em> with the reason on hover.</li>
<li><strong>A holiday, annual, weekly or monthly calendar with nothing ticked</strong> is warned about before it is saved: it
would exclude nothing.</li>
<li><strong>Saving over a stored calendar asks first</strong>, and says how many triggers use it. <em>Replace and update triggers</em>
recomputes each one's next fire time against the new calendar (<code>AddCalendarRequest.UpdateTriggers</code>). <em>Replace
only</em> leaves each the next fire time it has, even one the new calendar excludes.</li>
<li><strong>A calendar type of your own</strong> shows its type name and description, and is edited in code. The page does not
read its properties. A plain <code>BaseCalendar</code> is the same.</li>
<li><strong>Every save is in the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a></strong> as <code>CreateCalendar</code> or <code>ReplaceCalendar</code>, with the type and,
for a replace, <code>updateTriggers=true</code> or <code>false</code>.</li>
<li><strong>Creating and replacing are <code>AddCalendar</code></strong>, an <code>Administer</code> operation; reading is <code>View</code>. Read-only mode hides
the editor.</li>
</ul>
<h3 id="filtering-the-listings">Filtering the listings</h3>
<p>From 4.3, the Triggers page filters by everything <code>TriggerQuery</code> can: group and name (contains), job (group and
name, exactly), calendar, state, and <em>next fire before</em>. <em>Apply</em> reads them; paging is unchanged.</p>
<ul>
<li><p><strong>From 4.9, every listing's filters are one card.</strong> The quick filters are on top: on Triggers <em>All states</em>,
<em>Error</em>, <em>Executing</em> and <em>Awaiting</em>, applied on a press. The fields used most are under them, and the rest
are behind <strong>More filters</strong>, which opens by itself when one of them is applied, as a calendar's <em>Used by</em>
link does:</p>
<ul>
<li>Triggers: job, calendar and <em>next fire before</em>; from 4.11 also <em>State</em>, with every state, which opens when a
state the quick filters do not offer is applied.</li>
<li>Execution History: exception type, outcome and origin.</li>
<li>Timeline: rows per page, <em>Jobs refresh</em> and <em>Triggers refresh</em>.</li>
</ul>
</li>
<li><p><strong>Each filter is a query parameter</strong>, so a filtered listing is a link:
<code>/quartz/triggers?jobGroup=reports&amp;jobName=export&amp;state=Paused</code>.</p>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Filter</th>
</tr>
</thead>
<tbody><tr>
<td><code>group</code>, <code>name</code></td>
<td>contains</td>
</tr>
<tr>
<td><code>jobGroup</code>, <code>jobName</code></td>
<td>one job; both or neither</td>
</tr>
<tr>
<td><code>calendar</code></td>
<td>the calendar's name</td>
</tr>
<tr>
<td><code>state</code></td>
<td>a <code>TriggerState</code> name</td>
</tr>
<tr>
<td><code>before</code></td>
<td>an ISO 8601 instant with its offset; the field shows it in the header's time zone</td>
</tr>
</tbody></table>
</li>
<li><p>The Jobs page filters by group and by name (contains), as <code>?group=</code> and <code>?name=</code>.</p>
</li>
<li><p><strong>A target whose HTTP API is older than 4.2 ignores <code>before</code>.</strong> The dashboard spots rows the filter excludes,
drops the filter and disables its field with the reason.</p>
</li>
<li><p>Filters on <code>JobDataMap</code> values are not offered: the map is a serialized blob, not a column a store can query.</p>
</li>
</ul>
<h3 id="acting-on-a-selection">Acting on a selection</h3>
<p>From 4.3, each trigger row has a checkbox and each group's header one that selects its rows on the page. A
selection offers <em>Pause selected</em>, <em>Resume selected</em> and <em>Unschedule selected</em>.</p>
<table>
<thead>
<tr>
<th>Action</th>
<th>Made through</th>
<th>Over HTTP</th>
</tr>
</thead>
<tbody><tr>
<td>Pause recording nothing: no reason typed, nobody signed in</td>
<td><code>IScheduler.PauseTriggers(keys)</code>: one call</td>
<td><code>POST …/triggers/keys/pause</code></td>
</tr>
<tr>
<td>Pause recording a reason or the signed-in user</td>
<td><code>PauseTriggersWith(keys, details)</code>: one call, from 4.4</td>
<td><code>POST …/triggers/keys/pause</code> with <code>reason</code> and <code>requestedBy</code></td>
</tr>
<tr>
<td>Resume</td>
<td><code>ResumeTriggers(keys)</code></td>
<td><code>POST …/triggers/keys/resume</code></td>
</tr>
<tr>
<td>Unschedule, after a confirmation</td>
<td><code>UnscheduleJobs(keys)</code></td>
<td><code>POST …/triggers/unschedule</code></td>
</tr>
</tbody></table>
<ul>
<li>The pause prompt asks once for the whole selection.</li>
<li><strong>Rows the action did not reach stay listed</strong> with the reason until dismissed: gone, already paused, not
paused, or what the scheduler said. A refused selection's toast says why, from 4.10: <em>Paused 0 of 2 selected
triggers. Refused: change freeze</em>, the reason an <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">auditor</a> gave or the role it needs.</li>
<li>Each key gets its own <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> entry, under the single-row action's name, marked as one of the
selection.</li>
<li>Applying a filter or acting clears the selection. Read-only mode shows no checkboxes.</li>
</ul>
<h3 id="continuations">Continuations</h3>
<p>A <a href="#/quartz-4.x/how-tos/job-continuations">continuation</a> is a trigger waiting for another trigger's firing; it
deliberately does not fire on its own.</p>
<ul>
<li>The trigger listing has an <strong>Awaiting</strong> quick filter beside <em>Error</em> and <em>Executing</em>.</li>
<li>Waiting has its own colour in the state column, and each waiting row names the trigger it waits for, with the
releasing outcomes on hover.</li>
<li>The detail page shows <strong>Continues after</strong>, linking to the parent, and <strong>When</strong>.</li>
<li>A removed parent is named without a link and marked <em>no longer scheduled</em>. The trigger is then in <code>ERROR</code>;
<em>reset error state</em> runs it, giving it the fire time a release would have.</li>
<li>A released or reset trigger waits for nothing and shows neither field.</li>
</ul>
<h3 id="currently-executing">Currently Executing</h3>
<p><code>/quartz/executing</code> has one row per firing: job, trigger, node, execution group, fire time, run time and
progress. It is the fire-instance listing, so <strong>with a persistent job store it covers the whole cluster</strong>;
<code>Node</code> is the machine that owns the firing.</p>
<ul>
<li><p><strong>Progress</strong> is a bar, the percentage and the job's message, from
<a href="#/quartz-4.x/how-tos/progress-and-execution-logs#report-progress"><code>ReportProgress</code></a>. A firing that has not
reported shows a dash. It is read from the store, so a store-attached window shows it too, and it can
trail the job by up to a second.</p>
</li>
<li><p><strong>Interrupt requested</strong> under the run time marks a firing another node was asked to stop. It stays until the
firing ends; the node running it acts after its next check-in. From 4.7, read from <code>FireInstance.InterruptRequestedUtc</code>.</p>
</li>
<li><p>Interrupting interrupts <em>that one firing</em>, not every firing of the job. This matters for a job without
<code>[DisallowConcurrentExecution]</code>, which can have several in flight.</p>
</li>
<li><p>Each interrupt is recorded in the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> with the fire instance and node, whether or not the
firing was still running.</p>
</li>
<li><p><em>Past runs</em> opens the trigger's <a href="#/quartz-4.x/packages/dashboard#execution-history">execution history</a>. A firing gets its own execution page
once it finishes; while it runs, <em>Show log</em> follows its log.</p>
</li>
<li><p>A row that never goes away: a firing whose node died stays until another node's check-in sweep takes it over.
See <a href="#/quartz-4.x/operations#fired-triggers-backlog-or-leak">Fired triggers: backlog or leak</a>.</p>
</li>
</ul>
<h4 id="following-a-running-firing-s-log">Following a running firing's log</h4>
<p>From 4.9, <em>Show log</em> on a row opens a dialog that reads the lines the firing logged since its last read, every two
seconds while it is open. The lines are the ones
<a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines"><code>UseExecutionLogCapture()</code></a> keeps, read in the
process running the firing: this one, the host behind an HTTP target, or the agent.</p>
<table>
<thead>
<tr>
<th>The dialog says</th>
<th>When</th>
<th>Then</th>
</tr>
</thead>
<tbody><tr>
<td><em>Following · 12 lines · updated 14:02:31</em></td>
<td>The firing runs and its scheduler captures</td>
<td>It reads again in two seconds. Behind, it reads up to four more pages at once</td>
</tr>
<tr>
<td><em>Nothing logged yet</em></td>
<td>The firing runs and has logged nothing</td>
<td>It reads again in two seconds. The log's box appears with the first line</td>
</tr>
<tr>
<td><em>Paused · 4 new lines below</em> and <strong>Jump to latest</strong></td>
<td>You scrolled up off the newest line</td>
<td>It keeps reading and keeps your place, after the run ends too. <strong>Jump to latest</strong> follows again with focus on the log; so does scrolling back down</td>
</tr>
<tr>
<td><em>[7 lines were dropped before they could be shown: …]</em>, in the log</td>
<td>The capture dropped them between two reads: it keeps its newest <code>MaxLines</code> and <code>MaxBytes</code></td>
<td>Raise <code>ExecutionLogCaptureOptions.MaxLines</code> for a job that logs faster</td>
</tr>
<tr>
<td><em>The run ended. This is its log as recorded.</em></td>
<td>The firing's own node runs it no more</td>
<td>It reads the history by fire instance id up to five times, two seconds apart, for a row written behind, and shows the row's log in full, the lines logged after its last read among them, with the run time it recorded. A listing that leaves the log out, as <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">database history</a>'s does: <em>Its full log, with the lines logged after the last read, is on its execution page</em>. No row: the trigger's <em>Past runs</em>. No history: <em>This scheduler keeps no history, so the log is not kept after the run.</em></td>
</tr>
<tr>
<td><em>This scheduler keeps no log lines of its firings…</em></td>
<td>The scheduler does not call <code>UseExecutionLogCapture()</code></td>
<td>It stops</td>
</tr>
<tr>
<td><em>node-b runs this firing, and this target reaches node-a…</em></td>
<td>The target is not the node running the firing, as behind a load balancer</td>
<td>It stops. Open node-b's own target</td>
</tr>
<tr>
<td><em>No process this dashboard reaches runs this firing…</em></td>
<td>A <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">store-attached window</a>, or a cluster node no member target fronts</td>
<td>It stops</td>
</tr>
<tr>
<td><em>This target runs Quartz older than 4.9…</em></td>
<td>The host or agent has no such route</td>
<td>It stops</td>
</tr>
<tr>
<td><em>Stopped after 3 failed reads in a row</em></td>
<td>Three reads in a row failed</td>
<td><strong>Retry</strong> reads again</td>
</tr>
</tbody></table>
<ul>
<li>The lines read so far stay when it stops. Past 2,000 it keeps the newest, under
<em>[earlier lines are on the execution page once the run ends]</em>.</li>
<li>The log stays on its newest line; scrolled up, it keeps your place. Screen readers hear the state change, not
every line or count.</li>
<li>Closing it gives focus back to the row's <em>Show log</em>, or to the page's heading when the row has gone.</li>
<li>A retry is a new firing, with its own row and <em>Show log</em>.</li>
<li>It needs <code>View</code>, as Execution Detail does: a scheduler that captures shows its running firings' lines to
whoever may view it, whether or not it keeps history.</li>
<li>Closing it, or leaving the page, stops it reading. It is not in the Action Log.</li>
<li>A <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">cluster of targets</a> asks the member fronting the row's node, alone.</li>
</ul>
<h3 id="schedulers">Schedulers</h3>
<p><code>/quartz/schedulers</code> is the fleet: one row per scheduler the container knows, built or not, and one per scheduler
reached through a target. It reads <code>ISchedulerRegistry</code>, so a scheduler registered with <code>AddQuartz("acme", …)</code>
and not yet resolved is listed with <strong>not created</strong> status. Listing does not build it.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>What it shows</th>
</tr>
</thead>
<tbody><tr>
<td>Target</td>
<td>Where the scheduler was found: an HTTP target, an agent, an attached store, or a cluster's <code>a+b+c</code>. A dash for this process</td>
</tr>
<tr>
<td>Reached</td>
<td><code>this process</code>, <code>HTTP</code>, <code>agent</code>, <code>store</code> or <code>cluster</code></td>
</tr>
<tr>
<td>Scheduler</td>
<td>The name, linked when built, with the instance id under it</td>
</tr>
<tr>
<td>Status</td>
<td>The status; <code>last seen</code> for an agent</td>
</tr>
<tr>
<td>Nodes</td>
<td>A cluster's member count; else the cluster-node query, asked only of a persistent clustered store</td>
</tr>
<tr>
<td>Job store, Threads, Running since, Jobs executed, Version</td>
<td>From <code>SchedulerMetadata</code>; a cluster sums jobs executed over its members</td>
</tr>
</tbody></table>
<p>Rows are sorted by target, this process first, then by name.</p>
<ul>
<li>Following a row selects that scheduler and opens its Overview, like the header's picker.</li>
<li>A registration nothing has built is not a link. The picker shows it greyed out, so a tenant that failed to
start is visible.</li>
<li>If such a registration becomes the active scheduler (it is the only one, or the running one was shut down),
the Overview says it has not been created.</li>
<li>The header's picker groups the same rows by target: <em>This process</em> first, then one group per target. The
selection is remembered in the <code>qz_scheduler</code> cookie; a remembered key the listing no longer carries falls
back to the first scheduler that exists.</li>
</ul>
<h3 id="cluster">Cluster</h3>
<p><code>/quartz/cluster</code> has one row per node of the selected scheduler's cluster, refreshed every five seconds, with
the last refresh time in the header so a stalled page is visible.</p>
<ul>
<li>Columns: instance id, state, Quartz version, last check-in, check-in interval, firings held <code>Acquired</code> and <code>Executing</code>, and
<strong>Serves</strong>: <code>all</code>, <code>only reports, (no execution group)</code> or <code>all but gpu</code>, from the node's
<a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">routing</a>. Nodes publish nothing to the
store, so for a single target only the answering node has an entry and the rest show a dash; for a cluster
behind several targets, each member's.</li>
<li>The answering node is marked <em>(this node)</em>.</li>
<li><strong>Version</strong>, from 4.9: what the node stamped its check-in row with (<code>ClusterNode.QuartzVersion</code>).<ul>
<li><em>older than 4.6</em>: the row has no stamp; nodes stamp it from 4.6.</li>
<li><em>not reported</em>: the host answering is older than 4.9 and sends no versions.</li>
<li>A store with no check-in rows shows the answering node's own version, and a dash for the rest.</li>
</ul>
</li>
<li><strong>A banner while the live nodes run different versions</strong> names each version's nodes. While a node older than
4.6 is live, it names that node and its version and says what it costs on every database: every round of work
that allows concurrent execution takes <code>TRIGGER_ACCESS</code> (event <code>3517</code>), and an interrupt request for its
firings is never answered (<code>3520</code>). It claims nothing that depends on the database. See
<a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">Upgrading a running deployment</a>.</li>
<li>The state (<code>Alive</code>, <code>Overdue</code> or <code>Failed</code>) is <code>IScheduler.QueryClusterNodes()</code>'s verdict, from the same
predicate the store's recovery sweep uses. Meanings, and why a <code>Failed</code> node is listed briefly and then
vanishes: <a href="#/quartz-4.x/operations#check-in-node-states-and-failover">Check-in, node states and failover</a> and
<a href="#/quartz-4.x/operations#reading-the-cluster">Reading the cluster</a>.</li>
<li><strong>A non-clustered store says so</strong> instead of showing an empty table: the only node is this one.</li>
<li>Check-in intervals are each node's own configuration. Verdicts use the answering node's clock, so with skewed
clocks two nodes can disagree about a third.</li>
<li>For a <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">cluster behind several targets</a>, two more columns: the target that
fronts each node, and <strong>Start</strong>, <strong>Standby</strong>, <strong>Shutdown</strong> and <strong>Interrupt</strong> buttons sent through that target's
own key. Interrupt stops what the node is running. A node no target fronts shows a dash. <code>ReadOnly</code> hides the
buttons.</li>
</ul>
<h3 id="execution-history">Execution History</h3>
<p><code>/quartz/history</code>: one row per execution with the node that ran it, how late it started, a node filter, a
window, a line of figures that opens a chart of runs over time, and a misfires section.
Details under <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">Execution history and misfires</a>.</p>
<p>From 4.10, when the history is kept in this process's memory and the scheduler is clustered, the page says it shows
<em>this node's runs only</em>, how to see every node's (<code>UseExecutionHistory()</code> on the persistent store), and the node
filter's <em>All nodes</em> reads <em>This node</em>. The Timeline says the same. Through an HTTP target or an agent the dashboard
cannot tell where the history is kept, so it says nothing.</p>
<p>Each row's fire time links to <code>/quartz/history/{EntryId}</code>, the execution's own page: job, trigger, node, fire
time, the occurrence it serves, duration, how late it started, result, summary, why it ran, attempt, its
exception — the type, which links to every failure of it, then what it said — the fire instance id, a
table of its metrics, and the lines it logged when the scheduler
<a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">captures them</a>. It only reads, so read-only
mode leaves it unchanged.</p>
<h3 id="timeline">Timeline</h3>
<p><code>/quartz/timeline</code> plots completed and currently executing runs on a time axis. Rows exist only for jobs that
ran in the selected window; each job shows one track per trigger (with bars and upcoming-fire markers).</p>
<p><strong>Window and pan.</strong> The window runs from 10 minutes to 7 days. The page opens on the window that shows the
most recent activity. <strong>Older</strong> / <strong>Newer</strong> shift the visible range; a panned view appends a <code>pan=</code> offset
(seconds) to the URL.</p>
<p><strong>Filters.</strong> Job group, rows per page, window, and pan are query parameters; rows per page is behind <em>More
filters</em> from 4.9. The name filter is not in the URL. It matches job names locally. Trigger names use one
<code>QueryTriggers</code> with <code>NameContains</code>, capped at 500 results. When the cap is hit, some trigger-name matches may be
absent; job-name matching still runs over all visible rows.</p>
<p><strong>Jobs refresh / Triggers refresh.</strong> Two independent refresh intervals, behind <em>More filters</em> from 4.9 and stored
per browser in localStorage, control how often the page reloads:</p>
<table>
<thead>
<tr>
<th>Control</th>
<th>What it reloads</th>
<th>Default</th>
<th>Storage key</th>
<th>Options</th>
</tr>
</thead>
<tbody><tr>
<td>Jobs refresh</td>
<td>Bars, headers, and upcoming marks</td>
<td><code>30s</code></td>
<td><code>qz-timeline-jobs-refresh</code></td>
<td><code>30s</code>, <code>1 min</code>, <code>5 min</code>, <code>Off</code></td>
</tr>
<tr>
<td>Triggers refresh</td>
<td>Bars and live executing; headers when a fire ends</td>
<td><code>5s</code></td>
<td><code>qz-timeline-triggers-refresh</code></td>
<td><code>5s</code>, <code>10s</code>, <code>30s</code>, <code>1 min</code>, <code>5 min</code>, <code>Off</code></td>
</tr>
</tbody></table>
<p><strong>Off</strong> disables that loop; navigation, group/page/window/pan changes, and a trigger action still reload
both. Both loops stop while the tab is hidden, and whichever is on reloads when it is shown again. The header
badge reflects the Triggers refresh interval. When history returns more than 500 runs for
the window, the page says <strong>latest 500 runs</strong>.</p>
<p><strong>Collapse.</strong> Job groups and individual job rows collapse; the browser remembers both in localStorage
(<code>qz-timeline-collapsed</code>, <code>qz-timeline-collapsed-jobs</code>). Collapsed jobs hide their trigger tracks until
expanded again; the job heading and its status square stay visible.</p>
<p><strong>Job and trigger actions.</strong> Each job row carries an action menu — <strong>Trigger now</strong>, <strong>Pause</strong> or
<strong>Resume</strong>, <strong>Delete</strong> — matching the Jobs listing. Pause appears when any live trigger on the row is
not paused; Resume when every live trigger is paused; neither when the row has only orphan bars. Each
trigger's row carries <strong>Run now</strong>, <strong>Pause</strong>, <strong>Resume</strong>, <strong>Reset error</strong>, <strong>Unschedule</strong>, following the
same authorization rules as the Triggers listing. A pause asks for an optional reason. Orphan bars from
deleted triggers do not offer Pause, Unschedule, or Run now. From 4.11 the menu is the <strong>⋯</strong> button the Jobs and
Triggers rows have: it closes on Escape or on a click beside it, and the Timeline's header and scroll box no longer
cut it short.</p>
<p><strong>Job status.</strong> Each job row carries a square status mark (trigger rows use circles): green when any
live trigger is scheduled (Normal), amber when every pauseable trigger is paused, violet when any is
executing, red when any is in Error/Blocked or when the job itself is gone. A deleted job that still
has runs in the window stays with the Missing red square, no job link, and no job actions — history
bars only until they age out of the window.</p>
<p><strong>Back.</strong> Opening a job, trigger, or execution from the Timeline appends <code>from=timeline</code> and the current
window, group, pan, page, and pageSize. The Back link on those pages restores that view. A job or trigger
page opened from the Jobs or Triggers listing has no Timeline Back link (and no Back link at all unless
another <code>from=</code> was set). An execution page without <code>from=</code> falls back to History.</p>
<p><strong>Remote scheduler without history.</strong> If the scheduler runs in another process and its HTTP API does not
serve execution history, the page shows only that message — no trigger headers or upcoming fires.</p>
<p>The Timeline still reads each row's upcoming fires on its own; it does not use the Agenda's one read.</p>
<h3 id="agenda">Agenda</h3>
<p><code>/quartz/agenda</code> (4.9) lists every fire of every trigger in a window, earliest first, grouped by hour, and pauses a
selection of them: <em>what fires tonight between 02:00 and 04:00, and should I pause it?</em></p>
<table>
<thead>
<tr>
<th>What</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>Window</td>
<td><em>Next hour</em>, <em>Rest of today</em>, <em>Next 24 hours</em> (the default), <em>Next 7 days</em>, or <strong>From</strong> and <strong>To</strong>, read in the header's time zone. At most 7 days, ending within the next 30. The end is excluded. A window outside these is refused on the page, in the header's zone, and nothing is listed until it is fixed</td>
</tr>
<tr>
<td>Filter</td>
<td><strong>Trigger group</strong>, contains</td>
</tr>
<tr>
<td>Address</td>
<td>A preset is <code>preset=</code> in the URL (<code>next-hour</code>, <code>rest-of-today</code>, <code>next-24-hours</code>, <code>next-7-days</code>), computed again from now on a reload or a shared link. A typed window is <code>from</code> and <code>to</code>, kept as they are. <code>group</code> is kept with either</td>
</tr>
<tr>
<td>Reads</td>
<td>On load, on a change and on <strong>Refresh</strong>. Never on a timer: one read computes over every due trigger</td>
</tr>
<tr>
<td>Hours</td>
<td>The header's zone, as the tag beside the page's title says: <em>Times in Europe/Helsinki (UTC+02:00)</em>. A repeated autumn hour is two hours, each labelled with its offset; a skipped spring hour has none</td>
</tr>
<tr>
<td>Rows</td>
<td>Time, trigger, job, the schedule in words, state, execution group</td>
</tr>
<tr>
<td>States</td>
<td>Every trigger due in the window is listed in any state. A paused, blocked or error trigger's fires are listed and say so</td>
</tr>
<tr>
<td>Measured from completion</td>
<td>Only the trigger's next fire, which the row says</td>
</tr>
</tbody></table>
<p><strong>The fires are computed where the triggers are stored</strong>, with calendars applied: by the local scheduler, a store
window in this process, the host behind an HTTP target, or an agent, in one read. A cluster of targets asks its
preferred member. A data source of your own that does not implement <code>QueryUpcomingFires</code> gets a message instead.</p>
<p><strong>Caps.</strong> At most 1,000 fires. When a cap cuts the list, the page says where: <em>Showing the first 1,000 fires, up to
Tue 03:14. Later fires in the window are not listed: narrow the window or filter by group.</em> More than 10,000 triggers
due in the window is refused, naming the group filter. A trigger whose calendar is missing is left out and counted.
An empty window under a group filter names the filter and offers <strong>Clear group</strong>.</p>
<p><strong>Pause selected</strong> and <strong>Resume selected</strong>, with Operate, act on the selected fires' triggers, each once: <em>2 triggers
selected (3 fires)</em>. They stay at the top of the listing as it scrolls. <strong>Select this hour</strong> selects an hour's fires.
The pause names the triggers, the first 10 and how many more, asks for a reason and says the triggers stay paused
until resumed: nothing resumes them when the window ends, and on resume each trigger's misfire
instruction decides what happens to the fires it missed. Both are the Triggers listing's key-set calls, with an
Action Log entry per trigger. There is no <em>pause until</em>.</p>
<p><strong>What it does not simulate.</strong> The agenda lists the schedules' times. Misfire handling of an overdue trigger,
<code>[DisallowConcurrentExecution]</code>, execution-group limits, standby and which node fires are not taken into account.
An overdue trigger is listed at its schedule's times after the window starts. The list is as of the read.</p>
<h3 id="live-logs">Live Logs</h3>
<p><code>/quartz/live</code> shows the scheduler's events as they happen, from Quartz's event stream.
<code>AddQuartzDashboard()</code> calls <code>AddQuartzSchedulerEvents()</code>, which installs one publisher into every scheduler in
the container; the page subscribes for the scheduler on screen.</p>
<ul>
<li>Every event names the node that raised it. A scheduler reached as one node, in this process, through an HTTP target
or through an agent, streams that node's events alone. From 4.10, for a clustered one the page says so, naming the
node: <em>Events of node … only</em>. A <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">cluster target</a> merges its members' streams, and
the page says <em>Every member's events, interleaved</em>.</li>
<li><strong>A remote scheduler has a feed too</strong>, read through the API's <a href="#/quartz-4.x/packages/http-api#the-event-stream">event route</a>. A
target whose API predates the route says so instead of looking idle.</li>
<li>Each row shows the job, trigger, firing, run time and outcome.</li>
<li>Fourteen kinds arrive; thirteen are shown (the heartbeat is consumed). Filter by type from the header. The
interrupted-firing and trigger-in-error kinds are new in 4.1.</li>
<li>It is a live view, not a log: it starts when the page opens, keeps the newest hundred events, and does not
survive a reload; see <a href="#/quartz-4.x/packages/dashboard#current-limitations">Current limitations</a>.</li>
<li>The page opens no connection of its own, so it works behind a proxy that forwards only the dashboard's path.
The SignalR hub is still served and fed for your own clients; a proxy must forward <code>{DashboardPath}/hub</code> only
for those.</li>
<li>Your clients call <code>JoinScheduler(key)</code> to receive a scheduler's events. A key the dashboard does not list joins
its group and receives nothing; join again once it is listed. From 4.8, a stream that ends while its scheduler
is listed is subscribed to again within a minute, so joined clients keep receiving. An agent redeployed under
the same target is the usual case.</li>
</ul>
<h3 id="action-log">Action Log</h3>
<p><code>/quartz/actions</code> lists what was done <em>through this process</em>, newest first: time, the surface it came through,
scheduler, user (from 4.3), action, target, where it landed, success, and any message. It answers "who paused
this". From 4.4, a pause given a reason carries it in the message as <code>reason: …</code>.</p>
<ul>
<li><strong>Via</strong> (4.9) says which surface: <em>Dashboard</em> for this dashboard's buttons, <em>HTTP API</em> for a request to the
<a href="#/quartz-4.x/packages/http-api">HTTP API</a> mapped in the same process, including the <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">dashboard host's</a>,
and <em>MCP</em> for a tool of the <a href="#/quartz-4.x/packages/mcp">MCP endpoint</a>. Every API change and every refusal for a role is entered, with
the caller's name and the operation's name (<code>PauseTrigger</code>); an MCP change and an MCP change refused are entered the
same way, and a read through MCP is not. A client that names itself is shown under the badge, on one line cut
short when long, and in full in the tooltip as <em>Client, as stated</em>: MCP's <code>clientInfo</code> (<code>claude-code/2.1</code>), or the
<code>User-Agent</code>'s first product token. A screen reader reads it with <em>(as stated)</em>. The client is the client's own
claim and decides nothing; the identity is the user. The <strong>Via</strong> filter above the table reads one surface alone.</li>
<li>An API entry's message is what the dashboard's own button would have written: a pause's <code>reason: …</code>, a
backfill's range and slots, <em>with job data</em> on a trigger-now that carried some. An answer of <code>{ "applied": false }</code>,
an interrupt that found nothing running, is entered as not done, as the dashboard enters one.</li>
<li>The store is in-memory and process-wide, holding the last 250 actions across schedulers and surfaces. The page
shows the most recent 100 of those that target the selected scheduler and pass the filter. A busy script can
push the dashboard's own entries out of the 250.</li>
<li>Other nodes' and other dashboards' actions are not here, and nothing survives a restart. An API action is also
logged as event <code>9007</code>, a refusal as <code>9009</code>. From 4.10 the page says so under its title, naming the process, and
the Overview's <em>Recent admin actions</em> says <em>This process only</em>. With an <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">auditor</a>
registered it adds <em>Every action is also handed to the application's audit.</em></li>
</ul>
<p><strong>Where each action landed:</strong></p>
<ul>
<li>The scheduler's <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">origin</a> is a tag on the row. <code>Remote</code>
adds <em>in another process</em>: that scheduler performed the action. The scheduler's key is cut short on one line, whole
in its tooltip. Below 1600 px the cut is narrower and the tag is read out rather than shown, so that every column
fits at 1440 px.</li>
<li>A <strong>node-local</strong> action names the node it reached: interrupting a firing, start, stand-by, shutdown.</li>
<li>A cluster-wide action (pausing a trigger, deleting a job) names no node: it wrote the store, which binds every
node.</li>
<li>A scheduler this browser session never listed shows no origin.</li>
</ul>
<p><strong>Every entry is also logged</strong> at <code>Information</code> through the application's <code>ILogger</code>: event <code>9100</code> on success,
<code>9101</code> on failure, each naming the visitor, action, target and scheduler, ending with <code>(origin …, node …)</code>. An
action an <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator role</a> refused is <em>Refused</em> on the page and event <code>9118</code> at <code>Warning</code>, with
the role it needed, or event <code>9119</code> with the reason an <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">auditor</a> gave. This copy survives a restart. Connections opening and closing are logged at <code>Debug</code> (<code>9102</code>, <code>9103</code>). See
<a href="#/quartz-4.x/log-events">Log Events</a>.</p>
<p>The visitor is <code>ClaimsPrincipal.Identity.Name</code>, or <code>(anonymous)</code> when nothing authenticated, which is every entry
for a dashboard mapped with <code>AllowAnonymous()</code>.</p>
<h2 id="execution-groups">Execution groups</h2>
<p>The Overview's panel joins the scheduler's limits (<code>IScheduler.GetExecutionLimits</code>) to its firings in flight, so
configured ceilings are visible in the UI.</p>
<ul>
<li><strong>Both firing states count.</strong> A reservation holds a slot like a running execution, as the acquisition filter
counts it.</li>
<li><strong>Counts are cluster-wide with a persistent store</strong>, because the firing listing is; with an in-memory store
they are this node's. The panel names the scope, and flags a node-scoped limit compared against a cluster-wide
count (each node enforces its own copy of such a limit).</li>
<li><strong><code>other groups</code> is a rule, not a bucket.</strong> It gives each unlimited group its own allowance, so nothing is in
flight against it. A group it governs says so. It never covers the ungrouped bucket, matching the scheduler.</li>
<li><strong>A derived group is labelled.</strong> With
<a href="#/quartz-4.x/tutorial/execution-groups#letting-the-trigger-group-stand-in"><code>UseTriggerGroupWhenUnset</code></a>, a trigger
with no execution group is limited as if in a group named after its trigger group; the panel resolves and
marks it the same way.</li>
<li><strong>A scheduler that cannot report limits says so</strong>, for an <code>IQuartzApiClient</code> or <code>IScheduler</code> of your own that
does not implement them.</li>
<li><strong>A node that routes gets two more columns.</strong> When the scheduler reports <code>ServedExecutionGroups</code> or
<code>RefusedExecutionGroups</code>, the panel says which lists it is, lists every routed group whether or not anything is in
flight, and adds <strong>Served here</strong> (<code>✓</code> or <code>—</code>) and <strong>Overdue</strong>: <code>Normal</code> triggers of the group due more than
<strong>five minutes</strong> ago, from one more trigger query per refresh. Five minutes is a fixed figure, because the
dashboard does not know the store's misfire threshold; the
<a href="#/quartz-4.x/configuration/reference#health-check">health check</a> measures in thresholds. A group with overdue
triggers that this node does not serve is marked <em>not served here</em>: check that a node serving it is running. A
node that routes nothing makes no extra query and shows no extra column.</li>
</ul>
<h2 id="the-schedulers-the-dashboard-covers">The schedulers the dashboard covers</h2>
<p><code>AddQuartzDashboard()</code> calls <code>AddQuartzExecutionHistory()</code> and <code>AddQuartzSchedulerEvents()</code>, which install
Quartz's execution recorder and event publisher into <strong>every</strong> scheduler in the container, through
<code>ConfigureAllQuartzSchedulers</code>, in any call order.</p>
<ul>
<li>A scheduler registered with <code>AddQuartz("acme", …)</code> gets Live Logs and History like the default one.</li>
<li>Each scheduler gets its own instance of each, initialized with its name; both feeds are attributed to the
producing scheduler.</li>
<li><code>DashboardHistoryPlugin</code> and <code>DashboardLiveEventsPlugin</code> are still public and work when named in a
<code>quartz.plugin.*.type</code> key, but are not registered here. Registering one beside the pair above records every
execution, or pushes every event, twice.</li>
<li>The covered schedulers are those on <a href="#/quartz-4.x/packages/dashboard#schedulers">the Schedulers page</a>: every registration, built or not.</li>
</ul>
<h2 id="fronting-a-scheduler-in-another-process-over-http">Fronting a scheduler in another process over HTTP</h2>
<p>Register a scheduler from another process with <code>AddQuartzHttpClient</code> (see <a href="#/quartz-4.x/packages/http-client">HTTP Client</a>) and it
appears beside the local ones:</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

// The credential and the timeout are the HttpClient's: the dashboard adds nothing of its own.
// A short timeout matters — every page reading this scheduler waits on it.
builder.Services.AddHttpClient("quartz", client =&gt;
{
    client.BaseAddress = new Uri("https://scheduler.internal/quartz-api/");
    client.Timeout = TimeSpan.FromSeconds(10);
    client.DefaultRequestHeaders.Add("X-Api-Key", "…");
});

// The scheduler's name has to be the one the target goes by: it is in every route.
builder.Services.AddQuartzHttpClient("QuartzScheduler", "quartz");

builder.Services.AddQuartzDashboard();</code></pre>
<p>The target must map the HTTP API (<code>app.MapQuartzHttpApi()</code>), and the name given here must be its scheduler's
name, which is in every route.</p>
<table>
<thead>
<tr>
<th>Page</th>
<th>Over HTTP</th>
</tr>
</thead>
<tbody><tr>
<td>Overview, Jobs, Triggers, Calendars, Currently Executing, Cluster</td>
<td>Read through the API's routes</td>
</tr>
<tr>
<td>Every action (pause, resume, trigger now, reschedule, edit, bulk, delete)</td>
<td>Performed by the target's scheduler, in its process</td>
</tr>
<tr>
<td>Execution History</td>
<td>The <strong>target's own</strong> history</td>
</tr>
<tr>
<td>Live Logs</td>
<td>The <strong>target's own</strong> events; a target too old for the route says so</td>
</tr>
<tr>
<td>Schedulers, and the header's picker</td>
<td>Listed as <code>Remote</code></td>
</tr>
</tbody></table>
<h3 id="several-processes-whose-schedulers-share-a-name">Several processes whose schedulers share a name</h3>
<p>Give each registration a <code>Target</code>. Every worker's default scheduler is <code>QuartzScheduler</code>, so two workers are two
targets, not two names:</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient("worker-1", client =&gt; client.BaseAddress = new Uri("https://worker-1.internal/quartz-api/"));
builder.Services.AddHttpClient("worker-2", client =&gt; client.BaseAddress = new Uri("https://worker-2.internal/quartz-api/"));

// Both workers run the default scheduler, QuartzScheduler. The target tells them apart: the
// dashboard lists w1/QuartzScheduler and w2/QuartzScheduler, and resolves each by that key.
builder.Services.AddQuartzHttpClient(options =&gt;
{
    options.SchedulerName = "QuartzScheduler";
    options.HttpClientName = "worker-1";
    options.Target = "w1";
});

builder.Services.AddQuartzHttpClient(options =&gt;
{
    options.SchedulerName = "QuartzScheduler";
    options.HttpClientName = "worker-2";
    options.Target = "w2";
});

builder.Services.AddQuartzDashboard();</code></pre>
<table>
<thead>
<tr>
<th>With <code>Target</code></th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td>Key</td>
<td><code>w1/QuartzScheduler</code>: the picker's value, every <code>IQuartzApiClient</code> call, the hub group</td>
</tr>
<tr>
<td>Listing</td>
<td>One row per target; the picker groups them under the target</td>
</tr>
<tr>
<td>Service key</td>
<td>The target: <code>GetRequiredKeyedService&lt;IScheduler&gt;("w1")</code>, and the keyed history store and event source</td>
</tr>
<tr>
<td>Bare name</td>
<td>Resolves to nothing. A bare key is a scheduler reached through no target</td>
</tr>
<tr>
<td>Duplicate target</td>
<td><code>SchedulerConfigException</code> at the second <code>AddQuartzHttpClient</code>, or at host start against an attached store of that name</td>
</tr>
<tr>
<td>Cluster</td>
<td>Targets on one clustered persistent store merge into one row; see <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">A cluster behind several targets</a></td>
</tr>
</tbody></table>
<p>A target name cannot contain <code>/</code> or <code>+</code>. Registrations without a <code>Target</code> keep their bare name and their
per-name refusal of a duplicate.</p>
<p>Before pointing one at production:</p>
<ul>
<li><strong>One target is one process.</strong> Behind a load balancer, node-local operations land on whichever node the
balancer picks, and two page renders may reach two nodes.<ul>
<li>Node-local: <strong>interrupting a firing</strong> (must reach the running node, unless the store is clustered and every
node is 4.6: then the answering node records a request the running node acts on after its next check-in, see
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">Interrupting a firing on another node</a>),
<strong>start, stand-by and shutdown</strong> (act on the answering node), <strong>node-scoped execution limits</strong>, the node's
figures in the scheduler details (instance id, running since, jobs executed, jobs executing here), and <strong>live
events</strong> (the answering node's; each names its node).</li>
<li>Not node-local: with a persistent store, jobs, triggers and <a href="#/quartz-4.x/packages/dashboard#currently-executing">firings in flight</a> are the
whole cluster's whichever node answers.</li>
<li>Point one target at each node's own address, and the dashboard shows the nodes as
<a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">one cluster</a>.</li>
</ul>
</li>
<li><strong>The credential is the <code>HttpClient</code>'s.</strong> <code>QuartzDashboardOptions.AuthorizationPolicy</code> decides who opens the
dashboard; the target sees only what the named client was configured with (a header, a handler, a
certificate). Nothing is forwarded from the signed-in user.</li>
<li><strong>Give the client a short timeout.</strong> Pages reading that scheduler wait for it, and <code>HttpClient</code>'s default is
100 seconds. The scheduler <em>listing</em> has its own deadline and shows a non-answering scheduler as <code>Unknown</code>, but
job and trigger pages wait for the client.</li>
<li><strong>The dashboard's <code>ReadOnly</code> and the API's are separate.</strong> <code>QuartzDashboardOptions.ReadOnly</code> only hides this
dashboard's controls. <a href="#/quartz-4.x/packages/http-api#serving-reads-only"><code>QuartzHttpApiOptions.ReadOnly</code></a> on the target refuses
every mutating route, including from a dashboard still showing buttons, which then reports the refusal.</li>
</ul>
<p>A target whose HTTP API is older than 4.1 has no history routes. The History page says "this scheduler runs in
another process and its Quartz HTTP API does not serve execution history", and the Overview's misfire tile shows
a dash, not zero. Such a target has no <code>update-details</code> route either: <em>Save details</em> shows its refusal beside
the fields. One older than 4.2 ignores the <em>next fire before</em> filter, which is then
<a href="#/quartz-4.x/packages/dashboard#filtering-the-listings">disabled with the reason</a>. One older than 4.4 keeps no <a href="#/quartz-4.x/packages/dashboard#job-run-status">run status</a>,
so the Jobs columns and the Job Detail panel are left out, and the History page's results and one-job filters
say the host cannot answer them.</p>
<h2 id="fronting-a-scheduler-on-another-machine">Fronting a scheduler on another machine</h2>
<p>A worker the dashboard cannot dial — behind NAT or a firewall, on the far side of a trust boundary, with no port
to open — dials the dashboard instead, with <a href="#/quartz-4.x/packages/dashboard-agent">Quartz.Dashboard.Agent</a>. The dashboard accepts
agents with <code>AcceptAgents</code>, which maps the agent hub at <code>{DashboardPath}/agents</code>:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // The token every agent presents, as an Authorization: Bearer header. Keep it in a
    // secret store: whoever holds it can register a scheduler on this dashboard.
    agents.Tokens.Primary = builder.Configuration["Dashboard:AgentToken"];
}));</code></pre>
<p>The worker's side is one call, <a href="#/quartz-4.x/packages/dashboard-agent#setup"><code>UseDashboardAgent</code></a>. Each agent registers a target and
its scheduler, and the dashboard lists it as <code>worker-1/QuartzScheduler</code>, reached through an <code>agent</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>Tokens.Primary</code>, <code>Tokens.Secondary</code></td>
<td>—</td>
<td>The bearer tokens the hub accepts; two slots so a rotation never locks an agent out</td>
</tr>
<tr>
<td><code>AuthorizationPolicy</code></td>
<td>—</td>
<td>A policy the hub is held to, for agents presenting the host's own credential. With tokens set as well, both apply</td>
</tr>
<tr>
<td><code>HeartbeatInterval</code></td>
<td>15 s</td>
<td>How often each agent reports; the agents adopt it at registration</td>
</tr>
<tr>
<td><code>OfflineAfterMissedHeartbeats</code></td>
<td>3</td>
<td>Missed heartbeats before the scheduler is listed as <code>Unknown</code></td>
</tr>
<tr>
<td><code>OperationTimeout</code></td>
<td>30 s</td>
<td>How long one request to an agent may take before it is cancelled on both sides</td>
</tr>
<tr>
<td><code>MaxMessageBytes</code></td>
<td>4 MiB</td>
<td>The most one answer may carry; the agent refuses a larger page with <code>413</code>, telling the page to lower <code>take</code></td>
</tr>
<tr>
<td><code>ForgetAfter</code></td>
<td>1 h</td>
<td>How long a disconnected agent stays listed before the row is dropped</td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td>—</td>
<td>A job-type predicate applied here before a request is sent on, so an operator can stop a type at the dashboard without touching every worker. It binds nothing on the worker</td>
</tr>
</tbody></table>
<p>A hub with neither tokens nor a policy refuses to start, as the pages do. <code>MapQuartzDashboard().RequireAuthorization()</code>
does not cover the hub: humans and machines authenticate differently, so what authorizes the hub is stated in
<code>AcceptAgents</code> and nowhere else. The token travels as an <code>Authorization: Bearer</code> header; a token in the URL is not
read.</p>
<p>To rotate the token, accept both for the time it takes to roll the agents over:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // Both are accepted while the rotation runs: set Secondary to the new token, roll the
    // agents over to it, move it to Primary, and clear Secondary.
    agents.Tokens.Primary = builder.Configuration["Dashboard:AgentToken"];
    agents.Tokens.Secondary = builder.Configuration["Dashboard:NextAgentToken"];
}));</code></pre>
<p>To hold the hub to the host's authentication instead:</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("agents", policy =&gt; policy.RequireAuthenticatedUser().RequireRole("quartz-agent"));

builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // No shared secret: the hub is held to the host's own authentication, and an agent
    // presents what its AccessTokenProvider hands it. With Tokens set as well, both apply.
    agents.AuthorizationPolicy = "agents";

    // A liveness judgement of 20 s × 3, instead of 15 s × 3; the agents adopt the interval.
    agents.HeartbeatInterval = TimeSpan.FromSeconds(20);
    agents.OfflineAfterMissedHeartbeats = 3;
}));</code></pre>
<table>
<thead>
<tr>
<th>Page</th>
<th>Over an agent</th>
</tr>
</thead>
<tbody><tr>
<td>Overview, Jobs, Triggers, Calendars, Currently Executing, Cluster</td>
<td>Read through the connection, as the API's routes</td>
</tr>
<tr>
<td>Every action (pause, resume, trigger now, reschedule, edit, bulk, delete)</td>
<td>Performed by the worker's scheduler, in its process, unless <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">the agent refuses it</a></td>
</tr>
<tr>
<td>Execution History</td>
<td>The <strong>worker's own</strong> history, recorded in memory by <code>UseDashboardAgent</code></td>
</tr>
<tr>
<td>Live Logs</td>
<td>The <strong>worker's own</strong> events, streamed while the page watches</td>
</tr>
<tr>
<td>Schedulers, and the header's picker</td>
<td>Listed as <code>Agent</code>, with <code>last seen</code> beside the status</td>
</tr>
</tbody></table>
<p>How the row behaves over time:</p>
<table>
<thead>
<tr>
<th>The agent</th>
<th>The row</th>
</tr>
</thead>
<tbody><tr>
<td>Registers</td>
<td><code>Running</code> (or whatever it reports); <code>last seen</code> is now</td>
</tr>
<tr>
<td>Misses three heartbeats (45 s)</td>
<td><code>Unknown</code> with <code>last seen</code>, without waiting on the connection; logged once (<code>9116</code>)</td>
</tr>
<tr>
<td>Heartbeats again</td>
<td>Asked again, and back to its status</td>
</tr>
<tr>
<td>Disconnects</td>
<td><code>Unknown</code> until it reconnects (<code>9114</code>)</td>
</tr>
<tr>
<td>Shuts down</td>
<td><code>Shutdown</code>, after its goodbye</td>
</tr>
<tr>
<td>Stays away for <code>ForgetAfter</code></td>
<td>Dropped from the listing (<code>9115</code>)</td>
</tr>
<tr>
<td>Reconnects under the same target and instance id</td>
<td>Takes its own row over</td>
</tr>
<tr>
<td>A second process registers a target a live agent holds</td>
<td>Refused (<code>9113</code>) and retried every 30 s; give each process a target of its own</td>
</tr>
</tbody></table>
<ul>
<li><strong>The agent decides what it accepts.</strong> <code>ReadOnly</code> here hides the buttons; the worker's
<a href="#/quartz-4.x/packages/dashboard-agent#options"><code>DashboardAgentOptions</code></a> refuse. An agent refuses to store a job by type name until
its <code>IsJobTypeAllowed</code> is set, so a Jobs page that adds one shows that refusal naming the option.</li>
<li><strong>The cluster rule applies.</strong> Agents whose schedulers share one clustered store are merged into
<a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">one cluster row</a>, and the Cluster page reaches each node through its agent.</li>
<li><strong>One dashboard instance.</strong> The hub keeps its registrations in the process that accepted them. A dashboard scaled
out behind a load balancer shows each agent on the instance it dialled.</li>
<li><strong><code>AddQuartzDashboard()</code> needs no scheduler of its own</strong> to accept agents: it registers the shared services a
scheduler repository needs.</li>
</ul>
<h2 id="store-attached-targets">Store-attached targets</h2>
<p>Point the dashboard at <strong>the database</strong>, and every scheduler in it gets pages. Nothing is asked of the processes
doing the work (no port, plugin or change), and one attachment covers every scheduler and node in that database.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.Services.AddQuartz();

builder.Services.AddQuartzDashboard(options =&gt; options.AttachStore("prod", store =&gt;
{
    // The cluster's own store configuration, not an approximation of it: the window reads
    // the blobs the nodes wrote, so the dialect, the table prefix, the serializer and any
    // custom trigger serializers all have to be the ones they were written with.
    store.UseSqlServer(connectionString);

    // The nodes keep their history in the database, so the window can read it. Leave this
    // out and the window's History page has nothing to show: an in-memory history is the
    // process's own, and no node's process is this one.
    store.UseExecutionHistory();
}));</code></pre>
<p><strong>Use this for a cluster behind a load balancer.</strong> An HTTP target reaches an arbitrary node per render; a
store-attached target talks to no node.</p>
<h3 id="what-a-window-is">What a window is</h3>
<p>A <em>window</em> is a scheduler this process builds over the same store, with <code>ZeroSizeThreadPool</code> and
<code>UseClusterObserver()</code>: it never starts (its store refuses to) and is never listed as a node. It is the
documented <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">admin-process pattern</a> (a
process that writes a schedule for others to run) plus discovery and presentation.</p>
<p>A window locks with the database, as a clustered node does (4.11). Over SQL Server's memory-optimized tables, add
the nodes' handler to the <code>AttachStore</code> recipe, <code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code>:
without it the first change made through the dashboard fails with <em>Failure obtaining db row lock: The table option
'rowlock' is not supported with memory optimized tables</em>.</p>
<p>Discovery queries distinct <code>SCHED_NAME</code> values in <code>QRTZ_SCHEDULER_STATE</code>, <code>QRTZ_TRIGGERS</code> and
<code>QRTZ_JOB_DETAILS</code>. A name in any of them is a scheduler: a non-clustered scheduler writes no check-in row, and
one with only durable, unscheduled jobs has no triggers. Discovery runs at start-up and then every
<code>AttachStoreOptions.RediscoveryInterval</code> (default one minute):</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt; options.AttachStore(
    "prod",
    store =&gt; store.UsePostgres(connectionString),

    // Every five minutes rather than every minute, for a database whose set of schedulers
    // changes rarely. null asks once, at start-up, and never again.
    attach =&gt; attach.RediscoveryInterval = TimeSpan.FromMinutes(5)));</code></pre>
<p>Rediscovery only adds. A scheduler whose rows were deleted keeps its window and shows an empty schedule, rather
than a page vanishing under an operator.</p>
<h3 id="identity-is-target-name">Identity is <code>target/name</code></h3>
<p>Every scheduler the dashboard shows has a key, which <code>SchedulerRef</code> parses: <code>target/name</code> for a scheduler
reached through a target, the bare name for one reached through none.</p>
<table>
<thead>
<tr>
<th>Scheduler</th>
<th>Key</th>
<th>Target</th>
</tr>
</thead>
<tbody><tr>
<td>Of this process</td>
<td><code>reporting</code></td>
<td>none</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient</code> without <code>Target</code></td>
<td><code>QuartzScheduler</code></td>
<td>none</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient</code> with <code>Target = "w1"</code></td>
<td><code>w1/QuartzScheduler</code></td>
<td><code>w1</code></td>
</tr>
<tr>
<td>Window onto the store attached as <code>prod</code></td>
<td><code>prod/reporting</code></td>
<td><code>prod</code></td>
</tr>
<tr>
<td>Cluster of targets <code>a</code>, <code>b</code>, <code>c</code></td>
<td><code>a+b+c/QuartzScheduler</code></td>
<td><code>a+b+c</code></td>
</tr>
</tbody></table>
<ul>
<li>The key is what the picker holds, what every <code>IQuartzApiClient</code> member takes, and the hub's group name.</li>
<li>A bare key resolves only to a scheduler reached through no target. A bare name that only targets hold is
<code>KeyNotFoundException</code>, naming the keys that would resolve. A window answers to its bare name too, so
everything written against 4.4 keeps working.</li>
<li>A target name cannot contain <code>/</code> or <code>+</code>, and one name holds one target of any kind: a store and an HTTP target
named <code>prod</code> fail host start naming both.</li>
<li>A scheduler of this process may contain <code>/</code> in its name; its exact name wins over a key that reads like it.</li>
<li>A window's name colliding with a scheduler this process already has is <strong>refused, naming both</strong>, logged as
<code>4027</code>; the rest of the database is shown. That refusal is permanent.</li>
<li>A window that fails to build for any other reason is logged as <code>4029</code> and retried next round, without
stopping the others.</li>
</ul>
<h3 id="status-comes-from-the-cluster-never-from-the-window">Status comes from the cluster, never from the window</h3>
<p>A window is never started, so its own <code>SchedulerStatus</code> is always <code>Created</code>. The Schedulers page, the picker and
the Overview derive status from <code>QRTZ_SCHEDULER_STATE</code> instead:</p>
<table>
<thead>
<tr>
<th>Check-in rows under that <code>SCHED_NAME</code></th>
<th>Reported</th>
</tr>
</thead>
<tbody><tr>
<td>At least one node within its check-in interval plus the threshold</td>
<td><code>Running</code>, with the node count</td>
</tr>
<tr>
<td>Rows, but every one convicted</td>
<td><code>Shutdown</code>: every node that checked in has stopped without leaving, as a crashed node does</td>
</tr>
<tr>
<td>No rows</td>
<td><code>Unknown</code></td>
</tr>
</tbody></table>
<p><strong>A non-clustered scheduler writes no check-in row</strong>, so a window cannot tell it from one never started, and
reports <code>Unknown</code> rather than "stopped". Nor can it tell a cluster whose every node shut down cleanly, because
such a node deletes its row (4.8). For liveness of a non-clustered scheduler, reach it over
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">HTTP</a>.</p>
<p>The window writes no check-in row and is never listed as a node; the Cluster page says whose rows it shows.</p>
<h3 id="what-a-window-can-and-cannot-do">What a window can and cannot do</h3>
<p><strong>The store is the contract.</strong></p>
<table>
<thead>
<tr>
<th>Available</th>
<th>Not available</th>
</tr>
</thead>
<tbody><tr>
<td>Jobs, triggers, calendars, groups, paused groups: read, added, edited and deleted</td>
<td><code>Start</code>, <code>Standby</code>, <code>Shutdown</code></td>
</tr>
<tr>
<td>Pause, resume, reschedule, edit in place, backfill, unschedule, trigger now, bulk actions</td>
<td>Live Logs and the live event stream</td>
</tr>
<tr>
<td>Interrupting a job or a firing, from 4.7</td>
<td>The node's own figures: instance id, running since, jobs executed</td>
</tr>
<tr>
<td>Currently Executing, from <code>QRTZ_FIRED_TRIGGERS</code></td>
<td>A running firing's log: <em>Show log</em> says no process here runs it</td>
</tr>
<tr>
<td>Cluster, from the nodes' check-ins</td>
<td></td>
</tr>
<tr>
<td>Agenda, computed in this process from the shared tables</td>
<td></td>
</tr>
<tr>
<td>Execution History and the misfire tile, when the cluster keeps history in the database</td>
<td></td>
</tr>
</tbody></table>
<ul>
<li>The left column writes the shared tables, and whichever node picks up the work honours it, as in any cluster.</li>
<li>An interrupt is a request on the firing's <code>QRTZ_FIRED_TRIGGERS</code> row. The node running it acts after its next
check-in. A firing on a node with no live 4.6 or later check-in row is refused with <code>SchedulerException</code>
naming the node: a node that is not clustered, is older, or has died never reads the request.</li>
<li>The right column belongs to <strong>one process</strong>; a database cannot instruct a node. The pages do not offer these,
the client refuses them, and the Overview says so.</li>
<li>The <a href="#/quartz-4.x/packages/http-api">HTTP API</a> of a process holding a window refuses <code>start</code>, <code>standby</code> and <code>shutdown</code> for it with
a <code>400</code>. The window's store refuses a start from anywhere: starting would run the cluster's start-up here, whose
recovery deletes the fired-trigger rows of firings the nodes are running.</li>
<li>To reach one node for those, use an <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">HTTP target</a> or
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">an agent</a>.</li>
</ul>
<h3 id="three-things-to-get-right">Three things to get right</h3>
<ul>
<li><strong>Use the cluster's store recipe, as the nodes write it</strong>: the same dialect,
<a href="#/quartz-4.x/configuration/reference#persistent-job-store">table prefix</a>, serializer and
<code>UseTriggerPersistenceDelegate</code> registrations. A mismatched serializer fails on the first trigger it cannot
rebuild. Connections from the application's container work unchanged (4.9.2): <code>DataSourceServiceKey</code>,
<code>UseRegisteredDataSource</code>, <code>ConnectionStringName</code>, and a <code>DataSourceFactory</code> resolving the application's
services or settings from the provider it is given. Discovery and each window look in their own container
first, read an options type from whichever container configured it, and never dispose the application's data
source.</li>
<li><strong><code>UseExecutionHistory()</code> on both sides.</strong> The nodes must keep history in the database
(<a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database"><code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code></a>),
and the attached store must say so too. Otherwise the History page says there is no history here. The window
never writes or sweeps history; retention stays with the nodes. From 4.11 the window shows every row they keep,
bounded only by a retention the dashboard's application states (<code>AddQuartzExecutionHistory(…)</code> or
<code>HistoryRetention</code>); see <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">A process that only reads</a>.</li>
<li><strong>The dashboard holds the database credentials</strong>, as powerful as any node's. Whoever can open the dashboard can
read and write the cluster's schedule. Use <a href="#/quartz-4.x/packages/dashboard#read-only-mode"><code>ReadOnly</code></a> and
<a href="#/quartz-4.x/packages/dashboard#production-hardening">the authorization policies</a>, and do not attach a store across a trust boundary; that
is what <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">an agent</a> is for.</li>
</ul>
<p>A window is not reported to the <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">health check</a>:
<code>AddHealthChecks().AddQuartz("reporting")</code> in a dashboard process reports it unhealthy, with a message to check
the nodes instead.</p>
<h2 id="a-cluster-behind-several-targets">A cluster behind several targets</h2>
<p>Targets that front the nodes of one cluster are shown as one scheduler: <code>a+b+c/QuartzScheduler</code>, origin
<code>Cluster</code>, members <code>a</code>, <code>b</code>, <code>c</code>. Nothing is configured; the dashboard detects it.</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    // Targets on one clustered persistent store are merged into one row, w1+w2/QuartzScheduler,
    // at host start and then this often; null never merges them.
    options.ClusterDetectionInterval = TimeSpan.FromSeconds(30);
});</code></pre>
<table>
<thead>
<tr>
<th>Rule</th>
<th>Detail</th>
</tr>
</thead>
<tbody><tr>
<td>Who is asked</td>
<td>Every HTTP target or agent whose scheduler name another target also fronts</td>
</tr>
<tr>
<td>Gate</td>
<td><code>JobStoreClustered</code> and <code>JobStorePersistent</code>. A non-clustered scheduler reports <code>NON_CLUSTERED</code> and is never merged</td>
</tr>
<tr>
<td>Merge</td>
<td>Targets whose <code>QueryClusterNodes</code> answers share a node, transitively. Two or more form a cluster</td>
</tr>
<tr>
<td>Key</td>
<td>Member targets sorted, joined with <code>+</code>. A membership change renames the row</td>
</tr>
<tr>
<td>Membership</td>
<td>Sticky. A member that stops answering stays as an unreachable node; it leaves when it answers with nodes the cluster does not have, or its target is removed</td>
</tr>
<tr>
<td>Never answered</td>
<td>Never merged</td>
</tr>
<tr>
<td>When</td>
<td>At host start, every <code>ClusterDetectionInterval</code>, and whenever a target is added or removed</td>
</tr>
<tr>
<td>Log</td>
<td><code>9105</code> formed, <code>9106</code> membership changed, <code>9107</code> dissolved (Information); <code>9108</code> round failed (Warning); <code>9109</code> member unreachable, <code>9110</code> target did not answer (Debug)</td>
</tr>
</tbody></table>
<p>What goes where:</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>Routed to</th>
</tr>
</thead>
<tbody><tr>
<td>Jobs, triggers, calendars, pause, resume, trigger now, reschedule, bulk, delete, cluster nodes, Agenda</td>
<td>The preferred member: the first, by target, that answered the last round</td>
</tr>
<tr>
<td><code>Interrupt</code> (job)</td>
<td>From 4.7, the preferred member, or the next if it fails, plus every member older than 4.6; <code>true</code> if any interrupted or recorded a request. With no member at 4.6, every member</td>
</tr>
<tr>
<td>Interrupt a firing</td>
<td>From 4.7, with every member at 4.6, as <code>Interrupt</code>. Otherwise the member whose node owns the firing, per the store; every member when none does</td>
</tr>
<tr>
<td>A running firing's log</td>
<td>From 4.9, the member fronting the row's node; without one, the node that owns the firing, per the store. <code>Unreachable</code> when no member fronts it</td>
</tr>
<tr>
<td>Execution limits, set</td>
<td>Every member, in target order; the first failure names the members already set</td>
</tr>
<tr>
<td>Execution limits, read</td>
<td>The preferred member's</td>
</tr>
<tr>
<td>Status</td>
<td><code>Running</code> if any member is, else <code>Standby</code> if any, else what the rest say; <code>Unknown</code> when none answered</td>
</tr>
<tr>
<td>Scheduler details</td>
<td>The preferred member's, with jobs executed and executing summed over the members and the earliest start</td>
</tr>
<tr>
<td>Execution History</td>
<td>The preferred member's. With <code>UseExecutionHistory()</code> on the nodes that is the shared table</td>
</tr>
<tr>
<td>Live Logs</td>
<td>Every member's events, interleaved; each names its node</td>
</tr>
<tr>
<td>Start, Standby, Shutdown</td>
<td>Refused with <code>NotSupportedException</code>. Use the <a href="#/quartz-4.x/packages/dashboard#cluster">Cluster page</a>'s per-node buttons, which go through the member's key</td>
</tr>
</tbody></table>
<ul>
<li>Member rows are hidden from the Schedulers page and the picker; they stay resolvable by key,
<code>a/QuartzScheduler</code>.</li>
<li>Failover is per round: a dead preferred member answers with its error until the next round re-elects.</li>
<li><code>SchedulerAuthorizationPolicy</code> sees the cluster as <code>SchedulerResource("QuartzScheduler") { Target = "a+b+c" }</code>,
and a member as <code>Target = "a"</code>.</li>
</ul>
<h2 id="hosting-under-a-custom-path">Hosting under a custom path</h2>
<p>When the dashboard hosts its own Blazor root, set a custom base path at the map site:</p>
<pre data-lang="csharp"><code>app.MapQuartzDashboard("/my-api/quartz").RequireAuthorization();</code></pre>
<p>or at registration, when the path comes from configuration:</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    options.DashboardPath = "/my-api/quartz";
});</code></pre>
<ul>
<li>If both are given, <strong>the pattern passed to <code>MapQuartzDashboard</code> wins</strong>. The parameterless overload uses
<code>DashboardPath</code>.</li>
<li>A map-site pattern follows the option's rule: a plain URL path starting with <code>/</code>, with no <code>{</code>, <code>}</code>, <code>?</code>, <code>#</code>,
<code>.</code> or <code>..</code> segments and no empty ones.</li>
</ul>
<p>With a custom path, the whole dashboard is under it: pages, navigation links, the SignalR hub, the interactive
circuit (<code>{DashboardPath}/_blazor</code>), the framework script (<code>{DashboardPath}/_framework/blazor.web.js</code>) and the
static assets (<code>{DashboardPath}/_content/Quartz.Dashboard/*</code>). The shell emits a <code>&lt;base href&gt;</code> rooted at the
dashboard. The host's own <code>_framework/*</code> and <code>_content/*</code> files are mirrored under the path too, because the page
loads every JS initializer the host's Razor class libraries ship relative to that base.</p>
<ul>
<li><strong>Behind a proxy that forwards a path prefix without setting a path base</strong>, set <code>DashboardPath</code> to the external
path (e.g. <code>/my-api/quartz</code> when the proxy forwards <code>/my-api/*</code> verbatim), and forward WebSocket connections
for <code>{DashboardPath}/_blazor</code>, which every page needs.</li>
<li><code>{DashboardPath}/hub</code> is the live-events hub. From 4.1 <strong>the dashboard's own pages do not use it</strong>, so the
application need not reach its own public address for Live Logs. Forward it only for your own clients.</li>
<li><strong>With <code>UsePathBase()</code></strong> (or a proxy that sets the path base), <code>DashboardPath</code> is relative to the path base,
and the default <code>/quartz</code> works under the prefix. With minimal hosting (<code>WebApplication</code>), call
<code>app.UseRouting()</code> explicitly <strong>after</strong> <code>app.UsePathBase(...)</code>, or routing matches the unstripped path and every
dashboard route returns 404:</li>
</ul>
<pre data-lang="csharp"><code>app.UsePathBase("/my-api");
app.UseRouting();</code></pre>
<ul>
<li><p><strong>Behind a proxy that strips the prefix</strong> (the browser asks for <code>/my-api/quartz</code>, the application receives
<code>/quartz</code>), <code>UsePathBase</code> has nothing to strip. Keep the default <code>DashboardPath</code> and set the path base before
static files and routing:</p>
<table>
<thead>
<tr>
<th>The proxy</th>
<th>Set the path base with</th>
</tr>
</thead>
<tbody><tr>
<td>Sends the stripped prefix as <code>X-Forwarded-Prefix</code></td>
<td>the forwarded-headers middleware</td>
</tr>
<tr>
<td>Sends nothing</td>
<td>a middleware that writes the known prefix</td>
</tr>
</tbody></table>
</li>
</ul>
<pre data-lang="csharp"><code>// The proxy strips /my-api and names it in X-Forwarded-Prefix, which becomes the path base.
app.UseForwardedHeaders(new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedPrefix
});
app.UseRouting();</code></pre>
<pre data-lang="csharp"><code>// The proxy strips /my-api and says nothing, so the application puts it back.
app.Use((context, next) =&gt;
{
    context.Request.PathBase = "/my-api";
    return next(context);
});
app.UseRouting();</code></pre>
<ul>
<li>The forwarded-headers middleware ignores the header from a proxy it does not know. Only loopback is known by
default; add your proxy to <code>KnownProxies</code> or <code>KnownIPNetworks</code>.</li>
<li>Forward WebSocket connections for the circuit as well, here <code>/my-api/_blazor</code>.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Upgrading existing custom-path deployments
The Blazor circuit used to stay at the site root. With a custom <code>DashboardPath</code> it now connects at
<code>{DashboardPath}/_blazor</code>; update reverse-proxy rules scoped to <code>/_blazor</code>, such as a WebSocket-upgrade location.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A custom path is <strong>not</strong> supported with <code>MapQuartzDashboard(blazor)</code> (integrating into an existing Blazor
application). Page routes are fixed at <code>/quartz</code> there, and a custom path fails startup with a descriptive
exception. There is no <code>MapQuartzDashboard(blazor, pattern)</code> overload.</p>
</blockquote>
<h2 id="inside-an-application">Inside an application</h2>
<p>From 4.10, a dashboard mounted in an existing admin application, such as <code>MapQuartzDashboard("/admin/scheduler")</code>
opened from the application's menu, can lead back to it and carry its name:</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    // the sidebar's first row reads "Back to Fueling admin" and leads to /admin
    options.ApplicationPath = "/admin";
    // and every tab title ends with the name: "Jobs · Quartz.NET · Fueling admin"
    options.ApplicationName = "Fueling admin";
});</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>ApplicationPath</code></td>
<td>none</td>
<td>The sidebar's first row, <em>Back to …</em>, leads there: a path in the application, under the request's path base as <code>DashboardPath</code> is, or an absolute <code>http</code> or <code>https</code> URL. Anything else, or a value with whitespace or a control character, fails startup, naming the value. On the rail it is the arrow alone, named by its title</td>
</tr>
<tr>
<td><code>ApplicationName</code></td>
<td>none</td>
<td>The link reads <em>Back to Fueling admin</em>, and every tab title ends with the name: <code>Jobs · Quartz.NET · Fueling admin</code>. Without it the link reads <em>Back to application</em>, and the titles end with <code>Quartz.NET</code></td>
</tr>
</tbody></table>
<ul>
<li>The link is in the dashboard's own sidebar, so it is drawn when the dashboard owns its Blazor root. Integrated
into an application's Blazor root, the pages are under the application's layout, which is the way back there;
the tab titles still end with the name.</li>
<li>The <a href="#/quartz-4.x/packages/dashboard-host">Dashboard Host</a> has no setting for either: it is an application of its own.</li>
</ul>
<h2 id="execution-history-and-misfires">Execution history and misfires</h2>
<p><code>AddQuartzDashboard()</code> calls <code>AddQuartzExecutionHistory()</code>, so the <strong>History</strong> page at <code>/quartz/history</code> fills
without further setup. Each row: job, trigger, node, fire time, duration, how late it started, result, the
job's summary and metrics, and the error if any.</p>
<ul>
<li><p><strong>Result</strong>: <em>Succeeded</em>, <em>Skipped</em>, <em>Failed</em>, <em>Failed (retrying)</em> or <em>Cancelled</em>; a <em>Manual</em> badge on a run
asked for with <em>Trigger now</em>, and a <em>Backfill</em> badge on a run that filled a slot the schedule had. From 4.10
the badge's tooltip says who asked for the run, and a screen reader reads it after the word. A row
written before 4.4 shows <em>Succeeded</em> or <em>Failed</em>. See <a href="#/quartz-4.x/how-tos/job-outcomes">Job Outcomes</a>.</p>
</li>
<li><p><strong>Items</strong>, from 4.10: a run that <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">reported items</a> wears a chip under its
result, <em>1 failed</em>, whose title is its count line, <em>20 items: 1 failed</em>; amber on a run the job counted a success, red on a
failed one. A run whose items all went well shows <em>20 items</em>.</p>
</li>
<li><p><strong>Job and Trigger</strong>: the name over its group. A key is never cut short: it wraps at its words. Each keeps at
least 12rem (11.5rem below 1440px), and below that the table scrolls inside its card, never the page.</p>
</li>
<li><p><strong>Late</strong>: how late the run started, from when the attempt was due until the job was called: <code>12 s</code>, <code>4 min 12 s</code>.
Blank when under a second, and a dash on a row written before 4.9.</p>
</li>
<li><p><strong>Error</strong>: the short name of the type of what the job threw, on one line, with the full type and the message
in the title; it links to the listing narrowed to that type. The message alone on a row written before 4.9.</p>
</li>
<li><p><strong>Figures</strong>, one line over the listing, over every run the filters and the window match: runs, the share
that succeeded, failed, the longest run, what they cover and when they were read. A source that cannot count
runs over time shows the share that succeeded, the failures, and the average and 95th percentile duration of
<em>the rows on this page</em>. Before 4.11 they were four stat cards.</p>
</li>
<li><p><strong>The chart</strong>, from 4.4: runs per bucket stacked by result, and beneath it the median and 95th percentile
duration. From 4.11 it is closed, so the listing starts on the first screen: <em>Chart</em>, at the right of the
figures, opens it under them, and the browser remembers that.
It follows every filter and the window. Hover a column for its figures, or, from 4.9, <em>Tab</em> to the
chart and move along it with the arrow keys, <em>Home</em> and <em>End</em>; <em>Escape</em> puts the figures away, and a screen
reader reads each column's. <em>Show as a table</em> lists them. See <a href="#/quartz-4.x/packages/dashboard#run-statistics">Run statistics</a>.</p>
</li>
<li><p><strong>Filters</strong>: window, job, trigger, node, outcome and, from 4.4, results and one job exactly, from 4.9,
origin and exception type, and from 4.10, items.</p>
</li>
<li><p><strong>The node filter</strong> narrows to one machine, and the figures then name it, so one node's success rate
is not read as the fleet's.</p>
</li>
<li><p><strong>The outcome filter</strong> handles retries. A job with a retry policy of three writes four failed rows for one bad
night. A failure followed by another attempt shows <em>Failed (retrying)</em>; <strong>Failed after retries</strong> shows only
occurrences that gave up.</p>
</li>
<li><p><strong>The results filter</strong> lists the ticked results; none ticked lists every result. A scheduler in another
process whose host is older than 4.4 cannot filter by result or by one job, and the page says so.</p>
</li>
<li><p><strong>The origin filter</strong>, from 4.9, lists the runs of one origin: scheduled, manual or backfill. <strong>The
exception-type filter</strong> lists the failures of one exception type, matched exactly by its full name, which an
Error cell's link fills in. With either applied the figures count the rows on the page, as they do for a
source that cannot count at all, because the run statistics know no origin or exception type. A scheduler in
another process whose host is older than 4.9 cannot filter by either, and the page says so.</p>
</li>
<li><p><strong>The items filter</strong>, from 4.10, under <em>More filters</em>: <em>With failed items</em> lists the runs with at least one
failed item, whatever their result, as <code>?items=failed</code>. With it applied the figures count the rows on the
page, and a note says why: the run statistics count runs, not items. A scheduler in another process whose host
is older than 4.10 cannot filter by items, and the page says so.</p>
</li>
<li><p><strong>The execution page</strong> names the occurrence the run serves by what it is, so that wherever it says <em>Due</em>,
Fired minus Due is about <em>Started late by</em>. <em>Manual</em> is shown only on a row from before 4.9; <em>Origin</em> says it
on every later one. From 4.10, <em>Requested by</em> under it names who asked for a manual or backfill run, or a dash.
From 4.10 a run with items says how many failed beside its result, <em>1 of 20 items failed</em>, and an
<em>Items</em> section lists them under one count line, <em>20 items: 18 succeeded, 1 skipped, 1 failed</em>: key, result and
message, failed first, in a box that scrolls past 60% of the window's height. A row that kept only the items that
fit 16 KB says how many it shows: <em>Showing 464 of 2,000 items; every failed item is listed first.</em> A run without
items has no section.</p>
<table>
<thead>
<tr>
<th>The run</th>
<th>The row</th>
<th><em>Started late by</em> is measured from</th>
</tr>
</thead>
<tbody><tr>
<td>Scheduled, manual, or a plain recovery</td>
<td><em>Due</em></td>
<td>that time</td>
</tr>
<tr>
<td>A backfill</td>
<td><em>Slot</em>, the slot it filled</td>
<td>when the backfill ran it</td>
</tr>
<tr>
<td>A retry, a misfire catch-up, or a recovery of either</td>
<td><em>Occurrence</em></td>
<td>when that attempt was due: after the backoff, when the misfire policy moved it</td>
</tr>
</tbody></table>
</li>
<li><p><strong>Who asked</strong>, from 4.10: <em>Run now</em>, <em>Run again</em> and <em>Backfill…</em> record the signed-in visitor as the run's
requester, the name a pause records. It is not job data, so an operator may still run a job now. With the
database history, run <a href="#/database/schema-changes#version-4-10"><code>4.10/add_execution_requested_by_&lt;db&gt;.sql</code> and <code>add_execution_items_&lt;db&gt;.sql</code></a>.
See <a href="#/quartz-4.x/how-tos/one-off-job#who-asked-for-the-run">Who asked for the run</a>.</p>
</li>
<li><p><strong>Run again</strong>, on those failed rows, fires the job through <code>IScheduler.TriggerJob</code>. It is logged in the
<a href="#/quartz-4.x/packages/dashboard#action-log">action log</a> and hidden in <a href="#/quartz-4.x/packages/dashboard#read-only-mode">read-only</a> mode. A row that will be retried has no
button. The toast says which input it used:</p>
<table>
<thead>
<tr>
<th>The row</th>
<th>Run again passes</th>
</tr>
</thead>
<tbody><tr>
<td>Has an input, from 4.4 with <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input"><code>RecordInput</code></a></td>
<td>The input, under <code>SchedulerConstants.JobInput</code>: <em>with the original input</em>, logged as <code>TriggerJobWithData</code></td>
</tr>
<tr>
<td>Has none, or one too large to keep</td>
<td>No map: the job's own data, <em>without input</em></td>
</tr>
</tbody></table>
<p>The execution page shows the input and has the same button, labelled with the input it will pass.</p>
<p>The job must still be stored. A job without <code>StoreDurably()</code> is deleted with its last trigger, so a spent
one-off cannot run again. The dashboard says <em>The job {group.name} is no longer stored. A job that isn't
durable is deleted with its last trigger; store it with <code>StoreDurably()</code> to run it again.</em></p>
<table>
<thead>
<tr>
<th>Page</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>History</td>
<td>The toast and the page's error, once Run again fails</td>
</tr>
<tr>
<td>Execution</td>
<td>The tooltip of Run again, which is disabled</td>
</tr>
</tbody></table>
<p>The action log records the scheduler's own refusal. <code>ScheduleJob&lt;TJob, TInput&gt;</code> already stores its job
durably.</p>
</li>
</ul>
<p>Every filter is a query parameter, so a narrowed view is a link:</p>
<table>
<thead>
<tr>
<th>Filter</th>
<th>Parameter</th>
</tr>
</thead>
<tbody><tr>
<td>Job, a fragment</td>
<td><code>job</code></td>
</tr>
<tr>
<td>Trigger, a fragment</td>
<td><code>trigger</code></td>
</tr>
<tr>
<td>Node</td>
<td><code>node</code></td>
</tr>
<tr>
<td>Failed after retries</td>
<td><code>outcome=failed</code></td>
</tr>
<tr>
<td>Results</td>
<td><code>result=failed,cancelled</code></td>
</tr>
<tr>
<td>Origin</td>
<td><code>origin=schedule</code>, <code>manual</code> or <code>backfill</code>. From 4.9</td>
</tr>
<tr>
<td>Exception type</td>
<td><code>exceptionType=System.InvalidOperationException</code>. From 4.9</td>
</tr>
<tr>
<td>One job exactly</td>
<td><code>jobGroup</code> and <code>jobName</code>, which the Job Detail page's <em>View execution history</em> link writes</td>
</tr>
<tr>
<td>One trigger exactly</td>
<td><code>triggerGroup</code> and <code>triggerName</code>, which the Trigger Detail page's <em>View execution history</em> and Currently Executing's <em>Past runs</em> write. From 4.6. From 4.9 it lists the slots <a href="#/quartz-4.x/packages/dashboard#backfilling-a-trigger">backfilled</a> for the trigger too: <em>This trigger and its backfills</em>. <em>Origin: Scheduled</em> leaves them out, <em>Backfill</em> lists them alone, and the label says which. A row written before 4.9 carries no origin, so either choice hides it</td>
</tr>
<tr>
<td>Window</td>
<td><code>window=1h</code>, <code>24h</code>, <code>7d</code> or <code>30d</code>; absent is all retained</td>
</tr>
</tbody></table>
<p>Below, <strong>misfires</strong> lists firings that did not happen, which never appear as executions: trigger, its job, the
node that noticed, the missed firing, when it was noticed, and the reason — <code>Misfire</code>, <code>Overlap</code> for one a
trigger's <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a> skipped, or <code>Vetoed</code> for one a trigger listener
refused. The overview's tile counts misfires only. With one job or one trigger selected, the section lists
that one's, and a trigger's with its backfills.</p>
<ul>
<li><strong>A host older than 4.9 cannot list a trigger's backfills.</strong> The page then reads the trigger alone, as before 4.9:
the filter reads <em>This trigger only</em>, with the host's reason in its tooltip.</li>
</ul>
<h3 id="job-run-status">Job run status</h3>
<p>From 4.4, the history keeps a status per job: its last run, last success, last failure and how many
occurrences in a row failed for good. See <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">Read a job's status</a>.</p>
<table>
<thead>
<tr>
<th>Page</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td>Jobs</td>
<td><em>Last run</em>, <em>Last success</em> and a <em>failing ×N</em> badge linking to that job's final failures; one read per page</td>
</tr>
<tr>
<td>Job Detail</td>
<td>A <em>Runs</em> panel: the last run linking to its execution, its summary, the last success and failure, the counts</td>
</tr>
</tbody></table>
<p>A source that keeps no status (an <code>IDashboardHistoryStore</code> of your own, a scheduler in another process whose host
is older than 4.4) leaves the columns and the panel out.</p>
<h3 id="job-health">Job health</h3>
<p>From 4.10, the dashboard shows which jobs <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">need attention</a>, and
why: the answer <code>GetJobHealth</code> gives, which the health check gives too.</p>
<table>
<thead>
<tr>
<th>Reason chip</th>
<th>Links to</th>
</tr>
</thead>
<tbody><tr>
<td><em>failing ×N</em></td>
<td>The job's final failures in History</td>
</tr>
<tr>
<td><em>trigger in ERROR: group.name</em></td>
<td>The trigger's page, where <em>Why isn't it firing?</em> explains the state and offers the reset</td>
</tr>
<tr>
<td><em>no success in 26 h</em></td>
<td>Nothing; beside it, the last success in the dashboard's time zone, or <em>never succeeded</em>. <em>Unhealthy</em> windows wear the danger colour</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Page</th>
<th>Shows</th>
<th>Read</th>
</tr>
</thead>
<tbody><tr>
<td>Overview</td>
<td><a href="#/quartz-4.x/packages/dashboard#needs-attention">Needs attention</a>: the 10 gravest jobs with their status and reasons</td>
<td>Every job's answer, every five seconds</td>
</tr>
<tr>
<td>Job Detail</td>
<td>A <em>Health</em> panel above <em>Runs</em>: the status, the reasons, and the window, <em>must succeed within 26 h; Unhealthy when late</em>, or <em>no success window</em></td>
<td>The job alone, with the healthy answered</td>
</tr>
<tr>
<td>Jobs</td>
<td>A <em>Succeeds within</em> column, and a status chip under the failing badge while a job is late or has a trigger in <code>ERROR</code></td>
<td>One read per page, with the healthy answered</td>
</tr>
</tbody></table>
<ul>
<li><strong>A source that cannot say leaves it out</strong>: a host older than 4.10, an <code>IQuartzApiClient</code> of your own, a history
that keeps no per-job status. The Overview shows its 4.9 failing jobs instead.</li>
<li><strong>Windows are not edited here.</strong> A job declares one in code, or the health check's <code>RequiredJobs</code> configures one.
The job data map shows the <code>QRTZ_SUCCESS_WITHIN</code> keys read-only, as every <code>QRTZ_</code> key.</li>
<li><strong>A window reads as a duration</strong>, <em>1 min</em>, <em>26 h</em>, <em>3 d 4 h</em>; hover for the exact value, <code>1.02:00:00</code>.</li>
<li>Over HTTP and through an agent, the host answers with its own requirements. On a <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">store-attached</a>
window, the dashboard judges the stored jobs from the database's history.</li>
</ul>
<h3 id="trigger-run-status">Trigger run status</h3>
<p>From 4.9, the Triggers listing shows each trigger's own last run, from the status the history keeps per trigger. See
<a href="#/quartz-4.x/how-tos/job-outcomes#read-a-trigger-s-status">Read a trigger's status</a>.</p>
<table>
<thead>
<tr>
<th>Shows</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><em>Last run</em></td>
<td>The result, how long it took and how long ago it fired. Hover for the fire time in the dashboard's time zone, the node and the summary</td>
</tr>
<tr>
<td><em>failing ×N</em></td>
<td>Under it, while the trigger's latest occurrences failed for good. Hover for the last failure's message; it opens that trigger's final failures in History</td>
</tr>
<tr>
<td><code>—</code></td>
<td>No run of this trigger is recorded: it has not fired, or only manual runs, backfills and recoveries ran its job</td>
</tr>
</tbody></table>
<ul>
<li><strong>One read per page and per <em>Refresh</em>,</strong> for the page's triggers. Over HTTP it is one <code>POST …/history/trigger-status/fetch</code>.</li>
<li><strong>The column is left out</strong> where the source keeps no trigger status: an <code>IDashboardHistoryStore</code> of your own, a
host older than 4.9, a database without <code>QRTZ_TRIGGER_STATUS</code>.</li>
<li><strong>A <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">store-attached</a> window</strong> that reads the history (<code>UseExecutionHistory()</code>) opens over a
database without <code>QRTZ_TRIGGER_STATUS</code> once <code>database/migrations/4.9/add_trigger_status_&lt;db&gt;.sql</code> has run against
it: its scheduler refuses to start without the table, as it did without 4.4's <code>QRTZ_JOB_STATUS</code>.</li>
<li><strong>During a rolling upgrade</strong> a 4.8 node's firings are not counted, so <em>Last run</em> can be older than <em>Previous fire</em>,
and a 4.8 node's success leaves the badge.</li>
<li>Trigger Detail and Job Detail's table of triggers do not show it.</li>
</ul>
<h3 id="run-statistics">Run statistics</h3>
<p>From 4.4, the History page charts what its filters list, and the Job Detail page charts that job. Both read
<code>IExecutionHistoryStore.QueryExecutionStatistics</code>; see
<a href="#/quartz-4.x/how-tos/job-outcomes#count-runs-over-time">Count runs over time</a>.</p>
<table>
<thead>
<tr>
<th>Window</th>
<th>Buckets</th>
</tr>
</thead>
<tbody><tr>
<td>All retained</td>
<td>A day each; an hour each while every run is from the last three days</td>
</tr>
<tr>
<td>Last hour</td>
<td>5 minutes</td>
</tr>
<tr>
<td>Last 24 hours</td>
<td>An hour</td>
</tr>
<tr>
<td>Last 7 days</td>
<td>6 hours</td>
</tr>
<tr>
<td>Last 30 days</td>
<td>A day</td>
</tr>
</tbody></table>
<ul>
<li>A window starts on a bucket boundary, so its first bucket is whole. Buckets are UTC; labels are in the selected
time zone.</li>
<li>Counts and durations are two panels over one time axis, never one chart with two scales.</li>
<li>The History page reads the statistics when a filter changes and every 30 seconds; the rows refresh every second.
Its line of figures says when it last read them, in the selected time zone, so the figures and the chart can
lag the rows without seeming to contradict them. The page's row count sits under the table, with the pager.</li>
<li>An empty stretch is a gap. A store that stopped counting at its row limit says so under the chart.</li>
<li>A source that cannot count (an <code>IQuartzApiClient</code> of your own, a scheduler in another process whose host is older
than 4.4) leaves the chart out.</li>
<li>With the <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">database history</a>, the chart needs
PostgreSQL, Oracle, SQL Server 2012+, MySQL 8.0+, SQLite 3.25+ or Firebird 3+. On an older server the read
fails and the chart is left out; the figures count the page.</li>
</ul>
<p>The history belongs to Quartz: <code>AddQuartzExecutionHistory()</code>'s recorder writes it, the container's
<code>IExecutionHistoryStore</code> holds it, and the <a href="#/quartz-4.x/packages/http-api#execution-history">HTTP API</a> serves the same rows. The
shipped store is per-process and in-memory. Its bounds are
<a href="#/quartz-4.x/configuration/reference#execution-history"><code>ExecutionHistoryOptions</code></a>, by age (24 hours) and count (2000
per feed per scheduler), and adding the dashboard leaves them as you set them:</p>
<pre data-lang="csharp"><code>services.AddQuartzExecutionHistory(options =&gt;
{
    options.Retention = TimeSpan.FromDays(7);
    options.MaxEntriesPerScheduler = 20_000;
});

// Leaves those bounds alone.
services.AddQuartzDashboard();</code></pre>
<p>The dashboard's <code>HistoryRetention</code> and <code>HistoryMaxEntriesPerScheduler</code> replace <code>Retention</code> and
<code>MaxEntriesPerScheduler</code> when changed from their defaults (24 hours, 2000), whatever the registration order. At
their defaults they replace nothing; before 4.9.1 the defaults replaced the application's bounds.</p>
<p>The age bound stops a quiet scheduler showing arbitrarily old executions. It is measured on the scheduler's
<code>TimeProvider</code> and applies on read as well as write, so a scheduler that stops writing still forgets. A window onto an
<a href="#/quartz-4.x/packages/dashboard#store-attached-targets">attached store</a> is the exception: it writes nothing, so from 4.11 it applies only an age you
stated, and shows the database history the nodes keep.</p>
<p>To keep history across restarts, register your own store before <code>AddQuartzDashboard</code> (the shipped registration
is a <code>TryAdd</code>). Either seam works:</p>
<table>
<thead>
<tr>
<th>Seam</th>
<th>Behaviour</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Extensibility.IExecutionHistoryStore</code></td>
<td>Preferred. Written by the recorder, read by the pages <em>and</em> served by the HTTP API</td>
</tr>
<tr>
<td><code>IDashboardHistoryStore</code></td>
<td>The 4.0 seam, unchanged; adapted onto the other in both directions. Same five members, other names</td>
</tr>
</tbody></table>
<ul>
<li>Both feeds carry <code>SchedulerInstanceId</code>, so one store shared by a cluster stays readable.</li>
<li>Both have <code>CountMisfires(name, since)</code>, which a database-backed store can answer with one <code>COUNT(*)</code>.</li>
<li><code>AddQuartzDashboard</code> no longer registers <code>DashboardHistoryPlugin</code>; the recorder does its work. The type still
works, but registering it beside the recorder records every execution twice.</li>
</ul>
<h3 id="enabling-the-history-plugins">Enabling the history plugins</h3>
<p>To also write history to the application's log, add the Quartz history plugins:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UseJobHistoryLogging();
    q.UseTriggerHistoryLogging();
});</code></pre>
<h2 id="production-hardening">Production hardening</h2>
<h3 id="policy-and-role-based-authorization">Policy and role-based authorization</h3>
<p>Use an explicit policy for dashboard access, and secure API endpoints separately:</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorization(options =&gt;
{
    options.AddPolicy("QuartzDashboardOps", policy =&gt;
    {
        policy.RequireAuthenticatedUser();
        policy.RequireRole("Operations", "SchedulerAdmin");
    });
});

builder.Services.AddQuartzDashboard(options =&gt;
{
    options.AuthorizationPolicy = "QuartzDashboardOps";
});</code></pre>
<pre data-lang="csharp"><code>app.MapQuartzHttpApi().RequireAuthorization("QuartzDashboardOps");
app.MapQuartzDashboard();</code></pre>
<p>With <code>AuthorizationPolicy</code> set, the policy covers the pages, the SignalR hub, the Blazor circuit (<code>/_blazor</code>) and
the static asset endpoint, including under a fail-closed <code>FallbackPolicy</code>.</p>
<p>Without a policy, the dashboard adds no authorization. Startup refuses the mapping unless there is a
<code>RequireAuthorization()</code> or <code>AllowAnonymous()</code> on what <code>MapQuartzDashboard</code> returns, or a fail-closed
<code>FallbackPolicy</code>:</p>
<ul>
<li>The static asset endpoint (<code>_content/Quartz.Dashboard/*</code>) and the Blazor circuit (<code>/_blazor</code>) explicitly allow
anonymous access, so they keep working under a fail-closed <code>FallbackPolicy</code>. They are public package content,
not what the startup check is about.<ul>
<li><strong>Known issue on .NET 11:</strong> a dashboard mapped with <code>AllowAnonymous()</code> under a fail-closed <code>FallbackPolicy</code>
does not start its circuit for an unauthenticated user. ASP.NET Core 11 holds <code>StartCircuit</code>, an <code>async</code>
method of Blazor's own hub, to the <code>FallbackPolicy</code> whatever the endpoint allows
(<a href="https://github.com/dotnet/aspnetcore/issues/69624">dotnet/aspnetcore#69624</a>). Until that is fixed, an
anonymous dashboard on .NET 11 needs a host without a fail-closed <code>FallbackPolicy</code>.</li>
</ul>
</li>
<li>The <strong>pages</strong> and the <strong>SignalR hub</strong> have no authorization metadata of their own; the host's policies govern
them. Under a fail-closed <code>FallbackPolicy</code>, an unauthenticated request to <code>/quartz</code> redirects to login and
authenticated users get the dashboard. To expose it to unauthenticated users, do not apply a fail-closed
<code>FallbackPolicy</code> to the dashboard paths, or set an <code>AuthorizationPolicy</code> they satisfy; and write
<code>AllowAnonymous()</code> at the map site to record the intent.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Fail-closed <code>FallbackPolicy</code> with <code>MapStaticAssets()</code>
The host's <code>app.MapStaticAssets()</code> (the .NET 9/10 default) and the framework script <code>_framework/blazor.web.js</code>
are <strong>host- and framework-owned endpoints</strong> Quartz cannot annotate. A fail-closed <code>FallbackPolicy</code> blocks them for
unauthenticated users whatever the dashboard configuration. To serve them before login (a styled login page, say),
use <code>app.MapStaticAssets().AllowAnonymous();</code>; static web assets are public. The classic <code>app.UseStaticFiles()</code>
middleware runs before authorization and ignores the <code>FallbackPolicy</code>. See
<a href="#/quartz-4.x/packages/dashboard#api-only-projects-no-razor-files">API-only projects</a> for <code>RequiresAspNetWebAssets</code>.</p>
<p>With a custom <code>DashboardPath</code> this does not apply to the dashboard: its framework script and static assets are
then served under the dashboard path by dashboard-owned endpoints carrying the dashboard's authorization metadata.
The host's own files mirrored there, such as another library's JS initializer, are held to the host's own rules, and a
refusal is a 404. A file <code>MapStaticAssets()</code> serves goes to whoever its endpoint admits, so
<code>app.MapStaticAssets().AllowAnonymous()</code> serves it to an unauthenticated visitor there too. A file only the web root
has, in a host on <code>UseStaticFiles()</code>, is held to the <code>FallbackPolicy</code>, which is stricter than that host's root: the
dashboard cannot see whether <code>UseStaticFiles()</code> runs before authorization.</p>
</blockquote>
<h3 id="authorizing-the-agent-hub">Authorizing the agent hub</h3>
<p>The agent hub (<code>{DashboardPath}/agents</code>) is a third surface, for machines, and the dashboard's own authorization
does not reach it. It has two modes, stated in <code>AcceptAgents</code>, and a hub with neither refuses to start:</p>
<table>
<thead>
<tr>
<th>Mode</th>
<th>Set</th>
<th>The agent presents</th>
</tr>
</thead>
<tbody><tr>
<td>Shared secret</td>
<td><code>Tokens.Primary</code> (and <code>Secondary</code> while rotating)</td>
<td><code>DashboardAgentOptions.Token</code>, as an <code>Authorization: Bearer</code> header</td>
</tr>
<tr>
<td>Host authentication</td>
<td><code>AuthorizationPolicy</code></td>
<td>What its <code>AccessTokenProvider</code> hands it; the policy decides</td>
</tr>
</tbody></table>
<p>Both set applies both. A connection with no <code>Authorization</code> header, or a token the hub does not hold, is aborted and
logged (<code>9111</code>); a token in the URL is not read. A hub authenticated by token alone states <code>AllowAnonymous</code> to the
host, so a fail-closed <code>FallbackPolicy</code> does not answer every agent <code>401</code>; the token check runs before any hub method.
See <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">Fronting a scheduler on another machine</a>.</p>
<h3 id="one-scheduler-at-a-time">One scheduler at a time</h3>
<p><code>AuthorizationPolicy</code> decides who reaches the dashboard; by default they then see every scheduler. Set
<code>SchedulerAuthorizationPolicy</code> to authorize each scheduler separately, as
<code>IAuthorizationService.AuthorizeAsync(user, new SchedulerResource(name), policy)</code>:</p>
<ul>
<li>the picker and the <strong>Schedulers</strong> page offer only schedulers the visitor passes for, and the picker refuses a
value not in its rendered list;</li>
<li>a page on a refused scheduler renders a <em>not authorized</em> frame and reads nothing: the page is never created, so
no <code>IQuartzApiClient</code> call is made;</li>
<li><strong>every call through the dashboard's own <code>IQuartzApiClient</code> is authorized again</strong>, like <code>ReadOnly</code>, so a page
with the wrong scheduler name is refused;</li>
<li>the live-events hub refuses to join a refused scheduler's group.</li>
</ul>
<p>The settings compose: <code>AuthorizationPolicy</code> decides who is in, <code>SchedulerAuthorizationPolicy</code> which schedulers
they see, <a href="#/quartz-4.x/packages/dashboard#operator-roles"><code>OperationAuthorizationPolicy</code></a> what they may do there, and <code>ReadOnly</code> bounds what
anyone may change. <code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code> uses
the same resource, so one <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code> serves the dashboard and the
HTTP API. Worked example: <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">Multi-tenancy</a>.</p>
<p>A scheduler reached through a target arrives as <code>SchedulerResource(name) { Target = target }</code>: the key
<code>w1/QuartzScheduler</code> is <code>SchedulerName = "QuartzScheduler"</code>, <code>Target = "w1"</code>. A handler matching on the name
keeps matching; one that cares which process the name was found in reads <code>Target</code>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Standalone hosting is where this applies today
The <em>not authorized</em> frame is drawn by the dashboard's layout, which is rendered only when the dashboard owns its
Blazor root (the <code>MapQuartzDashboard()</code> overloads without a components builder). In both hosting modes, every
scheduler listing, the hub subscription and every call through the dashboard's <code>IQuartzApiClient</code> are filtered,
so the dashboard never directs a visitor to a refused scheduler. But under an application's own layout
(<a href="#/quartz-4.x/packages/dashboard#integrating-with-an-existing-blazor-server-app">Integrating with an existing Blazor Server app</a>) the frame is
not drawn: an application that routes visitors to schedulers by its own means must not route them to refused
ones.</p>
</blockquote>
<p>Unset, the behaviour is as in earlier releases: whoever passes <code>AuthorizationPolicy</code> sees every scheduler.</p>
<h3 id="operator-roles">Operator roles</h3>
<p>From 4.8, <code>OperationAuthorizationPolicy</code> offers each visitor the controls of their operator role. Name a policy
built with <code>RequireSchedulerRoles</code>:</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("Operations", policy =&gt; policy.RequireAuthenticatedUser())
    .AddPolicy("QuartzOperators", policy =&gt; policy.RequireSchedulerRoles(roles =&gt;
    {
        roles.Viewers.Add("ops-readonly");
        roles.Operators.Add("ops-oncall");
        roles.Administrators.Add("ops-admin");
    }));

builder.Services.AddQuartzDashboard(options =&gt;
{
    // Who reaches the dashboard at all
    options.AuthorizationPolicy = "Operations";

    // What each of them may do once they are in
    options.OperationAuthorizationPolicy = "QuartzOperators";
});</code></pre>
<table>
<thead>
<tr>
<th>Control</th>
<th>Operation</th>
<th>Role</th>
</tr>
</thead>
<tbody><tr>
<td>Every page, the scheduler picker, the live events</td>
<td>a read</td>
<td><code>View</code></td>
</tr>
<tr>
<td>Show log</td>
<td><code>GetFireInstanceLog</code></td>
<td><code>View</code></td>
</tr>
<tr>
<td>The Agenda</td>
<td><code>QueryUpcomingFires</code></td>
<td><code>View</code></td>
</tr>
<tr>
<td>Pause selected, Resume selected, on the Agenda</td>
<td><code>PauseTriggerKeys</code>, <code>ResumeTriggerKeys</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Start, Standby</td>
<td><code>Start</code>, <code>Standby</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Pause all, Resume all</td>
<td><code>PauseAll</code>, <code>ResumeAll</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Pause, Resume, on a job, a trigger, a group or a selection</td>
<td><code>PauseJob</code>, <code>ResumeJob</code>, <code>PauseTrigger</code>, <code>ResumeTrigger</code>, <code>PauseJobs</code>, <code>ResumeJobs</code>, <code>PauseTriggers</code>, <code>ResumeTriggers</code>, <code>PauseJobKeys</code>, <code>PauseTriggerKeys</code>, <code>ResumeTriggerKeys</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Trigger now, Trigger group, Run again</td>
<td><code>TriggerJob</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Interrupt</td>
<td><code>InterruptJob</code>, <code>InterruptJobInstance</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Reset error state</td>
<td><code>ResetTriggerFromErrorState</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Backfill</td>
<td><code>BackfillTrigger</code></td>
<td><code>Operate</code></td>
</tr>
<tr>
<td>Trigger with overrides, Run again with the run's input</td>
<td><code>TriggerJob</code> with job data</td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Edit details</td>
<td><code>UpdateTriggerDetails</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Save schedule</td>
<td><code>RescheduleJob</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Add trigger, Duplicate</td>
<td><code>ScheduleJob</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Unschedule, Unschedule selected</td>
<td><code>UnscheduleJob</code>, <code>UnscheduleJobs</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Delete a job</td>
<td><code>DeleteJob</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Create, edit or replace a calendar, Delete a calendar</td>
<td><code>AddCalendar</code>, <code>DeleteCalendar</code></td>
<td><code>Administer</code></td>
</tr>
<tr>
<td>Shutdown</td>
<td><code>Shutdown</code></td>
<td><code>Administer</code></td>
</tr>
</tbody></table>
<ul>
<li><p>The roles and operations are the HTTP API's; its <a href="#/quartz-4.x/packages/http-api#operator-roles">Operator roles</a> lists every one.
Each role includes the ones below it. One policy can serve both surfaces.</p>
</li>
<li><p>A page renders only the controls the visitor's role allows, asked once per scheduler for the circuit. A visitor
in no role sees no scheduler: the picker leaves it out, its pages draw the <em>not authorized</em> frame, and the
live-events hub refuses its group.</p>
</li>
<li><p>Run again of a run that carried input needs <code>Administer</code>. An operator is never offered to run it without the
input instead:</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>What an operator sees</th>
</tr>
</thead>
<tbody><tr>
<td>Execution page</td>
<td><em>Running it again with its input needs Administer.</em> in place of Run again</td>
</tr>
<tr>
<td>History row whose listing carries the input</td>
<td>No Run again</td>
</tr>
<tr>
<td>History row whose input is read on press</td>
<td>A warning toast with the same reason. Nothing is sent, so the Action Log has no entry</td>
</tr>
</tbody></table>
</li>
<li><p><strong>Every call through the dashboard's own <code>IQuartzApiClient</code> is checked</strong>, like <code>ReadOnly</code>, before anything
reaches the scheduler. A refused call raises <code>UnauthorizedAccessException</code>; the page shows a toast, the
<a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> records the action as <em>Refused</em>, and the application's log has event <code>9118</code>.</p>
</li>
<li><p><code>ReadOnly</code> stays the ceiling: an administrator of a read-only dashboard reads.</p>
</li>
<li><p>A visitor's rights on a scheduler are the lower of their role and the scheduler's own bound. An agent's
<a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts"><code>MaxAccess</code></a> hides what the agent would refuse. An
HTTP target applies its own <code>OperationAuthorizationPolicy</code> to the dashboard's credential, and its <code>403</code> is a
toast.</p>
</li>
<li><p>The visitor's identity is not forwarded: an agent or an HTTP target sees the dashboard, not the visitor.</p>
</li>
<li><p>The <a href="#/quartz-4.x/packages/http-api#through-the-dashboard-host-target">HTTP API through the dashboard host</a>, and MCP, ask the same
policy with the same resource, its <code>Target</code> set, so one policy decides every surface.</p>
</li>
<li><p>The dashboard asks seeing a scheduler as <code>SchedulerResource(name) { Access = View }</code>, with no <code>Operation</code>, and
each change with the operation's name and level.</p>
</li>
</ul>
<p>Unset, every visitor may do everything <code>ReadOnly</code> allows, as in earlier releases.</p>
<h3 id="auditing-every-change">Auditing every change</h3>
<p>From 4.10, an <code>IOperatorActionAuditor</code> is asked before every change an operator makes, and told how it ended: through
the dashboard, the <a href="#/quartz-4.x/packages/http-api#auditing-every-change">HTTP API</a> and <a href="#/quartz-4.x/packages/mcp#auditing-every-change">MCP</a> alike, in the
operator's scope. Register any number; none is registered by default, and without one nothing is asked.</p>
<pre data-lang="csharp"><code>// database: your provider, as in options =&gt; options.UseSqlServer(connectionString)
builder.Services.AddDbContextFactory&lt;AuditDbContext&gt;(database);
builder.Services.AddScoped&lt;IOperatorActionAuditor, DatabaseAuditor&gt;();</code></pre>
<table>
<thead>
<tr>
<th>Member</th>
<th>Called</th>
<th>It may</th>
</tr>
</thead>
<tbody><tr>
<td><code>Authorize(action)</code></td>
<td>After <code>ReadOnly</code> and the <a href="#/quartz-4.x/packages/dashboard#operator-roles">operation policy</a>, before the scheduler</td>
<td>Refuse with a reason, or name the requester with <code>Allow(requestedBy)</code></td>
</tr>
<tr>
<td><code>Record(action, outcome)</code></td>
<td>Once the change ended, and once a role refused one</td>
<td>Write the record: <code>Done</code>, <code>NotApplied</code>, <code>Refused</code> or <code>Failed</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>The action</strong> is who (<code>User</code>, and on MCP the <code>Client</code> as stated), through what (<code>Channel</code>), the operation by its
route's name (<code>PauseJob</code>, as <code>SchedulerResource.Operation</code>), the role it needs (<code>Access</code>), the scheduler
(<code>SchedulerName</code>, <code>Target</code>), and what it names: <code>Jobs</code>, <code>Triggers</code>, the <code>Group</code> filter, <code>CalendarName</code>,
<code>FireInstanceId</code>. A selection is one action naming every key. A pause carries its <code>Reason</code>.</li>
<li><strong><code>RequestedBy</code></strong> is who a run, a backfill or a pause records as having asked: the visitor here, the body's
<code>requestedBy</code> or the caller on the HTTP API, <code>&lt;user&gt; via MCP</code> on MCP. <code>Allow("audit:7")</code> records <code>audit:7</code>
instead, so the run or the pause leads back to the audit entry. <code>Record</code> gets the action with it. A refused
action reaches <code>Record</code> with the requester as asked, not one an auditor allowed: an HTTP caller can send
<code>requestedBy: "audit:3"</code>, so an auditor that finds its entry by it checks the entry is still open and this
action's, as the sample does.</li>
<li><strong>Each auditor is asked in registration order</strong>, and the first refusal wins. Every auditor is told how the action
ended, the refusal included.</li>
<li><strong>A refusal looks like a role's</strong>: the toast and the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> entry say <em>Not authorized for
PauseJob on scheduler 'acme': {reason}</em>, the entry is <em>Refused</em>, and event <code>9119</code> is logged. Controls are drawn
from the role alone, so a button an auditor refuses is offered, and refused when pressed.</li>
<li><strong>An auditor that throws in <code>Authorize</code> refuses</strong> the change: <em>the audit could not be written</em>, event <code>9120</code>.
One that throws in <code>Record</code> changes nothing the visitor was told: a warning toast says how the change ended and
what it was done to (<em>The action on trigger reports.nightly changed nothing, and the application's audit could
not record it.</em>), and event <code>9121</code> is logged. Warnings and errors stay ten seconds, other toasts four.</li>
<li><strong><code>Record</code>'s token ends with the host</strong>, not with the visitor's circuit: a closed tab is still recorded.</li>
<li><strong>Reads never reach an auditor</strong>, nor does a change <code>ReadOnly</code> refuses.</li>
<li><strong>No hook joins the scheduler's transaction</strong>: the store makes the change, often in another process. For audit
that must not miss a change, write the intent in <code>Authorize</code>, so that a failed write refuses, and complete it in
<code>Record</code>:</li>
</ul>
<pre data-lang="csharp"><code>public sealed class AuditEntry
{
    public long Id { get; set; }

    public required string User { get; set; }

    public required string Operation { get; set; }

    public required string Scheduler { get; set; }

    public DateTimeOffset AskedAtUtc { get; set; }

    // Null until the change has ended
    public string? Result { get; set; }

    public string? Message { get; set; }
}

public sealed class AuditDbContext(DbContextOptions&lt;AuditDbContext&gt; options) : DbContext(options)
{
    public DbSet&lt;AuditEntry&gt; Entries =&gt; Set&lt;AuditEntry&gt;();
}

public sealed class DatabaseAuditor(
    IDbContextFactory&lt;AuditDbContext&gt; contexts,
    IHostEnvironment environment,
    TimeProvider time) : IOperatorActionAuditor
{
    private const string Prefix = "audit:";

    public async ValueTask&lt;OperatorActionDecision&gt; Authorize(OperatorAction action, CancellationToken cancellationToken = default)
    {
        // A shared account names nobody
        if (environment.IsProduction() &amp;&amp; action.User.IsInRole("shared-account"))
        {
            return OperatorActionDecision.Refuse("a shared account may not change production; sign in as yourself");
        }

        // Over the HTTP API, requestedBy is the caller's word: hold it to who called. A dashboard calling this
        // host names its visitor, so its own credential may name somebody else.
        if (action.Channel == OperatorChannel.HttpApi
            &amp;&amp; action.RequestedBy is { } named
            &amp;&amp; named != action.User.Identity?.Name
            &amp;&amp; !action.User.IsInRole("quartz-dashboard"))
        {
            return OperatorActionDecision.Refuse("name yourself as the requester");
        }

        // The intent, before the change. If this throws, the change is refused.
        await using AuditDbContext db = await contexts.CreateDbContextAsync(cancellationToken);
        AuditEntry entry = Entry(action);
        db.Entries.Add(entry);
        await db.SaveChangesAsync(cancellationToken);

        // A run or a pause records this as its requester, which leads back to the entry
        return OperatorActionDecision.Allow(Prefix + entry.Id);
    }

    public async ValueTask Record(OperatorAction action, OperatorActionOutcome outcome, CancellationToken cancellationToken = default)
    {
        await using AuditDbContext db = await contexts.CreateDbContextAsync(cancellationToken);

        // On a refusal the requester is the one asked for, which a caller may have spelled like an entry's id.
        // So the intent written above is completed only while it is open and this action's.
        AuditEntry? entry = action.RequestedBy is { } requester
                            &amp;&amp; requester.StartsWith(Prefix, StringComparison.Ordinal)
                            &amp;&amp; long.TryParse(requester.AsSpan(Prefix.Length), out long id)
            ? await db.Entries.FindAsync([id], cancellationToken)
            : null;

        if (entry is null || !IsOpenFor(entry, action))
        {
            entry = Entry(action);
            db.Entries.Add(entry);
        }

        entry.Result = outcome.Result.ToString();
        entry.Message = outcome.Message;
        await db.SaveChangesAsync(cancellationToken);
    }

    private static bool IsOpenFor(AuditEntry entry, OperatorAction action) =&gt;
        entry.Result is null
        &amp;&amp; entry.User == UserOf(action)
        &amp;&amp; entry.Operation == action.Operation
        &amp;&amp; entry.Scheduler == action.SchedulerName;

    private static string UserOf(OperatorAction action) =&gt; action.User.Identity?.Name ?? "(anonymous)";

    private AuditEntry Entry(OperatorAction action) =&gt; new()
    {
        User = UserOf(action),
        Operation = action.Operation,
        Scheduler = action.SchedulerName,
        AskedAtUtc = time.GetUtcNow(),
    };
}</code></pre>
<ul>
<li><strong>The circuit's scope lives as long as the browser tab.</strong> Take an <code>IDbContextFactory&lt;T&gt;</code>, not a scoped
<code>DbContext</code>.</li>
<li><strong>A change to a scheduler in another process</strong> is audited here, where the operator is. Behind an HTTP target it is
audited again by that host's auditors, which see the dashboard's credential as <code>User</code> and the operator in
<code>RequestedBy</code>. An agent's host is not asked: the agent applies the change itself.</li>
<li><strong>The Action Log stays</strong>, and says under its title that every action is also handed to the application's audit.</li>
</ul>
<h3 id="read-only-mode">Read-only mode</h3>
<p><code>ReadOnly = true</code> hides every mutating control: pause, resume, trigger-now, trigger-with-overrides, reschedule,
edit details, reset-from-error-state, unschedule, interrupt, delete, the listings' and the Agenda's selection
checkboxes, calendar create, edit and replace, and the scheduler's start, stand-by, pause-all, resume-all and shutdown.
Every listing, filter, detail page and live view remains, Currently Executing's <em>Show log</em> and the Agenda among them.</p>
<ul>
<li>It is one setting per process, not per scheduler or per visitor. For different powers per visitor, use
<a href="#/quartz-4.x/packages/dashboard#operator-roles">operator roles</a>, under which <code>ReadOnly</code> is the ceiling. <code>SchedulerAuthorizationPolicy</code> limits
<em>which schedulers</em> each visitor sees.</li>
<li>It does not affect the HTTP API, which is mapped and authorized separately. A read-only dashboard over an API
anyone may post to is read-only in appearance only.
<a href="#/quartz-4.x/packages/http-api#serving-reads-only"><code>QuartzHttpApiOptions.ReadOnly</code></a> refuses every mutating API route, and binds a
dashboard fronting the API from another process.</li>
</ul>
<h3 id="narrowing-which-job-types-may-be-named">Narrowing which job types may be named</h3>
<p><code>IsJobTypeAllowed</code> refuses one kind of write. Adding or scheduling a job through the dashboard's
<code>IQuartzApiClient</code> names the job type as a string, so a visitor who may write can name any <code>IJob</code>, including
<code>NativeJob</code> (which starts the executable its job data names) when <code>Quartz.Jobs</code> is on the probing path:</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    // The predicate sees the job type name as it was written, so a namespace prefix covers
    // every spelling of the same type. The HTTP API takes the same predicate under
    // QuartzHttpApiOptions.IsJobTypeAllowed; the two surfaces are configured separately.
    options.IsJobTypeAllowed = jobType =&gt; jobType.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
});</code></pre>
<ul>
<li>A refused name raises <code>UnauthorizedAccessException</code>, as a refused scheduler does.</li>
<li>It is enforced in the client, which every call goes through, like <code>ReadOnly</code>.</li>
<li>The predicate gets the <em>name</em> as written; nothing resolves it, since the dashboard stores job type names
unresolved, like the HTTP API. Prefer a namespace prefix to exact names: <code>Acme.Jobs.Nightly, Acme.Jobs</code> and the
same name with <code>Version</code>, <code>Culture</code> and <code>PublicKeyToken</code> are the same type.</li>
<li>It does not cover the HTTP API. Set
<code>QuartzHttpApiOptions.IsJobTypeAllowed</code> <a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">for that surface</a>
too when serving both.</li>
</ul>
<h3 id="browser-security-headers-are-the-host-s">Browser security headers are the host's</h3>
<p>Quartz sets no CORS policy and no browser security headers. ASP.NET Core sends no <code>Access-Control-Allow-Origin</code>
unless asked, so the API is same-origin by default. But <strong>the dashboard is framable</strong>, and its mutating controls
are one confirm dialog away: a page framing an authenticated operator's dashboard can drive a two-click sequence.
Send the header your other admin surfaces send:</p>
<pre data-lang="csharp"><code>app.Use(async (context, next) =&gt;
{
    context.Response.Headers["X-Frame-Options"] = "DENY";
    context.Response.Headers["Content-Security-Policy"] = "frame-ancestors 'none'";
    await next();
});</code></pre>
<p><code>app.UseAntiforgery()</code> in the setup above is also the application's call; <code>MapRazorComponents</code> requires it.</p>
<h3 id="api-key-or-custom-authorization-checks">API key or custom authorization checks</h3>
<p>For machine-to-machine access, bind your API auth scheme (an API key handler, say) to a policy used by
<code>MapQuartzHttpApi()</code>. For dashboard-only custom checks, use ASP.NET Core policy/handler-based authorization, so
the UI, hub and API are enforced consistently.</p>
<h3 id="deployment-guidance-for-multi-scheduler-and-clustered-setups">Deployment guidance for multi-scheduler and clustered setups</h3>
<ul>
<li><strong>Clustered ADO.NET job stores:</strong> dashboard actions are scheduler operations that can affect the cluster;
restrict them with <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator roles</a>.</li>
<li><strong>Many local schedulers in one host:</strong> the picker lists every registered scheduler; use clear,
environment-specific names. For tenants, <code>SchedulerAuthorizationPolicy</code> keeps them apart; see
<a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">Multi-tenancy</a>.</li>
<li><strong>Reverse proxy and Blazor Server:</strong> enable WebSocket/SignalR forwarding, and sticky sessions where your hosting
stack requires them. The circuit connects to <code>/_blazor</code> (or <code>{DashboardPath}/_blazor</code> with a custom
<code>DashboardPath</code>).</li>
<li><strong>Split operator experiences:</strong> one dashboard with <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator roles</a> for viewers, operators
and administrators, or a read-only dashboard (<code>ReadOnly = true</code>) beside a write-enabled one.</li>
<li><strong>Operational retention:</strong> the built-in history store is per-process and in-memory, bounded by
<code>ExecutionHistoryOptions</code>, so each cluster node keeps its own. Rows name their node, so a shared
<code>IDashboardHistoryStore</code> gives one page over the whole fleet. Use external retention or reporting for long-term
analytics.</li>
</ul>
<h3 id="what-authorization-does-not-narrow">What authorization does not narrow</h3>
<p>Both limits match the <a href="#/quartz-4.x/packages/http-api#production-hardening">HTTP API</a>'s.</p>
<ul>
<li><strong>A visitor who passes is trusted with everything their role allows, and every role reads everything.</strong> The
narrowings are <code>ReadOnly</code> (process-wide), <code>SchedulerAuthorizationPolicy</code> (which schedulers) and
<a href="#/quartz-4.x/packages/dashboard#operator-roles"><code>OperationAuthorizationPolicy</code></a> (which operations). Without the last, a visitor who may write
may trigger, pause, reschedule, unschedule, interrupt, delete and shut down. Any visitor who may view reads every
job's data map and every exception message in the history. Authorize the dashboard as you would a shell on the
machine.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  A data map is not a secret store
Every page that shows a data map shows its values in plain text:</p>
<ul>
<li>Job Detail shows the job's map, and Trigger Detail the trigger's, to any visitor who may view the scheduler.</li>
<li>The <em>Trigger with overrides</em> form and <em>Edit details</em> show the same values pre-filled, to <code>Administer</code> only.</li>
<li>The execution page shows the run's input to any visitor who may view the scheduler, when
<a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input"><code>RecordInput</code></a> is on.</li>
</ul>
<p>Keep secrets in <code>IConfiguration</code>, a key vault or the container, and put a <em>name</em> in the map if a job needs to
find one.</p>
</blockquote>
<ul>
<li><strong>There is no rate limiting.</strong> ASP.NET Core's rate limiter middleware applies as to any endpoint; Quartz
configures none.</li>
</ul>
<h2 id="integrating-with-an-existing-blazor-server-app">Integrating with an existing Blazor Server app</h2>
<p>If the host already uses Blazor Server (<code>MapRazorComponents&lt;App&gt;().AddInteractiveServerRenderMode()</code>), use the
<code>MapQuartzDashboard</code> overload that takes its <code>RazorComponentsEndpointConventionBuilder</code>. This avoids a second
<code>/_blazor</code> SignalR endpoint, which would conflict.</p>
<pre data-lang="csharp"><code>builder.Services.AddRazorComponents().AddInteractiveServerComponents();
builder.Services.AddQuartzDashboard();</code></pre>
<p><code>AddQuartzDashboard</code> registers Blazor Server only if the application has not, so the application's circuit options,
its <code>AddHubOptions</code> settings and its <code>WebSocketOptions.KeepAliveInterval</code> stand, whichever of the two calls comes first.</p>
<pre data-lang="csharp"><code>app.UseAntiforgery();

RazorComponentsEndpointConventionBuilder blazor = app.MapRazorComponents&lt;App&gt;()
    .AddInteractiveServerRenderMode();

app.MapQuartzHttpApi().RequireAuthorization();
app.MapQuartzDashboard(blazor).RequireAuthorization();</code></pre>
<p><code>AddAdditionalAssemblies</code> registers the dashboard's pages into the host's endpoints. A dashboard page loads the
dashboard's script itself the first time it needs it, so <code>App.razor</code> needs no <code>&lt;script&gt;</code> tag, and the host's own pages
never load it. The dashboard's document and layout are not used: the pages render in the application's own, without
the dashboard's stylesheet, sidebar and header. So the <em>Back to …</em> link and the <em>Served by</em> foot are not drawn; see
<a href="#/quartz-4.x/packages/dashboard#what-integrated-hosting-changes">What integrated hosting changes</a>.</p>
<p>The host's interactive router needs the dashboard's assembly too. Add it to <code>AdditionalAssemblies</code> of the <code>&lt;Router&gt;</code>
in <code>Routes.razor</code>:</p>
<pre data-lang="razor"><code>&lt;Router AppAssembly="typeof(App).Assembly"
        AdditionalAssemblies="new[] { typeof(Quartz.Dashboard.Components.QuartzDashboardApp).Assembly }"&gt;
    ...
&lt;/Router&gt;</code></pre>
<p>Without it, the dashboard renders on the first request, then the app's not-found page replaces it once the circuit
starts.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Do <strong>not</strong> call the parameterless <code>MapQuartzDashboard()</code> beside your own <code>MapRazorComponents</code>: that registers two
<code>/_blazor</code> endpoints and the dashboard's interactive pages fail.</p>
</blockquote>
<h3 id="what-integrated-hosting-changes">What integrated hosting changes</h3>
<p>Everything else on this page applies to both modes.</p>
<table>
<thead>
<tr>
<th></th>
<th>Standalone (<code>MapQuartzDashboard()</code>)</th>
<th>Integrated (<code>MapQuartzDashboard(blazor)</code>)</th>
</tr>
</thead>
<tbody><tr>
<td><code>DashboardPath</code></td>
<td>Honoured; the dashboard is self-contained under it</td>
<td><strong>Rejected</strong>: routes fixed at <code>/quartz</code>; a custom path fails startup</td>
</tr>
<tr>
<td>Blazor circuit and framework assets</td>
<td>Dashboard-owned endpoints with the dashboard's authorization metadata</td>
<td>The host's: a fail-closed <code>FallbackPolicy</code> governs them; <code>AllowAnonymous</code> on static assets is your call</td>
</tr>
<tr>
<td>The <em>not authorized</em> frame</td>
<td>Drawn</td>
<td><strong>Not drawn</strong>; see <a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">One scheduler at a time</a></td>
</tr>
<tr>
<td>The sidebar's <em>Back to …</em> link and <em>Served by</em> foot</td>
<td>Drawn, the link with <code>ApplicationPath</code></td>
<td><strong>Not drawn</strong>: the application's layout is the frame. <code>ApplicationName</code> still ends the tab titles, and the pages still say which process or node they show</td>
</tr>
</tbody></table>
<p>In both modes, every scheduler listing and hub subscription is filtered by <code>SchedulerAuthorizationPolicy</code>, so the
dashboard never offers a refused scheduler. The gap is only an application routing a visitor to one by its own
means.</p>
<h2 id="api-only-projects-no-razor-files">API-only projects (no .razor files)</h2>
<p>A host project with no <code>.razor</code> files of its own (a pure API project, say) must add:</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;RequiresAspNetWebAssets&gt;true&lt;/RequiresAspNetWebAssets&gt;
&lt;/PropertyGroup&gt;</code></pre>
<p>This makes the SDK include the Blazor framework scripts (<code>_framework/blazor.web.js</code>, <code>blazor.server.js</code>) in the
app's static web assets. Without it, <code>/_framework/blazor.web.js</code> returns HTTP 404: as of .NET 10 these files are
static web assets, no longer embedded in the ASP.NET Core assemblies.</p>
<h3 id="the-third-symptom-an-empty-200">The third symptom: an empty <code>200</code></h3>
<p>A missing <code>MapStaticAssets()</code> or <code>RequiresAspNetWebAssets</code> shows as <strong>404</strong>. A third failure looks like success:
<strong>every static asset answers <code>200</code> with <code>Content-Length: 0</code>.</strong></p>
<pre data-lang="text"><code>/_framework/blazor.web.js       200   0 bytes
/_framework/blazor.server.js    200   0 bytes
/YourApp.styles.css             200   0 bytes</code></pre>
<p>The pages return <code>200</code> and prerender, but never become interactive: the circuit has no script. The only clue is a
startup warning:</p>
<pre data-lang="text"><code>warn: Microsoft.AspNetCore.Hosting.Diagnostics[15]
      The WebRootPath was not found: ...\\wwwroot. Static files may be unavailable.</code></pre>
<p>Cause (ASP.NET Core, not Quartz): the static web assets manifest is resolved for an <strong>unpublished build only in
the <code>Development</code> environment</strong>. The same build with no <code>ASPNETCORE_ENVIRONMENT</code> (so Production) has the
endpoints, resolving to nothing. Either fix works:</p>
<ul>
<li>run in <code>Development</code> (<code>dotnet run</code> with the project's launch profile normally does);</li>
<li><code>dotnet publish</code> and run the published output, as a deployment does.</li>
</ul>
<p>In practice it is a local trap: an unpublished build started with <code>dotnet run --no-launch-profile</code>, or from a
shell without <code>ASPNETCORE_ENVIRONMENT</code>.</p>
<h2 id="current-limitations">Current limitations</h2>
<ul>
<li><strong>One HTTP target is one process</strong>: one registration is one address; see
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">Fronting a scheduler in another process over HTTP</a>. A
fleet is fronted as one by giving each process a <code>Target</code>, and nodes on one clustered store are shown as
<a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">one cluster</a>; per-target credentials are the targets' own <code>HttpClient</code>s.
For a cluster behind a load balancer, use <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">a store-attached target</a>. A process that
dials out to the dashboard instead of being dialed is <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">an agent</a>.</li>
<li><strong>A dashboard that accepts agents runs as one instance</strong>: the hub keeps its registrations in the process that
accepted them, so a dashboard scaled out behind a load balancer shows each agent on the instance it dialled.</li>
<li><strong>Cluster failover is per detection round</strong>: the member the store-backed calls go to is re-elected every
<code>ClusterDetectionInterval</code>, and a member that dies between rounds answers with its error until then.</li>
<li><strong>A store-attached target cannot do anything node-local</strong>, and its liveness is inferred; see
<a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">What a window can and cannot do</a>.</li>
<li><strong>A running firing's log is read only from the node running it</strong>: through the target fronting that node, never a
window, and only from a scheduler that calls <code>UseExecutionLogCapture()</code>. See
<a href="#/quartz-4.x/packages/dashboard#following-a-running-firing-s-log">Following a running firing's log</a>.</li>
<li><strong>Neither Live Logs nor the Action Log is the record.</strong> Live Logs keeps a hundred events from page open; the
Action Log keeps 250 from this process's dashboard. Neither survives a restart or is lossless; use
<a href="#/quartz-4.x/packages/opentelemetry-integration">metrics</a> for anything you need to go back to. The <code>ILogger</code> copy of Action Log
entries does survive. For a durable record of every change, register an <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">auditor</a>.</li>
<li><strong>The Timeline reads at most 500 runs, and its name filter at most 500 triggers.</strong> A window with more runs
shows the latest 500 and says so. The name filter's trigger-name matches stop at 500, so some may be
missing; its job-name matches are not capped. See <a href="#/quartz-4.x/packages/dashboard#timeline">Timeline</a>.</li>
<li><strong>The Agenda lists at most 1,000 fires, over a window of at most 7 days and at most 10,000 due triggers</strong>, and
says where a cap cuts it. It lists the schedules' times: misfire handling, blocking, execution-group limits,
standby and which node fires are not simulated. See <a href="#/quartz-4.x/packages/dashboard#agenda">Agenda</a>.</li>
<li><strong>History is in-memory and per-process by default</strong>, so a dashboard attached to a cluster shows an empty
History page. On a persistent store,
<a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database"><code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code></a>
makes every node write to <code>QRTZ_EXECUTION_HISTORY</code> and <code>QRTZ_MISFIRE_HISTORY</code>. A scheduler on the in-memory job
store has no database for history; see <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">Execution history and misfires</a>.</li>
<li><strong>Read-only is one setting per process.</strong> What each visitor may do is their <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator role</a>,
and which schedulers they see is <a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">One scheduler at a time</a>. "acme may look, globex
may act" needs an <code>OperationAuthorizationPolicy</code> handler of your own, which reads both the scheduler and the
operation from <code>SchedulerResource</code>.</li>
<li><strong>The misfire tile and Cluster page show what the store can answer</strong>: a dash for no misfire feed, one node for a
store with no check-in state. Neither is a count of zero.</li>
<li><strong>Typed editors are narrow</strong>: job-data overrides, from 4.3 a trigger's details and, from 4.9, triggers of the
five built-in kinds for a stored job and calendars of the six built-in types. A job is never created from the UI,
a trigger of a type of your own is not rescheduled, and a calendar's base calendars are kept rather than edited.</li>
<li><strong>It is a scheduler console, not a workflow tool.</strong> Job dependencies, DAGs and business-process visualisation
are outside what Quartz models.</li>
</ul>
`
})
