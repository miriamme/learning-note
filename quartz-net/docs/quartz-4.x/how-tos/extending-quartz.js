// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/extending-quartz", {
  ko: `<p>Quartz을 확장하여 인터페이스를 구현하거나 개방형 기본 클래스에서 파생하여 내부에 반사하지 마십시오.</p>
<h2 id="the-open-seams">오픈 솔기</h2>
<table>
<thead>
<tr>
<th>당신이 원하는 설명</th>
<th>Seam</th>
<th>페이지</th>
</tr>
</thead>
<tbody><tr>
<td>새로운 스케쥴링 데이터</td>
<td><code>IJobStore</code></td>
<td><a href="#/quartz-4.x/how-tos/custom-job-store">작업 저장소 직접 만들기</a></td>
</tr>
<tr>
<td>기존 저장소의 동작을 추가합니다.</td>
<td><code>DelegatingJobStore</code>을 설명합니다. — 모든 멤버 <code>virtual</code>.</td>
<td><a href="#/quartz-4.x/how-tos/custom-job-store#decorating-a-store">저장소을 장식하는 설명.</a></td>
</tr>
<tr>
<td>배송된 방언 없이 데이터베이스 지원</td>
<td>subclass <code>StdAdoDelegate</code></td>
<td><a href="#/quartz-4.x/how-tos/dialect-delegate">새 데이터베이스용 드라이버 델리게이트</a></td>
</tr>
<tr>
<td>자체의 트리거 가족을 저장합니다.</td>
<td><code>ITriggerPersistenceDelegate</code></td>
<td><a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">사용자 정의 트리거 저장하기</a></td>
</tr>
<tr>
<td><code>QRTZ_LOCKS</code> 행을 대체합니다.</td>
<td><code>ILockHandler</code></td>
<td><a href="#/quartz-4.x/how-tos/lock-handler">잠금 처리기 직접 만들기</a></td>
</tr>
<tr>
<td>트리거 또는 달력 유형을 추가합니다.</td>
<td><code>TriggerBase</code> / <code>BaseCalendar</code>, 각 JSON 패키지의 serializer</td>
<td><a href="#/quartz-4.x/packages/system-text-json">System.Text.Json 직렬화</a></td>
</tr>
<tr>
<td>Wrap 또는 proxy를 스케줄러에</td>
<td><code>DelegatingScheduler</code>을 설명합니다. — 모든 멤버 <code>virtual</code>.</td>
<td><a href="#/quartz-4.x/tutorial/testing">테스트</a></td>
</tr>
<tr>
<td>각 일의 Run code</td>
<td><code>IJobExecutionMiddleware</code></td>
<td><a href="#/quartz-4.x/tutorial/job-execution-middleware">작업 실행 미들웨어</a></td>
</tr>
<tr>
<td>React가 스케줄러 이벤트</td>
<td><code>IJobListener</code>, <code>ITriggerListener</code>, <code>ISchedulerListener</code>, <code>ISchedulerPlugin</code></td>
<td><a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">트리거 및 작업 리스너</a></td>
</tr>
<tr>
<td>작업이 건설되는 방법, 유형이로드되는 방법, 작업이 예정되어 있습니다</td>
<td><code>IJobFactory</code>, <code>ITypeLoader</code>, <code>IThreadPool</code></td>
<td><a href="#/quartz-4.x/configuration/reference">설정 레퍼런스</a></td>
</tr>
<tr>
<td>스케줄러가 실행되고 놓은 것을 계속합니다.</td>
<td><code>IExecutionHistoryStore</code></td>
<td><a href="#/quartz-4.x/packages/http-api#execution-history">실행의 역사</a></td>
</tr>
<tr>
<td>다른 곳에서 대시보드를 구합니다.</td>
<td><code>IQuartzApiClient</code></td>
<td><a href="#/quartz-4.x/packages/dashboard">대시보드</a></td>
</tr>
</tbody></table>
<p><code>Use*</code> 또는 <code>Add*</code> 방법 <code>IQuartzBuilder</code> 또는 <code>IPersistentStoreBuilder</code>를 통해 각각 등록하십시오. 등록은 첫 번째 윈 (<code>TryAdd</code>): 배송 대신 귀하의 등록, <code>UseSqlServer</code>, <code>UsePostgres</code> 또는 <code>UseGenericDatabase</code> 전에 지속점에 대한, 각각의 그 자체 드라이버 delegate를 이름을 지정합니다.</p>
<p><code>src/Quartz.Documentation.Samples</code>은 친구 어셈블리가 아니지만 <code>StdAdoDelegate</code> 하위 클래스와 완전한 <code>ITriggerPersistenceDelegate</code>를 컴파일하므로 <code>Quartz.Impl.AdoJobStore</code> 키트가 유형이 잃는 경우 빌드가 실패합니다.</p>
<h2 id="two-promises-that-make-a-seam-safe-to-extend">2개는 솔기 안전을 만들기 위하여 약속합니다</h2>
<p>4.x를 가로지르는 둘 다, 그래서 나중에 방출은 당신의 끊기 없이 collaborator를 더 주어서 좋습니다:</p>
<ul>
<li><strong>콜러레이터는 컨텍스트 객체를 넣고, 매개변수 목록이 없습니다.</strong> <code>DriverDelegateContext</code>, <code>LockHandlerContext</code>, <code>TriggerPersistenceDelegateContext</code>, <code>TriggerAcquisitionRequest</code>, <code>TriggerAcquisitionCriteria</code>, <code>TriggerFiredBundle</code> 및 <code>SchedulerIdentity</code>에는 공공 매개 변수가없는 생성기 및 <code>init</code> 속성이 있습니다. 새로운 다텀은 새로운 비 <code>required</code> 속성입니다: 소스 및 바이너리 호환.</li>
<li><strong>공용 인터페이스에 추가된 회원은 기본 인터페이스 멤버(DIM)로 도착합니다.</strong> <code>IJobStore</code>에는 9, <code>IScheduler</code> 하나, <code>ILockHandler</code> 및 <code>ITriggerPersistenceDelegate</code> 하나가 각각 있습니다. 당신의 구현은 컴파일을 유지하고 기본값을 가져옵니다. 공개 API 기본 마크는 모든 DIM.</li>
</ul>
<p><strong>운송업자는 계약의 모든 DIM을 선언해야 합니다.</strong> DIM은 클래스의 멤버의 일부가 아닙니다. 클래스가 선언하지 않는 한 인터페이스를 통해 호출 할 수 있습니다. omits는 운송업자의 기본체를 실행하는 운송업자로서, 원래 질문보다는 기본적으로 decomposes를 갖는 내부 인스턴스를 묻습니다. <code>DelegatingJobStore</code> 및 <code>DelegatingScheduler</code>는 모든 회원에게 테스트를 반사 스윕에 의해 확인; 동일하게.</p>
<h2 id="what-is-closed-and-why">닫히는 것을 설명하고, 왜</h2>
<ul>
<li><code>RAMJobStore</code>은 밀봉; ADO.NET 저장소은 내부입니다. 고정 주문의 여러 인덱스 mutations를 통해 잠금을 유지 할 수 없습니다. 대신 장식.</li>
<li><code>StdAdoConstants</code>, SQL 텍스트, 내부입니다. 스키마는 <code>AdoConstants</code>에 공개 계약입니다. 문호를 발행하는 데리게이트 방법을 배제합니다. <code>StdAdoDelegate</code>의 모든 <code>IDriverDelegate</code> 회원은 <code>virtual</code>입니다.</li>
<li><strong>즉시 및 내구 저장은 조정됩니다.</strong> <code>GetDbDateTimeValue</code>, <code>GetDateTimeFromDbValue</code>, <code>GetDbTimeSpanValue</code> 및 <code>GetTimeSpanFromDbValue</code>는 <code>virtual</code>가 아닙니다. UTC ticks 및 전체 밀리 초는 스키마 계약이며, 선호 노드 수명 SQL은 그에 대한 이론을 수행합니다. boolean 쌍은 <code>virtual</code>이므로 Oracle에는 boolean 열 유형이 없습니다.</li>
<li>읽기 - 복제는 표현이 아닙니다 : <code>IDbProvider.CreateConnection()</code>은 인수가 없습니다. 이제 열리면, DIM, <code>DbConnection CreateReadConnection() =&gt; CreateConnection();</code>, <code>CreateConnection</code>의 매개 변수가 없을 것입니다. 이는 <code>IDbProvider</code> 구현을 모두 깰 것입니다.</li>
<li>HTTP 와이어 DTOs, 상태 검사 predicate 및 대쉬보드의 기본 서비스는 내부이며, 각 공용 인터페이스 또는 옵션 객체 뒤에 있습니다. 자신의 엔드포인트, 체크 또는 서비스를 씁니다.</li>
<li>XML 및 JSON 스케줄링 파일은 4개의 일정 유형을 알고 있습니다. 코드 또는 API를 통해 사용자 정의 트리거를 일정합니다.</li>
</ul>
<h2 id="how-to-ask-for-a-seam">솔기에 대해 묻는 방법</h2>
<p>통합을 설명하는 문제를 열고 회원이 아닙니다. 건물이 무엇인지, 당신이 시도한 것을, 무엇을 중지합니다. "Make <code>X</code> public"는 판단 할 수 없습니다; "우리가 10 년에 의해 샤드 <code>QRTZ_TRIGGERS</code>를 저장하고 우리는 10 개의 ID를 수행하기 위해 인수를 준비해야 합니다"할 수 있습니다. 좋은 경우 일반적으로 부여됩니다, 문제에서 선택된 모양은 오히려 workaround 보다는.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>자신의 작업 저장소 — 가장 큰 솔기, 그리고 가장 규칙과 하나 <a href="#/quartz-4.x/how-tos/custom-job-store">↗ 작업 저장소 직접 만들기</a></li>
<li><a href="#/quartz-4.x/migration-guide">마이그레이션 가이드</a> - 이동, 밀봉되었거나 내부화 된 4.0</li>
</ul>
`,
  en: `<p>Extend Quartz by implementing an interface or deriving from an open base class, never by reflection
over its internals.</p>
<h2 id="the-open-seams">The open seams</h2>
<table>
<thead>
<tr>
<th>You want to</th>
<th>Seam</th>
<th>Page</th>
</tr>
</thead>
<tbody><tr>
<td>Keep scheduling data somewhere new</td>
<td><code>IJobStore</code></td>
<td><a href="#/quartz-4.x/how-tos/custom-job-store">A Job Store of Your Own</a></td>
</tr>
<tr>
<td>Add behaviour around an existing store</td>
<td><code>DelegatingJobStore</code> — every member <code>virtual</code></td>
<td><a href="#/quartz-4.x/how-tos/custom-job-store#decorating-a-store">Decorating a store</a></td>
</tr>
<tr>
<td>Support a database with no shipped dialect</td>
<td>subclass <code>StdAdoDelegate</code></td>
<td><a href="#/quartz-4.x/how-tos/dialect-delegate">A Driver Delegate for a New Database</a></td>
</tr>
<tr>
<td>Store a trigger family of your own</td>
<td><code>ITriggerPersistenceDelegate</code></td>
<td><a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">Persisting a Custom Trigger Type</a></td>
</tr>
<tr>
<td>Replace the <code>QRTZ_LOCKS</code> row</td>
<td><code>ILockHandler</code></td>
<td><a href="#/quartz-4.x/how-tos/lock-handler">A Lock Handler of Your Own</a></td>
</tr>
<tr>
<td>Add a trigger or calendar type</td>
<td><code>TriggerBase</code> / <code>BaseCalendar</code>, plus a serializer in each JSON package</td>
<td><a href="#/quartz-4.x/packages/system-text-json">System.Text.Json Serialization</a></td>
</tr>
<tr>
<td>Wrap or proxy a scheduler</td>
<td><code>DelegatingScheduler</code> — every member <code>virtual</code></td>
<td><a href="#/quartz-4.x/tutorial/testing">Testing</a></td>
</tr>
<tr>
<td>Run code around every job</td>
<td><code>IJobExecutionMiddleware</code></td>
<td><a href="#/quartz-4.x/tutorial/job-execution-middleware">Job Execution Middleware</a></td>
</tr>
<tr>
<td>React to scheduler events</td>
<td><code>IJobListener</code>, <code>ITriggerListener</code>, <code>ISchedulerListener</code>, <code>ISchedulerPlugin</code></td>
<td><a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">Trigger and Job Listeners</a></td>
</tr>
<tr>
<td>Change how jobs are constructed, types are loaded, work is scheduled</td>
<td><code>IJobFactory</code>, <code>ITypeLoader</code>, <code>IThreadPool</code></td>
<td><a href="#/quartz-4.x/configuration/reference">Configuration Reference</a></td>
</tr>
<tr>
<td>Keep what a scheduler has run and missed</td>
<td><code>IExecutionHistoryStore</code></td>
<td><a href="#/quartz-4.x/packages/http-api#execution-history">Execution history</a></td>
</tr>
<tr>
<td>Serve the dashboard from somewhere else</td>
<td><code>IQuartzApiClient</code></td>
<td><a href="#/quartz-4.x/packages/dashboard">Dashboard</a></td>
</tr>
</tbody></table>
<p>Register each through a <code>Use*</code> or <code>Add*</code> method on <code>IQuartzBuilder</code> or <code>IPersistentStoreBuilder</code>.
Registration is <strong>first-wins</strong> (<code>TryAdd</code>): register yours <em>instead of</em> the shipped one, and for the
persistent store before <code>UseSqlServer</code>, <code>UsePostgres</code> or <code>UseGenericDatabase</code>, each of which names its own
driver delegate.</p>
<p><code>src/Quartz.Documentation.Samples</code> is not a friend assembly, yet compiles a <code>StdAdoDelegate</code> subclass and a
complete <code>ITriggerPersistenceDelegate</code>, so the build fails if the public <code>Quartz.Impl.AdoJobStore</code> kit loses
a type.</p>
<h2 id="two-promises-that-make-a-seam-safe-to-extend">Two promises that make a seam safe to extend</h2>
<p>Both hold across 4.x, so later releases can give a collaborator more without breaking yours:</p>
<ul>
<li><strong>A collaborator is handed a context object, never a parameter list.</strong> <code>DriverDelegateContext</code>,
<code>LockHandlerContext</code>, <code>TriggerPersistenceDelegateContext</code>, <code>TriggerAcquisitionRequest</code>,
<code>TriggerAcquisitionCriteria</code>, <code>TriggerFiredBundle</code> and <code>SchedulerIdentity</code> have a public parameterless
constructor and <code>init</code> properties. A new datum is a new non-<code>required</code> property: source- and
binary-compatible.</li>
<li><strong>A member added to a public interface arrives as a default interface member (DIM).</strong> <code>IJobStore</code> has
nine, <code>IScheduler</code> one, <code>ILockHandler</code> and <code>ITriggerPersistenceDelegate</code> one each. Your implementation
keeps compiling and gets the default. The public API baselines mark every DIM.</li>
</ul>
<p><strong>A forwarder must declare every DIM of its contract.</strong> A DIM is not part of a class's members, so it is
callable only through the interface unless the class declares it. A forwarder that omits one runs the
default body <em>on the forwarder</em>, asking the inner instance whatever the default decomposes into rather than
the original question. <code>DelegatingJobStore</code> and <code>DelegatingScheduler</code> declare every member, checked by a
reflection sweep in the tests; do the same.</p>
<h2 id="what-is-closed-and-why">What is closed, and why</h2>
<ul>
<li><strong><code>RAMJobStore</code> is sealed; the ADO.NET stores are internal.</strong> They lock across several index mutations in
a fixed order no override could preserve. Decorate instead.</li>
<li><strong><code>StdAdoConstants</code>, the SQL text, is internal.</strong> The schema is the contract, public in <code>AdoConstants</code>.
Override the delegate method that issues a statement; every <code>IDriverDelegate</code> member on <code>StdAdoDelegate</code>
is <code>virtual</code>.</li>
<li><strong>Instant and duration storage is fixed.</strong> <code>GetDbDateTimeValue</code>, <code>GetDateTimeFromDbValue</code>,
<code>GetDbTimeSpanValue</code> and <code>GetTimeSpanFromDbValue</code> are not <code>virtual</code>: UTC ticks and whole milliseconds are
schema contract, and the preferred-node liveness SQL does arithmetic on them. The boolean pair <em>is</em>
virtual, because Oracle has no boolean column type.</li>
<li><strong>Read-replica routing is not expressible</strong>: <code>IDbProvider.CreateConnection()</code> takes no argument. If it is
ever opened, it will be a DIM, <code>DbConnection CreateReadConnection() =&gt; CreateConnection();</code>, never a
parameter on <code>CreateConnection</code>, which would break both public <code>IDbProvider</code> implementations.</li>
<li><strong>The HTTP wire DTOs, the health-check predicate and the dashboard's default services are internal</strong>,
each behind a public interface or options object. Write your own endpoint, check or service.</li>
<li><strong>The XML and JSON scheduling files know four schedule types.</strong> Schedule a custom trigger in code or
through the API.</li>
</ul>
<h2 id="how-to-ask-for-a-seam">How to ask for a seam</h2>
<p>Open an issue that <strong>describes the integration, not the member</strong>: what you are building, what you tried,
what stopped you. "Make <code>X</code> public" cannot be judged; "our store shards <code>QRTZ_TRIGGERS</code> by tenant and we need
the acquisition predicate to carry a tenant id" can. Good cases are usually granted, in a shape chosen from
the problem rather than the workaround.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/how-tos/custom-job-store">A Job Store of Your Own</a> — the largest seam, and the one with the most rules</li>
<li><a href="#/quartz-4.x/migration-guide">Migration Guide</a> — what moved, was sealed or was internalized in 4.0</li>
</ul>
`
})
