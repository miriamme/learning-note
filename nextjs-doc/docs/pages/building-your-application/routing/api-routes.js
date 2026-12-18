registerDocument("/docs/pages/building-your-application/routing/api-routes", {
  ko: `<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-middleware">API Routes Request Helpers</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-graphql">GraphQL과 API 루트</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-rest">REST API Routes</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-cors">CORS와 API 루트</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>App Router를 사용한다면 API Route 대신 <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>를 사용할 수 있습니다.</p>
</blockquote>
<p>API 경로는 Next.js와 함께 공개 API를 구축하는 솔루션을 제공합니다.</p>
<p><code>pages/api</code> 폴더 내부의 모든 파일은 <code>/api/*</code>로 맵핑되며 <code>page</code> 대신 API 엔드포인트로 처리됩니다. 서버 측만 번들이며 클라이언트 측 번들 크기를 늘리지 않습니다.</p>
<p>예를 들어, 다음 API 경로는 <code>200</code>의 상태 코드와 JSON 응답을 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>API Routes는 CORS 헤더를 지정하지 않으며, 기본적으로 동일한 라이진을 의미합니다. CORS 요청 돕기로 요청 핸들러를 감싸는 이러한 행동을 사용자 정의 할 수 있습니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">↗ do not specify CORS headers</a> <a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-cors">↗ CORS request helpers</a></li>
<li>API 루트는 정적 내보내기과 함께 사용할 수 없습니다. 그러나 앱 라우터의 루트 핸들러는 할 수 있습니다. <a href="#/docs/pages/guides/static-exports">↗ static exports</a> <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a></li>
<li>API 루트는 <code>next.config.js</code>의 <code>pageExtensions</code> 구성에 의해 영향을받습니다. <a href="#/docs/pages/api-reference/config/next-config-js/pageExtensions">↗ pageExtensions configuration</a></li>
</ul>
</blockquote>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // ...
}</code></pre>
<ul>
<li><code>req</code>: <a href="https://nodejs.org/api/http.html#class-httpincomingmessage">http.IncomingMessage</a>의 인스턴스</li>
<li><code>res</code>: <a href="https://nodejs.org/api/http.html#class-httpserverresponse">http.ServerResponse</a>의 인스턴스</li>
</ul>
<h2 id="http-methods">HTTP 메서드</h2>
<p>API 경로의 다른 HTTP 방법을 처리하려면, 요청 핸들러에서 <code>req.method</code>을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    // Process a POST request
  } else {
    // Handle any other HTTP method
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  if (req.method === 'POST') {
    // Process a POST request
  } else {
    // Handle any other HTTP method
  }
}</code></pre>
<h2 id="request-helpers">Request Helpers</h2>
<p>API Routes는 수신 요청 (<code>req</code>)를 파는 내장 요청 돕기 제공합니다.</p>
<ul>
<li><code>req.cookies</code> - 요청이 전송된 쿠키를 포함하는 객체. <code>{}</code>에 기본값</li>
<li><code>req.query</code> - 쿼리 문자열을 포함하는 객체. <code>{}</code>에 기본값 <a href="https://en.wikipedia.org/wiki/Query_string">↗ query string</a></li>
<li><code>req.body</code> - 몸이 전송되지 않은 경우 <code>content-type</code> 또는 <code>null</code>에 의해 파체를 포함하는 객체</li>
</ul>
<h3 id="custom-config">Custom config</h3>
<p>각 API 루트는 <code>config</code> 객체를 내보내기하여 기본 구성을 변경할 수 있습니다.</p>
<pre data-lang="js"><code>export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
  // Specifies the maximum allowed duration for this function to execute (in seconds)
  maxDuration: 5,
}</code></pre>
<p><code>bodyParser</code>은 자동으로 활성화됩니다. <code>Stream</code> 또는 <a href="https://www.npmjs.com/package/raw-body">raw-body</a>로 몸을 소모하려는 경우 <code>false</code>로 설정할 수 있습니다.</p>
<p>자동 <code>bodyParser</code>을 비활성화하는 경우 GitHub의 예시를 위해 웹훅 요청의 원료체를 확인하는 것을 허용하는 것입니다. <a href="https://docs.github.com/en/developers/webhooks-and-events/webhooks/securing-your-webhooks#validating-payloads-from-github">↗ from GitHub</a></p>
<pre data-lang="js"><code>export const config = {
  api: {
    bodyParser: false,
  },
}</code></pre>
<p><code>bodyParser.sizeLimit</code>은 파체를 허용하는 최대 크기로 바이트가 지원되는 모든 형식에서 다음과 같은 크기입니다. <a href="https://github.com/visionmedia/bytes.js">↗ bytes</a></p>
<pre data-lang="js"><code>export const config = {
  api: {
    bodyParser: {
      sizeLimit: '500kb',
    },
  },
}</code></pre>
<p><code>externalResolver</code>은 명시된 플래그로서, 이 루트가 표현이나 연결과 같은 외부 해커에 의해 처리되는 것을 말합니다. 이 옵션을 비활성화하면 해결되지 않은 요청을 경고합니다.</p>
<pre data-lang="js"><code>export const config = {
  api: {
    externalResolver: true,
  },
}</code></pre>
<p><code>responseLimit</code>은 자동으로 활성화되어 API Routes의 응답 몸이 4MB 이상인 경우 경고합니다.</p>
<p>서버 환경의 Next.js를 사용하지 않으면 CDN 또는 전용 미디어 호스트를 사용하지 않는 성능의 임의의의를 이해하면 <code>false</code>에 이 제한을 설정할 수 있습니다.</p>
<pre data-lang="js"><code>export const config = {
  api: {
    responseLimit: false,
  },
}</code></pre>
<p><code>responseLimit</code>은 <code>bytes</code>, 예를 들어 <code>1000</code>, <code>'500kb'</code> 또는 <code>'3mb'</code>에서 지원하는 <code>bytes</code> 또는 문자열 형식의 수를 취할 수 있습니다. 이 값은 경고가 표시되기 전에 최대 응답 크기가 될 것입니다. 기본값은 4MB입니다. (위 참조)</p>
<pre data-lang="js"><code>export const config = {
  api: {
    responseLimit: '8mb',
  },
}</code></pre>
<h2 id="response-helpers">응답 헬퍼</h2>
<p><a href="https://nodejs.org/api/http.html#http_class_http_serverresponse">Server Response object</a>, (<code>res</code>)로 약칭된 값은 Exp<code>res</code>s.js와 같은 돕기 메소드를 포함하고 개발자 경험을 개선하고 새로운 API 엔드포인트를 생성하는 속도를 증가시킵니다.</p>
<p>포함 된 돕는:</p>
<ul>
<li><code>res.status(code)</code> - 상태 <code>code</code>를 설정하는 기능. <code>code</code>는 유효한 HTTP 상태 <code>code</code>이어야한다 <a href="https://en.wikipedia.org/wiki/List_of_HTTP_status_codes">↗ HTTP status code</a></li>
<li><code>res.json(body)</code> - JSON 응답을 보냅니다. <code>body</code>는 serializable 객체이어야 합니다. <a href="https://developer.mozilla.org/docs/Glossary/Serialization">↗ serializable object</a></li>
<li><code>res.send(body)</code> - HTTP 응답을 보냅니다. <code>body</code>는 <code>string</code>, <code>object</code> 또는 <code>Buffer</code>일 수 있습니다.</li>
<li><code>res.redirect([status,] path)</code> - 지정된 경로 또는 URL로 이동합니다. <code>status</code>는 유효 HTTP <code>status</code> 코드이어야합니다. 지정되지 않은 경우 <code>status</code> 기본값은 "307" "Temporary redirect"입니다. <a href="https://en.wikipedia.org/wiki/List_of_HTTP_status_codes">↗ HTTP status code</a></li>
<li><code>res.revalidate(urlPath)</code> - <code>getStaticProps</code>를 사용하여 수요에 대한 페이지를 다시 유효. <code>urlPath</code>는 <code>string</code>이어야한다. <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">↗ Revalidate a page on demand</a></li>
</ul>
<h3 id="setting-the-status-code-of-a-response">응답의 상태 코드를 설정</h3>
<p>클라이언트로 응답을 보낼 때 응답의 상태 코드를 설정할 수 있습니다.</p>
<p>다음 예제는 <code>200</code> (<code>OK</code>)에 대한 응답의 상태 코드를 설정하고 <code>Hello from Next.js!</code>의 값으로 <code>message</code> 속성을 JSON 응답으로 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<h3 id="sending-a-json-response">JSON 응답을 전송</h3>
<p>클라이언트로 응답을 보내면 JSON 응답을 보낼 수 있습니다. 이것은 serializable 객체이어야 합니다. 클라이언트가 요청한 엔드포인트의 결과로 따라 요청 상태를 알 수 있도록 실제 세계 애플리케이션에서. <a href="https://developer.mozilla.org/docs/Glossary/Serialization">↗ serializable object</a></p>
<p>다음 예제는 상태 코드 <code>200</code> (<code>OK</code>)와 JSON 응답을 보내고 async 작업의 결과. 그것은 시도 캐치 블록에 포함 된 어떤 오류가 발생할 수 있습니다, 적절 한 상태 코드와 오류 메시지 잡았고 클라이언트로 다시 전송:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const result = await someAsyncOperation()
    res.status(200).json({ result })
  } catch (err) {
    res.status(500).json({ error: 'failed to load data' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  try {
    const result = await someAsyncOperation()
    res.status(200).json({ result })
  } catch (err) {
    res.status(500).json({ error: 'failed to load data' })
  }
}</code></pre>
<h3 id="sending-an-http-response">HTTP 응답 보내기</h3>
<p>HTTP 응답을 보내는 것은 JSON 응답을 보낼 때 같은 방법을 사용합니다. 유일한 차이점은 응답 몸이 <code>string</code>, <code>object</code> 또는 <code>Buffer</code> 일 수 있다는 것입니다.</p>
<p>다음 예제는 상태 코드 <code>200</code> (<code>OK</code>)와 동기화 동작의 결과를 HTTP 응답을 보냅니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const result = await someAsyncOperation()
    res.status(200).send({ result })
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  try {
    const result = await someAsyncOperation()
    res.status(200).send({ result })
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<h3 id="redirects-to-a-specified-path-or-url">지정된 경로 또는 URL로 리디렉션</h3>
<p>예를 들어, 지정된 경로 또는 URL로 클라이언트를 리디렉션하고 싶은 경우 양식을 제출했습니다.</p>
<p>다음 예제는 <code>/</code> 경로에 클라이언트를 리디렉션하면 양식이 성공적으로 제출됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { name, message } = req.body

  try {
    await handleFormInputAsync({ name, message })
    res.redirect(307, '/')
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  const { name, message } = req.body

  try {
    await handleFormInputAsync({ name, message })
    res.redirect(307, '/')
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<h3 id="adding-typescript-types">TypeScript 유형 추가</h3>
<p><code>NextApiRequest</code> 및 <code>NextApiResponse</code> 유형의 <code>next</code>을 가져 오기로 API Routes를 더 안전한 방식으로 만들 수 있습니다. 또한 해당 제품에 대한 응답 데이터를 입력 할 수 있습니다.</p>
<pre data-lang="ts"><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>NextApiRequest</code>의 몸은 <code>any</code>의 페이로드가 포함되기 때문에 <code>any</code>입니다. 사용하기 전에 실행시에 몸의 유형 / 모양을 검증해야 합니다.</p>
</blockquote>
<h2 id="dynamic-api-routes">Dynamic API Routes</h2>
<p>API Routes는 동적 경로 지원, <code>pages/</code>에 사용되는 동일한 파일 이름 규칙을 따르십시오. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic routes</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/post/[pid].ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { pid } = req.query
  res.end(\`Post: \${pid}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/post/[pid].js"'><code>export default function handler(req, res) {
  const { pid } = req.query
  res.end(\`Post: \${pid}\`)
}</code></pre>
<p>이제 <code>/api/post/abc</code>에 요청은 텍스트에 응답합니다. <code>Post: abc</code>.</p>
<h3 id="catch-all-api-routes">모든 API 경로 배치</h3>
<p>API Routes는 부류 안쪽에 3개의 점 (<code>...</code>)를 추가해서 모든 경로를 붙잡기 위하여 확장될 수 있습니다. 예를 들면:</p>
<ul>
<li><code>pages/api/post/[...slug].js</code> 경기 <code>/api/post/a</code>, 뿐만 아니라 <code>/api/post/a/b</code>, <code>/api/post/a/b/c</code> 등.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>slug</code>과 같은 다른 이름을 사용할 수 있습니다: <code>[...param]</code></p>
</blockquote>
<p>일치된 매개변수는 <code>query</code> 매개변수 (예에서 <code>slug</code>)로 페이지에 보내지고, 항상 배열이, 그래서, 경로 <code>/api/post/a</code>는 뒤에 오는 <code>query</code> 목표가 있을 것입니다:</p>
<pre data-lang="json"><code>{ "slug": ["a"] }</code></pre>
<p>그리고 <code>/api/post/a/b</code>의 경우, 다른 어떤 일치 경로, 새로운 매개 변수는 배열에 추가됩니다, 같은:</p>
<pre data-lang="json"><code>{ "slug": ["a", "b"] }</code></pre>
<p>예를 들어</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/post/[...slug].ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query
  res.end(\`Post: \${slug.join(', ')}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/post/[...slug].js"'><code>export default function handler(req, res) {
  const { slug } = req.query
  res.end(\`Post: \${slug.join(', ')}\`)
}</code></pre>
<p>이제 <code>/api/post/a/b/c</code>에 요청은 텍스트에 응답합니다. <code>Post: a, b, c</code>.</p>
<h3 id="optional-catch-all-api-routes">선택 사항이 모든 API 경로에 잡는</h3>
<p>모든 경로는 더블 브래킷 (<code>[[...slug]]</code>)의 매개 변수를 포함해서 선택 가능할 수 있습니다.</p>
<p>예를 들어, 페이지<code>/api/post</code>/[[...slug]]].js는 <code>/api/post</code>, <code>/api/post/a</code>, <code>/api/post/a/b</code>와 일치합니다.</p>
<p>모든 캐치와 옵션 캐치의 주요 차이는 선택 사항, 매개 변수없이 경로는 또한 일치 (<code>/api/post</code> 위의 예).</p>
<p><code>query</code> 객체는 다음과 같습니다.</p>
<pre data-lang="json"><code>{ } // GET \`/api/post\` (empty object)
{ "slug": ["a"] } // \`GET /api/post/a\` (single-element array)
{ "slug": ["a", "b"] } // \`GET /api/post/a/b\` (multi-element array)</code></pre>
<h3 id="caveats">동굴</h3>
<ul>
<li>Predefined API 경로는 동적 API 경로에 우선적으로 진행되며, 동적 API 경로는 모든 API 경로에 붙잡습니다. 다음 예제를 살펴보십시오.<ul>
<li><code>pages/api/post/create.js</code> - <code>/api/post/create</code> 일치</li>
<li><code>pages/api/post/[pid].js</code> - <code>/api/post/1</code>, <code>/api/post/abc</code> 등 일치합니다. 그러나 <code>/api/post/create</code>는 아닙니다</li>
<li><code>pages/api/post/[...slug].js</code> - <code>/api/post/1/2</code>, <code>/api/post/a/b/c</code> 등 일치합니다. 그러나 <code>/api/post/create</code>, <code>/api/post/abc</code>가 아닙니다.</li>
</ul>
</li>
</ul>
<h2 id="streaming-responses">스트리밍 응답</h2>
<p>페이지 라우터는 API 루트와 스트리밍 응답을 지원하지만, Next.js 14+에 있는 경우 앱 라우터를 통합하고 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>를 사용하여, 우리는 incrementally를 추천합니다.</p>
<p>여기서 API Route에서 <code>writeHead</code>로 응답을 스트림 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-store',
  })
  let i = 0
  while (i &lt; 10) {
    res.write(\`data: \${i}\\n\\n\`)
    i++
    await new Promise((resolve) =&gt; setTimeout(resolve, 1000))
  }
  res.end()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-store',
  })
  let i = 0
  while (i &lt; 10) {
    res.write(\`data: \${i}\\n\\n\`)
    i++
    await new Promise((resolve) =&gt; setTimeout(resolve, 1000))
  }
  res.end()
}</code></pre>
`,
  en: `<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-middleware">API Routes Request Helpers</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-graphql">API Routes with GraphQL</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-rest">API Routes with REST</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-cors">API Routes with CORS</a></li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using the App Router, you can use <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> instead of API Routes.</p>
</blockquote>
<p>API routes provide a solution to build a <strong>public API</strong> with Next.js.</p>
<p>Any file inside the folder <code>pages/api</code> is mapped to <code>/api/*</code> and will be treated as an API endpoint instead of a <code>page</code>. They are server-side only bundles and won't increase your client-side bundle size.</p>
<p>For example, the following API route returns a JSON response with a status code of <code>200</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>API Routes <a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">do not specify CORS headers</a>, meaning they are <strong>same-origin only</strong> by default. You can customize such behavior by wrapping the request handler with the <a href="https://github.com/vercel/next.js/tree/canary/examples/api-routes-cors">CORS request helpers</a>.</li>
<li>API Routes can't be used with <a href="#/docs/pages/guides/static-exports">static exports</a>. However, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> in the App Router can.</li>
<li>API Routes will be affected by <a href="#/docs/pages/api-reference/config/next-config-js/pageExtensions"><code>pageExtensions</code> configuration</a> in <code>next.config.js</code>.</li>
</ul>
</blockquote>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // ...
}</code></pre>
<ul>
<li><code>req</code>: An instance of <a href="https://nodejs.org/api/http.html#class-httpincomingmessage">http.IncomingMessage</a></li>
<li><code>res</code>: An instance of <a href="https://nodejs.org/api/http.html#class-httpserverresponse">http.ServerResponse</a></li>
</ul>
<h2 id="http-methods">HTTP Methods</h2>
<p>To handle different HTTP methods in an API route, you can use <code>req.method</code> in your request handler, like so:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    // Process a POST request
  } else {
    // Handle any other HTTP method
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  if (req.method === 'POST') {
    // Process a POST request
  } else {
    // Handle any other HTTP method
  }
}</code></pre>
<h2 id="request-helpers">Request Helpers</h2>
<p>API Routes provide built-in request helpers which parse the incoming request (<code>req</code>):</p>
<ul>
<li><code>req.cookies</code> - An object containing the cookies sent by the request. Defaults to <code>{}</code></li>
<li><code>req.query</code> - An object containing the <a href="https://en.wikipedia.org/wiki/Query_string">query string</a>. Defaults to <code>{}</code></li>
<li><code>req.body</code> - An object containing the body parsed by <code>content-type</code>, or <code>null</code> if no body was sent</li>
</ul>
<h3 id="custom-config">Custom config</h3>
<p>Every API Route can export a <code>config</code> object to change the default configuration, which is the following:</p>
<pre data-lang="js"><code>export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
  // Specifies the maximum allowed duration for this function to execute (in seconds)
  maxDuration: 5,
}</code></pre>
<p><code>bodyParser</code> is automatically enabled. If you want to consume the body as a <code>Stream</code> or with <a href="https://www.npmjs.com/package/raw-body"><code>raw-body</code></a>, you can set this to <code>false</code>.</p>
<p>One use case for disabling the automatic <code>bodyParser</code> is to allow you to verify the raw body of a <strong>webhook</strong> request, for example <a href="https://docs.github.com/en/developers/webhooks-and-events/webhooks/securing-your-webhooks#validating-payloads-from-github">from GitHub</a>.</p>
<pre data-lang="js"><code>export const config = {
  api: {
    bodyParser: false,
  },
}</code></pre>
<p><code>bodyParser.sizeLimit</code> is the maximum size allowed for the parsed body, in any format supported by <a href="https://github.com/visionmedia/bytes.js">bytes</a>, like so:</p>
<pre data-lang="js"><code>export const config = {
  api: {
    bodyParser: {
      sizeLimit: '500kb',
    },
  },
}</code></pre>
<p><code>externalResolver</code> is an explicit flag that tells the server that this route is being handled by an external resolver like <em>express</em> or <em>connect</em>. Enabling this option disables warnings for unresolved requests.</p>
<pre data-lang="js"><code>export const config = {
  api: {
    externalResolver: true,
  },
}</code></pre>
<p><code>responseLimit</code> is automatically enabled, warning when an API Routes' response body is over 4MB.</p>
<p>If you are not using Next.js in a serverless environment, and understand the performance implications of not using a CDN or dedicated media host, you can set this limit to <code>false</code>.</p>
<pre data-lang="js"><code>export const config = {
  api: {
    responseLimit: false,
  },
}</code></pre>
<p><code>responseLimit</code> can also take the number of bytes or any string format supported by <code>bytes</code>, for example <code>1000</code>, <code>'500kb'</code> or <code>'3mb'</code>.
This value will be the maximum response size before a warning is displayed. Default is 4MB. (see above)</p>
<pre data-lang="js"><code>export const config = {
  api: {
    responseLimit: '8mb',
  },
}</code></pre>
<h2 id="response-helpers">Response Helpers</h2>
<p>The <a href="https://nodejs.org/api/http.html#http_class_http_serverresponse">Server Response object</a>, (often abbreviated as <code>res</code>) includes a set of Express.js-like helper methods to improve the developer experience and increase the speed of creating new API endpoints.</p>
<p>The included helpers are:</p>
<ul>
<li><code>res.status(code)</code> - A function to set the status code. <code>code</code> must be a valid <a href="https://en.wikipedia.org/wiki/List_of_HTTP_status_codes">HTTP status code</a></li>
<li><code>res.json(body)</code> - Sends a JSON response. <code>body</code> must be a <a href="https://developer.mozilla.org/docs/Glossary/Serialization">serializable object</a></li>
<li><code>res.send(body)</code> - Sends the HTTP response. <code>body</code> can be a <code>string</code>, an <code>object</code> or a <code>Buffer</code></li>
<li><code>res.redirect([status,] path)</code> - Redirects to a specified path or URL. <code>status</code> must be a valid <a href="https://en.wikipedia.org/wiki/List_of_HTTP_status_codes">HTTP status code</a>. If not specified, <code>status</code> defaults to "307" "Temporary redirect".</li>
<li><code>res.revalidate(urlPath)</code> - <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">Revalidate a page on demand</a> using <code>getStaticProps</code>. <code>urlPath</code> must be a <code>string</code>.</li>
</ul>
<h3 id="setting-the-status-code-of-a-response">Setting the status code of a response</h3>
<p>When sending a response back to the client, you can set the status code of the response.</p>
<p>The following example sets the status code of the response to <code>200</code> (<code>OK</code>) and returns a <code>message</code> property with the value of <code>Hello from Next.js!</code> as a JSON response:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<h3 id="sending-a-json-response">Sending a JSON response</h3>
<p>When sending a response back to the client you can send a JSON response, this must be a <a href="https://developer.mozilla.org/docs/Glossary/Serialization">serializable object</a>.
In a real world application you might want to let the client know the status of the request depending on the result of the requested endpoint.</p>
<p>The following example sends a JSON response with the status code <code>200</code> (<code>OK</code>) and the result of the async operation. It's contained in a try catch block to handle any errors that may occur, with the appropriate status code and error message caught and sent back to the client:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const result = await someAsyncOperation()
    res.status(200).json({ result })
  } catch (err) {
    res.status(500).json({ error: 'failed to load data' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  try {
    const result = await someAsyncOperation()
    res.status(200).json({ result })
  } catch (err) {
    res.status(500).json({ error: 'failed to load data' })
  }
}</code></pre>
<h3 id="sending-an-http-response">Sending an HTTP response</h3>
<p>Sending an HTTP response works the same way as when sending a JSON response. The only difference is that the response body can be a <code>string</code>, an <code>object</code> or a <code>Buffer</code>.</p>
<p>The following example sends an HTTP response with the status code <code>200</code> (<code>OK</code>) and the result of the async operation.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const result = await someAsyncOperation()
    res.status(200).send({ result })
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  try {
    const result = await someAsyncOperation()
    res.status(200).send({ result })
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<h3 id="redirects-to-a-specified-path-or-url">Redirects to a specified path or URL</h3>
<p>Taking a form as an example, you may want to redirect your client to a specified path or URL once they have submitted the form.</p>
<p>The following example redirects the client to the <code>/</code> path if the form is successfully submitted:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { name, message } = req.body

  try {
    await handleFormInputAsync({ name, message })
    res.redirect(307, '/')
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  const { name, message } = req.body

  try {
    await handleFormInputAsync({ name, message })
    res.redirect(307, '/')
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
}</code></pre>
<h3 id="adding-typescript-types">Adding TypeScript types</h3>
<p>You can make your API Routes more type-safe by importing the <code>NextApiRequest</code> and <code>NextApiResponse</code> types from <code>next</code>, in addition to those, you can also type your response data:</p>
<pre data-lang="ts"><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The body of <code>NextApiRequest</code> is <code>any</code> because the client may include any payload. You should validate the type/shape of the body at runtime before using it.</p>
</blockquote>
<h2 id="dynamic-api-routes">Dynamic API Routes</h2>
<p>API Routes support <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic routes</a>, and follow the same file naming rules used for <code>pages/</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/post/[pid].ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { pid } = req.query
  res.end(\`Post: \${pid}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/post/[pid].js"'><code>export default function handler(req, res) {
  const { pid } = req.query
  res.end(\`Post: \${pid}\`)
}</code></pre>
<p>Now, a request to <code>/api/post/abc</code> will respond with the text: <code>Post: abc</code>.</p>
<h3 id="catch-all-api-routes">Catch all API routes</h3>
<p>API Routes can be extended to catch all paths by adding three dots (<code>...</code>) inside the brackets. For example:</p>
<ul>
<li><code>pages/api/post/[...slug].js</code> matches <code>/api/post/a</code>, but also <code>/api/post/a/b</code>, <code>/api/post/a/b/c</code> and so on.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can use names other than <code>slug</code>, such as: <code>[...param]</code></p>
</blockquote>
<p>Matched parameters will be sent as a query parameter (<code>slug</code> in the example) to the page, and it will always be an array, so, the path <code>/api/post/a</code> will have the following <code>query</code> object:</p>
<pre data-lang="json"><code>{ "slug": ["a"] }</code></pre>
<p>And in the case of <code>/api/post/a/b</code>, and any other matching path, new parameters will be added to the array, like so:</p>
<pre data-lang="json"><code>{ "slug": ["a", "b"] }</code></pre>
<p>For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/post/[...slug].ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query
  res.end(\`Post: \${slug.join(', ')}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/post/[...slug].js"'><code>export default function handler(req, res) {
  const { slug } = req.query
  res.end(\`Post: \${slug.join(', ')}\`)
}</code></pre>
<p>Now, a request to <code>/api/post/a/b/c</code> will respond with the text: <code>Post: a, b, c</code>.</p>
<h3 id="optional-catch-all-api-routes">Optional catch all API routes</h3>
<p>Catch all routes can be made optional by including the parameter in double brackets (<code>[[...slug]]</code>).</p>
<p>For example, <code>pages/api/post/[[...slug]].js</code> will match <code>/api/post</code>, <code>/api/post/a</code>, <code>/api/post/a/b</code>, and so on.</p>
<p>The main difference between catch all and optional catch all routes is that with optional, the route without the parameter is also matched (<code>/api/post</code> in the example above).</p>
<p>The <code>query</code> objects are as follows:</p>
<pre data-lang="json"><code>{ } // GET \`/api/post\` (empty object)
{ "slug": ["a"] } // \`GET /api/post/a\` (single-element array)
{ "slug": ["a", "b"] } // \`GET /api/post/a/b\` (multi-element array)</code></pre>
<h3 id="caveats">Caveats</h3>
<ul>
<li>Predefined API routes take precedence over dynamic API routes, and dynamic API routes over catch all API routes. Take a look at the following examples:<ul>
<li><code>pages/api/post/create.js</code> - Will match <code>/api/post/create</code></li>
<li><code>pages/api/post/[pid].js</code> - Will match <code>/api/post/1</code>, <code>/api/post/abc</code>, etc. But not <code>/api/post/create</code></li>
<li><code>pages/api/post/[...slug].js</code> - Will match <code>/api/post/1/2</code>, <code>/api/post/a/b/c</code>, etc. But not <code>/api/post/create</code>, <code>/api/post/abc</code></li>
</ul>
</li>
</ul>
<h2 id="streaming-responses">Streaming responses</h2>
<p>While the Pages Router does support streaming responses with API Routes, we recommend incrementally adopting the App Router and using <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> if you are on Next.js 14+.</p>
<p>Here's how you can stream a response from an API Route with <code>writeHead</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-store',
  })
  let i = 0
  while (i &lt; 10) {
    res.write(\`data: \${i}\\n\\n\`)
    i++
    await new Promise((resolve) =&gt; setTimeout(resolve, 1000))
  }
  res.end()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default async function handler(req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-store',
  })
  let i = 0
  while (i &lt; 10) {
    res.write(\`data: \${i}\\n\\n\`)
    i++
    await new Promise((resolve) =&gt; setTimeout(resolve, 1000))
  }
  res.end()
}</code></pre>
`
})
