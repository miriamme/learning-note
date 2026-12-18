// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/weasel", {
  ko: `<p>Quartz.<a href="https://weasel.jasperfx.net/">Weasel</a> 패키지는 Weasel의 ADO.NET 작업 저장소 테이블을 넣어, Marten과 Wolverine 뒤에 스키마 도구. 이미 그 스택에 적용된 후 Quartz의 테이블을 생성하고 마이그레이션할 수 있는 작업 흐름을 통해 자체를 실행합니다: <code>db-apply</code>, <code>db-assert</code>, <code>db-patch</code>, <code>resources setup</code>, <code>AutoCreate</code> Quartz 4.3 이상 필요; 4.4 <code>MySQL</code>, Oracle 및 Firebird에 대 한.</p>
<p>Weasel을 사용하지 않는 애플리케이션은 <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">ProvisionSchema()</a>과 <code>database/migrations/</code>의 스크립트를 유지합니다.</p>
<h2 id="packages">패키지</h2>
<table>
<thead>
<tr>
<th>패키지</th>
<th>데이터베이스</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Weasel.PostgreSQL</code></td>
<td><code>PostgreSQL</code>, 독립 또는 마텐 저장소 내부에</td>
</tr>
<tr>
<td><code>Quartz.Weasel.SqlServer</code></td>
<td>SQL Server 2016 이상, 디스크 기반 테이블</td>
</tr>
<tr>
<td><code>Quartz.Weasel.MySQL</code></td>
<td><code>MySQL</code> 8.0 이상, <code>MySqlConnector</code>를 통해</td>
</tr>
<tr>
<td><code>Quartz.Weasel.Oracle</code></td>
<td>Oracle을 설명합니다. 세션의 현재 스키마.</td>
</tr>
<tr>
<td><code>Quartz.Weasel.Firebird</code></td>
<td>Firebird 3, 4 및 5</td>
</tr>
<tr>
<td><code>Quartz.Weasel.SQLite</code></td>
<td>SQLite를 설명합니다. Microsoft.Data.Sqlite를 통해.</td>
</tr>
<tr>
<td><code>Quartz.Weasel</code></td>
<td>공유 접착제; 위 중 하나에 의해 설치해</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>의존성</th>
<th>버전</th>
</tr>
</thead>
<tbody><tr>
<td>Weasel</td>
<td>Quartz 4.9의 <code>[9.39.0, 11.0.0)</code> : Weasel 9 또는 Weasel 10; 4.4에서 4.8에 <code>[9.39.0, 10.0.0)</code>; 4.3의 <code>[9.35.1, 10.0.0)</code></td>
</tr>
<tr>
<td>JasperFx</td>
<td>2.76.0 이상 Weasel 9.39.0; 3.15.0 이상 Weasel 10을 통해</td>
</tr>
<tr>
<td>System.Security.Cryptography.Pkcs</td>
<td>9.0.21 이상, SQL Server 및 Oracle 만 : 드라이버의 취약 사본을 올리십시오.</td>
</tr>
</tbody></table>
<p>Marten 또는 Wolverine 이외의 애플리케이션은 Weasel과 <code>JasperFx</code>을 적어도 높은 해결합니다.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Weasel.PostgreSQL</code></pre>
<h3 id="weasel-10">Weasel 10</h3>
<p>Weasel 10은 주요 Marten 10, Wolverine 7 및 Polecat 6입니다. Quartz은 새로운 것을 필요로합니다 : 동일한 패키지, 등록 및 테이블. 어떤 움직임은 애플리케이션의 그래프입니다 :</p>
<table>
<thead>
<tr>
<th>패키지</th>
<th>Weasel 10에</th>
</tr>
</thead>
<tbody><tr>
<td>JasperFx</td>
<td>3.15.0 이상</td>
</tr>
<tr>
<td>Npgsql</td>
<td>11.0.0 이상. Npgsql 11에는 다중화가 없습니다. 연결 문자열에서 <code>Multiplexing=true</code>을 가져 가라.</td>
</tr>
<tr>
<td>MySqlConnector</td>
<td>3.0.0 이상</td>
</tr>
<tr>
<td>Microsoft.Data.SqlClient</td>
<td>7.1.2 이상</td>
</tr>
<tr>
<td>Oracle.ManagedDataAccess.Core</td>
<td>23.26.401 이상</td>
</tr>
</tbody></table>
<p><code>Weasel.*</code> 패키지, Marten 및 Wolverine을 1 개 변경으로 이동하십시오. Critter Stack은 주요 혼합을 지원하지 않습니다. Weasel의 10.0 마이그레이션 가이드에는 나머지가 있습니다. <a href="https://weasel.jasperfx.net/migration-guide-10">↗ 10.0 migration guide</a></p>
<h2 id="registering">이름 *</h2>
<p>데이터베이스를 선택 동일한 저장소에 방언의 메소드를 호출:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UsePostgres(connectionString);
    store.UseSystemTextJsonSerializer();
    store.UseWeaselForPostgres();
}));
builder.Services.AddQuartzHostedService();

IHost host = builder.Build();

// db-apply, db-assert, db-patch, resources: JasperFx's command line, over this host
return await host.RunJasperFxCommands(args);</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.UseWeaselForSqlServer();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseMySqlConnector(connectionString);
    store.UseWeaselForMySql();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseOracle(connectionString);
    store.UseWeaselForOracle();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseFirebird(connectionString);
    store.UseWeaselForFirebird();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlite(connectionString);
    store.UseWeaselForSqlite();
}));</code></pre>
<p>방언은 방법 이름에 있습니다, 그래서 몇몇 포장을 가진 신청은 결코 주위 통화를 비치하지 않습니다.</p>
<p>시작시 확인:</p>
<ul>
<li>저장소 드라이버는 패키지에 일치: <code>PostgreSQL</code>, Microsoft.Data.<code>SqlClient</code> SQL Server, <code>MySQL</code> (<code>UseMySqlConnector</code>, <code>UseMySql</code>), Oracle.<code>ManagedDataAccess</code> for Oracle, <code>FirebirdSql</code>.Data.<code>FirebirdClient</code> for Firebird, SQLite용 Microsoft.Data.Sqlite.</li>
<li>가게도 <code>ProvisionSchema()</code>로 전화하지 않습니다. 스키마에는 하나의 소유자가 있습니다.</li>
</ul>
<p>각 스케줄러는 하나의 Weasel 데이터베이스입니다. 식별자는 스케줄러 이름이며 그 주제는 URI <code>quartz://scheduler/&lt;name&gt;</code>이므로 <code>db-patch -d &lt;name&gt;</code>가 선택합니다. Weasel은 저장소의 자체 연결 공급자를 통해 연결합니다.</p>
<h2 id="startup">(주)태영</h2>
<p>스키마는 어떤 스케줄러가 내장되기 전에 적용되므로, 저장소의 유효성 검사는 결과를 볼 수 있습니다.</p>
<table>
<thead>
<tr>
<th><code>AutoCreate</code></th>
<th>소스</th>
</tr>
</thead>
<tbody><tr>
<td>설정된 값</td>
<td><code>UseWeaselForPostgres(w =&gt; w.AutoCreate = …)</code>과 다른 방언과 동일합니다.</td>
</tr>
<tr>
<td><code>JasperFx</code> 프로파일 <code>ResourceAutoCreate</code></td>
<td><code>JasperFx</code>이 등록되면 Marten과 Wolverine이 읽습니다.</td>
</tr>
<tr>
<td><code>CreateOrUpdate</code></td>
<td>그렇지 않다.</td>
</tr>
</tbody></table>
<p><code>None</code>은 시작에 아무것도 적용; 저장소의 유효성 검사는 그 후에 아무 누락하지 않습니다. 배포 시간에 적용하려면:</p>
<pre data-lang="csharp"><code>// Weasel applies nothing at startup in Production; db-apply does it at deploy time instead.
services.AddJasperFx(options =&gt; options.Production.ResourceAutoCreate = AutoCreate.None);</code></pre>
<p>실패한 것은 시작을 실패, 프로파일 <code>ResourceMigrationFailureMode</code>이 <code>ContinueOnFailures</code> 인 경우 : 그 다음 로그 (10003) 및 저장의 유효성 검사를 결정한다.</p>
<h2 id="commands">이름 *</h2>
<p>호스트의 <code>Main</code> 종료 <code>await host.RunJasperFxCommands(args)</code>:</p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>역할</th>
</tr>
</thead>
<tbody><tr>
<td><code>db-apply</code></td>
<td>모든 차이를 적용</td>
</tr>
<tr>
<td><code>db-assert</code></td>
<td>데이터베이스가 모델과 다릅니다 때 실패</td>
</tr>
<tr>
<td><code>db-patch &lt;file&gt;</code></td>
<td>DDL 파일을 작성하고 일치 <code>.drop.sql</code></td>
</tr>
<tr>
<td><code>db-list</code></td>
<td>데이터베이스를 나열, 스케줄러 당 하나.</td>
</tr>
<tr>
<td><code>resources setup</code></td>
<td><code>db-apply</code>과 동일한 적용</td>
</tr>
<tr>
<td><code>resources check</code></td>
<td><code>db-assert</code>과 동일한 체크</td>
</tr>
</tbody></table>
<p><code>resources clear</code> 및 <code>resources teardown</code>는 Quartz의 테이블에 아무것도하지 않습니다 : 그들은 일정을 잡고, 재건 할 수없는 상태.</p>
<h2 id="what-weasel-changes">Weasel 변경 사항</h2>
<table>
<thead>
<tr>
<th>Object</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>누락 된 Quartz 테이블, 열, 색인 또는 키</td>
<td>그것을 만듭니다.</td>
</tr>
<tr>
<td>Quartz 인덱스</td>
<td>방울을 설명하고 그것을 재창조합니다.</td>
</tr>
<tr>
<td>생성 된 인덱스 이름 3.x와 4.x 은퇴</td>
<td><code>database/migrations/4.0/</code>이 떨어졌다.</td>
</tr>
<tr>
<td>Quartz 테이블에 추가된 열, 색인 또는 외국 열쇠</td>
<td>그것을 유지 (테이블은 추가 전용).</td>
</tr>
<tr>
<td>자신의 테이블과 다른 Weasel 모델</td>
<td>결코 그들을 본 적이 없다.</td>
</tr>
<tr>
<td>변경 SQLite는 테이블을 재건하여 만합니다.</td>
<td>당신의 목표와 행을 유지, 재건축</td>
</tr>
<tr>
<td>테이블을 떨어뜨릴 수 있는 변화</td>
<td><code>AutoCreate.All</code>의 밑에, 심지어 거부합니다.</td>
</tr>
</tbody></table>
<p>이 모델은 저장소의 자신의 스크립트와 같은 소스에서 생성되며, 모든 객체를 데이터베이스의 카탈로그가 수행하는 방식입니다. <code>database/tables/</code>, <code>ProvisionSchema()</code> 또는 마이그레이션에 의해 생성 된 데이터베이스는 따라서 변경되지 않는 것으로 읽습니다. 실행 역사 테이블과 <code>QRTZ_JOB_STATUS</code>는 항상 신선한 설치의 일부로서,.</p>
<p>4.3 이상 데이터베이스에서 적용된 추가만 추가하고, 아무것도 다시 구축: 무효 열, <code>QRTZ_JOB_STATUS</code> (4.4) 및 <code>QRTZ_TRIGGER_STATUS</code> (4.9) 테이블, 그리고 역사 인덱스. 그것은 선택적 마이그레이션을 추가, 그래서 하나를 건너 뛰는 데이터베이스가 그것을 얻을.</p>
<table>
<thead>
<tr>
<th>인덱스</th>
<th>테이블</th>
<th>이후</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDX_QRTZ_EH_JOB_TIME</code></td>
<td><code>QRTZ_EXECUTION_HISTORY</code></td>
<td>4.4</td>
</tr>
<tr>
<td><code>IDX_QRTZ_EH_FIRE_INST</code>, <code>IDX_QRTZ_EH_TRIG_TIME</code></td>
<td><code>QRTZ_EXECUTION_HISTORY</code></td>
<td>4.6</td>
</tr>
<tr>
<td><code>IDX_QRTZ_MH_TRIG_TIME</code></td>
<td><code>QRTZ_MISFIRE_HISTORY</code></td>
<td>4.9</td>
</tr>
</tbody></table>
<p>Database Schema 변경 목록 각 릴리스의 열. <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></p>
<h2 id="postgresql">PostgreSQL</h2>
<p>스키마는 테이블 접두사입니다 : <code>quartz.qrtz_</code>은 스키마 <code>quartz</code>의 테이블을 넣습니다. <code>public</code>는 없습니다.</p>
<pre data-lang="csharp"><code>// tables quartz.qrtz_job_details, quartz.qrtz_triggers, ...
store.ConfigureStore(options =&gt; options.TablePrefix = "quartz.qrtz_");
store.UseWeaselForPostgres();</code></pre>
<p>모든 적용은 세션 자문 잠금을 먼저 가지고, 그래서 노드가 함께 시작, 또는 <code>db-apply</code>에서 시작 노드, 회전을. 다른 사람들은 아무것도하지 않는 것을 발견.</p>
<table>
<thead>
<tr>
<th>Lock id</th>
<th>소유자</th>
</tr>
</thead>
<tbody><tr>
<td><code>0x5152545A</code> (1364350042)</td>
<td>Quartz, <code>PostgresWeaselOptions.DefaultLockId</code></td>
</tr>
<tr>
<td>4004</td>
<td>Marten</td>
</tr>
<tr>
<td>4006</td>
<td>Wolverine</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>store.UseWeaselForPostgres(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    weasel.LockId = PostgresWeaselOptions.DefaultLockId;
    weasel.LockTimeout = TimeSpan.FromMinutes(1);
});</code></pre>
<p><code>LockTimeout</code>는 대기를 경계합니다. 그 시간이 다른 사람과 같은 실패를 적용.</p>
<h3 id="inside-a-marten-store">Marten 저장소 내부에</h3>
<p>마텐이 테이블을 소유하고, 기능 스키마로 추가하고 <code>UseWeaselForPostgres()</code>을 아웃하십시오.</p>
<pre data-lang="csharp"><code>builder.Services.AddMarten(connectionString).ApplyAllDatabaseChangesOnStartup();

// the same tables, with the scheduler's table prefix
builder.Services.ConfigureMarten((services, opts) =&gt;
    opts.Storage.Add(QuartzPostgresFeatureSchema.ForScheduler(services)));</code></pre>
<ul>
<li>Marten은 자체 스키마와 함께 적용됩니다. 시작, <code>db-apply</code> 및 <code>resources setup</code>. Marten의 <code>AutoCreate</code>, migrator 및 lock (4004)는 적용; <code>PostgresWeaselOptions</code>는하지 않습니다.</li>
<li><code>CompletelyRemoveAllAsync</code>은 혼자 나타날. <code>Storage.ExtendedSchemaObjects</code>는 <code>CASCADE</code>로 떨어질 것입니다.</li>
<li><code>ApplyAllDatabaseChangesOnStartup()</code>은 필수, 또는 <code>db-apply</code> / <code>resources setup</code> 첫 시작 전에. 어느 쪽이든, Marten은 시작에 아무것도 만들지 않고 저장소의 스키마 검증은 누락 된 테이블에 실패합니다.</li>
<li><code>ForScheduler</code>은 <code>UseWeaselForPostgres()</code>를 호출하는 스케줄러를 거부합니다. <code>new QuartzPostgresFeatureSchema(prefix)</code>를 직접 연결하지 않습니다.</li>
<li>마루텐 저장소 당 1개의 Quartz 특징: 마루텐은 유형 당 1개의 특징을 지킵니다.</li>
</ul>
<h2 id="sql-server">SQL Server</h2>
<p>스키마는 테이블 접두사의: <code>quartz.QRTZ_</code> 또는 <code>[quartz].QRTZ_</code>는 스키마 <code>quartz</code>의 테이블을 넣어. 하나없이 <code>dbo</code>입니다. 모든 이름은 스크립트의: <code>PK_QRTZ_TRIGGERS</code>, <code>FK_QRTZ_TRIGGERS_QRTZ_JOB_DETAILS</code>, <code>IDX_QRTZ_T_NFT_ST</code>입니다.</p>
<p>모든 적용은 세션 애플리케이션 잠금 (<code>sp_getapplock</code>)을 먼저, 그래서 노드가 함께 시작하거나 <code>db-apply</code> 중에 노드가 시작되면 회전합니다. 잠금은 데이터베이스에 적용됩니다.</p>
<table>
<thead>
<tr>
<th>Lock 리소스</th>
<th>소유자</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz:migrate</code></td>
<td>Quartz, <code>SqlServerWeaselOptions.DefaultLockResource</code></td>
</tr>
<tr>
<td><code>4006</code></td>
<td>Wolverine의 메시지 저장소</td>
</tr>
<tr>
<td><code>polecat:migrate:&lt;schema&gt;</code></td>
<td>Polecat</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>// tables quartz.QRTZ_JOB_DETAILS, quartz.QRTZ_TRIGGERS, ...
store.ConfigureStore(options =&gt; options.TablePrefix = "quartz.QRTZ_");
store.UseWeaselForSqlServer(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    weasel.LockResource = SqlServerWeaselOptions.DefaultLockResource;
    weasel.LockTimeout = TimeSpan.FromMinutes(1);
});</code></pre>
<p><code>LockTimeout</code>는 연결의 명령 타임 아웃을 과거로, 대기를 경계합니다. 다른 어떤 것과 같은 시간을 초과하는 적용.</p>
<table>
<thead>
<tr>
<th>사례</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>메모리 최적화 테이블 (<code>tables_sqlServerMOT.sql</code>)</td>
<td>아무것도 실행하기 전에 거부; 그 스크립트를 유지</td>
</tr>
<tr>
<td>SQL Server 2016 (<code>tables_sqlServer_Below2016.sql</code>) 이전에</td>
<td>지원되지 않습니다.</td>
</tr>
<tr>
<td><code>FK_QRTZ_BLOB_TRIGGERS_QRTZ_TRIGGERS</code></td>
<td>모델이 아닌: <code>tables_sqlServer.sql</code> 결코 만들지 않고, 4.4 이후 <code>ProvisionSchema()</code>는; 이전 규정 된 것은 유지</td>
</tr>
<tr>
<td><code>numeric</code> 열의 정밀도</td>
<td>비교하지 않습니다.</td>
</tr>
</tbody></table>
<h2 id="mysql">MySQL</h2>
<p>데이터베이스는 테이블 접두사의: <code>quartz.QRTZ_</code>는 데이터베이스 <code>quartz</code>의 테이블을 넣습니다. 연결 문자열의 <code>Database</code>이 없는 경우, 아무도 거절되지 않는 연결. Weasel의 자체 기본, <code>public</code>, 사용되지 않습니다. 모든 이름은 스크립트의이며, 외국 키는 <code>InnoDB</code> 이름입니다. <code>QRTZ_TRIGGERS_ibfk_1</code>.</p>
<p>각 적용은 사용자 잠금 (<code>GET_LOCK</code>)을 먼저, 자체의 연결에, 그래서 노드가 함께 시작, 또는 <code>db-apply</code>에서 시작 노드, 회전을합니다. 그것은 권한이 없습니다. lock은 서버에 스코어가 아니라 데이터베이스가 아닙니다. 한 서버의 다른 데이터베이스의 스케줄러는 <code>LockName</code>를 가지고 있지 않는 한, 너무 움직입니다.</p>
<pre data-lang="csharp"><code>store.UseWeaselForMySql(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    // server-wide: give each database its own name to keep their applies apart
    weasel.LockName = MySqlWeaselOptions.DefaultLockName;
    weasel.LockTimeout = TimeSpan.FromMinutes(1);
});</code></pre>
<p><code>LockTimeout</code>는 연결의 명령 타임 아웃을 과거로, 대기를 경계합니다. 다른 어떤 것과 같은 시간을 초과하는 적용.</p>
<table>
<thead>
<tr>
<th>사례</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>MySQL 5.7</td>
<td>지원되지 않음: <code>PRIORITY DESC</code>을 무시하므로 <code>IDX_QRTZ_T_NFT_ST</code>는 각 적용에 변경된 것으로 읽습니다.</td>
</tr>
<tr>
<td>MySql.Data (<code>UseMySql</code>)</td>
<td>시작에 거부 설명합니다 : Weasel은 <code>MySqlConnector</code> 만 말합니다.</td>
</tr>
<tr>
<td>존재하지 않는 데이터베이스를 naming prefix</td>
<td><code>CREATE</code> 특권이 필요합니다.</td>
</tr>
<tr>
<td><code>DECIMAL</code>의 정밀도, 열 기본값</td>
<td>비교하지 않습니다.</td>
</tr>
</tbody></table>
<h2 id="oracle">Oracle</h2>
<p>스키마는 테이블 접두사입니다 : <code>quartz.QRTZ_</code>은 스키마 <code>QUARTZ</code>의 테이블을 넣습니다. 세션의 현재 스키마, <code>SYS_CONTEXT('USERENV', 'CURRENT_SCHEMA')</code>: 로그인 자체 또는 스키마를 로고 트리거 세션을 이동하지 않고. Weasel의 자체 기본, <code>WEASEL</code>, 사용되지 않습니다. 모든 이름은 스크립트의: <code>QRTZ_TRIGGERS_PK</code>, <code>QRTZ_TRIGGER_TO_JOBS_FK</code>, <code>IDX_QRTZ_T_NFT_ST</code>.</p>
<p><code>DBMS_LOCK</code>이 <code>EXECUTE</code> 보조금을 필요로하기 때문에 잠금이 취되지 않습니다. <code>ProvisionSchema()</code> 대신에, 의 제공자 경주는: 다른 세션 (ORA-00054, ORA-00955, ORA-01418, ORA-01430, ORA-02260, ORA-02275)에 대한 진술을 다시 잃는 적용, 다른 프로세스가 완료되면 중지 (10009). 그것은 10 시도 후 포기. 다른 실패는 한 번에 적용되지 않습니다. <code>SchedulerException</code>는 스케줄러와 데이터베이스를 naming.</p>
<table>
<thead>
<tr>
<th>Privilege</th>
<th>자주 묻는 질문</th>
</tr>
</thead>
<tbody><tr>
<td><code>CREATE SESSION</code>, <code>CREATE TABLE</code>, 테이블 스페이스에 할당량</td>
<td>로그인의 자신의 스키마에 테이블</td>
</tr>
<tr>
<td><code>CREATE ANY TABLE</code>, <code>ALTER ANY TABLE</code>, <code>CREATE ANY INDEX</code>, <code>SELECT ANY TABLE</code>, <code>SELECT ANY DICTIONARY</code>, 그 스키마에 대한 할당량</td>
<td>다른 스키마에 테이블</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>사례</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>인덱스의 테이블</td>
<td>계속 설명합니다. 비교하지 마십시오.</td>
</tr>
<tr>
<td><code>NUMBER</code>의 정밀도, 열 기본값</td>
<td>비교하지 않습니다.</td>
</tr>
</tbody></table>
<h2 id="firebird">Firebird</h2>
<p>Firebird 3, 4 및 5. Firebird에는 스키마가 없습니다. 그래서 도트가있는 테이블 접두사는 거부됩니다. 모든 이름은 스크립트의입니다. <code>PK_QRTZ_TRIGGERS</code>, <code>FK_QRTZ_TRIGGERS_1</code>, <code>IDX_QRTZ_T_NFT_ST</code>.</p>
<p>자물쇠가 가지고 있지 않습니다: Weasel.Firebird는 아무도 없습니다. 모든 진술은 실행됩니다, 그래서 다른 applier에 인종을 잃는 진술은 다시 실행하고 거기 목표를 찾습니다. 아직 경기 오류 (이 이미 존재 한 객체, 카탈로그 고유 키, 잠금 충돌 또는 시간 아웃, 업데이트 충돌)는 스키마를 다시 읽고, 다른 프로세스가 완료되면 중지 (10009). 다른 실패는 한 번에 적용되지 않습니다. <code>SchedulerException</code>은 스케줄러와 데이터베이스를 naming합니다.</p>
<table>
<thead>
<tr>
<th>Firebird</th>
<th>가장 긴 이름</th>
<th>표 접두사에</th>
</tr>
</thead>
<tbody><tr>
<td>3</td>
<td>31 바이트, 기본</td>
<td>대부분의 6 문자</td>
</tr>
<tr>
<td>4과 5</td>
<td>63 캐릭터, <code>MaxIdentifierLength = 63</code>과</td>
<td>대부분의 38 문자</td>
</tr>
</tbody></table>
<p>제한을 위해 너무 긴 접두사는 아무것도 실행하기 전에 거절됩니다. 이름은 결코 truncated.</p>
<pre data-lang="csharp"><code>// IDX_QRTZ_REPORTING_FT_INST_JOB_REQ_RCVRY is 40 characters, past Firebird 3's 31 bytes
store.ConfigureStore(options =&gt; options.TablePrefix = "QRTZ_REPORTING_");
store.UseWeaselForFirebird(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    // only for a database Firebird 3 never opens
    weasel.MaxIdentifierLength = 63;
});</code></pre>
<table>
<thead>
<tr>
<th>사례</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>UTF8 데이터베이스</td>
<td>Quartz의 <code>VARCHAR</code> 열에 키에 대한 16384의 페이지 크기를 필요로</td>
</tr>
<tr>
<td>당신이 폭 넓은 열</td>
<td>아무것도 실행하기 전에 거부 : Firebird는 뒤로 좁힐 수 없습니다</td>
</tr>
<tr>
<td>외국의 열쇠 삭제 규칙</td>
<td>스크립트에서 아무도 설명하지 않습니다. <code>RESTRICT</code>로 다시 읽으십시오.</td>
</tr>
</tbody></table>
<p>Weasel.Firebird는 <a href="https://github.com/JasperFx/weasel/pull/666">JasperFx/weasel#666</a>에 Weasel에 기여했습니다. 이 해머링을위한 <code>JasperFx</code> 유지 보수자에게 감사하십시오.</p>
<h2 id="sqlite">SQLite</h2>
<ul>
<li>저장은 <code>UseSqlite</code>을 사용해야 합니다 : Weasel은 Microsoft.Data.Sqlite를 만 사용합니다.</li>
<li>자물쇠가 가지고 있지 않습니다. 파일 serializes 작가, 모든 <code>CREATE</code> 가드, 그리고 <code>ADD COLUMN</code> 잃어버린 레이스는 재읽고 발견. 다른 실패는 한 번에 적용되지 않습니다. <code>SchedulerException</code>는 스케줄러와 데이터베이스를 naming.</li>
<li>SQLite는 테이블을 재건하여 변경을 합니다. 재건은 자신의 열, 지수 및 외국 키를 유지, 그들의 행과, 그래서 <code>db-patch</code>의 <code>.drop.sql</code>로 다시 회전.</li>
<li>다시 롤을 실패하고 아무것도 변경하지. 보통 원인은 복원 된 외국 키 거부, 같은 트리거와 같은 행이다.</li>
</ul>
<h2 id="moving-off-weasel-quartz-postgres">Weasel.Quartz.Postgres에서 이동</h2>
<p><a href="https://github.com/Hawxy/Weasel.Quartz">Weasel.Quartz.Postgres</a>는 <code>Quartz.NET</code>의 첫 번째 Weasel 통합이었습니다. Jaedyn 덕분에 건물에 있습니다. Quartz.Weasel 패키지는 Quartz 4.3이 필요합니다. Quartz 3.x에서 애플리케이션은 업그레이드 될 때까지 Weasel.Quartz.Postgres를 유지합니다.</p>
<p>테이블과 제약 이름은 <code>PostgreSQL</code>의 기본이며, 여기에는 변경하지 않고 테이블을 재구성합니다. 첫번째 적용은 3.x-to-4.x 향상입니다: <code>idx_qrtz_t_nft_st</code>는 4.x 모양에서 떨어지고 재생됩니다, 4.x 란 및 테이블은 추가되고, 어떤 은퇴한 3.x 색인 이름은 떨어뜨립니다.</p>
<ol>
<li><code>Weasel.Quartz.Postgres</code> 패키지를 제거하십시오.</li>
<li><code>QuartzSchema.Create(...)</code>을 <code>UseWeaselForPostgres()</code>로 저장합니다.</li>
<li>Marten으로, 위의 기능 스키마와 <code>options.Storage.ExtendedSchemaObjects.AddRange(QuartzSchema.AllTables())</code>을 대체합니다.</li>
</ol>
<blockquote class="warn">
<p>한 배포에서 모든 노드를 제거 Weasel.Quartz.Postgres 한 번에 모든 노드에서. 그 테이블은 추가하지 않고 <code>CreateOrUpdate</code>과 함께 적용되므로, 노드는 여전히 4.x 컬럼을 떨어뜨릴 수 있으므로 모델이 알 수 없습니다.</p>
</blockquote>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/wolverine">Wolverine</a> — Quartz 와우버린 옆에</li>
<li><a href="#/quartz-4.x/tutorial/job-stores">작업 저장소</a> - ADO.NET 저장소과 스키마</li>
<li>Schema 변경 — 모든 스키마 버전과 그 마이그레이션 <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></li>
</ul>
`,
  en: `<p>The Quartz.Weasel packages put the ADO.NET job store's tables under <a href="https://weasel.jasperfx.net/">Weasel</a>,
the schema tool behind Marten and Wolverine. An application already on that stack then creates and migrates
Quartz's tables with the workflow it runs for its own: <code>db-apply</code>, <code>db-assert</code>, <code>db-patch</code>,
<code>resources setup</code>, and AutoCreate at startup. Requires Quartz 4.3 or later; 4.4 for MySQL, Oracle and Firebird.</p>
<p>An application not using Weasel keeps <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema"><code>ProvisionSchema()</code></a> and
the scripts under <code>database/migrations/</code>.</p>
<h2 id="packages">Packages</h2>
<table>
<thead>
<tr>
<th>Package</th>
<th>Database</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.Weasel.PostgreSQL</code></td>
<td>PostgreSQL, standalone or inside a Marten store</td>
</tr>
<tr>
<td><code>Quartz.Weasel.SqlServer</code></td>
<td>SQL Server 2016 or later, disk-based tables</td>
</tr>
<tr>
<td><code>Quartz.Weasel.MySQL</code></td>
<td>MySQL 8.0 or later, through MySqlConnector</td>
</tr>
<tr>
<td><code>Quartz.Weasel.Oracle</code></td>
<td>Oracle, in the session's current schema</td>
</tr>
<tr>
<td><code>Quartz.Weasel.Firebird</code></td>
<td>Firebird 3, 4 and 5</td>
</tr>
<tr>
<td><code>Quartz.Weasel.SQLite</code></td>
<td>SQLite, through Microsoft.Data.Sqlite</td>
</tr>
<tr>
<td><code>Quartz.Weasel</code></td>
<td>the shared glue; installed by any of the above</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Dependency</th>
<th>Version</th>
</tr>
</thead>
<tbody><tr>
<td>Weasel</td>
<td><code>[9.39.0, 11.0.0)</code> from Quartz 4.9: Weasel 9 or Weasel 10; <code>[9.39.0, 10.0.0)</code> in 4.4 to 4.8; <code>[9.35.1, 10.0.0)</code> in 4.3</td>
</tr>
<tr>
<td>JasperFx</td>
<td>2.76.0 or later through Weasel 9.39.0; 3.15.0 or later through Weasel 10</td>
</tr>
<tr>
<td>System.Security.Cryptography.Pkcs</td>
<td>9.0.21 or later, SQL Server and Oracle only: raises the driver's vulnerable copy</td>
</tr>
</tbody></table>
<p>An application beside Marten or Wolverine resolves Weasel and JasperFx at least that high.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.Weasel.PostgreSQL</code></pre>
<h3 id="weasel-10">Weasel 10</h3>
<p>Weasel 10 is the major Marten 10, Wolverine 7 and Polecat 6 are built on. Quartz needs nothing new for it: the
same packages, registration and tables. What moves is the application's graph:</p>
<table>
<thead>
<tr>
<th>Package</th>
<th>On Weasel 10</th>
</tr>
</thead>
<tbody><tr>
<td>JasperFx</td>
<td>3.15.0 or later</td>
</tr>
<tr>
<td>Npgsql</td>
<td>11.0.0 or later. Npgsql 11 has no multiplexing: take <code>Multiplexing=true</code> out of the connection string</td>
</tr>
<tr>
<td>MySqlConnector</td>
<td>3.0.0 or later</td>
</tr>
<tr>
<td>Microsoft.Data.SqlClient</td>
<td>7.1.2 or later</td>
</tr>
<tr>
<td>Oracle.ManagedDataAccess.Core</td>
<td>23.26.401 or later</td>
</tr>
</tbody></table>
<p>Move every <code>Weasel.*</code> package, and Marten and Wolverine, in one change: the Critter Stack supports no mix of
majors. Weasel's <a href="https://weasel.jasperfx.net/migration-guide-10">10.0 migration guide</a> has the rest.</p>
<h2 id="registering">Registering</h2>
<p>Call the dialect's method on the same store that chose the database:</p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UsePostgres(connectionString);
    store.UseSystemTextJsonSerializer();
    store.UseWeaselForPostgres();
}));
builder.Services.AddQuartzHostedService();

IHost host = builder.Build();

// db-apply, db-assert, db-patch, resources: JasperFx's command line, over this host
return await host.RunJasperFxCommands(args);</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.UseWeaselForSqlServer();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseMySqlConnector(connectionString);
    store.UseWeaselForMySql();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseOracle(connectionString);
    store.UseWeaselForOracle();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseFirebird(connectionString);
    store.UseWeaselForFirebird();
}));</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlite(connectionString);
    store.UseWeaselForSqlite();
}));</code></pre>
<p>The dialect is in the method name, so an application with several packages never has an ambiguous call.</p>
<p>Checked at startup:</p>
<ul>
<li>The store's driver matches the package: Npgsql for PostgreSQL, Microsoft.Data.SqlClient for SQL Server,
MySqlConnector for MySQL (<code>UseMySqlConnector</code>, not <code>UseMySql</code>), Oracle.ManagedDataAccess for Oracle,
FirebirdSql.Data.FirebirdClient for Firebird, Microsoft.Data.Sqlite for SQLite.</li>
<li>The store does not also call <code>ProvisionSchema()</code>. A schema has one owner.</li>
</ul>
<p>Each scheduler is one Weasel database. Its identifier is the scheduler name and its subject URI is
<code>quartz://scheduler/&lt;name&gt;</code>, so <code>db-patch -d &lt;name&gt;</code> picks it. Weasel connects through the store's own
connection provider.</p>
<h2 id="startup">Startup</h2>
<p>The schema is applied before any scheduler is built, so the store's validation sees the result.</p>
<table>
<thead>
<tr>
<th><code>AutoCreate</code></th>
<th>Source</th>
</tr>
</thead>
<tbody><tr>
<td>the value you set</td>
<td><code>UseWeaselForPostgres(w =&gt; w.AutoCreate = …)</code>, and the same on the other dialects</td>
</tr>
<tr>
<td>the active JasperFx profile's <code>ResourceAutoCreate</code></td>
<td>when JasperFx is registered, as Marten and Wolverine read it</td>
</tr>
<tr>
<td><code>CreateOrUpdate</code></td>
<td>otherwise</td>
</tr>
</tbody></table>
<p><code>None</code> applies nothing at startup; the store's validation then reports anything missing. To apply at deploy
time only:</p>
<pre data-lang="csharp"><code>// Weasel applies nothing at startup in Production; db-apply does it at deploy time instead.
services.AddJasperFx(options =&gt; options.Production.ResourceAutoCreate = AutoCreate.None);</code></pre>
<p>A failed apply fails the startup, unless the profile's <code>ResourceMigrationFailureMode</code> is <code>ContinueOnFailures</code>:
then it is logged (event 10003) and the store's validation decides.</p>
<h2 id="commands">Commands</h2>
<p>With the host's <code>Main</code> ending in <code>await host.RunJasperFxCommands(args)</code>:</p>
<table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>db-apply</code></td>
<td>applies every difference</td>
</tr>
<tr>
<td><code>db-assert</code></td>
<td>fails when the database differs from the model</td>
</tr>
<tr>
<td><code>db-patch &lt;file&gt;</code></td>
<td>writes the DDL to a file, and a matching <code>.drop.sql</code></td>
</tr>
<tr>
<td><code>db-list</code></td>
<td>lists the databases, one per scheduler</td>
</tr>
<tr>
<td><code>resources setup</code></td>
<td>the same apply as <code>db-apply</code></td>
</tr>
<tr>
<td><code>resources check</code></td>
<td>the same check as <code>db-assert</code></td>
</tr>
</tbody></table>
<p><code>resources clear</code> and <code>resources teardown</code> do nothing to Quartz's tables: they hold the schedule, not state that
can be rebuilt.</p>
<h2 id="what-weasel-changes">What Weasel changes</h2>
<table>
<thead>
<tr>
<th>Object</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>a missing Quartz table, column, index or key</td>
<td>creates it</td>
</tr>
<tr>
<td>a Quartz index whose columns changed</td>
<td>drops and recreates it</td>
</tr>
<tr>
<td>an index name 3.x created and 4.x retired</td>
<td>drops it, as <code>database/migrations/4.0/</code> does</td>
</tr>
<tr>
<td>a column, index or foreign key you added to a Quartz table</td>
<td>keeps it (tables are add-only)</td>
</tr>
<tr>
<td>your own tables, and other Weasel models'</td>
<td>never looks at them</td>
</tr>
<tr>
<td>a change SQLite makes only by rebuilding the table</td>
<td>rebuilds it, keeping your objects and the rows</td>
</tr>
<tr>
<td>a change only possible by dropping a table</td>
<td>refuses, even under <code>AutoCreate.All</code></td>
</tr>
</tbody></table>
<p>The model is generated from the same source as the store's own scripts, and names every object the way the
database's catalog does. A database created by <code>database/tables/</code>, by <code>ProvisionSchema()</code> or by the
migrations therefore reads as unchanged. The execution history tables and <code>QRTZ_JOB_STATUS</code> are always part of
it, as they are of a fresh install.</p>
<p>On a database from 4.3 or later an apply only adds, and rebuilds nothing: the nullable columns, the
<code>QRTZ_JOB_STATUS</code> (4.4) and <code>QRTZ_TRIGGER_STATUS</code> (4.9) tables, and the history indexes. It adds the indexes the
optional migrations add too, so a database that skipped one gets it.</p>
<table>
<thead>
<tr>
<th>Index</th>
<th>Table</th>
<th>Since</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDX_QRTZ_EH_JOB_TIME</code></td>
<td><code>QRTZ_EXECUTION_HISTORY</code></td>
<td>4.4</td>
</tr>
<tr>
<td><code>IDX_QRTZ_EH_FIRE_INST</code>, <code>IDX_QRTZ_EH_TRIG_TIME</code></td>
<td><code>QRTZ_EXECUTION_HISTORY</code></td>
<td>4.6</td>
</tr>
<tr>
<td><code>IDX_QRTZ_MH_TRIG_TIME</code></td>
<td><code>QRTZ_MISFIRE_HISTORY</code></td>
<td>4.9</td>
</tr>
</tbody></table>
<p><a href="#/database/schema-changes">Database Schema Changes</a> lists each release's columns.</p>
<h2 id="postgresql">PostgreSQL</h2>
<p>The schema is the table prefix's: <code>quartz.qrtz_</code> puts the tables in schema <code>quartz</code>. Without one it is
<code>public</code>.</p>
<pre data-lang="csharp"><code>// tables quartz.qrtz_job_details, quartz.qrtz_triggers, ...
store.ConfigureStore(options =&gt; options.TablePrefix = "quartz.qrtz_");
store.UseWeaselForPostgres();</code></pre>
<p>Every apply takes a session advisory lock first, so nodes starting together, or a node starting during
<code>db-apply</code>, take turns. The others then find nothing left to do.</p>
<table>
<thead>
<tr>
<th>Lock id</th>
<th>Owner</th>
</tr>
</thead>
<tbody><tr>
<td><code>0x5152545A</code> (1364350042)</td>
<td>Quartz, <code>PostgresWeaselOptions.DefaultLockId</code></td>
</tr>
<tr>
<td>4004</td>
<td>Marten</td>
</tr>
<tr>
<td>4006</td>
<td>Wolverine</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>store.UseWeaselForPostgres(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    weasel.LockId = PostgresWeaselOptions.DefaultLockId;
    weasel.LockTimeout = TimeSpan.FromMinutes(1);
});</code></pre>
<p><code>LockTimeout</code> bounds the wait; an apply that times out fails like any other.</p>
<h3 id="inside-a-marten-store">Inside a Marten store</h3>
<p>To have Marten own the tables, add them as a feature schema and leave <code>UseWeaselForPostgres()</code> out:</p>
<pre data-lang="csharp"><code>builder.Services.AddMarten(connectionString).ApplyAllDatabaseChangesOnStartup();

// the same tables, with the scheduler's table prefix
builder.Services.ConfigureMarten((services, opts) =&gt;
    opts.Storage.Add(QuartzPostgresFeatureSchema.ForScheduler(services)));</code></pre>
<ul>
<li>Marten applies them with its own schema: at startup, <code>db-apply</code> and <code>resources setup</code>. Marten's <code>AutoCreate</code>,
migrator and lock (4004) apply; <code>PostgresWeaselOptions</code> does not.</li>
<li><code>CompletelyRemoveAllAsync</code> leaves them alone. <code>Storage.ExtendedSchemaObjects</code> would drop them with
<code>CASCADE</code>.</li>
<li><code>ApplyAllDatabaseChangesOnStartup()</code> is required, or <code>db-apply</code> / <code>resources setup</code> before the first start.
Without either, Marten creates nothing at startup and the store's schema validation fails on the missing
tables.</li>
<li><code>ForScheduler</code> refuses a scheduler that also calls <code>UseWeaselForPostgres()</code>. Constructing
<code>new QuartzPostgresFeatureSchema(prefix)</code> directly is not checked.</li>
<li>One Quartz feature per Marten store: Marten keeps one feature per type.</li>
</ul>
<h2 id="sql-server">SQL Server</h2>
<p>The schema is the table prefix's: <code>quartz.QRTZ_</code> or <code>[quartz].QRTZ_</code> puts the tables in schema <code>quartz</code>.
Without one it is <code>dbo</code>. Every name is the script's: <code>PK_QRTZ_TRIGGERS</code>, <code>FK_QRTZ_TRIGGERS_QRTZ_JOB_DETAILS</code>,
<code>IDX_QRTZ_T_NFT_ST</code>.</p>
<p>Every apply takes a session application lock (<code>sp_getapplock</code>) first, so nodes starting together, or a node
starting during <code>db-apply</code>, take turns. The lock is scoped to the database.</p>
<table>
<thead>
<tr>
<th>Lock resource</th>
<th>Owner</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz:migrate</code></td>
<td>Quartz, <code>SqlServerWeaselOptions.DefaultLockResource</code></td>
</tr>
<tr>
<td><code>4006</code></td>
<td>Wolverine's message store</td>
</tr>
<tr>
<td><code>polecat:migrate:&lt;schema&gt;</code></td>
<td>Polecat</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>// tables quartz.QRTZ_JOB_DETAILS, quartz.QRTZ_TRIGGERS, ...
store.ConfigureStore(options =&gt; options.TablePrefix = "quartz.QRTZ_");
store.UseWeaselForSqlServer(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    weasel.LockResource = SqlServerWeaselOptions.DefaultLockResource;
    weasel.LockTimeout = TimeSpan.FromMinutes(1);
});</code></pre>
<p><code>LockTimeout</code> bounds the wait, even past the connection's command timeout; an apply that times out fails like
any other.</p>
<table>
<thead>
<tr>
<th>Case</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>memory-optimized tables (<code>tables_sqlServerMOT.sql</code>)</td>
<td>refused before anything runs; keep that script</td>
</tr>
<tr>
<td>SQL Server before 2016 (<code>tables_sqlServer_Below2016.sql</code>)</td>
<td>not supported</td>
</tr>
<tr>
<td><code>FK_QRTZ_BLOB_TRIGGERS_QRTZ_TRIGGERS</code></td>
<td>not modelled: <code>tables_sqlServer.sql</code> never created it, nor does <code>ProvisionSchema()</code> since 4.4; an older provisioned one is kept</td>
</tr>
<tr>
<td>a <code>numeric</code> column's precision</td>
<td>not compared</td>
</tr>
</tbody></table>
<h2 id="mysql">MySQL</h2>
<p>The database is the table prefix's: <code>quartz.QRTZ_</code> puts the tables in database <code>quartz</code>. Without one it is the
connection string's <code>Database</code>; a connection that names none is refused. Weasel's own default, <code>public</code>, is
never used. Every name is the script's, and the foreign keys are the ones InnoDB names: <code>QRTZ_TRIGGERS_ibfk_1</code>.</p>
<p>Every apply takes a user lock (<code>GET_LOCK</code>) first, on a connection of its own, so nodes starting together, or a
node starting during <code>db-apply</code>, take turns. It needs no privilege. The lock is scoped to the server, not the
database: schedulers on other databases of one server take turns too, unless each has its own <code>LockName</code>.</p>
<pre data-lang="csharp"><code>store.UseWeaselForMySql(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    // server-wide: give each database its own name to keep their applies apart
    weasel.LockName = MySqlWeaselOptions.DefaultLockName;
    weasel.LockTimeout = TimeSpan.FromMinutes(1);
});</code></pre>
<p><code>LockTimeout</code> bounds the wait, even past the connection's command timeout; an apply that times out fails like
any other.</p>
<table>
<thead>
<tr>
<th>Case</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>MySQL 5.7</td>
<td>not supported: it ignores <code>PRIORITY DESC</code>, so <code>IDX_QRTZ_T_NFT_ST</code> reads as changed on every apply</td>
</tr>
<tr>
<td>MySql.Data (<code>UseMySql</code>)</td>
<td>refused at startup: Weasel speaks MySqlConnector only</td>
</tr>
<tr>
<td>a prefix naming a database that does not exist</td>
<td>created, which needs the <code>CREATE</code> privilege</td>
</tr>
<tr>
<td>a <code>DECIMAL</code>'s precision, a column default</td>
<td>not compared</td>
</tr>
</tbody></table>
<h2 id="oracle">Oracle</h2>
<p>The schema is the table prefix's: <code>quartz.QRTZ_</code> puts the tables in schema <code>QUARTZ</code>. Without one it is the
session's current schema, <code>SYS_CONTEXT('USERENV', 'CURRENT_SCHEMA')</code>: the login's own, or the schema a logon
trigger moves the session to. Weasel's own default, <code>WEASEL</code>, is never used. Every name is the script's:
<code>QRTZ_TRIGGERS_PK</code>, <code>QRTZ_TRIGGER_TO_JOBS_FK</code>, <code>IDX_QRTZ_T_NFT_ST</code>.</p>
<p>No lock is taken, because <code>DBMS_LOCK</code> needs an <code>EXECUTE</code> grant the store never needs. Appliers race instead, as
<code>ProvisionSchema()</code> does: an apply that loses a statement to another session (ORA-00054, ORA-00955, ORA-01418,
ORA-01430, ORA-02260, ORA-02275) reads the schema again, and stops when another process has finished it
(event 10009). It gives up after 10 attempts. Any other failure fails the apply at once, as a
<code>SchedulerException</code> naming the scheduler and the database.</p>
<table>
<thead>
<tr>
<th>Privilege</th>
<th>Needed for</th>
</tr>
</thead>
<tbody><tr>
<td><code>CREATE SESSION</code>, <code>CREATE TABLE</code>, quota on the tablespace</td>
<td>the tables in the login's own schema</td>
</tr>
<tr>
<td><code>CREATE ANY TABLE</code>, <code>ALTER ANY TABLE</code>, <code>CREATE ANY INDEX</code>, <code>SELECT ANY TABLE</code>, <code>SELECT ANY DICTIONARY</code>; quota for that schema</td>
<td>the tables in another schema</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Case</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>an index's tablespace</td>
<td>kept; not compared</td>
</tr>
<tr>
<td>a <code>NUMBER</code>'s precision, a column default</td>
<td>not compared</td>
</tr>
</tbody></table>
<h2 id="firebird">Firebird</h2>
<p>Firebird 3, 4 and 5. Firebird has no schemas, so a table prefix with a dot is refused. Every name is the
script's: <code>PK_QRTZ_TRIGGERS</code>, <code>FK_QRTZ_TRIGGERS_1</code>, <code>IDX_QRTZ_T_NFT_ST</code>.</p>
<p>No lock is taken: Weasel.Firebird has none. Every statement it runs is guarded, so a statement that loses a race
to another applier runs again and finds the object there. An apply that still fails with a race error (an object
that already exists, a catalog unique key, a lock conflict or time-out, an update conflict) reads the schema
again, and stops when another process has finished it (event 10009). Any other failure fails the apply at once,
as a <code>SchedulerException</code> naming the scheduler and the database.</p>
<table>
<thead>
<tr>
<th>Firebird</th>
<th>Longest name</th>
<th>Table prefix</th>
</tr>
</thead>
<tbody><tr>
<td>3</td>
<td>31 bytes, the default</td>
<td>at most 6 characters</td>
</tr>
<tr>
<td>4 and 5</td>
<td>63 characters, with <code>MaxIdentifierLength = 63</code></td>
<td>at most 38 characters</td>
</tr>
</tbody></table>
<p>A prefix too long for the limit is refused before anything runs. Names are never truncated.</p>
<pre data-lang="csharp"><code>// IDX_QRTZ_REPORTING_FT_INST_JOB_REQ_RCVRY is 40 characters, past Firebird 3's 31 bytes
store.ConfigureStore(options =&gt; options.TablePrefix = "QRTZ_REPORTING_");
store.UseWeaselForFirebird(weasel =&gt;
{
    // unset: the active JasperFx profile's ResourceAutoCreate, else CreateOrUpdate
    weasel.AutoCreate = AutoCreate.CreateOrUpdate;
    // only for a database Firebird 3 never opens
    weasel.MaxIdentifierLength = 63;
});</code></pre>
<table>
<thead>
<tr>
<th>Case</th>
<th>Weasel</th>
</tr>
</thead>
<tbody><tr>
<td>a UTF8 database</td>
<td>needs a page size of 16384 for the keys over Quartz's <code>VARCHAR</code> columns</td>
</tr>
<tr>
<td>a column you widened</td>
<td>refused before anything runs: Firebird cannot narrow it back</td>
</tr>
<tr>
<td>a foreign key's delete rule</td>
<td>none, as in the script; read back as <code>RESTRICT</code></td>
</tr>
</tbody></table>
<p>Weasel.Firebird was contributed to Weasel in <a href="https://github.com/JasperFx/weasel/pull/666">JasperFx/weasel#666</a>.
Thanks to the JasperFx maintainers for merging it.</p>
<h2 id="sqlite">SQLite</h2>
<ul>
<li>The store must use <code>UseSqlite</code>: Weasel speaks Microsoft.Data.Sqlite only.</li>
<li>No lock is taken. The file serializes writers, every <code>CREATE</code> is guarded, and an <code>ADD COLUMN</code> that loses a
race is re-read and found done. Any other failure fails the apply at once, as a <code>SchedulerException</code> naming
the scheduler and the database.</li>
<li>SQLite makes some changes by rebuilding the table. The rebuild keeps your own columns, indexes and foreign
keys, with their rows, and so does rolling it back with <code>db-patch</code>'s <code>.drop.sql</code>.</li>
<li>A rebuild that fails rolls back and changes nothing. The usual cause is a row that the restored foreign key
rejects, such as a trigger whose job is gone.</li>
</ul>
<h2 id="moving-off-weasel-quartz-postgres">Moving off Weasel.Quartz.Postgres</h2>
<p><a href="https://github.com/Hawxy/Weasel.Quartz">Weasel.Quartz.Postgres</a> was the first Weasel integration for
Quartz.NET — thanks to Jaedyn for building it. The Quartz.Weasel packages need Quartz 4.3; an application
still on Quartz 3.x keeps Weasel.Quartz.Postgres until it upgrades.</p>
<p>Its table and constraint names are PostgreSQL's defaults, as here, so switching renames nothing and rebuilds
no table. The first apply is a 3.x-to-4.x upgrade: <code>idx_qrtz_t_nft_st</code> is dropped and recreated in its 4.x
shape, the 4.x columns and tables are added, and any retired 3.x index names are dropped.</p>
<ol>
<li>Remove the <code>Weasel.Quartz.Postgres</code> package.</li>
<li>Replace <code>QuartzSchema.Create(...)</code> with <code>UseWeaselForPostgres()</code> on the store.</li>
<li>With Marten, replace <code>options.Storage.ExtendedSchemaObjects.AddRange(QuartzSchema.AllTables())</code> with the
feature schema above.</li>
</ol>
<blockquote class="warn">
<p><strong>WARNING</strong>  Every node in one deployment
Remove Weasel.Quartz.Postgres from every node at once. Its tables are not add-only and it applies with
<code>CreateOrUpdate</code>, so a node still running it drops the 4.x columns its model does not know.</p>
</blockquote>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/wolverine">Wolverine</a> — Quartz beside Wolverine</li>
<li><a href="#/quartz-4.x/tutorial/job-stores">Job stores</a> — the ADO.NET store and its schema</li>
<li><a href="#/database/schema-changes">Schema changes</a> — every schema version and its migration</li>
</ul>
`
})
