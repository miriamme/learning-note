registerDocument("/docs/app/api-reference/file-conventions/proxy-go", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>proxy.go</code>은 Go's <code>net/http</code> API를 사용하여 요청 전에 Go 코드를 실행합니다.</p>
<pre data-lang='go highlight={9,10} title="proxy.go"'><code>package proxy

import (
  "net/http"
  "nextjs.org/go/proxy"
)

func Proxy(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("x-proxy", "go")
  proxy.Next(w)
}</code></pre>
<p><code>experimental.goRoutes</code>을 사용하려면 Go 설정을 따르고 <code>proxy.go</code>를 <code>app</code> (또는 <code>src</code> 내부)로 만듭니다. <code>proxy.go</code> 위 서명을 가진 <code>Proxy</code> 기능을 결정합니다. 컴파일된 sibling <code>.go</code> 파일에서 helpers를 호출할 수 있습니다. 프로젝트는 <code>Proxy</code> 파일만 하나만 있을 수 있으므로 <code>proxy.go</code>는 <code>proxy.ts</code> 또는 <code>proxy.js</code>과 결합할 수 없습니다. <a href="#/docs/app/api-reference/file-conventions/route-go#setup">↗ Go setup</a></p>
<h2 id="reference">레퍼런스</h2>
<p>프록시 헬퍼에 대한 <code>nextjs.org/go/proxy</code> 가져 오기. 이 가져오기은 Go 모듈을 요구합니다. 프로젝트가 <code>go.mod</code>이 없는 경우 <code>go mod init example.com/app</code>로 하나씩 생성됩니다. <code>next dev</code> 및 <code>next build</code>는 <code>nextjs.org/go</code> 요구 사항과 설치 된 <code>next</code> 패키지에서 SDK에 포인트를 추가합니다.</p>
<table>
<thead>
<tr>
<th>Helper</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td><code>proxy.Next(w, options...)</code></td>
<td>요청을 계속.</td>
</tr>
<tr>
<td><code>proxy.Rewrite(w, destination, options...)</code></td>
<td>다른 URL에 요청을 루트.</td>
</tr>
<tr>
<td>호출하지 않고 반환</td>
<td><code>w</code>에 직접 쓴 응답을 보내십시오.</td>
</tr>
</tbody></table>
<p><code>http.Redirect</code>과 같은 모든 것에 대한 표준 Go API를 사용하여 리디렉션 및 <code>http.SetCookie</code>를 쿠키에 사용합니다. 요청이 계속되거나 리다이텐이 될 때 <code>http.SetCookie</code>로 설정된 쿠키는 페이지 또는 핸들링 경로에서 <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>를 통해 사용할 수 있습니다.</p>
<p><code>http.Redirect</code> 또는 <code>proxy.Rewrite</code>로 전달된 상대적 목적지는 수신 요청 URL에 대해 해결합니다.</p>
<h3 id="withrequestheaders">WithRequestHeaders</h3>
<p><code>proxy.WithRequestHeaders(headers)</code>을 <code>proxy.Next</code> 또는 <code>proxy.Rewrite</code>로 전달하여 다운스트림 요청 헤더를 교체하십시오. 옵션을 오거나 <code>proxy.WithRequestHeaders(nil)</code>을 사용하여 변경되지 않도록하십시오. 빈 <code>http.Header{}</code>는 모두 제거합니다.</p>
<p><code>Connection</code>, <code>Keep-Alive</code>, <code>Upgrade</code>, <code>Transfer-Encoding</code>, <code>Connection</code>에 의해 지명된 헤더와 같은 Hop-by-hop 헤더는 무시됩니다. Cloning <code>r.Header</code>는 또한 <code>X-Forwarded-Proto</code> 다운스트림을 전달합니다. 다운스트림 요청이 수신되지 않은 경우 클론에서 삭제하십시오.</p>
<h3 id="config">Config</h3>
<p><code>proxy.go</code>에서 Declare <code>Config</code>은 프록시를 실행하는 것을 선택할 수 있습니다. 일치하지 않고, 그것은 모든 요청에 실행. 정적 구성은 <code>proxy.go</code>에서만 읽습니다. <code>Config</code>는 프록시와 컴파일하는 기능을 활성화하는 경우에도 무시됩니다.</p>
<pre data-lang="go"><code>var Config = proxy.Config{
  Matcher: []proxy.Matcher{
    {Source: "/account/:path*"},
    {
      Source: "/special",
      Has: []proxy.Condition{{Type: "header", Key: "x-special"}},
    },
  },
}</code></pre>
<p><code>Has</code> 또는 <code>Missing</code>를 사용하여 헤더, 쿠키, 쿼리 매개 변수 또는 호스트를 테스트합니다. 값은 리터럴이어야 합니다. 통화 및 계산 값은 지원되지 않습니다.</p>
<p>Query 조건 <code>proxy.ts</code> semantics를 따르십시오: 열쇠가 반복될 때, 각 가치는 시험됩니다. <code>Has</code> 상태는 어떤 값 일치시 일치하고 <code>Missing</code> 상태는 모든 값 일치시 열쇠를 발견합니다. 비어 있는 값은 결코 일치하지 않습니다. 예를 들어 <code>?resource=private&amp;resource=public</code>과 <code>Has</code> 상태는 <code>Key: "resource", Value: "private"</code>가 프록시를 실행하고 핸들러가 첫 값 (<code>r.URL.Query().Get</code>, <code>URLSearchParams.get</code>), 마지막 또는 모두 읽는지 여부를 나타냅니다. 아래 설명된 헤더 및 쿠키 주변 체크는 쿼리 매개 변수를 커버하지 않습니다. 어댑터를 사용하면 플랫폼은 쿼리 조건을 평가합니다.</p>
<p>Header 및 쿠키 조건은 자기 호스팅 및 어댑터와 함께 지원됩니다. 상태 헤더가 JavaScript가 참여하는 반복 헤드 필드와 같은 주변 값을 가지고 있지만, <code>400</code> 응답을 읽을 수 있는 것을 요청합니다. 자체 호스팅 요청은 소스가 경로와 일치하는 모든 조건을 검증합니다. 다른 매치자가 이미 프록시를 선택하더라도. 주문 일치는이 유효성을 변경하지 않습니다. 어댑터 빌드 경로는 상태가 프록시를 건너기 위해 플랫폼이 발생했을 때도 유효한 상태 헤더를 확인합니다.</p>
<p>쿠키 조건은 계속 여정의 앞에 검증하기 위해 반복된 쿠키 이름을 보내는 성냥사를 방출합니다. 이 요청은 <code>400</code> 응답을 원래 조건이 프록시를 건너갈 때와 대상은 JavaScript를 실행합니다.</p>
<p><code>Cookie</code> 헤드러 필드는 <code>;</code>의 값과 함께 이동하기 전에 결합됩니다. Standard Go <code>Cookie</code>s 메소드는이 형식을 지원합니다. <code>r.Header["Cookie"]</code>를 직접 읽는 코드는 한 요소가됩니다.</p>
<h2 id="examples">예제</h2>
<h3 id="rewriting-a-request">요청을 다시 작성</h3>
<p><code>proxy.Rewrite</code>을 호출하여 브라우저의 원래 URL을 유지하면서 다른 경로에 봉사합니다.</p>
<pre data-lang='go highlight={10,14} title="proxy.go"'><code>package proxy

import (
  "net/http"
  "nextjs.org/go/proxy"
)

func Proxy(w http.ResponseWriter, r *http.Request) {
  if r.URL.Path == "/old-path" {
    proxy.Rewrite(w, "/new-path")
    return
  }

  proxy.Next(w)
}</code></pre>
<h3 id="modifying-request-headers">modifying request 헤더</h3>
<p>들어오는 헤더를 복제, 변경, <code>proxy.WithRequestHeaders</code>로 전달. <code>r.Header</code> 대신 <code>r.Host</code>의 호스트를 유지, 그래서 당신은 헤더를 복제 할 때 명시적으로 설정.</p>
<pre data-lang='go highlight={10-14} title="proxy.go"'><code>package proxy

import (
  "net/http"
  "nextjs.org/go/proxy"
)

func Proxy(w http.ResponseWriter, r *http.Request) {
  headers := r.Header.Clone()
  headers.Set("Host", r.Host)
  headers.Set("x-proxy", "go")
  headers.Del("x-example")
  proxy.Next(w, proxy.WithRequestHeaders(headers))
}</code></pre>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>Config.Matcher</code>이 제한하지 않는 한 모든 요청에 프록시가 실행됩니다.</li>
<li><code>proxy.go</code>와 동일한 디렉터리에서 선택하면 <code>.go</code> 파일이 컴파일되어 <code>package proxy</code>와 같은 동일한 가져오기 패키지 이름을 사용해야 합니다. 이동은 제약 및 플랫폼 파일 이름 스프록스를 구축하고 <code>_test.go</code> 파일을 제외합니다. 디렉터리는 <code>package main</code>를 사용할 수 없습니다. Next.js는 별도의 프로그램 엔트리포인트를 생성합니다. 생성된 코드를 위해 예약된 <code>zz_next_route_*.go</code> 파일을 만들지 마십시오. 프로젝트 루트가 이미 Go 코드를 포함하면 <code>src/proxy.go</code>에서 프록시를 넣어 <code>proxy.go</code> 가져 오기 패키지에 공유 코드를 넣어.</li>
<li>Go Proxy는 App Router 애플리케이션에서만 지원됩니다. 프로젝트가 <code>pages</code> 디렉터리의 Pages Router 경로(<code>pages</code> 또는 API 경로)를 포함하거나 <code>i18n</code> 구성을 설정합니다. Custom <code>_app</code>, <code>_document</code> 및 <code>_error</code> 파일이 허용됩니다.</li>
<li><code>r.URL</code>은 JavaScript 프록시가 수신되는 요청 URL과 같은 예외로 일치하므로 Go Proxy는 동일한 리소스를 사용하도록 승인합니다.<ul>
<li><code>.rsc</code>에서 Query 값이 전송 된 것으로 유지됩니다.</li>
<li><code>nxtP</code> 또는 <code>nxtI</code>로 시작하는 Query 매개 변수는 전송됩니다.</li>
<li>세그먼트 prefetch 요청은 페이지의 URL을 사용합니다.</li>
<li>RSC 스프릭스가 제거된 후 <code>.rsc</code>에서 여전히 종료된 경로는 <code>%2Ersc</code>와 같은 퍼센트 인코딩을 통해 <code>404</code> 응답을 받을 수 있습니다.</li>
</ul>
</li>
<li>Proxy 실행하기 전에 <code>404</code> 응답을 수신, HTTP 요청 대상에서 리터 <code>#</code>을 요청합니다. 퍼센트 인코딩 <code>%23</code>는 지원됩니다.</li>
<li>쿼리 문자열을 64 KiB 이상 또는 4,096 매개 변수가 Go Proxy 실행 전에 <code>414 URI Too Long</code> 응답을 수신하는 쿼리 문자열을 요청합니다. 이 제한을 향해 빈 매개 변수 수.</li>
<li>하나의 프록시 파일만 지원됩니다. Go 및 JavaScript 프록시는 결합할 수 없습니다.</li>
<li>프록시는 gzip, zlib-wrapped deflate 및 Brotli 응답 압축을 지원합니다.</li>
<li>Go Proxy는 Turbopack을 필요하며 컴파일된 Go executable으로 실행합니다.</li>
<li>셀프 호스팅은 <code>next build</code> 및 <code>next start</code> 또는 <a href="#/docs/app/api-reference/config/next-config-js/output">output: 'standalone'</a>를 <code>node .next/standalone/server.js</code>로 사용합니다. <code>output: 'export'</code>는 지원되지 않습니다. 플랫폼 배포는 Go Middleware를 지원하는 어댑터가 필요합니다.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p><code>proxy.go</code> runs Go code before a request is routed, using Go's <code>net/http</code> APIs.</p>
<pre data-lang='go highlight={9,10} title="proxy.go"'><code>package proxy

import (
  "net/http"
  "nextjs.org/go/proxy"
)

func Proxy(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("x-proxy", "go")
  proxy.Next(w)
}</code></pre>
<p>To use it, enable <code>experimental.goRoutes</code>, follow the <a href="#/docs/app/api-reference/file-conventions/route-go#setup">Go setup</a>, and create <code>proxy.go</code> next to <code>app</code> (or inside <code>src</code>). Declare the <code>Proxy</code> function with the signature above in <code>proxy.go</code>. It can call helpers in compiled sibling <code>.go</code> files. A project can have only one Proxy file, so <code>proxy.go</code> cannot be combined with <code>proxy.ts</code> or <code>proxy.js</code>.</p>
<h2 id="reference">Reference</h2>
<p>Import <code>nextjs.org/go/proxy</code> for the Proxy helpers. This import requires a Go module: create one with <code>go mod init example.com/app</code> if your project does not have a <code>go.mod</code>. <code>next dev</code> and <code>next build</code> add the <code>nextjs.org/go</code> requirement and a replacement that points to the SDK in your installed <code>next</code> package.</p>
<table>
<thead>
<tr>
<th>Helper</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>proxy.Next(w, options...)</code></td>
<td>Continue routing the request.</td>
</tr>
<tr>
<td><code>proxy.Rewrite(w, destination, options...)</code></td>
<td>Route the request to another URL.</td>
</tr>
<tr>
<td>Return without calling either</td>
<td>Send the response written to <code>w</code> directly.</td>
</tr>
</tbody></table>
<p>Use standard Go APIs for everything else, such as <code>http.Redirect</code> for redirects and <code>http.SetCookie</code> for cookies. When the request continues or is rewritten, cookies set with <code>http.SetCookie</code> are available through <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a> in the page or route that handles it.</p>
<p>Relative destinations passed to <code>http.Redirect</code> or <code>proxy.Rewrite</code> resolve against the incoming request URL.</p>
<h3 id="withrequestheaders">WithRequestHeaders</h3>
<p>Pass <code>proxy.WithRequestHeaders(headers)</code> to <code>proxy.Next</code> or <code>proxy.Rewrite</code> to replace the downstream request headers. Omit the option or use <code>proxy.WithRequestHeaders(nil)</code> to keep them unchanged. An empty <code>http.Header{}</code> removes them all.</p>
<p>Hop-by-hop headers, such as <code>Connection</code>, <code>Keep-Alive</code>, <code>Upgrade</code>, <code>Transfer-Encoding</code>, and headers named by <code>Connection</code>, are ignored. Cloning <code>r.Header</code> also forwards <code>X-Forwarded-Proto</code> downstream. Delete it from the clone if the downstream request should not receive it.</p>
<h3 id="config">Config</h3>
<p>Declare <code>Config</code> in <code>proxy.go</code> to choose which requests run the proxy. Without a matcher, it runs on every request. Static configuration is read only from <code>proxy.go</code>; a <code>Config</code> declared in a sibling file is ignored, even though sibling functions compile with the proxy.</p>
<pre data-lang="go"><code>var Config = proxy.Config{
  Matcher: []proxy.Matcher{
    {Source: "/account/:path*"},
    {
      Source: "/special",
      Has: []proxy.Condition{{Type: "header", Key: "x-special"}},
    },
  },
}</code></pre>
<p>Use <code>Has</code> or <code>Missing</code> to test headers, cookies, query parameters, or the host. Values must be literals; calls and computed values are not supported.</p>
<p>Query conditions follow <code>proxy.ts</code> semantics: when a key is repeated, every value is tested. A <code>Has</code> condition matches when any value matches, and a <code>Missing</code> condition finds the key only when every value matches. An empty value never matches. For example, with <code>?resource=private&amp;resource=public</code>, a <code>Has</code> condition with <code>Key: "resource", Value: "private"</code> runs the proxy, whether the handler reads the first value (<code>r.URL.Query().Get</code>, <code>URLSearchParams.get</code>), the last, or all of them. The header and cookie ambiguity checks described below do not cover query parameters. With an adapter, the platform evaluates query conditions.</p>
<p>Header and cookie conditions are supported when self-hosting and with adapters. Requests whose condition headers have ambiguous values, such as repeated header fields that JavaScript joins but Go reads separately, receive a <code>400</code> response. Self-hosted requests validate every condition whose source matches the path, even if another matcher already selects the proxy. Reordering matchers does not change this validation. Adapter-built Go routes validate condition headers even when a condition causes the platform to skip the proxy.</p>
<p>Cookie conditions also emit a matcher that sends repeated cookie names to validation before routing continues. These requests receive a <code>400</code> response even when the original condition would skip the proxy and the destination runs JavaScript.</p>
<p>Repeated <code>Cookie</code> header fields are combined into one field with <code>; </code> between values before forwarding to Go. Standard Go cookie methods support this format; code reading <code>r.Header["Cookie"]</code> directly receives one element.</p>
<h2 id="examples">Examples</h2>
<h3 id="rewriting-a-request">Rewriting a request</h3>
<p>Call <code>proxy.Rewrite</code> to serve another path while keeping the original URL in the browser.</p>
<pre data-lang='go highlight={10,14} title="proxy.go"'><code>package proxy

import (
  "net/http"
  "nextjs.org/go/proxy"
)

func Proxy(w http.ResponseWriter, r *http.Request) {
  if r.URL.Path == "/old-path" {
    proxy.Rewrite(w, "/new-path")
    return
  }

  proxy.Next(w)
}</code></pre>
<h3 id="modifying-request-headers">Modifying request headers</h3>
<p>Clone the incoming headers, change them, and pass them with <code>proxy.WithRequestHeaders</code>. Go keeps the host in <code>r.Host</code> instead of <code>r.Header</code>, so set it explicitly when you clone the headers.</p>
<pre data-lang='go highlight={10-14} title="proxy.go"'><code>package proxy

import (
  "net/http"
  "nextjs.org/go/proxy"
)

func Proxy(w http.ResponseWriter, r *http.Request) {
  headers := r.Header.Clone()
  headers.Set("Host", r.Host)
  headers.Set("x-proxy", "go")
  headers.Del("x-example")
  proxy.Next(w, proxy.WithRequestHeaders(headers))
}</code></pre>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>Go Proxy runs on every request unless <code>Config.Matcher</code> limits it.</li>
<li>Other <code>.go</code> files that Go selects in the same directory as <code>proxy.go</code> compile with it and must use the same importable package name, such as <code>package proxy</code>. Go applies build constraints and platform filename suffixes and excludes <code>_test.go</code> files. The directory cannot use <code>package main</code>: Next.js generates a separate program entrypoint that imports it. Do not create <code>zz_next_route_*.go</code> files, which are reserved for generated code. If your project root already contains Go code, put the proxy in <code>src/proxy.go</code>, and put shared code in packages that <code>proxy.go</code> imports.</li>
<li>Go Proxy is only supported in App Router applications. A build fails when the project also contains Pages Router routes (pages or API routes in the <code>pages</code> directory) or sets the <code>i18n</code> configuration. Custom <code>_app</code>, <code>_document</code>, and <code>_error</code> files are allowed.</li>
<li><code>r.URL</code> matches the request URL that a JavaScript Proxy receives, with these exceptions so that Go Proxy authorizes the same resource the route uses:<ul>
<li>Query values ending in <code>.rsc</code> are kept as sent.</li>
<li>Query parameters whose names start with <code>nxtP</code> or <code>nxtI</code> are kept as sent.</li>
<li>Segment prefetch requests use the URL of their page.</li>
<li>Requests whose path still ends in <code>.rsc</code> after the RSC suffix is removed, including through percent-encoding such as <code>%2Ersc</code>, receive a <code>404</code> response before Go Proxy runs.</li>
</ul>
</li>
<li>Requests with a literal <code>#</code> anywhere in the HTTP request target, including its query string, receive a <code>404</code> response before Go Proxy runs. Percent-encoded <code>%23</code> remains supported.</li>
<li>Requests with a query string larger than 64 KiB or more than 4,096 parameters receive a <code>414 URI Too Long</code> response before Go Proxy runs. Empty parameters count toward this limit.</li>
<li>Only one proxy file is supported. Go and JavaScript proxies cannot be combined.</li>
<li>Go Proxy supports gzip, zlib-wrapped deflate, and Brotli response compression.</li>
<li>Go Proxy requires Turbopack and runs as a compiled Go executable.</li>
<li>Self-hosting uses <code>next build</code> and <code>next start</code>, or <a href="#/docs/app/api-reference/config/next-config-js/output"><code>output: 'standalone'</code></a> with <code>node .next/standalone/server.js</code>. <code>output: 'export'</code> is unsupported. Platform deployments require an adapter that supports Go middleware.</li>
</ul>
`
})
