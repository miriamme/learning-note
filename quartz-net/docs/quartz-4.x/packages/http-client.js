// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/http-client", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.HttpClient">Quartz.HttpClient</a>는 <a href="#/quartz-4.x/packages/http-api">HTTP API</a>의 클라이언트 반입니다. <code>HttpScheduler</code>은 HTTP를 통해 <code>IScheduler</code>를 구현하므로 운영자 프로세스, 제어 패널 또는 배포 스크립트는 로컬 하나로 동일한 코드와 원격 스케줄러를 구동합니다. <a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">대시보드</a>는 이 방법을 등록한 스케줄러를 렌더링하고 드라이브할 수 있습니다.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.HttpClient</code></pre>
<h2 id="what-it-pairs-with">어떤 쌍과 함께</h2>
<p>서버는 <code>Quartz.AspNetCore</code>에서 Quartz HTTP API를 실행해야 합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHttpApi();
// ...
app.MapQuartzHttpApi("/quartz-api").RequireAuthorization();</code></pre>
<p>두 가지는 일치해야 합니다 :</p>
<ul>
<li>경로. <code>HttpClient.BaseAddress</code> 플러스 API 경로는 엔드포인트에 도달해야 합니다. Simplest : API 경로가 포함 된 기본 주소.</li>
<li>스케줄러 이름. 클라이언트의 스케줄러 이름은 원격 스케줄러 <code>SchedulerName</code>이어야 합니다. 잘못은 <code>404</code>이며 연결 오류가 없습니다.</li>
</ul>
<p><code>BaseAddress</code>은 <code>/</code>에서 끝나야 합니다. 또는 생성자는 그것을 거부합니다. 그렇지 않으면 상대적인 엔드포인트 경로는 잘못된 세그먼트에 대해 해결합니다.</p>
<h2 id="registering-the-client">클라이언트 등록</h2>
<p><code>IHttpClientFactory</code> 클라이언트 이름을 지정하므로 핸들러가 풀리고 재활용됩니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddHttpClient("quartz", client =&gt;
{
    client.BaseAddress = new Uri("https://scheduler.example.com/quartz-api/");
    client.Timeout = TimeSpan.FromSeconds(30);
});

builder.Services.AddQuartzHttpClient(schedulerName: "MyScheduler", httpClientName: "quartz");</code></pre>
<table>
<thead>
<tr>
<th>오버로드</th>
<th>사용할 때</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHttpClient(string schedulerName, string httpClientName, JsonSerializerOptions?)</code></td>
<td>클라이언트는 <code>AddHttpClient</code> (정상적인 케이스)로 등록됩니다</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient(string schedulerName, Func&lt;IServiceProvider, HttpClient&gt; createHttpClient, JsonSerializerOptions?)</code></td>
<td>클라이언트는 다른 서비스에서 건축됩니다, 또는 공장에서는 알지 못합니다</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient(Action&lt;HttpClientOptions&gt; configure)</code></td>
<td>한 번에 여러 옵션을 설정하는 설명.</td>
</tr>
</tbody></table>
<p><code>HttpClientOptions</code>에는 <code>SchedulerName</code>, <code>HttpClientName</code>, <code>CreateHttpClient</code>, <code>JsonSerializerOptions</code> 및 4.5, <code>Target</code>에서 있습니다.</p>
<ul>
<li><code>HttpClientName</code>과 <code>CreateHttpClient</code> 중 하나를 정확히 설정하십시오. 네이터 또는 둘 모두 <code>OptionsValidationException</code> 등록시 유효성을 실패합니다.</li>
<li><code>CreateHttpClient</code>은 일단 실행되면 스케줄러가 첫 번째 해결되고 컨테이너를받습니다.</li>
<li>스케줄러는 클라이언트 <code>CreateHttpClient</code> 반환을 해제하지 않습니다. 제작자는 그것을 소유합니다. (옵션 객체가 경계, 캐시 및 공유이기 때문에 옵션은 공장이며, 라이브 클라이언트는 소유자가 없습니다.)</li>
<li><code>Target</code>는 프로세스를 이름을 공유하는 함대를 위해,. <code>/</code> 또는 <code>+</code>를 포함 할 수 없습니다.</li>
</ul>
<h3 id="injecting-it">그것을 주사하는 설명</h3>
<p>원격 스케줄러는 로컬 하나로 등록됩니다: 대상 이름에 의해 키가 되며, <code>Target</code>이 설정되지 않는 스케줄러 이름이며 컨테이너의 유일한 스케줄러이기도 합니다. naming 및 keying에 대한 여러 스케줄러를 참조하십시오. <a href="#/quartz-4.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>서비스 키</th>
<th>Dashboard 키</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHttpClient("QuartzScheduler", "quartz")</code></td>
<td><code>QuartzScheduler</code></td>
<td><code>QuartzScheduler</code></td>
</tr>
<tr>
<td><code>AddQuartzHttpClient(o =&gt; { o.SchedulerName = "QuartzScheduler"; o.Target = "w1"; … })</code></td>
<td><code>w1</code></td>
<td><code>w1/QuartzScheduler</code></td>
</tr>
</tbody></table>
<p>키가 큰 <code>IExecutionHistoryStore</code> 및 이벤트 소스는 동일한 키를 사용합니다. 한 키의 두 번째 등록은 등록에 거부됩니다 : <code>InvalidOperationException</code> 베어 스케줄러 이름, <code>SchedulerConfigException</code> 대상. 이미 첨부된 저장소가 호스트 시작을 실패한 대상.</p>
<pre data-lang="csharp"><code>public sealed class OpsController(IScheduler scheduler);                          // one scheduler</code></pre>
<p>컨테이너의 두 번째 스케줄러로, 당신이 의미하는 것을 명명하십시오:</p>
<pre data-lang="csharp"><code>public sealed class OpsController([FromKeyedServices("MyScheduler")] IScheduler scheduler);</code></pre>
<pre data-lang="csharp"><code>IScheduler reporting = provider.GetRequiredKeyedService&lt;IScheduler&gt;("reporting");</code></pre>
<p>unkeyed 등록은 <code>TryAdd</code>이므로 두 번째 원격 스케줄러는 첫 번째를 대체하지 않습니다. 두 가지로, 키에 의해 주사합니다.</p>
<h3 id="beside-a-local-scheduler">현지 스케줄러에</h3>
<p><code>AddQuartz()</code>는 동일한 unkeyed 슬롯의 로컬 기본 스케줄러를 등록합니다. 둘 다, <code>AddQuartz()</code>을 먼저 호출하십시오:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz();                                   // owns GetRequiredService&lt;IScheduler&gt;()
builder.Services.AddQuartzHttpClient("MyScheduler", "quartz");  // reachable by name</code></pre>
<ul>
<li>로컬 스케줄러는 <code>GetRequiredService&lt;IScheduler&gt;()</code>을 소유합니다.</li>
<li>원격 하나는 항상 <code>GetRequiredKeyedService&lt;IScheduler&gt;("MyScheduler")</code> 또는 <code>[FromKeyedServices("MyScheduler")]</code>입니다.</li>
<li>다른 순서는 등록에 <code>InvalidOperationException</code>를 던졌습니다. 등록은 첫 번째 윈이므로 언 키드 스케줄러가 침묵적으로 원격 일 것입니다. 그리고 자체 스케줄러가 다른 프로세스에서 작업을 일정하게 할 수 있도록 코드가 기대됩니다.</li>
<li>로컬 스케줄러(<code>AddQuartz("Local", …)</code>)라는 이름은 이름이며, 언키드 슬롯을 사용하지 않습니다. 그래서 그 순서는 중요하지 않습니다.</li>
</ul>
<blockquote class="warn">
<p>4.x에서 변경되는 경고 발생 <code>AddQuartzHttpClient&lt;TScheduler&gt;()</code> 과부하가 사라집니다. 2개의 원격 스케줄러는 실행 가능한 유형에 의해 구현된 마커 인터페이스를 필요로 합니다; 서비스 키는 그것을 대체합니다.</p>
</blockquote>
<p>등록은 컨테이너의 <code>ISchedulerRepository</code>에 스케줄러를 바인딩하므로 <code>GetAllSchedulers</code>, 대시보드 및 로컬 호스팅 HTTP API에 표시됩니다. 호스트에서이 시작에서 발생; 호스트 없이 첫 번째 주입에 발생, 하기 전에.</p>
<h3 id="constructing-one-directly">직접 1 개를 구성하는 설명</h3>
<p>필요한 용기 없음:</p>
<pre data-lang="csharp"><code>using HttpClient http = new() { BaseAddress = new Uri("https://scheduler.example.com/quartz-api/") };
IScheduler scheduler = new HttpScheduler("MyScheduler", http);

await scheduler.TriggerJob(new JobKey("nightly-report", "reports"));</code></pre>
<h3 id="through-the-dashboard-host">대쉬보드 호스트를 통해</h3>
<p>4.9에서 대쉬보드 호스트, 또는 자체의 대상을 통해 HTTP API를 매핑하는 애플리케이션은 API를 통해 각 대상 스케줄러를 제공합니다. 호스트 목록에 의해 주소 하나: <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">↗ HTTP API</a></p>
<pre data-lang="csharp"><code>// A scheduler the dashboard host lists as w1/QuartzScheduler, through the host's HTTP API
builder.Services.AddHttpClient("quartz-host", client =&gt;
{
    client.BaseAddress = new Uri("https://quartz.example.com/quartz-api/");
    client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "&lt;operator token&gt;");
});
builder.Services.AddQuartzHttpClient(options =&gt;
{
    options.SchedulerName = "QuartzScheduler";
    options.GatewayTarget = "w1";       // sent as ?target=w1 on every request
    options.HttpClientName = "quartz-host";
});

// or directly, by the key the host lists
IScheduler scheduler = new HttpScheduler(new SchedulerRef("QuartzScheduler", "w1"), hostApi);
await scheduler.PauseJob(new JobKey("nightly-report", "reports"));</code></pre>
<ul>
<li><code>GatewayTarget</code>은 스케줄러의 모든 요청에 <code>?target=</code>로 전송된 대상의 호스트 이름이며, 역사와 그 행사입니다. <code>Target</code>는 등록을 위한 이 프로세스의 자체 라벨이 아닌, 결코 보내지 않습니다. <code>/</code>를 포함 할 수 없습니다. 그것은 병합 클러스터, <code>a+b</code>, 호스트 목록으로 하나 이름을 지정할 수 있습니다. <a href="#/quartz-4.x/packages/http-client#history">↗ (주)대영</a> <a href="#/quartz-4.x/packages/http-client#events">↗ 이벤트</a></li>
<li><code>new HttpScheduler(SchedulerRef, …)</code>은 호스트 목록으로 키가 읽습니다. 대상이 없는 키는 호스트의 자신의 스케줄러로서 이름을 붙인 생성자로, 호스트의 키입니다.</li>
<li><code>Quartz-Target</code>이 아닌 성공은 <code>HttpClientException</code>로 거부됩니다. 4.9 세 이상의 호스트는 <code>?target=</code>을 무시하고 베어 이름과 함께 일정에 대한 답변; 대상의 경우 전달되는 체크 스톱. 실패는 자신의 의미를 유지 : <code>401</code> 또는 unmapped 루트는 헤더를 수행 할 수 없습니다.</li>
<li><strong>냉매는 이전 호스트의 답변과 함께 제공됩니다.</strong> 변경 - 일시 중지, 트리거 - 여기, 종료 - 그 호스트의 자신의 스케줄러에 만든, 그것이 하나가 있다면. 4.9 호스트에서만 게이트웨이 대상을 포인트합니다.</li>
<li>요청을 제공하지 않는 대상의 호스트의 상태 — <code>503</code>, <code>504</code>, <code>502</code>, <code>403</code> — 대상이 그것을 제공하지 않는 경우입니다. <code>HttpClientException</code>로 콜러에 각각 도달하면 <code>InnerException</code>는 <code>HttpRequestException</code>이 상태를 운반합니다. <a href="#/quartz-4.x/packages/http-api#when-the-target-does-not-serve-it">↗ 대상이 제공하지 않는 경우</a></li>
</ul>
<h2 id="authentication">인증</h2>
<p>클라이언트는 자체의 인증이 없습니다. 다른 API에 대한 <code>HttpClient</code> 구성:</p>
<pre data-lang="csharp"><code>builder.Services.AddHttpClient("quartz", client =&gt;
    {
        client.BaseAddress = new Uri("https://scheduler.example.com/quartz-api/");
    })
    .AddHttpMessageHandler&lt;BearerTokenHandler&gt;()
    .AddStandardResilienceHandler();</code></pre>
<p>서버에서 <code>app.MapQuartzHttpApi("/quartz-api").RequireAuthorization()</code>을 사용합니다. API는 모든 것을 차단하고 삭제하고 일시 중지 할 수 있으므로 unauthenticated endpoint는 원격 킬 스위치입니다.</p>
<h2 id="serialization-must-match-the-server">직렬화가 서버와 일치해야 합니다</h2>
<p>와이어 형식은 System.Text.Json 와 Quartz의 변환기입니다. 클라이언트는 당신이 통과하고 복사에 변환기를 추가, 그래서 하나의 <code>JsonSerializerOptions</code> 클라이언트를 통해 공유 할 수 있습니다.</p>
<p>사용자 정의 트리거 및 달력 serializers를 양쪽에 등록하십시오. 클라이언트는 원격 스케줄러의 등록을 볼 수 없습니다.</p>
<pre data-lang="csharp"><code>SystemTextJsonSerializerRegistry registry = new();
registry.AddTriggerSerializer&lt;MyTrigger&gt;(new MyTriggerSerializer());

IScheduler scheduler = new HttpScheduler("MyScheduler", http, jsonSerializerOptions: null, registry);</code></pre>
<p>컨테이너에 등록 된 serializer (<code>AddQuartz</code>)와 동일한 등록 서버 사용은 <code>AddQuartzHttpClient</code>가 컨테이너 전체 레지스트리를 해결하기 때문에 자동으로 선택합니다.</p>
<h2 id="what-travels-and-what-does-not">어떤 여행, 그리고 무엇을하지</h2>
<p>철사는 자료, 물체를 나릅니다.</p>
<ul>
<li><strong>작업 내용이 재건되었습니다.</strong> A <code>JobDetailDto</code>은 이름, 그룹, 작업 유형 이름, 묘사, <code>Durable</code>, <code>RequestsRecovery</code>, <code>ConcurrentExecutionDisallowed</code>, <code>PersistJobDataAfterExecution</code> 및 일 자료 지도를 나릅니다. <code>GetJobDetail</code>는 표준 작업 세부 사항을 그들에서 구축; 사용자 정의 <code>IJobDetail</code> 및 서버의 행동은.</li>
<li>작업 유형은 이름입니다: 서버의 집합 qualified 유형 이름, 텍스트로 처리. 클라이언트는 그것을 해결하거나 짐 또는 그것을 위한 집합을 조사하지 않습니다. 유형은 목록, 일시 정지, 트리거, 일정 또는 일을 추가하기 위하여 국부적으로가 존재하지 않습니다.</li>
<li>특성에서 가져오는 두 플래그 <code>concurrentExecutionDisallowed</code>와 <code>persistJobDataAfterExecution</code>은 생략할 수 있습니다. <code>null</code>이면 타입에 지정된 <code>[DisallowConcurrentExecution]</code>과 <code>[PersistJobDataAfterExecution]</code>을 따르고 값을 지정하면 이를 덮어씁니다. 작업 추가 시 타입을 확인하는 쪽에서 결정하도록 하려면 두 값을 생략하세요. 응답 프로세스가 작업 타입을 확인할 수 없을 때는 실패하거나 <code>false</code>를 반환하지 않고 <code>null</code>을 보고합니다.</li>
<li><strong>Enums 는 이름입니다.</strong> <code>status</code>, <code>state</code>, <code>repeatIntervalUnit</code>, <code>daysOfWeek</code> 및 나머지는 C# 회원 이름으로 여행합니다. 이름은 계약입니다. 숫자 형태는 여전히 입력에 허용, 이전 클라이언트. 클라이언트가 알지 못하는 이름은 클라이언트보다 호스트 newer로 읽지 않습니다. <a href="#/quartz-4.x/packages/http-client#a-host-newer-than-the-client">↗ 클라이언트보다 호스트를 더 새로운</a></li>
<li>Names 여행 탈출<code>.</code> 모든 문자는 <code>/</code>을 포함하는 이름, 또는 <code>.</code> 또는 <code>..</code>를 포함하는 이름으로 작성된대로 서버에 도달, <code>ArgumentException</code>로 거부됩니다<code>.</code> <a href="#/quartz-4.x/packages/http-api#names-in-a-path">경로의 이름</a>을 참조하십시오<code>.</code></li>
<li><strong>입력된 입력은 작업 데이터 값으로 여행합니다.</strong> <code>UsingInput</code>, <code>ScheduleJob&lt;TJob, TInput&gt;</code> 및 <code>TriggerJob(jobKey, input)</code>는 입력 serializer가 그것을 볼 전에 작업 데이터지도에 넣어, 그래서 문자열 또는 작업 데이터 값 유형이 있어야합니다. 구조 입력은 <code>JsonSerializationException</code>로 보내져서 거부됩니다. JSON을 전달합니다. 호스트의 <code>IJobInputSerializer</code>는 대신 읽어줍니다.</li>
</ul>
<h2 id="a-host-newer-than-the-client">클라이언트보다 호스트를 더 새로운</h2>
<p>4.4에서 클라이언트는 전화를 실패 대신 알 수없는 이름을 읽습니다. 호스트는 enum 회원, 이벤트 종류 또는 신체 구성원을 추가 할 수 있으며 4.4 클라이언트는 일을 유지합니다.</p>
<table>
<thead>
<tr>
<th>호스트는 클라이언트가 알지 못하는 이름을 보냅니다</th>
<th>클라이언트</th>
</tr>
</thead>
<tbody><tr>
<td>이벤트의 <code>kind</code></td>
<td>프레임을 건너 뛰기; 구독은 위에 나옵니다</td>
</tr>
<tr>
<td><code>status</code> (<code>SchedulerStatus</code>)</td>
<td><code>Unknown</code>을 읽습니다.</td>
</tr>
<tr>
<td>트리거의 <code>overlapPolicy</code></td>
<td>트리거 바디가되는 <code>Default</code>을 읽습니다.</td>
</tr>
<tr>
<td>실행의 <code>result</code></td>
<td><code>null</code>을 4.4 이전의 행에 읽습니다. <code>EffectiveResult</code>는 <code>Succeeded</code>를 따릅니다.</td>
</tr>
<tr>
<td>실행의 <code>origin</code></td>
<td><code>null</code>을 4.9 이전의 행에</td>
</tr>
<tr>
<td>트리거의 <code>continuationCondition</code></td>
<td><code>null</code>을 읽습니다.</td>
</tr>
<tr>
<td><code>ScheduleTrigger</code>의 <code>outcome</code></td>
<td><code>null</code>을 <code>ScheduleOutcome.Created</code>로 반환</td>
</tr>
<tr>
<td>목록으로 만들어진 트리거, 실행의 또는 노드의 <code>state</code>; misfire의 <code>reason</code>; 작업 상태의 <code>lastResult</code></td>
<td>목록에서 아이템을 나타낸다. <code>totalCount</code>은 여전히 그것을 계산한다.</td>
</tr>
<tr>
<td><code>GetTriggerState</code>, <code>GetTriggerPause</code> (<code>state</code>), <code>GetJobRunStatus</code> (<code>lastResult</code>), 실행 스레드행의 로그 (<code>status</code>, 4.9에서)</td>
<td><code>JsonException</code> 값을 naming 던져</td>
</tr>
<tr>
<td><code>GetExecutionLimits</code> (<code>scope</code>)</td>
<td><code>JsonException</code>을 던져, 그래서 한계는 결코 떨어지지 않거나 다시 변경</td>
</tr>
<tr>
<td>몸은 회원으로</td>
<td><code>UnmappedMemberHandling</code> 옵션 설정이 있는 경우, 회원을 건너뛰기</td>
</tr>
</tbody></table>
<ul>
<li>각 이름은 클라이언트 당 한 번 로그인, 카테고리 <code>Quartz.HttpClient</code> 아래 : 이벤트 <code>9200</code>–<code>9203</code> <a href="#/quartz-4.x/log-events">로그 이벤트</a>. 컨테이너없이, 클라이언트는 <code>LogProvider.SetLogProvider</code>를 통해 로그.</li>
<li>변형 된 프레임은 건너뛰고 너무 (<code>9201</code>)를 기록합니다. 변형 된 목록은 여전히 실패합니다.</li>
<li>4.3 클라이언트는 어떤 이름에 실패하지 않습니다, 그래서 호스트는에서 새로운 이름을 유지: Enums는 이름을 참조. <a href="#/quartz-4.x/packages/http-api#enums-travel-as-names">↗ Enums가 이름으로 여행하는 것</a></li>
</ul>
<h2 id="what-is-not-supported-remotely">원격으로 지원되지 않는 것이 무엇인지</h2>
<p>둘 다 <code>NotSupportedException</code>를 던지고, 회원과 이유를 명명.</p>
<table>
<thead>
<tr>
<th>회원</th>
<th>왜 안되지 않습니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>Context</code></td>
<td>스케줄러의 프로세스의 라이브 객체; HTTP를 통해 복사는 다시 작성할 수 없습니다.</td>
</tr>
<tr>
<td><code>ListenerManager</code></td>
<td>Listeners는 작업을 실행하는 과정에서 실행</td>
</tr>
</tbody></table>
<ul>
<li>클라이언트에 등록 된 <code>TriggerListener</code>은 여기에 불이 없다. 스케줄러가 실행되는 플레이어 등록.</li>
<li>리스너 보고서가 지원되는지 읽어보십시오 : 클라이언트는 대상의 <a href="#/quartz-4.x/packages/http-client#events">이벤트</a> 스트림을 읽습니다. 이벤트를 참조하십시오.</li>
<li><code>Context</code> 대신 <code>GET {apiPath}/schedulers/{name}/context</code>를 읽으십시오.</li>
</ul>
<h2 id="blocking-members">Blocking 회원</h2>
<p><code>SchedulerInstanceId</code> 및 <code>Status</code>는 원격 스케줄러를 동시에 호출하여 둥근 여행을위한 스레드를 차단합니다. <code>SchedulerName</code>는 무료입니다; 클라이언트는 이미 그것을 알고 있습니다. (<code>Context</code>는 원격 스케줄러에 결코 도달하지 않습니다; 위를 참조하십시오.)</p>
<p><code>Status</code>은 <code>IsStarted</code> / <code>InStandbyMode</code> / <code>IsShutdown</code>를 대체하는 하나의 요청으로 동일한 엔드포인트에 세 가지 요청이 있습니다.</p>
<p>요청 경로에 두 가지 속성을 읽지 마십시오. 스레드를 붙지 않고 동일한 요청을 만들 <code>IScheduler</code>, <code>GetStatus()</code> 및 <code>GetSchedulerInstanceId()</code>에 비동기 트윈을 호출하십시오.</p>
<pre data-lang="csharp"><code>SchedulerStatus status = await scheduler.GetStatus(cancellationToken);
string instanceId = await scheduler.GetSchedulerInstanceId(cancellationToken);</code></pre>
<p>그들은 기본 인터페이스 회원으로 재산을 반환하므로 로컬 스케줄러는 비용없이 행동합니다. 프록시 만 무시합니다. 속성은 남아, 그리고 차단 남아: <code>IScheduler</code> 선언, 그리고 재산은 기다리고 있을 수 없습니다.</p>
<p>Quartz 더 이상 다른 과정에서 스케줄러의 속성을 읽습니다.</p>
<ul>
<li><code>ISchedulerRepository</code>은 모든 검색에 잠금에서 <code>Status</code>를 읽기 위해 사용되었으므로 클라이언트 타임 아웃을위한 HTTP API의 스케줄러 해상도를 포함하여 프로세스에서 모든 검색을 넣을 수 없습니다. 이제 프록시를 건너 뛰기: 제한이 종료되지 않고, 이 프로세스는 원격 스케줄러를 어쨌든 다시 시작할 수 없습니다.</li>
<li>스케줄러 목록은 전체 목록의 두 번째 마감일에서 <code>GetStatus()</code> 및 <code>GetSchedulerInstanceId()</code>를 요청합니다. 응답하지 않는 대상은 <code>SchedulerStatus.Unknown</code>이 아닌 인스턴스 ID입니다.</li>
</ul>
<p>클라이언트에게 짧은 <code>Timeout</code> 어쨌든를 주기: 다른 모든 읽는 것은 그것을 기다립니다.</p>
<p><strong>timeout은 이벤트 스트림을 경계하지 않습니다.</strong> <code>HttpClient.Timeout</code>은 요청에 따라 응답을 읽어줍니다. 이벤트 스트림은 <code>HttpCompletionOption.ResponseHeadersRead</code>로 열리고, 따라서 타임 아웃은 응답 헤더를 얻는 유일한 커버. 10초 <code>Timeout</code>와 스트림은 오후에 함께 일합니다. <a href="#/quartz-4.x/packages/http-client#events">↗ 이벤트</a></p>
<p><code>GetMetadata()</code>은 값과 나머지의 스케줄러의 세부 사항을 하나의 요청에 반환합니다. 상태보다 더 많은 것을 필요로 할 때 그것을 선호합니다.</p>
<pre data-lang="csharp"><code>SchedulerMetadata metadata = await scheduler.GetMetadata(cancellationToken);</code></pre>
<p><code>IsProxy</code>은 HTTP 스케줄러에 대한 <code>true</code>입니다. <code>SchedulerTypeName</code>, <code>JobStoreTypeName</code> 및 <code>ThreadPoolTypeName</code>는 문자열, <code>System.Type</code>이 아닌, 이 과정에서 존재하지 않는 유형을 설명 할 수 있습니다.</p>
<h2 id="history">(주)대영</h2>
<p><code>AddQuartzHttpClient</code>은 <code>IExecutionHistoryStore</code>를 등록하고, 스케줄러의 이름을 키워줍니다. API의 역사 경로를 통해 대상이 실행되고 놓여진 것을 읽습니다. 작업 저장소는 예정된 것만 보유합니다. HTTP의 역사 페이지에 스케줄러를 프론트하는 대시보드를 제공하는 것은 무엇입니까? <a href="#/quartz-4.x/packages/http-api#execution-history">↗ 실행의 역사</a></p>
<pre data-lang="csharp"><code>IExecutionHistoryStore history = provider.GetRequiredKeyedService&lt;IExecutionHistoryStore&gt;("QuartzScheduler");
PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(new ExecutionHistoryQuery
{
    SchedulerName = "QuartzScheduler",
    JobContains = "nightly"
});</code></pre>
<ul>
<li>읽기 전용 : 역사는 작업이 실행되는 곳, 그래서 <code>AddExecution</code> 및 <code>AddMisfire</code>는 <code>NotSupportedException</code>을 던졌습니다.</li>
<li>모든 읽는 또한 <code>NotSupportedException</code> 대상의 API가 역사를 미리 업데이트 할 때 던집니다. <code>404</code> 응답. 콜러는 다음 "이 대상은 역사가 없습니다."를 표시 할 수 있습니다.</li>
<li>모든 읽기는 <code>NotSupportedException</code>을 너무 타겟의 역사 저장소가 대답 할 수 없을 때 던졌습니다. <code>501</code>를 답변하고 메시지는 호스트입니다.</li>
<li><code>404</code>는 알 수없는 스케줄러를 <code>HttpClientException</code>로 도착합니다.</li>
<li>4.9, <code>TriggerJobAndWait</code> 및 <code>WaitForFiring</code>에서 <code>HttpScheduler</code> 투표는이 경로와 트리거의 상태; 호스트는 역사를 유지해야하며 4.6 이상이어야합니다. 아무것도 저장하기 전에 그들은 <code>NotSupportedException</code>를 던지지 않는 한 하나에 대하여. <a href="#/quartz-4.x/how-tos/one-off-job#trigger-it-and-wait-for-the-outcome">↗ 트리거를 설명하고 outcome를 기다립니다</a></li>
<li>이러한 대기는 <code>Unknown</code> 대신 혼란에 응답 할 수 있습니다. API를 항상 역사가 있는 호스트는 역사가 있는데요, 역사가 아무것도 기록할 때도 경로에 응답합니다. (<code>MaxEntriesPerScheduler = 0</code>). 클라이언트는 호스트의 <code>WriteBehindInterval</code>를 읽을 수 없습니다, 그래서 그것은 5 s의 갔다 트리거의 행을 찾습니다 : 더 긴 도착에 대한 열이 너무 늦게 도착합니다.</li>
</ul>
<p>4.4에서:</p>
<table>
<thead>
<tr>
<th>읽기</th>
<th>철사에</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionHistoryQuery.Job</code>, <code>FiredFrom</code>, <code>FiredBefore</code>, <code>Results</code>; <code>MisfireHistoryQuery.Job</code>, <code>Reasons</code></td>
<td>쿼리 매개 변수; <code>NotSupportedException</code> 호스트에 대한 4.4 <a href="#/quartz-4.x/packages/http-api#filtering-by-job-time-and-result">↗ 작업, 시간 및 결과에 의해 필터링</a></td>
</tr>
<tr>
<td><code>ExecutionHistoryQuery.Trigger</code>, <code>FireInstanceId</code>; <code>MisfireHistoryQuery.Trigger</code>; <code>ExecutionStatisticsQuery.Trigger</code>, <code>FireInstanceId</code></td>
<td>4.6에서. 동일한 쿼리 매개 변수; <code>NotSupportedException</code> 호스트에 대한 4.6</td>
</tr>
<tr>
<td><code>ExecutionHistoryQuery.Origin</code>, <code>ExceptionType</code></td>
<td>4.9에서. <code>origin</code> 및 <code>exceptionType</code>; <code>NotSupportedException</code> 호스트에 대한 4.9</td>
</tr>
<tr>
<td><code>ExecutionHistoryQuery</code>, <code>MisfireHistoryQuery</code> 및 <code>ExecutionStatisticsQuery</code>에서 <code>IncludeBackfills</code></td>
<td>4.9에서 트리거 만. <code>includeBackfills=true</code>; <code>NotSupportedException</code> 호스트에 대한 4.9, 트리거의 자신의 행에 혼자 응답 할 것</td>
</tr>
<tr>
<td><code>QueryMisfires</code></td>
<td><code>MisfireReason</code>의 이름을 설명합니다. 그래서 <code>Vetoed</code> 행은 나열됩니다. <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for">↗ Vetoes가 요청할 때 나열됩니다</a></td>
</tr>
<tr>
<td><code>QueryJobRunStatuses</code>, <code>GetJobRunStatus</code></td>
<td><code>…/history/job-status</code> 경로; <code>NotSupportedException</code> 호스트가 상태를 유지하지 않을 때 <a href="#/quartz-4.x/packages/http-api#job-run-status">↗ 작업 실행 상태</a></td>
</tr>
<tr>
<td><code>QueryTriggerRunStatuses</code></td>
<td>4.9에서. <code>…/history/trigger-status</code> 경로, 1000 페이지의 fetches에 트리거 이름; <code>NotSupportedException</code> 호스트가 4.9 이상일 때 또는 상태를 유지 <a href="#/quartz-4.x/packages/http-api#trigger-run-status">↗ Trigger run 상태</a></td>
</tr>
<tr>
<td><code>QueryExecutionStatistics</code></td>
<td><a href="#/quartz-4.x/packages/http-api#run-statistics">…/history/statistics</a>; <code>NotSupportedException</code> 호스트에 대한 4.4, 이는 요청되지 않습니다</td>
</tr>
<tr>
<td><code>ExecutionHistoryEntry.MetricsJson</code></td>
<td>JSON 객체, 텍스트로 다시 넣었다.</td>
</tr>
</tbody></table>
<ul>
<li>4.4의 앞에 주인은 필터를 무시하고 각 행에 응답 할 것입니다. 저장소은 먼저 필터링 된 읽기 전에 호스트의 버전을 읽고 대신 그들을 보내게됩니다.</li>
<li>읽기에 충분한 버전에서 본 호스트는 다시 요청하지 않습니다. 이전 하나는 이러한 읽기에 대해 물었다, 그래서 업그레이드는 통지.</li>
<li>빈 <code>Results</code> 또는 <code>Reasons</code> 세트는 묻지 않고 빈 페이지를 대답합니다.</li>
</ul>
<h2 id="events">이벤트</h2>
<p><code>AddQuartzHttpClient</code>은 또한 대상의 이벤트 스트림의 리더를 등록, 스케줄러의 이름을 키 입력합니다. 다른 프로세스의 스케줄러의 라이브 뷰가 제공됩니다. 대쉬보드의 라이브 로그 페이지는 그것을 읽습니다. <a href="#/quartz-4.x/packages/http-api#the-event-stream">↗ 이벤트 스트림</a></p>
<pre data-lang="csharp"><code>ISchedulerEventSource events = provider.GetRequiredKeyedService&lt;ISchedulerEventSource&gt;("QuartzScheduler");

await foreach (SchedulerEvent raised in events.Subscribe("QuartzScheduler", cancellationToken))
{
    Console.WriteLine($"{raised.OccurredAtUtc:u} {raised.Kind} on {raised.SchedulerInstanceId}");
}</code></pre>
<blockquote>
<p>4.1 <code>ISchedulerEventSource</code>, <code>SchedulerEvent</code> 및 <code>SchedulerEventKind</code>의 <strong>TIP</strong> 내부는 4.1에서 내부입니다. 샘플은 대쉬보드가 호출되지 않는 API를 보여줍니다. 와이어 형식은 공개 및 안정이므로 <code>SseParser</code>, 브라우저 <code>EventSource</code> 또는 서버 일관성 이벤트 클라이언트와 직접 경로를 읽습니다. 독자의 공개 솔기 나중에 추가 될 수 있습니다. <a href="#/quartz-4.x/packages/http-api#the-event-stream">↗ 이벤트 스트림</a></p>
</blockquote>
<ul>
<li>하나의 구독은 하나씩 움직여 있지만 많은 연결이 걸립니다.</li>
<li>떨어졌다 스트림은 1 초에서 30 초까지 두 배가 지연 후 다시 열렸다. 모든 것을 재설정하는 연결. 재시작 대상은 먹이의 끝이 아닌 격차입니다.</li>
<li>재연결을 통해 재생되지 않습니다. 틈에 떨어뜨린 것을 위해, 역사 경로를 사용합니다. <a href="#/quartz-4.x/packages/http-api#execution-history">↗ 실행의 역사</a></li>
<li>Heartbeats는 독자 (그런 연결에서 조용한 스케줄러를 알려줍니다)에 의해 소모됩니다.</li>
<li>4.4부터 독자가 알지 못하는 일의 프레임은, 또는 그것을 읽을 수 없습니다, 일 당 한 번 건너 뛰고 기록됩니다. 그것은 배달 된 후 프레임.</li>
</ul>
<p>Retried: 거부된 연결, 떨어졌다 소켓, 게이트웨이 오류, 클라이언트의 자신의 타임 아웃. 보고, 의윤을 종료:</p>
<table>
<thead>
<tr>
<th>Response</th>
<th>Arrives as</th>
</tr>
</thead>
<tbody><tr>
<td><code>404</code>을 몸에 설명합니다 (API는 경로를 미리 업데이트).</td>
<td><code>NotSupportedException</code> : 대상은 이벤트 스트림을 제공하지 않습니다.</td>
</tr>
<tr>
<td>알 수없는 스케줄러</td>
<td><code>HttpClientException</code></td>
</tr>
<tr>
<td>대상의 정책에 의해 재 융화.</td>
<td>the <code>403</code></td>
</tr>
</tbody></table>
<h2 id="paging-and-bulk-fetch-over-the-wire">철사에 Paging와 대량 fetch</h2>
<p>쿼리 가족 (<a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">Querying Jobs and Triggers</a> 참조) 쿼리 문자열 매개 변수에 맵:</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(new TriggerQuery
{
    Group = GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith("reporting-"),
    State = TriggerState.Error,
    Skip = 0,
    Take = 100,
    IncludeTotalCount = true,
}, cancellationToken);</code></pre>
<ul>
<li><code>Skip</code>, <code>Take</code> 및 <code>IncludeTotalCount</code>는 <code>skip</code>, <code>take</code> 및 <code>includeTotalCount</code>가됩니다.</li>
<li>매치자는 <code>groupStartsWith</code>, <code>nameEquals</code> 및 그 형제가됩니다.</li>
<li><code>take</code>는 두 끝에서 250에 기본적으로 기본값입니다.</li>
<li><code>QueryFireInstances</code>은 동일한 방법을 작동하고 전체 클러스터 (리스트가 저장됩니다)에서 실행되는 것을 보여줍니다.</li>
<li><code>QueryClusterNodes</code>은 쿼리가 없습니다. <code>GET …/schedulers/{name}/nodes</code>를 읽고 노드를 반환, 먼저 요청을 제공 한 것. "현재"는 서버에서 현재를 의미 ( 클라이언트는 클러스터 ID가 없습니다); 주문은 재 정렬되지 않습니다.</li>
</ul>
<p>대량 fetch는 열쇠를 뒤로 포스트:</p>
<pre data-lang="csharp"><code>List&lt;IJobDetail&gt; details = await scheduler.GetJobDetails(keys, cancellationToken);</code></pre>
<p>엔드포인트는 통화당 최대 1000키로 허용됩니다. 더 많은 경우 키 페이지를 탭합니다.</p>
<h2 id="errors">오류</h2>
<p><strong>서버 측 예외는 동일한 유형으로 재화됩니다.</strong> 문제 세부 사항 이름 예외 유형과 클라이언트가 다시 구축, 그래서 로컬 스케줄러에 대한 <code>catch</code> 쓰기 원격에 대한 작업:</p>
<table>
<thead>
<tr>
<th>서버가 제기 된 것</th>
<th>클라이언트의 재화</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerException</code></td>
<td><code>SchedulerException</code></td>
</tr>
<tr>
<td><code>InvalidConfigurationException</code></td>
<td><code>InvalidConfigurationException</code></td>
</tr>
<tr>
<td><code>JobExecutionException</code></td>
<td><code>JobExecutionException</code></td>
</tr>
<tr>
<td><code>JobPersistenceException</code></td>
<td><code>JobPersistenceException</code></td>
</tr>
<tr>
<td><code>SchedulerConfigException</code></td>
<td><code>SchedulerConfigException</code></td>
</tr>
<tr>
<td><code>LockException</code></td>
<td><code>LockException</code></td>
</tr>
<tr>
<td><code>NoSuchDelegateException</code></td>
<td><code>NoSuchDelegateException</code></td>
</tr>
<tr>
<td><code>ObjectAlreadyExistsException</code></td>
<td><code>ObjectAlreadyExistsException</code></td>
</tr>
<tr>
<td>다른 것</td>
<td><code>HttpClientException</code></td>
</tr>
</tbody></table>
<p><code>ObjectAlreadyExistsException</code>은 <code>ScheduleJob</code> 및 <code>AddJob</code>가 중복을 위해 인상됩니다. 처리 과정에서 HTTP를 통해 작동 할 수 있습니다.</p>
<p><code>HttpClientException</code>은 나머지를 다룹니다. 요청은 스케줄러에 도달하기 전에 거부, 알 수없는 스케줄러 이름, 문제 세부 사항없이 응답, 읽을 수없는 신체.</p>
<ul>
<li>그것은 <code>SchedulerException</code>에서 파생, 그래서 하나 <code>catch (SchedulerException)</code>는 둘 다 덮습니다.</li>
<li>이 메시지는 RFC 7807 문제 세부 사항을 나타낸다. 서버의 <code>QuartzHttpApiOptions.IncludeStackTraceInProblemDetails</code>은 서버의 스택 추적을 추가한다. 개발에서만 사용한다.</li>
<li><code>500</code>의 경우 <code>detail</code>는 고정 문장입니다. "스케일러는 요청을 처리하지 못했습니다. 실패는 서버 로그에 기록된다.", 예외의 메시지가 아닙니다. <code>IncludeStackTraceInProblemDetails</code>는 메시지를 복원합니다.</li>
<li>4.9에서 상태에 대한 한 제기는 <code>HttpRequestException</code>을 <code>InnerException</code>로 운반하고 <code>StatusCode</code>의 상태와 서버의 <code>detail</code>를 메시지로 전송합니다. 외부 메시지가 변경되지 않습니다.</li>
</ul>
<p>3.x 호환 목록 (<code>GetJobKeys</code>, <code>GetTriggerKeys</code>, <code>GetCalendarNames</code>, <code>GetJobGroupNames</code>, <code>GetTriggerGroupNames</code>, <code>GetPausedTriggerGroups</code>) 모든 일치를 요청합니다. 서버는 대부분의 <code>QuartzHttpApiOptions.MaxPageSize</code> (기본값 1000)에서 반환합니다. 그 위에 클라이언트는 <code>HttpClientException</code> naming <code>MaxPageSize</code> 대신 부분 목록 반환. 큰 목록의 경우, <code>Query*</code> 회원을 자신의 <code>Take</code>로 사용하거나 서버에서 캡을 올리십시오.</p>
<p>읽는 <code>404</code>는 오류가 없습니다. <code>GetJobDetail</code> 및 <code>GetTrigger</code> 반환 <code>null</code>, 로컬 스케줄러가 될 것입니다.</p>
<h2 id="security-what-the-server-can-and-cannot-make-the-client-do">보안: 서버가 할 수 있는 것은 클라이언트가 할 수 없는 것</h2>
<p>클라이언트는 데이터에 대한 서버를 신뢰하고 다른 것에 대해 아무것도.</p>
<ul>
<li><strong>이름의 이름.</strong> 클라이언트가 서버 공급 문자열에 <code>Type.GetType</code>을 호출하지 않습니다. 서버는 일치하고 <code>AssemblyResolve</code> 핸들러를 스티어링하는 모듈 초기화를 실행할 수 있는 집합을 위한 런타임 보기를 만들 수 없습니다.</li>
<li>오류 바디는 8 알려진 Quartz 예외의 닫힌 목록에 일치합니다. 다른 사람은 <code>HttpClientException</code>이 텍스트로 서버의 <code>detail</code>가됩니다. 유형이로드되거나 이름을 활성화되지 않습니다.</li>
<li><strong>수송은 너의 것 이다.</strong> Quartz는 <code>HttpClient</code> 설정의 아무도 변경 : TLS 및 인증서 검증, 리디렉션 (<code>HttpClientHandler.AllowAutoRedirect</code>, 기본적으로), 응답 버퍼 캡 (<code>HttpClient.MaxResponseContentBufferSize</code>) 및 타임 아웃. 서버의 경우 제어, <code>MaxResponseContentBufferSize</code> 및 <code>Timeout</code>를 설정하고, 헤더에서 여행하는 경우 리디렉션을 켭니다.</li>
<li>Credentials는 당신입니다. 어떤 <code>DelegatingHandler</code> 또는 기본값 우두머리든지 당신은 <code>BaseAddress</code>에 각 요구에 갑니다; 확인을 보십시오. <a href="#/quartz-4.x/packages/http-client#authentication">↗ 인증</a></li>
</ul>
<p>서버의 신뢰 경계는 <a href="#/quartz-4.x/packages/http-api#production-hardening">생산 경화</a>에 있습니다.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.HttpClient">Quartz.HttpClient</a> is the client half of the
<a href="#/quartz-4.x/packages/http-api">HTTP API</a>. <code>HttpScheduler</code> implements <code>IScheduler</code> over HTTP, so an operator process, control
panel or deployment script drives a remote scheduler with the same code as a local one. The
<a href="#/quartz-4.x/packages/dashboard#fronting-a-scheduler-in-another-process-over-http">dashboard</a> can render and drive a scheduler
registered this way.</p>
<pre data-lang="shell"><code>dotnet add package Quartz.HttpClient</code></pre>
<h2 id="what-it-pairs-with">What it pairs with</h2>
<p>The server must run the Quartz HTTP API, from <code>Quartz.AspNetCore</code>:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzHttpApi();
// ...
app.MapQuartzHttpApi("/quartz-api").RequireAuthorization();</code></pre>
<p>Two things must match:</p>
<ul>
<li><strong>The path.</strong> <code>HttpClient.BaseAddress</code> plus the API path must reach the endpoints. Simplest: a base address
that includes the API path.</li>
<li><strong>The scheduler name.</strong> The client's scheduler name must be the remote scheduler's <code>SchedulerName</code>. A
mismatch is a <code>404</code>, not a connection error.</li>
</ul>
<p><code>BaseAddress</code> must end in <code>/</code>, or the constructor rejects it; otherwise relative endpoint paths would resolve
against the wrong segment.</p>
<h2 id="registering-the-client">Registering the client</h2>
<p>Name an <code>IHttpClientFactory</code> client, so the handler is pooled and recycled:</p>
<pre data-lang="csharp"><code>builder.Services.AddHttpClient("quartz", client =&gt;
{
    client.BaseAddress = new Uri("https://scheduler.example.com/quartz-api/");
    client.Timeout = TimeSpan.FromSeconds(30);
});

builder.Services.AddQuartzHttpClient(schedulerName: "MyScheduler", httpClientName: "quartz");</code></pre>
<table>
<thead>
<tr>
<th>Overload</th>
<th>Use when</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHttpClient(string schedulerName, string httpClientName, JsonSerializerOptions?)</code></td>
<td>the client is registered with <code>AddHttpClient</code> (normal case)</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient(string schedulerName, Func&lt;IServiceProvider, HttpClient&gt; createHttpClient, JsonSerializerOptions?)</code></td>
<td>the client is built from other services, or from something the factory does not know</td>
</tr>
<tr>
<td><code>AddQuartzHttpClient(Action&lt;HttpClientOptions&gt; configure)</code></td>
<td>setting several options at once</td>
</tr>
</tbody></table>
<p><code>HttpClientOptions</code> has <code>SchedulerName</code>, <code>HttpClientName</code>, <code>CreateHttpClient</code>, <code>JsonSerializerOptions</code> and, from
4.5, <code>Target</code>.</p>
<ul>
<li>Set <strong>exactly one</strong> of <code>HttpClientName</code> and <code>CreateHttpClient</code>. Neither or both fails validation at
registration with <code>OptionsValidationException</code>.</li>
<li><code>CreateHttpClient</code> runs once, when the scheduler is first resolved, and receives the container.</li>
<li>The scheduler never disposes the client <code>CreateHttpClient</code> returns; its creator owns it. (The option is a
factory because an options object is bound, cached and shared, and a live client in it would have no owner.)</li>
<li><code>Target</code> names the process, for a fleet whose schedulers share a name. It cannot contain <code>/</code> or <code>+</code>.</li>
</ul>
<h3 id="injecting-it">Injecting it</h3>
<p>A remote scheduler is registered like a local one: <strong>keyed by the target name, which is the scheduler name
unless <code>Target</code> is set</strong>, and also unkeyed while it is the only scheduler in the container. See
<a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a> for naming and keying.</p>
<table>
<thead>
<tr>
<th>Registration</th>
<th>Service key</th>
<th>Dashboard key</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHttpClient("QuartzScheduler", "quartz")</code></td>
<td><code>QuartzScheduler</code></td>
<td><code>QuartzScheduler</code></td>
</tr>
<tr>
<td><code>AddQuartzHttpClient(o =&gt; { o.SchedulerName = "QuartzScheduler"; o.Target = "w1"; … })</code></td>
<td><code>w1</code></td>
<td><code>w1/QuartzScheduler</code></td>
</tr>
</tbody></table>
<p>The keyed <code>IExecutionHistoryStore</code> and event source use the same key. A second registration under one key is
refused at registration: <code>InvalidOperationException</code> for a bare scheduler name, <code>SchedulerConfigException</code> for a
target. A target that an attached store already uses fails host start.</p>
<pre data-lang="csharp"><code>public sealed class OpsController(IScheduler scheduler);                          // one scheduler</code></pre>
<p>With a second scheduler in the container, name the one you mean:</p>
<pre data-lang="csharp"><code>public sealed class OpsController([FromKeyedServices("MyScheduler")] IScheduler scheduler);</code></pre>
<pre data-lang="csharp"><code>IScheduler reporting = provider.GetRequiredKeyedService&lt;IScheduler&gt;("reporting");</code></pre>
<p>The unkeyed registration is <code>TryAdd</code>, so a second remote scheduler does not replace the first. With two, inject
by key.</p>
<h3 id="beside-a-local-scheduler">Beside a local scheduler</h3>
<p><code>AddQuartz()</code> registers the local default scheduler in the same unkeyed slot. With both, <strong>call <code>AddQuartz()</code>
first</strong>:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz();                                   // owns GetRequiredService&lt;IScheduler&gt;()
builder.Services.AddQuartzHttpClient("MyScheduler", "quartz");  // reachable by name</code></pre>
<ul>
<li>The local scheduler owns <code>GetRequiredService&lt;IScheduler&gt;()</code>.</li>
<li>The remote one is always <code>GetRequiredKeyedService&lt;IScheduler&gt;("MyScheduler")</code> or
<code>[FromKeyedServices("MyScheduler")]</code>.</li>
<li>The other order throws <code>InvalidOperationException</code> at registration. Registration is first-wins, so the unkeyed
scheduler would silently be the remote one, and code expecting its own scheduler would schedule jobs in
another process.</li>
<li>A named local scheduler (<code>AddQuartz("Local", …)</code>) is keyed by name and does not use the unkeyed slot, so its
order does not matter.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
The generic <code>AddQuartzHttpClient&lt;TScheduler&gt;()</code> overloads are gone. Two remote schedulers used to need a marker
interface implemented by a runtime-emitted type; the service key replaces it.</p>
</blockquote>
<p>Registration also binds the scheduler into the container's <code>ISchedulerRepository</code>, so it appears in
<code>GetAllSchedulers</code>, the dashboard and a locally hosted HTTP API. Under a host this happens at startup; without a
host it happens on first injection, as before.</p>
<h3 id="constructing-one-directly">Constructing one directly</h3>
<p>No container needed:</p>
<pre data-lang="csharp"><code>using HttpClient http = new() { BaseAddress = new Uri("https://scheduler.example.com/quartz-api/") };
IScheduler scheduler = new HttpScheduler("MyScheduler", http);

await scheduler.TriggerJob(new JobKey("nightly-report", "reports"));</code></pre>
<h3 id="through-the-dashboard-host">Through the dashboard host</h3>
<p>From 4.9 the <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">dashboard host</a>, or any application that maps the HTTP API over
targets of its own, serves each target's schedulers through its API. Address one by the key the host lists:</p>
<pre data-lang="csharp"><code>// A scheduler the dashboard host lists as w1/QuartzScheduler, through the host's HTTP API
builder.Services.AddHttpClient("quartz-host", client =&gt;
{
    client.BaseAddress = new Uri("https://quartz.example.com/quartz-api/");
    client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "&lt;operator token&gt;");
});
builder.Services.AddQuartzHttpClient(options =&gt;
{
    options.SchedulerName = "QuartzScheduler";
    options.GatewayTarget = "w1";       // sent as ?target=w1 on every request
    options.HttpClientName = "quartz-host";
});

// or directly, by the key the host lists
IScheduler scheduler = new HttpScheduler(new SchedulerRef("QuartzScheduler", "w1"), hostApi);
await scheduler.PauseJob(new JobKey("nightly-report", "reports"));</code></pre>
<ul>
<li><code>GatewayTarget</code> is the host's name for the target, sent as <code>?target=</code> on every request of the scheduler, its
<a href="#/quartz-4.x/packages/http-client#history">history</a> and its <a href="#/quartz-4.x/packages/http-client#events">events</a>. It is not <code>Target</code>, which is this process's own label for the
registration and is never sent. It cannot contain <code>/</code>; it may name a merged cluster, <code>a+b</code>, as the host lists
one.</li>
<li><code>new HttpScheduler(SchedulerRef, …)</code> reads the key as the host lists it. A key without a target is the host's
own scheduler, as the constructor that takes a name.</li>
<li><strong>A success without <code>Quartz-Target</code> naming the target is refused</strong> with <code>HttpClientException</code>. A host older
than 4.9 ignores <code>?target=</code> and answers for a scheduler of its own with the bare name; the check stops that
answer being taken for the target's. A failure keeps its own meaning: a <code>401</code> or an unmapped route cannot carry
the header.</li>
<li><strong>The refusal comes with the older host's answer, after it has served the request.</strong> A change — a pause, a
trigger-now, a shutdown — has then been made to that host's own scheduler of the name, if it has one. Point a
gateway target only at a 4.9 host.</li>
<li>The host's statuses for a target that does not serve a request — <code>503</code>, <code>504</code>, <code>502</code>, <code>403</code> — are in
<a href="#/quartz-4.x/packages/http-api#when-the-target-does-not-serve-it">When the target does not serve it</a>. Each reaches the caller as
<code>HttpClientException</code>, whose <code>InnerException</code> is an <code>HttpRequestException</code> carrying the status.</li>
</ul>
<h2 id="authentication">Authentication</h2>
<p>The client has no authentication of its own. Configure the <code>HttpClient</code> as for any other API:</p>
<pre data-lang="csharp"><code>builder.Services.AddHttpClient("quartz", client =&gt;
    {
        client.BaseAddress = new Uri("https://scheduler.example.com/quartz-api/");
    })
    .AddHttpMessageHandler&lt;BearerTokenHandler&gt;()
    .AddStandardResilienceHandler();</code></pre>
<p>On the server, use <code>app.MapQuartzHttpApi("/quartz-api").RequireAuthorization()</code>. The API can shut down, delete
and pause everything, so an unauthenticated endpoint is a remote kill switch.</p>
<h2 id="serialization-must-match-the-server">Serialization must match the server</h2>
<p>The wire format is System.Text.Json with Quartz's converters. The client copies the options you pass and adds
the converters to the copy, so one <code>JsonSerializerOptions</code> can be shared across clients.</p>
<p>Register custom trigger and calendar serializers <strong>on both sides</strong>; the client cannot see the remote
scheduler's registrations:</p>
<pre data-lang="csharp"><code>SystemTextJsonSerializerRegistry registry = new();
registry.AddTriggerSerializer&lt;MyTrigger&gt;(new MyTriggerSerializer());

IScheduler scheduler = new HttpScheduler("MyScheduler", http, jsonSerializerOptions: null, registry);</code></pre>
<p>A serializer registered in the container (the same registration the server uses with <code>AddQuartz</code>) is picked up
automatically, because <code>AddQuartzHttpClient</code> resolves the container-wide registry.</p>
<h2 id="what-travels-and-what-does-not">What travels, and what does not</h2>
<p>The wire carries data, not objects.</p>
<ul>
<li><strong>Job details are rebuilt.</strong> A <code>JobDetailDto</code> carries name, group, job type name, description, <code>Durable</code>,
<code>RequestsRecovery</code>, <code>ConcurrentExecutionDisallowed</code>, <code>PersistJobDataAfterExecution</code> and the job data map.
<code>GetJobDetail</code> builds a standard job detail from them; a custom <code>IJobDetail</code> and its behaviour stay on the
server.</li>
<li><strong>The job type is a name</strong>: the server's assembly-qualified type name, treated as text. The client never
resolves it or loads or probes an assembly for it. The type need not exist locally to list, pause, trigger,
schedule or add a job.</li>
<li><strong>The two attribute-derived flags can be absent.</strong> <code>concurrentExecutionDisallowed</code> and
<code>persistJobDataAfterExecution</code> are nullable. <code>null</code> means "whatever <code>[DisallowConcurrentExecution]</code> /
<code>[PersistJobDataAfterExecution]</code> on the type says"; a value overrides it. Omit them when adding a job to let
the side that resolves the type decide. A job whose type the answering process cannot resolve reports <code>null</code>,
not <code>false</code>, instead of failing.</li>
<li><strong>Enums are names.</strong> <code>status</code>, <code>state</code>, <code>repeatIntervalUnit</code>, <code>daysOfWeek</code> and the rest travel as the C#
member name; the names are the contract. Numeric forms are still accepted on input, for older clients. A
name the client does not know is read as in <a href="#/quartz-4.x/packages/http-client#a-host-newer-than-the-client">A host newer than the client</a>.</li>
<li><strong>Names travel escaped.</strong> Any character reaches the server as written, except in a path: a name containing <code>/</code>,
or one that is <code>.</code> or <code>..</code>, is refused with <code>ArgumentException</code>. See
<a href="#/quartz-4.x/packages/http-api#names-in-a-path">Names in a path</a>.</li>
<li><strong>A typed input travels as a job data value.</strong> <code>UsingInput</code>, <code>ScheduleJob&lt;TJob, TInput&gt;</code> and
<code>TriggerJob(jobKey, input)</code> put it in a job data map before any input serializer sees it, so it has to be a
string or a job data value type. A structured input is refused with <code>JsonSerializationException</code> before it is
sent. Pass the JSON the host's <code>IJobInputSerializer</code> reads instead.</li>
</ul>
<h2 id="a-host-newer-than-the-client">A host newer than the client</h2>
<p>From 4.4 the client reads a name it does not know instead of failing the call. A host can add an enum member,
an event kind or a body member, and a 4.4 client keeps working.</p>
<table>
<thead>
<tr>
<th>The host sends a name the client does not know in</th>
<th>The client</th>
</tr>
</thead>
<tbody><tr>
<td>an event's <code>kind</code></td>
<td>skips the frame; the subscription carries on</td>
</tr>
<tr>
<td><code>status</code> (<code>SchedulerStatus</code>)</td>
<td>reads <code>Unknown</code></td>
</tr>
<tr>
<td>a trigger's <code>overlapPolicy</code></td>
<td>reads <code>Default</code>, as a trigger body does</td>
</tr>
<tr>
<td>an execution's <code>result</code></td>
<td>reads <code>null</code>, as on a row before 4.4; <code>EffectiveResult</code> follows <code>Succeeded</code></td>
</tr>
<tr>
<td>an execution's <code>origin</code></td>
<td>reads <code>null</code>, as on a row before 4.9</td>
</tr>
<tr>
<td>a trigger's <code>continuationCondition</code></td>
<td>reads <code>null</code></td>
</tr>
<tr>
<td><code>ScheduleTrigger</code>'s <code>outcome</code></td>
<td>reads <code>null</code>, returned as <code>ScheduleOutcome.Created</code></td>
</tr>
<tr>
<td>a listed trigger's, firing's or node's <code>state</code>; a misfire's <code>reason</code>; a job status's <code>lastResult</code></td>
<td>leaves that item out of the listing; <code>totalCount</code> still counts it</td>
</tr>
<tr>
<td><code>GetTriggerState</code>, <code>GetTriggerPause</code> (<code>state</code>), <code>GetJobRunStatus</code> (<code>lastResult</code>), a running firing's log (<code>status</code>, from 4.9)</td>
<td>throws <code>JsonException</code> naming the value</td>
</tr>
<tr>
<td><code>GetExecutionLimits</code> (<code>scope</code>)</td>
<td>throws <code>JsonException</code>, so a limit is never dropped or written back changed</td>
</tr>
<tr>
<td>any body, as a member</td>
<td>skips the member, whatever <code>UnmappedMemberHandling</code> your options set</td>
</tr>
</tbody></table>
<ul>
<li>Each name is logged once per client, under the category <code>Quartz.HttpClient</code>: events <code>9200</code>–<code>9203</code> in
<a href="#/quartz-4.x/log-events">Log Events</a>. Without a container, the client logs through <code>LogProvider.SetLogProvider</code>.</li>
<li>A malformed frame is skipped and logged too (<code>9201</code>). A malformed listing still fails.</li>
<li>A 4.3 client fails on any name it does not know, so a host keeps new names from it: see
<a href="#/quartz-4.x/packages/http-api#enums-travel-as-names">Enums travel as names</a>.</li>
</ul>
<h2 id="what-is-not-supported-remotely">What is not supported remotely</h2>
<p>Both throw <code>NotSupportedException</code>, naming the member and the reason.</p>
<table>
<thead>
<tr>
<th>Member</th>
<th>Why not</th>
</tr>
</thead>
<tbody><tr>
<td><code>Context</code></td>
<td>a live object in the scheduler's process; a copy over HTTP could not be written back</td>
</tr>
<tr>
<td><code>ListenerManager</code></td>
<td>listeners run in the process that executes jobs</td>
</tr>
</tbody></table>
<ul>
<li>A <code>TriggerListener</code> registered on a client would never see anything, because nothing fires here. Register
listeners where the scheduler runs.</li>
<li><strong>Reading what the listeners report is supported</strong>: the client reads the target's event stream; see
<a href="#/quartz-4.x/packages/http-client#events">Events</a>.</li>
<li>Instead of <code>Context</code>, read <code>GET {apiPath}/schedulers/{name}/context</code>.</li>
</ul>
<h2 id="blocking-members">Blocking members</h2>
<p><code>SchedulerInstanceId</code> and <code>Status</code> call the remote scheduler <strong>synchronously</strong>, blocking the thread for the round
trip. <code>SchedulerName</code> is free; the client already knows it. (<code>Context</code> never reaches the remote scheduler; see
above.)</p>
<p><code>Status</code> is one request, replacing <code>IsStarted</code> / <code>InStandbyMode</code> / <code>IsShutdown</code>, which were three requests to
the same endpoint.</p>
<p>Do not read the two properties on a request path. Call their asynchronous twins on <code>IScheduler</code>, <code>GetStatus()</code>
and <code>GetSchedulerInstanceId()</code>, which make the same one request without holding a thread:</p>
<pre data-lang="csharp"><code>SchedulerStatus status = await scheduler.GetStatus(cancellationToken);
string instanceId = await scheduler.GetSchedulerInstanceId(cancellationToken);</code></pre>
<p>They are default interface members that return the property, so a local scheduler behaves as before at no cost;
only a proxy overrides them. The properties remain, and remain blocking: <code>IScheduler</code> declares them, and a
property cannot be awaited.</p>
<p><strong>Quartz no longer reads either property from a scheduler in another process.</strong></p>
<ul>
<li><code>ISchedulerRepository</code> used to read <code>Status</code> under its lock on every lookup, so one unreachable target
stalled every lookup in the process, including the HTTP API's scheduler resolution, for the client timeout. It
now skips proxies: unreachable is not shut down, and this process cannot restart a remote scheduler anyway.</li>
<li>The scheduler listing asks <code>GetStatus()</code> and <code>GetSchedulerInstanceId()</code> under a two-second deadline for the
whole listing. A target that does not answer is <code>SchedulerStatus.Unknown</code> with no instance id.</li>
</ul>
<p>Give the client a short <code>Timeout</code> anyway: every other read waits for it.</p>
<p><strong>The timeout does not bound the event stream.</strong> <code>HttpClient.Timeout</code> covers the request and reading a
response to its end. The <a href="#/quartz-4.x/packages/http-client#events">event stream</a> opens with <code>HttpCompletionOption.ResponseHeadersRead</code>, so the
timeout covers only getting the response headers. A ten-second <code>Timeout</code> and a stream open all afternoon work
together.</p>
<p><code>GetMetadata()</code> returns both values and the rest of the scheduler's details in one request; prefer it when you
need more than the status:</p>
<pre data-lang="csharp"><code>SchedulerMetadata metadata = await scheduler.GetMetadata(cancellationToken);</code></pre>
<p><code>IsProxy</code> is <code>true</code> for an HTTP scheduler. <code>SchedulerTypeName</code>, <code>JobStoreTypeName</code> and <code>ThreadPoolTypeName</code> are
<strong>strings</strong>, not <code>System.Type</code>, so they can describe types that do not exist in this process.</p>
<h2 id="history">History</h2>
<p><code>AddQuartzHttpClient</code> also registers an <code>IExecutionHistoryStore</code>, keyed by the scheduler's name. It reads what
the target has <strong>run</strong> and <strong>missed</strong> through the API's <a href="#/quartz-4.x/packages/http-api#execution-history">history routes</a>; a job
store holds only what is scheduled. It is what gives a dashboard fronting a scheduler over HTTP its History
page.</p>
<pre data-lang="csharp"><code>IExecutionHistoryStore history = provider.GetRequiredKeyedService&lt;IExecutionHistoryStore&gt;("QuartzScheduler");
PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(new ExecutionHistoryQuery
{
    SchedulerName = "QuartzScheduler",
    JobContains = "nightly"
});</code></pre>
<ul>
<li>Read-only: history is recorded where jobs run, so <code>AddExecution</code> and <code>AddMisfire</code> throw
<code>NotSupportedException</code>.</li>
<li>Every read also throws <code>NotSupportedException</code> when the target's API predates the history routes: it answers
<code>404</code>. A caller can then show "this target serves no history".</li>
<li>Every read throws <code>NotSupportedException</code> too when the target's history store cannot answer it: it answers
<code>501</code>, and the message is the host's.</li>
<li>A <code>404</code> naming an unknown scheduler still arrives as <code>HttpClientException</code>.</li>
<li>From 4.9, <a href="#/quartz-4.x/how-tos/one-off-job#trigger-it-and-wait-for-the-outcome"><code>TriggerJobAndWait</code> and <code>WaitForFiring</code></a>
on <code>HttpScheduler</code> poll these routes and the trigger's state; the host must keep a history, and be 4.6 or
later. Against one that serves none they throw <code>NotSupportedException</code>, before anything is stored.</li>
<li>Such a wait can answer <code>Unknown</code> instead of refusing. A host that maps the API always has a history, so it
answers the routes even when its history records nothing (<code>MaxEntriesPerScheduler = 0</code>). The client cannot
read the host's <code>WriteBehindInterval</code>, so it looks for a gone trigger's row for 5 s only: a row written
behind for longer arrives too late.</li>
</ul>
<p>From 4.4:</p>
<table>
<thead>
<tr>
<th>Read</th>
<th>Over the wire</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionHistoryQuery.Job</code>, <code>FiredFrom</code>, <code>FiredBefore</code>, <code>Results</code>; <code>MisfireHistoryQuery.Job</code>, <code>Reasons</code></td>
<td><a href="#/quartz-4.x/packages/http-api#filtering-by-job-time-and-result">Query parameters</a>; <code>NotSupportedException</code> against a host before 4.4</td>
</tr>
<tr>
<td><code>ExecutionHistoryQuery.Trigger</code>, <code>FireInstanceId</code>; <code>MisfireHistoryQuery.Trigger</code>; <code>ExecutionStatisticsQuery.Trigger</code>, <code>FireInstanceId</code></td>
<td>From 4.6. The same query parameters; <code>NotSupportedException</code> against a host before 4.6</td>
</tr>
<tr>
<td><code>ExecutionHistoryQuery.Origin</code>, <code>ExceptionType</code></td>
<td>From 4.9. <code>origin</code> and <code>exceptionType</code>; <code>NotSupportedException</code> against a host before 4.9</td>
</tr>
<tr>
<td><code>IncludeBackfills</code> on <code>ExecutionHistoryQuery</code>, <code>MisfireHistoryQuery</code> and <code>ExecutionStatisticsQuery</code></td>
<td>From 4.9, with a trigger only. <code>includeBackfills=true</code>; <code>NotSupportedException</code> against a host before 4.9, which would answer the trigger's own rows alone</td>
</tr>
<tr>
<td><code>QueryMisfires</code></td>
<td>Names every <code>MisfireReason</code>, so <code>Vetoed</code> rows are <a href="#/quartz-4.x/packages/http-api#vetoes-are-listed-when-asked-for">listed</a></td>
</tr>
<tr>
<td><code>QueryJobRunStatuses</code>, <code>GetJobRunStatus</code></td>
<td>The <a href="#/quartz-4.x/packages/http-api#job-run-status"><code>…/history/job-status</code> routes</a>; <code>NotSupportedException</code> when the host keeps no status</td>
</tr>
<tr>
<td><code>QueryTriggerRunStatuses</code></td>
<td>From 4.9. The <a href="#/quartz-4.x/packages/http-api#trigger-run-status"><code>…/history/trigger-status</code> routes</a>, named triggers in fetches of 1000 paged here; <code>NotSupportedException</code> when the host is older than 4.9 or keeps no status</td>
</tr>
<tr>
<td><code>QueryExecutionStatistics</code></td>
<td><a href="#/quartz-4.x/packages/http-api#run-statistics"><code>…/history/statistics</code></a>; <code>NotSupportedException</code> against a host before 4.4, which is not asked</td>
</tr>
<tr>
<td><code>ExecutionHistoryEntry.MetricsJson</code></td>
<td>A JSON object, handed back as the text the recorder wrote</td>
</tr>
</tbody></table>
<ul>
<li>A host before 4.4 ignores the filters and would answer every row. The store reads the host's version before
the first filtered read and throws instead of sending them.</li>
<li>A host seen at a version new enough for a read is not asked again for it. An older one is asked on each such
read, so an upgrade is noticed.</li>
<li>An empty <code>Results</code> or <code>Reasons</code> set answers an empty page without asking.</li>
</ul>
<h2 id="events">Events</h2>
<p><code>AddQuartzHttpClient</code> also registers a reader of the target's <a href="#/quartz-4.x/packages/http-api#the-event-stream">event stream</a>,
keyed by the scheduler's name. It gives a live view of a scheduler in another process; the dashboard's Live Logs
page reads it.</p>
<pre data-lang="csharp"><code>ISchedulerEventSource events = provider.GetRequiredKeyedService&lt;ISchedulerEventSource&gt;("QuartzScheduler");

await foreach (SchedulerEvent raised in events.Subscribe("QuartzScheduler", cancellationToken))
{
    Console.WriteLine($"{raised.OccurredAtUtc:u} {raised.Kind} on {raised.SchedulerInstanceId}");
}</code></pre>
<blockquote>
<p><strong>TIP</strong>  Internal in 4.1
<code>ISchedulerEventSource</code>, <code>SchedulerEvent</code> and <code>SchedulerEventKind</code> are <strong>internal</strong> in 4.1: the sample shows what
the dashboard does, not callable API. The <a href="#/quartz-4.x/packages/http-api#the-event-stream">wire format</a> is public and stable, so
read the route directly with <code>SseParser</code>, a browser <code>EventSource</code>, or any server-sent events client. A public
seam over the reader may be added later.</p>
</blockquote>
<ul>
<li>One subscription is one enumeration, however many connections it takes.</li>
<li>A dropped stream is reopened after a delay that doubles from one second to thirty; a connection that delivers
anything resets it. A restarting target is a gap, not the end of the feed.</li>
<li>Nothing is replayed across a reconnection. For what fell into the gap, use the
<a href="#/quartz-4.x/packages/http-api#execution-history">history routes</a>.</li>
<li>Heartbeats are consumed by the reader (to tell a quiet scheduler from a dead connection), not passed on.</li>
<li>From 4.4, a frame of a kind the reader does not know, or one it cannot read, is skipped and logged once per
kind. The frames after it are delivered.</li>
</ul>
<p>Retried: a refused connection, a dropped socket, a gateway error, the client's own timeout. Reported, ending the
enumeration:</p>
<table>
<thead>
<tr>
<th>Response</th>
<th>Arrives as</th>
</tr>
</thead>
<tbody><tr>
<td><code>404</code> with no body (API predates the route)</td>
<td><code>NotSupportedException</code>: the target serves no event stream</td>
</tr>
<tr>
<td>Unknown scheduler</td>
<td><code>HttpClientException</code></td>
</tr>
<tr>
<td>Refused by the target's policy</td>
<td>the <code>403</code></td>
</tr>
</tbody></table>
<h2 id="paging-and-bulk-fetch-over-the-wire">Paging and bulk fetch over the wire</h2>
<p>The query family (see <a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">Querying Jobs and Triggers</a>) maps onto
query-string parameters:</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(new TriggerQuery
{
    Group = GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith("reporting-"),
    State = TriggerState.Error,
    Skip = 0,
    Take = 100,
    IncludeTotalCount = true,
}, cancellationToken);</code></pre>
<ul>
<li><code>Skip</code>, <code>Take</code> and <code>IncludeTotalCount</code> become <code>skip</code>, <code>take</code> and <code>includeTotalCount</code>.</li>
<li>Matchers become <code>groupStartsWith</code>, <code>nameEquals</code> and their siblings.</li>
<li><code>take</code> defaults to 250 at both ends.</li>
<li><code>QueryFireInstances</code> works the same way and shows what is running across the whole cluster (the listing is
store-backed).</li>
<li><code>QueryClusterNodes</code> takes no query. It reads <code>GET …/schedulers/{name}/nodes</code> and returns the nodes, the one that
served the request first. "Current" means current on the <em>server</em> (the client has no cluster identity); the
order is not re-sorted.</li>
</ul>
<p>Bulk fetch posts the keys back:</p>
<pre data-lang="csharp"><code>List&lt;IJobDetail&gt; details = await scheduler.GetJobDetails(keys, cancellationToken);</code></pre>
<p>The endpoint accepts <strong>at most 1000 keys per call</strong>; page the keys if you have more.</p>
<h2 id="errors">Errors</h2>
<p><strong>A server-side exception is rethrown as the same type.</strong> The problem details name the exception type and the
client rebuilds it, so a <code>catch</code> written for a local scheduler works against a remote one:</p>
<table>
<thead>
<tr>
<th>The server raised</th>
<th>The client rethrows</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerException</code></td>
<td><code>SchedulerException</code></td>
</tr>
<tr>
<td><code>InvalidConfigurationException</code></td>
<td><code>InvalidConfigurationException</code></td>
</tr>
<tr>
<td><code>JobExecutionException</code></td>
<td><code>JobExecutionException</code></td>
</tr>
<tr>
<td><code>JobPersistenceException</code></td>
<td><code>JobPersistenceException</code></td>
</tr>
<tr>
<td><code>SchedulerConfigException</code></td>
<td><code>SchedulerConfigException</code></td>
</tr>
<tr>
<td><code>LockException</code></td>
<td><code>LockException</code></td>
</tr>
<tr>
<td><code>NoSuchDelegateException</code></td>
<td><code>NoSuchDelegateException</code></td>
</tr>
<tr>
<td><code>ObjectAlreadyExistsException</code></td>
<td><code>ObjectAlreadyExistsException</code></td>
</tr>
<tr>
<td>anything else</td>
<td><code>HttpClientException</code></td>
</tr>
</tbody></table>
<p><code>ObjectAlreadyExistsException</code> is what <code>ScheduleJob</code> and <code>AddJob</code> raise for a duplicate; catching it works over
HTTP as in process.</p>
<p><code>HttpClientException</code> covers the rest: a request rejected before it reached a scheduler, an unknown scheduler
name, a response without problem details, an unreadable body.</p>
<ul>
<li>It derives from <code>SchedulerException</code>, so one <code>catch (SchedulerException)</code> covers both.</li>
<li>Its message carries the RFC 7807 problem details. <code>QuartzHttpApiOptions.IncludeStackTraceInProblemDetails</code> on
the server adds the server's stack trace; use it in development only.</li>
<li>For a <code>500</code>, <code>detail</code> is a fixed sentence, <em>"The scheduler failed to handle the request. The failure is
recorded in the server's log."</em>, not the exception's message. <code>IncludeStackTraceInProblemDetails</code> restores the
message.</li>
<li>From 4.9, one raised for a status carries an <code>HttpRequestException</code> as its <code>InnerException</code>, with the status in
<code>StatusCode</code> and the server's <code>detail</code> as its message. The outer message is unchanged.</li>
</ul>
<p>The 3.x-compatible listings (<code>GetJobKeys</code>, <code>GetTriggerKeys</code>, <code>GetCalendarNames</code>, <code>GetJobGroupNames</code>,
<code>GetTriggerGroupNames</code>, <code>GetPausedTriggerGroups</code>) request every match. The server returns at most
<code>QuartzHttpApiOptions.MaxPageSize</code> (default 1000). Above that cap the client throws an <code>HttpClientException</code>
naming <code>MaxPageSize</code> instead of returning a partial list. For large listings, use the <code>Query*</code> members with your
own <code>Take</code>, or raise the cap on the server.</p>
<p>A <code>404</code> on a read is not an error: <code>GetJobDetail</code> and <code>GetTrigger</code> return <code>null</code>, as a local scheduler would.</p>
<h2 id="security-what-the-server-can-and-cannot-make-the-client-do">Security: what the server can and cannot make the client do</h2>
<p>The client trusts the server for <em>data</em>, and for nothing else.</p>
<ul>
<li><strong>Names stay names.</strong> Nothing in the client calls <code>Type.GetType</code> on a server-supplied string. A server cannot
make your runtime look for an assembly it names, which would run a module initializer in whatever matched and
steer your <code>AssemblyResolve</code> handlers.</li>
<li><strong>Error bodies are matched against a closed list</strong> of eight known Quartz exceptions. Anything else becomes an
<code>HttpClientException</code> with the server's <code>detail</code> as text. No type is loaded or activated by name.</li>
<li><strong>The transport is yours.</strong> Quartz changes none of your <code>HttpClient</code> settings: TLS and certificate
validation, redirects (<code>HttpClientHandler.AllowAutoRedirect</code>, on by default), the response buffer cap
(<code>HttpClient.MaxResponseContentBufferSize</code>) and the timeout. For a server you do not control, set
<code>MaxResponseContentBufferSize</code> and a <code>Timeout</code>, and turn redirects off if credentials travel in a header.</li>
<li><strong>Credentials are yours.</strong> Any <code>DelegatingHandler</code> or default header you attach goes on every request to that
<code>BaseAddress</code>; see <a href="#/quartz-4.x/packages/http-client#authentication">Authentication</a>.</li>
</ul>
<p>The server's trust boundary is in <a href="#/quartz-4.x/packages/http-api#production-hardening">Production hardening</a>.</p>
`
})
