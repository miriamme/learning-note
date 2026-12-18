// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/configuration-resource-usage-and-scheduler-factory", {
  ko: `<p>스케줄러는 스레드 풀, 작업 저장소, 필요한 데이터 소스, 그리고 자체 설정에서 조립됩니다. 서비스 용기는 함께 넣는다. <code>AddQuartz</code>은 당신이 그들을 선택하는 곳입니다.</p>
<table>
<thead>
<tr>
<th>구성 요소</th>
<th>관련 제품</th>
</tr>
</thead>
<tbody><tr>
<td>스레드 풀</td>
<td><code>q.UseDefaultThreadPool(20)</code>, 또는 <code>q.UseThreadPool&lt;T&gt;()</code>를 자신의 것에</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/job-stores">작업 저장소</a> (Job Stores)</td>
<td><code>q.UseInMemoryStore()</code> 또는 <code>q.UsePersistentStore(…)</code></td>
</tr>
<tr>
<td>데이터 소스를 설명합니다. persistent 저장소.</td>
<td>동일한 <code>UsePersistentStore</code> 통화</td>
</tr>
<tr>
<td>스케줄러: 이름, ID, idle 대기 시간, 일괄 처리</td>
<td><code>q.ConfigureScheduler(options =&gt; …)</code></td>
</tr>
</tbody></table>
<p><code>DefaultThreadPool</code>은 CLR의 관리 스레드 풀에서 작업으로 작업 작업을 실행합니다. 그 한 설정, <code>MaxConcurrency</code>, 한 번에 노드가 실행되는 방법을 제한합니다. <a href="https://learn.microsoft.com/dotnet/standard/threading/the-managed-thread-pool">↗ the CLR's managed thread pool</a></p>
<p>모든 옵션은 유형과 평면 맞춤법 모두에서 구성 참조에 있습니다. <a href="#/quartz-4.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<h2 id="building-a-scheduler-without-a-container">컨테이너없이 스케줄러를 구축하는 설명입니다</h2>
<p>호스트가 없는 애플리케이션( 콘솔 애플리케이션, 테스트)는 <code>QuartzSchedulerBuilder</code>과 스케줄러를 구축합니다. <code>Create</code> 콜백은 컨테이너에 <code>AddQuartz</code> 콜백이 만들어져서 그 자체를 만들어서 동일한 구성이 모두에서 작동합니다.</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(options =&gt; options.InstanceName = "reporting")
        .UseDefaultThreadPool(maxConcurrency: 10)
        .UseInMemoryStore())
    .BuildScheduler();</code></pre>
<p>모든 구성 방법은 빌더를 반환하므로 전체 것은 한 가지 표현입니다. 아무것도 자체에서 시작: 호스팅 서비스없이, 당신은 시작 및 스케줄러를 종료.</p>
<p>호스트가 <code>Build()</code> versus <code>BuildScheduler()</code>를 커버하지 않고 Scheduler를 구축하고 컨테이너, 지속적이고 클러스터화된 독립 스케줄러의 처리, 컨테이너 첫 번째 경로가 추가되는 것을. <a href="#/quartz-4.x/tutorial/standalone-scheduler">↗ 호스트 없이 스케줄러 만들기</a></p>
<h2 id="configuring-from-properties">속성에서 구성</h2>
<p>스케줄러는 플랫 <code>quartz.*</code> 속성 (<code>NameValueCollection</code>)에서 구성 할 수 있으며, 일반적으로 파일에서로드되거나 프로그램에서 생성 할 수 있습니다.</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<ul>
<li>키는 동일한 옵션이되고 코드 API를 생성하는 등록이므로 스케줄러는 동일합니다.</li>
<li>속성과 코드는 혼합 될 수 있습니다; 코드 승리.</li>
<li>키는 Quartz 읽기에 대해 확인하므로 mnot은 기본적으로 설정 대신보고됩니다.</li>
</ul>
<p>모든 키와 옵션으로 맵을: <a href="#/quartz-4.x/configuration/reference#legacy-property-keys">레거시 속성 키</a>.</p>
<h2 id="logging">로깅</h2>
<p>Quartz 로그 <code>Microsoft.Extensions.Logging</code>. 컨테이너에서 내장 된 스케줄러는 호스트 아래에 같은 애플리케이션의 로깅을 사용하지 않습니다. Quartz는 시작하면서 몇 가지 정보를 기록합니다. 작업이 실행되는 동안 심각한 문제.</p>
<p>즉 모든 컨테이너 빌드를 다룹니다. 스케줄링 루프, 클러스터 관리자 및 불 핸들러, 스레드 풀, 작업 공장 작업 저장소. 그것은 덮개가 아닙니다:</p>
<ul>
<li>어떤 컨테이너 빌드 : 리스너 또는 트리거가 건설되지, 정적 돕기, <code>Quartz.Jobs</code> 작업;</li>
<li><code>QuartzSchedulerBuilder</code>에 의해 구축 된 스케줄러, 컨테이너는 <code>Services</code>에 일부 등록하지 않는 한 로깅 제공 업체가 없습니다.</li>
</ul>
<p>그 동안, 하나의 호출로 로거 공장 설정:</p>
<pre data-lang="csharp"><code>// obtain your logger factory, for example from IServiceProvider
ILoggerFactory loggerFactory = serviceProvider.GetRequiredService&lt;ILoggerFactory&gt;();

LogProvider.SetLogProvider(loggerFactory);</code></pre>
<p><code>LogProvider</code>은 <code>Quartz.Diagnostics</code>입니다. 동일한 상황에서 로그거를 생성합니다. <code>LogProvider.CreateLogger&lt;T&gt;()</code>.</p>
`,
  en: `<p>A scheduler is assembled from a thread pool, a job store, the data sources that store needs, and its own
settings. The service container puts them together; <code>AddQuartz</code> is where you choose them.</p>
<table>
<thead>
<tr>
<th>Component</th>
<th>Configure with</th>
</tr>
</thead>
<tbody><tr>
<td>thread pool</td>
<td><code>q.UseDefaultThreadPool(20)</code>, or <code>q.UseThreadPool&lt;T&gt;()</code> for your own</td>
</tr>
<tr>
<td>job store (<a href="#/quartz-4.x/tutorial/job-stores">Job Stores</a>)</td>
<td><code>q.UseInMemoryStore()</code> or <code>q.UsePersistentStore(…)</code></td>
</tr>
<tr>
<td>data sources, for a persistent store</td>
<td>the same <code>UsePersistentStore</code> call</td>
</tr>
<tr>
<td>the scheduler: name, id, idle wait time, batching</td>
<td><code>q.ConfigureScheduler(options =&gt; …)</code></td>
</tr>
</tbody></table>
<p><code>DefaultThreadPool</code> runs jobs as tasks on
<a href="https://learn.microsoft.com/dotnet/standard/threading/the-managed-thread-pool">the CLR's managed thread pool</a>.
Its one setting, <code>MaxConcurrency</code>, limits how many jobs a node runs at once.</p>
<p>Every option, in both its typed and its flat spelling, is in the
<a href="#/quartz-4.x/configuration/reference">configuration reference</a>.</p>
<h2 id="building-a-scheduler-without-a-container">Building a scheduler without a container</h2>
<p>An application with no host (a console application, a test) builds a scheduler with
<code>QuartzSchedulerBuilder</code>. Its <code>Create</code> callback is the <code>AddQuartz</code> callback over a container it creates
itself, so the same configuration works in both:</p>
<pre data-lang="csharp"><code>IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q =&gt; q
        .ConfigureScheduler(options =&gt; options.InstanceName = "reporting")
        .UseDefaultThreadPool(maxConcurrency: 10)
        .UseInMemoryStore())
    .BuildScheduler();</code></pre>
<p>Every configuration method returns the builder, so the whole thing is one expression. Nothing starts on
its own: without a hosted service, you start and shut down the scheduler.</p>
<p><a href="#/quartz-4.x/tutorial/standalone-scheduler">Building a Scheduler Without a Host</a> covers <code>Build()</code> versus
<code>BuildScheduler()</code>, disposal of the container, persistent and clustered standalone schedulers, and what
the container-first path adds.</p>
<h2 id="configuring-from-properties">Configuring from properties</h2>
<p>A scheduler can also be configured from flat <code>quartz.*</code> properties (<code>NameValueCollection</code>), usually
loaded from a file, or created by your program:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<ul>
<li>The keys become the same options and registrations the code API produces, so the scheduler is the
same.</li>
<li>Properties and code can be mixed; code wins.</li>
<li>Keys are checked against the ones Quartz reads, so a misspelling is reported instead of leaving a
setting at its default.</li>
</ul>
<p>Every key and the option it maps to: <a href="#/quartz-4.x/configuration/reference#legacy-property-keys">Legacy property keys</a>.</p>
<h2 id="logging">Logging</h2>
<p>Quartz logs through <code>Microsoft.Extensions.Logging</code>. A scheduler built from a container, such as under a
host, uses the application's logging with no setup. Quartz logs some information while starting, then
only serious problems while jobs run.</p>
<p>That covers everything the container builds: the scheduling loop, the job store with its cluster manager
and misfire handler, the thread pool, the job factory. It does not cover:</p>
<ul>
<li>what no container builds: a listener or trigger you constructed, the static helpers, the jobs in
<code>Quartz.Jobs</code>;</li>
<li>a scheduler built by <code>QuartzSchedulerBuilder</code>, whose container has no logging providers unless you
register some on its <code>Services</code>.</li>
</ul>
<p>For those, set the logger factory with one call:</p>
<pre data-lang="csharp"><code>// obtain your logger factory, for example from IServiceProvider
ILoggerFactory loggerFactory = serviceProvider.GetRequiredService&lt;ILoggerFactory&gt;();

LogProvider.SetLogProvider(loggerFactory);</code></pre>
<p><code>LogProvider</code> is in <code>Quartz.Diagnostics</code>. It also creates loggers for the same situation:
<code>LogProvider.CreateLogger&lt;T&gt;()</code>.</p>
`
})
