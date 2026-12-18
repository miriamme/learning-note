// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/job-stores", {
  ko: `<p><code>JobStore</code>의 모든 "작업 데이터"의 추적을 유지 책임지고 스케줄러에 제공 : 작업, 트리거, 달력 등 Quartz 스케줄러 인스턴스에 적합한 I<code>JobStore</code> 구현을 선택하면 중요한 단계입니다. 운이 좋은, 선택은 당신이 그들 사이 차이를 이해 한 한 번 매우 쉽게해야 합니다. 당신은 <code>JobStore</code> 스케줄러가 사용해야 (그리고 구성 설정입니다) 속성 파일 (또는 객체)에 <code>SchedulerFactory</code>을 제공 하는 경우 스케줄러 인스턴스를 생성.</p>
<p>코드를 직접 <code>JobStore</code> 인스턴스를 사용하지 마십시오. 어떤 이유로 많은 사람들이 이것을 시도하려고합니다. <code>JobStore</code>은 Quartz 자체의 뒤쪽 상승 사용을 위해 입니다. Quartz (구성)를 <code>JobStore</code>을 사용하도록 말해야하지만, 코드의 스케줄러 인터페이스에서만 작동해야 합니다.</p>
<h2 id="ramjobstore">RAMJobStore</h2>
<p>RAM<code>JobStore</code>는 사용하기가 가장 단순 <code>JobStore</code>이며, 가장 잘 수행됩니다 ( CPU 시간의 관점에서). RAM<code>JobStore</code>는 명백한 방법으로 이름을 가져옵니다. RAM의 모든 데이터를 유지합니다. 이것은 왜 번개 빠르지 만, 구성하기가 매우 간단합니다. 단점은 애플리케이션이 종료 될 때 (또는 충돌) 스케줄 정보의 모든 손실 - 이것은 RAM<code>JobStore</code>가 작업 및 트리거에 "비-volatility"의 설정을 명예롭게하지 않는다는 것을 의미합니다. 일부 애플리케이션에는 허용 - 또는 원하는 행동, 그러나 다른 애플리케이션에 대한, 이것은 해체 될 수있다.</p>
<p>RAMJobStore를 사용하려면 Quartz 구성</p>
<pre data-lang="text"><code> quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</code></pre>
<p>RAMJobStore를 사용하려면 (<code>StdSchedulerFactory</code>)를 사용하여 어떤 특별한 작업을 수행 할 필요가 없습니다. <code>Quartz.NET</code>의 기본 구성은 작업 저장소 구현으로 RAMJobStore을 사용합니다.</p>
<h2 id="ado-net-job-store-adojobstore">ADO.NET 작업 스토어 (<code>AdoJobStore</code>)</h2>
<p><code>AdoJobStore</code>은 또한 aptly라는 이름입니다 - ADO.NET을 통해 데이터베이스의 모든 데이터를 유지합니다. 이 때문에 RAMJobStore보다 구성하는 비트보다 더 복잡하며 빠른 것은 아닙니다. 그러나 성능의 draw-back은 기본적으로 나쁜 것은 아니지만, 특히 기본 키에 인덱스를 가진 데이터베이스 테이블을 구축하는 경우.</p>
<p><code>AdoJobStore</code>을 사용하려면 먼저 <code>Quartz.NET</code>에 대한 데이터베이스 테이블 세트를 생성해야 합니다. <code>Quartz.NET</code> 배포의 "<a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables</a>" 디렉터리에 테이블-creation SQL 스크립트를 찾을 수 있습니다. 데이터베이스 유형에 대한 스크립트가 이미 없다면 기존의 하나에서 살펴보고 DB에 필요한 모든 방법으로 수정하십시오. 참고할 점은 이 스크립트에서 테이블 "QRTZ_TRIGGERS"와 "QRTZ _JOB_DETAIL"과 같은 접두사 "QRTZ"로 시작하는 모든 테이블 시작입니다. 이 접두사는 실제로 당신이 같은 것일 수 있습니다, 당신이 <code>AdoJobStore</code>를 미리 고침하는 것을 알기 때문에 (당신의 <code>Quartz.NET</code> 재산에서). 다른 접두사는 여러 개의 테이블 세트를 만들 수 있습니다. 여러 스케줄러 인스턴스를 위해 동일한 데이터베이스 내에서.</p>
<p>현재 작업 저장소의 내부 구현에 대한 유일한 옵션은 <code>JobStoreTX</code> 자체로 거래를 만듭니다. J2EE 컨테이너 관리 트랜잭션을 사용하는 <code>JobStoreCMT</code>를 선택할 수 있는 옵션이 있는 Quartz의 Java 버전과 다릅니다.</p>
<p>퍼즐의 마지막 조각은 <code>AdoJobStore</code>이 데이터베이스에 연결 할 수 있는 데이터 소스를 설정하는 것입니다. 데이터 소스는 <code>Quartz.NET</code> 속성에 정의됩니다. 데이터 소스 정보는 연결 문자열과 ADO.NET delegate 정보를 포함합니다.</p>
<p>Quartz을 사용하여 <code>JobStoreTx</code>를 구성하는 것</p>
<pre data-lang="text"><code>    quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX, Quartz</code></pre>
<p>다음, <code>JobStore</code>에 대한 I<code>DriverDelegate</code> 구현을 선택해야 합니다. <code>DriverDelegate</code>는 특정 데이터베이스에 필요한 ADO.NET 작업을 수행 할 책임입니다. <code>StdAdoDelegate</code>는 "vanilla"ADO.NET 코드 (과 SQL 문)을 사용하여 작업을 수행 할 데일게이트입니다. 데이터베이스에 특별히 만들어진 또 다른 delegate가 없다면, 이 delegate를 사용해보십시오. 특수 delegates는 데이터베이스 특정 문제에 대한 성능 또는 작업이 더 좋습니다. 다른 대표는 "<code>Quartz.Impl.AdoJobStore</code>" 네임스페이스 또는 하위 네임스페이스에서 찾을 수 있습니다.</p>
<p>참고: <code>Quartz.NET</code>은 기본 <code>StdAdoDelegate</code>를 사용하여 선택하기 위해 트리거의 많은 경우 빈번한 성능이있을 때 경고를 발급합니다. 특정한 대표는 한계 결과 세트 길이 (SQLServerDelegate 용도 TOP n, <code>PostgreSQLDelegate</code> LIMIT n, <code>OracleDelegate</code> ROWCOUNT() &lt;= n 등)에 특별한 SQL을 가지고 있습니다.</p>
<p>delegate를 선택한 후, <code>AdoJobStore</code>의 delegate로 클래스 이름을 설정하여 사용하세요.</p>
<p><code>AdoJobStore</code>을 사용하여 <code>DriverDelegate</code>를 구성하는 것</p>
<pre data-lang="text"><code>    quartz.jobStore.driverDelegateType = Quartz.Impl.AdoJobStore.StdAdoDelegate, Quartz</code></pre>
<p>다음, 당신은 <code>JobStore</code> 테이블 접두사 (위 위에 discussed)를 알려야합니다.</p>
<p><strong>테이블 접두사로 AdoJobStore 구성</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.tablePrefix = QRTZ_</code></pre>
<p>그리고 마지막으로, 당신은 데이터 소스가 <code>JobStore</code>에 의해 사용되어야 설정해야 합니다. 이름의 데이터 소스는 Quartz 속성에 정의되어야 합니다. 이 경우 Quartz는 데이터 소스 이름 "myDS"(즉 구성 속성에서 다른 것을 정의합니다)를 사용해야 합니다.</p>
<p><code>AdoJobStore</code> 를 구성하는 데이터 소스의 이름</p>
<pre data-lang="text"><code>    quartz.jobStore.dataSource = myDS</code></pre>
<p>구성에 필요한 마지막 것은 데이터 소스 연결 문자열 정보 및 데이터베이스 공급자를 설정하는 것입니다. 연결 문자열은 드라이버의 특정 표준 ADO.NET 연결입니다. 데이터베이스 공급자는 데이터베이스 드라이버의 요약이며 데이터베이스 드라이버와 Quartz 사이의 느슨한 연결을 만듭니다.</p>
<p><strong>Data Source의 Connection String 및 Database Provider 설정</strong></p>
<pre data-lang="text"><code>     quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartz;Uid=quartznet;Pwd=quartznet
     quartz.dataSource.myDS.provider = MySql-50</code></pre>
<p>현재 데이터베이스 제공업체가 지원됩니다:</p>
<ul>
<li><code>SqlServer</code>-20 - .NET Framework 2.0 용 SQL Server 드라이버</li>
<li><code>OracleODP</code>-20 - Oracle의 Oracle 드라이버</li>
<li>Oracle 11 용 <code>OracleODPManaged</code>-1123-40 Oracle의 관리 드라이버</li>
<li>Oracle 12 용 <code>OracleODPManaged</code>-1211-40 Oracle의 관리 드라이버</li>
<li><code>MySql</code>-50 - <code>MySQL</code> 커넥터 / .NET v. 5.0 (.NET 2.0)</li>
<li><code>MySql</code>-51 - <code>MySQL</code> 커넥터 /:NET v. 5.1 (.NET 2.0)</li>
<li><code>MySql</code>-65 - <code>MySQL</code> 커넥터 /:NET v. 6.5 (.NET 2.0)</li>
<li>SQLite-10 - SQLite ADO.NET 2.0 공급자 v. 1.0.56 (.NET 2.0)</li>
<li>Firebird-201 - Firebird ADO.NET 2.0 공급자 v. 2.0.1 (.NET 2.0)</li>
<li>Firebird-210 - Firebird ADO.NET 2.0 공급자 v. 2.1.0 (.NET 2.0)</li>
<li>Npgsql-20 - PostgreSQL Npgsql</li>
</ul>
<p><strong>새 버전이 사용할 수 있는 경우 최신 버전을 사용해야 하며 조립 바인딩을 만듭니다.</strong></p>
<p>Scheduler가 매우 바빴다면 (즉, 거의 항상 스레드 풀의 크기로 작업의 동일한 수를 실행하면, 아마 데이터 소스의 연결 수를 스레드 풀 + 1.의 크기로 설정해야 합니다) 이것은 일반적으로 ADO.NET 연결 문자열에 구성됩니다. 자세한 내용은 드라이버 구현을 참조하십시오.</p>
<p>"quartz.jobStore.useProperties" config 매개변수는 <code>JobDataMaps</code>의 모든 값이 문자열이 될 <code>AdoJobStore</code>을 지시하기 위해 "true"(기본값)로 설정할 수 있으며, BLOB 열에 직렬화된 형태로 더 복잡한 객체를 저장하기 보다는 name-value 쌍으로 저장될 수 있습니다. 이것은 당신이 BLOB에 당신의 비강사 종류를 일관되게 하는 종류 표를 하는 문제점을 피하기 때문에 장기에 있는 매우 더 안전한, 입니다.</p>
<p><code>AdoJobStore</code> 구성은 문자열을 <code>JobDataMap</code> 값으로 사용하도록 설정(추천)</p>
<pre data-lang="text"><code>    quartz.jobStore.useProperties = true</code></pre>
`,
  en: `<p>JobStore's are responsible for keeping track of all the "work data" that you give to the scheduler:
jobs, triggers, calendars, etc. Selecting the appropriate IJobStore implementation for your Quartz scheduler instance is an important step.
Luckily, the choice should be a very easy one once you understand the differences between them.
You declare which JobStore your scheduler should use (and it's configuration settings) in the properties file (or object) that
you provide to the SchedulerFactory that you use to produce your scheduler instance.</p>
<p><em>Never use a JobStore instance directly in your code. For some reason many people attempt to do this.
The JobStore is for behind-the-scenes use of Quartz itself. You have to tell Quartz (through configuration) which JobStore to use,
but then you should only work with the Scheduler interface in your code.</em></p>
<h2 id="ramjobstore">RAMJobStore</h2>
<p>RAMJobStore is the simplest JobStore to use, it is also the most performant (in terms of CPU time).
RAMJobStore gets its name in the obvious way: it keeps all of its data in RAM. This is why it's lightning-fast,
and also why it's so simple to configure. The drawback is that when your application ends (or crashes) all of
the scheduling information is lost - this means RAMJobStore cannot honor the setting of "non-volatility" on jobs and triggers.
For some applications this is acceptable - or even the desired behavior, but for other applications, this may be disastrous.</p>
<p><strong>Configuring Quartz to use RAMJobStore</strong></p>
<pre data-lang="text"><code> quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</code></pre>
<p>To use RAMJobStore (and assuming you're using StdSchedulerFactory) you don't need to do anything special. Default configuration
of Quartz.NET uses RAMJobStore as job store implementation.</p>
<h2 id="ado-net-job-store-adojobstore">ADO.NET Job Store (AdoJobStore)</h2>
<p>AdoJobStore is also aptly named - it keeps all of its data in a database via ADO.NET.
Because of this it is a bit more complicated to configure than RAMJobStore, and it also is not as fast.
However, the performance draw-back is not terribly bad, especially if you build the database tables with indexes on the primary keys.</p>
<p>To use AdoJobStore, you must first create a set of database tables for Quartz.NET to use.
You can find table-creation SQL scripts in the "<a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables</a>" directory of the Quartz.NET distribution.
If there is not already a script for your database type, just look at one of the existing ones, and modify it in any way necessary for your DB.
One thing to note is that in these scripts, all the the tables start with the prefix "QRTZ_"
such as the tables "QRTZ_TRIGGERS", and "QRTZ_JOB_DETAIL". This prefix can actually be anything you'd like, as long as you inform AdoJobStore
what the prefix is (in your Quartz.NET properties). Using different prefixes may be useful for creating multiple sets of tables,
for multiple scheduler instances, within the same database.</p>
<p>Currently the only option for the internal implementation of job store is JobStoreTX which creates transactions by itself.
This is different from Java version of Quartz where there is also option to choose JobStoreCMT which uses J2EE container
managed transactions.</p>
<p>The last piece of the puzzle is setting up a data source from which AdoJobStore can get connections to your database.
Data sources are defined in your Quartz.NET properties. Data source information contains the connection string
and ADO.NET delegate information.</p>
<p><strong>Configuring Quartz to use JobStoreTx</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.type = Quartz.Impl.AdoJobStore.JobStoreTX, Quartz</code></pre>
<p>Next, you need to select a IDriverDelegate implementation for the JobStore to use.
The DriverDelegate is responsible for doing any ADO.NET work that may be needed for your specific database.
StdAdoDelegate is a delegate that uses "vanilla" ADO.NET code (and SQL statements) to do its work.
If there isn't another delegate made specifically for your database, try using this delegate -
special delegates usually have better performance or workarounds for database specific issues.
Other delegates can be found in the "Quartz.Impl.AdoJobStore" namespace, or in its sub-namespaces.</p>
<p><strong>NOTE:</strong> Quartz.NET will issue warning if you are using the default StdAdoDelegate as it has poor performance
when you have a lot of triggers to select from. Specific delegates have special SQL to limit result
set length (SQLServerDelegate uses TOP n, PostgreSQLDelegate LIMIT n, OracleDelegate ROWCOUNT() &lt;= n etc.).</p>
<p>Once you've selected your delegate, set its class name as the delegate for AdoJobStore to use.</p>
<p><strong>Configuring AdoJobStore to use a DriverDelegate</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.driverDelegateType = Quartz.Impl.AdoJobStore.StdAdoDelegate, Quartz</code></pre>
<p>Next, you need to inform the JobStore what table prefix (discussed above) you are using.</p>
<p><strong>Configuring AdoJobStore with the Table Prefix</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.tablePrefix = QRTZ_</code></pre>
<p>And finally, you need to set which data source should be used by the JobStore. The named data source must also be defined in your Quartz properties.
In this case, we're specifying that Quartz should use the data source name "myDS" (that is defined elsewhere in the configuration properties).</p>
<p><strong>Configuring AdoJobStore with the name of the data source to use</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.dataSource = myDS</code></pre>
<p>One last thing that is needed for the configuration is to set data source connection string information and database provider. Connection
string is the standard ADO.NET connection which is driver specific. Database provider is an abstraction of database drivers to create
loose coupling between database drivers and Quartz.</p>
<p><strong>Setting Data Source's Connection String And Database Provider</strong></p>
<pre data-lang="text"><code>     quartz.dataSource.myDS.connectionString = Server=localhost;Database=quartz;Uid=quartznet;Pwd=quartznet
     quartz.dataSource.myDS.provider = MySql-50</code></pre>
<p>Currently following database providers are supported:</p>
<ul>
<li>SqlServer-20 - SQL Server driver for .NET Framework 2.0</li>
<li>OracleODP-20 - Oracle's Oracle Driver</li>
<li>OracleODPManaged-1123-40 Oracle's managed driver for Oracle 11</li>
<li>OracleODPManaged-1211-40 Oracle's managed driver for Oracle 12</li>
<li>MySql-50 - MySQL Connector/.NET v. 5.0 (.NET 2.0)</li>
<li>MySql-51 - MySQL Connector/:NET v. 5.1 (.NET 2.0)</li>
<li>MySql-65 - MySQL Connector/:NET v. 6.5 (.NET 2.0)</li>
<li>SQLite-10 - SQLite ADO.NET 2.0 Provider v. 1.0.56 (.NET 2.0)</li>
<li>Firebird-201 - Firebird ADO.NET 2.0 Provider v. 2.0.1 (.NET 2.0)</li>
<li>Firebird-210 - Firebird ADO.NET 2.0 Provider v. 2.1.0 (.NET 2.0)</li>
<li>Npgsql-20 - PostgreSQL Npgsql</li>
</ul>
<p><strong>You can and should use latest version of driver if newer is available, just create an assembly binding redirect</strong></p>
<p>If your Scheduler is very busy (i.e. nearly always executing the same number of jobs as the size of the thread pool, then you should
probably set the number of connections in the data source to be the about the size of the thread pool + 1.) This is commonly configured
in the ADO.NET connection string - see your driver implementation for details.</p>
<p>The "quartz.jobStore.useProperties" config parameter can be set to "true" (defaults to false) in order to instruct AdoJobStore that all values in JobDataMaps will be strings,
and therefore can be stored as name-value pairs, rather than storing more complex objects in their serialized form in the BLOB column. This is much safer in the long term,
as you avoid the class versioning issues that there are with serializing your non-String classes into a BLOB.</p>
<p><strong>Configuring AdoJobStore to use strings as JobDataMap values (recommended)</strong></p>
<pre data-lang="text"><code>    quartz.jobStore.useProperties = true</code></pre>
`
})
