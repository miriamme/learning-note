registerDocument("/faq/request-lifecycle", {
  ko: `<p>Nest 애플리케이션 핸들 요청 및 요청 수명주기라고 하는 순서에 응답을 생산합니다. 중간체, 파이프, 가드, 플레이의 인터셉터로, 특히 글로벌 컨트롤러 레벨과 경로를 구성할 때, 코드가 요청 수명주기 동안 실행되는 특정 조각이 될 수 있습니다. 일반적으로 중간체를 통해 요청 흐름을 흐르고, 그 후, 내부체, 그 후 파이프, 그리고 마지막으로 반환 경로에 interceptors를 통해 다시 (응답이 생성됩니다).</p>
<h2 id="middleware">미들웨어</h2>
<p>Middleware는 특정 순서에 실행합니다. 첫째, Nest는 전역 경계 미들웨어 (<code>app.use()</code>)와 같은 미들웨어, 그리고 그 다음 경로에 의해 일치되는 모듈 경계 미들웨어를 실행합니다. Middleware는 Express에서 중간웨어처럼 경계가 되게 됩니다. 미들웨어는 다른 모듈에 바인딩되어, 글로벌 모듈에서 미들웨어(<code>@Global()</code>)가 먼저 실행되며, 그 중 하나는 루트 모듈에 바인딩되어 다른 모듈에서 미들러가 되며, import graph에 루트 모듈에서 해당 거리에 의해 명령했습니다. <a href="#/middleware">↗ module-bound middleware</a></p>
<h2 id="guards">가드</h2>
<p>Guard 실행은 글로벌 가드와 함께 시작, 컨트롤러 가드에 진행, 경로 가드와 끝. 중간으로, 가드가 명령에 실행되어 그들이 경계를 갖습니다. 예를 들면:</p>
<pre data-lang="typescript"><code>@UseGuards(Guard1, Guard2)
@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @UseGuards(Guard3)
  @Get()
  getCats(): Cats[] {
    return this.catsService.getCats();
  }
}</code></pre>
<p><code>Guard1</code>은 <code>Guard2</code> 이전에 실행되며 둘 모두 <code>Guard3</code> 이전에 실행됩니다.</p>
<blockquote>
<p><strong>Hint</strong> "Global", "controller", "route" 가드 (또는 기타 구성 요소)가 경계되는 곳을 나타냅니다. <code>app.useGlobalGuards()</code> (또는 유사한 방법)로 등록 된 구성 요소는 <code>APP_GUARD</code> 토큰 (또는 유사한 토큰)을 사용하여 모듈을 통해 제공되며 전 세계적으로 경계됩니다. 다른 방향으로 제어하는 경우, 컨트롤러에 연결되는 경우, 또는 데코레이터가 라우트 핸들러를 미리 지시하면 경로에 연결됩니다.</p>
</blockquote>
<h2 id="interceptors">인터셉터</h2>
<p>Interceptors는 주로 가드와 같은 패턴을 따라 다릅니다. 한 차이: 인터셉터가 <a href="https://github.com/ReactiveX/rxjs">RxJS Observables</a>를 반환하기 때문에, 관찰은 첫 번째로 해결됩니다. 마지막 아웃 방법. Inbound 요청은 표준 글로벌, 컨트롤러, 경로 주문, 하지만 응답 측 (즉, 라우트 핸들러가 반환 후)는 경로에서 컨트롤러로 글로벌에 해결됩니다. 또한, 관, 관제사에 의해 던지는 어떤 과실든지, 또는 서비스는 interceptor의 <code>catchError</code> 통신수에서 읽을 수 있습니다.</p>
<h2 id="pipes">파이프</h2>
<p>파이프는 표준 글로벌, 컨트롤러, 경로 순서, 파이프가 <code>@UsePipes()</code>에 처음 실행, 첫 번째 아웃을 따라. 그러나, 경로 매개 변수 수준에서, 여러 매개 변수가 파이프를 가지고 경우, 파이프 프로세스 마지막 매개 변수를 먼저 처리하고 첫 번째 매개 변수는 지속. 또한 노선 레벨 및 컨트롤러 레벨 파이프에 적용. 예를 들어, 다음 컨트롤러를 고려하십시오.</p>
<pre data-lang="typescript"><code>@UsePipes(GeneralValidationPipe)
@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @UsePipes(RouteSpecificPipe)
  @Patch(':id')
  updateCat(
    @Body() body: UpdateCatDTO,
    @Param() params: UpdateCatParams,
    @Query() query: UpdateCatQuery,
  ) {
    return this.catsService.updateCat(body, params, query);
  }
}</code></pre>
<p>여기서 <code>GeneralValidationPipe</code>은 <code>query</code>의 <code>params</code>를 실행하고 <code>body</code> 객체를 <code>RouteSpecificPipe</code>로 이동하기 전에 동일한 순서를 따르십시오. 어떤 매개 변수 별 파이프가 실행됩니다 (가인, 마지막 매개 변수에서 첫 번째) 컨트롤러 레벨과 경로 수준 파이프 후.</p>
<h2 id="filters">필터링</h2>
<p>필터는 세계를 먼저 해결하지 않는 유일한 구성 요소입니다. 대신 필터가 가능한 최저 수준에서 해결됩니다. Nest 체크 경로 바운드 필터는 첫 번째, 그 후 Controller-level 필터, 마지막으로 글로벌 필터입니다. 예외는 필터에서 필터로 전달할 수 없습니다. 경로 레벨 필터가 예외를 붙잡으면 컨트롤러 레벨 또는 글로벌 필터가 동일한 예외를 붙잡지 않을 수 있습니다. 비슷한 효과를 달성하기 위해 필터 사이에 상속을 사용합니다.</p>
<blockquote>
<p><strong>Hint</strong> Filters는 요청 처리 중에 손상되지 않은 예외가 발생할 때만 실행됩니다. 자신감 (예를 들어, <code>try/catch</code>)가 예외 필터를 트리거하지 않습니다. 의외로 불행한 예외가 발생 되므로, 수명주기의 나머지는 건너뛰고 요청은 필터로 곧바로 이동합니다. <a href="#/middleware#error-handling">미들웨어</a>로부터의 예외는 예외 레이어로 처리되지만, 중간웨어가 선택되기 전에 실행되기 때문에 글로벌 예외 필터가 적용됩니다.</p>
</blockquote>
<h2 id="summary">정리</h2>
<p>일반적으로, 요청 수명주기는 다음과 같습니다.</p>
<ol>
<li>수신 요청</li>
<li>미들웨어<ul>
<li>2.1을 설명합니다. Globally bound Middleware.</li>
<li>2.2를 설명합니다. 모듈 경계 미들웨어.</li>
</ul>
</li>
<li>가드<ul>
<li>3.1 Global guards</li>
<li>3.2 컨트롤러 가드</li>
<li>3.3 루트 가드</li>
</ul>
</li>
<li>Interceptors (pre-controller)<ul>
<li>4.1 글로벌 인터셉터</li>
<li>4.2 컨트롤러 인터셉터</li>
<li>4.3 루트 인터셉터</li>
</ul>
</li>
<li>파이프<ul>
<li>5.1 글로벌 파이프</li>
<li>5.2 관제사 관</li>
<li>5.3 루트 파이프</li>
<li>5.4 루트 매개 변수 파이프</li>
</ul>
</li>
<li>컨트롤러 (method handler)</li>
<li>서비스 (이 경우)</li>
<li>Interceptors (post-request)<ul>
<li>8.1 루트 인터셉터</li>
<li>8.2 컨트롤러 인터셉터</li>
<li>8.3 글로벌 상호 수용인</li>
</ul>
</li>
<li>예외 필터<ul>
<li>9.1 루트 필터</li>
<li>9.2 컨트롤러 필터</li>
<li>9.3 Global 필터</li>
</ul>
</li>
<li>Server 응답</li>
</ol>
`,
  en: `<p>Nest applications handle requests and produce responses in a sequence called the <strong>request lifecycle</strong>. With middleware, pipes, guards, and interceptors in play, it can be challenging to track down where a particular piece of code runs during the request lifecycle, especially when global, controller-level, and route-level components are combined. In general, a request flows through middleware, then guards, then interceptors, then pipes, and finally back through interceptors on the return path (as the response is generated).</p>
<h2 id="middleware">Middleware</h2>
<p>Middleware runs in a specific sequence. First, Nest runs globally bound middleware (such as middleware bound with <code>app.use()</code>), and then it runs <a href="#/middleware">module-bound middleware</a>, which is matched by path. Middleware runs sequentially in the order it is bound, just like middleware in Express. For middleware bound in different modules, middleware from global modules (decorated with <code>@Global()</code>) runs first, then middleware bound in the root module, followed by middleware from the other modules, ordered by their distance from the root module in the import graph.</p>
<h2 id="guards">Guards</h2>
<p>Guard execution starts with global guards, proceeds to controller guards, and ends with route guards. As with middleware, guards run in the order in which they are bound. For example:</p>
<pre data-lang="typescript"><code>@UseGuards(Guard1, Guard2)
@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @UseGuards(Guard3)
  @Get()
  getCats(): Cats[] {
    return this.catsService.getCats();
  }
}</code></pre>
<p><code>Guard1</code> will execute before <code>Guard2</code> and both will execute before <code>Guard3</code>.</p>
<blockquote>
<p><strong>Hint</strong> "Global", "controller", and "route" refer to where the guard (or other component) is bound. A component registered with <code>app.useGlobalGuards()</code> (or a similar method), or provided through a module with the <code>APP_GUARD</code> token (or a similar token), is globally bound. Otherwise, it is bound to a controller if the decorator precedes a controller class, or to a route if the decorator precedes a route handler.</p>
</blockquote>
<h2 id="interceptors">Interceptors</h2>
<p>Interceptors mostly follow the same pattern as guards, with one difference: because interceptors return <a href="https://github.com/ReactiveX/rxjs">RxJS Observables</a>, the observables are resolved in a first-in, last-out manner. Inbound requests go through the standard global, controller, route order, but the response side (i.e., after the route handler returns) is resolved from route to controller to global. Also, any errors thrown by pipes, controllers, or services can be read in an interceptor's <code>catchError</code> operator.</p>
<h2 id="pipes">Pipes</h2>
<p>Pipes follow the standard global, controller, route sequence, and pipes passed to <code>@UsePipes()</code> run first in, first out. However, at the route parameter level, when several parameters have pipes, the pipes process the last parameter first and the first parameter last. This also applies to route-level and controller-level pipes. For example, consider the following controller:</p>
<pre data-lang="typescript"><code>@UsePipes(GeneralValidationPipe)
@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @UsePipes(RouteSpecificPipe)
  @Patch(':id')
  updateCat(
    @Body() body: UpdateCatDTO,
    @Param() params: UpdateCatParams,
    @Query() query: UpdateCatQuery,
  ) {
    return this.catsService.updateCat(body, params, query);
  }
}</code></pre>
<p>Here, the <code>GeneralValidationPipe</code> runs for the <code>query</code>, then the <code>params</code>, and then the <code>body</code> objects before moving on to the <code>RouteSpecificPipe</code>, which follows the same order. Any parameter-specific pipes would run (again, from the last parameter to the first) after the controller-level and route-level pipes.</p>
<h2 id="filters">Filters</h2>
<p>Filters are the only component that don't resolve global first. Instead, filters resolve from the lowest level possible: Nest checks route-bound filters first, then controller-level filters, and finally global filters. Exceptions can't be passed from filter to filter; if a route-level filter catches the exception, a controller-level or global filter can't catch the same exception. To achieve a similar effect, use inheritance between the filters.</p>
<blockquote>
<p><strong>Hint</strong> Filters run only when an uncaught exception occurs during request processing. Exceptions you catch yourself (e.g., with <code>try/catch</code>) don't trigger exception filters. As soon as an uncaught exception is encountered, the rest of the lifecycle is skipped and the request goes straight to the filter. Exceptions thrown from <a href="#/middleware#error-handling">middleware</a> are handled by the exceptions layer as well, but only <strong>global</strong> exception filters apply, because middleware runs before a route handler is selected.</p>
</blockquote>
<h2 id="summary">Summary</h2>
<p>In general, the request lifecycle looks like this:</p>
<ol>
<li>Incoming request</li>
<li>Middleware<ul>
<li>2.1. Globally bound middleware</li>
<li>2.2. Module bound middleware</li>
</ul>
</li>
<li>Guards<ul>
<li>3.1 Global guards</li>
<li>3.2 Controller guards</li>
<li>3.3 Route guards</li>
</ul>
</li>
<li>Interceptors (pre-controller)<ul>
<li>4.1 Global interceptors</li>
<li>4.2 Controller interceptors</li>
<li>4.3 Route interceptors</li>
</ul>
</li>
<li>Pipes<ul>
<li>5.1 Global pipes</li>
<li>5.2 Controller pipes</li>
<li>5.3 Route pipes</li>
<li>5.4 Route parameter pipes</li>
</ul>
</li>
<li>Controller (method handler)</li>
<li>Service (if exists)</li>
<li>Interceptors (post-request)<ul>
<li>8.1 Route interceptors</li>
<li>8.2 Controller interceptors</li>
<li>8.3 Global interceptors</li>
</ul>
</li>
<li>Exception filters<ul>
<li>9.1 Route filters</li>
<li>9.2 Controller filters</li>
<li>9.3 Global filters</li>
</ul>
</li>
<li>Server response</li>
</ol>
`
})
