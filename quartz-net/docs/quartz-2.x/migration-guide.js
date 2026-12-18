// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/migration-guide", {
  ko: `<p>이 문서는 버전 업그레이드 기준에 따라 변경됩니다. 당신은 당신이 뛰어 넘은 각 버전의 단계를 확인해야 합니다. 각 버전의 릴리스 노트를 확인해야 합니다. <a href="https://github.com/quartznet/quartznet/releases">↗ the release notes</a></p>
<p><strong>최신 버전으로 시작하는 새로운 사용자 인 경우이 가이드를 따르는 필요가 없습니다. 튜토리얼에 바로 뛰어</strong></p>
<h2 id="upgrading-to-2-2-from-2-1">2.1에서 2.2로 업그레이드</h2>
<h3 id="database-schema-changes">데이터베이스 스키마 변경</h3>
<p>데이터베이스 스키마는 실행된 트리거 테이블에 대한 예정된 시간을 포함하도록 변경되었습니다. 마이그레이션 스크립트를 실행해야 합니다.</p>
<p>Database/migrations/2.2/ — 데이터베이스에 일치하는 파일을 선택하십시오. <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/2.2">↗ database/migrations/2.2/</a></p>
<p>스크립트의 스케줄러 이름을 확인 - sched_name 컬럼의 기본값은 <code>TestScheduler</code>입니다! 기존 데이터가 있는 경우 스케줄러 이름은 Quartz 구성(quartz.scheduler.instanceName)에서 기존 스케줄러 이름과 동일해야 합니다.</p>
<h3 id="other">다른</h3>
<ul>
<li><code>SchedulerStarting</code>() 메소드가 ISchedulerListener 인터페이스에 추가되었습니다.</li>
<li>dbFailureRetryInterval 매개변수는 <code>DirectSchedulerFactory</code> API에서 제거되었습니다</li>
</ul>
<p>스크립트 내부의 다른 데이터베이스 서버에 대한 변형이 있습니다. 가장 적합한 한 벌을 선택하십시오.</p>
<h2 id="upgrading-to-2-1-from-2-0">2.0에서 2.1으로 업그레이드하는 것</h2>
<ul>
<li><code>NthIncludedDayTrigger</code>은 2.0에서 제거되어야 함을 제거했습니다.</li>
<li>Visual Studio 2008 솔루션 및 프로젝트가 더 이상 없습니다. VS2010 이상이 필요하거나 나중에</li>
</ul>
<h2 id="upgrading-to-2-0-from-1-0">1.0에서 2.0으로 업그레이드하는 것</h2>
<h3 id="database-schema-changes-1">데이터베이스 스키마 변경</h3>
<p>데이터베이스는 1.0 버전 이후 변경되었습니다. 데이터베이스 마이그레이션 스크립트를 실행해야 합니다.</p>
<p> <a href="https://github.com/quartznet/quartznet/blob/main/database/migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql">database/migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql</a></p>
<p>스크립트는 SQL Server로 만들어져 있지만 다른 사람들을 위해 작업해야 합니다. 특정 데이터베이스에 필요한 경우 스크립트를 조정할 수 있습니다. <strong>항상 생산의 업그레이드 전에 비생산 서버에 마이그레이션을 테스트</strong></p>
<h3 id="api-changes">API 변경 사항 설명</h3>
<p>버전 2.0의 가장 명백한 차이는 API에 상당한 변화입니다. 이 변경은 다음과 같습니다. 수집 및 일반을 사용하는 API를 현대화하고, 주변과 중복을 제거하고 클라이언트 코드에 공개되지 않아야하는 숨기거나, 우려의 분리를 개선하고 핵심 엔티티티 (jobs and triggers)와 함께 작업하기위한 Domain Specific Language (DSL)를 소개합니다.</p>
<p>API 변경은 크게, 그리고 "새로운 방법"의 사용은 매우 격려, 버전 2.0과 함께 빠르게 작동 할 수 있는 일부 공식 (search-and-replace) 기술이 있습니다. 더 많은 정보를 위한 이동 가이드를 보십시오.</p>
<p><strong>가장 중요한 API 변경 사항 개요:</strong></p>
<p>반환 API 방법 (또는 매개 변수로 가져 오기) 배열은 이제 반환 (또는 소요) 유형 수집. 예를 들어, <code>GetJobGroupNames</code>(): string[] 우리는 이제 <code>GetJobGroupNames</code>()를 가지고 있습니다: IList&lt;string&gt; 작업과 트리거 식별은 이제 <code>JobKey</code> 및 <code>TriggerKey</code>를 기반으로 합니다. 키는 이름과 그룹 모두 포함합니다. 특정 작업/중거에서 작동 하는 방법 이제 매개 변수로 키를 이동합니다. 예를 들어, <code>GetTrigger</code>(<code>TriggerKey</code> 키): ITrigger, <code>GetTrigger</code>(string name, string group): 트리거. ITrigger는 이제 클래스보다는 인터페이스입니다. ISimpleTrigger, ICronTrigger 등 건설 작업 및 트리거를위한 새로운 DSL / 빌더 기반 API :</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;SimpleJob&gt;()
 .WithIdentity("job1", "group1")
 .Build();

ITrigger trigger = TriggerBuilder.Create()
 .WithIdentity("trigger1", "group1")
 .StartAt(DateBuilder.FutureDate(2, IntervalUnit.Hour))
 .WithSimpleSchedule(x =&gt; x.RepeatHourlyForever())
 .ModifiedByCalendar("holidays")
 .Build();</code></pre>
<p>날짜의 쉬운 건축과 관련있는 <code>TriggerUtils</code> 방법 새로운 <code>DateBuilder</code> 종류로 이동되었습니다, 그것은 static 수입품과 함께 트리거 시작과 끝 시간, 등을 위한 날짜 인스턴스를 창조할 수 있습니다.</p>
<pre data-lang="csharp"><code>// build a date for 9:00 am on Halloween
DateTimeOffset runDate = DateBuilder.DateOf(0, 0, 9, 31, 10);

// build a date 2 hours in the future
DateTimeOffset myDate = DateBuilder.FutureDate(2, IntervalUnit.Hour);</code></pre>
<p>IStatefulJob 인터페이스는 IJob 구현에 대한 새로운 클래스 레벨 속성의 호의에 감안되었습니다 (모든 속성을 사용하여 오래된 IStateful Job 인터페이스의 그와 동일하게 생산) :</p>
<pre data-lang="csharp"><code>// instructs the scheduler to re-store the Job's JobDataMap contents after execution completes
[PersistJobDataAfterExecution]
public class MyJob : IJob
{
}</code></pre>
<pre data-lang="csharp"><code>// instructs the scheduler to block other instances of the same job (by JobKey) from executing when one already is
[DisallowConcurrentExecution]
public class MyJob : IJob
{
}</code></pre>
<p><code>JobListener</code> 및 <code>TriggerListener</code>의 사용으로 서명 변경 사항</p>
<ul>
<li>"global"와 "non-global"의 구별 제거</li>
<li><code>JobDetails</code>과 Triggers는 더 이상 리스너의 이름과 구성되지 않습니다, 대신 리스너는 그들이 관심있는 작업 / 트리거를 식별.</li>
<li>Listeners는 이제 Matcher 인스턴스 세트를 할당합니다. 작업/대중에 맞는 규칙을 제공하므로 이벤트를 수신합니다.</li>
<li>인스트럭터는 이제 Scheduler API와 직접 <code>ListenerManager</code> API를 통해 관리됩니다.</li>
</ul>
<p><strong>다른 변경 사항</strong></p>
<ul>
<li><code>SchedulerException</code> 클래스와 클래스 계층은 정리되었습니다.</li>
<li><code>DateIntervalTrigger</code>은 <code>CalendarIntervalTrigger</code> (또는 콘크리트 클래스가 더 정확히 <code>CalendarIntervalTriggerImpl</code>)로 이름을 변경했습니다.</li>
<li>작업의 "volatility"의 표기 (property) 및 트리거가 제거되었습니다.</li>
<li>새로운 트리거 불 명령 <code>MisfireInstruction</code>.<code>IgnoreMisfirePolicy</code>는 모든 불 취급에서 선택적으로 무시되는 그런 방법으로 트리거를 형성하게 합니다. 다른 말에서는, 그것은 할 수 없기 때문에 실행을 것이다, 특별한 취급 - 한 샷 (비 복사) 트리거의 많은 설치와 함께 성능의 특히 향상을위한 훌륭한 옵션.</li>
<li>Trigger's <code>CompareTo</code>() 메소드는 이제 Equals() 메소드에 올바르게 리팅되어, 트리거의 열쇠를 비교하여 다음 실행 시간보다는 마찬가지입니다. 실행 시간, 우선 순위 및 키에 따라 트리거를 정렬하는 새로운 Comparator는 Trigger.<code>TriggerTimeComparator</code>로 추가되었습니다.</li>
</ul>
<h2 id="new-features">새로운 기능 설명</h2>
<ul>
<li>Scheduler.Clear() 메서드는 편리한(그리고 위험한!) 메서드를 제공하여 스케줄러에서 모든 작업, 트리거 및 캘린더를 제거할 수 있습니다.</li>
<li>Scheduler.<code>ScheduleJobs</code>(IDictionary&lt;IJobDetail, IList&lt;ITrigger&gt;&gt; 트리거와직원, 불린 대체) 방법은 작업과 트리거의 편리한 대량 추가를 제공합니다.</li>
<li>Scheduler.<code>UnscheduleJobs</code>(IList&lt;<code>TriggerKey</code>&gt; 트리거키) 방법은 작업의 편리한 대량의 비품을 제공합니다.</li>
<li>Scheduler.<code>DeleteJobs</code>(IList&lt;<code>JobKey</code>&gt; jobKeys) 메소드는 작업의 편리한 대량 탈수(및 관련 트리거)를 제공합니다.</li>
<li>Scheduler.<code>CheckExists</code>(<code>JobKey</code> jobKey) 및 Scheduler.CheckEXists(<code>TriggerKey</code> 트리거키) 메소드는 작업/ 트리거 키의 독특함을 결정하는 편리한 방법을 제공합니다(이전에는 이름을 검색하고 결과가 null인지 확인합니다).</li>
<li><code>AdoJobStore</code> 이제 여러 개의 별도의 스케줄러 인스턴스에 의해 사용되는 테이블의 한 세트를 허용합니다.</li>
<li><code>AdoJobStore</code>은 이제 BLOB 칼럼을 사용하지 않고 비핵 트리거 구현을 저장 할 수 있으며, 새로운 <code>TriggerPersistenceDelegate</code> 인터페이스를 통해 사용자 정의 트리거 유형의 구현자가 구현할 수 있습니다.</li>
<li>Cron expressions는 이제 "달의 마지막 날"과 "달의 마지막 주일" 표현을 지정할 수 있는 능력을 지원한다. 예를 들어: "L-3"(달의 마지막에서 3 일 후) 또는 "L-3W"(주일을 월 마지막 날로부터 3 일 후에 나옵니다).</li>
<li>XML 파일에는 현재 스케줄링 데이터가 포함된 데이터가 저장되어 있는 경우, 파일이 처리됩니다. (신청이 시작된 후 몇 번을 실행해야 하는 트리거에 사용). 스코마에서: &lt;xs:element name="start-time-seconds-in-future" type="xs:nonNegativeInteger"/&gt;</li>
<li>XML 파일 스키마는 이제 트리거의 'priority' 속성을 지정합니다.</li>
<li>Quartz로 배송하는 코어 작업에 <code>DirectoryScanJob</code>을 추가, 또한 <code>FileScanJob</code>를 사전 제작하는 최소 연령 매개 변수를 추가.</li>
</ul>
<h2 id="miscellaneous">Miscellaneous</h2>
<p>다양한 성능 개선, 포함 (그러나 제한되지 않음):</p>
<ul>
<li>배치-액체 트리거에 대한 능력은 매우 바쁜 스케줄러의 성능 향상을 제공 할 수 있는, 실행 될 준비가되어 있습니다.</li>
<li>일괄 처리 / 작업 및 트리거의 제거 방법 ( "새로운 기능")</li>
<li>트리거는 새로운 불 명령 옵션, <code>MisfireInstruction</code>.<code>IgnoreMisfirePolicy</code>, 당신이 트리거 (s)에 대한 불 처리가 필요하지 않은 경우 유용 할 수 있습니다, 성능 이득의 이점을 가져와</li>
</ul>
`,
  en: `<p><em>This document outlines changes needed per version upgrade basis. You need to check the steps for each version you are jumping over. You should also check <a href="https://github.com/quartznet/quartznet/releases">the release notes</a> for each version.</em></p>
<p><strong>If you are a new user starting with the latest version, you don't need to follow this guide. Just jump right to <a href="#/quartz-2.x/tutorial/">the tutorial</a></strong></p>
<h2 id="upgrading-to-2-2-from-2-1">Upgrading to 2.2 from 2.1</h2>
<h3 id="database-schema-changes">Database schema changes</h3>
<p>Database schema has changed to include the scheduled time for fired triggers table. You need to run the migration script:</p>
<p> <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/2.2">database/migrations/2.2/</a> — pick the file matching your database</p>
<p><strong>Make sure you check the scheduler name in the script - the default value of sched_name column is TestScheduler! If you have existing data the scheduler name should correspond to your existing scheduler name in Quartz configuration (quartz.scheduler.instanceName).</strong></p>
<h3 id="other">Other</h3>
<ul>
<li>SchedulerStarting() method was added to ISchedulerListener interface</li>
<li>dbFailureRetryInterval parameter was removed from DirectSchedulerFactory API</li>
</ul>
<p>There are variations for different database server inside the script. Choose the one suiting you the best.</p>
<h2 id="upgrading-to-2-1-from-2-0">Upgrading to 2.1 from 2.0</h2>
<ul>
<li>NthIncludedDayTrigger was removed that was supposed to be removed in 2.0</li>
<li>There are no Visual Studio 2008 solutions and projects anymore, you need VS2010 or later</li>
</ul>
<h2 id="upgrading-to-2-0-from-1-0">Upgrading to 2.0 from 1.0</h2>
<h3 id="database-schema-changes-1">Database schema changes</h3>
<p>Database has changed since 1.0 version. You need to run the database migration script:</p>
<p> <a href="https://github.com/quartznet/quartznet/blob/main/database/migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql">database/migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql</a></p>
<p>The script is made for SQL Server, but should work for others. You can adapt the script when needed for your specific database. <strong>Always test the migration on non-production server before upgrading production</strong></p>
<h3 id="api-changes">API Changes</h3>
<p>The most obvious differences with version 2.0 are the significant changes to the API.
These changes have aimed to: modernize the API to use collections and generics, remove ambiguities and redundancies,
hide/remove methods that should not be public to client code, improve separation of concerns, and introduce
a Domain Specific Language (DSL) for working with the core entities (jobs and triggers).</p>
<p>While the API changes are significant, and the usage of the "new way of doing things" is highly encouraged,
there are some formulaic (search-and-replace) techniques that can be used to get 1.x code quickly working with version 2.0.
See the migration guide for more information.</p>
<p><strong>Outline of most significant API changes:</strong></p>
<p>API methods that return (or take as parameters) arrays now return (or take) typed collections.
For example, rather than GetJobGroupNames(): string[] we now have GetJobGroupNames(): IList&lt;string&gt;
Job and Trigger identification is now based on JobKey and TriggerKey. Keys include both a name and group.
Methods which operate on particular jobs/triggers now take keys as the parameter. For example, GetTrigger(TriggerKey key): ITrigger,
rather than GetTrigger(string name, string group): Trigger.
ITrigger is now an interface, rather than a class. Likewise for ISimpleTrigger, ICronTrigger, etc.
New DSL/builder-based API for construction Jobs and Triggers:</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;SimpleJob&gt;()
 .WithIdentity("job1", "group1")
 .Build();

ITrigger trigger = TriggerBuilder.Create()
 .WithIdentity("trigger1", "group1")
 .StartAt(DateBuilder.FutureDate(2, IntervalUnit.Hour))
 .WithSimpleSchedule(x =&gt; x.RepeatHourlyForever())
 .ModifiedByCalendar("holidays")
 .Build();</code></pre>
<p>Methods from TriggerUtils related to easy construction of Dates have been moved to new DateBuilder class,
that can be used with static imports to nicely create Date instances for trigger start and end times, etc.</p>
<pre data-lang="csharp"><code>// build a date for 9:00 am on Halloween
DateTimeOffset runDate = DateBuilder.DateOf(0, 0, 9, 31, 10);

// build a date 2 hours in the future
DateTimeOffset myDate = DateBuilder.FutureDate(2, IntervalUnit.Hour);</code></pre>
<p>The IStatefulJob interface has been deprecated in favor of new class-level attributes for IJob implementations
(using both attributes produces equivalent to that of the old IStatefulJob interface):</p>
<pre data-lang="csharp"><code>// instructs the scheduler to re-store the Job's JobDataMap contents after execution completes
[PersistJobDataAfterExecution]
public class MyJob : IJob
{
}</code></pre>
<pre data-lang="csharp"><code>// instructs the scheduler to block other instances of the same job (by JobKey) from executing when one already is
[DisallowConcurrentExecution]
public class MyJob : IJob
{
}</code></pre>
<p><strong>Significant changes to usage of JobListener and TriggerListener</strong></p>
<ul>
<li>Removal of distinction between "global" and "non-global" listeners</li>
<li>JobDetails and Triggers are no longer configured with a list of names of listeners to notify, instead listeners identify which jobs/triggers they're interested in.</li>
<li>Listeners are now assigned a set of Matcher instances - which provide matching rules for jobs/triggers they wish to receive events for.</li>
<li>Listeners are now managed through a ListenerManager API, rather than directly with the Scheduler API.</li>
</ul>
<p><strong>Other changes</strong></p>
<ul>
<li>The SchedulerException class and class hierarchy has been cleaned up.</li>
<li>DateIntervalTrigger was renamed to CalendarIntervalTrigger (or more exactly the concrete class is now CalendarIntervalTriggerImpl).</li>
<li>The notion (property) of "volatility" of jobs and triggers has been eliminated.</li>
<li>New trigger misfire instruction MisfireInstruction.IgnoreMisfirePolicy lets a trigger be configured in such a way
 that it is selectively ignored from all misfire handling. In other words, it will fire as soon as it can, with no special handling -
 a great option for improving performance particularly with setups that have lots of one-shot (non-repeating) triggers.</li>
<li>Trigger's CompareTo() method now correctly relates to its Equals() method, in that it compares the trigger's key, rather than next fire time.
A new Comparator that sorts triggers according to fire time, priority and key was added as Trigger.TriggerTimeComparator.</li>
</ul>
<h2 id="new-features">New Features</h2>
<ul>
<li>Scheduler.Clear() method provides convenient (and dangerous!) way to remove all jobs, triggers and calendars from the scheduler.</li>
<li>Scheduler.ScheduleJobs(IDictionary&lt;IJobDetail, IList&lt;ITrigger&gt;&gt; triggersAndJobs, boolean replace) method provides convenient bulk addition of jobs and triggers.</li>
<li>Scheduler.UnscheduleJobs(IList&lt;TriggerKey&gt; triggerKeys) method provides convenient bulk unscheduling of jobs.</li>
<li>Scheduler.DeleteJobs(IList&lt;JobKey&gt; jobKeys) method provides convenient bulk deletion of jobs (and related triggers).</li>
<li>Scheduler.CheckExists(JobKey jobKey) and Scheduler.CheckExists(TriggerKey triggerKey) methods provides convenient way to determine uniqueness of job/trigger keys (as opposed to old have of having to retrieve the job/trigger by name and then check whether the result was null).</li>
<li>AdoJobStore now allows one set of tables to be used by multiple distinct scheduler instances</li>
<li>AdoJobStore is now capable of storing non-core Trigger implementations without using BLOB columns, through the use of the new TriggerPersistenceDelegate interface, which can (optionally) be implemented by implementers of custom Trigger types.</li>
<li>Cron expressions now support the ability to specify an offset for "last day of month" and "last weekday of month" expressions. For examples: "L-3" (three days back from the last of the month) or "L-3W" (nearest weekday to the day three days back from the last day of the month).</li>
<li>XML files containing scheduling data now have a way to specify trigger start times as offsets into the future from the time the file is processed (useful for triggers that need to begin firing some time after the application is launched/deployed).
 From schema: &lt;xs:element name="start-time-seconds-in-future" type="xs:nonNegativeInteger"/&gt;</li>
<li>XML file schema now supports specifying the 'priority' property of triggers.</li>
<li>Added DirectoryScanJob to core jobs that ship with Quartz, also added minimum age parameter to pre-existing FileScanJob.</li>
</ul>
<h2 id="miscellaneous">Miscellaneous</h2>
<p>Various performance improvements, including (but not limited to):</p>
<ul>
<li>Ability to batch-acquire triggers that are ready to be fired, which can provide performance improvements for very busy schedulers</li>
<li>Methods for batch addition/removal of jobs and triggers (see "New Features")</li>
<li>Triggers have a new misfire instruction option, MisfireInstruction.IgnoreMisfirePolicy, which may be useful if you do not require misfire handling for your trigger(s), and want to take advantage of a performance gain</li>
</ul>
`
})
