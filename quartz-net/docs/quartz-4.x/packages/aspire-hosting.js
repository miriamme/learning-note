// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/aspire-hosting", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Aspire.Hosting">Quartz.Aspire.Hosting</a>은 <a href="https://aspire.dev/">Aspire</a> (4.8)에 대한 <code>Quartz.NET</code> 호스팅 통합입니다. <code>AppHost</code> 리소스는 근로자 옆에 대시보드 호스트의 이미지를 실행합니다. 데이터베이스의 모든 스케줄러와 에이전트에 다이얼하는 근로자의 스케줄러를 보여줍니다. <a href="#/quartz-4.x/packages/dashboard-host">↗ 대시보드 호스트</a> <a href="#/quartz-4.x/packages/dashboard-agent">↗ 대시보드 에이전트</a></p>
<pre data-lang="shell"><code>dotnet add package Quartz.Aspire.Hosting</code></pre>
<p><code>AppHost</code> 프로젝트에서. 노동자는 <a href="#/quartz-4.x/packages/aspire">Quartz.Aspire</a>를 유지, 클라이언트 통합, 그들의 저장소에.</p>
<blockquote>
<p><strong>TIP</strong> Aspire 13.6.5 이상. 패키지는 <code>Aspire.Hosting</code> 13.6.5에 따라 구축되며, GHSA-f7vh-h5g3-7jrh 이외의 최저 릴리스는 Aspire 17에서 실행됩니다.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<pre data-lang="csharp"><code>var builder = DistributedApplication.CreateBuilder(args);

var quartzDb = builder.AddPostgres("postgres").AddDatabase("quartz");

var dashboard = builder.AddQuartzDashboard("quartz-dashboard")
    .WithAttachedStore(quartzDb);

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WithReference(dashboard);

builder.Build().Run();</code></pre>
<table>
<thead>
<tr>
<th>호출</th>
<th>Aspire</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzDashboard</code>, <code>WithAttachedStore</code>, <code>WithReference(dashboard)</code></td>
<td>13.6.5 이상, 17 포함.</td>
</tr>
<tr>
<td><code>AddDotnetProject(name, path)</code>, <code>Aspire.Hosting.Dotnet</code>에서</td>
<td>17</td>
</tr>
<tr>
<td><code>AddProject&lt;Projects.Orders_Worker&gt;(name)</code>, <code>ProjectReference</code>를 노동자에게</td>
<td>13 설명; 17 (<code>CS0618</code>)에서 구문.</td>
</tr>
</tbody></table>
<p><a href="#/quartz-4.x/packages/dashboard-agent#from-configuration">UseDashboardAgent()</a>과 함께 작업자 다이얼, <code>WithReference(dashboard)</code> 세트를 읽는 것:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // Endpoint, Token and Target come from Quartz:DashboardAgent - an Aspire AppHost's
    // WithReference(dashboard) sets them as Quartz__DashboardAgent__* environment variables.
    q.UseDashboardAgent();
});

builder.AddQuartzHostedService();</code></pre>
<p>Aspire 대시보드의 리소스 URL을 엽니다. 관리자로 브라우저를 서명합니다.</p>
<ul>
<li><strong>스케줄러당 1개를 선택하십시오.</strong> <code>WithAttachedStore</code>은 데이터베이스의 모든 스케줄러를 보여줍니다. 테이블에서 읽습니다. <code>WithReference(dashboard)</code>는 노동자의 스케줄러를 통해 보여줍니다. 스케줄러는 두 가지 방법이 두 번 나열됩니다.</li>
<li>에이전트는 노동자를 통해 구동된다: 시작, 서, 중단, 라이브 이벤트 작업. 저장 위치 스케줄러는 데이터베이스에서 읽습니다. <a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">어떤 창을 할 수 없으며 할 수 없습니다.</a></li>
</ul>
<h2 id="the-calls">전화 번호</h2>
<table>
<thead>
<tr>
<th>호출</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzDashboard(name, port, adminToken, agentToken)</code></td>
<td>대시보드 컨테이너를 추가합니다. <code>port</code>는 호스트 <code>port</code>입니다. 생성된 비밀에 토큰 기본값</td>
</tr>
<tr>
<td><code>WithAttachedStore(database, target, configure)</code></td>
<td><code>database</code> 아래 <code>target</code>의 모든 스케줄러를 표시합니다. (기본값: <code>database</code> 리소스의 이름). <code>database</code>의 대기</td>
</tr>
<tr>
<td><code>WithReference(dashboard, schedulerName)</code></td>
<td>이 리소스의 스케줄러를 <code>dashboard</code>의 에이전트로 <code>{resource}</code> 또는 <code>{resource}-{schedulerName}</code>의 대상을 만듭니다.</td>
</tr>
<tr>
<td><code>WithImageTag(tag)</code></td>
<td>이미지의 다른 버전을 실행 (Aspire's own call)</td>
</tr>
</tbody></table>
<p><code>QuartzAttachedStoreSettings</code>, <code>configure</code> 콜백의 인수, 노드가 데이터베이스를 작성하는 것을 말한다: <code>Provider</code> (설정 해제시), <code>TablePrefix</code>, <code>Serializer</code>, <code>ExecutionHistory</code> 및 <code>RediscoveryInterval</code>. 각은 동일한 이름의 저장소에 의하여 표적으로 한 표적 열쇠입니다. <a href="#/quartz-4.x/packages/dashboard-host#targets">↗ Targets</a></p>
<ul>
<li>대상 이름은 하나의 스케줄러입니다. 두 번째 저장소 또는 에이전트는 이미 <code>AppHost</code>이 내장 된 동안 던져져 있습니다.</li>
<li><strong>schedulerName</strong>은 여러 명명된 스케줄러를 가진 노동자를 위해 입니다: 그것은 스케줄러의 자신의 섹션, <code>Quartz__Schedulers__{schedulerName}__DashboardAgent__*</code>를 쓰고.</li>
</ul>
<h2 id="tokens-and-the-sign-in-link">토큰과 로그인 링크</h2>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>Generated as</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>{name}-admin-token</code></td>
<td>32문자 및 숫자, 비밀</td>
<td>관리자의 로그인 토큰</td>
</tr>
<tr>
<td><code>{name}-agent-token</code></td>
<td>32문자 및 숫자, 비밀</td>
<td>토큰 에이전트가 현재</td>
</tr>
</tbody></table>
<ul>
<li>생성된 값은 <code>AppHost</code>의 비밀 저장소에 <code>Parameters:{name}-admin-token</code> 키로 보관됩니다. Aspire 17의 경로는 <code>~/.aspire/secrets/&lt;apphost&gt;/&lt;environment&gt;.json</code>이며 이전에는 사용자 비밀 저장소를 썼습니다. 값을 직접 정하려면 여기에 설정하거나 <code>adminToken</code> 또는 <code>agentToken</code>으로 매개변수를 전달하세요.</li>
<li>리소스의 URL은 <code>/login?t=&lt;admin token&gt;</code>입니다. 리소스는 대쉬보드에 <code>AllowTokenInUrl</code>를 설정합니다. 다른 것은 아닙니다. 대쉬보드는 토큰 없이 주소로 브라우저를 이동합니다.</li>
</ul>
<h2 id="the-environment-it-writes">환경 그것은 쓴다</h2>
<p>이 키는이 패키지와 두 프로그램 간의 계약입니다. 패키지는 Quartz의 아무것도 참조합니다.</p>
<table>
<thead>
<tr>
<th>On</th>
<th>옵션 정보</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td>대시보드</td>
<td><code>Quartz__Dashboard__Authentication__Mode</code></td>
<td><code>Token</code></td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Authentication__AllowTokenInUrl</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Authentication__Tokens__Administrator</code></td>
<td>admin 토큰</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Agents__Tokens__Primary</code></td>
<td>에이전트 토큰</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Targets__{target}__ConnectionString</code></td>
<td>데이터베이스의 연결 문자열</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Targets__{target}__Provider</code>, <code>TablePrefix</code>, <code>Serializer</code>, <code>ExecutionHistory</code>, <code>RediscoveryInterval</code></td>
<td>설정할 때</td>
</tr>
<tr>
<td></td>
<td><code>OTEL_*</code></td>
<td>Aspire의 대시보드의 자체 전사적은 Aspire 대시보드에 도달합니다.</td>
</tr>
<tr>
<td>노동자</td>
<td><code>Quartz__DashboardAgent__Endpoint</code></td>
<td><code>{dashboard URL}/quartz/agents</code></td>
</tr>
<tr>
<td></td>
<td><code>Quartz__DashboardAgent__Token</code></td>
<td>에이전트 토큰</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__DashboardAgent__Target</code></td>
<td>worker의 리소스 이름</td>
</tr>
</tbody></table>
<h2 id="the-image">이미지</h2>
<p>이미지는 이 패키지의 버전에서 <code>ghcr.io/quartznet/quartz-dashboard</code>이므로 두가 함께 출시됩니다. 릴리스가 존재하지 않는 패키지의 빌드는 존재하지 않는 태그를 실행합니다. <code>.WithImageTag("4.8.0")</code>로 하나 부여하십시오.</p>
<h2 id="limitations">제약 사항</h2>
<ul>
<li>한 대쉬보드 복제. 그것은 메모리에 에이전트의 연결을 보유; <code>WithReplicas(n)</code> 위의 하나 복제 사이 그들을 분할.</li>
<li><strong>복제를 가진 노동자는 한 번에 한 복제를 표시한다.</strong> 모든 복제는 동일한 대상에 따라 등록되며, 대쉬보드는 한 스케줄러 인스턴스를 대상으로 합니다. 다른 사람은 잎까지 거부됩니다. 복제 된 작업자에 대한, 저장을 클러스터링하고 <code>WithAttachedStore</code>을 사용합니다. 클러스터와 노드를 보여줍니다.</li>
<li>Store-attached Schedulers show Quartz의 자신의 작업 데이터 유형; <a href="#/quartz-4.x/packages/dashboard-host#targets">Dashboard Host</a>를 참조하십시오.</li>
<li><code>net10.0</code>, 모든 Quartz 4 패키지와 같은.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Aspire.Hosting">Quartz.Aspire.Hosting</a> is the Quartz.NET <strong>hosting
integration</strong> for <a href="https://aspire.dev/">Aspire</a> (4.8): an AppHost resource that runs the
<a href="#/quartz-4.x/packages/dashboard-host">dashboard host</a>'s image beside your workers. It shows every scheduler in a database, and the
schedulers of the workers that dial in as <a href="#/quartz-4.x/packages/dashboard-agent">agents</a>.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Aspire.Hosting</code></pre>
<p>In the AppHost project. The workers keep <a href="#/quartz-4.x/packages/aspire">Quartz.Aspire</a>, the client integration, for their store.</p>
<blockquote>
<p><strong>TIP</strong> 
Aspire 13.6.5 or later. The package is built against <code>Aspire.Hosting</code> 13.6.5, the lowest release outside
GHSA-f7vh-h5g3-7jrh, and runs on Aspire 17.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<pre data-lang="csharp"><code>var builder = DistributedApplication.CreateBuilder(args);

var quartzDb = builder.AddPostgres("postgres").AddDatabase("quartz");

var dashboard = builder.AddQuartzDashboard("quartz-dashboard")
    .WithAttachedStore(quartzDb);

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WithReference(dashboard);

builder.Build().Run();</code></pre>
<table>
<thead>
<tr>
<th>Call</th>
<th>Aspire</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzDashboard</code>, <code>WithAttachedStore</code>, <code>WithReference(dashboard)</code></td>
<td>13.6.5 or later, 17 included</td>
</tr>
<tr>
<td><code>AddDotnetProject(name, path)</code>, from <code>Aspire.Hosting.Dotnet</code></td>
<td>17</td>
</tr>
<tr>
<td><code>AddProject&lt;Projects.Orders_Worker&gt;(name)</code>, with a <code>ProjectReference</code> to the worker</td>
<td>13; obsolete from 17 (<code>CS0618</code>)</td>
</tr>
</tbody></table>
<p>The worker dials in with <a href="#/quartz-4.x/packages/dashboard-agent#from-configuration"><code>UseDashboardAgent()</code></a>, which reads what
<code>WithReference(dashboard)</code> sets:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // Endpoint, Token and Target come from Quartz:DashboardAgent - an Aspire AppHost's
    // WithReference(dashboard) sets them as Quartz__DashboardAgent__* environment variables.
    q.UseDashboardAgent();
});

builder.AddQuartzHostedService();</code></pre>
<p>Open the resource's URL in the Aspire dashboard: it signs the browser in as an administrator.</p>
<ul>
<li><strong>Choose one per scheduler.</strong> <code>WithAttachedStore</code> shows every scheduler in the database, read from its tables;
<code>WithReference(dashboard)</code> shows the worker's scheduler through the worker. A scheduler reached both ways is
listed twice.</li>
<li><strong>An agent is driven through its worker</strong>: starting, standing by, interrupting and the live events work. A
store-attached scheduler is read from the database; see
<a href="#/quartz-4.x/packages/dashboard#what-a-window-can-and-cannot-do">What a window can and cannot do</a>.</li>
</ul>
<h2 id="the-calls">The calls</h2>
<table>
<thead>
<tr>
<th>Call</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzDashboard(name, port, adminToken, agentToken)</code></td>
<td>Adds the dashboard container. <code>port</code> is the host port; the tokens default to generated secrets</td>
</tr>
<tr>
<td><code>WithAttachedStore(database, target, configure)</code></td>
<td>Shows every scheduler in <code>database</code>, under <code>target</code> (default: the database resource's name). Waits for the database</td>
</tr>
<tr>
<td><code>WithReference(dashboard, schedulerName)</code></td>
<td>Makes this resource's scheduler an agent of <code>dashboard</code>, under the target <code>{resource}</code> or <code>{resource}-{schedulerName}</code></td>
</tr>
<tr>
<td><code>WithImageTag(tag)</code></td>
<td>Runs another version of the image (Aspire's own call)</td>
</tr>
</tbody></table>
<p><code>QuartzAttachedStoreSettings</code>, the <code>configure</code> callback's argument, says what the nodes writing the database were
configured with: <code>Provider</code> (inferred when unset), <code>TablePrefix</code>, <code>Serializer</code>, <code>ExecutionHistory</code> and
<code>RediscoveryInterval</code>. Each is the <a href="#/quartz-4.x/packages/dashboard-host#targets">store-attached target key</a> of the same name.</p>
<ul>
<li><strong>A target name is one scheduler's.</strong> A second store or agent under a name the dashboard already has throws while
the AppHost is built.</li>
<li><strong><code>schedulerName</code></strong> is for a worker with several named schedulers: it writes that scheduler's own section,
<code>Quartz__Schedulers__{schedulerName}__DashboardAgent__*</code>.</li>
</ul>
<h2 id="tokens-and-the-sign-in-link">Tokens and the sign-in link</h2>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Generated as</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>{name}-admin-token</code></td>
<td>32 letters and digits, secret</td>
<td>The administrator's sign-in token</td>
</tr>
<tr>
<td><code>{name}-agent-token</code></td>
<td>32 letters and digits, secret</td>
<td>The token agents present</td>
</tr>
</tbody></table>
<ul>
<li>Generated values are kept in the AppHost's secrets, under <code>Parameters:{name}-admin-token</code>: in
<code>~/.aspire/secrets/&lt;apphost&gt;/&lt;environment&gt;.json</code> on Aspire 17, in its user secrets before. Set one there, or pass
a parameter of your own as <code>adminToken</code> or <code>agentToken</code>, to choose it.</li>
<li><strong>The resource's URL is <code>/login?t=&lt;admin token&gt;</code>.</strong> The resource sets <code>AllowTokenInUrl</code> on the dashboard; nothing
else does. The dashboard moves the browser on to an address without the token.</li>
</ul>
<h2 id="the-environment-it-writes">The environment it writes</h2>
<p>These keys are the contract between this package and the two programs. The package references nothing of Quartz.</p>
<table>
<thead>
<tr>
<th>On</th>
<th>Variable</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>The dashboard</td>
<td><code>Quartz__Dashboard__Authentication__Mode</code></td>
<td><code>Token</code></td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Authentication__AllowTokenInUrl</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Authentication__Tokens__Administrator</code></td>
<td>the admin token</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Agents__Tokens__Primary</code></td>
<td>the agent token</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Targets__{target}__ConnectionString</code></td>
<td>the database's connection string</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__Dashboard__Targets__{target}__Provider</code>, <code>TablePrefix</code>, <code>Serializer</code>, <code>ExecutionHistory</code>, <code>RediscoveryInterval</code></td>
<td>when set</td>
</tr>
<tr>
<td></td>
<td><code>OTEL_*</code></td>
<td>Aspire's, so the dashboard's own telemetry reaches the Aspire dashboard</td>
</tr>
<tr>
<td>A worker</td>
<td><code>Quartz__DashboardAgent__Endpoint</code></td>
<td><code>{dashboard URL}/quartz/agents</code></td>
</tr>
<tr>
<td></td>
<td><code>Quartz__DashboardAgent__Token</code></td>
<td>the agent token</td>
</tr>
<tr>
<td></td>
<td><code>Quartz__DashboardAgent__Target</code></td>
<td>the worker's resource name</td>
</tr>
</tbody></table>
<h2 id="the-image">The image</h2>
<p>The image is <code>ghcr.io/quartznet/quartz-dashboard</code> at <strong>this package's version</strong>, so the two are released together.
A build of the package that is not a release runs a tag that does not exist; give it one with
<code>.WithImageTag("4.8.0")</code>.</p>
<h2 id="limitations">Limitations</h2>
<ul>
<li><strong>One dashboard replica.</strong> It holds its agents' connections in memory; <code>WithReplicas(n)</code> above one splits them
between replicas.</li>
<li><strong>A worker with replicas is shown one replica at a time.</strong> Every replica registers under the same target, and the
dashboard holds a target for one scheduler instance: the others are refused until it leaves. For a replicated
worker, cluster its store and use <code>WithAttachedStore</code>, which shows the cluster and every node in it.</li>
<li><strong>Store-attached schedulers show Quartz's own job data types</strong>; see
<a href="#/quartz-4.x/packages/dashboard-host#targets">Dashboard Host</a>.</li>
<li><code>net10.0</code>, like every Quartz 4 package.</li>
</ul>
`
})
