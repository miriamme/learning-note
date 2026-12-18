registerDocument("/docs/app/api-reference/file-conventions/proxy", {
  ko: `<blockquote>
<p><strong>Note:</strong></p>
<p><code>middleware</code> 파일 컨벤션은 deprecated이며 <code>proxy</code>로 이름을 변경했습니다. 자세한 내용은 <a href="#/docs/app/api-reference/file-conventions/proxy#migration-to-proxy">프록시에 마이그레이션</a>을 참조하십시오.</p>
</blockquote>
<p><code>proxy.js|ts</code> 파일은 <a href="#/docs/app/getting-started/proxy">Proxy</a>를 작성하고 요청하기 전에 서버에서 코드를 실행하는 데 사용됩니다. 그런 다음 수신 요청에 따라 요청 또는 응답 헤더를 수정하거나 직접 응답하여 응답을 수정할 수 있습니다.</p>
<p>Proxy는 경로가 렌더링되기 전에 실행됩니다. 인증, 로깅, 또는 리디렉션과 같은 사용자 정의 서버 측 논리를 구현하는 데 특히 유용합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>프록시는 렌더링 코드와 빠른 리디렉션/rewrite 처리에 대한 CDN에 배포된 최적화된 경우, 공유 모듈 또는 글로벌에 의존하지 않도록 시도하지 않아야 합니다.</p>
<p>지원되지 않은 지시어와 캐싱 동작에 대한 프록시 제한을 참조하십시오. <a href="#/docs/app/getting-started/proxy#limitations">↗ Proxy limitations</a></p>
<p>Proxy에서 애플리케이션에 정보를 전달하려면 헤더, 쿠키, 리깅, 리디렉션, URL을 사용하십시오. <a href="#/docs/app/api-reference/file-conventions/proxy#setting-headers">↗ headers</a> <a href="#/docs/app/api-reference/file-conventions/proxy#using-cookies">↗ cookies</a> <a href="#/docs/app/api-reference/functions/next-response#rewrite">↗ rewrites</a> <a href="#/docs/app/api-reference/functions/next-response#redirect">↗ redirects</a></p>
</blockquote>
<p>프로젝트 루트의 <code>proxy.ts</code> (또는 <code>.js</code>) 파일을 만들거나, 해당되는 경우 <code>src</code> 내부에 <code>src</code>를 작성하므로 페이지 또는 앱과 같은 수준에 위치합니다.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/pageExtensions">pageExtensions</a>을 사용자 정의한 경우, 예를 들어 <code>.page.ts</code> 또는 <code>.page.js</code>로, 파일 <code>proxy.page.ts</code> 또는 <code>proxy.page.js</code>를 따르십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url))
}

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request) {
  return NextResponse.redirect(new URL('/home', request.url))
}

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<h2 id="exports">내보내기</h2>
<h3 id="proxy-function">프록시 함수</h3>
<p>파일은 기본 내보내기 또는 <code>proxy</code>이라는 단일 함수를 내보내기해야 합니다. 동일한 파일에서 여러 <code>proxy</code>이 지원되지 않습니다.</p>
<pre data-lang='js title="proxy.js"'><code>// Example of default export
export default function proxy(request) {
  // Proxy logic
}</code></pre>
<h3 id="config-object-optional">Config 객체(옵션)</h3>
<p>선택적으로, 구성 객체는 프록시 함수와 함께 내보내기될 수 있습니다. 이 객체는 프록시가 적용되는 경로 지정에 매치할 수 있는 매치수를 포함합니다. <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">↗ matcher</a></p>
<h3 id="matcher">매치</h3>
<p><code>matcher</code> 옵션은 프록시에 대한 특정 경로를 타겟팅 할 수 있습니다.</p>
<p><code>matcher</code>이 없다면, 프록시는 <code>_next/static</code>, 이미지 최적화 (<code>_next/image</code>), <code>public/</code> 폴더의 자산을 포함한 모든 요청에 실행됩니다. 이 경로 제외에 부정적인 일치 패턴을 사용하여 고려, 그렇지 않으면 논리 또는 리디렉션은 CSS, JS 또는 이미지로드에서 unintentionally 차단 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/proxy#negative-matching">↗ negative match pattern</a></p>
<p>몇 가지 방법으로 경로 지정할 수 있습니다.</p>
<ul>
<li>단일 경로의 경우: <code>'/about'</code>과 같은 경로 정의 문자열을 직접 사용합니다.</li>
<li>여러 경로에 대해: <code>matcher: ['/about', '/contact']</code>과 같은 여러 경로 목록을 나열하는 배열을 사용하여 프록시를 <code>/about</code> 및 <code>/contact</code> 모두에 적용합니다.</li>
</ul>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: ['/about/:path*', '/dashboard/:path*'],
}</code></pre>
<p>또한 <code>matcher</code> 옵션은 일반 표현을 사용하여 복잡한 경로 사양을 지원합니다. 예를 들어, 정규 표현 <code>matcher</code>과 특정 경로를 제외할 수 있습니다.</p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    // Exclude API routes, static files, image optimizations, and .png files
    '/((?!api|_next/static|_next/image|.*\\\\.png$).*)',
  ],
}</code></pre>
<p>이 경로가 포함되거나 제외되는 정확한 제어를 가능하게 합니다.</p>
<p><code>matcher</code> 옵션은 다음 키로 객체의 배열을 허용합니다.</p>
<ul>
<li><code>source</code>: 요청 경로와 일치하기 위하여 사용된 경로 또는 본. 그것은 더 복잡한 일치를 위한 직접적인 경로 일치 또는 본을 위한 끈일 수 있습니다.</li>
<li><code>locale</code> (선택 사항) : <code>false</code>로 설정하면 <code>locale</code> 기반 여정을 무시합니다.</li>
<li><code>has</code> (선택 사항) : 헤더, 쿼리 매개 변수, 또는 쿠키와 같은 특정 요청 요소의 존재에 따라 조건을 지정합니다.</li>
<li><code>missing</code> (선택 사항) : 특정 요청 요소가 부패되는 조건에 초점을 맞추고 <code>missing</code> 헤더 또는 쿠키와 같은.</li>
</ul>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    {
      source: '/api/:path*',
      locale: false,
      has: [
        { type: 'header', key: 'Authorization', value: 'Bearer Token' },
        { type: 'query', key: 'userId', value: '123' },
      ],
      missing: [{ type: 'cookie', key: 'session', value: 'active' }],
    },
  ],
}</code></pre>
<p><code>source</code> 경로 패턴 :</p>
<ol>
<li><code>/</code>로 시작</li>
<li>이름을 포함할 수 있습니다 매개 변수: <code>/about/:path</code> 일치 <code>/about/a</code> 및 <code>/about/b</code> 하지만 <code>/about/a/c</code></li>
<li>이름 매개 변수에 modifier가 있을 수 있습니다 (로 시작<code>:</code>)<code>:</code> <code>/about/:path*</code> 일치 <code>/about/a/b/c</code> <code>*</code>는 0 또는 더 많은 것이기 때문에. <code>?</code> 0 또는 하나 <code>+</code> 하나 이상의</li>
<li>모체에서 동봉된 정규식식을 사용할 수 있습니다: <code>/about/(.*)</code>는 <code>/about/:path*</code>와 동일합니다</li>
<li>경로의 시작에 닻 : <code>/about</code>는 <code>/about</code>과 <code>/about/team</code>를 일치하지만 <code>/blog/about</code>는 아닙니다</li>
</ol>
<p><a href="https://github.com/pillarjs/path-to-regexp#path-to-regexp-1">path-to-regexp</a> 문서에 더 자세한 내용을 읽어 보세요.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>matcher</code> 값은 일정해야하므로 빌드 타임에 기본적으로 분석할 수 있습니다. 변수와 같은 동적 값은 무시됩니다.</li>
<li>백워드 호환성을 위해, Next.js는 항상 <code>/public</code>을 <code>/public/index</code>로 고려합니다. 따라서 <code>/public/:path</code>의 일치는 일치합니다.</li>
</ul>
</blockquote>
<h2 id="params">Params</h2>
<p>Next.js는 두 개의 인수, <a href="#/docs/app/api-reference/file-conventions/proxy#request">request</a> 및 <a href="#/docs/app/api-reference/file-conventions/proxy#event">event</a>와 프록시 기능을 호출하여 주문합니다. 사용 중인 것들만 결정합니다.</p>
<h3 id="request"><code>request</code></h3>
<p>첫번째 매개변수는 <code>NextRequest</code>의 인스턴스이며, 수신된 HTTP 요청을 나타냅니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Proxy logic goes here
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request) {
  // Proxy logic goes here
}</code></pre>
<h3 id="event"><code>event</code></h3>
<p>두번째 매개변수는 <code>NextFetchEvent</code>의 인스턴스입니다. 그것은 약속이 정착 될 때까지, 그래서 배경 작업을 기록 또는 분석은 응답이 전송 된 후 완료 할 수 있도록, 한 가지 방법을 노출합니다. <a href="#/docs/app/api-reference/file-conventions/proxy#waituntil-and-nextfetchevent">waitUntil 및 NextFetchEvent</a>를 전체 예시합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import type { NextFetchEvent, NextRequest } from 'next/server'

export function proxy(request: NextRequest, event: NextFetchEvent) {
  event.waitUntil(
    fetch('https://example.com/log', {
      method: 'POST',
      body: JSON.stringify({ pathname: request.nextUrl.pathname }),
    })
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request, event) {
  event.waitUntil(
    fetch('https://example.com/log', {
      method: 'POST',
      body: JSON.stringify({ pathname: request.nextUrl.pathname }),
    })
  )
}</code></pre>
<h3 id="nextproxy-type"><code>NextProxy</code> 유형</h3>
<p>짧게 선호한다면 <code>NextProxy</code> 유형을 사용할 수 있습니다. <code>request</code> (<code>NextRequest</code>) 및 <code>event</code> (<code>NextFetchEvent</code>) 모두의 매개 변수 유형이 자동으로 표시됩니다.</p>
<pre data-lang='tsx title="proxy.ts"'><code>import type { NextProxy } from 'next/server'

export const proxy: NextProxy = (request, event) =&gt; {
  event.waitUntil(Promise.resolve())
  return Response.json({ pathname: request.nextUrl.pathname })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>NextRequest</code>은 다음의 HTTP 요청을 나타내는 유형입니다.js 프록시, <a href="#/docs/app/api-reference/file-conventions/proxy#nextresponse">NextResponse</a>는 조작에 사용되는 클래스이며 HTTP 응답을 다시 보냅니다.</li>
</ul>
</blockquote>
<h2 id="nextresponse">NextResponse</h2>
<p><code>NextResponse</code> API를 사용하면 다음을 수행할 수 있습니다.</p>
<ul>
<li><code>redirect</code> 다른 URL에 들어오는 요청</li>
<li><code>rewrite</code> 주어진 URL을 표시하여 응답</li>
<li>API Routes, <code>getServerSideProps</code> 및 <code>rewrite</code> 목적지에 대한 요청 헤더 설정</li>
<li>응답 쿠키를 설정</li>
<li>응답 헤더 설정</li>
</ul>
<p>프록시에서 응답을 생성하려면 다음을 할 수 있습니다.</p>
<ol>
<li><code>rewrite</code> 을 경로를 (페이지 또는 경로 핸들러) 응답을 생산 <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a> <a href="#/docs/app/api-reference/file-conventions/route">↗ Route Handler</a></li>
<li><code>NextResponse</code>을 직접 반환합니다. 응답을 생성하십시오 <a href="#/docs/app/api-reference/file-conventions/proxy#producing-a-response">↗ Producing a Response</a></li>
</ol>
<blockquote>
<p>알아 두기</p>
<p>리다이렉션을 위해 <code>Response.redirect</code> 대신 <code>NextResponse.redirect</code>를 사용할 수 있습니다.</p>
</blockquote>
<h2 id="execution-order">실행 명령</h2>
<p>프록시는 프로젝트의 모든 경로에 대해 호출됩니다. 이를 주기 위해, 그것은 정확하게 대상 또는 특정 경로 제외에 매치자를 사용하는 것이 중요합니다. 다음은 실행 순서입니다. <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">↗ matchers</a></p>
<ol>
<li><code>headers</code> 부터 <code>next.config.js</code></li>
<li><code>redirects</code> 부터 <code>next.config.js</code></li>
<li>프록시 (<code>rewrites</code>, <code>redirects</code> 등)</li>
<li><code>beforeFiles</code> (<code>rewrites</code>) <code>next.config.js</code>에서</li>
<li>Filesystem 경로 (<code>public/</code>, <code>_next/static/</code>, <code>pages/</code>, <code>app/</code> 등)</li>
<li><code>afterFiles</code> (<code>rewrites</code>) <code>next.config.js</code>에서</li>
<li>동적인 경로 (<code>/blog/[slug]</code>)</li>
<li><code>fallback</code> (<code>rewrites</code>) <code>next.config.js</code>에서</li>
</ol>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/directives/use-server">Server Functions</a>는 이 체인에 별도의 경로가 아닙니다. POST 요청으로 사용중인 경로로 처리되므로 경로가 아닌 프록시 일치자는 서버 기능 호출을 무시합니다.</p>
<p>다른 경로에 Server Function을 이동하는 matcher 변경 또는 refactor는 Proxy 적용을 자동으로 제거 할 수 있습니다. 항상 Proxy에 의존하지 않고 각 Server Function 내부의 인증 및 인증 확인. 권장 패턴에 대한 데이터 보안 가이드를 참조하십시오. <a href="#/docs/app/guides/data-security#authentication-and-authorization">↗ Data Security guide</a></p>
</blockquote>
<h2 id="runtime">Runtime</h2>
<p>Node.js <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">runtime</a>을 사용하는 프록시 기본값. <code>runtime</code> config 옵션은 프록시 파일에서 사용할 수 없습니다. 프록시의 <code>runtime</code> config 옵션을 설정하면 오류를 발생시킵니다.</p>
<h2 id="advanced-proxy-flags">고급 프록시 플래그</h2>
<p>다음의 <code>v13.1</code>에서.js 두 개의 추가 플래그는 프록시, <a href="#/docs/app/api-reference/config/next-config-js/skipProxyUrlNormalize">skipProxyUrlNormalize</a> (이전 <code>skipMiddlewareUrlNormalize</code>) 및 <a href="#/docs/app/api-reference/config/next-config-js/skipTrailingSlashRedirect">skipTrailingSlashRedirect</a>에 도입되어 고급 사용 사례를 처리했습니다.</p>
<p><code>skipTrailingSlashRedirect</code>는 다음을 비활성화합니다.js는 트레일 슬픔을 추가하거나 제거하기위한 리디렉션. 이것은 일부 경로에 대한 트레일 슬래시를 유지하지만 다른 사람이 아니라, 증가 마이그레이션을 쉽게 만들 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  skipTrailingSlashRedirect: true,
}</code></pre>
<pre data-lang='js title="proxy.js"'><code>const legacyPrefixes = ['/docs', '/blog']

export default async function proxy(req) {
  const { pathname } = req.nextUrl

  if (legacyPrefixes.some((prefix) =&gt; pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // apply trailing slash handling
  if (
    !pathname.endsWith('/') &amp;&amp;
    !pathname.match(/((?!\\.well-known(?:\\/.*)?)(?:[^/]+\\/)*[^/]+\\.\\w+)/)
  ) {
    return NextResponse.redirect(
      new URL(\`\${req.nextUrl.pathname}/\`, req.nextUrl)
    )
  }
}</code></pre>
<p><code>skipProxyUrlNormalize</code>은 다음의 URL 정상화를 비활성화하여 직접 방문 및 클라이언트 전환을 처리 할 수 있습니다. 일부 고급 경우이 옵션은 원래 URL을 사용하여 전체 제어를 제공합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  skipProxyUrlNormalize: true,
}</code></pre>
<pre data-lang='js title="proxy.js"'><code>export default async function proxy(req) {
  const { pathname } = req.nextUrl

  // GET /_next/data/build-id/hello.json

  console.log(pathname)
  // with the flag this now /_next/data/build-id/hello.json
  // without the flag this would be normalized to /hello
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="conditional-statements">조건부 선언문</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/about')) {
    return NextResponse.rewrite(new URL('/about-2', request.url))
  }

  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.rewrite(new URL('/dashboard/user', request.url))
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  if (request.nextUrl.pathname.startsWith('/about')) {
    return NextResponse.rewrite(new URL('/about-2', request.url))
  }

  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.rewrite(new URL('/dashboard/user', request.url))
  }
}</code></pre>
<h3 id="using-cookies">쿠키를 사용하여</h3>
<p>쿠키는 일반 헤더입니다. <code>Request</code>에서 <code>Cookie</code> 헤더에 저장됩니다. <code>Response</code>에서는 <code>Set-Cookie</code> 헤더에 있습니다. Next.js는 <code>NextRequest</code> 및 <code>NextResponse</code>의 <code>cookies</code> 확장을 통해 <code>cookies</code>를 액세스하고 조작하는 편리한 방법을 제공합니다.</p>
<ol>
<li>수신 요청을 위해 <code>cookies</code>은 다음 방법으로 제공됩니다 : <code>get</code>, <code>getAll</code>, <code>set</code> 및 <code>delete</code> <code>cookies</code>. <code>has</code>과 쿠키의 존재를 확인하고 <code>clear</code>과 <code>cookies</code>을 제거 할 수 있습니다.</li>
<li>나가는 응답을 위해, <code>cookies</code>에는 뒤에 오는 방법 <code>get</code>, <code>getAll</code>, <code>set</code> 및 <code>delete</code>가 있습니다.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Assume a "Cookie:nextjs=fast" header to be present on the incoming request
  // Getting cookies from the request using the \`RequestCookies\` API
  let cookie = request.cookies.get('nextjs')
  console.log(cookie) // =&gt; { name: 'nextjs', value: 'fast', Path: '/' }
  const allCookies = request.cookies.getAll()
  console.log(allCookies) // =&gt; [{ name: 'nextjs', value: 'fast' }]

  request.cookies.has('nextjs') // =&gt; true
  request.cookies.delete('nextjs')
  request.cookies.has('nextjs') // =&gt; false

  // Setting cookies on the response using the \`ResponseCookies\` API
  const response = NextResponse.next()
  response.cookies.set('vercel', 'fast')
  response.cookies.set({
    name: 'vercel',
    value: 'fast',
    path: '/',
  })
  cookie = response.cookies.get('vercel')
  console.log(cookie) // =&gt; { name: 'vercel', value: 'fast', Path: '/' }
  // The outgoing response will have a \`Set-Cookie:vercel=fast;path=/\` header.

  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  // Assume a "Cookie:nextjs=fast" header to be present on the incoming request
  // Getting cookies from the request using the \`RequestCookies\` API
  let cookie = request.cookies.get('nextjs')
  console.log(cookie) // =&gt; { name: 'nextjs', value: 'fast', Path: '/' }
  const allCookies = request.cookies.getAll()
  console.log(allCookies) // =&gt; [{ name: 'nextjs', value: 'fast' }]

  request.cookies.has('nextjs') // =&gt; true
  request.cookies.delete('nextjs')
  request.cookies.has('nextjs') // =&gt; false

  // Setting cookies on the response using the \`ResponseCookies\` API
  const response = NextResponse.next()
  response.cookies.set('vercel', 'fast')
  response.cookies.set({
    name: 'vercel',
    value: 'fast',
    path: '/',
  })
  cookie = response.cookies.get('vercel')
  console.log(cookie) // =&gt; { name: 'vercel', value: 'fast', Path: '/' }
  // The outgoing response will have a \`Set-Cookie:vercel=fast;path=/\` header.

  return response
}</code></pre>
<h3 id="setting-headers">Headers 설정</h3>
<p><code>NextResponse</code> API를 사용하여 요청 및 응답 헤더를 설정할 수 있습니다 (설정 요청 헤더는 Next.js v13.0.0 이후 사용 가능).</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Clone the request headers and set a new header \`x-hello-from-proxy1\`
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-hello-from-proxy1', 'hello')

  // You can also set request headers in NextResponse.next
  const response = NextResponse.next({
    request: {
      // New request headers
      headers: requestHeaders,
    },
  })

  // Set a new response header \`x-hello-from-proxy2\`
  response.headers.set('x-hello-from-proxy2', 'hello')
  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  // Clone the request headers and set a new header \`x-hello-from-proxy1\`
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-hello-from-proxy1', 'hello')

  // You can also set request headers in NextResponse.next
  const response = NextResponse.next({
    request: {
      // New request headers
      headers: requestHeaders,
    },
  })

  // Set a new response header \`x-hello-from-proxy2\`
  response.headers.set('x-hello-from-proxy2', 'hello')
  return response
}</code></pre>
<p>스니펫이 사용하는 것</p>
<ul>
<li><code>NextResponse.next({ request: { headers: requestHeaders } })</code>을 <code>requestHeaders</code> 사용 가능한 업스트림을 만들기 위해</li>
<li><code>NextResponse.next({ headers: requestHeaders })</code>이 아닌 클라이언트에게 <code>requestHeaders</code>를 사용할 수 있는</li>
</ul>
<p>다음에서 자세히 알아보기Response 헤더 프록시. <a href="#/docs/app/api-reference/functions/next-response#next">↗ NextResponse headers in Proxy</a></p>
<blockquote>
<p>알아 두기</p>
<p>431 요청 헤더 필드 너무 큰 오류가 발생할 수 있으므로 큰 헤더를 설정하지 마십시오. 백엔드 웹 서버 구성에 따라. <a href="https://developer.mozilla.org/docs/Web/HTTP/Status/431">↗ 431 Request Header Fields Too Large</a></p>
</blockquote>
<h4 id="rsc-requests-and-rewrites">RSC 요청과 재 작성</h4>
<p>RSC 요청 시, Next.js는 프록시의 <code>request</code> 인스턴스에서 내부 비행 헤더를 스트립합니다. 예를 들어, <code>rsc</code>, <code>next-router-state-tree</code>, <code>next-router-prefetch</code> 같은 헤더는 <code>request.headers</code>를 통해 노출되지 않습니다. 이것은 실수로 정렬 할 필요가 모두 HTML <code>request</code>보다 RSC <code>request</code>을 다르게 처리하는 것입니다.</p>
<p><code>NextResponse.rewrite()</code>을 사용할 때, Next.js는 필수 RSC 리깅 헤더 업스트림을 자동으로 생성합니다.</p>
<p><code>NextResponse.rewrite()</code> 대신 <code>fetch()</code>로 사용자 정의 리깅 논리를 구현하면 수동으로 전달하지 않는 RSC 헤더로 실행할 수 있습니다.</p>
<p>사용자 정의 <code>fetch</code> rewrite 설정에 대 한, 당신은 또한 사용할 수 있습니다 SkipProxyUrlNormalize in <code>next.config.js</code> 그래서 당신의 rewrite 논리는 필요한 URL 모양과 RSC 헤더 제공된 요청 개체에서: <a href="#/docs/app/api-reference/config/next-config-js/skipProxyUrlNormalize">↗ skipProxyUrlNormalize</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  skipProxyUrlNormalize: true,
}</code></pre>
<h3 id="cors">CORS</h3>
<p>간단한 사전 예약을 포함하여 크로스 리긴 요청을 허용하기 위해 프록시의 CORS 헤더를 설정할 수 있습니다. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#simple_requests">↗ simple</a> <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#preflighted_requests">↗ preflighted</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const allowedOrigins = ['https://acme.com', 'https://my-app.org']

const corsOptions = {
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function proxy(request: NextRequest) {
  // Check the origin from the request
  const origin = request.headers.get('origin') ?? ''
  const isAllowedOrigin = allowedOrigins.includes(origin)

  // Handle preflighted requests
  const isPreflight = request.method === 'OPTIONS'

  if (isPreflight) {
    const preflightHeaders = {
      ...(isAllowedOrigin &amp;&amp; { 'Access-Control-Allow-Origin': origin }),
      ...corsOptions,
    }
    return NextResponse.json({}, { headers: preflightHeaders })
  }

  // Handle simple requests
  const response = NextResponse.next()

  if (isAllowedOrigin) {
    response.headers.set('Access-Control-Allow-Origin', origin)
  }

  Object.entries(corsOptions).forEach(([key, value]) =&gt; {
    response.headers.set(key, value)
  })

  return response
}

export const config = {
  matcher: '/api/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="proxy.js"'><code>import { NextResponse } from 'next/server'

const allowedOrigins = ['https://acme.com', 'https://my-app.org']

const corsOptions = {
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function proxy(request) {
  // Check the origin from the request
  const origin = request.headers.get('origin') ?? ''
  const isAllowedOrigin = allowedOrigins.includes(origin)

  // Handle preflighted requests
  const isPreflight = request.method === 'OPTIONS'

  if (isPreflight) {
    const preflightHeaders = {
      ...(isAllowedOrigin &amp;&amp; { 'Access-Control-Allow-Origin': origin }),
      ...corsOptions,
    }
    return NextResponse.json({}, { headers: preflightHeaders })
  }

  // Handle simple requests
  const response = NextResponse.next()

  if (isAllowedOrigin) {
    response.headers.set('Access-Control-Allow-Origin', origin)
  }

  Object.entries(corsOptions).forEach(([key, value]) =&gt; {
    response.headers.set(key, value)
  })

  return response
}

export const config = {
  matcher: '/api/:path*',
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/file-conventions/route#cors">Route Handlers</a>의 개별 경로에 대한 CORS 헤더를 구성할 수 있습니다.</p>
</blockquote>
<h3 id="producing-a-response">응답 생성</h3>
<p><code>Response</code> 또는 <code>NextResponse</code> 인스턴스를 반환하여 프록시에서 직접 응답할 수 있습니다. (다음부터 사용할 수 있습니다.js v13.1.0) <a href="https://nextjs.org/blog/next-13-1#nextjs-advanced-middleware">↗ Next.js v13.1.0</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import type { NextRequest } from 'next/server'
import { isAuthenticated } from '@lib/auth'

// Limit the proxy to paths starting with \`/api/\`
export const config = {
  matcher: '/api/:function*',
}

export function proxy(request: NextRequest) {
  // Call our authentication function to check the request
  if (!isAuthenticated(request)) {
    // Respond with JSON indicating an error message
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { isAuthenticated } from '@lib/auth'

// Limit the proxy to paths starting with \`/api/\`
export const config = {
  matcher: '/api/:function*',
}

export function proxy(request) {
  // Call our authentication function to check the request
  if (!isAuthenticated(request)) {
    // Respond with JSON indicating an error message
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<h3 id="negative-matching">부정적 일치</h3>
<p><code>matcher</code> config는 완전한 regex를 허용하므로 부정적인 lookaheads 또는 문자 일치와 일치는 지원됩니다. 특정 경로가 여기에 볼 수 없는 모든 일치하기 위해 부정적인 lookahead의 예 :</p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}</code></pre>
<p><code>missing</code> 또는 <code>has</code> 배열을 사용하여 특정 요청에 대한 프록시를 우회하거나 둘 다의 조합을 우회할 수 있습니다.</p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    {
      source:
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },

    {
      source:
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
      has: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },

    {
      source:
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
      has: [{ type: 'header', key: 'x-present' }],
      missing: [{ type: 'header', key: 'x-missing', value: 'prefetch' }],
    },
  ],
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>_next/data</code>이 부정적인 일치 패턴에서 제외 될 때 프록시는 여전히 <code>_next/data</code> 경로에 대해 호출됩니다. 이 페이지는 보안 문제의 예방을 위한 의도적인 행동으로, 해당 데이터 경로를 보호하는 것을 잊지 못할 것입니다.</p>
</blockquote>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher:
    '/((?!api|_next/data|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
}

// Proxy will still run for /_next/data/* routes despite being excluded</code></pre>
<h3 id="waituntil-and-nextfetchevent"><code>waitUntil</code> 및 <code>NextFetchEvent</code></h3>
<p>Next<a href="https://developer.mozilla.org/docs/Web/API/FetchEvent">FetchEvent</a> 객체는 <code>FetchEvent</code> 객체를 확장하고 <a href="https://developer.mozilla.org/docs/Web/API/ExtendableEvent/waitUntil">waitUntil()</a> 메소드를 포함합니다.</p>
<p><code>waitUntil()</code> 방법은 인수로 약속을 취하며 약속이 정착 될 때까지 프록시의 수명을 연장합니다. 이것은 배경에서 수행 작업을 위해 유용합니다.</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextFetchEvent, NextRequest } from 'next/server'

export function proxy(req: NextRequest, event: NextFetchEvent) {
  event.waitUntil(
    fetch('https://my-analytics-platform.com', {
      method: 'POST',
      body: JSON.stringify({ pathname: req.nextUrl.pathname }),
    })
  )

  return NextResponse.next()
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>waitUntil</code>은 최고의 노력입니다. 작업은 재조합되지 않으며 프록시가 시간 제한이나 서버 중지에 도달 할 때 중지됩니다. 완료해야하는 작업을 위해 배경 작업을 참조하십시오. <a href="#/docs/app/guides/background-jobs">↗ Background Jobs</a></p>
</blockquote>
<h3 id="unit-testing-experimental">Unit Test (experimental)</h3>
<p>Next.js 15.1에서 시작된 <code>next/experimental/testing/server</code> 패키지에는 단위 테스트 프록시 파일을 돕기 위한 유틸리티가 포함되어 있습니다. Unit Testing proxy는 원하는 경로와 그 사용자 정의 로팅 로직 작업을 코드가 생산되기 전에 실행되도록 돕습니다.</p>
<p><code>unstable_doesMiddlewareMatch</code> 함수는 제공된 URL, 헤더, 쿠키를 위해 실행될 프록시가 있는지 여부를 assert에 사용할 수 있습니다.</p>
<pre data-lang="js"><code>import { unstable_doesMiddlewareMatch } from 'next/experimental/testing/server'

expect(
  unstable_doesMiddlewareMatch({
    config,
    nextConfig,
    url: '/test',
  })
).toEqual(false)</code></pre>
<p>전체 프록시 기능은 테스트 할 수 있습니다.</p>
<pre data-lang="js"><code>import { isRewrite, getRewrittenUrl } from 'next/experimental/testing/server'

const request = new NextRequest('https://nextjs.org/docs')
const response = await proxy(request)
expect(isRewrite(response)).toEqual(true)
expect(getRewrittenUrl(response)).toEqual('https://other-domain.com/docs')
// getRedirectUrl could also be used if the response were a redirect</code></pre>
<h2 id="platform-support">플랫폼 지원</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>지원</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js 서버에서</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker 컨테이너</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>이름 *</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">어댑터</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>자체 호스팅 Next.js가 Proxy를 구성하는 방법을 알아보세요. <a href="#/docs/app/guides/self-hosting#proxy">↗ configure Proxy</a></p>
<h2 id="migration-to-proxy">프록시에 마이그레이션</h2>
<h3 id="why-the-change">왜 변화가 있는지</h3>
<p><code>middleware</code>의 이름을 딴 이유는 종종 Express.js <code>middleware</code>과 혼동할 수 있는 용어인 "<code>middleware</code>"이 목적의 잘못 해석에 이어지는 것을 의미한다. 또한, Middleware는 매우 가능하므로 사용량을 장려할 수 있습니다. 그러나이 기능은 마지막 리조트로 사용하도록 권장됩니다.</p>
<p>Next.js는 더 나은 인체 공학적 API를 제공하기 위해 앞으로 이동하여 개발자가 Middleware 없이 목표를 달성할 수 있습니다. 이것은 <code>middleware</code>의 이름을 뒤에 이유입니다.</p>
<h3 id="why-proxy">"Proxy"</h3>
<p>Proxy는 Middleware가 가능한 것을 명확하게 합니다. 용어 "proxy"는이 기능이 행동하는 방법 인 앱의 앞에 네트워크 경계를 의미한다. 앱에 도달하기 전에 애플리케이션의 주요 실행 시간 및 핸들 요청을 외부에서 실행할 수 있습니다. 이 특성은 용어 "proxy"로 더 잘 정렬하고 기능에 대한 명확한 목적을 제공합니다.</p>
<h3 id="how-to-migrate">Migrate</h3>
<p>우리는 사용자가 다른 옵션이 존재하지 않는 한 Middleware에 의존하지 않도록 권장합니다. 우리의 목표는 더 나은 인체 공학적으로 API를 제공하므로 Middleware없이 목표를 달성 할 수 있습니다.</p>
<p>Express.js 미들웨어를 사용하는 용어 “middleware”는 종종 사용자가 실수를 장려할 수 있습니다. 우리의 방향을 명확하게하기 위해, 우리는 파일 협약을 "proxy"로 바꾸고 있습니다. 우리는 Middleware에서 멀리 이동하고, 그 과부하된 기능을 파괴하고, 그 목적에 Proxy를 명확하게 만듭니다.</p>
<p>Next.js는 <code>middleware.ts</code>에서 <code>proxy.ts</code>로 마이그레이션할 수 있는 코드 모듈을 제공합니다. 다음 명령을 migrate로 실행할 수 있습니다.</p>
<pre data-lang="bash"><code>npx @next/codemod@canary middleware-to-proxy .</code></pre>
<p>codemod는 <code>middleware</code>에서 <code>proxy</code>로 파일 이름을 변경합니다.</p>
<pre data-lang="diff"><code>// middleware.ts -&gt; proxy.ts

- export function middleware() {
+ export function proxy() {</code></pre>
<h2 id="version-history">버전의 역사</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td>Middleware는 프록시로 deprecated 및 renamed입니다. Node.js 런타임에 프록시 기본값</td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td>Middleware는 이제 Node.js 런타임(stable)을 사용할 수 있습니다.</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td>Middleware는 이제 Node.js 런타임을 사용할 수 있습니다 (예: 실험)</td>
</tr>
<tr>
<td><code>v13.1.0</code></td>
<td>고급 Middleware 플래그 추가</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>Middleware는 요청 헤더, 응답 헤더를 수정하고 응답을 보낼 수 있습니다.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>Middleware는 안정적이고, 업그레이드 가이드를 참조하십시오 <a href="https://nextjs.org/docs/messages/middleware-upgrade-guide">↗ upgrade guide</a></td>
</tr>
<tr>
<td><code>v12.0.9</code></td>
<td>Edge Runtime (<a href="https://github.com/vercel/next.js/pull/33410">PR</a>)의 절대 URL을 강화하십시오.</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>Middleware (베타) 추가</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-proxy">Proxy에 대해 자세히 알아보기</h2>
<ul>
<li><a href="#/docs/app/api-reference/functions/next-request">NextRequest</a>: NextRequest에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/next-response">NextResponse</a>: NextResponse API 참조.</li>
</ul>
`,
  en: `<blockquote>
<p><strong>Note:</strong></p>
<p>The <code>middleware</code> file convention is deprecated and has been renamed to <code>proxy</code>. See <a href="#/docs/app/api-reference/file-conventions/proxy#migration-to-proxy">Migration to Proxy</a> for more details.</p>
</blockquote>
<p>The <code>proxy.js|ts</code> file is used to write <a href="#/docs/app/getting-started/proxy">Proxy</a> and run code on the server before a request is completed. Then, based on the incoming request, you can modify the response by rewriting, redirecting, modifying the request or response headers, or responding directly.</p>
<p>Proxy executes before routes are rendered. It's particularly useful for implementing custom server-side logic like authentication, logging, or handling redirects.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Proxy is meant to be invoked separately of your render code and in optimized cases deployed to your CDN for fast redirect/rewrite handling, you should not attempt relying on shared modules or globals.</p>
<p>See <a href="#/docs/app/getting-started/proxy#limitations">Proxy limitations</a> for unsupported directive and caching behavior.</p>
<p>To pass information from Proxy to your application, use <a href="#/docs/app/api-reference/file-conventions/proxy#setting-headers">headers</a>, <a href="#/docs/app/api-reference/file-conventions/proxy#using-cookies">cookies</a>, <a href="#/docs/app/api-reference/functions/next-response#rewrite">rewrites</a>, <a href="#/docs/app/api-reference/functions/next-response#redirect">redirects</a>, or the URL.</p>
</blockquote>
<p>Create a <code>proxy.ts</code> (or <code>.js</code>) file in the project root, or inside <code>src</code> if applicable, so that it is located at the same level as <code>pages</code> or <code>app</code>.</p>
<p>If you’ve customized <a href="#/docs/app/api-reference/config/next-config-js/pageExtensions"><code>pageExtensions</code></a>, for example to <code>.page.ts</code> or <code>.page.js</code>, name your file <code>proxy.page.ts</code> or <code>proxy.page.js</code> accordingly.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url))
}

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request) {
  return NextResponse.redirect(new URL('/home', request.url))
}

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<h2 id="exports">Exports</h2>
<h3 id="proxy-function">Proxy function</h3>
<p>The file must export a single function, either as a default export or named <code>proxy</code>. Note that multiple proxy from the same file are not supported.</p>
<pre data-lang='js title="proxy.js"'><code>// Example of default export
export default function proxy(request) {
  // Proxy logic
}</code></pre>
<h3 id="config-object-optional">Config object (optional)</h3>
<p>Optionally, a config object can be exported alongside the Proxy function. This object includes the <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">matcher</a> to specify paths where the Proxy applies.</p>
<h3 id="matcher">Matcher</h3>
<p>The <code>matcher</code> option allows you to target specific paths for the Proxy to run on.</p>
<p>Without a <code>matcher</code>, Proxy runs on <strong>every request</strong>, including static files (<code>_next/static</code>), image optimizations (<code>_next/image</code>), and assets in the <code>public/</code> folder. Consider using a <a href="#/docs/app/api-reference/file-conventions/proxy#negative-matching">negative match pattern</a> to exclude these paths, otherwise auth logic or redirects can unintentionally block CSS, JS, or images from loading.</p>
<p>You can specify paths in several ways:</p>
<ul>
<li>For a single path: Directly use a string to define the path, like <code>'/about'</code>.</li>
<li>For multiple paths: Use an array to list multiple paths, such as <code>matcher: ['/about', '/contact']</code>, which applies the Proxy to both <code>/about</code> and <code>/contact</code>.</li>
</ul>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: ['/about/:path*', '/dashboard/:path*'],
}</code></pre>
<p>Additionally, the <code>matcher</code> option supports complex path specifications using regular expressions. For example, you can exclude certain paths with a regular expression matcher:</p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    // Exclude API routes, static files, image optimizations, and .png files
    '/((?!api|_next/static|_next/image|.*\\\\.png$).*)',
  ],
}</code></pre>
<p>This enables precise control over which paths to include or exclude.</p>
<p>The <code>matcher</code> option accepts an array of objects with the following keys:</p>
<ul>
<li><code>source</code>: The path or pattern used to match the request paths. It can be a string for direct path matching or a pattern for more complex matching.</li>
<li><code>locale</code> (optional): A boolean that, when set to <code>false</code>, ignores locale-based routing in path matching.</li>
<li><code>has</code> (optional): Specifies conditions based on the presence of specific request elements such as headers, query parameters, or cookies.</li>
<li><code>missing</code> (optional): Focuses on conditions where certain request elements are absent, like missing headers or cookies.</li>
</ul>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    {
      source: '/api/:path*',
      locale: false,
      has: [
        { type: 'header', key: 'Authorization', value: 'Bearer Token' },
        { type: 'query', key: 'userId', value: '123' },
      ],
      missing: [{ type: 'cookie', key: 'session', value: 'active' }],
    },
  ],
}</code></pre>
<p>The <code>source</code> path patterns:</p>
<ol>
<li>MUST start with <code>/</code></li>
<li>Can include named parameters: <code>/about/:path</code> matches <code>/about/a</code> and <code>/about/b</code> but not <code>/about/a/c</code></li>
<li>Can have modifiers on named parameters (starting with <code>:</code>): <code>/about/:path*</code> matches <code>/about/a/b/c</code> because <code>*</code> is <em>zero or more</em>. <code>?</code> is <em>zero or one</em> and <code>+</code> <em>one or more</em></li>
<li>Can use regular expression enclosed in parenthesis: <code>/about/(.*)</code> is the same as <code>/about/:path*</code></li>
<li>Are anchored to the start of the path: <code>/about</code> matches <code>/about</code> and <code>/about/team</code> but not <code>/blog/about</code></li>
</ol>
<p>Read more details on <a href="https://github.com/pillarjs/path-to-regexp#path-to-regexp-1">path-to-regexp</a> documentation.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>matcher</code> values need to be constants so they can be statically analyzed at build-time. Dynamic values such as variables will be ignored.</li>
<li>For backward compatibility, Next.js always considers <code>/public</code> as <code>/public/index</code>. Therefore, a matcher of <code>/public/:path</code> will match.</li>
</ul>
</blockquote>
<h2 id="params">Params</h2>
<p>Next.js calls the Proxy function with two arguments, <a href="#/docs/app/api-reference/file-conventions/proxy#request"><code>request</code></a> and <a href="#/docs/app/api-reference/file-conventions/proxy#event"><code>event</code></a>, in that order. Declare only the ones you use.</p>
<h3 id="request"><code>request</code></h3>
<p>The first parameter is an instance of <code>NextRequest</code>, which represents the incoming HTTP request.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Proxy logic goes here
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request) {
  // Proxy logic goes here
}</code></pre>
<h3 id="event"><code>event</code></h3>
<p>The second parameter is an instance of <code>NextFetchEvent</code>. It exposes a single method, <code>waitUntil(promise)</code>, which keeps the Proxy invocation alive until the promise settles, so background work like logging or analytics can finish after the response is sent. See <a href="#/docs/app/api-reference/file-conventions/proxy#waituntil-and-nextfetchevent"><code>waitUntil</code> and <code>NextFetchEvent</code></a> for a full example.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import type { NextFetchEvent, NextRequest } from 'next/server'

export function proxy(request: NextRequest, event: NextFetchEvent) {
  event.waitUntil(
    fetch('https://example.com/log', {
      method: 'POST',
      body: JSON.stringify({ pathname: request.nextUrl.pathname }),
    })
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request, event) {
  event.waitUntil(
    fetch('https://example.com/log', {
      method: 'POST',
      body: JSON.stringify({ pathname: request.nextUrl.pathname }),
    })
  )
}</code></pre>
<h3 id="nextproxy-type"><code>NextProxy</code> type</h3>
<p>If you prefer a shorthand, you can use the <code>NextProxy</code> type. It infers the parameter types for both <code>request</code> (<code>NextRequest</code>) and <code>event</code> (<code>NextFetchEvent</code>) automatically:</p>
<pre data-lang='tsx title="proxy.ts"'><code>import type { NextProxy } from 'next/server'

export const proxy: NextProxy = (request, event) =&gt; {
  event.waitUntil(Promise.resolve())
  return Response.json({ pathname: request.nextUrl.pathname })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>NextRequest</code> is a type that represents incoming HTTP requests in Next.js Proxy, whereas <a href="#/docs/app/api-reference/file-conventions/proxy#nextresponse"><code>NextResponse</code></a> is a class used to manipulate and send back HTTP responses.</li>
</ul>
</blockquote>
<h2 id="nextresponse">NextResponse</h2>
<p>The <code>NextResponse</code> API allows you to:</p>
<ul>
<li><code>redirect</code> the incoming request to a different URL</li>
<li><code>rewrite</code> the response by displaying a given URL</li>
<li>Set request headers for API Routes, <code>getServerSideProps</code>, and <code>rewrite</code> destinations</li>
<li>Set response cookies</li>
<li>Set response headers</li>
</ul>
<p>To produce a response from Proxy, you can:</p>
<ol>
<li><code>rewrite</code> to a route (<a href="#/docs/app/api-reference/file-conventions/page">Page</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>) that produces a response</li>
<li>return a <code>NextResponse</code> directly. See <a href="#/docs/app/api-reference/file-conventions/proxy#producing-a-response">Producing a Response</a></li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>For redirects, you can also use <code>Response.redirect</code> instead of <code>NextResponse.redirect</code>.</p>
</blockquote>
<h2 id="execution-order">Execution order</h2>
<p>Proxy will be invoked for <strong>every route in your project</strong>. Given this, it's crucial to use <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">matchers</a> to precisely target or exclude specific routes. The following is the execution order:</p>
<ol>
<li><code>headers</code> from <code>next.config.js</code></li>
<li><code>redirects</code> from <code>next.config.js</code></li>
<li>Proxy (<code>rewrites</code>, <code>redirects</code>, etc.)</li>
<li><code>beforeFiles</code> (<code>rewrites</code>) from <code>next.config.js</code></li>
<li>Filesystem routes (<code>public/</code>, <code>_next/static/</code>, <code>pages/</code>, <code>app/</code>, etc.)</li>
<li><code>afterFiles</code> (<code>rewrites</code>) from <code>next.config.js</code></li>
<li>Dynamic Routes (<code>/blog/[slug]</code>)</li>
<li><code>fallback</code> (<code>rewrites</code>) from <code>next.config.js</code></li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><a href="#/docs/app/api-reference/directives/use-server">Server Functions</a> are not separate routes in this chain. They are handled as POST requests to the route where they are used, so a Proxy matcher that excludes a path will also skip Server Function calls on that path.</p>
<p>A matcher change or a refactor that moves a Server Function to a different route can silently remove Proxy coverage. Always verify authentication and authorization inside each Server Function rather than relying on Proxy alone. See the <a href="#/docs/app/guides/data-security#authentication-and-authorization">Data Security guide</a> for recommended patterns.</p>
</blockquote>
<h2 id="runtime">Runtime</h2>
<p>Proxy defaults to using the Node.js runtime. The <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime"><code>runtime</code></a> config option is not available in Proxy files. Setting the <code>runtime</code> config option in Proxy will throw an error.</p>
<h2 id="advanced-proxy-flags">Advanced Proxy flags</h2>
<p>In <code>v13.1</code> of Next.js two additional flags were introduced for proxy, <a href="#/docs/app/api-reference/config/next-config-js/skipProxyUrlNormalize"><code>skipProxyUrlNormalize</code></a> (formerly <code>skipMiddlewareUrlNormalize</code>) and <a href="#/docs/app/api-reference/config/next-config-js/skipTrailingSlashRedirect"><code>skipTrailingSlashRedirect</code></a> to handle advanced use cases.</p>
<p><code>skipTrailingSlashRedirect</code> disables Next.js redirects for adding or removing trailing slashes. This allows custom handling inside proxy to maintain the trailing slash for some paths but not others, which can make incremental migrations easier.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  skipTrailingSlashRedirect: true,
}</code></pre>
<pre data-lang='js title="proxy.js"'><code>const legacyPrefixes = ['/docs', '/blog']

export default async function proxy(req) {
  const { pathname } = req.nextUrl

  if (legacyPrefixes.some((prefix) =&gt; pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // apply trailing slash handling
  if (
    !pathname.endsWith('/') &amp;&amp;
    !pathname.match(/((?!\\.well-known(?:\\/.*)?)(?:[^/]+\\/)*[^/]+\\.\\w+)/)
  ) {
    return NextResponse.redirect(
      new URL(\`\${req.nextUrl.pathname}/\`, req.nextUrl)
    )
  }
}</code></pre>
<p><code>skipProxyUrlNormalize</code> allows for disabling the URL normalization in Next.js to make handling direct visits and client-transitions the same. In some advanced cases, this option provides full control by using the original URL.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  skipProxyUrlNormalize: true,
}</code></pre>
<pre data-lang='js title="proxy.js"'><code>export default async function proxy(req) {
  const { pathname } = req.nextUrl

  // GET /_next/data/build-id/hello.json

  console.log(pathname)
  // with the flag this now /_next/data/build-id/hello.json
  // without the flag this would be normalized to /hello
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="conditional-statements">Conditional Statements</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/about')) {
    return NextResponse.rewrite(new URL('/about-2', request.url))
  }

  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.rewrite(new URL('/dashboard/user', request.url))
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  if (request.nextUrl.pathname.startsWith('/about')) {
    return NextResponse.rewrite(new URL('/about-2', request.url))
  }

  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.rewrite(new URL('/dashboard/user', request.url))
  }
}</code></pre>
<h3 id="using-cookies">Using Cookies</h3>
<p>Cookies are regular headers. On a <code>Request</code>, they are stored in the <code>Cookie</code> header. On a <code>Response</code> they are in the <code>Set-Cookie</code> header. Next.js provides a convenient way to access and manipulate these cookies through the <code>cookies</code> extension on <code>NextRequest</code> and <code>NextResponse</code>.</p>
<ol>
<li>For incoming requests, <code>cookies</code> comes with the following methods: <code>get</code>, <code>getAll</code>, <code>set</code>, and <code>delete</code> cookies. You can check for the existence of a cookie with <code>has</code> or remove all cookies with <code>clear</code>.</li>
<li>For outgoing responses, <code>cookies</code> have the following methods <code>get</code>, <code>getAll</code>, <code>set</code>, and <code>delete</code>.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Assume a "Cookie:nextjs=fast" header to be present on the incoming request
  // Getting cookies from the request using the \`RequestCookies\` API
  let cookie = request.cookies.get('nextjs')
  console.log(cookie) // =&gt; { name: 'nextjs', value: 'fast', Path: '/' }
  const allCookies = request.cookies.getAll()
  console.log(allCookies) // =&gt; [{ name: 'nextjs', value: 'fast' }]

  request.cookies.has('nextjs') // =&gt; true
  request.cookies.delete('nextjs')
  request.cookies.has('nextjs') // =&gt; false

  // Setting cookies on the response using the \`ResponseCookies\` API
  const response = NextResponse.next()
  response.cookies.set('vercel', 'fast')
  response.cookies.set({
    name: 'vercel',
    value: 'fast',
    path: '/',
  })
  cookie = response.cookies.get('vercel')
  console.log(cookie) // =&gt; { name: 'vercel', value: 'fast', Path: '/' }
  // The outgoing response will have a \`Set-Cookie:vercel=fast;path=/\` header.

  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  // Assume a "Cookie:nextjs=fast" header to be present on the incoming request
  // Getting cookies from the request using the \`RequestCookies\` API
  let cookie = request.cookies.get('nextjs')
  console.log(cookie) // =&gt; { name: 'nextjs', value: 'fast', Path: '/' }
  const allCookies = request.cookies.getAll()
  console.log(allCookies) // =&gt; [{ name: 'nextjs', value: 'fast' }]

  request.cookies.has('nextjs') // =&gt; true
  request.cookies.delete('nextjs')
  request.cookies.has('nextjs') // =&gt; false

  // Setting cookies on the response using the \`ResponseCookies\` API
  const response = NextResponse.next()
  response.cookies.set('vercel', 'fast')
  response.cookies.set({
    name: 'vercel',
    value: 'fast',
    path: '/',
  })
  cookie = response.cookies.get('vercel')
  console.log(cookie) // =&gt; { name: 'vercel', value: 'fast', Path: '/' }
  // The outgoing response will have a \`Set-Cookie:vercel=fast;path=/\` header.

  return response
}</code></pre>
<h3 id="setting-headers">Setting Headers</h3>
<p>You can set request and response headers using the <code>NextResponse</code> API (setting <em>request</em> headers is available since Next.js v13.0.0).</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Clone the request headers and set a new header \`x-hello-from-proxy1\`
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-hello-from-proxy1', 'hello')

  // You can also set request headers in NextResponse.next
  const response = NextResponse.next({
    request: {
      // New request headers
      headers: requestHeaders,
    },
  })

  // Set a new response header \`x-hello-from-proxy2\`
  response.headers.set('x-hello-from-proxy2', 'hello')
  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  // Clone the request headers and set a new header \`x-hello-from-proxy1\`
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-hello-from-proxy1', 'hello')

  // You can also set request headers in NextResponse.next
  const response = NextResponse.next({
    request: {
      // New request headers
      headers: requestHeaders,
    },
  })

  // Set a new response header \`x-hello-from-proxy2\`
  response.headers.set('x-hello-from-proxy2', 'hello')
  return response
}</code></pre>
<p>Note that the snippet uses:</p>
<ul>
<li><code>NextResponse.next({ request: { headers: requestHeaders } })</code> to make <code>requestHeaders</code> available upstream</li>
<li><strong>NOT</strong> <code>NextResponse.next({ headers: requestHeaders })</code> which makes <code>requestHeaders</code> available to clients</li>
</ul>
<p>Learn more in <a href="#/docs/app/api-reference/functions/next-response#next">NextResponse headers in Proxy</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Avoid setting large headers as it might cause <a href="https://developer.mozilla.org/docs/Web/HTTP/Status/431">431 Request Header Fields Too Large</a> error depending on your backend web server configuration.</p>
</blockquote>
<h4 id="rsc-requests-and-rewrites">RSC requests and rewrites</h4>
<p>During RSC requests, Next.js strips internal Flight headers from the <code>request</code> instance in Proxy. For example, headers like <code>rsc</code>, <code>next-router-state-tree</code>, and <code>next-router-prefetch</code> are not exposed through <code>request.headers</code>. This is to prevent accidentally handling an RSC request differently than the HTML request as both need to align.</p>
<p>When you use <code>NextResponse.rewrite()</code>, Next.js automatically propagates the required RSC rewrite headers upstream.</p>
<p>If you implement custom rewrite logic with <code>fetch()</code> instead of <code>NextResponse.rewrite()</code>, you can run into missing RSC headers unless you forward them manually.</p>
<p>For custom <code>fetch</code> rewrite setups, you can also enable <a href="#/docs/app/api-reference/config/next-config-js/skipProxyUrlNormalize"><code>skipProxyUrlNormalize</code></a> in <code>next.config.js</code> so your rewrite logic can receive the necessary URL shape and RSC headers from the provided request object:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  skipProxyUrlNormalize: true,
}</code></pre>
<h3 id="cors">CORS</h3>
<p>You can set CORS headers in Proxy to allow cross-origin requests, including <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#simple_requests">simple</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#preflighted_requests">preflighted</a> requests.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const allowedOrigins = ['https://acme.com', 'https://my-app.org']

const corsOptions = {
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function proxy(request: NextRequest) {
  // Check the origin from the request
  const origin = request.headers.get('origin') ?? ''
  const isAllowedOrigin = allowedOrigins.includes(origin)

  // Handle preflighted requests
  const isPreflight = request.method === 'OPTIONS'

  if (isPreflight) {
    const preflightHeaders = {
      ...(isAllowedOrigin &amp;&amp; { 'Access-Control-Allow-Origin': origin }),
      ...corsOptions,
    }
    return NextResponse.json({}, { headers: preflightHeaders })
  }

  // Handle simple requests
  const response = NextResponse.next()

  if (isAllowedOrigin) {
    response.headers.set('Access-Control-Allow-Origin', origin)
  }

  Object.entries(corsOptions).forEach(([key, value]) =&gt; {
    response.headers.set(key, value)
  })

  return response
}

export const config = {
  matcher: '/api/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="proxy.js"'><code>import { NextResponse } from 'next/server'

const allowedOrigins = ['https://acme.com', 'https://my-app.org']

const corsOptions = {
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function proxy(request) {
  // Check the origin from the request
  const origin = request.headers.get('origin') ?? ''
  const isAllowedOrigin = allowedOrigins.includes(origin)

  // Handle preflighted requests
  const isPreflight = request.method === 'OPTIONS'

  if (isPreflight) {
    const preflightHeaders = {
      ...(isAllowedOrigin &amp;&amp; { 'Access-Control-Allow-Origin': origin }),
      ...corsOptions,
    }
    return NextResponse.json({}, { headers: preflightHeaders })
  }

  // Handle simple requests
  const response = NextResponse.next()

  if (isAllowedOrigin) {
    response.headers.set('Access-Control-Allow-Origin', origin)
  }

  Object.entries(corsOptions).forEach(([key, value]) =&gt; {
    response.headers.set(key, value)
  })

  return response
}

export const config = {
  matcher: '/api/:path*',
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can configure CORS headers for individual routes in <a href="#/docs/app/api-reference/file-conventions/route#cors">Route Handlers</a>.</p>
</blockquote>
<h3 id="producing-a-response">Producing a response</h3>
<p>You can respond from Proxy directly by returning a <code>Response</code> or <code>NextResponse</code> instance. (This is available since <a href="https://nextjs.org/blog/next-13-1#nextjs-advanced-middleware">Next.js v13.1.0</a>)</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import type { NextRequest } from 'next/server'
import { isAuthenticated } from '@lib/auth'

// Limit the proxy to paths starting with \`/api/\`
export const config = {
  matcher: '/api/:function*',
}

export function proxy(request: NextRequest) {
  // Call our authentication function to check the request
  if (!isAuthenticated(request)) {
    // Respond with JSON indicating an error message
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { isAuthenticated } from '@lib/auth'

// Limit the proxy to paths starting with \`/api/\`
export const config = {
  matcher: '/api/:function*',
}

export function proxy(request) {
  // Call our authentication function to check the request
  if (!isAuthenticated(request)) {
    // Respond with JSON indicating an error message
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<h3 id="negative-matching">Negative matching</h3>
<p>The <code>matcher</code> config allows full regex so matching like negative lookaheads or character matching is supported. An example of a negative lookahead to match all except specific paths can be seen here:</p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}</code></pre>
<p>You can also bypass Proxy for certain requests by using the <code>missing</code> or <code>has</code> arrays, or a combination of both:</p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    {
      source:
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },

    {
      source:
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
      has: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },

    {
      source:
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
      has: [{ type: 'header', key: 'x-present' }],
      missing: [{ type: 'header', key: 'x-missing', value: 'prefetch' }],
    },
  ],
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Even when <code>_next/data</code> is excluded in a negative matcher pattern, proxy will still be invoked for <code>_next/data</code> routes. This is intentional behavior to prevent accidental security issues where you might protect a page but forget to protect the corresponding data route.</p>
</blockquote>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher:
    '/((?!api|_next/data|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
}

// Proxy will still run for /_next/data/* routes despite being excluded</code></pre>
<h3 id="waituntil-and-nextfetchevent"><code>waitUntil</code> and <code>NextFetchEvent</code></h3>
<p>The <code>NextFetchEvent</code> object extends the native <a href="https://developer.mozilla.org/docs/Web/API/FetchEvent"><code>FetchEvent</code></a> object, and includes the <a href="https://developer.mozilla.org/docs/Web/API/ExtendableEvent/waitUntil"><code>waitUntil()</code></a> method.</p>
<p>The <code>waitUntil()</code> method takes a promise as an argument, and extends the lifetime of the Proxy until the promise settles. This is useful for performing work in the background.</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextFetchEvent, NextRequest } from 'next/server'

export function proxy(req: NextRequest, event: NextFetchEvent) {
  event.waitUntil(
    fetch('https://my-analytics-platform.com', {
      method: 'POST',
      body: JSON.stringify({ pathname: req.nextUrl.pathname }),
    })
  )

  return NextResponse.next()
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>waitUntil</code> is best-effort. The work is not retried, and it stops when the Proxy reaches its time limit or the server stops. For work that must complete, see <a href="#/docs/app/guides/background-jobs">Background Jobs</a>.</p>
</blockquote>
<h3 id="unit-testing-experimental">Unit testing (experimental)</h3>
<p>Starting in Next.js 15.1, the <code>next/experimental/testing/server</code> package contains utilities to help unit test proxy files. Unit testing proxy can help ensure that it's only run on desired paths and that custom routing logic works as intended before code reaches production.</p>
<p>The <code>unstable_doesMiddlewareMatch</code> function can be used to assert whether proxy will run for the provided URL, headers, and cookies.</p>
<pre data-lang="js"><code>import { unstable_doesMiddlewareMatch } from 'next/experimental/testing/server'

expect(
  unstable_doesMiddlewareMatch({
    config,
    nextConfig,
    url: '/test',
  })
).toEqual(false)</code></pre>
<p>The entire proxy function can also be tested.</p>
<pre data-lang="js"><code>import { isRewrite, getRewrittenUrl } from 'next/experimental/testing/server'

const request = new NextRequest('https://nextjs.org/docs')
const response = await proxy(request)
expect(isRewrite(response)).toEqual(true)
expect(getRewrittenUrl(response)).toEqual('https://other-domain.com/docs')
// getRedirectUrl could also be used if the response were a redirect</code></pre>
<h2 id="platform-support">Platform support</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>Supported</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js server</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker container</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>No</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">Adapters</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>Learn how to <a href="#/docs/app/guides/self-hosting#proxy">configure Proxy</a> when self-hosting Next.js.</p>
<h2 id="migration-to-proxy">Migration to Proxy</h2>
<h3 id="why-the-change">Why the Change</h3>
<p>The reason behind the renaming of <code>middleware</code> is that the term "middleware" can often be confused with Express.js middleware, leading to a misinterpretation of its purpose. Also, Middleware is highly capable, so it may encourage the usage; however, this feature is recommended to be used as a last resort.</p>
<p>Next.js is moving forward to provide better APIs with better ergonomics so that developers can achieve their goals without Middleware. This is the reason behind the renaming of <code>middleware</code>.</p>
<h3 id="why-proxy">Why "Proxy"</h3>
<p>The name Proxy clarifies what Middleware is capable of. The term "proxy" implies a network boundary in front of the app, which is how this feature behaves. It can run outside of your application’s main runtime and handle requests before they reach your app. These characteristics align better with the term "proxy" and provide a clearer purpose for the feature.</p>
<h3 id="how-to-migrate">How to Migrate</h3>
<p>We recommend users avoid relying on Middleware unless no other options exist. Our goal is to give them APIs with better ergonomics so they can achieve their goals without Middleware.</p>
<p>The term “middleware” often confuses users with Express.js middleware, which can encourage misuse. To clarify our direction, we are renaming the file convention to “proxy.” This highlights that we are moving away from Middleware, breaking down its overloaded features, and making the Proxy clear in its purpose.</p>
<p>Next.js provides a codemod to migrate from <code>middleware.ts</code> to <code>proxy.ts</code>. You can run the following command to migrate:</p>
<pre data-lang="bash"><code>npx @next/codemod@canary middleware-to-proxy .</code></pre>
<p>The codemod will rename the file and the function name from <code>middleware</code> to <code>proxy</code>.</p>
<pre data-lang="diff"><code>// middleware.ts -&gt; proxy.ts

- export function middleware() {
+ export function proxy() {</code></pre>
<h2 id="version-history">Version history</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td>Middleware is deprecated and renamed to Proxy. Proxy defaults to the Node.js runtime</td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td>Middleware can now use the Node.js runtime (stable)</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td>Middleware can now use the Node.js runtime (experimental)</td>
</tr>
<tr>
<td><code>v13.1.0</code></td>
<td>Advanced Middleware flags added</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>Middleware can modify request headers, response headers, and send responses</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>Middleware is stable, please see the <a href="https://nextjs.org/docs/messages/middleware-upgrade-guide">upgrade guide</a></td>
</tr>
<tr>
<td><code>v12.0.9</code></td>
<td>Enforce absolute URLs in Edge Runtime (<a href="https://github.com/vercel/next.js/pull/33410">PR</a>)</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>Middleware (Beta) added</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-proxy">Learn more about Proxy</h2>
<ul>
<li><a href="#/docs/app/api-reference/functions/next-request">NextRequest</a>: API Reference for NextRequest.</li>
<li><a href="#/docs/app/api-reference/functions/next-response">NextResponse</a>: API Reference for NextResponse.</li>
</ul>
`
})
