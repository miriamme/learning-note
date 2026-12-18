// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/configuration-resource-usage-and-scheduler-factory", {
  ko: `<p>Quartz는 모듈입니다. 작동하기 전에이 구성 요소가 구성되어야하며 다음과 같이 넣어야합니다.</p>
<ul>
<li>ThreadPool</li>
<li>JobStore</li>
<li><code>DataSources</code> (필요한 경우)</li>
<li>Scheduler 자체</li>
</ul>
<p>기본 스레드 풀, <code>DefaultThreadPool</code>, CLR의 관리 스레드 풀에서 작업으로 작업을 실행. 최대의 통화는 CLR 스레드 풀에 일정을 몇 가지 작업이 제한됩니다. 구성 참조를 참조하여 구성합니다. <a href="https://docs.microsoft.com/en-us/dotnet/standard/threading/the-managed-thread-pool">↗ CLR's managed thread pool</a> <a href="#/quartz-3.x/configuration/reference#threadpool">↗ ThreadPool</a></p>
<p><code>JobStores</code> 및 <code>DataSources</code>는 <a href="#/quartz-3.x/tutorial/job-stores">작업 저장소</a>에 덮여 있습니다. 모든 <code>JobStores</code>는 <code>IJobStore</code> 인터페이스를 구현합니다. 번들 된 작업 저장소가 필요하면 자신에게 쓰십시오.</p>
<p>Scheduler 자체는 <code>JobStore</code>과 <code>ThreadPool</code>의 이름과 인스턴스를 필요로 합니다.</p>
<h2 id="stdschedulerfactory">StdSchedulerFactory</h2>
<p><code>StdSchedulerFactory</code>은 <code>ISchedulerFactory</code>를 구현합니다. Quartz Scheduler를 <code>NameValueCollection</code>로 설정하여 생성하고 초기화하여, 보통 파일에서 로드되어, 프로그램에서 직접 받아 들여집니다. <code>GetScheduler()</code>는 스케줄러를 생성하고 초기화 (그리고 <code>ThreadPool</code>, <code>JobStore</code> 및 <code>DataSources</code>), 그리고 그것의 공공 인터페이스를 반환합니다.</p>
<p>모든 속성은 구성 참조에 있습니다. <a href="#/quartz-3.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<h2 id="directschedulerfactory">DirectSchedulerFactory</h2>
<p><code>DirectSchedulerFactory</code>은 다른 <code>ISchedulerFactory</code> 구현이며, 코드의 스케줄러를 만들기위한 것입니다. 이 사용은 일반적으로 차별됩니다.</p>
<ul>
<li>당신이 무엇을하고 있는지 더 깊은 이해를 필요로, 그리고</li>
<li>그것은 선언 구성이 불가능하므로 스케줄러의 설정이 하드 코딩되지 않습니다.</li>
</ul>
<h2 id="logging">로깅</h2>
<blockquote>
<p><code>Quartz.NET</code> 3.1의 <strong>TIP</strong>로, 당신은 <code>LibLog</code> 대신에 사용되기 위하여 <a href="https://www.nuget.org/packages/Microsoft.Extensions.Logging.Abstractions/">Microsoft.Extensions.Logging.Abstractions</a>를 구성할 수 있습니다.</p>
</blockquote>
<h3 id="liblog">LibLog</h3>
<p><code>Quartz.NET</code>는 <a href="https://github.com/damianh/LibLog">LibLog</a> 라이브러리를 통해 로그합니다. 그것은 약간 로그: 초기화 중 일부 정보, 그 후 작업 실행 동안 심각한 문제. <code>LibLog</code>는 log4net 또는 <code>SeriLog</code>와 같은 로깅 프레임워크에 위임하므로 그 프레임워크에서 출력 (amount, destination)을 조정합니다. <a href="https://github.com/damianh/LibLog/wiki">LibLog Wiki</a>를 참조하십시오.</p>
<h3 id="microsoft-extensions-logging-abstractions">Microsoft.Extensions.Logging.Abstractions</h3>
<p>Microsoft.Extensions.Logging.Abstractions를 수동으로 구성하거나 Quartz.Extensions .<code>DependencyInjection</code> 의 서비스로 구성하십시오. <a href="https://www.nuget.org/packages/Quartz.Extensions.DependencyInjection">↗ Quartz.Extensions.DependencyInjection</a></p>
<h4 id="manual-configuration">수동 구성</h4>
<pre data-lang="csharp"><code>// obtain your logger factory, for example from IServiceProvider
ILoggerFactory loggerFactory = ...;

// Quartz 3.1
Quartz.LogContext.SetCurrentLogProvider(loggerFactory);

// Quartz 3.2 onwards
Quartz.Logging.LogContext.SetCurrentLogProvider(loggerFactory);</code></pre>
<h4 id="configuration-using-microsoft-di-integration">Microsoft DI 통합을 사용하여 구성</h4>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // this automatically registers the Microsoft Logging
});</code></pre>
`,
  en: `<p>Quartz is modular. Before it can work, these components must be configured and put together:</p>
<ul>
<li>ThreadPool</li>
<li>JobStore</li>
<li>DataSources (if necessary)</li>
<li>The Scheduler itself</li>
</ul>
<p>The default thread pool, <code>DefaultThreadPool</code>, runs jobs as tasks on the <a href="https://docs.microsoft.com/en-us/dotnet/standard/threading/the-managed-thread-pool">CLR's managed thread pool</a>. Its max concurrency limits how many tasks it schedules to the CLR thread pool at once. See the <a href="#/quartz-3.x/configuration/reference#threadpool">configuration reference</a> to configure it.</p>
<p>JobStores and DataSources are covered in <a href="#/quartz-3.x/tutorial/job-stores">Job Stores</a>. All JobStores implement the <code>IJobStore</code> interface; if no bundled JobStore fits your needs, write your own.</p>
<p>The Scheduler itself needs a name and instances of a JobStore and ThreadPool.</p>
<h2 id="stdschedulerfactory">StdSchedulerFactory</h2>
<p><code>StdSchedulerFactory</code> implements <code>ISchedulerFactory</code>. It creates and initializes a Quartz Scheduler from a set of properties (<code>NameValueCollection</code>), usually loaded from a file but also accepted directly from your program. <code>GetScheduler()</code> creates the scheduler, initializes it (and its ThreadPool, JobStore and DataSources), and returns its public interface.</p>
<p>All properties are in the <a href="#/quartz-3.x/configuration/reference">Configuration Reference</a>.</p>
<h2 id="directschedulerfactory">DirectSchedulerFactory</h2>
<p><code>DirectSchedulerFactory</code> is another <code>ISchedulerFactory</code> implementation, for creating the Scheduler in code. Its use is generally discouraged:</p>
<ul>
<li>it requires a deeper understanding of what you are doing, and</li>
<li>it allows no declarative configuration, so all of the scheduler's settings end up hard-coded.</li>
</ul>
<h2 id="logging">Logging</h2>
<blockquote>
<p><strong>TIP</strong> 
As of Quartz.NET 3.1, you can configure <a href="https://www.nuget.org/packages/Microsoft.Extensions.Logging.Abstractions/">Microsoft.Extensions.Logging.Abstractions</a> to be used instead of LibLog.</p>
</blockquote>
<h3 id="liblog">LibLog</h3>
<p>Quartz.NET logs through the <a href="https://github.com/damianh/LibLog">LibLog</a> library. It logs little: some information during initialization, then only serious problems while jobs execute. LibLog delegates to a logging framework such as log4net or SeriLog, so tune the output (amount, destination) in that framework. See the <a href="https://github.com/damianh/LibLog/wiki">LibLog Wiki</a>.</p>
<h3 id="microsoft-extensions-logging-abstractions">Microsoft.Extensions.Logging.Abstractions</h3>
<p>Configure Microsoft.Extensions.Logging.Abstractions manually, or with the services in <a href="https://www.nuget.org/packages/Quartz.Extensions.DependencyInjection">Quartz.Extensions.DependencyInjection</a>.</p>
<h4 id="manual-configuration">Manual configuration</h4>
<pre data-lang="csharp"><code>// obtain your logger factory, for example from IServiceProvider
ILoggerFactory loggerFactory = ...;

// Quartz 3.1
Quartz.LogContext.SetCurrentLogProvider(loggerFactory);

// Quartz 3.2 onwards
Quartz.Logging.LogContext.SetCurrentLogProvider(loggerFactory);</code></pre>
<h4 id="configuration-using-microsoft-di-integration">Configuration using Microsoft DI integration</h4>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // this automatically registers the Microsoft Logging
});</code></pre>
`
})
