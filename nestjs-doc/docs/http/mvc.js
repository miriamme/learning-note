registerDocument("/http/mvc", {
  ko: `<p>기본적으로 Nest는 <a href="https://github.com/expressjs/express">Express</a> 라이브러리를 사용해서 두건에 따라 사용합니다. 결과적으로 Express의 MVC(모델-View-Controller) 패턴을 사용하여 모든 기법을 Nest에 적용할 수 있습니다.</p>
<p>먼저, <a href="https://github.com/nestjs/nest-cli">CLI</a> 도구를 사용하여 새로운 Nest 애플리케이션 :</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new project</code></pre>
<p>MVC 앱을 만들려면 HTML 보기를 렌더링하는 템플릿 엔진이 필요합니다. <a href="https://expressjs.com/en/guide/using-template-engines.html">↗ template engine</a></p>
<pre data-lang="bash"><code>$ npm install --save hbs</code></pre>
<p>이 예제는 <code>hbs</code> (<a href="https://github.com/pillarjs/hbs#readme">Handlebars</a>) 엔진을 사용하지만, 어느 엔진이 요구 사항을 충족 할 수 있습니다. 설치 프로세스가 완료되면 Express 인스턴스를 다음과 같이 구성합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(
    AppModule,
  );

  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
  );

  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>public</code> 디렉터리 저장소 정적 자산이 <code>views</code> 디렉터리 템플릿을 포함하고 <code>hbs</code> 템플릿 엔진은 HTML 출력을 렌더링합니다.</p>
<blockquote>
<p><code>NodeAdapter</code>과 동일한 통화 작업: <code>new NodeAdapter()</code> 및 <code>NestNodeApplication</code> 유형 대신 애플리케이션을 생성 (노드 어댑터 참조). <a href="#/http/performance#node-adapter">Node 어댑터</a>는 <code>@Render()</code> 데코레이터를 지원하지만, 아래 <a href="#/http/mvc#dynamic-template-rendering">동적 템플릿 렌더링</a>에서 사용되는 <code>res.render()</code> 방법이 아닙니다.</p>
</blockquote>
<h2 id="template-rendering">Template 렌더링</h2>
<p>이제 <code>views</code> 디렉터리를 <code>index.hbs</code> 템플릿 내부에 생성합니다. 템플릿은 컨트롤러에서 <code>message</code>를 인쇄합니다.</p>
<pre data-lang="html"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8" /&gt;
    &lt;title&gt;App&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    {{ "{{ message }\\}" }}
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>다음, <code>app.controller</code> 파일을 열고 다음 코드로 내용을 대체 :</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Get, Controller, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  @Render('index')
  root() {
    return { message: 'Hello world!' };
  }
}</code></pre>
<p>이 코드는 <code>@Render()</code> 데코레이터에서 사용하기 위해 템플릿을 지정하고, 라우트 핸들러의 반환 값은 렌더링을위한 템플릿에 전달됩니다. 반환 값은 <code>message</code> 속성을 가진 객체이며, 템플릿의 <code>message</code> 위주자와 일치합니다.</p>
<p>애플리케이션이 실행되고 브라우저를 열고 <code>http://localhost:3000</code>로 이동하십시오. <code>Hello world!</code> 메시지를 볼 수 있습니다.</p>
<h2 id="adding-a-layout">레이아웃을 추가</h2>
<p><code>hbs</code> 엔진은 레이아웃을 지원합니다. 개인의 레이아웃이 렌더링되는 공유 래퍼 템플릿. <code>layout</code> 로컬 변수를 <code>setLocal()</code> 메소드( Express's <a href="https://expressjs.com/en/5x/api.html#app.locals">app.locals</a> 주변의 래퍼)로 설정하십시오. 다음과 같이 이전 코드를 수정:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(
    AppModule,
  );

  app.setLocal('layout', 'layouts/app');
  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
  );

  app.setLocal('layout', 'layouts/app');
  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>다음 <code>views</code> 내부 <code>layouts</code> 폴더를 만들고 <code>app.hbs</code> 파일을 다음 내용으로 추가하십시오.</p>
<pre data-lang="html"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8" /&gt;
    &lt;title&gt;App&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    {{{body}}}
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>그런 다음 <code>index.hbs</code> 파일을 업데이트하십시오.</p>
<pre data-lang="html"><code>{{ "{{ message }\\}" }}</code></pre>
<p>결과 파일 구조는 다음과 같습니다.</p>
<div class="file-tree">
<div class="item">views</div>
<div class="children">
<div class="item">layouts</div>
<div class="children">
<div class="item">app.hbs</div>
</div>
<div class="item">index.hbs</div>
</div>
</div>
<h2 id="dynamic-template-rendering">동적 템플릿 렌더링</h2>
<p>애플리케이션 논리가 동적으로 렌더링 할 템플릿을 결정하면 <code>@Res()</code> 데코레이터를 사용하고 <code>@Render()</code> 데코레이터보다 라우트 핸들러의보기 이름을 공급합니다.</p>
<blockquote>
<p><strong>Hint</strong> when Nest는 <code>@Res()</code> 데코레이터를 감지하고 라이브러리 별 <code>response</code> 객체를 주입하여 동적 템플릿을 렌더링 할 수 있습니다. Express API 참조를 참조하여 <code>response</code> 객체에 대해 자세히 알아보세요. <a href="https://expressjs.com/en/api.html">↗ Express API reference</a></p>
</blockquote>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Get, Controller, Res, Render } from '@nestjs/common';
import type { Response } from 'express';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private appService: AppService) {}

  @Get()
  root(@Res() res: Response) {
    return res.render(
      this.appService.getViewName(),
      { message: 'Hello world!' },
    );
  }
}</code></pre>
<h2 id="example">예제</h2>
<p>작업 예는 15mvc 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/15-mvc">↗ 15-mvc sample</a></p>
<h2 id="fastify">Fastify</h2>
<p><a href="#/http/performance">HTTP 어댑터</a> 장에 언급 된대로 Nest와 호환되는 HTTP 프로바이더를 사용할 수 있습니다. 그런 도서관은 <a href="https://github.com/fastify/fastify">Fastify</a>입니다. Fastify를 가진 MVC 애플리케이션을 만들려면 다음 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @fastify/static @fastify/view handlebars</code></pre>
<p>다음 단계는 Express와 거의 동일한 프로세스를 따르며, 미성년자 플랫폼 별 차이. 설치 프로세스가 완료되면 <code>main.ts</code> 파일을 열고 내용을 업데이트하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestFastifyApplication, FastifyAdapter } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';
import { join } from 'node:path';
import Handlebars from 'handlebars';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(),
  );
  app.useStaticAssets({
    root: join(import.meta.dirname, '..', 'public'),
    prefix: '/public/',
  });
  app.setViewEngine({
    engine: {
      handlebars: Handlebars,
    },
    templates: join(import.meta.dirname, '..', 'views'),
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';
import { join } from 'node:path';
import Handlebars from 'handlebars';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new FastifyAdapter());
  app.useStaticAssets({
    root: join(import.meta.dirname, '..', 'public'),
    prefix: '/public/',
  });
  app.setViewEngine({
    engine: {
      handlebars: Handlebars,
    },
    templates: join(import.meta.dirname, '..', 'views'),
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Fastify API는 몇 가지 차이를 가지고 있지만, 이러한 방법 호출의 끝 결과는 동일합니다. 한 가지 주목할만한 차이점은 Fastify와 함께 <code>@Render()</code> 장식새김에 전달하는 템플릿 이름은 파일 확장을 포함해야 합니다.</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Get, Controller, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  @Render('index.hbs')
  root() {
    return { message: 'Hello world!' };
  }
}</code></pre>
<p>또는 <code>@Res()</code> 데코레이터를 사용하여 응답을 직접 주입하고 아래 그림과 같이 렌더링 할 수 있는보기를 지정할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Get, Res } from '@nestjs/common';
import type { FastifyReply } from 'fastify';

@Get()
root(@Res() res: FastifyReply) {
  return res.view('index.hbs', { message: 'Hello world!' });
}</code></pre>
<p>애플리케이션이 실행되고 브라우저를 열고 <code>http://localhost:3000</code>로 이동하십시오. <code>Hello world!</code> 메시지를 볼 수 있습니다.</p>
<h2 id="example-1">예제</h2>
<p>작업 예는 17-mvc-fastify 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/17-mvc-fastify">↗ 17-mvc-fastify sample</a></p>
`,
  en: `<p>By default, Nest uses the <a href="https://github.com/expressjs/express">Express</a> library under the hood. As a result, every technique for using the MVC (Model-View-Controller) pattern in Express applies to Nest as well.</p>
<p>First, scaffold a new Nest application using the <a href="https://github.com/nestjs/nest-cli">CLI</a> tool:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new project</code></pre>
<p>To create an MVC app, you also need a <a href="https://expressjs.com/en/guide/using-template-engines.html">template engine</a> to render HTML views:</p>
<pre data-lang="bash"><code>$ npm install --save hbs</code></pre>
<p>This example uses the <code>hbs</code> (<a href="https://github.com/pillarjs/hbs#readme">Handlebars</a>) engine, but you can use whichever engine fits your requirements. Once the installation process is complete, configure the Express instance using the following code:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(
    AppModule,
  );

  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
  );

  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>This tells Express that the <code>public</code> directory stores static assets, the <code>views</code> directory contains templates, and the <code>hbs</code> template engine renders HTML output.</p>
<blockquote>
<p><strong>Hint</strong> The same calls work with the <code>NodeAdapter</code>: create the application with <code>new NodeAdapter()</code> and the <code>NestNodeApplication</code> type instead (see <a href="#/http/performance#node-adapter">Node adapter</a>). The Node adapter supports the <code>@Render()</code> decorator, but not the <code>res.render()</code> method used in <a href="#/http/mvc#dynamic-template-rendering">Dynamic template rendering</a> below.</p>
</blockquote>
<h2 id="template-rendering">Template rendering</h2>
<p>Now, create a <code>views</code> directory with an <code>index.hbs</code> template inside it. The template prints a <code>message</code> passed from the controller:</p>
<pre data-lang="html"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8" /&gt;
    &lt;title&gt;App&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    {{ "{{ message }\\}" }}
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>Next, open the <code>app.controller</code> file and replace its contents with the following code:</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Get, Controller, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  @Render('index')
  root() {
    return { message: 'Hello world!' };
  }
}</code></pre>
<p>This code specifies the template to use in the <code>@Render()</code> decorator, and the return value of the route handler method is passed to the template for rendering. The return value is an object with a <code>message</code> property, matching the <code>message</code> placeholder in the template.</p>
<p>While the application is running, open your browser and navigate to <code>http://localhost:3000</code>. You should see the <code>Hello world!</code> message.</p>
<h2 id="adding-a-layout">Adding a layout</h2>
<p>The <code>hbs</code> engine supports layouts: shared wrapper templates that individual views are rendered into. To use one, set the <code>layout</code> local variable with the <code>setLocal()</code> method (Nest's wrapper around Express's <a href="https://expressjs.com/en/5x/api.html#app.locals">app.locals</a>). Modify the previous code as follows:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(
    AppModule,
  );

  app.setLocal('layout', 'layouts/app');
  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { join } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
  );

  app.setLocal('layout', 'layouts/app');
  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  app.setBaseViewsDir(join(import.meta.dirname, '..', 'views'));
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Next, create a <code>layouts</code> folder inside <code>views</code> and add an <code>app.hbs</code> file with the following content:</p>
<pre data-lang="html"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8" /&gt;
    &lt;title&gt;App&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    {{{body}}}
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>Then, update the <code>index.hbs</code> file to:</p>
<pre data-lang="html"><code>{{ "{{ message }\\}" }}</code></pre>
<p>The resulting file structure looks as follows:</p>
<div class="file-tree">
<div class="item">views</div>
<div class="children">
<div class="item">layouts</div>
<div class="children">
<div class="item">app.hbs</div>
</div>
<div class="item">index.hbs</div>
</div>
</div>
<h2 id="dynamic-template-rendering">Dynamic template rendering</h2>
<p>If the application logic must dynamically decide which template to render, use the <code>@Res()</code> decorator and supply the view name in the route handler, rather than in the <code>@Render()</code> decorator:</p>
<blockquote>
<p><strong>Hint</strong> When Nest detects the <code>@Res()</code> decorator, it injects the library-specific <code>response</code> object, which you can use to render the template dynamically. See the <a href="https://expressjs.com/en/api.html">Express API reference</a> to learn more about the <code>response</code> object.</p>
</blockquote>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Get, Controller, Res, Render } from '@nestjs/common';
import type { Response } from 'express';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private appService: AppService) {}

  @Get()
  root(@Res() res: Response) {
    return res.render(
      this.appService.getViewName(),
      { message: 'Hello world!' },
    );
  }
}</code></pre>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/15-mvc">15-mvc sample</a>.</p>
<h2 id="fastify">Fastify</h2>
<p>As mentioned in the <a href="#/http/performance">HTTP adapters</a> chapter, you can use any compatible HTTP provider with Nest. One such library is <a href="https://github.com/fastify/fastify">Fastify</a>. To create an MVC application with Fastify, install the following packages:</p>
<pre data-lang="bash"><code>$ npm i --save @fastify/static @fastify/view handlebars</code></pre>
<p>The next steps follow almost the same process as with Express, with minor platform-specific differences. Once the installation process is complete, open the <code>main.ts</code> file and update its contents:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestFastifyApplication, FastifyAdapter } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';
import { join } from 'node:path';
import Handlebars from 'handlebars';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(),
  );
  app.useStaticAssets({
    root: join(import.meta.dirname, '..', 'public'),
    prefix: '/public/',
  });
  app.setViewEngine({
    engine: {
      handlebars: Handlebars,
    },
    templates: join(import.meta.dirname, '..', 'views'),
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';
import { join } from 'node:path';
import Handlebars from 'handlebars';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new FastifyAdapter());
  app.useStaticAssets({
    root: join(import.meta.dirname, '..', 'public'),
    prefix: '/public/',
  });
  app.setViewEngine({
    engine: {
      handlebars: Handlebars,
    },
    templates: join(import.meta.dirname, '..', 'views'),
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>The Fastify API has a few differences, but the end result of these method calls is the same. One notable difference is that with Fastify, the template name you pass to the <code>@Render()</code> decorator must include the file extension:</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Get, Controller, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  @Render('index.hbs')
  root() {
    return { message: 'Hello world!' };
  }
}</code></pre>
<p>Alternatively, you can use the <code>@Res()</code> decorator to inject the response directly and specify the view you want to render, as shown below:</p>
<pre data-lang="typescript"><code>import { Get, Res } from '@nestjs/common';
import type { FastifyReply } from 'fastify';

@Get()
root(@Res() res: FastifyReply) {
  return res.view('index.hbs', { message: 'Hello world!' });
}</code></pre>
<p>While the application is running, open your browser and navigate to <code>http://localhost:3000</code>. You should see the <code>Hello world!</code> message.</p>
<h2 id="example-1">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/17-mvc-fastify">17-mvc-fastify sample</a>.</p>
`
})
