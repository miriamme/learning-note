// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/configuration-resource-usage-and-scheduler-factory", {
  ko: `<p>Quartz는 모듈 식 방식으로 설계되어 실행을 얻고, 여러 구성 요소가 함께 "잠금"되어야합니다. 다행히도, 일부 돕는 사람이이 작업을 수행 할 수 있습니다.</p>
<p>Quartz 이전에 구성해야 할 주요 구성 요소는 작업이 수행 할 수 있습니다.</p>
<ul>
<li>ThreadPool</li>
<li>JobStore</li>
<li><code>DataSources</code> (필요한 경우)</li>
<li>Scheduler 자체</li>
</ul>
<p><code>ThreadPool</code>은 작업 실행 시 사용하도록 Quartz용 스레드 세트를 제공합니다. 풀에 더 많은 스레드, 동시 실행할 수 있는 작업의 더 큰 수. 그러나, 너무 많은 스레드는 시스템을 끓는 경우가 있습니다. 대부분의 Quartz 사용자는 5 또는 스레드가 많이 있습니다. 그들은 주어진 시간에 100 개 이상의 작업이 있기 때문에 작업은 일반적으로 동시에 실행 할 예정이 아니며 작업은 빠르게 부족합니다. 다른 사용자는 10, 15, 50 또는 100 스레드가 필요합니다. 그들은 다양한 일정으로 트리거의 10s-of-thousands가 있기 때문에 - 10과 100 작업 사이에 평균을 끝내는 모든 순간에 실행하려고합니다. 스케줄러의 풀에 적합한 크기를 찾는 것은 스케줄러를 사용하는 것에 완전히 의존합니다. 실제 규칙이 없습니다. 가능한 한 작은 스레드 수를 유지하기 이외의 다른 (기계의 자원의 술에 대한) -하지만 시간에 실행을 위해 작업에 충분한해야 합니다. 트리거가 도착하는 시간을 보내는 경우, 사용 가능한 실이 아니며, Quartz는 실이 유효하기까지 (쉼) 차단됩니다. 작업이 실행되면, 몇 가지 밀리 초의 수가 있어야합니다. 실을 불문으로 일으킬 수도 있습니다. 스케줄러의 "misfire 임계"의 지속 시간 동안 사용할 수 없을 때 스레드가 없습니다.</p>
<p><code>Quartz.Spi</code> 네임스페이스에 정의된 <code>IThreadPool</code> 인터페이스를 원하는 방식으로 구현할 수 있습니다. Quartz가 기본 제공하는 <code>Quartz.Simpl.SimpleThreadPool</code>은 간단하면서도 실용적인 스레드 풀입니다. 이 <code>IThreadPool</code> 구현은 스레드 수를 고정해 풀 크기를 늘리거나 줄이지 않습니다. 대부분의 Quartz 사용자가 이 풀을 사용하는 만큼 충분히 테스트되었고 안정적으로 동작합니다.</p>
<p><code>JobStores</code>과 <code>DataSources</code>는 이 튜토리얼의 제 9과 토론했습니다. 여기에서 언급 할 가치가있는 것은 모든 <code>JobStores</code>이 IJobStore 인터페이스를 구현한다는 사실입니다. 번들 <code>JobStores</code> 중 하나가 귀하의 요구를 충족시키지 못하면 자신에게 만들 수 있습니다.</p>
<p>마지막으로, Scheduler 인스턴스를 만들 필요가 있습니다. Scheduler 자체는 <code>JobStore</code> 및 <code>ThreadPool</code>의 이름을 부여하고 인스턴스를 넣을 필요가 있습니다.</p>
<h2 id="stdschedulerfactory">StdSchedulerFactory</h2>
<p><code>StdSchedulerFactory</code>은 ISchedulerFactory 인터페이스의 구현입니다. <code>NameValueCollection</code>의 속성 세트를 사용하여 Quartz Scheduler를 생성하고 초기화합니다. 속성은 일반적으로 파일에서 저장하고로드되지만, 직접 공장에 의해 생성 할 수 있습니다. 간단히 공장에 getScheduler()를 호출하면 스케줄러를 생성하고 초기화합니다. (그리고 <code>ThreadPool</code>, <code>JobStore</code> 및 <code>DataSources</code>), 그리고 그 공공 인터페이스에 대한 핸들을 반환합니다.</p>
<p>Quartz 배포의 "docs/config" 디렉터리에 "docs/Configur"의 일부 샘플 구성 (특성 설명 포함)이 있습니다. Quartz 문서의 "Reference"섹션에서 "Configuration"설명서에 완전한 문서를 찾을 수 있습니다.</p>
<h2 id="directschedulerfactory">DirectSchedulerFactory</h2>
<p><code>DirectSchedulerFactory</code>은 또 다른 SchedulerFactory 구현입니다. 더 많은 프로그래밍 방식으로 Scheduler 인스턴스를 만들려면 그에 유용합니다. 이 사용은 일반적으로 다음과 같은 이유로 차별됩니다 : (1) 그것은 사용자가 그들이 무엇을하고있는지 더 큰 이해를 가지고, (2) 그것은 선언 구성을 허용하지 않습니다 - 또는 다른 단어, 당신은 스케줄러의 설정의 모든 하드 코딩을 종료.</p>
<h2 id="logging">로깅</h2>
<p><code>Quartz.NET</code>은 Common.Logging Framework를 사용하여 모든 로깅의 필요성을 사용합니다. Quartz은 많은 로깅 정보를 생성하지 않습니다 - 일반적으로 초기화 중 일부 정보이며 작업이 실행되는 동안 심각한 문제에 대한 메시지 만 사용됩니다. "tune"로 로그인 설정 (출력의 양과 같은, 출력이 간다), 당신은이 문서의 범위를 넘어 Common.Logging 프레임워크를 이해해야 합니다, Common.Logging 문서에 참조하시기 바랍니다. <a href="http://netcommon.sourceforge.net/">↗ Common.Logging framework</a> <a href="http://netcommon.sourceforge.net/documentation.html">↗ Common.Logging Documentation</a></p>
`,
  en: `<p>Quartz is designed in modular way, and therefore to get it running, several components need to be "snapped" together.
Fortunately, some helpers exist for making this happen.</p>
<p>The major components that need to be configured before Quartz can do its work are:</p>
<ul>
<li>ThreadPool</li>
<li>JobStore</li>
<li>DataSources (if necessary)</li>
<li>The Scheduler itself</li>
</ul>
<p>The ThreadPool provides a set of Threads for Quartz to use when executing Jobs.
The more threads in the pool, the greater number of Jobs that can run concurrently.
However, too many threads may bog-down your system.
Most Quartz users find that 5 or so threads are plenty- because they have fewer than 100 jobs at any given time,
the jobs are not generally scheduled to run at the same time, and the jobs are short-lived (complete quickly).
Other users find that they need 10, 15, 50 or even 100 threads - because they have tens-of-thousands
of triggers with various schedules - which end up having an average of between 10 and 100 jobs trying to
execute at any given moment. Finding the right size for your scheduler's pool is completely dependent on
what you're using the scheduler for. There are no real rules, other than to keep the number of threads as
small as possible (for the sake of your machine's resources) - but make sure you have enough for your Jobs to fire on time.
Note that if a trigger's time to fire arrives, and there isn't an available thread,
Quartz will block (pause) until a thread comes available, then the Job will execute -
some number of milliseconds later than it should have. This may even cause the thread to misfire - if
there is no available thread for the duration of the scheduler's configured "misfire threshold".</p>
<p>A IThreadPool interface is defined in the Quartz.Spi namespace, and you can create a IThreadPool implementation in any way you like.
Quartz ships with a simple (but very satisfactory) thread pool named Quartz.Simpl.SimpleThreadPool.
This IThreadPool implementation simply maintains a fixed set of threads in its pool - never grows, never shrinks.
But it is otherwise quite robust and is very well tested - as nearly everyone using Quartz uses this pool.</p>
<p>JobStores and DataSources were discussed in Lesson 9 of this tutorial. Worth noting here, is the fact that all JobStores
implement the IJobStore interface - and that if one of the bundled JobStores does not fit your needs, then you can make your own.</p>
<p>Finally, you need to create your Scheduler instance. The Scheduler itself needs to be given a name and handed
instances of a JobStore and ThreadPool.</p>
<h2 id="stdschedulerfactory">StdSchedulerFactory</h2>
<p>StdSchedulerFactory is an implementation of the ISchedulerFactory interface.
It uses a set of properties (NameValueCollection) to create and initialize a Quartz Scheduler.
The properties are generally stored in and loaded from a file, but can also be created by your program and handed directly to the factory.
Simply calling getScheduler() on the factory will produce the scheduler, initialize it (and its ThreadPool, JobStore and DataSources),
and return a handle to its public interface.</p>
<p>There are some sample configurations (including descriptions of the properties) in the "docs/config" directory of the Quartz distribution.
You can find complete documentation in the "Configuration" manual under the "Reference" section of the Quartz documentation.</p>
<h2 id="directschedulerfactory">DirectSchedulerFactory</h2>
<p>DirectSchedulerFactory is another SchedulerFactory implementation. It is useful to those wishing to create their Scheduler
instance in a more programmatic way. Its use is generally discouraged for the following reasons: (1) it
requires the user to have a greater understanding of what they're doing, and (2) it does not allow for declarative
configuration - or in other words, you end up hard-coding all of the scheduler's settings.</p>
<h2 id="logging">Logging</h2>
<p>Quartz.NET uses the <a href="http://netcommon.sourceforge.net/">Common.Logging framework</a> for all of its logging needs.
Quartz does not produce much logging information - generally just some information during initialization, and
then only messages about serious problems while Jobs are executing. In order to "tune" the logging settings
(such as the amount of output, and where the output goes), you need to understand the Common.Logging framework,
which is beyond the scope of this document, please refer to <a href="http://netcommon.sourceforge.net/documentation.html">Common.Logging Documentation</a>.</p>
`
})
