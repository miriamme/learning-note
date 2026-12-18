registerDocument("/docs/pages/guides/custom-server", {
  ko: `<p>Next.js는 기본적으로 <code>next start</code>을 가진 자체 서버를 포함합니다. 기존 백엔드가 있는 경우, Next.js (이는 사용자 정의 서버가 아닙니다)로 여전히 사용할 수 있습니다. custom Next.js 서버는 프로그래밍 가능한 사용자 정의 패턴을 위해 서버를 시작합니다. 시간의 대다수, 당신은이 접근을 필요로하지 않을 것입니다. 그러나, 당신이 거부 할 필요가 있다면 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>사용자 정의 서버를 사용 하기 전에, 그것은 단지 사용 해야 하는 마음에서 유지 Next.js의 통합 라우터는 당신의 응용 요구에 맞게 수 없습니다.</li>
<li>독립 출력 모드를 사용할 때 사용자 정의 서버 파일을 추적하지 않습니다. 이 모드는 별도의 최소 <code>server.js</code> 파일을 출력합니다. 이들은 함께 사용할 수 없습니다.</li>
</ul>
</blockquote>
<p>custom server의 다음 예제를 살펴보십시오. <a href="https://github.com/vercel/next.js/tree/canary/examples/custom-server">↗ following example</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="server.ts"'><code>import { createServer } from 'http'
import next from 'next'

const port = parseInt(process.env.PORT || '3000', 10)
const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

app.prepare().then(() =&gt; {
  createServer((req, res) =&gt; {
    handle(req, res)
  }).listen(port)

  console.log(
    \`&gt; Server listening at http://localhost:\${port} as \${
      dev ? 'development' : process.env.NODE_ENV
    }\`
  )
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="server.js"'><code>import { createServer } from 'http'
import next from 'next'

const port = parseInt(process.env.PORT || '3000', 10)
const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

app.prepare().then(() =&gt; {
  createServer((req, res) =&gt; {
    handle(req, res)
  }).listen(port)

  console.log(
    \`&gt; Server listening at http://localhost:\${port} as \${
      dev ? 'development' : process.env.NODE_ENV
    }\`
  )
})</code></pre>
<blockquote>
<p><code>handle</code>을 호출하기 전에 자신의 응답 헤더를 설정: Next.js는 <code>handle(req, res)</code> 내부의 응답을 보내 시작, 그래서 약속 <code>res.headersSent</code>이 이미 <code>true</code>이고 나중에 <code>res.setHeader()</code> 통화는 조용히 버려. <code>Set-Cookie</code>과 같은 헤더를 설정하기 전에 Next.js에 요청을 핸딩하기 전에:</p>
<pre data-lang="js"><code>res.setHeader('Set-Cookie', 'sessionId=abc123; Max-Age=2592000')

await handle(req, res)</code></pre>
<p>같은 주문은 Exp<code>res</code>s의 Fastify 또는 <code>res</code>의 예를 들어 <code>reply.raw</code>을 위해 다른 프레임워크에서 Next.js를 감싸는 경우 적용됩니다.</p>
</blockquote>
<blockquote>
<p><code>server.js</code>은 Next.js Compiler 또는 bundling 프로세스를 통해 실행되지 않습니다. 구문 및 소스 코드를 확인하면 현재 Node.js 버전과 호환됩니다. 예를 들어. <a href="https://github.com/vercel/next.js/tree/canary/examples/custom-server">↗ View an example</a></p>
</blockquote>
<p>사용자 정의 서버를 실행하려면 <code>scripts</code>에서 <code>package.json</code>를 업데이트해야 합니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "node server.js",
    "build": "next build",
    "start": "NODE_ENV=production node server.js"
  }
}</code></pre>
<p>또는 <code>nodemon</code>(<a href="https://github.com/vercel/next.js/tree/canary/examples/custom-server">example</a>)을 설정할 수 있습니다. 사용자 정의 서버는 다음 가져오기를 사용하여 Next.js 애플리케이션을 사용하여 서버를 연결합니다.</p>
<pre data-lang="js"><code>import next from 'next'

const app = next({})</code></pre>
<p>위의 다음 가져오기는 다음과 같은 옵션으로 객체를 수신하는 함가져오기니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>conf</code></td>
<td><code>Object</code></td>
<td><code>next.config.js</code>에서 사용할 수 있는 동일한 객체. <code>{}</code>로 기본값</td>
</tr>
<tr>
<td><code>dev</code></td>
<td><code>Boolean</code></td>
<td>(선택 사항) dev 모드에서 Next.js를 실행하지 못합니다. <code>false</code>에 기본값</td>
</tr>
<tr>
<td><code>dir</code></td>
<td><code>String</code></td>
<td>(선택 사항) Next.js 프로젝트의 위치. <code>'.'</code>에 기본값</td>
</tr>
<tr>
<td><code>quiet</code></td>
<td><code>Boolean</code></td>
<td>(선택 사항) 서버 정보를 포함하는 오류 메시지 숨기기. <code>false</code> 과의 기본값</td>
</tr>
<tr>
<td><code>hostname</code></td>
<td><code>String</code></td>
<td>(선택 사항) 서버가 뒤에 실행되는 호스트명</td>
</tr>
<tr>
<td><code>port</code></td>
<td><code>Number</code></td>
<td>(선택) 서버는 뒤에 달리는 항구</td>
</tr>
<tr>
<td><code>httpServer</code></td>
<td><code>node:http#Server</code></td>
<td>(선택 사항) 다음의 HTTP Server.js가 뒤에 실행됩니다.</td>
</tr>
<tr>
<td><code>turbopack</code></td>
<td><code>Boolean</code></td>
<td>(선택) 사용 가능한 Turbopack (기본값에 의해 사용)</td>
</tr>
<tr>
<td><code>webpack</code></td>
<td><code>Boolean</code></td>
<td>(선택 사항) 웹팩</td>
</tr>
</tbody></table>
<p>반환된 <code>app</code>은 다음을 사용할 수 있습니다.js 핸들 요청을 필요에 따라.</p>
<h2 id="disabling-file-system-routing">파일 시스템 라우팅 해제</h2>
<p>기본적으로 <code>Next</code>은 파일명과 일치하는 경로의 밑에 <code>pages</code> 폴더에 각 파일을 봉사합니다. 프로젝트가 사용자 정의 서버를 사용한다면, 이 행동은 SEO 및 UX에 문제가 발생할 수 있는 여러 경로에서 제공되는 동일한 내용에 발생할 수 있습니다.</p>
<p>이 동작을 비활성화하고 <code>pages</code>의 파일에 따라 라우팅을 방지하기 위해 <code>next.config.js</code>를 열고 <code>useFileSystemPublicRoutes</code> 구성을 비활성화하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  useFileSystemPublicRoutes: false,
}</code></pre>
<blockquote>
<p><code>useFileSystemPublicRoutes</code>이 SSR에서 파일명 경로를 비활성화하는 것을 참고하십시오. 클라이언트 측 routing은 여전히 그 경로에 액세스 할 수 있습니다. 이 옵션을 사용할 때, 당신은 프로그래밍 할 수없는 경로에 탐색에 대해 감시해야 합니다.</p>
</blockquote>
<blockquote>
<p>클라이언트 측 라우터를 구성하고 싶을 수도 있습니다. 클라이언트 측은 파일명 경로를 리디렉션합니다. <a href="#/docs/pages/api-reference/functions/use-router#routerbeforepopstate">router.beforePopState</a>을 참조합니다.</p>
</blockquote>
`,
  en: `<p>Next.js includes its own server with <code>next start</code> by default. If you have an existing backend, you can still use it with Next.js (this is not a custom server). A custom Next.js server allows you to programmatically start a server for custom patterns. The majority of the time, you will not need this approach. However, it's available if you need to eject.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Before deciding to use a custom server, keep in mind that it should only be used when the integrated router of Next.js can't meet your app requirements.</li>
<li>When using standalone output mode, it does not trace custom server files. This mode outputs a separate minimal <code>server.js</code> file, instead. These cannot be used together.</li>
</ul>
</blockquote>
<p>Take a look at the <a href="https://github.com/vercel/next.js/tree/canary/examples/custom-server">following example</a> of a custom server:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="server.ts"'><code>import { createServer } from 'http'
import next from 'next'

const port = parseInt(process.env.PORT || '3000', 10)
const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

app.prepare().then(() =&gt; {
  createServer((req, res) =&gt; {
    handle(req, res)
  }).listen(port)

  console.log(
    \`&gt; Server listening at http://localhost:\${port} as \${
      dev ? 'development' : process.env.NODE_ENV
    }\`
  )
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="server.js"'><code>import { createServer } from 'http'
import next from 'next'

const port = parseInt(process.env.PORT || '3000', 10)
const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

app.prepare().then(() =&gt; {
  createServer((req, res) =&gt; {
    handle(req, res)
  }).listen(port)

  console.log(
    \`&gt; Server listening at http://localhost:\${port} as \${
      dev ? 'development' : process.env.NODE_ENV
    }\`
  )
})</code></pre>
<blockquote>
<p><strong>Set your own response headers before calling <code>handle</code></strong>: Next.js begins sending the response inside <code>handle(req, res)</code>, so by the time its promise resolves <code>res.headersSent</code> is already <code>true</code> and any later <code>res.setHeader()</code> call is silently discarded. Set headers you own, such as <code>Set-Cookie</code>, before handing the request to Next.js:</p>
<pre data-lang="js"><code>res.setHeader('Set-Cookie', 'sessionId=abc123; Max-Age=2592000')

await handle(req, res)</code></pre>
<p>The same ordering applies when wrapping Next.js in another framework, for example <code>reply.raw</code> in Fastify or <code>res</code> in Express.</p>
</blockquote>
<blockquote>
<p><code>server.js</code> does not run through the Next.js Compiler or bundling process. Make sure the syntax and source code this file requires are compatible with the current Node.js version you are using. <a href="https://github.com/vercel/next.js/tree/canary/examples/custom-server">View an example</a>.</p>
</blockquote>
<p>To run the custom server, you'll need to update the <code>scripts</code> in <code>package.json</code> like so:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "node server.js",
    "build": "next build",
    "start": "NODE_ENV=production node server.js"
  }
}</code></pre>
<p>Alternatively, you can set up <code>nodemon</code> (<a href="https://github.com/vercel/next.js/tree/canary/examples/custom-server">example</a>). The custom server uses the following import to connect the server with the Next.js application:</p>
<pre data-lang="js"><code>import next from 'next'

const app = next({})</code></pre>
<p>The above <code>next</code> import is a function that receives an object with the following options:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>conf</code></td>
<td><code>Object</code></td>
<td>The same object you would use in <code>next.config.js</code>. Defaults to <code>{}</code></td>
</tr>
<tr>
<td><code>dev</code></td>
<td><code>Boolean</code></td>
<td>(<em>Optional</em>) Whether or not to launch Next.js in dev mode. Defaults to <code>false</code></td>
</tr>
<tr>
<td><code>dir</code></td>
<td><code>String</code></td>
<td>(<em>Optional</em>) Location of the Next.js project. Defaults to <code>'.'</code></td>
</tr>
<tr>
<td><code>quiet</code></td>
<td><code>Boolean</code></td>
<td>(<em>Optional</em>) Hide error messages containing server information. Defaults to <code>false</code></td>
</tr>
<tr>
<td><code>hostname</code></td>
<td><code>String</code></td>
<td>(<em>Optional</em>) The hostname the server is running behind</td>
</tr>
<tr>
<td><code>port</code></td>
<td><code>Number</code></td>
<td>(<em>Optional</em>) The port the server is running behind</td>
</tr>
<tr>
<td><code>httpServer</code></td>
<td><code>node:http#Server</code></td>
<td>(<em>Optional</em>) The HTTP Server that Next.js is running behind</td>
</tr>
<tr>
<td><code>turbopack</code></td>
<td><code>Boolean</code></td>
<td>(<em>Optional</em>) Enable Turbopack (enabled by default)</td>
</tr>
<tr>
<td><code>webpack</code></td>
<td><code>Boolean</code></td>
<td>(<em>Optional</em>) Enable webpack</td>
</tr>
</tbody></table>
<p>The returned <code>app</code> can then be used to let Next.js handle requests as required.</p>
<h2 id="disabling-file-system-routing">Disabling file-system routing</h2>
<p>By default, <code>Next</code> will serve each file in the <code>pages</code> folder under a pathname matching the filename. If your project uses a custom server, this behavior may result in the same content being served from multiple paths, which can present problems with SEO and UX.</p>
<p>To disable this behavior and prevent routing based on files in <code>pages</code>, open <code>next.config.js</code> and disable the <code>useFileSystemPublicRoutes</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  useFileSystemPublicRoutes: false,
}</code></pre>
<blockquote>
<p>Note that <code>useFileSystemPublicRoutes</code> disables filename routes from SSR; client-side routing may still access those paths. When using this option, you should guard against navigation to routes you do not want programmatically.</p>
</blockquote>
<blockquote>
<p>You may also wish to configure the client-side router to disallow client-side redirects to filename routes; for that refer to <a href="#/docs/pages/api-reference/functions/use-router#routerbeforepopstate"><code>router.beforePopState</code></a>.</p>
</blockquote>
`
})
