// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/http-api", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.AspNetCore">Quartz.AspNetCore</a>는 ASP.NET 핵심 애플리케이션에서 스케줄러 관리 엔드포인트를 제공합니다. 이 페이지는 서버와 와이어 형식을 다룹니다. .NET에서 엔드포인트를 호출하려면, <a href="#/quartz-4.x/packages/http-client">HTTP 클라이언트</a>를 참조하십시오. <code>HttpScheduler</code>은이 계약에 <code>IScheduler</code>를 구현합니다.</p>
<h2 id="installation">설치</h2>
<p><code>Quartz.AspNetCore</code>는 Quartz에, 그래서 1개의 참고 충분합니다 달려 있습니다:</p>
<pre data-lang="shell"><code>dotnet add package Quartz.AspNetCore</code></pre>
<h2 id="basic-setup">Basic 설정</h2>
<p>Quartz 구성 및 HTTP API를 활성화:</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz(q =&gt; { });
builder.Services.AddQuartzHttpApi();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<ul>
<li>엔드포인트의 한 세트는 컨테이너의 모든 스케줄러를 제공합니다. 각 요청은 스케줄러를 의미합니다. 따라서 API는 컨테이너에 추가되며 <code>IQuartzBuilder</code> 양식이 없습니다.</li>
<li>3개의 통화의 순서는 사정이 아닙니다: 서비스 제공자가 될 때까지 아무 것도 건축되지 않습니다.</li>
</ul>
<p>지도 끝점:</p>
<pre data-lang="csharp"><code>WebApplication app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapQuartzHttpApi("/quartz-api").RequireAuthorization();</code></pre>
<p>Quartz는 인증되지 않습니다. <code>UseAuthentication</code>은 <code>AddAuthentication(…).AddJwtBearer()</code> 또는 API 키 핸들러와 같은 애플리케이션을 등록해야 합니다. <code>UseAuthentication()</code>를 호출하는 계획이 등록되지 않은 문제 없이 시작, <code>IAuthenticationSchemeProvider</code>를 해결.</p>
<blockquote class="danger">
<p><strong>DANGER</strong>는 권한이 없는 것을 말해서는 안되는 매핑은 API가 자체의 인증 또는 허가가 없으며, 그 엔드포인트의 mutate 스케줄러, <code>shutdown</code> 및 <code>clear</code>가 포함되어 있지 않습니다. 예정된 작업의 유형은 요청에서 문자열이며, 호스트의 프로빙 경로에 대한 <code>Type.GetType</code>로 나중에 해결됩니다. <a href="#/quartz-4.x/packages/quartz-jobs#nativejob">Quartz.Jobs</a> (<code>Quartz.Plugins</code>는 그것에 달려 있습니다), 문자열은 <code>NativeJob</code>를 이름을 수 있습니다, 프로세스를 시작: unauthenticated endpoint는 원격 코드 실행입니다.</p>
<p>그래서 <code>app.MapQuartzHttpApi()</code> 권한이 시작되지 않은 상태에서 실패 <code>IHostedLifecycleService.StartingAsync</code> (서버가 리스너에 바인딩). 메시지 이름은 세 가지 진술을 의미 :</p>
<ul>
<li><code>app.MapQuartzHttpApi().RequireAuthorization()</code> 전체 API를 승인;.</li>
<li><code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code>는 각 스케줄러를 승인; 스케줄러 당 Authorizing를 참조하십시오; <a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">↗ 스케줄러 당 권한 부여</a></li>
<li><code>app.MapQuartzHttpApi().AllowAnonymous()</code>은 누구나, deliberately에 봉사합니다.</li>
</ul>
<p>또한 허용 : <code>MapGroup</code>에 비 null <code>AuthorizationOptions.FallbackPolicy</code> 또는 <code>RequireAuthorization()</code>는 API가 (그룹 메타 데이터는 엔드 포인트로 흐릅니다)로 맵핑됩니다. <code>AddQuartzHttpApi()</code>를 호출하고지도가 아무것도 체크되지 않는 애플리케이션입니다.</p>
<p><code>AllowAnonymous()</code> 그룹에 계산, 그리고 그것은 승리. <code>app.MapGroup("/ops").AllowAnonymous()</code>로, API는 시작으로 맵핑하고 <code>RequireAuthorization()</code>를 말하면 누구나 전체 mutating API를 제공합니다. ASP.NET 핵심의 허가 미들웨어는 어떤 순서든지에서 <code>IAllowAnonymous</code>를 어떤 <code>IAuthorizeData</code>에 전진합니다. 가드가 상속된 것에서 <code>AllowAnonymous()</code>를 deliberate를 말할 수 없습니다.</p>
<p>일부 매핑은 조금 늦게 검사됩니다. <code>StartingAsync</code>에서 가드는 <code>Map*</code>를 호출한 경로 빌더가 도달할 수 있는 엔드포인트만 볼 수 있고 <code>RouteGroupBuilder</code>의 엔드포인트에는 아직 그룹 규칙이 반영되지 않습니다. 따라서 <code>MapGroup(...).MapQuartzHttpApi()</code>와 <code>Startup.Configure</code>/<code>UseEndpoints</code>에서 매핑한 항목은 <code>StartedAsync</code>에서 검사됩니다. 결국 호스트가 중지되지만 웹 호스트 시작부터 가드가 예외를 던질 때까지 인가되지 않은 요청에 응답할 수 있습니다. 이 구간을 없애려면 애플리케이션에 직접 매핑하세요.</p>
</blockquote>
<h3 id="where-the-api-is-served">API가 제공되는 곳</h3>
<p>기본값은 <code>/quartz-api</code>입니다. 맵 사이트 또는 등록에서 변경하십시오.</p>
<pre data-lang="csharp"><code>// at the map site, beside the application's other routes
app.MapQuartzHttpApi("/ops/api").RequireAuthorization();

// or at registration
builder.Services.AddQuartzHttpApi(options =&gt; options.ApiPath = "/ops/api");</code></pre>
<ul>
<li>둘 다 주어진 경우에, <code>MapQuartzHttpApi</code> 승리에 통과된 본. 매개변수가 없는 하중 초과는 <code>ApiPath</code>를 이용합니다.</li>
<li>맵 사이트 패턴은 <code>/</code>과 같은 규칙을 <code>ApiPath</code>로 시작합니다.</li>
</ul>
<h2 id="every-endpoint">모든 엔드포인트</h2>
<p>4군의 세븐리-에어트 루트.</p>
<ul>
<li><code>{ApiPath}</code>은 <code>/quartz-api</code>로 변경되지 않습니다. <code>{name}</code>는 스케줄러입니다. 모든 경로는 있지만 첫 번째는 하나가 있습니다.</li>
<li><code>{name}</code>의 모든 노선은 <a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">SchedulerAuthorizationPolicy</a>가 설정될 때 적용됩니다.</li>
<li>4.9에서 <code>{name}</code>과 함께 모든 경로는 <code>?target=</code>가 걸립니다. 호스트의 대상 뒤에 스케줄러를 naming; 대시보드 호스트를 통해 볼 수 있습니다. <a href="#/quartz-4.x/packages/http-api#through-the-dashboard-host-target">↗ 대시보드 호스트를 통해 ?target=</a></li>
<li>알 수없는 스케줄러는 모든 경로에 <code>404</code>입니다.</li>
<li>응답은 응답 모양 규칙을 사용합니다: 빈은 몸 없이 <code>200</code>입니다; <code>{ applied }</code>는 1 잎 모양입니다; <code>{ groups }</code>/<code>{ jobs }</code>/<code>{ triggers }</code>는 그룹 손가락 및 열쇠 세트 모양입니다; paged는 표를 붙입니다. <a href="#/quartz-4.x/packages/http-api#response-shape-conventions">↗ 응답 모양 규칙</a> <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">↗ 목록 엔드포인트가 페이지에</a></li>
</ul>
<h3 id="schedulers-—-24">Schedulers — 24</h3>
<table>
<thead>
<tr>
<th>메서드</th>
<th>Path</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers</code></td>
<td>모든 스케줄러는 컨테이너가 알고, 내장 또는 등록 (<a href="#/quartz-4.x/packages/http-api#the-scheduler-listing-carries-registrations">아래</a>); 이름 없음 스케줄러, 그래서 그것을 필터 자체</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}</code></td>
<td>스케줄러와 <code>SchedulerMetadata</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/context</code></td>
<td><code>{ context }</code>, 텍스트로 모든 값 <a href="#/quartz-4.x/packages/http-api#the-scheduler-context-travels-as-text">↗ 스케줄러 컨텍스트 여행에 텍스트로</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/start</code></td>
<td>빈; <code>?delay=00:00:30</code> 지연; 부정적인 지연 또는 저장소 배치 창에 대한 <code>400</code> <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">↗ 어떤 창을 할 수 없으며 할 수 없습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/standby</code></td>
<td>빈 설명합니다. <code>400</code>는 저장소 배치 창</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/shutdown</code></td>
<td>빈; <code>?waitForJobsToComplete=true</code> 실행 작업을 기다립니다; <code>400</code> 저장소에 대한 창</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/clear</code></td>
<td>빈; 모든 일을 삭제, 트리거 및 달력</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/pause-all</code></td>
<td>빈 설명합니다. 옵션 이유 몸. <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">↗ 일시 중지는 왜 말할 수 있습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/resume-all</code></td>
<td>empty</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/nodes</code></td>
<td>클러스터 노드(<a href="#/quartz-4.x/packages/http-api#cluster-nodes">below</a>)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/events</code></td>
<td><code>text/event-stream</code> (<a href="#/quartz-4.x/packages/http-api#the-event-stream">아래</a>)로 라이브 이벤트</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/executions</code></td>
<td>스케줄러 랜 (<a href="#/quartz-4.x/packages/http-api#execution-history">아래</a>)의 페이지에</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/executions/{entryId}</code></td>
<td>캡처 <code>log</code>과 하나의 실행; <code>404</code> 그런 행이 없을 때</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/misfires</code></td>
<td>놓은 발포의 페이지</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/misfires/count</code></td>
<td><code>{ count }</code> 이후 <code>?since=</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/job-status</code></td>
<td>페이지를 실행하는 작업 상태 <a href="#/quartz-4.x/packages/http-api#job-run-status">↗ 작업 실행 상태</a></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/job-status/{jobGroup}/{jobName}</code></td>
<td>한 일의 실행 상태; <code>404</code> 실행이 기록되지 않을 때</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/job-status/fetch</code></td>
<td>1000 작업의 실행 상태; 읽음</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/trigger-status</code></td>
<td>4.9에서 페이지를 트리거 실행 상태 <a href="#/quartz-4.x/packages/http-api#trigger-run-status">↗ Trigger run 상태</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/trigger-status/fetch</code></td>
<td>1000 트리거의 실행 상태; 읽기, 4.9</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/statistics</code></td>
<td>버킷 당 실행, 결과에 의해, 내구 %iles <a href="#/quartz-4.x/packages/http-api#run-statistics">↗ 실행 통계</a></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/execution-limits</code></td>
<td><code>{ limits, useTriggerGroupWhenUnset }</code>; <code>limits</code>는 제한이 없을 때 <code>null</code>입니다. 키는 구성의: 그룹, <code>_</code>, <code>*</code> 또는 <code>tenant:*</code>와 같은 접두사입니다. <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">↗ Per-tenant limits</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/execution-limits</code></td>
<td>빈 설명합니다. 전체 세트를 대체합니다.</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td><code>{ApiPath}/schedulers/{name}/execution-limits</code></td>
<td>빈을 설명합니다. 빈 세트를 게시와 동일합니다.</td>
</tr>
</tbody></table>
<h3 id="jobs-—-24">작업 설명 — 24</h3>
<p>아래 모든 경로는 <code>{ApiPath}/schedulers/{name}</code>을 접목합니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>Path</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>…/jobs</code></td>
<td>페이지 작업 헤더</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/fetch</code></td>
<td>키의 페이지에 대한 전체 작업 세부 사항, 대부분의 1000</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}</code></td>
<td>작업 세부 사항</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/exists</code></td>
<td><code>{ exists }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/triggers</code></td>
<td>모든 트리거가 그 일에 지적합니다.</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/fire-instances</code></td>
<td>페이지를 설명합니다 불 인스턴스 (<a href="#/quartz-4.x/packages/http-api#fire-instances">아래</a>).</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/fire-instances/{fireInstanceId}/log</code></td>
<td><code>?after=</code> 이후 실행된 실행를 행하면 실행되는 (<a href="#/quartz-4.x/packages/http-api#a-running-firing-s-log">아래</a>)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/health</code></td>
<td>주의해야 할 작업, 첫 번째 자. 4.10에서 <a href="#/quartz-4.x/packages/http-api#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/health/fetch</code></td>
<td>1000 작업이주의해야 할지 여부; 읽습니다. 4.10에서</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/pause</code></td>
<td><code>{ applied }</code>을 설명합니다. 옵션 이유 몸. <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">↗ 일시 중지는 왜 말할 수 있습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/pause</code></td>
<td><code>{ groups }</code>; 쿼리 문자열에 그룹 매스터; 옵션 이유 몸</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/keys/pause</code></td>
<td><code>{ jobs }</code>; 몸에 있는 열쇠 세트, 선택적인 이유와 더불어 <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">↗ 일시 중지는 왜 말할 수 있습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/resume</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/resume</code></td>
<td><code>{ groups }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/keys/resume</code></td>
<td><code>{ jobs }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/trigger</code></td>
<td>비어 있는; 지금 일을 불; 몸은 이 실행를 위해 <code>JobDataMap</code>를, 그리고 4.10에서 누가 물었다 <a href="#/quartz-4.x/packages/http-api#who-asked-for-a-run">↗ 누가 실행에 대해 물었다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/interrupt</code></td>
<td><code>{ applied }</code>을 설명합니다. 모든 작업의 실행.</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/interrupt/{fireInstanceId}</code></td>
<td><code>{ applied }</code>을 설명합니다. 1 개의 실행.</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/delete</code></td>
<td><code>{ jobs }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/delete-by-group</code></td>
<td><code>{ jobs }</code>을 설명합니다. 쿼리 문자열에 그룹 매커.</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs</code></td>
<td>빈; 작업을 추가; <code>replace</code> 및 <code>storeNonDurableWhileAwaitingScheduling</code>는 몸 분야입니다</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/groups</code></td>
<td>페이지를 설명합니다. 그룹; 4 <code>name*</code> 필터, <code>paused</code>.</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/groups/{jobGroup}/paused</code></td>
<td><code>{ paused, pause }</code></td>
</tr>
</tbody></table>
<h3 id="triggers-—-25">Triggers — 25</h3>
<table>
<thead>
<tr>
<th>메서드</th>
<th>Path</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>…/triggers</code></td>
<td>페이지를 설명하는 트리거 헤더.</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/fetch</code></td>
<td>키의 페이지에 대한 전체 트리거, 대부분의 1000</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}</code></td>
<td>트리거 (Trad)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/exists</code></td>
<td><code>{ exists }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/state</code></td>
<td><code>{ state, pause, declaredAtStartup }</code>; <code>state</code>는 <code>TriggerState</code> 이름입니다. <code>declaredAtStartup</code>, 4.9에서 : 다음 시작이 변경을 통해 트리거를 다시 저장 여부를 결정; <code>null</code> 스케줄러가 말할 수 없습니다. <a href="#/quartz-4.x/packages/dashboard#a-trigger-declared-at-start-up">시작에 선언 된 트리거</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/fire-times</code></td>
<td><code>{ fireTimesUtc }</code>; <code>?count=</code> 1에서 100, <code>10</code> 기본; <a href="#/quartz-4.x/packages/http-api#upcoming-fire-times">아래</a>. 4.7에서</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/reset-from-error-state</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/keys/reset-from-error-state</code></td>
<td><code>{ triggers }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/pause</code></td>
<td><code>{ applied }</code>을 설명합니다. 옵션 이유 몸. <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">↗ 일시 중지는 왜 말할 수 있습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/pause</code></td>
<td><code>{ groups }</code>을 설명합니다. 옵션 이유 몸.</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/keys/pause</code></td>
<td><code>{ triggers }</code>을 설명합니다. 키 옆에 옵션 이유.</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/resume</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/resume</code></td>
<td><code>{ groups }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/keys/resume</code></td>
<td><code>{ triggers }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/groups</code></td>
<td>엽기 그룹; 4 <code>name*</code> 필터, <code>paused</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/groups/{triggerGroup}/paused</code></td>
<td><code>{ paused, pause }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/upcoming-fires</code></td>
<td>창문의 모든 트리거의 모든 불, 먼저 귀여워; <code>?to=</code> 요구; <a href="#/quartz-4.x/packages/http-api#upcoming-fires-between-two-times">아래</a>. 4.9에서</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/schedule</code></td>
<td><code>{ firstFireTimeUtc }</code>; 하나의 작업과 트리거. 트리거 혼자 <code>onConflict</code> (<code>Throw</code>, <code>Replace</code>, <code>Keep</code>, <code>KeepEarlier</code>); 대답은 <code>outcome</code> (<code>Created</code>, <code>Replaced</code>, <code>Kept</code>)를 추가합니다. 원 오프 작업을 참조하십시오. 그것은 일시적으로 저장 할 수 있습니다 <a href="#/quartz-4.x/how-tos/one-off-job#scheduling-over-a-firing-that-is-already-there">↗ 이미 거기있는 실행에 대한 계획</a> <a href="#/quartz-4.x/packages/http-api#a-trigger-can-be-scheduled-paused">↗ 트리거가 예정된 일시 중지 될 수 있습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/schedule-multiple</code></td>
<td>빈; 몇몇 일 및 그들의 트리거; 그들에 의하여 일시적으로 저장될지도 모릅니다 <a href="#/quartz-4.x/packages/http-api#a-trigger-can-be-scheduled-paused">↗ 트리거가 예정된 일시 중지 될 수 있습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/unschedule</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/unschedule</code></td>
<td><code>{ triggers }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/unschedule-by-group</code></td>
<td><code>{ triggers }</code>을 설명합니다. 쿼리 문자열에 그룹 매커.</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/reschedule</code></td>
<td><code>{ firstFireTimeUtc }</code>; <strong>null</strong> 때 트리거가 존재하지 않았다. 4.11에서 그것은 일시 중지를 유지할 수 있습니다 <a href="#/quartz-4.x/packages/http-api#a-reschedule-can-keep-a-pause">↗ 재조정을 계속할 수 있습니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/update-details</code></td>
<td><code>{ applied }</code>을 설명합니다. 패치로 트리거를 편집합니다. <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">↗ 트리거를 배치하는 설명입니다</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/backfill</code></td>
<td>그것이 발견되고 예정된 것; <a href="#/quartz-4.x/packages/http-api#backfilling-a-trigger">아래</a>. 4.3에서</td>
</tr>
</tbody></table>
<h3 id="calendars-—-5">캘린더 설명 — 5</h3>
<table>
<thead>
<tr>
<th>메서드</th>
<th>Path</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>…/calendars</code></td>
<td>페이지별 캘린더 이름</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/calendars/{calendarName}</code></td>
<td>일정 안내</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/calendars/{calendarName}/exists</code></td>
<td><code>{ exists }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/calendars</code></td>
<td>빈; 추가 또는 교체; <code>replace</code> 및 <code>updateTriggers</code>는 신체 분야</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td><code>…/calendars/{calendarName}</code></td>
<td><code>{ applied }</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong> <code>schedule-multiple</code>은 <code>schedule</code> <code>POST …/triggers/schedule</code>가 1개의 첫 번째 실행 시간으로 답변되지 않습니다. 여러 가지 작업에는 여러 가지 작업이 있으므로 복수 양식은 빈 몸과 분리 된 경로입니다.</p>
</blockquote>
<h2 id="names-in-a-path">경로의 이름</h2>
<p>이름, 그룹, 스케줄러 이름 및 실행 인스턴스 에이즈는 % 인코딩으로 이동합니다. ASP.NET Core는 여정 전에 길을 훔쳐서 모든 문자가 작성된대로 도착합니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>서버가 읽습니다</th>
<th><code>HttpScheduler</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>a/b</code>와 같은 <code>/</code>을 포함합니다.</td>
<td><code>a%2Fb</code> : 라우팅 잎 <code>%2F</code> 인코딩.</td>
<td>그것을 거부합니다.</td>
</tr>
<tr>
<td><code>.</code> 또는 <code>..</code></td>
<td>아무것도: 세그먼트 제거, 다른 경로 답변</td>
<td>그것을 거부합니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>a%2Fb</code>이라는 이름은 <code>a%2Fb</code>로 도착하므로 서버는 두 개의 출발을 알려지지 않습니다.</li>
<li>refusal은 값, 경로 매개 변수 및 경로의 <code>ArgumentException</code>을 naming입니다. 아무것도 전송되지 않습니다.</li>
<li>키 세트를 가져 오는 회원은 신체에서 보내, 어떤 이름든지 작동 : <code>PauseJobs(keys)</code>, <code>ResumeJobs(keys)</code>, <code>DeleteJobs(keys)</code>, <code>UnscheduleJobs(keys)</code>, <code>GetJobDetails(keys)</code>, <code>GetTriggers(keys)</code> 및 트리거 양식. 한 통화의 키 전체 세트를 참조하십시오. <a href="#/quartz-4.x/packages/http-api#a-whole-set-of-keys-in-one-call">↗ 한 개의 호출에 키의 전체 세트</a></li>
<li><code>?groupEquals=</code>과 같은 쿼리 문자열의 일치 값은 % 인코딩 된, 어떤 문자가 작동합니다.</li>
</ul>
<h2 id="the-scheduler-listing-carries-registrations">스케줄러 리스트는 등록을 수행합니다</h2>
<p><code>GET {ApiPath}/schedulers</code> 목록은 컨테이너가 등록되거나 내장되어 있으며 이름에 의해 주문되었습니다. 그것은 페이지를 표시되지 않습니다.</p>
<pre data-lang="json"><code>[
  {
    "name": "acme",
    "schedulerInstanceId": null,
    "status": null,
    "origin": "Container",
    "target": null,
    "members": [],
    "lastSeenUtc": null
  },
  {
    "name": "core",
    "schedulerInstanceId": "web-01",
    "status": "Running",
    "origin": "Container",
    "target": null,
    "members": [],
    "lastSeenUtc": null
  }
]</code></pre>
<ul>
<li><p><code>status</code>과 <code>schedulerInstanceId</code>는 등록이 아무것도 내장되지 않는 <code>null</code> 모두입니다. 목록은 빌드하지 않습니다. 이것은 "이 열렬한 시작되지 않았습니다"라고 말하는 유일한 방법입니다. "그것은 그런 열연이 없습니다": 스케줄러의 자체 경로는 모두 <code>404</code>에 응답합니다.</p>
</li>
<li><p><code>origin</code>은 스케줄러가 다음과 같이 말했습니다.</p>
<table>
<thead>
<tr>
<th><code>origin</code></th>
<th>스케줄러</th>
</tr>
</thead>
<tbody><tr>
<td><code>Container</code></td>
<td><code>AddQuartz()</code> 또는 <code>AddQuartz(name, …)</code>에 의해 등록 된 설명.</td>
</tr>
<tr>
<td><code>Runtime</code></td>
<td><code>QuartzSchedulerBuilder</code>에 의해 만들어진 한 것과 같은 손으로 저장소에 바인딩</td>
</tr>
<tr>
<td><code>Remote</code></td>
<td><code>AddQuartzHttpClient</code>에서 <code>HttpScheduler</code>; 그것은 다른 과정에서 실행. <code>target</code>는 <code>HttpClientOptions.Target</code>, 또는 <code>null</code></td>
</tr>
<tr>
<td><code>Window</code></td>
<td>대시보드를 저장하는 동안 절대로 시작된 스케줄러; <code>target</code>는 저장소을 이름을 붙입니다 <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></td>
</tr>
<tr>
<td><code>Agent</code></td>
<td><code>target</code>은 에이전트의 이름과 <code>lastSeenUtc</code>입니다. 마지막 이야기 (4.5)</td>
</tr>
<tr>
<td><code>Cluster</code></td>
<td>하나의 클러스터를 프론트에 여러 개의 대상; <code>target</code>은 <code>a+b+c</code> 및 <code>members</code>는 대상을 나열합니다 (4.5) <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></td>
</tr>
</tbody></table>
</li>
<li><p><code>target</code>, <code>members</code> 및 <code>lastSeenUtc</code>는 4.2 및 4.5에 추가되었습니다. 네 개의 원래 필드에 내장 된 클라이언트는 목록을 읽고 계속합니다.</p>
</li>
<li><p><code>{name}</code>은 다른 경로의 bare 스케줄러 이름이며, 스케줄러가 대상을 통해 도달한 바입니다. 대상이 <code>404</code>를 naming으로만 수행한 이름; API는 4.5의 대상 스케줄러에 접근하지 않습니다.</p>
</li>
</ul>
<h2 id="enums-travel-as-names">Enums가 이름으로 여행하는 것</h2>
<p>와이어 (<code>status</code>, <code>state</code>, <code>repeatIntervalUnit</code>, <code>daysOfWeek</code> 엔트리, ...)에 모든 enum은 C # 회원 이름으로 매핑됩니다.</p>
<pre data-lang="json"><code>{ "status": "Running" }
{ "state": "Paused" }</code></pre>
<ul>
<li>이름은 계약이며 버전의 맞은편에 안정적입니다.</li>
<li>숫자 형태는 여전히 입력에 허용됩니다, 그래서 이전 클라이언트의 <code>?state=1</code> 작품.</li>
<li>Query-string 필터는 이름을 너무 가져다줍니다. <code>?state=Paused</code>.</li>
<li>서버 이름은 알 수 없습니다, 요청에, <code>400</code>입니다.</li>
</ul>
<p>새로운 이름과 오래된 클라이언트. 나중에 릴리스는 와이어에 enum에 회원을 추가 할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>클라이언트</th>
<th>알 수 없습니다 이름</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.HttpClient</code> 4.4 이상, 대쉬보드의 HTTP 대상이 사용</td>
<td>그것을 읽으십시오: 클라이언트 보다는 더 새로운 주인을 보십시오. 새로운 이름은 숨길 필요가 없습니다 <a href="#/quartz-4.x/packages/http-client#a-host-newer-than-the-client">↗ 클라이언트보다 호스트를 더 새로운</a></td>
</tr>
<tr>
<td><code>Quartz.HttpClient</code> 4.3 이상</td>
<td>전체 통화를 실패하거나 이벤트 스트림을 종료합니다. 4.4 호스트는이에서 새로운 이름을 유지: <code>Vetoed</code> 불은 요청할 때만 나열됩니다 <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for">↗ Vetoes가 요청할 때 나열됩니다</a></td>
</tr>
<tr>
<td>당신의 자신</td>
<td>그 후 호스트가 그것을 보낼 수 있기 때문에 알고 있지 않는 것을 건너야합니다.</td>
</tr>
</tbody></table>
<h2 id="a-job-type-is-a-name-and-its-two-attribute-flags-may-be-absent">일 유형은 이름이며 두 개의 속성 플래그가 부패 될 수 있습니다</h2>
<p><code>jobType</code>은 텍스트로 처리 된 조립 분기 형 이름입니다. 서버는 들어오지 않고 나가는 이름을 지지 않습니다. 유형은 작업 불일 때만 적재되고 저장소이 작업의 속성을 파생할 때입니다.</p>
<p><code>concurrentExecutionDisallowed</code> 및 <code>persistJobDataAfterExecution</code>는 다음과 같은 오류가 있습니다.</p>
<ul>
<li>명시된 (<code>true</code> / <code>false</code>): 당신의 값, 유형의 속성을 무시;</li>
<li>omitted 또는 <code>null</code>: 어떤 <code>[DisallowConcurrentExecution]</code>와 <code>[PersistJobDataAfterExecution]</code> 유형에 말한다, 유형의 해결 측면에 의해 결정.</li>
</ul>
<pre data-lang="json"><code>{
  "job": {
    "name": "nightly", "group": "reports",
    "jobType": "Acme.Jobs.NightlyReport, Acme.Jobs",
    "durable": true,
    "jobDataMap": {}
  },
  "replace": true
}</code></pre>
<p>즉, 작업의 <code>[DisallowConcurrentExecution]</code>을 유지한다. 4.0 rc.1 이전에 필드는 일반 불린이 있었으므로 <code>false</code>에 저장된 omitted 필드와 동시에 안전하게 보관 된 작업을 선언했습니다.</p>
<p>응답 프로세스를 입력하는 일은 <code>null</code> 대신 <code>500</code>로 표시된 플래그를 모두 해결할 수 없습니다. 예를 들어 작업 어셈블리 없이 노드에 표시됩니다.</p>
<h2 id="durations-travel-as-timespan"><code>TimeSpan</code>로 소요시간 여행</h2>
<p>모든 내구, 몸과 쿼리 문자열에서, 그것은 <code>TimeSpan</code> invariant 형태, 예를 들어 <code>"repeatIntervalTimeSpan": "120.02:30:59.9990000"</code>:</p>
<pre data-lang="text"><code>POST {ApiPath}/schedulers/{name}/start?delay=00:00:30</code></pre>
<h2 id="the-scheduler-context-travels-as-text">스케줄러 컨텍스트 여행에 텍스트로</h2>
<p><code>GET {ApiPath}/schedulers/{name}/context</code>은 문자열로 모든 값을 반환합니다. 비문열 값은 invariant text, null입니다.</p>
<pre data-lang="json"><code>{
  "context": {
    "activeFrom": "2025-06-01T12:30:00.0000000+00:00",
    "nothing": null,
    "retries": "4352",
    "tenant": "acme"
  }
}</code></pre>
<ul>
<li>Instants (<code>DateTimeOffset</code>, <code>DateTime</code>)는 와이어에 다른 곳에서 라운드 스트립 <code>"O"</code> 형식을 사용합니다.</li>
<li>항목은 키, 또는 일반적으로 주문됩니다.</li>
<li>클라이언트는 스케줄러의 프로세스에 어떤 유형이 있었는지 문자열을 가져옵니다. 호출기를 입력하는 값은 자신의 엔드포인트에 속해야 합니다.</li>
</ul>
<blockquote class="warn">
<p>스케줄러 컨텍스트가 비밀 저장소가 아닌 모든 항목이 반환되지 않고 <code>Convert.ToString</code>로 다시 떨어지는 것입니다. 컴파일러 생성된 <code>ToString</code>로 기록 또는 struct를 위해, 모든 필드입니다. 하나의 권한 <code>GET</code> 덤프는 모든 연결 문자열 또는 API 키를 포함한 전체지도를 덤프하고, <a href="#/quartz-4.x/packages/quartz-jobs#directoryscanjob">작업</a>은 공유 인스턴스를 넣어. 모든 공인 콜러는 작업의 데이터 맵으로 컨텍스트를 읽을 수 있습니다. <code>IConfiguration</code>, 키 vault 또는 컨테이너에 비밀을 유지하고 작업이 하나를 찾는 데 필요한 경우 상황에 이름을 넣어.</p>
</blockquote>
<h2 id="response-shape-conventions">응답 모양 규칙</h2>
<p>A <code>200</code>은 작업이 호출자가 작동하지 않을 것이라고보고 할 때만 몸이 있습니다. 계산 된 값 또는 적용 여부.</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td>목표가 발견 된 것을 읽습니다.</td>
<td><code>200</code>을 객체로</td>
</tr>
<tr>
<td>대상이 존재하지 않는 것을 읽는 것</td>
<td>RFC 7807 문제 세부 사항과 <code>404</code></td>
</tr>
<tr>
<td>항상 행동하는 뮤테이션</td>
<td>빈 몸으로 <code>200</code></td>
</tr>
<tr>
<td>no-op이 될 수 있는 뮤테이션</td>
<td><code>200</code>을 <code>{ "applied": … }</code>로</td>
</tr>
<tr>
<td>... 같은 그룹 매커 또는 키 세트</td>
<td><code>200</code>을 설명합니다. <code>{ "groups": [ … ] }</code>, <code>{ "jobs": [ … ] }</code>, <code>{ "triggers": [ … ] }</code>.</td>
</tr>
<tr>
<td>무언가를 계산하는 법</td>
<td><code>200</code>을 그 값으로 설명합니다. 예를 들어 <code>{ "firstFireTimeUtc": … }</code>.</td>
</tr>
<tr>
<td>알 수없는 스케줄러에서 모든 작업</td>
<td><code>404</code></td>
</tr>
</tbody></table>
<ul>
<li>항상 정량: <code>AddJob</code>, <code>TriggerJob</code>, <code>PauseAll</code>, <code>ScheduleJobs</code>, <code>AddCalendar</code>, <code>Start</code>, <code>Standby</code>, <code>Shutdown</code>, <code>Clear</code>, 실행 제한 쓰기.</li>
<li><code>{ "firstFireTimeUtc": … }</code>은 일정 및 재스케일로 제공됩니다.</li>
<li><code>applied</code>은 유일한 깃발입니다: 법인 존재하고 가동은 그것을 바꿨습니다. 1개의 법인에 관하여 대답할 수 없는 가동은 열쇠로 키 놓는 모양 및 대답입니다.</li>
<li>키 세트 삭제 또는 unschedule는 여전히 부분적인 히트에서 발견 된 키에 작용하므로 그 키와 답변을 할 수 있습니다. 불린은 "노팅이 일어났다"에서 "일부 누락"을 말할 수 없습니다.</li>
</ul>
<h3 id="errors-are-one-shape-per-kind">오류가 일종의 한 모양입니다</h3>
<p>모든 오류는 RFC 7807 문제 세부 사항입니다. 클라이언트 액션 오류 (모든 <code>400</code> 및 <code>404</code>)는 <code>type</code>, <code>title</code>, <code>status</code>, <code>detail</code> 및 <code>Quartz-ExceptionType</code>, 예외 서버가 제기됩니다.</p>
<pre data-lang="json"><code>{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "Bad Request",
  "status": 400,
  "detail": "The scheduler has been shut down",
  "Quartz-ExceptionType": "SchedulerException"
}</code></pre>
<p>클라이언트 맵 석 영 예외 이름 (<code>SchedulerException</code>, <code>JobPersistenceException</code>, <code>ObjectAlreadyExistsException</code>, ...) 다시 유형 예외 및 opaque로 다른 값을 치료; <code>HttpScheduler</code>이. <code>Quartz-ExceptionStackTrace</code>는 <code>IncludeStackTraceInProblemDetails</code>이 켜지면만 추가됩니다.</p>
<p><code>501</code>은 동일한 회원을 운반, <code>NotSupportedException</code>를 naming : 경로가 열을 읽을 수없는 역사 저장소과 같은 응답 할 수 없거나 실행 상태를 유지하지 않는. <a href="#/quartz-4.x/packages/http-api#execution-history">↗ 실행의 역사</a> <a href="#/quartz-4.x/packages/http-api#job-run-status">↗ 작업 실행 상태</a></p>
<p><code>500</code>은 <code>Quartz-ExceptionType</code> 또는 예외 메시지가 아닌 드라이버의 메시지가 서버, 데이터베이스, 로그인 또는 제약을 이름을 지정할 수 있기 때문에 나릅니다. <code>detail</code>는 고정 문장입니다. 실제 메시지는 로그입니다.</p>
<pre data-lang="json"><code>{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.1",
  "title": "An error occurred while processing your request.",
  "status": 500,
  "detail": "The scheduler failed to handle the request. The failure is recorded in the server's log."
}</code></pre>
<p><code>IncludeStackTraceInProblemDetails</code>은 스택 트래커 옆에 메시지를 뒤로 넣습니다.</p>
<blockquote class="warn">
<p><code>500</code> <code>detail</code>를 경고하는 것은 일정합니다. 상태 코드에 클라이언트와 일치합니다.</p>
</blockquote>
<p>한 <code>400</code>에는 몸이 없습니다. 쿼리 매개 변수는 프레임워크를 바인딩 할 수 없습니다 (?skip=<strong>no</strong>t-a-number, <code>?includeTotalCount=maybe</code>)은 엔드 포인트 전에 거부됩니다. endpoint가 문제 세부 사항과 함께 (<code>?skip=-1</code>, <code>?take=lots</code>, <code>?state=not-a-state</code>, 일)을 거부합니다.</p>
<h2 id="listing-endpoints-are-paged">목록 엔드포인트가 페이지에</h2>
<p>모든 목록 (작업, 트리거, 달력, 두 그룹 목록) <code>skip</code>, <code>take</code> 및 <code>includeTotalCount</code>을 가지고 페이지 봉투를 반환합니다.</p>
<pre data-lang="json"><code>{
  "items": [ /* ... */ ],
  "hasMore": true,
  "totalCount": 4213
}</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>기본값</th>
<th>참고 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>take</code></td>
<td>250 (<code>PagedQuery.DefaultTake</code>)</td>
<td><strong>?take=all</strong> (<code>PagedQuery.All</code> 코드)는 서버가 허용하는만큼 요청합니다.</td>
</tr>
<tr>
<td><code>includeTotalCount</code></td>
<td><code>false</code></td>
<td><code>totalCount</code>은 <code>null</code>입니다. 요청하지 않는 한, 두 번째 쿼리를 요합니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>hasMore</code>은 정확합니다.</li>
<li>행없이 카운트 : <code>?take=0&amp;includeTotalCount=true</code>, 카운트 쿼리에 혼자 응답.</li>
</ul>
<p><code>QuartzHttpApiOptions.MaxPageSize</code>는 1개의 요구, 기본값 <strong>1000</strong>의 대량 열쇠 fetch와 동일을 경계합니다. <a href="#/quartz-4.x/packages/http-api#a-whole-set-of-keys-in-one-call">↗ 한 개의 호출에 키의 전체 세트</a></p>
<ul>
<li>모자의 위 수는 <code>400</code>의 이름을 낸 모자이며 그 자리는 그 자리에 있습니다. <code>?take=2147483647</code>의 <strong>숫자</strong>는 오래된 sentinel 뒤에 있습니다.</li>
<li><code>all</code> 요청에도 상한이 적용됩니다. 상한 이내에서는 결과가 그대로 반환되며 잘렸는지는 <code>hasMore</code>로 표시합니다. 따라서 <code>GetJobKeys</code> 등 3.x 호환 목록도 <a href="#/quartz-4.x/packages/http-client"><code>HttpScheduler</code></a>로 계속 사용할 수 있습니다. <code>HttpScheduler</code>는 응답이 잘리면 일부 결과를 반환하는 대신 예외를 던집니다.</li>
<li><code>MaxPageSize</code>을 <code>0</code>로 설정하여 수출 또는 마이그레이션을 위해 한 통화에 모든 것을 가져야합니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> <code>take</code>은 <code>OpenAPI</code> 문서의 문자열입니다. 숫자 또는 <code>all</code>를 허용하므로 6 개의 목록 작업은 <code>take</code>을 <code>"A page size, or \\"all\\" for everything up to MaxPageSize"</code>로 설명합니다. 생성 된 클라이언트는 문자열을 가져야합니다. 텍스트로 번호를 전달합니다.</p>
</blockquote>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Returns</th>
<th>필터 (가공)</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET {ApiPath}/schedulers/{name}/jobs</code></td>
<td>작업 headers1</td>
<td><code>groupEquals</code>, <code>groupContains</code>, <code>groupStartsWith</code>, <code>groupEndsWith</code> 및 4 <code>name*</code> 필터</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/jobs/groups</code></td>
<td>작업 그룹에 설명합니다: <code>name</code>, <code>paused</code>.</td>
<td><code>nameEquals</code>, <code>nameContains</code>, <code>nameStartsWith</code>, <code>nameEndsWith</code>, <code>paused</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/triggers</code></td>
<td>트리거 headers2</td>
<td>4 <code>group*</code> 및 4 <code>name*</code> 필터, <code>jobName</code> + <code>jobGroup</code> (both 또는 not), <code>calendarName</code>, <code>state</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/triggers/groups</code></td>
<td>트리거 그룹을 설명합니다 : <code>name</code>, <code>paused</code>.</td>
<td><code>nameEquals</code>, <code>nameContains</code>, <code>nameStartsWith</code>, <code>nameEndsWith</code>, <code>paused</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/calendars</code></td>
<td>캘린더 이름</td>
<td><code>nameEquals</code>, <code>nameContains</code>, <code>nameStartsWith</code>, <code>nameEndsWith</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/jobs/fire-instances</code></td>
<td>Fire 인스턴스3</td>
<td>4 <code>group*</code> 및 4 <code>name*</code> 필터 (바디에), <code>jobName</code> + <code>jobGroup</code> (보 또는), <code>schedulerInstanceId</code>, <code>state</code></td>
</tr>
</tbody></table>
<p>1 키, 설명, <code>jobType</code> (일체 분기명 세부 신체는 운반), 내구성, 동시 execution-disallowed, persist-job-data, 요청-recovery. 2 키, 작업 키, 설명, 트리거 유형, <code>state</code>, start/end/next/previous fire times, 달력 이름, 우선, 실행 그룹, 리트리 정책 및 시도, 트리거가 기다리고 있습니다. 4.8, <code>scheduleDescription</code>에서 단어 (<a href="#/quartz-4.x/tutorial/more-about-triggers#describing-a-schedule">DescribeSchedule</a>, 디스플레이 전용) 및 <code>scheduleExpression</code>, cron 표현 또는 재발 규칙 (다른 종류의 <code>null</code>)의 일정. 둘 다는 기아쇠를 위한 <code>null</code>는 주인을 읽을 수 없고, 이전 주인에서 absent 할 수 없습니다. 호스트는 한 번에 페이지의 트리거를 읽습니다. 3 <code>fireInstanceId</code>, 트리거 키, 작업 키 (<code>null</code> 전용 예약), <code>schedulerInstanceId</code>, <code>state</code>, <code>fireTimeUtc</code>, <code>scheduledFireTimeUtc</code>, <code>executionGroup</code> 및 마지막으로보고 된 작업 : <code>progress</code> (0-100) 및 <code>progressMessage</code>, <code>null</code> 모두보고 할 수 있습니다. 4.7에서 <code>interruptRequestedUtc</code> : 다른 노드가 정지를 요청할 때 <code>null</code>를 중지 할 때 요청이 종료되거나 호스트가 이전됩니다. <a href="#/quartz-4.x/packages/http-api#continuations">↗ 후속 작업</a> <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#report-progress">↗ 보고서 진행 상황</a></p>
<ul>
<li>결과는 그룹에 의해 주문, 그 다음 이름, 각 페이지에. 실행 인스턴스는 실행 인스턴스 ID를 추가, 한 트리거는 한 번에 여러 실행를 가질 수 있기 때문에.</li>
<li>요청에 따라 가장 하나의 <code>name*</code> 필터에서; 더 많은 <code>400</code>입니다.</li>
<li>필터 텍스트는 리터럴, 와일드 카드가 아닙니다 : <code>50%</code> 일치 <code>?nameStartsWith=50%25</code>라는 캘린더.</li>
</ul>
<h3 id="fire-instances">Fire 인스턴스</h3>
<p><code>GET {ApiPath}/schedulers/{name}/jobs/fire-instances</code> 목록은, 작업-execution 컨텍스트가 아닙니다. 그것은 저장 백업, 그래서 지속점으로 전체 클러스터를 커버.</p>
<table>
<thead>
<tr>
<th><code>state</code></th>
<th>목록</th>
</tr>
</thead>
<tbody><tr>
<td>none (기본값)</td>
<td>실행 스레드행 (<code>Executing</code>)</td>
</tr>
<tr>
<td><code>Any</code></td>
<td>모든 것</td>
</tr>
<tr>
<td><code>Acquired</code></td>
<td>【특전】</td>
</tr>
<tr>
<td>다른 것</td>
<td><code>400</code></td>
</tr>
</tbody></table>
<p>UI의 동굴:</p>
<ul>
<li>veto가 적용될 때 <code>ITriggerListener</code> vetoes를 완료합니다. 그것은 저장 사이에서만 실행하고 veto 결정 기록될 수 있습니다.</li>
<li>탈출된 시간은 클럭 마이너스 <code>fireTimeUtc</code>이며, 실행 노드의 시계에 의해 작성되었습니다. 스쿠틀 시계를 사용하여 부정적인 수 있습니다. 0에 클램프.</li>
<li><code>scheduledFireTimeUtc</code>은 기록된 일정입니다. 불이 흘러나면 재개된 시간입니다. <code>fireTimeUtc</code>의 간격은 불이 떨어지지 않습니다.</li>
</ul>
<p><code>POST {ApiPath}/schedulers/{name}/jobs/interrupt/{fireInstanceId}</code>는 한 번의 실행를 중단합니다. <code>POST …/jobs/{group}/{name}/interrupt</code>는 모든 작업을 중단합니다.</p>
<table>
<thead>
<tr>
<th>실행는 켜집니다</th>
<th><code>applied: true</code>의 의미</th>
</tr>
</thead>
<tbody><tr>
<td>서버의 노드</td>
<td>토큰이 취소되었는지</td>
</tr>
<tr>
<td>클러스터화된 persistent 저장소(4.6)와 다른 노드</td>
<td>요청이 기록되었습니다. 노드는 다음 체크 인 후 토큰을 취소합니다.</td>
</tr>
</tbody></table>
<p><code>applied</code>은 일이 멈추지 않는다. 취소는 협력적이고, 1개의 체크에서 간격 안에 먼 1개의 땅입니다. 다른 노드에서 잉여를 알아보세요. 4.6 이전에는 서버에서 노드로 가졌다. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">↗ 다른 노드에서 실행 중인 작업 중단하기</a></p>
<h3 id="a-running-firing-s-log">실행된 서류의 로그</h3>
<p>4.9에서. <code>GET …/jobs/fire-instances/{fireInstanceId}/log?after=12&amp;take=500&amp;schedulerInstanceId=node-b</code>는 리더의 커서 이후에 실행되는 실행 스레드행 실행가 기록되었습니다. 그들은 <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">UseExecutionLogCapture()</a> 유지, 경로 봉사하는 과정에서 읽습니다, 실행는 실행. 실행이 <code>log</code>로 <code>GET …/history/executions/{entryId}</code>에 종료되면.</p>
<pre data-lang="json"><code>{
  "status": "Running",
  "schedulerInstanceId": "node-b",
  "entries": ["2026-11-24T10:00:01.000Z info Reports.ExportJob: Step 13 of 20"],
  "next": 13,
  "missed": 0,
  "hasMore": false
}</code></pre>
<table>
<thead>
<tr>
<th>Query</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>after</code></td>
<td>독자가 얼마나 많은 항목이 있습니다 : 마지막 대답의 <code>next</code>, 처음 <code>0</code>. 한 항목은 하나의 로그 호출이며 예외입니다.</td>
</tr>
<tr>
<td><code>take</code></td>
<td><code>500</code> 기본적으로 <code>1</code>에서 <code>1000</code>로, <code>MaxPageSize</code>는 적용되지 않습니다. 이 답변은 64 KB를 지나서 들어가는 항목의 앞에 정지되며, 적어도 하나의 항목을 운반합니다.</td>
</tr>
<tr>
<td><code>schedulerInstanceId</code></td>
<td>노드는 파이링의 행명입니다. 대상 클러스터는 노드를 혼자 묻습니다. <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th><code>status</code></th>
<th>언제</th>
<th><code>schedulerInstanceId</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Running</code></td>
<td>실행는 여기와 스케줄러 붙잡습니다; 아직 입장은 아직 <code>Running</code>입니다</td>
<td>이 노드</td>
</tr>
<tr>
<td><code>NotCaptured</code></td>
<td>실행는 여기와 스케줄러는 <code>UseExecutionLogCapture()</code>을 호출하지 않습니다.</td>
<td>이 노드</td>
</tr>
<tr>
<td><code>NotRunning</code></td>
<td>이 노드는 그 ID를 받지 않습니다. 종료되거나 다른 노드에서 실행</td>
<td>이 노드</td>
</tr>
<tr>
<td><code>Unreachable</code></td>
<td>저장소을 통해 대상: 이 프로세스는 실행되지 않습니다 <a href="#/quartz-4.x/packages/http-api#what-a-store-attached-target-serves">↗ 저장소에 넣는 대상이 어떤 의미</a></td>
<td><code>null</code></td>
</tr>
</tbody></table>
<ul>
<li><code>missed</code>은 캡처가 <code>after</code> <code>after</code>를 떨어졌다고 계산합니다. 이 읽기 전에 최신 <code>MaxLines</code> 및 <code>MaxBytes</code>를 유지합니다. <code>hasMore</code>는 더 많은 것을 수행 한이 대답보다 유지됩니다. 다시 지금 읽으십시오.</li>
<li><code>after</code> <code>0</code>, 또는 <code>take</code> 외부 1 10<code>0</code><code>0</code>, <code>400</code>입니다. 알 수없는 스케줄러는 <code>404</code>입니다. 실행 서류의 로그를 읽을 수없는 스케줄러는 호스트가 빌드하지 않았으므로 <code>501</code> naming <code>NotSupportedException</code>이 루트를 제공하지 않는 호스트 뒤에 대상입니다.</li>
<li><code>View</code>, <code>ReadOnly</code> API에 의해 제공. 캡처하는 스케줄러는 실행되는 실행 스레드행의 라인을 보여 주지 않을 수도, 여부 또는 역사를 유지.</li>
<li><code>HttpScheduler</code>는 이 것을 1개의 요구를 보냅니다. 4.9 이상 호스트는 문제 세부 사항없이 <code>404</code> 답변, 클라이언트는 <code>NotSupportedException</code>을 제기 : 아무것도 그 자리에서 읽을 수 없습니다. <code>501</code>는 호스트의 세부 사항과 <code>NotSupportedException</code>로 자랐습니다.</li>
</ul>
<p>헤더의 페이지에 전체 개체를 얻으려면, 키 다시 게시:</p>
<ul>
<li><code>POST {ApiPath}/schedulers/{name}/jobs/fetch</code>: 몸은 <code>{ "name": …, "group": … }</code>의 배열입니다; 일 세부사항을 돌려보내십시오;</li>
<li><code>POST {ApiPath}/schedulers/{name}/triggers/fetch</code>: 동일, 반환 트리거.</li>
</ul>
<p>미스 키는 응답에서 부패합니다. 통화 당 최대 1000 키. 이 읽기가 아닌 <code>GET</code> 노선입니다. <code>ReadOnly</code>는 그들을 봉사합니다. 서빙은 단지 읽습니다. <a href="#/quartz-4.x/packages/http-api#serving-reads-only">↗ 서빙 읽기 만</a></p>
<blockquote class="warn">
<p>4.x 목록에서 변경된 키를 반환하는 데 사용 된, 또는 <code>{ "names": [ … ] }</code> 그룹 및 캘린더 목록. 이제 모든 반환 페이지 봉투. <code>GET {ApiPath}/schedulers/{name}/triggers/groups/paused</code> 제거; <code>GET {ApiPath}/schedulers/{name}/triggers/groups?paused=true</code>를 사용.</p>
</blockquote>
<h2 id="cluster-nodes">클러스터 노드</h2>
<p><code>GET {ApiPath}/schedulers/{name}/nodes</code>은 스케줄러 노드를 반환합니다. 요청을 먼저 처리한 노드는 인스턴스 ID로 나머지를 id로 반환합니다. 그것은 페이지를 설정하지 않습니다.</p>
<pre data-lang="json"><code>[
  {
    "instanceId": "web-01",
    "lastCheckInUtc": "2026-08-26T09:14:57+00:00",
    "checkInInterval": "00:00:15",
    "state": "Alive",
    "isCurrentNode": true
  },
  {
    "instanceId": "web-02",
    "lastCheckInUtc": "2026-08-26T09:09:12+00:00",
    "checkInInterval": "00:00:15",
    "state": "Failed",
    "isCurrentNode": false
  }
]</code></pre>
<table>
<thead>
<tr>
<th><code>state</code></th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>Alive</code></td>
<td>이용안내</td>
</tr>
<tr>
<td><code>Overdue</code></td>
<td>체크 인을 미스로 설명합니다. 더 이상 아무것도.</td>
</tr>
<tr>
<td><code>Failed</code></td>
<td>저장소의 회복 청소는 그것의 in-flight 일 이상 가지고 갈 것입니다; 그 후에 더 이상 목록으로 만들어진 없습니다</td>
</tr>
</tbody></table>
<ul>
<li><code>checkInInterval</code>은 <code>TimeSpan</code>이며 노드가 구성 된 간격입니다.</li>
<li>저장이 없는 경우 <code>null</code>는 모두 체크인 역사(인 메모리 스토어, 또는 클러스터 없이 지속)를 유지하지 않습니다. 응답은 한 노드입니다: <code>isCurrentNode: true</code>, <code>Alive</code>, 시간 없음. <code>null</code>은 제로가 아닙니다. <code>DateTimeOffset.MinValue</code>로 돌아 가지 마십시오.</li>
<li>verdicts는 자신의 시계에 노드의 대답입니다. skewed Clocks 2 노드가 동의 할 수 있습니다.</li>
<li><code>GET {ApiPath}/schedulers/{name}/jobs/fire-instances</code>에 <code>schedulerInstanceId</code>에 가입하여 각 노드가 실행되는 것을 볼 수 있습니다.</li>
</ul>
<h2 id="the-event-stream">이벤트 스트림</h2>
<p><code>GET {ApiPath}/schedulers/{name}/events</code>는 서버가 중단된 이벤트로 스케줄러의 이벤트를 스트리밍합니다. 다른 프로세스에서 라이브 뷰에 사용: 대쉬보드, 터미널, 브라우저 <code>EventSource</code>. <a href="https://developer.mozilla.org/docs/Web/API/Server-sent_events">↗ server-sent events</a></p>
<pre data-lang="text"><code>event: JobExecuted
data: {"kind":"JobExecuted","schedulerName":"QuartzScheduler","schedulerInstanceId":"web-01","occurredAtUtc":"2026-09-12T10:30:00+00:00","jobKey":{"name":"nightly","group":"reports"},"triggerKey":{"name":"at-midnight","group":"reports"},"fireInstanceId":"fire-1","fireTimeUtc":"2026-09-12T10:29:55+00:00","runTime":"00:00:01.5000000","vetoed":false,"exceptionMessage":"the job threw","status":null,"message":null,"cause":null}
id: 7
</code></pre>
<ul>
<li><code>event:</code>은 이벤트의 종류이므로 독자는 패싱없이 친절 할 수 있습니다 : <code>EventSource.addEventListener("JobExecuted", …)</code>.</li>
<li><code>data:</code>은 API의 보통 JSON의 한 줄입니다.</li>
<li><code>id:</code>은이 스트림의 프레임을 계산합니다. 커서가 아닙니다. 아무것도 재생되지 않습니다.</li>
</ul>
<p>14의 종류:</p>
<table>
<thead>
<tr>
<th>Kind</th>
<th>무슨 일이 있었는지</th>
<th>공통 4를 넘어 Carries</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobExecuting</code></td>
<td>작업이 시작되었습니다.</td>
<td><code>jobKey</code>, <code>triggerKey</code>, <code>fireTimeUtc</code>, <code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>JobExecuted</code></td>
<td>완료된 작업, threw, 또는 그것의 앞에 vetoed</td>
<td><code>runTime</code>, <code>vetoed</code>, <code>exceptionMessage</code>과 동일하게</td>
</tr>
<tr>
<td><code>TriggerFired</code></td>
<td>트리거를 불었다.</td>
<td><code>triggerKey</code>, <code>jobKey</code>, <code>fireTimeUtc</code>, <code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>TriggerCompleted</code></td>
<td>완료된 서류</td>
<td>동일합니다.</td>
</tr>
<tr>
<td><code>TriggerMisfired</code></td>
<td>제출된 서류 및 제출 서류 제출</td>
<td><code>triggerKey</code>, <code>jobKey</code>; no <code>fireTimeUtc</code></td>
</tr>
<tr>
<td><code>TriggerPaused</code>, <code>TriggerResumed</code></td>
<td>트리거가 일시적으로 사용되거나 재시작되었다는 것</td>
<td><code>triggerKey</code></td>
</tr>
<tr>
<td><code>JobPaused</code>, <code>JobResumed</code></td>
<td>일, 그리고 모든 트리거 그 실행을 불에 익한, 일시 중지 또는 재개</td>
<td><code>jobKey</code></td>
</tr>
<tr>
<td><code>JobInterrupted</code></td>
<td>작업의 한 번의 실행가 중단되었습니다.</td>
<td><code>jobKey</code>, <code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>TriggerInError</code></td>
<td>트리거는 과실 상태를 입력; 그것은 재시동할 때까지 실행을 일으켜지 않을 것입니다</td>
<td><code>triggerKey</code></td>
</tr>
<tr>
<td><code>SchedulerStateChanged</code></td>
<td>한 노드의 스케줄러는 새로운 라이프사이클 상태를 입력했습니다.</td>
<td><code>status</code></td>
</tr>
<tr>
<td><code>SchedulerError</code></td>
<td>스케줄러가 오류를 처리했습니다.</td>
<td><code>message</code>, <code>cause</code> 및 <code>triggerKey</code> / <code>jobKey</code></td>
</tr>
<tr>
<td><code>Heartbeat</code></td>
<td>아무것도 설명합니다. 연결은 여전히 열려 있습니다.</td>
<td>아무것도 설명합니다. 아래를 참조하십시오.</td>
</tr>
</tbody></table>
<ul>
<li>모든 이벤트는 <code>kind</code>, 올리는 노드의 <code>schedulerName</code> 및 <code>schedulerInstanceId</code>, <code>occurredAtUtc</code>를 나타낸다. 클러스터에서 각 노드는 자체 이벤트를 올리는 것이므로, 인스턴스 ID는 피어의 로컬 이벤트를 알려준다.</li>
<li>모든 회원은 항상 존재합니다. 친절하게 <code>null</code>이 작동하지 않습니다.</li>
<li>나중에 릴리스는 친절 할 수 있습니다. 당신이 모르는 것을 건너 뛰십시오. <code>Quartz.HttpClient</code>은 4.4에서 작동합니다.</li>
</ul>
<p><strong>Heartbeats는 이벤트가 아닙니다.</strong> 스트림이 열릴 때 전송됩니다 (응답 헤더를 보내), 그 때 <a href="#/quartz-4.x/packages/http-api#configuration-options">EventStreamHeartbeatInterval</a> (구초)가 전송 아무것도 통과 할 때 하나. 그들은 거들 연결을 닫고 독자가 죽은 소켓에서 조용한 스케줄러를 알려줍니다. 독자는 그들을 떨어 뜨릴 수 있습니다. <code>Quartz.HttpClient</code>는.</p>
<p><strong>일단, 스트림이 열릴 때.</strong> <code>{schedulerName}</code> 의 루트 이름은 핸들러 앞에 <a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">SchedulerAuthorizationPolicy</a> 의 실행. 거부 콜러는 <code>403</code> 문제 세부 사항과 프레임을 가지고; 알 수없는 스케줄러 <code>404</code>를 가져옵니다. 개방형 스트림은 재 승인되지 않습니다. 닫고 다시 체크 권한을 다시 열 수 있습니다.</p>
<p>재플레이 없음, <code>Last-Event-ID</code> 없음. 구독은 나중에 이벤트를 가져옵니다. 다시 연결 후, 실행 기록에서 격차를 읽으십시오. <a href="#/quartz-4.x/packages/http-api#execution-history">↗ 실행의 역사</a></p>
<blockquote class="warn">
<p>역 프록시를 무시하면 버퍼링 프록시는 파열에 프레임을 전달하며, 심박수보다 더 짧은 시간의 운동은 연결을 절단합니다. nginx의 경우 <code>proxy_buffering off;</code>과 <code>proxy_read_timeout</code>를 이 루트의 심박수 간격으로 설정합니다. 응답은 이미 <code>Cache-Control: no-cache,no-store</code>와 <code>Content-Encoding: identity</code>를 보냅니다.</p>
</blockquote>
<p>.NET에서 <code>AddQuartzHttpClient</code>은 자체로 연결되는이 경로에 대한 독자를 등록합니다. <a href="#/quartz-4.x/packages/http-client#events">이벤트</a>를 참조하십시오.</p>
<h2 id="execution-history">실행의 역사</h2>
<p>작업 저장소는 예정된 것을 보유합니다. 무슨 일이 있었는지 (란, 얼마나 오래, 그것이 달성 된, 무슨 놓인지) 컨테이너의 <code>IExecutionHistoryStore</code>에, 8 개의 노선에 의해 제공:</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>Query</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/executions</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>schedulerInstanceId</code>, <code>jobContains</code>, <code>triggerContains</code>, <code>failedFinally</code>, <code>origin</code>, <code>exceptionType</code> 및 정확한 필터 <a href="#/quartz-4.x/packages/http-api#filtering-by-job-time-and-result">↗ 작업, 시간 및 결과에 의해 필터링</a></td>
<td>최신 실행의 페이지,</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/executions/{entryId}</code></td>
<td>아무도</td>
<td>하나의 실행, <code>log</code>, <code>input</code> 및 <code>items</code> 포함</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/misfires</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>schedulerInstanceId</code>, <code>triggerContains</code>, <code>jobGroup</code> + <code>jobName</code>, <code>triggerGroup</code> + <code>triggerName</code>, <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for"><code>reasons</code></a></td>
<td>새 페이지의 불, 가장 최근의 설명.</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/misfires/count</code></td>
<td><code>since</code> : <code>DateTimeOffset</code>, 필수.</td>
<td><code>{ "count": 3 }</code>, <code>Missed</code> 행만</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/job-status</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>failing</code></td>
<td>실행 상태의 페이지에 <a href="#/quartz-4.x/packages/http-api#job-run-status">↗ 작업 실행 상태</a></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/job-status/{jobGroup}/{jobName}</code></td>
<td>아무도</td>
<td>일의 실행 상태</td>
</tr>
<tr>
<td><code>POST {ApiPath}/schedulers/{name}/history/job-status/fetch</code></td>
<td>몸에 설명합니다 : <code>{ "jobs": [ { "name", "group" } ] }</code>.</td>
<td>그 작업의 상태</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/trigger-status</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>failing</code></td>
<td>트리거의 페이지가 상태를 실행하는 것 <a href="#/quartz-4.x/packages/http-api#trigger-run-status">↗ Trigger run 상태</a></td>
</tr>
<tr>
<td><code>POST {ApiPath}/schedulers/{name}/history/trigger-status/fetch</code></td>
<td>몸에 설명합니다 : <code>{ "triggers": [ { "name", "group" } ] }</code>.</td>
<td>그 트리거의 상태</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/statistics</code></td>
<td>목록 필터, <code>jobGroup</code> 혼자, <code>bucket</code></td>
<td><a href="#/quartz-4.x/packages/http-api#run-statistics">물통 당 실행</a></td>
</tr>
</tbody></table>
<pre data-lang="json"><code>{
  "items": [
    {
      "schedulerInstanceId": "web-01",
      "jobGroup": "billing",
      "jobName": "release-stale",
      "triggerGroup": "billing",
      "triggerName": "hourly",
      "firedAtUtc": "2026-08-26T00:00:00+00:00",
      "duration": "00:00:00.2500000",
      "succeeded": true,
      "exceptionMessage": null,
      "retryAttempt": 0,
      "retryScheduled": false,
      "entryId": "8c3f2a0e5b7d4f1a9e6c2d4b8a0f3e71",
      "log": null,
      "result": "Skipped",
      "summary": "no stale reservations",
      "metrics": { "scanned": 1200, "released": 0 },
      "manual": false,
      "fireInstanceId": "web-01-17",
      "input": null,
      "inputTooLarge": false,
      "dueTimeUtc": "2026-08-25T23:59:58+00:00",
      "startDelay": "00:00:02",
      "origin": "Schedule",
      "exceptionType": null
    }
  ],
  "hasMore": false,
  "totalCount": 1
}</code></pre>
<ul>
<li>행은 노드의 ID를 수행, 스케줄러 이름 (이 루트는). <code>schedulerInstanceId</code>는 하나의 노드로 축소합니다.</li>
<li><code>entryId</code>은 <code>…/history/executions/{entryId}</code>의 행을 명명합니다. <code>log</code> 및 <code>input</code>는 모든 목록 행에 <code>null</code>입니다. 그 경로는 작업 로그와 그 기록 레코드 입력을 캡처 할 때, 그 경로가 운반합니다. <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">↗ 작업의 로그 라인을 유지</a> <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">↗ 실행의 입력을 기록합니다</a></li>
<li><code>jobContains</code>과 <code>triggerContains</code>는 키 그룹, 이름, <code>group.name</code>, 케이스에 민감하게 일치합니다.</li>
<li><code>failedFinally=true</code>은 재조합되지 않은 실패를 나열합니다. <code>false</code>, 다른 모든 것.</li>
<li>Paging는 <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">MaxPageSize</a>에 의해 경계되는 보통 봉투를 이용합니다.</li>
</ul>
<p>4.4에서 실행되는 것은 무엇입니까. <a href="#/quartz-4.x/how-tos/job-outcomes">작업 결과</a>를 참조하십시오.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>result</code></td>
<td><code>Succeeded</code>, <code>Failed</code>, <code>Cancelled</code> 또는 <code>Skipped</code>; 4.4 이전에 작성된 행에 <code>null</code></td>
</tr>
<tr>
<td><code>summary</code></td>
<td>작업의 한 줄 또는 <code>null</code></td>
</tr>
<tr>
<td><code>metrics</code></td>
<td>JSON 객체 또는 <code>null</code>. <code>HttpExecutionHistoryStore</code>는 텍스트로 다시 읽습니다.</td>
</tr>
<tr>
<td><code>manual</code></td>
<td><code>true</code>을 실행하는 <code>TriggerJob</code></td>
</tr>
<tr>
<td><code>fireInstanceId</code></td>
<td>의 id, 그것의 경간과 로그 범위에</td>
</tr>
<tr>
<td><code>input</code></td>
<td>런의 입력, <code>…/history/executions/{entryId}</code>에서만; <code>null</code> 아무도 기록되었을 때</td>
</tr>
<tr>
<td><code>inputTooLarge</code></td>
<td><code>true</code> 입력이 역사의 캡 이상이었을 때, 유지하지</td>
</tr>
</tbody></table>
<p>4.3 클라이언트는 7명의 일원을 무시하고, 4.3 주인은 아무도를 보냅니다: 그것의 줄에는 입력이 없습니다.</p>
<p>실행이 된 경우, 어떻게 시작되고 왜 ran, 4.9에서. 실행 역사와 실행을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></p>
<table>
<thead>
<tr>
<th>회원</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>dueTimeUtc</code></td>
<td>실행이 인해되었을 때: 발생이 역할을하는 경우, 그래서 백필은 구멍이 되었을 때, 그리고 그 발생이 있었다 때 재부가; <code>null</code> 행에 4.9</td>
</tr>
<tr>
<td><code>startDelay</code></td>
<td>시작된 실행의 작업이 늦어지게되는 방법, 시도가 호출 될 때까지 인해 발생했을 때; <code>null</code> 행에 4.9</td>
</tr>
<tr>
<td><code>origin</code></td>
<td><code>Schedule</code>, <code>Manual</code> 또는 <code>Backfill</code>; <code>null</code>는 4.9 전에 작성된 행에</td>
</tr>
<tr>
<td><code>exceptionType</code></td>
<td>작업의 유형의 전체 이름 threw; <code>null</code> 의 행에 4.9, 그리고 의 실행에 던지지 않았다</td>
</tr>
</tbody></table>
<p>4.8 클라이언트는 4명의 회원을 무시하고 4.8 주인은 아무도를 보냅니다.</p>
<p>누가 실행에 대해 물었다, 4.10에서: <code>requestedBy</code>, 사용자 이름 또는 애플리케이션의 자신의 감사 입력 id, 매뉴얼 또는 백필 실행; <code>null</code> 예정 실행에, 한 아무도 이름을 입력하고, 4.10 전에 작성된 행에. 누가 런을 요청합니다. <a href="#/quartz-4.x/how-tos/one-off-job#who-asked-for-the-run">↗ 누가 실행에 대해 물었다</a></p>
<p>4.10에서 각 항목에 대해 달성 된 실행은 무엇입니까. <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">보고서 항목</a>을 참조하십시오.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>itemCount</code></td>
<td>얼마나 많은 항목이보고, 모든 것; <code>null</code>는 항목이없고, 4.10 전에 기록 된 행에</td>
</tr>
<tr>
<td><code>failedItemCount</code></td>
<td>실패 한 몇 가지를 설명합니다. <code>null</code>는 <code>itemCount</code>입니다.</td>
</tr>
<tr>
<td><code>items</code></td>
<td>아이템은 <code>…/history/executions/{entryId}</code>에서만 처음 실패했습니다. <code>[{ "key": "acme", "result": "Failed", "message": "timed out" }]</code>; <code>null</code>는 모든 목록 행에</td>
</tr>
</tbody></table>
<ul>
<li><code>items</code>의 길이의 <code>itemCount</code>은 16 KB에 맞는 <code>items</code>만 유지됩니다.</li>
<li>4.9 클라이언트는 3 명의 회원을 무시하고 4.9 호스트는 아무도를 보냅니다. <code>HttpExecutionHistoryStore</code>은 <code>result</code>의 새로운 호스트 이름과 그것을 한 번에 로그를하지 않는 항목을 나타냅니다.</li>
</ul>
<p><code>input</code>로 다시 실패를 실행하려면 <code>POST …/jobs/{jobGroup}/{jobName}/trigger</code>과 <code>input</code>가 <code>QRTZ_JOB_INPUT</code> 키의 <code>JobDataMap</code>. 대쉬보드는 <code>AddQuartzHttpClient</code>를 통해 이것을 합니다.</p>
<h3 id="filtering-by-job-time-and-result">작업, 시간 및 결과에 의해 필터링</h3>
<p><code>…/history/executions</code>에서, 4.4에서 행이 그렇지 않으면 말한다:</p>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>jobGroup</code>과 <code>jobName</code></td>
<td>정확히 하나의 작업. 둘 다 또는도; 혼자는 <code>400</code></td>
</tr>
<tr>
<td><code>triggerGroup</code>과 <code>triggerName</code></td>
<td>한 트리거는 정확히. 둘 다 또는도; 혼자는 <code>400</code>입니다. 4.6에서</td>
</tr>
<tr>
<td><code>includeBackfills</code></td>
<td><code>true</code>: 트리거와 슬롯은 그 자체의 트리거 아래 실행, 그것에 대해 <a href="#/quartz-4.x/how-tos/backfill">backfilled</a>. 트리거없이 무시. 4.9에서</td>
</tr>
<tr>
<td><code>fireInstanceId</code></td>
<td>정확히 하나의 실행를 설명합니다 : <code>?fireInstanceId=web-01-17</code>. 4.6에서.</td>
</tr>
<tr>
<td><code>firedFrom</code></td>
<td><code>DateTimeOffset</code>을 통해 불</td>
</tr>
<tr>
<td><code>firedBefore</code></td>
<td>전, 독점에 실행을 붙였다.</td>
</tr>
<tr>
<td><code>results</code></td>
<td>세트의 결과 : <code>?results=Failed,Cancelled</code> 또는 <code>?results=Failed&amp;results=Cancelled</code>. 4.4의 경기 <code>Succeeded</code> 또는 <code>Failed</code>의 행 이전</td>
</tr>
<tr>
<td><code>origin</code></td>
<td>1 개 원산지를 설명합니다. <code>?origin=Backfill</code>. 4.9에서.</td>
</tr>
<tr>
<td><code>exceptionType</code></td>
<td>한 예외 유형의 실패, 정확히 일치하여 전체 이름: <code>?exceptionType=System.InvalidOperationException</code>. 에서 4.9</td>
</tr>
<tr>
<td><code>failedItems</code></td>
<td><code>true</code>: 적어도 하나의 실패 항목과 함께 실행, 어떤 결과; <code>false</code>: 다른 사람, 그들 중 아무 항목도 실행. <code>true</code> 또는 <code>false</code>는 <code>400</code>. 에서 4.10</td>
</tr>
</tbody></table>
<ul>
<li>결과가 <code>400</code>이 아닌 이름은, 그 중 하나 이름을 명명합니다. 기원이 <code>400</code>이 아닌 이름은 그 중 하나에 이름을 붙입니다.</li>
<li><code>jobGroup</code> 및 <code>jobName</code>, <code>triggerGroup</code> 및 <code>triggerName</code> <code>includeBackfills</code>, 좁은 <code>…/history/misfires</code>.</li>
<li>4.4 이전 호스트는이 매개 변수를 무시하고, 4.6의 앞에 하나 트리거와 실행를 무시, 4.9의 기원, 예외 유형 및 <code>includeBackfills</code>, 그리고 4.10 <code>failedItems</code>의 앞에 하나; 각 답변 각 행. <code>HttpExecutionHistoryStore</code>는 <code>GET {ApiPath}/schedulers/{name}</code>의 호스트 버전이 첫 번째 필터링 읽기 전에 읽고 필터링 대신 이전 호스트에 <code>NotSupportedException</code>를 던집니다.</li>
</ul>
<h3 id="vetoes-are-listed-when-asked-for">Vetoes가 요청할 때 나열됩니다</h3>
<p><code>…/history/misfires</code>은 <code>Missed</code> 및 <code>Overlap</code> 행을 <code>reasons</code> 이름을 다른 사람으로 구분합니다.</p>
<pre data-lang="http"><code>GET /quartz-api/schedulers/QuartzScheduler/history/misfires?reasons=Missed,Overlap,Vetoed</code></pre>
<ul>
<li>4.3 클라이언트는 <code>Vetoed</code>가없는 enum을 통해 <code>reason</code>을 읽었으며, 그 행은 전체 목록이 실패했습니다. 기본값은 4.4 호스트에 대해 작업하는 클라이언트를 유지합니다.</li>
<li>4.4 클라이언트 이름은 모든 이유를 읽을 수 있습니다. <code>HttpExecutionHistoryStore</code> 및 대시보드가됩니다.</li>
<li><code>…/history/misfires/count</code>는 <code>Missed</code> 행만, 이전으로 계산합니다.</li>
</ul>
<h3 id="job-run-status">작업 실행 상태</h3>
<p>4.4에서. 작업 당 상태, 저장소 기록을 실행하는 모든 실행에서 접혀, 그래서 그것은 행을 능숙. 작업의 상태를 읽으십시오. <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">↗ 작업의 상태를 읽습니다</a></p>
<pre data-lang="json"><code>{
  "job": { "name": "release-stale", "group": "billing" },
  "lastFiredAtUtc": "2026-08-26T12:00:00+00:00",
  "lastResult": "Failed",
  "lastDuration": "00:00:00.2500000",
  "lastSchedulerInstanceId": "web-01",
  "lastEntryId": "3f2a0e5b7d4f1a9e",
  "lastSummary": null,
  "lastSucceededAtUtc": "2026-08-26T11:00:00+00:00",
  "lastFailedAtUtc": "2026-08-26T12:00:00+00:00",
  "lastFailureMessage": "the job threw",
  "consecutiveFailures": 1,
  "runCount": 2,
  "failureCount": 1,
  "firstFiredAtUtc": "2026-08-26T11:00:00+00:00"
}</code></pre>
<table>
<thead>
<tr>
<th>노선</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/history/job-status</code></td>
<td>작업 그룹에 의해 페이지, 그 이름. <code>?failing=true</code> 목록 <code>consecutiveFailures &gt; 0</code>; <code>false</code>, 나머지</td>
</tr>
<tr>
<td><code>GET …/history/job-status/{jobGroup}/{jobName}</code></td>
<td>1개의 상태; <code>404</code>는 때 런타임 기록될 때 문제 세부사항을 가진</td>
</tr>
<tr>
<td><code>POST …/history/job-status/fetch</code></td>
<td>가장 1000명 이상의 작업를 보유하고 있는 상태입니다. 기록된 실행 없이 작업이 부당합니다. <code>ReadOnly</code>이 읽을 때, 봉사합니다.</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>사례</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>저장소은 상태를 유지하지 않습니다 (하나 <code>IDashboardHistoryStore</code> 자신의)</td>
<td><code>501</code>, <code>Quartz-ExceptionType: NotSupportedException</code>, <code>detail</code>로 저장의 이유</td>
</tr>
<tr>
<td>4.4 이전의 호스트</td>
<td><code>404</code> 문제 세부 사항없이 설명합니다 : 그런 루트가 없습니다.</td>
</tr>
</tbody></table>
<p><code>HttpExecutionHistoryStore</code>는 <code>NotSupportedException</code>를 둘 다에 올리고 있습니다.</p>
<h3 id="trigger-run-status">Trigger run 상태</h3>
<p>4.9에서. <code>trigger</code> 당 상태, <code>job</code> 상태의 구성원과 <code>trigger</code> <code>job</code>. <code>trigger</code>의 상태를 읽으십시오. <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-trigger-s-status">↗ 트리거의 상태를 읽습니다</a></p>
<table>
<thead>
<tr>
<th>노선</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/history/trigger-status</code></td>
<td>트리거 그룹에 의해 페이지, 그 이름. <code>?failing=true</code> 목록 <code>consecutiveFailures &gt; 0</code>; <code>false</code>, 나머지</td>
</tr>
<tr>
<td><code>POST …/history/trigger-status/fetch</code></td>
<td>가장 1000에서 이름 된 트리거의 상태; 기록 된 실행이없는 트리거는 부패입니다. 읽기, <code>ReadOnly</code> 때 제공</td>
</tr>
</tbody></table>
<p><code>501</code>을 상기로 유지하지 않는 저장소. 4.9의 답변 <code>404</code> 문제 세부 사항없이 호스트.</p>
<p><code>AddQuartzHttpApi()</code>는 이력을 기록합니다. 내부에서 <code>AddQuartzExecutionHistory()</code>를 호출해 컨테이너의 스케줄러마다 기록기 하나를 설치합니다. 기존 대시보드처럼 보관 기간과 개수를 제한한 메모리 저장소에 이력을 보관합니다. 기록하지 않으려면 다음과 같이 설정하세요.</p>
<pre data-lang="csharp"><code>services.AddQuartzExecutionHistory(options =&gt; options.MaxEntriesPerScheduler = 0);</code></pre>
<p><strong>지속 가능한 저장소의 스케줄러는 데이터베이스의 역사를 유지할 수 있습니다.</strong> <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">UsePersistentStore(store =&gt; store.UseExecutionHistory())</a>은 <code>QRTZ_EXECUTION_HISTORY</code> 및 <code>QRTZ_MISFIRE_HISTORY</code>에 모두 피드를 작성합니다. 그들은 재시작을 살아남고 전체 클러스터는 한 역사가 적어, 그래서 모든 노드에 대한 경로가 응답합니다.</p>
<p>어떤 경로가 읽는 것은 대쉬보드의 규칙을 따릅니다: <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></p>
<ul>
<li><code>UseExecutionHistory()</code>라는 이름의 스케줄러 : 자체 데이터베이스;</li>
<li>다른 스케줄러: 콘테이너의 공유 저장소;</li>
<li>저장 위치 창: 데이터베이스는 창에. 그 저장이 역사를 유지하지 않는 경우, 경로는 <code>400</code> 대시보드의 설명, 빈 페이지. <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></li>
</ul>
<p>다른 역사를 유지하기 위해 <code>AddQuartzHttpApi()</code> 이전에 자신의 <code>IExecutionHistoryStore</code>을 등록하십시오. 배송 등록은 <code>TryAdd</code>이고 <code>UseExecutionHistory()</code>는 기본 인 메모리만 대체합니다. 동일한 프로세스의 대시보드는 동일한 저장소를 읽습니다. 가게가 읽는 <code>NotSupportedException</code>를 던질 때, 모든 역사 경로는 <code>501</code> naming <code>NotSupportedException</code>를 <code>detail</code>로 저장합니다. <code>HttpExecutionHistoryStore</code>은 <code>NotSupportedException</code>로 다시 인상한다.</p>
<h3 id="jobs-that-need-attention">관심을 필요로하는 작업</h3>
<p>4.10에서. 호스트 프로세스의 <code>scheduler.GetJobHealth()</code> 답변 : 실패하는 각 작업, <code>ERROR</code>의 트리거가 있거나, 그것을 선언 한 창 내에서 성공하지 않은 이유. 주의해야 할 작업 보기. <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></p>
<table>
<thead>
<tr>
<th>노선</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/jobs/health</code></td>
<td>주의해야 할 작업, 먼저 자, 그 그룹과 이름. 절대로 건강: 어떻게 페이지의 작업은, 모든 작업의 그것, fetch's</td>
</tr>
<tr>
<td><code>POST …/jobs/health/fetch</code></td>
<td>Body <code>{ "jobs": [ { "name", "group" } ], "includeHealthy": false }</code>, 대부분의 1000 작업; <code>true</code>는 그들도 건강에 응답. 읽기, <code>ReadOnly</code> 때 봉사</td>
</tr>
</tbody></table>
<pre data-lang="json"><code>[
  {
    "job": { "name": "nightly-report", "group": "reports" },
    "status": "Unhealthy",
    "reasons": [
      {
        "kind": "NoSuccessWithin",
        "status": "Unhealthy",
        "consecutiveFailures": 0,
        "succeededWithin": "1.02:00:00",
        "lastSucceededAtUtc": "2026-11-30T01:00:00+00:00",
        "judgedFromUtc": "2026-11-30T01:00:00+00:00"
      }
    ],
    "requirement": { "within": "1.02:00:00", "status": "Unhealthy" },
    "runStatus": { "job": { "name": "nightly-report", "group": "reports" }, "lastResult": "Succeeded" }
  }
]</code></pre>
<ul>
<li><code>status</code>과 <code>kind</code>는 이름으로 여행합니다. <code>kind</code> 독자는 더 새로운 호스트에서 제공되지 않습니다. 그것을 떠나십시오.</li>
<li><code>runStatus</code>은 작업 실행 상태는 버락에서 만들어진 (cut short above), <code>null</code>는 기록한 달리기 없이. <code>requirement</code>는 <code>null</code>는 창에 붙지 않는 일에 붙들기를 위한 일입니다. <a href="#/quartz-4.x/packages/http-api#job-run-status">↗ 작업 실행 상태</a></li>
<li>호스트는 자체 상태 검사 요구 사항과 그 자체의 첫 번째 평가 순간을 판단합니다.</li>
</ul>
<table>
<thead>
<tr>
<th>사례</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>역사는 per-job 상태를 유지하지 않습니다.</td>
<td><code>501</code>, <code>Quartz-ExceptionType: NotSupportedException</code></td>
</tr>
<tr>
<td>4.10 이전에 호스트</td>
<td><code>404</code>는 문제 세부 사항없이 목록; <code>404</code> 또는 <code>405</code>에서 fetch</td>
</tr>
</tbody></table>
<p><code>HttpScheduler</code>은 <code>NotSupportedException</code>를 모든 3개로 올리고 있습니다.</p>
<h3 id="run-statistics">실행 통계</h3>
<p>4.4부터. 스케줄러는 결과적으로 계산되며, 불 시간의 물통당 시간마다 시간화됩니다. 카운트가 시간 동안 실행됩니다. <a href="#/quartz-4.x/how-tos/job-outcomes#count-runs-over-time">↗ 카운트가 시간 이상 실행</a></p>
<pre data-lang="http"><code>GET /quartz-api/schedulers/QuartzScheduler/history/statistics?jobGroup=billing&amp;jobName=release-stale&amp;firedFrom=2026-08-26T10:00:00Z&amp;bucket=01:00:00</code></pre>
<pre data-lang="json"><code>{
  "bucketSize": "01:00:00",
  "buckets": [
    {
      "startUtc": "2026-08-26T10:00:00+00:00",
      "runCount": 2,
      "succeededCount": 1,
      "failedCount": 1,
      "cancelledCount": 0,
      "skippedCount": 0,
      "p50Duration": "00:00:00.2000000",
      "p95Duration": "00:00:00.2900000",
      "maxDuration": "00:00:00.3000000"
    }
  ],
  "truncated": false
}</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>schedulerInstanceId</code>, <code>jobContains</code>, <code>triggerContains</code>, <code>failedFinally</code>, <code>triggerGroup</code> + <code>triggerName</code>, <code>includeBackfills</code>, <code>fireInstanceId</code>, <code>firedFrom</code>, <code>firedBefore</code>, <code>results</code></td>
<td><code>…/history/executions</code>에</td>
</tr>
<tr>
<td><code>jobGroup</code>과 <code>jobName</code></td>
<td>한 일 정확히. <code>jobGroup</code> 혼자 그룹을 계산; <code>jobName</code> 혼자 <code>400</code></td>
</tr>
<tr>
<td><code>bucket</code></td>
<td><code>TimeSpan</code>: <code>01:00:00</code>는 복부 때, <code>1.00:00:00</code>는 하루에. <code>00:01:00</code>의 밑에 <code>400</code>입니다</td>
</tr>
</tbody></table>
<ul>
<li><code>bucket</code>은 <code>bucket</code>의 전체 다중에서 시작합니다. 한 시간, 한 시간 중반 UTC. 실행이 끝나지 않는 한.</li>
<li><code>truncated</code>은 <code>true</code>입니다. 호스트의 저장소가 줄 제한으로 계산을 중단했을 때; 배송된 저장소은 절대로하지 않습니다.</li>
</ul>
<table>
<thead>
<tr>
<th>사례</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>저장소이 계산할 수 없습니다.</td>
<td><code>501</code>, <code>Quartz-ExceptionType: NotSupportedException</code></td>
</tr>
<tr>
<td>4.4 이전의 호스트</td>
<td><code>404</code> 문제 세부 사항없이 설명합니다 : 그런 루트가 없습니다.</td>
</tr>
</tbody></table>
<p><code>HttpExecutionHistoryStore</code>은 호스트의 버전이 먼저 읽고 4.4 이전에 호스트를 요청하지 않습니다. 그것은 그 호스트에 대한 <code>NotSupportedException</code>를 제기하고 위의 두 답변을 위해.</p>
<h2 id="pause-and-resume-report-what-they-did">일시 중지 및 이력서는 그들이 한 것을보고</h2>
<p>모든 단일 키 뮤테이션은 no-op 답변 <code>{ "applied": … }</code>이 될 수 있습니다.</p>
<ul>
<li><code>POST …/jobs/{group}/{name}/pause</code>, <code>…/resume</code></li>
<li><code>POST …/triggers/{group}/{name}/pause</code>, <code>…/resume</code></li>
<li><code>POST …/triggers/{group}/{name}/reset-from-error-state</code></li>
<li><code>POST …/triggers/{group}/{name}/unschedule</code></li>
<li><code>POST …/jobs/{group}/{name}/interrupt</code>, <code>POST …/jobs/interrupt/{fireInstanceId}</code></li>
<li><code>DELETE …/jobs/{group}/{name}</code></li>
<li><code>DELETE …/calendars/{name}</code></li>
</ul>
<pre data-lang="json"><code>{ "applied": true }</code></pre>
<p><code>applied</code>은 <code>false</code>는 키가 존재하지 않거나 변경되지 않을 때 (포용된 트리거를 사용, 일시 중지하지 않은 것을 재조정하지 않은 것, 오류 상태에 하나가 아닌). <code>POST …/jobs/delete</code> 및 <code>POST …/triggers/unschedule</code> 키 세트를 가져와 키와 답변을 모든 키 세트 양식과 같습니다. <a href="#/quartz-4.x/packages/http-api#a-whole-set-of-keys-in-one-call">↗ 한 개의 호출에 키의 전체 세트</a></p>
<p>그룹 - 매처 양식, <code>POST …/jobs/pause</code>, <code>…/jobs/resume</code>, <code>…/triggers/pause</code> 및 <code>…/triggers/resume</code>, <code>PauseJobGroups</code>, <code>ResumeJobGroups</code>, <code>PauseTriggerGroups</code> 및 <code>ResumeTriggerGroups</code>의 와이어 형태입니다. 그들은 그들이 기록 된 그룹을 반환합니다.</p>
<pre data-lang="json"><code>{ "groups": [ "reporting", "imports" ] }</code></pre>
<p><code>…/keys/pause</code>과 <code>…/keys/resume</code> 경로는 그 외에는 이동 키를 반환합니다.</p>
<h3 id="a-pause-can-say-why">일시 중지는 왜 말할 수 있습니다</h3>
<p>4.3에서. 이 노선은 옵션의 몸을 가지고:</p>
<ul>
<li><code>POST …/triggers/{group}/{name}/pause</code>, <code>…/triggers/pause</code></li>
<li><code>POST …/jobs/{group}/{name}/pause</code>, <code>…/jobs/pause</code></li>
<li><code>POST {ApiPath}/schedulers/{name}/pause-all</code></li>
</ul>
<pre data-lang="json"><code>{ "reason": "vendor API is down until 18:00", "requestedBy": "alice" }</code></pre>
<ul>
<li>몸은 4.2 클라이언트가 쉼입니다. 그것은 reasonless <code>IScheduler</code> 회원에게 전화하고, 아무것도 기록하고, 콜러를 명하지 않습니다.</li>
<li>두 멤버 모두 선택 사항입니다. 몸과 <code>requestedBy</code> 왼쪽은 정통 사용자 이름, 한 개의 뮤테이션 감사 로그입니다. <a href="#/quartz-4.x/packages/http-api#production-hardening">↗ 생산 경화</a></li>
<li>아무것도하지 않는 신체 (무엇이 아니, 요구가 없음, 아무도 정통)은 무소한 일시적이다.</li>
</ul>
<p>4.4에서 키 세트 <code>POST …/triggers/keys/pause</code> 및 <code>…/jobs/keys/pause</code> 키 옆에 동일한 두 개의 구성원을 가지고:</p>
<pre data-lang="json"><code>{ "triggers": [ { "name": "nightly", "group": "reports" } ], "reason": "vendor API is down until 18:00" }</code></pre>
<ul>
<li><code>reason</code> 또는 <code>requestedBy</code>가 정통 통화로도 무소한 일시 중지가 없습니다. 그것은 모든 4.3 클라이언트가 보낸 몸입니다, 그래서 그것은 텔러의 이름으로 넣어하지 않습니다.</li>
<li><code>requestedBy</code>이 왼쪽으로는 정통 사용자 이름입니다.</li>
<li>4.3 호스트는 키를 읽고 나머지를 무시하므로 이유없이 설정을 일시 중지합니다.</li>
</ul>
<p>기록은 <code>pause</code>로 다시 읽습니다:</p>
<table>
<thead>
<tr>
<th>어디</th>
<th>회원</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/triggers/{group}/{name}/state</code></td>
<td><code>"pause"</code>: 트리거의 기록은 <code>Paused</code>, 다른 <code>null</code>입니다.</td>
</tr>
<tr>
<td><code>GET …/triggers/groups/{group}/paused</code>, <code>…/jobs/groups/{group}/paused</code></td>
<td><code>"pause"</code>: 그룹의 기록이 일시적으로 쓰여져 다른 <code>null</code></td>
</tr>
<tr>
<td>트리거 목록 헤더</td>
<td><code>"pause"</code> : 트리거의 자체 기록, 다른 <code>null</code></td>
</tr>
</tbody></table>
<pre data-lang="json"><code>{
  "state": "Paused",
  "pause": {
    "reason": "vendor API is down until 18:00",
    "requestedBy": "alice",
    "pausedAtUtc": "2031-06-17T10:00:00+00:00"
  }
}</code></pre>
<p><code>pause</code>은 <code>null</code>입니다. <code>pause</code>은 아무것도 말했다; 기록에서, 하나의 텍스트는 <code>null</code>이 될 수 있습니다. 4.2 클라이언트는 <code>pause</code>을 무시합니다; 4.2 호스트는 몸을 무시합니다. Reason과 Pausing을 참조하십시오. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">↗ 사유를 기록하며 일시 중지하기</a></p>
<h3 id="a-trigger-can-be-scheduled-paused">트리거가 예정된 일시 중지 될 수 있습니다</h3>
<p>4.4에서. <code>…/triggers/schedule</code>과 <code>…/triggers/schedule-multiple</code> 몸은 <code>ScheduleJobOptions</code>의 구성원을 가져 와서 트리거를 저장합니다.</p>
<pre data-lang="http"><code>POST /quartz-api/schedulers/core/triggers/schedule
Content-Type: application/json

{ "trigger": { … }, "job": { … }, "pauseReason": "awaiting approval", "pauseRequestedBy": "alice" }</code></pre>
<table>
<thead>
<tr>
<th>회원</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>paused</code></td>
<td>트리거를 일시적으로 저장합니다. 텍스트가 너무나 설정하면</td>
</tr>
<tr>
<td><code>pauseReason</code></td>
<td>기록의 <code>reason</code></td>
</tr>
<tr>
<td><code>pauseRequestedBy</code></td>
<td>레코드 <code>requestedBy</code>. 이유가 나와 왼쪽은 정통 사용자 이름입니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>paused</code>은 텍스트가 무소한 일시 중지, 정통 통화로도.</li>
<li><code>onConflict</code>은 <code>400</code> : <code>ScheduleTrigger</code>는 옵션이 없습니다.</li>
<li>4.3 호스트는 모든 세 가지를 무시하고 트리거를 사용하지 않는 저장합니다. <code>AddQuartzHttpClient</code>은 호스트의 버전을 먼저 읽고 4.4보다 1 세 이상 <code>NotSupportedException</code>를 던져, 아무것도 보내.</li>
</ul>
<p><a href="#/quartz-4.x/how-tos/pausing-with-a-reason#scheduling-a-trigger-paused">트리거 일시 중지</a>를 참조하십시오.</p>
<h3 id="a-reschedule-can-keep-a-pause">재조정을 계속할 수 있습니다</h3>
<p>4.11에서. <code>…/reschedule</code> 몸은 <code>newTrigger</code> 옆에 <code>RescheduleJobOptions</code>의 구성원을 가지고 있습니다.</p>
<pre data-lang="http"><code>POST /quartz-api/schedulers/core/triggers/reports/nightly/reschedule
Content-Type: application/json

{ "newTrigger": { … }, "keepPause": true }</code></pre>
<table>
<thead>
<tr>
<th>회원</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>keepPause</code></td>
<td>트리거가 일시적으로 일시적으로 중지되면, 그 기록과 함께 교체 일시 중지 : 그 이유, 누가 물었을 때</td>
</tr>
<tr>
<td><code>paused</code></td>
<td>교체 일시 중지를 저장, 트리거가 대체 된 것. <code>keepPause</code> 이상 승리. 어느 텍스트도 설정</td>
</tr>
<tr>
<td><code>pauseReason</code></td>
<td>기록의 <code>reason</code></td>
</tr>
<tr>
<td><code>pauseRequestedBy</code></td>
<td>레코드 <code>requestedBy</code>. 이유가 나와 왼쪽은 정통 사용자 이름입니다.</td>
</tr>
</tbody></table>
<ul>
<li>호스트의 저장소은 대체로 <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">일시 중지</a>를 결정합니다. 일시 중지를 계속하십시오.</li>
<li>4.11 세 이상 호스트는 모든 4를 무시하고 교체는 그 그룹이 그것을주는 상태를 걸립니다. <code>AddQuartzHttpClient</code>은 호스트의 버전이 먼저 읽고, 이전 호스트에 대한 일시 중지를 분리 통화에 보관합니다. 일시 중지, 재스케일, 일시 중지 등을 읽습니다.</li>
</ul>
<h3 id="a-whole-set-of-keys-in-one-call">한 개의 호출에 키의 전체 세트</h3>
<p>키 세트 양식은 한 가지 요청에 많은 키를 가져다 (한 라운드 여행과 하나의 스케줄 신호) 그들은 적용 키와 대답 :</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Body</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST …/jobs/keys/pause</code>, <code>…/jobs/keys/resume</code></td>
<td><code>{ "jobs": [ { "name": …, "group": … } ] }</code>을 설명합니다. 일시 중지는 <code>reason</code>, <code>requestedBy</code>을 추가 할 수 있습니다. <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">↗ 일시 중지는 왜 말할 수 있습니다</a></td>
<td><code>{ "jobs": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/keys/pause</code>, <code>…/triggers/keys/resume</code></td>
<td><code>{ "triggers": [ { "name": …, "group": … } ] }</code>을 설명합니다. 일시 중지는 <code>reason</code>, <code>requestedBy</code>을 추가 할 수 있습니다.</td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/keys/reset-from-error-state</code></td>
<td><code>{ "triggers": [ … ] }</code></td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/jobs/delete</code></td>
<td><code>{ "jobs": [ { "name": …, "group": … } ] }</code></td>
<td><code>{ "jobs": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/unschedule</code></td>
<td><code>{ "triggers": [ { "name": …, "group": … } ] }</code></td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
</tbody></table>
<ul>
<li>작업이 적용되지 않았습니다 (이름은 아무것도, 이미 일시적으로, 오류 상태에 아닙니다)는 답변에서 <strong>부패</strong>하지 않습니다, 오류가 없습니다.</li>
<li>대답은 요청의 순서를 유지합니다. <code>answer.length === request.length</code>는 적용되는 각 열쇠를 의미합니다; 그렇지 않으면 한 명부 쇼.</li>
<li>일시 중지, <code>resume</code> 및 리셋은 <code>keys/</code>의 수집 레벨 <code>pause</code> 및 <code>resume</code>가 그룹 - 매처 양식입니다. <code>delete</code> 및 <code>unschedule</code>는 일반 경로 유지; 그들의 그룹 형태는 <code>delete-by-group</code> 및 <code>unschedule-by-group</code>입니다.</li>
<li>서버는 한 패스 (ADO 저장소에 한 개의 잠금 및 하나의 트랜잭션)에 전체 세트를 적용하고 한 번 스케줄 변경을 신호합니다.</li>
<li>열쇠 당 인레이너 사건 체재: 1개의 <code>TriggerPaused</code>/<code>JobPaused</code>/<code>TriggerResumed</code>/<code>JobResumed</code>/<code>JobDeleted</code>/<code>JobUnscheduled</code>는, 나머지를 위한 아무도를 적용했습니다. 키 세트 리스너 이벤트가 없습니다. <code>TriggersPaused(null)</code>은 모든 그룹을 의미하며 모니터링 리스너는 총 정전으로 읽을 것입니다.</li>
</ul>
<h3 id="a-whole-group-in-one-call">한 개의 호출에 전체 그룹</h3>
<p>그룹에 의해 삭제하여 트리거 그룹 (사가, tenant, 대화) 목록 키 없이 먼저, 다른 노드에 대한 창을 남겨두면 하나 추가합니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>자주 묻는 질문</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST …/jobs/delete-by-group</code></td>
<td><code>?groupEquals=</code>, <code>?groupStartsWith=</code>, <code>?groupEndsWith=</code>, <code>?groupContains=</code></td>
<td><code>{ "jobs": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/unschedule-by-group</code></td>
<td>동일한 네</td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
</tbody></table>
<ul>
<li>매개변수는 <code>…/jobs/pause</code>과 <code>…/triggers/pause</code>의 사람들입니다. 주어진 아무도 각 그룹을 의미합니다.</li>
<li>답은 제거된 키, 그룹 이름이 아닙니다.</li>
<li>트리거가 제거되지 않고 왼쪽의 비 위험 작업은 그들과 함께 제거되지만 이름이 아닙니다. 트리거와 unschedule 답변.</li>
<li>그룹은 그것을 비난하는 자물쇠 안쪽에 해결되고, 스케줄 변경은 한 번 신호됩니다.</li>
<li>인라이브 이벤트는 키 당: 1 <code>JobDeleted</code> 또는 <code>JobUnscheduled</code> 제거 키 당, 빈 그룹에 대 한 아무도.</li>
</ul>
<h2 id="editing-a-trigger-in-place">트리거를 배치하는 설명입니다</h2>
<p><code>POST …/triggers/{triggerGroup}/{triggerName}/update-details</code>은 트리거의 메타데이터와 설정이 변경되지 않고 변경합니다. 실행 시간, 실행 조사 및 상태는 변경되지 않습니다. 몸의 변화에 필드 만. <a href="#/quartz-4.x/how-tos/rescheduling-jobs">IScheduler.UpdateTriggerDetails</a>의 철사 모양입니다. 그것은 <code>{ "applied": … }</code>, <code>false</code> (<code>404</code>) 트리거가 키가없는 경우, 모든 단일 트리거 뮤테이션에 관해서. <a href="#/quartz-4.x/packages/http-api#response-shape-conventions">↗ 응답 모양 규칙</a></p>
<p>몸은 헝겊 조각입니다: omitted 일원은 혼자 남아 있습니다; <code>null</code>로 출석하는 일원은 명확합니다. <code>null</code>로 각 일원에게 그(것)들을 전부 지키.</p>
<pre data-lang="json"><code>{
  "description": "nightly export",
  "priority": 8,
  "calendarName": null
}</code></pre>
<p>이 설명과 우선 순위를 설정하고 캘린더를 제거하고 작업 데이터를 나타낸, 불 명령, 노드 핀, 실행 그룹, 재시행 정책, 오버랩 정책 및 불 임계값을 변경합니다.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>타입</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>description</code></td>
<td>문자열 또는 <code>null</code></td>
<td>트리거의 설명</td>
</tr>
<tr>
<td><code>priority</code></td>
<td>숫자</td>
<td>트리거의 우선 순위</td>
</tr>
<tr>
<td><code>jobDataMap</code></td>
<td>객체 또는 <code>null</code></td>
<td>트리거의 작업 데이터를 대체; <code>null</code>는 그것을 empties</td>
</tr>
<tr>
<td><code>calendarName</code></td>
<td>문자열 또는 <code>null</code></td>
<td>관찰 할 캘린더 (무엇); <code>null</code> 제거</td>
</tr>
<tr>
<td><code>misfireInstruction</code></td>
<td>숫자</td>
<td>Misfire 명령 코드, 트리거 몸에서</td>
</tr>
<tr>
<td><code>misfireInstructionFamily</code></td>
<td>문자열 또는 <code>null</code></td>
<td>코드의 일정 가족; 아래 참조</td>
</tr>
<tr>
<td><code>preferredNode</code></td>
<td>문자열 또는 <code>null</code></td>
<td>노드 핀: <code>null</code>는, <code>"*"</code>는 자동 핀을 요청, 다른 스케줄러 인스턴스 ID</td>
</tr>
<tr>
<td><code>preferredNodeAuto</code></td>
<td>bool</td>
<td><code>preferredNode</code>과 함께 전송 : 핀이 자동으로 할당 된지 여부</td>
</tr>
<tr>
<td><code>executionGroup</code></td>
<td>문자열 또는 <code>null</code></td>
<td>스레드 제한이 적용된 실행 그룹; <code>null</code>는 각 그룹을 나타냅니다 <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></td>
</tr>
<tr>
<td><code>retryPolicy</code></td>
<td>문자열 또는 <code>null</code></td>
<td>저장 된 형태로 재try 정책, 예를 들어 <code>"fixed;3;00:00:30"</code>; <code>"none"</code> 결코 반송; <code>null</code>는 트리거를 제거, 그래서 그것은 작업 유형의 또는 스케줄러의 상속 <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></td>
</tr>
<tr>
<td><code>overlapPolicy</code></td>
<td>문자열 또는 <code>null</code></td>
<td>이름에 의해 오버랩 정책 : <code>Skip</code>, <code>BufferOne</code>, <code>CancelPrevious</code>, <code>AllowAll</code>, <code>Default</code>; <code>null</code>는 <code>Default</code>입니다. 4.3에서 <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></td>
</tr>
<tr>
<td><code>misfireThreshold</code></td>
<td>문자열 또는 <code>null</code></td>
<td>트리거의 <code>TimeSpan</code>, <code>"00:15:00"</code>로 자신의 불 임계값; <code>null</code>는 저장소에서 다시 넣어. 4.6에서; 오래된 호스트는 그것을 무시 <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></td>
</tr>
<tr>
<td><code>measureIntervalFromCompletion</code></td>
<td>boolean 또는 <code>null</code></td>
<td>간단한 트리거가 완료에서 측정 여부; <code>null</code>은 <code>false</code>입니다. 다른 트리거에 대한 재분해. 4.7에서; 이전 호스트는 그것을 무시 <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
</tr>
</tbody></table>
<p><strong>불교의 가족을 지명합니다.</strong> <code>misfireInstructionFamily</code>는 <code>Simple</code>, <code>Cron</code>, <code>CalendarInterval</code>, <code>DailyTimeInterval</code> 또는 <code>Recurrence</code>입니다. 동일한 숫자는 가족 (<code>2</code>은 cron, reschedule에 대한 다른 정책을 쉽게 의미), 그래서 스케줄러는 다른 가족을 대상으로 코드가 거부합니다. 그 체크를 건너 가족을 오스트; 그것은 단지 5의 아무도에 속하는 사용자 정의 트리거 유형에 코드를 설정하는 유일한 방법입니다.</p>
<blockquote class="warn">
<p>달력 이름 또는 불 명령 변경을 경고 다른 필드와 달리, 이 변경 때 트리거 불. Neither recomputes fire times; 새로운 값은 다음 스케줄링 평가에 적용됩니다.</p>
</blockquote>
<p>오염은 여기에서 편집 할 수 없습니다 : 그것이 예정될 때 트리거가 놓여있는 것을 기다리는 것은 재개법입니다.</p>
<h2 id="who-asked-for-a-run">누가 실행에 대해 물었다</h2>
<p>4.10에서. <code>POST …/jobs/{jobGroup}/{jobName}/trigger</code>는 <code>jobData</code> 옆에 <code>requestedBy</code>를 가지고 갑니다:</p>
<pre data-lang="json"><code>{ "jobData": { "region": "eu-west" }, "requestedBy": "alice" }</code></pre>
<ul>
<li>실행은 역사의 <a href="#/quartz-4.x/packages/http-api#execution-history">requestedBy</a>로 기록하고, 작업은 <code>context.GetOccurrence().RequestedBy</code>로 읽습니다. 왼쪽 또는 공백, 호스트는 일시 중지가로서 인증된 사용자의 이름을 기록합니다. 해당 사용자의 방문자가 신체에 있는 서비스 정체성 이름을 가진 대쉬보드 호출.</li>
<li>그것은 콜러의 단어입니다: 호스트는 정통 사용자에 대해 확인하지 않습니다, 일시 중지의 <code>requestedBy</code>. 감사 라인 <a href="#/quartz-4.x/packages/http-api#production-hardening">9007</a> 인증 콜러.</li>
<li>그것은 작업 데이터가 아닙니다 : <code>requestedBy</code>과 <code>jobData</code>가 <code>Operate</code>를 필요로하지 않으며 빈 몸이 없습니다.</li>
<li><code>HttpScheduler</code>은 <code>TriggerJobOptions.RequestedBy</code>를 여기에 보냅니다. 4.10보다 오래된 호스트는 회원을 무시합니다. 실행은 요리스너가없는 기록됩니다.</li>
<li>200자까지 잘라냅니다.</li>
</ul>
<h2 id="backfilling-a-trigger">트리거를 다시 채우는 것</h2>
<p>4.3에서. <code>POST …/triggers/{triggerGroup}/{triggerName}/backfill</code>은 슬롯 당 하나의 실행를 계획하고 트리거는 <code>[from, to)</code>에있었습니다. 호스트에서 <a href="#/quartz-4.x/how-tos/backfill">Backfill</a>를 실행합니다.</p>
<pre data-lang="json"><code>{
  "from": "2026-09-09T00:00:00+00:00",
  "to": "2026-09-09T03:00:00+00:00",
  "maxSlots": 10,
  "spacing": "00:00:30",
  "executionGroup": "backfills",
  "requestedBy": "alice"
}</code></pre>
<p><code>from</code> 및 <code>to</code>가 필요합니다. 나머지는 <code>BackfillOptions</code>의 기본과 함께 선택적입니다. <code>requestedBy</code>, <code>from</code> 4.10, 백필을 요청하는 사람은; 왼쪽, 호스트는 트리거-지금에 대한 것처럼 인증 된 사용자를 기록합니다. 답변 : <a href="#/quartz-4.x/packages/http-api#who-asked-for-a-run">↗ 누가 실행에 대해 물었다</a></p>
<pre data-lang="json"><code>{
  "slotsFound": 3,
  "scheduled": 2,
  "alreadyScheduled": 1,
  "firstSlot": "2026-09-09T00:00:00+00:00",
  "lastSlot": "2026-09-09T02:00:00+00:00",
  "triggers": [
    { "name": "hourly@2026-09-09T00:00:00Z", "group": "backfill:reports" },
    { "name": "hourly@2026-09-09T02:00:00Z", "group": "backfill:reports" }
  ]
}</code></pre>
<table>
<thead>
<tr>
<th>사례</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>같은 트리거가 없습니다.</td>
<td><code>404</code></td>
</tr>
<tr>
<td><code>from</code> 또는 <code>to</code> 누락</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>to</code>는 <code>from</code> 후에 아닙니다</td>
<td><code>400</code></td>
</tr>
<tr>
<td>호스트의 시계에 <code>to</code></td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>maxSlots</code>보다 더 많은 슬롯</td>
<td><code>400</code></td>
</tr>
<tr>
<td>범위에서 옵션</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>403</code></td>
</tr>
</tbody></table>
<p><code>400</code> 응답이면 아무것도 예약하지 않습니다. 거부 사유는 <code>detail</code>에 포함되고 <code>Quartz-ExceptionType: BadHttpRequestException</code>이 함께 반환됩니다. 성공하면 저장한 슬롯 수에 관계없이 <code>BackfillTrigger</code>로 한 번만 감사 기록을 남깁니다. <a href="#/quartz-4.x/packages/http-api#production-hardening">↗ 생산 경화</a></p>
<p><code>Backfill</code> <code>HttpScheduler</code>는 이 하나의 요청입니다. 호스트의 refusals는 <code>ArgumentException</code>로 도착하며 같은 단어와 <code>ObjectDoesNotExistException</code>로 누락 된 트리거가 프로세스에 있습니다. 4.3 이상 호스트는 문제 세부 사항없이 <code>404</code> 루트를 답변합니다. <code>HttpScheduler</code>는 호스트가 있는 루트를 통해 뒤집습니다. 슬롯 당 요청.</p>
<h2 id="upcoming-fire-times">다가오는 실행 시간</h2>
<p>4.7에서. <code>GET …/triggers/{triggerGroup}/{triggerName}/fire-times?count=3</code>는 트리거의 다음 실행 시간을 대답합니다. 호스트에 <a href="#/quartz-4.x/tutorial/more-about-triggers#upcoming-fire-times">GetUpcomingFireTimes</a>를 실행, 모든 트리거 유형에 대 한: 트리거의 자신의 시간대에, 그것의 달력 제외, 그것의 끝 시간에.</p>
<pre data-lang="json"><code>{
  "fireTimesUtc": [
    "2026-10-05T03:15:00+00:00",
    "2026-10-06T03:15:00+00:00",
    "2026-10-08T03:15:00+00:00"
  ]
}</code></pre>
<table>
<thead>
<tr>
<th>사례</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>No <code>count</code></td>
<td>10 번</td>
</tr>
<tr>
<td>다시 실행을하지 않는 트리거</td>
<td>비어 있는 배열</td>
</tr>
<tr>
<td>완료에서 측정 된 간단한 트리거 <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
<td>다음의 실행 시간</td>
</tr>
<tr>
<td>같은 트리거가 없습니다.</td>
<td><code>404</code></td>
</tr>
<tr>
<td><code>count</code> 외부 1 ~ 100, 또는 숫자가 아닌</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td>다음과 같이</td>
</tr>
</tbody></table>
<p><code>GetUpcomingFireTimes</code> <code>HttpScheduler</code>는이 하나의 요청입니다. 4.7 이상이 문제가없는 루트 <code>404</code>를 답변합니다. <code>HttpScheduler</code>는 트리거와 캘린더를 읽고 시간을 스스로 계산합니다.</p>
<h2 id="upcoming-fires-between-two-times">2 회 사이의 다가오는 실행</h2>
<p>4.9부터 <code>GET …/triggers/upcoming-fires?from=&amp;to=&amp;take=&amp;groupContains=</code> 요청은 [<code>from</code>, <code>to</code>) 구간에 있는 모든 트리거의 실행 시각을 오름차순으로 반환합니다. 시각이 같으면 트리거 그룹과 이름 순으로 정렬합니다. 대시보드의 Agenda가 이 목록입니다. 호스트는 저장소를 기준으로 각 트리거의 시간대에 맞춰 다음 실행부터 종료 시각까지 일정을 계산하고 캘린더가 제외한 시각은 건너뜁니다. <a href="#/quartz-4.x/packages/dashboard#agenda">↗ 의제</a></p>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>to</code></td>
<td>창의 끝을 설명, 제외. 필수.</td>
</tr>
<tr>
<td><code>from</code></td>
<td>창의 시작. 애정, 또는 스케줄러의 지금 전에, 그것은 지금이다; <code>fromUtc</code> 사용 된 말한다</td>
</tr>
<tr>
<td><code>take</code></td>
<td>대답하는 가장 불: 1에서 <code>1000</code>, 기본 <code>1000</code>. <code>MaxPageSize</code>, 낮을 때, 둘 다 낮게; <code>all</code>는 그것입니다</td>
</tr>
<tr>
<td><code>groupContains</code></td>
<td>그룹이 포함 한 트리거 만</td>
</tr>
</tbody></table>
<pre data-lang="json"><code>{
  "fromUtc": "2026-11-25T00:00:00+00:00",
  "toUtc": "2026-11-25T02:00:00+00:00",
  "fires": [
    { "fireTimeUtc": "2026-11-25T00:15:00+00:00", "trigger": { "name": "nightly", "group": "reports" },
      "job": { "name": "export", "group": "reports" }, "state": "Normal", "executionGroup": null,
      "scheduleDescription": "Every day at 02:15 (Europe/Helsinki)", "onlyTheNext": false }
  ],
  "cut": false,
  "cutAtUtc": null,
  "triggersNotComputed": 0
}</code></pre>
<table>
<thead>
<tr>
<th>사례</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>일시적으로 사용되거나 차단되거나 오류 트리거</td>
<td><code>state</code>과 함께 나열된</td>
</tr>
<tr>
<td>다음 실행 시간없이 트리거</td>
<td>나열되지 않습니다.</td>
</tr>
<tr>
<td>완료에서 측정 된 간단한 트리거 <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
<td>다음 실행 만 <code>onlyTheNext: true</code></td>
</tr>
<tr>
<td>달력이 누락되거나 그 위에는 떨어질 수 없는 트리거</td>
<td>나열되지 않습니다. <code>triggersNotComputed</code>에서 계산.</td>
</tr>
<tr>
<td><code>take</code> 실행 목록 및 창에서 더 많은, 또는 지출 한 단계 예산</td>
<td><code>cut: true</code>; <code>cutAtUtc</code>는 마지막 불 목록으로 만들어진, 그리고 불에 또는 후에 그것은 누락될지도 모릅니다</td>
</tr>
<tr>
<td><code>to</code>이 이제 끝나지 않습니다.</td>
<td><code>400</code>: 의제 목록은 무슨 실행을 쫓아 낼 것 이다; 역사 목록은 무슨 ran</td>
</tr>
<tr>
<td><code>to</code> 30 일 이상, 또는 시작 후에 7 일 이상</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>take</code> 외부 1 1000, <code>MaxPageSize</code> 이상, 또는 번호</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>to</code> 이전에 10,000 개 이상의 트리거</td>
<td><code>400</code>, 그룹 필터를 naming</td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td>다음과 같이</td>
</tr>
</tbody></table>
<ul>
<li><strong>비용은 경계.</strong> 호스트는 <code>to</code>의 수천 헤더가 한 번에 기체를 나열합니다. 그것은 그 때에 백을 읽습니다, 그들의 다음 실행 시간의 순서, 그리고 단지 동안 하나는 아직 목록으로 만들어진되지 않는 귀가 불의 앞에 아직도 실행을 수 있었습니다. 모든 산책은 1,000,000단계의 예산을 공유하고, 각 일정 단계 또는 달력 체크를 공유합니다.</li>
<li><strong>실행는 일정의 시간입니다.</strong> 과다한 트리거, <code>[DisallowConcurrentExecution]</code>, 실행 그룹 제한, 대기 또는 노드의 선택의 잘못 처리가 가장 시뮬레이션되지 않습니다. 오버듀트 트리거는 창이 시작된 후 일정의 시간에 나열됩니다. 대답은 읽기의 것과 같습니다. 트리거가 실행되면 누락 될 수 있습니다.</li>
<li><code>HttpScheduler</code>을 통해이 하나의 요청입니다. 4.9 이상 호스트는 문제 세부 사항없이 <code>404</code> 답변; <code>HttpScheduler</code> 다음 목록, 호스트의 다른 경로에 대한 읽고 계산, 자신의 시계.</li>
</ul>
<h2 id="overlap-policies">Overlap 정책</h2>
<p>4.3. 트리거의 overlap 정책은 이름으로 여행 : <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></p>
<table>
<thead>
<tr>
<th>어디</th>
<th>회원</th>
</tr>
</thead>
<tbody><tr>
<td>더 큰 몸</td>
<td><code>"overlapPolicy": "Skip"</code>, <code>continuationCondition</code> 외에도 <code>Default</code>에 대한 부패</td>
</tr>
<tr>
<td>목록 헤더</td>
<td><code>"overlapPolicy"</code>, 항상 존재합니다.</td>
</tr>
<tr>
<td><code>update-details</code></td>
<td><code>overlapPolicy</code>, 위 <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">↗ 트리거를 배치하는 설명입니다</a></td>
</tr>
<tr>
<td>Misfire 역사</td>
<td><code>"reason"</code>: <code>Missed</code>, <code>Overlap</code>, <code>Skip</code>를 떨어뜨릴 경우, 4.4, <code>Vetoed</code>에서 요청할 때 <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for">↗ Vetoes가 요청할 때 나열됩니다</a></td>
</tr>
</tbody></table>
<p>4.2 클라이언트는 회원을 무시하고 4.2 호스트는 트리거 바디에서 <code>overlapPolicy</code>을 무시합니다.</p>
<h2 id="misfire-thresholds">Misfire 임계값</h2>
<p>4.6에서. 트리거의 자신의 불 임계 값은 <code>TimeSpan</code> 문자열로 여행 : <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></p>
<table>
<thead>
<tr>
<th>어디</th>
<th>회원</th>
</tr>
</thead>
<tbody><tr>
<td>더 큰 몸</td>
<td><code>"misfireThreshold": "00:15:00"</code>을 설명합니다. 저장소의 트리거에 대한 부패.</td>
</tr>
<tr>
<td><code>update-details</code></td>
<td><code>misfireThreshold</code>, 위 <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">↗ 트리거를 배치하는 설명입니다</a></td>
</tr>
</tbody></table>
<p>4.5 클라이언트는 회원을 무시하고 4.5 호스트는 트리거 바디 또는 업데이트에서 무시합니다. API를 통해 예정된 트리거는 deserialized 도착하므로 misfire 명령이 명시되어 호스트의 기본 명령이 적용되지 않습니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">↗ 스케줄러의 기본 명령</a></p>
<h2 id="intervals-measured-from-completion">완료에서 측정되는 Intervals</h2>
<p>4.7에서. 완료에서 측정 된 간단한 트리거는 불린으로 운반합니다. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></p>
<table>
<thead>
<tr>
<th>어디</th>
<th>회원</th>
</tr>
</thead>
<tbody><tr>
<td>더 큰 몸</td>
<td><code>"measureIntervalFromCompletion": true</code>을 설명합니다. 고정 액면 트리거에 부패.</td>
</tr>
<tr>
<td><code>update-details</code></td>
<td><code>measureIntervalFromCompletion</code>, 위 <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">↗ 트리거를 배치하는 설명입니다</a></td>
</tr>
</tbody></table>
<p>4.6 클라이언트는 회원을 무시하고 고정 비율로 트리거와 같은 읽습니다. 4.6 호스트는 트리거 바디 또는 업데이트에서 그것을 무시합니다.</p>
<h2 id="continuations">후속 작업</h2>
<p>오염은 다른 트리거의 발포를 기다리는 트리거입니다. 트리거가 있는 곳에는 트리거 몸에서, 명부작성 머리글자로, <code>POST …/schedule-job</code>를 통해서 여행합니다. <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></p>
<p>트리거 몸에서 (<code>GET …/triggers/{group}/{name}</code> 반환과 <code>schedule-job</code>는 받아들일 것), <code>retryPolicy</code> 옆에 앉아:</p>
<pre data-lang="json"><code>{
  "continuesAfterTriggerName": "import",
  "continuesAfterTriggerGroup": "nightly",
  "continuationCondition": 6
}</code></pre>
<p><code>continuationCondition</code>은 저장 정수입니다 : <code>1</code>는 성공에, <code>2</code> 실패에, <code>4</code>는 취소에, <code>8</code>는 veto에, <code>15</code> 그러나 종료합니다. 모든 세는 아무것도 기다리는 트리거에 <code>null</code>입니다.</p>
<p>목록 헤더는 같은 멤버를 사용하고, 이름을 가진 상태와 같은 모든 enum과 같은 신체에서 API 구성: <a href="#/quartz-4.x/packages/http-api#enums-travel-as-names">↗ Enums가 이름으로 여행하는 것</a></p>
<pre data-lang="json"><code>{
  "name": "reconcile", "group": "nightly",
  "state": "Awaiting",
  "continuesAfterTriggerName": "import",
  "continuesAfterTriggerGroup": "nightly",
  "continuationCondition": "OnFailure, OnCancellation"
}</code></pre>
<p><code>?state=Awaiting</code> 목록 대기 트리거; <code>GET …/triggers/{group}/{name}/state</code>는 <code>{ "state": "Awaiting" }</code>를 하나의 대답합니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> <code>Awaiting</code>은 <strong>4.1</strong> 클라이언트가 4.1 호스트에서 트리거 목록 또는 상태를 읽고 4.1 클라이언트가 <code>"Awaiting"</code>을 충족하고, 4.0 클라이언트가 4.1 호스트로부터 <code>SchedulerOrigin.Remote</code>로했다. 한 번 연속이 예정되어 있으므로 롤링 업그레이드 순서를 따르십시오. 매 노드와 클라이언트를 롤, 다음 continuations를 일정합니다. <a href="#/quartz-4.x/how-tos/job-continuations#upgrading-a-running-cluster">↗ 실행 클러스터를 업그레이드합니다</a></p>
</blockquote>
<h2 id="configuration-options">구성 옵션</h2>
<p><code>QuartzHttpApiOptions</code>:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>ApiPath</code></td>
<td><code>/quartz-api</code></td>
<td>모든 엔드포인트의 기본 경로; <a href="#/quartz-4.x/packages/http-api#where-the-api-is-served">API가 제공되는 곳</a>을 참조하십시오</td>
</tr>
<tr>
<td><code>IncludeStackTraceInProblemDetails</code></td>
<td><code>false</code></td>
<td><code>Quartz-ExceptionStackTrace</code>을 오류로 추가하고 <code>500</code>의 실제 메시지가 <code>detail</code>에 추가합니다.</td>
</tr>
<tr>
<td><code>MaxPageSize</code></td>
<td><code>1000</code></td>
<td>대부분의 항목 하나 페이지 요청 반환; <code>0</code>는 비행; 참조 목록 엔드 포인트는 페이지가 <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">↗ 목록 엔드포인트가 페이지에</a></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td><code>403</code>로 모든 mutating 경로를 참조하십시오. 서빙은 단지 읽습니다. <a href="#/quartz-4.x/packages/http-api#serving-reads-only">↗ 서빙 읽기 만</a></td>
</tr>
<tr>
<td><code>SchedulerAuthorizationPolicy</code></td>
<td>아무도</td>
<td>일정에 대한 모든 경로에 대한 정책, 평가; 스케줄러 당 권한 확인 <a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">↗ 스케줄러 당 권한 부여</a></td>
</tr>
<tr>
<td><code>OperationAuthorizationPolicy</code></td>
<td>아무도</td>
<td>모든 작업에 대한 정책, 운영자 역할에서 그것은 필요로; <a href="#/quartz-4.x/packages/http-api#operator-roles">연산자 역할</a> 참조</td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td>아무도</td>
<td>요청의 작업 유형 이름에 대한 사전; 거부 <code>403</code>; 참조 할 수 있는 좁은 작업 유형 이름을 지정할 수 있습니다 <a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">↗ 작업 유형이 명명 될 수 있는 좁은 설명</a></td>
</tr>
<tr>
<td><code>EventStreamHeartbeatInterval</code></td>
<td><code>00:00:15</code></td>
<td>이벤트 스트림의 앞에 Idle 시간는 <code>Heartbeat</code>을 보냅니다 <a href="#/quartz-4.x/packages/http-api#the-event-stream">↗ 이벤트 스트림</a></td>
</tr>
<tr>
<td><code>AllowedOrigins</code></td>
<td>empty</td>
<td>브라우저가 호출 될 수 있습니다. 다른 <code>Origin</code>은 <code>403</code>입니다. 빈 체크 아무것도; 를 거부 크로스 사이트 요청 <a href="#/quartz-4.x/packages/http-api#refusing-cross-site-requests">↗ 교차 사이트 요청을 거부합니다</a></td>
</tr>
</tbody></table>
<ul>
<li>API 앞에 있는 모든 프록시의 idle read timeout 아래 <code>EventStreamHeartbeatInterval</code>을 설정하십시오: nginx의 <code>proxy_read_timeout</code> 기본값은 60 초, Azure의 front 문은 90으로 나뉩니다.</li>
<li>처리 당 옵션의 한 세트가 있으며, 스케줄러에 따라는 없습니다. <code>services.AddQuartzHttpApi(configure)</code>을 두 번 호출하면 동일한 옵션을 구성합니다. 마지막 콜백은 설정에 대한 승리를 두 터치합니다.</li>
</ul>
<h3 id="serving-reads-only">서빙 읽기 만</h3>
<p><code>ReadOnly = true</code>은 무언가를 변경하는 모든 경로를 거부합니다.</p>
<pre data-lang="csharp"><code>services.AddQuartzHttpApi(options =&gt; options.ReadOnly = true);</code></pre>
<ul>
<li>refusal는 <code>403</code> 문제 세부 사항 읽기 Quartz HTTP API가 읽기 전용으로 구성됩니다. 핸들러 앞에 결정됩니다: 몸이 읽지 않고 스케줄러가 보이지 않는 것이 아니라, 그래서 refusals는 어떤 스케줄러가 존재한다는 것을 아무것도 드러냅니다. <code>Quartz-ExceptionType</code>는 없습니다.</li>
<li>API만 대시보드, 모니터링 도구 또는 보고서를 공급하는 데 사용됩니다. Route-level authorization는 thirty-odd 노선을 이름을 가질 것입니다.</li>
<li><strong>류는 동사에 의해, 경로를 당 결정한다.</strong> fetches, <code>POST {ApiPath}/schedulers/{name}/jobs/fetch</code>, <code>POST …/triggers/fetch</code>, <code>POST …/history/job-status/fetch</code>, <code>POST …/history/trigger-status/fetch</code> 및 <code>POST …/jobs/health/fetch</code>는 읽고 제공됩니다. 다른 모든 비 <code>GET</code>는 일시 중지, 재시작, 중단 및 리셋-오류를 포함한 거부됩니다.</li>
<li>이 API만 바인딩합니다. 스케줄러는 실행를 유지하고, 대쉬보드는 <a href="#/quartz-4.x/packages/dashboard#read-only-mode">QuartzDashboardOptions.ReadOnly</a>을 가지고 있습니다. 다른 프로세스에서이 API를 프론트하는 대시보드는 이 설정에 의해 경계되고 refusal을보고합니다.</li>
</ul>
<h3 id="authorizing-per-scheduler">스케줄러 당 권한 부여</h3>
<p>매핑에 <code>RequireAuthorization(...)</code>은 모든 호출자가 각 스케줄러에 도달 할 때 적합한 전체 API를 다룹니다. 그렇지 않으면 <code>SchedulerAuthorizationPolicy</code>를 설정합니다. 각 요청은 <code>IAuthorizationService.AuthorizeAsync(user, new SchedulerResource(name), policy)</code> 경로 <code>{schedulerName}</code>에 대해 평가됩니다.</p>
<ul>
<li>거절된 콜러는 <code>403</code>을 문제 세부 사항으로 가져다 주므로 스케줄러 조회 전에 결정했습니다. <code>404</code>는 콜러가 묻을 수 있다고 답합니다.</li>
<li><code>GET {ApiPath}/schedulers</code>은 스케줄러에 필터링되어 콜러가 작동 할 수 있습니다.</li>
<li>이 애플리케이션은 하나의 <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code>을 작성합니다. <code>QuartzDashboardOptions.SchedulerAuthorizationPolicy</code>는 동일한 리소스를 사용하므로 하나의 핸들러는 모두 봉사합니다. 작업 예 : 멀티텐시. <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">↗ 자체 스케줄러에 대한 열거</a></li>
<li>컨테이너의 권한 서비스없이 설정은 시작시에 실패합니다.</li>
<li>그것은 권한이 부여되지 않습니다 : 익명의 텔러는 정책이 말한다 (<code>403</code> 거부하는 경우). <code>RequireAuthorization()</code>를 맵핑 그룹에 유지 <code>401</code> 먼저 도전.</li>
</ul>
<h3 id="operator-roles">연산자 역할</h3>
<p>4.8에서 <code>OperationAuthorizationPolicy</code>은 모든 경로가 작업자가 필요한 역할을 수행합니다. 각 요청은 <code>AuthorizeAsync(user, new SchedulerResource(name) { Operation = …, Access = … }, policy)</code>로 평가됩니다. <code>RequireSchedulerRoles</code>는 애플리케이션의 자체 역할에서 정책을 구축합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("QuartzOperators", policy =&gt; policy
        .RequireAuthenticatedUser()
        .RequireSchedulerRoles(roles =&gt;
        {
            // The application's own roles, as ClaimsPrincipal.IsInRole reads them
            roles.Viewers.Add("ops-readonly");
            roles.Operators.Add("ops-oncall");
            roles.Administrators.Add("ops-admin");

            // Optional: move an operation that changes something to the other level
            roles.Operations["AddCalendar"] = SchedulerAccess.Operate;
        }));

builder.Services.AddQuartzHttpApi(options =&gt; options.OperationAuthorizationPolicy = "QuartzOperators");</code></pre>
<table>
<thead>
<tr>
<th>역할</th>
<th>클러스터 운영</th>
</tr>
</thead>
<tbody><tr>
<td><code>View</code></td>
<td>모든 <code>GET</code>, 그리고 5 키의 몸을 가지고 읽기 : <code>FetchJobs</code>, <code>FetchTriggers</code>, <code>FetchJobRunStatuses</code>, <code>FetchTriggerRunStatuses</code>, <code>FetchJobHealth</code></td>
</tr>
<tr>
<td><code>Operate</code></td>
<td><code>Start</code>, <code>Standby</code>, <code>PauseAll</code>, <code>ResumeAll</code>, <code>PauseJob</code>, <code>PauseJobs</code>, <code>PauseJobKeys</code>, <code>ResumeJob</code>, <code>ResumeJobs</code>, <code>ResumeJobKeys</code>, <code>PauseTrigger</code>, <code>PauseTriggers</code>, <code>PauseTriggerKeys</code>, <code>ResumeTrigger</code>, <code>ResumeTriggers</code>, <code>ResumeTriggerKeys</code>, <code>ResetTriggerFromErrorState</code>, <code>ResetTriggerKeysFromErrorState</code>, <code>InterruptJob</code>, <code>InterruptJobInstance</code>, <code>BackfillTrigger</code> 및 <code>TriggerJob</code> 작업 데이터 없이</td>
</tr>
<tr>
<td><code>Administer</code></td>
<td><code>Shutdown</code>, <code>Clear</code>, <code>SetExecutionLimits</code>, <code>ClearExecutionLimits</code>, <code>AddJob</code>, <code>DeleteJob</code>, <code>DeleteJobs</code>, <code>DeleteJobsByGroup</code>, <code>ScheduleJob</code>, <code>ScheduleJobs</code>, <code>UnscheduleJob</code>, <code>UnscheduleJobs</code>, <code>UnscheduleJobsByGroup</code>, <code>RescheduleJob</code>, <code>UpdateTriggerDetails</code>, <code>AddCalendar</code>, <code>DeleteCalendar</code> 및 <code>TriggerJob</code> 작업 데이터</td>
</tr>
</tbody></table>
<ul>
<li>각 역할은 아래 하나를 포함합니다. 그들 중 아무도에 있는 외침은 아무것도 할지도 모릅니다, 포함되는 읽습니다.</li>
<li>이름은 <code>OpenAPI</code> 문서가 작동 ids로 출판하는 엔드포인트의 이름입니다.</li>
<li><code>TriggerJob</code> 비비가없는 작업 데이터 맵은 <code>Administer</code>를 필요로합니다. 저장 <code>NativeJob</code>는 작업 데이터에서 실행되는 명령을 읽습니다. 몸이 읽으면 물어 져서 더 떨어뜨리지 않습니다. 작업 유형 또는 작업 데이터를 입력 할 수 없습니다.</li>
<li>refusal은 <code>403</code> 문제 세부 사항입니다 : 스케줄러 보고서에 <code>DeleteJob</code>에 대한 허가되지 않음 : <code>Quartz-ExceptionType</code>없이 Administer를 필요로합니다. <code>SchedulerAuthorizationPolicy</code> 이후 결정 하 고 <code>ReadOnly</code> 전에 핸들러, 그래서 몸이 읽고 스케줄러가 봐. 각각은 <code>Warning</code>에서 <code>9009</code> 이벤트로 로그인되며 사용자와 함께 합니다.</li>
<li><code>GET {ApiPath}/schedulers</code>은 스케줄러를 볼 수 있습니다.</li>
<li>콜러에서 캡처 로그를 유지하는 이름으로 <code>GetExecution</code>을 거부하는 핸들러는 <code>GetFireInstanceLog</code>를 거부합니다. 4.9에서 발포 실행 중에 동일한 줄을 읽습니다. <code>SchedulerRoles.Operations</code>는 읽기를 이동할 수 없습니다. 그래서이는 자신의 독서 <code>SchedulerResource.Operation</code>의 핸들러를 가지고 있습니다.</li>
<li><code>SchedulerRoles.Operations</code>은 <code>Operate</code> 또는 <code>Administer</code>로 무언가를 변경하는 작업을 이동합니다. API는 게시되지 않습니다, 읽거나 <code>View</code>는 정책을 구축 할 때 거부됩니다.</li>
<li>정책 작곡 : <code>SchedulerAuthorizationPolicy</code>은 콜러의 도달을 일정하게 결정하며, 그들이 할 수 있는 것들 중 하나이며 <code>ReadOnly</code>는 모두 경계합니다.</li>
<li>자신의 핸들러는 <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code>과 <code>SchedulerResource.Access</code>를 읽는 <code>SchedulerResource.Operation</code>입니다. <a href="#/quartz-4.x/packages/dashboard#operator-roles">대시보드</a>는 동일한 리소스를 가진 <code>OperationAuthorizationPolicy</code>를 요청하므로, 하나의 정책은 모두 봉사합니다. <a href="#/quartz-4.x/packages/mcp#roles">MCP 엔드포인트</a> (4.9)는 이러한 루트 이름에 의해 동일한 정책을 요청하므로, 오버라이드는 경로 이동 MCP 도구를 이동합니다.</li>
<li>컨테이너의 권한 서비스없이 설정은 시작시에 실패합니다. 그것은 권한이 부여되지 않습니다 : <code>RequireAuthenticatedUser()</code>을 정책에 추가하거나 <code>RequireAuthorization()</code>를 매핑에 추가하여 <code>401</code>과 익명의 통화를 도전합니다.</li>
</ul>
<h3 id="auditing-every-change">각 변경 사항을 감사 합니다</h3>
<p>4.10에서 모든 <code>IOperatorActionAuditor</code> 애플리케이션 등록은 무언가를 변경하는 각 요청 전에 물어, 그리고 어떻게 종료했는지 말했다. 대쉬보드의 감사는 각 변경 사항입니다. HTTP: <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">↗ 각 변경 사항을 감사 합니다</a></p>
<ul>
<li>역할과 <code>ReadOnly</code> 후 물어, 몸이 읽으면 스케줄러가 보고되기 전에 요청의 범위에서. 읽지 않은 것은 결코 도달하지.</li>
<li>refusal은 <code>403</code> 역할 refusal은 역할이 될 이유와 함께, <code>PauseTrigger</code> 스케줄러 보고서에 대한 허가가되지 않습니다. 동결을 변경하십시오. <code>9015</code> 이벤트 <code>Warning</code>, 그리고 대쉬보드가 맵핑되는 액션 로그 항목.</li>
<li><code>2xx</code> 응답은 <code>Done</code>, <code>{ "applied": false }</code> 또는 <code>404</code>는 <code>NotApplied</code>, <code>403</code>은 <code>Refused</code>, 나머지는 <code>Failed</code>로 기록합니다. 호출자가 연결을 끊으면 변경이 적용되었을 수 있지만 <code>Failed</code>로 기록합니다. 역할이 부족해 거부된 경우에는 <code>Refused</code>와 함께 필요한 역할을 기록합니다.</li>
<li><code>RequestedBy</code>은 몸의 <a href="#/quartz-4.x/packages/http-api#who-asked-for-a-run">requestedBy</a>, 다른 사람 콜러입니다. 그것은 콜걸의 단어: <code>User</code>와 비교하여 다른 사람을 상대로 남을 거부, 대쉬보드의 자격 유지, 이는 방문자를 이름.</li>
<li>감사가 거절하는 동안 던지는 감사는 서면 할 수 없습니다 (<code>9016</code>); 기록이 그대로 답변을 남긴 동안 던지는 것은 (<code>9017</code>).</li>
</ul>
<h3 id="refusing-cross-site-requests">교차 사이트 요청을 거부합니다</h3>
<blockquote class="warn">
<p><strong>WARNING</strong>은 쿠키를 사용하여 HTTP API를 인증하지 않습니다. 브라우저는 자체에 보냅니다. <code>POST …/shutdown</code>, <code>start</code>, <code>standby</code>, 일시 중지 또는 신체없이 재시작과 같은 경로는 몸이 없으므로, 운영자 방문이 CORS preflight없이 도달 할 수 있는 일반 HTML 양식이 <code>SameSite=None</code> 또는 페이지가 API의 사이트 활성화에 있습니다. 브라우저가 자체에 붙지 않거나 <code>AllowedOrigins</code>를 설정하지 않는 브라우저가 API 키 헤더를 가진 인증.</p>
</blockquote>
<p>4.9에서, <code>AllowedOrigins</code>은 브라우저가 API를 호출 할 수 있는지를 나타냅니다:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHttpApi(options =&gt;
{
    // The pages that may call the API from a browser, as scheme://host[:port].
    // A request from any other page is refused with 403; a script sends no Origin and is unaffected.
    options.AllowedOrigins.Add("https://ops.example.com");
});</code></pre>
<ul>
<li><code>Origin</code> 헤더가 현재 존재하지 않는 요청은 <code>403</code> 문제 상세 정보로 <code>Warning</code>에서 <code>9005</code>로 기록됩니다. 이 정책, <code>ReadOnly</code> 및 신체 모두 이전에 다른 모든 것을 결정합니다.</li>
<li><code>Origin</code> 패스가 없는 요청: 스크립트, 파이프라인 및 <code>HttpScheduler</code>는 아무도를 보냅니다. 동일한 링크드 인 페이지의 <code>GET</code>는 아무도를 보냅니다; API의 자체 원산지를 나열하면 게시물의 페이지입니다.</li>
<li>비교는 <code>scheme://host[:port]</code>, ignoring case에 정확하며 브라우저가 헤더를 작성합니다. 기본 포트가 왼쪽되고 <code>Origin: null</code>는 아무것도 일치합니다. 시작에 실패하지 않는 항목.</li>
<li>빈, 기본, 아무것도 확인, 그래서 기존의 콜러 변경.</li>
</ul>
<h3 id="narrowing-which-job-types-may-be-named">작업 유형이 명명 될 수 있는 좁은 설명</h3>
<p>추가 작업, 일정 및 일정 다단은 몸에 작업 유형 이름을 가지고. 공인된 콜러는 <code>NativeJob</code> (그런 실행 가능한 작업 데이터 이름)를 포함하여 <code>IJob</code>을 이름을 지정할 수 있습니다. <code>Quartz.Jobs</code>는 프로빙 경로에 있습니다. <code>IsJobTypeAllowed</code>는 이름을 제한합니다:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHttpApi(options =&gt;
{
    // The predicate sees the job type name exactly as the request spelled it. A namespace
    // prefix therefore covers every spelling of the same type - with or without the
    // assembly's version, culture and public key token.
    options.IsJobTypeAllowed = jobType =&gt; jobType.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
});</code></pre>
<ul>
<li>거부된 이름은 <code>403</code>입니다. <code>detail</code> 이름은 요청한 유형만 사용합니다.</li>
<li>refusal은 요청에 따라 다릅니다. <code>schedule-multiple</code>은 한 가지 작업이 거부되면 일괄 처리의 아무도 없습니다.</li>
<li>각 refusal은 <code>Warning</code>에서 이벤트 <code>9005</code>로 기록됩니다.</li>
<li>predicate는 <code>Type</code>이 아닌 이름을 보여줍니다. 조립 프로브가되는 것은 먼저 해결하지 않습니다. API는 (작업 유형은 이름입니다). <a href="#/quartz-4.x/packages/http-api#a-job-type-is-a-name-and-its-two-attribute-flags-may-be-absent">↗ 일 유형은 이름이며 두 개의 속성 플래그가 부패 될 수 있습니다</a></li>
<li>하나의 유형에는 여러 가지 맞춤법이 있습니다. <code>Acme.Jobs.Nightly, Acme.Jobs</code>, 또는 <code>Version</code>, <code>Culture</code> 및 <code>PublicKeyToken</code>. 네임스페이스 접두사는 모두 다룹니다. 정확한 문자열 세트는 잘못되기 쉽습니다.</li>
<li>변형 된 이름은 여전히 <code>400</code>, <code>403</code>가 아닙니다.</li>
<li>프로세스 당 한 번의 사전 처리이며 스케줄러 이름을받지 않습니다. 한 번의 스케줄러만 입력할 수 없습니다. 대쉬보드는 <code>QuartzDashboardOptions.IsJobTypeAllowed</code>을 별도로 구성했습니다. <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">↗ 작업 유형이 명명 될 수 있는 좁은 설명</a></li>
</ul>
<h2 id="through-the-dashboard-host-target">대시보드 호스트를 통해 <code>?target=</code></h2>
<p>4.9에서 다른 프로세스가 각 대상의 스케줄러를 하나의 API로 제공합니다. 대시보드 호스트 또는 <code>AddQuartzHttpClient(options =&gt; options.Target = "w1")</code>, 에이전트 또는 첨부된 저장소과 대상을 등록하는 애플리케이션, 그리고이 API를지도합니다. 요청은 쿼리의 대상을 명명합니다. 경로는 스케줄러의 이름을 유지합니다. <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">↗ HTTP API</a></p>
<pre data-lang="http"><code>GET  /quartz-api/schedulers/QuartzScheduler/jobs?target=w1
POST /quartz-api/schedulers/reporting/triggers/nightly/at-midnight/pause?target=prod</code></pre>
<ul>
<li><code>target</code>이 요청하지 않고 호스트의 자신의 스케줄러의 이름을 4.9 전에. 이름 만 대상은 <code>404</code>이며, <code>?target=</code>를 이름을 명명합니다.</li>
<li><code>target</code> 빈, 주어진 두 번, 또는 <code>/</code> 포함 <code>400</code>.</li>
<li><code>GET {ApiPath}/schedulers</code>은 <code>target</code>의 스케줄러, <code>target</code>, <code>members</code> 및 <code>lastSeenUtc</code>로 각각 매 목록으로 만듭니다.</li>
<li>자체 핸들러와 호스트의 답변은 <code>HttpScheduler</code>에 대해 실행되며 HTTP 또는 에이전트의 연결에 따라 대상에 도달합니다. 또는 첨부된 저장소에 창. 바이트가 릴레이되지 않습니다. 호스트는 사용자 정의 트리거 또는 달력 유형을 알아야합니다. 호스트의 serializer를 등록하십시오.</li>
<li><code>target</code>과의 요청에 대한 모든 응답은 <code>Quartz-Target: &lt;target&gt;</code>, % 인코딩을 운반합니다. 4.9 세 이상의 호스트는 <code>?target=</code>를 무시하고 베어 이름의 자신의 스케줄러에 대한 답변; 헤더를 확인합니다. <code>HttpScheduler</code> 게이트웨이 <code>target</code>을 체크 아웃. <a href="#/quartz-4.x/packages/http-client#through-the-dashboard-host">↗ 대쉬보드 호스트를 통해</a></li>
</ul>
<h3 id="who-may-do-what-through-a-target">대상을 통해 무엇을 할 수 있는지</h3>
<ul>
<li>모든 정책은 해결되거나 보내지기 전에 <code>SchedulerResource { SchedulerName, Target }</code>에 요청됩니다. 거부 콜러는 존재하고 그 어느 것, 그리고 목록은 이름과 표적 당 필터링되는 대상을 위해 동일한 <code>403</code>를 가져옵니다.</li>
<li>대상은 자신의 철자에 대해 물었다 : <code>?target=W1</code>은 <code>w1</code>에 대해 물었다. <code>?target=</code>가없는 베어 이름에 의해 지명 된 저장소 창은 저장소의 대상에 대해 물었다 : <code>prod</code>가 <code>…/schedulers/alpha?target=prod</code>를 거부하는 것과 <code>…/schedulers/alpha</code>를 거부하는 정책을 거부합니다. <a href="#/quartz-4.x/packages/mcp#roles">MCP</a>와 대쉬보드는 같은 규칙에 의해 요구됩니다.</li>
<li>대상은 호스트의 자격 증명을 참조, 콜러의: HTTP 대상 <code>BearerToken</code>, 에이전트 토큰. 콜러의 정체성은 전달되지 않습니다. 호스트 감사 라인에 있는 무엇이, <code>9007</code>는 키 이름을 딴, 그리고 대쉬보드의 행동 로그에서. <code>requestedBy</code>없이 일시 중지는 콜러의 이름에서 대상에 기록됩니다. <a href="#/quartz-4.x/packages/dashboard#action-log">↗ Action Log</a></li>
<li>에이전트 <code>MaxAccess</code> 및 대상의 자신의 정책은 여전히 적용; 그들의 refusal은 <code>403</code>입니다.</li>
</ul>
<h3 id="what-a-store-attached-target-serves">저장소에 넣는 대상이 어떤 의미</h3>
<table>
<thead>
<tr>
<th>노선</th>
<th><code>?target=&lt;store&gt;</code>을 통해</th>
</tr>
</thead>
<tbody><tr>
<td>읽기 : 세부 사항, 작업, 트리거, 그룹, 주, 일시, 달력, 실행 시간, 다가오는 실행, 실행 인스턴스, 클러스터 노드</td>
<td>공유 테이블에서 봉사</td>
</tr>
<tr>
<td>History, misfires, 통계, 실행 상태, 작업 필요 관심</td>
<td>저장이 <code>UseExecutionHistory()</code>에 붙어있을 때 봉사; 그렇지 않으면 <code>400</code>는 이렇게 말했습니다</td>
</tr>
<tr>
<td><code>GET …/events</code></td>
<td><code>501</code> : 데이터베이스는 이벤트 피드를 운반합니다.</td>
</tr>
<tr>
<td><code>GET …/jobs/fire-instances/{fireInstanceId}/log</code></td>
<td><code>Unreachable</code> : 프로세스가 여기에 실행되지 않습니다.</td>
</tr>
<tr>
<td>일시 중지, 재시작, 트리거, 중단, 오류에서 재설정, 일정, 재스케일, unschedule, backfill, 추가 또는 작업 삭제, 달력, <code>Clear</code></td>
<td>Served: 공유 테이블에 쓰기, 어느 노드가 일을 선택에 의해 영광</td>
</tr>
<tr>
<td><code>Start</code>, <code>Standby</code>, <code>Shutdown</code></td>
<td><code>400</code>: 그들은 하나의 과정에 속한다. 베어 이름은 그들과 동일하지 않는다</td>
</tr>
</tbody></table>
<h3 id="when-the-target-does-not-serve-it">대상이 제공하지 않는 경우</h3>
<table>
<thead>
<tr>
<th>Situation</th>
<th>상태</th>
<th><code>detail</code></th>
</tr>
</thead>
<tbody><tr>
<td>알 수없는 대상, 또는 그 뒤에 그런 스케줄러</td>
<td><code>404</code></td>
<td><code>Unknown scheduler w1/QuartzScheduler</code></td>
</tr>
<tr>
<td>아무것도 전송되지 않았습니다: 에이전트 오프라인, 거부 연결, 해결하지 않은 이름, 실패 TLS 핸디크</td>
<td><code>503</code></td>
<td><code>Target 'w1' is not reachable.</code></td>
</tr>
<tr>
<td>운송의 시간표 내에서 아무런 답이 없습니다.</td>
<td><code>504</code></td>
<td><code>Target 'w1' did not answer in time.</code> A mutating 경로 추가: 변경 될 수 또는 적용 되지 않을 수 있습니다; 재시동 하기 전에 읽으십시오.</td>
</tr>
<tr>
<td>대상은 호스트의 자격 (<code>401</code>)를 거부</td>
<td><code>502</code></td>
<td><code>Target 'w1' refused this host's credential.</code></td>
</tr>
<tr>
<td>대상이 작동을 거부 (<code>403</code>).</td>
<td><code>403</code></td>
<td><code>Target 'w1' refused:</code>과 대상의 세부 사항</td>
</tr>
<tr>
<td>대상 스케줄러가 거부 (<code>400</code> 와 <code>Quartz-ExceptionType</code>)</td>
<td><code>400</code></td>
<td>대상이 대답 한대로</td>
</tr>
<tr>
<td>대상이 너무 오래 된 경로</td>
<td><code>501</code></td>
<td><code>NotSupportedException</code>의 이름</td>
</tr>
<tr>
<td>대상이 실패했습니다 (<code>5xx</code>), 또는 읽을 수없는 무언가에 응답</td>
<td><code>502</code></td>
<td><code>Target 'w1' failed.</code></td>
</tr>
<tr>
<td>요청이 갔다 후 연결이 깨졌습니다. 대답은 일찍 종료되었거나 HTTP가 아니거나 프로토콜을 파산하지 않았습니다.</td>
<td><code>502</code></td>
<td><code>Target 'w1' failed.</code> A mutating route add the may or may not have been apply 문장: 대상이 실행할 수 있습니다</td>
</tr>
</tbody></table>
<ul>
<li><code>detail</code>은 대상의 주소를 운반합니다. 호스트 로그 <code>9010</code> (지점할 수 없음), <code>9011</code> (시간), <code>9012</code> (축축, <code>Warning</code>) 및 <code>9014</code> (지점 또는 주름을 거부, <code>Error</code>), 대상과 이유의 클래스를 naming, 주소가없는.</li>
<li>이 이름의 아무도 <code>Quartz-ExceptionType</code>.</li>
<li><strong>그 자체의 출입구 타임아웃은 없습니다.</strong> 에이전트의 <code>OperationTimeout</code> (30 s) 또는 HTTP 대상 <code>Timeout</code> 적용; HTTP 대상의 30 s 이하. 콜러의 취소는 대상에 도달합니다.</li>
</ul>
<h2 id="calling-it-from-net">.NET에서 호출하는 설명</h2>
<p><code>Quartz.HttpClient</code>은 이 계약의 클라이언트 반입니다. <code>HttpScheduler</code>는 <code>IScheduler</code>를 이 엔드포인트에 구현합니다.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.HttpClient</code></pre>
<pre data-lang="csharp"><code>IScheduler scheduler = new HttpScheduler("MyScheduler", httpClient);
await scheduler.TriggerJob(new JobKey("nightly-report"));</code></pre>
<p>컨테이너로 <code>IScheduler</code>을 등록하고, 기본 주소와 인증을 수행하는 <code>IHttpClientFactory</code> 클라이언트를 명명합니다.</p>
<p>기본 주소는 <code>/</code>로 끝나는 <code>ApiPath</code> 플러스 사이트 루트입니다. 사이트 루트의 기본 주소는 혼자 <code>404</code> 모든 통화에 답변; <code>HttpScheduler</code> 생성기에 의해 거부되는 트레일 슬래시없이 하나.</p>
<pre data-lang="csharp"><code>// The base address is the site root *plus the API path*, and it must end with "/"
builder.Services.AddHttpClient("quartz", client =&gt; client.BaseAddress = new Uri("https://scheduler.example.com/quartz-api/"));
builder.Services.AddQuartzHttpClient(schedulerName: "MyScheduler", httpClientName: "quartz");</code></pre>
<p>모든 <a href="#/quartz-4.x/packages/http-client">HTTP 클라이언트</a>는이 와이어 형식을 말할 수 있습니다. HTTP 클라이언트는 등록, 인증, serializer 일치 및 여행하지 않는 것을 다룹니다.</p>
<h2 id="the-wire-contract-is-source-generated">와이어 계약은 소스 생성</h2>
<p>API의 몸은 서버와 <code>Quartz.HttpClient</code>에 의해 공유된 소스 생성 된 <code>JsonSerializerContext</code>에 의해 설명된 닫히는 세트입니다: 스케줄러, 일 세부사항, 트리거 페이지, 문제 세부사항 및 각 요구 몸. 새로운 몸이 추가되어야 합니다.</p>
<p>3 가지가 열립니다 :</p>
<ul>
<li><code>ITrigger</code> 및 <code>ICalendar</code>는 스케줄러의 serializer 레지스트리를 상담하는 변환기에 의해 읽고 쓰고, 그래서 주문 트리거 및 달력 유형은 여행할 수 있습니다;</li>
<li><code>JobDataMap</code>의 값은 저장되는 애플리케이션이 있습니다.</li>
</ul>
<p>생성된 계약은 먼저 물었다 고 반영 두 번째, 그래서 반사는 단지 페이로드, 결코 계약.</p>
<p>서버는 생성 된 <code>ProblemDetails</code> 메타 데이터에서 오류를 작성하므로 반사 뒤에는 트림 또는 네이티브 AOT 호스트가 그없이 응답합니다. 엔드포인트는 <code>OpenAPI</code> 발전기와 같은 방식으로 설명합니다. 따라서 호스트는 4.9.2에서 <code>OpenAPI</code> 문서를 생성합니다. 기본캐시는 서버와 클라이언트를 모든 풀 요청에 실행합니다. 출판 트림 및 Native AOT을 참조하십시오. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-worked-example">↗ 일한 예제</a></p>
<h2 id="production-hardening">생산 경화</h2>
<ul>
<li><code>MapQuartzHttpApi()</code>에 인증 및 승인이 필요합니다. 시작은 아무런 상태도지도를 거부하지만 <code>AllowAnonymous()</code>도 허용하지 않습니다. 오류를 침묵시키기 위해 그것을 사용하지 마십시오.</li>
<li>이 API 또는 대쉬보드를 네트워크에 노출하지 마십시오. 작업의 유형은 요청에 문자열이며 <code>Quartz.Jobs</code>은 <code>NativeJob</code>를 넣습니다. <code>IsJobTypeAllowed</code>를 설정하면 배포의 작업 유형이 사전에 알려집니다. 어떤 작업 유형이 명명 될 수 있는지 좁은보기. <a href="#/quartz-4.x/packages/dashboard">↗ 대시보드</a> <a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">↗ 작업 유형이 명명 될 수 있는 좁은 설명</a></li>
<li><code>IncludeStackTraceInProblemDetails</code>을 생산에서 유지하십시오. 스택 추적과 <code>500</code>의 실제 메시지가 반환됩니다.</li>
<li>각 콜러에게 <code>OperationAuthorizationPolicy</code>과 함께 필요한 최소한의 <a href="#/quartz-4.x/packages/http-api#operator-roles">연산자 역할</a>: 시리스너 읽기, 연산자 일시 중지, 이력서, 트리거 및 중단, 관리자는 추가, 삭제, 재스케일, 종료 또는 작업 데이터와 트리거; 연산자 역할 참조. 이 없이, 권한이 전달하는 호출자는 모든 작업의 데이터 맵을 포함한 전체 API와 신뢰됩니다. <code>SchedulerAuthorizationPolicy</code>의 스케줄러, <code>IsJobTypeAllowed</code>의 작업 유형.</li>
<li>모든 성공적인 뮤테이션은 <code>Information</code>에서 이벤트 <code>9007</code>로 기록됩니다. <code>"Api user {User} performed {Operation} on scheduler {SchedulerName}: {Route}"</code>.<ul>
<li><code>{User}</code>은 <code>HttpContext.User.Identity.Name</code>, 또는 <code>(anonymous)</code>입니다. API를 인증하여 모든 것을 의미합니다.</li>
<li><code>{Operation}</code>은 엔드포인트의 이름입니다. <code>{Route}</code>는 대상 키를 훔치는 요청 경로입니다.</li>
<li>요청당 한 줄, 핸들러 후, <code>2xx</code> 답변 만. refusal은 <code>9005</code> 또는 <code>9009</code>입니다. 콜러의 역할; 실패는 <code>9003</code> 또는 <code>9004</code>입니다.</li>
<li><code>?target=</code>, <code>{SchedulerName}</code>의 요청은 키, <code>w1/QuartzScheduler</code>입니다. 경로는 경로이며 쿼리를 나타냅니다.</li>
<li>이 프로세스의 로그입니다. 4.9에서 <a href="#/quartz-4.x/packages/dashboard#action-log">대시보드</a>를 매핑하는 프로세스는 HTTP API를 통해 Action Log에서 API 변경 및 역할 refusal을 입력합니다. 대시보드 동작은 여기에 없습니다. 모든 이벤트: <a href="#/quartz-4.x/log-events">로그 이벤트</a>.</li>
</ul>
</li>
<li><code>ReadOnly</code>을 설정하지 않는 API를 통해 작성해야, 뿐만 아니라 대시보드, 모니터링 또는 보고서를 피드;만 읽는 읽는. <a href="#/quartz-4.x/packages/http-api#serving-reads-only">↗ 서빙 읽기 만</a></li>
<li><code>MaxPageSize</code> 세트를 남겨두면 한 요청이 언바운드 결과를 로드할 수 없습니다.</li>
<li>클러스터에서 API 호출은 클러스터 전체적인 효과로 스케줄러 제어 작업입니다.</li>
<li>제한이 없습니다. ASP.NET Core의 rate limiter 미들웨어는 endpoint에 적용되며 Quartz은 none을 구성합니다.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.AspNetCore">Quartz.AspNetCore</a> serves scheduler management endpoints from
an ASP.NET Core application. This page covers the server and the wire format; to call the endpoints from .NET,
see <a href="#/quartz-4.x/packages/http-client">HTTP Client</a>, whose <code>HttpScheduler</code> implements <code>IScheduler</code> over this contract.</p>
<h2 id="installation">Installation</h2>
<p><code>Quartz.AspNetCore</code> depends on <code>Quartz</code>, so one reference is enough:</p>
<pre data-lang="shell"><code>dotnet add package Quartz.AspNetCore</code></pre>
<h2 id="basic-setup">Basic setup</h2>
<p>Configure Quartz and enable the HTTP API:</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartz(q =&gt; { });
builder.Services.AddQuartzHttpApi();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<ul>
<li>One set of endpoints serves every scheduler in the container; each request names its scheduler. So the API
is added to the container, and there is no <code>IQuartzBuilder</code> form.</li>
<li>The order of the three calls does not matter: nothing is built until the service provider is.</li>
</ul>
<p>Map endpoints:</p>
<pre data-lang="csharp"><code>WebApplication app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapQuartzHttpApi("/quartz-api").RequireAuthorization();</code></pre>
<p>Quartz authorizes but does not authenticate. <code>UseAuthentication</code> needs a scheme the application registered, such
as <code>AddAuthentication(…).AddJwtBearer()</code> or an API-key handler. Calling <code>UseAuthentication()</code> with no scheme
registered fails at startup, resolving <code>IAuthenticationSchemeProvider</code>.</p>
<blockquote class="danger">
<p><strong>DANGER</strong>  A mapping that says nothing about authorization does not start
The API has no authentication or authorization of its own, and its endpoints mutate schedulers, <code>shutdown</code> and
<code>clear</code> included. A scheduled job's type is a <strong>string from the request</strong>, resolved later with <code>Type.GetType</code>
against the host's probing path. With <a href="#/quartz-4.x/packages/quartz-jobs#nativejob"><code>Quartz.Jobs</code></a> there (<code>Quartz.Plugins</code> depends
on it), the string can name <code>NativeJob</code>, which starts a process: an unauthenticated endpoint is remote code
execution.</p>
<p>So <code>app.MapQuartzHttpApi()</code> with no authorization statement fails at startup, in
<code>IHostedLifecycleService.StartingAsync</code> (before the server binds its listener). The message names the three
statements:</p>
<ul>
<li><code>app.MapQuartzHttpApi().RequireAuthorization()</code> authorizes the whole API;</li>
<li><code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code> authorizes each scheduler; see
<a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">Authorizing per scheduler</a>;</li>
<li><code>app.MapQuartzHttpApi().AllowAnonymous()</code> serves it to anyone, deliberately.</li>
</ul>
<p>Also accepted: a non-null <code>AuthorizationOptions.FallbackPolicy</code>, or <code>RequireAuthorization()</code> on a <code>MapGroup</code> the
API is mapped into (group metadata flows into the endpoints). An application that calls <code>AddQuartzHttpApi()</code> and
maps nothing is not checked.</p>
<p><strong><code>AllowAnonymous()</code> on a group counts, and it wins.</strong> With <code>app.MapGroup("/ops").AllowAnonymous()</code>, the API
mapped into it starts and serves the whole mutating API to anyone, <em>even if</em> the mapping also says
<code>RequireAuthorization()</code>. ASP.NET Core's authorization middleware gives <code>IAllowAnonymous</code> precedence over any
<code>IAuthorizeData</code>, in any order. The guard cannot tell a deliberate <code>AllowAnonymous()</code> from an inherited one.</p>
<p><strong>Some mappings are checked a moment late.</strong> At <code>StartingAsync</code> the guard sees only endpoints reachable from the
route builder <code>Map*</code> was called on, and a <code>RouteGroupBuilder</code>'s endpoints do not yet carry the group's
conventions. A <code>MapGroup(...).MapQuartzHttpApi()</code>, and anything mapped from <code>Startup.Configure</code>/<code>UseEndpoints</code>,
is checked in <code>StartedAsync</code> instead. The host still stops, but an unauthorized API of that shape answers
requests between the web host starting and the guard throwing. Map it on the application directly to avoid that
window.</p>
</blockquote>
<h3 id="where-the-api-is-served">Where the API is served</h3>
<p>The default is <code>/quartz-api</code>. Change it at the map site or at registration:</p>
<pre data-lang="csharp"><code>// at the map site, beside the application's other routes
app.MapQuartzHttpApi("/ops/api").RequireAuthorization();

// or at registration
builder.Services.AddQuartzHttpApi(options =&gt; options.ApiPath = "/ops/api");</code></pre>
<ul>
<li>If both are given, <strong>the pattern passed to <code>MapQuartzHttpApi</code> wins</strong>. The parameterless overload uses
<code>ApiPath</code>.</li>
<li>A map-site pattern must start with <code>/</code>, the same rule as <code>ApiPath</code>.</li>
</ul>
<h2 id="every-endpoint">Every endpoint</h2>
<p>Seventy-eight routes in four groups.</p>
<ul>
<li><code>{ApiPath}</code> is <code>/quartz-api</code> unless changed. <code>{name}</code> is the scheduler; every route but the first has one.</li>
<li>Every route with <code>{name}</code> is subject to <a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler"><code>SchedulerAuthorizationPolicy</code></a> when set.</li>
<li>From 4.9, every route with <code>{name}</code> also takes <code>?target=</code>, naming a scheduler behind a target of the host; see
<a href="#/quartz-4.x/packages/http-api#through-the-dashboard-host-target">Through the dashboard host</a>.</li>
<li>An unknown scheduler is <code>404</code> on every route.</li>
<li><strong>Answers</strong> uses the <a href="#/quartz-4.x/packages/http-api#response-shape-conventions">response-shape conventions</a>: <em>empty</em> is <code>200</code> with no body;
<code>{ applied }</code> is the one-flag form; <code>{ groups }</code> / <code>{ jobs }</code> / <code>{ triggers }</code> are the group-matcher and
key-set forms; <em>paged</em> is the <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">paged envelope</a>.</li>
</ul>
<h3 id="schedulers-—-24">Schedulers — 24</h3>
<table>
<thead>
<tr>
<th>Method</th>
<th>Path</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers</code></td>
<td>Every scheduler the container knows, built or only registered (<a href="#/quartz-4.x/packages/http-api#the-scheduler-listing-carries-registrations">below</a>); names no scheduler, so it filters itself</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}</code></td>
<td>The scheduler and its <code>SchedulerMetadata</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/context</code></td>
<td><code>{ context }</code>, <a href="#/quartz-4.x/packages/http-api#the-scheduler-context-travels-as-text">every value as text</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/start</code></td>
<td>empty; <code>?delay=00:00:30</code> delays; <code>400</code> for a negative delay or a <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">store-attached window</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/standby</code></td>
<td>empty; <code>400</code> for a store-attached window</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/shutdown</code></td>
<td>empty; <code>?waitForJobsToComplete=true</code> waits for running jobs; <code>400</code> for a store-attached window</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/clear</code></td>
<td>empty; deletes every job, trigger and calendar</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/pause-all</code></td>
<td>empty; optional <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">reason body</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/resume-all</code></td>
<td>empty</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/nodes</code></td>
<td>The cluster's nodes (<a href="#/quartz-4.x/packages/http-api#cluster-nodes">below</a>)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/events</code></td>
<td>Live events as <code>text/event-stream</code> (<a href="#/quartz-4.x/packages/http-api#the-event-stream">below</a>)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/executions</code></td>
<td>A page of what the scheduler ran (<a href="#/quartz-4.x/packages/http-api#execution-history">below</a>)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/executions/{entryId}</code></td>
<td>One execution with its captured <code>log</code>; <code>404</code> when there is no such row</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/misfires</code></td>
<td>A page of missed firings</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/misfires/count</code></td>
<td><code>{ count }</code> since <code>?since=</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/job-status</code></td>
<td><em>paged</em> <a href="#/quartz-4.x/packages/http-api#job-run-status">job run statuses</a></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/job-status/{jobGroup}/{jobName}</code></td>
<td>One job's run status; <code>404</code> when no run is recorded</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/job-status/fetch</code></td>
<td>The run statuses of up to 1000 jobs; a read</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/trigger-status</code></td>
<td><em>paged</em> <a href="#/quartz-4.x/packages/http-api#trigger-run-status">trigger run statuses</a>, from 4.9</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/trigger-status/fetch</code></td>
<td>The run statuses of up to 1000 triggers; a read, from 4.9</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/history/statistics</code></td>
<td><a href="#/quartz-4.x/packages/http-api#run-statistics">Runs per bucket</a>, by result, with duration percentiles</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>{ApiPath}/schedulers/{name}/execution-limits</code></td>
<td><code>{ limits, useTriggerGroupWhenUnset }</code>; <code>limits</code> is <code>null</code> when nothing is limited. Keys are configuration's: a group, <code>_</code>, <code>*</code>, or a <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">prefix</a> such as <code>tenant:*</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>{ApiPath}/schedulers/{name}/execution-limits</code></td>
<td>empty; replaces the whole set</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td><code>{ApiPath}/schedulers/{name}/execution-limits</code></td>
<td>empty; same as posting an empty set</td>
</tr>
</tbody></table>
<h3 id="jobs-—-24">Jobs — 24</h3>
<p>Every path below is prefixed <code>{ApiPath}/schedulers/{name}</code>.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Path</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>…/jobs</code></td>
<td>paged job headers</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/fetch</code></td>
<td>Whole job details for a page of keys, at most 1000</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}</code></td>
<td>The job detail</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/exists</code></td>
<td><code>{ exists }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/triggers</code></td>
<td>Every trigger pointing at that job</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/fire-instances</code></td>
<td>paged fire instances (<a href="#/quartz-4.x/packages/http-api#fire-instances">below</a>)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/fire-instances/{fireInstanceId}/log</code></td>
<td>The lines a running firing logged after <code>?after=</code>, read where it runs (<a href="#/quartz-4.x/packages/http-api#a-running-firing-s-log">below</a>)</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/health</code></td>
<td>The jobs that <a href="#/quartz-4.x/packages/http-api#jobs-that-need-attention">need attention</a>, gravest first. From 4.10</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/health/fetch</code></td>
<td>Whether up to 1000 jobs need attention; a read. From 4.10</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/pause</code></td>
<td><code>{ applied }</code>; optional <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">reason body</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/pause</code></td>
<td><code>{ groups }</code>; group matcher in the query string; optional reason body</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/keys/pause</code></td>
<td><code>{ jobs }</code>; key set in the body, with an optional <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">reason</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/resume</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/resume</code></td>
<td><code>{ groups }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/keys/resume</code></td>
<td><code>{ jobs }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/trigger</code></td>
<td>empty; fires the job now; body may carry a <code>JobDataMap</code> for this firing, and from 4.10 <a href="#/quartz-4.x/packages/http-api#who-asked-for-a-run">who asked</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}/interrupt</code></td>
<td><code>{ applied }</code>; every execution of the job</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/interrupt/{fireInstanceId}</code></td>
<td><code>{ applied }</code>; the one firing</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td><code>…/jobs/{jobGroup}/{jobName}</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/delete</code></td>
<td><code>{ jobs }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs/delete-by-group</code></td>
<td><code>{ jobs }</code>; group matcher in the query string</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/jobs</code></td>
<td>empty; adds the job; <code>replace</code> and <code>storeNonDurableWhileAwaitingScheduling</code> are body fields</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/groups</code></td>
<td>paged job groups; the four <code>name*</code> filters, <code>paused</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/jobs/groups/{jobGroup}/paused</code></td>
<td><code>{ paused, pause }</code></td>
</tr>
</tbody></table>
<h3 id="triggers-—-25">Triggers — 25</h3>
<table>
<thead>
<tr>
<th>Method</th>
<th>Path</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>…/triggers</code></td>
<td>paged trigger headers</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/fetch</code></td>
<td>Whole triggers for a page of keys, at most 1000</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}</code></td>
<td>The trigger</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/exists</code></td>
<td><code>{ exists }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/state</code></td>
<td><code>{ state, pause, declaredAtStartup }</code>; <code>state</code> is the <code>TriggerState</code> name. <code>declaredAtStartup</code>, from 4.9: whether the next start stores the trigger again over a change made to it; <code>null</code> when the scheduler cannot say. See <a href="#/quartz-4.x/packages/dashboard#a-trigger-declared-at-start-up">A trigger declared at start-up</a></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/fire-times</code></td>
<td><code>{ fireTimesUtc }</code>; <code>?count=</code> 1 to 100, <code>10</code> by default; <a href="#/quartz-4.x/packages/http-api#upcoming-fire-times">below</a>. From 4.7</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/reset-from-error-state</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/keys/reset-from-error-state</code></td>
<td><code>{ triggers }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/pause</code></td>
<td><code>{ applied }</code>; optional <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why">reason body</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/pause</code></td>
<td><code>{ groups }</code>; optional reason body</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/keys/pause</code></td>
<td><code>{ triggers }</code>; optional reason beside the keys</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/resume</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/resume</code></td>
<td><code>{ groups }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/keys/resume</code></td>
<td><code>{ triggers }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/groups</code></td>
<td>paged trigger groups; the four <code>name*</code> filters, <code>paused</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/groups/{triggerGroup}/paused</code></td>
<td><code>{ paused, pause }</code></td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/triggers/upcoming-fires</code></td>
<td>Every fire of every trigger in a window, earliest first; <code>?to=</code> required; <a href="#/quartz-4.x/packages/http-api#upcoming-fires-between-two-times">below</a>. From 4.9</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/schedule</code></td>
<td><code>{ firstFireTimeUtc }</code>; one job and its trigger. A trigger alone may carry <code>onConflict</code> (<code>Throw</code>, <code>Replace</code>, <code>Keep</code>, <code>KeepEarlier</code>); the answer then adds <code>outcome</code> (<code>Created</code>, <code>Replaced</code>, <code>Kept</code>). See <a href="#/quartz-4.x/how-tos/one-off-job#scheduling-over-a-firing-that-is-already-there">One-off job</a>. May store it <a href="#/quartz-4.x/packages/http-api#a-trigger-can-be-scheduled-paused">paused</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/schedule-multiple</code></td>
<td>empty; several jobs and their triggers; may store them <a href="#/quartz-4.x/packages/http-api#a-trigger-can-be-scheduled-paused">paused</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/unschedule</code></td>
<td><code>{ applied }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/unschedule</code></td>
<td><code>{ triggers }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/unschedule-by-group</code></td>
<td><code>{ triggers }</code>; group matcher in the query string</td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/reschedule</code></td>
<td><code>{ firstFireTimeUtc }</code>; <strong><code>null</code></strong> when the trigger did not exist. From 4.11 it may <a href="#/quartz-4.x/packages/http-api#a-reschedule-can-keep-a-pause">keep a pause</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/update-details</code></td>
<td><code>{ applied }</code>; edits the trigger <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">as a patch</a></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/triggers/{triggerGroup}/{triggerName}/backfill</code></td>
<td>What it found and scheduled; <a href="#/quartz-4.x/packages/http-api#backfilling-a-trigger">below</a>. From 4.3</td>
</tr>
</tbody></table>
<h3 id="calendars-—-5">Calendars — 5</h3>
<table>
<thead>
<tr>
<th>Method</th>
<th>Path</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td><code>…/calendars</code></td>
<td>paged calendar names</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/calendars/{calendarName}</code></td>
<td>The calendar</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>…/calendars/{calendarName}/exists</code></td>
<td><code>{ exists }</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>…/calendars</code></td>
<td>empty; adds or replaces; <code>replace</code> and <code>updateTriggers</code> are body fields</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td><code>…/calendars/{calendarName}</code></td>
<td><code>{ applied }</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>TIP</strong>  Why <code>schedule-multiple</code> is not <code>schedule</code>
<code>POST …/triggers/schedule</code> answers with one first fire time. Several jobs have several, so the plural form is a
separate route with an empty body.</p>
</blockquote>
<h2 id="names-in-a-path">Names in a path</h2>
<p>Names, groups, the scheduler name and fire instance ids go into the path percent-encoded. ASP.NET Core decodes
the path before routing, so every character arrives as written, with two exceptions:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>The server reads</th>
<th><code>HttpScheduler</code></th>
</tr>
</thead>
<tbody><tr>
<td>contains <code>/</code>, such as <code>a/b</code></td>
<td><code>a%2Fb</code>: routing leaves <code>%2F</code> encoded</td>
<td>refuses it</td>
</tr>
<tr>
<td><code>.</code> or <code>..</code></td>
<td>nothing: the segment is removed, and another route answers</td>
<td>refuses it</td>
</tr>
</tbody></table>
<ul>
<li>A name spelled <code>a%2Fb</code> also arrives as <code>a%2Fb</code>, so the server cannot tell the two apart.</li>
<li>The refusal is an <code>ArgumentException</code> naming the value, its route parameter and the route. Nothing is sent.</li>
<li>Members that take a set of keys send them in the body, where any name works: <code>PauseJobs(keys)</code>,
<code>ResumeJobs(keys)</code>, <code>DeleteJobs(keys)</code>, <code>UnscheduleJobs(keys)</code>, <code>GetJobDetails(keys)</code>, <code>GetTriggers(keys)</code> and
the trigger forms. See <a href="#/quartz-4.x/packages/http-api#a-whole-set-of-keys-in-one-call">A whole set of keys in one call</a>.</li>
<li>Matcher values in the query string, such as <code>?groupEquals=</code>, are percent-encoded too, and any character works.</li>
</ul>
<h2 id="the-scheduler-listing-carries-registrations">The scheduler listing carries registrations</h2>
<p><code>GET {ApiPath}/schedulers</code> lists every scheduler the container has <em>registered</em> or <em>built</em>, ordered by name. It is
not paged.</p>
<pre data-lang="json"><code>[
  {
    "name": "acme",
    "schedulerInstanceId": null,
    "status": null,
    "origin": "Container",
    "target": null,
    "members": [],
    "lastSeenUtc": null
  },
  {
    "name": "core",
    "schedulerInstanceId": "web-01",
    "status": "Running",
    "origin": "Container",
    "target": null,
    "members": [],
    "lastSeenUtc": null
  }
]</code></pre>
<ul>
<li><p><code>status</code> and <code>schedulerInstanceId</code> are both <code>null</code> for a registration nothing has built; listing does not
build it. This is the only way to tell "this tenant has not started" from "no such tenant": the scheduler's
own routes answer <code>404</code> for both.</p>
</li>
<li><p><code>origin</code> says where the scheduler came from:</p>
<table>
<thead>
<tr>
<th><code>origin</code></th>
<th>The scheduler</th>
</tr>
</thead>
<tbody><tr>
<td><code>Container</code></td>
<td>registered by <code>AddQuartz()</code> or <code>AddQuartz(name, …)</code></td>
</tr>
<tr>
<td><code>Runtime</code></td>
<td>bound into the repository by hand, such as one built by <code>QuartzSchedulerBuilder</code></td>
</tr>
<tr>
<td><code>Remote</code></td>
<td>an <code>HttpScheduler</code> from <code>AddQuartzHttpClient</code>; it runs in another process. <code>target</code> is its <code>HttpClientOptions.Target</code>, or <code>null</code></td>
</tr>
<tr>
<td><code>Window</code></td>
<td>a never-started scheduler over a <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">store the dashboard attached</a>; <code>target</code> names the store</td>
</tr>
<tr>
<td><code>Agent</code></td>
<td>reached through an agent that dialed in; <code>target</code> is the agent's name and <code>lastSeenUtc</code> when it last spoke (4.5)</td>
</tr>
<tr>
<td><code>Cluster</code></td>
<td>several targets fronting <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">one cluster</a>; <code>target</code> is <code>a+b+c</code> and <code>members</code> lists the targets (4.5)</td>
</tr>
</tbody></table>
</li>
<li><p><code>target</code>, <code>members</code> and <code>lastSeenUtc</code> were added in 4.2 and 4.5; a client built against the four original
fields keeps reading the listing.</p>
</li>
<li><p><code>{name}</code> in every other route is a bare scheduler name, which resolves to the scheduler reached through no
target. A name held only by targets answers <code>404</code> naming them; the API does not address a targeted scheduler
in 4.5.</p>
</li>
</ul>
<h2 id="enums-travel-as-names">Enums travel as names</h2>
<p>Every enum on the wire (<code>status</code>, <code>state</code>, <code>repeatIntervalUnit</code>, a <code>daysOfWeek</code> entry, …) is spelled as its C#
member name:</p>
<pre data-lang="json"><code>{ "status": "Running" }
{ "state": "Paused" }</code></pre>
<ul>
<li>The names are the contract and are stable across versions.</li>
<li>Numeric forms are still <em>accepted</em> on input, so an older client's <code>?state=1</code> works.</li>
<li>Query-string filters take a name too: <code>?state=Paused</code>.</li>
<li>A name the server does not know, in a request, is <code>400</code>.</li>
</ul>
<p><strong>A new name and an older client.</strong> A later release can add a member to an enum on the wire.</p>
<table>
<thead>
<tr>
<th>Client</th>
<th>A name it does not know</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.HttpClient</code> 4.4 or later, which a dashboard's HTTP target uses</td>
<td>Reads it: see <a href="#/quartz-4.x/packages/http-client#a-host-newer-than-the-client">A host newer than the client</a>. A new name needs no hiding</td>
</tr>
<tr>
<td><code>Quartz.HttpClient</code> 4.3 or earlier</td>
<td>Fails the whole call, or ends the event stream. A 4.4 host keeps its new names from it: <code>Vetoed</code> misfires are <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for">listed only when asked for</a></td>
</tr>
<tr>
<td>Your own</td>
<td>Should skip what it does not know, because a later host may send it</td>
</tr>
</tbody></table>
<h2 id="a-job-type-is-a-name-and-its-two-attribute-flags-may-be-absent">A job type is a name, and its two attribute flags may be absent</h2>
<p><code>jobType</code> is an assembly-qualified type name, treated as text. The server resolves neither incoming nor outgoing
names; the type is loaded only when the job fires and when a store derives the job's attributes.</p>
<p><code>concurrentExecutionDisallowed</code> and <code>persistJobDataAfterExecution</code> are therefore <strong>nullable</strong>:</p>
<ul>
<li><strong>stated</strong> (<code>true</code> / <code>false</code>): your value, overriding the type's attributes;</li>
<li><strong>omitted or <code>null</code></strong>: whatever <code>[DisallowConcurrentExecution]</code> and <code>[PersistJobDataAfterExecution]</code> on the
type say, decided by the side that resolves the type.</li>
</ul>
<pre data-lang="json"><code>{
  "job": {
    "name": "nightly", "group": "reports",
    "jobType": "Acme.Jobs.NightlyReport, Acme.Jobs",
    "durable": true,
    "jobDataMap": {}
  },
  "replace": true
}</code></pre>
<p>That request keeps the job's <code>[DisallowConcurrentExecution]</code>. Before 4.0 rc.1 the fields were plain booleans,
so an omitted field stored <code>false</code> and a job declared unsafe to run concurrently was stored as safe.</p>
<p>A job whose type the answering process cannot resolve reports both flags as <code>null</code>, instead of a <code>500</code>, for
example on a node without the job's assembly.</p>
<h2 id="durations-travel-as-timespan">Durations travel as <code>TimeSpan</code></h2>
<p>Every duration, in bodies and query strings, is a <code>TimeSpan</code> in its invariant form, for example
<code>"repeatIntervalTimeSpan": "120.02:30:59.9990000"</code>:</p>
<pre data-lang="text"><code>POST {ApiPath}/schedulers/{name}/start?delay=00:00:30</code></pre>
<h2 id="the-scheduler-context-travels-as-text">The scheduler context travels as text</h2>
<p><code>GET {ApiPath}/schedulers/{name}/context</code> returns <strong>every value as a string</strong>: a non-string value as its invariant
text, a null as null.</p>
<pre data-lang="json"><code>{
  "context": {
    "activeFrom": "2025-06-01T12:30:00.0000000+00:00",
    "nothing": null,
    "retries": "4352",
    "tenant": "acme"
  }
}</code></pre>
<ul>
<li>Instants (<code>DateTimeOffset</code>, <code>DateTime</code>) use the round-trip <code>"O"</code> format, as elsewhere on the wire.</li>
<li>Entries are ordered by key, ordinally.</li>
<li>A client gets strings whatever the types were in the scheduler's process. A value whose type a caller must act
on belongs in its own endpoint.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  The scheduler context is not a secret store
<strong>Every</strong> entry is returned, falling back to <code>Convert.ToString</code>. For a record or struct with a compiler-generated
<code>ToString</code>, that is every field. One authorized <code>GET</code> dumps the whole map, including any connection strings or
API keys, and <a href="#/quartz-4.x/packages/quartz-jobs#directoryscanjob">Jobs</a> puts shared instances there. Any authorized caller can read
the context, as with a job's data map. Keep secrets in <code>IConfiguration</code>, a key vault or the container, and put a
<em>name</em> in the context if a job needs to find one.</p>
</blockquote>
<h2 id="response-shape-conventions">Response-shape conventions</h2>
<p>A <code>200</code> has a body only when the operation has something to report that the caller could not work out: a
computed value, or whether it applied.</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td>A read that found its target</td>
<td><code>200</code> with the object</td>
</tr>
<tr>
<td>A read whose target does not exist</td>
<td><code>404</code> with RFC 7807 problem details</td>
</tr>
<tr>
<td>A mutation that always acts</td>
<td><code>200</code> with an <strong>empty body</strong></td>
</tr>
<tr>
<td>A mutation that may be a no-op</td>
<td><code>200</code> with <code>{ "applied": … }</code></td>
</tr>
<tr>
<td>…the same, for a group matcher or key set</td>
<td><code>200</code> with what it applied to: <code>{ "groups": [ … ] }</code>, <code>{ "jobs": [ … ] }</code>, <code>{ "triggers": [ … ] }</code></td>
</tr>
<tr>
<td>A mutation that computed something</td>
<td><code>200</code> with that value, e.g. <code>{ "firstFireTimeUtc": … }</code></td>
</tr>
<tr>
<td>Any operation on an unknown scheduler</td>
<td><code>404</code></td>
</tr>
</tbody></table>
<ul>
<li>Always-acting mutations: <code>AddJob</code>, <code>TriggerJob</code>, <code>PauseAll</code>, <code>ScheduleJobs</code>, <code>AddCalendar</code>, <code>Start</code>, <code>Standby</code>,
<code>Shutdown</code>, <code>Clear</code>, the execution-limit writes.</li>
<li><code>{ "firstFireTimeUtc": … }</code> comes from schedule and reschedule.</li>
<li><code>applied</code> is the only flag: the entity existed and the operation changed it. An operation that cannot answer
that about one entity is a key-set form and answers with keys.</li>
<li>A key-set delete or unschedule <strong>still acts on the keys it found</strong> on a partial hit, so it answers with those
keys; a boolean could not tell "some missing" from "nothing happened".</li>
</ul>
<h3 id="errors-are-one-shape-per-kind">Errors are one shape per kind</h3>
<p>Every error is RFC 7807 problem details. A <strong>client-actionable</strong> error (every <code>400</code> and <code>404</code>) carries <code>type</code>,
<code>title</code>, <code>status</code>, <code>detail</code> and <code>Quartz-ExceptionType</code>, the exception the server raised:</p>
<pre data-lang="json"><code>{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "Bad Request",
  "status": 400,
  "detail": "The scheduler has been shut down",
  "Quartz-ExceptionType": "SchedulerException"
}</code></pre>
<p>A client maps Quartz exception names (<code>SchedulerException</code>, <code>JobPersistenceException</code>,
<code>ObjectAlreadyExistsException</code>, …) back to typed exceptions and treats other values as opaque; <code>HttpScheduler</code>
does this. <code>Quartz-ExceptionStackTrace</code> is added only when <code>IncludeStackTraceInProblemDetails</code> is on.</p>
<p>A <code>501</code> carries the same members, naming <code>NotSupportedException</code>: what serves the route cannot answer it, such
as a history store that <a href="#/quartz-4.x/packages/http-api#execution-history">cannot read its rows</a> or keeps no <a href="#/quartz-4.x/packages/http-api#job-run-status">run status</a>.</p>
<p>A <strong><code>500</code> carries neither <code>Quartz-ExceptionType</code> nor the exception's message</strong>, because a driver's message can
name the server, database, login or constraint. <code>detail</code> is a fixed sentence; the real message is logged:</p>
<pre data-lang="json"><code>{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.1",
  "title": "An error occurred while processing your request.",
  "status": 500,
  "detail": "The scheduler failed to handle the request. The failure is recorded in the server's log."
}</code></pre>
<p><code>IncludeStackTraceInProblemDetails</code> puts the message back beside the stack trace.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The <code>500</code> <code>detail</code> is a constant: match a client on the status code only.</p>
</blockquote>
<p>One <code>400</code> has <strong>no</strong> body: a query parameter the framework cannot bind (<code>?skip=not-a-number</code>,
<code>?includeTotalCount=maybe</code>) is rejected before the endpoint. Anything the endpoint rejects (<code>?skip=-1</code>,
<code>?take=lots</code>, <code>?state=not-a-state</code>, a job with no name, unparseable JSON) answers with problem details.</p>
<h2 id="listing-endpoints-are-paged">Listing endpoints are paged</h2>
<p>Every listing (jobs, triggers, calendars, the two group listings) takes <code>skip</code>, <code>take</code> and <code>includeTotalCount</code> and
returns a paged envelope:</p>
<pre data-lang="json"><code>{
  "items": [ /* ... */ ],
  "hasMore": true,
  "totalCount": 4213
}</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Default</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>take</code></td>
<td>250 (<code>PagedQuery.DefaultTake</code>)</td>
<td><strong><code>?take=all</code></strong> (<code>PagedQuery.All</code> in code) asks for as many as the server allows</td>
</tr>
<tr>
<td><code>includeTotalCount</code></td>
<td><code>false</code></td>
<td><code>totalCount</code> is <code>null</code> unless requested; it costs a second query</td>
</tr>
</tbody></table>
<ul>
<li><code>hasMore</code> is exact.</li>
<li>A count without rows: <code>?take=0&amp;includeTotalCount=true</code>, answered with the count query alone.</li>
</ul>
<p><code>QuartzHttpApiOptions.MaxPageSize</code> bounds one request, default <strong>1000</strong>, the same as the
<a href="#/quartz-4.x/packages/http-api#a-whole-set-of-keys-in-one-call">bulk key fetch</a>.</p>
<ul>
<li>A <strong>number</strong> above the cap is a <code>400</code> naming the cap and the setting that raises it. That includes
<code>?take=2147483647</code>, the number behind the old sentinel.</li>
<li><strong><code>all</code></strong> is <em>capped</em>, not refused. A listing under the cap answers as if there were no cap; <code>hasMore</code> says when
it was cut. This keeps the 3.x-compatible listings (<code>GetJobKeys</code> and its neighbours) working through
<a href="#/quartz-4.x/packages/http-client"><code>HttpScheduler</code></a>, which throws on a truncated answer instead of returning a short list.</li>
<li>Set <code>MaxPageSize</code> to <code>0</code> for an export or migration that must take everything in one call.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> <code>take</code> is a string in the OpenAPI document
It accepts a number or <code>all</code>, so the six listing operations describe <code>take</code> as
<code>"A page size, or \\"all\\" for everything up to MaxPageSize"</code>. A generated client takes a string: pass the number
as text.</p>
</blockquote>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Returns</th>
<th>Filters (besides paging)</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET {ApiPath}/schedulers/{name}/jobs</code></td>
<td>Job headers¹</td>
<td><code>groupEquals</code>, <code>groupContains</code>, <code>groupStartsWith</code>, <code>groupEndsWith</code>, and the four <code>name*</code> filters</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/jobs/groups</code></td>
<td>Job groups: <code>name</code>, <code>paused</code></td>
<td><code>nameEquals</code>, <code>nameContains</code>, <code>nameStartsWith</code>, <code>nameEndsWith</code>, <code>paused</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/triggers</code></td>
<td>Trigger headers²</td>
<td>the four <code>group*</code> and four <code>name*</code> filters, <code>jobName</code> + <code>jobGroup</code> (both or neither), <code>calendarName</code>, <code>state</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/triggers/groups</code></td>
<td>Trigger groups: <code>name</code>, <code>paused</code></td>
<td><code>nameEquals</code>, <code>nameContains</code>, <code>nameStartsWith</code>, <code>nameEndsWith</code>, <code>paused</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/calendars</code></td>
<td>Calendar names</td>
<td><code>nameEquals</code>, <code>nameContains</code>, <code>nameStartsWith</code>, <code>nameEndsWith</code></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/jobs/fire-instances</code></td>
<td>Fire instances³</td>
<td>the four <code>group*</code> and four <code>name*</code> filters (on the <em>trigger</em>), <code>jobName</code> + <code>jobGroup</code> (both or neither), <code>schedulerInstanceId</code>, <code>state</code></td>
</tr>
</tbody></table>
<p>¹ Key, description, <code>jobType</code> (the assembly-qualified name the detail body carries), durable,
concurrent-execution-disallowed, persist-job-data, requests-recovery.
² Key, job key, description, trigger type, state, start/end/next/previous fire times, calendar name, priority,
execution group, retry policy and attempt, and <a href="#/quartz-4.x/packages/http-api#continuations">what the trigger is waiting for</a>. From 4.8,
<code>scheduleDescription</code>, the schedule in words
(<a href="#/quartz-4.x/tutorial/more-about-triggers#describing-a-schedule"><code>DescribeSchedule</code></a>, for display only), and
<code>scheduleExpression</code>, the cron expression or recurrence rule (<code>null</code> for the other kinds). Both are <code>null</code> for a
trigger the host could not read, and absent from an older host. The host reads the page's triggers in one batch
to fill them.
³ <code>fireInstanceId</code>, trigger key, job key (<code>null</code> while only reserved), <code>schedulerInstanceId</code>, <code>state</code>,
<code>fireTimeUtc</code>, <code>scheduledFireTimeUtc</code>, <code>executionGroup</code>, and what the job
<a href="#/quartz-4.x/how-tos/progress-and-execution-logs#report-progress">last reported</a>: <code>progress</code> (0–100) and
<code>progressMessage</code>, both <code>null</code> until it reports. From 4.7, <code>interruptRequestedUtc</code>: when another node asked the
firing to stop, <code>null</code> when no request is pending or the host is older.</p>
<ul>
<li>Results are ordered by group, then name, on every page. Fire instances add the fire instance id, since one
trigger can have several firings at once.</li>
<li>At most one <code>name*</code> filter per request; more is a <code>400</code>.</li>
<li>Filter text is literal, not a wildcard: a calendar named <code>50%</code> matches <code>?nameStartsWith=50%25</code>.</li>
</ul>
<h3 id="fire-instances">Fire instances</h3>
<p><code>GET {ApiPath}/schedulers/{name}/jobs/fire-instances</code> lists firings, not job-execution contexts. It is
store-backed, so with a persistent store it covers the whole cluster.</p>
<table>
<thead>
<tr>
<th><code>state</code></th>
<th>Lists</th>
</tr>
</thead>
<tbody><tr>
<td>none (default)</td>
<td>running firings (<code>Executing</code>)</td>
</tr>
<tr>
<td><code>Any</code></td>
<td>everything</td>
</tr>
<tr>
<td><code>Acquired</code></td>
<td>reservations</td>
</tr>
<tr>
<td>anything else</td>
<td><code>400</code></td>
</tr>
</tbody></table>
<p>Caveats for a UI:</p>
<ul>
<li>A firing an <code>ITriggerListener</code> vetoes completes when the veto is applied. It can be listed only between the
store recording the firing and the veto decision.</li>
<li>Elapsed time is your clock minus <code>fireTimeUtc</code>, written by the firing node's clock. With skewed clocks it can be
negative; clamp at zero.</li>
<li><code>scheduledFireTimeUtc</code> is the schedule the owning node recorded; after a misfire, the <em>rescheduled</em> time. Its gap
to <code>fireTimeUtc</code> is not misfire lateness.</li>
</ul>
<p><code>POST {ApiPath}/schedulers/{name}/jobs/interrupt/{fireInstanceId}</code> interrupts one firing;
<code>POST …/jobs/{group}/{name}/interrupt</code> interrupts every execution of the job.</p>
<table>
<thead>
<tr>
<th>The firing runs on</th>
<th><code>applied: true</code> means</th>
</tr>
</thead>
<tbody><tr>
<td>The server's node</td>
<td>Its token was cancelled</td>
</tr>
<tr>
<td>Another node, with a clustered persistent store (4.6)</td>
<td>A request was recorded; that node cancels the token after its next check-in</td>
</tr>
</tbody></table>
<p><code>applied</code> does not say the job has stopped. Cancellation is cooperative, and a remote one lands within one
check-in interval. See <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">Interrupting a firing on another node</a>.
Before 4.6 both were node-local on the server.</p>
<h3 id="a-running-firing-s-log">A running firing's log</h3>
<p>From 4.9. <code>GET …/jobs/fire-instances/{fireInstanceId}/log?after=12&amp;take=500&amp;schedulerInstanceId=node-b</code> answers the
lines a running firing has logged after the reader's cursor. They are the ones
<a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines"><code>UseExecutionLogCapture()</code></a> keeps, read in the
process that serves the route, where the firing runs. Once the run ends they are on
<code>GET …/history/executions/{entryId}</code> as <code>log</code>.</p>
<pre data-lang="json"><code>{
  "status": "Running",
  "schedulerInstanceId": "node-b",
  "entries": ["2026-11-24T10:00:01.000Z info Reports.ExportJob: Step 13 of 20"],
  "next": 13,
  "missed": 0,
  "hasMore": false
}</code></pre>
<table>
<thead>
<tr>
<th>Query</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>after</code></td>
<td>How many entries the reader has: the <code>next</code> of its last answer, <code>0</code> at first. One entry is one log call, with its exception</td>
</tr>
<tr>
<td><code>take</code></td>
<td><code>500</code> by default, from <code>1</code> to <code>1000</code>. <code>MaxPageSize</code> does not apply: the answer stops before the entry that would take it past 64 KB, and carries one entry at least</td>
</tr>
<tr>
<td><code>schedulerInstanceId</code></td>
<td>The node the firing's row names. A <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">cluster of targets</a> asks that node alone</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th><code>status</code></th>
<th>When</th>
<th><code>schedulerInstanceId</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Running</code></td>
<td>The firing runs here and the scheduler captures; no entries yet is still <code>Running</code></td>
<td>this node</td>
</tr>
<tr>
<td><code>NotCaptured</code></td>
<td>The firing runs here and the scheduler does not call <code>UseExecutionLogCapture()</code></td>
<td>this node</td>
</tr>
<tr>
<td><code>NotRunning</code></td>
<td>This node runs no firing of that id: it ended, or runs on another node</td>
<td>this node</td>
</tr>
<tr>
<td><code>Unreachable</code></td>
<td>Through a <a href="#/quartz-4.x/packages/http-api#what-a-store-attached-target-serves">store-attached target</a>: no process here runs it</td>
<td><code>null</code></td>
</tr>
</tbody></table>
<ul>
<li><code>missed</code> counts the entries the capture dropped after <code>after</code> and before this read: it keeps its newest
<code>MaxLines</code> and <code>MaxBytes</code>. <code>hasMore</code> says more are kept than this answer carried: read again now.</li>
<li><code>after</code> below <code>0</code>, or <code>take</code> outside 1 to 1000, is a <code>400</code>. An unknown scheduler is a <code>404</code>. A scheduler that
cannot read a running firing's log, one the host did not build, is a <code>501</code> naming <code>NotSupportedException</code>, as is a
target behind the host that does not serve the route.</li>
<li><code>View</code>, and served by a <code>ReadOnly</code> API. A scheduler that captures shows its running firings' lines to whoever
may view it, whether or not it keeps history.</li>
<li><code>HttpScheduler</code> sends this one request. A host older than 4.9 answers <code>404</code> without problem details, and the
client raises <code>NotSupportedException</code>: nothing can be read in its place. A <code>501</code> is raised as
<code>NotSupportedException</code> too, with the host's detail.</li>
</ul>
<p>To get whole objects for a page of headers, post the keys back:</p>
<ul>
<li><code>POST {ApiPath}/schedulers/{name}/jobs/fetch</code>: body is an array of <code>{ "name": …, "group": … }</code>; returns job
details;</li>
<li><code>POST {ApiPath}/schedulers/{name}/triggers/fetch</code>: the same, returning triggers.</li>
</ul>
<p>Missing keys are absent from the response. At most 1000 keys per call. These are the only non-<code>GET</code> routes that
are reads, so <code>ReadOnly</code> serves them; see <a href="#/quartz-4.x/packages/http-api#serving-reads-only">Serving reads only</a>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
Listings used to return bare arrays of keys, or <code>{ "names": [ … ] }</code> for group and calendar listings. All now
return the paged envelope. <code>GET {ApiPath}/schedulers/{name}/triggers/groups/paused</code> was removed; use
<code>GET {ApiPath}/schedulers/{name}/triggers/groups?paused=true</code>.</p>
</blockquote>
<h2 id="cluster-nodes">Cluster nodes</h2>
<p><code>GET {ApiPath}/schedulers/{name}/nodes</code> returns the scheduler's nodes: the node that handled the request first,
then the rest by instance id. It is not paged.</p>
<pre data-lang="json"><code>[
  {
    "instanceId": "web-01",
    "lastCheckInUtc": "2026-08-26T09:14:57+00:00",
    "checkInInterval": "00:00:15",
    "state": "Alive",
    "isCurrentNode": true
  },
  {
    "instanceId": "web-02",
    "lastCheckInUtc": "2026-08-26T09:09:12+00:00",
    "checkInInterval": "00:00:15",
    "state": "Failed",
    "isCurrentNode": false
  }
]</code></pre>
<table>
<thead>
<tr>
<th><code>state</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Alive</code></td>
<td>Checking in</td>
</tr>
<tr>
<td><code>Overdue</code></td>
<td>Missed a check-in; nothing more</td>
</tr>
<tr>
<td><code>Failed</code></td>
<td>The store's recovery sweep will take over its in-flight work; then it is no longer listed</td>
</tr>
</tbody></table>
<ul>
<li><code>checkInInterval</code> is a <code>TimeSpan</code>, the interval <em>that</em> node was configured with.</li>
<li>Both times are <code>null</code> when the store keeps no check-in history (in-memory store, or persistent without
clustering). The answer is then one node: <code>isCurrentNode: true</code>, <code>Alive</code>, no times. <code>null</code> is not zero; do not
fall back to <code>DateTimeOffset.MinValue</code>.</li>
<li>The verdicts are the answering node's, on its own clock; with skewed clocks two nodes can disagree.</li>
<li>Join to <code>GET {ApiPath}/schedulers/{name}/jobs/fire-instances</code> on <code>schedulerInstanceId</code> to see what each node
runs.</li>
</ul>
<h2 id="the-event-stream">The event stream</h2>
<p><code>GET {ApiPath}/schedulers/{name}/events</code> streams the scheduler's events as
<a href="https://developer.mozilla.org/docs/Web/API/Server-sent_events">server-sent events</a>, one frame per event, until
the caller disconnects. Use it for a live view from another process: a dashboard, a terminal, a browser
<code>EventSource</code>.</p>
<pre data-lang="text"><code>event: JobExecuted
data: {"kind":"JobExecuted","schedulerName":"QuartzScheduler","schedulerInstanceId":"web-01","occurredAtUtc":"2026-09-12T10:30:00+00:00","jobKey":{"name":"nightly","group":"reports"},"triggerKey":{"name":"at-midnight","group":"reports"},"fireInstanceId":"fire-1","fireTimeUtc":"2026-09-12T10:29:55+00:00","runTime":"00:00:01.5000000","vetoed":false,"exceptionMessage":"the job threw","status":null,"message":null,"cause":null}
id: 7
</code></pre>
<ul>
<li><code>event:</code> is the event's <strong>kind</strong>, so a reader can subscribe by kind without parsing:
<code>EventSource.addEventListener("JobExecuted", …)</code>.</li>
<li><code>data:</code> is one line of the API's usual JSON.</li>
<li><code>id:</code> counts this stream's frames. It is <strong>not</strong> a cursor: nothing is replayed.</li>
</ul>
<p>Fourteen kinds:</p>
<table>
<thead>
<tr>
<th>Kind</th>
<th>What happened</th>
<th>Carries, beyond the common four</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobExecuting</code></td>
<td>a job began running</td>
<td><code>jobKey</code>, <code>triggerKey</code>, <code>fireTimeUtc</code>, <code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>JobExecuted</code></td>
<td>a job finished, threw, or was vetoed before it ran</td>
<td>the same, plus <code>runTime</code>, <code>vetoed</code>, <code>exceptionMessage</code></td>
</tr>
<tr>
<td><code>TriggerFired</code></td>
<td>a trigger fired</td>
<td><code>triggerKey</code>, <code>jobKey</code>, <code>fireTimeUtc</code>, <code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>TriggerCompleted</code></td>
<td>its firing completed</td>
<td>the same</td>
</tr>
<tr>
<td><code>TriggerMisfired</code></td>
<td>a firing was missed and the misfire instruction applied</td>
<td><code>triggerKey</code>, <code>jobKey</code>; no <code>fireTimeUtc</code></td>
</tr>
<tr>
<td><code>TriggerPaused</code>, <code>TriggerResumed</code></td>
<td>a trigger was paused or resumed</td>
<td><code>triggerKey</code></td>
</tr>
<tr>
<td><code>JobPaused</code>, <code>JobResumed</code></td>
<td>a job, and every trigger that fires it, was paused or resumed</td>
<td><code>jobKey</code></td>
</tr>
<tr>
<td><code>JobInterrupted</code></td>
<td>one firing of a job was interrupted</td>
<td><code>jobKey</code>, <code>fireInstanceId</code></td>
</tr>
<tr>
<td><code>TriggerInError</code></td>
<td>a trigger entered the error state; it will not fire until reset</td>
<td><code>triggerKey</code></td>
</tr>
<tr>
<td><code>SchedulerStateChanged</code></td>
<td>one node's scheduler entered a new lifecycle state</td>
<td><code>status</code></td>
</tr>
<tr>
<td><code>SchedulerError</code></td>
<td>the scheduler handled an error itself</td>
<td><code>message</code>, <code>cause</code>, and the <code>triggerKey</code> / <code>jobKey</code> where known</td>
</tr>
<tr>
<td><code>Heartbeat</code></td>
<td>nothing; the connection is still open</td>
<td>nothing; see below</td>
</tr>
</tbody></table>
<ul>
<li>Every event carries <code>kind</code>, the raising node's <code>schedulerName</code> and <code>schedulerInstanceId</code>, and <code>occurredAtUtc</code>.
In a cluster each node raises its own events, so the instance id tells a local event from a peer's.</li>
<li>Every member is always present; facets a kind does not carry are <code>null</code>.</li>
<li>A later release may add a kind. Skip one you do not know; <code>Quartz.HttpClient</code> does from 4.4.</li>
</ul>
<p><strong>Heartbeats are not events.</strong> One is sent when the stream opens (which sends the response headers), then one
whenever <a href="#/quartz-4.x/packages/http-api#configuration-options"><code>EventStreamHeartbeatInterval</code></a> (fifteen seconds) passes with nothing to send.
They keep intermediaries from closing an idle connection and let the reader tell a quiet scheduler from a dead
socket. A reader should drop them; <code>Quartz.HttpClient</code> does.</p>
<p><strong>Authorized once, when the stream opens.</strong> The route names <code>{schedulerName}</code>, so
<a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler"><code>SchedulerAuthorizationPolicy</code></a> runs before the handler. A refused caller gets <code>403</code>
with problem details and no frames; an unknown scheduler gets <code>404</code>. The open stream is not re-authorized: close
it and reopen to re-check rights.</p>
<p><strong>No replay, and no <code>Last-Event-ID</code>.</strong> A subscription gets only later events. After a reconnect, read the gap
from the <a href="#/quartz-4.x/packages/http-api#execution-history">execution history</a>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  A reverse proxy must not buffer this
A buffering proxy delivers frames in bursts, and an idle timeout shorter than the heartbeat keeps cutting the
connection. For nginx, set <code>proxy_buffering off;</code> and a <code>proxy_read_timeout</code> above the heartbeat interval for this
route. The response already sends <code>Cache-Control: no-cache,no-store</code> and <code>Content-Encoding: identity</code>.</p>
</blockquote>
<p>From .NET, <code>AddQuartzHttpClient</code> registers a reader for this route that reconnects by itself; see
<a href="#/quartz-4.x/packages/http-client#events">Events</a>.</p>
<h2 id="execution-history">Execution history</h2>
<p>A job store holds what is <em>scheduled</em>. What <em>happened</em> (what ran, for how long, what it achieved, what was
missed) is in the container's <code>IExecutionHistoryStore</code>, served by eight routes:</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>Query</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/executions</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>schedulerInstanceId</code>, <code>jobContains</code>, <code>triggerContains</code>, <code>failedFinally</code>, <code>origin</code>, <code>exceptionType</code>, and the <a href="#/quartz-4.x/packages/http-api#filtering-by-job-time-and-result">exact filters</a></td>
<td>A page of executions, newest first</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/executions/{entryId}</code></td>
<td>none</td>
<td>One execution, <code>log</code>, <code>input</code> and <code>items</code> included</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/misfires</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>schedulerInstanceId</code>, <code>triggerContains</code>, <code>jobGroup</code> + <code>jobName</code>, <code>triggerGroup</code> + <code>triggerName</code>, <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for"><code>reasons</code></a></td>
<td>A page of misfires, newest first</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/misfires/count</code></td>
<td><code>since</code>: a <code>DateTimeOffset</code>, required</td>
<td><code>{ "count": 3 }</code>, <code>Missed</code> rows only</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/job-status</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>failing</code></td>
<td>A page of <a href="#/quartz-4.x/packages/http-api#job-run-status">run statuses</a></td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/job-status/{jobGroup}/{jobName}</code></td>
<td>none</td>
<td>One job's run status</td>
</tr>
<tr>
<td><code>POST {ApiPath}/schedulers/{name}/history/job-status/fetch</code></td>
<td>body: <code>{ "jobs": [ { "name", "group" } ] }</code></td>
<td>The statuses of those jobs</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/trigger-status</code></td>
<td><code>skip</code>, <code>take</code>, <code>includeTotalCount</code>, <code>failing</code></td>
<td>A page of <a href="#/quartz-4.x/packages/http-api#trigger-run-status">trigger run statuses</a></td>
</tr>
<tr>
<td><code>POST {ApiPath}/schedulers/{name}/history/trigger-status/fetch</code></td>
<td>body: <code>{ "triggers": [ { "name", "group" } ] }</code></td>
<td>The statuses of those triggers</td>
</tr>
<tr>
<td><code>GET {ApiPath}/schedulers/{name}/history/statistics</code></td>
<td>the listing's filters, <code>jobGroup</code> alone, <code>bucket</code></td>
<td><a href="#/quartz-4.x/packages/http-api#run-statistics">Runs per bucket</a></td>
</tr>
</tbody></table>
<pre data-lang="json"><code>{
  "items": [
    {
      "schedulerInstanceId": "web-01",
      "jobGroup": "billing",
      "jobName": "release-stale",
      "triggerGroup": "billing",
      "triggerName": "hourly",
      "firedAtUtc": "2026-08-26T00:00:00+00:00",
      "duration": "00:00:00.2500000",
      "succeeded": true,
      "exceptionMessage": null,
      "retryAttempt": 0,
      "retryScheduled": false,
      "entryId": "8c3f2a0e5b7d4f1a9e6c2d4b8a0f3e71",
      "log": null,
      "result": "Skipped",
      "summary": "no stale reservations",
      "metrics": { "scanned": 1200, "released": 0 },
      "manual": false,
      "fireInstanceId": "web-01-17",
      "input": null,
      "inputTooLarge": false,
      "dueTimeUtc": "2026-08-25T23:59:58+00:00",
      "startDelay": "00:00:02",
      "origin": "Schedule",
      "exceptionType": null
    }
  ],
  "hasMore": false,
  "totalCount": 1
}</code></pre>
<ul>
<li>Rows carry the <strong>node's</strong> id, not the scheduler name (the route has it). <code>schedulerInstanceId</code> narrows to one
node.</li>
<li><code>entryId</code> names the row for <code>…/history/executions/{entryId}</code>. <code>log</code> and <code>input</code> are <code>null</code> on every listing
row; that route carries them, when the scheduler <a href="#/quartz-4.x/how-tos/progress-and-execution-logs#keep-a-job-s-log-lines">captures its jobs' logs</a>
and its history <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">records inputs</a>.</li>
<li><code>jobContains</code> and <code>triggerContains</code> match a key's group, name, or <code>group.name</code>, case-insensitively.</li>
<li><code>failedFinally=true</code> lists the failures that were not retried; <code>false</code>, everything else.</li>
<li>Paging uses the usual envelope, bounded by <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged"><code>MaxPageSize</code></a>.</li>
</ul>
<p><strong>What a run reported</strong>, from 4.4. See <a href="#/quartz-4.x/how-tos/job-outcomes">Job Outcomes</a>.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>result</code></td>
<td><code>Succeeded</code>, <code>Failed</code>, <code>Cancelled</code> or <code>Skipped</code>; <code>null</code> on a row written before 4.4</td>
</tr>
<tr>
<td><code>summary</code></td>
<td>The job's one line, or <code>null</code></td>
</tr>
<tr>
<td><code>metrics</code></td>
<td>A JSON object, or <code>null</code>. <code>HttpExecutionHistoryStore</code> hands it back as the text the recorder wrote</td>
</tr>
<tr>
<td><code>manual</code></td>
<td><code>true</code> for a run <code>TriggerJob</code> asked for</td>
</tr>
<tr>
<td><code>fireInstanceId</code></td>
<td>The firing's id, as on its span and log scope</td>
</tr>
<tr>
<td><code>input</code></td>
<td>The run's input, on <code>…/history/executions/{entryId}</code> only; <code>null</code> when none was recorded</td>
</tr>
<tr>
<td><code>inputTooLarge</code></td>
<td><code>true</code> when the input was over the history's cap and not kept</td>
</tr>
</tbody></table>
<p>A 4.3 client ignores the seven members, and a 4.3 host sends none: its rows have no input.</p>
<p><strong>When a run was due, how late it started and why it ran</strong>, from 4.9. See
<a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">Execution history and misfires</a>.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>dueTimeUtc</code></td>
<td>When the run was due: the occurrence it serves, so a backfill is due when its slot was, and a retry when its occurrence was; <code>null</code> on a row written before 4.9</td>
</tr>
<tr>
<td><code>startDelay</code></td>
<td>How late the run's job started, from when the attempt was due until the job was called; <code>null</code> on a row written before 4.9</td>
</tr>
<tr>
<td><code>origin</code></td>
<td><code>Schedule</code>, <code>Manual</code> or <code>Backfill</code>; <code>null</code> on a row written before 4.9</td>
</tr>
<tr>
<td><code>exceptionType</code></td>
<td>The full name of the type of what the job threw; <code>null</code> on a row written before 4.9, and on a run that did not throw</td>
</tr>
</tbody></table>
<p>A 4.8 client ignores the four members, and a 4.8 host sends none.</p>
<p><strong>Who asked for the run</strong>, from 4.10: <code>requestedBy</code>, a user name or an application's own audit entry id, on a manual
or backfill run; <code>null</code> on a scheduled run, on one nobody named, and on a row written before 4.10. See
<a href="#/quartz-4.x/how-tos/one-off-job#who-asked-for-the-run">Who asked for the run</a>.</p>
<p><strong>What the run achieved for each item</strong>, from 4.10. See <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">Report items</a>.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>itemCount</code></td>
<td>How many items the run reported, every one; <code>null</code> on a run with no items, and on a row written before 4.10</td>
</tr>
<tr>
<td><code>failedItemCount</code></td>
<td>How many of them failed; <code>null</code> as <code>itemCount</code> is</td>
</tr>
<tr>
<td><code>items</code></td>
<td>The items, failed first, on <code>…/history/executions/{entryId}</code> only: <code>[{ "key": "acme", "result": "Failed", "message": "timed out" }]</code>; <code>null</code> on every listing row</td>
</tr>
</tbody></table>
<ul>
<li><code>itemCount</code> above the length of <code>items</code> means the row kept only the items that fit 16 KB.</li>
<li>A 4.9 client ignores the three members, and a 4.9 host sends none. <code>HttpExecutionHistoryStore</code> leaves out an
item whose <code>result</code> a newer host names and it cannot, and logs it once.</li>
</ul>
<p>To run a failure again with its input, <code>POST …/jobs/{jobGroup}/{jobName}/trigger</code> with <code>input</code> under the
<code>QRTZ_JOB_INPUT</code> key of the body's <code>JobDataMap</code>. The dashboard does this through <code>AddQuartzHttpClient</code>.</p>
<h3 id="filtering-by-job-time-and-result">Filtering by job, time and result</h3>
<p>On <code>…/history/executions</code>, from 4.4 unless the row says otherwise:</p>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>jobGroup</code> and <code>jobName</code></td>
<td>One job exactly. Both or neither; one alone is <code>400</code></td>
</tr>
<tr>
<td><code>triggerGroup</code> and <code>triggerName</code></td>
<td>One trigger exactly. Both or neither; one alone is <code>400</code>. From 4.6</td>
</tr>
<tr>
<td><code>includeBackfills</code></td>
<td><code>true</code>: that trigger and the slots <a href="#/quartz-4.x/how-tos/backfill">backfilled</a> for it, which run under triggers of their own. Ignored without a trigger. From 4.9</td>
</tr>
<tr>
<td><code>fireInstanceId</code></td>
<td>One firing exactly: <code>?fireInstanceId=web-01-17</code>. From 4.6</td>
</tr>
<tr>
<td><code>firedFrom</code></td>
<td>Fired at or after, a <code>DateTimeOffset</code></td>
</tr>
<tr>
<td><code>firedBefore</code></td>
<td>Fired before, exclusive</td>
</tr>
<tr>
<td><code>results</code></td>
<td>A result in the set: <code>?results=Failed,Cancelled</code> or <code>?results=Failed&amp;results=Cancelled</code>. A row before 4.4 matches <code>Succeeded</code> or <code>Failed</code></td>
</tr>
<tr>
<td><code>origin</code></td>
<td>One origin: <code>?origin=Backfill</code>. From 4.9</td>
</tr>
<tr>
<td><code>exceptionType</code></td>
<td>The failures of one exception type, matched exactly by its full name: <code>?exceptionType=System.InvalidOperationException</code>. From 4.9</td>
</tr>
<tr>
<td><code>failedItems</code></td>
<td><code>true</code>: the runs with at least one failed item, whatever their result; <code>false</code>: the others, a run with no items among them. Not <code>true</code> or <code>false</code> is <code>400</code>. From 4.10</td>
</tr>
</tbody></table>
<ul>
<li>A name that is no result is <code>400</code>, naming the ones that are. A name that is no origin is <code>400</code>, naming the ones that are.</li>
<li><code>jobGroup</code> and <code>jobName</code>, and <code>triggerGroup</code> and <code>triggerName</code> with <code>includeBackfills</code>, narrow <code>…/history/misfires</code> too.</li>
<li><strong>A host before 4.4 ignores these parameters</strong>, and one before 4.6 ignores the trigger and the firing, one before 4.9 the origin, the exception type and <code>includeBackfills</code>, and one before 4.10 <code>failedItems</code>; each
answers every row. <code>HttpExecutionHistoryStore</code> reads the host's version from <code>GET {ApiPath}/schedulers/{name}</code>
before its first filtered read, and throws <code>NotSupportedException</code> for an older host instead of sending the
filter.</li>
</ul>
<h3 id="vetoes-are-listed-when-asked-for">Vetoes are listed when asked for</h3>
<p><code>…/history/misfires</code> lists <code>Missed</code> and <code>Overlap</code> rows unless <code>reasons</code> names others:</p>
<pre data-lang="http"><code>GET /quartz-api/schedulers/QuartzScheduler/history/misfires?reasons=Missed,Overlap,Vetoed</code></pre>
<ul>
<li>A 4.3 client reads <code>reason</code> through an enum with no <code>Vetoed</code>, and one such row fails its whole listing. The
default keeps that client working against a 4.4 host.</li>
<li>A 4.4 client names every reason it can read. <code>HttpExecutionHistoryStore</code> and the dashboard do.</li>
<li><code>…/history/misfires/count</code> counts <code>Missed</code> rows only, as before.</li>
</ul>
<h3 id="job-run-status">Job run status</h3>
<p>From 4.4. A status per job, folded from every execution the store records, so it outlives the rows. See
<a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">Read a job's status</a>.</p>
<pre data-lang="json"><code>{
  "job": { "name": "release-stale", "group": "billing" },
  "lastFiredAtUtc": "2026-08-26T12:00:00+00:00",
  "lastResult": "Failed",
  "lastDuration": "00:00:00.2500000",
  "lastSchedulerInstanceId": "web-01",
  "lastEntryId": "3f2a0e5b7d4f1a9e",
  "lastSummary": null,
  "lastSucceededAtUtc": "2026-08-26T11:00:00+00:00",
  "lastFailedAtUtc": "2026-08-26T12:00:00+00:00",
  "lastFailureMessage": "the job threw",
  "consecutiveFailures": 1,
  "runCount": 2,
  "failureCount": 1,
  "firstFiredAtUtc": "2026-08-26T11:00:00+00:00"
}</code></pre>
<table>
<thead>
<tr>
<th>Route</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/history/job-status</code></td>
<td>A page by job group, then name. <code>?failing=true</code> lists <code>consecutiveFailures &gt; 0</code>; <code>false</code>, the rest</td>
</tr>
<tr>
<td><code>GET …/history/job-status/{jobGroup}/{jobName}</code></td>
<td>One status; <code>404</code> with problem details when no run is recorded</td>
</tr>
<tr>
<td><code>POST …/history/job-status/fetch</code></td>
<td>The statuses of the jobs named, at most 1000; a job with no recorded run is absent. A read, served when <code>ReadOnly</code></td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Case</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>The store keeps no status (an <code>IDashboardHistoryStore</code> of your own)</td>
<td><code>501</code>, <code>Quartz-ExceptionType: NotSupportedException</code>, the store's reason as <code>detail</code></td>
</tr>
<tr>
<td>A host before 4.4</td>
<td><code>404</code> without problem details: no such route</td>
</tr>
</tbody></table>
<p><code>HttpExecutionHistoryStore</code> raises <code>NotSupportedException</code> for both.</p>
<h3 id="trigger-run-status">Trigger run status</h3>
<p>From 4.9. A status per trigger, with the job status's members and <code>trigger</code> for <code>job</code>. See
<a href="#/quartz-4.x/how-tos/job-outcomes#read-a-trigger-s-status">Read a trigger's status</a>.</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/history/trigger-status</code></td>
<td>A page by trigger group, then name. <code>?failing=true</code> lists <code>consecutiveFailures &gt; 0</code>; <code>false</code>, the rest</td>
</tr>
<tr>
<td><code>POST …/history/trigger-status/fetch</code></td>
<td>The statuses of the triggers named, at most 1000; a trigger with no recorded run is absent. A read, served when <code>ReadOnly</code></td>
</tr>
</tbody></table>
<p>A store that keeps none answers <code>501</code>, as above. A host before 4.9 answers <code>404</code> without problem details.</p>
<p><strong><code>AddQuartzHttpApi()</code> records the history.</strong> It calls <code>AddQuartzExecutionHistory()</code>, which installs one recorder
into every scheduler in the container and keeps history in an in-memory store bounded by age and count, as the
dashboard's always has. To record nothing:</p>
<pre data-lang="csharp"><code>services.AddQuartzExecutionHistory(options =&gt; options.MaxEntriesPerScheduler = 0);</code></pre>
<p><strong>A scheduler on a persistent store can keep history in the database.</strong>
<a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database"><code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code></a>
writes both feeds to <code>QRTZ_EXECUTION_HISTORY</code> and <code>QRTZ_MISFIRE_HISTORY</code>. They survive a restart, and a whole
cluster writes one history, so the routes answer for every node.</p>
<p>Which history a route reads follows the <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">dashboard's rule</a>:</p>
<ul>
<li>a named scheduler that called <code>UseExecutionHistory()</code>: its own database;</li>
<li>any other scheduler: the container's shared store;</li>
<li>a <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">store-attached window</a>: the database it is a window onto. If that
store keeps no history, the routes answer <code>400</code> with the dashboard's explanation, not an empty page.</li>
</ul>
<p>To keep history elsewhere, register your own <code>IExecutionHistoryStore</code> before <code>AddQuartzHttpApi()</code>. The shipped
registration is a <code>TryAdd</code>, and <code>UseExecutionHistory()</code> replaces only the in-memory default. A dashboard in the
same process reads the same store. When your store throws <code>NotSupportedException</code> from a read, every history
route answers <code>501</code> naming <code>NotSupportedException</code>, with the store's message as <code>detail</code>.
<code>HttpExecutionHistoryStore</code> raises it again as <code>NotSupportedException</code>.</p>
<h3 id="jobs-that-need-attention">Jobs that need attention</h3>
<p>From 4.10. What <code>scheduler.GetJobHealth()</code> answers in the host's process: each job that is failing, has a trigger in
<code>ERROR</code>, or has not succeeded within the window declared for it, and why. See
<a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">Jobs that need attention</a>.</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/jobs/health</code></td>
<td>The jobs that need attention, gravest first, then by group and name. Never the healthy: how a page of jobs is, every job of it, is the fetch's</td>
</tr>
<tr>
<td><code>POST …/jobs/health/fetch</code></td>
<td>Body <code>{ "jobs": [ { "name", "group" } ], "includeHealthy": false }</code>, at most 1000 jobs; <code>true</code> answers the healthy of them too. A read, served when <code>ReadOnly</code></td>
</tr>
</tbody></table>
<pre data-lang="json"><code>[
  {
    "job": { "name": "nightly-report", "group": "reports" },
    "status": "Unhealthy",
    "reasons": [
      {
        "kind": "NoSuccessWithin",
        "status": "Unhealthy",
        "consecutiveFailures": 0,
        "succeededWithin": "1.02:00:00",
        "lastSucceededAtUtc": "2026-11-30T01:00:00+00:00",
        "judgedFromUtc": "2026-11-30T01:00:00+00:00"
      }
    ],
    "requirement": { "within": "1.02:00:00", "status": "Unhealthy" },
    "runStatus": { "job": { "name": "nightly-report", "group": "reports" }, "lastResult": "Succeeded" }
  }
]</code></pre>
<ul>
<li><code>status</code> and <code>kind</code> travel as names. A kind a reader does not know comes from a newer host; leave it out.</li>
<li><code>runStatus</code> is the <a href="#/quartz-4.x/packages/http-api#job-run-status">job run status</a> the verdict was made from (cut short above), <code>null</code> with no
recorded run. <code>requirement</code> is <code>null</code> for a job held to no window.</li>
<li>The host judges with its own health-check requirements and its own first-evaluation instants.</li>
</ul>
<table>
<thead>
<tr>
<th>Case</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>The history keeps no per-job status</td>
<td><code>501</code>, <code>Quartz-ExceptionType: NotSupportedException</code></td>
</tr>
<tr>
<td>A host before 4.10</td>
<td><code>404</code> without problem details to the listing; <code>404</code> or <code>405</code> to the fetch</td>
</tr>
</tbody></table>
<p><code>HttpScheduler</code> raises <code>NotSupportedException</code> for all three.</p>
<h3 id="run-statistics">Run statistics</h3>
<p>From 4.4. A scheduler's runs counted by result and timed, per bucket of fire time. See
<a href="#/quartz-4.x/how-tos/job-outcomes#count-runs-over-time">Count runs over time</a>.</p>
<pre data-lang="http"><code>GET /quartz-api/schedulers/QuartzScheduler/history/statistics?jobGroup=billing&amp;jobName=release-stale&amp;firedFrom=2026-08-26T10:00:00Z&amp;bucket=01:00:00</code></pre>
<pre data-lang="json"><code>{
  "bucketSize": "01:00:00",
  "buckets": [
    {
      "startUtc": "2026-08-26T10:00:00+00:00",
      "runCount": 2,
      "succeededCount": 1,
      "failedCount": 1,
      "cancelledCount": 0,
      "skippedCount": 0,
      "p50Duration": "00:00:00.2000000",
      "p95Duration": "00:00:00.2900000",
      "maxDuration": "00:00:00.3000000"
    }
  ],
  "truncated": false
}</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>schedulerInstanceId</code>, <code>jobContains</code>, <code>triggerContains</code>, <code>failedFinally</code>, <code>triggerGroup</code> + <code>triggerName</code>, <code>includeBackfills</code>, <code>fireInstanceId</code>, <code>firedFrom</code>, <code>firedBefore</code>, <code>results</code></td>
<td>As on <code>…/history/executions</code></td>
</tr>
<tr>
<td><code>jobGroup</code> and <code>jobName</code></td>
<td>One job exactly. <code>jobGroup</code> alone counts the group; <code>jobName</code> alone is <code>400</code></td>
</tr>
<tr>
<td><code>bucket</code></td>
<td>A <code>TimeSpan</code>: <code>01:00:00</code> when absent, <code>1.00:00:00</code> for a day. Under <code>00:01:00</code> is <code>400</code></td>
</tr>
</tbody></table>
<ul>
<li>A bucket starts at a whole multiple of <code>bucket</code>: an hour on the hour, a day at midnight UTC. One with no run
is left out.</li>
<li><code>truncated</code> is <code>true</code> when the host's store stopped counting at its row limit; the shipped stores never do.</li>
</ul>
<table>
<thead>
<tr>
<th>Case</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>The store cannot count</td>
<td><code>501</code>, <code>Quartz-ExceptionType: NotSupportedException</code></td>
</tr>
<tr>
<td>A host before 4.4</td>
<td><code>404</code> without problem details: no such route</td>
</tr>
</tbody></table>
<p><code>HttpExecutionHistoryStore</code> reads the host's version first and does not ask a host before 4.4. It raises
<code>NotSupportedException</code> for that host and for both answers above.</p>
<h2 id="pause-and-resume-report-what-they-did">Pause and resume report what they did</h2>
<p>Every single-key mutation that can be a no-op answers <code>{ "applied": … }</code>:</p>
<ul>
<li><code>POST …/jobs/{group}/{name}/pause</code>, <code>…/resume</code></li>
<li><code>POST …/triggers/{group}/{name}/pause</code>, <code>…/resume</code></li>
<li><code>POST …/triggers/{group}/{name}/reset-from-error-state</code></li>
<li><code>POST …/triggers/{group}/{name}/unschedule</code></li>
<li><code>POST …/jobs/{group}/{name}/interrupt</code>, <code>POST …/jobs/interrupt/{fireInstanceId}</code></li>
<li><code>DELETE …/jobs/{group}/{name}</code></li>
<li><code>DELETE …/calendars/{name}</code></li>
</ul>
<pre data-lang="json"><code>{ "applied": true }</code></pre>
<p><code>applied</code> is <code>false</code> when the key does not exist or nothing changed (pausing a paused trigger, resuming one that
was not paused, resetting one not in the error state). <code>POST …/jobs/delete</code> and <code>POST …/triggers/unschedule</code> take
a key set and answer with keys, <a href="#/quartz-4.x/packages/http-api#a-whole-set-of-keys-in-one-call">like every key-set form</a>.</p>
<p>The group-matcher forms, <code>POST …/jobs/pause</code>, <code>…/jobs/resume</code>, <code>…/triggers/pause</code> and <code>…/triggers/resume</code>, are
the wire form of <code>PauseJobGroups</code>, <code>ResumeJobGroups</code>, <code>PauseTriggerGroups</code> and <code>ResumeTriggerGroups</code>. They return
the groups they recorded:</p>
<pre data-lang="json"><code>{ "groups": [ "reporting", "imports" ] }</code></pre>
<p>The <code>…/keys/pause</code> and <code>…/keys/resume</code> routes beside them return the keys they moved.</p>
<h3 id="a-pause-can-say-why">A pause can say why</h3>
<p>From 4.3. These routes take an optional body:</p>
<ul>
<li><code>POST …/triggers/{group}/{name}/pause</code>, <code>…/triggers/pause</code></li>
<li><code>POST …/jobs/{group}/{name}/pause</code>, <code>…/jobs/pause</code></li>
<li><code>POST {ApiPath}/schedulers/{name}/pause-all</code></li>
</ul>
<pre data-lang="json"><code>{ "reason": "vendor API is down until 18:00", "requestedBy": "alice" }</code></pre>
<ul>
<li><strong>No body is the pause a 4.2 client makes.</strong> It calls the reasonless <code>IScheduler</code> member, records nothing,
and does not name the caller.</li>
<li>Both members are optional. With a body, <code>requestedBy</code> left out is the authenticated user's name, the one the
<a href="#/quartz-4.x/packages/http-api#production-hardening">mutation audit</a> logs.</li>
<li>A body that says nothing (no reason, no requester, nobody authenticated) is the reasonless pause too.</li>
</ul>
<p>From 4.4, the key-set <code>POST …/triggers/keys/pause</code> and <code>…/jobs/keys/pause</code> take the same two members beside
the keys:</p>
<pre data-lang="json"><code>{ "triggers": [ { "name": "nightly", "group": "reports" } ], "reason": "vendor API is down until 18:00" }</code></pre>
<ul>
<li><strong>A key-set body with neither <code>reason</code> nor <code>requestedBy</code> is the reasonless pause, even from an authenticated
caller.</strong> It is the body every 4.3 client sends, so it is never put in the caller's name.</li>
<li>With either, <code>requestedBy</code> left out is the authenticated user's name, as above.</li>
<li>A 4.3 host reads the keys and ignores the rest, so it pauses the set without the reason.</li>
</ul>
<p>The record is read back as <code>pause</code>:</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>Member</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET …/triggers/{group}/{name}/state</code></td>
<td><code>"pause"</code>: the trigger's record while it is <code>Paused</code>, else <code>null</code></td>
</tr>
<tr>
<td><code>GET …/triggers/groups/{group}/paused</code>, <code>…/jobs/groups/{group}/paused</code></td>
<td><code>"pause"</code>: the group's record while it is paused, else <code>null</code></td>
</tr>
<tr>
<td>Trigger listing header</td>
<td><code>"pause"</code>: the trigger's own record, else <code>null</code></td>
</tr>
</tbody></table>
<pre data-lang="json"><code>{
  "state": "Paused",
  "pause": {
    "reason": "vendor API is down until 18:00",
    "requestedBy": "alice",
    "pausedAtUtc": "2031-06-17T10:00:00+00:00"
  }
}</code></pre>
<p><code>pause</code> is <code>null</code> for a pause that said nothing; in a record, either text may be <code>null</code>. A 4.2 client ignores
<code>pause</code>; a 4.2 host ignores the body. See <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">Pausing with a Reason</a>.</p>
<h3 id="a-trigger-can-be-scheduled-paused">A trigger can be scheduled paused</h3>
<p>From 4.4. The <code>…/triggers/schedule</code> and <code>…/triggers/schedule-multiple</code> bodies take the members of
<code>ScheduleJobOptions</code> that store the triggers paused, in the call that stores them:</p>
<pre data-lang="http"><code>POST /quartz-api/schedulers/core/triggers/schedule
Content-Type: application/json

{ "trigger": { … }, "job": { … }, "pauseReason": "awaiting approval", "pauseRequestedBy": "alice" }</code></pre>
<table>
<thead>
<tr>
<th>Member</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>paused</code></td>
<td>Store the triggers paused. Either text sets it too</td>
</tr>
<tr>
<td><code>pauseReason</code></td>
<td>The record's <code>reason</code></td>
</tr>
<tr>
<td><code>pauseRequestedBy</code></td>
<td>The record's <code>requestedBy</code>. Beside a reason, left out is the authenticated user's name</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>paused</code> with neither text is the reasonless pause, even from an authenticated caller.</strong></li>
<li><code>onConflict</code> beside any of them is <code>400</code>: <code>ScheduleTrigger</code> takes no options.</li>
<li>A 4.3 host ignores all three and stores the triggers unpaused. <code>AddQuartzHttpClient</code> reads the host's version
first and throws <code>NotSupportedException</code> against one older than 4.4, having sent nothing.</li>
</ul>
<p>See <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#scheduling-a-trigger-paused">Scheduling a trigger paused</a>.</p>
<h3 id="a-reschedule-can-keep-a-pause">A reschedule can keep a pause</h3>
<p>From 4.11. The <code>…/reschedule</code> body takes the members of <code>RescheduleJobOptions</code> beside <code>newTrigger</code>:</p>
<pre data-lang="http"><code>POST /quartz-api/schedulers/core/triggers/reports/nightly/reschedule
Content-Type: application/json

{ "newTrigger": { … }, "keepPause": true }</code></pre>
<table>
<thead>
<tr>
<th>Member</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>keepPause</code></td>
<td>When the trigger replaced is paused, store the replacement paused with its record: reason, who asked and when</td>
</tr>
<tr>
<td><code>paused</code></td>
<td>Store the replacement paused, whatever the trigger replaced was. Wins over <code>keepPause</code>. Either text sets it too</td>
</tr>
<tr>
<td><code>pauseReason</code></td>
<td>The record's <code>reason</code></td>
</tr>
<tr>
<td><code>pauseRequestedBy</code></td>
<td>The record's <code>requestedBy</code>. Beside a reason, left out is the authenticated user's name</td>
</tr>
</tbody></table>
<ul>
<li>The host's store decides the pause in the replace. See <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-a-pause">Keeping a pause</a>.</li>
<li>A host older than 4.11 ignores all four, and the replacement takes the state its groups give it.
<code>AddQuartzHttpClient</code> reads the host's version first, and against an older host keeps the pause in separate
calls: it reads the pause, reschedules, and pauses again.</li>
</ul>
<h3 id="a-whole-set-of-keys-in-one-call">A whole set of keys in one call</h3>
<p>The key-set forms take many keys in one request (one round trip and one scheduling signal) and answer with the
keys they applied to:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Body</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST …/jobs/keys/pause</code>, <code>…/jobs/keys/resume</code></td>
<td><code>{ "jobs": [ { "name": …, "group": … } ] }</code>; a pause may add <a href="#/quartz-4.x/packages/http-api#a-pause-can-say-why"><code>reason</code>, <code>requestedBy</code></a></td>
<td><code>{ "jobs": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/keys/pause</code>, <code>…/triggers/keys/resume</code></td>
<td><code>{ "triggers": [ { "name": …, "group": … } ] }</code>; a pause may add <code>reason</code>, <code>requestedBy</code></td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/keys/reset-from-error-state</code></td>
<td><code>{ "triggers": [ … ] }</code></td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/jobs/delete</code></td>
<td><code>{ "jobs": [ { "name": …, "group": … } ] }</code></td>
<td><code>{ "jobs": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/unschedule</code></td>
<td><code>{ "triggers": [ { "name": …, "group": … } ] }</code></td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
</tbody></table>
<ul>
<li>A key the operation did not apply to (names nothing, already paused, not in the error state) is <strong>absent</strong>
from the answer, never an error.</li>
<li>The answer keeps the request's order. <code>answer.length === request.length</code> means every key applied; otherwise
the list shows which did.</li>
<li>Pause, resume and reset are under <code>keys/</code> because the collection-level <code>pause</code> and <code>resume</code> are the
group-matcher forms. <code>delete</code> and <code>unschedule</code> keep the plain path; their group forms are <code>delete-by-group</code> and
<code>unschedule-by-group</code>.</li>
<li>The server applies the whole set in one pass (one lock and one transaction on the ADO store) and signals the
scheduling change once.</li>
<li>Listener events stay per key: one <code>TriggerPaused</code> / <code>JobPaused</code> / <code>TriggerResumed</code> / <code>JobResumed</code> /
<code>JobDeleted</code> / <code>JobUnscheduled</code> per applied key, none for the rest. There is no key-set listener event:
<code>TriggersPaused(null)</code> means <em>every group</em>, and a monitoring listener would read it as a total outage.</li>
</ul>
<h3 id="a-whole-group-in-one-call">A whole group in one call</h3>
<p>Delete by group to cancel everything sharing a trigger group (a saga, a tenant, a conversation) without listing
keys first, which would leave a window for another node to add one.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Selects by</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST …/jobs/delete-by-group</code></td>
<td><code>?groupEquals=</code>, <code>?groupStartsWith=</code>, <code>?groupEndsWith=</code>, <code>?groupContains=</code></td>
<td><code>{ "jobs": [ … ] }</code></td>
</tr>
<tr>
<td><code>POST …/triggers/unschedule-by-group</code></td>
<td>the same four</td>
<td><code>{ "triggers": [ … ] }</code></td>
</tr>
</tbody></table>
<ul>
<li>The parameters are those of <code>…/jobs/pause</code> and <code>…/triggers/pause</code>. None given means <em>every group</em>.</li>
<li>The answer is the removed keys, not group names.</li>
<li>A non-durable job left with no triggers is removed with them but not named: an unschedule answers with
triggers.</li>
<li>The group is resolved inside the lock that empties it, and the scheduling change is signalled once.</li>
<li>Listener events are per key: one <code>JobDeleted</code> or <code>JobUnscheduled</code> per removed key, none for an empty group.</li>
</ul>
<h2 id="editing-a-trigger-in-place">Editing a trigger in place</h2>
<p><code>POST …/triggers/{triggerGroup}/{triggerName}/update-details</code> changes a trigger's metadata and settings without
rescheduling it. Fire times, fire count and state are unchanged; only the fields in the body change. It is the
wire form of <a href="#/quartz-4.x/how-tos/rescheduling-jobs"><code>IScheduler.UpdateTriggerDetails</code></a>. It answers
<code>{ "applied": … }</code>, <code>false</code> (not <code>404</code>) when no trigger has the key, as for
<a href="#/quartz-4.x/packages/http-api#response-shape-conventions">every single-trigger mutation</a>.</p>
<p><strong>The body is a patch: an omitted member is left alone; a member present as <code>null</code> is cleared.</strong> Sending every
member as <code>null</code> clears them all.</p>
<pre data-lang="json"><code>{
  "description": "nightly export",
  "priority": 8,
  "calendarName": null
}</code></pre>
<p>This sets the description and priority, removes the calendar, and leaves job data, misfire instruction, node
pin, execution group, retry policy, overlap policy and misfire threshold unchanged.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Type</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>description</code></td>
<td>string or <code>null</code></td>
<td>The trigger's description</td>
</tr>
<tr>
<td><code>priority</code></td>
<td>number</td>
<td>The trigger's priority</td>
</tr>
<tr>
<td><code>jobDataMap</code></td>
<td>object or <code>null</code></td>
<td>Replaces the trigger's job data; <code>null</code> empties it</td>
</tr>
<tr>
<td><code>calendarName</code></td>
<td>string or <code>null</code></td>
<td>Calendar to observe (must exist); <code>null</code> removes it</td>
</tr>
<tr>
<td><code>misfireInstruction</code></td>
<td>number</td>
<td>Misfire instruction code, as in a trigger body</td>
</tr>
<tr>
<td><code>misfireInstructionFamily</code></td>
<td>string or <code>null</code></td>
<td>The schedule family of the code; see below</td>
</tr>
<tr>
<td><code>preferredNode</code></td>
<td>string or <code>null</code></td>
<td>Node pin: <code>null</code> clears, <code>"*"</code> requests an automatic pin, else a scheduler instance id</td>
</tr>
<tr>
<td><code>preferredNodeAuto</code></td>
<td>bool</td>
<td>Sent with <code>preferredNode</code>: whether the pin was assigned automatically</td>
</tr>
<tr>
<td><code>executionGroup</code></td>
<td>string or <code>null</code></td>
<td>The <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a> whose thread limit applies; <code>null</code> leaves every group</td>
</tr>
<tr>
<td><code>retryPolicy</code></td>
<td>string or <code>null</code></td>
<td>The <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> in stored form, e.g. <code>"fixed;3;00:00:30"</code>; <code>"none"</code> never retries; <code>null</code> removes the trigger's own, so it inherits the job type's or the scheduler's</td>
</tr>
<tr>
<td><code>overlapPolicy</code></td>
<td>string or <code>null</code></td>
<td>The <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a> by name: <code>Skip</code>, <code>BufferOne</code>, <code>CancelPrevious</code>, <code>AllowAll</code>, <code>Default</code>; <code>null</code> is <code>Default</code>. From 4.3</td>
</tr>
<tr>
<td><code>misfireThreshold</code></td>
<td>string or <code>null</code></td>
<td>The trigger's <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">own misfire threshold</a> as a <code>TimeSpan</code>, <code>"00:15:00"</code>; <code>null</code> puts it back on the store's. From 4.6; an older host ignores it</td>
</tr>
<tr>
<td><code>measureIntervalFromCompletion</code></td>
<td>boolean or <code>null</code></td>
<td>Whether a simple trigger is <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a>; <code>null</code> is <code>false</code>. Refused for any other trigger. From 4.7; an older host ignores it</td>
</tr>
</tbody></table>
<p><strong>Name the misfire instruction's family.</strong> <code>misfireInstructionFamily</code> is <code>Simple</code>, <code>Cron</code>, <code>CalendarInterval</code>,
<code>DailyTimeInterval</code> or <code>Recurrence</code>. The same number means a different policy per family (<code>2</code> is <em>do nothing</em>
for cron, <em>reschedule now with existing repeat count</em> for simple), so the scheduler refuses a code aimed at
another family. Omit the family to skip that check; that is the only way to set a code on a custom trigger type,
which belongs to none of the five.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  A calendar name or a misfire instruction changes firing
Unlike the other fields, these change when the trigger fires. Neither recomputes fire times; the new value
applies at the next scheduling evaluation.</p>
</blockquote>
<p>A continuation cannot be edited here: what a trigger waits for is set when it is scheduled, and changing it is a
reschedule.</p>
<h2 id="who-asked-for-a-run">Who asked for a run</h2>
<p>From 4.10. <code>POST …/jobs/{jobGroup}/{jobName}/trigger</code> takes <code>requestedBy</code> beside <code>jobData</code>:</p>
<pre data-lang="json"><code>{ "jobData": { "region": "eu-west" }, "requestedBy": "alice" }</code></pre>
<ul>
<li>The run records it as its history row's <a href="#/quartz-4.x/packages/http-api#execution-history"><code>requestedBy</code></a>, and the job reads it as
<code>context.GetOccurrence().RequestedBy</code>. Left out or blank, the host records the authenticated user's name, as a
pause does; a dashboard calling with a service identity names its visitor in the body.</li>
<li>It is the caller's word: the host does not check it against the authenticated user, as with a pause's
<code>requestedBy</code>. The audit line <a href="#/quartz-4.x/packages/http-api#production-hardening"><code>9007</code></a> names the authenticated caller.</li>
<li>It is not job data: a body with <code>requestedBy</code> and no <code>jobData</code> needs <code>Operate</code>, as an empty body does.</li>
<li><code>HttpScheduler</code> sends <code>TriggerJobOptions.RequestedBy</code> here. A host older than 4.10 ignores the member: the run
happens, recorded without a requester.</li>
<li>Cut to 200 characters.</li>
</ul>
<h2 id="backfilling-a-trigger">Backfilling a trigger</h2>
<p>From 4.3. <code>POST …/triggers/{triggerGroup}/{triggerName}/backfill</code> schedules one firing per slot the trigger had
in <code>[from, to)</code>. It runs <a href="#/quartz-4.x/how-tos/backfill"><code>Backfill</code></a> on the host.</p>
<pre data-lang="json"><code>{
  "from": "2026-09-09T00:00:00+00:00",
  "to": "2026-09-09T03:00:00+00:00",
  "maxSlots": 10,
  "spacing": "00:00:30",
  "executionGroup": "backfills",
  "requestedBy": "alice"
}</code></pre>
<p><code>from</code> and <code>to</code> are required; the rest are optional, with <code>BackfillOptions</code>' defaults. <code>requestedBy</code>, from 4.10,
is who asked for the backfill; left out, the host records the authenticated user, as for a
<a href="#/quartz-4.x/packages/http-api#who-asked-for-a-run">trigger-now</a>. The answer:</p>
<pre data-lang="json"><code>{
  "slotsFound": 3,
  "scheduled": 2,
  "alreadyScheduled": 1,
  "firstSlot": "2026-09-09T00:00:00+00:00",
  "lastSlot": "2026-09-09T02:00:00+00:00",
  "triggers": [
    { "name": "hourly@2026-09-09T00:00:00Z", "group": "backfill:reports" },
    { "name": "hourly@2026-09-09T02:00:00Z", "group": "backfill:reports" }
  ]
}</code></pre>
<table>
<thead>
<tr>
<th>Case</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>No such trigger</td>
<td><code>404</code></td>
</tr>
<tr>
<td><code>from</code> or <code>to</code> missing</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>to</code> not after <code>from</code></td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>to</code> after now on the host's clock</td>
<td><code>400</code></td>
</tr>
<tr>
<td>More slots than <code>maxSlots</code></td>
<td><code>400</code></td>
</tr>
<tr>
<td>An option out of range</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>403</code></td>
</tr>
</tbody></table>
<p>A <code>400</code> schedules nothing and carries the refusal as <code>detail</code>, with <code>Quartz-ExceptionType: BadHttpRequestException</code>.
A success is <a href="#/quartz-4.x/packages/http-api#production-hardening">audited</a> once, as <code>BackfillTrigger</code>, however many slots it stored.</p>
<p><code>Backfill</code> on an <code>HttpScheduler</code> is this one request. The host's refusals arrive as <code>ArgumentException</code>, with the
same words, and a missing trigger as <code>ObjectDoesNotExistException</code>, as in process. A host older than 4.3 answers
the route <code>404</code> without problem details; <code>HttpScheduler</code> then backfills through the routes that host has, a
request per slot.</p>
<h2 id="upcoming-fire-times">Upcoming fire times</h2>
<p>From 4.7. <code>GET …/triggers/{triggerGroup}/{triggerName}/fire-times?count=3</code> answers the trigger's next fire times.
It runs <a href="#/quartz-4.x/tutorial/more-about-triggers#upcoming-fire-times"><code>GetUpcomingFireTimes</code></a> on the host, for every
trigger type: in the trigger's own time zone, less what its calendar excludes, up to its end time.</p>
<pre data-lang="json"><code>{
  "fireTimesUtc": [
    "2026-10-05T03:15:00+00:00",
    "2026-10-06T03:15:00+00:00",
    "2026-10-08T03:15:00+00:00"
  ]
}</code></pre>
<table>
<thead>
<tr>
<th>Case</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>No <code>count</code></td>
<td>ten times</td>
</tr>
<tr>
<td>A trigger that does not fire again</td>
<td>an empty array</td>
</tr>
<tr>
<td>A simple trigger <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a></td>
<td>its next fire time only</td>
</tr>
<tr>
<td>No such trigger</td>
<td><code>404</code></td>
</tr>
<tr>
<td><code>count</code> outside 1 to 100, or not a number</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td>served: a read</td>
</tr>
</tbody></table>
<p><code>GetUpcomingFireTimes</code> on an <code>HttpScheduler</code> is this one request. A host older than 4.7 answers the route <code>404</code>
without problem details; <code>HttpScheduler</code> then reads the trigger and its calendar and computes the times itself.</p>
<h2 id="upcoming-fires-between-two-times">Upcoming fires between two times</h2>
<p>From 4.9. <code>GET …/triggers/upcoming-fires?from=&amp;to=&amp;take=&amp;groupContains=</code> answers every fire of every trigger in
[<code>from</code>, <code>to</code>), earliest first, ties by trigger group then name. It is the dashboard's
<a href="#/quartz-4.x/packages/dashboard#agenda">Agenda</a>. The host computes it from its store: each trigger's schedule advances from its next
fire time, in its own time zone, less what its calendar excludes, up to its end time.</p>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>to</code></td>
<td>The window's end, excluded. Required</td>
</tr>
<tr>
<td><code>from</code></td>
<td>The window's start. Absent, or before the scheduler's now, it is now; <code>fromUtc</code> says which was used</td>
</tr>
<tr>
<td><code>take</code></td>
<td>The most fires to answer: 1 to 1000, <code>1000</code> by default. <code>MaxPageSize</code>, when lower, lowers both; <code>all</code> is that most</td>
</tr>
<tr>
<td><code>groupContains</code></td>
<td>Only triggers whose group contains this</td>
</tr>
</tbody></table>
<pre data-lang="json"><code>{
  "fromUtc": "2026-11-25T00:00:00+00:00",
  "toUtc": "2026-11-25T02:00:00+00:00",
  "fires": [
    { "fireTimeUtc": "2026-11-25T00:15:00+00:00", "trigger": { "name": "nightly", "group": "reports" },
      "job": { "name": "export", "group": "reports" }, "state": "Normal", "executionGroup": null,
      "scheduleDescription": "Every day at 02:15 (Europe/Helsinki)", "onlyTheNext": false }
  ],
  "cut": false,
  "cutAtUtc": null,
  "triggersNotComputed": 0
}</code></pre>
<table>
<thead>
<tr>
<th>Case</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>A paused, blocked or error trigger</td>
<td>listed, with its <code>state</code></td>
</tr>
<tr>
<td>A trigger with no next fire time</td>
<td>not listed</td>
</tr>
<tr>
<td>A simple trigger <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a></td>
<td>its next fire only, <code>onlyTheNext: true</code></td>
</tr>
<tr>
<td>A trigger whose calendar is missing, or that cannot be advanced</td>
<td>not listed; counted in <code>triggersNotComputed</code></td>
</tr>
<tr>
<td><code>take</code> fires listed and more in the window, or the step budget spent</td>
<td><code>cut: true</code>; <code>cutAtUtc</code> is the last fire listed, and fires at or after it may be missing</td>
</tr>
<tr>
<td><code>to</code> not after now</td>
<td><code>400</code>: <em>The agenda lists what will fire; History lists what ran</em></td>
</tr>
<tr>
<td><code>to</code> more than 30 days ahead, or more than 7 days after the start</td>
<td><code>400</code></td>
</tr>
<tr>
<td><code>take</code> outside 1 to 1000, above <code>MaxPageSize</code>, or not a number</td>
<td><code>400</code></td>
</tr>
<tr>
<td>More than 10,000 triggers due before <code>to</code></td>
<td><code>400</code>, naming the group filter</td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td>served: a read</td>
</tr>
</tbody></table>
<ul>
<li><strong>The cost is bounded.</strong> The host lists the triggers due before <code>to</code> a thousand headers at a time. It reads them a
hundred at a time, in order of their next fire time, and only while one could still fire before the earliest
fire not yet listed. All their walks share a budget of 1,000,000 steps, each a schedule step or a calendar check.</li>
<li><strong>The fires are the schedules' times.</strong> No misfire handling of an overdue trigger, <code>[DisallowConcurrentExecution]</code>,
execution-group limit, standby or choice of node is simulated. An overdue trigger is listed at its schedule's times
after the window starts. The answer is as of the read: a trigger added while it runs may be missing.</li>
<li>Through an <code>HttpScheduler</code> it is this one request. A host older than 4.9 answers <code>404</code> without problem details;
<code>HttpScheduler</code> then lists, reads and computes over the host's other routes, on its own clock.</li>
</ul>
<h2 id="overlap-policies">Overlap policies</h2>
<p>From 4.3. A trigger's <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a> travels by name:</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>Member</th>
</tr>
</thead>
<tbody><tr>
<td>Trigger body</td>
<td><code>"overlapPolicy": "Skip"</code>, beside <code>continuationCondition</code>; absent for <code>Default</code></td>
</tr>
<tr>
<td>Listing header</td>
<td><code>"overlapPolicy"</code>, always present</td>
</tr>
<tr>
<td><code>update-details</code></td>
<td><code>overlapPolicy</code>, <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">above</a></td>
</tr>
<tr>
<td>Misfire history</td>
<td><code>"reason"</code>: <code>Missed</code>, or <code>Overlap</code> for a firing <code>Skip</code> dropped; from 4.4, <code>Vetoed</code> <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for">when asked for</a></td>
</tr>
</tbody></table>
<p>A 4.2 client ignores the members, and a 4.2 host ignores <code>overlapPolicy</code> in a trigger body it is sent.</p>
<h2 id="misfire-thresholds">Misfire thresholds</h2>
<p>From 4.6. A trigger's <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">own misfire threshold</a>
travels as a <code>TimeSpan</code> string:</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>Member</th>
</tr>
</thead>
<tbody><tr>
<td>Trigger body</td>
<td><code>"misfireThreshold": "00:15:00"</code>; absent for a trigger on the store's</td>
</tr>
<tr>
<td><code>update-details</code></td>
<td><code>misfireThreshold</code>, <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">above</a></td>
</tr>
</tbody></table>
<p>A 4.5 client ignores the member, and a 4.5 host ignores it in a trigger body or an update it is sent.
A trigger scheduled through the API arrives deserialized, so its misfire instruction is stated and the
host's <a href="#/quartz-4.x/tutorial/more-about-triggers#the-scheduler-s-default-instruction">default instruction</a> does
not apply to it.</p>
<h2 id="intervals-measured-from-completion">Intervals measured from completion</h2>
<p>From 4.7. A simple trigger <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a>
carries it as a boolean:</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>Member</th>
</tr>
</thead>
<tbody><tr>
<td>Trigger body</td>
<td><code>"measureIntervalFromCompletion": true</code>; absent on a fixed-rate trigger</td>
</tr>
<tr>
<td><code>update-details</code></td>
<td><code>measureIntervalFromCompletion</code>, <a href="#/quartz-4.x/packages/http-api#editing-a-trigger-in-place">above</a></td>
</tr>
</tbody></table>
<p>A 4.6 client ignores the member and reads such a trigger as a fixed-rate one; a 4.6 host ignores it in a
trigger body or an update it is sent.</p>
<h2 id="continuations">Continuations</h2>
<p>A <a href="#/quartz-4.x/how-tos/job-continuations">continuation</a> is a trigger that waits for another trigger's firing. It
travels wherever a trigger does: in a trigger body, in the listing header, and through <code>POST …/schedule-job</code>.</p>
<p>In a trigger body (what <code>GET …/triggers/{group}/{name}</code> returns and <code>schedule-job</code> accepts), three members sit
beside <code>retryPolicy</code>:</p>
<pre data-lang="json"><code>{
  "continuesAfterTriggerName": "import",
  "continuesAfterTriggerGroup": "nightly",
  "continuationCondition": 6
}</code></pre>
<p><code>continuationCondition</code> is the stored integer there: <code>1</code> on success, <code>2</code> on failure, <code>4</code> on cancellation, <code>8</code> on
veto, <code>15</code> however it ends. All three are <code>null</code> on a trigger that waits for nothing.</p>
<p>A <strong>listing header</strong> uses the same members, with the condition as names, like
<a href="#/quartz-4.x/packages/http-api#enums-travel-as-names">every enum</a> in a body the API composes:</p>
<pre data-lang="json"><code>{
  "name": "reconcile", "group": "nightly",
  "state": "Awaiting",
  "continuesAfterTriggerName": "import",
  "continuesAfterTriggerGroup": "nightly",
  "continuationCondition": "OnFailure, OnCancellation"
}</code></pre>
<p><code>?state=Awaiting</code> lists waiting triggers; <code>GET …/triggers/{group}/{name}/state</code> answers <code>{ "state": "Awaiting" }</code>
for one.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> <code>Awaiting</code> is a state a 4.1 client does not know
A <strong>4.1</strong> client reading a trigger listing or state from a <strong>4.2</strong> host meets <code>"Awaiting"</code> and throws, as a 4.0
client did with <code>SchedulerOrigin.Remote</code> from a 4.1 host. It only happens once continuations are scheduled, so
follow the <a href="#/quartz-4.x/how-tos/job-continuations#upgrading-a-running-cluster">rolling-upgrade order</a>: migrate, roll
every node and client, then schedule continuations.</p>
</blockquote>
<h2 id="configuration-options">Configuration options</h2>
<p><code>QuartzHttpApiOptions</code>:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>ApiPath</code></td>
<td><code>/quartz-api</code></td>
<td>Base path of every endpoint; see <a href="#/quartz-4.x/packages/http-api#where-the-api-is-served">Where the API is served</a></td>
</tr>
<tr>
<td><code>IncludeStackTraceInProblemDetails</code></td>
<td><code>false</code></td>
<td>Adds <code>Quartz-ExceptionStackTrace</code> to errors, and a <code>500</code>'s real message to <code>detail</code></td>
</tr>
<tr>
<td><code>MaxPageSize</code></td>
<td><code>1000</code></td>
<td>Most items one paged request returns; <code>0</code> is unbounded; see <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">Listing endpoints are paged</a></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td>Refuses every mutating route with <code>403</code>; see <a href="#/quartz-4.x/packages/http-api#serving-reads-only">Serving reads only</a></td>
</tr>
<tr>
<td><code>SchedulerAuthorizationPolicy</code></td>
<td>none</td>
<td>Policy for every route naming a scheduler, evaluated against it; see <a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">Authorizing per scheduler</a></td>
</tr>
<tr>
<td><code>OperationAuthorizationPolicy</code></td>
<td>none</td>
<td>Policy for every operation, at the operator role it needs; see <a href="#/quartz-4.x/packages/http-api#operator-roles">Operator roles</a></td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td>none</td>
<td>Predicate over a request's job type <em>name</em>; refused is <code>403</code>; see <a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">Narrowing which job types may be named</a></td>
</tr>
<tr>
<td><code>EventStreamHeartbeatInterval</code></td>
<td><code>00:00:15</code></td>
<td>Idle time before the <a href="#/quartz-4.x/packages/http-api#the-event-stream">event stream</a> sends a <code>Heartbeat</code></td>
</tr>
<tr>
<td><code>AllowedOrigins</code></td>
<td>empty</td>
<td>Origins a browser may call from; any other <code>Origin</code> is <code>403</code>. Empty checks nothing; see <a href="#/quartz-4.x/packages/http-api#refusing-cross-site-requests">Refusing cross-site requests</a></td>
</tr>
</tbody></table>
<ul>
<li>Set <code>EventStreamHeartbeatInterval</code> below the idle read timeout of any proxy in front of the API: nginx's
<code>proxy_read_timeout</code> defaults to 60 seconds, Azure's front doors to 90.</li>
<li>There is one set of options per process, not per scheduler. Calling <code>services.AddQuartzHttpApi(configure)</code>
twice configures the same options; the last callback wins for settings both touch.</li>
</ul>
<h3 id="serving-reads-only">Serving reads only</h3>
<p><code>ReadOnly = true</code> refuses every route that changes something:</p>
<pre data-lang="csharp"><code>services.AddQuartzHttpApi(options =&gt; options.ReadOnly = true);</code></pre>
<ul>
<li>A refusal is <code>403</code> with problem details reading <em>The Quartz HTTP API is configured as read-only.</em> It is decided
<strong>before</strong> the handler: no body is read and no scheduler looked up, so refusals reveal nothing about which
schedulers exist. It carries no <code>Quartz-ExceptionType</code>.</li>
<li>Use it where the API only feeds a dashboard, a monitoring tool or a report. Route-level authorization would have
to name thirty-odd routes.</li>
<li><strong>Mutation is decided per route, not per verb.</strong> The fetches, <code>POST {ApiPath}/schedulers/{name}/jobs/fetch</code>,
<code>POST …/triggers/fetch</code>, <code>POST …/history/job-status/fetch</code>, <code>POST …/history/trigger-status/fetch</code> and
<code>POST …/jobs/health/fetch</code>, are reads and are served. Every other non-<code>GET</code>
is refused, including pause, resume, interrupt and reset-from-error-state.</li>
<li>It binds only this API. The scheduler keeps firing, and a dashboard mapped beside it has its own
<a href="#/quartz-4.x/packages/dashboard#read-only-mode"><code>QuartzDashboardOptions.ReadOnly</code></a>. A dashboard <em>fronting</em> this API from another
process is bound by this setting and reports its refusal.</li>
</ul>
<h3 id="authorizing-per-scheduler">Authorizing per scheduler</h3>
<p><code>RequireAuthorization(...)</code> on the mapping covers the whole API, which fits when every caller may reach every
scheduler. Otherwise, set <code>SchedulerAuthorizationPolicy</code>. Each request is then evaluated as
<code>IAuthorizationService.AuthorizeAsync(user, new SchedulerResource(name), policy)</code> against the route's
<code>{schedulerName}</code>.</p>
<ul>
<li>A refused caller gets <code>403</code> with problem details, decided <strong>before</strong> the scheduler lookup, so a <code>404</code> only
answers names the caller may ask about.</li>
<li><code>GET {ApiPath}/schedulers</code> is filtered to the schedulers the caller may act on.</li>
<li>The application writes one <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code>.
<code>QuartzDashboardOptions.SchedulerAuthorizationPolicy</code> uses the same resource, so one handler serves both. Worked
example: <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">Multi-tenancy</a>.</li>
<li>Setting it without authorization services in the container fails at startup.</li>
<li>It authorizes and never authenticates: an anonymous caller gets whatever the policy says (a <code>403</code> if refused).
Keep <code>RequireAuthorization()</code> on the mapped group to challenge with a <code>401</code> first.</li>
</ul>
<h3 id="operator-roles">Operator roles</h3>
<p>From 4.8, <code>OperationAuthorizationPolicy</code> holds every route to the operator role it needs. Each request is
evaluated as <code>AuthorizeAsync(user, new SchedulerResource(name) { Operation = …, Access = … }, policy)</code>.
<code>RequireSchedulerRoles</code> builds the policy from the application's own roles:</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("QuartzOperators", policy =&gt; policy
        .RequireAuthenticatedUser()
        .RequireSchedulerRoles(roles =&gt;
        {
            // The application's own roles, as ClaimsPrincipal.IsInRole reads them
            roles.Viewers.Add("ops-readonly");
            roles.Operators.Add("ops-oncall");
            roles.Administrators.Add("ops-admin");

            // Optional: move an operation that changes something to the other level
            roles.Operations["AddCalendar"] = SchedulerAccess.Operate;
        }));

builder.Services.AddQuartzHttpApi(options =&gt; options.OperationAuthorizationPolicy = "QuartzOperators");</code></pre>
<table>
<thead>
<tr>
<th>Role</th>
<th>Operations</th>
</tr>
</thead>
<tbody><tr>
<td><code>View</code></td>
<td>Every <code>GET</code>, and the five reads that take a body of keys: <code>FetchJobs</code>, <code>FetchTriggers</code>, <code>FetchJobRunStatuses</code>, <code>FetchTriggerRunStatuses</code>, <code>FetchJobHealth</code></td>
</tr>
<tr>
<td><code>Operate</code></td>
<td><code>Start</code>, <code>Standby</code>, <code>PauseAll</code>, <code>ResumeAll</code>, <code>PauseJob</code>, <code>PauseJobs</code>, <code>PauseJobKeys</code>, <code>ResumeJob</code>, <code>ResumeJobs</code>, <code>ResumeJobKeys</code>, <code>PauseTrigger</code>, <code>PauseTriggers</code>, <code>PauseTriggerKeys</code>, <code>ResumeTrigger</code>, <code>ResumeTriggers</code>, <code>ResumeTriggerKeys</code>, <code>ResetTriggerFromErrorState</code>, <code>ResetTriggerKeysFromErrorState</code>, <code>InterruptJob</code>, <code>InterruptJobInstance</code>, <code>BackfillTrigger</code>, and <code>TriggerJob</code> without job data</td>
</tr>
<tr>
<td><code>Administer</code></td>
<td><code>Shutdown</code>, <code>Clear</code>, <code>SetExecutionLimits</code>, <code>ClearExecutionLimits</code>, <code>AddJob</code>, <code>DeleteJob</code>, <code>DeleteJobs</code>, <code>DeleteJobsByGroup</code>, <code>ScheduleJob</code>, <code>ScheduleJobs</code>, <code>UnscheduleJob</code>, <code>UnscheduleJobs</code>, <code>UnscheduleJobsByGroup</code>, <code>RescheduleJob</code>, <code>UpdateTriggerDetails</code>, <code>AddCalendar</code>, <code>DeleteCalendar</code>, and <code>TriggerJob</code> with job data</td>
</tr>
</tbody></table>
<ul>
<li>Each role includes the ones below it. A caller in none of them may do nothing, reads included.</li>
<li>The names are the endpoints' names, which the OpenAPI document publishes as operation ids.</li>
<li><strong><code>TriggerJob</code> with a non-empty job-data map needs <code>Administer</code></strong>: a stored <code>NativeJob</code> reads the command it
runs from its job data. It is asked once the body is read, and no override lowers it. So neither a viewer nor
an operator can name a job type or supply job data.</li>
<li>A refusal is <code>403</code> with problem details: <em>Not authorized for DeleteJob on scheduler reporting: it needs
Administer</em>, without <code>Quartz-ExceptionType</code>. It is decided after <code>SchedulerAuthorizationPolicy</code> and before
<code>ReadOnly</code> and the handler, so no body is read and no scheduler looked up. Each is logged as event <code>9009</code> at
<code>Warning</code>, with the user.</li>
<li><code>GET {ApiPath}/schedulers</code> lists the schedulers the caller may view.</li>
<li>A handler that refuses <code>GetExecution</code> by name to keep captured logs from a caller refuses <code>GetFireInstanceLog</code>
too: from 4.9 it reads the same lines while the firing runs. <code>SchedulerRoles.Operations</code> cannot move a read, so
this takes a handler of your own reading <code>SchedulerResource.Operation</code>.</li>
<li><code>SchedulerRoles.Operations</code> moves an operation that changes something to <code>Operate</code> or <code>Administer</code>. A name the
API does not publish, a read, or <code>View</code> is refused when the policy is built.</li>
<li>The policies compose: <code>SchedulerAuthorizationPolicy</code> decides which schedulers a caller reaches, this one what
they may do there, and <code>ReadOnly</code> bounds everybody.</li>
<li>A handler of your own is an <code>AuthorizationHandler&lt;TRequirement, SchedulerResource&gt;</code> reading
<code>SchedulerResource.Operation</code> and <code>SchedulerResource.Access</code>. The <a href="#/quartz-4.x/packages/dashboard#operator-roles">dashboard</a> asks
its own <code>OperationAuthorizationPolicy</code> with the same resource, so one policy serves both. The
<a href="#/quartz-4.x/packages/mcp#roles">MCP endpoint</a> (4.9) asks the same policy by these route names, so an override moves an MCP tool
where it moves the route.</li>
<li>Setting it without authorization services in the container fails at startup. It authorizes and never
authenticates: add <code>RequireAuthenticatedUser()</code> to the policy, or <code>RequireAuthorization()</code> on the mapping, to
challenge an anonymous caller with a <code>401</code>.</li>
</ul>
<h3 id="auditing-every-change">Auditing every change</h3>
<p>From 4.10, every <code>IOperatorActionAuditor</code> the application registers is asked before each request that changes
something, and told how it ended. The dashboard's <a href="#/quartz-4.x/packages/dashboard#auditing-every-change">Auditing every change</a> is the
reference; over HTTP:</p>
<ul>
<li>It is asked after the roles and <code>ReadOnly</code>, once the body is read, and before the scheduler is looked up, in the
request's scope. Reads never reach it.</li>
<li>A refusal is the <code>403</code> a role refusal is, with the reason where the role would be: <em>Not authorized for
PauseTrigger on scheduler reporting: change freeze</em>. Event <code>9015</code> at <code>Warning</code>, and an Action Log entry where the
dashboard is mapped.</li>
<li>The outcome follows the answer: <code>Done</code> for a <code>2xx</code>, <code>NotApplied</code> for <code>{ "applied": false }</code> or a <code>404</code>,
<code>Refused</code> for a <code>403</code>, <code>Failed</code> otherwise, and <code>Failed</code> for a caller that went away, whose change may have been
made. A role's refusal is recorded as <code>Refused</code> with the role it needed.</li>
<li><code>RequestedBy</code> is the body's <a href="#/quartz-4.x/packages/http-api#who-asked-for-a-run"><code>requestedBy</code></a>, else the caller. It is the caller's word:
compare it with <code>User</code> to refuse a caller naming somebody else, keeping a dashboard's credential, which names its
visitor.</li>
<li>An auditor that throws while deciding refuses with <em>the audit could not be written</em> (<code>9016</code>); one that throws
while recording leaves the answer as it was (<code>9017</code>).</li>
</ul>
<h3 id="refusing-cross-site-requests">Refusing cross-site requests</h3>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Do not authenticate the HTTP API with a cookie the browser sends on its own. Routes such as
<code>POST …/shutdown</code>, <code>start</code>, <code>standby</code>, and pause or resume without a body, take no body, so a plain HTML form on
any page the operator visits reaches them with no CORS preflight, carrying the cookie wherever it is
<code>SameSite=None</code> or the page is on a sibling of the API's site. Authenticate with a bearer token or an API-key
header, which a browser does not attach by itself, or set <code>AllowedOrigins</code>.</p>
</blockquote>
<p>From 4.9, <code>AllowedOrigins</code> lists the origins a browser may call the API from:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHttpApi(options =&gt;
{
    // The pages that may call the API from a browser, as scheme://host[:port].
    // A request from any other page is refused with 403; a script sends no Origin and is unaffected.
    options.AllowedOrigins.Add("https://ops.example.com");
});</code></pre>
<ul>
<li>A request whose <code>Origin</code> header is present and not listed is <code>403</code> with problem details, logged as <code>9005</code> at
<code>Warning</code>. It is decided before anything else: before both policies, <code>ReadOnly</code> and the body.</li>
<li>A request with no <code>Origin</code> passes: scripts, pipelines and <code>HttpScheduler</code> send none. A same-origin page's <code>GET</code>
sends none either; list the API's own origin when a page of it posts.</li>
<li>The comparison is exact on <code>scheme://host[:port]</code>, ignoring case, as a browser writes the header. A default
port is left out, and <code>Origin: null</code> matches nothing. An entry that is not an origin fails at startup.</li>
<li>Empty, the default, checks nothing, so no existing caller changes.</li>
</ul>
<h3 id="narrowing-which-job-types-may-be-named">Narrowing which job types may be named</h3>
<p>Add-job, schedule and schedule-multiple take a job type name in the body. An authorized caller can name any
<code>IJob</code>, including <code>NativeJob</code> (which starts the executable its job data names) when <code>Quartz.Jobs</code> is on the
probing path. <code>IsJobTypeAllowed</code> restricts the names:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHttpApi(options =&gt;
{
    // The predicate sees the job type name exactly as the request spelled it. A namespace
    // prefix therefore covers every spelling of the same type - with or without the
    // assembly's version, culture and public key token.
    options.IsJobTypeAllowed = jobType =&gt; jobType.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
});</code></pre>
<ul>
<li>A refused name is <code>403</code> with problem details whose <code>detail</code> names only the requested type.</li>
<li>The refusal is per <em>request</em>: <code>schedule-multiple</code> stores none of its batch if one job is refused.</li>
<li>Each refusal is logged as event <code>9005</code> at <code>Warning</code>.</li>
<li><strong>The predicate sees a name, not a <code>Type</code>.</strong> Nothing resolves it first, which would be the assembly probe this
API avoids (<a href="#/quartz-4.x/packages/http-api#a-job-type-is-a-name-and-its-two-attribute-flags-may-be-absent">A job type is a name</a>).</li>
<li><strong>One type has several spellings</strong>: <code>Acme.Jobs.Nightly, Acme.Jobs</code>, or with <code>Version</code>, <code>Culture</code> and
<code>PublicKeyToken</code>. A namespace prefix covers them all; a set of exact strings is easy to get wrong.</li>
<li><strong>A malformed name is still a <code>400</code></strong>, not a <code>403</code>.</li>
<li>It is one predicate per process and does not receive the scheduler name, so it cannot allow a type for one
scheduler only. The <a href="#/quartz-4.x/packages/dashboard#narrowing-which-job-types-may-be-named">dashboard</a> has its own
<code>QuartzDashboardOptions.IsJobTypeAllowed</code>, configured separately.</li>
</ul>
<h2 id="through-the-dashboard-host-target">Through the dashboard host: <code>?target=</code></h2>
<p>From 4.9 a host that fronts other processes serves each target's schedulers through its one API: the
<a href="#/quartz-4.x/packages/dashboard-host#the-http-api">dashboard host</a>, or any application that registers targets with
<code>AddQuartzHttpClient(options =&gt; options.Target = "w1")</code>, agents or attached stores, and maps this API. A request
names the target in the query; the route keeps the scheduler's own name:</p>
<pre data-lang="http"><code>GET  /quartz-api/schedulers/QuartzScheduler/jobs?target=w1
POST /quartz-api/schedulers/reporting/triggers/nightly/at-midnight/pause?target=prod</code></pre>
<ul>
<li>Without <code>target</code> a request is for the host's own scheduler of that name, as before 4.9. A name only targets hold
is <code>404</code>, naming the <code>?target=</code> that would reach it.</li>
<li><code>target</code> blank, given twice, or containing <code>/</code> is <code>400</code>.</li>
<li><code>GET {ApiPath}/schedulers</code> lists every target's schedulers, each with <code>target</code>, <code>members</code> and <code>lastSeenUtc</code>.</li>
<li>The host answers with its own handler, run against the <code>HttpScheduler</code> it reaches the target with — over HTTP
or an agent's connection — or the window onto an attached store. No bytes are relayed, so the host must know
any custom trigger or calendar type: register its serializer in the host.</li>
<li><strong>Every answer to a request with <code>target</code> carries <code>Quartz-Target: &lt;target&gt;</code></strong>, percent-encoded. A host older
than 4.9 ignores <code>?target=</code> and answers for its own scheduler of the bare name; check the header.
<code>HttpScheduler</code> with a <a href="#/quartz-4.x/packages/http-client#through-the-dashboard-host">gateway target</a> checks it itself.</li>
</ul>
<h3 id="who-may-do-what-through-a-target">Who may do what through a target</h3>
<ul>
<li>Both policies are asked with <code>SchedulerResource { SchedulerName, Target }</code> before anything is resolved or sent. A
refused caller gets the same <code>403</code> for a target that exists and one that does not, and the listing is filtered
per name and target.</li>
<li>The target is asked about in its own spelling: <code>?target=W1</code> is asked about as <code>w1</code>. A store window named by its bare
name, with no <code>?target=</code>, is asked about with its store's target: a policy refusing <code>prod</code> refuses
<code>…/schedulers/alpha</code> as it refuses <code>…/schedulers/alpha?target=prod</code>. <a href="#/quartz-4.x/packages/mcp#roles">MCP</a> and the dashboard ask by
the same rule.</li>
<li><strong>The target sees the host's credential</strong>, not the caller's: an HTTP target its <code>BearerToken</code>, an agent the agent
token. The caller's identity is not forwarded. What they did is in the host's audit line, <code>9007</code> naming the key,
and in its dashboard's <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a>. A pause without <code>requestedBy</code> is recorded at the
target in the caller's name.</li>
<li>An agent's <code>MaxAccess</code> and the target's own policies still apply; their refusal is <code>403</code>.</li>
</ul>
<h3 id="what-a-store-attached-target-serves">What a store-attached target serves</h3>
<table>
<thead>
<tr>
<th>Routes</th>
<th>Through <code>?target=&lt;store&gt;</code></th>
</tr>
</thead>
<tbody><tr>
<td>Reads: details, jobs, triggers, groups, states, pauses, calendars, fire times, upcoming fires, fire instances, cluster nodes</td>
<td>Served from the shared tables</td>
</tr>
<tr>
<td>History, misfires, statistics, run statuses, jobs needing attention</td>
<td>Served when the store was attached with <code>UseExecutionHistory()</code>; otherwise <code>400</code> saying so</td>
</tr>
<tr>
<td><code>GET …/events</code></td>
<td><code>501</code>: a database carries no event feed</td>
</tr>
<tr>
<td><code>GET …/jobs/fire-instances/{fireInstanceId}/log</code></td>
<td><code>Unreachable</code>: no process here runs the firing</td>
</tr>
<tr>
<td>Pause, resume, trigger now, interrupt, reset from error, schedule, reschedule, unschedule, backfill, add or delete a job, calendars, <code>Clear</code></td>
<td>Served: writes to the shared tables, honoured by whichever node picks the work up</td>
</tr>
<tr>
<td><code>Start</code>, <code>Standby</code>, <code>Shutdown</code></td>
<td><code>400</code>: they belong to one process. The bare name refuses them alike</td>
</tr>
</tbody></table>
<h3 id="when-the-target-does-not-serve-it">When the target does not serve it</h3>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Status</th>
<th><code>detail</code></th>
</tr>
</thead>
<tbody><tr>
<td>Unknown target, or no such scheduler behind it</td>
<td><code>404</code></td>
<td><code>Unknown scheduler w1/QuartzScheduler</code></td>
</tr>
<tr>
<td>Nothing was sent: an agent offline, a refused connection, a name that did not resolve, a failed TLS handshake</td>
<td><code>503</code></td>
<td><code>Target 'w1' is not reachable.</code></td>
</tr>
<tr>
<td>No answer within the transport's timeout</td>
<td><code>504</code></td>
<td><code>Target 'w1' did not answer in time.</code> A mutating route adds: <em>The change may or may not have been applied; read before retrying.</em></td>
</tr>
<tr>
<td>The target refused the host's credential (<code>401</code>)</td>
<td><code>502</code></td>
<td><code>Target 'w1' refused this host's credential.</code></td>
</tr>
<tr>
<td>The target refused the operation (<code>403</code>)</td>
<td><code>403</code></td>
<td><code>Target 'w1' refused:</code> and the target's own detail</td>
</tr>
<tr>
<td>The target's scheduler refused (<code>400</code> with <code>Quartz-ExceptionType</code>)</td>
<td><code>400</code></td>
<td>As the target answered</td>
</tr>
<tr>
<td>A route the target is too old to serve</td>
<td><code>501</code></td>
<td>Names <code>NotSupportedException</code></td>
</tr>
<tr>
<td>The target failed (<code>5xx</code>), or answered something unreadable</td>
<td><code>502</code></td>
<td><code>Target 'w1' failed.</code></td>
</tr>
<tr>
<td>The connection broke after the request went: the answer ended early, was not HTTP, or broke the protocol</td>
<td><code>502</code></td>
<td><code>Target 'w1' failed.</code> A mutating route adds the <em>may or may not have been applied</em> sentence: the target may have run it</td>
</tr>
</tbody></table>
<ul>
<li>No <code>detail</code> carries the target's address. The host logs <code>9010</code> (not reachable), <code>9011</code> (timed out), <code>9012</code>
(refused, <code>Warning</code>) and <code>9014</code> (failed or refused the credential, <code>Error</code>), naming the target and the reason's
class, never the address.</li>
<li>None of these names a <code>Quartz-ExceptionType</code>.</li>
<li><strong>There is no gateway timeout of its own.</strong> An agent's <code>OperationTimeout</code> (30 s) or an HTTP target's <code>Timeout</code>
applies; keep an HTTP target's at or below 30 s. The caller's cancellation reaches the target.</li>
</ul>
<h2 id="calling-it-from-net">Calling it from .NET</h2>
<p><code>Quartz.HttpClient</code> is the client half of this contract. Its <code>HttpScheduler</code> implements <code>IScheduler</code> over these
endpoints:</p>
<pre data-lang="shell"><code>dotnet add package Quartz.HttpClient</code></pre>
<pre data-lang="csharp"><code>IScheduler scheduler = new HttpScheduler("MyScheduler", httpClient);
await scheduler.TriggerJob(new JobKey("nightly-report"));</code></pre>
<p>With a container, register it and inject <code>IScheduler</code>, naming the <code>IHttpClientFactory</code> client that carries the base
address and authentication.</p>
<p><strong>The base address is the site root plus <code>ApiPath</code>, ending with <code>/</code>.</strong> A base address of the site root alone
answers <code>404</code> on every call; one without the trailing slash is refused by the <code>HttpScheduler</code> constructor.</p>
<pre data-lang="csharp"><code>// The base address is the site root *plus the API path*, and it must end with "/"
builder.Services.AddHttpClient("quartz", client =&gt; client.BaseAddress = new Uri("https://scheduler.example.com/quartz-api/"));
builder.Services.AddQuartzHttpClient(schedulerName: "MyScheduler", httpClientName: "quartz");</code></pre>
<p>Any HTTP client can speak this wire format. <a href="#/quartz-4.x/packages/http-client">HTTP Client</a> covers registration, authentication,
serializer matching and what does not travel.</p>
<h2 id="the-wire-contract-is-source-generated">The wire contract is source-generated</h2>
<p>The API's bodies are a closed set, described by a source-generated <code>JsonSerializerContext</code> shared by the server
and <code>Quartz.HttpClient</code>: schedulers, job details, trigger pages, problem details and every request body. A new
body must be added there.</p>
<p>Three things stay open:</p>
<ul>
<li><code>ITrigger</code> and <code>ICalendar</code> are read and written by converters that consult the scheduler's serializer
registry, so custom trigger and calendar types can travel;</li>
<li>the values in a <code>JobDataMap</code> are whatever the application stored.</li>
</ul>
<p>The generated contract is asked first and reflection second, so reflection covers only the payload, never the
contract.</p>
<p>The server writes its errors from generated <code>ProblemDetails</code> metadata, behind reflection, so a trimmed or native
AOT host answers them without it. The endpoints describe themselves to an OpenAPI generator the same way, so
such a host generates its OpenAPI document from 4.9.2. A native canary runs the server and the client on every
pull request; see <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-worked-example">Publishing Trimmed and Native AOT</a>.</p>
<h2 id="production-hardening">Production hardening</h2>
<ul>
<li>Require authentication and authorization on <code>MapQuartzHttpApi()</code>. Startup refuses a mapping that states
nothing, but also accepts <code>AllowAnonymous()</code>: do not use it just to silence the error.</li>
<li>Do not expose this API or the <a href="#/quartz-4.x/packages/dashboard">dashboard</a> to a network you would not give a shell. A job's type
is a string from the request, and <code>Quartz.Jobs</code> puts <code>NativeJob</code> within reach. Set <code>IsJobTypeAllowed</code> wherever
the deployment's job types are known in advance; see
<a href="#/quartz-4.x/packages/http-api#narrowing-which-job-types-may-be-named">Narrowing which job types may be named</a>.</li>
<li>Keep <code>IncludeStackTraceInProblemDetails</code> off in production: it returns the stack trace <em>and</em> a <code>500</code>'s real
message.</li>
<li>Give each caller the least operator role it needs with <code>OperationAuthorizationPolicy</code>: a viewer reads, an
operator pauses, resumes, triggers and interrupts, and only an administrator adds, deletes, reschedules, shuts
down or triggers with job data; see <a href="#/quartz-4.x/packages/http-api#operator-roles">Operator roles</a>. Without it, <strong>a caller who passes
authorization is trusted with the whole API</strong>, including every job's data map. <code>SchedulerAuthorizationPolicy</code>
limits <em>which schedulers</em>, <code>IsJobTypeAllowed</code> <em>which job types</em>.</li>
<li><strong>Every successful mutation is logged</strong> at <code>Information</code> as event <code>9007</code>:
<code>"Api user {User} performed {Operation} on scheduler {SchedulerName}: {Route}"</code>.<ul>
<li><code>{User}</code> is <code>HttpContext.User.Identity.Name</code>, or <code>(anonymous)</code>; authenticate the API for it to mean anything.</li>
<li><code>{Operation}</code> is the endpoint's name; <code>{Route}</code> is the request path, which spells the target key.</li>
<li>One line per request, after the handler, for <code>2xx</code> answers only. A refusal is <code>9005</code>, or <code>9009</code> for a
caller's role; a failure is <code>9003</code> or <code>9004</code>.</li>
<li>For a request with <code>?target=</code>, <code>{SchedulerName}</code> is the key, <code>w1/QuartzScheduler</code>: the route is the path and
leaves the query out.</li>
<li>It is this process's log. From 4.9, a process that maps the <a href="#/quartz-4.x/packages/dashboard#action-log">dashboard</a> also enters
every API change and role refusal in its Action Log, with <em>Via HTTP API</em>; dashboard actions are not here. All
events: <a href="#/quartz-4.x/log-events">Log Events</a>.</li>
</ul>
</li>
<li>Set <code>ReadOnly</code> where nothing should write through the API, such as a process that only feeds a dashboard,
monitoring or reports; see <a href="#/quartz-4.x/packages/http-api#serving-reads-only">Serving reads only</a>.</li>
<li>Leave <code>MaxPageSize</code> set, so one request cannot load an unbounded result.</li>
<li>In a cluster, API calls are scheduler control operations with cluster-wide effect.</li>
<li>There is <strong>no rate limiting</strong>. ASP.NET Core's rate limiter middleware applies as to any endpoint; Quartz
configures none.</li>
</ul>
`
})
