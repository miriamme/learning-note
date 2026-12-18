registerDocument("/docs/app/api-reference/file-conventions/route-go", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>route.go</code>은 Go's <code>net/http</code> 요청 및 응답 API를 사용하여 App Router에서 Go Route Handler (API endpoint)를 정의합니다.</p>
<pre data-lang='go highlight={10} title="app/api/hello/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(map[string]string{"message": "Hello from Go!"})
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>루트 핸들러는 <code>experimental.goRoutes</code> 및 Turbopack을 요구합니다. Webpack은 지원되지 않습니다.</li>
<li>Route Handlers가 항상 동적으로 실행됩니다. JavaScript 경로 세그먼트 구성, ISR 및 <code>generateStaticParams</code>은 적용되지 않습니다.</li>
<li>컴파일된 실행 가능한 작업으로 이동 핸들러가 실행됩니다. JavaScript 및 TypeScript 핸들러, React 렌더링 및 Pages Router 페이지는 Node.js를 계속 사용합니다.</li>
</ul>
</blockquote>
<h2 id="setup">Setup</h2>
<p>Next.js 설정에서 실험을 활성화:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: { goRoutes: true },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: { goRoutes: true },
}</code></pre>
<p><code>PATH</code>에 1.24 또는 더 새로운 설치, 또는 <code>TURBOPACK_GO</code>를 실행할 수 있는 경로로 설정. <code>next dev</code> 및 <code>next build</code>에 필요한 이동. <code>next start</code>는 Go 컴파일러없이 컴파일된 실행을 실행한다. Go 핸들러없이 애플리케이션은 이동이 필요하지 않습니다.</p>
<p><code>nextjs.org/go/proxy</code>와 같은 SDK 패키지를 가져오려면 프로젝트가 Go 모듈을 필요로 합니다. <code>go.mod</code>에서 1.21 또는 newer를 사용하여 필요한 경우 이동 모드 init 예제.com/app로 하나 만들기. <code>next dev</code>를 추가하고 다음 build는 <code>nextjs.org/go</code> 요구 사항과 설치 된 다음 패키지에서 SDK에 대한 로컬 교체 포인트를 추가합니다. 업데이트된 <code>go.mod</code>를 시작합니다.</p>
<p>두 명령은 설치 된 SDK가 이동할 때 교체를 새로 고침하고 pnpm 업그레이드 후, 변경 사항을 로그합니다. CI 빌드 중에 <code>go.mod</code>을 업데이트 할 수 있습니다.</p>
<h2 id="reference">레퍼런스</h2>
<h3 id="http-methods">HTTP 메서드</h3>
<p><code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>route.go</code>이라는 최고 수준의 기능을 정의합니다. 각 기능은 <a href="#/docs/app/api-reference/file-conventions/route#http-methods">route.ts</a>와 동일한 방법 협약을 따르는 HTTP 방법을 처리합니다.</p>
<p>각 함수는 <code>http.ResponseWriter</code>과 <code>*http.Request</code>를 사용해야 하며, 그 순서로, 값이 반환되지 않습니다. Go 컴파일러는 경로에 컴파일할 때 서명을 검증합니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td>일치하는 함수를 가진 방법</td>
<td>함수를 호출합니다.</td>
</tr>
<tr>
<td><code>HEAD</code> 기능 없는 <code>HEAD</code></td>
<td><code>r.Method == "HEAD"</code>로 정의된 경우 Invoke <code>GET</code>. HTTP 서버는 응답 체 바이트를 억제합니다. 그렇지 않으면 <code>405</code>를 반환합니다.</td>
</tr>
<tr>
<td><code>OPTIONS</code> 기능 없는 <code>OPTIONS</code></td>
<td><code>204</code> 알파벳순으로 정렬된 경우, <code>OPTIONS</code> 및 <code>HEAD</code> fallback을 포함하여 헤더 목록 지원 방법을 허용한다.</td>
</tr>
<tr>
<td>일치하는 기능 없는 다른 방법</td>
<td><code>405</code>을 반환합니다.</td>
</tr>
</tbody></table>
<p>예를 들어, <code>GET</code> 및 <code>POST</code>를 정의하는 경로는 <code>Allow: GET, HEAD, OPTIONS, POST</code>로 <code>OPTIONS</code>에 자동으로 응답합니다. <code>HEAD</code> 또는 <code>OPTIONS</code>를 정의하여 자동 구현을 강화하십시오.</p>
<h3 id="parameters">매개변수</h3>
<h4 id="w-httpresponsewriter"><code>w http.ResponseWriter</code></h4>
<p><code>w</code>을 사용하여 Go's <code>net/http</code> API와 응답을 작성하십시오.</p>
<ul>
<li><code>w.Header()</code>는 <code>Content-Type</code>와 <code>Set-Cookie</code>를 포함하여 응답 우두머리를 놓습니다.</li>
<li><code>w.WriteHeader(status)</code>은 HTTP 상태를 설정합니다. 명시된 상태 없이, 첫 번째 바디는 <code>200</code>를 보냅니다.</li>
<li><code>w.Write(body)</code>는 응답 몸 바이트를 씁니다.</li>
</ul>
<p><code>WriteHeader</code>을 호출하거나 몸을 작성하기 전에 헤더를 설정합니다. 스트리밍 <code>http.Flusher</code>를 사용합니다. <a href="#/docs/app/api-reference/file-conventions/route-go#streaming">↗ streaming</a></p>
<h4 id="r-httprequest"><code>r *http.Request</code></h4>
<p><code>r</code>을 사용하여 들어오는 요청을 읽으십시오.</p>
<table>
<thead>
<tr>
<th>API</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td><code>r.Method</code></td>
<td>HTTP 메소드를 읽어보십시오.</td>
</tr>
<tr>
<td><code>r.PathValue("id")</code></td>
<td>디코딩 동적 매개 변수를 읽어보십시오. Catch-all 세그먼트는 <code>/</code>과 결합됩니다.</td>
</tr>
<tr>
<td><code>r.URL.Query()</code></td>
<td>반복된 값을 포함하여 쿼리 매개 변수를 읽어보십시오.</td>
</tr>
<tr>
<td><code>r.Header</code>, <code>r.Cookie()</code></td>
<td>다음의 proxy 처리 후 수신 헤더 및 쿠키를 읽어보십시오.</td>
</tr>
<tr>
<td><code>r.Body</code></td>
<td>스트림 요청 몸을 읽으십시오.</td>
</tr>
<tr>
<td><code>r.Context().Done()</code></td>
<td>클라이언트가 차단될 때 취소를 관찰하십시오.</td>
</tr>
</tbody></table>
<p>개발 및 자체 호스팅 배포에서 Next.js는 routing, rewrites 및 <a href="#/docs/app/api-reference/file-conventions/proxy">proxy.ts</a> 처리 후 핸들러를 선택합니다. 핸들러는 쿼리 및 <code>basePath</code>를 포함한 최종 목적지 URL을받습니다. 예를 들어, <code>/alias?sort=asc</code>는 <code>/users/123</code>에 <code>/users/123</code>로 이동할 수 있습니다. <code>/users/123?sort=asc</code>. <code>r.URL</code>, <code>r.RequestURI</code> 및 동적 매개 변수는 해당 목적지를 반영합니다.</p>
<h3 id="paramvalues"><code>ParamValues</code></h3>
<p>Next.js는 개별 디코딩 매개 변수 값을 읽는 경로 패키지에 대한 돕기를 생성합니다.</p>
<pre data-lang='go highlight={10} title="app/blog/[...slug]/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(ParamValues(r, "slug"))
}</code></pre>
<p><code>ParamValues(r, name)</code>은 <code>[]string</code>를 반환합니다. 단일 동적 세그먼트, 캐치 모든 세그먼트의 개별 값, 그리고 <code>nil</code>를 absent 매개 변수에 대한 반환합니다.</p>
<table>
<thead>
<tr>
<th>경로</th>
<th>URL</th>
<th><code>r.PathValue("slug")</code></th>
<th><code>ParamValues(r, "slug")</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/items/[slug]/route.go</code></td>
<td><code>/items/a</code></td>
<td><code>"a"</code></td>
<td><code>[]string{"a"}</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/route.go</code></td>
<td><code>/blog/a/b</code></td>
<td><code>"a/b"</code></td>
<td><code>[]string{"a", "b"}</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/route.go</code></td>
<td><code>/blog/a%2Fb/c</code></td>
<td><code>"a/b/c"</code></td>
<td><code>[]string{"a/b", "c"}</code></td>
</tr>
<tr>
<td><code>app/blog/[[...slug]]/route.go</code></td>
<td><code>/blog</code></td>
<td><code>""</code></td>
<td><code>nil</code></td>
</tr>
</tbody></table>
<p><code>ParamValues</code>을 사용하면 캐치 모든 세그먼트의 분리기에서 세그먼트 내에서 인코딩 된 슬래시를 구별해야 합니다.</p>
<h3 id="handler-convention">Handler Convention</h3>
<p>각 경로 디렉터리는 <code>package route</code>과 같은 정규 이동 패키지입니다. <code>package main</code>: Next.js는 프로그램 엔트리포인트를 생성하고 패키지로 경로 디렉터리를 가져올 수 없습니다. HTTP 메소드 함수는 <code>route.go</code>에 선언되어야 합니다. <code>.go</code> 파일을 sibling에서 선언된 함수는 핸들러로 등록되지 않습니다. Next.js는 경로 패키지에서 메서드 파견을 생성합니다. 생성된 코드를 위해 예약된 <code>zz_next_route_*.go</code> 파일을 만들지 마십시오.</p>
<p><code>route.go</code>과 함께 컴파일된 <code>.go</code> 파일을 동기화하고 동일한 패키지 이름을 사용해야 합니다. <code>route.go</code>의 핸들러는 그 파일에 선언된 돕기로 호출할 수 있습니다. 정상적인 파일 선택은 스트레인 패키지에 적용되며, 스트레인트, 플랫폼 파일명 suffixes, <code>_test.go</code> 파일을 제외합니다. <code>//go:build ignore</code> 발전기와 같은 Go excludes 파일은 <code>main</code>를 포함한 패키지 이름을 사용할 수 있습니다. 공유 패키지는 <code>internal</code> 패키지를 포함하여 일반 모듈 가져 오기를 사용할 수 있습니다. <code>&lt;module&gt;/internal/...</code> 또는 <code>&lt;module&gt;/app/internal/...</code>과 같은 경로 디렉터리에서 볼 수 있습니다. <code>app</code> 아래 경로.</p>
<p>직접 <code>go run</code> 및 <code>go test</code> 생성 된 래퍼 또는 <code>ParamValues</code>  헬퍼를 주사하지 않습니다. 다음을 통해 경로를 실행합니다.js는 통합을 테스트합니다. 괄호,괄호, 그리고 경로 디렉터리 이름의 다른 문자는 유효 이동 가져오기 경로를 형성할 필요가 없습니다: Next.js는 가상 디렉터리에서 경로 패키지를 컴파일하고 오류를 보고 원본 파일에 대한 추적을 쌓아. 동일한 이유를 들어 <code>.go</code> 파일이 <code>go:embed</code>로 <code>//line</code> 지시어로 이전된 소스를 출력한다. <code>go.mod</code>이 아닌 경로가 디렉터리 또는 프로젝트 내의 부모 디렉터리가 설치된 Go Toolchain의 언어 버전을 사용합니다.</p>
<p><code>next build</code>은 어댑터가 없거나 <code>next start</code>가 없는 한 실행 가능한 한 모든 경로 디렉터리를 컴파일하고, 모든 Go Route Handler를 제공하는 한 프로세스로 실행합니다. 실행 가능한 하나의 주요 모듈과 함께 하나의 이동 프로그램입니다, 그래서 모든 경로 디렉터리는 동일한 이동 모듈에 속하는, 또는 그 중 하나 <code>go.mod</code>을 가질 수있다. 어떤 경로에서 컴파일 오류가 발생하지 않습니다. 각 경로 디렉터리는 별도의 패키지이므로 다른 경로의 패키지 레벨 이름을 충돌하지 않으며, 각 경로는 <code>internal</code> 디렉터리 내부 경로와 같은 <code>internal</code> 패키지를 가져올 수 있습니다. <code>next dev</code>는 각 경로에 자체 컴파일하므로, 수정 recompiles는 경로만 컴파일합니다.</p>
<p>각 경로은 생산에 한 프로세스를 공유하기 때문에 프로세스 전체 상태도 공유됩니다. 패키지 초기화 (<code>init</code> 기능 및 패키지 레벨 변수) 각 경로가 실행될 때 Go 서버 프로세스가 시작될 때, 실행 환경. 공유 패키지는 프로세스 당 한 번 초기화. <code>http.DefaultServeMux</code>, <code>flag</code> 정의 또는 글로벌 레지스트리의 메트릭과 같은 프로세스 당 고유 한 등록, 두 개의 경로가 같은 것을 만들 때 충돌. 각 경로의 핸들러 내부의 그런 상태를 유지하거나 공유 패키지에서 한 번 등록하십시오. 서버 시작에서 초기화 실패 표면과 모든 이동 경로에 영향을 미칩니다. <code>next build</code>는 실행 패키지 초기화 없이 실행 가능한 컴파일을 컴파일하므로 초기화 중에만 사용된 구성은 실행시에 공급할 수 있습니다.</p>
<p>경로 지원 <code>app</code>, <code>src/app</code>, 경로 그룹, 동적 세그먼트. 이동 핸들러는 다른 경로 핸들러 또는 페이지와 URL을 공유 할 수 없습니다. <a href="#/docs/app/api-reference/file-conventions/route-groups">↗ route groups</a> <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic segments</a></p>
<h3 id="development-and-errors">개발 및 오류</h3>
<p>Turbopack 트랙 경로 소스, 파일, 로컬 가져오기 패키지, 모듈 메타 데이터 및 임베디드 자산을 동기화. 방아쇠 recompilation 편집. Compiler 실패는 이전의 성공적인 실행을 제공하는 대신 오류를 생성합니다. 소스를 수정하면 나중에 복구 할 수 있습니다.</p>
<p>unchanged 요청은 컴파일된 프로세스를 재사용합니다. 재건축 후, 새로운 요청은 교체를 사용하면서 초기 프로세스에 완료할 수 있습니다. 프로세스가 예기치 않게 종료되면, Active Request가 실패하고 나중에 요청이 다시 시작되었습니다. 생산에서, 1개의 과정은 각 이동 경로을 봉사합니다, 그래서 그것의 출구는 그들 전부에 영향을 줍니다. 개발에서 시작 실패는 소스 변경 또는 서버 재시작까지 캐시됩니다. 생산에서 나중에 요청은 실패한 시작을 나타냅니다.</p>
<p>핸들러는 HTTP 연결을 낙태합니다. 응답 헤더가 이미 전송되지 않은 경우에 오류 응답이 전송될 수 있습니다.</p>
<h2 id="examples">예제</h2>
<h3 id="cookies">Cookies</h3>
<p><code>r.Cookie</code>과 쿠키를 읽고 응답을 쓰기 전에 <code>http.SetCookie</code>로 설정하십시오.</p>
<pre data-lang='go highlight={10,17} title="app/api/cookies/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  theme := "light"
  if cookie, err := r.Cookie("theme"); err == nil {
    theme = cookie.Value
  }
  fmt.Fprint(w, theme)
}

func POST(w http.ResponseWriter, r *http.Request) {
  http.SetCookie(w, &amp;http.Cookie{
    Name: "theme",
    Value: "dark",
    Path: "/",
    HttpOnly: true,
    SameSite: http.SameSiteLaxMode,
  })
  w.WriteHeader(http.StatusNoContent)
}</code></pre>
<p>쿠키를 삭제하려면 동일한 이름과 경로와 부정적인 <code>MaxAge</code>과 쿠키를 설정합니다.</p>
<h3 id="headers">헤더</h3>
<p><code>r.Header.Get</code>과 <code>w.Header().Set</code> 응답 헤더를 설정한 요청 헤더를 읽으십시오:</p>
<pre data-lang='go highlight={10,11} title="app/api/headers/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "text/plain; charset=utf-8")
  w.Header().Set("Vary", "Accept-Language")
  fmt.Fprint(w, r.Header.Get("Accept-Language"))
}</code></pre>
<p><code>w.Header().Add</code>을 사용하여 여러 <code>Set-Cookie</code> 헤더를 포함한 여러 값을 추가합니다.</p>
<h3 id="redirects">Redirects</h3>
<p><code>http.Redirect</code>을 목적지와 상태로 사용하십시오:</p>
<pre data-lang='go highlight={6} title="app/api/redirect/route.go"'><code>package route

import "net/http"

func GET(w http.ResponseWriter, r *http.Request) {
  http.Redirect(w, r, "/login", http.StatusTemporaryRedirect)
}</code></pre>
<h3 id="dynamic-route-segments">동적 경로 세그먼트</h3>
<p><code>r.PathValue</code>을 사용하여 동적 세그먼트를 읽으십시오. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic segment</a></p>
<pre data-lang='go highlight={9} title="app/items/[slug]/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  fmt.Fprintf(w, "Item %s", r.PathValue("slug"))
}</code></pre>
<p><code>/items/a</code>의 <code>r.PathValue("slug")</code> 반환 <code>"a"</code>. 캐치 모든 및 옵션 캐치 모든 경로에 대 한, <a href="#/docs/app/api-reference/file-conventions/route-go#paramvalues">ParamValues</a>를 참조.</p>
<h3 id="url-query-parameters">URL Query 매개 변수</h3>
<p><code>r.URL.Query()</code>을 사용하여 쿼리 매개 변수를 읽습니다. <code>Get</code>는 첫 번째 값을 반환합니다. 맵을 색인하면 그 키에 대한 모든 값을 반환합니다.</p>
<pre data-lang='go highlight={9,12,13} title="app/api/search/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  query := r.URL.Query()
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(map[string]any{
    "query": query.Get("query"),
    "tags": query["tag"],
  })
}</code></pre>
<p><code>/api/search?query=hello&amp;tag=go&amp;tag=next</code>의 경우 응답은 <code>"query": "hello"</code> 및 <code>"tags": ["go", "next"]</code>를 포함합니다.</p>
<h3 id="streaming">스트리밍</h3>
<p><code>http.Flusher</code>과 각 응답 펑크를 씁니다. 클라이언트가 차단될 때 요청 컨텍스트를 관찰하십시오.</p>
<pre data-lang='go highlight={10,22,28} title="app/api/stream/route.go"'><code>package route

import (
  "fmt"
  "net/http"
  "time"
)

func GET(w http.ResponseWriter, r *http.Request) {
  flusher, ok := w.(http.Flusher)
  if !ok {
    http.Error(w, "Streaming unavailable", http.StatusInternalServerError)
    return
  }

  w.Header().Set("Content-Type", "text/plain; charset=utf-8")
  ticker := time.NewTicker(200 * time.Millisecond)
  defer ticker.Stop()

  for i := 0; i &lt; 3; i++ {
    select {
    case &lt;-r.Context().Done():
      return
    case &lt;-ticker.C:
      if _, err := fmt.Fprintf(w, "Chunk %d\\n", i+1); err != nil {
        return
      }
      flusher.Flush()
    }
  }
}</code></pre>
<p>배포 플랫폼은 자신의 버퍼링 및 타임 아웃 제한을 적용 할 수 있습니다.</p>
<h3 id="request-body">요청 본문</h3>
<p><code>json.NewDecoder</code>을 가진 JSON 요청 몸을 디코딩합니다:</p>
<pre data-lang='go highlight={13} title="app/items/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func POST(w http.ResponseWriter, r *http.Request) {
  var item struct {
    Name string \`json:"name"\`
  }
  r.Body = http.MaxBytesReader(w, r.Body, 1&lt;&lt;20)
  if err := json.NewDecoder(r.Body).Decode(&amp;item); err != nil {
    http.Error(w, "Invalid request body", http.StatusBadRequest)
    return
  }
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(item)
}</code></pre>
<p><code>http.MaxBytesReader</code>은 핸들러에 의해 요청된 신체 바이트 수를 제한합니다.</p>
<h3 id="request-body-formdata">Body FormData 요청</h3>
<p><code>r.ParseMultipartForm</code>을 사용하여 멀티 파트 양식 데이터를 읽으십시오. 그 인수는 메모리에서 열린 파일 데이터를 제한합니다. <code>http.MaxBytesReader</code>를 사용하여 전체 요청 신체 크기를 제한합니다.</p>
<pre data-lang='go highlight={7,12} title="app/api/form/route.go"'><code>package route

import "net/http"

func POST(w http.ResponseWriter, r *http.Request) {
  r.Body = http.MaxBytesReader(w, r.Body, 1&lt;&lt;20)
  if err := r.ParseMultipartForm(1 &lt;&lt; 20); err != nil {
    http.Error(w, "Invalid form data", http.StatusBadRequest)
    return
  }
  defer r.MultipartForm.RemoveAll()
  name := r.FormValue("name")
  w.Header().Set("Content-Type", "text/plain; charset=utf-8")
  w.Write([]byte(name))
}</code></pre>
<p>URL 인코딩된 형태를 위해, 대신 <code>r.ParseForm</code>를 사용하십시오.</p>
<h3 id="cors">CORS</h3>
<p>응답에 CORS 우두머리를 놓으십시오. 미리 발광 응답이 이 우두머리를 필요로 할 때 <code>OPTIONS</code>를 명시적으로 정의하십시오; 자동적인 <code>OPTIONS</code> 응답은 <code>Allow</code>만 공급합니다.</p>
<pre data-lang='go highlight={9,14} title="app/api/cors/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  setCORSHeaders(w)
  fmt.Fprint(w, "Hello from Go!")
}

func OPTIONS(w http.ResponseWriter, r *http.Request) {
  setCORSHeaders(w)
  w.WriteHeader(http.StatusNoContent)
}

func setCORSHeaders(w http.ResponseWriter) {
  w.Header().Set("Access-Control-Allow-Origin", "*")
  w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
  w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
}</code></pre>
<p>여러 경로의 CORS 헤더를 설정하려면 <a href="#/docs/app/api-reference/file-conventions/proxy#cors">프록시</a> 또는 <code>next.config</code> 헤더를 사용하십시오. <a href="#/docs/app/api-reference/config/next-config-js/headers#cors">↗ next.config headers</a></p>
<h3 id="webhooks">Webhooks</h3>
<p>webhook 서명을 확인하기 전에 원시 요청 바디를 읽으십시오. JSON decoding은 서명된 공급자를 변경할 수 있습니다.</p>
<pre data-lang='go highlight={10} title="app/api/webhook/route.go"'><code>package route

import (
  "io"
  "net/http"
)

func POST(w http.ResponseWriter, r *http.Request) {
  r.Body = http.MaxBytesReader(w, r.Body, 1&lt;&lt;20)
  body, err := io.ReadAll(r.Body)
  if err != nil {
    http.Error(w, "Invalid webhook body", http.StatusBadRequest)
    return
  }
  // Verify the provider's signature against body before processing the event.
  _ = body
  w.WriteHeader(http.StatusNoContent)
}</code></pre>
<p>핸들러가 <code>r.Body</code>을 직접 읽고 페이지를 사용하지 마십시오. 라우터 <code>bodyParser</code> 구성.</p>
<h3 id="non-ui-responses">Non-UI 응답</h3>
<p>내용 유형 설정 및 XML 또는 기타 비 UI 콘텐츠를 반환하는 응답 몸을 쓰기:</p>
<pre data-lang='go highlight={9} title="app/rss.xml/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/rss+xml; charset=utf-8")
  fmt.Fprint(w, \`&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;rss version="2.0"&gt;&lt;channel&gt;
  &lt;title&gt;My Blog&lt;/title&gt;
  &lt;link&gt;https://example.com&lt;/link&gt;
  &lt;description&gt;Latest posts&lt;/description&gt;
&lt;/channel&gt;&lt;/rss&gt;\`)
}</code></pre>
<h3 id="sharing-response-logic">Sharing 응답 로그</h3>
<p>방법 기능은 다른 응답 상태를 설정하면서 unexported 돕기로 호출 할 수 있습니다.</p>
<pre data-lang='go highlight={9,13} title="app/users/[id]/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  writeUser(w, r, http.StatusOK)
}

func POST(w http.ResponseWriter, r *http.Request) {
  writeUser(w, r, http.StatusCreated)
}

func writeUser(w http.ResponseWriter, r *http.Request, status int) {
  w.WriteHeader(status)
  fmt.Fprintf(w, "User %s", r.PathValue("id"))
}</code></pre>
<h3 id="segment-config-options">Segment Config 옵션</h3>
<p><code>route.ts</code>의 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a> 내보내기과 마찬가지로 <code>route.go</code>는 패키지 레벨 <code>MaxDuration</code>을 선언 할 수 있습니다.</p>
<pre data-lang='go title="app/api/route.go"'><code>const MaxDuration = 30</code></pre>
<p><code>MaxDuration</code>은 초에 긍정적 인 정수 리터럴이며 <code>const</code> 또는 <code>var</code>, untyped 또는 <code>int</code>와 같은 정수 유형으로 선언됩니다. <code>time.Duration</code> 타입은 <code>30</code> 나노초로 <code>30</code>를 읽기 때문에 빌드 오류입니다. <code>route.go</code> 자체만 읽고, statically: 다른 값, arithmetic, 환경 읽는 것은 오류를 구축합니다. deprecated <code>preferredRegion</code> 옵션은 지원되지 않습니다.</p>
<p>Route Handlers는 항상 동적으로 실행됩니다. <code>dynamic</code>, <code>revalidate</code>, <code>fetchCache</code>, <code>runtime</code>와 같은 JavaScript 내보내기은 Go 핸들러를 구성하지 않습니다. ISR, <code>generateStaticParams</code>, Server Action 및 React 실행은 Go route에 대한 지원이 없습니다.</p>
<h2 id="deployment">Deployment</h2>
<p>자체 호스팅을 위해 Turbopack <code>next build</code> 및 <code>next start</code>를 사용하십시오. <code>.next/server</code>의 동일한 운영 체제와 아키텍처에 구축을 다시 할 때 완전한 <code>.next</code> 출력을 복사합니다. 각 원어민 descriptor는 <code>.native.json.nft.json</code>의 추적을 공유 실행할 수 있습니다.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/output">output: 'standalone'</a>은 <code>.next/standalone</code>로 공유된 Go 실행을 권한을 부여하므로 <code>node .next/standalone/server.js</code>는 Go Toolchain 없이 Go routes를 제공합니다. 독립 출력은 빌드 머신의 운영 체제와 아키텍처를 나타냅니다.</p>
<p>Route Handlers는 빌드 타임 사전 렌더링 모드가 없습니다. <a href="#/docs/app/guides/static-exports#route-handlers">output: 'export'</a>의 정적 응답 파일을 생성 할 수 없습니다.</p>
<p>어댑터 배포는 <code>runtime: 'go'</code>을 지원하는 어댑터를 요구합니다. 어댑터는 모든 Go Route Handler를 하나의 실행 가능한 상태로 컴파일하고 모든 Go route outputs는 <code>filePath</code>를 공유합니다. 플랫폼은 <code>x-matched-path</code> 헤더를 통해 각 요청의 출력을 선택하여 각 출력이 자체 프로세스를 가지고있을 때도 선택한다. 요청은 경로명에 의해 다른 컴파일된 핸들러를 선택할 수 없습니다. 플랫폼은 <code>x-matched-path</code>을 설정하고 전송된 클라이언트를 어떤 값을 제거해야 합니다. 그렇지 않으면 클라이언트는 어떤 이동 출력을 선택할 수 있습니다. <code>next start</code>로, Next.js 경로는 각 요청을 통해 선택한 경로의 정확한 경로로 클라이언트 기반 <code>x-matched-path</code>를 대체하고, Go 프로세스에 대한 요청을 인증합니다. 어댑터 출력 및 invoking Go Entrypoints for Packaging 및 HTTP 서버 계약 참조. 배포 플랫폼은 routing, rewrite, 프록시 실행을 소유합니다. 응답 완료 후 작업은 완료 보증이 없습니다. <a href="#/docs/app/api-reference/adapters/output-types#app-routes-outputsapproutes">↗ Go adapter outputs</a> <a href="#/docs/app/api-reference/adapters/invoking-entrypoints#go-runtime-runtime-go">↗ invoking Go entrypoints</a></p>
<h2 id="build-and-runtime-limitations">Build 및 Runtime Limitations</h2>
<ul>
<li>WebSocket 업그레이드 및 HTTP 예고편은 지원되지 않습니다.</li>
<li>어댑터는 x- 일치-path 헤더가 <code>app/index/docs/route.go</code>와 같은 자체를 선택할 수 없는 이동 경로를 거부합니다. <code>/docs</code>로 읽는 경로는 <code>?</code> 또는 <code>#</code>, 또는 <code>[id]</code> 경로 옆에 <code>%5Bid%5D</code>와 같은 리터 폴더가 매핑됩니다. 모든 생산 빌드는 공간과 함께 끝나는 폴더 이름을 거부하거나 제어 문자를 포함합니다. <code>next dev</code> warns는 모두에 대해.</li>
<li>Runtime 파일 읽기는 추적되지 않습니다. Go 핸들러로 배송 된 자산에 대한 <code>go:embed</code>을 사용하십시오.</li>
<li>핸들러가 프로세스 환경을 읽습니다. <code>next.config</code> 환경 인 린닝은 적용되지 않습니다.</li>
<li>빌드는 CGO를 사용하여 호스트 운영 체제와 아키텍처를 대상으로합니다. 빌드 환경은 배포 실행 시간을 일치해야 합니다.</li>
<li>의존도는 CGO를 사용하지 않고 이미 선택한 툴체인의 모듈 캐시로 다운로드해야 합니다. 빌드는 의존도를 다운로드하거나 <code>go.sum</code>을 수정하지 않습니다. Next.js는 <code>go.mod</code>의 Go SDK 항목을 관리합니다.</li>
<li>작업 공간, 버전 모듈 교체, <code>turbopack.root</code> 외부 디렉터리 교체, 공급 업체, 소스 symlinks 및 크로스 컴파일은 지원되지 않습니다. <code>nextjs.org/go</code> 매핑과 같은 디렉터리 교체가 지원됩니다.</li>
<li>동일한 실험은 <a href="#/docs/app/api-reference/file-conventions/proxy-go">proxy.go</a>을 가능하게 합니다. API 경로, <code>page.go</code>, <code>layout.go</code>를 지원하지 않습니다.</li>
</ul>
<p>Turbopack의 파일 시스템 캐시를 지원하고 캐시를 구축하십시오. Unchanged executables는 서버나 빌드 프로세스를 통해 재사용될 수 있습니다. 소스 파일, 종속, 임베디드 자산, 생성 된 래퍼, 도구 체인 설정 및 컴파일 대상은 유효성에 참여합니다.</p>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p><code>route.go</code> defines a Go Route Handler (API endpoint) in the App Router using Go's <code>net/http</code> request and response APIs.</p>
<pre data-lang='go highlight={10} title="app/api/hello/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(map[string]string{"message": "Hello from Go!"})
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Go Route Handlers require <code>experimental.goRoutes</code> and Turbopack. Webpack is unsupported.</li>
<li>Go Route Handlers always execute dynamically. JavaScript route segment configuration, ISR, and <code>generateStaticParams</code> do not apply.</li>
<li>Go handlers run as compiled executables. JavaScript and TypeScript handlers, React rendering, and Pages Router pages continue to use Node.js.</li>
</ul>
</blockquote>
<h2 id="setup">Setup</h2>
<p>Enable the experiment in your Next.js configuration:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: { goRoutes: true },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: { goRoutes: true },
}</code></pre>
<p>Install Go 1.24 or newer on <code>PATH</code>, or set <code>TURBOPACK_GO</code> to its executable path. Go is required for <code>next dev</code> and <code>next build</code>. <code>next start</code> runs the compiled executables without the Go compiler. Applications without Go handlers do not require Go.</p>
<p>To import SDK packages such as <code>nextjs.org/go/proxy</code>, your project needs a Go module. Create one with <code>go mod init example.com/app</code> if needed, using <code>go 1.21</code> or newer in <code>go.mod</code>. <code>next dev</code> and <code>next build</code> add the <code>nextjs.org/go</code> requirement and a local replacement pointing to the SDK in your installed <code>next</code> package. Commit the updated <code>go.mod</code>.</p>
<p>Both commands refresh the replacement when the installed SDK moves, including after pnpm upgrades, and log any changes. This can update a committed <code>go.mod</code> during CI builds.</p>
<h2 id="reference">Reference</h2>
<h3 id="http-methods">HTTP Methods</h3>
<p>Define top-level functions named <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code>, or <code>OPTIONS</code> in <code>route.go</code>. Each function handles the corresponding HTTP method, following the same method conventions as <a href="#/docs/app/api-reference/file-conventions/route#http-methods"><code>route.ts</code></a>.</p>
<p>Each function must accept <code>http.ResponseWriter</code> and <code>*http.Request</code>, in that order, and return no value. The Go compiler validates the signatures when compiling the route.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td>A method with a matching function</td>
<td>Invoke that function.</td>
</tr>
<tr>
<td><code>HEAD</code> without a <code>HEAD</code> function</td>
<td>Invoke <code>GET</code> if defined, with <code>r.Method == "HEAD"</code>. The HTTP server suppresses response body bytes. Otherwise, return <code>405</code>.</td>
</tr>
<tr>
<td><code>OPTIONS</code> without an <code>OPTIONS</code> function</td>
<td>Return <code>204</code> with an alphabetically sorted <code>Allow</code> header listing supported methods, including <code>OPTIONS</code> and the <code>HEAD</code> fallback when <code>GET</code> is defined.</td>
</tr>
<tr>
<td>Other methods without a matching function</td>
<td>Return <code>405</code>.</td>
</tr>
</tbody></table>
<p>For example, a route defining <code>GET</code> and <code>POST</code> automatically responds to <code>OPTIONS</code> with <code>Allow: GET, HEAD, OPTIONS, POST</code>. Define <code>HEAD</code> or <code>OPTIONS</code> to override their automatic implementations.</p>
<h3 id="parameters">Parameters</h3>
<h4 id="w-httpresponsewriter"><code>w http.ResponseWriter</code></h4>
<p>Use <code>w</code> to write the response with Go's <code>net/http</code> APIs:</p>
<ul>
<li><code>w.Header()</code> sets response headers, including <code>Content-Type</code> and <code>Set-Cookie</code>.</li>
<li><code>w.WriteHeader(status)</code> sets the HTTP status. Without an explicit status, the first body write sends <code>200</code>.</li>
<li><code>w.Write(body)</code> writes response body bytes.</li>
</ul>
<p>Set headers before calling <code>WriteHeader</code> or writing the body. Use <code>http.Flusher</code> for <a href="#/docs/app/api-reference/file-conventions/route-go#streaming">streaming</a>.</p>
<h4 id="r-httprequest"><code>r *http.Request</code></h4>
<p>Use <code>r</code> to read the incoming request:</p>
<table>
<thead>
<tr>
<th>API</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>r.Method</code></td>
<td>Read the HTTP method.</td>
</tr>
<tr>
<td><code>r.PathValue("id")</code></td>
<td>Read a decoded dynamic parameter. Catch-all segments are joined with <code>/</code>.</td>
</tr>
<tr>
<td><code>r.URL.Query()</code></td>
<td>Read query parameters, including repeated values.</td>
</tr>
<tr>
<td><code>r.Header</code>, <code>r.Cookie()</code></td>
<td>Read incoming headers and cookies after Next.js proxy processing.</td>
</tr>
<tr>
<td><code>r.Body</code></td>
<td>Read the streamed request body.</td>
</tr>
<tr>
<td><code>r.Context().Done()</code></td>
<td>Observe cancellation when the client disconnects.</td>
</tr>
</tbody></table>
<p>In development and self-hosted deployments, Next.js selects the handler after routing, rewrites, and <a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy.ts</code></a> processing. The handler receives the final destination URL, including its query and any <code>basePath</code>. For example, <code>/alias?sort=asc</code> rewritten to <code>/users/123</code> reaches Go as <code>/users/123?sort=asc</code>. <code>r.URL</code>, <code>r.RequestURI</code>, and dynamic parameters reflect that destination.</p>
<h3 id="paramvalues"><code>ParamValues</code></h3>
<p>Next.js generates a helper in the route package for reading individual decoded parameter values:</p>
<pre data-lang='go highlight={10} title="app/blog/[...slug]/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(ParamValues(r, "slug"))
}</code></pre>
<p><code>ParamValues(r, name)</code> returns a <code>[]string</code>. It returns one value for a single dynamic segment, individual values for a catch-all segment, and <code>nil</code> for an absent parameter.</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>URL</th>
<th><code>r.PathValue("slug")</code></th>
<th><code>ParamValues(r, "slug")</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/items/[slug]/route.go</code></td>
<td><code>/items/a</code></td>
<td><code>"a"</code></td>
<td><code>[]string{"a"}</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/route.go</code></td>
<td><code>/blog/a/b</code></td>
<td><code>"a/b"</code></td>
<td><code>[]string{"a", "b"}</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/route.go</code></td>
<td><code>/blog/a%2Fb/c</code></td>
<td><code>"a/b/c"</code></td>
<td><code>[]string{"a/b", "c"}</code></td>
</tr>
<tr>
<td><code>app/blog/[[...slug]]/route.go</code></td>
<td><code>/blog</code></td>
<td><code>""</code></td>
<td><code>nil</code></td>
</tr>
</tbody></table>
<p>Use <code>ParamValues</code> when you need to distinguish an encoded slash within a segment from the separator between catch-all segments.</p>
<h3 id="handler-convention">Handler Convention</h3>
<p>Each route directory is an ordinary Go package, such as <code>package route</code>. It cannot be <code>package main</code>: Next.js generates the program entrypoint and imports the route directory as a package. HTTP method functions must be declared in <code>route.go</code>; functions declared only in sibling <code>.go</code> files are not registered as handlers. Next.js generates method dispatch in the route package. Do not create <code>zz_next_route_*.go</code> files, which are reserved for generated code.</p>
<p>Sibling <code>.go</code> files compile together with <code>route.go</code> and must use the same package name. Handlers in <code>route.go</code> can call helpers declared in those files. Go applies its normal file selection to the route package, including build constraints, platform filename suffixes, and excluding <code>_test.go</code> files. Files that Go excludes, such as a <code>//go:build ignore</code> generator, can use any package name, including <code>main</code>. Shared packages can use ordinary module imports, including <code>internal</code> packages that are visible from the route directory, such as <code>&lt;module&gt;/internal/...</code> or <code>&lt;module&gt;/app/internal/...</code> for a route under <code>app</code>.</p>
<p>Direct <code>go run</code> and <code>go test</code> do not inject the generated wrapper or <code>ParamValues</code> helper. Run the route through Next.js to test its integration. Brackets, parentheses, and other characters in route directory names do not need to form valid Go import paths: Next.js compiles the route package from a virtual directory and reports errors and stack traces against the original files. For the same reason, embedding a <code>.go</code> file from the route directory itself with <code>go:embed</code> yields its source preceded by a <code>//line</code> directive. A route without a <code>go.mod</code> in its directory or a parent directory within the project uses the language version of the installed Go toolchain.</p>
<p><code>next build</code> compiles all route directories into one executable, with or without an adapter, and <code>next start</code> runs it as one process that serves every Go Route Handler. The executable is one Go program with one main module, so every route directory must belong to the same Go module, or none of them may have a <code>go.mod</code>. A compile error in any Go route fails the build for all of them. Each route directory remains a separate package, so package-level names in different routes do not conflict, and each route can import the same <code>internal</code> packages as in development, including routes inside an <code>internal</code> directory. <code>next dev</code> compiles each route on its own, so an edit recompiles only that route.</p>
<p>Because every route shares one process in production, process-wide state is shared too. Package initialization (<code>init</code> functions and package-level variables) of every route runs when the Go server process starts, using its runtime environment. Shared packages initialize once per process. Registrations that must be unique per process, such as patterns on <code>http.DefaultServeMux</code>, <code>flag</code> definitions, or metrics in a global registry, conflict when two routes make the same one. Keep such state inside each route's handlers, or register it once in a shared package. Initialization failures surface at server startup and affect every Go route. <code>next build</code> compiles the executable without running package initialization, so configuration used only during initialization can be supplied at runtime.</p>
<p>Go routes support <code>app</code>, <code>src/app</code>, <a href="#/docs/app/api-reference/file-conventions/route-groups">route groups</a>, and <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic segments</a>. A Go handler cannot share its URL with another Route Handler or page.</p>
<h3 id="development-and-errors">Development and Errors</h3>
<p>Turbopack tracks route sources, sibling files, local imported packages, module metadata, and embedded assets. Edits trigger recompilation. Compiler failures produce errors instead of serving the previous successful executable. Fixing the source allows later requests to recover.</p>
<p>Unchanged requests reuse the compiled process. After a rebuild, new requests use the replacement while in-flight requests can finish on the previous process for a limited time. If a process exits unexpectedly, active requests fail and later requests restart it. In production, one process serves every Go route, so its exit affects all of them. In development, a startup failure remains cached until the source changes or the server restarts. In production, a later request retries a failed startup.</p>
<p>A handler panic aborts its HTTP connection. An error response can be sent only if response headers have not already been sent.</p>
<h2 id="examples">Examples</h2>
<h3 id="cookies">Cookies</h3>
<p>Read cookies with <code>r.Cookie</code> and set them with <code>http.SetCookie</code> before writing the response:</p>
<pre data-lang='go highlight={10,17} title="app/api/cookies/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  theme := "light"
  if cookie, err := r.Cookie("theme"); err == nil {
    theme = cookie.Value
  }
  fmt.Fprint(w, theme)
}

func POST(w http.ResponseWriter, r *http.Request) {
  http.SetCookie(w, &amp;http.Cookie{
    Name: "theme",
    Value: "dark",
    Path: "/",
    HttpOnly: true,
    SameSite: http.SameSiteLaxMode,
  })
  w.WriteHeader(http.StatusNoContent)
}</code></pre>
<p>To delete a cookie, set a cookie with the same name and path and a negative <code>MaxAge</code>.</p>
<h3 id="headers">Headers</h3>
<p>Read request headers with <code>r.Header.Get</code> and set response headers with <code>w.Header().Set</code>:</p>
<pre data-lang='go highlight={10,11} title="app/api/headers/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "text/plain; charset=utf-8")
  w.Header().Set("Vary", "Accept-Language")
  fmt.Fprint(w, r.Header.Get("Accept-Language"))
}</code></pre>
<p>Use <code>w.Header().Add</code> to append multiple values, including multiple <code>Set-Cookie</code> headers.</p>
<h3 id="redirects">Redirects</h3>
<p>Use <code>http.Redirect</code> with the destination and status:</p>
<pre data-lang='go highlight={6} title="app/api/redirect/route.go"'><code>package route

import "net/http"

func GET(w http.ResponseWriter, r *http.Request) {
  http.Redirect(w, r, "/login", http.StatusTemporaryRedirect)
}</code></pre>
<h3 id="dynamic-route-segments">Dynamic Route Segments</h3>
<p>Use <code>r.PathValue</code> to read a <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic segment</a>:</p>
<pre data-lang='go highlight={9} title="app/items/[slug]/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  fmt.Fprintf(w, "Item %s", r.PathValue("slug"))
}</code></pre>
<p>For <code>/items/a</code>, <code>r.PathValue("slug")</code> returns <code>"a"</code>. For catch-all and optional catch-all routes, see <a href="#/docs/app/api-reference/file-conventions/route-go#paramvalues"><code>ParamValues</code></a>.</p>
<h3 id="url-query-parameters">URL Query Parameters</h3>
<p>Use <code>r.URL.Query()</code> to read query parameters. <code>Get</code> returns the first value; indexing the map returns all values for that key.</p>
<pre data-lang='go highlight={9,12,13} title="app/api/search/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  query := r.URL.Query()
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(map[string]any{
    "query": query.Get("query"),
    "tags": query["tag"],
  })
}</code></pre>
<p>For <code>/api/search?query=hello&amp;tag=go&amp;tag=next</code>, the response contains <code>"query": "hello"</code> and <code>"tags": ["go", "next"]</code>.</p>
<h3 id="streaming">Streaming</h3>
<p>Write and flush each response chunk with <code>http.Flusher</code>. Observe the request context to stop work when the client disconnects:</p>
<pre data-lang='go highlight={10,22,28} title="app/api/stream/route.go"'><code>package route

import (
  "fmt"
  "net/http"
  "time"
)

func GET(w http.ResponseWriter, r *http.Request) {
  flusher, ok := w.(http.Flusher)
  if !ok {
    http.Error(w, "Streaming unavailable", http.StatusInternalServerError)
    return
  }

  w.Header().Set("Content-Type", "text/plain; charset=utf-8")
  ticker := time.NewTicker(200 * time.Millisecond)
  defer ticker.Stop()

  for i := 0; i &lt; 3; i++ {
    select {
    case &lt;-r.Context().Done():
      return
    case &lt;-ticker.C:
      if _, err := fmt.Fprintf(w, "Chunk %d\\n", i+1); err != nil {
        return
      }
      flusher.Flush()
    }
  }
}</code></pre>
<p>Deployment platforms may apply their own buffering and timeout limits.</p>
<h3 id="request-body">Request Body</h3>
<p>Decode a JSON request body with <code>json.NewDecoder</code>:</p>
<pre data-lang='go highlight={13} title="app/items/route.go"'><code>package route

import (
  "encoding/json"
  "net/http"
)

func POST(w http.ResponseWriter, r *http.Request) {
  var item struct {
    Name string \`json:"name"\`
  }
  r.Body = http.MaxBytesReader(w, r.Body, 1&lt;&lt;20)
  if err := json.NewDecoder(r.Body).Decode(&amp;item); err != nil {
    http.Error(w, "Invalid request body", http.StatusBadRequest)
    return
  }
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(item)
}</code></pre>
<p><code>http.MaxBytesReader</code> limits the number of request body bytes read by the handler.</p>
<h3 id="request-body-formdata">Request Body FormData</h3>
<p>Use <code>r.ParseMultipartForm</code> to read multipart form data. Its argument limits the file data held in memory; use <code>http.MaxBytesReader</code> to limit the total request body size.</p>
<pre data-lang='go highlight={7,12} title="app/api/form/route.go"'><code>package route

import "net/http"

func POST(w http.ResponseWriter, r *http.Request) {
  r.Body = http.MaxBytesReader(w, r.Body, 1&lt;&lt;20)
  if err := r.ParseMultipartForm(1 &lt;&lt; 20); err != nil {
    http.Error(w, "Invalid form data", http.StatusBadRequest)
    return
  }
  defer r.MultipartForm.RemoveAll()
  name := r.FormValue("name")
  w.Header().Set("Content-Type", "text/plain; charset=utf-8")
  w.Write([]byte(name))
}</code></pre>
<p>For URL-encoded forms, use <code>r.ParseForm</code> instead.</p>
<h3 id="cors">CORS</h3>
<p>Set CORS headers on the response. Define <code>OPTIONS</code> explicitly when a preflight response needs these headers; the automatic <code>OPTIONS</code> response only supplies <code>Allow</code>.</p>
<pre data-lang='go highlight={9,14} title="app/api/cors/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  setCORSHeaders(w)
  fmt.Fprint(w, "Hello from Go!")
}

func OPTIONS(w http.ResponseWriter, r *http.Request) {
  setCORSHeaders(w)
  w.WriteHeader(http.StatusNoContent)
}

func setCORSHeaders(w http.ResponseWriter) {
  w.Header().Set("Access-Control-Allow-Origin", "*")
  w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
  w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
}</code></pre>
<p>To set CORS headers for multiple routes, use <a href="#/docs/app/api-reference/file-conventions/proxy#cors">Proxy</a> or <a href="#/docs/app/api-reference/config/next-config-js/headers#cors"><code>next.config</code> headers</a>.</p>
<h3 id="webhooks">Webhooks</h3>
<p>Read the raw request body before verifying a webhook signature. JSON decoding can change the representation a provider signed.</p>
<pre data-lang='go highlight={10} title="app/api/webhook/route.go"'><code>package route

import (
  "io"
  "net/http"
)

func POST(w http.ResponseWriter, r *http.Request) {
  r.Body = http.MaxBytesReader(w, r.Body, 1&lt;&lt;20)
  body, err := io.ReadAll(r.Body)
  if err != nil {
    http.Error(w, "Invalid webhook body", http.StatusBadRequest)
    return
  }
  // Verify the provider's signature against body before processing the event.
  _ = body
  w.WriteHeader(http.StatusNoContent)
}</code></pre>
<p>Go handlers read <code>r.Body</code> directly and do not use the Pages Router <code>bodyParser</code> configuration.</p>
<h3 id="non-ui-responses">Non-UI Responses</h3>
<p>Set the content type and write the response body to return XML or other non-UI content:</p>
<pre data-lang='go highlight={9} title="app/rss.xml/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/rss+xml; charset=utf-8")
  fmt.Fprint(w, \`&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;rss version="2.0"&gt;&lt;channel&gt;
  &lt;title&gt;My Blog&lt;/title&gt;
  &lt;link&gt;https://example.com&lt;/link&gt;
  &lt;description&gt;Latest posts&lt;/description&gt;
&lt;/channel&gt;&lt;/rss&gt;\`)
}</code></pre>
<h3 id="sharing-response-logic">Sharing Response Logic</h3>
<p>Method functions can call an unexported helper while setting different response statuses:</p>
<pre data-lang='go highlight={9,13} title="app/users/[id]/route.go"'><code>package route

import (
  "fmt"
  "net/http"
)

func GET(w http.ResponseWriter, r *http.Request) {
  writeUser(w, r, http.StatusOK)
}

func POST(w http.ResponseWriter, r *http.Request) {
  writeUser(w, r, http.StatusCreated)
}

func writeUser(w http.ResponseWriter, r *http.Request, status int) {
  w.WriteHeader(status)
  fmt.Fprintf(w, "User %s", r.PathValue("id"))
}</code></pre>
<h3 id="segment-config-options">Segment Config Options</h3>
<p>Like the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration"><code>maxDuration</code></a> export in <code>route.ts</code>, <code>route.go</code> can declare a package-level <code>MaxDuration</code>:</p>
<pre data-lang='go title="app/api/route.go"'><code>const MaxDuration = 30</code></pre>
<p><code>MaxDuration</code> is a positive integer literal in seconds, declared as a <code>const</code> or <code>var</code>, untyped or with an integer type such as <code>int</code>. A <code>time.Duration</code> type is a build error, because Go reads <code>30</code> as 30 nanoseconds there. Only <code>route.go</code> itself is read, statically: calls, references to other values, arithmetic, and environment reads are build errors. The deprecated <code>preferredRegion</code> option is not supported.</p>
<p>Go Route Handlers always execute dynamically. JavaScript exports such as <code>dynamic</code>, <code>revalidate</code>, <code>fetchCache</code>, and <code>runtime</code> do not configure Go handlers. ISR, <code>generateStaticParams</code>, Server Actions, and React execution are unsupported for Go routes.</p>
<h2 id="deployment">Deployment</h2>
<p>For self-hosting, use Turbopack <code>next build</code> and <code>next start</code>. Copy the complete <code>.next</code> output when relocating a build on the same operating system and architecture, preserving executable permissions under <code>.next/server</code>. Each native descriptor has a <code>.native.json.nft.json</code> trace listing the shared executable.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/output"><code>output: 'standalone'</code></a> copies the shared Go executable into <code>.next/standalone</code> with its permissions, so <code>node .next/standalone/server.js</code> serves Go routes without a Go toolchain. The standalone output targets the operating system and architecture of the build machine.</p>
<p>Go Route Handlers have no build-time prerendering mode, so they cannot produce static response files for <a href="#/docs/app/guides/static-exports#route-handlers"><code>output: 'export'</code></a>.</p>
<p>Adapter deployments require an adapter that supports <code>runtime: 'go'</code>. Adapter builds compile every Go Route Handler into one executable, and all Go route outputs share its <code>filePath</code>. The platform selects the output for each request through the <code>x-matched-path</code> header, even when each output has its own process. Requests cannot select another compiled handler by their pathname. The platform must set <code>x-matched-path</code> and remove any value the client sent; otherwise a client could select any Go output. With <code>next start</code>, Next.js routes each request, replaces any client-sent <code>x-matched-path</code> with the selected route's exact path, and authenticates the request to the Go process. See <a href="#/docs/app/api-reference/adapters/output-types#app-routes-outputsapproutes">Go adapter outputs</a> and <a href="#/docs/app/api-reference/adapters/invoking-entrypoints#go-runtime-runtime-go">invoking Go entrypoints</a> for packaging and the HTTP server contract. Deployment platforms own routing, rewrites, and proxy execution. Work after the response completes has no completion guarantee.</p>
<h2 id="build-and-runtime-limitations">Build and Runtime Limitations</h2>
<ul>
<li>WebSocket upgrades and HTTP trailers are unsupported.</li>
<li>Adapter builds reject a Go route that the <code>x-matched-path</code> header cannot select as itself, such as <code>app/index/docs/route.go</code>, which is read as <code>/docs</code>, a path containing <code>?</code> or <code>#</code>, or a literal folder such as <code>%5Bid%5D</code> beside the <code>[id]</code> route it spells. Every production build rejects a folder name that ends with a space or contains a control character. <code>next dev</code> warns about both.</li>
<li>Runtime file reads are not traced. Use <code>go:embed</code> for assets shipped with Go handlers.</li>
<li>Go handlers read the process environment. <code>next.config</code> environment inlining does not apply.</li>
<li>Go builds target the build host operating system and architecture with CGO disabled. The build environment must match the deployment runtime.</li>
<li>Dependencies must build with CGO disabled and already be downloaded into the selected toolchain's module cache. Builds do not download dependencies or modify <code>go.sum</code>; Next.js only manages Go SDK entries in <code>go.mod</code>.</li>
<li>Go workspaces, versioned module replacements, directory replacements outside <code>turbopack.root</code>, vendoring, source symlinks, and cross-compilation are unsupported. Directory replacements inside it, such as the <code>nextjs.org/go</code> mapping, are supported.</li>
<li>The same experiment enables <a href="#/docs/app/api-reference/file-conventions/proxy-go"><code>proxy.go</code></a>. Go Pages API routes, <code>page.go</code>, and <code>layout.go</code> are unsupported.</li>
</ul>
<p>Go routes support Turbopack's filesystem cache and Go's build cache. Unchanged executables can be reused across server or build processes. Source files, dependencies, embedded assets, generated wrappers, toolchain settings, and compilation targets participate in invalidation.</p>
`
})
