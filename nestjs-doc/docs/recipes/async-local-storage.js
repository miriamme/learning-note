registerDocument("/recipes/async-local-storage", {
  ko: `<p><code>AsyncLocalStorage</code>은 <a href="https://nodejs.org/api/async_context.html#class-asynclocalstorage">Node.js API</a>(<code>async_hooks</code> API에 기반)이며, 해당 애플리케이션을 통해 로컬 상태를 전파하는 대신 기능을 매개 변수로 전달하지 않고도 사용할 수 있는 방법입니다. 다른 언어로 스레드로컬 스토리지와 유사합니다.</p>
<p>Async Local Storage의 주요 아이디어는 <code>AsyncLocalStorage#run</code> 통화로 함수 호출을 감싸는 것입니다. 감싸인 통화 내의 모든 코드는 동일한 <code>store</code>에 액세스하여 각 통화 체인에 고유합니다.</p>
<p>NestJS의 컨텍스트에서, 이 요청의 라이프사이클 내에서 장소를 찾을 경우 요청의 코드를 감싸고, 해당 요청에만 표시된 상태에 접근 및 수정할 수 있습니다. 이 REQUEST-scoped 프로바이더에 대안으로 봉사할 수 있습니다, 그들의 제한의 일부를 피.</p>
<p>또는, 당신은 시스템의 일부 (예를 들어, 거래 객체)를 제외하고, 서비스 전반에 걸쳐 그것을 통과하지 않고 ALS를 propagate context를 사용할 수 있습니다, 이는 고립과 캡슐화 증가 할 수 있습니다.</p>
<p>애플리케이션이 <a href="#/observability/overview">NestJS Observe</a>와 함께 계측되면 이미 요청된 저장소를 가지고 있고 하나를 구축할 필요가 없습니다. 아래 <a href="#/recipes/async-local-storage#nestjs-observe">NestJS Observe</a> 섹션을 참조하십시오.</p>
<h2 id="custom-implementation">사용자 정의 구현</h2>
<p>NestJS 코어 프레임워크는 <code>AsyncLocalStorage</code>의 내장 요약을 제공하지 않습니다. 그래서 간단한 HTTP 케이스를 구현하는 방법을 통해 걸어가 전체 개념의 더 나은 이해를 얻을 수 있습니다.</p>
<blockquote>
<p>준비된 솔루션을 위한 <strong>Hint</strong>는 <a href="#/recipes/async-local-storage#nestjs-observe">@nestjs/observe</a> 및 <a href="#/recipes/async-local-storage#nestjs-cls">nestjs-cls</a> 섹션을 아래 참조하세요.</p>
</blockquote>
<ol>
<li>첫째, 공유 소스 파일에서 <code>AsyncLocalStorage</code>의 새로운 인스턴스를 만듭니다. NestJS를 사용했기 때문에 사용자 정의 프로바이더와 모듈로 전환하십시오.</li>
</ol>
<pre data-lang='ts title="als.module"'><code>@Module({
  providers: [
    {
      provide: AsyncLocalStorage,
      useValue: new AsyncLocalStorage(),
    },
  ],
  exports: [AsyncLocalStorage],
})
export class AlsModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>AsyncLocalStorage</code>는 <code>node:async_hooks</code>에서 가져오기됩니다.</p>
</blockquote>
<ol start="2">
<li>HTTP와 관련이 있으므로 <code>next</code> 기능을 <code>AsyncLocalStorage#run</code>로 감싸는 미들웨어를 사용하세요. 미들웨어는 요청이 표시된 첫 번째 일이기 때문에, 이것은 모든 증강 인자와 시스템의 나머지에서 사용할 수 있는 <code>store</code>를 만듭니다.</li>
</ol>
<pre data-lang='ts title="app.module"'><code>@Module({
  imports: [AlsModule],
  providers: [CatsService],
  controllers: [CatsController],
})
export class AppModule implements NestModule {
  constructor(
    // inject the AsyncLocalStorage in the module constructor,
    private readonly als: AsyncLocalStorage
  ) {}

  configure(consumer: MiddlewareConsumer) {
    // bind the middleware,
    consumer
      .apply((req, res, next) =&gt; {
        // populate the store with some default values
        // based on the request,
        const store = {
          userId: req.headers['x-user-id'],
        };
        // and pass the "next" function as callback
        // to the "als.run" method together with the store.
        this.als.run(store, () =&gt; next());
      })
      .forRoutes('*path');
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>@Module({
  imports: [AlsModule],
  providers: [CatsService],
  controllers: [CatsController],
})
@Dependencies(AsyncLocalStorage)
export class AppModule {
  constructor(als) {
    // inject the AsyncLocalStorage in the module constructor,
    this.als = als;
  }

  configure(consumer) {
    // bind the middleware,
    consumer
      .apply((req, res, next) =&gt; {
        // populate the store with some default values
        // based on the request,
        const store = {
          userId: req.headers['x-user-id'],
        };
        // and pass the "next" function as callback
        // to the "als.run" method together with the store.
        this.als.run(store, () =&gt; next());
      })
      .forRoutes('*path');
  }
}</code></pre>
<ol start="3">
<li>이제 요청의 수명주기 내에서 로컬 저장소 인스턴스에 액세스 할 수 있습니다.</li>
</ol>
<pre data-lang='ts title="cats.service"'><code>@Injectable()
export class CatsService {
  constructor(
    // We can inject the provided ALS instance.
    private readonly als: AsyncLocalStorage,
    private readonly catsRepository: CatsRepository,
  ) {}

  getCatForUser() {
    // The "getStore" method will always return the
    // store instance associated with the given request.
    const userId = this.als.getStore()["userId"] as number;
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(AsyncLocalStorage, CatsRepository)
export class CatsService {
  constructor(als, catsRepository) {
    // We can inject the provided ALS instance.
    this.als = als;
    this.catsRepository = catsRepository;
  }

  getCatForUser() {
    // The "getStore" method will always return the
    // store instance associated with the given request.
    const userId = this.als.getStore()["userId"];
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<ol start="4">
<li>전체 <code>REQUEST</code> 객체를 주입하지 않고 요청 관련 상태를 공유하는 방법이 있습니다.</li>
</ol>
<blockquote>
<p>이 기술은 많은 사용 사례에 유용하지만, 그것은 확실히 코드 흐름을 방해 (불명한 상황에 따라), 그래서 책임감있게 사용, 특히 상황에 대 한 생성을 방지 "God 객체". <a href="https://en.wikipedia.org/wiki/God_object">↗ God objects</a></p>
</blockquote>
<h2 id="nestjs-observe">NestJS Observe</h2>
<p><a href="#/observability/overview">NestJS Observe</a>를 실행하면 <code>@nestjs/observe</code> SDK는 이미 <code>AsyncLocalStorage</code> 저장소를 모든 요청, 작업 및 메시지가 저장됩니다. 이 상점은 통화 스택을 통해 추적 상황에 따라 이동합니다. <code>TracerService</code>는 그것을 노출, 그래서 요청-경찰 상태는 당신이 설정 한 것보다 읽기하고 쓰기 무언가이다: 거기는 모듈을 작성, 마운트에 중간웨어, 그리고 아무것도 수송 당 재선에.</p>
<blockquote>
<p><strong>Hint</strong> 이것은 <a href="#/observability/manual-instrumentation">수동 계측</a>에 문서화 된 동일한 <code>TracerService</code>입니다. 이 섹션은 로컬 스토리지 측면에만 해당합니다. 스팬, 핸들 오류 및 사용자 정의 미터가 있습니다.</p>
</blockquote>
<h2 id="setup">설정</h2>
<p><a href="#/observability/sdk">Observability → SDK</a>에 설명된 표준 SDK 통합을 넘어 설치가 필요 없습니다: 패키지를 설치, <code>ObserveModule.forRoot()</code> 가져 오기, <code>ObserveInstrument</code>를 <code>NestFactory.create()</code>로 전달합니다.</p>
<pre data-lang="bash"><code>$ npm i @nestjs/observe</code></pre>
<p><code>ObserveModule</code> 내보내기 <code>TracerService</code>, 그래서 당신은 당신의 신청에서 어디에서든지 주입할 수 있습니다:</p>
<pre data-lang='ts title="cats.service"'><code>import { Injectable } from '@nestjs/common';
import { TracerService } from '@nestjs/observe';

@Injectable()
export class CatsService {
  constructor(private readonly tracerService: TracerService) {}
}</code></pre>
<h2 id="reading-and-writing-the-store">독서와 쓰기 저장소</h2>
<p><code>setAttribute(key, value)</code>은 현재 컨텍스트 저장소에 쓰이며 <code>getAttribute(key)</code>는 모든 기능 서명을 통해 스레드 없이 동일한 요청 (다른 서비스, 감시, 상호ceptor)에 대한 다운스트림에서 값이 다시 읽습니다.</p>
<pre data-lang='ts title="cats.controller"'><code>@Get()
findAll(@Req() req: Request) {
  this.tracerService.setAttribute('userId', req.headers['x-user-id']);
  return this.catsService.getCatForUser();
}</code></pre>
<pre data-lang='ts title="cats.service"'><code>@Injectable()
export class CatsService {
  constructor(
    private readonly tracerService: TracerService,
    private readonly catsRepository: CatsRepository,
  ) {}

  getCatForUser() {
    const userId = this.tracerService.getAttribute('userId');
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<p><code>getAttribute()</code>는 결코 설정되지 않은 키에 <code>undefined</code>를 반환합니다. 두 방법 모두는 추적 된 컨텍스트를 호출 할 때 던진다, 거기에서 읽거나 쓰기에 저장하지 않기 때문에. 어떤 요청이 존재하기 전에 합법적으로 읽을 수 있다면, 해당 통화를 우회전하십시오.</p>
<h2 id="typing-the-store">상점을 태핑합니다.</h2>
<p><code>TracerService</code>의 첫 번째 유형 인수로 저장의 모양을 통과하여 키와 값 유형 검사를 가지고, 배열 된 경로 포함:</p>
<pre data-lang="ts"><code>interface RequestStore {
  userId: number;
  flags: { betaCheckout: boolean };
}

@Injectable()
export class CatsService {
  constructor(private readonly tracerService: TracerService&lt;RequestStore&gt;) {}

  enableBeta() {
    this.tracerService.setAttribute('flags.betaCheckout', true);
  }
}</code></pre>
<h2 id="beyond-http">HTTP를 넘어</h2>
<p>저장이 중간에 의해 아닌 기기에 의해 생성되기 때문에, SDK가 작동을 추적하는 곳을 존재합니다: HTTP 및 GraphQL 요청, gRPC 및 <code>@nestjs/microservices</code> 메시지, 그리고 BullMQ 소비자와 같은 배경 작업과 cron 실행. 위의 패턴은 모두 동일합니다. 이것은 HTTP를 다루고 있는, 중간에 근거한 구현에서 실제적인 차이입니다.</p>
<p>상점은 현재 추적 ID를 보유하므로 로그 및 다운스트림 서비스에 대한 상관 관계 키로 두 배가됩니다. <code>currentTraceId()</code>가 반환합니다. <code>getAttribute()</code>와 달리 <code>null</code>를 버려서 추적된 컨텍스트를 반환합니다.</p>
<pre data-lang="ts"><code>const traceId = this.tracerService.currentTraceId();</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ObserveModule</code>은 <code>AsyncLocalStorage</code> 인스턴스를 내보내기합니다. <code>setAttribute()</code> 및 <code>getAttribute()</code>는 상점에 액세스 할 수 있는 지원 된 방법입니다. 예를 들어 직접 삽입하면 노출되지 않습니다.</p>
</blockquote>
<h2 id="nestjs-cls">NestJS CLS</h2>
<p>Nestjs-cls 패키지는 일반 <code>AsyncLocalStorage</code> (<code>CLS</code>는 continuation-local storage의 약어입니다)에 대한 여러 개발자의 경험 향상을 제공합니다. <code>ClsModule</code>로 구현을 추상화하여 다른 운송용 <code>store</code>를 초기화하는 다양한 방법을 제공합니다. (HTTP는 아닙니다), 강력한 타이핑 지원. <a href="https://github.com/Papooch/nestjs-cls">↗ nestjs-cls</a></p>
<p>그런 다음 주입 가능한 <code>ClsService</code>로 저장소에 액세스 할 수 있습니다. 또는 프록시 프로바이더를 사용하여 전적으로 비즈니스 논리에서 요약하십시오. <a href="https://www.npmjs.com/package/nestjs-cls#proxy-providers">↗ Proxy Providers</a></p>
<blockquote>
<p><strong>Note</strong> <code>nestjs-cls</code>은 제 3 자 패키지이며 NestJS 핵심 팀에 의해 관리되지 않습니다. <code>nestjs-cls</code> 저장소에 라이브러리가있는 모든 문제를 신고하십시오. <a href="https://github.com/Papooch/nestjs-cls/issues">↗ nestjs-cls repository</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p><code>@nestjs</code> 패키지에 피어 의존성 외에도 Node.js API만 사용합니다. 다른 패키지와 같이 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i nestjs-cls</code></pre>
<h2 id="usage">사용법</h2>
<p><code>nestjs-cls</code>을 사용함에 따라 위의 사용자 정의 구현과 비슷한 기능을 구현할 수 있습니다. <a href="#/recipes/async-local-storage#custom-implementation">↗ custom implementation</a></p>
<ol>
<li>루트 모듈에서 <code>ClsModule</code>을 가져 오기.</li>
</ol>
<pre data-lang='ts title="app.module"'><code>@Module({
  imports: [
    // Register the ClsModule,
    ClsModule.forRoot({
      middleware: {
        // automatically mount the
        // ClsMiddleware for all routes
        mount: true,
        // and use the setup method to
        // provide default store values.
        setup: (cls, req) =&gt; {
          cls.set('userId', req.headers['x-user-id']);
        },
      },
    }),
  ],
  providers: [CatsService],
  controllers: [CatsController],
})
export class AppModule {}</code></pre>
<ol start="2">
<li>그런 다음 <code>ClsService</code>을 사용하여 저장소 값에 액세스하십시오.</li>
</ol>
<pre data-lang='ts title="cats.service"'><code>@Injectable()
export class CatsService {
  constructor(
    // We can inject the provided ClsService instance,
    private readonly cls: ClsService,
    private readonly catsRepository: CatsRepository,
  ) {}

  getCatForUser() {
    // and use the "get" method to retrieve any stored value.
    const userId = this.cls.get('userId');
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ClsService, CatsRepository)
export class CatsService {
  constructor(cls, catsRepository) {
    // We can inject the provided ClsService instance,
    this.cls = cls;
    this.catsRepository = catsRepository;
  }

  getCatForUser() {
    // and use the "get" method to retrieve any stored value.
    const userId = this.cls.get('userId');
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<ol start="3">
<li><code>ClsService</code> (과 문자열 키에 대한 자동 - suggestions)에 의해 관리되는 저장소 값의 강한 타이핑을 얻으려면, 그것을 주입 할 때 옵션 유형 매개 변수 <code>ClsService&lt;MyClsStore&gt;</code>를 사용합니다.</li>
</ol>
<pre data-lang="ts"><code>export interface MyClsStore extends ClsStore {
  userId: number;
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 또한 패키지를 자동으로 생성 할 수 있습니다 요청 ID 및 <code>cls.getId()</code>로 나중에 액세스, 또는 <code>cls.get(CLS_REQ)</code>를 사용하여 전체 요청 객체를 얻을.</p>
</blockquote>
<h2 id="testing">테스트</h2>
<p><code>ClsService</code>은 다른 주입 가능한 프로바이더이기 때문에, 당신은 단위 시험에서 완전히 쳐질 수 있습니다.</p>
<p>그러나 특정 통합 테스트에서 실제 <code>ClsService</code> 구현을 사용하는 것이 여전히 원할 수 있습니다. 그 경우 <code>ClsService#run</code> 또는 <code>ClsService#runWith</code>로 전화하는 코드의 컨텍스트 인식 조각을 포장합니다.</p>
<pre data-lang="ts"><code>describe('CatsService', () =&gt; {
  let service: CatsService
  let cls: ClsService
  const mockCatsRepository = createMock&lt;CatsRepository&gt;()

  beforeEach(async () =&gt; {
    const module = await Test.createTestingModule({
      // Set up most of the testing module as we normally would.
      providers: [
        CatsService,
        {
          provide: CatsRepository,
          useValue: mockCatsRepository,
        }
      ],
      imports: [
        // Import the static version of ClsModule which only provides
        // the ClsService, but does not set up the store in any way.
        ClsModule
      ],
    }).compile()

    service = module.get(CatsService)

    // Also retrieve the ClsService for later use.
    cls = module.get(ClsService)
  })

  describe('getCatForUser', () =&gt; {
    it('retrieves cat based on user id', async () =&gt; {
      const expectedUserId = 42
      mockCatsRepository.getForUser.mockImplementationOnce(
        (id) =&gt; ({ userId: id })
      )

      // Wrap the test call in the \`runWith\` method
      // in which we can pass hand-crafted store values.
      const cat = await cls.runWith(
        { userId: expectedUserId },
        () =&gt; service.getCatForUser()
      )

      expect(cat.userId).toEqual(expectedUserId)
    })
  })
})</code></pre>
<h2 id="more-information">더 많은 정보</h2>
<p>전체 API 문서와 더 많은 코드 예제를 위한 Nestjs-cls GitHub 페이지를 방문하십시오. <a href="https://github.com/Papooch/nestjs-cls">↗ nestjs-cls GitHub page</a></p>
`,
  en: `<p><code>AsyncLocalStorage</code> is a <a href="https://nodejs.org/api/async_context.html#class-asynclocalstorage">Node.js API</a> (based on the <code>async_hooks</code> API) that provides an alternative way of propagating local state through the application without explicitly passing it as a function parameter. It's similar to thread-local storage in other languages.</p>
<p>The main idea of Async Local Storage is that you can <em>wrap</em> a function call with the <code>AsyncLocalStorage#run</code> call. All code invoked within the wrapped call gets access to the same <code>store</code>, which is unique to each call chain.</p>
<p>In the context of NestJS, this means that if you find a place within the request's lifecycle to wrap the rest of the request's code, you can access and modify state visible only to that request. This can serve as an alternative to REQUEST-scoped providers, avoiding some of their limitations.</p>
<p>Alternatively, you can use ALS to propagate context for only a part of the system (e.g., the <em>transaction</em> object) without passing it around explicitly across services, which can increase isolation and encapsulation.</p>
<p>If your application is instrumented with <a href="#/observability/overview">NestJS Observe</a>, you already have a request-scoped store and don't need to build one. See the <a href="#/recipes/async-local-storage#nestjs-observe">NestJS Observe</a> section below.</p>
<h2 id="custom-implementation">Custom implementation</h2>
<p>The NestJS core framework doesn't provide a built-in abstraction for <code>AsyncLocalStorage</code>, so let's walk through how to implement it yourself for the simplest HTTP case, to get a better understanding of the whole concept:</p>
<blockquote>
<p><strong>Hint</strong> For ready-made solutions, see the <a href="#/recipes/async-local-storage#nestjs-observe"><code>@nestjs/observe</code></a> and <a href="#/recipes/async-local-storage#nestjs-cls"><code>nestjs-cls</code></a> sections below.</p>
</blockquote>
<ol>
<li>First, create a new instance of <code>AsyncLocalStorage</code> in a shared source file. Since we're using NestJS, let's also turn it into a module with a custom provider.</li>
</ol>
<pre data-lang='ts title="als.module"'><code>@Module({
  providers: [
    {
      provide: AsyncLocalStorage,
      useValue: new AsyncLocalStorage(),
    },
  ],
  exports: [AsyncLocalStorage],
})
export class AlsModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>AsyncLocalStorage</code> is imported from <code>node:async_hooks</code>.</p>
</blockquote>
<ol start="2">
<li>We're only concerned with HTTP, so let's use a middleware to wrap the <code>next</code> function with <code>AsyncLocalStorage#run</code>. Since middleware is the first thing a request hits, this makes the <code>store</code> available in all enhancers and the rest of the system.</li>
</ol>
<pre data-lang='ts title="app.module"'><code>@Module({
  imports: [AlsModule],
  providers: [CatsService],
  controllers: [CatsController],
})
export class AppModule implements NestModule {
  constructor(
    // inject the AsyncLocalStorage in the module constructor,
    private readonly als: AsyncLocalStorage
  ) {}

  configure(consumer: MiddlewareConsumer) {
    // bind the middleware,
    consumer
      .apply((req, res, next) =&gt; {
        // populate the store with some default values
        // based on the request,
        const store = {
          userId: req.headers['x-user-id'],
        };
        // and pass the "next" function as callback
        // to the "als.run" method together with the store.
        this.als.run(store, () =&gt; next());
      })
      .forRoutes('*path');
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>@Module({
  imports: [AlsModule],
  providers: [CatsService],
  controllers: [CatsController],
})
@Dependencies(AsyncLocalStorage)
export class AppModule {
  constructor(als) {
    // inject the AsyncLocalStorage in the module constructor,
    this.als = als;
  }

  configure(consumer) {
    // bind the middleware,
    consumer
      .apply((req, res, next) =&gt; {
        // populate the store with some default values
        // based on the request,
        const store = {
          userId: req.headers['x-user-id'],
        };
        // and pass the "next" function as callback
        // to the "als.run" method together with the store.
        this.als.run(store, () =&gt; next());
      })
      .forRoutes('*path');
  }
}</code></pre>
<ol start="3">
<li>Now you can access the local store instance anywhere within the lifecycle of a request.</li>
</ol>
<pre data-lang='ts title="cats.service"'><code>@Injectable()
export class CatsService {
  constructor(
    // We can inject the provided ALS instance.
    private readonly als: AsyncLocalStorage,
    private readonly catsRepository: CatsRepository,
  ) {}

  getCatForUser() {
    // The "getStore" method will always return the
    // store instance associated with the given request.
    const userId = this.als.getStore()["userId"] as number;
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(AsyncLocalStorage, CatsRepository)
export class CatsService {
  constructor(als, catsRepository) {
    // We can inject the provided ALS instance.
    this.als = als;
    this.catsRepository = catsRepository;
  }

  getCatForUser() {
    // The "getStore" method will always return the
    // store instance associated with the given request.
    const userId = this.als.getStore()["userId"];
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<ol start="4">
<li>You now have a way to share request-related state without injecting the whole <code>REQUEST</code> object.</li>
</ol>
<blockquote>
<p><strong>Warning</strong> While this technique is useful for many use cases, it inherently obscures the code flow (by creating implicit context), so use it responsibly, and especially avoid creating contextual "<a href="https://en.wikipedia.org/wiki/God_object">God objects</a>".</p>
</blockquote>
<h2 id="nestjs-observe">NestJS Observe</h2>
<p>If you run <a href="#/observability/overview">NestJS Observe</a>, the <code>@nestjs/observe</code> SDK already maintains an <code>AsyncLocalStorage</code> store for every request, job, and message it instruments. This store carries the trace context through your call stack. <code>TracerService</code> exposes it, so request-scoped state is something you read and write rather than something you set up: there's no module to write, no middleware to mount, and nothing to re-wire per transport.</p>
<blockquote>
<p><strong>Hint</strong> This is the same <code>TracerService</code> documented in <a href="#/observability/manual-instrumentation">Manual instrumentation</a>. This section covers only its async local storage side; spans, handled errors, and custom metrics are described there.</p>
</blockquote>
<h2 id="setup">Setup</h2>
<p>No setup is needed beyond the standard SDK integration described in <a href="#/observability/sdk">Observability → SDK</a>: install the package, import <code>ObserveModule.forRoot()</code>, and pass <code>ObserveInstrument</code> to <code>NestFactory.create()</code>.</p>
<pre data-lang="bash"><code>$ npm i @nestjs/observe</code></pre>
<p><code>ObserveModule</code> exports <code>TracerService</code>, so you can inject it anywhere in your application:</p>
<pre data-lang='ts title="cats.service"'><code>import { Injectable } from '@nestjs/common';
import { TracerService } from '@nestjs/observe';

@Injectable()
export class CatsService {
  constructor(private readonly tracerService: TracerService) {}
}</code></pre>
<h2 id="reading-and-writing-the-store">Reading and writing the store</h2>
<p><code>setAttribute(key, value)</code> writes to the current context store, and <code>getAttribute(key)</code> reads the value back from anywhere downstream on the same request (a different service, a guard, or an interceptor) without threading it through every function signature:</p>
<pre data-lang='ts title="cats.controller"'><code>@Get()
findAll(@Req() req: Request) {
  this.tracerService.setAttribute('userId', req.headers['x-user-id']);
  return this.catsService.getCatForUser();
}</code></pre>
<pre data-lang='ts title="cats.service"'><code>@Injectable()
export class CatsService {
  constructor(
    private readonly tracerService: TracerService,
    private readonly catsRepository: CatsRepository,
  ) {}

  getCatForUser() {
    const userId = this.tracerService.getAttribute('userId');
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<p><code>getAttribute()</code> returns <code>undefined</code> for a key that was never set. Both methods throw when called outside a traced context, since there's no store to read from or write to. If a value may legitimately be read before any request exists, guard the call accordingly.</p>
<h2 id="typing-the-store">Typing the store</h2>
<p>Pass the shape of your store as the first type argument of <code>TracerService</code> to have keys and values type-checked, including nested paths:</p>
<pre data-lang="ts"><code>interface RequestStore {
  userId: number;
  flags: { betaCheckout: boolean };
}

@Injectable()
export class CatsService {
  constructor(private readonly tracerService: TracerService&lt;RequestStore&gt;) {}

  enableBeta() {
    this.tracerService.setAttribute('flags.betaCheckout', true);
  }
}</code></pre>
<h2 id="beyond-http">Beyond HTTP</h2>
<p>Because the store is created by the instrumentation rather than by a middleware, it exists wherever the SDK traces an operation: HTTP and GraphQL requests, gRPC and <code>@nestjs/microservices</code> messages, and background work such as BullMQ consumers and cron runs. The pattern above is identical in all of them. This is the practical difference from a hand-rolled, middleware-based implementation, which only covers HTTP.</p>
<p>The store also holds the current trace ID, so it doubles as the correlation key for logs and downstream services. <code>currentTraceId()</code> returns it. Unlike <code>getAttribute()</code>, it returns <code>null</code> outside a traced context instead of throwing:</p>
<pre data-lang="ts"><code>const traceId = this.tracerService.currentTraceId();</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ObserveModule</code> also exports the underlying <code>AsyncLocalStorage</code> instance. <code>setAttribute()</code> and <code>getAttribute()</code> are the supported way to access the store; inject the instance directly only if you need something they don't expose.</p>
</blockquote>
<h2 id="nestjs-cls">NestJS CLS</h2>
<p>The <a href="https://github.com/Papooch/nestjs-cls">nestjs-cls</a> package provides several developer experience improvements over plain <code>AsyncLocalStorage</code> (<code>CLS</code> is an abbreviation of <em>continuation-local storage</em>). It abstracts the implementation into a <code>ClsModule</code> that offers various ways of initializing the <code>store</code> for different transports (not only HTTP), as well as strong typing support.</p>
<p>You can then access the store with an injectable <code>ClsService</code>, or abstract it away from the business logic entirely by using <a href="https://www.npmjs.com/package/nestjs-cls#proxy-providers">Proxy Providers</a>.</p>
<blockquote>
<p><strong>Note</strong> <code>nestjs-cls</code> is a third-party package and is not managed by the NestJS core team. Please report any issues with the library in the <a href="https://github.com/Papooch/nestjs-cls/issues">nestjs-cls repository</a>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>Apart from peer dependencies on the <code>@nestjs</code> packages, it uses only built-in Node.js APIs. Install it like any other package:</p>
<pre data-lang="bash"><code>$ npm i nestjs-cls</code></pre>
<h2 id="usage">Usage</h2>
<p>You can implement functionality similar to the <a href="#/recipes/async-local-storage#custom-implementation">custom implementation</a> above using <code>nestjs-cls</code>, as follows:</p>
<ol>
<li>Import the <code>ClsModule</code> in the root module.</li>
</ol>
<pre data-lang='ts title="app.module"'><code>@Module({
  imports: [
    // Register the ClsModule,
    ClsModule.forRoot({
      middleware: {
        // automatically mount the
        // ClsMiddleware for all routes
        mount: true,
        // and use the setup method to
        // provide default store values.
        setup: (cls, req) =&gt; {
          cls.set('userId', req.headers['x-user-id']);
        },
      },
    }),
  ],
  providers: [CatsService],
  controllers: [CatsController],
})
export class AppModule {}</code></pre>
<ol start="2">
<li>Then use the <code>ClsService</code> to access the store values.</li>
</ol>
<pre data-lang='ts title="cats.service"'><code>@Injectable()
export class CatsService {
  constructor(
    // We can inject the provided ClsService instance,
    private readonly cls: ClsService,
    private readonly catsRepository: CatsRepository,
  ) {}

  getCatForUser() {
    // and use the "get" method to retrieve any stored value.
    const userId = this.cls.get('userId');
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(ClsService, CatsRepository)
export class CatsService {
  constructor(cls, catsRepository) {
    // We can inject the provided ClsService instance,
    this.cls = cls;
    this.catsRepository = catsRepository;
  }

  getCatForUser() {
    // and use the "get" method to retrieve any stored value.
    const userId = this.cls.get('userId');
    return this.catsRepository.getForUser(userId);
  }
}</code></pre>
<ol start="3">
<li>To get strong typing of the store values managed by the <code>ClsService</code> (and auto-suggestions for the string keys), use the optional type parameter <code>ClsService&lt;MyClsStore&gt;</code> when injecting it.</li>
</ol>
<pre data-lang="ts"><code>export interface MyClsStore extends ClsStore {
  userId: number;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> You can also let the package automatically generate a request ID and access it later with <code>cls.getId()</code>, or get the whole request object using <code>cls.get(CLS_REQ)</code>.</p>
</blockquote>
<h2 id="testing">Testing</h2>
<p>Since the <code>ClsService</code> is just another injectable provider, you can mock it out entirely in unit tests.</p>
<p>However, in certain integration tests, you might still want to use the real <code>ClsService</code> implementation. In that case, wrap the context-aware piece of code with a call to <code>ClsService#run</code> or <code>ClsService#runWith</code>:</p>
<pre data-lang="ts"><code>describe('CatsService', () =&gt; {
  let service: CatsService
  let cls: ClsService
  const mockCatsRepository = createMock&lt;CatsRepository&gt;()

  beforeEach(async () =&gt; {
    const module = await Test.createTestingModule({
      // Set up most of the testing module as we normally would.
      providers: [
        CatsService,
        {
          provide: CatsRepository,
          useValue: mockCatsRepository,
        }
      ],
      imports: [
        // Import the static version of ClsModule which only provides
        // the ClsService, but does not set up the store in any way.
        ClsModule
      ],
    }).compile()

    service = module.get(CatsService)

    // Also retrieve the ClsService for later use.
    cls = module.get(ClsService)
  })

  describe('getCatForUser', () =&gt; {
    it('retrieves cat based on user id', async () =&gt; {
      const expectedUserId = 42
      mockCatsRepository.getForUser.mockImplementationOnce(
        (id) =&gt; ({ userId: id })
      )

      // Wrap the test call in the \`runWith\` method
      // in which we can pass hand-crafted store values.
      const cat = await cls.runWith(
        { userId: expectedUserId },
        () =&gt; service.getCatForUser()
      )

      expect(cat.userId).toEqual(expectedUserId)
    })
  })
})</code></pre>
<h2 id="more-information">More information</h2>
<p>Visit the <a href="https://github.com/Papooch/nestjs-cls">nestjs-cls GitHub page</a> for the full API documentation and more code examples.</p>
`
})
