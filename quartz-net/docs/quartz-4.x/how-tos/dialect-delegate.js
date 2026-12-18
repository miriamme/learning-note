// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/dialect-delegate", {
  ko: `<p>Quartz는 SQL Server, <code>PostgreSQL</code>, <code>MySQL</code>, Oracle, SQLite 및 Firebird를 위한 드라이버 위임을 발송합니다. 다른 데이터베이스 또는 다른 행동을 하는 공급자의 한 가지는 자체가 필요합니다.</p>
<blockquote>
<p><strong>TIP</strong> 시작은 <code>IDriverDelegate</code>을 구현하지 않습니다 : 제품에 아무것도하지 않으며 약 100 명의 회원이 거의 동일한 SQL입니다. Subclass <code>StdAdoDelegate</code>와 과도한 무엇 다릅니다. 여섯 개의 출하된 방언은 그들 사이에 10 개의 구분 된 회원을 배제합니다. Firebird 및 <code>PostgreSQL</code>는 각각 2 개의 필요.</p>
</blockquote>
<h2 id="the-seam">바다의</h2>
<p><code>StdAdoDelegate</code>는 <code>public</code>, unsealed, <code>public</code> 매개 변수가없는 생성자 :</p>
<pre data-lang="csharp"><code>public sealed class MyDatabaseDelegate : StdAdoDelegate
{
    // override only what differs
}</code></pre>
<p>이 10명의 회원은 방언 계약입니다. 다른 <code>protected virtual</code> 회원을 개인 실행 단계로 취급합니다.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>Override when</th>
</tr>
</thead>
<tbody><tr>
<td><code>protected virtual string? SchemaResourceName</code></td>
<td><code>ProvisionSchema()</code>을 원하셔서 테이블을 만들려면 — 참조하세요 <a href="#/quartz-4.x/how-tos/dialect-delegate#also-needed-a-dbmetadata-and-a-schema">↗ 또한 필요하다 : DbMetadata과 스키마</a></td>
</tr>
<tr>
<td><code>protected virtual SqlRowLimit GetRowLimit(int count)</code></td>
<td>데이터베이스는 줄을 제한할 수 있습니다. 문 반환</td>
</tr>
<tr>
<td><code>protected virtual string GetSelectNextTriggerToAcquireSql(TriggerAcquisitionSqlShape shape)</code></td>
<td>인수 성명은 연속 제한 (<code>MySQL</code>의 인덱스 힌트는 유일한 배송 케이스)보다 더 필요</td>
</tr>
<tr>
<td><code>protected virtual string GetSelectMisfiredTriggersToRecoverSql(int count)</code></td>
<td>같은, 불 검사; <code>count == -1</code>은 "한도 없음"을 의미합니다.</td>
</tr>
<tr>
<td><code>protected virtual string GetCountMisfiredTriggersInStateSql()</code></td>
<td>계산 양식이 다른 모양을 필요로합니다.</td>
</tr>
<tr>
<td><code>protected virtual string ApplyPaging(string sql, bool takeLimited)</code></td>
<td><code>OFFSET … FETCH NEXT …</code>이 이해되지 않습니다.</td>
</tr>
<tr>
<td><code>protected virtual void AddPagingParameters(DbCommand cmd, int skip, int take, bool takeLimited)</code></td>
<td>당신의 paging 절 이름은 다른 순서에 있는 2개의 모수를 지명합니다</td>
</tr>
<tr>
<td><code>public virtual void AddCommandParameter(DbCommand cmd, string paramName, object? paramValue, Enum? dataType = null, int? size = null)</code></td>
<td>공급자는 유형 또는 크기 명시적으로 놓아야 합니다</td>
</tr>
<tr>
<td><code>public virtual object GetDbBooleanValue(bool value)</code></td>
<td>불린 열 유형이 없다는 것</td>
</tr>
<tr>
<td><code>public virtual bool GetBooleanFromDbValue(object columnValue)</code></td>
<td>동일한 설명, 다시 읽기.</td>
</tr>
</tbody></table>
<h3 id="row-limiting">행 제한</h3>
<p>ANSI 행 제한이 없습니다. <code>StdAdoDelegate</code>은 아무도 적용되지 않습니다. 트리거 수집 및 불 검사 모두 <code>GetRowLimit</code>를 요청합니다.</p>
<pre data-lang="csharp"><code>// … LIMIT n (PostgreSQL, MySQL, SQLite) — or "ROWS" on Firebird
protected override SqlRowLimit GetRowLimit(int count)
    =&gt; SqlRowLimit.AtStatementEnd("LIMIT", count);

// SELECT TOP n …                              SqlRowLimit.InProjection("TOP", count)
// SELECT * FROM ( … ) WHERE rownum &lt;= n       SqlRowLimit.InEnclosingSelect("rownum", count)</code></pre>
<ul>
<li><code>SqlRowLimit</code> 이름은 3 개의 장소가 제한 될 수 있습니다. 문은 그것으로 내장되어 접합되지 않습니다.</li>
<li><code>count</code>은 항상 적어도 하나이다 : "모든 행"(<code>-1</code>) <code>SqlRowLimit.Unlimited</code>로 도착합니다.</li>
<li><code>TriggerAcquisitionSqlShape</code>은 문 텍스트 (열 제한 및 많은 작업 유형 배설 조건 <code>NOT IN</code> 필요)를 변경하는 것을 운반합니다. 그것은 또한 문의 캐시 키, 그래서 그것은 붓기 배설 카운트를 보유, 정확한 것.</li>
<li><code>MySQL</code>의 <code>FORCE INDEX</code>처럼 행 제한으로 표현할 수 없는 부분만 <code>GetSelectNextTriggerToAcquireSql(shape)</code>에서 재정의하세요. <code>base</code>를 호출하고 행 제한은 그대로 두세요.</li>
</ul>
<h3 id="paging">Paging</h3>
<p>기본값은 SQL Server 2012+, Oracle 12c+, <code>PostgreSQL</code> 및 Firebird 3+에 의해 이해되는 ANSI입니다.</p>
<pre data-lang="sql"><code> OFFSET @pageSkip ROWS FETCH NEXT @pageTake ROWS ONLY</code></pre>
<p><code>MySQL</code> 및 SQLite override <code>ApplyPaging</code> 및 <code>AddPagingParameters</code> : 그들의 항목은 다른 주문의 매개 변수를 이름, 및 문명 공급자는 문명 명령에 바인딩합니다. <code>AdoConstants.ParameterPageSkip</code> 및 <code>AdoConstants.ParameterPageTake</code>를 사용하여 SQL 및 bare에서 <code>@</code>로 접어 바인딩 할 때 접어 냅니다.</p>
<pre data-lang="csharp"><code>protected override string ApplyPaging(string sql, bool takeLimited)
    =&gt; takeLimited
        ? sql + " LIMIT @" + AdoConstants.ParameterPageTake + " OFFSET @" + AdoConstants.ParameterPageSkip
        : sql + " LIMIT -1 OFFSET @" + AdoConstants.ParameterPageSkip;

protected override void AddPagingParameters(DbCommand cmd, int skip, int take, bool takeLimited)
{
    if (takeLimited)
    {
        AddCommandParameter(cmd, AdoConstants.ParameterPageTake, take);
    }

    AddCommandParameter(cmd, AdoConstants.ParameterPageSkip, skip);
}</code></pre>
<ul>
<li><code>takeLimited</code>은 비행식 페이지 (<code>Take = int.MaxValue</code>)에 대한 <code>false</code>입니다. 오프셋 전용 양식 없이 <code>MySQL</code>은 <code>LIMIT</code>를 최대 <code>BIGINT UNSIGNED</code>, SQLite <code>LIMIT -1</code>의 사용합니다.</li>
<li>기본은 <code>take</code> 페이지 크기 플러스 하나; 여분 행은 <code>PagedResult&lt;T&gt;.HasMore</code>를 정확하게 만듭니다.</li>
</ul>
<h3 id="booleans">Booleans</h3>
<p>Oracle에는 boolean 열 유형이 없습니다. 따라서 delegate 맵은 두 가지 방법 모두 있습니다.</p>
<pre data-lang="csharp"><code>public override object GetDbBooleanValue(bool booleanValue) =&gt; booleanValue ? "1" : "0";

public override bool GetBooleanFromDbValue(object columnValue) =&gt; Convert.ToInt32(columnValue) == 1;</code></pre>
<p><code>IS_DURABLE</code>, <code>REQUESTS_RECOVERY</code> 및 <code>GetDbBooleanValue</code>를 통해 묶는 유사한 열; 2는 동의해야 합니다.</p>
<h3 id="parameters">매개변수</h3>
<p><code>AddCommandParameter</code>은 마지막 리조트입니다. SQL Server의 delegate는 booleans를 <code>1</code>/<code>0</code>로 변환하고, varbinary를 위해 <code>size = -1</code>를 설정하고, <code>size = 4000</code>에 문자열을 핀으로 설정하여 서버는 문자열 길이 당 쿼리 계획을 구축하지 않습니다.</p>
<h2 id="what-the-delegate-cannot-reach">delegate가 도달 할 수 없다는 것</h2>
<blockquote class="warn">
<p><code>StdAdoConstants</code> (SQL 텍스트)를 내부입니다. 스키마는 <code>AdoConstants</code>의 계약, 공개입니다.</p>
</blockquote>
<ul>
<li><code>StdAdoConstants.SqlSelectNextTriggerToAcquire</code>을 쓸 수 없습니다. <code>base.GetSelectNextTriggerToAcquireSql(shape)</code> (<code>MySQL</code>의 <code>.Replace("{0}TRIGGERS t", …)</code>가)를 변형하거나 전체 문장을 작성할 수 없습니다.</li>
<li>당신은 스키마를 명할 수 있습니다 : <code>AdoConstants.TableTriggers</code>, <code>AdoConstants.ColumnTriggerName</code>, <code>AdoConstants.StateWaiting</code> 및 나머지.</li>
<li><code>{0}</code>은 테이블 접대 홀더입니다. <code>protected string ReplaceTablePrefix(string query)</code>는 그것을 대용합니다.베이스의 문은 여전히 그것을 포함; 콜러 대용.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> "Customize one Statement"는 지원되지 않습니다. 6 SQL Hooks는 데이터베이스와 다를 것을 다룹니다. 다른 ~76 문은 <code>ReplaceTablePrefix(StdAdoConstants.X)</code> 통화를 줄입니다. <code>StdAdoDelegate</code>의 모든 <code>IDriverDelegate</code> 회원은 <code>UpdateTriggerStateFromOtherStateWithNextFireTime</code>를 포함한 <code>virtual</code>입니다. 잠금없는 취득 경로가 트리거를 주장하는 데 사용됩니다. <code>GetXxxSql()</code> 걸이는 더 적절하게 추가될 수 있습니다; 당신이 1개를 필요로 하는 경우에 요구하십시오.</p>
</blockquote>
<blockquote class="warn">
<p>주의 — 하위 클래스는 트리거 확보 단계에서도 재정의한 메서드를 유지합니다. 확보와 동시에 실행하는 경우 일괄 메서드로 조회, 선점, 쓰기를 수행하고 각 실행이 개별 행을 삽입할 수 있습니다. <code>StdAdoDelegate</code>는 Quartz가 제공하는 델리게이트에서만 <code>SupportsFireOnAcquire</code>에 <code>true</code>를 반환합니다. 하위 클래스의 기본값은 <code>false</code>입니다. 트랜잭션은 하나지만 기존처럼 트리거마다 <code>UpdateTriggerStateFromOtherStateWithNextFireTime</code>, <code>InsertFiredTrigger</code>, <code>SelectTriggerHeader</code>, <code>SelectJobDetail</code>, <code>ApplyTriggerFired</code>를 호출합니다. <code>ApplyTriggerFired</code> 재정의가 <code>TriggerFiredUpdate.FiredOnAcquire</code>를 처리하거나 기본 구현을 호출하며 다른 재정의에도 일괄 처리가 구현된 경우에만 <code>true</code>를 반환하세요. 하위 클래스의 처리 단위는 <code>DbBatch</code>로 전송되지 않습니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> A subclass의 노드는 idle 대기 후의 피드 트리거를 발견하고, 출하된 delegate를 통해 아무것도 인수하는 라운드는 하나의 더 많은 문들을 묻습니다. 이 노드의 핀 트리거는 다른 노드의 <code>BLOCKED</code>을 보유합니다. 노드는 <code>IdleWaitTime</code> 이후 초 이내에 다시 보입니다 ( 노드의 직렬 작업). 문은 하위 클래스를 통해 물어지지 않습니다. 다이얼은 허용되지 않을 수 있으므로 하위 클래스의 노드는 4.3이 되었음을 나타냅니다. 그것에 대한 후크가 없습니다. <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a> <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#a-serial-job-across-nodes">↗ 노드의 일련 작업</a></p>
</blockquote>
<blockquote class="warn">
<p>값 변환을 경고하는 것은 모든 솔기 <code>GetDbBooleanValue</code> / <code>GetBooleanFromDbValue</code>는 <code>virtual</code>입니다. <code>GetDbDateTimeValue</code>, <code>GetDateTimeFromDbValue</code>, <code>GetDbTimeSpanValue</code> 및 <code>GetTimeSpanFromDbValue</code>은 아닙니다 : UTC ticks 및 전체 밀리 초는 스키마 계약이며, 선호 노드 수명 SQL은 <code>LAST_CHECKIN_TIME</code> 및 <code>CHECKIN_INTERVAL</code>에서 arithmetic을 틱하게하므로 피드 트리거에 대한 침묵 장애가 발생합니다. <code>DATETIME</code>을 기본적으로 <code>IDriverDelegate</code>을 직접 저장해야 하는 데이터베이스와 SQL을 소유합니다.</p>
</blockquote>
<h2 id="initialization">주요 기능</h2>
<p><code>StdAdoDelegate.Initialize(DriverDelegateContext context)</code>은 <code>public virtual</code>입니다. 출하된 방언은 무시하지 않습니다. 여분 트리거 persistence delegates를 등록하거나 상황에 뭔가를 캡처하고 <code>base.Initialize(context)</code>을 먼저 호출합니다.</p>
<table>
<thead>
<tr>
<th><code>DriverDelegateContext</code> 회원</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>TablePrefix</code>, <code>SchedulerName</code>, <code>InstanceId</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>DbProvider</code>, <code>TypeLoader</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>ObjectSerializer</code></td>
<td>nullable</td>
</tr>
<tr>
<td><code>TriggerPersistenceDelegates</code></td>
<td>이 스케줄러에 등록 된 것들</td>
</tr>
<tr>
<td><code>TimeProvider</code></td>
<td>스케줄러의 시계</td>
</tr>
<tr>
<td><code>CommandTimeout</code></td>
<td><code>AdoJobStoreOptions.CommandTimeout</code>에서</td>
</tr>
</tbody></table>
<p>생성 된 <code>InstanceId</code>이 delegate를 구축 할 때 존재하지 않기 때문에 건설 후 도착합니다. 기본은 <code>protected string SchedulerName { get; }</code> (모든 문 범위)와 <code>protected IDbProvider DbProvider { get; }</code>를 노출하므로 사본이 필요하지 않습니다.</p>
<h2 id="registering-it">등록 방법</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseDriverDelegate&lt;MyDatabaseDelegate&gt;();
        s.UseGenericDatabase("MyProvider", connectionString);
    });
});</code></pre>
<blockquote class="warn">
<p>주문 문제 등록은 처음 화면 (<code>TryAdd</code>)입니다. <code>UseSqlServer</code>, <code>UsePostgres</code> 및 나머지는 <code>UseDriverDelegate&lt;…&gt;()</code> 내부로, 그래서 <code>UseDriverDelegate&lt;MyDatabaseDelegate&gt;()</code>는 데이터베이스 방법 전에 와서해야 합니다 또는 침묵적으로 무시됩니다.</p>
</blockquote>
<ul>
<li>delegate는 <code>ActivatorUtilities</code>로 제작되어, 구조체 의존성 작업(<code>ILogger&lt;MyDatabaseDelegate&gt;</code>, 컨테이너의 모든 것)을 구성합니다.</li>
<li><code>UseDriverDelegate(factory)</code>은 빌드를 delegate를 가져갑니다. 공장의 공급자는 이 스케줄러의 자신의 부속을 해결합니다; <code>Services</code>에 등록된 <code>IDriverDelegate</code>는 그것의 자신의 열쇠의 밑에 결의되는 지명한 스케줄러에 보이지 않을 것입니다. <code>UseSerializer</code>, <code>UseLockHandler</code>, <code>UseConnectionProvider</code> 및 <code>UseTriggerPersistenceDelegate</code>는 공장이 같은 방법을 가지고 있습니다.</li>
<li>레거시 <code>quartz.jobStore.driverDelegateType</code> 키는 여전히 코드에서 선택 될 때, 유형 이름에 의해 delegate를 선택.</li>
</ul>
<h2 id="also-needed-a-dbmetadata-and-a-schema">또한 필요하다 : <code>DbMetadata</code>과 스키마</h2>
<ol>
<li>delegate - 이 페이지.</li>
<li><strong>회사 등록</strong> <code>UseGenericDatabase(provider, connectionString, describeMetadata)</code>는 ADO.NET 공급자를 설명하는 <code>Func&lt;DbMetadata&gt;</code>를 채택합니다: 연결, 명령 및 모수 유형, 모수 접두사 및 <code>DbType</code> 철근. 공급자와 delegate는 독립적입니다; <code>Use…</code> 단축키는 둘 다 놓습니다.</li>
<li><strong>DDL.</strong> 가장 가까운 <code>database/tables/tables_&lt;dialect&gt;.sql</code> 복사하고 열 유형을 조정하십시오.</li>
</ol>
<p>DDL을 손으로 실행하면 기본 <code>SchemaProvisioning.Validate</code>을 만족시킵니다. <code>ProvisionSchema()</code>를 위해 테이블을 만듭니다.</p>
<ol>
<li>스크립트를 (<code>&lt;EmbeddedResource Include="MyDatabase.sql" /&gt;</code>) 에 넣으십시오.</li>
<li><code>SchemaResourceName</code>에서 <code>&lt;RootNamespace&gt;.&lt;folder path&gt;.&lt;file name&gt;</code>의 기본 리소스 이름을 반환합니다.</li>
<li>라인 읽음 <code>--;;</code> (반콜론은 저장성 몸 안에 있을지도 모릅니다)를 가진 분리된 문은, 테이블 접두사를 위한 <code>{0}</code>를 씁니다.</li>
</ol>
<pre data-lang="csharp"><code>// The schema script this delegate creates its tables from, embedded beside it with
// &lt;EmbeddedResource Include="MyDatabase.sql" /&gt; and named the way the compiler names one:
// &lt;RootNamespace&gt;.&lt;folder path&gt;.&lt;file name&gt;. Statements are separated by a line reading "--;;".
protected override string? SchemaResourceName =&gt; "MyCompany.Quartz.MyDatabase.sql";</code></pre>
<p>이름은 delegate 타입의 어셈블리에서 볼 수 있으며, 기본 체인을 올라가기 때문에 출하된 방언의 하위 클래스는 스크립트를 상속합니다. <code>ProvisionSchema()</code>은 이 회원을 naming 메시지로 실패합니다.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>작업 스토어 — ADO 저장소이 함께 넣어하는 방법 <a href="#/quartz-4.x/tutorial/job-stores">↗ 작업 저장소</a></li>
<li>자신의 작업 저장소 — 이 것의 위 층 <a href="#/quartz-4.x/how-tos/custom-job-store">↗ 작업 저장소 직접 만들기</a></li>
<li>사용자 정의 트리거 유형의 Persisting — 다른 delegate seam <a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">↗ 사용자 정의 트리거 저장하기</a></li>
</ul>
`,
  en: `<p>Quartz ships driver delegates for SQL Server, PostgreSQL, MySQL, Oracle, SQLite and Firebird. Another
database, or one of those behind a provider that behaves differently, needs its own.</p>
<blockquote>
<p><strong>TIP</strong>  Start here
<strong>Do not implement <code>IDriverDelegate</code></strong>: nothing in the product does, and most of its roughly hundred and ten
members are the same SQL everywhere. Subclass <code>StdAdoDelegate</code> and override what differs. The six shipped
dialects override <strong>ten distinct members between them</strong>; Firebird and PostgreSQL need two each.</p>
</blockquote>
<h2 id="the-seam">The seam</h2>
<p><code>StdAdoDelegate</code> is <code>public</code>, unsealed, with a public parameterless constructor:</p>
<pre data-lang="csharp"><code>public sealed class MyDatabaseDelegate : StdAdoDelegate
{
    // override only what differs
}</code></pre>
<p>These ten members are the dialect contract. Treat its other <code>protected virtual</code> members as private
implementation steps.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Override when</th>
</tr>
</thead>
<tbody><tr>
<td><code>protected virtual string? SchemaResourceName</code></td>
<td>you want <code>ProvisionSchema()</code> to create your tables — see <a href="#/quartz-4.x/how-tos/dialect-delegate#also-needed-a-dbmetadata-and-a-schema">Also needed</a></td>
</tr>
<tr>
<td><code>protected virtual SqlRowLimit GetRowLimit(int count)</code></td>
<td>your database can limit the rows a statement returns</td>
</tr>
<tr>
<td><code>protected virtual string GetSelectNextTriggerToAcquireSql(TriggerAcquisitionSqlShape shape)</code></td>
<td>the acquisition statement needs more than a row limit (MySQL's index hint is the only shipped case)</td>
</tr>
<tr>
<td><code>protected virtual string GetSelectMisfiredTriggersToRecoverSql(int count)</code></td>
<td>the same, for the misfire scan; <code>count == -1</code> means "no limit"</td>
</tr>
<tr>
<td><code>protected virtual string GetCountMisfiredTriggersInStateSql()</code></td>
<td>the counting form needs a different shape</td>
</tr>
<tr>
<td><code>protected virtual string ApplyPaging(string sql, bool takeLimited)</code></td>
<td><code>OFFSET … FETCH NEXT …</code> is not understood</td>
</tr>
<tr>
<td><code>protected virtual void AddPagingParameters(DbCommand cmd, int skip, int take, bool takeLimited)</code></td>
<td>your paging clause names the two parameters in a different order</td>
</tr>
<tr>
<td><code>public virtual void AddCommandParameter(DbCommand cmd, string paramName, object? paramValue, Enum? dataType = null, int? size = null)</code></td>
<td>the provider needs types or sizes set explicitly</td>
</tr>
<tr>
<td><code>public virtual object GetDbBooleanValue(bool value)</code></td>
<td>there is no boolean column type</td>
</tr>
<tr>
<td><code>public virtual bool GetBooleanFromDbValue(object columnValue)</code></td>
<td>the same, reading back</td>
</tr>
</tbody></table>
<h3 id="row-limiting">Row limiting</h3>
<p>There is no ANSI row limit, so <code>StdAdoDelegate</code> applies none. Trigger acquisition and the misfire scan both
ask <code>GetRowLimit</code>:</p>
<pre data-lang="csharp"><code>// … LIMIT n (PostgreSQL, MySQL, SQLite) — or "ROWS" on Firebird
protected override SqlRowLimit GetRowLimit(int count)
    =&gt; SqlRowLimit.AtStatementEnd("LIMIT", count);

// SELECT TOP n …                              SqlRowLimit.InProjection("TOP", count)
// SELECT * FROM ( … ) WHERE rownum &lt;= n       SqlRowLimit.InEnclosingSelect("rownum", count)</code></pre>
<ul>
<li><code>SqlRowLimit</code> names the three places a limit can go; the statement is built with it, not spliced.</li>
<li><code>count</code> is always at least one: "every row" (<code>-1</code>) arrives as <code>SqlRowLimit.Unlimited</code>.</li>
<li><code>TriggerAcquisitionSqlShape</code> carries what changes the statement text (the row limit, and how many
job-type exclusion terms <code>NOT IN</code> needs). It is also the statement's cache key, so it holds a bucketed
exclusion count, not the exact one.</li>
<li>Override <code>GetSelectNextTriggerToAcquireSql(shape)</code> only for what a row limit cannot express, as MySQL does
for <code>FORCE INDEX</code>, still calling <code>base</code> and leaving the limit alone.</li>
</ul>
<h3 id="paging">Paging</h3>
<p>The default is ANSI, understood by SQL Server 2012+, Oracle 12c+, PostgreSQL and Firebird 3+:</p>
<pre data-lang="sql"><code> OFFSET @pageSkip ROWS FETCH NEXT @pageTake ROWS ONLY</code></pre>
<p>MySQL and SQLite override <code>ApplyPaging</code> and <code>AddPagingParameters</code>: their clause names the parameters in the
other order, and positional providers bind in statement order. Use <code>AdoConstants.ParameterPageSkip</code> and
<code>AdoConstants.ParameterPageTake</code>, prefixed with <code>@</code> in SQL and bare when binding:</p>
<pre data-lang="csharp"><code>protected override string ApplyPaging(string sql, bool takeLimited)
    =&gt; takeLimited
        ? sql + " LIMIT @" + AdoConstants.ParameterPageTake + " OFFSET @" + AdoConstants.ParameterPageSkip
        : sql + " LIMIT -1 OFFSET @" + AdoConstants.ParameterPageSkip;

protected override void AddPagingParameters(DbCommand cmd, int skip, int take, bool takeLimited)
{
    if (takeLimited)
    {
        AddCommandParameter(cmd, AdoConstants.ParameterPageTake, take);
    }

    AddCommandParameter(cmd, AdoConstants.ParameterPageSkip, skip);
}</code></pre>
<ul>
<li><code>takeLimited</code> is <code>false</code> for an unbounded page (<code>Take = int.MaxValue</code>). Without an offset-only form, MySQL
uses a <code>LIMIT</code> of the largest <code>BIGINT UNSIGNED</code>, SQLite <code>LIMIT -1</code>.</li>
<li>The base passes <code>take</code> as <strong>the page size plus one</strong>; the extra row makes <code>PagedResult&lt;T&gt;.HasMore</code> exact.</li>
</ul>
<h3 id="booleans">Booleans</h3>
<p>Oracle has no boolean column type, so its delegate maps both ways:</p>
<pre data-lang="csharp"><code>public override object GetDbBooleanValue(bool booleanValue) =&gt; booleanValue ? "1" : "0";

public override bool GetBooleanFromDbValue(object columnValue) =&gt; Convert.ToInt32(columnValue) == 1;</code></pre>
<p><code>IS_DURABLE</code>, <code>REQUESTS_RECOVERY</code> and similar columns bind through <code>GetDbBooleanValue</code>; the two must agree.</p>
<h3 id="parameters">Parameters</h3>
<p><code>AddCommandParameter</code> is the last resort. SQL Server's delegate converts booleans to <code>1</code>/<code>0</code>, sets
<code>size = -1</code> for varbinary, and pins strings to <code>size = 4000</code> so the server does not build a query plan per
string length.</p>
<h2 id="what-the-delegate-cannot-reach">What the delegate cannot reach</h2>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>StdAdoConstants</code> (the SQL text) is <strong>internal</strong>. The schema is the contract, public in <code>AdoConstants</code>.</p>
</blockquote>
<ul>
<li>You cannot write <code>StdAdoConstants.SqlSelectNextTriggerToAcquire</code>. Transform
<code>base.GetSelectNextTriggerToAcquireSql(shape)</code> (as MySQL's <code>.Replace("{0}TRIGGERS t", …)</code> does), or write
the statement whole.</li>
<li>You can name the schema: <code>AdoConstants.TableTriggers</code>, <code>AdoConstants.ColumnTriggerName</code>,
<code>AdoConstants.StateWaiting</code> and the rest.</li>
<li><code>{0}</code> is the table-prefix placeholder; <code>protected string ReplaceTablePrefix(string query)</code> substitutes
it. Statements from the base still contain it; the caller substitutes.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
"Customize one statement" is not supported. The six SQL hooks cover what differs between databases; the
other ~76 statements are inlined <code>ReplaceTablePrefix(StdAdoConstants.X)</code> calls. Override the method that
issues the statement instead: every <code>IDriverDelegate</code> member on <code>StdAdoDelegate</code> is <code>virtual</code>, including
<code>UpdateTriggerStateFromOtherStateWithNextFireTime</code>, which the lock-free acquisition path uses to claim a
trigger. More <code>GetXxxSql()</code> hooks can be added compatibly; ask if you need one.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>  A subclass keeps its overrides in an acquisition round
A round that fires what is due as it acquires it can read, claim and write through round members that stand
in for the single-trigger ones, and each fire then inserts its fired-trigger row. <code>StdAdoDelegate</code> answers
<code>SupportsFireOnAcquire</code> <code>true</code> only for the delegates Quartz ships. A subclass answers <code>false</code>: its round is
still one transaction, but it calls <code>UpdateTriggerStateFromOtherStateWithNextFireTime</code>, <code>InsertFiredTrigger</code>,
<code>SelectTriggerHeader</code>, <code>SelectJobDetail</code> and <code>ApplyTriggerFired</code> for each trigger, as acquiring and then
firing did. Answer <code>true</code> for the shipped shape once an <code>ApplyTriggerFired</code> override handles
<code>TriggerFiredUpdate.FiredOnAcquire</code> or calls the base, and your other overrides have round counterparts. A
subclass's round is never sent as a <code>DbBatch</code>.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong>  A subclass's node finds a held pinned trigger after its idle wait
On a cluster, a round that acquires nothing through a shipped delegate asks one more statement: which of
this node's <a href="#/quartz-4.x/tutorial/node-affinity">pinned</a> triggers a run on another node holds <code>BLOCKED</code>. The node
then looks again within seconds rather than after <code>IdleWaitTime</code>
(<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#a-serial-job-across-nodes">A serial job across nodes</a>). The
statement is not asked through a subclass, whose dialect may not accept it, so a subclass's node behaves as
4.3 did. There is no hook for it.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>  The value conversions are not all seams
<code>GetDbBooleanValue</code> / <code>GetBooleanFromDbValue</code> are <code>virtual</code>. <code>GetDbDateTimeValue</code>, <code>GetDateTimeFromDbValue</code>,
<code>GetDbTimeSpanValue</code> and <code>GetTimeSpanFromDbValue</code> are not: UTC ticks and whole milliseconds are schema
contract, and the preferred-node liveness SQL does tick arithmetic on <code>LAST_CHECKIN_TIME</code> and
<code>CHECKIN_INTERVAL</code>, so changing them would silently break failover for pinned triggers. A database that must
store <code>DATETIME</code> natively implements <code>IDriverDelegate</code> directly and owns its SQL.</p>
</blockquote>
<h2 id="initialization">Initialization</h2>
<p><code>StdAdoDelegate.Initialize(DriverDelegateContext context)</code> is <code>public virtual</code>; no shipped dialect overrides
it. Override it only to register extra trigger persistence delegates or capture something from the context,
and call <code>base.Initialize(context)</code> first.</p>
<table>
<thead>
<tr>
<th><code>DriverDelegateContext</code> member</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>TablePrefix</code>, <code>SchedulerName</code>, <code>InstanceId</code></td>
<td>required</td>
</tr>
<tr>
<td><code>DbProvider</code>, <code>TypeLoader</code></td>
<td>required</td>
</tr>
<tr>
<td><code>ObjectSerializer</code></td>
<td>nullable</td>
</tr>
<tr>
<td><code>TriggerPersistenceDelegates</code></td>
<td>the ones registered for this scheduler</td>
</tr>
<tr>
<td><code>TimeProvider</code></td>
<td>the scheduler's clock</td>
</tr>
<tr>
<td><code>CommandTimeout</code></td>
<td>from <code>AdoJobStoreOptions.CommandTimeout</code></td>
</tr>
</tbody></table>
<p>It arrives after construction because a generated <code>InstanceId</code> does not exist when the container builds the
delegate. The base exposes <code>protected string SchedulerName { get; }</code> (which scopes nearly every statement)
and <code>protected IDbProvider DbProvider { get; }</code>, so you need no copies.</p>
<h2 id="registering-it">Registering it</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseDriverDelegate&lt;MyDatabaseDelegate&gt;();
        s.UseGenericDatabase("MyProvider", connectionString);
    });
});</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Order matters
Registration is <strong>first-wins</strong> (<code>TryAdd</code>). <code>UseSqlServer</code>, <code>UsePostgres</code> and the rest call
<code>UseDriverDelegate&lt;…&gt;()</code> internally, so <code>UseDriverDelegate&lt;MyDatabaseDelegate&gt;()</code> must come <strong>before</strong> the
database method or it is silently ignored.</p>
</blockquote>
<ul>
<li>The delegate is built with <code>ActivatorUtilities</code>, so <strong>constructor dependencies work</strong> (an
<code>ILogger&lt;MyDatabaseDelegate&gt;</code>, anything in the container).</li>
<li><code>UseDriverDelegate(factory)</code> takes a delegate you build. The factory's provider resolves this scheduler's
own parts; an <code>IDriverDelegate</code> registered on <code>Services</code> would be invisible to a named scheduler, which
resolves under its own key. <code>UseSerializer</code>, <code>UseLockHandler</code>, <code>UseConnectionProvider</code> and
<code>UseTriggerPersistenceDelegate</code> take factories the same way.</li>
<li>The legacy <code>quartz.jobStore.driverDelegateType</code> key still selects a delegate by type name, even when the
store is selected in code.</li>
</ul>
<h2 id="also-needed-a-dbmetadata-and-a-schema">Also needed: a DbMetadata and a schema</h2>
<ol>
<li><strong>The delegate</strong> — this page.</li>
<li><strong>A provider registration.</strong> <code>UseGenericDatabase(provider, connectionString, describeMetadata)</code> takes a
<code>Func&lt;DbMetadata&gt;</code> describing the ADO.NET provider: connection, command and parameter types, parameter
prefix, and <code>DbType</code> spelling. Provider and delegate are independent; the <code>Use…</code> shortcuts set both.</li>
<li><strong>DDL.</strong> Copy the closest <code>database/tables/tables_&lt;dialect&gt;.sql</code> and adjust the column types.</li>
</ol>
<p>Running the DDL by hand satisfies the default <code>SchemaProvisioning.Validate</code>. For <code>ProvisionSchema()</code> to
create the tables:</p>
<ol>
<li>Embed the script (<code>&lt;EmbeddedResource Include="MyDatabase.sql" /&gt;</code>).</li>
<li>Return its manifest resource name, <code>&lt;RootNamespace&gt;.&lt;folder path&gt;.&lt;file name&gt;</code>, from <code>SchemaResourceName</code>.</li>
<li>Separate statements with a line reading <code>--;;</code> (a semicolon may be inside a stored-procedure body), and
write <code>{0}</code> for the table prefix.</li>
</ol>
<pre data-lang="csharp"><code>// The schema script this delegate creates its tables from, embedded beside it with
// &lt;EmbeddedResource Include="MyDatabase.sql" /&gt; and named the way the compiler names one:
// &lt;RootNamespace&gt;.&lt;folder path&gt;.&lt;file name&gt;. Statements are separated by a line reading "--;;".
protected override string? SchemaResourceName =&gt; "MyCompany.Quartz.MyDatabase.sql";</code></pre>
<p>The name is looked up in the delegate type's assembly, then up its base chain, so a subclass of a shipped
dialect inherits its script. Unset, <code>ProvisionSchema()</code> fails with a message naming this member.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/tutorial/job-stores">Job Stores</a> — how the ADO store is put together</li>
<li><a href="#/quartz-4.x/how-tos/custom-job-store">A Job Store of Your Own</a> — the layer above this one</li>
<li><a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">Persisting a Custom Trigger Type</a> — the other delegate seam</li>
</ul>
`
})
