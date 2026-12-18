registerDocument("/docs/app/api-reference/file-conventions/route", {
  ko: `<blockquote>
<p>이 앱에 AI를 추가? 요청된 모델을 사용 하 여 어떤 SDK 또는 공급자 통합 사용자 지정. 앱의 기존 공급자 통합을 유지하지 않는 사용자가 변경할 수 있습니다. 그렇지 않으면 Vercel, 경로 모델은 <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a>를 통해 호출합니다. 배포의 OIDC 토큰 ( 별도의 공급자 API 키 없음)을 인증하고 SDK를 변경하지 않고도 스위치 모델 또는 구성을 지원합니다.</p>
<p>AI Gateway를 들어 <code>ai@7</code>을 설치하고 <code>provider/model</code> ID를 <code>streamText</code>로 전달합니다. AI 모델을 호출하는 방법을 참조하십시오. <a href="#/docs/app/guides/ai-models">↗ How to call AI models</a></p>
</blockquote>
<p>Route Handlers는 Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> 및 <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> API를 사용하여 주어진 경로에 대한 사용자 지정 요청 핸들러를 만들 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>export async function GET() {
  return Response.json({ message: 'Hello World' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>export async function GET() {
  return Response.json({ message: 'Hello World' })
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="http-methods">HTTP 메서드</h3>
<p>경로 파일은 주어진 경로에 대한 사용자 지정 요청 핸들러를 만들 수 있습니다. 다음 HTTP 방법은 지원됩니다 : <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code> 및 <code>OPTIONS</code>. <a href="https://developer.mozilla.org/docs/Web/HTTP/Methods">↗ HTTP methods</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>export async function GET(request: Request) {}

export async function HEAD(request: Request) {}

export async function POST(request: Request) {}

export async function PUT(request: Request) {}

export async function DELETE(request: Request) {}

export async function PATCH(request: Request) {}

// If \`OPTIONS\` is not defined, Next.js will automatically implement \`OPTIONS\` and set the appropriate Response \`Allow\` header depending on the other methods defined in the Route Handler.
export async function OPTIONS(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>export async function GET(request) {}

export async function HEAD(request) {}

export async function POST(request) {}

export async function PUT(request) {}

export async function DELETE(request) {}

export async function PATCH(request) {}

// If \`OPTIONS\` is not defined, Next.js will automatically implement \`OPTIONS\` and set the appropriate Response \`Allow\` header depending on the other methods defined in the Route Handler.
export async function OPTIONS(request) {}</code></pre>
<h3 id="parameters">매개변수</h3>
<h4 id="request-optional">(선택) <code>request</code></h4>
<p><code>request</code> 객체는 <a href="#/docs/app/api-reference/functions/next-request">NextRequest</a> 객체이며, Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> API의 확장명입니다. <code>NextRequest</code>는 <code>cookies</code>과 확장된 파싱, URL 객체 <code>nextUrl</code>에 쉽게 접근할 수 있는 들어오는 <code>request</code>을 통해 더 많은 제어를 제공합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const url = request.nextUrl
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>export async function GET(request) {
  const url = request.nextUrl
}</code></pre>
<h4 id="context-optional">(선택) <code>context</code></h4>
<ul>
<li><code>params</code>: 현재의 경로에 동적 경로 매개 변수를 포함하는 객체에 해결하는 약속. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/dashboard/[team]/route.ts"'><code>export async function GET(
  request: Request,
  { params }: { params: Promise&lt;{ team: string }&gt; }
) {
  const { team } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/dashboard/[team]/route.js"'><code>export async function GET(request, { params }) {
  const { team } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>예제</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/dashboard/[team]/route.js</code></td>
<td><code>/dashboard/1</code></td>
<td><code>Promise&lt;{ team: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/route.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/route.js</code></td>
<td><code>/blog/1/2</code></td>
<td><code>Promise&lt;{ slug: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<h3 id="route-context-helper">Route Context Helper</h3>
<p><code>RouteContext</code>을 사용하여 Route Handler context를 입력하여 경로 리터럴에서 <code>params</code>를 강력하게 입력할 수 있습니다. <code>RouteContext</code>은 글로벌 숙련된 헬퍼입니다.</p>
<pre data-lang='ts title="app/users/[id]/route.ts"'><code>import type { NextRequest } from 'next/server'

export async function GET(_req: NextRequest, ctx: RouteContext&lt;'/users/[id]'&gt;) {
  const { id } = await ctx.params
  return Response.json({ id })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>next dev</code>, <code>next build</code> 또는 <code>next typegen</code> 중 유형이 생성됩니다.</li>
<li>유형 발생 후, <code>RouteContext</code>  헬퍼는 세계적으로 사용할 수 있습니다. 가져오기 할 필요가 없습니다.</li>
<li>경로 리터럴은 경로 그룹 폴더를 제외합니다. <code>app/(api)/users/[id]/route.ts</code>의 상황에 따라 <code>RouteContext&lt;'/users/[id]'&gt;</code>를 입력합니다. <a href="#/docs/app/api-reference/file-conventions/route-groups">↗ route group</a></li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="cookies">Cookies</h3>
<p>next/헤더즈에서 쿠키를 읽고 설정할 수 있습니다. <a href="#/docs/app/api-reference/functions/cookies">↗ cookies</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  const cookieStore = await cookies()

  const a = cookieStore.get('a')
  const b = cookieStore.set('b', '1')
  const c = cookieStore.delete('c')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>import { cookies } from 'next/headers'

export async function GET(request) {
  const cookieStore = await cookies()

  const a = cookieStore.get('a')
  const b = cookieStore.set('b', '1')
  const c = cookieStore.delete('c')
}</code></pre>
<p>또는 <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Set-Cookie">Set-Cookie</a> 헤더를 사용하여 새로운 <code>Response</code>을 반환 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { cookies } from 'next/headers'

export async function GET(request: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { 'Set-Cookie': \`token=\${token.value}\` },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { cookies } from 'next/headers'

export async function GET(request) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { 'Set-Cookie': \`token=\${token.value}\` },
  })
}</code></pre>
<p>또한 요청에서 쿠키를 읽을 수 있도록 웹 API를 사용하여 사용할 수 있습니다 (<a href="#/docs/app/api-reference/functions/next-request">NextRequest</a>) :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.cookies.get('token')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {
  const token = request.cookies.get('token')
}</code></pre>
<h3 id="headers">헤더</h3>
<p><a href="#/docs/app/api-reference/functions/headers">headers</a>에서 <code>headers</code>을 <code>next/headers</code>로 읽을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>import { headers } from 'next/headers'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const headersList = await headers()
  const referer = headersList.get('referer')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>import { headers } from 'next/headers'

export async function GET(request) {
  const headersList = await headers()
  const referer = headersList.get('referer')
}</code></pre>
<p>이 <code>headers</code> 인스턴스는 읽기 전용입니다. <code>headers</code>을 설정하려면 새로운 <code>Response</code>를 새로운 <code>headers</code>로 돌려야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { headers } from 'next/headers'

export async function GET(request: Request) {
  const headersList = await headers()
  const referer = headersList.get('referer')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { referer: referer },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { headers } from 'next/headers'

export async function GET(request) {
  const headersList = await headers()
  const referer = headersList.get('referer')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { referer: referer },
  })
}</code></pre>
<p>요청에서 헤더를 읽을 수 있는 웹 API를 사용 할 수도 있습니다. (<a href="#/docs/app/api-reference/functions/next-request">NextRequest</a>):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {
  const requestHeaders = new Headers(request.headers)
}</code></pre>
<h3 id="revalidating-cached-data">의거한 데이터의 재발견</h3>
<p><code>revalidate</code> 경로 세그먼트 구성을 사용하여 <code>revalidate</code> 캐시 된 데이터를 할 수 있습니다. <a href="#/docs/app/guides/incremental-static-regeneration">↗ revalidate cached data</a> <a href="#/docs/app/api-reference/file-conventions/route#segment-config-options">↗ revalidate route segment config</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/posts/route.ts"'><code>export const revalidate = 60

export async function GET() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()

  return Response.json(posts)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/posts/route.js"'><code>export const revalidate = 60

export async function GET() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()

  return Response.json(posts)
}</code></pre>
<h4 id="with-cache-components">캐시 컴포넌트와</h4>
<p>Cache 컴포넌트이 활성화되면 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>과 분리된 돕기 기능의 캐시 데이터를 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 재검증 간격을 설정합니다. Route Handler에서 지원되지 않은 <code>revalidate</code> 내보내기을 제거하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p>예를 들어 Cache Components에 GET Route Handlers를 마이그레이션하십시오. <a href="#/docs/app/guides/migrating-to-cache-components#route-handlers-get">↗ migrating GET Route Handlers to Cache Components</a></p>
<h3 id="redirects">Redirects</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { redirect } from 'next/navigation'

export async function GET(request: Request) {
  redirect('https://nextjs.org/')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { redirect } from 'next/navigation'

export async function GET(request) {
  redirect('https://nextjs.org/')
}</code></pre>
<h3 id="dynamic-route-segments">동적 경로 세그먼트</h3>
<p>Route Handlers는 동적 데이터를 사용하여 요청 핸들러를 만들 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ Dynamic Segments</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/[slug]/route.ts"'><code>export async function GET(
  request: Request,
  { params }: { params: Promise&lt;{ slug: string }&gt; }
) {
  const { slug } = await params // 'a', 'b', or 'c'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/[slug]/route.js"'><code>export async function GET(request, { params }) {
  const { slug } = await params // 'a', 'b', or 'c'
}</code></pre>
<table>
<thead>
<tr>
<th>경로</th>
<th>예 URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/items/[slug]/route.js</code></td>
<td><code>/items/a</code></td>
<td><code>Promise&lt;{ slug: 'a' }&gt;</code></td>
</tr>
<tr>
<td><code>app/items/[slug]/route.js</code></td>
<td><code>/items/b</code></td>
<td><code>Promise&lt;{ slug: 'b' }&gt;</code></td>
</tr>
<tr>
<td><code>app/items/[slug]/route.js</code></td>
<td><code>/items/c</code></td>
<td><code>Promise&lt;{ slug: 'c' }&gt;</code></td>
</tr>
</tbody></table>
<h4 id="static-generation-with-generatestaticparams"><code>generateStaticParams</code>의 정적 발생</h4>
<p>동적 경로 핸들러가 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>을 사용하여 지정된 파라스를 위한 빌드 시간에 응답을 생성하고, 다른 파라스를 요청 시간에 동적으로 처리하는 동안.</p>
<p><a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>을 사용할 때 <code>use cache</code>로 <code>generateStaticParams</code>을 결합하여 사전 렌더링 및 실행 시간 퍼레이드를 위해 데이터 캐싱을 가능하게 할 수 있습니다.</p>
<p>CreateStaticParams를 예제와 세부 사항에 대한 Route Handlers 문서로 참조하십시오. <a href="#/docs/app/api-reference/functions/generate-static-params#with-route-handlers">↗ generateStaticParams with Route Handlers</a></p>
<h3 id="url-query-parameters">URL Query 매개 변수</h3>
<p>Route Handler에 전달된 요청 객체는 쿼리 매개 변수를 쉽게 처리하는 것과 같은 추가 편의 방법을 포함하는 <code>NextRequest</code> 인스턴스입니다. <a href="#/docs/app/api-reference/functions/next-request#nexturl">↗ some additional convenience methods</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/search/route.ts"'><code>import { type NextRequest } from 'next/server'

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('query')
  // query is "hello" for /api/search?query=hello
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/search/route.js"'><code>export function GET(request) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('query')
  // query is "hello" for /api/search?query=hello
}</code></pre>
<h3 id="streaming">스트리밍</h3>
<p>스트리밍은 일반적으로 AI 생성된 콘텐츠를 위한 대형 언어 모델(LLMs)과 함께 사용됩니다. 다음 예제는 AI SDK를 사용하여 UI 메시지를 받아 채팅 응답을 스트림합니다. <code>ai</code> 및 <code>@ai-sdk/openai</code> 패키지와 <code>OPENAI_API_KEY</code> 환경 변수가 필요합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/chat/route.ts"'><code>import { openai } from '@ai-sdk/openai'
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()
  const result = streamText({
    model: openai('gpt-6-astra'),
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/chat/route.js"'><code>import { openai } from '@ai-sdk/openai'
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
} from 'ai'

export async function POST(req) {
  const { messages } = await req.json()
  const result = streamText({
    model: openai('gpt-6-astra'),
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>요청이 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a>에 도달하면 스트림 응답이 종료되며, 응답의 나머지를 잃는 클라이언트. AI 에이전트를 위해 더 이상 실행, 또는 그 출력은 충돌 또는 페이지 재로드를 생존해야, 배경 작업으로 에이전트를 실행. Workflow SDK docs에서 AI 에이전트를 참조하십시오. <a href="#/docs/app/guides/background-jobs">↗ background job</a> <a href="https://workflow-sdk.dev/docs/ai">↗ AI agents</a></p>
</blockquote>
<p>설정 및 완전한 채팅 UI를 위한 AI SDK Next.js App Router 가이드를 참조하십시오. <a href="https://ai-sdk.dev/docs/getting-started/nextjs-app-router">↗ AI SDK Next.js App Router guide</a></p>
<p>Vercel AI Gateway를 통해 모델에서 스트림을 한 일반 텍스트 응답은 AI 모델을 호출하는 방법을 참조하십시오. <a href="#/docs/app/guides/ai-models">↗ How to call AI models</a></p>
<p><a href="https://developer.mozilla.org/docs/Web/API/Streams_API">Web Streams API</a>를 사용하여 직접 응답을 스트리밍 할 수 있습니다. <code>ReadableStream</code>을 <code>Response</code> 생성기에 전달하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>// https://developer.mozilla.org/docs/Web/API/ReadableStream#convert_an_iterator_or_async_iterator_to_a_stream
function iteratorToStream(iterator: any) {
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next()

      if (done) {
        controller.close()
      } else {
        controller.enqueue(value)
      }
    },
  })
}

function sleep(time: number) {
  return new Promise((resolve) =&gt; {
    setTimeout(resolve, time)
  })
}

const encoder = new TextEncoder()

async function* makeIterator() {
  yield encoder.encode('&lt;p&gt;One&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Two&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Three&lt;/p&gt;')
}

export async function GET() {
  const iterator = makeIterator()
  const stream = iteratorToStream(iterator)

  return new Response(stream)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>// https://developer.mozilla.org/docs/Web/API/ReadableStream#convert_async_iterator_to_stream
function iteratorToStream(iterator) {
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next()

      if (done) {
        controller.close()
      } else {
        controller.enqueue(value)
      }
    },
  })
}

function sleep(time) {
  return new Promise((resolve) =&gt; {
    setTimeout(resolve, time)
  })
}

const encoder = new TextEncoder()

async function* makeIterator() {
  yield encoder.encode('&lt;p&gt;One&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Two&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Three&lt;/p&gt;')
}

export async function GET() {
  const iterator = makeIterator()
  const stream = iteratorToStream(iterator)

  return new Response(stream)
}</code></pre>
<h3 id="request-body">요청 본문</h3>
<p>표준 웹 API 방법을 사용하여 <code>Request</code> 바디를 읽을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export async function POST(request: Request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export async function POST(request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<h3 id="request-body-formdata">Body FormData 요청</h3>
<p><code>request.formData()</code> 함수를 사용하여 <code>FormData</code>을 읽을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export async function POST(request: Request) {
  const formData = await request.formData()
  const name = formData.get('name')
  const email = formData.get('email')
  return Response.json({ name, email })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export async function POST(request) {
  const formData = await request.formData()
  const name = formData.get('name')
  const email = formData.get('email')
  return Response.json({ name, email })
}</code></pre>
<p><code>formData</code> 데이터는 모든 문자열이므로 <a href="https://www.npmjs.com/zod-form-data">zod-form-data</a>를 사용하려는 경우, 요청 및 검색 데이터를 사용하려는 경우 (예를 들어 <code>number</code>)를 선호합니다.</p>
<h3 id="cors">CORS</h3>
<p>표준 웹 API 방법을 사용하여 특정 루트 핸들러에 대한 CORS 헤더를 설정할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function GET(request: Request) {
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>여러 Route Handlers에 CORS 헤더를 추가하려면 <a href="#/docs/app/api-reference/file-conventions/proxy#cors">프록시</a> 또는 <code>next.config.js</code> 파일을 사용할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/headers#cors">↗ next.config.js 파일에</a></li>
</ul>
</blockquote>
<h3 id="webhooks">Webhooks</h3>
<p>Route Handler를 사용하여 타사 서비스에서 webhooks를 수신할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function POST(request: Request) {
  try {
    const text = await request.text()
    // Process the webhook payload
  } catch (error) {
    return new Response(\`Webhook error: \${error.message}\`, {
      status: 400,
    })
  }

  return new Response('Success!', {
    status: 200,
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function POST(request) {
  try {
    const text = await request.text()
    // Process the webhook payload
  } catch (error) {
    return new Response(\`Webhook error: \${error.message}\`, {
      status: 400,
    })
  }

  return new Response('Success!', {
    status: 200,
  })
}</code></pre>
<p>페이지 라우터와 API 루트와는 달리 <code>bodyParser</code>을 사용하지 않고 추가 구성을 사용할 필요가 없습니다.</p>
<h3 id="non-ui-responses">Non-UI 응답</h3>
<p>비UI 콘텐츠를 반환하는 Route Handlers를 사용할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#generating-a-sitemap-using-code-js-ts">sitemap.xml</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/robots#generate-a-robots-file">robots.txt</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx">app icons</a> 및 모든 그래프 이미지를 내장 지원하지 않는 참고하십시오. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">↗ open graph images</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/rss.xml/route.ts"'><code>export async function GET() {
  return new Response(
    \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;

&lt;channel&gt;
  &lt;title&gt;Next.js Documentation&lt;/title&gt;
  &lt;link&gt;https://nextjs.org/docs&lt;/link&gt;
  &lt;description&gt;The React Framework for the Web&lt;/description&gt;
&lt;/channel&gt;

&lt;/rss&gt;\`,
    {
      headers: {
        'Content-Type': 'text/xml',
      },
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/rss.xml/route.js"'><code>export async function GET() {
  return new Response(
    \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;

&lt;channel&gt;
  &lt;title&gt;Next.js Documentation&lt;/title&gt;
  &lt;link&gt;https://nextjs.org/docs&lt;/link&gt;
  &lt;description&gt;The React Framework for the Web&lt;/description&gt;
&lt;/channel&gt;

&lt;/rss&gt;\`,
    {
      headers: {
        'Content-Type': 'text/xml',
      },
    }
  )
}</code></pre>
<h3 id="segment-config-options">Segment Config 옵션</h3>
<p>Route Handlers는 페이지와 레이아웃과 같은 경로 세그먼트 구성을 사용합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config">↗ route segment configuration</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export const dynamic = 'auto'
export const dynamicParams = true
export const revalidate = false
export const fetchCache = 'auto'
export const runtime = 'nodejs'
export const preferredRegion = 'auto' // deprecated</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export const dynamic = 'auto'
export const dynamicParams = true
export const revalidate = false
export const fetchCache = 'auto'
export const runtime = 'nodejs'
export const preferredRegion = 'auto' // deprecated</code></pre>
<p>자세한 내용은 <a href="#/docs/app/api-reference/file-conventions/route-segment-config">API 참조</a>를 참조하십시오.</p>
<p>Cache 컴포넌트는 동적, 동적Params, 재검증, <code>fetchCache</code>, 또는 위의 실행 시간 내보내기을 지원하지 않습니다. 실행 시간 요구 사항에 대한 실행 시간 구성을 캐싱하고 마이그레이션하기위한 캐시 컴포넌트와 다시 유효성을 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/route#with-cache-components">↗ revalidating with Cache Components</a> <a href="#/docs/app/guides/migrating-to-cache-components#runtime--edge">↗ migrating the runtime config</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0-RC</code></td>
<td><code>context.params</code>은 이제 약속입니다. 코드모드를 사용할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#150">↗ codemod</a></td>
</tr>
<tr>
<td><code>v15.0.0-RC</code></td>
<td><code>GET</code> 핸들러의 기본 캐싱은 정적에서 동적으로 변경되었습니다.</td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td>경로 핸들러가 도입되었습니다.</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p><strong>Adding AI to this app?</strong> Use the requested model and follow any SDK or provider integration the user specifies. Keep the app's existing provider integration unless the user asks to change it. Otherwise, if on Vercel, route model calls through <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a>, which authenticates with the deployment's OIDC token (no separate provider API key) and supports switching models or configuring fallbacks without changing SDKs.</p>
<p>For AI Gateway, install <code>ai@7</code> and pass the model's <code>provider/model</code> ID to <code>streamText</code>. See <a href="#/docs/app/guides/ai-models">How to call AI models</a>.</p>
</blockquote>
<p>Route Handlers allow you to create custom request handlers for a given route using the Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> and <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> APIs.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>export async function GET() {
  return Response.json({ message: 'Hello World' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>export async function GET() {
  return Response.json({ message: 'Hello World' })
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="http-methods">HTTP Methods</h3>
<p>A <strong>route</strong> file allows you to create custom request handlers for a given route. The following <a href="https://developer.mozilla.org/docs/Web/HTTP/Methods">HTTP methods</a> are supported: <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code>, and <code>OPTIONS</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>export async function GET(request: Request) {}

export async function HEAD(request: Request) {}

export async function POST(request: Request) {}

export async function PUT(request: Request) {}

export async function DELETE(request: Request) {}

export async function PATCH(request: Request) {}

// If \`OPTIONS\` is not defined, Next.js will automatically implement \`OPTIONS\` and set the appropriate Response \`Allow\` header depending on the other methods defined in the Route Handler.
export async function OPTIONS(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>export async function GET(request) {}

export async function HEAD(request) {}

export async function POST(request) {}

export async function PUT(request) {}

export async function DELETE(request) {}

export async function PATCH(request) {}

// If \`OPTIONS\` is not defined, Next.js will automatically implement \`OPTIONS\` and set the appropriate Response \`Allow\` header depending on the other methods defined in the Route Handler.
export async function OPTIONS(request) {}</code></pre>
<h3 id="parameters">Parameters</h3>
<h4 id="request-optional"><code>request</code> (optional)</h4>
<p>The <code>request</code> object is a <a href="#/docs/app/api-reference/functions/next-request">NextRequest</a> object, which is an extension of the Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> API. <code>NextRequest</code> gives you further control over the incoming request, including easily accessing <code>cookies</code> and an extended, parsed, URL object <code>nextUrl</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const url = request.nextUrl
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>export async function GET(request) {
  const url = request.nextUrl
}</code></pre>
<h4 id="context-optional"><code>context</code> (optional)</h4>
<ul>
<li><strong><code>params</code></strong>: a promise that resolves to an object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> for the current route.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/dashboard/[team]/route.ts"'><code>export async function GET(
  request: Request,
  { params }: { params: Promise&lt;{ team: string }&gt; }
) {
  const { team } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/dashboard/[team]/route.js"'><code>export async function GET(request, { params }) {
  const { team } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>Example</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/dashboard/[team]/route.js</code></td>
<td><code>/dashboard/1</code></td>
<td><code>Promise&lt;{ team: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/route.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/route.js</code></td>
<td><code>/blog/1/2</code></td>
<td><code>Promise&lt;{ slug: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<h3 id="route-context-helper">Route Context Helper</h3>
<p>You can type the Route Handler context using <code>RouteContext</code> to get strongly typed <code>params</code> from a route literal. <code>RouteContext</code> is a globally available helper.</p>
<pre data-lang='ts title="app/users/[id]/route.ts"'><code>import type { NextRequest } from 'next/server'

export async function GET(_req: NextRequest, ctx: RouteContext&lt;'/users/[id]'&gt;) {
  const { id } = await ctx.params
  return Response.json({ id })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Types are generated during <code>next dev</code>, <code>next build</code> or <code>next typegen</code>.</li>
<li>After type generation, the <code>RouteContext</code> helper is globally available. It doesn't need to be imported.</li>
<li>The route literal excludes <a href="#/docs/app/api-reference/file-conventions/route-groups">route group</a> folders. Type the context for <code>app/(api)/users/[id]/route.ts</code> as <code>RouteContext&lt;'/users/[id]'&gt;</code>.</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="cookies">Cookies</h3>
<p>You can read or set cookies with <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> from <code>next/headers</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  const cookieStore = await cookies()

  const a = cookieStore.get('a')
  const b = cookieStore.set('b', '1')
  const c = cookieStore.delete('c')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>import { cookies } from 'next/headers'

export async function GET(request) {
  const cookieStore = await cookies()

  const a = cookieStore.get('a')
  const b = cookieStore.set('b', '1')
  const c = cookieStore.delete('c')
}</code></pre>
<p>Alternatively, you can return a new <code>Response</code> using the <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Set-Cookie"><code>Set-Cookie</code></a> header.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { cookies } from 'next/headers'

export async function GET(request: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { 'Set-Cookie': \`token=\${token.value}\` },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { cookies } from 'next/headers'

export async function GET(request) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { 'Set-Cookie': \`token=\${token.value}\` },
  })
}</code></pre>
<p>You can also use the underlying Web APIs to read cookies from the request (<a href="#/docs/app/api-reference/functions/next-request"><code>NextRequest</code></a>):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.cookies.get('token')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {
  const token = request.cookies.get('token')
}</code></pre>
<h3 id="headers">Headers</h3>
<p>You can read headers with <a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a> from <code>next/headers</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="route.ts"'><code>import { headers } from 'next/headers'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const headersList = await headers()
  const referer = headersList.get('referer')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="route.js"'><code>import { headers } from 'next/headers'

export async function GET(request) {
  const headersList = await headers()
  const referer = headersList.get('referer')
}</code></pre>
<p>This <code>headers</code> instance is read-only. To set headers, you need to return a new <code>Response</code> with new <code>headers</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { headers } from 'next/headers'

export async function GET(request: Request) {
  const headersList = await headers()
  const referer = headersList.get('referer')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { referer: referer },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { headers } from 'next/headers'

export async function GET(request) {
  const headersList = await headers()
  const referer = headersList.get('referer')

  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { referer: referer },
  })
}</code></pre>
<p>You can also use the underlying Web APIs to read headers from the request (<a href="#/docs/app/api-reference/functions/next-request"><code>NextRequest</code></a>):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {
  const requestHeaders = new Headers(request.headers)
}</code></pre>
<h3 id="revalidating-cached-data">Revalidating Cached Data</h3>
<p>You can <a href="#/docs/app/guides/incremental-static-regeneration">revalidate cached data</a> using the <a href="#/docs/app/api-reference/file-conventions/route#segment-config-options"><code>revalidate</code> route segment config</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/posts/route.ts"'><code>export const revalidate = 60

export async function GET() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()

  return Response.json(posts)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/posts/route.js"'><code>export const revalidate = 60

export async function GET() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()

  return Response.json(posts)
}</code></pre>
<h4 id="with-cache-components">With Cache Components</h4>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled, cache data in a separate helper function with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> and set its revalidation interval with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>. Remove the unsupported <code>revalidate</code> export from the Route Handler.</p>
<p>See <a href="#/docs/app/guides/migrating-to-cache-components#route-handlers-get">migrating GET Route Handlers to Cache Components</a> for an example.</p>
<h3 id="redirects">Redirects</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { redirect } from 'next/navigation'

export async function GET(request: Request) {
  redirect('https://nextjs.org/')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { redirect } from 'next/navigation'

export async function GET(request) {
  redirect('https://nextjs.org/')
}</code></pre>
<h3 id="dynamic-route-segments">Dynamic Route Segments</h3>
<p>Route Handlers can use <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a> to create request handlers from dynamic data.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/[slug]/route.ts"'><code>export async function GET(
  request: Request,
  { params }: { params: Promise&lt;{ slug: string }&gt; }
) {
  const { slug } = await params // 'a', 'b', or 'c'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/[slug]/route.js"'><code>export async function GET(request, { params }) {
  const { slug } = await params // 'a', 'b', or 'c'
}</code></pre>
<table>
<thead>
<tr>
<th>Route</th>
<th>Example URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/items/[slug]/route.js</code></td>
<td><code>/items/a</code></td>
<td><code>Promise&lt;{ slug: 'a' }&gt;</code></td>
</tr>
<tr>
<td><code>app/items/[slug]/route.js</code></td>
<td><code>/items/b</code></td>
<td><code>Promise&lt;{ slug: 'b' }&gt;</code></td>
</tr>
<tr>
<td><code>app/items/[slug]/route.js</code></td>
<td><code>/items/c</code></td>
<td><code>Promise&lt;{ slug: 'c' }&gt;</code></td>
</tr>
</tbody></table>
<h4 id="static-generation-with-generatestaticparams">Static Generation with <code>generateStaticParams</code></h4>
<p>You can use <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> with dynamic Route Handlers to statically generate responses at build time for specified params, while handling other params dynamically at request time.</p>
<p>When using <a href="#/docs/app/getting-started/caching">Cache Components</a>, you can combine <code>generateStaticParams</code> with <code>use cache</code> to enable data caching for both prerendered and runtime params.</p>
<p>See the <a href="#/docs/app/api-reference/functions/generate-static-params#with-route-handlers">generateStaticParams with Route Handlers</a> documentation for examples and details.</p>
<h3 id="url-query-parameters">URL Query Parameters</h3>
<p>The request object passed to the Route Handler is a <code>NextRequest</code> instance, which includes <a href="#/docs/app/api-reference/functions/next-request#nexturl">some additional convenience methods</a>, such as those for more easily handling query parameters.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/search/route.ts"'><code>import { type NextRequest } from 'next/server'

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('query')
  // query is "hello" for /api/search?query=hello
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/search/route.js"'><code>export function GET(request) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('query')
  // query is "hello" for /api/search?query=hello
}</code></pre>
<h3 id="streaming">Streaming</h3>
<p>Streaming is commonly used with large language models (LLMs) for AI-generated content. The following example uses the AI SDK to accept UI messages and stream a chat response. It requires the <code>ai</code> and <code>@ai-sdk/openai</code> packages and an <code>OPENAI_API_KEY</code> environment variable.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/chat/route.ts"'><code>import { openai } from '@ai-sdk/openai'
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()
  const result = streamText({
    model: openai('gpt-6-astra'),
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/chat/route.js"'><code>import { openai } from '@ai-sdk/openai'
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
} from 'ai'

export async function POST(req) {
  const { messages } = await req.json()
  const result = streamText({
    model: openai('gpt-6-astra'),
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A streamed response ends when the request reaches its <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration"><code>maxDuration</code></a>, and a client that disconnects loses the rest of the response. For AI agents that run longer, or whose output must survive a crash or a page reload, run the agent as a <a href="#/docs/app/guides/background-jobs">background job</a>. See <a href="https://workflow-sdk.dev/docs/ai">AI agents</a> in the Workflow SDK docs.</p>
</blockquote>
<p>See the <a href="https://ai-sdk.dev/docs/getting-started/nextjs-app-router">AI SDK Next.js App Router guide</a> for setup and a complete chat UI.</p>
<p>For a plain-text response streamed from a model through Vercel AI Gateway, see <a href="#/docs/app/guides/ai-models">How to call AI models</a>.</p>
<p>You can also stream responses directly using the <a href="https://developer.mozilla.org/docs/Web/API/Streams_API">Web Streams API</a>. Pass a <code>ReadableStream</code> to the <code>Response</code> constructor:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>// https://developer.mozilla.org/docs/Web/API/ReadableStream#convert_an_iterator_or_async_iterator_to_a_stream
function iteratorToStream(iterator: any) {
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next()

      if (done) {
        controller.close()
      } else {
        controller.enqueue(value)
      }
    },
  })
}

function sleep(time: number) {
  return new Promise((resolve) =&gt; {
    setTimeout(resolve, time)
  })
}

const encoder = new TextEncoder()

async function* makeIterator() {
  yield encoder.encode('&lt;p&gt;One&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Two&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Three&lt;/p&gt;')
}

export async function GET() {
  const iterator = makeIterator()
  const stream = iteratorToStream(iterator)

  return new Response(stream)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>// https://developer.mozilla.org/docs/Web/API/ReadableStream#convert_async_iterator_to_stream
function iteratorToStream(iterator) {
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next()

      if (done) {
        controller.close()
      } else {
        controller.enqueue(value)
      }
    },
  })
}

function sleep(time) {
  return new Promise((resolve) =&gt; {
    setTimeout(resolve, time)
  })
}

const encoder = new TextEncoder()

async function* makeIterator() {
  yield encoder.encode('&lt;p&gt;One&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Two&lt;/p&gt;')
  await sleep(200)
  yield encoder.encode('&lt;p&gt;Three&lt;/p&gt;')
}

export async function GET() {
  const iterator = makeIterator()
  const stream = iteratorToStream(iterator)

  return new Response(stream)
}</code></pre>
<h3 id="request-body">Request Body</h3>
<p>You can read the <code>Request</code> body using the standard Web API methods:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export async function POST(request: Request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export async function POST(request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<h3 id="request-body-formdata">Request Body FormData</h3>
<p>You can read the <code>FormData</code> using the <code>request.formData()</code> function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export async function POST(request: Request) {
  const formData = await request.formData()
  const name = formData.get('name')
  const email = formData.get('email')
  return Response.json({ name, email })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export async function POST(request) {
  const formData = await request.formData()
  const name = formData.get('name')
  const email = formData.get('email')
  return Response.json({ name, email })
}</code></pre>
<p>Since <code>formData</code> data are all strings, you may want to use <a href="https://www.npmjs.com/zod-form-data"><code>zod-form-data</code></a> to validate the request and retrieve data in the format you prefer (e.g. <code>number</code>).</p>
<h3 id="cors">CORS</h3>
<p>You can set CORS headers for a specific Route Handler using the standard Web API methods:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function GET(request: Request) {
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>To add CORS headers to multiple Route Handlers, you can use <a href="#/docs/app/api-reference/file-conventions/proxy#cors">Proxy</a> or the <a href="#/docs/app/api-reference/config/next-config-js/headers#cors"><code>next.config.js</code> file</a>.</li>
</ul>
</blockquote>
<h3 id="webhooks">Webhooks</h3>
<p>You can use a Route Handler to receive webhooks from third-party services:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function POST(request: Request) {
  try {
    const text = await request.text()
    // Process the webhook payload
  } catch (error) {
    return new Response(\`Webhook error: \${error.message}\`, {
      status: 400,
    })
  }

  return new Response('Success!', {
    status: 200,
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function POST(request) {
  try {
    const text = await request.text()
    // Process the webhook payload
  } catch (error) {
    return new Response(\`Webhook error: \${error.message}\`, {
      status: 400,
    })
  }

  return new Response('Success!', {
    status: 200,
  })
}</code></pre>
<p>Notably, unlike API Routes with the Pages Router, you do not need to use <code>bodyParser</code> to use any additional configuration.</p>
<h3 id="non-ui-responses">Non-UI Responses</h3>
<p>You can use Route Handlers to return non-UI content. Note that <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#generating-a-sitemap-using-code-js-ts"><code>sitemap.xml</code></a>, <a href="#/docs/app/api-reference/file-conventions/metadata/robots#generate-a-robots-file"><code>robots.txt</code></a>, <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx"><code>app icons</code></a>, and <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">open graph images</a> all have built-in support.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/rss.xml/route.ts"'><code>export async function GET() {
  return new Response(
    \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;

&lt;channel&gt;
  &lt;title&gt;Next.js Documentation&lt;/title&gt;
  &lt;link&gt;https://nextjs.org/docs&lt;/link&gt;
  &lt;description&gt;The React Framework for the Web&lt;/description&gt;
&lt;/channel&gt;

&lt;/rss&gt;\`,
    {
      headers: {
        'Content-Type': 'text/xml',
      },
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/rss.xml/route.js"'><code>export async function GET() {
  return new Response(
    \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;

&lt;channel&gt;
  &lt;title&gt;Next.js Documentation&lt;/title&gt;
  &lt;link&gt;https://nextjs.org/docs&lt;/link&gt;
  &lt;description&gt;The React Framework for the Web&lt;/description&gt;
&lt;/channel&gt;

&lt;/rss&gt;\`,
    {
      headers: {
        'Content-Type': 'text/xml',
      },
    }
  )
}</code></pre>
<h3 id="segment-config-options">Segment Config Options</h3>
<p>Route Handlers use the same <a href="#/docs/app/api-reference/file-conventions/route-segment-config">route segment configuration</a> as pages and layouts.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export const dynamic = 'auto'
export const dynamicParams = true
export const revalidate = false
export const fetchCache = 'auto'
export const runtime = 'nodejs'
export const preferredRegion = 'auto' // deprecated</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export const dynamic = 'auto'
export const dynamicParams = true
export const revalidate = false
export const fetchCache = 'auto'
export const runtime = 'nodejs'
export const preferredRegion = 'auto' // deprecated</code></pre>
<p>See the <a href="#/docs/app/api-reference/file-conventions/route-segment-config">API reference</a> for more details.</p>
<p>Cache Components does not support the <code>dynamic</code>, <code>dynamicParams</code>, <code>revalidate</code>, <code>fetchCache</code>, or <code>runtime</code> exports shown above. See <a href="#/docs/app/api-reference/file-conventions/route#with-cache-components">revalidating with Cache Components</a> for caching and <a href="#/docs/app/guides/migrating-to-cache-components#runtime--edge">migrating the <code>runtime</code> config</a> for runtime requirements.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0-RC</code></td>
<td><code>context.params</code> is now a promise. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available</td>
</tr>
<tr>
<td><code>v15.0.0-RC</code></td>
<td>The default caching for <code>GET</code> handlers was changed from static to dynamic</td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td>Route Handlers are introduced.</td>
</tr>
</tbody></table>
`
})
