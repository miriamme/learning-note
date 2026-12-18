registerDocument("/faq/common-errors", {
  ko: `<p>NestJS와 학습하고 일하는 동안, 이 페이지에 설명된 오류로 실행할 수 있습니다.</p>
<h2 id="cannot-resolve-dependency-error">"Cannot resolve Dependency" 오류</h2>
<blockquote>
<p><strong>Hint</strong> <a href="#/devtools/overview#debugging-cannot-resolve-dependency-errors">NestJS Devtools</a>는 "Cannot resolve Dependency" 오류를 해결할 수 있습니다.</p>
</blockquote>
<p>가장 자주 발생하는 오류 메시지는 Nest가 프로바이더의 의존도를 해결할 수 없다는 것을 말한다. 그것은 일반적으로 다음과 같습니다.</p>
<pre data-lang="bash"><code>Nest can't resolve dependencies of the &lt;provider&gt; (?). Please make sure that the argument &lt;unknown_token&gt; at index [&lt;index&gt;] is available in the &lt;module&gt; module.

Potential solutions:
- Is &lt;module&gt; a valid NestJS module?
- If &lt;unknown_token&gt; is a provider, is it part of the current &lt;module&gt;?
- If &lt;unknown_token&gt; is exported from a separate @Module, is that module imported within &lt;module&gt;?
  @Module({
    imports: [ /* the Module containing &lt;unknown_token&gt; */ ]
  })

For more common dependency resolution issues, see: https://docs.nestjs.com/faq/common-errors</code></pre>
<p>가장 일반적인 원인은 <code>&lt;unknown_token&gt;</code>이 <code>&lt;module&gt;</code>에서 사용할 수 없다는 것입니다. 모듈의 <code>providers</code> 배열에 나열되지 않으며 <code>imports</code> 배열의 모듈 중 하나에 의해 내보내기됩니다. 프로바이더가 등록되고 표준 NestJS 프로바이더 관행을 따르는지 확인합니다. <a href="#/fundamentals/custom-providers#di-fundamentals">↗ standard NestJS provider practices</a></p>
<p>또 다른 일반적인 실수는 모듈 <code>imports</code> 배열에 프로바이더를 넣어. 클래스가 <code>@Injectable()</code>로 장식되면 Nest가 시작에서 이것을 감지하고 클래스가 "<code>imports</code>" 배열에 나타나지 못하는 오류를 던집니다. <code>providers</code> 배열 대신 이동하십시오.</p>
<p>이 오류로 실행하면 오류 메시지에 이름을 붙이고 <code>providers</code>을 검토합니다. <code>providers</code> 배열의 각 프로바이더를 위해, 단위가 그것의 의존성의 전부에 접근이 있다는 것을 확인하십시오. 프로바이더는 종종 기능 모듈 및 루트 모듈에 복제되어 Nest가 프로바이더를 두 번 즉석하려고합니다. 대부분의 경우, 중복 제거하고 <code>&lt;provider&gt;</code>를 루트 모듈의 <code>imports</code> 배열에 포함 모듈을 추가해야 합니다.</p>
<p>또한 프로바이더를 자체로 주입하지 않았다는 것을 확인합니다 : 자체 주입은 NestJS에서 허용되지 않습니다. 이 일이 발생하면 <code>&lt;unknown_token&gt;</code>은 <code>&lt;provider&gt;</code>과 동일합니다.</p>
<p>보고서 인덱스의 의존도가 실행시 <code>undefined</code> 또는 <code>Object</code>로 해결되면 오류 메시지는 토큰 이름을 omits, 현재 모듈을 참조하고 잠재적 인 솔루션의 다른 세트를 나열합니다.</p>
<pre data-lang="bash"><code>Nest can't resolve dependencies of the &lt;provider&gt; (?). Please make sure that the argument at index [&lt;index&gt;] is available in the current module.

Potential solutions:
- The dependency at index [&lt;index&gt;] appears to be undefined at runtime
- This commonly occurs when using 'import type' instead of 'import' for injectable classes
...</code></pre>
<p>이것은 보통 다음과 같은 원인 중 하나가 있습니다.</p>
<ol>
<li><strong>원형 파일 가져 오기.</strong> 아래 설명된 원형 의존도와 달리, 프로바이더는 구성자에서 서로 의존하지 않습니다; 두 파일이 서로 가져오기을 종료합니다. 예를 들어, 모듈 파일은 토큰을 선언하고 프로바이더를 가져오기하고, 프로바이더는 모듈 파일에서 토큰을 상수하는 가져오기을 가져오기합니다. 배럴 파일을 사용한다면 배럴 가져오기이 같은 원형 가져오기을 만들지 않도록하십시오. <a href="#/faq/common-errors#circular-dependency-error">↗ circular dependency</a></li>
<li><strong>유형 또는 인터페이스에 의해 주입.</strong> 유형과 인터페이스는 런타임에 존재하지 않습니다. 그래서 Nest는 주입 토큰으로 사용할 수 없습니다. 클래스 참조를 대신하거나 <code>@Inject()</code> 데코레이터 (<a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a> 참조)와 사용자 정의 토큰을 사용합니다.</li>
<li><strong>Type-only imports.</strong> class-based Provider를 위해 <a href="https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html#type-only-imports-and-export">import type ...</a> 문법과 같은 유형의 콘크리트 클래스를 가져옵니다.</li>
</ol>
<p>monorepo 설정에서, 당신은 <code>&lt;unknown_token&gt;</code>로 코어 <code>ModuleRef</code> 프로바이더에 대한 동일한 오류를 볼 수 있습니다:</p>
<pre data-lang="bash"><code>Nest can't resolve dependencies of the &lt;provider&gt; (?).
Please make sure that the argument ModuleRef at index [&lt;index&gt;] is available in the &lt;module&gt; module.
...</code></pre>
<p>이 프로젝트가 <code>@nestjs/core</code> 패키지의 두 사본을로드 할 때 일반적으로 발생합니다.</p>
<pre data-lang="text"><code>.
├── package.json
├── apps
│   └── api
│       └── node_modules
│           └── @nestjs/bull
│               └── node_modules
│                   └── @nestjs/core
└── node_modules
    ├── (other packages)
    └── @nestjs/core</code></pre>
<p>Solutions:</p>
<ul>
<li>원사 작업대를 위해, <code>@nestjs/core</code> 포장을 게양하는 노호스트 기능을 사용합니다. <a href="https://classic.yarnpkg.com/blog/2018/02/15/nohoist">↗ nohoist feature</a></li>
<li><strong>pnpm</strong> workspaces의 경우, <code>@nestjs/core</code>을 다른 모듈의 동료 의존성으로 선언하고, 모듈을 가져 오는 애플리케이션의 package.json에 <code>"dependenciesMeta": {"other-module-name": {"injected": true &amp;#125;&amp;#125;</code>를 설정합니다. DependenciesMeta.injected를 pnpm 문서에 참조하세요. <a href="https://pnpm.io/package_json#dependenciesmetainjected">↗ dependenciesMeta.injected</a></li>
</ul>
<h2 id="circular-dependency-error">"Circular Dependency" 오류</h2>
<p>엄밀하게, 당신은 당신의 신청에 있는 원형 의존도를 피하기 어려운 것을 찾아낼 것입니다, 당신은 Nest를 해결하는 것을 도울 필요가 있을 것입니다. 원형 의존성에 의한 오류는 다음과 같습니다. <a href="#/fundamentals/circular-dependency">↗ circular dependencies</a></p>
<pre data-lang="bash"><code>Nest cannot create the &lt;module&gt; instance.
The module at index [&lt;index&gt;] of the &lt;module&gt; "imports" array is undefined.

Potential causes:
- A circular dependency between modules. Use forwardRef() to avoid it. Read more: https://docs.nestjs.com/fundamentals/circular-dependency
- The module at index [&lt;index&gt;] is of type "undefined". Check your import statements and the type of the module.

Scope [&lt;module_import_chain&gt;]
# example chain AppModule -&gt; FooModule</code></pre>
<p>원형 의존도는 서로에 따라 프로바이더에서 발생 할 수 있습니다, 또는 TypeScript 파일에서 각각에 따라 달라집니다 (예를 들어, 모듈 파일 내보내기 서비스 파일 가져 오기). 후자는, 별도의 파일로 상수합니다. 전 경우에, 원형 의존도 가이드를 따르고 모듈과 프로바이더 모두 <code>forwardRef()</code>로 감싸는 것을 확인합니다. <a href="#/fundamentals/circular-dependency">↗ circular dependency</a></p>
<h2 id="debugging-dependency-errors">Debugging Dependency 오류</h2>
<p>여러분의 종속을 수동으로 검증할 수 있는 경우, 스트라이크가 애플리케이션의 의존성을 해결하면서 추가 로깅을 얻으려면 <code>NEST_DEBUG</code> 환경 변수를 설정할 수 있습니다.</p>
<figure><img alt="Common errors" loading="lazy" src="assets/injector_logs.png"/></figure>
<p>위의 이미지에서 노란색의 문자열은 주입되는 의존성의 호스트 클래스이며, 파란색의 문자열은 주입된 의존성의 이름 (또는 주입 토큰)이며, 보라색의 문자열은 의존성에 대한 검색을 Nest 단위입니다. 이 출력으로, 당신은 보통 의존도를 추적하고 왜 주입이 실패한지 알아낼 수 있습니다.</p>
<h2 id="file-change-detected-loops-endlessly">"File change detected" 루프가 끝없이</h2>
<p>TypeScript 4.9 이상에 Windows 사용자는 이 문제를 해결할 수 있습니다. 시계 모드에서 애플리케이션을 실행할 때 (예를 들어, <code>npm run start:dev</code>), 다음 로그 메시지의 끝없는 루프를 참조하십시오 :</p>
<pre data-lang="bash"><code>XX:XX:XX AM - File change detected. Starting incremental compilation...
XX:XX:XX AM - Found 0 errors. Watching for file changes.</code></pre>
<p>Nest CLI를 사용하여 시계 모드에서 애플리케이션을 시작할 때, 시계 모드에서 TypeScript 컴파일러를 실행합니다 (<code>tsc --watch</code>). TypeScript 4.9는 이 문제의 가능성이 원인 인 파일 변경을 감지하기위한 새로운 전략을 도입했습니다. 수정하려면 <code>tsconfig.json</code> 파일에 다음 설정을 추가하십시오. <code>"compilerOptions"</code> 옵션 후: <a href="https://devblogs.microsoft.com/typescript/announcing-typescript-4-9/#file-watching-now-uses-file-system-events">↗ new strategy</a></p>
<pre data-lang="json"><code>  "watchOptions": {
    "watchFile": "fixedPollingInterval"
  }</code></pre>
<p>이 파일은 파일 시스템 이벤트를 사용 대신 파일 변경에 대한 FileScript를 (4.9 이후 기본)라고 말하며 일부 기계에 문제가 발생할 수 있습니다. 더 많은 것을 배우려면 TypeScript 문서의 <code>watchFile</code> 옵션을 참조하십시오. <a href="https://www.typescriptlang.org/tsconfig#watch-watchFile">↗ watchFile option</a></p>
`,
  en: `<p>While learning and working with NestJS, you may run into the errors described on this page.</p>
<h2 id="cannot-resolve-dependency-error">"Cannot resolve dependency" error</h2>
<blockquote>
<p><strong>Hint</strong> <a href="#/devtools/overview#debugging-cannot-resolve-dependency-errors">NestJS Devtools</a> can help you resolve the "Cannot resolve dependency" error.</p>
</blockquote>
<p>The most common error message says that Nest can't resolve the dependencies of a provider. It usually looks like this:</p>
<pre data-lang="bash"><code>Nest can't resolve dependencies of the &lt;provider&gt; (?). Please make sure that the argument &lt;unknown_token&gt; at index [&lt;index&gt;] is available in the &lt;module&gt; module.

Potential solutions:
- Is &lt;module&gt; a valid NestJS module?
- If &lt;unknown_token&gt; is a provider, is it part of the current &lt;module&gt;?
- If &lt;unknown_token&gt; is exported from a separate @Module, is that module imported within &lt;module&gt;?
  @Module({
    imports: [ /* the Module containing &lt;unknown_token&gt; */ ]
  })

For more common dependency resolution issues, see: https://docs.nestjs.com/faq/common-errors</code></pre>
<p>The most common cause is that <code>&lt;unknown_token&gt;</code> is not available in <code>&lt;module&gt;</code>: it is neither listed in the module's <code>providers</code> array nor exported by one of the modules in its <code>imports</code> array. Make sure the provider is registered and follows <a href="#/fundamentals/custom-providers#di-fundamentals">standard NestJS provider practices</a>.</p>
<p>Another common mistake is putting a provider in a module's <code>imports</code> array. If the class is decorated with <code>@Injectable()</code>, Nest detects this at startup and throws an error stating that the class cannot appear in the "imports" array; move it to the <code>providers</code> array instead.</p>
<p>When you run into this error, open the module named in the error message and review its <code>providers</code>. For each provider in the <code>providers</code> array, make sure the module has access to all of its dependencies. Providers are often duplicated in a feature module and the root module, which makes Nest try to instantiate the provider twice. In most cases, you should remove the duplicate and add the module that contains the <code>&lt;provider&gt;</code> to the root module's <code>imports</code> array instead.</p>
<p>Also make sure you didn't inject a provider into itself: self-injection is not allowed in NestJS. When this happens, <code>&lt;unknown_token&gt;</code> is usually equal to <code>&lt;provider&gt;</code>.</p>
<p>If the dependency at the reported index resolves to <code>undefined</code> or <code>Object</code> at runtime, the error message omits the token name, refers to the <strong>current</strong> module, and lists a different set of potential solutions:</p>
<pre data-lang="bash"><code>Nest can't resolve dependencies of the &lt;provider&gt; (?). Please make sure that the argument at index [&lt;index&gt;] is available in the current module.

Potential solutions:
- The dependency at index [&lt;index&gt;] appears to be undefined at runtime
- This commonly occurs when using 'import type' instead of 'import' for injectable classes
...</code></pre>
<p>This usually has one of the following causes:</p>
<ol>
<li><strong>A circular file import.</strong> Unlike the <a href="#/faq/common-errors#circular-dependency-error">circular dependency</a> described below, the providers don't depend on each other in their constructors; two files end up importing each other. For example, a module file declares a token and imports a provider, and the provider imports that token constant from the module file. If you use barrel files, make sure your barrel imports don't create such circular imports.</li>
<li><strong>Injecting by a type or an interface.</strong> Types and interfaces don't exist at runtime, so Nest can't use them as injection tokens. Inject the class reference instead, or use a custom token with the <code>@Inject()</code> decorator (see <a href="#/fundamentals/custom-providers">custom providers</a>).</li>
<li><strong>Type-only imports.</strong> For class-based providers, import the concrete class instead of only its type with the <a href="https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html#type-only-imports-and-export"><code>import type ...</code></a> syntax.</li>
</ol>
<p>In a <strong>monorepo setup</strong>, you may see the same error for the core <code>ModuleRef</code> provider as the <code>&lt;unknown_token&gt;</code>:</p>
<pre data-lang="bash"><code>Nest can't resolve dependencies of the &lt;provider&gt; (?).
Please make sure that the argument ModuleRef at index [&lt;index&gt;] is available in the &lt;module&gt; module.
...</code></pre>
<p>This usually happens when your project loads two copies of the <code>@nestjs/core</code> package, like this:</p>
<pre data-lang="text"><code>.
├── package.json
├── apps
│   └── api
│       └── node_modules
│           └── @nestjs/bull
│               └── node_modules
│                   └── @nestjs/core
└── node_modules
    ├── (other packages)
    └── @nestjs/core</code></pre>
<p>Solutions:</p>
<ul>
<li>For <strong>Yarn</strong> workspaces, use the <a href="https://classic.yarnpkg.com/blog/2018/02/15/nohoist">nohoist feature</a> to prevent hoisting the <code>@nestjs/core</code> package.</li>
<li>For <strong>pnpm</strong> workspaces, declare <code>@nestjs/core</code> as a peer dependency in your other module, and set <code>"dependenciesMeta": {"other-module-name": {"injected": true &amp;#125;&amp;#125;</code> in the package.json of the app that imports the module. See <a href="https://pnpm.io/package_json#dependenciesmetainjected">dependenciesMeta.injected</a> in the pnpm documentation.</li>
</ul>
<h2 id="circular-dependency-error">"Circular dependency" error</h2>
<p>Occasionally, you'll find it difficult to avoid <a href="#/fundamentals/circular-dependency">circular dependencies</a> in your application, and you'll need to help Nest resolve them. Errors caused by circular dependencies look like this:</p>
<pre data-lang="bash"><code>Nest cannot create the &lt;module&gt; instance.
The module at index [&lt;index&gt;] of the &lt;module&gt; "imports" array is undefined.

Potential causes:
- A circular dependency between modules. Use forwardRef() to avoid it. Read more: https://docs.nestjs.com/fundamentals/circular-dependency
- The module at index [&lt;index&gt;] is of type "undefined". Check your import statements and the type of the module.

Scope [&lt;module_import_chain&gt;]
# example chain AppModule -&gt; FooModule</code></pre>
<p>Circular dependencies can arise from providers that depend on each other, or from TypeScript files that depend on each other for constants (e.g., a module file exports a constant that a service file imports). In the latter case, move the constants to a separate file. In the former case, follow the <a href="#/fundamentals/circular-dependency">circular dependency</a> guide and make sure that both the modules <strong>and</strong> the providers are wrapped with <code>forwardRef()</code>.</p>
<h2 id="debugging-dependency-errors">Debugging dependency errors</h2>
<p>Besides verifying your dependencies manually, you can set the <code>NEST_DEBUG</code> environment variable to any non-empty string to get extra logging while Nest resolves the application's dependencies.</p>
<figure><img alt="Common errors" loading="lazy" src="assets/injector_logs.png"/></figure>
<p>In the image above, the string in yellow is the host class of the dependency being injected, the string in blue is the name (or injection token) of the injected dependency, and the string in purple is the module in which Nest searches for the dependency. With this output, you can usually trace the dependency resolution and find out why injection fails.</p>
<h2 id="file-change-detected-loops-endlessly">"File change detected" loops endlessly</h2>
<p>Windows users on TypeScript 4.9 or later may encounter this problem. When you run your application in watch mode (e.g., <code>npm run start:dev</code>), you see an endless loop of the following log messages:</p>
<pre data-lang="bash"><code>XX:XX:XX AM - File change detected. Starting incremental compilation...
XX:XX:XX AM - Found 0 errors. Watching for file changes.</code></pre>
<p>When you start your application in watch mode with the Nest CLI, it runs the TypeScript compiler in watch mode (the equivalent of <code>tsc --watch</code>). TypeScript 4.9 introduced a <a href="https://devblogs.microsoft.com/typescript/announcing-typescript-4-9/#file-watching-now-uses-file-system-events">new strategy</a> for detecting file changes, which is the likely cause of this problem.
To fix it, add the following setting to your <code>tsconfig.json</code> file, after the <code>"compilerOptions"</code> option:</p>
<pre data-lang="json"><code>  "watchOptions": {
    "watchFile": "fixedPollingInterval"
  }</code></pre>
<p>This tells TypeScript to poll for file changes instead of using file system events (the default since 4.9), which can cause issues on some machines.
To learn more, see the <a href="https://www.typescriptlang.org/tsconfig#watch-watchFile"><code>watchFile</code> option</a> in the TypeScript documentation.</p>
`
})
