registerDocument("/recipes/router-module", {
  ko: `<blockquote>
<p><strong>Hint</strong> 이 장은 HTTP 기반 애플리케이션에만 관련이 있습니다.</p>
</blockquote>
<p>HTTP 애플리케이션 (예: REST API)에서 핸들러의 경로는 컨트롤러 (<code>@Controller()</code> 데코레이터) 및 방법의 데코레이터 (예: <code>@Get('users')</code>)에 지정된 경로에 대한 선언 (선택 사항) 접두사에 의해 결정됩니다. 컨트롤러 장의 <a href="#/controllers#routing">라우팅</a> 섹션에서 이것에 대해 더 알아볼 수 있습니다. 또한, 애플리케이션에 등록된 모든 경로에 대한 글로벌 접두사를 정의할 수 있으며, 버전이 활성화됩니다. <a href="#/faq/global-prefix">↗ global prefix</a> <a href="#/http/versioning">↗ versioning</a></p>
<p>어떤 경우에는 모듈 레벨에서 접두사를 정의하는 것이 유용합니다. 그런 모듈 안에 등록된 모든 컨트롤러에 적용됩니다. 예를 들어, "Dashboard"라는 애플리케이션의 특정 부분에 의해 사용되는 여러 엔드 포인트를 노출하는 REST 애플리케이션을 상상해보십시오. 각 관제사에 있는 <code>/dashboard</code> 접두사 반복의 대신에, 당신은 <code>RouterModule</code>를, 다음과 같이 사용할 수 있습니다:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    DashboardModule,
    RouterModule.register([
      {
        path: 'dashboard',
        module: DashboardModule,
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>RouterModule</code> 클래스는 <code>@nestjs/core</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>또한 계층 구조를 정의 할 수 있습니다. 각 모듈에는 <code>children</code> 모듈이 있습니다. 자녀 모듈은 부모의 접두사를 상속합니다. 다음 예에서 <code>AdminModule</code>는 <code>DashboardModule</code> 및 <code>MetricsModule</code>의 부모 모듈로 등록됩니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    AdminModule,
    DashboardModule,
    MetricsModule,
    RouterModule.register([
      {
        path: 'admin',
        module: AdminModule,
        children: [
          {
            path: 'dashboard',
            module: DashboardModule,
          },
          {
            path: 'metrics',
            module: MetricsModule,
          },
        ],
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 이 기능을 주의깊게 사용해서, 코드를 시간이 지남에 따라 유지하게 되게 해줄 수 있습니다.</p>
</blockquote>
<p>위의 예에서 <code>DashboardModule</code> 내부에 등록된 모든 컨트롤러는 모듈이 정상에서 바닥으로 반복적으로 경로를 정복하기 때문에 추가 <code>/admin/dashboard</code> 접두사를 가져옵니다. 부모는 자녀에게. <code>MetricsModule</code> 내부에 정의된 모든 컨트롤러는 추가 모듈 레벨 프리픽 <code>/admin/metrics</code>를 가져옵니다.</p>
`,
  en: `<blockquote>
<p><strong>Hint</strong> This chapter is only relevant to HTTP-based applications.</p>
</blockquote>
<p>In an HTTP application (e.g., a REST API), the route path for a handler is determined by concatenating the (optional) prefix declared for the controller (inside the <code>@Controller()</code> decorator) and any path specified in the method's decorator (e.g., <code>@Get('users')</code>). You can learn more about this in the <a href="#/controllers#routing">routing</a> section of the controllers chapter. Additionally, you can define a <a href="#/faq/global-prefix">global prefix</a> for all routes registered in your application, or enable <a href="#/http/versioning">versioning</a>.</p>
<p>In some cases, it's useful to define a prefix at the module level, which then applies to all controllers registered inside that module. For example, imagine a REST application that exposes several endpoints used by a specific part of your application called "Dashboard". Instead of repeating the <code>/dashboard</code> prefix in each controller, you can use the <code>RouterModule</code>, as follows:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    DashboardModule,
    RouterModule.register([
      {
        path: 'dashboard',
        module: DashboardModule,
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>RouterModule</code> class is exported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<p>You can also define hierarchical structures, in which each module has <code>children</code> modules. The child modules inherit their parent's prefix. In the following example, the <code>AdminModule</code> is registered as the parent module of <code>DashboardModule</code> and <code>MetricsModule</code>:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    AdminModule,
    DashboardModule,
    MetricsModule,
    RouterModule.register([
      {
        path: 'admin',
        module: AdminModule,
        children: [
          {
            path: 'dashboard',
            module: DashboardModule,
          },
          {
            path: 'metrics',
            module: MetricsModule,
          },
        ],
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Use this feature carefully, as overusing it can make code difficult to maintain over time.</p>
</blockquote>
<p>In the example above, every controller registered inside the <code>DashboardModule</code> gets an extra <code>/admin/dashboard</code> prefix, because the module concatenates paths recursively from top to bottom, parent to children. Likewise, every controller defined inside the <code>MetricsModule</code> gets the additional module-level prefix <code>/admin/metrics</code>.</p>
`
})
