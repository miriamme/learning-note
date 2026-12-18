registerDocument("/fundamentals/lazy-loading-modules", {
  ko: `<p>기본적으로 모듈은 eagerly 로드됩니다. 곧 애플리케이션로드로, 그래서 모든 모듈을 수행, 여부 또는 그들은 즉시 필요. 이것은 대부분의 애플리케이션에 적합하지만, 서버가없는 환경에서 실행되는 앱과 근로자를위한 병목이 될 수 있습니다. 시작 대기 시간 ( "cold start")이 중요합니다.</p>
<p>Lazy 로딩은 특정 서버가 없는 기능 invocation에 의해 요구되는 모듈만 로드하여 bootstrap 시간을 줄일 수 있습니다. 서버가 없는 함수가 "warm"인 동시에 다른 모듈을 불러일으켜서 그 후 호출(deferred module register)에 대한 부팅 시간을 단축할 수 있습니다.</p>
<blockquote>
<p>화각 프레임워크에 익숙한 경우, "lazy-loading module"이라는 용어를 볼 수 있습니다. 이 기술은 기능적으로 Nest에서 다르므로 비슷한 이름을 공유하기 위해 일어나는 모든 기능으로 생각하십시오. <a href="https://angular.dev/guide/ngmodules/lazy-loading#lazy-loading-basics">↗ lazy-loading modules</a></p>
</blockquote>
<blockquote>
<p>경고 Lifecycle 걸이 방법은 게으른 적재된 단위 및 서비스에 invoked 없습니다. <a href="#/fundamentals/lifecycle-events">↗ Lifecycle hook methods</a></p>
</blockquote>
<h2 id="getting-started">시작하기</h2>
<p>수요에 모듈을로드하려면 Nest는 다른 종속력과 같은 클래스로 주입하는 <code>LazyModuleLoader</code> 클래스를 제공합니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(private lazyModuleLoader: LazyModuleLoader) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(LazyModuleLoader)
export class CatsService {
  constructor(lazyModuleLoader) {
    this.lazyModuleLoader = lazyModuleLoader;
  }
}</code></pre>
<blockquote>
<p><code>LazyModuleLoader</code> 클래스는 <code>@nestjs/core</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>또는, 애플리케이션 bootstrap 파일 (<code>main.ts</code>) 내에서 <code>LazyModuleLoader</code> 프로바이더에 대한 참조를 얻을 수 있습니다.</p>
<pre data-lang="typescript"><code>// "app" represents a Nest application instance
const lazyModuleLoader = app.get(LazyModuleLoader);</code></pre>
<p>이 곳에, 당신은 뒤에 오는 건축을 사용하여 어떤 단위든지 적재할 수 있습니다:</p>
<pre data-lang="typescript"><code>const { LazyModule } = await import('./lazy.module.js');
const moduleRef = await this.lazyModuleLoader.load(() =&gt; LazyModule);</code></pre>
<blockquote>
<p><strong>Hint</strong> Lazy 로드 모듈은 첫 번째 <code>LazyModuleLoader#load</code> 방법 invocation에 캐시됩니다. <code>LazyModule</code>를 로드하는 각 이후 시도는 매우 빠르고 캐시 된 인스턴스를 다시로드합니다.</p>
<pre data-lang="bash"><code>Load "LazyModule" attempt: 1
time: 2.379ms
Load "LazyModule" attempt: 2
time: 0.294ms
Load "LazyModule" attempt: 3
time: 0.303ms</code></pre>
<p>또한, 게으른 적재 모듈은 모듈과 동일한 모듈 그래프를 묶어 애플리케이션의 부트 스트랩에 적재하고, 다른 어떤 게으른 모듈이 앱에서 나중에 등록.</p>
</blockquote>
<p>여기에서 <code>lazy.module.ts</code>은 정규 Nest 모듈을 내보내기하는 TypeScript 파일입니다 (추가 변경이 필요하지 않음).</p>
<p><code>LazyModuleLoader#load</code> 메서드는 <a href="#/fundamentals/module-ref">모듈 참조</a> (<code>LazyModule</code>)를 반환합니다. 이는 프로바이더의 내부 목록을 탐색하고, 분석 토큰을 사용하여 모든 프로바이더에 대한 참조를 얻을 수 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>load()</code> 방법은 옵션 객체를 선택하여 두 번째 인수를 허용합니다. <code>logger</code> 속성을 <code>false</code>로 설정하여 로그 Nest를 억제하는 것은 모듈을 로딩하는 동안 생성됩니다.</p>
</blockquote>
<p>예를 들어, suppose는 다음 정의로 <code>LazyModule</code>을 가지고 있습니다.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [LazyService],
  exports: [LazyService],
})
export class LazyModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Lazy 로드 모듈은 모든 statically 등록된 모듈이 즉석이 된 후, 등록된 lazily이기 때문에 글로벌 모듈로 등록 할 수 없습니다. 마찬가지로, 등록된 글로벌 익스텐더 (가드, 인터셉터 등)는 제대로 작동하지 않습니다.</p>
</blockquote>
<p>이로, 우리는 <code>LazyService</code> 프로바이더에 참고를 얻어서 좋습니다:</p>
<pre data-lang="typescript"><code>const { LazyModule } = await import('./lazy.module.js');
const moduleRef = await this.lazyModuleLoader.load(() =&gt; LazyModule);

const { LazyService } = await import('./lazy.service.js');
const lazyService = moduleRef.get(LazyService);</code></pre>
<blockquote>
<p>경고 웹팩을 사용한다면 <code>tsconfig.json</code> 파일을 업데이트하십시오. <code>compilerOptions.module</code>를 <code>"esnext"</code>로 설정하고 <code>compilerOptions.moduleResolution</code> 속성을 <code>"node"</code>로 추가하십시오.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "module": "esnext",
    "moduleResolution": "node",
    ...
  }
}</code></pre>
<p>이 옵션 설정으로, 당신은 웹팩의 코드를 분할 기능을 사용할 수 있습니다. <a href="https://webpack.js.org/guides/code-splitting/">↗ code splitting</a></p>
</blockquote>
<h2 id="lazy-loading-controllers-gateways-and-resolvers">Lazy 로딩 컨트롤러, 게이트웨이 및 해결사</h2>
<p>컨트롤러 (또는 해결자, GraphQL 애플리케이션) Nest의 세트는 경로, 경로, 또는 주제 (또는 쿼리 및 mutations)를 나타냅니다, 당신은 <code>LazyModuleLoader</code> 클래스를 사용하여 게으른로드 할 수 없습니다.</p>
<blockquote>
<p>경고 관제사, 결실 및 가급적 적재한 단위 안쪽에 등록된 출입구는 예상대로 행동하지 않을 것입니다. 마찬가지로, 당신은 중간웨어를 등록 할 수 없습니다 (<code>NestModule</code> 인터페이스의 <code>configure()</code> 방법 구현에 따라 <code>MiddlewareConsumer</code>) 수요. <a href="#/graphql/resolvers">↗ resolvers</a> <a href="#/websockets/gateways">↗ gateways</a></p>
</blockquote>
<p>예를 들어, REST API (HTTP 애플리케이션)를 구축하고 후드 아래에 Fastify(<code>@nestjs/platform-fastify</code> 패키지 사용)를 구축합니다. Fastify는 애플리케이션이 준비하고 듣고 후 경로 등록을 하도록하지 않습니다. Nest가 모듈 컨트롤러에 등록 된 노선 매핑을 분석하면 게으른로드 경로가 액세스 할 수 없기 때문에 실행 시간에 등록 할 방법이 없기 때문에 액세스 할 수 없습니다.</p>
<p>마찬가지로 <code>@nestjs/microservices</code> 패키지 (Kafka, gRPC 및 RabbitMQ 포함)에 의해 제공 된 일부 운송 전략은 연결이 설치되기 전에 특정 주제 또는 채널에 가입해야 합니다. 애플리케이션을 시작하면 메시지에 듣는 것은 프레임워크가 새로운 주제에 가입 할 수 없습니다.</p>
<p>마지막으로, <code>@nestjs/graphql</code> 패키지, 코드와 함께 첫 번째 접근을 활성화, 메타 데이터에 기초하여 비행에 GraphQL 스키마를 생성. 이것은 모든 클래스가 적재되기 전에 필요한; 그렇지 않으면, 그것은 유효한 스키마를 만들 수 없습니다.</p>
<h2 id="common-use-cases">Common use-cases</h2>
<p>Lazy 로드 모듈은 worker, cron job, lambda 또는 다른 serverless 기능, 또는 webhook가 입력 인수 (도구 경로, 날짜, 쿼리 매개 변수 등)에 따라 다른 서비스 (다른 논리)를 트리거해야 합니다. Lazy 로딩 모듈은 monolithic 애플리케이션에 대한 더 적은 감을 만듭니다. 시작 시간은 크게 중요하지 않습니다.</p>
`,
  en: `<p>By default, modules are eagerly loaded: as soon as the application loads, so do all the modules, whether or not they are immediately needed. This is fine for most applications, but it can become a bottleneck for apps and workers running in a <strong>serverless environment</strong>, where startup latency ("cold start") is crucial.</p>
<p>Lazy loading can decrease bootstrap time by loading only the modules required by a specific serverless function invocation. You can also load other modules asynchronously once the serverless function is "warm", to further speed up bootstrap time for subsequent calls (deferred module registration).</p>
<blockquote>
<p><strong>Hint</strong> If you're familiar with the <strong><a href="https://angular.dev/">Angular</a></strong> framework, you might have seen the term "<a href="https://angular.dev/guide/ngmodules/lazy-loading#lazy-loading-basics">lazy-loading modules</a>" before. This technique is <strong>functionally different</strong> in Nest, so think of it as an entirely different feature that happens to share a similar name.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> <a href="#/fundamentals/lifecycle-events">Lifecycle hook methods</a> are not invoked in lazy loaded modules and services.</p>
</blockquote>
<h2 id="getting-started">Getting started</h2>
<p>To load modules on demand, Nest provides the <code>LazyModuleLoader</code> class, which you inject into a class like any other dependency:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(private lazyModuleLoader: LazyModuleLoader) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(LazyModuleLoader)
export class CatsService {
  constructor(lazyModuleLoader) {
    this.lazyModuleLoader = lazyModuleLoader;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>LazyModuleLoader</code> class is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<p>Alternatively, you can obtain a reference to the <code>LazyModuleLoader</code> provider from within your application bootstrap file (<code>main.ts</code>):</p>
<pre data-lang="typescript"><code>// "app" represents a Nest application instance
const lazyModuleLoader = app.get(LazyModuleLoader);</code></pre>
<p>With this in place, you can load any module using the following construction:</p>
<pre data-lang="typescript"><code>const { LazyModule } = await import('./lazy.module.js');
const moduleRef = await this.lazyModuleLoader.load(() =&gt; LazyModule);</code></pre>
<blockquote>
<p><strong>Hint</strong> Lazy loaded modules are <strong>cached</strong> on the first <code>LazyModuleLoader#load</code> method invocation. Each subsequent attempt to load <code>LazyModule</code> is therefore <strong>very fast</strong> and returns a cached instance instead of loading the module again.</p>
<pre data-lang="bash"><code>Load "LazyModule" attempt: 1
time: 2.379ms
Load "LazyModule" attempt: 2
time: 0.294ms
Load "LazyModule" attempt: 3
time: 0.303ms</code></pre>
<p>Also, lazy loaded modules share the same module graph as the modules eagerly loaded on application bootstrap, as well as any other lazy modules registered later in your app.</p>
</blockquote>
<p>Here, <code>lazy.module.ts</code> is a TypeScript file that exports a <strong>regular Nest module</strong> (no extra changes are required).</p>
<p>The <code>LazyModuleLoader#load</code> method returns the <a href="#/fundamentals/module-ref">module reference</a> (of <code>LazyModule</code>), which lets you navigate the internal list of providers and obtain a reference to any provider, using its injection token as a lookup key.</p>
<blockquote>
<p><strong>Hint</strong> The <code>load()</code> method accepts an optional second argument, an options object. Set its <code>logger</code> property to <code>false</code> to suppress the logs Nest generates while loading the module.</p>
</blockquote>
<p>For example, suppose we have a <code>LazyModule</code> with the following definition:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [LazyService],
  exports: [LazyService],
})
export class LazyModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Lazy loaded modules cannot be registered as <strong>global modules</strong>, because they are registered lazily, on demand, after all the statically registered modules have been instantiated. Likewise, registered <strong>global enhancers</strong> (guards, interceptors, etc.) <strong>will not work</strong> properly either.</p>
</blockquote>
<p>With this, we can obtain a reference to the <code>LazyService</code> provider:</p>
<pre data-lang="typescript"><code>const { LazyModule } = await import('./lazy.module.js');
const moduleRef = await this.lazyModuleLoader.load(() =&gt; LazyModule);

const { LazyService } = await import('./lazy.service.js');
const lazyService = moduleRef.get(LazyService);</code></pre>
<blockquote>
<p><strong>Warning</strong> If you use <strong>webpack</strong>, update your <code>tsconfig.json</code> file: set <code>compilerOptions.module</code> to <code>"esnext"</code> and add the <code>compilerOptions.moduleResolution</code> property with <code>"node"</code> as its value:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "module": "esnext",
    "moduleResolution": "node",
    ...
  }
}</code></pre>
<p>With these options set, you can use webpack's <a href="https://webpack.js.org/guides/code-splitting/">code splitting</a> feature.</p>
</blockquote>
<h2 id="lazy-loading-controllers-gateways-and-resolvers">Lazy loading controllers, gateways, and resolvers</h2>
<p>Because controllers (or resolvers, in GraphQL applications) in Nest represent sets of routes, paths, or topics (or queries and mutations), you <strong>cannot lazy load them</strong> using the <code>LazyModuleLoader</code> class.</p>
<blockquote>
<p><strong>Warning</strong> Controllers, <a href="#/graphql/resolvers">resolvers</a>, and <a href="#/websockets/gateways">gateways</a> registered inside lazy loaded modules will not behave as expected. Similarly, you cannot register middleware (by implementing the <code>NestModule</code> interface's <code>configure()</code> method with the <code>MiddlewareConsumer</code>) on demand.</p>
</blockquote>
<p>For example, suppose you're building a REST API (HTTP application) with Fastify under the hood (using the <code>@nestjs/platform-fastify</code> package). Fastify doesn't let you register routes after the application is ready and listening. So even if Nest analyzed the route mappings registered in the module's controllers, the lazy loaded routes would not be accessible, because there is no way to register them at runtime.</p>
<p>Likewise, some transport strategies provided by the <code>@nestjs/microservices</code> package (including Kafka, gRPC, and RabbitMQ) must subscribe to specific topics or channels before the connection is established. Once your application starts listening to messages, the framework can't subscribe to new topics.</p>
<p>Finally, the <code>@nestjs/graphql</code> package, with the code first approach enabled, generates the GraphQL schema on the fly based on metadata. This requires all classes to be loaded beforehand; otherwise, it can't create a valid schema.</p>
<h2 id="common-use-cases">Common use-cases</h2>
<p>Lazy loaded modules are most common when a worker, cron job, lambda or other serverless function, or webhook must trigger different services (different logic) based on its input arguments (route path, date, query parameters, etc.). Lazy loading modules makes less sense for monolithic applications, where startup time is largely irrelevant.</p>
`
})
