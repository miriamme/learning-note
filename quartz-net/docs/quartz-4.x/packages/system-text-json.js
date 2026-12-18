// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/system-text-json", {
  ko: `<blockquote>
<p><strong>TIP</strong> JSON은 새로운 프로젝트의 권장된 지속 형식입니다. 또한 <code>StoreJobDataAsStrings</code>을 true로 설정하여 키와 값을 문자열로 작업 데이터를 제한합니다.</p>
</blockquote>
<p>System.Text.Json serialization는 Quartz 포장으로 건축됩니다; 분리되는 <code>Quartz.Serialization.SystemTextJson</code> 포장이 더 이상 없습니다. 그것은 serializer는 다른 사람이 구성되지 않을 때 persistent 저장소이 얻습니다.</p>
<h2 id="configuring">설정 방법</h2>
<p><strong>Code-first 구성</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer("my connection string");

        // it's generally recommended to stick with
        // string property keys and values when serializing
        store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);

        store.UseSystemTextJsonSerializer();
    });
});</code></pre>
<p><strong>Classic 속성 기반 구성</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
 ["quartz.serializer.type"] = "stj"
};
ISchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<h2 id="migrating-from-binary-serialization">바이너리 직렬화에서 마이그레이션</h2>
<p>Quartz 4 더 이상 <code>BinaryObjectSerializer</code>을 발송하지 않습니다. <a href="#/quartz-4.x/packages/json-serialization#migrating-from-binary-serialization">JSON 직렬화</a>의 조리법은 System.Text.Json에 적용됩니다.</p>
<h2 id="customizing-serialization-options">사용자 정의 직렬화 옵션 설명</h2>
<p>일련화 및 과다 <code>CreateSerializerOptions</code>를 상수하십시오:</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : SystemTextJsonObjectSerializer
{
    // Declaring this constructor is what lets the container hand the serializer the registered custom
    // trigger and calendar serializers; without it only the built-in types are known.
    public CustomJsonSerializer(SystemTextJsonSerializerRegistry registry) : base(registry)
    {
    }

    protected override JsonSerializerOptions CreateSerializerOptions()
    {
        var options = base.CreateSerializerOptions();
        options.Converters.Add(new MyCustomConverter());
        return options;
    }
}</code></pre>
<p><strong>설명하고 그 다음 사용하도록 구성합니다.</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();</code></pre>
<p>또는, 플랫 속성 키로 :</p>
<pre data-lang="text"><code>quartz.serializer.type = MyProject.CustomJsonSerializer, MyProject</code></pre>
<p>subclass는 레지스트리를 읽습니다. 보호 된 <code>Registry</code> 속성에서 지어졌습니다.</p>
<h2 id="customizing-calendar-serialization">Customizing 달력 serialization</h2>
<p>맞춤 캘린더는 <code>ICalendarSerializer</code>을 필요로 합니다. 기본 클래스 <code>CalendarSerializer</code>는 강력하게 입력된 것을 제공합니다.</p>
<p><strong>사용자 정의 캘린더 및 serializer</strong></p>
<pre data-lang="csharp"><code>using System.Text.Json;

using Quartz.Impl.Calendar;
using Quartz.Serialization.SystemTextJson.Calendars;

public sealed class CustomCalendar : BaseCalendar
{
    public bool SomeCustomProperty { get; set; } = true;
}

// JSON serialization support
public sealed class CustomCalendarSerializer : CalendarSerializer&lt;CustomCalendar&gt;
{
    public override string CalendarTypeName =&gt; "CustomCalendar";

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
        calendar.SomeCustomProperty = jsonElement.GetProperty("SomeCustomProperty").GetBoolean();
    }
}</code></pre>
<h2 id="customizing-trigger-serialization">사용자 정의 트리거 serialization</h2>
<p>사용자 정의 트리거는 <code>Quartz.Serialization.SystemTextJson.Triggers</code>에서 <code>TriggerSerializer</code>을 통해 동일한 방법을 작동한다. 일련화없이, 사용자 정의 트리거가 반사 된 blob로 persisted뿐만 아니라 정확한 동일한 유형은 다시 읽을 수 있습니다.</p>
<h2 id="registering-custom-serializers">사용자 정의 serializers를 등록</h2>
<p><code>UseSystemTextJsonSerializer</code> 콜백에 있는 온갖 등록:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer("my connection string");
    store.UseSystemTextJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
        json.AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer());
    });
}));</code></pre>
<blockquote class="warn">
<p>4.0 <code>SystemTextJsonObjectSerializer.AddCalendarSerializer</code>과 <code>AddTriggerSerializer</code>에서 변경된 <strong>WARNING</strong>은 3.x에서 정적이었습니다. 프로세스의 모든 스케줄러는 한 세트를 공유하고, 등록 명령은 이겼습니다. 그들은 제거; 위의 콜백을 사용합니다.</p>
</blockquote>
<p>콜백 등록자는 그 스케줄러에 혼자 속하며, 한 개의 컨테이너의 두 스케줄러는 다른 사용자 정의 유형의 직렬화 할 수 있습니다.</p>
<pre data-lang="csharp"><code>services.AddQuartz("reporting", q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(reportingDb);
    store.UseSystemTextJsonSerializer(json =&gt; json.AddTriggerSerializer&lt;ReportTrigger&gt;(new ReportTriggerSerializer()));
}));

services.AddQuartz("ingest", q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(ingestDb);
    store.UseSystemTextJsonSerializer(json =&gt; json.AddTriggerSerializer&lt;IngestTrigger&gt;(new IngestTriggerSerializer()));
}));</code></pre>
<h3 id="making-custom-serializers-visible-outside-the-job-store">작업 저장소 밖에서 사용자 정의 serializers를 만드는</h3>
<p><a href="#/quartz-4.x/packages/http-api">HTTP API</a>, 대쉬보드 및 <code>Quartz.HttpClient</code> 직렬화 트리거도. 그들은 컨테이너 전체 레지스트리를 읽는다, 스케줄러의 콜백하지. 컨테이너에 serializer를 등록하여 모든 곳에서 볼 수 있습니다. <a href="#/quartz-4.x/packages/dashboard">↗ 대시보드</a></p>
<pre data-lang="csharp"><code>services.AddSingleton(new SystemTextJsonSerializerRegistry()
    .AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer())
    .AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer()));

services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer("my connection string");
    // no callback: the store's serializer reads the container's registry, so the same custom
    // serializers apply to the job store, the HTTP API and the dashboard
    store.UseSystemTextJsonSerializer();
}));</code></pre>
<ul>
<li><code>SystemTextJsonSerializerRegistry</code>은 <code>Quartz.Serialization.SystemTextJson</code> 네임스페이스에 있습니다.</li>
<li>항상 모든 내장 트리거 및 달력 유형 알고 있습니다. 사용자 정의 등록은 그 세트에 추가합니다.</li>
<li><code>Add*</code> 방법 모두 레지스트리를 반환하므로 등록 체인.</li>
</ul>
<p>직접 자신의 레지스트리를 제공 할 때 (콜백이 내부적으로 수행 할 때) :</p>
<pre data-lang="csharp"><code>services.AddKeyedSingleton("reporting", new SystemTextJsonSerializerRegistry()
    .AddTriggerSerializer&lt;ReportTrigger&gt;(new ReportTriggerSerializer()));</code></pre>
<p><code>Quartz.HttpClient</code>은 <code>AddQuartzHttpClient</code>에 등록할 때 컨테이너의 레지스트리를 해결합니다. 손으로 건설 한 <code>HttpScheduler</code>의 경우 <code>serializerRegistry</code> 매개 변수에 하나 전달하십시오. 원격 스케줄러의 등록은 HTTP에서 발견 할 수 없습니다 : 사용자 정의 유형은 이 프로세스가 serializers를 알고 있다면만 읽을 수 있습니다.</p>
<h2 id="publishing-trimmed-or-native-aot">트리밍 또는 네이티브 AOT</h2>
<p><code>PublishTrimmed</code> 및 <code>PublishAot</code> 세트 <code>System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault</code>는 false로, 그래서 메타데이터없이 유형은 일련 될 수 없습니다. 이 일련제는 모든 Quartz 쓰기에 대한 소스 생성 된 계약을 수행 :</p>
<ul>
<li>각 트리거 유형 및 각 달력 유형;</li>
<li><code>CronExpression</code>과 <code>NameValueCollection</code></li>
<li><code>JobDataMap</code>은 어떤 값 타입 <code>DataMapExtensions</code>를 붙드는 것은 accessor가 있습니다.</li>
<li><code>AddTriggerSerializer&lt;TTrigger&gt;</code> 및 <code>AddCalendarSerializer&lt;TCalendar&gt;</code>에 등록된 모든 사용자 정의 트리거 및 캘린더는 유형의 statically 알고 있습니다.</li>
</ul>
<p>자신의 유형의 작업 데이터 값 또는 작업 입력은 메타 데이터가 필요합니다. 생성 된 <code>JsonSerializerContext</code>을 스케줄러에 핸즈:</p>
<pre data-lang="csharp"><code>// The metadata for this application's own job-data value and job input types. Only a trimmed or
// native AOT publish needs it: with reflection on, the resolver chain still ends in reflection.
services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer("my connection string");
        store.UseSystemTextJsonSerializer();
    });

    // One registration for the store's serializer and the job input serializer.
    q.AddJsonTypeInfoResolver(JobDataContext.Default);
});</code></pre>
<ul>
<li><code>AddJsonTypeInfoResolver</code>는 저장소의 serializer 및 일 입력 serializer에 도달합니다.</li>
<li>해결자는 Quartz의 자체 계약과 레지스트리의 후 요청되며, 주문이 추가되고, 반영하기 전에 요청합니다.</li>
<li>한번 더 호출할 수 있으며, 애플리케이션이 게시되지 않은 경우 안전합니다.</li>
<li><code>UseSystemTextJsonSerializer(json =&gt; json.AddTypeInfoResolver(…))</code>은 작업 데이터 만 작동합니다.</li>
<li>선언된 작업 데이터 객체는 <code>Dictionary&lt;string, string&gt;</code>의 멤버로 돌아갑니다. 번호, 부레안 또는 오브젝트 멤버는 JSON 텍스트 (<code>"3"</code>, <code>"true"</code>), <code>null</code> 회원이 <code>null</code>로 나옵니다. 값이나 회원으로 수집된 컬렉션은 맵이 작성될 때 <code>JsonSerializationException</code>로 거부됩니다. 자신의 작업 데이터와 입력 유형을 결정하십시오. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">↗ 자신의 작업 데이터와 입력 유형에 대한 Declare</a></li>
</ul>
<p><code>Quartz.Serialization.Newtonsoft</code> serializer는 반사에 의존하고 메타 데이터가 동등하지 않습니다. 트림 애플리케이션은이 것을 사용합니다. <code>AddJsonTypeInfoResolver</code>는 일련화기가 쓰일 수 있는 일 자료값 유형을 선언합니다 (일련화기는 동일한 세트를 거부합니다). Newtonsoft의 카운터는 <a href="#/quartz-4.x/packages/json-serialization#what-a-job-data-map-may-hold">AddJobDataValueType&lt;T&gt;()</a>입니다.</p>
`,
  en: `<blockquote>
<p><strong>TIP</strong> 
JSON is the recommended persistent format for new projects. Also consider setting <code>StoreJobDataAsStrings</code> to
true, which restricts job data to string keys and values.</p>
</blockquote>
<p>System.Text.Json serialization is built into the <code>Quartz</code> package; there is no separate
<code>Quartz.Serialization.SystemTextJson</code> package any more. It is the serializer a persistent store gets when
nothing else is configured.</p>
<h2 id="configuring">Configuring</h2>
<p><strong>Code-first configuration</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer("my connection string");

        // it's generally recommended to stick with
        // string property keys and values when serializing
        store.ConfigureStore(options =&gt; options.StoreJobDataAsStrings = true);

        store.UseSystemTextJsonSerializer();
    });
});</code></pre>
<p><strong>Classic property-based configuration</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
 ["quartz.serializer.type"] = "stj"
};
ISchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<h2 id="migrating-from-binary-serialization">Migrating from binary serialization</h2>
<p>Quartz 4 no longer ships the <code>BinaryObjectSerializer</code>. The recipe in
<a href="#/quartz-4.x/packages/json-serialization#migrating-from-binary-serialization">JSON Serialization</a> applies to System.Text.Json too.</p>
<h2 id="customizing-serialization-options">Customizing serialization options</h2>
<p>Subclass the serializer and override <code>CreateSerializerOptions</code>:</p>
<pre data-lang="csharp"><code>class CustomJsonSerializer : SystemTextJsonObjectSerializer
{
    // Declaring this constructor is what lets the container hand the serializer the registered custom
    // trigger and calendar serializers; without it only the built-in types are known.
    public CustomJsonSerializer(SystemTextJsonSerializerRegistry registry) : base(registry)
    {
    }

    protected override JsonSerializerOptions CreateSerializerOptions()
    {
        var options = base.CreateSerializerOptions();
        options.Converters.Add(new MyCustomConverter());
        return options;
    }
}</code></pre>
<p><strong>And then configure it to use</strong></p>
<pre data-lang="csharp"><code>store.UseSerializer&lt;CustomJsonSerializer&gt;();</code></pre>
<p>or, as a flat property key:</p>
<pre data-lang="text"><code>quartz.serializer.type = MyProject.CustomJsonSerializer, MyProject</code></pre>
<p>The subclass reads the registry it was built with from the protected <code>Registry</code> property.</p>
<h2 id="customizing-calendar-serialization">Customizing calendar serialization</h2>
<p>A custom calendar needs an <code>ICalendarSerializer</code>. The base class <code>CalendarSerializer</code> gives a strongly-typed one.</p>
<p><strong>Custom calendar and serializer</strong></p>
<pre data-lang="csharp"><code>using System.Text.Json;

using Quartz.Impl.Calendar;
using Quartz.Serialization.SystemTextJson.Calendars;

public sealed class CustomCalendar : BaseCalendar
{
    public bool SomeCustomProperty { get; set; } = true;
}

// JSON serialization support
public sealed class CustomCalendarSerializer : CalendarSerializer&lt;CustomCalendar&gt;
{
    public override string CalendarTypeName =&gt; "CustomCalendar";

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
        calendar.SomeCustomProperty = jsonElement.GetProperty("SomeCustomProperty").GetBoolean();
    }
}</code></pre>
<h2 id="customizing-trigger-serialization">Customizing trigger serialization</h2>
<p>A custom trigger works the same way, through <code>TriggerSerializer</code> from
<code>Quartz.Serialization.SystemTextJson.Triggers</code>. Without a serializer, a custom trigger is persisted as a
reflected blob that only the exact same type can read back.</p>
<h2 id="registering-custom-serializers">Registering custom serializers</h2>
<p>Register both kinds in the <code>UseSystemTextJsonSerializer</code> callback:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer("my connection string");
    store.UseSystemTextJsonSerializer(json =&gt;
    {
        json.AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer());
        json.AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer());
    });
}));</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.0
<code>SystemTextJsonObjectSerializer.AddCalendarSerializer</code> and <code>AddTriggerSerializer</code> were static in 3.x: every
scheduler in the process shared one set, and registration order decided which won. They are removed; use the
callback above.</p>
</blockquote>
<p>What the callback registers belongs to that scheduler alone, so two schedulers in one container can serialize
different custom types:</p>
<pre data-lang="csharp"><code>services.AddQuartz("reporting", q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(reportingDb);
    store.UseSystemTextJsonSerializer(json =&gt; json.AddTriggerSerializer&lt;ReportTrigger&gt;(new ReportTriggerSerializer()));
}));

services.AddQuartz("ingest", q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(ingestDb);
    store.UseSystemTextJsonSerializer(json =&gt; json.AddTriggerSerializer&lt;IngestTrigger&gt;(new IngestTriggerSerializer()));
}));</code></pre>
<h3 id="making-custom-serializers-visible-outside-the-job-store">Making custom serializers visible outside the job store</h3>
<p>The <a href="#/quartz-4.x/packages/http-api">HTTP API</a>, the <a href="#/quartz-4.x/packages/dashboard">dashboard</a> and <code>Quartz.HttpClient</code> serialize triggers too. They read
the container-wide registry, not a scheduler's callback. Register a serializer on the container to make it
visible everywhere:</p>
<pre data-lang="csharp"><code>services.AddSingleton(new SystemTextJsonSerializerRegistry()
    .AddTriggerSerializer&lt;CustomTrigger&gt;(new CustomTriggerSerializer())
    .AddCalendarSerializer&lt;CustomCalendar&gt;(new CustomCalendarSerializer()));

services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer("my connection string");
    // no callback: the store's serializer reads the container's registry, so the same custom
    // serializers apply to the job store, the HTTP API and the dashboard
    store.UseSystemTextJsonSerializer();
}));</code></pre>
<ul>
<li><code>SystemTextJsonSerializerRegistry</code> is in the <code>Quartz.Serialization.SystemTextJson</code> namespace.</li>
<li>It always knows every built-in trigger and calendar type; a custom registration adds to that set.</li>
<li>Both <code>Add*</code> methods return the registry, so registrations chain.</li>
</ul>
<p>To give one scheduler its own registry directly (what the callback does internally):</p>
<pre data-lang="csharp"><code>services.AddKeyedSingleton("reporting", new SystemTextJsonSerializerRegistry()
    .AddTriggerSerializer&lt;ReportTrigger&gt;(new ReportTriggerSerializer()));</code></pre>
<p><code>Quartz.HttpClient</code> resolves the container's registry when registered with <code>AddQuartzHttpClient</code>. For a
<code>HttpScheduler</code> constructed by hand, pass one to its <code>serializerRegistry</code> parameter. A remote scheduler's
registrations cannot be discovered over HTTP: custom types are readable only if this process knows their
serializers.</p>
<h2 id="publishing-trimmed-or-native-aot">Publishing trimmed or native AOT</h2>
<p><code>PublishTrimmed</code> and <code>PublishAot</code> set <code>System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault</code> to false,
so a type without metadata cannot be serialized. This serializer carries a source-generated contract for
everything Quartz writes:</p>
<ul>
<li>every trigger type and every calendar type;</li>
<li><code>CronExpression</code> and <code>NameValueCollection</code>;</li>
<li>a <code>JobDataMap</code> holding any value type <code>DataMapExtensions</code> has an accessor for;</li>
<li>every custom trigger and calendar registered with <code>AddTriggerSerializer&lt;TTrigger&gt;</code> and
<code>AddCalendarSerializer&lt;TCalendar&gt;</code>, which know the type statically.</li>
</ul>
<p>A <strong>job-data value or job input of your own type</strong> needs metadata. Hand a generated <code>JsonSerializerContext</code> to
the scheduler:</p>
<pre data-lang="csharp"><code>// The metadata for this application's own job-data value and job input types. Only a trimmed or
// native AOT publish needs it: with reflection on, the resolver chain still ends in reflection.
services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer("my connection string");
        store.UseSystemTextJsonSerializer();
    });

    // One registration for the store's serializer and the job input serializer.
    q.AddJsonTypeInfoResolver(JobDataContext.Default);
});</code></pre>
<ul>
<li><code>AddJsonTypeInfoResolver</code> reaches the store's serializer and the job input serializer.</li>
<li>Resolvers are asked after Quartz's own contract and the registry's, in the order added, and before reflection.</li>
<li>It can be called more than once and is safe whether or not the application is published trimmed.</li>
<li><code>UseSystemTextJsonSerializer(json =&gt; json.AddTypeInfoResolver(…))</code> also works, for job data only.</li>
<li>A declared job-data object reads back as a <code>Dictionary&lt;string, string&gt;</code> of its members: a number,
boolean or object member as its JSON text (<code>"3"</code>, <code>"true"</code>), a null member as <code>null</code>. A collection, as the
value or a member, is refused with a <code>JsonSerializationException</code> when the map is written. See
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">Declare your own job-data and input types</a>.</li>
</ul>
<p>The <code>Quartz.Serialization.Newtonsoft</code> serializer relies on reflection and has no metadata equivalent; a trimmed
application uses this one. <code>AddJsonTypeInfoResolver</code> also declares a job-data value type the serializer will
write (both serializers refuse the same set). Newtonsoft's counterpart for that is
<a href="#/quartz-4.x/packages/json-serialization#what-a-job-data-map-may-hold"><code>AddJobDataValueType&lt;T&gt;()</code></a>.</p>
`
})
