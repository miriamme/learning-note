registerDocument("/fundamentals/module-ref", {
  ko: `<p>Nest는 <code>ModuleRef</code> 클래스를 제공하여 내부 목록의 프로바이더를 탐색하고, 분석 토큰을 사용하여 모든 프로바이더에게 참조를 얻습니다. <code>ModuleRef</code>은 또한 동적으로 즉시 전달할 수 있습니다. 정전기 및 범위의 프로바이더. <code>ModuleRef</code>을 다른 종속력과 같은 클래스로 주입하십시오.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(private moduleRef: ModuleRef) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }
}</code></pre>
<blockquote>
<p><code>ModuleRef</code> 클래스는 <code>@nestjs/core</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<h2 id="retrieving-instances">Retrieving 인스턴스</h2>
<p><code>ModuleRef</code> 인스턴스 (<strong>모듈 참조</strong>로 언급 한 후)는 <code>get()</code> 메소드가 있습니다. 기본적으로, 이 방법은 현재 모듈에 등록되고 즉시 처리 된 (예 : 가드 또는 인터셉터)를 사용하여 프로바이더, 컨트롤러 또는 주입 가능한 (예 : 가버 또는 인터셉터를 반환하는 주입 토큰 또는 클래스 이름을 사용합니다. 예를 들어 찾을 수 없다면 예외는 던진다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  private service: Service;
  constructor(private moduleRef: ModuleRef) {}

  onModuleInit() {
    this.service = this.moduleRef.get(Service);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  onModuleInit() {
    this.service = this.moduleRef.get(Service);
  }
}</code></pre>
<blockquote>
<p>경고 당신은 <code>get()</code> 방법과 함께 자신의 의존성을 통해 부적절하게 요청 된 프로바이더를 포함하여 범위 프로바이더 (전용 또는 요청을 포함하여)를 검색 할 수 없습니다. 대신, 아래 범위의 프로바이더를 해결하는 기술이 사용됩니다. <a href="#/fundamentals/injection-scopes">주입 범위</a> 장에서 범위를 제어하는 방법을 알아. <a href="#/fundamentals/module-ref#resolving-scoped-providers">↗ Resolving scoped providers</a></p>
</blockquote>
<p>글로벌 컨텍스트(예를 들어, 프로바이더가 다른 모듈에 등록되었는지)에서 프로바이더를 검색하려면 <code>{ strict: false }</code> 옵션을 <code>get()</code>로 전달합니다.</p>
<pre data-lang="typescript"><code>this.moduleRef.get(Service, { strict: false });</code></pre>
<h2 id="resolving-scoped-providers">범위의 프로바이더를 해결하는 설명.</h2>
<p>동적으로 범위 프로바이더 (전송 또는 요청-경로)를 해결하려면 <code>resolve()</code> 메소드를 사용하여 프로바이더의 주입 토큰을 인수로 전달합니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  private transientService: TransientService;
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    this.transientService = await this.moduleRef.resolve(TransientService);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    this.transientService = await this.moduleRef.resolve(TransientService);
  }
}</code></pre>
<p><code>resolve()</code> 메소드는 자체 DI 컨테이너 하위 트리에서 제공하는 고유한 인스턴스를 반환합니다. 각 하위 트리에는 독특한 컨텍스트 식별자가 있으므로이 방법을 한 번 이상 호출하고 인스턴스 참조를 비교하면 해당되지는 않습니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService),
      this.moduleRef.resolve(TransientService),
    ]);
    console.log(transientServices[0] === transientServices[1]); // false
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService),
      this.moduleRef.resolve(TransientService),
    ]);
    console.log(transientServices[0] === transientServices[1]); // false
  }
}</code></pre>
<p>여러 <code>resolve()</code> 통화를 통해 단일 인스턴스를 얻으려면 동일한 생성 된 DI 컨테이너 하위 트리를 공유하고 <code>resolve()</code> 메소드에 context 식별자를 전달하십시오. <code>ContextIdFactory</code> 클래스를 사용하여 컨텍스트 식별자를 생성하십시오. <code>create()</code> 메소드는 새로운 고유 식별자를 반환합니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    const contextId = ContextIdFactory.create();
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService, contextId),
      this.moduleRef.resolve(TransientService, contextId),
    ]);
    console.log(transientServices[0] === transientServices[1]); // true
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    const contextId = ContextIdFactory.create();
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService, contextId),
      this.moduleRef.resolve(TransientService, contextId),
    ]);
    console.log(transientServices[0] === transientServices[1]); // true
  }
}</code></pre>
<blockquote>
<p><code>ContextIdFactory</code> 클래스는 <code>@nestjs/core</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<h2 id="registering-request-provider"><code>REQUEST</code> 프로바이더 등록 설명.</h2>
<p>수동으로 생성 된 컨텍스트 식별자 (<code>ContextIdFactory.create()</code>)는 <code>REQUEST</code> 프로바이더가 <code>undefined</code> 인 DI 하위 트리를 나타냅니다. 이 하위 트리는 Nest Dependency Injection 시스템에 의해 즉시 처리되지 않으며 관리되지 않기 때문에.</p>
<p>수동으로 만든 DI 서브 트리에 대한 사용자 정의 <code>REQUEST</code> 객체를 등록하려면 <code>ModuleRef#registerRequestByContextId()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>const contextId = ContextIdFactory.create();
this.moduleRef.registerRequestByContextId(/* YOUR_REQUEST_OBJECT */, contextId);</code></pre>
<h2 id="getting-current-sub-tree">현재 하위 트리를 얻는 설명.</h2>
<p>Occasionally, 요청 컨텍스트 내에서 요청된 프로바이더의 인스턴스를 해결하고자 할 수 있습니다. Suppose <code>CatsService</code>은 요청시로 지정되며, 요청시 프로바이더인 <code>CatsRepository</code> 인스턴스를 해결하려는 경우. 동일한 DI 컨테이너 하위 트리를 공유하려면, 새로운 것을 생성하는 대신 현재 컨텍스트 식별자를 얻아야 합니다 (예: <code>ContextIdFactory.create()</code> 기능, 위와 같이). 현재 컨텍스트 식별자를 얻으려면, <code>@Inject()</code> 데코레이터와 요청 객체를 주입하여 시작하십시오.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(
    @Inject(REQUEST) private request: Record&lt;string, unknown&gt;,
  ) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(REQUEST)
export class CatsService {
  constructor(request) {
    this.request = request;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 주입 범위의 <a href="#/fundamentals/injection-scopes#request-provider">요청 프로바이더</a> 섹션에서 더 자세히 알아 봅니다.</p>
</blockquote>
<p>이제 <code>getByRequest()</code> 클래스의 <code>ContextIdFactory</code> 메소드를 사용하여 요청 객체와 관련된 컨텍스트 식별자를 얻을 수 있으며 <code>resolve()</code> 통화로 전달하십시오.</p>
<pre data-lang="typescript"><code>const contextId = ContextIdFactory.getByRequest(this.request);
const catsRepository = await this.moduleRef.resolve(CatsRepository, contextId);</code></pre>
<h2 id="instantiating-custom-classes-dynamically">역동적으로 사용자 정의 클래스</h2>
<p>이전에 프로바이더로 등록하지 않은 클래스를 동적으로 즉시 구현하려면 모듈 참조 <code>create()</code> 방법을 사용하십시오.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  private catsFactory: CatsFactory;
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    this.catsFactory = await this.moduleRef.create(CatsFactory);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    this.catsFactory = await this.moduleRef.create(CatsFactory);
  }
}</code></pre>
<p>이 기술은 프레임워크 컨테이너 밖에서도 즉시 다른 클래스를 지정할 수 있습니다.</p>
`,
  en: `<p>Nest provides the <code>ModuleRef</code> class to navigate the internal list of providers and obtain a reference to any provider, using its injection token as a lookup key. <code>ModuleRef</code> also lets you dynamically instantiate both static and scoped providers. Inject <code>ModuleRef</code> into a class like any other dependency:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(private moduleRef: ModuleRef) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ModuleRef</code> class is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<h2 id="retrieving-instances">Retrieving instances</h2>
<p>The <code>ModuleRef</code> instance (hereafter referred to as the <strong>module reference</strong>) has a <code>get()</code> method. By default, this method uses an injection token or class name to return a provider, controller, or injectable (e.g., a guard or interceptor) that was registered and instantiated in the <em>current module</em>. If the instance is not found, an exception is thrown.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  private service: Service;
  constructor(private moduleRef: ModuleRef) {}

  onModuleInit() {
    this.service = this.moduleRef.get(Service);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  onModuleInit() {
    this.service = this.moduleRef.get(Service);
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> You can't retrieve scoped providers (transient or request-scoped, including providers that are implicitly request-scoped through their dependencies) with the <code>get()</code> method. Instead, use the technique described in <a href="#/fundamentals/module-ref#resolving-scoped-providers">Resolving scoped providers</a> below. Learn how to control scopes in the <a href="#/fundamentals/injection-scopes">injection scopes</a> chapter.</p>
</blockquote>
<p>To retrieve a provider from the global context (for example, if the provider was registered in a different module), pass the <code>{ strict: false }</code> option as the second argument to <code>get()</code>.</p>
<pre data-lang="typescript"><code>this.moduleRef.get(Service, { strict: false });</code></pre>
<h2 id="resolving-scoped-providers">Resolving scoped providers</h2>
<p>To dynamically resolve a scoped provider (transient or request-scoped), use the <code>resolve()</code> method, passing the provider's injection token as an argument.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  private transientService: TransientService;
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    this.transientService = await this.moduleRef.resolve(TransientService);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    this.transientService = await this.moduleRef.resolve(TransientService);
  }
}</code></pre>
<p>The <code>resolve()</code> method returns a unique instance of the provider from its own <strong>DI container sub-tree</strong>. Each sub-tree has a unique <strong>context identifier</strong>, so if you call this method more than once and compare the instance references, you'll see that they are not equal.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService),
      this.moduleRef.resolve(TransientService),
    ]);
    console.log(transientServices[0] === transientServices[1]); // false
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService),
      this.moduleRef.resolve(TransientService),
    ]);
    console.log(transientServices[0] === transientServices[1]); // false
  }
}</code></pre>
<p>To get a single instance across multiple <code>resolve()</code> calls, and ensure they share the same generated DI container sub-tree, pass a context identifier to the <code>resolve()</code> method. Use the <code>ContextIdFactory</code> class to generate a context identifier: its <code>create()</code> method returns a new unique identifier.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    const contextId = ContextIdFactory.create();
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService, contextId),
      this.moduleRef.resolve(TransientService, contextId),
    ]);
    console.log(transientServices[0] === transientServices[1]); // true
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    const contextId = ContextIdFactory.create();
    const transientServices = await Promise.all([
      this.moduleRef.resolve(TransientService, contextId),
      this.moduleRef.resolve(TransientService, contextId),
    ]);
    console.log(transientServices[0] === transientServices[1]); // true
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ContextIdFactory</code> class is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<h2 id="registering-request-provider">Registering <code>REQUEST</code> provider</h2>
<p>Manually generated context identifiers (created with <code>ContextIdFactory.create()</code>) represent DI sub-trees in which the <code>REQUEST</code> provider is <code>undefined</code>, because these sub-trees are not instantiated and managed by the Nest dependency injection system.</p>
<p>To register a custom <code>REQUEST</code> object for a manually created DI sub-tree, use the <code>ModuleRef#registerRequestByContextId()</code> method:</p>
<pre data-lang="typescript"><code>const contextId = ContextIdFactory.create();
this.moduleRef.registerRequestByContextId(/* YOUR_REQUEST_OBJECT */, contextId);</code></pre>
<h2 id="getting-current-sub-tree">Getting current sub-tree</h2>
<p>Occasionally, you may want to resolve an instance of a request-scoped provider within a <strong>request context</strong>. Suppose <code>CatsService</code> is request-scoped, and you want to resolve the <code>CatsRepository</code> instance, which is also a request-scoped provider. To share the same DI container sub-tree, you must obtain the current context identifier instead of generating a new one (e.g., with the <code>ContextIdFactory.create()</code> function, as shown above). To obtain the current context identifier, start by injecting the request object with the <code>@Inject()</code> decorator:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(
    @Inject(REQUEST) private request: Record&lt;string, unknown&gt;,
  ) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(REQUEST)
export class CatsService {
  constructor(request) {
    this.request = request;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Learn more about the request provider in the <a href="#/fundamentals/injection-scopes#request-provider">Request provider</a> section of the injection scopes chapter.</p>
</blockquote>
<p>Now use the <code>getByRequest()</code> method of the <code>ContextIdFactory</code> class to get the context identifier associated with the request object, and pass it to the <code>resolve()</code> call:</p>
<pre data-lang="typescript"><code>const contextId = ContextIdFactory.getByRequest(this.request);
const catsRepository = await this.moduleRef.resolve(CatsRepository, contextId);</code></pre>
<h2 id="instantiating-custom-classes-dynamically">Instantiating custom classes dynamically</h2>
<p>To dynamically instantiate a class that <strong>wasn't previously registered</strong> as a <strong>provider</strong>, use the module reference's <code>create()</code> method:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService implements OnModuleInit {
  private catsFactory: CatsFactory;
  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    this.catsFactory = await this.moduleRef.create(CatsFactory);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ModuleRef)
export class CatsService {
  constructor(moduleRef) {
    this.moduleRef = moduleRef;
  }

  async onModuleInit() {
    this.catsFactory = await this.moduleRef.create(CatsFactory);
  }
}</code></pre>
<p>This technique lets you conditionally instantiate different classes outside of the framework container.</p>
`
})
