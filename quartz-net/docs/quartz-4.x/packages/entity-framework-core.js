// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/entity-framework-core", {
  ko: `<p><code>Quartz.EntityFrameworkCore</code>는 자신의 <code>DbContext</code>에서 ADO.NET 작업 저장소의 테이블을 넣어. <code>dotnet ef migrations add</code>는 그(것)들을 창조하고, Quartz 향상 후에 방출이 추가한 것을 추가합니다. Quartz 4.9 및 EF 코어 10 이상 필요.</p>
<p>EF Core 마이그레이션이 없다면, <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">ProvisionSchema()</a>, Weasel 패키지 또는 <code>database/</code> 아래 스크립트를 사용하십시오. <a href="#/quartz-4.x/packages/weasel">↗ Weasel 스키마 관리</a></p>
<h2 id="package">패키지</h2>
<table>
<thead>
<tr>
<th>데이터베이스</th>
<th>EF Core 공급자</th>
</tr>
</thead>
<tbody><tr>
<td>PostgreSQL</td>
<td><code>Npgsql.EntityFrameworkCore.PostgreSQL</code></td>
</tr>
<tr>
<td>SQL Server</td>
<td><code>Microsoft.EntityFrameworkCore.SqlServer</code></td>
</tr>
<tr>
<td>MySQL</td>
<td><code>MySql.EntityFrameworkCore</code> (Oracle's); <code>Pomelo.EntityFrameworkCore.MySql</code>는 한 번 EF Core 10을 지원합니다.</td>
</tr>
<tr>
<td>SQLite</td>
<td><code>Microsoft.EntityFrameworkCore.Sqlite</code></td>
</tr>
<tr>
<td>Oracle</td>
<td><code>Oracle.EntityFrameworkCore</code></td>
</tr>
<tr>
<td>Firebird 3, 4 및 5</td>
<td><code>FirebirdSql.EntityFrameworkCore.Firebird</code></td>
</tr>
</tbody></table>
<p>패키지는 <code>Microsoft.EntityFrameworkCore.Relational</code> 10.0.0 이상에 따라 제공되며 공급자는 없습니다. 방언은 공급자의 이름에서 읽습니다.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.EntityFrameworkCore</code></pre>
<h2 id="adding-the-tables">테이블을 추가</h2>
<pre data-lang="csharp"><code>public sealed class AppDbContext(DbContextOptions&lt;AppDbContext&gt; options) : DbContext(options)
{
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // your own entities, then Quartz's tables: the dialect follows the context's provider
        modelBuilder.AddQuartzTables(Database.ProviderName);
    }
}</code></pre>
<p>테이블은 하나의 <code>ProvisionSchema()</code> 생성, 같은 모델에서 생성: 모든 열은 저장 유형, 무능 및 기본, 키, 그들의 삭제 규칙과 외국 키, 그리고 그들의 방향과 인덱스. 그들은 클래스가없는 법인 유형이며, 마이그레이션에 대한: 저장소은 테이블을 읽고 쓰기, EF 코어는 절대.</p>
<table>
<thead>
<tr>
<th><code>QuartzTablesOptions</code></th>
<th>기본값</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td><code>TablePrefix</code></td>
<td><code>QRTZ_</code></td>
<td>모든 테이블과 인덱스 이름은 스키마없이 시작</td>
</tr>
<tr>
<td><code>Schema</code></td>
<td>unset을 설명합니다. 모델의 기본 스키마.</td>
<td><code>PostgreSQL</code> 및 SQL Server 만</td>
</tr>
<tr>
<td><code>MaxIdentifierLength</code></td>
<td>unset: 데이터베이스의 한계; Firebird, Firebird 3's 31 바이트에</td>
<td>Firebird 만 설명합니다. <a href="#/quartz-4.x/packages/entity-framework-core#limits">제한</a>을 참조하십시오.</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>modelBuilder.AddQuartzTables(Database.ProviderName, tables =&gt;
{
    tables.Schema = "quartz";      // PostgreSQL and SQL Server; unset: the model's default schema
    tables.TablePrefix = "QRTZ_";  // the default
});</code></pre>
<p>저장소의 <code>TablePrefix</code>는 동일한 테이블을 이름: 스키마, 도트, 접두사.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    // the same tables: the schema, a dot, the prefix
    store.ConfigureStore(options =&gt; options.TablePrefix = "quartz.QRTZ_");
}));</code></pre>
<ul>
<li>모든 이름은 데이터베이스가 저장의 비정치 된 것을 접어 낸다. <code>PostgreSQL</code>의 경우를 낮추기 위해 Oracle 및 Firebird의 위 케이스에.</li>
<li>데이터베이스보다 더 긴 이름을 만드는 접두사는 아무것도 실행하기 전에 거부됩니다. Firebird의 <a href="#/quartz-4.x/packages/entity-framework-core#limits">제한</a>은 버전에 따라 다릅니다. 제한을 참조하십시오.</li>
<li>두 개의 접두사가있는 두 개의 스케줄러는 한 가지 모델을 공유 할 수 있습니다. <code>AddQuartzTables</code>을 각별으로 호출하십시오.</li>
</ul>
<h2 id="the-first-migration">첫 번째 마이그레이션</h2>
<pre data-lang="shell"><code>dotnet ef migrations add AddQuartz</code></pre>
<p><code>CompleteQuartzSchema()</code>와 <code>Up</code>을 종료하면 <code>AddQuartzTables</code>와 같은 옵션을 부여합니다.</p>
<pre data-lang="csharp"><code>public partial class AddQuartz : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        // ... the CreateTable and CreateIndex calls dotnet ef wrote ...

        // what the model cannot say: SQLite's delete triggers, MySQL's descending index column
        migrationBuilder.CompleteQuartzSchema();
    }
}</code></pre>
<table>
<thead>
<tr>
<th>데이터베이스</th>
<th><code>CompleteQuartzSchema()</code> 추가</th>
</tr>
</thead>
<tbody><tr>
<td>SQLite</td>
<td>4개의 delete 트리거는 외국 키를 강제하지 않는 연결에 트리거의 세부적인 행을 삭제합니다.</td>
</tr>
<tr>
<td>MySQL</td>
<td><code>IDX_QRTZ_T_NFT_ST</code> 다시, <code>PRIORITY DESC</code>, Oracle의 공급자가 나타낸다</td>
</tr>
<tr>
<td>PostgreSQL, SQL Server, Oracle, Firebird</td>
<td>아무것도</td>
</tr>
</tbody></table>
<p>다시 실행하는 것은 안전합니다 : 트리거는 누락 된 곳 만 생성되며 인덱스는 자체로 대체됩니다.</p>
<h2 id="a-database-the-scripts-created">생성 된 스크립트를 데이터베이스에</h2>
<p>이미 존재하는 테이블은 <code>database/tables/</code>, <code>ProvisionSchema()</code> 또는 Weasel에서 존재합니다. 실행하지 않고 첫 번째 마이그레이션을 기록하십시오.</p>
<ol>
<li><p>이 릴리스의 스키마에 데이터베이스를 가져 오기 <code>database/migrations/</code>. 데이터베이스 Schema 변경을 참조하십시오. <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></p>
</li>
<li><p>다른 모델 변경 시 종료되지 않고 <code>dotnet ef migrations add AddQuartz</code>을 실행하십시오. Quartz의 테이블은 모든 마이그레이션 보유입니다.</p>
</li>
<li><p><code>Up</code>과 <code>Down</code>를 비우고, 이 마이그레이션을 드롭 할 수 없습니다:</p>
<pre data-lang="csharp"><code>public partial class AddQuartz : Migration
{
    // the tables are there already, from database/tables or ProvisionSchema();
    // dotnet ef database update records this migration and runs nothing
    protected override void Up(MigrationBuilder migrationBuilder)
    {
    }

    // emptied too: the tables were not this migration's to drop
    protected override void Down(MigrationBuilder migrationBuilder)
    {
    }
}</code></pre>
</li>
<li><p><code>dotnet ef database update</code>을 실행합니다. 마이그레이션을 기록하고 아무것도 실행합니다.</p>
</li>
</ol>
<p>그 후, 업그레이드의 마이그레이션만 추가합니다.</p>
<h2 id="upgrading-quartz">Quartz 업그레이드</h2>
<p>schema가 모델을 변경하는 릴리스. 마이그레이션을 추가 할 때까지, <code>Migrate()</code>은 EF 코어의 종료 모델 변경 오류, <code>PendingModelChangesWarning</code> 및 <code>dotnet ef migrations has-pending-model-changes</code>이보고.</p>
<pre data-lang="shell"><code>dotnet ef migrations add UpgradeQuartz</code></pre>
<ul>
<li>마이그레이션은 null이 가능한 열, 테이블 및 인덱스를 추가하므로 이전의 미성년자 노드가 해당대로 실행됩니다.</li>
<li><a href="#/database/schema-changes">Database Schema Changes</a>는 각 릴리스가 추가되는 것을 나열합니다.</li>
<li>Quartz과 같은 버전에서이 패키지를 유지하십시오. 모델은 자체 릴리스의 스키마입니다.</li>
</ul>
<h2 id="limits">제한</h2>
<ul>
<li>제약 이름은 <code>PostgreSQL</code>, SQL Server, <code>MySQL</code> 및 SQLite에서 EF Core의입니다. <code>PK_&lt;table&gt;</code> 및 <code>FK_&lt;table&gt;_&lt;referenced&gt;_&lt;columns&gt;</code>는 데이터베이스의 식별자 길이로 절단됩니다. Oracle 및 Firebird는 <code>QRTZ_TRIGGER_TO_JOBS_FK</code> 및 <code>FK_QRTZ_TRIGGERS_1</code>와 같은 스크립트를 소유합니다. 저장소은 제약을 지명하지 않습니다.</li>
<li>첫 번째 4에서 데이터베이스는 생성 된 스크립트의 제약 이름을 유지, SQL Server 및 <code>qrtz_triggers_pkey</code> <code>PostgreSQL</code>에 <code>FK_QRTZ_TRIGGERS_QRTZ_JOB_DETAILS</code>, 스냅 샷과 다른. Quartz의 마이그레이션만 추가하는 동안 Harmless.</li>
<li>SQL Server는 <code>CAST(0 AS bit)</code>과 같은 값을 <code>0</code>로 작성합니다.</li>
<li>SQLite에서, 석 영 테이블의 열을 변경 하는 당신의 마이그레이션은 테이블을 다시 구축, 그 트리거를 떨어. <code>CompleteQuartzSchema()</code>로 종료합니다. Quartz의 자체 마이그레이션은 테이블을 재건축하지 않습니다.</li>
<li>EF Core 10에서 사용하는 <code>MySQL</code> 공급자는 Oracle의 공급자뿐입니다. <code>bool</code> 타입 뒤에 <code>(1)</code>을 붙이므로 모델에는 <code>tinyint(1)</code>로 표시됩니다. 생략된 인덱스 열의 정렬 방향은 <code>CompleteQuartzSchema()</code>가 복원합니다.</li>
<li>EF Core 11 대상 <code>net11.0</code>만. 패키지는 EF Core 10에 내장되어 있으며 11에서 실행됩니다.</li>
</ul>
<table>
<thead>
<tr>
<th>Oracle</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>Migrate()</code>이 잠금을 해제하지 않습니다.</td>
<td>공급자의 마이그레이션 자물쇠는 아무것도 없다, 그래서 아무것도 한 번에 마이그레이션에서 두 노드를 중지. 한 프로세스에서 마이그레이션을 적용: 배포 단계, <code>dotnet ef database update</code> 또는 마이그레이션 번들, <code>Migrate()</code> 모든 노드의 시작에</td>
</tr>
<tr>
<td>스키마</td>
<td>테이블은 사용자의 운동가에 가서, 그래서 <code>__EFMigrationsHistory</code>을; <code>Schema</code>는 거부</td>
</tr>
<tr>
<td><code>TablePrefix</code> 이름을 다른 소유자, <code>OWNER.QRTZ_</code> 저장합니다.</td>
<td><code>QRTZ_</code>로 모델 <code>TablePrefix</code>을 유지하고 그 소유자로 연결된 마이그레이션을 적용합니다. <code>ALTER SESSION SET CURRENT_SCHEMA</code>를 통해 제공 업체는 로그인 사용자의 <code>USER_TABLES</code>의 역사 테이블을 찾습니다.</td>
</tr>
<tr>
<td>플래그</td>
<td>스크립트에서 <code>VARCHAR2(1)</code>, 그래서 공급자의 23ai <code>BOOLEAN</code>는 결코 사용되지 않습니다. Oracle 21c는이 테이블에 <code>UseOracleSQLCompatibility</code>가 필요하지 않습니다</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Firebird</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>이름</td>
<td>기본적으로 31 바이트, Firebird 3의 한계: UTF-8의 6 바이트에서 접두사, ASCII의 6개의 특성</td>
</tr>
<tr>
<td>Firebird 4 및 5.의 이름</td>
<td>63 문자, 여기에 계산 63 바이트의 UTF-8, <code>MaxIdentifierLength = 63</code>과: 대부분의 38 바이트의 접두사, ASCII의 38 문자. 데이터베이스 Firebird 3 만 열리지 않습니다. Firebird 3은 마이그레이션을 거부하고 그 중 아무것도 유지</td>
</tr>
<tr>
<td><code>migrations script --idempotent</code></td>
<td>공급자가 지원하지 않습니다. Script는 마이그레이션, <code>script &lt;from&gt; &lt;to&gt;</code>, 또는 마이그레이션 번들을 사용합니다.</td>
</tr>
<tr>
<td>인덱스 방향</td>
<td>인덱스당 1개, 그래서 <code>IDX_QRTZ_T_NFT_ST</code>는 <code>PRIORITY DESC</code>가 없는 스크립트의 3개의 열입니다; 공급자는 혼합 방향을 거부합니다</td>
</tr>
<tr>
<td>스키마</td>
<td>테이블은 연결의 데이터베이스에 이동; <code>Schema</code>는 거부</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>// IDX_QRTZ_REPORTING_FT_INST_JOB_REQ_RCVRY is 40 bytes, past Firebird 3's 31
modelBuilder.AddQuartzTables(Database.ProviderName, tables =&gt;
{
    tables.TablePrefix = "QRTZ_REPORTING_";
    // only for a database Firebird 3 never opens
    tables.MaxIdentifierLength = 63;
});</code></pre>
<h2 id="moving-off-appany"><code>AppAny</code>을 끄는 설명입니다</h2>
<p><a href="https://github.com/appany/AppAny.Quartz.EntityFrameworkCore.Migrations">AppAny.Quartz.EntityFrameworkCore.Migrations</a>는 <code>Quartz.NET</code>에 EF Core 마이그레이션을 처음 가져 왔습니다. 건물 및 유지를위한 저자 덕분에. 이 패키지는 Quartz 4.9에 성공합니다. Quartz 3.x의 애플리케이션은 <code>AppAny</code>을 유지합니다.</p>
<p>테이블은 동일한 이름을 가지고 있으므로 이동은 아무것도 이름을 변경하고 테이블을 다시 구축합니다. 그것은 하나의 마이그레이션입니다. AppAny는 Oracle 또는 Firebird가 없었다. 그래서 <code>MoveQuartzTablesFromAppAny</code>은 그들을 거부합니다.</p>
<ol>
<li><p><code>AppAny</code> ~ 0.6.3 및 마이그레이션을 업그레이드하십시오. 이어 런 버전에는 다른 인덱스가 있습니다.</p>
</li>
<li><p><code>AppAny</code>의 <code>modelBuilder.AddQuartz(q =&gt; q.UseSqlServer())</code>을 <code>AddQuartzTables</code>로 교체하고 <code>AppAny</code>의 접두사 및 스키마를 유지하십시오. <code>AppAny</code>는 <code>PostgreSQL</code> 및 SQL Server의 스키마 <code>quartz</code> 테이블을 넣습니다.</p>
<pre data-lang="csharp"><code>modelBuilder.AddQuartzTables(Database.ProviderName, tables =&gt;
{
    tables.Schema = "quartz";      // PostgreSQL and SQL Server; unset: the model's default schema
    tables.TablePrefix = "QRTZ_";  // the default
});</code></pre>
</li>
<li><p><code>AppAny</code> 패키지를 제거하십시오.</p>
</li>
<li><p><code>dotnet ef migrations add MoveToQuartzEntityFrameworkCore</code>을 실행하고 <code>Up</code>의 몸을 교체하고, 빈 <code>Down</code>를 사용합니다.</p>
<pre data-lang="csharp"><code>public partial class MoveToQuartzEntityFrameworkCore : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        // replaces everything dotnet ef wrote here; the options are AddQuartzTables's,
        // and Schema is for PostgreSQL and SQL Server only
        migrationBuilder.MoveQuartzTablesFromAppAny(tables =&gt; tables.Schema = "quartz");
    }

    // one-way: what dotnet ef wrote here would undo the repairs, and rebuild every table on SQLite
    protected override void Down(MigrationBuilder migrationBuilder)
    {
    }
}</code></pre>
<p>이동은 편도입니다. <code>Down</code> EF Core는 전체 차이를 반전합니다. SQL Server에서 <code>STR_PROP_1</code>를 <code>STR_PROP_3</code> <code>NOT NULL</code>로 다시 만들고, 트리거가 <code>NULL</code>를 저장하고, <code>INSTANCE_NAME</code>를 150으로 축소합니다. SQLite에서 모든 테이블을 재구성합니다. Emptied, 롤백은 이동 한 스키마를 남겨.</p>
</li>
<li><p><code>dotnet ef database update</code>을 스케줄러로 실행합니다.</p>
</li>
</ol>
<p>스냅 샷은이 패키지의 모델을 보유, 그리고 나중에 마이그레이션 만 추가.</p>
<table>
<thead>
<tr>
<th>이동이 무엇인지</th>
<th>PostgreSQL</th>
<th>SQL Server</th>
<th>MySQL</th>
<th>SQLite</th>
</tr>
</thead>
<tbody><tr>
<td>수리 설명 : <code>AppAny</code>은 잘못되었습니다.</td>
<td>3 개의 역사 인덱스 <code>AppAny</code>을 작성하지 않습니다.</td>
<td><code>STR_PROP_1</code> ~ <code>STR_PROP_3</code> 무수; <code>QRTZ_FIRED_TRIGGERS.INSTANCE_NAME</code> 150 ~ 200 폭</td>
<td>동일한 인덱스를 설명합니다. <code>IDX_QRTZ_T_NFT_ST</code>은 <code>PRIORITY DESC</code>로</td>
<td>동일한 인덱스를 설명합니다. 삭제 트리거.</td>
</tr>
<tr>
<td><strong>Converges</strong> : 무해, 장소에 변경.</td>
<td><code>QRTZ_TRIGGERS</code>의 외국 키가 캐스케이딩을 중지합니다.</td>
<td>동일; <code>QRTZ_BLOB_TRIGGERS</code>' 외국 열쇠는 떨어졌습니다; <code>IS_NONCONCURRENT</code> 무능</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><strong>추가</strong> : 4.9의 열, 모든 무산, 인덱스, <code>AppAny</code> 0.6.3 결코 가지고</td>
<td><code>QRTZ_FIRED_TRIGGERS</code>: <code>OCCURRENCE_TIME bigint</code>, <code>RETRY_ATTEMPT integer</code>. <code>QRTZ_EXECUTION_HISTORY</code>: <code>DUE_TIME</code>, <code>START_DELAY</code>, <code>ORIGIN</code>, <code>EXCEPTION_TYPE</code>. <code>QRTZ_MISFIRE_HISTORY</code>: <code>IDX_QRTZ_MH_TRIG_TIME</code></td>
<td>동일 설명합니다. <code>RETRY_ATTEMPT int</code>.</td>
<td>동일합니다.</td>
<td><code>BIGINT</code>과 <code>INTEGER</code>와 동일하게</td>
</tr>
<tr>
<td>남겨두기: 무해한, 동일한 유형의 철자, 또는 장소에서 바꿀 수 없습니다</td>
<td><code>boolean</code> for <code>bool</code> on two columns</td>
<td><code>CRON_TRIGGERS.TIME_ZONE_ID</code> 120 넓은 설명; <code>REPEAT_COUNT</code>, <code>TIMES_TRIGGERED</code> <code>bigint</code>; <code>MISFIRE_INSTR</code> <code>smallint</code>.</td>
<td><code>bigint(19)</code>과 같은 33개의 철자; <code>IS_NONCONCURRENT</code> <code>NOT NULL</code>; 5개의 타협 외국 열쇠</td>
<td><code>text</code>과 같은 각 란의 철자; <code>QRTZ_TRIGGERS</code>의 외 열쇠를 분류하는</td>
</tr>
<tr>
<td>비용 설명 : 데이터베이스가 무엇인지.</td>
<td>빌드 4 인덱스; 다시 추가 외국 키 읽기 <code>QRTZ_TRIGGERS</code> 한 번</td>
<td>동일; 열 변화는 메타 데이터 만이지만, EF Core는 <code>IDX_QRTZ_FT_INST_JOB_REQ_RCVRY</code>을 <code>INSTANCE_NAME</code> 이상 재구성합니다.</td>
<td>4 인덱스를 빌드합니다. <code>IDX_QRTZ_T_NFT_ST</code>을 다시 만듭니다.</td>
<td>4 인덱스를 빌드합니다. 4 트리거를 만듭니다.</td>
</tr>
</tbody></table>
<ul>
<li>SQL Server에서 <code>AppAny</code>의 <code>NOT NULL</code> 문자열 속성은 모든 캘린더 간격과 재발성 트리거가 실패하여 <code>STR_PROP_2</code> 및 <code>STR_PROP_3</code> 빈을 남깁니다. "값을 열 '<code>STR_PROP_2</code>'로 삽입 할 수 없습니다.</li>
<li><code>AppAny</code>로 데이터베이스에 머물러있는 것은 어떤 차이를 위해 저장소이 볼 수 없습니다. 열을 좁힐 것 이다; <code>QRTZ_TRIGGERS</code>의 각 줄을 다시 작성하고 SQL Server에 인수 지수 (<code>MISFIRE_INSTR</code>를 다시 작성); <code>MySQL</code>가 테이블을 재건하여 열을 NULLABLE을 만들기 때문에 <code>QRTZ_FIRED_TRIGGERS</code>를 다시 구축; <code>MySQL</code>에 외국 키를 변경하는 테이블을 복사; 또는 SQLite에 모든 테이블을 다시 구축.</li>
<li>나중에 새 데이터베이스에서 마이그레이션을 재실행해도 결과가 같도록 스키마를 4.9까지만 이전합니다. 이후 버전에서 추가한 항목은 <code>dotnet ef</code>가 작성한 마이그레이션에 유지하세요. Quartz 4.10에서는 이전 작업 뒤에 <code>QRTZ_EXECUTION_HISTORY</code>의 <code>REQUESTED_BY</code>, <code>ITEMS</code>, <code>ITEM_COUNT</code>, <code>FAILED_ITEM_COUNT</code>를 추가하는 <code>AddColumn</code> 호출을 유지하거나 별도 마이그레이션으로 열을 추가하세요. 열이 없으면 <code>UseExecutionHistory()</code>를 쓰는 저장소는 시작을 거부합니다.</li>
</ul>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/job-stores">작업 저장소</a>: ADO.NET 저장소과 그 스키마</li>
<li>Database Schema 변경: 모든 스키마 버전과 그 이전 <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></li>
<li><a href="#/quartz-4.x/packages/weasel">Weasel</a> : Weasel의 동일한 테이블, Marten과 Wolverine은 그들의 관리</li>
</ul>
`,
  en: `<p><code>Quartz.EntityFrameworkCore</code> puts the ADO.NET job store's tables in your own <code>DbContext</code>. <code>dotnet ef migrations add</code>
then creates them, and after a Quartz upgrade adds what the release added. Requires Quartz 4.9 and EF Core 10
or later.</p>
<p>Without EF Core migrations, use <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema"><code>ProvisionSchema()</code></a>, the
<a href="#/quartz-4.x/packages/weasel">Weasel packages</a>, or the scripts under <code>database/</code>.</p>
<h2 id="package">Package</h2>
<table>
<thead>
<tr>
<th>Database</th>
<th>EF Core provider</th>
</tr>
</thead>
<tbody><tr>
<td>PostgreSQL</td>
<td><code>Npgsql.EntityFrameworkCore.PostgreSQL</code></td>
</tr>
<tr>
<td>SQL Server</td>
<td><code>Microsoft.EntityFrameworkCore.SqlServer</code></td>
</tr>
<tr>
<td>MySQL</td>
<td><code>MySql.EntityFrameworkCore</code> (Oracle's); <code>Pomelo.EntityFrameworkCore.MySql</code> once it supports EF Core 10</td>
</tr>
<tr>
<td>SQLite</td>
<td><code>Microsoft.EntityFrameworkCore.Sqlite</code></td>
</tr>
<tr>
<td>Oracle</td>
<td><code>Oracle.EntityFrameworkCore</code></td>
</tr>
<tr>
<td>Firebird 3, 4 and 5</td>
<td><code>FirebirdSql.EntityFrameworkCore.Firebird</code></td>
</tr>
</tbody></table>
<p>The package depends on <code>Microsoft.EntityFrameworkCore.Relational</code> 10.0.0 or later and on no provider: the
dialect is read from the provider's name.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.EntityFrameworkCore</code></pre>
<h2 id="adding-the-tables">Adding the tables</h2>
<pre data-lang="csharp"><code>public sealed class AppDbContext(DbContextOptions&lt;AppDbContext&gt; options) : DbContext(options)
{
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // your own entities, then Quartz's tables: the dialect follows the context's provider
        modelBuilder.AddQuartzTables(Database.ProviderName);
    }
}</code></pre>
<p>The tables are the ones <code>ProvisionSchema()</code> creates, generated from the same model: every column with its
store type, nullability and default, the keys, the foreign keys with their delete rules, and the indexes
with their directions. They are entity types without classes, there for the migrations: the store reads and
writes the tables, EF Core never does.</p>
<table>
<thead>
<tr>
<th><code>QuartzTablesOptions</code></th>
<th>Default</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td><code>TablePrefix</code></td>
<td><code>QRTZ_</code></td>
<td>what every table and index name starts with, without a schema</td>
</tr>
<tr>
<td><code>Schema</code></td>
<td>unset: the model's default schema</td>
<td>PostgreSQL and SQL Server only</td>
</tr>
<tr>
<td><code>MaxIdentifierLength</code></td>
<td>unset: the database's limit; on Firebird, Firebird 3's 31 bytes</td>
<td>Firebird only. See <a href="#/quartz-4.x/packages/entity-framework-core#limits">Limits</a></td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>modelBuilder.AddQuartzTables(Database.ProviderName, tables =&gt;
{
    tables.Schema = "quartz";      // PostgreSQL and SQL Server; unset: the model's default schema
    tables.TablePrefix = "QRTZ_";  // the default
});</code></pre>
<p>The store's <code>TablePrefix</code> names the same tables: the schema, a dot, the prefix.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    // the same tables: the schema, a dot, the prefix
    store.ConfigureStore(options =&gt; options.TablePrefix = "quartz.QRTZ_");
}));</code></pre>
<ul>
<li>Every name is folded as the database folds the store's unquoted ones: to lower case on PostgreSQL, to upper
case on Oracle and Firebird.</li>
<li>A prefix that makes a name longer than the database takes is refused before anything runs. Firebird's limit
depends on its version: see <a href="#/quartz-4.x/packages/entity-framework-core#limits">Limits</a>.</li>
<li>Two schedulers with two prefixes can share one model: call <code>AddQuartzTables</code> once for each.</li>
</ul>
<h2 id="the-first-migration">The first migration</h2>
<pre data-lang="shell"><code>dotnet ef migrations add AddQuartz</code></pre>
<p>End its <code>Up</code> with <code>CompleteQuartzSchema()</code>, given the same options as <code>AddQuartzTables</code>:</p>
<pre data-lang="csharp"><code>public partial class AddQuartz : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        // ... the CreateTable and CreateIndex calls dotnet ef wrote ...

        // what the model cannot say: SQLite's delete triggers, MySQL's descending index column
        migrationBuilder.CompleteQuartzSchema();
    }
}</code></pre>
<table>
<thead>
<tr>
<th>Database</th>
<th><code>CompleteQuartzSchema()</code> adds</th>
</tr>
</thead>
<tbody><tr>
<td>SQLite</td>
<td>the four delete triggers that clear a trigger's detail rows on a connection that does not enforce foreign keys</td>
</tr>
<tr>
<td>MySQL</td>
<td><code>IDX_QRTZ_T_NFT_ST</code> again, with <code>PRIORITY DESC</code>, which Oracle's provider leaves out</td>
</tr>
<tr>
<td>PostgreSQL, SQL Server, Oracle, Firebird</td>
<td>nothing</td>
</tr>
</tbody></table>
<p>It is safe to run again: the triggers are created only where missing, and the index is replaced by itself.</p>
<h2 id="a-database-the-scripts-created">A database the scripts created</h2>
<p>The tables already exist, from <code>database/tables/</code>, <code>ProvisionSchema()</code> or Weasel. Record the first migration
without running it:</p>
<ol>
<li><p>Bring the database to this release's schema with <code>database/migrations/</code>. See
<a href="#/database/schema-changes">Database Schema Changes</a>.</p>
</li>
<li><p>Run <code>dotnet ef migrations add AddQuartz</code> with no other model change pending, so that Quartz's tables are
all the migration holds.</p>
</li>
<li><p>Empty its <code>Up</code> and its <code>Down</code>, which would drop tables this migration did not create:</p>
<pre data-lang="csharp"><code>public partial class AddQuartz : Migration
{
    // the tables are there already, from database/tables or ProvisionSchema();
    // dotnet ef database update records this migration and runs nothing
    protected override void Up(MigrationBuilder migrationBuilder)
    {
    }

    // emptied too: the tables were not this migration's to drop
    protected override void Down(MigrationBuilder migrationBuilder)
    {
    }
}</code></pre>
</li>
<li><p>Run <code>dotnet ef database update</code>. It records the migration and runs nothing.</p>
</li>
</ol>
<p>From then on, an upgrade's migration only adds.</p>
<h2 id="upgrading-quartz">Upgrading Quartz</h2>
<p>A release that changes the schema changes the model. Until you add a migration, <code>Migrate()</code> throws EF Core's
pending model changes error, <code>PendingModelChangesWarning</code>, and <code>dotnet ef migrations has-pending-model-changes</code>
reports it.</p>
<pre data-lang="shell"><code>dotnet ef migrations add UpgradeQuartz</code></pre>
<ul>
<li>The migration adds nullable columns, tables and indexes only, so the previous minor's nodes run beside it.</li>
<li><a href="#/database/schema-changes">Database Schema Changes</a> lists what each release adds.</li>
<li>Keep this package on the same version as <code>Quartz</code>: the model is the schema of its own release.</li>
</ul>
<h2 id="limits">Limits</h2>
<ul>
<li>Constraint names are EF Core's on PostgreSQL, SQL Server, MySQL and SQLite: <code>PK_&lt;table&gt;</code> and
<code>FK_&lt;table&gt;_&lt;referenced&gt;_&lt;columns&gt;</code>, cut to the database's identifier length. Oracle and Firebird get the
scripts' own, such as <code>QRTZ_TRIGGER_TO_JOBS_FK</code> and <code>FK_QRTZ_TRIGGERS_1</code>. The store never names a constraint.</li>
<li>On the first four, a database the scripts created keeps the scripts' constraint names, such as
<code>FK_QRTZ_TRIGGERS_QRTZ_JOB_DETAILS</code> on SQL Server and <code>qrtz_triggers_pkey</code> on PostgreSQL, which differ from the
snapshot's. Harmless while Quartz's migrations only add.</li>
<li>SQL Server writes a default as <code>CAST(0 AS bit)</code> where the script writes <code>0</code>. Same value.</li>
<li>On SQLite, a migration of yours that changes a column of a Quartz table rebuilds the table, which drops
its triggers. End it with <code>CompleteQuartzSchema()</code>. Quartz's own migrations never rebuild a table.</li>
<li>Oracle's MySQL provider is the only one for EF Core 10. It writes a <code>bool</code> with <code>(1)</code> after its type, which is
why the model says <code>tinyint(1)</code>, and leaves an index column's direction out, which <code>CompleteQuartzSchema()</code>
puts back.</li>
<li>EF Core 11 targets <code>net11.0</code> only. The package is built against EF Core 10 and runs on 11.</li>
</ul>
<table>
<thead>
<tr>
<th>Oracle</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>Migrate()</code> takes no lock</td>
<td>The provider's migration lock does nothing, so nothing stops two nodes from migrating at once. Apply migrations from one process: a deployment step, <code>dotnet ef database update</code> or a migration bundle, not <code>Migrate()</code> in every node's startup</td>
</tr>
<tr>
<td>The schema</td>
<td>The tables go in the schema of the user the migration logs in as, and so does <code>__EFMigrationsHistory</code>; <code>Schema</code> is refused</td>
</tr>
<tr>
<td>A store whose <code>TablePrefix</code> names another owner, <code>OWNER.QRTZ_</code></td>
<td>Keep the model's <code>TablePrefix</code> as <code>QRTZ_</code>, and apply the migrations connected as that owner. Not through <code>ALTER SESSION SET CURRENT_SCHEMA</code>: the provider looks for its history table in the login user's <code>USER_TABLES</code></td>
</tr>
<tr>
<td>Flags</td>
<td><code>VARCHAR2(1)</code>, as in the script, so the provider's 23ai <code>BOOLEAN</code> is never used. Oracle 21c needs no <code>UseOracleSQLCompatibility</code> for these tables</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Firebird</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Names</td>
<td>31 bytes by default, Firebird 3's limit: a prefix of at most 6 bytes of UTF-8, 6 characters of ASCII</td>
</tr>
<tr>
<td>Names on Firebird 4 and 5</td>
<td>63 characters, counted here as 63 bytes of UTF-8, with <code>MaxIdentifierLength = 63</code>: a prefix of at most 38 bytes, 38 characters of ASCII. Only for a database Firebird 3 never opens: Firebird 3 refuses the migration and keeps nothing of it</td>
</tr>
<tr>
<td><code>migrations script --idempotent</code></td>
<td>Not supported by the provider. Script a range of migrations, <code>script &lt;from&gt; &lt;to&gt;</code>, or use a migration bundle</td>
</tr>
<tr>
<td>Index directions</td>
<td>One per index, so <code>IDX_QRTZ_T_NFT_ST</code> is the script's three columns without <code>PRIORITY DESC</code>; the provider refuses mixed directions</td>
</tr>
<tr>
<td>The schema</td>
<td>The tables go in the connection's database; <code>Schema</code> is refused</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>// IDX_QRTZ_REPORTING_FT_INST_JOB_REQ_RCVRY is 40 bytes, past Firebird 3's 31
modelBuilder.AddQuartzTables(Database.ProviderName, tables =&gt;
{
    tables.TablePrefix = "QRTZ_REPORTING_";
    // only for a database Firebird 3 never opens
    tables.MaxIdentifierLength = 63;
});</code></pre>
<h2 id="moving-off-appany">Moving off AppAny</h2>
<p><a href="https://github.com/appany/AppAny.Quartz.EntityFrameworkCore.Migrations">AppAny.Quartz.EntityFrameworkCore.Migrations</a>
brought EF Core migrations to Quartz.NET first; thanks to its authors for building and keeping it. This
package succeeds it on Quartz 4.9. An application on Quartz 3.x keeps AppAny.</p>
<p>The tables have the same names, so the move renames nothing, and it rebuilds no table. It is one migration.
AppAny never had Oracle or Firebird, so <code>MoveQuartzTablesFromAppAny</code> refuses them.</p>
<ol>
<li><p>Upgrade AppAny to 0.6.3 and migrate. Earlier versions have other indexes.</p>
</li>
<li><p>Replace AppAny's <code>modelBuilder.AddQuartz(q =&gt; q.UseSqlServer())</code> with <code>AddQuartzTables</code>, keeping AppAny's
prefix and schema. AppAny puts the tables in schema <code>quartz</code> on PostgreSQL and SQL Server:</p>
<pre data-lang="csharp"><code>modelBuilder.AddQuartzTables(Database.ProviderName, tables =&gt;
{
    tables.Schema = "quartz";      // PostgreSQL and SQL Server; unset: the model's default schema
    tables.TablePrefix = "QRTZ_";  // the default
});</code></pre>
</li>
<li><p>Remove the AppAny packages.</p>
</li>
<li><p>Run <code>dotnet ef migrations add MoveToQuartzEntityFrameworkCore</code>, replace the body of <code>Up</code>, and empty <code>Down</code>:</p>
<pre data-lang="csharp"><code>public partial class MoveToQuartzEntityFrameworkCore : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        // replaces everything dotnet ef wrote here; the options are AddQuartzTables's,
        // and Schema is for PostgreSQL and SQL Server only
        migrationBuilder.MoveQuartzTablesFromAppAny(tables =&gt; tables.Schema = "quartz");
    }

    // one-way: what dotnet ef wrote here would undo the repairs, and rebuild every table on SQLite
    protected override void Down(MigrationBuilder migrationBuilder)
    {
    }
}</code></pre>
<p>The move is one-way. The <code>Down</code> EF Core wrote reverses the whole difference: on SQL Server it makes
<code>STR_PROP_1</code> to <code>STR_PROP_3</code> <code>NOT NULL</code> again, which fails once a trigger has stored a <code>NULL</code> there, and
narrows <code>INSTANCE_NAME</code> back to 150; on SQLite it rebuilds every table. Emptied, a rollback leaves the moved
schema in place.</p>
</li>
<li><p>Run <code>dotnet ef database update</code> with the schedulers stopped.</p>
</li>
</ol>
<p>The snapshot then holds this package's model, and every later migration only adds.</p>
<table>
<thead>
<tr>
<th>What the move does</th>
<th>PostgreSQL</th>
<th>SQL Server</th>
<th>MySQL</th>
<th>SQLite</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Repairs</strong>: AppAny has it wrong</td>
<td>the 3 history indexes AppAny never created</td>
<td>the same; <code>STR_PROP_1</code> to <code>STR_PROP_3</code> nullable; <code>QRTZ_FIRED_TRIGGERS.INSTANCE_NAME</code> 150 to 200 wide</td>
<td>the same indexes; <code>IDX_QRTZ_T_NFT_ST</code> with <code>PRIORITY DESC</code></td>
<td>the same indexes; the delete triggers</td>
</tr>
<tr>
<td><strong>Converges</strong>: harmless, changed in place</td>
<td><code>QRTZ_TRIGGERS</code>' foreign key stops cascading</td>
<td>the same; <code>QRTZ_BLOB_TRIGGERS</code>' foreign key dropped; <code>IS_NONCONCURRENT</code> nullable</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><strong>Adds</strong>: 4.9's columns, all nullable, and index, which AppAny 0.6.3 never had</td>
<td><code>QRTZ_FIRED_TRIGGERS</code>: <code>OCCURRENCE_TIME bigint</code>, <code>RETRY_ATTEMPT integer</code>. <code>QRTZ_EXECUTION_HISTORY</code>: <code>DUE_TIME</code>, <code>START_DELAY</code>, <code>ORIGIN</code>, <code>EXCEPTION_TYPE</code>. <code>QRTZ_MISFIRE_HISTORY</code>: <code>IDX_QRTZ_MH_TRIG_TIME</code></td>
<td>the same; <code>RETRY_ATTEMPT int</code></td>
<td>the same</td>
<td>the same, as <code>BIGINT</code> and <code>INTEGER</code></td>
</tr>
<tr>
<td><strong>Leaves</strong>: harmless, a spelling of the same type, or not changeable in place</td>
<td><code>boolean</code> for <code>bool</code> on two columns</td>
<td><code>CRON_TRIGGERS.TIME_ZONE_ID</code> 120 wide; <code>REPEAT_COUNT</code>, <code>TIMES_TRIGGERED</code> <code>bigint</code>; <code>MISFIRE_INSTR</code> <code>smallint</code></td>
<td>33 spellings such as <code>bigint(19)</code>; <code>IS_NONCONCURRENT</code> <code>NOT NULL</code>; five cascading foreign keys</td>
<td>every column's spelling, such as <code>text</code>; <code>QRTZ_TRIGGERS</code>' cascading foreign key</td>
</tr>
<tr>
<td><strong>Costs</strong>: what the database does</td>
<td>builds 4 indexes; re-adding the foreign key reads <code>QRTZ_TRIGGERS</code> once</td>
<td>the same; the column changes are metadata only, but EF Core rebuilds <code>IDX_QRTZ_FT_INST_JOB_REQ_RCVRY</code> over <code>INSTANCE_NAME</code></td>
<td>builds 4 indexes; rebuilds <code>IDX_QRTZ_T_NFT_ST</code></td>
<td>builds 4 indexes; creates 4 triggers</td>
</tr>
</tbody></table>
<ul>
<li>On SQL Server, AppAny's <code>NOT NULL</code> string properties fail every calendar-interval and recurrence trigger,
which leave <code>STR_PROP_2</code> and <code>STR_PROP_3</code> empty: "Cannot insert the value NULL into column 'STR_PROP_2'".</li>
<li>What it leaves stays in the database as AppAny made it, for no difference the store sees. Changing it would
narrow a column; rewrite every row of <code>QRTZ_TRIGGERS</code> and rebuild its acquisition index (<code>MISFIRE_INSTR</code> on
SQL Server); rebuild <code>QRTZ_FIRED_TRIGGERS</code>, since MySQL makes a column nullable only by rebuilding the table;
copy a table to change a foreign key on MySQL; or rebuild every table on SQLite.</li>
<li>The move brings the schema to 4.9 and no further, so that a fresh database replaying your migrations later
gets the same result. What a later release added stays in the migration <code>dotnet ef</code> wrote: on Quartz 4.10, keep
its <code>AddColumn</code>s of <code>REQUESTED_BY</code>, <code>ITEMS</code>, <code>ITEM_COUNT</code> and <code>FAILED_ITEM_COUNT</code> on <code>QRTZ_EXECUTION_HISTORY</code>
after the move, or add the columns in a migration of their own. Without them, a store with
<code>UseExecutionHistory()</code> refuses to start.</li>
</ul>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/job-stores">Job stores</a>: the ADO.NET store and its schema</li>
<li><a href="#/database/schema-changes">Database Schema Changes</a>: every schema version and its migration</li>
<li><a href="#/quartz-4.x/packages/weasel">Weasel</a>: the same tables under Weasel, as Marten and Wolverine manage theirs</li>
</ul>
`
})
