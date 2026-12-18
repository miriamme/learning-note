// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/aspire", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Aspire">Quartz.Aspire</a>는 <a href="https://aspire.dev/">Aspire</a>에 대한 <code>Quartz.NET</code> 클라이언트 통합입니다. 한 호출은 지속 가능한 작업 저장소에 Aspire 연결 이름을 회전 :</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>전화:</p>
<ol>
<li><code>AppHost</code>가 <code>quartz</code>라는 이름으로 주입한 연결 문자열을 읽습니다.</li>
<li>데이터베이스를 삽입하고 드라이버 delegate를 선택합니다.</li>
<li>컨테이너에 <code>DbDataSource</code> 이미에서 연결이 걸립니다.</li>
<li>스케줄러의 상태 검사를 등록합니다.</li>
<li>Quartz의 활동 소스와 <code>OpenTelemetry</code> 파이프라인 <code>AddServiceDefaults()</code>에 미터를 추가합니다.</li>
</ol>
<p>레시피 (<code>AppHost</code>, 대시보드, 각 단계는 손으로 작성)는 Aspire에서 Quartz를 실행합니다. 모든 저장소 설정은 <a href="#/quartz-4.x/tutorial/job-stores">작업 저장소</a>과 구성 참조입니다. <code>Quartz.NET</code> 대쉬보드는 <code>AppHost</code> 리소스로 호스팅 통합, <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>입니다. <a href="#/quartz-4.x/how-tos/aspire">↗ Aspire에서 Quartz 실행하기</a> <a href="#/quartz-4.x/configuration/reference#persistent-job-store">↗ Persistent 작업 저장소</a></p>
<blockquote>
<p><strong>TIP</strong> Quartz 4.0 이상 필요, 그리고 특정 Aspire 버전. <strong>Aspire 17</strong>에 대해 문서화.</p>
</blockquote>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Aspire</code></pre>
<p>애플리케이션은 여전히 Aspire없이 데이터베이스의 ADO.NET 드라이버를 참조합니다. <code>Npgsql</code> for <code>PostgreSQL</code>, <code>Microsoft.Data.SqlClient</code> for SQL Server 등 (전체 테이블). <code>Aspire.Npgsql</code>와 같은 Aspire 클라이언트 통합은 드라이버를 가져옵니다; 구성에서 연결 문자열을 읽는 작업자는 추가해야 합니다 : <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">↗ 지속 가능한 저장소을 구성하는 설명</a></p>
<pre data-lang="shell"><code>dotnet add package Npgsql</code></pre>
<p>패키지에는 <code>Aspire.*</code> 패키지 참조가 없습니다. <code>IHostApplicationBuilder</code>는 전체 계약입니다. Aspire의 릴리스 캐비티에 연결되지 않고 <code>ConnectionStrings:</code> 항목과 함께 일반적인 호스트 애플리케이션에 작동합니다. <code>Aspire.Npgsql</code> 17.0.0에는 <code>Aspire.*</code> 의존성 없습니다.</p>
<h2 id="the-call">전화 번호</h2>
<pre data-lang="csharp"><code>public static IHostApplicationBuilder AddQuartzPersistentStore(
    this IHostApplicationBuilder builder,
    string connectionName,
    Action&lt;QuartzAspireSettings&gt;? configureSettings = null);</code></pre>
<p><code>connectionName</code>은 데이터베이스 리소스의 <code>AppHost</code>의 이름입니다. 연결 문자열은 <code>ConnectionStrings:&lt;connectionName&gt;</code> 아래에 도착하며 키 <code>DbDataSource</code>는 서비스 키로 사용할 것입니다.</p>
<ul>
<li><strong>첨가제 및 주문에 따라.</strong> <code>ConfigureAllQuartzSchedulers</code>을 통해 저장소이 참여하므로 <code>AddQuartz</code> 전이나 전화를받을 수 있습니다. <code>AddQuartz</code>는 Quartz 구성 섹션을 읽고 스케줄러를 구성합니다.</li>
<li>1개의 주문 문제: <code>DbDataSource</code>를 먼저 등록하는 클라이언트 통합을 호출합니다. 연결 소스는 이 호출에서 결정됩니다. 서비스 컬렉션에 대해 그 다음입니다.</li>
</ul>
<h2 id="settings">Settings</h2>
<p><code>QuartzAspireSettings</code>은 Aspire 연결에서 다음과 같은 것을 다룹니다. <code>Quartz:Scheduler</code>, <code>Quartz:JobStore</code> 및 나머지는 <code>AddQuartz</code>를 통해 여전히 적용됩니다.</p>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>타입</th>
<th>기본값</th>
<th>결정하는 것</th>
</tr>
</thead>
<tbody><tr>
<td><code>ConnectionString</code></td>
<td><code>string?</code></td>
<td><code>ConnectionStrings:&lt;name&gt;</code></td>
<td>연결 문자열, 하나의 Aspire 주사되지 않을 때</td>
</tr>
<tr>
<td><code>Provider</code></td>
<td><code>string?</code></td>
<td>연결 문자열에서 inferred</td>
<td>ADO.NET 드라이버가 데이터베이스에 도달하는 것</td>
</tr>
<tr>
<td><code>SchedulerName</code></td>
<td><code>string?</code></td>
<td>컨테이너의 모든 스케줄러</td>
<td>이 저장소이 속한 일정</td>
</tr>
<tr>
<td><code>TablePrefix</code></td>
<td><code>string?</code></td>
<td><code>AdoJobStoreOptions.TablePrefix</code>이 이미 가지고있는 것</td>
<td>Quartz 테이블 이름에 접두사</td>
</tr>
<tr>
<td><code>SchemaProvisioning</code></td>
<td><code>SchemaProvisioning?</code></td>
<td>unset: <code>Development</code>의 다른 어떤 다른 사람의 밑에 창조하십시오</td>
<td>저장소은 시작에 스키마에 대해</td>
</tr>
<tr>
<td><code>Clustered</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>데이터베이스에 클러스터를 가입, 인스턴스 ID를 deriving</td>
</tr>
<tr>
<td><code>DisableHealthChecks</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>스케줄러의 건강 체크를 취소</td>
</tr>
<tr>
<td><code>DisableTracing</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>Quartz 활동 소스를 취소하는 설명.</td>
</tr>
<tr>
<td><code>DisableMetrics</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>Quartz 미터를 취소하는 것</td>
</tr>
</tbody></table>
<ul>
<li>플래그는 Aspire가 권장 값을 보유하기 위해 신선한 설정 인스턴스 (부동부 섹션이 무엇인지)를 요구하기 때문에 <code>Disable*</code>입니다. unbound <code>bool</code>는 <code>false</code>입니다. 첫 번째 파티 통합은 Aspire 8.0부터이 철자법을 사용했습니다.</li>
<li><code>SchemaProvisioning</code>은 권장 값이 환경에 따라 달라지기 때문에 무효합니다. "환경을"이라고 정의하지 마십시오. <code>AdoJobStoreOptions.SchemaProvisioning</code>와 동일한 enum입니다.</li>
<li>기존 구성을 설정하지 않습니다. <code>TablePrefix</code>은 <code>Quartz:JobStore:TablePrefix</code> 또는 이전 <code>ConfigureStore</code> 세트를 유지하지 않습니다. <code>Clustered = false</code>는 <code>Quartz:JobStore:Clustering:Enabled</code> 또는 <code>UseClustering()</code> 이미 클러스터를 갖는 스케줄러가 없습니다.</li>
</ul>
<h3 id="where-the-settings-come-from">설정이 어디에서 왔는지</h3>
<p>각 소스는 1 전에 배웁니다:</p>
<ol>
<li><code>Aspire:Quartz</code>: 신청에 있는 각 Quartz 연결.</li>
<li><code>Aspire:Quartz:&lt;connectionName&gt;</code>: 그 연결만.</li>
<li><code>ConnectionStrings:&lt;connectionName&gt;</code>: <code>ConnectionString</code>를 공급, 현재 때.</li>
<li><code>configureSettings</code> 콜백.</li>
</ol>
<p>모든 첫 번째 클라이언트 통합이 순서를 사용합니다. <code>ConnectionStrings:&lt;name&gt;</code>은 <code>AppHost</code>의 <code>WithReference</code> 주사되는 것을 의미합니다. 따라서 <code>appsettings.json</code>의 stale <code>ConnectionString</code>를 이길 수 있습니다.</p>
<p>하나의 데이터베이스로 외부 섹션만 필요합니다.</p>
<pre data-lang="json"><code>{
  "Aspire": {
    "Quartz": {
      "Provider": "Npgsql",
      "Clustered": true
    }
  }
}</code></pre>
<p>두 개로, 내부 섹션은 그들이 오버랩을 승리 :</p>
<pre data-lang="json"><code>{
  "Aspire": {
    "Quartz": {
      "Clustered": true,
      "TablePrefix": "QRTZ_",
      "orders-db": { "SchedulerName": "orders" },
      "billing-db": { "SchedulerName": "billing", "TablePrefix": "BILLING_QRTZ_" }
    }
  }
}</code></pre>
<p>두 저장소 모두 클러스터링; 청구서 만 <code>BILLING_QRTZ_</code> 테이블을 읽습니다.</p>
<p>부호 overrides 둘 다:</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz", settings =&gt;
{
    settings.Provider = DataSourceOptions.Providers.Npgsql;
    settings.Clustered = true;
});</code></pre>
<p>패키지는 <code>buildTransitive</code> 대상 파일에 의해 유선 된 그것의 루트에서 <code>ConfigurationSchema.json</code>을 발송하므로 IDE는 <code>appsettings.json</code>의 <code>Aspire</code> 섹션을 완료하고 검증합니다. 테스트에 의해 설정 유형에 손으로 잡고, <code>Aspire</code>의 발전기 (<a href="https://github.com/microsoft/aspire/issues/3309">microsoft/aspire#3309</a>)는 결코 배송되지 않았습니다.</p>
<h2 id="which-database-the-connection-string-is-for">어떤 데이터베이스 연결 문자열이</h2>
<p>unset, <code>Provider</code>는 연결 문자열의 키워드에서 inferred. <code>DbConnectionStringBuilder</code>(never substring- matching)과 묶어 공간과 밑줄 없이 비교해 <code>User ID</code>, <code>userid</code>, <code>User_Id</code>는 하나의 키워드입니다.</p>
<table>
<thead>
<tr>
<th>공급자</th>
<th>연결 문자열 때 Inferred</th>
</tr>
</thead>
<tbody><tr>
<td><code>Npgsql</code></td>
<td><code>Host</code>과 <code>Database</code>, <code>Uid</code>가 없습니다.</td>
</tr>
<tr>
<td><code>SqlServer</code></td>
<td>서버 키워드1 및 <code>Initial Catalog</code>, <code>Database</code>, <code>Integrated Security</code>, <code>Trusted_Connection</code> 중 하나가 있습니다. <code>Port</code> 또는 <code>Host</code>가 없습니다.</td>
</tr>
<tr>
<td><code>MySqlConnector</code></td>
<td>서버 키워드1 하지만 <code>Host</code>, 플러스 <code>Port</code> 및 <code>Uid</code>, <code>User Id</code>, <code>Username</code>, <code>User</code>의 하나</td>
</tr>
<tr>
<td><code>SQLite-Microsoft</code></td>
<td><code>:memory:</code> <code>Data Source</code> 또는 <code>.db</code>, <code>.db3</code>, <code>.sqlite</code>, <code>.sqlite3</code>에서 종료; 또는 <code>Mode=Memory</code>을 가지고</td>
</tr>
<tr>
<td><code>OracleODPManaged</code></td>
<td>TNS descriptor 또는 EZ-connect <code>host:port/service</code>, <code>Host</code> 또는 <code>Port</code>를 붙드는 <code>Data Source</code>가 있습니다.</td>
</tr>
</tbody></table>
<p>1 <code>Server</code>, <code>Data Source</code>, <code>Address</code>, <code>Addr</code> 또는 <code>Network Address</code>. <code>Microsoft.Data.SqlClient</code>는 <code>Port</code> 또는 <code>Host</code>을 허용하지 않습니다.</p>
<blockquote class="warn">
<p>주위 또는 인식되지 않은 문자열을 경고하는 것은 Zero 또는 두 경기가 <code>SchedulerConfigException</code>을 시작으로 던졌습니다. <code>QuartzAspireSettings.Provider</code> 및 <code>DataSourceOptions.Providers</code>. 추측 대신 데이터베이스가 실행할 수 없는 스케줄러를 시작하게 될 것입니다.</p>
</blockquote>
<ul>
<li>8개의 배송 공급자 이름의 세는 결코 인페드가 아닙니다. <code>MySql</code>과 <code>SQLite</code>는 <code>MySqlConnector</code> 및 <code>SQLite-Microsoft</code>와 같은 문자열을 허용하고, Firebird 문자열은 다른 여러 다른 사람처럼 보입니다. <code>Provider</code>에서 이름을 따서 붙여 넣으십시오.</li>
<li>공급자 이름은 Quartz <code>UseGenericDatabase</code>에 대한 설명이 없습니다 : 일반 SQL 방언, 애플리케이션의 등록 <code>DbMetadataFactory</code>의 설명과 함께. 새로운 데이터베이스에 대한 드라이버 Delegate를 참조하십시오. <a href="#/quartz-4.x/how-tos/dialect-delegate">↗ 새 데이터베이스용 드라이버 델리게이트</a></li>
<li>인식되지 않음 (<code>Provider</code>): <code>Host=</code> 및 <code>Username=</code>로 작성된 <code>MySQL</code> 문자열 및 SQL Server 인스턴스 이름과 같은 보이는 Oracle TNS 별 (<code>Data Source=orcl</code>).</li>
</ul>
<h2 id="where-connections-come-from">연결이 어디에서 왔는지</h2>
<p>패키지는 <code>DataSourceOptions</code>에 한 연결 설정 설정. 첫 번째 일치 행 승리:</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>저장소이 구성 된 설명입니다</th>
</tr>
</thead>
<tbody><tr>
<td>공급자는 <code>SqlServer</code>입니다.</td>
<td><code>ConnectionString</code>과 <code>ConnectionStringName</code> (Provid 없음)</td>
</tr>
<tr>
<td><code>connectionName</code>의 키 <code>DbDataSource</code></td>
<td><code>DataSourceServiceKey = connectionName</code></td>
</tr>
<tr>
<td>An unkeyed <code>DbDataSource</code></td>
<td><code>UseRegisteredDataSource = true</code></td>
</tr>
<tr>
<td>다른 것</td>
<td><code>ConnectionString</code>과 <code>ConnectionStringName</code></td>
</tr>
</tbody></table>
<p><code>builder.AddKeyedNpgsqlDataSource("quartz")</code>은 두 번째 행과 <code>builder.AddNpgsqlDataSource("quartz")</code>를 세 번째로 제공합니다. 둘 다 Singleton <code>System.Data.Common.DbDataSource</code>를, 서비스 유형 조사했습니다. 키 입력 소스는 두 개의 데이터베이스가 둘 다 컨테이너의 하나 개의 unkeyed 데이터 소스가 될 수 없기 때문에 사용됩니다.</p>
<ul>
<li>데이터 소스는 선호됩니다. 명령은 연결에 의해 만들어져 있으므로, 타입 매퍼, 로깅 및 연결 다중화는 Quartz의 문에 적용합니다.</li>
<li>연결 문자열 경로는 드라이버의 연결, 명령 및 매개 변수 유형으로 <code>AddQuartzPersistentStore</code>가 <code>[RequiresUnreferencedCode]</code>를 운반하는 이유입니다.</li>
<li><strong>SQL Server는 데이터 소스를 사용하지 않습니다.</strong> <code>Microsoft.Data.SqlClient</code>에는 <code>DbDataSource</code> 구현이 없으며 Aspire의 SQL Server 통합은 범위 <code>SqlConnection</code>를 등록합니다. 프로브는 다른 데이터베이스의 데이터 소스, 또는 아무도 찾을 수 있으며, 첫 번째 사용에서 실패합니다.</li>
</ul>
<h2 id="what-happens-to-the-schema">schema에 무슨 일이 일어나는지</h2>
<table>
<thead>
<tr>
<th><code>SchemaProvisioning</code></th>
<th><code>AdoJobStoreOptions.SchemaProvisioning</code>이 됩니다</th>
</tr>
</thead>
<tbody><tr>
<td>unset (기본값)</td>
<td><code>CreateIfMissing</code> 아래 <code>Development</code>를 설명합니다. 다른 곳에서는 보이지 않습니다.</td>
</tr>
<tr>
<td><code>CreateIfMissing</code></td>
<td><code>CreateIfMissing</code>, 어떤 환경에서</td>
</tr>
<tr>
<td><code>Validate</code></td>
<td><code>Validate</code>, 어떤 환경에서 (기본적으로, 그래서 아무것도 설정되지 않습니다)</td>
</tr>
<tr>
<td><code>None</code></td>
<td><code>None</code>, 어떤 환경에서; 시작 체크는 건너 뛰는</td>
</tr>
</tbody></table>
<ul>
<li><code>builder.Environment</code>은 스케줄러 시작에 <code>AddQuartzPersistentStore</code> 통화에서 읽습니다.</li>
<li>왜 환경: <code>AppHost</code>의 데이터베이스 컨테이너는 새로운 볼륨으로 빈 시작, 생산 계정은 일반적으로 DDL 권한이 없습니다.</li>
<li>앱에서 <code>ConfigureStore</code> 또는 <code>Quartz:JobStore:SchemaProvisioning</code>으로 설정한 <code>SchemaProvisioning</code>은 유지됩니다. 다만 <code>Validate</code>는 기본값과 구분할 수 없으므로 <code>Development</code>에서는 여기에 <code>SchemaProvisioning = SchemaProvisioning.Validate</code>를 지정하세요.</li>
</ul>
<p>클러스터가 한 번에 시작될 때 안전하곤, 그리고 두 가지 구성을 제공하거나 잘못된 스키마를 만들 수 없습니다. 생산 조리법은 Aspire의 밑에 Quartz를 달리는에서 입니다. <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">↗ 스키마 생성</a> <a href="#/quartz-4.x/how-tos/aspire#getting-the-tables-there">↗ 테이블을 얻기에</a></p>
<h2 id="clustering">클러스터링</h2>
<p><code>Clustered = true</code> 통화 <code>UseClustering()</code>, 또한 데이터베이스 잠금에 회전, 그리고 일정을 derive 그것의 <code>InstanceId</code>.</p>
<p>클러스터 노드는 <code>InstanceId</code>로 자신의 체크인 행과 실행된 트리거를 구분합니다. 모든 스케줄러의 초기값은 <code>QuartzSchedulerOptions.DefaultInstanceId</code>인 <code>NON_CLUSTERED</code>이며 Aspire의 <code>WithReplicas(2)</code>는 복제본에 개별 식별자를 부여하지 않습니다. 별도 ID를 생성하지 않으면 모든 노드가 같은 ID를 공유해 심각한 클러스터 장애가 발생합니다.</p>
<p>그것은 결코 overrides: <code>GenerateInstanceId</code>를 설정하는 애플리케이션, 또는 <code>InstanceId</code> 코드를 설정 또는 <code>Quartz:Scheduler:InstanceId</code>, 그것을 유지.</p>
<h2 id="health-and-telemetry">건강과 telemetry</h2>
<ul>
<li>상태 검사: <code>IQuartzBuilder.AddQuartzHealthChecks()</code> 핵심 Quartz 포장에서, <code>ServiceDefaults</code>' <code>self</code> 체크와 같은 <code>IHealthChecksBuilder</code>에, 그래서 <code>MapDefaultEndpoints()</code>는 둘 다 봉사합니다. 스케줄러당 1개의 체크, 각 이름 아래. HTTP 프로브를 어떻게 살아남는지: 건강 섹션은 어떻게. <a href="#/quartz-4.x/how-tos/aspire#health">↗ 건강</a></li>
<li>원격 측정: <code>AddSource("Quartz")</code> 및 <code>AddMeter("Quartz")</code>는 기존 <code>AddOpenTelemetry()</code> 빌더에 있습니다.</li>
<li><strong>수출업자가 추가되지 않습니다.</strong> <code>AddServiceDefaults()</code> 호출 <code>UseOtlpExporter()</code> <code>OTEL_EXPORTER_OTLP_ENDPOINT</code> 설정 (<code>AppHost</code> 세트). <code>UseOtlpExporter</code>는 한 번만 호출 할 수 있으며 신호 별 <code>AddOtlpExporter()</code>와 결합 할 수 없습니다. 실수는 <code>NotSupportedException</code>를 던집니다. Aspire는 클라이언트 통합의 범위에서 또한 규칙 수출상입니다.</li>
</ul>
<p>3개의 륙 중 하나를 켭니다:</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz", settings =&gt;
{
    settings.DisableTracing = true;
    settings.DisableMetrics = true;
    settings.DisableHealthChecks = true;
});</code></pre>
<p><a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a>는 모든 경간, 계기 및 특성에 나열합니다.</p>
<h2 id="more-than-one-scheduler">1 개 이상의 스케줄러</h2>
<p>설치되지 않은, <code>SchedulerName</code>은 컨테이너의 모든 스케줄러에 저장합니다. 두 개의 데이터베이스에 두 개의 스케줄러가 <code>AddQuartz(name, …)</code> 등록 이름을 설정하십시오.</p>
<pre data-lang="csharp"><code>builder.AddQuartz("orders");
builder.AddQuartz("billing");

builder.AddQuartzPersistentStore("orders-db", settings =&gt; settings.SchedulerName = "orders");
builder.AddQuartzPersistentStore("billing-db", settings =&gt; settings.SchedulerName = "billing");</code></pre>
<p>Named 스케줄러와 부품이 어떻게 키워 졌는지: <a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a>.</p>
<h2 id="what-this-package-deliberately-does-not-do">이 패키지는 deliberately 하지 않습니다</h2>
<ul>
<li><strong>AppHost 리소스 없음.</strong> Quartz는 기존 프로젝트 리소스 내부에서 실행되므로 관현악이 없습니다. <code>AppHost</code>은 이미 데이터베이스를 선언하고 그것을 전달합니다. <code>AppHost</code> 리소스 Quartz는 대시보드이며, 자체 패키지: <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a> (4.8).</li>
<li><code>AddKeyedQuartzPersistentStore</code>이 없습니다. 두 번째 데이터베이스는 <code>SchedulerName</code>로 선택한 스케줄러라는 두 번째로 이동합니다. Aspire의 지침은 "소비자"를 사용하여 적용 가능한 경우 "소비자"가됩니다.</li>
<li><strong>상태 검사 상태 코드 없음.</strong> <code>HealthCheckOptions.ResultStatusCodes</code>은 ASP.NET 핵심 유형과 애플리케이션의 결정입니다. 기본 매핑이 대기 스케줄러를 잃는 이유를 설명하는 방법, 그리고 대신 작성하는 것. <a href="#/quartz-4.x/how-tos/aspire#health">↗ 건강</a></li>
<li><strong>생산에 테이블 없음.</strong> 가게는 <code>Development</code> 아래 스키마를 만들고 다른 곳에서 검증합니다. Quartz 스키마에 아무것도 없기 때문에 스키마를 무도하지 않습니다. 생산에 대한 마이그레이션 서비스 요리법을 가지고 있습니다. <a href="#/quartz-4.x/how-tos/aspire#getting-the-tables-there">↗ 테이블을 얻기에</a></li>
<li><code>OpenTelemetry</code> 수출, 위의 이유에 대한.</li>
</ul>
<p>Aspire의 기여자 안내는 13.x가 <code>net8.0</code>을 의미하는 Aspire release에서 지원되는 .NET 버전을 지원하는 클라이언트 통합을 요청합니다. <code>Quartz.Aspire</code> 대상 <code>net10.0</code> 만, 모든 Quartz 4.0 패키지와 같습니다. <a href="#/quartz-4.x/migration-guide">↗ 마이그레이션 가이드</a></p>
<p><code>AddQuartzHostedService</code>, 그리고 Aspire 외부의 상태 검사는 <a href="#/quartz-4.x/packages/hosted-services-integration">Hosted Services Integration</a>에 있습니다.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Aspire">Quartz.Aspire</a> is the Quartz.NET <strong>client integration</strong> for
<a href="https://aspire.dev/">Aspire</a>. One call turns an Aspire connection name into a persistent job store:</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz");
builder.AddQuartz();
builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>The call:</p>
<ol>
<li>reads the connection string the AppHost injected under <code>quartz</code>;</li>
<li>infers the database and chooses its driver delegate;</li>
<li>takes connections from a <code>DbDataSource</code> already in the container, if there is one;</li>
<li>registers the scheduler's health check;</li>
<li>adds Quartz's activity source and meter to the OpenTelemetry pipeline <code>AddServiceDefaults()</code> built.</li>
</ol>
<p>The recipe (the AppHost, the dashboard, and each step written out by hand) is
<a href="#/quartz-4.x/how-tos/aspire">Running Quartz under Aspire</a>. Every store setting is in
<a href="#/quartz-4.x/tutorial/job-stores">Job Stores</a> and the <a href="#/quartz-4.x/configuration/reference#persistent-job-store">Configuration Reference</a>.
The Quartz.NET dashboard as an AppHost resource is the hosting integration, <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz 4.0 or later required, and no particular Aspire version. Documented against <strong>Aspire 17</strong>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Aspire</code></pre>
<p>The application still references the ADO.NET driver for its database, as without Aspire: <code>Npgsql</code> for
PostgreSQL, <code>Microsoft.Data.SqlClient</code> for SQL Server, and so on
(<a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">the full table</a>). An Aspire client integration such
as <code>Aspire.Npgsql</code> brings its driver; a worker that only reads a connection string from configuration needs it
added:</p>
<pre data-lang="shell"><code>dotnet add package Npgsql</code></pre>
<p>The package has <strong>no <code>Aspire.*</code> package reference</strong>; <code>IHostApplicationBuilder</code> is its whole contract. It is not
tied to Aspire's release cadence and works in any generic-host application with a <code>ConnectionStrings:</code> entry.
<code>Aspire.Npgsql</code> 17.0.0 has no <code>Aspire.*</code> dependency either.</p>
<h2 id="the-call">The call</h2>
<pre data-lang="csharp"><code>public static IHostApplicationBuilder AddQuartzPersistentStore(
    this IHostApplicationBuilder builder,
    string connectionName,
    Action&lt;QuartzAspireSettings&gt;? configureSettings = null);</code></pre>
<p><code>connectionName</code> is the AppHost's name for the database resource. The connection string arrives under
<code>ConnectionStrings:&lt;connectionName&gt;</code>, and a keyed <code>DbDataSource</code> would use it as its service key.</p>
<ul>
<li><strong>Additive and order-independent.</strong> The store is contributed through <code>ConfigureAllQuartzSchedulers</code>, so the
call can come before or after <code>AddQuartz</code>. <code>AddQuartz</code> still reads the <code>Quartz</code> configuration section and
configures the scheduler.</li>
<li><strong>One ordering matters: call a client integration that registers a <code>DbDataSource</code> first.</strong> The connection
source is decided at this call, against the service collection as it is then.</li>
</ul>
<h2 id="settings">Settings</h2>
<p><code>QuartzAspireSettings</code> covers only what follows from an Aspire connection. <code>Quartz:Scheduler</code>, <code>Quartz:JobStore</code>
and the rest still apply through <code>AddQuartz</code>.</p>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Type</th>
<th>Default</th>
<th>What it decides</th>
</tr>
</thead>
<tbody><tr>
<td><code>ConnectionString</code></td>
<td><code>string?</code></td>
<td><code>ConnectionStrings:&lt;name&gt;</code></td>
<td>The connection string, when not the one Aspire injected</td>
</tr>
<tr>
<td><code>Provider</code></td>
<td><code>string?</code></td>
<td>inferred from the connection string</td>
<td>Which ADO.NET driver reaches the database</td>
</tr>
<tr>
<td><code>SchedulerName</code></td>
<td><code>string?</code></td>
<td>every scheduler in the container</td>
<td>Which scheduler this store belongs to</td>
</tr>
<tr>
<td><code>TablePrefix</code></td>
<td><code>string?</code></td>
<td>whatever <code>AdoJobStoreOptions.TablePrefix</code> already had</td>
<td>Prefix on the Quartz table names</td>
</tr>
<tr>
<td><code>SchemaProvisioning</code></td>
<td><code>SchemaProvisioning?</code></td>
<td>unset: creates under <code>Development</code>, nothing elsewhere</td>
<td>What the store does about its schema at start</td>
</tr>
<tr>
<td><code>Clustered</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>Join a cluster on the database, deriving an instance id</td>
</tr>
<tr>
<td><code>DisableHealthChecks</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>Leave the scheduler's health check unregistered</td>
</tr>
<tr>
<td><code>DisableTracing</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>Leave the <code>Quartz</code> activity source unsubscribed</td>
</tr>
<tr>
<td><code>DisableMetrics</code></td>
<td><code>bool</code></td>
<td><code>false</code></td>
<td>Leave the <code>Quartz</code> meter unsubscribed</td>
</tr>
</tbody></table>
<ul>
<li>The flags are <code>Disable*</code> because Aspire requires a fresh settings instance (what an absent section binds to)
to hold the recommended values, and an unbound <code>bool</code> is <code>false</code>. First-party integrations have used this
spelling since Aspire 8.0.</li>
<li><code>SchemaProvisioning</code> is nullable because the recommended value depends on the environment. Unset means "ask
the environment". It is the same enum as <code>AdoJobStoreOptions.SchemaProvisioning</code>.</li>
<li>No setting undoes existing configuration. <code>TablePrefix</code> unset keeps what <code>Quartz:JobStore:TablePrefix</code> or an
earlier <code>ConfigureStore</code> set. <code>Clustered = false</code> does not un-cluster a scheduler that
<code>Quartz:JobStore:Clustering:Enabled</code> or <code>UseClustering()</code> already clustered.</li>
</ul>
<h3 id="where-the-settings-come-from">Where the settings come from</h3>
<p>Each source overrides the one before:</p>
<ol>
<li><code>Aspire:Quartz</code>: every Quartz connection in the application.</li>
<li><code>Aspire:Quartz:&lt;connectionName&gt;</code>: that connection only.</li>
<li><code>ConnectionStrings:&lt;connectionName&gt;</code>: supplies <code>ConnectionString</code>, when present.</li>
<li>The <code>configureSettings</code> callback.</li>
</ol>
<p>Every first-party client integration uses this order. <code>ConnectionStrings:&lt;name&gt;</code> is what the AppHost's
<code>WithReference</code> injected, so it beats a stale <code>ConnectionString</code> in <code>appsettings.json</code>.</p>
<p>With one database, only the outer section is needed:</p>
<pre data-lang="json"><code>{
  "Aspire": {
    "Quartz": {
      "Provider": "Npgsql",
      "Clustered": true
    }
  }
}</code></pre>
<p>With two, the inner section wins where they overlap:</p>
<pre data-lang="json"><code>{
  "Aspire": {
    "Quartz": {
      "Clustered": true,
      "TablePrefix": "QRTZ_",
      "orders-db": { "SchedulerName": "orders" },
      "billing-db": { "SchedulerName": "billing", "TablePrefix": "BILLING_QRTZ_" }
    }
  }
}</code></pre>
<p>Both stores are clustered; only billing reads <code>BILLING_QRTZ_</code> tables.</p>
<p>Code overrides both:</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz", settings =&gt;
{
    settings.Provider = DataSourceOptions.Providers.Npgsql;
    settings.Clustered = true;
});</code></pre>
<p>The package ships a <code>ConfigurationSchema.json</code> at its root, wired up by a <code>buildTransitive</code> targets file, so an
IDE completes and validates the <code>Aspire</code> section of <code>appsettings.json</code>. It is hand-written and held to the
settings type by a test, because Aspire's generator for it
(<a href="https://github.com/microsoft/aspire/issues/3309">microsoft/aspire#3309</a>) has never shipped.</p>
<h2 id="which-database-the-connection-string-is-for">Which database the connection string is for</h2>
<p>Unset, <code>Provider</code> is inferred from the connection string's <strong>keywords</strong>. They are parsed with
<code>DbConnectionStringBuilder</code> (never substring-matched) and compared without spaces and underscores, so
<code>User ID</code>, <code>userid</code> and <code>User_Id</code> are one keyword.</p>
<table>
<thead>
<tr>
<th>Provider</th>
<th>Inferred when the connection string</th>
</tr>
</thead>
<tbody><tr>
<td><code>Npgsql</code></td>
<td>has <code>Host</code> and <code>Database</code>, and no <code>Uid</code></td>
</tr>
<tr>
<td><code>SqlServer</code></td>
<td>has a server keyword¹ and one of <code>Initial Catalog</code>, <code>Database</code>, <code>Integrated Security</code>, <code>Trusted_Connection</code>; and no <code>Port</code> or <code>Host</code></td>
</tr>
<tr>
<td><code>MySqlConnector</code></td>
<td>has a server keyword¹ but not <code>Host</code>, plus <code>Port</code> and one of <code>Uid</code>, <code>User Id</code>, <code>Username</code>, <code>User</code></td>
</tr>
<tr>
<td><code>SQLite-Microsoft</code></td>
<td>has <code>Data Source</code> of <code>:memory:</code> or ending in <code>.db</code>, <code>.db3</code>, <code>.sqlite</code>, <code>.sqlite3</code>; or has <code>Mode=Memory</code></td>
</tr>
<tr>
<td><code>OracleODPManaged</code></td>
<td>has <code>Data Source</code> holding a TNS descriptor or EZ-connect <code>host:port/service</code>, and no <code>Host</code> or <code>Port</code></td>
</tr>
</tbody></table>
<p>¹ <code>Server</code>, <code>Data Source</code>, <code>Address</code>, <code>Addr</code> or <code>Network Address</code>. <code>Microsoft.Data.SqlClient</code> accepts neither
<code>Port</code> nor <code>Host</code>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  An ambiguous or unrecognised string throws
Zero or two matches throw a <code>SchedulerConfigException</code> at startup, naming <code>QuartzAspireSettings.Provider</code> and
<code>DataSourceOptions.Providers</code>. A guess would instead start a scheduler that issues SQL the database cannot run,
found only at the first trigger acquisition.</p>
</blockquote>
<ul>
<li>Three of the eight shipped provider names are <strong>never inferred</strong>. <code>MySql</code> and <code>SQLite</code> accept the same strings
as <code>MySqlConnector</code> and <code>SQLite-Microsoft</code>, and a Firebird string looks like several others. Name them in
<code>Provider</code>.</li>
<li>A provider name Quartz has no description for goes to <code>UseGenericDatabase</code>: the generic SQL dialect, with the
description from the application's registered <code>DbMetadataFactory</code>. See
<a href="#/quartz-4.x/how-tos/dialect-delegate">A Driver Delegate for a New Database</a>.</li>
<li>Not recognised (set <code>Provider</code>): a MySQL string written with <code>Host=</code> and <code>Username=</code>, and a bare Oracle TNS
alias (<code>Data Source=orcl</code>), which looks like a SQL Server instance name.</li>
</ul>
<h2 id="where-connections-come-from">Where connections come from</h2>
<p>The package sets one connection setting on <code>DataSourceOptions</code>. The first matching row wins:</p>
<table>
<thead>
<tr>
<th>Condition</th>
<th>The store is configured with</th>
</tr>
</thead>
<tbody><tr>
<td>The provider is <code>SqlServer</code></td>
<td><code>ConnectionString</code> and <code>ConnectionStringName</code> (no probe)</td>
</tr>
<tr>
<td>A keyed <code>DbDataSource</code> under <code>connectionName</code></td>
<td><code>DataSourceServiceKey = connectionName</code></td>
</tr>
<tr>
<td>An unkeyed <code>DbDataSource</code></td>
<td><code>UseRegisteredDataSource = true</code></td>
</tr>
<tr>
<td>Anything else</td>
<td><code>ConnectionString</code> and <code>ConnectionStringName</code></td>
</tr>
</tbody></table>
<p><code>builder.AddKeyedNpgsqlDataSource("quartz")</code> gives the second row and <code>builder.AddNpgsqlDataSource("quartz")</code> the
third. Both register a singleton <code>System.Data.Common.DbDataSource</code>, the service type probed for. A keyed source
is used because two databases cannot both be the container's one unkeyed data source.</p>
<ul>
<li>A data source is preferred: commands are made by its connection, so its type mappers, logging and connection
multiplexing apply to Quartz's statements.</li>
<li>The connection-string path names the driver's connection, command and parameter types as strings, which is
why <code>AddQuartzPersistentStore</code> carries <code>[RequiresUnreferencedCode]</code>.</li>
<li><strong>SQL Server never uses a data source.</strong> <code>Microsoft.Data.SqlClient</code> has no <code>DbDataSource</code> implementation, and
Aspire's SQL Server integration registers a scoped <code>SqlConnection</code>. A probe would find another database's
data source, or none, and fail at first use.</li>
</ul>
<h2 id="what-happens-to-the-schema">What happens to the schema</h2>
<table>
<thead>
<tr>
<th><code>SchemaProvisioning</code></th>
<th><code>AdoJobStoreOptions.SchemaProvisioning</code> becomes</th>
</tr>
</thead>
<tbody><tr>
<td>unset (the default)</td>
<td><code>CreateIfMissing</code> under <code>Development</code>; untouched elsewhere</td>
</tr>
<tr>
<td><code>CreateIfMissing</code></td>
<td><code>CreateIfMissing</code>, in any environment</td>
</tr>
<tr>
<td><code>Validate</code></td>
<td><code>Validate</code>, in any environment (already the default, so nothing is set)</td>
</tr>
<tr>
<td><code>None</code></td>
<td><code>None</code>, in any environment; the startup check is skipped</td>
</tr>
</tbody></table>
<ul>
<li><code>builder.Environment</code> is read at the <code>AddQuartzPersistentStore</code> call, not at scheduler start.</li>
<li>Why by environment: an AppHost's database container starts empty with a new volume, while a production
account usually has no DDL permission.</li>
<li>A <code>SchemaProvisioning</code> the application set (through <code>ConfigureStore</code> or <code>Quartz:JobStore:SchemaProvisioning</code>)
is left alone. The exception is <code>Validate</code>, which cannot be told apart from the default: in <code>Development</code>,
set <code>SchemaProvisioning = SchemaProvisioning.Validate</code> here instead.</li>
</ul>
<p>What provisioning runs, why it is safe when a cluster starts at once, and the two configurations that cannot
provision or would provision the wrong schema are in
<a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">Creating the schema</a>. The production recipe is in
<a href="#/quartz-4.x/how-tos/aspire#getting-the-tables-there">Running Quartz under Aspire</a>.</p>
<h2 id="clustering">Clustering</h2>
<p><code>Clustered = true</code> calls <code>UseClustering()</code>, which also turns on database locking, <strong>and makes the scheduler
derive its <code>InstanceId</code></strong>.</p>
<p>Cluster nodes recognise their own check-in row and fired triggers by <code>InstanceId</code>. Every scheduler starts with
<code>QuartzSchedulerOptions.DefaultInstanceId</code>, which is <code>NON_CLUSTERED</code>, and an Aspire replica set
(<code>WithReplicas(2)</code>) gives replicas no identity of their own. Without a derived id, all nodes would share one,
the worst failure a cluster can have.</p>
<p>It never overrides: an application that set <code>GenerateInstanceId</code>, or set <code>InstanceId</code> in code or in
<code>Quartz:Scheduler:InstanceId</code>, keeps it.</p>
<h2 id="health-and-telemetry">Health and telemetry</h2>
<ul>
<li><strong>Health check:</strong> <code>IQuartzBuilder.AddQuartzHealthChecks()</code> from the core <code>Quartz</code> package, on the same
<code>IHealthChecksBuilder</code> as ServiceDefaults' <code>self</code> check, so <code>MapDefaultEndpoints()</code> serves both. One check per
scheduler, each under its own name. What it reports and what survives an HTTP probe:
<a href="#/quartz-4.x/how-tos/aspire#health">the how-to's Health section</a>.</li>
<li><strong>Telemetry:</strong> <code>AddSource("Quartz")</code> and <code>AddMeter("Quartz")</code> on the existing <code>AddOpenTelemetry()</code> builder.</li>
<li><strong>No exporter is added.</strong> <code>AddServiceDefaults()</code> calls <code>UseOtlpExporter()</code> when <code>OTEL_EXPORTER_OTLP_ENDPOINT</code>
is set (the AppHost sets it). <code>UseOtlpExporter</code> may be called only once and cannot be combined with a
signal-specific <code>AddOtlpExporter()</code>; either mistake throws <code>NotSupportedException</code>. Aspire also rules
exporters out of a client integration's scope.</li>
</ul>
<p>Turn any of the three off:</p>
<pre data-lang="csharp"><code>builder.AddQuartzPersistentStore("quartz", settings =&gt;
{
    settings.DisableTracing = true;
    settings.DisableMetrics = true;
    settings.DisableHealthChecks = true;
});</code></pre>
<p><a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a> lists every span, instrument and attribute.</p>
<h2 id="more-than-one-scheduler">More than one scheduler</h2>
<p>Unset, <code>SchedulerName</code> gives the store to every scheduler in the container. With two schedulers on two
databases, set it to the name <code>AddQuartz(name, …)</code> registered:</p>
<pre data-lang="csharp"><code>builder.AddQuartz("orders");
builder.AddQuartz("billing");

builder.AddQuartzPersistentStore("orders-db", settings =&gt; settings.SchedulerName = "orders");
builder.AddQuartzPersistentStore("billing-db", settings =&gt; settings.SchedulerName = "billing");</code></pre>
<p>Named schedulers and how their parts are keyed: <a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a>.</p>
<h2 id="what-this-package-deliberately-does-not-do">What this package deliberately does not do</h2>
<ul>
<li><strong>No AppHost resource.</strong> Quartz runs <em>inside</em> an existing project resource, so there is nothing to orchestrate;
the AppHost already declares the database and passes it on. The one AppHost resource Quartz has is the
dashboard, in its own package: <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a> (4.8).</li>
<li><strong>No <code>AddKeyedQuartzPersistentStore</code>.</strong> A second database goes to a second, named scheduler, selected with
<code>SchedulerName</code>. Aspire's guidance makes a keyed form "consider, if applicable", not a requirement.</li>
<li><strong>No health-check status codes.</strong> <code>HealthCheckOptions.ResultStatusCodes</code> is an ASP.NET Core type and the
application's decision. <a href="#/quartz-4.x/how-tos/aspire#health">The how-to</a> explains why the default mapping loses a
standby scheduler, and what to write instead.</li>
<li><strong>No tables in production.</strong> The store creates its schema under <code>Development</code> and validates it elsewhere. It
never migrates a schema, because nothing in a Quartz schema records its version.
<a href="#/quartz-4.x/how-tos/aspire#getting-the-tables-there">The how-to</a> has the migration-service recipe for production.</li>
<li><strong>No OpenTelemetry exporter</strong>, for the reason above.</li>
</ul>
<p>Aspire's contributor guidance asks client integrations to support every supported .NET version at the Aspire
release, which for 13.x means <code>net8.0</code>. <code>Quartz.Aspire</code> targets <code>net10.0</code> only, like
<a href="#/quartz-4.x/migration-guide">every Quartz 4.0 package</a>.</p>
<p><code>AddQuartzHostedService</code>, and the health check outside Aspire, are in
<a href="#/quartz-4.x/packages/hosted-services-integration">Hosted Services Integration</a>.</p>
`
})
