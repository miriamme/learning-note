registerDocument("/mcp/overview", {
  ko: `<p><code>@nestjs/mcp</code>은 모델 Context Protocol (MCP) 서버로 네트 애플리케이션을 전환하여 도구, 리소스 및 프롬프트가 제공한 방법입니다.</p>
<p>고양이 음식을위한 온라인 상점과 공급은 많은 이메일에 답변합니다 : "내 주문은 어디입니까?", "내가 배달 주소를 변경할 수 있습니까?", "주식에서 연어 키블 백입니까?". 지원 팀은 AI 조수 (Claude, ChatGPT, 도움 책상에 대리인)에서 작동하고, 조수는 주문 API가 보는 것을 볼 수 있을 때만 대답할 수 있습니다.</p>
<p><a href="https://modelcontextprotocol.io">Model Context Protocol</a> (MCP)는 보조가 애플리케이션에 도달하는 방법입니다. 이 애플리케이션은 <strong>MCP 서버</strong>를 실행하고, 보조에 3 종류의 것들을 노출, MCP 클라이언트:</p>
<ul>
<li><strong>도구</strong>, 작업 모델은 인수와 통화: 순서를 확인, 그것의 주소를 변경.</li>
<li><strong>리소스</strong>, 클라이언트가 URI에 의해 읽습니다. 카탈로그, 한 주문.</li>
<li><strong>Prompts</strong>, 사용자 선택 템플릿: "이 주문에 대한 답변을 초안".</li>
</ul>
<p><code>@nestjs/mcp</code>는 각 장식품을 사용하여 도구, 리소스 및 프롬프트로 프로바이더의 방법을 회전합니다. 이 웹 사이트는 귀하가 웹 사이트를 탐색하는 동안 귀하의 경험을 향상시키기 위해 쿠키를 사용합니다. 이 쿠키들 중에서 필요에 따라 분류 된 쿠키는 웹 사이트의 기본적인 기능을 수행하는 데 필수적이므로 브라우저에 저장됩니다. 또한이 웹 사이트의 사용 방식을 분석하고 이해하는 데 도움이되는 제 3 자 쿠키를 사용합니다. 이러한 쿠키 중 일부를 선택 해제하면 검색 환경에 영향을 미칠 수 있습니다.</p>
<p>이 튜토리얼에서, 당신은 저장의 주문 API MCP 서버를 줄 것이다:</p>
<ul>
<li>주문 및 배송 주소를 변경하려면 모델이 참조하고 서버 유효성을 확인하십시오. <a href="#/mcp/primitives">↗ 도구</a></li>
<li>리소스로 카탈로그, 각 주문은 리소스 템플릿으로. <a href="#/mcp/primitives#resources">↗ resource</a></li>
<li>답장을 초래하는 데 대한 신속한. <a href="#/mcp/primitives#prompts">↗ prompt</a></li>
<li>지원팀의 변경 주문만 드리며, 각 통화를 로그하는 인터셉터입니다. <a href="#/mcp/primitives#guards-interceptors-pipes-and-filters">↗ guard</a></li>
<li><a href="#/mcp/primitives#authorization">OAuth 2.1</a> HTTP 엔드포인트에 저장의 정체성 프로바이더와, 변경 주문에 대한 범위.</li>
<li><a href="#/mcp/transports#over-stdio">stdio</a>에 동일한 서버, 그리고 메모리에 호출 테스트. <a href="#/mcp/testing">↗ tests</a></li>
</ul>
<blockquote>
<p><strong>Hint</strong>는 OAuth 액세스 토큰, per-team 데이터 및 stdio 항목 포인트를 사용하여 빈 프로젝트에서 테스트 된 코드로 단계로 완전한 MCP 서버 단계를 구축하고 Node.js에서 MCP 서버를 구축하십시오. <a href="#/tutorials/mcp-server">↗ Build an MCP server in Node.js</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p>패키지를 설치, MCP TypeScript SDK는, Zod, schemas에 대한 빌드:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/mcp @modelcontextprotocol/server zod</code></pre>
<blockquote>
<p><strong>Hint</strong> The schemas는 JSON Schema: Zod 4.2 이상과 ArkType을 생성하는 모든 표준 Schema 라이브러리에서 제공 할 수 있습니다, <code>@valibot/to-json-schema</code>에서 <code>toStandardJsonSchema()</code>을 통해 Valibot, 그리고 <code>@modelcontextprotocol/server</code>에서 <code>fromJsonSchema()</code>를 통해 이미 가지고있는 JSON Schema 문서. Zod 3 스키마는 시작에 거부됩니다 : SDK는 JSON Schema로 설정할 수 없습니다. <a href="https://standardschema.dev">↗ Standard Schema</a></p>
</blockquote>
<h2 id="register-the-module">모듈을 등록합니다.</h2>
<p>루트 모듈에서 <code>McpModule</code> 가져 오기. <code>name</code> 및 <code>version</code> 클라이언트에 서버를 식별; <code>instructions</code>는 그것을 사용하는 모델 방법을 알려줍니다 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { McpModule } from '@nestjs/mcp';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'cat-store',
      version: '1.0.0',
      instructions: 'Look orders up with find-order before changing them.',
    }),
    OrdersModule,
  ],
})
export class AppModule {}</code></pre>
<p>모듈은 도구, 리소스 및 애플리케이션의 모든 프로바이더에 대한 프롬프트를 찾습니다. <code>include: [OrdersModule]</code>은 당신이 목록으로 모듈에 검색을 제한합니다.</p>
<p>평소와 같이 애플리케이션을 시작:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();</code></pre>
<p>MCP 엔드포인트는 <code>http://localhost:3000/mcp</code>에서 애플리케이션의 자체 경로 옆에 제공됩니다. 동일한 모듈은 stdio를 통해 제공 될 수 있으며, 로컬 프로세스로 애플리케이션을 실행하는 조수는 다음과 같습니다. 운송을 참조하십시오. <a href="#/mcp/transports">↗ 전송 방식</a></p>
<h2 id="how-a-call-is-served">통화가 제공되는 방법</h2>
<p>애플리케이션이 시작되면, 모듈은 <code>@Tool()</code>, <code>@Resource()</code>, <code>@ResourceTemplate()</code> 및 <code>@Prompt()</code>로 장식 된 방법에 대한 프로바이더를 통해 보입니다. 그것은 JSON Schema로 각 스키마를 한 번 회전하고, 나중에 다른 사람이 깨어있는 일에 실패 : MCP naming 규칙 이외의 도구 이름, MCP namling 규칙, 요청 -scoped 프로바이더, <code>scopes</code> <code>auth</code>없이.</p>
<p>각 HTTP 요청은 endpoint에 다음 제공된다. 모듈은 MCP Server를 구축하여 시작시 찾아오는 것을 위한 것입니다. (모든, 또는 요청시 <code>filter</code>의 선택), <a href="https://github.com/modelcontextprotocol/typescript-sdk">MCP TypeScript SDK</a>는 프로토콜을 말한다. 이 단계를 통해 호출이 진행됩니다.</p>
<ol>
<li><code>auth</code>과, 액세스 토큰은 확인되고, 통화의 범위는 체크됩니다.</li>
<li>SDK는 스키마에 대한 인수를 검증합니다. Arguments는 결코 당신의 방법을 도달하지 않습니다. 모델은 잘못되었는지 말해 다시 시도 할 수 있습니다.</li>
<li>보호는 실행, 그 후에 당신의 interceptors 및 관, 라우트 핸들러의 주위에.</li>
<li>메서드는 인수와 호출의 컨텍스트와 함께 실행됩니다.</li>
<li>MCP 결과가 반환되는 것은 무엇입니까. 예외 필터를 통해 던지는 것은 무엇이며 클라이언트가 이해하는 오류가됩니다.</li>
</ol>
<p>요청 사이에는 서버가 같은 많은 인스턴스로 실행되므로, 어떤 로드밸런서 뒤에도 실행됩니다. stdio에, 1개의 서버는 가공 생활으로 긴 연결을 봉사합니다.</p>
<h2 id="async-configuration">비동기 설정</h2>
<p><code>forRootAsync()</code>는 공장, <code>useClass</code> 또는 <code>useExisting</code> 프로바이더에서 선택권을 가지고 갑니다. <code>path</code>, <code>endpointVersion</code>, <code>decorators</code> 및 <code>imports</code>은 모듈의 경로가 정의 될 때 알려져 있기 때문에 최고 수준의 유지; 공장에서 정적은 인스턴스입니다 :</p>
<pre data-lang="typescript"><code>McpModule.forRootAsync({
  imports: [ConfigModule, AuthModule],
  inject: [ConfigService, IdentityProviderTokenVerifier],
  useFactory: (config: ConfigService, verifier: IdentityProviderTokenVerifier) =&gt; ({
    name: 'cat-store',
    version: config.get('VERSION'),
    auth: {
      verifier,
      resource: config.get('MCP_RESOURCE'),
      authorizationServers: [config.get('IDENTITY_PROVIDER_URL')],
    },
  }),
}),</code></pre>
<h2 id="module-options">모듈 옵션 설명.</h2>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code>, <code>version</code></td>
<td></td>
<td>필수. 서버의 정체성, 클라이언트로 전송</td>
</tr>
<tr>
<td><code>title</code>, <code>description</code>, <code>websiteUrl</code>, <code>icons</code></td>
<td></td>
<td>고객에게 더 많은 것</td>
</tr>
<tr>
<td><code>instructions</code></td>
<td></td>
<td>모델을 서버 사용해야 하는 방법</td>
</tr>
<tr>
<td><code>include</code></td>
<td>각 모듈</td>
<td>프로바이더가 도구, 리소스 및 프롬프트에 대한 검색되는 모듈</td>
</tr>
<tr>
<td><code>filter</code></td>
<td>모든 원시</td>
<td>각 요청 또는 연결이 제공됩니다. <a href="#/mcp/primitives#per-request-visibility">Per-request 가시성</a>을 참조하십시오.</td>
</tr>
<tr>
<td><code>path</code></td>
<td><code>'mcp'</code></td>
<td>HTTP 엔드포인트의 경로. <code>false</code> 아무도. <code>forRootAsync()</code>의 최고 수준</td>
</tr>
<tr>
<td><code>endpointVersion</code></td>
<td></td>
<td>endpoint의 버전, 버전 활성화. <code>forRootAsync()</code>의 최고 수준</td>
</tr>
<tr>
<td><code>decorators</code></td>
<td><code>[]</code></td>
<td>엔드포인트 컨트롤러에 적용된 클래스 데코레이터. <code>forRootAsync()</code>의 최고 수준</td>
</tr>
<tr>
<td><code>imports</code></td>
<td><code>[]</code></td>
<td><code>verifier</code> 클래스 주입를 내보내는 모듈. <code>forRootAsync()</code>의 최고 수준</td>
</tr>
<tr>
<td><code>http.legacy</code></td>
<td><code>'stateless'</code></td>
<td><code>'reject'</code>은 2026-07-28 개정판 만 제공합니다.</td>
</tr>
<tr>
<td><code>http.responseMode</code></td>
<td><code>'auto'</code></td>
<td><code>'json'</code> 또는 <code>'sse'</code> 핀 2026-07-28 요청의 응답 모양</td>
</tr>
<tr>
<td><code>http.allowedOrigins</code></td>
<td><code>localhost</code>, <code>127.0.0.1</code>, <code>[::1]</code></td>
<td>hostnames a request's <code>Origin</code> 헤더는 이름을 수 있습니다. 1개의 패스가 없는 요청. 목록은 기본값을 대체합니다. <code>false</code>는 체크를 해제합니다.</td>
</tr>
<tr>
<td><code>http.allowedHosts</code></td>
<td>체크하지 않습니다.</td>
<td><code>Host</code> 헤더를 호스트 이름에</td>
</tr>
<tr>
<td><code>http.maxRequestBodySize</code></td>
<td>4 MiB</td>
<td>플랫폼을 파싱하지 않았다.</td>
</tr>
<tr>
<td><code>auth.verifier</code></td>
<td></td>
<td><code>verifyAccessToken(token)</code> 클래스 또는 인스턴스</td>
</tr>
<tr>
<td><code>auth.resource</code></td>
<td></td>
<td>서버의 대문 URL, 그리고 그 토큰의 청중</td>
</tr>
<tr>
<td><code>auth.authorizationServers</code></td>
<td></td>
<td>토큰이 허용되는 발행인에게</td>
</tr>
<tr>
<td><code>auth.scopesSupported</code>, <code>auth.requiredScopes</code></td>
<td></td>
<td>광고된 범위, 및 범위 모든 요청 필요</td>
</tr>
<tr>
<td><code>auth.resourceName</code>, <code>auth.resourceDocumentation</code></td>
<td></td>
<td>더 보호 된 리소스 메타 데이터 설명.</td>
</tr>
<tr>
<td><code>stdio.legacy</code></td>
<td><code>'serve'</code></td>
<td><code>'reject'</code>은 2025 핸디케를 열 수있는 연결 거부</td>
</tr>
</tbody></table>
<h2 id="example">예제</h2>
<p>작업 예제는 여기에 있습니다. <a href="https://github.com/nestjs/mcp/tree/master/sample">↗ here</a></p>
`,
  en: `<p><code>@nestjs/mcp</code> turns a Nest application into a Model Context Protocol (MCP) server, whose tools, resources and prompts are methods of your providers.</p>
<p>The online store for cat food and supplies answers a lot of email: "where is my order?", "can I change the delivery address?", "is the salmon kibble back in stock?". The support team works in an AI assistant (Claude, ChatGPT, an agent in their help desk), and the assistant can only answer when it can see what the order API sees.</p>
<p>The <a href="https://modelcontextprotocol.io">Model Context Protocol</a> (MCP) is how an assistant reaches an application. The application runs an <strong>MCP server</strong>, and exposes three kinds of things to the assistant, the <strong>MCP client</strong>:</p>
<ul>
<li><strong>Tools</strong>, actions the model calls with arguments: look up an order, change its address.</li>
<li><strong>Resources</strong>, data the client reads by URI: the catalog, one order.</li>
<li><strong>Prompts</strong>, templates the user picks: "draft a reply about this order".</li>
</ul>
<p><code>@nestjs/mcp</code> turns methods of your providers into tools, resources and prompts with a decorator each. They run through the guards, interceptors, pipes and exception filters your routes use, and the server is served from the Nest application you already have: over Streamable HTTP for remote assistants, and over stdio for one that launches it as a local process.</p>
<p>In this tutorial, you'll give the store's order API an MCP server:</p>
<ul>
<li><a href="#/mcp/primitives">Tools</a> to find an order and to change its delivery address, with schemas the model sees and the server validates.</li>
<li>The catalog as a <a href="#/mcp/primitives#resources">resource</a>, and each order as a resource template.</li>
<li>A <a href="#/mcp/primitives#prompts">prompt</a> for drafting a reply.</li>
<li>A <a href="#/mcp/primitives#guards-interceptors-pipes-and-filters">guard</a> that lets only the support team change orders, and an interceptor that logs each call.</li>
<li><a href="#/mcp/primitives#authorization">OAuth 2.1</a> on the HTTP endpoint, with the store's identity provider, and a scope for changing orders.</li>
<li>The same server over <a href="#/mcp/transports#over-stdio">stdio</a>, and <a href="#/mcp/testing">tests</a> that call it in memory.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> To build a complete MCP server step by step, from an empty project to tested code with OAuth access tokens, per-team data and a stdio entry point, follow <a href="#/tutorials/mcp-server">Build an MCP server in Node.js</a>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>Install the package, the MCP TypeScript SDK it builds on, and Zod, for the schemas:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/mcp @modelcontextprotocol/server zod</code></pre>
<blockquote>
<p><strong>Hint</strong> The schemas can come from any <a href="https://standardschema.dev">Standard Schema</a> library that produces JSON Schema: Zod 4.2 or later and ArkType as they are, Valibot through <code>toStandardJsonSchema()</code> from <code>@valibot/to-json-schema</code>, and a JSON Schema document you already have through <code>fromJsonSchema()</code> from <code>@modelcontextprotocol/server</code>. Zod 3 schemas are refused at startup: the SDK cannot turn them into JSON Schema.</p>
</blockquote>
<h2 id="register-the-module">Register the module</h2>
<p>Import <code>McpModule</code> in the root module. <code>name</code> and <code>version</code> identify the server to clients; <code>instructions</code> tells the model how to use it:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { McpModule } from '@nestjs/mcp';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'cat-store',
      version: '1.0.0',
      instructions: 'Look orders up with find-order before changing them.',
    }),
    OrdersModule,
  ],
})
export class AppModule {}</code></pre>
<p>The module looks for tools, resources and prompts on every provider of the application, at startup. <code>include: [OrdersModule]</code> limits the search to the modules you list.</p>
<p>Start the application as usual:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();</code></pre>
<p>The MCP endpoint is served at <code>http://localhost:3000/mcp</code>, next to the application's own routes. The same module can also be served over stdio, to an assistant that launches the application as a local process: see <a href="#/mcp/transports">Transports</a>.</p>
<h2 id="how-a-call-is-served">How a call is served</h2>
<p>When the application starts, the module looks through its providers for methods decorated with <code>@Tool()</code>, <code>@Resource()</code>, <code>@ResourceTemplate()</code> and <code>@Prompt()</code>. It turns each schema into JSON Schema once, and fails at startup on what would otherwise only break later: two tools with one name, a tool name outside the MCP naming rules, a request-scoped provider, <code>scopes</code> without <code>auth</code>.</p>
<p>Each HTTP request to the endpoint is then served on its own. The module builds an MCP server for it from what it found at startup (all of it, or what <code>filter</code> picks for the request), the <a href="https://github.com/modelcontextprotocol/typescript-sdk">MCP TypeScript SDK</a> speaks the protocol, and a call goes through these steps:</p>
<ol>
<li>With <code>auth</code>, the access token is verified, and the call's scopes are checked.</li>
<li>The SDK validates the arguments against the schema. Arguments it refuses never reach your method: the model is told what's wrong, and can try again.</li>
<li>Your guards run, then your interceptors and pipes, as around a route handler.</li>
<li>The method runs, with the arguments and the call's context.</li>
<li>What it returns becomes the MCP result. What it throws goes through your exception filters, and becomes an error the client understands.</li>
</ol>
<p>Nothing is kept between requests, so the server runs on as many instances as you like, behind any load balancer. Over stdio, one server serves the connection for as long as the process lives.</p>
<h2 id="async-configuration">Async configuration</h2>
<p><code>forRootAsync()</code> takes the options from a factory, a <code>useClass</code> or a <code>useExisting</code> provider. <code>path</code>, <code>endpointVersion</code>, <code>decorators</code> and <code>imports</code> stay at the top level, because the module's routes are known when it is defined; a verifier from the factory is an instance:</p>
<pre data-lang="typescript"><code>McpModule.forRootAsync({
  imports: [ConfigModule, AuthModule],
  inject: [ConfigService, IdentityProviderTokenVerifier],
  useFactory: (config: ConfigService, verifier: IdentityProviderTokenVerifier) =&gt; ({
    name: 'cat-store',
    version: config.get('VERSION'),
    auth: {
      verifier,
      resource: config.get('MCP_RESOURCE'),
      authorizationServers: [config.get('IDENTITY_PROVIDER_URL')],
    },
  }),
}),</code></pre>
<h2 id="module-options">Module options</h2>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code>, <code>version</code></td>
<td></td>
<td>Required. The server's identity, sent to clients</td>
</tr>
<tr>
<td><code>title</code>, <code>description</code>, <code>websiteUrl</code>, <code>icons</code></td>
<td></td>
<td>More of it, for clients to show</td>
</tr>
<tr>
<td><code>instructions</code></td>
<td></td>
<td>How the model should use the server</td>
</tr>
<tr>
<td><code>include</code></td>
<td>every module</td>
<td>The modules whose providers are searched for tools, resources and prompts</td>
</tr>
<tr>
<td><code>filter</code></td>
<td>every primitive</td>
<td>Picks the primitives each request or connection is served. See <a href="#/mcp/primitives#per-request-visibility">Per-request visibility</a></td>
</tr>
<tr>
<td><code>path</code></td>
<td><code>'mcp'</code></td>
<td>The HTTP endpoint's route. <code>false</code> for none. Top level of <code>forRootAsync()</code></td>
</tr>
<tr>
<td><code>endpointVersion</code></td>
<td></td>
<td>The endpoint's version, with versioning enabled. Top level of <code>forRootAsync()</code></td>
</tr>
<tr>
<td><code>decorators</code></td>
<td><code>[]</code></td>
<td>Class decorators applied to the endpoint's controller. Top level of <code>forRootAsync()</code></td>
</tr>
<tr>
<td><code>imports</code></td>
<td><code>[]</code></td>
<td>Modules whose exports a <code>verifier</code> class injects. Top level of <code>forRootAsync()</code></td>
</tr>
<tr>
<td><code>http.legacy</code></td>
<td><code>'stateless'</code></td>
<td><code>'reject'</code> serves the 2026-07-28 revision only</td>
</tr>
<tr>
<td><code>http.responseMode</code></td>
<td><code>'auto'</code></td>
<td><code>'json'</code> or <code>'sse'</code> pin the response shape of 2026-07-28 requests</td>
</tr>
<tr>
<td><code>http.allowedOrigins</code></td>
<td><code>localhost</code>, <code>127.0.0.1</code>, <code>[::1]</code></td>
<td>The hostnames a request's <code>Origin</code> header may name; requests without one pass. A list replaces the default, <code>false</code> turns the check off</td>
</tr>
<tr>
<td><code>http.allowedHosts</code></td>
<td>not checked</td>
<td>The hostnames the <code>Host</code> header must name</td>
</tr>
<tr>
<td><code>http.maxRequestBodySize</code></td>
<td>4 MiB</td>
<td>For bodies the platform did not parse</td>
</tr>
<tr>
<td><code>auth.verifier</code></td>
<td></td>
<td>A class or an instance with <code>verifyAccessToken(token)</code></td>
</tr>
<tr>
<td><code>auth.resource</code></td>
<td></td>
<td>The server's canonical URL, and the audience of its tokens</td>
</tr>
<tr>
<td><code>auth.authorizationServers</code></td>
<td></td>
<td>The issuers whose tokens are accepted</td>
</tr>
<tr>
<td><code>auth.scopesSupported</code>, <code>auth.requiredScopes</code></td>
<td></td>
<td>Scopes advertised, and scopes every request needs</td>
</tr>
<tr>
<td><code>auth.resourceName</code>, <code>auth.resourceDocumentation</code></td>
<td></td>
<td>More protected resource metadata</td>
</tr>
<tr>
<td><code>stdio.legacy</code></td>
<td><code>'serve'</code></td>
<td><code>'reject'</code> refuses connections that open with the 2025 handshake</td>
</tr>
</tbody></table>
<h2 id="example">Example</h2>
<p>A working example is available <a href="https://github.com/nestjs/mcp/tree/master/sample">here</a>.</p>
`
})
