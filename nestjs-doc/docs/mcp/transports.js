registerDocument("/mcp/transports", {
  ko: `<p>서버는 두 개의 전송을 통해 제공됩니다. Nest 애플리케이션에서 이미 네트워크에 연결하고, 독립 애플리케이션 컨텍스트에서, 서버가 로컬 프로세스로 실행되는 조수에 대해 네트워크에 연결되는 조수에 대한 스트림 가능한 HTTP. 둘 다 동일한 공구, 자원 및 신속한 봉사합니다.</p>
<h2 id="the-http-endpoint">HTTP 엔드포인트</h2>
<p>endpoint는 모듈이 <code>path</code> (기본 <code>'mcp'</code>)에서 추가되는 컨트롤러입니다. 글로벌 접두사, 버전, 중간웨어, CORS 및 HTTP 가드가 모든 경로로 적용되므로 <code>app.setGlobalPrefix('api')</code>에서 <code>/api/mcp</code>, <code>app.setGlobalPrefix('api', { exclude: ['mcp'] })</code>에서 <code>/mcp</code>로 유지됩니다. <code>endpointVersion</code>은 버전이 버전이 (<code>VERSION_NEUTRAL</code> <code>defaultVersion</code>에도 불구하고 <code>/mcp</code>에 유지)에있을 때 버전이 설정되며 <code>decorators</code>은 <code>[Public()]</code>과 같은 클래스 <code>decorators</code>을 적용하여 글로벌 인증 가드 또는 <code>[UseGuards(ApiKeyGuard)]</code>에서 면제됩니다.</p>
<p>직접 에이전트 통화만 서버, 오히려 사용자보다 조수, OAuth없이 할 수 있습니다. endpoint의 경로에 대한 가드는 대신 API 키를 확인합니다. 원격 서버에 연결하면 요청 헤더로 보낼 수 있습니다.</p>
<pre data-lang='typescript title="api-key.guard.ts"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import type { Request } from 'express';
import { createHash, timingSafeEqual } from 'node:crypto';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest&lt;Request&gt;();
    const key = process.env.MCP_API_KEY;
    const given = request.headers['x-api-key'];
    return !!key &amp;&amp; typeof given === 'string' &amp;&amp; sameSecret(given, key);
  }
}

/** Compares in constant time, so response times don't give the key away. */
function sameSecret(given: string, expected: string): boolean {
  const digest = (value: string) =&gt; createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  decorators: [UseGuards(ApiKeyGuard)],
}),</code></pre>
<p>열쇠가 없는 요청은 어떤 MCP 메시지가 읽기 전에 403를 얻게 됩니다.</p>
<p>모든 요청을 안정적으로 제공합니다. 각 요청은 서버 인스턴스를 자체로 얻고 요청 사이에 아무것도 보관합니다. Load Balancer가 끝나는 몇 가지 인스턴스는 세션 친화도가 없으며 아무것도 공유하지 않습니다. 2026-07-28 프로토콜 개정의 클라이언트와 2025의 한 사람이 동일한 엔드포인트에 제공; <code>http: { legacy: 'reject' }</code>은 2026-07-28 만한다.</p>
<p>2026-07-28 요청은 JSON 몸과 응답하거나 진행 알림과 같은 결과 전에 서버를 능동적 이벤트의 스트림으로합니다. <code>http: { responseMode: 'json' }</code> 결코 스트림, 및 낙하 진행 알림; <code>'sse'</code> 항상 스트림.</p>
<p>생산에 있는 몇몇 조정 사정:</p>
<ul>
<li><strong>다른 사이트에서 페이지.</strong> endpoint는 <code>Origin</code> 헤더를 확인합니다. 다른 사이트에서 웹 페이지의 요청은 사용자의 브라우저에 의해 만들어 403을 얻습니다. <code>Origin</code> 헤더 패스가없는 요청, 그래서 조수, CLI 및 호스트 커넥터, 브라우저가 아닌 아무도를 보내지 않는, 비공개. 기본적으로 <code>localhost</code>, <code>127.0.0.1</code>, <code>[::1]</code>의 페이지만 통해서만 가능합니다. 브라우저 기반 클라이언트를 제공하기 위해 호스트 이름, <code>http: { allowedOrigins: ['support.catstore.example'] }</code> (리스트는 기본을 대체)를 나열하거나 <code>allowedOrigins: false</code>로 체크를 끄십시오.</li>
<li><strong>DNS 재채팅.</strong> 서버는 <code>localhost</code>에 바인딩되어 자신의 도메인이 <code>127.0.0.1</code>로 해결한 페이지에 도달 할 수 있습니다. 해당 도메인은 <code>Host</code>로 전달됩니다. 호스트 서버의 답변을 호스트, <code>http: { allowedHosts: ['localhost', '127.0.0.1', '[::1]'] }</code>, 다른 <code>Host</code> 헤더와 요청은 403을 얻습니다. <code>Host</code> 헤더는 <code>allowedHosts</code>를 설정하지 않는 한 검사되지 않습니다.</li>
<li><strong>몸 크기.</strong> 도구 인수는 요청 몸에 도착합니다. 플랫폼의 신체 파서가 먼저 읽습니다. 기본 제한은 Express 및 Node 어댑터에서 100KB입니다. <code>app.useBodyParser('json', { limit: '4mb' })</code>로 올려주세요.</li>
<li><strong>CORS.</strong> 다른 기원의 브라우저 기반 클라이언트는 두 곳에서 나열되어야합니다. <code>allowedOrigins</code>, hostname 및 CORS 구성으로 <code>Authorization</code>, <code>Content-Type</code>, <code>Mcp-Protocol-Version</code>, <code>Mcp-Method</code> 및 <code>Mcp-Name</code> 요청 헤더를 허용하고 <code>WWW-Authenticate</code> : <code>app.enableCors({ origin: ['https://support.catstore.example'], exposedHeaders: ['WWW-Authenticate'] })</code>을 노출합니다.</li>
</ul>
<p><code>https://support.catstore.example</code>에서 지원 대시보드를 위해 브라우저에서 서버를 호출하고 Express보다 큰 도구 인수가 기본적으로 허용됩니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  http: { allowedOrigins: ['support.catstore.example'] },
}),</code></pre>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
app.useBodyParser('json', { limit: '4mb' });
app.enableCors({
  origin: ['https://support.catstore.example'],
  allowedHeaders: [
    'Authorization',
    'Content-Type',
    'Mcp-Protocol-Version',
    'Mcp-Method',
    'Mcp-Name',
  ],
  exposedHeaders: ['WWW-Authenticate'],
});
await app.listen(3000);</code></pre>
<h2 id="over-stdio">스트로에</h2>
<p>사용자의 기계 (Claude Desktop, Claude Code, IDE)의 조수는 로컬 프로세스로 서버를 시작하고, 그 stdin과 stdout에 이야기 할 수 있습니다. 독립 애플리케이션 컨텍스트에서 동일한 모듈을 세웁니다.</p>
<pre data-lang='typescript title="stdio.ts"'><code>import { NestFactory } from '@nestjs/core';
import { McpStdioLogger, McpStdioServer } from '@nestjs/mcp';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: new McpStdioLogger(),
  });
  await app.get(McpStdioServer).listen();
  await app.close();
}
bootstrap();</code></pre>
<p>stdout는 프로토콜을 운반하고 Nest의 기본 로그는 다음과 같이 쓰입니다. <code>McpStdioLogger</code>은 서버 로그로 클라이언트가 표시하는 레벨을 stderr로 작성합니다. <code>listen()</code>는 클라이언트가 stdin을 닫을 때 해결하고, <code>app.close()</code>는 그 때 가공 출구를 시켰습니다. 스트로에, spec는 OAuth에서, 아니 환경에서 credentials를 가지고, 그래서 <code>scopes</code>는 거기 검사하지 않습니다; 아직도 뛰기 감시하십시오. stdio만 제공하는 애플리케이션에 <code>path: false</code>를 설정합니다.</p>
<p>클라이언트는 명령에서 프로세스를 시작합니다. 데스크탑 조수와 IDE는 이 것과 같은 구성에서, 여기에 서버의 환경 변수와 함께:</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "cat-store": {
      "command": "node",
      "args": ["/path/to/cat-store/dist/stdio.js"],
      "env": { "CAT_STORE_API_KEY": "..." }
    }
  }
}</code></pre>
<p>이 과정은 1명의 사용자, 그들의 기계에, 클라이언트가 그것을 실행하는 긴에 속합니다. OAuth가 없습니다. API 키와 같은 서버가 필요한 것은 클라이언트 패스와 프로바이더가 <code>process.env</code>에서 읽는 환경에서 옵니다. 프로토콜 시대의 클라이언트는 제공; <code>stdio: { legacy: 'reject' }</code>는 2025 핸디크와 함께 개방 된 연결을 거부합니다.</p>
<p>하나의 빌드는 두 개의 운송을 제공 할 수 있습니다 : <code>main.ts</code>은 HTTP 애플리케이션을 시작하고 서버가 <code>stdio.ts</code>를 실행하는 클라이언트.</p>
<h2 id="nestjs-observe">NestJS Observe</h2>
<p><a href="https://observe.nestjs.com">NestJS Observe</a> (<code>@nestjs/observe</code>)를 애플리케이션에서 모든 MCP 통화는 <code>POST /mcp</code>가 아닌 모든 <code>tools/call find-order</code> 또는 <code>resources/read orders://{orderId}</code>를 사용하여 작동합니다. 구성 할 것은 없습니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><code>auth</code>은 네트워크에서 수신 가능한 서버에서 구성되며 <code>resource</code>의 공개 URL이 있습니다.</li>
<li><code>allowedHosts</code> 서버에서 <code>localhost</code>로 묶습니다.</li>
<li>서버로 전화하는 브라우저 기반 클라이언트는 <code>allowedOrigins</code>과 CORS 원산지에서 서버로 전화하는 경우 로컬 호스트의 페이지만 가져옵니다.</li>
<li>몸 파서의 한계 위에 당신의 가장 큰 도구 인수.</li>
<li>도구 설명 및 모델에 대한 <code>.describe()</code> 텍스트: 그들은 모두 당신의 도구에 대해 알고.</li>
<li><code>annotations.readOnlyHint</code>은 아무것도 변경하는 도구에, 그래서 클라이언트는 각 호출하기 전에 사용자를 요청하지 않습니다.</li>
<li>스트로 항목 점에서 <code>McpStdioLogger</code> : 다른 것은 stdout에 쓰여진 프로토콜을 깰.</li>
</ul>
`,
  en: `<p>The server is served over two transports: Streamable HTTP, from the Nest application you already have, for assistants that connect over the network, and stdio, from a standalone application context, for an assistant that launches the server as a local process. Both serve the same tools, resources and prompts.</p>
<h2 id="the-http-endpoint">The HTTP endpoint</h2>
<p>The endpoint is a controller the module adds, at <code>path</code> (default <code>'mcp'</code>): the global prefix, versioning, middleware, CORS and HTTP guards apply to it as to any route, so with <code>app.setGlobalPrefix('api')</code> it's at <code>/api/mcp</code>, and <code>app.setGlobalPrefix('api', { exclude: ['mcp'] })</code> keeps it at <code>/mcp</code>. <code>endpointVersion</code> sets its version when versioning is on (<code>VERSION_NEUTRAL</code> keeps it at <code>/mcp</code> despite a <code>defaultVersion</code>), and <code>decorators</code> applies class decorators to it, such as <code>[Public()]</code> to exempt it from a global authentication guard, or <code>[UseGuards(ApiKeyGuard)]</code>.</p>
<p>A server that only your own agents call, rather than users through an assistant, can do without OAuth. A guard on the endpoint's route checks an API key instead, which clients that connect to remote servers let you send as a request header:</p>
<pre data-lang='typescript title="api-key.guard.ts"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import type { Request } from 'express';
import { createHash, timingSafeEqual } from 'node:crypto';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest&lt;Request&gt;();
    const key = process.env.MCP_API_KEY;
    const given = request.headers['x-api-key'];
    return !!key &amp;&amp; typeof given === 'string' &amp;&amp; sameSecret(given, key);
  }
}

/** Compares in constant time, so response times don't give the key away. */
function sameSecret(given: string, expected: string): boolean {
  const digest = (value: string) =&gt; createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  decorators: [UseGuards(ApiKeyGuard)],
}),</code></pre>
<p>A request without the key gets 403 before any MCP message is read.</p>
<p>It serves every request statelessly: each request gets a server instance of its own, and nothing is kept between requests. Several instances of the application behind a load balancer need no session affinity and share nothing. Clients of the 2026-07-28 protocol revision and of the 2025 ones are served on the same endpoint; <code>http: { legacy: 'reject' }</code> makes it 2026-07-28 only.</p>
<p>A 2026-07-28 request is answered with a JSON body, or with a stream of server-sent events when the method sends something before its result, such as progress notifications. <code>http: { responseMode: 'json' }</code> never streams, and drops progress notifications; <code>'sse'</code> always streams.</p>
<p>A few settings matter in production:</p>
<ul>
<li><strong>Pages from other sites.</strong> The endpoint checks the <code>Origin</code> header: a request from a web page on another site, made by a user's browser, gets 403. A request without an <code>Origin</code> header passes, so assistants, CLIs and hosted connectors, which aren't browsers and send none, are unaffected. By default, only pages on <code>localhost</code>, <code>127.0.0.1</code> and <code>[::1]</code> are let through. To serve a browser-based client, list its hostname, <code>http: { allowedOrigins: ['support.catstore.example'] }</code> (the list replaces the default), or turn the check off with <code>allowedOrigins: false</code>.</li>
<li><strong>DNS rebinding.</strong> A server bound to <code>localhost</code> can also be reached by a page whose own domain resolves to <code>127.0.0.1</code>: its requests name that domain as their <code>Host</code>. Name the hosts the server answers to, <code>http: { allowedHosts: ['localhost', '127.0.0.1', '[::1]'] }</code>, and requests with another <code>Host</code> header get 403. The <code>Host</code> header isn't checked unless you set <code>allowedHosts</code>.</li>
<li><strong>Body size.</strong> Tool arguments arrive in the request body, which your platform's body parser reads first: the default limit is 100 KB on Express and the Node adapter. Raise it with <code>app.useBodyParser('json', { limit: '4mb' })</code>.</li>
<li><strong>CORS.</strong> A browser-based client on another origin needs it listed in both places: in <code>allowedOrigins</code>, by hostname, and in your CORS configuration, which also allows the <code>Authorization</code>, <code>Content-Type</code>, <code>Mcp-Protocol-Version</code>, <code>Mcp-Method</code> and <code>Mcp-Name</code> request headers and exposes <code>WWW-Authenticate</code>: <code>app.enableCors({ origin: ['https://support.catstore.example'], exposedHeaders: ['WWW-Authenticate'] })</code>.</li>
</ul>
<p>For a support dashboard at <code>https://support.catstore.example</code> that calls the server from the browser, with larger tool arguments than Express allows by default:</p>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  http: { allowedOrigins: ['support.catstore.example'] },
}),</code></pre>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
app.useBodyParser('json', { limit: '4mb' });
app.enableCors({
  origin: ['https://support.catstore.example'],
  allowedHeaders: [
    'Authorization',
    'Content-Type',
    'Mcp-Protocol-Version',
    'Mcp-Method',
    'Mcp-Name',
  ],
  exposedHeaders: ['WWW-Authenticate'],
});
await app.listen(3000);</code></pre>
<h2 id="over-stdio">Over stdio</h2>
<p>An assistant on the user's machine (Claude Desktop, Claude Code, an IDE) can launch the server as a local process, and talk to it over its stdin and stdout. Serve the same module from a standalone application context:</p>
<pre data-lang='typescript title="stdio.ts"'><code>import { NestFactory } from '@nestjs/core';
import { McpStdioLogger, McpStdioServer } from '@nestjs/mcp';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: new McpStdioLogger(),
  });
  await app.get(McpStdioServer).listen();
  await app.close();
}
bootstrap();</code></pre>
<p>stdout carries the protocol, and Nest's default logger writes to it: <code>McpStdioLogger</code> writes every level to stderr, which clients show as the server's log. <code>listen()</code> resolves when the client closes stdin, and <code>app.close()</code> then lets the process exit. Over stdio, the spec takes credentials from the environment, not from OAuth, so <code>scopes</code> aren't checked there; guards still run. Set <code>path: false</code> in an application that serves stdio only.</p>
<p>The client starts the process from a command. Desktop assistants and IDEs take it in a configuration like this one, here with an environment variable for the server:</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "cat-store": {
      "command": "node",
      "args": ["/path/to/cat-store/dist/stdio.js"],
      "env": { "CAT_STORE_API_KEY": "..." }
    }
  }
}</code></pre>
<p>The process belongs to one user, on their machine, for as long as the client runs it. There is no OAuth there: what the server needs, such as an API key, comes from the environment the client passes, and your providers read it from <code>process.env</code>. Clients of both protocol eras are served; <code>stdio: { legacy: 'reject' }</code> refuses a connection that opens with the 2025 handshake.</p>
<p>One build can serve both transports: <code>main.ts</code> starts the HTTP application, and clients that launch the server run <code>stdio.ts</code>.</p>
<h2 id="nestjs-observe">NestJS Observe</h2>
<p>With <a href="https://observe.nestjs.com">NestJS Observe</a> (<code>@nestjs/observe</code>) in the application, every MCP call names its operation, <code>tools/call find-order</code> or <code>resources/read orders://{orderId}</code>, instead of all of them being <code>POST /mcp</code>. There is nothing to configure.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><code>auth</code> configured on a server reachable from the network, with <code>resource</code> its public URL.</li>
<li><code>allowedHosts</code> on a server bound to <code>localhost</code>.</li>
<li>The browser-based clients that call the server, if any, in <code>allowedOrigins</code> and in your CORS origins: by default, only pages on localhost get through.</li>
<li>The body parser's limit above your largest tool arguments.</li>
<li>Tool descriptions and <code>.describe()</code> texts written for the model: they're all it knows about your tools.</li>
<li><code>annotations.readOnlyHint</code> on the tools that change nothing, so clients don't ask the user before each call.</li>
<li><code>McpStdioLogger</code> in the stdio entry point: anything else written to stdout breaks the protocol.</li>
</ul>
`
})
