// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/quick-start", {
  ko: `<p><code>Quartz.NET</code>에 대한 빠른 시작 가이드에 오신 것을 환영합니다. 이 가이드를 읽으면 세부 정보를 볼 수 있습니다.</p>
<ul>
<li><code>Quartz.NET</code> 다운로드</li>
<li><code>Quartz.NET</code> 설치 설명.</li>
<li>Quartz을 특정 필요에 구성</li>
<li>샘플 애플리케이션을 시작</li>
</ul>
<h2 id="download-and-install">다운로드 및 설치</h2>
<p>zip 파일을 다운로드하거나 <code>NuGet</code> 패키지를 사용할 수 있습니다. <code>NuGet</code> 패키지는 <code>Quartz.NET</code>를 실행하기 위해 필요한 통기성 만 포함, zip 파일 소스 코드, 샘플 및 <code>Quartz.NET</code> 서버 샘플 애플리케이션으로 온다.</p>
<h3 id="zip-archive">Zip Archive</h3>
<p>짧은 버전: 일단 당신이 다운로드 한 <code>Quartz.NET</code>, 언zip 그것은 어딘가에, Quartz.dll과 Common.Logging.dll을 잡아 빈 디렉터리에서 사용 하 여 시작.</p>
<p>Quartz은 Common.Logging라는 단일 타사 라이브러리에만 의존합니다 (당신은 최고의 제품을 제공하는 로깅 제공 업체를 사용할 수 있도록 로깅 요약을 포함). 당신은 Quartz.dll 및 Commong.Logging.dll을 성공적으로 <code>Quartz.NET</code>을 실행하기 위해 애플리케이션 binaries 옆에해야 합니다. Visual Studio 프로젝트에 대한 참고로 추가하십시오. 이 딜을 찾을 수 있습니다 추출한 아카이브에서 경로 <strong>bin\\your-target-framework-version\\release\\Quartz</strong>.</p>
<h2 id="nuget-package"><code>NuGet</code> 패키지</h2>
<p>이보다 더 간단한 것을 얻을 수 없습니다. 그냥 <code>NuGet</code> 설치 Visual Studio를 불화하고 패키지 관리자 확장에서 <strong>Quartz</strong> 패키지에 대한 참조를 추가하십시오.</p>
<ul>
<li>프로젝트의 참조를 마우스 오른쪽 버튼으로 클릭하고 <code>NuGet</code> 패키지를 관리 ...</li>
<li>왼쪽에서 온라인 카테고리를 선택합니다.</li>
<li><strong>Quartz</strong>을 오른쪽으로 검색하고 입력</li>
<li>검색 결과에서 <strong>Quartz.NET</strong>을 선택하고 설치를 누르십시오</li>
<li>Done!</li>
</ul>
<p>또는 <code>NuGet</code> 명령 선에서:</p>
<pre data-lang="powershell"><code>Install-Package Quartz</code></pre>
<h2 id="configuration">설정</h2>
<p>이것은 큰 비트입니다! <code>Quartz.NET</code>은 매우 구성 라이브러리입니다. <code>Quartz.NET</code> 구성 정보를 공급하는 세 가지 방법이 있습니다 :</p>
<ul>
<li><code>NameValueCollection</code> 매개 변수를 제공하여 스케줄러 공장에</li>
<li>Quartz 등급을 사용하여 표준 youapp.exe.config 구성 파일</li>
<li>당신의 애플리케이션의 루트 디렉터리에 있는 quartz.config 파일</li>
</ul>
<p><code>Quartz.NET</code> zip 파일에 이러한 모든 대안의 샘플을 찾을 수 있습니다.</p>
<p>사용 가능한 모든 속성의 전체 문서는 <a href="#/quartz-2.x/configuration/">Quartz Configuration Reference</a>에서 확인할 수 있습니다.</p>
<p>빠르게 시작할 수 있는 기본 <code>quartz.config</code> 예제입니다.</p>
<p> quartz.scheduler.instanceName = MyScheduler
 quartz.threadPool.threadCount = 3
 quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</p>
<p>Visual Studio의 파일 속성 페이지에 출력 디렉터리에 복사를 설정하려면 항상 복사가 필요합니다. 그렇지 않으면 config는 빌드 디렉터리에 있지 않다면 볼 수 없습니다.</p>
<p>이 구성에 의해 생성 된 스케줄러에는 다음과 같은 특성이 있습니다.</p>
<ul>
<li><code>quartz.scheduler.instanceName</code>은 이 스케줄러의 이름을 "<code>MyScheduler</code>"로 지정합니다.</li>
<li><code>quartz.threadPool.threadCount</code>로 스레드 풀에 스레드 3개를 지정하므로 동시에 최대 3개 작업을 실행할 수 있습니다.</li>
<li>quartz.jobStore.type - 작업 및 트리거의 세부 사항과 같은 Quartz의 모든 데이터는 메모리에 보관됩니다 (데이터베이스보다 더 나은). 데이터베이스가 있고 Quartz과 함께 사용하기를 원하더라도 데이터베이스와 함께 작업하여 <code>RamJobStore</code> 작업이 완료되기 전에 Quartz 작업을 얻게됩니다.</li>
</ul>
<p>실제로 당신은 당신이 싶지 않은 경우이 특성을 정의 할 필요가 없습니다, <code>Quartz.NET</code>은 sane 기본으로 온다</p>
<h2 id="starting-a-sample-application">샘플 애플리케이션을 시작</h2>
<p>이제 Quartz을 다운로드하고 설치 한 것은 샘플 애플리케이션을 업 및 실행하는 데 시간이 있습니다. 다음 코드는 스케줄러의 인스턴스를 얻고, 시작, 다음 종료:</p>
<p><strong>Program.cs</strong></p>
<pre data-lang="csharp"><code>using System;
using System.Threading;

using Quartz;
using Quartz.Impl;

namespace QuartzSampleApplication
{
    public class Program
    {
        private static void Main(string[] args)
        {
            try
            {
                // Grab the Scheduler instance from the Factory 
                IScheduler scheduler = StdSchedulerFactory.GetDefaultScheduler();

                // and start it off
                scheduler.Start();

                // some sleep to show what's happening
                Thread.Sleep(TimeSpan.FromSeconds(60));

                // and last shut down the scheduler when you are ready to close your program
                scheduler.Shutdown();
            }
            catch (SchedulerException se)
            {
                Console.WriteLine(se);
            }
        }
    }
}</code></pre>
<p><code>StdSchedulerFactory.GetDefaultScheduler()</code>로 스케줄러를 얻으면 기본적으로 활성 비데몬 스레드가 남아 있으므로 <code>scheduler.Shutdown()</code>을 호출할 때까지 애플리케이션이 종료되지 않습니다.</p>
<p>이제 프로그램을 실행하지 않습니다 아무것도 표시하지 않습니다. 10 초가 프로그램을 통과하면 종료됩니다. 콘솔에 일부 로깅을 추가합시다.</p>
<h2 id="adding-logging">로깅 추가하기</h2>
<p><a href="http://netcommon.sourceforge.net/">Common.Logging</a>는 두건의 다른 로깅 프레임워크를 사용할 수 있습니다. 즉 Enterprise Library, Log4Net 및 NLog.</p>
<p>그러나, 우리가 간단한 경로가 가지고 있고, 코드를 사용하여 로깅을 구성하여 Common.Logging 기본 로깅 메커니즘을 사용하여 콘솔에 로그인합니다.</p>
<p><code>Program.cs</code> 맨 앞에 다음 줄을 추가하세요.</p>
<pre data-lang="csharp"><code>Common.Logging.LogManager.Adapter = new Common.Logging.Simple.ConsoleOutLoggerFactoryAdapter { Level = Common.Logging.LogLevel.Info};</code></pre>
<h2 id="trying-out-the-application-and-adding-jobs">애플리케이션 실행과 작업 추가</h2>
<p>이제 우리는 애플리케이션을 시작할 때 많은 정보를 얻을 수 있어야합니다.</p>
<pre data-lang="text"><code>11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Quartz.NET properties loaded from configuration file 'c:\\ConsoleApplication1\\bin\\Debug\\quartz.config'
11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Using default implementation for object serializer
11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Using default implementation for ThreadExecutor
11.1.2014 14:52:04 [INFO]  Quartz.Core.SchedulerSignalerImpl - Initialized Scheduler Signaller of type: Quartz.Core.SchedulerSignalerImpl
11.1.2014 14:52:04 [INFO]  Quartz.Core.QuartzScheduler - Quartz Scheduler v.2.2.1.400 created.
11.1.2014 14:52:04 [INFO]  Quartz.Simpl.RAMJobStore - RAMJobStore initialized.
11.1.2014 14:52:04 [INFO]  Quartz.Core.QuartzScheduler - Scheduler meta-data: Quartz Scheduler (v2.2.1.400) 'MyScheduler' with instanceId 'NON_CLUSTERED'
  Scheduler class: 'Quartz.Core.QuartzScheduler' - running locally.
  NOT STARTED.
  Currently in standby mode.
  Number of jobs executed: 0
  Using thread pool 'Quartz.Simpl.SimpleThreadPool' - with 3 threads.
  Using job-store 'Quartz.Simpl.RAMJobStore' - which does not support persistence. and is not clustered.

11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Quartz scheduler 'MyScheduler' initialized
11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Quartz scheduler version: 2.2.1.400
11.1.2014 14:52:04 [INFO]  Quartz.Core.QuartzScheduler - Scheduler MyScheduler_$_NON_CLUSTERED started.</code></pre>
<p>우리는 기능을 테스트하는 간단한 테스트 작업을 필요로하며, <code>HelloJob</code>을 생성하여 인사를 콘솔로 출력합니다.</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public void Execute(IJobExecutionContext context)
 {
  Console.WriteLine("Greetings from HelloJob!");
 }
}</code></pre>
<p>작업을 실행하려면 <code>Start()</code> 메서드를 호출한 직후, <code>Thread.Sleep</code> 앞에 코드를 추가하세요.</p>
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
scheduler.ScheduleJob(job, trigger);</code></pre>
<p>완전한 콘솔 애플리케이션은 이제이처럼 보일 것입니다</p>
<pre data-lang="csharp"><code>using System;
using System.Threading;

using Quartz;
using Quartz.Impl;
using Quartz.Job;

namespace ConsoleApplication1
{
    public class Program
    {
        private static void Main(string[] args)
        {
            try
            {
                Common.Logging.LogManager.Adapter = new Common.Logging.Simple.ConsoleOutLoggerFactoryAdapter {Level = Common.Logging.LogLevel.Info};

                // Grab the Scheduler instance from the Factory 
                IScheduler scheduler = StdSchedulerFactory.GetDefaultScheduler();

                // and start it off
                scheduler.Start();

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
                scheduler.ScheduleJob(job, trigger);

                // some sleep to show what's happening
                Thread.Sleep(TimeSpan.FromSeconds(60));

                // and last shut down the scheduler when you are ready to close your program
                scheduler.Shutdown();
            }
            catch (SchedulerException se)
            {
                Console.WriteLine(se);
            }

            Console.WriteLine("Press any key to close the application");
            Console.ReadKey();
        }
    }

    public class HelloJob : IJob
    {
        public void Execute(IJobExecutionContext context)
        {
            Console.WriteLine("Greetings from HelloJob!");
        }
    }
}</code></pre>
<p>이제 <code>Quartz.NET</code>을 탐험하는 재미가 있습니다! 당신은 자습서를 읽고 계속 할 수 있습니다. <a href="#/quartz-2.x/tutorial/">↗ Quartz.NET 2.x 튜토리얼</a></p>
`,
  en: `<p>Welcome to the Quick Start Guide for Quartz.NET. As you read this guide, expect to see details of:</p>
<ul>
<li>Downloading Quartz.NET</li>
<li>Installing Quartz.NET</li>
<li>Configuring Quartz to your own particular needs</li>
<li>Starting a sample application</li>
</ul>
<h2 id="download-and-install">Download and Install</h2>
<p>You can either download the zip file or use the NuGet package. NuGet package contains only the binaries needed to run Quartz.NET, zip file comes with source code, samples and Quartz.NET server sample application.</p>
<h3 id="zip-archive">Zip Archive</h3>
<p><strong>Short version</strong>: Once you've downloaded Quartz.NET, unzip it somewhere, grab the Quartz.dll and Common.Logging.dll from bin directory and start to use them.</p>
<p>Quartz depends only on single third-party library called Common.Logging (which contains logging abstractions that allow you to use the logging provider that suites you the best).
You need to have Quartz.dll and Commong.Logging.dll beside your app binaries to successfully run Quartz.NET. So just add them as references to your Visual Studio project that uses them.
You can find these dlls from extracted archive from path <strong>bin\\your-target-framework-version\\release\\Quartz</strong>.</p>
<h2 id="nuget-package">NuGet Package</h2>
<p>Couldn't get any simpler than this. Just fire up Visual Studio (with NuGet installed) and add reference to package <strong>Quartz</strong> from package manager extension:</p>
<ul>
<li>Right-click on your project's References and choose <strong>Manage NuGet Packages...</strong></li>
<li>Choose <strong>Online</strong> category from the left</li>
<li>Enter <strong>Quartz</strong> to the top right search and hit enter</li>
<li>Choose <strong>Quartz.NET</strong> from search results and hit install</li>
<li>Done!</li>
</ul>
<p>or from NuGet Command-Line:</p>
<pre data-lang="powershell"><code>Install-Package Quartz</code></pre>
<h2 id="configuration">Configuration</h2>
<p>This is the big bit! Quartz.NET is a very configurable library. There are three ways (which are not mutually exclusive) to supply Quartz.NET configuration information:</p>
<ul>
<li>Programmatically via providing NameValueCollection parameter to scheduler factory</li>
<li>Via standard youapp.exe.config configuration file using quartz-element</li>
<li>quartz.config file in your application's root directory</li>
</ul>
<p>You can find samples of all these alternatives in the Quartz.NET zip file.</p>
<p>Full documentation of available properties is available in the <a href="#/quartz-2.x/configuration/">Quartz Configuration Reference</a>.</p>
<p>To get up and running quickly, a basic quartz.config looks something like this:</p>
<p> quartz.scheduler.instanceName = MyScheduler
 quartz.threadPool.threadCount = 3
 quartz.jobStore.type = Quartz.Simpl.RAMJobStore, Quartz</p>
<p>Remember to set the <strong>Copy to Output Directory</strong> on Visual Studio's file property pages to have value <strong>Copy always</strong>. Otherwise the config will not be seen if it's not in build directory.</p>
<p>The scheduler created by this configuration has the following characteristics:</p>
<ul>
<li>quartz.scheduler.instanceName - This scheduler's name will be "MyScheduler".</li>
<li>quartz.threadPool.threadCount - There are 3 threads in the thread pool, which means that a maximum of 3 jobs can be run simultaneously.</li>
<li>quartz.jobStore.type - All of Quartz's data, such as details of jobs and triggers, is held in memory (rather than in a database).
Even if you have a database and want to use it with Quartz, I suggest you get Quartz working with the RamJobStore before you open up a whole new dimension by working with a database.</li>
</ul>
<p><em>Actually you don't need to define these properties if you don't want to, Quartz.NET comes with sane defaults</em></p>
<h2 id="starting-a-sample-application">Starting a Sample Application</h2>
<p>Now you've downloaded and installed Quartz, it's time to get a sample application up and running. The following code obtains an instance of the scheduler, starts it, then shuts it down:</p>
<p><strong>Program.cs</strong></p>
<pre data-lang="csharp"><code>using System;
using System.Threading;

using Quartz;
using Quartz.Impl;

namespace QuartzSampleApplication
{
    public class Program
    {
        private static void Main(string[] args)
        {
            try
            {
                // Grab the Scheduler instance from the Factory 
                IScheduler scheduler = StdSchedulerFactory.GetDefaultScheduler();

                // and start it off
                scheduler.Start();

                // some sleep to show what's happening
                Thread.Sleep(TimeSpan.FromSeconds(60));

                // and last shut down the scheduler when you are ready to close your program
                scheduler.Shutdown();
            }
            catch (SchedulerException se)
            {
                Console.WriteLine(se);
            }
        }
    }
}</code></pre>
<p>Once you obtain a scheduler using StdSchedulerFactory.GetDefaultScheduler(), your application will not terminate by default until you call scheduler.Shutdown(), because there will be active threads (non-daemon threads).</p>
<p>Now running the program will not show anything. When 10 seconds have passed the program will just terminate. Lets add some logging to console.</p>
<h2 id="adding-logging">Adding logging</h2>
<p><a href="http://netcommon.sourceforge.net/">Common.Logging</a> can be configured to use different logging frameworks under the hood; namely Enterprise Library, Log4Net and NLog.</p>
<p>However, to keep things simple for our example we take the simple route and configure logging using code to just log to the console using Common.Logging basic logging mechanism.</p>
<p>Add the following line to the beginning of your Program.cs</p>
<pre data-lang="csharp"><code>Common.Logging.LogManager.Adapter = new Common.Logging.Simple.ConsoleOutLoggerFactoryAdapter { Level = Common.Logging.LogLevel.Info};</code></pre>
<h2 id="trying-out-the-application-and-adding-jobs">Trying out the application and adding jobs</h2>
<p>Now we should get a lot more information when we start the application.</p>
<pre data-lang="text"><code>11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Quartz.NET properties loaded from configuration file 'c:\\ConsoleApplication1\\bin\\Debug\\quartz.config'
11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Using default implementation for object serializer
11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Using default implementation for ThreadExecutor
11.1.2014 14:52:04 [INFO]  Quartz.Core.SchedulerSignalerImpl - Initialized Scheduler Signaller of type: Quartz.Core.SchedulerSignalerImpl
11.1.2014 14:52:04 [INFO]  Quartz.Core.QuartzScheduler - Quartz Scheduler v.2.2.1.400 created.
11.1.2014 14:52:04 [INFO]  Quartz.Simpl.RAMJobStore - RAMJobStore initialized.
11.1.2014 14:52:04 [INFO]  Quartz.Core.QuartzScheduler - Scheduler meta-data: Quartz Scheduler (v2.2.1.400) 'MyScheduler' with instanceId 'NON_CLUSTERED'
  Scheduler class: 'Quartz.Core.QuartzScheduler' - running locally.
  NOT STARTED.
  Currently in standby mode.
  Number of jobs executed: 0
  Using thread pool 'Quartz.Simpl.SimpleThreadPool' - with 3 threads.
  Using job-store 'Quartz.Simpl.RAMJobStore' - which does not support persistence. and is not clustered.

11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Quartz scheduler 'MyScheduler' initialized
11.1.2014 14:52:04 [INFO]  Quartz.Impl.StdSchedulerFactory - Quartz scheduler version: 2.2.1.400
11.1.2014 14:52:04 [INFO]  Quartz.Core.QuartzScheduler - Scheduler MyScheduler_$_NON_CLUSTERED started.</code></pre>
<p>We need a simple test job to test the functionality, lets create HelloJob that outputs greetings to console.</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public void Execute(IJobExecutionContext context)
 {
  Console.WriteLine("Greetings from HelloJob!");
 }
}</code></pre>
<p>To do something interesting, you need code just after Start() method, before the Thread.Sleep.</p>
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
scheduler.ScheduleJob(job, trigger);</code></pre>
<p>The complete console application will now look like this</p>
<pre data-lang="csharp"><code>using System;
using System.Threading;

using Quartz;
using Quartz.Impl;
using Quartz.Job;

namespace ConsoleApplication1
{
    public class Program
    {
        private static void Main(string[] args)
        {
            try
            {
                Common.Logging.LogManager.Adapter = new Common.Logging.Simple.ConsoleOutLoggerFactoryAdapter {Level = Common.Logging.LogLevel.Info};

                // Grab the Scheduler instance from the Factory 
                IScheduler scheduler = StdSchedulerFactory.GetDefaultScheduler();

                // and start it off
                scheduler.Start();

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
                scheduler.ScheduleJob(job, trigger);

                // some sleep to show what's happening
                Thread.Sleep(TimeSpan.FromSeconds(60));

                // and last shut down the scheduler when you are ready to close your program
                scheduler.Shutdown();
            }
            catch (SchedulerException se)
            {
                Console.WriteLine(se);
            }

            Console.WriteLine("Press any key to close the application");
            Console.ReadKey();
        }
    }

    public class HelloJob : IJob
    {
        public void Execute(IJobExecutionContext context)
        {
            Console.WriteLine("Greetings from HelloJob!");
        }
    }
}</code></pre>
<p>Now go have some fun exploring Quartz.NET! You can continue by reading <a href="#/quartz-2.x/tutorial/">the tutorial</a>.</p>
`
})
