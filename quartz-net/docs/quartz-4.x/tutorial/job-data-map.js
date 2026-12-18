// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/job-data-map", {
  ko: `<p><a href="#/quartz-4.x/tutorial/more-about-jobs">작업 자세히 보기</a>에서 소개한 <code>JobDataMap</code>의 전체 레퍼런스입니다. 병합 우선순위, 타입별 접근자, <code>PutAsString</code> 형식, 영구 저장 방식과 저장에서 제외할 항목을 다룹니다.</p>
<h2 id="two-maps-and-a-merge">두 맵의 병합</h2>
<table>
<thead>
<tr>
<th>맵</th>
<th>함께 저장되는 대상</th>
<th>용도</th>
</tr>
</thead>
<tbody><tr>
<td><code>IJobDetail.JobDataMap</code></td>
<td>작업</td>
<td>작업을 실행하는 모든 트리거가 공유하는 값</td>
</tr>
<tr>
<td><code>ITrigger.JobDataMap</code></td>
<td>트리거</td>
<td>여러 트리거가 각기 다른 입력으로 하나의 작업을 실행할 때 사용</td>
</tr>
</tbody></table>
<p><code>IJobExecutionContext.MergedJobDataMap</code>은 작업의 맵 위에 트리거의 맵을 덮어쓴 결과입니다. 같은 키가 있으면 트리거의 값이 우선합니다. 실행마다 처음 필요할 때 한 번만 생성됩니다. 작업은 이 맵에서 데이터를 읽어야 합니다.</p>
<pre data-lang="csharp"><code>public sealed class ReportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobDataMap data = context.MergedJobDataMap;
        string region = data.GetString("region")!;
        int lookbackDays = data.GetInt("lookbackDays");
        // ...

        return default;
    }
}</code></pre>
<p>병합된 맵은 해당 실행에만 쓰는 복사본입니다. 여기에 쓴 값은 작업 자체의 맵에 저장되지 않습니다. 실행 간에 상태를 유지하려면 작업에 <a href="#/quartz-4.x/tutorial/job-data-map#persisting-changes-across-fires">[PersistJobDataAfterExecution]</a>을 적용하고 작업 자체의 맵에 기록하세요.</p>
<blockquote class="warn">
<p>4.x에서 변경된 <strong>WARNING</strong> 스케줄러 컨텍스트는 더 이상 per-fire 맵으로 병합되지 않습니다. 3.x <code>context.MergedJobDataMap</code>에서는 <code>SchedulerContext</code>의 모든 것을 수행하므로 스케줄러 전체 키는 침묵적으로 작업의 키를 그림으로 만들 수 있거나 그림자가 될 수 있습니다. 병합은 이제 트리거와 아무것도 다른 일을; <code>context.Scheduler.Context</code>에서 스케줄러 넓은 값을 읽으십시오.</p>
</blockquote>
<h2 id="putting-values-in">Putting 값</h2>
<p><code>JobBuilder&lt;TJob&gt;</code>과 <code>TriggerBuilder&lt;TJob&gt;</code>는 동일한 3개의 <code>UsingJobData</code> 모양이 있습니다:</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;ReportJob&gt;()
    .WithIdentity("nightly", "reports")
    .UsingJobData("region", "emea")                     // key and value
    .UsingJobData(j =&gt; j.LookbackDays, 30)              // name the property, not the key
    .UsingJobData(existingMap)                          // merge a whole map in
    .Build();</code></pre>
<p><code>UsingJobData(j =&gt; j.LookbackDays, 30)</code>은 속성의 이름을 키와 그 유형의 값을 사용하므로 이름이나 유형 변경은 실행 시간에 침묵의 노-op 대신 컴파일 오류입니다. 그것은 재산 주입과 쌍. <a href="#/quartz-4.x/tutorial/job-data-map#property-injection-the-other-read-side">↗ 속성 주입 다른 읽기 측면</a></p>
<p>단일 실행에 대한 데이터는 트리거가 필요하지 않습니다.</p>
<pre data-lang="csharp"><code>await scheduler.TriggerJob(jobKey, new JobDataMap { ["reason"] = "manual re-run" }, cancellationToken);</code></pre>
<h2 id="the-read-side-typed-accessors">읽는 측면 유형의 액세스자</h2>
<p><code>JobDataMap</code>는 <code>IDictionary&lt;string, object?&gt;</code>를 구현합니다. 색인기, <code>TryGetValue</code>, <code>ContainsKey</code>, <code>Remove</code>, <code>Count</code>, <code>Keys</code>, <code>Values</code>, <code>Clear</code>, <code>ContainsValue</code> 및 <code>IsEmpty</code>. 또한 17 형 액세스가 있으며 <code>DataMapExtensions</code>의 확장 멤버로서 동일한 방법을 읽는 두 가족에서.</p>
<h3 id="the-seven-named-types">7 개의 이름</h3>
<table>
<thead>
<tr>
<th>가족</th>
<th>이름 *</th>
<th>미싱 또는 읽을 수없는 값</th>
</tr>
</thead>
<tbody><tr>
<td>독자를 던지고</td>
<td><code>GetInt</code>, <code>GetLong</code>, <code>GetFloat</code>, <code>GetDouble</code>, <code>GetBoolean</code>, <code>GetString</code>, <code>GetDateTimeOffset</code></td>
<td>던지기</td>
</tr>
<tr>
<td>독자를 시험합니다.</td>
<td><code>TryGetInt</code>, <code>TryGetLong</code>, <code>TryGetFloat</code>, <code>TryGetDouble</code>, <code>TryGetBoolean</code>, <code>TryGetString</code>, <code>TryGetDateTimeOffset</code></td>
<td><code>false</code>을 반환합니다.</td>
</tr>
</tbody></table>
<p>각 값은 자체 타입 또는 invariant-culture 문자열로 허용한다.</p>
<ol>
<li>저장 유형이 일치한 첫 번째 설명입니다.</li>
<li>문자열을 <code>CultureInfo.InvariantCulture</code>로 파싱합니다.</li>
<li>다른 저장된 유형은 <code>Convert</code> semantics로 뒤떨어졌습니다.</li>
</ol>
<p><code>30</code>을 <code>int</code> 또는 <code>"30"</code>로 보관한 경우 동일한 작업 코드가 작동합니다.</p>
<p><code>GetString</code>는 누락된 키에 던져 대신 <code>string?</code>를 반환합니다. 다른 사람은 던집니다. 키가 선택되었을 때 <code>TryGet…</code> 양식을 사용하십시오. 네이터 양식은 더 빠릅니다.</p>
<h3 id="the-three-generic-readers-for-every-other-type">세 가지 일반적인 리더, 다른 유형에 대 한</h3>
<p>7가지 이름을 입력하면 (<code>Guid</code>, <code>TimeSpan</code>, <code>decimal</code>, <code>DateOnly</code>, enum, 또는 자신의 클래스), 일반 리더를 사용합니다.</p>
<table>
<thead>
<tr>
<th>Accessor</th>
<th>입력이 누락되었습니다</th>
<th><code>T</code>로 읽을 수 있는 Entry</th>
<th><code>T</code>로 읽을 수 있는 Entry</th>
</tr>
</thead>
<tbody><tr>
<td><code>TryGet&lt;T&gt;(key, out T value)</code></td>
<td><code>false</code></td>
<td><code>false</code></td>
<td><code>true</code>, 값</td>
</tr>
<tr>
<td><code>Get&lt;T&gt;(key)</code></td>
<td><code>KeyNotFoundException</code></td>
<td><code>InvalidCastException</code> naming 두 가지 유형</td>
<td>이름 *</td>
</tr>
<tr>
<td><code>GetValueOrDefault&lt;T&gt;(key, defaultValue)</code></td>
<td><code>defaultValue</code></td>
<td><code>defaultValue</code></td>
<td>이름 *</td>
</tr>
</tbody></table>
<p>"읽을 수 있는"는 뜻합니다: 저장한 유형 첫째로, 그 후에 각 유형 <code>PutAsString</code> 쓰기를 위한 invariant 끈 모양 및 이름, case-insensitively에 의해 enum. <code>Get&lt;Guid&gt;("batchId")</code>는 문자열로 저장 <code>Guid</code>를 읽습니다. <code>Get&lt;TimeSpan&gt;("window")</code>는 <code>"06:00:00"</code>를 읽고 <code>Get&lt;DayOfWeek&gt;("day")</code>는 <code>"Monday"</code>을 읽습니다. Quartz 문자열 형식이 없는 타입은, 자신의 클래스와 같은 일반 타입의 테스트입니다.</p>
<pre data-lang="csharp"><code>// False when the entry is missing and when it holds something else.
if (data.TryGet&lt;ReportOptions&gt;("options", out ReportOptions? options))
{
    // ...
}

// Throws KeyNotFoundException for a missing entry, InvalidCastException for a wrong one -
// the two mistakes told apart, where TryGet answers false to both.
ReportOptions required = data.Get&lt;ReportOptions&gt;("options");

// Neither throws nor distinguishes: missing and wrong-typed both give the fallback.
ReportOptions effective = data.GetValueOrDefault("options", new ReportOptions());</code></pre>
<ul>
<li><code>Get&lt;T&gt;</code>을 사용하면 입력이 필요합니다. 잘못된 한 번에 누락 된 항목을 알려줍니다.</li>
<li>잘못 입력된 키가 눈에 띄는 <code>GetValueOrDefault&lt;T&gt;</code>을 사용하지 마십시오. 그것은 모두에 대한 낙하를 반환합니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> <code>SchedulerContext</code>은 동일한 독자가 있습니다. <code>PutAsString</code> 작가는 <code>JobDataMap</code>에 속합니다.</p>
</blockquote>
<blockquote class="warn">
<p>4.x <code>Get*Value</code> / <code>Get*ValueFromString</code> 액세스기 쌍에 변경된 경고는 사라지고, 그래서 무효 getters (<code>GetNullableInt</code> 및 친구)입니다. 유형 당 1개의 <code>Get…</code>/<code>TryGet…</code> 쌍은 둘 다 대체합니다. Accessors는 <code>StringKeyDirtyFlagMap</code>에서 <code>DirtyFlagMap</code>과 함께 내부가 움직여졌습니다. 호출 사이트는 변경되지 않습니다 (<code>map.GetString(…)</code> 여전히 컴파일), 하지만 아무것도 오래된 유형 이름을 입력해야, <code>Quartz.Util</code> 네임스페이스가 사라.</p>
<p>더 적은 일반적인 이름의 accessors는 이제 coercion을하는 <code>Get&lt;T&gt;</code>가되었습니다.</p>
<table>
<thead>
<tr>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetGuid</code></td>
<td><code>Get&lt;Guid&gt;</code></td>
</tr>
<tr>
<td><code>GetTimeSpan</code></td>
<td><code>Get&lt;TimeSpan&gt;</code></td>
</tr>
<tr>
<td><code>GetDecimal</code></td>
<td><code>Get&lt;decimal&gt;</code></td>
</tr>
<tr>
<td><code>GetChar</code></td>
<td><code>Get&lt;char&gt;</code></td>
</tr>
<tr>
<td><code>GetDateTime</code></td>
<td><code>Get&lt;DateTime&gt;</code></td>
</tr>
<tr>
<td><code>GetDateOnly</code></td>
<td><code>Get&lt;DateOnly&gt;</code></td>
</tr>
<tr>
<td><code>GetTimeOnly</code></td>
<td><code>Get&lt;TimeOnly&gt;</code></td>
</tr>
<tr>
<td><code>GetEnum&lt;T&gt;</code></td>
<td><code>Get&lt;T&gt;</code></td>
</tr>
</tbody></table>
<p>각 <code>TryGet…</code>은 마찬가지로 변경됩니다. 읽음은 문자열 형식 <code>PutAsString</code> 쓰기를 포함하여 변경되지 않습니다.</p>
</blockquote>
<h2 id="storing-values-as-strings">문자열로 Storing 값</h2>
<p><code>PutAsString</code>은 어떤 저장소이 계속 될 수있는 형태로 값을 작성합니다.</p>
<pre data-lang="csharp"><code>JobDataMap data = new();
data.PutAsString("runAt", DateTimeOffset.UtcNow);   // "O": 2026-08-22T09:15:00.0000000+00:00
data.PutAsString("window", TimeSpan.FromHours(6));  // invariant "06:00:00"
data.PutAsString("batchId", Guid.NewGuid());
data.PutAsString("lookbackDays", 30);               // any IFormattable</code></pre>
<table>
<thead>
<tr>
<th>오버로드</th>
<th>글</th>
</tr>
</thead>
<tbody><tr>
<td><code>PutAsString(string, DateTime)</code></td>
<td>라운드 트랙 <code>"O"</code>, invariant</td>
</tr>
<tr>
<td><code>PutAsString(string, DateTimeOffset)</code></td>
<td>라운드 트랙 <code>"O"</code>, invariant</td>
</tr>
<tr>
<td><code>PutAsString(string, DateOnly)</code></td>
<td><code>"O"</code> 라운드 트랙 설명 : <code>yyyy-MM-dd</code>.</td>
</tr>
<tr>
<td><code>PutAsString(string, TimeOnly)</code></td>
<td>라운드 트랙 <code>"O"</code></td>
</tr>
<tr>
<td><code>PutAsString(string, TimeSpan)</code></td>
<td>invariant 기본 형식</td>
</tr>
<tr>
<td><code>PutAsString(string, Guid)</code></td>
<td>invariant 기본 형식</td>
</tr>
<tr>
<td><code>PutAsString(string, bool)</code></td>
<td>invariant 기본 형식</td>
</tr>
<tr>
<td><code>PutAsString(string, char)</code></td>
<td>invariant 기본 형식</td>
</tr>
<tr>
<td><code>PutAsString&lt;T&gt;(string, T) where T : IFormattable</code></td>
<td>invariant, 기본 형식</td>
</tr>
</tbody></table>
<p>각 값은 해당 접근자로 원래 값까지 복원할 수 있습니다. <code>PutAsString("runAt", offset)</code> 뒤에 <code>GetDateTimeOffset("runAt")</code>을 호출하면 같은 시각과 오프셋을 반환합니다. <code>Get&lt;DateTime&gt;</code>은 왕복 변환 방식으로 해석하므로 <code>"O"</code> 형식으로 기록한 <code>DateTime</code>은 불명확한 로컬 시간으로 바뀌지 않고 원래 <code>Kind</code>를 유지합니다. <code>Get&lt;Guid&gt;</code>, <code>Get&lt;TimeSpan&gt;</code>, <code>Get&lt;DateOnly&gt;</code>, <code>Get&lt;TimeOnly&gt;</code>도 <code>PutAsString</code>이 기록한 값을 읽습니다.</p>
<h2 id="why-string-safe-storage-matters">왜 문자열 안전 스토리지 문제 설명</h2>
<p>persistent 저장소는 serializer를 통해 작업 데이터를 다시 읽거나 문자열 모드로 문자열을 읽습니다.</p>
<p>serializer. 기본적으로 persistent 저장소는 전체지도를 직렬화합니다.</p>
<ul>
<li>모든 값은 구성 된 serializer에 의해 serializable이어야합니다.</li>
<li>새로운 버전으로 변경된 형태가 읽을 수 있어야 하는 값. 저장 옵션 클래스의 이름이 붙은 속성은 다음 실행에서 작업을 던지고, 아마도 배포 후 달. 표준 프레임워크 유형은 안전합니다; 당신의 자신의 유형은 버전의 약속입니다.</li>
<li>지속 가능한 저장소은 유형의 액세스 커버 (<code>string</code>, <code>bool</code>, <code>char</code>, 숫자 유형, <code>DateTime</code>, <code>DateTimeOffset</code>, <code>TimeSpan</code>, <code>Guid</code>, <code>DateOnly</code>, <code>TimeOnly</code> 및 ENums) 플러스 <code>Dictionary&lt;string, string&gt;</code>을 허용합니다. 작업이 저장될 때 다른 것을 거부합니다. 대신 blob를 작성하는 대신 나중에로드하지 못합니다.</li>
<li>serializers는 동일한 세트를 거부하고 동일한 방법을 작성합니다. 따라서 그들 사이에서 전환 할 수 있습니다.</li>
<li>문자열 맵의 항목은 <code>$type</code> 이름을 사용할 수 없습니다. Json.NET은 값의 유형을 작성하고, 두 독자는 메타 데이터로 가져다 주므로, 아래의 항목과지도가 거부됩니다.</li>
</ul>
<p>자신의 유형을 저장하려면, 중 하나를 수행:</p>
<ul>
<li><code>q.AddJsonTypeInfoResolver(…)</code>과 기본 serializer (매트 또는 네이티브 AOT 출판 필요)에 대한 선언;</li>
<li>Newtonsoft serializer에 <code>NewtonsoftJsonSerializerRegistry.AddJobDataValueType&lt;T&gt;()</code>로 선언하십시오;</li>
<li>그것을 직접 일관되게하고 문자열을 저장합니다.</li>
</ul>
<p>선언된 유형은 직렬화기로만 읽고, 그래서 문자열은 휴대용 선택입니다.</p>
<p><strong>String mode.</strong> <code>AdoJobStoreOptions.StoreJobDataAsStrings</code> (flat key <code>quartz.jobStore.useProperties</code>)는 serialized blob 대신 name/value string 쌍으로 맵을 저장합니다. 다른 저장소 옵션은 구성 참조에 있습니다. <a href="#/quartz-4.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<pre data-lang="csharp"><code>q.UsePersistentStore(s =&gt;
{
    s.UseSqlServer(connectionString);
    s.ConfigureStore(o =&gt; o.StoreJobDataAsStrings = true);
});</code></pre>
<p>그것은 버전 문제 제거하고 쿼리 도구에서 <code>QRTZ_JOB_DETAILS.JOB_DATA</code> 읽기 할 수 있습니다. 규칙: 모든 값은 문자열이어야 합니다. <code>DateTimeOffset</code>로 작업하는 것은 문자열 모드에 실패합니다. <code>PutAsString</code>로 값을 작성; accessors는 모드에 동일한 방법을 읽습니다.</p>
<blockquote>
<p>프로젝트의 시작에 <strong>TIP</strong> Turn <code>StoreJobDataAsStrings</code>, 중간에 아닙니다. 테이블 손에 이미 데이터에 전환하고 문자열로 숫자와 불린을 작업하고 <code>Dictionary&lt;string, string&gt;</code> 읽을 수없는지도를 나타낸다. <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">문자열로 작업 데이터를 저장합니다.</a></p>
</blockquote>
<h2 id="property-injection-the-other-read-side">속성 주입 다른 읽기 측면</h2>
<p>작업이 병합 된지도에서 키와 같은 설정 가능한 속성이 있다면, <code>Execute</code> 실행 전에 기본 작업 공장 세트 :</p>
<pre data-lang="csharp"><code>public sealed class ReportJob : IJob
{
    public string Region { get; set; } = "";
    public int LookbackDays { get; set; }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Region and LookbackDays are already set

        return default;
    }
}</code></pre>
<ul>
<li>변환은 액세스자 규칙을 따릅니다: 지도에서 <code>"30"</code>는 <code>int LookbackDays</code>를 놓습니다.</li>
<li>매치 속성이 없거나 변환 할 수없는 값이 없다면 <code>PropertySettingJobFactory.PropertyMismatchBehavior</code> : <code>Ignore</code>, <code>Warn</code> 또는 <code>Throw</code>로 처리됩니다. <code>Warn</code>을 개발; 그렇지 않으면 속성은 기본적으로 침묵하게 유지.</li>
<li><code>UsingJobData(j =&gt; j.LookbackDays, 30)</code>은 일치 쓰기 측입니다: 재산을 이름, 열쇠를 얻으십시오.</li>
</ul>
<h2 id="a-typed-input-the-third-read-side">입력된 입력 세 번째 읽기 측면</h2>
<p>데이터가 하나의 페이로드 (메시, 명령, 이벤트)가 <code>IJob&lt;TInput&gt;</code>로 입력 할 수 있는지 여부를 확인합니다. 페이로드는 매개 변수로 도착합니다.</p>
<pre data-lang="csharp"><code>public sealed record SendEmail(string To, string Subject);

public sealed class SendEmailJob : IJob&lt;SendEmail&gt;
{
    public ValueTask Execute(IJobExecutionContext context, SendEmail input, CancellationToken cancellationToken = default)
    {
        // input.To, input.Subject - no keys, no accessors, no casts
        return default;
    }
}

public static class TypedInputScheduling
{
    public static async ValueTask Schedule(IScheduler scheduler, CancellationToken cancellationToken)
    {
        await scheduler.ScheduleJob(
            JobBuilder.Create&lt;SendEmailJob&gt;()
                .WithIdentity("welcome", "email")
                .Build(),
            TriggerBuilder.Create&lt;SendEmailJob&gt;()
                .WithIdentity("welcome-3401", "email")
                .StartNow()
                .UsingInput(new SendEmail("someone@example.org", "Welcome"))
                .Build(),
            cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li><code>UsingInput</code>은 <code>JobBuilder&lt;TJob&gt;</code>, <code>TriggerBuilder&lt;TJob&gt;</code> 및 <code>AddJob</code> 및 <code>AddTrigger</code> 구성자에 있습니다. 입력을 선언하는 작업에만 제공됩니다. 다른 작업에서 사용하려면 컴파일 오류입니다.</li>
<li>값은 일반 <code>JobDataMap</code>에 저장되어 있는 지정된 키 <code>SchedulerConstants.JobInput</code>(<code>QRTZ_JOB_INPUT</code>). 스케줄러는 작업이나 트리거가 저장될 때 문자열로 직렬화하여 <code>StoreJobDataAsStrings</code>, serializer의 유형 체크, blob 열 및 HTTP API를 생존합니다.</li>
<li>트리거에 입력은 작업에 입력을 무시합니다.</li>
<li>4.7에서 <code>scheduler.TriggerJob(jobKey, input)</code>은 입력으로 저장 된 유형의 작업을 실행합니다. One-Off 작업을 참조하십시오. <a href="#/quartz-4.x/how-tos/one-off-job#a-stored-typed-job-run-now">↗ 저장된 유형의 작업을 설명하고, 지금 실행합니다</a></li>
<li><code>IJob&lt;TInput&gt;</code>이 아닌 작업은 <code>context.GetInput&lt;SendEmail&gt;()</code>로 페이로드를 읽을 수 있으며 <code>null</code>를 반환하면 아무도 없습니다.</li>
<li>입력이 누락된 <code>IJob&lt;TInput&gt;</code>은 기본 탑재량에서 실행중인 키 대신 <code>SchedulerException</code>로 묶음이 실패합니다.</li>
<li><strong>입력 유형은 인수에서 inferred.</strong> 기본 타입으로 <code>payload</code>이 저장되어 기본 타입으로 읽습니다. 정적 유형이 의미하지 않는 한 타입 인수를 전달하십시오. <code>UsingInput&lt;SendEmailJob, SendEmail&gt;(payload)</code>.</li>
<li><strong>트리거에 per-firing 입력을 넣어.</strong> <code>[PersistJobDataAfterExecution]</code> 작업은 모든 서류를 받은 후 자체지도를 복원하므로 작업에 입력은 각 시간을 기록합니다. 그것은 무해합니다, 이미 문자열이기 때문에.</li>
</ul>
<p>스케줄러의 <code>IJobInputSerializer</code>은 페이로드를 작성합니다. <code>SystemTextJsonJobInputSerializer</code>에 기본적으로; <a href="#/quartz-4.x/packages/system-text-json">JSON 직렬화</a>를 참조하십시오. 트리밍 또는 네이티브-AOT 애플리케이션은 <code>q.AddJsonTypeInfoResolver(…)</code>로 페이로드 유형의 선언을 통해 작업 데이터 값 유형을 선언합니다. 출판 트림과 네이티브 AOT를 참조하십시오. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">↗ 자신의 작업 데이터와 입력 유형에 대한 Declare</a></p>
<h2 id="persisting-changes-across-fires">불에 따라 지속되는 변화</h2>
<p>기본적으로 작업의 저장된지도가 한 번 작성하고 많은 시간을 읽습니다. <code>[PersistJobDataAfterExecution]</code> 작업의 자신의 <code>JobDataMap</code>가 모든 실행 후 저장되므로 카운터 또는 워터 마크가 살아남을 수 있습니다.</p>
<pre data-lang="csharp"><code>[PersistJobDataAfterExecution]
[DisallowConcurrentExecution]
public sealed class IncrementalSyncJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobDataMap data = context.JobDetail.JobDataMap;
        data.PutAsString("lastSyncedAt", DateTimeOffset.UtcNow);
        return default;
    }
}</code></pre>
<p>항상 <code>[DisallowConcurrentExecution]</code>을 추가합니다. 그것없이, 두 개의 서류는 동일한지도를 읽고, 두 개의 쓰기, 하나의 쓰기가 손실됩니다.</p>
<p>맵 트랙 변경 및 변경 될 때만 작성됩니다. 맵을 작성하기 위해 저장 된 객체로 인스위치 변경과 같은 잘 알려진 키를 설정하지 않았다 :</p>
<pre data-lang="csharp"><code>data[SchedulerConstants.ForceJobDataMapDirty] = "true";</code></pre>
<h2 id="thread-safety">스레드 안전 설명</h2>
<p><code>JobDataMap</code>은 실 안전하지 않습니다. <code>[DisallowConcurrentExecution]</code>없이 작업은 한 번에 실행하는 여러 개의 서류가있을 수 있으며 저장 <code>IJobDetail</code>의지도를 공유합니다. 동시 읽는 것은 벌금입니다; 자체로 동시 뛰을 수 있는 일에 그것을 바꾸지 마십시오.</p>
<p>각 실행는 그것의 자신의 <code>MergedJobDataMap</code>를, 그래서 per-execution 자료 고립됩니다 얻습니다.</p>
<h2 id="what-does-not-belong-in-job-data">작업 데이터에 속하지 않는 것이 무엇인지</h2>
<p>작업 데이터는 내구성이 있습니다. 영구 저장소에 <code>QRTZ_JOB_DETAILS.JOB_DATA</code> 및 <code>QRTZ_TRIGGERS.JOB_DATA</code>, 모든 백업에서, 화려한 역사에서, 그리고 대쉬보드 및 HTTP API에서 누구 든 지 작업의 세부 사항을 읽을 수 있습니다. 계속하기:</p>
<ul>
<li><strong>Credentials, 토큰, 연결 문자열.</strong> 대신 컨테이너에 비밀을 등록합니다. 배송된 <code>SendMailJob</code>은 다음과 같습니다. 옵션 유형은 사용자 이름이나 비밀번호 필드가 없습니다. SMTP가 작업 데이터를 파악하고, 패턴은 비밀을 필요로하는 작업에 적용됩니다. <a href="#/quartz-4.x/packages/quartz-jobs#keep-the-smtp-credential-out-of-job-data">↗ SMTP 자격 증명을 작업 데이터에서 유지합니다</a></li>
<li>큰 지급량. 작업 데이터는 모든 실행에 읽고 <code>[PersistJobDataAfterExecution]</code> 아래에 모든 실행에 기록됩니다. 식별자를 저장하고 작업에 대한 페이로드를 태치.</li>
<li>라이브 객체. <code>DbConnection</code>, <code>HttpClient</code> 또는 로그거는 작업의 생성기를 통해 컨테이너에서 온다.</li>
</ul>
<p>작업 데이터는 다른 한 개의 예정된 인스턴스를 구별하는 입력에 대한 것입니다.</p>
`,
  en: `<p>The full reference for the <code>JobDataMap</code> introduced in <a href="#/quartz-4.x/tutorial/more-about-jobs">More About Jobs</a>: merge
precedence, the typed accessors, <code>PutAsString</code> formats, persistent storage, and what to keep out.</p>
<h2 id="two-maps-and-a-merge">Two maps and a merge</h2>
<table>
<thead>
<tr>
<th>Map</th>
<th>Stored with</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td><code>IJobDetail.JobDataMap</code></td>
<td>the job</td>
<td>the same for every trigger that fires it</td>
</tr>
<tr>
<td><code>ITrigger.JobDataMap</code></td>
<td>the trigger</td>
<td>several triggers drive one job with different inputs</td>
</tr>
</tbody></table>
<p><code>IJobExecutionContext.MergedJobDataMap</code> is the job's map with the trigger's map laid over it: for the
same key, <strong>the trigger wins</strong>. It is built lazily, once per firing. Jobs should read it:</p>
<pre data-lang="csharp"><code>public sealed class ReportJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobDataMap data = context.MergedJobDataMap;
        string region = data.GetString("region")!;
        int lookbackDays = data.GetInt("lookbackDays");
        // ...

        return default;
    }
}</code></pre>
<p>The merged map is a per-firing copy. Values written into it are not saved to the job's own map. To
persist state across fires, use
<a href="#/quartz-4.x/tutorial/job-data-map#persisting-changes-across-fires"><code>[PersistJobDataAfterExecution]</code></a> on the job's own map.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
The scheduler context is <strong>no longer merged into the per-fire map</strong>. In 3.x
<code>context.MergedJobDataMap</code> also carried everything in <code>SchedulerContext</code>, so a scheduler-wide key could
silently shadow a job's own key, or be shadowed by it. The merge is now job over trigger and nothing
else; read scheduler-wide values from <code>context.Scheduler.Context</code>.</p>
</blockquote>
<h2 id="putting-values-in">Putting values in</h2>
<p><code>JobBuilder&lt;TJob&gt;</code> and <code>TriggerBuilder&lt;TJob&gt;</code> have the same three <code>UsingJobData</code> shapes:</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;ReportJob&gt;()
    .WithIdentity("nightly", "reports")
    .UsingJobData("region", "emea")                     // key and value
    .UsingJobData(j =&gt; j.LookbackDays, 30)              // name the property, not the key
    .UsingJobData(existingMap)                          // merge a whole map in
    .Build();</code></pre>
<p><code>UsingJobData(j =&gt; j.LookbackDays, 30)</code> uses the property's name as the key and its type for the value,
so a rename or a type change is a compile error instead of a silent no-op at fire time. It pairs with
<a href="#/quartz-4.x/tutorial/job-data-map#property-injection-the-other-read-side">property injection</a>.</p>
<p>Data for a single firing does not need a trigger:</p>
<pre data-lang="csharp"><code>await scheduler.TriggerJob(jobKey, new JobDataMap { ["reason"] = "manual re-run" }, cancellationToken);</code></pre>
<h2 id="the-read-side-typed-accessors">The read side: typed accessors</h2>
<p><code>JobDataMap</code> implements <code>IDictionary&lt;string, object?&gt;</code>: indexer, <code>TryGetValue</code>, <code>ContainsKey</code>,
<code>Remove</code>, <code>Count</code>, <code>Keys</code>, <code>Values</code>, <code>Clear</code>, plus <code>ContainsValue</code> and <code>IsEmpty</code>. It also has 17 typed
accessors, as extension members on <code>DataMapExtensions</code>, in two families that read values the same way.</p>
<h3 id="the-seven-named-types">The seven named types</h3>
<table>
<thead>
<tr>
<th>Family</th>
<th>Members</th>
<th>Missing or unreadable value</th>
</tr>
</thead>
<tbody><tr>
<td>throwing readers</td>
<td><code>GetInt</code>, <code>GetLong</code>, <code>GetFloat</code>, <code>GetDouble</code>, <code>GetBoolean</code>, <code>GetString</code>, <code>GetDateTimeOffset</code></td>
<td>throws</td>
</tr>
<tr>
<td>try readers</td>
<td><code>TryGetInt</code>, <code>TryGetLong</code>, <code>TryGetFloat</code>, <code>TryGetDouble</code>, <code>TryGetBoolean</code>, <code>TryGetString</code>, <code>TryGetDateTimeOffset</code></td>
<td>returns <code>false</code></td>
</tr>
</tbody></table>
<p>Each accepts the value <strong>as its own type or as an invariant-culture string</strong>:</p>
<ol>
<li>the stored type is matched first;</li>
<li>a string is parsed with <code>CultureInfo.InvariantCulture</code>;</li>
<li>any other stored type falls back to <code>Convert</code> semantics.</li>
</ol>
<p>So the same job code works whether the store kept <code>30</code> as an <code>int</code> or as <code>"30"</code>.</p>
<p><code>GetString</code> returns <code>string?</code> instead of throwing on a missing key; the others throw. Use the <code>TryGet…</code>
form when the key is optional. Neither form is faster.</p>
<h3 id="the-three-generic-readers-for-every-other-type">The three generic readers, for every other type</h3>
<p>For a type the seven do not name (a <code>Guid</code>, a <code>TimeSpan</code>, a <code>decimal</code>, a <code>DateOnly</code>, an enum, or a class
of your own), use a generic reader:</p>
<table>
<thead>
<tr>
<th>Accessor</th>
<th>Entry missing</th>
<th>Entry unreadable as <code>T</code></th>
<th>Entry readable as <code>T</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>TryGet&lt;T&gt;(key, out T value)</code></td>
<td><code>false</code></td>
<td><code>false</code></td>
<td><code>true</code>, value out</td>
</tr>
<tr>
<td><code>Get&lt;T&gt;(key)</code></td>
<td><code>KeyNotFoundException</code></td>
<td><code>InvalidCastException</code> naming both types</td>
<td>the value</td>
</tr>
<tr>
<td><code>GetValueOrDefault&lt;T&gt;(key, defaultValue)</code></td>
<td><code>defaultValue</code></td>
<td><code>defaultValue</code></td>
<td>the value</td>
</tr>
</tbody></table>
<p>"Readable" means: the stored type first, then the invariant string form for every type <code>PutAsString</code>
writes, and an enum by name, case-insensitively. <code>Get&lt;Guid&gt;("batchId")</code> reads a <code>Guid</code> stored as a
string, <code>Get&lt;TimeSpan&gt;("window")</code> reads <code>"06:00:00"</code>, and <code>Get&lt;DayOfWeek&gt;("day")</code> reads <code>"Monday"</code>. A
type with no Quartz string form, such as your own class, is a plain type test.</p>
<pre data-lang="csharp"><code>// False when the entry is missing and when it holds something else.
if (data.TryGet&lt;ReportOptions&gt;("options", out ReportOptions? options))
{
    // ...
}

// Throws KeyNotFoundException for a missing entry, InvalidCastException for a wrong one -
// the two mistakes told apart, where TryGet answers false to both.
ReportOptions required = data.Get&lt;ReportOptions&gt;("options");

// Neither throws nor distinguishes: missing and wrong-typed both give the fallback.
ReportOptions effective = data.GetValueOrDefault("options", new ReportOptions());</code></pre>
<ul>
<li>Use <code>Get&lt;T&gt;</code> when the entry is required: it tells a missing entry from a wrong one.</li>
<li>Do not use <code>GetValueOrDefault&lt;T&gt;</code> where a mistyped key must be noticed: it returns the fallback for
both.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>
<code>SchedulerContext</code> has the same readers. The <code>PutAsString</code> writers belong to <code>JobDataMap</code> only, because
they take part in its change tracking.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
The <code>Get*Value</code> / <code>Get*ValueFromString</code> accessor pairs are gone, and so are the nullable getters
(<code>GetNullableInt</code> and friends). One <code>Get…</code>/<code>TryGet…</code> pair per type replaces both. The accessors also
moved off <code>StringKeyDirtyFlagMap</code>, which is internal now along with <code>DirtyFlagMap</code>. Call sites are
unchanged (<code>map.GetString(…)</code> still compiles), but nothing should name the old types, and the
<code>Quartz.Util</code> namespace is gone.</p>
<p>The less common named accessors became <code>Get&lt;T&gt;</code>, which now does the coercion:</p>
<table>
<thead>
<tr>
<th>3.x</th>
<th>4.x</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetGuid</code></td>
<td><code>Get&lt;Guid&gt;</code></td>
</tr>
<tr>
<td><code>GetTimeSpan</code></td>
<td><code>Get&lt;TimeSpan&gt;</code></td>
</tr>
<tr>
<td><code>GetDecimal</code></td>
<td><code>Get&lt;decimal&gt;</code></td>
</tr>
<tr>
<td><code>GetChar</code></td>
<td><code>Get&lt;char&gt;</code></td>
</tr>
<tr>
<td><code>GetDateTime</code></td>
<td><code>Get&lt;DateTime&gt;</code></td>
</tr>
<tr>
<td><code>GetDateOnly</code></td>
<td><code>Get&lt;DateOnly&gt;</code></td>
</tr>
<tr>
<td><code>GetTimeOnly</code></td>
<td><code>Get&lt;TimeOnly&gt;</code></td>
</tr>
<tr>
<td><code>GetEnum&lt;T&gt;</code></td>
<td><code>Get&lt;T&gt;</code></td>
</tr>
</tbody></table>
<p>Each <code>TryGet…</code> changed likewise. Reading is unchanged, including the string forms <code>PutAsString</code> writes.</p>
</blockquote>
<h2 id="storing-values-as-strings">Storing values as strings</h2>
<p><code>PutAsString</code> writes a value in a form any store can keep:</p>
<pre data-lang="csharp"><code>JobDataMap data = new();
data.PutAsString("runAt", DateTimeOffset.UtcNow);   // "O": 2026-08-22T09:15:00.0000000+00:00
data.PutAsString("window", TimeSpan.FromHours(6));  // invariant "06:00:00"
data.PutAsString("batchId", Guid.NewGuid());
data.PutAsString("lookbackDays", 30);               // any IFormattable</code></pre>
<table>
<thead>
<tr>
<th>Overload</th>
<th>Written as</th>
</tr>
</thead>
<tbody><tr>
<td><code>PutAsString(string, DateTime)</code></td>
<td>round-trip <code>"O"</code>, invariant</td>
</tr>
<tr>
<td><code>PutAsString(string, DateTimeOffset)</code></td>
<td>round-trip <code>"O"</code>, invariant</td>
</tr>
<tr>
<td><code>PutAsString(string, DateOnly)</code></td>
<td>round-trip <code>"O"</code>: <code>yyyy-MM-dd</code></td>
</tr>
<tr>
<td><code>PutAsString(string, TimeOnly)</code></td>
<td>round-trip <code>"O"</code></td>
</tr>
<tr>
<td><code>PutAsString(string, TimeSpan)</code></td>
<td>invariant default format</td>
</tr>
<tr>
<td><code>PutAsString(string, Guid)</code></td>
<td>invariant default format</td>
</tr>
<tr>
<td><code>PutAsString(string, bool)</code></td>
<td>invariant default format</td>
</tr>
<tr>
<td><code>PutAsString(string, char)</code></td>
<td>invariant default format</td>
</tr>
<tr>
<td><code>PutAsString&lt;T&gt;(string, T) where T : IFormattable</code></td>
<td>invariant, default format</td>
</tr>
</tbody></table>
<p>Each round-trips through the matching accessor. <code>PutAsString("runAt", offset)</code> then
<code>GetDateTimeOffset("runAt")</code> returns the same instant and offset. <code>Get&lt;DateTime&gt;</code> parses with round-trip
semantics, so a <code>DateTime</code> written as <code>"O"</code> keeps its original <code>Kind</code> instead of becoming an unspecified
local time. <code>Get&lt;Guid&gt;</code>, <code>Get&lt;TimeSpan&gt;</code>, <code>Get&lt;DateOnly&gt;</code> and <code>Get&lt;TimeOnly&gt;</code> read what <code>PutAsString</code>
wrote.</p>
<h2 id="why-string-safe-storage-matters">Why string-safe storage matters</h2>
<p>A persistent store reads job data back through the serializer or, in string mode, as strings.</p>
<p><strong>The serializer.</strong> By default a persistent store serializes the whole map.</p>
<ul>
<li>Every value must be serializable by the configured serializer.</li>
<li>A value whose type changes shape must stay readable by the new version. A renamed property on a stored
options class makes the job throw on its next fire, possibly months after the deploy. Standard framework
types are safe; your own types are a versioning commitment.</li>
<li>A persistent store accepts the types the accessors cover (<code>string</code>, <code>bool</code>, <code>char</code>, the numeric types,
<code>DateTime</code>, <code>DateTimeOffset</code>, <code>TimeSpan</code>, <code>Guid</code>, <code>DateOnly</code>, <code>TimeOnly</code> and enums) plus
<code>Dictionary&lt;string, string&gt;</code>. It refuses anything else when the job is stored, instead of writing a
blob that fails to load later.</li>
<li>Both serializers refuse the same set and write it the same way, so you can switch between them.</li>
<li>A string map's entries cannot use the name <code>$type</code>. Json.NET writes a value's type there, and both
readers take it as metadata, so a map with an entry under it is refused.</li>
</ul>
<p>To store a type of your own, do one of:</p>
<ul>
<li>declare it with <code>q.AddJsonTypeInfoResolver(…)</code> for the default serializer (the same registration a
trimmed or native-AOT publish needs);</li>
<li>declare it with <code>NewtonsoftJsonSerializerRegistry.AddJobDataValueType&lt;T&gt;()</code> on the Newtonsoft
serializer;</li>
<li>serialize it yourself and store the string.</li>
</ul>
<p>A declared type is read back only by the serializer that wrote it, so the string is the portable choice.</p>
<p><strong>String mode.</strong> <code>AdoJobStoreOptions.StoreJobDataAsStrings</code> (flat key <code>quartz.jobStore.useProperties</code>)
stores the map as name/value string pairs instead of a serialized blob. Its other store options are in
the <a href="#/quartz-4.x/configuration/reference">Configuration Reference</a>.</p>
<pre data-lang="csharp"><code>q.UsePersistentStore(s =&gt;
{
    s.UseSqlServer(connectionString);
    s.ConfigureStore(o =&gt; o.StoreJobDataAsStrings = true);
});</code></pre>
<p>It removes the versioning problem and makes <code>QRTZ_JOB_DETAILS.JOB_DATA</code> readable in a query tool. The
rule: <strong>every value must be a string</strong>. Storing a job with a <code>DateTimeOffset</code> in its map fails under
string mode. Write values with <code>PutAsString</code>; the accessors read them the same way in either mode.</p>
<blockquote>
<p><strong>TIP</strong> 
Turn <code>StoreJobDataAsStrings</code> on at the start of a project, not in the middle. Switching it on with data
already in the tables hands jobs their numbers and booleans as strings, and leaves a map that holds a
<code>Dictionary&lt;string, string&gt;</code> unreadable. See
<a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">Storing job data as strings</a>.</p>
</blockquote>
<h2 id="property-injection-the-other-read-side">Property injection: the other read side</h2>
<p>If a job has settable properties named like keys in the merged map, the default job factory sets them
before <code>Execute</code> runs:</p>
<pre data-lang="csharp"><code>public sealed class ReportJob : IJob
{
    public string Region { get; set; } = "";
    public int LookbackDays { get; set; }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Region and LookbackDays are already set

        return default;
    }
}</code></pre>
<ul>
<li>Conversion follows the accessors' rules: <code>"30"</code> in the map sets an <code>int LookbackDays</code>.</li>
<li>A key with no matching property, or a value that cannot be converted, is handled by
<code>PropertySettingJobFactory.PropertyMismatchBehavior</code>: <code>Ignore</code>, <code>Warn</code> or <code>Throw</code>. Use <code>Warn</code> in
development; otherwise a property silently stays at its default.</li>
<li><code>UsingJobData(j =&gt; j.LookbackDays, 30)</code> is the matching write side: name the property, get the key.</li>
</ul>
<h2 id="a-typed-input-the-third-read-side">A typed input: the third read side</h2>
<p>A job whose data is one payload (a message, a command, an event) can declare its type with
<code>IJob&lt;TInput&gt;</code>. The payload arrives as a parameter:</p>
<pre data-lang="csharp"><code>public sealed record SendEmail(string To, string Subject);

public sealed class SendEmailJob : IJob&lt;SendEmail&gt;
{
    public ValueTask Execute(IJobExecutionContext context, SendEmail input, CancellationToken cancellationToken = default)
    {
        // input.To, input.Subject - no keys, no accessors, no casts
        return default;
    }
}

public static class TypedInputScheduling
{
    public static async ValueTask Schedule(IScheduler scheduler, CancellationToken cancellationToken)
    {
        await scheduler.ScheduleJob(
            JobBuilder.Create&lt;SendEmailJob&gt;()
                .WithIdentity("welcome", "email")
                .Build(),
            TriggerBuilder.Create&lt;SendEmailJob&gt;()
                .WithIdentity("welcome-3401", "email")
                .StartNow()
                .UsingInput(new SendEmail("someone@example.org", "Welcome"))
                .Build(),
            cancellationToken: cancellationToken);
    }
}</code></pre>
<ul>
<li><code>UsingInput</code> is on <code>JobBuilder&lt;TJob&gt;</code>, <code>TriggerBuilder&lt;TJob&gt;</code>, and the <code>AddJob</code> and <code>AddTrigger</code>
configurators. It is only offered for a job that declares an input; using it on any other job is a
compile error.</li>
<li>The value is stored in the ordinary <code>JobDataMap</code> under the reserved key <code>SchedulerConstants.JobInput</code>
(<code>QRTZ_JOB_INPUT</code>). The scheduler serializes it to a <strong>string</strong> when the job or trigger is stored, so it
survives <code>StoreJobDataAsStrings</code>, the serializer's type check, the blob column and the HTTP API.</li>
<li>An input on the trigger overrides an input on the job.</li>
<li>From 4.7, <code>scheduler.TriggerJob(jobKey, input)</code> runs a stored typed job now with an input. See
<a href="#/quartz-4.x/how-tos/one-off-job#a-stored-typed-job-run-now">One-Off Job</a>.</li>
<li>A job that is not an <code>IJob&lt;TInput&gt;</code> can read the payload with <code>context.GetInput&lt;SendEmail&gt;()</code>, which
returns <code>null</code> when there is none.</li>
<li>An <code>IJob&lt;TInput&gt;</code> whose input is missing fails the firing with a <code>SchedulerException</code> naming the key,
instead of running on a default payload.</li>
<li><strong>The input type is inferred from the argument.</strong> A <code>payload</code> held as a base type is stored and read as
that base type. Pass the type argument when the static type is not the one you mean:
<code>UsingInput&lt;SendEmailJob, SendEmail&gt;(payload)</code>.</li>
<li><strong>Put a per-firing input on the trigger.</strong> A <code>[PersistJobDataAfterExecution]</code> job re-stores its own map
after every firing, so an input on the job is written back each time. That is harmless, since it is
already a string.</li>
</ul>
<p>The scheduler's <code>IJobInputSerializer</code> writes the payload. It defaults to
<code>SystemTextJsonJobInputSerializer</code>; see <a href="#/quartz-4.x/packages/system-text-json">JSON Serialization</a>. A trimmed or
native-AOT application declares its payload types with <code>q.AddJsonTypeInfoResolver(…)</code>, the same call that
declares a job data value type. See
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#declare-your-own-job-data-and-input-types">Publishing Trimmed and Native AOT</a>.</p>
<h2 id="persisting-changes-across-fires">Persisting changes across fires</h2>
<p>By default a job's stored map is written once and read many times. With <code>[PersistJobDataAfterExecution]</code>
the job's own <code>JobDataMap</code> is saved after every execution, so a counter or a watermark survives:</p>
<pre data-lang="csharp"><code>[PersistJobDataAfterExecution]
[DisallowConcurrentExecution]
public sealed class IncrementalSyncJob : IJob
{
    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobDataMap data = context.JobDetail.JobDataMap;
        data.PutAsString("lastSyncedAt", DateTimeOffset.UtcNow);
        return default;
    }
}</code></pre>
<p>Always add <code>[DisallowConcurrentExecution]</code> too. Without it, two firings read the same map, both write,
and one write is lost.</p>
<p>The map tracks changes and is only written when it changed. To force a write the map did not detect,
such as an in-place change to a stored object, set the well-known key:</p>
<pre data-lang="csharp"><code>data[SchedulerConstants.ForceJobDataMapDirty] = "true";</code></pre>
<h2 id="thread-safety">Thread safety</h2>
<p><code>JobDataMap</code> is not thread-safe. A job without <code>[DisallowConcurrentExecution]</code> can have several firings
running at once, and they share the stored <code>IJobDetail</code>'s map. Reading it concurrently is fine; do not
change it from a job that can run concurrently with itself.</p>
<p>Each firing gets its own <code>MergedJobDataMap</code>, so per-execution data is isolated.</p>
<h2 id="what-does-not-belong-in-job-data">What does not belong in job data</h2>
<p>Job data is durable. On a persistent store it is in <code>QRTZ_JOB_DETAILS.JOB_DATA</code> and
<code>QRTZ_TRIGGERS.JOB_DATA</code>, in every backup, in the fired-trigger history, and in the dashboard and HTTP
API for anyone who can read a job's detail. Keep out:</p>
<ul>
<li><strong>Credentials, tokens, connection strings.</strong> Register the secret with the container instead. The shipped
<code>SendMailJob</code> does this: its options type has no user name or password field. See
<a href="#/quartz-4.x/packages/quartz-jobs#keep-the-smtp-credential-out-of-job-data">Keep the SMTP credential out of job data</a>;
the pattern applies to any job that needs a secret.</li>
<li><strong>Large payloads.</strong> Job data is read on every fire and, under <code>[PersistJobDataAfterExecution]</code>, written
on every fire. Store an identifier and fetch the payload in the job.</li>
<li><strong>Live objects.</strong> A <code>DbConnection</code>, an <code>HttpClient</code> or a logger comes from the container through the
job's constructor.</li>
</ul>
<p>Job data is for the inputs that distinguish one scheduled instance from another.</p>
`
})
