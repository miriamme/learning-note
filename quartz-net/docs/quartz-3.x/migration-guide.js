// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/migration-guide", {
  ko: `<p>각 버전의 단계는 건너뛰고 각 버전의 릴리스 노트를 확인합니다. <a href="https://github.com/quartznet/quartznet/releases">↗ the release notes</a></p>
<blockquote>
<p>최신 버전으로 시작하는 <strong>TIP</strong> 새로운 사용자는이 가이드가 필요하지 않습니다. 튜토리얼로 이동하십시오. <a href="#/quartz-3.x/tutorial/">↗ Quartz.NET 3.x 튜토리얼</a></p>
</blockquote>
<p>Quartz 3.0은 async/await로 이동하고 .NET 핵심 지원을 추가했습니다. 대부분의 변경은 API에 있으며, .NET Framework versus .NET Core에서 사용할 수 있는 기능입니다.</p>
<h2 id="packaging-changes">포장 변경 사항</h2>
<p>Quartz <code>NuGet</code> 패키지는 분할되었다:</p>
<ul>
<li><a href="https://www.nuget.org/packages/Quartz.Jobs">Quartz.Jobs</a>는 이제 별도의 <code>NuGet</code> 의존성입니다.<ul>
<li>DirectoryScanJob</li>
<li>FileScanJob</li>
<li>NativeJob</li>
<li>SendMailJob</li>
</ul>
</li>
<li><a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a>는 이제 별도의 <code>NuGet</code> 의존성입니다.<ul>
<li>XMLSchedulingDataProcessorPlugin</li>
</ul>
</li>
</ul>
<p>필요한 패키지를 참조하고, 올바른 어셈블리를 구성 이름을 확인합니다.</p>
<h3 id="database-schema-changes">데이터베이스 스키마 변경</h3>
<p>2.6 스키마는 3.0으로 변경되지 않아야 합니다.</p>
<h3 id="migrating-holidaycalendar-binary-format"><code>HolidayCalendar</code> 바이너리 형식을 마이그레이션</h3>
<p><code>AdoJobStore</code>처럼 데이터베이스에 <code>HolidayCalendar</code>를 바이너리 형식으로 저장했다면 먼저 Quartz 2.4 이상의 2.x 버전에서 불러와 다시 저장하세요. 그러면 직렬화 형식이 C5 라이브러리에 의존하지 않습니다.</p>
<h3 id="thread-pool-changes">Thread Pool 변경 사항</h3>
<ul>
<li><code>SimpleThreadPool</code>은 altogether를 제거하고 이제 <code>DefaultThreadPool</code>의 문법입니다.</li>
<li>CLR 스레드 풀에서 지금 작업</li>
<li><code>ThreadCount</code>은 여전히 많은 항목이 CLR 스레드 풀에 가장 많이 누락되는 방법을 제한</li>
<li>스레드 우선은 더 이상 지원되지 않습니다; <code>threadPriority</code> 매개 변수를 제거</li>
</ul>
<h3 id="api-changes">API 변경 사항 설명</h3>
<p>Scheduler 및 job API 메소드는 이제 작업 기반입니다.</p>
<h4 id="scheduler">스케줄러</h4>
<p>스케줄러 통화를 Await:</p>
<pre data-lang="csharp"><code>// operating with scheduler is now Task-based and requires appropriate awaits
await scheduler.ScheduleJob(job, trigger);
await scheduler.Start();
await scheduler.Shutdown(waitForJobsToComplete: true);</code></pre>
<h4 id="jobs">작업</h4>
<p>작업의 실행 방법은 작업을 반환하고 동기화 코드를 포함 할 수 있습니다:</p>
<pre data-lang="csharp"><code>// Jobs now return tasks from their Execute methods
public class MyJob : IJob
{
    public async Task Execute(IJobExecutionContext context)
    {
        // dummy 1ms sleep
        await Task.Delay(1);
    }
}</code></pre>
<p>동기화 작업이 없는 작업은 실행의 끝에 <code>Task.CompletedTask</code>을 돌려보낼 수 있습니다 (.NET 4.6에서 사용 가능).</p>
<h5 id="iinterruptablejob">IInterruptableJob</h5>
<p><code>IInterruptableJob</code> 인터페이스가 제거되었습니다. <code>IJobExecutionContext</code>의 <code>CancellationToken.IsCancellationRequested</code>를 체크하여 중단이 요청되었는지 확인하십시오.</p>
<h5 id="istatefuljob">IStatefulJob</h5>
<p><code>IStatefulJob</code> 인터페이스는 2.x에서 사용되지 않고 제거되었습니다. <code>DisallowConcurrentExecution</code> 및 <code>PersistJobDataAfterExecution</code> 속성을 대신 사용하십시오.</p>
<h4 id="other-apis">다른 API</h4>
<p>Quartz 서비스의 사용자 정의 구현은 동기화 기반이되어야 합니다.</p>
<h3 id="job-store-serialization-configuration-changes">작업 저장소 serialization 구성 변경</h3>
<p>지속 가능한 작업 저장소 (<code>AdoJobStore</code>)를 사용하면 일정을 구성할 때 바이너리 또는 JSON serialization을 사용하는 것이 여부를 확인할 수 있습니다.</p>
<ul>
<li>기존 설정은 이진 직렬화를 유지해야하므로 이전 작업 (<code>Quartz.Serialization.SystemTextJson</code> 문서를 마이그레이션 경로에 참조). <a href="#/quartz-3.x/packages/system-text-json">↗ 직렬화(System.Text.Json)</a></li>
<li>새로운 프로젝트는 JSON을 사용해야 합니다. 그것은 마진적으로 빠르며, 그것은 더 강력합니다. 그것은 이진 버전 문제의 피임.</li>
<li>JSON은 더 안전하고 앞으로의 방법입니다.</li>
</ul>
<p>JSON을 사용하려면 <a href="https://www.nuget.org/packages/Quartz.Serialization.SystemTextJson/"><code>Quartz.Serialization.SystemTextJson</code></a> 또는 <a href="https://www.nuget.org/packages/Quartz.Serialization.Json/"><code>Quartz.Serialization.Json</code></a> <code>NuGet</code> 패키지 참조를 추가하세요.</p>
<p>바이너리 직렬화 전략 구성:</p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 // "binary" is alias for "Quartz.Simpl.BinaryObjectSerializer, Quartz"
 ["quartz.serializer.type"] = "binary"
};
ISchedulerFactory sf = new StdSchedulerFactory(properties);</code></pre>
<p>JSON serialization 전략 구성 (추천):</p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 // "newtonsoft" and "json" are aliases for "Quartz.Simpl.JsonObjectSerializer, Quartz.Serialization.Json"
 // you should prefer "newtonsoft" as it's more explicit from Quartz 3.10 onwards
 ["quartz.serializer.type"] = "newtonsoft"
};
ISchedulerFactory sf = new StdSchedulerFactory(properties);</code></pre>
<h2 id="simplified-job-store-provider-names">Simplified job store Provider 이름</h2>
<p>ADO.NET 공급자 이름은 더 이상 버전, 예를 들어 <code>SqlServer-20</code> =&gt; <code>SqlServer</code>를 나릅니다. 그들은 어떤 버전든지 적재될 수 있는 바인딩합니다.</p>
<h3 id="c5-collections">C5 컬렉션</h3>
<p>.NET 4.5가 필요한 컬렉션을 제공하므로 C5 Collections는 더 이상 Quartz에 병합되지 않습니다(기존 <code>ILMerged</code> 방식 제거).</p>
<h3 id="logging">로깅</h3>
<p><a href="https://github.com/damianh/LibLog">LibLog</a>은 Common.Logging를 대체하므로 로그 의존성이 없습니다. <code>LibLog</code>은 지원되는 경우 로그인 프레임워크를 자동으로 감지합니다.</p>
<h3 id="remoting">Remoting</h3>
<p>Remoting는 전체 프레임워크에서만 지원됩니다.</p>
`,
  en: `<p><em>Check the steps for every version you skip, and <a href="https://github.com/quartznet/quartznet/releases">the release notes</a> for each version.</em></p>
<blockquote>
<p><strong>TIP</strong> 
New users starting with the latest version do not need this guide. Go to <a href="#/quartz-3.x/tutorial/">the tutorial</a>.</p>
</blockquote>
<p>Quartz 3.0 moved to async/await and added .NET Core support. Most changes are in the APIs, and in which features are available on full .NET Framework versus .NET Core.</p>
<h2 id="packaging-changes">Packaging changes</h2>
<p>The Quartz NuGet package was split:</p>
<ul>
<li><a href="https://www.nuget.org/packages/Quartz.Jobs">Quartz.Jobs</a> is now a separate NuGet dependency you might need<ul>
<li>DirectoryScanJob</li>
<li>FileScanJob</li>
<li>NativeJob</li>
<li>SendMailJob</li>
</ul>
</li>
<li><a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a> is now a separate NuGet dependency you might need<ul>
<li>XMLSchedulingDataProcessorPlugin</li>
</ul>
</li>
</ul>
<p>Reference the packages you need, and make sure your configuration names the correct assembly.</p>
<h3 id="database-schema-changes">Database schema changes</h3>
<p>The 2.6 schema should work with 3.0 unchanged.</p>
<h3 id="migrating-holidaycalendar-binary-format">Migrating HolidayCalendar binary format</h3>
<p>If you have <code>HolidayCalendar</code>s stored in the database in binary format (as AdoJobStore stores them), first load them with Quartz 2.4 or a later 2.x version and store them again. The serialization format then no longer depends on the C5 library.</p>
<h3 id="thread-pool-changes">Thread pool changes</h3>
<ul>
<li><code>SimpleThreadPool</code> was removed altogether and it's now a synonym for <code>DefaultThreadPool</code></li>
<li>Jobs now run in the CLR thread pool</li>
<li><code>ThreadCount</code> still limits how many items are queued at most to the CLR thread pool</li>
<li>Thread priority is no longer supported; remove the <code>threadPriority</code> parameter</li>
</ul>
<h3 id="api-changes">API Changes</h3>
<p>Scheduler and job API methods are now Task-based.</p>
<h4 id="scheduler">Scheduler</h4>
<p>Await your scheduler calls:</p>
<pre data-lang="csharp"><code>// operating with scheduler is now Task-based and requires appropriate awaits
await scheduler.ScheduleJob(job, trigger);
await scheduler.Start();
await scheduler.Shutdown(waitForJobsToComplete: true);</code></pre>
<h4 id="jobs">Jobs</h4>
<p>A job's Execute method returns a Task and can contain async code:</p>
<pre data-lang="csharp"><code>// Jobs now return tasks from their Execute methods
public class MyJob : IJob
{
    public async Task Execute(IJobExecutionContext context)
    {
        // dummy 1ms sleep
        await Task.Delay(1);
    }
}</code></pre>
<p>A job with no async work can return <code>Task.CompletedTask</code> at the end of Execute (available from .NET 4.6 onwards).</p>
<h5 id="iinterruptablejob">IInterruptableJob</h5>
<p>The <code>IInterruptableJob</code> interface was removed. Check <code>IJobExecutionContext</code>'s <code>CancellationToken.IsCancellationRequested</code> to see whether interruption was requested.</p>
<h5 id="istatefuljob">IStatefulJob</h5>
<p>The <code>IStatefulJob</code> interface, obsolete in 2.x, was removed. Use the <code>DisallowConcurrentExecution</code> and <code>PersistJobDataAfterExecution</code> attributes instead.</p>
<h4 id="other-apis">Other APIs</h4>
<p>Custom implementations of services Quartz uses must become async-based.</p>
<h3 id="job-store-serialization-configuration-changes">Job store serialization configuration changes</h3>
<p>With a persistent job store (AdoJobStore), you must now state whether to use binary or JSON serialization when you configure the scheduler.</p>
<ul>
<li>Existing setups should keep binary serialization so things work as before (see the <a href="#/quartz-3.x/packages/system-text-json">Quartz.Serialization.SystemTextJson documentation</a> for the migration path).</li>
<li>New projects should use JSON: it should be marginally faster, and it is more robust because it avoids binary versioning issues.</li>
<li>JSON is more secure and is the way forward.</li>
</ul>
<p>For JSON, add a NuGet package reference to <strong><a href="https://www.nuget.org/packages/Quartz.Serialization.SystemTextJson/">Quartz.Serialization.SystemTextJson</a></strong> or <strong><a href="https://www.nuget.org/packages/Quartz.Serialization.Json/">Quartz.Serialization.Json</a></strong>.</p>
<p>Configuring binary serialization strategy:</p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 // "binary" is alias for "Quartz.Simpl.BinaryObjectSerializer, Quartz"
 ["quartz.serializer.type"] = "binary"
};
ISchedulerFactory sf = new StdSchedulerFactory(properties);</code></pre>
<p>Configuring JSON serialization strategy (recommended):</p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
 // "newtonsoft" and "json" are aliases for "Quartz.Simpl.JsonObjectSerializer, Quartz.Serialization.Json"
 // you should prefer "newtonsoft" as it's more explicit from Quartz 3.10 onwards
 ["quartz.serializer.type"] = "newtonsoft"
};
ISchedulerFactory sf = new StdSchedulerFactory(properties);</code></pre>
<h2 id="simplified-job-store-provider-names">Simplified job store provider names</h2>
<p>ADO.NET provider names no longer carry a version, e.g. <code>SqlServer-20</code> =&gt; <code>SqlServer</code>. They bind to whatever version can be loaded.</p>
<h3 id="c5-collections">C5 Collections</h3>
<p>C5 Collections are no longer ILMerged into Quartz; .NET 4.5 has the needed collections.</p>
<h3 id="logging">Logging</h3>
<p><a href="https://github.com/damianh/LibLog">LibLog</a> replaced Common.Logging, so there are no logging dependencies. LibLog detects your logging framework automatically if it is supported.</p>
<h3 id="remoting">Remoting</h3>
<p>Remoting is only supported on the full framework.</p>
`
})
