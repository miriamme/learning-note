// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/aspire", {
  ko: `<p><a href="https://aspire.dev/">Aspire</a> 13 이전에 Aspire (.NET Aspire)가 현지 애플리케이션을 오케스트라합니다. <strong>AppHost</strong>는 데이터베이스와 프로젝트를 선언하고 함께 와이어; <strong>ServiceDefaults</strong>, 프로젝트 모든 서비스 참조, <code>OpenTelemetry</code>, 상태 검사, 서비스 발견 및 HTTP 탄력에 회전. <a href="https://www.nuget.org/packages/Quartz.Aspire">Quartz.Aspire</a>은 스케줄러를 하나의 호출에서 모두 연결합니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p><strong>Aspire 17</strong>에 대해 문서화. <code>Quartz.Aspire</code>은 특정 Aspire 버전이 필요 없으며 <a href="#/quartz-4.x/packages/aspire-hosting">Quartz.Aspire.Hosting</a>는 13.6.5 이상이어야 합니다. 설정, 공급자 테이블 및 연결 사다리는 <a href="#/quartz-4.x/packages/aspire">Aspire 통합</a> 참조 페이지에 있습니다. 스케줄러는 <code>AppHost</code> 리소스가 필요하지 않습니다. <code>Quartz.Aspire</code>은 어느 곳에서나 접속 문자열을 지정해야 합니다. <code>Quartz.NET</code> 대쉬보드에는 <code>Quartz.Aspire.Hosting</code>(4.8); Quartz 대쉬보드가 있습니다. <a href="#/quartz-4.x/how-tos/aspire#the-quartz-dashboard">↗ Quartz 대시보드</a></p>
<h2 id="what-the-package-subscribes-for-you">패키지가 당신을 위해 어떤 구독</h2>
<p><code>ServiceDefaults</code>의 <code>OpenTelemetry</code> 파이프라인은 고정 목록 (런타임, ASP.NET 핵심 및 <code>HttpClient</code> 미터 및 추적 및 Quartz을 포함하지 않는 애플리케이션의 자체 <code>ActivitySource</code>)에 가입합니다. <code>AddQuartzPersistentStore</code> :</p>
<ul>
<li><code>AddOpenTelemetry()</code> 호출 및 Quartz의 활동 소스 및 미터 추가 (<code>"Quartz"</code>, <code>Quartz.Diagnostics</code>의 상수);</li>
<li><code>ServiceDefaults</code> <code>self</code> 체크를 보유하는 <code>IHealthChecksBuilder</code>의 스케줄러의 건강 체크를 등록하십시오.</li>
<li>OpenTelemetry가 컨테이너당 하나의 <code>TracerProvider</code> 및 하나의 <code>MeterProvider</code>을 유지하고 첫 번째 <code>AddOpenTelemetry()</code> 구성을 <code>AddServiceDefaults()</code> 전에 작동합니다.</li>
</ul>
<p><code>DisableTracing</code> 및 <code>DisableMetrics</code> 세트, 또는 <code>Quartz.Aspire</code>없이, 손으로 가입 :</p>
<pre data-lang="csharp"><code>builder.Services.AddOpenTelemetry()
    .WithTracing(tracing =&gt; tracing.AddSource(QuartzInstrumentation.ActivitySourceName))
    .WithMetrics(metrics =&gt; metrics.AddMeter(QuartzInstrumentation.MeterName));</code></pre>
<blockquote class="warn">
<p>주의 — 여기에 내보내기 도구를 추가하지 마세요. <code>AppHost</code>가 <code>OTEL_EXPORTER_OTLP_ENDPOINT</code>를 설정하면 <code>ServiceDefaults</code>가 <code>UseOtlpExporter()</code>를 호출합니다. 두 번 호출하거나 신호별 <code>AddOtlpExporter()</code>와 함께 사용하면 <code>NotSupportedException</code>이 발생합니다. <code>ServiceDefaults</code>가 없는 앱은 관측 가능성 문서를 참고하세요. <a href="#/quartz-4.x/packages/opentelemetry-integration">↗ Observability</a></p>
</blockquote>
<h2 id="the-apphost">The AppHost</h2>
<pre data-lang="shell"><code>dotnet new install Aspire.ProjectTemplates
dotnet new aspire-apphost -n AppHost
dotnet sln add AppHost/AppHost.csproj</code></pre>
<p><code>aspire-servicedefaults</code>는 <code>ServiceDefaults</code> 프로젝트를 생성합니다. 컨테이너 런타임(Docker Desktop, Podman)이 필요하며 Aspire 17부터는 <a href="https://get.aspire.dev"><code>get.aspire.dev</code></a>에서 제공하는 Aspire CLI도 필요합니다. CLI에 대시보드와 Developer Control Plane이 포함됩니다. <code>AppHost</code>에서 <code>dotnet run</code>을 실행하면 <code>aspire run</code>에 <code>AppHost</code>가 전달됩니다. <code>PATH</code>에 <code>aspire</code>가 없다면 빌드할 때 <code>dnx</code>로 CLI를 가져옵니다. <a href="https://aspire.dev/get-started/first-app/">↗ 시작하기</a></p>
<p>AppHost는 두 개의 패키지, <code>Aspire.Hosting.AppHost</code> 및 <code>Aspire.Hosting.Dotnet</code>가있는 <code>Microsoft.NET.Sdk</code> 프로젝트입니다. Aspire 13 AppHost 이름 <code>Aspire.AppHost.Sdk</code> 대신 Aspire 17는 쓸모없는 (<code>ASPIRE012</code>); 업그레이드를 참조하십시오. <a href="https://aspire.dev/whats-new/upgrade-aspire/">↗ upgrading</a></p>
<p>Postgres 서버, 데이터베이스 및 노동자:</p>
<pre data-lang="csharp"><code>var builder = DistributedApplication.CreateBuilder(args);

var postgres = builder.AddPostgres("postgres")
    .WithDataVolume()
    .WithLifetime(ContainerLifetime.Persistent);

var quartzDb = postgres.AddDatabase("quartz");

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WaitFor(quartzDb);

builder.Build().Run();</code></pre>
<ul>
<li><code>AddDotnetProject</code> (Aspire 17)는 <code>AppHost</code>와 상대의 노동자의 경로가 걸리며, 그 전에 노동자를 구축합니다. Aspire 13에서 통화는 <code>AddProject&lt;Projects.Orders_Worker&gt;("orders")</code>이며, <code>ProjectReference</code>에서 노동자에게; Aspire 17는 쓸모가 없습니다 (<code>CS0618</code>).</li>
<li><code>AddDatabase("quartz")</code>는 리소스를 이름과, 두 번째 인수가없는 데이터베이스.</li>
<li><code>WithReference</code>은 <code>ConnectionStrings__quartz</code>로 연결 문자열을 전달하며 <code>ConnectionStrings:quartz</code>로 읽습니다. <code>AppHost</code> 이름은 노동자가 요청합니다.</li>
<li><code>WaitFor</code>은 Postgres가 건강할 때까지 노동자를 보유합니다.</li>
<li><code>WithDataVolume()</code> 및 <code>WithLifetime(ContainerLifetime.Persistent)</code>는 재시작에 걸쳐 데이터베이스를 유지; 그 작업 저장소가 모든 실행을 비우지 않고.</li>
</ul>
<h2 id="the-worker">노동자</h2>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

builder.AddServiceDefaults();
builder.AddNpgsqlDataSource("quartz");

builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<ul>
<li><code>AddServiceDefaults</code>은 템플릿에 의해 생성 된 자신의 코드입니다; <code>IHostApplicationBuilder</code>에 일반적입니다. 그래서 노동자는 그것을 사용할 수 있습니다.</li>
<li><code>AddNpgsqlDataSource</code>은 <a href="https://www.nuget.org/packages/Aspire.Npgsql">Aspire.Npgsql</a>에서 제공되며 Npgsql 드라이버를 제공합니다. <code>AddQuartzPersistentStore</code>가 보이지 않는 <code>DbDataSource</code>를 등록합니다.</li>
<li>먼저 데이터 소스를 등록하십시오. <code>AddQuartzPersistentStore</code>은 이전에 등록 된 유일한 서비스를 참조하십시오. 세 Quartz 통화의 주문은 중요하지 않습니다.</li>
</ul>
<pre data-lang="shell"><code>dotnet add package Aspire.Npgsql</code></pre>
<blockquote>
<p><strong>TIP</strong> <code>src/Quartz.Examples.Aspire.AppHost</code>과 <code>src/Quartz.Examples.Aspire.Worker</code>의 모든 작업 복사는 <code>Quartz.NET</code> 저장소의이 페이지는 두 프로젝트로입니다. 그들은 솔루션에, 그래서이 페이지에 호출은 컴파일을 실패. <a href="https://github.com/quartznet/quartznet/tree/main/src">↗ Quartz.NET repository</a></p>
</blockquote>
<h3 id="without-an-apphost"><code>AppHost</code>없이</h3>
<p><code>Quartz.Aspire</code>은 하나가 필요하지 않습니다. <code>Aspire.*</code> 패키지가 아니고 <code>AddQuartzPersistentStore(name)</code>는 <code>appsettings.json</code>과 같은 <code>IConfiguration</code> 소스에서 <code>ConnectionStrings:&lt;name&gt;</code>를 읽습니다.</p>
<pre data-lang="json"><code>{
  "ConnectionStrings": {
    "quartz": "Host=localhost;Database=quartz;Username=postgres;Password=postgres"
  }
}</code></pre>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>아직 공급자 인섭, <code>Aspire:Quartz:*</code> 바인딩, 꿰뚫는 섹션, <code>Development</code>의 밑에 건강 체크, telemetry 및 스키마 규정을 얻는다. 드라이버를 직접 참조 (<code>dotnet add package Npgsql</code>). <code>AppHost</code>는 컨테이너, 연결 문자열, 시작 순서 및 대시보드를 추가합니다. 이 페이지의 나머지는 하나가 가정합니다.</p>
<h3 id="what-the-call-chose-and-how-to-choose-it-yourself">어떤 통화가 선택되었는지, 어떻게 그것을 선택해야</h3>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        options.InstanceName = "orders";
        options.GenerateInstanceId = true;
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(db =&gt; db.UseRegisteredDataSource = true);
        store.UseClustering();
    });
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<ul>
<li><code>UseRegisteredDataSource</code>는 컨테이너의 한 명 unkeyed <code>DbDataSource</code>를 해결합니다. <code>ConnectionString</code> 및 <code>ConnectionStringName</code>와 같은 <code>DataSourceOptions</code> 설정이며 모두 승리합니다.</li>
<li><code>UsePostgres</code>은 여전히 필요합니다 : <code>PostgreSQLDelegate</code> 및 Npgsql 드라이버 설명 (SQL 및 매개 변수 모양); 데이터 소스 공급 연결.</li>
<li>명령은 데이터 소스의 연결에서 나온다. 그래서 유형 매퍼, 로깅 및 다중화는 Quartz의 문에 적용됩니다. 기존 <code>NpgsqlDataSource</code>을 연결 문자열로 예시합니다.</li>
<li><code>GenerateInstanceId</code> 및 <code>UseClustering</code>는 복제를 위해 사용됩니다. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">클러스터링</a>을 참조하십시오. <code>UseClustering()</code>는 <code>InstanceId</code>가 설정되지 않을 때 <code>GenerateInstanceId</code>을 회전하고 <code>settings.Clustered = true</code>는 <code>UseClustering()</code>를 호출합니다. 모든 노드는 기본 <code>NON_CLUSTERED</code> ID가 클러스터가 아닙니다.</li>
</ul>
<h3 id="more-than-one-database">하나의 데이터베이스보다 더</h3>
<p><code>AddKeyedNpgsqlDataSource("quartz")</code>은 서비스 키 아래 <code>DbDataSource</code>를 등록하고 <code>AddQuartzPersistentStore("quartz")</code>는 <code>"quartz"</code>의 핵심 데이터 소스를 unkeyed 것 전에 보여줍니다. 손으로 <code>DataSourceServiceKey</code>를 설정하면 <code>UseRegisteredDataSource</code>을 의미합니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
    store.UsePostgres(db =&gt; db.DataSourceServiceKey = "quartz")));</code></pre>
<p>한 스케줄러에는 하나의 저장소가 있으므로 두 개의 데이터베이스는 보통 두 개의 스케줄러를 의미합니다. <code>QuartzAspireSettings.SchedulerName</code>과 각각 이름을 따서 1 개의 스케줄러가 있습니다. <a href="#/quartz-4.x/packages/aspire#more-than-one-scheduler">↗ 1 개 이상의 스케줄러</a></p>
<h3 id="sql-server-takes-the-connection-string-path">SQL Server는 연결 문자열 경로가 걸립니다</h3>
<p><code>Microsoft.Data.SqlClient</code>에는 <code>DbDataSource</code>가 없으며 Aspire의 SQL Server 통합은 범위 <code>SqlConnection</code>를 등록하므로 <code>UseRegisteredDataSource</code>는 첫 번째 사용에서 실패합니다. name (<code>WithReference</code>만 필요, 클라이언트 통합 없음)에 의한 연결 문자열을 읽으십시오.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
    store.UseSqlServer(db =&gt; db.ConnectionStringName = "quartz")));</code></pre>
<p><code>AddQuartzPersistentStore</code>은 SQL Server를 자동으로 수행하고 데이터 소스 프로브를 건너 뛰고 있습니다. 데이터 소스가 공유되지 않을 때 Postgres에 대한 동일한 모양은 Postgres에 작동합니다.</p>
<h2 id="getting-the-tables-there">테이블을 얻기에</h2>
<p>Quartz은 스키마를 무방하게하지 않습니다. 생산은 <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables</a>의 스크립트를 실행합니다. 데이터베이스 슈마를 참조하십시오. 개발의 경우 <code>store.ProvisionSchema()</code> (4.0 +)는 시작에 누락 된 것을 만듭니다. <code>AddQuartzPersistentStore</code>는 <code>builder.Environment</code>에서 선택합니다. <a href="#/quartz-4.x/db/">↗ 데이터베이스 스키마</a></p>
<table>
<thead>
<tr>
<th>환경 설명</th>
<th><code>SchemaProvisioning</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Development</code></td>
<td><code>CreateIfMissing</code></td>
</tr>
<tr>
<td>다른 것</td>
<td><code>Validate</code> (기본); 스케줄러의 계정은 일반적으로 할 수 없으며 DDL을 실행해야 합니다.</td>
</tr>
</tbody></table>
<p>schema 만들기. 명시적으로 선택하려면 <code>QuartzAspireSettings.SchemaProvisioning</code> (같은 세 값 <code>SchemaProvisioning</code>)를 설정하십시오. <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">↗ 스키마 생성</a></p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore(
    "quartz",
    settings =&gt; settings.SchemaProvisioning = SchemaProvisioning.CreateIfMissing);</code></pre>
<p><code>ConfigureStore</code> 또는 <code>Quartz:JobStore:SchemaProvisioning</code>를 통해 저장소 자체에 설정 된 값은 승리합니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
    store.ConfigureStore(options =&gt; options.SchemaProvisioning = SchemaProvisioning.None)));</code></pre>
<p><code>Validate</code>은 이미 저장을 붙지 않기 때문에 그 방법을 설정할 수 없습니다. <code>SchemaProvisioning = SchemaProvisioning.Validate</code>를 <code>QuartzAspireSettings</code>에 설정하십시오. <code>SchemaProvisioning.None</code>는 <code>bool</code>가 불가능할 수 있는 시작 체크를 건너 뛰습니다.</p>
<p>Aspire의 Hooks는 생산 스키마를 적용하지 않습니다. <code>AddDatabase</code>은 데이터베이스를 만듭니다 (서버의 <code>ResourceReadyEvent</code>), 하지만:</p>
<ul>
<li><strong>WithCreationScript</strong>은 서버의 기본 데이터베이스 (<code>Database=postgres</code>)에 대한 하나의 명령을 실행, <code>CREATE DATABASE</code>의 의미, 테이블이 아닙니다. "database 이미 존재하는" 이외의 실패는 기록되지 않습니다, 던지지 않습니다, 그래서 <code>AppHost</code>는 테이블없이 녹색을 유지합니다.</li>
<li><strong>WithInitFiles</strong> 복사 파일 <code>/docker-entrypoint-initdb.d</code>로, Postgres는 Aspire의 <code>CREATE DATABASE</code> 이전에 <code>POSTGRES_DB</code> 내부의 데이터 디렉터리를 초기화 할 때만 실행됩니다. <code>POSTGRES_DB</code>가 <code>AddDatabase</code> 이름을 동등하면 작동하지만 <code>WithDataVolume()</code> 스키마가 처음 생성 된 모든 것을 유지한다.</li>
</ul>
<p><a href="https://aspire.dev/integrations/databases/efcore/migrations/">EF Core migrations</a>의 모양 Aspire를 사용하여 스키마와 출구를 적용하는 작은 프로젝트는 <code>WaitForCompletion</code>을 기다리고 있습니다. (<code>AddEFMigrations</code>는 <code>dotnet ef database update</code>에 쉘을 넣기 때문에 손으로 덮는 <code>tables_postgres.sql</code>를 실행할 수 없습니다.)</p>
<pre data-lang="csharp"><code>var migrations = builder.AddDotnetProject("migrations", "../Orders.Migrations/Orders.Migrations.csproj")
    .WithReference(quartzDb)
    .WaitFor(quartzDb);

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WaitForCompletion(migrations);</code></pre>
<p><code>WaitFor</code>은 서버가 <code>QRTZ_TRIGGERS</code>가 존재하지 않는 것을 증명합니다. Provisioning은이를 생산에서 대체하지 않습니다 : 그것은 DDL 권리를 필요로하고 기존의 schema를 앞으로 이동하지 않습니다. <code>database/migrations/</code>는 그, 3.x → 4.0 업그레이드는 여전히 필수입니다.</p>
<h2 id="health">건강</h2>
<p><code>MapDefaultEndpoints()</code>은 <code>/health</code>에서 더 이상 배선 없이 스케줄러의 체크를 제공합니다. <code>DisableHealthChecks</code>, 또는 <code>Quartz.Aspire</code>없이, 코어 패키지에서 등록 (웹 참조 필요 없음; <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">Hosted Services Integration</a> 참조) :</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz();</code></pre>
<p>대시보드에서 표시하려면, <code>AppHost</code>을 엔드포인트로 가십시오. 프로젝트는 HTTP를 제공해야 합니다.</p>
<pre data-lang="csharp"><code>builder.AddDotnetProject("api", "../Orders.Api/Orders.Api.csproj")
    .WithHttpHealthCheck("/health")
    .WithReference(quartzDb)
    .WaitFor(quartzDb);</code></pre>
<p>리소스에 <code>http</code> 또는 <code>https</code> 엔드포인트가 없는 경우(시작 프로필과 <code>WithHttpEndpoint()</code>가 모두 없는 경우) <code>AppHost</code>를 빌드하는 동안 <code>WithHttpHealthCheck</code>에서 예외가 발생합니다.</p>
<table>
<thead>
<tr>
<th>스케줄러</th>
<th>Quartz 보고서</th>
<th><code>/health</code> 답변</th>
<th>Dashboard 쇼에</th>
</tr>
</thead>
<tbody><tr>
<td>실행 및 그 저장소 답변</td>
<td>건강한 설명.</td>
<td>200</td>
<td>(주)</td>
</tr>
<tr>
<td>대기 중</td>
<td>Degraded</td>
<td><strong>200</strong></td>
<td>(주)</td>
</tr>
<tr>
<td>실행하지만, 저장 threw <code>SchedulerException</code>.</td>
<td>Unhealthy</td>
<td>503</td>
<td>실행 (Unhealthy)</td>
</tr>
<tr>
<td>생성하지만 결코 시작, 종료, 또는 종료</td>
<td>Unhealthy</td>
<td>503</td>
<td>실행 (Unhealthy)</td>
</tr>
</tbody></table>
<p>대기 보고서는 degraded : 건강한 시작하지 않는 스케줄러를 숨길 것입니다. 건강은 그것이 무슨 말을하는 노드를 제거 할 것입니다. 하지만 ASP.NET 코어 맵 <code>Degraded</code> ~ <strong>200</strong> 기본으로, <code>WithHttpHealthCheck</code>는 정확히 하나의 상태 코드 (200 다른 것을 통과하지 않는 한)를 허용하므로 HTTP 프로브는 <code>Running (Degraded)</code>을 표시 할 수 없습니다. 대기를 보시려면 <code>Degraded</code>에서 503로 맵을 표시하십시오.</p>
<pre data-lang="csharp"><code>app.MapHealthChecks("/health", new HealthCheckOptions
{
    ResultStatusCodes =
    {
        [HealthStatus.Healthy] = StatusCodes.Status200OK,
        [HealthStatus.Degraded] = StatusCodes.Status503ServiceUnavailable,
        [HealthStatus.Unhealthy] = StatusCodes.Status503ServiceUnavailable,
    },
});</code></pre>
<p>또는 <code>/health</code> 바디를 읽으십시오. 기본 작가가 집계 상태를 넣는 곳. <code>Quartz.Aspire</code> 맵은 아무 자체가 없습니다. <code>ResultStatusCodes</code>는 애플리케이션의 결정입니다.</p>
<h3 id="the-check-carries-no-tags">체크가 태그를 운반하지 않습니다</h3>
<p><code>/health</code>에 있지만 <code>/alive</code>는 <code>live</code> 태그만 유지하지만, 대기는 실명이 실패하지 않아야 합니다. 태그를 추가하려면, 체크를 다시 등록하는 것보다 옵션을 구성하십시오.</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzHealthCheckOptions&gt;(options =&gt; options.Tags.Add("live"));</code></pre>
<p>상태 검사 서비스를 만들 때 <code>IOptionsMonitor&lt;QuartzHealthCheckOptions&gt;</code>를 읽으므로 <code>AddQuartzPersistentStore</code>의 등록을 포함한 모든 <code>Configure</code> 호출이 반영됩니다. 이름을 지정한 스케줄러는 같은 이름으로 옵션을 설정하세요.</p>
<h3 id="a-worker-project-has-no-health-endpoint-at-all">노동자 프로젝트는 전혀 건강 endpoint가 없습니다</h3>
<p><code>MapDefaultEndpoints</code>은 <code>WebApplication</code>가 필요합니다. <code>Microsoft.NET.Sdk.Worker</code> 프로젝트에는 HTTP 서버가 없습니다. 그래서 <code>WithHttpHealthCheck</code>는 poll가 없습니다. Aspire의 자체 작업자 샘플이 이유와 문서에 대한 <code>MapDefaultEndpoints()</code> 건너뛰기. Quartz의 수정: SDK를 <code>Microsoft.NET.Sdk.Web</code>로 전환하고, <code>WebApplication.CreateBuilder</code>을 사용하며, 엔드포인트를 맵니다. 여전히 스케줄러만 호스트합니다.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

WebApplication app = builder.Build();

app.MapHealthChecks("/health");

app.Run();</code></pre>
<p><code>MapDefaultEndpoints()</code>지도 <code>/health</code> 및 <code>/alive</code>; <code>MapHealthChecks</code> 위의 첫 번째입니다. Aspire는 Microsoft / aspire #4045에 동일한 대답을 준. <a href="https://github.com/microsoft/aspire/issues/4045">↗ microsoft/aspire#4045</a></p>
<p>Kestrel없이 : <strong>AppHost</strong>에서 사용자 정의 <code>IHealthCheck</code>을 등록하고 <code>.WithHealthCheck("quartz-ready")</code>로 첨부하십시오. 데이터베이스를 직접 쿼리하고 <code>Degraded</code>로 리소스를보고 할 수 있는 유일한 경로입니다.</p>
<h3 id="servicedefaults-maps-both-endpoints-only-in-development"><code>ServiceDefaults</code> 맵은 개발 중에만 엔드포인트를 모두 맵니다</h3>
<p><code>MapDefaultEndpoints</code>는 보안을 위해 <code>IsDevelopment()</code>만 건강 엔드포인트를 맵으로 합니다. 잘 되는 지역; 배포, <code>WithHttpHealthCheck("/health")</code>는 404를 조사하는 것을 허용한다.</p>
<h2 id="logs">로그</h2>
<p>설정이 필요 없습니다. <code>ILoggerFactory</code>( 루프; 루프; 클러스터 관리자, misfire 핸들러, 드라이버 delegate 및 잠금 핸들러와 함께 작업 저장소를 통해 스케줄러 로그에 대한 모든 컨테이너 빌드; 스레드 풀, 작업 공장, 유형 로드러 및 인스턴스 ID 발전기 <code>Use*&lt;T&gt;()</code> 선택), <code>ServiceDefaults</code>는 <code>OpenTelemetry</code> 공급자를 넣어.</p>
<p>컨테이너 빌드가 주변 공장을 읽지 않았습니다. 리스너 또는 트리거를 구성, <code>CronTriggerImpl</code>, 정적 헬퍼 및 <code>Quartz.Jobs</code> 작업. 호스트의 공장 <code>LogProvider.SetLogProvider</code>에 한 번 포함; 마이그레이션 가이드를 참조하십시오. <a href="#/quartz-4.x/migration-guide#the-ambient-logger-factory-stays-ambient">↗ 주변의 로그 공장 주변을 파악합니다</a></p>
<p>루프는 <code>quartz.scheduler.name</code> 및 <code>quartz.scheduler.id</code>와 함께 실행하는 하나의 로깅 범위를 엽니다. <code>ServiceDefaults</code>는 <code>IncludeScopes = true</code>을 설정하므로 작업 라인 (시각을 통해 작업 흐름을 통해 범위가 흐릅니다)을 포함한 모든 라인에 속성이되고 대쉬보드의 고급 로그 필터는 선택할 수 있습니다. 프로세스가 여러 스케줄러를 실행할 때, logger 범주는 유형 이름만 있기 때문에. 4.3에서 <code>q.AddJobLogScope()</code>는 작업, 트리거 및 실행 인스턴스를 모든 라인에 실행합니다. 실행 당 로그 범위를 참조하십시오. <a href="#/quartz-4.x/tutorial/job-execution-middleware#a-log-scope-per-firing">↗ 회계 당 로그 범위</a></p>
<h2 id="what-the-dashboard-shows">대시보드 쇼가 무엇인지</h2>
<p><strong>Traces.</strong></p>
<ul>
<li>실행 당 1 <code>Quartz.Job.Execute</code> 스팬 (<code>ActivityKind.Internal</code>), 그리고 <code>Quartz.Job.Veto</code> 스팬 트리거 리스너가 거부 할 때.</li>
<li>세부 사항보기는 <code>quartz.job.name</code>, <code>quartz.job.group</code>, <code>quartz.trigger.name</code> 및 <code>quartz.trigger.group</code>을 보여줍니다. <code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code>, <code>quartz.job.type</code> 및 <code>quartz.fire.instance.id</code>은 전체 데이터를 샘플링 할 때만 나타납니다.</li>
<li>실패한 실행는 과실 상태 및 꼬리표 <code>error.type</code>를 놓습니다. 그것은 꺼지지 않는 예외 사건을 추가합니다. 각 <code>Quartz.Job.Execute</code> 경간은 <code>quartz.job.result</code>를 나릅니다. <a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">↗ 스팬 이벤트로 예외</a></li>
<li>저장 작업 당 한 <code>Quartz.JobStore.*</code> 스팬 (<code>Quartz.JobStore.AcquireNextTriggers</code>, <code>.TriggersFired</code>, <code>.ScheduleJob</code> 및 나머지), <code>ActivityKind.Client</code>, in-memory를 포함한 모든 저장소에서.</li>
</ul>
<p>미터 (Quartz 미터):</p>
<ul>
<li><code>quartz.job.execution.duration</code>, <strong>초</strong>의 히드로그램 (P50, P90, P99) 및 <code>quartz.job.execution.active</code>, 실행 작업의 최대 아래로 카운터로 출력. 둘 다 <code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code> 및 4개의 일을 나르고 ID 속성을 트리거를 두십시오; histogram는 실패에 <code>error.type</code>를 추가합니다, 그래서 실패 비율은 그 속성을 가진 그것의 조사입니다. <code>quartz.fire.instance.id</code>는 메트릭 속성이 아닙니다 (그것은 firing 당 독특합니다).</li>
<li><code>quartz.trigger.misfire</code>, <code>quartz.trigger.acquisition.duration</code>, <code>quartz.trigger.acquired</code>, <code>quartz.jobstore.operation.duration</code>, 지속적인 저장 계기 <code>quartz.trigger.due</code> 및 <code>quartz.trigger.due.age</code>, 클러스터화된 지속점 <code>quartz.cluster.checkin.duration</code> 및 <code>quartz.cluster.recovery.trigger</code>. 모든 <code>quartz.scheduler.id</code>를 수행하므로 하나의 노드에 필터링할 수 있습니다.</li>
</ul>
<p>전체 테이블: 관측 가능. <a href="#/quartz-4.x/packages/opentelemetry-integration">↗ 관측 가능성</a></p>
<h2 id="the-quartz-dashboard">Quartz 대시보드</h2>
<p>Aspire 대쉬보드는 원격 측정을 보여줍니다; Quartz 대쉬보드 쇼는 스케줄러를 구동합니다. 4.8에서 <code>AppHost</code>는 <a href="#/quartz-4.x/packages/aspire-hosting">Quartz.Aspire.Hosting</a>과 함께 실행합니다.</p>
<pre data-lang="shell"><code>dotnet add AppHost package Quartz.Aspire.Hosting
dotnet add Orders.Worker package Quartz.Dashboard.Agent</code></pre>
<p><code>Quartz.Aspire.Hosting</code>은 13.6.5 이상에 영감을 얻고, 17에서 실행합니다.</p>
<pre data-lang="csharp"><code>var dashboard = builder.AddQuartzDashboard("quartz-dashboard");

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WaitFor(quartzDb)
    .WithReference(dashboard);</code></pre>
<p>노동자는 endpoint, 토큰 및 이름 <code>WithReference(dashboard)</code> 세트를 읽는 1개의 선을 추가합니다:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // Endpoint, Token and Target come from Quartz:DashboardAgent - an Aspire AppHost's
    // WithReference(dashboard) sets them as Quartz__DashboardAgent__* environment variables.
    q.UseDashboardAgent();
});

builder.AddQuartzHostedService();</code></pre>
<ul>
<li><strong>대시보드의 URL은 로그인합니다.</strong> Aspire 대시보드의 리소스 목록에서 열기: 생성 된 관리자 토큰을 운반, <code>AppHost</code>의 비밀에 보관: <code>~/.aspire/secrets</code> 에 Aspire 17, 사용자 비밀 전에.</li>
<li>노동자는 밖으로 다이얼, 그래서 아무것도 대쉬보드에 대 한 기다립니다 및 노동자는 포트를 열 수 없습니다.</li>
<li>또는 대신 데이터베이스를 읽으십시오: <code>.WithAttachedStore(quartzDb)</code> 대시보드에 표시된 모든 스케줄러가, 노동자에 추가하지 않고. 스케줄러에 대한 다른 하나를 사용하거나 두 번 나열됩니다.</li>
<li>한 대쉬보드 복제 및 복제 작업자는 한 번에 한 복제를 표시; 제한을 참조하십시오. <a href="#/quartz-4.x/packages/aspire-hosting#limitations">↗ 제약 사항</a></li>
</ul>
<h2 id="what-aspire-does-not-do-for-you">Aspire가 당신을 위해하지 않는 것</h2>
<ul>
<li><strong>Clustering.</strong> <code>WithReplicas(2)</code>은 클러스터가 아닌 두 명의 근로자를 시작합니다. <code>UseClustering()</code>를 추가합니다. 각 복제는 호스트 이름과 타임 스탬프에서 구분된 <code>InstanceId</code>를 생성합니다. 노드는 자체 체크인 행과 불이 있는 트리거를 id로 찾습니다. <code>QuartzAspireSettings.Clustered</code> 통화 <code>UseClustering()</code>.</li>
<li>저장소 설정: 테이블 접두사, serializer, misfire 임계값, 잠금 전략. 참조 구성 참조. <a href="#/quartz-4.x/configuration/reference#persistent-job-store">↗ Persistent 작업 저장소</a></li>
<li>컨테이너를 넘어 시작 순서. <code>WaitFor</code>는 Quartz 테이블이 아닌 데이터베이스의 상태 검사를 기다립니다. 대신 이동 단계에 기다립니다.</li>
<li><strong>History.</strong> Aspire 대쉬보드는 세션의 메모리에 대한 원격 측정을 유지합니다. 지난 주 동안 실패한 작업에 대해서는 수집가에서 OTLP 수출을 점합니다. <code>ServiceDefaults</code>은 수출업자를 소유하므로 Quartz는 변경이 필요하지 않습니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 여기에는 Aspire-specific이 있습니다. <code>AddServiceDefaults()</code>은 템플릿이므로 <code>OpenTelemetry</code>를 구성하는 일반적인 호스트 애플리케이션에서 작동합니다. <a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a>는 Aspire없이 버전입니다. <code>AddQuartzPersistentStore</code>는 <code>ConnectionStrings:</code> 항목이 어디에서나 작동합니다.</p>
</blockquote>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/packages/aspire">Aspire Integration</a> - 모든 설정, 공급자 인스톱 테이블 및 전체 연결 사다리</li>
<li><a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a> - Quartz 대시보드는 <code>AppHost</code> 리소스로</li>
<li><a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a> - 스팬, 악기 및 속성</li>
<li><a href="#/quartz-4.x/operations">Operations</a> — Aspire 밖에 상태 검사, 그리고 그것이 무엇을하고 assert는하지 않는</li>
</ul>
`,
  en: `<p><a href="https://aspire.dev/">Aspire</a> (".NET Aspire" before Aspire 13) orchestrates a local application. Its
<strong>AppHost</strong> declares databases and projects and wires them together; <strong>ServiceDefaults</strong>, a project every
service references, turns on OpenTelemetry, health checks, service discovery and HTTP resilience.
<a href="https://www.nuget.org/packages/Quartz.Aspire"><code>Quartz.Aspire</code></a> connects a scheduler to both in one call:</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>Documented against <strong>Aspire 17</strong>. <code>Quartz.Aspire</code> needs no particular Aspire version, and <code>Quartz.Aspire.Hosting</code>
needs 13.6.5 or later. Settings, the provider table and the connection ladder are on the
<a href="#/quartz-4.x/packages/aspire">Aspire Integration</a> reference page. The scheduler needs no AppHost resource:
<code>Quartz.Aspire</code> only needs a named connection string, from anywhere. The Quartz.NET dashboard does have one, in
<a href="#/quartz-4.x/packages/aspire-hosting"><code>Quartz.Aspire.Hosting</code></a> (4.8); see <a href="#/quartz-4.x/how-tos/aspire#the-quartz-dashboard">The Quartz dashboard</a>.</p>
<h2 id="what-the-package-subscribes-for-you">What the package subscribes for you</h2>
<p>ServiceDefaults' OpenTelemetry pipeline subscribes to a fixed list (runtime, ASP.NET Core and <code>HttpClient</code>
metrics and traces, and the application's own <code>ActivitySource</code>), which does not include Quartz.
<code>AddQuartzPersistentStore</code>:</p>
<ul>
<li>calls <code>AddOpenTelemetry()</code> and adds Quartz's activity source and meter (both <code>"Quartz"</code>, constants in
<code>Quartz.Diagnostics</code>);</li>
<li>registers the scheduler's health check on the <code>IHealthChecksBuilder</code> that holds ServiceDefaults' <code>self</code>
check;</li>
<li>works before or after <code>AddServiceDefaults()</code>, because OpenTelemetry keeps one <code>TracerProvider</code> and one
<code>MeterProvider</code> per container and a second <code>AddOpenTelemetry()</code> composes with the first.</li>
</ul>
<p>With <code>DisableTracing</code> and <code>DisableMetrics</code> set, or without <code>Quartz.Aspire</code>, subscribe by hand:</p>
<pre data-lang="csharp"><code>builder.Services.AddOpenTelemetry()
    .WithTracing(tracing =&gt; tracing.AddSource(QuartzInstrumentation.ActivitySourceName))
    .WithMetrics(metrics =&gt; metrics.AddMeter(QuartzInstrumentation.MeterName));</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Do not add an exporter here
ServiceDefaults calls <code>UseOtlpExporter()</code> whenever <code>OTEL_EXPORTER_OTLP_ENDPOINT</code> is set, and the AppHost
sets it. Calling it twice, or combining it with a signal-specific <code>AddOtlpExporter()</code>, throws
<code>NotSupportedException</code>. For an application without ServiceDefaults, see
<a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a>.</p>
</blockquote>
<h2 id="the-apphost">The AppHost</h2>
<pre data-lang="shell"><code>dotnet new install Aspire.ProjectTemplates
dotnet new aspire-apphost -n AppHost
dotnet sln add AppHost/AppHost.csproj</code></pre>
<p><code>aspire-servicedefaults</code> creates the ServiceDefaults project. You need a <strong>container runtime</strong> (Docker
Desktop, Podman) and, from Aspire 17, the <strong>Aspire CLI</strong> from <a href="https://get.aspire.dev">get.aspire.dev</a>: it holds
the dashboard and the Developer Control Plane, and <code>dotnet run</code> on the AppHost hands the AppHost to <code>aspire run</code>.
Without an <code>aspire</code> on <code>PATH</code>, the build fetches the CLI with <code>dnx</code>. See
<a href="https://aspire.dev/get-started/first-app/">getting started</a>.</p>
<p>The AppHost is a <code>Microsoft.NET.Sdk</code> project with two packages, <code>Aspire.Hosting.AppHost</code> and
<code>Aspire.Hosting.Dotnet</code>. An Aspire 13 AppHost names <code>Aspire.AppHost.Sdk</code> instead, which Aspire 17 makes
obsolete (<code>ASPIRE012</code>); see <a href="https://aspire.dev/whats-new/upgrade-aspire/">upgrading</a>.</p>
<p>A Postgres server, a database, and the worker:</p>
<pre data-lang="csharp"><code>var builder = DistributedApplication.CreateBuilder(args);

var postgres = builder.AddPostgres("postgres")
    .WithDataVolume()
    .WithLifetime(ContainerLifetime.Persistent);

var quartzDb = postgres.AddDatabase("quartz");

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WaitFor(quartzDb);

builder.Build().Run();</code></pre>
<ul>
<li><code>AddDotnetProject</code> (Aspire 17) takes the worker's path, relative to the AppHost, and builds the worker before
starting it. On Aspire 13 the call is <code>AddProject&lt;Projects.Orders_Worker&gt;("orders")</code>, with a <code>ProjectReference</code>
to the worker; Aspire 17 makes it obsolete (<code>CS0618</code>).</li>
<li><code>AddDatabase("quartz")</code> names the resource and, with no second argument, the database.</li>
<li><code>WithReference</code> passes the connection string as <code>ConnectionStrings__quartz</code>, read as
<code>ConnectionStrings:quartz</code>: the AppHost name is the name the worker asks for.</li>
<li><code>WaitFor</code> holds the worker until Postgres is healthy.</li>
<li><code>WithDataVolume()</code> and <code>WithLifetime(ContainerLifetime.Persistent)</code> keep the database across restarts;
without them the job store starts empty every run.</li>
</ul>
<h2 id="the-worker">The worker</h2>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

builder.AddServiceDefaults();
builder.AddNpgsqlDataSource("quartz");

builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<ul>
<li><code>AddServiceDefaults</code> is your own code, generated by the template; it is generic over
<code>IHostApplicationBuilder</code>, so workers can use it.</li>
<li><code>AddNpgsqlDataSource</code> comes from <a href="https://www.nuget.org/packages/Aspire.Npgsql"><code>Aspire.Npgsql</code></a>, which
brings the Npgsql driver. It registers the unkeyed <code>DbDataSource</code> that <code>AddQuartzPersistentStore</code> looks
for.</li>
<li><strong>Register the data source first.</strong> <code>AddQuartzPersistentStore</code> sees only services registered before it.
The order of the three Quartz calls does not matter.</li>
</ul>
<pre data-lang="shell"><code>dotnet add package Aspire.Npgsql</code></pre>
<blockquote>
<p><strong>TIP</strong>  A working copy of all of this
<code>src/Quartz.Examples.Aspire.AppHost</code> and <code>src/Quartz.Examples.Aspire.Worker</code> in the
<a href="https://github.com/quartznet/quartznet/tree/main/src">Quartz.NET repository</a> are this page as two
projects. They are in the solution, so a call on this page that stops compiling fails the build.</p>
</blockquote>
<h3 id="without-an-apphost">Without an AppHost</h3>
<p><strong><code>Quartz.Aspire</code> does not need one.</strong> It references no <code>Aspire.*</code> package, and
<code>AddQuartzPersistentStore(name)</code> reads <code>ConnectionStrings:&lt;name&gt;</code> from any <code>IConfiguration</code> source, such
as <code>appsettings.json</code>:</p>
<pre data-lang="json"><code>{
  "ConnectionStrings": {
    "quartz": "Host=localhost;Database=quartz;Username=postgres;Password=postgres"
  }
}</code></pre>
<pre data-lang="csharp"><code>var builder = Host.CreateApplicationBuilder(args);

builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>You still get provider inference, <code>Aspire:Quartz:*</code> binding, per-scheduler sections, the health check,
telemetry and schema provisioning under <code>Development</code>. Reference the driver yourself
(<code>dotnet add package Npgsql</code>). An AppHost adds the container, connection string, startup order and
dashboard; the rest of this page assumes one.</p>
<h3 id="what-the-call-chose-and-how-to-choose-it-yourself">What the call chose, and how to choose it yourself</h3>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        options.InstanceName = "orders";
        options.GenerateInstanceId = true;
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(db =&gt; db.UseRegisteredDataSource = true);
        store.UseClustering();
    });
});

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<ul>
<li><code>UseRegisteredDataSource</code> resolves the container's one unkeyed <code>DbDataSource</code>. It is a
<code>DataSourceOptions</code> setting, like <code>ConnectionString</code> and <code>ConnectionStringName</code>, and wins over both.</li>
<li><code>UsePostgres</code> is still needed: it selects <code>PostgreSQLDelegate</code> and the Npgsql driver description (SQL and
parameter shape); the data source supplies connections.</li>
<li>Commands come from the data source's connections, so its type mappers, logging and multiplexing apply to
Quartz's statements. Prefer an existing <code>NpgsqlDataSource</code> to a connection string.</li>
<li><code>GenerateInstanceId</code> and <code>UseClustering</code> are for replicas; see
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a>. <code>UseClustering()</code> turns <code>GenerateInstanceId</code> on
when no <code>InstanceId</code> is set, and <code>settings.Clustered = true</code> calls <code>UseClustering()</code>. Nodes that all keep
the default <code>NON_CLUSTERED</code> id are not a cluster.</li>
</ul>
<h3 id="more-than-one-database">More than one database</h3>
<p><code>AddKeyedNpgsqlDataSource("quartz")</code> registers the <code>DbDataSource</code> under a service key, and
<code>AddQuartzPersistentStore("quartz")</code> looks for a keyed data source under <code>"quartz"</code> before an unkeyed one.
By hand, set <code>DataSourceServiceKey</code>, which implies <code>UseRegisteredDataSource</code>:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
    store.UsePostgres(db =&gt; db.DataSourceServiceKey = "quartz")));</code></pre>
<p>One scheduler has one store, so two databases usually means two schedulers. Name each with
<code>QuartzAspireSettings.SchedulerName</code>; see <a href="#/quartz-4.x/packages/aspire#more-than-one-scheduler">More than one scheduler</a>.</p>
<h3 id="sql-server-takes-the-connection-string-path">SQL Server takes the connection-string path</h3>
<p><code>Microsoft.Data.SqlClient</code> has no <code>DbDataSource</code>, and Aspire's SQL Server integration registers a scoped
<code>SqlConnection</code>, so <code>UseRegisteredDataSource</code> would fail at first use. Read the connection string by name
(only <code>WithReference</code> is needed, no client integration):</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
    store.UseSqlServer(db =&gt; db.ConnectionStringName = "quartz")));</code></pre>
<p><code>AddQuartzPersistentStore</code> does this automatically for SQL Server and skips the data-source probe. The same
shape works for Postgres when there is no data source to share.</p>
<h2 id="getting-the-tables-there">Getting the tables there</h2>
<p>Quartz never migrates its schema. Production runs the scripts in
<a href="https://github.com/quartznet/quartznet/tree/main/database/tables"><code>database/tables</code></a>; see
<a href="#/quartz-4.x/db/">Database Schema</a>. For development, <code>store.ProvisionSchema()</code> (4.0+) creates what is missing at
start. <code>AddQuartzPersistentStore</code> chooses from <code>builder.Environment</code>:</p>
<table>
<thead>
<tr>
<th>Environment</th>
<th><code>SchemaProvisioning</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Development</code></td>
<td><code>CreateIfMissing</code></td>
</tr>
<tr>
<td>any other</td>
<td><code>Validate</code> (the default); the scheduler's account usually cannot, and should not, run DDL</td>
</tr>
</tbody></table>
<p>See <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">Creating the schema</a>. To choose explicitly, set
<code>QuartzAspireSettings.SchemaProvisioning</code> (the same three-valued <code>SchemaProvisioning</code>):</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore(
    "quartz",
    settings =&gt; settings.SchemaProvisioning = SchemaProvisioning.CreateIfMissing);</code></pre>
<p>A value set on the store itself, through <code>ConfigureStore</code> or <code>Quartz:JobStore:SchemaProvisioning</code>, wins:</p>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
    store.ConfigureStore(options =&gt; options.SchemaProvisioning = SchemaProvisioning.None)));</code></pre>
<p><code>Validate</code> cannot be set that way, because an unconfigured store already holds it; set
<code>SchemaProvisioning = SchemaProvisioning.Validate</code> on <code>QuartzAspireSettings</code>. <code>SchemaProvisioning.None</code>
skips the startup check, which the old <code>bool</code> could not.</p>
<p>Aspire's hooks do not apply a production schema. <code>AddDatabase</code> creates the <em>database</em> (on the server's
<code>ResourceReadyEvent</code>), but:</p>
<ul>
<li><strong><code>WithCreationScript</code></strong> runs one command against the <strong>server's</strong> default database
(<code>Database=postgres</code>), meant for <code>CREATE DATABASE</code>, not tables. A failure other than "database already
exists" is logged, not thrown, so the AppHost stays green with no tables.</li>
<li><strong><code>WithInitFiles</code></strong> copies files into <code>/docker-entrypoint-initdb.d</code>, which Postgres runs only when it
first initializes its data directory, inside <code>POSTGRES_DB</code>, before Aspire's <code>CREATE DATABASE</code>. It works if
<code>POSTGRES_DB</code> equals the <code>AddDatabase</code> name, but with <code>WithDataVolume()</code> the schema stays at whatever the
first run created.</li>
</ul>
<p>Use the shape Aspire teaches for
<a href="https://aspire.dev/integrations/databases/efcore/migrations/">EF Core migrations</a>: a small project that
applies the schema and exits, awaited with <code>WaitForCompletion</code>. (<code>AddEFMigrations</code> shells out to
<code>dotnet ef database update</code>, so it cannot run a hand-written <code>tables_postgres.sql</code>.)</p>
<pre data-lang="csharp"><code>var migrations = builder.AddDotnetProject("migrations", "../Orders.Migrations/Orders.Migrations.csproj")
    .WithReference(quartzDb)
    .WaitFor(quartzDb);

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WaitForCompletion(migrations);</code></pre>
<p><code>WaitFor</code> alone only proves the server is up, not that <code>QRTZ_TRIGGERS</code> exists. Provisioning does not replace
this in production: it needs DDL rights, and does not move an existing schema forward. <code>database/migrations/</code>
does that, and the 3.x → 4.0 upgrade is still mandatory.</p>
<h2 id="health">Health</h2>
<p><code>MapDefaultEndpoints()</code> serves the scheduler's check from <code>/health</code> with no further wiring. With
<code>DisableHealthChecks</code>, or without <code>Quartz.Aspire</code>, register it from the core package (no web reference
needed; see <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">Hosted Services Integration</a>):</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz();</code></pre>
<p>To show it in the dashboard, point the AppHost at the endpoint; the project must serve HTTP:</p>
<pre data-lang="csharp"><code>builder.AddDotnetProject("api", "../Orders.Api/Orders.Api.csproj")
    .WithHttpHealthCheck("/health")
    .WithReference(quartzDb)
    .WaitFor(quartzDb);</code></pre>
<p><code>WithHttpHealthCheck</code> throws while the AppHost is built if the resource has no <code>http</code> or <code>https</code> endpoint
(no launch profile, no <code>WithHttpEndpoint()</code>).</p>
<table>
<thead>
<tr>
<th>Scheduler</th>
<th>Quartz reports</th>
<th><code>/health</code> answers</th>
<th>Dashboard shows</th>
</tr>
</thead>
<tbody><tr>
<td>Running, and its store answers</td>
<td>Healthy</td>
<td>200</td>
<td>Running</td>
</tr>
<tr>
<td>In standby</td>
<td>Degraded</td>
<td><strong>200</strong></td>
<td>Running</td>
</tr>
<tr>
<td>Running, but the store threw <code>SchedulerException</code></td>
<td>Unhealthy</td>
<td>503</td>
<td>Running (Unhealthy)</td>
</tr>
<tr>
<td>Created but never started, shutting down, or shut down</td>
<td>Unhealthy</td>
<td>503</td>
<td>Running (Unhealthy)</td>
</tr>
</tbody></table>
<p>Standby reports degraded: healthy would hide a scheduler that never started, unhealthy would remove a node
doing what it was told. But ASP.NET Core maps <code>Degraded</code> to <strong>200</strong> by default, and <code>WithHttpHealthCheck</code>
accepts exactly one status code (200 unless you pass another), so an HTTP probe can never show
<code>Running (Degraded)</code>. To make standby visible, map <code>Degraded</code> to 503, which shows it as unhealthy:</p>
<pre data-lang="csharp"><code>app.MapHealthChecks("/health", new HealthCheckOptions
{
    ResultStatusCodes =
    {
        [HealthStatus.Healthy] = StatusCodes.Status200OK,
        [HealthStatus.Degraded] = StatusCodes.Status503ServiceUnavailable,
        [HealthStatus.Unhealthy] = StatusCodes.Status503ServiceUnavailable,
    },
});</code></pre>
<p>Or read the <code>/health</code> body, where the default writer puts the aggregate status. <code>Quartz.Aspire</code> maps
nothing itself: <code>ResultStatusCodes</code> is the application's decision.</p>
<h3 id="the-check-carries-no-tags">The check carries no tags</h3>
<p>So it is in <code>/health</code> but not <code>/alive</code>, which keeps only checks tagged <code>live</code>; standby should not fail
liveness. To add a tag, configure the options rather than registering the check again:</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzHealthCheckOptions&gt;(options =&gt; options.Tags.Add("live"));</code></pre>
<p>The registration reads <code>IOptionsMonitor&lt;QuartzHealthCheckOptions&gt;</code> when the health-check service is
built, so any <code>Configure</code> call reaches it, including for <code>AddQuartzPersistentStore</code>'s registration. For a
named scheduler, configure the options under its name.</p>
<h3 id="a-worker-project-has-no-health-endpoint-at-all">A worker project has no health endpoint at all</h3>
<p><code>MapDefaultEndpoints</code> needs a <code>WebApplication</code>; a <code>Microsoft.NET.Sdk.Worker</code> project has no HTTP server, so
<code>WithHttpHealthCheck</code> has nothing to poll. Aspire's own worker samples skip <code>MapDefaultEndpoints()</code> for this
reason and document no fix. Quartz's fix: switch the SDK to <code>Microsoft.NET.Sdk.Web</code>, use
<code>WebApplication.CreateBuilder</code>, and map the endpoint. The application still hosts only the scheduler.</p>
<pre data-lang="csharp"><code>WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);

WebApplication app = builder.Build();

app.MapHealthChecks("/health");

app.Run();</code></pre>
<p><code>MapDefaultEndpoints()</code> maps <code>/health</code> and <code>/alive</code>; the <code>MapHealthChecks</code> above is the first. Aspire gave
the same answer on <a href="https://github.com/microsoft/aspire/issues/4045">microsoft/aspire#4045</a>.</p>
<p>Without Kestrel: register a custom <code>IHealthCheck</code> in the <strong>AppHost</strong> and attach it with
<code>.WithHealthCheck("quartz-ready")</code>. It queries the database directly, and is the only route that can report
a resource as <code>Degraded</code>.</p>
<h3 id="servicedefaults-maps-both-endpoints-only-in-development">ServiceDefaults maps both endpoints only in development</h3>
<p><code>MapDefaultEndpoints</code> maps its health endpoints only when <code>IsDevelopment()</code>, for security. Locally that is
fine; deployed, <code>WithHttpHealthCheck("/health")</code> polls a 404 wherever that guard applies.</p>
<h2 id="logs">Logs</h2>
<p>No setup is needed. Everything the container builds for a scheduler logs through its <code>ILoggerFactory</code> (the
loop; the job store with its cluster manager, misfire handler, driver delegate and lock handler; the thread
pool, job factory, type loader and instance id generator that <code>Use*&lt;T&gt;()</code> chose), and ServiceDefaults has
put an OpenTelemetry provider on it.</p>
<p>Types no container builds read the ambient factory: a listener or trigger you constructed, <code>CronTriggerImpl</code>,
the static helpers, and the jobs in <code>Quartz.Jobs</code>. Forward the host's factory to
<code>LogProvider.SetLogProvider</code> once to include them; see the
<a href="#/quartz-4.x/migration-guide#the-ambient-logger-factory-stays-ambient">migration guide</a>.</p>
<p>The loop opens one logging scope for its run with <code>quartz.scheduler.name</code> and <code>quartz.scheduler.id</code>.
ServiceDefaults sets <code>IncludeScopes = true</code>, so they become attributes on every line, including job lines
(the scope flows through the execution context captured at dispatch), and the dashboard's advanced log
filter can select on them. That matters when a process runs several schedulers, because the logger category
is only a type name. From 4.3, <code>q.AddJobLogScope()</code> adds the job, trigger and fire instance to every line a
firing logs; see <a href="#/quartz-4.x/tutorial/job-execution-middleware#a-log-scope-per-firing">A log scope per firing</a>.</p>
<h2 id="what-the-dashboard-shows">What the dashboard shows</h2>
<p><strong>Traces.</strong></p>
<ul>
<li>One <code>Quartz.Job.Execute</code> span per firing (<code>ActivityKind.Internal</code>), and a <code>Quartz.Job.Veto</code> span when a
trigger listener refuses.</li>
<li><strong>View details</strong> shows <code>quartz.job.name</code>, <code>quartz.job.group</code>, <code>quartz.trigger.name</code> and
<code>quartz.trigger.group</code>. <code>quartz.scheduler.name</code>, <code>quartz.scheduler.id</code>, <code>quartz.job.type</code> and
<code>quartz.fire.instance.id</code> appear only when the span is sampled for full data.</li>
<li>A failed firing sets error status and tags <code>error.type</code>. It adds an exception event unless
<a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">turned off</a>. Every
<code>Quartz.Job.Execute</code> span carries <code>quartz.job.result</code>.</li>
<li>One <code>Quartz.JobStore.*</code> span per store operation (<code>Quartz.JobStore.AcquireNextTriggers</code>, <code>.TriggersFired</code>,
<code>.ScheduleJob</code> and the rest), <code>ActivityKind.Client</code>, from every store including in-memory.</li>
</ul>
<p><strong>Metrics</strong> (the <code>Quartz</code> meter):</p>
<ul>
<li><code>quartz.job.execution.duration</code>, a histogram in <strong>seconds</strong> (charted as P50, P90, P99), and
<code>quartz.job.execution.active</code>, an up-down counter of running jobs. Both carry <code>quartz.scheduler.name</code>,
<code>quartz.scheduler.id</code> and the four job and trigger identity attributes; the histogram adds <code>error.type</code>
on failure, so the failure rate is its count with that attribute. <code>quartz.fire.instance.id</code> is not a
metric attribute (it is unique per firing).</li>
<li><code>quartz.trigger.misfire</code>, <code>quartz.trigger.acquisition.duration</code>, <code>quartz.trigger.acquired</code>,
<code>quartz.jobstore.operation.duration</code>, on a persistent store the gauges <code>quartz.trigger.due</code> and
<code>quartz.trigger.due.age</code>, and on a clustered persistent store <code>quartz.cluster.checkin.duration</code> and
<code>quartz.cluster.recovery.trigger</code>. All carry <code>quartz.scheduler.id</code>, so you can filter to one node.</li>
</ul>
<p>Full tables: <a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a>.</p>
<h2 id="the-quartz-dashboard">The Quartz dashboard</h2>
<p>The Aspire dashboard shows telemetry; the Quartz dashboard shows and drives the schedulers. From 4.8 the AppHost
runs it with <a href="#/quartz-4.x/packages/aspire-hosting"><code>Quartz.Aspire.Hosting</code></a>:</p>
<pre data-lang="shell"><code>dotnet add AppHost package Quartz.Aspire.Hosting
dotnet add Orders.Worker package Quartz.Dashboard.Agent</code></pre>
<p><code>Quartz.Aspire.Hosting</code> needs Aspire 13.6.5 or later, and runs on 17.</p>
<pre data-lang="csharp"><code>var dashboard = builder.AddQuartzDashboard("quartz-dashboard");

builder.AddDotnetProject("orders", "../Orders.Worker/Orders.Worker.csproj")
    .WithReference(quartzDb)
    .WaitFor(quartzDb)
    .WithReference(dashboard);</code></pre>
<p>The worker adds one line, which reads the endpoint, token and name <code>WithReference(dashboard)</code> sets:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =&gt;
{
    // Endpoint, Token and Target come from Quartz:DashboardAgent - an Aspire AppHost's
    // WithReference(dashboard) sets them as Quartz__DashboardAgent__* environment variables.
    q.UseDashboardAgent();
});

builder.AddQuartzHostedService();</code></pre>
<ul>
<li><strong>The dashboard's URL signs you in.</strong> Open it from the Aspire dashboard's resource list: it carries a generated
administrator token, kept in the AppHost's secrets: <code>~/.aspire/secrets</code> on Aspire 17, user secrets before.</li>
<li><strong>The worker dials out</strong>, so nothing waits for the dashboard and the worker opens no port.</li>
<li><strong>Or read the database instead</strong>: <code>.WithAttachedStore(quartzDb)</code> on the dashboard shows every scheduler in it,
with nothing added to the workers. Use one or the other for a scheduler, or it is listed twice.</li>
<li><strong>One dashboard replica</strong>, and a worker with replicas is shown one replica at a time; see
<a href="#/quartz-4.x/packages/aspire-hosting#limitations">the limitations</a>.</li>
</ul>
<h2 id="what-aspire-does-not-do-for-you">What Aspire does not do for you</h2>
<ul>
<li><strong>Clustering.</strong> <code>WithReplicas(2)</code> starts two workers, not a cluster. Add <code>UseClustering()</code>. Each replica
then generates a distinct <code>InstanceId</code> from the host name and a timestamp, unless you set one. A node
finds its own check-in row and fired triggers by that id. <code>QuartzAspireSettings.Clustered</code> calls
<code>UseClustering()</code>.</li>
<li><strong>Store settings</strong>: table prefix, serializer, misfire threshold, lock strategy. See
<a href="#/quartz-4.x/configuration/reference#persistent-job-store">Configuration Reference</a>.</li>
<li><strong>Startup order beyond the container.</strong> <code>WaitFor</code> waits for the database's health check, not the Quartz
tables; wait for your migration step instead.</li>
<li><strong>History.</strong> The Aspire dashboard keeps telemetry in memory for the session. For last week's failed job,
point the OTLP export at a collector; ServiceDefaults owns the exporter, so Quartz needs no change.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
Nothing here is Aspire-specific. <code>AddServiceDefaults()</code> is a template you own, so this works in any
generic-host application that configures OpenTelemetry; <a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a>
is the version without Aspire. <code>AddQuartzPersistentStore</code> works anywhere a <code>ConnectionStrings:</code> entry does.</p>
</blockquote>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/packages/aspire">Aspire Integration</a> — every setting, the provider-inference table, and the
connection ladder in full</li>
<li><a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a> — the Quartz dashboard as an AppHost resource</li>
<li><a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a> — the spans, instruments and attributes</li>
<li><a href="#/quartz-4.x/operations">Operations</a> — the health check outside Aspire, and what it does and does not assert</li>
</ul>
`
})
