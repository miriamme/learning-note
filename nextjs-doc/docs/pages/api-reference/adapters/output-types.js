registerDocument("/docs/pages/api-reference/adapters/output-types", {
  ko: `<p><code>outputs</code> 객체는 빌드 출력 유형의 배열을 포함합니다:</p>
<ul>
<li><code>outputs.pages</code>: <code>pages/</code> 디렉터리에서 React 페이지</li>
<li><code>outputs.pagesApi</code>: <code>pages/api/</code>에서 API 경로</li>
<li><code>outputs.appPages</code>: <code>app/</code> 디렉터리에서 React 페이지</li>
<li><code>outputs.appRoutes</code>: <code>app/</code>에서 API 및 메타데이터 경로</li>
<li><code>outputs.prerenders</code>: ISR 호환 경로 및 정적 사전 렌더링</li>
<li><code>outputs.staticFiles</code>: 정체되는 자산 및 자동 정적 최적화된 페이지</li>
<li><code>outputs.middleware</code>: Middleware 기능 (현재)</li>
</ul>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>config.output</code>이 <code>'export'</code>로 설정되면 <code>outputs.staticFiles</code> 만 팝업됩니다. 다른 모든 배열 (<code>pages</code>, <code>appPages</code>, <code>pagesApi</code>, <code>appRoutes</code>, <code>prerenders</code>)은 전체 애플리케이션이 정적 파일로 내보내기되기 때문에 빈 것입니다.</p>
</blockquote>
<p><code>runtime: 'edge'</code>과 함께 출력되는 모든 경로의 경우 <code>edgeRuntime</code>는 포함되어 있으며 가장자리 실행 시간에 출력을받은 내장 입력을위한 운수 항목 메타 데이터를 포함합니다. Edge Runtime이 감소한다는 점을 참고하십시오. <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">↗ deprecated</a></p>
<h2 id="pages-outputspages">페이지 (<code>outputs.pages</code>)</h2>
<p><code>pages/</code> 디렉터리의 React 페이지:</p>
<pre data-lang="typescript"><code>{
  type: 'PAGES'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname
  sourcePage: string   // Original source file path in pages/ directory
  runtime: 'nodejs' | 'edge'
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<h2 id="api-routes-outputspagesapi">API 경로 (<code>outputs.pagesApi</code>)</h2>
<p><code>pages/api/</code>의 API 경로:</p>
<pre data-lang="typescript"><code>{
  type: 'PAGES_API'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname
  sourcePage: string   // Original relative source file path
  runtime: 'nodejs' | 'edge'
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<h2 id="app-pages-outputsapppages">앱 페이지 (<code>outputs.appPages</code>)</h2>
<p><code>app/</code> 디렉터리의 React 페이지:</p>
<pre data-lang="typescript"><code>{
  type: 'APP_PAGE'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname. Includes .rsc suffix for RSC routes
  sourcePage: string   // Original relative source file path
  runtime: 'nodejs' | 'edge' // Runtime the route is built for
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<h2 id="app-routes-outputsapproutes">앱 루트 (<code>outputs.appRoutes</code>)</h2>
<p>API 및 메타데이터는 <code>app/</code> 디렉터리에서 경로:</p>
<pre data-lang="typescript"><code>{
  type: 'APP_ROUTE'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname
  sourcePage: string   // Original relative source file path
  runtime: 'nodejs' | 'edge' | 'go' // Runtime the route is built for
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<p>실험 <a href="#/docs/app/api-reference/file-conventions/route-go">route.go</a> 컨벤션, 앱 라우터 Go 핸들러 사용 <code>runtime: 'go'</code>. 컴파일된 HTTP 서버 실행을 위한 기존 <code>filePath</code> 포인트, <code>sourcePage</code>는 Node.js 출력과 동일한 소스-route identity를 유지합니다. 새로운 출력 키가 도입되지 않습니다. 출력을 <code>assets</code>에서 공유 Node.js 실행 시간 파일 포함하지 마십시오.</p>
<p>어댑터 빌드는 각 Go route handler를 하나의 실행할 수 있는 컴파일합니다. 각 이동 핸들러는 여전히 자체 <code>id</code>, <code>pathname</code>, <code>sourcePage</code> 및 <code>config</code>로 출력을 가지고 있지만 모든 Go <code>APP_ROUTE</code> 출력은 동일한 <code>filePath</code>을 공유하고 <code>assets</code> 및 <code>assetsHashes</code>은 동일합니다. 어댑터는 각 Go 출력에 대한 하나의 함수로 실행할 수 있으며 출력별 프로세스를 재사용하거나 각 출력에 대해 패키지를 사용할 수 있습니다. 각 출력의 <code>config.maxDuration</code> 및 <code>config.preferredRegion</code>은 여전히 출력에만 적용됩니다. 기능이 실행 가능한 한 하나의 실행 가능한 또는 이미지를 공유 할 때 출력 당 기능을 배포하는 어댑터는 자체 출력에서 각 기능을 구성합니다. 하나의 함수에서 여러 출력을 제공하는 어댑터는 최대 <code>maxDuration</code> 및 지역과 같은 모든 설정을 선택해야 하며, 각 출력을 허용하거나, 동일한 실행을 실행하는 별도의 함수로 다른 설정으로 그룹 출력을 할 수 있습니다.</p>
<p>Go가 실행 가능한 어댑터와 호환되는 운영 체제 및 아키텍처에 대한 선언 된 자산을 패키지해야하며 <code>PORT</code> 세트로 서버를 시작합니다. 서버는 <code>x-matched-path</code> 헤더에서 각 요청의 출력을 선택하여 프로세스가 하나의 출력을 제공 할 때 사용됩니다. 플랫폼은 routing 결정에서 헤더를 설정하고 전송된 클라이언트의 값을 제거해야 합니다. 그렇지 않으면 클라이언트는 실행할 수 있는 어떤 Go output든지 선택할 수 있었습니다. 페이지와 임신 중 부모는이 실험의 일부가 아닙니다. <a href="#/docs/app/api-reference/adapters/invoking-entrypoints#go-runtime-runtime-go">Invoking Entrypoints</a>를 참조하십시오.</p>
<h2 id="prerenders-outputsprerenders">엑서터 (<code>outputs.prerenders</code>)</h2>
<p>ISR-enabled 경로과 정적 사전 렌더링:</p>
<pre data-lang="typescript"><code>{
  type: 'PRERENDER'
  id: string           // Route identifier
  pathname: string     // URL pathname
  parentOutputId: string  // ID of the source page/route
  groupId: number        // Revalidation group identifier (prerenders with same groupId revalidate together)
  route: string           // Source route matcher aligned with the filesystem route, keeping dynamic segments (e.g. /blog/[slug] for the prerendered path /blog/first)
  routeType?: 'route' | 'fallback' | 'shell' | 'page'  // Kind of canonical response
  response?: 'empty' | 'initial' | 'complete'  // Completeness before request-time work
  compute?: 'blocking' | 'dynamic' | 'resuming' | 'static'  // Request-time compute mode for serving the output
  htmlSize?: number       // Byte size of the prerendered App Router HTML shell
  pprChain?: {
    headers: Record&lt;string, string&gt;  // PPR chain headers (e.g., 'next-resume': '1')
  }
  parentFallbackMode?: false | null | string  // false: no additional paths (fallback: false), null: blocking render, string: path to HTML fallback
  fallback?: {
    filePath: string | undefined  // Path to the fallback file (HTML, JSON, or RSC)
    initialStatus?: number  // Initial status code
    initialHeaders?: Record&lt;string, string | string[]&gt;  // Initial headers
    initialExpiration?: number  // Initial expiration time in seconds
    initialRevalidate?: number | false  // Initial revalidate time in seconds, or false for fully static
    postponedState: string | undefined  // Serialized PPR state used for resuming rendering
  }
  config: {
    allowQuery?: string[]     // Allowed query parameters considered for the cache key
    allowHeader?: string[]    // Allowed headers for ISR
    bypassFor?: Array&lt;RouteHas | { type: 'method'; value: string }&gt;  // Cache bypass conditions
    renderingMode?: 'STATIC' | 'PARTIALLY_STATIC'  // STATIC: fully static, PARTIALLY_STATIC: PPR-enabled
    partialFallback?: boolean  // Serves a partial fallback shell that should be upgraded to a full route in the background
    bypassToken?: string      // Generated token that signals the prerender cache should be bypassed
  }
}</code></pre>
<p><code>config.bypassFor</code> 목록은 <code>RouteHas</code> 조건을 기본적으로 포함합니다. <code>method</code> 조건은 어댑터가 <code>supportsPrerenderMethodBypass</code>를 <a href="#/docs/app/api-reference/adapters/api-reference#getcapabilitiescontext">getCapabilities</a>에 선언하면만 방출됩니다.</p>
<h3 id="prerender-classification">Prerender 분류</h3>
<p><code>routeType</code>, <code>response</code> 및 <code>compute</code>는 사전 렌더링 그룹에서 1 차 <code>response</code>와 풀 루트 앱 라우터 RSC 출력에 함께 방출됩니다. HTML 및 RSC 출력에는 독립적 인 분류가 있습니다. 페이지 라우터 데이터 출력 및 정적 세그먼트-prefetch 출력이이 필드를 오작동합니다. <code>fallback: false</code>과 동적 경로 패턴에 대한 Prerender 출력은 빌드 시간에 사전 렌더링되지 않은 경로가 제공하지 않기 때문에 분류를 omit.</p>
<p><code>routeType</code>는 canonical 응답의 종류를 확인합니다:</p>
<ul>
<li><code>route</code>: 루트 핸들러와 같은 비 UI <code>route</code></li>
<li><code>page</code>: URL이 누락된 prerenderable 매개변수가 없는 <code>page</code></li>
<li><code>shell</code>: URL의 클래스에 가장 특정한 재사용 가능한 페이지 <code>shell</code></li>
<li><code>fallback</code>: 더 prerenderable 모수를 채우기에 의해 전문화될 수 있는 재사용할 수 있는 페이지 응답</li>
</ul>
<p><code>response</code>은 <code>response</code>을 완료하는 방법을 설명합니다. 요청 시간 작업 전에 :</p>
<ul>
<li><code>empty</code>: 초기 페이지 응답은 제공될 수 없습니다</li>
<li><code>initial</code>: <code>initial</code> 응답은 제공 될 수 있지만 완료된 페이지 UI가 아닙니다. 실제로, 이것은 부분적으로 사전 렌더링할 수 있는 UI 경로에만 적용됩니다.</li>
<li><code>complete</code>: 응답은 <code>complete</code>입니다; 이것은 <code>204</code> 경로 Handler 응답과 같은 0 바이트 응답 몸이 포함될 수 있습니다</li>
</ul>
<p><code>empty</code> 응답은 캐시 미트가 아닙니다. 미리 렌더링은 초기 HTML이 없지만 요청시 렌더링을 위해 캐시 된 포스트 폰드 상태를 제공합니다.</p>
<p><code>compute</code>는 출력을 제공하는 데 필요한 시간 <code>compute</code> 모드를 설명합니다.</p>
<ul>
<li><code>blocking</code>: 사용 가능한 캐시된 사전 렌더링이 유효하지 않을 때, 응답은 사전 렌더링 또는 재 유효성을 기다리아야 합니다. 결과 출력은 여전히 요청 시간 서버 작업이 필요할 수 있습니다.</li>
<li><code>dynamic</code>: 요청 시간 렌더링은 필수 prerender가 없는 첫 번째 응답 바이트를 생성합니다. 응답은 렌더링이 계속되는 동안 스트림 할 수 있습니다.</li>
<li><code>resuming</code>: 초기 응답은 서버에서 연기된 작업이 재시작하는 동안 제공된다.</li>
<li><code>static</code>: 생성된 출력은 per-request 서버 렌더링이 필요하지 않습니다. 누락되거나 stale prerender는 여전히 세대 또는 재검증이 요구될 수 있습니다.</li>
</ul>
<p>빈 PPR 쉘은 <code>response: 'empty'</code> 및 <code>compute: 'dynamic'</code>를 사용하므로 서버가 별도의 사전 렌더링을 기다리지 않고 요청을 렌더링 할 수 있습니다. 이 두 개의 콘크리트 내장 경로와 동적 경로 패턴에 적용. 이 분류를 사용하여 동적으로 캐시를 놓고 배경에 우선 순위를 매기는 데 사용할 수 있습니다. 예를 들어, <code>instant = false</code>는 빈 쉘을 허용하지만 사전 렌더링을 차단하지 않습니다.</p>
<p>명시적 차단 매개 변수-매칭 정책은 빌드 시간에 생성되지 않는 경로를 처리하는 매치에 대한 <code>response: 'empty'</code> 및 <code>compute: 'blocking'</code>를 사용합니다. 이 정책은 주문한 사전 만료가 만료되거나, 캐시된 결과가 부분적으로 발생하더라도, 이로 인해 적용됩니다. 아직도 사용 가능한 stale-while-revalidate 동작을 따르는 stale prerender. 건설 시간에 생성 된 콘크리트 경로는 자신의 사전 렌더링 출력의 분류를 사용합니다.</p>
<p>완전 재사용 가능한 RSC 페이로드를 포함 할 때 분류 된 풀 루트 RSC 출력 <code>response: 'complete'</code> 및 <code>compute: 'static'</code>. 일반적으로 <code>response: 'empty'</code> 및 <code>compute: 'dynamic'</code>를 사용하여 요청 시간 RSC 렌더링을 필요로하는 출력. 렌더링은 완료하기 전에 스트림 할 수 있습니다.  우편 상태는 렌더링 데이터 제공 할 수 있지만, 초기 RSC 응답이 아니며 출력 <code>resuming</code>를하지 않습니다.</p>
<p><code>ensureStatic = 'navigation'</code> 사용 <code>response: 'empty'</code> 및 <code>compute: 'static'</code> HTML과 풀 루트 RSC 출력 모두 <code>/products/[slug]</code> 및 <code>/products/[slug].rsc</code>와 같은 빌드 시간에 생성되지 않는 경로를 커버하는 경로. 이 산출에는 낙하 응답이 없습니다. 해당 플랫폼은 다음에 대한 대기를 해야 합니다.js는 응답을 제공 하기 전에 새로운 경로를 미리 결정 합니다. 생성된 출력은 per-request 서버 렌더링이 필요하지 않습니다. 경로가 동적 서버 작업이 필요한 경우, 사전 렌더링은 유효하지 않습니다. 콘크리트 내장 경로는 <code>compute: 'static'</code>, <code>complete</code> 풀 루트 RSC 응답을 사용합니다. HTML 응답은 브라우저에서 UI가 완료되면 <code>complete</code> 또는 <code>initial</code>이 될 수 있습니다.</p>
<p>명시적으로 차단 매개 변수 매치자 사용 <code>response: 'empty'</code> 및 <code>compute: 'blocking'</code>에 대한 Full-route RSC 출력. 플랫폼은 주문한 결과가 만료되거나 evicted 때, 응답을 제공하기 전에 사용 가능한 사전 렌더링을 생성해야 합니다. 생성된 결과는 아직도 요구 시간 RSC 연출을 필요로 할 수 있습니다. 콘크리트 내장 경로는 알 수없는 매개 변수 정책을 상속 대신 자신의 분류를 사용합니다.</p>
<p>HTML 응답은 <code>initial</code>이 될 수 있으며 RSC 출력은 <code>complete</code>이며, 예를 들어 클라이언트 컴포넌트가 브라우저에서 스스펜스 경계를 해결합니다. <code>complete</code> 일반적인 HTML 쉘은 비행 라우터 트리가 여전히 콘크리트 경로 매개 변수를 필요로 할 때 <code>empty</code> RSC 출력을 가질 수 있습니다.</p>
<p><code>htmlSize</code>은 기본 앱 라우터 HTML 출력에만 포함되어 있습니다. <code>0</code>의 값은 HTML 쉘이 비어 있다는 것을 의미합니다. 페이지 라우터 사전 렌더링, 루트 핸들러 및 관련 RSC, 데이터 및 세그먼트 출력이 오미를 의미합니다.</p>
<h2 id="static-files-outputsstaticfiles">정적 파일 (<code>outputs.staticFiles</code>)</h2>
<p>정적 자산과 자동 정적 최적화된 페이지:</p>
<pre data-lang="typescript"><code>{
  type: 'STATIC_FILE'
  id: string // Unique identifier for this static file output
  filePath: string // Absolute filesystem path to the built file
  pathname: string // The routable URL pathname for this static file
  immutableHash: string | undefined // Content hash when the filename contains a hash, indicating the file is immutable
}</code></pre>
<p><code>immutableHash</code>에 대한 자세한 내용은 지원 immutable static 자산을 참조하십시오. <a href="#/docs/app/api-reference/adapters/immutable-static-assets">↗ Supporting immutable static assets</a></p>
<h2 id="middleware-outputsmiddleware">미들웨어 (<code>outputs.middleware</code>)</h2>
<p><code>middleware.ts</code> (<code>.js</code>/<code>.ts</code>) 또는 <code>proxy.ts</code> (<code>.js</code>/<code>.ts</code>) 기능 (현재):</p>
<pre data-lang="typescript"><code>{
  type: 'MIDDLEWARE'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string      // Always '/_middleware'
  sourcePage: string    // 'middleware', or the proxy source for a Go proxy
  runtime: 'nodejs' | 'edge' | 'go' // Runtime the route is built for
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
    matchers?: Array&lt;{
      source: string  // Source pattern
      sourceRegex: string  // Compiled regex for matching requests
      has: RouteHas[] | undefined  // Positive matching conditions
      missing: RouteHas[] | undefined  // Negative matching conditions
    }&gt;
  }
}</code></pre>
<p>실험 프록시.go 규칙을 사용하면 Midware 출력은 실행 시간 : 'go'를 사용합니다. <code>filePath</code> 포인트는 컴파일된 실행 가능한, <code>sourcePage</code>는 <code>/proxy</code> 또는 <code>/src/proxy</code>입니다. <a href="#/docs/app/api-reference/file-conventions/proxy-go">↗ proxy.go</a></p>
`,
  en: `<p>The <code>outputs</code> object contains arrays of build output types:</p>
<ul>
<li><code>outputs.pages</code>: React pages from the <code>pages/</code> directory</li>
<li><code>outputs.pagesApi</code>: API routes from <code>pages/api/</code></li>
<li><code>outputs.appPages</code>: React pages from the <code>app/</code> directory</li>
<li><code>outputs.appRoutes</code>: API and metadata routes from <code>app/</code></li>
<li><code>outputs.prerenders</code>: ISR-enabled routes and static prerenders</li>
<li><code>outputs.staticFiles</code>: Static assets and auto-statically optimized pages</li>
<li><code>outputs.middleware</code>: Middleware function (if present)</li>
</ul>
<blockquote>
<p><strong>Note:</strong></p>
<p>When <code>config.output</code> is set to <code>'export'</code>, only <code>outputs.staticFiles</code> is populated. All other arrays (<code>pages</code>, <code>appPages</code>, <code>pagesApi</code>, <code>appRoutes</code>, <code>prerenders</code>) will be empty since the entire application is exported as static files.</p>
</blockquote>
<p>For any route output with <code>runtime: 'edge'</code>, <code>edgeRuntime</code> is included and contains the canonical entry metadata for invoking that output in your edge runtime. Note that the Edge Runtime is <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">deprecated</a>.</p>
<h2 id="pages-outputspages">Pages (<code>outputs.pages</code>)</h2>
<p>React pages from the <code>pages/</code> directory:</p>
<pre data-lang="typescript"><code>{
  type: 'PAGES'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname
  sourcePage: string   // Original source file path in pages/ directory
  runtime: 'nodejs' | 'edge'
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<h2 id="api-routes-outputspagesapi">API Routes (<code>outputs.pagesApi</code>)</h2>
<p>API routes from <code>pages/api/</code>:</p>
<pre data-lang="typescript"><code>{
  type: 'PAGES_API'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname
  sourcePage: string   // Original relative source file path
  runtime: 'nodejs' | 'edge'
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<h2 id="app-pages-outputsapppages">App Pages (<code>outputs.appPages</code>)</h2>
<p>React pages from the <code>app/</code> directory:</p>
<pre data-lang="typescript"><code>{
  type: 'APP_PAGE'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname. Includes .rsc suffix for RSC routes
  sourcePage: string   // Original relative source file path
  runtime: 'nodejs' | 'edge' // Runtime the route is built for
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<h2 id="app-routes-outputsapproutes">App Routes (<code>outputs.appRoutes</code>)</h2>
<p>API and metadata routes from the <code>app/</code> directory:</p>
<pre data-lang="typescript"><code>{
  type: 'APP_ROUTE'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string     // URL pathname
  sourcePage: string   // Original relative source file path
  runtime: 'nodejs' | 'edge' | 'go' // Runtime the route is built for
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
  }
}</code></pre>
<p>With the experimental <a href="#/docs/app/api-reference/file-conventions/route-go"><code>route.go</code></a> convention, App Router Go handlers use <code>runtime: 'go'</code>. The existing <code>filePath</code> points to a compiled HTTP server executable, and <code>sourcePage</code> keeps the same source-route identity as Node.js outputs. No new output keys are introduced. Go outputs do not include the shared Node.js runtime files in <code>assets</code>.</p>
<p>An adapter build compiles every Go route handler into one executable. Each Go handler still has its own output with its own <code>id</code>, <code>pathname</code>, <code>sourcePage</code>, and <code>config</code>, but all Go <code>APP_ROUTE</code> outputs share the same <code>filePath</code>, and their <code>assets</code> and <code>assetsHashes</code> are identical. An adapter can deploy that executable as one function for every Go output, reuse it across output-specific processes, or package it for each output. Each output's <code>config.maxDuration</code> and <code>config.preferredRegion</code> still apply to that output only: an adapter that deploys a function per output, even when the functions share one executable or image, configures each function from its own output. An adapter that serves several outputs from one function must choose settings that satisfy all of them, such as the largest <code>maxDuration</code> and regions every output allows, or group outputs with different settings into separate functions that run the same executable.</p>
<p>An adapter that supports Go must package the executable and declared assets for a compatible operating system and architecture, then start the server with <code>PORT</code> set. The server selects each request's output from the <code>x-matched-path</code> header, including when a process serves only one output. The platform must set that header from its routing decision and remove any value the client sent; otherwise a client could select any Go output in the executable. Go pages and prerender parents are not part of this experiment. See <a href="#/docs/app/api-reference/adapters/invoking-entrypoints#go-runtime-runtime-go">Invoking Entrypoints</a>.</p>
<h2 id="prerenders-outputsprerenders">Prerenders (<code>outputs.prerenders</code>)</h2>
<p>ISR-enabled routes and static prerenders:</p>
<pre data-lang="typescript"><code>{
  type: 'PRERENDER'
  id: string           // Route identifier
  pathname: string     // URL pathname
  parentOutputId: string  // ID of the source page/route
  groupId: number        // Revalidation group identifier (prerenders with same groupId revalidate together)
  route: string           // Source route matcher aligned with the filesystem route, keeping dynamic segments (e.g. /blog/[slug] for the prerendered path /blog/first)
  routeType?: 'route' | 'fallback' | 'shell' | 'page'  // Kind of canonical response
  response?: 'empty' | 'initial' | 'complete'  // Completeness before request-time work
  compute?: 'blocking' | 'dynamic' | 'resuming' | 'static'  // Request-time compute mode for serving the output
  htmlSize?: number       // Byte size of the prerendered App Router HTML shell
  pprChain?: {
    headers: Record&lt;string, string&gt;  // PPR chain headers (e.g., 'next-resume': '1')
  }
  parentFallbackMode?: false | null | string  // false: no additional paths (fallback: false), null: blocking render, string: path to HTML fallback
  fallback?: {
    filePath: string | undefined  // Path to the fallback file (HTML, JSON, or RSC)
    initialStatus?: number  // Initial status code
    initialHeaders?: Record&lt;string, string | string[]&gt;  // Initial headers
    initialExpiration?: number  // Initial expiration time in seconds
    initialRevalidate?: number | false  // Initial revalidate time in seconds, or false for fully static
    postponedState: string | undefined  // Serialized PPR state used for resuming rendering
  }
  config: {
    allowQuery?: string[]     // Allowed query parameters considered for the cache key
    allowHeader?: string[]    // Allowed headers for ISR
    bypassFor?: Array&lt;RouteHas | { type: 'method'; value: string }&gt;  // Cache bypass conditions
    renderingMode?: 'STATIC' | 'PARTIALLY_STATIC'  // STATIC: fully static, PARTIALLY_STATIC: PPR-enabled
    partialFallback?: boolean  // Serves a partial fallback shell that should be upgraded to a full route in the background
    bypassToken?: string      // Generated token that signals the prerender cache should be bypassed
  }
}</code></pre>
<p>The <code>config.bypassFor</code> list contains <code>RouteHas</code> conditions by default. A <code>method</code> condition is emitted only when the adapter declares <code>supportsPrerenderMethodBypass</code> in <a href="#/docs/app/api-reference/adapters/api-reference#getcapabilitiescontext"><code>getCapabilities</code></a>.</p>
<h3 id="prerender-classification">Prerender classification</h3>
<p><code>routeType</code>, <code>response</code>, and <code>compute</code> are emitted together on the primary response in a prerender group and on full-route App Router RSC outputs. HTML and RSC outputs have independent classifications. Pages Router data outputs and static segment-prefetch outputs omit these fields. Prerender outputs for dynamic route patterns with <code>fallback: false</code> also omit classification because they do not serve paths that were not prerendered at build time.</p>
<p><code>routeType</code> identifies the kind of canonical response:</p>
<ul>
<li><code>route</code>: a non-UI route, such as a Route Handler</li>
<li><code>page</code>: a page whose URL has no missing prerenderable parameters</li>
<li><code>shell</code>: the most specific reusable page shell for its class of URLs</li>
<li><code>fallback</code>: a reusable page response that can be specialized by filling more prerenderable parameters</li>
</ul>
<p><code>response</code> describes how complete the response is before request-time work:</p>
<ul>
<li><code>empty</code>: no initial page response can be served</li>
<li><code>initial</code>: an initial response can be served, but it is not the completed page UI. In practice, this only applies to UI routes that are partially prerenderable</li>
<li><code>complete</code>: the response is complete; this can include a zero-byte response body, such as a <code>204</code> Route Handler response</li>
</ul>
<p>An <code>empty</code> response does not imply a cache miss. A prerender can have no initial HTML but still provide cached postponed state for request-time rendering.</p>
<p><code>compute</code> describes the request-time compute mode for serving the output:</p>
<ul>
<li><code>blocking</code>: when no usable cached prerender is available, the response must wait for prerendering or revalidation. The resulting output can still need request-time server work</li>
<li><code>dynamic</code>: request-time rendering produces the first response bytes, without a required prerender first. The response can stream while rendering continues</li>
<li><code>resuming</code>: an initial response is served while postponed work resumes on the server</li>
<li><code>static</code>: the generated output needs no per-request server rendering. A missing or stale prerender can still require generation or revalidation</li>
</ul>
<p>An empty PPR shell uses <code>response: 'empty'</code> and <code>compute: 'dynamic'</code> when the server can render the request without first waiting for a separate prerender. This applies to both concrete built paths and dynamic route patterns. A platform can use this classification to render a cache-miss response dynamically while prerendering in the background. For example, <code>instant = false</code> permits an empty shell but does not require blocking prerendering.</p>
<p>An explicit blocking parameter-matching policy uses <code>response: 'empty'</code> and <code>compute: 'blocking'</code> for the matcher that handles paths not generated at build time. That policy also applies when an on-demand prerender expires or is evicted, even if the cached result was partial. A stale prerender that is still usable follows the existing stale-while-revalidate behavior. Concrete paths generated at build time use the classification of their own prerendered output.</p>
<p>Classified full-route RSC outputs use <code>response: 'complete'</code> and <code>compute: 'static'</code> when they contain a complete reusable RSC payload. Outputs that require request-time RSC rendering normally use <code>response: 'empty'</code> and <code>compute: 'dynamic'</code>. The render can stream before it finishes. Cached postponed state can provide data for that render, but it is not an initial RSC response and does not make the output <code>resuming</code>.</p>
<p>Routes with <code>ensureStatic = 'navigation'</code> use <code>response: 'empty'</code> and <code>compute: 'static'</code> for both HTML and full-route RSC outputs that cover paths not generated at build time, such as <code>/products/[slug]</code> and <code>/products/[slug].rsc</code>. These outputs have no fallback response. The platform must wait for Next.js to prerender a new path before serving its response. The generated output needs no per-request server rendering. If the path requires dynamic server work, prerendering fails validation instead. Concrete built paths also use <code>compute: 'static'</code>, with a <code>complete</code> full-route RSC response. Their HTML response can be <code>complete</code>, or <code>initial</code> when UI finishes in the browser.</p>
<p>Full-route RSC outputs for an explicitly blocking parameter matcher use <code>response: 'empty'</code> and <code>compute: 'blocking'</code>. The platform must produce a usable prerender before serving the response, including when an on-demand result expires or is evicted. The generated result can still need request-time RSC rendering. Concrete built paths use their own classification instead of inheriting the unknown-parameter policy.</p>
<p>An HTML response can be <code>initial</code> while its RSC output is <code>complete</code>, for example when a Client Component resolves a Suspense boundary in the browser. A complete generic HTML shell can also have an <code>empty</code> RSC output when its Flight router tree still requires concrete route parameters.</p>
<p><code>htmlSize</code> is only included on the primary App Router HTML output. A value of <code>0</code> means that the HTML shell is empty. Pages Router prerenders, Route Handlers, and related RSC, data, and segment outputs omit it.</p>
<h2 id="static-files-outputsstaticfiles">Static Files (<code>outputs.staticFiles</code>)</h2>
<p>Static assets and auto-statically optimized pages:</p>
<pre data-lang="typescript"><code>{
  type: 'STATIC_FILE'
  id: string // Unique identifier for this static file output
  filePath: string // Absolute filesystem path to the built file
  pathname: string // The routable URL pathname for this static file
  immutableHash: string | undefined // Content hash when the filename contains a hash, indicating the file is immutable
}</code></pre>
<p>See <a href="#/docs/app/api-reference/adapters/immutable-static-assets">Supporting immutable static assets</a> for more information about <code>immutableHash</code>.</p>
<h2 id="middleware-outputsmiddleware">Middleware (<code>outputs.middleware</code>)</h2>
<p><code>middleware.ts</code> (<code>.js</code>/<code>.ts</code>) or <code>proxy.ts</code> (<code>.js</code>/<code>.ts</code>) function (if present):</p>
<pre data-lang="typescript"><code>{
  type: 'MIDDLEWARE'
  id: string           // Route identifier
  filePath: string     // Path to the built file
  pathname: string      // Always '/_middleware'
  sourcePage: string    // 'middleware', or the proxy source for a Go proxy
  runtime: 'nodejs' | 'edge' | 'go' // Runtime the route is built for
  assets: Record&lt;string, string&gt;  // Traced dependencies (key: relative path from repo root, value: absolute path)
  assetsHashes: Record&lt;string, string&gt;  // Content hashes of each \`assets\` entry (key: same as \`assets\`, value: content hash)
  wasmAssets?: Record&lt;string, string&gt;  // Bundled wasm files (key: name, value: absolute path)
  edgeRuntime?: {
    modulePath: string    // Absolute path to the module registered in the edge runtime
    entryKey: string      // Canonical key used by the edge entry registry
    handlerExport: string // Export name to invoke, currently 'handler'
  }
  config: {
    maxDuration?: number  // Maximum duration of the route in seconds
    preferredRegion?: string | string[]  // Preferred deployment region (deprecated)
    env?: Record&lt;string, string&gt;  // Environment variables (edge runtime only)
    matchers?: Array&lt;{
      source: string  // Source pattern
      sourceRegex: string  // Compiled regex for matching requests
      has: RouteHas[] | undefined  // Positive matching conditions
      missing: RouteHas[] | undefined  // Negative matching conditions
    }&gt;
  }
}</code></pre>
<p>With the experimental <a href="#/docs/app/api-reference/file-conventions/proxy-go"><code>proxy.go</code></a> convention, the middleware output uses <code>runtime: 'go'</code>. The <code>filePath</code> points to a compiled executable, and <code>sourcePage</code> is <code>/proxy</code> or <code>/src/proxy</code>.</p>
`
})
