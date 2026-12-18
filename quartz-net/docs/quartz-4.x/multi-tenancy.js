// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/multi-tenancy", {
  ko: `<p>Quartz에는 <code>Tenant</code> 개념이 없으며 아무도 얻을 수 없습니다. 세 가지 분리에서 공시를 구축하십시오 : 스케줄러, 그룹 또는 <code>SCHED_NAME</code> (옵션 테이블 접두사 포함). <a href="#/tenancy-patterns">Tenancy Patterns</a>는 다른 스케줄러 파티션 임계인과 모델을 결정하는 요인이 어떻게 비교합니다.</p>
<h2 id="choosing-a-model">모델을 선택</h2>
<table>
<thead>
<tr>
<th></th>
<th>10 당 Scheduler</th>
<th>10 당 그룹</th>
<th>데이터베이스 또는 테두리 당 접두사</th>
<th><a href="#/quartz-4.x/multi-tenancy#one-job-over-every-tenant">각 10 종족에 대해 하나의 일</a></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Isolation</strong></td>
<td>가장 강한: 분리되는 일 저장소, 스레드 풀, 시계, listeners</td>
<td>논리 만 설명합니다. — 한 스케줄러, 한 풀.</td>
<td>의붓기; 한 프로세스는 여전히 그들을 모두 실행</td>
<td>작업의 루프를 넘어 아무도 : 한 번 실행, 한 번의 아웃</td>
</tr>
<tr>
<td><strong>Tenants가 알려졌다.</strong></td>
<td>시작 또는 실행 시간</td>
<td>언제든지</td>
<td>- 연혁</td>
<td>각 불</td>
</tr>
<tr>
<td><strong>실행시에 10만 추가합니다.</strong></td>
<td>예 — <a href="#/quartz-4.x/multi-tenancy#adding-a-tenant-while-the-process-is-running">ISchedulerRuntime</a></td>
<td>예</td>
<td>아무 것도</td>
<td>예, 등록 할 아무것도 : 다음 실행가 그것을 읽습니다.</td>
</tr>
<tr>
<td><strong>실행 시간에 10만 구성</strong></td>
<td>예를 설명합니다. — <a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler">Restart</a>은 그것의 조리법에서 그것을 재구성합니다.</td>
<td>그 작업과 트리거, 언제든지</td>
<td>아무 것도</td>
<td>그 데이터, 언제든지; 일정이 아닙니다. 모든 10ant 주가</td>
</tr>
<tr>
<td><strong>Per-tenant concurrency limits</strong></td>
<td>자연스럽게 예</td>
<td>실행 그룹을 통해 예</td>
<td>예</td>
<td>아무 것도 설명하지 않습니다. 예는 10 년 당 실행을 파견 할 때. <a href="#/quartz-4.x/multi-tenancy#dispatching-a-run-per-tenant">↗ 10 당 실행을 옮기는</a></td>
</tr>
<tr>
<td><strong>Per-tenant 대시보드와 API 액세스</strong></td>
<td>예 — <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">SchedulerAuthorizationPolicy</a></td>
<td>no: Quartz는 스케줄러를, 그룹이 아닌 승인</td>
<td>예를 설명합니다. 각이 자체 스케줄러라면.</td>
<td>아무 것도</td>
</tr>
<tr>
<td><strong>10 당 비용</strong></td>
<td>a scheduling 루프, 연결 풀, 스레드 풀</td>
<td>~nothing</td>
<td>스키마</td>
<td>Quartz에서 아무것도 설명합니다. 하나의 런의 공유.</td>
</tr>
<tr>
<td><strong>적합</strong></td>
<td>10 개의 열거, 강한 고립 요구 사항</td>
<td>수백 또는 수천 명의 참가자</td>
<td>데이터의 규제 분리</td>
<td>한 번에 동일한 작업, 온 10 명의 참가자를위한</td>
</tr>
</tbody></table>
<p>모델 구성. 일반적인 SaaS 모양: 10개 및 1개의 데이터베이스 당 그룹을 가진 1개의 스케줄러, 그리고 고립을 사는 몇몇 tenants를 위한 두번째 스케줄러. 각 10개의 종족에 한개의 작업: 그룹에 있는 배치는 아직도 1개의 일로 그것의 방정식을 실행합니다.</p>
<p><strong>일반적으로 결정 당 비용.</strong> 10개당 스케줄러는 각 1개의 스케줄링 루프, 스레드 풀, 그리고, persistent 저장소, 연결 풀 및 클러스터 체크인을 제공합니다: 수천 명의 10개가 아닌 10개의 임의의의 임의의의 10개에 대해 잘 알아보세요. 10명이 더 이상 실행되지 않는 경우, <a href="#/quartz-4.x/multi-tenancy#adding-a-tenant-while-the-process-is-running">ISchedulerRuntime</a>은 내장된 컨테이너에 하나 추가합니다.</p>
<h2 id="scheduler-per-tenant">10 당 Scheduler</h2>
<p><code>AddQuartz(name, …)</code>는 지정된 스케줄러를 등록합니다. 이름은 그 인스턴스 이름이며, 주요 구성 요소는 아래에 등록되어 있으며, 옵션의 이름, 그래서 등록 및 구성은 항상 동의합니다.</p>
<pre data-lang="csharp"><code>foreach (string tenant in tenants)
{
    builder.Services.AddQuartz(tenant, q =&gt;
    {
        q.UsePersistentStore(s =&gt;
        {
            s.UseSqlServer(connectionStrings[tenant]);
            s.UseClustering();
        });
        q.UseDefaultThreadPool(maxConcurrency: 5);
        q.AddJob&lt;NightlyReportJob&gt;(j =&gt; j.WithIdentity("nightly"));
        q.AddTrigger&lt;NightlyReportJob&gt;(t =&gt; t.WithCronSchedule("0 30 2 * * ?"));
    });
}

builder.Services.AddQuartzHostedService(o =&gt; o.WaitForJobsToComplete = true);</code></pre>
<p><code>UseClustering()</code>은 각 열렬한 스케줄러가 생성된 인스턴스가 각 복제에 id를 부여합니다. 그 스케줄러의 옵션이 <code>InstanceId</code>를 설정하지 않는 경우.</p>
<p><code>AddQuartzHostedService</code>은 모두 시작합니다. 이름의 과부하, <code>AddQuartzHostedService(tenant, o =&gt; …)</code>, 스케줄러의 시작 옵션과 여전히 하나의 호스팅 서비스를 등록; 두는 각 컨테이너의 스케줄러를 시작합니다.</p>
<h3 id="starting-and-stopping-all-of-them">시작과 그들 모두를 멈추는 설명</h3>
<p>호스팅 서비스는 호스트가 시작되는 동안 모든 스케줄러를 구축하고, <code>AwaitApplicationStarted = false</code>에서 즉시 시작하며, <code>ApplicationStarted</code> 실행가 발생하면 됩니다.</p>
<ul>
<li><strong>실패한 시작은 이미 생성 된 열방체를 중지합니다.</strong> 실패 이전에 구축 된 스케줄러는 이미 저장소에 바인딩되어 있으므로 호스팅 서비스는 재화되기 전에 종료합니다.</li>
<li><strong>Shutdown은 모든 10명의 참가자에게 1개의 마감일입니다.</strong> Schedulers는 동시 폐쇄, 그래서 <code>HostOptions.ShutdownTimeout</code> 전체 세트를 경계. <code>WaitForJobsToComplete = true</code> 호스트는 가장 느린 10ant의 작업을 기다립니다. 각 스케줄러에는 자체 스레드 풀, 작업 저장소 및 스케줄러 스레드가 있으므로 아무런 serializes.</li>
</ul>
<h3 id="injecting-one">1을 주사하는 설명</h3>
<p>이름의 스케줄러는 그 이름에 의해 키워집니다:</p>
<pre data-lang="csharp"><code>public sealed class TenantOpsService([FromKeyedServices("acme")] IScheduler scheduler);</code></pre>
<pre data-lang="csharp"><code>IScheduler scheduler = provider.GetRequiredKeyedService&lt;IScheduler&gt;(tenant);</code></pre>
<blockquote class="warn">
<p>unkeyed <code>IScheduler</code> 을 얻은 것은 <strong>기본 스케줄러</strong>이며, <code>AddQuartz(q =&gt; …)</code> 의 이름을 가진 값이 없습니다. 스케줄러만 지명한 컨테이너는 절대로 등록이 없으며 <code>GetRequiredService&lt;IScheduler&gt;()</code>가 던졌습니다. 키로 용해하거나 기본 스케줄러를 등록합니다.</p>
</blockquote>
<p>지정된 스케줄러를 구하고 기본 스케줄러는 동일한 이름을 등록하지 못합니다. <code>AddQuartz(o =&gt; o.InstanceName = "acme")</code> 외에 <code>AddQuartz("acme", …)</code>는 호스트 시작 중에 중복 이름 <code>ArgumentException</code>이 아닌 두 개의 호출로 메시지 이름을 던집니다.</p>
<blockquote class="warn">
<p>스케줄러 이름을 잃는 것은 두 가지 다른 방법 비교</p>
<ul>
<li>케이스 민감성: 중복 이름 체크 및 각 <code>ISchedulerRepository</code> 보기. <code>AddQuartz("Acme", …)</code> <code>AddQuartz("acme", …)</code> 외에는 하나의 이름으로 거부되며 <code>repository.Lookup("acme")</code>는 저장소를 통해 해결되는 HTTP API 경로 <code>…/schedulers/acme/…</code>를 사용하여 <code>Acme</code>를 찾습니다.</li>
<li><strong>Ordinal</strong>: 열쇠가 되는 해결책 및 지명된 선택권. <code>Acme</code>로 등록 된 스케줄러의 경우 <code>GetRequiredKeyedService&lt;IScheduler&gt;("acme")</code>는 (품질에 의해 서비스 키 비교, 문자열 평등은 종결), <code>Configure&lt;QuartzOptions&gt;("acme", …)</code>는 아무것도 구성합니다.</li>
</ul>
<p>이름을 한 번, 상수에서, 그리고 그것을 어디에나 사용합니다.</p>
</blockquote>
<h3 id="listing-them">태그 :</h3>
<p><code>ISchedulerFactory.GetAllSchedulers()</code> 목록은 이미 생성 된 유일한 스케줄러이며, 모든 10ant를 구축하여 존재가이 모델은 피하는 비용입니다. <code>ISchedulerRegistry</code>는 등록을 읽습니다.</p>
<pre data-lang="csharp"><code>ISchedulerRegistry registry = provider.GetRequiredService&lt;ISchedulerRegistry&gt;();

foreach (SchedulerRegistration tenant in await registry.QuerySchedulers())
{
    Console.WriteLine($"{tenant.Name}: {tenant.Status?.ToString() ?? "registered, not created"}");
}</code></pre>
<ul>
<li><code>Status</code>은 <code>null</code>이며, 스케줄러가 그 이름 아래 존재할 때에는, 한 가지를 짓지 않습니다.</li>
<li>폐쇄 스케줄러는 <code>null</code>을 읽지 않고 <code>Shutdown</code>: 저장소는 다음 읽기에 그것을 방울, 그리고 동일한 컨테이너에서 재건 될 수 없습니다.</li>
<li><code>AddQuartzHttpClient</code>에서 비주할 수없는 원격과 같은 상태가 읽을 수없는 스케줄러는 <code>SchedulerStatus.Unknown</code>입니다. 목록은 그것을 떨어뜨리지 않고 던지지 않습니다.</li>
</ul>
<p><code>Origin</code>은 스케줄러가 다음과 같이 말했습니다.</p>
<table>
<thead>
<tr>
<th><code>Origin</code></th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>Container</code></td>
<td>1 <code>AddQuartz</code> 등록. 기본 스케줄러는 <code>InstanceName</code>를 구성한 것으로 나타났습니다.</td>
</tr>
<tr>
<td><code>Runtime</code></td>
<td>등록없이 저장소에서 : <code>QuartzSchedulerBuilder</code> 스케줄러가 손으로 경계, 또는 프로세스가 실행 된 동안 하나 추가 <a href="#/quartz-4.x/multi-tenancy#adding-a-tenant-while-the-process-is-running">↗ 프로세스가 실행되는 동안 10ant를 추가</a></td>
</tr>
<tr>
<td><code>Remote</code></td>
<td><code>AddQuartzHttpClient</code>에서 <code>HttpScheduler</code>. 다른 프로세스에서 실행, 그 역사를 유지, 여기에 라이브 이벤트 스트림이 없습니다. <code>Target</code>는 <code>HttpClientOptions.Target</code>, 또는 null입니다</td>
</tr>
<tr>
<td><code>Window</code></td>
<td>대시보드를 저장하는 동안 절대로 시작된 스케줄러; <code>Target</code>는 저장소을 이름을 붙입니다 <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></td>
</tr>
<tr>
<td><code>Agent</code></td>
<td>에 다이얼 에이전트를 통해 도달; <code>Target</code> 에이전트의 이름, <code>LastSeenUtc</code> 때 마지막 스포크 (4.5)</td>
</tr>
<tr>
<td><code>Cluster</code></td>
<td>한 클러스터를 프론트에 여러 대상; <code>Target</code>은 <code>a+b+c</code>, <code>Members</code> 대상 (4.5) <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">↗ 여러 차례의 타겟 뒤에 클러스터</a></td>
</tr>
</tbody></table>
<p><code>Key</code>은 <code>target/name</code>, 또는 표시 이름은 대상이 없을 때입니다. <code>SchedulerRef</code>는 그것을 파고 있습니다. 4.1 이전에 <code>Remote</code> 스케줄러는 <code>Runtime</code>로보고되었습니다.</p>
<p><code>AddQuartzHostedService()</code>의 모든 등록은 호스트 시작 중에 내장되어 있으므로 등록되지 않은 문제가 발생하면, 호스트가 시작되면, 일정을 직접 해결하고 실패한 시작 후, 재고를 해결합니다.</p>
<p>대쉬보드와 HTTP API는 동일한 레지스트리를 읽습니다. 그래서 두 목록 열두는 아무 것도 건축하지 않았습니다.</p>
<ul>
<li><code>GET {ApiPath}/schedulers</code>은 <code>null</code> 상태와 인스턴스 ID가 없는 것을 보고합니다.</li>
<li><code>/quartz/schedulers</code>의 대시보드의 스케줄러 페이지는 생성되지 않습니다. 작업 저장소, 스레드 풀, 시작 시간, 작업 실행 및 노드 수를 보여주는 10개의 임의의의 10개의 임의인용. 헤더의 스케줄러 피커 목록은 밖으로 회색.</li>
</ul>
<blockquote class="warn">
<p>10개의 경로가 여전히 저장소를 통해 해결됩니다. 목록은 레지스트리를 읽습니다. 스케줄러에 대한 루트 — <code>GET {ApiPath}/schedulers/acme</code>, 그 작업, 그 트리거 — <code>ISchedulerRepository</code>를 통해 해결, 이는 내장된 스케줄러만, 그래서 그들은 아무것도 생성하지 않는 10 대 <code>404</code>에 응답. <code>AddQuartzHostedService()</code>에서 창이 호스트 시작으로 닫습니다. lazily 해결 된 스케줄러 또는 실패한 시작은 열려.</p>
</blockquote>
<h3 id="what-is-per-scheduler">스케줄러 당 무엇</h3>
<p>거의 모든 것. 각 명명 된 스케줄러는 자체 키 입력 된 작업 공장, 신호기, 스레드 풀, 작업 저장소, 드라이버 delegate, 객체 serializer, 인스턴스 ID 발전기, 스케줄러 및 공장, 또한 자신의 청취, 플러그인, 달력, 작업 및 트리거.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 인스트럭터와 플러그인은 다른 등록을 처리</p>
<ul>
<li>unkeyed <code>ISchedulerListener</code>, <code>IJobListener</code> 또는 <code>ITriggerListener</code>는 모든 스케줄러에 도달합니다. 스케줄러는 그 열쇠를 가진 unkeyed 청취 서비스를 결합합니다, 그래서 <code>services.AddSingleton&lt;IJobListener, AuditListener&gt;()</code>는 콘테이너 넓은, 기본 스케줄러 아닙니다. Keyed 등록은 스케줄러에 속합니다.</li>
<li>unkeyed <code>ISchedulerPlugin</code>는 기본 스케줄러만 도달합니다. 지정된 스케줄러는 플러그인만 그것을 키로 읽습니다. 속성 프로브는 미키가 없는 미끄러운 미끄러운 일이 없습니다. <a href="#/quartz-4.x/multi-tenancy#plugins-named-by-properties">↗ 속성에 의해 지명 된 플러그인</a></li>
</ul>
<p>리스너는 스케줄러가 호출되는 모든 콜백에 대해 이야기합니다. 플러그인은 초기화 될 때 하나의 스케줄러에 바인딩됩니다. 그래서 스케줄러는 플러그인 인스턴스를 공유 할 수 없습니다; <a href="#/quartz-4.x/multi-tenancy#giving-every-scheduler-the-same-thing">ConfigureAllQuartzSchedulers</a>을 사용하여 각각을 소유합니다.</p>
</blockquote>
<p>옵션은 스케줄러의 이름 아래 옵션이며, 스케줄러의 자체 구성 요소에 대한 <code>IOptions&lt;T&gt;</code>을 다시 씁니다. <code>.Value</code>는 스케줄러의 설정입니다.</p>
<ul>
<li>Quartz의 옵션 유형 - <code>QuartzSchedulerOptions</code>, <code>ThreadPoolOptions</code>, <code>InMemoryJobStoreOptions</code>, <code>AdoJobStoreOptions</code>, <code>ClusteringOptions</code> 및 <code>QuartzOptions</code> - 컨테이너로 그 방법을 선언합니다.</li>
<li><code>ConfigureOptions&lt;TOptions&gt;()</code>과 선언하여 다른 옵션 유형의 선택. <code>ConfigureJobScope(…)</code>는 스케줄러 당 <code>JobFactoryOptions</code>를 만드는 <code>ConfigureOptions&lt;JobFactoryOptions&gt;</code> 통화입니다. <code>AddPlugin&lt;T, TOptions&gt;()</code>는 플러그인 옵션 유형과 동일합니다.</li>
</ul>
<p>한 번 설정할 때의 스케줄러에 대한 시계는 다음과 같습니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UseTimeProvider(acmeClock));</code></pre>
<p>시계가 컨테이너의 상속을 받지 않고, 애플리케이션 전체 <code>TimeProvider</code>은 모든 스케줄러에 도달합니다.</p>
<h3 id="job-types">작업 유형</h3>
<p><code>AddJob&lt;T&gt;</code>는 컨테이너, unkeyed 및 <code>TryAdd</code>로 작업 유형을 등록하므로 컨테이너가 유효 할 때 누락 된 의존도가 표시됩니다. 몇 명의 스케줄러와 함께, 첫 번째 등록은 모든 스케줄러가 얻는 것입니다. <code>AddJobType</code>는 하나의 스케줄러를 제공합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt;
{
    q.AddJobType&lt;ReportJob, AcmeReportJob&gt;();            // a different implementation
    q.AddJobType&lt;AuditJob&gt;(ServiceLifetime.Singleton);   // a different lifetime
    q.AddJobType&lt;ExportJob&gt;(sp =&gt; new ExportJob(sp.GetRequiredKeyedService&lt;IExportSink&gt;("acme")));

    q.AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("report"));
});</code></pre>
<p>작업 공장은 스케줄러의 등록을 먼저 살펴 보며 컨테이너의. 기본 스케줄러에는 서비스 키가 없으며 한 번의 조회로 해결되지 않습니다.</p>
<ul>
<li>작업 공장은 범위의 수명을 가로 지르고 있습니다. 실행 당 범위, 작업이에서 해결, 작업이 반환 될 때 범위를 분해. <code>ServiceLifetime.Singleton</code>은 그 스케줄러에 해당 작업의 모든 실행를 의미하므로 실 안전이어야하며 범위를 덮어 의존성을 캡처해야 합니다.</li>
<li>테넌트가 몇 개 이상이라면 테넌트마다 작업 타입을 만들기보다 하나의 작업 타입으로 실행 정보에서 테넌트를 읽고 <code>Execute</code> 안에서 필요한 서비스를 찾으세요. 원한다면 키로 조회할 수도 있습니다.</li>
</ul>
<h3 id="plugins-named-by-properties">속성에 의해 지명 된 플러그인</h3>
<p><code>quartz.plugin.&lt;name&gt;.*</code> 항목은 자신의 스케줄러의 속성 가방에서 읽습니다. 그래서 두 개의 10ants는 각 스케줄링 데이터 플러그인을 구성하는 두 개의 인스턴스를 자신의 파일로 가져옵니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", new NameValueCollection
{
    ["quartz.plugin.json.type"] = typeof(JsonSchedulingDataProcessorPlugin).AssemblyQualifiedName,
    ["quartz.plugin.json.fileNames"] = "acme-jobs.json",
});</code></pre>
<p>인스턴스를 구축하기 전에 Quartz은 이 스케줄러의 키 아래 유형이 등록되는지 여부를 컨테이너에 묻습니다.</p>
<ul>
<li>a라는 스케줄러가 등록을 위해;</li>
<li>unkeyed 등록은 기본 스케줄러에 속합니다.</li>
<li>등록없이 스케줄러는 자체 속성에서 만들어진 신선한 인스턴스를 가져옵니다.</li>
</ul>
<p>스케줄러의 키에서 unkeyed 등록에 빠지지 않습니다. 플러그인은 초기화 될 때 스케줄러에 대해 이야기하므로 두 스케줄러에 주어진 한 인스턴스는 두 번째 초기화에 의해 과잉됩니다. 지정된 스케줄러 플러그인을 만들기 위해 <code>q.AddPlugin&lt;T&gt;(provider =&gt; …)</code>과 스케줄러에 등록하여 <code>IServiceCollection</code>에 속하지 않는 것을 등록하십시오.</p>
<h3 id="giving-every-scheduler-the-same-thing">모든 스케줄러를 동일한 것</h3>
<p><code>ConfigureAllQuartzSchedulers</code>은 컨테이너의 모든 스케줄러에 한 구성 콜백을 적용합니다. 10ants가 구성에서 온 때 유용하며 라인에 줄을 넣는 것은 없습니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UsePersistentStore(s =&gt; s.UseSqlServer(acme)));
builder.Services.AddQuartzSchedulers(builder.Configuration.GetSection("Quartz"));

// Every scheduler above, and every scheduler registered after this line
builder.Services.ConfigureAllQuartzSchedulers(q =&gt;
{
    q.AddPlugin&lt;TenantAuditPlugin&gt;();
    q.AddJobListener&lt;AuditListener&gt;();
});</code></pre>
<ul>
<li><strong>주문은 중요하지 않습니다.</strong> 각 스케줄러의 호출 후 실행됩니다. 그 스케줄러가 이전 또는이 호출 후 등록되었는지 여부, 그래서 스케줄러가 등록 될 때에는 패키지를 사용할 수 있습니다.</li>
<li>여기서 선택한 구성 요소는 기본값만 대체하고 테넌트가 선택한 작업 저장소나 스레드 풀은 대체하지 않습니다. 옵션은 마지막 설정이 우선하므로 <code>ConfigureAll&lt;TOptions&gt;</code>가 이름을 지정한 <code>Configure</code>를 덮어쓰듯 여기서 설정한 값이 테넌트의 값을 덮어씁니다.</li>
<li>각 스케줄러는 콜백이 중요한 것의 자체 인스턴스를 가져옵니다. 플러그인은 세 개의 스케줄러에 추가되어 스케줄러의 이름을 초기화 한 세 개의 인스턴스입니다.</li>
<li><code>AddQuartz()</code>, <code>AddQuartz(name, …)</code> 및 <code>AddQuartzSchedulers(…)</code>에 도달하면 <code>AddQuartzHttpClient</code>의 원격 스케줄러가이 프로세스에서 빌더가 없습니다. 스케줄러가 오류없이 아무것도 적용되지 않습니다.</li>
</ul>
<p><code>AddQuartzDashboard</code>은 모든 스케줄러를 대시보드 플러그인을 제공하여 스케줄러의 라이브 뷰와 역사 페이지가 빈번하게 유지됩니다. 또한 마이그레이션 가이드를 참조하십시오. <a href="#/quartz-4.x/migration-guide#every-scheduler-in-the-container-can-be-configured-at-once">↗ 컨테이너의 모든 스케줄러는 한 번에 구성될 수 있습니다</a></p>
<h3 id="what-is-not">무엇을 의미하지 않습니다</h3>
<p>프로세스의 모든 스케줄러에 의해 공유:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>ITypeLoader</code></td>
<td><code>UseTypeLoader&lt;T&gt;()</code>은 모든 스케줄러에 대해 교체하고 <code>UseTypeLoader(configure)</code>의 이름이 모든 것에 적용됩니다.</td>
</tr>
<tr>
<td><code>ISchedulerRepository</code></td>
<td>컨테이너당 하나, 그래서 <code>GetAllSchedulers</code> 및 대시보드는 모든 스케줄러를 볼 수 있습니다.</td>
</tr>
<tr>
<td><code>ISchedulerRegistry</code></td>
<td>컨테이너 당 하나; 그것은 그것에 있는 각 등록을 위한 대답</td>
</tr>
<tr>
<td><code>IJobExecutionContextAccessor</code></td>
<td>컨테이너 당 하나; 그것을 보고는 비동기 교류에 속합니다, 어느 것이에서 가장 1개의 발포에 있는</td>
</tr>
<tr>
<td><code>SystemTextJsonSerializerRegistry</code></td>
<td>기본적으로 컨테이너당 하나, HTTP API 및 클라이언트가 일정을 알기 없이 트리거를 직렬화하기 때문에. 지정된 스케줄러는 자체가 있을 수 있습니다. 아래 참조</td>
</tr>
<tr>
<td><code>Meters</code></td>
<td>컨테이너의 <code>IMeterFactory</code>에서 내장 된 설명.</td>
</tr>
<tr>
<td><code>DataSourceOptions</code></td>
<td>데이터 소스가 아닌 스케줄러가 아니라면, 여러 스케줄러가 하나의 공유할 수 있습니다.</td>
</tr>
<tr>
<td><code>QuartzHttpApiOptions</code>, <code>QuartzDashboardOptions</code></td>
<td>프로세스 당 한 개. 콜러의 위치는 스케줄러당 어느 스케줄러에 따라 달라집니다. — 자신의 스케줄러에 대한 열거를 확인하지만, 그들이 할 수 있는 것은 없습니다 <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">↗ 자체 스케줄러에 대한 열거</a></td>
</tr>
</tbody></table>
<p><strong>로깅</strong>은 컨테이너에 있습니다. 모든 스케줄러의 부품은 컨테이너의 <code>ILoggerFactory</code>을 얻습니다. 로그 라인은 스케줄링 루프가 열리고 <code>quartz.scheduler.name</code> 및 <code>quartz.scheduler.id</code>를 통해 열렬한 이름을 붙입니다. 속성 이름은 추적 및 미터 사용. 필터 또는 그에 풍부.</p>
<p><strong>LogProvider</strong>는 가공 넓은 정체되는 국가입니다: <code>SetLogProvider(loggerFactory)</code>는 전체적인 과정을 위해 그것을 놓습니다. 스케줄러 로그가 있는지 결정하지 않습니다. 컨테이너 빌드 유형에 도달하지 않습니다. - 리스너 또는 트리거를 구성, 정적 헬퍼, <code>Quartz.Jobs</code> 작업.</p>
<p>serializer registry는 스케줄러에 따라 일 수 있습니다. 지정된 스케줄러는 키에 의해 레지스트리를 해결하고 컨테이너의, 그래서 <code>services.AddKeyedSingleton(schedulerName, registry)</code>, 또는 <code>UseSystemTextJsonSerializer(json =&gt; …)</code> 콜백에 다시 떨어지는 것은, 하나의 10ant 자체 트리거와 달력 serializers를 제공합니다. 그 스케줄러의 작업 저장소가 어떻게 읽는지 변경합니다. HTTP API 응답, 대쉬보드 및 <code>Quartz.HttpClient</code>는 컨테이너의 레지스트리를 읽을 수 있으므로, 사용자 정의 유형을 등록해야 합니다. <a href="#/quartz-4.x/packages/system-text-json#making-custom-serializers-visible-outside-the-job-store">System.Text.Json serialization</a>를 참조하십시오.</p>
<h3 id="health-checks-per-tenant">테넌트별 상태 검사</h3>
<p>스케줄러의 빌더에 <code>AddQuartzHealthChecks</code>는 기본적으로 <code>quartz-scheduler-&lt;scheduler name&gt;</code>라는 스케줄러를 확인하므로, 여러 개의 coexist가 가능합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.AddQuartzHealthChecks(o =&gt; o.Tags.Add("tenant:acme")));</code></pre>
<p>상태 검사 빌더에서 <code>services.AddHealthChecks().AddQuartz("acme")</code>은 스케줄러와 <code>AddQuartz()</code>의 이름을 체크합니다.</p>
<h3 id="authorizing-a-tenant-on-its-own-scheduler">자체 스케줄러에 대한 열거</h3>
<p><code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code> 및 <code>QuartzDashboardOptions.SchedulerAuthorizationPolicy</code> 각 이름은 스케줄러에 대한 요청에 따라 한 번 평가 된 정책을 요청합니다. Quartz은 자원, <code>SchedulerResource</code>는 스케줄러의 이름을 운반합니다; 신청은 핸들러를 씁니다. 이것은 ASP.NET 핵심 자원 근거한 허가입니다, 그래서 Quartz 콜백 유형이 없고 당신을 위한 요구 이름 Quartz 후비는 없습니다:</p>
<pre data-lang="csharp"><code>// What "may act on this scheduler" means is the application's to decide, so the requirement itself
// says nothing and the handler says everything.
public sealed class SchedulerOwnerRequirement : IAuthorizationRequirement;

public sealed class SchedulerOwnerHandler : AuthorizationHandler&lt;SchedulerOwnerRequirement, SchedulerResource&gt;
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        SchedulerOwnerRequirement requirement,
        SchedulerResource resource)
    {
        string? tenant = context.User.FindFirst("tenant")?.Value;

        // Scheduler names are compared ignoring case everywhere else in Quartz, so compare them that
        // way here too - otherwise "Acme" and "acme" are the same scheduler and different tenants.
        if (string.Equals(tenant, resource.SchedulerName, StringComparison.OrdinalIgnoreCase))
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }
}</code></pre>
<p>정책, 핸들러 및 두 가지 옵션을 등록하십시오. 한 핸들러는 두 개의 표면을 제공합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("SchedulerOwner", policy =&gt; policy.AddRequirements(new SchedulerOwnerRequirement()));

builder.Services.AddSingleton&lt;IAuthorizationHandler, SchedulerOwnerHandler&gt;();

// One policy, one handler, both surfaces: the API answers 403 for a scheduler the caller fails
// for, and the dashboard offers them only the schedulers they pass for.
builder.Services.AddQuartzHttpApi(options =&gt; options.SchedulerAuthorizationPolicy = "SchedulerOwner");
builder.Services.AddQuartzDashboard(options =&gt; options.SchedulerAuthorizationPolicy = "SchedulerOwner");</code></pre>
<p><strong>HTTP API에서:</strong></p>
<ul>
<li><code>{schedulerName}</code>의 모든 노선은 스케줄러가 볼 수 있기 전에 체크됩니다. 실패한 통화자는 <code>403</code>를 문제 세부 사항으로 가져 와서 "그런 스케줄러"에서 "아니라"라고 말할 수 없습니다. <code>404</code>는 통화자가 요청할 수 있었습니다.</li>
<li><code>GET {ApiPath}/schedulers</code> 이름 스케줄러가 없습니다. 필터: 10ant는 자체 스케줄러, 등록이 포함되어 있습니다.</li>
<li>확인은 승인되지 않습니다. 인증: 익명의 호출기는 정책이 말한다, <code>403</code>는 거부 할 때. <code>RequireAuthorization()</code>를 mapped 그룹에 유지 익명 통화가 <code>401</code> 도전을 먼저 받아야합니다.</li>
</ul>
<p><strong>대시보드에:</strong></p>
<ul>
<li>스케줄러와 스케줄러 페이지는 방문자가 패스를 일정로 제공합니다.</li>
<li>다른 스케줄러에 열린 페이지는 "암호화되지 않음"프레임을 렌더링하고 그것에 대해 아무것도 읽습니다.</li>
<li>라이브events 허브는 그 스케줄러 그룹에 대한 연결을 구독하는 것을 거부합니다.</li>
<li><code>AuthorizationPolicy</code>은 모든 대시보드에 도달하는 것을 결정합니다. 이 정책은 스케줄러가 보고, <code>ReadOnly</code>를 누구든지 변경할 수 있습니다.</li>
<li>프레임은 대쉬보드의 자신의 레이아웃입니다. Standalone 호스팅을 읽으면 오늘도 자신의 레이아웃 아래에서 의존하는 곳에 적용됩니다. <a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">↗ 한 번에 한 스케줄러</a></li>
</ul>
<p><code>null</code> (기본값)는 이전 릴리스의 동작을 유지합니다. 인증 서비스가 시작되지 않은 컨테이너에서 설정; 정책 이름은 <code>IAuthorizationPolicyProvider</code>는 사용 최초의 요청에 ASP.NET 코어에서 다른 사람과 같은 실패를 알고,.</p>
<h2 id="group-per-tenant">10 당 그룹</h2>
<p>1개의 스케줄러; tenant는 각 열쇠의 그룹 반입니다.</p>
<pre data-lang="csharp"><code>JobKey job = new("nightly-report", tenantId);
TriggerKey trigger = new("nightly", tenantId);</code></pre>
<p>매치자가 그 다음 10 개의 망원경을 가지고있는 모든 것 :</p>
<pre data-lang="csharp"><code>// everything this tenant has scheduled
PagedResult&lt;TriggerHeader&gt; theirs = await scheduler.QueryTriggers(new TriggerQuery
{
    Group = GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId),
    Take = 100,
    IncludeTotalCount = true,
});

// suspend a tenant
List&lt;string&gt; paused = await scheduler.PauseTriggerGroups(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId));

// is a tenant suspended?
PagedResult&lt;TriggerGroup&gt; group = await scheduler.QueryTriggerGroups(
    new TriggerGroupQuery { Name = NameMatcher.NameEquals(tenantId), Take = 1 });
bool suspended = group.Items is [{ Paused: true }];</code></pre>
<p>일시 상태는 트리거 그룹 및 작업 그룹에 대해 정복 할 수 있습니다. ADO 저장소은 <code>QRTZ_PAUSED_JOB_GRPS</code>에서 일시적인 작업 그룹을 주장하므로 <code>QueryJobGroups(new JobGroupQuery { Name = tenantId, Take = 1 })</code>는 작업 그룹에 의해 분할 된 10 대의 작업을합니다. 저장소에서 일시적인 트리거 그룹 또는 일시적인 작업 그룹은 나중에 사용되지 않습니다.</p>
<p>인가들은 매치자가 너무 테이크아웃을 하게 되므로, 원스톱 스패커는 1개의 등록이 됩니다.</p>
<pre data-lang="csharp"><code>q.AddJobListener&lt;AuditListener&gt;(Matchers.Group&lt;JobKey&gt;(StringOperator.Equality, tenantId));</code></pre>
<h3 id="what-the-group-model-does-not-partition">그룹 모델이 파티션이 아닌 것</h3>
<p>Quartz는 스케줄러를 승인, 그룹이 아니었다. <code>SchedulerResource</code>에 대한 정책은 스케줄러의 이름을 운반하는 것에 대해 평가됩니다. 따라서 이 모델의 모든 10ant의 작업, 트리거 및 역사는 대쉬보드 또는 HTTP API에 도달하는 사람에게 볼 수 있습니다. <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">SchedulerAuthorizationPolicy</a>과 같은 그룹이 없으며 쿼리 문자열의 그룹 매커는 콜러가 변경 될 수 있습니다.</p>
<p>10개가 서로를 볼 수 없다면, 일정을 부여하거나 Quartz의 앞의 API를 넣어 Quartz의 노출을 노출시키지 마십시오. 스케쥴링, 패싱, quotas 및 리스너는 그룹마다 여전히 격리되어 있으며 대부분의 배포는 대시보드를 열지 않습니다.</p>
<h3 id="per-tenant-concurrency-quotas">Per-tenant concurrency quotas</h3>
<p>실행 그룹 캡 작업의 범주를 사용할 수 있는지. 일정에는 트리거 그룹 당 연체가 있을 때, 트리거 그룹은 실행 그룹을 위해 서 있을 수 있습니다, 그래서 할당량은 연체 당 1개의 선이고 트리거 변화 없음:</p>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt; limits
    .UseTriggerGroupWhenUnset()
    .ForGroup("acme", 8, ExecutionLimitScope.Cluster)          // a big tenant
    .ForGroup("initech", 2, ExecutionLimitScope.Cluster)
    .ForOtherGroups(1, ExecutionLimitScope.Cluster));          // everyone else gets one thread each</code></pre>
<ul>
<li><strong>ExecutionLimitScope.Cluster</strong>은 할당량을 만듭니다. 모든 노드 공유 작업 저장소가 <code>QRTZ_FIRED_TRIGGERS</code>에 저장을 보유하는 예약에서 계산될 수 있습니다.</li>
<li>범위가 없다면, 각 제한은 노드당입니다. 세 노드에서 <code>ForGroup("acme", 8)</code>은 24개의 동시 작업이 가능합니다. "이 기계는 8 "을 취할 수 있습니다"및 클러스터 범위를 "이 10ant는 8"에 대한; 한 세트의 한계는 모두 섞을 수 있습니다.</li>
</ul>
<p><code>UseTriggerGroupWhenUnset()</code>은 제한이 어떻게 보일지 만 변경합니다. 트리거는 여전히 실행 그룹과 저장소이 아무도를 차지하지 않습니다.</p>
<ul>
<li>트리거에 명시된 <code>ExecutionGroup</code>은 항상 승리합니다.</li>
<li><code>ForDefaultGroup</code>은 아무것도 아니었다 때문에 아무것도 잡습니다. 목록이없는 10 종은 <code>ForOtherGroups</code>에서 떨어지지 않습니다.</li>
<li>각 unlisted 그룹은 자신의 <code>ForOtherGroups</code> 허용을 가져옵니다: <code>ForOtherGroups(1)</code>의 밑에 3개의 unlisted 10ants는 3개의 일을, 각각 실행합니다.</li>
<li><code>Unlimited(group)</code>은 그룹을 떠나는 것과 다릅니다. 목록없는 그룹은 <code>ForOtherGroups</code>로 돌아갑니다. 무제한은 없습니다.</li>
</ul>
<p><code>tenant:&lt;id&gt;</code>라는 실행 그룹 당 10 위를 가진, 1개의 접두사 열쇠는 부호에서 또는 <code>appsettings.json</code>에서 <code>"ClusterExecutionLimit": { "tenant:*": 2 }</code>로 각 10만 포함합니다. 그룹 이름은 그 케이스를 지킵니다. Per-tenant 한계를 보십시오. <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">↗ Per-tenant limits</a></p>
<p><code>SetExecutionLimits</code> / <code>GetExecutionLimits</code>는 다음 인수 사이클에서 실행 시간에 제한을 변경합니다. <code>null</code>는 그들을 삭제합니다. 호출은 범위가 있는 노드에 따라 다음과 같습니다. 클러스터에 있는 할당량 할당량을 설정하거나 구성합니다.</p>
<p>10개의 노드는 노드가 자신의 노드를 지정할 수 있습니다: <code>q.ServeExecutionGroups("acme")</code>은 나머지 노드와 <code>q.RefuseExecutionGroups("acme")</code>의 노드에 있습니다. 할당량은 클러스터를 유지하고, 10개의 트리거가 실행되는 곳을 계산합니다. 루팅을 참조하십시오. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></p>
<blockquote class="warn">
<p>클러스터의 할당량은 어떻게 되나요?</p>
<ul>
<li>천장은 정확하고, 자물쇠를 요합니다. 클러스터에 대한 계산은 <code>TRIGGER_ACCESS</code> 잠금을 가지고, 한 번 포함 된 라운드, 그래서 노드는 한 번에 ledger를 읽습니다. <code>LockFreeFiringRounds = false</code>는 4.5를 복원, 한 라운드는 잠금을하지 않았다 몇 노드가 한 번에 인수하는 것은 <code>limit + (nodes − 1)</code>에서 오버워치 할 수.</li>
<li>닫히지 못합니다: 할당량 ledger 및 작업 큐는 동일한 데이터베이스이므로 저장소 실행에 도달 할 수없는 노드가 아무것도 없습니다. 데이터베이스 아웃리지가 작동 중지; 천장을 제거하지 않습니다.</li>
<li>트리거의 불 임계값보다 더 긴 천장에서 개최 된 그룹 (점수의 1 분, 기본으로)는 backlog를 misfire 취급에 보냅니다. 꽉 제한 된 10ant의 트리거를 자신의 문턱, 또는 <code>IgnoreMisfires</code>. <a href="#/quartz-4.x/tutorial/execution-groups#clustering-considerations">Execution Groups</a>를 참조하십시오. <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></li>
</ul>
</blockquote>
<h2 id="one-job-over-every-tenant">각 10 종족에 대해 하나의 일</h2>
<p>일 일의 일 당 일 그리고 1개의 트리거. 일은 각 불에 10ant 명부를 읽고 각 트리거를 위한 일을 실행합니다, 그래서 tenant 당 등록되지 않습니다.</p>
<pre data-lang="csharp"><code>[DisallowConcurrentExecution]
public sealed class NightlyFanOutJob(
    ITenantDirectory tenants,
    IServiceScopeFactory scopes,
    ILogger&lt;NightlyFanOutJob&gt; logger) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Read on every fire: a tenant added since the last fire is in this one.
        IReadOnlyList&lt;string&gt; active = await tenants.GetActive(cancellationToken);
        List&lt;JobRunItem&gt; items = new(active.Count);

        foreach (string tenant in active)
        {
            // A timeout or a shutdown stops here, and the run is recorded as Cancelled.
            cancellationToken.ThrowIfCancellationRequested();

            try
            {
                await RunTenant(tenant, cancellationToken);
                items.Add(JobRunItem.Succeeded(tenant));
            }
            catch (Exception e) when (!cancellationToken.IsCancellationRequested)
            {
                // One tenant's failure neither stops the others nor makes a retry re-run them all.
                logger.LogError(e, "Nightly report failed for tenant {Tenant}", tenant);
                items.Add(JobRunItem.Failed(tenant, e.Message));
            }
        }

        // Failed when a tenant failed; the history row lists each tenant, and its summary starts
        // "1 of 20 items failed: acme."
        context.Result = JobRunReport.FromItems(items);
    }

    private async ValueTask RunTenant(string tenant, CancellationToken cancellationToken)
    {
        // Set inside this method, so it ends with it: the next tenant starts clean.
        TenantContext.Current = tenant;
        using IDisposable? logScope = logger.BeginScope("Tenant {Tenant}", tenant);

        // A scope per tenant: scoped services, such as a DbContext, are built for this tenant only.
        await using AsyncServiceScope scope = scopes.CreateAsyncScope();
        INightlyReport report = scope.ServiceProvider.GetRequiredService&lt;INightlyReport&gt;();
        await report.Run(tenant, cancellationToken);
    }
}</code></pre>
<ul>
<li>한 번의 실행은 모든 임차인을 다룹니다. <code>[DisallowConcurrentExecution]</code>은 각 임차인이 행해질 때까지 다음 실행를 보유합니다. <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out">[JobTimeout]</a> 또는 폐쇄는 임차인이 아직 도달하지 못합니다.</li>
<li>10만 건의 보고를 통해 캐치. 예외는 전체 실행을 실패하고, 재발적 정책은 매 10만 건의 재발행. <code>Failed</code>이 재발하지 않는 것으로 보고된 것으로 보인다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a> <a href="#/quartz-4.x/how-tos/job-outcomes#report-or-throw">↗ 보고서 또는 던지기</a></li>
<li>멸종 작업이 idempotent를 만듭니다. 완료 된 사람들을 포함하여 모든 10 종의 실행 재 실행. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">↗ 복구에 대해 물어</a></li>
<li><strong>고립은 반복의 입니다.</strong> <code>ConfigureJobScope</code>는 불 당 한 번, 멸종 당, 그래서 범위를 만들고 그 위와 같이 탈선 당 10ant를 놓습니다. <code>Parallel.ForEachAsync</code> <code>MaxDegreeOfParallelism</code>는 측면에 의해 임계인 측면을 실행; 실행 여전히 스레드 풀의 하나의 슬롯을 걸립니다.</li>
<li><strong>실행에 대해 읽습니다.</strong> 일정, 재기 또는 정리에 대한 아무것도. 열렬한 추가는 다음 불에 있습니다. 10 년이 제거되지는 않지만 이미 진행중인 작업이 여전히 도달 할 수 있습니다.</li>
<li>한 노드는 실행를 실행합니다. 클러스터는 노드를 통해 임계인을 퍼뜨리지 않습니다. 실행 그룹, quotas, 패싱 및 권한은 작업에 적용되며, 어느 10개의 임계인에게는 절대로 적용되지 않습니다.</li>
<li><strong>역사와 건강은 실행을 판단한다.</strong> 불 당 1개의 역사 줄이 있습니다. 4.10에서 아이템으로 각 열란을 나열하고 먼저 실패하고 요약은 키가 큰 1 of 20 <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">item</a>s failed: acme. <code>ConsecutiveFailures</code> 및 <code>RequireSuccessWithin</code> 판사가 전체 실행를 판결하므로 <code>FromItems</code>가 실패한 불이 실패하고 작업이주의해야 합니다. 그런 실행를 계속하려면 <code>JobRunReport.Succeeded() with { Items = items }</code> : 역사에 실패한 임계인이 유지되고 역사 페이지의 실패한 항목 필터. <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></li>
<li>10 당 추적하고 로그. <code>Activity</code> 작업은 실행 <code>Quartz.Job.Execute</code> 스팬 아래 둥지를 시작합니다. 10 단자에 태그. 위와 같이 10 당 로그 범위, 모든 라인에 이름을 지정합니다.</li>
</ul>
<h3 id="dispatching-a-run-per-tenant">10 당 실행을 옮기는</h3>
<p>작업 대신에 10 당 실행을 불릴 수 있습니다 (4.10). 각 실행의 트리거는 10 지연과 발생에 의해 키, 그것의 그룹으로 임산부와 함께:</p>
<pre data-lang="csharp"><code>public sealed class NightlyDispatchJob(ITenantDirectory tenants) : IJob
{
    public static readonly JobKey TenantRun = new("nightly-report", "tenants");

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // The same on a retry and on a recovery of this fire, so a re-run dispatches the same keys.
        DateTimeOffset occurrence = context.GetOccurrence().OccurrenceUtc;
        IReadOnlyList&lt;string&gt; active = await tenants.GetActive(cancellationToken);
        int dispatched = 0;

        foreach (string tenant in active)
        {
            try
            {
                // The trigger group is the tenant, so the tenant's quota and pause apply to this run.
                await context.Scheduler.TriggerJob(TenantRun, new TriggerJobOptions
                {
                    TriggerKey = new TriggerKey($"nightly@{occurrence:O}", tenant),
                }, cancellationToken);
                dispatched++;
            }
            catch (ObjectAlreadyExistsException)
            {
                // This tenant's run for this occurrence is still stored: an earlier attempt dispatched it.
            }
        }

        context.Result = JobRunReport.Succeeded($"dispatched {dispatched} of {active.Count} tenants");
    }
}</code></pre>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;NightlyDispatchJob&gt;(j =&gt; j.WithIdentity("nightly-dispatch", "tenants"));
    q.AddTrigger&lt;NightlyDispatchJob&gt;(t =&gt; t.WithCronSchedule("0 30 2 * * ?"));

    // No trigger of its own: the dispatcher fires it once per tenant, so it is stored durable.
    q.AddJob&lt;TenantNightlyReportJob&gt;(j =&gt; j.WithIdentity(NightlyDispatchJob.TenantRun).StoreDurably());

    // The trigger group is the tenant, so this is a quota per tenant.
    q.UseExecutionLimits(limits =&gt; limits
        .UseTriggerGroupWhenUnset()
        .ForOtherGroups(2, ExecutionLimitScope.Cluster));
});</code></pre>
<p>아직도 10 년 당 등록하지 않고, 각 10 년은 다음과 같습니다.</p>
<ul>
<li>자체 역사 행, retries 및 timeout</li>
<li><code>UseTriggerGroupWhenUnset()</code>을 통해 할당량은 트리거 그룹이 임차인이기 때문에; <a href="#/quartz-4.x/multi-tenancy#per-tenant-concurrency-quotas">↗ Per-tenant concurrency quotas</a></li>
<li>클러스터의 노드가 트리거를 인수하면, 노드를 통해 10ants가 퍼집니다.</li>
<li>발생 당 키. 여전히 저장 된 키는 <code>ObjectAlreadyExistsException</code>로 거부되므로 회수 된 파견자는 대기 또는 실행 지연을 두 번 큐하지 않습니다.</li>
</ul>
<p>어떤 비용:</p>
<ul>
<li>실행 당 트리거 행, 그 끝을 실행 때까지.</li>
<li>파견자의 <code>Succeeded</code>은 파견되지 않는 것을 의미합니다. 각 10ant의 뛰는 그것의 자신의 역사 줄이 있습니다.</li>
<li>끝난 런의 트리거가 사라져서 다시 한 번 실행을 버리는 것이 었습니다. 작업 idempotent를 유지하십시오.</li>
<li><code>[DisallowConcurrentExecution]</code>은 영구적인 작업에 없습니다. 한 일이므로 속성은 한 번에 한 번 실행됩니다.</li>
<li>일시적으로 10일 이내에는 파용된 그룹에 있는 어떤 나중에 트리거를 위해, 파용된 실행 일시적으로 저장합니다. <a href="#/quartz-4.x/multi-tenancy#group-per-tenant">↗ 10 당 그룹</a></li>
</ul>
<h2 id="shared-database">공유 데이터베이스</h2>
<p>Quartz 테이블에는 <code>SCHED_NAME</code>이 첫 번째 기본 키 컬럼으로, 각 문장 필터가 있습니다. 다른 이름 공유 테이블과의 스케줄러는 서로의 행을 볼 수 없습니다. 이것은 스키마의 속성이므로 쿼리를 잊지 못할 수 있습니다.</p>
<p><code>AdoJobStoreOptions.TablePrefix</code> (기본 <code>QRTZ_</code>)는 스케줄러 당, 그래서 두 개의 열거는 하나의 데이터베이스에 별도의 테이블 세트가있을 수 있습니다 :</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UsePersistentStore(s =&gt;
{
    s.UseSqlServer(sharedConnectionString);
    s.ConfigureStore(o =&gt; o.TablePrefix = "ACME_QRTZ_");
}));</code></pre>
<ul>
<li>다른 스케줄러 이름은 열거를 격리하는 것이 충분합니다. 분리 된 테이블은 백업, 복원 또는 권한 결정입니다.</li>
<li>접두사는 DDL과 일치해야 합니다. 접두사로 DDL을 실행하십시오. 다른 사람에서 아무도 derives하지 마십시오.</li>
<li><strong>시작에 실패하지 않는 접두사 naming 테이블.</strong> <code>SchemaProvisioning.Validate</code>은 기본적으로 보고 각 누락되거나 잘못 접힌 테이블, 즉, 스키마 스크립트를 실행하는 것을 말해줍니다.</li>
<li><strong>잘못된 테이블을 덮는 접두사 경고를 기록합니다.</strong> Schema validation은 잡을 수 없습니다 : 테이블은 존재하지만 다른 스케줄러의 시작이므로 건강하고 그 데이터를 볼 수 없습니다. 각 스케줄러는 데이터베이스와 테이블 접두사를 기록하고 기존 스케줄러와 데이터베이스를 공유하는 것을 하나가 생성되었지만 접두사에 대한 불만은 <code>Warning</code> naming을 두 스케줄러 접두사 모두에 기록합니다. 모든 지원된 데이터베이스가 한 가지 케이스에 비례없는 식별자를 접기 때문에 접두사 비교를 ignoring 케이스: <code>qrtz_</code> 및 <code>QRTZ_</code>는 한 테이블 세트입니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 왜 하나 경고이고 1개의 데이터베이스에 있는 과실 분리되는 테이블 세트는 법적입니다; 위에 표본은 1개를 요구합니다. Quartz은 잘못 된 <code>QRTZ2_</code>에서 <code>ACME_QRTZ_</code>을 deliberate를 말할 수 없으며 합법적 인 배열의 오류는 침묵보다 악화됩니다. 접두사가 다를 수 없는 경우, <code>Quartz.Configuration.SharedDatabaseValidator</code> 범주에서 경고를 필터링합니다.</p>
<p>그것은 단지 1개의 콘테이너를 봅니다. 두 가지 프로세스, 또는 두 개의 컨테이너 하나에서, 데이터베이스를 공유하는 것은 서로 보이지 않는, as a 데이터베이스는 연결 문자열이나 <code>DbDataSource</code>을보고하지 않는 제공 업체를 통해 도달. 말할 수 없으면, 조용히 머물 수 있습니다.</p>
</blockquote>
<blockquote class="warn">
<p>두 스케줄러를 공유하는 것은 동일한 <code>SCHED_NAME</code>과 데이터베이스를 공유하고, 한 클러스터의 두 노드와 스키마를 정확히 파악합니다. Schema validation는 그것을 붙잡지 않으며, 그들은 각 다른 트리거를 훔칠 것입니다. 중복 이름 체크는 1개의 콘테이너 안에만 작동합니다; 과정을 통하여, 고유를 지키는 것은 당신까지 입니다.</p>
</blockquote>
<h2 id="per-tenant-services-inside-a-job">작업 내에서 Per-tenant 서비스</h2>
<p>작업은 10의 데이터베이스, 구성 및 기능 플래그가 필요합니다. 스케줄러는 DI 범위에서 작업을 구축하고 <code>ConfigureJobScope</code>은 작업 전에 해당 범위를 준비하고 의존성은 건설합니다.</p>
<pre data-lang="csharp"><code>public static class TenantContext
{
    private static readonly AsyncLocal&lt;string?&gt; current = new();

    public static string? Current
    {
        get =&gt; current.Value;
        internal set =&gt; current.Value = value;
    }
}</code></pre>
<pre data-lang="csharp"><code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt;
{
    TenantContext.Current = bundle.Trigger.Key.Group;
});</code></pre>
<ul>
<li>후크는 동기입니다. 비동기 후크가 기다리고있을 것이며 <code>ExecutionContext</code> 복원 된 후 <code>AsyncLocal&lt;T&gt;</code> 값을 설정합니다.</li>
<li>이 작업은 초기화 중에 아닌 실행 경로에 생성되므로, <code>Execute</code>에 이 값을 설정한다.</li>
<li>Callbacks는 대신 결합하고, 순서에 추가된 달리는.</li>
</ul>
<p><code>TriggerFiredBundle</code>은 <code>Trigger.Key.Group</code>, <code>JobDetail.Key.Group</code> 또는 <code>Trigger.JobDataMap</code>의 값이 있는 Trigger.Joy를 사용하여 Trigger.Core.Key.Group에서 의제한인 <code>IScheduler</code>를 갖습니다.</p>
<blockquote>
<p><strong>TIP</strong> 훅 실행이 있을 때에는 컨텍스트가 존재하지 않습니다. 작업 인스턴스가 발생하지 않은 경우도 있습니다. 시드 건설에 <code>AsyncLocal</code> 위를 사용하거나 <code>scope.ServiceProvider</code>에서 범위를 차지하고 이를 포용하는 경우 홀더가 테스트하기 쉽고 실행 상황에 따라 달라집니다. 사용 시, <code>IJobExecutionContextAccessor</code>를 사용 하 여, 아래에서 열렬한 코드를 읽으십시오.</p>
</blockquote>
<h3 id="which-scheduler-s-parts-a-job-is-built-from">어떤 스케줄러의 작업이 내장되어 있습니다</h3>
<p>등록된 작업은 생성기 매개 변수를 <strong>unkeyed</strong> 해결하고 스케줄러가 발포하는 것을 알 수 없습니다. 스케줄러 <code>acme</code> <code>IScheduler</code>, <code>ISchedulerFactory</code>, <code>IJobStore</code>, <code>IThreadPool</code> 또는 <code>IOptions&lt;QuartzSchedulerOptions&gt;</code>를 복용하는 작업은 기본 스케줄러의 또는 컨테이너에서 스케줄러를 지정하지 않고도 사용할 수 있습니다.</p>
<p>등록한 작업은 constructor의 스케줄러의 부품을 가져갈 수 없으며, 시작은 이렇게 말합니다. <code>AddJob&lt;T&gt;</code>, <code>AddJob(type, …)</code>, <code>ScheduleJob&lt;T&gt;</code> 및 <code>AddJobType&lt;T&gt;</code>는 스케줄러에 대한 작업 유형을 기록하고, 스케줄러의 옵션이 컨테이너를 구축 할 수 있는 유형의 공공 생성자를 확인하는 검증. delegate 작업의 핸들러 매개 변수는 다음과 같은 방법을 확인: <a href="#/quartz-4.x/tutorial/delegate-jobs">↗ 대리자 작업</a></p>
<pre data-lang="text"><code>Job type ArchiveJob is registered on scheduler 'acme', and its constructor takes ISchedulerFactory
schedulerFactory — a part that belongs to one scheduler. A registered job type is built by the
container, which resolves constructor parameters without a scheduler's service key: what the job is
handed is the unkeyed registration — the default scheduler's — whichever scheduler the job belongs to,
and in a container holding only named schedulers there is no unkeyed registration to hand it. Read the
scheduler running the job from IJobExecutionContext.Scheduler, take IJobExecutionContextAccessor for
the firing it is part of, or register the job with AddJobType&lt;ArchiveJob&gt;(provider =&gt; ...) and resolve
the part by key inside that factory.</code></pre>
<ul>
<li>모든 공공 건설자는 검사되지 않습니다, 오늘 선택된 것: 컨테이너는 모든 해결 할 수 있는 매개 변수를 선택, 그래서 관련 등록은 선택 변경할 수 있습니다.</li>
<li><code>TimeProvider</code>은 허용됩니다 : 시계가 컨테이너의 상속을 받으며 시계를 주사하는 스케줄러는 Quartz가 당신을 요청하는 것입니다.</li>
<li><strong>작업 유형 컨테이너가 파악되지 않습니다.</strong> 작업 공장은 일정면 공급자를 통해 그것을 활성화합니다, 그래서 그것의 의존성 자신의 스케줄러의 부속에 해결합니다. <code>ScheduleJob(jobDetail, …)</code>과 XML 또는 JSON 일정에 의해 지명된 한 번에 실행될 작업이 다룹니다.</li>
</ul>
<p>세 가지 대안; 첫 번째는 거의 모든 경우를 다룹니다. <code>IJobExecutionContext.Scheduler</code>은 일정가 실행을 실행하지만, 작업이 내장되었습니다.</p>
<pre data-lang="csharp"><code>public sealed class RotateTenantKeysJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // The scheduler running this fire, whichever tenant it belongs to. An injected
        // ISchedulerFactory would have been the default scheduler's.
        IScheduler mine = context.Scheduler;

        await mine.PauseTriggerGroups(
            GroupMatcher&lt;TriggerKey&gt;.GroupEquals(context.Trigger.Key.Group),
            cancellationToken);
    }
}</code></pre>
<p>context가 넣지 않는 코드 — 범위 서비스, <code>Execute</code> 아래의 저장소 세 호출 — <a href="#/quartz-4.x/multi-tenancy#reading-the-firing-from-anywhere-in-it">IJobExecutionContextAccessor</a>에서 실행를 읽습니다.</p>
<p>스케줄러의 일부로 구성해야 하는 작업은 키로 부분을 해결하는 자체 공장으로 등록됩니다. 공장 등록은 검사되지 않습니다, 공장이 중요한 곳이기 때문에:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt;
{
    // A job the container builds may not take a scheduler's parts by constructor - startup
    // refuses one that does. The job that genuinely has to be given them is built here instead,
    // where the scheduler's key is known.
    q.AddJobType&lt;ArchiveJob&gt;(provider =&gt;
        new ArchiveJob(provider.GetRequiredKeyedService&lt;ISchedulerFactory&gt;("acme")));

    q.AddJob&lt;ArchiveJob&gt;(j =&gt; j.WithIdentity("archive"));
});</code></pre>
<h3 id="reading-the-firing-from-anywhere-in-it">어디에서나에서 읽는 것</h3>
<p><code>IJobExecutionContextAccessor</code>은 작업이 아니라는 코드가 부여됩니다. - 범위 서비스, 로깅 enricher, 저장소 - 실행는 다음과 같습니다.</p>
<pre data-lang="csharp"><code>public sealed class TenantConnectionFactory(
    IJobExecutionContextAccessor accessor,
    IReadOnlyDictionary&lt;string, string&gt; connectionStrings)
{
    public string ConnectionString =&gt;
        connectionStrings[accessor.Current?.Trigger.Key.Group
            ?? throw new InvalidOperationException("no job is running on this flow")];
}</code></pre>
<p><code>AddQuartz</code>는 싱글 톤으로 그것을 기록합니다. 그것은 Quartz이 열렬한 개념이 없기 때문에 전체 <code>IJobExecutionContext</code>를, 종단 모양 투상하지 않습니다.</p>
<ul>
<li>컨텍스트가 존재하는 경우 설정 (예를 들어 트리거 및 작업 리스너는 통보) 작업이 작업 공장으로 돌아올 때까지. 그렇지 않으면 <code>null</code> : 스케줄링 스레드에 <code>ScheduleJob</code>를 호출하는 코드에서 <code>ISchedulerListener</code>는 스케줄링 통화로 반응합니다.</li>
<li>또 다른 발포의. 그것은 <code>ExecutionContext</code>, 스레드가 아닌, 흐르는; 다른 작업 상속을 선택 풀 스레드.</li>
<li>생존 <code>await</code> 및 <code>Task.Run</code>; 실행로 끝납니다. <code>Execute</code> (detached <code>Task.Run</code>, un<code>await</code>ed continuation)가 <code>null</code>를 실행 종료하면 실행 종료됩니다. <code>ExecutionContext.SuppressFlow</code>는 모든 주변 값을 숨깁니다.</li>
<li>setter가 없으므로 완성 된 실행에 왼쪽이 될 수 없습니다. 테스트에서 인터페이스를 구성합니다.</li>
</ul>
<p><code>ConfigureJobScope</code>을 대체하지 않습니다. 컨텍스트는 작업이 건설되었지만 건설 시간에 필요한 것은 <code>DbContext</code>가 건설자에 10 개의 연결 문자열을 부여했습니다. 즉, Hook에서 얻을 수 있습니다.</p>
<p>테넌트가 소유한 컨테이너에서 작업을 가져오는 등 복잡한 경우 <code>IJobFactory</code>를 구현해 <code>UseJobFactory&lt;T&gt;()</code>로 등록하거나 <code>MicrosoftDependencyInjectionJobFactory</code>를 상속해 <code>protected virtual void ConfigureScope(...)</code>를 재정의하세요. <code>base</code>를 호출하지 않는 재정의는 델리게이트를 대체합니다.</p>
<p>Per-fire 옵션은 스냅 샷입니다. 10ants가 프로세스가 실행되는 동안 재구성 할 수 있다면, Hook이나 job 내부의 10ant의 구성을 읽습니다.</p>
<h2 id="adding-a-tenant-while-the-process-is-running">프로세스가 실행되는 동안 10ant를 추가</h2>
<p><code>AddQuartz(name, …)</code>는 <code>IServiceCollection</code>에 대한 등록을 한 번 닫히는 컨테이너가 내장되어 있습니다. <code>ISchedulerRuntime</code>는 컨테이너가 결코 본 적이 없는 이름을 가지며, 자체 컨테이너에 대한 스케줄러를 구축합니다. (그들은 스레드 풀, 작업 저장소, 연결 공급자, 플러그인 및 리스너), 같은 <code>ISchedulerRepository</code>와 다른 스케줄러에 바인딩하고, 그것을 시작합니다.</p>
<pre data-lang="csharp"><code>ISchedulerRuntime runtime = app.Services.GetRequiredService&lt;ISchedulerRuntime&gt;();

IScheduler tenant = await runtime.Add(tenantId, q =&gt;
{
    q.UsePersistentStore(s =&gt; s.UseSqlServer(connectionStrings[tenantId]));
    q.UseDefaultThreadPool(maxConcurrency: 5);
    q.AddJob&lt;NightlyReportJob&gt;(j =&gt; j.WithIdentity("nightly"));
    q.AddTrigger&lt;NightlyReportJob&gt;(t =&gt; t.WithCronSchedule("0 30 2 * * ?"));
});</code></pre>
<ul>
<li>콜백은 <code>AddQuartz(name, …)</code> 콜백과 동일한 순서에 적용된 <code>IQuartzBuilder</code>을 얻고 <code>ConfigureAllQuartzSchedulers</code>는 너무 적용됩니다.</li>
<li>저장소가 열렬한 것을 읽는 모든 것: <code>GetAllSchedulers</code>, <code>ISchedulerFactory.LookupScheduler</code>, HTTP API, 그리고 대쉬보드, 이는 <code>SchedulerOrigin.Runtime</code>로 나열합니다.</li>
</ul>
<p>오프 보드는 <code>Remove</code>입니다:</p>
<pre data-lang="csharp"><code>ISchedulerRuntime runtime = app.Services.GetRequiredService&lt;ISchedulerRuntime&gt;();

// Shuts the scheduler down, unbinds it from the repository and releases the container it was
// built in. Nothing is deleted from the store: the tenant's rows stay where they are.
bool removed = await runtime.Remove(tenantId, waitForJobsToComplete: true);</code></pre>
<p>그것은 스케줄러를 아래로 닫고, unbinds 그것과 그것의 콘테이너를 풀어 놓습니다. 이 런타임은 <code>false</code>을 던져 대신 반환하지 않았으므로 두 번 제거하거나 다른 것을 제거하지 못했습니다. 무슨 일이 일어났는지 보여줍니다.</p>
<blockquote class="warn">
<p>10개의 삭제를 제거하면 데이터의 아무도 <code>SCHED_NAME</code> 숙박에 따라 10개의 행을 삭제합니다. 왼쪽을 뚫지 않고 닫는 클러스터링 된 열선은 자체 <code>SCHEDULER_STATE</code> 행 (4.8); 1 개의 실행가 복구를 위해 유지. 10개의 데이터 삭제는 애플리케이션의 결정입니다. 같은 이름 아래에서 다시 열거 된 것은 뒤에 남아있는 모든 것을 선택합니다.</p>
</blockquote>
<h3 id="what-add-refuses"><code>Add</code>이 거부하는 것</h3>
<p>거부된 이름은 규칙과 무엇을 말하는 <code>SchedulerConfigException</code>을 던졌습니다. 콜러만 볼 수 있으며, 나머지는 반 내장된 스케줄러가 저장소 또는 목록에서 제외됩니다.</p>
<table>
<thead>
<tr>
<th>Refused</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartz(name, …)</code> 등록 이름</td>
<td>그 부품은 이미 그 이름 아래 등록되어 있습니다. <code>GetRequiredKeyedService&lt;ISchedulerFactory&gt;(name).GetScheduler()</code>로 빌드하십시오.</td>
</tr>
<tr>
<td>기본 스케줄러의 <code>InstanceName</code></td>
<td>동일, 서비스 키 없이 등록</td>
</tr>
<tr>
<td>이미 runtime에 추가 된 이름</td>
<td><code>Remove</code> 그것은 먼저; 스케줄러의 스레드 풀 및 작업 저장소는 그것을 대체 할 수 없습니다</td>
</tr>
<tr>
<td>이미 저장소에 바인딩 된 이름</td>
<td>스케줄러가 손으로, 또는 <code>AddQuartzHttpClient</code>에 의해, 등록과 같은 이름을 점유</td>
</tr>
<tr>
<td>호스트가 중지되면 이름</td>
<td>종료가 종료된 후 생성될 것입니다.</td>
</tr>
</tbody></table>
<h3 id="restarting-a-scheduler">스케줄러를 재시작합니다</h3>
<p><code>Restart</code>는 일정을 종료하고 새로운 것을 만들기 위해 요리법: 이 런타임 추가를 위해, 또는 <code>AddQuartz(name, …)</code> 등록 된 (법은 등록에 기록됩니다). 새로운 스케줄러는 새 인스턴스의 집합으로, 종료된 부품이 작동을 거부하기 때문에, 이름만 공유합니다.</p>
<pre data-lang="csharp"><code>ISchedulerRuntime runtime = app.Services.GetRequiredService&lt;ISchedulerRuntime&gt;();

try
{
    // The new scheduler's container is built first, so a recipe that no longer works leaves the
    // running one alone; then the old one is shut down waiting for its jobs; then the new one is
    // created and started, which is when its store is initialised and its recovery runs.
    IScheduler tenant = await runtime.Restart(tenantId, new SchedulerRestartOptions
    {
        DrainTimeout = TimeSpan.FromMinutes(2)
    });
}
catch (SchedulerRestartException e)
{
    // The old scheduler is down and the new one was never built, which is deliberate: its first
    // act would have been a recovery sweep over work that is still running. Nothing has to be
    // undone - ask again once the jobs have finished, and until then the tenant is listed with
    // no status.
    logger.LogWarning(
        e,
        "Tenant {Tenant} still has {Count} job(s) running; restarting again shortly",
        tenantId,
        e.JobsStillExecuting);
}</code></pre>
<ol>
<li><strong>Build.</strong> 더 이상 작동하지 않는 레시피 — 연결 문자열은 구성에서 사라지며 나중에 버전 거부를 설정하십시오. — <code>SchedulerConfigException</code>과 실패하고 실행 스케줄러를 혼자 나눕니다. 건물 연결이 열리고 스레드를 시작하지 않습니다.</li>
<li><strong>Drain.</strong> 이전 스케줄러가 작업에 대한 대기를 종료합니다. 시작시, 지속 가능한 스케줄러는 충돌 복구를위한 전체 <code>SCHED_NAME</code>을 청소합니다. 인수 및 차단 된 트리거는 대기, <code>COMPLETE</code> 트리거 및 모든 Fired-trigger row deleted - 인스턴스 ID 필터가없는, 그래서 실행 작업 옆에 시작하지 않아야합니다.</li>
<li>생성. 저장은 초기화되고, 스키마는 검사하고, 일 선언하고 적용된 트리거 및 회복 청소를 실행합니다.</li>
</ol>
<p><code>SchedulerRestartOptions.DrainTimeout</code>는 배수를 경계합니다: 기본적으로 30 초, 또는 <code>Timeout.InfiniteTimeSpan</code>는 작업이 완료되거나 취소 토큰 실행까지 기다리는. expiry에 <code>SchedulerRestartException</code>를 던졌습니다 : 이전 스케줄러가 종료되어 새로운 것을 결코 내장되지 않으며, 10는 <code>Status: null</code>로 열거됩니다. 아무것도 할 필요가 없습니다. 재시행은 완료되었습니다. 다음 시도는 포기 된 세대를 기다립니다. 이전 한 번 실행 한 경우 새로운 스케줄러를 시작합니다.</p>
<p>배수 완료를 만들기 위해 <a href="#/quartz-4.x/configuration/reference#scheduler">ShutdownJobInterruption</a> (잠금 해제를 중지하는 작업) 또는 <code>[JobTimeout]</code> <code>AddJobTimeout</code>를 사용합니다. 하나없이, 취소 토큰이 어떤 마감일을 능가하는 작업을 무시합니다.</p>
<blockquote class="warn">
<p>배수가 시작되는 일을 경고하는 것은 오래된 세대에서 실행하고 재시작 실패를 유지. 복구가 완료된 후 다시 재시작하고 새로운 세대의 복구는 복구에 표시된 모든 것을 재화합니다. 복구를 위해 재시작은 노드 실패입니다.</p>
</blockquote>
<p>재시작 변경 사항:</p>
<ul>
<li><strong>Clustering.</strong> 배수구는 실행하지 않고, 이전 세대는 <code>SCHEDULER_STATE</code> 행 (4.8)을 삭제하고 새로운 것을 씁니다 신선한 행을 쓰고 아무것도 회복합니다. <code>AUTO</code>, <code>UseClustering()</code>, <code>InstanceId</code>가 없는 생성된 ID로 새로운 ID를 갖습니다. 실행를 떠난 세대는 동료 또는 새로운 세대에 의해 회복되기 위해, 그것의 행을 유지.</li>
<li>선언된 내용은 레시피 <code>OverwriteExistingData</code> (<code>true</code> by default)에서 재 승인됩니다. 선언 된 트리거는 일시 중지를 유지하고, 그 일정이 변경되지 않는 한 실행 상태 : 시작을 유지하는 것을 참조하십시오. <code>Scheduling.ExistingTriggers = ExistingTriggerHandling.Keep</code> (4.11)를 설정하면 지정된 작업이 여전히 교체되는 동안 저장 트리거를 정확히 남겨두십시오. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">연산자가 변경되는 것을 계속</a>하십시오. <code>Scheduling.IgnoreDuplicates</code>는 저장 된 트리거를 혼자 너무 나타 났지만 저장 된 작업뿐만 아니라 변경 된 작업 세부 사항이 저장소에 도달하지 않습니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></li>
<li><code>RAMJobStore</code>은 레시피 선언 만 유지; 런타임에 예약 된 것은 손실됩니다.</li>
<li><code>AddQuartz</code> 외에 구성은 요리법이 아닙니다. <code>services.Configure&lt;QuartzSchedulerOptions&gt;("acme", …)</code>, 응용 컬렉션의 키 등록 또는 <code>AddQuartzHostedService("acme", …)</code>가 재생되지 않습니다. <code>AddQuartz("acme", …)</code> 콜백으로 이러한 라인을 이동합니다.</li>
</ul>
<table>
<thead>
<tr>
<th>Refused</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td>기본 스케줄러</td>
<td>그것의 부속은 콘테이너의 unkeyed 등록입니다, 그래서 아무 조리법도 없습니다. 그것을 재시작하기 위하여 <code>AddQuartz("name", …)</code>로 등록하십시오; <code>Standby()</code>/<code>Start()</code> 일시 중지하고 그것을 재개하십시오</td>
</tr>
<tr>
<td>예를 들어, 부분품을 공급하는 레시피</td>
<td><code>UseJobStore(IJobStore)</code>, <code>UseThreadPool(IThreadPool)</code>, <code>UseJobFactory(instance)</code> 및 <code>UseInstanceIdGenerator(instance)</code>는 부품을 폐쇄합니다. 유형 또는 공장 등록, 예를 들어 <code>UseJobStore&lt;T&gt;()</code> 또는 <code>UseJobStore(provider =&gt; new …)</code>. 모든 것이 내장되기 전에 주입</td>
</tr>
<tr>
<td>run Scheduler의 부분을 반환하는 공장</td>
<td>e.g. <code>UseJobStore(provider =&gt; sharedInstance)</code>, 차세대를 구축하여 검출. 공장은 세대 당 새로운 인스턴스를 반환해야 합니다. 거부 된 세대의 컨테이너는 반환된 공장으로 출시됩니다.</td>
</tr>
</tbody></table>
<ul>
<li>알 수없는 이름은 <code>SchedulerNotFoundException</code>을 던졌습니다.</li>
<li>스케줄러가 이미 종료된 알려진 이름(손으로, 호스트에 의해, 또는 실패한 배수로)가 다시 시작된다.</li>
<li><code>Remove</code> 오프 보드는 10개; <code>Restart</code>는 그것을 유지하고 그 인스턴스를 대체합니다.</li>
</ul>
<h3 id="runtime-tenants-and-the-application-s-container">런타임 임계인 및 응용 용기</h3>
<ul>
<li><code>IQuartzBuilder.Services</code>은 10의 소유 컬렉션입니다. 콜백은 10의 정수로 나뉩니다. <code>AddJobType</code>은 전화할 수 없습니다. 신리스너의 용기에 따라 작업이 구축되어, 종속이 되며, 그 세공법은 거절됩니다. 애플리케이션의 컨테이너에서 작업 유형을 등록하고 <code>AddJob&lt;T&gt;(…)</code>로 일정합니다.</li>
<li>데이터 소스 등록 된 애플리케이션은 도달 할 수 (4.9.2). <code>DataSourceServiceKey</code>, <code>UseRegisteredDataSource</code>, <code>DataSourceFactory</code>의 공급자 및 <code>ConnectionStringName</code> (또는 <code>quartz.dataSource.&lt;name&gt;.connectionStringName</code>)는 10 개의 자체 컬렉션을 먼저 살펴보고 애플리케이션의 컨테이너에서; 옵션 유형은 어느 것을 구성하는지 어느 것에서 온다. 애플리케이션의 데이터 소스는 애플리케이션의 유지: <code>Remove</code> 및 <code>Restart</code> 절대로 그것을 해.</li>
<li><code>[FromKeyedServices("acme")] IScheduler</code>은 런타임 테넌트에 도달할 수 없습니다. 컨테이너는 이름을 본 적이 없습니다. 스케줄러 <code>Add</code>를 반환, <code>ISchedulerFactory.LookupScheduler(name)</code> 또는 <code>ISchedulerRepository.Lookup(name)</code>를 사용하십시오.</li>
<li><code>services.AddHealthChecks().AddQuartz("acme")</code>과 함께 10의 상태 검사를 등록하십시오. 내장 된 용기는 새로운 검사가 없습니다. 그것은 열이 추가 될 때까지 건강 한 보고서, 다음 저장소를 통해 그것을 찾을 수 있습니다. <code>AddQuartzHostedService("acme", o =&gt; o.WaitForJobsToComplete = true)</code>는 호스트가 그 이름 아래에서 실행되는 것을 중지 할 때 적용 된 동일한 방법을 작동합니다. 즉, 컨테이너 처리보다는 우아한 폐쇄 창 안쪽에 실행 시간을 종료하는 것은 컨테이너 처리보다 오히려.</li>
</ul>
<h3 id="without-an-application-container">애플리케이션 컨테이너없이</h3>
<p><code>QuartzSchedulerBuilder</code>은 자체 컨테이너에서 일정을 한 번에 구축하고 <code>ISchedulerRepository.Bind</code>는 <code>GetAllSchedulers</code>, 대쉬보드 및 HTTP API에 가해집니다. 이것은 애플리케이션 컨테이너없이 프로세스입니다. <code>ISchedulerRuntime</code>는 그것에 내장되어 있습니다.</p>
<pre data-lang="csharp"><code>StandaloneSchedulerFactory tenantFactory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(o =&gt; o.InstanceName = tenantId)
        .UsePersistentStore(s =&gt; s.UseSqlServer(connectionStrings[tenantId])))
    .Build();

IScheduler tenant = await tenantFactory.GetScheduler();
await tenant.Start();

// Keep the factory: it owns the container, and it is the only handle that can shut the tenant
// down again.
tenantFactories[tenantId] = tenantFactory;
app.Services.GetRequiredService&lt;ISchedulerRepository&gt;().Bind(tenant);</code></pre>
<ul>
<li>10일런 존재로 공장 유지 (<code>tenantFactories</code>는 10일런 ID로 사전). <code>BuildScheduler()</code>는 프로세스만큼 오래 살아가는 스케줄러만 맞습니다.</li>
<li>당신은 스케줄러를 시작하고 공장을 분해하십시오; 호스팅 서비스는 아닙니다.</li>
<li>그 작업은 자체 컨테이너에서 해결, 당신이 애플리케이션의 다리 <code>IJobFactory</code>을 제공하지 않는 한.</li>
<li>시작에 등록 된 상태 검사는 그것을 커버하지 않습니다.</li>
</ul>
<p><code>ISchedulerRuntime.Add</code>은 지난 3을 취급하므로 애플리케이션 컨테이너가 있는 곳을 선호합니다.</p>
<p><code>Bind</code>은 중복된 이름이 아닌 중복된 이름이 아니라, 한 클러스터의 여러 노드에 프록시가 coexist가 될 수 있습니다. 두 개의 비 클러스터가 하나 이름을 가진 여전히 콜드, 모두는 인스턴스 ID <code>NON_CLUSTERED</code>; 각 10 종 <code>InstanceName</code>를 부여.</p>
<p>offboard에, 공장 (스케일러를 아래로 폐쇄하고 컨테이너를 분배)를 분해, 그래서 저장소는 한 번에 목록으로 유지:</p>
<pre data-lang="csharp"><code>StandaloneSchedulerFactory tenantFactory = tenantFactories[tenantId];
tenantFactories.Remove(tenantId);

// Disposal shuts the scheduler down without waiting for its jobs, so ask for the wait here.
IScheduler tenant = await tenantFactory.GetScheduler();
await tenant.Shutdown(waitForJobsToComplete: true);

await tenantFactory.DisposeAsync();
app.Services.GetRequiredService&lt;ISchedulerRepository&gt;().Remove(tenantId);</code></pre>
<blockquote class="warn">
<p>의 포기는 <code>StandaloneSchedulerFactory.DisposeAsync</code>가 <code>waitForJobsToComplete: false</code>로 종료된 작업을 실행하기 위해 기다리지 않습니다. 10의 작업이 짧은 작업입니다. <code>IScheduler.Shutdown()</code> 및 <code>QuartzHostedServiceOptions</code>과 동일한 기본. 기다리기 위해서는 <code>await scheduler.Shutdown(waitForJobsToComplete: true)</code>를 먼저 호출하십시오. 처리는 컨테이너 만 해제됩니다.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong> Unbinding은 <code>Remove</code>을 끄지 않고 10개의 보이지 않는 것을 막지 않습니다. 단지 처리는 그것을 멈추지 않습니다. 분해없이 제거하지 않고 <code>GetAllSchedulers</code>, 대쉬보드 및 HTTP API에서 임의의를 제거하고 프로세스의 수명을 중단하고 도달 할 수 있는 아무것도하지 않고 프로세스의 수명을 피하는 것을 유지합니다. 처리가 정지를 닫기 때문에, 위의 두 단계는 순서에서 안전합니다.</p>
</blockquote>
<p>그룹에 따라, 온보드는 <code>ScheduleJob</code> 통화이며, 이 적용되지 않습니다.</p>
<h2 id="limits">제한</h2>
<p>멀티-텐트 배포 요청 및 Quartz 제공되지 않습니다. Tenancy 패턴은 3.x 및 4.x 모두에 대한 동일한 목록을 다룹니다. <a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">↗ Quartz.NET이 당신에게 줄 수 없다는 것</a></p>
<ul>
<li><strong>클러스터 전체의 concurrency Ceiling은 잠금을 요합니다.</strong> 클러스터의 퀀타가 <code>TRIGGER_ACCESS</code>, 한정 그룹을 가지고 있는 노드의 모든 라운드를 통해 노드의 인수가 직렬화된 클러스터를 전개합니다. 설정은 잠금없이 천장을 제공합니다 - 클러스터의 망원경 할당량은 무엇을보고 약속하지 않습니다. <a href="#/quartz-4.x/multi-tenancy#per-tenant-concurrency-quotas">↗ Per-tenant concurrency quotas</a></li>
<li><strong>내장된 비율 제한 없음.</strong> 실행 제한 캡 concurrency, 처리되지 않습니다. "100 일"은 등록하는 작업 중 하나입니다, 노드 당 계산 : <a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">제한 비율</a>을 참조하십시오. 종종 "한 번에 가장 4에서"실제 요구 사항이며 Quartz은 그에 따라 수행 할 수 있습니다.</li>
<li><a href="#/quartz-4.x/packages/http-api#operator-roles">연산자 역할</a>은 촉각 당, 멸종 당 아닙니다. 4.8에서 <code>OperationAuthorizationPolicy</code>은 각 통화를 역할 -보기, 작동 또는 관리 - 양쪽 표면에, 그래서 "매우 일시 중지하지만 삭제"는 역할; 연산자 역할 참조. <code>RequireSchedulerRoles</code>는 콜러가 볼 때마다 역할에 부여합니다. "acme는 볼 수 있습니다, 지구는 행동 할 수 있습니다"는 스케줄러와 같은 <code>SchedulerResource</code>에서 작업을 읽는 자체의 핸들러입니다.</li>
<li><strong>스케줄러는 결코 시작되지 않습니다.</strong> <code>GetScheduler()</code>는 컨테이너가 일생을 소유하기 때문에 폐쇄 스레드 풀 및 작업 저장소를 수정하는 것보다 오히려 던져. <code>Standby()</code> / <code>Start()</code> 일시 중지 및 재시작; <a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler">ISchedulerRuntime.Restart</a>는 조리법에서 새로운 부품을 구축합니다.</li>
<li>10개당 스케줄러는 자체 유휴 타이머, 스레드 풀, 연결 풀 및 클러스터 체크인을 저장하는 영구적인 저장소을 사용하여 일정한 루프를 제공합니다. 모델 선택. <a href="#/quartz-4.x/multi-tenancy#choosing-a-model">↗ 모델을 선택</a></li>
</ul>
<h2 id="observability">관측 가능성</h2>
<p>Traces와 메트릭은 스케줄러 이름과 ID를 나타낸다. 따라서, 스케줄러 대쉬보드는 별도의 계측 없이 일정한 모델에서 작동하며 클러스터를 읽을 수 있다.</p>
<ul>
<li><code>quartz.scheduler.name</code>과 <code>quartz.scheduler.id</code>는 모든 스팬에 있습니다. 실행 스팬은 <code>quartz.job.group</code>, <code>quartz.job.name</code>, <code>quartz.trigger.group</code>, <code>quartz.trigger.name</code> 및 <code>quartz.fire.instance.id</code>을 추가합니다.</li>
<li><strong>Metrics.</strong> <code>quartz.scheduler.name</code> 및 <code>quartz.scheduler.id</code>는 모든 계측기의 모든 측정에 따라서, 각 계면 대시보드는 <code>group by</code>입니다. <code>quartz.job.execution.active</code> 및 <code>quartz.job.execution.duration</code> <code>quartz.trigger.group</code>, <code>quartz.trigger.name</code>, <code>quartz.job.group</code> 및 <code>quartz.job.name</code>을 추가합니다. 모든 도구와 속성은 <code>OpenTelemetry</code> 페이지에 있습니다. <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></li>
</ul>
<p>그룹에 따라 모델, <code>quartz.trigger.group</code> 및 <code>quartz.job.group</code>는 10 단자입니다. 대신 그룹에 의해 원사 ID를 그룹으로 사용하여 장식 된 문자열이 아닙니다.</p>
<blockquote class="warn">
<p>Cardinality <code>quartz.job.name</code> 및 <code>quartz.trigger.name</code>를 잃는 것은 작업 당이며 트리거 당입니다. 10개에 의해 곱한 미터 백엔드는 트리거 당 10개 당 시리즈를 얻을 수 있습니다. 그 이름을 떨어뜨리면 볼 수 없는 태그를 떨어뜨릴 수 있습니다.</p>
</blockquote>
<p>태그 이름은 공상 일정 — <code>ActivityTags.SchedulerName</code>, <code>ActivityTags.TriggerGroup</code> 및 나머지 — 전망과 필터.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>다중 스케줄러 - naming 및 keying 스케줄러 <a href="#/quartz-4.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a> - 전체적으로 각 노드 및 클러스터 전체 스레드 제한</li>
<li>쿼리 작업 및 트리거 — 그룹 필터링 목록 <a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">↗ 작업과 트리거 조회</a></li>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a> — 공유 데이터베이스가 당신에게주는 것</li>
<li><a href="#/quartz-4.x/packages/dashboard">Dashboard</a> - Schedulers 페이지, 읽기 전용 모드 및 UI 위의 정책</li>
<li><a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">HTTP API</a> - 다른 표면에 동일한 정책, 그리고 왜 403 전에 404 답변</li>
<li><a href="#/quartz-4.x/migration-guide">Migration Guide</a> - 왜 폐쇄 스케줄러가 수정되지 않고 대체되는지</li>
</ul>
`,
  en: `<p>Quartz has no <code>Tenant</code> concept and will not get one. Build tenancy from three separations: a scheduler,
a group, or a <code>SCHED_NAME</code> (with an optional table prefix). <a href="#/tenancy-patterns">Tenancy Patterns</a>
compares how other schedulers partition tenants, and which factors decide between the models.</p>
<h2 id="choosing-a-model">Choosing a model</h2>
<table>
<thead>
<tr>
<th></th>
<th>Scheduler per tenant</th>
<th>Group per tenant</th>
<th>Database or prefix per tenant</th>
<th><a href="#/quartz-4.x/multi-tenancy#one-job-over-every-tenant">One job over every tenant</a></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Isolation</strong></td>
<td>strongest: separate job store, thread pool, clock, listeners</td>
<td>logical only — one scheduler, one pool</td>
<td>strongest at rest; one process still runs them all</td>
<td>none beyond the job's loop: one run, one timeout</td>
</tr>
<tr>
<td><strong>Tenants known at</strong></td>
<td>startup or runtime</td>
<td>any time</td>
<td>startup</td>
<td>each fire</td>
</tr>
<tr>
<td><strong>Add a tenant at runtime</strong></td>
<td>yes — <a href="#/quartz-4.x/multi-tenancy#adding-a-tenant-while-the-process-is-running"><code>ISchedulerRuntime</code></a></td>
<td>yes</td>
<td>no</td>
<td>yes, with nothing to register: the next fire reads it</td>
</tr>
<tr>
<td><strong>Reconfigure a tenant at runtime</strong></td>
<td>yes — <a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler"><code>Restart</code></a> rebuilds it from its recipe</td>
<td>its jobs and triggers, any time</td>
<td>no</td>
<td>its data, any time; not its schedule, which every tenant shares</td>
</tr>
<tr>
<td><strong>Per-tenant concurrency limits</strong></td>
<td>yes, naturally</td>
<td>yes, via execution groups</td>
<td>yes</td>
<td>no; yes when <a href="#/quartz-4.x/multi-tenancy#dispatching-a-run-per-tenant">dispatching a run per tenant</a></td>
</tr>
<tr>
<td><strong>Per-tenant dashboard and API access</strong></td>
<td>yes — <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler"><code>SchedulerAuthorizationPolicy</code></a></td>
<td>no: Quartz authorizes a scheduler, not a group</td>
<td>yes, if each is its own scheduler</td>
<td>no</td>
</tr>
<tr>
<td><strong>Cost per tenant</strong></td>
<td>a scheduling loop, a connection pool, a thread pool</td>
<td>~nothing</td>
<td>a schema</td>
<td>nothing in Quartz; its share of one run</td>
</tr>
<tr>
<td><strong>Fits</strong></td>
<td>tens of tenants, strong isolation needs</td>
<td>hundreds or thousands of tenants</td>
<td>regulatory separation of data</td>
<td>identical work on one schedule, for tenants that come and go</td>
</tr>
</tbody></table>
<p>The models compose. A common SaaS shape: <em>one</em> scheduler with a group per tenant and one database, plus a
second scheduler for the few tenants that bought isolation. One job over every tenant composes with each: a
group-per-tenant deployment still runs its housekeeping as one job.</p>
<p><strong>Cost per tenant usually decides.</strong> A scheduler per tenant gives each one a scheduling loop, a thread
pool and, with a persistent store, a connection pool and a cluster check-in: fine for tens of tenants, not
for thousands. Whether tenants appear at runtime no longer decides it:
<a href="#/quartz-4.x/multi-tenancy#adding-a-tenant-while-the-process-is-running"><code>ISchedulerRuntime</code></a> adds one to a built container.</p>
<h2 id="scheduler-per-tenant">Scheduler per tenant</h2>
<p><code>AddQuartz(name, …)</code> registers a named scheduler. The name is its instance name, the key its components
are registered under, and the name of its options, so registrations and configuration always agree.</p>
<pre data-lang="csharp"><code>foreach (string tenant in tenants)
{
    builder.Services.AddQuartz(tenant, q =&gt;
    {
        q.UsePersistentStore(s =&gt;
        {
            s.UseSqlServer(connectionStrings[tenant]);
            s.UseClustering();
        });
        q.UseDefaultThreadPool(maxConcurrency: 5);
        q.AddJob&lt;NightlyReportJob&gt;(j =&gt; j.WithIdentity("nightly"));
        q.AddTrigger&lt;NightlyReportJob&gt;(t =&gt; t.WithCronSchedule("0 30 2 * * ?"));
    });
}

builder.Services.AddQuartzHostedService(o =&gt; o.WaitForJobsToComplete = true);</code></pre>
<p><code>UseClustering()</code> gives each tenant's scheduler a generated instance id on every replica, unless that
scheduler's options set <code>InstanceId</code>.</p>
<p>One <code>AddQuartzHostedService</code> starts them all. The named overload, <code>AddQuartzHostedService(tenant, o =&gt; …)</code>,
configures <em>that</em> scheduler's start options and still registers only one hosted service; two would each
start every scheduler in the container.</p>
<h3 id="starting-and-stopping-all-of-them">Starting and stopping all of them</h3>
<p>The hosted service builds every scheduler while the host starts, then starts them: immediately under
<code>AwaitApplicationStarted = false</code>, otherwise (the default) once <code>ApplicationStarted</code> fires.</p>
<ul>
<li><strong>A failed start stops the tenants already created.</strong> Schedulers built before the failure are already
bound to the repository, so the hosted service shuts them down before it rethrows.</li>
<li><strong>Shutdown is one deadline for all tenants.</strong> Schedulers shut down concurrently, so
<code>HostOptions.ShutdownTimeout</code> bounds the whole set. With <code>WaitForJobsToComplete = true</code> the host waits
for the slowest tenant's jobs, not the sum. Each scheduler has its own thread pool, job store and
scheduler thread, so nothing serializes them.</li>
</ul>
<h3 id="injecting-one">Injecting one</h3>
<p>A named scheduler is keyed by its name:</p>
<pre data-lang="csharp"><code>public sealed class TenantOpsService([FromKeyedServices("acme")] IScheduler scheduler);</code></pre>
<pre data-lang="csharp"><code>IScheduler scheduler = provider.GetRequiredKeyedService&lt;IScheduler&gt;(tenant);</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The unkeyed <code>IScheduler</code> is <strong>the default scheduler</strong>, registered by <code>AddQuartz(q =&gt; …)</code> with no name. A
container with only named schedulers has no unkeyed registration, and <code>GetRequiredService&lt;IScheduler&gt;()</code>
throws. Resolve by key, or also register a default scheduler.</p>
</blockquote>
<p>Giving a named scheduler and the default scheduler the same name fails at registration:
<code>AddQuartz(o =&gt; o.InstanceName = "acme")</code> beside <code>AddQuartz("acme", …)</code> throws with a message naming both
calls, not a duplicate-name <code>ArgumentException</code> during host start.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  A scheduler name is compared two different ways</p>
<ul>
<li><strong>Case-insensitive</strong>: the duplicate-name check and every <code>ISchedulerRepository</code> lookup. <code>AddQuartz("Acme", …)</code>
beside <code>AddQuartz("acme", …)</code> is refused as one name, and <code>repository.Lookup("acme")</code> finds <code>Acme</code>, as
does the HTTP API route <code>…/schedulers/acme/…</code>, which resolves through the repository.</li>
<li><strong>Ordinal</strong>: keyed resolution and named options. For a scheduler registered as <code>Acme</code>,
<code>GetRequiredKeyedService&lt;IScheduler&gt;("acme")</code> throws (service keys compare by equality, and string
equality is ordinal), and <code>Configure&lt;QuartzOptions&gt;("acme", …)</code> configures nothing.</li>
</ul>
<p>Spell the name once, in a constant, and use it everywhere.</p>
</blockquote>
<h3 id="listing-them">Listing them</h3>
<p><code>ISchedulerFactory.GetAllSchedulers()</code> lists only schedulers already <em>created</em>, and building every tenant
to find out what exists is the cost this model avoids. <code>ISchedulerRegistry</code> reads the registrations:</p>
<pre data-lang="csharp"><code>ISchedulerRegistry registry = provider.GetRequiredService&lt;ISchedulerRegistry&gt;();

foreach (SchedulerRegistration tenant in await registry.QuerySchedulers())
{
    Console.WriteLine($"{tenant.Name}: {tenant.Status?.ToString() ?? "registered, not created"}");
}</code></pre>
<ul>
<li><code>Status</code> is <code>null</code> when no scheduler exists under that name; asking does not build one.</li>
<li>A <em>shut-down</em> scheduler also reads <code>null</code>, not <code>Shutdown</code>: the repository drops it on the next read,
and it cannot be rebuilt in the same container.</li>
<li>A scheduler whose state cannot be read, such as an unreachable remote one from <code>AddQuartzHttpClient</code>,
is <code>SchedulerStatus.Unknown</code>; the listing neither drops it nor throws.</li>
</ul>
<p><code>Origin</code> says where the scheduler came from:</p>
<table>
<thead>
<tr>
<th><code>Origin</code></th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>Container</code></td>
<td>One <code>AddQuartz</code> registered. The default scheduler appears under its configured <code>InstanceName</code></td>
</tr>
<tr>
<td><code>Runtime</code></td>
<td>In the repository with no registration: a <code>QuartzSchedulerBuilder</code> scheduler bound by hand, or one <a href="#/quartz-4.x/multi-tenancy#adding-a-tenant-while-the-process-is-running">added while the process was running</a></td>
</tr>
<tr>
<td><code>Remote</code></td>
<td>An <code>HttpScheduler</code> from <code>AddQuartzHttpClient</code>. Runs in another process, keeps its history there, and has no live event stream here. <code>Target</code> is its <code>HttpClientOptions.Target</code>, or null</td>
</tr>
<tr>
<td><code>Window</code></td>
<td>A never-started scheduler over a <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">store the dashboard attached</a>; <code>Target</code> names the store</td>
</tr>
<tr>
<td><code>Agent</code></td>
<td>Reached through an agent that dialed in; <code>Target</code> is the agent's name, <code>LastSeenUtc</code> when it last spoke (4.5)</td>
</tr>
<tr>
<td><code>Cluster</code></td>
<td>Several targets fronting <a href="#/quartz-4.x/packages/dashboard#a-cluster-behind-several-targets">one cluster</a>; <code>Target</code> is <code>a+b+c</code>, <code>Members</code> the targets (4.5)</td>
</tr>
</tbody></table>
<p><code>Key</code> is <code>target/name</code>, or the bare name when there is no target; <code>SchedulerRef</code> parses it. Before 4.1, <code>Remote</code>
schedulers were reported as <code>Runtime</code>.</p>
<p>Under <code>AddQuartzHostedService()</code> every registration is built during host start, so registered-but-not-built
matters while the host is starting, when you resolve schedulers yourself, after a failed start, and for
an inventory.</p>
<p>The dashboard and the HTTP API read the same registry, so both list tenants nothing has built:</p>
<ul>
<li><code>GET {ApiPath}/schedulers</code> reports one with a <code>null</code> status and no instance id.</li>
<li>The dashboard's <strong>Schedulers</strong> page at <code>/quartz/schedulers</code> shows it as <strong>not created</strong>; for tenants
that exist it shows the job store, thread pool, start time, jobs executed and node count. The header's
scheduler picker lists it greyed out.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>  A tenant's own routes still resolve through the repository
Only the listing reads the registry. Routes addressed <em>at</em> a scheduler — <code>GET {ApiPath}/schedulers/acme</code>,
its jobs, its triggers — resolve through <code>ISchedulerRepository</code>, which holds built schedulers only, so
they answer <code>404</code> for a tenant nothing has created. Under <code>AddQuartzHostedService()</code> that window closes as
the host starts; for a lazily resolved scheduler or a failed start it stays open.</p>
</blockquote>
<h3 id="what-is-per-scheduler">What is per scheduler</h3>
<p>Almost everything. Each named scheduler has its own keyed job factory, signaler, thread pool, job store,
driver delegate, object serializer, instance-id generator, scheduler and factory, plus its own listeners,
plugins, calendars, jobs and triggers.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Listeners and plugins treat an unkeyed registration differently</p>
<ul>
<li><strong>An unkeyed <code>ISchedulerListener</code>, <code>IJobListener</code> or <code>ITriggerListener</code> reaches every scheduler.</strong> A
scheduler combines the unkeyed listener services with those keyed to it, so
<code>services.AddSingleton&lt;IJobListener, AuditListener&gt;()</code> is container-wide, not the default scheduler's.
Keyed registrations belong to the scheduler they name.</li>
<li><strong>An unkeyed <code>ISchedulerPlugin</code> reaches only the default scheduler.</strong> A named scheduler reads only the
plugins keyed to it, and <a href="#/quartz-4.x/multi-tenancy#plugins-named-by-properties">the properties probe</a> has no unkeyed fallback.</li>
</ul>
<p>A listener is told on every callback which scheduler is calling; a plugin is <em>bound</em> to one scheduler
when initialized. So schedulers cannot share a plugin instance; use
<a href="#/quartz-4.x/multi-tenancy#giving-every-scheduler-the-same-thing"><code>ConfigureAllQuartzSchedulers</code></a> to give each its own.</p>
</blockquote>
<p>Options are <strong>named options</strong> under the scheduler's name, and the container rewrites <code>IOptions&lt;T&gt;</code> for
the scheduler's own components so <code>.Value</code> is <em>that</em> scheduler's settings.</p>
<ul>
<li>Quartz's option types — <code>QuartzSchedulerOptions</code>, <code>ThreadPoolOptions</code>, <code>InMemoryJobStoreOptions</code>,
<code>AdoJobStoreOptions</code>, <code>ClusteringOptions</code> and <code>QuartzOptions</code> — are declared that way by the container.</li>
<li>Any other options type opts in by being declared with <code>ConfigureOptions&lt;TOptions&gt;()</code>.
<code>ConfigureJobScope(…)</code> is a <code>ConfigureOptions&lt;JobFactoryOptions&gt;</code> call, which makes <code>JobFactoryOptions</code>
per scheduler. <code>AddPlugin&lt;T, TOptions&gt;()</code> does the same for a plugin's options type.</li>
</ul>
<p>A clock is per scheduler when you set one:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UseTimeProvider(acmeClock));</code></pre>
<p>A scheduler with no clock inherits the container's, so an application-wide <code>TimeProvider</code> reaches every
scheduler.</p>
<h3 id="job-types">Job types</h3>
<p><code>AddJob&lt;T&gt;</code> registers the job type with the container, unkeyed and with <code>TryAdd</code>, so a missing dependency
is reported when the container is validated. With several schedulers, the first registration is what
every scheduler gets. <code>AddJobType</code> gives one scheduler its own:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt;
{
    q.AddJobType&lt;ReportJob, AcmeReportJob&gt;();            // a different implementation
    q.AddJobType&lt;AuditJob&gt;(ServiceLifetime.Singleton);   // a different lifetime
    q.AddJobType&lt;ExportJob&gt;(sp =&gt; new ExportJob(sp.GetRequiredKeyedService&lt;IExportSink&gt;("acme")));

    q.AddJob&lt;ReportJob&gt;(j =&gt; j.WithIdentity("report"));
});</code></pre>
<p>The job factory looks for the scheduler's registration first, then the container's. The default
scheduler has no service key and resolves in one lookup.</p>
<ul>
<li>The job factory is built around <strong>scoped</strong> lifetime: a scope per fire, the job resolved from it, the
scope disposed when the job returns. <code>ServiceLifetime.Singleton</code> means one instance serves every fire
of that job on that scheduler, so it must be thread-safe and must not capture scoped dependencies.</li>
<li>Past a handful of tenants, prefer one job type that reads its tenant from the firing and resolves what
it needs (by key, if you like) inside <code>Execute</code> over a job type per tenant.</li>
</ul>
<h3 id="plugins-named-by-properties">Plugins named by properties</h3>
<p>A <code>quartz.plugin.&lt;name&gt;.*</code> entry is read from the property bag of its own scheduler, so two tenants each
configuring a scheduling-data plugin get two instances with their own files:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", new NameValueCollection
{
    ["quartz.plugin.json.type"] = typeof(JsonSchedulingDataProcessorPlugin).AssemblyQualifiedName,
    ["quartz.plugin.json.fileNames"] = "acme-jobs.json",
});</code></pre>
<p>Before building the instance, Quartz asks the container whether the type is registered <strong>under this
scheduler's key</strong>:</p>
<ul>
<li>a named scheduler gets the registration made for it;</li>
<li>an unkeyed registration belongs to the default scheduler;</li>
<li>a scheduler with no registration gets a fresh instance built from its own properties.</li>
</ul>
<p>There is no fallback from a scheduler's key to the unkeyed registration: a plugin is told its scheduler
when initialized, so one instance given to two schedulers is overwritten by the second initialization. To
give a named scheduler a plugin you built, register it under that scheduler with
<code>q.AddPlugin&lt;T&gt;(provider =&gt; …)</code>, not unkeyed on <code>IServiceCollection</code>.</p>
<h3 id="giving-every-scheduler-the-same-thing">Giving every scheduler the same thing</h3>
<p><code>ConfigureAllQuartzSchedulers</code> applies one configuration callback to every scheduler in the container —
useful when tenants come from configuration and there is no loop of yours to put the lines in:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UsePersistentStore(s =&gt; s.UseSqlServer(acme)));
builder.Services.AddQuartzSchedulers(builder.Configuration.GetSection("Quartz"));

// Every scheduler above, and every scheduler registered after this line
builder.Services.ConfigureAllQuartzSchedulers(q =&gt;
{
    q.AddPlugin&lt;TenantAuditPlugin&gt;();
    q.AddJobListener&lt;AuditListener&gt;();
});</code></pre>
<ul>
<li><strong>Order does not matter.</strong> It runs after each scheduler's own callback, whether that scheduler was
registered before or after this call, so a package can use it without knowing when schedulers are
registered.</li>
<li><strong>Precedence:</strong> a part chosen here replaces a default, never a job store or thread pool a tenant chose;
options are last-wins, so a value set here overrides a tenant's, as <code>ConfigureAll&lt;TOptions&gt;</code> overrides a
named <code>Configure</code>.</li>
<li><strong>Each scheduler gets its own instance</strong> of what the callback adds, under its key: a plugin added to
three schedulers is three instances, each initialized with its scheduler's name.</li>
<li><strong>It reaches <code>AddQuartz()</code>, <code>AddQuartz(name, …)</code> and <code>AddQuartzSchedulers(…)</code></strong>, not remote schedulers
from <code>AddQuartzHttpClient</code>, which have no builder in this process. With no scheduler registered it
applies to nothing, without error.</li>
</ul>
<p><code>AddQuartzDashboard</code> uses it to give every scheduler the dashboard's plugins, without which a named
scheduler's live view and history pages stay empty. See also the
<a href="#/quartz-4.x/migration-guide#every-scheduler-in-the-container-can-be-configured-at-once">migration guide</a>.</p>
<h3 id="what-is-not">What is not</h3>
<p>Shared by every scheduler in the process:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>ITypeLoader</code></td>
<td><code>UseTypeLoader&lt;T&gt;()</code> <strong>replaces</strong> it for all schedulers, and the renames <code>UseTypeLoader(configure)</code> declares apply to all</td>
</tr>
<tr>
<td><code>ISchedulerRepository</code></td>
<td>one per container, so <code>GetAllSchedulers</code> and the dashboard see every scheduler</td>
</tr>
<tr>
<td><code>ISchedulerRegistry</code></td>
<td>one per container; it answers for every registration in it</td>
</tr>
<tr>
<td><code>IJobExecutionContextAccessor</code></td>
<td>one per container; the firing it reports belongs to the asynchronous flow, which is inside at most one firing</td>
</tr>
<tr>
<td><code>SystemTextJsonSerializerRegistry</code></td>
<td>one per container by default, since the HTTP API and client serialize triggers without knowing their scheduler. A named scheduler <em>can</em> have its own — see below</td>
</tr>
<tr>
<td><code>Meters</code></td>
<td>built from the container's <code>IMeterFactory</code></td>
</tr>
<tr>
<td><code>DataSourceOptions</code></td>
<td>named after the <strong>data source</strong>, not the scheduler, so several schedulers can share one</td>
</tr>
<tr>
<td><code>QuartzHttpApiOptions</code>, <code>QuartzDashboardOptions</code></td>
<td>one each per process. <em>Which</em> schedulers a caller reaches is per scheduler — see <a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler">Authorizing a tenant on its own scheduler</a> — but what they may do there is not</td>
</tr>
</tbody></table>
<p><strong>Logging</strong> is per container. Every scheduler's parts get the container's <code>ILoggerFactory</code>; a log line
names its tenant through the scope the scheduling loop opens, <code>quartz.scheduler.name</code> and
<code>quartz.scheduler.id</code> — the attribute names traces and metrics use. Filter or enrich on those.</p>
<p><strong><code>LogProvider</code></strong> is process-wide static state: <code>SetLogProvider(loggerFactory)</code> sets it for the whole
process. It does not decide whether a scheduler logs; it reaches the types no container builds — a
listener or trigger you constructed, the static helpers, the jobs in <code>Quartz.Jobs</code>.</p>
<p><strong>The serializer registry</strong> can be per scheduler. A named scheduler resolves its registry by key and
falls back to the container's, so <code>services.AddKeyedSingleton(schedulerName, registry)</code>, or the per-store
<code>UseSystemTextJsonSerializer(json =&gt; …)</code> callback, gives one tenant its own trigger and calendar
serializers. That changes what <em>that scheduler's job store</em> persists and reads. The HTTP API responses,
the dashboard and <code>Quartz.HttpClient</code> still read the container's registry, so register a custom type
they must render there too. See
<a href="#/quartz-4.x/packages/system-text-json#making-custom-serializers-visible-outside-the-job-store">System.Text.Json serialization</a>.</p>
<h3 id="health-checks-per-tenant">Health checks per tenant</h3>
<p><code>AddQuartzHealthChecks</code> on a <em>scheduler's</em> builder checks that scheduler, named
<code>quartz-scheduler-&lt;scheduler name&gt;</code> by default so several can coexist:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.AddQuartzHealthChecks(o =&gt; o.Tags.Add("tenant:acme")));</code></pre>
<p>From the health-checks builder, <code>services.AddHealthChecks().AddQuartz("acme")</code> checks one named
scheduler and <code>AddQuartz()</code> checks the default one.</p>
<h3 id="authorizing-a-tenant-on-its-own-scheduler">Authorizing a tenant on its own scheduler</h3>
<p><code>QuartzHttpApiOptions.SchedulerAuthorizationPolicy</code> and <code>QuartzDashboardOptions.SchedulerAuthorizationPolicy</code>
each name a policy evaluated once per request against the scheduler the request is for. Quartz supplies
the resource, a <code>SchedulerResource</code> carrying the scheduler's name; the application writes the handler.
This is ASP.NET Core's resource-based authorization, so there is no Quartz callback type and no claim
name Quartz picks for you:</p>
<pre data-lang="csharp"><code>// What "may act on this scheduler" means is the application's to decide, so the requirement itself
// says nothing and the handler says everything.
public sealed class SchedulerOwnerRequirement : IAuthorizationRequirement;

public sealed class SchedulerOwnerHandler : AuthorizationHandler&lt;SchedulerOwnerRequirement, SchedulerResource&gt;
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        SchedulerOwnerRequirement requirement,
        SchedulerResource resource)
    {
        string? tenant = context.User.FindFirst("tenant")?.Value;

        // Scheduler names are compared ignoring case everywhere else in Quartz, so compare them that
        // way here too - otherwise "Acme" and "acme" are the same scheduler and different tenants.
        if (string.Equals(tenant, resource.SchedulerName, StringComparison.OrdinalIgnoreCase))
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }
}</code></pre>
<p>Register the policy, the handler and the two options; one handler serves both surfaces:</p>
<pre data-lang="csharp"><code>builder.Services.AddAuthorizationBuilder()
    .AddPolicy("SchedulerOwner", policy =&gt; policy.AddRequirements(new SchedulerOwnerRequirement()));

builder.Services.AddSingleton&lt;IAuthorizationHandler, SchedulerOwnerHandler&gt;();

// One policy, one handler, both surfaces: the API answers 403 for a scheduler the caller fails
// for, and the dashboard offers them only the schedulers they pass for.
builder.Services.AddQuartzHttpApi(options =&gt; options.SchedulerAuthorizationPolicy = "SchedulerOwner");
builder.Services.AddQuartzDashboard(options =&gt; options.SchedulerAuthorizationPolicy = "SchedulerOwner");</code></pre>
<p><strong>On the HTTP API:</strong></p>
<ul>
<li>Every route with <code>{schedulerName}</code> is checked before the scheduler is looked up. A caller who fails gets
<code>403</code> with problem details and cannot tell "not yours" from "no such scheduler"; <code>404</code> only answers a
name the caller was allowed to ask about.</li>
<li><code>GET {ApiPath}/schedulers</code> names no scheduler, so it filters: a tenant sees only its own schedulers,
registrations included.</li>
<li>The check is authorization, not authentication: an anonymous caller gets whatever the policy says, a
<code>403</code> when it refuses. Keep <code>RequireAuthorization()</code> on the mapped group if anonymous callers should
get a <code>401</code> challenge first.</li>
</ul>
<p><strong>On the dashboard:</strong></p>
<ul>
<li>The scheduler picker and the Schedulers page offer only schedulers the visitor passes for.</li>
<li>A page opened on another scheduler renders a "not authorized" frame and reads nothing about it.</li>
<li>The live-events hub refuses to subscribe a connection to that scheduler's group.</li>
<li><code>AuthorizationPolicy</code> decides who reaches the dashboard at all, this policy which schedulers they see,
and <code>ReadOnly</code> what anyone may change.</li>
<li>The frame is the dashboard's own layout; read
<a href="#/quartz-4.x/packages/dashboard#one-scheduler-at-a-time">Standalone hosting is where this applies today</a> before
relying on it under a layout of your own.</li>
</ul>
<p><code>null</code> (the default) keeps the behaviour of earlier releases. Setting it in a container with no
authorization services fails at startup; a policy name no <code>IAuthorizationPolicyProvider</code> knows fails, as
elsewhere in ASP.NET Core, at the first request that uses it.</p>
<h2 id="group-per-tenant">Group per tenant</h2>
<p>One scheduler; the tenant is the group half of every key.</p>
<pre data-lang="csharp"><code>JobKey job = new("nightly-report", tenantId);
TriggerKey trigger = new("nightly", tenantId);</code></pre>
<p>Everything that takes a matcher is then tenant-scoped:</p>
<pre data-lang="csharp"><code>// everything this tenant has scheduled
PagedResult&lt;TriggerHeader&gt; theirs = await scheduler.QueryTriggers(new TriggerQuery
{
    Group = GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId),
    Take = 100,
    IncludeTotalCount = true,
});

// suspend a tenant
List&lt;string&gt; paused = await scheduler.PauseTriggerGroups(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId));

// is a tenant suspended?
PagedResult&lt;TriggerGroup&gt; group = await scheduler.QueryTriggerGroups(
    new TriggerGroupQuery { Name = NameMatcher.NameEquals(tenantId), Take = 1 });
bool suspended = group.Items is [{ Paused: true }];</code></pre>
<p>Pause state can be queried for trigger groups and job groups. The ADO store persists a paused job group in
<code>QRTZ_PAUSED_JOB_GRPS</code>, so <code>QueryJobGroups(new JobGroupQuery { Name = tenantId, Take = 1 })</code> works for a
tenant partitioned by job group. On either store, a paused trigger group or a paused job group starts a
later trigger in it paused.</p>
<p>Listeners take matchers too, so a per-tenant listener is one registration:</p>
<pre data-lang="csharp"><code>q.AddJobListener&lt;AuditListener&gt;(Matchers.Group&lt;JobKey&gt;(StringOperator.Equality, tenantId));</code></pre>
<h3 id="what-the-group-model-does-not-partition">What the group model does not partition</h3>
<p><strong>Quartz authorizes a scheduler, never a group.</strong> A policy is evaluated against a <code>SchedulerResource</code>
carrying a scheduler's name, so under this model every tenant's jobs, triggers and history are visible to
anyone who reaches the dashboard or the HTTP API. There is no group equivalent of
<a href="#/quartz-4.x/multi-tenancy#authorizing-a-tenant-on-its-own-scheduler"><code>SchedulerAuthorizationPolicy</code></a>, and a group matcher in a
query string is a filter a caller can change, not a boundary.</p>
<p>If tenants must not see each other there, give them schedulers, or put your own API in front of Quartz's
and never expose Quartz's. Scheduling, pausing, quotas and listeners are still isolated per group, and
most deployments never expose the dashboard to tenants.</p>
<h3 id="per-tenant-concurrency-quotas">Per-tenant concurrency quotas</h3>
<p>Execution groups cap how many threads a category of work may use. When the schedule has a tenant per
trigger group, the trigger group can stand in for the execution group, so a quota is one line per tenant
and no trigger changes:</p>
<pre data-lang="csharp"><code>q.UseExecutionLimits(limits =&gt; limits
    .UseTriggerGroupWhenUnset()
    .ForGroup("acme", 8, ExecutionLimitScope.Cluster)          // a big tenant
    .ForGroup("initech", 2, ExecutionLimitScope.Cluster)
    .ForOtherGroups(1, ExecutionLimitScope.Cluster));          // everyone else gets one thread each</code></pre>
<ul>
<li><strong><code>ExecutionLimitScope.Cluster</code></strong> makes the number a quota: what every node sharing the job store may
run <strong>between them</strong>, counted from the reservations the store holds in <code>QRTZ_FIRED_TRIGGERS</code>.</li>
<li><strong>Without a scope</strong>, each limit is per node: on three nodes, <code>ForGroup("acme", 8)</code> allows 24 concurrent
Acme jobs. Use node scope for "this machine can take eight" and cluster scope for "this tenant is
entitled to eight"; one set of limits can mix both.</li>
</ul>
<p><code>UseTriggerGroupWhenUnset()</code> changes only how a limit is looked up; the trigger still carries no execution
group and the store persists none.</p>
<ul>
<li>An explicit <code>ExecutionGroup</code> on a trigger always wins.</li>
<li><code>ForDefaultGroup</code> catches nothing, because nothing is ungrouped. Unlisted tenants fall under
<code>ForOtherGroups</code>.</li>
<li>Each unlisted group gets <strong>its own</strong> <code>ForOtherGroups</code> allowance: three unlisted tenants under
<code>ForOtherGroups(1)</code> run three jobs, one each.</li>
<li><code>Unlimited(group)</code> differs from leaving a group out: an unlisted group falls back to <code>ForOtherGroups</code>,
an unlimited one does not.</li>
</ul>
<p>With a tenant per execution group named <code>tenant:&lt;id&gt;</code>, one prefix key covers every tenant, in code or in
<code>appsettings.json</code> as <code>"ClusterExecutionLimit": { "tenant:*": 2 }</code>. A group name there keeps its case.
See <a href="#/quartz-4.x/tutorial/execution-groups#per-tenant-limits">Per-tenant limits</a>.</p>
<p><code>SetExecutionLimits</code> / <code>GetExecutionLimits</code> change limits at runtime, from the next acquisition cycle;
<code>null</code> clears them. The call is per node whatever the scope: set a cluster-scoped quota on every node, or
configure it.</p>
<p>A tenant can also be given nodes of its own: <code>q.ServeExecutionGroups("acme")</code> on those nodes and
<code>q.RefuseExecutionGroups("acme")</code> on the rest. The quota stays cluster-scoped, counted wherever the
tenant's triggers run. See <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">Routing</a>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  What a cluster-scoped quota does and does not promise</p>
<ul>
<li>The ceiling is <strong>exact, and costs the lock</strong>. A round that counts against a cluster-scoped quota takes
the <code>TRIGGER_ACCESS</code> lock, a round of one included, so the nodes read the ledger one at a time.
<code>LockFreeFiringRounds = false</code> restores 4.5, where a round of one took no lock and several nodes
acquiring at once could overshoot to at most <code>limit + (nodes − 1)</code>.</li>
<li>It <strong>fails closed</strong>: the quota ledger and the work queue are the same database, so a node that cannot
reach the store fires nothing. A database outage stops work; it does not remove the ceiling.</li>
<li>A group held at its ceiling longer than its triggers' misfire threshold (the store's, one minute by
default) sends its backlog to misfire handling. Give a tightly limited tenant's triggers a
<a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">threshold of their own</a>, or
<code>IgnoreMisfires</code>. See <a href="#/quartz-4.x/tutorial/execution-groups#clustering-considerations">Execution Groups</a>.</li>
</ul>
</blockquote>
<h2 id="one-job-over-every-tenant">One job over every tenant</h2>
<p>One job and one trigger per kind of work. The job reads the tenant list on every fire and runs the work for
each tenant, so nothing is registered per tenant.</p>
<pre data-lang="csharp"><code>[DisallowConcurrentExecution]
public sealed class NightlyFanOutJob(
    ITenantDirectory tenants,
    IServiceScopeFactory scopes,
    ILogger&lt;NightlyFanOutJob&gt; logger) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // Read on every fire: a tenant added since the last fire is in this one.
        IReadOnlyList&lt;string&gt; active = await tenants.GetActive(cancellationToken);
        List&lt;JobRunItem&gt; items = new(active.Count);

        foreach (string tenant in active)
        {
            // A timeout or a shutdown stops here, and the run is recorded as Cancelled.
            cancellationToken.ThrowIfCancellationRequested();

            try
            {
                await RunTenant(tenant, cancellationToken);
                items.Add(JobRunItem.Succeeded(tenant));
            }
            catch (Exception e) when (!cancellationToken.IsCancellationRequested)
            {
                // One tenant's failure neither stops the others nor makes a retry re-run them all.
                logger.LogError(e, "Nightly report failed for tenant {Tenant}", tenant);
                items.Add(JobRunItem.Failed(tenant, e.Message));
            }
        }

        // Failed when a tenant failed; the history row lists each tenant, and its summary starts
        // "1 of 20 items failed: acme."
        context.Result = JobRunReport.FromItems(items);
    }

    private async ValueTask RunTenant(string tenant, CancellationToken cancellationToken)
    {
        // Set inside this method, so it ends with it: the next tenant starts clean.
        TenantContext.Current = tenant;
        using IDisposable? logScope = logger.BeginScope("Tenant {Tenant}", tenant);

        // A scope per tenant: scoped services, such as a DbContext, are built for this tenant only.
        await using AsyncServiceScope scope = scopes.CreateAsyncScope();
        INightlyReport report = scope.ServiceProvider.GetRequiredService&lt;INightlyReport&gt;();
        await report.Run(tenant, cancellationToken);
    }
}</code></pre>
<ul>
<li><strong>One run covers every tenant.</strong> <code>[DisallowConcurrentExecution]</code> holds the next fire until every tenant is
done. A <a href="#/quartz-4.x/tutorial/job-execution-middleware#timing-a-job-out"><code>[JobTimeout]</code></a> or a shutdown cancels the
tenants not yet reached.</li>
<li><strong>Catch per tenant and report.</strong> A thrown exception fails the whole run, and a
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> re-runs every tenant. A
<a href="#/quartz-4.x/how-tos/job-outcomes#report-or-throw">reported <code>Failed</code></a> is not retried.</li>
<li><strong>Make the per-tenant work idempotent.</strong> A
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#asking-for-recovery">recovered</a> fire re-runs every tenant,
including those that had finished.</li>
<li><strong>Isolation is the loop's.</strong> <code>ConfigureJobScope</code> runs once per fire, not per tenant, so create a scope and
set the tenant per iteration, as above. <code>Parallel.ForEachAsync</code> with a <code>MaxDegreeOfParallelism</code> runs tenants
side by side; the run still takes one slot of the thread pool.</li>
<li><strong>Tenants are read per fire.</strong> Nothing to schedule, recover or clean up per tenant. A tenant added is in the
next fire. A tenant removed is not, though a run already in progress may still reach it.</li>
<li><strong>One node runs the fire.</strong> A cluster does not spread tenants over nodes. Execution groups, quotas, pausing
and authorization apply to the job, never to one tenant.</li>
<li><strong>The history and health judge the fire.</strong> There is one history row per fire. From 4.10 it lists each tenant
as an <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">item</a>, failed first, and its summary starts with the tally,
<code>1 of 20 items failed: acme.</code> <code>ConsecutiveFailures</code> and <code>RequireSuccessWithin</code> judge whole fires, so with
<code>FromItems</code> a fire with one failed tenant is a failure, and the job
<a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">needs attention</a>. To keep such a fire a success, report
<code>JobRunReport.Succeeded() with { Items = items }</code>: the failed tenant stays in the history and on the
History page's <em>With failed items</em> filter.</li>
<li><strong>Trace and log per tenant yourself.</strong> An <code>Activity</code> the job starts nests under the run's
<code>Quartz.Job.Execute</code> span; tag it with the tenant. A log scope per tenant, as above, names it on every line.</li>
</ul>
<h3 id="dispatching-a-run-per-tenant">Dispatching a run per tenant</h3>
<p>The job can fire a run per tenant instead (4.10). Each run's trigger is keyed by tenant and occurrence, with
the tenant as its group:</p>
<pre data-lang="csharp"><code>public sealed class NightlyDispatchJob(ITenantDirectory tenants) : IJob
{
    public static readonly JobKey TenantRun = new("nightly-report", "tenants");

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // The same on a retry and on a recovery of this fire, so a re-run dispatches the same keys.
        DateTimeOffset occurrence = context.GetOccurrence().OccurrenceUtc;
        IReadOnlyList&lt;string&gt; active = await tenants.GetActive(cancellationToken);
        int dispatched = 0;

        foreach (string tenant in active)
        {
            try
            {
                // The trigger group is the tenant, so the tenant's quota and pause apply to this run.
                await context.Scheduler.TriggerJob(TenantRun, new TriggerJobOptions
                {
                    TriggerKey = new TriggerKey($"nightly@{occurrence:O}", tenant),
                }, cancellationToken);
                dispatched++;
            }
            catch (ObjectAlreadyExistsException)
            {
                // This tenant's run for this occurrence is still stored: an earlier attempt dispatched it.
            }
        }

        context.Result = JobRunReport.Succeeded($"dispatched {dispatched} of {active.Count} tenants");
    }
}</code></pre>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;NightlyDispatchJob&gt;(j =&gt; j.WithIdentity("nightly-dispatch", "tenants"));
    q.AddTrigger&lt;NightlyDispatchJob&gt;(t =&gt; t.WithCronSchedule("0 30 2 * * ?"));

    // No trigger of its own: the dispatcher fires it once per tenant, so it is stored durable.
    q.AddJob&lt;TenantNightlyReportJob&gt;(j =&gt; j.WithIdentity(NightlyDispatchJob.TenantRun).StoreDurably());

    // The trigger group is the tenant, so this is a quota per tenant.
    q.UseExecutionLimits(limits =&gt; limits
        .UseTriggerGroupWhenUnset()
        .ForOtherGroups(2, ExecutionLimitScope.Cluster));
});</code></pre>
<p>Still nothing registered per tenant, and each tenant gets:</p>
<ul>
<li>its own history row, retries and timeout;</li>
<li>a <a href="#/quartz-4.x/multi-tenancy#per-tenant-concurrency-quotas">quota</a> through <code>UseTriggerGroupWhenUnset()</code>, since the trigger group is
the tenant;</li>
<li>whichever node of the cluster acquires its trigger, so tenants spread over the nodes;</li>
<li>a key per occurrence. A key still stored is refused with <code>ObjectAlreadyExistsException</code>, so a recovered
dispatcher does not queue a waiting or running tenant twice.</li>
</ul>
<p>What it costs:</p>
<ul>
<li>A trigger row per tenant per fire, until that run finishes.</li>
<li>The dispatcher's <code>Succeeded</code> means dispatched, not done. Each tenant's run has its own history row.</li>
<li>A finished run's trigger is gone, so dispatching its key again fires the tenant again. Keep the work
idempotent.</li>
<li>No <code>[DisallowConcurrentExecution]</code> on the per-tenant job. It is one job, so the attribute would run one
tenant at a time.</li>
<li>A paused tenant group stores its dispatched runs paused, as for any
<a href="#/quartz-4.x/multi-tenancy#group-per-tenant">later trigger in a paused group</a>.</li>
</ul>
<h2 id="shared-database">Shared database</h2>
<p>Every Quartz table has <code>SCHED_NAME</code> as the first primary-key column, and every statement filters on it.
Schedulers with different names share tables without seeing each other's rows; this is a property of the
schema, so no query can forget it.</p>
<p><code>AdoJobStoreOptions.TablePrefix</code> (default <code>QRTZ_</code>) is per scheduler, so two tenants can have separate
table <em>sets</em> in one database:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UsePersistentStore(s =&gt;
{
    s.UseSqlServer(sharedConnectionString);
    s.ConfigureStore(o =&gt; o.TablePrefix = "ACME_QRTZ_");
}));</code></pre>
<ul>
<li><strong>A different scheduler name is enough to isolate tenants.</strong> Separate tables are a backup, restore or
permissions decision.</li>
<li><strong>The prefix must match the DDL.</strong> Run the DDL with the prefix substituted; nothing derives one from
the other.</li>
<li><strong>A prefix naming tables that do not exist fails at startup.</strong> <code>SchemaProvisioning.Validate</code> is the
default and reports each missing or mis-prefixed table once, by name, telling you to run the schema
scripts.</li>
<li><strong>A prefix naming the <em>wrong</em> tables logs a warning.</strong> Schema validation cannot catch it: the tables
exist but are another scheduler's, so the scheduler starts, reports healthy and never sees its data.
Each scheduler created records its database and table prefix, and one that shares a database with an
existing scheduler but disagrees about the prefix logs a <code>Warning</code> naming both schedulers and both
prefixes. Prefixes compare <strong>ignoring case</strong>, because every supported database folds an unquoted
identifier to one case: <code>qrtz_</code> and <code>QRTZ_</code> are one table set.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>  Why that one is a warning and not an error
Separate table sets in one database are legal; the sample above asks for one. Quartz cannot tell a
deliberate <code>ACME_QRTZ_</code> from a mistyped <code>QRTZ2_</code>, and an error on a legitimate arrangement is worse than
silence. If the prefixes are meant to differ, filter the warning out on the
<code>Quartz.Configuration.SharedDatabaseValidator</code> category.</p>
<p>It only sees one container. Two processes, or two containers in one process, sharing a database are
invisible to each other, as is a database reached through a provider that reports neither a connection
string nor a <code>DbDataSource</code>. When it cannot tell, it stays quiet.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Two schedulers sharing a database with the <strong>same</strong> <code>SCHED_NAME</code> look exactly like two nodes of one
cluster to the schema. Schema validation does not catch it, and they will steal each other's triggers.
The duplicate-name check works only within one container; across processes, keeping names unique is up
to you.</p>
</blockquote>
<h2 id="per-tenant-services-inside-a-job">Per-tenant services inside a job</h2>
<p>A job needs <em>its</em> tenant's database, configuration and feature flags. The scheduler builds jobs from a DI
scope, and <code>ConfigureJobScope</code> prepares that scope before the job and its dependencies are constructed:</p>
<pre data-lang="csharp"><code>public static class TenantContext
{
    private static readonly AsyncLocal&lt;string?&gt; current = new();

    public static string? Current
    {
        get =&gt; current.Value;
        internal set =&gt; current.Value = value;
    }
}</code></pre>
<pre data-lang="csharp"><code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt;
{
    TenantContext.Current = bundle.Trigger.Key.Group;
});</code></pre>
<ul>
<li><strong>The hook is synchronous.</strong> An asynchronous hook would be awaited, and the <code>ExecutionContext</code> restored
afterwards would discard the <code>AsyncLocal&lt;T&gt;</code> values it set.</li>
<li><strong>The job is created on the execution path</strong>, not during initialization, so values set here flow into
<code>Execute</code>.</li>
<li>Callbacks combine rather than replace, and run in the order added.</li>
</ul>
<p>The <code>TriggerFiredBundle</code> carries the whole firing to derive the tenant from — <code>Trigger.Key.Group</code>,
<code>JobDetail.Key.Group</code>, or a value from <code>Trigger.JobDataMap</code> — plus the <code>IScheduler</code> that fired it, which
is the tenant under the scheduler-per-tenant model.</p>
<blockquote>
<p><strong>TIP</strong> 
The context does not exist when the hook runs: it takes the job instance, which has not been built. To
seed <em>construction</em>, use the <code>AsyncLocal</code> above, or resolve a scoped holder object from
<code>scope.ServiceProvider</code> and populate it; the holder is easier to test and does not depend on execution
context flow. For code that reads the tenant when it is <em>used</em>, use <code>IJobExecutionContextAccessor</code>,
below.</p>
</blockquote>
<h3 id="which-scheduler-s-parts-a-job-is-built-from">Which scheduler's parts a job is built from</h3>
<p>A <strong>registered</strong> job is built by the <em>container</em>, which resolves constructor parameters <strong>unkeyed</strong> and
does not know which scheduler is firing. A job on scheduler <code>acme</code> taking <code>IScheduler</code>,
<code>ISchedulerFactory</code>, <code>IJobStore</code>, <code>IThreadPool</code> or <code>IOptions&lt;QuartzSchedulerOptions&gt;</code> would get the
<em>default</em> scheduler's, or, in a container with only named schedulers, nothing.</p>
<p>So <strong>a registered job may not take a scheduler's parts by constructor, and startup says so.</strong> <code>AddJob&lt;T&gt;</code>,
<code>AddJob(type, …)</code>, <code>ScheduleJob&lt;T&gt;</code> and <code>AddJobType&lt;T&gt;</code> record the job type against their scheduler, and
validating that scheduler's options checks the public constructors of the type the container would build.
A <a href="#/quartz-4.x/tutorial/delegate-jobs">delegate job</a>'s handler parameters are checked the same way:</p>
<pre data-lang="text"><code>Job type ArchiveJob is registered on scheduler 'acme', and its constructor takes ISchedulerFactory
schedulerFactory — a part that belongs to one scheduler. A registered job type is built by the
container, which resolves constructor parameters without a scheduler's service key: what the job is
handed is the unkeyed registration — the default scheduler's — whichever scheduler the job belongs to,
and in a container holding only named schedulers there is no unkeyed registration to hand it. Read the
scheduler running the job from IJobExecutionContext.Scheduler, take IJobExecutionContextAccessor for
the firing it is part of, or register the job with AddJobType&lt;ArchiveJob&gt;(provider =&gt; ...) and resolve
the part by key inside that factory.</code></pre>
<ul>
<li><strong>Every public constructor is checked</strong>, not only the one chosen today: the container picks a
constructor whose parameters it can all resolve, so an unrelated registration can change the pick.</li>
<li><strong><code>TimeProvider</code> is allowed</strong>: a scheduler with no clock inherits the container's, and injecting a
clock is what Quartz asks you to do.</li>
<li><strong>A job type the container does not hold is not checked.</strong> The job factory activates it through the
scheduler-scoped provider, so its dependencies resolve to <em>its own</em> scheduler's parts. That covers a job
scheduled at runtime with <code>ScheduleJob(jobDetail, …)</code> and one named only by an XML or JSON schedule.</li>
</ul>
<p>Three alternatives; the first covers nearly every case. <strong><code>IJobExecutionContext.Scheduler</code> is the
scheduler running the fire</strong>, however the job was built:</p>
<pre data-lang="csharp"><code>public sealed class RotateTenantKeysJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // The scheduler running this fire, whichever tenant it belongs to. An injected
        // ISchedulerFactory would have been the default scheduler's.
        IScheduler mine = context.Scheduler;

        await mine.PauseTriggerGroups(
            GroupMatcher&lt;TriggerKey&gt;.GroupEquals(context.Trigger.Key.Group),
            cancellationToken);
    }
}</code></pre>
<p><strong>Code that is not handed the context</strong> — a scoped service, a repository three calls below <code>Execute</code> —
reads the firing from <a href="#/quartz-4.x/multi-tenancy#reading-the-firing-from-anywhere-in-it"><code>IJobExecutionContextAccessor</code></a>.</p>
<p><strong>A job that must be <em>constructed</em> with a scheduler's part</strong> is registered with its own factory, which
resolves the part by key. Factory registrations are not checked, since the factory is where the key
goes:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt;
{
    // A job the container builds may not take a scheduler's parts by constructor - startup
    // refuses one that does. The job that genuinely has to be given them is built here instead,
    // where the scheduler's key is known.
    q.AddJobType&lt;ArchiveJob&gt;(provider =&gt;
        new ArchiveJob(provider.GetRequiredKeyedService&lt;ISchedulerFactory&gt;("acme")));

    q.AddJob&lt;ArchiveJob&gt;(j =&gt; j.WithIdentity("archive"));
});</code></pre>
<h3 id="reading-the-firing-from-anywhere-in-it">Reading the firing from anywhere in it</h3>
<p><code>IJobExecutionContextAccessor</code> gives code that is not the job — a scoped service, a logging enricher, a
repository — the firing it is part of:</p>
<pre data-lang="csharp"><code>public sealed class TenantConnectionFactory(
    IJobExecutionContextAccessor accessor,
    IReadOnlyDictionary&lt;string, string&gt; connectionStrings)
{
    public string ConnectionString =&gt;
        connectionStrings[accessor.Current?.Trigger.Key.Group
            ?? throw new InvalidOperationException("no job is running on this flow")];
}</code></pre>
<p><code>AddQuartz</code> registers it as a singleton. It exposes the whole <code>IJobExecutionContext</code>, not a tenant-shaped
projection, since Quartz has no tenant concept.</p>
<ul>
<li><strong>Set from when the context exists</strong> (before trigger and job listeners are notified) <strong>until the job
is returned to the job factory.</strong> Otherwise <code>null</code>: on the scheduling thread, in code that calls
<code>ScheduleJob</code>, in an <code>ISchedulerListener</code> reacting to a scheduling call.</li>
<li><strong>Never another firing's.</strong> It flows with the <code>ExecutionContext</code>, not the thread; a pooled thread
picking up other work inherits nothing.</li>
<li><strong>Survives <code>await</code> and <code>Task.Run</code>; ends with the firing.</strong> Work left running past <code>Execute</code> (a detached
<code>Task.Run</code>, an unawaited continuation) reads <code>null</code> once the execution ends, when the job's DI scope is
disposed. <code>ExecutionContext.SuppressFlow</code> hides it, as it hides every ambient value.</li>
<li><strong>No setter</strong>, so it cannot be left pointing at a finished firing. Substitute the interface in tests.</li>
</ul>
<p>It does <strong>not</strong> replace <code>ConfigureJobScope</code>: the context does not exist while the job is constructed, so
anything needing the tenant <em>at construction time</em> — a <code>DbContext</code> given a tenant connection string in its
constructor — still gets it from the hook.</p>
<p>For more involved cases, such as resolving jobs from a tenant-owned container, implement <code>IJobFactory</code>
and register it with <code>UseJobFactory&lt;T&gt;()</code>, or derive from <code>MicrosoftDependencyInjectionJobFactory</code> and
override <code>protected virtual void ConfigureScope(...)</code>. An override that does not call <code>base</code> replaces the
delegate.</p>
<p>Per-fire options are a snapshot: if tenants can be reconfigured while the process runs, read the tenant's
configuration <em>inside</em> the hook or the job, not once at startup.</p>
<h2 id="adding-a-tenant-while-the-process-is-running">Adding a tenant while the process is running</h2>
<p><code>AddQuartz(name, …)</code> registers against <code>IServiceCollection</code>, which is closed once the container is built.
<code>ISchedulerRuntime</code> takes a name the container never saw, builds a scheduler for it in a container of its
own (its own thread pool, job store, connection provider, plugins and listeners), binds it into the same
<code>ISchedulerRepository</code> as every other scheduler, and starts it:</p>
<pre data-lang="csharp"><code>ISchedulerRuntime runtime = app.Services.GetRequiredService&lt;ISchedulerRuntime&gt;();

IScheduler tenant = await runtime.Add(tenantId, q =&gt;
{
    q.UsePersistentStore(s =&gt; s.UseSqlServer(connectionStrings[tenantId]));
    q.UseDefaultThreadPool(maxConcurrency: 5);
    q.AddJob&lt;NightlyReportJob&gt;(j =&gt; j.WithIdentity("nightly"));
    q.AddTrigger&lt;NightlyReportJob&gt;(t =&gt; t.WithCronSchedule("0 30 2 * * ?"));
});</code></pre>
<ul>
<li>The callback gets the same <code>IQuartzBuilder</code> as an <code>AddQuartz(name, …)</code> callback, applied in the same
order, and <code>ConfigureAllQuartzSchedulers</code> applies to it too.</li>
<li>Everything that reads the repository sees the tenant: <code>GetAllSchedulers</code>,
<code>ISchedulerFactory.LookupScheduler</code>, the HTTP API, and the dashboard, which lists it as
<code>SchedulerOrigin.Runtime</code>.</li>
</ul>
<p>Offboarding is <code>Remove</code>:</p>
<pre data-lang="csharp"><code>ISchedulerRuntime runtime = app.Services.GetRequiredService&lt;ISchedulerRuntime&gt;();

// Shuts the scheduler down, unbinds it from the repository and releases the container it was
// built in. Nothing is deleted from the store: the tenant's rows stay where they are.
bool removed = await runtime.Remove(tenantId, waitForJobsToComplete: true);</code></pre>
<p>It shuts the scheduler down, unbinds it and releases its container. A name this runtime did not add
returns <code>false</code> instead of throwing, so removing twice, or removing a tenant something else shut down,
reports what happened.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Removing a tenant deletes none of its data
The tenant's rows under its <code>SCHED_NAME</code> stay. A clustered tenant that shuts down with no firing left deletes
its own <code>SCHEDULER_STATE</code> row (4.8); one that leaves a firing keeps it for recovery. Deleting a tenant's data
is the application's decision. A tenant added again under the same name picks up everything left behind.</p>
</blockquote>
<h3 id="what-add-refuses">What <code>Add</code> refuses</h3>
<p>A refused name throws a <code>SchedulerConfigException</code> saying which rule and what to do. Only the caller sees
it, and nothing is left behind — no half-built scheduler in the repository or the listing.</p>
<table>
<thead>
<tr>
<th>Refused</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td>a name <code>AddQuartz(name, …)</code> registered</td>
<td>its parts are already registered under that name; build it with <code>GetRequiredKeyedService&lt;ISchedulerFactory&gt;(name).GetScheduler()</code></td>
</tr>
<tr>
<td>the default scheduler's <code>InstanceName</code></td>
<td>the same, for the registration with no service key</td>
</tr>
<tr>
<td>a name already added at runtime</td>
<td><code>Remove</code> it first; a scheduler's thread pool and job store cannot be replaced underneath it</td>
</tr>
<tr>
<td>a name already bound in the repository</td>
<td>a scheduler bound by hand, or by <code>AddQuartzHttpClient</code>, occupies the name like a registration</td>
</tr>
<tr>
<td>any name, once the host is stopping</td>
<td>it would be created after the shutdown meant to stop it</td>
</tr>
</tbody></table>
<h3 id="restarting-a-scheduler">Restarting a scheduler</h3>
<p><code>Restart</code> shuts a scheduler down and builds a new one from its recipe: for a tenant this runtime added, or
one <code>AddQuartz(name, …)</code> registered (the recipe is recorded at registration). The new scheduler is a new
set of instances sharing only the name, since shut-down parts refuse work.</p>
<pre data-lang="csharp"><code>ISchedulerRuntime runtime = app.Services.GetRequiredService&lt;ISchedulerRuntime&gt;();

try
{
    // The new scheduler's container is built first, so a recipe that no longer works leaves the
    // running one alone; then the old one is shut down waiting for its jobs; then the new one is
    // created and started, which is when its store is initialised and its recovery runs.
    IScheduler tenant = await runtime.Restart(tenantId, new SchedulerRestartOptions
    {
        DrainTimeout = TimeSpan.FromMinutes(2)
    });
}
catch (SchedulerRestartException e)
{
    // The old scheduler is down and the new one was never built, which is deliberate: its first
    // act would have been a recovery sweep over work that is still running. Nothing has to be
    // undone - ask again once the jobs have finished, and until then the tenant is listed with
    // no status.
    logger.LogWarning(
        e,
        "Tenant {Tenant} still has {Count} job(s) running; restarting again shortly",
        tenantId,
        e.JobsStillExecuting);
}</code></pre>
<ol>
<li><strong>Build.</strong> A recipe that no longer works — a connection string gone from configuration, a setting a
later version rejects — fails with <code>SchedulerConfigException</code> and leaves the running scheduler alone.
Building opens no connection and starts no thread.</li>
<li><strong>Drain.</strong> The old scheduler shuts down waiting for its jobs, always. On start, a persistent scheduler
sweeps its whole <code>SCHED_NAME</code> for crash recovery — acquired and blocked triggers back to waiting,
<code>COMPLETE</code> triggers and every fired-trigger row deleted — with no instance-id filter, so it must not
start beside a running job.</li>
<li><strong>Create.</strong> The store is initialized, the schema checked, declared jobs and triggers applied, and the
recovery sweep run.</li>
</ol>
<p><code>SchedulerRestartOptions.DrainTimeout</code> bounds the drain: thirty seconds by default, or
<code>Timeout.InfiniteTimeSpan</code> to wait until the jobs finish or the cancellation token fires. On expiry it
throws <code>SchedulerRestartException</code>: the old scheduler is <strong>shut down</strong>, the new one <strong>never built</strong>, and
the tenant is listed with <code>Status: null</code>. Nothing needs undoing. Retry once the work has finished; the
next attempt waits for the abandoned generation, and starts the new scheduler if the old one was running.</p>
<p>To make a drain finish, use <a href="#/quartz-4.x/configuration/reference#scheduler"><code>ShutdownJobInterruption</code></a> (asks
running jobs to stop on shutdown) or <code>[JobTimeout]</code> with <code>AddJobTimeout</code>. Without either, a job that
ignores its cancellation token outlives any deadline.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  A job that outlives the drain is at-least-once
It keeps running on the old generation and the restart fails. Restart again after it finishes, and the
new generation's recovery re-fires anything marked for recovery, as after a crash: to recovery, a
restart is a node failure.</p>
</blockquote>
<p>What a restart changes:</p>
<ul>
<li><strong>Clustering.</strong> The drain leaves no firing, so the old generation deletes its <code>SCHEDULER_STATE</code> row
(4.8) and the new one writes a fresh row and recovers nothing. With a generated id (<code>AUTO</code>, or
<code>UseClustering()</code> with no <code>InstanceId</code>) that row is under a new id. A generation that left a firing keeps
its row, to be recovered by a peer or the new generation.</li>
<li><strong>Declared content is re-applied</strong> under the recipe's <code>OverwriteExistingData</code> (<code>true</code> by default). A
declared trigger keeps its pause, and its run state unless its schedule changed: see
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">What a start keeps</a>. Set
<code>Scheduling.ExistingTriggers = ExistingTriggerHandling.Keep</code> (4.11) to leave the stored trigger exactly as it
is while declared jobs are still replaced: see
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">Keeping what an operator changed</a>.
<code>Scheduling.IgnoreDuplicates</code> leaves stored triggers alone too, but passes over stored jobs as well, so a
changed job detail never reaches the store.</li>
<li><strong><code>RAMJobStore</code> keeps only what the recipe declares</strong>; anything scheduled at runtime is lost.</li>
<li><strong>Configuration beside <code>AddQuartz</code> is not in the recipe.</strong> A
<code>services.Configure&lt;QuartzSchedulerOptions&gt;("acme", …)</code>, a keyed registration on the application's
collection, or an <code>AddQuartzHostedService("acme", …)</code> is not replayed. Move such lines into the
<code>AddQuartz("acme", …)</code> callback.</li>
</ul>
<table>
<thead>
<tr>
<th>Refused</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td>the default scheduler</td>
<td>its parts are the container's unkeyed registrations, so there is no recipe. Register it with <code>AddQuartz("name", …)</code> to make it restartable; <code>Standby()</code>/<code>Start()</code> pause and resume it</td>
</tr>
<tr>
<td>a recipe that supplies a part as an instance</td>
<td><code>UseJobStore(IJobStore)</code>, <code>UseThreadPool(IThreadPool)</code>, <code>UseJobFactory(instance)</code> and <code>UseInstanceIdGenerator(instance)</code> would reuse the part being shut down. Register a type or factory, e.g. <code>UseJobStore&lt;T&gt;()</code> or <code>UseJobStore(provider =&gt; new …)</code>. Refused before anything is built</td>
</tr>
<tr>
<td>a factory that returns the running scheduler's part</td>
<td>e.g. <code>UseJobStore(provider =&gt; sharedInstance)</code>, detected by building the next generation. <strong>A factory must return a new instance per generation</strong>; a refused generation's container is released with what the factory returned</td>
</tr>
</tbody></table>
<ul>
<li>An unknown name throws <code>SchedulerNotFoundException</code>.</li>
<li>A known name whose scheduler is already shut down (by hand, by the host, or by a failed drain) is
started again.</li>
<li><code>Remove</code> offboards a tenant; <code>Restart</code> keeps it and replaces its instances.</li>
</ul>
<h3 id="runtime-tenants-and-the-application-s-container">Runtime tenants and the application's container</h3>
<ul>
<li><strong><code>IQuartzBuilder.Services</code> is the tenant's own collection</strong>; what the callback registers there goes
away with the tenant. It may not call <code>AddJobType</code>: jobs are built by the <em>application's</em> container,
where their dependencies are, so a recipe that tries is refused. Register the job type in the
application's container and schedule it with <code>AddJob&lt;T&gt;(…)</code>.</li>
<li><strong>A data source the application registered is reachable</strong> (4.9.2). <code>DataSourceServiceKey</code>,
<code>UseRegisteredDataSource</code>, a <code>DataSourceFactory</code>'s provider and <code>ConnectionStringName</code> (or
<code>quartz.dataSource.&lt;name&gt;.connectionStringName</code>) look in the tenant's own collection first, then in the
application's container; an options type comes from whichever one configured it. A data source from the
application's stays the application's: <code>Remove</code> and <code>Restart</code> never dispose it.</li>
<li><strong><code>[FromKeyedServices("acme")] IScheduler</code> cannot reach a runtime tenant</strong>; the container never saw the
name. Use the scheduler <code>Add</code> returned, <code>ISchedulerFactory.LookupScheduler(name)</code> or
<code>ISchedulerRepository.Lookup(name)</code>.</li>
<li><strong>Register a tenant's health check at build time</strong> with <code>services.AddHealthChecks().AddQuartz("acme")</code>;
a built container takes no new checks. It reports unhealthy until the tenant is added, then finds it
through the repository. <code>AddQuartzHostedService("acme", o =&gt; o.WaitForJobsToComplete = true)</code> works the
same way, applied when the host stops to whichever tenant runs under that name — which shuts a runtime
tenant down inside the graceful shutdown window rather than at container disposal, after it.</li>
</ul>
<h3 id="without-an-application-container">Without an application container</h3>
<p><code>QuartzSchedulerBuilder</code> builds a scheduler from its own container at any time, and
<code>ISchedulerRepository.Bind</code> makes it visible to <code>GetAllSchedulers</code>, the dashboard and the HTTP API. This
is for a process with no application container; <code>ISchedulerRuntime</code> is built on it.</p>
<pre data-lang="csharp"><code>StandaloneSchedulerFactory tenantFactory = QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(o =&gt; o.InstanceName = tenantId)
        .UsePersistentStore(s =&gt; s.UseSqlServer(connectionStrings[tenantId])))
    .Build();

IScheduler tenant = await tenantFactory.GetScheduler();
await tenant.Start();

// Keep the factory: it owns the container, and it is the only handle that can shut the tenant
// down again.
tenantFactories[tenantId] = tenantFactory;
app.Services.GetRequiredService&lt;ISchedulerRepository&gt;().Bind(tenant);</code></pre>
<ul>
<li>Keep the factory as long as the tenant exists (<code>tenantFactories</code> is a dictionary by tenant id).
<code>BuildScheduler()</code> discards it, which suits only a scheduler that lives as long as the process.</li>
<li><em>You</em> start the scheduler and dispose the factory; the hosted service does not.</li>
<li>Its jobs resolve from its own container, unless you give it an <code>IJobFactory</code> that bridges to the
application's.</li>
<li>Health checks registered at startup do not cover it.</li>
</ul>
<p><code>ISchedulerRuntime.Add</code> handles the last three, so prefer it wherever there is an application container.</p>
<p><code>Bind</code> refuses a duplicate <strong>(name, instance id)</strong> pair, not a duplicate name, so proxies to several
nodes of one cluster can coexist. Two non-clustered tenants with one name still collide, since both have
the instance id <code>NON_CLUSTERED</code>; give each tenant a distinct <code>InstanceName</code>.</p>
<p>To offboard, dispose the factory (which shuts the scheduler down and disposes its container) and unbind
it, so the repository stops listing it at once:</p>
<pre data-lang="csharp"><code>StandaloneSchedulerFactory tenantFactory = tenantFactories[tenantId];
tenantFactories.Remove(tenantId);

// Disposal shuts the scheduler down without waiting for its jobs, so ask for the wait here.
IScheduler tenant = await tenantFactory.GetScheduler();
await tenant.Shutdown(waitForJobsToComplete: true);

await tenantFactory.DisposeAsync();
app.Services.GetRequiredService&lt;ISchedulerRepository&gt;().Remove(tenantId);</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  Disposal does not wait for running jobs
<code>StandaloneSchedulerFactory.DisposeAsync</code> shuts down with <code>waitForJobsToComplete: false</code>, cutting a
tenant's jobs short — the same default as <code>IScheduler.Shutdown()</code> and <code>QuartzHostedServiceOptions</code>. To
wait, call <code>await scheduler.Shutdown(waitForJobsToComplete: true)</code> first, as above; the disposal then
only releases the container.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>  Unbinding is not offboarding
<code>Remove</code> makes a tenant invisible; only disposal stops it. Unbinding without disposing removes the tenant
from <code>GetAllSchedulers</code>, the dashboard and the HTTP API while it keeps firing for the rest of the
process's life, with nothing able to reach it. Because disposal shuts the scheduler down, the two steps
above are safe in either order.</p>
</blockquote>
<p>Under the group-per-tenant model, onboarding is a <code>ScheduleJob</code> call and none of this applies.</p>
<h2 id="limits">Limits</h2>
<p>What multi-tenant deployments ask for and Quartz does not provide. <a href="#/tenancy-patterns#what-quartz-net-does-not-give-you">Tenancy Patterns</a>
covers the same list for both 3.x and 4.x.</p>
<ul>
<li><strong>A cluster-wide concurrency ceiling costs the lock.</strong> Every round of a node with a cluster-scoped quota
takes <code>TRIGGER_ACCESS</code>, limited group or not, so that node's acquisitions are serialised cluster-wide. No
setting gives the ceiling without the lock — see
<a href="#/quartz-4.x/multi-tenancy#per-tenant-concurrency-quotas">What a cluster-scoped quota does and does not promise</a>.</li>
<li><strong>No built-in rate limiting.</strong> Execution limits cap <em>concurrency</em>, not throughput. "100 jobs an hour"
is a job middleware you register, counted per node: see
<a href="#/quartz-4.x/tutorial/execution-groups#rate-limiting">Rate limiting</a>. Often "at most four at once" is the real
requirement, and Quartz can enforce that.</li>
<li><strong>Operator roles are per caller, not per tenant.</strong> From 4.8 an <code>OperationAuthorizationPolicy</code> gives each
caller a role — view, operate or administer — on both surfaces, so "may pause but not delete" is a role;
see <a href="#/quartz-4.x/packages/http-api#operator-roles">Operator roles</a>. <code>RequireSchedulerRoles</code> grants a role on every
scheduler the caller sees. "acme may look, globex may act" is a handler of your own, which reads the
scheduler and the operation from the same <code>SchedulerResource</code>.</li>
<li><strong>A scheduler is never restarted in place.</strong> <code>GetScheduler()</code> throws rather than reviving a shut-down
thread pool and job store, because the container owns their lifetimes. <code>Standby()</code> / <code>Start()</code> pause
and resume; <a href="#/quartz-4.x/multi-tenancy#restarting-a-scheduler"><code>ISchedulerRuntime.Restart</code></a> builds new parts from the recipe.</li>
<li><strong>A scheduler per tenant costs</strong> a scheduling loop on its own idle timer, a thread pool, and with a
persistent store a connection pool and a cluster check-in — see <a href="#/quartz-4.x/multi-tenancy#choosing-a-model">Choosing a model</a>.</li>
</ul>
<h2 id="observability">Observability</h2>
<p>Traces and metrics carry the scheduler name <em>and</em> id, so per-tenant dashboards work under the
scheduler-per-tenant model with no extra instrumentation, and a clustered tenant can be read one node at a
time.</p>
<ul>
<li><strong>Traces.</strong> <code>quartz.scheduler.name</code> and <code>quartz.scheduler.id</code> are on every span. The execution span adds
<code>quartz.job.group</code>, <code>quartz.job.name</code>, <code>quartz.trigger.group</code>, <code>quartz.trigger.name</code> and
<code>quartz.fire.instance.id</code>.</li>
<li><strong>Metrics.</strong> <code>quartz.scheduler.name</code> and <code>quartz.scheduler.id</code> are on <strong>every</strong> measurement of every
instrument, so a per-tenant dashboard is a <code>group by</code>. <code>quartz.job.execution.active</code> and
<code>quartz.job.execution.duration</code> add <code>quartz.trigger.group</code>, <code>quartz.trigger.name</code>, <code>quartz.job.group</code>
and <code>quartz.job.name</code>. All instruments and their attributes are on the
<a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">OpenTelemetry page</a>.</li>
</ul>
<p>Under the group-per-tenant model, <code>quartz.trigger.group</code> and <code>quartz.job.group</code> <strong>are</strong> the tenant; group
by those instead. Use the raw tenant id as the group, not a decorated string.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Cardinality
<code>quartz.job.name</code> and <code>quartz.trigger.name</code> are per job and per trigger. Multiplied by tenants, a metrics
backend can get a series per tenant per trigger. Drop the name tags in a view unless you need them.</p>
</blockquote>
<p>The tag names are public constants — <code>ActivityTags.SchedulerName</code>, <code>ActivityTags.TriggerGroup</code> and the
rest — for views and filters.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a> — naming and keying schedulers</li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">Execution Groups</a> — per-node and cluster-wide thread limits in full</li>
<li><a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">Querying Jobs and Triggers</a> — group-filtered listings</li>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a> — what a shared database gives you</li>
<li><a href="#/quartz-4.x/packages/dashboard">Dashboard</a> — the Schedulers page, read-only mode, and how the policy above gates the UI</li>
<li><a href="#/quartz-4.x/packages/http-api#authorizing-per-scheduler">HTTP API</a> — the same policy on the other surface, and why it answers 403 before 404</li>
<li><a href="#/quartz-4.x/migration-guide">Migration Guide</a> — including why a shut-down scheduler is replaced rather than revived</li>
</ul>
`
})
