// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/more-about-jobs", {
  ko: `<p>작업 클래스는 작업을 수행하는 코드를 보유합니다. <code>Quartz.NET</code>는 각 작업 인스턴스의 속성을 필요로합니다. 이 <code>JobDetail</code>에서 유창한 <code>JobBuilder</code>로 구축되었습니다.</p>
<p>제1과의 코드:</p>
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
  
await sched.ScheduleJob(job, trigger);</code></pre>
<p>작업 클래스 <strong>HelloJob</strong>:</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  await Console.Out.WriteLineAsync("HelloJob is executing.");
 }
}</code></pre>
<p>스케줄러는 작업 클래스를 이름을 지정하는 <code>IJobDetail</code>을 가져옵니다. 때마다 작업을 실행하고 <code>Execute(..)</code>를 호출하기 전에 클래스의 새로운 인스턴스를 생성합니다. 그래서:</p>
<ul>
<li>작업이 no-argument constructor가 있어야한다.</li>
<li>작업 클래스의 데이터 필드는 pointless이므로, 값은 실행 중 유지되지 않습니다.</li>
</ul>
<blockquote>
<p><strong>TIP</strong> Dependency 주입은 종속 주입 기구를 가진, 건축업자는 ASP.NET MVC에 있는 관제사 같이 서비스 의존도를 가지고 갈 수 있습니다.</p>
</blockquote>
<p>작업 인스턴스 구성을 주거나 실행 사이에 작업의 상태를 유지하려면 <code>JobDataMap</code>을 <code>JobDetail</code>에 사용하십시오.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p><code>JobDataMap</code>은 실행할 때 사용하려면 작업 인스턴스의 숫자(serializable) 객체를 보유합니다. <code>IDictionary</code>를 구현하고 primitive 유형의 저장 및 검색에 대한 편의 방법을 추가합니다.</p>
<p>스케줄러에 작업 추가하기 전에 <code>JobDataMap</code>로 데이터를 넣기 :</p>
<p><code>JobDataMap</code>의 설정 값</p>
<pre data-lang="csharp"><code>// define the job and tie it to our DumbJob class
IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
 .WithIdentity("myJob", "group1") // name "myJob", group "group1"
 .UsingJobData("jobSays", "Hello World!")
 .UsingJobData("myFloatValue", 3.141f)
 .Build();</code></pre>
<p>작업의 실행 중 읽으십시오:</p>
<p><code>JobDataMap</code>의 가치를 얻는다.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

        // note: use context.MergedJobDataMap in production code
  JobDataMap dataMap = context.JobDetail.JobDataMap;

  string jobSays = dataMap.GetString("jobSays");
  float myFloatValue = dataMap.GetFloat("myFloatValue");

  await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
}</code></pre>
<p><code>JobStore</code> (작업 저장 참조)를 영구적으로 사용하면 <code>JobDataMap</code>에서 똑똑똑하게됩니다. 그것의 목표는 일관되게, 그래서 그들은 분류하는 문제에 머리 입니다. Standard .NET 타입은 안전합니다. 자신의 클래스의 경우 직렬화 된 인스턴스를 가진 클래스에 어떤 변경은 호환성을 깰 수 없습니다. <a href="#/quartz-3.x/tutorial/job-stores">↗ 작업 저장소</a></p>
<p><code>AdoJobStore</code> 및 <code>JobDataMap</code>는 나중에 직렬화 문제를 규칙 인지도 저장소 만 primitives 및 문자열이있는 모드에 넣을 수 있습니다.</p>
<p>작업 클래스가 <code>JobDataMap</code> 키와 같은 공개 <code>set</code> 액세스 권한을 가진 속성이있는 경우 Quartz의 기본 <code>JobFactory</code>는 작업의 즉석이 될 때 그 세터를 호출하므로 <code>Execute</code>는지도를 읽지 않습니다. 사용자 정의 <code>JobFactory</code>은 기본적으로이하지 않습니다.</p>
<p>트리거도 <code>JobDataMap</code>을 가질 수 있습니다. 여러 트리거가 같은 작업을 실행하면서 각각 다른 데이터를 전달해야 할 때 사용하세요.</p>
<p><code>JobExecutionContext</code>의 <code>JobDataMap</code>은 <code>JobDetail</code>과 <code>Trigger</code>의 <code>JobDataMap</code>을 병합합니다. 트리거의 값은 작업에서 동일한 이름을 덮습니다.</p>
<p>실행 중 합병 <code>JobDataMap</code>을 읽으십시오.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  string jobSays = dataMap.GetString("jobSays");
  float myFloatValue = dataMap.GetFloat("myFloatValue");
  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;)dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
}</code></pre>
<p>또는 <code>JobFactory</code>은 속성에 데이터 맵 값을 주사합니다.</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public string JobSays { private get; set; }
 public float MyFloatValue { private get; set; }

 public async Task Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;)dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + JobSays + ", and val is: " + MyFloatValue);
 }
}</code></pre>
<p>클래스는 더 길지만 <code>Execute()</code>은 더 클리너입니다.</p>
<h2 id="job-instances">"Instances" 구인</h2>
<p>한 가지 작업 클래스는 스케줄러의 많은 인스턴스 정의가있을 수 있습니다. 여러 <code>JobDetails</code>을 만들며, 각각 자신의 속성과 <code>JobDataMap</code>로 만들고 모두 추가합니다.</p>
<p>예를 들어, 작업 클래스 "<code>SalesReportJob</code>"은 <code>JobDataMap</code>의 판매 사람의 이름을 읽습니다. <code>JobDetails</code>, "<code>SalesReportForJoyce</code>"및 "<code>SalesReportForMike</code>", "Joyce"및 "Mike"를 <code>JobDataMaps</code>에서 만들 수 있습니다.</p>
<p>트리거 불이 켜지면 <code>JobDetail</code>가로드되고 작업 클래스는 스케줄러 <code>JobFactory</code>에 의해 즉시 적용됩니다. <code>JobFactory</code>는 <code>Activator.CreateInstance</code>과 함께 작업 클래스의 기본 생성기를 호출하고 <code>JobDataMap</code>의 키와 일치하는 setter 속성을 호출합니다. 자신의 <code>JobFactory</code>를 예를 들어, IoC 또는 DI 컨테이너가 생성하고 작업 인스턴스를 초기화합니다.</p>
<p>Terms:</p>
<table>
<thead>
<tr>
<th>용어</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td>"job 정의"또는 "<code>JobDetail</code> 인스턴스"</td>
<td><code>JobDetail</code> 저장</td>
</tr>
<tr>
<td>"작업 인스턴스"또는 "작업 정의의 인스턴스"</td>
<td>실행 작업</td>
</tr>
<tr>
<td>"작업"</td>
<td>일반적으로 이름 정의 또는 <code>JobDetail</code></td>
</tr>
<tr>
<td>"작업 유형"</td>
<td>작업 인터페이스를 구현하는 클래스</td>
</tr>
</tbody></table>
<h2 id="job-state-and-concurrency">Job State 및 Concurrency</h2>
<p>작업 클래스의 두 속성은 Quartz이 작업의 상태 (its <code>JobDataMap</code>) 및 통화를 처리하는 방법을 변경합니다.</p>
<p><code>[DisallowConcurrentExecution]</code>은 Quartz가 동시 한 일 정의의 여러 인스턴스를 실행하지 않습니다. 그것은 <code>JobDetail</code> 당, 일 종류 당 아닙니다 적용합니다: "<code>SalesReportJob</code>"가 그것인 경우에, 단지 1개의 "<code>SalesReportForJoyce</code>"는 한 번에 달립니다, 그러나 그것은 "<code>SalesReportForMike</code>"를 따라 달릴 수 있습니다. 속성은 종종 클래스가 코드 된 방법에 영향을 미치는 때문에 클래스에 있습니다.</p>
<p><code>[PersistJobDataAfterExecution]</code>은 <code>Execute()</code>가 끝날 때 <code>JobExecutionException</code>이 발생했더라도 Quartz가 <code>JobDetail</code>에 저장된 <code>JobDataMap</code>을 갱신하도록 합니다. 다음에 같은 <code>JobDetail</code>을 실행하면 처음 저장한 값 대신 갱신한 값을 받습니다. 이 특성은 작업 정의마다 적용됩니다. <code>Execute</code> 코드가 상태 유지를 고려해야 하므로 특성 자체는 클래스에 붙입니다.</p>
<p><strong>PersistJobDataAfterExecution</strong>를 사용하는 경우 <code>[DisallowConcurrentExecution]</code>을 사용하는 것도 고려합니다. 그렇지 않으면 동일한 <code>JobDetail</code> 실행의 두 인스턴스가 동시 실행되면 데이터가 남아있는 레이스입니다.</p>
<h2 id="other-attributes-of-jobs">기타 작업의 특성</h2>
<p><code>JobDetail</code>에 설정할 수 있는 다른 속성 :</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td><code>Durability</code></td>
<td>비 내구성 작업은 스케줄러에서 자동으로 삭제됩니다. 활성 트리거가 관련되지 않습니다.</td>
</tr>
<tr>
<td><code>RequestsRecovery</code></td>
<td>스케줄러가 다시 시작될 때 작업이 재조절됩니다. 하드 종료 중에 실행된 경우.</td>
</tr>
</tbody></table>
<p>하드 폐쇄는 프로세스가 충돌하거나 기계가 종료되었습니다. 작업이 다시 실행되면 <code>JobExecutionContext.Recovering</code>은 true를 반환합니다.</p>
<h2 id="jobexecutionexception">JobExecutionException</h2>
<p><code>IJob.Execute(..)</code>에서 던져지는 유일한 예외는 <code>JobExecutionException</code>이므로 일반적으로 시험 캐치 블록에서 전체 방법 몸을 감싸. <code>JobExecutionException</code>는 예외를 처리하는 방법에 스케줄러 지시어를 제공 할 수 있습니다. 문서가 참조됩니다.</p>
`,
  en: `<p>Your job class holds the code that does the work. Quartz.NET also needs the attributes of each job instance; these live in a <code>JobDetail</code>, built with the fluent <code>JobBuilder</code>.</p>
<p>The code from Lesson 1:</p>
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
  
await sched.ScheduleJob(job, trigger);</code></pre>
<p>with the job class <strong>HelloJob</strong>:</p>
<pre data-lang="csharp"><code>public class HelloJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  await Console.Out.WriteLineAsync("HelloJob is executing.");
 }
}</code></pre>
<p>The scheduler gets an <code>IJobDetail</code> that names the job's class. Every time it executes the job, it creates a new instance of the class before calling <code>Execute(..)</code>. So:</p>
<ul>
<li>jobs must have a no-argument constructor;</li>
<li>data fields on the job class are pointless, because their values are not kept between executions.</li>
</ul>
<blockquote>
<p><strong>TIP</strong>  Dependency Injection
With a dependency injection framework, the constructor can take service dependencies, like a controller in ASP.NET MVC.</p>
</blockquote>
<p>To give a job instance configuration, or to keep a job's state between executions, use the <code>JobDataMap</code> on the JobDetail.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p><code>JobDataMap</code> holds any number of (serializable) objects for the job instance to use when it executes. It implements <code>IDictionary</code> and adds convenience methods for storing and retrieving primitive types.</p>
<p>Putting data into the JobDataMap before adding the job to the scheduler:</p>
<p><strong>Setting Values in a JobDataMap</strong></p>
<pre data-lang="csharp"><code>// define the job and tie it to our DumbJob class
IJobDetail job = JobBuilder.Create&lt;DumbJob&gt;()
 .WithIdentity("myJob", "group1") // name "myJob", group "group1"
 .UsingJobData("jobSays", "Hello World!")
 .UsingJobData("myFloatValue", 3.141f)
 .Build();</code></pre>
<p>Reading it during the job's execution:</p>
<p><strong>Getting Values from a JobDataMap</strong></p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

        // note: use context.MergedJobDataMap in production code
  JobDataMap dataMap = context.JobDetail.JobDataMap;

  string jobSays = dataMap.GetString("jobSays");
  float myFloatValue = dataMap.GetFloat("myFloatValue");

  await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
}</code></pre>
<p>With a persistent JobStore (see <a href="#/quartz-3.x/tutorial/job-stores">Job Stores</a>), choose carefully what goes in the <code>JobDataMap</code>. Its objects are serialized, so they are prone to class-versioning problems. Standard .NET types are safe; for your own classes, any change to a class with serialized instances must not break compatibility.</p>
<p><code>AdoJobStore</code> and <code>JobDataMap</code> can be put in a mode where the map stores only primitives and strings, which rules out later serialization problems.</p>
<p>If your job class has properties with a public <code>set</code> accessor named like the <code>JobDataMap</code> keys, Quartz's default JobFactory calls those setters when it instantiates the job, so <code>Execute</code> need not read the map. A custom <code>JobFactory</code> does not do this by default.</p>
<p>Triggers can have <code>JobDataMap</code>s too. Use them when one stored job is fired by several triggers and each trigger should pass different data.</p>
<p>The JobDataMap on the <code>JobExecutionContext</code> merges the <code>JobDataMap</code> of the <code>JobDetail</code> and of the <code>Trigger</code>; the trigger's values override same-named values from the job.</p>
<p>Reading the merged JobDataMap during execution:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public async Task Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  string jobSays = dataMap.GetString("jobSays");
  float myFloatValue = dataMap.GetFloat("myFloatValue");
  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;)dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + jobSays + ", and val is: " + myFloatValue);
 }
}</code></pre>
<p>Or let the JobFactory inject the data map values into properties:</p>
<pre data-lang="csharp"><code>public class DumbJob : IJob
{
 public string JobSays { private get; set; }
 public float MyFloatValue { private get; set; }

 public async Task Execute(IJobExecutionContext context)
 {
  JobKey key = context.JobDetail.Key;

  JobDataMap dataMap = context.MergedJobDataMap;  // Note the difference from the previous example

  IList&lt;DateTimeOffset&gt; state = (IList&lt;DateTimeOffset&gt;)dataMap["myStateData"];
  state.Add(DateTimeOffset.UtcNow);

  await Console.Error.WriteLineAsync("Instance " + key + " of DumbJob says: " + JobSays + ", and val is: " + MyFloatValue);
 }
}</code></pre>
<p>The class is longer, but <code>Execute()</code> is cleaner.</p>
<h2 id="job-instances">Job "Instances"</h2>
<p>One job class can have many instance definitions in the scheduler: create several JobDetails, each with its own properties and JobDataMap, and add them all.</p>
<p>For example, a job class "SalesReportJob" reads the sales person's name from its JobDataMap. You create two JobDetails, "SalesReportForJoyce" and "SalesReportForMike", with "Joyce" and "Mike" in their JobDataMaps.</p>
<p>When a trigger fires, its JobDetail is loaded and the job class is instantiated by the scheduler's JobFactory. The default JobFactory calls the job class's default constructor with <code>Activator.CreateInstance</code>, then calls the setter properties that match the JobDataMap's keys. Write your own JobFactory to, for example, have your IoC or DI container create and initialize the job instance.</p>
<p>Terms:</p>
<table>
<thead>
<tr>
<th>Term</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>"job definition" or "JobDetail instance"</td>
<td>a stored JobDetail</td>
</tr>
<tr>
<td>"job instance" or "instance of a job definition"</td>
<td>an executing job</td>
</tr>
<tr>
<td>"job"</td>
<td>usually a named definition, or JobDetail</td>
</tr>
<tr>
<td>"job type"</td>
<td>the class implementing the job interface</td>
</tr>
</tbody></table>
<h2 id="job-state-and-concurrency">Job State and Concurrency</h2>
<p>Two attributes on the job class change how Quartz handles a job's state (its JobDataMap) and concurrency.</p>
<p><code>[DisallowConcurrentExecution]</code> tells Quartz not to execute multiple instances of one job definition concurrently. It applies per JobDetail, not per job class: if "SalesReportJob" has it, only one "SalesReportForJoyce" runs at a time, but it can run alongside "SalesReportForMike". The attribute is on the class because it often affects how the class is coded.</p>
<p><code>[PersistJobDataAfterExecution]</code> tells Quartz to update the stored JobDataMap of the JobDetail after <code>Execute()</code> completes, even if it throws a JobExecutionException. The next execution of the same JobDetail then receives the updated values instead of the originally stored ones. It also applies per job definition, and is on the class because the code in <code>Execute</code> must be written with the statefulness in mind.</p>
<p>If you use <strong>PersistJobDataAfterExecution</strong>, strongly consider also using <code>[DisallowConcurrentExecution]</code>. Otherwise, when two instances of the same JobDetail run concurrently, which data is left stored is a race.</p>
<h2 id="other-attributes-of-jobs">Other Attributes Of Jobs</h2>
<p>Other properties you can set on a JobDetail:</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>Durability</code></td>
<td>A non-durable job is deleted from the scheduler automatically once no active trigger is associated with it.</td>
</tr>
<tr>
<td><code>RequestsRecovery</code></td>
<td>The job is re-executed when the scheduler starts again, if it was executing during a hard shutdown.</td>
</tr>
</tbody></table>
<p>A hard shutdown means the process crashed or the machine was shut off. When a job is re-executed this way, <code>JobExecutionContext.Recovering</code> returns true.</p>
<h2 id="jobexecutionexception">JobExecutionException</h2>
<p>The only exception to throw from <code>IJob.Execute(..)</code> is JobExecutionException, so generally wrap the whole method body in a try-catch block. A JobExecutionException can also give the scheduler directives on how to handle the exception; see its documentation.</p>
`
})
