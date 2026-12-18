// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/dashboard-agent", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Dashboard.Agent">Quartz.Dashboard.Agent</a>는 다른 곳에서는 대쉬보드에 스케줄러를 넣습니다. <a href="#/quartz-4.x/packages/dashboard">대시보드</a>는 표시와 드라이브 — 모든 페이지, 모든 행동, 역사 및 라이브 이벤트 — 작업자에 inbound 포트 없음, 그것에 HTTP API 없음, 그리고 공유 데이터베이스.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Dashboard.Agent</code></pre>
<p>worker가 다이얼을 할 수 없을 때 HTTP 대상을 선택하십시오. NAT 또는 방화벽 뒤에는 포트가 열리지 않거나 대쉬보드가 신뢰 경계의 다른 측면에 있습니다. 대시보드가 데이터베이스의 자격, 또는 작업자가 in-memory 저장소에 실행할 때 저장 대상을 선택합니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">↗ HTTP를 통한 다른 프로세스의 스케줄러를 프론트링</a> <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></p>
<h2 id="setup">Setup</h2>
<p>대시보드는 <code>AcceptAgents</code>을 사용하여 에이전트를 허용하며, <code>{DashboardPath}/agents</code>의 에이전트 허브를 맵합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // The token every agent presents, as an Authorization: Bearer header. Keep it in a
    // secret store: whoever holds it can register a scheduler on this dashboard.
    agents.Tokens.Primary = builder.Configuration["Dashboard:AgentToken"];
}));</code></pre>
<p>노동자는 그것을 다이얼:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    q.UseDashboardAgent(agent =&gt;
    {
        // The dashboard's path followed by /agents: AcceptAgents maps the hub there.
        agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");

        // Sent as an Authorization: Bearer header on every connection, never in the URL.
        agent.Token = builder.Configuration["Dashboard:AgentToken"];

        // The first half of the scheduler's key on the dashboard: worker-1/QuartzScheduler.
        // Defaults to the machine name.
        agent.Target = "worker-1";

        // Which job types a request through this agent may name. Unset, every one is refused.
        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
    });
});

builder.AddQuartzHostedService();</code></pre>
<p>대시보드는 <code>worker-1/QuartzScheduler</code>로 스케줄러를 나열하여 <code>agent</code>를 통해 도달합니다. 대쉬보드 측은 — 토큰, 회전, 가시성, 허브의 권한 부여 — <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">다른 기계에 스케줄러를 프론트링하는 것</a>입니다.</p>
<h2 id="options">옵션</h2>
<p><code>UseDashboardAgent</code>는 <code>DashboardAgentOptions</code>를 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>Endpoint</code></td>
<td>*필수</td>
<td>대쉬보드의 에이전트 허브: <code>/agents</code>에 의해 그 경로</td>
</tr>
<tr>
<td><code>Token</code></td>
<td>—</td>
<td>Bearer 토큰은 대쉬보드를 허용합니다. <code>AccessTokenProvider</code>이 설정되지 않는 한 필수</td>
</tr>
<tr>
<td><code>AccessTokenProvider</code></td>
<td>—</td>
<td><code>Func&lt;CancellationToken, ValueTask&lt;string?&gt;&gt;</code>: 호스트의 자신의 자격 증명, 각 연결 전에 물었다</td>
</tr>
<tr>
<td><code>Target</code></td>
<td>기계 이름</td>
<td>대시보드의 스케줄러의 첫 반. <code>/</code> 또는 <code>+</code> 없음</td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td>뭔가를 변경하는 모든 작업을 재사용</td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td><code>null</code> : 모든 유형의 거부</td>
<td>어떤 작업 유형 요청이 이름을 수 있습니다; 어떤 대리인이 받아들이는지 <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">↗ 에이전트가 수락하는 것</a></td>
</tr>
<tr>
<td><code>IsOperationAllowed</code></td>
<td><code>null</code> : 모든 작동</td>
<td>에이전트가 경로를 통해 받아 들일 수 있는 어떤 작업 (<code>Shutdown</code>, <code>PauseJob</code>, <code>ScheduleJob</code>, ...)</td>
</tr>
<tr>
<td><code>MaxAccess</code></td>
<td><code>Administer</code></td>
<td>대시보드는 연산자 역할로 할 수 있습니다: <code>View</code>, <code>Operate</code> 또는 <code>Administer</code> (4.8)</td>
</tr>
<tr>
<td><code>HeartbeatInterval</code></td>
<td>15 s</td>
<td>에이전트가 살아있는 것은 얼마나 자주 말한다; 대쉬보드의 자신의 간격은 등록에 그것을 대체</td>
</tr>
<tr>
<td><code>MaxConcurrentOperations</code></td>
<td>4</td>
<td>대쉬보드 요청이 한 번에 실행되는 방법; 나머지 큐</td>
</tr>
<tr>
<td><code>MaxPageSize</code></td>
<td>1000</td>
<td>가장 항목 하나 목록 반환; <code>0</code> 제한 없음</td>
</tr>
<tr>
<td><code>ConfigureConnection</code></td>
<td>—</td>
<td>SignalR 클라이언트의 <code>HttpConnectionOptions</code> : 프록시, 클라이언트 인증서, 수송</td>
</tr>
</tbody></table>
<p>스케줄러 시작에 유효성 검사: <code>Endpoint</code> 절대, 토큰 또는 공급자, <code>HeartbeatInterval</code> 긍정적인, <code>MaxConcurrentOperations</code> 적어도 하나, <code>MaxPageSize</code> 부정적인, <code>Target</code> <code>/</code> 또는 <code>+</code>, <code>MaxAccess</code> 세 가지 수준 중 하나.</p>
<p><code>UseDashboardAgent</code>은 <code>AddQuartzExecutionHistory()</code>를 호출하므로 에이전트 레코드가 메모리에 ran이 무엇인지, HTTP API를 제공하는 작업자로서. 대쉬보드의 역사 페이지는 연결을 통해 읽습니다.</p>
<h3 id="from-configuration">구성에서</h3>
<p>4.8에서, 두 하중 초과는 컨테이너의 <code>IConfiguration</code>에서 <code>Quartz:DashboardAgent</code>을 읽습니다. 콜백이 없는 하중 초과는 다른 것을 읽습니다:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // Endpoint, Token and Target come from Quartz:DashboardAgent - an Aspire AppHost's
    // WithReference(dashboard) sets them as Quartz__DashboardAgent__* environment variables.
    q.UseDashboardAgent();
});

builder.AddQuartzHostedService();</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "DashboardAgent": {
      "Endpoint": "https://ops.example.com/quartz/agents",
      "Token": "…",
      "Target": "worker-1"
    }
  }
}</code></pre>
<ul>
<li>키: <code>Endpoint</code>, <code>Token</code>, <code>Target</code>, <code>ReadOnly</code>, <code>MaxAccess</code>, <code>HeartbeatInterval</code>, <code>MaxConcurrentOperations</code>, <code>MaxPageSize</code>. 위임 (<code>IsJobTypeAllowed</code>, <code>IsOperationAllowed</code>, <code>AccessTokenProvider</code>, <code>ConfigureConnection</code>) 코드만.</li>
<li>지정된 스케줄러는 <code>Quartz:Schedulers:{name}:DashboardAgent</code>을 읽을 때 존재하고 <code>Quartz:DashboardAgent</code>를 그렇지 않으면 읽습니다.</li>
<li>코드 승리. 콜백 과부하는 섹션을 먼저 적용, 다음 콜백:</li>
</ul>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // Configuration is read first; what the callback sets wins. The delegates have no
    // spelling in a settings file, so they are written here.
    q.UseDashboardAgent(agent =&gt;
        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal));
});</code></pre>
<p>Aspire <code>AppHost</code>는 <code>WithReference(dashboard)</code>과 함께 이 키를 쓰며, <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>을 참조하십시오.</p>
<h3 id="authenticating-with-the-host-s-credential">호스트의 자격 증명</h3>
<p>토큰은 공유 비밀입니다. 호스트가 기계 자체를 정복하는 경우, OIDC 클라이언트 자격 증명 - 에이전트가 공급자를 손에 들고 그 존재를 수용하는 정책에 허브를 붙입니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UseDashboardAgent(agent =&gt;
    {
        agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");

        // The host's own credential instead of a shared secret: asked before every connection,
        // so an expiring token is renewed. The dashboard holds the hub to a policy that
        // accepts it: AcceptAgents(a =&gt; a.AuthorizationPolicy = "agents").
        agent.AccessTokenProvider = cancellationToken =&gt;
            credential.GetAccessToken("api://quartz-dashboard/.default", cancellationToken);

        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
    });
});</code></pre>
<p>자격 증명 여행은 <code>Authorization: Bearer</code> 헤더로 모든 연결에 절대 URL에.</p>
<h3 id="the-connection">연결</h3>
<pre data-lang="csharp"><code>q.UseDashboardAgent(agent =&gt;
{
    agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");
    agent.Token = "…";
    agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);

    // The connection is the SignalR client's: a proxy, a client certificate, the transports.
    agent.ConfigureConnection = connection =&gt;
    {
        connection.Proxy = new WebProxy("http://proxy.internal:3128");
        connection.ClientCertificates = [X509CertificateLoader.LoadPkcs12FromFile("worker-1.pfx", password: null)];
    };
});</code></pre>
<h2 id="what-the-agent-accepts">에이전트가 수락하는 것</h2>
<p>에이전트는 디자인에 의해 신뢰 경계를 교차합니다. 아래 좁은 것은 노동자의 과정에서 결정되며, 대쉬보드가 더 넓어질 수 없습니다. 대쉬보드의 자체 <code>ReadOnly</code>는 버튼과 바인딩을 숨깁니다.</p>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>Refuses</th>
<th>Unset</th>
</tr>
</thead>
<tbody><tr>
<td><code>IsJobTypeAllowed</code></td>
<td>이름에 의해 작업을 저장하는 predicate 거부: add-job, Schedule-jobs 와 작업, Schedule-job</td>
<td><strong>모든 작업 유형</strong></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td>뭔가를 변경하는 모든 작업</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>IsOperationAllowed</code></td>
<td>모든 작업은 경로 이름을 predicate 거부</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>MaxAccess</code></td>
<td><code>Operate</code>은 작업자의 역할이 위와 같이 각 작업에 따라 추가, 스케줄링, 재조정, 편집 및 삭제, 실행 제한, 정리, 종료 및 작업 데이터로 트리거를 거부합니다. <code>View</code>는 모든 변경을 거부합니다. <a href="#/quartz-4.x/packages/http-api#operator-roles">↗ 연산자 역할</a></td>
<td>아무것도 설명합니다 (<code>Administer</code>).</td>
</tr>
</tbody></table>
<ul>
<li>순서 <code>IsOperationAllowed</code>, <code>MaxAccess</code>, <code>ReadOnly</code>, 스케줄러가 보고되기 전에 검사됩니다. <code>IsJobTypeAllowed</code>는 작업 유형 이름이 작업이되는 곳을 검사합니다.</li>
<li><code>MaxAccess = Operate</code>은 작업자 실행을 유지할 수 있는 대시보드입니다 - 시작, 대기, 일시 중지, 이력서, 작업 데이터없이 트리거, 중단, 백필 - 그리고 그것이 보유하는 것을 변경할 수 없습니다. 비가없는 작업 데이터 맵을 가진 일을 Triggering <code>Administer</code> : 저장 <code>NativeJob</code>는 작업 데이터 이름을 실행합니다.</li>
<li>등록은 <code>MaxAccess</code> (4.8)를 운반하고 대쉬보드는 에이전트가 거부 할 수 있도록 제어합니다. 스케줄러의 방문자 권리는 운영자 역할과이의 낮은 것입니다. 4.8 이상 에이전트는 <code>Administer</code>로 촬영. <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a></li>
<li>refusal는 <code>403</code> 문제 세부사항을 가진 입니다. 대쉬보드는 refusal로 보여줍니다. unset <code>IsJobTypeAllowed</code>의 refusal은 치료법으로 옵션을 지정하고 <code>MaxAccess</code>의 refusal 이름은 레벨입니다. 에이전트는 모든 refusal (<code>9304</code>)를 로그합니다.</li>
<li><code>IsJobTypeAllowed</code>이 아닌 다른 모든 작품 : 트리거, 포장, 재조정 및 일정을 이미 보유하고, 한 대의 트리거를 스케줄링.</li>
<li><code>GetExecution</code>을 거부하는 사전은 대쉬보드에서 캡처 로그를 유지하려면 <code>GetFireInstanceLog</code>를 거부합니다. 4.9에서 실행되는 동안 동일한 줄을 읽습니다. 그 이름에 의해 운영을 허용하는 사전, 오히려 그들에 혼란, 이미 그것을 거부.</li>
<li>우선은 요청이 썼고, 먼저 해결하지 않는 한 일형의 이름을 참조합니다. 한 유형은 하나의 맞춤법이 있으므로 네임스페이스에 일치합니다. <code>name.StartsWith("Acme.Jobs.", StringComparison.Ordinal)</code>.</li>
<li>기본값은 <code>QuartzHttpApiOptions.IsJobTypeAllowed</code>의 반대이며, HTTP API가 애플리케이션의 자체 네트워크에 있기 때문에 에이전트가 아닙니다. <code>Quartz.Jobs</code>를 사용하여 probing 경로에, 어떤 <code>IJob</code> 이름을 지정할 수 있는 대쉬보드는 노동자에 실행할 수 있습니다.</li>
</ul>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UseDashboardAgent(agent =&gt;
    {
        agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");
        agent.Token = builder.Configuration["Dashboard:AgentToken"];

        // Every operation that changes something is 403; the dashboard shows the refusal.
        agent.ReadOnly = true;

        // Or keep writes and refuse by route name — the operation ids the HTTP API publishes.
        agent.IsOperationAllowed = operation =&gt; operation is not ("Shutdown" or "Clear" or "DeleteJobs");

        // Or by operator role: Operate keeps the worker running (pause, resume, trigger without
        // job data, interrupt) and refuses everything that changes what it holds.
        agent.MaxAccess = SchedulerAccess.Operate;

        // The job types the agent will store, matched on the name as the request wrote it.
        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
    });
});</code></pre>
<h2 id="how-it-runs">어떻게 실행하는지</h2>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>* 이름 *</td>
<td><code>Endpoint</code>에 한 아웃 바운드 SignalR 연결, 클라이언트 협상 (<code>WebSockets</code> 먼저). 스케줄러가 시작되면 닫힌 상태로 유지</td>
</tr>
<tr>
<td>이름 *</td>
<td>에이전트는 목표, 스케줄러 이름, 인스턴스 ID, Quartz 버전, 작업이 역할을 하고 <code>MaxAccess</code>을 등록합니다. 다른 인스턴스의 살아있는 대리인이 거부되는 대상; 대리인은 30 s를 retries. 동일한 인스턴스 재연결은 그 자체 항목을 계속합니다.</td>
</tr>
<tr>
<td>Heartbeat</td>
<td><code>HeartbeatInterval</code>은 대쉬보드가 등록에 설정된 바와 같이, 3개의 줄에 놓여진 대쉬보드는 <code>Unknown</code>로 스케줄러를 마지막에 들어올 때와 같이 나열합니다. 다음 심박수는 그것을 복원합니다.</td>
</tr>
<tr>
<td>클러스터 운영</td>
<td>각 페이지는 읽고 각 동작은 HTTP API의 상태와 몸에 응답된 연결 아래 하나의 요청입니다. 대쉬보드는 <code>OperationTimeout</code>(30 s)보다 더 오래 걸리는 것을 취소하고, 양면, 쿼싱 또는 실행에 따라 취소합니다. 노동자 당 4개의 요구는 그들의 회전을 기다릴지도 모릅니다; 1개는 한 번에 <code>503</code> 대답됩니다</td>
</tr>
<tr>
<td>페이지 크기 설명.</td>
<td>대시보드 <code>MaxMessageBytes</code> (4 MiB)보다 큰 답변은 <code>413</code> 에이전트에 의해 거부되며 <code>take</code>를 낮추는 페이지에 대해 알려줍니다. 연결은 최대 유지됩니다.</td>
</tr>
<tr>
<td>이벤트</td>
<td>라이브 로그 페이지가 스케줄러를 볼 때만 스트리밍; 백압 아래에 브로커 드롭이 떨어졌다, HTTP에 따라</td>
</tr>
<tr>
<td>Dashboard를 다운</td>
<td>시작, 1 s 후에 다시 다이얼, 30 s에 두드리고, 답변까지; 떨어졌다 연결은 0, 2, 10 이후, 30 s, 스케줄러가 실행 한 후 빨간색으로</td>
</tr>
<tr>
<td>Shutdown</td>
<td>에이전트는 Goodbye 말한다; 대시보드는 <code>Shutdown</code> 때까지 일정를 나열합니다 <code>ForgetAfter</code> (시간) 패스</td>
</tr>
</tbody></table>
<p>에이전트는 일정의 시작을 차단하거나 실패하지 않습니다 : 아래로는 기록 된 대쉬보드 (<code>9301</code>, 아웃시 한 번) 다시 다이얼.</p>
<h2 id="logging">로깅</h2>
<p>카테고리 <code>Quartz.Dashboard.Agent</code> 아래; 대쉬보드의 측면은 <code>9111</code>–<code>9117</code> <code>Quartz.Dashboard</code> 아래입니다.</p>
<table>
<thead>
<tr>
<th>Id</th>
<th>레벨</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td>9300</td>
<td>- 기타</td>
<td>대시보드에 등록되어 있습니다.</td>
</tr>
<tr>
<td>9301</td>
<td>(주)오토텍</td>
<td>대쉬보드가 할당되지 않습니다. 재시동.</td>
</tr>
<tr>
<td>9302</td>
<td>(주)오토텍</td>
<td>대시보드가 등록을 거부합니다.</td>
</tr>
<tr>
<td>9303</td>
<td>- 기타</td>
<td>대시보드가 연결 닫힙니다. 재연결</td>
</tr>
<tr>
<td>9304</td>
<td>(주)오토텍</td>
<td>작업이 거부되었습니다 : 읽기 전용, 작업 목록, <code>MaxAccess</code>, 작업 유형, 페이지 크기</td>
</tr>
<tr>
<td>9305</td>
<td>오류</td>
<td>동작이 실패한 것</td>
</tr>
</tbody></table>
<p>각은 <a href="#/quartz-4.x/log-events">로그 이벤트</a>에 있습니다.</p>
<h2 id="trust-model">Trust 모델</h2>
<ul>
<li><strong>대시보드는 다이얼을 하는 모든 에이전트에 의해 신뢰할 수 있습니다.</strong> 누가 대시보드를 실행할 수 있습니다 노동자 모든 작업 에이전트를 허용. 에이전트의 토큰 또는 자격은 역방향으로 에이전트에 대시보드를 인증합니다.</li>
<li>에이전트의 좁은 좁은 대쉬보드에 대해 파악하는 유일한 것: <code>ReadOnly</code>, <code>IsOperationAllowed</code>, <code>MaxAccess</code>, <code>IsJobTypeAllowed</code>. 대쉬보드의 운영자 역할은 방문자를 바인딩, 대쉬보드가 아닙니다. 에이전트는 대쉬보드가 보이지 않습니다.</li>
<li>토큰은 공유 비밀입니다. 비밀 저장소에 유지하고 대쉬보드의 두 슬롯을 통해 회전하고 대쉬보드 호스트를 함대의 신뢰 앵커로 취급합니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">↗ 다른 기계에 스케줄러를 프론트링하는 것</a></li>
<li>수송은 SignalR 클라이언트의입니다. TLS, 인증서 검증 및 프록시는 <code>ConfigureConnection</code> 세트가 무엇인지; 대리인은 그들 중 아무 것도 변경하지 않습니다.</li>
</ul>
<h2 id="trimming">트리밍</h2>
<p>패키지는 트림, AOT 및 단일 파일 분석기와 컴파일하고 경고를 기록합니다. 와이어의 작업 유형은 문자열입니다 스케줄러는 <code>AddJobType&lt;T&gt;()</code>에 등록 된 작업자에서 해결; <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">기능 스위치</a>를 참조하십시오. 4.5에서 <code>IsAotCompatible</code> : <code>Quartz.Trimming.Canary.Wire</code>는 트리밍과 기본 AOT을보고 모든 풀 요청에 기본 실행 가능한 것으로 출판하고 자체의 허브에 대해 실행합니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot">트리밍과 네이티브 AOT</a>를 참조하십시오.</p>
<h2 id="limitations">제약 사항</h2>
<ul>
<li><strong>1 대쉬보드 인스턴스.</strong> 에이전트는 호출된 인스턴스와 함께 등록하고 허브는 그 프로세스에 등록을 유지. Load Balancer 뒤에 확장된 대쉬보드는 각 에이전트를 하나의 인스턴스에서만 보여줍니다.</li>
<li><strong>스케줄러 목록은 에이전트의 소유입니다.</strong> 대쉬보드는 일정에 대한 에이전트를 요청합니다. 노동자의 컨테이너의 다른 스케줄러는 자체의 대상과 함께 자신의 대리인을 필요로합니다.</li>
<li>아무것도 재생되지 않습니다. 단선 중에 페이지가 열리면 라이브 로그의 간격을 볼 수 있습니다. 역사 페이지는 그것에 떨어졌다.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Dashboard.Agent">Quartz.Dashboard.Agent</a> puts a scheduler on a
<a href="#/quartz-4.x/packages/dashboard">dashboard</a> running somewhere else, over one outbound connection the scheduler opens itself. The
dashboard shows and drives it — every page, every action, the history and the live events — with no inbound port
on the worker, no HTTP API in it, and no shared database.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Dashboard.Agent</code></pre>
<p>Choose it over an <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">HTTP target</a> when the worker
cannot be dialled: it is behind NAT or a firewall, it runs where no port can be opened, or the dashboard is on the
other side of a trust boundary. Choose it over a <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">store-attached target</a>
when the dashboard must not hold the database credentials, or when the worker runs on the in-memory store.</p>
<h2 id="setup">Setup</h2>
<p>The dashboard accepts agents with <code>AcceptAgents</code>, which maps the agent hub at <code>{DashboardPath}/agents</code>:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzDashboard(options =&gt; options.AcceptAgents(agents =&gt;
{
    // The token every agent presents, as an Authorization: Bearer header. Keep it in a
    // secret store: whoever holds it can register a scheduler on this dashboard.
    agents.Tokens.Primary = builder.Configuration["Dashboard:AgentToken"];
}));</code></pre>
<p>The worker dials it:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    q.UseDashboardAgent(agent =&gt;
    {
        // The dashboard's path followed by /agents: AcceptAgents maps the hub there.
        agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");

        // Sent as an Authorization: Bearer header on every connection, never in the URL.
        agent.Token = builder.Configuration["Dashboard:AgentToken"];

        // The first half of the scheduler's key on the dashboard: worker-1/QuartzScheduler.
        // Defaults to the machine name.
        agent.Target = "worker-1";

        // Which job types a request through this agent may name. Unset, every one is refused.
        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
    });
});

builder.AddQuartzHostedService();</code></pre>
<p>The dashboard then lists the scheduler as <code>worker-1/QuartzScheduler</code>, reached through an <code>agent</code>. What the dashboard
side configures — tokens, rotation, liveness, the hub's authorization — is in
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">Fronting a scheduler on another machine</a>.</p>
<h2 id="options">Options</h2>
<p><code>UseDashboardAgent</code> takes a <code>DashboardAgentOptions</code>:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>Endpoint</code></td>
<td>required</td>
<td>The dashboard's agent hub: its path followed by <code>/agents</code></td>
</tr>
<tr>
<td><code>Token</code></td>
<td>—</td>
<td>The bearer token the dashboard accepts. Required unless <code>AccessTokenProvider</code> is set</td>
</tr>
<tr>
<td><code>AccessTokenProvider</code></td>
<td>—</td>
<td><code>Func&lt;CancellationToken, ValueTask&lt;string?&gt;&gt;</code>: the host's own credential, asked before every connection</td>
</tr>
<tr>
<td><code>Target</code></td>
<td>the machine name</td>
<td>The first half of the scheduler's key on the dashboard. No <code>/</code> or <code>+</code></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td>Refuse every operation that changes something</td>
</tr>
<tr>
<td><code>IsJobTypeAllowed</code></td>
<td><code>null</code>: every type refused</td>
<td>Which job types a request may name; see <a href="#/quartz-4.x/packages/dashboard-agent#what-the-agent-accepts">What the agent accepts</a></td>
</tr>
<tr>
<td><code>IsOperationAllowed</code></td>
<td><code>null</code>: every operation</td>
<td>Which operations the agent accepts, by route name (<code>Shutdown</code>, <code>PauseJob</code>, <code>ScheduleJob</code>, …)</td>
</tr>
<tr>
<td><code>MaxAccess</code></td>
<td><code>Administer</code></td>
<td>The most the dashboard may do, as an operator role: <code>View</code>, <code>Operate</code> or <code>Administer</code> (4.8)</td>
</tr>
<tr>
<td><code>HeartbeatInterval</code></td>
<td>15 s</td>
<td>How often the agent says it is alive; the dashboard's own interval replaces it at registration</td>
</tr>
<tr>
<td><code>MaxConcurrentOperations</code></td>
<td>4</td>
<td>How many of the dashboard's requests run at once; the rest queue</td>
</tr>
<tr>
<td><code>MaxPageSize</code></td>
<td>1000</td>
<td>The most items one listing returns; <code>0</code> for no limit</td>
</tr>
<tr>
<td><code>ConfigureConnection</code></td>
<td>—</td>
<td>The SignalR client's <code>HttpConnectionOptions</code>: a proxy, a client certificate, the transports</td>
</tr>
</tbody></table>
<p>Validated at scheduler start: <code>Endpoint</code> absolute, a token or a provider, <code>HeartbeatInterval</code> positive,
<code>MaxConcurrentOperations</code> at least one, <code>MaxPageSize</code> not negative, <code>Target</code> without <code>/</code> or <code>+</code>, <code>MaxAccess</code> one of
the three levels.</p>
<p><code>UseDashboardAgent</code> also calls <code>AddQuartzExecutionHistory()</code>, so a worker with an agent records what it ran in
memory, as a worker serving the HTTP API does. The dashboard's History page reads it through the connection.</p>
<h3 id="from-configuration">From configuration</h3>
<p>From 4.8, both overloads read <code>Quartz:DashboardAgent</code> from the container's <code>IConfiguration</code>. The overload with no
callback reads nothing else:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // Endpoint, Token and Target come from Quartz:DashboardAgent - an Aspire AppHost's
    // WithReference(dashboard) sets them as Quartz__DashboardAgent__* environment variables.
    q.UseDashboardAgent();
});

builder.AddQuartzHostedService();</code></pre>
<pre data-lang="json"><code>{
  "Quartz": {
    "DashboardAgent": {
      "Endpoint": "https://ops.example.com/quartz/agents",
      "Token": "…",
      "Target": "worker-1"
    }
  }
}</code></pre>
<ul>
<li><strong>Keys:</strong> <code>Endpoint</code>, <code>Token</code>, <code>Target</code>, <code>ReadOnly</code>, <code>MaxAccess</code>, <code>HeartbeatInterval</code>, <code>MaxConcurrentOperations</code>,
<code>MaxPageSize</code>. The delegates (<code>IsJobTypeAllowed</code>, <code>IsOperationAllowed</code>, <code>AccessTokenProvider</code>,
<code>ConfigureConnection</code>) are code only.</li>
<li><strong>A named scheduler</strong> reads <code>Quartz:Schedulers:{name}:DashboardAgent</code> when it exists, and <code>Quartz:DashboardAgent</code>
otherwise.</li>
<li><strong>Code wins.</strong> The callback overload applies the section first, then the callback:</li>
</ul>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    // Configuration is read first; what the callback sets wins. The delegates have no
    // spelling in a settings file, so they are written here.
    q.UseDashboardAgent(agent =&gt;
        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal));
});</code></pre>
<p>An Aspire AppHost writes these keys with <code>WithReference(dashboard)</code>; see <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>.</p>
<h3 id="authenticating-with-the-host-s-credential">Authenticating with the host's credential</h3>
<p>A token is a shared secret. Where the host authenticates machines itself — a managed identity, an OIDC client
credential — hand the agent a provider and hold the hub to a policy that accepts what it presents:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UseDashboardAgent(agent =&gt;
    {
        agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");

        // The host's own credential instead of a shared secret: asked before every connection,
        // so an expiring token is renewed. The dashboard holds the hub to a policy that
        // accepts it: AcceptAgents(a =&gt; a.AuthorizationPolicy = "agents").
        agent.AccessTokenProvider = cancellationToken =&gt;
            credential.GetAccessToken("api://quartz-dashboard/.default", cancellationToken);

        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
    });
});</code></pre>
<p>Either way the credential travels as an <code>Authorization: Bearer</code> header on every connection, never in the URL.</p>
<h3 id="the-connection">The connection</h3>
<pre data-lang="csharp"><code>q.UseDashboardAgent(agent =&gt;
{
    agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");
    agent.Token = "…";
    agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);

    // The connection is the SignalR client's: a proxy, a client certificate, the transports.
    agent.ConfigureConnection = connection =&gt;
    {
        connection.Proxy = new WebProxy("http://proxy.internal:3128");
        connection.ClientCertificates = [X509CertificateLoader.LoadPkcs12FromFile("worker-1.pfx", password: null)];
    };
});</code></pre>
<h2 id="what-the-agent-accepts">What the agent accepts</h2>
<p>An agent crosses a trust boundary by design. The narrowings below are decided in the worker's process, and nothing
the dashboard sends can widen them; the dashboard's own <code>ReadOnly</code> hides its buttons and binds no agent.</p>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Refuses</th>
<th>Unset</th>
</tr>
</thead>
<tbody><tr>
<td><code>IsJobTypeAllowed</code></td>
<td>storing a job <em>by type name</em> whose name the predicate rejects: add-job, schedule-job with a job, schedule-jobs</td>
<td><strong>every job type</strong></td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td>every operation that changes something</td>
<td>nothing</td>
</tr>
<tr>
<td><code>IsOperationAllowed</code></td>
<td>every operation whose route name the predicate rejects</td>
<td>nothing</td>
</tr>
<tr>
<td><code>MaxAccess</code></td>
<td>every operation whose <a href="#/quartz-4.x/packages/http-api#operator-roles">operator role</a> is above it: <code>Operate</code> refuses adding, scheduling, rescheduling, editing and deleting, the execution limits, clearing, shutting down and triggering with job data; <code>View</code> refuses every change</td>
<td>nothing (<code>Administer</code>)</td>
</tr>
</tbody></table>
<ul>
<li>They are checked in the order <code>IsOperationAllowed</code>, <code>MaxAccess</code>, <code>ReadOnly</code>, before the scheduler is looked up;
<code>IsJobTypeAllowed</code> is checked where a job type name becomes a job.</li>
<li><code>MaxAccess = Operate</code> is a dashboard that may keep the worker running — start, stand-by, pause, resume, trigger
without job data, interrupt, backfill — and may not change what it holds. Triggering a job with a non-empty
job-data map needs <code>Administer</code>: a stored <code>NativeJob</code> runs the command its job data names.</li>
<li>The registration carries <code>MaxAccess</code> (4.8), and the dashboard hides the controls the agent would refuse: a
visitor's rights on the scheduler are the lower of their <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator role</a> and this.
An agent older than 4.8 is taken as <code>Administer</code>.</li>
<li>A refusal is <code>403</code> with problem details. The dashboard shows it as the refusal it is; the refusal of an unset
<code>IsJobTypeAllowed</code> names the option as the remedy, and a <code>MaxAccess</code> refusal names the level. The agent logs
every refusal (<code>9304</code>).</li>
<li>With <code>IsJobTypeAllowed</code> unset, everything else works: triggering, pausing, rescheduling and deleting a job the
scheduler already holds, and scheduling a trigger for one.</li>
<li>A predicate that refuses <code>GetExecution</code> to keep captured logs from the dashboard refuses <code>GetFireInstanceLog</code> too:
from 4.9 it reads the same lines while the firing runs, on the worker. A predicate that allows operations by name,
rather than refusing them, already refuses it.</li>
<li>The predicate sees the job type name as the request wrote it, and nothing resolves it first. One type has more
than one spelling, so match on the namespace: <code>name.StartsWith("Acme.Jobs.", StringComparison.Ordinal)</code>.</li>
<li>The default is the opposite of <code>QuartzHttpApiOptions.IsJobTypeAllowed</code>'s, because the HTTP API is on the
application's own network and an agent is not. With <code>Quartz.Jobs</code> on the probing path, a dashboard that may name
any <code>IJob</code> may run any executable on the worker.</li>
</ul>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UseDashboardAgent(agent =&gt;
    {
        agent.Endpoint = new Uri("https://ops.example.com/quartz/agents");
        agent.Token = builder.Configuration["Dashboard:AgentToken"];

        // Every operation that changes something is 403; the dashboard shows the refusal.
        agent.ReadOnly = true;

        // Or keep writes and refuse by route name — the operation ids the HTTP API publishes.
        agent.IsOperationAllowed = operation =&gt; operation is not ("Shutdown" or "Clear" or "DeleteJobs");

        // Or by operator role: Operate keeps the worker running (pause, resume, trigger without
        // job data, interrupt) and refuses everything that changes what it holds.
        agent.MaxAccess = SchedulerAccess.Operate;

        // The job types the agent will store, matched on the name as the request wrote it.
        agent.IsJobTypeAllowed = name =&gt; name.StartsWith("Acme.Jobs.", StringComparison.Ordinal);
    });
});</code></pre>
<h2 id="how-it-runs">How it runs</h2>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Connection</td>
<td>One outbound SignalR connection to <code>Endpoint</code>, over the transports the client negotiates (WebSockets first). Opened when the scheduler starts, closed when it shuts down</td>
</tr>
<tr>
<td>Registration</td>
<td>The agent registers its target, scheduler name, instance id, Quartz version, the operations it serves and its <code>MaxAccess</code>. A target held by a live agent of another instance is refused; the agent retries every 30 s. The same instance reconnecting takes its own entry over</td>
</tr>
<tr>
<td>Heartbeat</td>
<td>Every <code>HeartbeatInterval</code> as the dashboard set it at registration. Three missed in a row and the dashboard lists the scheduler as <code>Unknown</code> with when it was last heard; the next heartbeat restores it</td>
</tr>
<tr>
<td>Operations</td>
<td>Each page read and each action is one request down the connection, answered with the HTTP API's status and body. The dashboard cancels one that takes longer than its <code>OperationTimeout</code> (30 s) on both sides, queued or running. Four requests per worker may wait their turn; one more is answered <code>503</code> at once</td>
</tr>
<tr>
<td>Page size</td>
<td>An answer larger than the dashboard's <code>MaxMessageBytes</code> (4 MiB) is refused by the agent with <code>413</code>, telling the page to lower <code>take</code>; the connection stays up</td>
</tr>
<tr>
<td>Events</td>
<td>Streamed up only while a Live Logs page watches the scheduler; what the broker drops under backpressure is dropped, as over HTTP</td>
</tr>
<tr>
<td>Dashboard down</td>
<td>At start, dialled again after 1 s, doubling to 30 s, until it answers; a dropped connection is redialled after 0, 2, 10 and then every 30 s, for as long as the scheduler runs</td>
</tr>
<tr>
<td>Shutdown</td>
<td>The agent says goodbye; the dashboard lists the scheduler as <code>Shutdown</code> until <code>ForgetAfter</code> (an hour) passes</td>
</tr>
</tbody></table>
<p>The agent never blocks or fails the scheduler's start: a dashboard that is down is logged (<code>9301</code>, once per outage)
and dialled again.</p>
<h2 id="logging">Logging</h2>
<p>Under the category <code>Quartz.Dashboard.Agent</code>; the dashboard's side is <code>9111</code>–<code>9117</code> under <code>Quartz.Dashboard</code>.</p>
<table>
<thead>
<tr>
<th>Id</th>
<th>Level</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td>9300</td>
<td>Information</td>
<td>Registered with the dashboard</td>
</tr>
<tr>
<td>9301</td>
<td>Warning</td>
<td>The dashboard is unreachable; retrying</td>
</tr>
<tr>
<td>9302</td>
<td>Warning</td>
<td>The dashboard refused the registration</td>
</tr>
<tr>
<td>9303</td>
<td>Information</td>
<td>The dashboard closed the connection; reconnecting</td>
</tr>
<tr>
<td>9304</td>
<td>Warning</td>
<td>An operation was refused: read-only, operation list, <code>MaxAccess</code>, job type, page size</td>
</tr>
<tr>
<td>9305</td>
<td>Error</td>
<td>An operation failed</td>
</tr>
</tbody></table>
<p>Each is in <a href="#/quartz-4.x/log-events">Log Events</a>.</p>
<h2 id="trust-model">Trust model</h2>
<ul>
<li><strong>The dashboard is trusted by every agent that dials it.</strong> Whoever runs the dashboard can perform on the worker
every operation the agent accepts. The agent's token or credential authenticates the dashboard to the agent as
much as the reverse.</li>
<li><strong>The agent's narrowings are the only ones that hold</strong> against a dashboard that has been taken over:
<code>ReadOnly</code>, <code>IsOperationAllowed</code>, <code>MaxAccess</code>, <code>IsJobTypeAllowed</code>. The dashboard's operator roles bind its
visitors, not the dashboard: the agent sees the dashboard, never the visitor.</li>
<li><strong>Tokens are shared secrets.</strong> Keep them in a secret store, rotate them through the dashboard's
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-on-another-machine">two slots</a>, and treat the dashboard host as the trust
anchor of the fleet.</li>
<li><strong>The transport is the SignalR client's.</strong> TLS, certificate validation and the proxy are what
<code>ConfigureConnection</code> sets; the agent changes none of them.</li>
</ul>
<h2 id="trimming">Trimming</h2>
<p>The package compiles with the trim, AOT and single-file analyzers on and records no warning. The job type on
the wire is a string the scheduler resolves from the types the worker registered with <code>AddJobType&lt;T&gt;()</code>; see
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">Feature switches</a>. From 4.5 it says <code>IsAotCompatible</code>:
<code>Quartz.Trimming.Canary.Wire</code> publishes it trimmed and as a native executable on every pull request and runs it
against a hub of its own; see <a href="#/quartz-4.x/how-tos/trimming-and-native-aot">Trimming and native AOT</a>.</p>
<h2 id="limitations">Limitations</h2>
<ul>
<li><strong>One dashboard instance.</strong> Agents register with the instance they dialled, and the hub keeps that registration
in its process. A dashboard scaled out behind a load balancer shows each agent on one instance only.</li>
<li><strong>The scheduler listing is the agent's own.</strong> The dashboard asks the agent about its scheduler only; another
scheduler in the worker's container needs an agent of its own, with a target of its own.</li>
<li><strong>Nothing is replayed.</strong> A page open during a disconnection sees a gap in Live Logs; the History page has what
fell into it.</li>
</ul>
`
})
