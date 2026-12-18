// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/json-serialization", {
  ko: `<blockquote>
<p><strong>참고</strong> — 새 프로젝트의 영구 저장 형식으로 JSON을 권장합니다. 키와 값이 문자열만 허용되도록 useProperties를 true로 설정하는 것도 적극적으로 고려하세요.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong>는 System.Text.Json을 사용하는 <a href="https://www.nuget.org/packages/Quartz.Serialization.SystemTextJson">Quartz.Serialization.SystemTextJson</a>를 고려합니다.</p>
</blockquote>
<p><a href="https://www.nuget.org/packages/Quartz.Serialization.Json">Quartz.Serialization.Json</a>은 <a href="https://www.newtonsoft.com/json">Json.NET</a>을 사용하여 작업 저장소에 JSON serialization을 추가합니다.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Serialization.Json</code></pre>
<h2 id="configuring">설정 방법</h2>
<p><strong>Classic 속성 기반 구성</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 // "newtonsoft" and "json" are aliases for "Quartz.Simpl.JsonObjectSerializer, Quartz.Serialization.Json"
 // you should prefer "newtonsoft" as it's more explicit from Quartz 3.10 onwards
 ["quartz.serializer.type"] = "newtonsoft"
};
ISchedulerFactory schedulerFactory = new StdSchedulerFactory(properties);</code></pre>
<p><strong>스케줄러 빌더를 사용하여 구성</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    // it's generally recommended to stick with
    // string property keys and values when serializing
    store.UseProperties = true;
    store.UseGenericDatabase(dbProvider, db =&gt;
        db.ConnectionString = "my connection string"
    );

    store.UseNewtonsoftJsonSerializer();
});
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
<h2 id="migrating-from-binary-serialization">바이너리 직렬화에서 마이그레이션</h2>
<p>모든 설정이 quirks를 가지고 있기 때문에 공식 마이그레이션이 없습니다, 그러나이 요리법은 작동 할 수 있습니다 :</p>
<ol>
<li><code>MigratorSerializer</code>과 같은 사용자 정의 serializer 구성, 즉 바이너리 형식을 읽고 JSON을 작성.</li>
<li>시스템의 마이그레이션을 점차적으로 실행하거나 모든 관련 직렬 자산을로드하고 데이터베이스로 다시 작성하는 프로그램을 작성하십시오.</li>
</ol>
<p><strong>example Hybrid serializer</strong></p>
<pre data-lang="csharp"><code>using Newtonsoft.Json;

using Quartz.Simpl;
using Quartz.Spi;

namespace Quartz;

public sealed class MigratorSerializer : IObjectSerializer
{
    private readonly BinaryObjectSerializer binarySerializer;
    private readonly JsonObjectSerializer jsonSerializer;

    public MigratorSerializer()
    {
        binarySerializer = new BinaryObjectSerializer();
        // you might need custom configuration, see sections about customizing
        // in documentation
        jsonSerializer = new JsonObjectSerializer();
    }

    public T DeSerialize&lt;T&gt;(byte[] data) where T : class
    {
        try
        {
            // Attempt to deserialize data as JSON
            return jsonSerializer.DeSerialize&lt;T&gt;(data)!;
        }
        catch (JsonReaderException)
        {
            // Presumably, the data was not JSON, we instead use the binary serializer
            var binaryData = binarySerializer.DeSerialize&lt;T&gt;(data);
            if (binaryData is JobDataMap jobDataMap)
            {
                // make sure we mark the map as dirty so it will be serialized as JSON next time
                jobDataMap[SchedulerConstants.ForceJobDataMapDirty] = "true";
            }
            return binaryData!;
        }
    }

    public void Initialize()
    {
        binarySerializer.Initialize();
        jsonSerializer.Initialize();
    }

    public byte[] Serialize&lt;T&gt;(T obj) where T : class
    {
        return jsonSerializer.Serialize(obj);
    }
}</code></pre>
<h2 id="customizing-json-net">JSON.NET을 사용자 정의하는 것</h2>
<p>JSON.NET 설정을 사용자 정의하려면 serializer와 override <code>CreateSerializerSettings</code>을 분류합니다.</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : JsonObjectSerializer
{
    protected override JsonSerializerSettings CreateSerializerSettings()
    {
        var settings = base.CreateSerializerSettings();
        settings.Converters.Add(new MyCustomConverter());
        return settings;
    }
}</code></pre>
<p><strong>그런 다음 설정</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();
// or
"quartz.serializer.type" = "MyProject.CustomJsonSerializer, MyProject"</code></pre>
<h2 id="customizing-calendar-serialization">Customizing 달력 serialization</h2>
<p>맞춤 캘린더는 <code>ICalendarSerializer</code>을 필요로 합니다. 기본 클래스 <code>CalendarSerializer</code>는 강력하게 입력됩니다.</p>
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
<p><strong>사용자 정의 캘린더 serializer 구성</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    store.UseJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
    });
});

// or just globally which is what above code calls
JsonObjectSerializer.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());</code></pre>
`,
  en: `<blockquote>
<p><strong>TIP</strong> 
JSON is the recommended persistent format for greenfield projects.
Also strongly consider setting useProperties to true, to restrict key-values to strings.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> 
Consider <a href="https://www.nuget.org/packages/Quartz.Serialization.SystemTextJson">Quartz.Serialization.SystemTextJson</a>, which uses System.Text.Json.</p>
</blockquote>
<p><a href="https://www.nuget.org/packages/Quartz.Serialization.Json">Quartz.Serialization.Json</a> adds JSON serialization for job stores, using
<a href="https://www.newtonsoft.com/json">Json.NET</a>.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Serialization.Json</code></pre>
<h2 id="configuring">Configuring</h2>
<p><strong>Classic property-based configuration</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 // "newtonsoft" and "json" are aliases for "Quartz.Simpl.JsonObjectSerializer, Quartz.Serialization.Json"
 // you should prefer "newtonsoft" as it's more explicit from Quartz 3.10 onwards
 ["quartz.serializer.type"] = "newtonsoft"
};
ISchedulerFactory schedulerFactory = new StdSchedulerFactory(properties);</code></pre>
<p><strong>Configuring using scheduler builder</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    // it's generally recommended to stick with
    // string property keys and values when serializing
    store.UseProperties = true;
    store.UseGenericDatabase(dbProvider, db =&gt;
        db.ConnectionString = "my connection string"
    );

    store.UseNewtonsoftJsonSerializer();
});
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
<h2 id="migrating-from-binary-serialization">Migrating from binary serialization</h2>
<p>There is no official migration, because every setup has its quirks, but this recipe can work:</p>
<ol>
<li>Configure a custom serializer, like <code>MigratorSerializer</code> below, that reads the binary format and writes JSON.</li>
<li>Let the system migrate gradually as it runs, or write a program that loads all relevant serialized assets and writes them back to the database.</li>
</ol>
<p><strong>Example hybrid serializer</strong></p>
<pre data-lang="csharp"><code>using Newtonsoft.Json;

using Quartz.Simpl;
using Quartz.Spi;

namespace Quartz;

public sealed class MigratorSerializer : IObjectSerializer
{
    private readonly BinaryObjectSerializer binarySerializer;
    private readonly JsonObjectSerializer jsonSerializer;

    public MigratorSerializer()
    {
        binarySerializer = new BinaryObjectSerializer();
        // you might need custom configuration, see sections about customizing
        // in documentation
        jsonSerializer = new JsonObjectSerializer();
    }

    public T DeSerialize&lt;T&gt;(byte[] data) where T : class
    {
        try
        {
            // Attempt to deserialize data as JSON
            return jsonSerializer.DeSerialize&lt;T&gt;(data)!;
        }
        catch (JsonReaderException)
        {
            // Presumably, the data was not JSON, we instead use the binary serializer
            var binaryData = binarySerializer.DeSerialize&lt;T&gt;(data);
            if (binaryData is JobDataMap jobDataMap)
            {
                // make sure we mark the map as dirty so it will be serialized as JSON next time
                jobDataMap[SchedulerConstants.ForceJobDataMapDirty] = "true";
            }
            return binaryData!;
        }
    }

    public void Initialize()
    {
        binarySerializer.Initialize();
        jsonSerializer.Initialize();
    }

    public byte[] Serialize&lt;T&gt;(T obj) where T : class
    {
        return jsonSerializer.Serialize(obj);
    }
}</code></pre>
<h2 id="customizing-json-net">Customizing JSON.NET</h2>
<p>To customize JSON.NET settings, subclass the serializer and override <code>CreateSerializerSettings</code>.</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : JsonObjectSerializer
{
    protected override JsonSerializerSettings CreateSerializerSettings()
    {
        var settings = base.CreateSerializerSettings();
        settings.Converters.Add(new MyCustomConverter());
        return settings;
    }
}</code></pre>
<p><strong>Then configure it</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();
// or
"quartz.serializer.type" = "MyProject.CustomJsonSerializer, MyProject"</code></pre>
<h2 id="customizing-calendar-serialization">Customizing calendar serialization</h2>
<p>A custom calendar needs an <code>ICalendarSerializer</code>. The base class <code>CalendarSerializer</code> makes it strongly typed.</p>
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
<p><strong>Configuring custom calendar serializer</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    store.UseJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
    });
});

// or just globally which is what above code calls
JsonObjectSerializer.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());</code></pre>
`
})
