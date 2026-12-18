registerDocument("/faq/raw-body", {
  ko: `<p>원시 요청 몸에 액세스하는 가장 일반적인 이유 중 하나는 webhook 서명 검증입니다. webhook 서명을 검증하려면 HMAC 해시를 계산하기 위해 unparsed request body가 필요합니다.</p>
<blockquote>
<p>경고 이 기능은 내장된 글로벌 바디 파서 미들웨어가 활성화되면, i.e., 애플리케이션을 만들 때 <code>bodyParser: false</code>을 통과하지 않아야 합니다.</p>
</blockquote>
<h2 id="use-with-express">Express와 함께 사용</h2>
<p>First는 Nest Express 애플리케이션을 만들 때 옵션을 활성화합니다.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

// in the "bootstrap" function
const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule, {
  rawBody: true,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>컨트롤러의 원료 요청 바디에 액세스하려면 <code>RawBodyRequest</code>의 편의를 인터페이스를 사용하여 요청을 입력하여 <code>rawBody</code> 필드를 노출시킵니다.</p>
<pre data-lang="typescript"><code>import { Controller, Post, type RawBodyRequest, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('cats')
class CatsController {
  @Post()
  create(@Req() req: RawBodyRequest&lt;Request&gt;) {
    const raw = req.rawBody; // returns a \`Buffer\`.
  }
}</code></pre>
<h2 id="registering-a-different-parser">다른 파서 등록 설명.</h2>
<p>기본적으로 <code>json</code> 및 <code>urlencoded</code> 패서스만 등록됩니다. 다른 파서를 사용하려면, 명시적으로 등록하십시오.</p>
<p>예를 들어 <code>text</code> 파서에 등록하려면:</p>
<pre data-lang="typescript"><code>app.useBodyParser('text');</code></pre>
<blockquote>
<p>경고 <code>NestFactory.create()</code> 통화에 올바른 애플리케이션을 통과해야 합니다. Express 애플리케이션에 대한 올바른 유형은 <code>NestExpressApplication</code>입니다. 그렇지 않으면 <code>useBodyParser()</code> 방법은 찾을 수 없습니다.</p>
</blockquote>
<h2 id="body-parser-size-limit">Body parser 크기 제한</h2>
<p><code>100kb</code>의 Express 기본값보다 더 큰 파스체를 파싱해야 하는 경우, 제한을 올리십시오.</p>
<pre data-lang="typescript"><code>app.useBodyParser('json', { limit: '10mb' });</code></pre>
<p><code>useBodyParser()</code> 방법은 <code>rawBody</code> 옵션에 따라 적용됩니다.</p>
<h2 id="use-with-fastify">Fastify와 함께 사용</h2>
<p>먼저 Nest Fastify 애플리케이션을 만들 때 옵션을 활성화하십시오.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';

// in the "bootstrap" function
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
  {
    rawBody: true,
  },
);
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>컨트롤러의 원료 요청 바디에 액세스하려면 <code>RawBodyRequest</code>의 편의를 인터페이스를 사용하여 요청을 입력하여 <code>rawBody</code> 필드를 노출시킵니다.</p>
<pre data-lang="typescript"><code>import { Controller, Post, type RawBodyRequest, Req } from '@nestjs/common';
import type { FastifyRequest } from 'fastify';

@Controller('cats')
class CatsController {
  @Post()
  create(@Req() req: RawBodyRequest&lt;FastifyRequest&gt;) {
    const raw = req.rawBody; // returns a \`Buffer\`.
  }
}</code></pre>
<h2 id="registering-a-different-parser-1">다른 파서 등록 설명.</h2>
<p>기본적으로 <code>application/json</code> 및 <code>application/x-www-form-urlencoded</code> 패서스만 등록됩니다. 다른 파서를 사용하려면, 명시적으로 등록하십시오.</p>
<p>예를 들어 <code>text/plain</code> 파서에 등록하려면:</p>
<pre data-lang="typescript"><code>app.useBodyParser('text/plain');</code></pre>
<blockquote>
<p>경고 <code>NestFactory.create()</code> 통화에 올바른 애플리케이션을 통과해야 합니다. 빠른 애플리케이션을 위해 올바른 유형은 <code>NestFastifyApplication</code>입니다. 그렇지 않으면 <code>useBodyParser()</code> 방법은 찾을 수 없습니다.</p>
</blockquote>
<h2 id="body-parser-size-limit-1">Body parser 크기 제한</h2>
<p>애플리케이션이 Fastify 기본 1 MiB보다 더 큰 파스 몸을 파싱해야하면 제한을 올릴 수 있습니다.</p>
<pre data-lang="typescript"><code>const bodyLimit = 10_485_760; // 10MiB
app.useBodyParser('application/json', { bodyLimit });</code></pre>
<p><code>useBodyParser()</code> 방법은 <code>rawBody</code> 옵션에 따라 적용됩니다.</p>
<h2 id="use-with-the-node-adapter">Node 어댑터와 함께 사용</h2>
<p><code>NodeAdapter</code>은 Express에 대해 설명한 것과 같이 작동합니다. <code>rawBody: true</code>를 <code>NestNodeApplication</code> 유형으로 전달하고 <code>RawBodyRequest&lt;NodeRequest&gt;</code> (<code>NodeRequest</code>는 <code>@nestjs/platform-node</code>에서 내보내기됩니다)로 요청하고 <code>useBodyParser()</code>을 동일한 인수로 호출합니다.</p>
`,
  en: `<p>One of the most common reasons to access the raw request body is webhook signature verification. Verifying a webhook signature usually requires the unparsed request body to calculate an HMAC hash.</p>
<blockquote>
<p><strong>Warning</strong> This feature works only if the built-in global body parser middleware is enabled, i.e., you must not pass <code>bodyParser: false</code> when creating the application.</p>
</blockquote>
<h2 id="use-with-express">Use with Express</h2>
<p>First, enable the option when creating your Nest Express application:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

// in the "bootstrap" function
const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule, {
  rawBody: true,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>To access the raw request body in a controller, type the request with the <code>RawBodyRequest</code> convenience interface, which exposes a <code>rawBody</code> field:</p>
<pre data-lang="typescript"><code>import { Controller, Post, type RawBodyRequest, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('cats')
class CatsController {
  @Post()
  create(@Req() req: RawBodyRequest&lt;Request&gt;) {
    const raw = req.rawBody; // returns a \`Buffer\`.
  }
}</code></pre>
<h2 id="registering-a-different-parser">Registering a different parser</h2>
<p>By default, only the <code>json</code> and <code>urlencoded</code> parsers are registered. To use a different parser, register it explicitly.</p>
<p>For example, to register a <code>text</code> parser:</p>
<pre data-lang="typescript"><code>app.useBodyParser('text');</code></pre>
<blockquote>
<p><strong>Warning</strong> Make sure you pass the correct application type to the <code>NestFactory.create()</code> call. For Express applications, the correct type is <code>NestExpressApplication</code>; otherwise, the <code>useBodyParser()</code> method won't be found.</p>
</blockquote>
<h2 id="body-parser-size-limit">Body parser size limit</h2>
<p>If your application needs to parse bodies larger than the Express default of <code>100kb</code>, raise the limit:</p>
<pre data-lang="typescript"><code>app.useBodyParser('json', { limit: '10mb' });</code></pre>
<p>The <code>useBodyParser()</code> method respects the <code>rawBody</code> option passed in the application options.</p>
<h2 id="use-with-fastify">Use with Fastify</h2>
<p>First, enable the option when creating your Nest Fastify application:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';

// in the "bootstrap" function
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
  {
    rawBody: true,
  },
);
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>To access the raw request body in a controller, type the request with the <code>RawBodyRequest</code> convenience interface, which exposes a <code>rawBody</code> field:</p>
<pre data-lang="typescript"><code>import { Controller, Post, type RawBodyRequest, Req } from '@nestjs/common';
import type { FastifyRequest } from 'fastify';

@Controller('cats')
class CatsController {
  @Post()
  create(@Req() req: RawBodyRequest&lt;FastifyRequest&gt;) {
    const raw = req.rawBody; // returns a \`Buffer\`.
  }
}</code></pre>
<h2 id="registering-a-different-parser-1">Registering a different parser</h2>
<p>By default, only the <code>application/json</code> and <code>application/x-www-form-urlencoded</code> parsers are registered. To use a different parser, register it explicitly.</p>
<p>For example, to register a <code>text/plain</code> parser:</p>
<pre data-lang="typescript"><code>app.useBodyParser('text/plain');</code></pre>
<blockquote>
<p><strong>Warning</strong> Make sure you pass the correct application type to the <code>NestFactory.create()</code> call. For Fastify applications, the correct type is <code>NestFastifyApplication</code>; otherwise, the <code>useBodyParser()</code> method won't be found.</p>
</blockquote>
<h2 id="body-parser-size-limit-1">Body parser size limit</h2>
<p>If your application needs to parse bodies larger than the Fastify default of 1 MiB, raise the limit:</p>
<pre data-lang="typescript"><code>const bodyLimit = 10_485_760; // 10MiB
app.useBodyParser('application/json', { bodyLimit });</code></pre>
<p>The <code>useBodyParser()</code> method respects the <code>rawBody</code> option passed in the application options.</p>
<h2 id="use-with-the-node-adapter">Use with the Node adapter</h2>
<p>The <code>NodeAdapter</code> works as described for Express: pass <code>rawBody: true</code> with the <code>NestNodeApplication</code> type, type the request as <code>RawBodyRequest&lt;NodeRequest&gt;</code> (<code>NodeRequest</code> is exported from <code>@nestjs/platform-node</code>), and call <code>useBodyParser()</code> with the same arguments.</p>
`
})
