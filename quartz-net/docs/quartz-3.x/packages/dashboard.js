// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/dashboard", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Dashboard">Quartz.Dashboard</a>는 <code>Quartz.NET</code> 용 Blazor 기반 대시보드입니다. ASP.NET Core 앱 내부에서 실행되며 스케줄러에 액세스합니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> Quartz 대시보드는 현재 진행중인 작업입니다. 대시보드 API 표면은 릴리스 사이에서 변경할 수 있습니다. 지원 대상 프레임워크는 .NET 8 및 더 새로운 기능입니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> Quartz 3.16 이상 필요.</p>
</blockquote>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Dashboard</code></pre>
<h2 id="basic-setup">Basic 설정</h2>
<p>Quartz 구성 및 대시보드 서비스를 추가:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // configure jobs and triggers
});

services.AddQuartzDashboard();
services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>지도 끝점:</p>
<pre data-lang="csharp"><code>app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();

app.UseEndpoints(endpoints =&gt;
{
    endpoints.MapQuartzDashboard();
});</code></pre>
<p>대쉬보드 UI는 <code>/quartz</code>에서 기본적으로 입니다.</p>
<h2 id="hosting-under-a-custom-path">사용자 정의 경로 아래 호스팅</h2>
<blockquote>
<p><strong>TIP</strong> 아래 자체 수집 된 사용자 정의 경로는 Quartz.Dashboard 릴리스가 3.18.2 (#3134)보다 더 새로운 것을 요구합니다. 3.18.2 및 이전의 대쉬보드 페이지, 링크 및 허브는 사용자 정의 경로를 사용합니다. Blazor 프레임워크 스크립트, 회로 및 정적 자산은 응용 루트에서 유지되므로, 이전의 대쉬 포워딩 역 프록시는 <code>UsePathBase</code> (또는 해당)이 필요합니다.</p>
</blockquote>
<p>대쉬보드가 자체 Blazor root( 매개변수없는 <code>MapQuartzDashboard()</code> 과부하)를 호스트할 때, 사용자 정의 기본 경로 설정:</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    options.DashboardPath = "/my-api/quartz";
});</code></pre>
<p><code>DashboardPath</code>: 페이지, 탐색 링크 및 SignalR 허브, 대화 형 회로 (<code>{DashboardPath}/_blazor</code>), 프레임워크 스크립트 (<code>{DashboardPath}/_framework/blazor.web.js</code>) 및 대쉬보드 정적 자산 (<code>{DashboardPath}/_content/Quartz.Dashboard/*</code>)에서 모두 제공됩니다. 대쉬보드 쉘은 대쉬보드에 <code>&lt;base href&gt;</code>를 뿌리를 내고 있습니다.</p>
<p>이 경로베이스를 설정하지 않고 경로 접두사 만 전달하는 역 프록시 뒤에 작동합니다.</p>
<ul>
<li><code>DashboardPath</code>을 외부로 볼 수 있는 경로로 설정하면, 예를 들어 <code>/my-api/quartz</code>는 프록시가 <code>/my-api/*</code> 동사적을 전달할 때.</li>
<li><code>{DashboardPath}/_blazor</code> 및 <code>{DashboardPath}/hub</code> 용 <code>WebSocket</code> 연결 (라이브 뷰 허브).</li>
<li>서버 측 회로는 브라우저 사용과 동일한 외부 URL을 통해 라이브 일러스트 허브에 연결하므로, Live Logs의 자체 공개 주소를 작업에 도달해야 합니다.</li>
</ul>
<p><code>UsePathBase()</code> (또는 프록시는 요청 경로베이스를 설정)로 전체 애플리케이션이 다시 기반하면 <code>DashboardPath</code>는 경로베이스와 관계가 있으며, 기본 <code>/quartz</code>은 접두사 아래에서 작동합니다. 최소 호스팅 (<code>WebApplication</code>), <code>app.UsePathBase(...)</code> 이후 <code>app.UseRouting()</code>를 호출; 그렇지 않으면 임산부 라우팅 단계는 비강한 경로와 모든 대시보드 경로가 404을 반환합니다.</p>
<pre data-lang="csharp"><code>app.UsePathBase("/my-api");
app.UseRouting();</code></pre>
<blockquote class="warn">
<p>기존의 사용자 정의 경로 배포를 업그레이드하는 것은 이전 버전의 Blazor 회로가 사이트 루트에 머물렀습니다. 사용자 정의 <code>DashboardPath</code>로 이제 <code>{DashboardPath}/_blazor</code>에 연결됩니다. <code>WebSocket</code> 고급 위치와 같은 <code>/_blazor</code>에 따른 역 프록시 규칙을 업데이트하십시오.</p>
</blockquote>
<blockquote class="warn">
<p>사용자 정의 <code>DashboardPath</code>을 경고 기존 Blazor 애플리케이션에 <code>MapQuartzDashboard(blazor)</code>로 지원되지 않습니다. 페이지 경로는 <code>/quartz</code>에서 설정되며, 시작은 사용자 정의 경로가 구성되는 경우 설명 예외로 실패합니다.</p>
</blockquote>
<h2 id="enabling-history-plugin">Enabling 역사 플러그인</h2>
<p>실행 역사와 그것을 사용하는 조회를 포위하려면, <code>QuartzOptions</code>의 Quartz 역사 플러그인을 활성화:</p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt;
{
    options["quartz.plugin.jobHistory.type"] = "Quartz.Plugin.History.LoggingJobHistoryPlugin, Quartz.Plugins";
    options["quartz.plugin.triggerHistory.type"] = "Quartz.Plugin.History.LoggingTriggerHistoryPlugin, Quartz.Plugins";
});</code></pre>
<h2 id="production-hardening">생산 경화</h2>
<h3 id="policy-and-role-based-authorization">정책과 역할 기반 권한 설명</h3>
<p>대시보드 액세스에 대한 명시적 정책을 사용합니다:</p>
<pre data-lang="csharp"><code>services.AddAuthorization(options =&gt;
{
    options.AddPolicy("QuartzDashboardOps", policy =&gt;
    {
        policy.RequireAuthenticatedUser();
        policy.RequireRole("Operations", "SchedulerAdmin");
    });
});

services.AddQuartzDashboard(options =&gt;
{
    options.AuthorizationPolicy = "QuartzDashboardOps";
});</code></pre>
<pre data-lang="csharp"><code>app.UseEndpoints(endpoints =&gt;
{
    endpoints.MapQuartzDashboard();
});</code></pre>
<p><code>AuthorizationPolicy</code> 세트로, 정책은 대쉬보드 페이지, SignalR 허브, Blazor 회로 (<code>/_blazor</code>) 및 대쉬보드 정적 자산 엔드포인트에 적용됩니다. 전체 대시보드는 실패 닫힌 <code>FallbackPolicy</code> 아래를 포함하여 지속적으로 문질러집니다.</p>
<p>정책없이 대시보드는 자체의 권한이 없습니다.</p>
<ul>
<li>정적 자산 엔드포인트 (<code>_content/Quartz.Dashboard/*</code>) 및 블로저 회로 (<code>/_blazor</code>)는 익명 액세스를 허용하므로 실패 닫힌 <code>FallbackPolicy</code> 아래 작업을 계속합니다. 그들은 공개 패키지 내용입니다.</li>
<li>대쉬보드 페이지와 SignalR 허브에는 권한이 없습니다. 메타데이터, 그래서 호스트의 정책은 그에 따라 달라집니다. <code>/quartz</code>에 대한 무해한 요청이 아닌 <code>FallbackPolicy</code>이 로그인을 하게 되고, 인증된 사용자들은 전체 대시보드를 얻게 됩니다. 대시보드를 unauthenticated 사용자에게 열려면 대시보드 경로에 실패 닫힌 <code>FallbackPolicy</code>을 시행하거나 <code>AuthorizationPolicy</code>를 만족시키십시오.</li>
</ul>
<blockquote class="warn">
<p>호스트 <code>app.MapStaticAssets()</code>(.NET 9/10 기본값)에서 제공되는 <code>MapStaticAssets()</code> 자산을 가진 실패 닫힌 <code>FallbackPolicy</code> 및 프레임워크 스크립트 <code>_framework/blazor.web.js</code>는 호스트/프레임웍 소유의 엔드포인트에서 Quartz이 아닐 수 없습니다. 실패로 <code>FallbackPolicy</code>은 대쉬보드 구성이 없는 사용자에게 차단합니다. 인증 전에 도달 할 수 있도록 (예를 들어 로그인 페이지를 스타일), <code>app.MapStaticAssets().AllowAnonymous();</code> 사용; 정적 웹 자산은 공개 콘텐츠입니다. 고전적인 <code>app.UseStaticFiles()</code> 미들웨어는 허가 전에 실행되며 <code>FallbackPolicy</code>에 적용되지 않습니다. 관련 <code>RequiresAspNetWebAssets</code> 설정을 위한 API 전용 프로젝트를 참조하십시오. <a href="#/quartz-3.x/packages/dashboard#api-only-projects-no-razor-files">↗ API 전용 프로젝트 (No .razor 파일)</a></p>
<p>사용자 정의 <code>DashboardPath</code>이 대시보드 자체에 적용되지 않습니다. 프레임워크 스크립트 및 정적 자산은 대시보드의 권한 메타데이터를 수행하는 대시보드 소유 엔드포인트로 대시보드 경로 아래에서 제공됩니다.</p>
</blockquote>
<h3 id="api-key-or-custom-authorization-checks">API 키 또는 사용자 정의 권한 확인</h3>
<p>Prefer ASP.NET Core policy/handler 기반 권한 부여, 그래서 대쉬보드 UI와 허브는 지속적으로 시행됩니다.</p>
<h3 id="deployment-guidance-for-multi-scheduler-and-clustered-setups">멀티스케일러 및 클러스터 설정에 대한 배포 안내</h3>
<ul>
<li>클러스터링 ADO.NET 작업 저장소: 대쉬보드 작업은 스케줄러 작업이며 클러스터에 영향을 줄 수 있습니다. 신뢰할 수 있는 작업자가 역할에 대한 액세스를 제한합니다.</li>
<li>한 호스트의 많은 현지 스케줄러: 스케줄러 선택기는 여러 등록 스케줄러를 지원합니다. 명확한 스케줄러 이름과 환경 별 그룹을 사용하십시오.</li>
<li>역 프록시 및 Blazor 서버: <code>WebSocket</code>/SignalR 전달을 가능하게 하고, 호스팅 스택이 필요한 경우 끈적한 세션을 제공합니다. 블로저 회로는 <code>/_blazor</code> (또는 <code>{DashboardPath}/_blazor</code>는 사용자 정의 <code>DashboardPath</code>)에 연결합니다.</li>
<li>Split 연산자 경험: 관찰자에 대한 read-only 대쉬보드 (<code>ReadOnly = true</code>)를 실행하고 연산자에 대한 별도의 쓰기 지원.</li>
<li>Operational 유지: 대시보드 역사는 플러그인에서 제공되며 운영됩니다. 장기 분석의 경우 플러그인을 외부 유지 또는 보고로 구성합니다.</li>
</ul>
<h2 id="features">기능</h2>
<ul>
<li>Scheduler 개요 및 요약 카드</li>
<li>검색 및 질의로 나열 및 트리거</li>
<li>작업 세부 사항과 트리거 세부 페이지</li>
<li>현재 작업 보기를 실행하는 설명입니다.</li>
<li>일정 활동에 대한 라이브 이벤트/로그 스트림</li>
<li>일시 중지, 재시작, 트리거-현재, 그리고 unschedule/delete 행동 (읽기 전용 모드에없는 경우)</li>
<li>트리거 세부 사항 cron reschedule 및 작업 세부 사항 트리거-overrides 작업</li>
<li>달력 생성/장소 (cron 캘린더), 세부 사항 및 삭제</li>
<li>멀티스케일러 선택</li>
<li>대시보드 옵션을 통해 읽기 전용 모드 지원</li>
</ul>
<h2 id="current-limitations">현재 제한</h2>
<ul>
<li>실시간 polling/streaming, lossless event storage.</li>
<li>과거 분석에 대한 persistence UI가 없습니다. 플러그인 백업된 역사는 조작적이고 로그 지향적입니다.</li>
<li>관리 기능은 목적에 한정됩니다: 유형 편집기 덮개 cron 달력/아쇠 및 가동 과다리.</li>
<li>UX는 Quartz API 및 스케줄러 작업을 대상으로 워크플로 또는 비즈니스 프로세스 시각화가 아닙니다.</li>
</ul>
<h2 id="integrating-with-an-existing-blazor-server-app">기존 Blazor Server 앱과 통합</h2>
<p>호스트가 이미 Blazor Server(<code>MapRazorComponents&lt;App&gt;().AddInteractiveServerRenderMode()</code>)를 사용한다면, 기존 <code>RazorComponentsEndpointConventionBuilder</code>를 사용하는 <code>MapQuartzDashboard</code> 과부하를 사용합니다. 그것은 두 번째 <code>/_blazor</code> SignalR 엔드 포인트를 등록하는 것을 방지, 이는 충돌을 유발할 것이다.</p>
<pre data-lang="csharp"><code>services.AddRazorComponents().AddInteractiveServerComponents();
services.AddQuartzDashboard();</code></pre>
<p><code>AddQuartzDashboard</code>은 애플리케이션이없는 경우에만 Blazor Server를 등록하므로 응용 회로 옵션, <code>AddHubOptions</code> 설정 및 <code>WebSocketOptions.KeepAliveInterval</code> 스탠드, 두 개의 호출 중 먼저 제공됩니다.</p>
<pre data-lang="csharp"><code>app.UseRouting();
app.UseAntiforgery();

var blazor = app.MapRazorComponents&lt;App&gt;()
    .AddInteractiveServerRenderMode();

app.MapQuartzDashboard(blazor);</code></pre>
<p><code>&lt;Router&gt;</code>의 <code>AdditionalAssemblies</code>에 대시보드 어셈블리를 <code>Routes.razor</code>에 추가하므로 호스트의 대화형 라우터는 대시보드 페이지를 해결합니다.</p>
<pre data-lang="razor"><code>&lt;Router AppAssembly="typeof(App).Assembly"
        AdditionalAssemblies="new[] { typeof(Quartz.Dashboard.Components.QuartzDashboardApp).Assembly }"&gt;
    ...
&lt;/Router&gt;</code></pre>
<p>이 없으면, 대쉬보드는 서버 측을 첫번째 요청에 렌더링하지만, 한 번의 회로가 라우터가 <code>/quartz</code> 경로와 일치 할 수 없습니다. 대쉬보드가 간단히 깜박이고 애플리케이션의 잘못된 페이지로 대체됩니다.</p>
<p>대쉬보드 페이지, 레이아웃, CSS 및 <code>JavaScript</code> 인터팝은 <code>AddAdditionalAssemblies</code>을 통해 호스트의 Blazor 엔드포인트 라우팅에 등록됩니다. <code>App.razor</code>는 <code>&lt;link&gt;</code> 또는 <code>&lt;script&gt;</code> 태그가 필요하지 않습니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>는 <code>MapRazorComponents</code>를 따라 매개변수없는 <code>MapQuartzDashboard()</code>을 호출하지 않습니다. 그것은 두 <code>/_blazor</code> 엔드 포인트를 등록하고 대쉬보드의 대화 형 페이지가 실패합니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 대시보드 페이지는 렌더링 모드를 선언하지 않기 때문에 호스트는 글로벌 대화형 서버 렌더링을 사용해야 합니다(예: <code>&lt;Routes @rendermode="InteractiveServer" /&gt;</code> in <code>App.razor</code>). 페이지/component 상호 작용으로 페이지 렌더링을 정적 SSR으로 렌더링하고 작업이 작동하지 않습니다.</p>
</blockquote>
<h2 id="api-only-projects-no-razor-files">API 전용 프로젝트 (No .razor 파일)</h2>
<p>호스트 프로젝트가 자체의 <code>.razor</code> 파일이 없다면 (예 : 순수 API 프로젝트 호스팅 Quartz) .NET 10 이상에서 실행하고 프로젝트 파일에 이것을 추가하십시오.</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;RequiresAspNetWebAssets&gt;true&lt;/RequiresAspNetWebAssets&gt;
&lt;/PropertyGroup&gt;</code></pre>
<p>.NET SDK는 앱의 정적 웹 자산에서 Blazor Framework 스크립트 (<code>_framework/blazor.web.js</code>, <code>blazor.server.js</code>)를 포함합니다. <code>/_framework/blazor.web.js</code>가 HTTP 404를 반환하지 않고: .NET 10이 파일이 정적 웹 자산으로 제공되므로 ASP.NET Core 어셈블리에 더 이상 내장되지 않습니다.</p>
<p>또한 요청 파이프라인에 정적 파일이 활성화:</p>
<pre data-lang="csharp"><code>app.UseRouting();
app.UseAntiforgery();
app.UseStaticFiles();</code></pre>
<p>.NET 8 및 .NET 9에서 프레임워크 스크립트는 엔드포인트 라우팅을 통해 제공되며 추가 구성이 필요하지 않습니다.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Dashboard">Quartz.Dashboard</a> is a Blazor-based dashboard for Quartz.NET. It runs inside your ASP.NET Core app and accesses the scheduler in-process.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Quartz Dashboard is currently a work in progress.
The dashboard API surface may change between releases.
Supported target frameworks are .NET 8 and newer.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 
Quartz 3.16 or later required.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Dashboard</code></pre>
<h2 id="basic-setup">Basic setup</h2>
<p>Configure Quartz and add the dashboard services:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // configure jobs and triggers
});

services.AddQuartzDashboard();
services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>Map endpoints:</p>
<pre data-lang="csharp"><code>app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();

app.UseEndpoints(endpoints =&gt;
{
    endpoints.MapQuartzDashboard();
});</code></pre>
<p>The dashboard UI is at <code>/quartz</code> by default.</p>
<h2 id="hosting-under-a-custom-path">Hosting under a custom path</h2>
<blockquote>
<p><strong>TIP</strong> 
The self-contained custom path below requires a Quartz.Dashboard release <strong>newer than 3.18.2</strong> (#3134). On 3.18.2 and earlier only the dashboard pages, links and hub use the custom path; the Blazor framework script, the circuit and the static assets stay at the application root, so a prefix-forwarding reverse proxy needs <code>UsePathBase</code> (or equivalent) instead.</p>
</blockquote>
<p>When the dashboard hosts its own Blazor root (the parameterless <code>MapQuartzDashboard()</code> overload), set a custom base path:</p>
<pre data-lang="csharp"><code>services.AddQuartzDashboard(options =&gt;
{
    options.DashboardPath = "/my-api/quartz";
});</code></pre>
<p>Everything is then served under <code>DashboardPath</code>: the pages, navigation links and SignalR hub, the interactive circuit (<code>{DashboardPath}/_blazor</code>), the framework script (<code>{DashboardPath}/_framework/blazor.web.js</code>) and the dashboard static assets (<code>{DashboardPath}/_content/Quartz.Dashboard/*</code>). The dashboard shell emits a <code>&lt;base href&gt;</code> rooted at the dashboard.</p>
<p>This works behind a reverse proxy that forwards only a path prefix, without setting a path base:</p>
<ul>
<li>Set <code>DashboardPath</code> to the externally visible path, for example <code>/my-api/quartz</code> when the proxy forwards <code>/my-api/*</code> verbatim.</li>
<li>Forward WebSocket connections for <code>{DashboardPath}/_blazor</code> <strong>and</strong> <code>{DashboardPath}/hub</code> (the live-views hub).</li>
<li>The server-side circuit connects to the live-events hub through the same external URL the browser uses, so the application must reach its own public address for the Live Logs view to work.</li>
</ul>
<p>If instead the whole application is rebased with <code>UsePathBase()</code> (or the proxy sets the request path base), <code>DashboardPath</code> is relative to the path base, and the default <code>/quartz</code> works as-is under the prefix. With minimal hosting (<code>WebApplication</code>), call <code>app.UseRouting()</code> explicitly <strong>after</strong> <code>app.UsePathBase(...)</code>; otherwise the implicit routing step matches the un-stripped path and every dashboard route returns 404:</p>
<pre data-lang="csharp"><code>app.UsePathBase("/my-api");
app.UseRouting();</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Upgrading existing custom-path deployments
In earlier releases the Blazor circuit stayed at the site root; with a custom <code>DashboardPath</code> it now connects at <code>{DashboardPath}/_blazor</code>. Update reverse-proxy rules scoped to <code>/_blazor</code>, such as a WebSocket-upgrade location.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong> 
A custom <code>DashboardPath</code> is <strong>not</strong> supported with <code>MapQuartzDashboard(blazor)</code> in an existing Blazor application. The page routes are fixed at <code>/quartz</code> in that mode, and startup fails with a descriptive exception if a custom path is configured.</p>
</blockquote>
<h2 id="enabling-history-plugin">Enabling history plugin</h2>
<p>To populate execution history and the views that use it, enable the Quartz history plugins in <code>QuartzOptions</code>:</p>
<pre data-lang="csharp"><code>services.Configure&lt;QuartzOptions&gt;(options =&gt;
{
    options["quartz.plugin.jobHistory.type"] = "Quartz.Plugin.History.LoggingJobHistoryPlugin, Quartz.Plugins";
    options["quartz.plugin.triggerHistory.type"] = "Quartz.Plugin.History.LoggingTriggerHistoryPlugin, Quartz.Plugins";
});</code></pre>
<h2 id="production-hardening">Production hardening</h2>
<h3 id="policy-and-role-based-authorization">Policy and role-based authorization</h3>
<p>Use an explicit policy for dashboard access:</p>
<pre data-lang="csharp"><code>services.AddAuthorization(options =&gt;
{
    options.AddPolicy("QuartzDashboardOps", policy =&gt;
    {
        policy.RequireAuthenticatedUser();
        policy.RequireRole("Operations", "SchedulerAdmin");
    });
});

services.AddQuartzDashboard(options =&gt;
{
    options.AuthorizationPolicy = "QuartzDashboardOps";
});</code></pre>
<pre data-lang="csharp"><code>app.UseEndpoints(endpoints =&gt;
{
    endpoints.MapQuartzDashboard();
});</code></pre>
<p>With <code>AuthorizationPolicy</code> set, the policy applies to the dashboard pages, the SignalR hub, the Blazor circuit (<code>/_blazor</code>) and the dashboard static asset endpoint. The whole dashboard is gated consistently, including under a fail-closed <code>FallbackPolicy</code>.</p>
<p>Without a policy, the dashboard adds no authorization of its own:</p>
<ul>
<li>The static asset endpoint (<code>_content/Quartz.Dashboard/*</code>) and the Blazor circuit (<code>/_blazor</code>) allow anonymous access, so they keep working under a fail-closed <code>FallbackPolicy</code>. They are public package content.</li>
<li>The dashboard <strong>pages</strong> and the <strong>SignalR hub</strong> have no authorization metadata, so your host's policies govern them. Under a fail-closed <code>FallbackPolicy</code>, an unauthenticated request to <code>/quartz</code> is redirected to login, and authenticated users get the full dashboard. To open the dashboard to unauthenticated users, do not enforce a fail-closed <code>FallbackPolicy</code> over the dashboard paths, or set an <code>AuthorizationPolicy</code> they satisfy.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Fail-closed <code>FallbackPolicy</code> with <code>MapStaticAssets()</code>
Assets served by the host's <code>app.MapStaticAssets()</code> (the .NET 9/10 default) and the framework script <code>_framework/blazor.web.js</code> come from <strong>host/framework-owned endpoints</strong> that Quartz cannot annotate. A fail-closed <code>FallbackPolicy</code> blocks them for unauthenticated users whatever the dashboard configuration. To make them reachable before authentication (for example to style the login page), use <code>app.MapStaticAssets().AllowAnonymous();</code>; static web assets are public content. The classic <code>app.UseStaticFiles()</code> middleware runs before authorization and is not subject to the <code>FallbackPolicy</code>. See <a href="#/quartz-3.x/packages/dashboard#api-only-projects-no-razor-files">API-only projects</a> for the related <code>RequiresAspNetWebAssets</code> setting.</p>
<p>With a custom <code>DashboardPath</code> this does not apply to the dashboard itself: the framework script and static assets are then served under the dashboard path by dashboard-owned endpoints that carry the dashboard's authorization metadata.</p>
</blockquote>
<h3 id="api-key-or-custom-authorization-checks">API key or custom authorization checks</h3>
<p>Prefer ASP.NET Core policy/handler-based authorization, so the dashboard UI and hub are enforced consistently.</p>
<h3 id="deployment-guidance-for-multi-scheduler-and-clustered-setups">Deployment guidance for multi-scheduler and clustered setups</h3>
<ul>
<li><strong>Clustered ADO.NET job stores:</strong> dashboard actions are scheduler operations and can affect the cluster. Restrict write access to trusted operator roles.</li>
<li><strong>Many local schedulers in one host:</strong> the scheduler selector supports multiple registered schedulers. Use clear scheduler names and environment-specific grouping.</li>
<li><strong>Reverse proxy and Blazor Server:</strong> enable WebSocket/SignalR forwarding, and sticky sessions where your hosting stack requires them. The Blazor circuit connects to <code>/_blazor</code> (or <code>{DashboardPath}/_blazor</code> with a custom <code>DashboardPath</code>).</li>
<li><strong>Split operator experiences:</strong> run a read-only dashboard (<code>ReadOnly = true</code>) for observers and a separate write-enabled one for operators.</li>
<li><strong>Operational retention:</strong> dashboard history comes from the plugins and is operational. For long-term analytics, configure the plugins plus external retention or reporting.</li>
</ul>
<h2 id="features">Features</h2>
<ul>
<li>Scheduler overview and summary cards</li>
<li>Jobs and triggers listing with search and pagination</li>
<li>Job details and trigger details pages</li>
<li>Currently executing jobs view</li>
<li>Live event/log stream for scheduler activity</li>
<li>Pause, resume, trigger-now, and unschedule/delete actions (when not in read-only mode)</li>
<li>Trigger detail cron reschedule and job detail trigger-with-overrides actions</li>
<li>Calendar create/replace (cron calendar), details, and delete actions</li>
<li>Multi-scheduler selection</li>
<li>Read-only mode support via dashboard options</li>
</ul>
<h2 id="current-limitations">Current limitations</h2>
<ul>
<li>Live views are near-real-time polling/streaming, not lossless event storage.</li>
<li>No persistence UI for historical analytics; plugin-backed history is operational and log-oriented.</li>
<li>Management features are limited on purpose: typed editors cover cron calendars/triggers and operational overrides.</li>
<li>The UX targets Quartz APIs and scheduler operations, not workflow or business process visualization.</li>
</ul>
<h2 id="integrating-with-an-existing-blazor-server-app">Integrating with an existing Blazor Server app</h2>
<p>If your host already uses Blazor Server (it calls <code>MapRazorComponents&lt;App&gt;().AddInteractiveServerRenderMode()</code>), use the <code>MapQuartzDashboard</code> overload that takes the existing <code>RazorComponentsEndpointConventionBuilder</code>. It avoids registering a second <code>/_blazor</code> SignalR endpoint, which would cause routing conflicts.</p>
<pre data-lang="csharp"><code>services.AddRazorComponents().AddInteractiveServerComponents();
services.AddQuartzDashboard();</code></pre>
<p><code>AddQuartzDashboard</code> registers Blazor Server only if the application has not, so the application's circuit options, its <code>AddHubOptions</code> settings and its <code>WebSocketOptions.KeepAliveInterval</code> stand, whichever of the two calls comes first.</p>
<pre data-lang="csharp"><code>app.UseRouting();
app.UseAntiforgery();

var blazor = app.MapRazorComponents&lt;App&gt;()
    .AddInteractiveServerRenderMode();

app.MapQuartzDashboard(blazor);</code></pre>
<p>Add the dashboard assembly to the <code>AdditionalAssemblies</code> of the <code>&lt;Router&gt;</code> in your <code>Routes.razor</code>, so the host's interactive router resolves the dashboard pages:</p>
<pre data-lang="razor"><code>&lt;Router AppAssembly="typeof(App).Assembly"
        AdditionalAssemblies="new[] { typeof(Quartz.Dashboard.Components.QuartzDashboardApp).Assembly }"&gt;
    ...
&lt;/Router&gt;</code></pre>
<p>Without it, the dashboard renders server-side on the first request, but once the circuit starts the router cannot match the <code>/quartz</code> routes: the dashboard flashes briefly and is replaced by the application's not-found page.</p>
<p>The dashboard pages, layout, CSS and JavaScript interop are registered into the host's Blazor endpoint routing via <code>AddAdditionalAssemblies</code>. <code>App.razor</code> needs no extra <code>&lt;link&gt;</code> or <code>&lt;script&gt;</code> tags.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Do <strong>not</strong> call the parameterless <code>MapQuartzDashboard()</code> alongside your own <code>MapRazorComponents</code>. It registers two <code>/_blazor</code> endpoints, and the dashboard's interactive pages fail.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 
The dashboard pages declare no render mode, so the host must use global interactive server rendering (for example <code>&lt;Routes @rendermode="InteractiveServer" /&gt;</code> in <code>App.razor</code>). With per-page/component interactivity the pages render as static SSR and their actions do not work.</p>
</blockquote>
<h2 id="api-only-projects-no-razor-files">API-only projects (no .razor files)</h2>
<p>If your host project has no <code>.razor</code> files of its own (e.g., a pure API project hosting Quartz) and runs on <strong>.NET 10 or later</strong>, add this to the project file:</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;RequiresAspNetWebAssets&gt;true&lt;/RequiresAspNetWebAssets&gt;
&lt;/PropertyGroup&gt;</code></pre>
<p>It makes the .NET SDK include the Blazor framework scripts (<code>_framework/blazor.web.js</code>, <code>blazor.server.js</code>) in the app's static web assets. Without it, <code>/_framework/blazor.web.js</code> returns HTTP 404: since .NET 10 these files are served as static web assets, no longer embedded in the ASP.NET Core assemblies.</p>
<p>Also enable static files in the request pipeline:</p>
<pre data-lang="csharp"><code>app.UseRouting();
app.UseAntiforgery();
app.UseStaticFiles();</code></pre>
<p>On .NET 8 and .NET 9, the framework scripts are served via endpoint routing and need no extra configuration.</p>
`
})
