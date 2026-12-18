registerDocument("/ai/embeddings", {
  ko: `<p>임베딩 모델은 벡터로 텍스트를 회전하므로 애플리케이션은 그들이 의미하는 것에 의해 텍스트를 비교할 수 있습니다. <code>AiService</code> 통화는 이름에 의해 등록 된 모델, 타임 아웃, retries 및 사용 이벤트, 그것은 언어 모델을 호출.</p>
<p>"my cat won't eat"에 대한 상점 검색의 고객, 검색은 아무것도 찾을 수 없습니다 : 아니 제품 말한다, 그리고 그들이 원하는 하나는 "Goury eaters에 대한 게놈 식욕 지원"입니다. 벡터와 비교해 두 개의 가 닫습니다. 매장은 제품을 한 번에 설명하고, 제품에 벡터를 유지하고, 각 검색을 포함하여.</p>
<p>패키지는 벡터에서 중지합니다. 애플리케이션은 <code>pgvector</code> 또는 벡터 데이터베이스에서 PostgreSQL에서 저장하고 필요한 경우 긴 문서로 분할합니다.</p>
<h2 id="register-the-models">모델을 등록합니다.</h2>
<p><code>models</code>를 엠베드링하면 <code>embeddingModels</code>, <code>models</code> 옆에 있는 자신의 레지스트리가 있습니다. 이 가게는 OpenAI에서 제공되며, 프로바이더 패키지를 통해:</p>
<pre data-lang="bash"><code>$ npm i --save @ai-sdk/openai</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { CatalogModule } from './catalog/catalog.module.js';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: { default: anthropic('claude-opus-5-5') },
      embeddingModels: {
        default: openai.embeddingModel('text-embedding-3-small'),
      },
    }),
    CatalogModule,
  ],
})
export class AppModule {}</code></pre>
<p>embedding <code>model</code>은 프로바이더 패키지가 반환되는 것을, 위와 같거나, <code>model</code>과 그 자체의 설정으로 정의하는 것입니다. <code>'openai/text-embedding-3-small'</code>와 같은 <code>model</code> id 문자열은 <code>models</code>에 있는 것처럼 <a href="https://vercel.com/docs/ai-gateway">AI Gateway</a>를 통해 전송됩니다. <a href="#/ai/embeddings#embedding-settings">↗ settings of its own</a></p>
<p>모델이 <code>default</code>을 사용하지 않는 것을 호출하고, 등록 된 첫 번째 모델은 그 자리에서 결코 선택되지 않습니다. 두 개의 레지스트리는 이름을 공유하지 않습니다 : <code>default</code> 위는 <code>generateText()</code> 및 <code>embed()</code>에 대한 또 다른 하나의 모델입니다. <code>models</code>를 나타낸 유일한 애플리케이션은 시작에서 실패한 모델이 없습니다.</p>
<h2 id="calling-an-embedding-model">embedding 모델을 호출합니다.</h2>
<p><code>embed()</code>은 하나의 텍스트를 포함, <code>embedMany()</code>는 그 목록 :</p>
<pre data-lang='typescript title="catalog/search.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import { ProductsRepository, type Product } from './products.repository.js';

@Injectable()
export class SearchService {
  constructor(
    private readonly ai: AiService,
    private readonly products: ProductsRepository,
  ) {}

  async index(products: Product[]): Promise&lt;void&gt; {
    const { embeddings } = await this.ai.embedMany({
      label: 'index-products',
      values: products.map((product) =&gt; product.description),
    });
    await this.products.saveEmbeddings(products, embeddings);
  }

  async search(query: string): Promise&lt;Product[]&gt; {
    const { embedding } = await this.ai.embed({
      label: 'search-products',
      value: query,
    });
    return this.products.findNearest(embedding, 10);
  }
}</code></pre>
<p><code>model</code> 이름은 <code>embeddingModels</code>, <code>default</code>의 이름을 남을 때, <code>label</code>는 사용 이벤트에 통화를 이름을 붙이고 그 정책의 행사에서. 통화는 <code>EmbeddingModel</code>를 <code>model</code>으로 가져갈 수 있습니다. 자체의 설정이 없으므로 <code>model.name</code>는 <code>undefined</code>입니다. 결과는 벡터보다 더 많은 것을 가지고 있습니다: <a href="#/ai/embeddings#usage-and-cost">↗ usage events</a></p>
<table>
<thead>
<tr>
<th>속성</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>embedding</code>, <code>embeddings</code></td>
<td><code>embed()</code>의 벡터, <code>embedMany()</code>의 벡터, <code>values</code>의 순서</td>
</tr>
<tr>
<td><code>value</code>, <code>values</code></td>
<td>임베디드의 텍스트</td>
</tr>
<tr>
<td><code>usage</code></td>
<td><code>tokens</code> 프로바이더는, 그것의 요구에 요약된: <code>tokens</code></td>
</tr>
<tr>
<td><code>cost</code></td>
<td><code>pricing</code> 모델에 대한 통화 비용, 어떤 모델</td>
</tr>
<tr>
<td><code>attempts</code></td>
<td>프로바이더는 전화를, 포함되는 retries 요구합니다</td>
</tr>
<tr>
<td><code>model</code></td>
<td>대답하는 모델: <code>name</code>, <code>provider</code> 및 <code>modelId</code></td>
</tr>
<tr>
<td><code>warnings</code>, <code>providerMetadata</code></td>
<td>그 답변에 추가 된 프로바이더</td>
</tr>
<tr>
<td><code>response</code>, <code>responses</code></td>
<td>프로바이더의 <code>embed()</code>에 HTTP 응답, 그리고 <code>embedMany()</code>의 각 요청에 대한 하나</td>
</tr>
</tbody></table>
<p>문자열이 아닌 값, 또는 모듈이 구성되지 않는 모델은 <code>AiConfigurationError</code>로 전송되기 전에 거부됩니다.</p>
<p>메모리에서 두 개의 벡터를 비교하려면 <code>cosineSimilarity()</code>에서 <code>ai</code>가 가져와 -1에서 1까지의 번호를 답변합니다. 몇 백 개의 텍스트를 넘어 데이터베이스가 가장 가까운 것을 발견 할 수 있습니다. 색인.</p>
<h2 id="embedding-settings">Embedding 설정</h2>
<p>정의는 자체의 모델 설정을 제공합니다, <code>embeddingDefaults</code>은 모든 embedding 호출에 설정을 적용합니다. 각 설정은 독립적으로 해결합니다. 호출, 그 모델의 정의, 그 다음 <code>embeddingDefaults</code> :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      embeddingModels: {
        default: openai.embeddingModel('text-embedding-3-small'),
        documents: {
          model: openai.embeddingModel('text-embedding-3-large'),
          providerOptions: { openai: { dimensions: 1024 } },
          maxParallelCalls: 2,
        },
      },
      embeddingDefaults: { timeout: '30s', retry: { attempts: 5 } },
    }),
  ],
})
export class AppModule {}</code></pre>
<table>
<thead>
<tr>
<th>Settings</th>
<th>설정</th>
</tr>
</thead>
<tbody><tr>
<td><code>timeout</code>, <code>retry</code>, <code>resilience</code></td>
<td>호출, 모델, <code>embeddingDefaults</code></td>
</tr>
<tr>
<td><code>maxParallelCalls</code>, <code>providerOptions</code>, <code>headers</code></td>
<td>호출, 모델, <code>embeddingDefaults</code></td>
</tr>
<tr>
<td><code>pricing</code></td>
<td>모델에</td>
</tr>
<tr>
<td><code>onEmbeddingUsage</code></td>
<td>호출과 모듈을 설명합니다. 둘 다 호출됩니다.</td>
</tr>
<tr>
<td><code>abortSignal</code>, <code>label</code></td>
<td>전화 번호</td>
</tr>
</tbody></table>
<p>모듈의 <code>defaults</code>은 언어 모델에 대한 것이며, 그 중에는 임의 통화에 도달하지 않습니다. 그들의 시간, 그들의 머리 또는 프로바이더 옵션. <code>budget</code> 및 <code>fallback</code>는 언어 모델의 설정만 있습니다.</p>
<p><code>providerOptions</code>은 프로바이더의 이름에 의해 키가 주어진 프로바이더 패키지의 자신의 옵션이며, <code>headers</code>는 HTTP <code>headers</code>는 각 요청으로 프로바이더에게 보내집니다. 벡터의 치수는 <code>documents</code>가 위와 같이 선택해주는 모델에 대한 옵션입니다.</p>
<h2 id="batches">배트 체</h2>
<p><code>embedMany()</code>은 <code>values</code>만큼 많이 걸립니다. AI SDK는 프로바이더가 허용하고 그 중 <code>maxParallelCalls</code>를 보낼 수 있도록 각 <code>values</code>로 제공된 프로바이더 요청으로 분할합니다. 기본적으로 4개 또는 평행한 통화를 취할 수 없는 모델에 한 번에 한 번에. 어느 쪽이 먼저 답변을 요청, <code>embeddings</code>는 <code>values</code>의 순서를 유지.</p>
<h2 id="retries-timeouts-and-cancellation">Retries, timeouts 및 취소</h2>
<p>모든 프로바이더 요청은 <a href="#/reliability/resilience">@nestjs/resilience</a>의 정책에서 실행되며, 같은 설정에서 언어 모델의: <code>timeout</code>, <code>'60s'</code> 기본, <code>retry</code>, 3 기본적으로 시도, 프로바이더가 재발행 및 타임 아웃을 retries, <code>retry-after</code> 헤더를 존중합니다. <a href="#/ai/models#retries-timeouts-and-fallback">↗ a language model's</a></p>
<p>그들은 각 요청에 적용, 전체 통화에하지. <code>timeout</code>은 얼마나 오래 걸리는지, 그래서 20,000 값과 통화는 필요에 따라 실행할 수 있으며, 실패가 혼자 다시 전송하지 않고 실패한 요청.</p>
<p>요청이 <code>attempts</code>에서 실행되면 <a href="#/ai/models#when-a-call-fails">AiModelError</a>과 통화 거부, <code>attempts</code>는 요청의이며, 여전히 실행되는 요청은 낙관됩니다. <code>embedMany()</code>는 모든 벡터 또는 아무도를 반환하므로 완료된 요청이 사라집니다. 큰 작업의 진행을 유지하기 위해 그룹에 보내고 각 작업을 저장하거나 워크플로의 단계 : <a href="#/reliability/workflows">↗ workflow</a></p>
<pre data-lang="typescript"><code>const GROUP_SIZE = 500;

for (let start = 0; start &lt; products.length; start += GROUP_SIZE) {
  await this.search.index(products.slice(start, start + GROUP_SIZE));
}</code></pre>
<p><code>abortSignal</code>은 호출에 전달하여 비행 및 재발의 백오프에 대한 요청을 취소하고 신호의 이유와 통화 거부합니다. <code>timeout</code>가 하나의 요청을 다루기 때문에, 전체 통화를 마감일을주는 방법은 다음과 같습니다.</p>
<pre data-lang="typescript"><code>const { embeddings } = await this.ai.embedMany({
  values: descriptions,
  abortSignal: AbortSignal.timeout(300_000),
});</code></pre>
<p><code>@nestjs/resilience</code>에서 <code>@Timeout()</code>과 같은 탄력있는 경로 안쪽에, 경로의 시도는 같은 방법으로 요청을 중지합니다.</p>
<p>embedding 호출은 fallback 모델이 없습니다. 다른 모델의 벡터는 비교할 수 없습니다, 그들은 같은 크기가있을 때, 그래서 하나의 모델과 쓴 검색 인덱스는 다른과 읽을 수 없습니다.</p>
<h2 id="policies-of-your-own">당신의 자신의 정책</h2>
<p><code>resilience</code>은 정책이나 <code>ResilienceService</code>의 사전 설정의 이름을 취하며, <code>retry</code> 및 <code>timeout</code>의 위치는 언어 모델에 따라 다릅니다. 각 프로바이더 요청의 주위에 실행, 그래서 아웃바운드 속도 제한 또는 벌크 헤드는 요청을 계산, 모든 통화를 공유. 상점은 프로바이더에 그것의 할당량 내의 요구에 지킵니다: <a href="#/ai/models#policies-of-your-own">↗ for a language model</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { ResilienceModule } from '@nestjs/resilience';

@Module({
  imports: [
    ResilienceModule.forRoot({
      presets: {
        embeddings: {
          retry: { attempts: 3 },
          timeout: '30s',
          outboundRateLimit: { limit: 3_000, interval: '1m', maxWait: '1m' },
        },
      },
    }),
    AiModule.forRoot({
      isGlobal: true,
      embeddingModels: {
        default: {
          model: openai.embeddingModel('text-embedding-3-small'),
          resilience: 'embeddings',
        },
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>그런 정책 방을 요청할 때 기다리십시오. 토큰이 <code>OutboundRateLimitError</code>과 전체 통화를 한 번 주입하지 않는 요청은 <code>maxWait</code>를 기다렸다. 이는 기본적으로 0이며, 대량 헤드가 <code>maxQueue</code>를 붙일 경우 <code>BulkheadFullError</code>로 전체 벌크 헤드를 거부하는 것을 발견하는 것입니다.</p>
<p>정책은 <code>nestjs:resilience:&lt;type&gt;</code> 진단 채널에서 <code>@nestjs/resilience</code>의 이벤트를 게시, 모델 후 이름 (<code>ai:embedding:default retry</code>), 호출의 <code>label</code> 자신의 <code>source</code>로.</p>
<h2 id="usage-and-cost">사용법과 비용</h2>
<p>토큰으로 하나의 사용 이벤트를 방출하는 호출은, 그 요청이 보고된 토큰으로. 모델의 <code>pricing</code>로, 선택 단위에 백만 개의 입력 토큰 당 가격은 동일한 단위에서 <code>cost</code>를 가지고 있습니다. <code>onEmbeddingUsage</code>는 그들을받습니다 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { openai } from '@ai-sdk/openai';
import { Logger, Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

const usage = new Logger('Embeddings');

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      embeddingModels: {
        default: {
          model: openai.embeddingModel('text-embedding-3-small'),
          // Your provider's price, per million input tokens
          pricing: { input: 0.02 },
        },
      },
      onEmbeddingUsage: (event) =&gt;
        usage.log(
          \`\${event.label ?? 'call'}: \${event.inputCount} values, \` +
            \`\${event.usage.tokens} tokens, $\${event.cost?.toFixed(6)}\`,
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
<td><code>operation</code></td>
<td><code>'embed'</code> 또는 <code>'embedMany'</code></td>
</tr>
<tr>
<td><code>label</code></td>
<td>통화 <code>label</code>을 설명하고, 전화를 호출합니다.</td>
</tr>
<tr>
<td><code>model</code></td>
<td>대답 모델에 설명합니다: <code>name</code>, <code>provider</code>, <code>modelId</code>.</td>
</tr>
<tr>
<td><code>inputCount</code></td>
<td>호출이 포함된 몇 가지 값</td>
</tr>
<tr>
<td><code>usage</code></td>
<td><code>tokens</code> 프로바이더가보고 된 설명 : <code>tokens</code>.</td>
</tr>
<tr>
<td><code>attempts</code></td>
<td>프로바이더는 전화를, 포함되는 retries 요구합니다</td>
</tr>
<tr>
<td><code>durationMs</code></td>
<td>얼마나 전화가 걸렸다, 그것의 retries와 backoff</td>
</tr>
<tr>
<td><code>cost</code></td>
<td><code>pricing.input</code>에서 토큰을 설명합니다. <code>undefined</code>는 <code>pricing</code>없이.</td>
</tr>
</tbody></table>
<p>호출은 모듈의 이후에 호출되는 자체 <code>onEmbeddingUsage</code>을 너무 취할 수 있습니다. <code>onUsage</code>는 언어 모델에 대한, 그리고 호출되지 않습니다. 청취자가 기록된 것, 결코 전화를 실패하지 않습니다. 이 이벤트는 텍스트와 벡터를 운반하므로 로그인에 안전합니다.</p>
<p>이 이벤트는 청구가 아닌 ledger: 프로바이더는 요청을 청구 할 수 있습니다. 때때로, 그리고 실패는 아무것도 방출하지 않는 전화, 심지어 요청을 완료.</p>
<h2 id="calling-the-ai-sdk-yourself">AI SDK를 직접 호출하는 설명입니다.</h2>
<p>AI SDK를 직접 호출하려면 모델을 주입합니다. <code>@InjectEmbeddingModel('documents')</code>는 <code>documents</code> 이름을 <code>@InjectEmbeddingModel()</code> <code>default</code> 하나 <code>EmbeddingModel</code>를 주입합니다.</p>
<pre data-lang='typescript title="catalog/documents.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectEmbeddingModel } from '@nestjs/ai';
import { embed, type EmbeddingModel } from 'ai';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectEmbeddingModel('documents')
    private readonly model: EmbeddingModel,
  ) {}

  async vectorOf(text: string): Promise&lt;number[]&gt; {
    const { embedding } = await embed({ model: this.model, value: text });
    return embedding;
  }
}</code></pre>
<p>모듈은 시작시에 실패를 구성하지 않습니다. 요청한 클래스를 이름을 지정합니다. 이 모델은 프로바이더의 <code>EmbeddingModel</code>입니다, 그래서 <code>AiService</code>가 추가하는 것의 아무도를 얻을 호출: 정책 또는 사용 이벤트 없음, 그리고 AI SDK의 자체 retries (<code>maxRetries</code>, 2 기본적으로). <code>AiEmbeddingModels</code>는 <code>names()</code>, <code>has(name)</code> 및 <code>get(name)</code>과 함께 구성 된 모델을 나열합니다.</p>
<p><code>forRootAsync()</code>에서, 그 공장은 <code>embeddingModels</code>를 반환하는 모델로 반환하고 <code>@InjectEmbeddingModel()</code>는 <code>@InjectModel()</code>가 필요한 경우: 모듈이 정의된 후 클래스는 최상위에서 <code>embeddingModelNames</code>의 이름을 지정한다. <a href="#/ai/overview#async-configuration">↗ @InjectModel() does</a></p>
<blockquote>
<p><strong>Hint</strong> Testing은 <code>FakeEmbeddingModel</code>, 프로바이더에게 전화하는 <a href="#/ai/testing#testing-embeddings">테스트</a>를위한 embedding 모델을 설명합니다.</p>
</blockquote>
`,
  en: `<p>An embedding model turns a text into a vector, so that an application can compare texts by what they mean: <code>AiService</code> calls embedding models registered by name, with timeouts, retries and usage events, as it calls language models.</p>
<p>A customer of the store searches for "my cat won't eat", and the search finds nothing: no product says that, and the one they want is a "gentle appetite support for picky eaters". Compared as vectors, the two are close. The store embeds the descriptions of its products once, keeps the vectors next to the products, and embeds each search as it comes in.</p>
<p>The package stops at the vectors. Your application stores them, in PostgreSQL with <code>pgvector</code> or in a vector database, and splits long documents into chunks if it needs to.</p>
<h2 id="register-the-models">Register the models</h2>
<p>Embedding models have a registry of their own, <code>embeddingModels</code>, next to <code>models</code>. The store's come from OpenAI, through its provider package:</p>
<pre data-lang="bash"><code>$ npm i --save @ai-sdk/openai</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { CatalogModule } from './catalog/catalog.module.js';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      models: { default: anthropic('claude-opus-5-5') },
      embeddingModels: {
        default: openai.embeddingModel('text-embedding-3-small'),
      },
    }),
    CatalogModule,
  ],
})
export class AppModule {}</code></pre>
<p>An embedding model is what a provider package returns, as above, or a definition with it as <code>model</code> and <a href="#/ai/embeddings#embedding-settings">settings of its own</a>. A model id string, such as <code>'openai/text-embedding-3-small'</code>, is sent through the <a href="https://vercel.com/docs/ai-gateway">AI Gateway</a>, as it is in <code>models</code>.</p>
<p>Calls that name no model use <code>default</code>, and the first model registered is never picked in its place. The two registries don't share names: <code>default</code> above is one model for <code>generateText()</code> and another for <code>embed()</code>. An application that only embeds leaves <code>models</code> out, and one with no model in either fails at startup.</p>
<h2 id="calling-an-embedding-model">Calling an embedding model</h2>
<p><code>embed()</code> embeds one text, and <code>embedMany()</code> a list of them:</p>
<pre data-lang='typescript title="catalog/search.service"'><code>import { Injectable } from '@nestjs/common';
import { AiService } from '@nestjs/ai';
import { ProductsRepository, type Product } from './products.repository.js';

@Injectable()
export class SearchService {
  constructor(
    private readonly ai: AiService,
    private readonly products: ProductsRepository,
  ) {}

  async index(products: Product[]): Promise&lt;void&gt; {
    const { embeddings } = await this.ai.embedMany({
      label: 'index-products',
      values: products.map((product) =&gt; product.description),
    });
    await this.products.saveEmbeddings(products, embeddings);
  }

  async search(query: string): Promise&lt;Product[]&gt; {
    const { embedding } = await this.ai.embed({
      label: 'search-products',
      value: query,
    });
    return this.products.findNearest(embedding, 10);
  }
}</code></pre>
<p><code>model</code> names one of <code>embeddingModels</code>, <code>default</code> when it's left out, and <code>label</code> names the call in <a href="#/ai/embeddings#usage-and-cost">usage events</a> and in the events of its policies. A call can also take an <code>EmbeddingModel</code> as its <code>model</code>: it has no settings of its own, and the result's <code>model.name</code> is <code>undefined</code>. The result has more than the vectors:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>embedding</code>, <code>embeddings</code></td>
<td>The vector of <code>embed()</code>, and the vectors of <code>embedMany()</code>, in the order of <code>values</code></td>
</tr>
<tr>
<td><code>value</code>, <code>values</code></td>
<td>The texts that were embedded</td>
</tr>
<tr>
<td><code>usage</code></td>
<td>The tokens the provider reported, summed over its requests: <code>tokens</code></td>
</tr>
<tr>
<td><code>cost</code></td>
<td>What the call cost, for a model with <code>pricing</code></td>
</tr>
<tr>
<td><code>attempts</code></td>
<td>The provider requests the call made, retries included</td>
</tr>
<tr>
<td><code>model</code></td>
<td>The model that answered: its <code>name</code>, <code>provider</code> and <code>modelId</code></td>
</tr>
<tr>
<td><code>warnings</code>, <code>providerMetadata</code></td>
<td>What the provider added to its answers</td>
</tr>
<tr>
<td><code>response</code>, <code>responses</code></td>
<td>The provider's HTTP response to <code>embed()</code>, and one for each request of <code>embedMany()</code></td>
</tr>
</tbody></table>
<p>A value that isn't a string, or a model the module doesn't configure, is refused with an <code>AiConfigurationError</code> before anything is sent.</p>
<p>To compare two vectors in memory, <code>cosineSimilarity()</code> from <code>ai</code> takes them and answers a number from -1 to 1. Beyond a few hundred texts, let the database find the nearest ones, with an index.</p>
<h2 id="embedding-settings">Embedding settings</h2>
<p>A definition gives a model settings of its own, and <code>embeddingDefaults</code> applies settings to every embedding call. Each setting resolves independently: the call, then the model's definition, then <code>embeddingDefaults</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      embeddingModels: {
        default: openai.embeddingModel('text-embedding-3-small'),
        documents: {
          model: openai.embeddingModel('text-embedding-3-large'),
          providerOptions: { openai: { dimensions: 1024 } },
          maxParallelCalls: 2,
        },
      },
      embeddingDefaults: { timeout: '30s', retry: { attempts: 5 } },
    }),
  ],
})
export class AppModule {}</code></pre>
<table>
<thead>
<tr>
<th>Settings</th>
<th>Set on</th>
</tr>
</thead>
<tbody><tr>
<td><code>timeout</code>, <code>retry</code>, <code>resilience</code></td>
<td>The call, the model, <code>embeddingDefaults</code></td>
</tr>
<tr>
<td><code>maxParallelCalls</code>, <code>providerOptions</code>, <code>headers</code></td>
<td>The call, the model, <code>embeddingDefaults</code></td>
</tr>
<tr>
<td><code>pricing</code></td>
<td>The model</td>
</tr>
<tr>
<td><code>onEmbeddingUsage</code></td>
<td>The call, and the module: both are called</td>
</tr>
<tr>
<td><code>abortSignal</code>, <code>label</code></td>
<td>The call</td>
</tr>
</tbody></table>
<p>The module's <code>defaults</code> are for language models, and nothing in them reaches an embedding call: not their timeouts, their headers or their provider options. <code>budget</code> and <code>fallback</code> are settings of language models only.</p>
<p><code>providerOptions</code> are the provider package's own options, keyed by the provider's name, and <code>headers</code> are HTTP headers sent with each request to the provider. The number of dimensions of a vector is such an option, for the models that let you choose it, as <code>documents</code> does above.</p>
<h2 id="batches">Batches</h2>
<p><code>embedMany()</code> takes as many values as you have. The AI SDK splits them into provider requests, with as many values in each as the provider allows, and sends <code>maxParallelCalls</code> of those at a time: 4 by default, or one at a time for a model that can't take parallel calls. Whichever request answers first, <code>embeddings</code> keeps the order of <code>values</code>.</p>
<h2 id="retries-timeouts-and-cancellation">Retries, timeouts and cancellation</h2>
<p>Every provider request runs under the policies of <a href="#/reliability/resilience"><code>@nestjs/resilience</code></a>, built from the same settings as <a href="#/ai/models#retries-timeouts-and-fallback">a language model's</a>: <code>timeout</code>, <code>'60s'</code> by default, and <code>retry</code>, 3 attempts by default, which retries what the provider marks retryable and timeouts, and honors a <code>retry-after</code> header.</p>
<p>They apply to each request, not to the whole call. <code>timeout</code> is how long one request may take, so a call with 20,000 values can run for as long as it needs, and a request that fails is retried alone, without sending the others again.</p>
<p>When a request runs out of attempts, the call rejects with <a href="#/ai/models#when-a-call-fails"><code>AiModelError</code></a>, whose <code>attempts</code> are that request's, and the requests still running are aborted. <code>embedMany()</code> returns every vector or none, so what the finished requests embedded is lost with them. To keep the progress of a big job, send it in groups and save each one, in a queue job or a step of a <a href="#/reliability/workflows">workflow</a>:</p>
<pre data-lang="typescript"><code>const GROUP_SIZE = 500;

for (let start = 0; start &lt; products.length; start += GROUP_SIZE) {
  await this.search.index(products.slice(start, start + GROUP_SIZE));
}</code></pre>
<p>An <code>abortSignal</code> passed to the call cancels the requests in flight and the backoff of a retry, and the call rejects with the signal's reason. Since <code>timeout</code> covers one request, this is also how to give the whole call a deadline:</p>
<pre data-lang="typescript"><code>const { embeddings } = await this.ai.embedMany({
  values: descriptions,
  abortSignal: AbortSignal.timeout(300_000),
});</code></pre>
<p>Inside a resilient route, such as one with <code>@Timeout()</code> from <code>@nestjs/resilience</code>, the route's attempt stops the requests in the same way.</p>
<p>An embedding call has no fallback models. Vectors of different models can't be compared, even when they have the same number of dimensions, so a search index written with one model can't be read with another.</p>
<h2 id="policies-of-your-own">Policies of your own</h2>
<p><code>resilience</code> takes a policy, or the name of a preset of <code>ResilienceService</code>, in place of <code>retry</code> and <code>timeout</code>, as it does <a href="#/ai/models#policies-of-your-own">for a language model</a>. It runs around each provider request, so an outbound rate limit or a bulkhead counts requests, across every call that shares it. The store keeps its embedding requests within its quota at the provider:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { openai } from '@ai-sdk/openai';
import { Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';
import { ResilienceModule } from '@nestjs/resilience';

@Module({
  imports: [
    ResilienceModule.forRoot({
      presets: {
        embeddings: {
          retry: { attempts: 3 },
          timeout: '30s',
          outboundRateLimit: { limit: 3_000, interval: '1m', maxWait: '1m' },
        },
      },
    }),
    AiModule.forRoot({
      isGlobal: true,
      embeddingModels: {
        default: {
          model: openai.embeddingModel('text-embedding-3-small'),
          resilience: 'embeddings',
        },
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Give such a policy room for the requests of a call to wait. A request that finds no token rejects the whole call with <code>OutboundRateLimitError</code> once it has waited <code>maxWait</code>, which is 0 by default, and one that finds a full bulkhead rejects it with <code>BulkheadFullError</code> unless the bulkhead has a <code>maxQueue</code> to hold it.</p>
<p>The policies publish the events of <code>@nestjs/resilience</code> on the <code>nestjs:resilience:&lt;type&gt;</code> diagnostics channels, named after the model (<code>ai:embedding:default retry</code>), with the call's <code>label</code> as their <code>source</code>.</p>
<h2 id="usage-and-cost">Usage and cost</h2>
<p>A call that succeeds emits one usage event, with the tokens its requests reported. With a model's <code>pricing</code>, its price per million input tokens in a unit of your choice, the event also has a <code>cost</code>, in the same unit. <code>onEmbeddingUsage</code> receives them:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { openai } from '@ai-sdk/openai';
import { Logger, Module } from '@nestjs/common';
import { AiModule } from '@nestjs/ai';

const usage = new Logger('Embeddings');

@Module({
  imports: [
    AiModule.forRoot({
      isGlobal: true,
      embeddingModels: {
        default: {
          model: openai.embeddingModel('text-embedding-3-small'),
          // Your provider's price, per million input tokens
          pricing: { input: 0.02 },
        },
      },
      onEmbeddingUsage: (event) =&gt;
        usage.log(
          \`\${event.label ?? 'call'}: \${event.inputCount} values, \` +
            \`\${event.usage.tokens} tokens, $\${event.cost?.toFixed(6)}\`,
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
<td><code>operation</code></td>
<td><code>'embed'</code> or <code>'embedMany'</code></td>
</tr>
<tr>
<td><code>label</code></td>
<td>The call's <code>label</code>, to tell calls apart</td>
</tr>
<tr>
<td><code>model</code></td>
<td>The model that answered: <code>name</code>, <code>provider</code>, <code>modelId</code></td>
</tr>
<tr>
<td><code>inputCount</code></td>
<td>How many values the call embedded</td>
</tr>
<tr>
<td><code>usage</code></td>
<td>The tokens the provider reported: <code>tokens</code></td>
</tr>
<tr>
<td><code>attempts</code></td>
<td>The provider requests the call made, retries included</td>
</tr>
<tr>
<td><code>durationMs</code></td>
<td>How long the call took, with its retries and backoff</td>
</tr>
<tr>
<td><code>cost</code></td>
<td>The tokens at <code>pricing.input</code>; <code>undefined</code> without <code>pricing</code></td>
</tr>
</tbody></table>
<p>A call can take its own <code>onEmbeddingUsage</code> too, which is called after the module's. <code>onUsage</code> is for language models, and isn't called. What a listener throws is logged, and never fails the call. The event carries neither the texts nor the vectors, so it's safe to log.</p>
<p>The events aren't a billing ledger: a provider may bill a request that timed out, and a call that fails emits nothing, even for the requests it completed.</p>
<h2 id="calling-the-ai-sdk-yourself">Calling the AI SDK yourself</h2>
<p>To call the AI SDK yourself, inject the model. <code>@InjectEmbeddingModel('documents')</code> injects the <code>EmbeddingModel</code> that <code>documents</code> names, and <code>@InjectEmbeddingModel()</code> the <code>default</code> one:</p>
<pre data-lang='typescript title="catalog/documents.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectEmbeddingModel } from '@nestjs/ai';
import { embed, type EmbeddingModel } from 'ai';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectEmbeddingModel('documents')
    private readonly model: EmbeddingModel,
  ) {}

  async vectorOf(text: string): Promise&lt;number[]&gt; {
    const { embedding } = await embed({ model: this.model, value: text });
    return embedding;
  }
}</code></pre>
<p>A name the module doesn't configure fails at startup, naming the class that asked for it. The model is the provider's <code>EmbeddingModel</code> as it is, so a call made with it gets none of what <code>AiService</code> adds: no policies or usage events, and the AI SDK's own retries (<code>maxRetries</code>, 2 by default). <code>AiEmbeddingModels</code> lists the configured models, with <code>names()</code>, <code>has(name)</code> and <code>get(name)</code>.</p>
<p>Under <code>forRootAsync()</code>, its factory returns <code>embeddingModels</code> as it returns <code>models</code>, and <code>@InjectEmbeddingModel()</code> needs what <a href="#/ai/overview#async-configuration"><code>@InjectModel()</code> does</a>: a class loaded after the module is defined lists its names in <code>embeddingModelNames</code>, at the top level.</p>
<blockquote>
<p><strong>Hint</strong> <a href="#/ai/testing#testing-embeddings">Testing</a> describes <code>FakeEmbeddingModel</code>, an embedding model for tests that calls no provider.</p>
</blockquote>
`
})
