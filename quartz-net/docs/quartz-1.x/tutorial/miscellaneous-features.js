// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-1.x/tutorial/miscellaneous-features", {
  ko: `<h2 id="plug-ins">플러그인</h2>
<p>Quartz은 플러그인 추가 기능을 위한 인터페이스(ISchedulerPlugin)를 제공합니다.</p>
<p>Quartz로 배송되는 플러그인은 Quartz.Plugins 네임스페이스에서 문서화할 수 있습니다. 그들은 스케줄러 시작시 작업의 자동 배치와 같은 기능을 제공, 작업과 트리거 이벤트의 역사를 기록, 그리고 스케줄러가 가상 머신 종료 때 깨끗하게 종료되도록 보장.</p>
<h2 id="jobfactory">JobFactory</h2>
<p>트리거 불이 켜지면, 작업은 Scheduler에 형성된 <code>JobFactory</code>을 통해 즉시 처리됩니다. 기본적으로 <code>JobFactory</code>은 단순히 작업 클래스의 새로운 인스턴스를 활성화합니다. <code>JobFactory</code>의 자체 구현을 만들고 애플리케이션의 IoC 또는 DI 컨테이너 생성 / 작업 인스턴스를 수행하는 것과 같은 일을 수행 할 수 있습니다.</p>
<p>IJobFactory 인터페이스를 참조하고, 관련 Scheduler.<code>SetJobFactory</code>(제조) 메소드를 참조하십시오.</p>
<h2 id="factory-shipped-jobs">'Factory-Shipped' 구인</h2>
<p>Quartz은 또한 전자 메일 및 내장 원격 개체를 전송하고 같은 일을 위해 애플리케이션에 사용할 수 있는 유틸리티 작업의 수를 제공합니다. 이 아웃 박스 작업은 Quartz.Jobs namespace에서 문서화 될 수 있습니다.</p>
`,
  en: `<h2 id="plug-ins">Plug-Ins</h2>
<p>Quartz provides an interface (ISchedulerPlugin) for plugging-in additional functionality.</p>
<p>Plugins that ship with Quartz to provide various utility capabilities can be found documented in the Quartz.Plugins namespace.
They provide functionality such as auto-scheduling of jobs upon scheduler startup, logging a history of job and trigger events,
and ensuring that the scheduler shuts down cleanly when the virtual machine exits.</p>
<h2 id="jobfactory">JobFactory</h2>
<p>When a trigger fires, the Job it is associated to is instantiated via the JobFactory configured on the Scheduler.
The default JobFactory simply activates a new instance of the job class. You may want to create your own implementation
of JobFactory to accomplish things such as having your application's IoC or DI container produce/initialize the job instance.</p>
<p>See the IJobFactory interface, and the associated Scheduler.SetJobFactory(fact) method.</p>
<h2 id="factory-shipped-jobs">'Factory-Shipped' Jobs</h2>
<p>Quartz also provides a number of utility Jobs that you can use in your application for doing things like sending
e-mails and invoking remote objects. These out-of-the-box Jobs can be found documented in the Quartz.Jobs namespace.</p>
`
})
