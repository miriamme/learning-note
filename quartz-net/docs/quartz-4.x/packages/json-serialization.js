// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/json-serialization", {
  ko: `<blockquote>
<p><strong>TIP</strong> JSON은 작업 저장소 데이터에 대한 권장 형식입니다. 또한 <code>StoreJobDataAsStrings</code>을 고려하여 작업 데이터를 문자열로 제한하고 serializer에서 유지하십시오.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> System.Text.Json serialization는 Quartz 패키지로 구축되며 기본입니다. Serialization (System.Text.JSON)를 참조하십시오. <a href="#/quartz-4.x/packages/system-text-json">↗ 직렬화(System.Text.Json)</a></p>
</blockquote>
<h2 id="json-net">JSON.NET</h2>
<p><a href="https://www.nuget.org/packages/Quartz.Serialization.Newtonsoft">Quartz.Serialization.Newtonsoft</a>는 <a href="https://www.newtonsoft.com/json">Json.NET</a>과 작업 저장소 데이터를 직렬화합니다.</p>
<h3 id="installation">설치</h3>
<pre data-lang="shell"><code>dotnet add package Quartz.Serialization.Newtonsoft</code></pre>
<h3 id="configuring">설정 방법</h3>
<p><strong>저장소 구성</strong></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);

    // it's generally recommended to stick with
    // string property keys and values when serializing
    store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);

    store.UseNewtonsoftJsonSerializer();
}));</code></pre>
<p>호스트 없이 <code>QuartzSchedulerBuilder.Create(q =&gt; …)</code> 내부의 동일한 호출을 넣으십시오:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder
    .Create(q =&gt; q.UsePersistentStore(store =&gt;
    {
        store.UseGenericDatabase("MyProvider", "my connection string");
        store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);
        store.UseNewtonsoftJsonSerializer();
    }))
    .Build();</code></pre>
<p><code>Build()</code>는 컨테이너를 내장한 <code>StandaloneSchedulerFactory</code>를 반환합니다. (<code>await using</code>, 위)를 처리하면 스케줄러를 닫습니다.</p>
<p><strong>Classic 속성 기반 구성</strong></p>
<p>3.x 플랫 키는 여전히 같은 의미와 함께 작동합니다.</p>
<pre data-lang="csharp"><code>NameValueCollection properties = new()
{
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
    ["quartz.serializer.type"] = "newtonsoft"
};

await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<p><code>UseGenericDatabase</code>을 데이터베이스 Quartz에 만 사용하면 특정 지원이 없습니다. 그렇지 않으면 <code>UseSqlServer</code>, <code>UsePostgres</code> 및 나머지를 사용하십시오. Quartz가 ADO.NET 드라이버에 대한 설명이 없다면, 동일한 통화에 설명하십시오. 구성 참조를 참조하십시오. <a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">↗ 드라이버 Quartz을 설명하는 것은 몰랐다</a></p>
<h3 id="what-a-job-data-map-may-hold">작업 데이터 맵이 붙을 수 있는 설명입니다</h3>
<p>작업 데이터 값은 <code>JobDataMap</code> 유형 중 하나가 액세스 할 수 있거나 <code>Dictionary&lt;string, string&gt;</code>를해야 합니다.</p>
<ul>
<li><code>string</code>, <code>bool</code>, <code>char</code>, 숫자 유형</li>
<li><code>DateTime</code>, <code>DateTimeOffset</code>, <code>TimeSpan</code>, <code>Guid</code>, <code>DateOnly</code>, <code>TimeOnly</code>를 설명합니다;.</li>
<li>an enum.</li>
</ul>
<p>다른 사람은 작업이나 트리거가 저장 될 때 거부됩니다, <code>Quartz.JsonSerializationException</code> 엔딩 항목과 유형. 그것은 다음 실행에로드 실패하는 blob로 작성되지 않습니다.</p>
<ul>
<li>System.Text.Json serializer는 동일한 선언에서 동일한 세트를 받아 들일 수 있으므로 독자는 다른 것을 썼는 것을 읽을 수 있습니다.</li>
<li>A <code>Dictionary&lt;string, string&gt;</code>은 일반 JSON 객체로 작성됩니다. 이 serializer는 맵의 유형 이름을 기록하는 데 사용됩니다.</li>
<li>문자열 맵 항목은 <code>$type</code>이라고 할 수 없습니다. Json.NET은 값의 유형을 작성하므로 독자는 메타 데이터로 치료합니다. 이러한 항목이있는지도는 거부됩니다.</li>
</ul>
<p>자신의 유형을 저장하려면 선언하십시오. Json.NET이 다시 구축 할 수 있다는 것을 보증하고 값이 데이터베이스에 있기 때문에 오랫동안 읽을 수 있어야합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseNewtonsoftJsonSerializer(json =&gt;
    {
        // Without this, a ReportOptions in a JobDataMap is refused when the job is stored.
        json.AddJobDataValueType&lt;ReportOptions&gt;();
    });
}));</code></pre>
<p><code>JobKey</code> 또는 <code>TriggerKey</code> 작업 데이터 값은 동일한 선언을 필요로합니다. <code>TimeZoneInfo</code> 및 배열 된 <code>JobDataMap</code>는 Json.NET이 다시 읽을 수 없기 때문에 선언 할 수 없습니다.</p>
<ul>
<li>영역 대신 영역 <code>Id</code>을 저장합니다.</li>
<li>작업에 배열 된 구조를 직렬화하고 문자열로 결과를 저장합니다.</li>
</ul>
<p>값을 직렬화의 변화를 살아야 할 때 문자열을 사용하십시오. 선언 된 유형은 직렬화기로만 읽습니다.</p>
<h3 id="migrating-from-binary-serialization">바이너리 직렬화에서 마이그레이션</h3>
<p>Quartz 4 더 이상 <code>BinaryObjectSerializer</code>을 배. <code>BinaryFormatter</code>는 현대 .NET에서 제거하고 .NET 9 이상에 던져, 그래서 데이터베이스에 바이너리 데이터는 JSON에 마이그레이션해야 합니다.</p>
<p>Quartz 3.x에서 여전히 Migrate는 <code>BinaryObjectSerializer</code>을 가지고 있으며 Quartz 3.x 버전의 이 페이지에는 준비된 하이브리드 serializer가 있습니다. 시스템의 마이그레이션을 점차적으로 실행하거나, 로드하고 모든 직렬 자산을 작성하는 작은 프로그램을 작성합니다.</p>
<h4 id="which-blobs-rewrite-themselves-and-which-never-do">어떤 blobs가 스스로를 읽고, 결코 하지 않는다</h4>
<p>점차적인 마이그레이션은 자신의 끝에 완료되지 않습니다 : 4 개의 blob 열 중 하나를 재작용을 안정적으로 재작용합니다. 3.x 및 4.x와 같은 :</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>실행에 의해 추천?</th>
</tr>
</thead>
<tbody><tr>
<td><code>QRTZ_BLOB_TRIGGERS.BLOB_DATA</code></td>
<td><strong>예</strong>, 모든 글에 트리거, 포함 된 실행</td>
</tr>
<tr>
<td><code>QRTZ_TRIGGERS.JOB_DATA</code></td>
<td>맵이 변경된 경우에만 설명합니다 (<code>JobDataMap.Dirty</code>).</td>
</tr>
<tr>
<td><code>QRTZ_JOB_DETAILS.JOB_DATA</code></td>
<td>작업이 다시 저장되면 <code>[PersistJobDataAfterExecution]</code> 및 수정 된지도로 실행</td>
</tr>
<tr>
<td><code>QRTZ_CALENDARS.CALENDAR</code></td>
<td>절대 설명합니다. <code>AddCalendar</code> 만 작성합니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>JobDataMap.Dirty</code>가 거짓을 때 트리거 <code>UPDATE</code> 미츠 <code>JOB_DATA</code>, 그래서 데이터가 그것을 자극하지 않고 영원히 실행을 만지지하는 트리거.</li>
<li>한 번 배포에 추가 된 캘린더는 결코 rewritten.</li>
<li>일시적으로는 멸균된 트리거에 속하는 것, 또는 그 다음 실행가 몇 달 동안, 그것은 재시작 또는 실행까지 불이 켜지지 않습니다.</li>
</ul>
<p>로드하고 쓰기 하는 프로그램만 모든 자산은 작업을 완료. <code>SchedulerConstants.ForceJobDataMapDirty</code> 키를 설정하여 로드 맵 카운트를 수정, 그래서 다시 저장소 그것을 작성.</p>
<p><code>BLOB_TRIGGERS.BLOB_DATA</code>은 스케줄러가 실행되는 것과 같이 묶습니다. 그러나 여전히 3.x에 마이그레이션되어야 합니다. 4.x는 모든 (<a href="#/quartz-4.x/packages/json-serialization#blob-triggers-cannot-be-migrated-from-4-x">아래</a>)에 읽을 수 없습니다.</p>
<h4 id="finding-what-is-left">왼쪽을 찾아</h4>
<p><code>BinaryFormatter</code> 페이로드는 <code>0x00 0x01 0x00 0x00 0x00</code>를 시작합니다. JSON은 <code>{</code> (<code>0x7B</code>)을 시작합니다. 첫 번째 바이트는 그 부분을 알려줍니다. 다이얼 당 여전히 바이너리를 계산하십시오.</p>
<p><strong>SQL Server</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE SUBSTRING(CALENDAR,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE SUBSTRING(BLOB_DATA, 1, 1) = 0x00;</code></pre>
<p><strong>PostgreSQL</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE GET_BYTE(JOB_DATA,  0) = 0
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE GET_BYTE(JOB_DATA,  0) = 0
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE GET_BYTE(CALENDAR,  0) = 0
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE GET_BYTE(BLOB_DATA, 0) = 0;</code></pre>
<p><strong>MySQL</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE SUBSTRING(CALENDAR,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE SUBSTRING(BLOB_DATA, 1, 1) = 0x00;</code></pre>
<p><strong>Oracle</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE DBMS_LOB.SUBSTR(JOB_DATA,  1, 1) = HEXTORAW('00')
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE DBMS_LOB.SUBSTR(JOB_DATA,  1, 1) = HEXTORAW('00')
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE DBMS_LOB.SUBSTR(CALENDAR,  1, 1) = HEXTORAW('00')
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE DBMS_LOB.SUBSTR(BLOB_DATA, 1, 1) = HEXTORAW('00');</code></pre>
<p><strong>SQLite</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE HEX(SUBSTR(JOB_DATA,  1, 1)) = '00'
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE HEX(SUBSTR(JOB_DATA,  1, 1)) = '00'
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE HEX(SUBSTR(CALENDAR,  1, 1)) = '00'
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE HEX(SUBSTR(BLOB_DATA, 1, 1)) = '00';</code></pre>
<p><strong>Firebird</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE CAST(SUBSTRING(JOB_DATA  FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00'
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE CAST(SUBSTRING(JOB_DATA  FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00'
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE CAST(SUBSTRING(CALENDAR  FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00'
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE CAST(SUBSTRING(BLOB_DATA FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00';</code></pre>
<ul>
<li>테이블 접두사로 <code>QRTZ_</code>을 교체하십시오.</li>
<li>null 란은 바이너리 또는 JSON이 아니며 계산되지 않습니다.</li>
<li>Zero 어디에: 마이그레이션 완료. 그렇지 않으면 결과가 테이블을 다시 작성; 연습에서 <code>QRTZ_CALENDARS</code>입니다.</li>
</ul>
<p>Quartz 4에 유산 바이너리 데이터를 .NET 9 이상으로 읽으려면 Microsoft의 지원되지 않은 호환성 패키지가있는 <code>BinaryFormatter</code>을 다시 활성화하십시오. <code>BinaryFormatter</code>의 유형 정체성을 유지하므로 애플리케이션 프로젝트 참조 만; Quartz는하지 않습니다. <a href="https://learn.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-migration-guide/compatibility-package">↗ compatibility package</a></p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;EnableUnsafeBinaryFormatterSerialization&gt;true&lt;/EnableUnsafeBinaryFormatterSerialization&gt;
&lt;/PropertyGroup&gt;
&lt;ItemGroup&gt;
  &lt;!-- match the package's major version to your application's target framework --&gt;
  &lt;PackageReference Include="System.Runtime.Serialization.Formatters" Version="10.0.0" /&gt;
&lt;/ItemGroup&gt;</code></pre>
<ul>
<li>패키지는 작업하지만 여전히 안전 <code>BinaryFormatter</code>을 복원합니다. Microsoft의 지도를 먼저 읽고 마이그레이션이 완료되면 패키지를 제거하십시오.</li>
<li>Quartz 유형의 blob는 포함 할 수 있습니다 (작업 데이터 맵, 그에 저장 된 키, 달력, 트리거 클래스) <code>[Serializable]</code> / <code>ISerializable</code> 지원 유지, 그래서 하이브리드 일련제 아래의 읽는 바이너리 페이로드 및 JSON을 작성. 다른 유형은 4.0의 속성을 잃었다; 마이그레이션 가이드를 참조하십시오. <a href="#/quartz-4.x/migration-guide#serializable-survives-only-where-a-database-blob-needs-it">↗ [Serializable]는 데이터베이스 blob가 그것을 필요로하는 유일한 생존</a></li>
<li>blob의 작업 데이터가 키 또는 애플리케이션 클래스를 보유하면 migrator의 내부 serializer의 레지스트리에 <code>AddJobDataValueType&lt;T&gt;()</code>을 입력합니다. 그렇지 않으면 값은 바이너리 페이로드에서 읽고, 위의 규칙에 의해 쓰기에 거부. <a href="#/quartz-4.x/packages/json-serialization#what-a-job-data-map-may-hold">↗ 작업 데이터 맵이 붙을 수 있는 설명입니다</a></li>
</ul>
<h4 id="blob-triggers-cannot-be-migrated-from-4-x">Blob 트리거가 4.x에서 마이그레이션 할 수 없습니다</h4>
<p>3.x에 여전히 바이너리 <code>BLOB_TRIGGERS.BLOB_DATA</code>을 마이그레이션. 전체 트리거 개체를 보유 하 고 <code>BinaryFormatter</code>는 기본 클래스의 이름 아래 개인 기본 클래스 필드를 기록 합니다. 4.0 클래스 이름을 변경 (<code>AbstractTrigger</code>는 <code>TriggerBase</code>) 및 확장 된 필드. 4.x에서 하이브리드 일련화기는 작업 데이터 맵, 키 및 달력 페이로드 만 취급합니다.</p>
<p><strong>example Hybrid serializer</strong></p>
<pre data-lang="csharp"><code>using System.Runtime.Serialization.Formatters.Binary;

using Newtonsoft.Json;

using Quartz.Impl;
using Quartz.Extensibility;

namespace Quartz;

public sealed class MigratorSerializer : IObjectSerializer
{
    // you might need custom configuration, see sections about customizing in documentation
    private readonly NewtonsoftJsonObjectSerializer jsonSerializer = new();

    public T Deserialize&lt;T&gt;(byte[] data) where T : class
    {
        try
        {
            // Attempt to deserialize data as JSON
            return jsonSerializer.Deserialize&lt;T&gt;(data)!;
        }
        catch (JsonReaderException)
        {
            // The data was not JSON, so fall back to the legacy binary format. This branch needs
            // the System.Runtime.Serialization.Formatters compatibility package and
            // EnableUnsafeBinaryFormatterSerialization to be set in the application project.
            using var stream = new MemoryStream(data);
#pragma warning disable SYSLIB0011
            var binaryData = (T) new BinaryFormatter().Deserialize(stream);
#pragma warning restore SYSLIB0011
            if (binaryData is JobDataMap jobDataMap)
            {
                // make sure we mark the map as dirty so it will be serialized as JSON next time
                jobDataMap[SchedulerConstants.ForceJobDataMapDirty] = "true";
            }
            return binaryData;
        }
    }

    public byte[] Serialize&lt;T&gt;(T obj) where T : class =&gt; jsonSerializer.Serialize(obj);
}</code></pre>
<h3 id="customizing-json-net">JSON.NET을 사용자 정의하는 것</h3>
<p>일련화 및 과다 <code>CreateSerializerSettings</code>를 상수하십시오:</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : NewtonsoftJsonObjectSerializer
{
    protected override JsonSerializerSettings CreateSerializerSettings()
    {
        var settings = base.CreateSerializerSettings();
        settings.Converters.Add(new MyCustomConverter());
        return settings;
    }
}</code></pre>
<p><strong>설명하고 그 다음 사용하도록 구성합니다.</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();</code></pre>
<p>또는, 플랫 속성 키로 :</p>
<pre data-lang="text"><code>quartz.serializer.type = MyProject.CustomJsonSerializer, MyProject</code></pre>
<h3 id="customizing-calendar-serialization">Customizing 달력 serialization</h3>
<p>맞춤 캘린더는 <code>ICalendarSerializer</code>을 필요로 합니다. 기본 클래스 <code>CalendarSerializer</code>는 강력하게 입력된 것을 제공합니다.</p>
<p><strong>사용자 정의 캘린더 및 serializer</strong></p>
<pre data-lang="csharp"><code>[Serializable]
class CustomCalendar : BaseCalendar
{
    public CustomCalendar()
    {
    }

    // binary serialization support
    protected CustomCalendar(SerializationInfo info, StreamingContext context) : base(info, context)
    {
        SomeCustomProperty = info?.GetBoolean("SomeCustomProperty") ?? true;
    }

    public bool SomeCustomProperty { get; set; } = true;

    // binary serialization support
    public override void GetObjectData(SerializationInfo info, StreamingContext context)
    {
        base.GetObjectData(info, context);
        info?.AddValue("SomeCustomProperty", SomeCustomProperty);
    }
}

// JSON serialization support
class CustomCalendarSerializer : CalendarSerializer&lt;CustomCalendar&gt;
{
    protected override CustomCalendar Create(JObject source)
    {
        return new CustomCalendar();
    }

    protected override void SerializeFields(JsonWriter writer, CustomCalendar calendar)
    {
        writer.WritePropertyName("SomeCustomProperty");
        writer.WriteValue(calendar.SomeCustomProperty);
    }

    protected override void DeserializeFields(CustomCalendar calendar, JObject source)
    {
        calendar.SomeCustomProperty = source["SomeCustomProperty"]!.Value&lt;bool&gt;();
    }
}</code></pre>
<p>선택적으로 override <code>CalendarTypeName</code>는 serializer 중립 이름, 동일한 discriminator 체계.Text.Json serializer 용도를 주는 달력을 주기 위하여. 레지스트리는 그 이름과 집합 자격이 된 유형 이름에 의해 일련사를 찾아서, 그래서 serializer 결의 한에서 급여를 지불합니다. 집합 지정 이름만 (예를 들어 3.x의 페이로드가 수행) 일치합니다.</p>
<p><strong>사용자 정의 캘린더 serializer 구성</strong></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseNewtonsoftJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
    });
}));</code></pre>
<blockquote class="warn">
<p>4.0 <code>NewtonsoftJsonObjectSerializer.AddCalendarSerializer</code>과 <code>AddTriggerSerializer</code>에서 변경된 <strong>WARNING</strong>은 3.x에서 정적이었습니다. 프로세스의 모든 스케줄러는 한 세트를 공유하고, 등록 명령은 이겼습니다. 그들은 제거됩니다. <code>UseNewtonsoftJsonSerializer</code> 콜백을 위와 같이 등록하십시오. 그 스케줄러에 등록한 것은 혼자서 속합니다.</p>
</blockquote>
<p>serializer를 직접 구축하려면 <code>NewtonsoftJsonSerializerRegistry</code>을 통과하십시오. 새로운 레지스트리는 모든 내장 트리거 및 캘린더 유형을 알고 있습니다. 사용자 정의 등록은 그 세트에 추가합니다.</p>
<pre data-lang="csharp"><code>NewtonsoftJsonSerializerRegistry registry = new NewtonsoftJsonSerializerRegistry()
    .AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer())
    .AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer());

NewtonsoftJsonObjectSerializer serializer = new(registry);</code></pre>
`,
  en: `<blockquote>
<p><strong>TIP</strong> 
JSON is the recommended format for job store data. Also consider <code>StoreJobDataAsStrings</code>, which restricts job
data to strings and keeps it out of the serializer.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 
System.Text.Json serialization is built into the <code>Quartz</code> package and is the default; see
<a href="#/quartz-4.x/packages/system-text-json">Serialization (System.Text.Json)</a>.</p>
</blockquote>
<h2 id="json-net">JSON.NET</h2>
<p><a href="https://www.nuget.org/packages/Quartz.Serialization.Newtonsoft">Quartz.Serialization.Newtonsoft</a> serializes job
store data with <a href="https://www.newtonsoft.com/json">Json.NET</a>.</p>
<h3 id="installation">Installation</h3>
<pre data-lang="shell"><code>dotnet add package Quartz.Serialization.Newtonsoft</code></pre>
<h3 id="configuring">Configuring</h3>
<p><strong>Configuring the store</strong></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);

    // it's generally recommended to stick with
    // string property keys and values when serializing
    store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);

    store.UseNewtonsoftJsonSerializer();
}));</code></pre>
<p>Without a host, put the same calls inside <code>QuartzSchedulerBuilder.Create(q =&gt; …)</code>:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder
    .Create(q =&gt; q.UsePersistentStore(store =&gt;
    {
        store.UseGenericDatabase("MyProvider", "my connection string");
        store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);
        store.UseNewtonsoftJsonSerializer();
    }))
    .Build();</code></pre>
<p><code>Build()</code> returns a <code>StandaloneSchedulerFactory</code>, which owns the container it built. Disposing it (<code>await using</code>,
as above) shuts the scheduler down.</p>
<p><strong>Classic property-based configuration</strong></p>
<p>The 3.x flat keys still work, with the same meaning:</p>
<pre data-lang="csharp"><code>NameValueCollection properties = new()
{
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
    ["quartz.serializer.type"] = "newtonsoft"
};

await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<p>Use <code>UseGenericDatabase</code> only for a database Quartz has no specific support for; otherwise use <code>UseSqlServer</code>,
<code>UsePostgres</code> and the rest. If Quartz has no description of your ADO.NET driver either, describe it in the same
call; see <a href="#/quartz-4.x/configuration/reference#describing-a-driver-quartz-does-not-know">the configuration reference</a>.</p>
<h3 id="what-a-job-data-map-may-hold">What a job data map may hold</h3>
<p>A job data value must be one of the types <code>JobDataMap</code> has an accessor for, or a <code>Dictionary&lt;string, string&gt;</code>:</p>
<ul>
<li><code>string</code>, <code>bool</code>, <code>char</code>, the numeric types;</li>
<li><code>DateTime</code>, <code>DateTimeOffset</code>, <code>TimeSpan</code>, <code>Guid</code>, <code>DateOnly</code>, <code>TimeOnly</code>;</li>
<li>an enum.</li>
</ul>
<p>Anything else is refused when the job or trigger is stored, with a <code>Quartz.JsonSerializationException</code> naming
the entry and the type. It is not written as a blob that fails to load on the next fire.</p>
<ul>
<li>The System.Text.Json serializer accepts the same set, from the same declaration, so either reader can read
what the other wrote.</li>
<li>A <code>Dictionary&lt;string, string&gt;</code> is written as a plain JSON object. This serializer used to record the map's
type name.</li>
<li>A string map entry cannot be named <code>$type</code>. Json.NET writes a value's type there, so both readers treat it as
metadata; a map with such an entry is refused.</li>
</ul>
<p>To store a type of your own, declare it. You then guarantee that Json.NET can build it back, and must keep it
readable for as long as the value is in the database:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseNewtonsoftJsonSerializer(json =&gt;
    {
        // Without this, a ReportOptions in a JobDataMap is refused when the job is stored.
        json.AddJobDataValueType&lt;ReportOptions&gt;();
    });
}));</code></pre>
<p>A <code>JobKey</code> or <code>TriggerKey</code> job data value needs the same declaration. <code>TimeZoneInfo</code> and a nested <code>JobDataMap</code>
cannot be declared, because Json.NET cannot read them back:</p>
<ul>
<li>store a zone's <code>Id</code> instead of the zone;</li>
<li>serialize a nested structure in the job and store the result as a string.</li>
</ul>
<p>Use a string too when the value must survive a change of serializer: a declared type is read back only by the
serializer that wrote it.</p>
<h3 id="migrating-from-binary-serialization">Migrating from binary serialization</h3>
<p>Quartz 4 no longer ships the <code>BinaryObjectSerializer</code>. <code>BinaryFormatter</code> is removed from modern .NET and throws
on .NET 9 and later, so binary data in the database must be migrated to JSON.</p>
<p>Migrate <strong>while still on Quartz 3.x</strong>, which still has <code>BinaryObjectSerializer</code>; the Quartz 3.x version of this
page has a ready-made hybrid serializer. Either let the system migrate gradually as it runs, or write a small
program that loads and writes back every serialized asset.</p>
<h4 id="which-blobs-rewrite-themselves-and-which-never-do">Which blobs rewrite themselves, and which never do</h4>
<p>A gradual migration does not finish on its own: running reliably rewrites only one of the four blob
columns. On 3.x and 4.x alike:</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Rewritten by running?</th>
</tr>
</thead>
<tbody><tr>
<td><code>QRTZ_BLOB_TRIGGERS.BLOB_DATA</code></td>
<td><strong>Yes</strong>, on every write to the trigger, firings included</td>
</tr>
<tr>
<td><code>QRTZ_TRIGGERS.JOB_DATA</code></td>
<td><strong>Only if the map changed</strong> (<code>JobDataMap.Dirty</code>)</td>
</tr>
<tr>
<td><code>QRTZ_JOB_DETAILS.JOB_DATA</code></td>
<td><strong>Only if the job is stored again</strong>, or fires with <code>[PersistJobDataAfterExecution]</code> <em>and</em> a modified map</td>
</tr>
<tr>
<td><code>QRTZ_CALENDARS.CALENDAR</code></td>
<td><strong>Never</strong>; only <code>AddCalendar</code> writes it</td>
</tr>
</tbody></table>
<ul>
<li>The trigger <code>UPDATE</code> omits <code>JOB_DATA</code> when <code>JobDataMap.Dirty</code> is false, so a trigger whose data nobody
touches fires forever without rewriting it.</li>
<li>A calendar added once at deployment is never rewritten.</li>
<li>Anything belonging to a <strong>paused</strong> trigger, or one whose next fire is months out, is untouched until it
resumes or fires.</li>
</ul>
<p>Only a program that loads and writes back every asset finishes the job. Set the
<code>SchedulerConstants.ForceJobDataMapDirty</code> key to make a loaded map count as modified, so a re-store writes it.</p>
<p><code>BLOB_TRIGGERS.BLOB_DATA</code> rewrites itself as the scheduler runs, but must still be migrated on 3.x: 4.x cannot
read it at all (<a href="#/quartz-4.x/packages/json-serialization#blob-triggers-cannot-be-migrated-from-4-x">below</a>).</p>
<h4 id="finding-what-is-left">Finding what is left</h4>
<p>A <code>BinaryFormatter</code> payload begins <code>0x00 0x01 0x00 0x00 0x00</code>; a JSON one begins <code>{</code> (<code>0x7B</code>). The first byte
tells them apart. Count what is still binary per dialect:</p>
<p><strong>SQL Server</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE SUBSTRING(CALENDAR,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE SUBSTRING(BLOB_DATA, 1, 1) = 0x00;</code></pre>
<p><strong>PostgreSQL</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE GET_BYTE(JOB_DATA,  0) = 0
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE GET_BYTE(JOB_DATA,  0) = 0
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE GET_BYTE(CALENDAR,  0) = 0
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE GET_BYTE(BLOB_DATA, 0) = 0;</code></pre>
<p><strong>MySQL</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE SUBSTRING(JOB_DATA,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE SUBSTRING(CALENDAR,  1, 1) = 0x00
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE SUBSTRING(BLOB_DATA, 1, 1) = 0x00;</code></pre>
<p><strong>Oracle</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE DBMS_LOB.SUBSTR(JOB_DATA,  1, 1) = HEXTORAW('00')
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE DBMS_LOB.SUBSTR(JOB_DATA,  1, 1) = HEXTORAW('00')
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE DBMS_LOB.SUBSTR(CALENDAR,  1, 1) = HEXTORAW('00')
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE DBMS_LOB.SUBSTR(BLOB_DATA, 1, 1) = HEXTORAW('00');</code></pre>
<p><strong>SQLite</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE HEX(SUBSTR(JOB_DATA,  1, 1)) = '00'
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE HEX(SUBSTR(JOB_DATA,  1, 1)) = '00'
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE HEX(SUBSTR(CALENDAR,  1, 1)) = '00'
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE HEX(SUBSTR(BLOB_DATA, 1, 1)) = '00';</code></pre>
<p><strong>Firebird</strong></p>
<pre data-lang="sql"><code>SELECT 'QRTZ_JOB_DETAILS' AS SOURCE, COUNT(*) AS STILL_BINARY FROM QRTZ_JOB_DETAILS   WHERE CAST(SUBSTRING(JOB_DATA  FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00'
UNION ALL SELECT 'QRTZ_TRIGGERS',      COUNT(*) FROM QRTZ_TRIGGERS      WHERE CAST(SUBSTRING(JOB_DATA  FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00'
UNION ALL SELECT 'QRTZ_CALENDARS',     COUNT(*) FROM QRTZ_CALENDARS     WHERE CAST(SUBSTRING(CALENDAR  FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00'
UNION ALL SELECT 'QRTZ_BLOB_TRIGGERS', COUNT(*) FROM QRTZ_BLOB_TRIGGERS WHERE CAST(SUBSTRING(BLOB_DATA FROM 1 FOR 1) AS VARCHAR(1) CHARACTER SET OCTETS) = x'00';</code></pre>
<ul>
<li>Replace <code>QRTZ_</code> with your table prefix.</li>
<li>A null column is neither binary nor JSON and is not counted.</li>
<li>Zero everywhere: the migration finished. Otherwise the result names the table to rewrite; in practice it is
<code>QRTZ_CALENDARS</code>.</li>
</ul>
<p>To read legacy binary data on Quartz 4 with .NET 9 or later, re-enable <code>BinaryFormatter</code> with Microsoft's
unsupported
<a href="https://learn.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-migration-guide/compatibility-package">compatibility package</a>.
It keeps <code>BinaryFormatter</code>'s type identity, so only your <strong>application project</strong> references it; Quartz does not:</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;EnableUnsafeBinaryFormatterSerialization&gt;true&lt;/EnableUnsafeBinaryFormatterSerialization&gt;
&lt;/PropertyGroup&gt;
&lt;ItemGroup&gt;
  &lt;!-- match the package's major version to your application's target framework --&gt;
  &lt;PackageReference Include="System.Runtime.Serialization.Formatters" Version="10.0.0" /&gt;
&lt;/ItemGroup&gt;</code></pre>
<ul>
<li>The package restores a working but still unsafe <code>BinaryFormatter</code>. Read Microsoft's guidance first and
remove the package once the migration is complete.</li>
<li>The Quartz types a blob can contain (job data maps, keys stored in them, calendars, trigger classes) keep
their <code>[Serializable]</code> / <code>ISerializable</code> support, so the hybrid serializer below reads binary payloads and
writes JSON. Other types lost those attributes in 4.0; see
<a href="#/quartz-4.x/migration-guide#serializable-survives-only-where-a-database-blob-needs-it">the migration guide</a>.</li>
<li>If a blob's job data holds a key or an application class, declare that type with <code>AddJobDataValueType&lt;T&gt;()</code>
on the registry of the migrator's inner serializer. Otherwise the value is read from the binary payload and
then refused on write, by <a href="#/quartz-4.x/packages/json-serialization#what-a-job-data-map-may-hold">the rule above</a>.</li>
</ul>
<h4 id="blob-triggers-cannot-be-migrated-from-4-x">Blob triggers cannot be migrated from 4.x</h4>
<p>Migrate binary <code>BLOB_TRIGGERS.BLOB_DATA</code> while still on 3.x. It holds whole trigger objects, and
<code>BinaryFormatter</code> records private base-class fields under the base class's <em>name</em>. 4.0 renamed that class
(<code>AbstractTrigger</code> is <code>TriggerBase</code>) and extended its fields. On 4.x the hybrid serializer handles job data map,
key and calendar payloads only.</p>
<p><strong>Example hybrid serializer</strong></p>
<pre data-lang="csharp"><code>using System.Runtime.Serialization.Formatters.Binary;

using Newtonsoft.Json;

using Quartz.Impl;
using Quartz.Extensibility;

namespace Quartz;

public sealed class MigratorSerializer : IObjectSerializer
{
    // you might need custom configuration, see sections about customizing in documentation
    private readonly NewtonsoftJsonObjectSerializer jsonSerializer = new();

    public T Deserialize&lt;T&gt;(byte[] data) where T : class
    {
        try
        {
            // Attempt to deserialize data as JSON
            return jsonSerializer.Deserialize&lt;T&gt;(data)!;
        }
        catch (JsonReaderException)
        {
            // The data was not JSON, so fall back to the legacy binary format. This branch needs
            // the System.Runtime.Serialization.Formatters compatibility package and
            // EnableUnsafeBinaryFormatterSerialization to be set in the application project.
            using var stream = new MemoryStream(data);
#pragma warning disable SYSLIB0011
            var binaryData = (T) new BinaryFormatter().Deserialize(stream);
#pragma warning restore SYSLIB0011
            if (binaryData is JobDataMap jobDataMap)
            {
                // make sure we mark the map as dirty so it will be serialized as JSON next time
                jobDataMap[SchedulerConstants.ForceJobDataMapDirty] = "true";
            }
            return binaryData;
        }
    }

    public byte[] Serialize&lt;T&gt;(T obj) where T : class =&gt; jsonSerializer.Serialize(obj);
}</code></pre>
<h3 id="customizing-json-net">Customizing JSON.NET</h3>
<p>Subclass the serializer and override <code>CreateSerializerSettings</code>:</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : NewtonsoftJsonObjectSerializer
{
    protected override JsonSerializerSettings CreateSerializerSettings()
    {
        var settings = base.CreateSerializerSettings();
        settings.Converters.Add(new MyCustomConverter());
        return settings;
    }
}</code></pre>
<p><strong>And then configure it to use</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();</code></pre>
<p>or, as a flat property key:</p>
<pre data-lang="text"><code>quartz.serializer.type = MyProject.CustomJsonSerializer, MyProject</code></pre>
<h3 id="customizing-calendar-serialization">Customizing calendar serialization</h3>
<p>A custom calendar needs an <code>ICalendarSerializer</code>. The base class <code>CalendarSerializer</code> gives a strongly-typed one.</p>
<p><strong>Custom calendar and serializer</strong></p>
<pre data-lang="csharp"><code>[Serializable]
class CustomCalendar : BaseCalendar
{
    public CustomCalendar()
    {
    }

    // binary serialization support
    protected CustomCalendar(SerializationInfo info, StreamingContext context) : base(info, context)
    {
        SomeCustomProperty = info?.GetBoolean("SomeCustomProperty") ?? true;
    }

    public bool SomeCustomProperty { get; set; } = true;

    // binary serialization support
    public override void GetObjectData(SerializationInfo info, StreamingContext context)
    {
        base.GetObjectData(info, context);
        info?.AddValue("SomeCustomProperty", SomeCustomProperty);
    }
}

// JSON serialization support
class CustomCalendarSerializer : CalendarSerializer&lt;CustomCalendar&gt;
{
    protected override CustomCalendar Create(JObject source)
    {
        return new CustomCalendar();
    }

    protected override void SerializeFields(JsonWriter writer, CustomCalendar calendar)
    {
        writer.WritePropertyName("SomeCustomProperty");
        writer.WriteValue(calendar.SomeCustomProperty);
    }

    protected override void DeserializeFields(CustomCalendar calendar, JObject source)
    {
        calendar.SomeCustomProperty = source["SomeCustomProperty"]!.Value&lt;bool&gt;();
    }
}</code></pre>
<p>Optionally override <code>CalendarTypeName</code> to give the calendar a serializer-neutral name, the same discriminator
the System.Text.Json serializer uses. The registry then finds the serializer by that name and by the
assembly-qualified type name, so payloads from either serializer resolve. Unset, only the assembly-qualified
name (what 3.x payloads carry) matches.</p>
<p><strong>Configuring custom calendar serializer</strong></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseNewtonsoftJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
    });
}));</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.0
<code>NewtonsoftJsonObjectSerializer.AddCalendarSerializer</code> and <code>AddTriggerSerializer</code> were static in 3.x: every
scheduler in the process shared one set, and registration order decided which won. They are removed. Register
through the <code>UseNewtonsoftJsonSerializer</code> callback as above; what it registers belongs to that scheduler alone.</p>
</blockquote>
<p>To build a serializer yourself, pass it a <code>NewtonsoftJsonSerializerRegistry</code>. A new registry knows every
built-in trigger and calendar type; custom registrations add to that set:</p>
<pre data-lang="csharp"><code>NewtonsoftJsonSerializerRegistry registry = new NewtonsoftJsonSerializerRegistry()
    .AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer())
    .AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer());

NewtonsoftJsonObjectSerializer serializer = new(registry);</code></pre>
`
})
