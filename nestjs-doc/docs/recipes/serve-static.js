registerDocument("/recipes/serve-static", {
  ko: `<p>단 하나 페이지 신청 (SPA)와 같은 정체되는 내용을 봉사하기 위하여는, <a href="https://www.npmjs.com/package/@nestjs/serve-static">@nestjs/serve-static</a> 포장에서 <code>ServeStaticModule</code>를 이용합니다.</p>
<h2 id="installation">설치</h2>
<p>첫째로, 필요한 포장을 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/serve-static</code></pre>
<h2 id="bootstrap">부트 스트랩</h2>
<p>설치가 완료되면 <code>ServeStaticModule</code>을 루트 <code>AppModule</code>로 가져와 <code>forRoot()</code> 메소드에 구성 객체를 전달하여 구성하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(import.meta.dirname, '..', 'client'),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<p>이 곳에서는 정적 웹 사이트를 구축하고 <code>rootPath</code> 속성에 의해 지정된 위치에 콘텐츠를 배치합니다.</p>
<h2 id="configuration">설정</h2>
<p><a href="https://github.com/nestjs/serve-static">ServeStaticModule</a>은 다양한 옵션을 수용하여 행동을 사용자 정의합니다. 예를 들어, 정적 앱이 렌더링되는 경로를 설정하거나 특정 경로 제외하거나 <code>Cache-Control</code> 응답 헤더를 비활성화 할 수 있습니다. 옵션 전체 목록의 <code>ServeStaticModuleOptions</code> 인터페이스를 참조하십시오. <a href="https://github.com/nestjs/serve-static/blob/master/lib/interfaces/serve-static-options.interface.ts">↗ ServeStaticModuleOptions interface</a></p>
<blockquote>
<p>기본적으로 <code>renderPath</code>은 모든 경로와 일치하며, 모듈은 <code>index.html</code> 파일과 응답합니다. 이 기능을 통해 고객은 SPA를 위해 라우팅을 할 수 있으며, 컨트롤러에 선언된 경로는 서버에서 처리됩니다. <code>serveRoot</code> 및 <code>renderPath</code> 옵션을 다른 옵션과 결합하여이 동작을 변경할 수 있습니다. Fastify 어댑터를 사용하면 <code>serveStaticOptions.fallthrough</code>를 <code>true</code>로 설정하여 Express 낙관 행동을 mimic로 설정합니다. 즉, 404 오류가 발생하지 않는 경로에 대해 <code>index.html</code>를 대신 보낼 수 있습니다.</p>
</blockquote>
<h2 id="example">예제</h2>
<p>작업 예제는 GitHub의 serve-static 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/24-serve-static">↗ serve-static sample</a></p>
`,
  en: `<p>To serve static content, such as a single-page application (SPA), use the <code>ServeStaticModule</code> from the <a href="https://www.npmjs.com/package/@nestjs/serve-static"><code>@nestjs/serve-static</code></a> package.</p>
<h2 id="installation">Installation</h2>
<p>First, install the required package:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/serve-static</code></pre>
<h2 id="bootstrap">Bootstrap</h2>
<p>Once the installation is complete, import the <code>ServeStaticModule</code> into the root <code>AppModule</code> and configure it by passing a configuration object to the <code>forRoot()</code> method:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(import.meta.dirname, '..', 'client'),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<p>With this in place, build the static website and place its content in the location specified by the <code>rootPath</code> property.</p>
<h2 id="configuration">Configuration</h2>
<p>The <a href="https://github.com/nestjs/serve-static"><code>ServeStaticModule</code></a> accepts a variety of options to customize its behavior. For example, you can set the path at which the static app is rendered, exclude specific paths, or enable or disable the <code>Cache-Control</code> response header. See the <a href="https://github.com/nestjs/serve-static/blob/master/lib/interfaces/serve-static-options.interface.ts"><code>ServeStaticModuleOptions</code> interface</a> for the full list of options.</p>
<blockquote>
<p><strong>Notice</strong> By default, <code>renderPath</code> matches all paths, and the module responds with the <code>index.html</code> file. This enables client-side routing for your SPA, while routes declared in your controllers are still handled by the server. You can change this behavior by combining the <code>serveRoot</code> and <code>renderPath</code> options with the other options. With the Fastify adapter, set <code>serveStaticOptions.fallthrough</code> to <code>true</code> to mimic the Express fallthrough behavior, i.e., to send <code>index.html</code> instead of a 404 error for routes that don't exist.</p>
</blockquote>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/24-serve-static">serve-static sample</a> on GitHub.</p>
`
})
