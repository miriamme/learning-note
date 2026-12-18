// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/job-stores", {
  ko: `<p>작업 저장소는 스케줄러의 작업 데이터를 유지: 작업, 트리거, 달력. 일정기를 구성하는 곳을 선택, <code>q.UseInMemoryStore()</code> 또는 <code>q.UsePersistentStore(…)</code> 내부 <code>AddQuartz</code>.</p>
<table>
<thead>
<tr>
<th>저장소</th>
<th>데이터를 계속</th>
<th>속도</th>
<th>재시작</th>
</tr>
</thead>
<tbody><tr>
<td><code>RAMJobStore</code></td>
<td>메모리에</td>
<td>가장 빠른 설명.</td>
<td>아무 것도</td>
</tr>
<tr>
<td>AdoJobStore</td>
<td>ADO.NET을 통해 데이터베이스에</td>
<td>더 느리게</td>
<td>예</td>
</tr>
</tbody></table>
<blockquote class="warn">
<p><strong>WARNING</strong>은 코드를 직접 <code>JobStore</code> 인스턴스를 사용하지 않습니다. 작업 저장소는 Quartz의 자체 사용을위한 것입니다 : 구성에서 사용하려면 Quartz를 말해 <code>IScheduler</code> 인터페이스에서만 작동합니다.</p>
</blockquote>
<h2 id="ramjobstore">RAMJobStore</h2>
<p><code>RAMJobStore</code>은 메모리에 모든 데이터를 유지합니다. 구성하는 가장 간단한 저장소이며 가장 빠른 (CPU 시간에서)입니다. 신청이 종료되거나 충돌하면 모든 스케줄 정보는 분실되므로 <code>RAMJobStore</code>은 작업 및 트리거에서 "비-volatility"를 명예를 줄 수 없습니다. 허용한 점은 신청에 달려 있습니다.</p>
<p><code>RAMJobStore</code>은 기본적으로; <code>UseInMemoryStore</code>만 호출하여 설정 중 하나를 변경합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // this is the default, so the call is only needed to change one of its settings
    q.UseInMemoryStore(options =&gt; options.MisfireThreshold = TimeSpan.FromSeconds(30));
});</code></pre>
<h2 id="ado-net-job-store-adojobstore">ADO.NET 작업 스토어 (<code>AdoJobStore</code>)</h2>
<p><code>AdoJobStore</code>는 ADO.NET을 통해 데이터베이스에 모든 데이터를 유지합니다. <code>RAMJobStore</code>보다 구성이 더 느리고, 특히 기본 키에 인덱스와는 전혀 없습니다.</p>
<p>그 테이블은 시작하기 전에 존재해야 합니다. 저장이 생성 한 것 (Spaema 만들기), 또는 DDL을 직접 실행, 생산 데이터베이스로 보통 원하는: <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">↗ 스키마 생성</a></p>
<ul>
<li>테이블-creation 스크립트는 "<a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables</a>"에 있습니다.</li>
<li>각 스크립트는 기존 Quartz 스키마를 다시 떨어 뜨릴 수 있습니다. 그 헤더를 먼저 읽으십시오. 그것은 당신이 그것에 대해 걱정하는 데이터베이스에 그 방지하는 방법을 말한다.</li>
<li>SQL Server 스크립트는 <code>USE [enter_db_name_here];</code>을 시작합니다. 데이터베이스 이름을 먼저 입력하거나 <code>Msg 911</code>에서 스크립트가 중지합니다.</li>
<li>스크립트가 없는 데이터베이스를 위해, 기존의 것을 적응시킵니다.</li>
<li>테이블은 접두사 <code>QRTZ_</code> (<code>QRTZ_TRIGGERS</code>, <code>QRTZ_JOB_DETAIL</code>)입니다. <code>AdoJobStore</code>를 말하는 경우 모든 접두사는 다음과 같습니다. 다른 접두사는 여러 스케줄러 인스턴스를 하나의 데이터베이스에 분리된 테이블 세트를 유지합니다.</li>
</ul>
<table>
<thead>
<tr>
<th>저장소</th>
<th>트랜잭션</th>
<th>선택된 설명입니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>LocalTransactionJobStore</code></td>
<td>자체를 생성; 당신은 자신의 연결을 사용할 수 있습니다 (현재 거래에 가입 참조) <a href="#/quartz-4.x/tutorial/job-stores#joining-an-existing-transaction">↗ 기존 거래에 참여하는 설명입니다</a></td>
<td><code>UsePersistentStore</code> (단 하나 당신이 일반적으로 원하는)</td>
</tr>
<tr>
<td><code>ExternalTransactionJobStore</code></td>
<td>컨테이너는 주변 거래 관리; 저장소은 명령하지 않고 다시 롤</td>
<td><code>UsePersistentStore(store =&gt; store.UseAmbientTransactions())</code></td>
</tr>
</tbody></table>
<p>두 가지 유형은 내부입니다. 통화로 선택하면 유형의 인수가 아닙니다. <code>quartz.jobStore.type</code>은 여전히 문자열로 이름을 붙이고 3.x <code>JobStoreTX</code> / <code>JobStoreCMT</code> 맞춤법 아래에서 사용됩니다.</p>
<h3 id="configuring-a-persistent-store">지속 가능한 저장소을 구성하는 설명</h3>
<p>데이터베이스를 선택하면 SQL 방언 및 ADO.NET 공급자를위한 드라이버 delegate를 선택하므로 연결 문자열은 일반적으로 공급됩니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer("Server=localhost;Database=quartz;Trusted_Connection=True;Encrypt=False");

        store.ConfigureStore(options =&gt;
        {
            options.TablePrefix = "QRTZ_";
            options.StoreJobDataAsStrings = true;
        });
    });
});</code></pre>
<table>
<thead>
<tr>
<th>메서드</th>
<th>데이터베이스</th>
<th>드라이버 패키지</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseSqlServer</code></td>
<td>Microsoft SQL Server</td>
<td><code>dotnet add package Microsoft.Data.SqlClient</code></td>
</tr>
<tr>
<td><code>UsePostgres</code></td>
<td>PostgreSQL</td>
<td><code>dotnet add package Npgsql</code></td>
</tr>
<tr>
<td><code>UseMySql</code></td>
<td>MySQL</td>
<td><code>dotnet add package MySql.Data</code></td>
</tr>
<tr>
<td><code>UseMySqlConnector</code></td>
<td>MySQL</td>
<td><code>dotnet add package MySqlConnector</code></td>
</tr>
<tr>
<td><code>UseOracle</code></td>
<td>Oracle</td>
<td><code>dotnet add package Oracle.ManagedDataAccess.Core</code></td>
</tr>
<tr>
<td><code>UseFirebird</code></td>
<td>Firebird</td>
<td><code>dotnet add package FirebirdSql.Data.FirebirdClient</code></td>
</tr>
<tr>
<td><code>UseSqlite</code></td>
<td>SQLite</td>
<td><code>dotnet add package Microsoft.Data.Sqlite</code></td>
</tr>
<tr>
<td><code>UseSystemDataSqlite</code></td>
<td>SQLite, 레거시 드라이버</td>
<td><code>dotnet add package System.Data.SQLite.Core</code></td>
</tr>
<tr>
<td><code>UseGenericDatabase</code></td>
<td>다른 모든 것, 일반적인 SQL 방언을 사용</td>
<td>설명하는 것</td>
</tr>
</tbody></table>
<p><strong>드라이버 패키지를 직접 참조; 스케줄러가 시작될 때까지 아무런 체크도 없습니다.</strong> Quartz는 이름에 의해 드라이버의 유형을로드하므로 컴파일없이 프로젝트가됩니다. 누락된 드라이버 패키지를 참조하십시오. <a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">↗ 누락 된 드라이버 패키지</a></p>
<p>각 방법도 연결 문자열 대신 <code>DataSourceOptions</code> 이상의 콜백을 가지고:</p>
<ul>
<li>이름의 연결 문자열을 설명합니다: <code>db =&gt; db.ConnectionStringName = "Scheduler"</code>;.</li>
<li><code>DbDataSource</code> 컨테이너는 이미 보유하고 있습니다 : <code>db =&gt; db.UseRegisteredDataSource = true</code>.</li>
</ul>
<blockquote class="warn">
<p>SQLite를 경고하면 클러스터에 참여할 수 없습니다. 데이터베이스에 비해 프로세스에 잠그지 않도록 행은 노드 사이에 붙지 않는 클러스터 좌표를 잠금합니다. <code>UseSqlite</code> 또는 <code>UseSystemDataSqlite</code>와 함께 <code>UseClustering()</code>는 <code>Quartz.Impl.AdoJobStore.InvalidConfigurationException</code>로 저장 초기화로 실패합니다. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">↗ 클러스터링</a></p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> <code>UseGenericDatabase</code>은 <code>StdAdoDelegate</code>를 사용하므로 휴대용 SQL을 작성하여 결과 설정 제한이 없습니다. 모든 후보 트리거를 읽고 메모리에 surplus를 Discards합니다. 데이터베이스 별 위임 페이지는 쿼리 (<code>TOP n</code>, <code>LIMIT n</code>, <code>FETCH FIRST n ROWS ONLY</code>)를 입력하여 스케줄러가 많은 트리거를 가지고 있습니다. 특정 delegate를 미리 작성하고, 일반적인 방언에 떨어뜨리기 보다는 오히려 당신의 운전사를 설명하십시오. <a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">↗ 드라이버 Quartz을 설명하는 것은 몰랐다</a></p>
</blockquote>
<p>매우 바쁜 스케줄러를 위해, 거의 항상 스레드 풀로 작업하는 것은 허용, 데이터 소스의 최대 풀 크기 <code>ThreadPool:MaxConcurrency</code>에 대해 더 플러스 하나를 설정. ADO.NET 연결 문자열 설정은 Quartz가 아닌.</p>
<p>모든 저장소 조정은 <code>AdoJobStoreOptions</code>에, <code>store.ConfigureStore(...)</code>를 통해서 놓거나 <code>Quartz:JobStore</code> 윤곽 섹션에서 경계합니다. 윤곽 참고를 보십시오. <a href="#/quartz-4.x/configuration/reference#persistent-job-store">↗ Persistent 작업 저장소</a></p>
<h4 id="a-missing-driver-package">누락 된 드라이버 패키지</h4>
<p>드라이버 패키지가 누락된 저장소는 초기화로 실패하고 패키지를 명명합니다.</p>
<pre data-lang="text"><code>System.ArgumentException: Provider 'Npgsql' needs the Npgsql package: dotnet add package Npgsql. (Parameter 'providerName')
 ---&gt; System.IO.FileNotFoundException: Could not load file or assembly 'Npgsql, ...'</code></pre>
<ul>
<li><code>Use*</code> 방법의 이름 위의 패키지를 추가하십시오. <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">↗ 지속 가능한 저장소을 구성하는 설명</a></li>
<li>4.6 이전 실패는 <code>Error while reading metadata information for provider 'Npgsql'</code>을 읽었습니다.</li>
</ul>
<h3 id="creating-the-schema">스키마 생성</h3>
<p><code>ProvisionSchema()</code>는 저장소이 자체 테이블을 만듭니다 :</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);

        // outside production, where whatever applies the rest of the database's
        // schema applies this one too
        if (builder.Environment.IsDevelopment())
        {
            store.ProvisionSchema();
        }
    });
});</code></pre>
<p>설정은 <code>AdoJobStoreOptions.SchemaProvisioning</code>, <code>Quartz:JobStore:SchemaProvisioning</code>에서 경계, 또는 플랫 키 <code>quartz.jobStore.schemaProvisioning</code>입니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>저장소이 초기화되는 것과 같이 무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>None</code></td>
<td>아무것도; 누락 된 테이블은 이름을 먼저 문에 실패</td>
</tr>
<tr>
<td><code>Validate</code></td>
<td>기본값; 테이블과 열 4.x 추가를 확인하고, 한 번이 누락된 경우 시작을 거부</td>
</tr>
<tr>
<td><code>CreateIfMissing</code></td>
<td>구성 된 데이터베이스에 대한 DDL을 실행, 다음 검증; <code>ProvisionSchema()</code> 세트</td>
</tr>
</tbody></table>
<ul>
<li><code>Validate</code>은 저장소의 테이블과 <code>SELECT &lt;column&gt; … WHERE 1 = 0</code>에 대한 <code>SELECT 1</code>를 문제로 각 열 4.x에 추가 테이블 3.x 이미 가지고, 그리고 누락 된 이름.</li>
<li><code>CreateIfMissing</code>은 테이블이 존재하지만 필요한 열이 부족하면 DDL을 실행하지 않습니다. 즉, 스키마가 4.x가 아닙니다.</li>
</ul>
<p>DDL는 ADO.NET 공급자를 위해 쓴 방언 당 한개의 임베디드 세트입니다: 테이블 접두사는 리터 <code>QRTZ_</code> 보다는 오히려 장소 홀더이고, <code>GO</code>, 혼자 <code>/</code> 또는 <code>SET TERM</code>가 아니고, 각 진술은 그것의 자신의 것에 보내지기 때문에. 빌드 및 통합 테스트 체크는 동일한 테이블, 열 및 지수를 <code>database/tables/</code>로 만듭니다. <a href="https://github.com/quartznet/quartznet/blob/main/database/README.md#what-the-scheduler-runs">database/README.md</a> 참조.</p>
<p>그것은 단지 창조합니다. 모든 문은 감시됩니다; 아무 방울 또는 아무 것도 바꾸지 마십시오.</p>
<ul>
<li>이미 스키마를 가지고 있는 데이터베이스에 대해 안전하며 두 번 실행할 수 있습니다.</li>
<li>노드가 한 번에 시작되는 클러스터에 안전합니다. 하나의 노드만 주어진 객체를 만들 수 있습니다. 실패가 검증된 노드: 패스를 하면, 또 다른 노드가 먼저 가지고 있습니다. 다른 런을 통해 반도에 도착하는 노드는 틈새에 채우고, 간단한 재채식은 두 개의 결합됩니다.</li>
<li>잘못 된 <code>TablePrefix</code>은 데이터를 잃을 수 없습니다, 그러나 그것은 시작을 거부 대신 그 접두사 아래 두 번째, 빈 테이블을 구축 할 수 없습니다. prefix를 확인; 무엇을 위해 <a href="#/quartz-4.x/multi-tenancy#shared-database">공유 데이터베이스</a>를 참조하고보고되지 않습니다.</li>
</ul>
<p>업그레이드가 아니고, 한 번 시작하지 않습니다. 가드 <code>CREATE TABLE</code>은 내부를 찾고없이 기존 테이블을 건너 뛰고 있습니다.</p>
<ul>
<li>테이블이 필요한 열 없이 존재한다면, 스키마는 4.x의 (실행, 3.x의)가 아닙니다. 데이터베이스는 거부, 아무것도 생성되지 않으며, 메시지는 마이그레이션을 의미합니다. 다른 사람들은 스케줄러가 시작되고, 검증된 자체를 보고, 불은 아무것도.</li>
<li>체크는 열에 의해, 테이블 수 없습니다: 생성된 테이블 4.x에는 각 란 4.x 필요가, 그래서 노드는 또한 창조자가 반길을 사망한 schema를 완료할 수 있습니다.</li>
<li><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations">database/migrations/</a>, <a href="#/quartz-4.x/packages/weasel">Weasel</a> 및 EF Core 마이그레이션은 스키마를 앞으로 이동하고, 3.x → 4.0 업그레이드는 필수입니다. 데이터베이스 Schema 변경을 참조하십시오. <a href="#/quartz-4.x/packages/entity-framework-core">↗ Entity Framework Core</a> <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></li>
</ul>
<p>테이블을 만들기 때문에 기본은 권한 생산 데이터베이스가 일반적으로 부여되지 않습니다. 개발 및 테스트의 감독, 샘플에서, 그리고 <a href="#/quartz-4.x/packages/entity-framework-core">EF Core migrations</a>와 같은 당신의 나머지를 적용 하는 생산에 있는 스키마를 적용. 권한이 없으면, 시작은 데이터베이스에 대한 신선한 설치 스크립트를 naming하고 설정이 다시 떨어지지 않습니다.</p>
<p><strong>각 구성은 규정 할 수 없습니다:</strong></p>
<table>
<thead>
<tr>
<th>설정</th>
<th>Provisions</th>
</tr>
</thead>
<tbody><tr>
<td>SQL 서버, <code>PostgreSQL</code>, <code>MySQL</code>, Oracle, SQLite, 파이어 버드</td>
<td>다이얼의 스크립트</td>
</tr>
<tr>
<td><code>UseGenericDatabase</code></td>
<td>아무것도; <code>CreateIfMissing</code>는 저장소 초기화로 던져, delegate를 naming하고 손으로 실행하는 스크립트</td>
</tr>
<tr>
<td>자신의 드라이버 delegate</td>
<td><code>StdAdoDelegate.SchemaResourceName</code> override에 의해 이름을 딴 스크립트는 자체 조립에 내장되어 있습니다.</td>
</tr>
<tr>
<td>배송된 방언에서 파생된 delegate</td>
<td>방언의 스크립트, override가 없습니다 (그림은 기본 체인을 걸어, 가장 가까운 첫 번째)</td>
</tr>
<tr>
<td>SQL Server의 메모리 최적화 또는 pre-2016 스키마 <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">↗ memory-optimized or pre-2016 schema</a></td>
<td>표준 스키마, 당신이 요청한 것은 아닙니다</td>
</tr>
</tbody></table>
<p><code>StdAdoDelegate</code>는 휴대용 SQL을 작성하므로 데이터베이스가 허용하는 것을 알 수 없습니다. 두 SQL Server 변형은 자신의 delegate가 없습니다. 손으로 실행하고 <code>SchemaProvisioning</code>를 <code>Validate</code>에서 남깁니다. 메모리 최적화는 잠금 핸들러, <code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code> 또는 플랫 키 <code>quartz.jobStore.lockHandler.type</code>를 필요로합니다. <code>QRTZ_LOCKS</code>는 <code>UPDLOCK,ROWLOCK</code> 힌트를 저장 자체 SQL Server 핸들러를 사용 중지합니다.</p>
<p>유효성 검사 모든 테이블과 각 열 4.x는 테이블 3.x에 이미 가지고 갔습니다. unmigrated 3.x 데이터베이스는 시작시에 거부되며, 누락된 열과 마이그레이션 스크립트를 사용하여 추가합니다.</p>
<h3 id="the-cheapest-persistent-store-to-try">가장 싼 persistent 저장소</h3>
<p>SQLite는 데이터베이스 서버가 필요하지 않습니다. 파일이며, 드라이버는 하나의 패키지이며, 저장소은 자체 테이블을 만들 수 있습니다.</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Data.Sqlite</code></pre>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        // a file beside the application; "Data Source=:memory:" would not survive a restart,
        // which is the whole point of a persistent store
        store.UseSqlite("Data Source=quartz.db");

        // let the store create the twelve tables on first start
        store.ProvisionSchema();

        store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);
    });

    q.ScheduleJob&lt;HelloJob&gt;(trigger =&gt; trigger
        .WithIdentity("helloTrigger")
        .StartNow()
        .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(10)).RepeatForever()));
});

// ScheduleJob declares HelloJob and its trigger on every start, and by default a declaration
// replaces what the store holds, StartNow() included. This keeps the stored trigger instead, so a
// restart carries on from the file rather than scheduling afresh.
builder.Services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.IgnoreDuplicates = true);

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>그것을 시작, 작업을 실행을보고, 그것을 중지, 그리고 다시 시작: 트리거의 다음 실행 시간은 예정된 afresh 대신 <code>quartz.db</code>에서 다시 온다. 그것은 <code>UseInMemoryStore()</code>의 차이입니다.</p>
<ul>
<li><code>IgnoreDuplicates</code> 라인은이 작업을합니다. 이없이 모든 재시작은 저장 트리거, <code>StartNow()</code>를 포함. DI 페이지의 지속적인 작업 저장소는 두 가지 설정을 설명합니다. <a href="#/quartz-4.x/packages/microsoft-di-integration#persistent-job-stores">↗ Persistent 작업 저장소</a></li>
<li><code>Data Source=quartz.db</code>은 작업 디렉터리에 관계가 있습니다. 프로세스가 어딘가에서 시작될 수 있는 경우 절대 경로가 사용하십시오.</li>
<li>클러스터가 될 수 없습니다 (위 경고 참조). <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">↗ 클러스터링</a></li>
<li>바쁜 스케줄러의 생산점이 아닙니다. SQLite serializes 작가, 그래서 트리거 취득, misfire 취급 및 당신의 자신의 스케줄링 호출은 서로 뒤에 큐. 첫 번째 지속점, 단일 노드 배포 및 <a href="#/quartz-4.x/tutorial/testing">테스트</a>를 위해 그것을 사용하십시오. 테스트 참조.</li>
</ul>
<h3 id="storing-job-data-as-strings">문자열로 작업 데이터를 저장합니다</h3>
<p><code>StoreJobDataAsStrings</code>은 모든 <code>JobDataMap</code> 값이 문자열이므로 BLOB 열에 직렬화 객체 대신 이름값 쌍으로 저장합니다. 그것은 당신의 자신의 유형을 serializing의 종류 전환 문제를 피합니다.</p>
<blockquote>
<p><strong>TIP</strong> 이것은 매우 유형 serialization 문제점의 가능성을 감소하기 때문에 추천한 윤곽입니다.</p>
</blockquote>
<pre data-lang="csharp"><code>store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);</code></pre>
<p>평면 키는 <code>quartz.jobStore.useProperties</code>, 그 3.x 이름입니다.</p>
<p>각 프로세스는 하나의 저장소에 다음과 같습니다. 각 노드, 관리자 프로세스, 도구. 두 가지가 다를 때:</p>
<table>
<thead>
<tr>
<th>그와 함께</th>
<th>다음과 같이</th>
<th>작업이 얻는 것</th>
</tr>
</thead>
<tbody><tr>
<td>꺼져</td>
<td>on</td>
<td>문자열과 null을 저장합니다. 숫자 또는 불린으로 invariant 텍스트 <code>PutAsString</code> 저장소, <code>123</code>, <code>12.34</code> 또는 <code>True</code>, 그리고 <a href="#/quartz-4.x/log-events">3065</a> 저장소 당 한 번. 문자열, 숫자 및 불린의 배열은 같은 규칙에 의해 요소로, comma와 합류: <code>p,7</code>. <code>Dictionary&lt;string, string&gt;</code>, 또는 객체를 붙인 배열과 같은 객체는 읽을 수없는지도를 만듭니다. 트리거는 <code>ERROR</code> 및 이벤트 <code>3026</code> 또는 <code>3064</code> 이름을 설정 및 입력합니다.</td>
</tr>
<tr>
<td>on</td>
<td>꺼져</td>
<td>문자열 저장. <code>GetInt</code>, <code>GetBoolean</code> 및 다른 accessors는 그들을 파; <code>(int) map["count"]</code> 던지기와 같은 캐스팅</td>
</tr>
</tbody></table>
<ul>
<li>설정 오프 리더로 읽는 수는 <code>long</code> 또는 <code>double</code>, 그래서 <code>1.50</code>는 <code>1.5</code>를 읽고, 소수는 <code>double</code>의 정밀도를 과거의 자리에 잃습니다.</li>
<li>두 방식에서 접근자의 반환값은 다음 두 경우를 제외하고 같습니다. 설정이 꺼진 경우 <code>GetInt</code>와 <code>GetLong</code>은 <code>Convert</code>를 통해 <code>2.5</code>를 2로, <code>true</code>를 1로 읽지만 문자열 <code>2.5</code>와 <code>True</code>에는 예외를 던집니다. <code>GetBoolean</code>은 설정이 꺼져 있을 때 숫자 1을 <code>true</code>로, 문자열 1을 <code>false</code>로 읽습니다.</li>
<li>스캔 리리스를 이름을 가진지도, <code>FileScanJob</code> 및 <code>DirectoryScanJob</code>의 데이터는 어떤 설정이 있는지 입력하고 읽기.</li>
<li><code>[PersistJobDataAfterExecution]</code>과 함께 일하면서 맵을 다시 쓰고, 문자열을 저장합니다.</li>
</ul>
<h3 id="choosing-a-serializer">serializer를 선택</h3>
<p>string로 저장되지 않은 것은 (달력, 트리거의 자체 상태, <code>StoreJobDataAsStrings = false</code>)의 작업 데이터 값은 <code>IObjectSerializer</code>를 통해 작성됩니다. 둘 다 JSON입니다.</p>
<table>
<thead>
<tr>
<th>Serializer</th>
<th>패키지</th>
<th>계정 만들기</th>
</tr>
</thead>
<tbody><tr>
<td>System.Text.Json</td>
<td>Quartz에 내장 된 설명.</td>
<td><code>store.UseSystemTextJsonSerializer()</code></td>
</tr>
<tr>
<td>Newtonsoft.Json</td>
<td><a href="#/quartz-4.x/packages/json-serialization">Quartz.Serialization.Newtonsoft</a></td>
<td><code>store.UseNewtonsoftJsonSerializer()</code></td>
</tr>
</tbody></table>
<ul>
<li>그 이름은 System.Text.Json을 가져와 드라이버 delegate와 같은 fallback으로 등록하지 않는 저장. 무수 <code>UseSystemTextJsonSerializer()</code>은 아무것도 변경, 그래서 위의 샘플은 그것을 오미. <code>UseSystemTextJsonSerializer(json =&gt; …)</code>를 사용하여 트리거 및 달력 유형의 serializers를 등록하십시오. <a href="#/quartz-4.x/packages/system-text-json">↗ 직렬화(System.Text.Json)</a></li>
<li>3.x의 Newtonsoft serializer에 의해 작성된 데이터를 읽는만 Newtonsoft를 사용하십시오. 새로운 신청 사용 System.Text.Json.</li>
</ul>
<blockquote class="warn">
<p>이진 직렬화가 사라집니다. 3.x는 <code>BinaryFormatter</code> blob로 작업 데이터를 쓸 수 있으며, .NET은 형식기를 제거하기 때문에 있습니다. 이러한 blobs를 유지 하는 데이터베이스를 변경 하는 동안 여전히 3.x, 업그레이드 하기 전에. 바이너리 serialization에서 마이그레이션을 참조하십시오. <a href="#/quartz-4.x/packages/json-serialization#migrating-from-binary-serialization">↗ 바이너리 직렬화에서 마이그레이션</a></p>
</blockquote>
<h3 id="execution-history-in-the-database">데이터베이스의 실행 기록</h3>
<p>작업 저장소는 예정된 것, 무슨 일이 있었는지. 기본적으로 Quartz은 프로세스당 실행 내역을 유지하므로 공유 저장소를 통해 클러스터에 부착 된 대쉬보드는 빈 기록 페이지를 보여줍니다. 노드가 모든 것을 읽습니다.</p>
<p><code>UseExecutionHistory()</code>은 스케줄러의 데이터베이스에 두 가지 피드를 이동하므로 클러스터는 하나의 역사와 노드가 모두 읽을 수 있습니다. 클러스터의 실행에 대한 대기는 다른 노드에서 실행될 수 있기 때문에, <a href="#/quartz-4.x/how-tos/one-off-job#trigger-it-and-wait-for-the-outcome">↗ 트리거를 설명하고 outcome를 기다립니다</a></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.UseExecutionHistory();
    });
});

// The bounds the history is kept under, which the store applies itself. Optional: these are
// the defaults.
builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    options.Retention = TimeSpan.FromHours(24);
    options.MaxEntriesPerScheduler = 2000;
});</code></pre>
<p>평면 키는 <code>quartz.jobStore.executionHistory</code>입니다.</p>
<p>스키마는 4개의 테이블, <code>QRTZ_EXECUTION_HISTORY</code>, <code>QRTZ_MISFIRE_HISTORY</code>, <code>QRTZ_JOB_STATUS</code> 및 4.9, <code>QRTZ_TRIGGER_STATUS</code>를 필요로 합니다.</p>
<ul>
<li><code>database/tables/</code>과 <code>ProvisionSchema()</code>의 신선한 설치가 생성됩니다.</li>
<li>4.0 또는 4.1에 의해 생성 된 데이터베이스는 <a href="#/database/schema-changes#version-4-2">database/migrations/4.2/add_execution_history_&lt;db&gt;.sql</a>을 필요로한다.</li>
<li>4.2에서 나온 데이터베이스는 <code>database/migrations/4.3/add_execution_log_&lt;db&gt;.sql</code>과 <code>add_misfire_reason_&lt;db&gt;.sql</code>를 필요로 하며 <code>EXECUTION_LOG</code> 및 <code>REASON</code>를 추가합니다. <a href="#/database/schema-changes#version-4-3">↗ 버전 4.3</a></li>
<li>4.3에서 나온 데이터베이스는 <a href="#/database/schema-changes#version-4-4">database/migrations/4.4/add_execution_outcome_&lt;db&gt;.sql</a>을 필요로 하며, outcome 열과 <code>QRTZ_JOB_STATUS</code>를 추가합니다.</li>
<li>테이블이 4.4에서 4.8의 요구 <a href="#/database/schema-changes#version-4-9">database/migrations/4.9/add_trigger_status_&lt;db&gt;.sql</a>에 와서 <code>QRTZ_TRIGGER_STATUS</code>를 생성하는 데이터베이스.</li>
<li>이전 데이터베이스는 자체가 너무 오래 된 후 각 스크립트를 필요로합니다.</li>
<li>이 방법을 구성하는 저장소은 그와 스크립트를 실행하지 않고 시작을 거부합니다.</li>
<li>다른 사람은이 마이그레이션을 필요로하지 않습니다. <code>UseExecutionHistory()</code>을 호출하지 않는 경우 건너 뛰십시오.</li>
</ul>
<p>각 실행은 역사의 자신의 연결에 하나의 거래입니다 : 그 행, 그 작업의 <code>QRTZ_JOB_STATUS</code> 행, 그 트리거의 <code>QRTZ_TRIGGER_STATUS</code> 행, 그 다음 하나의 커밋. 수동 실행, 그리고 그 트리거가 최종화 된 후 실행, 트리거의 행을 혼자두고.</p>
<ul>
<li>상태 행은 업데이트되거나 작업의 첫 번째 기록 실행에 삽입됩니다. 한 개의 문은 한 번 연속보다 더 많은 문, 첫 번째 실행에 두 개의. 커밋 카운트는 변경되지 않습니다.</li>
<li>두 노드는 한 번에 작업의 첫 실행을 기록합니다. 두 번째 삽입은 키에 실패하고, 행을 다시 롤하고 업데이트로 다시 기록합니다. 아무것도 두 번 계산됩니다.</li>
<li>같은 순간에 완료 한 일의 실행은 그 상태 행에 회전, 각 보유 그것까지 커밋. 쓰기는 트리거가 완료되기 전에 실행되므로 작업은 한 번에 한 번에 더 천천히 기록합니다. 실행 기록의 상태 행을 참조하십시오. <a href="#/quartz-4.x/tutorial/job-stores#write-behind">뒤에 쓰기</a>는 노동자를 끄. <a href="#/quartz-4.x/operations#the-execution-history-s-status-row">↗ 실행 역사의 상태 행</a></li>
<li>역사는 작업의 거래 또는 트리거 잠금에서 결코 실행되지 않습니다. 실패 쓰기는 기록되어 상태 변경으로 떨어졌다; 그것은 결코 실행 스레드패.</li>
</ul>
<h4 id="write-behind">뒤에 쓰기</h4>
<p><code>WriteBehindInterval</code>을 각 완료를 큐에 설정하고 배경에 큐를 작성합니다. 노동자는 한 번에 반환합니다. 기본적으로 꺼짐.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.UseExecutionHistory();
    });
});

// Queue each completion and write the queue once a second: one transaction per flush, and one
// QRTZ_JOB_STATUS update per job in it, however many times the job ran.
builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    options.WriteBehindInterval = TimeSpan.FromSeconds(1);
});</code></pre>
<table>
<thead>
<tr>
<th>속성</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td>플러시</td>
<td>모든 간격, 256 실행이 누락될 때 더 빨리</td>
</tr>
<tr>
<td>1 개의 플러시</td>
<td>하나의 거래 : 실행 당 행, 그 후 일 당 하나의 <code>QRTZ_JOB_STATUS</code> 업데이트 및 트리거 당 하나의 <code>QRTZ_TRIGGER_STATUS</code> 업데이트, 그들의 실행 메모리에서 접힌, 각 트리거 행 전에 모든 작업 행</td>
</tr>
<tr>
<td>queue</td>
<td>4,096 실행; 전체가 쓰기 자체를 발견하는 완료, 쓰기 뒤에</td>
</tr>
<tr>
<td>폐쇄 및 처리</td>
<td>연결 공급자가 닫기 전에 먼저 queue를 작성하십시오.</td>
</tr>
<tr>
<td>일시적인 실패</td>
<td>플러시가 다시 실행되며 <code>MaxTransientRetries</code> 번, <code>TransientRetryInterval</code> 출발합니다.</td>
</tr>
<tr>
<td>좋은 실패.</td>
<td>이벤트 <a href="#/quartz-4.x/log-events">3164</a> 많은 행이 손실 된 방법 이름; 작가는</td>
</tr>
<tr>
<td>불, 과실, vetoes</td>
<td>그들이 일어날 때, 퀴즈되지 않는 것처럼 작성된 설명입니다.</td>
</tr>
<tr>
<td>in-memory 역사</td>
<td>옵션을 무시합니다.</td>
</tr>
</tbody></table>
<p>당신이 포기하는 것:</p>
<ul>
<li>충돌은 큐를 잃습니다. 아직 플러시되지 않고 그들의 행과 상태 변경을 잃지 마십시오. 일반적으로 대부분의 간격.</li>
<li><strong>1개의 간격까지 래그를 읽으십시오.</strong> 대시보드의 역사 페이지는 각 초마다 새로워진 것입니다. 플러시 커밋을 한 번 실행합니다. 작업 페이지, <code>GetJobRunStatus</code>, HTTP API 및 <a href="#/quartz-4.x/how-tos/job-outcomes#the-health-check">RequireSuccessWithin</a>는 마지막 플러시의 상태를 읽습니다. 간격보다 더 긴 필요한 창을 유지하십시오.</li>
<li>트리거가 완료된 후 기록 땅은 전하지 않습니다. 행과 그 상태는 여전히 함께 커밋하고, 시간에 플러시합니다.</li>
</ul>
<p>한 번에 많은 시간을 완료하는 일에 그것을 켜, 상태 행 비용 처리; 실행 기록의 상태 행을 참조하십시오. 실행이 종료 될 때 그것을 꺼라. <a href="#/quartz-4.x/operations#the-execution-history-s-status-row">↗ 실행 역사의 상태 행</a></p>
<ul>
<li>플러시는 각 작업의 상태를 한 번 읽습니다. 한 번의 실행을 펼치며 <code>RUN_COUNT</code>이 읽기 때문에 이동하지 않은 경우에만 다시 쓰십시오. 처음이 플러시 라운드를 다시 보내는 또 다른 작가; 3 그런 라운드 후 플러시 업데이트가 실행, 놓칠 수 없습니다.</li>
<li>행과 상태는 자신의 잎에 기록 된 실행입니다. 클러스터는 노드를 작성하고 끄고, 4.5 노드를 섞을 수 있습니다. 청소 및 그 선거는 변경되지 않습니다.</li>
</ul>
<p>저장소은 역사 자체를 손질하고, 자신의 타이머에 청소 :</p>
<table>
<thead>
<tr>
<th>Sweep 속성</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td>순서 설명.</td>
<td>가장 긴 나이; 각 짧은 나이, 그것의 결과; <code>MaxEntriesPerJob</code>; misfire 피드; 삭제 된 작업의 상태; <code>MaxEntriesPerScheduler</code></td>
</tr>
<tr>
<td>제품정보</td>
<td>가장 짧은 연령의 10 번째, 적어도 1 분과 하루 최대</td>
</tr>
<tr>
<td>일괄 설명.</td>
<td>패스당 1,000 행의 20 배치에서 연결이 반환됩니다.</td>
</tr>
<tr>
<td>backlog</td>
<td>예산에 멈춰서 다음 패스를 1 분 이상 전달합니다. 첫 번째 패스는 긴 간격을 복원합니다.</td>
</tr>
<tr>
<td>처리량</td>
<td>20,000번의 짧은 시간 동안 유지 (300초 이상)</td>
</tr>
<tr>
<td>노드</td>
<td>클러스터당 1개: 가장 낮은 인스턴스 ID를 가진 살아있는 노드; 누가 실행 역사를 청소하는지 <a href="#/quartz-4.x/operations#who-sweeps-the-execution-history">↗ 누가 실행 역사를 청소하는 것</a></td>
</tr>
</tbody></table>
<ul>
<li>Bounded 일괄 처리는 일주일에 아래로 내려 놓은 저장소이 테이블을 잠그고있는 동안.</li>
<li><code>MaxEntriesPerJob</code> 트림 대부분의 50 작업에 패스; 더 다음 패스를 가져다.</li>
<li>작업의 상태는 <code>QRTZ_JOB_DETAILS</code>에서 한 번 삭제되고 마지막 실행은 가장 긴 나이보다 오래.</li>
</ul>
<p><strong>한 스케줄러의 선택입니다.</strong> 컨테이너에서 여러 스케줄러, <code>UseExecutionHistory()</code> 레코드를 컨테이너의 공유 역사 저장소에 호출하지 않는 지정된 스케줄러. 즉, <code>UseExecutionHistory()</code>라는 기본 스케줄러가 아닌 in-memory 하나이며, 그 자체 스케줄러 이름 아래에서 지정된 스케줄러의 실행이 있는 기본 스케줄러의 데이터베이스입니다. <code>UseExecutionHistory()</code> 을 호출하는 각 스케줄러에 그의 역사는 자신의 데이터베이스에 속한다. <a href="#/quartz-4.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></p>
<blockquote>
<p><strong>TIP</strong> 혼합 클러스터는 조정이 필요하지 않습니다. 4.1 노드는 이러한 테이블을 볼 수 없으며 <code>UseExecutionHistory()</code>을 칭하지 않는 4.2 노드는 쓰지 않고 읽을 수 없습니다. 그것은 그것의 메모리 역사를 유지. 한 역사를 공유하는 노드. 각 행은 인스턴스 ID를 출력한다. 즉, 대쉬보드의 노드 필터가 읽습니다. 자체 <code>Retention</code>를 가진 4.3 노드 스윕; 롤링 4.3에서 4.4을 참조하십시오. <a href="#/quartz-4.x/operations#rolling-4-3-to-4-4">↗ 4.3에서 4.4 회전</a></p>
</blockquote>
<p>in-memory 역사의 차이:</p>
<ul>
<li>노드 필터는 데이터베이스와 비교하여 문자열을 비교하고, case-insensitively. 인스턴스 ID는 생성되지 않고 타입이 아닌, 작성된대로 노드 인덱스가 찾는 필터에 응답할 수 있도록 컴파일한다.</li>
<li>짧은 나이, <code>MaxEntriesPerJob</code> 및 <code>MaxEntriesPerScheduler</code>는 모든 읽기에 스윕에 의해 적용되며 전체 클러스터의 피드의 "최신 2,000 행"이 하나의 페이지의 속성이 아닙니다. 테이블을 통과하면 더 많은 것을 보게 될 수 있습니다.</li>
<li>가장 긴 연령은 읽기에 적용됩니다. 기억에. 그렇지 않으면 작업 중단 된 스케줄러가 다시 작성하지 않고 일세의 실행을 보여주는 것을 계속합니다.</li>
<li>상태는 <code>MaxEntriesPerScheduler</code>에 의해 캡핑되지 않습니다; 작업 당 하나가있다.</li>
</ul>
<h4 id="a-process-that-only-reads">읽기만 하는 과정 설명</h4>
<p>노드가 4.11에서 유지되는 것을 보여줍니다. 클러스터 관찰자 및 대쉬보드의 창은 붙어 있지 않고 기록을 씁니다. 따라서 그들은 그 시대에만 적용합니다. <a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">↗ 일정을 작성하는 프로세스</a> <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></p>
<table>
<thead>
<tr>
<th>독자의 상태</th>
<th>그것을 실행</th>
<th>Misfires를 보여줍니다</th>
</tr>
</thead>
<tbody><tr>
<td>아무것도</td>
<td>노드가 유지되는 모든 행</td>
<td>노드가 유지되는 모든 행</td>
</tr>
<tr>
<td><code>Retention</code>, 아무것도하지만 24 시간</td>
<td><code>RetentionByResult</code> 연령의 가장 긴 것 안에</td>
<td><code>MisfireRetention</code>, 다른 <code>Retention</code> 내에서</td>
</tr>
<tr>
<td><code>RetentionByResult</code>을 일부 결과에 대해 설명합니다. <code>Retention</code>는 없습니다.</td>
<td>각 행: 다른 결과의 나이는 unstated 기본값입니다</td>
<td><code>MisfireRetention</code>, 다른 모든 행 내에서</td>
</tr>
<tr>
<td><code>RetentionByResult</code>을 각 결과에 대해 설명합니다. <code>Retention</code>는 없습니다.</td>
<td>그 시대의 가장 긴 것 안에</td>
<td><code>MisfireRetention</code>, 다른 모든 행 내에서</td>
</tr>
</tbody></table>
<ul>
<li><code>Retention</code>는 24 시간으로 설정되며 기본 상태는 아무것도 아닙니다. 구성 바인딩은 키 이름을 지정하지 않거나 다시 쓰입니다. 대쉬보드의 <code>HistoryRetention</code>는 기본적으로 변경되어 있습니다.</li>
<li>정확히 24 시간, <code>RetentionByResult</code>의 모든 결과, <code>MisfireRetention</code>, 24 시간.</li>
<li><strong>역사 저장소은 쓰기를 거부합니다.</strong> <code>AddExecution</code>과 <code>AddMisfire</code>는 <code>NotSupportedException</code>를 던지고, 그 밖에 읽고 왜. 이 프로세스를 시작하면 노드의 행을 자신의 나이로 끄는 것입니다. Quartz는 그것을 통해 작성하지 않습니다 : 관찰자는 결코 시작되지 않습니다, 그래서 그것은 실행, 불분명과 아무것도 건너.</li>
<li>다른 모든 프로세스, 시작 또는 하지, 위의 자신의 나이에 의해 읽, 그리고 쓰기. 단지 읽기 단지 <code>UseClusterObserver()</code>와 같은 말한다 프로세스.</li>
</ul>
<h3 id="joining-an-existing-transaction">기존 거래에 참여하는 설명입니다</h3>
<p>기본적으로 <code>AdoJobStore</code>는 자체 연결과 커밋이 스케쥴링 작업이 완료된대로 커밋합니다. 데이터 저장 및 그 다음에 행동하는 작업을 스케줄링, 그리고 다른 실패 동안 하나의 성공할 수 있습니다. <code>AcceptEnlistedTransactions</code>로, 저장소은 애플리케이션을 소유하고, 그래서 당신의 작업 또는 전혀 요구:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.ConfigureStore(options =&gt; options.AcceptEnlistedTransactions = true);
    });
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
<p>EF Core, Dapper 또는 Plain ADO.NET에서 <code>DbConnection</code> 및 <code>DbTransaction</code> 작업이 모두 작동합니다.</p>
<blockquote class="warn">
<p>연결에 손을 떼는 것은 부분이 걸릴 수있는 유일한 방법입니다. 자신의 <code>TransactionScope</code> 주위는 충분하지 않습니다 : 자체에 대한 작업 저장소가 유지되는 연결은, 그래서 스케줄링은 별도로 커밋 할 것입니다. 범위 내에서의 연결을 열고 그 것을 나열합니다.</p>
</blockquote>
<p><code>TransactionScope</code> 내부 모양은 동일하지만 연결은 거래를 수행합니다.</p>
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
<p>모든 통화가하지 않고도 목록에서 <code>EnlistmentSource</code>을 설정하십시오. 각 통화가 묻지 않고 목록을 참조하십시오. <a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library#enlisting-without-each-caller-asking">↗ 각 콜러가 묻지 않고 Enlisting</a></p>
<p>이 작업을 수행하기 전에:</p>
<ul>
<li><p>현재 비동기적인 상황에 대한 대응이 가능합니다. 스케줄러가 <code>TransactionScope</code>이 <code>TransactionScopeAsyncFlowOption.Enabled</code>를 필요로 하는 것과 같은 범위에서 설정한다. <code>async</code> 의 도움자 내부에 나열하지 않는 호출기로 다시 수행하지 않습니다.</p>
</li>
<li><p>작업 저장소는 거래에 잠금을 취하므로, 커밋하거나 롤백을 롤 할 때만 출시됩니다. 거래가 짧은 상태 유지: 긴 한 블록 트리거 취득, misfire 핸들러 및 클러스터 체크 인. 첫 번째 시간 동안 스케줄러를 시작으로 목록 범위가 거부되며 메시지와 함께; 대기 중 하나를 거부하지 않고 그것을 피하십시오.</p>
</li>
<li><p>자신의 <code>DbTransaction</code>을 사용하면, 커밋 후의 열거 범위를 훼손합니다. 즉, 스케줄러에 대한 호출이 신호될 때, 이전의 행에 해당하지 않을 수 없습니다. <code>TransactionScope</code>에서 범위가 결과를보고하므로 목록은 먼저 닫을 수 있습니다 (위의 샘플에서), 아무것도 거래가 다시 롤을하면 신호가 없습니다.</p>
</li>
<li><p>Await 스케줄러는 한 번에 한 번에 호출합니다. 연결은 한 번에 트랜잭션을 수행하고 두 개의 작업을 한 번에 제공 할 수 없습니다.</p>
</li>
<li><p>의 자동 반송은 귀하의 거래에 건너 뛰고 있습니다. 대부분의 공급자에서 첫 번째 실패는 이미 그것을 지배했다, 그래서 그 거래에서 자신의 작업을 포함하여 오류를 자신을 처리.</p>
</li>
<li><p>거래가 스케줄링 작업을 시작했기 때문에, 이 모드는 스케줄러가 클러스터가 클러스터가 아닌 경우에도 데이터베이스 잠금을 사용합니다. 처리 잠금은 커밋하기 전에 릴리스 될 것입니다. SQLite는 예외입니다: 그것은 항상 공정에 잠그고, 그래서 동시 스케줄러 가동은 당신의 거래가 완료될 때까지 "database는 잠겨집니다" 실패할 수 있습니다. Quartz는 스타트업에 대한 경고를 기록합니다.</p>
</li>
<li><p>SQLite에서 <code>DbTransaction</code>을 목록으로 만들어 <code>TransactionScope</code>가 아닌 <code>Microsoft.Data.Sqlite</code>는 <code>DbConnection.EnlistTransaction</code>가 아닌 연결이 열리지 않고도 가입하지 않습니다. <code>EnlistConnection</code>는 <code>SchedulerException</code>과 같은 연결을 거부하여 드라이버를 명명합니다.</p>
<pre data-lang="text"><code>Scheduler 'MyScheduler' cannot take part in the ambient transaction through a Microsoft.Data.Sqlite.SqliteConnection
(Microsoft.Data.Sqlite): the driver implements no DbConnection.EnlistTransaction, so the connection never joined the
TransactionScope and every statement the job store issued on it would commit on the spot - a scope that rolled back
would leave the schedule behind. Begin a transaction on the connection and enlist that instead:
scheduler.EnlistTransaction(connection.BeginTransaction()).</code></pre>
<p><code>EnlistTransaction(connection.BeginTransaction())</code>은 거래가 연결 자체이고 Quartz는 직접 사용합니다. 드라이버가 주변 거래에 참여할 수 있는지 여부는 드라이버에 따라 다릅니다. 다른 5개도 가능합니다. Quartz는 가입에 모든 연결을 요청하므로 알 수없는 공급자는 동일한 확인에 보관됩니다.</p>
</li>
<li><p>반길을 실패하는 작업은 거래의 진술을 나타낸다. 다시 롤하기 위해 savepoint가 없다.</p>
</li>
<li><p>스케줄러는 자체(아크링 트리거, 오해피, 클러스터 체크인 처리)에 항상 자신의 연결을 사용하고 불완전합니다.</p>
</li>
<li><p><code>ExternalTransactionJobStore</code>은 이전 지점의 예외입니다. 컨테이너 관리 거래 내부에서 실행하는 것은 전체 계약이므로 항상 가지고있는 것과 같이 주변 거래에서 자체 연결 목록입니다.</p>
</li>
</ul>
<h2 id="writing-your-own-job-store">자신의 작업 저장소를 작성하는 설명</h2>
<table>
<thead>
<tr>
<th>당신이 원하는 설명</th>
<th>Do</th>
</tr>
</thead>
<tbody><tr>
<td>기존 저장소의 동작을 추가: 로깅, 메트릭스, 테넌트 라우팅, 결함 주입</td>
<td><code>Quartz.Impl.DelegatingJobStore</code>에서 파생 된 설명.</td>
</tr>
<tr>
<td>새로운 곳의 스케줄링 데이터를 저장합니다.</td>
<td><code>IJobStore</code>을 직접 구현합니다.</td>
</tr>
</tbody></table>
<p><code>DelegatingJobStore</code>은 구성 요소로 감싸는 저장소를 가지고 있으며 <code>IJobStore</code> 회원에게 전달합니다. 따라서 변경하는 것이 무엇이든 무시합니다. 감싸인 저장소은 <code>InnerJobStore</code>입니다.</p>
<pre data-lang="csharp"><code>public sealed class LoggingJobStore : DelegatingJobStore
{
    private readonly ILogger&lt;LoggingJobStore&gt; logger;

    public LoggingJobStore(
        ILoggerFactory loggerFactory,
        ISchedulerSignaler signaler,
        TimeProvider timeProvider,
        ILogger&lt;LoggingJobStore&gt; logger)
        : base(new RAMJobStore(loggerFactory, signaler, timeProvider))
    {
        this.logger = logger;
    }

    public override async ValueTask ScheduleJob(
        IJobDetail job,
        IOperableTrigger trigger,
        CancellationToken cancellationToken = default)
    {
        await base.ScheduleJob(job, trigger, cancellationToken: cancellationToken);
        logger.LogInformation("Scheduled {JobKey} on {TriggerKey}", job.Key, trigger.Key);
    }
}</code></pre>
<ul>
<li>배송된 저장소의 아무도는 (<code>RAMJobStore</code> 밀봉, ADO.NET 저장소 내부)에서 파생 될 수 있습니다. 하나에 구축하려면, 구성하고 기본 생성기에 전달, 위와 같이.</li>
<li>저장의 생성자 인수는 컨테이너에서 나온다. 그래서 다른 것을 필요로 할 수 있습니다. <code>Quartz.Examples.AspNetCore</code>의 <code>CustomJobStore</code>는 동일한 모양을 가지고 있습니다.</li>
</ul>
<p><code>IJobStore</code>은 실제 통화 요구 사항이있는 큰 인터페이스입니다. 트리거 수집은 다른 스케줄러 인스턴스에 대한 원자가되어야하며, misfire 처리는 idempotent이어야합니다. 자신의 작업 저장소에서 시작, 이는 계약을 작성. <a href="#/quartz-4.x/how-tos/custom-job-store">↗ 작업 저장소 직접 만들기</a></p>
<p><code>jobDetail.WithJobData(newData)</code>를 통해 <code>[PersistJobDataAfterExecution]</code> 작업의 데이터를 복원해야 할 객체로 작업 세부 사항을 유지 저장하는 저장은 <code>JobBuilder</code>를 통해 세부 사항을 재구성하지 않습니다. 애플리케이션은 <code>IJobDetail</code>을 자체 공급할 수 있으며, 침묵을 재건하여 작업의 첫 번째 완료에 Quartz의 구현으로 교체 할 수 있습니다. <a href="#/quartz-4.x/tutorial/more-about-jobs#a-jobdetail-of-your-own">↗ JobDetail을 자신의</a></p>
<p>어떤 종류가 유형에 의해 등록됩니다:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore&lt;LoggingJobStore&gt;(options =&gt;
    {
        // … store options
    });
});</code></pre>
`,
  en: `<p>A job store keeps the scheduler's work data: jobs, triggers, calendars. Choose it where you configure the
scheduler, with <code>q.UseInMemoryStore()</code> or <code>q.UsePersistentStore(…)</code> inside <code>AddQuartz</code>.</p>
<table>
<thead>
<tr>
<th>Store</th>
<th>Keeps data</th>
<th>Speed</th>
<th>Survives a restart</th>
</tr>
</thead>
<tbody><tr>
<td><code>RAMJobStore</code></td>
<td>in memory</td>
<td>fastest</td>
<td>no</td>
</tr>
<tr>
<td>AdoJobStore</td>
<td>in a database, through ADO.NET</td>
<td>slower</td>
<td>yes</td>
</tr>
</tbody></table>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Never use a JobStore instance directly in your code. The job store is for Quartz's own use: tell Quartz
which one to use in configuration, then work only with the <code>IScheduler</code> interface.</p>
</blockquote>
<h2 id="ramjobstore">RAMJobStore</h2>
<p><code>RAMJobStore</code> keeps all its data in memory. It is the simplest store to configure and the fastest (in CPU
time). When the application ends or crashes, all scheduling information is lost, so <code>RAMJobStore</code> cannot
honour "non-volatility" on jobs and triggers. Whether that is acceptable depends on the application.</p>
<p><code>RAMJobStore</code> is the default; you only call <code>UseInMemoryStore</code> to change one of its settings:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // this is the default, so the call is only needed to change one of its settings
    q.UseInMemoryStore(options =&gt; options.MisfireThreshold = TimeSpan.FromSeconds(30));
});</code></pre>
<h2 id="ado-net-job-store-adojobstore">ADO.NET Job Store (AdoJobStore)</h2>
<p>AdoJobStore keeps all its data in a database through ADO.NET. It takes more configuration than
<code>RAMJobStore</code> and is slower, though not by much, especially with indexes on the primary keys.</p>
<p>Its tables must exist before it starts. Either let the store create them (see
<a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">Creating the schema</a>), or run the DDL yourself, as a production database usually
wants:</p>
<ul>
<li>The table-creation scripts are in
"<a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables</a>".</li>
<li>Each script drops an existing Quartz schema before recreating it. Read its header first; it says how to
prevent that on a database you care about.</li>
<li>The SQL Server scripts begin <code>USE [enter_db_name_here];</code>. Put your database name there first, or the
script stops on <code>Msg 911</code> before creating anything.</li>
<li>For a database with no script, adapt an existing one.</li>
<li>The tables are prefixed <code>QRTZ_</code> (<code>QRTZ_TRIGGERS</code>, <code>QRTZ_JOB_DETAIL</code>). Any prefix works if you tell
AdoJobStore what it is. Different prefixes let several scheduler instances keep separate table sets in
one database.</li>
</ul>
<table>
<thead>
<tr>
<th>Store</th>
<th>Transactions</th>
<th>Selected by</th>
</tr>
</thead>
<tbody><tr>
<td><code>LocalTransactionJobStore</code></td>
<td>creates its own; can also use a connection you own (see <a href="#/quartz-4.x/tutorial/job-stores#joining-an-existing-transaction">Joining an existing transaction</a>)</td>
<td><code>UsePersistentStore</code> (the one you normally want)</td>
</tr>
<tr>
<td><code>ExternalTransactionJobStore</code></td>
<td>the container manages the ambient transaction; the store neither commits nor rolls back</td>
<td><code>UsePersistentStore(store =&gt; store.UseAmbientTransactions())</code></td>
</tr>
</tbody></table>
<p>Both types are internal; you choose by the call, not a type argument. <code>quartz.jobStore.type</code> still names
either as a string, including under the 3.x <code>JobStoreTX</code> / <code>JobStoreCMT</code> spellings.</p>
<h3 id="configuring-a-persistent-store">Configuring a persistent store</h3>
<p>Naming the database selects the driver delegate for its SQL dialect and the ADO.NET provider, so a
connection string is usually all you supply:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer("Server=localhost;Database=quartz;Trusted_Connection=True;Encrypt=False");

        store.ConfigureStore(options =&gt;
        {
            options.TablePrefix = "QRTZ_";
            options.StoreJobDataAsStrings = true;
        });
    });
});</code></pre>
<table>
<thead>
<tr>
<th>Method</th>
<th>Database</th>
<th>Driver package</th>
</tr>
</thead>
<tbody><tr>
<td><code>UseSqlServer</code></td>
<td>Microsoft SQL Server</td>
<td><code>dotnet add package Microsoft.Data.SqlClient</code></td>
</tr>
<tr>
<td><code>UsePostgres</code></td>
<td>PostgreSQL</td>
<td><code>dotnet add package Npgsql</code></td>
</tr>
<tr>
<td><code>UseMySql</code></td>
<td>MySQL</td>
<td><code>dotnet add package MySql.Data</code></td>
</tr>
<tr>
<td><code>UseMySqlConnector</code></td>
<td>MySQL</td>
<td><code>dotnet add package MySqlConnector</code></td>
</tr>
<tr>
<td><code>UseOracle</code></td>
<td>Oracle</td>
<td><code>dotnet add package Oracle.ManagedDataAccess.Core</code></td>
</tr>
<tr>
<td><code>UseFirebird</code></td>
<td>Firebird</td>
<td><code>dotnet add package FirebirdSql.Data.FirebirdClient</code></td>
</tr>
<tr>
<td><code>UseSqlite</code></td>
<td>SQLite</td>
<td><code>dotnet add package Microsoft.Data.Sqlite</code></td>
</tr>
<tr>
<td><code>UseSystemDataSqlite</code></td>
<td>SQLite, legacy driver</td>
<td><code>dotnet add package System.Data.SQLite.Core</code></td>
</tr>
<tr>
<td><code>UseGenericDatabase</code></td>
<td>anything else, using the generic SQL dialect</td>
<td>one you describe</td>
</tr>
</tbody></table>
<p><strong>Reference the driver package yourself; nothing checks for it until the scheduler starts.</strong> Quartz loads
the driver's types by name, so a project without it compiles. See
<a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">A missing driver package</a>.</p>
<p>Each method also takes a callback over <code>DataSourceOptions</code> instead of a connection string:</p>
<ul>
<li>a named connection string: <code>db =&gt; db.ConnectionStringName = "Scheduler"</code>;</li>
<li>a <code>DbDataSource</code> the container already holds: <code>db =&gt; db.UseRegisteredDataSource = true</code>.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
SQLite cannot take part in a <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">cluster</a>: it locks in process rather than in the
database, so the row locks a cluster coordinates through do not hold between nodes. <code>UseSqlite</code> or
<code>UseSystemDataSqlite</code> together with <code>UseClustering()</code> fails as the store initializes, with a
<code>Quartz.Impl.AdoJobStore.InvalidConfigurationException</code>.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong>
<code>UseGenericDatabase</code> uses <code>StdAdoDelegate</code>, which writes portable SQL and so cannot limit a result set: it
reads every candidate trigger and discards the surplus in memory. The database-specific delegates page
their queries (<code>TOP n</code>, <code>LIMIT n</code>, <code>FETCH FIRST n ROWS ONLY</code>), which matters once a scheduler has many
triggers. Prefer a specific delegate, and
<a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">describe your driver</a> rather
than fall back to the generic dialect.</p>
</blockquote>
<p>For a very busy scheduler, nearly always running as many jobs as the thread pool allows, set the data
source's maximum pool size to about <code>ThreadPool:MaxConcurrency</code> plus one. That is an ADO.NET
connection-string setting, not a Quartz one.</p>
<p>Every store setting is on <code>AdoJobStoreOptions</code>, set through <code>store.ConfigureStore(...)</code> or bound from the
<code>Quartz:JobStore</code> configuration section. See the
<a href="#/quartz-4.x/configuration/reference#persistent-job-store">configuration reference</a>.</p>
<h4 id="a-missing-driver-package">A missing driver package</h4>
<p>A store whose driver package is missing fails as it initializes, naming the package:</p>
<pre data-lang="text"><code>System.ArgumentException: Provider 'Npgsql' needs the Npgsql package: dotnet add package Npgsql. (Parameter 'providerName')
 ---&gt; System.IO.FileNotFoundException: Could not load file or assembly 'Npgsql, ...'</code></pre>
<ul>
<li>Add the package the <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">table above</a> names for your <code>Use*</code> method.</li>
<li>Before 4.6 the same failure read <code>Error while reading metadata information for provider 'Npgsql'</code>.</li>
</ul>
<h3 id="creating-the-schema">Creating the schema</h3>
<p><code>ProvisionSchema()</code> makes the store create its own tables:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);

        // outside production, where whatever applies the rest of the database's
        // schema applies this one too
        if (builder.Environment.IsDevelopment())
        {
            store.ProvisionSchema();
        }
    });
});</code></pre>
<p>The setting is <code>AdoJobStoreOptions.SchemaProvisioning</code>, bound from <code>Quartz:JobStore:SchemaProvisioning</code>,
or the flat key <code>quartz.jobStore.schemaProvisioning</code>:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>What the store does as it initializes</th>
</tr>
</thead>
<tbody><tr>
<td><code>None</code></td>
<td>nothing; a missing table fails the first statement that names it</td>
</tr>
<tr>
<td><code>Validate</code></td>
<td><strong>the default</strong>; checks the tables and the columns 4.x added, and refuses to start if one is missing</td>
</tr>
<tr>
<td><code>CreateIfMissing</code></td>
<td>runs the DDL for the configured database, then validates; <code>ProvisionSchema()</code> sets this</td>
</tr>
</tbody></table>
<ul>
<li><code>Validate</code> issues a <code>SELECT 1</code> against the store's tables and a <code>SELECT &lt;column&gt; … WHERE 1 = 0</code> for each
column 4.x added to a table 3.x already had, and names what is missing.</li>
<li><code>CreateIfMissing</code> does not run the DDL if a table it needs exists but lacks a column it needs; that
means the schema is not 4.x's.</li>
</ul>
<p>The DDL is an embedded set of scripts, one per dialect, written for an ADO.NET provider: the table prefix
is a placeholder rather than a literal <code>QRTZ_</code>, and there is no <code>GO</code>, lone <code>/</code> or <code>SET TERM</code>, because each
statement is sent on its own. The build and the integration tests check that it creates the same tables,
columns and indexes as <code>database/tables/</code>. See
<a href="https://github.com/quartznet/quartznet/blob/main/database/README.md#what-the-scheduler-runs"><code>database/README.md</code></a>.</p>
<p><strong>It only ever creates.</strong> Every statement is guarded; none drops or alters anything.</p>
<ul>
<li>It is safe against a database that already has the schema, and safe to run twice.</li>
<li>It is safe in a cluster whose nodes start at once. Only one node can create a given object. A node
whose create fails runs validation: if it passes, another node got there first. A node that arrives
half-way through another's run fills in the gaps, and a brief retry converges the two.</li>
<li>A mistyped <code>TablePrefix</code> cannot lose data, but it builds a second, empty table set under that prefix
instead of refusing to start. Check the prefix; see
<a href="#/quartz-4.x/multi-tenancy#shared-database">Shared database</a> for what is and is not reported.</li>
</ul>
<p><strong>It is not an upgrade, and it will not start one.</strong> A guarded <code>CREATE TABLE</code> skips an existing table
without looking inside it.</p>
<ul>
<li>If a table it needs exists without a column it needs, the schema is not 4.x's (in practice, 3.x's).
The database is refused, nothing is created, and the message names the migration. Otherwise the
scheduler would start, report itself validated, and fire nothing.</li>
<li>The check is by column, not table count: a table 4.x created has every column 4.x needs, so a node can
also finish a schema whose creator died half-way.</li>
<li>Only <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations"><code>database/migrations/</code></a>,
<a href="#/quartz-4.x/packages/weasel">Weasel</a> and <a href="#/quartz-4.x/packages/entity-framework-core">EF Core migrations</a> move a schema
forward, and the 3.x → 4.0 upgrade is mandatory. See <a href="#/database/schema-changes">Database Schema Changes</a>.</li>
</ul>
<p><strong>It is not the default</strong>, because creating tables needs a permission production databases usually do
not grant. Provision in development and tests, as in the sample, and apply the schema in production with
whatever applies the rest of yours, such as <a href="#/quartz-4.x/packages/entity-framework-core">EF Core migrations</a>. Without the permission, startup fails naming the fresh-install script
for that database and the setting to fall back to.</p>
<p><strong>Not every configuration can provision:</strong></p>
<table>
<thead>
<tr>
<th>Configuration</th>
<th>Provisions</th>
</tr>
</thead>
<tbody><tr>
<td>SQL Server, PostgreSQL, MySQL, Oracle, SQLite, Firebird</td>
<td>its dialect's script</td>
</tr>
<tr>
<td><code>UseGenericDatabase</code></td>
<td>nothing; <code>CreateIfMissing</code> throws as the store initializes, naming the delegate and the script to run by hand</td>
</tr>
<tr>
<td>a driver delegate of your own</td>
<td>the script named by its <code>StdAdoDelegate.SchemaResourceName</code> override, embedded in its own assembly</td>
</tr>
<tr>
<td>a delegate derived from a shipped dialect</td>
<td>the dialect's script, with no override (the lookup walks the base chain, nearest first)</td>
</tr>
<tr>
<td>SQL Server's <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">memory-optimized or pre-2016 schema</a></td>
<td>the <em>standard</em> schema, which is not what you asked for</td>
</tr>
</tbody></table>
<p><code>StdAdoDelegate</code> writes portable SQL, so it cannot know what DDL your database accepts. The two SQL Server
variants have no delegate of their own; run them by hand and leave <code>SchemaProvisioning</code> at <code>Validate</code>. The
memory-optimized one also needs its lock handler, <code>UseLockHandler&lt;SqlServerMemoryOptimizedUpdateRowLockHandler&gt;()</code>
or the flat key <code>quartz.jobStore.lockHandler.type</code>: its <code>QRTZ_LOCKS</code> refuses the <code>UPDLOCK,ROWLOCK</code> hints the
store's own SQL Server handler uses.</p>
<p>Validation checks every table and every column 4.x added to a table 3.x already had. An unmigrated 3.x
database is refused at startup, with a message naming the missing column and the migration script that
adds it.</p>
<h3 id="the-cheapest-persistent-store-to-try">The cheapest persistent store to try</h3>
<p>SQLite needs no database server: it is a file, its driver is one package, and the store can create its
own tables.</p>
<pre data-lang="shell"><code>dotnet add package Microsoft.Data.Sqlite</code></pre>
<pre data-lang="csharp"><code>builder.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        // a file beside the application; "Data Source=:memory:" would not survive a restart,
        // which is the whole point of a persistent store
        store.UseSqlite("Data Source=quartz.db");

        // let the store create the twelve tables on first start
        store.ProvisionSchema();

        store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);
    });

    q.ScheduleJob&lt;HelloJob&gt;(trigger =&gt; trigger
        .WithIdentity("helloTrigger")
        .StartNow()
        .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(10)).RepeatForever()));
});

// ScheduleJob declares HelloJob and its trigger on every start, and by default a declaration
// replaces what the store holds, StartNow() included. This keeps the stored trigger instead, so a
// restart carries on from the file rather than scheduling afresh.
builder.Services.Configure&lt;QuartzOptions&gt;(options =&gt; options.Scheduling.IgnoreDuplicates = true);

builder.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>Start it, watch the job fire, stop it, and start it again: the trigger's next fire time comes back out of
<code>quartz.db</code> instead of being scheduled afresh. That is the difference from <code>UseInMemoryStore()</code>.</p>
<ul>
<li>The <code>IgnoreDuplicates</code> line makes this work: without it, every restart replaces the stored trigger,
<code>StartNow()</code> included. <a href="#/quartz-4.x/packages/microsoft-di-integration#persistent-job-stores">Persistent job stores</a>
on the DI page explains the two settings.</li>
<li><code>Data Source=quartz.db</code> is relative to the working directory. Use an absolute path if the process
might start from somewhere else.</li>
<li>It cannot <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">cluster</a> (see the warning above).</li>
<li>It is not a production store for a busy scheduler. SQLite serializes writers, so trigger acquisition,
misfire handling and your own scheduling calls queue behind each other. Use it for a first persistent
store, a single-node deployment, and tests; see <a href="#/quartz-4.x/tutorial/testing">Testing</a>.</li>
</ul>
<h3 id="storing-job-data-as-strings">Storing job data as strings</h3>
<p><code>StoreJobDataAsStrings</code> tells the store that every <code>JobDataMap</code> value is a string, so it stores them as
name-value pairs instead of serializing objects into the BLOB column. That avoids the class-versioning
problems of serializing your own types.</p>
<blockquote>
<p><strong>TIP</strong> 
This is the recommended configuration, because it greatly decreases the possibility of type serialization issues.</p>
</blockquote>
<pre data-lang="csharp"><code>store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);</code></pre>
<p>The flat key is <code>quartz.jobStore.useProperties</code>, its 3.x name.</p>
<p>Every process over one store sets it alike: each node, an admin process, a tool. When two differ:</p>
<table>
<thead>
<tr>
<th>Written with it</th>
<th>Read with it</th>
<th>What the job gets</th>
</tr>
</thead>
<tbody><tr>
<td>off</td>
<td>on</td>
<td>Strings and nulls as stored. A number or a boolean as the invariant text <code>PutAsString</code> stores for it, <code>123</code>, <code>12.34</code> or <code>True</code>, and event <a href="#/quartz-4.x/log-events"><code>3065</code></a> once per store. An array of strings, numbers and booleans as its elements by the same rule, joined with a comma: <code>p,7</code>. An object, such as a <code>Dictionary&lt;string, string&gt;</code>, or an array that holds an object or another array makes the map unreadable: the trigger is stored <code>ERROR</code>, and event <code>3026</code> or <code>3064</code> names the setting and the entry</td>
</tr>
<tr>
<td>on</td>
<td>off</td>
<td>The strings stored. <code>GetInt</code>, <code>GetBoolean</code> and the other accessors parse them; a cast such as <code>(int) map["count"]</code> throws</td>
</tr>
</tbody></table>
<ul>
<li>A number is read as the setting-off reader reads it, a <code>long</code> or a <code>double</code>, so <code>1.50</code> reads <code>1.5</code>, and a
decimal loses the digits past a double's precision.</li>
<li>The accessors answer the same from both sides, with two exceptions. <code>GetInt</code> and <code>GetLong</code> read <code>2.5</code> as <code>2</code>
and <code>true</code> as <code>1</code> with the setting off, through <code>Convert</code>, and throw on the strings <code>2.5</code> and <code>True</code>.
<code>GetBoolean</code> reads <code>1</code> as <code>true</code> with the setting off, and the string <code>1</code> as <code>false</code>.</li>
<li>A map that names a scan listener, the data of <code>FileScanJob</code> and <code>DirectoryScanJob</code>, is written and read
typed whatever the setting.</li>
<li>A process with the setting on that writes the map back, as a job with <code>[PersistJobDataAfterExecution]</code>
does, stores the strings.</li>
</ul>
<h3 id="choosing-a-serializer">Choosing a serializer</h3>
<p>Anything not stored as a string (a calendar, a trigger's own state, a job data value under
<code>StoreJobDataAsStrings = false</code>) is written through an <code>IObjectSerializer</code>. Both are JSON:</p>
<table>
<thead>
<tr>
<th>Serializer</th>
<th>Package</th>
<th>Select with</th>
</tr>
</thead>
<tbody><tr>
<td>System.Text.Json</td>
<td>built into Quartz</td>
<td><code>store.UseSystemTextJsonSerializer()</code></td>
</tr>
<tr>
<td>Newtonsoft.Json</td>
<td><a href="#/quartz-4.x/packages/json-serialization">Quartz.Serialization.Newtonsoft</a></td>
<td><code>store.UseNewtonsoftJsonSerializer()</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>A store that names neither gets System.Text.Json</strong>, registered as the fallback like the driver
delegate. The argumentless <code>UseSystemTextJsonSerializer()</code> changes nothing, so the samples above omit
it. Use <code>UseSystemTextJsonSerializer(json =&gt; …)</code> to register serializers for
<a href="#/quartz-4.x/packages/system-text-json">trigger and calendar types of your own</a>.</li>
<li>Use Newtonsoft only to read data written by 3.x's Newtonsoft serializer. New applications use
System.Text.Json.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Binary serialization is gone. 3.x could write job data as a <code>BinaryFormatter</code> blob, and .NET has since
removed the formatter. Convert a database holding such blobs while still on 3.x, before the upgrade. See
<a href="#/quartz-4.x/packages/json-serialization#migrating-from-binary-serialization">Migrating from binary serialization</a>.</p>
</blockquote>
<h3 id="execution-history-in-the-database">Execution history in the database</h3>
<p>A job store holds what is <em>scheduled</em>, not what <em>happened</em>. By default Quartz keeps execution history per
process, in memory, so a dashboard attached to a cluster through a shared store shows an empty History
page: no node wrote to anything it reads.</p>
<p><code>UseExecutionHistory()</code> moves both feeds into the scheduler's own database, so the cluster has one
history and any node can read all of it. A <a href="#/quartz-4.x/how-tos/one-off-job#trigger-it-and-wait-for-the-outcome">wait for a firing</a>
on a cluster needs it, because the firing may run on another node:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.UseExecutionHistory();
    });
});

// The bounds the history is kept under, which the store applies itself. Optional: these are
// the defaults.
builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    options.Retention = TimeSpan.FromHours(24);
    options.MaxEntriesPerScheduler = 2000;
});</code></pre>
<p>The flat key is <code>quartz.jobStore.executionHistory</code>.</p>
<p><strong>The schema needs four tables</strong>, <code>QRTZ_EXECUTION_HISTORY</code>, <code>QRTZ_MISFIRE_HISTORY</code>, <code>QRTZ_JOB_STATUS</code> and, from
4.9, <code>QRTZ_TRIGGER_STATUS</code>.</p>
<ul>
<li>A fresh install from <code>database/tables/</code> and <code>ProvisionSchema()</code> create them.</li>
<li>A database created by 4.0 or 4.1 needs
<a href="#/database/schema-changes#version-4-2"><code>database/migrations/4.2/add_execution_history_&lt;db&gt;.sql</code></a>.</li>
<li>A database whose tables came from 4.2 needs
<a href="#/database/schema-changes#version-4-3"><code>database/migrations/4.3/add_execution_log_&lt;db&gt;.sql</code> and <code>add_misfire_reason_&lt;db&gt;.sql</code></a>,
which add <code>EXECUTION_LOG</code> and <code>REASON</code>.</li>
<li>A database whose tables came from 4.3 needs
<a href="#/database/schema-changes#version-4-4"><code>database/migrations/4.4/add_execution_outcome_&lt;db&gt;.sql</code></a>,
which adds the outcome columns and <code>QRTZ_JOB_STATUS</code>.</li>
<li>A database whose tables came from 4.4 to 4.8 needs
<a href="#/database/schema-changes#version-4-9"><code>database/migrations/4.9/add_trigger_status_&lt;db&gt;.sql</code></a>,
which creates <code>QRTZ_TRIGGER_STATUS</code>.</li>
<li>An older database needs each script after its own too, oldest first.</li>
<li>A store configured this way refuses to start without them and names the scripts to run.</li>
<li>Nothing else needs this migration; skip it if you do not call <code>UseExecutionHistory()</code>.</li>
</ul>
<p><strong>Each execution is one transaction</strong> on the history's own connection: its row, then its job's
<code>QRTZ_JOB_STATUS</code> row, then its trigger's <code>QRTZ_TRIGGER_STATUS</code> row, then one commit. A manual run, and a firing
after which its trigger is finalized, leave the trigger's row alone.</p>
<ul>
<li>The status row is updated, or inserted on the job's first recorded run: one statement more than the row
alone, two on a first run. The commit count is unchanged.</li>
<li>Two nodes recording a job's first run at once: the second insert fails on the key, rolls back with its
row, and records again as an update. Nothing is counted twice.</li>
<li>Runs of one job that complete at the same moment take turns on its status row, each holding it until
its commit. The write runs before the trigger completes, so a job run many times at once completes
more slowly with the history on; see
<a href="#/quartz-4.x/operations#the-execution-history-s-status-row">The execution history's status row</a>.
<a href="#/quartz-4.x/tutorial/job-stores#write-behind">Write behind</a> takes the write off the worker.</li>
<li>A history write never runs inside the job's transaction or under the trigger lock. A failed write is
logged and dropped with its status change; it never fails the firing.</li>
</ul>
<h4 id="write-behind">Write behind</h4>
<p>Set <code>WriteBehindInterval</code> to queue each completion and write the queue in the background. The worker
returns at once. Off by default.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.UseExecutionHistory();
    });
});

// Queue each completion and write the queue once a second: one transaction per flush, and one
// QRTZ_JOB_STATUS update per job in it, however many times the job ran.
builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    options.WriteBehindInterval = TimeSpan.FromSeconds(1);
});</code></pre>
<table>
<thead>
<tr>
<th>Property</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>flush</td>
<td>every interval, sooner when 256 runs are queued</td>
</tr>
<tr>
<td>one flush</td>
<td>one transaction: a row per run, then one <code>QRTZ_JOB_STATUS</code> update per job and one <code>QRTZ_TRIGGER_STATUS</code> update per trigger, their runs folded in memory, every job row before every trigger row</td>
</tr>
<tr>
<td>queue</td>
<td>4,096 runs; a completion that finds it full writes itself, as with write-behind off</td>
</tr>
<tr>
<td>shutdown and disposal</td>
<td>write the queue first, before the connection provider closes</td>
</tr>
<tr>
<td>a transient failure</td>
<td>the flush runs again, <code>MaxTransientRetries</code> times, <code>TransientRetryInterval</code> apart</td>
</tr>
<tr>
<td>a failure for good</td>
<td>event <a href="#/quartz-4.x/log-events"><code>3164</code></a> names how many rows were lost; the writer carries on</td>
</tr>
<tr>
<td>misfires, overlaps, vetoes</td>
<td>written as they happen, not queued</td>
</tr>
<tr>
<td>the in-memory history</td>
<td>ignores the option</td>
</tr>
</tbody></table>
<p>What you give up:</p>
<ul>
<li><strong>A crash loses the queue.</strong> Runs not yet flushed lose their rows and their status changes: normally at
most one interval.</li>
<li><strong>Reads lag by up to one interval.</strong> The dashboard's History page, which refreshes every second, shows a
run once its flush commits. The job pages, <code>GetJobRunStatus</code>, the HTTP API and
<a href="#/quartz-4.x/how-tos/job-outcomes#the-health-check"><code>RequireSuccessWithin</code></a> read the status as
of the last flush. Keep a required window longer than the interval.</li>
<li><strong>The record lands after the trigger completes, not before.</strong> A row and its status still commit
together, a flush at a time.</li>
</ul>
<p>Turn it on for a job that completes many times at once, where the status row costs throughput; see
<a href="#/quartz-4.x/operations#the-execution-history-s-status-row">The execution history's status row</a>. Leave it off
when a run must be readable the moment it ends.</p>
<ul>
<li>A flush reads each job's status once, folds the runs into it with the rule a single run uses, and writes
it back only if <code>RUN_COUNT</code> has not moved since the read. Another writer that got there first sends the
flush round again; after three such rounds the flush updates run by run, which cannot miss.</li>
<li>The rows and statuses are the ones a run written on its own leaves. A cluster can mix nodes with
write-behind on and off, and 4.5 nodes; the sweep and its election are unchanged.</li>
</ul>
<p><strong>The store trims the history itself</strong>, with a sweep on its own timer:</p>
<table>
<thead>
<tr>
<th>Sweep property</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>order</td>
<td>the longest age; each shorter age, for its results; <code>MaxEntriesPerJob</code>; the misfire feed; statuses of deleted jobs; <code>MaxEntriesPerScheduler</code></td>
</tr>
<tr>
<td>interval</td>
<td>a tenth of the shortest age, at least a minute and at most a day</td>
</tr>
<tr>
<td>batch</td>
<td>at most 20 batches of 1,000 rows per pass, then the connection is returned</td>
</tr>
<tr>
<td>backlog</td>
<td>a pass that stopped on its budget brings the next pass forward to a minute later; the first pass that finishes restores the long interval</td>
</tr>
<tr>
<td>throughput</td>
<td>keeps up with anything short of 20,000 executions a minute (over 300 a second)</td>
</tr>
<tr>
<td>nodes</td>
<td>one per cluster: the live node with the lowest instance id; see <a href="#/quartz-4.x/operations#who-sweeps-the-execution-history">Who sweeps the execution history</a></td>
</tr>
</tbody></table>
<ul>
<li>Bounded batches mean a store that was down for a week does not lock the table while catching up.</li>
<li><code>MaxEntriesPerJob</code> trims at most 50 jobs a pass; more bring the next pass forward.</li>
<li>A job's status is deleted once the job is gone from <code>QRTZ_JOB_DETAILS</code> and its last run is older than the
longest age.</li>
</ul>
<p><strong>It is one scheduler's choice.</strong> In a container with several schedulers, a
<a href="#/quartz-4.x/packages/multiple-schedulers">named scheduler</a> that does not call <code>UseExecutionHistory()</code> records
into the container's shared history store. That is the in-memory one, unless the <em>default</em> scheduler
called <code>UseExecutionHistory()</code>; then it is the default scheduler's database, where the named scheduler's
executions land under its own scheduler name and are swept. Call <code>UseExecutionHistory()</code> on each
scheduler whose history belongs in its own database.</p>
<blockquote>
<p><strong>TIP</strong> 
A mixed cluster needs no coordination. A 4.1 node cannot see these tables, and a 4.2 node that does not
call <code>UseExecutionHistory()</code> neither writes nor reads them; it keeps its in-memory history. Nodes that do
call it share one history. Every row carries the instance id that produced it, which the dashboard's node
filter reads. A 4.3 node sweeps with its own <code>Retention</code>; see
<a href="#/quartz-4.x/operations#rolling-4-3-to-4-4">Rolling 4.3 to 4.4</a>.</p>
</blockquote>
<p>Differences from the in-memory history:</p>
<ul>
<li>A node filter compares as the database compares strings, not case-insensitively. An instance id is
generated, not typed, and comparing it as written lets the node index answer the filter with a seek.</li>
<li>The shorter ages, <code>MaxEntriesPerJob</code> and <code>MaxEntriesPerScheduler</code> are applied by the sweep, not on
every read, because "the newest 2,000 rows" of a whole cluster's feed is not a property of one page.
Between passes the tables can hold more.</li>
<li>The longest age <em>is</em> applied on read, as in memory. Otherwise a scheduler that stopped running jobs, and
so never writes again, would keep showing days-old executions.</li>
<li>Statuses are not capped by <code>MaxEntriesPerScheduler</code>; there is one per job.</li>
</ul>
<h4 id="a-process-that-only-reads">A process that only reads</h4>
<p>It shows what the nodes keep, from 4.11. A
<a href="#/quartz-4.x/how-tos/external-leader#a-process-that-only-writes-the-schedule">cluster observer</a> and a dashboard's
<a href="#/quartz-4.x/packages/dashboard#store-attached-targets">window onto an attached store</a> never write or sweep the history,
so they apply only the ages they state:</p>
<table>
<thead>
<tr>
<th>The reader states</th>
<th>Executions it shows</th>
<th>Misfires it shows</th>
</tr>
</thead>
<tbody><tr>
<td>Nothing</td>
<td>Every row the nodes keep</td>
<td>Every row the nodes keep</td>
</tr>
<tr>
<td><code>Retention</code>, anything but 24 hours</td>
<td>Within the longest of it and the <code>RetentionByResult</code> ages</td>
<td>Within <code>MisfireRetention</code>, else <code>Retention</code></td>
</tr>
<tr>
<td><code>RetentionByResult</code> for some results, no <code>Retention</code></td>
<td>Every row: the other results' age is the unstated default</td>
<td>Within <code>MisfireRetention</code>, else every row</td>
</tr>
<tr>
<td><code>RetentionByResult</code> for every result, no <code>Retention</code></td>
<td>Within the longest of those ages</td>
<td>Within <code>MisfireRetention</code>, else every row</td>
</tr>
</tbody></table>
<ul>
<li><code>Retention</code> set to 24 hours, its default, states nothing: configuration binding writes it back whether or not
a key names it. The dashboard's <code>HistoryRetention</code>, changed from its default, states it.</li>
<li>To state exactly 24 hours, name every result in <code>RetentionByResult</code>, and <code>MisfireRetention</code>, at 24 hours.</li>
<li><strong>Its history store refuses writes.</strong> <code>AddExecution</code> and <code>AddMisfire</code> throw <code>NotSupportedException</code>, saying it
only reads and why. A write would start this process sweeping the nodes' rows by its own ages. Quartz never
writes through it: an observer never starts, so it runs, misfires and skips nothing.</li>
<li>Every other process, started or not, reads by its own ages as above, and writes. A process that only reads says
so with <code>UseClusterObserver()</code>.</li>
</ul>
<h3 id="joining-an-existing-transaction">Joining an existing transaction</h3>
<p>By default AdoJobStore opens its own connection and commits as soon as the scheduling operation is done.
Saving your data and scheduling the job that acts on it are then two transactions, and one can succeed
while the other fails. With <code>AcceptEnlistedTransactions</code>, the store uses a connection your application
owns, so scheduling commits with your work or not at all:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UsePostgres(connectionString);
        store.ConfigureStore(options =&gt; options.AcceptEnlistedTransactions = true);
    });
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
<p>Any <code>DbConnection</code> and <code>DbTransaction</code> work, from EF Core, Dapper or plain ADO.NET.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Handing over a connection is the only way to take part. An ambient <code>TransactionScope</code> on its own is
<strong>not</strong> enough: a connection the job store opens for itself is kept out of it, so scheduling would commit
separately. Open the connection inside the scope and enlist that one.</p>
</blockquote>
<p>Inside a <code>TransactionScope</code> the shape is the same, but the connection carries the transaction:</p>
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
<p>Sharing one connection also keeps the transaction from being promoted to a distributed one, which is
unavailable outside Windows and unsupported by providers such as Npgsql.</p>
<p>To enlist without every caller doing it, set <code>EnlistmentSource</code>. See
<a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library#enlisting-without-each-caller-asking">Enlisting without each caller asking</a>.</p>
<p>Before you enable this:</p>
<ul>
<li><p>The enlistment flows with the current asynchronous context. Establish it in the same scope as the
scheduler calls it covers, as <code>TransactionScope</code> needs <code>TransactionScopeAsyncFlowOption.Enabled</code>.
Enlisting inside an <code>async</code> helper does not carry back out to the caller.</p>
</li>
<li><p>The job store takes its locks in your transaction, so they are released only when you commit or roll
back. Keep enlisted transactions short: a long one blocks trigger acquisition, the misfire handler and
cluster check-in. Starting a scheduler for the first time inside an enlistment scope is refused, with a
message; resuming one from standby is not refused, but avoid it too.</p>
</li>
<li><p>With your own <code>DbTransaction</code>, dispose the enlistment scope after committing. That is when a pending
scheduling change is signalled to the scheduler; earlier, it would point at rows it cannot see yet.
Under a <code>TransactionScope</code> the scope reports the outcome, so the enlistment can close first (as in the
sample above), and nothing is signalled if the transaction rolls back.</p>
</li>
<li><p>Await scheduler calls one at a time inside a scope. A connection carries one transaction and cannot
serve two operations at once.</p>
</li>
<li><p>Automatic retries of transient database errors are skipped inside your transaction. On most providers
the first failure has already doomed it, so handle the error yourself, including your own work in that
transaction.</p>
</li>
<li><p>Because your transaction outlives the scheduling operation, this mode uses database locks even when the
scheduler is not clustered; an in-process lock would be released before you commit. SQLite is the
exception: it always locks in process, so a concurrent scheduler operation can fail with "database is
locked" until your transaction completes. Quartz logs a warning about it at startup.</p>
</li>
<li><p>On SQLite, enlist a <code>DbTransaction</code>, not a <code>TransactionScope</code>. <code>Microsoft.Data.Sqlite</code> implements no
<code>DbConnection.EnlistTransaction</code>, so a connection opened inside a scope never joins it.
<code>EnlistConnection</code> refuses such a connection with a <code>SchedulerException</code> that names the driver:</p>
<pre data-lang="text"><code>Scheduler 'MyScheduler' cannot take part in the ambient transaction through a Microsoft.Data.Sqlite.SqliteConnection
(Microsoft.Data.Sqlite): the driver implements no DbConnection.EnlistTransaction, so the connection never joined the
TransactionScope and every statement the job store issued on it would commit on the spot - a scope that rolled back
would leave the schedule behind. Begin a transaction on the connection and enlist that instead:
scheduler.EnlistTransaction(connection.BeginTransaction()).</code></pre>
<p><code>EnlistTransaction(connection.BeginTransaction())</code> works, because the transaction is the connection's
own and Quartz uses it directly. Whether a driver can join an ambient transaction depends on the
driver; the other five can. Quartz asks every connection to join, so an unknown provider is held to the
same check.</p>
</li>
<li><p>An operation that fails half-way leaves its statements in your transaction; there is no savepoint to
roll back to.</p>
</li>
<li><p>Work the scheduler does on its own (acquiring triggers, handling misfires, cluster check-in) always uses
its own connections and is unaffected.</p>
</li>
<li><p><code>ExternalTransactionJobStore</code> is the exception to the previous point: running inside a
container-managed transaction is its whole contract, so its own connections enlist in an ambient
transaction as they always have.</p>
</li>
</ul>
<h2 id="writing-your-own-job-store">Writing your own job store</h2>
<table>
<thead>
<tr>
<th>You want to</th>
<th>Do</th>
</tr>
</thead>
<tbody><tr>
<td>add behaviour around an existing store: logging, metrics, tenant routing, fault injection</td>
<td>derive from <code>Quartz.Impl.DelegatingJobStore</code></td>
</tr>
<tr>
<td>store scheduling data somewhere new</td>
<td>implement <code>IJobStore</code> directly</td>
</tr>
</tbody></table>
<p><code>DelegatingJobStore</code> takes the store to wrap as its constructor argument and forwards every <code>IJobStore</code>
member to it, so you override only what you change. The wrapped store is <code>InnerJobStore</code>.</p>
<pre data-lang="csharp"><code>public sealed class LoggingJobStore : DelegatingJobStore
{
    private readonly ILogger&lt;LoggingJobStore&gt; logger;

    public LoggingJobStore(
        ILoggerFactory loggerFactory,
        ISchedulerSignaler signaler,
        TimeProvider timeProvider,
        ILogger&lt;LoggingJobStore&gt; logger)
        : base(new RAMJobStore(loggerFactory, signaler, timeProvider))
    {
        this.logger = logger;
    }

    public override async ValueTask ScheduleJob(
        IJobDetail job,
        IOperableTrigger trigger,
        CancellationToken cancellationToken = default)
    {
        await base.ScheduleJob(job, trigger, cancellationToken: cancellationToken);
        logger.LogInformation("Scheduled {JobKey} on {TriggerKey}", job.Key, trigger.Key);
    }
}</code></pre>
<ul>
<li>None of the shipped stores can be derived from (<code>RAMJobStore</code> is sealed, the ADO.NET stores are
internal). To build on one, construct it and pass it to the base constructor, as above.</li>
<li>Your store's constructor arguments come from the container, so it can take whatever else it needs.
<code>Quartz.Examples.AspNetCore</code>'s <code>CustomJobStore</code> has the same shape.</li>
</ul>
<p><code>IJobStore</code> is a large interface with real concurrency requirements: trigger acquisition must be atomic
against other scheduler instances, and misfire handling must be idempotent. Start from
<a href="#/quartz-4.x/how-tos/custom-job-store">A Job Store of Your Own</a>, which writes out the contract.</p>
<p>A store that keeps job details as objects rather than rows should re-store the data of a
<code>[PersistJobDataAfterExecution]</code> job with <code>jobDetail.WithJobData(newData)</code>, not by rebuilding the detail
through <code>JobBuilder</code>. An application may supply an
<a href="#/quartz-4.x/tutorial/more-about-jobs#a-jobdetail-of-your-own"><code>IJobDetail</code> of its own</a>, and rebuilding silently replaces
it with Quartz's implementation on the job's first completion.</p>
<p>Either kind is registered by type:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore&lt;LoggingJobStore&gt;(options =&gt;
    {
        // … store options
    });
});</code></pre>
`
})
