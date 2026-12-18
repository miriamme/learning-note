// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/job-stores", {
  ko: `<p>작업 저장소는 스케줄러의 작업 데이터를 추적합니다. 작업, 트리거, 달력 등. <code>IJobStore</code> 구현 및 설정, 속성 파일 (또는 객체)에서 <code>SchedulerFactory</code>를 제공합니다.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>은 코드를 직접 <code>JobStore</code> 인스턴스를 사용하지 않습니다. Quartz는 장면 뒤에 사용합니다. <code>JobStore</code>을 사용하려면 Scheduler 인터페이스에서만 작동합니다.</p>
</blockquote>
<h2 id="ramjobstore">RAMJobStore</h2>
<p><code>RAMJobStore</code>은 RAM의 모든 데이터를 유지합니다. 구성하는 가장 간단한 작업 저장소이며 가장 빠른 (CPU 시간에서). 신청이 종료되거나 충돌하면 모든 스케줄 정보가 손실되므로 <code>RAMJobStore</code>은 작업 및 트리거에서 "비-volatility"를 명예롭게 할 수 없습니다. 허용하거나 원하는 일부 애플리케이션을 위해; 다른 사람들을 위해 그것은 해체입니다.</p>
<p>RAMJobStore를 사용하려면 Quartz 구성</p>
<pre data-lang="text"><code> // this is actually the default, so you don't need to explicitly set this
 quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</code></pre>
<p><code>RAMJobStore</code>은 <code>StdSchedulerFactory</code>와 기본이므로 구성이 필요 없습니다.</p>
<h2 id="ado-net-job-store-adojobstore">ADO.NET 작업 스토어 (<code>AdoJobStore</code>)</h2>
<p><code>AdoJobStore</code>는 ADO.NET을 통해 데이터베이스에 모든 데이터를 유지합니다. 테이블이 기본 키에 색인을 가지고 있다면 <code>RAMJobStore</code>과 느린 구성하는 것이 더 어렵습니다.</p>
<ol>
<li><code>Quartz.NET</code> 테이블을 만듭니다. 테이블-creation SQL 스크립트는 <code>Quartz.NET</code> 배포의 데이터베이스 / 테이블 디렉터리에 있습니다. 데이터베이스에 스크립트가 없다면 기존의 것을 적용하십시오. <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">↗ database/tables</a></li>
<li>작업 저장 유형, 드라이버 delegate, 테이블 접두사 및 데이터 소스를 구성하십시오.</li>
</ol>
<p>스크립트는 <code>QRTZ_</code> (<code>QRTZ_TRIGGERS</code> 및 <code>QRTZ_JOB_DETAIL</code>와 같은)를 가진 각 테이블을 접습니다. 접두사는 <code>AdoJobStore</code>에게 무엇을 말할 때도 아무것도 할 수 있습니다. 다른 접두사는 여러 스케줄러 인스턴스를 위해 테이블의 여러 세트를 허용하며, 하나의 데이터베이스를 공유합니다.</p>
<p><code>JobStoreTX</code>은 자체 거래를 만들고 일반적으로 원하는 구현입니다. 애플리케이션의 자신의 데이터베이스 작업과 함께 스케줄을 커밋하려면 <code>JobStoreTX</code>은 기존 트랜잭션에 참여할 수도 있습니다. <a href="#/quartz-3.x/tutorial/job-stores#joining-an-existing-transaction">↗ 기존 거래에 참여하는 설명입니다</a></p>
<p><code>Quartz.NET</code> 속성에 정의 된 데이터 소스, <code>AdoJobStore</code>의 데이터베이스 연결을 공급. 그것은 연결 문자열과 ADO.NET delegate 정보를 보유합니다.</p>
<h3 id="configuring-quartz-to-use-jobstoretx">Quartz을 사용하여 <code>JobStoreTx</code>를 구성하는 것</h3>
<pre data-lang="text"><code>    quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX, Quartz</code></pre>
<p>다음, 특정 데이터베이스에 대한 ADO.NET 작업을 수행하는 <code>IDriverDelegate</code> 구현을 선택합니다. <code>StdAdoDelegate</code>는 "vanilla"ADO.NET 코드와 SQL을 사용합니다. 데이터베이스에 delegate가 없다면만 사용하세요: 특정 delegates는 데이터베이스에 대한 더 나은 작업 또는 데이터베이스에 대한 작업 수행을 합니다. 다른 대표는 <code>Quartz.Impl.AdoJobStore</code> 네임스페이스 또는 그 하위 네임스페이스에 있습니다.</p>
<blockquote>
<p><strong>TIP</strong> <code>Quartz.NET</code> 경고를 사용하면 기본 <code>StdAdoDelegate</code>를 사용하므로 많은 트리거와 함께 선택하기가 좋지 않습니다. 특정한 delegates에는 한계 결과 세트 길이 (<code>SqlServerDelegate</code>는 <code>TOP n</code>, <code>PostgreSQLDelegate</code> <code>LIMIT n</code>, <code>OracleDelegate</code> <code>ROWCOUNT() &lt;= n</code> 등을 사용합니다) SQL가 있습니다.</p>
</blockquote>
<p>delegate의 클래스 이름을 설정:</p>
<p><code>AdoJobStore</code>을 사용하여 <code>DriverDelegate</code>를 구성하는 것</p>
<pre data-lang="text"><code>    quartz.jobStore.driverDelegateType = Quartz.Impl.AdoJobStore.StdAdoDelegate, Quartz</code></pre>
<p>테이블 접두사 설정:</p>
<p><strong>테이블 접두사로 AdoJobStore 구성</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.tablePrefix = QRTZ_</code></pre>
<p>데이터 소스를 사용하도록 설정하십시오. Quartz 속성에서 정의되어야합니다. 여기에는 "myDS":</p>
<p><code>AdoJobStore</code> 를 구성하는 데이터 소스의 이름</p>
<pre data-lang="text"><code>    quartz.jobStore.dataSource = myDS</code></pre>
<p>데이터 소스의 연결 문자열 및 데이터베이스 제공 업체를 설정합니다. 연결 문자열은 드라이버의 표준 ADO.NET 연결 문자열입니다. 공급자는 데이터베이스 드라이버를 요약하므로 Quartz은 느슨하게 결합됩니다.</p>
<p><strong>Data Source의 Connection String 및 Database Provider 설정</strong></p>
<pre data-lang="text"><code>     quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartz;Uid=quartznet;Pwd=quartznet
     quartz.dataSource.myDS.provider = MySql</code></pre>
<p>지원된 데이터베이스 공급자:</p>
<ul>
<li><code>SqlServer</code> - SQL Server 드라이버<ul>
<li>전체 프레임워크를 위해 기본적으로 System.Data.<code>SqlClient</code> (Quartz 3.1 제외)</li>
<li>Quartz 3.2에서 .NET 코어를 위해 기본적으로 Microsoft.Data.<code>SqlClient</code>에 의해</li>
</ul>
</li>
<li><code>SystemDataSqlClient</code> - .NET Core (기본 프레임워크)에 별도로 사용 가능</li>
<li><code>MicrosoftDataSqlClient</code> - 풀 프레임워크 (기본값 .NET 코어)에 별도로 사용 가능</li>
<li><code>OracleODP</code> - Oracle의 Oracle 드라이버</li>
<li><code>OracleODPManaged</code> - Oracle 11 용 Oracle의 관리 드라이버</li>
<li><code>MySql</code> - <code>MySQL</code> 연결관/.NET</li>
<li><code>SQLite</code> - <code>SQLite</code> ADO.NET 공급자</li>
<li><code>SQLite-Microsoft</code> - Microsoft SQLite ADO.NET 공급자</li>
<li><code>Firebird</code> - <code>Firebird</code> ADO.NET 공급자</li>
<li><code>Npgsql</code> - PostgreSQL Npgsql</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 커뮤니티는 <code>NoSQL</code> 데이터베이스의 예에 대해 다른 많은 공급자를 기여합니다. <code>Quartz.NET</code> 프로젝트는 지원하지 않습니다.</p>
</blockquote>
<p><strong>최신 드라이버 버전을 사용할 때 하나 사용할 수 있습니다; 어셈블리 바인딩 리디렉션을 추가 합니다.</strong></p>
<p>스케줄러가 매우 바빴다면 (실내 풀 사이즈로 많은 작업으로 항상 실행), 스레드 풀 사이즈 + 1에 대한 데이터 소스의 연결 수를 설정 이것은 일반적으로 ADO.NET 연결 문자열에 설정; 드라이버의 문서를 참조하십시오.</p>
<p><code>quartz.jobStore.useProperties</code>은 "true"(기본 false)로 <code>AdoJobStore</code>를 모든 <code>JobDataMap</code> 값이 문자열인지 말해줍니다. 그들은 BLOB 칼럼에 serialized 객체 대신 이름값 쌍으로 저장됩니다. 이것은 장기간에 더 안전합니다, 그것은 BLOB로 일련을 비 스링 클래스의 클래스 버전을 피하기 때문에.</p>
<h3 id="configuring-adojobstore-to-use-strings-as-jobdatamap-values"><code>AdoJobStore</code> 구성은 문자열을 <code>JobDataMap</code> 값으로 사용합니다</h3>
<blockquote>
<p><strong>TIP</strong> 권장 : 그것은 매우 유형 직렬화 문제의 위험을 감소시킵니다.</p>
</blockquote>
<pre data-lang="text"><code>    quartz.jobStore.useProperties = true</code></pre>
<h3 id="choosing-a-serializer">serializer를 선택</h3>
<p><code>Quartz.NET</code>은 바이너리 및 JSON 직렬화를 지원합니다. 이진 직렬화는 신중한: 미래 버전은 그것을 지원하지 않을 것입니다.</p>
<ul>
<li>System.Text.Json에 근거를 둔 JSON serialization: <a href="#/quartz-3.x/packages/system-text-json">Quartz.Serialization.SystemTextJson</a> <code>NuGet</code> 포장</li>
<li>Newtonsoft.Json에 근거를 둔 JSON serialization: <a href="#/quartz-3.x/packages/json-serialization">Quartz.Serialization.Json</a> <code>NuGet</code> 포장</li>
</ul>
<blockquote><p>참고 — 새 프로젝트의 영구 저장 형식으로 JSON을 권장합니다. 키와 값이 문자열만 허용되도록 useProperties를 true로 설정하는 것도 적극적으로 고려하세요.</p></blockquote>
<h4 id="using-code">코드를 사용하여</h4>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    // it's generally recommended to stick with
    // string property keys and values when serializing
    store.UseProperties = true;

    ....

    store.UseSystemTextJsonSerializer();
});
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
<h4 id="using-properties">속성을 사용하여</h4>
<pre data-lang="csharp"><code>    // "stj" is an alias for "Quartz.Simpl.SystemTextJsonObjectSerializer, Quartz.Serialization.SystemTextJson"
    // "newtonsoft" and "json" are aliases for "Quartz.Simpl.JsonObjectSerializer, Quartz.Serialization.Json"
    quartz.serializer.type = stj</code></pre>
<h3 id="joining-an-existing-transaction">기존 거래에 참여하는 설명입니다</h3>
<p>기본적으로 <code>AdoJobStore</code>은 자체 연결과 커밋을 스케쥴링 작업이 완료된 후 바로 커밋합니다. 데이터 저장 및 그 다음에 행동하는 작업을 스케줄링, 그리고 다른 실패 동안 하나의 성공할 수 있습니다.</p>
<p><code>quartz.jobStore.acceptEnlistedTransactions</code> 설정 <code>true</code> 작업 저장소에 가입하여 애플리케이션을 소유, 그래서 스케줄링은 작업의 나머지와 함께 또는 전혀.</p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    store.UsePostgres(connectionString);
    store.AcceptEnlistedTransactions();
});</code></pre>
<p>그런 다음 연결과 거래가 범위를 지속하기위한 스케줄러에 대한:</p>
<pre data-lang="csharp"><code>await using var tx = await dbContext.Database.BeginTransactionAsync();

dbContext.Add(entity);
await dbContext.SaveChangesAsync();

using (scheduler.EnlistTransaction(tx.GetDbTransaction()))
{
    await scheduler.ScheduleJob(job, trigger);
    await tx.CommitAsync();
}</code></pre>
<p>EF Core, Dapper 또는 Plain ADO.NET에서 <code>DbConnection</code> 및 <code>DbTransaction</code>가 작동 중입니다.</p>
<blockquote class="warn">
<p>연결에 손을 떼는 것은 부분이 걸릴 수있는 유일한 방법입니다. 혼자 <code>TransactionScope</code> 주위는 충분하지 않습니다 : 자체에 대한 작업 저장소가 목적에 따라 유지되므로 스케줄링은 별도로 커밋합니다. 범위 내에서의 연결을 열고 그 것을 나열합니다.</p>
</blockquote>
<p><code>TransactionScope</code> 내부는 연결이 거래를 수행 할 수 있도록 동일한 형태입니다.</p>
<pre data-lang="csharp"><code>var options = new TransactionOptions { IsolationLevel = IsolationLevel.ReadCommitted };
using var scope = new TransactionScope(TransactionScopeOption.Required, options, TransactionScopeAsyncFlowOption.Enabled);

using var connection = new NpgsqlConnection(connectionString);
await connection.OpenAsync();

// ... your own work on this connection ...

using (scheduler.EnlistConnection(connection))
{
    await scheduler.ScheduleJob(job, trigger);
}

scope.Complete();</code></pre>
<p>하나의 연결을 공유하고 Npgsql과 같은 공급자에 의해 지원되지 않는 배포 된 하나에 홍보되는 거래도 유지.</p>
<p>이 작업을 수행하기 전에:</p>
<ul>
<li><strong>현재 비동기적인 상황에 대한 대응이 가능합니다.</strong> 스케줄러가 <code>TransactionScope</code>이 <code>TransactionScopeAsyncFlowOption.Enabled</code>를 필요로 하는 경우, 같은 경우, 동일한 범위에서 설정한다. <code>async</code>  헬퍼 내부에 나열하지 않는 콜러에 대한 목록.</li>
<li>작업 저장소가 거래에 걸리기 때문에, 당신이 커밋하거나 롤백까지 잠금이 개최됩니다. 거래가 짧은 상태 유지: 긴 한 블록 트리거 취득, misfire 핸들러 및 클러스터 체크 인. 같은 이유로, 첫 번째 시간 동안 스케줄러를 시작으로 enlistment 범위는 오류로 거부됩니다. 대기 중 하나가 거부되지 않도록 주의하십시오.</li>
<li>자신의 <code>DbTransaction</code>을 사용하면, 커밋 후의 열거 범위를 훼손합니다. 스케줄러에 대한 공개 스케줄 변경을 거부합니다. 이전, 아직 볼 수 없습니다 행에 스케줄러가 될 것입니다. <code>TransactionScope</code>에서 범위가 결과를보고하므로 목록은 먼저 닫을 수 있습니다 (위의 샘플에서), 아무것도 거래가 다시 롤을하면 신호가 없습니다.</li>
<li>Await 스케줄러는 한 번에 한 번에 호출합니다. 연결은 한 번에 트랜잭션을 수행하고 두 개의 작업을 한 번에 제공 할 수 없습니다.</li>
<li><strong>Transient 데이터베이스 오류는 거래 내부에 영향을 미치지 않습니다.</strong> 대부분의 공급자는 이미 실패했습니다. 오류가 발생했고, 그 거래에서 자신의 작업 중 하나가 처리하는 것이 좋습니다.</li>
<li>반도가 트랜잭션에 대한 진술을 남길 수있는 작업; 다시 롤에 대한 savepoint가 없습니다.</li>
<li>이 모드는 스케줄러가 클러스터되지 않을 때 데이터베이스 잠금을 사용합니다. 트랜잭션이 스케줄링 작업을 능숙하기 때문에 처리 잠금이 해제되기 전에 릴리스 될 것입니다. SQLite는 예외입니다: 그것은 항상 공정에 잠그고, 그래서 동시 스케줄러 가동은 당신의 거래가 완료될 때까지 "database는 잠겨집니다" 실패할 수 있습니다. Quartz는 스타트업에 대한 경고를 기록합니다.</li>
<li>Scheduler의 자체 작업 (아크릴 트리거, 오해피, 클러스터 체크 인 처리)은 항상 자신의 연결을 사용하고 비범죄입니다.</li>
<li><code>JobStoreCMT</code>은 컨테이너 관리 거래 내에서 실행되는 이전 지점의 예외입니다. 그 자체 연결 목록은 항상 가지고 있습니다.</li>
</ul>
`,
  en: `<p>A job store keeps track of the scheduler's work data: jobs, triggers, calendars and so on. Choose the <code>IJobStore</code> implementation, and its settings, in the properties file (or object) you give the SchedulerFactory.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Never use a JobStore instance directly in your code. Quartz uses it behind the scenes: configure which JobStore to use, then work only with the Scheduler interface.</p>
</blockquote>
<h2 id="ramjobstore">RAMJobStore</h2>
<p><code>RAMJobStore</code> keeps all its data in RAM. It is the simplest job store to configure and the fastest (in CPU time). When your application ends or crashes, all scheduling information is lost, so RAMJobStore cannot honor "non-volatility" on jobs and triggers. For some applications that is acceptable or even desired; for others it is disastrous.</p>
<p><strong>Configuring Quartz to use RAMJobStore</strong></p>
<pre data-lang="text"><code> // this is actually the default, so you don't need to explicitly set this
 quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</code></pre>
<p><code>RAMJobStore</code> is the default with <code>StdSchedulerFactory</code>, so nothing needs configuring.</p>
<h2 id="ado-net-job-store-adojobstore">ADO.NET Job Store (AdoJobStore)</h2>
<p>AdoJobStore keeps all its data in a database via ADO.NET. It is harder to configure than <code>RAMJobStore</code> and slower, though not by much if the tables have indexes on the primary keys.</p>
<ol>
<li>Create the Quartz.NET tables. Table-creation SQL scripts are in the <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables</a> directory of the Quartz.NET distribution. If there is no script for your database, adapt an existing one.</li>
<li>Configure the job store type, driver delegate, table prefix and data source, as below.</li>
</ol>
<p>The scripts prefix every table with <code>QRTZ_</code> (such as <code>QRTZ_TRIGGERS</code> and <code>QRTZ_JOB_DETAIL</code>). The prefix can be anything, as long as you tell AdoJobStore what it is. Different prefixes let several sets of tables, for several scheduler instances, share one database.</p>
<p><code>JobStoreTX</code> creates its own transactions and is the implementation you normally want. To commit scheduling together with your application's own database work, <code>JobStoreTX</code> can also join a transaction you own: see <a href="#/quartz-3.x/tutorial/job-stores#joining-an-existing-transaction">Joining an existing transaction</a>.</p>
<p>A data source, defined in your Quartz.NET properties, supplies AdoJobStore's database connections. It holds the connection string and ADO.NET delegate information.</p>
<h3 id="configuring-quartz-to-use-jobstoretx">Configuring Quartz to use JobStoreTx</h3>
<pre data-lang="text"><code>    quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX, Quartz</code></pre>
<p>Next, select the <code>IDriverDelegate</code> implementation, which does the ADO.NET work for your specific database. <code>StdAdoDelegate</code> uses "vanilla" ADO.NET code and SQL. Use it only if there is no delegate for your database: specific delegates usually perform better or work around database-specific issues. Other delegates are in the <code>Quartz.Impl.AdoJobStore</code> namespace or its sub-namespaces.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz.NET warns if you use the default StdAdoDelegate, because it performs poorly with many triggers to select from. Specific delegates have SQL that limits result set length (SqlServerDelegate uses <code>TOP n</code>, PostgreSQLDelegate <code>LIMIT n</code>, OracleDelegate <code>ROWCOUNT() &lt;= n</code> etc.).</p>
</blockquote>
<p>Set the delegate's class name:</p>
<p><strong>Configuring AdoJobStore to use a DriverDelegate</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.driverDelegateType = Quartz.Impl.AdoJobStore.StdAdoDelegate, Quartz</code></pre>
<p>Set the table prefix:</p>
<p><strong>Configuring AdoJobStore with the Table Prefix</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.tablePrefix = QRTZ_</code></pre>
<p>Set the data source to use. It must also be defined in your Quartz properties; here it is "myDS":</p>
<p><strong>Configuring AdoJobStore with the name of the data source to use</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.dataSource = myDS</code></pre>
<p>Set the data source's connection string and database provider. The connection string is the driver's standard ADO.NET connection string. The provider abstracts the database driver, so Quartz is loosely coupled to it.</p>
<p><strong>Setting Data Source's Connection String And Database Provider</strong></p>
<pre data-lang="text"><code>     quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartz;Uid=quartznet;Pwd=quartznet
     quartz.dataSource.myDS.provider = MySql</code></pre>
<p>Supported database providers:</p>
<ul>
<li><code>SqlServer</code> - SQL Server driver<ul>
<li>For full framework this is by default System.Data.SqlClient (except in Quartz 3.1)</li>
<li>From Quartz 3.2 onwards for .NET Core this is by default Microsoft.Data.SqlClient</li>
</ul>
</li>
<li><code>SystemDataSqlClient</code> - Available separately on .NET Core (default for full framework)</li>
<li><code>MicrosoftDataSqlClient</code> - Available separately on full framework (default for .NET Core)</li>
<li><code>OracleODP</code> - Oracle's Oracle Driver</li>
<li><code>OracleODPManaged</code> - Oracle's managed driver for Oracle 11</li>
<li><code>MySql</code> - MySQL Connector/.NET</li>
<li><code>SQLite</code> - SQLite ADO.NET Provider</li>
<li><code>SQLite-Microsoft</code> - Microsoft SQLite ADO.NET Provider</li>
<li><code>Firebird</code> - Firebird ADO.NET Provider</li>
<li><code>Npgsql</code> - PostgreSQL Npgsql</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
The community contributes many other providers, for example for NoSQL databases. The Quartz.NET project does not support them.</p>
</blockquote>
<p><strong>Use the latest driver version when one is available; add an assembly binding redirect.</strong></p>
<p>If your scheduler is very busy (nearly always running as many jobs as the thread pool size), set the data source's connection count to about the thread pool size + 1. This is usually set in the ADO.NET connection string; see your driver's documentation.</p>
<p><code>quartz.jobStore.useProperties</code> set to "true" (default false) tells AdoJobStore that all JobDataMap values are strings. They are then stored as name-value pairs instead of serialized objects in the BLOB column. This is safer in the long term, because it avoids the class versioning issues of serializing non-String classes into a BLOB.</p>
<h3 id="configuring-adojobstore-to-use-strings-as-jobdatamap-values">Configuring AdoJobStore to use strings as JobDataMap values</h3>
<blockquote>
<p><strong>TIP</strong> 
Recommended: it greatly reduces the risk of type serialization issues.</p>
</blockquote>
<pre data-lang="text"><code>    quartz.jobStore.useProperties = true</code></pre>
<h3 id="choosing-a-serializer">Choosing a serializer</h3>
<p>Quartz.NET supports binary and JSON serialization. Binary serialization is discouraged: future versions will not support it.</p>
<ul>
<li>JSON serialization based on System.Text.Json: the <a href="#/quartz-3.x/packages/system-text-json">Quartz.Serialization.SystemTextJson</a> NuGet package</li>
<li>JSON serialization based on Newtonsoft.Json: the <a href="#/quartz-3.x/packages/json-serialization">Quartz.Serialization.Json</a> NuGet package</li>
</ul>
<blockquote><p>TIP JSON is the recommended persistent format for greenfield projects. Also strongly consider setting useProperties to true, to restrict key-values to strings.</p></blockquote>
<h4 id="using-code">Using code</h4>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    // it's generally recommended to stick with
    // string property keys and values when serializing
    store.UseProperties = true;

    ....

    store.UseSystemTextJsonSerializer();
});
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
<h4 id="using-properties">Using properties</h4>
<pre data-lang="csharp"><code>    // "stj" is an alias for "Quartz.Simpl.SystemTextJsonObjectSerializer, Quartz.Serialization.SystemTextJson"
    // "newtonsoft" and "json" are aliases for "Quartz.Simpl.JsonObjectSerializer, Quartz.Serialization.Json"
    quartz.serializer.type = stj</code></pre>
<h3 id="joining-an-existing-transaction">Joining an existing transaction</h3>
<p>By default AdoJobStore opens its own connection and commits as soon as the scheduling operation is done. Saving your data and scheduling the job that acts on it are then two transactions, and one can succeed while the other fails.</p>
<p><code>quartz.jobStore.acceptEnlistedTransactions</code> set to <code>true</code> lets the job store join a transaction your application owns, so scheduling commits with the rest of your work or not at all.</p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    store.UsePostgres(connectionString);
    store.AcceptEnlistedTransactions();
});</code></pre>
<p>Then hand your connection and transaction to the scheduler for the duration of a scope:</p>
<pre data-lang="csharp"><code>await using var tx = await dbContext.Database.BeginTransactionAsync();

dbContext.Add(entity);
await dbContext.SaveChangesAsync();

using (scheduler.EnlistTransaction(tx.GetDbTransaction()))
{
    await scheduler.ScheduleJob(job, trigger);
    await tx.CommitAsync();
}</code></pre>
<p>Any <code>DbConnection</code> and <code>DbTransaction</code> works, whether from EF Core, Dapper or plain ADO.NET.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Handing over a connection is the only way to take part. An ambient <code>TransactionScope</code> alone is <strong>not</strong> enough: a connection the job store opens for itself is kept out of it on purpose, so scheduling would commit separately. Open the connection inside the scope and enlist that one.</p>
</blockquote>
<p>Inside a <code>TransactionScope</code> the shape is the same, except that the connection carries the transaction:</p>
<pre data-lang="csharp"><code>var options = new TransactionOptions { IsolationLevel = IsolationLevel.ReadCommitted };
using var scope = new TransactionScope(TransactionScopeOption.Required, options, TransactionScopeAsyncFlowOption.Enabled);

using var connection = new NpgsqlConnection(connectionString);
await connection.OpenAsync();

// ... your own work on this connection ...

using (scheduler.EnlistConnection(connection))
{
    await scheduler.ScheduleJob(job, trigger);
}

scope.Complete();</code></pre>
<p>Sharing one connection also keeps the transaction from being promoted to a distributed one, which is unavailable outside Windows and unsupported by providers such as Npgsql.</p>
<p>Before you enable this:</p>
<ul>
<li><strong>The enlistment flows with the current asynchronous context.</strong> Establish it in the same scope as the scheduler calls it covers, for the same reason <code>TransactionScope</code> needs <code>TransactionScopeAsyncFlowOption.Enabled</code>. Enlisting inside an <code>async</code> helper does not carry the enlistment back to the caller.</li>
<li><strong>Locks are held until you commit or roll back</strong>, because the job store takes them in your transaction. Keep enlisted transactions short: a long one blocks trigger acquisition, the misfire handler and cluster check-in. For the same reason, starting a scheduler for the first time inside an enlistment scope is refused with an error. Resuming one from standby is not refused, so avoid that too.</li>
<li><strong>With your own <code>DbTransaction</code>, dispose the enlistment scope after committing.</strong> Disposal signals a pending scheduling change to the scheduler; earlier, it would point the scheduler at rows it cannot see yet. Under a <code>TransactionScope</code> the scope reports the outcome, so the enlistment can close first (as in the sample above), and nothing is signalled if the transaction rolls back.</li>
<li><strong>Await scheduler calls one at a time inside a scope.</strong> A connection carries one transaction and cannot serve two operations at once.</li>
<li><strong>Transient database errors are not retried inside your transaction.</strong> On most providers the first failure has already doomed it, so the error, and any of your own work in that transaction, is yours to handle.</li>
<li><strong>An operation that fails halfway leaves its statements in your transaction</strong>; there is no savepoint to roll back to.</li>
<li><strong>This mode uses database locks even when the scheduler is not clustered</strong>, because your transaction outlives the scheduling operation and an in-process lock would be released before you commit. SQLite is the exception: it always locks in process, so a concurrent scheduler operation can fail with "database is locked" until your transaction completes. Quartz logs a warning about it at startup.</li>
<li><strong>The scheduler's own work</strong> (acquiring triggers, handling misfires, cluster check-in) always uses its own connections and is unaffected.</li>
<li><strong><code>JobStoreCMT</code> is the exception</strong> to the previous point: running inside a container-managed transaction is that store's contract, so its own connections enlist in an ambient transaction as they always have.</li>
</ul>
`
})
