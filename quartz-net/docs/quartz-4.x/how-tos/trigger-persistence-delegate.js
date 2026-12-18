// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/trigger-persistence-delegate", {
  ko: `<p>ADO 작업 저장소은 5 개의 배송 트리거 가족을 저장합니다. 자신의 트리거 유형 또는 추가 속성으로 배송 한 경우 <code>ITriggerPersistenceDelegate</code>을 작성하고 일정을 읽으십시오. 한 개가 없다면 전체 트리거는 <code>QRTZ_BLOB_TRIGGERS</code>로 일렬화됩니다. 정복할 수 없으며, 유형의 모양에 묶습니다.</p>
<h2 id="the-easy-path-simprop-triggers">쉬운 경로 SIMPROP_TRIGGERS</h2>
<p><code>QRTZ_SIMPROP_TRIGGERS</code>는 일반적인 측면 테이블입니다 : 두 개의 문자열, 두 개의 ints, 두 개의 longs, 두 개의 소수, 두 개의 booleans, 세 번째 문자열 및 시간대 id. 일정이 맞는 경우, <code>SimplePropertiesTriggerPersistenceDelegateBase</code>에서 파생하고 4 명의 회원을 작성하십시오.</p>
<pre data-lang="csharp"><code>public sealed class BusinessDayTriggerPersistenceDelegate : SimplePropertiesTriggerPersistenceDelegateBase
{
    public override string GetHandledTriggerTypeDiscriminator() =&gt; "BUSDAY";

    public override bool CanHandleTriggerType(IOperableTrigger trigger)
        =&gt; trigger is BusinessDayTriggerImpl impl &amp;&amp; !impl.HasAdditionalProperties;

    protected override SimplePropertiesTriggerProperties GetTriggerProperties(IOperableTrigger trigger)
    {
        BusinessDayTriggerImpl t = (BusinessDayTriggerImpl) trigger;
        return new SimplePropertiesTriggerProperties
        {
            Int1 = t.SkipCount,
            Long1 = t.TimesTriggered,
            String1 = t.CalendarSystem,
            TimeZoneId = t.TimeZone.Id,
        };
    }

    protected override TriggerPropertyBundle GetTriggerPropertyBundle(SimplePropertiesTriggerProperties props)
    {
        BusinessDayScheduleBuilder schedule = BusinessDayScheduleBuilder.Create()
            .SkippingDays(props.Int1)
            .InCalendarSystem(props.String1!)
            .InTimeZone(TimeZones.FindById(props.TimeZoneId!));

        long timesTriggered = props.Long1;
        return new TriggerPropertyBundle(
            schedule,
            t =&gt; ((BusinessDayTriggerImpl) t).TimesTriggered = timesTriggered);
    }
}</code></pre>
<p>기본은 4 SQL 문, 매개 변수 바인딩 및 리더를 공급합니다.</p>
<ul>
<li><code>Initialize(TriggerPersistenceDelegateContext)</code>은 보호 <code>TablePrefix</code>, <code>SchedulerName</code> 및 <code>DbAccessor</code>를 설정하는 일반 비 바이러스 <code>public void</code>입니다. 그 읽기; 그것을 무시하지 마십시오.</li>
<li>문은 <code>private const</code>이며, 각 열은 기본 바인딩을 지정합니다.</li>
</ul>
<h3 id="the-columns">열 구성</h3>
<table>
<thead>
<tr>
<th>속성</th>
<th>(주)</th>
</tr>
</thead>
<tbody><tr>
<td><code>String1</code>, <code>String2</code>, <code>String3</code></td>
<td><code>STR_PROP_1..3</code></td>
</tr>
<tr>
<td><code>Int1</code>, <code>Int2</code></td>
<td><code>INT_PROP_1..2</code></td>
</tr>
<tr>
<td><code>Long1</code>, <code>Long2</code></td>
<td><code>LONG_PROP_1..2</code></td>
</tr>
<tr>
<td><code>Decimal1</code>, <code>Decimal2</code></td>
<td><code>DEC_PROP_1..2</code></td>
</tr>
<tr>
<td><code>Boolean1</code>, <code>Boolean2</code></td>
<td><code>BOOL_PROP_1..2</code> ( 다이얼의 불린 변환을 통해)</td>
</tr>
<tr>
<td><code>TimeZoneId</code></td>
<td><code>TIME_ZONE_ID</code></td>
</tr>
</tbody></table>
<p>schema는 고정; 네 번째 문자열을 필요로하는 가족은 열을 추가 할 수 없습니다.</p>
<blockquote>
<p><strong>TIP</strong> <code>TIME_ZONE_ID</code>은 2.6의 자체 열을 가지고; 이전 행은 <code>String2</code>에서 ID를 유지. <code>CalendarIntervalTriggerPersistenceDelegate</code>는 그 fallback을 구현; 당신이 오래된 행을 가지고 있다면 그것을 복사.</p>
</blockquote>
<h3 id="the-discriminator">공개자</h3>
<p><code>GetHandledTriggerTypeDiscriminator()</code>는 <code>QRTZ_TRIGGERS.TRIGGER_TYPE</code>에 기록 된 값을 반환하고 읽기에 delegate를 찾기 위해 사용됩니다. 열은 <code>VARCHAR(8)</code>입니다. <code>SIMPLE</code>, <code>CRON</code>, <code>CAL_INT</code>, <code>DAILY_I</code>, <code>RECUR</code> 및 <code>BLOB</code>을 단축하고 방지하십시오.</p>
<h3 id="triggerpropertybundle-and-applystate"><code>TriggerPropertyBundle</code>과 applyState</h3>
<p>트리거는 런타임 카운터가없는 <code>TriggerBuilder</code>을 통해 재건됩니다. 두 번째 생성기 매개 변수는 다음과 같습니다.</p>
<pre data-lang="csharp"><code>new TriggerPropertyBundle(scheduleBuilder, t =&gt; ((MyTriggerImpl) t).TimesTriggered = timesTriggered);</code></pre>
<p>일정을 넘어 국가가 없다면 <code>null</code>을 통과하거나 원선 생성기를 사용하십시오 (Cron delegate가됩니다). 저장소은 실행 상태, 그 후, 당신의 applier, 그 후 라 팅 상태.</p>
<h2 id="the-full-path-your-own-table">전체 경로: 당신의 자신의 테이블</h2>
<p>일반 열이 적합하지 않을 때 <code>ITriggerPersistenceDelegate</code> 구현 :</p>
<ul>
<li><code>void Initialize(TriggerPersistenceDelegateContext context)</code></li>
<li><code>bool CanHandleTriggerType(IOperableTrigger trigger)</code></li>
<li><code>string GetHandledTriggerTypeDiscriminator()</code></li>
<li><code>ValueTask&lt;int&gt; InsertExtendedTriggerProperties(conn, trigger, state, jobDetail, ct)</code></li>
<li><code>ValueTask&lt;int&gt; UpdateExtendedTriggerProperties(conn, trigger, state, jobDetail, ct)</code></li>
<li><code>ValueTask&lt;int&gt; DeleteExtendedTriggerProperties(conn, triggerKey, ct)</code></li>
<li><code>ValueTask&lt;TriggerPropertyBundle&gt; LoadExtendedTriggerProperties(conn, triggerKey, ct)</code></li>
<li><code>TriggerPropertyBundle ReadTriggerPropertyBundle(DbDataReader rs)</code></li>
</ul>
<p>Then:</p>
<ul>
<li><code>Initialize</code>은 기본 구현이 없으므로 delegate는 컨텍스트를 건너지 않고 시작 대신 첫 번째 문에서 실패할 수 없습니다.</li>
<li>1개의 기본 인터페이스 방법, 배치 <code>LoadExtendedTriggerProperties(conn, IReadOnlyCollection&lt;TriggerKey&gt;, ct)</code>, 루프는 단일 키 하중을 반복합니다. 테이블이 한 문장에서 페이지를 반환할 수 있는지 여부를 무시합니다.</li>
<li><code>TriggerPersistenceDelegateContext</code>는 <code>SchedulerName</code>, <code>TablePrefix</code> 및 <code>DbAccessor</code> (드라이버가 자체를 delegate : 명령 준비 및 매개 변수 바인딩)을 수행합니다. 모든 문에 <code>SCHED_NAME</code>를 삽입하고 테이블 접두사를 대체합니다.</li>
<li>지원하고, 마이그레이션 스크립트를 지원하는 모든 방언을 위한 DDL를 발송하십시오; 데이터베이스/README.md를 보십시오. <a href="https://github.com/quartznet/quartznet/blob/main/database/README.md">↗ database/README.md</a></li>
</ul>
<h2 id="registering-it">등록 방법</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseSqlServer(connectionString);
        s.UseTriggerPersistenceDelegate&lt;BusinessDayTriggerPersistenceDelegate&gt;();
    });
});</code></pre>
<ul>
<li><code>UseTriggerPersistenceDelegate(Func&lt;IServiceProvider, ITriggerPersistenceDelegate&gt;)</code>은 건설자가 서비스보다 값이 부족한 delegate를 위해 사용됩니다.</li>
<li>위임은 <code>ActivatorUtilities</code>: constructor 종속 작업과 매개변수 없는 constructor가 필요하지 않습니다.</li>
<li>등록은 무효합니다. 5개의 내장에 추가됩니다. 유형에 등록하면 두 번의 붕괴가 하나에 나옵니다.</li>
<li>드라이버 delegate는 <code>Initialize</code>을 시작으로 한 번 호출합니다. 저장소는 <code>StdAdoDelegate.Initialize</code>에 등록 된 위임을 통과하여 <code>TriggerPersistenceDelegateContext</code>를 각각 빌드하고 목록에 delegate를 추가하기 전에 호출합니다.</li>
</ul>
<blockquote class="warn">
<p>5개의 내장형 위임을 받은 뒤 먼저 상담하고, 첫 경기 우승을 합니다. 배송 트리거에서 파생되는 유형의 delegate는 <code>HasAdditionalProperties</code>이 무엇인지, 내장 된 것을 쇠퇴하면만 도달합니다.</p>
</blockquote>
<h2 id="what-else-a-custom-trigger-type-needs">다른 사용자 정의 트리거 유형의 요구</h2>
<ol>
<li><code>IOperableTrigger</code>: 공개 추상 <code>TriggerBase</code>에서 파생되며 <code>GetScheduleBuilder()</code>를 구현합니다.</li>
<li><code>IScheduleBuilder</code>: 저장소는 <code>TriggerBuilder.Create()…WithSchedule(bundle.ScheduleBuilder)</code>로 트리거를 재구성합니다.</li>
<li><code>HasAdditionalProperties</code>, 내장 트리거에서 파생 할 때. <code>TriggerBase</code>는 <code>public virtual bool HasAdditionalProperties =&gt; false</code>을 선언합니다. <code>true</code>를 돌려 내장 탈선이 떨어뜨립니다. 자체의 탈선이 없다면 저장소는 BLOB로 돌아갑니다.</li>
<li>BLOB 경로 및 작업 데이터 왕복에 대한 serializer.</li>
</ol>
<blockquote>
<p><strong>TIP</strong> 모든 5개의 선적된 실시는 subclassable 입니다: <code>SimpleTriggerImpl</code>, <code>CronTriggerImpl</code>, <code>CalendarIntervalTriggerImpl</code>, <code>DailyTimeIntervalTriggerImpl</code> 및 <code>RecurrenceTriggerImpl</code>. 한 곳에서는 가장 짧은 경로가 추가 된 것들 중 하나에 있습니다. 그 트리거의 내장 serializer에서 파생 된 serializer와 함께 쌍하십시오.</p>
</blockquote>
<pre data-lang="csharp"><code>public sealed class BusinessDayTriggerSerializer : TriggerSerializer&lt;BusinessDayTriggerImpl&gt;
{
    public override string TriggerTypeName =&gt; "BusinessDayTrigger";
    // CreateScheduleBuilder / SerializeFields / DeserializeFields
}</code></pre>
<pre data-lang="csharp"><code>s.UseSystemTextJsonSerializer(registry =&gt;
    registry.AddTriggerSerializer&lt;BusinessDayTriggerImpl&gt;(new BusinessDayTriggerSerializer()));</code></pre>
<ul>
<li>내장 serializers는 대중적이고 밀봉됩니다: derive, override <code>SerializeFields</code>/<code>DeserializeFields</code>는, 기초를 이렇게 붙박이 분야 저장한 모양을 지킵니다.</li>
<li><code>Quartz.Serialization.Newtonsoft</code>은 동일한 이름 (<code>NewtonsoftJsonSerializerRegistry.AddTriggerSerializer&lt;T&gt;(…)</code>를 통해 <code>UseNewtonsoftJsonSerializer(…)</code>)를 사용하므로 등록을 변경하여 사용자 정의 트리거 포트를 사용합니다.</li>
<li><code>JobDataMap</code>에 넣을 사용자 정의 값 타입은 Newtonsoft에서는 <code>AddJobDataValueType&lt;T&gt;()</code>로, <code>System.Text.Json</code>에서는 <code>q.AddJsonTypeInfoResolver(…)</code>로 선언합니다. 두 직렬화 도구 모두 쓰기 시점에 선언되지 않은 타입을 거부하고 필요한 메서드 이름을 알려 줍니다.</li>
</ul>
<blockquote class="warn">
<p>Callback을 가진 <code>UseSystemTextJsonSerializer(configure)</code>를 경고하는 것은 컨테이너에 게시되지 않는 <strong>per-scheduler</strong> 레지스트리를 사용합니다. 콜백이 없다면 컨테이너 전체 레지스트리가 읽습니다. 콜백에 등록 된 serializers는 HTTP 클라이언트에 알려줍니다.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong> <code>RAMJobStore</code>의 트리거 유형 신디미터는 단단한 부호를 갖춰진 스위치입니다; 주문 유형은 그것의 blob 분지에 떨어졌습니다. 즉 기억에 무해하지만 테스트가 메모리에 전달하고 데이터베이스에 대해 실패 할 수 있음을 의미합니다.</p>
</blockquote>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>새로운 데이터베이스에 대한 드라이버 Delegate — 다른 delegate seam <a href="#/quartz-4.x/how-tos/dialect-delegate">↗ 새 데이터베이스용 드라이버 델리게이트</a></li>
<li>자신의 작업 저장소 — 스토리지 모델 자체가 다를 때 <a href="#/quartz-4.x/how-tos/custom-job-store">↗ 작업 저장소 직접 만들기</a></li>
<li><a href="#/quartz-4.x/packages/system-text-json">JSON 직렬화</a> — 전체의 serializer 레지스트리</li>
</ul>
`,
  en: `<p>The ADO job store stores the five shipped trigger families. Your own trigger type, or a shipped one with
extra properties, needs an <code>ITriggerPersistenceDelegate</code> to write and read its schedule. Without one, the
whole trigger is serialized into <code>QRTZ_BLOB_TRIGGERS</code>: unqueryable, and tied to your type's shape.</p>
<h2 id="the-easy-path-simprop-triggers">The easy path: SIMPROP_TRIGGERS</h2>
<p><code>QRTZ_SIMPROP_TRIGGERS</code> is a generic side table: two strings, two ints, two longs, two decimals, two
booleans, a third string and a time zone id. If your schedule fits, derive from
<code>SimplePropertiesTriggerPersistenceDelegateBase</code> and write four members:</p>
<pre data-lang="csharp"><code>public sealed class BusinessDayTriggerPersistenceDelegate : SimplePropertiesTriggerPersistenceDelegateBase
{
    public override string GetHandledTriggerTypeDiscriminator() =&gt; "BUSDAY";

    public override bool CanHandleTriggerType(IOperableTrigger trigger)
        =&gt; trigger is BusinessDayTriggerImpl impl &amp;&amp; !impl.HasAdditionalProperties;

    protected override SimplePropertiesTriggerProperties GetTriggerProperties(IOperableTrigger trigger)
    {
        BusinessDayTriggerImpl t = (BusinessDayTriggerImpl) trigger;
        return new SimplePropertiesTriggerProperties
        {
            Int1 = t.SkipCount,
            Long1 = t.TimesTriggered,
            String1 = t.CalendarSystem,
            TimeZoneId = t.TimeZone.Id,
        };
    }

    protected override TriggerPropertyBundle GetTriggerPropertyBundle(SimplePropertiesTriggerProperties props)
    {
        BusinessDayScheduleBuilder schedule = BusinessDayScheduleBuilder.Create()
            .SkippingDays(props.Int1)
            .InCalendarSystem(props.String1!)
            .InTimeZone(TimeZones.FindById(props.TimeZoneId!));

        long timesTriggered = props.Long1;
        return new TriggerPropertyBundle(
            schedule,
            t =&gt; ((BusinessDayTriggerImpl) t).TimesTriggered = timesTriggered);
    }
}</code></pre>
<p>The base supplies the four SQL statements, parameter binding and the reader.</p>
<ul>
<li><code>Initialize(TriggerPersistenceDelegateContext)</code> is a plain, non-virtual <code>public void</code> that sets the
protected <code>TablePrefix</code>, <code>SchedulerName</code> and <code>DbAccessor</code>. Read those; do not override it.</li>
<li>The statements are <code>private const</code>, because they name every column the base binds.</li>
</ul>
<h3 id="the-columns">The columns</h3>
<table>
<thead>
<tr>
<th>Property</th>
<th>Column</th>
</tr>
</thead>
<tbody><tr>
<td><code>String1</code>, <code>String2</code>, <code>String3</code></td>
<td><code>STR_PROP_1..3</code></td>
</tr>
<tr>
<td><code>Int1</code>, <code>Int2</code></td>
<td><code>INT_PROP_1..2</code></td>
</tr>
<tr>
<td><code>Long1</code>, <code>Long2</code></td>
<td><code>LONG_PROP_1..2</code></td>
</tr>
<tr>
<td><code>Decimal1</code>, <code>Decimal2</code></td>
<td><code>DEC_PROP_1..2</code></td>
</tr>
<tr>
<td><code>Boolean1</code>, <code>Boolean2</code></td>
<td><code>BOOL_PROP_1..2</code> (through the dialect's boolean conversion)</td>
</tr>
<tr>
<td><code>TimeZoneId</code></td>
<td><code>TIME_ZONE_ID</code></td>
</tr>
</tbody></table>
<p>The schema is fixed; a family needing a fourth string cannot add a column.</p>
<blockquote>
<p><strong>TIP</strong>
<code>TIME_ZONE_ID</code> got its own column in 2.6; older rows keep the id in <code>String2</code>.
<code>CalendarIntervalTriggerPersistenceDelegate</code> implements that fallback; copy it if you have old rows.</p>
</blockquote>
<h3 id="the-discriminator">The discriminator</h3>
<p><code>GetHandledTriggerTypeDiscriminator()</code> returns the value written to <code>QRTZ_TRIGGERS.TRIGGER_TYPE</code> and used to
find the delegate on read. The column is <code>VARCHAR(8)</code>; keep it short and avoid <code>SIMPLE</code>, <code>CRON</code>, <code>CAL_INT</code>,
<code>DAILY_I</code>, <code>RECUR</code> and <code>BLOB</code>.</p>
<h3 id="triggerpropertybundle-and-applystate">TriggerPropertyBundle and applyState</h3>
<p>A trigger is rebuilt through <code>TriggerBuilder</code>, which has no runtime counters. The second constructor
parameter restores them:</p>
<pre data-lang="csharp"><code>new TriggerPropertyBundle(scheduleBuilder, t =&gt; ((MyTriggerImpl) t).TimesTriggered = timesTriggered);</code></pre>
<p>With no state beyond the schedule, pass <code>null</code> or use the one-argument constructor (as the cron delegate
does). The store applies the fire state, then your applier, then the routing state.</p>
<h2 id="the-full-path-your-own-table">The full path: your own table</h2>
<p>Implement <code>ITriggerPersistenceDelegate</code> when the generic columns do not fit:</p>
<ul>
<li><code>void Initialize(TriggerPersistenceDelegateContext context)</code></li>
<li><code>bool CanHandleTriggerType(IOperableTrigger trigger)</code></li>
<li><code>string GetHandledTriggerTypeDiscriminator()</code></li>
<li><code>ValueTask&lt;int&gt; InsertExtendedTriggerProperties(conn, trigger, state, jobDetail, ct)</code></li>
<li><code>ValueTask&lt;int&gt; UpdateExtendedTriggerProperties(conn, trigger, state, jobDetail, ct)</code></li>
<li><code>ValueTask&lt;int&gt; DeleteExtendedTriggerProperties(conn, triggerKey, ct)</code></li>
<li><code>ValueTask&lt;TriggerPropertyBundle&gt; LoadExtendedTriggerProperties(conn, triggerKey, ct)</code></li>
<li><code>TriggerPropertyBundle ReadTriggerPropertyBundle(DbDataReader rs)</code></li>
</ul>
<p>Then:</p>
<ul>
<li><code>Initialize</code> has <strong>no default implementation</strong>, so a delegate cannot skip the context and fail at its
first statement instead of at startup.</li>
<li>The one default interface method, the batch
<code>LoadExtendedTriggerProperties(conn, IReadOnlyCollection&lt;TriggerKey&gt;, ct)</code>, loops the single-key overload.
Override it if your table can return a page in one statement.</li>
<li><code>TriggerPersistenceDelegateContext</code> carries <code>SchedulerName</code>, <code>TablePrefix</code> and <code>DbAccessor</code> (the driver
delegate itself: command preparation and parameter binding). Bind <code>SCHED_NAME</code> in every statement and
substitute the table prefix.</li>
<li>Ship DDL for every dialect you support, and a migration script; see
<a href="https://github.com/quartznet/quartznet/blob/main/database/README.md">database/README.md</a>.</li>
</ul>
<h2 id="registering-it">Registering it</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseSqlServer(connectionString);
        s.UseTriggerPersistenceDelegate&lt;BusinessDayTriggerPersistenceDelegate&gt;();
    });
});</code></pre>
<ul>
<li><code>UseTriggerPersistenceDelegate(Func&lt;IServiceProvider, ITriggerPersistenceDelegate&gt;)</code> is for a delegate
whose constructor takes values rather than services.</li>
<li>Delegates are built with <code>ActivatorUtilities</code>: constructor dependencies work, and no parameterless
constructor is needed.</li>
<li>Registration is <em>enumerable</em>: yours is added to the five built-ins. Registering a type twice collapses to
one.</li>
<li>The <em>driver delegate</em> calls <code>Initialize</code>, once at startup: the store passes the registered delegates to
<code>StdAdoDelegate.Initialize</code>, which builds a <code>TriggerPersistenceDelegateContext</code> for each and calls it before
adding the delegate to its list.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Ordering
The five built-in delegates are consulted <strong>first</strong>, and the first match wins. A delegate for a type deriving
from a shipped trigger is reached only if the built-in one declines it, which is what
<code>HasAdditionalProperties</code> is for.</p>
</blockquote>
<h2 id="what-else-a-custom-trigger-type-needs">What else a custom trigger type needs</h2>
<ol>
<li><strong>An <code>IOperableTrigger</code></strong>: derive from the public abstract <code>TriggerBase</code> and implement
<code>GetScheduleBuilder()</code>.</li>
<li><strong>An <code>IScheduleBuilder</code></strong>: the store rebuilds a trigger as
<code>TriggerBuilder.Create()…WithSchedule(bundle.ScheduleBuilder)</code>.</li>
<li><strong><code>HasAdditionalProperties</code>, when deriving from a built-in trigger.</strong> <code>TriggerBase</code> declares
<code>public virtual bool HasAdditionalProperties =&gt; false</code>. Return <code>true</code> so the built-in delegate declines
your trigger; with no delegate of your own, the store falls back to a BLOB.</li>
<li><strong>A serializer</strong>, for the BLOB path and job-data round-tripping.</li>
</ol>
<blockquote>
<p><strong>TIP</strong> 
All five shipped implementations are subclassable: <code>SimpleTriggerImpl</code>, <code>CronTriggerImpl</code>,
<code>CalendarIntervalTriggerImpl</code>, <code>DailyTimeIntervalTriggerImpl</code> and <code>RecurrenceTriggerImpl</code>. Deriving from one
is the shortest route to one of those with something added; pair it with a serializer derived from that
trigger's built-in serializer.</p>
</blockquote>
<pre data-lang="csharp"><code>public sealed class BusinessDayTriggerSerializer : TriggerSerializer&lt;BusinessDayTriggerImpl&gt;
{
    public override string TriggerTypeName =&gt; "BusinessDayTrigger";
    // CreateScheduleBuilder / SerializeFields / DeserializeFields
}</code></pre>
<pre data-lang="csharp"><code>s.UseSystemTextJsonSerializer(registry =&gt;
    registry.AddTriggerSerializer&lt;BusinessDayTriggerImpl&gt;(new BusinessDayTriggerSerializer()));</code></pre>
<ul>
<li>The built-in serializers are public and unsealed: derive, override <code>SerializeFields</code> / <code>DeserializeFields</code>,
and call the base so the built-in fields keep their stored shape.</li>
<li><code>Quartz.Serialization.Newtonsoft</code> uses the same names (<code>NewtonsoftJsonSerializerRegistry.AddTriggerSerializer&lt;T&gt;(…)</code>
through <code>UseNewtonsoftJsonSerializer(…)</code>), so a custom trigger ports by changing the registration.</li>
<li>Job data differs: declare your own value type inside a <code>JobDataMap</code> with <code>AddJobDataValueType&lt;T&gt;()</code> for
Newtonsoft and <code>q.AddJsonTypeInfoResolver(…)</code> for System.Text.Json. Both refuse an undeclared type at <em>write</em>
time, naming the method.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>UseSystemTextJsonSerializer(configure)</code> with a callback uses a <strong>per-scheduler</strong> registry not published to
the container; with no callback it reads the container-wide registry. Serializers registered in the callback
are unknown to the HTTP client.</p>
</blockquote>
<blockquote>
<p><strong>TIP</strong>
<code>RAMJobStore</code>'s trigger-type discriminator is a hard-coded switch; custom types fall to its blob branch. That
is harmless in memory, but means a test can pass in memory and fail against a database.</p>
</blockquote>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/dialect-delegate">A Driver Delegate for a New Database</a> — the other delegate seam</li>
<li><a href="#/quartz-4.x/how-tos/custom-job-store">A Job Store of Your Own</a> — when the storage model itself is different</li>
<li><a href="#/quartz-4.x/packages/system-text-json">JSON Serialization</a> — the serializer registry in full</li>
</ul>
`
})
