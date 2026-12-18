registerDocument("/faq/keep-alive-connections", {
  ko: `<p>기본적으로 NestJS HTTP 어댑터는 응답이 애플리케이션을 닫기 전에 완료 될 때까지 기다립니다. 때때로이 행동은 원치 않는 또는 예기치 않은: 일부 요청은 <code>Connection: Keep-Alive</code> 헤더를 사용하고 연결이 장시간 동안 열립니다.</p>
<p>이 연결이 끝나지 않고 항상 종료하려면 NestJS 애플리케이션을 만들 때 <code>forceCloseConnections</code> 옵션을 활성화하십시오.</p>
<blockquote>
<p><strong>Hint</strong> 대부분의 사용자는이 옵션을 필요로하지 않습니다. 당신이 그것을 기대할 때 출구가없는 애플리케이션입니다 전형적인 증상, 일반적으로 <code>app.enableShutdownHooks()</code> 활성화, <code>--watch</code>로 실행할 때 개발 중 가장 자주.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>main.ts</code> 파일에서 NestJS 애플리케이션을 만들 때 옵션을 활성화하십시오.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    forceCloseConnections: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<blockquote>
<p>Express, Fastify 및 Node 어댑터를 모두 <code>forceCloseConnections</code> 애플리케이션 옵션을 구현합니다. Fastify로, 이것은 NestJS v12.1 이상을 요구합니다. 이전 버전에서는 Fastify의 <code>forceCloseConnections</code> 서버 옵션이 <code>FastifyAdapter</code> 생성기 대신 전달됩니다.</p>
</blockquote>
`,
  en: `<p>By default, the NestJS HTTP adapters wait until responses have finished before closing the application. Sometimes this behavior is unwanted or unexpected: some requests use <code>Connection: Keep-Alive</code> headers and keep their connections open for a long time.</p>
<p>If you want your application to always exit without waiting for these connections to end, enable the <code>forceCloseConnections</code> option when creating your NestJS application.</p>
<blockquote>
<p><strong>Hint</strong> Most users don't need this option. The typical symptom that you do is an application that doesn't exit when you expect it to, usually with <code>app.enableShutdownHooks()</code> enabled, and most often during development when running with <code>--watch</code>.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>In your <code>main.ts</code> file, enable the option when creating your NestJS application:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    forceCloseConnections: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<blockquote>
<p><strong>Note</strong> The Express, Fastify, and Node adapters all implement the <code>forceCloseConnections</code> application option. With Fastify, this requires NestJS v12.1 or later. In earlier versions, pass Fastify's own <code>forceCloseConnections</code> server option to the <code>FastifyAdapter</code> constructor instead.</p>
</blockquote>
`
})
