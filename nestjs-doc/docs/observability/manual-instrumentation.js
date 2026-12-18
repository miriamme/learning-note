registerDocument("/observability/manual-instrumentation", {
  ko: `<p>SDK의 대부분은 자동 계측입니다. 한 번 구성하고 기록하는 것을 결정합니다. <code>TracerService</code>는 수동 반입니다. 애플리케이션에는 이미 추적된 요청 내에서 스팬을 추가할 수 있으며, 요청할 상황에 맞는 캡처 오류를 첨부하고, 자신의 메트릭을 보고합니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { TracerService } from '@nestjs/observe';

@Injectable()
export class CatsService {
  constructor(private readonly tracerService: TracerService) {}
}</code></pre>
<p><code>ObserveModule.forRoot()</code>은 <code>TracerService</code>을 내보내기하는 글로벌 모듈을 등록하므로 <code>ObserveModule</code>를 다시 가져 오기없이 모든 모듈에 주입 할 수 있습니다. (<code>forRootAsync()</code>는 <code>global: false</code>를 통과하지 않는 글로벌입니다.) 모든 방법은 주변의 동기화 컨텍스트에서 추적을 읽습니다. 요청, 작업, 또는 기타 장비 작업에는 아무 추적이 없습니다. 그래서 아무것도 기록되지 않습니다. <code>createSpan()</code>은 콜백을 해제, <code>activeSpan()</code>은 아무것도 기록하는 스팬에 해결, <code>setAttribute()</code> 아무것도하지 않습니다, <code>getAttribute()</code> 반환 <code>undefined</code>, <code>captureError()</code> 기록 아무것도 아무것도하고 경고를 한 번, <code>currentTraceId()</code> 반환 <code>null</code>. SDK 0.3.27 이전에는, 이 호출 threw. <a href="#/observability/manual-instrumentation#custom-metrics">사용자 정의 미터</a>는 추적과 작업에 연결되지 않습니다.</p>
<h2 id="creating-spans">스팬 만들기</h2>
<p><code>createSpan(name, callback)</code>은 현재 활성 하나에서 배열 된 새로운 스팬 내부 콜백을 실행하고 콜백의 반환 값의 약속을 반환합니다. 스팬의 지속 시간은 콜백의 지속 시간이므로 <code>await</code> 측정 할 수 있는 모든 것 :</p>
<pre data-lang='typescript title="cats.service.ts"'><code>async findOne(id: string, activeUser: ActiveUserData) {
  return this.tracerService.createSpan('cats.findOne', async (span) =&gt; {
    span.addTags({ userId: activeUser.sub, catId: id });
    return this.catsRepository.findOne(id);
  });
}</code></pre>
<p>스팬 스넥스트 : 다른 <code>createSpan()</code> 콜백 내부 <code>createSpan()</code>은 추적 세부 페이지에 폭포를 생산하는 어린이가됩니다. 콜백은 비동기 또는 비동기일 수 있습니다. 자동 인스틸러(제어 방법, 프로바이더, 데이터베이스 호출) 및 사용자 정의 스팬은 동일한 트리를 공유하므로 손 이름이 붙은 스팬은 다른 모든 것에 친숙한 위치를 정확히 표시합니다.</p>
<p><code>span</code> 인수는 <code>TraceSpanDelegate</code>입니다. <code>addTags(tags)</code> 방법 (또는 <code>setTag(key, value)</code> 단일 항목)는 <code>span</code> 혼자의 키 값 쌍을 첨부합니다. SDK → 태그 및 사용자 정의 속성에 설명 된 <code>tags</code> 옵션과 마찬가지로 추적보기에서 <code>span</code>에 검색 할 수 있습니다. 차이는 범위입니다: 그 옵션은 모든 요청을 다룹니다, 이 <code>tags</code> 커버 하나 <code>span</code>. <a href="#/observability/sdk#tags-and-custom-attributes">↗ SDK → Tags and custom attributes</a></p>
<p><code>activeSpan()</code>은 현재 활성 스팬의 <code>TraceSpanDelegate</code>로 새로운 것을 만들지 않고 해결합니다. 코드를 삽입하는 데 사용하려면 다음을 만들지 않은 코드에서 인클로저 스팬을 태그하십시오.</p>
<pre data-lang="typescript"><code>const span = await this.tracerService.activeSpan();
span.addTags({ cacheHit: 'false' });</code></pre>
<p>아무 경간이 활성화되지 않으면, 그것은 아무것도 기록하는 경간에 해결, 그래서 태그가 떨어졌다.</p>
<figure><img alt="Spans" loading="lazy" src="https://www.observe.nestjs.com/docs/sdk/spans.webp"/></figure>
<blockquote>
<p><strong>Hint</strong> The <strong>Spans</strong> analytics view 은 모든 경로에서 해당 호출합니다. 호출기보다는 작업 (<code>orders.recalculate</code>, <code>cache.lookup</code>)를 설명하는 이름을 따서 대쉬보드가 나타날 때 또는 한 엔드포인트에서 느리게 있는지 알려 줄 수 있습니다.</p>
</blockquote>
<h2 id="capturing-handled-errors">Capturing 핸들 오류</h2>
<p>컨트롤러, 작업, 또는 스팬이 자동으로 기록되는 오류. <code>captureError()</code>은 하지 않는 한 것입니다: 당신이 붙잡고 취급하지만 여전히 대시보드에서 볼 수:</p>
<pre data-lang="typescript"><code>try {
  await this.billing.sync(accountId);
} catch (error) {
  await this.tracerService.captureError(error as Error, {
    accountId,
    retryable: 'true',
  });
}</code></pre>
<p>오류는 현재 추적에 부착되어, 옵션 태그가 함께 기록 된 상태에서 <a href="#/observability/sdk#error-source-context">sourceContext</a>이 활성화되면 다른 캡처 오류와 동일한 소스 텍스트 처리를 가져옵니다.</p>
<h2 id="request-scoped-attributes">Request-scoped 속성</h2>
<p><code>setAttribute(key, value)</code> 및 <code>getAttribute(key)</code> 쓰기 및 추적의 자신의 컨텍스트 저장소를 읽으십시오. 요청의 지속 시간 동안 라이브의 값은 모든 기능 서명을 통해 스레드없이 어느 곳에서 다운스트림에서 읽을 수 있습니다.</p>
<pre data-lang="typescript"><code>this.tracerService.setAttribute('tenantId', tenant.id);
// ...later, in a different service on the same request
const tenantId = this.tracerService.getAttribute('tenantId');</code></pre>
<p><code>getAttribute()</code>는 결코 설정되지 않은 키에 대한 <code>undefined</code>를 반환하고 <code>setAttribute()</code>가 아무것도하지 않는 추적 된 컨텍스트 외부. 가드에 설정된 속성, 인터셉터, 또는 다른 모든 추적 통화는 요청의 나머지에 머물.</p>
<p>추적 ID는 동일한 상점에서 생활, 그래서 <code>getAttribute(traceIdKey)</code>는 현재 추적 ID, 예를 들면, 외부 체계로 correlate 또는 다른 서비스에 propagate 그것. <code>currentTraceId()</code>는 그 조회를 위해 간략한, 그리고 추적된 상황에 <code>null</code>를 반환합니다. <a href="#/observability/distributed-tracing">↗ propagate it to another service</a></p>
<p>저장을 입력하려면 <code>TracerService</code>의 첫 번째 유형 인수로 모양을 전달하십시오. 키와 값은 배열 된 경로와 같은 그에 대해 확인됩니다.</p>
<pre data-lang="typescript"><code>interface RequestStore {
  tenantId: string;
  flags: { betaCheckout: boolean };
}

@Injectable()
export class CheckoutService {
  constructor(private readonly tracerService: TracerService&lt;RequestStore&gt;) {}

  enableBeta() {
    this.tracerService.setAttribute('flags.betaCheckout', true);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ObserveModule</code>은 <code>AsyncLocalStorage</code> 클래스의 추적 상황에 따라 추적을 수행하는 AsyncLocal저장 인스턴스를 내보내기합니다. 각 작업의 상점은 당신이 직접 읽고 쓸 수 있는 지도입니다; setAttribute ()/getAttribute는 () 유형의 방법입니다. 이미 Async 로컬 저장소 레시피에 설명된 패턴을 사용한다면, 이 저장소는 자신의지도에 있는 값을 유지하고, 실행() 또는 <code>enterWith()</code>부터 SDK에 저장을 열어서, 자신의 저장을 사용하여 저장을 닫습니다. 자신의 상점을 보관하고 있다면 <code>AsyncLocalStorage</code> 클래스보다는 자신의 토큰 아래에 제공하십시오. <a href="#/recipes/async-local-storage">↗ 비동기 로컬 스토리지</a></p>
</blockquote>
<h2 id="custom-metrics">사용자 정의 미터</h2>
<p>세 가지 메트릭 유형은 이름 (또는 이미 존재하는 경우)에 의해 생성 된 각입니다. 대시보드의 사용자 지정 섹션에 보고, 내장 메트릭과 같은 것에 경고할 수 있습니다.</p>
<p>위의 메서드와 달리, 미터는 추적에 묶지 않습니다, 그래서 당신은 어디에서나보고 할 수 있습니다, 시작 및 종료 코드, <code>onModuleInit()</code> 후크, 그리고 크론 작업.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>For</th>
<th>보고 방법</th>
</tr>
</thead>
<tbody><tr>
<td><code>counter</code></td>
<td>주어진 가치 - 요청, 주문 배치, retries 시도</td>
<td><code>increment()</code></td>
</tr>
<tr>
<td><code>gauge</code></td>
<td>위와 아래로 가는 가치 - 대기 깊이, 활동 연결, 캐시 비율</td>
<td><code>increment()</code>, <code>decrement()</code>, <code>setValue(value)</code></td>
</tr>
<tr>
<td><code>summary</code></td>
<td>당신이 위에 quantiles를 원하는 배급 - 지연, payload 크기</td>
<td><code>observe(value)</code></td>
</tr>
</tbody></table>
<pre data-lang='typescript title="cats.service.ts"'><code>this.tracerService
  .counter('cats.lookups', { description: 'Number of cat lookups' })
  .increment();

this.tracerService
  .gauge('cats.active.sessions', {
    kind: 'ratio',
    initialValue: 0,
    description: 'Number of active sessions',
  })
  .increment();

const latency = this.tracerService.summary('cats.lookup.duration', {
  description: 'Duration of cat lookups in milliseconds',
});
const startedAt = performance.now();
try {
  return await this.catsRepository.findOne(id);
} finally {
  // Observed in a finally so a failed lookup still lands in the distribution -
  // dropping the slow failures is how a latency summary ends up flattering itself.
  latency.observe(performance.now() - startedAt);
}</code></pre>
<p><code>counter('orders.placed')</code>을 두 번 호출하면 동일한 인스턴스를 반환하므로 필드에 참조를 붙지 않아도 핫 경로에 더 저렴합니다. 나중에 호출에 속성을 전달하는 기존 메트릭의 설명과 레이블을 업데이트합니다.</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Applies</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>description</code></td>
<td>카운터, 게이지, 요약</td>
<td>대시보드의 메트릭과 함께 표시. 가치 설정: 바 메트릭 이름은 거의 미래 리더에 자신을 설명합니다.</td>
</tr>
<tr>
<td><code>labels</code></td>
<td>카운터, 게이지, 요약</td>
<td>미터는 아래로 끊어지므로 차트는 1 개의 집적 라인을 표시하는 것보다 오히려 나아갈 수 있습니다.</td>
</tr>
<tr>
<td><code>initialValue</code></td>
<td>카운터, 계기</td>
<td>시작 값. 메트릭이 <code>0</code>에서 여전히 있지만, 재시작 시간 선언은 이미 계산 된 값이 복제되지 않습니다.</td>
</tr>
<tr>
<td><code>kind</code></td>
<td>게이지</td>
<td><code>'ratio'</code> (기본값)는 보고서 당 혼자 서 있는 값, 또는 <code>'additive'</code>는 보고 인스턴스를 통해 합한 값입니다.</td>
</tr>
<tr>
<td><code>sampleSize</code></td>
<td>제품정보</td>
<td>라벨 당 많은 관찰이 로드 하에서 요약의 메모리를 경계하는 퀀트를 준수하는 것을 유지.</td>
</tr>
</tbody></table>
<figure><img alt="Custom metrics" loading="lazy" src="https://www.observe.nestjs.com/docs/sdk/custom-metrics.webp"/></figure>
<p>선언 된 미터는 "알 수없는"으로 읽지 않았습니다. <code>0</code>보다는 대쉬보드. 이것은 실제 상태, 누락되지 않은 데이터: "우리는이 미터에서 결코 듣지 않았"그리고 "이 미터는 현재 <code>0</code>"은 다른 사실이며, 두 번째를 보여주는 첫 번째는 깨진 배포를 숨길 것입니다.</p>
<h2 id="api-summary">API 요약</h2>
<table>
<thead>
<tr>
<th>메서드</th>
<th align="center">추적을 필요로한다.</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>createSpan(name, callback)</code></td>
<td align="center">✓</td>
<td>새로운 아이 스팬 내부 <code>callback</code>을 실행; 그 결과 반환</td>
</tr>
<tr>
<td><code>activeSpan()</code></td>
<td align="center">✓</td>
<td>비행의 <code>TraceSpanDelegate</code>에 대한 해결</td>
</tr>
<tr>
<td><code>captureError(error, tags?)</code></td>
<td align="center">✓</td>
<td>현재 추적에 핸들된 오류를 기록</td>
</tr>
<tr>
<td><code>setAttribute(key, value)</code></td>
<td align="center">✓</td>
<td>request-scoped context 저장소에 쓰기</td>
</tr>
<tr>
<td><code>getAttribute(key)</code></td>
<td align="center">✓</td>
<td>요청-scoped 컨텍스트 저장소에서 읽기</td>
</tr>
<tr>
<td><code>currentTraceId()</code></td>
<td align="center">✗</td>
<td>x1 외부의 활성 추적 ID 또는 <code>null</code></td>
</tr>
<tr>
<td><code>counter(name, attributes?)</code></td>
<td align="center">✗</td>
<td>단일 톤으로 증가하는 메트릭을 만들거나 만들</td>
</tr>
<tr>
<td><code>gauge(name, attributes?)</code></td>
<td align="center">✗</td>
<td>이동할 수 있는 메트릭을 만들고 만들거나</td>
</tr>
<tr>
<td><code>summary(name, attributes?)</code></td>
<td align="center">✗</td>
<td>quantiles로 배포 메트릭을 만들거나 만들 수 있습니다.</td>
</tr>
</tbody></table>
<h2 id="where-to-go-next">다음으로 갈 곳</h2>
<ul>
<li><a href="#/observability/distributed-tracing">분산 추적</a> - <code>currentTraceId()</code>을 사용하여 서비스 경계를 가로지르는 한 흔적을 유지합니다.</li>
<li><a href="#/observability/dashboard">Dashboard</a> - 스팬, 캡처 오류 및 사용자 정의 미터가 표시됩니다.</li>
</ul>
`,
  en: `<p>Most of the SDK is automatic instrumentation: you configure it once and it decides what to record. <code>TracerService</code> is the manual half. Inject it anywhere in your application to add spans inside an already-traced request, attach context to that request, capture errors you handled yourself, and report your own metrics.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { TracerService } from '@nestjs/observe';

@Injectable()
export class CatsService {
  constructor(private readonly tracerService: TracerService) {}
}</code></pre>
<p><code>ObserveModule.forRoot()</code> registers a global module that exports <code>TracerService</code>, so you can inject it in any module without importing <code>ObserveModule</code> again. (<code>forRootAsync()</code> is global too, unless you pass <code>global: false</code>.) Every method reads the trace from the ambient async context. Outside a request, job, or other instrumented operation there is no trace to attach to, so nothing is recorded: <code>createSpan()</code> runs its callback untraced, <code>activeSpan()</code> resolves to a span that records nothing, <code>setAttribute()</code> does nothing, <code>getAttribute()</code> returns <code>undefined</code>, <code>captureError()</code> records nothing and logs a warning once, and <code>currentTraceId()</code> returns <code>null</code>. Before SDK 0.3.27, these calls threw. <a href="#/observability/manual-instrumentation#custom-metrics">Custom metrics</a> aren't tied to a trace and work anywhere.</p>
<h2 id="creating-spans">Creating spans</h2>
<p><code>createSpan(name, callback)</code> runs the callback inside a new span nested under the currently active one, and returns a promise of the callback's return value. The span's duration is the callback's duration, so <code>await</code> anything you want measured:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>async findOne(id: string, activeUser: ActiveUserData) {
  return this.tracerService.createSpan('cats.findOne', async (span) =&gt; {
    span.addTags({ userId: activeUser.sub, catId: id });
    return this.catsRepository.findOne(id);
  });
}</code></pre>
<p>Spans nest by call stack: a <code>createSpan()</code> inside another <code>createSpan()</code> callback becomes its child, which produces the waterfall on the trace detail page. The callback may be synchronous or asynchronous. Auto-instrumented spans (controller methods, providers, database calls) and your custom spans share the same tree, so a hand-named span appears exactly where it ran relative to everything else.</p>
<p>The <code>span</code> argument is a <code>TraceSpanDelegate</code>. Its <code>addTags(tags)</code> method (or <code>setTag(key, value)</code> for a single entry) attaches key-value pairs to that span alone. Like the <code>tags</code> option described in <a href="#/observability/sdk#tags-and-custom-attributes">SDK → Tags and custom attributes</a>, they're searchable and shown on the span in the trace view. The difference is scope: that option covers every request, while these tags cover one span.</p>
<p><code>activeSpan()</code> resolves to the <code>TraceSpanDelegate</code> of the currently active span without creating a new one. Use it to tag the enclosing span from code that didn't create it:</p>
<pre data-lang="typescript"><code>const span = await this.tracerService.activeSpan();
span.addTags({ cacheHit: 'false' });</code></pre>
<p>If no span is active, it resolves to a span that records nothing, so tags added to it are dropped.</p>
<figure><img alt="Spans" loading="lazy" src="https://www.observe.nestjs.com/docs/sdk/spans.webp"/></figure>
<blockquote>
<p><strong>Hint</strong> The <strong>Spans</strong> analytics view aggregates by span name, across every route that calls them. Pick names that describe the work (<code>orders.recalculate</code>, <code>cache.lookup</code>) rather than the caller, so the dashboard can tell you whether something is slow everywhere or only from one endpoint.</p>
</blockquote>
<h2 id="capturing-handled-errors">Capturing handled errors</h2>
<p>Errors that propagate out of a controller, job, or span are recorded automatically. <code>captureError()</code> is for the ones that don't: anything you caught and handled but still want visible in the dashboard:</p>
<pre data-lang="typescript"><code>try {
  await this.billing.sync(accountId);
} catch (error) {
  await this.tracerService.captureError(error as Error, {
    accountId,
    retryable: 'true',
  });
}</code></pre>
<p>The error is attached to the current trace, with the optional tags recorded alongside it, and gets the same source-context treatment as any other captured error if <a href="#/observability/sdk#error-source-context"><code>sourceContext</code></a> is enabled.</p>
<h2 id="request-scoped-attributes">Request-scoped attributes</h2>
<p><code>setAttribute(key, value)</code> and <code>getAttribute(key)</code> write and read the trace's own context store. Its values live for the duration of the request and are readable from anywhere downstream, without threading them through every function signature:</p>
<pre data-lang="typescript"><code>this.tracerService.setAttribute('tenantId', tenant.id);
// ...later, in a different service on the same request
const tenantId = this.tracerService.getAttribute('tenantId');</code></pre>
<p><code>getAttribute()</code> returns <code>undefined</code> for a key that was never set, and outside a traced context, where <code>setAttribute()</code> does nothing. An attribute set in a guard, an interceptor, or any other traced call stays for the rest of the request.</p>
<p>The trace id lives in the same store, so <code>getAttribute(traceIdKey)</code> retrieves the current trace id, e.g., to correlate with an external system or to <a href="#/observability/distributed-tracing">propagate it to another service</a>. <code>currentTraceId()</code> is a shorthand for that lookup, and returns <code>null</code> outside a traced context.</p>
<p>To type the store, pass its shape as <code>TracerService</code>'s first type argument. Keys and values are then checked against it, including nested paths:</p>
<pre data-lang="typescript"><code>interface RequestStore {
  tenantId: string;
  flags: { betaCheckout: boolean };
}

@Injectable()
export class CheckoutService {
  constructor(private readonly tracerService: TracerService&lt;RequestStore&gt;) {}

  enableBeta() {
    this.tracerService.setAttribute('flags.betaCheckout', true);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ObserveModule</code> also exports the <code>AsyncLocalStorage</code> instance that holds the trace context, under the <code>AsyncLocalStorage</code> class. Each operation's store is a <code>Map</code> you can read and write directly; <code>setAttribute()</code>/<code>getAttribute()</code> are the typed way in. If you already use the pattern described in the <a href="#/recipes/async-local-storage">Async local storage</a> recipe, this store can replace your hand-rolled one: keep your values in its <code>Map</code>, and leave opening the store to the SDK, since <code>run()</code> or <code>enterWith()</code> with a store of your own replaces the operation's. If you keep a store of your own as well, provide it under a token of your own rather than the <code>AsyncLocalStorage</code> class.</p>
</blockquote>
<h2 id="custom-metrics">Custom metrics</h2>
<p>Three metric types are available, each created by name (or retrieved, if the name already exists). They report into the <strong>Custom</strong> section of the dashboard, and you can alert on them like any built-in metric.</p>
<p>Unlike the methods above, metrics aren't tied to a trace, so you can report them from anywhere, including startup and shutdown code, <code>onModuleInit()</code> hooks, and cron jobs.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>For</th>
<th>Reporting method</th>
</tr>
</thead>
<tbody><tr>
<td><code>counter</code></td>
<td>Values that only go up - requests served, orders placed, retries attempted</td>
<td><code>increment()</code></td>
</tr>
<tr>
<td><code>gauge</code></td>
<td>Values that go up and down - queue depth, active connections, cache ratio</td>
<td><code>increment()</code>, <code>decrement()</code>, <code>setValue(value)</code></td>
</tr>
<tr>
<td><code>summary</code></td>
<td>Distributions you want quantiles over - latency, payload size</td>
<td><code>observe(value)</code></td>
</tr>
</tbody></table>
<pre data-lang='typescript title="cats.service.ts"'><code>this.tracerService
  .counter('cats.lookups', { description: 'Number of cat lookups' })
  .increment();

this.tracerService
  .gauge('cats.active.sessions', {
    kind: 'ratio',
    initialValue: 0,
    description: 'Number of active sessions',
  })
  .increment();

const latency = this.tracerService.summary('cats.lookup.duration', {
  description: 'Duration of cat lookups in milliseconds',
});
const startedAt = performance.now();
try {
  return await this.catsRepository.findOne(id);
} finally {
  // Observed in a finally so a failed lookup still lands in the distribution -
  // dropping the slow failures is how a latency summary ends up flattering itself.
  latency.observe(performance.now() - startedAt);
}</code></pre>
<p>Calling <code>counter('orders.placed')</code> twice returns the same instance, so you don't need to hold a reference in a field, though doing so is cheaper on a hot path. Passing attributes on a later call updates the existing metric's description and labels in place.</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Applies to</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>description</code></td>
<td>counter, gauge, summary</td>
<td>Shown alongside the metric in the dashboard. Worth setting: a bare metric name rarely explains itself to a future reader.</td>
</tr>
<tr>
<td><code>labels</code></td>
<td>counter, gauge, summary</td>
<td>Dimensions the metric is broken down by, so the chart can be split rather than showing one aggregate line.</td>
</tr>
<tr>
<td><code>initialValue</code></td>
<td>counter, gauge</td>
<td>Starting value. Only applied while the metric is still at <code>0</code>, so a restart-time declaration doesn't clobber a value already counted.</td>
</tr>
<tr>
<td><code>kind</code></td>
<td>gauge</td>
<td><code>'ratio'</code> (default) for values that stand alone per report, or <code>'additive'</code> for values that sum across reporting instances.</td>
</tr>
<tr>
<td><code>sampleSize</code></td>
<td>summary</td>
<td>How many observations per label are retained to compute quantiles from, which bounds the summary's memory under load.</td>
</tr>
</tbody></table>
<figure><img alt="Custom metrics" loading="lazy" src="https://www.observe.nestjs.com/docs/sdk/custom-metrics.webp"/></figure>
<p>A metric that has been declared but never reported reads as "unknown" rather than <code>0</code> in the dashboard. This is a real state, not missing data: "we have never heard from this metric" and "this metric is currently zero" are different facts, and showing the second in place of the first would hide a broken deploy.</p>
<h2 id="api-summary">API summary</h2>
<table>
<thead>
<tr>
<th>Method</th>
<th align="center">Needs a trace</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>createSpan(name, callback)</code></td>
<td align="center">✓</td>
<td>Run <code>callback</code> inside a new child span; returns its result</td>
</tr>
<tr>
<td><code>activeSpan()</code></td>
<td align="center">✓</td>
<td>Resolves to the <code>TraceSpanDelegate</code> of the span in flight</td>
</tr>
<tr>
<td><code>captureError(error, tags?)</code></td>
<td align="center">✓</td>
<td>Record a handled error on the current trace</td>
</tr>
<tr>
<td><code>setAttribute(key, value)</code></td>
<td align="center">✓</td>
<td>Write to the request-scoped context store</td>
</tr>
<tr>
<td><code>getAttribute(key)</code></td>
<td align="center">✓</td>
<td>Read from the request-scoped context store</td>
</tr>
<tr>
<td><code>currentTraceId()</code></td>
<td align="center">✗</td>
<td>The active trace id, or <code>null</code> outside a trace</td>
</tr>
<tr>
<td><code>counter(name, attributes?)</code></td>
<td align="center">✗</td>
<td>Get or create a monotonically increasing metric</td>
</tr>
<tr>
<td><code>gauge(name, attributes?)</code></td>
<td align="center">✗</td>
<td>Get or create a metric that can go up and down</td>
</tr>
<tr>
<td><code>summary(name, attributes?)</code></td>
<td align="center">✗</td>
<td>Get or create a distribution metric with quantiles</td>
</tr>
</tbody></table>
<h2 id="where-to-go-next">Where to go next</h2>
<ul>
<li><a href="#/observability/distributed-tracing">Distributed tracing</a> - use <code>currentTraceId()</code> to keep one trace across service boundaries.</li>
<li><a href="#/observability/dashboard">Dashboard</a> - where spans, captured errors, and custom metrics show up.</li>
</ul>
`
})
