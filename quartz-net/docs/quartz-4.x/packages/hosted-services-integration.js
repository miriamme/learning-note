// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/hosted-services-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz">Quartz</a>은 호스팅 서비스로 스케줄러를 실행하고, 애플리케이션을 시작으로 중지합니다. <a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">↗ hosted service</a></p>
<h2 id="installation">설치</h2>
<p>호스팅 서비스는 핵심 패키지에 있습니다. <code>worker</code> 및 <code>web</code> 템플릿은 이미 호스트를 참조합니다. 일반 <code>console</code> 프로젝트는 추가해야 합니다.</p>
<pre data-lang="shell"><code>dotnet add package Quartz
dotnet add package Microsoft.Extensions.Hosting</code></pre>
<h2 id="using">사용</h2>
<p>호스트 애플리케이션 빌더 또는 <code>IServiceCollection</code>에서 <code>AddQuartzHostedService</code>을 호출합니다. 스케줄러, 작업 및 트리거 구성은 <a href="#/quartz-4.x/packages/microsoft-di-integration">Microsoft DI 통합</a>에 덮여 있습니다. 여러 스케줄러에서 여러 스케줄러를 여러 스케줄러에서 사용할 수 있습니다. <a href="#/quartz-4.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></p>
<ul>
<li>호스팅 서비스는 컨테이너의 모든 스케줄러를 시작합니다.</li>
<li>호스트가 시작될 때, <code>AddQuartz</code>과 <code>AddQuartzHostedService</code>가 주문 중 하나에 호출될 수 있도록 해결합니다.</li>
<li>옵션은 모든 스케줄러에 적용됩니다. <code>AddQuartzHostedService("SchedulerName", options =&gt; …)</code> 이름을 통해 하나씩 추가됩니다.</li>
</ul>
<blockquote class="warn">
<p>시작시 일정 등록이 없는 <code>AddQuartzHostedService()</code>를 경고합니다. <code>AddQuartz(...)</code>로 등록하십시오.</p>
</blockquote>
<p><strong>호스팅 서비스 구성을 활용한 예 프로그램</strong></p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

// see Quartz documentation about how to configure different configuration aspects
builder.AddQuartz(q =&gt;
{
    // your configuration here
});

// Quartz hosting
builder.AddQuartzHostedService(options =&gt;
{
    // when shutting down we want jobs to complete gracefully
    options.WaitForJobsToComplete = true;
});

await builder.Build().RunAsync();</code></pre>
<h2 id="options">옵션</h2>
<p><code>QuartzHostedServiceOptions</code>:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>WaitForJobsToComplete</code></td>
<td><code>false</code></td>
<td>Shutdown 대기를 수행 작업 완료합니다.</td>
</tr>
<tr>
<td><code>AwaitApplicationStarted</code></td>
<td><code>true</code></td>
<td>Scheduler는 Application 시작 후만 시작</td>
</tr>
<tr>
<td><code>StartDelay</code></td>
<td>아무도</td>
<td>시작 전에 추가 지연; <code>AwaitApplicationStarted</code>과 함께 시작 완료에서 계산</td>
</tr>
<tr>
<td><code>AutoStart</code></td>
<td><code>true</code></td>
<td><code>false</code>: 내장, 초기화 및 경계, 하지만 시작 하지; <a href="#/quartz-4.x/packages/hosted-services-integration#a-scheduler-the-application-starts-itself">아래</a> 참조</td>
</tr>
<tr>
<td><code>StartFailureBehavior</code></td>
<td><code>Ignore</code></td>
<td>호스트가 실패했을 때 시작된 후 시작되는 것은: <code>Ignore</code> 로그, <code>StopHost</code> 호스트를 중지; <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">아래</a> 참조 (4.11)</td>
</tr>
</tbody></table>
<p><code>AddQuartzHostedService</code>로 설정하십시오. Quartz은 구성 섹션이나 <code>quartz.*</code> 키가 없습니다.</p>
<p><code>WaitForJobsToComplete</code>이 없다면, 호스트가 여전히 실행중인 동안 중지합니다. 실행 작업도 중지하는 것은 스케줄러의 <code>ShutdownJobInterruption</code> 설정입니다.</p>
<p>Lifecycle의 주위에 코드를 실행하려면 (시작하기 전에 따뜻한 업, 중지 후 배수), <code>QuartzHostedService</code>에서 파생 및 하위 클래스를 등록하십시오. <code>StartingAsync</code>, <code>StartedAsync</code>, <code>StoppingAsync</code> 및 <code>StoppedAsync</code>는 가상입니다. <code>Schedulers</code>는 스케줄러가 실행됩니다.</p>
<pre data-lang="csharp"><code>builder.AddQuartzHostedService&lt;WarmUpBeforeSchedulingService&gt;(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p><code>builder.AddQuartz(...)</code>은 Quartz 구성 섹션을 읽는 <code>builder.Services.AddQuartz(...)</code>이므로 <code>appsettings.json</code> 설정은 콜백 전에 적용됩니다. 다른 이름과 섹션을 들어 <code>IServiceCollection</code> 하중을 사용하십시오.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(builder.Configuration.GetSection("Scheduling"), q =&gt; { });</code></pre>
<p>문자열 인수는 스케줄러 이름입니다. <code>builder.AddQuartz("reporting", …)</code>은 Scheduler <code>reporting</code>를 등록하고 <code>Quartz:Schedulers:reporting</code>을 읽을 때 섹션이 여러 가지 설명합니다. <code>builder.AddQuartzSchedulers()</code>는 하위 섹션의 어린이당 하나씩 등록합니다.</p>
<h2 id="a-scheduler-the-application-starts-itself">스케줄러가 애플리케이션을 시작한다</h2>
<p><code>AutoStart = false</code>을 설정하면 스케줄러 자체를 시작해야 합니다. 메시지 버스가 연결된 후 자체 리더 선거 후, 모듈이 늦게 올 때.</p>
<pre data-lang="csharp"><code>builder.AddQuartz("reporting", q =&gt; { });

// Built, initialized and bound with the host, but left in Created for the application to start
builder.AddQuartzHostedService("reporting", options =&gt; options.AutoStart = false);</code></pre>
<ul>
<li>스케줄러는 호스트가 시작될 때 초기화되고 경계됩니다. <code>ISchedulerRegistry</code>, 대쉬보드 및 <code>GET /schedulers</code>는 그것을 볼 수 있습니다.</li>
<li><code>Created</code>에서 <code>scheduler.Start()</code> 호출 할 때까지 유지됩니다.</li>
<li><code>AutoStart</code>는 <code>AwaitApplicationStarted</code> 및 <code>StartDelay</code>를 덮고, 그 다음 적용되지 않습니다.</li>
<li>Shutdown은 변경되지 않습니다. 호스팅 서비스는 생성 된 모든 스케줄러를 종료하고 시작하거나하지 않습니다. 호스팅 서비스없이, 스케줄러는 컨테이너가 처분 될 때 애플리케이션을 종료하지 않습니다. 호스트의 폐쇄 창 후, 작업에 기다리지 않고.</li>
<li>스케줄러 당이다: 예를 들어 defers <code>reporting</code>을 넣고 다른 사람이 호스트로 시작한다.</li>
</ul>
<h2 id="when-a-scheduler-fails-to-start">스케줄러가 시작할 때</h2>
<p>실패한 시작이 호스트가 스케줄러가 시작될 때에 달려 있는지 여부:</p>
<table>
<thead>
<tr>
<th>스케줄러</th>
<th>시작</th>
<th>실패한 시작</th>
</tr>
</thead>
<tbody><tr>
<td><code>AwaitApplicationStarted = true</code> (기본값) 또는 <code>StartDelay</code>로</td>
<td>호스트가 시작된 후, 호스트는 기다릴 수 없습니다.</td>
<td>이벤트 <a href="#/quartz-4.x/log-events">4038</a>로 로그인, 스케줄러의 이름과 예외. 그런 다음 <code>StartFailureBehavior</code> 라고 말</td>
</tr>
<tr>
<td><code>AwaitApplicationStarted = false</code>, no <code>StartDelay</code></td>
<td>호스트의 시작, 등록 순서에</td>
<td>호스트의 시작을 실패: <code>StartAsync</code> 던지기. 시작되지 않고, 모든 생성 된 스케줄러가 종료됩니다. <code>StartFailureBehavior</code>는 적용되지 않습니다. <code>HostOptions.StartupTimeout</code>가 실행될 때 호스트의 시작 토큰에 의해 취소된 시작은 실패하지 않습니다. 호스트가 시작될 때, 스케줄러는 <code>Created</code>를 유지하고 <code>4038</code>로 기록되지 않습니다.</td>
</tr>
</tbody></table>
<p>스케줄러당 <code>StartFailureBehavior</code>:</p>
<table>
<thead>
<tr>
<th>값</th>
<th>이벤트 <code>4038</code> 후</th>
</tr>
</thead>
<tbody><tr>
<td><code>Ignore</code> (기본값)</td>
<td>이 애플리케이션은 스케줄러없이 실행합니다. 그것은 <code>Created</code>에 머물고, 아무것도 다시 시작</td>
</tr>
<tr>
<td><code>StopHost</code></td>
<td>이벤트 <code>4039</code> (문자), 그 <code>IHostApplicationLifetime.StopApplication()</code>. 호스트는 다른 중지에 중지, 모든 스케줄러를 종료. 그런 다음 호스팅 서비스 <code>StopAsync</code>는 시작 실패를 던지고 <code>RunAsync</code>는 던져지고 프로세스가 비 zero를 종료</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>builder.AddQuartz("billing", q =&gt; { });

// The application is of no use without this scheduler: a start that fails after the host
// has started stops the host, rather than leaving it running without the scheduler
builder.AddQuartzHostedService("billing", options =&gt; options.StartFailureBehavior = SchedulerStartFailureBehavior.StopHost);</code></pre>
<ul>
<li>호스트가 시작된 후 실패한 시작은 시작된 다른 스케줄러를 멈추지 않습니다.</li>
<li>호스트가 중지되기 때문에 취소된 시작은 실패하지 않으며 로그가 없습니다.</li>
<li>신리스너는 연기가 나 전에, 그 지연 또는 애플리케이션이 시작되지 않았기 전에, 기록되지 않습니다.</li>
<li><code>StopHost</code>에서 호스트의 중지는 .NET 10 호스트와 .NET 11 호스트와 동일하지 않습니다. <code>Main</code>가 무해한 경우, 프로세스가 비-제로 종료됩니다. 실패한 시작은 던졌다로 던진다; 지연 된 시작에서 여러, <code>AggregateException</code>에서 함께 던지고.</li>
<li>프로세스가 슈퍼비스에 달려있는 것을 다시 시작하십시오. 시스템 (<code>Restart=on-failure</code>) 및 컨테이너의 재시작 정책은 프로세스 종료 코드로 이동하고 다시 시작합니다. Windows 서비스는 아닙니다: 주인은 그것의 일생을 전에 재성장을 멈추고, <code>WindowsServiceLifetime</code>는 서비스가 멈추어지게, 출구 부호 0과 더불어, 그래서 서비스 관리 매니저는 청결한 정지를 보고 회복 활동을 달립니다. 다시 시작해야 할 Windows 서비스 실패 자체를보고.</li>
<li>BCL의 자신의 <code>BackgroundServiceExceptionBehavior.StopHost</code> 호스트에 의해 다릅니다: .NET 11 호스트는 그것의 정지에서 배경 서비스 예외를 재화, 그래서 <code>RunAsync</code> 던지기; .NET 10 호스트는하지 않습니다.</li>
<li>두 가지를 섞는 설정에서 인라인 스케줄러의 시작은 호스트의 시작 안쪽에 기다리고 있습니다. 호스트의 시작은 스케줄러의 시작에 대기, 저장 작업 포함, <code>HostOptions.StartupTimeout</code>에 대한 계산, 실패는 호스트의 시작 실패. 4.11 이전에는 비공개 작업에 ran이 잃어버린다. 실패가 잃어버린, 비공개 스케줄러가 결코 시작되지 않았다.</li>
<li><code>Ignore</code> 아래, 상태 검사는 스케줄러가 건강하지 못합니다. <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a></li>
<li><code>Ignore</code> 아래에서, 애플리케이션은 다시 일정을 시작할 수 있습니다 다시 한 번 원인은 고정: <code>scheduler.Start()</code> 어떤 실패 시작 후 첫 시작에서 실패, 그리고 완료하지 않는 실행 없음 (4.11). <a href="#/quartz-4.x/operations#a-start-that-fails">실패한 시작</a>을 참조하십시오. 4.11일 전에 취소 또는 취소된 시작은 계속되었습니다. 다른 실패 후, 다음 시작은 복구와 같은 저장소의 시작 작업을 건너 뛰었습니다.</li>
<li>4.11 이전에 실패가 잃었습니다. 호스팅 서비스는 아무것도 기록했으며 몇 명의 스케줄러가 시작되지 않았기 때문에. 실패 <code>StartDelay</code> 시작은 <code>SchedulerException</code>에 대해만 기록되었습니다. 이벤트 <code>1003</code>, 스케줄러의 이름을 제외한.</li>
<li><code>StartedAsync</code>, 후크, 어떤 방어 시작 전에 실행, 그래서 그것은 하나의 실패 여부를 말할 수 없습니다.</li>
</ul>
<h2 id="health-checks">상태 검사</h2>
<p>스케줄러 상태 검사는 코어 Quartz 패키지에 있으며 표준 <code>IHealthChecksBuilder</code>에 등록하므로 웹 스택이 사용할 수 없습니다.</p>
<table>
<thead>
<tr>
<th>상태</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td>건강한 설명.</td>
<td>실행을 설명하고 저장소에 도달 할 수 있습니다.</td>
</tr>
<tr>
<td><em>Degraded</em></td>
<td>대기 중 또는 <code>Created</code>에서 <code>AutoStart = false</code>로</td>
</tr>
<tr>
<td><em>Unhealthy</em></td>
<td>다른 것</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz();</code></pre>
<p><code>AddQuartz("reporting", q =&gt; q.AddQuartzHealthChecks())</code>은 이름의 반복 없이 지정된 스케줄러의 빌더에서 동일한 체크를 등록합니다.</p>
<p>체크는 각 스케줄러의 자신의 <code>QuartzHostedServiceOptions</code>을 읽습니다. <code>Created</code>의 스케줄러는 <code>AutoStart</code>를 사용하지 않는 것이 건강하지 않다는 것을 의미하며 호스팅 서비스없이 애플리케이션에는 아무것도 시작할 수 없습니다.</p>
<p>콜백에 등록을 사용자 정의, 예를 들면 별도의 가역 및 읽기 프로브에 대한 태그:</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz(options =&gt;
{
    options.Name = "quartz-scheduler";   // the default, or quartz-scheduler-&lt;name&gt; for a named scheduler
    options.Tags.AddRange(["ready", "live"]);
    options.FailureStatus = HealthStatus.Unhealthy;

    // What a scheduler in standby reports. Degraded by default; say Unhealthy where a standby
    // node must leave the rotation and there is no HTTP probe to remap the status code at.
    options.StandbyStatus = HealthStatus.Unhealthy;
});</code></pre>
<p><code>QuartzHealthCheckOptions</code>는 옵션 파이프라인을 통해 이동: 콜백, <code>services.Configure&lt;QuartzHealthCheckOptions&gt;(...)</code> 및 경계 구성 섹션은 해당, 어떤 순서.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td><code>quartz-scheduler</code>, 또는 <code>quartz-scheduler-&lt;name&gt;</code>를 호출하는 경우의 스케줄러</td>
</tr>
<tr>
<td><code>Tags</code></td>
<td>프로브로 필터링을 위한 태그</td>
</tr>
<tr>
<td><code>FailureStatus</code></td>
<td>확인이 실패할 때 등록 보고서</td>
</tr>
<tr>
<td><code>StandbyStatus</code></td>
<td>대기 보고서의 스케줄러; 기본 degraded</td>
</tr>
<tr>
<td><code>StaleFiringTolerance</code></td>
<td>Overdue-trigger detection; 기본값 (<code>null</code>); <a href="#/quartz-4.x/packages/hosted-services-integration#saying-that-a-scheduler-has-stopped-firing">아래</a> 참조</td>
</tr>
<tr>
<td><code>RequiredJobs</code></td>
<td>창 내에서 성공해야 하는 작업; 기본 빈; <a href="#/quartz-4.x/packages/hosted-services-integration#saying-that-a-job-has-stopped-succeeding">아래</a> 참조</td>
</tr>
</tbody></table>
<p>HTTP 200에 대한 답변을 얻고, 노동자 프로젝트는 다시 맵에 끝이 없습니다. standby 노드가 교체를 떠나야 하는 경우 <code>StandbyStatus = HealthStatus.Unhealthy</code>을 설정합니다. <code>Created</code>의 스케줄러는 <code>AutoStart</code>가 <code>false</code>가 여전히 저하된 것을 보여줍니다.</p>
<p>라는 스케줄러는 자체 검사를 가지고 있습니다. 상태 검사 빌더 또는 <code>AddQuartz</code> 내부에 등록하십시오.</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz("reporting", options =&gt; options.Tags.Add("ready"));

// or, where the scheduler is configured
builder.Services.AddQuartz("reporting", q =&gt; q.AddQuartzHealthChecks());</code></pre>
<p>그 이름 아래 옵션 구성:</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzHealthCheckOptions&gt;("reporting", options =&gt; options.Tags.Add("ready"));</code></pre>
<p>HTTP (<code>MapHealthChecks</code>)에 대한 보고서를 제공하고 상태 코드에 대한지도를 어떻게 ASP.NET 핵심 통합에 저장합니다. <a href="#/quartz-4.x/packages/aspnet-core-integration#health-checks">↗ 상태 검사</a></p>
<h3 id="saying-that-a-scheduler-has-stopped-firing">스케줄러가 멈춰 버린 것을 말함</h3>
<p>시험의 위 검사는, 진행하지 않습니다. 쐐기 스레드, 전체 스레드 풀 또는 해제 저장소 잠금을 가진 스케줄러는 여전히 <code>Running</code>, 답변 저장소 쿼리 및 클러스터에 체크를보고, 아무것도를 치열하면서. <code>StaleFiringTolerance</code>를 설정하여 이것을 감지하십시오.</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz(options =&gt;
{
    // Degraded once a trigger is three misfire thresholds overdue, unhealthy at six.
    // Off (null) by default: what counts as overdue is the application's to say.
    options.StaleFiringTolerance = 3;
});</code></pre>
<ul>
<li>체크는 <code>StaleFiringTolerance</code> 불 임계값보다 더 오버듀된 스케이드 트리거를 위해 보입니다: <code>AdoJobStoreOptions.MisfireThreshold</code> 또는 <code>InMemoryJobStoreOptions.MisfireThreshold</code>, 또는 노출된 사용자 정의 저장소에 대한 1 분.</li>
<li>그 정도의 과다: degraded. 두 번에 의해 과다: 불신.</li>
<li>보고서 데이터는 <code>overdueTrigger</code>, <code>overdueSince</code> 및 <code>overdueBy</code>를 나릅니다.</li>
<li><code>3</code>로 시작, <code>ClusterCheckinTolerance</code>로 시작. 트리거는 잘못되기 전에 1 개의 임계값이 늦어질 수 있으며, 그 후 1 개의 더 많은 스윕이 있습니다 (데이터베이스 저장소의 기본 간격은 불 임계값입니다). 따라서 값은 하나보다 더해야 합니다.</li>
<li>기본적으로: 유지 보수 창이 뒤로 이어지는 스케줄러는 건강합니다.</li>
<li>대기 시간의 스케줄러에 대한 평가는 아닙니다. 저장소이 정복하기 전에 반드시 다루어 옵니다.</li>
<li>모든 트리거와 스케줄러는 아무 것도  schedulable, 그래서 그것은 넣기로 계산하지 않습니다.</li>
<li>왼쪽 설정, 체크는 전에 무슨 일이 있었는지.</li>
</ul>
<h3 id="saying-that-a-job-has-stopped-succeeding">작업이 성공 중지 된 것을 말하고</h3>
<p><code>options.RequireSuccessWithin(new JobKey("nightly-report", "reports"), TimeSpan.FromHours(26))</code>은 일단 검사를 한 번에 완료하면 작업이 26 시간 동안 성공하지 않았거나 <code>HealthStatus.Unhealthy</code>를 통과하면 건강하지 않습니다. 4.10에서 작업은 창 자체를 선언 할 수 있으며, <code>RequireSuccessWithin</code>는 빌더에 실패하거나 <code>ERROR</code>의 트리거가 창 내부에 나타날 수 있습니다. 조사는 선언 된 창을 찾을 수있는 스캔을 기다릴 수 없습니다 : 처음이 혼자 구성 된 것을 판단 할 때까지 <code>live</code> 프로브가 수행되지 않습니다.</p>
<ul>
<li>실행 역사에서 각 직무의 실행 상태를 읽습니다. 어느 것을 유지해야 합니다. 호스트가 시작되지 않고 실패합니다.</li>
<li>일 당 한 창은 밤과 분간의 혼합을 맞습니다. 전체 스케줄러의 한 문턱이 아닙니다.</li>
<li>설정, 보고서의 데이터 및 구성 바인딩 : 상태 검사. <a href="#/quartz-4.x/how-tos/job-outcomes#the-health-check">↗ 상태 검사</a></li>
</ul>
<h2 id="shutdown-has-a-budget">Shutdown 예산을 가지고</h2>
<p>호스트의 <code>StopAsync</code> 토큰은 <code>HostOptions.ShutdownTimeout</code> (기본적인 30초) 후 실행로 실행 작업을 기다리는 것입니다.</p>
<ul>
<li>불이 켜지면, 스케줄러가 대기합니다. 그들은 여전히 작업 저장소, 플러그인 및 청취를 종료하고 리스너는 여전히 통보됩니다. 경고는 스케줄러를 명명합니다.</li>
<li>마감일은 작업 취소하지 않습니다. <code>QuartzSchedulerOptions.ShutdownJobInterruption</code> (기본: 절대) 종료 스케줄러가 중지하도록 요청 여부를 결정합니다. 요청 시 <code>IJobExecutionContext.CancellationToken</code>를 볼 수 있어야 하는 작업.</li>
<li><code>WaitForJobsToComplete = true</code>과 예산을 능가하는 작업으로, 호스트는 그 작업 실행 및 작업 저장소 업데이트가 완료되지 않았습니다. <code>HostOptions.ShutdownTimeout</code>를 업그레이드하면 신속한 중지가 더 많은 것을 기대합니다.</li>
<li>여러 스케줄러가 병렬로 잠겨서 한 예산을 공유합니다.</li>
<li>호스팅 서비스가 여전히 시작되는 동안 제공 한 중지는 예산 내에서 대기, 그리고 모든 스케줄러를 만들었을 때. 호스트의 시작을 실패하지 않고 시작 끝.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz">Quartz</a> runs schedulers as a
<a href="https://docs.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services">hosted service</a>, started and
stopped with the application.</p>
<h2 id="installation">Installation</h2>
<p>The hosted service is in the core package. The <code>worker</code> and <code>web</code> templates already reference the host; a plain
<code>console</code> project needs it added:</p>
<pre data-lang="shell"><code>dotnet add package Quartz
dotnet add package Microsoft.Extensions.Hosting</code></pre>
<h2 id="using">Using</h2>
<p>Call <code>AddQuartzHostedService</code> on the host application builder or on <code>IServiceCollection</code>. Configuring the
scheduler, jobs and triggers is covered in <a href="#/quartz-4.x/packages/microsoft-di-integration">Microsoft DI Integration</a>; several
schedulers in one application in <a href="#/quartz-4.x/packages/multiple-schedulers">Multiple Schedulers</a>.</p>
<ul>
<li>The hosted service starts every scheduler in the container.</li>
<li>It resolves them when the host starts, so <code>AddQuartz</code> and <code>AddQuartzHostedService</code> can be called in either
order.</li>
<li>Options apply to every scheduler. Override one by name with
<code>AddQuartzHostedService("SchedulerName", options =&gt; …)</code>.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>AddQuartzHostedService()</code> with no scheduler registered throws at startup. Register one with <code>AddQuartz(...)</code>.</p>
</blockquote>
<p><strong>Example program utilizing hosted services configuration</strong></p>
<pre data-lang="csharp"><code>HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

// see Quartz documentation about how to configure different configuration aspects
builder.AddQuartz(q =&gt;
{
    // your configuration here
});

// Quartz hosting
builder.AddQuartzHostedService(options =&gt;
{
    // when shutting down we want jobs to complete gracefully
    options.WaitForJobsToComplete = true;
});

await builder.Build().RunAsync();</code></pre>
<h2 id="options">Options</h2>
<p><code>QuartzHostedServiceOptions</code>:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>WaitForJobsToComplete</code></td>
<td><code>false</code></td>
<td>Shutdown waits for running jobs to finish</td>
</tr>
<tr>
<td><code>AwaitApplicationStarted</code></td>
<td><code>true</code></td>
<td>Scheduler starts only after application startup completes</td>
</tr>
<tr>
<td><code>StartDelay</code></td>
<td>none</td>
<td>Extra delay before start; counted from startup completion with <code>AwaitApplicationStarted</code></td>
</tr>
<tr>
<td><code>AutoStart</code></td>
<td><code>true</code></td>
<td><code>false</code>: built, initialized and bound, but not started; see <a href="#/quartz-4.x/packages/hosted-services-integration#a-scheduler-the-application-starts-itself">below</a></td>
</tr>
<tr>
<td><code>StartFailureBehavior</code></td>
<td><code>Ignore</code></td>
<td>What a start after the host has started does when it fails: <code>Ignore</code> logs it, <code>StopHost</code> also stops the host; see <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">below</a> (4.11)</td>
</tr>
</tbody></table>
<p>Set them with <code>AddQuartzHostedService</code>. Quartz binds no configuration section or <code>quartz.*</code> key to them.</p>
<p>Without <code>WaitForJobsToComplete</code>, the host stops while jobs are still running. Whether running jobs are also
asked to stop is the scheduler's <code>ShutdownJobInterruption</code> setting.</p>
<p>To run code around the lifecycle (a warm-up before start, a drain after stop), derive from
<code>QuartzHostedService</code> and register the subclass. <code>StartingAsync</code>, <code>StartedAsync</code>, <code>StoppingAsync</code> and
<code>StoppedAsync</code> are virtual; <code>Schedulers</code> lists the schedulers it runs.</p>
<pre data-lang="csharp"><code>builder.AddQuartzHostedService&lt;WarmUpBeforeSchedulingService&gt;(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p><code>builder.AddQuartz(...)</code> is <code>builder.Services.AddQuartz(...)</code> that also reads the <code>Quartz</code> configuration
section, so <code>appsettings.json</code> settings apply before your callback. For a section with another name, use the
<code>IServiceCollection</code> overload:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(builder.Configuration.GetSection("Scheduling"), q =&gt; { });</code></pre>
<p>A string argument is a scheduler name. <code>builder.AddQuartz("reporting", …)</code> registers scheduler <code>reporting</code> and
reads <code>Quartz:Schedulers:reporting</code> when the section describes several. <code>builder.AddQuartzSchedulers()</code>
registers one per child of that sub-section.</p>
<h2 id="a-scheduler-the-application-starts-itself">A scheduler the application starts itself</h2>
<p>Set <code>AutoStart = false</code> when the application must start the scheduler itself: after its own leader election,
after a message bus connects, or when a module comes up late.</p>
<pre data-lang="csharp"><code>builder.AddQuartz("reporting", q =&gt; { });

// Built, initialized and bound with the host, but left in Created for the application to start
builder.AddQuartzHostedService("reporting", options =&gt; options.AutoStart = false);</code></pre>
<ul>
<li>The scheduler is resolved, initialized and bound when the host starts. <code>ISchedulerRegistry</code>, the dashboard
and <code>GET /schedulers</code> see it.</li>
<li>It stays in <code>Created</code> until something calls <code>scheduler.Start()</code>.</li>
<li><code>AutoStart</code> overrides <code>AwaitApplicationStarted</code> and <code>StartDelay</code>, which then do not apply.</li>
<li>Shutdown is unchanged: the hosted service shuts down every scheduler it created, started or not. Without
the hosted service, a scheduler the application does not shut down itself is shut down when its container
is disposed: after the host's shutdown window, and without waiting for its jobs.</li>
<li>It is per scheduler: the example defers <code>reporting</code> and leaves the others to start with the host.</li>
</ul>
<h2 id="when-a-scheduler-fails-to-start">When a scheduler fails to start</h2>
<p>Whether a failed start fails the host depends on when the scheduler starts:</p>
<table>
<thead>
<tr>
<th>The scheduler</th>
<th>Starts</th>
<th>A failed start</th>
</tr>
</thead>
<tbody><tr>
<td><code>AwaitApplicationStarted = true</code> (the default), or with a <code>StartDelay</code></td>
<td>After the host has started; the host does not wait for it</td>
<td>Logged as event <a href="#/quartz-4.x/log-events"><code>4038</code></a>, with the scheduler's name and the exception. Then as <code>StartFailureBehavior</code> says</td>
</tr>
<tr>
<td><code>AwaitApplicationStarted = false</code>, no <code>StartDelay</code></td>
<td>Inside the host's start, in registration order</td>
<td>Fails the host's start: <code>StartAsync</code> throws. The schedulers after it are not started, and every created scheduler is shut down. <code>StartFailureBehavior</code> does not apply. A start cancelled by the host's start token, such as when <code>HostOptions.StartupTimeout</code> runs out, is not a failure: the host goes on to start, the scheduler stays <code>Created</code>, and nothing is logged as <code>4038</code></td>
</tr>
</tbody></table>
<p><code>StartFailureBehavior</code>, per scheduler:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>After event <code>4038</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Ignore</code> (default)</td>
<td>The application keeps running without the scheduler. It stays in <code>Created</code>, and nothing starts it again</td>
</tr>
<tr>
<td><code>StopHost</code></td>
<td>Event <code>4039</code> (<em>Critical</em>), then <code>IHostApplicationLifetime.StopApplication()</code>. The host stops as on any other stop, shutting every scheduler down. Then the hosted service's <code>StopAsync</code> throws the start failure, so <code>RunAsync</code> throws and the process exits non-zero</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>builder.AddQuartz("billing", q =&gt; { });

// The application is of no use without this scheduler: a start that fails after the host
// has started stops the host, rather than leaving it running without the scheduler
builder.AddQuartzHostedService("billing", options =&gt; options.StartFailureBehavior = SchedulerStartFailureBehavior.StopHost);</code></pre>
<ul>
<li>A start that fails after the host has started does not stop the other schedulers from starting.</li>
<li>A start cancelled because the host is stopping is not a failure, and is not logged.</li>
<li>A scheduler the application shut down itself, during its delay or before the application started, is not
started, and is not logged.</li>
<li>Under <code>StopHost</code>, the host's stop fails on the .NET 10 host and the .NET 11 host alike. Unless <code>Main</code>
catches it, the process exits non-zero. One failed start is thrown as it was thrown; several, from delayed
starts, are thrown together in an <code>AggregateException</code>.</li>
<li>What restarts the process depends on what supervises it. systemd (<code>Restart=on-failure</code>) and a container's
restart policy go by the process exit code, and restart it. A Windows service does not: the host stops its
lifetime before it rethrows, and <code>WindowsServiceLifetime</code> reports the service stopped, with exit code 0, so
the service control manager sees a clean stop and runs no recovery action. A Windows service that must be
restarted reports the failure itself.</li>
<li>The BCL's own <code>BackgroundServiceExceptionBehavior.StopHost</code> differs by host: the .NET 11 host rethrows the
background service's exception from its stop, so <code>RunAsync</code> throws; the .NET 10 host does not.</li>
<li>In a setup that mixes the two kinds, an inline scheduler's start is awaited inside the host's start. The
host's start waits on the scheduler's start, store work included, which counts against
<code>HostOptions.StartupTimeout</code>, and its failure fails the host's start. Before 4.11 it ran inside the
unobserved task: its failure was lost, and the deferred schedulers never started.</li>
<li>Under <code>Ignore</code>, the <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">health check</a> reports the scheduler <em>unhealthy</em>.</li>
<li>Under <code>Ignore</code>, the application can start the scheduler again once the cause is fixed: <code>scheduler.Start()</code>
after any failed start continues the first start from the step that failed, and runs none that completed
(4.11). See <a href="#/quartz-4.x/operations#a-start-that-fails">A start that fails</a>. Before 4.11 only a refused or a
cancelled start was continued; after any other failure, the next start skipped the store's start-up work,
such as recovery.</li>
<li>Before 4.11 such a failure was lost: the hosted service logged nothing, and with several schedulers the ones
after it were not started. A failed <code>StartDelay</code> start was logged only for a <code>SchedulerException</code>, as event
<code>1003</code>, without the scheduler's name.</li>
<li><code>StartedAsync</code>, the hook, runs before any deferred start, so it cannot tell whether one failed.</li>
</ul>
<h2 id="health-checks">Health checks</h2>
<p>The scheduler health check is in the core <code>Quartz</code> package and registers on the standard
<code>IHealthChecksBuilder</code>, so a worker with no web stack can use it.</p>
<table>
<thead>
<tr>
<th>Status</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><em>Healthy</em></td>
<td>Running and can reach its store</td>
</tr>
<tr>
<td><em>Degraded</em></td>
<td>In standby, or in <code>Created</code> with <code>AutoStart = false</code></td>
</tr>
<tr>
<td><em>Unhealthy</em></td>
<td>Anything else</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz();</code></pre>
<p><code>AddQuartz("reporting", q =&gt; q.AddQuartzHealthChecks())</code> registers the same check from a named scheduler's
builder, without repeating the name.</p>
<p>The check reads each scheduler's own <code>QuartzHostedServiceOptions</code>. A scheduler in <code>Created</code> that did not opt
out of <code>AutoStart</code> is <em>unhealthy</em>, including in an application with no hosted service, where nothing will
start it.</p>
<p>Customize the registration in the callback, for example with tags for separate liveness and readiness probes:</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz(options =&gt;
{
    options.Name = "quartz-scheduler";   // the default, or quartz-scheduler-&lt;name&gt; for a named scheduler
    options.Tags.AddRange(["ready", "live"]);
    options.FailureStatus = HealthStatus.Unhealthy;

    // What a scheduler in standby reports. Degraded by default; say Unhealthy where a standby
    // node must leave the rotation and there is no HTTP probe to remap the status code at.
    options.StandbyStatus = HealthStatus.Unhealthy;
});</code></pre>
<p><code>QuartzHealthCheckOptions</code> go through the options pipeline: the callback,
<code>services.Configure&lt;QuartzHealthCheckOptions&gt;(...)</code> and a bound configuration section are equivalent, in any
order.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code></td>
<td><code>quartz-scheduler</code>, or <code>quartz-scheduler-&lt;name&gt;</code> for a named scheduler</td>
</tr>
<tr>
<td><code>Tags</code></td>
<td>Tags for filtering into probes</td>
</tr>
<tr>
<td><code>FailureStatus</code></td>
<td>What the registration reports when the check fails</td>
</tr>
<tr>
<td><code>StandbyStatus</code></td>
<td>What a scheduler in standby reports; default <em>degraded</em></td>
</tr>
<tr>
<td><code>StaleFiringTolerance</code></td>
<td>Overdue-trigger detection; default off (<code>null</code>); see <a href="#/quartz-4.x/packages/hosted-services-integration#saying-that-a-scheduler-has-stopped-firing">below</a></td>
</tr>
<tr>
<td><code>RequiredJobs</code></td>
<td>Jobs that must have succeeded within a window; default empty; see <a href="#/quartz-4.x/packages/hosted-services-integration#saying-that-a-job-has-stopped-succeeding">below</a></td>
</tr>
</tbody></table>
<p><em>Degraded</em> answers HTTP 200, and a worker project has no endpoint to remap it. Set
<code>StandbyStatus = HealthStatus.Unhealthy</code> if standby nodes must leave the rotation. It covers standby only: a
scheduler in <code>Created</code> because <code>AutoStart</code> is <code>false</code> still reports <em>degraded</em>.</p>
<p>A named scheduler has its own check. Register it on the health checks builder or inside <code>AddQuartz</code>:</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz("reporting", options =&gt; options.Tags.Add("ready"));

// or, where the scheduler is configured
builder.Services.AddQuartz("reporting", q =&gt; q.AddQuartzHealthChecks());</code></pre>
<p>Configure its options under its name:</p>
<pre data-lang="csharp"><code>builder.Services.Configure&lt;QuartzHealthCheckOptions&gt;("reporting", options =&gt; options.Tags.Add("ready"));</code></pre>
<p>Serving the report over HTTP (<code>MapHealthChecks</code>) and how <em>degraded</em> maps to a status code are in
<a href="#/quartz-4.x/packages/aspnet-core-integration#health-checks">ASP.NET Core Integration</a>.</p>
<h3 id="saying-that-a-scheduler-has-stopped-firing">Saying that a scheduler has stopped firing</h3>
<p>The checks above test reachability, not progress. A scheduler with a wedged thread, a full thread pool or an
unreleased store lock still reports <code>Running</code>, answers store queries and checks in to its cluster, while firing
nothing. Set <code>StaleFiringTolerance</code> to detect this:</p>
<pre data-lang="csharp"><code>builder.Services.AddHealthChecks().AddQuartz(options =&gt;
{
    // Degraded once a trigger is three misfire thresholds overdue, unhealthy at six.
    // Off (null) by default: what counts as overdue is the application's to say.
    options.StaleFiringTolerance = 3;
});</code></pre>
<ul>
<li>The check looks for a schedulable trigger whose fire time is overdue by more than <code>StaleFiringTolerance</code>
misfire thresholds: <code>AdoJobStoreOptions.MisfireThreshold</code> or <code>InMemoryJobStoreOptions.MisfireThreshold</code>, or
one minute for a custom store that exposes neither.</li>
<li>Overdue by that much: <em>degraded</em>. Overdue by twice that: <em>unhealthy</em>.</li>
<li>The report data carries <code>overdueTrigger</code>, <code>overdueSince</code> and <code>overdueBy</code>.</li>
<li>Start with <code>3</code>, as for <code>ClusterCheckinTolerance</code>. A trigger can be one threshold late before it counts as
misfired, and one more sweep late before the misfire handler (whose default interval on the database store is
the misfire threshold) reaches it, so the value must be more than one.</li>
<li>Off by default: a scheduler working down a backlog after a maintenance window is behind but healthy.</li>
<li>Not evaluated for a scheduler in standby; that verdict comes before the store is queried.</li>
<li>A scheduler with all triggers paused has nothing schedulable, so it never counts as stalled.</li>
<li>Left unset, the check costs what it did before.</li>
</ul>
<h3 id="saying-that-a-job-has-stopped-succeeding">Saying that a job has stopped succeeding</h3>
<p><code>options.RequireSuccessWithin(new JobKey("nightly-report", "reports"), TimeSpan.FromHours(26))</code> makes the check
<em>degraded</em> once that job has not succeeded for 26 hours, or <em>unhealthy</em> if you pass <code>HealthStatus.Unhealthy</code>. From
4.10 a job can declare its window itself, <code>RequireSuccessWithin</code> on its builder, and a required job that is failing
or has a trigger in <code>ERROR</code> is <em>degraded</em> inside its window too. A probe never waits for the scan that finds declared
windows: until the first has finished it judges the configured ones alone, so a <code>live</code> probe is not held by it.</p>
<ul>
<li>It reads each job's run status from the execution history, which must keep one. Without it the host fails
at startup.</li>
<li>One window per job suits a mix of nightly and minutely jobs, where one threshold for the whole scheduler does
not.</li>
<li>Setup, the report's data and configuration binding: <a href="#/quartz-4.x/how-tos/job-outcomes#the-health-check">The health check</a>.</li>
</ul>
<h2 id="shutdown-has-a-budget">Shutdown has a budget</h2>
<p>The host's <code>StopAsync</code> token fires after <code>HostOptions.ShutdownTimeout</code> (default thirty seconds) and bounds the
wait for running jobs.</p>
<ul>
<li>When it fires, schedulers stop <em>waiting</em>. They still shut down job stores, plugins and listeners, and
listeners are still notified. A warning naming the scheduler is logged.</li>
<li>The deadline does not cancel jobs. <code>QuartzSchedulerOptions.ShutdownJobInterruption</code> (default: never) decides
whether a shutting-down scheduler asks them to stop; a job that must end on request watches
<code>IJobExecutionContext.CancellationToken</code>.</li>
<li>With <code>WaitForJobsToComplete = true</code> and jobs that outlive the budget, the host stops with those jobs running
and their job store updates unfinished. Raise <code>HostOptions.ShutdownTimeout</code> if that matters more than a prompt
stop.</li>
<li>Several schedulers shut down in parallel and share one budget.</li>
<li>A stop that comes while the hosted service is still starting cancels the start, waits for it within the
budget, and shuts down every scheduler it had created. The start ends without failing the host's start.</li>
</ul>
`
})
