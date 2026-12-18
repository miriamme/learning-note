registerDocument("/ai/testing", {
  ko: `<p>모델 프로바이더에게 전화하지 않는 코드 테스트 : <code>FakeModel</code>, <code>@nestjs/ai/testing</code>에서, 당신은 그것을주는 답변의 다음으로 각 통화를 답변하는 언어 모델이며, 모든 통화를 기록합니다.</p>
<p>가짜 모델은 실제 <code>LanguageModel</code>이므로 프로덕션에서 실행되는 모든 것이 있습니다. 모듈의 설정, retries, timeouts 및 fallback 모델, schemas, 에이전트 기능 및 향상된, 스트리밍. 네트워크는 왼쪽.</p>
<h2 id="the-fake-model">가짜 모델</h2>
<p><code>FakeModel</code>은 주문에 대한 답변을 갖습니다.</p>
<pre data-lang="typescript"><code>import { FakeModel, providerError } from '@nestjs/ai/testing';

const model = new FakeModel([
  // 1. Text
  'Your order has shipped.',
  // 2. A tool call, and the answer after it, a function of the call
  { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
  (call) =&gt; \`The order is \${JSON.stringify(call.toolResults[0].output)}\`,
  // 3. An object, for generateObject()
  { object: { category: 'shipping', orderId: 'ord_123', urgent: false } },
  // 4. A provider's error: overloaded
  providerError(529),
]);</code></pre>
<table>
<thead>
<tr>
<th>답변</th>
<th>모델이 무엇</th>
</tr>
</thead>
<tbody><tr>
<td>문자열</td>
<td>그 텍스트와 답변</td>
</tr>
<tr>
<td><code>{ text }</code></td>
<td>아래 옵션과 동일합니다.</td>
</tr>
<tr>
<td><code>{ toolCalls }</code></td>
<td><code>name</code>, <code>input</code> (기본 <code>{}</code>) 및 <code>id</code> (기본 <code>call-1</code>, <code>call-2</code>, ...)로 각각 도구로 호출</td>
</tr>
<tr>
<td><code>{ object }</code></td>
<td>JSON으로 객체를 가진 응답, <code>generateObject()</code>가 읽는</td>
</tr>
<tr>
<td><code>Error</code></td>
<td>프로바이더의 요청으로 실패</td>
</tr>
<tr>
<td>호출의 함수</td>
<td>반환하는 것과 함께 답변, 위의 모든, 또는 그것의 약속</td>
</tr>
</tbody></table>
<p>답변 객체도 걸립니다:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>무엇을 의미한다.</th>
</tr>
</thead>
<tbody><tr>
<td><code>usage</code></td>
<td>토큰은 답 보고서를 보여줍니다. <code>inputTokens</code> 및 <code>outputTokens</code> (10 각 기본), <code>cachedInputTokens</code>, <code>reasoningTokens</code></td>
</tr>
<tr>
<td><code>finishReason</code></td>
<td>도구 호출, 다른 <code>'stop'</code>과 기본 <code>'tool-calls'</code></td>
</tr>
<tr>
<td><code>delay</code></td>
<td>응답하기 전에 Milliseconds, 또는 스트림이 열립니다. 통화의 구금 및 그 타임 아웃은 짧은 절단</td>
</tr>
<tr>
<td><code>chunkDelay</code></td>
<td>램블러의 펑크 사이 밀리 초, 단어 크기의 펑크에 텍스트를 보내는</td>
</tr>
<tr>
<td><code>streamError</code></td>
<td>오류는 그 텍스트 후 실패, 그 틈의 연결</td>
</tr>
</tbody></table>
<p>목록 대신 함수를 부여, <code>new FakeModel((call) =&gt; ...)</code>은 모든 통화를 대답. <code>reply(...answers)</code>는 아직 사용되지 않은 한 후 답변을 추가, <code>fakeModel(...answers)</code>는 <code>new FakeModel(answers)</code>입니다. 전화는 실패에 대한 답변이 없습니다 : <code>FakeModel: no answer left for call 4. Give it more answers.</code></p>
<p>프로바이더Error(status, { 메시지, <code>retryAfter</code> })는 <code>@ai-sdk/*</code> 프로바이더가 HTTP 오류를 발생시킵니다. <code>APICallError</code>는 408, 409, 429 및 5xx를 위해 재try-after 헤더를 재tryAfter(초)가 설정되면 재try-after header를 사용합니다.</p>
<p><code>calls</code>는 모델이 수신된 것을 나열하고 <code>lastCall</code>는 마지막 것입니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>instructions</code></td>
<td>시스템의 신속한 설명.</td>
</tr>
<tr>
<td><code>lastUserMessage</code></td>
<td>마지막 사용자 메시지의 텍스트</td>
</tr>
<tr>
<td><code>toolResults</code></td>
<td>이전 단계의 도구가 반환된 모델은 <code>toolName</code>, <code>toolCallId</code> 및 <code>output</code>를 읽습니다. 오류 메시지가 실패한 도구입니다.</td>
</tr>
<tr>
<td><code>tools</code></td>
<td>도구의 이름은 모델이 제공되었습니다.</td>
</tr>
<tr>
<td><code>stream</code></td>
<td>호출이 흐른지 여부</td>
</tr>
<tr>
<td><code>options</code></td>
<td>모든 모델은 AI SDK의 프로바이더 수준의 통화 옵션으로 전송되었습니다. <code>prompt</code>, <code>tools</code>, <code>responseFormat</code>, <code>maxOutputTokens</code>, <code>headers</code> 및 나머지</td>
</tr>
</tbody></table>
<h2 id="testing-a-service">서비스를 테스트합니다.</h2>
<p>테스트 모듈에서 <code>AiModule</code>을 등록, 서비스 사용 이름의 가짜 모델과:</p>
<pre data-lang='typescript title="support/triage.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { FakeModel } from '@nestjs/ai/testing';
import { TriageService } from './triage.service.js';

describe('TriageService', () =&gt; {
  it('sorts an email', async () =&gt; {
    const fast = new FakeModel([
      { object: { category: 'shipping', orderId: 'ord_123', urgent: true } },
    ]);
    const moduleRef = await Test.createTestingModule({
      imports: [
        AiModule.forRoot({ models: { default: new FakeModel(), fast } }),
      ],
      providers: [TriageService],
    }).compile();

    const triage = await moduleRef
      .get(TriageService)
      .triage('Where is ord_123? It was due on Monday.');

    expect(triage).toEqual({
      category: 'shipping',
      orderId: 'ord_123',
      urgent: true,
    });
    expect(fast.lastCall?.instructions).toContain('support email');
    expect(fast.lastCall?.lastUserMessage).toBe(
      'Where is ord_123? It was due on Monday.',
    );
    expect(fast.lastCall?.options.responseFormat).toMatchObject({
      type: 'json',
    });
  });
});</code></pre>
<p>schema 테스트는 <code>AiOutputError</code>의 서비스 취급을 테스트하지 않는 대답 : 모델 <code>'Sure! Here it is.'</code> 또는 필드가 누락 된 객체를 제공합니다.</p>
<h2 id="retries-timeouts-and-fallback">Retries, timeouts 및 fallback</h2>
<p><code>providerError()</code> 및 <code>delay</code> 테스트 프로바이더가 실패 할 때 무슨 일이 발생, 또는 너무 오래 걸립니다. 모듈의 retries no backoff를 제공, 그리고 그것의 시도 짧은 타임 아웃, 그래서 테스트는 기다릴 수 없습니다:</p>
<pre data-lang='typescript title="support/replies.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AiModelError, AiModule } from '@nestjs/ai';
import { FakeModel, providerError } from '@nestjs/ai/testing';
import { ResilienceTimeoutError } from '@nestjs/resilience';
import { RepliesService } from './replies.service.js';

async function createReplies(fast: FakeModel, main: FakeModel) {
  const moduleRef = await Test.createTestingModule({
    imports: [
      AiModule.forRoot({
        models: { default: main, fast: { model: fast, fallback: 'default' } },
        defaults: {
          timeout: 50,
          retry: { attempts: 2, backoff: { delay: 0 } },
        },
      }),
    ],
    providers: [RepliesService],
  }).compile();
  return moduleRef.get(RepliesService);
}

describe('RepliesService', () =&gt; {
  it('falls back to the default model when the fast one fails', async () =&gt; {
    const fast = new FakeModel([providerError(529), providerError(529)]);
    const main = new FakeModel(['Thanks for writing in!']);
    const replies = await createReplies(fast, main);

    await expect(replies.draft('Hello')).resolves.toBe(
      'Thanks for writing in!',
    );
    expect(fast.calls).toHaveLength(2);
  });

  it('gives up when every model fails', async () =&gt; {
    const fast = new FakeModel(() =&gt; providerError(500));
    const main = new FakeModel(() =&gt; ({ text: 'Too late', delay: 1_000 }));
    const replies = await createReplies(fast, main);

    const error = await replies.draft('Hello').catch((error: unknown) =&gt; error);

    expect(error).toBeInstanceOf(AiModelError);
    expect((error as AiModelError).attempts).toHaveLength(4);
    expect((error as AiModelError).cause).toBeInstanceOf(
      ResilienceTimeoutError,
    );
  });
});</code></pre>
<p>빠른 모델은 두 번 실패하고 기본 하나는 50 밀리 초마다 더 이상 걸립니다. 각 시도는 두 번 : 4 모든 시도, 마지막 한 오류는 <code>cause</code>입니다.</p>
<h2 id="overriding-models-in-end-to-end-tests">끝에서 테스트에 오버레이딩 모델</h2>
<p><code>overrideModels()</code>은 애플리케이션의 소유의 장소에 가짜 모델을 넣어, 이름에 의해, 자신의 정의의 나머지를 유지: 그들의 가격, 가을 모델, 타임 아웃 및 retries. 모듈은 모듈을 컴파일할 때 실패를 구성하지 않습니다. 모델 <code>@InjectModel()</code> 주입는 너무 대체됩니다 :</p>
<pre data-lang='typescript title="test/assistant.e2e-spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { FakeModel, overrideModels } from '@nestjs/ai/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

describe('the assistant', () =&gt; {
  let app: INestApplication;
  const model = new FakeModel();

  beforeAll(async () =&gt; {
    const moduleRef = await overrideModels(
      Test.createTestingModule({ imports: [AppModule] }),
      { default: model },
    ).compile();
    app = await moduleRef.createNestApplication().init();
  });

  afterAll(() =&gt; app.close());

  it('looks the order up before it answers', async () =&gt; {
    model.reply(
      { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
      (call) =&gt; {
        const order = call.toolResults[0].output as { status: string };
        return \`Your order has \${order.status}.\`;
      },
    );

    const response = await request(app.getHttpServer())
      .post('/assistant/questions')
      .send({ question: 'Where is ord_123?' })
      .expect(201);

    expect(response.body).toEqual({ answer: 'Your order has shipped.' });
    expect(model.calls.map((call) =&gt; call.tools)).toEqual([
      ['find-order'],
      ['find-order'],
    ]);
  });
});</code></pre>
<p>에이전트 함수는 실제, 그들의 스키마와 함께 실행, 가드 및 필터: 기능의 실패는 도구의 결과로 모델을 도달, 이는 테스트 다음 호출의 <code>toolResults</code>에 읽는:</p>
<pre data-lang="typescript"><code>it('tells the model when there is no such order', async () =&gt; {
  model.reply(
    { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_999' } }] },
    'I could not find that order.',
  );

  await request(app.getHttpServer())
    .post('/assistant/questions')
    .send({ question: 'Where is ord_999?' })
    .expect(201);

  expect(model.lastCall?.toolResults).toEqual([
    expect.objectContaining({
      toolName: 'find-order',
      output: 'There is no order ord_999',
    }),
  ]);
});</code></pre>
<h2 id="testing-agent-functions">테스트 에이전트 함수</h2>
<p><code>callTool()</code>은 모델의 도구 호출이 아니라 모델 번호로 에이전트 기능을 실행합니다. 스키마에 의해 검증 된 인수는, 그 범위는 검사, 그 감시, 인터셉터, 파이프 및 필터, 그리고 방법. 모델이 읽을 것임을 확인하고 <code>AiToolError</code>로 거부하면 모델이 실패에 대해 읽을 것입니다.</p>
<pre data-lang='typescript title="assistant/assistant.tools.spec"'><code>import { Test, type TestingModule } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { callTool, FakeModel } from '@nestjs/ai/testing';
import { OrdersModule } from '../orders/orders.module.js';
import { AssistantModule } from './assistant.module.js';

describe('change-address', () =&gt; {
  let moduleRef: TestingModule;
  const alice = { request: { user: { id: 'cus_alice' } } };
  const bob = { request: { user: { id: 'cus_bob' } } };

  beforeAll(async () =&gt; {
    moduleRef = await Test.createTestingModule({
      imports: [
        AiModule.forRoot({
          isGlobal: true,
          models: { default: new FakeModel() },
        }),
        OrdersModule,
        AssistantModule,
      ],
    }).compile();
  });

  afterAll(() =&gt; moduleRef.close());

  it("changes the address of the customer's own order", async () =&gt; {
    const address = { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' };
    await expect(
      callTool(moduleRef, 'change-address', address, { caller: alice }),
    ).resolves.toEqual({ id: 'ord_123', address: '12 Whisker Lane, Leeds' });
  });

  it("refuses another customer's order", async () =&gt; {
    const address = { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' };
    await expect(
      callTool(moduleRef, 'change-address', address, { caller: bob }),
    ).rejects.toThrow('Forbidden resource');
  });

  it('validates the address', async () =&gt; {
    const address = { orderId: 'ord_123', address: 'Leeds' };
    await expect(
      callTool(moduleRef, 'change-address', address, { caller: alice }),
    ).rejects.toThrow('Too small');
  });
});</code></pre>
<p><code>caller</code>은 <code>caller</code>은 <code>request</code>, 경로 또는 <code>user</code> 및 <code>scopes</code>로 호출됩니다. <code>callTool()</code>는 아직이 아닌 경우 테스트 모듈을 초기화합니다. MCP 클라이언트를 제공하는 방법은 <code>@nestjs/mcp/testing</code>의 in-memory 클라이언트와 MCP 도구로 테스트되며, 그 호출은 context type <code>'mcp'</code>을 가지고 있습니다. <a href="#/mcp/testing">↗ in-memory client</a></p>
<p>Unit Test는, context와 함께 메서드를 호출합니다. 직접 통화는 방법의 주위에 모든 것을 건너 뛰고 있습니다. schema, 범위 및 강화제. 튼튼한 실행의 환불은 지불 프로바이더에 그것의 전화 <code>idempotencyKey</code>를 통과합니다: <a href="#/ai/agents#durable-agent-runs">↗ durable run</a></p>
<pre data-lang='typescript title="refunds/refund.tools.spec"'><code>import type { AgentFunctionContext } from '@nestjs/ai';
import { OrdersService } from '../orders/orders.service.js';
import { PaymentsService } from '../payments/payments.service.js';
import { RefundTools } from './refund.tools.js';

describe('RefundTools', () =&gt; {
  const orders = {
    findById: vi.fn().mockResolvedValue({
      id: 'ord_123',
      paymentId: 'pay_123',
      total: 4200,
    }),
  };
  const payments = { refund: vi.fn() };
  const tools = new RefundTools(
    orders as unknown as OrdersService,
    payments as unknown as PaymentsService,
  );
  const ctx = {
    idempotencyKey: 'refund-1:tool-1-call-2',
    signal: new AbortController().signal,
  } as AgentFunctionContext;

  it("refunds the order with the call's idempotency key", async () =&gt; {
    await expect(tools.refund({ orderId: 'ord_123' }, ctx)).resolves.toEqual({
      refunded: 'ord_123',
      amount: 4200,
    });
    expect(payments.refund).toHaveBeenCalledWith('pay_123', 4200, {
      idempotencyKey: 'refund-1:tool-1-call-2',
    });
  });

  it("doesn't refund an order that doesn't exist", async () =&gt; {
    orders.findById.mockResolvedValueOnce(undefined);
    await expect(tools.refund({ orderId: 'ord_999' }, ctx)).rejects.toThrow(
      'There is no order ord_999',
    );
  });
});</code></pre>
<h2 id="testing-streams">테스트 스트림</h2>
<p>가짜 모델은 단어 크기의 펑크에 텍스트를 스트리밍하므로 스트림은 프로바이더로부터 읽습니다. 최종 테스트에서, 채팅 경로의 응답은 서버 상태 이벤트 몸, 그 이벤트는 UI 메시지 스트림의 펑크입니다:</p>
<pre data-lang="typescript"><code>it('streams the answer, with the tool call', async () =&gt; {
  model.reply(
    { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
    'Your order has shipped.',
  );

  const response = await request(app.getHttpServer())
    .post('/assistant/chat')
    .send({
      messages: [
        {
          id: 'msg_1',
          role: 'user',
          parts: [{ type: 'text', text: 'Where is ord_123?' }],
        },
      ],
    })
    .expect(200)
    .expect('content-type', 'text/event-stream');

  const chunks = response.text
    .split('\\n\\n')
    .filter((event) =&gt; event.startsWith('data: {'))
    .map((event) =&gt; JSON.parse(event.slice('data: '.length)));
  expect(chunks).toContainEqual(
    expect.objectContaining({
      type: 'tool-output-available',
      output: { id: 'ord_123', status: 'shipped', total: 4200 },
    }),
  );
  const text = chunks
    .filter((chunk) =&gt; chunk.type === 'text-delta')
    .map((chunk) =&gt; chunk.delta)
    .join('');
  expect(text).toBe('Your order has shipped.');
});</code></pre>
<p><code>streamError</code>는 첫 번째 펑크 후 휴식 스트림을 테스트, <code>{ text: 'Your order', streamError: providerError(500) }</code> : 몸은 <code>An error occurred.</code> 말한다 <code>error</code> 펑크와 끝. 외부 HTTP, <code>textStream</code>, <code>text</code> 약속 <code>streamText()</code> 자체의 스트림을 읽으십시오.</p>
<h2 id="testing-durable-runs">테스트 내구성이 실행됩니다.</h2>
<p><code>ManualWorkflowClock</code>과 작업자가 꺼진 테스트에서 실행되는 워크플로우 엔진으로 내구성이 뛰어납니다. <code>WorkflowWorker.drain()</code>는 실행할 수 없을 때까지, 테스트가 결정됩니다.</p>
<pre data-lang='typescript title="refunds/refund-request.workflow.spec"'><code>import { Test, type TestingModule } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { FakeModel } from '@nestjs/ai/testing';
import { AiAgents } from '@nestjs/ai/workflows';
import {
  ManualWorkflowClock,
  WorkflowClient,
  WorkflowsModule,
  WorkflowWorker,
} from '@nestjs/workflows';
import { PaymentsService } from '../payments/payments.service.js';
import { RefundRequest } from './refund-request.workflow.js';
import { RefundsModule } from './refunds.module.js';

describe('RefundRequest', () =&gt; {
  let moduleRef: TestingModule;
  const payments = { refund: vi.fn() };
  const model = new FakeModel([
    { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
    { toolCalls: [{ name: 'refund', input: { orderId: 'ord_123' } }] },
    'Your order ord_123 is refunded.',
  ]);

  beforeAll(async () =&gt; {
    moduleRef = await Test.createTestingModule({
      imports: [
        WorkflowsModule.forRoot({
          clock: new ManualWorkflowClock(),
          worker: false,
        }),
        AiModule.forRoot({ isGlobal: true, models: { default: model } }),
        RefundsModule,
      ],
    })
      .overrideProvider(PaymentsService)
      .useValue(payments)
      .compile();
    await moduleRef.init();
  });

  afterAll(() =&gt; moduleRef.close());

  it('refunds the order once the support team approves', async () =&gt; {
    const workflows = moduleRef.get(WorkflowClient);
    const worker = moduleRef.get(WorkflowWorker);
    const agents = moduleRef.get(AiAgents);

    await workflows.start(
      RefundRequest,
      { email: 'Please refund ord_123', customerId: 'cus_alice' },
      { id: 'refund-1' },
    );
    await worker.drain();

    const [pending] = await agents.pendingApprovals('refund-1');
    expect(pending).toMatchObject({
      toolName: 'refund',
      input: { orderId: 'ord_123' },
    });
    expect(payments.refund).not.toHaveBeenCalled();

    await agents.approve(pending.key);
    await worker.drain();

    expect(payments.refund).toHaveBeenCalledTimes(1);
    expect(await workflows.getStatus('refund-1')).toMatchObject({
      status: 'completed',
      output: { text: 'Your order ord_123 is refunded.' },
    });
  });
});</code></pre>
<p>모델 호출 및 도구는 승인 전에 실행을 호출하면 저널에서 다시 읽습니다. 그것은 다시 시작하면 가짜 모델은 세 번 호출됩니다. 재시작을 테스트하려면, 같은 저장소에 두 번째 애플리케이션을 부팅, <a href="#/reliability/workflows#test-crash-recovery">테스트 충돌 복구</a>는 어떤 워크플로우에 대한 보여줍니다.</p>
<h2 id="testing-embeddings">테스트 embeddings</h2>
<p><code>FakeEmbeddingModel</code>은 임의 통화를위한 가짜 모델입니다 : 실제 <code>EmbeddingModel</code>, 이는 당신이 그것을주는 답변의 다음으로 각 프로바이더 요청을 답변하고 요청을 기록합니다. 벡터가 없습니다. 응답은 요청에 따라 각각 하나의 값이 있습니다. <a href="#/ai/embeddings">↗ embedding calls</a></p>
<pre data-lang='typescript title="catalog/search.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { FakeEmbeddingModel, providerError } from '@nestjs/ai/testing';
import { ProductsRepository } from './products.repository.js';
import { SearchService } from './search.service.js';

describe('SearchService', () =&gt; {
  const products = { saveEmbeddings: vi.fn(), findNearest: vi.fn() };

  async function createSearch(model: FakeEmbeddingModel) {
    const moduleRef = await Test.createTestingModule({
      imports: [
        AiModule.forRoot({
          embeddingModels: { default: model },
          embeddingDefaults: {
            retry: { attempts: 2, backoff: { delay: 0 } },
          },
        }),
      ],
      providers: [
        SearchService,
        { provide: ProductsRepository, useValue: products },
      ],
    }).compile();
    return moduleRef.get(SearchService);
  }

  it('finds the products nearest to the search', async () =&gt; {
    const model = new FakeEmbeddingModel([{ embeddings: [[0.1, 0.2]] }]);
    const search = await createSearch(model);

    await search.search("my cat won't eat");

    expect(model.lastCall?.values).toEqual(["my cat won't eat"]);
    expect(products.findNearest).toHaveBeenCalledWith([0.1, 0.2], 10);
  });

  it('sends a failed request again, and only that one', async () =&gt; {
    const model = new FakeEmbeddingModel(
      [{ embeddings: [[1]] }, providerError(429), { embeddings: [[2]] }],
      { maxEmbeddingsPerCall: 1, supportsParallelCalls: false },
    );
    const search = await createSearch(model);
    const catalog = [
      { id: 'prd_1', description: 'Salmon pate' },
      { id: 'prd_2', description: 'Catnip mouse' },
    ];

    await search.index(catalog);

    expect(model.calls.map((call) =&gt; call.values)).toEqual([
      ['Salmon pate'],
      ['Catnip mouse'],
      ['Catnip mouse'],
    ]);
    expect(products.saveEmbeddings).toHaveBeenCalledWith(catalog, [[1], [2]]);
  });
});</code></pre>
<p>두 번째 인수는 AI SDK가 값을 분할하는 방법을 말한다, <code>provider</code>의 모델은 다음과 같이: 여기에 각 값은 자신의 요청이며, 그들은 한 번에 전송, 그래서 테스트는 그들의 순서를 알고. <code>provider</code>과 <code>modelId</code>도 걸립니다. 이 없으면 모델은 제한이 없으며 <code>embedMany()</code>는 하나의 요청을 만듭니다.</p>
<table>
<thead>
<tr>
<th>답변</th>
<th>모델이 무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>{ embeddings }</code></td>
<td>벡터와 답변, 요청에 대한 각 값에 대한</td>
</tr>
<tr>
<td><code>Error</code></td>
<td>프로바이더의 요청으로 실패</td>
</tr>
<tr>
<td>호출의 함수</td>
<td>반환하는 것과 함께 답변, 위의 모든, 또는 그것의 약속</td>
</tr>
</tbody></table>
<p>답변 객체도 걸립니다:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>무엇을 의미한다.</th>
</tr>
</thead>
<tbody><tr>
<td><code>usage</code></td>
<td>토큰은 답 보고서를 보여줍니다. <code>{ tokens }</code>, 10 값 당 기본값</td>
</tr>
<tr>
<td><code>delay</code></td>
<td>그 답변 전에 Milliseconds. 전화의 구색, 그리고 그 타임 아웃, 잘라</td>
</tr>
<tr>
<td><code>warnings</code>, <code>providerMetadata</code>, <code>response</code></td>
<td>프로바이더가 벡터에 추가하는 것</td>
</tr>
</tbody></table>
<p>목록 대신 함수를 부여, <code>new FakeEmbeddingModel((call) =&gt; ...)</code>는 값이 나눠지는 방법을 걱정하지 않는 테스트에 맞는 모든 요청을 답변합니다. <code>reply(...answers)</code>는 아직 사용하지 않는 한 한 후 답변을 추가하고 <code>fakeEmbeddingModel(...answers)</code>는 <code>new FakeEmbeddingModel(answers)</code>입니다. 실패를 위해 왼쪽에 대답이 없습니다. <code>FakeEmbeddingModel: no answer left for call 3. Give it more answers.</code></p>
<p><code>calls</code>은 <code>values</code> 및 <code>options</code>, AI SDK 프로바이더 레벨 호출 <code>options</code>와 <code>abortSignal</code>, <code>headers</code> 및 <code>providerOptions</code>, <code>lastCall</code>과 같은 모델이 수신되는 것을 나열하며 마지막으로 하나입니다.</p>
<p><code>overrideEmbeddingModels()</code>은 <code>overrideModels()</code>가 언어 모델에 대한 모델들을 삽입하는 모델입니다. 이는 애플리케이션의 자체에 가짜 모델을 넣어, 이름에 의해, 그리고 그들의 정의의 나머지를 유지, 그들의 설정 및 가격. 모듈은 모듈을 컴파일할 때 실패를 구성하지 않습니다. 모델 <code>@InjectEmbeddingModel()</code> 주입는 너무 대체됩니다 :</p>
<pre data-lang='typescript title="test/search.e2e-spec"'><code>import { Test } from '@nestjs/testing';
import {
  FakeEmbeddingModel,
  overrideEmbeddingModels,
} from '@nestjs/ai/testing';
import { AppModule } from '../src/app.module.js';

const model = new FakeEmbeddingModel(({ values }) =&gt; ({
  embeddings: values.map(() =&gt; [0.1, 0.2]),
}));

const moduleRef = await overrideEmbeddingModels(
  Test.createTestingModule({ imports: [AppModule] }),
  { default: model },
).compile();</code></pre>
<p>동일한 테스트에서 언어 모델을 대체하려면 <code>overrideEmbeddingModels()</code>이 <code>overrideModels()</code>로 반환하는 것을 통과하십시오.</p>
`,
  en: `<p>Tests of code that calls models don't call a model provider: <code>FakeModel</code>, from <code>@nestjs/ai/testing</code>, is a language model that answers each call with the next of the answers you give it, and records every call it receives.</p>
<p>The fake model is a real <code>LanguageModel</code>, so everything around it runs as in production: the module's settings, retries, timeouts and fallback models, schemas, agent functions and their enhancers, and streaming. Only the network is left out.</p>
<h2 id="the-fake-model">The fake model</h2>
<p>A <code>FakeModel</code> takes its answers in order:</p>
<pre data-lang="typescript"><code>import { FakeModel, providerError } from '@nestjs/ai/testing';

const model = new FakeModel([
  // 1. Text
  'Your order has shipped.',
  // 2. A tool call, and the answer after it, a function of the call
  { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
  (call) =&gt; \`The order is \${JSON.stringify(call.toolResults[0].output)}\`,
  // 3. An object, for generateObject()
  { object: { category: 'shipping', orderId: 'ord_123', urgent: false } },
  // 4. A provider's error: overloaded
  providerError(529),
]);</code></pre>
<table>
<thead>
<tr>
<th>Answer</th>
<th>What the model does</th>
</tr>
</thead>
<tbody><tr>
<td>A string</td>
<td>Answers with that text</td>
</tr>
<tr>
<td><code>{ text }</code></td>
<td>The same, with the options below</td>
</tr>
<tr>
<td><code>{ toolCalls }</code></td>
<td>Calls tools, each with its <code>name</code>, <code>input</code> (default <code>{}</code>) and <code>id</code> (default <code>call-1</code>, <code>call-2</code>, ...)</td>
</tr>
<tr>
<td><code>{ object }</code></td>
<td>Answers with the object as JSON, which <code>generateObject()</code> reads</td>
</tr>
<tr>
<td>An <code>Error</code></td>
<td>Fails with it, as a provider's request does</td>
</tr>
<tr>
<td>A function of the call</td>
<td>Answers with what it returns, any of the above, or a promise of it</td>
</tr>
</tbody></table>
<p>An answer object also takes:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>usage</code></td>
<td>The tokens the answer reports: <code>inputTokens</code> and <code>outputTokens</code> (10 each by default), <code>cachedInputTokens</code>, <code>reasoningTokens</code></td>
</tr>
<tr>
<td><code>finishReason</code></td>
<td>Default <code>'tool-calls'</code> with tool calls, else <code>'stop'</code></td>
</tr>
<tr>
<td><code>delay</code></td>
<td>Milliseconds before it answers, or before a stream opens. The call's abort, and its timeout, cut it short</td>
</tr>
<tr>
<td><code>chunkDelay</code></td>
<td>Milliseconds between the chunks of a stream, which sends its text in word-sized chunks</td>
</tr>
<tr>
<td><code>streamError</code></td>
<td>An error the stream fails with after its text, as a connection that breaks</td>
</tr>
</tbody></table>
<p>Given a function instead of a list, <code>new FakeModel((call) =&gt; ...)</code> answers every call with it. <code>reply(...answers)</code> adds answers after the ones not used yet, and <code>fakeModel(...answers)</code> is <code>new FakeModel(answers)</code>. A call it has no answer left for fails: <code>FakeModel: no answer left for call 4. Give it more answers.</code></p>
<p><code>providerError(status, { message, retryAfter })</code> is the error an <code>@ai-sdk/*</code> provider throws for an HTTP error: an <code>APICallError</code>, retryable for 408, 409, 429 and 5xx, with a <code>retry-after</code> header when <code>retryAfter</code> (in seconds) is set.</p>
<p><code>calls</code> lists what the model received, and <code>lastCall</code> is the last one:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>instructions</code></td>
<td>The system prompt</td>
</tr>
<tr>
<td><code>lastUserMessage</code></td>
<td>The text of the last user message</td>
</tr>
<tr>
<td><code>toolResults</code></td>
<td>What the tools of the previous step returned, as the model reads them: <code>toolName</code>, <code>toolCallId</code> and <code>output</code>, which is the error's message for a tool that failed</td>
</tr>
<tr>
<td><code>tools</code></td>
<td>The names of the tools the model was offered</td>
</tr>
<tr>
<td><code>stream</code></td>
<td>Whether the call was streamed</td>
</tr>
<tr>
<td><code>options</code></td>
<td>Everything the model was sent, as the AI SDK's provider-level call options: <code>prompt</code>, <code>tools</code>, <code>responseFormat</code>, <code>maxOutputTokens</code>, <code>headers</code> and the rest</td>
</tr>
</tbody></table>
<h2 id="testing-a-service">Testing a service</h2>
<p>Register <code>AiModule</code> in a testing module, with fake models under the names the service uses:</p>
<pre data-lang='typescript title="support/triage.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { FakeModel } from '@nestjs/ai/testing';
import { TriageService } from './triage.service.js';

describe('TriageService', () =&gt; {
  it('sorts an email', async () =&gt; {
    const fast = new FakeModel([
      { object: { category: 'shipping', orderId: 'ord_123', urgent: true } },
    ]);
    const moduleRef = await Test.createTestingModule({
      imports: [
        AiModule.forRoot({ models: { default: new FakeModel(), fast } }),
      ],
      providers: [TriageService],
    }).compile();

    const triage = await moduleRef
      .get(TriageService)
      .triage('Where is ord_123? It was due on Monday.');

    expect(triage).toEqual({
      category: 'shipping',
      orderId: 'ord_123',
      urgent: true,
    });
    expect(fast.lastCall?.instructions).toContain('support email');
    expect(fast.lastCall?.lastUserMessage).toBe(
      'Where is ord_123? It was due on Monday.',
    );
    expect(fast.lastCall?.options.responseFormat).toMatchObject({
      type: 'json',
    });
  });
});</code></pre>
<p>An answer that doesn't match the schema tests the service's handling of <code>AiOutputError</code>: give the model <code>'Sure! Here it is.'</code>, or an object with a field missing.</p>
<h2 id="retries-timeouts-and-fallback">Retries, timeouts and fallback</h2>
<p><code>providerError()</code> and <code>delay</code> test what happens when a provider fails, or takes too long. Give the module's retries no backoff, and its attempts a short timeout, so the test doesn't wait:</p>
<pre data-lang='typescript title="support/replies.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AiModelError, AiModule } from '@nestjs/ai';
import { FakeModel, providerError } from '@nestjs/ai/testing';
import { ResilienceTimeoutError } from '@nestjs/resilience';
import { RepliesService } from './replies.service.js';

async function createReplies(fast: FakeModel, main: FakeModel) {
  const moduleRef = await Test.createTestingModule({
    imports: [
      AiModule.forRoot({
        models: { default: main, fast: { model: fast, fallback: 'default' } },
        defaults: {
          timeout: 50,
          retry: { attempts: 2, backoff: { delay: 0 } },
        },
      }),
    ],
    providers: [RepliesService],
  }).compile();
  return moduleRef.get(RepliesService);
}

describe('RepliesService', () =&gt; {
  it('falls back to the default model when the fast one fails', async () =&gt; {
    const fast = new FakeModel([providerError(529), providerError(529)]);
    const main = new FakeModel(['Thanks for writing in!']);
    const replies = await createReplies(fast, main);

    await expect(replies.draft('Hello')).resolves.toBe(
      'Thanks for writing in!',
    );
    expect(fast.calls).toHaveLength(2);
  });

  it('gives up when every model fails', async () =&gt; {
    const fast = new FakeModel(() =&gt; providerError(500));
    const main = new FakeModel(() =&gt; ({ text: 'Too late', delay: 1_000 }));
    const replies = await createReplies(fast, main);

    const error = await replies.draft('Hello').catch((error: unknown) =&gt; error);

    expect(error).toBeInstanceOf(AiModelError);
    expect((error as AiModelError).attempts).toHaveLength(4);
    expect((error as AiModelError).cause).toBeInstanceOf(
      ResilienceTimeoutError,
    );
  });
});</code></pre>
<p>The fast model fails twice, and the default one takes longer than the 50 milliseconds each attempt has, twice: four attempts in all, and the last one's error is the <code>cause</code>.</p>
<h2 id="overriding-models-in-end-to-end-tests">Overriding models in end-to-end tests</h2>
<p><code>overrideModels()</code> puts fake models in place of the application's own, by name, and keeps the rest of their definitions: their pricing, fallback models, timeouts and retries. A name the module doesn't configure fails when the testing module compiles. The models <code>@InjectModel()</code> injects are replaced too:</p>
<pre data-lang='typescript title="test/assistant.e2e-spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { FakeModel, overrideModels } from '@nestjs/ai/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

describe('the assistant', () =&gt; {
  let app: INestApplication;
  const model = new FakeModel();

  beforeAll(async () =&gt; {
    const moduleRef = await overrideModels(
      Test.createTestingModule({ imports: [AppModule] }),
      { default: model },
    ).compile();
    app = await moduleRef.createNestApplication().init();
  });

  afterAll(() =&gt; app.close());

  it('looks the order up before it answers', async () =&gt; {
    model.reply(
      { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
      (call) =&gt; {
        const order = call.toolResults[0].output as { status: string };
        return \`Your order has \${order.status}.\`;
      },
    );

    const response = await request(app.getHttpServer())
      .post('/assistant/questions')
      .send({ question: 'Where is ord_123?' })
      .expect(201);

    expect(response.body).toEqual({ answer: 'Your order has shipped.' });
    expect(model.calls.map((call) =&gt; call.tools)).toEqual([
      ['find-order'],
      ['find-order'],
    ]);
  });
});</code></pre>
<p>The agent functions run for real, with their schemas, guards and filters: a function's failure reaches the model as the tool's result, which the test reads in the next call's <code>toolResults</code>:</p>
<pre data-lang="typescript"><code>it('tells the model when there is no such order', async () =&gt; {
  model.reply(
    { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_999' } }] },
    'I could not find that order.',
  );

  await request(app.getHttpServer())
    .post('/assistant/questions')
    .send({ question: 'Where is ord_999?' })
    .expect(201);

  expect(model.lastCall?.toolResults).toEqual([
    expect.objectContaining({
      toolName: 'find-order',
      output: 'There is no order ord_999',
    }),
  ]);
});</code></pre>
<h2 id="testing-agent-functions">Testing agent functions</h2>
<p><code>callTool()</code> runs an agent function as a model's tool call does, with no model: the arguments validated by its schema, its scopes checked, then its guards, interceptors, pipes and filters, and the method. It resolves with what the model would read, and rejects with the <code>AiToolError</code> the model would read about a failure:</p>
<pre data-lang='typescript title="assistant/assistant.tools.spec"'><code>import { Test, type TestingModule } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { callTool, FakeModel } from '@nestjs/ai/testing';
import { OrdersModule } from '../orders/orders.module.js';
import { AssistantModule } from './assistant.module.js';

describe('change-address', () =&gt; {
  let moduleRef: TestingModule;
  const alice = { request: { user: { id: 'cus_alice' } } };
  const bob = { request: { user: { id: 'cus_bob' } } };

  beforeAll(async () =&gt; {
    moduleRef = await Test.createTestingModule({
      imports: [
        AiModule.forRoot({
          isGlobal: true,
          models: { default: new FakeModel() },
        }),
        OrdersModule,
        AssistantModule,
      ],
    }).compile();
  });

  afterAll(() =&gt; moduleRef.close());

  it("changes the address of the customer's own order", async () =&gt; {
    const address = { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' };
    await expect(
      callTool(moduleRef, 'change-address', address, { caller: alice }),
    ).resolves.toEqual({ id: 'ord_123', address: '12 Whisker Lane, Leeds' });
  });

  it("refuses another customer's order", async () =&gt; {
    const address = { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' };
    await expect(
      callTool(moduleRef, 'change-address', address, { caller: bob }),
    ).rejects.toThrow('Forbidden resource');
  });

  it('validates the address', async () =&gt; {
    const address = { orderId: 'ord_123', address: 'Leeds' };
    await expect(
      callTool(moduleRef, 'change-address', address, { caller: alice }),
    ).rejects.toThrow('Too small');
  });
});</code></pre>
<p><code>caller</code> is what a call's <code>caller</code> is: a <code>request</code>, as the route's, or a <code>user</code> and <code>scopes</code>. <code>callTool()</code> initializes the testing module if it isn't yet. A method that serves MCP clients too is tested as an MCP tool with the <a href="#/mcp/testing">in-memory client</a> of <code>@nestjs/mcp/testing</code>, whose calls have the context type <code>'mcp'</code>.</p>
<p>A unit test calls the method itself, with the context it needs. A direct call skips everything around the method: the schema, the scopes and the enhancers. The refund of a <a href="#/ai/agents#durable-agent-runs">durable run</a> passes its call's <code>idempotencyKey</code> on to the payment provider:</p>
<pre data-lang='typescript title="refunds/refund.tools.spec"'><code>import type { AgentFunctionContext } from '@nestjs/ai';
import { OrdersService } from '../orders/orders.service.js';
import { PaymentsService } from '../payments/payments.service.js';
import { RefundTools } from './refund.tools.js';

describe('RefundTools', () =&gt; {
  const orders = {
    findById: vi.fn().mockResolvedValue({
      id: 'ord_123',
      paymentId: 'pay_123',
      total: 4200,
    }),
  };
  const payments = { refund: vi.fn() };
  const tools = new RefundTools(
    orders as unknown as OrdersService,
    payments as unknown as PaymentsService,
  );
  const ctx = {
    idempotencyKey: 'refund-1:tool-1-call-2',
    signal: new AbortController().signal,
  } as AgentFunctionContext;

  it("refunds the order with the call's idempotency key", async () =&gt; {
    await expect(tools.refund({ orderId: 'ord_123' }, ctx)).resolves.toEqual({
      refunded: 'ord_123',
      amount: 4200,
    });
    expect(payments.refund).toHaveBeenCalledWith('pay_123', 4200, {
      idempotencyKey: 'refund-1:tool-1-call-2',
    });
  });

  it("doesn't refund an order that doesn't exist", async () =&gt; {
    orders.findById.mockResolvedValueOnce(undefined);
    await expect(tools.refund({ orderId: 'ord_999' }, ctx)).rejects.toThrow(
      'There is no order ord_999',
    );
  });
});</code></pre>
<h2 id="testing-streams">Testing streams</h2>
<p>The fake model streams its text in word-sized chunks, so a stream reads as it would from a provider. In an end-to-end test, the response of a chat route is a server-sent events body, whose events are the UI message stream's chunks:</p>
<pre data-lang="typescript"><code>it('streams the answer, with the tool call', async () =&gt; {
  model.reply(
    { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
    'Your order has shipped.',
  );

  const response = await request(app.getHttpServer())
    .post('/assistant/chat')
    .send({
      messages: [
        {
          id: 'msg_1',
          role: 'user',
          parts: [{ type: 'text', text: 'Where is ord_123?' }],
        },
      ],
    })
    .expect(200)
    .expect('content-type', 'text/event-stream');

  const chunks = response.text
    .split('\\n\\n')
    .filter((event) =&gt; event.startsWith('data: {'))
    .map((event) =&gt; JSON.parse(event.slice('data: '.length)));
  expect(chunks).toContainEqual(
    expect.objectContaining({
      type: 'tool-output-available',
      output: { id: 'ord_123', status: 'shipped', total: 4200 },
    }),
  );
  const text = chunks
    .filter((chunk) =&gt; chunk.type === 'text-delta')
    .map((chunk) =&gt; chunk.delta)
    .join('');
  expect(text).toBe('Your order has shipped.');
});</code></pre>
<p><code>streamError</code> tests a stream that breaks after its first chunk, <code>{ text: 'Your order', streamError: providerError(500) }</code>: the body then ends with an <code>error</code> chunk that says <code>An error occurred.</code>. Outside HTTP, read the stream of <code>streamText()</code> itself, as <code>textStream</code>, or its <code>text</code> promise.</p>
<h2 id="testing-durable-runs">Testing durable runs</h2>
<p>A durable run is tested with the workflows engine running in the test, on its in-memory store, with a <code>ManualWorkflowClock</code> and its worker turned off: <code>WorkflowWorker.drain()</code> runs the instances that are due, until none is left that can run, so the test decides when the run moves on:</p>
<pre data-lang='typescript title="refunds/refund-request.workflow.spec"'><code>import { Test, type TestingModule } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { FakeModel } from '@nestjs/ai/testing';
import { AiAgents } from '@nestjs/ai/workflows';
import {
  ManualWorkflowClock,
  WorkflowClient,
  WorkflowsModule,
  WorkflowWorker,
} from '@nestjs/workflows';
import { PaymentsService } from '../payments/payments.service.js';
import { RefundRequest } from './refund-request.workflow.js';
import { RefundsModule } from './refunds.module.js';

describe('RefundRequest', () =&gt; {
  let moduleRef: TestingModule;
  const payments = { refund: vi.fn() };
  const model = new FakeModel([
    { toolCalls: [{ name: 'find-order', input: { orderId: 'ord_123' } }] },
    { toolCalls: [{ name: 'refund', input: { orderId: 'ord_123' } }] },
    'Your order ord_123 is refunded.',
  ]);

  beforeAll(async () =&gt; {
    moduleRef = await Test.createTestingModule({
      imports: [
        WorkflowsModule.forRoot({
          clock: new ManualWorkflowClock(),
          worker: false,
        }),
        AiModule.forRoot({ isGlobal: true, models: { default: model } }),
        RefundsModule,
      ],
    })
      .overrideProvider(PaymentsService)
      .useValue(payments)
      .compile();
    await moduleRef.init();
  });

  afterAll(() =&gt; moduleRef.close());

  it('refunds the order once the support team approves', async () =&gt; {
    const workflows = moduleRef.get(WorkflowClient);
    const worker = moduleRef.get(WorkflowWorker);
    const agents = moduleRef.get(AiAgents);

    await workflows.start(
      RefundRequest,
      { email: 'Please refund ord_123', customerId: 'cus_alice' },
      { id: 'refund-1' },
    );
    await worker.drain();

    const [pending] = await agents.pendingApprovals('refund-1');
    expect(pending).toMatchObject({
      toolName: 'refund',
      input: { orderId: 'ord_123' },
    });
    expect(payments.refund).not.toHaveBeenCalled();

    await agents.approve(pending.key);
    await worker.drain();

    expect(payments.refund).toHaveBeenCalledTimes(1);
    expect(await workflows.getStatus('refund-1')).toMatchObject({
      status: 'completed',
      output: { text: 'Your order ord_123 is refunded.' },
    });
  });
});</code></pre>
<p>The model calls and the tool calls the run made before the approval are read back from the journal when it resumes: the fake model is called three times in all. To test a restart, boot a second application on the same store, as <a href="#/reliability/workflows#test-crash-recovery">Test crash recovery</a> shows for any workflow.</p>
<h2 id="testing-embeddings">Testing embeddings</h2>
<p><code>FakeEmbeddingModel</code> is the fake model for <a href="#/ai/embeddings">embedding calls</a>: a real <code>EmbeddingModel</code>, which answers each provider request with the next of the answers you give it, and records the request. It makes up no vectors: an answer has one for each value of the request.</p>
<pre data-lang='typescript title="catalog/search.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AiModule } from '@nestjs/ai';
import { FakeEmbeddingModel, providerError } from '@nestjs/ai/testing';
import { ProductsRepository } from './products.repository.js';
import { SearchService } from './search.service.js';

describe('SearchService', () =&gt; {
  const products = { saveEmbeddings: vi.fn(), findNearest: vi.fn() };

  async function createSearch(model: FakeEmbeddingModel) {
    const moduleRef = await Test.createTestingModule({
      imports: [
        AiModule.forRoot({
          embeddingModels: { default: model },
          embeddingDefaults: {
            retry: { attempts: 2, backoff: { delay: 0 } },
          },
        }),
      ],
      providers: [
        SearchService,
        { provide: ProductsRepository, useValue: products },
      ],
    }).compile();
    return moduleRef.get(SearchService);
  }

  it('finds the products nearest to the search', async () =&gt; {
    const model = new FakeEmbeddingModel([{ embeddings: [[0.1, 0.2]] }]);
    const search = await createSearch(model);

    await search.search("my cat won't eat");

    expect(model.lastCall?.values).toEqual(["my cat won't eat"]);
    expect(products.findNearest).toHaveBeenCalledWith([0.1, 0.2], 10);
  });

  it('sends a failed request again, and only that one', async () =&gt; {
    const model = new FakeEmbeddingModel(
      [{ embeddings: [[1]] }, providerError(429), { embeddings: [[2]] }],
      { maxEmbeddingsPerCall: 1, supportsParallelCalls: false },
    );
    const search = await createSearch(model);
    const catalog = [
      { id: 'prd_1', description: 'Salmon pate' },
      { id: 'prd_2', description: 'Catnip mouse' },
    ];

    await search.index(catalog);

    expect(model.calls.map((call) =&gt; call.values)).toEqual([
      ['Salmon pate'],
      ['Catnip mouse'],
      ['Catnip mouse'],
    ]);
    expect(products.saveEmbeddings).toHaveBeenCalledWith(catalog, [[1], [2]]);
  });
});</code></pre>
<p>The second argument says how the AI SDK splits values, as a provider's model does: here each value is a request of its own, and they are sent one at a time, so the test knows their order. It also takes <code>provider</code> and <code>modelId</code>. Without it, the model has no limit, and <code>embedMany()</code> makes one request.</p>
<table>
<thead>
<tr>
<th>Answer</th>
<th>What the model does</th>
</tr>
</thead>
<tbody><tr>
<td><code>{ embeddings }</code></td>
<td>Answers with the vectors, one for each value of the request</td>
</tr>
<tr>
<td>An <code>Error</code></td>
<td>Fails with it, as a provider's request does</td>
</tr>
<tr>
<td>A function of the call</td>
<td>Answers with what it returns, any of the above, or a promise of it</td>
</tr>
</tbody></table>
<p>An answer object also takes:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>usage</code></td>
<td>The tokens the answer reports: <code>{ tokens }</code>, 10 per value by default</td>
</tr>
<tr>
<td><code>delay</code></td>
<td>Milliseconds before it answers. The call's abort, and its timeout, cut it short</td>
</tr>
<tr>
<td><code>warnings</code>, <code>providerMetadata</code>, <code>response</code></td>
<td>What the provider adds to its vectors</td>
</tr>
</tbody></table>
<p>Given a function instead of a list, <code>new FakeEmbeddingModel((call) =&gt; ...)</code> answers every request with it, which suits a test that doesn't care how the values are split. <code>reply(...answers)</code> adds answers after the ones not used yet, and <code>fakeEmbeddingModel(...answers)</code> is <code>new FakeEmbeddingModel(answers)</code>. A request it has no answer left for fails: <code>FakeEmbeddingModel: no answer left for call 3. Give it more answers.</code></p>
<p><code>calls</code> lists what the model received, each with its <code>values</code> and its <code>options</code>, the AI SDK's provider-level call options such as <code>abortSignal</code>, <code>headers</code> and <code>providerOptions</code>, and <code>lastCall</code> is the last one.</p>
<p><code>overrideEmbeddingModels()</code> does for embedding models what <code>overrideModels()</code> does for language models: it puts fake models in place of the application's own, by name, and keeps the rest of their definitions, their settings and pricing. A name the module doesn't configure fails when the testing module compiles. The models <code>@InjectEmbeddingModel()</code> injects are replaced too:</p>
<pre data-lang='typescript title="test/search.e2e-spec"'><code>import { Test } from '@nestjs/testing';
import {
  FakeEmbeddingModel,
  overrideEmbeddingModels,
} from '@nestjs/ai/testing';
import { AppModule } from '../src/app.module.js';

const model = new FakeEmbeddingModel(({ values }) =&gt; ({
  embeddings: values.map(() =&gt; [0.1, 0.2]),
}));

const moduleRef = await overrideEmbeddingModels(
  Test.createTestingModule({ imports: [AppModule] }),
  { default: model },
).compile();</code></pre>
<p>To replace language models in the same test, pass what <code>overrideEmbeddingModels()</code> returns to <code>overrideModels()</code>.</p>
`
})
