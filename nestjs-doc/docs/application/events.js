registerDocument("/application/events", {
  ko: `<p><a href="https://www.npmjs.com/package/@nestjs/event-emitter">Event Emitter</a> Package (<code>@nestjs/event-emitter</code>)는 귀하가 신청서에 참여하고 행사를 듣고, 구독할 수 있는 관찰자 구현을 제공합니다. 이벤트는 다른 애플리케이션의 다른 부분을 분리하는 좋은 방법입니다, 단일 이벤트는 서로에 따라하지 않는 여러 청취자가있을 수 있기 때문에.</p>
<p><code>EventEmitterModule</code> 내부적으로 <a href="https://github.com/EventEmitter2/EventEmitter2">eventemitter2</a> 패키지를 사용합니다.</p>
<h2 id="getting-started">시작하기</h2>
<p>첫째로, 필요한 포장을 설치하십시오:</p>
<pre data-lang="shell"><code>$ npm i --save @nestjs/event-emitter</code></pre>
<p>설치가 완료되면 <code>EventEmitterModule</code>을 루트 <code>AppModule</code>로 가져가 <code>forRoot()</code> 정적 방법을 호출하여 아래 표시된 것과 같이 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [
    EventEmitterModule.forRoot()
  ],
})
export class AppModule {}</code></pre>
<p><code>.forRoot()</code> 호출은 이벤트 이미터를 초기화하고 앱 내에서 존재하는 모든 declarative event listeners를 등록합니다. 등록은 <code>onApplicationBootstrap</code> Lifecycle Hook에서 발생하며 모든 모듈이 적재되고 선언 된 이벤트 청취자입니다. 모듈은 기본적으로 <code>global</code> 모듈로 등록되어 있으므로 <code>EventEmitterModule</code>를 다시 가져 오기 없이 이벤트 이미터를 주입할 수 있습니다. 이 변경하려면 <code>global</code> 옵션이 <code>false</code>로 설정됩니다. <a href="#/modules#global-modules">↗ global module</a></p>
<p><code>EventEmitter2</code> 인스턴스를 구성하려면 <code>.forRoot()</code> 메소드에 구성 객체를 전달합니다.</p>
<pre data-lang="typescript"><code>EventEmitterModule.forRoot({
  // set this to \`true\` to use wildcards
  wildcard: false,
  // the delimiter used to segment namespaces
  delimiter: '.',
  // set this to \`true\` if you want to emit the newListener event
  newListener: false,
  // set this to \`true\` if you want to emit the removeListener event
  removeListener: false,
  // the maximum amount of listeners that can be assigned to an event
  maxListeners: 10,
  // show event name in memory leak message when more than maximum amount of listeners is assigned
  verboseMemoryLeak: false,
  // disable throwing uncaughtException if an error event is emitted and it has no listeners
  ignoreErrors: false,
});</code></pre>
<h2 id="dispatching-events">Dispatching 이벤트</h2>
<p>파견하기 (즉, 화재) 이벤트, 첫 번째 인젝터 <code>EventEmitter2</code>를 통해 생성자:</p>
<pre data-lang="typescript"><code>constructor(private eventEmitter: EventEmitter2) {}</code></pre>
<blockquote>
<p><code>@nestjs/event-emitter</code> 패키지에서 <strong>Hint</strong> Import <code>EventEmitter2</code>.</p>
</blockquote>
<p>그런 다음 다음과 같이 클래스에서 사용:</p>
<pre data-lang="typescript"><code>this.eventEmitter.emit(
  'order.created',
  new OrderCreatedEvent({
    orderId: 1,
    payload: {},
  }),
);</code></pre>
<h2 id="listening-to-events">이벤트에 듣기</h2>
<p>이벤트 청취를 선언하려면, <code>@OnEvent()</code> 데코레이터로 이벤트를 처리하는 방법을 다음과 같이 꾸미십시오.</p>
<pre data-lang="typescript"><code>@OnEvent('order.created')
handleOrderCreatedEvent(payload: OrderCreatedEvent) {
  // handle and process "OrderCreatedEvent" event
}</code></pre>
<blockquote>
<p>이벤트 리리스가 요청된 프로바이더에 속한 경우, Nest는 모든 이벤트에 대한 그 프로바이더의 새로운 인스턴스를 처리합니다. 이벤트 페이로드는 요청 객체의 장소를 취하므로 <code>REQUEST</code>을 주입하여 해당 프로바이더가 당신에게 페이로드를 제공합니다. 전송을 하면 수신 요청 객체 자체 (또는 상황에 맞는 ID를 운반), <code>inheritRequestContextId</code> 옵션 <code>forRoot()</code>를 <code>true</code>로 설정하므로 청취자는 요청의 DI 서브 트리를 대신 새로운 것을 만들 수 있습니다. <a href="#/fundamentals/injection-scopes">↗ request-scoped</a></p>
</blockquote>
<p>첫 번째 인수는 <code>string</code> 또는 <code>symbol</code>가 간단한 이벤트 이미터 및 와일드 카드 이미터에 대한 <code>string | symbol | Array&lt;string | symbol&gt;</code>일 수 있습니다.</p>
<p>선택적 두 번째 인수는 청취자 옵션 객체입니다:</p>
<pre data-lang="typescript"><code>export type OnEventOptions = OnOptions &amp; {
  /**
   * If "true", prepends (instead of appends) the given listener to the array of listeners.
   *
   * @see https://github.com/EventEmitter2/EventEmitter2#emitterprependlistenerevent-listener-options
   *
   * @default false
   */
  prependListener?: boolean;

  /**
   * If "true", errors thrown by the onEvent callback are logged instead of rethrown. If "false", they are rethrown.
   *
   * @default true
   */
  suppressErrors?: boolean;

  /**
   * Registration priority. Higher values run first. Listeners that omit this option use \`0\`, so a positive priority runs before them and a negative one after them. Listeners with the same priority keep discovery order (reverse discovery order for \`prependListener: true\` listeners).
   *
   * @default 0
   */
  priority?: number;
};</code></pre>
<blockquote>
<p><code>OnOptions</code> 객체에 대해 더 자세히 알아 보려면 <code>eventemitter2</code> 문서를 참조하십시오. <a href="https://github.com/EventEmitter2/EventEmitter2#emitteronevent-listener-options-objectboolean">↗ eventemitter2 documentation</a></p>
</blockquote>
<p>예를 들어, 다음의 청취자는 비동기적으로 실행됩니다.</p>
<pre data-lang="typescript"><code>@OnEvent('order.created', { async: true })
handleOrderCreatedEvent(payload: OrderCreatedEvent) {
  // handle and process "OrderCreatedEvent" event
}</code></pre>
<p>namespaces와 <code>wildcard</code>s를 사용하려면 <code>wildcard</code> 옵션을 <code>EventEmitterModule#forRoot()</code> 메소드로 전달하십시오. 네임스페이스와 와일드카드가 활성화되면, 이벤트는 <code>delimiter</code>-separated 문자열(<code>foo.bar</code>) 또는 배열(<code>['foo', 'bar']</code>) 중 하나일 수 있습니다. <code>delimiter</code> 옵션으로 <code>delimiter</code>를 구성할 수 있습니다. namespaces가 활성화된 상태에서 <code>wildcard</code>을 사용하여 이벤트에 가입할 수 있습니다.</p>
<pre data-lang="typescript"><code>@OnEvent('order.*')
handleOrderEvents(payload: OrderCreatedEvent | OrderRemovedEvent | OrderUpdatedEvent) {
  // handle and process an event
}</code></pre>
<p>단일 와일드 카드는 정확히 하나의 세그먼트를 일치합니다. 예를 들어, <code>order.*</code>은 <code>order.created</code> 및 <code>order.shipped</code> 이벤트를 일치하지만 <code>order.delayed.out_of_stock</code>가 아닙니다. 이러한 이벤트를 듣고, 멀티 레벨 와일드 카드 패턴 (즉, <code>**</code>)을 사용하여, 멀티 레벨 와일드 카드를 EventEmitter2 문서에 설명. <a href="https://github.com/EventEmitter2/EventEmitter2#multi-level-wildcards">↗ EventEmitter2 documentation on multi-level wildcards</a></p>
<p>이 패턴을 사용하면 예를 들어 모든 이벤트를 잡는 이벤트 청취기를 만들 수 있습니다.</p>
<pre data-lang="typescript"><code>@OnEvent('**')
handleEverything(payload: any) {
  // handle and process an event
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>EventEmitter2</code> class는 <code>waitFor()</code> 및 <code>onAny()</code>와 같은 이벤트와 상호 작용하는 데 유용한 방법을 제공합니다. 자세한 내용은 <code>EventEmitter2</code> 문서를 참조하십시오. <a href="https://github.com/EventEmitter2/EventEmitter2">↗ EventEmitter2 documentation</a></p>
</blockquote>
<h2 id="listener-priority">Listener 우선 순위</h2>
<p><code>priority</code>을 <code>@OnEvent()</code> 옵션에서 전달하여 동일한 이벤트의 청취인을 선택하여 주문합니다. Nest는 <code>@OnEvent</code> 청취자를 수집하고 <code>priority</code> (최고의 첫 번째)에 의해 정렬하고 그 다음 등록합니다. <code>priority</code> 사용 <code>0</code>를 omit 인 Listeners : 긍정적 인 <code>priority</code>은 그 전에 실행되며 그 후 부정적인 것을 나타냅니다. <code>Infinity</code> 및 <code>-Infinity</code> 허용, <code>NaN</code>은 <code>0</code>로 돌아갑니다.</p>
<pre data-lang="typescript"><code>@OnEvent('order.created', { priority: 10 })
checkInventory(payload: OrderCreatedEvent) {
  // runs first
}

@OnEvent('order.created')
notifyWarehouse(payload: OrderCreatedEvent) {
  // priority 0, runs after the check
}

@OnEvent('order.created', { priority: -5 })
recordAnalytics(payload: OrderCreatedEvent) {
  // runs last
}</code></pre>
<p><code>prependListener: true</code>을 갖는 인센서는 다른 <code>@OnEvent</code> 청취자보다 앞서 겨우 우선 순위가 없는 것 같음. 우선순위에 따라 두 그룹마다 정렬되므로, 우선순위가 있는 리스너는 여전히 더 높은 우선순위가 돋보이는 것을 갖게 됩니다. 동일한 우선 순위를 가진 인들은 그들이 한 가지없이 가지고있는 주문을 계속합니다. 부록 된 청취자를위한 발견 주문 및 사전 분배 된 사람을 위한 역 발견 주문.</p>
<p>우선순위 <code>@OnEvent</code> 청취자 중 같은 이벤트명. <a href="https://github.com/EventEmitter2/EventEmitter2">EventEmitter2</a>에 직접 들을 수 있는 청취를 남겨주시면 됩니다. 또한 와일드 카드 청취자 (<code>order.*</code>)와 <code>EventEmitter2</code> 명령에서 정확한 한 (<code>order.created</code>)를 나타낸다.</p>
<p>우선 순위는 이벤트가 방출 될 때, 동시에 작업을 시작 하는 청취자에 대한 보유:</p>
<ul>
<li><code>async: true</code>, <code>nextTick: true</code> 또는 <code>promisify: true</code>로 등록 된 인 Listeners는 무시하므로 모든 동기 청취자 이후에 실행되므로 우선 순위가 없습니다. 예를 들어 <code>@OnEvent('order.created', { priority: 10, async: true })</code>은 <code>notifyWarehouse()</code> 이후 계속됩니다.</li>
<li>요청-경우 또는 내구성 프로바이더의 인가들은 그들의 몸이 실행되기 전에 인스턴스를 해결하므로 몸은 낮 위험 청취 후 시작할 수 있습니다. 우선 순위는 그들을 위해 붙지 않습니다. <a href="#/fundamentals/injection-scopes">↗ request-scoped</a></li>
</ul>
<p>우선순위는 순서 청취자는 다음의 실행 여부를 결정합니다. 일반 <code>emit()</code>을 포함한 모든 모드에서, 더 높은 프리머니를 던지고, 여전히 실행 후 청취를 나타낸다. 더 높은 우선 순위에서 보안 검사는 <code>notifyWarehouse()</code> 위와 같은 나중에 청취자를 건너뛰기 위해 던진 오류에 의존 할 수 없습니다.</p>
<h2 id="preventing-event-loss">이벤트 손실을 방지합니다.</h2>
<p><code>onApplicationBootstrap</code> 라이프사이클 후크(예: constructors 또는 <code>onModuleInit()</code> 메서드에서)가 이전되거나 발생될 수 있으므로, 청취자가 등록되지 않을 수 있기 때문에 이벤트가 나타날 수 있습니다.</p>
<p>이를 피하기 위해 <code>EventEmitterReadinessWatcher</code>의 <code>waitUntilReady()</code> 메소드를 사용하십시오 (<code>@nestjs/event-emitter</code>). 모든 청취자가 등록한 것을 한 번 해결하는 약속을 반환합니다. 이벤트를 방출하기 전에 프로바이더의 <code>onApplicationBootstrap</code> 수명주기 후크에 전화하십시오.</p>
<pre data-lang="typescript"><code>await this.eventEmitterReadinessWatcher.waitUntilReady();
this.eventEmitter.emit(
  'order.created',
  new OrderCreatedEvent({ orderId: 1, payload: {} }),
);</code></pre>
<blockquote>
<p><strong>Note</strong> <code>onApplicationBootstrap</code> Lifecycle Hook이 완료되기 전에 방출 된 이벤트에만 필요합니다.</p>
</blockquote>
<h2 id="example">예제</h2>
<p>작업 예는 이벤트 이미터 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/30-event-emitter">↗ event emitter sample</a></p>
`,
  en: `<p>The <a href="https://www.npmjs.com/package/@nestjs/event-emitter">Event Emitter</a> package (<code>@nestjs/event-emitter</code>) provides an observer implementation that lets you subscribe to and listen for events that occur in your application. Events are a good way to decouple different parts of your application, since a single event can have multiple listeners that don't depend on each other.</p>
<p><code>EventEmitterModule</code> internally uses the <a href="https://github.com/EventEmitter2/EventEmitter2">eventemitter2</a> package.</p>
<h2 id="getting-started">Getting started</h2>
<p>First, install the required package:</p>
<pre data-lang="shell"><code>$ npm i --save @nestjs/event-emitter</code></pre>
<p>Once the installation is complete, import the <code>EventEmitterModule</code> into the root <code>AppModule</code> and call its <code>forRoot()</code> static method, as shown below:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [
    EventEmitterModule.forRoot()
  ],
})
export class AppModule {}</code></pre>
<p>The <code>.forRoot()</code> call initializes the event emitter and registers any declarative event listeners that exist within your app. Registration happens in the <code>onApplicationBootstrap</code> lifecycle hook, which ensures that all modules have loaded and declared their event listeners. The module is registered as a <a href="#/modules#global-modules">global module</a> by default, so you can inject the event emitter anywhere without importing <code>EventEmitterModule</code> again. To change this, set the <code>global</code> option to <code>false</code>.</p>
<p>To configure the underlying <code>EventEmitter2</code> instance, pass a configuration object to the <code>.forRoot()</code> method, as follows:</p>
<pre data-lang="typescript"><code>EventEmitterModule.forRoot({
  // set this to \`true\` to use wildcards
  wildcard: false,
  // the delimiter used to segment namespaces
  delimiter: '.',
  // set this to \`true\` if you want to emit the newListener event
  newListener: false,
  // set this to \`true\` if you want to emit the removeListener event
  removeListener: false,
  // the maximum amount of listeners that can be assigned to an event
  maxListeners: 10,
  // show event name in memory leak message when more than maximum amount of listeners is assigned
  verboseMemoryLeak: false,
  // disable throwing uncaughtException if an error event is emitted and it has no listeners
  ignoreErrors: false,
});</code></pre>
<h2 id="dispatching-events">Dispatching events</h2>
<p>To dispatch (i.e., fire) an event, first inject <code>EventEmitter2</code> through the constructor:</p>
<pre data-lang="typescript"><code>constructor(private eventEmitter: EventEmitter2) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import <code>EventEmitter2</code> from the <code>@nestjs/event-emitter</code> package.</p>
</blockquote>
<p>Then use it in the class as follows:</p>
<pre data-lang="typescript"><code>this.eventEmitter.emit(
  'order.created',
  new OrderCreatedEvent({
    orderId: 1,
    payload: {},
  }),
);</code></pre>
<h2 id="listening-to-events">Listening to events</h2>
<p>To declare an event listener, decorate the method that handles the event with the <code>@OnEvent()</code> decorator, as follows:</p>
<pre data-lang="typescript"><code>@OnEvent('order.created')
handleOrderCreatedEvent(payload: OrderCreatedEvent) {
  // handle and process "OrderCreatedEvent" event
}</code></pre>
<blockquote>
<p><strong>Hint</strong> If an event listener belongs to a <a href="#/fundamentals/injection-scopes">request-scoped</a> provider, Nest creates a new instance of that provider for every event it handles. The event payload takes the place of the request object, so injecting <code>REQUEST</code> in that provider gives you the payload. If the payload you emit is the incoming request object itself (or carries its context ID), set the <code>inheritRequestContextId</code> option of <code>forRoot()</code> to <code>true</code> so that the listener reuses that request's DI sub-tree instead of creating a new one.</p>
</blockquote>
<p>The first argument can be a <code>string</code> or a <code>symbol</code> for a simple event emitter, and a <code>string | symbol | Array&lt;string | symbol&gt;</code> for a wildcard emitter.</p>
<p>The optional second argument is a listener options object:</p>
<pre data-lang="typescript"><code>export type OnEventOptions = OnOptions &amp; {
  /**
   * If "true", prepends (instead of appends) the given listener to the array of listeners.
   *
   * @see https://github.com/EventEmitter2/EventEmitter2#emitterprependlistenerevent-listener-options
   *
   * @default false
   */
  prependListener?: boolean;

  /**
   * If "true", errors thrown by the onEvent callback are logged instead of rethrown. If "false", they are rethrown.
   *
   * @default true
   */
  suppressErrors?: boolean;

  /**
   * Registration priority. Higher values run first. Listeners that omit this option use \`0\`, so a positive priority runs before them and a negative one after them. Listeners with the same priority keep discovery order (reverse discovery order for \`prependListener: true\` listeners).
   *
   * @default 0
   */
  priority?: number;
};</code></pre>
<blockquote>
<p><strong>Hint</strong> To learn more about the <code>OnOptions</code> object, see the <a href="https://github.com/EventEmitter2/EventEmitter2#emitteronevent-listener-options-objectboolean"><code>eventemitter2</code> documentation</a>.</p>
</blockquote>
<p>For example, the following listener runs asynchronously:</p>
<pre data-lang="typescript"><code>@OnEvent('order.created', { async: true })
handleOrderCreatedEvent(payload: OrderCreatedEvent) {
  // handle and process "OrderCreatedEvent" event
}</code></pre>
<p>To use namespaces and wildcards, pass the <code>wildcard</code> option to the <code>EventEmitterModule#forRoot()</code> method. When namespaces and wildcards are enabled, events can be either delimiter-separated strings (<code>foo.bar</code>) or arrays (<code>['foo', 'bar']</code>). You can configure the delimiter with the <code>delimiter</code> option. With namespaces enabled, you can subscribe to events using a wildcard:</p>
<pre data-lang="typescript"><code>@OnEvent('order.*')
handleOrderEvents(payload: OrderCreatedEvent | OrderRemovedEvent | OrderUpdatedEvent) {
  // handle and process an event
}</code></pre>
<p>A single wildcard matches exactly one segment. For example, <code>order.*</code> matches the events <code>order.created</code> and <code>order.shipped</code>, but not <code>order.delayed.out_of_stock</code>. To listen to such events, use the multi-level wildcard pattern (i.e., <code>**</code>), described in the <a href="https://github.com/EventEmitter2/EventEmitter2#multi-level-wildcards">EventEmitter2 documentation on multi-level wildcards</a>.</p>
<p>With this pattern, you can, for example, create an event listener that catches all events:</p>
<pre data-lang="typescript"><code>@OnEvent('**')
handleEverything(payload: any) {
  // handle and process an event
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>EventEmitter2</code> class provides several useful methods for interacting with events, such as <code>waitFor()</code> and <code>onAny()</code>. See the <a href="https://github.com/EventEmitter2/EventEmitter2">EventEmitter2 documentation</a> for details.</p>
</blockquote>
<h2 id="listener-priority">Listener priority</h2>
<p>Pass <code>priority</code> in the <code>@OnEvent()</code> options to choose the order in which listeners of the same event are called. Nest collects every <code>@OnEvent</code> listener, sorts them by priority (highest first), and only then registers them. Listeners that omit <code>priority</code> use <code>0</code>: a positive priority runs before them, and a negative one after them. <code>Infinity</code> and <code>-Infinity</code> are allowed, and <code>NaN</code> falls back to <code>0</code>.</p>
<pre data-lang="typescript"><code>@OnEvent('order.created', { priority: 10 })
checkInventory(payload: OrderCreatedEvent) {
  // runs first
}

@OnEvent('order.created')
notifyWarehouse(payload: OrderCreatedEvent) {
  // priority 0, runs after the check
}

@OnEvent('order.created', { priority: -5 })
recordAnalytics(payload: OrderCreatedEvent) {
  // runs last
}</code></pre>
<p>Listeners with <code>prependListener: true</code> stay ahead of the other <code>@OnEvent</code> listeners, as they do without a priority. Nest orders each of those two groups by priority on its own, so a prepended listener still runs before an appended one that has a higher priority. Listeners with the same priority keep the order they have without one: discovery order for appended listeners, and reverse discovery order for prepended ones.</p>
<p>Priority orders <code>@OnEvent</code> listeners of the same event name among themselves. It leaves listeners added directly on <code>EventEmitter2</code> in the position they were added. It also leaves a wildcard listener (<code>order.*</code>) and an exact one (<code>order.created</code>) in the order <a href="https://github.com/EventEmitter2/EventEmitter2">EventEmitter2</a> calls them.</p>
<p>Priority only holds for listeners that start their work synchronously when the event is emitted:</p>
<ul>
<li>Listeners registered with <code>async: true</code>, <code>nextTick: true</code>, or <code>promisify: true</code> are deferred, so they run after every synchronous listener, whatever their priority. For example, <code>@OnEvent('order.created', { priority: 10, async: true })</code> still runs after <code>notifyWarehouse()</code> above.</li>
<li>Listeners on <a href="#/fundamentals/injection-scopes">request-scoped</a> or durable providers resolve their instance before their body runs, so their body can start after lower-priority listeners. Priority does not hold for them.</li>
</ul>
<p>Priority decides the order listeners are called in, not whether the next one runs. In every mode, including a plain <code>emit()</code>, a higher-priority listener that throws or rejects still leaves the listeners after it to run. A security check at a higher priority cannot rely on a thrown error to skip a later listener, such as <code>notifyWarehouse()</code> above.</p>
<h2 id="preventing-event-loss">Preventing event loss</h2>
<p>Events emitted before or during the <code>onApplicationBootstrap</code> lifecycle hook (for example, from constructors or <code>onModuleInit()</code> methods) may be missed, because the listeners might not be registered yet.</p>
<p>To avoid this, use the <code>waitUntilReady()</code> method of <code>EventEmitterReadinessWatcher</code> (exported from <code>@nestjs/event-emitter</code>). It returns a promise that resolves once all listeners have been registered. Call it in the <code>onApplicationBootstrap</code> lifecycle hook of your provider before emitting events:</p>
<pre data-lang="typescript"><code>await this.eventEmitterReadinessWatcher.waitUntilReady();
this.eventEmitter.emit(
  'order.created',
  new OrderCreatedEvent({ orderId: 1, payload: {} }),
);</code></pre>
<blockquote>
<p><strong>Note</strong> This is only necessary for events emitted before the <code>onApplicationBootstrap</code> lifecycle hook completes.</p>
</blockquote>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/30-event-emitter">event emitter sample</a>.</p>
`
})
