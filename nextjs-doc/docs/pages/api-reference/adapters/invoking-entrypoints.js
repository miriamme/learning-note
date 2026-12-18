registerDocument("/docs/pages/api-reference/adapters/invoking-entrypoints", {
  ko: `<p>Node.js 및 Edge Entrypoints는 실행 시간별 요청/response 유형과 함께 <code>handler(..., ctx)</code> 인터페이스를 사용합니다. Experimental Go Entrypoints는 HTTP 서버를 컴파일하고 있습니다.</p>
<h2 id="nodejs-runtime-runtime-nodejs">Node.js 실행 시간 (<code>runtime: 'nodejs'</code>)</h2>
<p>Node.js 항목은 다음과 같은 인터페이스를 사용합니다.</p>
<pre data-lang="typescript"><code>handler(
  req: IncomingMessage,
  res: ServerResponse,
  ctx: {
    waitUntil?: (promise: Promise&lt;void&gt;) =&gt; void
    requestMeta?: RequestMeta
  }
): Promise&lt;void&gt;</code></pre>
<p>Node.js 항목에 직접 호출하면 어댑터는 내부에 의존하는 <code>requestMeta</code> 대신에 돕기를 직접 전달할 수 있습니다. 지원되는 필드 중 일부는 <code>hostname</code>, <code>revalidate</code> 및 <code>render404</code>입니다.</p>
<pre data-lang="ts"><code>await handler(req, res, {
  requestMeta: {
    // Relative path from process.cwd() to the Next.js project directory.
    relativeProjectDir: '.',
    // Optional hostname used by route handlers when constructing absolute URLs.
    hostname: '127.0.0.1',
    // Optional internal revalidate function to avoid revalidating over the network
    revalidate: async ({ urlPath, headers, opts }) =&gt; {
      // platform-specific revalidate implementation
    },
    // Optional function to render the 404 page for pages router \`notFound: true\`
    render404: async (req, res, parsedUrl, setHeaders) =&gt; {
      // platform-specific 404 rendering implementation
    },
  },
})</code></pre>
<p>Next.js 코어의 관련 파일 :</p>
<ul>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/app-page.ts"><code>packages/next/src/build/templates/app-page.ts</code></a></li>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/app-route.ts"><code>packages/next/src/build/templates/app-route.ts</code></a></li>
<li>패키지/next/src/build/templates/pages-api.ts <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/pages-api.ts">↗ packages/next/src/build/templates/pages-api.ts</a></li>
</ul>
<h2 id="edge-runtime-runtime-edge-deprecated">Edge 런타임 (<code>runtime: 'edge'</code>) (deprecated)</h2>
<blockquote>
<p>Edge Runtime은 <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">deprecated</a>입니다. 새로운 루트는 Node.js 실행 시간을 사용해야 합니다.</p>
</blockquote>
<p>Edge Entrypoints는 다음과 같은 인터페이스를 사용합니다.</p>
<pre data-lang="typescript"><code>handler(
  request: Request,
  ctx: {
    waitUntil?: (prom: Promise&lt;void&gt;) =&gt; void
    signal?: AbortSignal
    requestMeta?: RequestMeta
  }
): Promise&lt;Response&gt;</code></pre>
<p>모양은 <code>handler(..., ctx)</code> 주위에 정렬되지만 Node.js 및 Edge runtimes는 다른 요청/response primitives를 사용합니다.</p>
<p><code>runtime: 'edge'</code>, Next.js를 출력하면, 입력점을 입력해야 할 수 있는 수로 메타데이터가 <code>output.edgeRuntime</code>를 제공합니다.</p>
<pre data-lang="typescript"><code>{
  modulePath: string // Absolute path to the module registered in the edge runtime
  entryKey: string // Canonical key used by the edge entry registry
  handlerExport: string // Export name to invoke, currently 'handler'
}</code></pre>
<p>가장자리 실행 시간로드 후 <code>modulePath</code>의 펑크를 평가하고 <code>entryKey</code>을 사용하여 글로벌 가장자리 입력 레지스트리 (<code>globalThis._ENTRIES</code>)에서 등록 된 항목을 읽을 수 있으며 그 항목에서 <code>handlerExport</code>를 호출합니다.</p>
<pre data-lang="ts"><code>const entry = await globalThis._ENTRIES[output.edgeRuntime.entryKey]
const handler = entry[output.edgeRuntime.handlerExport]
await handler(request, ctx)</code></pre>
<p>파일명에서 레지스트리 키 또는 핸들러 이름을 deriving 대신 <code>edgeRuntime</code>을 사용하십시오.</p>
<p>Next.js 코어의 관련 파일 :</p>
<ul>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/edge-ssr.ts"><code>packages/next/src/build/templates/edge-ssr.ts</code></a></li>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/edge-app-route.ts"><code>packages/next/src/build/templates/edge-app-route.ts</code></a></li>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/pages-edge-api.ts"><code>packages/next/src/build/templates/pages-edge-api.ts</code></a></li>
<li>패키지/next/src/build/templates/middleware.ts <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/middleware.ts">↗ packages/next/src/build/templates/middleware.ts</a></li>
</ul>
<h2 id="go-runtime-runtime-go">런타임 (<code>runtime: 'go'</code>)</h2>
<p>experimental <a href="#/docs/app/api-reference/file-conventions/route-go">route.go</a> handlers로 <code>output.filePath</code>는 JavaScript 모듈보다는 기본 실행을 식별합니다. 대상 운영 체제 및 아키텍처에 대한 선언 된 자산으로 패키지, 사전 교정 가능한 권한 및 자산 대상 경로.</p>
<p>CGO가 비활성화된 빌드 호스트 운영 체제와 아키텍처를 대상으로 합니다. 배포 실행 시간을 일치시키는 환경에서 빌드합니다. 크로스 컴파일은 Go routes에 지원되지 않습니다.</p>
<p>인수없이 실행 가능한 시작, 지정된 HTTP 포트에 <code>PORT</code>을 설정, 그리고 작업 디렉터리로 패키지 기능 디렉터리를 사용합니다. 각 요청에 따라 선택된 출력에서 <code>x-matched-path</code>를 설정하면 프로세스가 하나의 출력을 제공합니다. 값은 <code>basePath</code>없이 일치한 경로의 경로명이며, <code>/users/[id]</code>는 동적 경로, <code>/docs</code>는 정적 경로, <code>/</code> 또는 <code>/index</code> 루트 루트 루트 경로에 사용됩니다. UTF-8 바이트 또는 퍼센트 인코딩으로 전송하십시오. <code>/café</code> 및 <code>/caf%C3%A9</code>는 동일한 출력을 선택합니다. 다음 서버에서 <code>/index</code>은 <code>/</code>로 읽을 수 있으며 <code>/index/</code>로 시작하는 정적 경로는 접두사 및 backslashes가 슬픔으로 읽을 수 있습니다. 헤더가 누락된 요청, 반복, 또는 이름은 Go output return <code>404</code>을 반환하지 않습니다. executable은 다음의 경우 Next.js 서버와 다릅니다. 출력을 선택하지 않는 경우:</p>
<ul>
<li>UTF-8을 유효하지 않은 값. Node는 대신 잘못된 바이트를 대체합니다.</li>
<li><code>?</code> 또는 <code>#</code>가 포함된 값입니다. Node는 모든 것을 무시합니다. 어댑터가 경로를 포함하면 경로를 실패합니다.</li>
<li>인코딩된 <code>/</code> 또는 <code>\\</code> (<code>%2F</code>, <code>%5C</code>) 또는 잘못된 탈출을 포함하는 값은 출력 <code>id</code> 자체가 아닌.</li>
<li>원시 및 디코딩된 판독 이름 다른 출력을 읽는 값. 어댑터가 다른 경로의 퍼센트 인코딩된 철자인 Go route에 실패한 상태에서 빌드합니다.</li>
<li><code>.</code> 및 <code>..</code> 세그먼트, 노드가 해결하고 출력 <code>id</code>가 포함되지 않습니다<code>.</code></li>
</ul>
<p><code>next start</code>, Next.js 경로는 각 요청을 전달하고 <code>x-matched-path</code>의 선택된 경로의 정확한 <code>id</code>를 보내며, 클라이언트가 전송된 모든 값을 제거하고 실행 가능한 것은 <code>id</code>가 이 정상화 없이 나타납니다.</p>
<blockquote>
<p>알아 두기</p>
<p>실행 가능한 신뢰 <code>x-matched-path</code>. 플랫폼은 여정 결정에서 설정해야 하며, 클라이언트가 전송된 모든 값이 제거되어야 합니다., 요청을 전달하기 전에 Vercel과 Next.js 서버가 최소 모드로 가정합니다. 클라이언트의 <code>x-matched-path</code>을 전달하는 플랫폼에서 클라이언트는 플랫폼의 라우팅 및 권한 부여를 우회하여 실행 가능한 모든 Go 출력을 선택할 수 있습니다.</p>
</blockquote>
<p>어댑터 빌드는 <code>x-matched-path</code>이 <code>app/index/docs/route.go</code>와 같은 자체로 이동 경로를 선택할 수 없을 때 실패합니다. <code>/docs</code>로 읽을 것입니다. 모든 빌드는 공간과 끝이 있는 폴더 이름을 위해 실패하거나 헤더가 수행할 수 없는 제어 문자를 포함. <code>next dev</code> 모두에 대해 경고. 서버는 <code>0.0.0.0</code>에 들어갑니다. 컨테이너와 함수 진입은 도달 할 수 있습니다. 어댑터는 네트워크 고립을 소유합니다. 어댑터 빌드의 실행은 독립적으로 자체 호스팅 된 Next.js 서버의 실행을 실행합니다. 그것은 개인 Next.js 토큰 또는 부모 소유의 기본 파이프가 필요하지 않습니다.</p>
<p>동적 이동 경로의 경우, 쿼리 문자열과 <code>basePath</code>을 포함하여, 리깅 및 프록시 처리 후 최종 대상 URL을 전달합니다. 예를 들어 <code>/alias?sort=asc</code> 리밋에 대한 요청은 <code>/users/123</code>에 도달해야 <code>/users/123?sort=asc</code>로 이동 서버에 도달해야하므로 <code>id=123</code>를 <code>/users/[id]</code>로 추출 할 수 있습니다. 정적 이동 경로을 위해, 접합기는 또한 본래 pathname 및 해결한 조회를 전달할 수 있습니다. 핸들러의 <code>r.URL</code> 및 <code>r.RequestURI</code>은 어댑터가 전달되는 것을 반영합니다. 개발 및 자체 호스팅 배포는 최종 목적지 URL을 통과합니다.</p>
<p>모든 이동 경로는 어댑터 빌드의 출력을 하나의 <code>filePath</code> 공유합니다. 어댑터는 공유 프로세스를 실행하거나 각 출력에 대한 별도 프로세스에서 실행할 수 있습니다. 요청을 전달하기 전에 출력을 선택하고 승인합니다. 이 과정은 다른 경로가 요청 경로와 일치할 때 선택된 핸들러를 사용합니다. 동적 경로의 경우, 그 핸들러의 매개 변수를 구합니다. 탈출된 슬픔은 원래 매개 변수 세그먼트 내에서 유지. 변형 된 % 탈출과 경로는 <code>400</code>를 반환합니다. 동적 경로는 또한 선택된 경로와 일치하지 않는 경로에 대한 UTF-8 및 <code>404</code>를 디코딩하는 경로 이름을 <code>400</code> 반환합니다.</p>
<p>올바른 이동 기능에 대한 플랫폼 경로 요청은 자체의 리깅 및 프록시 통합을 실행합니다. Node.js 출력은 기존 핸들러 인터페이스를 계속 사용합니다. <code>ctx.waitUntil</code>과 같은 JavaScript 콜백은 Go Process로 전달할 수 없습니다. 초기 서버 컨트랙트는 포스트 응답 작업에 대한 완료 보증이 없습니다.</p>
`,
  en: `<p>Node.js and Edge entrypoints use a <code>handler(..., ctx)</code> interface, with runtime-specific request/response types. Experimental Go entrypoints are compiled HTTP servers.</p>
<h2 id="nodejs-runtime-runtime-nodejs">Node.js runtime (<code>runtime: 'nodejs'</code>)</h2>
<p>Node.js entrypoints use the following interface:</p>
<pre data-lang="typescript"><code>handler(
  req: IncomingMessage,
  res: ServerResponse,
  ctx: {
    waitUntil?: (promise: Promise&lt;void&gt;) =&gt; void
    requestMeta?: RequestMeta
  }
): Promise&lt;void&gt;</code></pre>
<p>When invoking Node.js entrypoints directly, adapters can pass helpers directly on <code>requestMeta</code> instead of relying on internals. Some of the supported fields are <code>hostname</code>,
<code>revalidate</code>, and <code>render404</code>:</p>
<pre data-lang="ts"><code>await handler(req, res, {
  requestMeta: {
    // Relative path from process.cwd() to the Next.js project directory.
    relativeProjectDir: '.',
    // Optional hostname used by route handlers when constructing absolute URLs.
    hostname: '127.0.0.1',
    // Optional internal revalidate function to avoid revalidating over the network
    revalidate: async ({ urlPath, headers, opts }) =&gt; {
      // platform-specific revalidate implementation
    },
    // Optional function to render the 404 page for pages router \`notFound: true\`
    render404: async (req, res, parsedUrl, setHeaders) =&gt; {
      // platform-specific 404 rendering implementation
    },
  },
})</code></pre>
<p>Relevant files in the Next.js core:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/app-page.ts"><code>packages/next/src/build/templates/app-page.ts</code></a></li>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/app-route.ts"><code>packages/next/src/build/templates/app-route.ts</code></a></li>
<li>and <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/pages-api.ts"><code>packages/next/src/build/templates/pages-api.ts</code></a></li>
</ul>
<h2 id="edge-runtime-runtime-edge-deprecated">Edge runtime (<code>runtime: 'edge'</code>) (deprecated)</h2>
<blockquote>
<p>The Edge Runtime is <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">deprecated</a>. New routes should use the Node.js runtime.</p>
</blockquote>
<p>Edge entrypoints use the following interface:</p>
<pre data-lang="typescript"><code>handler(
  request: Request,
  ctx: {
    waitUntil?: (prom: Promise&lt;void&gt;) =&gt; void
    signal?: AbortSignal
    requestMeta?: RequestMeta
  }
): Promise&lt;Response&gt;</code></pre>
<p>The shape is aligned around <code>handler(..., ctx)</code>, but Node.js and Edge runtimes use different request/response primitives.</p>
<p>For outputs with <code>runtime: 'edge'</code>, Next.js also provides <code>output.edgeRuntime</code> with the canonical metadata needed to invoke the entrypoint:</p>
<pre data-lang="typescript"><code>{
  modulePath: string // Absolute path to the module registered in the edge runtime
  entryKey: string // Canonical key used by the edge entry registry
  handlerExport: string // Export name to invoke, currently 'handler'
}</code></pre>
<p>After your edge runtime loads and evaluates the chunks for <code>modulePath</code>, use <code>entryKey</code> to read the registered entry from the global edge entry registry (<code>globalThis._ENTRIES</code>), then invoke <code>handlerExport</code> from that entry:</p>
<pre data-lang="ts"><code>const entry = await globalThis._ENTRIES[output.edgeRuntime.entryKey]
const handler = entry[output.edgeRuntime.handlerExport]
await handler(request, ctx)</code></pre>
<p>Use <code>edgeRuntime</code> instead of deriving registry keys or handler names from filenames.</p>
<p>Relevant files in the Next.js core:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/edge-ssr.ts"><code>packages/next/src/build/templates/edge-ssr.ts</code></a></li>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/edge-app-route.ts"><code>packages/next/src/build/templates/edge-app-route.ts</code></a></li>
<li><a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/pages-edge-api.ts"><code>packages/next/src/build/templates/pages-edge-api.ts</code></a></li>
<li>and <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/templates/middleware.ts"><code>packages/next/src/build/templates/middleware.ts</code></a></li>
</ul>
<h2 id="go-runtime-runtime-go">Go runtime (<code>runtime: 'go'</code>)</h2>
<p>With experimental <a href="#/docs/app/api-reference/file-conventions/route-go"><code>route.go</code></a> handlers, <code>output.filePath</code> identifies a native executable rather than a JavaScript module. Package it with the declared <code>assets</code> for the target operating system and architecture, preserving executable permissions and the asset destination paths.</p>
<p>The executable targets the build host's operating system and architecture, with CGO disabled. Build in an environment that matches the deployment runtime. Cross-compilation is not supported for Go routes.</p>
<p>Start the executable without arguments, set <code>PORT</code> to its assigned HTTP port, and use the packaged function directory as its working directory. Set <code>x-matched-path</code> from the selected output on every request, even when the process serves only one output. The value is the matched route's pathname without <code>basePath</code>, such as <code>/users/[id]</code> for a dynamic route, <code>/docs</code> for a static route, and <code>/</code> or <code>/index</code> for the root route. Send it as its UTF-8 bytes or percent-encoded: <code>/café</code> and <code>/caf%C3%A9</code> select the same output. As in the Next.js server, <code>/index</code> is read as <code>/</code>, a static path starting with <code>/index/</code> loses that prefix, and backslashes are read as slashes. A request whose header is missing, repeated, or names no Go output returns <code>404</code>. The executable differs from the Next.js server in these cases, which select no output:</p>
<ul>
<li>A value that is not valid UTF-8. Node replaces invalid bytes instead.</li>
<li>A value that contains <code>?</code> or <code>#</code>. Node ignores everything from there on. Builds with an adapter fail for a Go route whose path contains either character.</li>
<li>A value that contains an encoded <code>/</code> or <code>\\</code> (<code>%2F</code>, <code>%5C</code>), or an invalid escape, unless the value is itself an output's <code>id</code>.</li>
<li>A value whose raw and decoded readings name different outputs. Builds with an adapter fail for a Go route whose path is the percent-encoded spelling of another Go route's path.</li>
<li><code>.</code> and <code>..</code> segments, which Node resolves and no output <code>id</code> contains.</li>
</ul>
<p>With <code>next start</code>, Next.js routes each request and sends the selected route's exact <code>id</code> in <code>x-matched-path</code>, after removing every value the client sent, and its executable looks up that <code>id</code> without this normalization.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The executable trusts <code>x-matched-path</code>. The platform must set it from its routing decision and remove every value the client sent, in any letter case, before forwarding a request, as Vercel does and as the Next.js server assumes in minimal mode. On a platform that forwards a client's <code>x-matched-path</code>, a client can select any Go output compiled into the executable, bypassing the platform's routing and authorization.</p>
</blockquote>
<p>Adapter builds fail when <code>x-matched-path</code> cannot select a Go route as itself, such as <code>app/index/docs/route.go</code>, which would be read as <code>/docs</code>. Every build fails for a folder name that ends with a space or contains a control character, which a header cannot carry. <code>next dev</code> warns about both. The server listens on <code>0.0.0.0</code> so container and function ingress can reach it. The adapter owns network isolation. The adapter build's executable runs independently of the self-hosted Next.js server: it requires neither a private Next.js token nor a parent-owned stdin pipe.</p>
<p>For dynamic Go routes, forward the final destination URL after rewrites and proxy processing, including its query string and any <code>basePath</code>. For example, a request for <code>/alias?sort=asc</code> rewritten to <code>/users/123</code> must reach the Go server as <code>/users/123?sort=asc</code> so it can extract <code>id=123</code> for <code>/users/[id]</code>. For static Go routes, the adapter can also forward the original pathname and the resolved query. The handler's <code>r.URL</code> and <code>r.RequestURI</code> reflect what the adapter forwards. Development and self-hosted deployments pass the final destination URL.</p>
<p>All Go route outputs of an adapter build share one <code>filePath</code>. An adapter can run a shared process or reuse the executable in a separate process for each output. Select and authorize the output before forwarding a request. The process uses the selected handler even when another Go route would match the request pathname. For dynamic routes, it parses parameters for that handler only. Escaped slashes stay within their original parameter segments. A pathname with a malformed percent escape returns <code>400</code>. Dynamic routes also return <code>400</code> for a pathname that decodes to invalid UTF-8 and <code>404</code> for a pathname that does not match the selected route.</p>
<p>The platform routes requests to the correct Go function and runs its own rewrite and proxy integration. Node.js outputs continue to use their existing handler interface. JavaScript callbacks such as <code>ctx.waitUntil</code> cannot be passed to the Go process; the initial server contract provides no completion guarantee for post-response work.</p>
`
})
