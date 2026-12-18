registerDocument("/faq/serverless", {
  ko: `<p>Serverless 컴퓨팅은 클라우드 프로바이더가 수요에 기계 리소스를 할당하는 클라우드 컴퓨팅 실행 모델이며, 고객이 대신 서버를 관리합니다. 앱이 사용되지 않을 때, 컴퓨팅 리소스가 할당되지 않습니다. 가격은 실제 양의 리소스를 기반으로합니다. 애플리케이션은 (<a href="https://en.wikipedia.org/wiki/Serverless_computing">source</a>)를 소비합니다.</p>
<p>서버가 없는 아키텍처를 통해 애플리케이션 코드의 개별 함수에 집중할 수 있습니다. AWS Lambda, Google Cloud Functions, Microsoft Azure Functions와 같은 서비스는 물리적 하드웨어, 가상 머신 운영 체제 및 웹 서버 소프트웨어를 관리합니다.</p>
<blockquote>
<p><strong>Hint</strong> 이 장은 서버가 없는 기능의 pros와 cons를 커버하지 않으며, 어떤 클라우드 프로바이더의 특정한에 다이빙합니다.</p>
</blockquote>
<h2 id="cold-start">콜드 시작</h2>
<p>추운 시작은 첫 번째 시간 동안 코드를 실행합니다. 클라우드 프로바이더에 따라 코드 및 코드를 실행하는 실행 시간을 추출하여 여러 작업을 할 수 있습니다. 이 과정은 언어와 패키지의 수와 같은 여러 요인에 따라 중요한 대기 시간을 추가합니다.</p>
<p>이러한 요인 중 일부는 통제를 넘어 있지만, 여전히 많은 당신은 가능한 한 짧은 감기 시작을 유지하기 위해 측면에 할 수 있습니다.</p>
<p>Nest는 복잡한 엔터프라이즈 애플리케이션을 위해 설계된 완전 독립 프레임워크이지만, "simpler" 애플리케이션 (또는 스크립트)에 적합합니다. 예를 들어 독립 응용 기능이있는 경우 간단한 근로자, CRON 작업, CLI 또는 서버가없는 기능에서 Nest의 DI 시스템을 사용할 수 있습니다. <a href="#/standalone-applications">↗ standalone applications</a></p>
<h2 id="benchmarks">벤치 마크</h2>
<p>Nest 또는 기타 잘 알려진 라이브러리를 사용하는 비용을 잘 이해하기 위해 서버가 없는 기능에서 <code>express</code>)와 같은 Node.js 실행 시간이 다음과 같은 스크립트를 실행해야 하는지 얼마만큼 비교할 수 있습니다.</p>
<pre data-lang="typescript"><code>// #1 Express
import express from 'express';

async function bootstrap() {
  const app = express();
  app.get('/', (req, res) =&gt; res.send('Hello world!'));
  await new Promise&lt;void&gt;((resolve) =&gt; app.listen(3000, resolve));
}
await bootstrap();

// #2 Nest (with @nestjs/platform-express)
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: ['error'] });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();

// #3 Nest as a Standalone application (no HTTP server)
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AppService } from './app.service.js';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error'],
  });
  console.log(app.get(AppService).getHello());
}
await bootstrap();

// #4 Raw Node.js script
async function bootstrap() {
  console.log('Hello world!');
}
await bootstrap();</code></pre>
<p>이 스크립트의 경우 <code>tsc</code> (TypeScript) 컴파일러를 사용하므로 코드는 unbundled (<code>webpack</code>는 사용하지 않습니다)를 유지합니다.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Express</td>
<td>0.0079s (7.9ms)</td>
</tr>
<tr>
<td><code>@nestjs/platform-express</code>과 Nest</td>
<td>0.1974s (197.4ms)</td>
</tr>
<tr>
<td>Nest (독립적 인 애플리케이션)</td>
<td>0.1117s (111.7ms)</td>
</tr>
<tr>
<td>Raw Node.js 스크립트</td>
<td>0.0071s (7.1ms)</td>
</tr>
</tbody></table>
<blockquote>
<p>주 기계: 맥북 직업적인 중앙 2014년, 2.5 GHz 쿼드 핵심 인텔 핵심 i7, 16 GB 1600 MHz DDR3, SSD.</p>
</blockquote>
<p>이제 모든 벤치 마크를 반복하자, <code>webpack</code>을 사용하여 애플리케이션을 단일 실행 가능한 JavaScript 파일로 번들 ( <a href="#/cli/overview">Nest CLI</a>가 설치되면 <code>nest build --webpack</code>)를 실행합니다. Nest CLI가 탑재된 기본 <code>webpack</code> 구성 대신, 우리는 모두 의존성을 묶을 것입니다 (<code>node_modules</code>) 다음과 같이:</p>
<pre data-lang="javascript"><code>module.exports = (options, webpack) =&gt; {
  const lazyImports = [
    '@nestjs/microservices',
    '@nestjs/microservices/microservices-module',
    '@nestjs/microservices/microservices-module.js',
    '@nestjs/websockets/socket-module',
    '@nestjs/websockets/socket-module.js',
    'class-validator',
    'class-transformer',
    'class-transformer/storage',
  ];

  return {
    ...options,
    externals: [],
    plugins: [
      ...options.plugins,
      new webpack.IgnorePlugin({
        checkResource(resource) {
          if (lazyImports.includes(resource)) {
            try {
              require.resolve(resource);
            } catch (err) {
              return true;
            }
          }
          return false;
        },
      }),
    ],
  };
};</code></pre>
<blockquote>
<p>Nest CLI를 만들기 위해 이 구성을 사용하려면 프로젝트의 루트 디렉터리에 <code>webpack.config.js</code> 파일을 만듭니다.</p>
</blockquote>
<p>이 윤곽으로, 우리는 뒤에 오는 결과를 얻었습니다:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Express</td>
<td>0.0068s (6.8ms)</td>
</tr>
<tr>
<td><code>@nestjs/platform-express</code>과 Nest</td>
<td>0.0815s (81.5ms)</td>
</tr>
<tr>
<td>Nest (독립적 인 애플리케이션)</td>
<td>0.0319s (31.9ms)</td>
</tr>
<tr>
<td>Raw Node.js 스크립트</td>
<td>0.0066s (6.6ms)</td>
</tr>
</tbody></table>
<blockquote>
<p>주 기계: 맥북 직업적인 중앙 2014년, 2.5 GHz 쿼드 핵심 인텔 핵심 i7, 16 GB 1600 MHz DDR3, SSD.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong>는 추가 코드 축소 및 최적화 기술 (예 : <code>webpack</code> 플러그인을 사용하여)로 더욱 최적화 할 수 있습니다.</p>
</blockquote>
<p>코드를 컴파일하는 방법 (그리고 당신이 번들 여부) 전체 시작 시간에 상당한 영향을. <code>webpack</code>을 사용하면 독립 Nest 애플리케이션 (하나 모듈, 컨트롤러 및 서비스가있는 시동기 프로젝트)의 부트 스트랩 시간을 평균적으로 ~32ms로 얻을 수 있으며, 일반 HTTP, Express 기반 NestJS 애플리케이션에 대한 ~81.5ms로 아래로 얻을 수 있습니다.</p>
<p>예를 들어, <code>$ nest g resource</code> schematic (10 모듈, 10 컨트롤러, 10 서비스, 20 DTO 클래스 및 50 HTTP 엔드 포인트, 플러스 <code>AppModule</code>)로 생성 된 10 리소스 중 하나, 동일한 기계의 전체 시작은 약 0.1298s (129.8ms). 서버가 없는 함수로 단식 애플리케이션을 실행하면 어떤 의미를 갖게 되므로, 이 벤치마크를 부트 스트랩 시간이 증가할 수 있는 예로 취급합니다.</p>
<h2 id="runtime-optimizations">Runtime 최적화</h2>
<p>지금까지 컴파일 시간 최적화를 덮었습니다. 이들은 애플리케이션에서 프로바이더와 로드 Nest 모듈을 정의하는 방법에 대한 관련이 없으며, 애플리케이션이 성장함에 따라 필수적인 역할을 합니다.</p>
<p>예를 들어, 데이터베이스 연결을 asynchronous Provider로 정의하는 상상. Async 프로바이더는 1개 이상 비동기적인 일 완전한까지 신청 시작을 연기하기 위하여 디자인됩니다. 서버가 없는 함수가 부트 스트랩에 데이터베이스에 연결하기 위해 평균 2s를 필요로 하는 경우, 엔드포인트는 적어도 2개의 추가 초가 필요하므로 연결이 설치될 때까지 기다리셔야 합니다. <a href="#/fundamentals/async-providers">↗ asynchronous provider</a></p>
<p>서버 환경에서, 부트 스트랩 시간이 중요하게, 당신은 다소 다른 프로바이더를 구조. 예를 들어, 특정 시나리오에서만 캐싱을 위해 Redis를 사용하는 경우, 아마도 async 프로바이더로 Redis 연결을 정의하지 않아야 합니다. 그것은 그것을 필요로하지 않는 기능 invocations를 위해 부트 스트랩을 느리게 할 것입니다.</p>
<p>게으른 로드 모듈 챕터에 설명 된 <code>LazyModuleLoader</code> 클래스와 함께 전체 모듈을 게으른 로드 할 수 있습니다. 캐싱은 좋은 예입니다. 애플리케이션은 Redis에 연결 <code>CacheModule</code>를 가지고 있으며 Redis 스토리지와 상호 작용하는 <code>CacheService</code>를 내보내기합니다. 모든 기능 invocation가 그것을 필요로하지 않는 경우에, 당신은 그것을 lazily 적재할 수 있습니다, 수요에. 이 방법, 캐싱이 필요하지 않는 모든 주장은 콜드 시작 시간에 더 빠른 시작 시간을 얻을. <a href="#/fundamentals/lazy-loading-modules">↗ lazy-loading modules</a></p>
<pre data-lang="typescript"><code>if (request.method === RequestMethod[RequestMethod.GET]) {
  const { CacheModule } = await import('./cache.module.js');
  const moduleRef = await this.lazyModuleLoader.load(() =&gt; CacheModule);

  const { CacheService } = await import('./cache.service.js');
  const cacheService = moduleRef.get(CacheService);

  return cacheService.get(ENDPOINT_KEY);
}</code></pre>
<p>또 다른 예는 특정 조건 (예, 입력 인수)에 따라 다른 작업을 수행하는 웹훅 또는 작업자입니다. 이 경우, 특정 함수 인발에 적합한 모듈을 로드하는 라우트 핸들러 내부의 상태를 추가하고 다른 모듈을 lazily로드 할 수 있습니다.</p>
<pre data-lang="typescript"><code>if (workerType === WorkerType.A) {
  const { WorkerAModule } = await import('./worker-a.module.js');
  const moduleRef = await this.lazyModuleLoader.load(() =&gt; WorkerAModule);
  // ...
} else if (workerType === WorkerType.B) {
  const { WorkerBModule } = await import('./worker-b.module.js');
  const moduleRef = await this.lazyModuleLoader.load(() =&gt; WorkerBModule);
  // ...
}</code></pre>
<h2 id="example-integration">예제 통합</h2>
<p>애플리케이션의 항목 파일 (일반 <code>main.ts</code>)는 여러 가지 요인에 따라 다르므로 모든 시나리오에 대해 작동하는 단일 템플릿이 없습니다. 예를 들어, 서버가 없는 기능을 회전시키는 초기화 파일은 클라우드 프로바이더(AWS, Azure, GCP 등)에 따라 다릅니다. 또한, 애플리케이션의 코드는 여러 경로/엔드포인트를 사용하여 일반적인 HTTP 애플리케이션을 실행하고 싶을지 여부에 따라 다릅니다. 또는 단일 경로(또는 특정 코드를 실행)를 제공합니다. 예를 들어, endpoint-per-function 방식을 위해, HTTP 서버 부팅 대신 <code>NestFactory.createApplicationContext()</code>를 사용할 수 있으며, 중간체를 설정, 기타.</p>
<p>일러스트 목적으로 Nest (using <code>@nestjs/platform-express</code>, 따라서 <a href="https://www.serverless.com/">Serverless</a> Framework를 사용하여 전체 기능 HTTP 라우터를 회전)를 통합합니다. (이 경우 AWS Lambda를 대상으로합니다. 앞서 언급했듯이, 코드를 선택하는 클라우드 프로바이더에 따라 다를 것입니다. 다른 요인 중.</p>
<p>먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i @codegenie/serverless-express
$ npm i -D @types/aws-lambda serverless-offline</code></pre>
<blockquote>
<p>개발 주기를 가속화하는 <strong>Hint</strong>, 우리는 AWS Lambda와 API Gateway를 로컬로 에뮬레이션하는 <code>serverless-offline</code> 플러그인을 설치합니다.</p>
</blockquote>
<p>설치가 완료되면 <code>serverless.yml</code> 파일을 Serverless Framework를 구성합니다.</p>
<pre data-lang="yaml"><code>service: serverless-example

plugins:
  - serverless-offline

provider:
  name: aws
  runtime: nodejs22.x

functions:
  main:
    handler: dist/main.handler
    events:
      - http:
          method: ANY
          path: /
      - http:
          method: ANY
          path: '{proxy+}'</code></pre>
<blockquote>
<p>Serverless Framework에 대해 더 자세히 알아 보려면 공식 문서를 방문하십시오. <a href="https://www.serverless.com/framework/docs/">↗ official documentation</a></p>
</blockquote>
<p>이 곳에서 <code>main.ts</code> 파일을 열고 필요한 보일러판과 부츠 스트랩 코드를 업데이트하십시오.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { configure } from '@codegenie/serverless-express';
import type { Callback, Context, Handler } from 'aws-lambda';
import { AppModule } from './app.module.js';

let server: Handler;

async function bootstrap(): Promise&lt;Handler&gt; {
  const app = await NestFactory.create(AppModule);
  await app.init();

  const expressApp = app.getHttpAdapter().getInstance();
  return configure({ app: expressApp });
}

export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
) =&gt; {
  server = server ?? (await bootstrap());
  return server(event, context, callback);
};</code></pre>
<blockquote>
<p>공통 모듈을 공유하는 여러 서버가 없는 기능을 만들기 위해 CLI monorepo 모드를 사용하는 것이 좋습니다. <a href="#/cli/monorepo#monorepo-mode">↗ CLI monorepo mode</a></p>
</blockquote>
<blockquote>
<p>경고 <code>@nestjs/swagger</code> 패키지를 사용한다면 서버가 없는 기능에서 Swagger UI를 제공하면 추가 단계가 필요합니다. API Gateway 뒤에, 요청의 <code>originalUrl</code>는 트레일 슬래시 Swagger UI가 기대할 수 있으며, 끝없는 리디렉션 루프를 유발합니다. <code>SwaggerModule.setup()</code>를 호출하기 전에 복원하는 미들웨어를 등록하십시오.</p>
<pre data-lang="typescript"><code>app.use((req, res, next) =&gt; {
  if (req.originalUrl === '/swagger') {
    req.originalUrl = '/swagger/';
  }
  next();
});</code></pre>
</blockquote>
<p>다음 <code>esModuleInterop</code> 옵션이 <code>tsconfig.json</code> 파일에서 활성화되었으므로 <code>@codegenie/serverless-express</code> 패키지가 제대로로드됩니다 (<code>nest new</code>로 생성 된 프로젝트는 기본적으로 활성화).</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    ...
    "esModuleInterop": true
  }
}</code></pre>
<p>이제 애플리케이션 (<code>nest build</code> 또는 <code>tsc</code>)을 구축하고 로컬 Lambda 기능을 시작하려면 <code>serverless</code> CLI를 사용합니다.</p>
<pre data-lang="bash"><code>$ npm run build
$ npx serverless offline</code></pre>
<p>애플리케이션이 실행되면 브라우저를 열고 <code>http://localhost:3000/dev/[ANY_ROUTE]</code>로 탐색하십시오. <code>[ANY_ROUTE]</code>는 애플리케이션에 등록 된 모든 엔드 포인트입니다.</p>
<p>위 섹션은 웹팩과 앱을 묶는 것은 전체적인 부트 스트랩 시간에 큰 영향을 미칠 수 있다는 것을 보여줍니다. 이 예제에서 작업을하기 위해 번들은 내보내기 된 핸들러 기능을 노출해야 합니다. <code>@nestjs/cli</code> v12.0.8로 시작하면, 기본 웹팩 구성은 <code>output.library.type</code>을 <code>commonjs2</code>로 설정하여 <code>webpack.config.js</code>가 출력을 덮을 때 <code>...options.output</code>를 유지합니다. CLI의 이전 버전으로, 또는 옵션을 확장하지 않는 구성.<code>output</code>, <code>webpack.config.js</code> 파일에 몇 가지 설정을 추가합니다. 특히, <code>output.libraryTarget</code> 속성을 <code>commonjs2</code>로 설정한다.</p>
<pre data-lang="javascript"><code>return {
  ...options,
  externals: [],
  output: {
    ...options.output,
    libraryTarget: 'commonjs2',
  },
  // ... the rest of the configuration
};</code></pre>
<p>이 곳에서는 <code>$ nest build --webpack</code>을 실행하여 함수의 코드를 컴파일 (그리고 <code>$ npx serverless offline</code>를 테스트).</p>
<p><code>terser-webpack-plugin</code> 패키지를 설치하고 구성을 덮어 생산 빌드를 축소 할 때 클래스 이름을 그대로 유지하도록 설정하는 것이 좋습니다. 그렇지 않으면 <code>class-validator</code>는 즉시 애플리케이션에 행동 할 수 있습니다.</p>
<pre data-lang="javascript"><code>const TerserPlugin = require('terser-webpack-plugin');

return {
  ...options,
  externals: [],
  optimization: {
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          keep_classnames: true,
        },
      }),
    ],
  },
  output: {
    ...options.output,
    libraryTarget: 'commonjs2',
  },
  // ... the rest of the configuration
};</code></pre>
<h2 id="using-standalone-application-feature">독립 응용 기능을 사용하여</h2>
<p>또는, 당신이 기능 경량을 유지하고 싶지 않은 경우, HTTP 관련 기능 (선박, 또한 감시, 인터셉터, 파이프, 등), 사용 <code>NestFactory.createApplicationContext()</code> (이전 언급) 대신 전체 HTTP 서버 (및 <code>express</code> 후드)를 실행하는 대신에:</p>
<pre data-lang='typescript title="main.ts"'><code>import { HttpStatus } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { Callback, Context, Handler } from 'aws-lambda';
import { AppModule } from './app.module.js';
import { AppService } from './app.service.js';

export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
) =&gt; {
  const appContext = await NestFactory.createApplicationContext(AppModule);
  const appService = appContext.get(AppService);

  return {
    body: appService.getHello(),
    statusCode: HttpStatus.OK,
  };
};</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>NestFactory.createApplicationContext()</code>는 리더 (가드, 인터셉터 등)를 가진 관제사 방법을 감싸지 않습니다. 당신이 증강자가 필요로 하는 경우에, <code>NestFactory.create()</code> 방법을 사용하십시오.</p>
</blockquote>
<p><code>EventsService</code>와 같은 프로바이더에게 <code>event</code> 객체를 전달할 수 있으며, 해당 값(입력 및 비즈니스 논리에 따라 다름)을 처리하고 반환할 수 있습니다.</p>
<pre data-lang="typescript"><code>export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
) =&gt; {
  const appContext = await NestFactory.createApplicationContext(AppModule);
  const eventsService = appContext.get(EventsService);
  return eventsService.process(event);
};</code></pre>
`,
  en: `<p>Serverless computing is a cloud computing execution model in which the cloud provider allocates machine resources on demand, managing the servers on behalf of its customers. When an app is not in use, no computing resources are allocated to it. Pricing is based on the actual amount of resources the application consumes (<a href="https://en.wikipedia.org/wiki/Serverless_computing">source</a>).</p>
<p>With a <strong>serverless architecture</strong>, you focus on the individual functions in your application code. Services such as AWS Lambda, Google Cloud Functions, and Microsoft Azure Functions manage the physical hardware, the virtual machine operating system, and the web server software.</p>
<blockquote>
<p><strong>Hint</strong> This chapter doesn't cover the pros and cons of serverless functions, nor does it dive into the specifics of any cloud provider.</p>
</blockquote>
<h2 id="cold-start">Cold start</h2>
<p>A cold start is the first time your code runs in a while. Depending on your cloud provider, it may span several operations, from downloading the code and bootstrapping the runtime to running your code.
This process adds <strong>significant latency</strong>, depending on several factors such as the language and the number of packages your application requires.</p>
<p>Some of these factors are beyond your control, but there's still a lot you can do on your side to keep the cold start as short as possible.</p>
<p>While Nest is a fully-fledged framework designed for complex enterprise applications, it is also <strong>suitable for much "simpler" applications</strong> (or scripts). For example, with the <a href="#/standalone-applications">standalone applications</a> feature, you can use Nest's DI system in simple workers, CRON jobs, CLIs, or serverless functions.</p>
<h2 id="benchmarks">Benchmarks</h2>
<p>To better understand the cost of using Nest or other well-known libraries (like <code>express</code>) in serverless functions, let's compare how much time the Node.js runtime needs to run the following scripts:</p>
<pre data-lang="typescript"><code>// #1 Express
import express from 'express';

async function bootstrap() {
  const app = express();
  app.get('/', (req, res) =&gt; res.send('Hello world!'));
  await new Promise&lt;void&gt;((resolve) =&gt; app.listen(3000, resolve));
}
await bootstrap();

// #2 Nest (with @nestjs/platform-express)
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: ['error'] });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();

// #3 Nest as a Standalone application (no HTTP server)
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AppService } from './app.service.js';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error'],
  });
  console.log(app.get(AppService).getHello());
}
await bootstrap();

// #4 Raw Node.js script
async function bootstrap() {
  console.log('Hello world!');
}
await bootstrap();</code></pre>
<p>For all these scripts, we used the <code>tsc</code> (TypeScript) compiler, so the code remains unbundled (<code>webpack</code> isn't used).</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Express</td>
<td>0.0079s (7.9ms)</td>
</tr>
<tr>
<td>Nest with <code>@nestjs/platform-express</code></td>
<td>0.1974s (197.4ms)</td>
</tr>
<tr>
<td>Nest (standalone application)</td>
<td>0.1117s (111.7ms)</td>
</tr>
<tr>
<td>Raw Node.js script</td>
<td>0.0071s (7.1ms)</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Note</strong> Machine: MacBook Pro Mid 2014, 2.5 GHz Quad-Core Intel Core i7, 16 GB 1600 MHz DDR3, SSD.</p>
</blockquote>
<p>Now, let's repeat all benchmarks, this time using <code>webpack</code> to bundle the application into a single executable JavaScript file (if you have the <a href="#/cli/overview">Nest CLI</a> installed, run <code>nest build --webpack</code>).
Instead of the default <code>webpack</code> configuration that the Nest CLI ships with, we'll bundle all dependencies (<code>node_modules</code>) together, as follows:</p>
<pre data-lang="javascript"><code>module.exports = (options, webpack) =&gt; {
  const lazyImports = [
    '@nestjs/microservices',
    '@nestjs/microservices/microservices-module',
    '@nestjs/microservices/microservices-module.js',
    '@nestjs/websockets/socket-module',
    '@nestjs/websockets/socket-module.js',
    'class-validator',
    'class-transformer',
    'class-transformer/storage',
  ];

  return {
    ...options,
    externals: [],
    plugins: [
      ...options.plugins,
      new webpack.IgnorePlugin({
        checkResource(resource) {
          if (lazyImports.includes(resource)) {
            try {
              require.resolve(resource);
            } catch (err) {
              return true;
            }
          }
          return false;
        },
      }),
    ],
  };
};</code></pre>
<blockquote>
<p><strong>Hint</strong> To make the Nest CLI use this configuration, create a <code>webpack.config.js</code> file in the root directory of your project.</p>
</blockquote>
<p>With this configuration, we got the following results:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Express</td>
<td>0.0068s (6.8ms)</td>
</tr>
<tr>
<td>Nest with <code>@nestjs/platform-express</code></td>
<td>0.0815s (81.5ms)</td>
</tr>
<tr>
<td>Nest (standalone application)</td>
<td>0.0319s (31.9ms)</td>
</tr>
<tr>
<td>Raw Node.js script</td>
<td>0.0066s (6.6ms)</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Note</strong> Machine: MacBook Pro Mid 2014, 2.5 GHz Quad-Core Intel Core i7, 16 GB 1600 MHz DDR3, SSD.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> You can optimize it even further with additional code minification and optimization techniques (e.g., using <code>webpack</code> plugins).</p>
</blockquote>
<p>The way you compile your code (and whether you bundle it) has a significant impact on the overall startup time. With <code>webpack</code>, you can get the bootstrap time of a standalone Nest application (a starter project with one module, controller, and service) down to ~32ms on average, and down to ~81.5ms for a regular HTTP, Express-based NestJS app.</p>
<p>For a more complex Nest application, for example, one with 10 resources generated with the <code>$ nest g resource</code> schematic (10 modules, 10 controllers, 10 services, 20 DTO classes, and 50 HTTP endpoints, plus <code>AppModule</code>), the overall startup on the same machine takes approximately 0.1298s (129.8ms). Running a monolithic application as a serverless function rarely makes sense anyway, so treat this benchmark as an example of how the bootstrap time may increase as your application grows.</p>
<h2 id="runtime-optimizations">Runtime optimizations</h2>
<p>So far, we've covered compile-time optimizations. These are unrelated to the way you define providers and load Nest modules in your application, which plays an essential role as your application grows.</p>
<p>For example, imagine a database connection defined as an <a href="#/fundamentals/async-providers">asynchronous provider</a>. Async providers are designed to delay the application start until one or more asynchronous tasks complete.
If your serverless function needs 2s on average to connect to the database on bootstrap, your endpoint needs at least two extra seconds to send a response on a cold start, because it must wait until the connection is established.</p>
<p>In a <strong>serverless environment</strong>, where bootstrap time matters, you structure your providers somewhat differently.
For example, if you use Redis for caching only in certain scenarios, you probably shouldn't define the Redis connection as an async provider: it would slow down bootstrap even for function invocations that don't need it.</p>
<p>You can also lazy load entire modules with the <code>LazyModuleLoader</code> class, as described in the <a href="#/fundamentals/lazy-loading-modules">lazy-loading modules</a> chapter. Caching is a good example here too.
Imagine that your application has a <code>CacheModule</code> that connects to Redis and exports a <code>CacheService</code> for interacting with the Redis storage. If not every function invocation needs it,
you can load it lazily, on demand. This way, all invocations that don't require caching get a faster startup time on a cold start.</p>
<pre data-lang="typescript"><code>if (request.method === RequestMethod[RequestMethod.GET]) {
  const { CacheModule } = await import('./cache.module.js');
  const moduleRef = await this.lazyModuleLoader.load(() =&gt; CacheModule);

  const { CacheService } = await import('./cache.service.js');
  const cacheService = moduleRef.get(CacheService);

  return cacheService.get(ENDPOINT_KEY);
}</code></pre>
<p>Another example is a webhook or worker that performs different operations depending on specific conditions (e.g., input arguments).
In this case, you can add a condition inside your route handler that lazily loads the appropriate module for the specific function invocation, and load every other module lazily as well.</p>
<pre data-lang="typescript"><code>if (workerType === WorkerType.A) {
  const { WorkerAModule } = await import('./worker-a.module.js');
  const moduleRef = await this.lazyModuleLoader.load(() =&gt; WorkerAModule);
  // ...
} else if (workerType === WorkerType.B) {
  const { WorkerBModule } = await import('./worker-b.module.js');
  const moduleRef = await this.lazyModuleLoader.load(() =&gt; WorkerBModule);
  // ...
}</code></pre>
<h2 id="example-integration">Example integration</h2>
<p>What your application's entry file (typically <code>main.ts</code>) should look like <strong>depends on several factors</strong>, so <strong>there's no single template</strong> that works for every scenario.
For example, the initialization file required to spin up your serverless function varies by cloud provider (AWS, Azure, GCP, etc.).
Also, your application's code looks different depending on whether you want to run a typical HTTP application with multiple routes/endpoints or provide a single route (or execute a specific portion of code).
For example, for the endpoint-per-function approach, you could use <code>NestFactory.createApplicationContext()</code> instead of booting the HTTP server, setting up middleware, etc.</p>
<p>For illustration purposes, we'll integrate Nest (using <code>@nestjs/platform-express</code>, and therefore spinning up the whole, fully functional HTTP router)
with the <a href="https://www.serverless.com/">Serverless</a> framework (in this case, targeting AWS Lambda). As mentioned earlier, your code will differ depending on the cloud provider you choose, among many other factors.</p>
<p>First, install the required packages:</p>
<pre data-lang="bash"><code>$ npm i @codegenie/serverless-express
$ npm i -D @types/aws-lambda serverless-offline</code></pre>
<blockquote>
<p><strong>Hint</strong> To speed up development cycles, we install the <code>serverless-offline</code> plugin, which emulates AWS Lambda and API Gateway locally.</p>
</blockquote>
<p>Once the installation is complete, create the <code>serverless.yml</code> file to configure the Serverless framework:</p>
<pre data-lang="yaml"><code>service: serverless-example

plugins:
  - serverless-offline

provider:
  name: aws
  runtime: nodejs22.x

functions:
  main:
    handler: dist/main.handler
    events:
      - http:
          method: ANY
          path: /
      - http:
          method: ANY
          path: '{proxy+}'</code></pre>
<blockquote>
<p><strong>Hint</strong> To learn more about the Serverless framework, visit the <a href="https://www.serverless.com/framework/docs/">official documentation</a>.</p>
</blockquote>
<p>With this in place, open the <code>main.ts</code> file and update the bootstrap code with the required boilerplate:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { configure } from '@codegenie/serverless-express';
import type { Callback, Context, Handler } from 'aws-lambda';
import { AppModule } from './app.module.js';

let server: Handler;

async function bootstrap(): Promise&lt;Handler&gt; {
  const app = await NestFactory.create(AppModule);
  await app.init();

  const expressApp = app.getHttpAdapter().getInstance();
  return configure({ app: expressApp });
}

export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
) =&gt; {
  server = server ?? (await bootstrap());
  return server(event, context, callback);
};</code></pre>
<blockquote>
<p><strong>Hint</strong> To create multiple serverless functions that share common modules, we recommend using the <a href="#/cli/monorepo#monorepo-mode">CLI monorepo mode</a>.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> If you use the <code>@nestjs/swagger</code> package, serving the Swagger UI from a serverless function requires one extra step. Behind API Gateway, the request's <code>originalUrl</code> may lack the trailing slash Swagger UI expects, which causes an endless redirect loop. Register a middleware that restores it <strong>before</strong> calling <code>SwaggerModule.setup()</code>:</p>
<pre data-lang="typescript"><code>app.use((req, res, next) =&gt; {
  if (req.originalUrl === '/swagger') {
    req.originalUrl = '/swagger/';
  }
  next();
});</code></pre>
</blockquote>
<p>Next, make sure the <code>esModuleInterop</code> option is enabled in your <code>tsconfig.json</code> file so that the <code>@codegenie/serverless-express</code> package loads properly (projects generated with <code>nest new</code> enable it by default).</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    ...
    "esModuleInterop": true
  }
}</code></pre>
<p>Now build the application (with <code>nest build</code> or <code>tsc</code>) and use the <code>serverless</code> CLI to start the Lambda function locally:</p>
<pre data-lang="bash"><code>$ npm run build
$ npx serverless offline</code></pre>
<p>Once the application is running, open your browser and navigate to <code>http://localhost:3000/dev/[ANY_ROUTE]</code>, where <code>[ANY_ROUTE]</code> is any endpoint registered in your application.</p>
<p>The sections above show that bundling your app with <code>webpack</code> can have a significant impact on the overall bootstrap time.
To make it work with this example, the bundle must expose the exported <code>handler</code> function. Starting with <code>@nestjs/cli</code> v12.0.8, the default <code>webpack</code> configuration does this by setting <code>output.library.type</code> to <code>commonjs2</code>, as long as your <code>webpack.config.js</code> keeps <code>...options.output</code> when it overrides <code>output</code>.
With older versions of the CLI, or with a configuration that doesn't extend <code>options.output</code>, add a few more settings to your <code>webpack.config.js</code> file. In particular, set the <code>output.libraryTarget</code> property to <code>commonjs2</code>.</p>
<pre data-lang="javascript"><code>return {
  ...options,
  externals: [],
  output: {
    ...options.output,
    libraryTarget: 'commonjs2',
  },
  // ... the rest of the configuration
};</code></pre>
<p>With this in place, run <code>$ nest build --webpack</code> to compile your function's code (and then <code>$ npx serverless offline</code> to test it).</p>
<p>We also recommend (but <strong>don't require</strong>, as it slows down the build) installing the <code>terser-webpack-plugin</code> package and overriding its configuration to keep class names intact when minifying your production build. Otherwise, <code>class-validator</code> may behave incorrectly in your application.</p>
<pre data-lang="javascript"><code>const TerserPlugin = require('terser-webpack-plugin');

return {
  ...options,
  externals: [],
  optimization: {
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          keep_classnames: true,
        },
      }),
    ],
  },
  output: {
    ...options.output,
    libraryTarget: 'commonjs2',
  },
  // ... the rest of the configuration
};</code></pre>
<h2 id="using-standalone-application-feature">Using standalone application feature</h2>
<p>Alternatively, if you want to keep your function lightweight and don't need any HTTP-related features (routing, but also guards, interceptors, pipes, etc.),
use <code>NestFactory.createApplicationContext()</code> (as mentioned earlier) instead of running the entire HTTP server (and <code>express</code> under the hood):</p>
<pre data-lang='typescript title="main.ts"'><code>import { HttpStatus } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { Callback, Context, Handler } from 'aws-lambda';
import { AppModule } from './app.module.js';
import { AppService } from './app.service.js';

export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
) =&gt; {
  const appContext = await NestFactory.createApplicationContext(AppModule);
  const appService = appContext.get(AppService);

  return {
    body: appService.getHello(),
    statusCode: HttpStatus.OK,
  };
};</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>NestFactory.createApplicationContext()</code> doesn't wrap controller methods with enhancers (guards, interceptors, etc.). If you need enhancers, use the <code>NestFactory.create()</code> method.</p>
</blockquote>
<p>You could also pass the <code>event</code> object to a provider, such as an <code>EventsService</code>, that processes it and returns a corresponding value (depending on the input and your business logic).</p>
<pre data-lang="typescript"><code>export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
) =&gt; {
  const appContext = await NestFactory.createApplicationContext(AppModule);
  const eventsService = appContext.get(EventsService);
  return eventsService.process(event);
};</code></pre>
`
})
