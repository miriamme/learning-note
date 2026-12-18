registerDocument("/docs/pages/api-reference/functions/next-response", {
  ko: `<p>NextResponse는 추가 편의 방법로 웹 응답 API를 확장합니다. <a href="https://developer.mozilla.org/docs/Web/API/Response">↗ Web Response API</a></p>
<h2 id="cookies"><code>cookies</code></h2>
<p>응답의 <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Set-Cookie">Set-Cookie</a> 헤더를 읽거나 mutate.</p>
<h3 id="setname-value"><code>set(name, value)</code></h3>
<p>이름, 응답에 주어진 값으로 쿠키를 설정합니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// Set a cookie to hide the banner
response.cookies.set('show-banner', 'false')
// Response will have a \`Set-Cookie:show-banner=false;path=/home\` header
return response</code></pre>
<h3 id="getname"><code>get(name)</code></h3>
<p>쿠키 이름을 부여하면 쿠키의 가치를 반환합니다. 쿠키가 발견되지 않은 경우 <code>undefined</code>은 반환됩니다. 여러 쿠키가 발견되면 첫 번째는 반환됩니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// { name: 'show-banner', value: 'false', Path: '/home' }
response.cookies.get('show-banner')</code></pre>
<h3 id="getall"><code>getAll()</code></h3>
<p>쿠키 이름을 주기, 쿠키의 값을 반환합니다. 이름이 부여되지 않은 경우, 응답에 모든 쿠키를 반환합니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// [
//   { name: 'experiments', value: 'new-pricing-page', Path: '/home' },
//   { name: 'experiments', value: 'winter-launch', Path: '/home' },
// ]
response.cookies.getAll('experiments')
// Alternatively, get all cookies for the response
response.cookies.getAll()</code></pre>
<h3 id="hasname"><code>has(name)</code></h3>
<p>쿠키 이름, <code>true</code>을 반환하면 쿠키가 응답에 존재합니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// Returns true if cookie exists, false if it does not
response.cookies.has('experiments')</code></pre>
<h3 id="deletename"><code>delete(name)</code></h3>
<p>쿠키 이름을 부여하고 응답에서 쿠키를 삭제합니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// Returns true for deleted, false if nothing is deleted
response.cookies.delete('experiments')</code></pre>
<h2 id="json"><code>json()</code></h2>
<p>주어진 JSON 몸과의 응답을 생성합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
}</code></pre>
<h2 id="redirect"><code>redirect()</code></h2>
<p><a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a>로 리디렉션하는 응답을 생성한다.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

return NextResponse.redirect(new URL('/new', request.url))</code></pre>
<p><a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a>은 <code>NextResponse.redirect()</code> 메소드에서 사용되기 전에 생성하고 수정할 수 있습니다. 예를 들어, 현재 URL을 얻기 위해 <code>request.nextUrl</code> 속성을 사용할 수 있으며 다른 URL로 리디렉션할 수 있습니다.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

// Given an incoming request...
const loginUrl = new URL('/login', request.url)
// Add ?from=/incoming-url to the /login URL
loginUrl.searchParams.set('from', request.nextUrl.pathname)
// And redirect to the new URL
return NextResponse.redirect(loginUrl)</code></pre>
<h2 id="rewrite"><code>rewrite()</code></h2>
<p><a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a>을 보존하는 동안 주어진 URL을 다시 작성하는 응답을 생성한다.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

// Incoming request: /about, browser shows /about
// Rewritten request: /proxy, browser shows /about
return NextResponse.rewrite(new URL('/proxy', request.url))</code></pre>
<h2 id="next"><code>next()</code></h2>
<p><code>next()</code> 방법은 프록시에 유용합니다. 초기를 돌려보낼 수 있으므로 routing을 계속할 수 있습니다.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

return NextResponse.next()</code></pre>
<p><code>NextResponse.next({ request: { headers } })</code>를 사용하여 응답을 생산할 때 <code>headers</code> 업스트림을 전달할 수 있습니다.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

// Given an incoming request...
const newHeaders = new Headers(request.headers)
// Add a new header
newHeaders.set('x-version', '123')
// Forward the modified request headers upstream
return NextResponse.next({
  request: {
    // New request headers
    headers: newHeaders,
  },
})</code></pre>
<p>이 <code>newHeaders</code> 상류를 대상 페이지, 경로, 또는 서버 작업에 전달하고 클라이언트에 노출하지 않습니다. 이 패턴은 데이터 업스트림을 통과하는 데 유용하지만, 이 데이터를 포함하는 헤더가 외부 서비스에 전달 될 수 있기 때문에 주의와 함께 사용해야 합니다.</p>
<p>대조적으로 <code>NextResponse.next({ headers })</code>은 프록시에서 클라이언트에게 헤더를 전송하는 데 짧은 선택입니다. 이것은 좋은 연습이 아니며 피해야 합니다. <code>Content-Type</code>와 같은 응답 헤더를 설정하기 때문에 다른 이유는, 오류 제출 또는 깨진 스트리밍 응답을 유도하는 <code>Content-Type</code>가 사용 된 프레임워크 기대를 무시할 수 있습니다.</p>
<pre data-lang="ts"><code>import { type NextRequest, NextResponse } from 'next/server'

async function proxy(request: NextRequest) {
  const headers = await injectAuth(request.headers)
  // DO NOT forward headers like this
  return NextResponse.next({ headers })
}</code></pre>
<p>일반적으로, 모든 들어오는 요청 헤더를 복사하여 클라이언트 또는 업스트림 서비스에 민감한 데이터를 유출 할 수 있기 때문에.</p>
<p>수신 요청 헤더의 하위 세트를 만들 수 있는 방어적인 접근법을 제시합니다. 예를 들어, 사용자 정의 <code>x-*</code> 헤더를 훼손하고, 알려진 안전 헤더를 무시할 수 있습니다.</p>
<pre data-lang="ts"><code>import { type NextRequest, NextResponse } from 'next/server'

function proxy(request: NextRequest) {
  const incoming = new Headers(request.headers)
  const forwarded = new Headers()

  for (const [name, value] of incoming) {
    const headerName = name.toLowerCase()
    // Keep only known-safe headers, discard custom x-* and other sensitive ones
    if (
      !headerName.startsWith('x-') &amp;&amp;
      headerName !== 'authorization' &amp;&amp;
      headerName !== 'cookie'
    ) {
      // Preserve original header name casing
      forwarded.set(name, value)
    }
  }

  return NextResponse.next({
    request: {
      headers: forwarded,
    },
  })
}</code></pre>
`,
  en: `<p>NextResponse extends the <a href="https://developer.mozilla.org/docs/Web/API/Response">Web Response API</a> with additional convenience methods.</p>
<h2 id="cookies"><code>cookies</code></h2>
<p>Read or mutate the <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Set-Cookie"><code>Set-Cookie</code></a> header of the response.</p>
<h3 id="setname-value"><code>set(name, value)</code></h3>
<p>Given a name, set a cookie with the given value on the response.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// Set a cookie to hide the banner
response.cookies.set('show-banner', 'false')
// Response will have a \`Set-Cookie:show-banner=false;path=/home\` header
return response</code></pre>
<h3 id="getname"><code>get(name)</code></h3>
<p>Given a cookie name, return the value of the cookie. If the cookie is not found, <code>undefined</code> is returned. If multiple cookies are found, the first one is returned.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// { name: 'show-banner', value: 'false', Path: '/home' }
response.cookies.get('show-banner')</code></pre>
<h3 id="getall"><code>getAll()</code></h3>
<p>Given a cookie name, return the values of the cookie. If no name is given, return all cookies on the response.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// [
//   { name: 'experiments', value: 'new-pricing-page', Path: '/home' },
//   { name: 'experiments', value: 'winter-launch', Path: '/home' },
// ]
response.cookies.getAll('experiments')
// Alternatively, get all cookies for the response
response.cookies.getAll()</code></pre>
<h3 id="hasname"><code>has(name)</code></h3>
<p>Given a cookie name, return <code>true</code> if the cookie exists on the response.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// Returns true if cookie exists, false if it does not
response.cookies.has('experiments')</code></pre>
<h3 id="deletename"><code>delete(name)</code></h3>
<p>Given a cookie name, delete the cookie from the response.</p>
<pre data-lang="ts"><code>// Given incoming request /home
let response = NextResponse.next()
// Returns true for deleted, false if nothing is deleted
response.cookies.delete('experiments')</code></pre>
<h2 id="json"><code>json()</code></h2>
<p>Produce a response with the given JSON body.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
}</code></pre>
<h2 id="redirect"><code>redirect()</code></h2>
<p>Produce a response that redirects to a <a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a>.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

return NextResponse.redirect(new URL('/new', request.url))</code></pre>
<p>The <a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a> can be created and modified before being used in the <code>NextResponse.redirect()</code> method. For example, you can use the <code>request.nextUrl</code> property to get the current URL, and then modify it to redirect to a different URL.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

// Given an incoming request...
const loginUrl = new URL('/login', request.url)
// Add ?from=/incoming-url to the /login URL
loginUrl.searchParams.set('from', request.nextUrl.pathname)
// And redirect to the new URL
return NextResponse.redirect(loginUrl)</code></pre>
<h2 id="rewrite"><code>rewrite()</code></h2>
<p>Produce a response that rewrites (proxies) the given <a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a> while preserving the original URL.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

// Incoming request: /about, browser shows /about
// Rewritten request: /proxy, browser shows /about
return NextResponse.rewrite(new URL('/proxy', request.url))</code></pre>
<h2 id="next"><code>next()</code></h2>
<p>The <code>next()</code> method is useful for Proxy, as it allows you to return early and continue routing.</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

return NextResponse.next()</code></pre>
<p>You can also forward <code>headers</code> upstream when producing the response, using <code>NextResponse.next({ request: { headers } })</code>:</p>
<pre data-lang="ts"><code>import { NextResponse } from 'next/server'

// Given an incoming request...
const newHeaders = new Headers(request.headers)
// Add a new header
newHeaders.set('x-version', '123')
// Forward the modified request headers upstream
return NextResponse.next({
  request: {
    // New request headers
    headers: newHeaders,
  },
})</code></pre>
<p>This forwards <code>newHeaders</code> upstream to the target page, route, or server action, and does not expose them to the client. While this pattern is useful for passing data upstream, it should be used with caution because the headers containing this data may be forwarded to external services.</p>
<p>In contrast, <code>NextResponse.next({ headers })</code> is a shorthand for sending headers from proxy to the client. This is <strong>NOT</strong> good practice and should be avoided. Among other reasons because setting response headers like <code>Content-Type</code>, can override framework expectations (for example, the <code>Content-Type</code> used by Server Actions), leading to failed submissions or broken streaming responses.</p>
<pre data-lang="ts"><code>import { type NextRequest, NextResponse } from 'next/server'

async function proxy(request: NextRequest) {
  const headers = await injectAuth(request.headers)
  // DO NOT forward headers like this
  return NextResponse.next({ headers })
}</code></pre>
<p>In general, avoid copying all incoming request headers because doing so can leak sensitive data to clients or upstream services.</p>
<p>Prefer a defensive approach by creating a subset of incoming request headers using an allow-list. For example, you might discard custom <code>x-*</code> headers and only forward known-safe headers:</p>
<pre data-lang="ts"><code>import { type NextRequest, NextResponse } from 'next/server'

function proxy(request: NextRequest) {
  const incoming = new Headers(request.headers)
  const forwarded = new Headers()

  for (const [name, value] of incoming) {
    const headerName = name.toLowerCase()
    // Keep only known-safe headers, discard custom x-* and other sensitive ones
    if (
      !headerName.startsWith('x-') &amp;&amp;
      headerName !== 'authorization' &amp;&amp;
      headerName !== 'cookie'
    ) {
      // Preserve original header name casing
      forwarded.set(name, value)
    }
  }

  return NextResponse.next({
    request: {
      headers: forwarded,
    },
  })
}</code></pre>
`
})
