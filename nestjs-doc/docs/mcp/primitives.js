registerDocument("/mcp/primitives", {
  ko: `<p>MCP 서버는 3개의 원시적을 노출합니다: <strong>도구</strong>, 작업 모델 호출, <strong>리소스</strong>, 데이터 클라이언트는 읽고, 그리고 신속한, 사용자의 선택 템플릿. 각은 당신의 프로바이더의 한 방법, 데코레이터와, 그리고 동일한 감시, 상호ceptors, 관 및 당신의 노선으로 예외 필터를 통해서 실행합니다.</p>
<h2 id="tools">도구</h2>
<p>도구는 <code>@Tool()</code>로 장식 된 방법입니다. <code>inputSchema</code>는 인수를 설명합니다. SDK는 JSON Schema로 클라이언트에 광고하고, 메소드가 실행되기 전에 모든 통화를 검증합니다. <code>.describe()</code> 텍스트는 모델에 도달, 즉, 인수를 채우기 위해 읽는:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { Tool, type McpContext } from '@nestjs/mcp';
import * as z from 'zod';
import { OrdersService } from './orders.service.js';

@Injectable()
export class OrdersTools {
  constructor(private readonly orders: OrdersService) {}

  @Tool({
    name: 'find-order',
    description:
      'Find an order by its id, or the latest orders of a customer by email',
    inputSchema: z.object({
      orderId: z.string().optional().describe('The order id, such as ord_123'),
      email: z.email().optional().describe("The customer's email address"),
    }),
    annotations: { readOnlyHint: true },
  })
  async find({ orderId, email }: { orderId?: string; email?: string }) {
    const orders = orderId
      ? [await this.orders.findById(orderId)]
      : await this.orders.latestFor(email!);
    if (orders.length === 0 || !orders[0]) {
      throw new NotFoundException('No such order');
    }
    return orders;
  }

  @Tool({
    name: 'change-address',
    description:
      'Change the delivery address of an order that has not shipped yet',
    inputSchema: z.object({ orderId: z.string(), address: z.string().min(10) }),
    outputSchema: z.object({
      orderId: z.string(),
      address: z.string(),
      status: z.string(),
    }),
  })
  async changeAddress(
    { orderId, address }: { orderId: string; address: string },
    ctx: McpContext,
  ) {
    const order = await this.orders.changeAddress(
      orderId,
      address,
      ctx.authInfo?.clientId,
    );
    return { orderId: order.id, address: order.address, status: order.status };
  }
}</code></pre>
<p>다른 업체로 클래스를 등록:</p>
<pre data-lang='typescript title="orders/orders.module"'><code>@Module({
  providers: [OrdersService, OrdersTools],
})
export class OrdersModule {}</code></pre>
<p>이 방법은 유효성분과 콜의 컨텍스트로 호출됩니다. 반환된 것은 도구의 결과가 됩니다. <a href="#/mcp/primitives#the-call-context">↗ context</a></p>
<table>
<thead>
<tr>
<th>메서드가 반환됩니다.</th>
<th>클라이언트가 얻는 것</th>
</tr>
</thead>
<tbody><tr>
<td>문자열</td>
<td>하나의 텍스트 블록</td>
</tr>
<tr>
<td><code>outputSchema</code>과 다른 값</td>
<td><code>structuredContent</code> ( schema에 대한 유효성)과 JSON 텍스트 블록으로의 값</td>
</tr>
<tr>
<td>다른 값, 하나없이</td>
<td>JSON 텍스트 블록</td>
</tr>
<tr>
<td><code>CallToolResult</code> (<code>{ content, structuredContent?, isError? }</code>)</td>
<td>그것은, 이미지, 오디오, 임베디드 리소스 및 링크에 대한</td>
</tr>
<tr>
<td><code>undefined</code></td>
<td>비어 있는 결과</td>
</tr>
</tbody></table>
<p>메소드의 (<code>find</code>); 도구 이름은 <code>A-Z a-z 0-9 _ - .</code>에서 1 ~ 128 문자가 있으며, 한 이름의 두 도구는 시작에 실패합니다. <code>annotations</code>는 <code>readOnlyHint: true</code>와 같은 클라이언트에 대한 힌트입니다. 이는 사용자가 먼저 묻지 않고 도구를 실행할 수 있습니다.</p>
<p>그림과 같은 텍스트 이외의 다른 것을 반환하려면 모델이보고 있어야합니다, <code>CallToolResult</code> (<code>@modelcontextprotocol/server</code>)를 반환 :</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Tool({
  name: 'product-photo',
  description:
    'Show the photo of a product, to compare it with what the customer describes',
  inputSchema: z.object({
    sku: z.string().describe('The product SKU, such as SKU-1042'),
  }),
  annotations: { readOnlyHint: true },
})
async photo({ sku }: { sku: string }): Promise&lt;CallToolResult&gt; {
  const photo = await this.catalog.photo(sku);
  return {
    content: [
      {
        type: 'image',
        data: photo.toString('base64'),
        mimeType: 'image/jpeg',
      },
    ],
  };
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 모델은 이름과 설명에 의해 도구를 선택, 그리고 자신의 <code>.describe()</code> 텍스트에서 인수를 채우, 그래서 모델에 대해 작성: 도구가 무엇을 사용 하 고 사용할 때, 각 인수는 의미, 예를 들어 값. 도구가 뭔가를 변경할 때 일.</p>
</blockquote>
<h2 id="resources">리소스</h2>
<p>리소스는 클라이언트가 읽기를 데이터이며, 사용자 또는 손을 모델을 보여줍니다. <code>@Resource()</code>은 <a href="https://datatracker.ietf.org/doc/html/rfc6570">RFC 6570</a> 템플릿과 일치하는 고정 URI, <code>@ResourceTemplate()</code> 모든 URI를 제공합니다.</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Resource({
  uri: 'catalog://products',
  description: 'Every product and its stock',
  mimeType: 'application/json',
})
catalog() {
  return this.catalog.all();
}

@ResourceTemplate({
  uriTemplate: 'orders://{orderId}',
  description: 'One order',
  mimeType: 'application/json',
})
async order({ orderId }: { orderId: string }) {
  const order = await this.orders.findById(orderId);
  if (!order) {
    throw new NotFoundException();
  }
  return order;
}</code></pre>
<p>문자열은 <code>mimeType</code>, <code>Uint8Array</code> 또는 <code>Buffer</code>의 텍스트로 보내진 blob, <code>ReadResourceResult</code> (<code>{ contents: [...] }</code>)는 JSON으로, 다른 모든 것. <code>NotFoundException</code>는 spec의 리소스 기반 오류에 응답됩니다.</p>
<p>리소스 소송 내용 클라이언트는 다음과 같은 대화로로드합니다. 카탈로그, 주문, 반환 정책. 클라이언트는 그들을 읽을 때 결정, 종종 사용자가 하나에 첨부 할 때. 모델을 보면, 인수와 함께, 도구가 부여됩니다.</p>
<h2 id="prompts">Prompts</h2>
<p>메시지 템플릿은 클라이언트에서 사용자의 선택입니다. 그 인수는 스키마도이며 클라이언트는 각 사용자를 요청합니다.</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Prompt({
  name: 'draft-reply',
  description: 'Draft a reply to a customer about an order',
  argsSchema: z.object({
    orderId: z.string().describe('The order the customer wrote about'),
    tone: z.enum(['formal', 'friendly']).describe('How the reply sounds'),
  }),
})
async draftReply({
  orderId,
  tone,
}: {
  orderId: string;
  tone: 'formal' | 'friendly';
}) {
  const order = await this.orders.findById(orderId);
  return \`Draft a \${tone} reply to the customer of order \${orderId}. The order: \${JSON.stringify(order)}\`;
}</code></pre>
<p>문자열은 하나의 사용자 메시지입니다; 메시지의 배열, 또는 <code>GetPromptResult</code> (<code>{ messages: [...] }</code>), 그것은 전송.</p>
<p>신속한 대화를 한 메시지 이상 열 수 있습니다. 이 한개는 임베디드 리소스로 주문을 첨부하고, 다음 질문을합니다.</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Prompt({
  name: 'review-complaint',
  description: 'Review a complaint about an order',
  argsSchema: z.object({
    orderId: z.string().describe('The order the complaint is about'),
  }),
})
async reviewComplaint({
  orderId,
}: {
  orderId: string;
}): Promise&lt;PromptMessage[]&gt; {
  const order = await this.orders.findById(orderId);
  return [
    {
      role: 'user',
      content: {
        type: 'resource',
        resource: {
          uri: \`orders://\${orderId}\`,
          mimeType: 'application/json',
          text: JSON.stringify(order),
        },
      },
    },
    {
      role: 'user',
      content: {
        type: 'text',
        text: 'Is the complaint about this order justified? Answer in two sentences.',
      },
    },
  ];
}</code></pre>
<p><code>PromptMessage</code>은 <code>@modelcontextprotocol/server</code>의 유형입니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작하고, 엔드포인트는 <code>http://localhost:3000/mcp</code>에 있습니다. MCP 검사기 목록과 모든 서버가 노출되는 전화 : <a href="https://modelcontextprotocol.io/docs/tools/inspector">↗ MCP Inspector</a></p>
<pre data-lang="bash"><code>$ npx @modelcontextprotocol/inspector</code></pre>
<p><strong>Streamable HTTP</strong>를 선택하고 URL을 입력하고 연결하십시오. 원격 MCP 서버에 연결하는 보조는 동일한 URL을 가지고 있습니다.</p>
<h2 id="the-call-context">콜 컨텍스트</h2>
<p>MCP 메소드의 두 번째 인수는 <code>McpContext</code>입니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>kind</code>, <code>name</code>, <code>uri</code></td>
<td><code>'tool'</code>, <code>'resource'</code> 또는 <code>'prompt'</code>; 도구의 또는 프롬프트의 이름, 또는 리소스의; URI는 읽습니다</td>
</tr>
<tr>
<td><code>authInfo</code></td>
<td>인증된 액세스 토큰: <code>clientId</code>, <code>scopes</code>, <code>expiresAt</code>, <code>extra</code> <a href="#/mcp/primitives#authorization">↗ authorization</a></td>
</tr>
<tr>
<td><code>request</code></td>
<td>HTTP 플랫폼의 요청 (Express, Fastify, Node adapter), 그 헤더와 어떤 미들웨어가 설정; in-memory 테스트 클라이언트의 경우, 일반 <code>{ method, url, headers }</code> 객체; <code>undefined</code> over stdio</td>
</tr>
<tr>
<td><code>requestInfo</code></td>
<td>웹 표준 <code>Request</code> SDK가 제공된 설명입니다.</td>
</tr>
<tr>
<td><code>transport</code>, <code>era</code></td>
<td><code>'http'</code> 또는 <code>'stdio'</code>; <code>'modern'</code> (protocol 개정 2026-07-28) 또는 <code>'legacy'</code> (2025 개정)</td>
</tr>
<tr>
<td><code>signal</code></td>
<td>클라이언트가 전화를 취소하거나 멀리 간다 때 <code>AbortSignal</code>, 낙태 : <code>fetch()</code> 및 데이터베이스에 전달</td>
</tr>
<tr>
<td><code>reportProgress(progress, total?, message?)</code></td>
<td>진행 알림을 보내면 클라이언트가 요청할 때</td>
</tr>
<tr>
<td><code>server</code></td>
<td>SDK의 자체 요청 컨텍스트, 나머지 (<code>mcpReq.envelope</code>, <code>mcpReq.inputResponses</code>)</td>
</tr>
</tbody></table>
<pre data-lang="typescript"><code>@Tool({
  name: 'export-orders',
  description: 'Export a month of orders as CSV',
})
async export(_input: unknown, ctx: McpContext) {
  const pages = await this.orders.pages();
  for (let page = 0; page &lt; pages; page++) {
    ctx.signal.throwIfAborted();
    await this.orders.exportPage(page, { signal: ctx.signal });
    await ctx.reportProgress(page + 1, pages);
  }
  return 'Exported';
}</code></pre>
<p><strong>사용자 요청</strong> 사용자의 확인, 또는 누락 된 값이 필요한 도구는 <code>@modelcontextprotocol/server</code>에서 <code>inputRequired()</code>을 반환합니다. 클라이언트는 사용자를 요청하고 <code>acceptedContent()</code>가 읽고 검증 한 답변으로 다시 도구를 호출합니다.</p>
<pre data-lang="typescript"><code>@Tool({
  name: 'cancel-order',
  description: 'Cancel an order',
  inputSchema: z.object({ orderId: z.string() }),
})
cancel({ orderId }: { orderId: string }, ctx: McpContext) {
  const Confirmation = z.object({ confirm: z.boolean() });
  const answer = acceptedContent(
    ctx.server.mcpReq.inputResponses,
    'confirm',
    Confirmation,
  );
  if (!answer) {
    return inputRequired({
      inputRequests: {
        confirm: inputRequired.elicit({
          message: \`Cancel order \${orderId}?\`,
          requestedSchema: Confirmation,
        }),
      },
    });
  }
  return answer.confirm ? this.orders.cancel(orderId) : 'Kept the order';
}</code></pre>
<blockquote>
<p>HTTP에 대한 경고, 이 2026-07-28 개정의 클라이언트와 함께 작동합니다. 2025 개정의 클라이언트는 서버에서 요청을 통해 요청되며 세션이 필요한 경우 엔드포인트는 도구 오류로 전화가 종료됩니다. stdio에, 둘 다 일.</p>
</blockquote>
<h2 id="guards-interceptors-pipes-and-filters">가드, 인터셉터, 파이프 및 필터</h2>
<p>모든 통화는 Nest의 강화를 통해 실행되며, 클래스에 바인딩하거나, 경로에 따라 전 세계적으로. 실행 컨텍스트의 타입은 <code>'mcp'</code>이고 <code>McpExecutionContext</code>는 <code>GqlExecutionContext</code>가 GraphQL의 해결자를 위해 동작합니다. 지원 팀은 순서만 변화할지도 모릅니다:</p>
<pre data-lang='typescript title="orders/support-team.guard"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { McpExecutionContext } from '@nestjs/mcp';

@Injectable()
export class SupportTeamGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const mcp = McpExecutionContext.create(context);
    return mcp.getAuthInfo()?.extra?.team === 'support';
  }
}</code></pre>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Tool({ name: 'change-address', ... })
@UseGuards(SupportTeamGuard)
async changeAddress(...) {}</code></pre>
<p><code>McpExecutionContext.create(context)</code>에는 <code>getInput()</code> (변환), <code>getContext()</code> (<code>McpContext</code>), <code>getKind()</code>, <code>getName()</code>, <code>getRequest()</code> 및 <code>getAuthInfo()</code>이 있습니다. Interceptors는 결과가되기 전에 메소드의 반환 값을 볼 수 있으며, 시간이 지남에 따라 로그 또는 변환 할 수 있습니다. 파이프는 통화 <code>body</code>로 입력을 볼 수 있으므로 글로벌 <code>ValidationPipe({ transform: true })</code>은 DTO 클래스를 유효하게하여 입력을 입력 할 수 있습니다. <code>createParamDecorator()</code> 작업으로 만든 사용자 정의 매개 변수 데코레이터는 입력 후 및 컨텍스트, GraphQL 해결자: <code>add(input, ctx, @CurrentUser() user)</code>.</p>
<p>Interceptors는 동일한 방법을 사용합니다. 이 하나의 로그는 얼마나 긴 각 통화가 걸리는지, 그것의 종류와 이름:</p>
<pre data-lang='typescript title="orders/call-logging.interceptor"'><code>import {
  Injectable,
  Logger,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import { McpExecutionContext } from '@nestjs/mcp';
import { tap, type Observable } from 'rxjs';

@Injectable()
export class CallLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('MCP');

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;unknown&gt; {
    const mcp = McpExecutionContext.create(context);
    const started = performance.now();
    return next
      .handle()
      .pipe(
        tap(() =&gt;
          this.logger.log(
            \`\${mcp.getKind()} \${mcp.getName()} took \${Math.round(performance.now() - started)} ms\`,
          ),
        ),
      );
  }
}</code></pre>
<p><code>@UseInterceptors(CallLoggingInterceptor)</code> <code>OrdersTools</code> 클래스는 모든 도구, 리소스 및 클래스의 프롬프트를 로그합니다.</p>
<blockquote>
<p>경고 글로벌 가드, 인터셉터 및 필터 (<code>app.useGlobalGuards()</code>, <code>APP_GUARD</code>)는 MCP 통화에 실행되며 GraphQL 해커에 따라 수행되며, HTTP 요청에서 수행됩니다. <code>context.switchToHttp().getRequest()</code>을 읽는 HTTP 경로에 대한 향상된 기록은 <code>context.getType() === 'http'</code>를 먼저 검사해야 합니다.</p>
</blockquote>
<h2 id="errors">오류</h2>
<p>어떤 도구가 <code>isError: true</code>로 발생하면 모델이 읽고 복구 할 수 있습니다 : <code>HttpException</code> (<code>BadRequestException('The address has no postcode')</code>)의 메시지, 다른 오류에 대한 <code>Internal server error</code>, Nest의 예외 핸들러 로그와 메시지가 클라이언트에 도달하지 않는. JSON-RPC 오류로 자원 및 신속한 답변 : <code>NotFoundException</code>는 리소스 기반으로 <code>BadRequestException</code>는 잘못된 파라스로, 내부 오류로 다른 <code>HttpException</code>는 메시지와 상태를 운반합니다. 예외 필터는 대신 응답 할 수 있습니다. 반환된 결과, <code>ProtocolError</code> (<code>@modelcontextprotocol/server</code>에서) 그것은 JSON-RPC 오류입니다.</p>
<pre data-lang="typescript"><code>@Catch(PaymentProviderError)
export class PaymentProviderFilter implements ExceptionFilter {
  catch(exception: PaymentProviderError, host: ArgumentsHost) {
    if (host.getType&lt;McpContextType&gt;() !== 'mcp') {
      throw exception;
    }
    return {
      content: [
        {
          type: 'text',
          text: 'Payments are down; try again in a few minutes.',
        },
      ],
      isError: true,
    };
  }
}</code></pre>
<h2 id="authorization">인가</h2>
<p>주문 API의 MCP 서버는 고객에게 대한 질문에 대한 답변을 제공합니다. 서명 된 사용자가 필요합니다. MCP에서 서버는 OAuth 2.1 자원 서버입니다. 클라이언트는 저장소의 정체성 프로바이더 (Auth0, Keycloak, Entra ID, WorkOS, 당신의 자신의)에서 액세스 토큰을 얻고, 모든 요청으로 보냅니다. 서버는 그것을 검증하고 토큰을 발행하지 않습니다. <code>auth</code>를 구성하십시오:</p>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  auth: {
    verifier: IdentityProviderTokenVerifier,
    resource: 'https://api.catstore.example/mcp',
    authorizationServers: ['https://auth.catstore.example'],
    scopesSupported: ['orders:read'],
  },
}),</code></pre>
<ul>
<li><code>resource</code>은 MCP 서버의 대문 URL입니다. 클라이언트는 토큰에 대한 정체적 프로바이더를 요청하고, 서버는 spec이 요구한대로 (자본)에 발행된 토큰만 허용합니다.</li>
<li><code>authorizationServers</code>은 토큰이 허용하는 발행자입니다. 모듈은 <code>scopesSupported</code>와 함께 <code>/.well-known/oauth-protected-resource/mcp</code>에서 보호 된 리소스 메타데이터 (RFC 9728)로 서비스를 제공합니다. 클라이언트가 로그인하는 방법을 발견합니다. <a href="https://datatracker.ietf.org/doc/html/rfc9728">↗ protected resource metadata</a></li>
<li>유효한 토큰이 없는 요청은 메타데이터에 포인트를 부여하는 <code>WWW-Authenticate: Bearer</code> 도전과 함께 401을 얻습니다. 이 도전은 클라이언트의 서명인 시작일 것입니다.</li>
</ul>
<p>검증된 토큰을 결정합니다. 토큰의 <code>AuthInfo</code>를 반환하는 checkAccessToken(token)을 사용하여 클래스의 인스턴스입니다. Nest 즉석, 그래서 그것은 그것을 필요로하는 것을 주입합니다. JWT 액세스 토큰의 경우, <code>@nestjs/authentication</code>의 <code>JwtVerifier</code>는 정체성 프로바이더의 열쇠, 발행인, 청중 및 만료에 대한 서명을 확인합니다.</p>
<pre data-lang='typescript title="auth/identity-provider-token.verifier"'><code>import { Injectable } from '@nestjs/common';
import { JwtVerifier } from '@nestjs/authentication';
import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';

const RESOURCE = 'https://api.catstore.example/mcp';

@Injectable()
export class IdentityProviderTokenVerifier implements McpTokenVerifier {
  private readonly jwt = new JwtVerifier({
    jwks: 'https://auth.catstore.example/.well-known/jwks.json',
    issuer: 'https://auth.catstore.example',
    audience: RESOURCE,
    type: 'at+jwt',
  });

  async verifyAccessToken(token: string): Promise&lt;AuthInfo&gt; {
    // A bad signature, an expired token or another audience throws a JwtError: answered with 401.
    const claims = await this.jwt.verify(token);
    return {
      token,
      clientId: String(claims.client_id ?? claims.sub),
      scopes: typeof claims.scope === 'string' ? claims.scope.split(' ') : [],
      expiresAt: claims.exp,
      resource: new URL(RESOURCE),
      extra: { team: claims.team },
    };
  }
}</code></pre>
<p><code>status: 401</code> (<code>JwtError</code>, <code>UnauthorizedException</code>)의 오류는 토큰을 거부합니다. 다른 오류 (키는 흠뻑 빠질 수 없습니다)는 500에 응답됩니다. Opaque 토큰은 같은 방법 뒤에, 대신 ID 프로바이더의 인트로픽션 엔드포인트를 통해 이동합니다.</p>
<p>opaque 토큰의 경우, verifier는 ID 프로바이더의 인트로픽션 엔드포인트 (<a href="https://datatracker.ietf.org/doc/html/rfc7662">RFC 7662</a>)를 대신 요청합니다.</p>
<pre data-lang='typescript title="auth/introspection-token.verifier"'><code>import { Injectable } from '@nestjs/common';
import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';

const RESOURCE = 'https://api.catstore.example/mcp';

@Injectable()
export class IntrospectionTokenVerifier implements McpTokenVerifier {
  async verifyAccessToken(token: string): Promise&lt;AuthInfo | null&gt; {
    const credentials = btoa(
      \`\${process.env.INTROSPECTION_CLIENT_ID}:\${process.env.INTROSPECTION_CLIENT_SECRET}\`,
    );
    const response = await fetch(
      'https://auth.catstore.example/oauth/introspect',
      {
        method: 'POST',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          authorization: \`Basic \${credentials}\`,
        },
        body: new URLSearchParams({ token }),
      },
    );
    if (!response.ok) {
      // No verdict on the token: answered with 500.
      throw new Error(\`Token introspection failed with \${response.status}\`);
    }
    const claims = (await response.json()) as {
      active: boolean;
      aud?: string | string[];
      client_id: string;
      scope?: string;
      exp: number;
    };
    if (!claims.active || ![claims.aud].flat().includes(RESOURCE)) {
      return null; // Answered with 401.
    }
    return {
      token,
      clientId: claims.client_id,
      scopes: claims.scope ? claims.scope.split(' ') : [],
      expiresAt: claims.exp,
      resource: new URL(RESOURCE),
    };
  }
}</code></pre>
<p>어떤 verifier를 작성, 모듈은 반환하는 것을 두 가지를 확인합니다 : <code>resource</code>은 <code>auth.resource</code> URL이어야하며 <code>expiresAt</code>는 설정하고 미래에 있어야합니다. 실패한 토큰은 401로 거부됩니다.</p>
<p><strong>Scopes.</strong> <code>scopes</code> 도구, 리소스 또는 토큰이 그것을 위해 수행해야하는 신속한 이름. 그(것)들이 대답하지 않고, 메소드가 실행되기 전에, 403과 도전에 누락된 <code>scopes</code>, 클라이언트는 그들을 부여하기 위해 사용자를 요청합니다 (단계로 허가). <code>requiredScopes</code> <code>auth</code>는 <code>scopes</code>을 각 요청에 요구합니다:</p>
<pre data-lang="typescript"><code>@Tool({ name: 'change-address', ..., scopes: ['orders:write'] })</code></pre>
<p><code>auth</code>가 시작되지 않고 범위를 선언하지 않고, 아무것도 체크 아웃 할 수 있기 때문에. 토큰은 메소드의 <code>ctx.authInfo</code>이며, <code>McpExecutionContext.create(context).getAuthInfo()</code>는 가드에서, 결정 범위는 표현하지 않습니다.</p>
<p><code>@nestjs/authentication</code> 및 <code>@nestjs/authorization</code>로. 그들의 글로벌 가드는 모든 MCP 통화에 실행됩니다. 인증은 HTTP 요청에서 제공된 프로바이더와 통화를 인증합니다. ID 프로바이더의 토큰을 수용하는 <code>JwtBearerProvider</code>는 MCP 클라이언트의 수신을받습니다. <code>@CurrentUser()</code> 및 <code>AuthenticationContext</code>는 도구에서 작동하며 <code>@Can()</code> 정책은 각 통화를 결정합니다.</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Tool({
  name: 'refund',
  description: 'Refund an order',
  inputSchema: z.object({ orderId: z.string() }),
})
@Can(OrderPolicy, 'refund')
refund(
  { orderId }: { orderId: string },
  ctx: McpContext,
  @CurrentUser() agent: Agent,
) {
  return this.orders.refund(orderId, agent);
}</code></pre>
<p><code>decorators: [Public()]</code> 인증을 통해 엔드포인트의 경로가 면제되며 <code>auth</code>는 무해한 요청을 대답 할 수 있습니다. 가드의 자체 도전은 메타데이터에서 MCP 클라이언트를 점하지 않습니다. 통화에 대한 거부는 도구 오류, <code>Unauthorized</code> 또는 <code>Forbidden</code>이며 <code>@Can()</code>가 denied되지 않은 도구는 경로로 표시됩니다. stdio가 요청이 없으므로, 호출은 해당 환경에서 인증된 프로바이더가 아닌 익명입니다.</p>
<blockquote>
<p><strong>Hint</strong> 이 <code>@nestjs/authentication</code> 0.1.3 및 <code>@nestjs/authorization</code> 0.1.1 이상, MCP 통화 (콘텍스트 타입 <code>'mcp'</code>)를 알고있는 첫 번째 버전이 필요합니다. 앞서가는 글로벌 가드는 전화에 대한 자격 증명이 없습니다. 도구 <code>@Public()</code>의 프로바이더를 표시하십시오.</p>
</blockquote>
<h2 id="per-request-visibility">Per-request 가시성</h2>
<p><code>scopes</code>은 사용자가 더 많은 것을 요청할 수 있는 클라이언트에 맞는 도구와 도전을 유지한다. 도구는 요청을 위해 모든 것에는 반드시 있어야 합니다. 기능 플래그 뒤에는 다른 열거에 속합니다. 또는 클라이언트는 범위를 부여하지 않을 것입니다. 저장은 <code>refund</code>를 몇 가지 지원 에이전트에 먼저 출시합니다. <code>filter</code>는 각 요청을 제공하므로 서버가 그 서버에 등록하기 전에 다음과 같이합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRootAsync({
  imports: [FlagsModule],
  inject: [FlagsService],
  useFactory: (flags: FlagsService) =&gt; ({
    name: 'cat-store',
    version: '1.0.0',
    filter: async ({ tools }, { authInfo }) =&gt; {
      const refunds = await flags.isEnabled('refunds', authInfo?.clientId);
      return {
        tools: tools.filter((tool) =&gt; tool.name !== 'refund' || refunds),
      };
    },
  }),
}),</code></pre>
<ul>
<li><code>tools</code>, <code>resources</code>, <code>resourceTemplates</code>, <code>prompts</code>로 각 원시적 인 응용 선언을 받고 각 하위 집합을 반환합니다. 목록은 모든 것을 그대로 유지. 두 번째 인수는 서버가 내장 된 것입니다 : <code>transport</code>, <code>era</code>, <code>authInfo</code> (<code>auth</code>) 및 <code>request</code>, HTTP 플랫폼 <code>request</code>.</li>
<li>primitive가 나타날 수 없습니다. 호출할 수 없습니다. 가드가 실행되기 전에 SDK의 알 수없는 도구 오류를 가져옵니다.</li>
<li>도구가 왼쪽이 없다면 서버는 광고 도구를 중지하고 <code>tools/list</code>은 빈 목록보다 "Method not found"를 "찾지 못했습니다. 리소스 및 프롬프트는 동일한 방법을 사용합니다.</li>
<li>HTTP 요청당 한 번 실행됩니다. stdio에, 그것은 연결 당 한 번 실행, 그리고 한 번 더 클라이언트가 <code>server/discover</code> 프로브와 함께 열 때 다음 2025 핸디크로 다시 떨어졌다: 두 번 하나의 연결, 다른 <code>era</code>와 함께.</li>
<li>던지면, 또는 primitive를 반환하지 않은, 요청은 실패. 그것은 대신 모든 primitive을 제공하지 않습니다.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> A 클라이언트는 목록이 fetched, 그래서 <code>filter</code> 반환 ( 플래그가 켜진)에 변경은 다시 도구를 나열합니다.</p>
</blockquote>
<h2 id="decorators">데코레이터</h2>
<table>
<thead>
<tr>
<th>Decorator</th>
<th>옵션</th>
<th>메서드가 호출됩니다.</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Tool()</code></td>
<td><code>name</code>, <code>title</code>, <code>description</code>, <code>inputSchema</code>, <code>outputSchema</code>, <code>annotations</code>, <code>icons</code>, <code>_meta</code>, <code>scopes</code></td>
<td>유효한 인수, context</td>
</tr>
<tr>
<td><code>@Resource()</code></td>
<td><code>uri</code>, <code>name</code>, <code>title</code>, <code>description</code>, <code>mimeType</code>, <code>size</code>, <code>annotations</code>, <code>icons</code>, <code>_meta</code>, <code>cacheHint</code>, <code>scopes</code></td>
<td><code>{}</code>, context (<code>ctx.uri</code>)</td>
</tr>
<tr>
<td><code>@ResourceTemplate()</code></td>
<td><code>uriTemplate</code>과 동일합니다.</td>
<td>템플릿의 변수, context</td>
</tr>
<tr>
<td><code>@Prompt()</code></td>
<td><code>name</code>, <code>title</code>, <code>description</code>, <code>argsSchema</code>, <code>icons</code>, <code>_meta</code>, <code>scopes</code></td>
<td>유효한 인수, context</td>
</tr>
</tbody></table>
`,
  en: `<p>An MCP server exposes three primitives: <strong>tools</strong>, actions the model calls, <strong>resources</strong>, data the client reads, and <strong>prompts</strong>, templates the user picks. Each is a method of one of your providers, with a decorator, and runs through the same guards, interceptors, pipes and exception filters as your routes.</p>
<h2 id="tools">Tools</h2>
<p>A tool is a method decorated with <code>@Tool()</code>. <code>inputSchema</code> describes its arguments: the SDK advertises it to the client as JSON Schema, and validates every call against it before the method runs. <code>.describe()</code> texts reach the model, which reads them to fill the arguments in:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { Tool, type McpContext } from '@nestjs/mcp';
import * as z from 'zod';
import { OrdersService } from './orders.service.js';

@Injectable()
export class OrdersTools {
  constructor(private readonly orders: OrdersService) {}

  @Tool({
    name: 'find-order',
    description:
      'Find an order by its id, or the latest orders of a customer by email',
    inputSchema: z.object({
      orderId: z.string().optional().describe('The order id, such as ord_123'),
      email: z.email().optional().describe("The customer's email address"),
    }),
    annotations: { readOnlyHint: true },
  })
  async find({ orderId, email }: { orderId?: string; email?: string }) {
    const orders = orderId
      ? [await this.orders.findById(orderId)]
      : await this.orders.latestFor(email!);
    if (orders.length === 0 || !orders[0]) {
      throw new NotFoundException('No such order');
    }
    return orders;
  }

  @Tool({
    name: 'change-address',
    description:
      'Change the delivery address of an order that has not shipped yet',
    inputSchema: z.object({ orderId: z.string(), address: z.string().min(10) }),
    outputSchema: z.object({
      orderId: z.string(),
      address: z.string(),
      status: z.string(),
    }),
  })
  async changeAddress(
    { orderId, address }: { orderId: string; address: string },
    ctx: McpContext,
  ) {
    const order = await this.orders.changeAddress(
      orderId,
      address,
      ctx.authInfo?.clientId,
    );
    return { orderId: order.id, address: order.address, status: order.status };
  }
}</code></pre>
<p>Register the class as a provider, as any other:</p>
<pre data-lang='typescript title="orders/orders.module"'><code>@Module({
  providers: [OrdersService, OrdersTools],
})
export class OrdersModule {}</code></pre>
<p>The method is called with the validated arguments and the call's <a href="#/mcp/primitives#the-call-context">context</a>. What it returns becomes the tool's result:</p>
<table>
<thead>
<tr>
<th>The method returns</th>
<th>The client gets</th>
</tr>
</thead>
<tbody><tr>
<td>A string</td>
<td>One text block</td>
</tr>
<tr>
<td>Another value, with an <code>outputSchema</code></td>
<td>The value as <code>structuredContent</code> (validated against the schema), and as a JSON text block</td>
</tr>
<tr>
<td>Another value, without one</td>
<td>A JSON text block</td>
</tr>
<tr>
<td>A <code>CallToolResult</code> (<code>{ content, structuredContent?, isError? }</code>)</td>
<td>It, as it is, for images, audio, embedded resources and links</td>
</tr>
<tr>
<td><code>undefined</code></td>
<td>An empty result</td>
</tr>
</tbody></table>
<p>The name defaults to the method's (<code>find</code>); tool names have 1 to 128 characters out of <code>A-Z a-z 0-9 _ - .</code>, and two tools with one name fail at startup. <code>annotations</code> are hints for the client, such as <code>readOnlyHint: true</code>, which lets it run the tool without asking the user first.</p>
<p>To return something other than text, such as a picture the model should look at, return a <code>CallToolResult</code> (from <code>@modelcontextprotocol/server</code>) yourself:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Tool({
  name: 'product-photo',
  description:
    'Show the photo of a product, to compare it with what the customer describes',
  inputSchema: z.object({
    sku: z.string().describe('The product SKU, such as SKU-1042'),
  }),
  annotations: { readOnlyHint: true },
})
async photo({ sku }: { sku: string }): Promise&lt;CallToolResult&gt; {
  const photo = await this.catalog.photo(sku);
  return {
    content: [
      {
        type: 'image',
        data: photo.toString('base64'),
        mimeType: 'image/jpeg',
      },
    ],
  };
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The model picks a tool by its name and description, and fills the arguments in from their <code>.describe()</code> texts, so write them for the model: what the tool does and when to use it, what each argument means, with an example value. Say when a tool changes something.</p>
</blockquote>
<h2 id="resources">Resources</h2>
<p>A resource is data the client reads, and shows the user or hands the model. <code>@Resource()</code> serves a fixed URI, <code>@ResourceTemplate()</code> every URI that matches an <a href="https://datatracker.ietf.org/doc/html/rfc6570">RFC 6570</a> template, whose variables the method receives:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Resource({
  uri: 'catalog://products',
  description: 'Every product and its stock',
  mimeType: 'application/json',
})
catalog() {
  return this.catalog.all();
}

@ResourceTemplate({
  uriTemplate: 'orders://{orderId}',
  description: 'One order',
  mimeType: 'application/json',
})
async order({ orderId }: { orderId: string }) {
  const order = await this.orders.findById(orderId);
  if (!order) {
    throw new NotFoundException();
  }
  return order;
}</code></pre>
<p>A string is sent as text of the <code>mimeType</code>, a <code>Uint8Array</code> or <code>Buffer</code> as a binary blob, a <code>ReadResourceResult</code> (<code>{ contents: [...] }</code>) as it is, and anything else as JSON. A <code>NotFoundException</code> is answered with the spec's resource-not-found error.</p>
<p>Resources suit content the client loads into the conversation as it is: the catalog, an order, the return policy. Clients decide when to read them, often when the user attaches one. To let the model look something up, with arguments, give it a tool.</p>
<h2 id="prompts">Prompts</h2>
<p>A prompt is a message template the user picks in the client. Its arguments are a schema too, and the client asks the user for each one:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Prompt({
  name: 'draft-reply',
  description: 'Draft a reply to a customer about an order',
  argsSchema: z.object({
    orderId: z.string().describe('The order the customer wrote about'),
    tone: z.enum(['formal', 'friendly']).describe('How the reply sounds'),
  }),
})
async draftReply({
  orderId,
  tone,
}: {
  orderId: string;
  tone: 'formal' | 'friendly';
}) {
  const order = await this.orders.findById(orderId);
  return \`Draft a \${tone} reply to the customer of order \${orderId}. The order: \${JSON.stringify(order)}\`;
}</code></pre>
<p>A string is one user message; an array of messages, or a <code>GetPromptResult</code> (<code>{ messages: [...] }</code>), is sent as it is.</p>
<p>A prompt can also open the conversation with more than one message. This one attaches the order as an embedded resource, then asks the question:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Prompt({
  name: 'review-complaint',
  description: 'Review a complaint about an order',
  argsSchema: z.object({
    orderId: z.string().describe('The order the complaint is about'),
  }),
})
async reviewComplaint({
  orderId,
}: {
  orderId: string;
}): Promise&lt;PromptMessage[]&gt; {
  const order = await this.orders.findById(orderId);
  return [
    {
      role: 'user',
      content: {
        type: 'resource',
        resource: {
          uri: \`orders://\${orderId}\`,
          mimeType: 'application/json',
          text: JSON.stringify(order),
        },
      },
    },
    {
      role: 'user',
      content: {
        type: 'text',
        text: 'Is the complaint about this order justified? Answer in two sentences.',
      },
    },
  ];
}</code></pre>
<p><code>PromptMessage</code> is a type from <code>@modelcontextprotocol/server</code>.</p>
<h2 id="try-it">Try it</h2>
<p>Start the application, and the endpoint is at <code>http://localhost:3000/mcp</code>. The <a href="https://modelcontextprotocol.io/docs/tools/inspector">MCP Inspector</a> lists and calls everything the server exposes:</p>
<pre data-lang="bash"><code>$ npx @modelcontextprotocol/inspector</code></pre>
<p>Choose <strong>Streamable HTTP</strong>, enter the URL, and <strong>Connect</strong>. Assistants that connect to remote MCP servers take the same URL.</p>
<h2 id="the-call-context">The call context</h2>
<p>The second argument of every MCP method is an <code>McpContext</code>:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>kind</code>, <code>name</code>, <code>uri</code></td>
<td><code>'tool'</code>, <code>'resource'</code> or <code>'prompt'</code>; the tool's or prompt's name, or the resource's; the URI being read</td>
</tr>
<tr>
<td><code>authInfo</code></td>
<td>The verified access token, with <a href="#/mcp/primitives#authorization">authorization</a>: <code>clientId</code>, <code>scopes</code>, <code>expiresAt</code>, <code>extra</code></td>
</tr>
<tr>
<td><code>request</code></td>
<td>The HTTP platform's request (Express, Fastify, the Node adapter), with its headers and whatever middleware set on it; for the in-memory test client, a plain <code>{ method, url, headers }</code> object; <code>undefined</code> over stdio</td>
</tr>
<tr>
<td><code>requestInfo</code></td>
<td>The web-standard <code>Request</code> the SDK served</td>
</tr>
<tr>
<td><code>transport</code>, <code>era</code></td>
<td><code>'http'</code> or <code>'stdio'</code>; <code>'modern'</code> (protocol revision 2026-07-28) or <code>'legacy'</code> (the 2025 revisions)</td>
</tr>
<tr>
<td><code>signal</code></td>
<td>An <code>AbortSignal</code>, aborted when the client cancels the call or goes away: pass it on to <code>fetch()</code> and your database</td>
</tr>
<tr>
<td><code>reportProgress(progress, total?, message?)</code></td>
<td>Sends a progress notification, when the client asked for them</td>
</tr>
<tr>
<td><code>server</code></td>
<td>The SDK's own request context, for the rest (<code>mcpReq.envelope</code>, <code>mcpReq.inputResponses</code>)</td>
</tr>
</tbody></table>
<pre data-lang="typescript"><code>@Tool({
  name: 'export-orders',
  description: 'Export a month of orders as CSV',
})
async export(_input: unknown, ctx: McpContext) {
  const pages = await this.orders.pages();
  for (let page = 0; page &lt; pages; page++) {
    ctx.signal.throwIfAborted();
    await this.orders.exportPage(page, { signal: ctx.signal });
    await ctx.reportProgress(page + 1, pages);
  }
  return 'Exported';
}</code></pre>
<p><strong>Asking the user.</strong> A tool that needs the user's confirmation, or a missing value, returns <code>inputRequired()</code> from <code>@modelcontextprotocol/server</code>: the client asks the user, and calls the tool again with the answer, which <code>acceptedContent()</code> reads and validates:</p>
<pre data-lang="typescript"><code>@Tool({
  name: 'cancel-order',
  description: 'Cancel an order',
  inputSchema: z.object({ orderId: z.string() }),
})
cancel({ orderId }: { orderId: string }, ctx: McpContext) {
  const Confirmation = z.object({ confirm: z.boolean() });
  const answer = acceptedContent(
    ctx.server.mcpReq.inputResponses,
    'confirm',
    Confirmation,
  );
  if (!answer) {
    return inputRequired({
      inputRequests: {
        confirm: inputRequired.elicit({
          message: \`Cancel order \${orderId}?\`,
          requestedSchema: Confirmation,
        }),
      },
    });
  }
  return answer.confirm ? this.orders.cancel(orderId) : 'Kept the order';
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Over HTTP, this works with clients of the 2026-07-28 revision. A client of a 2025 revision is asked through a request from the server, which needs a session, and the endpoint keeps none: the call ends with a tool error. Over stdio, both work.</p>
</blockquote>
<h2 id="guards-interceptors-pipes-and-filters">Guards, interceptors, pipes and filters</h2>
<p>Every call runs through Nest's enhancers, bound on the class, on the method or globally, as for a route. The execution context's type is <code>'mcp'</code>, and <code>McpExecutionContext</code> reads the call, as <code>GqlExecutionContext</code> does for a GraphQL resolver. Only the support team may change an order:</p>
<pre data-lang='typescript title="orders/support-team.guard"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { McpExecutionContext } from '@nestjs/mcp';

@Injectable()
export class SupportTeamGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const mcp = McpExecutionContext.create(context);
    return mcp.getAuthInfo()?.extra?.team === 'support';
  }
}</code></pre>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Tool({ name: 'change-address', ... })
@UseGuards(SupportTeamGuard)
async changeAddress(...) {}</code></pre>
<p><code>McpExecutionContext.create(context)</code> has <code>getInput()</code> (the arguments), <code>getContext()</code> (the <code>McpContext</code>), <code>getKind()</code>, <code>getName()</code>, <code>getRequest()</code> and <code>getAuthInfo()</code>. Interceptors see the method's return value before it becomes the result, and can time, log or transform it. Pipes see the input as the call's <code>body</code>, so a global <code>ValidationPipe({ transform: true })</code> validates a DTO class you type the input with, as it does for a route. Custom parameter decorators made with <code>createParamDecorator()</code> work after the input and the context, as on GraphQL resolvers: <code>add(input, ctx, @CurrentUser() user)</code>.</p>
<p>Interceptors work the same way. This one logs how long each call takes, with its kind and name:</p>
<pre data-lang='typescript title="orders/call-logging.interceptor"'><code>import {
  Injectable,
  Logger,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import { McpExecutionContext } from '@nestjs/mcp';
import { tap, type Observable } from 'rxjs';

@Injectable()
export class CallLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('MCP');

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;unknown&gt; {
    const mcp = McpExecutionContext.create(context);
    const started = performance.now();
    return next
      .handle()
      .pipe(
        tap(() =&gt;
          this.logger.log(
            \`\${mcp.getKind()} \${mcp.getName()} took \${Math.round(performance.now() - started)} ms\`,
          ),
        ),
      );
  }
}</code></pre>
<p><code>@UseInterceptors(CallLoggingInterceptor)</code> on the <code>OrdersTools</code> class logs every tool, resource and prompt of the class.</p>
<blockquote>
<p><strong>Warning</strong> Global guards, interceptors and filters (<code>app.useGlobalGuards()</code>, <code>APP_GUARD</code>) run on MCP calls too, as they do on GraphQL resolvers, and on the HTTP request that carries them. An enhancer written for HTTP routes that reads <code>context.switchToHttp().getRequest()</code> should check <code>context.getType() === 'http'</code> first.</p>
</blockquote>
<h2 id="errors">Errors</h2>
<p>What a tool throws becomes a result with <code>isError: true</code>, which the model reads and can recover from: the message of an <code>HttpException</code> (a <code>BadRequestException('The address has no postcode')</code>), and <code>Internal server error</code> for any other error, which Nest's exception handler logs and whose message never reaches the client. Resources and prompts answer with JSON-RPC errors: a <code>NotFoundException</code> as resource-not-found, a <code>BadRequestException</code> as invalid params, another <code>HttpException</code> as an internal error carrying its message and status. An exception filter can answer instead: what it returns is the result, and a <code>ProtocolError</code> (from <code>@modelcontextprotocol/server</code>) it throws is the JSON-RPC error.</p>
<pre data-lang="typescript"><code>@Catch(PaymentProviderError)
export class PaymentProviderFilter implements ExceptionFilter {
  catch(exception: PaymentProviderError, host: ArgumentsHost) {
    if (host.getType&lt;McpContextType&gt;() !== 'mcp') {
      throw exception;
    }
    return {
      content: [
        {
          type: 'text',
          text: 'Payments are down; try again in a few minutes.',
        },
      ],
      isError: true,
    };
  }
}</code></pre>
<h2 id="authorization">Authorization</h2>
<p>The order API's MCP server answers questions about customers, so it requires a signed-in user. In MCP, the server is an OAuth 2.1 <strong>resource server</strong>: the client gets an access token from the store's identity provider (Auth0, Keycloak, Entra ID, WorkOS, your own), and sends it with every request. The server verifies it, and never issues tokens. Configure <code>auth</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRoot({
  name: 'cat-store',
  version: '1.0.0',
  auth: {
    verifier: IdentityProviderTokenVerifier,
    resource: 'https://api.catstore.example/mcp',
    authorizationServers: ['https://auth.catstore.example'],
    scopesSupported: ['orders:read'],
  },
}),</code></pre>
<ul>
<li><code>resource</code> is the canonical URL of the MCP server. Clients ask the identity provider for a token for it, and the server accepts only tokens issued for it (their audience), as the spec requires.</li>
<li><code>authorizationServers</code> are the issuers whose tokens it accepts. The module serves them, with <code>scopesSupported</code>, as the <a href="https://datatracker.ietf.org/doc/html/rfc9728">protected resource metadata</a> (RFC 9728) at <code>/.well-known/oauth-protected-resource/mcp</code>, where clients discover how to sign in.</li>
<li>A request without a valid token gets 401 with a <code>WWW-Authenticate: Bearer</code> challenge that points at the metadata. That challenge is what starts the client's sign-in.</li>
</ul>
<p>The <strong>verifier</strong> decides which tokens are valid. It's a class of yours with <code>verifyAccessToken(token)</code>, which returns the token's <code>AuthInfo</code>, or <code>null</code> to refuse it. Nest instantiates it, so it injects what it needs. For JWT access tokens, <code>JwtVerifier</code> from <code>@nestjs/authentication</code> checks the signature against the identity provider's keys, the issuer, the audience and the expiry:</p>
<pre data-lang='typescript title="auth/identity-provider-token.verifier"'><code>import { Injectable } from '@nestjs/common';
import { JwtVerifier } from '@nestjs/authentication';
import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';

const RESOURCE = 'https://api.catstore.example/mcp';

@Injectable()
export class IdentityProviderTokenVerifier implements McpTokenVerifier {
  private readonly jwt = new JwtVerifier({
    jwks: 'https://auth.catstore.example/.well-known/jwks.json',
    issuer: 'https://auth.catstore.example',
    audience: RESOURCE,
    type: 'at+jwt',
  });

  async verifyAccessToken(token: string): Promise&lt;AuthInfo&gt; {
    // A bad signature, an expired token or another audience throws a JwtError: answered with 401.
    const claims = await this.jwt.verify(token);
    return {
      token,
      clientId: String(claims.client_id ?? claims.sub),
      scopes: typeof claims.scope === 'string' ? claims.scope.split(' ') : [],
      expiresAt: claims.exp,
      resource: new URL(RESOURCE),
      extra: { team: claims.team },
    };
  }
}</code></pre>
<p>An error with <code>status: 401</code> (<code>JwtError</code>, <code>UnauthorizedException</code>) refuses the token; any other error (the keys could not be fetched) is answered with 500. Opaque tokens go through your identity provider's introspection endpoint instead, behind the same method.</p>
<p>For opaque tokens, the verifier asks the identity provider's introspection endpoint (<a href="https://datatracker.ietf.org/doc/html/rfc7662">RFC 7662</a>) instead:</p>
<pre data-lang='typescript title="auth/introspection-token.verifier"'><code>import { Injectable } from '@nestjs/common';
import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';

const RESOURCE = 'https://api.catstore.example/mcp';

@Injectable()
export class IntrospectionTokenVerifier implements McpTokenVerifier {
  async verifyAccessToken(token: string): Promise&lt;AuthInfo | null&gt; {
    const credentials = btoa(
      \`\${process.env.INTROSPECTION_CLIENT_ID}:\${process.env.INTROSPECTION_CLIENT_SECRET}\`,
    );
    const response = await fetch(
      'https://auth.catstore.example/oauth/introspect',
      {
        method: 'POST',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          authorization: \`Basic \${credentials}\`,
        },
        body: new URLSearchParams({ token }),
      },
    );
    if (!response.ok) {
      // No verdict on the token: answered with 500.
      throw new Error(\`Token introspection failed with \${response.status}\`);
    }
    const claims = (await response.json()) as {
      active: boolean;
      aud?: string | string[];
      client_id: string;
      scope?: string;
      exp: number;
    };
    if (!claims.active || ![claims.aud].flat().includes(RESOURCE)) {
      return null; // Answered with 401.
    }
    return {
      token,
      clientId: claims.client_id,
      scopes: claims.scope ? claims.scope.split(' ') : [],
      expiresAt: claims.exp,
      resource: new URL(RESOURCE),
    };
  }
}</code></pre>
<p>Whichever verifier you write, the module checks two things in what it returns: <code>resource</code> must be the <code>auth.resource</code> URL, and <code>expiresAt</code> must be set and in the future. A token that fails either is refused with 401.</p>
<p><strong>Scopes.</strong> <code>scopes</code> on a tool, a resource or a prompt names what the token must carry for it. A call without them is answered, before the method runs, with 403 and the missing scopes in the challenge, and the client asks the user to grant them (step-up authorization). <code>requiredScopes</code> in <code>auth</code> requires scopes on every request:</p>
<pre data-lang="typescript"><code>@Tool({ name: 'change-address', ..., scopes: ['orders:write'] })</code></pre>
<p>Declaring <code>scopes</code> without <code>auth</code> fails at startup, because nothing would check them. The token is <code>ctx.authInfo</code> in methods, and <code>McpExecutionContext.create(context).getAuthInfo()</code> in guards, for decisions scopes don't express.</p>
<p><strong>With <code>@nestjs/authentication</code> and <code>@nestjs/authorization</code>.</strong> Their global guards run on every MCP call. The authentication guard authenticates the call with your providers, from the HTTP request it arrived in: a <code>JwtBearerProvider</code> that accepts the identity provider's tokens accepts the MCP client's. <code>@CurrentUser()</code> and <code>AuthenticationContext</code> then work in tools, and <code>@Can()</code> policies decide each call:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@Tool({
  name: 'refund',
  description: 'Refund an order',
  inputSchema: z.object({ orderId: z.string() }),
})
@Can(OrderPolicy, 'refund')
refund(
  { orderId }: { orderId: string },
  ctx: McpContext,
  @CurrentUser() agent: Agent,
) {
  return this.orders.refund(orderId, agent);
}</code></pre>
<p>Exempt the endpoint's route from the authentication guard with <code>decorators: [Public()]</code>, and let <code>auth</code> answer its unauthenticated requests: the guard's own challenge doesn't point MCP clients at the metadata. A refusal on a call is a tool error, <code>Unauthorized</code> or <code>Forbidden</code>, and a tool that declares no <code>@Can()</code> is denied, as a route is. Over stdio there is no request, so a call is anonymous unless a provider of your own authenticates it from the environment.</p>
<blockquote>
<p><strong>Hint</strong> This needs <code>@nestjs/authentication</code> 0.1.3 and <code>@nestjs/authorization</code> 0.1.1 or later, the first versions that know MCP calls (context type <code>'mcp'</code>). With earlier ones, the global guard finds no credentials on a call: mark the providers of your tools <code>@Public()</code>.</p>
</blockquote>
<h2 id="per-request-visibility">Per-request visibility</h2>
<p><code>scopes</code> keeps a tool listed and challenges the call, which suits a client that can ask the user for more. Sometimes a tool shouldn't be there at all for a request: it's behind a feature flag, it belongs to another tenant, or the client will never be granted its scope. The store releases <code>refund</code> to a few support agents first. <code>filter</code> picks the primitives each request is served, before its server registers them:</p>
<pre data-lang='typescript title="app.module.ts"'><code>McpModule.forRootAsync({
  imports: [FlagsModule],
  inject: [FlagsService],
  useFactory: (flags: FlagsService) =&gt; ({
    name: 'cat-store',
    version: '1.0.0',
    filter: async ({ tools }, { authInfo }) =&gt; {
      const refunds = await flags.isEnabled('refunds', authInfo?.clientId);
      return {
        tools: tools.filter((tool) =&gt; tool.name !== 'refund' || refunds),
      };
    },
  }),
}),</code></pre>
<ul>
<li>It receives every primitive the application declares, as <code>tools</code>, <code>resources</code>, <code>resourceTemplates</code> and <code>prompts</code>, and returns a subset of each. A list it leaves out keeps all of its kind. The second argument is what the server is built for: <code>transport</code>, <code>era</code>, <code>authInfo</code> (with <code>auth</code>) and <code>request</code>, the HTTP platform's request.</li>
<li>A primitive left out is neither listed nor callable: a call to it gets the SDK's unknown-tool error, before any guard runs.</li>
<li>When no tool is left, the server stops advertising tools, and <code>tools/list</code> answers "Method not found" rather than an empty list. Resources and prompts work the same way.</li>
<li>It runs once per HTTP request. Over stdio, it runs once per connection, and once more when a client opens with a <code>server/discover</code> probe and then falls back to the 2025 handshake: twice on one connection, with a different <code>era</code>.</li>
<li>If it throws, or returns a primitive it wasn't given, the request fails. It is never served every primitive instead.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> A client keeps the list it fetched, so a change in what <code>filter</code> returns (a flag turned on) shows once it lists the tools again.</p>
</blockquote>
<h2 id="decorators">Decorators</h2>
<table>
<thead>
<tr>
<th>Decorator</th>
<th>Options</th>
<th>The method is called with</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Tool()</code></td>
<td><code>name</code>, <code>title</code>, <code>description</code>, <code>inputSchema</code>, <code>outputSchema</code>, <code>annotations</code>, <code>icons</code>, <code>_meta</code>, <code>scopes</code></td>
<td>The validated arguments, the context</td>
</tr>
<tr>
<td><code>@Resource()</code></td>
<td><code>uri</code>, <code>name</code>, <code>title</code>, <code>description</code>, <code>mimeType</code>, <code>size</code>, <code>annotations</code>, <code>icons</code>, <code>_meta</code>, <code>cacheHint</code>, <code>scopes</code></td>
<td><code>{}</code>, the context (<code>ctx.uri</code>)</td>
</tr>
<tr>
<td><code>@ResourceTemplate()</code></td>
<td><code>uriTemplate</code>, and the same</td>
<td>The template's variables, the context</td>
</tr>
<tr>
<td><code>@Prompt()</code></td>
<td><code>name</code>, <code>title</code>, <code>description</code>, <code>argsSchema</code>, <code>icons</code>, <code>_meta</code>, <code>scopes</code></td>
<td>The validated arguments, the context</td>
</tr>
</tbody></table>
`
})
