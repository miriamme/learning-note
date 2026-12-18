// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/miscellaneous-features", {
  ko: `<h2 id="plug-ins">플러그인</h2>
<p><code>ISchedulerPlugin</code> 인터페이스는 Quartz로 추가 기능을 연결합니다.</p>
<p>Quartz으로 배송되는 플러그인은 <code>Quartz.Plugins</code> 네임스페이스에 있습니다. 그들은 스케줄러 시작에서 자동 일정 작업을 수행하고, 작업 및 트리거 이벤트의 역사를 로그하고, 가상 머신 종료시 정리를 종료합니다.</p>
<h2 id="jobfactory">JobFactory</h2>
<p>트리거 불이 켜지면, Scheduler의 <code>JobFactory</code>는 관련 작업이 즉시됩니다. 기본 <code>JobFactory</code>은 작업 클래스의 새로운 인스턴스를 활성화합니다. 예를 들어, 애플리케이션의 IoC 또는 DI 컨테이너가 생성하고 작업 인스턴스를 초기화하기 위해 자신의 것을 작성하십시오.</p>
<p><code>IJobFactory</code> 인터페이스와 <code>IScheduler.JobFactory</code> 세터 속성을 참조하십시오.</p>
<blockquote>
<p>Quartz 3.1 이후 <strong>TIP</strong> 내장 Microsoft Dependency Injection Integration, 다른 IoC 컨테이너를 사용할 수 있도록합니다. <a href="#/quartz-3.x/packages/microsoft-di-integration">↗ Microsoft DI 통합</a></p>
</blockquote>
<h2 id="factory-shipped-jobs">'Factory-Shipped' 구인</h2>
<p><code>Quartz.Jobs</code> <code>NuGet</code> 패키지에는 <code>Quartz.Jobs</code> 네임스페이스에서 유틸리티 작업을 수행하여 전자 메일 및 내장 원격 개체를 전송합니다. <a href="https://www.nuget.org/packages/Quartz.Jobs">↗ Quartz.Jobs NuGet package</a></p>
`,
  en: `<h2 id="plug-ins">Plug-Ins</h2>
<p>The <code>ISchedulerPlugin</code> interface plugs additional functionality into Quartz.</p>
<p>The plugins that ship with Quartz are in the <code>Quartz.Plugins</code> namespace. They auto-schedule jobs at scheduler startup, log a history of job and trigger events, and shut the scheduler down cleanly when the virtual machine exits.</p>
<h2 id="jobfactory">JobFactory</h2>
<p>When a trigger fires, the Scheduler's JobFactory instantiates the associated Job. The default JobFactory activates a new instance of the job class. Write your own, for example, to have your application's IoC or DI container create and initialize the job instance.</p>
<p>See the <code>IJobFactory</code> interface and the <code>IScheduler.JobFactory</code> setter property.</p>
<blockquote>
<p><strong>TIP</strong> 
Since Quartz 3.1 there is <a href="#/quartz-3.x/packages/microsoft-di-integration">built-in Microsoft Dependency Injection integration</a>, which also lets you use other IoC containers.</p>
</blockquote>
<h2 id="factory-shipped-jobs">'Factory-Shipped' Jobs</h2>
<p>The <a href="https://www.nuget.org/packages/Quartz.Jobs">Quartz.Jobs NuGet package</a> has utility jobs, in the <code>Quartz.Jobs</code> namespace, for tasks such as sending e-mails and invoking remote objects.</p>
`
})
