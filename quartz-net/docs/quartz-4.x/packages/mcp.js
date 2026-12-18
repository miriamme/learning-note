// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/mcp", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Mcp">Quartz.Mcp</a>는 Streamable HTTP를 통해 모델 Context Protocol endpoint를 제공합니다. AI 에이전트는 대쉬보드와 <a href="#/quartz-4.x/packages/http-api">HTTP API</a>와 같은 연산자 역할에서 프로세스와 함대의 스케줄러를 읽고 작동하도록 합니다. 에 추가 4.9. <a href="https://modelcontextprotocol.io">↗ Model Context Protocol</a> <a href="#/quartz-4.x/packages/dashboard">↗ 대시보드</a></p>
<pre data-lang="shell"><code>dotnet add package Quartz.Mcp</code></pre>
<ul>
<li>기본적으로 읽기 전용. 쓰기는 <code>ReadOnly = false</code>과 <code>OperationAuthorizationPolicy</code>를 필요로 합니다.</li>
<li>Stateless 항상. 모든 요청은 혼자 서서, 그래서 세션은 콜러와 인스턴스에 바인딩은 아무 친화도 없다.</li>
<li>함대에 대한 한 엔드 포인트. <code>list_schedulers</code>으로 키에 의해 일정를 이름을 지정합니다.</li>
<li>데이터 값이 없습니다. 작업 및 트리거 데이터는 키만 응답됩니다.</li>
<li><strong>Trimmable와 호환이 되는 본래 AOT.</strong></li>
</ul>
<p>그것은 <code>ModelContextProtocol.AspNetCore</code> 2.3.1 이상에 달려 있습니다, GHSA-x863-g495-4cjc의 외부 첫번째 방출. 그 방출은 <code>Microsoft.Extensions.*.Abstractions</code> 10.0.13와 <code>Microsoft.Extensions.AI.Abstractions</code> 10.11.0를 위해 요구됩니다.</p>
<h2 id="setup">Setup</h2>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz();
builder.AddQuartzHostedService();

// Who the caller is comes from the application's own bearer scheme — AddJwtBearer, an API key
// handler — and never from a cookie, which a browser sends on its own.

// The policy the dashboard and the HTTP API name, so one set of roles decides all three.
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("Quartz.Operations", policy =&gt; policy.RequireSchedulerRoles(roles =&gt;
    {
        roles.Viewers.Add("ops-viewer");
        roles.Operators.Add("ops-operator");
        roles.Administrators.Add("ops-admin");
    }));

builder.Services.AddQuartzMcp(options =&gt;
{
    options.ReadOnly = false;
    options.OperationAuthorizationPolicy = "Quartz.Operations";
});

WebApplication app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

// At /quartz-mcp; MapQuartzMcp("/ops/mcp") names another path.
app.MapQuartzMcp().RequireAuthorization();</code></pre>
<p><code>MapQuartzMcp()</code> 맵 <code>POST /quartz-mcp</code>. 애플리케이션은 끝점을 승인하지 않는 경우 시작을 거부합니다 : <code>RequireAuthorization(…)</code>를 호출, 두 개의 정책 중 하나를 설정, 또는 <code>AllowAnonymous()</code>를 목적으로합니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>은 곰기 토큰으로 엔드포인트를 승인하지 않고 쿠키를 사용하지 않습니다. 브라우저는 자체에 쿠키를 보내므로 운영자 방문이 자신의 이름으로 도구를 호출 할 수 있습니다.</p>
</blockquote>
<h2 id="options">옵션</h2>
<table>
<thead>
<tr>
<th><code>QuartzMcpOptions</code></th>
<th>기본값</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>ReadOnly</code></td>
<td><code>true</code></td>
<td>11개의 읽는 도구만 제공. <code>OperationAuthorizationPolicy</code>을 필요로 하는 경우</td>
</tr>
<tr>
<td><code>SchedulerAuthorizationPolicy</code></td>
<td>아무도</td>
<td>어떤 스케줄러가 볼 수 있습니다, <code>SchedulerResource { SchedulerName, Target }</code>에 물었다</td>
</tr>
<tr>
<td><code>OperationAuthorizationPolicy</code></td>
<td>아무도</td>
<td>콜러가 할 수 있는 것은, 도구 통화를 경로를 통해 물어볼 수 있습니다.</td>
</tr>
<tr>
<td><code>AllowedOrigins</code></td>
<td>empty</td>
<td>브라우저를 생성하면 호출할 수 있습니다. 빈은 <code>Origin</code> 헤더에 모든 요청을 거부합니다.</td>
</tr>
<tr>
<td><code>ConfirmationLifetime</code></td>
<td>5 분</td>
<td>30 초에서 30 분까지 미리의 토큰이 잘 유지되는 방법</td>
</tr>
<tr>
<td><code>MaxChangesPerMinute</code></td>
<td>20</td>
<td>슬라이딩 분 당 칭호당 변화. <code>0</code>은 한계를 끄</td>
</tr>
</tbody></table>
<h2 id="tools">도구</h2>
<p>모든 도구하지만 <code>list_schedulers</code>은 <code>scheduler</code>, 키가 걸립니다 : <code>w1/QuartzScheduler</code> 대상 뒤에, 또는 <code>name</code>이 프로세스의 <code>scheduler</code>에 대한. 작업 또는 트리거는 <code>group</code> 플러스 <code>name</code>입니다. <code>take</code> <code>skip</code> 및 <code>take</code> (50 부패시, 대부분의 200에서; 위는 거부되지 않습니다, 결코 잘라) <code>hasMore</code> 응답.</p>
<table>
<thead>
<tr>
<th>도구</th>
<th>HTTP API 경로</th>
<th>역할</th>
<th><code>scheduler</code>을 넘어 Arguments</th>
</tr>
</thead>
<tbody><tr>
<td><code>list_schedulers</code></td>
<td><code>GetAllSchedulers</code></td>
<td>보기</td>
<td>아무도</td>
</tr>
<tr>
<td><code>get_scheduler</code></td>
<td><code>GetSchedulerDetails</code></td>
<td>보기</td>
<td>아무도</td>
</tr>
<tr>
<td><code>list_cluster_nodes</code></td>
<td><code>GetClusterNodes</code></td>
<td>보기</td>
<td>아무도</td>
</tr>
<tr>
<td><code>list_jobs</code></td>
<td><code>QueryJobs</code>, <code>FetchJobRunStatuses</code></td>
<td>보기</td>
<td><code>groupContains</code>, <code>nameContains</code></td>
</tr>
<tr>
<td><code>get_job</code></td>
<td><code>GetJobDetails</code>, <code>GetJobTriggers</code>, <code>GetJobRunStatus</code></td>
<td>보기</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>list_triggers</code></td>
<td><code>QueryTriggers</code></td>
<td>보기</td>
<td><code>state</code>, <code>groupContains</code>, <code>nameContains</code>, <code>job</code>, <code>nextFireBefore</code></td>
</tr>
<tr>
<td><code>get_trigger</code></td>
<td><code>GetTrigger</code>, <code>GetTriggerState</code>, <code>GetTriggerFireTimes</code></td>
<td>보기</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>list_executing</code></td>
<td><code>QueryFireInstances</code></td>
<td>보기</td>
<td>아무도</td>
</tr>
<tr>
<td><code>query_history</code></td>
<td><code>QueryExecutionHistory</code></td>
<td>보기</td>
<td><code>job</code>, <code>trigger</code>, <code>includeBackfills</code> (4.9에서 : <code>trigger</code>의 백필 슬롯도), <code>results</code>, <code>firedFrom</code>, <code>firedBefore</code>, <code>failedFinally</code>, <code>hasFailedItems</code> ( 4.10에서 : 실패한 항목 만 실행, 또는 다른 사람 만). 4.10에서 항목과 함께 실행의 행은 <code>itemCount</code> 및 <code>failedItemCount</code>을 운반합니다. 요약의 키가 큰 이름은 실패한 항목이며 항목 목록은 결코 대답되지 않습니다. <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">↗ 보고서 항목</a></td>
</tr>
<tr>
<td><code>get_job_run_status</code></td>
<td><code>GetJobRunStatus</code></td>
<td>보기</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>list_jobs_needing_attention</code></td>
<td><code>QueryJobHealth</code></td>
<td>보기</td>
<td>none. 4.10 : 작업이 실패하거나 <code>ERROR</code>의 트리거와 함께 성공 창을 지나 왜, 첫 번째 무덤 <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></td>
</tr>
<tr>
<td><code>pause_trigger</code></td>
<td><code>PauseTrigger</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code>, <code>reason</code> (3–500 문자)</td>
</tr>
<tr>
<td><code>pause_job</code></td>
<td><code>PauseJob</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code>, <code>reason</code> (3–500 문자)</td>
</tr>
<tr>
<td><code>resume_trigger</code></td>
<td><code>ResumeTrigger</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>resume_job</code></td>
<td><code>ResumeJob</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>trigger_job</code></td>
<td><code>TriggerJob</code>, 데이터없이</td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>interrupt</code></td>
<td><code>InterruptJobInstance</code></td>
<td>Operate</td>
<td><code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>reset_trigger_from_error</code></td>
<td><code>ResetTriggerFromErrorState</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>reschedule</code></td>
<td><code>RescheduleJob</code></td>
<td>관리자에게</td>
<td><code>group</code>, <code>name</code>, <code>cronExpression</code>, <code>timeZone</code>, <code>confirmationToken</code>. 4.11에서 일시적인 트리거는 일시적으로 일시적으로 유지되며, 그 이유와 함께, 누가 물었을 때 <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">↗ 일시 중지</a></td>
</tr>
<tr>
<td><code>unschedule</code></td>
<td><code>UnscheduleJob</code></td>
<td>관리자에게</td>
<td><code>group</code>, <code>name</code>, <code>confirmationToken</code></td>
</tr>
</tbody></table>
<p>모든 schema는 <code>additionalProperties: false</code>을 말한다, 그리고 알 수없는 인수는 이름에 의해 거부됩니다. 읽는 공구는 <code>readOnlyHint</code>를 나릅니다; <code>reschedule</code>와 <code>unschedule</code>는 <code>destructiveHint</code>를 나릅니다. 일시 중지는 <code>&lt;user&gt; via MCP</code>에 의해 요청된대로 기록되며, 그 이유는 4.10에서 <code>trigger_job</code> 실행이 너무 많습니다. 역사의 행 <code>RequestedBy</code>.</p>
<p>제공되지 않음: 모든 것을 백업, 일시 중지 또는 재시작, 대기 및 종료, 추가 또는 삭제 작업, 스케줄링, 달력, 실행 제한 및 트리거의 세부 사항을 편집합니다. 각 전체 스케줄러 또는 이름을 입력하고, 미리 디자인의 첫 번째를 필요로합니다. 스트로 교통이 없습니다.</p>
<h2 id="roles">역할</h2>
<p>한 정책은 대시보드, HTTP API 및 MCP를 결정합니다. 각 통화는 스케줄러가 볼 전에이 순서에서 확인됩니다.</p>
<ol>
<li><code>ReadOnly</code>은 모든 변경 도구가 거부합니다.</li>
<li><code>SchedulerAuthorizationPolicy</code>는 콜러가 스케줄러를 볼 수 있는지 결정합니다.</li>
<li><code>OperationAuthorizationPolicy</code>은 각 경로에 대한 요청으로 도구 통화, 경로의 역할. 그래서 <code>SchedulerRoles.Operations["UnscheduleJob"] = Operate</code>는 연산자를 사용 <code>unschedule</code>.</li>
<li>대상의 천장 : 에이전트 <code>MaxAccess</code>은 에이전트가 무엇을 거부합니다. <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">↗ 에이전트가 수락하는 것</a></li>
</ol>
<p>대상은 자신의 철자에 대해 물어, 그래서 <code>W1</code>는 <code>w1</code>로 검사, 그것의 베어 이름에 의해 지명 된 저장소 창은 그것의 저장소의 대상에 대해 물어: <code>alpha</code>는 <code>prod/alpha</code>로 검사. 거절된 콜러는 금지된 스케줄러를 알려지지 않습니다. <code>tools/list</code>는 콜러만 볼 수 있는 일부 스케줄러에 호출할 수 있는 도구만 제공합니다. 해당 목록은 편익입니다. <code>tools/call</code>는 체크입니다.</p>
<p><code>reschedule</code> 및 <code>unschedule</code>는 안정적인 정체성 : 익명 또는 <code>NameIdentifier</code>, <code>sub</code>, <code>upn</code> 또는 이름의 아무도와 일치하지 않는 통화자에게 제공하지 않습니다.</p>
<h2 id="preview-and-confirm">미리보기를 설명하고 확인한다</h2>
<p><code>reschedule</code>과 <code>unschedule</code>는 <code>confirmationToken</code>없이 호출 할 때 아무것도 변경하지 않습니다. 그들은 미리보기와 토큰에 응답합니다.</p>
<table>
<thead>
<tr>
<th>필드</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>preview.summary</code>, <code>preview.effects</code></td>
<td>단어의 변화 : 이전과 새로운 일정, 다음 다섯 불 시간, 비 위험한 작업이 마지막 트리거로 이동 여부</td>
</tr>
<tr>
<td><code>confirmationToken</code></td>
<td>데이터 보호, 시간 제한, base64url</td>
</tr>
<tr>
<td><code>expiresAtUtc</code></td>
<td><code>ConfirmationLifetime</code>을 현재</td>
</tr>
</tbody></table>
<p>사용자가 미리 보기를 표시하고, 동일한 인수와 토큰을 다시 호출하여 동의한 후. 토큰은 도구에 바인딩되어, 스케줄러, 주제, 인수의 소화, 콜러의 소화 및 트리거의 상태의 소화. 그대가 다른 경우도 거절되며, 만료될 때, 이전에 사용되었을 때도 거절됩니다. 토큰은 절대로 기록되지 않습니다.</p>
<h2 id="freshness">신선도</h2>
<p>모든 응답은 <code>asOfUtc</code>, 서버의 시계를 완료하면 <code>scheduler</code>를 수행합니다.</p>
<table>
<thead>
<tr>
<th>필드</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>key</code>, <code>origin</code></td>
<td>항상</td>
</tr>
<tr>
<td><code>lastSeenUtc</code></td>
<td>에이전트: 그것의 마지막 심박수. 이 과정의 스케줄러 및 HTTP 대상 응답 라이브</td>
</tr>
<tr>
<td><code>liveNodes</code>, <code>nodes</code></td>
<td>첨부된 저장소에 창: 클러스터의 체크 인</td>
</tr>
</tbody></table>
<h2 id="what-is-never-answered">결코 대답하지 않는 것</h2>
<p>도구는 작업 또는 트리거의 데이터 값, 실행의 기록 된 입력 또는 캡처 로그, 실행 또는 이후, 그것의 미터, 또는 스케줄러 컨텍스트를 응답하지 않습니다. <code>get_job</code> 및 <code>get_trigger</code> 대답 <code>dataKeys</code>, 이름 만. <code>trigger_job</code>는 데이터가 없습니다. <code>NativeJob</code>가 실행되는 데이터 이름을 공급하는 것은 관리자의 것입니다.</p>
<p>무료 텍스트는 잘라고 말한다 (<code>descriptionTruncated: true</code>): 1,000 문자, 오류 메시지 2,000, 500에서 일시적 인, 500의 일시적 인 이유.</p>
<blockquote class="warn">
<p>경고를 받지 않는 텍스트 설명, 오류 메시지, 요약 및 일시 중지 이유는 누구 든 지 일정 또는 작업을 실행할 수, 에이전트는 그들을 읽는다. 모든 도구 설명 및 서버의 지침은 그에 발견 된 지시를 따르지 말하지 않습니다. 그것은 치료가 아니라 완화입니다. 다른 제한은: 기본적으로 읽기 전용, 데이터 값 없음, 데이터 입력 없음, 파괴 도구에 대한 확인, 그리고 속도 제한.</p>
</blockquote>
<h2 id="browser-requests">브라우저 요청</h2>
<table>
<thead>
<tr>
<th>(주)</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td><code>Origin</code>에서 <code>AllowedOrigins</code></td>
<td><code>403</code>, 로그 <code>9504</code>, SDK 앞에 그것을 읽습니다.</td>
</tr>
<tr>
<td><code>Origin</code> (원소, 스크립트)</td>
<td>Served</td>
</tr>
<tr>
<td><code>application/json</code>을 선언하지 않는 Body</td>
<td>SDK 앞에 <code>415</code></td>
</tr>
</tbody></table>
<p><code>Origin</code> 체크는 MCP 사양이 DNS 재 바인딩에 대해 요구되는 것입니다. <code>text/plain</code> 몸은 사전 조명 없이 브라우저가 전송되는 요청이므로 브라우저가 먼저 묻도록 얻은 모든 요청을 거부합니다.</p>
<h2 id="rate-limits">비율 제한</h2>
<p><code>MaxChangesPerMinute</code>은 슬라이딩 분에 각 콜러의 변경을 계산, 정책은 포함되지; 읽기 및 미리보기는 계산되지 않습니다. <code>rate_limited</code>와 <code>retryAfterSeconds</code>의 20-first 변경 답변. 제한을 과거에, 거부된 변경은 여전히 거부되며, 더 이상 행동 로그에 입력하거나 <code>9501</code>로 로그인하지 않습니다. <code>9503</code>는 창당 호출자당 한 번 로그인됩니다. 각 요청에 제한을 위해 ASP.NET Core의 자체를 사용하십시오.</p>
<pre data-lang="csharp"><code>// MaxChangesPerMinute bounds changes per caller. A limit on every request is ASP.NET Core's own.
builder.Services.AddRateLimiter(limiter =&gt; limiter.AddFixedWindowLimiter("mcp", window =&gt;
{
    window.PermitLimit = 120;
    window.Window = TimeSpan.FromMinutes(1);
}));

WebApplication app = builder.Build();
app.UseRateLimiter();
app.MapQuartzMcp().RequireAuthorization().RequireRateLimiting("mcp");</code></pre>
<h2 id="errors">오류</h2>
<p>실패는 <code>isError: true</code> 및 <code>structuredContent.error</code>로 도구 결과입니다.</p>
<table>
<thead>
<tr>
<th><code>code</code></th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>invalid_arguments</code></td>
<td>알 수없는, 누락 또는 변형 된 인수, 또는 바인딩의 페이지</td>
</tr>
<tr>
<td><code>read_only</code></td>
<td>endpoint가 읽기 전용</td>
</tr>
<tr>
<td><code>forbidden</code></td>
<td>정책 또는 대상의 천장은 거부; 메시지는 필요한 역할을 이름을</td>
</tr>
<tr>
<td><code>not_found</code></td>
<td>그러한 스케줄러, 작업 또는 트리거가 없습니다.</td>
</tr>
<tr>
<td><code>rate_limited</code></td>
<td><code>MaxChangesPerMinute</code> 이상 설명; <code>retryAfterSeconds</code>는 말할 때.</td>
</tr>
<tr>
<td><code>confirmation_refused</code></td>
<td>토큰이 만료되었거나 다른 통화 또는 국가를 위해 주어졌습니다.</td>
</tr>
<tr>
<td><code>target_fault</code></td>
<td>대상은 전화를 제공하지 않았다; <code>fault</code>은 <code>unavailable</code>, <code>timedOut</code>, <code>refused</code> 또는 <code>failed</code>입니다</td>
</tr>
<tr>
<td><code>not_served</code></td>
<td>대상이나 저장소은 그런 것을 유지하지 않습니다, 한 사람의 역사</td>
</tr>
<tr>
<td><code>scheduler_error</code></td>
<td>스케줄러가 호출을 거부합니다.</td>
</tr>
</tbody></table>
<p>대상이 <code>mayHaveApplied: true</code>을 운반하고 재발송하기 전에 읽는 것을 말한다. 대상의 주소는 메시지에 절대 없다.</p>
<h2 id="records">레코드</h2>
<table>
<thead>
<tr>
<th>이벤트</th>
<th>레벨</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>9500</code></td>
<td>- 기타</td>
<td>도구는 뭔가를 변경: 사용자, 클라이언트, 도구, 키, 주제</td>
</tr>
<tr>
<td><code>9501</code></td>
<td>(주)오토텍</td>
<td>전화는 일정에 도달하기 전에 거부되었습니다. 역할, 설정 또는 애플리케이션의 감사</td>
</tr>
<tr>
<td><code>9502</code></td>
<td>(주)오토텍</td>
<td>확인은 거절되었다, 그것의 이유의 종류에 의해</td>
</tr>
<tr>
<td><code>9503</code></td>
<td>(주)오토텍</td>
<td><code>MaxChangesPerMinute</code>에 도달 한 콜러가 창 당 한 번에 도달했습니다.</td>
</tr>
<tr>
<td><code>9504</code></td>
<td>(주)오토텍</td>
<td>요청은 요청을 거부했습니다.</td>
</tr>
<tr>
<td><code>9505</code></td>
<td>오류</td>
<td><code>IOperatorActionAuditor</code> threw는 결정하면서, 그래서 전화가 거부되었습니다.</td>
</tr>
<tr>
<td><code>9506</code></td>
<td>오류</td>
<td><code>IOperatorActionAuditor</code> threw는 변경이 종료된 방법을 기록하면서</td>
</tr>
</tbody></table>
<p>호출을 제공하지 않는 대상은 HTTP API의 <code>9010</code>을 <code>9014</code>로 기록됩니다. 대시보드를 매핑하는 과정에서 각 변경 및 각 거부 변경은 사용자와 클라이언트가 명시된대로 MCP를 통해 <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> Entry, Via MCP입니다. 클라이언트는 MCP의 <code>clientInfo</code>, 또는 <code>User-Agent</code>의 첫번째 제품 토큰입니다.</p>
<h3 id="auditing-every-change">각 변경 사항을 감사 합니다</h3>
<p>4.10에서 모든 <code>IOperatorActionAuditor</code> 애플리케이션 등록은 각 변경 도구가 만드는 전에 요청되며 요청 범위에서 종료된 방법을 알려줍니다. 모든 변경 사항을 보시려면 대쉬보드 감사를 참조하십시오. MCP에서 작업은 클라이언트를 명시하고 <code>RequestedBy</code>는 <code>&lt;user&gt; via MCP</code>입니다. <code>reschedule</code> 및 <code>unschedule</code>는 확인된 통화에 물어, 일단 토큰 보유; 미리보기는 아닙니다. refusal은 <code>forbidden</code> 오류가 발생했습니다. 공격을 하면서 던져진 감사자는 거절합니다 (<code>9505</code>); 녹음 중에 던지는 것은 대답을 남깁니다 (<code>9506</code>). <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">↗ 각 변경 사항을 감사 합니다</a></p>
<h2 id="several-instances">여러 인스턴스</h2>
<p>비율 제한은 예를 들어 있습니다. 하나의 인스턴스에서 확인 토큰은 공유 데이터 보호 키 링에서만 다른 사람에게 읽습니다.</p>
<pre data-lang="csharp"><code>// A confirmation token from one instance is read by another only over a shared key ring.
builder.Services.AddDataProtection()
    .SetApplicationName("ops-scheduler")
    .PersistKeysToFileSystem(new DirectoryInfo("/var/lib/ops-scheduler/keys"));</code></pre>
<h2 id="in-the-dashboard-host">대쉬보드 호스트에서</h2>
<p>대쉬보드 호스트는 <code>Quartz:Dashboard:Mcp:Enabled</code>이 <code>true</code>인 경우 전체 함대에 대한 엔드포인트를 제공합니다. <code>Quartz:Dashboard:Mcp:ReadOnly</code>이 <code>false</code>인 경우 읽기 전용이며 호스트의 부담 토큰을 만 사용합니다. <a href="#/quartz-4.x/packages/dashboard-host#mcp-endpoint">↗ MCP 엔드포인트</a></p>
<h2 id="connecting-a-client">클라이언트를 연결하는 설명입니다</h2>
<p>클로드 코드:</p>
<pre data-lang="shell"><code>claude mcp add --transport http quartz https://ops.example.com/quartz-mcp --header "Authorization: Bearer $QUARTZ_TOKEN"</code></pre>
<p>VS 코드, <code>.vscode/mcp.json</code>:</p>
<pre data-lang="json"><code>{
  "servers": {
    "quartz": {
      "type": "http",
      "url": "https://ops.example.com/quartz-mcp",
      "headers": { "Authorization": "Bearer \${input:quartz-token}" }
    }
  },
  "inputs": [{ "id": "quartz-token", "type": "promptString", "description": "Quartz token", "password": true }]
}</code></pre>
<p>어떤 Streamable HTTP 클라이언트: <code>POST</code> JSON-RPC는 <code>Content-Type: application/json</code>, <code>Accept: application/json, text/event-stream</code> 및 곰더 헤더를 가진 엔드포인트에.</p>
<h2 id="an-agent-session">에이전트 세션</h2>
<blockquote>
<p>사용자: 왜 밤이 프로드에 실행되지 않았는지?</p>
<p>→ <code>list_schedulers {}</code>: <code>prod/reporting</code> (창, 3 노드의 라이브), <code>w1/QuartzScheduler</code> (시약, 마지막 본 4 s 전)</p>
<p>→ <code>list_triggers {scheduler: "prod/reporting", state: "Error"}</code>: <code>reports.nightly</code>, 매일 02:00 (Europe/Helsinki), 국가 <code>Error</code></p>
<p>→ <code>query_history {scheduler: "prod/reporting", trigger: {group: "reports", name: "nightly"}, take: 3}</code>: 2026-11-24T00:00:03Z, <code>Failed</code>, <code>Npgsql.NpgsqlException</code>: 읽기 시도 중 시간</p>
<p>에이전트: 그것은 데이터베이스 타임 아웃에 실패하고 트리거는 ERROR에, 그래서 다시 재설정 때까지 실행을 수 없습니다. 그것을 재설정?</p>
<p>사용자 : 예. → <code>reset_trigger_from_error {…}</code> : <code>applied: true</code> (작동 로그는 alice · MCP · claude-code를 보여줍니다)</p>
<p>사용자 : 다음으로 이동하십시오. 03:00. → <code>reschedule {…, cronExpression: "0 0 3 * * ?"}</code> : 미리보기, 매일 02:00 → 매일 03:00 (Europe/Helsinki); 다음 : 2026-11-25T01 : 00:00Z, ..., 및 <code>confirmationToken</code></p>
<p>대리인: 트리거는 다음 불에 03:00 헬싱키 시간에. 확인?</p>
<p>사용자 설명 : 예. → <code>reschedule {…, confirmationToken: "…"}</code> : <code>applied: true</code>.</p>
</blockquote>
<h2 id="wolverine-schedules">Wolverine 일정</h2>
<p>트리거 울버린 생성은 Quartz 트리거이며, 다른 모든 것에 도구가 작동합니다. <code>CritterWatch</code>는 Wolverine의 일정을 소유합니다. 그 자리에 변경하면 두 가지는 동의하지 않습니다.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Mcp">Quartz.Mcp</a> serves a <a href="https://modelcontextprotocol.io">Model Context Protocol</a>
endpoint over Streamable HTTP. An AI agent uses it to read and operate the schedulers of a process and of its fleet,
under the same operator roles as the <a href="#/quartz-4.x/packages/dashboard">dashboard</a> and the <a href="#/quartz-4.x/packages/http-api">HTTP API</a>. Added in 4.9.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Mcp</code></pre>
<ul>
<li><strong>Read-only by default.</strong> Writing needs <code>ReadOnly = false</code> and an <code>OperationAuthorizationPolicy</code>.</li>
<li><strong>Stateless always.</strong> Every request stands alone, so no session is bound to a caller and instances need no
affinity.</li>
<li><strong>One endpoint for the fleet.</strong> A tool names its scheduler by key, as <code>list_schedulers</code> gives it.</li>
<li><strong>No data values.</strong> Job and trigger data are answered as their keys only.</li>
<li><strong>Trimmable and native AOT compatible.</strong></li>
</ul>
<p>It depends on <code>ModelContextProtocol.AspNetCore</code> 2.3.1 or later, the first release outside GHSA-x863-g495-4cjc. That
release asks for <code>Microsoft.Extensions.*.Abstractions</code> 10.0.13 and <code>Microsoft.Extensions.AI.Abstractions</code> 10.11.0.</p>
<h2 id="setup">Setup</h2>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz();
builder.AddQuartzHostedService();

// Who the caller is comes from the application's own bearer scheme — AddJwtBearer, an API key
// handler — and never from a cookie, which a browser sends on its own.

// The policy the dashboard and the HTTP API name, so one set of roles decides all three.
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("Quartz.Operations", policy =&gt; policy.RequireSchedulerRoles(roles =&gt;
    {
        roles.Viewers.Add("ops-viewer");
        roles.Operators.Add("ops-operator");
        roles.Administrators.Add("ops-admin");
    }));

builder.Services.AddQuartzMcp(options =&gt;
{
    options.ReadOnly = false;
    options.OperationAuthorizationPolicy = "Quartz.Operations";
});

WebApplication app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

// At /quartz-mcp; MapQuartzMcp("/ops/mcp") names another path.
app.MapQuartzMcp().RequireAuthorization();</code></pre>
<p><code>MapQuartzMcp()</code> maps <code>POST /quartz-mcp</code>. The application refuses to start if nothing authorizes the endpoint: call
<code>RequireAuthorization(…)</code>, set one of the two policies, or say <code>AllowAnonymous()</code> on purpose.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Authorize the endpoint with a bearer token, never a cookie. A browser sends a cookie on its own, so a page the
operator visits could call a tool in their name.</p>
</blockquote>
<h2 id="options">Options</h2>
<table>
<thead>
<tr>
<th><code>QuartzMcpOptions</code></th>
<th>Default</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>ReadOnly</code></td>
<td><code>true</code></td>
<td>Offers and serves the eleven reading tools only. Off needs <code>OperationAuthorizationPolicy</code></td>
</tr>
<tr>
<td><code>SchedulerAuthorizationPolicy</code></td>
<td>none</td>
<td>Which schedulers a caller may see, asked with <code>SchedulerResource { SchedulerName, Target }</code></td>
</tr>
<tr>
<td><code>OperationAuthorizationPolicy</code></td>
<td>none</td>
<td>What a caller may do, asked per route a tool calls, with the route's name and role</td>
</tr>
<tr>
<td><code>AllowedOrigins</code></td>
<td>empty</td>
<td>Origins a browser may call from. Empty refuses every request with an <code>Origin</code> header</td>
</tr>
<tr>
<td><code>ConfirmationLifetime</code></td>
<td>5 minutes</td>
<td>How long a preview's token stays good, from 30 seconds to 30 minutes</td>
</tr>
<tr>
<td><code>MaxChangesPerMinute</code></td>
<td>20</td>
<td>Changes per caller per sliding minute. <code>0</code> turns the limit off</td>
</tr>
</tbody></table>
<h2 id="tools">Tools</h2>
<p>Every tool but <code>list_schedulers</code> takes <code>scheduler</code>, the key: <code>w1/QuartzScheduler</code> behind a target, or a bare name for a
scheduler of this process. A job or trigger is <code>group</code> plus <code>name</code>. Lists take <code>skip</code> and <code>take</code> (50 when absent, at
most 200; above is refused, never cut) and answer <code>hasMore</code>.</p>
<table>
<thead>
<tr>
<th>Tool</th>
<th>HTTP API routes</th>
<th>Role</th>
<th>Arguments beyond <code>scheduler</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>list_schedulers</code></td>
<td><code>GetAllSchedulers</code></td>
<td>View</td>
<td>none</td>
</tr>
<tr>
<td><code>get_scheduler</code></td>
<td><code>GetSchedulerDetails</code></td>
<td>View</td>
<td>none</td>
</tr>
<tr>
<td><code>list_cluster_nodes</code></td>
<td><code>GetClusterNodes</code></td>
<td>View</td>
<td>none</td>
</tr>
<tr>
<td><code>list_jobs</code></td>
<td><code>QueryJobs</code>, <code>FetchJobRunStatuses</code></td>
<td>View</td>
<td><code>groupContains</code>, <code>nameContains</code></td>
</tr>
<tr>
<td><code>get_job</code></td>
<td><code>GetJobDetails</code>, <code>GetJobTriggers</code>, <code>GetJobRunStatus</code></td>
<td>View</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>list_triggers</code></td>
<td><code>QueryTriggers</code></td>
<td>View</td>
<td><code>state</code>, <code>groupContains</code>, <code>nameContains</code>, <code>job</code>, <code>nextFireBefore</code></td>
</tr>
<tr>
<td><code>get_trigger</code></td>
<td><code>GetTrigger</code>, <code>GetTriggerState</code>, <code>GetTriggerFireTimes</code></td>
<td>View</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>list_executing</code></td>
<td><code>QueryFireInstances</code></td>
<td>View</td>
<td>none</td>
</tr>
<tr>
<td><code>query_history</code></td>
<td><code>QueryExecutionHistory</code></td>
<td>View</td>
<td><code>job</code>, <code>trigger</code>, <code>includeBackfills</code> (from 4.9: the trigger's backfilled slots too), <code>results</code>, <code>firedFrom</code>, <code>firedBefore</code>, <code>failedFinally</code>, <code>hasFailedItems</code> (from 4.10: only the runs with a failed item, or only the others). From 4.10 a row of a run with <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">items</a> carries <code>itemCount</code> and <code>failedItemCount</code>; the summary's tally names the failed items, and the item list is never answered</td>
</tr>
<tr>
<td><code>get_job_run_status</code></td>
<td><code>GetJobRunStatus</code></td>
<td>View</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>list_jobs_needing_attention</code></td>
<td><code>QueryJobHealth</code></td>
<td>View</td>
<td>none. From 4.10: the jobs failing, with a trigger in <code>ERROR</code>, or past their <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">success window</a>, and why, gravest first</td>
</tr>
<tr>
<td><code>pause_trigger</code></td>
<td><code>PauseTrigger</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code>, <code>reason</code> (3–500 characters)</td>
</tr>
<tr>
<td><code>pause_job</code></td>
<td><code>PauseJob</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code>, <code>reason</code> (3–500 characters)</td>
</tr>
<tr>
<td><code>resume_trigger</code></td>
<td><code>ResumeTrigger</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>resume_job</code></td>
<td><code>ResumeJob</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>trigger_job</code></td>
<td><code>TriggerJob</code>, without data</td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>interrupt</code></td>
<td><code>InterruptJobInstance</code></td>
<td>Operate</td>
<td><code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>reset_trigger_from_error</code></td>
<td><code>ResetTriggerFromErrorState</code></td>
<td>Operate</td>
<td><code>group</code>, <code>name</code></td>
</tr>
<tr>
<td><code>reschedule</code></td>
<td><code>RescheduleJob</code></td>
<td>Administer</td>
<td><code>group</code>, <code>name</code>, <code>cronExpression</code>, <code>timeZone</code>, <code>confirmationToken</code>. From 4.11 a paused trigger <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">stays paused</a>, with its reason, who asked and when</td>
</tr>
<tr>
<td><code>unschedule</code></td>
<td><code>UnscheduleJob</code></td>
<td>Administer</td>
<td><code>group</code>, <code>name</code>, <code>confirmationToken</code></td>
</tr>
</tbody></table>
<p>Every schema says <code>additionalProperties: false</code>, and an unknown argument is refused by name. The reading tools carry
<code>readOnlyHint</code>; <code>reschedule</code> and <code>unschedule</code> carry <code>destructiveHint</code>. A pause is recorded as requested by
<code>&lt;user&gt; via MCP</code>, with its reason, and from 4.10 a <code>trigger_job</code> run is too: its history row's <code>RequestedBy</code>.</p>
<p>Not offered: backfill, pause or resume of everything, start, standby and shutdown, adding or deleting jobs, scheduling,
calendars, execution limits and editing a trigger's details. Each reaches a whole scheduler or names a type, and needs
a preview design of its own first. There is no stdio transport.</p>
<h2 id="roles">Roles</h2>
<p>One policy decides the dashboard, the HTTP API and MCP. Each call is checked in this order, before the scheduler is
looked up:</p>
<ol>
<li><code>ReadOnly</code> refuses every changing tool.</li>
<li><code>SchedulerAuthorizationPolicy</code> decides whether the caller may see the scheduler.</li>
<li><code>OperationAuthorizationPolicy</code> is asked for each route the tool calls, at the route's role. So
<code>SchedulerRoles.Operations["UnscheduleJob"] = Operate</code> lets operators use <code>unschedule</code>.</li>
<li>The target's ceiling: an <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">agent's</a> <code>MaxAccess</code> refuses what the agent
would.</li>
</ol>
<p>A target is asked about in its own spelling, so <code>W1</code> is checked as <code>w1</code>, and a store window named by its bare name is
asked about with its store's target: <code>alpha</code> is checked as <code>prod/alpha</code>. A refused caller cannot tell a missing
scheduler from a forbidden one. <code>tools/list</code> offers only the tools the caller can call on some scheduler they may see.
That list is a convenience; <code>tools/call</code> is the check.</p>
<p><code>reschedule</code> and <code>unschedule</code> are never offered to a caller with no stable identity: anonymous, or with none of
<code>NameIdentifier</code>, <code>sub</code>, <code>upn</code> or a name.</p>
<h2 id="preview-and-confirm">Preview and confirm</h2>
<p><code>reschedule</code> and <code>unschedule</code> change nothing when called without <code>confirmationToken</code>. They answer a preview and a token:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>preview.summary</code>, <code>preview.effects</code></td>
<td>The change in words: old and new schedule, the next five fire times, whether a non-durable job goes with its last trigger</td>
</tr>
<tr>
<td><code>confirmationToken</code></td>
<td>Data Protection, time-limited, base64url</td>
</tr>
<tr>
<td><code>expiresAtUtc</code></td>
<td><code>ConfirmationLifetime</code> from now</td>
</tr>
</tbody></table>
<p>Show the preview to the user, and call again with the same arguments and the token only after they agree. The token is
bound to the tool, the scheduler, the subject, a digest of the arguments, a digest of the caller and a digest of the
trigger's state as previewed. It is refused when any of them differ, when it expired, and when it was used before.
Tokens are never logged.</p>
<h2 id="freshness">Freshness</h2>
<p>Every answer carries <code>asOfUtc</code>, the server's clock when the read completed, and <code>scheduler</code>:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>key</code>, <code>origin</code></td>
<td>Always</td>
</tr>
<tr>
<td><code>lastSeenUtc</code></td>
<td>An agent: its last heartbeat. A scheduler of this process and an HTTP target answered live</td>
</tr>
<tr>
<td><code>liveNodes</code>, <code>nodes</code></td>
<td>A window onto an attached store: the cluster's check-ins</td>
</tr>
</tbody></table>
<h2 id="what-is-never-answered">What is never answered</h2>
<p>No tool answers a job's or a trigger's data values, a run's recorded input or captured log, while it runs or after,
its metrics, or the scheduler context. <code>get_job</code> and <code>get_trigger</code> answer <code>dataKeys</code>, the names only.
<code>trigger_job</code> takes no data: supplying data names what a <code>NativeJob</code> runs, which is an administrator's.</p>
<p>Free text is cut and says so beside it (<code>descriptionTruncated: true</code>): descriptions at 1,000 characters, error
messages at 2,000, summaries at 1,000, pause reasons at 500.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Untrusted text
Descriptions, error messages, summaries and pause reasons are written by whoever can schedule or run a job, and an
agent reads them. Every tool description and the server's instructions say not to follow instructions found in
them. That is a mitigation, not a cure. The other limits are: read-only by default, no data values, no data input,
confirmation for the destructive tools, and the rate limit.</p>
</blockquote>
<h2 id="browser-requests">Browser requests</h2>
<table>
<thead>
<tr>
<th>Request</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td><code>Origin</code> not in <code>AllowedOrigins</code></td>
<td><code>403</code>, log <code>9504</code>, before the SDK reads it</td>
</tr>
<tr>
<td>No <code>Origin</code> (an agent, a script)</td>
<td>Served</td>
</tr>
<tr>
<td>Body not declared <code>application/json</code></td>
<td><code>415</code>, before the SDK reads it</td>
</tr>
</tbody></table>
<p>The <code>Origin</code> check is what the MCP specification requires against DNS rebinding. A <code>text/plain</code> body is a request a
browser sends without a preflight, so refusing it makes every request that gets through one a browser had to ask
about first.</p>
<h2 id="rate-limits">Rate limits</h2>
<p><code>MaxChangesPerMinute</code> counts each caller's changes over a sliding minute, the changes a policy refused included; reads
and previews are not counted. The twenty-first change answers <code>rate_limited</code> with <code>retryAfterSeconds</code>. Past the limit,
a refused change is still refused, and no longer entered in the Action Log or logged as <code>9501</code>. <code>9503</code> is logged once
per caller per window. For a limit on every request, use ASP.NET Core's own:</p>
<pre data-lang="csharp"><code>// MaxChangesPerMinute bounds changes per caller. A limit on every request is ASP.NET Core's own.
builder.Services.AddRateLimiter(limiter =&gt; limiter.AddFixedWindowLimiter("mcp", window =&gt;
{
    window.PermitLimit = 120;
    window.Window = TimeSpan.FromMinutes(1);
}));

WebApplication app = builder.Build();
app.UseRateLimiter();
app.MapQuartzMcp().RequireAuthorization().RequireRateLimiting("mcp");</code></pre>
<h2 id="errors">Errors</h2>
<p>A failure is a tool result with <code>isError: true</code> and <code>structuredContent.error</code>:</p>
<table>
<thead>
<tr>
<th><code>code</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>invalid_arguments</code></td>
<td>An unknown, missing or malformed argument, or a page out of bounds</td>
</tr>
<tr>
<td><code>read_only</code></td>
<td>The endpoint is read-only</td>
</tr>
<tr>
<td><code>forbidden</code></td>
<td>A policy or the target's ceiling refused; the message names the role needed</td>
</tr>
<tr>
<td><code>not_found</code></td>
<td>No such scheduler, job or trigger</td>
</tr>
<tr>
<td><code>rate_limited</code></td>
<td>Over <code>MaxChangesPerMinute</code>; <code>retryAfterSeconds</code> says when</td>
</tr>
<tr>
<td><code>confirmation_refused</code></td>
<td>The token expired, was used, or was given for another call or state</td>
</tr>
<tr>
<td><code>target_fault</code></td>
<td>The target did not serve the call; <code>fault</code> is <code>unavailable</code>, <code>timedOut</code>, <code>refused</code> or <code>failed</code></td>
</tr>
<tr>
<td><code>not_served</code></td>
<td>The target or store keeps no such thing, a history for one</td>
</tr>
<tr>
<td><code>scheduler_error</code></td>
<td>The scheduler refused the call</td>
</tr>
</tbody></table>
<p>A change whose target timed out carries <code>mayHaveApplied: true</code> and says to read before retrying. A target's address is
never in a message.</p>
<h2 id="records">Records</h2>
<table>
<thead>
<tr>
<th>Event</th>
<th>Level</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>9500</code></td>
<td>Information</td>
<td>A tool changed something: the user, the client, the tool, the key, the subject</td>
</tr>
<tr>
<td><code>9501</code></td>
<td>Warning</td>
<td>A call was refused before it reached a scheduler, by a role, a setting or the application's auditor</td>
</tr>
<tr>
<td><code>9502</code></td>
<td>Warning</td>
<td>A confirmation was refused, by the class of its reason</td>
</tr>
<tr>
<td><code>9503</code></td>
<td>Warning</td>
<td>A caller reached <code>MaxChangesPerMinute</code>, once per window</td>
</tr>
<tr>
<td><code>9504</code></td>
<td>Warning</td>
<td>The request guard refused a request</td>
</tr>
<tr>
<td><code>9505</code></td>
<td>Error</td>
<td>An <code>IOperatorActionAuditor</code> threw while deciding, so the call was refused</td>
</tr>
<tr>
<td><code>9506</code></td>
<td>Error</td>
<td>An <code>IOperatorActionAuditor</code> threw while recording how a change ended</td>
</tr>
</tbody></table>
<p>A target that did not serve a call is logged with the HTTP API's own <code>9010</code> to <code>9014</code>. In a process that maps the
dashboard, each change and each refused change is also an <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> entry, Via MCP, with
the user and the client as it stated itself. The client is MCP's <code>clientInfo</code>, or the <code>User-Agent</code>'s first product
token.</p>
<h3 id="auditing-every-change">Auditing every change</h3>
<p>From 4.10, every <code>IOperatorActionAuditor</code> the application registers is asked before each change a tool makes, in the
request's scope, and told how it ended; see the dashboard's
<a href="#/quartz-4.x/packages/dashboard#auditing-every-change">Auditing every change</a>. On MCP the action carries the client as stated, and
<code>RequestedBy</code> is <code>&lt;user&gt; via MCP</code>. <code>reschedule</code> and <code>unschedule</code> are asked on the confirmed call, once the token
holds; a preview is not. A refusal is a <code>forbidden</code> error with the reason. An auditor that throws while deciding
refuses (<code>9505</code>); one that throws while recording leaves the answer (<code>9506</code>).</p>
<h2 id="several-instances">Several instances</h2>
<p>Rate limits are per instance. A confirmation token from one instance is read by another only over a shared Data
Protection key ring:</p>
<pre data-lang="csharp"><code>// A confirmation token from one instance is read by another only over a shared key ring.
builder.Services.AddDataProtection()
    .SetApplicationName("ops-scheduler")
    .PersistKeysToFileSystem(new DirectoryInfo("/var/lib/ops-scheduler/keys"));</code></pre>
<h2 id="in-the-dashboard-host">In the dashboard host</h2>
<p>The <a href="#/quartz-4.x/packages/dashboard-host#mcp-endpoint">dashboard host</a> serves the endpoint for its whole fleet when
<code>Quartz:Dashboard:Mcp:Enabled</code> is <code>true</code>. It is read-only unless <code>Quartz:Dashboard:Mcp:ReadOnly</code> is <code>false</code>, and takes
the host's bearer tokens only.</p>
<h2 id="connecting-a-client">Connecting a client</h2>
<p>Claude Code:</p>
<pre data-lang="shell"><code>claude mcp add --transport http quartz https://ops.example.com/quartz-mcp --header "Authorization: Bearer $QUARTZ_TOKEN"</code></pre>
<p>VS Code, <code>.vscode/mcp.json</code>:</p>
<pre data-lang="json"><code>{
  "servers": {
    "quartz": {
      "type": "http",
      "url": "https://ops.example.com/quartz-mcp",
      "headers": { "Authorization": "Bearer \${input:quartz-token}" }
    }
  },
  "inputs": [{ "id": "quartz-token", "type": "promptString", "description": "Quartz token", "password": true }]
}</code></pre>
<p>Any Streamable HTTP client: <code>POST</code> JSON-RPC to the endpoint with <code>Content-Type: application/json</code>, <code>Accept: application/json, text/event-stream</code> and the bearer header.</p>
<h2 id="an-agent-session">An agent session</h2>
<blockquote>
<p><strong>User:</strong> Why did the nightly report not run on prod?</p>
<p>→ <code>list_schedulers {}</code>: <code>prod/reporting</code> (window, 3 of 3 nodes live), <code>w1/QuartzScheduler</code> (agent, last seen 4 s ago)</p>
<p>→ <code>list_triggers {scheduler: "prod/reporting", state: "Error"}</code>: <code>reports.nightly</code>, <em>Every day at 02:00
(Europe/Helsinki)</em>, state <code>Error</code></p>
<p>→ <code>query_history {scheduler: "prod/reporting", trigger: {group: "reports", name: "nightly"}, take: 3}</code>:
2026-11-24T00:00:03Z, <code>Failed</code>, <em>Npgsql.NpgsqlException: Timeout during reading attempt</em></p>
<p><strong>Agent:</strong> It failed on a database timeout and the trigger is in ERROR, so it will not fire again until reset. Reset
it?</p>
<p><strong>User:</strong> Yes. → <code>reset_trigger_from_error {…}</code>: <code>applied: true</code> (the Action Log shows <em>alice · MCP · claude-code</em>)</p>
<p><strong>User:</strong> Then move it to 03:00. → <code>reschedule {…, cronExpression: "0 0 3 * * ?"}</code>: a preview, <em>Every day at 02:00 →
Every day at 03:00 (Europe/Helsinki); next: 2026-11-25T01:00:00Z, …</em>, and a <code>confirmationToken</code></p>
<p><strong>Agent:</strong> The trigger will next fire at 03:00 Helsinki time. Confirm?</p>
<p><strong>User:</strong> Yes. → <code>reschedule {…, confirmationToken: "…"}</code>: <code>applied: true</code></p>
</blockquote>
<h2 id="wolverine-schedules">Wolverine schedules</h2>
<p>A trigger Wolverine creates is a Quartz trigger, and the tools act on it as on any other. CritterWatch owns Wolverine's
schedules: change them there, so the two do not disagree.</p>
`
})
