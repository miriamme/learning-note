registerDocument("/ai/overview", {
  ko: `<p><code>@nestjs/ai</code>은 언어 모델을 Nest 애플리케이션으로 가져옵니다: 이름과 주입, 시간 아웃, retries 및 가을 모델과 함께 등록 된 모델, schema에 의해 검증 된 답변 및 도구로 모델 통화 에이전트 기능으로 프로바이더의 방법.</p>
<blockquote>
<p><strong>Hint</strong> for a complete chatbot backend that streams Answer and call the application's own data as tools, 따르다. AI 채팅을 빌드 Node.js. <a href="#/tutorials/ai-chat-backend">↗ Build an AI chat backend in Node.js</a></p>
</blockquote>
<p>고양이 음식과 공급을위한 온라인 상점은 하루 100 개의 지원 이메일을 얻고, 고객이 오히려 한 번 작성하는 것보다 자신의 주문에 대해 웹 사이트를 요청할 것입니다. 둘 다 언어 모형을 위한 일, 순서 API 안쪽에: 이메일을 분류하고 대답을 초래하고, 또는 API가 그들의 순서에 관하여 알고 있는 무슨과 가진 대화에 있는 고객을 대답하십시오.</p>
<p>패키지는 <a href="https://ai-sdk.dev">AI SDK</a> (<code>ai</code>) 및 그 프로바이더 패키지에 구축되어 있으며, 해당 모델은 해당 작품에 대해 지원한다. Claude, GPT, Gemini, Mistral 또는 게이트웨이 뒤에 모델. 모델 통화는 <a href="#/reliability/resilience">@nestjs/resilience</a>의 정책에 달려 있습니다. 에이전트 함수를 작성, <code>@AgentFunction()</code>로 메서드, 모델은 도구로 제공: 각 호출은 가드를 통해 이동, 인터셉터, 파이프 및 예외 필터를 사용, 사용자로서의 모델은 작동.</p>
<p>, 당신은 저장의 순서 API를 줄 것입니다:</p>
<ul>
<li>지원 이메일의 부족은 유형의 객체로, 그리고 빠른 싼 모형과 초안된 대답. <a href="#/ai/overview#structured-output">↗ triage</a></li>
<li>모든 통화, 통화 당 예산, 각 비용의 기록에 따라 리트리, 타임 아웃 및 가을 모델. <a href="#/ai/models#retries-timeouts-and-fallback">↗ Retries, timeouts and a fallback model</a> <a href="#/ai/models#usage-cost-and-budgets">↗ budget</a></li>
<li>에이전트는 서명된 고객으로 모델 통화를, 그 중 <code>find-order</code>, 저장의 MCP 서버도 제공합니다: 하나의 방법, 두 소비자. <a href="#/ai/tools">↗ Agent functions</a></li>
<li>이 글은 브라우저에 스트림을 응답하는 채팅 조가져오기니다. <a href="#/ai/agents#streaming-to-the-browser">↗ chat assistant</a></li>
<li>지원팀의 승인을 기다리는 환급제는 내구성 있는 워크플로우로 <a href="#/ai/agents#durable-agent-runs">↗ refund agent</a></li>
<li>제품의 설명의 엠베딩, 그들이 의미하는 것에 의해 제품을 찾는 검색에 대한. <a href="#/ai/embeddings">↗ 임베딩</a></li>
<li>모델 프로바이더없이 실행되는 테스트. <a href="#/ai/testing">↗ Tests</a></li>
</ul>
<h2 id="installation">설치</h2>
<p>패키지를 설치, <code>@nestjs/resilience</code>, 그 정책 모델은 실행, AI SDK, 프로바이더 패키지, 그리고 Zod, 스키마에 대한:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/ai @nestjs/resilience ai @ai-sdk/anthropic zod</code></pre>
<blockquote>
<p>모든 <code>@ai-sdk/*</code> 프로바이더 포장은 동일한 방법을 작동합니다: <code>@ai-sdk/openai</code>, <code>@ai-sdk/google</code>, <code>@ai-sdk/mistral</code>, <code>@ai-sdk/amazon-bedrock</code> 및 다른 사람. Schema는 <code>@nestjs/mcp</code>: Zod 4.2 이상과 ArkType을 위해 JSON Schema를 생성하는 모든 표준 Schema 도서관에서 온 수 있습니다. <code>toStandardJsonSchema()</code>을 통해 Valibot. <code>@nestjs/ai</code>의 각 주요 버전은 AI SDK, <code>ai</code> 7의 1개의 주요 버전을 지원하며, AI SDK가 수행되는 Node.js 22 이상에 Node.js를 필요로 합니다. <a href="https://standardschema.dev">↗ Standard Schema</a></p>
</blockquote>
<h2 id="register-the-models">모델을 등록합니다.</h2>
<p>루트 모듈에서 <code>AiModule</code>을 가져 오기, 모델과 함께 애플리케이션 사용, 이름. 모델 사용 <code>default</code>를 사용하는 이름 번호 전화 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { SupportModule } from './support/support.module.js';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: {
        default: anthropic('claude-opus-5-5'),
        fast: {
          model: anthropic('claude-haiku-5-5'),
          fallback: 'default',
        },
      },
      defaults: { timeout: '30s', retry: { attempts: 3 } },
    }),
    SupportModule,
  ],
})
export class AppModule {}</code></pre>
<p><code>model</code>는 <code>anthropic('claude-opus-5-5')</code>과 같은 프로바이더 패키지가 반품되거나 <code>model</code> 및 자체 설정으로 정의됩니다. <code>fallback</code>, <a href="#/ai/models">모델</a>은 <code>pricing</code>, <code>timeout</code>, <code>retry</code> 및 <code>maxOutputTokens</code>과 같은 세대 설정을 실패했을 때 시도했습니다. <code>defaults</code>은 모든 통화에 적용됩니다. 여기에 시도는 30 초 걸릴 수 있으며 각 <code>model</code>는 세 가지 시도를 가져옵니다. 모형은 각 조정을 설명합니다.</p>
<p>프로바이더 포장은 <code>@ai-sdk/anthropic</code>를 위한 <code>ANTHROPIC_API_KEY</code> 환경에서 API 열쇠를 읽습니다. <code>ConfigService</code>에서 대신 통과하기 위하여는, 공장에 있는 프로바이더를 창조하십시오: Async 윤곽을 보십시오. <a href="#/ai/overview#async-configuration">↗ 비동기 설정</a></p>
<p><code>isGlobal: true</code>은 모든 모듈의 응용 주입 <code>AiService</code>를 허용합니다. 이 없으면 모듈은 글로벌이 아닙니다. <code>AiService</code>는 <code>AiModule.forRoot()</code>를 가져올 모듈에서만 주입됩니다. 어떤 모듈과 하나의 구성을 공유하려면, 그것을 내보내기하는 자신의 모듈에서 가져, 모델이 호출되는 모듈 가져오기 :</p>
<pre data-lang='typescript title="llm/llm.module"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    AiModule.forRoot({ models: { default: anthropic('claude-opus-5-5') } }),
  ],
  exports: [AiModule],
})
export class LlmModule {}</code></pre>
<h2 id="calling-a-model">모델을 호출하는 설명.</h2>
<p><code>AiService</code>은 전화를 만듭니다. <code>generateText()</code>는 <code>instructions</code> (시스템 프롬프트)과 함께 프롬프트를 보내고 답을 해결합니다.</p>
<pre data-lang='typescript title="support/replies.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';

@Injectable()
export class RepliesService {
  constructor(private readonly ai: AiService) {}

  async draft(email: string): Promise&lt;string&gt; {
    const { text } = await this.ai.generateText({
      model: 'fast',
      label: 'draft-reply',
      instructions:
        'Draft a short, friendly reply to the customer. ' +
        'Sign it "The Cat Store".',
      prompt: email,
      maxOutputTokens: 400,
    });
    return text;
  }
}</code></pre>
<p><code>model</code>는 모듈의 모델 중 하나이며 <code>default</code>는 왼쪽이면 <code>label</code>는 사용 이벤트의 통화와 정책의 행사에서 사용됩니다. <code>prompt</code>는 사용자의 메시지입니다. <code>messages</code>는 AI SDK의 <code>ModelMessage</code> 객체(<a href="#/ai/agents#conversations">Conversations</a> 참조)로 전체 대화를 수행합니다. 결과에는 텍스트가 더 많았습니다. <a href="#/ai/models#usage-cost-and-budgets">↗ usage events</a></p>
<table>
<thead>
<tr>
<th>속성</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>text</code></td>
<td>답변 : 마지막 모델 호출의 텍스트</td>
</tr>
<tr>
<td><code>finishReason</code></td>
<td>모델이 중지된 이유는 <code>'stop'</code>, <code>'length'</code> <code>maxOutputTokens</code>에 도달했을 때, <code>'tool-calls'</code>는 여전히 <code>maxSteps</code> 모델 호출 후 도구에 대해 물었을 때</td>
</tr>
<tr>
<td><code>usage</code></td>
<td>모든 모델 통화의 토큰, 정상화 : <code>inputTokens</code>, <code>outputTokens</code>, <code>totalTokens</code>, <code>cachedInputTokens</code> 및 <code>reasoningTokens</code></td>
</tr>
<tr>
<td><code>cost</code></td>
<td><code>pricing</code> 모델에 대한 통화 비용, 어떤</td>
</tr>
<tr>
<td><code>steps</code></td>
<td>모델 통화 당 하나, 그것의 텍스트, 도구 통화, 사용, 그리고 시도 했다</td>
</tr>
<tr>
<td><code>toolCalls</code>, <code>toolResults</code></td>
<td>도구는 모델이 호출, 입력과, 그리고 각 반환 또는 왜 실패</td>
</tr>
<tr>
<td><code>responseMessages</code></td>
<td>통화의 보조 및 도구 메시지, 대화에 추가</td>
</tr>
<tr>
<td><code>model</code></td>
<td>대답하는 모델: <code>name</code>, <code>provider</code> 및 <code>modelId</code></td>
</tr>
</tbody></table>
<p>모델이 모듈을 구성하지 않는 호출은, 존재하지 않는 에이전트 함수, 또는 <code>prompt</code>과 <code>messages</code> 모두, <code>AiConfigurationError</code>로 거부됩니다.</p>
<h2 id="structured-output">Structured 출력</h2>
<p>이메일 정렬은 <code>generateObject()</code>의 작업입니다. 모델은 스키마의 JSON Schema를 보내며, 그 대답은 스키마에 의해 구식되고 검증되므로 <code>object</code>는 다음과 같이 입력됩니다.</p>
<pre data-lang='typescript title="support/triage.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import * as z from 'zod';

export const Triage = z.object({
  category: z
    .enum(['shipping', 'billing', 'product', 'other'])
    .describe('What the email is about'),
  orderId: z
    .string()
    .nullable()
    .describe('The order id it mentions, such as ord_123, or null'),
  urgent: z.boolean().describe('Whether the customer needs an answer today'),
});

@Injectable()
export class TriageService {
  constructor(private readonly ai: AiService) {}

  async triage(email: string) {
    const { object } = await this.ai.generateObject({
      model: 'fast',
      label: 'triage',
      schema: Triage,
      instructions:
        'You sort the support email of a store for cat food and supplies.',
      prompt: email,
    });
    return object; // { category, orderId, urgent }
  }
}</code></pre>
<p>모델은 <code>.describe()</code> 텍스트를 읽습니다. 에이전트 함수의 읽기 : 각 필드가 의미하는 것을 예 값과 같이 말합니다. <code>schemaName</code> 및 <code>schemaDescription</code> 이름과 <code>object</code>를 설명하고 모델에 전달하는 프로바이더를 위해. <code>object</code> 외에도 <code>generateText()</code>의 모든 것이 있습니다. <code>usage</code>, <code>cost</code>, <code>steps</code> 및 나머지.</p>
<p>JSON이 아닌 대답은, 또는 schema와 일치하지 않습니다, 모델 <code>text</code>를 운반 <code>AiOutputError</code>과 거부. 그것은 재조합되지 않습니다, 그리고 미백 모델은 시도되지 않습니다: 모델은 대답했다.</p>
<p>schema의 변형은 응답에 실행되며 모델은 입력 측의 JSON Schema를 보내집니다. 상점은 또한 프로바이더의 송장의 라인을 추출하고 <code>Date</code>로 인해 날짜를 원합니다. 모델은 ISO 날짜 문자열에 대해 물어 집니다.</p>
<pre data-lang='typescript title="suppliers/invoices.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import * as z from 'zod';

const Invoice = z.object({
  number: z.string().describe('The invoice number, such as INV-2041'),
  total: z.number().describe('The total, in cents'),
  dueDate: z.iso.date().transform((value) =&gt; new Date(\`\${value}T00:00:00Z\`)),
  lines: z.array(
    z.object({
      description: z.string(),
      amount: z.number().describe('In cents'),
    }),
  ),
});

@Injectable()
export class InvoicesService {
  constructor(private readonly ai: AiService) {}

  async extract(email: string) {
    const { object } = await this.ai.generateObject({
      label: 'invoice',
      schema: Invoice,
      schemaName: 'invoice',
      instructions: 'Extract the invoice from the email of a supplier.',
      prompt: email,
    });
    return object; // object.dueDate is a Date
  }
}</code></pre>
<p>같은 호출은 큐 작업에서 작동, 저장소는 그것의 프로바이더의 메일 박스를 읽습니다: 모델을 호출하는 코드는 어디에서 실행하지 않습니다.</p>
<p><a href="#/ai/tools">도구</a>로, 모델은 답변하기 전에 일을 볼 수 있으며, 목표는 마지막 모델 통화의 대답입니다. <code>maxSteps</code> 모델 호출 후 도구에 여전히 호출되는 모델은 객체가 부여되지 않았으므로 <code>AiOutputError</code>와 통화 거부가됩니다.</p>
<h2 id="async-configuration">비동기 설정</h2>
<p><code>forRootAsync()</code>는 공장, <code>useClass</code> 또는 <code>useExisting</code> 프로바이더에서 선택권을 가지고 갑니다. 여기에서, 공장은 <code>ConfigService</code>에서 API 열쇠를 가진 프로바이더를 창조합니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { createAnthropic } from '@ai-sdk/anthropic';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    ConfigModule.forRoot(),
    AiModule.forRootAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =&gt; {
        const anthropic = createAnthropic({
          apiKey: config.getOrThrow&lt;string&gt;('ANTHROPIC_API_KEY'),
        });
        return {
          models: {
            default: anthropic('claude-opus-5-5'),
            fast: { model: anthropic('claude-haiku-5-5'), fallback: 'default' },
          },
          defaults: { timeout: '30s' },
        };
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>useClass</code> 프로바이더는 <code>AiOptionsFactory</code>를 구현합니다. <code>createAiOptions()</code>는 옵션을 반환합니다. <code>isGlobal</code>는 최고 수준의 유지, 그래서 <code>modelNames</code> 및 <code>embeddingModelNames</code>을 수행.</p>
<p><code>@InjectModel()</code> (<a href="#/ai/models#calling-the-ai-sdk-yourself">모델</a> 참조)는 각 모델의 이름을 주입하고 <code>forRootAsync()</code>는 공장이 실행되기 전에 그들을 만듭니다. <code>@InjectModel()</code> 이름은 모듈이 정의되었을 때 요청한 것을 보았을 때, 클래스에서 애플리케이션이 가져올 수 있었다. Lazily 로드 모듈 중 하나와 같은 클래스로드 된 나중에 <code>modelNames: ['fast']</code>의 이름을 나열합니다. 이름이 존재하지 않는다. 시작시 실패한다. 즉, 요청한 클래스의 이름을 가진다. <a href="#/fundamentals/lazy-loading-modules">↗ lazily loaded module</a></p>
<h2 id="one-package-for-many-providers">많은 프로바이더를위한 하나의 패키지</h2>
<p>각 <code>@ai-sdk/*</code> 프로바이더 포장은 <code>ai</code>로 단계에 설치하고 유지하는 1개의 더 의존성입니다. 대부분의 프로바이더 및 게이트웨이 (OpenAI, Groq, 함께, 불꽃 놀이, DeepSeek, OpenRouter, LiteLLM, Ollama, vLLM 및 기타) 또한 OpenAI API를 제공, 그래서 단일 패키지, <code>@ai-sdk/openai-compatible</code>, 그들 모두를 도달 할 수 있습니다:</p>
<pre data-lang="bash"><code>$ npm i --save @ai-sdk/openai-compatible</code></pre>
<p>프로바이더는 따라서 의존성 보다는 자료가 됩니다: 데이터베이스 테이블에 있는 그들의 기본적인 URL, API 열쇠 및 모형 ID를 지키고, <code>forRootAsync()</code> 공장에 있는 모형을 건설하십시오:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { ProvidersModule } from './providers/providers.module.js';
import { ProvidersService } from './providers/providers.service.js';

@Module({
  imports: [
    AiModule.forRootAsync({
      isGlobal: true,
      imports: [ProvidersModule],
      inject: [ProvidersService],
      useFactory: async (providers: ProvidersService) =&gt; {
        // e.g. rows of { name, baseURL, apiKey, modelId }
        const rows = await providers.findAll();
        const models = Object.fromEntries(
          rows.map((row) =&gt; [
            row.name,
            createOpenAICompatible({
              name: row.name,
              baseURL: row.baseURL,
              apiKey: row.apiKey,
            })(row.modelId),
          ]),
        );
        return { models };
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>공장은 일단, 시작에서, 이렇게 새로운 줄은 신청 재시작할 때 효력을 가지고 갑니다. 한 줄은 <code>default</code>이라는 이름으로 <code>model</code>라는 호출을 위해, 빈 테이블은 시작을 실패. 다시 시작없이 행을 사용하려면 <code>model</code>를 호출하면 호출하고 호출의 <code>model</code>로 전달하면 자체의 설정이 없습니다. <a href="#/ai/models#model-settings">↗ no settings of its own</a></p>
<p><code>createOpenAICompatible()</code>은 서버의 최소를 가정합니다. JSON schema를 허용하는 모델에 대한 <code>supportsStructuredOutputs: true</code>를 설정하거나 구조 출력은 schema를 보내지 않으며 <code>includeUsage: true</code>는 스트림 통화에 대한 사용을 요청합니다. 즉 예산이 의존합니다. <a href="#/ai/overview#structured-output">↗ structured output</a> <a href="#/ai/models#usage-cost-and-budgets">↗ budgets</a></p>
<p>OpenAI API가 노출되지 않은 기능을 필요로 할 때 전용 <code>@ai-sdk/*</code> 패키지를 사용하여 Anthropic의 신속한 캐싱 또는 Google의 접지 설정과 같은 노출되지 않습니다.</p>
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
<td><code>models</code></td>
<td></td>
<td>모델명: <code>LanguageModel</code>, <code>{ model, ... }</code>, 아래 설정으로 설정. <code>embeddingModels</code>이 모델명이 아닌 경우</td>
</tr>
<tr>
<td><code>models.*.fallback</code></td>
<td></td>
<td>모델의 이름은, 순서에서, 이 사람이 실패했을 때</td>
</tr>
<tr>
<td><code>models.*.pricing</code></td>
<td></td>
<td><code>input</code>, <code>output</code> 및 <code>cachedInput</code> : 백만 토큰 당 가격</td>
</tr>
<tr>
<td><code>models.*.timeout</code>, <code>retry</code>, <code>resilience</code></td>
<td></td>
<td>모델의 자체 정책, 이는 <code>defaults</code> 이상 승리, 세대 설정으로</td>
</tr>
<tr>
<td><code>defaults.timeout</code></td>
<td><code>'60s'</code></td>
<td>시도가 얼마나 걸릴 수 있습니다; 제한 없음 <code>false</code></td>
</tr>
<tr>
<td><code>defaults.retry</code></td>
<td><code>'1s'</code>에서 3 시도</td>
<td><code>RetryPolicy</code>의 선택권: <code>attempts</code>, <code>backoff</code> (<code>delay</code>, <code>factor</code>, <code>maxDelay</code>, <code>jitter</code>, 또는 기능), <code>retryIf</code>; <code>false</code>는 아무도를 위해</td>
</tr>
<tr>
<td><code>defaults.resilience</code></td>
<td></td>
<td><code>retry</code> 및 <code>timeout</code>의 장소에서 <code>ResilienceService</code> 사전 설정의 정책 또는 이름</td>
</tr>
<tr>
<td><code>defaults.maxSteps</code></td>
<td><code>10</code></td>
<td>모델은 한 호출을 호출하는 동안 모델은 도구에 대한 요청, 그리고 하나의 튼튼한 실행 (자체가 <code>25</code>)</td>
</tr>
<tr>
<td><code>defaults.budget</code></td>
<td></td>
<td><code>maxTokens</code> 및 <code>maxCost</code>, 통화 당 및 내구성 실행 당</td>
</tr>
<tr>
<td><code>defaults.maxOutputTokens</code>, <code>temperature</code>, <code>providerOptions</code>, <code>headers</code></td>
<td></td>
<td>모델에 합격</td>
</tr>
<tr>
<td><code>onUsage</code></td>
<td></td>
<td>답변 된 모든 모델 호출 후 호출</td>
</tr>
<tr>
<td><code>embeddingModels</code></td>
<td></td>
<td>이름에 의해 embedding 모형: <code>EmbeddingModel</code>, 또는 <code>{ model, ... }</code>는 그것의 자신의 조정으로 <a href="#/ai/embeddings">↗ embedding models</a></td>
</tr>
<tr>
<td><code>embeddingDefaults</code></td>
<td></td>
<td><code>defaults</code>가 도달하지 않는 임의 통화의 설정 <a href="#/ai/embeddings#embedding-settings">↗ settings of embedding calls</a></td>
</tr>
<tr>
<td><code>onEmbeddingUsage</code></td>
<td></td>
<td>성공한 모든 embedding 호출 후 호출</td>
</tr>
<tr>
<td><code>include</code></td>
<td>각 모듈</td>
<td>프로바이더가 대리인 기능을 위해 검색된 모듈</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>false</code></td>
<td>모듈이 글로벌인지 여부. <code>forRootAsync()</code>의 최고 수준</td>
</tr>
<tr>
<td><code>modelNames</code></td>
<td></td>
<td>더 많은 모델명 <code>@InjectModel()</code>은 모듈이 정의된 후 클래스로드를 위해 주입 할 수 있습니다. <code>forRootAsync()</code>의 최고 수준</td>
</tr>
<tr>
<td><code>embeddingModelNames</code></td>
<td></td>
<td><code>@InjectEmbeddingModel()</code>과 동일합니다. <code>forRootAsync()</code>의 최고 수준.</td>
</tr>
</tbody></table>
<p><code>defaults</code>의 모든 옵션은 각 통화의 옵션이며, 이승인. <code>timeout</code>, <code>retry</code>, <code>resilience</code> 및 세대 설정은 <code>defaults</code>을 통해 이승하는 모델의 정의의 설정도 있습니다.</p>
<h2 id="example">예제</h2>
<p>작업 예제는 여기에 있습니다. <a href="https://github.com/nestjs/ai/tree/master/sample">↗ here</a></p>
`,
  en: `<p><code>@nestjs/ai</code> brings language models into a Nest application: models registered by name and injected, calls with timeouts, retries and fallback models, answers validated by a schema, and the methods of your providers as agent functions, which the model calls as tools.</p>
<blockquote>
<p><strong>Hint</strong> For a complete chatbot backend that streams answers and calls the application's own data as tools, follow <a href="#/tutorials/ai-chat-backend">Build an AI chat backend in Node.js</a>.</p>
</blockquote>
<p>The online store for cat food and supplies gets a hundred support emails a day, and its customers would rather ask the website about their orders than write one. Both are jobs for a language model, inside the order API: sort an email and draft a reply, or answer a customer in a chat with what the API knows about their orders.</p>
<p>The package builds on the <a href="https://ai-sdk.dev">AI SDK</a> (<code>ai</code>) and its provider packages, so any model they support works: Claude, GPT, Gemini, Mistral, or a model behind a gateway. Model calls run on the policies of <a href="#/reliability/resilience"><code>@nestjs/resilience</code></a>. You write an agent function, a method with <code>@AgentFunction()</code>, and the model is offered it as a tool: every call of one goes through the guards, interceptors, pipes and exception filters your routes use, as the user the model acts for.</p>
<p>In this chapter, you'll give the store's order API:</p>
<ul>
<li>A <a href="#/ai/overview#structured-output">triage</a> of support emails into a typed object, and a drafted reply, with a fast and cheap model.</li>
<li><a href="#/ai/models#retries-timeouts-and-fallback">Retries, timeouts and a fallback model</a> around every call, a <a href="#/ai/models#usage-cost-and-budgets">budget</a> per call, and a record of what each one cost.</li>
<li><a href="#/ai/tools">Agent functions</a> the model calls as the signed-in customer, among them <code>find-order</code>, which the store's MCP server serves too: one method, two consumers.</li>
<li>A <a href="#/ai/agents#streaming-to-the-browser">chat assistant</a> whose answer streams to the browser as it's written.</li>
<li>A <a href="#/ai/agents#durable-agent-runs">refund agent</a> that waits for the support team's approval, as a durable workflow.</li>
<li><a href="#/ai/embeddings">Embeddings</a> of its product descriptions, for a search that finds products by what they mean.</li>
<li><a href="#/ai/testing">Tests</a> that run without a model provider.</li>
</ul>
<h2 id="installation">Installation</h2>
<p>Install the package, <code>@nestjs/resilience</code>, whose policies model calls run on, the AI SDK, a provider package, and Zod, for the schemas:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/ai @nestjs/resilience ai @ai-sdk/anthropic zod</code></pre>
<blockquote>
<p><strong>Hint</strong> Every <code>@ai-sdk/*</code> provider package works the same way: <code>@ai-sdk/openai</code>, <code>@ai-sdk/google</code>, <code>@ai-sdk/mistral</code>, <code>@ai-sdk/amazon-bedrock</code> and the others. Schemas can come from any <a href="https://standardschema.dev">Standard Schema</a> library that produces JSON Schema, as for <code>@nestjs/mcp</code>: Zod 4.2 or later and ArkType as they are, Valibot through <code>toStandardJsonSchema()</code>. Each major version of <code>@nestjs/ai</code> supports one major version of the AI SDK, <code>ai</code> 7 for this one, and it needs Node.js 22 or later, as the AI SDK does.</p>
</blockquote>
<h2 id="register-the-models">Register the models</h2>
<p>Import <code>AiModule</code> in the root module, with the models the application uses, by name. Calls that name no model use <code>default</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { SupportModule } from './support/support.module.js';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: {
        default: anthropic('claude-opus-5-5'),
        fast: {
          model: anthropic('claude-haiku-5-5'),
          fallback: 'default',
        },
      },
      defaults: { timeout: '30s', retry: { attempts: 3 } },
    }),
    SupportModule,
  ],
})
export class AppModule {}</code></pre>
<p>A model is what a provider package returns, such as <code>anthropic('claude-opus-5-5')</code>, or a definition with it as <code>model</code> and settings of its own: <code>fallback</code>, the models tried when it fails, <code>pricing</code>, <code>timeout</code>, <code>retry</code>, and generation settings such as <code>maxOutputTokens</code>. <code>defaults</code> apply to every call: here, an attempt may take 30 seconds, and each model gets three attempts. <a href="#/ai/models">Models</a> describes every setting.</p>
<p>The provider package reads its API key from the environment, <code>ANTHROPIC_API_KEY</code> for <code>@ai-sdk/anthropic</code>. To pass it from <code>ConfigService</code> instead, create the provider in a factory: see <a href="#/ai/overview#async-configuration">Async configuration</a>.</p>
<p><code>isGlobal: true</code> lets every module of the application inject <code>AiService</code>. Without it, the module isn't global: <code>AiService</code> is injected only in the module that imports <code>AiModule.forRoot()</code>. To share one configuration with some modules only, import it in a module of your own that exports it, and import that module where models are called:</p>
<pre data-lang='typescript title="llm/llm.module"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    AiModule.forRoot({ models: { default: anthropic('claude-opus-5-5') } }),
  ],
  exports: [AiModule],
})
export class LlmModule {}</code></pre>
<h2 id="calling-a-model">Calling a model</h2>
<p><code>AiService</code> makes the calls. <code>generateText()</code> sends a prompt, with <code>instructions</code> (the system prompt), and resolves with the answer:</p>
<pre data-lang='typescript title="support/replies.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';

@Injectable()
export class RepliesService {
  constructor(private readonly ai: AiService) {}

  async draft(email: string): Promise&lt;string&gt; {
    const { text } = await this.ai.generateText({
      model: 'fast',
      label: 'draft-reply',
      instructions:
        'Draft a short, friendly reply to the customer. ' +
        'Sign it "The Cat Store".',
      prompt: email,
      maxOutputTokens: 400,
    });
    return text;
  }
}</code></pre>
<p><code>model</code> names one of the module's models, <code>default</code> when it's left out, and <code>label</code> names the call in <a href="#/ai/models#usage-cost-and-budgets">usage events</a> and in the events of its policies. <code>prompt</code> is the user's message; <code>messages</code> takes a whole conversation instead, as the AI SDK's <code>ModelMessage</code> objects (see <a href="#/ai/agents#conversations">Conversations</a>). The result has more than the text:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>text</code></td>
<td>The answer: the text of the last model call</td>
</tr>
<tr>
<td><code>finishReason</code></td>
<td>Why the model stopped: <code>'stop'</code>, <code>'length'</code> when it reached <code>maxOutputTokens</code>, or <code>'tool-calls'</code> when it still asked for tools after <code>maxSteps</code> model calls</td>
</tr>
<tr>
<td><code>usage</code></td>
<td>The tokens of every model call, summed: <code>inputTokens</code>, <code>outputTokens</code>, <code>totalTokens</code>, <code>cachedInputTokens</code> and <code>reasoningTokens</code></td>
</tr>
<tr>
<td><code>cost</code></td>
<td>What the call cost, for models with <code>pricing</code></td>
</tr>
<tr>
<td><code>steps</code></td>
<td>One per model call, with its text, tool calls, usage, and the attempts it took</td>
</tr>
<tr>
<td><code>toolCalls</code>, <code>toolResults</code></td>
<td>The tools the model called, with their input, and what each returned or why it failed</td>
</tr>
<tr>
<td><code>responseMessages</code></td>
<td>The assistant and tool messages of the call, to append to a conversation</td>
</tr>
<tr>
<td><code>model</code></td>
<td>The model that answered: its <code>name</code>, <code>provider</code> and <code>modelId</code></td>
</tr>
</tbody></table>
<p>A call that names a model the module doesn't configure, an agent function that doesn't exist, or both <code>prompt</code> and <code>messages</code>, is refused with an <code>AiConfigurationError</code> before anything is sent.</p>
<h2 id="structured-output">Structured output</h2>
<p>Sorting an email is a job for <code>generateObject()</code>. The model is sent the schema's JSON Schema, and its answer is parsed and validated by the schema, so <code>object</code> is typed by it:</p>
<pre data-lang='typescript title="support/triage.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import * as z from 'zod';

export const Triage = z.object({
  category: z
    .enum(['shipping', 'billing', 'product', 'other'])
    .describe('What the email is about'),
  orderId: z
    .string()
    .nullable()
    .describe('The order id it mentions, such as ord_123, or null'),
  urgent: z.boolean().describe('Whether the customer needs an answer today'),
});

@Injectable()
export class TriageService {
  constructor(private readonly ai: AiService) {}

  async triage(email: string) {
    const { object } = await this.ai.generateObject({
      model: 'fast',
      label: 'triage',
      schema: Triage,
      instructions:
        'You sort the support email of a store for cat food and supplies.',
      prompt: email,
    });
    return object; // { category, orderId, urgent }
  }
}</code></pre>
<p>The model reads the <code>.describe()</code> texts, as it reads an agent function's: say what each field means, with an example value. <code>schemaName</code> and <code>schemaDescription</code> name and describe the object, for providers that pass them on to the model. Besides <code>object</code>, the result has everything <code>generateText()</code>'s has: <code>usage</code>, <code>cost</code>, <code>steps</code> and the rest.</p>
<p>An answer that isn't JSON, or doesn't match the schema, rejects with <code>AiOutputError</code>, which carries the model's <code>text</code>. It isn't retried, and no fallback model is tried: the model did answer.</p>
<p>The schema's transforms run on the answer, while the model is sent the JSON Schema of its input side. The store also extracts the lines of its suppliers' invoices, and wants the due date as a <code>Date</code>; the model is asked for an ISO date string:</p>
<pre data-lang='typescript title="suppliers/invoices.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import * as z from 'zod';

const Invoice = z.object({
  number: z.string().describe('The invoice number, such as INV-2041'),
  total: z.number().describe('The total, in cents'),
  dueDate: z.iso.date().transform((value) =&gt; new Date(\`\${value}T00:00:00Z\`)),
  lines: z.array(
    z.object({
      description: z.string(),
      amount: z.number().describe('In cents'),
    }),
  ),
});

@Injectable()
export class InvoicesService {
  constructor(private readonly ai: AiService) {}

  async extract(email: string) {
    const { object } = await this.ai.generateObject({
      label: 'invoice',
      schema: Invoice,
      schemaName: 'invoice',
      instructions: 'Extract the invoice from the email of a supplier.',
      prompt: email,
    });
    return object; // object.dueDate is a Date
  }
}</code></pre>
<p>The same call works in a queue job, where the store reads its suppliers' mailbox: the code that calls the model doesn't change with where it runs.</p>
<p>With <a href="#/ai/tools">tools</a>, the model can look things up before it answers, and the object is the answer of its last model call. A model that is still calling tools after <code>maxSteps</code> model calls has given no object, so the call rejects with <code>AiOutputError</code> too.</p>
<h2 id="async-configuration">Async configuration</h2>
<p><code>forRootAsync()</code> takes the options from a factory, a <code>useClass</code> or a <code>useExisting</code> provider. Here, the factory creates the provider with the API key from <code>ConfigService</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { createAnthropic } from '@ai-sdk/anthropic';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    ConfigModule.forRoot(),
    AiModule.forRootAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =&gt; {
        const anthropic = createAnthropic({
          apiKey: config.getOrThrow&lt;string&gt;('ANTHROPIC_API_KEY'),
        });
        return {
          models: {
            default: anthropic('claude-opus-5-5'),
            fast: { model: anthropic('claude-haiku-5-5'), fallback: 'default' },
          },
          defaults: { timeout: '30s' },
        };
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>A <code>useClass</code> provider implements <code>AiOptionsFactory</code>, whose <code>createAiOptions()</code> returns the options. <code>isGlobal</code> stays at the top level, and so do <code>modelNames</code> and <code>embeddingModelNames</code>.</p>
<p><code>@InjectModel()</code> (see <a href="#/ai/models#calling-the-ai-sdk-yourself">Models</a>) needs a provider for each model name it injects, and <code>forRootAsync()</code> creates them before its factory has run: for the names <code>@InjectModel()</code> was seen asking for when the module was defined, in the classes the application had imported by then. A class loaded later, such as one of a <a href="#/fundamentals/lazy-loading-modules">lazily loaded module</a>, lists its names in <code>modelNames: ['fast']</code>. A name nothing configures fails at startup, with the name of the class that asked for it.</p>
<h2 id="one-package-for-many-providers">One package for many providers</h2>
<p>Each <code>@ai-sdk/*</code> provider package is one more dependency to install and keep in step with <code>ai</code>. Most providers and gateways (OpenAI, Groq, Together, Fireworks, DeepSeek, OpenRouter, LiteLLM, Ollama, vLLM and others) also serve the OpenAI API, so a single package, <code>@ai-sdk/openai-compatible</code>, can reach all of them:</p>
<pre data-lang="bash"><code>$ npm i --save @ai-sdk/openai-compatible</code></pre>
<p>The providers then become data rather than dependencies: keep their base URLs, API keys and model IDs in a database table or your configuration, and build the models in the <code>forRootAsync()</code> factory:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { ProvidersModule } from './providers/providers.module.js';
import { ProvidersService } from './providers/providers.service.js';

@Module({
  imports: [
    AiModule.forRootAsync({
      isGlobal: true,
      imports: [ProvidersModule],
      inject: [ProvidersService],
      useFactory: async (providers: ProvidersService) =&gt; {
        // e.g. rows of { name, baseURL, apiKey, modelId }
        const rows = await providers.findAll();
        const models = Object.fromEntries(
          rows.map((row) =&gt; [
            row.name,
            createOpenAICompatible({
              name: row.name,
              baseURL: row.baseURL,
              apiKey: row.apiKey,
            })(row.modelId),
          ]),
        );
        return { models };
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>The factory runs once, at startup, so a new row takes effect when the application restarts. One row has to be named <code>default</code>, for the calls that name no model, and an empty table fails the startup. To use a row without a restart, build the model when you call it and pass it as the call's <code>model</code>, which has <a href="#/ai/models#model-settings">no settings of its own</a>.</p>
<p><code>createOpenAICompatible()</code> assumes the least of a server. Set <code>supportsStructuredOutputs: true</code> for a model that accepts a JSON schema, or <a href="#/ai/overview#structured-output">structured output</a> won't send it the schema, and <code>includeUsage: true</code> to ask for usage on streamed calls, which <a href="#/ai/models#usage-cost-and-budgets">budgets</a> rely on.</p>
<p>Use a dedicated <code>@ai-sdk/*</code> package when you need a feature the OpenAI API does not expose, such as Anthropic's prompt caching or Google's grounding settings.</p>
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
<td><code>models</code></td>
<td></td>
<td>The models, by name: a <code>LanguageModel</code>, or <code>{ model, ... }</code> with the settings below. Required unless <code>embeddingModels</code> names a model</td>
</tr>
<tr>
<td><code>models.*.fallback</code></td>
<td></td>
<td>The names of the models tried, in order, when this one fails</td>
</tr>
<tr>
<td><code>models.*.pricing</code></td>
<td></td>
<td><code>input</code>, <code>output</code> and <code>cachedInput</code>: prices per million tokens</td>
</tr>
<tr>
<td><code>models.*.timeout</code>, <code>retry</code>, <code>resilience</code></td>
<td></td>
<td>The model's own policies, which win over <code>defaults</code>, as its generation settings do</td>
</tr>
<tr>
<td><code>defaults.timeout</code></td>
<td><code>'60s'</code></td>
<td>How long an attempt may take; <code>false</code> for no limit</td>
</tr>
<tr>
<td><code>defaults.retry</code></td>
<td>3 attempts, from <code>'1s'</code></td>
<td>The options of <code>RetryPolicy</code>: <code>attempts</code>, <code>backoff</code> (<code>delay</code>, <code>factor</code>, <code>maxDelay</code>, <code>jitter</code>, or a function), <code>retryIf</code>; <code>false</code> for none</td>
</tr>
<tr>
<td><code>defaults.resilience</code></td>
<td></td>
<td>A policy, or the name of a <code>ResilienceService</code> preset, in place of <code>retry</code> and <code>timeout</code></td>
</tr>
<tr>
<td><code>defaults.maxSteps</code></td>
<td><code>10</code></td>
<td>The model calls one call makes while the model asks for tools, and one durable run (whose own default is <code>25</code>)</td>
</tr>
<tr>
<td><code>defaults.budget</code></td>
<td></td>
<td><code>maxTokens</code> and <code>maxCost</code>, per call and per durable run</td>
</tr>
<tr>
<td><code>defaults.maxOutputTokens</code>, <code>temperature</code>, <code>providerOptions</code>, <code>headers</code></td>
<td></td>
<td>Passed to the model</td>
</tr>
<tr>
<td><code>onUsage</code></td>
<td></td>
<td>Called after every model call that answered</td>
</tr>
<tr>
<td><code>embeddingModels</code></td>
<td></td>
<td>The <a href="#/ai/embeddings">embedding models</a>, by name: an <code>EmbeddingModel</code>, or <code>{ model, ... }</code> with settings of its own</td>
</tr>
<tr>
<td><code>embeddingDefaults</code></td>
<td></td>
<td>The <a href="#/ai/embeddings#embedding-settings">settings of embedding calls</a>, which <code>defaults</code> don't reach</td>
</tr>
<tr>
<td><code>onEmbeddingUsage</code></td>
<td></td>
<td>Called after every embedding call that succeeded</td>
</tr>
<tr>
<td><code>include</code></td>
<td>every module</td>
<td>The modules whose providers are searched for agent functions</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>false</code></td>
<td>Whether the module is global. Top level of <code>forRootAsync()</code></td>
</tr>
<tr>
<td><code>modelNames</code></td>
<td></td>
<td>More model names <code>@InjectModel()</code> may inject, for classes loaded after the module is defined. Top level of <code>forRootAsync()</code></td>
</tr>
<tr>
<td><code>embeddingModelNames</code></td>
<td></td>
<td>The same for <code>@InjectEmbeddingModel()</code>. Top level of <code>forRootAsync()</code></td>
</tr>
</tbody></table>
<p>Every option of <code>defaults</code> is also an option of each call, which wins. <code>timeout</code>, <code>retry</code>, <code>resilience</code> and the generation settings are also settings of a model's definition, which win over <code>defaults</code>.</p>
<h2 id="example">Example</h2>
<p>A working example is available <a href="https://github.com/nestjs/ai/tree/master/sample">here</a>.</p>
`
})
