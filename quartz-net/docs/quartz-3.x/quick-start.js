// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/quick-start", {
  ko: `<h2 id="download-and-install">다운로드 및 설치</h2>
<p><code>NuGet</code> 패키지 또는 zip 파일을 사용하십시오. <code>NuGet</code> 패키지는 <code>Quartz.NET</code>를 실행하는 데 필요한 binaries만 가지고 있습니다. zip 파일에는 소스 코드, 샘플 및 <code>Quartz.NET</code> 서버 샘플 애플리케이션을 추가합니다.</p>
<h2 id="nuget-package"><code>NuGet</code> 패키지</h2>
<p>Visual Studio에서 (<code>NuGet</code>이 설치된 상태에서) <strong>Quartz</strong> 패키지를 추가합니다.</p>
<ol>
<li>프로젝트의 참조를 마우스 오른쪽 버튼으로 클릭하고 <code>NuGet</code> 패키지를 관리 ...</li>
<li>왼쪽의 온라인 범주를 선택하십시오.</li>
<li>상단의 검색 상자에 <strong>Quartz</strong>을 입력하고 Enter 키를 누릅니다.</li>
<li>결과에서 <strong>Quartz.NET</strong>을 선택하고 설치하십시오.</li>
</ol>
<p>또는 <code>NuGet</code> 명령 행에서:</p>
<pre data-lang="shell"><code>Install-Package Quartz</code></pre>
<p>JSON 직렬화를 사용하려면 <a href="#/quartz-3.x/packages/system-text-json"><code>Quartz.Serialization.SystemTextJson</code></a> 또는 <code>Quartz.Serialization.Json</code> 패키지를 같은 방식으로 추가하세요. <a href="#/quartz-3.x/packages/json-serialization">↗ 직렬화(Newtonsoft Json.NET)</a></p>
<h3 id="zip-archive">Zip Archive</h3>
<p>다운로드를 압축하지 않고, bin 디렉터리에서 <code>Quartz.dll</code>을 가져와 Visual Studio 프로젝트에서 참조하십시오. 그것은 <strong>bin\\your-target-framework-version\\release\\Quartz</strong>의 밑에 추출한 아카이브에 있습니다.</p>
<p>Quartz 코어 라이브러리에는 단단한 바이너리 의존성가 없습니다. JSON 직렬화 패키지는 일부 추가됩니다. <code>Quartz.dll</code> 앱의 바이너리 옆에 <code>Quartz.NET</code>를 실행하는 최소입니다.</p>
<h2 id="configuration">설정</h2>
<p><code>Quartz.NET</code>을 구성하는 두 가지 방법이 있으며, 결합 할 수 있습니다.</p>
<h3 id="fluent-scheduler-builder-api">플런트 스케줄러 Builder API</h3>
<p>C# 플런트 API를 가진 스케줄러를 구성하거나, 구성 키와 값의 <code>NameValueCollection</code> 스케줄러 공장을 통과하십시오.</p>
<pre data-lang="csharp"><code>// you can have base properties
var properties = new NameValueCollection();

// and override values via builder
IScheduler scheduler = await SchedulerBuilder.Create(properties)
    // default max concurrency is 10
    .UseDefaultThreadPool(x =&gt; x.MaxConcurrency = 5)
    // this is the default
    // .WithMisfireThreshold(TimeSpan.FromSeconds(60))
    .UsePersistentStore(x =&gt;
    {
        // force job data map values to be considered as strings
        // prevents nasty surprises if object is accidentally serialized and then
        // serialization format breaks, defaults to false
        x.UseProperties = true;
        x.UseClustering();
        // there are other SQL providers supported too
        x.UseSqlServer("my connection string");
        // this requires Quartz.Serialization.SystemTextJson NuGet package
        x.UseSystemTextJsonSerializer();
    })
    // job initialization plugin handles our xml reading, without it defaults are used
    // requires Quartz.Plugins NuGet package
    .UseXmlSchedulingConfiguration(x =&gt;
    {
        x.Files = new[] { "~/quartz_jobs.xml" };
        // this is the default
        x.FailOnFileNotFound = true;
        // this is not the default
        x.FailOnSchedulingError = true;
    })
    .BuildScheduler();

await scheduler.Start();</code></pre>
<h3 id="configuration-files">구성 파일 설명</h3>
<p>Quartz는 다음과 같이 알려진 구성 속성을 읽습니다.</p>
<ul>
<li>Quartz 등급을 사용하는 <code>YourApplication.exe.config</code> 구성 파일 (full .NET Framework 만)</li>
<li><code>appsettings.json</code> (.NET Core/NET5 위)</li>
<li>애플리케이션의 루트 디렉터리에 <code>quartz.config</code> 파일 (.NET 코어와 전체 .NET Framework와 함께 모두 실행)</li>
</ul>
<p>모든 속성은 Quartz 구성 참조입니다. <a href="#/quartz-3.x/configuration/reference">↗ 설정 레퍼런스</a></p>
<p>기본 <code>quartz.config</code> 예제입니다.</p>
<pre data-lang="text"><code> quartz.scheduler.instanceName = MyScheduler
 quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz
 quartz.threadPool.maxConcurrency = 3</code></pre>
<p>파일의 Visual Studio 속성에서 항상 복사하기 위해 출력 디렉터리에 복사하십시오. 빌드 디렉터리 밖에 설정 파일이 없습니다.</p>
<p>이 구성은 스케줄러를 다음과 같이 제공합니다:</p>
<ul>
<li><code>quartz.scheduler.instanceName</code>: 이름 "<code>MyScheduler</code>".</li>
<li><code>quartz.threadPool.maxConcurrency</code>: 한 번에 실행되는 대부분의 3 작업 (기본은 10).</li>
<li><code>quartz.jobStore.type</code>: Quartz의 모든 데이터는 작업과 트리거와 같은 데이터베이스 대신 메모리에서 개최됩니다.</li>
</ul>
<p>데이터베이스를 사용 할 계획이라면 Quartz을 먼저 <code>RamJobStore</code>로 작업하십시오.</p>
<blockquote>
<p><strong>TIP</strong> 이 속성은 선택 사항입니다. <code>Quartz.NET</code>은 감지 가능한 기본값이 있습니다.</p>
</blockquote>
<h2 id="starting-a-sample-application">샘플 애플리케이션을 시작</h2>
<p>이 코드는 스케줄러 인스턴스를 얻고, 시작하면 종료됩니다.</p>
<p><strong>Program.cs</strong></p>
<pre data-lang="csharp"><code>using System;
using System.Threading.Tasks;

using Quartz;
using Quartz.Impl;

namespace QuartzSampleApp
{
    public class Program
    {
        private static async Task Main(string[] args)
        {
            // Grab the Scheduler instance from the Factory
            StdSchedulerFactory factory = new StdSchedulerFactory();
            IScheduler scheduler = await factory.GetScheduler();

            // and start it off
            await scheduler.Start();

            // some sleep to show what's happening
            await Task.Delay(TimeSpan.FromSeconds(10));

            // and last shut down the scheduler when you are ready to close your program
            await scheduler.Shutdown();
        }
    }
}</code></pre>
<p>Quartz 3.0 이후 코드가 <code>scheduler.Shutdown()</code> 이후 실행되지 않을 때 애플리케이션 종료가 시작되지 않습니다. 스레드가 활성화되지 않기 때문에. Task.Delay와 Shutdown을 지나서 스케줄러를 유지하려면, 직접 종료하여 애플리케이션을 차단합니다.</p>
<p>이 프로그램은 아직 아무것도 표시하고 10 초 후에 종료합니다. 다음 콘솔에 로그인하십시오.</p>
<h2 id="adding-logging">로깅 추가하기</h2>
<p><a href="https://github.com/damianh/LibLog/wiki">LibLog</a>은 Log4Net, NLog 또는 Serilog를 사용할 수 있습니다. 로그 프레임워크가 감지되지 않을 때 침묵합니다. 당신이 1 개를 설정할 때까지, 사용자 정의 로그 공급자 콘솔에 쓸 수 있습니다:</p>
<pre data-lang="csharp"><code>LogProvider.SetCurrentLogProvider(new ConsoleLogProvider());

private class ConsoleLogProvider : ILogProvider
{
    public Logger GetLogger(string name)
    {
        return (level, func, exception, parameters) =&gt;
        {
            if (level &gt;= LogLevel.Info &amp;&amp; func != null)
            {
                Console.WriteLine("[" + DateTime.Now.ToLongTimeString() + "] [" + level + "] " + func(), parameters);
            }
            return true;
        };
    }

    public IDisposable OpenNestedContext(string message)
    {
        throw new NotImplementedException();
    }

    public IDisposable OpenMappedContext(string key, object value, bool destructure = false)
    {
        throw new NotImplementedException();
    }
}</code></pre>
<h2 id="trying-out-the-application">애플리케이션을 시도</h2>
<p>애플리케이션은 시작에 로그인:</p>
<pre data-lang="log"><code>[12.51.10] [Info] Quartz.NET properties loaded from configuration file 'C:\\QuartzSampleApp\\quartz.config'
[12.51.10] [Info] Initialized Scheduler Signaller of type: Quartz.Core.SchedulerSignalerImpl
[12.51.10] [Info] Quartz Scheduler created
[12.51.10] [Info] RAMJobStore initialized.
[12.51.10] [Info] Scheduler meta-data: Quartz Scheduler (v3.0.0.0) 'MyScheduler' with instanceId 'NON_CLUSTERED'
  Scheduler class: 'Quartz.Core.QuartzScheduler' - running locally.
  NOT STARTED.
  Currently in standby mode.
  Number of jobs executed: 0
  Using thread pool 'Quartz.Simpl.DefaultThreadPool' - with 3 threads.
  Using job-store 'Quartz.Simpl.RAMJobStore' - which does not support persistence. and is not clustered.

[12.51.10] [Info] Quartz scheduler 'MyScheduler' initialized
[12.51.10] [Info] Quartz scheduler version: 3.0.0.0
[12.51.10] [Info] Scheduler MyScheduler_$_NON_CLUSTERED started.</code></pre>
<p>콘솔에 인사를 쓰는 시험 작업:</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  await Console.Out.WriteLineAsync("Greetings from HelloJob!");
 }
}</code></pre>
<p><code>Start()</code> 이후 일정, <code>Task.Delay</code> 이전:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
 .WithIdentity("job1", "group1")
 .Build();

// Trigger the job to run now, and then repeat every 10 seconds
ITrigger trigger = TriggerBuilder.Create()
 .WithIdentity("trigger1", "group1")
 .StartNow()
 .WithSimpleSchedule(x =&gt; x
  .WithIntervalInSeconds(10)
  .RepeatForever())
 .Build();

// Tell Quartz to schedule the job using our trigger
await scheduler.ScheduleJob(job, trigger);

// You could also schedule multiple triggers for the same job with
// await scheduler.ScheduleJob(job, new List&lt;ITrigger&gt;() { trigger1, trigger2 }, replace: true);</code></pre>
<p>완성한 콘솔 애플리케이션입니다.</p>
<pre data-lang="csharp"><code>using System;
using System.Threading.Tasks;

using Quartz;
using Quartz.Impl;
using Quartz.Diagnostics;

namespace QuartzSampleApp
{
    public class Program
    {
        private static async Task Main(string[] args)
        {
            LogProvider.SetCurrentLogProvider(new ConsoleLogProvider());

            // Grab the Scheduler instance from the Factory
            StdSchedulerFactory factory = new StdSchedulerFactory();
            IScheduler scheduler = await factory.GetScheduler();

            // and start it off
            await scheduler.Start();

            // define the job and tie it to our HelloJob class
            IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
                .WithIdentity("job1", "group1")
                .Build();

            // Trigger the job to run now, and then repeat every 10 seconds
            ITrigger trigger = TriggerBuilder.Create()
                .WithIdentity("trigger1", "group1")
                .StartNow()
                .WithSimpleSchedule(x =&gt; x
                    .WithIntervalInSeconds(10)
                    .RepeatForever())
                .Build();

            // Tell Quartz to schedule the job using our trigger
            await scheduler.ScheduleJob(job, trigger);

            // some sleep to show what's happening
            await Task.Delay(TimeSpan.FromSeconds(60));

            // and last shut down the scheduler when you are ready to close your program
            await scheduler.Shutdown();

            Console.WriteLine("Press any key to close the application");
            Console.ReadKey();
        }

        // simple log provider to get something to the console
        private class ConsoleLogProvider : ILogProvider
        {
            public Logger GetLogger(string name)
            {
                return (level, func, exception, parameters) =&gt;
                {
                    if (level &gt;= LogLevel.Info &amp;&amp; func != null)
                    {
                        Console.WriteLine("[" + DateTime.Now.ToLongTimeString() + "] [" + level + "] " + func(), parameters);
                    }
                    return true;
                };
            }

            public IDisposable OpenNestedContext(string message)
            {
                throw new NotImplementedException();
            }

            public IDisposable OpenMappedContext(string key, object value, bool destructure = false)
            {
                throw new NotImplementedException();
            }
        }
    }

    public class HelloJob : IJob
    {
        public async Task Execute(IJobExecutionContext context)
        {
            await Console.Out.WriteLineAsync("Greetings from HelloJob!");
        }
    }
}</code></pre>
<h2 id="creating-and-initializing-database">데이터베이스를 만들고 초기화하는 설명입니다</h2>
<p>SQL persistence 및 클러스터링과 같은 기능, Quartz schema와 데이터베이스가 필요합니다.</p>
<ol>
<li>Quartz에 대한 데이터베이스 및 자격 증명을 만듭니다.</li>
<li>Quartz의 <code>GitHub</code> 저장소에서 DDL 스크립트로 테이블과 인덱스를 만듭니다. ZIP 아카이브 배포는 너무 포함되어 있습니다. <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">↗ Quartz's GitHub repository</a></li>
</ol>
<p>Quartz 데이터베이스와 같은 <code>NoSQL</code> 지원 다른 스토리지에 타사 추가; <code>NuGet</code>에 대한 검색.</p>
<p>튜토리얼로 이어서 학습하세요. <a href="#/quartz-3.x/tutorial/">↗ Quartz.NET 3.x 튜토리얼</a></p>
`,
  en: `<h2 id="download-and-install">Download and Install</h2>
<p>Use the NuGet package or the zip file. The NuGet package has only the binaries needed to run Quartz.NET. The zip file adds source code, samples and the Quartz.NET server sample application.</p>
<h2 id="nuget-package">NuGet Package</h2>
<p>In Visual Studio (with NuGet installed), add the <strong>Quartz</strong> package:</p>
<ol>
<li>Right-click your project's References and choose <strong>Manage NuGet Packages...</strong></li>
<li>Choose the <strong>Online</strong> category on the left.</li>
<li>Enter <strong>Quartz</strong> in the search box at the top right and press enter.</li>
<li>Choose <strong>Quartz.NET</strong> from the results and install it.</li>
</ol>
<p>or from the NuGet command line:</p>
<pre data-lang="shell"><code>Install-Package Quartz</code></pre>
<p>For JSON serialization, add the <a href="#/quartz-3.x/packages/system-text-json">Quartz.Serialization.SystemTextJson</a> or <a href="#/quartz-3.x/packages/json-serialization">Quartz.Serialization.Json</a> package the same way.</p>
<h3 id="zip-archive">Zip Archive</h3>
<p>Unzip the download, take <code>Quartz.dll</code> from the bin directory and reference it from your Visual Studio project. It is in the extracted archive under <strong>bin\\your-target-framework-version\\release\\Quartz</strong>.</p>
<p>The Quartz core library has no hard binary dependencies; the JSON serialization packages add some. <code>Quartz.dll</code> beside your app binaries is the minimum to run Quartz.NET.</p>
<h2 id="configuration">Configuration</h2>
<p>There are two ways to configure Quartz.NET, and you can combine them.</p>
<h3 id="fluent-scheduler-builder-api">Fluent Scheduler Builder API</h3>
<p>Configure the scheduler with the C# fluent API, or pass the scheduler factory a <code>NameValueCollection</code> of configuration keys and values.</p>
<pre data-lang="csharp"><code>// you can have base properties
var properties = new NameValueCollection();

// and override values via builder
IScheduler scheduler = await SchedulerBuilder.Create(properties)
    // default max concurrency is 10
    .UseDefaultThreadPool(x =&gt; x.MaxConcurrency = 5)
    // this is the default
    // .WithMisfireThreshold(TimeSpan.FromSeconds(60))
    .UsePersistentStore(x =&gt;
    {
        // force job data map values to be considered as strings
        // prevents nasty surprises if object is accidentally serialized and then
        // serialization format breaks, defaults to false
        x.UseProperties = true;
        x.UseClustering();
        // there are other SQL providers supported too
        x.UseSqlServer("my connection string");
        // this requires Quartz.Serialization.SystemTextJson NuGet package
        x.UseSystemTextJsonSerializer();
    })
    // job initialization plugin handles our xml reading, without it defaults are used
    // requires Quartz.Plugins NuGet package
    .UseXmlSchedulingConfiguration(x =&gt;
    {
        x.Files = new[] { "~/quartz_jobs.xml" };
        // this is the default
        x.FailOnFileNotFound = true;
        // this is not the default
        x.FailOnSchedulingError = true;
    })
    .BuildScheduler();

await scheduler.Start();</code></pre>
<h3 id="configuration-files">Configuration files</h3>
<p>Quartz reads known configuration properties from:</p>
<ul>
<li><code>YourApplication.exe.config</code> configuration file using quartz-element (full .NET framework only)</li>
<li><code>appsettings.json</code> (.NET Core/NET5 onwards)</li>
<li><code>quartz.config</code> file in your application's root directory (works both with .NET Core and full .NET Framework)</li>
</ul>
<p>All properties are in the <a href="#/quartz-3.x/configuration/reference">Quartz Configuration Reference</a>.</p>
<p>A basic quartz.config:</p>
<pre data-lang="text"><code> quartz.scheduler.instanceName = MyScheduler
 quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz
 quartz.threadPool.maxConcurrency = 3</code></pre>
<p>Set <strong>Copy to Output Directory</strong> to <strong>Copy always</strong> in the file's Visual Studio properties; a config file outside the build directory is not found.</p>
<p>This configuration gives a scheduler with:</p>
<ul>
<li><code>quartz.scheduler.instanceName</code>: the name "MyScheduler".</li>
<li><code>quartz.threadPool.maxConcurrency</code>: at most 3 jobs running at once (default is 10).</li>
<li><code>quartz.jobStore.type</code>: all of Quartz's data, such as jobs and triggers, held in memory instead of a database.</li>
</ul>
<p>Even if you plan to use a database, get Quartz working with the RamJobStore first.</p>
<blockquote>
<p><strong>TIP</strong> 
These properties are optional; Quartz.NET has sensible defaults.</p>
</blockquote>
<h2 id="starting-a-sample-application">Starting a Sample Application</h2>
<p>This code gets a scheduler instance, starts it, then shuts it down:</p>
<p><strong>Program.cs</strong></p>
<pre data-lang="csharp"><code>using System;
using System.Threading.Tasks;

using Quartz;
using Quartz.Impl;

namespace QuartzSampleApp
{
    public class Program
    {
        private static async Task Main(string[] args)
        {
            // Grab the Scheduler instance from the Factory
            StdSchedulerFactory factory = new StdSchedulerFactory();
            IScheduler scheduler = await factory.GetScheduler();

            // and start it off
            await scheduler.Start();

            // some sleep to show what's happening
            await Task.Delay(TimeSpan.FromSeconds(10));

            // and last shut down the scheduler when you are ready to close your program
            await scheduler.Shutdown();
        }
    }
}</code></pre>
<p>Since Quartz 3.0 the application exits when no code is left to run after <code>scheduler.Shutdown()</code>, because no threads are active. To keep the scheduler running past the Task.Delay and Shutdown, block the application from exiting yourself.</p>
<p>The program shows nothing yet and exits after 10 seconds. Add logging to the console next.</p>
<h2 id="adding-logging">Adding logging</h2>
<p><a href="https://github.com/damianh/LibLog/wiki">LibLog</a> can use Log4Net, NLog or Serilog. When it detects no logging framework, it is silent. Until you set one up, a custom log provider can write to the console:</p>
<pre data-lang="csharp"><code>LogProvider.SetCurrentLogProvider(new ConsoleLogProvider());

private class ConsoleLogProvider : ILogProvider
{
    public Logger GetLogger(string name)
    {
        return (level, func, exception, parameters) =&gt;
        {
            if (level &gt;= LogLevel.Info &amp;&amp; func != null)
            {
                Console.WriteLine("[" + DateTime.Now.ToLongTimeString() + "] [" + level + "] " + func(), parameters);
            }
            return true;
        };
    }

    public IDisposable OpenNestedContext(string message)
    {
        throw new NotImplementedException();
    }

    public IDisposable OpenMappedContext(string key, object value, bool destructure = false)
    {
        throw new NotImplementedException();
    }
}</code></pre>
<h2 id="trying-out-the-application">Trying out the application</h2>
<p>The application now logs at start-up:</p>
<pre data-lang="log"><code>[12.51.10] [Info] Quartz.NET properties loaded from configuration file 'C:\\QuartzSampleApp\\quartz.config'
[12.51.10] [Info] Initialized Scheduler Signaller of type: Quartz.Core.SchedulerSignalerImpl
[12.51.10] [Info] Quartz Scheduler created
[12.51.10] [Info] RAMJobStore initialized.
[12.51.10] [Info] Scheduler meta-data: Quartz Scheduler (v3.0.0.0) 'MyScheduler' with instanceId 'NON_CLUSTERED'
  Scheduler class: 'Quartz.Core.QuartzScheduler' - running locally.
  NOT STARTED.
  Currently in standby mode.
  Number of jobs executed: 0
  Using thread pool 'Quartz.Simpl.DefaultThreadPool' - with 3 threads.
  Using job-store 'Quartz.Simpl.RAMJobStore' - which does not support persistence. and is not clustered.

[12.51.10] [Info] Quartz scheduler 'MyScheduler' initialized
[12.51.10] [Info] Quartz scheduler version: 3.0.0.0
[12.51.10] [Info] Scheduler MyScheduler_$_NON_CLUSTERED started.</code></pre>
<p>A test job that writes a greeting to the console:</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  await Console.Out.WriteLineAsync("Greetings from HelloJob!");
 }
}</code></pre>
<p>Schedule it after <code>Start()</code>, before the <code>Task.Delay</code>:</p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
 .WithIdentity("job1", "group1")
 .Build();

// Trigger the job to run now, and then repeat every 10 seconds
ITrigger trigger = TriggerBuilder.Create()
 .WithIdentity("trigger1", "group1")
 .StartNow()
 .WithSimpleSchedule(x =&gt; x
  .WithIntervalInSeconds(10)
  .RepeatForever())
 .Build();

// Tell Quartz to schedule the job using our trigger
await scheduler.ScheduleJob(job, trigger);

// You could also schedule multiple triggers for the same job with
// await scheduler.ScheduleJob(job, new List&lt;ITrigger&gt;() { trigger1, trigger2 }, replace: true);</code></pre>
<p>The complete console application:</p>
<pre data-lang="csharp"><code>using System;
using System.Threading.Tasks;

using Quartz;
using Quartz.Impl;
using Quartz.Diagnostics;

namespace QuartzSampleApp
{
    public class Program
    {
        private static async Task Main(string[] args)
        {
            LogProvider.SetCurrentLogProvider(new ConsoleLogProvider());

            // Grab the Scheduler instance from the Factory
            StdSchedulerFactory factory = new StdSchedulerFactory();
            IScheduler scheduler = await factory.GetScheduler();

            // and start it off
            await scheduler.Start();

            // define the job and tie it to our HelloJob class
            IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
                .WithIdentity("job1", "group1")
                .Build();

            // Trigger the job to run now, and then repeat every 10 seconds
            ITrigger trigger = TriggerBuilder.Create()
                .WithIdentity("trigger1", "group1")
                .StartNow()
                .WithSimpleSchedule(x =&gt; x
                    .WithIntervalInSeconds(10)
                    .RepeatForever())
                .Build();

            // Tell Quartz to schedule the job using our trigger
            await scheduler.ScheduleJob(job, trigger);

            // some sleep to show what's happening
            await Task.Delay(TimeSpan.FromSeconds(60));

            // and last shut down the scheduler when you are ready to close your program
            await scheduler.Shutdown();

            Console.WriteLine("Press any key to close the application");
            Console.ReadKey();
        }

        // simple log provider to get something to the console
        private class ConsoleLogProvider : ILogProvider
        {
            public Logger GetLogger(string name)
            {
                return (level, func, exception, parameters) =&gt;
                {
                    if (level &gt;= LogLevel.Info &amp;&amp; func != null)
                    {
                        Console.WriteLine("[" + DateTime.Now.ToLongTimeString() + "] [" + level + "] " + func(), parameters);
                    }
                    return true;
                };
            }

            public IDisposable OpenNestedContext(string message)
            {
                throw new NotImplementedException();
            }

            public IDisposable OpenMappedContext(string key, object value, bool destructure = false)
            {
                throw new NotImplementedException();
            }
        }
    }

    public class HelloJob : IJob
    {
        public async Task Execute(IJobExecutionContext context)
        {
            await Console.Out.WriteLineAsync("Greetings from HelloJob!");
        }
    }
}</code></pre>
<h2 id="creating-and-initializing-database">Creating and initializing database</h2>
<p>SQL persistence, and features such as clustering, need a database with the Quartz schema:</p>
<ol>
<li>Create a database and credentials for Quartz.</li>
<li>Create the tables and indexes with the DDL scripts from <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">Quartz's GitHub repository</a>. The ZIP archive distribution contains them too.</li>
</ol>
<p>Third-party additions to Quartz support other storage, such as NoSQL databases; search for them on NuGet.</p>
<p>Continue with <a href="#/quartz-3.x/tutorial/">the tutorial</a>.</p>
`
})
