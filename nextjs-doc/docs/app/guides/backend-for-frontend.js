registerDocument("/docs/app/guides/backend-for-frontend", {
  ko: `<p>Next.js는 "Frontend"패드를 지원합니다. 이 웹 사이트는 HTTP 요청을 처리하고 HTML을 반환하는 public endpoints를 만들 수 있습니다. 데이터 소스에 액세스하고 원격 데이터를 업데이트하고 같은 부작용을 수행 할 수 있습니다.</p>
<p><code>create-next-app</code>을 <code>--api</code> 플래그로 사용하여 새로운 프로젝트를 시작하면 새로운 프로젝트의 <code>app/</code> 폴더에서 <code>route.ts</code>을 자동으로 포함하고 API 엔드포인트를 만드는 방법을 설명합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --api</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --api</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --api</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --api</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js 백엔드 기능은 전체 백엔드 교체가 아닙니다. API 레이어로 제공되며,</p>
<ul>
<li>공개적으로 도달</li>
<li>HTTP 요청을 처리하는 데</li>
<li>모든 내용 유형 반환</li>
</ul>
</blockquote>
<p>이 패턴을 구현하려면:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route">라우트 핸들러</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy</code></a></li>
<li>페이지 라우터, API 루트에서 <a href="#/docs/pages/building-your-application/routing/api-routes">↗ API 라우트</a></li>
</ul>
<h2 id="public-endpoints">Public Endpoints</h2>
<p>Route Handlers는 공개 HTTP 엔드포인트입니다. 모든 클라이언트는 액세스할 수 있습니다.</p>
<p><code>route.ts</code> 또는 <code>route.js</code> 파일 컨벤션을 사용하여 경로 핸들러 만들기:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/route.ts"'><code>export function GET(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/route.js"'><code>export function GET(request) {}</code></pre>
<p><code>GET</code> 요청이 <code>/api</code>로 전송됩니다.</p>
<p>예외를 던질 수 있는 작업에 대한 <code>try/catch</code> 블록을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/route.ts"'><code>import { submit } from '@/lib/submit'

export async function POST(request: Request) {
  try {
    await submit(request)
    return new Response(null, { status: 204 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected error'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/route.js"'><code>import { submit } from '@/lib/submit'

export async function POST(request) {
  try {
    await submit(request)
    return new Response(null, { status: 204 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected error'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p>클라이언트로 보낸 오류 메시지에 민감한 정보를 폭발하지 마십시오.</p>
<p>접근 제한, <a href="#/docs/app/guides/authentication">인증</a> 및 권한 구현. 인증 참조.</p>
<h2 id="content-types">내용 유형</h2>
<p>Route Handlers는 JSON, XML, 이미지, 파일 및 일반 텍스트를 포함한 비 UI 응답을 제공합니다.</p>
<p>Next.js는 일반적인 엔드포인트에 대한 파일 협약을 사용합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap"><code>sitemap.xml</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image"><code>opengraph-image.jpg</code>, <code>twitter-image</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon, 앱 아이콘 및 사과 아이콘</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/manifest"><code>manifest.json</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots"><code>robots.txt</code></a></li>
</ul>
<p>또한 사용자 정의 한 것을 정의 할 수 있습니다.:</p>
<ul>
<li><code>llms.txt</code></li>
<li><code>rss.xml</code></li>
<li><code>.well-known</code></li>
</ul>
<p>예를 들어, <code>app/rss.xml/route.ts</code>는 <code>rss.xml</code>의 Route Handler를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/rss.xml/route.ts"'><code>export async function GET(request: Request) {
  const rssResponse = await fetch(/* rss endpoint */)
  const rssData = await rssResponse.json()

  const rssFeed = \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;
&lt;channel&gt;
 &lt;title&gt;\${rssData.title}&lt;/title&gt;
 &lt;description&gt;\${rssData.description}&lt;/description&gt;
 &lt;link&gt;\${rssData.link}&lt;/link&gt;
 &lt;copyright&gt;\${rssData.copyright}&lt;/copyright&gt;
 \${rssData.items.map((item) =&gt; {
   return \`&lt;item&gt;
    &lt;title&gt;\${item.title}&lt;/title&gt;
    &lt;description&gt;\${item.description}&lt;/description&gt;
    &lt;link&gt;\${item.link}&lt;/link&gt;
    &lt;pubDate&gt;\${item.publishDate}&lt;/pubDate&gt;
    &lt;guid isPermaLink="false"&gt;\${item.guid}&lt;/guid&gt;
 &lt;/item&gt;\`
 })}
&lt;/channel&gt;
&lt;/rss&gt;\`

  const headers = new Headers({ 'content-type': 'application/xml' })

  return new Response(rssFeed, { headers })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/rss.xml/route.js"'><code>export async function GET(request) {
  const rssResponse = await fetch(/* rss endpoint */)
  const rssData = await rssResponse.json()

  const rssFeed = \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;
&lt;channel&gt;
 &lt;title&gt;\${rssData.title}&lt;/title&gt;
 &lt;description&gt;\${rssData.description}&lt;/description&gt;
 &lt;link&gt;\${rssData.link}&lt;/link&gt;
 &lt;copyright&gt;\${rssData.copyright}&lt;/copyright&gt;
 \${rssData.items.map((item) =&gt; {
   return \`&lt;item&gt;
    &lt;title&gt;\${item.title}&lt;/title&gt;
    &lt;description&gt;\${item.description}&lt;/description&gt;
    &lt;link&gt;\${item.link}&lt;/link&gt;
    &lt;pubDate&gt;\${item.publishDate}&lt;/pubDate&gt;
    &lt;guid isPermaLink="false"&gt;\${item.guid}&lt;/guid&gt;
 &lt;/item&gt;\`
 })}
&lt;/channel&gt;
&lt;/rss&gt;\`

  const headers = new Headers({ 'content-type': 'application/xml' })

  return new Response(rssFeed, { headers })
}</code></pre>
<p>표시를 생성하기 위해 사용되는 입력을 Sanitize.</p>
<h3 id="content-negotiation">Content 협상</h3>
<p>요청의 <code>Accept</code> 헤더를 기반으로 동일한 URL에서 다른 콘텐츠 유형을 제공하는 헤더 매칭과 다시 쓰기를 사용할 수 있습니다. 이것은 콘텐츠 협상으로 알려져 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/rewrites">↗ rewrites</a> <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Content_negotiation">↗ content negotiation</a></p>
<p>예를 들어, 문서 사이트는 HTML 페이지를 브라우저와 같은 <code>/docs/…</code> URL에서 AI 에이전트로 작성할 수 있습니다.</p>
<p>1. <code>Accept</code> 헤더를 일치시키는 재쓰기:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async rewrites() {
    return [
      {
        source: '/docs/:slug*',
        destination: '/docs/md/:slug*',
        has: [
          {
            type: 'header',
            key: 'accept',
            value: '(.*)text/markdown(.*)',
          },
        ],
      },
    ]
  },
}</code></pre>
<p><code>/docs/getting-started</code>에 요청하면 <code>Accept: text/markdown</code>, <code>/docs/md/getting-started</code>로 덮는 경로를 포함합니다. 경로에 경로 핸들러가 Markdown 응답을 반환합니다. <code>text/markdown</code>를 <code>Accept</code> 헤더에 보내지 않는 클라이언트는 정상적인 HTML 페이지를 수신하는 것을 계속합니다.</p>
<p>2. Markdown 응답을 위한 경로 Handler를 창조하십시오:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/docs/md/[...slug]/route.ts"'><code>import { getDocsMd, generateDocsStaticParams } from '@/lib/docs'

export async function generateStaticParams() {
  return generateDocsStaticParams()
}

export async function GET(_: Request, ctx: RouteContext&lt;'/docs/md/[...slug]'&gt;) {
  const { slug } = await ctx.params
  const mdDoc = await getDocsMd({ slug })

  if (mdDoc == null) {
    return new Response(null, { status: 404 })
  }

  return new Response(mdDoc, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/docs/md/[...slug]/route.js"'><code>import { getDocsMd, generateDocsStaticParams } from '@/lib/docs'

export async function generateStaticParams() {
  return generateDocsStaticParams()
}

export async function GET(_, { params }) {
  const { slug } = await params
  const mdDoc = await getDocsMd({ slug })

  if (mdDoc == null) {
    return new Response(null, { status: 404 })
  }

  return new Response(mdDoc, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
    },
  })
}</code></pre>
<p><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Vary">Vary: Accept</a> 응답 헤더는 <code>Accept</code> 요청 헤더에 따라 응답 체가 캐시를 알려줍니다. 그것을 사용하지 않고 공유 캐시는 브라우저 (또는 vice versa)에 캐시 된 Markdown 응답을 제공 할 수 있습니다. 대부분의 호스팅 제공 업체는 이미 캐시 키에 <code>Accept</code> 헤더를 포함하지만 <code>Vary</code>을 명시적으로 설정하면 모든 CDN과 프록시 캐시를 통해 올바른 동작을 보장합니다.</p>
<p><code>generateStaticParams</code>은 Markdown 변형을 빌드 시간에 미리 렌더링 할 수 있도록 모든 요청에 기원 서버를 타격하지 않고 가장자리에서 제공 할 수 있습니다.</p>
<p>3. <code>curl</code>로 그것을 시험하십시오:</p>
<pre data-lang="bash"><code># Returns Markdown
curl -H "Accept: text/markdown" https://example.com/docs/getting-started

# Returns the normal HTML page
curl https://example.com/docs/getting-started</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>/docs/md/...</code> 경로는 여전히 다시 쓰기없이 직접 액세스 할 수 있습니다. 리쓰기를 통해만 봉사 할 수 있도록 제한하려면 <a href="#/docs/app/api-reference/file-conventions/proxy">proxy</a>를 사용하여 예상 <code>Accept</code> 헤더를 포함하지 않는 직접 요청을 차단하십시오.</li>
<li>더 고급 협상 논리를 위해, 당신은 더 융통성을 위해 재쓰기 대신 <a href="#/docs/app/api-reference/file-conventions/proxy">proxy</a>를 사용할 수 있습니다.</li>
</ul>
</blockquote>
<h3 id="consuming-request-payloads">Consuming 요청 페이로드</h3>
<p><code>.json()</code>, <code>.formData()</code> 또는 <code>.text()</code>과 같은 요청 인스턴스 메소드를 사용하여 요청 본문에 액세스할 수 있습니다. <a href="https://developer.mozilla.org/en-US/docs/Web/API/Request#instance_methods">↗ instance methods</a></p>
<p><code>GET</code> 및 <code>HEAD</code> 요청은 몸을 수행하지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/echo-body/route.ts"'><code>export async function POST(request: Request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/echo-body/route.js"'><code>export async function POST(request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>다른 시스템에 전달하기 전에 데이터 검증</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/send-email/route.ts"'><code>import { sendMail, validateInputs } from '@/lib/email-transporter'

export async function POST(request: Request) {
  const formData = await request.formData()
  const email = formData.get('email')
  const contents = formData.get('contents')

  try {
    await validateInputs({ email, contents })
    const info = await sendMail({ email, contents })

    return Response.json({ messageId: info.messageId })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/send-email/route.js"'><code>import { sendMail, validateInputs } from '@/lib/email-transporter'

export async function POST(request) {
  const formData = await request.formData()
  const email = formData.get('email')
  const contents = formData.get('contents')

  try {
    await validateInputs({ email, contents })
    const info = await sendMail({ email, contents })

    return Response.json({ messageId: info.messageId })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p>당신은 한 번만 요청 몸을 읽을 수 있습니다. 당신이 그것을 다시 읽을 필요가 있는 경우에만 요청을 복제하십시오:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/clone/route.ts"'><code>export async function POST(request: Request) {
  try {
    const clonedRequest = request.clone()

    await request.text()
    await clonedRequest.text()
    await request.text() // Throws error

    return new Response(null, { status: 204 })
  } catch {
    return new Response(null, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/clone/route.js"'><code>export async function POST(request) {
  try {
    const clonedRequest = request.clone()

    await request.text()
    await clonedRequest.text()
    await request.text() // Throws error

    return new Response(null, { status: 204 })
  } catch {
    return new Response(null, { status: 500 })
  }
}</code></pre>
<h2 id="handling-files">핸들링 파일</h2>
<p>Next.js는 업로드된 파일을 저장할 수 없습니다. 서버가 없고 멀티 인스턴스 호스트는 각 인스턴스를 자체 임시 파일 시스템을 가지고 있으며, <a href="#/docs/app/guides/backend-for-frontend#deployment-environment">Deployment 환경</a>을 보고, <code>next start</code>는 <code>public</code>에서 시작했을 때만 파일들을 제공합니다.</p>
<p>파일 업로드를 처리하고 동적 생성 된 파일을 제공하려면 전용 저장 서비스를 사용하십시오.</p>
<p>파일 업로드 및 서빙은 일반적으로 사용자가 리소스에 액세스 할 수 있도록 검사해야하며, <a href="#/docs/app/guides/authentication">인증</a> 및 보호 된 리소스에 액세스 할 수 있습니다. 아래 예제는 현재 세션을 반환하는 <code>auth()</code>  헬퍼를 사용하고 <code>storage</code> 공급자 SDK에 대해 서있는 <code>storage</code>  헬퍼를 사용합니다. <a href="#/docs/app/guides/backend-for-frontend#access-to-protected-resources">↗ 보호된 자료에 접근</a></p>
<h3 id="upload-directly-to-storage">저장에 직접 업로드</h3>
<p>저장 공급자에 바로 브라우저에서 업로드하는 것은 다음을 통해 전달하지 않기 때문에 권장되는 접근법입니다.js:</p>
<ol>
<li>클라이언트는 서버 동작을 통해 예를 들어 업로드 URL에 대한 앱을 요청합니다.</li>
<li>서버에서 사용자를 확인하고 스토리지 공급자의 SDK를 사용하여 사전 승인 된 업로드 URL을 생성하십시오. 많은 객체 저장 서비스는이 할당되거나 서명 된 URL을 호출합니다.</li>
<li>클라이언트는 <code>fetch</code>과 같은 URL에 파일을 직접 보냅니다.</li>
<li>선택적으로, 클라이언트는 당신의 app에게 올려주기한, 그래서 당신은 그것을 기록할 수 있습니다 말합니다.</li>
</ol>
<p>브라우저가 다른 기원에 파일을 전송하기 때문에 저장 서비스는 <a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">CORS</a>와 앱의 기원에서 업로드 할 수 있어야하거나 브라우저는 차단합니다. 저장 공급자의 문서 확인을 위한 업로드 URL을 생성하고 CORS를 구성하는 방법.</p>
<h3 id="receive-uploads-in-a-route-handler">Route Handler에서 업로드 받기</h3>
<p>파일이 서버로 이동할 때, 스트림 <a href="https://developer.mozilla.org/docs/Web/API/Request/body">request.body</a>는 요청.formData()로 전체 바디를 기억하는 대신 도착한대로 도착합니다. 클라이언트에서 <code>FormData</code>가 아닌 요청 신체로 파일을 보냅니다.</p>
<pre data-lang='ts title="app/api/upload/route.ts"'><code>import { auth } from '@/lib/auth'
import { storage } from '@/lib/storage'

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const id = crypto.randomUUID()
  await storage.upload(id, request.body)

  return Response.json({ id })
}</code></pre>
<p>파일 이름은 클라이언트를 신뢰하는 대신 서버에 생성됩니다. 파일을 소유 한 기록은, 그것을 봉사하기 전에 검사 될 수 있고, 크기 제한 위의 몸을 거부, <a href="#/docs/app/guides/backend-for-frontend#verify-payloads">Verify 페이로드</a>를 참조하십시오.</p>
<p><a href="#/docs/app/guides/backend-for-frontend#proxy">프록시</a> 버퍼 요청 몸과 한계 위의 truncates. 이 루트를 실행하면 해당 섹션에 메모를 참조하십시오.</p>
<h3 id="server-actions-for-small-files">작은 파일에 대한 Server Actions</h3>
<p><a href="https://developer.mozilla.org/docs/Web/API/FormData">FormData</a> 내부 서버 작업에 파일이 제출되며 <a href="https://developer.mozilla.org/docs/Web/API/File">File</a>로 도착합니다. Server Action에 <a href="#/docs/app/guides/forms">양식</a>을 제출하는 방법을 참조하십시오. 전체 파일은 메모리에서 개최되며 요청 체는 기본적으로 1MB로 제한되며 <a href="#/docs/app/api-reference/config/next-config-js/serverActions#bodysizelimit">serverActions.bodySizeLimit</a>를 참조하십시오. 더 큰 파일에 대한 저장 또는 Route Handler를 사용하여 직접 업로드하십시오.</p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { storage } from '@/lib/storage'

export async function uploadAvatar(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const file = formData.get('avatar')
  if (!(file instanceof File)) return

  await storage.upload(crypto.randomUUID(), file)
}</code></pre>
<h3 id="serve-files">파일 검색</h3>
<p><code>public</code> 폴더의 파일은 당신을 위해 제공됩니다. 액세스 체크가 필요하거나 빌드 후 생성 된 파일에 대한 Route Handler를 사용하십시오. 소유권 검사는 하드 투 - 구세 이름이 아닌 파일이 보호하는 것입니다. <code>getAuthorizedUpload</code>는 현재 사용자가 그것을 소유 한 경우에만 업로드를 반환하므로 <code>404</code>는 파일이 존재하는지 밝혀지지 않습니다. 파일은 스토리지에서 응답으로 스트리밍됩니다.</p>
<pre data-lang='ts title="app/api/files/[id]/route.ts"'><code>import { getAuthorizedUpload } from '@/lib/uploads'
import { storage } from '@/lib/storage'

export async function GET(_: Request, ctx: RouteContext&lt;'/api/files/[id]'&gt;) {
  const { id } = await ctx.params
  const upload = await getAuthorizedUpload(id)
  if (!upload) {
    return new Response('Not found', { status: 404 })
  }

  const file = await storage.download(upload.id)
  return new Response(file, {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': 'attachment',
    },
  })
}</code></pre>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Content-Disposition">Content-Disposition</a> 헤더는 <code>attachment</code>로 설정된 브라우저가 표시 대신 파일을 다운로드하는 것을 말합니다. 업로드된 HTML 또는 SVG 파일은 앱에서 스크립트를 실행할 수 없습니다.</p>
<h2 id="manipulating-data">Manipulating data</h2>
<p>Route Handlers는 한 개 이상의 소스에서 변환, 필터 및 집계 데이터를 할 수 있습니다. 이것은 프론트엔드에서 논리를 유지하고 내부 시스템을 폭발 방지합니다.</p>
<p>서버에 무거운 계산을 오프로드하고 클라이언트 배터리 및 데이터 사용을 줄일 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts file="/app/api/weather/route.ts"'><code>import { parseWeatherData } from '@/lib/weather'

export async function POST(request: Request) {
  const body = await request.json()
  const searchParams = new URLSearchParams({ lat: body.lat, lng: body.lng })

  try {
    const weatherResponse = await fetch(\`\${weatherEndpoint}?\${searchParams}\`)

    if (!weatherResponse.ok) {
      /* handle error */
    }

    const weatherData = await weatherResponse.text()
    const payload = parseWeatherData.asJSON(weatherData)

    return new Response(payload, { status: 200 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js file="/app/api/weather/route.js"'><code>import { parseWeatherData } from '@/lib/weather'

export async function POST(request) {
  const body = await request.json()
  const searchParams = new URLSearchParams({ lat: body.lat, lng: body.lng })

  try {
    const weatherResponse = await fetch(\`\${weatherEndpoint}?\${searchParams}\`)

    if (!weatherResponse.ok) {
      /* handle error */
    }

    const weatherData = await weatherResponse.text()
    const payload = parseWeatherData.asJSON(weatherData)

    return new Response(payload, { status: 200 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 예제는 <code>POST</code>을 사용하여 URL의 지오 위치 데이터를 입력합니다. <code>GET</code> 요청은 민감한 정보를 노출 할 수 있거나 로그가 될 수 있습니다.</p>
</blockquote>
<h2 id="proxying-to-a-backend">백엔드에 프록시</h2>
<p>다른 백엔드에 대한 요청을 전달하려면 <code>next.config.js</code> 또는 <code>proxy</code> 리깅에서 <a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a>을 사용하십시오. 요청을 유효하게 할 때, 백엔드로 인증하거나 응답을 변환하거나 Route Handler를 사용합니다. <a href="#/docs/app/guides/backend-for-frontend#proxy">↗ proxy rewrite</a></p>
<p>헤더와 자격 증명만 보내세요. 모든 들어오는 헤더를 복사하면 사용자의 <code>Cookie</code> 및 <code>Authorization</code> 값을 전달합니다. 자격 증명을 첨부하면 요청이 다른 서버에 도달 할 수 없습니다.</p>
<p>이 루트 핸들러는 백엔드 엔드포인트의 고정 세트를 노출하고 수신된 JSON 요청을 검증하고 서버 측 토큰으로 백엔드를 호출하고, 응답을 반환하기 전에 변환합니다. 상류 경로가 요청 URL보다 <code>ENDPOINTS</code>지도에서 제공되므로, 콜러는 요청을 할 수 없습니다, 또는 다른 목적지에서 토큰.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/[...slug]/route.ts"'><code>import { isValidRequest } from '@/lib/utils'

const BACKEND_ORIGIN = 'https://api.example.com'

const ENDPOINTS = new Map([
  ['checkout', '/v1/checkout'],
  ['orders/preview', '/v1/orders/preview'],
])

export async function POST(request: Request, { params }) {
  const { slug } = await params
  const path = ENDPOINTS.get(slug.join('/'))

  if (!path) {
    return new Response(null, { status: 404, statusText: 'Not Found' })
  }

  const isValid = await isValidRequest(request.clone())

  if (!isValid) {
    return new Response(null, { status: 400, statusText: 'Bad Request' })
  }

  try {
    const upstream = await fetch(new URL(path, BACKEND_ORIGIN), {
      method: 'POST',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
        Authorization: \`Bearer \${process.env.API_TOKEN}\`,
      },
      body: await request.text(),
    })

    if (!upstream.ok) {
      return Response.json(
        { error: 'Upstream request failed' },
        { status: 502 }
      )
    }

    const data = await upstream.json()

    return Response.json({ ...data, source: 'proxied-through-nextjs' })
  } catch {
    return Response.json({ error: 'Bad Gateway' }, { status: 502 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/[...slug]/route.js"'><code>import { isValidRequest } from '@/lib/utils'

const BACKEND_ORIGIN = 'https://api.example.com'

const ENDPOINTS = new Map([
  ['checkout', '/v1/checkout'],
  ['orders/preview', '/v1/orders/preview'],
])

export async function POST(request, { params }) {
  const { slug } = await params
  const path = ENDPOINTS.get(slug.join('/'))

  if (!path) {
    return new Response(null, { status: 404, statusText: 'Not Found' })
  }

  const isValid = await isValidRequest(request.clone())

  if (!isValid) {
    return new Response(null, { status: 400, statusText: 'Bad Request' })
  }

  try {
    const upstream = await fetch(new URL(path, BACKEND_ORIGIN), {
      method: 'POST',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
        Authorization: \`Bearer \${process.env.API_TOKEN}\`,
      },
      body: await request.text(),
    })

    if (!upstream.ok) {
      return Response.json(
        { error: 'Upstream request failed' },
        { status: 502 }
      )
    }

    const data = await upstream.json()

    return Response.json({ ...data, source: 'proxied-through-nextjs' })
  } catch {
    return Response.json({ error: 'Bad Gateway' }, { status: 502 })
  }
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 예제는 전체 요청과 상류 응답을 메모리로 읽습니다. 큰 유료로드 또는 스트리밍 응답을 위해 대신 다시 쓰기를 사용합니다.</p>
</blockquote>
<h2 id="nextrequest-and-nextresponse">NextRequest와 NextResponse</h2>
<p>Next.js는 일반적인 작업을 단순화하는 방법을 가진 <a href="https://developer.mozilla.org/en-US/docs/Web/API/Request">Request</a> 및 <a href="https://developer.mozilla.org/en-US/docs/Web/API/Response">Response</a> 웹 API를 확장합니다. 이 확장은 Route Handlers 및 프록시 모두에서 사용할 수 있습니다.</p>
<p>두 가지는 읽기 및 조작 쿠키에 대한 방법을 제공합니다.</p>
<p><code>NextRequest</code>은 들어오는 요청에서 파싱된 값을 노출하는 <a href="#/docs/app/api-reference/functions/next-request#nexturl">nextUrl</a> 속성을 포함합니다. 예를 들어, 요청 경로명과 검색 매개 변수에 쉽게 접근할 수 있습니다.</p>
<p><code>NextResponse</code>는 <code>next()</code>, <code>json()</code>, <code>redirect()</code>, <code>rewrite()</code>와 같은 돕기를 제공합니다.</p>
<p><code>Request</code>를 기대하는 함수에 <code>NextRequest</code>을 전달할 수 있습니다. 마찬가지로 <code>Response</code>가 예상되는 <code>NextResponse</code>를 반환할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/echo-pathname/route.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const nextUrl = request.nextUrl

  if (nextUrl.searchParams.get('redirect')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (nextUrl.searchParams.get('rewrite')) {
    return NextResponse.rewrite(new URL('/', request.url))
  }

  return NextResponse.json({ pathname: nextUrl.pathname })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/echo-pathname/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  const nextUrl = request.nextUrl

  if (nextUrl.searchParams.get('redirect')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (nextUrl.searchParams.get('rewrite')) {
    return NextResponse.rewrite(new URL('/', request.url))
  }

  return NextResponse.json({ pathname: nextUrl.pathname })
}</code></pre>
<p><a href="#/docs/app/api-reference/functions/next-request">NextRequest</a> 및 <a href="#/docs/app/api-reference/functions/next-response">NextResponse</a>에 대해 자세히 알아보세요.</p>
<h2 id="webhooks-and-callback-urls">Webhooks와 콜백 URL</h2>
<p>Route Handlers를 사용하여 제3자 애플리케이션에서 이벤트 알림을 수신합니다.</p>
<p>예를 들어, CMS의 콘텐츠 변경이 있을 때 경로가 다시 유효하지 않습니다. CMS를 구성하여 변경 사항에 특정 엔드포인트를 호출합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/webhook/route.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token')

  if (token !== process.env.REVALIDATE_SECRET_TOKEN) {
    return NextResponse.json({ success: false }, { status: 401 })
  }

  const tag = request.nextUrl.searchParams.get('tag')

  if (!tag) {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  revalidateTag(tag, 'max')

  return NextResponse.json({ success: true })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/webhook/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  const token = request.nextUrl.searchParams.get('token')

  if (token !== process.env.REVALIDATE_SECRET_TOKEN) {
    return NextResponse.json({ success: false }, { status: 401 })
  }

  const tag = request.nextUrl.searchParams.get('tag')

  if (!tag) {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  revalidateTag(tag, 'max')

  return NextResponse.json({ success: true })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Webhook 공급자는 일반적으로 빠른 응답을 기대하고 배달을 다시 한 번 아웃 할 때. 이벤트를 위해 느리거나 다단계 작업을 실행하려면, 배경 작업을 시작하고 즉시 응답하십시오. 작업은 실패한 단계, 그래서 실패 partway를 통해 이벤트를 잃지 않습니다. <a href="#/docs/app/guides/background-jobs">↗ background job</a></p>
</blockquote>
<p>콜백 URL은 다른 사용 사례입니다. 사용자가 제3자 흐름을 완료하면 제3자 URL을 호출합니다. 응답을 확인하고 사용자가 리디렉션하는 방법을 확인하는 Route Handler를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/auth/callback/route.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('session_token')
  const redirectUrl = request.nextUrl.searchParams.get('redirect_url')

  const destination = new URL(redirectUrl ?? '/', request.url)
  // Prevent open redirects: only allow same-origin destinations
  if (destination.origin !== request.nextUrl.origin) {
    return new Response('Invalid redirect', { status: 400 })
  }

  const response = NextResponse.redirect(destination)

  response.cookies.set({
    value: token,
    name: '_token',
    path: '/',
    secure: true,
    httpOnly: true,
    expires: undefined, // session cookie
  })

  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/auth/callback/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  const token = request.nextUrl.searchParams.get('session_token')
  const redirectUrl = request.nextUrl.searchParams.get('redirect_url')

  const destination = new URL(redirectUrl ?? '/', request.url)
  // Prevent open redirects: only allow same-origin destinations
  if (destination.origin !== request.nextUrl.origin) {
    return new Response('Invalid redirect', { status: 400 })
  }

  const response = NextResponse.redirect(destination)

  response.cookies.set({
    value: token,
    name: '_token',
    path: '/',
    secure: true,
    httpOnly: true,
    expires: undefined, // session cookie
  })

  return response
}</code></pre>
<h2 id="redirects">Redirects</h2>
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
<p><a href="#/docs/app/api-reference/functions/redirect">redirect</a> 및 <a href="#/docs/app/api-reference/functions/permanentRedirect">permanentRedirect</a>에서 리디렉션에 대해 자세히 알아보기</p>
<h2 id="proxy">프록시</h2>
<p>프로젝트 당 1개의 <a href="#/docs/app/api-reference/file-conventions/proxy">proxy</a> 파일만 허용됩니다. <code>config.matcher</code>를 사용하여 특정 경로들을 대상으로 합니다. <code>proxy</code>에 대해 자세히 알아보세요.</p>
<p><code>proxy</code>을 사용하여 요청이 경로에 도달하기 전에 응답을 생성하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { isAuthenticated } from '@lib/auth'

export const config = {
  matcher: '/api/:function*',
}

export function proxy(request: Request) {
  if (!isAuthenticated(request)) {
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { isAuthenticated } from '@lib/auth'

export const config = {
  matcher: '/api/:function*',
}

export function proxy(request) {
  if (!isAuthenticated(request)) {
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<p><code>proxy</code>을 사용하여 <code>proxy</code> 요청도 가능합니다. 이 예제는 <code>request.nextUrl</code>를 읽습니다. <code>request</code>는 <a href="#/docs/app/guides/backend-for-frontend#nextrequest-and-nextresponse">NextRequest</a>로 입력됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/proxy-this-path') {
    const rewriteUrl = new URL('https://nextjs.org')
    return NextResponse.rewrite(rewriteUrl)
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  if (request.nextUrl.pathname === '/proxy-this-path') {
    const rewriteUrl = new URL('https://nextjs.org')
    return NextResponse.rewrite(rewriteUrl)
  }
}</code></pre>
<p>응답 <code>proxy</code>의 또 다른 유형은 리디렉션을 생성할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/v1/docs') {
    request.nextUrl.pathname = '/v2/docs'
    return NextResponse.redirect(request.nextUrl)
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  if (request.nextUrl.pathname === '/v1/docs') {
    request.nextUrl.pathname = '/v2/docs'
    return NextResponse.redirect(request.nextUrl)
  }
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Proxy가 요청을 실행할 때, Next.js는 Proxy와 경로를 모두 읽을 수 있도록 메모리에 요청 몸을 버퍼합니다. <a href="#/docs/app/api-reference/config/next-config-js/proxyClientMaxBodySize">proxyClientMaxBodySize</a> (10MB 미만)보다 더 큰 현상은 truncated 및 Next.js는 경고를 기록하므로 <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">matcher</a>로 업로드를 수신하는 루트를 제외하고는 인증과 같은 Proxy가 확인하는지 확인합니다.</p>
</blockquote>
<h2 id="security">보안</h2>
<h3 id="working-with-headers">헤더와 함께 작업</h3>
<p>헤더가 이동할 곳에 대해 설명하고, 직접 수신 요청 헤더를 outgoing 응답으로 전달하지 않도록하십시오.</p>
<ul>
<li>Upstream 요청 헤더: 프록시에서, <code>NextResponse.next({ request: { headers } })</code>는 헤더를 서버 수신하고 클라이언트에 노출하지 않습니다.</li>
<li>응답 헤더: <code>new Response(..., { headers })</code>, <code>NextResponse.json(..., { headers })</code>, <code>NextResponse.next({ headers })</code>, <code>response.headers.set(...)</code>는 클라이언트로 헤드를 다시 보냅니다. 민감한 값이 이 헤더에 부과된 경우 클라이언트에 볼 수 있습니다.</li>
</ul>
<p>다음에서 자세히 알아보기Response 헤더 프록시. <a href="#/docs/app/api-reference/functions/next-response#next">↗ NextResponse headers in Proxy</a></p>
<h3 id="rate-limiting">제한 비율</h3>
<p>다음의 인스턴스에 제한된 비율을 구현할 수 있습니다. 코드 기반 체크 외에도 호스트가 제공하는 모든 속도 제한 기능을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/resource/route.ts"'><code>import { NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(request: Request) {
  const { rateLimited } = await checkRateLimit(request)

  if (rateLimited) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
  }

  return new Response(null, { status: 204 })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/resource/route.js"'><code>import { NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(request) {
  const { rateLimited } = await checkRateLimit(request)

  if (rateLimited) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
  }

  return new Response(null, { status: 204 })
}</code></pre>
<p>메모리의 카운트를 유지 하는 속도 제한기 각 서버 인스턴스를 별도로 추적, 그리고 인스턴스 재시작 때 카운트 재설정. 앱이 1개 이상의 인스턴스에서 실행될 때, 공유된 데이터 저장소에 카운트를 유지하거나 호스트의 비율을 제한합니다.</p>
<h3 id="verify-payloads">Verify 페이로드</h3>
<p>수신 요청 데이터를 신뢰하지 마십시오. 사용 전에 XSS에 대한 유효성 검사 및 크기 및 위생.</p>
<p>학대를 방지하고 서버 리소스를 보호합니다.</p>
<p>사용자 생성된 정적 자산을 전용 서비스로 저장합니다. 브라우저에서 업로드하고 요청 크기를 줄이기 위해 데이터베이스에서 반환된 URI를 저장합니다. 파일을 처리하십시오. <a href="#/docs/app/guides/backend-for-frontend#handling-files">↗ 핸들링 파일</a></p>
<h3 id="access-to-protected-resources">보호된 자료에 접근</h3>
<p>항상 접근 권한을 부여하기 전에 자격 증명을 확인합니다. 인증 및 권한에 대한 프록시에서만 의존하지 마십시오.</p>
<p>핸들러가 실행될 때만 Route Handler에서 체크합니다. <code>max-age</code> 또는 <code>s-maxage</code>로 응답이 <code>Cache-Control: public</code>을 설정하면 CDN은 핸들러를 호출하지 않고 동일한 URL에 대한 나중에 요청을 저장하고 제공 할 수 있습니다. CDN을 읽는 어떤 헤더, 그리고 캐시 키에 포함 된 것, 호스트에 따라 달라집니다. Credential checks and rate limits는 캐시에서 제공되는 요청을 적용하지 않습니다. 따라서 URL을 사용하여 누구나 안전하게 사용할 수 있는 응답 만 캐시합니다.</p>
<p>응답 및 백업 로그에서 민감한 또는 불필요한 데이터를 제거하십시오.</p>
<p>자격 및 API 키가 정기적으로 회전합니다.</p>
<h2 id="preflight-requests">Preflight Requests</h2>
<p>Preflight 요청은 <code>OPTIONS</code> 메소드를 사용하여 요청이 원래, 방법 및 헤더를 기반으로 허용된 경우 서버를 요청합니다.</p>
<p><code>OPTIONS</code>이 정의되지 않은 경우, Next.js는 자동으로 추가하고 다른 정의 된 메소드를 기반으로 <code>Allow</code> 헤더를 설정합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route#cors">CORS</a></li>
</ul>
<h2 id="library-patterns">라이브러리 패턴</h2>
<p>커뮤니티 라이브러리는 종종 Route Handlers의 공장 패턴을 사용합니다.</p>
<pre data-lang='ts title="/app/api/[...path]/route.ts"'><code>import { createHandler } from 'third-party-library'

const handler = createHandler({
  /* library-specific options */
})

export const GET = handler
// or
export { handler as POST }</code></pre>
<p><code>GET</code> 및 <code>POST</code> 요청을 위한 공유 핸들러를 만듭니다. 라이브러리는 <code>method</code> 및 <code>pathname</code>를 요청으로 하여 행동을 사용자 정의합니다.</p>
<p>도서관은 또한 <code>proxy</code> 공장을 제공할 수 있습니다.</p>
<pre data-lang='ts title="proxy.ts"'><code>import { createMiddleware } from 'third-party-library'

export default createMiddleware()</code></pre>
<blockquote>
<p>알아 두기</p>
<p>제3자 라이브러리는 <code>proxy</code>을 <code>middleware</code>로 참조할 수 있습니다.</p>
</blockquote>
<h2 id="more-examples">더 많은 예제</h2>
<p>라우터 핸들러와 <a href="#/docs/app/api-reference/file-conventions/proxy#examples">proxy</a> API 참조를 사용하여 더 많은 예제를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/route#examples">↗ Router Handlers</a></p>
<p>이 예제는 쿠키, <a href="#/docs/app/api-reference/file-conventions/route#headers">헤더</a>, <a href="#/docs/app/api-reference/file-conventions/route#streaming">스트리밍</a>, 프록시 부정적 일치 및 기타 유용한 코드 스니펫과 함께 작동. <a href="#/docs/app/api-reference/file-conventions/route#cookies">↗ Cookies</a> <a href="#/docs/app/api-reference/file-conventions/proxy#negative-matching">↗ negative matching</a></p>
<h2 id="caveats">동굴</h2>
<h3 id="server-components">서버 컴포넌트</h3>
<p>서버 컴포넌트의 데이터는 소스에서 직접, 루트 핸들러를 통해하지.</p>
<p>서버 컴포넌트는 빌드 시간에 미리 렌더링, 루트 핸들러를 사용하여 빌드 단계 실패합니다. 이것은, 건물이 이러한 요청에 대해 듣는 서버가 없습니다.</p>
<p>Server Components가 수요에 렌더링되면 Route Handlers에서 fetching은 핸들러와 렌더링 프로세스 사이의 여분의 HTTP 라운드 여행으로 인해 느립니다.</p>
<blockquote>
<p>서버 측 <code>fetch</code> 요청은 절대 URL을 사용합니다. 이 HTTP 라운드 여행을, 외부 서버에. 개발 중에 자체 개발 서버는 외부 서버로 작동합니다. 빌드 시간에는 서버가 없으며 런타임에는 도메인에 직면하는 공용을 통해 서버가 사용할 수 있습니다.</p>
</blockquote>
<p>Server Components는 대부분의 데이터-그림을 처리해야 합니다. 그러나 데이터 클라이언트 측을 fetching하면 다음을 수행할 수 있습니다.</p>
<ul>
<li>클라이언트 전용 웹 API에 따라 데이터 :<ul>
<li>Geo-location API</li>
<li>Storage API</li>
<li>오디오 API</li>
<li>File API</li>
</ul>
</li>
<li>자주 묻는 질문(FAQ)</li>
</ul>
<p>이 경우 <a href="https://swr.vercel.app/">swr</a> 또는 <a href="https://tanstack.com/query/latest/docs/framework/react/overview">react-query</a>와 같은 커뮤니티 라이브러리를 사용하십시오.</p>
<h3 id="server-actions">Server Actions</h3>
<p><a href="#/docs/app/guides/server-actions">Server Actions</a>는 클라이언트에서 서버 측 코드를 실행할 수 있습니다. 그들의 기본 목적은 프론트엔드 클라이언트에서 데이터를 mutate하는 것입니다.</p>
<p>Server Actions는 퀴즈입니다. data fetching을 사용해서는 순차적 실행을 소개합니다.</p>
<h3 id="export-mode"><code>export</code> 모드</h3>
<p><code>export</code> 모드는 런타임 서버 없이 정적 사이트를 출력합니다. 다음을 필요로 하는 기능.js 런타임이 지원되지 않기 때문에 이 모드는 정적 사이트, 런타임 서버가 생성되지 않습니다. <a href="#/docs/app/guides/static-exports#unsupported-features">↗ not supported</a></p>
<p><code>export mode</code>에서는 <code>GET</code> Route Handlers만 지원되며 <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic</a> 경로 설정과 함께 <code>'force-static'</code>로 설정됩니다.</p>
<p>이 정적 HTML, JSON, TXT, 또는 다른 파일을 생성하는 데 사용할 수 있습니다.</p>
<pre data-lang='ts title="app/hello-world/route.ts"'><code>export const dynamic = 'force-static'

export function GET() {
  return new Response('Hello World', { status: 200 })
}</code></pre>
<h3 id="deployment-environment">Deployment 환경</h3>
<p>일부 호스트는 Lambda 함수로 Route Handlers를 배치합니다. 즉, 다음과 같습니다.</p>
<ul>
<li>Route Handlers는 요청시 데이터를 공유할 수 없습니다.</li>
<li>환경은 File System에 서면을 지원하지 않을 수 있습니다.</li>
<li>긴 실행 핸들러는 타임 아웃으로 인해 종료 될 수 있습니다. 요청 밖에 긴 작업을 실행하려면 배경 작업을 참조하십시오. <a href="#/docs/app/guides/background-jobs">↗ Background Jobs</a></li>
<li>WebSockets는 타임아웃에 연결이 닫히기 때문에 작동하지 않거나 응답이 생성된 후.</li>
</ul>
<h2 id="api-reference">API 레퍼런스</h2>
<p>Route Handlers, 프록시 및 Rewrites에 대해 자세히 알아보기</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: route.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: proxy.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a>: Next.js 앱에 다시 쓰기를 추가합니다.</li>
</ul>
`,
  en: `<p>Next.js supports the "Backend for Frontend" pattern. This lets you create public endpoints to handle HTTP requests and return any content type—not just HTML. You can also access data sources and perform side effects like updating remote data.</p>
<p>If you are starting a new project, using <code>create-next-app</code> with the <code>--api</code> flag automatically includes an example <code>route.ts</code> in your new project's <code>app/</code> folder, demonstrating how to create an API endpoint.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --api</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --api</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --api</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --api</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js backend capabilities are not a full backend replacement. They serve as an API layer that:</p>
<ul>
<li>is publicly reachable</li>
<li>handles any HTTP request</li>
<li>can return any content type</li>
</ul>
</blockquote>
<p>To implement this pattern, use:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy</code></a></li>
<li>In Pages Router, <a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a></li>
</ul>
<h2 id="public-endpoints">Public Endpoints</h2>
<p>Route Handlers are public HTTP endpoints. Any client can access them.</p>
<p>Create a Route Handler using the <code>route.ts</code> or <code>route.js</code> file convention:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/route.ts"'><code>export function GET(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/route.js"'><code>export function GET(request) {}</code></pre>
<p>This handles <code>GET</code> requests sent to <code>/api</code>.</p>
<p>Use <code>try/catch</code> blocks for operations that may throw an exception:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/route.ts"'><code>import { submit } from '@/lib/submit'

export async function POST(request: Request) {
  try {
    await submit(request)
    return new Response(null, { status: 204 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected error'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/route.js"'><code>import { submit } from '@/lib/submit'

export async function POST(request) {
  try {
    await submit(request)
    return new Response(null, { status: 204 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected error'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p>Avoid exposing sensitive information in error messages sent to the client.</p>
<p>To restrict access, implement authentication and authorization. See <a href="#/docs/app/guides/authentication">Authentication</a>.</p>
<h2 id="content-types">Content types</h2>
<p>Route Handlers let you serve non-UI responses, including JSON, XML, images, files, and plain text.</p>
<p>Next.js uses file conventions for common endpoints:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap"><code>sitemap.xml</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image"><code>opengraph-image.jpg</code>, <code>twitter-image</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon, app icon, and apple-icon</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/manifest"><code>manifest.json</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots"><code>robots.txt</code></a></li>
</ul>
<p>You can also define custom ones, such as:</p>
<ul>
<li><code>llms.txt</code></li>
<li><code>rss.xml</code></li>
<li><code>.well-known</code></li>
</ul>
<p>For example, <code>app/rss.xml/route.ts</code> creates a Route Handler for <code>rss.xml</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/rss.xml/route.ts"'><code>export async function GET(request: Request) {
  const rssResponse = await fetch(/* rss endpoint */)
  const rssData = await rssResponse.json()

  const rssFeed = \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;
&lt;channel&gt;
 &lt;title&gt;\${rssData.title}&lt;/title&gt;
 &lt;description&gt;\${rssData.description}&lt;/description&gt;
 &lt;link&gt;\${rssData.link}&lt;/link&gt;
 &lt;copyright&gt;\${rssData.copyright}&lt;/copyright&gt;
 \${rssData.items.map((item) =&gt; {
   return \`&lt;item&gt;
    &lt;title&gt;\${item.title}&lt;/title&gt;
    &lt;description&gt;\${item.description}&lt;/description&gt;
    &lt;link&gt;\${item.link}&lt;/link&gt;
    &lt;pubDate&gt;\${item.publishDate}&lt;/pubDate&gt;
    &lt;guid isPermaLink="false"&gt;\${item.guid}&lt;/guid&gt;
 &lt;/item&gt;\`
 })}
&lt;/channel&gt;
&lt;/rss&gt;\`

  const headers = new Headers({ 'content-type': 'application/xml' })

  return new Response(rssFeed, { headers })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/rss.xml/route.js"'><code>export async function GET(request) {
  const rssResponse = await fetch(/* rss endpoint */)
  const rssData = await rssResponse.json()

  const rssFeed = \`&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;rss version="2.0"&gt;
&lt;channel&gt;
 &lt;title&gt;\${rssData.title}&lt;/title&gt;
 &lt;description&gt;\${rssData.description}&lt;/description&gt;
 &lt;link&gt;\${rssData.link}&lt;/link&gt;
 &lt;copyright&gt;\${rssData.copyright}&lt;/copyright&gt;
 \${rssData.items.map((item) =&gt; {
   return \`&lt;item&gt;
    &lt;title&gt;\${item.title}&lt;/title&gt;
    &lt;description&gt;\${item.description}&lt;/description&gt;
    &lt;link&gt;\${item.link}&lt;/link&gt;
    &lt;pubDate&gt;\${item.publishDate}&lt;/pubDate&gt;
    &lt;guid isPermaLink="false"&gt;\${item.guid}&lt;/guid&gt;
 &lt;/item&gt;\`
 })}
&lt;/channel&gt;
&lt;/rss&gt;\`

  const headers = new Headers({ 'content-type': 'application/xml' })

  return new Response(rssFeed, { headers })
}</code></pre>
<p>Sanitize any input used to generate markup.</p>
<h3 id="content-negotiation">Content negotiation</h3>
<p>You can use <a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a> with header matching to serve different content types from the same URL based on the request's <code>Accept</code> header. This is known as <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Content_negotiation">content negotiation</a>.</p>
<p>For example, a documentation site might serve HTML pages to browsers and raw Markdown to AI agents from the same <code>/docs/…</code> URLs.</p>
<p><strong>1. Configure a rewrite that matches the <code>Accept</code> header:</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async rewrites() {
    return [
      {
        source: '/docs/:slug*',
        destination: '/docs/md/:slug*',
        has: [
          {
            type: 'header',
            key: 'accept',
            value: '(.*)text/markdown(.*)',
          },
        ],
      },
    ]
  },
}</code></pre>
<p>When a request to <code>/docs/getting-started</code> includes <code>Accept: text/markdown</code>, the rewrite routes it to <code>/docs/md/getting-started</code>. A Route Handler at that path returns the Markdown response. Clients that do not send <code>text/markdown</code> in their <code>Accept</code> header continue to receive the normal HTML page.</p>
<p><strong>2. Create a Route Handler for the Markdown response:</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/docs/md/[...slug]/route.ts"'><code>import { getDocsMd, generateDocsStaticParams } from '@/lib/docs'

export async function generateStaticParams() {
  return generateDocsStaticParams()
}

export async function GET(_: Request, ctx: RouteContext&lt;'/docs/md/[...slug]'&gt;) {
  const { slug } = await ctx.params
  const mdDoc = await getDocsMd({ slug })

  if (mdDoc == null) {
    return new Response(null, { status: 404 })
  }

  return new Response(mdDoc, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/docs/md/[...slug]/route.js"'><code>import { getDocsMd, generateDocsStaticParams } from '@/lib/docs'

export async function generateStaticParams() {
  return generateDocsStaticParams()
}

export async function GET(_, { params }) {
  const { slug } = await params
  const mdDoc = await getDocsMd({ slug })

  if (mdDoc == null) {
    return new Response(null, { status: 404 })
  }

  return new Response(mdDoc, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
    },
  })
}</code></pre>
<p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Vary"><code>Vary: Accept</code></a> response header tells caches that the response body depends on the <code>Accept</code> request header. Without it, a shared cache could serve a cached Markdown response to a browser (or vice versa). Most hosting providers already include the <code>Accept</code> header in their cache key, but setting <code>Vary</code> explicitly ensures correct behavior across all CDNs and proxy caches.</p>
<p><code>generateStaticParams</code> lets you pre-render the Markdown variants at build time so they can be served from the edge without hitting the origin server on every request.</p>
<p><strong>3. Test it with <code>curl</code>:</strong></p>
<pre data-lang="bash"><code># Returns Markdown
curl -H "Accept: text/markdown" https://example.com/docs/getting-started

# Returns the normal HTML page
curl https://example.com/docs/getting-started</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>/docs/md/...</code> route is still directly accessible without the rewrite. If you want to restrict it to only serve via the rewrite, use <a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy</code></a> to block direct requests that don't include the expected <code>Accept</code> header.</li>
<li>For more advanced negotiation logic, you can use <a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy</code></a> instead of rewrites for more flexibility.</li>
</ul>
</blockquote>
<h3 id="consuming-request-payloads">Consuming request payloads</h3>
<p>Use Request <a href="https://developer.mozilla.org/en-US/docs/Web/API/Request#instance_methods">instance methods</a> like <code>.json()</code>, <code>.formData()</code>, or <code>.text()</code> to access the request body.</p>
<p><code>GET</code> and <code>HEAD</code> requests don’t carry a body.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/echo-body/route.ts"'><code>export async function POST(request: Request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/echo-body/route.js"'><code>export async function POST(request) {
  const res = await request.json()
  return Response.json({ res })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Validate data before passing it to other systems</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/send-email/route.ts"'><code>import { sendMail, validateInputs } from '@/lib/email-transporter'

export async function POST(request: Request) {
  const formData = await request.formData()
  const email = formData.get('email')
  const contents = formData.get('contents')

  try {
    await validateInputs({ email, contents })
    const info = await sendMail({ email, contents })

    return Response.json({ messageId: info.messageId })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/send-email/route.js"'><code>import { sendMail, validateInputs } from '@/lib/email-transporter'

export async function POST(request) {
  const formData = await request.formData()
  const email = formData.get('email')
  const contents = formData.get('contents')

  try {
    await validateInputs({ email, contents })
    const info = await sendMail({ email, contents })

    return Response.json({ messageId: info.messageId })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p>You can only read the request body once. Clone the request if you need to read it again:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/clone/route.ts"'><code>export async function POST(request: Request) {
  try {
    const clonedRequest = request.clone()

    await request.text()
    await clonedRequest.text()
    await request.text() // Throws error

    return new Response(null, { status: 204 })
  } catch {
    return new Response(null, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/clone/route.js"'><code>export async function POST(request) {
  try {
    const clonedRequest = request.clone()

    await request.text()
    await clonedRequest.text()
    await request.text() // Throws error

    return new Response(null, { status: 204 })
  } catch {
    return new Response(null, { status: 500 })
  }
}</code></pre>
<h2 id="handling-files">Handling files</h2>
<p>Next.js doesn't store uploaded files for you. On serverless and multi-instance hosts each instance has its own temporary file system, see <a href="#/docs/app/guides/backend-for-frontend#deployment-environment">Deployment environment</a>, and <code>next start</code> only serves files that were in <code>public</code> when it started.</p>
<p>To handle file uploads and serve dynamically generated files, use a dedicated storage service.</p>
<p>Uploading and serving files usually requires checking that the user is allowed to access the resource, see <a href="#/docs/app/guides/authentication">Authentication</a> and <a href="#/docs/app/guides/backend-for-frontend#access-to-protected-resources">Access to protected resources</a>. The examples below use an <code>auth()</code> helper that returns the current session, and a <code>storage</code> helper that stands in for your storage provider's SDK.</p>
<h3 id="upload-directly-to-storage">Upload directly to storage</h3>
<p>Uploading from the browser straight to your storage provider is the recommended approach, since the file never passes through Next.js:</p>
<ol>
<li>The client asks your app for an upload URL, for example through a Server Action.</li>
<li>On the server, verify the user and create a short-lived, pre-authorized upload URL with your storage provider's SDK. Many object storage services call this a presigned or signed URL.</li>
<li>The client sends the file directly to that URL with <code>fetch</code>.</li>
<li>Optionally, the client tells your app the upload finished, so you can record it.</li>
</ol>
<p>Because the browser sends the file to a different origin, the storage service must allow uploads from your app's origin with <a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">CORS</a>, or the browser blocks them. Check your storage provider's documentation for how to create upload URLs and configure CORS.</p>
<h3 id="receive-uploads-in-a-route-handler">Receive uploads in a Route Handler</h3>
<p>When a file must go through your server, stream <a href="https://developer.mozilla.org/docs/Web/API/Request/body"><code>request.body</code></a> to its destination as it arrives, instead of reading the whole body into memory with <code>request.formData()</code>. On the client, send the <code>File</code> as the request body, not <code>FormData</code>.</p>
<pre data-lang='ts title="app/api/upload/route.ts"'><code>import { auth } from '@/lib/auth'
import { storage } from '@/lib/storage'

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const id = crypto.randomUUID()
  await storage.upload(id, request.body)

  return Response.json({ id })
}</code></pre>
<p>The file name is generated on the server instead of trusting the client. Record who owns the file so that it can be checked before serving it, and reject bodies above your size limit, see <a href="#/docs/app/guides/backend-for-frontend#verify-payloads">Verify payloads</a>.</p>
<p><a href="#/docs/app/guides/backend-for-frontend#proxy">Proxy</a> buffers request bodies and truncates them above its limit. If it runs for this route, see the note in that section.</p>
<h3 id="server-actions-for-small-files">Server Actions for small files</h3>
<p>A file is submitted to a Server Action inside <a href="https://developer.mozilla.org/docs/Web/API/FormData"><code>FormData</code></a>, where it arrives as a <a href="https://developer.mozilla.org/docs/Web/API/File"><code>File</code></a>. See <a href="#/docs/app/guides/forms">Forms</a> for how to submit a form to a Server Action. The whole file is held in memory, and the request body is limited to 1MB by default, see <a href="#/docs/app/api-reference/config/next-config-js/serverActions#bodysizelimit"><code>serverActions.bodySizeLimit</code></a>. For larger files, upload directly to storage or use a Route Handler.</p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { storage } from '@/lib/storage'

export async function uploadAvatar(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const file = formData.get('avatar')
  if (!(file instanceof File)) return

  await storage.upload(crypto.randomUUID(), file)
}</code></pre>
<h3 id="serve-files">Serve files</h3>
<p>Files in the <code>public</code> folder are served for you. Use a Route Handler for files that need an access check or are created after the build, such as user uploads. The ownership check is what protects the file, not a hard-to-guess name: <code>getAuthorizedUpload</code> returns the upload only if the current user owns it, so a <code>404</code> doesn't reveal whether the file exists. The file is streamed from storage into the response:</p>
<pre data-lang='ts title="app/api/files/[id]/route.ts"'><code>import { getAuthorizedUpload } from '@/lib/uploads'
import { storage } from '@/lib/storage'

export async function GET(_: Request, ctx: RouteContext&lt;'/api/files/[id]'&gt;) {
  const { id } = await ctx.params
  const upload = await getAuthorizedUpload(id)
  if (!upload) {
    return new Response('Not found', { status: 404 })
  }

  const file = await storage.download(upload.id)
  return new Response(file, {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': 'attachment',
    },
  })
}</code></pre>
<p>The <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Content-Disposition"><code>Content-Disposition</code></a> header set to <code>attachment</code> tells the browser to download the file instead of displaying it, so an uploaded HTML or SVG file can't run scripts in your app.</p>
<h2 id="manipulating-data">Manipulating data</h2>
<p>Route Handlers can transform, filter, and aggregate data from one or more sources. This keeps logic out of the frontend and avoids exposing internal systems.</p>
<p>You can also offload heavy computations to the server and reduce client battery and data usage.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts file="/app/api/weather/route.ts"'><code>import { parseWeatherData } from '@/lib/weather'

export async function POST(request: Request) {
  const body = await request.json()
  const searchParams = new URLSearchParams({ lat: body.lat, lng: body.lng })

  try {
    const weatherResponse = await fetch(\`\${weatherEndpoint}?\${searchParams}\`)

    if (!weatherResponse.ok) {
      /* handle error */
    }

    const weatherData = await weatherResponse.text()
    const payload = parseWeatherData.asJSON(weatherData)

    return new Response(payload, { status: 200 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js file="/app/api/weather/route.js"'><code>import { parseWeatherData } from '@/lib/weather'

export async function POST(request) {
  const body = await request.json()
  const searchParams = new URLSearchParams({ lat: body.lat, lng: body.lng })

  try {
    const weatherResponse = await fetch(\`\${weatherEndpoint}?\${searchParams}\`)

    if (!weatherResponse.ok) {
      /* handle error */
    }

    const weatherData = await weatherResponse.text()
    const payload = parseWeatherData.asJSON(weatherData)

    return new Response(payload, { status: 200 })
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : 'Unexpected exception'

    return new Response(message, { status: 500 })
  }
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This example uses <code>POST</code> to avoid putting geo-location data in the URL. <code>GET</code> requests may be cached or logged, which could expose sensitive info.</p>
</blockquote>
<h2 id="proxying-to-a-backend">Proxying to a backend</h2>
<p>To forward requests to another backend, use <a href="#/docs/app/api-reference/config/next-config-js/rewrites"><code>rewrites</code></a> in <code>next.config.js</code> or a <a href="#/docs/app/guides/backend-for-frontend#proxy"><code>proxy</code> rewrite</a>. When you need to validate requests, authenticate with the backend, or transform its response, use a Route Handler.</p>
<p>Send the backend only the headers and credentials it needs. Copying every incoming header also forwards the user's <code>Cookie</code> and <code>Authorization</code> values. If you attach a credential, make sure the request cannot reach another server.</p>
<p>This Route Handler exposes a fixed set of backend endpoints, validates the incoming JSON request, calls the backend with a server-side token, and transforms the response before returning it. Because the upstream path comes from the <code>ENDPOINTS</code> map rather than from the request URL, a caller cannot point the request, or its token, at another destination.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/api/[...slug]/route.ts"'><code>import { isValidRequest } from '@/lib/utils'

const BACKEND_ORIGIN = 'https://api.example.com'

const ENDPOINTS = new Map([
  ['checkout', '/v1/checkout'],
  ['orders/preview', '/v1/orders/preview'],
])

export async function POST(request: Request, { params }) {
  const { slug } = await params
  const path = ENDPOINTS.get(slug.join('/'))

  if (!path) {
    return new Response(null, { status: 404, statusText: 'Not Found' })
  }

  const isValid = await isValidRequest(request.clone())

  if (!isValid) {
    return new Response(null, { status: 400, statusText: 'Bad Request' })
  }

  try {
    const upstream = await fetch(new URL(path, BACKEND_ORIGIN), {
      method: 'POST',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
        Authorization: \`Bearer \${process.env.API_TOKEN}\`,
      },
      body: await request.text(),
    })

    if (!upstream.ok) {
      return Response.json(
        { error: 'Upstream request failed' },
        { status: 502 }
      )
    }

    const data = await upstream.json()

    return Response.json({ ...data, source: 'proxied-through-nextjs' })
  } catch {
    return Response.json({ error: 'Bad Gateway' }, { status: 502 })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/api/[...slug]/route.js"'><code>import { isValidRequest } from '@/lib/utils'

const BACKEND_ORIGIN = 'https://api.example.com'

const ENDPOINTS = new Map([
  ['checkout', '/v1/checkout'],
  ['orders/preview', '/v1/orders/preview'],
])

export async function POST(request, { params }) {
  const { slug } = await params
  const path = ENDPOINTS.get(slug.join('/'))

  if (!path) {
    return new Response(null, { status: 404, statusText: 'Not Found' })
  }

  const isValid = await isValidRequest(request.clone())

  if (!isValid) {
    return new Response(null, { status: 400, statusText: 'Bad Request' })
  }

  try {
    const upstream = await fetch(new URL(path, BACKEND_ORIGIN), {
      method: 'POST',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
        Authorization: \`Bearer \${process.env.API_TOKEN}\`,
      },
      body: await request.text(),
    })

    if (!upstream.ok) {
      return Response.json(
        { error: 'Upstream request failed' },
        { status: 502 }
      )
    }

    const data = await upstream.json()

    return Response.json({ ...data, source: 'proxied-through-nextjs' })
  } catch {
    return Response.json({ error: 'Bad Gateway' }, { status: 502 })
  }
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This example reads the entire request and upstream response into memory. For large payloads or streaming responses, use rewrites instead.</p>
</blockquote>
<h2 id="nextrequest-and-nextresponse">NextRequest and NextResponse</h2>
<p>Next.js extends the <a href="https://developer.mozilla.org/en-US/docs/Web/API/Request"><code>Request</code></a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/Response"><code>Response</code></a> Web APIs with methods that simplify common operations. These extensions are available in both Route Handlers and Proxy.</p>
<p>Both provide methods for reading and manipulating cookies.</p>
<p><code>NextRequest</code> includes the <a href="#/docs/app/api-reference/functions/next-request#nexturl"><code>nextUrl</code></a> property, which exposes parsed values from the incoming request, for example, it makes it easier to access request pathname and search params.</p>
<p><code>NextResponse</code> provides helpers like <code>next()</code>, <code>json()</code>, <code>redirect()</code>, and <code>rewrite()</code>.</p>
<p>You can pass <code>NextRequest</code> to any function expecting <code>Request</code>. Likewise, you can return <code>NextResponse</code> where a <code>Response</code> is expected.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/echo-pathname/route.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const nextUrl = request.nextUrl

  if (nextUrl.searchParams.get('redirect')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (nextUrl.searchParams.get('rewrite')) {
    return NextResponse.rewrite(new URL('/', request.url))
  }

  return NextResponse.json({ pathname: nextUrl.pathname })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/echo-pathname/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  const nextUrl = request.nextUrl

  if (nextUrl.searchParams.get('redirect')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (nextUrl.searchParams.get('rewrite')) {
    return NextResponse.rewrite(new URL('/', request.url))
  }

  return NextResponse.json({ pathname: nextUrl.pathname })
}</code></pre>
<p>Learn more about <a href="#/docs/app/api-reference/functions/next-request"><code>NextRequest</code></a> and <a href="#/docs/app/api-reference/functions/next-response"><code>NextResponse</code></a>.</p>
<h2 id="webhooks-and-callback-urls">Webhooks and callback URLs</h2>
<p>Use Route Handlers to receive event notifications from third-party applications.</p>
<p>For example, revalidate a route when content changes in a CMS. Configure the CMS to call a specific endpoint on changes.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/webhook/route.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token')

  if (token !== process.env.REVALIDATE_SECRET_TOKEN) {
    return NextResponse.json({ success: false }, { status: 401 })
  }

  const tag = request.nextUrl.searchParams.get('tag')

  if (!tag) {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  revalidateTag(tag, 'max')

  return NextResponse.json({ success: true })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/webhook/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  const token = request.nextUrl.searchParams.get('token')

  if (token !== process.env.REVALIDATE_SECRET_TOKEN) {
    return NextResponse.json({ success: false }, { status: 401 })
  }

  const tag = request.nextUrl.searchParams.get('tag')

  if (!tag) {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  revalidateTag(tag, 'max')

  return NextResponse.json({ success: true })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Webhook providers usually expect a fast response and retry the delivery when it times out. To run slow or multi-step work for an event, start a <a href="#/docs/app/guides/background-jobs">background job</a> and respond right away. The job retries failed steps, so a failure partway through doesn't lose the event.</p>
</blockquote>
<p>Callback URLs are another use case. When a user completes a third-party flow, the third party sends them to a callback URL. Use a Route Handler to verify the response and decide where to redirect the user.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/auth/callback/route.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('session_token')
  const redirectUrl = request.nextUrl.searchParams.get('redirect_url')

  const destination = new URL(redirectUrl ?? '/', request.url)
  // Prevent open redirects: only allow same-origin destinations
  if (destination.origin !== request.nextUrl.origin) {
    return new Response('Invalid redirect', { status: 400 })
  }

  const response = NextResponse.redirect(destination)

  response.cookies.set({
    value: token,
    name: '_token',
    path: '/',
    secure: true,
    httpOnly: true,
    expires: undefined, // session cookie
  })

  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/auth/callback/route.js"'><code>import { NextResponse } from 'next/server'

export async function GET(request) {
  const token = request.nextUrl.searchParams.get('session_token')
  const redirectUrl = request.nextUrl.searchParams.get('redirect_url')

  const destination = new URL(redirectUrl ?? '/', request.url)
  // Prevent open redirects: only allow same-origin destinations
  if (destination.origin !== request.nextUrl.origin) {
    return new Response('Invalid redirect', { status: 400 })
  }

  const response = NextResponse.redirect(destination)

  response.cookies.set({
    value: token,
    name: '_token',
    path: '/',
    secure: true,
    httpOnly: true,
    expires: undefined, // session cookie
  })

  return response
}</code></pre>
<h2 id="redirects">Redirects</h2>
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
<p>Learn more about redirects in <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code></a> and <a href="#/docs/app/api-reference/functions/permanentRedirect"><code>permanentRedirect</code></a></p>
<h2 id="proxy">Proxy</h2>
<p>Only one <code>proxy</code> file is allowed per project. Use <code>config.matcher</code> to target specific paths. Learn more about <a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy</code></a>.</p>
<p>Use <code>proxy</code> to generate a response before the request reaches a route path.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { isAuthenticated } from '@lib/auth'

export const config = {
  matcher: '/api/:function*',
}

export function proxy(request: Request) {
  if (!isAuthenticated(request)) {
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { isAuthenticated } from '@lib/auth'

export const config = {
  matcher: '/api/:function*',
}

export function proxy(request) {
  if (!isAuthenticated(request)) {
    return Response.json(
      { success: false, message: 'authentication failed' },
      { status: 401 }
    )
  }
}</code></pre>
<p>You can also proxy requests using <code>proxy</code>. This example reads <code>request.nextUrl</code>, so <code>request</code> is typed as <a href="#/docs/app/guides/backend-for-frontend#nextrequest-and-nextresponse"><code>NextRequest</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/proxy-this-path') {
    const rewriteUrl = new URL('https://nextjs.org')
    return NextResponse.rewrite(rewriteUrl)
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  if (request.nextUrl.pathname === '/proxy-this-path') {
    const rewriteUrl = new URL('https://nextjs.org')
    return NextResponse.rewrite(rewriteUrl)
  }
}</code></pre>
<p>Another type of response <code>proxy</code> can produce are redirects:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { type NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/v1/docs') {
    request.nextUrl.pathname = '/v2/docs'
    return NextResponse.redirect(request.nextUrl)
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  if (request.nextUrl.pathname === '/v1/docs') {
    request.nextUrl.pathname = '/v2/docs'
    return NextResponse.redirect(request.nextUrl)
  }
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When Proxy runs for a request, Next.js buffers the request body in memory so that both Proxy and the route can read it. Bodies larger than <a href="#/docs/app/api-reference/config/next-config-js/proxyClientMaxBodySize"><code>proxyClientMaxBodySize</code></a> (10MB by default) are truncated and Next.js logs a warning, so exclude routes that receive uploads with a <a href="#/docs/app/api-reference/file-conventions/proxy#matcher"><code>matcher</code></a>, and perform any checks Proxy does for them, such as authentication, in the route itself.</p>
</blockquote>
<h2 id="security">Security</h2>
<h3 id="working-with-headers">Working with headers</h3>
<p>Be deliberate about where headers go, and avoid directly passing incoming request headers to the outgoing response.</p>
<ul>
<li><strong>Upstream request headers</strong>: In Proxy, <code>NextResponse.next({ request: { headers } })</code> modifies the headers your server receives and does not expose them to the client.</li>
<li><strong>Response headers</strong>: <code>new Response(..., { headers })</code>, <code>NextResponse.json(..., { headers })</code>, <code>NextResponse.next({ headers })</code>, or <code>response.headers.set(...)</code> send headers back to the client. If sensitive values were appended to these headers, they will be visible to clients.</li>
</ul>
<p>Learn more in <a href="#/docs/app/api-reference/functions/next-response#next">NextResponse headers in Proxy</a>.</p>
<h3 id="rate-limiting">Rate limiting</h3>
<p>You can implement rate limiting in your Next.js backend. In addition to code-based checks, enable any rate limiting features provided by your host.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="/app/resource/route.ts"'><code>import { NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(request: Request) {
  const { rateLimited } = await checkRateLimit(request)

  if (rateLimited) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
  }

  return new Response(null, { status: 204 })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="/app/resource/route.js"'><code>import { NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(request) {
  const { rateLimited } = await checkRateLimit(request)

  if (rateLimited) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
  }

  return new Response(null, { status: 204 })
}</code></pre>
<p>A rate limiter that keeps its counts in memory tracks each server instance separately, and the counts reset when an instance restarts. When your app runs on more than one instance, keep the counts in a shared data store or use your host's rate limiting.</p>
<h3 id="verify-payloads">Verify payloads</h3>
<p>Never trust incoming request data. Validate content type and size, and sanitize against XSS before use.</p>
<p>Use timeouts to prevent abuse and protect server resources.</p>
<p>Store user-generated static assets in dedicated services. When possible, upload them from the browser and store the returned URI in your database to reduce request size. See <a href="#/docs/app/guides/backend-for-frontend#handling-files">Handling files</a>.</p>
<h3 id="access-to-protected-resources">Access to protected resources</h3>
<p>Always verify credentials before granting access. Do not rely on proxy alone for authentication and authorization.</p>
<p>Checks in a Route Handler run only when the handler runs. When a response sets <code>Cache-Control: public</code> with a <code>max-age</code> or <code>s-maxage</code>, a CDN can store it and serve later requests for the same URL without calling the handler. Which headers a CDN reads, and what it includes in the cache key, depends on your host. Credential checks and rate limits do not apply to requests served from the cache, so cache only responses that are safe to serve to anyone with the URL.</p>
<p>Remove sensitive or unnecessary data from responses and backend logs.</p>
<p>Rotate credentials and API keys regularly.</p>
<h2 id="preflight-requests">Preflight Requests</h2>
<p>Preflight requests use the <code>OPTIONS</code> method to ask the server if a request is allowed based on origin, method, and headers.</p>
<p>If <code>OPTIONS</code> is not defined, Next.js adds it automatically and sets the <code>Allow</code> header based on the other defined methods.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route#cors">CORS</a></li>
</ul>
<h2 id="library-patterns">Library patterns</h2>
<p>Community libraries often use the factory pattern for Route Handlers.</p>
<pre data-lang='ts title="/app/api/[...path]/route.ts"'><code>import { createHandler } from 'third-party-library'

const handler = createHandler({
  /* library-specific options */
})

export const GET = handler
// or
export { handler as POST }</code></pre>
<p>This creates a shared handler for <code>GET</code> and <code>POST</code> requests. The library customizes behavior based on the <code>method</code> and <code>pathname</code> in the request.</p>
<p>Libraries can also provide a <code>proxy</code> factory.</p>
<pre data-lang='ts title="proxy.ts"'><code>import { createMiddleware } from 'third-party-library'

export default createMiddleware()</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Third-party libraries may still refer to <code>proxy</code> as <code>middleware</code>.</p>
</blockquote>
<h2 id="more-examples">More examples</h2>
<p>See more examples on using <a href="#/docs/app/api-reference/file-conventions/route#examples">Router Handlers</a> and the <a href="#/docs/app/api-reference/file-conventions/proxy#examples"><code>proxy</code></a> API references.</p>
<p>These examples include, working with <a href="#/docs/app/api-reference/file-conventions/route#cookies">Cookies</a>, <a href="#/docs/app/api-reference/file-conventions/route#headers">Headers</a>, <a href="#/docs/app/api-reference/file-conventions/route#streaming">Streaming</a>, Proxy <a href="#/docs/app/api-reference/file-conventions/proxy#negative-matching">negative matching</a>, and other useful code snippets.</p>
<h2 id="caveats">Caveats</h2>
<h3 id="server-components">Server Components</h3>
<p>Fetch data in Server Components directly from its source, not via Route Handlers.</p>
<p>For Server Components prerendered at build time, using Route Handlers will fail the build step. This is because, while building there is no server listening for these requests.</p>
<p>For Server Components rendered on demand, fetching from Route Handlers is slower due to the extra HTTP round trip between the handler and the render process.</p>
<blockquote>
<p>A server side <code>fetch</code> request uses absolute URLs. This implies an HTTP round trip, to an external server. During development, your own development server acts as the external server. At build time there is no server, and at runtime, the server is available through your public facing domain.</p>
</blockquote>
<p>Server Components cover most data-fetching needs. However, fetching data client side might be necessary for:</p>
<ul>
<li>Data that depends on client-only Web APIs:<ul>
<li>Geo-location API</li>
<li>Storage API</li>
<li>Audio API</li>
<li>File API</li>
</ul>
</li>
<li>Frequently polled data</li>
</ul>
<p>For these, use community libraries like <a href="https://swr.vercel.app/"><code>swr</code></a> or <a href="https://tanstack.com/query/latest/docs/framework/react/overview"><code>react-query</code></a>.</p>
<h3 id="server-actions">Server Actions</h3>
<p><a href="#/docs/app/guides/server-actions">Server Actions</a> let you run server-side code from the client. Their primary purpose is to mutate data from your frontend client.</p>
<p>Server Actions are queued. Using them for data fetching introduces sequential execution.</p>
<h3 id="export-mode"><code>export</code> mode</h3>
<p><code>export</code> mode outputs a static site without a runtime server. Features that require the Next.js runtime are <a href="#/docs/app/guides/static-exports#unsupported-features">not supported</a>, because this mode produces a static site, and no runtime server.</p>
<p>In <code>export mode</code>, only <code>GET</code> Route Handlers are supported, in combination with the <a href="#/docs/app/guides/caching-without-cache-components#dynamic"><code>dynamic</code></a> route segment config, set to <code>'force-static'</code>.</p>
<p>This can be used to generate static HTML, JSON, TXT, or other files.</p>
<pre data-lang='ts title="app/hello-world/route.ts"'><code>export const dynamic = 'force-static'

export function GET() {
  return new Response('Hello World', { status: 200 })
}</code></pre>
<h3 id="deployment-environment">Deployment environment</h3>
<p>Some hosts deploy Route Handlers as lambda functions. This means:</p>
<ul>
<li>Route Handlers cannot share data between requests.</li>
<li>The environment may not support writing to File System.</li>
<li>Long-running handlers may be terminated due to timeouts. To run long tasks outside the request, see <a href="#/docs/app/guides/background-jobs">Background Jobs</a>.</li>
<li>WebSockets won’t work because the connection closes on timeout, or after the response is generated.</li>
</ul>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about Route Handlers, Proxy, and Rewrites</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: API reference for the route.js special file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: API reference for the proxy.js file.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a>: Add rewrites to your Next.js app.</li>
</ul>
`
})
