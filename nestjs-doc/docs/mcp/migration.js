registerDocument("/mcp/migration", {
  ko: `<p>커뮤니티 패키지 <code>@rekog/mcp-nest</code>과 함께 구축 된 MCP 서버는 주로 기계 변경으로 <code>@nestjs/mcp</code>로 이동 : 데코레이터는 이름, 도구, 리소스 및 프롬프트가 수업의 방법을 유지합니다. 이 페이지는 API를 모두 맵, <code>McpModule.forRoot()</code>는 1.x 릴리스 중 하나와 <code>McpStrategy</code>는 2.x, <code>@nestjs/mcp</code>.</p>
<h2 id="packages">패키지</h2>
<p><code>@nestjs/mcp</code>은 MCP TypeScript SDK, <code>@modelcontextprotocol/server</code> 버전 2에 내장되어 있습니다. 패키지를 대체합니다.</p>
<pre data-lang="bash"><code>$ npm uninstall @rekog/mcp-nest @modelcontextprotocol/sdk
$ npm i --save @nestjs/mcp @modelcontextprotocol/server zod</code></pre>
<p>2.x에서, 또한 <code>@modelcontextprotocol/core</code> 및 <code>@modelcontextprotocol/node</code>, <code>@rekog/mcp-nest-auth</code>를 제거하면 인증 서버 및 <code>@nestjs/microservices</code>를 사용하지 않는 경우 애플리케이션에서 다른 것을 사용하지 않습니다. <code>CallToolResult</code>와 같은 <code>@modelcontextprotocol/sdk</code>에서 가져오기 된 유형은 <code>@modelcontextprotocol/server</code>에서 제공됩니다.</p>
<h2 id="the-module">모듈</h2>
<p>1.x에서, <code>McpModule.forRoot()</code>는, 몇몇 선택권과 더불어 체재합니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>// Before, with @rekog/mcp-nest 1.x
McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  transport: [McpTransportType.STREAMABLE_HTTP],
  mcpEndpoint: 'mcp-operations',
  guards: [ApiKeyGuard],
}),

// After
McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  path: 'mcp-operations',
  decorators: [UseGuards(ApiKeyGuard)],
}),</code></pre>
<table>
<thead>
<tr>
<th><code>@rekog/mcp-nest</code> 1.x</th>
<th><code>@nestjs/mcp</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code>, <code>version</code></td>
<td>동일합니다.</td>
</tr>
<tr>
<td><code>transport</code></td>
<td>Streamable HTTP는 <code>path: false</code>이 아닌 제공; stdio는 <code>McpStdioServer</code> (운송 참조)에 의해 제공됩니다 <a href="#/mcp/transports#over-stdio">↗ 전송 방식</a></td>
</tr>
<tr>
<td><code>mcpEndpoint</code>, <code>apiPrefix</code></td>
<td><code>path</code>, 애플리케이션의 글로벌 접두사에 따라</td>
</tr>
<tr>
<td><code>guards</code></td>
<td><code>decorators: [UseGuards(...)]</code></td>
</tr>
<tr>
<td><code>streamableHttp</code></td>
<td>설정할 수 없음: 모든 요청은 자체에 제공되며 <code>http.responseMode</code>은 2026-07-28 요청에 대한 답변을 형성합니다.</td>
</tr>
<tr>
<td><code>forRootAsync()</code></td>
<td><code>forRootAsync()</code>, <code>path</code>, <code>decorators</code> 및 <code>imports</code>을 최고 수준으로</td>
</tr>
<tr>
<td><code>forFeature()</code></td>
<td>애플리케이션당 1 MCP 서버</td>
</tr>
</tbody></table>
<p>2.x에서 전략과 그 부트 스트랩 코드가 멀리 간다. <code>McpModule.forRoot()</code>은 전략의 <code>name</code> 및 <code>version</code>을 가지고 있으며, 엔드포인트는 <code>app.listen()</code>에 의해 제공 애플리케이션의 경로입니다.</p>
<pre data-lang='typescript title="main.ts"'><code>// Before, with @rekog/mcp-nest 2.x
const app = await NestFactory.create(AppModule);
mcp.setHttpAdapter(app.getHttpAdapter());
app.connectMicroservice({ strategy: mcp });
await app.startAllMicroservices();
await app.listen(3000);

// After
const app = await NestFactory.create(AppModule);
await app.listen(3000);</code></pre>
<p><code>@McpController()</code> 클래스는 <code>controllers</code> 대신 모듈 <code>providers</code>에 나열된 정규 <code>@Injectable()</code> <code>providers</code>이며 <code>MCP_STRATEGY</code> 프로바이더가 간다. <code>NestFactory.createMicroservice()</code>이 시작된 stdio 서버는 <code>McpStdioServer</code> 대신 애플리케이션 컨텍스트에서 전송됩니다. <a href="#/mcp/transports#over-stdio">↗ 전송 방식</a></p>
<h2 id="tools-resources-and-prompts">도구, 리소스 및 프롬프트</h2>
<p>데코레이터는 그들의 이름을 유지하고 그들의 옵션의 대부분. 방법의 인수는 다음과 같습니다.</p>
<pre data-lang='typescript title="greeting.tool.ts"'><code>// Before, with @rekog/mcp-nest 1.x
@Tool({
  name: 'greeting-tool',
  description: 'Returns a greeting with progress updates',
  parameters: z.object({ name: z.string().default('World') }),
})
async sayHello({ name }, context: Context, request: Request) {
  await context.reportProgress({ progress: 50, total: 100 });
  return \`Hello, \${name}, from \${request.headers['user-agent']}!\`;
}

// After
@Tool({
  name: 'greeting-tool',
  description: 'Returns a greeting with progress updates',
  inputSchema: z.object({ name: z.string().default('World') }),
})
async sayHello({ name }: { name: string }, ctx: McpContext&lt;Request&gt;) {
  await ctx.reportProgress(50, 100);
  return \`Hello, \${name}, from \${ctx.request?.headers['user-agent']}!\`;
}</code></pre>
<table>
<thead>
<tr>
<th><code>@rekog/mcp-nest</code></th>
<th><code>@nestjs/mcp</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>parameters</code></td>
<td>도구에 <code>inputSchema</code>을 설명합니다. <code>argsSchema</code>는 프롬프트에서</td>
</tr>
<tr>
<td><code>outputSchema</code>, <code>annotations</code></td>
<td>동일합니다.</td>
</tr>
<tr>
<td>1.x, <code>@Payload()</code> 및 <code>@Ctx()</code>에서 <code>(args, context, request)</code></td>
<td><code>(input, ctx)</code>: 요청은 <code>ctx.request</code>, 검증된 토큰 <code>ctx.authInfo</code>입니다.</td>
</tr>
<tr>
<td><code>context.reportProgress({ progress, total })</code></td>
<td><code>ctx.reportProgress(progress, total)</code></td>
</tr>
<tr>
<td><code>context.mcpServer.server.elicitInput()</code></td>
<td><code>inputRequired()</code>을 반환합니다. 사용자를 묻는 것을 참조하십시오. <a href="#/mcp/primitives#the-call-context">↗ asking the user</a></td>
</tr>
<tr>
<td>자원의 <code>({ uri })</code></td>
<td><code>ctx.uri</code>. 리소스 템플릿의 방법은 입력으로 변수를받습니다.</td>
</tr>
<tr>
<td><code>{ content }</code>, <code>{ contents }</code> 및 <code>{ messages }</code> 결과</td>
<td>그들이 이고, 또는 값을 스스로 돌려서 모듈이 결과를 낼 수 있도록</td>
</tr>
<tr>
<td><code>@Injectable({ scope: Scope.REQUEST })</code></td>
<td>단일 톤 프로바이더: <code>ctx</code>에서 통화에 속한 것을 읽으십시오</td>
</tr>
<tr>
<td><code>McpRegistryService.registerTool()</code>, <code>strategy.registerTool()</code></td>
<td>지원되지 않음: decorators를 가진 공구를 선언하십시오</td>
</tr>
</tbody></table>
<p>리소스 템플릿, 예를 들어:</p>
<pre data-lang='typescript title="greeting.resource.ts"'><code>// Before, with @rekog/mcp-nest 1.x
@ResourceTemplate({
  name: 'user-language',
  description: "Get a specific user's preferred language",
  mimeType: 'application/json',
  uriTemplate: 'mcp://users/{name}',
})
getUserLanguage({ uri, name }) {
  return {
    contents: [
      {
        uri,
        mimeType: 'application/json',
        text: JSON.stringify({ name, language: this.languages.of(name) }),
      },
    ],
  };
}

// After
@ResourceTemplate({
  name: 'user-language',
  description: "Get a specific user's preferred language",
  mimeType: 'application/json',
  uriTemplate: 'mcp://users/{name}',
})
getUserLanguage({ name }: { name: string }) {
  return { name, language: this.languages.of(name) };
}</code></pre>
<p>요청된 프로바이더는 <code>@nestjs/mcp</code>과 함께 시작될 때 실패합니다: 모든 요청은 동일한 싱글턴 인스턴스에 의해 제공되며, 호출, 요청, 토큰 및 클라이언트와는 다른 점은 <code>ctx</code>입니다.</p>
<h2 id="guards-and-errors">가드와 오류</h2>
<p>가드, interceptors, 파이프 및 필터는 <code>context.switchToRpc().getContext&lt;McpContext&gt;()</code>의 장소에 <code>McpExecutionContext.create(context)</code>과 함께 작동 유지. 컨텍스트의 유형은 <code>'mcp'</code>, 아니 <code>'rpc'</code>입니다.</p>
<p>도구의 오류는 여전히 도구 결과로 모델을 도달합니다. <code>HttpException</code>은 클라이언트에게 메시지를 운반합니다. 2.x가 <code>RpcException</code>를 필요로하는 경우 다른 오류가 <code>Internal server error</code>에 응답됩니다.</p>
<pre data-lang="typescript"><code>// Before, with @rekog/mcp-nest 2.x
throw new RpcException('The address has no postcode');

// After
throw new BadRequestException('The address has no postcode');</code></pre>
<h2 id="authorization">인가</h2>
<p><code>@nestjs/mcp</code>은 MCP spec가 서버 요청으로 리소스 서버입니다. 토큰은 정체 프로바이더로부터 온, 모듈은 (암호화 참조)를 확인합니다. <a href="#/mcp/primitives#authorization">↗ 인가</a></p>
<table>
<thead>
<tr>
<th><code>@rekog/mcp-nest</code></th>
<th><code>@nestjs/mcp</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>McpAuthModule</code>, 내장 권한 서버 설명.</td>
<td>ID 프로바이더 (Auth0, Keycloak, Entra ID, WorkOS, 당신의 자신의) 토큰을 발행하고 <code>auth</code> 포인팅을 발행</td>
</tr>
<tr>
<td><code>McpAuthJwtGuard</code>에 <code>guards</code></td>
<td><code>auth.verifier</code></td>
</tr>
<tr>
<td><code>@ToolScopes(['orders:write'])</code></td>
<td>데코레이터 <code>scopes: ['orders:write']</code>. 매 클라이언트에 나열된 도구 유지</td>
</tr>
<tr>
<td><code>@ToolRoles(['admin'])</code></td>
<td><code>@nestjs/authorization</code>를 가진 가드 또는 <code>@Can()</code> 정책</td>
</tr>
<tr>
<td><code>@PublicTool()</code>, <code>allowUnauthenticatedAccess</code></td>
<td>지원되지 않음: <code>auth</code>로, 각 요청은 토큰을 필요로 합니다</td>
</tr>
<tr>
<td>2.x에서 <code>ctx.getUser()</code></td>
<td><code>ctx.authInfo</code>, <code>@CurrentUser()</code>, <code>@nestjs/authentication</code></td>
</tr>
</tbody></table>
<h2 id="whats-not-there">어떤 것이 없습니다.</h2>
<ul>
<li>2024-11-05 프로토콜 개정의 HTTP+SSE 수송은 제공되지 않습니다. 클라이언트는 Streamable HTTP, 수송 현재 클라이언트 사용에 연결합니다.</li>
<li><strong>Sessions</strong> aren't keep: 모든 HTTP 요청은 서버가 많은 인스턴스에서 실행되는 것을 알 수 있는 자체에 제공됩니다. 2025 클라이언트는 HTTP를 통해 입력 중 통화에 대해 요청할 수 없습니다. 호출은 도구 오류로 끝납니다.</li>
<li>실행 시간에 도구 등록, 하나의 애플리케이션에서 여러 MCP 서버 및 요청-경우 프로바이더는이 버전에서 지원되지 않습니다.</li>
</ul>
`,
  en: `<p>An MCP server built with the community package <code>@rekog/mcp-nest</code> moves to <code>@nestjs/mcp</code> with mostly mechanical changes: the decorators keep their names, and tools, resources and prompts stay methods of your classes. This page maps both of its APIs, the <code>McpModule.forRoot()</code> one of its 1.x releases and the <code>McpStrategy</code> one of 2.x, to <code>@nestjs/mcp</code>.</p>
<h2 id="packages">Packages</h2>
<p><code>@nestjs/mcp</code> is built on version 2 of the MCP TypeScript SDK, <code>@modelcontextprotocol/server</code>. Replace the packages:</p>
<pre data-lang="bash"><code>$ npm uninstall @rekog/mcp-nest @modelcontextprotocol/sdk
$ npm i --save @nestjs/mcp @modelcontextprotocol/server zod</code></pre>
<p>From 2.x, also uninstall <code>@modelcontextprotocol/core</code> and <code>@modelcontextprotocol/node</code>, <code>@rekog/mcp-nest-auth</code> if you used its authorization server, and <code>@nestjs/microservices</code> if nothing else in the application uses it. Types you imported from <code>@modelcontextprotocol/sdk</code>, such as <code>CallToolResult</code>, come from <code>@modelcontextprotocol/server</code>.</p>
<h2 id="the-module">The module</h2>
<p>From 1.x, <code>McpModule.forRoot()</code> stays, with fewer options:</p>
<pre data-lang='typescript title="app.module.ts"'><code>// Before, with @rekog/mcp-nest 1.x
McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  transport: [McpTransportType.STREAMABLE_HTTP],
  mcpEndpoint: 'mcp-operations',
  guards: [ApiKeyGuard],
}),

// After
McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  path: 'mcp-operations',
  decorators: [UseGuards(ApiKeyGuard)],
}),</code></pre>
<table>
<thead>
<tr>
<th><code>@rekog/mcp-nest</code> 1.x</th>
<th><code>@nestjs/mcp</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code>, <code>version</code></td>
<td>The same</td>
</tr>
<tr>
<td><code>transport</code></td>
<td>Streamable HTTP is served unless <code>path: false</code>; stdio is served by <code>McpStdioServer</code> (see <a href="#/mcp/transports#over-stdio">Transports</a>)</td>
</tr>
<tr>
<td><code>mcpEndpoint</code>, <code>apiPrefix</code></td>
<td><code>path</code>, under the application's global prefix</td>
</tr>
<tr>
<td><code>guards</code></td>
<td><code>decorators: [UseGuards(...)]</code></td>
</tr>
<tr>
<td><code>streamableHttp</code></td>
<td>Nothing to set: every request is served on its own, and <code>http.responseMode</code> shapes the answers to 2026-07-28 requests</td>
</tr>
<tr>
<td><code>forRootAsync()</code></td>
<td><code>forRootAsync()</code>, with <code>path</code>, <code>decorators</code> and <code>imports</code> at its top level</td>
</tr>
<tr>
<td><code>forFeature()</code></td>
<td>One MCP server per application</td>
</tr>
</tbody></table>
<p>From 2.x, the strategy and its bootstrap code go away. <code>McpModule.forRoot()</code> takes the strategy's <code>name</code> and <code>version</code>, and the endpoint is a route of the application, served by <code>app.listen()</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>// Before, with @rekog/mcp-nest 2.x
const app = await NestFactory.create(AppModule);
mcp.setHttpAdapter(app.getHttpAdapter());
app.connectMicroservice({ strategy: mcp });
await app.startAllMicroservices();
await app.listen(3000);

// After
const app = await NestFactory.create(AppModule);
await app.listen(3000);</code></pre>
<p><code>@McpController()</code> classes become ordinary <code>@Injectable()</code> providers, listed in a module's <code>providers</code> instead of its <code>controllers</code>, and the <code>MCP_STRATEGY</code> provider goes. A stdio server that <code>NestFactory.createMicroservice()</code> started is served from an application context with <code>McpStdioServer</code> instead, as <a href="#/mcp/transports#over-stdio">Transports</a> shows.</p>
<h2 id="tools-resources-and-prompts">Tools, resources and prompts</h2>
<p>The decorators keep their names and most of their options. The method's arguments change:</p>
<pre data-lang='typescript title="greeting.tool.ts"'><code>// Before, with @rekog/mcp-nest 1.x
@Tool({
  name: 'greeting-tool',
  description: 'Returns a greeting with progress updates',
  parameters: z.object({ name: z.string().default('World') }),
})
async sayHello({ name }, context: Context, request: Request) {
  await context.reportProgress({ progress: 50, total: 100 });
  return \`Hello, \${name}, from \${request.headers['user-agent']}!\`;
}

// After
@Tool({
  name: 'greeting-tool',
  description: 'Returns a greeting with progress updates',
  inputSchema: z.object({ name: z.string().default('World') }),
})
async sayHello({ name }: { name: string }, ctx: McpContext&lt;Request&gt;) {
  await ctx.reportProgress(50, 100);
  return \`Hello, \${name}, from \${ctx.request?.headers['user-agent']}!\`;
}</code></pre>
<table>
<thead>
<tr>
<th><code>@rekog/mcp-nest</code></th>
<th><code>@nestjs/mcp</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>parameters</code></td>
<td><code>inputSchema</code> on a tool, <code>argsSchema</code> on a prompt</td>
</tr>
<tr>
<td><code>outputSchema</code>, <code>annotations</code></td>
<td>The same</td>
</tr>
<tr>
<td><code>(args, context, request)</code> in 1.x, <code>@Payload()</code> and <code>@Ctx()</code> in 2.x</td>
<td><code>(input, ctx)</code>: the request is <code>ctx.request</code>, the verified token <code>ctx.authInfo</code></td>
</tr>
<tr>
<td><code>context.reportProgress({ progress, total })</code></td>
<td><code>ctx.reportProgress(progress, total)</code></td>
</tr>
<tr>
<td><code>context.mcpServer.server.elicitInput()</code></td>
<td>Return <code>inputRequired()</code>: see <a href="#/mcp/primitives#the-call-context">asking the user</a></td>
</tr>
<tr>
<td>A resource's <code>({ uri })</code></td>
<td><code>ctx.uri</code>. A resource template's method receives its variables as the input</td>
</tr>
<tr>
<td><code>{ content }</code>, <code>{ contents }</code> and <code>{ messages }</code> results</td>
<td>Returned as they are, or return the value itself and let the module build the result</td>
</tr>
<tr>
<td><code>@Injectable({ scope: Scope.REQUEST })</code></td>
<td>A singleton provider: read what belongs to the call from <code>ctx</code></td>
</tr>
<tr>
<td><code>McpRegistryService.registerTool()</code>, <code>strategy.registerTool()</code></td>
<td>Not supported: declare tools with decorators</td>
</tr>
</tbody></table>
<p>A resource template, for example:</p>
<pre data-lang='typescript title="greeting.resource.ts"'><code>// Before, with @rekog/mcp-nest 1.x
@ResourceTemplate({
  name: 'user-language',
  description: "Get a specific user's preferred language",
  mimeType: 'application/json',
  uriTemplate: 'mcp://users/{name}',
})
getUserLanguage({ uri, name }) {
  return {
    contents: [
      {
        uri,
        mimeType: 'application/json',
        text: JSON.stringify({ name, language: this.languages.of(name) }),
      },
    ],
  };
}

// After
@ResourceTemplate({
  name: 'user-language',
  description: "Get a specific user's preferred language",
  mimeType: 'application/json',
  uriTemplate: 'mcp://users/{name}',
})
getUserLanguage({ name }: { name: string }) {
  return { name, language: this.languages.of(name) };
}</code></pre>
<p>A request-scoped provider fails at startup with <code>@nestjs/mcp</code>: every request is served by the same singleton instances, and what differs between calls, the request, the token and the client, is in <code>ctx</code>.</p>
<h2 id="guards-and-errors">Guards and errors</h2>
<p>Guards, interceptors, pipes and filters keep working, with <code>McpExecutionContext.create(context)</code> in place of <code>context.switchToRpc().getContext&lt;McpContext&gt;()</code>. The context's type is <code>'mcp'</code>, not <code>'rpc'</code>.</p>
<p>A tool's errors still reach the model as tool results. An <code>HttpException</code> carries its message to the client, where 2.x needed an <code>RpcException</code>; any other error is answered with <code>Internal server error</code>.</p>
<pre data-lang="typescript"><code>// Before, with @rekog/mcp-nest 2.x
throw new RpcException('The address has no postcode');

// After
throw new BadRequestException('The address has no postcode');</code></pre>
<h2 id="authorization">Authorization</h2>
<p><code>@nestjs/mcp</code> is a resource server, as the MCP spec asks of a server: the tokens come from an identity provider, and the module verifies them (see <a href="#/mcp/primitives#authorization">Authorization</a>).</p>
<table>
<thead>
<tr>
<th><code>@rekog/mcp-nest</code></th>
<th><code>@nestjs/mcp</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>McpAuthModule</code>, the built-in authorization server</td>
<td>An identity provider (Auth0, Keycloak, Entra ID, WorkOS, your own) that issues the tokens, and <code>auth</code> pointing at it</td>
</tr>
<tr>
<td><code>McpAuthJwtGuard</code> in <code>guards</code></td>
<td><code>auth.verifier</code></td>
</tr>
<tr>
<td><code>@ToolScopes(['orders:write'])</code></td>
<td><code>scopes: ['orders:write']</code> on the decorator. Scoped tools stay listed to every client</td>
</tr>
<tr>
<td><code>@ToolRoles(['admin'])</code></td>
<td>A guard, or a <code>@Can()</code> policy with <code>@nestjs/authorization</code></td>
</tr>
<tr>
<td><code>@PublicTool()</code>, <code>allowUnauthenticatedAccess</code></td>
<td>Not supported: with <code>auth</code>, every request needs a token</td>
</tr>
<tr>
<td><code>ctx.getUser()</code> in 2.x</td>
<td><code>ctx.authInfo</code>, or <code>@CurrentUser()</code> with <code>@nestjs/authentication</code></td>
</tr>
</tbody></table>
<h2 id="whats-not-there">What's not there</h2>
<ul>
<li><strong>The HTTP+SSE transport</strong> of the 2024-11-05 protocol revision isn't served. Clients connect over Streamable HTTP, the transport current clients use.</li>
<li><strong>Sessions</strong> aren't kept: every HTTP request is served on its own, which is what lets the server run on many instances. A 2025 client can't be asked for input mid-call over HTTP; the call ends with a tool error.</li>
<li><strong>Registering tools at runtime</strong>, <strong>several MCP servers in one application</strong> and <strong>request-scoped providers</strong> aren't supported in this version.</li>
</ul>
`
})
