registerDocument("/middleware", {
  ko: `<p>미들웨어는 라우트 핸들러보다 먼저 호출되는 함수입니다. 요청과 응답 객체에 접근하고, 요청과 응답을 처리하는 과정에서 다음 미들웨어를 호출할 수 있습니다. 다음 함수는 보통 <strong>next</strong> 변수로 전달받아 <code>next()</code>로 실행합니다. <a href="https://expressjs.com/en/4x/api.html#req">↗ request</a> <a href="https://expressjs.com/en/4x/api.html#res">↗ response</a></p>
<figure><img alt="Middleware" class="illustrative-image" loading="lazy" src="assets/Middlewares_1.png"/></figure>
<p>Nest의 기본 미들웨어는 <a href="https://expressjs.com/en/guide/using-middleware.html">Express</a> 미들웨어와 같습니다. 공식 Express 문서에는 미들웨어의 기능이 다음과 같이 설명되어 있습니다.</p>
<blockquote class="external">미들웨어 함수는 다음 작업을 수행할 수 있습니다.<ul>
<li>임의의 코드를 실행합니다.</li>
<li>요청 객체와 응답 객체를 변경합니다.</li>
<li>요청과 응답의 처리 과정을 종료합니다.</li>
<li>다음 미들웨어를 호출합니다.</li>
<li>현재 미들웨어 함수가 요청 응답 주기를 종료하지 않으면 <code>next()</code>을 호출해야 다음 미들웨어 함수에 제어를 전달해야 합니다. 그렇지 않으면, 요청은 걸려 져질 것입니다.</li>
</ul>
</blockquote>
<p>사용자 정의 Nest 미들웨어를 <code>@Injectable()</code> 데코레이터로 기능 또는 클래스로 구현합니다. 클래스는 <code>NestMiddleware</code> 인터페이스를 구현해야하며, 함수는 특별한 요구 사항이 없습니다. 간단한 미들웨어 클래스를 구현하여 시작합시다.</p>
<blockquote>
<p>경고 Express 및 Fastify 핸들 미들웨어를 다르게 제공하고 Node adapter는 Express 서명을 사용합니다. <a href="#/http/performance#middleware">HTTP 어댑터</a> 장을 참조하십시오.</p>
</blockquote>
<pre data-lang='typescript title="logger.middleware.ts"'><code>import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Request...');
    next();
  }
}</code></pre>
<pre data-lang='javascript title="logger.middleware.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerMiddleware {
  use(req, res, next) {
    console.log('Request...');
    next();
  }
}</code></pre>
<h2 id="dependency-injection">의존성 주입</h2>
<p>Nestware는 완전 의존성 주입을 지원합니다. 프로바이더와 관제사 같이, 미들웨어 종류는 동일한 단위 안에 유효한 종속력을 주입할 수 있습니다. 보통, 종속은 <code>constructor</code>을 통해 주입됩니다.</p>
<h2 id="applying-middleware">중간웨어를 적용하는 설명.</h2>
<p>Middleware는 <code>@Module()</code> 데코레이터에 등록되지 않습니다. 대신 모듈 클래스의 <code>configure()</code> 메소드에서 설정하십시오. 미들웨어를 포함하는 모듈은 <code>NestModule</code> 인터페이스를 구현해야 합니다. <code>LoggerMiddleware</code> 레벨에서 <code>AppModule</code>를 설정하자.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('cats');
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { Module } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {
  configure(consumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('cats');
  }
}</code></pre>
<p>위의 예에서 <code>LoggerMiddleware</code>은 <code>CatsController</code>에서 정의 된 <code>/cats</code> 라우트 핸들러에 적용됩니다. 특정 요청 <code>method</code>에 미들웨어를 제한하려면 <code>path</code> 루트와 <code>method</code> <code>forRoutes()</code> <code>method</code>를 포함하는 객체를 통과하십시오. 아래 예는 <code>RequestMethod</code> enum을 사용하여 원하는 요청 <code>method</code>를 참조합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, RequestMethod, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'cats', method: RequestMethod.GET });
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { Module, RequestMethod } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {
  configure(consumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'cats', method: RequestMethod.GET });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>configure()</code> 방법은 비동기 일 수 있습니다. <code>async</code>에서 <code>await</code>로 결정하면 방법 몸 안쪽에 비동기 작동이 완료됩니다.</p>
</blockquote>
<blockquote>
<p>Express 및 Node 어댑터를 사용하여 Nest는 <code>json</code> 및 <code>urlencoded</code> 바디 패서저 (<code>express.json()</code> 및 <code>express.urlencoded()</code> Express, Node의 어댑터 내장 패서더)를 기본적으로 등록합니다. <code>MiddlewareConsumer</code>를 통해 이러한 패서를 사용자 정의하려면 <code>bodyParser</code> 옵션 설정으로 <code>false</code>을 설정하여 기본을 비활성화하여 <code>NestFactory.create()</code>을 사용하여 애플리케이션을 만들 수 있습니다.</p>
</blockquote>
<h2 id="route-wildcards">와일드카드 경로</h2>
<p>Middleware는 패턴 기반 노선도 지원합니다. 예를 들어, 와일드카드(<code>*splat</code>)는 경로의 문자의 조합을 일치합니다. 다음 예에서, 미들웨어는 <code>abcd/</code>로 시작하는 모든 경로에 대해 실행되며, 많은 문자가 따르는 방법에 관계없이.</p>
<pre data-lang="typescript"><code>forRoutes({
  path: 'abcd/*splat',
  method: RequestMethod.ALL,
});</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>splat</code>은 와일드 카드 매개 변수의 이름이며 특별한 의미가 없습니다. 당신은 어떤 이름, 예를 들어, <code>*wildcard</code>를 사용할 수 있습니다.</p>
</blockquote>
<p><code>'abcd/*splat'</code> 경로는 <code>abcd/1</code>, <code>abcd/123</code>, <code>abcd/abc</code> 등과 일치합니다<code>.</code> 문자열 기반 경로는 hyphen (<code>-</code>)와 dot (<code>.</code>)을 표현합니다<code>.</code> 그러나, <code>abcd/</code> 추가 문자가 일치하지 않습니다<code>.</code> 그것을 일치하기 위해, 선택적으로 놋쇠에 있는 wildcard를 감싸십시오:</p>
<pre data-lang="typescript"><code>forRoutes({
  path: 'abcd/{*splat}',
  method: RequestMethod.ALL,
});</code></pre>
<blockquote>
<p>경고 A 일반 문자열 경로는 어댑터를 통해 다른 하위 경로 일치. Express 및 Node 어댑터로 <code>forRoutes('cats')</code>은 <code>/cats/breed</code>와 같은 하위 경로에 대한 미들웨어를 실행합니다. Fastify로, 그것은 <code>/cats</code> 만 일치합니다. <code>/cats</code>과 모든 어댑터에 대한 하위 경로에 일치하려면, 옵션 와일드 카드 내부 슬래시를 넣어 : <code>forRoutes('cats{/*splat&amp;#125;')</code>.</p>
</blockquote>
<h2 id="middleware-consumer">Middleware 소비자</h2>
<p><code>MiddlewareConsumer</code>은 중간체를 관리하기 위해 여러 내장 방법을 제공하는 헬퍼 클래스입니다. 그들 모두는 유창한 작풍에서 <strong>chained</strong> 할 수 있습니다. <code>forRoutes()</code> 방법은 단일 문자열, 여러 문자열, <code>RouteInfo</code> 객체, <strong>컨트롤러</strong> 클래스 또는 여러 컨트롤러 클래스를 수용합니다. 대부분의 경우, 컨트롤러의 comma-separated 목록을 전달할 수 있습니다. 아래는 단일 컨트롤러와 예입니다. <a href="https://en.wikipedia.org/wiki/Fluent_interface">↗ fluent style</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';
import { CatsController } from './cats/cats.controller.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes(CatsController);
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { Module } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';
import { CatsController } from './cats/cats.controller.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {
  configure(consumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes(CatsController);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>apply()</code> 방법은 단일 미들웨어 또는 여러 가지 인수를 허용하여 여러 미들웨어를 지정합니다. <a href="#/middleware#multiple-middleware">↗ multiple middleware</a></p>
</blockquote>
<h2 id="excluding-routes">예외 경로</h2>
<p>미들웨어가 적용된 특정 루트를 제외하고, <strong>exclude</strong>() 메소드를 사용합니다. 단일 문자열, 여러 문자열, 또는 <code>RouteInfo</code> 객체를 허용하여 경로를 제외합니다.</p>
<pre data-lang="typescript"><code>consumer
  .apply(LoggerMiddleware)
  .exclude(
    { path: 'cats', method: RequestMethod.GET },
    { path: 'cats', method: RequestMethod.POST },
    'cats/{*splat}',
  )
  .forRoutes(CatsController);</code></pre>
<p>위의 예로 <code>LoggerMiddleware</code>은 <code>CatsController</code> 내부에 정의 된 모든 경로에 바인딩되어 <code>exclude()</code> 메소드에 전달 된 세 항목과 일치합니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>exclude()</code> 방법은 경로 투-regexp 패키지를 사용하여 와일드 카드 매개 변수를 지원합니다. <a href="https://github.com/pillarjs/path-to-regexp#parameters">↗ path-to-regexp</a></p>
</blockquote>
<p><code>exclude()</code>로 전달된 경로는 글로벌 접두사 없이 선언되며, 이 경로가 제외되지 않는 한 Nest adds는 제외됩니다. 예외가 글로벌 접두사에서 제외되는 경로와 매개 변수나 와일드카드가 없는 경우, 중간웨어는 접두사 없이 제공된 경로로 건너갑니다. 이 경기는 라우터의 경우 감도를 따릅니다. <a href="#/faq/global-prefix">↗ global prefix</a></p>
<pre data-lang="typescript"><code>// main.ts
app.setGlobalPrefix('api', { exclude: ['health', 'health/ready'] });

// app.module.ts
consumer
  .apply(LoggerMiddleware)
  .exclude('health', 'health/*splat')
  .forRoutes('*splat');</code></pre>
<p><code>health/*splat</code>은 <code>/health/ready</code>의 중간웨어를 건너 뛰고 있습니다. <code>/health</code> 자체와 일치하지 않습니다. <code>health</code>는 목록으로 만들어졌습니다.</p>
<p><code>:lang/login</code>과 같은 매개 변수를 시작 하는 경로는 글로벌 접두사 및 버전을 포함하여 요청의 전체 경로에 일치하므로 예상보다 더 많은 경로를 제외할 수 있습니다. 정적 텍스트로 경로를 시작하세요. NestJS v12.7부터, 와일드카드로 시작되는 경로는 단일 와일드카드(<code>*path</code> 또는 <code>{*path}</code>)만이 글로벌 접두사 및 버전 없이 일치합니다.</p>
<h2 id="functional-middleware">Functional Middleware</h2>
<p><code>LoggerMiddleware</code> 클래스는 최소입니다: 회원이 없습니다, 추가 방법, 의존도 없습니다. 이 같은 Middleware는 클래스 대신 일반 함수로 정의 할 수 있습니다. 이 유형의 미들웨어는 기능 미들웨어라고합니다. 로그거 미들웨어를 클래스에서 함수로 변환하자는 차이를 설명합니다.</p>
<pre data-lang='typescript title="logger.middleware.ts"'><code>import type { Request, Response, NextFunction } from 'express';

export function logger(req: Request, res: Response, next: NextFunction) {
  console.log('Request...');
  next();
}</code></pre>
<pre data-lang='javascript title="logger.middleware.js"'><code>export function logger(req, res, next) {
  console.log('Request...');
  next();
}</code></pre>
<p>그런 다음 <code>AppModule</code> 내의 사용 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>consumer
  .apply(logger)
  .forRoutes(CatsController);</code></pre>
<blockquote>
<p>힌트는 기능적인 미들웨어를 사용하여 어떤 의존도가 필요하지 않습니다.</p>
</blockquote>
<h2 id="multiple-middleware">여러 중간체</h2>
<p>순차적으로 실행되는 여러 중간체를 바인딩하려면 <code>apply()</code> 메소드에 comma-separated 목록을 전달하십시오.</p>
<pre data-lang="typescript"><code>consumer.apply(cors(), helmet(), logger).forRoutes(CatsController);</code></pre>
<h2 id="global-middleware">Global Middleware</h2>
<p>한 번에 모든 등록 된 경로에 미들웨어를 바인딩하려면 <code>use()</code> 인스턴스의 <code>INestApplication</code> 메소드를 사용하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.use(logger);
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p>앱.use()에 등록된 <strong>Hint</strong> Global Middleware는 DI 컨테이너에 액세스할 수 없으므로 기능적인 미들웨어를 사용하십시오. 또는 클래스 미들웨어를 사용 하 고 <code>AppModule</code> (또는 다른 모듈) 내에서 <code>.forRoutes('*')</code>와 바인딩. <a href="#/middleware#functional-middleware">↗ functional middleware</a></p>
</blockquote>
<h2 id="error-handling">오류 처리</h2>
<p>미들웨어가 예외를 끊을 때, Nest의 예외 레이어가 그것을 잡아서 적절한 응답을 보내면, 라우트 핸들러에서 던져지는 예외를 제외하고는 안됩니다. 권장된 접근법은 <code>HttpException</code> (또는 <code>UnauthorizedException</code>와 같은 내장 하위 클래스)를 던지고 있습니다. <a href="#/exception-filters">↗ exceptions layer</a></p>
<pre data-lang='typescript title="auth.middleware.ts"'><code>import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    if (!req.headers.authorization) {
      throw new UnauthorizedException();
    }
    next();
  }
}</code></pre>
<pre data-lang='javascript title="auth.middleware.js"'><code>import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthMiddleware {
  use(req, res, next) {
    if (!req.headers.authorization) {
      throw new UnauthorizedException();
    }
    next();
  }
}</code></pre>
<p>미들웨어가 비동기 인 경우 <code>use()</code>을 <code>async</code>로 선언합니다 (또는 <code>Promise</code>) 그래서 거부 된 약속은 예외 층으로 전달됩니다 :</p>
<pre data-lang='typescript title="auth.middleware.ts"'><code>@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly authService: AuthService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const user = await this.authService.verify(req.headers.authorization);
    if (!user) {
      throw new UnauthorizedException();
    }
    req['user'] = user;
    next();
  }
}</code></pre>
<p><code>next()</code>에 오류를 전달할 수 있습니다. 콜백을 통해 실패를 보고 기존의 Express-style 미들웨어를 감싸는 것이 유용합니다.</p>
<pre data-lang="typescript"><code>use(req: Request, res: Response, next: NextFunction) {
  if (!req.headers.authorization) {
    return next(new UnauthorizedException());
  }
  next();
}</code></pre>
<blockquote>
<p>handler 의 앞에 미들웨어가 선택되기 전에 실행되기 때문에, 세계 예외 필터(<code>app.useGlobalFilters()</code> 또는 <code>APP_FILTER</code> 토큰으로 등록)는 미들웨어에서 버려진 예외를 잡아. 방법-경로 및 컨트롤러-경로 필터는 <code>@UseFilters()</code>을 가진 중간 파일 클래스에 부합하지 않고, 바인딩 필터가 지원되지 않습니다.</p>
</blockquote>
<blockquote>
<p><code>app.use()</code>에 등록 된 <strong>Hint</strong> Middleware는 Nest의 <code>MiddlewareModule</code>에 의해 명시되지 않은 HTTP 플랫폼 (Express 또는 Fastify)에 의해 처리됩니다. Prefer throwing errors (또는 <code>next(err)</code>를 호출) midware 경계 <code>MiddlewareConsumer</code>, 그래서 예외 레이어를 처리 할 수 있습니다.</p>
</blockquote>
`,
  en: `<p>Middleware is a function that is called <strong>before</strong> the route handler. Middleware functions have access to the <a href="https://expressjs.com/en/4x/api.html#req">request</a> and <a href="https://expressjs.com/en/4x/api.html#res">response</a> objects, and to the <code>next()</code> middleware function in the application's request-response cycle. The <strong>next</strong> middleware function is commonly denoted by a variable named <code>next</code>.</p>
<figure><img alt="Middleware" class="illustrative-image" loading="lazy" src="assets/Middlewares_1.png"/></figure>
<p>By default, Nest middleware is equivalent to <a href="https://expressjs.com/en/guide/using-middleware.html">Express</a> middleware. The official Express documentation describes the capabilities of middleware as follows:</p>
<blockquote class="external">
  Middleware functions can perform the following tasks:
  <ul>
<li>execute any code.</li>
<li>make changes to the request and the response objects.</li>
<li>end the request-response cycle.</li>
<li>call the next middleware function in the stack.</li>
<li>if the current middleware function does not end the request-response cycle, it must call <code>next()</code> to
      pass control to the next middleware function. Otherwise, the request will be left hanging.</li>
</ul>
</blockquote>
<p>You implement custom Nest middleware either as a function or as a class with the <code>@Injectable()</code> decorator. A class should implement the <code>NestMiddleware</code> interface, while a function has no special requirements. Let's start by implementing a simple middleware class.</p>
<blockquote>
<p><strong>Warning</strong> Express and Fastify handle middleware differently and provide different method signatures, while the Node adapter uses the Express signature. See the <a href="#/http/performance#middleware">HTTP adapters</a> chapter for details.</p>
</blockquote>
<pre data-lang='typescript title="logger.middleware.ts"'><code>import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Request...');
    next();
  }
}</code></pre>
<pre data-lang='javascript title="logger.middleware.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerMiddleware {
  use(req, res, next) {
    console.log('Request...');
    next();
  }
}</code></pre>
<h2 id="dependency-injection">Dependency injection</h2>
<p>Nest middleware fully supports dependency injection. Like providers and controllers, middleware classes can <strong>inject dependencies</strong> that are available within the same module. As usual, dependencies are injected through the <code>constructor</code>.</p>
<h2 id="applying-middleware">Applying middleware</h2>
<p>Middleware is not registered in the <code>@Module()</code> decorator. Instead, you set it up in the <code>configure()</code> method of the module class. Modules that include middleware must implement the <code>NestModule</code> interface. Let's set up the <code>LoggerMiddleware</code> at the <code>AppModule</code> level.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('cats');
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { Module } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {
  configure(consumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('cats');
  }
}</code></pre>
<p>In the example above, the <code>LoggerMiddleware</code> is applied to the <code>/cats</code> route handlers defined in the <code>CatsController</code>. To restrict middleware to a particular request method, pass an object containing the route <code>path</code> and the request <code>method</code> to the <code>forRoutes()</code> method. The example below imports the <code>RequestMethod</code> enum to reference the desired request method.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, RequestMethod, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'cats', method: RequestMethod.GET });
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { Module, RequestMethod } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {
  configure(consumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'cats', method: RequestMethod.GET });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>configure()</code> method can be asynchronous. Declare it with <code>async</code> to <code>await</code> the completion of an asynchronous operation inside the method body.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> With the Express and Node adapters, Nest registers the <code>json</code> and <code>urlencoded</code> body parsers (<code>express.json()</code> and <code>express.urlencoded()</code> on Express, the adapter's built-in parsers on Node) by default. To customize these parsers through the <code>MiddlewareConsumer</code>, disable the defaults by setting the <code>bodyParser</code> option to <code>false</code> when creating the application with <code>NestFactory.create()</code>.</p>
</blockquote>
<h2 id="route-wildcards">Route wildcards</h2>
<p>Middleware also supports pattern-based routes. For example, the named wildcard (<code>*splat</code>) matches any combination of characters in a route. In the following example, the middleware runs for any route that starts with <code>abcd/</code>, regardless of how many characters follow.</p>
<pre data-lang="typescript"><code>forRoutes({
  path: 'abcd/*splat',
  method: RequestMethod.ALL,
});</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>splat</code> is only the name of the wildcard parameter and has no special meaning. You can use any name, e.g., <code>*wildcard</code>.</p>
</blockquote>
<p>The <code>'abcd/*splat'</code> route path matches <code>abcd/1</code>, <code>abcd/123</code>, <code>abcd/abc</code>, and so on. String-based paths interpret the hyphen (<code>-</code>) and the dot (<code>.</code>) literally. However, <code>abcd/</code> with no additional characters does not match. To match it as well, wrap the wildcard in braces to make it optional:</p>
<pre data-lang="typescript"><code>forRoutes({
  path: 'abcd/{*splat}',
  method: RequestMethod.ALL,
});</code></pre>
<blockquote>
<p><strong>Warning</strong> A plain string path matches subpaths differently across adapters. With Express and the Node adapter, <code>forRoutes('cats')</code> also runs the middleware for subpaths like <code>/cats/breed</code>. With Fastify, it matches only <code>/cats</code>. To match <code>/cats</code> and its subpaths on every adapter, put the slash inside the optional wildcard: <code>forRoutes('cats{/*splat&amp;#125;')</code>.</p>
</blockquote>
<h2 id="middleware-consumer">Middleware consumer</h2>
<p>The <code>MiddlewareConsumer</code> is a helper class that provides several built-in methods to manage middleware. All of them can be <strong>chained</strong> in the <a href="https://en.wikipedia.org/wiki/Fluent_interface">fluent style</a>. The <code>forRoutes()</code> method accepts a single string, multiple strings, a <code>RouteInfo</code> object, a controller class, or multiple controller classes. In most cases, you'll pass a comma-separated list of <strong>controllers</strong>. Below is an example with a single controller:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';
import { CatsController } from './cats/cats.controller.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes(CatsController);
  }
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { Module } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';
import { CatsController } from './cats/cats.controller.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {
  configure(consumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes(CatsController);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>apply()</code> method accepts either a single middleware or multiple arguments to specify <a href="#/middleware#multiple-middleware">multiple middleware</a>.</p>
</blockquote>
<h2 id="excluding-routes">Excluding routes</h2>
<p>To <strong>exclude</strong> certain routes from having middleware applied, use the <code>exclude()</code> method. It accepts a single string, multiple strings, or a <code>RouteInfo</code> object that identifies the routes to exclude:</p>
<pre data-lang="typescript"><code>consumer
  .apply(LoggerMiddleware)
  .exclude(
    { path: 'cats', method: RequestMethod.GET },
    { path: 'cats', method: RequestMethod.POST },
    'cats/{*splat}',
  )
  .forRoutes(CatsController);</code></pre>
<p>With the example above, <code>LoggerMiddleware</code> is bound to all routes defined inside <code>CatsController</code> <strong>except</strong> those matching the three entries passed to the <code>exclude()</code> method.</p>
<blockquote>
<p><strong>Hint</strong> The <code>exclude()</code> method supports wildcard parameters using the <a href="https://github.com/pillarjs/path-to-regexp#parameters">path-to-regexp</a> package.</p>
</blockquote>
<p>Paths passed to <code>exclude()</code> are declared without the <a href="#/faq/global-prefix">global prefix</a>, which Nest adds unless the route is excluded from it. If an exclusion matches a path that is excluded from the global prefix and has no parameters or wildcards, the middleware is also skipped for that path, which is served without the prefix. This match follows the case sensitivity of the router.</p>
<pre data-lang="typescript"><code>// main.ts
app.setGlobalPrefix('api', { exclude: ['health', 'health/ready'] });

// app.module.ts
consumer
  .apply(LoggerMiddleware)
  .exclude('health', 'health/*splat')
  .forRoutes('*splat');</code></pre>
<p>Here, <code>health/*splat</code> also skips the middleware for <code>/health/ready</code>. It doesn't match <code>/health</code> itself, so <code>health</code> is listed as well.</p>
<p>A path that starts with a parameter, such as <code>:lang/login</code>, is matched against the whole path of the request, including the global prefix and the version, so it may exclude more routes than you expect. Start the path with static text where you can. Starting with NestJS v12.7, of the paths that start with a wildcard, only a single wildcard (<code>*path</code> or <code>{*path}</code>) is matched without the global prefix and the version.</p>
<h2 id="functional-middleware">Functional middleware</h2>
<p>The <code>LoggerMiddleware</code> class we've been using is minimal: it has no members, no additional methods, and no dependencies. Middleware like this can be defined as a plain function instead of a class. This type of middleware is called <strong>functional middleware</strong>. Let's convert the logger middleware from a class into a function to illustrate the difference:</p>
<pre data-lang='typescript title="logger.middleware.ts"'><code>import type { Request, Response, NextFunction } from 'express';

export function logger(req: Request, res: Response, next: NextFunction) {
  console.log('Request...');
  next();
}</code></pre>
<pre data-lang='javascript title="logger.middleware.js"'><code>export function logger(req, res, next) {
  console.log('Request...');
  next();
}</code></pre>
<p>Then use it within the <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>consumer
  .apply(logger)
  .forRoutes(CatsController);</code></pre>
<blockquote>
<p><strong>Hint</strong> Consider using <strong>functional middleware</strong> whenever your middleware doesn't need any dependencies.</p>
</blockquote>
<h2 id="multiple-middleware">Multiple middleware</h2>
<p>To bind multiple middleware that execute sequentially, pass a comma-separated list to the <code>apply()</code> method:</p>
<pre data-lang="typescript"><code>consumer.apply(cors(), helmet(), logger).forRoutes(CatsController);</code></pre>
<h2 id="global-middleware">Global middleware</h2>
<p>To bind middleware to every registered route at once, use the <code>use()</code> method of the <code>INestApplication</code> instance:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.use(logger);
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p><strong>Hint</strong> Global middleware registered with <code>app.use()</code> cannot access the DI container, so use <a href="#/middleware#functional-middleware">functional middleware</a> there. Alternatively, use a class middleware and bind it with <code>.forRoutes('*')</code> within the <code>AppModule</code> (or any other module).</p>
</blockquote>
<h2 id="error-handling">Error handling</h2>
<p>When middleware throws an exception, Nest's <a href="#/exception-filters">exceptions layer</a> catches it and sends an appropriate response, just as it does for exceptions thrown from a route handler. The recommended approach is to throw an <code>HttpException</code> (or a built-in subclass such as <code>UnauthorizedException</code>):</p>
<pre data-lang='typescript title="auth.middleware.ts"'><code>import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    if (!req.headers.authorization) {
      throw new UnauthorizedException();
    }
    next();
  }
}</code></pre>
<pre data-lang='javascript title="auth.middleware.js"'><code>import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthMiddleware {
  use(req, res, next) {
    if (!req.headers.authorization) {
      throw new UnauthorizedException();
    }
    next();
  }
}</code></pre>
<p>If the middleware is asynchronous, declare <code>use()</code> as <code>async</code> (or return a <code>Promise</code>) so that a rejected promise is forwarded to the exceptions layer:</p>
<pre data-lang='typescript title="auth.middleware.ts"'><code>@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly authService: AuthService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const user = await this.authService.verify(req.headers.authorization);
    if (!user) {
      throw new UnauthorizedException();
    }
    req['user'] = user;
    next();
  }
}</code></pre>
<p>You can also pass the error to <code>next()</code>. This is useful when wrapping existing Express-style middleware that reports failures through the callback:</p>
<pre data-lang="typescript"><code>use(req: Request, res: Response, next: NextFunction) {
  if (!req.headers.authorization) {
    return next(new UnauthorizedException());
  }
  next();
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Because middleware runs before a route handler is selected, only <strong>global</strong> exception filters (registered with <code>app.useGlobalFilters()</code> or the <code>APP_FILTER</code> token) catch exceptions thrown from middleware. Method-scoped and controller-scoped filters are not invoked, and binding filters to a middleware class with <code>@UseFilters()</code> is not supported.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Middleware registered with <code>app.use()</code> is handled by the underlying HTTP platform (Express or Fastify), not by Nest's <code>MiddlewareModule</code>. Prefer throwing errors (or calling <code>next(err)</code>) from middleware bound with the <code>MiddlewareConsumer</code>, so that the exceptions layer can process them.</p>
</blockquote>
`
})
