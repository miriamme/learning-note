// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/trimming-and-native-aot", {
  ko: `<p>트리밍 게시는 코드를 제거 애플리케이션이 도달하지 않습니다; 기본 AOT 컴파일 amed trim result into the executable that needs no installed runtime. 모두는 IL에서 볼 수있는 실행 시간에 사용되는 모든 것을 필요로한다. Quartz의 위치:</p>
<ul>
<li>Quartz 및 7 개의 측면 패키지는 <code>IsAotCompatible</code> 선언. 각은 ILCompiler에 의해 출판되며 모든 풀 요청에 실행됩니다.</li>
<li>다른 배송 패키지는 트리밍이 가능한지 선언합니다.</li>
<li>문자열로 도착하는 작업 유형은 등록 된 유형에서 해결합니다. 반사적 인 fallback은 트리밍 게시에서 떨어져 기능 스위치이며 <code>TypeConverter</code>를 통해 구성 요소 및 작업 데이터를 변환하는 평면 <code>quartz.*</code> 키입니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">↗ 기능 스위치</a></li>
<li>트리밍 게시는 Quartz에 대한 경고를하지 않습니다.</li>
</ul>
<p>시도 여부를 결정: Quartz 주장. 게시 준비: 조리법. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#what-quartz-claims">↗ Quartz의 주장</a> <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-recipe">↗ 레시피</a></p>
<h2 id="what-quartz-claims">Quartz의 주장</h2>
<p><code>&lt;IsTrimmable&gt;true&lt;/IsTrimmable&gt;</code>은 Quartz가 트리밍인지 결정하지 않는 것을 약속하지 않습니다. <code>TrimMode=full</code> (기본 콘솔 앱은 .NET 7 이후 및 웹 SDK는 .NET 8 이후) 각 어셈블리는 회원이 트리밍 된 회원입니다. <code>TrimMode=partial</code>에서 비고되지 않은 어셈블리는 전체 복사됩니다. 어떤 마크는 항상 변경은 당신이 볼 주의 —</p>
<ul>
<li>트리머는 <code>PackageReference</code> 어셈블리의 경고를 하나의 <code>IL2104: Assembly 'X' produced trim warnings</code> (<code>TrimmerSingleWarn</code>, 기본적으로 true)로 축소합니다.</li>
<li><code>IL2026</code> (<code>[RequiresUnreferencedCode]</code> API 호출) 어셈블리 표시 <code>IsTrimmable</code>에 대 한 붕괴 되지 않습니다. Quartz의 "이 API 필요 반사" 메시지, 나머지 한 줄 플러스 각을 참조.</li>
</ul>
<p>조용한 빌드는 반드시 안전하지 않습니다. 모든 것을 볼 수 있도록 :</p>
<pre data-lang="xml"><code>&lt;TrimmerSingleWarn&gt;false&lt;/TrimmerSingleWarn&gt;</code></pre>
<p><code>&lt;IsAotCompatible&gt;true&lt;/IsAotCompatible&gt;</code>은 실행 시간에 생성 된 코드 만 주장 : <code>IL3050</code> 없음. 그것은 <code>IsTrimmable</code> 및 트림, AOT 및 단일 파일 분석기에 회전. <code>IL2xxx</code>가 남아 있지 않다는 주장하지 않습니다.</p>
<p>8 패키지는 그것을 선언, 그리고 그: 각각은 기본적으로 출판 된 캐러리에 의해 참조하고 모든 풀 요청에 실행, 그리고 그의 기본 출판은 어떤 Quartz 패키지에 대한 경고를하지. 아래 표는 각각의 교과서를 붙입니다. 선언하지 않은 의존성을 나열하려면: <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#which-packages-say-whether-they-can-be-trimmed">↗ 어떤 패키지는 트리밍 할 수 있는지 말</a></p>
<pre data-lang="xml"><code>&lt;VerifyReferenceAotCompatibility&gt;true&lt;/VerifyReferenceAotCompatibility&gt;</code></pre>
<p><code>IsAotCompatible</code> 메타데이터 없이 참조된 어셈블리 당 <code>IL3058</code>을 보고합니다. 예상 잡음 : 메타 데이터는 .NET 10에 도착하고 많은 호환 라이브러리는 그것을 선언하지 않습니다. 체크하기 위해 일 목록의 취급.</p>
<h3 id="which-packages-say-whether-they-can-be-trimmed">어떤 패키지는 트리밍 할 수 있는지 말</h3>
<table>
<thead>
<tr>
<th>패키지</th>
<th>Trimmable</th>
<th><code>IsAotCompatible</code></th>
<th>기본적으로 어떤 것을 증명하는지</th>
<th>그것에 대해 어떤 트리밍 게시 보고서</th>
</tr>
</thead>
<tbody><tr>
<td>Quartz</td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary</code>: SQLite 저장소, 등록 된 <code>DbDataSource</code>, 구성 바인딩, <code>TypeConverter</code>없이 작업 데이터 바인딩, 유형 이름은 스위치가 꺼져있는 한 번 거부, 작업 데이터 및 입력 입력 입력 한 번 선언 된 애플리케이션 유형</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.Jobs</code></td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary</code> : <code>DirectoryScanJob</code>는 이름의 리스너를 찾습니다.</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.Plugins</code></td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary</code>: JSON 및 XML 일정 파일, 구조 작업 로깅</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.Plugins.TimeZoneConverter</code></td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary</code>, ICU없이 출판 : 변환기 만의 영역은 해결</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.HttpClient</code></td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary.Wire</code>: HTTP API를 루프백에 드라이브, 이벤트 스트림을 읽는다</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.AspNetCore</code></td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary.Wire</code>: Kestrel에 HTTP API를 제공, 그리고 <code>OpenAPI</code> 발전기에 설명</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.Dashboard.Agent</code></td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary.Wire</code>: 허브를 다이얼, 터널을 아래로 구동</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.Extensions.Redis</code></td>
<td>예</td>
<td>설명하지 않습니다 : 운수는 Redis 서버가 필요합니다.</td>
<td>—</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.Aspire</code></td>
<td>예</td>
<td>아니오: 그것의 1개의 경로는 운전사를, <code>[RequiresUnreferencedCode]</code>입니다</td>
<td>—</td>
<td><code>AddQuartzPersistentStore</code>에서 사이트로 호출하는 것</td>
</tr>
<tr>
<td><code>Quartz.Weasel.SQLite</code></td>
<td>예</td>
<td>예</td>
<td><code>Quartz.Trimming.Canary</code>: 호스트 시작으로 스키마를 만듭니다. 일정, 실행 및 다시 읽는 저장소</td>
<td>아무것도 설명합니다. <code>Weasel.Core</code>은 <code>IL2093</code>를 자체로 보고합니다.</td>
</tr>
<tr>
<td><code>Quartz.Weasel</code>과 5개의 서버 방언 패키지</td>
<td>예</td>
<td>설명하지 않습니다 : 각 방언은 데이터베이스를 필요로합니다.</td>
<td>—</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.EntityFrameworkCore</code></td>
<td>예</td>
<td>no: <code>dotnet ef</code>가 게시되지 않은 모델이 구축하는 것을 실행</td>
<td>—</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>Quartz.Serialization.Newtonsoft</code></td>
<td><strong>아무 것도</strong></td>
<td>아무 것도</td>
<td>—</td>
<td><a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-two-packages-that-are-not-trimmable">아래</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>Quartz.Dashboard</code></td>
<td><strong>아무 것도</strong></td>
<td>아무 것도</td>
<td>—</td>
<td><a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-two-packages-that-are-not-trimmable">아래</a>를 참조하십시오.</td>
</tr>
</tbody></table>
<ul>
<li>모든 트리머블 패키지는 트림, AOT 및 단일 파일 분석기와 오류로 경고를 구축합니다. 패키지는 경고를 기록하지 않고 빌드는 Quartz에 대한 하나의 보고서를 일시적으로 게시하지 않습니다.</li>
<li>아무것도 거기에 도착하기 위해 출하 된 집합에 억제됩니다 : 라이브러리의 <code>UnconditionalSuppressMessage</code>는 애플리케이션에서 위험을 숨길 것입니다.</li>
<li><code>IsAotCompatible</code>은 캐러리가 기본적으로 패키지를 실행하는 유일한 설정입니다. 주장의 도달은 캐러리의 것입니다. 패키지는 호환되지 않습니다. 모든 풀 요청에 기본적으로 실행하지 않습니다.</li>
</ul>
<h3 id="feature-switches">기능 스위치</h3>
<p>세 개의 스위치는 Quartz의 반사를 설정 뒤에 넣어. <code>PublishTrimmed</code>과 <code>PublishAot</code>는 Quartz 패키지의 대상 파일을 통해 모든 세를 끄; 다른 변경 아무것도.</p>
<table>
<thead>
<tr>
<th>Switch</th>
<th>MSBuild 속성</th>
<th>Off 수단</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.TypeNameResolution.IsSupported</code></td>
<td><code>QuartzTypeNameResolutionSupport</code></td>
<td>입력 이름은 등록한 유형에만 해결합니다. 알 수없는 이름은 등록을 거부하여 추가 할 수 있습니다.</td>
</tr>
<tr>
<td><code>Quartz.LegacyComponentKeys.IsSupported</code></td>
<td><code>QuartzLegacyComponentKeysSupport</code></td>
<td>type에 의한 컴포넌트를 이름을 지정하는 플랫 <code>quartz.*</code> 키는 문자열로 속성을 설정하거나, <code>AddQuartz</code> naming 코드를 입력하지 못합니다.</td>
</tr>
<tr>
<td><code>Quartz.JobData.IsTypeConverterCoercionSupported</code></td>
<td><code>QuartzJobDataTypeConverterSupport</code></td>
<td>내장 변환 핸들이 두 가지 유형의 남용되지 않는 작업 데이터 값 <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#job-data-conversions">↗ 작업 데이터 변환</a></td>
</tr>
</tbody></table>
<p>세 설정 모두 기본값은 <code>true</code>입니다. <code>PublishTrimmed</code> 또는 <code>PublishAot</code>에서는 패키지가 기본값을 <code>false</code>로 설정합니다. <code>PublishTrimmed</code> 프로젝트에서 <code>dotnet run</code>을 실행해도 <code>runtimeconfig.json</code>을 통해 비활성화되므로 개발 환경과 게시 결과의 동작이 같습니다.</p>
<p>첫 번째 스위치에 대한 유형은 어떤 등록 : <code>AddJob&lt;TJob&gt;()</code>, <code>AddJobType&lt;TJob&gt;()</code>, <code>JobBuilder.Create&lt;TJob&gt;()</code>, <code>OfType&lt;TJob&gt;()</code>, <code>ScheduleJob&lt;TJob&gt;()</code>, <code>TriggerBuilder.Create&lt;TJob&gt;()</code>, <code>new JobType(typeof(TJob))</code>, <code>UseTypeLoader(o =&gt; o.Map(name, typeof(TJob)))</code>. <code>[QuartzJob]</code>는 생성 된 <code>AddDeclaredJobs()</code>을 통해 등록합니다. 이름은 저장되고, 버전이 없거나, 3.x 맞춤법에 일치합니다. <code>Quartz.Jobs</code>은 <code>NoOpJob</code> 통화 <code>AddJobType&lt;NoOpJob&gt;()</code>를 일정한 트리밍 애플리케이션을 등록합니다.</p>
<p>작업 및 메시지는 무엇입니까?</p>
<table>
<thead>
<tr>
<th>Off</th>
<th>실패하는 것</th>
<th>메시지</th>
</tr>
</thead>
<tbody><tr>
<td>유형의 이름</td>
<td><code>ITypeLoader.LoadType</code>의 비고 이름: 일정 파일, <code>Quartz:Schedule</code> 섹션, <code>.type</code> 키</td>
<td><code>TypeLoadException</code>: 'X'를 등록하지 않고, 이 게시는 반영 (<code>Quartz.TypeNameResolution.IsSupported</code>는 거짓)에 의해 유형 이름을 해결할 수 없습니다. <code>AddJob&lt;T&gt;()</code> 또는 <code>AddJobType&lt;T&gt;()</code>와 작업 유형을 등록 ...</td>
</tr>
<tr>
<td>유형의 이름</td>
<td>저장 <code>JOB_CLASS_NAME</code>, 또는 요청 몸에 작업 유형, 아무것도 등록</td>
<td>작업 목록 및로드; 첫 번째 실행는 동일한 텍스트로 즉시 실패, 트리거는 <code>ERROR</code>로 이동합니다</td>
</tr>
<tr>
<td>유형의 이름</td>
<td><code>UseSqlite(connectionString)</code>과 그 siblings, <code>quartz.dataSource.&lt;name&gt;.provider</code></td>
<td><code>SchedulerConfigException</code> 시작: 드라이버 'X'는 유형 이름에 의해 설명, 이 게시는 해결되지 않습니다 ... 드라이버의 <code>DbProviderFactory</code>를 통과</td>
</tr>
<tr>
<td>구성 요소 키</td>
<td><code>quartz.jobStore.type</code>, <code>quartz.threadPool.type</code>, <code>quartz.serializer.type</code>, <code>quartz.scheduler.typeLoadHelper.type</code>, <code>quartz.scheduler.jobFactory.type</code>, <code>quartz.scheduler.instanceIdGenerator.type</code>, <code>quartz.timeProvider.type</code>, <code>quartz.jobStore.driverDelegateType</code>, <code>quartz.jobStore.driverDelegateInitString</code>, <code>quartz.jobStore.lockHandler.type</code>, <code>quartz.dataSource.&lt;name&gt;.connectionProvider.type</code>, <code>quartz.dbprovider.*</code>, <code>quartz.plugin.*</code> 및 부품의 왼쪽 키</td>
<td><code>SchedulerConfigException</code> <code>AddQuartz</code> (<code>GetScheduler()</code> for <code>quartz.plugin.*</code>) : 구성 속성 'X'는 구성 요소 또는 문자열로 속성을 설정, 이 출판은하지 않습니다 ... 코드, <code>UseJobStore&lt;T&gt;()</code> ...</td>
</tr>
<tr>
<td>작업 데이터</td>
<td>내장 변환 핸들이 없는 작업 속성에 대한 값: <code>string</code> <code>Version</code>, <code>CultureInfo</code> 또는 당신의 자신의 유형; <code>DateTime</code> <code>string</code>에</td>
<td><code>NotSupportedException</code>, 속성 이름 뒤에 : A System.String은 <code>TypeConverter</code>없이 System.Version로 변환 할 수 없으며이 출판은 <code>TypeConverter</code> (<code>Quartz.JobData.IsTypeConverterCoercionSupported</code>는 false)를 통해 변환되지 않습니다 ...</td>
</tr>
<tr>
<td>작업 데이터</td>
<td><code>null</code> struct 속성에 대한 그의 유형은 매개 변수가없는 생성자를 선언</td>
<td>오류가 없습니다. 속성은 struct의 0ed default를 얻고, constructor는 실행되지 않습니다.</td>
</tr>
</tbody></table>
<p>작업 공장은 기본 <code>PropertyMismatchBehavior.Ignore</code> 미만의 경고 (event <code>4009</code>)로 거부 된 값을 기록하고, 그 구성 요소로 작업이 실행됩니다; <code>Throw</code> 아래 작업은 대신 즉시 실패합니다.</p>
<p>Quartz의 자신의 맞춤법은 두 번째 스위치를 사용하여 반사없이 입력합니다. <code>quartz.jobStore.type</code> = <code>RAMJobStore</code>; <code>quartz.threadPool.type</code> = <code>SimpleThreadPool</code> / <code>DefaultThreadPool</code>; <code>quartz.serializer.type</code> = <code>stj</code> / <code>json</code>; <code>quartz.scheduler.instanceId</code> = <code>SYS_PROP</code>. 모든 값 키는 이전과 같습니다. <code>quartz.jobStore.type</code> = <code>JobStoreTX</code>/<code>LocalTransactionJobStore</code> 또는 <code>JobStoreCMT</code>/<code>ExternalTransactionJobStore</code>는 코드에 <code>UsePersistentStore</code> 통화 옆에 허용되며 항상 그랬듯이 잃고, 자신의 거부 : 키에 의해 지명 된 영구 저장소는 유형에 의해 드라이버를 이름, 첫 번째 스위치가 거부하고, 저장소의 유형에 열쇠를 매핑하면 모든 트리밍 애플리케이션에 전체 ADO.NET 저장소를 뿌리게됩니다.</p>
<h4 id="job-data-conversions">작업 데이터 변환</h4>
<p>이 변환은 세 번째 스위치를 해제, 정확히 자신의 <code>TypeConverter</code>는: invariant 문화, <code>#</code>, <code>0x</code> 또는 <code>&amp;h</code>, 어떤 경우와 결합된 num 이름을, 날짜 또는 시간 동안 <code>MinValue</code>로 공백 문자열, 그리고 <code>Nullable&lt;T&gt;</code>에 대한 <code>null</code>으로 빈 하나.</p>
<table>
<thead>
<tr>
<th>From</th>
<th>To</th>
</tr>
</thead>
<tbody><tr>
<td><code>string</code></td>
<td>primitive, <code>decimal</code>, enum, <code>Guid</code>, <code>TimeSpan</code>, <code>DateTime</code>, <code>DateTimeOffset</code>, <code>DateOnly</code>, <code>TimeOnly</code>, <code>Half</code>, <code>Int128</code>, <code>UInt128</code>, <code>Uri</code>, 또는 <code>Nullable&lt;T&gt;</code> 중 하나</td>
</tr>
<tr>
<td>a number</td>
<td>원시적; 완전한 수에서 enum; <code>string</code></td>
</tr>
<tr>
<td>an enum</td>
<td><code>string</code>을 설명합니다. 위의 모든 대상은 숫자를 통해</td>
</tr>
<tr>
<td><code>bool</code>, <code>char</code>, <code>Guid</code>, <code>TimeSpan</code>, <code>Uri</code></td>
<td><code>string</code></td>
</tr>
</tbody></table>
<p>자체 <code>[TypeConverter]</code>을 선언하는 enum은 그 변환기로 왼쪽, 스위치가 필요합니다.</p>
<p>뒤로를 선택하기 위해:</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;QuartzTypeNameResolutionSupport&gt;true&lt;/QuartzTypeNameResolutionSupport&gt;
  &lt;QuartzLegacyComponentKeysSupport&gt;true&lt;/QuartzLegacyComponentKeysSupport&gt;
  &lt;QuartzJobDataTypeConverterSupport&gt;true&lt;/QuartzJobDataTypeConverterSupport&gt;
&lt;/PropertyGroup&gt;</code></pre>
<p>게시는 Quartz의 각 가드 전화 사이트에서 반사 및 보고서 <code>IL2026</code>을 유지. 트리머는 여전히 반사가 보이는 것을 제거 할 수 있습니다; 스위치는 경고가 나올 수 없기 때문에 존재합니다.</p>
<blockquote class="warn">
<p><code>ProjectReference</code>을 Quartz에 가져 오는 것은 대상 파일을 필요로합니다. 스위치는 <code>buildTransitive</code>를 통해 <code>PackageReference</code> 소비자에 도달합니다. <code>Quartz.csproj</code>를 직접 삽입하는 프로젝트는 칸트로 <code>src/Quartz/buildTransitive/net10.0/Quartz.targets</code>를 직접 가져올 수 있습니다. 설정 없이 ILLink와 ILCompiler는 가드와 보고서 <code>IL2026</code>를 모든 가드 통화에서 무시하고, 게시는 반사를 유지합니다.</p>
</blockquote>
<h3 id="what-still-warns-and-what-to-do-about-it">여전히 경고를 설명하고, 그것에 대해 무엇을 할</h3>
<p>Quartz의 무도함은 자신의 것에. <code>TypeDescriptor</code>을 통해 작업 속성에 공동 작업 데이터는 마지막으로 (<code>ValueConverter</code>의 <code>IL2026</code> 및 <code>IL2067</code>)이었다, 지금 세 번째 스위치; 내장 변환은 작업 데이터가 연습에 무슨 일이 수행 있는지 커버. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#job-data-conversions">↗ 작업 데이터 변환</a></p>
<p>컴파일 시간에 어떤 결정을 내리고 컴파일러가 당신을 말한다.</p>
<table>
<thead>
<tr>
<th>텍스트로 어떤 이름을 지정하는지</th>
<th>당신이 그것을 만날 곳</th>
<th>조치 방법</th>
</tr>
</thead>
<tbody><tr>
<td>이름에 의해 선택된 드라이버</td>
<td><code>UseSqlServer(connectionString)</code>과 그 siblings, <code>[RequiresUnreferencedCode]</code></td>
<td>운전자의 공장에 손을; 트리밍, 이름은 시작에 실패 <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#register-the-store-with-the-driver-s-factory">↗ 드라이버의 공장과 저장소을 등록</a></td>
</tr>
<tr>
<td>작업의 유형에 대해 설명합니다. 문자열로 매핑됩니다.</td>
<td><code>JobType(string)</code>, <code>string</code> → <code>JobType</code> 캐스트, 일정 파일, 요청 몸, <code>JOB_CLASS_NAME</code></td>
<td><code>AddJob&lt;TJob&gt;()</code> 또는 <code>AddJobType&lt;TJob&gt;()</code>로 입력; 그 이름은 어떻게에서 해결하는지</td>
</tr>
<tr>
<td>플랫 <code>quartz.*</code> 키</td>
<td><code>AddQuartz(NameValueCollection)</code>, <code>quartz.plugin.*</code>, <code>quartz.dbprovider.*</code></td>
<td>코드 또는 <code>appsettings.json</code>에서 구성; 값 키는 여전히 바인딩 <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">↗ 기능 스위치</a></td>
</tr>
</tbody></table>
<p>Retry 분류는 아무것도 보고하지 않습니다. <code>SqlError.Number</code>, <code>SqliteException.SqliteErrorCode</code> 및 Firebird의 <code>SQLSTATE</code>를 이름으로 읽었으며 Quartz는 드라이버가 애플리케이션에있을 때마다 <code>[DynamicDependency]</code>로 각각 유지됩니다. (이러한 릴리스는 트리머가 제거하고 SQLite 저장소는 재시동 대신 바쁜 데이터베이스에 포기했습니다.)</p>
<p>실제 작업은 작업 유형 등록, <code>AddJob&lt;TJob&gt;()</code>은 그.</p>
<h2 id="the-recipe">레시피</h2>
<h3 id="register-the-store-with-the-driver-s-factory">드라이버의 공장과 저장소을 등록</h3>
<p>Quartz 참조 드라이버, 그래서 <code>UseSqlite(connectionString)</code>는 문자열에서 드라이버의 연결, 명령 및 매개 변수 유형을 해결합니다. 유형 이름 스위치를 끄는 상태에서, 콘테이너는 <code>SchedulerConfigException</code> naming 이 섹션로 건설하는 실패합니다; 그것에, 트리머는 유형을 제거하고 실패는 <code>Cannot instantiate type which has no empty constructor</code>입니다. <code>Use&lt;Db&gt;</code>는 드라이버 <code>DbProviderFactory</code>를 가지고 있으며, 아무것도 이름을 붙입니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">↗ 기능 스위치</a></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    // The driver's own factory, rather than its name. Nothing is resolved from a string, so
    // there is nothing for the trimmer to have removed.
    store.UseSqlite(SqliteFactory.Instance, connectionString);
}));</code></pre>
<p>공장은 명령과 매개 변수를 생성하는 연결을 만듭니다. <code>SqlClientFactory.Instance</code>, <code>NpgsqlFactory.Instance</code>, <code>MySqlConnectorFactory.Instance</code> 및 기타는 동일합니다. 구성 참조는 Oracle을 포함하여 두 개의 설정을 수행 할 수 없습니다. <a href="#/quartz-4.x/configuration/reference#naming-a-driver-or-handing-over-its-factory">↗ 운전사를 둥글거나, 그 공장에 손을 내기</a></p>
<h3 id="or-take-connections-from-a-registered-dbdatasource">등록 된 <code>DbDataSource</code>에서 연결을 설명하거나 취합니다</h3>
<p>컨테이너 (풀링, 유형 매퍼, 로깅, Aspire)의 <code>DbDataSource</code>은 어떤 유형의 이름을 따서 명명합니다. 모든 연결에 손을 잡고 Quartz는 드라이버의 설명의 유형없는 절반 만 읽습니다. <code>UseSqlite(db =&gt; db.UseRegisteredDataSource = true)</code>는 여전히 경고, 같은 콜백이 대신 연결 문자열을 설정할 수 있기 때문에. 과부하가 만드는 두 개의 호출로 등록하십시오.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    // What UseSqlite(db =&gt; db.UseRegisteredDataSource = true) registers, as the two calls it makes.
    // The data source hands over every connection, so only the type-free half of the driver
    // description is read and nothing is resolved from a string.
    store.UseDriverDelegate&lt;SQLiteDelegate&gt;();
    store.UseDataSource(db =&gt;
    {
        db.Provider = DataSourceOptions.Providers.Sqlite;
        db.UseRegisteredDataSource = true;
    });
}));</code></pre>
<p>캐리가 <code>DbDataSource</code>을 자체에 넘겨서, 연결 문자열이 형성되지 않습니다.</p>
<h3 id="name-job-types-as-types">이름 작업 유형</h3>
<p>일반 등록은 작업 유형에 트리머를 점하고 Quartz이 넘는 반사를 선언합니다. 공공 건설자, 공공 속성 및 구현 인터페이스.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // AddJob&lt;T&gt; declares what Quartz reflects over on a job — its public constructors, its
    // public properties and the interfaces it implements — so the trimmer keeps exactly those,
    // and the store finds the type when it reads JOB_CLASS_NAME back as a string.
    q.AddJob&lt;ReportingJob&gt;(job =&gt; job.WithIdentity("reporting").StoreDurably());

    q.AddTrigger(trigger =&gt; trigger
        .ForJob("reporting")
        .WithSimpleSchedule(schedule =&gt; schedule.WithInterval(TimeSpan.FromHours(1)).RepeatForever()));
});</code></pre>
<ul>
<li>Annotated: <code>JobBuilder.Create&lt;TJob&gt;()</code>, <code>OfType&lt;TJob&gt;()</code>, <code>AddJob&lt;TJob&gt;()</code>, <code>AddJobType&lt;TJob&gt;()</code>, <code>ScheduleJob&lt;TJob&gt;</code>, <code>TriggerBuilder.Create&lt;TJob&gt;()</code>. 각 또한 문자열 인 <code>JobType(string)</code>, 일정 파일 인 경우, 저장 된 행 인 이름에 의해 유형을 등록합니다.</li>
<li>자신의 일반적인 방법에서 하나 포장: 앞으로 유형 모수를 너무 할당; 손질 해석기는 어디에 말합니다.</li>
<li>는 입력 트림 애플리케이션을 등록하지 않는 이름에 의해 거부, 반영에 의해 찾을 수 없습니다. 메시지는 추가 호출 말한다.</li>
</ul>
<h3 id="declare-your-own-job-data-and-input-types">자신의 작업 데이터와 입력 유형에 대한 Declare</h3>
<p><code>PublishTrimmed</code> (<code>PublishAot</code>)가 <code>System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault</code> 기능 스위치를 false로 설정합니다. 두 개의 serializers는 다음 자신의 유형에 대한 메타 데이터를 필요로합니다.</p>
<table>
<thead>
<tr>
<th>Serializer</th>
<th>Writes</th>
<th>다음과 같이</th>
</tr>
</thead>
<tbody><tr>
<td>저장소 <code>IObjectSerializer</code></td>
<td>트리거, 달력, <code>JobDataMap</code></td>
<td>지속 가능한 작업 저장소</td>
</tr>
<tr>
<td><code>IJobInputSerializer</code></td>
<td><code>IJob&lt;TInput&gt;</code>의 입력</td>
<td>모든 저장소, <code>RAMJobStore</code> 포함.</td>
</tr>
</tbody></table>
<p>Quartz의 소스 생성 계약은 이미 커버:</p>
<ul>
<li>모든 트리거와 달력 유형, <code>CronExpression</code> 및 <code>NameValueCollection</code>는 <code>useProperties</code>의 밑에 기록했습니다;</li>
<li><code>JobDataMap</code>의 <code>DataMapExtensions</code>는 <code>string</code>, <code>bool</code>, <code>char</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>decimal</code>, <code>DateTime</code>, <code>DateTimeOffset</code>, <code>TimeSpan</code>, <code>Guid</code>, <code>Dictionary&lt;string, string&gt;</code>에 대한 액세스 권한을 가지고 있습니다.</li>
<li><code>AddTriggerSerializer&lt;TTrigger&gt;</code>과 <code>AddCalendarSerializer&lt;TCalendar&gt;</code>를 통해 자체 트리거 및 캘린더 유형.</li>
</ul>
<p>다른 사람의 작업 데이터 enum 또는 입력 기록과 같은 생성 된 메타 데이터가 필요합니다.</p>
<pre data-lang="csharp"><code>// A job data value type of this application's own, which no contract of Quartz's can name.
public enum ReportFormat
{
    Csv,
    Pdf
}

// A typed job's input: an IJob&lt;ReportRequest&gt; is scheduled with UsingInput(new ReportRequest(…)).
public sealed record ReportRequest(string Title, ReportFormat Format);

// The metadata the scheduler is handed. Only a trimmed or native AOT publish needs it: with reflection
// on, the resolver chain still ends in reflection and this changes nothing.
[JsonSourceGenerationOptions(GenerationMode = JsonSourceGenerationMode.Metadata)]
[JsonSerializable(typeof(ReportFormat))]
[JsonSerializable(typeof(ReportRequest))]
internal sealed partial class ReportJsonContext : JsonSerializerContext;</code></pre>
<p>스케줄러에 한 번에 손을. 일련제 모두 그것을 읽으십시오:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlite(SqliteFactory.Instance, connectionString));

    // Once, for both serializers: the store's, which writes job data, and the one that writes
    // an IJob&lt;TInput&gt;'s input, which every store uses.
    q.AddJsonTypeInfoResolver(ReportJsonContext.Default);
});</code></pre>
<ul>
<li>해결자는 Quartz의 계약 후 요청하고 반영하기 전에 주문이 추가되었습니다. 여러 가지 상황에 대해 한 번씩 호출하십시오.</li>
<li>어떤 변화에 대한 반사로, 그래서 그것을 unconditionally 구성.</li>
<li><code>AddQuartz("name", …)</code>에서 스케줄러의 serializers만 도달합니다.</li>
<li>작업 데이터는 <code>Dictionary&lt;string, string&gt;</code>의 회원으로 선언 된 객체를 다시 읽습니다. 아래 표가 표시됩니다. 입력은 자신의 유형으로 다시 제공됩니다.</li>
<li>저장소 레벨 <code>store.UseSystemTextJsonSerializer(r =&gt; r.AddTypeInfoResolver(…))</code>은 여전히 작업 데이터를 위해 작동 : 입력에 도달하지 않습니다.</li>
<li>HTTP API는 대신 컨테이너의 레지스트리를 읽습니다. <a href="#/quartz-4.x/packages/system-text-json#making-custom-serializers-visible-outside-the-job-store">System.Text.Json</a>을 참조하십시오.</li>
</ul>
<p>선언된 job-data object는 회원이 다시 읽습니다:</p>
<table>
<thead>
<tr>
<th>회원이 작성한 것</th>
<th>다시 읽습니다</th>
</tr>
</thead>
<tbody><tr>
<td>문자열</td>
<td>문자열</td>
</tr>
<tr>
<td>숫자 또는 불린</td>
<td>JSON 텍스트를 설명합니다. <code>"3"</code>, <code>"true"</code>.</td>
</tr>
<tr>
<td>null</td>
<td><code>null</code></td>
</tr>
<tr>
<td>객체의</td>
<td>JSON 텍스트</td>
</tr>
<tr>
<td>회사 소개</td>
<td>지도가 작성될 때 <code>JsonSerializationException</code>로 거부되며, 입력, 유형 및 회원</td>
</tr>
</tbody></table>
<p>가치 자체로 저장 된 선언 된 컬렉션은 동일한 방법을 거부합니다. Neither는 저장소에 도달합니다.</p>
<p>메타데이터 없이, 쓰기 실패, 그리고 메시지는 유형과 <code>AddJsonTypeInfoResolver</code>을 이름을 붙입니다:</p>
<table>
<thead>
<tr>
<th>metadata를 미스링합니다</th>
<th>실패할 때</th>
<th>Exception</th>
</tr>
</thead>
<tbody><tr>
<td>작업 데이터 클래스 또는 레코드</td>
<td>작업 데이터 맵은 작성, 반사 또는 아닙니다</td>
<td><code>JsonSerializationException</code></td>
</tr>
<tr>
<td>작업 데이터 enum</td>
<td>작업 데이터 맵을 작성합니다.</td>
<td><code>JsonSerializationException</code>, 감싸는 System.Text.Json의 <code>NotSupportedException</code></td>
</tr>
<tr>
<td><code>IJob&lt;TInput&gt;</code> 입력</td>
<td>그것은 예정, 또는 저장 한 것은 작업이 실행되는 것과 같이 읽습니다</td>
<td><code>NotSupportedException</code></td>
</tr>
</tbody></table>
<blockquote class="warn">
<p>턴링 반사는 다시 돌아 오는 것은이 <code>&lt;JsonSerializerIsReflectionEnabledByDefault&gt;true&lt;/JsonSerializerIsReflectionEnabledByDefault&gt;</code> 라운드를 돌리는 것은 도움이되지 않습니다 : 트리머는 이미 반사 요구 사항을 제거했습니다. 한 콘솔 애플리케이션에서 다음 <code>FileNotFoundException: Could not load file or assembly 'System.Private.Uri'</code>로 실패, <code>TrimMode=partial</code>뿐만 아니라 <code>full</code>. .NET 문서는 트리밍과 호환이 되는 반사 기반 serializers를 나열합니다. 소스 생성을 사용하십시오.</p>
</blockquote>
<h3 id="configuration-binds-as-it-is">설정은 다음과 같습니다</h3>
<p>아무런 행동이 필요 없습니다. <code>appsettings.json</code>의 Quartz 섹션은 <code>QuartzSchedulerOptions</code>과 컴파일러 생성 된 바인더를 통해 siblings에 <code>ConfigurationBinder</code>의 반사가 아니라, 그래서 파일 구성은 코드로 AOT-safe로되어 있습니다. ( 반사 바인더와 함께, 카나리아는 기본적으로 <code>MaxBatchSize</code>, <code>ShutdownJobInterruption</code> 및 스케줄러 컨텍스트를 왼쪽으로 출판하지만, 기본적으로 마지막 <code>IL3050</code>이었다.)</p>
<p>플랫 <code>quartz.*</code> 키는 이전의 값으로 바인딩합니다. 유형에 의해 구성 요소를 이름을 지정하는 키, 또는 문자열에 의해 구성 요소의 속성을 설정, <code>QuartzLegacyComponentKeysSupport</code> <code>true</code>을하지 않는 트리밍 아래 거부; Quartz의 자신의 맞춤의 저장소, 스레드 풀, 일련 및 <code>SYS_PROP</code> 예외입니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">기능 스위치</a>를 보십시오.</p>
<h2 id="the-worked-example">일한 예제</h2>
<p>저장소에 <code>src/Quartz.Trimming.Canary</code>은 두 가지 방법을 게시하고 실행합니다. 그것은 순서로, 검사합니다.</p>
<ol>
<li><strong>일련화기.</strong> Asserts <code>JsonSerializer.IsReflectionEnabledByDefault</code>은 false이며, 모든 blob가 작업 저장소 쓰기 (모든 5 개의 트리거 유형, 모든 7 개의 캘린더 유형 플러스 체인 한, <code>JobDataMap</code>, <code>NameValueCollection</code>, <code>CronExpression</code>)를 통해 <code>SystemTextJsonObjectSerializer</code>를 통해 <code>StdAdoDelegate</code> 유형으로 각 백을 읽고 바이트에 대한 재 직렬 페이로드 바이트를 비교합니다.</li>
<li><strong>의 가게.</strong> Quartz의 스키마에서 SQLite를 <code>UseSqlite(SqliteFactory.Instance, …)</code> 및 <code>SchemaProvisioning.Validate</code>로 만들고, 작업을 일정하고, 그것을 위해 기다립니다 (작업 유형은 문자열로 <code>JOB_CLASS_NAME</code>에서 다시 온다), 그리고 작업을 읽고 <code>IScheduler</code>를 통해 트리거.</li>
<li><strong>Weasel.</strong> 실제 <code>IHost</code>에서 <code>UseWeaselForSqlite()</code>는 호스트가 시작되는 빈 데이터베이스에 스키마를 생성합니다 (<code>Quartz.Weasel.SQLite</code>); 저장은 그것을 검증, 일정, 실행 및 다시 읽습니다.</li>
<li><code>DbDataSource</code> 등록 <code>SqliteConnection</code> 이상의 캐러리의 <code>DbDataSource</code>은 애플리케이션 등록 Npgsql의, <code>UseRegisteredDataSource</code>로 촬영. 연결 문자열이 설정되지 않습니다. 그것은 저장소의 연결 공급자가 이 자료 근원 및 연결 끈을 붙들고, schema, 일정, 불, 읽힌 뒤를 제공하고, 연결이 자료 소스를 밖으로 먹이는 것을 조사합니다.</li>
<li><strong>연결하기</strong> in-memory <code>IConfiguration</code>에서 스케줄러를 빌드하고 구성품에서 10 값을 다시 읽습니다. 스케줄러 이름, 스레드 풀 크기, 스케줄러 컨텍스트 및 옵션에서 나머지.</li>
<li><strong>사이드 패키지.</strong> <code>DirectoryScanJob</code>는 디렉터리를 스캔하고 작업 데이터 (<code>Quartz.Jobs</code>)의 이름으로 컨테이너에서 리스너를 찾습니다. <code>quartz_jobs.json</code>과 <code>quartz_jobs.xml</code>는 각 이름의 작업 유형이 텍스트로, 작업의 실행, 구조 작업 기록 플러그인 청취 (<code>Quartz.Plugins</code>); <code>TimeZones.FindById</code>는 id .NET을 단독으로 거부, <code>UseTimeZoneConverter</code> (<code>Quartz.Plugins.TimeZoneConverter</code>)를 통해. 마지막으로 <code>InvariantGlobalization</code>와 함께 운하 출판물: ICU가 현재 .NET 변환을 통해 모든 IANA와 Windows id 자체, 그리고 아무 id는 해결자에게 도달하지 않습니다.</li>
<li>재량 분류. 바쁜 <code>SqliteException</code> 보고 또는 고정, 그것을 포장하는 방법, 일시 정지; 제약 실패는 아닙니다. 대답은 <code>SqliteErrorCode</code>에서, 이름에 의해 읽습니다.</li>
<li><strong>이름 입력</strong> 모두 기능 스위치 읽기 <code>false</code>을 주장합니다. 등록 된 작업의 이름은 컨테이너의 <code>ITypeLoader</code>를 통해 해결; <code>NoOpJob</code>, <code>AddJobType&lt;NoOpJob&gt;()</code>에 등록, 그것의 4.x 철자 및 3.x 하나 데이터베이스가 보유 할 수 있습니다; 실행 가능한 유형이지만 등록되지 않은 <code>TypeLoadException</code>와 <code>AddJob&lt;T&gt;()</code> 및 스위치를 사용하여 거부되지 않았습니다. 즉, 라인은 반사가 아닌 설정보다는 어떤 쇼가 멈춰야 합니다. 즉, 런타임은 유형을 찾습니다. 그런 다음 <code>AddQuartz</code> 재산 가방 naming <code>Quartz.Simpl.RAMJobStore</code>은 스케줄러를 구축하고, 저장소 Quartz을 naming 한 것은 <code>UseJobStore&lt;T&gt;()</code>을 거부하지 않습니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">↗ 기능 스위치</a></li>
<li><strong>작업 데이터.</strong> 세 번째 스위치가 <code>false</code>을 읽습니다. <code>int</code>, enum, <code>Guid</code>, <code>TimeSpan</code>, <code>DateOnly</code>, <code>TimeOnly</code>, <code>Half</code>, <code>Int128</code> 및 <code>UInt128</code> 속성이 문자열 작업 데이터에서 설정되는 작업 실행는 마지막으로 <code>ToString</code>이 쓴 5 개입니다. <code>int?</code>의 누락 된 값은 <code>null</code>이고 <code>"1.2.3"</code>의 <code>Version</code>은 속성, 두 유형 및 스위치를 이름하는 메시지와 거부됩니다. 스위치로 <code>VersionConverter</code>는 읽을 것입니다.</li>
<li><strong>신청 유형.</strong> 캐러리의 자체의 기록은 <code>AddJsonTypeInfoResolver</code>과 다른 곳에서 한 번 선언하고 SQLite 저장소로 이동하여 회원으로 돌아와 <code>IJob&lt;TInput&gt;</code> 입력이 나옵니다. 입력 유형은 아무것도 선언하지 않는 호출을 남길 거부.</li>
</ol>
<p><code>src/Quartz.Trimming.Canary.Wire</code>은 와이어에 스케줄러를 넣어 세 가지 패키지에 동일합니다. 한 프로세스는 Kestrel의 <code>Quartz.AspNetCore</code>와 함께 스케줄러를 제공하며 <code>Quartz.HttpClient</code>을 루프백 위에 구동하며 <code>Quartz.Dashboard.Agent</code>을 통해 동일한 Kestrel의 허브로 두 번째 스케줄러를 다이얼합니다. 각 단계는 왕복입니다:</p>
<table>
<thead>
<tr>
<th>단계</th>
<th>HTTP를 통해 무엇</th>
</tr>
</thead>
<tbody><tr>
<td>metadata</td>
<td>스케줄러의 이름, 상태 및 작업 저장을 읽습니다</td>
</tr>
<tr>
<td>schedule</td>
<td>cron 트리거와 함께 일을 계획</td>
</tr>
<tr>
<td>read-back</td>
<td>작업, 데이터, 트리거 및 그룹 목록 읽기</td>
</tr>
<tr>
<td>찾을 수 없습니다.</td>
<td><code>null</code>로 누락된 작업을 문제 세부 정보로 <code>404</code>로 읽습니다.</td>
</tr>
<tr>
<td>이벤트를 엽니다.</td>
<td>서버가 중단된 이벤트 스트림을 열고 대기까지 기다립니다.</td>
</tr>
<tr>
<td>일시 중지, 이력서</td>
<td>트리거의 상태를 변경하고 다시 읽습니다.</td>
</tr>
<tr>
<td>트리거</td>
<td>추가 데이터와 작업을 트리거하고 서버에서 실행하는 것을 기다릴</td>
</tr>
<tr>
<td>이벤트</td>
<td>일시 중지, 이력서, 실행 및 스트림 실행을 읽습니다</td>
</tr>
<tr>
<td>(주)대영</td>
<td>실행을 나열하고, 캡처 로그로 혼자 다시 읽습니다.</td>
</tr>
<tr>
<td>(주)엠씨</td>
<td>하루의 물통에서 실행</td>
</tr>
<tr>
<td>삭제</td>
<td>작업을 삭제하고 트리거</td>
</tr>
<tr>
<td>더 새로운 호스트</td>
<td>이 클라이언트가 회원이 없습니다 목록을 작성하는 것은</td>
</tr>
</tbody></table>
<p>그런 다음 <code>OpenAPI</code> 발전기가 무엇인지. API 탐색기는 엔드포인트를 설명하고 <code>JsonSchemaExporter</code>은 모든 유형의 스키마를 수출합니다.</p>
<p>클라이언트 이름에 대한 호스트 호출 <code>AddJobType&lt;TJob&gt;()</code>, API를 제공하는 데 트리밍 호스트는 호출기를 보낼 수 있습니다 모든 작업 유형에 대한 할 필요가있다.</p>
<p>에이전트 반은 대시보드 에이전트 프로토콜을 허브에 대 한 대시보드 에이전트를 말한다, 실제 허브 <code>Quartz.Dashboard</code>에 살고 있기 때문에, 삼킬 수 없습니다. 허브는 프로토콜의 자체 레코드를 사용하므로, 페이로드는 대쉬보드가 보내는 것을 막을 수 없습니다. <a href="#/quartz-4.x/packages/dashboard-agent">↗ 대시보드 에이전트</a></p>
<table>
<thead>
<tr>
<th>단계</th>
<th>터널을 내려가는 것</th>
</tr>
</thead>
<tbody><tr>
<td>이름 *</td>
<td>에이전트는 곰기 토큰과 등록과 연결; 허브는 그것의 경로를 읽습니다</td>
</tr>
<tr>
<td>심박수</td>
<td>심장은 간격에 도착 허브 세트</td>
</tr>
<tr>
<td>세부 사항</td>
<td>스케줄러의 <code>GET</code>을 설명하고 <code>SchedulerDto</code>로 답했습니다.</td>
</tr>
<tr>
<td>schedule</td>
<td>a <code>POST</code> 와 a 일 과 a cron 트리거; 작업의 유형 여행 으로 문자열</td>
</tr>
<tr>
<td>read-back</td>
<td>작업을 설명하고 <code>JobDetailDto</code>로 다시 읽습니다.</td>
</tr>
<tr>
<td>시계</td>
<td>허브는 이벤트에 대해 물어줍니다. 에이전트는 클라이언트 서버 스트림을 엽니다.</td>
</tr>
<tr>
<td>트리거</td>
<td>작업은 트리거되고, 에이전트의 스케줄러에서 실행되며 <code>JobExecuted</code>은 스트림을 올립니다.</td>
</tr>
<tr>
<td>거절합니다.</td>
<td><code>Shutdown</code> 에이전트는 거부, 문제 세부 사항 <code>403</code> 응답</td>
</tr>
<tr>
<td>찾을 수 없습니다.</td>
<td>누락된 작업, 문제 세부 사항 <code>404</code> 응답</td>
</tr>
<tr>
<td>unregister</td>
<td>에이전트의 스케줄러가 아래로 닫고 에이전트는 goodbye 말한다</td>
</tr>
</tbody></table>
<p>csprojs 모두:</p>
<pre data-lang="xml"><code>&lt;PublishTrimmed&gt;true&lt;/PublishTrimmed&gt;
&lt;TrimMode&gt;full&lt;/TrimMode&gt;
&lt;ILLinkTreatWarningsAsErrors&gt;false&lt;/ILLinkTreatWarningsAsErrors&gt;
&lt;IlcTreatWarningsAsErrors&gt;false&lt;/IlcTreatWarningsAsErrors&gt;</code></pre>
<ul>
<li><code>TrimmerRootAssembly</code> 및 억제 파일이 없으므로 누락 된 <code>JsonTypeInfo</code> 또는 생성기를 제거하십시오.</li>
<li>경고는 오류가 없습니다. 각 수의가 목적에 대해 1을보고 있기 때문에 <code>TrimWitness</code>, <code>Type.GetType</code>는 문자열에 분석이 볼 수 없습니다. 빌드 타겟은 보고서를 읽었으며 <code>IL2057</code>가 필요하며 Quartz 유형에 대한 경고에 실패합니다. 목격없이 출판물은 그 트리머 또는 컴파일러가 실행되지 않았다. (ILCompiler는 <code>--link-attributes</code>가 없기 때문에 보고서를 읽는 것은 모두 출판물 공유를 확인합니다.)</li>
<li><code>src/Quartz/buildTransitive/net10.0/Quartz.targets</code>을 경로로 가져 오기 모두 <code>PackageReference</code> 소비자가 무료로 얻는 것은 : 그것은 3 개의 스위치를 꺼리고, 모든 가드 통화에서 <code>IL2026</code>를 게시하지 않고 검사를 실패합니다.</li>
<li>CI는 Windows, Linux 및 macOS에서 runner의 RID를 모두 게시하고, 코드에 맞는 모든 Pull 요청에서 시작합니다.</li>
</ul>
<pre data-lang="shell"><code>dotnet fallout PublishTrimmed
dotnet fallout PublishAot</code></pre>
<h3 id="reading-the-warnings-your-own-publish-reports">자신의 출판 보고서를 읽고</h3>
<p>Quartz에 대한 보고서를 끄는 스위치와 함께 트리밍 게시.</p>
<p><code>true</code>로 돌아온 스위치로 각 전화 사이트에서 <code>IL2026</code>를 게시합니다. 즉, 설정이 계속 선택된 반영입니다.</p>
<table>
<thead>
<tr>
<th><code>true</code>에 설정된 속성</th>
<th>관련 기사</th>
</tr>
</thead>
<tbody><tr>
<td><code>QuartzTypeNameResolutionSupport</code></td>
<td><code>SimpleTypeLoader</code>, <code>JobType</code>, <code>BuiltInDbMetadataFactory</code>, <code>ValueConverter</code></td>
</tr>
<tr>
<td><code>QuartzLegacyComponentKeysSupport</code></td>
<td><code>QuartzPropertyBridge</code>, <code>SchedulerPluginFactory</code>, <code>ConfigurationBasedDbMetadataFactory</code></td>
</tr>
<tr>
<td><code>QuartzJobDataTypeConverterSupport</code></td>
<td><code>ValueConverter</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>경고는 도달성에 관하여 입니다.</strong> 폐쇄의 모든 것은 분석, 여부 또는 구성이 도달하지; 스위치는 폐쇄에서 분리 할 수없는 절반을 가지고있다.</li>
<li><strong>경고는 실패하지 않으며 실패는 경고하지 않을 수 있습니다.</strong> 트리메드 앱은 제거된 유형이며, 실행 시간에 찾을 수 있습니다. 이 작업에서 발견 된 실제 버그는 성공적인 출판을 통과했습니다. 한개는 새로운 경고없이 모든 트리밍 애플리케이션에 모든 영구 저장소을 파고 있습니다. 왜 캐러리가 실행되는지.</li>
<li>스위치를 가진 Quartz 일원을 naming 경고를 보고하십시오. Quartz는 아무도 기록하고, 각 잡아당기기 요구는 그(것)들을 검사합니다.</li>
</ul>
<p>남아있는 것은 <a href="https://github.com/quartznet/quartznet/issues/3341">#3341</a> : 드라이버의 반사는 Quartz의 레코드가 아닙니다. <code>IsAotCompatible</code>이 좁은 주장 이유입니다. <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#what-quartz-claims">↗ Quartz의 주장</a></p>
<h2 id="the-two-packages-that-are-not-trimmable">트리밍 할 수없는 두 가지 패키지</h2>
<p><code>Quartz.Serialization.Newtonsoft</code> 및 <code>Quartz.Dashboard</code>는 <code>IsTrimmable=false</code>를 선언, csproj 및 nuget.org에.</p>
<ul>
<li><strong>Newtonsoft:</strong> Json.NET은 유형에 반영되며 소스 생성 된 형태가 없습니다. Marked trimmable, 그것은 트리머가 회원을 제거 할 수 있도록 할 것입니다 작업 데이터 맵은 작업 실행가 발생할 때 실패. 기본 System.Text.Json serializer를 사용하여 Quartz에 내장되어 있습니다.</li>
<li><strong>Dashboard:</strong> Blazor Server는 <code>[Parameter]</code> 속성을 이름으로 설정하고, 유형별 페이지를 찾아, Blazor 패키지는 중개하지 않습니다. 트리밍 애플리케이션은 <a href="#/quartz-4.x/packages/http-api">HTTP API</a>를 대신하여 스케줄러를 구동한다. <code>Quartz.AspNetCore</code> 및 <code>Quartz.HttpClient</code>는 트리밍이 가능합니다.</li>
</ul>
<h2 id="how-this-compares">이 비교하는 방법</h2>
<table>
<thead>
<tr>
<th>도서관</th>
<th><code>IsAotCompatible</code> 선언</th>
<th>저장된 작업이 해결되는 방법</th>
</tr>
</thead>
<tbody><tr>
<td>Quartz</td>
<td>예, 좁게 설명합니다 (위 참조). <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#what-quartz-claims">↗ Quartz의 주장</a></td>
<td><code>JOB_CLASS_NAME</code>의 유형 이름, 등록 유형의 테이블에서 대답; <code>Quartz.TypeNameResolution.IsSupported</code>가 켜지면 반사</td>
</tr>
<tr>
<td><a href="https://github.com/Arcenox-co/TickerQ">TickerQ</a></td>
<td>예</td>
<td><code>FrozenDictionary</code>에 대한 소스 생성기 컴파일 시간에 채우기</td>
</tr>
<tr>
<td><a href="https://wolverinefx.io/guide/aot">Wolverine 6</a></td>
<td>예</td>
<td>핸들러 코드가 시간 앞서 생성되고 <code>TypeLoadMode.Static</code>로 로드됨</td>
</tr>
<tr>
<td><a href="https://github.com/HangfireIO/Hangfire">Hangfire</a></td>
<td>(<a href="https://github.com/HangfireIO/Hangfire/issues/2478">#2478</a> 오픈)</td>
<td><code>Type.GetType</code>을 통해 조립된 문자열</td>
</tr>
<tr>
<td>MassTransit</td>
<td>(<a href="https://github.com/MassTransit/MassTransit/discussions/4772">discussion</a>)가 없습니다.</td>
<td></td>
</tr>
<tr>
<td>Rebus</td>
<td>아무 것도 설명하지 않습니다 (개요 문제). <a href="https://github.com/rebus-org/Rebus/issues/1095">↗ open issue</a></td>
<td></td>
</tr>
</tbody></table>
<p>콜라벨, NCronJob, <code>FluentScheduler</code> 및 실버백은 언급하지 않습니다.</p>
<p>저장된 이름이 컴파일 시간 테이블에 대해 해결되고, 유형 이름이 때 비싼 경우 비용이 저렴합니다. <code>JOB_CLASS_NAME</code>은 기존 데이터베이스를 끊지 않고 변경할 수 없는 지속 가능한 계약이므로 Quartz는 이름과 응답을 유지하고 있습니다. 등록된 유형은 컴파일 시간보다 시작된 TickerQ와 같은 테이블입니다. 이때는 실행코드 생성이 되지 않습니다., 1개의 반사코드를 왼쪽으로 보고, 각 풀 요청에 기본 실행파일에서 실제 저장소를 실행합니다.</p>
<p>Json.NET 업스트림은 또한 <code>TrimMode=partial</code>로 출판하는 소비자에게 <code>IsTrimmable</code> 메타데이터가 없는 트림과 AOT 분석기를 실행합니다. Quartz 3.x는 진술을하지 않습니다 : <code>EnableTrimAnalyzer</code>는 csproj에서 언급됩니다. 이동 가이드를 참조하십시오. <a href="#/quartz-4.x/migration-guide#trimming-annotations">↗ 트리밍 주석</a></p>
`,
  en: `<p>A trimmed publish removes code the application does not reach; native AOT compiles the trimmed result into
an executable that needs no installed runtime. Both need everything used at run time to be visible in IL.
Quartz's position:</p>
<ul>
<li><code>Quartz</code> and seven side packages declare <code>IsAotCompatible</code>. Each is published by ILCompiler and run on
every pull request.</li>
<li>Every other shipped package declares whether it is trimmable.</li>
<li>A job type arriving as a string resolves from the types you registered. The reflective fallback is a
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">feature switch</a>, off in a trimmed publish, and so are the flat <code>quartz.*</code> keys that
name a component and job data converted through <code>TypeConverter</code>.</li>
<li>A trimmed publish reports no warning against Quartz.</li>
</ul>
<p>Deciding whether to try: <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#what-quartz-claims">what Quartz claims</a>. Ready to publish:
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-recipe">the recipe</a>.</p>
<h2 id="what-quartz-claims">What Quartz claims</h2>
<p><code>&lt;IsTrimmable&gt;true&lt;/IsTrimmable&gt;</code> neither promises that nothing reflects nor decides whether Quartz is
trimmed. Under <code>TrimMode=full</code> (default for console apps since .NET 7 and the Web SDK since .NET 8) every
assembly is trimmed member by member; under <code>TrimMode=partial</code> an unmarked assembly is copied whole. What
the mark always changes is which warnings you see:</p>
<ul>
<li>A trimmer collapses a <code>PackageReference</code> assembly's warnings into one
<code>IL2104: Assembly 'X' produced trim warnings</code> (<code>TrimmerSingleWarn</code>, true by default).</li>
<li><code>IL2026</code> (calling a <code>[RequiresUnreferencedCode]</code> API) is <em>not</em> collapsed for an assembly marked
<code>IsTrimmable</code>. You see each of Quartz's "this API needs reflection" messages, plus one line for the rest.</li>
</ul>
<p>A quiet build is not necessarily safe. To see everything:</p>
<pre data-lang="xml"><code>&lt;TrimmerSingleWarn&gt;false&lt;/TrimmerSingleWarn&gt;</code></pre>
<p><code>&lt;IsAotCompatible&gt;true&lt;/IsAotCompatible&gt;</code> claims only that nothing needs code <em>generated</em> at run time: no
<code>IL3050</code>. It turns on <code>IsTrimmable</code> and the trim, AOT and single-file analyzers. It does <strong>not</strong> claim that
no <code>IL2xxx</code> remains.</p>
<p>Eight packages declare it, and only those: each is referenced by a canary that is published natively and
<em>run</em> on every pull request, and whose native publish reports no warning against any Quartz package. The
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#which-packages-say-whether-they-can-be-trimmed">table below</a> names the canary for each. To list
dependencies that have not declared it:</p>
<pre data-lang="xml"><code>&lt;VerifyReferenceAotCompatibility&gt;true&lt;/VerifyReferenceAotCompatibility&gt;</code></pre>
<p>It reports <code>IL3058</code> per referenced assembly without <code>IsAotCompatible</code> metadata. Expect noise: the metadata
arrived in .NET 10, and many compatible libraries do not declare it. Treat the list as things to check.</p>
<h3 id="which-packages-say-whether-they-can-be-trimmed">Which packages say whether they can be trimmed</h3>
<table>
<thead>
<tr>
<th>Package</th>
<th>Trimmable</th>
<th><code>IsAotCompatible</code></th>
<th>What proves it natively</th>
<th>What a trimmed publish reports against it</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary</code>: a SQLite store, one over a registered <code>DbDataSource</code>, configuration binding, job data bound without <code>TypeConverter</code>, a type name refused once the switches are off, an application type declared once for job data and a typed input</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.Jobs</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary</code>: <code>DirectoryScanJob</code> finds its listener by name</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.Plugins</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary</code>: JSON and XML schedule files, structured job logging</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.Plugins.TimeZoneConverter</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary</code>, published without ICU: a zone only the converter resolves</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.HttpClient</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary.Wire</code>: drives the HTTP API over loopback, reads its event stream</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.AspNetCore</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary.Wire</code>: serves the HTTP API on Kestrel, and describes it to an OpenAPI generator</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.Dashboard.Agent</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary.Wire</code>: dials a hub, is driven down the tunnel</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.Extensions.Redis</code></td>
<td>yes</td>
<td>no: a canary needs a Redis server</td>
<td>—</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.Aspire</code></td>
<td>yes</td>
<td>no: its one path names a driver, which is <code>[RequiresUnreferencedCode]</code></td>
<td>—</td>
<td>that call site, at your <code>AddQuartzPersistentStore</code></td>
</tr>
<tr>
<td><code>Quartz.Weasel.SQLite</code></td>
<td>yes</td>
<td>yes</td>
<td><code>Quartz.Trimming.Canary</code>: creates the schema as a host starts; a store on it schedules, fires and reads back</td>
<td>nothing; <code>Weasel.Core</code> reports one <code>IL2093</code> of its own</td>
</tr>
<tr>
<td><code>Quartz.Weasel</code> and the five server dialect packages</td>
<td>yes</td>
<td>no: each dialect needs its database</td>
<td>—</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.EntityFrameworkCore</code></td>
<td>yes</td>
<td>no: it runs where <code>dotnet ef</code> builds the model, not in a published application</td>
<td>—</td>
<td>nothing</td>
</tr>
<tr>
<td><code>Quartz.Serialization.Newtonsoft</code></td>
<td><strong>no</strong></td>
<td>no</td>
<td>—</td>
<td>see <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-two-packages-that-are-not-trimmable">below</a></td>
</tr>
<tr>
<td><code>Quartz.Dashboard</code></td>
<td><strong>no</strong></td>
<td>no</td>
<td>—</td>
<td>see <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#the-two-packages-that-are-not-trimmable">below</a></td>
</tr>
</tbody></table>
<ul>
<li>Every trimmable package builds with the trim, AOT and single-file analyzers on and warnings as errors.
No package records a warning, and the build fails a canary publish that reports one against Quartz.</li>
<li>Nothing is suppressed in shipped assemblies to get there: an <code>UnconditionalSuppressMessage</code> in a library
would hide the risk from your application.</li>
<li><code>IsAotCompatible</code> is set only where a canary runs the package natively; the claim's reach is the canary's.
The packages without it are not known to be incompatible: nothing runs them natively on every pull request.</li>
</ul>
<h3 id="feature-switches">Feature switches</h3>
<p>Three switches put Quartz's reflection behind a setting. <code>PublishTrimmed</code> and <code>PublishAot</code> turn all three
off through the targets file in the <code>Quartz</code> package; nothing else changes.</p>
<table>
<thead>
<tr>
<th>Switch</th>
<th>MSBuild property</th>
<th>Off means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Quartz.TypeNameResolution.IsSupported</code></td>
<td><code>QuartzTypeNameResolutionSupport</code></td>
<td>a type name resolves only to a type you registered; an unknown name is refused naming the registration to add</td>
</tr>
<tr>
<td><code>Quartz.LegacyComponentKeys.IsSupported</code></td>
<td><code>QuartzLegacyComponentKeysSupport</code></td>
<td>a flat <code>quartz.*</code> key that names a component by type, or sets its properties by string, fails <code>AddQuartz</code> naming the code form</td>
</tr>
<tr>
<td><code>Quartz.JobData.IsTypeConverterCoercionSupported</code></td>
<td><code>QuartzJobDataTypeConverterSupport</code></td>
<td>a job data value that no <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#job-data-conversions">built-in conversion</a> handles is refused naming both types</td>
</tr>
</tbody></table>
<p>All three default to <code>true</code>; under <code>PublishTrimmed</code> or <code>PublishAot</code> the package defaults them to <code>false</code>.
A <code>dotnet run</code> of a <code>PublishTrimmed</code> project has them off too, through <code>runtimeconfig.json</code>, so what you
see in development is what the publish does.</p>
<p>What registers a type, for the first switch: <code>AddJob&lt;TJob&gt;()</code>, <code>AddJobType&lt;TJob&gt;()</code>,
<code>JobBuilder.Create&lt;TJob&gt;()</code>, <code>OfType&lt;TJob&gt;()</code>, <code>ScheduleJob&lt;TJob&gt;()</code>, <code>TriggerBuilder.Create&lt;TJob&gt;()</code>,
<code>new JobType(typeof(TJob))</code>, <code>UseTypeLoader(o =&gt; o.Map(name, typeof(TJob)))</code>. <code>[QuartzJob]</code> registers
through the generated <code>AddDeclaredJobs()</code>. A name is matched as stored, with or without its version, and in
its 3.x spelling. <code>Quartz.Jobs</code> registers nothing by itself: a trimmed application that schedules
<code>NoOpJob</code> calls <code>AddJobType&lt;NoOpJob&gt;()</code>.</p>
<p>What stops working, and the message:</p>
<table>
<thead>
<tr>
<th>Off</th>
<th>What fails</th>
<th>Message</th>
</tr>
</thead>
<tbody><tr>
<td>Type names</td>
<td><code>ITypeLoader.LoadType</code> of an unregistered name: a schedule file, the <code>Quartz:Schedule</code> section, a <code>.type</code> key</td>
<td><code>TypeLoadException</code>: <em>Type 'X' is not registered, and this publish does not resolve type names by reflection (Quartz.TypeNameResolution.IsSupported is false). Register the job type with <code>AddJob&lt;T&gt;()</code> or <code>AddJobType&lt;T&gt;()</code> …</em></td>
</tr>
<tr>
<td>Type names</td>
<td>a stored <code>JOB_CLASS_NAME</code>, or a job type in a request body, nothing registered</td>
<td>the job lists and loads; its first fire fails to instantiate with the same text, and the trigger goes to <code>ERROR</code></td>
</tr>
<tr>
<td>Type names</td>
<td><code>UseSqlite(connectionString)</code> and its siblings, <code>quartz.dataSource.&lt;name&gt;.provider</code></td>
<td><code>SchedulerConfigException</code> at startup: <em>Driver 'X' is described by type names, which this publish does not resolve … Pass the driver's DbProviderFactory</em></td>
</tr>
<tr>
<td>Component keys</td>
<td><code>quartz.jobStore.type</code>, <code>quartz.threadPool.type</code>, <code>quartz.serializer.type</code>, <code>quartz.scheduler.typeLoadHelper.type</code>, <code>quartz.scheduler.jobFactory.type</code>, <code>quartz.scheduler.instanceIdGenerator.type</code>, <code>quartz.timeProvider.type</code>, <code>quartz.jobStore.driverDelegateType</code>, <code>quartz.jobStore.driverDelegateInitString</code>, <code>quartz.jobStore.lockHandler.type</code>, <code>quartz.dataSource.&lt;name&gt;.connectionProvider.type</code>, <code>quartz.dbprovider.*</code>, <code>quartz.plugin.*</code>, and a component's leftover keys</td>
<td><code>SchedulerConfigException</code> from <code>AddQuartz</code> (<code>GetScheduler()</code> for <code>quartz.plugin.*</code>): <em>Configuration property 'X' names a component or sets its properties by string, which this publish does not do … In code, <code>UseJobStore&lt;T&gt;()</code> …</em></td>
</tr>
<tr>
<td>Job data</td>
<td>a value onto a job property that no built-in conversion handles: a string onto <code>Version</code>, <code>CultureInfo</code> or a type of your own; a <code>DateTime</code> onto a <code>string</code></td>
<td><code>NotSupportedException</code>, behind the property's name: <em>A System.String cannot be converted to System.Version without a TypeConverter, and this publish does not convert through TypeConverter (Quartz.JobData.IsTypeConverterCoercionSupported is false) …</em></td>
</tr>
<tr>
<td>Job data</td>
<td><code>null</code> for a struct property whose type declares a parameterless constructor</td>
<td>not an error: the property gets the struct's zeroed default, and the constructor does not run</td>
</tr>
</tbody></table>
<p>The job factory logs a refused value as a warning (event <code>4009</code>) even under the default
<code>PropertyMismatchBehavior.Ignore</code>, and the job runs with that property as its constructor set it; under
<code>Throw</code> the job fails to instantiate instead.</p>
<p>Quartz's own spellings keep working with the second switch off, mapped to the type with no reflection:
<code>quartz.jobStore.type</code> = <code>RAMJobStore</code>; <code>quartz.threadPool.type</code> = <code>SimpleThreadPool</code>/<code>DefaultThreadPool</code>;
<code>quartz.serializer.type</code> = <code>stj</code>/<code>json</code>; <code>quartz.scheduler.instanceId</code> = <code>SYS_PROP</code>. Every value key binds
as before. <code>quartz.jobStore.type</code> = <code>JobStoreTX</code>/<code>LocalTransactionJobStore</code> or
<code>JobStoreCMT</code>/<code>ExternalTransactionJobStore</code> is accepted beside a <code>UsePersistentStore</code> call in code, which it
loses to as it always did, and refused on its own: a persistent store named by keys alone names its driver
by type, which the first switch refuses, and mapping the key to the store's type would root the whole
ADO.NET store in every trimmed application.</p>
<h4 id="job-data-conversions">Job data conversions</h4>
<p>These convert with the third switch off, exactly as their <code>TypeConverter</code> does: under the invariant
culture, hexadecimal integers after <code>#</code>, <code>0x</code> or <code>&amp;h</code>, enum names in any case and combined with commas, a
blank string as <code>MinValue</code> for a date or a time, and an empty one as <code>null</code> for <code>Nullable&lt;T&gt;</code>.</p>
<table>
<thead>
<tr>
<th>From</th>
<th>To</th>
</tr>
</thead>
<tbody><tr>
<td><code>string</code></td>
<td>a primitive, <code>decimal</code>, an enum, <code>Guid</code>, <code>TimeSpan</code>, <code>DateTime</code>, <code>DateTimeOffset</code>, <code>DateOnly</code>, <code>TimeOnly</code>, <code>Half</code>, <code>Int128</code>, <code>UInt128</code>, <code>Uri</code>, or the <code>Nullable&lt;T&gt;</code> of one</td>
</tr>
<tr>
<td>a number</td>
<td>a primitive; an enum, from an integral number; <code>string</code></td>
</tr>
<tr>
<td>an enum</td>
<td><code>string</code>; any target above, through its number</td>
</tr>
<tr>
<td><code>bool</code>, <code>char</code>, <code>Guid</code>, <code>TimeSpan</code>, <code>Uri</code></td>
<td><code>string</code></td>
</tr>
</tbody></table>
<p>An enum that declares its own <code>[TypeConverter]</code> is left to that converter, which needs the switch on.</p>
<p>To opt back in:</p>
<pre data-lang="xml"><code>&lt;PropertyGroup&gt;
  &lt;QuartzTypeNameResolutionSupport&gt;true&lt;/QuartzTypeNameResolutionSupport&gt;
  &lt;QuartzLegacyComponentKeysSupport&gt;true&lt;/QuartzLegacyComponentKeysSupport&gt;
  &lt;QuartzJobDataTypeConverterSupport&gt;true&lt;/QuartzJobDataTypeConverterSupport&gt;
&lt;/PropertyGroup&gt;</code></pre>
<p>The publish then keeps the reflection and reports <code>IL2026</code> at each guarded call site in <code>Quartz</code>. The
trimmer may still have removed what the reflection looks for; the switches exist because that is not
something a warning can rule out.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  A <code>ProjectReference</code> to Quartz needs the targets file
The switches reach a <code>PackageReference</code> consumer through <code>buildTransitive</code>. A project that references
<code>Quartz.csproj</code> directly imports <code>src/Quartz/buildTransitive/net10.0/Quartz.targets</code> by path, as the
canaries do. Without a setting, ILLink and ILCompiler ignore the guard and report <code>IL2026</code> at every guarded
call, and the publish keeps the reflection.</p>
</blockquote>
<h3 id="what-still-warns-and-what-to-do-about-it">What still warns, and what to do about it</h3>
<p>Nothing in Quartz warns on its own. Job data coerced onto a job property through <code>TypeDescriptor</code> was the
last (<code>ValueConverter</code>'s <code>IL2026</code> and <code>IL2067</code>), and is now the third switch; the
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#job-data-conversions">built-in conversions</a> cover what job data carries in practice.</p>
<p>What is left is a decision you make at compile time, and the compiler tells you:</p>
<table>
<thead>
<tr>
<th>What names a type as text</th>
<th>Where you meet it</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td>A driver, chosen by name</td>
<td><code>UseSqlServer(connectionString)</code> and its siblings, <code>[RequiresUnreferencedCode]</code></td>
<td><a href="#/quartz-4.x/how-tos/trimming-and-native-aot#register-the-store-with-the-driver-s-factory">hand over the driver's factory</a>; trimmed, the name fails at startup</td>
</tr>
<tr>
<td>A job's type, spelled as a string</td>
<td><code>JobType(string)</code>, the <code>string</code> → <code>JobType</code> cast, a schedule file, a request body, <code>JOB_CLASS_NAME</code></td>
<td>register the type with <code>AddJob&lt;TJob&gt;()</code> or <code>AddJobType&lt;TJob&gt;()</code>; that is what the name resolves from</td>
</tr>
<tr>
<td>The flat <code>quartz.*</code> keys</td>
<td><code>AddQuartz(NameValueCollection)</code>, <code>quartz.plugin.*</code>, <code>quartz.dbprovider.*</code></td>
<td>configure in code or from <code>appsettings.json</code>; the <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">value keys</a> still bind</td>
</tr>
</tbody></table>
<p>Retry classification reports nothing. It reads <code>SqlError.Number</code>, <code>SqliteException.SqliteErrorCode</code> and
Firebird's <code>SQLSTATE</code> by name, and Quartz keeps each with <code>[DynamicDependency]</code> whenever that driver is in
the application. (Earlier releases let the trimmer remove them, and a SQLite store then gave up on a busy
database instead of retrying it.)</p>
<p>The only real work is registering job types, and <code>AddJob&lt;TJob&gt;()</code> does that.</p>
<h2 id="the-recipe">The recipe</h2>
<h3 id="register-the-store-with-the-driver-s-factory">Register the store with the driver's factory</h3>
<p>Quartz references no driver, so <code>UseSqlite(connectionString)</code> resolves the driver's connection, command and
parameter types from strings. With the <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">type-name switch</a> off, the container fails to
build with a <code>SchedulerConfigException</code> naming this section; with it on, the trimmer may have removed the
types and the failure is <code>Cannot instantiate type which has no empty constructor</code>. Every <code>Use&lt;Db&gt;</code> also
takes the driver's <code>DbProviderFactory</code>, which names nothing:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    // The driver's own factory, rather than its name. Nothing is resolved from a string, so
    // there is nothing for the trimmer to have removed.
    store.UseSqlite(SqliteFactory.Instance, connectionString);
}));</code></pre>
<p>The factory creates the connection, which creates commands and their parameters. <code>SqlClientFactory.Instance</code>,
<code>NpgsqlFactory.Instance</code>, <code>MySqlConnectorFactory.Instance</code> and the others work the same; the
<a href="#/quartz-4.x/configuration/reference#naming-a-driver-or-handing-over-its-factory">configuration reference</a> lists
them, including Oracle, which needs two settings a factory cannot carry.</p>
<h3 id="or-take-connections-from-a-registered-dbdatasource">Or take connections from a registered <code>DbDataSource</code></h3>
<p>A <code>DbDataSource</code> in the container (pooling, type mappers, logging, Aspire) names no type either: it hands
over every connection, and Quartz reads only the type-free half of the driver's description.
<code>UseSqlite(db =&gt; db.UseRegisteredDataSource = true)</code> still warns, because the same callback could set a
connection string instead. Register it with the two calls that overload makes:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    // What UseSqlite(db =&gt; db.UseRegisteredDataSource = true) registers, as the two calls it makes.
    // The data source hands over every connection, so only the type-free half of the driver
    // description is read and nothing is resolved from a string.
    store.UseDriverDelegate&lt;SQLiteDelegate&gt;();
    store.UseDataSource(db =&gt;
    {
        db.Provider = DataSourceOptions.Providers.Sqlite;
        db.UseRegisteredDataSource = true;
    });
}));</code></pre>
<p>The canary runs this natively over a <code>DbDataSource</code> of its own, with no connection string configured.</p>
<h3 id="name-job-types-as-types">Name job types as types</h3>
<p>The generic registrations point the trimmer at the job type and declare what Quartz reflects over: public
constructors, public properties and implemented interfaces.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // AddJob&lt;T&gt; declares what Quartz reflects over on a job — its public constructors, its
    // public properties and the interfaces it implements — so the trimmer keeps exactly those,
    // and the store finds the type when it reads JOB_CLASS_NAME back as a string.
    q.AddJob&lt;ReportingJob&gt;(job =&gt; job.WithIdentity("reporting").StoreDurably());

    q.AddTrigger(trigger =&gt; trigger
        .ForJob("reporting")
        .WithSimpleSchedule(schedule =&gt; schedule.WithInterval(TimeSpan.FromHours(1)).RepeatForever()));
});</code></pre>
<ul>
<li>Annotated: <code>JobBuilder.Create&lt;TJob&gt;()</code>, <code>OfType&lt;TJob&gt;()</code>, <code>AddJob&lt;TJob&gt;()</code>, <code>AddJobType&lt;TJob&gt;()</code>,
<code>ScheduleJob&lt;TJob&gt;</code>, <code>TriggerBuilder.Create&lt;TJob&gt;()</code>. Each also registers the type by name, which is
what a string — <code>JobType(string)</code>, a schedule file, a stored row — resolves from in a trimmed publish.</li>
<li>Wrapping one in your own generic method: annotate the forwarding type parameter too; the trim analyzer
says where.</li>
<li>A type the trimmed application never registers is refused by name, not found by reflection. The message
says which call to add.</li>
</ul>
<h3 id="declare-your-own-job-data-and-input-types">Declare your own job-data and input types</h3>
<p><code>PublishTrimmed</code> (implied by <code>PublishAot</code>) sets the <code>System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault</code>
feature switch to false. Two serializers then need metadata for a type of your own:</p>
<table>
<thead>
<tr>
<th>Serializer</th>
<th>Writes</th>
<th>Used by</th>
</tr>
</thead>
<tbody><tr>
<td>The store's <code>IObjectSerializer</code></td>
<td>triggers, calendars, <code>JobDataMap</code>s</td>
<td>a persistent job store</td>
</tr>
<tr>
<td><code>IJobInputSerializer</code></td>
<td>an <code>IJob&lt;TInput&gt;</code>'s input</td>
<td>every store, <code>RAMJobStore</code> included</td>
</tr>
</tbody></table>
<p>Quartz's source-generated contract already covers:</p>
<ul>
<li>every trigger and calendar type, <code>CronExpression</code>, and the <code>NameValueCollection</code> written under
<code>useProperties</code>;</li>
<li><code>JobDataMap</code> values of the types <code>DataMapExtensions</code> has accessors for: <code>string</code>, <code>bool</code>, <code>char</code>, <code>int</code>,
<code>long</code>, <code>float</code>, <code>double</code>, <code>decimal</code>, <code>DateTime</code>, <code>DateTimeOffset</code>, <code>TimeSpan</code>, <code>Guid</code>,
<code>Dictionary&lt;string, string&gt;</code>;</li>
<li>your own trigger and calendar types, via <code>AddTriggerSerializer&lt;TTrigger&gt;</code> and
<code>AddCalendarSerializer&lt;TCalendar&gt;</code>.</li>
</ul>
<p>Anything else of your own, such as a job-data enum or an input record, needs generated metadata:</p>
<pre data-lang="csharp"><code>// A job data value type of this application's own, which no contract of Quartz's can name.
public enum ReportFormat
{
    Csv,
    Pdf
}

// A typed job's input: an IJob&lt;ReportRequest&gt; is scheduled with UsingInput(new ReportRequest(…)).
public sealed record ReportRequest(string Title, ReportFormat Format);

// The metadata the scheduler is handed. Only a trimmed or native AOT publish needs it: with reflection
// on, the resolver chain still ends in reflection and this changes nothing.
[JsonSourceGenerationOptions(GenerationMode = JsonSourceGenerationMode.Metadata)]
[JsonSerializable(typeof(ReportFormat))]
[JsonSerializable(typeof(ReportRequest))]
internal sealed partial class ReportJsonContext : JsonSerializerContext;</code></pre>
<p>Hand it to the scheduler once. Both serializers read it:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(store =&gt; store.UseSqlite(SqliteFactory.Instance, connectionString));

    // Once, for both serializers: the store's, which writes job data, and the one that writes
    // an IJob&lt;TInput&gt;'s input, which every store uses.
    q.AddJsonTypeInfoResolver(ReportJsonContext.Default);
});</code></pre>
<ul>
<li>Resolvers are asked after Quartz's contract and before reflection, in the order added. For several
contexts, call it once for each.</li>
<li>With reflection on it changes nothing, so configure it unconditionally.</li>
<li>Under <code>AddQuartz("name", …)</code> it reaches that scheduler's serializers only.</li>
<li>Job data reads a declared object back as a <code>Dictionary&lt;string, string&gt;</code> of its members; see the table
below. An input comes back as its own type.</li>
<li>The store-level <code>store.UseSystemTextJsonSerializer(r =&gt; r.AddTypeInfoResolver(…))</code> still works, for job
data only: it does not reach inputs.</li>
<li>The HTTP API reads the container's registry instead. See
<a href="#/quartz-4.x/packages/system-text-json#making-custom-serializers-visible-outside-the-job-store">System.Text.Json</a>.</li>
</ul>
<p>A declared job-data object reads back member by member:</p>
<table>
<thead>
<tr>
<th>Member written as</th>
<th>Reads back as</th>
</tr>
</thead>
<tbody><tr>
<td>a string</td>
<td>the string</td>
</tr>
<tr>
<td>a number or a boolean</td>
<td>its JSON text: <code>"3"</code>, <code>"true"</code></td>
</tr>
<tr>
<td>null</td>
<td><code>null</code></td>
</tr>
<tr>
<td>an object</td>
<td>its JSON text</td>
</tr>
<tr>
<td>a collection</td>
<td>refused with a <code>JsonSerializationException</code> when the map is written, naming the entry, the type and the member</td>
</tr>
</tbody></table>
<p>A declared collection stored as the value itself is refused the same way. Neither reaches the store.</p>
<p>Without the metadata, the write fails, and the message names the type and <code>AddJsonTypeInfoResolver</code>:</p>
<table>
<thead>
<tr>
<th>Missing metadata for</th>
<th>Fails when</th>
<th>Exception</th>
</tr>
</thead>
<tbody><tr>
<td>A job-data class or record</td>
<td>the job data map is written, reflection or not</td>
<td><code>JsonSerializationException</code></td>
</tr>
<tr>
<td>A job-data enum</td>
<td>the job data map is written</td>
<td><code>JsonSerializationException</code>, wrapping System.Text.Json's <code>NotSupportedException</code></td>
</tr>
<tr>
<td>An <code>IJob&lt;TInput&gt;</code> input</td>
<td>it is scheduled, or a stored one is read as the job runs</td>
<td><code>NotSupportedException</code></td>
</tr>
</tbody></table>
<blockquote class="warn">
<p><strong>WARNING</strong>  Turning reflection back on is not a way round this
<code>&lt;JsonSerializerIsReflectionEnabledByDefault&gt;true&lt;/JsonSerializerIsReflectionEnabledByDefault&gt;</code> does not
help: the trimmer has already removed what reflection needs. In one console application the write then
failed with <code>FileNotFoundException: Could not load file or assembly 'System.Private.Uri'</code>, under
<code>TrimMode=partial</code> as well as <code>full</code>. The .NET documentation lists reflection-based serializers as
incompatible with trimming; use source generation.</p>
</blockquote>
<h3 id="configuration-binds-as-it-is">Configuration binds as it is</h3>
<p>No action needed. The <code>Quartz</code> section of <code>appsettings.json</code> binds to <code>QuartzSchedulerOptions</code> and its
siblings through a compiler-generated binder, not <code>ConfigurationBinder</code>'s reflection, so file configuration is
as AOT-safe as code. (With the reflection binder, the canary published natively but silently left
<code>MaxBatchSize</code>, <code>ShutdownJobInterruption</code> and the scheduler context at their defaults; this was the last
<code>IL3050</code>.)</p>
<p>The flat <code>quartz.*</code> keys bind their values as before. A key that names a component by type, or sets a
component's properties by string, is refused under trimming unless <code>QuartzLegacyComponentKeysSupport</code> is
<code>true</code>; Quartz's own spellings of a store, a thread pool, a serializer and <code>SYS_PROP</code> are the exception.
See <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">Feature switches</a>.</p>
<h2 id="the-worked-example">The worked example</h2>
<p><code>src/Quartz.Trimming.Canary</code> in the repository publishes both ways and runs. It checks, in order:</p>
<ol>
<li><strong>The serializer.</strong> Asserts <code>JsonSerializer.IsReflectionEnabledByDefault</code> is false, then round-trips
every blob a job store writes (all five trigger types, all seven calendar types plus a chained one, a
<code>JobDataMap</code>, a <code>NameValueCollection</code>, a <code>CronExpression</code>) through <code>SystemTextJsonObjectSerializer</code>,
reading each back as the type <code>StdAdoDelegate</code> asks for and comparing re-serialized payloads byte for
byte.</li>
<li><strong>The store.</strong> Creates SQLite from Quartz's schema with <code>UseSqlite(SqliteFactory.Instance, …)</code> and
<code>SchemaProvisioning.Validate</code>, schedules a job, waits for it to fire (the job type comes back out of
<code>JOB_CLASS_NAME</code> as a string), and reads the job and trigger back through <code>IScheduler</code>.</li>
<li><strong>Weasel.</strong> Under a real <code>IHost</code>, <code>UseWeaselForSqlite()</code> creates the schema on an empty database as the
host starts (<code>Quartz.Weasel.SQLite</code>); the store validates it, schedules, fires and reads back.</li>
<li><strong>A registered <code>DbDataSource</code>.</strong> A <code>DbDataSource</code> of the canary's own over <code>SqliteConnection</code>,
registered as an application registers Npgsql's, and taken with <code>UseRegisteredDataSource</code>. No connection
string is configured. It asserts the store's connection provider holds this data source and no connection
string, provisions the schema, schedules, fires, reads back, and counts the connections the data source
handed out.</li>
<li><strong>The binding.</strong> Builds a scheduler from an in-memory <code>IConfiguration</code> and reads ten values back from
the components: the scheduler name, thread pool size, scheduler context, and the rest from options.</li>
<li><strong>The side packages.</strong> <code>DirectoryScanJob</code> scans a directory and finds its listener in the container by
the name in its job data (<code>Quartz.Jobs</code>); a <code>quartz_jobs.json</code> and a <code>quartz_jobs.xml</code> each name a job's
type as text, and the job fires, with the structured job history plugin listening (<code>Quartz.Plugins</code>);
<code>TimeZones.FindById</code> answers an id .NET alone refuses, through <code>UseTimeZoneConverter</code>
(<code>Quartz.Plugins.TimeZoneConverter</code>). The canary publishes with <code>InvariantGlobalization</code> for the last:
with ICU present .NET converts every IANA and Windows id itself, and no id ever reaches a resolver.</li>
<li><strong>Retry classification.</strong> A <code>SqliteException</code> reporting busy or locked, wrapped the way the store wraps
it, is transient; a constraint failure is not. The answer comes from <code>SqliteErrorCode</code>, read by name.</li>
<li><strong>Type names.</strong> Asserts both <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#feature-switches">feature switches</a> read <code>false</code>. A registered job's name
resolves through the container's <code>ITypeLoader</code>; <code>NoOpJob</code>, registered with <code>AddJobType&lt;NoOpJob&gt;()</code>,
resolves under its 4.x spelling and the 3.x one a database may hold; a type that exists in the
executable but was never registered is refused with the <code>TypeLoadException</code> that names <code>AddJob&lt;T&gt;()</code>
and the switch. That line is what shows reflection is off rather than unset: with it on, the runtime
finds the type. Then <code>AddQuartz</code> over a property bag naming <code>Quartz.Simpl.RAMJobStore</code> builds a
scheduler, and one naming a store Quartz does not ship is refused naming <code>UseJobStore&lt;T&gt;()</code>.</li>
<li><strong>Job data.</strong> Asserts the third switch reads <code>false</code>. A job fires whose <code>int</code>, enum, <code>Guid</code>,
<code>TimeSpan</code>, <code>DateOnly</code>, <code>TimeOnly</code>, <code>Half</code>, <code>Int128</code> and <code>UInt128</code> properties are set from string job
data, the last five written as their own <code>ToString</code> writes them; a missing value for an <code>int?</code> is <code>null</code>
and for a struct its zeroed default; a <code>Version</code> from <code>"1.2.3"</code> is refused with the message that names the property,
both types and the switch. With the switch on, <code>VersionConverter</code> would have read it.</li>
<li><strong>Application types.</strong> A record of the canary's own, declared once with <code>AddJsonTypeInfoResolver</code> and
nowhere else, goes into a SQLite store as job data and comes back as its members, and as an
<code>IJob&lt;TInput&gt;</code> input comes back as itself. An input type nothing declared is refused naming the call.</li>
</ol>
<p><code>src/Quartz.Trimming.Canary.Wire</code> does the same for the three packages that put a scheduler on a wire. One
process serves a scheduler with <code>Quartz.AspNetCore</code> on Kestrel, drives it with <code>Quartz.HttpClient</code> over
loopback, and dials a second scheduler out through <code>Quartz.Dashboard.Agent</code> to a hub on the same Kestrel.
Each step is a round trip:</p>
<table>
<thead>
<tr>
<th>Step</th>
<th>What it does over HTTP</th>
</tr>
</thead>
<tbody><tr>
<td>metadata</td>
<td>reads the scheduler's name, status and job store</td>
</tr>
<tr>
<td>schedule</td>
<td>schedules a job with a cron trigger</td>
</tr>
<tr>
<td>read-back</td>
<td>reads the job, its data, the trigger and the group listing</td>
</tr>
<tr>
<td>not-found</td>
<td>reads a missing job as <code>null</code>, from a <code>404</code> with problem details</td>
</tr>
<tr>
<td>events-open</td>
<td>opens the server-sent event stream and waits until it is live</td>
</tr>
<tr>
<td>pause, resume</td>
<td>changes the trigger's state and reads it back</td>
</tr>
<tr>
<td>trigger</td>
<td>triggers the job with extra data and waits for it to run on the server</td>
</tr>
<tr>
<td>events</td>
<td>reads the pause, the resume, the firing and the execution off the stream</td>
</tr>
<tr>
<td>history</td>
<td>lists the execution, then reads it back alone with its captured log</td>
</tr>
<tr>
<td>statistics</td>
<td>counts the run in buckets of a day</td>
</tr>
<tr>
<td>delete</td>
<td>deletes the job, and its trigger with it</td>
</tr>
<tr>
<td>newer-host</td>
<td>reads a listing carrying names this client has no member for</td>
</tr>
</tbody></table>
<p>Then it does what an OpenAPI generator does. The API explorer describes the endpoints, and <code>JsonSchemaExporter</code>
exports a schema for every type they name.</p>
<p>Its host calls <code>AddJobType&lt;TJob&gt;()</code> for the job the client names, which is what a trimmed host serving the
API has to do for every job type a caller may send.</p>
<p>The agent half speaks the <a href="#/quartz-4.x/packages/dashboard-agent">dashboard agent</a> protocol against a hub the canary
carries, because the real hub lives in <code>Quartz.Dashboard</code>, which is not trimmable. The hub uses the
protocol's own records, so the payloads cannot drift from what a dashboard sends:</p>
<table>
<thead>
<tr>
<th>Step</th>
<th>What goes down the tunnel</th>
</tr>
</thead>
<tbody><tr>
<td>register</td>
<td>the agent connects with its bearer token and registers; the hub reads its routes</td>
</tr>
<tr>
<td>heartbeat</td>
<td>a heartbeat arrives on the interval the hub set</td>
</tr>
<tr>
<td>details</td>
<td>a <code>GET</code> of the scheduler, answered as a <code>SchedulerDto</code></td>
</tr>
<tr>
<td>schedule</td>
<td>a <code>POST</code> with a job and a cron trigger; the job's type travels as a string</td>
</tr>
<tr>
<td>read-back</td>
<td>the job, read back as a <code>JobDetailDto</code></td>
</tr>
<tr>
<td>watch</td>
<td>the hub asks for events; the agent opens its client-to-server stream</td>
</tr>
<tr>
<td>trigger</td>
<td>the job is triggered, runs in the agent's scheduler, and its <code>JobExecuted</code> comes up the stream</td>
</tr>
<tr>
<td>refused</td>
<td>a <code>Shutdown</code> the agent was configured to refuse, answered <code>403</code> with problem details</td>
</tr>
<tr>
<td>not-found</td>
<td>a missing job, answered <code>404</code> with problem details</td>
</tr>
<tr>
<td>unregister</td>
<td>the agent's scheduler shuts down and the agent says goodbye</td>
</tr>
</tbody></table>
<p>Both csprojs:</p>
<pre data-lang="xml"><code>&lt;PublishTrimmed&gt;true&lt;/PublishTrimmed&gt;
&lt;TrimMode&gt;full&lt;/TrimMode&gt;
&lt;ILLinkTreatWarningsAsErrors&gt;false&lt;/ILLinkTreatWarningsAsErrors&gt;
&lt;IlcTreatWarningsAsErrors&gt;false&lt;/IlcTreatWarningsAsErrors&gt;</code></pre>
<ul>
<li><strong>No</strong> <code>TrimmerRootAssembly</code> and no suppressions file, so a missing <code>JsonTypeInfo</code> or removed constructor
shows up.</li>
<li>Warnings are not errors, because each canary reports one on purpose: <code>TrimWitness</code>, a <code>Type.GetType</code> over
a string the analysis cannot see. The build target reads the report, requires that <code>IL2057</code>, and fails on
any warning against a Quartz type. A publish without the witness is one whose trimmer or compiler did not
run. (ILCompiler has no <code>--link-attributes</code>, so reading the report is the one check both publishes share.)</li>
<li>Both import <code>src/Quartz/buildTransitive/net10.0/Quartz.targets</code> by path, which is what a
<code>PackageReference</code> consumer gets for free: it turns the three switches off, and without it the publish
reports <code>IL2026</code> at every guarded call and fails the check.</li>
<li>CI publishes and <em>starts</em> both for the runner's RID, on Windows, Linux and macOS, on every pull request
that touches code.</li>
</ul>
<pre data-lang="shell"><code>dotnet fallout PublishTrimmed
dotnet fallout PublishAot</code></pre>
<h3 id="reading-the-warnings-your-own-publish-reports">Reading the warnings your own publish reports</h3>
<p>A trimmed publish with the switches off reports nothing against Quartz.</p>
<p>With a switch set back to <code>true</code>, the publish reports <code>IL2026</code> at each call site it guards. That is the
reflection the setting chose to keep:</p>
<table>
<thead>
<tr>
<th>Property set to <code>true</code></th>
<th>Reported against</th>
</tr>
</thead>
<tbody><tr>
<td><code>QuartzTypeNameResolutionSupport</code></td>
<td><code>SimpleTypeLoader</code>, <code>JobType</code>, <code>BuiltInDbMetadataFactory</code>, <code>ValueConverter</code></td>
</tr>
<tr>
<td><code>QuartzLegacyComponentKeysSupport</code></td>
<td><code>QuartzPropertyBridge</code>, <code>SchedulerPluginFactory</code>, <code>ConfigurationBasedDbMetadataFactory</code></td>
</tr>
<tr>
<td><code>QuartzJobDataTypeConverterSupport</code></td>
<td><code>ValueConverter</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>Warnings are about reachability.</strong> Everything in the closure is analysed, whether or not your
configuration reaches it; the switches are what take the unreachable half out of the closure.</li>
<li><strong>Warnings are not failures, and failures may not warn.</strong> What breaks a trimmed app is a removed type,
found at run time. Both real bugs found in this work passed a successful publish; one broke every
persistent store in every trimmed application with no new warning. That is why the canary runs.</li>
<li><strong>Report</strong> any warning naming a Quartz member with the switches off. Quartz records none, and every
pull request checks that.</li>
</ul>
<p>What remains is <a href="https://github.com/quartznet/quartznet/issues/3341">#3341</a>: the reflection in the drivers
themselves, which is not Quartz's to record. It is why <code>IsAotCompatible</code> is
<a href="#/quartz-4.x/how-tos/trimming-and-native-aot#what-quartz-claims">the narrow claim</a>.</p>
<h2 id="the-two-packages-that-are-not-trimmable">The two packages that are not trimmable</h2>
<p><code>Quartz.Serialization.Newtonsoft</code> and <code>Quartz.Dashboard</code> declare <code>IsTrimmable=false</code>, in the csproj and on
nuget.org.</p>
<ul>
<li><strong>Newtonsoft:</strong> Json.NET reflects over types and has no source-generated form. Marked trimmable, it would
let the trimmer remove members a job data map is deserialized into, failing when a job fires. Use the
default System.Text.Json serializer, built into <code>Quartz</code>.</li>
<li><strong>Dashboard:</strong> Blazor Server sets <code>[Parameter]</code> properties by name and finds pages by type, and the Blazor
packages are not trimmable either. A trimmed application drives its schedulers over the
<a href="#/quartz-4.x/packages/http-api">HTTP API</a> instead; <code>Quartz.AspNetCore</code> and <code>Quartz.HttpClient</code> are trimmable.</li>
</ul>
<h2 id="how-this-compares">How this compares</h2>
<table>
<thead>
<tr>
<th>Library</th>
<th>Declares <code>IsAotCompatible</code></th>
<th>How a stored job is resolved</th>
</tr>
</thead>
<tbody><tr>
<td>Quartz</td>
<td>yes, narrowly (see <a href="#/quartz-4.x/how-tos/trimming-and-native-aot#what-quartz-claims">above</a>)</td>
<td>a type name in <code>JOB_CLASS_NAME</code>, answered from a table of registered types; reflection only when <code>Quartz.TypeNameResolution.IsSupported</code> is on</td>
</tr>
<tr>
<td><a href="https://github.com/Arcenox-co/TickerQ">TickerQ</a></td>
<td>yes</td>
<td>against a <code>FrozenDictionary</code> its source generator fills at compile time</td>
</tr>
<tr>
<td><a href="https://wolverinefx.io/guide/aot">Wolverine 6</a></td>
<td>yes</td>
<td>handler code generated ahead of time and loaded with <code>TypeLoadMode.Static</code></td>
</tr>
<tr>
<td><a href="https://github.com/HangfireIO/Hangfire">Hangfire</a></td>
<td>no (<a href="https://github.com/HangfireIO/Hangfire/issues/2478">#2478</a> open)</td>
<td>an assembly-qualified string, through <code>Type.GetType</code></td>
</tr>
<tr>
<td>MassTransit</td>
<td>no (<a href="https://github.com/MassTransit/MassTransit/discussions/4772">discussion</a>)</td>
<td></td>
</tr>
<tr>
<td>Rebus</td>
<td>no (<a href="https://github.com/rebus-org/Rebus/issues/1095">open issue</a>)</td>
<td></td>
</tr>
</tbody></table>
<p>Coravel, NCronJob, FluentScheduler and Silverback do not mention it.</p>
<p>The claim is cheap when a stored name is resolved against a compile-time table, and expensive when it is a
<em>type</em> name. <code>JOB_CLASS_NAME</code> is a persisted contract that cannot change without breaking existing
databases, so Quartz keeps the name and changes what answers it: the types you registered, which is a
table like TickerQ's filled at startup rather than at compile time. It claims no runtime code generation,
reports the one reflective call site left, and runs a real store from a native executable on every pull
request.</p>
<p>Json.NET upstream also runs the trim and AOT analyzers without setting either flag, so no <code>IsTrimmable</code>
metadata reaches consumers who publish with <code>TrimMode=partial</code>. Quartz 3.x makes no statement:
<code>EnableTrimAnalyzer</code> is commented out in its csproj. See the
<a href="#/quartz-4.x/migration-guide#trimming-annotations">migration guide</a>.</p>
`
})
