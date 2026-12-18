registerDocument("/observability/production-rules", {
  ko: `<p>생산 규칙은 하나의 요청 또는 작업이 얼마나 많은 쿼리 또는 모델이 만드는지, 그리고 NestJS Observe는 그것을 위해 모든 추적을 유지했는지를 말한다.</p>
<p>어떤 버그가 던지지 않습니다. 재try는 카드 두 번 충전, 신제품 당 새로운 관계로드 한 행, 에이전트 루프는 모델의 위조 시간을 호출 - 모든 요청은 <code>200</code>, 모든 테스트 패스를 반환, 그리고 대시보드는 청구서, 대기 시간, 또는 고객이 그렇지 않다는 것을 때까지 녹색 유지.</p>
<p>생산 규칙은 한 가지 요청 또는 작업이 할 수 있는지 아래로 작성합니다 - "체크 아웃은 지불 프로바이더를 정확히 한 번 청구" "제품 목록은 대부분의 세 쿼리에서 실행", "요청은 5 LLM 통화보다 더 만들 수 없습니다" - 모든 유지 추적은 도착 한대로 검사됩니다. 규칙을 깨는 흔적, 그리고 릴리스에서 온, 그것은 순간의 앞에 발생합니다. 코딩 에이전트가 변경을 썼을 때, 규칙은 가장 저렴한 리뷰가 있습니다. 어떤 생산이 수행해야하는지, 누구라도 디프를 다시 보았지 않고 모든 배포에 대해 검사해야 합니다.</p>
<p>규칙은 새로운 계측이 필요하지 않습니다. 그들은 <a href="#/observability/sdk">SDK</a>를 이미 기록하는 스팬을 읽습니다. - 방법, 에이전트의 데이터베이스 query 및 아웃 바운드 HTTP 스팬 및 LLM 통화. 그들은 각 유료 플랜에 포함되어 있으며, 프로젝트 당 최대 25, 활동 → 대시보드의 규칙. 글쓰기 또는 관리자 액세스 생성 및 편집이있는 회원; 읽는 회원은 그들을 볼 수 있습니다. 계획이 멈춰야 할 경우, 규칙은 유지되지만 더 이상 체크되어 있으며, 프로젝트가 다시 지불 된 계획에 다시 한 번 다시 재개 할 수 있습니다.</p>
<h2 id="rules-worth-writing">글쓰기의 규칙</h2>
<table>
<thead>
<tr>
<th>무엇을 파악해야 하는지</th>
<th>의 규칙</th>
<th>일반적으로 의미를 깰 것</th>
</tr>
</thead>
<tbody><tr>
<td>지불은 한 번 촬영됩니다.</td>
<td><code>POST /checkout/:orderId/pay</code> 호출 <code>POST api.stripe.com</code> 정확히 한 번</td>
<td>재채식 또는 중복 핸들러 충전 두 번, 또는 충전을 중지하는 재채식</td>
</tr>
<tr>
<td>제품 목록은 N+1가 아닙니다.</td>
<td><code>GET /products</code>은 <code>pg SELECT products</code>를 가장 3 배로 실행합니다.</td>
<td>이제 행당 한 번로드 된 관계</td>
</tr>
<tr>
<td>끝점이 뛰기에 싸게 유지됩니다.</td>
<td>모든 요청은 대부분의 5 번에 LLM 통화를합니다.</td>
<td>모델을 호출하는 것을 유지하는 도구 또는 에이전트 루프</td>
</tr>
<tr>
<td>관리자 변경이 감사됩니다.</td>
<td><code>PATCH /admin/users/:id</code> 통화 <code>AuditLogService.record</code> 적어도 한 번</td>
<td>감사 쓰기를 건너는 새로운 코드 경로</td>
</tr>
<tr>
<td>작업이 1개의 digest를 보냅니다.</td>
<td><code>send-digest</code> 작업이 <code>POST api.postmarkapp.com</code>를 정확히 한 번 호출합니다.</td>
<td>부분적인 실패 후의 일, 두 번 메일링</td>
</tr>
</tbody></table>
<p>가장 좋은 규칙은 당신이 방금 만든 변경에서 온다 : 무엇을해야 할가? 아직도 대답이 diff가 잊어 버린 후 생산을 유지하면서 썼다.</p>
<h2 id="what-a-rule-says">규칙이 말하는 것</h2>
<p>규칙은 하나의 문장으로 읽고, 대쉬보드의 양식은 문장을 작성한 것과 같이 보여줍니다.</p>
<ul>
<li>작업: 한 경로와 방법 (<code>POST /checkout/:orderId/pay</code>), 이름, 또는 모든 요청 또는 모든 작업에 의해 일. 아직 봉사하지 않은 경로는 벌금: 규칙은 도착의 지루한 흔적까지 체크하지 않는 것을 읽습니다.</li>
<li>각 실행에서 계산하는 것:<ul>
<li>클래스 또는 방법에 전화: <code>PaymentsService.charge</code>, 또는 <code>pg SELECT orders</code>와 같은 드라이버의 진술, <strong>서비스</strong>보기 이름을 지정하는 방법.</li>
<li>아웃바운드 HTTP는 호스트에 전화합니다. <code>api.stripe.com</code>, 옵션으로 한 가지 방법. 포트가 일치하지 않고 호스트가 어떤 포트에 일치합니다.</li>
<li>LLM 통화: 모든 모델 통화, 또는 하나의 프로바이더 (OpenAI, Anthropic, Azure OpenAI 및 기타, 또는 구성 된 게이트웨이).</li>
</ul>
</li>
<li>경계: 정확히, 대부분의, 또는 적어도, 실행 당 시간의 수.</li>
</ul>
<p>위 경계 (가장, 대부분)은 각 실행에 의해 개최됩니다, 포함 된 것을 실패. 더 낮은 경계 (일반적으로, 적어도)는 성공한 실행에 의해만 개최됩니다 - <code>400</code>의 밑에 과실, 상태 - 절반way가 그것의 전화를 만들 기회를 얻지 못했던 요청 때문에.</p>
<p>SDK 레코드만 계산됩니다. <a href="#/observability/manual-instrumentation">TracerService</a>을 사용하지 않고도 열릴 수 있습니다. 한 가지 방법이 20 개 이상의 동일한 통화를 만들 때 SDK는 가장 느린 몇 가지를 유지하고 단일 스팬으로 나머지를 접습니다 (<code>spanCollapse</code> 구성 참조 참조 참조 참조). 규칙은 실제 번호에서 접힌 통화를 계산하므로, fifty 쿼리의 N1은 fifty로 계산합니다. <a href="#/observability/sdk#full-configuration-reference">↗ configuration reference</a></p>
<figure><img alt="Production rules" loading="lazy" src="https://www.observe.nestjs.com/docs/rules/rules.webp"/></figure>
<h2 id="writing-one-where-the-evidence-is">증거가 무엇인지를 글쓰기</h2>
<p>당신은 활동 → 규칙 아래 찰상에서 규칙을 쓸 수 있지만, 두 개의 단축키는 그것을 건의하는 telemetry에서 하나를 시작합니다 :</p>
<ul>
<li>규칙으로 핀, <strong>릴리스</strong> 페이지에. 각 쿼리, 아웃바운드 호출, 또는 해제 추가 방법, 또는 이제 더 자주, 호출과 시작 바인딩을 열고 릴리스의 번호에서 촬영. 이 루트는 당신이 선택하기 위해 왼쪽, 릴리스의 숫자는 모든 요청에 평균이기 때문에.</li>
<li>규칙을 가진 가드, 추적의 폭포. N+1의 모양으로 접힌 SDK를 호출하는 것은 추적의 자체 경로 또는 작업, 통화 및 대부분의 3에 결합 된 양식을 열고, 대부분의 3에 바인딩합니다.</li>
</ul>
<p>Neither는 만들 때까지 아무것도 저장합니다.</p>
<h2 id="checked-on-kept-traces">유지 추적에 체크</h2>
<p>규칙은 추적에 추적 노동자에 의해 확인된다, 순간에서 규칙은 저장됩니다 - 이전 것들에 절대. 편집 및 스위치는 약 30 초 이내에 영향을줍니다. 숫자를 의미하는 것 :</p>
<ul>
<li>위반은 특정합니다. 그것은 일어난 실행이며, 그 추적은 클릭 떨어져 있습니다.</li>
<li><strong>규칙 보유는 증거, 증거가 아닙니다.</strong> 제어 샘플 스팬, 서버 오류 및 추적은 두 번째보다 느리게 유지되고 유지율에 나머지는 느리고 실패하는 데 야한을 확인했습니다. <a href="#/observability/overview#subscribing">↗ spend controls</a></li>
<li>조사는 추적, 요청하지 않습니다. 체크 추적의 공유는 요청의 공유가 아닙니다.</li>
<li>얇은 창은 이렇게 말합니다. 좀 더 많은 흔적이 평소보다 유지되었을 때, 규칙은 혼자서 검사되었고, 그 숫자 위에 규칙의 페이지가 경고되었습니다.</li>
</ul>
<p>각 규칙은 당신이 선택 창의 상태를 보여줍니다 (마지막 24 시간 또는 마지막 7 일):</p>
<table>
<thead>
<tr>
<th>상태</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td>Violated</td>
<td>적어도 하나의 체크 추적은 창의 규칙을 깨</td>
</tr>
<tr>
<td>관련 기사</td>
<td>체크를 설명하고 결코 깨지지 않습니다.</td>
</tr>
<tr>
<td>체크되지 않았습니다.</td>
<td>작업의 추적을 유지하지 않은 것은, 그래서 규칙은 판단되지 않았습니다</td>
</tr>
<tr>
<td>Disabled</td>
<td>전환을 설명합니다. 카운트는 이전부터입니다.</td>
</tr>
</tbody></table>
<p>규칙의 자신의 페이지는 끊어지는 최신 추적을 나열합니다. 폭포를 열고 각 릴리스 당 체크와 위반을 확인합니다. 각 버전이 시작되고 중단되면 규칙을 공개하는 것은 일반적으로 첫 번째 질문입니다.</p>
<figure><img alt="A production rule's page" loading="lazy" src="https://www.observe.nestjs.com/docs/rules/rule.webp"/></figure>
<h2 id="alerts-on-a-rule">규칙에 경고</h2>
<p>규칙을 만들 때이 규칙이 깨질 때 경고를 실행하면 경고가 생성됩니다. 시간 이상 0 위반, 높은, 인앱 및 이메일에 의해. 첫 번째 진동 추적에 불고, 마지막 한 시간 후, 한 번에 한 번에 한 시간 후 요청 당 한 번 해결합니다. 모든 경고 규칙은 또한 <strong>생산 규칙 위반</strong> 메트릭을 볼 수 있습니다, 한 규칙 또는 프로젝트 또는 애플리케이션에 모든 규칙. <a href="#/observability/dashboard#alerts">↗ alert rule</a></p>
<h2 id="from-a-coding-agent">코딩 에이전트에서</h2>
<p><a href="#/observability/mcp-server">MCP 서버</a>에서, 모든 유료 플랜에, <code>create_production_rule</code>은 여전히 알고있는 동안 계속 작업을 유지해야하는 변경 핀을 배송하는 에이전트를 허용하고 <code>list_rule_violations</code>는 대쉬보드 쇼를 동일한 보고서를 읽습니다. 편집 및 삭제 규칙은 대시보드에 있습니다.</p>
<p>에이전트는 규칙이 존재하지 않습니다. 서버는 클라이언트가 <code>create_production_rule</code> 이름을 변경을 발송 한 후에 도달하기 위해 쓰기로 연결하면 <code>get_context_pack</code>는 프로젝트의 규칙을 나열하고 마지막 날에 개최되는 방법, 릴리스가 아웃바운드 통화 또는 성명을 추가했을 때, <code>get_release_verdict</code>는 더 자주 핀닝 가치가있는 것을 말하는 것을 선으로 종료합니다.</p>
<blockquote>
<p><strong>Hint</strong> A 규칙은 이미 SDK를 보내서 추적을 읽습니다. 대쉬보드나 에이전트는 SDK 캡처가 얼마나 넓은지 사용할 수 있습니다.</p>
</blockquote>
`,
  en: `<p>A production rule says what one request or job may do, such as how many queries or model calls it makes, and NestJS Observe checks every kept trace against it.</p>
<p>Some bugs never throw. A retry charges a card twice, a new relation loads one row per product, an agent loop calls the model forty times - every request returns <code>200</code>, every test passes, and the dashboards stay green until the invoice, the latency, or a customer says otherwise.</p>
<p>A <strong>production rule</strong> writes down what one request or job may do - "checkout charges the payment provider exactly once", "the product list runs at most three queries", "no request makes more than five LLM calls" - and every kept trace is checked against it as it arrives. The trace that breaks a rule, and the release it came from, are in front of you the moment it happens. When a coding agent wrote the change, a rule is the cheapest review there is: one sentence of what production must keep doing, checked on every deploy without anyone re-reading the diff.</p>
<p>Rules need no new instrumentation: they read the spans the <a href="#/observability/sdk">SDK</a> already records - your methods, the agent's database-query and outbound-HTTP spans, and LLM calls. They are included in every paid plan, up to 25 per project, under <strong>Activity → Rules</strong> in the dashboard. Members with <strong>Write</strong> or <strong>Admin</strong> access create and edit them; <strong>Read</strong> members see them. If a plan lapses, its rules are kept but no longer checked, and checking resumes once the project is on a paid plan again.</p>
<h2 id="rules-worth-writing">Rules worth writing</h2>
<table>
<thead>
<tr>
<th>What must hold</th>
<th>The rule</th>
<th>What breaking it usually means</th>
</tr>
</thead>
<tbody><tr>
<td>A payment is taken once</td>
<td><code>POST /checkout/:orderId/pay</code> calls <code>POST api.stripe.com</code> exactly once</td>
<td>A retry or a duplicated handler charging twice, or a refactor that stopped charging</td>
</tr>
<tr>
<td>The product list doesn't N+1</td>
<td><code>GET /products</code> runs <code>pg SELECT products</code> at most 3 times</td>
<td>A relation now loaded once per row</td>
</tr>
<tr>
<td>An endpoint stays cheap to run</td>
<td>Every request makes LLM calls at most 5 times</td>
<td>A tool or agent loop that keeps calling the model</td>
</tr>
<tr>
<td>Admin changes are audited</td>
<td><code>PATCH /admin/users/:id</code> calls <code>AuditLogService.record</code> at least once</td>
<td>A new code path that skips the audit write</td>
</tr>
<tr>
<td>A job sends one digest</td>
<td>The <code>send-digest</code> job calls <code>POST api.postmarkapp.com</code> exactly once</td>
<td>A job retried after a partial failure, mailing everyone twice</td>
</tr>
</tbody></table>
<p>The best rules come from a change you just made: what did it have to keep doing? A rule written while you still know the answer keeps holding production to it long after the diff is forgotten.</p>
<h2 id="what-a-rule-says">What a rule says</h2>
<p>A rule reads as one sentence, and the dashboard's form shows that sentence as you write it:</p>
<ul>
<li><strong>The operation</strong>: one route and method (<code>POST /checkout/:orderId/pay</code>), one job by name, or every request or every job. A route that hasn't been served yet is fine: the rule reads <strong>Unchecked</strong> until a kept trace of it arrives.</li>
<li><strong>What it counts</strong> in each execution:<ul>
<li><strong>Calls to a class or method</strong>: a provider method such as <code>PaymentsService.charge</code>, or a driver's statement such as <code>pg SELECT orders</code>, named the way the <strong>Services</strong> view names them.</li>
<li><strong>Outbound HTTP calls to a host</strong>: <code>api.stripe.com</code>, optionally with one method. A host named without a port matches it on any port.</li>
<li><strong>LLM calls</strong>: every model call, or one provider's (OpenAI, Anthropic, Azure OpenAI and others, or a gateway you configured).</li>
</ul>
</li>
<li><strong>The bound</strong>: exactly, at most, or at least, a number of times per execution.</li>
</ul>
<p>An upper bound (exactly, at most) is held by every execution, failed ones included. A lower bound (exactly, at least) is held only by executions that succeeded - no error, status below <code>400</code> - because a request that failed halfway never got the chance to make its calls.</p>
<p>Only spans the SDK records itself are counted; spans you open by hand with <a href="#/observability/manual-instrumentation"><code>TracerService</code></a> never are. When one method makes more than 20 identical calls, the SDK keeps the slowest few and folds the rest into a single span (see <code>spanCollapse</code> in the <a href="#/observability/sdk#full-configuration-reference">configuration reference</a>). A rule counts the folded calls at their real number, so an N+1 of fifty queries counts as fifty.</p>
<figure><img alt="Production rules" loading="lazy" src="https://www.observe.nestjs.com/docs/rules/rules.webp"/></figure>
<h2 id="writing-one-where-the-evidence-is">Writing one where the evidence is</h2>
<p>You can write a rule from scratch under <strong>Activity → Rules</strong>, but two shortcuts start one from the telemetry that suggests it:</p>
<ul>
<li><strong>Pin as a rule</strong>, on the <strong>Releases</strong> page. Each query, outbound call, or method a release added, or now makes more often, opens the form with the call and a starting bound taken from the release's numbers. The route is left for you to choose, because the release's numbers are averages over every request.</li>
<li><strong>Guard with a rule</strong>, in a trace's waterfall. A run of calls the SDK folded into one span - the shape of an N+1 - opens the form filled in with that trace's own route or job, the call, and a bound of at most 3.</li>
</ul>
<p>Neither saves anything until you press <strong>Create</strong>.</p>
<h2 id="checked-on-kept-traces">Checked on kept traces</h2>
<p>Rules are checked by the trace worker on the traces it keeps, from the moment a rule is saved - never on earlier ones. Edits and switches take effect within about 30 seconds. What that means for the numbers:</p>
<ul>
<li><strong>A violation is certain.</strong> It is an execution that happened, and its trace is a click away.</li>
<li><strong>A rule holding is evidence, not proof.</strong> When <a href="#/observability/overview#subscribing">spend controls</a> sample spans, server errors and traces slower than a second are always kept and the rest at the keep rate, so the traces checked lean towards slow and failing ones.</li>
<li><strong>Counts are traces checked, not requests.</strong> A share of checked traces is not a share of requests.</li>
<li><strong>A thinned window says so.</strong> On a day when fewer traces were kept than usual, rules were checked on those alone, and the rule's page warns above its numbers.</li>
</ul>
<p>Each rule shows its status for the window you pick (the last 24 hours or the last 7 days):</p>
<table>
<thead>
<tr>
<th>Status</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Violated</td>
<td>At least one checked trace broke the rule in the window</td>
</tr>
<tr>
<td>Holding</td>
<td>Checked, and never broken</td>
</tr>
<tr>
<td>Unchecked</td>
<td>No kept trace of the operation arrived, so the rule wasn't judged</td>
</tr>
<tr>
<td>Disabled</td>
<td>Switched off; the counts are from before</td>
</tr>
</tbody></table>
<p>A rule's own page lists the newest traces that broke it, each opening its waterfall, and its checks and violations per release, with when each version started and stopped breaking it - which release broke a rule is usually the first question.</p>
<figure><img alt="A production rule's page" loading="lazy" src="https://www.observe.nestjs.com/docs/rules/rule.webp"/></figure>
<h2 id="alerts-on-a-rule">Alerts on a rule</h2>
<p>Turn on <strong>Alert me when this rule breaks</strong> when you create a rule, and an alert is created with it: more than 0 violations over an hour, severity High, in-app and by email. It fires on the first violating trace and resolves an hour after the last one, once per episode rather than once per request. Any <a href="#/observability/dashboard#alerts">alert rule</a> can also watch the <strong>Production rule violations</strong> metric, for one rule or for every rule in a project or application.</p>
<h2 id="from-a-coding-agent">From a coding agent</h2>
<p>Over the <a href="#/observability/mcp-server">MCP server</a>, on every paid plan, <code>create_production_rule</code> lets the agent that shipped a change pin what production must keep doing while it still knows, and <code>list_rule_violations</code> reads the same report the dashboard shows. Editing and deleting rules stay in the dashboard.</p>
<p>An agent doesn't need to be told rules exist. The instructions the server sends when a client connects name <code>create_production_rule</code> as the write to reach for after shipping a change, <code>get_context_pack</code> lists the project's rules and how each held over the last day, and when a release added an outbound call or a statement, or makes one more often, <code>get_release_verdict</code> ends with a line saying what is worth pinning.</p>
<blockquote>
<p><strong>Hint</strong> A rule only reads the traces the SDK already sends. Neither the dashboard nor an agent can use one to widen what the SDK captures.</p>
</blockquote>
`
})
