registerDocument("/docs/app/guides/migrating/turbopack", {
  ko: `<p>Turbopack은 다음에서 <code>next dev</code> 및 <code>next build</code>의 기본 묶음 장치입니다.js 16. 모든 새로운 앱은 Turbopack을 사용할 것입니다. 기존 앱이 사용자 정의 웹팩 구성을 사용하는 경우, 이 가이드는 구성 파일을 업데이트하고 빠른 증가 빌드 및 Turbopack과 새로운 프레임워크 기능을 채택하는 데 도움이 될 것입니다.</p>
<p>이 가이드는 다음에 적용됩니다.js 16 이상, 앱 라우터와 페이지 라우터 모두. 일부 옵션은 아래 언급대로 newer 16.x 릴리스를 필요로 할 수 있습니다.</p>
<h2 id="find-your-webpack-customizations">웹팩 사용자 정의 찾기</h2>
<ul>
<li><code>package.json</code>, CI 및 배포는 <code>--webpack</code> 플래그의 명령을 구축하고, 번들 분석 또는 자산 및 선언 생성과 같은 보조 스크립트를 제공합니다.</li>
<li>Node.js 또는 Express 서버를 하나가 있는 경우 확인하십시오. <code>next({ dev, webpack })</code>과 같은 프로그래밍 옵션은 CLI 플래그의 웹팩을 독립적으로 선택할 수 있습니다.</li>
<li><code>next.config.js</code>, <code>next.config.mjs</code>, <code>next.config.ts</code>에서 <code>webpack()</code> 콜백을 읽으십시오. 어떤 도움자나 구성 래퍼를 따르거나 수정합니다. 래퍼는 웹팩 콜백을 추가할 수 있으며 <code>enforce: 'pre'</code> 또는 <code>'post'</code> 규칙을 설치하거나, 이전 규칙과 플러그인을 구성 객체가 정의되지 않을 때도 mutate합니다.</li>
<li>각 사용자 정의에 대 한, 어떤 가져오기 또는 빌드 옵션 영향을 미칠 수 있는지 확인 합니다. <code>dev</code>, <code>isServer</code>, 또는 <code>nextRuntime</code>에 기반 한 어떤 조건을 기록 하 고 애플리케이션 결과 모듈 또는 자산을 사용 하는 방법을 확인 합니다.</li>
<li><code>next dev --webpack</code> 및 <code>next build --webpack</code> 또는 기존 웹팩 스크립트를 사용하여 기본 동작을 기록하므로 사전 컴파일 문제로부터 마이그레이션 회귀를 구별 할 수 있습니다.</li>
</ul>
<p><code>next build</code>이 웹팩 구성을 발견한 경우, 내보내기된 구성과 콜백 제거하기 전에 래퍼를 검사합니다.</p>
<h2 id="replace-webpack-configuration">webpack 설정</h2>
<p>Turbopack은 <a href="#/docs/app/api-reference/turbopack#configuration">turbopack.rules</a>을 통해 대부분의 웹팩 로더를 실행할 수 있습니다. Webpack 플러그인 동작은 Next.js 기능, Turbopack 옵션 또는 업데이트된 타사 통합으로 복제될 수 있습니다. Turbopack은 webpack 플러그인 API를 지원하지 않습니다.</p>
<h3 id="module-resolution-and-loaders">모듈의 해상도와 로더</h3>
<table>
<thead>
<tr>
<th>Webpack 구성</th>
<th>어떻게 해야 하나요?</th>
<th>Turbopack 교체</th>
<th>확인하는 방법</th>
</tr>
</thead>
<tbody><tr>
<td><code>resolve.alias</code></td>
<td>모듈 specifier를 다시 맵</td>
<td><code>turbopack.resolveAlias</code>을 사용합니다. 로컬 소스 별명으로, <code>paths</code>를 <code>tsconfig.json</code> 또는 <code>jsconfig.json</code>에서 사용합니다.</td>
<td>정확한 와일드카드 일치를 확인합니다. 상태 별칭을 확인뿐만 아니라. Bare Turbopack 키는 정확한 사양만 일치하므로 <code>'@content/*': './content/*'</code> 또는 <code>'@content/': './content/'</code> 를 하위 경로 가져오기에 추가하고 <code>'@content'</code> 자체가 가져오기되는 경우 베어 키를 유지하십시오.</td>
</tr>
<tr>
<td><code>resolve.extensions</code></td>
<td>extensionless 가져오기을 해결</td>
<td><code>turbopack.resolveExtensions</code>을 설정합니다.</td>
<td>이 기본 목록을 대체합니다. 확장을 유지하면 여전히 필요한 경우, 의도한 우선순위 순서.</td>
</tr>
<tr>
<td><code>resolve.fallback: { fs: false }</code></td>
<td>브라우저의 Node.js-only 모듈을 설치</td>
<td>서버 전용 코드에 의존성을 이동합니다. 의존성이 사용되지 않은 <code>browser</code> 코드 경로가 있다면, <code>resolveAlias: { fs: { browser: false } }</code>을 16.4+ 또는 <code>browser</code>를 이전 16.x 릴리스에 빈 모듈 파일에 설정하십시오.</td>
<td>Node.js 모듈은 아직 서버 코드가 필요하면 안 함으로 조절되지 않습니다. 서버 실행과 브라우저 경로 모두 확인. 빈 모듈은 Node.js API를 제공 할 수 없습니다.</td>
</tr>
<tr>
<td><code>ts-loader</code>, <code>swc-loader</code>, <code>esbuild-loader</code>, <code>cache-loader</code>, <code>thread-loader</code> 등</td>
<td>Transpiles JS/TS 또는 웹팩 빌드 속도</td>
<td>표준 JS/TS 파일에 대한 일반 transpiler, 캐시 및 스레드 로더를 제거하고 다음을 사용합니다.js의 내장 컴파일러 및 캐싱. <code>ts-loader</code>이 사용자 정의 TypeScript AST 변압기를 실행하면 <code>transpileOnly: true</code>, <code>getCustomTransformers</code> 및 <code>as: '*.js'</code>의 절대 문자열 경로로 범위를 갖게됩니다. <code>ts-loader@9.x</code>를 유지하면 <code>addBuildDependency</code>의 Next.js 16.4 +가 필요합니다. 이전 16.x 릴리스에서 <code>typescript.transpileModule</code>을 호출하는 작은 로컬 로더를 사용합니다. Type-aware 변압기 및 프로젝트 참조는 포함되지 않습니다.</td>
<td>TypeScript 변압기를 내장형 스트리핑으로 삭제하지 마십시오. 변환된 출력을 검증하고 내장 컴파일러에 정규 <code>.ts</code>/<code>.tsx</code> 파일을 유지하십시오.</td>
</tr>
<tr>
<td>CSS-loader, 스타일 로드러, MiniCsExtractPlugin</td>
<td>Loads, injects, 또는 일반 CSS 추출</td>
<td>내장된 글로벌 CSS 및 <code>.module.css</code> 가져오기를 사용합니다. 계약 사용자 정의 <code>localIdentName</code> 또는 <code>exportLocalsConvention</code>를 가진 CSS 모듈을 위해 범위의 로더 어댑터를 유지합니다.</td>
<td>CSS 모듈을 naming 또는 ordering으로 변경하면 스타일링 및 캐스케이드 순서를 확인하십시오. <code>:import</code> / <code>:export</code>, <code>@value</code>, standalone <code>:local</code>/<code>:global</code> 및 <code>.css</code>를 대상으로 구성하는 CSS 모듈의 차이점을 검토하십시오. <a href="#/docs/app/api-reference/turbopack#unsupported-and-unplanned-features">↗ known CSS Modules differences</a></td>
</tr>
<tr>
<td><code>postcss-loader</code>, 테일윈드, 오토퍼픽처</td>
<td>PostCSS를 사용하여 CSS를 Processes에</td>
<td><code>postcss.config.*</code>에서 플러그인을 유지하고 웹팩 로더 규칙을 제거하십시오.</td>
<td>로드러에 대해 이전에 인라인을 전달하는 옵션이 확인됩니다.</td>
</tr>
<tr>
<td><code>sass-loader</code></td>
<td>Compiles Sass 또는 SCSS</td>
<td>Sass 패키지가 설치된 Sass를 지원하여 내장된 Sass를 사용합니다. <code>sassOptions</code>에 지원된 옵션을 이동하십시오.</td>
<td><code>turbopack.resolveAlias</code>의 import, 또는 alias <code>'~*': '*'</code>에 있는 레거시 <code>~</code> 접두사를 제거하십시오. <code>sassOptions.functions</code>의 사용자 정의 자바 스크립트 기능은 지원되지 않습니다. <code>@use</code> 또는 <code>sassOptions.additionalData</code>을 통해 Sass <code>@function</code> 규칙으로 순수 헬스터를 바꿔 씁니다.</td>
</tr>
<tr>
<td><code>babel-loader</code></td>
<td>Transforms JavaScript 또는 TypeScript</td>
<td>표준 변환을 위한 내장 컴파일러를 사용합니다. Next.js 16+ Turbopack에서 Babel config를 자동으로 감지합니다. 검출된 Babel 설정 밖에 파일을 변환해야 하는 경우 범위화된 로더 규칙을 유지하십시오.</td>
<td>사용자 정의 플러그인을 확인하는 것은 여전히 필요한 곳에 실행. 자동적인  Babel 탐지는 <code>transpilePackages</code>에 있는 포장이 아직도 포함되는 동안 외국 <code>node_modules</code>를, 제외합니다. <code>experimental.turbopackUseBuiltinBabel</code>가 <code>true</code>로 설정되어 자동적인 Babel을 사용하지 않도록 <code>false</code>로 설정된 경우 수동 <code>babel-loader</code> 규칙이 경고를 방출합니다.</td>
</tr>
<tr>
<td><code>@svgr/webpack</code></td>
<td>SVG가 React 컴포넌트로 가져갑니다.</td>
<td><code>turbopack.rules</code>의 로더를 <code>as: '*.js'</code>로 재사용합니다. 아래 예제를 참조하십시오.</td>
<td>URL 가져오기 및 컴포넌트가 나타낸다. 유형과 실행 시간 값을 검증한다. 사용자 지정 <code>template</code> 함수를 통과하면 로컬 로더 래퍼 또는 SVGR 구성 파일로 이동합니다.</td>
</tr>
<tr>
<td><code>raw-loader</code>, Asset/source</td>
<td>string로 파일 내용을 가져옵니다</td>
<td>터보팩 규칙 (16.4+)에 <code>type: 'text'</code>을 설정하거나 <code>with { type: 'text' }</code> (16.3+)로 가져 오기. 이전 16.x 릴리스에서, 또는 CommonJS <code>require()</code>가 <code>esModule: false</code>을 통해 일반 문자열을 기대할 때 <code>raw-loader</code>를 <code>as: '*.js'</code>로 유지합니다. <code>"type": "module"</code> 프로젝트에서 CommonJS 출력에 대한 <code>as: '*.cjs'</code>을 사용합니다.</td>
<td>예상된 원시 콘텐츠를 일치합니다. <code>type: 'text'</code>은 16.4 이전에 구성 스키마에 의해 거부되며 일반 문자열보다 <code>{ default: string }</code>를 CommonJS <code>require()</code>로 반환합니다.</td>
</tr>
<tr>
<td>파일로드, 자산 / 리소스</td>
<td>파일에 넣고 URL을 가져올 수 있습니다.</td>
<td>터보팩 규칙에 <code>type: 'asset'</code>을 설정합니다 (16.2+). callers가 이미 Next.js 정적 이미지 객체를 기대할 때, 내장 이미지 가져 오기를 유지하십시오. 서버 코드가 브라우저에 자산 URL을 반환하고 배포는 공개적으로 제공하지 않습니다, 대신 <code>public/</code> 같은 명시적 공공 경로를 통해 자산을 게시합니다.</td>
<td>브라우저와 서버 통화 모두에서 URL 문자열과 자산 요청을 검증합니다.</td>
</tr>
<tr>
<td><code>url-loader</code>, <code>asset/inline</code>의 자동적인 <code>asset</code> 인라인으로 하기</td>
<td>데이터 URL을 생성, 때로는 파일 크기를 기반으로</td>
<td>명시된 데이터 URL을 사용하거나 인리싱이 필요할 때 내보내기 모듈을 생성합니다. URL이 충분할 때 <code>type: 'asset'</code>을 사용하십시오.</td>
<td>생성된 URL과 인라인 크기 제한을 확인</td>
</tr>
<tr>
<td><code>json-loader</code>, 노드 로드러</td>
<td>JSON 파일 또는 네이티브 <code>.node</code> 애드온을 가져 오기</td>
<td>유형 설정: 'json' in 16.4+ for non-<code>.json</code> JSON files, or <code>type: 'bytes'</code> in 16.2+ for <code>Uint8Array</code> 바이너리 내용. native <code>.node</code> addons를 위해, <code>.node</code> 파일을 직접 가져 오기 보다는 <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a>에 나열된 Node-only 패키지에서 로드합니다.</td>
<td>생산 빌드에서 내보내기 및 기본 addon로드를 검증합니다.</td>
</tr>
<tr>
<td><code>yaml-loader</code>, <code>graphql-tag/loader</code></td>
<td>JS 모듈에 Compiles 문서</td>
<td><code>turbopack.rules</code>의 로더를 <code>as: '*.js'</code>로 재사용합니다.</td>
<td>내보내기 및 모든 이차 가져오기을 확인하십시오.</td>
</tr>
<tr>
<td><code>null-loader</code>, 무시 로드러</td>
<td>빈 모듈과 일치하는 모듈을 대체</td>
<td>Prefer <code>resolveAlias: { pkg: false }</code> 또는 <code>resolveAlias: { pkg: { browser: false } }</code> 16.4+에 specifier 기반 스텁. 경로 또는 조건 규칙에 대 한, <code>as: '*.mjs'</code>와 작은 로더 어댑터에서 <code>export {}</code>를 반환 그래서 터보팩 합성 <code>default</code> 내보내기 없이 빈 ES 모듈을 방출.</td>
<td><code>Object.keys(ns)</code>, <code>require()</code> 반환 모양, 버려진 부작용을 검증하고 반대 실행 시간은 원래 모듈을 유지합니다.</td>
</tr>
<tr>
<td><code>resourceQuery</code>, <code>oneOf</code>, 포함, 제외</td>
<td>범위 또는 loader 규칙을 선택하십시오.</td>
<td>경로 globs 및 규칙 조건을 사용하십시오. 프로젝트 디렉터리와 일치하려면 <code>./</code>과 함께 접두사 디렉터리 globs를 준비하십시오. 리소스 쿼리에 대한 <code>condition.query</code> 사용 (16.2+). Turbopack은 <code>oneOf</code>를 지원하지 않습니다. 규칙 조건을 상호적으로 독점적으로 만들기에 의해 동일한 첫 번째 배치 동작을 얻고, 일치 규칙은 모듈 유형이 결정될 때까지 순서대로 실행됩니다.</td>
<td>Turbopack은 모든 예상된 규칙을 실행합니다. 보존 범위, 주문 및 낙하 행동. 멀티 파라미터 쿼리를 일치시 <code>condition.query</code>에 대한 <code>RegExp</code>을 사용하십시오.</td>
</tr>
<tr>
<td><code>require.context</code>, <code>import.meta.webpackContext</code>, <code>ContextReplacementPlugin</code>을 사용</td>
<td>동적 디렉터리에서 모듈을 발견</td>
<td>Static 문학과 regex <code>require.context</code>은 이미 Turbopack에서 일하고 있으며, webpack의 4 <code>mode</code> 인수를 제외합니다. 비동기 로딩을 위해 <code>{ eager: true }</code>를 사용하여 16.3+에 있는 Prefer <a href="#/docs/app/api-reference/turbopack#importmetaglob">import.meta.glob</a>. 기본 발견이 사용되지 않거나 <code>ContextReplacementPlugin</code> 또는 사용자 정의 필터링과 같은 계약을 보존 할 때 dev watcher로 생성 된 가져 오기 레지스트리를 사용하십시오.</td>
<td>추가, 제거, 이름, 제외된 파일 및 서버 및 브라우저 번들 모두에 중복된 기본 이름 지정을 검증합니다.</td>
</tr>
<tr>
<td><code>TsConfigPathsPlugin</code></td>
<td>TypeScript 경로 별칭 읽기</td>
<td>플러그인 제거. Next.js는 <code>paths</code>과 <code>baseUrl</code>를 자동으로 읽습니다.</td>
<td>앱에서 aliased imports를 확인합니다.</td>
</tr>
</tbody></table>
<p>규칙 조건, 모듈 유형, 인라인 가져오기 속성 및 Loader API 호환성에 대한 Turbopack 구성 참조를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopack">↗ Turbopack configuration reference</a> <a href="#/docs/app/api-reference/config/next-config-js/turbopack#advanced-webpack-loader-conditions">↗ rule conditions</a> <a href="#/docs/app/api-reference/config/next-config-js/turbopack#module-types">↗ module types</a> <a href="#/docs/app/api-reference/config/next-config-js/turbopack#inline-loader-configuration-with-import-attributes">↗ inline import attributes</a> <a href="#/docs/app/api-reference/config/next-config-js/turbopack#missing-webpack-loader-features">↗ loader API compatibility</a></p>
<h3 id="plugins-and-build-behavior">플러그인 및 동작 구축</h3>
<table>
<thead>
<tr>
<th>Webpack 플러그인</th>
<th>어떻게 해야 하나요?</th>
<th>Turbopack 교체</th>
<th>확인하는 방법</th>
</tr>
</thead>
<tbody><tr>
<td><code>DefinePlugin</code></td>
<td>컴파일 시간에 일정을 대체합니다.</td>
<td>컴파일러.define을 사용하여 리터럴 값 또는 컴파일러.defineServer를 서버 전용 리터럴에 사용합니다. 환경 변수를 위해 Next.js 환경 변수를 사용하십시오. <a href="#/docs/architecture/nextjs-compiler#define-replacing-variables-during-build">↗ compiler.define</a> <a href="#/docs/app/guides/environment-variables">↗ Next.js environment variables</a></td>
<td><code>compiler.define</code>가 리터값을 가지고 있고, 사전 문자열 값이 런타임에 두 배로 줄어들기 때문에 <code>JSON.stringify(...)</code> 래퍼를 <code>DefinePlugin</code> 스트릿에서 제거하십시오. 컴파일된 출력의 리터값을 확인합니다. 서버 전용 값이 클라이언트에 대 한 대 한 대체 되지 않다는 것을 확인</td>
</tr>
<tr>
<td><code>EnvironmentPlugin</code>, <code>dotenv-webpack</code></td>
<td>Loads 또는 inlines 환경 변수</td>
<td>Next.js 환경 변수를 사용하십시오. 기본적으로 명시적으로 설정하고 브라우저에 대한 값에 <code>NEXT_PUBLIC_</code>을 사용합니다. <a href="#/docs/app/guides/environment-variables">↗ Next.js environment variables</a></td>
<td>기본값, 필요한 변수를 확인하고, 값이 빌드 시간 또는 실행 시간에 읽는지 여부를 확인합니다.</td>
</tr>
<tr>
<td><code>ProvidePlugin</code></td>
<td>무료 식별자를 위한 가져오기을 주사합니다.</td>
<td>식별자가 사용되는 명시된 가져오기을 추가합니다.</td>
<td>신뢰할 수 있는 브라우저 코드에 주입 여부를 확인.</td>
</tr>
<tr>
<td><code>NormalModuleReplacementPlugin</code></td>
<td>Redirects 모듈 요청</td>
<td><code>turbopack.resolveAlias</code>을 간단한 요청 대용로 사용하십시오. 가능한 한 명시된 가져오기 또는 패키지 항목으로 컨텍스트 의존 교체를 이동합니다.</td>
<td>어떤 요청이 대체되고 있는지 확인하기 위해 브라우저 별 행동을 포함.</td>
</tr>
<tr>
<td><code>webpack-node-externals</code> 또는 <code>externals</code> 패키지 항목</td>
<td>서버 번들에서 의존성을 남겨</td>
<td>Node.js 서버 패키지를 위한 <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a>을 사용합니다.</td>
<td>배포된 앱에서 실행 시간의 해상도를 확인합니다.</td>
</tr>
<tr>
<td><code>next-transpile-modules</code> 또는 작업 공간 패키지에 대한 사용자 정의 transpilation 규칙</td>
<td>Transpiles와 번들 의존성</td>
<td><a href="#/docs/app/api-reference/config/next-config-js/transpilePackages">transpilePackages</a>을 사용하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#root-directory">turbopack.root</a>를 체크하면 검출 된 루트를 넘어 도달합니다.</td>
<td>CI에서 사용되는 동일한 앱 디렉터리 및 작업 공간 레이아웃에서 빌드.</td>
</tr>
<tr>
<td>웹팩-bundle-analyzer, <code>@next/bundle-analyzer</code></td>
<td>Inspects 번들 내용 및 크기</td>
<td><a href="#/docs/app/guides/package-bundling#nextjs-bundle-analyzer">Next.js 번들 분석기</a>를 사용하십시오. 버전 16.4 또는 더 새로운 버전에서 <code>next analyze</code> 또는 <code>next build --analyze</code>를 사용하십시오. 이어 v16 릴리스는 <code>next experimental-analyze</code>를 노출시킵니다.</td>
<td>CI 명령을 업데이트하고 보고서가 생성된 것을 확인합니다.</td>
</tr>
<tr>
<td>사용자 정의 서비스 노동자 컴파일 또는 <code>childCompiler</code> 설정</td>
<td>앱 소유 서비스 작업자를 묶습니다.</td>
<td><code>navigator.serviceWorker.register(new URL('./service-worker.js', import.meta.url), { scope: '/' })</code> 소스를 등록하십시오. <code>/sw.js</code> 같은 고정 URL이 필요하면 <code>public/</code>로 스크립트를 만들고 문자열 URL을 직접 등록하십시오. <a href="#/docs/app/guides/migrating/turbopack#migrate-a-service-worker">서비스 작업자를 마이그레이션</a>하십시오.</td>
<td>worker 스크립트 URL, 응답 헤더, 유효범위, 업데이트가 필요한 기존 등록을 확인합니다.</td>
</tr>
<tr>
<td><code>workbox-webpack-plugin</code> (<code>GenerateSW</code>, <code>InjectManifest</code>), 워크박스 기반 <code>next-pwa</code> 설정</td>
<td>노동자를 생성하거나 precache를 주사</td>
<td>앱 소유 작업자를 위한 네이티브 작업자 번들링을 사용합니다. Workbox 생성 또는 나인 주사에 따라 필요한 자산과 분리된 Workbox 빌드 단계를 사용합니다. <a href="https://developer.chrome.com/docs/workbox/precaching-with-workbox">↗ a separate Workbox build step</a></td>
<td>새로운 빌드를 배포한 후 미리 캐시 URL과 개정, 오프라인 탐색 및 행동을 확인하십시오.</td>
</tr>
<tr>
<td>소스 맵에 사용되는 <code>@sentry/webpack-plugin</code></td>
<td>Sentry에 소스 맵 업로드</td>
<td><code>@sentry/nextjs</code> 및 <code>withSentryConfig</code>를 사용합니다. SDK는 Turbopack과 기본적으로 Next.js의 포스트 컴파일 후크를 사용합니다. <a href="https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/#add-readable-stack-traces-with-source-maps">↗ @sentry/nextjs and withSentryConfig</a></td>
<td>CI에서 업로드 로그를 확인하고 배포된 클라이언트와 서버에서 읽기 쉬운 스택 추적을 확인합니다.</td>
</tr>
<tr>
<td><code>SourceMapDevToolPlugin</code> 또는 <code>devtool</code> 생산 브라우저 맵</td>
<td>브라우저 소스 맵을 생성</td>
<td>지도가 공개적으로 제공되어야 하는 경우 <a href="#/docs/app/api-reference/config/next-config-js/productionBrowserSourceMaps">productionBrowserSourceMaps</a>을 사용하십시오. 개인 업로드를 위해, 아래의 공급자의 통합 또는 워크플로우를 사용하십시오.</td>
<td>지도 가시성, 적용을 확인하고 별도의 업로드가 필요한지 여부를 확인합니다.</td>
</tr>
<tr>
<td><code>ESLintWebpackPlugin</code></td>
<td>컴파일 중에 Lints 파일</td>
<td><a href="#/docs/app/api-reference/config/eslint">ESLint CLI</a>를 별도의 CI 또는 패키지 스크립트로 실행합니다. 개발 중에 피드백을 필요로 하는 경우 기존의 lint 툴링을 통해 시계 모드에서 실행합니다.</td>
<td>같은 규칙이 파일의 동일한 세트에 적용된다는 것을 확인하십시오</td>
</tr>
<tr>
<td><code>ForkTsCheckerWebpackPlugin</code></td>
<td>TypeScript를 실행하여 컴파일</td>
<td>Next.js의 생산 유형 검사를 사용하십시오. lint 또는 유형 체크가 CI에서 별도로 실행되면 관련 검사를 유지하십시오. <a href="#/docs/app/api-reference/config/next-config-js/typescript">↗ production type checking</a></td>
<td>deliberate type error가 의도한 명령을 실패한 것을 확인합니다.</td>
</tr>
<tr>
<td>가져오기된 말 또는 rehype 플러그인을 가진 <code>@next/mdx</code></td>
<td>Compiles MDX 및 적용된 내용 변환</td>
<td><code>@next/mdx</code>을 유지하고 직렬 옵션 옵션을 사용하여 패키지 이름에 의해 플러그인을 구성합니다. 플러그인이 기능 또는 콜백을 필요로 할 때, MDX 컴파일을 실행하는 로컬 로더 모듈과 함께 그 파일에 대한 <code>withMDX</code> 규칙을 대체합니다. <a href="#/docs/app/guides/mdx#using-plugins-with-turbopack">↗ configure plugins by package name</a></td>
<td>각 플러그인을 연습하는 페이지 렌더링. 인라인 플러그인 기능은 다른 통합이 필요할 수 있습니다.</td>
</tr>
<tr>
<td><code>CopyWebpackPlugin</code></td>
<td>Copies 독립 파일로 출력</td>
<td><a href="#/docs/app/api-reference/file-conventions/public-folder">public/</a>의 고정 응용 URL에서 제공된 파일을 넣어, 또는 빌드 전에 생성 된 파일을 복사.</td>
<td>배포된 URL과 모든 버전 또는 캐시 동작을 확인하여 복사 단계가 제공됨.</td>
</tr>
<tr>
<td><code>webpack-virtual-modules</code></td>
<td>가져오기 가능한 생성된 모듈 만들기</td>
<td>입력이 앞을 사용할 때 <code>next dev</code> 또는 <code>next build</code> 전에 디스크에 모듈을 생성하십시오. 입력이 개발중인 경우 재생산.</td>
<td>깨끗한 체크 아웃에서 가져오기을 확인하고 개발 중에 생성 된 변경 사항을 확인합니다.</td>
</tr>
<tr>
<td>CSS-in-JS webpack 플러그인 WyW-in-JS 또는 Linaria와 같은</td>
<td>JS 모듈에서 정적 CSS를 추출</td>
<td><code>@wyw-in-js/nextjs</code>과 같은 유지되는 Next.js 및 Turbopack 어댑터를 확인하여 Webpack 배선을 직접 복사하는 것보다 다른 Turbopack 옵션을 사용합니다.</td>
<td>생성된 클래스 이름과 실제 컴퓨팅된 브라우저 스타일과 소스 편집 후 모두 검증합니다.</td>
</tr>
<tr>
<td><code>optimization.splitChunks</code>, 사용자 정의 최소화</td>
<td>chunking 또는 분화 통제</td>
<td>Turbopack 과태를 시작하고 번들 행동을 측정합니다. 특정 생산 자바 스크립트 chunking 문제의 경우 실험적 chunking 옵션을 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopackChunking">↗ experimental chunking options</a></td>
<td>route-level size와 Load behavior를 비교합니다. 특정 파일명이나 펑크 경계에 따라 외부 소비자를 검토하십시오.</td>
</tr>
</tbody></table>
<h2 id="examples">예제</h2>
<h3 id="migrate-a-config-with-a-loader-an-alias-and-a-bundle-analyzer">loader, a alias 및 번들 분석가로 구성을 마이그레이션</h3>
<p>이 앱은 <code>src/home.banner</code>을 문자열로 가져 오기, <code>app-title</code>로 제목 형식기를 가져 와서 번들 분석을위한 구성 래퍼를 사용합니다.</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('node:path')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.alias['app-title'] = path.resolve(
      __dirname,
      'src/format-title.js'
    )

    config.module.rules.push({
      test: /\\.banner$/,
      include: path.resolve(__dirname, 'src'),
      use: [require.resolve('./loaders/banner-loader.cjs')],
    })

    return config
  },
}

module.exports = withBundleAnalyzer(nextConfig)</code></pre>
<p>사용자 정의 <code>.banner</code> 로더는 파일 내용을 가지고, 주변의 백 스페이스를 트림, 기본 내보내기과 JS 모듈을 반환. 그것은 단지 로더 러너에 의해 전달 소스를 필요로한다.</p>
<pre data-lang='js title="loaders/banner-loader.cjs"'><code>module.exports = function bannerLoader(source) {
  return \`export default \${JSON.stringify(source.trim())}\`
}</code></pre>
<p>이 로더는 Turbopack에서 것과 같이 작동하므로 변경할 필요가 없습니다. config의 나머지를 업데이트하려면, alias를 Turbopack.resolveAlias로 이동하고 이전 테스트와 같은 파일을 일치하는 규칙으로 로더를 등록합니다. 디렉터리 globs는 프로젝트 디렉터리와 일치합니다. /, 그래서 <code>'./src/**/*.banner'</code>를 사용합니다. 로 추가: '*.js'는 JavaScript로 로더 출력을 치료하기 위해 Turbopack을 말합니다. 분석기 래퍼를 제거하고 <code>@next/bundle-analyzer</code>를 제거하십시오. 보고서가 필요할 때, 다음 분석 실행 (또는 다음 실험적 -analyze 전에 16.4) 대신. <a href="#/docs/app/guides/package-bundling#nextjs-bundle-analyzer">Next.js 번들 분석기</a> 가이드를 참조하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    resolveAlias: {
      'app-title': './src/format-title.js',
    },
    rules: {
      './src/**/*.banner': {
        loaders: [require.resolve('./loaders/banner-loader.cjs')],
        as: '*.js',
      },
    },
  },
}

module.exports = nextConfig</code></pre>
<p><code>Hello from Next.js</code>를 포함하는 <code>src/home.banner</code> 파일로, 다음 페이지는 묶음 장치 중 <code>HELLO FROM NEXT.JS</code>를 렌더링해야 합니다.</p>
<pre data-lang='js title="src/format-title.js"'><code>export default function formatTitle(title) {
  return title.toUpperCase()
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import formatTitle from 'app-title'
import banner from '../src/home.banner'

export default function Page() {
  return &lt;h1&gt;{formatTitle(banner)}&lt;/h1&gt;
}</code></pre>
<p>이러한 변경 후 <code>package.json</code> 스크립트에서 나머지 <code>--webpack</code> 플래그를 제거 할 수 있습니다. <code>next dev</code> 또는 <code>next build</code>을 실행하면 로그 시작시 <code>(Turbopack)</code>를 볼 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>&gt; next dev

▲ Next.js 16.5.1 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://192.168.0.11:3000
✓ Ready in 122ms
✓ Running next.config.js took 43ms
- Cache Components enabled
- Partial Prefetching enabled</code></pre>
<h3 id="replace-defineplugin-constants-with-compilerdefine"><code>DefinePlugin</code> 상수 <code>compiler.define</code> 대체</h3>
<p>Webpack의 <code>DefinePlugin</code>은 <code>JSON.stringify(...)</code>에서 일반적으로 감싸는 문자열을 익히는 스크립트 표현을 포함하는 문자열을 기대합니다. Next.js의 <code>compiler.define</code> 및 <code>compiler.defineServer</code>는 리터의 값을 직접 기대하므로 <code>JSON.stringify(...)</code>를 침묵적으로 이중 인용 문자열을 실행합니다. 숫자와 불린 값은 Next.js 16.2.4에서 시작되며, 이전 16.x 구성 스키마는 문자열만 허용됩니다.</p>
<pre data-lang='js title="next.config.js (before)"'><code>module.exports = {
  webpack(config, { webpack }) {
    config.plugins.push(
      new webpack.DefinePlugin({
        __APP_VERSION__: JSON.stringify('1.4.0'),
        'process.env.RELEASE_CHANNEL': JSON.stringify('stable'),
        __MAX_ITEMS__: 25,
      })
    )
    return config
  },
}</code></pre>
<pre data-lang='js title="next.config.js (after)"'><code>module.exports = {
  compiler: {
    define: {
      __APP_VERSION__: '1.4.0',
      'process.env.RELEASE_CHANNEL': 'stable',
      __MAX_ITEMS__: 25,
    },
  },
}</code></pre>
<p>서버와 가장자리 번들만 대체해야 할 일정에 대한 <code>compiler.defineServer</code>을 사용하십시오. <code>typeof __MAX_ITEMS__ === 'number'</code>, 서버 및 브라우저 소비자와 같은 값과 런타임 자바 스크립트 유형 모두 검증합니다.</p>
<h3 id="move-non-serializable-loader-options-into-a-local-wrapper">로컬 래퍼로 비동기 로드러 옵션을 이동</h3>
<p>Turbopack은 엄격한 JSON 라운드 트립 체크를 사용하여 로드러 옵션을 검증합니다. 함수, 정규식 표현, 클래스 또는 플러그인 인스턴스, <code>Date</code>, <code>Map</code>, <code>Set</code>, <code>BigInt</code>, <code>undefined</code> 속성 값 모두 실패, 포함 때 배열 플러그인 옵션 튜플 <code>['my-plugin', { callback }]</code>.</p>
<p>도구가 <code>.svgrrc.js</code>, <code>postcss.config.js</code>, <code>babel.config.js</code>, <code>ts-loader</code>의 <code>getCustomTransformers</code> 경로와 같은 실행 가능한 구성 파일 또는 모듈 경로 문자열을 지원하면 비 직렬 옵션이 이동할 수 있습니다. 그렇지 않으면 <code>next.config.*</code>에서 일련 가능한 값을 전달하고 원래 옵션 계약을 사용하여 출판 된 로더에 위임하는 로컬 <code>.cjs</code> 로더 래퍼 내부의 실행 가능한 옵션을 구성합니다.</p>
<pre data-lang='js title="next.config.js (before)"'><code>module.exports = {
  webpack(config) {
    config.module.rules.push({
      test: /\\.custom\\.js$/,
      use: [
        {
          loader: 'string-replace-loader',
          options: {
            search: /__TOKEN_([a-z]+)__/g,
            replace: (_match, key) =&gt; \`app:\${key.toUpperCase()}\`,
          },
        },
      ],
    })
    return config
  },
}</code></pre>
<pre data-lang='js title="loaders/token-replace-wrapper.cjs"'><code>const stringReplaceLoader = require('string-replace-loader')

module.exports = function tokenReplaceWrapper(source, map, meta) {
  const { prefix } = this.getOptions()
  const context = Object.create(this, {
    getOptions: {
      value: () =&gt; ({
        search: /__TOKEN_([a-z]+)__/g,
        replace: (_match, key) =&gt; \`\${prefix}:\${key.toUpperCase()}\`,
      }),
    },
  })
  return stringReplaceLoader.call(context, source, map, meta)
}</code></pre>
<pre data-lang='js title="next.config.js (after)"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.custom.js': {
        loaders: [
          {
            loader: './loaders/token-replace-wrapper.cjs',
            options: { prefix: 'app' },
          },
        ],
      },
    },
  },
}</code></pre>
<p>overriding <code>getOptions</code>는 <code>string-replace-loader</code> 3.x를 포함하여 이.<code>getOptions</code>()를 통해 옵션을 읽는 loaders를 위해 작동합니다. 이.<code>query</code>를 직접 읽는 이전 장전기는 또한 delegated 상황에 Query overridden를 필요로 합니다. Omit <code>as: '*.js'</code> 입력이 이미 자바스크립트가 되면 filename-sensitive 규칙이 intact에 남아 있다. 로더에 위임 할 때, 전체 계약을 보존 : 내보내기 module.exports.raw = 진실은 바이너리 버퍼, 운송 소스,지도 및 메타를 기대하면, 현재 호출 및 피치 기능을 유지하고,이.addDependency (...)와 래퍼를 읽는 모든 돕는 파일을 등록하십시오.</p>
<h3 id="stub-nodejs-only-modules-in-the-browser">브라우저의 Stub Node.js-only 모듈</h3>
<p>의존도가 사용되는 브라우저 코드 경로에 <code>fs</code>과 같은 Node.js 내장을 참조하면 서버 전용 코드에 의존성을 이동하십시오. 여러분의 욕구를 유지해야 하는 경우, <code>turbopack.resolveAlias</code>의 브라우저 컨디셔널 엔트리를 사용하므로 서버 코드는 실제 노드 모듈을 유지한다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      // Next.js 16.4+: resolves to an empty stub in browser bundles only
      fs: { browser: false },
      // On Next.js 16.0–16.3, point to a local empty file instead:
      // fs: { browser: './lib/empty.js' },
    },
  },
}</code></pre>
<h3 id="svg-components-and-url-imports">SVG 컴포넌트와 URL 가져오기</h3>
<p>웹팩 구성이 정규 SVG 가져오기 SVGR 및 <code>?url</code> 가져오기 자산 규칙을 사용한다면, Next.js 16.2 또는 나중에 모두 가져 오기 양식을 유지할 수 있습니다. <code>@svgr/webpack</code>를 설치하고 상호 전용 조건으로 두 개의 가져 오기 양식을 일치시킵니다. 이 예제는 <code>src/icons</code>의 SVGs에 대한 규칙을 갖는다. glob이 <code>/</code>를 포함했기 때문에 다음 <code>./</code> 프로젝트 디렉터리와 상대.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      './src/icons/**/*.svg': [
        {
          condition: { query: '?url' },
          type: 'asset',
        },
        {
          condition: { not: { query: '?url' } },
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      ],
    },
  },
}

export default nextConfig</code></pre>
<p><code>src/</code>의 <code>import Logo from './icons/logo.svg'</code>은 React 컴포넌트를 생성하고 <code>import logoUrl from './icons/logo.svg?url'</code>는 URL 문자열을 생성합니다. 쿼리 조건은 정확히 <code>?url</code> 일치합니다. 이전 규칙도 일치 멀티 파라미터 쿼리를하면 일반 표현과 행동을 보존할 수 있습니다. TypeScript 선언을 모두 가져와서 업데이트하십시오.</p>
<h3 id="migrate-a-service-worker">서비스 작업자를 마이그레이션</h3>
<p>Next.js 16.3 이상에서 Turbopack은 기존의 서비스 작업자를 직접 컴파일하고 번들할 수 있습니다. 클라이언트 측 부호에 등록을 이동하고 <code>new URL(..., import.meta.url)</code>에 있는 정체되는 상대적인 경로를 통과하십시오. 이 예제는 앱이 원래 루트에서 제공되며 노동자 소스는 등록 모듈 옆에 있습니다.</p>
<pre data-lang='js title="app/register-service-worker.js"'><code>export async function registerServiceWorker() {
  return navigator.serviceWorker.register(
    new URL('./service-worker.js', import.meta.url),
    { scope: '/' }
  )
}</code></pre>
<p>브라우저에서 <code>registerServiceWorker()</code>을 호출합니다. 앱이 <code>basePath</code>를 사용한다면, Turbopack은 <code>basePath</code>를 사용하여 <code>scope</code>를 자동으로 접두사하므로 <code>scope: '/'</code>를 <code>basePath</code>를 반복하는 <code>'/shop/'</code>와 같은 앱-리니셜 경로를 유지하십시오. Turbopack은 <code>/_next/static/service-worker/</code>에서 <code>scope</code>-derived 파일명과 함께 컴파일된 작업자를 방출하고 Next.js는 <code>Service-Worker-Allowed</code> 헤더를 자동으로 추가합니다. 사용자 정의 호스팅 또는 CDN을 통해 정적 자산을 제공하면 배포 된 응답이 <code>Service-Worker-Allowed</code>을 보존한다는 것을 확인합니다. <code>new URL(...)</code>을 생성한 URL로 바꿔쓰기 때문에 <code>/sw.js</code>와 같은 고정 URL이 <a href="#/docs/app/api-reference/file-conventions/public-folder">public/</a>로 스크립트를 구축해야 하며 <code>navigator.serviceWorker.register('/sw.js')</code>과 문자열 URL을 직접 등록해야 합니다. <code>public/</code>의 파일 또한 <code>basePath</code> 아래에서 제공되므로, <code>/sw.js</code>의 기원 루트는 별도의 라우팅 또는 호스팅을 요구합니다. 전체 설정 세부 사항에 대한 Progressive Web Apps 가이드를 참조하십시오. <a href="#/docs/app/guides/progressive-web-apps">↗ Progressive Web Apps guide</a></p>
<p>웹팩 플러그인이 생성된 경우, 미리 캐시를 삽입하거나, 작업자 또는 별도의 생성 단계에서 동작을 유지하십시오. Workbox를 사용하면 <code>generateSW</code> 또는 <code>injectManifest</code>를 파일에 배포 된 앱이 제공됩니다. 정의가 해시드 빌드 자산을 포함하면 그 자산이 존재하고 그 등록 URL에서 결과를 게시 한 근로자를 생성합니다.</p>
<p>브라우저의 서비스 작업 도구를 사용하여 배포 된 작업자 스크립트 및 범위를 검증합니다. 앱 precaches 자산이 있다면, 첫 번째 방문, 오프라인 탐색 및 이전 배포에서 업데이트를 테스트하십시오.</p>
<h3 id="keep-source-map-uploads-in-the-production-build">source map 을 유지하여 생산 빌드에서 업로드</h3>
<p>일부 타사 모니터링 서비스는 이미 Turbopack 통합을 제공합니다. 계속하기 전에 공급자의 docs를 확인하십시오.</p>
<p>사용자 정의 업로드를 위해, 컴파일 출력만 필요로 하는 경우에 <a href="#/docs/architecture/nextjs-compiler#runafterproductioncompile">compiler.runAfterProductionCompile</a>를 사용하십시오. 성공적인 빌드 후만 실행해야 하는 경우 <code>next build</code> 후 업로드기를 실행하거나 나중에 출력에 따라 달라집니다. 업로드 워크플로우는 맵과 빌드 또는 디버그 식별자를 모두 필요로 하며, <code>turbopack.debugIds: true</code>를 통해 사용되며, 해당 공급자는 코드를 배포하기 위해 사용하도록 합니다.</p>
<p>배포된 빌드에서 테스트 오류가 예상된 소스 파일과 공급자의 라인에 해결되도록 검증합니다. 지도가 개인 업로드를 위해 예정된 경우, 배포된 공공 자산에서 부재되는 것을 확인 합니다. <code>productionBrowserSourceMaps</code>은 생산 브라우저 맵의 공개 서빙을 가능하게 합니다.</p>
<h2 id="custom-webpack-loaders">사용자 정의 웹팩 로더</h2>
<p>Loader 구현 및 호출 사이트를 읽으십시오. Loader가 모듈에 소스 파일을 변환하고 지원되는 Loader API를 사용하여 <code>turbopack.rules</code>에서 재사용하십시오. CommonJS config에서 <code>require.resolve('./path/to/loader.cjs')</code>를 가진 로컬 로더를 참조하세요. 옵션을 직렬화, 로더 체인을 보존하고, <code>as</code> 또는, Next.js 16.2+, <code>type</code>의 지원 모듈 유형에 대한 결과를 선언합니다.</p>
<ul>
<li><code>as: '*.js'</code>는 경로가 변경될 때 출력 및 재 실행 일치 JS 규칙을 변경합니다. 패키지.json의 <code>"type": "module"</code>을 가진 프로젝트에서 <code>module.exports</code>를 통해 CommonJS를 방출하는 로더는 대신 '*.cjs'로 사용해야 합니다. Turbopack은 ESM으로 출력을 치료하지 않으며 누락된 기본 내보내기 오류가 실패합니다.</li>
<li>Omit <code>as</code> 파일이 이미 JavaScript 또는 TypeScript이고 Loader는 <code>as</code> JSX 파일명에 따라 원래 파일명에 따라 달라집니다.</li>
<li><code>type: 'ecmascript'</code>은 추가 규칙을 다시 실행하지 않고 16.2 +에서 JavaScript를 직접 선택합니다. 동일한 규칙에 <code>as</code> 및 <code>type</code>을 결합하지 마십시오.</li>
<li>Inline import 속성은 imports만 특별한 핸들링을 필요로 할 때 글로벌 규칙을 대체할 수 있습니다. 16.2+에서 <code>with { turbopackLoader: '...', turbopackAs: '*.js' }</code>을 사용하여 가져오기 당 로더를 실행하거나, 16.6+에서 독립 <code>with { turbopackModuleType: 'text' }</code> / <code>with { turbopackAs: '*.js' }</code>를 실행하여 로더없이 단일 가져오기을 오버라이드합니다. 독립 <code>turbopackModuleType</code> 우회는 <code>turbopack.rules</code>를 형성하고 그 가져오기을 위해 내장 된 취급합니다.</li>
</ul>
<p>작은 파일의 작은 세트에 모든 로더 규칙을 적용하십시오. Webpack 로더는 파일 검사를 포함한 웹팩보다 Turbopack에 파일당 훨씬 더 많은 비용이 들며 변경되지 않습니다. 일찍 베일이 싼 것이 webpack이지만 Turbopack 빌드를 느리게 할 수 있습니다. 좁아진 글브와 조건을 사용하여, 일반적으로 {을 포함하지 않는: 'foreign' }는 <code>node_modules</code>를 건너뛰기: <a href="#/docs/app/api-reference/config/next-config-js/turbopack#advanced-webpack-loader-conditions">↗ condition</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.md': {
        condition: { not: 'foreign' },
        loaders: [require.resolve('./loaders/markdown-loader.cjs')],
        as: '*.js',
      },
    },
  },
}</code></pre>
<p>Loader가 읽을 수 있는지 확인하고 그 파일이 개발에서 변경 될 때 어떻게 발생합니다. 의존성 추적 및 실행 신선도는 별도의 문제입니다. <code>this.addDependency(file)</code> 트리거를 구성 또는 돕기 파일 변경 때 다시 구축하지만, 래퍼가 도움이 필요한 경우, Node의 모듈 캐시는 스테이플 모듈을 반환하거나 이후 실행에 우회하지 않는 한. <code>this.emitFile</code> 또는 <code>this.loadModule</code>를 호출하면 작업이 앱 가져오기를 생성하는 사전 빌드 단계로 이동할 수 있는지 검토하십시오. 옵션으로 <code>this.importModule</code>를 호출하거나 <code>this.fs</code>을 사용한다면, 설치 된 릴리스에 대한 지원된 하위 세트를 확인하십시오. <code>this.fs.stat</code> 및 로더 <code>utils</code> 지원은 16.5에 추가되었습니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#missing-webpack-loader-features">↗ supported subset</a></p>
<h2 id="custom-webpack-plugins">Custom webpack 플러그인</h2>
<p>Turbopack은 webpack 플러그인 API를 지원하지 않지만 대부분의 플러그인 사용 사례는 다른 수단으로 덮을 수 있습니다. 플러그인 <code>apply(compiler)</code> 방법을 읽고 Hooks를 추적합니다. 플러그인이 읽는 것을 기록, 그것이 생성하는 것, 및 앱이나 배포가 결과가 필요할 때.</p>
<ul>
<li>Per-file 변환. 변환이 각 소스 파일에 독립적으로 실행될 수 있을 때 지원되는 로더를 사용합니다.</li>
<li>모듈 또는 정적 파일 생성. 입력이 전면을 사용할 수 있는 경우 <code>next dev</code> 및 <code>next build</code> 이전에 생성. 입력이 개발에서 변경할 수 있는 경우, watcher를 실행하거나 변경에 재생할 수 있습니다.</li>
<li>보조 항목 포인트 또는 출력. 독립적 인 브라우저 스크립트, 모듈 연맹 원격 또는 다른 <code>build</code> artifacts는 다음을 mutate하지 않는 것입니다. JS의 자신의 모듈 그래프는 별도의 <code>build</code>를 유지하고 <code>dev</code>, <code>build</code> 및 CI 스크립트로 유선 된 단계를 시청하십시오. 보조 단계가 웹팩을 유지했을 때 명시하십시오. Next.js 자체를 Turbopack으로 이동하여 보조 아트팩 <code>build</code>를 분리하는 동안 보조 작업자가 하이브리드 툴체인 워크플로우이며, 기본 Turbopack 플러그인 지원이 아닙니다.</li>
<li>보고 또는 산출 가공. 컴파일된 artifacts만 필요로 하는 작업에 대해서는 <a href="#/docs/architecture/nextjs-compiler#runafterproductioncompile">compiler.runAfterProductionCompile</a> 또는 <code>next build</code> 이후 스크립트를 고려합니다. 컴파일러 후크는 타입 검사 및 정적 페이지 생성 마감 전에 실행됩니다. 작업이 성공적인 빌드를 기다릴 때 포스트 빌드 스크립트를 사용하거나 그 후 출력을 필요로한다.</li>
<li>모듈 그래프 또는 펑크로 변경합니다. 지원된 통합 또는 필요한 행동을 제공하는 Next.js 기능에 대해 알아보십시오. 가능한 경우, 표준 ES 모듈 또는 Turbopack의 지원 확장과 함께 작동하는 다른 접근 방식을 고려하십시오.</li>
</ul>
<h2 id="verify-the-migration">마이그레이션</h2>
<p>전달 빌드는 실행 시간 패리티를 증명하지 않습니다. 오래된 웹팩 툴링을 제거하기 전에, 애플리케이션을 종료 확인:</p>
<ol>
<li>모든 모드에서 Turbopack 랜을 확인합니다. <code>next dev</code> 및 <code>next build</code> 로그에서 <code>(Turbopack)</code>을 확인하고 분석, 발전기 및 유형과 같은 사용자 정의 서버 또는 보조 스크립트를 웹팩으로 끌어 들지 않고 작업을 확인합니다.</li>
<li>실제 소비자를 테스트, 뿐만 아니라 성공을 구축. Inspect 렌더링 HTML, 브라우저 하이드레이션, 계산 CSS 스타일, 디디에이션 및 이미지 자산, 및 <code>basePath</code> 및 <code>assetPrefix</code>를 포함한 제공 자산 URL에 대한 실제 HTTP 응답. 앱이 ESM 및 CommonJS를 혼합하면 직접 <code>require()</code> 모양과 ESM <code>import</code>를 확인합니다.</li>
<li>개발에서 라이브 편집을 테스트합니다. 소스 파일, 로더 구성, 가져오기 된 파편 및 포함, 및 로컬 래퍼 돕기 <code>next dev</code>는 stale 캐시 또는 예상치 못한 재시작없이 propagate를 확인하기 위해 실행됩니다. 관련되는 오류 및 복구를 테스트합니다.</li>
<li>패키지 배포 artifact를 테스트합니다. <a href="#/docs/app/api-reference/config/next-config-js/output#automatically-copying-traced-files">output: 'standalone'</a> 또는 사용자 정의 릴리스 모더를 사용한다면, 원래 소스 체크 아웃이 추적 된 실행 자산, 네이티브 애드온을 확인하는 데 액세스 할 수 있는 고립 된 환경에서 조립 된 artifact를 실행하고 근로자는 빌드 타임 경로로 돌아 가지 않습니다.</li>
</ol>
`,
  en: `<p>Turbopack is the default bundler for <code>next dev</code> and <code>next build</code> starting in Next.js 16. All new apps will use Turbopack, but if your existing app uses a custom webpack configuration, this guide will help you update your config files and adopt fast incremental builds and new framework features with Turbopack.</p>
<p>This guide applies to Next.js 16 and later, with both the App Router and Pages Router. Some options may require newer 16.x releases, as noted below.</p>
<h2 id="find-your-webpack-customizations">Find your webpack customizations</h2>
<ul>
<li>Check <code>package.json</code>, CI, and deployment build commands for <code>--webpack</code> flags, as well as auxiliary scripts such as bundle analysis or asset and declaration generation.</li>
<li>Check custom Node.js or Express servers if you have one. Programmatic options like <code>next({ dev, webpack })</code> can select webpack independently of CLI flags.</li>
<li>Read the <code>webpack()</code> callback in <code>next.config.js</code>, <code>next.config.mjs</code>, or <code>next.config.ts</code>. Follow any helpers or config wrappers that add or modify it. A wrapper can add a webpack callback, install <code>enforce: 'pre'</code> or <code>'post'</code> rules, or mutate earlier rules and plugins even when your config object doesn't define one.</li>
<li>For each customization, identify which imports or build options will be affected. Record any conditions based on <code>dev</code>, <code>isServer</code>, or <code>nextRuntime</code>, and check how the application uses the resulting module or asset.</li>
<li>Record baseline behavior with <code>next dev --webpack</code> and <code>next build --webpack</code>, or your existing webpack scripts, before editing so you can distinguish migration regressions from pre-existing issues.</li>
</ul>
<p>If <code>next build</code> reports that it found a webpack configuration, inspect the exported config and its wrappers before removing the callback.</p>
<h2 id="replace-webpack-configuration">Replace webpack configuration</h2>
<p>Turbopack can run most webpack loaders through <a href="#/docs/app/api-reference/turbopack#configuration"><code>turbopack.rules</code></a>. Webpack plugin behavior can often be replicated by Next.js features, Turbopack options, or an updated third-party integration. Turbopack does not support the webpack plugin API.</p>
<h3 id="module-resolution-and-loaders">Module resolution and loaders</h3>
<table>
<thead>
<tr>
<th>Webpack configuration</th>
<th>What it does</th>
<th>Turbopack replacement</th>
<th>How to verify</th>
</tr>
</thead>
<tbody><tr>
<td><code>resolve.alias</code></td>
<td>Remaps a module specifier</td>
<td>Use <code>turbopack.resolveAlias</code>. For local source aliases, use <code>paths</code> in <code>tsconfig.json</code> or <code>jsconfig.json</code>.</td>
<td>Check exact and wildcard matches. Check conditional aliases as well. Bare Turbopack keys match exact specifiers only, so add <code>'@content/*': './content/*'</code> or <code>'@content/': './content/'</code> for subpath imports and keep the bare key if <code>'@content'</code> itself is imported.</td>
</tr>
<tr>
<td><code>resolve.extensions</code></td>
<td>Resolves extensionless imports</td>
<td>Set <code>turbopack.resolveExtensions</code>.</td>
<td>This replaces the default list. Keep the extensions you still need, in the intended priority order.</td>
</tr>
<tr>
<td><code>resolve.fallback: { fs: false }</code></td>
<td>Stubs a Node.js-only module in the browser</td>
<td>Move the dependency to server-only code. If a dependency has an unused browser code path, set <code>resolveAlias: { fs: { browser: false } }</code> in 16.4+ or point <code>browser</code> to an empty module file on earlier 16.x releases.</td>
<td>Do not alias a Node.js module unconditionally if server code still needs it. Check both server execution and the browser route. An empty module cannot supply a Node.js API</td>
</tr>
<tr>
<td><code>ts-loader</code>, <code>swc-loader</code>, <code>esbuild-loader</code>, <code>cache-loader</code>, <code>thread-loader</code></td>
<td>Transpiles JS/TS or speeds up webpack builds</td>
<td>Remove plain transpiler, cache, and thread loaders for standard JS/TS files and use Next.js's built-in compiler and caching. If <code>ts-loader</code> runs a custom TypeScript AST transformer, keep a scoped rule with <code>transpileOnly: true</code>, an absolute string path for <code>getCustomTransformers</code>, and <code>as: '*.js'</code>. Retaining <code>ts-loader@9.x</code> requires Next.js 16.4+ for <code>addBuildDependency</code>; on earlier 16.x releases, use a small local loader calling <code>typescript.transpileModule</code>. Type-aware transformers and project references are not covered.</td>
<td>Do not delete a custom TypeScript transformer assuming built-in type stripping is equivalent. Verify transformed output and confirm ordinary <code>.ts</code>/<code>.tsx</code> files stay on the built-in compiler.</td>
</tr>
<tr>
<td><code>css-loader</code>, <code>style-loader</code>, <code>MiniCssExtractPlugin</code></td>
<td>Loads, injects, or extracts ordinary CSS</td>
<td>Use built-in global CSS and <code>.module.css</code> imports. For CSS Modules with contractual custom <code>localIdentName</code> or <code>exportLocalsConvention</code>, keep a scoped loader adapter.</td>
<td>Check styling and cascade order, especially if you changed CSS Modules naming or ordering. Review <a href="#/docs/app/api-reference/turbopack#unsupported-and-unplanned-features">known CSS Modules differences</a> such as <code>:import</code>/<code>:export</code>, <code>@value</code>, standalone <code>:local</code>/<code>:global</code>, and <code>composes</code> targeting <code>.css</code>.</td>
</tr>
<tr>
<td><code>postcss-loader</code>, Tailwind, Autoprefixer</td>
<td>Processes CSS with PostCSS</td>
<td>Keep plugins in <code>postcss.config.*</code> and remove the webpack loader rule.</td>
<td>Check any options previously passed inline to the loader.</td>
</tr>
<tr>
<td><code>sass-loader</code></td>
<td>Compiles Sass or SCSS</td>
<td>Use built-in Sass support with the Sass package installed. Move supported options to <code>sassOptions</code>.</td>
<td>Remove legacy <code>~</code> prefixes in imports, or alias <code>'~*': '*'</code> in <code>turbopack.resolveAlias</code>. Custom JavaScript functions in <code>sassOptions.functions</code> are not supported. Rewrite pure helpers as Sass <code>@function</code> rules via <code>@use</code> or <code>sassOptions.additionalData</code>.</td>
</tr>
<tr>
<td><code>babel-loader</code></td>
<td>Transforms JavaScript or TypeScript</td>
<td>Use the built-in compiler for standard transforms. On Next.js 16+ Turbopack detects a Babel config automatically. Keep a scoped loader rule if you need to transform files outside the detected Babel setup.</td>
<td>Confirm custom plugins still run where needed. Automatic Babel detection excludes foreign <code>node_modules</code>, while packages in <code>transpilePackages</code> are still included. A manual <code>babel-loader</code> rule emits a warning unless <code>experimental.turbopackUseBuiltinBabel</code> is set to <code>true</code> to silence it or <code>false</code> to disable automatic Babel.</td>
</tr>
<tr>
<td><code>@svgr/webpack</code></td>
<td>Turns SVG imports into React components</td>
<td>Reuse the loader in <code>turbopack.rules</code> with <code>as: '*.js'</code>. See the example below.</td>
<td>Keep URL imports and component imports distinct. Verify their types and runtime values. If you pass a custom <code>template</code> function, move it into a local loader wrapper or SVGR config file.</td>
</tr>
<tr>
<td><code>raw-loader</code>, <code>asset/source</code></td>
<td>Imports file contents as a string</td>
<td>Set <code>type: 'text'</code> on a Turbopack rule (16.4+) or import with <code>with { type: 'text' }</code> (16.3+). On earlier 16.x releases, or when CommonJS <code>require()</code> expects a plain string via <code>esModule: false</code>, keep <code>raw-loader</code> with <code>as: '*.js'</code>. In <code>"type": "module"</code> projects, use <code>as: '*.cjs'</code> for CommonJS output.</td>
<td>Confirm the value matches the expected raw content. <code>type: 'text'</code> is rejected by the config schema before 16.4 and returns <code>{ default: string }</code> to CommonJS <code>require()</code> rather than a plain string.</td>
</tr>
<tr>
<td><code>file-loader</code>, <code>asset/resource</code></td>
<td>Emits a file and imports its URL</td>
<td>Set <code>type: 'asset'</code> on a Turbopack rule (16.2+). When callers already expect a Next.js static image object, keep the built-in image import. If server code returns an asset URL to browsers and the deployment does not serve it publicly, publish the asset through an explicit public path like <code>public/</code> instead.</td>
<td>Verify URL strings and asset requests from both browser and server callers.</td>
</tr>
<tr>
<td><code>url-loader</code>, <code>asset/inline</code>, automatic <code>asset</code> inlining</td>
<td>Produces a data URL, sometimes based on file size</td>
<td>Use an explicit data URL or generate a module that exports it when inlining is required. Use <code>type: 'asset'</code> when a URL is sufficient.</td>
<td>Check the generated URL and any inline size limit</td>
</tr>
<tr>
<td><code>json-loader</code>, <code>node-loader</code></td>
<td>Imports JSON files or native <code>.node</code> addons</td>
<td>Set <code>type: 'json'</code> in 16.4+ for non-<code>.json</code> JSON files, or <code>type: 'bytes'</code> in 16.2+ for <code>Uint8Array</code> binary contents. For native <code>.node</code> addons, load them from a Node-only package listed in <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages"><code>serverExternalPackages</code></a> rather than importing <code>.node</code> files directly.</td>
<td>Verify exports and native addon loading in production builds.</td>
</tr>
<tr>
<td><code>yaml-loader</code>, <code>graphql-tag/loader</code></td>
<td>Compiles documents into JS modules</td>
<td>Reuse the loader in <code>turbopack.rules</code> with <code>as: '*.js'</code>.</td>
<td>Check exports and any secondary imports.</td>
</tr>
<tr>
<td><code>null-loader</code>, <code>ignore-loader</code></td>
<td>Replaces matching modules with empty modules</td>
<td>Prefer <code>resolveAlias: { pkg: false }</code> or <code>resolveAlias: { pkg: { browser: false } }</code> in 16.4+ for specifier-based stubs. For path or condition rules, return <code>export {}</code> from a small loader adapter with <code>as: '*.mjs'</code> so Turbopack emits an empty ES module without a synthetic <code>default</code> export.</td>
<td>Verify <code>Object.keys(ns)</code>, <code>require()</code> return shape, discarded side effects, and that the opposite runtime keeps its original module.</td>
</tr>
<tr>
<td><code>resourceQuery</code>, <code>oneOf</code>, <code>include</code>, <code>exclude</code></td>
<td>Scopes or selects a loader rule</td>
<td>Use path globs and rule conditions. Prefix directory globs with <code>./</code> to match relative to the project directory. Use <code>condition.query</code> for resource queries (16.2+). Turbopack does not support <code>oneOf</code>. Get the same first-match behavior by making rule conditions mutually exclusive, since matching rules run in order until the module type is determined.</td>
<td>Check that Turbopack runs all expected rules. Preserve scope, order, and fallback behavior. Use a <code>RegExp</code> for <code>condition.query</code> when matching multi-parameter queries.</td>
</tr>
<tr>
<td><code>require.context</code>, <code>import.meta.webpackContext</code>, <code>ContextReplacementPlugin</code></td>
<td>Discovers modules from a directory dynamically</td>
<td>Static literal and regex <code>require.context</code> calls already work in Turbopack, excluding webpack's 4th <code>mode</code> argument. Prefer <a href="#/docs/app/api-reference/turbopack#importmetaglob"><code>import.meta.glob</code></a> in 16.3+, using <code>{ eager: true }</code> for synchronous loading. Use a generated import registry with a dev watcher when native discovery is unavailable or cannot preserve the contract, such as <code>ContextReplacementPlugin</code> or custom filtering.</td>
<td>Verify additions, removals, renames, excluded files, and duplicate basenames in both server and browser bundles.</td>
</tr>
<tr>
<td><code>TsConfigPathsPlugin</code></td>
<td>Reads TypeScript path aliases</td>
<td>Remove the plugin. Next.js reads <code>paths</code> and <code>baseUrl</code> automatically.</td>
<td>Check aliased imports in the app.</td>
</tr>
</tbody></table>
<p>See the <a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack configuration reference</a> for <a href="#/docs/app/api-reference/config/next-config-js/turbopack#advanced-webpack-loader-conditions">rule conditions</a>, <a href="#/docs/app/api-reference/config/next-config-js/turbopack#module-types">module types</a>, <a href="#/docs/app/api-reference/config/next-config-js/turbopack#inline-loader-configuration-with-import-attributes">inline import attributes</a>, and <a href="#/docs/app/api-reference/config/next-config-js/turbopack#missing-webpack-loader-features">loader API compatibility</a>.</p>
<h3 id="plugins-and-build-behavior">Plugins and build behavior</h3>
<table>
<thead>
<tr>
<th>Webpack plugin</th>
<th>What it does</th>
<th>Turbopack replacement</th>
<th>How to verify</th>
</tr>
</thead>
<tbody><tr>
<td><code>DefinePlugin</code></td>
<td>Replaces constants at compile time</td>
<td>Use <a href="#/docs/architecture/nextjs-compiler#define-replacing-variables-during-build"><code>compiler.define</code></a> for literal values or <code>compiler.defineServer</code> for server-only literals. For environment variables, use <a href="#/docs/app/guides/environment-variables">Next.js environment variables</a>.</td>
<td>Remove <code>JSON.stringify(...)</code> wrappers from <code>DefinePlugin</code> strings because <code>compiler.define</code> takes literal values and pre-stringified values become double-quoted at runtime. Check the literal values in compiled output. Confirm that server-only values are not substituted on the client</td>
</tr>
<tr>
<td><code>EnvironmentPlugin</code>, <code>dotenv-webpack</code></td>
<td>Loads or inlines environment variables</td>
<td>Use <a href="#/docs/app/guides/environment-variables">Next.js environment variables</a>. Set defaults explicitly and use <code>NEXT_PUBLIC_</code> for values intended for the browser.</td>
<td>Check defaults, required variables, and whether values are read at build time or runtime.</td>
</tr>
<tr>
<td><code>ProvidePlugin</code></td>
<td>Injects imports for free identifiers</td>
<td>Add explicit imports where the identifiers are used.</td>
<td>Check whether the dependency is injected in browser code.</td>
</tr>
<tr>
<td><code>NormalModuleReplacementPlugin</code></td>
<td>Redirects module requests</td>
<td>Use <code>turbopack.resolveAlias</code> for simple request substitutions. Move context-dependent replacements into explicit imports or package entry points where possible.</td>
<td>Check which requests are replaced, including any browser-specific behavior.</td>
</tr>
<tr>
<td><code>webpack-node-externals</code> or package entries in <code>externals</code></td>
<td>Leaves a dependency out of the server bundle</td>
<td>Use <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages"><code>serverExternalPackages</code></a> for named Node.js server packages.</td>
<td>Check runtime resolution in the deployed app.</td>
</tr>
<tr>
<td><code>next-transpile-modules</code> or custom transpilation rules for workspace packages</td>
<td>Transpiles and bundles dependencies</td>
<td>Use <a href="#/docs/app/api-reference/config/next-config-js/transpilePackages"><code>transpilePackages</code></a>. Check <a href="#/docs/app/api-reference/config/next-config-js/turbopack#root-directory"><code>turbopack.root</code></a> if imports reach beyond the detected root.</td>
<td>Build from the same app directory and workspace layout used in CI.</td>
</tr>
<tr>
<td><code>webpack-bundle-analyzer</code>, <code>@next/bundle-analyzer</code></td>
<td>Inspects bundle contents and sizes</td>
<td>Use the <a href="#/docs/app/guides/package-bundling#nextjs-bundle-analyzer">Next.js Bundle Analyzer</a>. Use <code>next analyze</code> or <code>next build --analyze</code> on version 16.4 or newer. Earlier v16 releases expose <code>next experimental-analyze</code>.</td>
<td>Update CI commands and check that the reports are generated.</td>
</tr>
<tr>
<td>Custom service worker compilation or <code>childCompiler</code> setup</td>
<td>Bundles an app-owned service worker</td>
<td>Register the source with <code>navigator.serviceWorker.register(new URL('./service-worker.js', import.meta.url), { scope: '/' })</code>. If a fixed URL like <code>/sw.js</code> is required, build the script into <code>public/</code> and register its string URL directly. See <a href="#/docs/app/guides/migrating/turbopack#migrate-a-service-worker">Migrate a service worker</a>.</td>
<td>Check the worker script URL, response headers, effective scope, and any existing registrations that need to update.</td>
</tr>
<tr>
<td><code>workbox-webpack-plugin</code> (<code>GenerateSW</code>, <code>InjectManifest</code>), Workbox-based <code>next-pwa</code> setups</td>
<td>Generates a worker or injects a precache manifest</td>
<td>Use native worker bundling for an app-owned worker. If you depend on Workbox generation or manifest injection, use <a href="https://developer.chrome.com/docs/workbox/precaching-with-workbox">a separate Workbox build step</a> with the assets it needs.</td>
<td>Check precache URLs and revisions, offline navigations, and behavior after deploying a new build.</td>
</tr>
<tr>
<td><code>@sentry/webpack-plugin</code> used for source maps</td>
<td>Uploads source maps to Sentry</td>
<td>Use <a href="https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/#add-readable-stack-traces-with-source-maps"><code>@sentry/nextjs</code> and <code>withSentryConfig</code></a>. The SDK uses Next.js's post-compilation hook by default with Turbopack.</td>
<td>Confirm upload logs in CI and readable stack traces from the deployed client and server.</td>
</tr>
<tr>
<td><code>SourceMapDevToolPlugin</code> or <code>devtool</code> for production browser maps</td>
<td>Generates browser source maps</td>
<td>Use <a href="#/docs/app/api-reference/config/next-config-js/productionBrowserSourceMaps"><code>productionBrowserSourceMaps</code></a> if the maps should be served publicly. For private uploads, use your provider's integration or the workflow below.</td>
<td>Check map visibility, coverage, and whether a separate upload is required.</td>
</tr>
<tr>
<td><code>ESLintWebpackPlugin</code></td>
<td>Lints files during compilation</td>
<td>Run the <a href="#/docs/app/api-reference/config/eslint">ESLint CLI</a> as a separate CI or package script. Run it in watch mode via your existing lint tooling if you need feedback during development.</td>
<td>Confirm that the same rules are applied to the same sets of files</td>
</tr>
<tr>
<td><code>ForkTsCheckerWebpackPlugin</code></td>
<td>Runs TypeScript checks alongside compilation</td>
<td>Use Next.js's <a href="#/docs/app/api-reference/config/next-config-js/typescript">production type checking</a>. If lint or type checks run separately in CI, keep the relevant checks there.</td>
<td>Check that a deliberate type error fails the intended command.</td>
</tr>
<tr>
<td><code>@next/mdx</code> with imported remark or rehype plugins</td>
<td>Compiles MDX and applies content transforms</td>
<td>Keep <code>@next/mdx</code> and <a href="#/docs/app/guides/mdx#using-plugins-with-turbopack">configure plugins by package name</a>, using serializable options. When plugins require functions or callbacks, replace the <code>withMDX</code> rule for those files with a local loader module that runs MDX compilation.</td>
<td>Render a page that exercises each plugin. Inline plugin functions may need a different integration.</td>
</tr>
<tr>
<td><code>CopyWebpackPlugin</code></td>
<td>Copies standalone files into the output</td>
<td>Put files served at fixed application URLs in <a href="#/docs/app/api-reference/file-conventions/public-folder"><code>public/</code></a>, or copy generated files there before the build.</td>
<td>Check the deployed URLs and any versioning or cache behavior the copy step provided.</td>
</tr>
<tr>
<td><code>webpack-virtual-modules</code></td>
<td>Makes generated modules available to imports</td>
<td>Generate modules on disk before <code>next dev</code> or <code>next build</code> when the inputs are available up front. Regenerate when inputs change in development.</td>
<td>Check imports from a clean checkout and confirm generated changes appear during development.</td>
</tr>
<tr>
<td>CSS-in-JS webpack plugins like WyW-in-JS or Linaria</td>
<td>Extracts static CSS from JS modules</td>
<td>Check for a maintained Next.js and Turbopack adapter like <code>@wyw-in-js/nextjs</code>, which uses distinct Turbopack options, rather than copying webpack wiring directly.</td>
<td>Verify both generated class names and actual computed browser styles before and after source edits.</td>
</tr>
<tr>
<td><code>optimization.splitChunks</code>, custom minimizers</td>
<td>Controls chunking or minification</td>
<td>Start with Turbopack defaults and measure bundle behavior. For a specific production JavaScript chunking issue, see <a href="#/docs/app/api-reference/config/next-config-js/turbopackChunking">experimental chunking options</a>.</td>
<td>Compare route-level size and loading behavior. Review external consumers that depend on specific filenames or chunk boundaries.</td>
</tr>
</tbody></table>
<h2 id="examples">Examples</h2>
<h3 id="migrate-a-config-with-a-loader-an-alias-and-a-bundle-analyzer">Migrate a config with a loader, an alias, and a bundle analyzer</h3>
<p>This app imports <code>src/home.banner</code> as a string, imports a title formatter as <code>app-title</code>, and uses a config wrapper for bundle analysis.</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('node:path')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.alias['app-title'] = path.resolve(
      __dirname,
      'src/format-title.js'
    )

    config.module.rules.push({
      test: /\\.banner$/,
      include: path.resolve(__dirname, 'src'),
      use: [require.resolve('./loaders/banner-loader.cjs')],
    })

    return config
  },
}

module.exports = withBundleAnalyzer(nextConfig)</code></pre>
<p>The custom <code>.banner</code> loader takes the file contents, trims surrounding whitespace, and returns a JS module with a default export. It only needs the source passed to it by the loader runner.</p>
<pre data-lang='js title="loaders/banner-loader.cjs"'><code>module.exports = function bannerLoader(source) {
  return \`export default \${JSON.stringify(source.trim())}\`
}</code></pre>
<p>This loader works as-is in Turbopack, so it doesn't need to change. To update the rest of the config, move the alias to <code>turbopack.resolveAlias</code> and register the loader as a rule whose glob matches the same files as the old <code>test</code> and <code>include</code>. Directory globs match relative to the project directory with a leading <code>./</code>, so use <code>'./src/**/*.banner'</code>. Add <code>as: '*.js'</code> to tell Turbopack to treat the loader output as JavaScript. Remove the analyzer wrapper and uninstall <code>@next/bundle-analyzer</code>. When you need a report, run <code>next analyze</code> (or <code>next experimental-analyze</code> before 16.4) instead. See the <a href="#/docs/app/guides/package-bundling#nextjs-bundle-analyzer">Next.js Bundle Analyzer</a> guide.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    resolveAlias: {
      'app-title': './src/format-title.js',
    },
    rules: {
      './src/**/*.banner': {
        loaders: [require.resolve('./loaders/banner-loader.cjs')],
        as: '*.js',
      },
    },
  },
}

module.exports = nextConfig</code></pre>
<p>With a <code>src/home.banner</code> file containing <code>Hello from Next.js</code>, the following page should render <code>HELLO FROM NEXT.JS</code> under either bundler.</p>
<pre data-lang='js title="src/format-title.js"'><code>export default function formatTitle(title) {
  return title.toUpperCase()
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import formatTitle from 'app-title'
import banner from '../src/home.banner'

export default function Page() {
  return &lt;h1&gt;{formatTitle(banner)}&lt;/h1&gt;
}</code></pre>
<p>After these changes, you can remove any remaining <code>--webpack</code> flags from your <code>package.json</code> scripts. When you run <code>next dev</code> or <code>next build</code> you should see <code>(Turbopack)</code> at the beginning of your logs.</p>
<pre data-lang='bash title="Terminal"'><code>&gt; next dev

▲ Next.js 16.5.1 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://192.168.0.11:3000
✓ Ready in 122ms
✓ Running next.config.js took 43ms
- Cache Components enabled
- Partial Prefetching enabled</code></pre>
<h3 id="replace-defineplugin-constants-with-compilerdefine">Replace <code>DefinePlugin</code> constants with <code>compiler.define</code></h3>
<p>Webpack's <code>DefinePlugin</code> expects strings containing raw JavaScript expressions, so string values are usually wrapped in <code>JSON.stringify(...)</code>. Next.js's <code>compiler.define</code> and <code>compiler.defineServer</code> expect literal values directly, so keeping <code>JSON.stringify(...)</code> will silently double-quote strings at runtime. Number and boolean values are supported starting in Next.js 16.2.4, while earlier 16.x config schemas accept strings only.</p>
<pre data-lang='js title="next.config.js (before)"'><code>module.exports = {
  webpack(config, { webpack }) {
    config.plugins.push(
      new webpack.DefinePlugin({
        __APP_VERSION__: JSON.stringify('1.4.0'),
        'process.env.RELEASE_CHANNEL': JSON.stringify('stable'),
        __MAX_ITEMS__: 25,
      })
    )
    return config
  },
}</code></pre>
<pre data-lang='js title="next.config.js (after)"'><code>module.exports = {
  compiler: {
    define: {
      __APP_VERSION__: '1.4.0',
      'process.env.RELEASE_CHANNEL': 'stable',
      __MAX_ITEMS__: 25,
    },
  },
}</code></pre>
<p>Use <code>compiler.defineServer</code> for constants that should only be replaced in server and edge bundles. Verify both the values and their runtime JavaScript types, such as <code>typeof __MAX_ITEMS__ === 'number'</code>, in server and browser consumers.</p>
<h3 id="move-non-serializable-loader-options-into-a-local-wrapper">Move non-serializable loader options into a local wrapper</h3>
<p>Turbopack validates loader options with a strict JSON round-trip check. Functions, regular expressions, class or plugin instances, <code>Date</code>, <code>Map</code>, <code>Set</code>, <code>BigInt</code>, and explicit <code>undefined</code> property values all fail, including when nested inside plugin option tuples like <code>['my-plugin', { callback }]</code>.</p>
<p>If the tool supports an executable config file or module-path string like <code>.svgrrc.js</code>, <code>postcss.config.js</code>, <code>babel.config.js</code>, or <code>ts-loader</code>'s <code>getCustomTransformers</code> path, move the non-serializable options there. Otherwise, pass only serializable values from <code>next.config.*</code> and construct the executable options inside a local <code>.cjs</code> loader wrapper that delegates to the published loader using its original option contract.</p>
<pre data-lang='js title="next.config.js (before)"'><code>module.exports = {
  webpack(config) {
    config.module.rules.push({
      test: /\\.custom\\.js$/,
      use: [
        {
          loader: 'string-replace-loader',
          options: {
            search: /__TOKEN_([a-z]+)__/g,
            replace: (_match, key) =&gt; \`app:\${key.toUpperCase()}\`,
          },
        },
      ],
    })
    return config
  },
}</code></pre>
<pre data-lang='js title="loaders/token-replace-wrapper.cjs"'><code>const stringReplaceLoader = require('string-replace-loader')

module.exports = function tokenReplaceWrapper(source, map, meta) {
  const { prefix } = this.getOptions()
  const context = Object.create(this, {
    getOptions: {
      value: () =&gt; ({
        search: /__TOKEN_([a-z]+)__/g,
        replace: (_match, key) =&gt; \`\${prefix}:\${key.toUpperCase()}\`,
      }),
    },
  })
  return stringReplaceLoader.call(context, source, map, meta)
}</code></pre>
<pre data-lang='js title="next.config.js (after)"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.custom.js': {
        loaders: [
          {
            loader: './loaders/token-replace-wrapper.cjs',
            options: { prefix: 'app' },
          },
        ],
      },
    },
  },
}</code></pre>
<p>Overriding <code>getOptions</code> works for loaders that read options via <code>this.getOptions()</code>, including <code>string-replace-loader</code> 3.x. Older loaders that read <code>this.query</code> directly also need <code>query</code> overridden on the delegated context. Omit <code>as: '*.js'</code> when the input is already JavaScript so filename-sensitive rules stay intact. When delegating to a loader, preserve its full contract: export <code>module.exports.raw = true</code> if it expects a binary <code>Buffer</code>, forward <code>source</code>, <code>map</code>, and <code>meta</code>, keep async callbacks and pitch functions when present, and register any helper files the wrapper reads with <code>this.addDependency(...)</code>.</p>
<h3 id="stub-nodejs-only-modules-in-the-browser">Stub Node.js-only modules in the browser</h3>
<p>When a dependency references a Node.js built-in like <code>fs</code> on an unused browser code path, prefer moving the dependency to server-only code. If you need to preserve the stub, use a browser-conditional entry in <code>turbopack.resolveAlias</code> so server code keeps the real Node module.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      // Next.js 16.4+: resolves to an empty stub in browser bundles only
      fs: { browser: false },
      // On Next.js 16.0–16.3, point to a local empty file instead:
      // fs: { browser: './lib/empty.js' },
    },
  },
}</code></pre>
<h3 id="svg-components-and-url-imports">SVG components and URL imports</h3>
<p>If your webpack config used SVGR for ordinary SVG imports and an asset rule for <code>?url</code> imports, you can keep both import forms in Next.js 16.2 or later. Keep <code>@svgr/webpack</code> installed and match the two import forms with mutually exclusive conditions. This example scopes the rules to SVGs under <code>src/icons</code>, relative to the Next.js project directory, using a leading <code>./</code> because the glob contains <code>/</code>.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      './src/icons/**/*.svg': [
        {
          condition: { query: '?url' },
          type: 'asset',
        },
        {
          condition: { not: { query: '?url' } },
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      ],
    },
  },
}

export default nextConfig</code></pre>
<p>With these rules, <code>import Logo from './icons/logo.svg'</code> in a file under <code>src/</code> yields a React component, and <code>import logoUrl from './icons/logo.svg?url'</code> yields a URL string. The query condition matches exactly <code>?url</code>. If your previous rule also matched multi-parameter queries, you can preserve that behavior with a regular expression. Keep or update your TypeScript declarations for both import forms.</p>
<h3 id="migrate-a-service-worker">Migrate a service worker</h3>
<p>Turbopack in Next.js 16.3 and beyond can compile and bundle an existing service worker directly from its registration call. Move the registration to client-side code and pass a static relative path in <code>new URL(..., import.meta.url)</code>. This example assumes the app is served at the origin root and the worker source is next to the registration module:</p>
<pre data-lang='js title="app/register-service-worker.js"'><code>export async function registerServiceWorker() {
  return navigator.serviceWorker.register(
    new URL('./service-worker.js', import.meta.url),
    { scope: '/' }
  )
}</code></pre>
<p>Call <code>registerServiceWorker()</code> in the browser. If the app uses a <code>basePath</code>, Turbopack automatically prefixes <code>scope</code> with <code>basePath</code>, so keep <code>scope: '/'</code> for the app root or an app-relative path such as <code>'/shop/'</code> rather than repeating <code>basePath</code>. Turbopack emits the compiled worker under <code>/_next/static/service-worker/</code> with a scope-derived filename, and Next.js adds the <code>Service-Worker-Allowed</code> header automatically. If you serve static assets through custom hosting or a CDN, confirm that the deployed response preserves <code>Service-Worker-Allowed</code>. Because native bundling rewrites <code>new URL(...)</code> to a generated URL, apps that require a fixed URL such as <code>/sw.js</code> should build the script into <a href="#/docs/app/api-reference/file-conventions/public-folder"><code>public/</code></a> and register the string URL directly with <code>navigator.serviceWorker.register('/sw.js')</code>. Files in <code>public/</code> are also served under <code>basePath</code>, so an origin-root <code>/sw.js</code> requires separate routing or hosting. See the <a href="#/docs/app/guides/progressive-web-apps">Progressive Web Apps guide</a> for full setup details.</p>
<p>If your webpack plugin generated the worker or inserted a precache manifest, keep that behavior in the worker or in a separate generation step. With Workbox, run <code>generateSW</code> or <code>injectManifest</code> against the files the deployed app will serve. If the manifest includes hashed build assets, generate it after those assets exist and publish the resulting worker at its registration URL.</p>
<p>Verify the deployed worker script and scope using the browser's service worker tools. If the app precaches assets, test a first visit, offline navigation, and an update from the previous deployment.</p>
<h3 id="keep-source-map-uploads-in-the-production-build">Keep source map uploads in the production build</h3>
<p>Some third-party monitoring services already provide Turbopack integrations. Check your provider's docs before you continue.</p>
<p>For a custom uploader, use <a href="#/docs/architecture/nextjs-compiler#runafterproductioncompile"><code>compiler.runAfterProductionCompile</code></a> if you only need compilation outputs. Run your uploader after <code>next build</code> if it should run only after a successful build or depends on later outputs. The upload workflow needs both the maps and the build or debug identifiers, enabled via <code>turbopack.debugIds: true</code>, that your provider uses to match them to deployed code.</p>
<p>Verify that a test error from the deployed build resolves to the expected source file and line in your provider. If the maps are intended for private upload, also check that they are absent from the deployed public assets. <code>productionBrowserSourceMaps</code> enables public serving of production browser maps.</p>
<h2 id="custom-webpack-loaders">Custom webpack loaders</h2>
<p>Read the loader implementation and its call sites. If the loader transforms a source file into a module and uses supported loader APIs, try reusing it in <code>turbopack.rules</code>. Reference a local loader with <code>require.resolve('./path/to/loader.cjs')</code> in a CommonJS config. Keep options serializable, preserve the loader chain, and declare the result with <code>as</code> or, for supported module types in Next.js 16.2+, <code>type</code>:</p>
<ul>
<li><strong><code>as: '*.js'</code></strong> renames the output and re-runs matching JS rules when the path changes. In a project with <code>"type": "module"</code> in <code>package.json</code>, loaders that emit CommonJS via <code>module.exports</code> should use <strong><code>as: '*.cjs'</code></strong> instead so Turbopack does not treat the output as ESM and fail with missing default export errors.</li>
<li><strong>Omit <code>as</code></strong> when the file is already JavaScript or TypeScript and a loader depends on the original filename, such as JSX filename annotations.</li>
<li><strong><code>type: 'ecmascript'</code></strong> selects JavaScript directly in 16.2+ without re-running further rules. Do not combine <code>as</code> and <code>type</code> on the same rule.</li>
<li><strong>Inline import attributes</strong> can replace global rules when only a handful of imports need special handling. Use <code>with { turbopackLoader: '...', turbopackAs: '*.js' }</code> in 16.2+ to run a loader per import, or standalone <code>with { turbopackModuleType: 'text' }</code> / <code>with { turbopackAs: '*.js' }</code> in 16.6+ to override a single import without a loader. Standalone <code>turbopackModuleType</code> bypasses configured <code>turbopack.rules</code> and built-in handling for that import.</li>
</ul>
<p>Scope every loader rule to the smallest set of files it needs. Webpack loaders cost much more per file in Turbopack than in webpack, including loaders that inspect a file and return it unchanged. A broad rule that bails out early is cheap in webpack but can noticeably slow down Turbopack builds. Use a narrow glob and a <a href="#/docs/app/api-reference/config/next-config-js/turbopack#advanced-webpack-loader-conditions"><code>condition</code></a>, which usually includes <code>{ not: 'foreign' }</code> to skip <code>node_modules</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.md': {
        condition: { not: 'foreign' },
        loaders: [require.resolve('./loaders/markdown-loader.cjs')],
        as: '*.js',
      },
    },
  },
}</code></pre>
<p>Check dependencies the loader reads and what happens when those files change in development. Dependency tracking and execution freshness are separate concerns: calling <code>this.addDependency(file)</code> triggers a rebuild when a config or helper file changes, but if the wrapper <code>require()</code>s that helper, Node's module cache will keep returning the stale module unless you clear or bypass it on subsequent runs. If it calls <code>this.emitFile</code> or <code>this.loadModule</code>, review whether the work can move to a pre-build step that generates files your app imports. If it calls <code>this.importModule</code> with options or uses <code>this.fs</code>, check the <a href="#/docs/app/api-reference/config/next-config-js/turbopack#missing-webpack-loader-features">supported subset</a> for your installed release. Support for <code>this.fs.stat</code> and loader <code>utils</code> was added in 16.5.</p>
<h2 id="custom-webpack-plugins">Custom webpack plugins</h2>
<p>Although Turbopack does not support the webpack plugin API, most plugin use cases can be covered by other means. Read the plugin's <code>apply(compiler)</code> method and trace the hooks it registers. Record what the plugin reads, what it produces, and when the app or deployment needs the result.</p>
<ul>
<li><strong>Per-file transformation.</strong> Use a supported loader when the transformation can run independently for each source file.</li>
<li><strong>Generated modules or static files.</strong> Generate them before <code>next dev</code> and <code>next build</code> if the inputs are available up front. If inputs can change in development, run a watcher or regenerate on change.</li>
<li><strong>Auxiliary entry points or outputs.</strong> For independent browser scripts, Module Federation remotes, or other build artifacts that do not mutate Next.js's own module graph, keep a separate build and watch step wired into your <code>dev</code>, <code>build</code>, and CI scripts. Be explicit when an auxiliary step retains webpack: moving Next.js itself to Turbopack while keeping a separate webpack build for auxiliary artifacts is a hybrid toolchain workflow, not native Turbopack plugin support.</li>
<li><strong>Reporting or output processing.</strong> For work that only needs compiled artifacts, consider <a href="#/docs/architecture/nextjs-compiler#runafterproductioncompile"><code>compiler.runAfterProductionCompile</code></a> or a script after <code>next build</code>. The compiler hook runs before type checking and static page generation finish. Use a post-build script when the task must wait for a successful build or needs those later outputs.</li>
<li><strong>Changes to the module graph or chunks.</strong> Look for a supported integration or a Next.js feature that supplies the needed behavior. If that's not possible, consider a different approach that works with standard ES Modules or Turbopack's supported extensions.</li>
</ul>
<h2 id="verify-the-migration">Verify the migration</h2>
<p>A passing build alone does not prove runtime parity. Before removing old webpack tooling, verify the application end-to-end:</p>
<ol>
<li><strong>Confirm Turbopack ran in every mode.</strong> Check for <code>(Turbopack)</code> in both <code>next dev</code> and <code>next build</code> logs, and verify any custom server or auxiliary scripts such as <code>analyze</code>, generators, and type checks work without falling back to webpack.</li>
<li><strong>Test real consumers, not just build success.</strong> Inspect rendered HTML, browser hydration, computed CSS styles, decoded binary and image assets, and actual HTTP responses for served asset URLs including <code>basePath</code> and <code>assetPrefix</code>. If your app mixes ESM and CommonJS, verify direct <code>require()</code> shapes as well as ESM <code>import</code>.</li>
<li><strong>Test live edits in development.</strong> Modify source files, loader configs, imported fragments and includes, and local wrapper helpers while <code>next dev</code> is running to confirm changes propagate without stale caches or unexpected restarts. Test invalid-input errors and recovery where relevant.</li>
<li><strong>Test the packaged deployment artifact.</strong> If you use <a href="#/docs/app/api-reference/config/next-config-js/output#automatically-copying-traced-files"><code>output: 'standalone'</code></a> or a custom release assembler, run the assembled artifact in an isolated environment where the original source checkout is inaccessible to confirm traced runtime assets, native addons, and workers do not fall back to build-time paths.</li>
</ol>
`
})
