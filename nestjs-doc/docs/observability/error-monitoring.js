registerDocument("/observability/error-monitoring", {
  ko: `<p>Error monitoring은 모든 <a href="https://www.observe.nestjs.com/">NestJS Observe</a> 플랜에 포함되어 있으며, 무료 포함되며 <a href="#/observability/sdk">SDK</a>를 넘어 아무 것도 필요하지 않습니다. 애플리케이션이 기기가되면 컨트롤러, 결의자 또는 큐 소비자가 요청으로 캡처 한 모든 오류가 발생하고, 그 threw가 끊어지는 코드, 그리고 추적이 ran에 있습니다. 이 페이지는 캡처 된 것을 다룹니다. 어떻게 발생 하는 것은 결함으로 그룹화, 당신이 새로운 것에 대해 말한 방법, 오류가 확인 된 수정으로 전환하는 방법.</p>
<blockquote>
<p>모든 것을 설치하기 전에 그것을 볼 수 있도록, 라이브 데모를 엽니 다. 그것은 표시 없이 바쁜 서비스 오류, 그룹화 된 결함 및 스택 추적을 보여줍니다. <a href="https://www.observe-demo.nestjs.com/dashboard">↗ live demo</a></p>
</blockquote>
<h2 id="what-is-captured">캡처 된 것</h2>
<p>컨트롤러, 해결자, 작업 또는 스팬이 자동으로 기록되는 오류는 HTTP, GraphQL, gRPC 및 <code>@nestjs/microservices</code> 운송을 통해 기록되며 큐어 소비자 및 크론 실행을 위해 자동으로 기록됩니다. 등록할 오류 핸들러가 없으며 <a href="#/exception-filters">예외 필터</a>에서 호출할 수 없습니다. 필터는 여전히 클라이언트가 볼 것을 결정하고, SDK는 그 방법에 실패를 관찰, 그래서 두 개의 작업 측면을 측면.</p>
<p>오류가 분리된 로그 라인으로 저장되지 않습니다. 개별 오류는 실패 요청이므로 세부 페이지는 오류가 발생하지 않는 요청의 자신의 페이지입니다. 오류 클래스, 메시지, 스택 추적 및 소스 코드는 먼저 요청의 컨텍스트, 그 요청 중에 기록 된 추적 폭포 및 로그입니다. HTTP 요청이 실패하면 SDK는 또한 헤더의 작은 허용 목록을 기록하고, 선택적으로 그 몸 (캡쳐링 실패 및 느린 요청 참조). 작업이 실패한 실행으로 기록되어, 실패한 이유와 시도 번호, 작업보기. <a href="#/observability/sdk#capturing-failed-and-slow-requests">↗ Capturing failed and slow requests</a></p>
<figure><img alt="Errors view" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/errors.webp"/></figure>
<p>모든 <strong>오류</strong>가 버그가 없습니다. <code>NotFoundException</code> 또는 실패 유효성 검사와 같은 목적을 위해 코드를 던져 예외는 여전히 실패한 요청이기 때문에 오류보기에서 여전히 보여줍니다. 그러나 경고에 대한 새로운 결함으로 계산되지 않습니다. 실패는 단 하나만: 요청된 오류는 5xx로 응답되거나, RPC 핸들러 또는 게이트웨이 메시지와 같은 모든 HTTP 상태에 대한 항목 포인트에 실패한 경우.</p>
<h2 id="source-context">소스 컨텍스트</h2>
<p>프로덕션에서 스택 추적은 일반적으로 컴파일된 출력에서 포인트를 입력하지 않아도 됩니다. <code>sourceContext</code> 활성화 (기본값)로 SDK는 캡처 오류의 각 인앱 프레임의 소스 라인을 읽고, 그래서 대쉬보드는 스택 추적 옆에 실패 코드를 보여줍니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>export const { ObserveModule, ObserveInstrument } = createObserveModule({
  sourceContext: {
    linesOfContext: 5,
    maxFrames: 5,
  },
});</code></pre>
<p>컴파일된 JavaScript보다는 TypeScript를 보시려면 Node를 소스 맵 지원(<code>--enable-source-maps</code>, <code>process.setSourceMapsEnabled(true)</code>)로 실행하거나, <code>sourceContext.sourceMaps: true</code>를 설정하여 SDK가 컴파일된 프레임 자체를 해결합니다. <code>node_modules</code> 및 Node 내부 프레임은 결코 읽지 않습니다. 모든 옵션을 위한 <a href="#/observability/sdk#error-source-context">오류 소스 컨텍스트</a>를 참조하세요.</p>
<figure><img alt="Error card with source context" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/error-with-source.webp"/></figure>
<blockquote>
<p>경고 소스 컨텍스트는 애플리케이션 소스 코드의 몇 줄을 대시보드에 발송하여 오류에 따라 저장합니다. <code>sourceContext: false</code>을 설정하면 어떤 소스를 사용할 수 없습니다 당신의 codebase에.</p>
</blockquote>
<h2 id="handled-errors">핸들 오류</h2>
<p>당신이 잡을 오류는 결코 전파하지 않고 복구, 그래서 그것은 자동으로 캡처되지 않습니다. 당신이 여전히 볼 때, <code>TracerService</code>에 CaptureError()로보고:</p>
<pre data-lang="typescript"><code>try {
  await this.billing.sync(accountId);
} catch (error) {
  await this.tracerService.captureError(error as Error, {
    accountId,
    retryable: 'true',
  });
}</code></pre>
<p>오류는 현재 추적에 첨부되어 옵션 태그가 따라 기록 된 것과 동일한 소스 컨텍스트를 다른 캡처 오류로 가져옵니다. <a href="#/observability/manual-instrumentation#capturing-handled-errors">Capturing 핸들 오류</a>를 참조하십시오.</p>
<h2 id="grouping-errors-into-defects">그룹화 오류가 결함으로</h2>
<p>3,140 <code>TypeError</code>s의 스파이크는 1개의 버그, 3,140입니다. 오류 페이지의 결함 스위치로 그룹은 동일한 예외 클래스와 동일한 정상화 된 스택 모양으로 인해 발생하는 오류 그룹, 메시지가 낱말되었는지 여부에 관계없이 지문이 서버 측에, 또는 배포하는 것은 그것을 옮겼다.</p>
<figure><img alt="Errors grouped into defects" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/defects.webp"/></figure>
<p>그룹은 단일 발생기의 세부 사항보다 부족한 필요성을 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th>필드</th>
<th>당신이 말하는 것</th>
</tr>
</thead>
<tbody><tr>
<td>클래스와 샘플 메시지</td>
<td>결함이 무엇인지, 첫 번째 발생률에서 촬영</td>
</tr>
<tr>
<td>상태</td>
<td>오픈, 해결, 또는 무시.</td>
</tr>
<tr>
<td>먼저 설명하고 마지막으로 본다.</td>
<td>새로운 것, 지속적인 것, 또는 멀리 사라</td>
</tr>
<tr>
<td>소개 된 설명입니다.</td>
<td>첫 번째 발생을 방출하면, 그것은 1을보고했을 때</td>
</tr>
<tr>
<td>Occurrences</td>
<td>선택된 창에서 불을 뿜는 방법, 전혀 시간</td>
</tr>
<tr>
<td>문제 설명.</td>
<td>어떤 경우, 그것을 홍보 한 문제 설명. <a href="#/observability/dashboard#issues">↗ issue</a></td>
</tr>
</tbody></table>
<p><code>serviceVersion</code>에서 애플리케이션 보고서 (매스맨틱 버전 또는 커밋 해시, <a href="#/observability/sdk">forRoot()</a>로 전달)에서 오는 데 소개되었습니다. 이없이, 그룹은 함께 도착한 것을 배치 할 수 없습니다.</p>
<p>두 개의 닫힌 상태는 deliberately 비대칭입니다. 해결 된 코드에 대한 청구입니다, 그래서 해결 된 그룹은 오류 재발로 곧 다시 열림; 조용히 녹색 대신 표면에 붙지 않는 수정. 나는 gnored는 소음에 대한 결정이며, 무시한다.</p>
<h2 id="getting-notified">인증 받기</h2>
<p>모든 계획, 무료 포함, 설정할 규칙없이 새로운 오류 이메일을 가져옵니다 : 프로젝트 목록 오류 당 하나의 이메일은 하루 6 일 전에 볼 수 없었던 오류를 볼 수 없습니다. 각 회원은 설정 → 새 오류 이메일에서 스스로 전환 할 수 있습니다. 또한, 특정 오류율의 시계 주위에 실행하는 각 애플리케이션을 시청, 계정 당 가장 하나의 경고 이메일에 모든 30 일.</p>
<p>유료 계획에서 경고 규칙은 추가 이동, 모든 애플리케이션이 자신의에 도착하는 비정상적인 오류 규칙으로 시작: <a href="#/observability/dashboard#alerts">↗ alert rules</a></p>
<ul>
<li>새로운 오류 그룹은 결함이 처음으로 나타나면, 하나의 애플리케이션 또는 전체 프로젝트. 이메일, Slack, webhook, 또는 앱 알림을 통해 통보하거나, 문제가 열 수 있습니다.</li>
<li>오류율 규칙은 애플리케이션의 서버 오류 (5xx)로 실패한 요청의 공유를 보거나, 고정 임계값에 대한 또는 최근의 기본으로 분류된 특정 기본에 대한 방법을 위해, 또는.</li>
<li>업무 실패율은 소비자와 cron의 실행에 동일합니다.</li>
</ul>
<p>더 높은 계층에서 가용성 <a href="#/observability/dashboard#slos">SLO</a> (불명한 오류없이 완료 된 요청의 공유)은 화상 비율 경고와 같은 오류 예산으로 동일한 오류를 전환합니다.</p>
<h2 id="from-an-error-to-a-fix">오류에서 수정</h2>
<p>각 오류가 이미 스택 추적, 소스 라인, 추적 및 로그, 복사 에이전트는 페이지 패키지에 프린트를 표시하고 있는 자체 코딩 에이전트에 대한 프린트 코드, 커서, 또는 저장소가 있는 다른 도구. <a href="#/observability/mcp-server">MCP 서버</a>와 연결된 에이전트는 자체에 더 갈 수 있습니다. 소개 릴리스가있는 목록 오류 그룹, 추적 보조로 최근 발생을 끌어, 오류가 성장하거나 decaying인지 말해, 사용자가 영향을받는 것을 볼 수 있습니다.</p>
<p>작업을 추적하려면 오류 그룹을 한 번의 클릭으로 홍보하십시오. 이미 두 번째를 열어 대신 개방 문제 링크가 있습니다. 해결하기 전에, 이 릴리스가 수정되었습니까? 생산의 문제 답변에 : 그것은 자신의 요청에 대한 릴리스를 판단합니다. 경로에 오류가 실패했습니다. 오류가 발생하면 오류가 발생했습니다. 에이전트는 <a href="#/observability/mcp-server">MCP 서버</a>에서 <code>verify_fix</code>과 동일한 질문을합니다. 문제 해결을 표시할 때 (옵션으로 릴리스를 이름을 변경), 대쉬보드는 사전 통지 기본에 대한 영향을받은 작업을보고, 한 번 수정이 개최되거나 파산된 독서와 함께 다시 열었다. <a href="#/observability/dashboard#issues">↗ issue</a></p>
<p>배포 후, <strong>릴리스</strong>는 각 <code>serviceVersion</code>을 비교하여, 오류율 포함, 그래서 회귀는 일주일에 긴 차트에 어울리기보다 두 가지 버전의 차이로 보여줍니다. 각 릴리스의 <a href="#/observability/dashboard#releases-and-their-verdicts">verdict</a>는 또한 오류 그룹을 먼저 나열합니다.</p>
`,
  en: `<p>Error monitoring is included in every <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> plan, Free included, and needs nothing beyond the <a href="#/observability/sdk">SDK</a>. Once your application is instrumented, every error that escapes a controller, resolver, or queue consumer is captured with the request it broke, the code that threw it, and the trace it ran in. This page covers what gets captured, how occurrences are grouped into defects, how you get told about a new one, and how an error turns into a verified fix.</p>
<blockquote>
<p><strong>Hint</strong> To see it before installing anything, open the <a href="https://www.observe-demo.nestjs.com/dashboard" title="NestJS Observe live demo">live demo</a>. It shows a busy service's errors, grouped defects, and stack traces with source, with no signup.</p>
</blockquote>
<h2 id="what-is-captured">What is captured</h2>
<p>Errors that propagate out of a controller, resolver, job, or span are recorded automatically, across HTTP, GraphQL, gRPC, and <code>@nestjs/microservices</code> transports, and for queue consumers and cron runs. There is no error handler to register and nothing to call from your <a href="#/exception-filters">exception filters</a>. A filter still decides what the client sees, and the SDK observes the failure on its way there, so the two work side by side.</p>
<p>An error is not stored as a detached log line. An individual error <em>is</em> the failed request, so its detail page is the request's own page with the failure leading: error class, message, stack trace, and source code first, then the request's context, then the trace waterfall and the logs written during that request. When an HTTP request fails, the SDK also records a small allow-list of its headers, and optionally its body (see <a href="#/observability/sdk#capturing-failed-and-slow-requests">Capturing failed and slow requests</a>). A job run that throws is recorded as a failed run, with its failure reason and attempt number, in the <strong>Jobs</strong> view.</p>
<figure><img alt="Errors view" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/errors.webp"/></figure>
<p>Not every error is a bug. An exception your code throws on purpose, such as a <code>NotFoundException</code> or a failed validation, still shows up in the <strong>Errors</strong> view, since it is still a failed request, but it doesn't count as a new defect for alerting. Only unhandled failures do: an error whose request answered with a 5xx, or one that failed on an entry point with no HTTP status at all, such as an RPC handler or a gateway message.</p>
<h2 id="source-context">Source context</h2>
<p>A stack trace from production usually points at compiled output you don't have checked out. With <code>sourceContext</code> enabled (the default), the SDK reads the source lines around each in-app frame of a captured error and sends them with it, so the dashboard shows the failing code next to the stack trace:</p>
<pre data-lang='typescript title="app.module.ts"'><code>export const { ObserveModule, ObserveInstrument } = createObserveModule({
  sourceContext: {
    linesOfContext: 5,
    maxFrames: 5,
  },
});</code></pre>
<p>To see your TypeScript rather than the compiled JavaScript, run Node with source map support (<code>--enable-source-maps</code>, or <code>process.setSourceMapsEnabled(true)</code>), or set <code>sourceContext.sourceMaps: true</code> to have the SDK resolve compiled frames itself. Frames inside <code>node_modules</code> and Node internals are never read. See <a href="#/observability/sdk#error-source-context">Error source context</a> for every option.</p>
<figure><img alt="Error card with source context" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/error-with-source.webp"/></figure>
<blockquote>
<p><strong>Warning</strong> Source context ships a few lines of your application's source code to your dashboard, stored alongside the error. Set <code>sourceContext: false</code> if shipping any source is not acceptable for your codebase.</p>
</blockquote>
<h2 id="handled-errors">Handled errors</h2>
<p>An error you catch and recover from never propagates, so it is never captured automatically. When you still want it visible, report it with <code>captureError()</code> on <code>TracerService</code>:</p>
<pre data-lang="typescript"><code>try {
  await this.billing.sync(accountId);
} catch (error) {
  await this.tracerService.captureError(error as Error, {
    accountId,
    retryable: 'true',
  });
}</code></pre>
<p>The error is attached to the current trace with the optional tags recorded alongside it, and gets the same source context as any other captured error. See <a href="#/observability/manual-instrumentation#capturing-handled-errors">Capturing handled errors</a>.</p>
<h2 id="grouping-errors-into-defects">Grouping errors into defects</h2>
<p>A spike of 3,140 <code>TypeError</code>s is one bug, not 3,140. The <strong>Group into defects</strong> switch on the Errors page collapses occurrences with the same exception class and the same normalized stack shape into one <strong>error group</strong>, fingerprinted server-side, regardless of how the message was worded, which line numbers moved, or which deploy produced it.</p>
<figure><img alt="Errors grouped into defects" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/defects.webp"/></figure>
<p>A group carries what triage needs, rather than the details of a single occurrence:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>What it tells you</th>
</tr>
</thead>
<tbody><tr>
<td>Class and sample message</td>
<td>What the defect is, taken from its first occurrence</td>
</tr>
<tr>
<td>Status</td>
<td>Open, Resolved, or Ignored</td>
</tr>
<tr>
<td>First and last seen</td>
<td>Whether it's new, ongoing, or has gone away</td>
</tr>
<tr>
<td>Introduced in</td>
<td>The release the first occurrence ran on, when it reported one</td>
</tr>
<tr>
<td>Occurrences</td>
<td>How often it fired in the selected window, not all time</td>
</tr>
<tr>
<td>Issue</td>
<td>The <a href="#/observability/dashboard#issues">issue</a> it was promoted to, if any</td>
</tr>
</tbody></table>
<p><strong>Introduced in</strong> comes from the <code>serviceVersion</code> your application reports (a semantic version or a commit hash, passed to <a href="#/observability/sdk"><code>forRoot()</code></a>). Without it, a group can't tell which deploy it arrived with.</p>
<p>The two closed states are deliberately asymmetric. <strong>Resolved</strong> is a claim about the code, so a resolved group reopens as soon as the error recurs; a fix that didn't hold surfaces instead of staying quietly green. <strong>Ignored</strong> is a decision about noise, and stays ignored.</p>
<h2 id="getting-notified">Getting notified</h2>
<p>Every plan, Free included, gets a built-in <strong>new-error email</strong> with no rule to set up: one email per project listing the errors it has never seen before, at most six a day. Each member can switch it off for themselves under <strong>Settings → New error emails</strong>. Free also watches each application that runs around the clock for an unusual error rate, with at most one alert email per account every 30 days.</p>
<p>On paid plans, <a href="#/observability/dashboard#alerts">alert rules</a> go further, starting with an unusual-error-rate rule that every application gets on its own:</p>
<ul>
<li>A <strong>new error groups</strong> rule fires when a defect appears for the first time, for one application or the whole project. It notifies through email, Slack, a webhook, or an in-app notification, or by opening an issue.</li>
<li>An <strong>error rate</strong> rule watches the share of requests that failed with a server error (5xx) for an application, or for one route and method, against a fixed threshold or against its own recent baseline with anomaly detection.</li>
<li>A <strong>job failure rate</strong> rule does the same for queue consumers and cron runs.</li>
</ul>
<p>On the higher tiers, an availability <a href="#/observability/dashboard#slos">SLO</a> (the share of requests that finished without an unhandled error) turns the same errors into an error budget with burn-rate alerts.</p>
<h2 id="from-an-error-to-a-fix">From an error to a fix</h2>
<p>Because each error already carries its stack trace, source lines, trace, and logs, <strong>Copy agent prompt</strong> on its page packages all of it into a self-contained prompt for a coding agent such as Claude Code, Cursor, or any other tool that has your repository open. An agent connected to the <a href="#/observability/mcp-server">MCP server</a> can go further on its own: list error groups with their introducing release, pull recent occurrences with their trace ids, tell whether an error is growing or decaying, and see which users it affected.</p>
<p>To track the work, promote an error group into an <a href="#/observability/dashboard#issues">issue</a> in one click; promoting a group that already has an open issue links to it instead of opening a second one. Before you resolve it, <strong>Did a release fix this?</strong> on the issue answers from production: it judges a release on its own requests, on the routes the error failed on, against how often the error failed there before. An agent asks the same question with <code>verify_fix</code> over the <a href="#/observability/mcp-server">MCP server</a>. When you mark the issue resolved (optionally naming the release the fix shipped in), the dashboard watches the affected operation against its pre-incident baseline, and either closes the issue once the fix has held or reopens it with the reading that broke it.</p>
<p>After a deploy, the <strong>Releases</strong> view compares each <code>serviceVersion</code> against the one before it, error rate included, so a regression shows up as a difference between two versions rather than as a bump somewhere in a week-long chart. Each release's <a href="#/observability/dashboard#releases-and-their-verdicts">verdict</a> also lists the error groups first seen in it.</p>
`
})
