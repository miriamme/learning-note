// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/more-about-jobs", {
  ko: `<p>작업 클래스에는 실제로 수행할 코드가 들어갑니다. <code>JobBuilder</code>로 만든 <code>JobDetail</code>은 해당 작업 인스턴스 하나의 설정을 보관합니다. 1강의 일정 등록 코드를 다시 살펴봅시다.</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("myJob", "group1")
    .Build();

// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(40))
        .RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);</code></pre>
<p>작업 클래스 <code>HelloJob</code>은 다음과 같습니다.</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync("HelloJob is executing.");
    }
}</code></pre>
<p>스케줄러에는 작업 클래스를 지정하는 <code>IJobDetail</code>이 전달됩니다. 스케줄러는 작업을 실행할 때마다 클래스의 새 인스턴스를 만들고 <code>Execute</code>를 호출합니다.</p>
<ul>
<li><code>AddQuartz</code>를 사용하면 서비스 컨테이너가 별도의 범위에서 인스턴스를 생성합니다. 작업 클래스는 생성자로 의존성을 주입받습니다.</li>
<li>작업 클래스의 필드에 상태를 보관하지 마세요. 실행이 끝나면 인스턴스도 사라집니다.</li>
<li>등록된 작업의 생성자로 특정 스케줄러에 속한 <code>IScheduler</code>, <code>ISchedulerFactory</code>, <code>IJobStore</code>, <code>IThreadPool</code>, <code>IOptions&lt;QuartzSchedulerOptions&gt;</code>를 받을 수 없습니다. 컨테이너는 어떤 스케줄러가 작업을 실행할지 모르므로 이런 생성자가 있으면 시작할 수 없습니다. <code>context.Scheduler</code>를 사용하세요. 작업 구성에 쓰이는 스케줄러 구성 요소에 대한 설명을 참고하세요. <a href="#/quartz-4.x/multi-tenancy#which-scheduler-s-parts-a-job-is-built-from">↗ 어떤 스케줄러의 작업이 내장되어 있습니다</a></li>
</ul>
<p>작업 인스턴스의 설정과 실행 사이에 유지해야 하는 상태는 모두 <code>JobDataMap</code>에 저장합니다.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p><code>JobDataMap</code>에는 작업을 실행할 때 읽을 수 있도록 직렬화 가능한 객체를 원하는 만큼 담을 수 있습니다. <code>IDictionary&lt;string, object?&gt;</code>를 구현하며 <code>GetString</code>, <code>GetInt</code>, <code>GetDateTimeOffset</code>, <code>Get&lt;T&gt;</code>, <code>TryGet&lt;T&gt;</code> 등 타입별 접근자는 확장 메서드입니다. 따라서 어떤 맵에서도 형 변환 없이 <code>map.GetString("key")</code>를 사용할 수 있습니다. <a href="#/quartz-4.x/tutorial/job-data-map">작업 데이터</a>에서는 접근자 전체 목록, <code>PutAsString</code> 변환 형식, 병합 규칙, 문자열 모드와 저장하면 안 되는 데이터를 다룹니다.</p>
<p>스케줄러에 작업을 추가하기 전에 맵에 데이터를 넣는 예입니다.</p>
<pre data-lang="csharp"><code>// define the job and tie it to our DumbJob class
IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
    .WithIdentity("myJob", "group1") // name "myJob", group "group1"
    .UsingJobData("jobSays", "Hello World!")
    .UsingJobData("myFloatValue", 3.141f)
    .Build();</code></pre>
<p>실행 중에 그것을 읽으십시오:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobKey key = context.JobDetail.Key;

        JobDataMap dataMap = context.JobDetail.JobDataMap;

        string? jobSays = dataMap.GetString("jobSays");
        float myFloatValue = dataMap.GetFloat("myFloatValue");

        await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
    }
}</code></pre>
<ul>
<li>persistent <code>JobStore</code>로 맵은 일관되게, 그래서 그 내용은 클래스 버전의 문제로 머리말을 붙입니다. Standard .NET 타입은 안전합니다. serialized 인스턴스가 호환성을 깰 수있는 클래스를 변경합니다.</li>
<li><code>AdoJobStore</code> 및 <code>JobDataMap</code>은 primitives 및 strings만 저장하는 모드로, 나중에 직렬화 문제를 규칙을 지정할 수 있습니다.</li>
<li>작업 클래스가 맵의 키와 같은 설정 가능한 속성이 있다면, 기본 <code>JobFactory</code>은 작업을 만들 때 설정한다. 사용자 정의 <code>JobFactory</code>은 기본적으로이하지 않습니다.</li>
</ul>
<h3 id="naming-the-property-instead-of-the-key">키 대신 속성을 Naming</h3>
<p>속성 중 하나에 대한 가치를 설정하려면, 그 열쇠 대신 속성을 이름을 지정하십시오. 속성을 부여하십시오.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public string JobSays { get; set; } = "";
    public float FloatValue { get; set; }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<p>속성의 이름이며, 속성의 유형은 다음과 같습니다.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
    .WithIdentity("myJob", "group1")
    .UsingJobData(j =&gt; j.JobSays, "Hello World!")
    .UsingJobData(j =&gt; j.FloatValue, 3.141f)
    .Build();</code></pre>
<ul>
<li>일반 <code>JobBuilder.Create&lt;DumbJob&gt;()</code>을 사용합니다. <code>JobBuilder&lt;DumbJob&gt;</code>를 반환합니다. <code>j</code>가 인가되는 것을 의미합니다. <code>JobBuilder.Create()</code>는 <code>IJob</code>를 위해 만들어졌으며, 이는 속성이 없습니다.</li>
<li>아무것도 즉시입니다. 표현은 읽기만, 결코 실행되지 않습니다.</li>
<li>속성은 읽기 쉽고 공개적으로 설정할 수 있어야 합니다. <code>{ private get; set; }</code>을 선언한 속성은 이름을 지정할 수 없습니다. 정규적인 getter를 제공합니다.</li>
</ul>
<p>실수는 무시되지 않습니다. 관련 작업의 속성은 컴파일되지 않습니다. 이들은 빌더가 실행될 때 거부됩니다.</p>
<ul>
<li>공공 세터가없는 속성</li>
<li><code>j =&gt; j.Something.Nested</code>과 같은 배열 된 경로</li>
<li>이 호텔은 다른 유형의 작업을 캐스팅에 의해 도달;</li>
<li>속성 유형으로 변환되지 않는 값, 또는 정보를 잃을 것;</li>
<li>한 가지를 붙일 수 없는 속성에 대한 <code>null</code>.</li>
</ul>
<p>대조적으로, 잘못 입력된 문자열 키는 아무것도 바인딩하고 기본으로 실행 작업을 나타낸다. 잘못된 유형 값은 침묵적으로 코어드이다.</p>
<p>이름만 지도에 도달하고, 일 공장은 그 이름에 의해 재산을, 첫번째 문자 위 케이스로 찾아냅니다. 빌더는 동일한 결과를 실행하고 속성을 거부하지 않습니다.</p>
<ul>
<li>이름이 낮은 케이스 문자로 시작되는 속성;</li>
<li>명시된 인터페이스 구현, 이는 작업 클래스에 공개되지 않습니다;</li>
<li><code>new</code> 회원과 같은 다른 유형의 속성에 해결하는 이름은 기본 속성을 숨깁니다.</li>
</ul>
<p>enum은 그 이름으로 저장되므로, persistent 저장소를 생존하고 맵에서 감지 할 수 있습니다. 그렇지 않으면 저장소은 모든 작업 데이터와 같이 값을 직렬화 할 수 있어야합니다.</p>
<p>Triggers는 <code>TriggerBuilder.Create&lt;DumbJob&gt;()</code>를 통해 동일한 방법을 일합니다, 그래서 1개의 일은 트리거 당 다른 입력을 가지고 갈 수 있습니다:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create&lt;DumbJob&gt;()
    .WithIdentity("myTrigger", "group1")
    .ForJob(job)
    .UsingJobData(j =&gt; j.JobSays, "Good evening!")
    .Build();</code></pre>
<p><code>ForJob(IJobDetail)</code> 또한 작업이 <code>DumbJob</code>임을 확인합니다. 작업의 유형을 알고있는 하나의 하중입니다.</p>
<p>Microsoft DI 통합의 구성자는 호출에서 작업 유형을 취합니다. <a href="#/quartz-4.x/packages/microsoft-di-integration">↗ Microsoft DI 통합</a></p>
<pre data-lang="csharp"><code>q.AddJob&lt;DumbJob&gt;(j =&gt; j.UsingJobData(x =&gt; x.JobSays, "Hello World!"));

q.ScheduleJob&lt;DumbJob&gt;(
    t =&gt; t.StartNow().UsingJobData(x =&gt; x.JobSays, "Good evening!"),
    j =&gt; j.WithIdentity("myJob"));

// a trigger added on its own names the job type it fires
q.AddTrigger&lt;DumbJob&gt;(t =&gt; t.ForJob(jobKey).UsingJobData(x =&gt; x.JobSays, "Good evening!"));</code></pre>
<p><code>AddTrigger</code> 타입의 인수가 untyped가 없는 타입의 인수가 없는 경우, name a job's type 을 호출하면 트리거 데이터를 입력합니다.</p>
<p>트리거의 <code>JobDataMap</code>은 여러 트리거에 의해 사용에 저장 된 작업을 각에서 다른 입력을합니다. 실행 중 <code>context.MergedJobDataMap</code>는 트리거의 <code>JobDetail</code>의지도를 병합합니다. 트리거의 값은 <code>JobDetail</code>의 동일한 이름 값을 무시합니다.</p>
<p>합병 된지도를 읽으십시오:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobKey key = context.JobDetail.Key;

        JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

        string? jobSays = dataMap.GetString("jobSays");
        float myFloatValue = dataMap.GetFloat("myFloatValue");
        IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"]!;
        state.Add(DateTimeOffset.UtcNow);

        await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
    }
}</code></pre>
<p>또는 <code>JobFactory</code> 값을 속성으로 설정하십시오.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public string JobSays { private get; set; } = "";
    public float FloatValue { private get; set; }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobKey key = context.JobDetail.Key;

        JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

        IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"]!;
        state.Add(DateTimeOffset.UtcNow);

        await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + JobSays + ", and val is: " + FloatValue);
    }
}</code></pre>
<h2 id="job-instances">"Instances" 구인</h2>
<p>한 가지 작업 클래스는 스케줄러의 많은 일 정의 (<code>JobDetails</code>), 각각의 자신의 속성과 <code>JobDataMap</code>. 예를 들어 <code>SalesReportJob</code> 클래스는 <code>JobDataMap</code>의 판매 사람의 이름을 읽을 수 있으며 두 가지 정의, "<code>SalesReportForJoe</code>" 및 "<code>SalesReportForMike</code>", "Joe"및 "Mike"로 저장됩니다.</p>
<p>트리거 불 때, 그것의 <code>JobDetail</code>는 적재되고 일 종류는 스케줄러의 JobFactory를 통해서 즉각적으로 입니다. <code>MicrosoftDependencyInjectionJobFactory</code>인 <code>AddQuartz</code>의 밑에:</p>
<ol>
<li>서비스 범위를 엽니다.</li>
<li>컨테이너에서 작업 유형을 해결, constructor 주입;</li>
<li>합병 <code>JobDataMap</code>의 이름 일치 키가 있는 작업의 속성을 설정합니다.</li>
<li>실행가 종료될 때 범위를 분해하므로 범위 <code>DbContext</code>은 한 실행에 속합니다.</li>
</ol>
<p>이 문서에 사용되는 용어:</p>
<table>
<thead>
<tr>
<th>용어</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td>작업, 작업 정의, <code>JobDetail</code> 인스턴스</td>
<td><code>JobDetail</code> 저장</td>
</tr>
<tr>
<td>작업 인스턴스, 작업 정의의 인스턴스</td>
<td>하나의 실행 작업</td>
</tr>
<tr>
<td>작업 유형</td>
<td><code>IJob</code>을 구현하는 클래스</td>
</tr>
</tbody></table>
<h2 id="jobfactory">JobFactory</h2>
<p>스케줄러의 <code>JobFactory</code>는 트리거 실행가 발생했을 때 작업을 즉시합니다.</p>
<table>
<thead>
<tr>
<th>공장 설명</th>
<th>사용</th>
</tr>
</thead>
<tbody><tr>
<td><code>MicrosoftDependencyInjectionJobFactory</code></td>
<td><code>AddQuartz</code>과 <code>QuartzSchedulerBuilder</code> 이하 (이제 컨테이너를 구축하는)</td>
</tr>
<tr>
<td><code>SimpleJobFactory</code></td>
<td>어떤 콘테이너도 없이 건설된 스케줄러에 의하여; 기본값 공장의 기초</td>
</tr>
</tbody></table>
<p><code>SimpleJobFactory</code>은 매개 변수가 없는 생성기를 통해 입력을 활성화하고 작업 데이터에서 속성을 설정합니다.</p>
<p>작업이 또 다른 방식으로 구축되어야 할 때 자신의 <code>IJobFactory</code>을 작성하십시오. 10 종의 용기, proxied 또는 실행 시간에 존재하는 무언가를 넣으십시오.</p>
<ul>
<li>스케줄러가 구성되는 곳을 설정하십시오: <code>q.UseJobFactory&lt;MyJobFactory&gt;()</code> 또는 <code>q.UseJobFactory(new MyJobFactory())</code>.</li>
<li>그 스케줄러의 작업 유형은 컨테이너에 등록되지 않습니다, 그래서 <code>ValidateOnBuild</code>은 그들을 검사하지 않습니다. <code>MicrosoftDependencyInjectionJobFactory</code>에서 파생 된 공장은 모두 유지.</li>
<li>컨테이너 공장을 유지하고 단지 범위에 추가, 대신 <code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt; …)</code>을 사용.</li>
<li>공장 <code>JobScope</code>을 반환 : 작업, 플러스 선택 opaque <code>State</code> Quartz는 <code>ReturnJob</code>로 돌아갑니다. 어떤 공장을 모두 넣으십시오. 이 작업을 구축하기 위해 할당 된 의존성 주입 범위, 연결, 10 개의 컨텍스트.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>는 Microsoft Dependency 주입과 통합을 위한 붙박이 지원이, 당신이 다른 IoC 콘테이너를 사용하도록 돕습니다. <a href="#/quartz-4.x/packages/microsoft-di-integration">↗ Microsoft DI 통합</a></p>
</blockquote>
<h2 id="job-state-and-concurrency">Job State 및 Concurrency</h2>
<p>일 클래스 제어 상태 및 통화에 두 개의 속성. 둘 다 클래스의 인스턴스가 아닌 작업 정의 (<code>JobDetail</code>)에 적용. 그들은 그들이 쓴 방법을 변경하기 때문에 클래스에 앉아.</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td><code>[DisallowConcurrentExecution]</code></td>
<td>동일한 <code>JobDetail</code>의 두 가지 실행이 한 번에 실행되지 않습니다.</td>
</tr>
<tr>
<td><code>[PersistJobDataAfterExecution]</code></td>
<td><code>Execute</code>이 완료되면 <code>JobExecutionException</code>로 저장 된 <code>JobDataMap</code>가 업데이트되므로 다음 실행은 새로운 값을 볼 수 있습니다.</td>
</tr>
</tbody></table>
<p><code>[DisallowConcurrentExecution]</code> "<code>SalesReportJob</code>"에서는 한 번에 "<code>SalesReportForJoe</code>"만 실행되지만 "<code>SalesReportForMike</code>"로 동시 실행할 수 있습니다.</p>
<p>클러스터화된 지속성 저장소를 통해 모든 노드를 통해 저장합니다. in-memory 저장소과 노드는 아무것도 공유하므로, 각 작업은 동시에 실행할 수 있습니다. 대신 트리거 당 결정하려면, overlap 정책을 사용하십시오. <a href="#/best-practices#disallowconcurrentexecution-bounds-one-job-key">↗ DisallowConcurrentExecution을 하나의 작업 키에 바인딩합니다</a> <a href="#/quartz-4.x/how-tos/overlap-policy">↗ 중복 실행 정책</a></p>
<p><code>[PersistJobDataAfterExecution]</code>을 사용한다면 <code>[DisallowConcurrentExecution]</code>도 사용합니다. 그렇지 않으면 두 개의 동시 실행이 그 데이터가 저장되어 집니다.</p>
<h2 id="other-attributes-of-jobs">기타 작업의 특성</h2>
<table>
<thead>
<tr>
<th>속성</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td><code>Durability</code></td>
<td>비 튼튼한 작업은 한 번 활성화 트리거가 관련되지 않습니다.</td>
</tr>
<tr>
<td><code>RequestsRecovery</code></td>
<td>하드 폐쇄 (공정 충돌, 기계 꺼짐) 동안 실행하는 작업은 스케줄러가 <code>JobExecutionContext.Recovering</code> true로 다시 시작될 때 재 컴파일됩니다.</td>
</tr>
</tbody></table>
<p>작업 저장소는 스케줄러가 시작될 때까지 중단된 실행을 기억하고 복구합니다. <code>AddJob</code>/<code>AddTrigger</code> 등록을 재 승인하면서, 그 후속에 트리거를 재 승인하여 시작을 유지하십시오. 트리거를 잊을 수 없습니다.</p>
<h2 id="a-jobdetail-of-your-own"><code>JobDetail</code>을 자신의</h2>
<p><code>JobBuilder</code>는 Quartz의 자신의 <code>IJobDetail</code>를 구축, 거의 모든 애플리케이션 원. 정의로 너의 것을 수행하기 위해 (제 10, 상관 관계 ID), <code>IJobDetail</code>를 구현한다. Quartz 모든 것은 세부 사항의 요청은 인터페이스에 있습니다.</p>
<pre data-lang="csharp"><code>public sealed class TenantJobDetail : IJobDetail
{
    public TenantJobDetail(JobKey key, JobType jobType, string tenant, JobDataMap? jobDataMap = null)
    {
        Key = key;
        JobType = jobType;
        Tenant = tenant;
        JobDataMap = jobDataMap ?? new JobDataMap();
    }

    public string Tenant { get; }

    public JobKey Key { get; }
    public string Description =&gt; $"jobs for {Tenant}";
    public JobType JobType { get; }
    public JobDataMap JobDataMap { get; }
    public bool Durable =&gt; true;
    public bool PersistJobDataAfterExecution =&gt; true;
    public bool ConcurrentExecutionDisallowed =&gt; true;
    public bool RequestsRecovery =&gt; false;

    // How a job store re-stores the data a [PersistJobDataAfterExecution] job left behind: it asks the
    // detail for a copy of itself rather than building one, which it could only do as Quartz's own type.
    public IJobDetail WithJobData(JobDataMap jobDataMap)
        =&gt; new TenantJobDetail(Key, JobType, Tenant, jobDataMap);

    public IJobDetail Clone()
        =&gt; new TenantJobDetail(Key, JobType, Tenant, new JobDataMap(JobDataMap));
}</code></pre>
<blockquote class="warn">
<p>얼마나 멀리 여행 <code>RAMJobStore</code>을 통해 자신의 라운드 스트립의 세부 사항을 여행, 그것은 주어진된 인스턴스를 보유하고 그들의 복제를 반환. 데이터로 세부 사항을 유지하는 저장소 또는 운송을 살아남지 않습니다. ADO.NET 작업 저장소는 <code>QRTZ_JOB_DETAILS</code>의 열을 작성하고 <code>JobBuilder</code>를 통해 모든 세부 사항을 재구성하고, HTTP 클라이언트는 와이어 페이로드에서 하나를 재건축합니다. Quartz의 자체 구현을 모두 반환합니다. 회원이 잃어버린 것을 넘어 어떤 유형이 나옵니다. <code>JobDataMap</code>에 넣어하면 다시 와서.</p>
</blockquote>
<p><code>detail.GetJobBuilder()</code>은 인터페이스에 확장 방법이므로 자신의 세부 사항에 작동하지만 빌드는 Quartz의 <code>IJobDetail</code>입니다. <code>WithJobData</code>을 사용하여 자신의 세부 사항 및 <code>Clone()</code>의 데이터를 다양한 형식으로 사용하십시오.</p>
<h2 id="trimming">트리밍</h2>
<p>Quartz 패키지는 <code>IsTrimmable</code> 표시되며 <code>IsAotCompatible</code> 선언합니다. <code>PublishTrimmed</code> 또는 <code>PublishAot</code>로 앱을 게시하고 실행 시간없이 시작되는 실행 가능한 실행을 얻을 수 있습니다.</p>
<table>
<thead>
<tr>
<th>저장소</th>
<th>당신이 무엇</th>
</tr>
</thead>
<tbody><tr>
<td>in-memory</td>
<td>아무것도</td>
</tr>
<tr>
<td>지속적</td>
<td>드라이버의 <code>DbProviderFactory</code>을 가진 데이터베이스를 등록하여 이름을 지어주고, 시리얼화기에 자신의 작업 데이터 값 유형을 선언합니다.</td>
</tr>
</tbody></table>
<p>저장소는 스케줄러를 모두 게시하고 모든 풀 요청에 Windows, Linux 및 macOS에서 실제 SQLite 저장소를 실행합니다.</p>
<p>문자열로 도착하는 작업 유형 - <code>JOB_CLASS_NAME</code> 열 ADO.NET 저장소는 다시 읽고, 일정 파일, HTTP 요청 몸 — 코드를 등록 한 유형에서 해결, 트리머 문자열을 따를 수 없기 때문에. <code>AddJob&lt;TJob&gt;()</code> 또는 <code>AddJobType&lt;TJob&gt;()</code>로 작업 유형 등록은 모든 작업에 대한 트림 애플리케이션이 실행되는 것입니다. 이름 등록은 등록되지 않습니다. 구성 요소가 트리밍 아래에 거부되는 평평한 <code>quartz.*</code> 열쇠, 그리고 아무것도 발송된 집합에서 억제됩니다. 출판 트림 및 Native AOT을 참조하여 각 패키지 주장, 게시 보고서를 읽는 방법, 그리고 전체 조리법.</p>
<h2 id="jobexecutionexception">JobExecutionException</h2>
<p><code>IJob.Execute(..)</code>만 예외는 <code>JobExecutionException</code>이므로, <code>Execute</code>의 몸체를 시도해 볼 수 있습니다. 스케줄러의 예외는 정수 전용 속성입니다.</p>
<pre data-lang="csharp"><code>catch (Exception ex)
{
    // ask the scheduler to run this fire again with the same context
    throw new JobExecutionException(ex) { RefireImmediately = true };
}</code></pre>
<table>
<thead>
<tr>
<th>속성</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td><code>RefireImmediately</code></td>
<td>이 실행을 다시 동일한 상황에 실행</td>
</tr>
<tr>
<td><code>UnscheduleFiringTrigger</code></td>
<td>작업을 불이 켜지 않는 트리거는 다시 불이 켜지지 않습니다.</td>
</tr>
<tr>
<td><code>UnscheduleAllTriggers</code></td>
<td>다시 작업의 트리거</td>
</tr>
</tbody></table>
<p><code>RefireImmediately</code>이 설정되면, unschedule 플래그가 무시됩니다.</p>
`,
  en: `<p>A job class holds the code that does the work. The <code>JobDetail</code>, built with <code>JobBuilder</code>, holds the
settings of one instance of that job. The scheduling code from Lesson 1:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
    .WithIdentity("myJob", "group1")
    .Build();

// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("myTrigger", "group1")
    .StartNow()
    .WithSimpleSchedule(x =&gt; x
        .WithInterval(TimeSpan.FromSeconds(40))
        .RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);</code></pre>
<p>and the job class <code>HelloJob</code>:</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        await Console.Out.WriteLineAsync("HelloJob is executing.");
    }
}</code></pre>
<p>The scheduler is given an <code>IJobDetail</code> that names the job's class. Every time it runs the job, it creates a
new instance of the class and calls <code>Execute</code>.</p>
<ul>
<li>Under <code>AddQuartz</code> the instance comes from the service container, in its own scope, so the job takes its
dependencies through its constructor.</li>
<li>Do not keep state in fields on the job class. The instance is gone when the fire ends.</li>
<li>A registered job may not take a part that belongs to one scheduler by constructor: <code>IScheduler</code>,
<code>ISchedulerFactory</code>, <code>IJobStore</code>, <code>IThreadPool</code> or <code>IOptions&lt;QuartzSchedulerOptions&gt;</code>. The container
does not know which scheduler is firing the job, so startup refuses such a constructor. Use
<code>context.Scheduler</code>; see
<a href="#/quartz-4.x/multi-tenancy#which-scheduler-s-parts-a-job-is-built-from">which scheduler's parts a job is built from</a>.</li>
</ul>
<p>Configuration for a job instance, and state kept between executions, both go in the <code>JobDataMap</code>.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p>The <code>JobDataMap</code> holds any number of (serializable) objects for the job to read when it runs. It
implements <code>IDictionary&lt;string, object?&gt;</code>. Typed accessors (<code>GetString</code>, <code>GetInt</code>, <code>GetDateTimeOffset</code>,
<code>Get&lt;T&gt;</code>, <code>TryGet&lt;T&gt;</code> and the rest) are extension methods, so <code>map.GetString("key")</code> works on any map
without a cast. <a href="#/quartz-4.x/tutorial/job-data-map">Job Data</a> has every accessor, the <code>PutAsString</code> round-trip formats, the
merge rules, string-mode storage, and what does not belong in job data.</p>
<p>Putting data into the map before adding the job to the scheduler:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our DumbJob class
IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
    .WithIdentity("myJob", "group1") // name "myJob", group "group1"
    .UsingJobData("jobSays", "Hello World!")
    .UsingJobData("myFloatValue", 3.141f)
    .Build();</code></pre>
<p>Reading it during execution:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobKey key = context.JobDetail.Key;

        JobDataMap dataMap = context.JobDetail.JobDataMap;

        string? jobSays = dataMap.GetString("jobSays");
        float myFloatValue = dataMap.GetFloat("myFloatValue");

        await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
    }
}</code></pre>
<ul>
<li>With a persistent JobStore the map is serialized, so its contents are prone to class-versioning
problems. Standard .NET types are safe; changing a class that has serialized instances can break
compatibility.</li>
<li>AdoJobStore and <code>JobDataMap</code> can be put in a mode that stores only primitives and strings, which rules
out later serialization problems.</li>
<li>If the job class has settable properties named like keys in the map, the default JobFactory sets them
when it creates the job. A custom JobFactory does not do this by default.</li>
</ul>
<h3 id="naming-the-property-instead-of-the-key">Naming the property instead of the key</h3>
<p>To set a value meant for one of those properties, name the property instead of spelling its key. Given
the properties:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public string JobSays { get; set; } = "";
    public float FloatValue { get; set; }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default) =&gt; default;
}</code></pre>
<p>the key is the property's name, and the value must be of the property's type:</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
    .WithIdentity("myJob", "group1")
    .UsingJobData(j =&gt; j.JobSays, "Hello World!")
    .UsingJobData(j =&gt; j.FloatValue, 3.141f)
    .Build();</code></pre>
<ul>
<li>Use the generic <code>JobBuilder.Create&lt;DumbJob&gt;()</code>. It returns a <code>JobBuilder&lt;DumbJob&gt;</code>, which is what lets
<code>j</code> be inferred; <code>JobBuilder.Create()</code> builds for <code>IJob</code>, which has no properties to name.</li>
<li>Nothing is instantiated. The expression is only read, never run.</li>
<li>The property must be readable and publicly settable. A property declared <code>{ private get; set; }</code> cannot
be named; give it an ordinary getter.</li>
</ul>
<p>Mistakes fail instead of being ignored. A property of an unrelated job does not compile. These are
rejected when the builder runs:</p>
<ul>
<li>a property with no public setter;</li>
<li>a nested path such as <code>j =&gt; j.Something.Nested</code>;</li>
<li>a property reached by casting the job to another type;</li>
<li>a value that will not convert to the property's type, or would lose information doing so;</li>
<li>a <code>null</code> for a property that cannot hold one.</li>
</ul>
<p>By contrast, a mistyped string key binds to nothing and leaves the job running with its defaults, and a
wrong-typed value is silently coerced.</p>
<p>Only a name reaches the map, and the job factory finds the property by that name, with the first
character upper-cased. The builder runs the same lookup and rejects a property it does not arrive back
at:</p>
<ul>
<li>a property whose name starts with a lower-case letter;</li>
<li>an explicit interface implementation, which is not public on the job class;</li>
<li>a name that resolves to a different property of another type, such as a <code>new</code> member hiding a base
property.</li>
</ul>
<p>An enum is stored as its name, so it survives a persistent store and reads sensibly in the map. Otherwise
the store must be able to serialize the value, as with any job data.</p>
<p>Triggers work the same way through <code>TriggerBuilder.Create&lt;DumbJob&gt;()</code>, so one job can take different
inputs per trigger:</p>
<pre data-lang="csharp"><code>ITrigger trigger = TriggerBuilder.Create&lt;DumbJob&gt;()
    .WithIdentity("myTrigger", "group1")
    .ForJob(job)
    .UsingJobData(j =&gt; j.JobSays, "Good evening!")
    .Build();</code></pre>
<p><code>ForJob(IJobDetail)</code> also checks that the job is a <code>DumbJob</code>; it is the one overload that knows the job's
type.</p>
<p>The configurators in the <a href="#/quartz-4.x/packages/microsoft-di-integration">Microsoft DI integration</a> take the job
type from the call:</p>
<pre data-lang="csharp"><code>q.AddJob&lt;DumbJob&gt;(j =&gt; j.UsingJobData(x =&gt; x.JobSays, "Hello World!"));

q.ScheduleJob&lt;DumbJob&gt;(
    t =&gt; t.StartNow().UsingJobData(x =&gt; x.JobSays, "Good evening!"),
    j =&gt; j.WithIdentity("myJob"));

// a trigger added on its own names the job type it fires
q.AddTrigger&lt;DumbJob&gt;(t =&gt; t.ForJob(jobKey).UsingJobData(x =&gt; x.JobSays, "Good evening!"));</code></pre>
<p><code>AddTrigger</code> without a type argument is untyped and has no properties to name. Name the job's type when
you want typed trigger data.</p>
<p>A trigger's <code>JobDataMap</code> lets a job stored for use by several triggers take different inputs from each.
During execution, <code>context.MergedJobDataMap</code> merges the JobDetail's map with the trigger's; the trigger's
values override same-named values from the JobDetail.</p>
<p>Reading the merged map:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobKey key = context.JobDetail.Key;

        JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

        string? jobSays = dataMap.GetString("jobSays");
        float myFloatValue = dataMap.GetFloat("myFloatValue");
        IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"]!;
        state.Add(DateTimeOffset.UtcNow);

        await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
    }
}</code></pre>
<p>Or let the JobFactory set the values as properties:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public string JobSays { private get; set; } = "";
    public float FloatValue { private get; set; }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        JobKey key = context.JobDetail.Key;

        JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

        IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"]!;
        state.Add(DateTimeOffset.UtcNow);

        await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + JobSays + ", and val is: " + FloatValue);
    }
}</code></pre>
<h2 id="job-instances">Job "Instances"</h2>
<p>One job class can have many job definitions (JobDetails) in the scheduler, each with its own properties
and <code>JobDataMap</code>. For example, a <code>SalesReportJob</code> class can read the sales person's name from its
<code>JobDataMap</code> and be stored as two definitions, "SalesReportForJoe" and "SalesReportForMike", with "Joe"
and "Mike" in their maps.</p>
<p>When a trigger fires, its JobDetail is loaded and the job class is instantiated through the scheduler's
JobFactory. Under <code>AddQuartz</code> that is <code>MicrosoftDependencyInjectionJobFactory</code>, which:</p>
<ol>
<li>opens a service scope;</li>
<li>resolves the job type from the container, with constructor injection;</li>
<li>sets the job's properties whose names match keys in the merged <code>JobDataMap</code>;</li>
<li>disposes the scope when the fire ends, so a scoped <code>DbContext</code> belongs to one execution.</li>
</ol>
<p>Terms used in this documentation:</p>
<table>
<thead>
<tr>
<th>Term</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>job, job definition, JobDetail instance</td>
<td>a stored JobDetail</td>
</tr>
<tr>
<td>job instance, instance of a job definition</td>
<td>one executing job</td>
</tr>
<tr>
<td>job type</td>
<td>the class implementing <code>IJob</code></td>
</tr>
</tbody></table>
<h2 id="jobfactory">JobFactory</h2>
<p>The scheduler's JobFactory instantiates the job when a trigger fires.</p>
<table>
<thead>
<tr>
<th>Factory</th>
<th>Used</th>
</tr>
</thead>
<tbody><tr>
<td><code>MicrosoftDependencyInjectionJobFactory</code></td>
<td>by default, under <code>AddQuartz</code> and under <code>QuartzSchedulerBuilder</code> (which builds its own container)</td>
</tr>
<tr>
<td><code>SimpleJobFactory</code></td>
<td>by a scheduler built without any container; the base of the default factory</td>
</tr>
</tbody></table>
<p><code>SimpleJobFactory</code> activates the type through its parameterless constructor and sets properties from the
job data.</p>
<p>Write your own <code>IJobFactory</code> when a job must be built another way: resolved from a tenant's container,
proxied, or handed something that only exists at fire time.</p>
<ul>
<li>Set it where the scheduler is configured: <code>q.UseJobFactory&lt;MyJobFactory&gt;()</code> or
<code>q.UseJobFactory(new MyJobFactory())</code>.</li>
<li>That scheduler's job types are not registered with the container, so <code>ValidateOnBuild</code> does not check
them. A factory derived from <code>MicrosoftDependencyInjectionJobFactory</code> keeps both.</li>
<li>To keep the container factory and only add to the scope it opens, use
<code>q.ConfigureJobScope((scope, bundle, scheduler) =&gt; …)</code> instead.</li>
<li>A factory returns a <code>JobScope</code>: the job, plus an optional opaque <code>State</code> that Quartz passes back to
<code>ReturnJob</code> when the job finishes. Put anything the factory allocated to build the job there: a
dependency injection scope, a connection, a tenant context.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
There's <a href="#/quartz-4.x/packages/microsoft-di-integration">built-in support for integrating with Microsoft Dependency Injection</a>, which in
turn lets you use other IoC containers.</p>
</blockquote>
<h2 id="job-state-and-concurrency">Job State and Concurrency</h2>
<p>Two attributes on the job class control state and concurrency. Both apply to a job definition
(JobDetail), not to instances of the class. They sit on the class because they change how it is written.</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>[DisallowConcurrentExecution]</code></td>
<td>no two executions of the same JobDetail run at once</td>
</tr>
<tr>
<td><code>[PersistJobDataAfterExecution]</code></td>
<td>after <code>Execute</code> completes, even with a <code>JobExecutionException</code>, the stored <code>JobDataMap</code> is updated, so the next execution sees the new values</td>
</tr>
</tbody></table>
<p>With <code>[DisallowConcurrentExecution]</code> on "SalesReportJob", only one "SalesReportForJoe" runs at a time, but
it can run concurrently with "SalesReportForMike".</p>
<p>With a clustered persistent store this holds
<a href="#/best-practices#disallowconcurrentexecution-bounds-one-job-key">across every node</a>. Nodes with
in-memory stores share nothing, so each can run the job at the same time. To decide per trigger instead,
use an <a href="#/quartz-4.x/how-tos/overlap-policy">overlap policy</a>.</p>
<p>If you use <code>[PersistJobDataAfterExecution]</code>, also use <code>[DisallowConcurrentExecution]</code>. Otherwise two
concurrent executions race over which data is left stored.</p>
<h2 id="other-attributes-of-jobs">Other Attributes Of Jobs</h2>
<table>
<thead>
<tr>
<th>Property</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>Durability</code></td>
<td>a non-durable job is deleted once no active trigger is associated with it</td>
</tr>
<tr>
<td><code>RequestsRecovery</code></td>
<td>a job executing during a hard shutdown (process crash, machine off) is re-executed when the scheduler starts again, with <code>JobExecutionContext.Recovering</code> true</td>
</tr>
</tbody></table>
<p>The job store remembers an interrupted execution until the scheduler starts and recovers it.
Rescheduling its trigger in the meantime, as re-applying your <code>AddJob</code>/<code>AddTrigger</code> registrations on
startup does, keeps it. Unscheduling the trigger forgets it.</p>
<h2 id="a-jobdetail-of-your-own">A JobDetail of your own</h2>
<p><code>JobBuilder</code> builds Quartz's own <code>IJobDetail</code>, which almost every application wants. To carry something
of yours with the definition (a tenant, a correlation id), implement <code>IJobDetail</code>. Everything Quartz asks
of a detail is on the interface:</p>
<pre data-lang="csharp"><code>public sealed class TenantJobDetail : IJobDetail
{
    public TenantJobDetail(JobKey key, JobType jobType, string tenant, JobDataMap? jobDataMap = null)
    {
        Key = key;
        JobType = jobType;
        Tenant = tenant;
        JobDataMap = jobDataMap ?? new JobDataMap();
    }

    public string Tenant { get; }

    public JobKey Key { get; }
    public string Description =&gt; $"jobs for {Tenant}";
    public JobType JobType { get; }
    public JobDataMap JobDataMap { get; }
    public bool Durable =&gt; true;
    public bool PersistJobDataAfterExecution =&gt; true;
    public bool ConcurrentExecutionDisallowed =&gt; true;
    public bool RequestsRecovery =&gt; false;

    // How a job store re-stores the data a [PersistJobDataAfterExecution] job left behind: it asks the
    // detail for a copy of itself rather than building one, which it could only do as Quartz's own type.
    public IJobDetail WithJobData(JobDataMap jobDataMap)
        =&gt; new TenantJobDetail(Key, JobType, Tenant, jobDataMap);

    public IJobDetail Clone()
        =&gt; new TenantJobDetail(Key, JobType, Tenant, new JobDataMap(JobDataMap));
}</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  How far it travels
A detail of your own round-trips through <code>RAMJobStore</code>, which holds the instances it is given and returns
clones of them. It does not survive a store or transport that keeps a detail as data. The ADO.NET job
store writes the columns of <code>QRTZ_JOB_DETAILS</code> and rebuilds every detail through <code>JobBuilder</code>, and the
HTTP client rebuilds one from its wire payload; both return Quartz's own implementation. Anything your
type carries beyond the members above is lost. Put it in the <code>JobDataMap</code> if it has to come back.</p>
</blockquote>
<p><code>detail.GetJobBuilder()</code> is an extension method over the interface, so it works on your own detail too,
but what it builds is Quartz's <code>IJobDetail</code>. Use <code>WithJobData</code> to vary the data of your own detail, and
<code>Clone()</code> to copy it.</p>
<h2 id="trimming">Trimming</h2>
<p>The <code>Quartz</code> package is marked <code>IsTrimmable</code> and declares <code>IsAotCompatible</code>. An application can publish
with <code>PublishTrimmed</code> or <code>PublishAot</code> and get an executable that starts without a runtime installed.</p>
<table>
<thead>
<tr>
<th>Store</th>
<th>What you do</th>
</tr>
</thead>
<tbody><tr>
<td>in-memory</td>
<td>nothing</td>
</tr>
<tr>
<td>persistent</td>
<td>register the database with the driver's <code>DbProviderFactory</code> rather than its name, and declare your own job-data value types to the serializer</td>
</tr>
</tbody></table>
<p>The repository publishes a scheduler both ways and runs it over a real SQLite store on Windows, Linux and
macOS on every pull request.</p>
<p>A job type that arrives as a string — the <code>JOB_CLASS_NAME</code> column an ADO.NET store reads back, a schedule
file, an HTTP request body — resolves from the types registered in code, because a trimmer cannot follow a
string. Registering job types with <code>AddJob&lt;TJob&gt;()</code> or <code>AddJobType&lt;TJob&gt;()</code> is what a trimmed application
does for every job it runs; a name nothing registered is refused naming the registration. The flat
<code>quartz.*</code> keys that name a component are refused under trimming, and nothing is suppressed in the
shipped assembly. See
<strong><a href="#/quartz-4.x/how-tos/trimming-and-native-aot">Publishing Trimmed and Native AOT</a></strong> for what each package
claims, how to read what a publish reports, and the full recipe.</p>
<h2 id="jobexecutionexception">JobExecutionException</h2>
<p>The only exception <code>IJob.Execute(..)</code> should throw is <code>JobExecutionException</code>, so wrap the body of
<code>Execute</code> in a try-catch. The exception's directives to the scheduler are init-only properties:</p>
<pre data-lang="csharp"><code>catch (Exception ex)
{
    // ask the scheduler to run this fire again with the same context
    throw new JobExecutionException(ex) { RefireImmediately = true };
}</code></pre>
<table>
<thead>
<tr>
<th>Property</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>RefireImmediately</code></td>
<td>runs this fire again with the same context</td>
</tr>
<tr>
<td><code>UnscheduleFiringTrigger</code></td>
<td>the trigger that fired the job does not fire again</td>
</tr>
<tr>
<td><code>UnscheduleAllTriggers</code></td>
<td>no trigger of the job fires again</td>
</tr>
</tbody></table>
<p>When <code>RefireImmediately</code> is set, the unschedule flags are ignored.</p>
`
})
