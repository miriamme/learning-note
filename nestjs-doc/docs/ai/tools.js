registerDocument("/ai/tools", {
  ko: `<p>에이전트 함수는 모델이 호출될 수 있는 프로바이더 중 하나인 방법이며, 인수가 채우거나 무언가를 변경하기 위해, 모델은 메소드가 반환되는 것을 읽습니다. 그 후 함수나 답변을 호출합니다. 에이전트 함수를 작성합니다. 모델은 도구로 제공됩니다.</p>
<p>상점의 조수는 주문에 대한 질문에 대한 답변을 얻으므로 모델은 주문해야 합니다. <code>@nestjs/ai</code>에서는 <code>@AgentFunction()</code>로 장식되는 방법이며, 보안, 인터셉터, 파이프 및 예외 필터를 통해 실행되며 사용자로서 모델이 행동합니다. <code>@nestjs/ai</code>을 넘어 아무 것도 필요 없습니다.</p>
<h2 id="define-an-agent-function">에이전트 함수를 정의합니다.</h2>
<p><code>inputSchema</code>은 함수의 인수를 설명합니다. 모델은 JSON Schema를 보내며, 모든 호출은 메소드가 실행되기 전에 검증됩니다. 모델은 이름과 설명에 의해 기능을 선택, 그리고 <code>.describe()</code> 텍스트에서 인수를 작성:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AgentFunction } from '@nestjs/ai';
import * as z from 'zod';
import { OrdersService } from './orders.service.js';

@Injectable()
export class OrdersTools {
  constructor(private readonly orders: OrdersService) {}

  @AgentFunction({
    name: 'find-order',
    description: 'Find an order by its id, with its status',
    inputSchema: z.object({
      orderId: z.string().describe('The order id, such as ord_123'),
    }),
  })
  async find({ orderId }: { orderId: string }) {
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new NotFoundException(\`There is no order \${orderId}\`);
    }
    return { id: order.id, status: order.status, total: order.total };
  }
}</code></pre>
<p><code>@AgentFunction()</code>는 4개의 선택권, 그들 전부를 선택 가지고 갑니다:</p>
<ul>
<li><strong>name</strong>: 어떤 호출은 기능에 의해, 그리고 모델이 호출하는 것은. <code>name</code>의 메소드의 기본값은 1 ~ 64 자이어야하며, <code>A-Z a-z 0-9 _ -</code>에서 1 ~ 64 자로 구성되어 있으며, 어떤 모델 프로바이더가 <code>name</code> 도구로 수락하는 것입니다.</li>
<li><strong>description</strong>: 어떤 기능은, 모형을 위해.</li>
<li><strong>inputSchema</strong>: 그 인수, 객체 스키마로. 하나없이, 함수는 아무도 걸립니다.</li>
<li><strong>scopes</strong>: <code>scopes</code> 호출기는 반드시 보아야 합니다: 누가 에이전트가 행동하는지 확인 합니다. <a href="#/ai/tools#who-the-agent-acts-for">↗ Who the agent acts for</a></li>
</ul>
<p>다른 업체로 클래스를 등록:</p>
<pre data-lang='typescript title="orders/orders.module"'><code>@Module({
  providers: [OrdersService, OrdersTools],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p><code>AiModule</code>은 애플리케이션의 모든 모듈의 에이전트 기능을 찾습니다. 자체 <code>include</code> 옵션은 모듈에 대한 검색을 제한합니다.</p>
<h2 id="give-a-call-its-tools">그 도구를 호출하십시오</h2>
<p><code>tools</code>의 콜리스트, 에이전트는 모델이 사용할 수 있습니다, 이름 또는 프로바이더 클래스 (클래스의 모든 에이전트 기능), 그리고 <code>caller</code>와 함께 작동 하는 것을 말한다:</p>
<pre data-lang='typescript title="assistant/assistant.controller"'><code>import { Body, Controller, Post, Req } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import type { Request } from 'express';

@Controller('assistant')
export class AssistantController {
  constructor(private readonly ai: AiService) {}

  @Post('questions')
  async ask(@Body() body: { question: string }, @Req() request: Request) {
    const { text } = await this.ai.generateText({
      instructions:
        'You help customers of the cat store with their orders. ' +
        'Look an order up before you answer about it.',
      prompt: body.question,
      tools: ['find-order'],
      caller: { request },
    });
    return { answer: text };
  }
}</code></pre>
<p>모델은 도구로 콜리스트, 그리고 다른 기능을 제공합니다. 호출할 때, 인수는 함수의 스키마에 대한 검증, 메소드 실행, 그리고 반환은 더 많은 기능을 호출하는 모델로 다시 전송됩니다 또는 답변. 모델의 답변은 하나의 모델 호출이며 <code>maxSteps</code>, 10 기본적으로, 여러 호출이 어떻게 만드는지 캡합니다. <a href="#/ai/agents#the-agent-loop">에이전트 루프</a>를 참조하십시오. 학자는 결코 방법을 도달하지 않는다, 또는 그 감시 : 모델은 잘못 무슨 말을, 다시 시도 할 수 있습니다.</p>
<p>실수는 일찍 실패 :</p>
<ul>
<li>어떤 것도 없는 에이전트 함수를 나열하는 호출, 또는 어떤 클래스도 없는 클래스, 전송하기 전에 거부: <code>There is no agent function named "find-orders". Agent functions: find-order, change-address.</code></li>
<li>이름 모델 프로바이더는 시작시 실패를 거부, 방법을 명명. 따라서 1개의 이름과 대리인 기능을 하고, 요청시 면책된 프로바이더에 대리인 기능: 대신 <code>caller</code>를 통해서 어떤 전화 필요든지 통과하십시오.</li>
<li>JSON Schema를 가진 Standard Schema가 아닌 스키마를 하거나 객체를 설명하지 않습니다.</li>
</ul>
<p>이 모델은 JSON으로 메소드가 반환되는 것을 읽습니다. 그 ISO 문자열로 날짜를 읽고 <code>null</code>로 정의되지 않습니다. MCP 클라이언트가 MCP <code>CallToolResult</code>를 반환 할 수 있는 방법 : 모델은 구조화 된 내용을 읽거나 다른 텍스트 블록을 결합합니다. 이미지, 오디오 및 다른 블록은 모델에 도달하지 않으며 로그에 경고가 이렇게 말합니다. isError와 함께 결과 : true는 도구 오류이며, 텍스트가 있습니다.</p>
<h2 id="the-call-context">콜 컨텍스트</h2>
<p>에이전트 함수는 인수와 <code>AgentFunctionContext</code>, <code>@nestjs/ai</code>에서 호출됩니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code></td>
<td>에이전트 함수의 이름</td>
</tr>
<tr>
<td><code>request</code></td>
<td>HTTP 요청은 호출이 실행되며, <code>caller.request</code>, 헤더와 <code>user</code>의 인증 설정이 실행됩니다.</td>
</tr>
<tr>
<td><code>user</code>, <code>scopes</code></td>
<td><code>caller.user</code> 및 <code>caller.scopes</code> : 전화가 요청이없는 경우, 큐 작업에</td>
</tr>
<tr>
<td><code>toolCallId</code></td>
<td>이 도구 호출의 모델 ID, 대화에 대한 기능 로그를 묶기</td>
</tr>
<tr>
<td><code>idempotencyKey</code></td>
<td>내구성이 뛰어나면, 이 전화의 모든 시도에 동일합니다. <code>undefined</code> 다른 곳에서 <a href="#/ai/agents#durable-agent-runs">↗ durable run</a></td>
</tr>
<tr>
<td><code>messages</code></td>
<td>대화는 시스템 프롬프트 없이 함수를 호출했을 때 모델을 읽었습니다.</td>
</tr>
<tr>
<td><code>signal</code></td>
<td><code>AbortSignal</code>, 호출이 있을 때 낙태: <code>fetch()</code> 및 데이터베이스에 전달</td>
</tr>
<tr>
<td><code>reportProgress(progress, total?, message?)</code></td>
<td>스트림 응답에서, 브라우저를 호출의 진행; 다른 곳에서는 아무것도하지 않습니다 <a href="#/ai/agents#streaming-to-the-browser">↗ streamed answer</a></td>
</tr>
</tbody></table>
<p><code>change-address</code>은 보조가 주문의 배달 주소를 변경합니다. 그것은 데이터베이스에 통화 <code>signal</code>를 전달하고, 주문이 고객의임을 확인하는 가드은 다음과 같습니다.</p>
<pre data-lang='typescript title="assistant/assistant.tools"'><code>import { Injectable, UseGuards } from '@nestjs/common';
import { AgentFunction, type AgentFunctionContext } from '@nestjs/ai';
import * as z from 'zod';
import { OrdersService } from '../orders/orders.service.js';
import { OrderOwnerGuard } from './order-owner.guard.js';

@Injectable()
export class AssistantTools {
  constructor(private readonly orders: OrdersService) {}

  @AgentFunction({
    name: 'change-address',
    description:
      'Change the delivery address of an order that has not shipped yet',
    inputSchema: z.object({
      orderId: z.string().describe('The order id, such as ord_123'),
      address: z.string().min(10).describe('The full new address'),
    }),
  })
  @UseGuards(OrderOwnerGuard)
  async changeAddress(
    { orderId, address }: { orderId: string; address: string },
    ctx: AgentFunctionContext,
  ) {
    const order = await this.orders.changeAddress(orderId, address, {
      signal: ctx.signal,
    });
    return { id: order.id, address: order.address };
  }
}</code></pre>
<h2 id="who-the-agent-acts-for">에이전트가 행동하는 것</h2>
<p><code>caller</code>은 전화가 행동하고 에이전트 기능, 그들의 감시 및 인증 패키지가 상황에 읽는 것을 말한다 :</p>
<ul>
<li><strong>request</strong>: 경로에서, Express의 HTTP <code>request</code>, Fastify 또는 Node 어댑터, <code>@Req()</code>가 주입합니다. 함수는 <code>ctx.request</code>로, <code>user</code>로 설정된 인증이 경로의 가드가 됩니다.</li>
<li><strong>user</strong> 및 <strong>scopes</strong> : 요청이 없거나, 큐 작업 또는 예약 된 작업에 관해서는 통화가 작동하고 무엇을 할 수 있는지. 그들은 <code>ctx.user</code> 및 <code>ctx.scopes</code>입니다.</li>
</ul>
<p><code>@AgentFunction()</code> 선언 <code>scopes</code>는 <code>caller.scopes</code>에서 보유하는 통화 전용 기능 : 그렇지 않으면, 통화는 모든 경비가 실행되기 전에 거부되며, 모델은 <code>Forbidden: this tool needs the scope(s) orders:refund</code>을 읽습니다. 매일 밤의 작업은 환불 요청을 아무도 대답, 상점의 환불 봇으로 :</p>
<pre data-lang='typescript title="refunds/refund-review.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';

@Injectable()
export class RefundReviewService {
  constructor(private readonly ai: AiService) {}

  review(ticket: { body: string }) {
    return this.ai.generateText({
      label: 'refund-review',
      instructions:
        'Decide whether the refund request is justified, and refund the ' +
        'order if it is.',
      prompt: ticket.body,
      tools: ['find-order', 'refund'],
      caller: {
        user: { id: 'refund-bot', team: 'support' },
        scopes: ['orders:refund'],
      },
    });
  }
}</code></pre>
<p><code>caller</code> 부족이 발생하지 않습니다. <code>caller</code>없이 통화는 요청, 사용자 및 범위가 없습니다.</p>
<h2 id="guards-interceptors-pipes-and-filters">가드, 인터셉터, 파이프 및 필터</h2>
<p>모든 에이전트 함수 호출은 Nest의 증강 인자를 통해 실행되며, 클래스에 바인딩하거나, 메소드 또는 글로벌으로, 경로에. 실행 컨텍스트의 타입은 <code>'ai'</code>이고, <code>AiExecutionContext</code>는 호출을 읽습니다. 고객은 자신의 주문을 변경할 수 있습니다:</p>
<pre data-lang='typescript title="assistant/order-owner.guard"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { AiExecutionContext, type AiContextType } from '@nestjs/ai';
import { OrdersService } from '../orders/orders.service.js';

@Injectable()
export class OrderOwnerGuard implements CanActivate {
  constructor(private readonly orders: OrdersService) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    if (context.getType&lt;AiContextType&gt;() !== 'ai') {
      return false;
    }
    const call = AiExecutionContext.create(context);
    const { orderId } = call.getInput&lt;{ orderId: string }&gt;();
    const order = await this.orders.findById(orderId);
    return order?.customerId === call.getRequest()?.user?.id;
  }
}</code></pre>
<p><code>AiExecutionContext.create(context)</code>에는 <code>getType()</code>, <code>getInput()</code> (변환자, <code>switchToRpc().getData()</code>), <code>getContext()</code> (<code>AgentFunctionContext</code>), <code>getName()</code> 및 <code>getRequest()</code>이 있습니다. 에이전트 함수 호출은 이러한 작업을 통해 진행되며, 순서:</p>
<ol>
<li>인수는 함수의 스키마에 대해 검증됩니다.</li>
<li>함수의 <code>scopes</code>는 콜러의 것에 대해 검사합니다.</li>
<li>가드가 실행되고, 글로벌은 먼저, 그 후, 인터셉터와 파이프, 라우트 핸들러의 주위에.</li>
<li>메서드는, 인수와 context와 함께 실행됩니다.</li>
</ol>
<p>파이프는 호출의 <code>body</code>로 인수를 볼 수 있으므로 <code>ValidationPipe</code>는 함수의 스키마가 가지고있는 후 DTO 클래스를 검증하고 <code>ValidationPipe</code>가 건너뛰는 <code>custom</code> 매개 변수로 컨텍스트를 볼 수 있습니다. <code>createParamDecorator()</code> 작업으로 만든 사용자 정의 매개 변수 데코레이터는 인수와 상황에 따라: <code>changeAddress(input, ctx, @CurrentUser() user)</code>.</p>
<p>인터셉터는 모델이 이전의 방법의 반환값을 볼 수 있습니다. 이 하나의 로그는 모델의 도구 호출의 ID와 함께,:</p>
<pre data-lang='typescript title="common/tool-audit.interceptor"'><code>import {
  Injectable,
  Logger,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import { AiExecutionContext } from '@nestjs/ai';
import { tap, type Observable } from 'rxjs';

@Injectable()
export class ToolAuditInterceptor implements NestInterceptor {
  private readonly logger = new Logger('AgentFunctions');

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;unknown&gt; {
    const call = AiExecutionContext.create(context);
    const { toolCallId } = call.getContext();
    return next
      .handle()
      .pipe(tap(() =&gt; this.logger.log(\`\${call.getName()} (\${toolCallId})\`)));
  }
}</code></pre>
<p>에이전트 함수는 오류로 모델을 도달하면 복구 할 수 있으며, 사용자에 대해 알려줍니다. <code>Forbidden resource</code>로 가드의 굴절, <code>HttpException</code> (<code>BadRequestException('The address has no postcode')</code>)의 메시지 및 다른 오류 <code>Internal server error</code>의 예외 핸들러 로그와 그 메시지가 모델에 도달하지 못합니다. 예외 필터는 대신 응답 할 수 있습니다 : 그것이 반환하는 것은 기능의 결과입니다.</p>
<blockquote>
<p>경고 글로벌 가드, 인터셉터 및 필터 (<code>APP_GUARD</code>, <code>app.useGlobalGuards()</code>)는 에이전트 함수 호출을 실행하여 MCP 통화에 대응합니다. <code>context.switchToHttp()</code>을 읽는 HTTP 경로에 대한 향상된 기록은 <code>context.getType() === 'http'</code>를 먼저 검사해야 합니다.</p>
</blockquote>
<h2 id="serving-mcp-clients-too">MCP 클라이언트를 너무 서빙</h2>
<p>순서 API는 이미 <a href="#/mcp/overview">MCP 서버</a>, 그 클라이언트, 지원 팀의 조수, 전화 <code>find-order</code> 너무. 하나의 방법은 두 소비자를 제공합니다 : 그것은 MCP 클라이언트, <code>@AgentFunction()</code>, 애플리케이션의 에이전트에 대한 <code>@Tool()</code>를 <a href="#/mcp/primitives#tools">@nestjs/mcp</a>, 자체 옵션으로 운반합니다. 네이터는 다른 것을 읽습니다: 혼자 <code>@Tool()</code>를 가진 방법은 대리인 기능 없음이고, 혼자 <code>@AgentFunction()</code>를 가진 사람은 MCP 공구가 없습니다. schema 상수는 두 번 schema를 작성합니다.</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>import { Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { AgentFunction } from '@nestjs/ai';
import { Tool } from '@nestjs/mcp';
import * as z from 'zod';
import { OrderVisibilityGuard } from './order-visibility.guard.js';
import { OrdersService } from './orders.service.js';

const FindOrderInput = z.object({
  orderId: z.string().describe('The order id, such as ord_123'),
});

@Injectable()
export class OrdersTools {
  constructor(private readonly orders: OrdersService) {}

  @Tool({
    name: 'find-order',
    description: 'Find an order by its id, with its status',
    inputSchema: FindOrderInput,
    annotations: { readOnlyHint: true },
  })
  @AgentFunction({
    name: 'find-order',
    description: 'Find an order by its id, with its status',
    inputSchema: FindOrderInput,
  })
  @UseGuards(OrderVisibilityGuard)
  async find({ orderId }: { orderId: string }) {
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new NotFoundException(\`There is no order \${orderId}\`);
    }
    return { id: order.id, status: order.status, total: order.total };
  }
}</code></pre>
<p>각 소비자는 자체 데코레이터를 찾습니다 : <code>McpModule</code>은 <code>include</code> 목록의 <code>@Tool()</code> 방법을 제공하며 <code>AiModule</code>는 <code>@AgentFunction()</code> 방법을 찾습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: { default: anthropic('claude-opus-5-5') },
    }),
    McpModule.forRoot({
      name: 'cat-store',
      version: '1.0.0',
      include: [OrdersModule],
    }),
    OrdersModule,
    AssistantModule,
  ],
})
export class AppModule {}</code></pre>
<p>MCP 클라이언트는 <code>find-order</code>을 얻을, 조수는 <code>find-order</code>과 <code>change-address</code>를 호출 할 수 있습니다, <code>@Tool()</code>가 없습니다.</p>
<p>통화의 두 종류는 자체의 컨텍스트 유형이 있다: <code>'mcp'</code> for the MCP client's call, which <code>McpExecutionContext</code> reads, and <code>'ai'</code> for the agent's, which <code>AiExecutionContext</code> reads. 두 가지 모두 볼 수있는 방법의 가드, 인터셉터 및 필터, 그리고 <code>context.getType()</code>와 함께 그 부분을 알려줍니다. <code>find-order</code>는 조수를 통해 고객만 자신의 주문을 보여줍니다, 그리고 지원 팀은 MCP 클라이언트를 각 순서:</p>
<pre data-lang='typescript title="orders/order-visibility.guard"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { AiExecutionContext, type AiContextType } from '@nestjs/ai';
import type { McpContextType } from '@nestjs/mcp';
import { OrdersService } from './orders.service.js';

@Injectable()
export class OrderVisibilityGuard implements CanActivate {
  constructor(private readonly orders: OrdersService) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    switch (context.getType&lt;AiContextType | McpContextType&gt;()) {
      case 'mcp':
        return true;
      case 'ai': {
        const call = AiExecutionContext.create(context);
        const { orderId } = call.getInput&lt;{ orderId: string }&gt;();
        const order = await this.orders.findById(orderId);
        return !order || order.customerId === call.getRequest()?.user?.id;
      }
      default:
        return false;
    }
  }
}</code></pre>
<p>방법은 두 번째 인수는 MCP 클라이언트의 호출에 대한 <code>McpContext</code>이며, <code>AgentFunctionContext</code>는 에이전트의 경우입니다. <code>createParamDecorator()</code>로 만든 사용자 정의 매개 변수 장식, 전화의 모든 종류를 위해 실행, 그리고 <code>ExecutionContext</code> 그들은 그들이 그들이 실행 전화의 유형이 수신.</p>
<h2 id="with-nestjsauthentication-and-nestjsauthorization"><code>@nestjs/authentication</code>과 <code>@nestjs/authorization</code>로</h2>
<p><a href="#/security/authentication">@nestjs/authentication</a> 및 <a href="#/security/authorization">@nestjs/authorization</a>는 MCP 클라이언트의 통화를 읽는 것과 같이 에이전트 함수 호출을 읽습니다. 그 인수로부터, 요청이 호출됩니다. 경로에서, 글로벌 인증은 요청에 따라 각 통화를 인증 (전도: 경로의 결과는 재사용), <code>@CurrentUser()</code> 및 <code>AuthenticationContext</code> 에이전트 기능에서 작동, <code>@Can()</code> 정책은 각 통화를 결정. <code>@Can()</code>가 denied를 선언하는 에이전트 함수는 경로가 되고, 모델은 <code>Forbidden</code>을 읽습니다.</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@AgentFunction({
  name: 'cancel-order',
  description: 'Cancel an order that has not shipped yet',
  inputSchema: z.object({ orderId: z.string() }),
})
@Can(OrderPolicy, 'cancel')
cancel(
  { orderId }: { orderId: string },
  ctx: AgentFunctionContext,
  @CurrentUser() customer: Customer,
) {
  return this.orders.cancel(orderId, customer.id);
}</code></pre>
<p>일에서, 거기는 요구 없습니다. <code>@Can()</code>은 컨텍스트에서 콜러의 <code>user</code>를 찾아 인증 가드가 stdio를 넘기 때문에, 익명으로 전화를 처리하므로 <code>@Public()</code>를 호출하는 에이전트 함수의 프로바이더를 표시하십시오.</p>
<pre data-lang='typescript title="refunds/refund.tools"'><code>@Injectable()
@Public()
export class RefundTools {
  constructor(private readonly orders: OrdersService) {}

  @AgentFunction({
    name: 'refund',
    description: 'Refund an order to the card it was paid with',
    inputSchema: z.object({ orderId: z.string() }),
    scopes: ['orders:refund'],
  })
  @Can(OrderPolicy, 'refund')
  refund({ orderId }: { orderId: string }) {
    return this.orders.refund(orderId);
  }
}</code></pre>
<p>refusal은 Nest의 <code>UnauthorizedException</code> 또는 <code>ForbiddenException</code>이며, 경로에 따라 모델은 도구의 오류로 읽습니다. <code>Unauthorized</code> 또는 <code>Forbidden</code>.</p>
<blockquote>
<p><strong>Hint</strong> 이 <code>@nestjs/authentication</code> 0.1.4 및 <code>@nestjs/authorization</code> 0.1.2 이상이 <code>'ai'</code> 컨텍스트 유형을 알고있는 첫 번째 버전이 필요합니다.</p>
</blockquote>
<h2 id="tools-in-your-own-ai-sdk-calls">자체 AI SDK 호출에서 도구</h2>
<p><code>AiTools</code>는 AI SDK의 <code>tools</code>: <code>select()</code>가 호출의 <code>tools</code>가 동일하게 진행되며, <code>caller</code>는 AI SDK 자체를 호출하는 코드에 대해 호출이 실행됩니다. 기능은 스키마, 범위 및 향상자를 유지합니다.</p>
<pre data-lang='typescript title="support/summaries.service"'><code>@Injectable()
export class SummariesService {
  constructor(
    @InjectModel('fast') private readonly model: LanguageModel,
    private readonly tools: AiTools,
  ) {}

  summarize(thread: string, request: Request) {
    return generateText({
      model: this.model,
      prompt: thread,
      tools: this.tools.select(['find-order'], { caller: { request } }),
      stopWhen: stepCountIs(3),
    });
  }
}</code></pre>
<p><code>stopWhen</code>과 <code>stepCountIs()</code>는 AI SDK의: 그것은 그것의 호출의 어떤 것과 같이, 그것의 자신의 반복을 여기 실행합니다.</p>
`,
  en: `<p>An agent function is a method of one of your providers that the model may call, with arguments it fills in, to look something up or to change something: the model reads what the method returns, then calls more functions or answers. You write an agent function; the model is offered it as a tool.</p>
<p>The store's assistant answers questions about orders, so its model must look orders up. In <code>@nestjs/ai</code>, the method that does it is decorated with <code>@AgentFunction()</code>, and it runs through the guards, interceptors, pipes and exception filters of its class and method, as the user the model acts for. It needs nothing beyond <code>@nestjs/ai</code>.</p>
<h2 id="define-an-agent-function">Define an agent function</h2>
<p><code>inputSchema</code> describes the function's arguments: the model is sent its JSON Schema, and every call is validated against it before the method runs. The model picks a function by its name and description, and fills the arguments in from their <code>.describe()</code> texts:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AgentFunction } from '@nestjs/ai';
import * as z from 'zod';
import { OrdersService } from './orders.service.js';

@Injectable()
export class OrdersTools {
  constructor(private readonly orders: OrdersService) {}

  @AgentFunction({
    name: 'find-order',
    description: 'Find an order by its id, with its status',
    inputSchema: z.object({
      orderId: z.string().describe('The order id, such as ord_123'),
    }),
  })
  async find({ orderId }: { orderId: string }) {
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new NotFoundException(\`There is no order \${orderId}\`);
    }
    return { id: order.id, status: order.status, total: order.total };
  }
}</code></pre>
<p><code>@AgentFunction()</code> takes four options, all of them optional:</p>
<ul>
<li><strong><code>name</code></strong>: what calls list the function by, and what the model calls it by. It defaults to the method's name, and must be 1 to 64 characters out of <code>A-Z a-z 0-9 _ -</code>, which is what model providers accept as a tool name.</li>
<li><strong><code>description</code></strong>: what the function does, for the model.</li>
<li><strong><code>inputSchema</code></strong>: its arguments, as an object schema. Without one, the function takes none.</li>
<li><strong><code>scopes</code></strong>: the scopes the caller must hold: see <a href="#/ai/tools#who-the-agent-acts-for">Who the agent acts for</a>.</li>
</ul>
<p>Register the class as a provider, as any other:</p>
<pre data-lang='typescript title="orders/orders.module"'><code>@Module({
  providers: [OrdersService, OrdersTools],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p><code>AiModule</code> finds the agent functions of every module of the application; its own <code>include</code> option limits the search to the modules it lists.</p>
<h2 id="give-a-call-its-tools">Give a call its tools</h2>
<p>A call lists, in <code>tools</code>, the agent functions its model may use, by name or by provider class (every agent function of the class), and says who it acts for with <code>caller</code>:</p>
<pre data-lang='typescript title="assistant/assistant.controller"'><code>import { Body, Controller, Post, Req } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import type { Request } from 'express';

@Controller('assistant')
export class AssistantController {
  constructor(private readonly ai: AiService) {}

  @Post('questions')
  async ask(@Body() body: { question: string }, @Req() request: Request) {
    const { text } = await this.ai.generateText({
      instructions:
        'You help customers of the cat store with their orders. ' +
        'Look an order up before you answer about it.',
      prompt: body.question,
      tools: ['find-order'],
      caller: { request },
    });
    return { answer: text };
  }
}</code></pre>
<p>The model is offered the functions the call lists, as tools, and no other. When it calls one, the arguments are validated against the function's schema, the method runs, and what it returns is sent back to the model, which calls more functions or answers. Each of the model's answers is one model call, and <code>maxSteps</code>, 10 by default, caps how many a call makes: see <a href="#/ai/agents#the-agent-loop">The agent loop</a>. Arguments the schema refuses never reach the method, nor its guards: the model is told what's wrong, and can try again.</p>
<p>Mistakes fail early:</p>
<ul>
<li>A call that lists an agent function that doesn't exist, or a class without any, is refused before anything is sent: <code>There is no agent function named "find-orders". Agent functions: find-order, change-address.</code></li>
<li>A name model providers refuse fails at startup, naming the method. So do two agent functions with one name, and an agent function on a request-scoped provider: pass what a call needs through <code>caller</code> instead.</li>
<li>So does a schema that isn't a Standard Schema with JSON Schema, or doesn't describe an object.</li>
</ul>
<p>The model reads what the method returns as JSON: a <code>Date</code> as its ISO string, and <code>undefined</code> as <code>null</code>. A method that also serves MCP clients may return an MCP <code>CallToolResult</code>: the model reads its <code>structuredContent</code>, or else its text blocks, joined. Images, audio and other blocks don't reach the model, and a warning in the log says so. A result with <code>isError: true</code> is a tool error, with its text.</p>
<h2 id="the-call-context">The call context</h2>
<p>An agent function is called with its arguments and an <code>AgentFunctionContext</code>, from <code>@nestjs/ai</code>:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code></td>
<td>The agent function's name</td>
</tr>
<tr>
<td><code>request</code></td>
<td>The HTTP request the call runs in, <code>caller.request</code>, with its headers and the <code>user</code> your authentication set on it</td>
</tr>
<tr>
<td><code>user</code>, <code>scopes</code></td>
<td><code>caller.user</code> and <code>caller.scopes</code>: who the call acts for where there is no request, as in a queue job</td>
</tr>
<tr>
<td><code>toolCallId</code></td>
<td>The model's id for this tool call, to tie the function's logs to the conversation</td>
</tr>
<tr>
<td><code>idempotencyKey</code></td>
<td>In a <a href="#/ai/agents#durable-agent-runs">durable run</a>, the same for every attempt of this call; <code>undefined</code> elsewhere</td>
</tr>
<tr>
<td><code>messages</code></td>
<td>The conversation the model had read when it called the function, without the system prompt</td>
</tr>
<tr>
<td><code>signal</code></td>
<td>An <code>AbortSignal</code>, aborted when the call is: pass it on to <code>fetch()</code> and your database</td>
</tr>
<tr>
<td><code>reportProgress(progress, total?, message?)</code></td>
<td>In a <a href="#/ai/agents#streaming-to-the-browser">streamed answer</a>, sends the browser the call's progress; elsewhere, does nothing</td>
</tr>
</tbody></table>
<p><code>change-address</code> lets the assistant change the delivery address of an order. It passes the call's <code>signal</code> on to the database, and a guard checks that the order is the customer's:</p>
<pre data-lang='typescript title="assistant/assistant.tools"'><code>import { Injectable, UseGuards } from '@nestjs/common';
import { AgentFunction, type AgentFunctionContext } from '@nestjs/ai';
import * as z from 'zod';
import { OrdersService } from '../orders/orders.service.js';
import { OrderOwnerGuard } from './order-owner.guard.js';

@Injectable()
export class AssistantTools {
  constructor(private readonly orders: OrdersService) {}

  @AgentFunction({
    name: 'change-address',
    description:
      'Change the delivery address of an order that has not shipped yet',
    inputSchema: z.object({
      orderId: z.string().describe('The order id, such as ord_123'),
      address: z.string().min(10).describe('The full new address'),
    }),
  })
  @UseGuards(OrderOwnerGuard)
  async changeAddress(
    { orderId, address }: { orderId: string; address: string },
    ctx: AgentFunctionContext,
  ) {
    const order = await this.orders.changeAddress(orderId, address, {
      signal: ctx.signal,
    });
    return { id: order.id, address: order.address };
  }
}</code></pre>
<h2 id="who-the-agent-acts-for">Who the agent acts for</h2>
<p><code>caller</code> says who a call acts for, and the agent functions, their guards and the authentication packages read it from the context:</p>
<ul>
<li><strong><code>request</code></strong>: in a route, the HTTP request of Express, Fastify or the Node adapter, as <code>@Req()</code> injects it. The functions see it as <code>ctx.request</code>, with the <code>user</code> your authentication set on it, as a route's guards do.</li>
<li><strong><code>user</code></strong> and <strong><code>scopes</code></strong>: where there is no request, as in a queue job or a scheduled task, who the call acts for and what they may do. They are <code>ctx.user</code> and <code>ctx.scopes</code>.</li>
</ul>
<p>An agent function whose <code>@AgentFunction()</code> declares <code>scopes</code> runs only for a caller that holds them in <code>caller.scopes</code>: otherwise, the call is refused before any guard runs, and the model reads <code>Forbidden: this tool needs the scope(s) orders:refund</code>. A nightly job reviews the refund requests nobody answered, as the store's refund bot:</p>
<pre data-lang='typescript title="refunds/refund-review.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';

@Injectable()
export class RefundReviewService {
  constructor(private readonly ai: AiService) {}

  review(ticket: { body: string }) {
    return this.ai.generateText({
      label: 'refund-review',
      instructions:
        'Decide whether the refund request is justified, and refund the ' +
        'order if it is.',
      prompt: ticket.body,
      tools: ['find-order', 'refund'],
      caller: {
        user: { id: 'refund-bot', team: 'support' },
        scopes: ['orders:refund'],
      },
    });
  }
}</code></pre>
<p>Nothing a caller lacks is made up: a call without <code>caller</code> runs its agent functions with no request, no user and no scopes.</p>
<h2 id="guards-interceptors-pipes-and-filters">Guards, interceptors, pipes and filters</h2>
<p>Every agent function call runs through Nest's enhancers, bound on the class, on the method or globally, as for a route. Its execution context's type is <code>'ai'</code>, and <code>AiExecutionContext</code> reads the call. A customer may change their own orders only:</p>
<pre data-lang='typescript title="assistant/order-owner.guard"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { AiExecutionContext, type AiContextType } from '@nestjs/ai';
import { OrdersService } from '../orders/orders.service.js';

@Injectable()
export class OrderOwnerGuard implements CanActivate {
  constructor(private readonly orders: OrdersService) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    if (context.getType&lt;AiContextType&gt;() !== 'ai') {
      return false;
    }
    const call = AiExecutionContext.create(context);
    const { orderId } = call.getInput&lt;{ orderId: string }&gt;();
    const order = await this.orders.findById(orderId);
    return order?.customerId === call.getRequest()?.user?.id;
  }
}</code></pre>
<p><code>AiExecutionContext.create(context)</code> has <code>getType()</code>, <code>getInput()</code> (the arguments, also <code>switchToRpc().getData()</code>), <code>getContext()</code> (the <code>AgentFunctionContext</code>), <code>getName()</code> and <code>getRequest()</code>. An agent function call goes through these, in order:</p>
<ol>
<li>The arguments are validated against the function's schema.</li>
<li>The function's <code>scopes</code> are checked against the caller's.</li>
<li>The guards run, global ones first, then the interceptors and the pipes, as around a route handler.</li>
<li>The method runs, with the arguments and the context.</li>
</ol>
<p>Pipes see the arguments as the call's <code>body</code>, so a <code>ValidationPipe</code> validates a DTO class you type them with, after the function's schema has, and they see the context as a <code>custom</code> parameter, which <code>ValidationPipe</code> skips. Custom parameter decorators made with <code>createParamDecorator()</code> work after the arguments and the context: <code>changeAddress(input, ctx, @CurrentUser() user)</code>.</p>
<p>Interceptors see the method's return value before the model does. This one logs each call, with the id of the model's tool call:</p>
<pre data-lang='typescript title="common/tool-audit.interceptor"'><code>import {
  Injectable,
  Logger,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import { AiExecutionContext } from '@nestjs/ai';
import { tap, type Observable } from 'rxjs';

@Injectable()
export class ToolAuditInterceptor implements NestInterceptor {
  private readonly logger = new Logger('AgentFunctions');

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;unknown&gt; {
    const call = AiExecutionContext.create(context);
    const { toolCallId } = call.getContext();
    return next
      .handle()
      .pipe(tap(() =&gt; this.logger.log(\`\${call.getName()} (\${toolCallId})\`)));
  }
}</code></pre>
<p>What an agent function throws reaches the model as an error it can recover from, and tell the user about: a guard's refusal as <code>Forbidden resource</code>, the message of an <code>HttpException</code> (a <code>BadRequestException('The address has no postcode')</code>), and <code>Internal server error</code> for any other error, which Nest's exception handler logs and whose message never reaches the model. An exception filter can answer instead: what it returns is the function's result.</p>
<blockquote>
<p><strong>Warning</strong> Global guards, interceptors and filters (<code>APP_GUARD</code>, <code>app.useGlobalGuards()</code>) run on agent function calls too, as they do on MCP calls. An enhancer written for HTTP routes that reads <code>context.switchToHttp()</code> should check <code>context.getType() === 'http'</code> first.</p>
</blockquote>
<h2 id="serving-mcp-clients-too">Serving MCP clients too</h2>
<p>The order API already has an <a href="#/mcp/overview">MCP server</a>, whose clients, the support team's assistants, call <code>find-order</code> too. One method serves both consumers: it carries <code>@Tool()</code> from <a href="#/mcp/primitives#tools"><code>@nestjs/mcp</code></a>, for MCP clients, and <code>@AgentFunction()</code>, for the application's agents, each with options of its own. Neither decorator reads the other's: a method with <code>@Tool()</code> alone is no agent function, and one with <code>@AgentFunction()</code> alone is no MCP tool. A schema constant saves writing the schema twice:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>import { Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { AgentFunction } from '@nestjs/ai';
import { Tool } from '@nestjs/mcp';
import * as z from 'zod';
import { OrderVisibilityGuard } from './order-visibility.guard.js';
import { OrdersService } from './orders.service.js';

const FindOrderInput = z.object({
  orderId: z.string().describe('The order id, such as ord_123'),
});

@Injectable()
export class OrdersTools {
  constructor(private readonly orders: OrdersService) {}

  @Tool({
    name: 'find-order',
    description: 'Find an order by its id, with its status',
    inputSchema: FindOrderInput,
    annotations: { readOnlyHint: true },
  })
  @AgentFunction({
    name: 'find-order',
    description: 'Find an order by its id, with its status',
    inputSchema: FindOrderInput,
  })
  @UseGuards(OrderVisibilityGuard)
  async find({ orderId }: { orderId: string }) {
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new NotFoundException(\`There is no order \${orderId}\`);
    }
    return { id: order.id, status: order.status, total: order.total };
  }
}</code></pre>
<p>Each consumer finds its own decorator: <code>McpModule</code> serves the <code>@Tool()</code> methods of the modules its <code>include</code> lists, and <code>AiModule</code> finds the <code>@AgentFunction()</code> methods:</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: { default: anthropic('claude-opus-5-5') },
    }),
    McpModule.forRoot({
      name: 'cat-store',
      version: '1.0.0',
      include: [OrdersModule],
    }),
    OrdersModule,
    AssistantModule,
  ],
})
export class AppModule {}</code></pre>
<p>MCP clients get <code>find-order</code>, and the assistant may call <code>find-order</code> and <code>change-address</code>, which has no <code>@Tool()</code>.</p>
<p>The two kinds of call have context types of their own: <code>'mcp'</code> for an MCP client's call, which <code>McpExecutionContext</code> reads, and <code>'ai'</code> for an agent's, which <code>AiExecutionContext</code> reads. The guards, interceptors and filters of a method that serves both see both, and tell them apart with <code>context.getType()</code>. <code>find-order</code> shows a customer only their own orders through the assistant, and the support team's MCP clients every order:</p>
<pre data-lang='typescript title="orders/order-visibility.guard"'><code>import {
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { AiExecutionContext, type AiContextType } from '@nestjs/ai';
import type { McpContextType } from '@nestjs/mcp';
import { OrdersService } from './orders.service.js';

@Injectable()
export class OrderVisibilityGuard implements CanActivate {
  constructor(private readonly orders: OrdersService) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    switch (context.getType&lt;AiContextType | McpContextType&gt;()) {
      case 'mcp':
        return true;
      case 'ai': {
        const call = AiExecutionContext.create(context);
        const { orderId } = call.getInput&lt;{ orderId: string }&gt;();
        const order = await this.orders.findById(orderId);
        return !order || order.customerId === call.getRequest()?.user?.id;
      }
      default:
        return false;
    }
  }
}</code></pre>
<p>The method's second argument is an <code>McpContext</code> for an MCP client's call, and an <code>AgentFunctionContext</code> for an agent's. Custom parameter decorators, made with <code>createParamDecorator()</code>, run for both kinds of call as well, and the <code>ExecutionContext</code> they receive has the type of the call they run for.</p>
<h2 id="with-nestjsauthentication-and-nestjsauthorization">With <code>@nestjs/authentication</code> and <code>@nestjs/authorization</code></h2>
<p><a href="#/security/authentication"><code>@nestjs/authentication</code></a> and <a href="#/security/authorization"><code>@nestjs/authorization</code></a> read agent function calls as they read MCP clients' calls: from their arguments, with the request the call runs in. In a route, the global authentication guard authenticates each call from the request it runs in (once: the route's result is reused), <code>@CurrentUser()</code> and <code>AuthenticationContext</code> work in agent functions, and <code>@Can()</code> policies decide each call. An agent function that declares no <code>@Can()</code> is denied, as a route is, and the model reads <code>Forbidden</code>:</p>
<pre data-lang='typescript title="orders/orders.tools"'><code>@AgentFunction({
  name: 'cancel-order',
  description: 'Cancel an order that has not shipped yet',
  inputSchema: z.object({ orderId: z.string() }),
})
@Can(OrderPolicy, 'cancel')
cancel(
  { orderId }: { orderId: string },
  ctx: AgentFunctionContext,
  @CurrentUser() customer: Customer,
) {
  return this.orders.cancel(orderId, customer.id);
}</code></pre>
<p>In a job, there is no request. <code>@Can()</code> finds the caller's <code>user</code> on the context, and the authentication guard treats the call as anonymous, as it does over stdio, so mark the providers of the agent functions that jobs call <code>@Public()</code>:</p>
<pre data-lang='typescript title="refunds/refund.tools"'><code>@Injectable()
@Public()
export class RefundTools {
  constructor(private readonly orders: OrdersService) {}

  @AgentFunction({
    name: 'refund',
    description: 'Refund an order to the card it was paid with',
    inputSchema: z.object({ orderId: z.string() }),
    scopes: ['orders:refund'],
  })
  @Can(OrderPolicy, 'refund')
  refund({ orderId }: { orderId: string }) {
    return this.orders.refund(orderId);
  }
}</code></pre>
<p>A refusal is Nest's <code>UnauthorizedException</code> or <code>ForbiddenException</code>, as on a route, and the model reads it as the tool's error: <code>Unauthorized</code>, or <code>Forbidden</code>.</p>
<blockquote>
<p><strong>Hint</strong> This needs <code>@nestjs/authentication</code> 0.1.4 and <code>@nestjs/authorization</code> 0.1.2 or later, the first versions that know the <code>'ai'</code> context type.</p>
</blockquote>
<h2 id="tools-in-your-own-ai-sdk-calls">Tools in your own AI SDK calls</h2>
<p><code>AiTools</code> turns agent functions into the AI SDK's tools: <code>select()</code> takes the same list a call's <code>tools</code> does, and the <code>caller</code> their calls run as, for code that calls the AI SDK itself. The functions keep their schemas, scopes and enhancers:</p>
<pre data-lang='typescript title="support/summaries.service"'><code>@Injectable()
export class SummariesService {
  constructor(
    @InjectModel('fast') private readonly model: LanguageModel,
    private readonly tools: AiTools,
  ) {}

  summarize(thread: string, request: Request) {
    return generateText({
      model: this.model,
      prompt: thread,
      tools: this.tools.select(['find-order'], { caller: { request } }),
      stopWhen: stepCountIs(3),
    });
  }
}</code></pre>
<p><code>stopWhen</code> and <code>stepCountIs()</code> are the AI SDK's: it runs its own loop here, as it does any of its calls.</p>
`
})
