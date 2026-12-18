// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/multi-tenancy", {
  ko: `<p>Quartz에는 <code>Tenant</code> 개념이 없습니다. 스케줄러, 그룹 또는 <code>SCHED_NAME</code>에서 하나를 빌드합니다. 이 페이지는 각각 3.x 기계의 커버와 각 isolates. 모델을 선택하려면, Tenancy 패턴을 먼저 읽으십시오. <a href="#/tenancy-patterns">↗ 테넌트 분리 패턴</a></p>
<h2 id="choosing-a-model">모델을 선택</h2>
<table>
<thead>
<tr>
<th></th>
<th>10 당 Scheduler</th>
<th>10 당 그룹</th>
<th>데이터베이스 또는 테두리 당 접두사</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Isolation</strong></td>
<td>가장 강한: 분리되는 일 저장소, 스레드 풀, 리스너, 플러그인, 달력</td>
<td>논리를 설명합니다 : 한 스케줄러, 한 풀.</td>
<td>의붓기; 한 프로세스는 여전히 그들을 모두 실행</td>
</tr>
<tr>
<td><strong>Tenants가 알려졌다.</strong></td>
<td>컨테이너 밖에서 시작, 또는 실행 시간</td>
<td>언제든지</td>
<td>- 연혁</td>
</tr>
<tr>
<td><strong>실행시에 10만 추가합니다.</strong></td>
<td>예를 설명하지만 평생을 소유합니다.</td>
<td>예</td>
<td>아무 것도</td>
</tr>
<tr>
<td><strong>Per-tenant concurrency limits</strong></td>
<td>자연스럽게 예</td>
<td>실행 그룹을 통해 예</td>
<td>예</td>
</tr>
<tr>
<td><strong>10 당 비용</strong></td>
<td>a scheduling 루프, 연결 풀, 스레드 풀</td>
<td>~nothing</td>
<td>스키마</td>
</tr>
<tr>
<td><strong>적합</strong></td>
<td>10 개의 열거, 강한 고립 요구 사항</td>
<td>수백 또는 수천 명의 참가자</td>
<td>데이터의 규제 분리</td>
</tr>
</tbody></table>
<p>모델은 결합합니다. 일반적인 SaaS 모양 : 10 및 1 데이터베이스 당 그룹과 하나의 스케줄러, 격리를 지불하는 몇 가지 열거를위한 두 번째 스케줄러.</p>
<h2 id="scheduler-per-tenant">10 당 Scheduler</h2>
<p><code>AddQuartz(name, …)</code>은 지정된 스케줄러를 등록합니다. 이름은 <code>quartz.scheduler.instanceName</code>, <code>QuartzOptions</code>의 이름을 갖게 되고, 영구 저장소와 <code>SCHED_NAME</code>를 갖게 됩니다.</p>
<pre data-lang="csharp"><code>foreach (string tenant in tenants)
{
    builder.Services.AddQuartz(tenant, q =&gt;
    {
        q.UsePersistentStore(s =&gt;
        {
            s.UseSqlServer(sqlServer =&gt; sqlServer.ConnectionString = connectionStrings[tenant]);
            s.UseSystemTextJsonSerializer();
            s.UseClustering();
        });
        q.UseDefaultThreadPool(tp =&gt; tp.MaxConcurrency = 5);
        q.ScheduleJob&lt;NightlyReportJob&gt;(trigger =&gt; trigger
            .WithIdentity("nightly", tenant)
            .WithCronSchedule("0 30 2 * * ?"));
    });
}

builder.Services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p><code>AddQuartzHostedService</code>은 모두 시작합니다. 항상 지명 된 스케줄러의 호스팅 서비스를 등록하고 <code>AddQuartz()</code>가 이미 <code>ISchedulerFactory</code>을 등록 한 경우 기본 스케줄러에 대해 하나.</p>
<blockquote class="warn">
<p>기본 스케줄러의 경우 <code>AddQuartz()</code>을 <code>AddQuartzHostedService()</code> 이전으로 호출합니다. 순서는 스케줄러에 대해 중요하지 않습니다.</p>
</blockquote>
<p><code>SchedulerName</code> 블록을 <code>AddQuartz(name, …)</code>로 설정하면 이름을 등록 키입니다.</p>
<h3 id="getting-one-back">한 번의 백업</h3>
<p>3.x는 키가 큰 <code>IScheduler</code>이 없으며, 스케줄러가 컨테이너에 있지 않습니다. 호스팅 서비스는 그(것)들을 만들고 저장소에 바인딩합니다. <code>Quartz.Spi.ISchedulerRepository</code>를 주사하십시오.</p>
<pre data-lang="csharp"><code>public class TenantOpsService
{
    private readonly ISchedulerRepository schedulerRepository;

    public TenantOpsService(ISchedulerRepository schedulerRepository)
    {
        this.schedulerRepository = schedulerRepository;
    }

    public async Task TriggerNightly(string tenant)
    {
        IScheduler? scheduler = schedulerRepository.Lookup(tenant);
        if (scheduler is not null)
        {
            await scheduler.TriggerJob(new JobKey("nightly", tenant));
        }
    }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> <code>ISchedulerFactory</code>은 <code>AddQuartz()</code>를 사용하지 않고, 스케줄러만 <code>ISchedulerRepository</code>를 사용합니다. Named Schedulers는 호스팅 서비스만 시작하면 애플리케이션 시작 시에는 안 된다.</p>
</blockquote>
<p>두 개의 저장소가 있으며, 섞어 최대의 일반적인 3.x 멀티 스탈러 실수입니다.</p>
<table>
<thead>
<tr>
<th>저장소</th>
<th>누가 그것을 묶는 것</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerRepository.Instance</code> (공정 전체 정적)</td>
<td><code>StdSchedulerFactory</code>과 <code>DirectSchedulerFactory</code>를 기본으로</td>
</tr>
<tr>
<td>컨테이너의 <code>ISchedulerRepository</code> 싱글톤</td>
<td>DI 통합의 scheduler 공장</td>
</tr>
</tbody></table>
<p>DI를 통해 만들어진 스케줄러는 <code>SchedulerRepository.Instance</code>에 없습니다. 베어 <code>StdSchedulerFactory</code>에 의해 생성 된 하나는 컨테이너의 저장소에 있지 않습니다, 또는 대시보드의 스케줄러 목록. DI 애플리케이션에서 <code>ISchedulerRepository</code>를 주사; 정적을 사용하지 마십시오.</p>
<h3 id="what-is-per-scheduler">스케줄러 당 무엇</h3>
<p>각 지명된 스케줄러에는 자체 작업 저장소, 스레드 풀, 리스너, 플러그인, 달력, 일 및 트리거가 있습니다. Listeners와 Calendars는 <code>AddQuartz(name, …)</code> 블록을 사용하여 그 스케줄러에 등록했습니다. <code>quartz.plugin.*</code> 플러그인은 자체 속성에서 스케줄러 당 생성되므로 <code>q.UseXmlSchedulingConfiguration(...)</code>, <code>q.UseJobAutoInterrupt(...)</code> 및 나머지는 이름 블록에 있습니다.</p>
<p><code>QuartzOptions</code>은 스케줄러 이름에 의해 키가 큰 옵션입니다. <code>builder.Services.Configure&lt;QuartzOptions&gt;("DurableScheduler", …)</code>. 4.x와 달리, 3.x는 <code>ThreadPoolOptions</code> 또는 <code>AdoJobStoreOptions</code>가 없습니다. 지정된 스케줄러의 빌더에 <code>quartz.*</code> 속성을 사용하십시오.</p>
<h3 id="what-is-not">무엇을 의미하지 않습니다</h3>
<ul>
<li><code>QuartzHostedServiceOptions</code>은 글로벌입니다. <code>WaitForJobsToComplete</code>, <code>StartDelay</code> 및 <code>AwaitApplicationStarted</code>는 모든 스케줄러에 적용합니다. 3.x는 <code>AddQuartzHostedService(name, …)</code> 과부하가 없습니다.</li>
<li>작업 유형은 공유됩니다. 작업 내에서 지속되는 서비스를 참조하십시오. <a href="#/quartz-3.x/multi-tenancy#per-tenant-services-inside-a-job">↗ 작업 내에서 Per-tenant 서비스</a></li>
<li><code>scheduler.Context["Quartz.ServiceProvider"]</code>은 기본 스케줄러에만 설정됩니다. 스케줄러 컨텍스트를 통해 컨테이너에 도달하는 플러그인은 조용히 이름을 붙일 때 실패합니다.</li>
<li>상태 검사는 기본 스케줄러만 다룹니다. 상태 검사를 참조하십시오. <a href="#/quartz-3.x/multi-tenancy#health-checks-and-observability">↗ 상태 검사와 관측 가능성</a></li>
</ul>
<p>이름 충돌:</p>
<ul>
<li>같은 문자열로 이름이 지정된 스케줄러와 기본 스케줄러는 등록에 붙잡지 않습니다. 호스트 시작은 <code>SchedulerException</code>: <code>Scheduler with name 'X' already exists.</code>로 실패합니다.</li>
<li>같은 이름과 같은 스케줄러 두 명은 등록에 붙잡고, 정확한 일치에만 있습니다. 등록은 정규적으로 비교하고 저장소 경우 불균형적으로, <code>AddQuartz("Acme")</code>는 <code>AddQuartz("acme")</code>의 밑에 등록을 통과하고 시작에 실패합니다.</li>
</ul>
<p>단일 정상화 된 소스에서 파생 된 10 종자 스케줄러 이름.</p>
<h2 id="group-per-tenant">10 당 그룹</h2>
<p>1개의 스케줄러; tenant는 각 열쇠의 그룹입니다.</p>
<pre data-lang="csharp"><code>JobKey job = new("nightly-report", tenantId);
TriggerKey trigger = new("nightly", tenantId);</code></pre>
<p><code>GroupMatcher</code>이 그 후 10 개의 망원경을 가지고있는 모든 것 :</p>
<pre data-lang="csharp"><code>// everything this tenant has scheduled
IReadOnlyCollection&lt;TriggerKey&gt; theirs =
    await scheduler.GetTriggerKeys(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId));

// suspend a tenant
await scheduler.PauseTriggers(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId));

// is a tenant suspended?
IReadOnlyCollection&lt;string&gt; paused = await scheduler.GetPausedTriggerGroups();
bool suspended = paused.Contains(tenantId);

// or, directly
bool alsoSuspended = await scheduler.IsTriggerGroupPaused(tenantId);

// offboard a tenant
IReadOnlyCollection&lt;JobKey&gt; jobs =
    await scheduler.GetJobKeys(GroupMatcher&lt;JobKey&gt;.GroupEquals(tenantId));
await scheduler.DeleteJobs(jobs.ToList());</code></pre>
<p><code>GroupMatcher&lt;TKey&gt;</code>에는 <code>GroupStartsWith</code>, <code>GroupEndsWith</code>, <code>GroupContains</code> 및 <code>AnyGroup</code>가 있습니다. <code>AndMatcher</code> / <code>OrMatcher</code> / <code>NotMatcher</code>은 결합합니다.</p>
<blockquote class="warn">
<p><strong>트리거</strong> 그룹에 의해 일시 중지. ADO.NET 작업 저장소는 일시 중지된 작업 그룹 상태에 영향을 미치지 않습니다. <code>IsJobGroupPaused</code>은 항상 <code>false</code>를 돌려서 <code>PauseJobs</code>가 그룹을 기록하지 않고 그룹에서 작업의 트리거를 일시 중지합니다. <code>RAMJobStore</code>는 그것을 추적합니다. 지속적 행동에 대해 썼습니다.</p>
</blockquote>
<p>인가들은 매치자가 너무 테이크아웃을 하게 되므로, 원스톱 스패커는 1개의 등록이 됩니다.</p>
<pre data-lang="csharp"><code>q.AddJobListener&lt;AuditListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals(tenantId));</code></pre>
<ul>
<li>한 명의 리스너에 대한 몇 명의 성냥자는 OR-ed입니다.</li>
<li><code>IListenerManager.AddJobListenerMatcher</code> / <code>RemoveJobListenerMatcher</code> / <code>SetJobListenerMatchers</code> 변경 매치.</li>
<li>Scheduler listeners는 matcher가 없으므로, 10ant-scoped <code>ISchedulerListener</code>은 불가능합니다.</li>
<li>3.x <code>DeleteJobs</code>, <code>UnscheduleJobs</code> 및 <code>ScheduleJobs</code>에서 키 컬렉션을 가져와 일치하지 않습니다. 따라서 위의 두 단계 오프 보드.</li>
<li><code>Clear()</code>은 일치하지 않습니다 : 전체 스케줄러를 비난하지 않으며, 1 개의 열렬한.</li>
<li>달력은 일정당 한 개의 플랫 네임스페이스이며, 달력 그룹이 없습니다. 10명이 이름을 스스로 접어야 합니다(<code>"acme:holidays"</code>).</li>
</ul>
<h3 id="per-tenant-concurrency-quotas">Per-tenant concurrency quotas</h3>
<p>실행 그룹 캡 여러 스레드가 노드에서 사용할 수 있는 범주를 어떻게 스레드. 각 10ant를 실행 그룹과 제한:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseExecutionLimits(limits =&gt; limits
        .ForGroup("acme", maxConcurrent: 8)      // a big tenant
        .ForGroup("initech", maxConcurrent: 2)
        .ForOtherGroups(maxConcurrent: 1));      // everyone else gets one thread each
});</code></pre>
<p>또는 재산:</p>
<pre data-lang="text"><code>quartz.executionLimit.acme = 8
quartz.executionLimit.initech = 2
quartz.executionLimit.* = 1</code></pre>
<blockquote class="warn">
<p>3.x에서 실행 그룹은 트리거 그룹에서 파생되지 않는 트리거에 별도의 태그입니다. 10 지연의 모든 트리거는 그것을 수행해야 합니다 :</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly", tenantId)
    .ForJob(job)
    .WithExecutionGroup(tenantId)      // &lt;- required; the key group is not consulted
    .WithCronSchedule("0 30 2 * * ?")
    .Build();</code></pre>
<p>Quartz 4.x는 실행 그룹으로 트리거 그룹을 사용하는 <code>UseTriggerGroupWhenUnset()</code>을 추가합니다. 3.x는 해당하지 않습니다. 태그가 무제한으로 실행하지 않고 트리거 또는 <code>ForOtherGroups</code>가 허용하는지 여부를 결정하십시오.</p>
</blockquote>
<blockquote class="warn">
<p>경고 <code>WithExecutionGroup</code>는 <code>TriggerBuilder</code>에, DI <code>ITriggerConfigurator</code>에, 그래서 <code>q.AddTrigger(t =&gt; t.WithExecutionGroup("acme"))</code>는 컴파일하지 않습니다, 또는 <code>q.ScheduleJob&lt;T&gt;(trigger =&gt; …)</code> 양식. <code>TriggerBuilder</code>와 같은 트리거를 구축하고 실행시 <code>scheduler.ScheduleJob(...)</code>에 전달하거나 <code>ExecutionGroup</code>이 트리거 속성 인 JSON 스케줄링을 통해 선언하십시오. <a href="#/quartz-3.x/packages/json-configuration">↗ JSON 설정</a></p>
<p><code>ITrigger</code>은 3.x에서 <code>ExecutionGroup</code>를 선언하지 않습니다. 그래서 <code>(await scheduler.GetTrigger(key)).ExecutionGroup</code>는 컴파일하지 않습니다. <code>Quartz.Impl.Triggers.AbstractTrigger</code>로 캐스팅합니다.</p>
</blockquote>
<p>노드당 실행시간에서 제한할 수 있습니다.</p>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(new ExecutionLimits()
    .ForGroup("acme", 8)
    .ForOtherGroups(1));</code></pre>
<ul>
<li><code>SetExecutionLimits</code> 및 <code>GetExecutionLimits</code>는 <code>IScheduler</code>에 확장 방법이며 <code>StdScheduler</code>이 필요합니다. <code>RemoteScheduler</code> 또는 <code>IScheduler</code>에 <code>SchedulerException</code>을 던집니다.</li>
<li>한계는 다음 취득 사이클에 영향을줍니다. <code>null</code>을 통과하여 그들을 지우십시오.</li>
<li>ADO.NET 작업 저장소를 사용하면 트리거의 <a href="#/quartz-3.x/tutorial/execution-groups">실행 그룹</a>은 <code>QRTZ_TRIGGERS</code>이 <code>EXECUTION_GROUP</code> 열을 가지고 있다면만 지속됩니다. 열은 3.x에 선택적입니다 : 시작시 저장소 조사가 시작되고 오류 수준에서 로그가 누락되면. 모든 트리거가 재시작 후 ungrouped를 보이지 않는 것. DDL의 실행 그룹을 참조하십시오.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 실행 제한은 노드당, 메모리당, 그리고 인식되지 않고 좌표를 갖습니다. 3 노드 클러스터에서 <code>acme</code>의 한계는 최대 24개의 동시 작업이 가능합니다. 제한 사항 <a href="#/quartz-3.x/multi-tenancy#limits">↗ 제한</a></p>
</blockquote>
<h3 id="pinning-a-tenant-to-hardware">하드웨어에 대한 10대를 핑합니다</h3>
<p><a href="#/quartz-3.x/tutorial/node-affinity">Node affinity</a>는 실행 제한과 달리 지속됩니다. 노드가 트리거를 선택해야 하는 <code>TriggerBuilder.WithPreferredNode(instanceId)</code> 레코드는, 실패한 노드에 실패하면 그 하나가 다운된다. 10개가 전용 용량을 구입했을 때 사용: 노드가 10개가 되는 세트를 설정하면, 노드가 사용 가능한 방법을 설정할 수 있습니다.</p>
<p>Node affinity는 안정적인 <code>quartz.scheduler.instanceId</code>을 필요로 합니다. <code>AUTO</code>는 모든 재시작에 새로운 ID를 생성하고, 저장은 경고를 기록할 때 하나씩 감지합니다.</p>
<h2 id="shared-database">공유 데이터베이스</h2>
<p>Quartz 테이블에는 첫 번째 기본 키 컬럼으로 <code>SCHED_NAME</code>이 있으며, 각 문장 필터가 있습니다. 다른 이름 공유 테이블과 함께 일정을 다른 행을 볼 수 없습니다. <code>SCHED_NAME</code>은 <code>quartz.scheduler.instanceName</code>에 바인딩됩니다. 스코마 프로브만, 행을 선택하지 않고, 그것을 헐떡.</p>
<p><code>quartz.jobStore.tablePrefix</code> (기본 <code>QRTZ_</code>)는 스케줄러 당 세트이므로, 10ants는 하나의 데이터베이스에 별도의 테이블 세트가 있습니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UsePersistentStore(s =&gt;
{
    s.UseSqlServer(sqlServer =&gt;
    {
        sqlServer.ConnectionString = sharedConnectionString;
        sqlServer.TablePrefix = "ACME_QRTZ_";
    });
    s.UseSystemTextJsonSerializer();
}));</code></pre>
<ul>
<li>다른 스케줄러 이름은 격리하기에 충분합니다. 백업, 복원 또는 권한 이유에 대한 별도의 접두사를 사용하십시오.</li>
<li>접두사는 DDL과 일치해야 합니다. 접두사로 DDL을 실행하십시오. 다른 사람에서 아무도 derives하지 마십시오.</li>
<li>잘못된 접두사가 시작되면 실패합니다. <code>PerformSchemaValidation</code>은 기본적으로 켜져 있으므로 누락되거나 잘못 접힌 테이블은 처음 실패 작업에 따르면 시작시 보고됩니다.</li>
</ul>
<blockquote class="warn">
<p>두 스케줄러를 공유하는 것은 동일한 <code>SCHED_NAME</code>과 데이터베이스를 공유하고 한 클러스터의 두 노드와 정확히 파악합니다. Schema validation는 그것을 붙잡지 않으며, 그들은 각 다른 트리거를 훔칩니다. 중복 이름 체크는 1개의 콘테이너 안에만 작동합니다; 과정을 통하여, 고유를 지키는 것은 당신까지 입니다.</p>
<p>Tenants는 <code>instanceName</code> ( 논리 스케줄러); 클러스터 멤버는 <code>instanceId</code> ( 노드)와 다릅니다. 두 가지를 떼어내는 것은 위 실패를 유발합니다.</p>
</blockquote>
<p>지속적 저장소으로 <code>[DisallowConcurrentExecution]</code>는 <code>SCHED_NAME</code>에 의해 필터링 <code>QRTZ_FIRED_TRIGGERS</code>의 행을 계산합니다. 클러스터 전체이지만 크로스 텐트가 아닙니다. 두 개의 열거는 각각 같은 작업 유형 동시 실행할 수 있습니다.</p>
<p>Redis lock 핸들러의 키에는 스케줄러 이름이 포함되어 있으므로 공유 Redis는 <code>SCHED_NAME</code>과 다른 10 개 중 안전합니다.</p>
<h2 id="per-tenant-services-inside-a-job">작업 내에서 Per-tenant 서비스</h2>
<p><code>MicrosoftDependencyInjectionJobFactory</code>은 모든 작업 실행에 대한 DI 범위를 만듭니다. 3.x는 항상 오래 된 <code>CreateScope</code> 및 <code>AllowDefaultConstructor</code> 옵션이 사용되지 않고 무시됩니다. 작업 전에 그 범위에 10 년을 설정하고 종속은 건설된다 : 공장과 오버라이드 <code>protected virtual void ConfigureScope(IServiceScope, TriggerFiredBundle, IScheduler)</code>을 subclass.</p>
<pre data-lang="csharp"><code>public sealed class TenantJobFactory : MicrosoftDependencyInjectionJobFactory
{
    public TenantJobFactory(IServiceProvider serviceProvider, IOptions&lt;QuartzOptions&gt; options)
        : base(serviceProvider, options)
    {
    }

    protected override void ConfigureScope(
        IServiceScope scope,
        TriggerFiredBundle bundle,
        IScheduler scheduler)
    {
        scope.ServiceProvider.GetRequiredService&lt;TenantHolder&gt;().TenantId = bundle.Trigger.Key.Group;
    }
}</code></pre>
<pre data-lang="csharp"><code>services.AddScoped&lt;TenantHolder&gt;();
services.AddQuartz(q =&gt; q.UseJobFactory&lt;TenantJobFactory&gt;());</code></pre>
<blockquote>
<p><strong>TIP</strong> Quartz 4.x Quartz 4.x는 <code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt; …)</code>을 추가하고, 하위 클래스가 필요없는 delegate 등록을 추가하고 콜백이 결합됩니다. 3.x는 동등하지 않습니다. 대신 서브 클래스.</p>
</blockquote>
<ul>
<li>후크는 동기이므로 <code>AsyncLocal&lt;T&gt;</code> 값은 살아남을 수 있습니다. <code>ExecutionContext</code>가 복원 될 때 기다리는 후크가 잃을 것입니다. 위의 범위 홀더는 작동하기 쉽고 테스트하고 실행 상황에 따라 달라집니다.</li>
<li>이 작업은 초기화 중에 아닌 실행 경로에 생성되므로, <code>Execute</code>에 이 값을 설정한다.</li>
</ul>
<p><code>TriggerFiredBundle</code>: <code>Trigger.Key.Group</code>, <code>JobDetail.Key.Group</code>, <code>Trigger.JobDataMap</code>의 값에서 10랜트를 사용. 스케줄러-per-tenant 아래, <code>IScheduler</code>는 10랜트입니다. <code>Execute</code> 내부, <code>context.Trigger.Key.Group</code> 또는 <code>context.MergedJobDataMap</code>을 사용하십시오.</p>
<p>또는 작업 내에서 10만 건을 읽고 키로 제한된 서비스를 해결합니다. Quartz 3.x는 자체의 키가 큰 등록을하지 않지만 작업 범위를 통해 키가 큰 조회를 전달하므로 자신의 키가 큰 서비스 해결 :</p>
<pre data-lang="csharp"><code>public class ReportJob : IJob
{
    private readonly IServiceProvider services;

    public ReportJob(IServiceProvider services) =&gt; this.services = services;

    public async Task Execute(IJobExecutionContext context)
    {
        string tenant = context.Trigger.Key.Group;
        ITenantStore store = services.GetRequiredKeyedService&lt;ITenantStore&gt;(tenant);
        await store.WriteReport(context.CancellationToken);
    }
}</code></pre>
<p>키가 큰 서비스는 <code>Microsoft.Extensions.DependencyInjection</code> 8.0 이상, 그래서 <code>net8.0</code> 또는 더 새로운 애플리케이션. Quartz 3.x는 또한 <code>netstandard2.0</code> 및 .NET Framework를 지원, 이 사용할 수 없습니다.</p>
<blockquote class="warn">
<p>작업 유형 열쇠를 등록하는 것은 작동하지 않습니다. 작업 공장은 작업 유형의 unkeyed을 해결하고 등록 할 때 직접 활성화를 떨어 뜨립니다. 따라서 키 입력 작업 유형 등록은 침묵적으로 무시됩니다. 작업의 종속, 일하지 않습니다.</p>
</blockquote>
<p>10개의 컨테이너에서 작업의 재해와 같은 관련한 경우, <code>Quartz.Spi.IJobFactory</code>(<code>IJob NewJob(TriggerFiredBundle bundle, IScheduler scheduler)</code>, <code>void ReturnJob(IJob job)</code>)을 구현하고 <code>q.UseJobFactory&lt;T&gt;()</code>로 등록하십시오. <code>Quartz.Extensibility</code>에 인터페이스가 <code>ValueTask&lt;JobScope&gt;</code>에 있으며, 사용자 정의 공장이 변경되지 않습니다.</p>
<blockquote class="warn">
<p>지명된 스케줄러에 경고, <code>UseJobFactory&lt;T&gt;()</code>는 재산에 의하여 공장을 놓고 콘테이너의 세계적인 싱글턴을 대체하지 않습니다. 지정된 스케줄러의 자체 공장은 등록 된 서비스로 재해의 유형 대신 구성하므로 컨테이너의 건설자 의존도를 등록하십시오.</p>
</blockquote>
<h2 id="health-checks-and-observability">상태 검사와 관측 가능성</h2>
<p>상태 검사는 3.x에 10일 당 아닙니다. <code>AddQuartzServer</code>는 1개의 상태 검사, <code>quartz-scheduler</code>를 기록합니다. <code>ISchedulerFactory</code>에서 기본 스케줄러를 해결하고, 시작된 검사하고 1개의 저장소 둥근 지구를 합니다.</p>
<ul>
<li>Named 스케줄러는 덮지 않습니다.</li>
<li>체크인은 내부이므로, 다시 등록 할 수 없습니다.</li>
<li><code>netstandard2.0</code>에는 상태 검사가 없습니다.</li>
<li>체크는 항상 등록되지만, 스케줄러만 <code>ISchedulerFactory</code>이 없는 컨테이너입니다. 그리고 기본 스케줄러를 등록하거나 <code>AddQuartzHostedService</code>를 사용해서 자신의 체크를 작성합니다.</li>
</ul>
<p>태그는 내장 체크에 만 설정:</p>
<pre data-lang="csharp"><code>services.AddQuartzServer(
    options =&gt; options.WaitForJobsToComplete = true,
    healthCheckTags: new[] { "ready" });</code></pre>
<p>지속적 건강에 대한 <code>IHealthCheck</code>을 작성하여 <code>ISchedulerRepository</code>를 주사하고, 스케줄러를 검사합니다.</p>
<blockquote>
<p><strong>TIP</strong> Quartz 4.x Quartz 4.x는 스케줄러의 자신의 건축업자에 <code>AddQuartzHealthChecks</code>를 추가합니다. 체크 이름은 <code>quartz-scheduler-&lt;scheduler name&gt;</code>에 기본값, 이렇게 몇몇은 옆으로 등록될 수 있습니다.</p>
</blockquote>
<p><code>DiagnosticListener</code>과 <code>Activity</code>에서 테이크너 이름 Quartz 아래에서 테이크아웃이 제공됩니다. 태그 이름은 <code>Quartz.Logging.DiagnosticHeaders</code>의 공공 상수입니다.</p>
<table>
<thead>
<tr>
<th>Constant</th>
<th>태그</th>
</tr>
</thead>
<tbody><tr>
<td><code>DiagnosticHeaders.SchedulerName</code></td>
<td><code>scheduler.name</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.SchedulerId</code></td>
<td><code>scheduler.id</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.FireInstanceId</code></td>
<td><code>fire.instance.id</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.TriggerGroup</code></td>
<td><code>trigger.group</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.TriggerName</code></td>
<td><code>trigger.name</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.JobGroup</code></td>
<td><code>job.group</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.JobName</code></td>
<td><code>job.name</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.JobType</code></td>
<td><code>job.type</code></td>
</tr>
</tbody></table>
<p>스케줄러에 따라 10는 <code>scheduler.name</code>입니다. 그룹당 그룹당 <code>job.group</code>와 <code>trigger.group</code>입니다. 따라서 그룹을 원시적 인 잔류물이 아닌 장식 된 문자열을 만드십시오.</p>
<blockquote class="warn">
<p>Cardinality <code>job.name</code> 및 <code>trigger.name</code>를 잃는 것은 작업 당이며 트리거 당입니다. 10개의 차원과 결합해, 배경은 트리거 당 10ant 당 시리즈로 끝날 수 있습니다. 당신이 필요로하지 않는 한, 그들은 당신이 백엔드에 도달하기 전에 이름 태그를 드롭.</p>
</blockquote>
<ul>
<li>3.x. Quartz 3.x에 미터가 없습니다. <code>Meter</code>, 카운터 또는 histograms는 <code>quartz.job.execution.*</code> 기기가 3.x 카운터가 없습니다. 추적 및 자체 계측을 사용하십시오.</li>
<li><strong>아무것도 로깅 범위에 임차를 넣어.</strong> 모든 로그 라인에 작업이 10 년과 함께 작성하려면 <code>ILogger.BeginScope</code>을 직접 엽니 다 : <code>Execute</code>, 작업 기본 클래스 또는 사용자 정의 작업 공장. <code>q.UseStructuredJobLogging()</code> 및 <code>q.UseStructuredTriggerLogging()</code> 로그 Quartz의 자신의 역사 항목 이름 매개 변수와, 하지만 당신의 작업의 로깅을 범위 하지 않습니다.</li>
</ul>
<h2 id="limits">제한</h2>
<p>멀티-텐트 배포 요청 Quartz 고 하지 않습니다:</p>
<ul>
<li><strong>실행 제한은 노드 당, 클러스터 전체.</strong> 각 그룹의 실행 카운트는 스케줄러 스레드에 메모리에 있습니다. 노드 수로 캡을 분할하는 것은 가장 가까운 법입니다. 노드가 다운될 때마다 잘못됩니다. 클러스터 인식 컨트롤을 위해 노드 선호도을 사용합니다. <a href="#/quartz-3.x/tutorial/node-affinity">↗ 노드 선호도</a></li>
<li><strong>제한이 없습니다.</strong> 실행 제한 모자 concurrency, 처리하지. "100 일 당 시간" Quartz에서 표현할 수 없습니다; 작업 또는 작업 통화에 구축.</li>
<li><strong>별표 그룹의 트리거는 실행을 떨어뜨리고; 그들은 큐를하지 않습니다.</strong> 그 한계에, 그룹의 트리거는 취득 도중 건너지고 그들의 본래 다음 불 시간을 지킵니다. 스타브레이션이 잘못 임계값을 지속하면 트리거의 불 명령은 발생이 건너 뛰거나 재개되는지 결정합니다. 불완전한 지침을 사용하여 제한된 그룹에서 트리거를 결정합니다.</li>
<li><strong>작업 유형은 스케줄러에서 공유됩니다.</strong> 작업 클래스는 한 컨테이너에서 unkeyed, 그래서 두 스케줄러는 하나의 작업 유형의 다른 구현을 등록 할 수 없습니다. 을 읽는 1개의 일 유형을 피하십시오; 그렇지 않으면 각 10ant에게 그것의 자신의 일 유형을 줍니다.</li>
<li><strong>다른 10개의 데이터에 도달하는 일을 멈추지 않습니다.</strong> <code>IJobExecutionContext.Scheduler</code>은 <code>DeleteJob</code>, <code>PauseTriggers</code> 및 <code>Clear</code>과 함께 전체 스케줄러를 실행합니다. 그룹에 의하여 스코프된 스케줄러 퇴색되고 허가 걸이는 없습니다. 그룹 - 퍼 -텐트는 naming Convention이며, 집행 경계가 아닙니다. 10개의 코드가 맞지 않아야 할 경우, 프로세스 경계를 사용하십시오.</li>
<li><strong>Dashboard 권한은 프로세스 당, 모든 또는 아무것도.</strong> 대시보드에는 <code>AuthorizationPolicy</code>, <code>IDashboardAuthorizationFilter</code>, <code>ReadOnly</code> 플래그가 있습니다. 의거 정책 또는 일정가 없는 경우, 선택자 목록이 저장소에 있는 모든 스케줄러가 나열되어 있지 않습니다. 다른 스케줄러에서 10개가 넘는 참가자를 유지하려면 Quartz 밖에서 시행하십시오.</li>
<li><strong>종료 스케줄러가 재시작할 수 없습니다.</strong> <code>Start()</code>는 <code>The Scheduler cannot be restarted after Shutdown() has been called.</code>를 던지고, 다른 모든 작업은 <code>The Scheduler has been Shutdown.</code>를 던졌습니다. <code>Standby()</code> / <code>Start()</code>을 일시 중지 및 재시작. Shutdown은 저장소에서 스케줄러를 제거하므로 나중에 <code>StdSchedulerFactory.GetScheduler()</code>는 새로운 스케줄러를 만듭니다.</li>
<li><strong>1인용 스레드 풀 비용.</strong> 스케줄러-per-tenant 각 10ant는 자신의 유휴 타이머, 스레드 풀, 그리고, 영구 저장소, 연결 풀 및 클러스터 체크인에 깨어있는 스케줄링 루프를 가져옵니다. 수천 명의 임계인이 아닌 10 대의 10 대 벌금.</li>
</ul>
<h2 id="onboarding-a-tenant-while-the-process-runs">프로세스가 실행되는 동안 10ant를 내장</h2>
<p>그룹당에 따라 새로운 그룹에 대한 작업 스케줄은 정규적인 API 호출입니다.</p>
<p>스케줄러에 따라 3.x가 DI 컨테이너에 스케줄러 구조를 묶지 않기 때문에 가능합니다. <code>AddQuartz</code>은 컨테이너가 내장되면 닫히는 <code>IServiceCollection</code>를 변경하지만 <code>StdSchedulerFactory</code>는 <code>NameValueCollection</code>에서 일정을 언제든지 빌드합니다.</p>
<pre data-lang="csharp"><code>NameValueCollection props = new()
{
    ["quartz.scheduler.instanceName"] = tenantId,
    ["quartz.threadPool.maxConcurrency"] = "5",
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
    ["quartz.jobStore.tablePrefix"] = "QRTZ_",
    ["quartz.jobStore.dataSource"] = "default",
    ["quartz.dataSource.default.connectionString"] = connectionStrings[tenantId],
    ["quartz.dataSource.default.provider"] = "SqlServer",
};

IScheduler scheduler = await new StdSchedulerFactory(props).GetScheduler();
await scheduler.Start();</code></pre>
<p><code>DirectSchedulerFactory.Instance.CreateScheduler(name, instanceId, threadPool, jobStore)</code>은 손으로 만들어진 부품과 속성 문자열과 동일합니다.</p>
<p>당신은 무엇을 가지고:</p>
<ul>
<li><strong>저장소 분할.</strong> 정적 <code>SchedulerRepository.Instance</code>에 묶는 두 노선은 컨테이너의 <code>ISchedulerRepository</code>가 아니라 새로운 스케줄러는 <code>ISchedulerRepository.LookupAll()</code> 및 Dashboard에서 누락됩니다. 그것을 고치기 위해, subclass <code>StdSchedulerFactory</code> 및 override <code>protected virtual ISchedulerRepository GetSchedulerRepository()</code>는 콘테이너의 예를 돌려보내기 위하여.</li>
<li><strong>그것의 일생.</strong> 호스트 서비스는 시작시 스케줄러를 한 번 이름을 붙여줍니다. 호스트는 시작하지 않거나, 종료하거나, 스케줄러를 종료합니다. <code>IHostApplicationLifetime.ApplicationStopping</code> 콜백 또는 <code>IHostedService</code>를 등록하십시오.</li>
<li><strong>작업 해상도.</strong> 베어 <code>StdSchedulerFactory</code>은 <code>PropertySettingJobFactory</code>를 사용하여 작업 유형을 직접 활성화하고 공공 매개 변수가없는 생성기를 필요로합니다. 컨테이너 해결 작업의 경우 <code>scheduler.JobFactory = new MicrosoftDependencyInjectionJobFactory(serviceProvider, options)</code>를 시작하기 전에 설정하십시오.</li>
</ul>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>Tenancy 패턴 : 사전 예술, 결정 축, 반대로 - 패턴 <a href="#/tenancy-patterns">↗ 테넌트 분리 패턴</a></li>
<li>다중 스케줄러: naming와 keying 스케줄러 <a href="#/quartz-3.x/packages/multiple-schedulers">↗ Microsoft DI로 여러 스케줄러 구성</a></li>
<li><a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups</a>에 대해 설명합니다. per-node thread limits.</li>
<li>노드 친화성: 노드에 트리거를 핀으로 꼿고, 지속되고 클러스터 인식 <a href="#/quartz-3.x/tutorial/node-affinity">↗ 노드 선호도</a></li>
<li><a href="#/quartz-3.x/tutorial/advanced-enterprise-features">클러스터링</a>: 공유된 데이터베이스가 당신에게 주는 것</li>
<li><a href="#/quartz-3.x/packages/microsoft-di-integration">Microsoft DI 통합</a>: 작업 공장 및 범위</li>
</ul>
`,
  en: `<p>Quartz has no <code>Tenant</code> concept. You build one from a scheduler, a group or a <code>SCHED_NAME</code>. This page
covers the 3.x mechanics of each and what each isolates. To choose a model, read
<a href="#/tenancy-patterns">Tenancy Patterns</a> first.</p>
<h2 id="choosing-a-model">Choosing a model</h2>
<table>
<thead>
<tr>
<th></th>
<th>Scheduler per tenant</th>
<th>Group per tenant</th>
<th>Database or prefix per tenant</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Isolation</strong></td>
<td>strongest: separate job store, thread pool, listeners, plugins, calendars</td>
<td>logical only: one scheduler, one pool</td>
<td>strongest at rest; one process still runs them all</td>
</tr>
<tr>
<td><strong>Tenants known at</strong></td>
<td>startup, or runtime outside the container</td>
<td>any time</td>
<td>startup</td>
</tr>
<tr>
<td><strong>Add a tenant at runtime</strong></td>
<td>yes, but you own its lifetime</td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td><strong>Per-tenant concurrency limits</strong></td>
<td>yes, naturally</td>
<td>yes, via execution groups</td>
<td>yes</td>
</tr>
<tr>
<td><strong>Cost per tenant</strong></td>
<td>a scheduling loop, a connection pool, a thread pool</td>
<td>~nothing</td>
<td>a schema</td>
</tr>
<tr>
<td><strong>Fits</strong></td>
<td>tens of tenants, strong isolation needs</td>
<td>hundreds or thousands of tenants</td>
<td>regulatory separation of data</td>
</tr>
</tbody></table>
<p>The models combine. A common SaaS shape: one scheduler with a group per tenant and one database,
plus a second scheduler for the few tenants that pay for isolation.</p>
<h2 id="scheduler-per-tenant">Scheduler per tenant</h2>
<p><code>AddQuartz(name, …)</code> registers a named scheduler. The name becomes its
<code>quartz.scheduler.instanceName</code>, the name of its <code>QuartzOptions</code>, and, with a persistent store, its
<code>SCHED_NAME</code>.</p>
<pre data-lang="csharp"><code>foreach (string tenant in tenants)
{
    builder.Services.AddQuartz(tenant, q =&gt;
    {
        q.UsePersistentStore(s =&gt;
        {
            s.UseSqlServer(sqlServer =&gt; sqlServer.ConnectionString = connectionStrings[tenant]);
            s.UseSystemTextJsonSerializer();
            s.UseClustering();
        });
        q.UseDefaultThreadPool(tp =&gt; tp.MaxConcurrency = 5);
        q.ScheduleJob&lt;NightlyReportJob&gt;(trigger =&gt; trigger
            .WithIdentity("nightly", tenant)
            .WithCronSchedule("0 30 2 * * ?"));
    });
}

builder.Services.AddQuartzHostedService(options =&gt; options.WaitForJobsToComplete = true);</code></pre>
<p>One <code>AddQuartzHostedService</code> starts them all. It always registers a hosted service for the named
schedulers, and one for the default scheduler only if an unnamed <code>AddQuartz()</code> has already registered
<code>ISchedulerFactory</code>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
For the <em>default</em> scheduler, call <code>AddQuartz()</code> <strong>before</strong> <code>AddQuartzHostedService()</code>. Order does not
matter for named schedulers.</p>
</blockquote>
<p>Setting <code>SchedulerName</code> inside a named <code>AddQuartz(name, …)</code> block throws: the name is the
registration key.</p>
<h3 id="getting-one-back">Getting one back</h3>
<p>3.x has no keyed <code>IScheduler</code>, and named schedulers are not in the container: the hosted service
creates them and binds them into the repository. Inject <code>Quartz.Spi.ISchedulerRepository</code>:</p>
<pre data-lang="csharp"><code>public class TenantOpsService
{
    private readonly ISchedulerRepository schedulerRepository;

    public TenantOpsService(ISchedulerRepository schedulerRepository)
    {
        this.schedulerRepository = schedulerRepository;
    }

    public async Task TriggerNightly(string tenant)
    {
        IScheduler? scheduler = schedulerRepository.Lookup(tenant);
        if (scheduler is not null)
        {
            await scheduler.TriggerJob(new JobKey("nightly", tenant));
        }
    }
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>ISchedulerFactory</code> exists only after an unnamed <code>AddQuartz()</code>, so with only named schedulers use
<code>ISchedulerRepository</code>. Named schedulers appear in it only once the hosted service has started them,
not during application startup.</p>
</blockquote>
<p>There are <strong>two</strong> repositories, and mixing them up is the most common 3.x multi-scheduler mistake:</p>
<table>
<thead>
<tr>
<th>Repository</th>
<th>Who binds into it</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerRepository.Instance</code> (process-wide static)</td>
<td><code>StdSchedulerFactory</code> and <code>DirectSchedulerFactory</code>, by default</td>
</tr>
<tr>
<td>the container's <code>ISchedulerRepository</code> singleton</td>
<td>the DI integration's named-scheduler factory</td>
</tr>
</tbody></table>
<p>A scheduler created through DI is <strong>not</strong> in <code>SchedulerRepository.Instance</code>. One created by a bare
<code>StdSchedulerFactory</code> is <strong>not</strong> in the container's repository, nor in the Dashboard's scheduler list.
In a DI application, inject <code>ISchedulerRepository</code>; never use the static.</p>
<h3 id="what-is-per-scheduler">What is per scheduler</h3>
<p>Each named scheduler has its own job store, thread pool, listeners, plugins, calendars, jobs and
triggers. Listeners and calendars registered in a named <code>AddQuartz(name, …)</code> block attach to that
scheduler only. <code>quartz.plugin.*</code> plugins are created per scheduler from its own properties, so
<code>q.UseXmlSchedulingConfiguration(...)</code>, <code>q.UseJobAutoInterrupt(...)</code> and the rest work in a named
block.</p>
<p><code>QuartzOptions</code> are named options keyed by the scheduler name:
<code>builder.Services.Configure&lt;QuartzOptions&gt;("DurableScheduler", …)</code>. Unlike 4.x, 3.x has no
per-scheduler <code>ThreadPoolOptions</code> or <code>AdoJobStoreOptions</code>; use <code>quartz.*</code> properties on the named
scheduler's builder.</p>
<h3 id="what-is-not">What is not</h3>
<ul>
<li><strong><code>QuartzHostedServiceOptions</code> is global.</strong> <code>WaitForJobsToComplete</code>, <code>StartDelay</code> and
<code>AwaitApplicationStarted</code> apply to every scheduler; 3.x has no <code>AddQuartzHostedService(name, …)</code>
overload.</li>
<li><strong>Job types are shared.</strong> See <a href="#/quartz-3.x/multi-tenancy#per-tenant-services-inside-a-job">per-tenant services inside a job</a>.</li>
<li><strong><code>scheduler.Context["Quartz.ServiceProvider"]</code> is set only for the default scheduler.</strong> A plugin
that reaches the container through the scheduler context silently fails on a named one.</li>
<li><strong>The health check covers the default scheduler only.</strong> See
<a href="#/quartz-3.x/multi-tenancy#health-checks-and-observability">health checks</a>.</li>
</ul>
<p>Name collisions:</p>
<ul>
<li>A named scheduler and a default scheduler renamed to the same string are not caught at
registration. Host start fails with a <code>SchedulerException</code>:
<code>Scheduler with name 'X' already exists.</code></li>
<li>Two named schedulers with the same name are caught at registration, but only on an exact match.
Registration compares ordinally and the repository case-insensitively, so <code>AddQuartz("Acme")</code> beside
<code>AddQuartz("acme")</code> passes registration and fails at start.</li>
</ul>
<p>Derive tenant scheduler names from a single normalised source.</p>
<h2 id="group-per-tenant">Group per tenant</h2>
<p>One scheduler; the tenant is the group of every key.</p>
<pre data-lang="csharp"><code>JobKey job = new("nightly-report", tenantId);
TriggerKey trigger = new("nightly", tenantId);</code></pre>
<p>Everything that takes a <code>GroupMatcher</code> is then tenant-scoped:</p>
<pre data-lang="csharp"><code>// everything this tenant has scheduled
IReadOnlyCollection&lt;TriggerKey&gt; theirs =
    await scheduler.GetTriggerKeys(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId));

// suspend a tenant
await scheduler.PauseTriggers(GroupMatcher&lt;TriggerKey&gt;.GroupEquals(tenantId));

// is a tenant suspended?
IReadOnlyCollection&lt;string&gt; paused = await scheduler.GetPausedTriggerGroups();
bool suspended = paused.Contains(tenantId);

// or, directly
bool alsoSuspended = await scheduler.IsTriggerGroupPaused(tenantId);

// offboard a tenant
IReadOnlyCollection&lt;JobKey&gt; jobs =
    await scheduler.GetJobKeys(GroupMatcher&lt;JobKey&gt;.GroupEquals(tenantId));
await scheduler.DeleteJobs(jobs.ToList());</code></pre>
<p><code>GroupMatcher&lt;TKey&gt;</code> also has <code>GroupStartsWith</code>, <code>GroupEndsWith</code>, <code>GroupContains</code> and <code>AnyGroup</code>;
<code>AndMatcher</code> / <code>OrMatcher</code> / <code>NotMatcher</code> combine them.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Pause tenants by <strong>trigger</strong> group. The ADO.NET job store does not persist paused <em>job</em> group state:
<code>IsJobGroupPaused</code> always returns <code>false</code> there, because <code>PauseJobs</code> pauses the triggers of the jobs
in the group without recording the group. <code>RAMJobStore</code> does track it. Write against the persistent
behaviour.</p>
</blockquote>
<p>Listeners take matchers too, so a per-tenant listener is one registration:</p>
<pre data-lang="csharp"><code>q.AddJobListener&lt;AuditListener&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals(tenantId));</code></pre>
<ul>
<li>Several matchers on one listener are OR-ed.</li>
<li><code>IListenerManager.AddJobListenerMatcher</code> / <code>RemoveJobListenerMatcher</code> / <code>SetJobListenerMatchers</code>
change matchers at runtime.</li>
<li>Scheduler listeners take no matcher, so a tenant-scoped <code>ISchedulerListener</code> is not possible.</li>
<li>On 3.x <code>DeleteJobs</code>, <code>UnscheduleJobs</code> and <code>ScheduleJobs</code> take key collections, not matchers; hence
the two-step offboarding above.</li>
<li><code>Clear()</code> takes no matcher: it empties the whole scheduler, never one tenant.</li>
<li>Calendars are one flat namespace per scheduler, with no calendar group. Tenants must prefix the
names themselves (<code>"acme:holidays"</code>).</li>
</ul>
<h3 id="per-tenant-concurrency-quotas">Per-tenant concurrency quotas</h3>
<p>Execution groups cap how many threads a category of work may use on a node. Give each tenant an
execution group and a limit:</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseExecutionLimits(limits =&gt; limits
        .ForGroup("acme", maxConcurrent: 8)      // a big tenant
        .ForGroup("initech", maxConcurrent: 2)
        .ForOtherGroups(maxConcurrent: 1));      // everyone else gets one thread each
});</code></pre>
<p>or as properties:</p>
<pre data-lang="text"><code>quartz.executionLimit.acme = 8
quartz.executionLimit.initech = 2
quartz.executionLimit.* = 1</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
On 3.x the execution group is a <strong>separate tag on the trigger</strong>, not derived from the trigger group.
Every trigger of a tenant must carry it:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("nightly", tenantId)
    .ForJob(job)
    .WithExecutionGroup(tenantId)      // &lt;- required; the key group is not consulted
    .WithCronSchedule("0 30 2 * * ?")
    .Build();</code></pre>
<p>Quartz 4.x adds <code>UseTriggerGroupWhenUnset()</code>, which uses the trigger group as the execution group.
3.x has no equivalent: a trigger without the tag runs unlimited, or under whatever <code>ForOtherGroups</code>
allows.</p>
</blockquote>
<blockquote class="warn">
<p><strong>WARNING</strong>
<code>WithExecutionGroup</code> is on <code>TriggerBuilder</code>, <strong>not</strong> on the DI <code>ITriggerConfigurator</code>, so
<code>q.AddTrigger(t =&gt; t.WithExecutionGroup("acme"))</code> does not compile, nor does the
<code>q.ScheduleJob&lt;T&gt;(trigger =&gt; …)</code> form. Build such triggers with <code>TriggerBuilder</code> and pass them to
<code>scheduler.ScheduleJob(...)</code> at runtime, or declare them through
<a href="#/quartz-3.x/packages/json-configuration">JSON scheduling</a>, where <code>ExecutionGroup</code> is a trigger property.</p>
<p><code>ITrigger</code> does not declare <code>ExecutionGroup</code> on 3.x, so
<code>(await scheduler.GetTrigger(key)).ExecutionGroup</code> does not compile either. Cast to
<code>Quartz.Impl.Triggers.AbstractTrigger</code>.</p>
</blockquote>
<p>Limits can be changed at runtime, per node:</p>
<pre data-lang="csharp"><code>await scheduler.SetExecutionLimits(new ExecutionLimits()
    .ForGroup("acme", 8)
    .ForOtherGroups(1));</code></pre>
<ul>
<li><code>SetExecutionLimits</code> and <code>GetExecutionLimits</code> are <strong>extension methods</strong> on <code>IScheduler</code> and require
a <code>StdScheduler</code>. On a <code>RemoteScheduler</code> or a custom <code>IScheduler</code> they throw <code>SchedulerException</code>.</li>
<li>Limits take effect on the next acquisition cycle. Pass <code>null</code> to clear them.</li>
<li>With an ADO.NET job store, a trigger's execution group is persisted only if <code>QRTZ_TRIGGERS</code> has an
<code>EXECUTION_GROUP</code> column. The column is optional on 3.x: the store probes for it at startup and logs
at Debug level when it is missing. Without it every trigger looks ungrouped after a restart. See
<a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups</a> for the DDL.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Execution limits are <strong>per node</strong>, in memory, and neither persisted nor coordinated. On a three-node
cluster, a limit of 8 for <code>acme</code> allows up to 24 concurrent Acme jobs. See <a href="#/quartz-3.x/multi-tenancy#limits">limits</a>.</p>
</blockquote>
<h3 id="pinning-a-tenant-to-hardware">Pinning a tenant to hardware</h3>
<p><a href="#/quartz-3.x/tutorial/node-affinity">Node affinity</a> is persisted, unlike execution limits.
<code>TriggerBuilder.WithPreferredNode(instanceId)</code> records which node should pick a trigger up, with
failover to another node if that one is down. Use it when tenants have bought dedicated capacity:
it sets which nodes are the tenant's, where execution limits set how much of a node it may use.</p>
<p>Node affinity needs a stable <code>quartz.scheduler.instanceId</code>. <code>AUTO</code> generates a new id on every
restart, and the store logs a warning when it detects one.</p>
<h2 id="shared-database">Shared database</h2>
<p>Every Quartz table has <code>SCHED_NAME</code> as the first primary-key column, and every statement filters on
it, so schedulers with different names share tables without seeing each other's rows. <code>SCHED_NAME</code> is
bound to <code>quartz.scheduler.instanceName</code>. Only the schema probes, which select no rows, omit it.</p>
<p><code>quartz.jobStore.tablePrefix</code> (default <code>QRTZ_</code>) is set per scheduler, so tenants can also have
separate table <em>sets</em> in one database:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz("acme", q =&gt; q.UsePersistentStore(s =&gt;
{
    s.UseSqlServer(sqlServer =&gt;
    {
        sqlServer.ConnectionString = sharedConnectionString;
        sqlServer.TablePrefix = "ACME_QRTZ_";
    });
    s.UseSystemTextJsonSerializer();
}));</code></pre>
<ul>
<li><strong>A different scheduler name is enough to isolate.</strong> Use separate prefixes for backup, restore or
permissions reasons.</li>
<li><strong>The prefix must match the DDL.</strong> Run the DDL with the prefix substituted; nothing derives one from
the other.</li>
<li><strong>A wrong prefix fails at startup.</strong> <code>PerformSchemaValidation</code> is on by default, so a missing or
mis-prefixed table is reported at startup, not at the first failing operation.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Two schedulers sharing a database with the <strong>same</strong> <code>SCHED_NAME</code> look exactly like two nodes of one
cluster. Schema validation does not catch it, and they steal each other's triggers. The duplicate-name
check works only within one container; across processes, keeping names unique is up to you.</p>
<p>Tenants differ by <code>instanceName</code> (the <em>logical</em> scheduler); cluster members differ by <code>instanceId</code>
(a <em>node</em>). Swapping the two causes the failure above.</p>
</blockquote>
<p>With a persistent store, <code>[DisallowConcurrentExecution]</code> counts rows in <code>QRTZ_FIRED_TRIGGERS</code>
filtered by <code>SCHED_NAME</code>. It is cluster-wide but not cross-tenant: two tenants can each run the same
job type concurrently, as intended.</p>
<p>The Redis lock handler's keys include the scheduler name, so a shared Redis is safe across tenants
that differ by <code>SCHED_NAME</code>.</p>
<h2 id="per-tenant-services-inside-a-job">Per-tenant services inside a job</h2>
<p><code>MicrosoftDependencyInjectionJobFactory</code> creates a DI scope for every job execution; on 3.x always,
since the older <code>CreateScope</code> and <code>AllowDefaultConstructor</code> options are obsolete and ignored. Set the
tenant on that scope before the job and its dependencies are constructed: subclass the factory and
override <code>protected virtual void ConfigureScope(IServiceScope, TriggerFiredBundle, IScheduler)</code>.</p>
<pre data-lang="csharp"><code>public sealed class TenantJobFactory : MicrosoftDependencyInjectionJobFactory
{
    public TenantJobFactory(IServiceProvider serviceProvider, IOptions&lt;QuartzOptions&gt; options)
        : base(serviceProvider, options)
    {
    }

    protected override void ConfigureScope(
        IServiceScope scope,
        TriggerFiredBundle bundle,
        IScheduler scheduler)
    {
        scope.ServiceProvider.GetRequiredService&lt;TenantHolder&gt;().TenantId = bundle.Trigger.Key.Group;
    }
}</code></pre>
<pre data-lang="csharp"><code>services.AddScoped&lt;TenantHolder&gt;();
services.AddQuartz(q =&gt; q.UseJobFactory&lt;TenantJobFactory&gt;());</code></pre>
<blockquote>
<p><strong>TIP</strong>  Quartz 4.x
Quartz 4.x adds <code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt; …)</code>, a delegate registration that
needs no subclass and whose callbacks combine. 3.x has no equivalent; subclass instead.</p>
</blockquote>
<ul>
<li><strong>The hook is synchronous</strong>, so <code>AsyncLocal&lt;T&gt;</code> values it sets survive; an awaited hook would lose
them when the <code>ExecutionContext</code> is restored. The scoped holder above also works, is easier to test
and does not depend on execution context flow.</li>
<li><strong>The job is created on the execution path</strong>, not during initialization, so values set here flow
into <code>Execute</code>.</li>
</ul>
<p>Derive the tenant from the <code>TriggerFiredBundle</code>: <code>Trigger.Key.Group</code>, <code>JobDetail.Key.Group</code>, or a
value in <code>Trigger.JobDataMap</code>. Under scheduler-per-tenant, the <code>IScheduler</code> that fired it is the
tenant. Inside <code>Execute</code>, use <code>context.Trigger.Key.Group</code> or <code>context.MergedJobDataMap</code>.</p>
<p>Or read the tenant inside the job and resolve per-tenant services by key. Quartz 3.x makes no keyed
registrations of its own, but keyed lookups pass through the job's scope, so your own keyed services
resolve:</p>
<pre data-lang="csharp"><code>public class ReportJob : IJob
{
    private readonly IServiceProvider services;

    public ReportJob(IServiceProvider services) =&gt; this.services = services;

    public async Task Execute(IJobExecutionContext context)
    {
        string tenant = context.Trigger.Key.Group;
        ITenantStore store = services.GetRequiredKeyedService&lt;ITenantStore&gt;(tenant);
        await store.WriteReport(context.CancellationToken);
    }
}</code></pre>
<p>Keyed services need <code>Microsoft.Extensions.DependencyInjection</code> 8.0 or later, so an application on
<code>net8.0</code> or newer. Quartz 3.x also supports <code>netstandard2.0</code> and .NET Framework, where this is not
available.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Registering a job type keyed does <strong>not</strong> work. The job factory resolves the job type unkeyed and
falls back to direct activation when nothing is registered, so a keyed job-type registration is
silently ignored. Key the job's <em>dependencies</em>, not the job.</p>
</blockquote>
<p>For more involved cases, such as resolving jobs from a tenant-owned container, implement
<code>Quartz.Spi.IJobFactory</code> (<code>IJob NewJob(TriggerFiredBundle bundle, IScheduler scheduler)</code> and
<code>void ReturnJob(IJob job)</code>) and register it with <code>q.UseJobFactory&lt;T&gt;()</code>. On Quartz 4.x that interface
is in <code>Quartz.Extensibility</code> and returns a <code>ValueTask&lt;JobScope&gt;</code>, so a custom factory does not port
unchanged.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
On a <strong>named</strong> scheduler, <code>UseJobFactory&lt;T&gt;()</code> sets the factory by property and does not replace the
container's global singleton. The named scheduler's own factory constructs the type instead of
resolving it as a registered service, so register its constructor dependencies in the container.</p>
</blockquote>
<h2 id="health-checks-and-observability">Health checks and observability</h2>
<p><strong>Health checks are not per tenant on 3.x.</strong> <code>AddQuartzServer</code> registers one health check,
<code>quartz-scheduler</code>. It resolves the <strong>default</strong> scheduler from <code>ISchedulerFactory</code>, checks that it is
started and does one store round-trip.</p>
<ul>
<li>Named schedulers are not covered.</li>
<li>The check type is internal, so you cannot register it again by hand.</li>
<li>On <code>netstandard2.0</code> there is no health check.</li>
<li>The check is always registered, but a container with <strong>only</strong> named schedulers has no
<code>ISchedulerFactory</code>. Then register a default scheduler, or use <code>AddQuartzHostedService</code> and write
your own check.</li>
</ul>
<p>Tags are the only setting on the built-in check:</p>
<pre data-lang="csharp"><code>services.AddQuartzServer(
    options =&gt; options.WaitForJobsToComplete = true,
    healthCheckTags: new[] { "ready" });</code></pre>
<p>For per-tenant health, write an <code>IHealthCheck</code> that injects <code>ISchedulerRepository</code> and checks the
schedulers you care about.</p>
<blockquote>
<p><strong>TIP</strong>  Quartz 4.x
Quartz 4.x adds <code>AddQuartzHealthChecks</code> on a scheduler's own builder. The check name defaults to
<code>quartz-scheduler-&lt;scheduler name&gt;</code>, so several can be registered side by side.</p>
</blockquote>
<p><strong>Traces</strong> come from <code>DiagnosticListener</code> and <code>Activity</code>, under the listener name <code>Quartz</code>. The tag
names are public constants on <code>Quartz.Logging.DiagnosticHeaders</code>:</p>
<table>
<thead>
<tr>
<th>Constant</th>
<th>Tag</th>
</tr>
</thead>
<tbody><tr>
<td><code>DiagnosticHeaders.SchedulerName</code></td>
<td><code>scheduler.name</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.SchedulerId</code></td>
<td><code>scheduler.id</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.FireInstanceId</code></td>
<td><code>fire.instance.id</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.TriggerGroup</code></td>
<td><code>trigger.group</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.TriggerName</code></td>
<td><code>trigger.name</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.JobGroup</code></td>
<td><code>job.group</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.JobName</code></td>
<td><code>job.name</code></td>
</tr>
<tr>
<td><code>DiagnosticHeaders.JobType</code></td>
<td><code>job.type</code></td>
</tr>
</tbody></table>
<p>Under scheduler-per-tenant the tenant is <code>scheduler.name</code>; under group-per-tenant it is <code>job.group</code>
and <code>trigger.group</code>. So make the group the raw tenant id, not a decorated string.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Cardinality
<code>job.name</code> and <code>trigger.name</code> are per job and per trigger. Combined with a tenant dimension, a backend
can end up with a series per tenant per trigger. Drop the name tags before they reach the backend
unless you need them.</p>
</blockquote>
<ul>
<li><strong>There are no metrics on 3.x.</strong> Quartz 3.x publishes no <code>Meter</code>, counters or histograms; the 4.x
<code>quartz.job.execution.*</code> instruments have no 3.x counterpart. Use traces and your own
instrumentation.</li>
<li><strong>Nothing puts the tenant into a logging scope.</strong> To tag every log line a job writes with its
tenant, open an <code>ILogger.BeginScope</code> yourself: in <code>Execute</code>, a job base class or a custom job
factory. <code>q.UseStructuredJobLogging()</code> and <code>q.UseStructuredTriggerLogging()</code> log Quartz's own history
entries with named parameters, but do not scope your job's logging.</li>
</ul>
<h2 id="limits">Limits</h2>
<p>What multi-tenant deployments ask of Quartz and do not get:</p>
<ul>
<li><strong>Execution limits are per node, not cluster-wide.</strong> Each group's running count is in memory on the
scheduler thread. Dividing the cap by the node count is the closest approximation, and it is wrong
whenever a node is down. For a cluster-aware control, use <a href="#/quartz-3.x/tutorial/node-affinity">node affinity</a>.</li>
<li><strong>There is no rate limiting.</strong> Execution limits cap <em>concurrency</em>, not throughput. "100 jobs an hour
per tenant" cannot be expressed in Quartz; build it in the job or in what the job calls.</li>
<li><strong>A starved group's triggers misfire; they do not queue.</strong> At its limit, a group's triggers are
skipped during acquisition and keep their original next fire time. If the starvation outlasts the
misfire threshold, the trigger's misfire instruction decides whether the occurrence is skipped or
rescheduled. Choose misfire instructions deliberately for triggers in limited groups.</li>
<li><strong>Job types are shared across schedulers.</strong> Job classes are resolved unkeyed from the one container,
so two schedulers cannot register different implementations of one job type. Prefer one job type
that reads its tenant from the firing; otherwise give each tenant its own job type.</li>
<li><strong>Nothing stops a job reaching another tenant's data.</strong> <code>IJobExecutionContext.Scheduler</code> gives the
running job the whole scheduler, with <code>DeleteJob</code>, <code>PauseTriggers</code> and <code>Clear</code>. There is no
group-scoped scheduler façade and no authorization hook. Group-per-tenant is a naming convention,
not an enforcement boundary. If tenant code must not reach across, use a process boundary.</li>
<li><strong>Dashboard authorization is per process, all or nothing.</strong> The Dashboard has one
<code>AuthorizationPolicy</code>, one <code>IDashboardAuthorizationFilter</code> and one <code>ReadOnly</code> flag. There is no
per-scheduler policy or scheduler-name claim check, though its selector lists every scheduler in the
repository. To keep tenants out of each other's schedulers, enforce it outside Quartz.</li>
<li><strong>A shut-down scheduler cannot be restarted.</strong> <code>Start()</code> then throws
<code>The Scheduler cannot be restarted after Shutdown() has been called.</code>, and every other operation
throws <code>The Scheduler has been Shutdown.</code>. Use <code>Standby()</code> / <code>Start()</code> to pause and resume. Shutdown
removes the scheduler from the repository, so a later <code>StdSchedulerFactory.GetScheduler()</code> builds a
new scheduler.</li>
<li><strong>A per-tenant thread pool costs.</strong> Under scheduler-per-tenant each tenant gets a scheduling loop
that wakes on its own idle timer, a thread pool, and, with a persistent store, a connection pool and
a cluster check-in. Fine for tens of tenants, not for thousands.</li>
</ul>
<h2 id="onboarding-a-tenant-while-the-process-runs">Onboarding a tenant while the process runs</h2>
<p>Under group-per-tenant, scheduling a job for a new group is an ordinary API call.</p>
<p>Under scheduler-per-tenant it is also possible, because 3.x does not bind scheduler construction to
the DI container. <code>AddQuartz</code> changes <code>IServiceCollection</code>, which is closed once the container is
built, but <code>StdSchedulerFactory</code> builds a scheduler from a <code>NameValueCollection</code> at any time:</p>
<pre data-lang="csharp"><code>NameValueCollection props = new()
{
    ["quartz.scheduler.instanceName"] = tenantId,
    ["quartz.threadPool.maxConcurrency"] = "5",
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
    ["quartz.jobStore.tablePrefix"] = "QRTZ_",
    ["quartz.jobStore.dataSource"] = "default",
    ["quartz.dataSource.default.connectionString"] = connectionStrings[tenantId],
    ["quartz.dataSource.default.provider"] = "SqlServer",
};

IScheduler scheduler = await new StdSchedulerFactory(props).GetScheduler();
await scheduler.Start();</code></pre>
<p><code>DirectSchedulerFactory.Instance.CreateScheduler(name, instanceId, threadPool, jobStore)</code> does the same
with hand-built parts and no property strings.</p>
<p>What you take on:</p>
<ul>
<li><strong>The repository split.</strong> Both routes bind into the static <code>SchedulerRepository.Instance</code>, not the
container's <code>ISchedulerRepository</code>, so the new scheduler is missing from
<code>ISchedulerRepository.LookupAll()</code> and the Dashboard. To fix it, subclass <code>StdSchedulerFactory</code> and
override <code>protected virtual ISchedulerRepository GetSchedulerRepository()</code> to return the container's
instance.</li>
<li><strong>Its lifetime.</strong> The hosted service enumerates named schedulers once at start; the host does not
start, stop or shut down a scheduler created later. Register an
<code>IHostApplicationLifetime.ApplicationStopping</code> callback, or an <code>IHostedService</code> of your own.</li>
<li><strong>Job resolution.</strong> A bare <code>StdSchedulerFactory</code> uses <code>PropertySettingJobFactory</code>, which activates
job types directly and needs a public parameterless constructor. For container-resolved jobs, set
<code>scheduler.JobFactory = new MicrosoftDependencyInjectionJobFactory(serviceProvider, options)</code> before
starting it.</li>
</ul>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/tenancy-patterns">Tenancy Patterns</a>: prior art, the deciding axes, anti-patterns</li>
<li><a href="#/quartz-3.x/packages/multiple-schedulers">Multiple Schedulers</a>: naming and keying schedulers</li>
<li><a href="#/quartz-3.x/tutorial/execution-groups">Execution Groups</a>: per-node thread limits</li>
<li><a href="#/quartz-3.x/tutorial/node-affinity">Node Affinity</a>: pinning triggers to nodes, persisted and cluster-aware</li>
<li><a href="#/quartz-3.x/tutorial/advanced-enterprise-features">Clustering</a>: what a shared database gives you</li>
<li><a href="#/quartz-3.x/packages/microsoft-di-integration">Microsoft DI Integration</a>: job factories and scopes</li>
</ul>
`
})
