// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/system-text-json", {
  ko: `<blockquote>
<p><strong>참고</strong> — 새 프로젝트의 영구 저장 형식으로 JSON을 권장합니다. 키와 값이 문자열만 허용되도록 useProperties를 true로 설정하는 것도 적극적으로 고려하세요.</p>
</blockquote>
<p><a href="https://www.nuget.org/packages/Quartz.Serialization.SystemTextJson">Quartz.Serialization.SystemTextJson</a>는 System.Text.Json을 사용하여 작업 저장소에 JSON serialization을 추가합니다.</p>
<h2 id="installation">설치</h2>
<pre data-lang="powershell"><code>    Install-Package Quartz.Serialization.SystemTextJson</code></pre>
<h2 id="configuring">설정 방법</h2>
<p><strong>Classic 속성 기반 구성</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 ["quartz.serializer.type"] = "stj"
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

    store.UseSystemTextJsonSerializer();
});
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
<h2 id="migrating-from-binary-serialization">바이너리 직렬화에서 마이그레이션</h2>
<p>모든 설정이 quirks를 가지고 있기 때문에 공식 마이그레이션이 없습니다, 그러나이 요리법은 작동 할 수 있습니다 :</p>
<ol>
<li><code>MigratorSerializer</code>과 같은 사용자 정의 serializer 구성, 즉 바이너리 형식을 읽고 JSON을 작성.</li>
<li>시스템의 마이그레이션을 점차적으로 실행하거나 모든 관련 직렬 자산을로드하고 데이터베이스로 다시 작성하는 프로그램을 작성하십시오.</li>
</ol>
<p><strong>example Hybrid serializer</strong></p>
<pre data-lang="csharp"><code>using System.Text.Json;

using Quartz.Simpl;
using Quartz.Spi;

namespace Quartz;

public sealed class MigratorSerializer : IObjectSerializer
{
    private readonly BinaryObjectSerializer binarySerializer;
    private readonly SystemTextJsonObjectSerializer jsonSerializer;

    public MigratorSerializer()
    {
        binarySerializer = new BinaryObjectSerializer();
        // you might need custom configuration, see sections about customizing
        // in documentation
        jsonSerializer = new SystemTextJsonObjectSerializer();
    }

    public T DeSerialize&lt;T&gt;(byte[] data) where T : class
    {
        try
        {
            // Attempt to deserialize data as JSON
            return jsonSerializer.DeSerialize&lt;T&gt;(data)!;
        }
        catch (JsonException)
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
<h2 id="customizing-serialization-options">사용자 정의 직렬화 옵션 설명</h2>
<p>serialization를 사용자 정의하기 위해, serializer 및 override <code>CreateSerializerOptions</code>을 subclass.</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : SystemTextJsonObjectSerializer
{
   protected override JsonSerializerOptions CreateSerializerOptions()
   {
       var options = base.CreateSerializerOptions();
       options.Converters.Add(new MyCustomConverter());
       return options;
   }
}</code></pre>
<p><strong>그런 다음 설정</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();
// or
"quartz.serializer.type" = "MyProject.CustomJsonSerializer, MyProject"</code></pre>
<h2 id="customizing-calendar-serialization">Customizing 달력 serialization</h2>
<p>맞춤 캘린더는 <code>ICalendarSerializer</code>을 필요로 합니다. 기본 클래스 <code>CalendarSerializer</code>는 강력하게 입력됩니다.</p>
<p><strong>사용자 정의 캘린더 및 serializer</strong></p>
<pre data-lang="csharp"><code>using System;
using System.Runtime.Serialization;
using System.Text.Json;

using Quartz.Impl.Calendar;
using Quartz.Serialization.SystemTextJson;

[Serializable]
public sealed class CustomCalendar : BaseCalendar
{
    public CustomCalendar()
    {
    }

    // binary serialization support
    private CustomCalendar(SerializationInfo info, StreamingContext context) : base(info, context)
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
public sealed class CustomCalendarSerializer : CalendarSerializer&lt;CustomCalendar&gt;
{
    protected override CustomCalendar Create(JsonElement jsonElement, JsonSerializerOptions options)
    {
        return new CustomCalendar();
    }

    protected override void SerializeFields(Utf8JsonWriter writer, CustomCalendar calendar, JsonSerializerOptions options)
    {
        writer.WriteBoolean("SomeCustomProperty", calendar.SomeCustomProperty);
    }

    protected override void DeserializeFields(CustomCalendar calendar, JsonElement jsonElement, JsonSerializerOptions options)
    {
        calendar.SomeCustomProperty = jsonElement.GetProperty("CustomProperty").GetBoolean();
    }

    public override string CalendarTypeName =&gt; "CustomCalendar";
}</code></pre>
<p><strong>사용자 정의 캘린더 serializer 구성</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    store.UseSystemTextJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
    });
});

// or just globally which is what above code calls
SystemTextJsonObjectSerializer.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());</code></pre>
`,
  en: `<blockquote>
<p><strong>TIP</strong> 
JSON is the recommended persistent format for greenfield projects.
Also strongly consider setting useProperties to true, to restrict key-values to strings.</p>
</blockquote>
<p><a href="https://www.nuget.org/packages/Quartz.Serialization.SystemTextJson">Quartz.Serialization.SystemTextJson</a> adds JSON serialization for job stores, using
System.Text.Json.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="powershell"><code>    Install-Package Quartz.Serialization.SystemTextJson</code></pre>
<h2 id="configuring">Configuring</h2>
<p><strong>Classic property-based configuration</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 ["quartz.serializer.type"] = "stj"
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

    store.UseSystemTextJsonSerializer();
});
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
<h2 id="migrating-from-binary-serialization">Migrating from binary serialization</h2>
<p>There is no official migration, because every setup has its quirks, but this recipe can work:</p>
<ol>
<li>Configure a custom serializer, like <code>MigratorSerializer</code> below, that reads the binary format and writes JSON.</li>
<li>Let the system migrate gradually as it runs, or write a program that loads all relevant serialized assets and writes them back to the database.</li>
</ol>
<p><strong>Example hybrid serializer</strong></p>
<pre data-lang="csharp"><code>using System.Text.Json;

using Quartz.Simpl;
using Quartz.Spi;

namespace Quartz;

public sealed class MigratorSerializer : IObjectSerializer
{
    private readonly BinaryObjectSerializer binarySerializer;
    private readonly SystemTextJsonObjectSerializer jsonSerializer;

    public MigratorSerializer()
    {
        binarySerializer = new BinaryObjectSerializer();
        // you might need custom configuration, see sections about customizing
        // in documentation
        jsonSerializer = new SystemTextJsonObjectSerializer();
    }

    public T DeSerialize&lt;T&gt;(byte[] data) where T : class
    {
        try
        {
            // Attempt to deserialize data as JSON
            return jsonSerializer.DeSerialize&lt;T&gt;(data)!;
        }
        catch (JsonException)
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
<h2 id="customizing-serialization-options">Customizing serialization options</h2>
<p>To customize serialization, subclass the serializer and override <code>CreateSerializerOptions</code>.</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : SystemTextJsonObjectSerializer
{
   protected override JsonSerializerOptions CreateSerializerOptions()
   {
       var options = base.CreateSerializerOptions();
       options.Converters.Add(new MyCustomConverter());
       return options;
   }
}</code></pre>
<p><strong>Then configure it</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();
// or
"quartz.serializer.type" = "MyProject.CustomJsonSerializer, MyProject"</code></pre>
<h2 id="customizing-calendar-serialization">Customizing calendar serialization</h2>
<p>A custom calendar needs an <code>ICalendarSerializer</code>. The base class <code>CalendarSerializer</code> makes it strongly typed.</p>
<p><strong>Custom calendar and serializer</strong></p>
<pre data-lang="csharp"><code>using System;
using System.Runtime.Serialization;
using System.Text.Json;

using Quartz.Impl.Calendar;
using Quartz.Serialization.SystemTextJson;

[Serializable]
public sealed class CustomCalendar : BaseCalendar
{
    public CustomCalendar()
    {
    }

    // binary serialization support
    private CustomCalendar(SerializationInfo info, StreamingContext context) : base(info, context)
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
public sealed class CustomCalendarSerializer : CalendarSerializer&lt;CustomCalendar&gt;
{
    protected override CustomCalendar Create(JsonElement jsonElement, JsonSerializerOptions options)
    {
        return new CustomCalendar();
    }

    protected override void SerializeFields(Utf8JsonWriter writer, CustomCalendar calendar, JsonSerializerOptions options)
    {
        writer.WriteBoolean("SomeCustomProperty", calendar.SomeCustomProperty);
    }

    protected override void DeserializeFields(CustomCalendar calendar, JsonElement jsonElement, JsonSerializerOptions options)
    {
        calendar.SomeCustomProperty = jsonElement.GetProperty("CustomProperty").GetBoolean();
    }

    public override string CalendarTypeName =&gt; "CustomCalendar";
}</code></pre>
<p><strong>Configuring custom calendar serializer</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create();
config.UsePersistentStore(store =&gt;
{
    store.UseSystemTextJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
    });
});

// or just globally which is what above code calls
SystemTextJsonObjectSerializer.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());</code></pre>
`
})
