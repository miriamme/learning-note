registerDocument("/http/compression", {
  ko: `<p>압축은 크게 응답 몸의 크기를 감소시킬 수 있습니다, 웹 앱을 로드하기 위해 빨리 만듭니다.</p>
<p>생산에 있는 높 능률적인 웹사이트를 위해, 우리는 높게 신청 서버에서 압축을 내리는 것을 추천합니다, 일반적으로 반전 프록시 (예를들면, Nginx). 그 경우 압축 미들웨어를 사용하지 마십시오.</p>
<h2 id="use-with-express-default">Express (default)와 함께 사용</h2>
<p><a href="https://github.com/expressjs/compression">압축</a>을 활성화하기 위해 압축 미들웨어 패키지를 사용합니다. 그것은 gzip, deflate 및 Brotli 인코딩을 지원하며, 요청 <code>Accept-Encoding</code> 헤더에 따라 하나를 선택합니다.</p>
<p>먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save compression
$ npm i --save-dev @types/compression</code></pre>
<p>설치가 완료되면, 압축 미들웨어를 전 세계적으로 적용하십시오.</p>
<pre data-lang="typescript"><code>import compression from 'compression';
// somewhere in your initialization file
app.use(compression());</code></pre>
<h2 id="use-with-fastify">Fastify와 함께 사용</h2>
<p><code>FastifyAdapter</code>을 사용한다면 <a href="https://github.com/fastify/fastify-compress">@fastify/compress</a> 플러그인을 대신 사용하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @fastify/compress</code></pre>
<p>설치가 완료되면 <code>@fastify/compress</code> 플러그인을 등록하십시오. 기본적으로 모든 자격이 된 응답을 압축합니다.</p>
<blockquote>
<p>경고는 <code>NestFastifyApplication</code> 유형을 통과하면 애플리케이션을 만들 수 있습니다. 그렇지 않으면 <code>register()</code> 방법은 플러그인을 적용 할 수 없습니다.</p>
</blockquote>
<pre data-lang="typescript"><code>import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';

import compression from '@fastify/compress';

// inside bootstrap()
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(AppModule, new FastifyAdapter());
await app.register(compression);</code></pre>
<p>기본적으로 <code>@fastify/compress</code>은 클라이언트가 허용하는 첫 번째 인코딩을 사용하여, 이 순서에서 선호합니다. <code>zstd</code> ( Node.js 버전에서 지원), <code>br</code> (Brotli), <code>gzip</code> 및 <code>deflate</code>. Brotli는 높은 압축 비율을 달성하지만, 높은 품질 수준은 느립니다. 플러그인은 11의 zlib의 기본 대신 4에 Brotli 품질 (<code>BROTLI_PARAM_QUALITY</code>)을 기본으로 설정합니다. 0 (빠른)에서 11 (작은 산출)에 어디에서든지, 응답 크기에 대하여 무역 압축 시간을 놓을 수 있습니다. 작업 부하에 대한이 값을 Tune. 다음과 같은 예는 명시적으로 품질을 설정합니다.</p>
<pre data-lang="typescript"><code>import { constants } from 'node:zlib';
// somewhere in your initialization file
await app.register(compression, { brotliOptions: { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } } });</code></pre>
<p>또는 gzip과 deflate에 <code>@fastify/compress</code>을 제한 할 수 있습니다. 응답은 더 크지만 압축이 빠릅니다.</p>
<p>인코딩을 지정하려면, <code>app.register()</code>에 두 번째 인수에서 인코딩 옵션을 전달합니다.</p>
<pre data-lang="typescript"><code>await app.register(compression, { encodings: ['gzip', 'deflate'] });</code></pre>
<p>이 구성은 <code>@fastify/compress</code>을 말합니다. gzip과 deflate 인코딩만 사용하며 클라이언트가 모두 지원할 때 gzip을 선호합니다.</p>
`,
  en: `<p>Compression can significantly reduce the size of the response body, which makes a web app faster to load.</p>
<p>For <strong>high-traffic</strong> websites in production, we strongly recommend offloading compression from the application server, typically to a reverse proxy (e.g., Nginx). In that case, don't use compression middleware.</p>
<h2 id="use-with-express-default">Use with Express (default)</h2>
<p>Use the <a href="https://github.com/expressjs/compression">compression</a> middleware package to enable response compression. It supports the gzip, deflate, and Brotli encodings, and picks one based on the request's <code>Accept-Encoding</code> header.</p>
<p>First, install the required packages:</p>
<pre data-lang="bash"><code>$ npm i --save compression
$ npm i --save-dev @types/compression</code></pre>
<p>Once the installation is complete, apply the compression middleware globally:</p>
<pre data-lang="typescript"><code>import compression from 'compression';
// somewhere in your initialization file
app.use(compression());</code></pre>
<h2 id="use-with-fastify">Use with Fastify</h2>
<p>If you use the <code>FastifyAdapter</code>, use the <a href="https://github.com/fastify/fastify-compress">@fastify/compress</a> plugin instead:</p>
<pre data-lang="bash"><code>$ npm i --save @fastify/compress</code></pre>
<p>Once the installation is complete, register the <code>@fastify/compress</code> plugin. It compresses all eligible responses by default.</p>
<blockquote>
<p><strong>Warning</strong> Make sure you pass the <code>NestFastifyApplication</code> type when creating the application. Otherwise, the <code>register()</code> method isn't available to apply the plugin.</p>
</blockquote>
<pre data-lang="typescript"><code>import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';

import compression from '@fastify/compress';

// inside bootstrap()
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(AppModule, new FastifyAdapter());
await app.register(compression);</code></pre>
<p>By default, <code>@fastify/compress</code> uses the first encoding the client accepts, in this order of preference: <code>zstd</code> (on Node.js versions that support it), <code>br</code> (Brotli), <code>gzip</code>, and <code>deflate</code>. Brotli achieves a high compression ratio, but higher quality levels are slow. The plugin sets the Brotli quality (<code>BROTLI_PARAM_QUALITY</code>) to 4 by default instead of zlib's default of 11. You can set it anywhere from 0 (fastest) to 11 (smallest output), trading compression time against response size. Tune this value for your workload. The following example sets the quality explicitly:</p>
<pre data-lang="typescript"><code>import { constants } from 'node:zlib';
// somewhere in your initialization file
await app.register(compression, { brotliOptions: { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } } });</code></pre>
<p>Alternatively, you can restrict <code>@fastify/compress</code> to gzip and deflate. Responses may be larger, but they are compressed faster.</p>
<p>To specify the encodings, pass the <code>encodings</code> option in the second argument to <code>app.register()</code>:</p>
<pre data-lang="typescript"><code>await app.register(compression, { encodings: ['gzip', 'deflate'] });</code></pre>
<p>This configuration tells <code>@fastify/compress</code> to use only the gzip and deflate encodings, preferring gzip when the client supports both.</p>
`
})
