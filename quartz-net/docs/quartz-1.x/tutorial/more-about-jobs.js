// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-1.x/tutorial/more-about-jobs", {
  ko: `<p>본 적이 있는 경우, 작업은 오히려 쉽게 구현할 수 있습니다. IJob 인터페이스의 실행 방법에 대해 이해해야 할 몇 가지 더 많은 것들이 있습니다., 그리고 <code>JobDetails</code>에 대해.</p>
<p>구현하는 클래스는 실제 "작업"이지만 Quartz은 당신이해야 할 다양한 속성에 대해 알려야합니다. 이전 섹션에서 간단히 언급 된 <code>JobDetail</code> 클래스를 통해 수행됩니다. 소프트웨어 'archaeologists'는 Java의 Quartz의 이전 인화에 관심이있을 수 있으며 <code>JobDetail</code>의 기능 구현은 작업 인터페이스 자체의 <code>JobDetail</code> 'getter' 메소드를 가지고 각 작업 클래스의 구현에 부과되었습니다. 이 강제적인 작업의 재조합의 거의 동일한 코드에 모든 작업 클래스 - 정말 dumb... 따라서 <code>JobDetail</code> 클래스 생성되었습니다.</p>
<p>지금 잠시 후 <code>Quartz.NET</code> 내의 작업과 작업 인스턴스의 수명주기에 대한 "nature"에 대해 조금 논의하십시오. 먼저, 우리가 제1과에서 본 코드의 스니펫을 살펴 보겠습니다.</p>
<p><strong>Quartz.NET을 사용하여</strong></p>
<pre data-lang="csharp"><code>    // construct a scheduler factory
    ISchedulerFactory schedFact = new StdSchedulerFactory();
    
    // get a scheduler
    IScheduler sched = schedFact.GetScheduler();
    sched.Start();
    
    // construct job info
    JobDetail jobDetail = new JobDetail("myJob", null, typeof(DumbJob));
    // fire every hour
    Trigger trigger = TriggerUtils.MakeHourlyTrigger();
    // start on the next even hour
    trigger.StartTime = TriggerUtils.GetEvenHourDate(DateTime.UtcNow);  
    trigger.Name = "myTrigger";
    sched.ScheduleJob(jobDetail, trigger); </code></pre>
<p>이제 같은 것과 같이 정의 된 작업 클래스 <code>DumbJob</code>을 고려하십시오.</p>
<pre data-lang="csharp"><code>    public class DumbJob : IJob
    {
        public DumbJob() {
        }
    
        public void Execute(JobExecutionContext context)
        {
            Console.WriteLine("DumbJob is executing.");
        }
    }</code></pre>
<p>우리는 'feed'의 스케줄러 <code>JobDetail</code> 인스턴스를 호출하고, 단순히 작업의 클래스를 제공함으로써 작업을 수행 할 수 있음을 알 수 있습니다. 각 (각각) 스케줄러가 작업을 실행하고, 실행(..) 메소드를 호출하기 전에 클래스의 새로운 인스턴스를 생성합니다. 이 행동의 램션 중 하나는 작업이 아무-argument constructor가 있어야한다는 사실입니다. 또 다른 램션은 작업 클래스에 정의된 데이터 멤버가 있다는 것을 의미하지는 않습니다. - 값이 'cleared'로 각 작업이 실행됩니다.</p>
<p>이제 "작업 인스턴스에 대한 속성/ 구성을 제공 할 수 있는 방법"을 요청하고 싶을 수 있습니다. "나는 실행 사이에 작업의 상태를 추적 할 수 있습니까?" 이러한 질문에 대한 답변은 동일합니다. 키는 <code>JobDataMap</code>이며 <code>JobDetail</code> 객체의 일부입니다.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p><code>JobDataMap</code>은 실행할 때 작업 인스턴스에 사용할 수 있는 작업 객체(serializable) 객체의 수를 파악하기 위해 사용될 수 있습니다. <code>JobDataMap</code>은 IDictionary 인터페이스의 구현이며, 원시적 유형의 저장 및 검색 데이터를 위한 몇 가지 추가 편의 방법을 가지고 있습니다.</p>
<p>여기서는 스케줄러에 작업 추가하기 전에 <code>JobDataMap</code>에 데이터를 입력하는 몇 가지 빠른 스니펫입니다.</p>
<p><code>JobDataMap</code>의 설정 값</p>
<pre data-lang="csharp"><code>    jobDetail.JobDataMap["jobSays"] = "Hello World!";
    jobDetail.JobDataMap["myFloatValue"] =  3.141f;
    jobDetail.JobDataMap["myStateData"] = new ArrayList(); </code></pre>
<p>여기에 작업의 실행 중 <code>JobDataMap</code>에서 데이터를 얻는 빠른 예입니다.</p>
<p><code>JobDataMap</code>의 가치를 얻는다.</p>
<pre data-lang="csharp"><code>    public class DumbJob : IJob
    {
        public void Execute(JobExecutionContext context)
        {
            string instName = context.JobDetail.Name;
            string instGroup = context.JobDetail.Group;
    
            JobDataMap dataMap = context.JobDetail.JobDataMap;
    
            string jobSays = dataMap.GetString("jobSays");
            float myFloatValue = dataMap.GetFloat("myFloatValue");
            ArrayList state = (ArrayList) dataMap["myStateData"];
            state.Add(DateTime.UtcNow);
    
            Console.WriteLine("Instance {0} of DumbJob says: {1}", instName, jobSays);
        }
    } </code></pre>
<p>만약 당신이 지속 가능한 작업 저장소 (이 튜토리얼의 작업 저장소 섹션에서 처리) 당신은 작업 데이터지도에서 어떤 것을 결정하는 데 도움이되어야, 그것은 직렬화되기 때문에, 그들은 따라서 클래스 버전 문제로 머리가된다. 분명히 표준 .NET 유형은 매우 안전해야하지만 그 이상은 언제든지 누군가가 직렬화 된 인스턴스가 있는 클래스의 정의를 변경하고, 관심은 호환성을 파괴하지 못하게 촬영해야 합니다. 선택적으로, 당신은 <code>AdoJobStore</code> 및 <code>JobDataMap</code>을 모드로 넣을 수 있습니다. 원시와 문자열은지도에 저장 될 수 있으므로 나중에 직렬화 문제의 가능성을 제거하십시오.</p>
<h3 id="stateful-vs-non-stateful-jobs">Stateful vs. 비 숙련 된 작업</h3>
<p>트리거는 <code>JobDataMaps</code>이 그들과 관련있을 수 있습니다. 이 경우, 여러 개의 트리거에 의해 일정한/재포 된 사용을 위해 일정한/재피되는 작업에 저장되는 작업이 있지만, 각 독립적 인 트리거 실행으로 다른 데이터 입력으로 작업에 공급하고 싶습니다.</p>
<p>작업 실행 중 <code>JobExecutionContext</code>에 발견 된 <code>JobDataMap</code>은 편리함을 제공합니다. <code>JobDataMap</code>의 병합은 <code>JobDetail</code>에 발견되고, 한은 트레거에서 발견, 전의 동일한 이름 값을 무시 한 후의 값과.</p>
<p><code>JobExecutionContext</code>의 합병 <code>JobDataMap</code>에서 데이터를 얻는 간단한 예입니다.</p>
<p><code>JobExecutionContext</code>의 편리/수입 <code>JobDataMap</code>의 가치 얻기</p>
<pre data-lang="csharp"><code>    public class DumbJob : IJob
    {
        public void Execute(JobExecutionContext context)
        {
            string instName = context.JobDetail.Name;
            string instGroup = context.JobDetail.Group;
    
            // Note the difference from the previous example
            JobDataMap dataMap = context.MergedJobDataMap;
    
            string jobSays = dataMap.GetString("jobSays");
            float myFloatValue = dataMap.GetFloat("myFloatValue");
            ArrayList state = (ArrayList) dataMap.Get("myStateData");
            state.Add(DateTime.UtcNow);
    
            Console.WriteLine("Instance {0} of DumbJob says: {1}", instName, jobSays);
        }
    } </code></pre>
<h2 id="statefuljob">StatefulJob</h2>
<p>이제 작업의 상태 데이터에 대한 몇 가지 추가 노트 (aka <code>JobDataMap</code>) : 작업 인스턴스는 "stateful"또는 "non-stateful"으로 정의 할 수 있습니다. 비정상적인 작업은 <code>JobDataMap</code>이 일정에 추가되어 저장됩니다. 이 경우, 작업의 실행 중에 작업 데이터 맵의 내용에 변경된 변경 사항이 손실되고, 다음 작업을 수행 할 때에는 수행되지 않습니다. 당신은 아마 추측, 국가 작업은 단지 반대이다 - 그것의 <code>JobDataMap</code>은 작업의 모든 실행 후 재 저장된다. 작업의 한쪽 효과는 동시 실행할 수 없다는 것입니다. 또는 다른 단어: 작업이 stateful 인 경우, 그리고 트리거는 이미 실행중인 동안 '불'에 시도, 트리거는 (wait) 이전 실행 완료 때까지 차단됩니다.</p>
<p>작업에 상태를 유지하려면 <code>IJob</code> 대신 <code>IStatefulJob</code> 인터페이스를 구현합니다.</p>
<h2 id="job-instances">작업의 'Instances'</h2>
<p>한 최종 지점은 현재에 의해 명백하지 않을 수 있습니다 : 단일 작업 클래스를 만들 수 있으며, <code>JobDetails</code>의 여러 인스턴스를 생성하여 일정 내에서 'instance 정의'를 여러 가지 인스턴스를 저장할 수 있습니다 - 속성과 <code>JobDataMap</code>의 자체 세트와 각각 - 그리고 스케줄러에 모두 추가합니다.</p>
<p>트리거 불이 켜지면, 작업은 Scheduler에 형성된 <code>JobFactory</code>을 통해 즉시 처리됩니다. 기본 <code>JobFactory</code>은 단순히 작업 클래스의 장면 뒤에 <code>Activator.CreateInstance</code>를 호출합니다. <code>JobFactory</code>의 자체 구현을 만들고 애플리케이션의 IoC 또는 DI 컨테이너 생성 / 작업 인스턴스를 수행하는 것과 같은 일을 수행 할 수 있습니다.</p>
<h2 id="other-attributes-of-jobs">기타 작업의 특성</h2>
<p><code>JobDetail</code> 객체를 통해 작업 인스턴스에 정의 할 수 있는 다른 속성의 빠른 요약입니다.</p>
<ul>
<li>내구성 - 작업이 비 내구성이 있다면, 스케줄러에서 자동으로 삭제됩니다.</li>
<li>휘발성 - 작업이 휘발성 인 경우 Quartz 스케줄러의 재시작 사이에 지속되지 않습니다.</li>
<li><code>RequestsRecovery</code> - 작업 "복구 복구"가면, 그것은 스케줄러 (즉, 프로세스가 충돌 내에서 실행되는 경우, 또는 기계가 차단됩니다)의 '하드 폐쇄'의 시간 동안 실행됩니다, 그 다음 스케줄러가 다시 시작될 때 재 컴파일됩니다. 이 경우 <code>JobExecutionContext.IsRecovering</code> 속성은 true로 반환됩니다.</li>
<li><code>JobListeners</code> - 작업은 0 개 이상의 <code>JobListeners</code>을 설정할 수 있습니다. 작업이 실행되면, 리스너는 통보됩니다. <code>JobListeners</code>에 대한 자세한 토론은 <code>TriggerListeners</code> 및 <code>JobListeners</code>의 주제에 전념하는이 문서의 섹션에서 찾을 수 있습니다.</li>
</ul>
<h2 id="the-job-execute-method">Job.Execute(..) 메서드</h2>
<p>마지막으로, 우리는 IJob.Execute(..) 메소드의 몇 가지 세부 사항을 알려야합니다. 실행 방법에서 던져질 수 있는 예외의 유일한 유형은 <code>JobExecutionException</code>입니다. 이 때문에, 'try-catch' 블록을 사용하여 실행 방법의 전체 내용을 일반적으로 감싸야합니다. 작업이 처리 될 수 있는 예외를 원하는대로 스케줄러의 다양한 지시를 제공하도록 작업이 가능한 작업이 가능한 작업으로 문서에 대한 문서를 찾는 데도 시간이 걸립니다.</p>
`,
  en: `<p>As you've seen, jobs are rather easy to implement. There are just a few more things that you need to understand about
the nature of jobs, about the Execute(..) method of the IJob interface, and about JobDetails.</p>
<p>While a class that you implement is the actual "job", Quartz needs to be informed about various attributes
that you may wish the job to have. This is done via the JobDetail class, which was mentioned briefly in the previous section.
Software 'archaeologists' may be interested to know that in an older incarnation of Quartz for Java, the implementation of the
functionality of JobDetail was imposed upon the implementor of each Job class by having all of JobDetail's 'getter' methods on
the Job interface itself. This forced a cumbersome job of re-implementing virtually identical code on every Job class -
which was really dumb... thus JobDetail class was created.</p>
<p>Let's take a moment now to discuss a bit about the 'nature' of jobs and the life-cycle of job instances within Quartz.NET.
First lets take a look back at some of that snippet of code we saw in Lesson 1:</p>
<p><strong>Using Quartz.NET</strong></p>
<pre data-lang="csharp"><code>    // construct a scheduler factory
    ISchedulerFactory schedFact = new StdSchedulerFactory();
    
    // get a scheduler
    IScheduler sched = schedFact.GetScheduler();
    sched.Start();
    
    // construct job info
    JobDetail jobDetail = new JobDetail("myJob", null, typeof(DumbJob));
    // fire every hour
    Trigger trigger = TriggerUtils.MakeHourlyTrigger();
    // start on the next even hour
    trigger.StartTime = TriggerUtils.GetEvenHourDate(DateTime.UtcNow);  
    trigger.Name = "myTrigger";
    sched.ScheduleJob(jobDetail, trigger); </code></pre>
<p>Now consider the job class <em>DumbJob</em> defined as such:</p>
<pre data-lang="csharp"><code>    public class DumbJob : IJob
    {
        public DumbJob() {
        }
    
        public void Execute(JobExecutionContext context)
        {
            Console.WriteLine("DumbJob is executing.");
        }
    }</code></pre>
<p>Notice that we 'feed' the scheduler a JobDetail instance, and that it refers to the job to be executed by simply
providing the job's class. Each (and every) time the scheduler executes the job, it creates a new instance of the
class before calling its Execute(..) method. One of the ramifications of this behavior is the fact that jobs must
have a no-argument constructor. Another ramification is that it does not make sense to have data-members defined
on the job class - as their values would be 'cleared' every time the job executes.</p>
<p>You may now be wanting to ask "how can I provide properties/configuration for a Job instance?" and "how can I
keep track of a job's state between executions?" The answer to these questions are the same: the key is the JobDataMap,
which is part of the JobDetail object.</p>
<h2 id="jobdatamap">JobDataMap</h2>
<p>The JobDataMap can be used to hold any number of (serializable) objects which you wish to have made available
to the job instance when it executes. JobDataMap is an implementation of the IDictionary interface, and has some added convenience methods for storing and retrieving data of primitive types.</p>
<p>Here's some quick snippets of putting data into the JobDataMap prior to adding the job to the scheduler:</p>
<p><strong>Setting Values in a JobDataMap</strong></p>
<pre data-lang="csharp"><code>    jobDetail.JobDataMap["jobSays"] = "Hello World!";
    jobDetail.JobDataMap["myFloatValue"] =  3.141f;
    jobDetail.JobDataMap["myStateData"] = new ArrayList(); </code></pre>
<p>Here's a quick example of getting data from the JobDataMap during the job's execution:</p>
<p><strong>Getting Values from a JobDataMap</strong></p>
<pre data-lang="csharp"><code>    public class DumbJob : IJob
    {
        public void Execute(JobExecutionContext context)
        {
            string instName = context.JobDetail.Name;
            string instGroup = context.JobDetail.Group;
    
            JobDataMap dataMap = context.JobDetail.JobDataMap;
    
            string jobSays = dataMap.GetString("jobSays");
            float myFloatValue = dataMap.GetFloat("myFloatValue");
            ArrayList state = (ArrayList) dataMap["myStateData"];
            state.Add(DateTime.UtcNow);
    
            Console.WriteLine("Instance {0} of DumbJob says: {1}", instName, jobSays);
        }
    } </code></pre>
<p>If you use a persistent JobStore (discussed in the JobStore section of this tutorial) you should use some care
in deciding what you place in the JobDataMap, because the object in it will be serialized, and they therefore
become prone to class-versioning problems. Obviously standard .NET types should be very safe, but beyond that,
anytime someone changes the definition of a class for which you have serialized instances, care has to be taken
not to break compatibility. Optionally, you can put AdoJobStore and JobDataMap into a mode where only primitives
and strings can be stored in the map, thus eliminating any possibility of later serialization problems.</p>
<h3 id="stateful-vs-non-stateful-jobs">Stateful vs. Non-Stateful Jobs</h3>
<p>Triggers can also have JobDataMaps associated with them. This can be useful in the case where you have a Job that
is stored in the scheduler for regular/repeated use by multiple Triggers, yet with each independent triggering,
you want to supply the Job with different data inputs.</p>
<p>The JobDataMap that is found on the JobExecutionContext during Job execution serves as a convenience. It is a merge
of the JobDataMap found on the JobDetail and the one found on the Trigger, with the value in the latter overriding
any same-named values in the former.</p>
<p>Here's a quick example of getting data from the JobExecutionContext's merged JobDataMap during the job's execution:</p>
<p><strong>Getting Values from the JobExecutionContext convenience/merged JobDataMap</strong></p>
<pre data-lang="csharp"><code>    public class DumbJob : IJob
    {
        public void Execute(JobExecutionContext context)
        {
            string instName = context.JobDetail.Name;
            string instGroup = context.JobDetail.Group;
    
            // Note the difference from the previous example
            JobDataMap dataMap = context.MergedJobDataMap;
    
            string jobSays = dataMap.GetString("jobSays");
            float myFloatValue = dataMap.GetFloat("myFloatValue");
            ArrayList state = (ArrayList) dataMap.Get("myStateData");
            state.Add(DateTime.UtcNow);
    
            Console.WriteLine("Instance {0} of DumbJob says: {1}", instName, jobSays);
        }
    } </code></pre>
<h2 id="statefuljob">StatefulJob</h2>
<p>Now, some additional notes about a job's state data (aka JobDataMap): A Job instance can be defined as "stateful" or "non-stateful".
Non-stateful jobs only have their JobDataMap stored at the time they are added to the scheduler. This means that any changes made
to the contents of the job data map during execution of the job will be lost, and will not seen by the job the next time it executes.
You have probably guessed, a stateful job is just the opposite - its JobDataMap is re-stored after every execution of the job.
One side-effect of making a job stateful is that it cannot be executed concurrently. Or in other words: if a job is stateful, and
a trigger attempts to 'fire' the job while it is already executing, the trigger will block (wait) until the previous execution completes.</p>
<p>You 'mark' a Job as stateful by having it implement the IStatefulJob interface, rather than the IJob interface.</p>
<h2 id="job-instances">Job 'Instances'</h2>
<p>One final point on this topic that may or may not be obvious by now: You can create a single job class, and store many
'instance definitions' of it within the scheduler by creating multiple instances of JobDetails - each with its own set of properties
and JobDataMap - and adding them all to the scheduler.</p>
<p>When a trigger fires, the Job it is associated to is instantiated via the JobFactory configured on the Scheduler. The default
JobFactory simply calls Activator.CreateInstance behind the scenes on the job class.
You may want to create your own implementation of JobFactory to accomplish things such as having your application's IoC or
DI container produce/initialize the job instance.</p>
<h2 id="other-attributes-of-jobs">Other Attributes Of Jobs</h2>
<p>Here's a quick summary of the other properties which can be defined for a job instance via the JobDetail object:</p>
<ul>
<li>Durable - if a job is non-durable, it is automatically deleted from the scheduler once there are no longer any active triggers associated with it.</li>
<li>Volatile - if a job is volatile, it is not persisted between re-starts of the Quartz scheduler.</li>
<li>RequestsRecovery - if a job "requests recovery", and it is executing during the time of a 'hard shutdown' of the scheduler (i.e. the process it is running within crashes, or the machine is shut off), then it is re-executed when the scheduler is started again. In this case, the JobExecutionContext.IsRecovering property will return true.</li>
<li>JobListeners - a job can have a set of zero or more JobListeners associated with it. When the job executes, the listeners are notified. More discussion on JobListeners can be found in the section of this document that is dedicated to the topic of TriggerListeners &amp; JobListeners.</li>
</ul>
<h2 id="the-job-execute-method">The Job.Execute(..) Method</h2>
<p>Finally, we need to inform you of a few details of the IJob.Execute(..) method. The only type of exception
that you are allowed to throw from the execute method is the JobExecutionException. Because of this, you should generally wrap the entire
contents of the execute method with a 'try-catch' block. You should also spend some time looking at the documentation for the
JobExecutionException, as your job can use it to provide the scheduler various directives as to how you want the exception to be handled.</p>
`
})
