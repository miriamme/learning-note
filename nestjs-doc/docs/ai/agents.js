registerDocument("/ai/agents", {
  ko: `<p>에이전트는 루프에서 도구를 호출하는 모델입니다: 그것은 각 도구 반환을 읽는다, 그 때 더 많은 도구 또는 답변을 호출, 그것은 응답하거나 모델 통화의 한계에 도달 할 때까지.</p>
<p><a href="#/ai/tools">도구</a>와 모든 <code>AiService</code> 통화, 에이전트 기능, 루프 실행, 프로세스 내부: 다른 배포 아무것도 없습니다. 이 페이지는 다음과 같이 옵니다. 반복과 한계, 대화, 응답은 브라우저에 기록되어 있으며, 내구성이 재시작을 살아나고 사람의 승인을 기다립니다.</p>
<h2 id="the-agent-loop">에이전트 루프</h2>
<p>도구와 함께 호출은 모델 호출을 만들고, 요청한 모델을 실행하고, 도구에 대한 요구없이 모델 답변까지, 결과와 다음 모델 호출을한다. 각 모델 호출은 단계이며, 결과 목록은 다음과 같습니다.</p>
<pre data-lang='typescript title="assistant/assistant.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { AiService } from '@nestjs/ai';

@Injectable()
export class AssistantService {
  private readonly logger = new Logger(AssistantService.name);

  constructor(private readonly ai: AiService) {}

  async answer(question: string, request: unknown) {
    const result = await this.ai.generateText({
      label: 'assistant',
      prompt: question,
      tools: ['find-order', 'change-address'],
      caller: { request },
      maxSteps: 5,
    });
    for (const step of result.steps) {
      const tools = step.toolCalls.map((call) =&gt; call.toolName).join(', ');
      this.logger.log(
        \`Step \${step.index}: \${tools || 'answered'}, \` +
          \`\${step.usage.totalTokens} tokens, \${step.attempts} attempt(s)\`,
      );
    }
    return result.text;
  }
}</code></pre>
<p>각 단계는 <code>text</code>, <code>toolCalls</code>, <code>toolResults</code> (각 도구가 <code>output</code>로 반환되었거나 <code>error</code> <code>model</code>는 말했다), <code>finishReason</code>, <code>usage</code>, <code>cost</code>, <code>model</code>는 대답하고 <code>attempts</code>이 걸렸다.</p>
<p><code>maxSteps</code>는 1개의 호출의 모델 호출을, 10 기본적으로 (<code>defaults.maxSteps</code>는 각 통화에 대해 변경). 모델이 여전히 도구에 묻어있는 동안 실행되면 <code>generateText()</code>는 그것이 무엇인지 해결하고 <code>finishReason</code>는 <code>'tool-calls'</code>입니다. <code>generateObject()</code>는 <code>AiOutputError</code>로 거부합니다. 도구는 단계 내부에서 실행 : 그들의 시간은 모델 <code>timeout</code>에 대한 카운트하지 않으며, 도구가 시작되지 않은 단계는 다시 시도하지 않습니다, 그래서 도구는 두 번 실행하지 않습니다.</p>
<p><code>toolChoice</code>은 AI SDK의: <code>'auto'</code>, 기본으로 모델에 전달되며, 모델 선택, <code>'none'</code>는 도구가 제공되지만 아무도 호출 할 수 있습니다. <code>'required'</code>와 <code>{ type: 'tool', toolName }</code>는 모든 모델이 허용되지 않는 한 하나를 호출합니다.</p>
<p><code>abortSignal</code>은 전화 취소 : 비행의 모델 호출, 재발의 앞에 대기, 그리고 그들의 상황에 따라 실행 에이전트 기능, <code>signal</code>. <code>abortSignal: AbortSignal.timeout(120_000)</code>를 통과하지 않아야 할 작업은 <code>signal</code>의 이유와 통화를 거부합니다. 재try 또는 fallback없이.</p>
<h2 id="conversations">관련 기사</h2>
<p><code>messages</code>은 <code>prompt</code>의 자리에서 AI SDK의 <code>ModelMessage</code> 객체로 전체 대화를 취합니다. <code>responseMessages</code>는 <code>messages</code>이 추가되었습니다. 모델의 답변 및 도구 통화 및 도구의 결과. 대화에 대해 설명하고 고객의 다음 메시지로 보내주세요.</p>
<pre data-lang='typescript title="assistant/conversations.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import type { ModelMessage } from 'ai';

@Injectable()
export class ConversationsService {
  // Keep conversations in your database: this one is lost on a restart.
  private readonly conversations = new Map&lt;string, ModelMessage[]&gt;();

  constructor(private readonly ai: AiService) {}

  async reply(conversationId: string, message: string, request: unknown) {
    const messages: ModelMessage[] = [
      ...(this.conversations.get(conversationId) ?? []),
      { role: 'user', content: message },
    ];
    const { text, responseMessages } = await this.ai.generateText({
      instructions: 'You help customers of the cat store with their orders.',
      messages,
      tools: ['find-order', 'change-address'],
      caller: { request },
    });
    this.conversations.set(conversationId, [...messages, ...responseMessages]);
    return text;
  }
}</code></pre>
<p><code>instructions</code>은 대화의 일부가 아닙니다. 각 통화는 자신의 것을 보냅니다. 브라우저에서 채팅은 대화를 자체 유지하고 각 메시지로 보냅니다. 브라우저로 스트리밍을 참조하십시오. <a href="#/ai/agents#streaming-to-the-browser">↗ Streaming to the browser</a></p>
<h2 id="streaming-to-the-browser">브라우저에 스트리밍</h2>
<p>이 글은 이 글을 쓰는 것과 같이, 이 글은 이글의 답을 보여줍니다. <code>streamText()</code>은 한 번에 호출을 시작하고 스트림을 반환하며 <code>pipeUIMessageStreamToResponse()</code>는 <code>@Res()</code> 주입가 응답하는 AI SDK의 UI 메시지 스트림 프로토콜의 서버 일관성 이벤트로 전송합니다.</p>
<pre data-lang='typescript title="assistant/assistant.controller"'><code>import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import { convertToModelMessages, type UIMessage } from 'ai';
import type { Request, Response } from 'express';

@Controller('assistant')
export class AssistantController {
  constructor(private readonly ai: AiService) {}

  @Post('chat')
  async chat(
    @Body() { messages }: { messages: UIMessage[] },
    @Req() request: Request,
    @Res() response: Response,
  ) {
    const answer = this.ai.streamText({
      label: 'assistant',
      instructions:
        'You help customers of the cat store with their orders. ' +
        'Look an order up before you answer about it.',
      messages: await convertToModelMessages(messages),
      tools: ['find-order', 'change-address'],
      caller: { request },
    });
    await answer.pipeUIMessageStreamToResponse(response);
  }
}</code></pre>
<p>루트는 Fastify와 Node 어댑터에서 동일하게 작동합니다. <code>pipeUIMessageStreamToResponse()</code>은 플랫폼의 응답을 취하며, 스트림이 시작되기 전에 설정된 <code>FastifyReply</code>는 CORS 헤더와 같은 것을 지켜집니다. <code>convertToModelMessages()</code>, <code>ai</code>에서 <code>UIMessage</code> 객체를 변경하여, 호출이 걸리는 모델 메시지로 브라우저 게시물을 이동합니다.</p>
<p>브라우저에서 <code>@ai-sdk/react</code>, 또는 Vue, Svelte 및 Angular의 AI SDK 패키지에서 <code>useChat()</code>은 경로에 대화를 게시하고 도착한대로 답변을 빌드합니다.</p>
<pre data-lang="typescript"><code>import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

const { messages, sendMessage, status } = useChat({
  transport: new DefaultChatTransport({ api: '/assistant/chat' }),
});</code></pre>
<p>각 메시지의 <code>parts</code>은 텍스트 (<code>type: 'text'</code>)를 보유하며 도구는 <code>tool-find-order</code> <code>parts</code>로 <code>state</code>, <code>input</code> 및 <code>output</code>로 만들어졌습니다. 호출의 모든 모델 통화의 대답은 한 메시지로, 도구 통화 및 그 결과 포함.</p>
<ul>
<li><strong>Errors.</strong> 첫 번째 펑크 거부 전에 실패한 전화는 아무것도 보내지 않았으므로 경로의 예외 필터가 응답합니다. 그 때, 스트림은 재조합되고, 다른 모델로 돌아갑니다. <code>An error occurred.</code>라는 오류 펑크 스트림을 종료 한 후 실패하므로 서버 누출의 세부 사항이 없습니다. <code>errorText</code> 옵션은 더 많은 것을 말한다.</li>
<li><strong>Keep-alive.</strong> 15 초가 펑크없이 전달되면 도구가 작동하면서 주석 라인 (<code>: keep-alive</code>)가 꺼져 있으므로 프록시 및로드 밸런스러가 idle과 연결이 닫지 않습니다. <code>useChat()</code>는 그것을 건너 뛰고 있습니다. <code>keepAlive</code> 옵션은 간격을 설정하거나 <code>false</code>가 꺼집니다.</li>
<li>브라우저가 멀게됩니다. 브라우저가 연결이 닫을 때, 모델 호출은 낙관되고, 따라서 에이전트 기능의 <code>signal</code>입니다.</li>
<li>헤더. 응답은 <code>x-accel-buffering: no</code>를 가진 <code>text/event-stream</code>이며, nginx가 버퍼하지 않습니다. <code>status</code> 및 <code>headers</code>는 자신에게 추가합니다.</li>
</ul>
<pre data-lang="typescript"><code>await answer.pipeUIMessageStreamToResponse(response, {
  keepAlive: '10s',
  errorText: (error) =&gt;
    error instanceof AiModelError
      ? 'The assistant is unavailable. Try again in a minute.'
      : 'Something went wrong.',
});</code></pre>
<p>에이전트 기능 <code>ctx.reportProgress()</code>은 <code>data-tool-progress</code> 펑크로 브라우저에 도달합니다. <code>useChat()</code>는 <code>onData</code> callback에 메시지를 추가하지 않고 :</p>
<pre data-lang='typescript title="catalog/catalog.tools"'><code>@AgentFunction({
  name: 'check-stock',
  description: 'Check the stock of a product in every warehouse',
  inputSchema: z.object({
    sku: z.string().describe('The product SKU, such as SKU-1042'),
  }),
})
async checkStock({ sku }: { sku: string }, ctx: AgentFunctionContext) {
  const warehouses = await this.stock.warehouses();
  const counts: Record&lt;string, number&gt; = {};
  for (const [index, warehouse] of warehouses.entries()) {
    counts[warehouse.name] = await this.stock.count(warehouse.id, sku, {
      signal: ctx.signal,
    });
    await ctx.reportProgress(index + 1, warehouses.length, warehouse.name);
  }
  return counts;
}</code></pre>
<pre data-lang="typescript"><code>const { messages, sendMessage } = useChat({
  transport: new DefaultChatTransport({ api: '/assistant/chat' }),
  onData: (part) =&gt; {
    if (part.type === 'data-tool-progress') {
      // { toolCallId, toolName, progress, total, message }
      console.log(part.data);
    }
  },
});</code></pre>
<p>스트림은 다른 독자가 있습니다. <code>pipeTextStreamToResponse(response)</code>은 <code>text/plain</code>로 <code>text</code>을 혼자 보냅니다; <code>textStream</code>는 그것을 이룹니다; <code>toUIMessageStream()</code>는 <code>ReadableStream</code>, <code>toUIMessageStreamResponse()</code> 및 웹 표준 <code>Response</code>로 UI 메시지 스트림입니다. <code>text</code>, <code>usage</code>, <code>steps</code>, <code>finishReason</code> 및 <code>responseMessages</code>는 통화가 종료될 때 정착하는 것을 약속하며 <code>result</code>은 모두 그다지; 그들은 통화의 오류로 거부합니다. 호출은 한 번 실행, 어떤 읽기, 그리고 각 리더는 시작에서 전체 스트림을 가져옵니다. <code>abort()</code>가 취소합니다. 옵션에 실수가 존재하지 않는 에이전트 함수와 같은, 한 번에 <code>streamText()</code>에서 던져.</p>
<pre data-lang="typescript"><code>@Post('summary')
async summary(
  @Body() { thread }: { thread: string },
  @Res() response: Response,
) {
  const answer = this.ai.streamText({
    model: 'fast',
    instructions: 'Summarize the support thread in three sentences.',
    prompt: thread,
  });
  await answer.pipeTextStreamToResponse(response);
}</code></pre>
<h2 id="durable-agent-runs">튼튼한 에이전트가 실행됩니다.</h2>
<p>환불 요청은 사람이 걸립니다 : 에이전트는 주문이 나타나고 환불을 요청하고 지원 팀의 누군가가 승인 한 다음 아침, 아마도 배포 후. <code>@nestjs/ai/workflows</code>은 <a href="#/reliability/workflows">@nestjs/workflows</a>의 에이전트 루프를 실행하고 각 모델은 단계로 호출하고 각 도구는 다른 것과 같이 호출합니다. 재시작이 중단된 후, 그 저널이 다시 읽는 것을 읽는 것이 런다. 패키지 설치:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/workflows</code></pre>
<p>작업 흐름의 모듈에서 <code>AiWorkflowsModule</code> 가져 오기. 애플리케이션은 <code>WorkflowsModule</code>를 가져와 데이터베이스에 저장을 사용하여 내구성 워크플로우가 설명하고 <code>AiModule</code>, 평소처럼: <a href="#/reliability/workflows#keep-workflows-in-your-database">↗ 중단 후 재개 가능한 워크플로</a></p>
<pre data-lang='typescript title="refunds/refunds.module"'><code>import { Module } from '@nestjs/common';
import { AiWorkflowsModule } from '@nestjs/ai/workflows';
import { OrdersModule } from '../orders/orders.module.js';
import { PaymentsModule } from '../payments/payments.module.js';
import { ApprovalsController } from './approvals.controller.js';
import { RefundRequest } from './refund-request.workflow.js';
import { RefundTools } from './refund.tools.js';
import { RefundsService } from './refunds.service.js';

@Module({
  imports: [AiWorkflowsModule, OrdersModule, PaymentsModule],
  controllers: [ApprovalsController],
  providers: [RefundRequest, RefundTools, RefundsService],
})
export class RefundsModule {}</code></pre>
<p><code>AiAgents</code>과 함께 자신의 워크플로에서 에이전트를 실행:</p>
<pre data-lang='typescript title="refunds/refund-request.workflow"'><code>import { AiAgents } from '@nestjs/ai/workflows';
import { Workflow, type WorkflowContext } from '@nestjs/workflows';

export interface RefundRequestInput {
  email: string;
  customerId: string;
}

@Workflow('refund-request')
export class RefundRequest {
  constructor(private readonly agents: AiAgents) {}

  run(ctx: WorkflowContext, input: RefundRequestInput) {
    return this.agents.run(ctx, {
      label: 'refund-request',
      instructions:
        'You handle the refund requests of the cat store. Look the order ' +
        'up, and refund it when the customer is right.',
      prompt: input.email,
      tools: ['find-order', 'refund'],
      approve: ['refund'],
      caller: { user: { id: input.customerId } },
    });
  }
}</code></pre>
<p>이 티켓에서 id를 사용하여 작업 흐름을 시작하면 동일한 티켓이 다시 시작하면 다음과 같은 실행이 됩니다.</p>
<pre data-lang='typescript title="refunds/refunds.service"'><code>import { Injectable } from '@nestjs/common';
import { WorkflowClient } from '@nestjs/workflows';
import { RefundRequest } from './refund-request.workflow.js';

@Injectable()
export class RefundsService {
  constructor(private readonly workflows: WorkflowClient) {}

  async request(ticket: { id: string; body: string; customerId: string }) {
    await this.workflows.start(
      RefundRequest,
      { email: ticket.body, customerId: ticket.customerId },
      { id: \`refund-\${ticket.id}\` },
    );
  }
}</code></pre>
<p><code>approve</code>에 이름을 둔 에이전트 함수의 호출은 실행하기 전에 사람을 기다립니다, 그것은 걸리기 때문에; <code>approvalTimeout</code> 대기를 경계. <code>pendingApprovals(runId)</code>는 <code>key</code>, <code>toolName</code> 및 <code>input</code> 및 <code>approve(key)</code> 또는 <code>reject(key, { reason })</code> 응답 하나와 함께 전화 대기를 나열합니다. 지원 팀의 작동을 수행하는 경우 :</p>
<pre data-lang='typescript title="refunds/approvals.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AiAgents } from '@nestjs/ai/workflows';

@Controller('refunds')
export class ApprovalsController {
  constructor(private readonly agents: AiAgents) {}

  @Get(':runId/approvals')
  pending(@Param('runId') runId: string) {
    return this.agents.pendingApprovals(runId);
  }

  @Post('approvals/:key')
  answer(
    @Param('key') key: string,
    @Body() body: { approved: boolean; reason?: string },
  ) {
    return body.approved
      ? this.agents.approve(key)
      : this.agents.reject(key, { reason: body.reason });
  }
}</code></pre>
<p>거부된 통화는 실행되지 않습니다. 모델은 거부되었는데, 왜 고객에 대한 답변을 주었습니다. <code>approvalTimeout</code> 내의 전화 아무도 대답은 아무도 달리지 않습니다. 통화 카운트의 첫 번째 답변, <code>approve()</code> 및 <code>reject()</code>는 <code>by</code>를 가지고, 대답을 유지하고, 이는 응답을 유지. 실행 대기 중, 작업 흐름 인스턴스가 중단되고 프로세스를 보유합니다.</p>
<p>이력서에 대한 실행 요구는 그것으로 저장됩니다, 그래서 그것의 선택권은 자료입니다: 이름, 프로바이더 종류에 의하여 대리인 기능에 의하여 또는, 런 상점에 의하여 이름, 및 사용자로 칭호 및 대리인 기능 필요 범위를, 거기 있기 때문에 재시작 후에 읽는 아무 요구도 없습니다. 에이전트 함수는 <code>ctx.user</code>와 <code>ctx.scopes</code>로 얻게 됩니다. <code>@nestjs/authentication</code>로, 해당 프로바이더는 <a href="#/ai/tools#with-nestjsauthentication-and-nestjsauthorization">@Public()</a>이며, 요청 없이 호출할 수 있습니다. 런의 모델 호출은 모델의 및 모듈의 타임아웃, 재발급 및 세대 설정을 사용하며, MaxSteps 및 예산은 통화의 기본으로, 모듈의 기본값으로 돌아갑니다.</p>
<p>에이전트 함수 호출은 적어도 한 번 실행됩니다: 그것이 실행하는 동안 죽는 과정은 다시 다시 다시 다시 시작 후, 같은 <code>ctx.idempotencyKey</code>. 뭔가가 키에 전달하는 기능을 변경하므로 변경은 한 번 발생합니다.</p>
<pre data-lang='typescript title="refunds/refund.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AgentFunction, type AgentFunctionContext } from '@nestjs/ai';
import * as z from 'zod';
import { OrdersService } from '../orders/orders.service.js';
import { PaymentsService } from '../payments/payments.service.js';

@Injectable()
export class RefundTools {
  constructor(
    private readonly orders: OrdersService,
    private readonly payments: PaymentsService,
  ) {}

  @AgentFunction({
    name: 'refund',
    description: 'Refund an order to the card it was paid with',
    inputSchema: z.object({ orderId: z.string() }),
  })
  async refund({ orderId }: { orderId: string }, ctx: AgentFunctionContext) {
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new NotFoundException(\`There is no order \${orderId}\`);
    }
    await this.payments.refund(order.paymentId, order.total, {
      idempotencyKey: ctx.idempotencyKey,
    });
    return { refunded: order.id, amount: order.total };
  }
}</code></pre>
<p>에이전트 기능의 실패는 결과 모델은 어떤 호출에서, 그 단계의 실패하지. 모델 호출은 retries, timeouts 및 fallback 모델을 유지; 여전히 실패는 작업 흐름의 단계로 재생됩니다, 이는 시도 사이에 크게 기대 (기본적으로 시도). <code>stepsPerInstance</code> 모델 호출 후 (10), 실행은 아이 워크플로우에서 진행되므로, 인스턴스의 저널이 오래 성장하지 않습니다. 각 이력서는 전체에서 재생되며 캡핑됩니다. <code>maxSteps</code> (25) 캡은 실행의 모델 통화를 캡.</p>
<p>실행은 <code>generateText()</code>이 <code>text</code>, <code>steps</code>, <code>toolResults</code> 및 나머지와 함께 해결하는 것을 해결합니다. JSON: <code>WorkflowClient</code>의 <code>getStatus(runId)</code>가 너무 읽는 워크플로의 출력입니다.</p>
<p><code>run()</code>의 옵션:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>model</code>, <code>fallback</code></td>
<td><code>'default'</code>, 모델의</td>
<td>이름에 의하여 모형,</td>
</tr>
<tr>
<td><code>instructions</code>, <code>prompt</code>, <code>messages</code></td>
<td></td>
<td>자주 묻는 질문</td>
</tr>
<tr>
<td><code>tools</code></td>
<td></td>
<td>Agent 함수 이름과 프로바이더 종류, 이름으로 저장하는</td>
</tr>
<tr>
<td><code>approve</code></td>
<td><code>[]</code></td>
<td><code>tools</code> 중 에이전트 기능, 그 중 전화는 사람의 승인을 기다립니다</td>
</tr>
<tr>
<td><code>approvalTimeout</code></td>
<td>답변 될 때까지</td>
<td>얼마나 긴 통화가 승인에 대한 대기</td>
</tr>
<tr>
<td><code>caller</code></td>
<td></td>
<td><code>user</code>과 <code>scopes</code> 에이전트 함수가 실행하는 것</td>
</tr>
<tr>
<td><code>maxSteps</code></td>
<td><code>defaults.maxSteps</code>, 다른 <code>25</code></td>
<td>실행의 모델 호출</td>
</tr>
<tr>
<td><code>stepsPerInstance</code></td>
<td><code>10</code></td>
<td>실행하기 전에 하나의 워크플로 인스턴스의 모델 호출은 어린이에서</td>
</tr>
<tr>
<td><code>budget</code></td>
<td><code>defaults.budget</code></td>
<td><code>maxTokens</code> 및 <code>maxCost</code>, 실행 중</td>
</tr>
<tr>
<td><code>label</code>, <code>toolChoice</code>, <code>maxOutputTokens</code>, <code>temperature</code>, <code>providerOptions</code></td>
<td></td>
<td>자주 묻는 질문</td>
</tr>
</tbody></table>
`,
  en: `<p>An agent is a model that calls tools in a loop: it reads what each tool returns, then calls more tools or answers, until it has answered or reached its limit of model calls.</p>
<p>Every <code>AiService</code> call with <a href="#/ai/tools">tools</a>, your agent functions, runs that loop, inside your process: there is nothing else to deploy. This page covers what comes with it: the loop and its limits, conversations, answers streamed to the browser as they are written, and durable runs that survive restarts and wait for a person's approval.</p>
<h2 id="the-agent-loop">The agent loop</h2>
<p>A call with tools makes a model call, runs the tools the model asked for, and makes the next model call with their results, until the model answers without asking for a tool. Each model call is a <strong>step</strong>, and the result lists them:</p>
<pre data-lang='typescript title="assistant/assistant.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { AiService } from '@nestjs/ai';

@Injectable()
export class AssistantService {
  private readonly logger = new Logger(AssistantService.name);

  constructor(private readonly ai: AiService) {}

  async answer(question: string, request: unknown) {
    const result = await this.ai.generateText({
      label: 'assistant',
      prompt: question,
      tools: ['find-order', 'change-address'],
      caller: { request },
      maxSteps: 5,
    });
    for (const step of result.steps) {
      const tools = step.toolCalls.map((call) =&gt; call.toolName).join(', ');
      this.logger.log(
        \`Step \${step.index}: \${tools || 'answered'}, \` +
          \`\${step.usage.totalTokens} tokens, \${step.attempts} attempt(s)\`,
      );
    }
    return result.text;
  }
}</code></pre>
<p>Each step has its <code>text</code>, <code>toolCalls</code>, <code>toolResults</code> (what each tool returned as <code>output</code>, or the <code>error</code> the model was told), <code>finishReason</code>, <code>usage</code>, <code>cost</code>, the <code>model</code> that answered and the <code>attempts</code> it took.</p>
<p><code>maxSteps</code> caps the model calls of one call, 10 by default (<code>defaults.maxSteps</code> changes it for every call). When it runs out while the model still asks for tools, <code>generateText()</code> resolves with what it has, and its <code>finishReason</code> is <code>'tool-calls'</code>; <code>generateObject()</code> rejects with <code>AiOutputError</code>, since it has no object to give. Tools run inside their step: their time doesn't count against the model's <code>timeout</code>, and a step whose tools have started is never retried, so no tool runs twice.</p>
<p><code>toolChoice</code> is passed to the model as the AI SDK's: <code>'auto'</code>, the default, lets the model choose, and <code>'none'</code> offers the tools but lets it call none. <code>'required'</code> and <code>{ type: 'tool', toolName }</code> make it call one, which not every model accepts.</p>
<p>An <code>abortSignal</code> cancels a call: the model call in flight, the wait before a retry, and the agent functions running, through their context's <code>signal</code>. A job that must not take more than two minutes passes <code>abortSignal: AbortSignal.timeout(120_000)</code>, and the call rejects with the signal's reason, without a retry or a fallback.</p>
<h2 id="conversations">Conversations</h2>
<p><code>messages</code> takes a whole conversation, as the AI SDK's <code>ModelMessage</code> objects, in place of <code>prompt</code>. A call's <code>responseMessages</code> are the messages it added: the model's answers and tool calls, and the tools' results. Append them to the conversation, and send it with the customer's next message:</p>
<pre data-lang='typescript title="assistant/conversations.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import type { ModelMessage } from 'ai';

@Injectable()
export class ConversationsService {
  // Keep conversations in your database: this one is lost on a restart.
  private readonly conversations = new Map&lt;string, ModelMessage[]&gt;();

  constructor(private readonly ai: AiService) {}

  async reply(conversationId: string, message: string, request: unknown) {
    const messages: ModelMessage[] = [
      ...(this.conversations.get(conversationId) ?? []),
      { role: 'user', content: message },
    ];
    const { text, responseMessages } = await this.ai.generateText({
      instructions: 'You help customers of the cat store with their orders.',
      messages,
      tools: ['find-order', 'change-address'],
      caller: { request },
    });
    this.conversations.set(conversationId, [...messages, ...responseMessages]);
    return text;
  }
}</code></pre>
<p>The <code>instructions</code> aren't part of the conversation: each call sends its own. A chat in the browser keeps the conversation itself, and sends it with each message: see <a href="#/ai/agents#streaming-to-the-browser">Streaming to the browser</a>.</p>
<h2 id="streaming-to-the-browser">Streaming to the browser</h2>
<p>The assistant answers as it thinks, so the browser shows the answer as it's written. <code>streamText()</code> starts the call and returns its stream at once, and <code>pipeUIMessageStreamToResponse()</code> sends it, as server-sent events in the AI SDK's UI message stream protocol, on the response that <code>@Res()</code> injects:</p>
<pre data-lang='typescript title="assistant/assistant.controller"'><code>import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import { convertToModelMessages, type UIMessage } from 'ai';
import type { Request, Response } from 'express';

@Controller('assistant')
export class AssistantController {
  constructor(private readonly ai: AiService) {}

  @Post('chat')
  async chat(
    @Body() { messages }: { messages: UIMessage[] },
    @Req() request: Request,
    @Res() response: Response,
  ) {
    const answer = this.ai.streamText({
      label: 'assistant',
      instructions:
        'You help customers of the cat store with their orders. ' +
        'Look an order up before you answer about it.',
      messages: await convertToModelMessages(messages),
      tools: ['find-order', 'change-address'],
      caller: { request },
    });
    await answer.pipeUIMessageStreamToResponse(response);
  }
}</code></pre>
<p>The route works the same on Fastify and on the Node adapter: <code>pipeUIMessageStreamToResponse()</code> takes the platform's response, a <code>FastifyReply</code> on Fastify, whose headers set before the stream starts, such as CORS headers, are kept. <code>convertToModelMessages()</code>, from <code>ai</code>, turns the <code>UIMessage</code> objects the browser posts into the model messages the call takes.</p>
<p>In the browser, <code>useChat()</code> from <code>@ai-sdk/react</code>, or the AI SDK's packages for Vue, Svelte and Angular, posts the conversation to the route and builds the answer as it arrives:</p>
<pre data-lang="typescript"><code>import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

const { messages, sendMessage, status } = useChat({
  transport: new DefaultChatTransport({ api: '/assistant/chat' }),
});</code></pre>
<p>Each message's <code>parts</code> hold its text (<code>type: 'text'</code>) and the tool calls the model made, as <code>tool-find-order</code> parts with their <code>state</code>, <code>input</code> and <code>output</code>. The answer of every model call of the call streams as one message, its tool calls and their results included.</p>
<ul>
<li><strong>Errors.</strong> A call that fails before its first chunk rejects, with nothing sent, so the route's exception filters answer it. Until then, the stream is retried, and falls back to another model, as any call. A failure after it ends the stream with an error chunk that says <code>An error occurred.</code>, so that no detail of the server leaks: the <code>errorText</code> option says more.</li>
<li><strong>Keep-alive.</strong> When 15 seconds pass without a chunk, as while a tool works, a comment line (<code>: keep-alive</code>) goes out, so that proxies and load balancers don't close the connection as idle. <code>useChat()</code> skips it. The <code>keepAlive</code> option sets the interval, or <code>false</code> turns it off.</li>
<li><strong>A browser that goes away.</strong> When the browser closes the connection, the model call is aborted, and so is the <code>signal</code> of the agent functions running.</li>
<li><strong>Headers.</strong> The response is <code>text/event-stream</code> with <code>x-accel-buffering: no</code>, which tells nginx not to buffer it. <code>status</code> and <code>headers</code> add your own.</li>
</ul>
<pre data-lang="typescript"><code>await answer.pipeUIMessageStreamToResponse(response, {
  keepAlive: '10s',
  errorText: (error) =&gt;
    error instanceof AiModelError
      ? 'The assistant is unavailable. Try again in a minute.'
      : 'Something went wrong.',
});</code></pre>
<p>An agent function's <code>ctx.reportProgress()</code> reaches the browser as a transient <code>data-tool-progress</code> chunk, which <code>useChat()</code> hands to its <code>onData</code> callback without adding it to the message:</p>
<pre data-lang='typescript title="catalog/catalog.tools"'><code>@AgentFunction({
  name: 'check-stock',
  description: 'Check the stock of a product in every warehouse',
  inputSchema: z.object({
    sku: z.string().describe('The product SKU, such as SKU-1042'),
  }),
})
async checkStock({ sku }: { sku: string }, ctx: AgentFunctionContext) {
  const warehouses = await this.stock.warehouses();
  const counts: Record&lt;string, number&gt; = {};
  for (const [index, warehouse] of warehouses.entries()) {
    counts[warehouse.name] = await this.stock.count(warehouse.id, sku, {
      signal: ctx.signal,
    });
    await ctx.reportProgress(index + 1, warehouses.length, warehouse.name);
  }
  return counts;
}</code></pre>
<pre data-lang="typescript"><code>const { messages, sendMessage } = useChat({
  transport: new DefaultChatTransport({ api: '/assistant/chat' }),
  onData: (part) =&gt; {
    if (part.type === 'data-tool-progress') {
      // { toolCallId, toolName, progress, total, message }
      console.log(part.data);
    }
  },
});</code></pre>
<p>The stream has other readers. <code>pipeTextStreamToResponse(response)</code> sends the text alone, as <code>text/plain</code>; <code>textStream</code> iterates it; <code>toUIMessageStream()</code> is the UI message stream as a <code>ReadableStream</code>, and <code>toUIMessageStreamResponse()</code> as a web-standard <code>Response</code>. <code>text</code>, <code>usage</code>, <code>steps</code>, <code>finishReason</code> and <code>responseMessages</code> are promises that settle when the call ends, and <code>result</code> has all of them; they reject with the call's error. The call runs once, whatever reads it, and each reader gets the whole stream from its start. <code>abort()</code> cancels it. Mistakes in the options, such as an agent function that doesn't exist, throw from <code>streamText()</code> at once.</p>
<pre data-lang="typescript"><code>@Post('summary')
async summary(
  @Body() { thread }: { thread: string },
  @Res() response: Response,
) {
  const answer = this.ai.streamText({
    model: 'fast',
    instructions: 'Summarize the support thread in three sentences.',
    prompt: thread,
  });
  await answer.pipeTextStreamToResponse(response);
}</code></pre>
<h2 id="durable-agent-runs">Durable agent runs</h2>
<p>A refund request takes a person: the agent looks the order up and asks to refund it, and someone in the support team approves, maybe the next morning, maybe after a deploy. <code>@nestjs/ai/workflows</code> runs the agent loop on <a href="#/reliability/workflows"><code>@nestjs/workflows</code></a>, with each model call as a step and each tool call as another. A run that a restart interrupts resumes where it was, and what its journal holds is read back, not done again. Install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/workflows</code></pre>
<p>Import <code>AiWorkflowsModule</code> in the module of your workflows. The application imports <code>WorkflowsModule</code>, with a store in your database as <a href="#/reliability/workflows#keep-workflows-in-your-database">Durable workflows</a> describes, and <code>AiModule</code>, as usual:</p>
<pre data-lang='typescript title="refunds/refunds.module"'><code>import { Module } from '@nestjs/common';
import { AiWorkflowsModule } from '@nestjs/ai/workflows';
import { OrdersModule } from '../orders/orders.module.js';
import { PaymentsModule } from '../payments/payments.module.js';
import { ApprovalsController } from './approvals.controller.js';
import { RefundRequest } from './refund-request.workflow.js';
import { RefundTools } from './refund.tools.js';
import { RefundsService } from './refunds.service.js';

@Module({
  imports: [AiWorkflowsModule, OrdersModule, PaymentsModule],
  controllers: [ApprovalsController],
  providers: [RefundRequest, RefundTools, RefundsService],
})
export class RefundsModule {}</code></pre>
<p>Run the agent from a workflow of your own, with <code>AiAgents</code>:</p>
<pre data-lang='typescript title="refunds/refund-request.workflow"'><code>import { AiAgents } from '@nestjs/ai/workflows';
import { Workflow, type WorkflowContext } from '@nestjs/workflows';

export interface RefundRequestInput {
  email: string;
  customerId: string;
}

@Workflow('refund-request')
export class RefundRequest {
  constructor(private readonly agents: AiAgents) {}

  run(ctx: WorkflowContext, input: RefundRequestInput) {
    return this.agents.run(ctx, {
      label: 'refund-request',
      instructions:
        'You handle the refund requests of the cat store. Look the order ' +
        'up, and refund it when the customer is right.',
      prompt: input.email,
      tools: ['find-order', 'refund'],
      approve: ['refund'],
      caller: { user: { id: input.customerId } },
    });
  }
}</code></pre>
<p>Start it as any workflow, with an id from the ticket, which makes starting it again for the same ticket return the run that exists:</p>
<pre data-lang='typescript title="refunds/refunds.service"'><code>import { Injectable } from '@nestjs/common';
import { WorkflowClient } from '@nestjs/workflows';
import { RefundRequest } from './refund-request.workflow.js';

@Injectable()
export class RefundsService {
  constructor(private readonly workflows: WorkflowClient) {}

  async request(ticket: { id: string; body: string; customerId: string }) {
    await this.workflows.start(
      RefundRequest,
      { email: ticket.body, customerId: ticket.customerId },
      { id: \`refund-\${ticket.id}\` },
    );
  }
}</code></pre>
<p>A call of an agent function named in <code>approve</code> waits for a person before it runs, for as long as it takes; <code>approvalTimeout</code> bounds the wait. <code>pendingApprovals(runId)</code> lists the calls waiting, each with its <code>key</code>, <code>toolName</code> and <code>input</code>, and <code>approve(key)</code> or <code>reject(key, { reason })</code> answers one, from wherever the support team works:</p>
<pre data-lang='typescript title="refunds/approvals.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AiAgents } from '@nestjs/ai/workflows';

@Controller('refunds')
export class ApprovalsController {
  constructor(private readonly agents: AiAgents) {}

  @Get(':runId/approvals')
  pending(@Param('runId') runId: string) {
    return this.agents.pendingApprovals(runId);
  }

  @Post('approvals/:key')
  answer(
    @Param('key') key: string,
    @Body() body: { approved: boolean; reason?: string },
  ) {
    return body.approved
      ? this.agents.approve(key)
      : this.agents.reject(key, { reason: body.reason });
  }
}</code></pre>
<p>A rejected call doesn't run: the model is told it was rejected, and why, and answers the customer. A call nobody answered within <code>approvalTimeout</code> doesn't run either. The first answer for a call counts, and <code>approve()</code> and <code>reject()</code> take <code>by</code>, who answered, which is kept with the answer. While a run waits, its workflow instance is suspended, and holds no process.</p>
<p>What a run needs to resume is stored with it, so its options are data: models by name, agent functions by name or by provider class, which the run stores as names, and the <code>caller</code> as the <code>user</code> and <code>scopes</code> the agent functions need, since there is no request to read after a restart. The agent functions get them as <code>ctx.user</code> and <code>ctx.scopes</code>; with <code>@nestjs/authentication</code>, their providers are <a href="#/ai/tools#with-nestjsauthentication-and-nestjsauthorization"><code>@Public()</code></a>, as for any call without a request. A run's model calls use their model's and the module's <code>timeout</code>, <code>retry</code> and generation settings, and its <code>maxSteps</code> and <code>budget</code> fall back to the module's <code>defaults</code>, as a call's do.</p>
<p>An agent function call runs at least once: a process that dies while it runs makes it again after the restart, with the same <code>ctx.idempotencyKey</code>. A function that changes something passes the key on, so the change happens once:</p>
<pre data-lang='typescript title="refunds/refund.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AgentFunction, type AgentFunctionContext } from '@nestjs/ai';
import * as z from 'zod';
import { OrdersService } from '../orders/orders.service.js';
import { PaymentsService } from '../payments/payments.service.js';

@Injectable()
export class RefundTools {
  constructor(
    private readonly orders: OrdersService,
    private readonly payments: PaymentsService,
  ) {}

  @AgentFunction({
    name: 'refund',
    description: 'Refund an order to the card it was paid with',
    inputSchema: z.object({ orderId: z.string() }),
  })
  async refund({ orderId }: { orderId: string }, ctx: AgentFunctionContext) {
    const order = await this.orders.findById(orderId);
    if (!order) {
      throw new NotFoundException(\`There is no order \${orderId}\`);
    }
    await this.payments.refund(order.paymentId, order.total, {
      idempotencyKey: ctx.idempotencyKey,
    });
    return { refunded: order.id, amount: order.total };
  }
}</code></pre>
<p>An agent function's failure is a result the model reads, as in any call, not the failure of its step. A model call keeps its retries, timeouts and fallback models; one that still fails is retried as a step of the workflow, which waits durably between attempts (three attempts by default). After <code>stepsPerInstance</code> model calls (10), a run goes on in a child workflow, so that no instance's journal grows long: each resume replays it in full, and it is capped. <code>maxSteps</code> (25) caps the model calls of a run.</p>
<p>The run resolves with what <code>generateText()</code> resolves with, <code>text</code>, <code>steps</code>, <code>toolResults</code> and the rest, as JSON: it is the workflow's output, which <code>WorkflowClient</code>'s <code>getStatus(runId)</code> reads too.</p>
<p>The options of <code>run()</code>:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>model</code>, <code>fallback</code></td>
<td><code>'default'</code>, the model's</td>
<td>Models, by name</td>
</tr>
<tr>
<td><code>instructions</code>, <code>prompt</code>, <code>messages</code></td>
<td></td>
<td>As for a call</td>
</tr>
<tr>
<td><code>tools</code></td>
<td></td>
<td>Agent function names and provider classes, stored as names</td>
</tr>
<tr>
<td><code>approve</code></td>
<td><code>[]</code></td>
<td>The agent functions, among <code>tools</code>, whose calls wait for a person's approval</td>
</tr>
<tr>
<td><code>approvalTimeout</code></td>
<td>until answered</td>
<td>How long a call waits for its approval</td>
</tr>
<tr>
<td><code>caller</code></td>
<td></td>
<td>The <code>user</code> and <code>scopes</code> the agent functions run as</td>
</tr>
<tr>
<td><code>maxSteps</code></td>
<td><code>defaults.maxSteps</code>, else <code>25</code></td>
<td>The model calls of the run</td>
</tr>
<tr>
<td><code>stepsPerInstance</code></td>
<td><code>10</code></td>
<td>The model calls of one workflow instance, before the run goes on in a child</td>
</tr>
<tr>
<td><code>budget</code></td>
<td><code>defaults.budget</code></td>
<td><code>maxTokens</code> and <code>maxCost</code>, over the run</td>
</tr>
<tr>
<td><code>label</code>, <code>toolChoice</code>, <code>maxOutputTokens</code>, <code>temperature</code>, <code>providerOptions</code></td>
<td></td>
<td>As for a call</td>
</tr>
</tbody></table>
`
})
