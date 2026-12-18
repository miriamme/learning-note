registerDocument("/ai/models", {
  ko: `<p>모든 모델 호출은 타임 아웃, retries 및 fallback 모델에서 실행되며, 호출 설정에서 내장 된 모델과 모듈의, 토큰을 사용 및 그들이 비용을 지불하는 것을보고합니다.</p>
<h2 id="model-settings">모델 설정</h2>
<p><code>forRoot({ models })</code>의 <code>model</code>는 프로바이더 패키지에서 <code>LanguageModel</code>, 또는 <code>LanguageModel</code>의 <code>model</code> 및 설정으로 정의됩니다. 상점의 클로드 모델은 가격과 다른 프로바이더로부터의 기본 하나가 떨어지는 것을 가지고 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: {
        default: {
          model: anthropic('claude-opus-5-5'),
          pricing: { input: 4, output: 20, cachedInput: 0.2 },
          maxOutputTokens: 4_000,
          fallback: 'backup',
        },
        fast: {
          model: anthropic('claude-haiku-5-5'),
          pricing: { input: 0.1, output: 0.5 },
          timeout: '15s',
        },
        backup: openai('gpt-5'),
      },
      defaults: { timeout: '45s', maxOutputTokens: 1_000 },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>각 설정은 독립적으로 해결합니다. 호출, 그 모델의 정의, 그 다음 모듈의 <code>defaults</code>. <code>default</code> 위쪽에 전화는 <code>maxOutputTokens: 4000</code>, <code>fast</code> 또는 <code>backup</code> <code>maxOutputTokens: 1000</code>에 하나 보내집니다. <code>maxOutputTokens: 200</code>을 설정하는 호출은 그, 어느 모델이 대답하는 것을 보냅니다. <code>fast</code>는 시도를 15 초, 다른 사람 45 제공합니다.</p>
<table>
<thead>
<tr>
<th>Settings</th>
<th>설정</th>
</tr>
</thead>
<tbody><tr>
<td><code>timeout</code>, <code>retry</code>, <code>resilience</code></td>
<td>호출, 모델, <code>defaults</code></td>
</tr>
<tr>
<td><code>maxOutputTokens</code>, <code>temperature</code>, <code>providerOptions</code>, <code>headers</code></td>
<td>호출, 모델, <code>defaults</code></td>
</tr>
<tr>
<td><code>maxSteps</code>, <code>budget</code></td>
<td>통화, <code>defaults</code></td>
</tr>
<tr>
<td><code>fallback</code></td>
<td>호출, 모델</td>
</tr>
<tr>
<td><code>pricing</code></td>
<td>모델에</td>
</tr>
<tr>
<td><code>onUsage</code></td>
<td>호출과 모듈을 설명합니다. 둘 다 호출됩니다.</td>
</tr>
<tr>
<td><code>topP</code>, <code>topK</code>, <code>seed</code>, <code>stopSequences</code>, <code>presencePenalty</code>, <code>frequencyPenalty</code>, <code>toolChoice</code>, <code>fallbackIf</code>, <code>abortSignal</code></td>
<td>전화 번호</td>
</tr>
</tbody></table>
<p><code>providerOptions</code>은 프로바이더의 이름에 의해 키가 주어진 프로바이더 패키지의 자신의 옵션이며, <code>headers</code>는 HTTP <code>headers</code>는 각 요청으로 프로바이더에게 보내집니다.</p>
<p><code>models</code>에서 <code>model</code>는 AI SDK가 <a href="https://vercel.com/docs/ai-gateway">AI Gateway</a>를 통해 전송되는 <code>'openai/gpt-5'</code>와 같은 <code>model</code> id 문자열이 될 수 있습니다. 호출에서 문자열은 항상 모듈 <code>models</code>의 하나의 이름을입니다. 통화는 <code>model</code> 또는 <code>fallback</code>로 <code>LanguageModel</code>를 취할 수 있습니다. 그것은 자체의 설정이 없으며 결과의 <code>model.name</code>는 <code>undefined</code>입니다.</p>
<h2 id="calling-the-ai-sdk-yourself">AI SDK를 직접 호출하는 설명입니다.</h2>
<p>AI SDK를 직접 호출하려면 모델을 주입합니다. <code>@InjectModel('fast')</code>는 <code>fast</code> 이름을 <code>@InjectModel()</code> <code>default</code> 하나 <code>LanguageModel</code>를 주입합니다.</p>
<pre data-lang='typescript title="support/summaries.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/ai';
import { generateText, type LanguageModel } from 'ai';

@Injectable()
export class SummariesService {
  constructor(@InjectModel('fast') private readonly model: LanguageModel) {}

  async summarize(thread: string): Promise&lt;string&gt; {
    const { text } = await generateText({
      model: this.model,
      instructions: 'Summarize the support thread in three sentences.',
      prompt: thread,
    });
    return text;
  }
}</code></pre>
<p>모듈은 시작시 실패를 구성하지 않습니다. <code>SummariesService: @InjectModel('fats') asks for a model AiModule does not configure.</code>에 요청한 클래스를 명명하는 것은 프로바이더의 <code>LanguageModel</code>입니다. 따라서 <code>AiService</code>가 추가하는 것을 의미하지는 않습니다. 타임 아웃, 가을백 모델, 예산 또는 사용 이벤트, 그리고 AI SDK의 자신의 retries (<code>maxRetries</code>, 2 기본) 대신 정책의 대신에. <code>AiModels</code>는 <code>names()</code>, <code>has(name)</code> 및 <code>get(name)</code>과 함께 구성 된 모델을 나열합니다.</p>
<h2 id="retries-timeouts-and-fallback">Retries, timeouts 및 fallback</h2>
<p>모델 프로바이더 실패 : 그들은 너무 많이 보낼 때 429에 응답, 그들은 과부하 될 때 529, 그리고 지금 그리고 그 다음 대답에 분을. 모든 모델 호출은 <a href="#/reliability/resilience">@nestjs/resilience</a>의 정책 아래에서 실행되며 세 가지 설정에서 내장 :</p>
<ul>
<li><strong>timeout</strong>: <code>TimeoutPolicy</code>, <code>'60s'</code>, 기본으로, 시도 당: <code>generateText()</code> 및 <code>generateObject()</code>의 전체 응답까지, <code>streamText()</code>의 첫 번째 펑크까지. 이 시간 도구는 계산되지 않습니다, 모델이 그에 의해 응답했기 때문에. <code>false</code>이 꺼집니다.</li>
<li>재량: <code>RetryPolicy</code>, 옵션: 시도 (3 기본, 첫 번째 포함), 백오프 (에서 <code>'1s'</code>, doubling up to <code>'30s'</code>; jitter defaults to <code>full</code>, except with Factor: <code>1</code>, where it default to <code>none</code>) and <strong>retry</strong>If. <code>backoff.factor</code>를 <code>1</code>로 설정하여 고정 지연을 구성합니다. 프로바이더 표 재부동이 재부동이되는 것은, 408, 409, 429 및 5xx 응답 및 실패한 연결, etc로 타임아웃입니다. 헤더가 명예를 얻고, <code>backoff.maxDelay</code>가 대신 떨어지는 것에 이동하는 것보다 더 긴 요청을하는 것. 재참: false는 retries를 끕니다.</li>
<li><strong>fallback</strong>: 모델이 시도되었는데, 주문시 모델의 저장소가 실행되면, 각각의 정책. 통화는 <code>fallback: ['default']</code>, 또는 <code>fallback: false</code>, <code>fallbackIf</code> 좁음을 가진 자체를 설정합니다.</li>
</ul>
<p>사용자 정의 <code>resilience</code> 정책이 선택되지 않을 때, 통화는 <code>timeout</code> 및 <code>retry</code>을 변경할 수 있습니다. 그것은 항상 자신의 <code>fallback</code>를 설정할 수 있습니다.</p>
<pre data-lang="typescript"><code>const { text } = await this.ai.generateText({
  model: 'fast',
  prompt: email,
  timeout: '10s',
  retry: { attempts: 2, backoff: { delay: '500ms' } },
  fallback: ['default', 'backup'],
  // A request the provider refused (400) would be refused by the next one too
  fallbackIf: (error) =&gt;
    !APICallError.isInstance(error) || error.statusCode !== 400,
});</code></pre>
<p>호출의 자신의 모델은 <code>fallback</code> 다음을 가지고: <code>fallback</code> 모델의 <code>fallback</code>은하지 않습니다, 그래서 위의 두 세 번째 모델 목록에 갈 호출. <code>APICallError</code>는 <code>ai</code>에서 프로바이더의 응답을 위한 AI SDK의 오류입니다. <code>fallbackIf</code>가 말한 어떤 실패는 결코 이동하지 않습니다: 전화의 구부리, <code>generateObject()</code>의 스키마와 전화의 AI SDK의 오류는 잘못된 프롬프트와 같은 전송할 수 없습니다.</p>
<p>모든 fallback은 Nest의 <code>Logger</code>을 통해 경고로 기록되며 실패한 모델과 함께 호출이 이동하고 원인 : 오류의 클래스, HTTP 상태 및 메시지. 수정된 API 키 또는 거부된 요청은 미들 뒤에 숨길 수 없습니다. <code>The model "default" failed (APICallError, 401: Invalid API key); falling back to "backup".</code></p>
<p>chunk가 브라우저에 도달 한 경우, 또는 모델 호출의 도구가 시작되었습니다, 그것의 outcome는 최선을 다하고 있습니다: 타임 아웃, 재try 또는 fallback 그것을 대체, 그래서 대답은 두 번 전송되지 않고 도구는 두 번 실행.</p>
<p><code>abortSignal</code>은 호출에 전달 한 번에, 재try 또는 fallback없이, 그리고 호출은 신호의 이유를 거부합니다. 공유 정책을 유지하면서 통화 수준 마감을 설정하려면 <code>AbortSignal.timeout(10_000)</code>와 같은 신호를 전달하십시오. <code>@nestjs/resilience</code>에서 <code>@Timeout()</code>와 같은 탄력있는 경로 안쪽에, 경로의 시도는 모델이 동일한 방식으로 호출을 중지합니다.</p>
<h2 id="when-a-call-fails">호출이 실패 할 때</h2>
<p>모든 시도가 실패하면, 모든 모델이 시도되면, <code>AiModelError</code>과 통화 거부. <code>attempts</code>는 각 모델, 시도 및 오류 (시간이 랭크되는 시도에 대한 <code>ResilienceTimeoutError</code>)를 나열하고 <code>cause</code>는 마지막 오류입니다. 패키지의 오류가 <code>AiError</code>를 확장합니다.</p>
<table>
<thead>
<tr>
<th>오류</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>AiModelError</code></td>
<td>모든 시도는 실패, 모든 모델에 시도 : <code>attempts</code>, <code>cause</code></td>
</tr>
<tr>
<td><code>AiOutputError</code></td>
<td><code>generateObject()</code>의 대답은 JSON이 아니며, 스키마와 일치하지 않거나, <code>maxSteps</code> 이후의 모델은 여전히 도구라고합니다. <code>text</code></td>
</tr>
<tr>
<td><code>AiBudgetExceededError</code></td>
<td>통화는 다음 모델 호출 전에 예산을 보냈다 : <code>usage</code>, <code>cost</code>, <code>limit</code></td>
</tr>
<tr>
<td><code>AiConfigurationError</code></td>
<td>모델, 에이전트 기능 또는 옵션 패키지는 사용할 수 없습니다 : 시작, 또는 전화가 만든 경우, 아무것도 전송하기 전에</td>
</tr>
<tr>
<td><code>AiToolError</code></td>
<td>모델은 실패한 도구 통화에 대해 이야기합니다 : <code>toolName</code>, 에이전트 기능의 이름</td>
</tr>
</tbody></table>
<p>모델이 다른 오류로 <code>AiModelError</code>을 500, 대답하는 경로. 예외 필터는 보조가 대신 사용할 수없는 말을 할 수 있습니다 :</p>
<pre data-lang='typescript title="assistant/model-unavailable.filter"'><code>import {
  Catch,
  HttpStatus,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import { AiModelError } from '@nestjs/ai';
import type { Response } from 'express';

@Catch(AiModelError)
export class ModelUnavailableFilter implements ExceptionFilter {
  catch(_error: AiModelError, host: ArgumentsHost) {
    host
      .switchToHttp()
      .getResponse&lt;Response&gt;()
      .status(HttpStatus.SERVICE_UNAVAILABLE)
      .json({
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        message: 'The assistant is unavailable. Try again in a minute.',
      });
  }
}</code></pre>
<h2 id="policies-of-your-own">당신의 자신의 정책</h2>
<p>탄력성은 정책이나 <code>ResilienceService</code>의 사전 설정의 이름을 가지며 생성 된 재량 및 타임 아웃 정책의 장소에 있습니다. 그것은 호출을 따르다 &gt; 모델 &gt; 모듈 기본 우선; 호출 수준 정책은 모든 모델 또는 모듈 정책을 완전히 대체합니다. 선택한 정책은 낮은 프리머티 재스트 및 타임 아웃 설정을 대체합니다. 동일한 또는 더 높은 선율 수준에서 명시된 재량 또는 타임아웃은 프로바이더 요청 전에 <code>AiConfigurationError</code>를 던졌습니다. 설정으로 <code>false</code> 값 계산을 명시하십시오. 이 체크는 모델이 호출 시작: 자신의 탄력을 가진 fallback 모델은 정책을 유지하고, 통화의 재량과 타임 아웃은 그것에 적용되지 않습니다. Fallback 모델은 여전히 정책에 따라 시도되므로 차단기가 열린 모델에 전화하면 다음으로 이동합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { ResilienceModule } from '@nestjs/resilience';

@Module({
  imports: [
    ResilienceModule.forRoot({
      presets: {
        anthropic: {
          retry: { attempts: 3 },
          timeout: '30s',
          circuitBreaker: { name: 'anthropic', failureRateThreshold: 50 },
        },
      },
    }),
    AiModule.forRoot({
      isGlobal: true,
      models: {
        default: {
          model: anthropic('claude-opus-5-5'),
          resilience: 'anthropic',
          fallback: 'backup',
        },
        backup: openai('gpt-5'),
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>timeout</code>없이 사전 설정은 모델의 통화를 하나없이 나타낸다. <code>backoff</code>가 아닌 <code>retry-after</code>를 존중한다. 이러한 정책 (<code>CircuitOpenError</code>, <code>BulkheadFullError</code>)의 거부는 미화가 HTTP 경로에 503와 <code>ResilienceModule</code> 답변을 <code>@nestjs/resilience</code>의 오류에 도달하지 않는 것입니다. <code>ResilienceModule</code>을 가져 오기없이 미리 설정하면 <code>AiConfigurationError</code>과 실패합니다.</p>
<p><code>nestjs:resilience:&lt;type&gt;</code> 진단 채널 <code>@nestjs/resilience</code>의 이벤트를 게시: <code>retry</code>, <code>timeout</code> 및 <code>fallback</code>, 모델 (<code>ai:fast retry</code>, <code>ai:fast fallback</code>) 후 이름, 통화 <code>label</code> 자신의 <code>source</code> (<code>AiService</code> 하나없이 전화). 각 모델의 리트리를 로그하려면:</p>
<pre data-lang='typescript title="main.ts"'><code>import { subscribe } from 'node:diagnostics_channel';
import { Logger } from '@nestjs/common';
import type { ResilienceRetryEvent } from '@nestjs/resilience';

const logger = new Logger('Models');

subscribe('nestjs:resilience:retry', (message) =&gt; {
  const event = message as ResilienceRetryEvent;
  logger.warn(
    \`\${event.source}: attempt \${event.attempt} of \${event.policy} failed, \` +
      \`retrying in \${Math.round(event.delayMs)} ms\`,
  );
});</code></pre>
<h2 id="usage-cost-and-budgets">사용법, 비용 및 예산</h2>
<p>모든 모델은 사용 이벤트를 방출합니다. 모델의 <code>pricing</code>을 사용하면 수백만 개의 토큰 당 선택 단위로 <code>cost</code>를 동일한 단위로 제공합니다. <code>onUsage</code>는 다음과 같습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { Logger, Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

const usage = new Logger('Usage');

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: {
        // US dollars per million tokens
        default: {
          model: anthropic('claude-opus-5-5'),
          pricing: { input: 4, output: 20, cachedInput: 0.2 },
        },
      },
      onUsage: (event) =&gt;
        usage.log(
          \`\${event.label ?? 'call'} on \${event.model.name}: \` +
            \`\${event.usage.totalTokens} tokens, $\${event.cost?.toFixed(4)}\`,
        ),
    }),
  ],
})
export class AppModule {}</code></pre>
<table>
<thead>
<tr>
<th>속성</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>label</code></td>
<td>통화 <code>label</code>을 설명하고, 전화를 호출합니다.</td>
</tr>
<tr>
<td><code>model</code></td>
<td>대답 모델에 설명합니다: <code>name</code>, <code>provider</code>, <code>modelId</code>.</td>
</tr>
<tr>
<td><code>step</code>, <code>attempt</code></td>
<td>모델은 호출의 단계 (에서 0), 그리고이 모델의 시도 (에서 1)</td>
</tr>
<tr>
<td><code>fallback</code>, <code>stream</code></td>
<td>가을 모델이 답한 것, 그리고 전화가 흐른지 여부</td>
</tr>
<tr>
<td><code>usage</code></td>
<td><code>inputTokens</code> (포함되는 한 것들), <code>outputTokens</code>, <code>totalTokens</code>, <code>cachedInputTokens</code>, <code>reasoningTokens</code></td>
</tr>
<tr>
<td><code>cost</code></td>
<td><code>input</code> 토큰은 <code>input</code>에서 캐시에서 읽지 않으며 <code>cachedInput</code> (기본값 : <code>input</code>)에서 캐시 된 것, <code>output</code>의 <code>output</code> 토큰; <code>undefined</code> <code>pricing</code>없이</td>
</tr>
<tr>
<td><code>durationMs</code>, <code>finishReason</code></td>
<td>모델 통화가 얼마나 오래 걸렸고, 왜 모델이 중지되었는지</td>
</tr>
</tbody></table>
<p>호출은 모듈의 이후에 호출되는 자체 <code>onUsage</code>을 너무 취할 수 있습니다. 청취자가 기록된 것, 결코 전화를 실패하지 않습니다. 매장은 고객당 조수의 토큰을 미터로 잽니다:</p>
<pre data-lang="typescript"><code>const { text } = await this.ai.generateText({
  label: 'assistant',
  prompt: question,
  onUsage: (event) =&gt;
    this.metering.record(customerId, event.usage.totalTokens, event.cost),
});</code></pre>
<p><code>budget</code>은 하나의 통화를 제한합니다. <code>maxTokens</code> 및 <code>maxCost</code>는 모든 모델 통화에 있습니다. 도구는 여러 가지를 사용하며 <code>budget</code>은 각 것 전에 검사됩니다. 다음 모델 호출 전에, <code>AiBudgetExceededError</code>와 함께, <code>usage</code>, <code>cost</code> 및 <code>limit</code>을 사용 한 통화. 체크는 모델 콜 반도를 중지 할 수 없습니다, 그래서 마지막은 <code>budget</code>에 전화를 취할 수 있습니다. <code>pricing</code> 개가없는 모델은 무료입니다. <code>defaults.budget</code>는 <code>budget</code>을 각 통화로 적용합니다:</p>
<pre data-lang="typescript"><code>const { object } = await this.ai.generateObject({
  model: 'fast',
  schema: Triage,
  prompt: email,
  tools: ['find-order'],
  budget: { maxTokens: 20_000, maxCost: 0.01 },
});</code></pre>
<blockquote>
<p><code>@nestjs/observe</code> 0.3.20 이후, <a href="#/observability/overview">NestJS Observe</a>는 모든 모델의 모델과 토큰을 출력하여, AI SDK 호출을 위해 사용하는 것과 같이, <a href="#/observability/sdk#model-calls">모델 통화</a>를 볼 수 있습니다. <code>'openai/gpt-5'</code>와 같은 게이트웨이 ID에 의해 지명 된 모델은 AI Gateway의 호스트를 통해 호출됩니다, <code>ai-gateway.vercel.sh</code> : 그 전화를 읽을 수있는 Observe에 <code>outgoing.llm.hosts</code>에 추가.</p>
</blockquote>
`,
  en: `<p>Every model call runs under a timeout, retries and fallback models, built from the settings of the call, of its model and of the module, and reports the tokens it used and what they cost.</p>
<h2 id="model-settings">Model settings</h2>
<p>A model in <code>forRoot({ models })</code> is a <code>LanguageModel</code> from a provider package, or a definition with the <code>LanguageModel</code> as its <code>model</code> and settings of its own. The store's Claude models have their prices, and the default one a fallback from another provider:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: {
        default: {
          model: anthropic('claude-opus-5-5'),
          pricing: { input: 4, output: 20, cachedInput: 0.2 },
          maxOutputTokens: 4_000,
          fallback: 'backup',
        },
        fast: {
          model: anthropic('claude-haiku-5-5'),
          pricing: { input: 0.1, output: 0.5 },
          timeout: '15s',
        },
        backup: openai('gpt-5'),
      },
      defaults: { timeout: '45s', maxOutputTokens: 1_000 },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Each setting resolves independently: the call, then the model's definition, then the module's <code>defaults</code>. A call to <code>default</code> above is sent <code>maxOutputTokens: 4000</code>, and one to <code>fast</code> or <code>backup</code> <code>maxOutputTokens: 1000</code>; a call that sets <code>maxOutputTokens: 200</code> sends that, whichever model answers it. <code>fast</code> gives an attempt 15 seconds, the others 45.</p>
<table>
<thead>
<tr>
<th>Settings</th>
<th>Set on</th>
</tr>
</thead>
<tbody><tr>
<td><code>timeout</code>, <code>retry</code>, <code>resilience</code></td>
<td>The call, the model, <code>defaults</code></td>
</tr>
<tr>
<td><code>maxOutputTokens</code>, <code>temperature</code>, <code>providerOptions</code>, <code>headers</code></td>
<td>The call, the model, <code>defaults</code></td>
</tr>
<tr>
<td><code>maxSteps</code>, <code>budget</code></td>
<td>The call, <code>defaults</code></td>
</tr>
<tr>
<td><code>fallback</code></td>
<td>The call, the model</td>
</tr>
<tr>
<td><code>pricing</code></td>
<td>The model</td>
</tr>
<tr>
<td><code>onUsage</code></td>
<td>The call, and the module: both are called</td>
</tr>
<tr>
<td><code>topP</code>, <code>topK</code>, <code>seed</code>, <code>stopSequences</code>, <code>presencePenalty</code>, <code>frequencyPenalty</code>, <code>toolChoice</code>, <code>fallbackIf</code>, <code>abortSignal</code></td>
<td>The call</td>
</tr>
</tbody></table>
<p><code>providerOptions</code> are the provider package's own options, keyed by the provider's name, and <code>headers</code> are HTTP headers sent with each request to the provider.</p>
<p>In <code>models</code>, a model can also be a model id string such as <code>'openai/gpt-5'</code>, which the AI SDK sends through the <a href="https://vercel.com/docs/ai-gateway">AI Gateway</a>. In a call, a string is always the name of one of the module's models. A call can also take a <code>LanguageModel</code> as its <code>model</code>, or in its <code>fallback</code>: it has no settings of its own, and the result's <code>model.name</code> is <code>undefined</code>.</p>
<h2 id="calling-the-ai-sdk-yourself">Calling the AI SDK yourself</h2>
<p>To call the AI SDK yourself, inject the model. <code>@InjectModel('fast')</code> injects the <code>LanguageModel</code> that <code>fast</code> names, and <code>@InjectModel()</code> the <code>default</code> one:</p>
<pre data-lang='typescript title="support/summaries.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/ai';
import { generateText, type LanguageModel } from 'ai';

@Injectable()
export class SummariesService {
  constructor(@InjectModel('fast') private readonly model: LanguageModel) {}

  async summarize(thread: string): Promise&lt;string&gt; {
    const { text } = await generateText({
      model: this.model,
      instructions: 'Summarize the support thread in three sentences.',
      prompt: thread,
    });
    return text;
  }
}</code></pre>
<p>A name the module doesn't configure fails at startup, naming the class that asked for it: <code>SummariesService: @InjectModel('fats') asks for a model AiModule does not configure.</code> The model is the provider's <code>LanguageModel</code> as it is, so a call made with it gets none of what <code>AiService</code> adds: no timeouts, fallback models, budgets or usage events, and the AI SDK's own retries (<code>maxRetries</code>, 2 by default) instead of the policies below. <code>AiModels</code> lists the configured models, with <code>names()</code>, <code>has(name)</code> and <code>get(name)</code>.</p>
<h2 id="retries-timeouts-and-fallback">Retries, timeouts and fallback</h2>
<p>Model providers fail: they answer 429 when you send too much, 529 when they are overloaded, and now and then take a minute to answer. Every model call runs under the policies of <a href="#/reliability/resilience"><code>@nestjs/resilience</code></a>, built from three settings:</p>
<ul>
<li><strong><code>timeout</code></strong>: a <code>TimeoutPolicy</code>, <code>'60s'</code> by default, per attempt: until the whole answer for <code>generateText()</code> and <code>generateObject()</code>, until the first chunk for <code>streamText()</code>. The time tools take doesn't count, since the model has answered by then. <code>false</code> turns it off.</li>
<li><strong><code>retry</code></strong>: a <code>RetryPolicy</code>, with its options: <code>attempts</code> (3 by default, the first included), <code>backoff</code> (from <code>'1s'</code>, doubling up to <code>'30s'</code>; jitter defaults to <code>full</code>, except with <code>factor: 1</code>, where it defaults to <code>none</code>) and <code>retryIf</code>. Set <code>backoff.factor</code> to <code>1</code> to configure a fixed delay. What the provider marks retryable is retried, 408, 409, 429 and 5xx responses and failed connections, and so are timeouts. A <code>retry-after</code> header is honored, and one that asks for longer than <code>backoff.maxDelay</code> moves on to the fallback instead. <code>retry: false</code> turns retries off.</li>
<li><strong><code>fallback</code></strong>: the models tried, in order, once the model's retries have run out, each under its own policies. A call sets its own with <code>fallback: ['default']</code>, or none with <code>fallback: false</code>, and <code>fallbackIf</code> narrows which failures move on.</li>
</ul>
<p>When no custom <code>resilience</code> policy is selected, a call can change its <code>timeout</code> and <code>retry</code>; it can always set its own <code>fallback</code>:</p>
<pre data-lang="typescript"><code>const { text } = await this.ai.generateText({
  model: 'fast',
  prompt: email,
  timeout: '10s',
  retry: { attempts: 2, backoff: { delay: '500ms' } },
  fallback: ['default', 'backup'],
  // A request the provider refused (400) would be refused by the next one too
  fallbackIf: (error) =&gt;
    !APICallError.isInstance(error) || error.statusCode !== 400,
});</code></pre>
<p>Only the call's own model has its <code>fallback</code> followed: a fallback model's <code>fallback</code> isn't, so a call that should go on to a third model lists both, as above. <code>APICallError</code> is the AI SDK's error for a provider's response, from <code>ai</code>. Some failures never move on, whatever <code>fallbackIf</code> says: the call's abort, an answer that doesn't match the schema of <code>generateObject()</code>, and the AI SDK's errors for a call it can't send, such as an invalid prompt.</p>
<p>Every fallback is logged as a warning through Nest's <code>Logger</code>, with the model that failed, the model the call moves on to, and the cause: the error's class, its HTTP status and its message. A revoked API key or a refused request can't hide behind a fallback that works: <code>The model "default" failed (APICallError, 401: Invalid API key); falling back to "backup".</code></p>
<p>Once a chunk has reached the browser, or the tools of a model call have started, its outcome is committed: no timeout, retry or fallback replaces it, so no answer is sent twice and no tool runs twice.</p>
<p>An <code>abortSignal</code> passed to the call cancels it at once, without a retry or a fallback, and the call rejects with the signal's reason. To set a call-level deadline while retaining a shared policy, pass a signal such as <code>AbortSignal.timeout(10_000)</code>. Inside a resilient route, such as one with <code>@Timeout()</code> from <code>@nestjs/resilience</code>, the route's attempt stops the model calls it makes in the same way.</p>
<h2 id="when-a-call-fails">When a call fails</h2>
<p>When every attempt fails, on every model tried, the call rejects with <code>AiModelError</code>. Its <code>attempts</code> list each model, attempt and error (a <code>ResilienceTimeoutError</code> for an attempt that ran out of time), and its <code>cause</code> is the last error. The package's errors extend <code>AiError</code>:</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>AiModelError</code></td>
<td>Every attempt failed, on every model tried: <code>attempts</code>, <code>cause</code></td>
</tr>
<tr>
<td><code>AiOutputError</code></td>
<td><code>generateObject()</code>'s answer isn't JSON or doesn't match the schema, or the model still called tools after <code>maxSteps</code>: <code>text</code></td>
</tr>
<tr>
<td><code>AiBudgetExceededError</code></td>
<td>The call has spent its budget, before its next model call: <code>usage</code>, <code>cost</code>, <code>limit</code></td>
</tr>
<tr>
<td><code>AiConfigurationError</code></td>
<td>A model, an agent function or an option the package can't use: at startup, or when the call is made, before anything is sent</td>
</tr>
<tr>
<td><code>AiToolError</code></td>
<td>What the model is told about a tool call that failed: <code>toolName</code>, the agent function's name</td>
</tr>
</tbody></table>
<p>A route that calls a model answers an <code>AiModelError</code> with 500, as any other error. An exception filter can say the assistant is unavailable instead:</p>
<pre data-lang='typescript title="assistant/model-unavailable.filter"'><code>import {
  Catch,
  HttpStatus,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import { AiModelError } from '@nestjs/ai';
import type { Response } from 'express';

@Catch(AiModelError)
export class ModelUnavailableFilter implements ExceptionFilter {
  catch(_error: AiModelError, host: ArgumentsHost) {
    host
      .switchToHttp()
      .getResponse&lt;Response&gt;()
      .status(HttpStatus.SERVICE_UNAVAILABLE)
      .json({
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        message: 'The assistant is unavailable. Try again in a minute.',
      });
  }
}</code></pre>
<h2 id="policies-of-your-own">Policies of your own</h2>
<p><code>resilience</code> takes a policy, or the name of a preset of <code>ResilienceService</code>, in place of generated <code>retry</code> and <code>timeout</code> policies. It follows the call &gt; model &gt; module <code>defaults</code> precedence; a call-level policy replaces any model or module policy entirely. The selected policy replaces lower-priority <code>retry</code> and <code>timeout</code> settings. An explicit <code>retry</code> or <code>timeout</code> at the same or a higher-priority level throws <code>AiConfigurationError</code> before a provider request; explicit <code>false</code> values count as settings too. This check covers the model the call starts with: a fallback model with its own <code>resilience</code> keeps that policy, and the call's <code>retry</code> and <code>timeout</code> don't apply to it. Fallback models are still tried around the policy, so a call to a model whose breaker is open goes on to the next one:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { ResilienceModule } from '@nestjs/resilience';

@Module({
  imports: [
    ResilienceModule.forRoot({
      presets: {
        anthropic: {
          retry: { attempts: 3 },
          timeout: '30s',
          circuitBreaker: { name: 'anthropic', failureRateThreshold: 50 },
        },
      },
    }),
    AiModule.forRoot({
      isGlobal: true,
      models: {
        default: {
          model: anthropic('claude-opus-5-5'),
          resilience: 'anthropic',
          fallback: 'backup',
        },
        backup: openai('gpt-5'),
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>A preset without a <code>timeout</code> leaves the model's calls without one, and its retries honor <code>retry-after</code> only if its <code>backoff</code> does. A rejection of such a policy (<code>CircuitOpenError</code>, <code>BulkheadFullError</code>) that no fallback takes reaches the caller as it is: an error of <code>@nestjs/resilience</code>, which <code>ResilienceModule</code> answers with 503 on an HTTP route. Naming a preset without importing <code>ResilienceModule</code> fails with an <code>AiConfigurationError</code>.</p>
<p>The policies publish the events of <code>@nestjs/resilience</code> on the <code>nestjs:resilience:&lt;type&gt;</code> diagnostics channels: <code>retry</code>, <code>timeout</code> and <code>fallback</code>, named after the model (<code>ai:fast retry</code>, <code>ai:fast fallback</code>), with the call's <code>label</code> as their <code>source</code> (<code>AiService</code> for a call without one). To log the retries of every model call:</p>
<pre data-lang='typescript title="main.ts"'><code>import { subscribe } from 'node:diagnostics_channel';
import { Logger } from '@nestjs/common';
import type { ResilienceRetryEvent } from '@nestjs/resilience';

const logger = new Logger('Models');

subscribe('nestjs:resilience:retry', (message) =&gt; {
  const event = message as ResilienceRetryEvent;
  logger.warn(
    \`\${event.source}: attempt \${event.attempt} of \${event.policy} failed, \` +
      \`retrying in \${Math.round(event.delayMs)} ms\`,
  );
});</code></pre>
<h2 id="usage-cost-and-budgets">Usage, cost and budgets</h2>
<p>Every model call that answers emits a usage event. With a model's <code>pricing</code>, in a unit of your choice per million tokens, it also has a <code>cost</code>, in the same unit. <code>onUsage</code> receives them:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { Logger, Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

const usage = new Logger('Usage');

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: {
        // US dollars per million tokens
        default: {
          model: anthropic('claude-opus-5-5'),
          pricing: { input: 4, output: 20, cachedInput: 0.2 },
        },
      },
      onUsage: (event) =&gt;
        usage.log(
          \`\${event.label ?? 'call'} on \${event.model.name}: \` +
            \`\${event.usage.totalTokens} tokens, $\${event.cost?.toFixed(4)}\`,
        ),
    }),
  ],
})
export class AppModule {}</code></pre>
<table>
<thead>
<tr>
<th>Property</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>label</code></td>
<td>The call's <code>label</code>, to tell calls apart</td>
</tr>
<tr>
<td><code>model</code></td>
<td>The model that answered: <code>name</code>, <code>provider</code>, <code>modelId</code></td>
</tr>
<tr>
<td><code>step</code>, <code>attempt</code></td>
<td>The model call's step in the call (from 0), and the attempt of this model for it (from 1)</td>
</tr>
<tr>
<td><code>fallback</code>, <code>stream</code></td>
<td>Whether a fallback model answered, and whether the call was streamed</td>
</tr>
<tr>
<td><code>usage</code></td>
<td><code>inputTokens</code> (cached ones included), <code>outputTokens</code>, <code>totalTokens</code>, <code>cachedInputTokens</code>, <code>reasoningTokens</code></td>
</tr>
<tr>
<td><code>cost</code></td>
<td>The input tokens not read from the cache at <code>input</code>, the cached ones at <code>cachedInput</code> (default: <code>input</code>), and the output tokens at <code>output</code>; <code>undefined</code> without <code>pricing</code></td>
</tr>
<tr>
<td><code>durationMs</code>, <code>finishReason</code></td>
<td>How long the model call took, and why the model stopped</td>
</tr>
</tbody></table>
<p>A call can take its own <code>onUsage</code> too, which is called after the module's. What a listener throws is logged, and never fails the call. The store meters the assistant's tokens per customer:</p>
<pre data-lang="typescript"><code>const { text } = await this.ai.generateText({
  label: 'assistant',
  prompt: question,
  onUsage: (event) =&gt;
    this.metering.record(customerId, event.usage.totalTokens, event.cost),
});</code></pre>
<p>A <code>budget</code> limits one call: <code>maxTokens</code> and <code>maxCost</code>, over all its model calls. A call that uses tools makes several, and the budget is checked before each one: a call that has spent it rejects, before its next model call, with <code>AiBudgetExceededError</code>, which carries what was spent (<code>usage</code>, <code>cost</code>) and the <code>limit</code>. The check can't stop a model call halfway, so the last one can take a call over its budget. A model without <code>pricing</code> counts as free. <code>defaults.budget</code> applies a budget to every call:</p>
<pre data-lang="typescript"><code>const { object } = await this.ai.generateObject({
  model: 'fast',
  schema: Triage,
  prompt: email,
  tools: ['find-order'],
  budget: { maxTokens: 20_000, maxCost: 0.01 },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Since <code>@nestjs/observe</code> 0.3.20, <a href="#/observability/overview">NestJS Observe</a> records the model and the tokens of every model call on its outbound span, as it does for any AI SDK call: see <a href="#/observability/sdk#model-calls">Model calls</a>. A model named by a gateway id, such as <code>'openai/gpt-5'</code>, is called through the AI Gateway's host, <code>ai-gateway.vercel.sh</code>: add it to <code>outgoing.llm.hosts</code> for Observe to read those calls too.</p>
</blockquote>
`
})
