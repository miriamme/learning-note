registerDocument("/microservices/pre-request-hooks", {
  ko: `<p>Pre-request Hooks는 패턴 핸들러의 모든 주장에 모든 증강 (가드, 인터셉터 및 파이프) 전에 실행되는 기능입니다. HTTP 미들웨어와 동일하게 마이크로서비스는: 파이프라인의 감시와 나머지에 볼 수 있어야 하는 per-request context를 설치하기 위한 장소.</p>
<blockquote>
<p><strong>Hint</strong> <code>PreRequestHook</code> 인터페이스는 <code>@nestjs/common</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>Hooks는 다음 순서의 시작에 실행합니다:</p>
<pre data-lang="text"><code>Incoming message
  └─ Pre-request hooks  (registration order)
       └─ Guards
            └─ Interceptors
                 └─ Pipes
                      └─ Handler</code></pre>
<p>후크 안쪽에 버려지는 예외는 파이프라인의 나머지를 커버하는 동일한 래퍼에 의해 붙잡습니다, 그래서 당신의 기존 <a href="#/microservices/exception-filters">예외 필터</a>는 여분 윤곽 없이 그(것)들을 취급합니다.</p>
<h2 id="binding-hooks">Binding Hooks</h2>
<p>마이크로서비스가 초기화되기 전에, <code>registerPreRequestHook()</code> 메소드를 가진 마이크로서비스 인스턴스에 Hook을 등록하십시오. (즉, <code>app.listen()</code> 또는 <code>app.init()</code>)를 호출하기 전에. 초기화가 무시되고 Nest가 경고를 기록 한 후 Hooks. 등록 주문에 쌓아 올린 후크를 여러 번 호출합니다.</p>
<p>각 걸이는 <code>ExecutionContext</code>와 <code>next</code> 기능을 받습니다. <code>next()</code>를 <code>next</code> 후크에 사전 또는, 후크가 남아있을 때, 가드 → 인터셉터 → 파이프 → 핸들러 파이프. 걸이는 <code>Observable</code>를 돌려야 합니다: <code>next()</code>에 의해 생성된 하나, 또는 그 것 포장.</p>
<blockquote>
<p>경고 후크가 <code>next()</code>을 호출하지 않는 경우 핸들러가 결코 실행되지 않습니다. 이것은 HTTP 미들웨어와 같은 계약입니다.</p>
</blockquote>
<blockquote>
<p><a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>에서 <code>connectMicroservice()</code>은 즉시 연결 된 마이크로서비스를 초기화 (두 번째 인수에서 <code>deferInitialization: true</code>를 통과하지 않는), 그래서 반환된 인스턴스에 등록 된 후 후크가 적용되지 않습니다.</p>
</blockquote>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    { transport: Transport.TCP },
  );

  app.registerPreRequestHook((ctx, next) =&gt; {
    return next();
  });

  await app.listen();
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.TCP,
  });

  app.registerPreRequestHook((ctx, next) =&gt; {
    return next();
  });

  await app.listen();
}
await bootstrap();</code></pre>
<h2 id="asynclocalstorage-propagation">AsyncLocalStorage propagation</h2>
<p>일반적인 사용 케이스는 감시 실행하기 전에 <code>AsyncLocalStorage</code> 초기화, 전체 파이프 라인에서 사용할 수 있는 상점을 만드는:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { AsyncLocalStorage } from 'async_hooks';
import { randomUUID } from 'crypto';
import { AppModule } from './app.module.js';

export const als = new AsyncLocalStorage&lt;{ correlationId: string }&gt;();

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    { transport: Transport.TCP },
  );

  app.registerPreRequestHook((ctx, next) =&gt; {
    return new Observable(subscriber =&gt; {
      als.run({ correlationId: randomUUID() }, () =&gt; {
        next().subscribe(subscriber);
      });
    });
  });

  await app.listen();
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { AsyncLocalStorage } from 'async_hooks';
import { randomUUID } from 'crypto';
import { AppModule } from './app.module.js';

export const als = new AsyncLocalStorage();

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.TCP,
  });

  app.registerPreRequestHook((ctx, next) =&gt; {
    return new Observable(subscriber =&gt; {
      als.run({ correlationId: randomUUID() }, () =&gt; {
        next().subscribe(subscriber);
      });
    });
  });

  await app.listen();
}
await bootstrap();</code></pre>
<p>후크가 경비 전에 실행되기 때문에 <code>als.getStore()</code>는 어떤 감시, 인터셉터 또는 핸들러에 초기 저장을 반환합니다.</p>
<pre data-lang='typescript title="correlation.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { als } from './main.js';

@Injectable()
export class CorrelationGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { correlationId } = als.getStore()!;
    return true;
  }
}</code></pre>
<pre data-lang='javascript title="correlation.guard.js"'><code>import { Injectable } from '@nestjs/common';
import { als } from './main.js';

@Injectable()
export class CorrelationGuard {
  canActivate(context) {
    const { correlationId } = als.getStore();
    return true;
  }
}</code></pre>
<h2 id="logging-and-metrics">Logging 및 메트릭</h2>
<p><code>next()</code>가 <code>Observable</code>로 리턴하는 RxJS 연산자를 적용하여 전체 핸들러 수명주기를 관찰할 수 있습니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

app.registerPreRequestHook((ctx, next) =&gt; {
  const handler = ctx.getHandler().name;
  const start = Date.now();

  return next().pipe(
    tap(() =&gt; console.log(\`[\${handler}] completed in \${Date.now() - start}ms\`)),
    catchError(err =&gt; {
      console.error(\`[\${handler}] failed:\`, err.message);
      return throwError(() =&gt; err);
    }),
  );
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

app.registerPreRequestHook((ctx, next) =&gt; {
  const handler = ctx.getHandler().name;
  const start = Date.now();

  return next().pipe(
    tap(() =&gt; console.log(\`[\${handler}] completed in \${Date.now() - start}ms\`)),
    catchError(err =&gt; {
      console.error(\`[\${handler}] failed:\`, err.message);
      return throwError(() =&gt; err);
    }),
  );
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Pre-request Hook은 글로벌: 개별 패턴에 등록할 수 없습니다. 훅이 등록되지 않을 때 Nest는 Hook chain을 완전히 건너 뛰고 있으므로 기능이 오버 헤드가 추가되지 않습니다. 사전 요청 후크는 WebSocket Gateway에 적용되지 않습니다.</p>
</blockquote>
`,
  en: `<p>Pre-request hooks are functions that run before all enhancers (guards, interceptors, and pipes) on every invocation of a pattern handler. They are the microservices equivalent of HTTP middleware: a place to establish per-request context that must be visible to guards and the rest of the pipeline.</p>
<blockquote>
<p><strong>Hint</strong> The <code>PreRequestHook</code> interface is exported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>Hooks run at the start of the following sequence:</p>
<pre data-lang="text"><code>Incoming message
  └─ Pre-request hooks  (registration order)
       └─ Guards
            └─ Interceptors
                 └─ Pipes
                      └─ Handler</code></pre>
<p>Exceptions thrown inside a hook are caught by the same wrapper that covers the rest of the pipeline, so your existing <a href="#/microservices/exception-filters">exception filters</a> handle them without extra configuration.</p>
<h2 id="binding-hooks">Binding hooks</h2>
<p>Register hooks on the microservice instance with the <code>registerPreRequestHook()</code> method, before the microservice is initialized (i.e., before calling <code>app.listen()</code> or <code>app.init()</code>). Hooks registered after initialization are ignored, and Nest logs a warning. Multiple calls accumulate hooks in registration order.</p>
<p>Each hook receives an <code>ExecutionContext</code> and a <code>next</code> function. Calling <code>next()</code> advances to the next hook or, when no hooks remain, to the guard → interceptor → pipe → handler pipeline. The hook must return an <code>Observable</code>: either the one produced by <code>next()</code>, or one that wraps it.</p>
<blockquote>
<p><strong>Warning</strong> If a hook doesn't call <code>next()</code>, the handler never runs. This is the same contract as HTTP middleware.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> In a <a href="#/faq/hybrid-application">hybrid application</a>, <code>connectMicroservice()</code> initializes the connected microservice immediately (unless you pass <code>deferInitialization: true</code> in its second argument), so hooks registered on the returned instance afterward are not applied.</p>
</blockquote>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    { transport: Transport.TCP },
  );

  app.registerPreRequestHook((ctx, next) =&gt; {
    return next();
  });

  await app.listen();
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.TCP,
  });

  app.registerPreRequestHook((ctx, next) =&gt; {
    return next();
  });

  await app.listen();
}
await bootstrap();</code></pre>
<h2 id="asynclocalstorage-propagation">AsyncLocalStorage propagation</h2>
<p>A common use case is initializing <code>AsyncLocalStorage</code> before guards run, which makes the store available throughout the entire pipeline:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { AsyncLocalStorage } from 'async_hooks';
import { randomUUID } from 'crypto';
import { AppModule } from './app.module.js';

export const als = new AsyncLocalStorage&lt;{ correlationId: string }&gt;();

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    { transport: Transport.TCP },
  );

  app.registerPreRequestHook((ctx, next) =&gt; {
    return new Observable(subscriber =&gt; {
      als.run({ correlationId: randomUUID() }, () =&gt; {
        next().subscribe(subscriber);
      });
    });
  });

  await app.listen();
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { AsyncLocalStorage } from 'async_hooks';
import { randomUUID } from 'crypto';
import { AppModule } from './app.module.js';

export const als = new AsyncLocalStorage();

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.TCP,
  });

  app.registerPreRequestHook((ctx, next) =&gt; {
    return new Observable(subscriber =&gt; {
      als.run({ correlationId: randomUUID() }, () =&gt; {
        next().subscribe(subscriber);
      });
    });
  });

  await app.listen();
}
await bootstrap();</code></pre>
<p>Because the hook runs before the guards, <code>als.getStore()</code> returns the initialized store in any guard, interceptor, or handler:</p>
<pre data-lang='typescript title="correlation.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { als } from './main.js';

@Injectable()
export class CorrelationGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { correlationId } = als.getStore()!;
    return true;
  }
}</code></pre>
<pre data-lang='javascript title="correlation.guard.js"'><code>import { Injectable } from '@nestjs/common';
import { als } from './main.js';

@Injectable()
export class CorrelationGuard {
  canActivate(context) {
    const { correlationId } = als.getStore();
    return true;
  }
}</code></pre>
<h2 id="logging-and-metrics">Logging and metrics</h2>
<p>You can apply RxJS operators to the <code>Observable</code> returned by <code>next()</code> to observe the full handler lifecycle:</p>
<pre data-lang='typescript title="main.ts"'><code>import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

app.registerPreRequestHook((ctx, next) =&gt; {
  const handler = ctx.getHandler().name;
  const start = Date.now();

  return next().pipe(
    tap(() =&gt; console.log(\`[\${handler}] completed in \${Date.now() - start}ms\`)),
    catchError(err =&gt; {
      console.error(\`[\${handler}] failed:\`, err.message);
      return throwError(() =&gt; err);
    }),
  );
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

app.registerPreRequestHook((ctx, next) =&gt; {
  const handler = ctx.getHandler().name;
  const start = Date.now();

  return next().pipe(
    tap(() =&gt; console.log(\`[\${handler}] completed in \${Date.now() - start}ms\`)),
    catchError(err =&gt; {
      console.error(\`[\${handler}] failed:\`, err.message);
      return throwError(() =&gt; err);
    }),
  );
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Pre-request hooks are global: you can't register them for individual patterns. When no hooks are registered, Nest skips the hook chain entirely, so the feature adds no overhead. Pre-request hooks don't apply to WebSocket gateways.</p>
</blockquote>
`
})
