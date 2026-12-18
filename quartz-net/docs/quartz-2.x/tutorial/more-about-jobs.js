// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/more-about-jobs", {
  ko: `<p>제2과 같이, 작업은 오히려 쉽게 구현할 수 있습니다. IJob 인터페이스의 실행 방법에 대해 이해해야 할 몇 가지 더 많은 것들이 있습니다., 그리고 <code>JobDetails</code>에 대해.</p>
<p>이 작업을 수행하는 데 필요한 코드가 있지만 특정 유형의 작업의 실제 작업을 수행하는 방법을 알고있는 <code>Quartz.NET</code>은 해당 작업의 인스턴스를 원하는 다양한 속성에 대해 알려야합니다. 이전 섹션에서 간단히 언급 된 <code>JobDetail</code> 클래스를 통해 수행됩니다.</p>
<p><code>JobDetail</code> 인스턴스는 <code>JobBuilder</code> 클래스를 사용하여 내장되어 있습니다. <code>JobBuilder</code>는 유창한 인터페이스를 사용하여 작업의 세부 정보를 설명할 수 있습니다.</p>
<p>지금 잠시 후 <code>Quartz.NET</code> 내의 작업과 작업 인스턴스의 수명주기에 대한 "nature"에 대해 조금 논의하십시오. 먼저, 우리가 제1과에서 본 코드의 스니펫을 살펴 보겠습니다.</p>
<p><strong>Quartz.NET을 사용하여</strong></p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
 .WithIdentity("myJob", "group1")
 .Build();

// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
  .WithIdentity("myTrigger", "group1")
  .StartNow()
  .WithSimpleSchedule(x =&gt; x
   .WithIntervalInSeconds(40)
   .RepeatForever())
  .Build();
  
sched.ScheduleJob(job, trigger);</code></pre>
<p>이제 같은 것과 같이 정의 된 작업 클래스 <strong>HelloJob</strong>을 고려하십시오.</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public void Execute(IJobExecutionContext context)
 {
  Console.WriteLine("HelloJob is executing.");
 }
}</code></pre>
<p>IJobDetail 인스턴스를 일정로 부여하고, 작업의 클래스를 단순히 제공함으로써 실행될 작업을 말합니다. 각 (각각) 스케줄러가 작업을 실행하고, 실행(..) 메소드를 호출하기 전에 클래스의 새로운 인스턴스를 생성합니다. 이 행동의 램션 중 하나는 작업이 아무-argument constructor가 있어야한다는 사실입니다. 또 다른 램션은 작업 클래스에 정의된 데이터 필드가 없다는 것을 의미하지는 않습니다. - 그들의 값은 작업 실행 사이에 보존되지 않습니다.</p>
<p>이제 "작업 인스턴스에 대한 속성/ 구성을 제공 할 수 있는 방법"을 요청하고 싶을 수 있습니다. "나는 실행 사이에 작업의 상태를 추적 할 수 있습니까?" 이러한 질문에 대한 답변은 동일합니다. 키는 <code>JobDataMap</code>이며 <code>JobDetail</code> 객체의 일부입니다.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p><code>JobDataMap</code>은 실행할 때 작업 인스턴스에 사용할 수 있는 작업 객체(serializable) 객체의 수를 파악하기 위해 사용될 수 있습니다. <code>JobDataMap</code>은 IDictionary 인터페이스의 구현이며, 원시적 유형의 저장 및 검색 데이터를 위한 몇 가지 추가 편의 방법을 가지고 있습니다.</p>
<p>여기서는 스케줄러에 작업 추가하기 전에 <code>JobDataMap</code>에 데이터를 입력하는 몇 가지 빠른 스니펫입니다.</p>
<p><code>JobDataMap</code>의 설정 값</p>
<pre data-lang="csharp"><code>// define the job and tie it to our DumbJob class
IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
 .WithIdentity("myJob", "group1") // name "myJob", group "group1"
 .UsingJobData("jobSays", "Hello World!")
 .UsingJobData("myFloatValue", 3.141f)
 .Build();</code></pre>
<p>여기에 작업의 실행 중 <code>JobDataMap</code>에서 데이터를 얻는 빠른 예입니다.</p>
<p><code>JobDataMap</code>의 가치를 얻는다.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public void Execute(JobExecutionContext context)
 {
   JobKey key = context.JobDetail.Key;

   JobDataMap dataMap = context.JobDetail.JobDataMap;

   string jobSays = dataMap.GetString("jobSays");
   float myFloatValue = dataMap.GetFloat("myFloatValue");

   Console.Error.WriteLine("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
} </code></pre>
<p>만약 당신이 지속 가능한 작업 저장소 (이 튜토리얼의 작업 저장소 섹션에서 처리) 당신은 작업 데이터지도에서 어떤 것을 결정하는 데 도움이되어야, 그것은 직렬화되기 때문에, 그들은 따라서 클래스 버전 문제로 머리가된다. 분명히 표준 .NET 유형은 매우 안전해야하지만 그 이상은 어떤 시간 누군가가 직렬화 된 인스턴스를 가지고있는 클래스의 정의를 변경, 관심은 호환성을 파괴하지 않는 것을 가지고있다.</p>
<p>선택적으로, 당신은 <code>AdoJobStore</code> 및 <code>JobDataMap</code>를 모드로 넣을 수 있습니다. primitives 및 문자열은지도에 저장 될 수 있으므로 나중에 직렬화 문제의 가능성을 제거하십시오.</p>
<p><code>JobDataMap</code>의 키의 이름과 일치하는 작업 클래스에 대한 설정 액세스 권한을 추가하면 Quartz의 기본 <code>JobFactory</code> 구현은 작업이 즉시 처리 될 때 설정자를 호출합니다. 따라서 실행 방법 내에서지도에서 값을 명시적으로 얻을 필요가 방지. 이 기능을 사용자 정의 <code>JobFactory</code>을 사용할 때 기본적으로 유지하지 않습니다.</p>
<p>트리거는 <code>JobDataMaps</code>이 그들과 관련있을 수 있습니다. 이 경우, 여러 개의 트리거에 의해 일정한/재포 된 사용을 위해 일정한/재피되는 작업에 저장되는 작업이 있지만, 각 독립적 인 트리거 실행으로 다른 데이터 입력으로 작업에 공급하고 싶습니다.</p>
<p>작업 실행 중 <code>JobExecutionContext</code>에 발견 된 <code>JobDataMap</code>은 편리함을 제공합니다. <code>JobDataMap</code>의 병합은 <code>JobDetail</code>에 발견되고, 한은 전의 동일한 이름의 값을 무시한 후자의 값과 더불어 트리거에서 발견된다.</p>
<p><code>JobExecutionContext</code>의 합병 <code>JobDataMap</code>에서 데이터를 얻는 간단한 예입니다.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public void Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  string jobSays = dataMap.GetString("jobSays");
  float myFloatValue = dataMap.GetFloat("myFloatValue");
  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  Console.Error.WriteLine("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
}</code></pre>
<p>또는 <code>JobFactory</code> "injecting"에 의존하려는 경우 클래스에 데이터 맵 값이 아닌 다음과 같은 것을 볼 수 있습니다.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public string JobSays { private get; set; }
    public float FloatValue { private get; set; }
      
 public void Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  Console.Error.WriteLine("Instance " + key + " of DumbJob says: " + JobSays + ", and val is: " + FloatValue);
    }
}</code></pre>
<p>클래스의 전체 코드가 더 길지만, 실행중인 코드() 메서드는 클리너입니다. 코드가 더 길어지는 것을 주장 할 수도 있습니다. 프로그래머의 IDE가 속성을 자동 생성하는 데 사용되었는지, 실제로 <code>JobDataMap</code>의 값을 검색하기 위해 개별 통화를 손으로 코드하는 것보다, 더 적은 코딩을했다. 선택은 당신입니다.</p>
<h2 id="job-instances">"Instances" 구인</h2>
<p>많은 사용자는 정확히 "작업 인스턴스"을 구성하는 것에 대해 혼란스럽습니다. 우리는 여기에 명확하게하려고하고 아래 섹션에서 작업 상태 및 통화에 대해.</p>
<p>단일 작업 클래스를 만들 수 있으며, <code>JobDetails</code>의 여러 인스턴스를 생성하여 스케줄러 내에서 'instance Definitions'를 저장합니다.</p>
<ul>
<li>속성과 <code>JobDataMap</code>의 자신의 세트와 각각 - 그리고 그들에게 모든 스케줄러를 추가.</li>
</ul>
<p>예를 들어, IJob 인터페이스를 "<code>SalesReportJob</code>"이라고 구현하는 클래스를 만들 수 있습니다. 작업은 코드가 될 수 있습니다. 매개 변수가 전송 (<code>JobDataMap</code>) 을 통해 판매 보고서가 기반해야 판매 사람의 이름을 지정합니다. 해당 작업에 입력한 <code>JobDataMaps</code>에 지정된 "Joe"와 "Mike"가 있는 "<code>SalesReportForJoe</code>"와 "<code>SalesReportForMike</code>"와 같은 작업의 다수 정의 (<code>JobDetails</code>)를 만들지도 모릅니다.</p>
<p>트리거 불이 있을 때, <code>JobDetail</code> (instance 정의) 그것은 적재되고, 작업 클래스는 Scheduler에 구성된 <code>JobFactory</code>를 통해 즉석을 나타냅니다. 기본적으로 <code>JobFactory</code>는 Activator.<code>CreateInstance</code>를 사용하여 작업 클래스의 기본 생성기를 호출하고, <code>JobDataMap</code>의 키 이름을 일치시키는 클래스의 setter 속성을 호출하려고합니다. Application's IoC 또는 DI container produce/initialize job 인스턴스를 가지고 있는 것과 같은 작업을 수행하기 위해 <code>JobFactory</code>의 자체 구현을 만들 수 있습니다.</p>
<p>"Quartz는 "작업 정의"또는 "<code>JobDetail</code> 인스턴스"로 각 저장 <code>JobDetail</code>를 참조하고 "작업 인스턴스"또는 "작업 정의의 인스턴스"로 각 실행 작업을 참조합니다. 보통 "job"이라는 단어를 사용한다면 우리는 이름의 정의 또는 <code>JobDetail</code>를 참조하고 있습니다. 우리가 작업 인터페이스를 구현하는 클래스에 참조 할 때, 우리는 일반적으로 용어 "작업 유형"을 사용합니다.</p>
<h2 id="job-state-and-concurrency">Job State 및 Concurrency</h2>
<p>이제 작업의 상태 데이터 (aka <code>JobDataMap</code>) 및 통화에 대한 추가 메모가 있습니다. Quartz의 행동에 영향을 미치는 작업 클래스에 추가 할 수 있는 몇 가지 속성이 있습니다.</p>
<p><strong>DisallowConcurrentExecution</strong>은 주어진 작업 정의 (그것은 주어진 일 종류에 뜻합니다)의 다수 예를 실행하지 않는 Quartz에게 (그것은 현재로 Quartz을 말하는 일 종류에 추가될 수 있는 특성입니다. 그 안에 말씀을 전하고, 매우 신중하게 선택되었다. 이전 섹션에서 예를 들어, "<code>SalesReportJob</code>"이 속성이 있다면, "SalesREportForJoe"의 하나 예시가 주어진 시간에 실행할 수 있지만, "Sales ReportForMike"의 인스턴스와 동시 실행할 수 있습니다. constraint는 인스턴스 정의 (<code>JobDetail</code>)에 따라 작업 클래스의 인스턴스에 있지 않습니다. 그러나, 그것은 결정 (Quartz의 디자인) 클래스 자체에 수행 속성을 가지고, 그것은 종종 클래스가 코딩하는 방법에 차이를 만들 수 있기 때문에.</p>
<p><strong>PersistJobDataAfterExecution</strong>은 실행 후 <code>JobDetail</code>의 <code>JobDataMap</code>의 저장된 복사본을 업데이트하기 위해 Quartz을 말하는 작업 클래스에 추가 될 수있는 속성입니다 () 방법 완료 (일부로 작업ExecutionException을 던지면), 같은 동일한 작업 (<code>JobDetail</code>)의 다음 실행은 원래 저장 값보다 오히려 업데이트 된 값을받습니다. <strong>DisallowConcurrentExecution</strong> 속성처럼, 이것은 작업 클래스 인스턴스가 아닌 작업 클래스 인스턴스에 적용되지만, 종종 클래스가 코드 (예를 들어 'statefulness')가 실행 방법 내에서 코드에 의해 명시적으로 'under 서둘러'되어야하는지 (예를 들어, 'statefulness'는).</p>
<p><strong>PersistJobDataAfterExecution</strong> 속성을 사용하는 경우 <strong>DisallowConcurrentExecution</strong> 속성을 사용하여 강하게 고려해야하며, 가능한 혼란 (자세한 조건)을 방지하기 위해 동일한 작업 (<code>JobDetail</code>)의 두 인스턴스가 동시 실행될 때 저장되었습니다.</p>
<h2 id="other-attributes-of-jobs">기타 작업의 특성</h2>
<p><code>JobDetail</code> 객체를 통해 작업 인스턴스에 정의 할 수 있는 다른 속성의 빠른 요약입니다.</p>
<ul>
<li>내구성 - 작업이 비 내구성이 있다면, 스케줄러에서 자동으로 삭제됩니다. 더 이상 어떤 활성 트리거와 관련된. 다른 말에서는 비 위험 작업은 트리거의 존재에 의해 경계 된 수명이 있습니다.</li>
<li><strong>RequestsRecovery</strong> - 작업 "복구 복구"가면, 그것은 스케줄러 (즉, 프로세스가 충돌 내에서 실행되는 경우, 또는 기계가 차단됩니다)의 '하드 폐쇄'의 시간 동안 실행됩니다, 그 다음 스케줄러가 다시 시작될 때 재 컴파일됩니다. 이 경우 <code>JobExecutionContext</code>.Recovering 속성은 true로 반환됩니다.</li>
</ul>
<h2 id="jobexecutionexception">JobExecutionException</h2>
<p>마지막으로, 우리는 IJob.Execute(..) 메소드의 몇 가지 세부 사항을 알려야합니다. 실행 방법에서 던져야 하는 예외의 유일한 유형은 <code>JobExecutionException</code>입니다. 이 때문에, 'try-catch' 블록을 사용하여 실행 방법의 전체 내용을 일반적으로 감싸야합니다. 작업이 처리 될 수 있는 예외를 원하는대로 스케줄러의 다양한 지시를 제공하도록 작업이 가능한 작업이 가능한 작업으로 문서에 대한 문서를 찾는 데도 시간이 걸립니다.</p>
`,
  en: `<p>As you saw in Lesson 2, jobs are rather easy to implement. There are just a few more things that you need to understand about
the nature of jobs, about the Execute(..) method of the IJob interface, and about JobDetails.</p>
<p>While a job class that you implement has the code that knows how to do the actual work
of the particular type of job, Quartz.NET needs to be informed about various attributes
that you may wish an instance of that job to have. This is done via the JobDetail class,
which was mentioned briefly in the previous section.</p>
<p>JobDetail instances are built using the JobBuilder class. JobBuilder allows you to describe
your job's details using a fluent interface.</p>
<p>Let's take a moment now to discuss a bit about the 'nature' of jobs and the life-cycle of job instances within Quartz.NET.
First lets take a look back at some of that snippet of code we saw in Lesson 1:</p>
<p><strong>Using Quartz.NET</strong></p>
<pre data-lang="csharp"><code>// define the job and tie it to our HelloJob class
IJobDetail job = JobBuilder.Create&lt;HelloJob&gt;()
 .WithIdentity("myJob", "group1")
 .Build();

// Trigger the job to run now, and then every 40 seconds
ITrigger trigger = TriggerBuilder.Create()
  .WithIdentity("myTrigger", "group1")
  .StartNow()
  .WithSimpleSchedule(x =&gt; x
   .WithIntervalInSeconds(40)
   .RepeatForever())
  .Build();
  
sched.ScheduleJob(job, trigger);</code></pre>
<p>Now consider the job class <strong>HelloJob</strong>  defined as such:</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public void Execute(IJobExecutionContext context)
 {
  Console.WriteLine("HelloJob is executing.");
 }
}</code></pre>
<p>Notice that we give the scheduler a IJobDetail instance, and that it refers to the job to be executed by simply
providing the job's class. Each (and every) time the scheduler executes the job, it creates a new instance of the
class before calling its Execute(..) method. One of the ramifications of this behavior is the fact that jobs must
have a no-argument constructor. Another ramification is that it does not make sense to have data-fields defined
on the job class - as their values would not be preserved between job executions.</p>
<p>You may now be wanting to ask "how can I provide properties/configuration for a Job instance?" and "how can I
keep track of a job's state between executions?" The answer to these questions are the same: the key is the JobDataMap,
which is part of the JobDetail object.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p>The JobDataMap can be used to hold any number of (serializable) objects which you wish to have made available
to the job instance when it executes. JobDataMap is an implementation of the IDictionary interface, and has
some added convenience methods for storing and retrieving data of primitive types.</p>
<p>Here's some quick snippets of putting data into the JobDataMap prior to adding the job to the scheduler:</p>
<p><strong>Setting Values in a JobDataMap</strong></p>
<pre data-lang="csharp"><code>// define the job and tie it to our DumbJob class
IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
 .WithIdentity("myJob", "group1") // name "myJob", group "group1"
 .UsingJobData("jobSays", "Hello World!")
 .UsingJobData("myFloatValue", 3.141f)
 .Build();</code></pre>
<p>Here's a quick example of getting data from the JobDataMap during the job's execution:</p>
<p><strong>Getting Values from a JobDataMap</strong></p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public void Execute(JobExecutionContext context)
 {
   JobKey key = context.JobDetail.Key;

   JobDataMap dataMap = context.JobDetail.JobDataMap;

   string jobSays = dataMap.GetString("jobSays");
   float myFloatValue = dataMap.GetFloat("myFloatValue");

   Console.Error.WriteLine("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
} </code></pre>
<p>If you use a persistent JobStore (discussed in the JobStore section of this tutorial) you should use some care
in deciding what you place in the JobDataMap, because the object in it will be serialized, and they therefore
become prone to class-versioning problems. Obviously standard .NET types should be very safe,  but beyond that,
any time someone changes the definition of a class for which you have serialized instances,
care has to be taken not to break compatibility.</p>
<p>Optionally, you can put AdoJobStore and JobDataMap into a mode where only primitives
and strings can be stored in the map, thus eliminating any possibility of later serialization problems.</p>
<p>If you add properties with set accessor to your job class that correspond to the names of keys in the JobDataMap,
then Quartz's default JobFactory implementation will automatically call those setters when the job is instantiated,
thus preventing the need to explicitly get the values out of the map within your execute method. Note this
functionality is not maintained by default when using a custom JobFactory.</p>
<p>Triggers can also have JobDataMaps associated with them. This can be useful in the case where you have a Job that is stored in the scheduler
for regular/repeated use by multiple Triggers, yet with each independent triggering, you want to supply the Job with different data inputs.</p>
<p>The JobDataMap that is found on the JobExecutionContext during Job execution serves as a convenience. It is a merge of the JobDataMap
found on the JobDetail and the one found on the Trigger, with the values in the latter overriding any same-named values in the former.</p>
<p>Here's a quick example of getting data from the JobExecutionContext's merged JobDataMap during the job's execution:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public void Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  string jobSays = dataMap.GetString("jobSays");
  float myFloatValue = dataMap.GetFloat("myFloatValue");
  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  Console.Error.WriteLine("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
}</code></pre>
<p>Or if you wish to rely on the JobFactory "injecting" the data map values onto your class, it might look like this instead:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
    public string JobSays { private get; set; }
    public float FloatValue { private get; set; }
      
 public void Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;) dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  Console.Error.WriteLine("Instance " + key + " of DumbJob says: " + JobSays + ", and val is: " + FloatValue);
    }
}</code></pre>
<p>You'll notice that the overall code of the class is longer, but the code in the Execute() method is cleaner.
One could also argue that although the code is longer, that it actually took less coding, if the programmer's IDE was used to auto-generate the properties,
rather than having to hand-code the individual calls to retrieve the values from the JobDataMap. The choice is yours.</p>
<h2 id="job-instances">Job "Instances"</h2>
<p>Many users spend time being confused about what exactly constitutes a "job instance".
We'll try to clear that up here and in the section below about job state and concurrency.</p>
<p>You can create a single job class, and store many 'instance definitions' of it within the scheduler by creating multiple instances of JobDetails</p>
<ul>
<li>each with its own set of properties and JobDataMap - and adding them all to the scheduler.</li>
</ul>
<p>For example, you can create a class that implements the IJob interface called "SalesReportJob".
The job might be coded to expect parameters sent to it (via the JobDataMap) to specify the name of the sales person that the sales
report should be based on. They may then create multiple definitions (JobDetails) of the job, such as "SalesReportForJoe"
and "SalesReportForMike" which have "Joe" and "Mike" specified in the corresponding JobDataMaps as input to the respective jobs.</p>
<p>When a trigger fires, the JobDetail (instance definition) it is associated to is loaded,
and the job class it refers to is instantiated via the JobFactory configured on the Scheduler.
The default JobFactory simply calls the default constructor of the job class using Activator.CreateInstance,
then attempts to call setter properties on the class that match the names of keys within the JobDataMap.
You may want to create your own implementation of JobFactory to accomplish things such as having your application's IoC or DI container produce/initialize the job instance.</p>
<p>In "Quartz speak", we refer to each stored JobDetail as a "job definition" or "JobDetail instance",
and we refer to a each executing job as a "job instance" or "instance of a job definition".
Usually if we just use the word "job" we are referring to a named definition, or JobDetail.
When we are referring to the class implementing the job interface, we usually use the term "job type".</p>
<h2 id="job-state-and-concurrency">Job State and Concurrency</h2>
<p>Now, some additional notes about a job's state data (aka JobDataMap) and concurrency.
There are a couple attributes that can be added to your Job class that affect Quartz's behaviour with respect to these aspects.</p>
<p><strong>DisallowConcurrentExecution</strong> is an attribute that can be added to the Job class that tells Quartz not to execute multiple instances
of a given job definition (that refers to the given job class) concurrently.
Notice the wording there, as it was chosen very carefully. In the example from the previous section, if "SalesReportJob" has this attribute,
than only one instance of "SalesReportForJoe" can execute at a given time, but it can execute concurrently with an instance of "SalesReportForMike".
The constraint is based upon an instance definition (JobDetail), not on instances of the job class.
However, it was decided (during the design of Quartz) to have the attribute carried on the class itself, because it does often make a difference to how the class is coded.</p>
<p><strong>PersistJobDataAfterExecution</strong> is an attribute that can be added to the Job class that tells Quartz to update the stored copy of
the JobDetail's JobDataMap after the Execute() method completes (even if it throws a JobExecutionException), such that the next
execution of the same job (JobDetail) receives the updated values rather than the originally stored values.
Like the <strong>DisallowConcurrentExecution</strong> attribute, this applies to a job definition instance, not a job class instance,
though it was decided to have the job class carry the attribute because it does often make a difference to how the class is coded
(e.g. the 'statefulness' will need to be explicitly 'understood' by the code within the execute method).</p>
<p>If you use the <strong>PersistJobDataAfterExecution</strong> attribute, you should strongly consider also using the <strong>DisallowConcurrentExecution</strong> attribute,
in order to avoid possible confusion (race conditions) of what data was left stored when two instances of the same job (JobDetail) executed concurrently.</p>
<h2 id="other-attributes-of-jobs">Other Attributes Of Jobs</h2>
<p>Here's a quick summary of the other properties which can be defined for a job instance via the JobDetail object:</p>
<ul>
<li><strong>Durability</strong> - if a job is non-durable, it is automatically deleted from the scheduler once there are no longer any active triggers associated with it.
In other words, non-durable jobs have a life span bounded by the existence of its triggers.</li>
<li><strong>RequestsRecovery</strong> - if a job "requests recovery", and it is executing during the time of a 'hard shutdown' of the scheduler
(i.e. the process it is running within crashes, or the machine is shut off), then it is re-executed when the scheduler is started again.
In this case, the JobExecutionContext.Recovering property will return true.</li>
</ul>
<h2 id="jobexecutionexception">JobExecutionException</h2>
<p>Finally, we need to inform you of a few details of the IJob.Execute(..) method. The only type of exception
that you should throw from the execute method is the JobExecutionException. Because of this, you should generally wrap the entire contents of the
execute method with a 'try-catch' block. You should also spend some time looking at the documentation for the JobExecutionException,
as your job can use it to provide the scheduler various directives as to how you want the exception to be handled.</p>
`
})
