registerDocument("/docs/architecture/nextjs-compiler", {
  ko: `<p><a href="https://swc.rs/">SWC</a>를 사용하여 Rust에 작성된 Next.js Compiler는 Next.js가 생산에 대한 JavaScript 코드를 변환하고 축소할 수 있도록 합니다. 이는 개별 파일과 Terser를 축소하는 출력 번들을 위한 Babel을 대체합니다.</p>
<p>Next.js 컴파일러를 사용하여 컴파일은 17x가 Babel보다 빠르며, Next.js 버전 12부터 기본적으로 활성화됩니다. 기존의 Babel 구성이 있거나 지원되지 않은 기능을 사용한다면, 애플리케이션은 Next.js Compiler를 선택하고 Babel을 사용하여 계속됩니다. <a href="#/docs/architecture/nextjs-compiler#unsupported-features">↗ unsupported features</a></p>
<h2 id="why-swc">왜 SWC?</h2>
<p><a href="https://swc.rs/">SWC</a>는 차세대 빠른 개발자 도구를위한 확장 가능한 Rust 기반 플랫폼입니다.</p>
<p>SWC는 컴파일, 분화, 번들링, 그리고 더 많은 것에 사용될 수 있으며, 확장하도록 설계되었습니다. 코드 변환을 수행 할 수 있는 것은 무엇인가 (더 내장 또는 사용자 정의). 그 변화가 Next.js와 같은 더 높은 수준의 도구를 통해 발생합니다.</p>
<p>우리는 몇 가지 이유로 SWC에 구축하기로 선택했습니다.</p>
<ul>
<li>Extensibility: SWC는 도서관 또는 근간 디자인 제약을 갖지 않고 Next.js 내부의 크레이트로 사용될 수 있습니다.</li>
<li>성능: 우리는 ~3x 빠른 빠른 빠른 새로 고침을 달성 할 수 있었고, ~5x는 다음에서 더 빠른 빌드를 만들 수 있었다. SWC로 전환하여, 더 많은 공간을 최적화하는 데 여전히 진행 중.</li>
<li>WebAssembly: WASM의 Rust의 지원은 모든 플랫폼과 Next.js 개발을 어디에서나 지원할 수 있는 필가져오기니다.</li>
<li>커뮤니티: Rust 커뮤니티와 생태계는 놀랍고 여전히 성장합니다.</li>
</ul>
<h2 id="supported-features">지원되는 특징</h2>
<h3 id="styled-components">스타일링 된 부품</h3>
<p><code>babel-plugin-styled-components</code>을 Next.js Compiler에 포트하기 위해 노력하고 있습니다.</p>
<p>먼저, 다음의 최신 버전으로 업데이트하십시오.js: <code>npm install next@latest</code>. 그런 다음 <code>next.config.js</code> 파일을 업데이트하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    styledComponents: true,
  },
}</code></pre>
<p>고급 사용 사례를 위해서는 styled-components 컴파일을 위한 개별 속성을 구성할 수 있습니다.</p>
<blockquote>
<p>참고: <code>ssr</code> 및 <code>displayName</code> 변환은 Next.js에서 <code>styled-components</code>를 사용하는 주요 요구 사항입니다.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    // see https://styled-components.com/docs/tooling#babel-plugin for more info on the options.
    styledComponents: {
      // Enabled by default in development, disabled in production to reduce file size,
      // setting this will override the default for all environments.
      displayName?: boolean,
      // Enabled by default.
      ssr?: boolean,
      // Enabled by default.
      fileName?: boolean,
      // Empty by default.
      topLevelImportPaths?: string[],
      // Defaults to ["index"].
      meaninglessFileNames?: string[],
      // Enabled by default.
      minify?: boolean,
      // Enabled by default.
      transpileTemplateLiterals?: boolean,
      // Empty by default.
      namespace?: string,
      // Disabled by default.
      pure?: boolean,
      // Enabled by default.
      cssProp?: boolean,
    },
  },
}</code></pre>
<h3 id="jest">Jest</h3>
<p>Next.js Compiler는 테스트를 전달하고 다음을 포함한 Jest를 구성하는 단순화합니다.</p>
<ul>
<li><code>.css</code>, <code>.module.css</code> (과 <code>.scss</code> 변형)의 자동 조이, 이미지 가져 오기</li>
<li>자동적으로 SWC를 사용하여 <code>transform</code>을 설정</li>
<li><code>.env</code> (모든 변형)를 <code>process.env</code>로 로딩</li>
<li>Ignores <code>node_modules</code> 테스트 해결 및 변환</li>
<li>테스트 재해에서 <code>.next</code>을 무시</li>
<li>실험 SWC 변환을 가능하게 하는 flags <code>next.config.js</code> 로드</li>
</ul>
<p>먼저, 다음의 최신 버전으로 업데이트하십시오.js: <code>npm install next@latest</code>. 그런 다음 <code>jest.config.js</code> 파일을 업데이트하십시오.</p>
<pre data-lang='js title="jest.config.js"'><code>const nextJest = require('next/jest')

// Providing the path to your Next.js app which will enable loading next.config.js and .env files
const createJestConfig = nextJest({ dir: './' })

// Any custom config you want to pass to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.js'],
}

// createJestConfig is exported in this way to ensure that next/jest can load the Next.js configuration, which is async
module.exports = createJestConfig(customJestConfig)</code></pre>
<h3 id="relay">(주)에이치</h3>
<p>릴레이 지원을 가능하게 하기 위하여: <a href="https://relay.dev/">↗ Relay</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    relay: {
      // This should match relay.config.js
      src: './',
      artifactDirectory: './__generated__',
      language: 'typescript',
      eagerEsModules: false,
    },
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js에서 <code>pages</code> 디렉터리의 모든 JavaScript 파일이 경로로 간주됩니다. <code>relay-compiler</code>의 경우 <code>artifactDirectory</code> 구성 설정을 <code>pages</code> 외부에 지정해야 하며 <code>relay-compiler</code>는 <code>__generated__</code> 디렉터리의 소스 파일 옆에 파일을 생성하고, 이 파일은 루트로 간주되며, 생산 빌드를 중단합니다.</p>
</blockquote>
<h3 id="remove-react-properties">React 속성 제거</h3>
<p>JSX 속성을 제거 할 수 있습니다. 이것은 종종 테스트에 사용됩니다. <code>babel-plugin-react-remove-properties</code>과 유사합니다.</p>
<p>기본 regex <code>^data-test</code>과 일치하는 속성을 제거하려면:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    reactRemoveProperties: true,
  },
}</code></pre>
<p>사용자 정의 속성을 제거하려면:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    // The regexes defined here are processed in Rust so the syntax is different from
    // JavaScript \`RegExp\`s. See https://docs.rs/regex.
    reactRemoveProperties: { properties: ['^data-custom$'] },
  },
}</code></pre>
<h3 id="remove-console">콘솔을 제거</h3>
<p>이 변환은 모든 <code>console.*</code> 통화를 응용 코드 (<code>node_modules</code>)로 제거 할 수 있습니다. <code>babel-plugin-transform-remove-console</code>와 유사합니다.</p>
<p>모든 <code>console.*</code> 통화 제거:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    removeConsole: true,
  },
}</code></pre>
<p><code>console.error</code>를 제외하고 <code>console.*</code> 출력을 제거하십시오:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    removeConsole: {
      exclude: ['error'],
    },
  },
}</code></pre>
<h3 id="legacy-decorators">레거시 장식가</h3>
<p>Next.js는 <code>jsconfig.json</code> 또는 <code>tsconfig.json</code>에서 <code>experimentalDecorators</code>을 자동으로 감지합니다. 레거시 장식자는 <code>mobx</code>와 같은 라이브러리의 이전 버전과 일반적으로 사용됩니다.</p>
<p>이 플래그는 기존 애플리케이션과 호환이 가능합니다. 새로운 애플리케이션에서 레거시 장식기를 사용하는 것이 좋습니다.</p>
<p>먼저, 다음의 최신 버전으로 업데이트하십시오.js: <code>npm install next@latest</code>. 그런 다음 <code>jsconfig.json</code> 또는 <code>tsconfig.json</code> 파일을 업데이트하십시오.</p>
<pre data-lang="js"><code>{
  "compilerOptions": {
    "experimentalDecorators": true
  }
}</code></pre>
<h3 id="importsource">importSource</h3>
<p>Next.js는 <code>jsconfig.json</code> 또는 <code>tsconfig.json</code>에서 <code>jsxImportSource</code>을 자동으로 감지하고 그 적용을 합니다. 이것은 일반적으로 테마 UI와 같은 라이브러리와 함께 사용됩니다. <a href="https://theme-ui.com">↗ Theme UI</a></p>
<p>먼저, 다음의 최신 버전으로 업데이트하십시오.js: <code>npm install next@latest</code>. 그런 다음 <code>jsconfig.json</code> 또는 <code>tsconfig.json</code> 파일을 업데이트하십시오.</p>
<pre data-lang="js"><code>{
  "compilerOptions": {
    "jsxImportSource": "theme-ui"
  }
}</code></pre>
<h3 id="emotion">Emotion</h3>
<p><code>@emotion/babel-plugin</code>을 Next.js Compiler에 포트하기 위해 노력하고 있습니다.</p>
<p>먼저, 다음의 최신 버전으로 업데이트하십시오.js: <code>npm install next@latest</code>. 그런 다음 <code>next.config.js</code> 파일을 업데이트하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>
module.exports = {
  compiler: {
    emotion: boolean | {
      // default is true. It will be disabled when build type is production.
      sourceMap?: boolean,
      // default is 'dev-only'.
      autoLabel?: 'never' | 'dev-only' | 'always',
      // default is '[local]'.
      // Allowed values: \`[local]\` \`[filename]\` and \`[dirname]\`
      // This option only works when autoLabel is set to 'dev-only' or 'always'.
      // It allows you to define the format of the resulting label.
      // The format is defined via string where variable parts are enclosed in square brackets [].
      // For example labelFormat: "my-classname--[local]", where [local] will be replaced with the name of the variable the result is assigned to.
      labelFormat?: string,
      // default is undefined.
      // This option allows you to tell the compiler what imports it should
      // look at to determine what it should transform so if you re-export
      // Emotion's exports, you can still use transforms.
      importMap?: {
        [packageName: string]: {
          [exportName: string]: {
            canonicalImport?: [string, string],
            styledBaseImport?: [string, string],
          }
        }
      },
    },
  },
}</code></pre>
<h3 id="minification">Minification</h3>
<p>Next.js' swc 컴파일러는 v13 이후 기본으로 축소를 위해 사용됩니다. 이것은 Terser보다 7x 빠릅니다.</p>
<blockquote>
<p>알아 두기</p>
<p>v15로 시작해서, 분화는 <code>next.config.js</code>를 사용하여 주문을 받아서 만들어질 수 없습니다. <code>swcMinify</code> 깃발을 위한 지원은 제거되었습니다.</p>
</blockquote>
<h3 id="module-transpilation">Module Transpilation</h3>
<p>Next.js는 로컬 패키지(모노레포지 같은) 또는 외부 의존성(<code>node_modules</code>)에서 자동으로 트랜스퍼일 및 번들 의존성을 할 수 있습니다. 이 패키지는 <code>next-transpile-modules</code>를 대체합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  transpilePackages: ['@acme/ui', 'lodash-es'],
}</code></pre>
<h3 id="modularize-imports">모듈화 가져오기</h3>
<p>이 옵션은 Next.js 13.5에서 <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports">optimizePackageImports</a>에 의해 초소화되었습니다. 우리는 가져오기 경로의 수동 구성이 필요하지 않는 새로운 옵션을 사용하여 업그레이드를 권장합니다.</p>
<h3 id="define-replacing-variables-during-build">정의 (구조 중 변수를 재 작성)</h3>
<p><code>define</code> 옵션은 빌드 타임에서 코드의 변수를 대신 할 수 있습니다. 이 옵션은 키가 해당 값으로 대체되어야하는 변수 인 키가 키가 있는 객체를 가지고 있습니다.</p>
<p><code>compiler.define</code> 필드를 <code>next.config.js</code>로 사용하여 모든 환경(서버, 가장자리, 클라이언트)의 변수를 정의합니다. 또는 <code>compiler.defineServer</code>을 사용하여 서버 측(서버 및 가장자리) 코드만 변수를 정의합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    define: {
      MY_VARIABLE: 'my-string',
      'process.env.MY_ENV_VAR': 'my-env-var',
    },
    defineServer: {
      MY_SERVER_VARIABLE: 'my-server-var',
    },
  },
}</code></pre>
<h3 id="build-lifecycle-hooks">Lifecycle Hooks를 빌드하십시오.</h3>
<p>Next.js Compiler는 빌드 프로세스 중에 특정 지점에서 사용자 정의 코드를 실행할 수 있도록 Lifecycle Hooks을 지원합니다. 현재 다음 Hook은 지원됩니다.</p>
<h4 id="runafterproductioncompile">runAfterProductionCompile</h4>
<p>생산 완료 완료 후 실행되는 후 후크 기능이지만, 유형 검사 및 정적 페이지 생성과 같은 포스트 컴파일 작업을 실행하기 전에. 이 후크는 프로젝트 디렉터리를 포함한 메타데이터에 액세스하고 출력 디렉터리를 구축하고 소스맵과 같은 빌드 출력을 수집하는 타사 도구에 유용합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    runAfterProductionCompile: async ({ distDir, projectDir }) =&gt; {
      // Your custom code here
    },
  },
}</code></pre>
<p>Hook은 다음과 같은 속성을 가진 객체를받습니다.</p>
<ul>
<li><code>distDir</code>: 빌드 출력 디렉터리 (기본값에서 <code>.next</code>)</li>
<li><code>projectDir</code>: 프로젝트의 루트 디렉터리</li>
</ul>
<h2 id="experimental-features">Experimental 특징</h2>
<h3 id="swc-trace-profiling">SWC Trace 프로파일링</h3>
<p>SWC의 내부 변형 추적을 크롬의 추적 이벤트 형식으로 생성할 수 있습니다. <a href="https://docs.google.com/document/d/1CvAClvFfyA5R-PhYUmn5OOQtYMH4h6I0nSsKchNAySU/preview?mode=html#%21=">↗ trace event format</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    swcTraceProfiling: true,
  },
}</code></pre>
<p>일단 활성화되면, swc는 <code>.next/</code> 아래 <code>swc-trace-profile-\${timestamp}.json</code>로 이름을 붙인 추적을 생성합니다. Chromium의 추적 뷰어 (chrome://tracing/, <a href="https://ui.perfetto.dev/">https://ui.perfetto.dev/</a>), 또는 호환 불꽃 뷰어 (<a href="https://www.speedscope.app/">https://www.speedscope.app/</a>)는 생성 된 추적을로드하고 시각화 할 수 있습니다.</p>
<h3 id="swc-plugins-experimental">SWC 플러그인 (experimental)</h3>
<p>SWC의 실험 플러그인 지원이 wasm에 의해 변환 동작을 사용자 정의하기 위해 SWC의 변환을 구성할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    swcPlugins: [
      [
        'plugin',
        {
          ...pluginOptions,
        },
      ],
    ],
  },
}</code></pre>
<p><code>swcPlugins</code>은 구성 플러그인에 대한 튜플의 배열을 허용합니다. 플러그인의 튜플은 플러그인의 경로와 플러그인 구성의 객체를 포함합니다. 플러그인의 경로는 npm 모듈 패키지 이름 또는 <code>.wasm</code> 바이너리 자체에 절대 경로가 될 수 있습니다.</p>
<h2 id="unsupported-features">지원되는 특징</h2>
<p>애플리케이션이 <code>.babelrc</code> 파일이있는 경우 Next.js는 개별 파일을 변환하는 Babel을 사용하여 자동으로 돌아갑니다. 이것은 사용자 정의 Babel 플러그인을 활용 기존 애플리케이션과의 호환성을 보장합니다.</p>
<p>사용자 정의 Babel 설정을 사용한다면 구성을 공유하십시오. 우리는 가능한 한 많은 일반적으로 사용되는 Babel 변환뿐만 아니라 앞으로 플러그인을 지원하기 위해 노력하고 있습니다. <a href="https://github.com/vercel/next.js/discussions/30174">↗ please share your configuration</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.1.0</code></td>
<td><a href="https://nextjs.org/blog/next-13-1#built-in-module-transpilation-stable">Module Transpilation</a> 및 모듈화는 안정적입니다. <a href="https://nextjs.org/blog/next-13-1#import-resolution-for-smaller-bundles">↗ 모듈화 가져오기</a></td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>SWC 마이너는 기본적으로 활성화됩니다.</td>
</tr>
<tr>
<td><code>v12.3.0</code></td>
<td>SWC 정류기 안정. <a href="https://nextjs.org/blog/next-12-3#swc-minifier-stable">↗ stable</a></td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>SWC 플러그인 실험 지원 추가. <a href="#/docs/architecture/nextjs-compiler#swc-plugins-experimental">↗ SWC Plugins</a></td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td>Styled Components, Jest, Relay, React Properties, Legacy Decorators, Remove Console, jsxImportSource에 대한 추가 지원.</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>Next.js 컴파일러가 도입되었습니다. <a href="https://nextjs.org/blog/next-12">↗ introduced</a></td>
</tr>
</tbody></table>
`,
  en: `<p>The Next.js Compiler, written in Rust using <a href="https://swc.rs/">SWC</a>, allows Next.js to transform and minify your JavaScript code for production. This replaces Babel for individual files and Terser for minifying output bundles.</p>
<p>Compilation using the Next.js Compiler is 17x faster than Babel and enabled by default since Next.js version 12. If you have an existing Babel configuration or are using <a href="#/docs/architecture/nextjs-compiler#unsupported-features">unsupported features</a>, your application will opt-out of the Next.js Compiler and continue using Babel.</p>
<h2 id="why-swc">Why SWC?</h2>
<p><a href="https://swc.rs/">SWC</a> is an extensible Rust-based platform for the next generation of fast developer tools.</p>
<p>SWC can be used for compilation, minification, bundling, and more – and is designed to be extended. It's something you can call to perform code transformations (either built-in or custom). Running those transformations happens through higher-level tools like Next.js.</p>
<p>We chose to build on SWC for a few reasons:</p>
<ul>
<li><strong>Extensibility:</strong> SWC can be used as a Crate inside Next.js, without having to fork the library or workaround design constraints.</li>
<li><strong>Performance:</strong> We were able to achieve ~3x faster Fast Refresh and ~5x faster builds in Next.js by switching to SWC, with more room for optimization still in progress.</li>
<li><strong>WebAssembly:</strong> Rust's support for WASM is essential for supporting all possible platforms and taking Next.js development everywhere.</li>
<li><strong>Community:</strong> The Rust community and ecosystem are amazing and still growing.</li>
</ul>
<h2 id="supported-features">Supported Features</h2>
<h3 id="styled-components">Styled Components</h3>
<p>We're working to port <code>babel-plugin-styled-components</code> to the Next.js Compiler.</p>
<p>First, update to the latest version of Next.js: <code>npm install next@latest</code>. Then, update your <code>next.config.js</code> file:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    styledComponents: true,
  },
}</code></pre>
<p>For advanced use cases, you can configure individual properties for styled-components compilation.</p>
<blockquote>
<p>Note: <code>ssr</code> and <code>displayName</code> transforms are the main requirement for using <code>styled-components</code> in Next.js.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    // see https://styled-components.com/docs/tooling#babel-plugin for more info on the options.
    styledComponents: {
      // Enabled by default in development, disabled in production to reduce file size,
      // setting this will override the default for all environments.
      displayName?: boolean,
      // Enabled by default.
      ssr?: boolean,
      // Enabled by default.
      fileName?: boolean,
      // Empty by default.
      topLevelImportPaths?: string[],
      // Defaults to ["index"].
      meaninglessFileNames?: string[],
      // Enabled by default.
      minify?: boolean,
      // Enabled by default.
      transpileTemplateLiterals?: boolean,
      // Empty by default.
      namespace?: string,
      // Disabled by default.
      pure?: boolean,
      // Enabled by default.
      cssProp?: boolean,
    },
  },
}</code></pre>
<h3 id="jest">Jest</h3>
<p>The Next.js Compiler transpiles your tests and simplifies configuring Jest together with Next.js including:</p>
<ul>
<li>Auto mocking of <code>.css</code>, <code>.module.css</code> (and their <code>.scss</code> variants), and image imports</li>
<li>Automatically sets up <code>transform</code> using SWC</li>
<li>Loading <code>.env</code> (and all variants) into <code>process.env</code></li>
<li>Ignores <code>node_modules</code> from test resolving and transforms</li>
<li>Ignoring <code>.next</code> from test resolving</li>
<li>Loads <code>next.config.js</code> for flags that enable experimental SWC transforms</li>
</ul>
<p>First, update to the latest version of Next.js: <code>npm install next@latest</code>. Then, update your <code>jest.config.js</code> file:</p>
<pre data-lang='js title="jest.config.js"'><code>const nextJest = require('next/jest')

// Providing the path to your Next.js app which will enable loading next.config.js and .env files
const createJestConfig = nextJest({ dir: './' })

// Any custom config you want to pass to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.js'],
}

// createJestConfig is exported in this way to ensure that next/jest can load the Next.js configuration, which is async
module.exports = createJestConfig(customJestConfig)</code></pre>
<h3 id="relay">Relay</h3>
<p>To enable <a href="https://relay.dev/">Relay</a> support:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    relay: {
      // This should match relay.config.js
      src: './',
      artifactDirectory: './__generated__',
      language: 'typescript',
      eagerEsModules: false,
    },
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In Next.js, all JavaScript files in <code>pages</code> directory are considered routes. So, for <code>relay-compiler</code> you'll need to specify <code>artifactDirectory</code> configuration settings outside of the <code>pages</code>, otherwise <code>relay-compiler</code> will generate files next to the source file in the <code>__generated__</code> directory, and this file will be considered a route, which will break production builds.</p>
</blockquote>
<h3 id="remove-react-properties">Remove React Properties</h3>
<p>Allows to remove JSX properties. This is often used for testing. Similar to <code>babel-plugin-react-remove-properties</code>.</p>
<p>To remove properties matching the default regex <code>^data-test</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    reactRemoveProperties: true,
  },
}</code></pre>
<p>To remove custom properties:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    // The regexes defined here are processed in Rust so the syntax is different from
    // JavaScript \`RegExp\`s. See https://docs.rs/regex.
    reactRemoveProperties: { properties: ['^data-custom$'] },
  },
}</code></pre>
<h3 id="remove-console">Remove Console</h3>
<p>This transform allows for removing all <code>console.*</code> calls in application code (not <code>node_modules</code>). Similar to <code>babel-plugin-transform-remove-console</code>.</p>
<p>Remove all <code>console.*</code> calls:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    removeConsole: true,
  },
}</code></pre>
<p>Remove <code>console.*</code> output except <code>console.error</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    removeConsole: {
      exclude: ['error'],
    },
  },
}</code></pre>
<h3 id="legacy-decorators">Legacy Decorators</h3>
<p>Next.js will automatically detect <code>experimentalDecorators</code> in <code>jsconfig.json</code> or <code>tsconfig.json</code>. Legacy decorators are commonly used with older versions of libraries like <code>mobx</code>.</p>
<p>This flag is only supported for compatibility with existing applications. We do not recommend using legacy decorators in new applications.</p>
<p>First, update to the latest version of Next.js: <code>npm install next@latest</code>. Then, update your <code>jsconfig.json</code> or <code>tsconfig.json</code> file:</p>
<pre data-lang="js"><code>{
  "compilerOptions": {
    "experimentalDecorators": true
  }
}</code></pre>
<h3 id="importsource">importSource</h3>
<p>Next.js will automatically detect <code>jsxImportSource</code> in <code>jsconfig.json</code> or <code>tsconfig.json</code> and apply that. This is commonly used with libraries like <a href="https://theme-ui.com">Theme UI</a>.</p>
<p>First, update to the latest version of Next.js: <code>npm install next@latest</code>. Then, update your <code>jsconfig.json</code> or <code>tsconfig.json</code> file:</p>
<pre data-lang="js"><code>{
  "compilerOptions": {
    "jsxImportSource": "theme-ui"
  }
}</code></pre>
<h3 id="emotion">Emotion</h3>
<p>We're working to port <code>@emotion/babel-plugin</code> to the Next.js Compiler.</p>
<p>First, update to the latest version of Next.js: <code>npm install next@latest</code>. Then, update your <code>next.config.js</code> file:</p>
<pre data-lang='js title="next.config.js"'><code>
module.exports = {
  compiler: {
    emotion: boolean | {
      // default is true. It will be disabled when build type is production.
      sourceMap?: boolean,
      // default is 'dev-only'.
      autoLabel?: 'never' | 'dev-only' | 'always',
      // default is '[local]'.
      // Allowed values: \`[local]\` \`[filename]\` and \`[dirname]\`
      // This option only works when autoLabel is set to 'dev-only' or 'always'.
      // It allows you to define the format of the resulting label.
      // The format is defined via string where variable parts are enclosed in square brackets [].
      // For example labelFormat: "my-classname--[local]", where [local] will be replaced with the name of the variable the result is assigned to.
      labelFormat?: string,
      // default is undefined.
      // This option allows you to tell the compiler what imports it should
      // look at to determine what it should transform so if you re-export
      // Emotion's exports, you can still use transforms.
      importMap?: {
        [packageName: string]: {
          [exportName: string]: {
            canonicalImport?: [string, string],
            styledBaseImport?: [string, string],
          }
        }
      },
    },
  },
}</code></pre>
<h3 id="minification">Minification</h3>
<p>Next.js' swc compiler is used for minification by default since v13. This is 7x faster than Terser.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Starting with v15, minification cannot be customized using <code>next.config.js</code>. Support for the <code>swcMinify</code> flag has been removed.</p>
</blockquote>
<h3 id="module-transpilation">Module Transpilation</h3>
<p>Next.js can automatically transpile and bundle dependencies from local packages (like monorepos) or from external dependencies (<code>node_modules</code>). This replaces the <code>next-transpile-modules</code> package.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  transpilePackages: ['@acme/ui', 'lodash-es'],
}</code></pre>
<h3 id="modularize-imports">Modularize Imports</h3>
<p>This option has been superseded by <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports"><code>optimizePackageImports</code></a> in Next.js 13.5. We recommend upgrading to use the new option that does not require manual configuration of import paths.</p>
<h3 id="define-replacing-variables-during-build">Define (Replacing variables during build)</h3>
<p>The <code>define</code> option allows you to statically replace variables in your code at build-time.
The option takes an object as key-value pairs, where the keys are the variables that should be replaced with the corresponding values.</p>
<p>Use the <code>compiler.define</code> field in <code>next.config.js</code> to define variables for all environments (server, edge, and client). Or, use <code>compiler.defineServer</code> to define variables only for server-side (server and edge) code:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    define: {
      MY_VARIABLE: 'my-string',
      'process.env.MY_ENV_VAR': 'my-env-var',
    },
    defineServer: {
      MY_SERVER_VARIABLE: 'my-server-var',
    },
  },
}</code></pre>
<h3 id="build-lifecycle-hooks">Build Lifecycle Hooks</h3>
<p>The Next.js Compiler supports lifecycle hooks that allow you to run custom code at specific points during the build process. Currently, the following hook is supported:</p>
<h4 id="runafterproductioncompile">runAfterProductionCompile</h4>
<p>A hook function that executes after production build compilation finishes, but before running post-compilation tasks such as type checking and static page generation. This hook provides access to project metadata including the project directory and build output directory, making it useful for third-party tools to collect build outputs like sourcemaps.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    runAfterProductionCompile: async ({ distDir, projectDir }) =&gt; {
      // Your custom code here
    },
  },
}</code></pre>
<p>The hook receives an object with the following properties:</p>
<ul>
<li><code>distDir</code>: The build output directory (defaults to <code>.next</code>)</li>
<li><code>projectDir</code>: The root directory of the project</li>
</ul>
<h2 id="experimental-features">Experimental Features</h2>
<h3 id="swc-trace-profiling">SWC Trace profiling</h3>
<p>You can generate SWC's internal transform traces as chromium's <a href="https://docs.google.com/document/d/1CvAClvFfyA5R-PhYUmn5OOQtYMH4h6I0nSsKchNAySU/preview?mode=html#%21=">trace event format</a>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    swcTraceProfiling: true,
  },
}</code></pre>
<p>Once enabled, swc will generate trace named as <code>swc-trace-profile-\${timestamp}.json</code> under <code>.next/</code>. Chromium's trace viewer (chrome://tracing/, <a href="https://ui.perfetto.dev/">https://ui.perfetto.dev/</a>), or compatible flamegraph viewer (<a href="https://www.speedscope.app/">https://www.speedscope.app/</a>) can load &amp; visualize generated traces.</p>
<h3 id="swc-plugins-experimental">SWC Plugins (experimental)</h3>
<p>You can configure swc's transform to use SWC's experimental plugin support written in wasm to customize transformation behavior.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    swcPlugins: [
      [
        'plugin',
        {
          ...pluginOptions,
        },
      ],
    ],
  },
}</code></pre>
<p><code>swcPlugins</code> accepts an array of tuples for configuring plugins. A tuple for the plugin contains the path to the plugin and an object for plugin configuration. The path to the plugin can be an npm module package name or an absolute path to the <code>.wasm</code> binary itself.</p>
<h2 id="unsupported-features">Unsupported Features</h2>
<p>When your application has a <code>.babelrc</code> file, Next.js will automatically fall back to using Babel for transforming individual files. This ensures backwards compatibility with existing applications that leverage custom Babel plugins.</p>
<p>If you're using a custom Babel setup, <a href="https://github.com/vercel/next.js/discussions/30174">please share your configuration</a>. We're working to port as many commonly used Babel transformations as possible, as well as supporting plugins in the future.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.1.0</code></td>
<td><a href="https://nextjs.org/blog/next-13-1#built-in-module-transpilation-stable">Module Transpilation</a> and <a href="https://nextjs.org/blog/next-13-1#import-resolution-for-smaller-bundles">Modularize Imports</a> stable.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>SWC Minifier enabled by default.</td>
</tr>
<tr>
<td><code>v12.3.0</code></td>
<td>SWC Minifier <a href="https://nextjs.org/blog/next-12-3#swc-minifier-stable">stable</a>.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td><a href="#/docs/architecture/nextjs-compiler#swc-plugins-experimental">SWC Plugins</a> experimental support added.</td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td>Added support for Styled Components, Jest, Relay, Remove React Properties, Legacy Decorators, Remove Console, and jsxImportSource.</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>Next.js Compiler <a href="https://nextjs.org/blog/next-12">introduced</a>.</td>
</tr>
</tbody></table>
`
})
