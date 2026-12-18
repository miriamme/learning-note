registerDocument("/interceptors", {
  ko: `<p>인터셉터는 <code>@Injectable()</code> 데코레이터를 붙이고 <code>NestInterceptor</code> 인터페이스를 구현한 클래스입니다.</p>
<figure><img alt="Interceptors" class="illustrative-image" loading="lazy" src="assets/Interceptors_1.png"/></figure>
<p>인터셉터는 관점 지향 프로그래밍(AOP)에서 착안한 기능을 제공합니다. 다음 작업을 할 수 있습니다. <a href="https://en.wikipedia.org/wiki/Aspect-oriented_programming">↗ Aspect Oriented Programming</a></p>
<ul>
<li>메서드 실행 전후에 추가 로직을 연결합니다.</li>
<li>함수의 반환값을 변환합니다.</li>
<li>함수가 던진 예외를 변환합니다.</li>
<li>함수의 기본 동작을 확장합니다.</li>
<li>캐싱 등 특정 조건에서 함수의 실행을 완전히 대체합니다.</li>
</ul>
<h2 id="basics">Basics</h2>
<p>각 인터셉터는 <code>intercept()</code> 메소드를 구현하며 두 개의 인수가 발생합니다. 첫번째는 <code>ExecutionContext</code> 인스턴스 (실버를 위해 동일한 객체를 제외하고)입니다. <code>ExecutionContext</code>는 <a href="#/exception-filters#arguments-host">예외 필터</a> 챕터에서 덮인 <code>ArgumentsHost</code>를 확장합니다. 이 문서는 번역자를 위한 다른 스크립트를 사용합니다. 이 문서는 번역자에 대한 번역자를 포함하고 있습니다. 이 주제에 대한 예외 필터 챕터를 참조하십시오. <a href="#/guards">↗ guards</a></p>
<h2 id="execution-context">실행 컨텍스트</h2>
<p><code>ArgumentsHost</code> 확장을 통해 <code>ExecutionContext</code>는 현재 실행 프로세스에 대한 추가 세부 정보를 제공하는 여러 돕기 방법을 추가합니다. 이 세부 사항은 다양한 컨트롤러, 방법 및 실행 상황에 걸쳐 작업을 수행하는 일반적인 상호ceptors를 구축하는 데 도움이됩니다. <a href="#/fundamentals/execution-context">실행 컨텍스트</a> 장을 참조하여 <code>ExecutionContext</code>에 대해 더 알아보세요.</p>
<h2 id="call-handler">콜 핸들러</h2>
<p>두 번째 인수는 <code>CallHandler</code>입니다. <code>CallHandler</code> 인터페이스는 핸들() 메소드를 노출하여, 인터셉터의 일부 지점에서 라우트 핸들러 방법을 호출합니다. 핸들을 호출하지 않는 경우() 인터셉트의 구현에서 메서드, 라우트 핸들러 메서드는 모두 실행되지 않습니다.</p>
<p><code>intercept()</code> 메서드는 효과적으로 요청/response 스트림을 포장하는 것을 의미합니다. 결과, 최종 라우트 핸들러의 실행 후, 사용자 정의 논리를 모두 구현할 수 있습니다. 핸들러 앞에 실행 코드는 곧: <code>handle()</code> 호출 전에 배치. 어떤 일이 끝나는지 행동하려면 <code>Observable</code> 그 <code>handle()</code>가 반환되는 것을 사용하십시오. <a href="https://github.com/ReactiveX/rxjs">RxJS</a> 연산자를 더 조작하기 위해 추가 작업을 수행 할 수 있습니다. Aspect Oriented Programming terminology에서, 라우트 핸들러의 주장 (즉, <code>handle()</code>)는 포인트 컷이라고합니다, 우리의 추가 논리가 삽입되는 점이다. <a href="https://en.wikipedia.org/wiki/Pointcut">↗ Pointcut</a></p>
<p>예를 들어, 들어오는 <code>POST /cats</code> 요청. 이 요청은 <code>create()</code> 핸들러가 <code>CatsController</code> 내부에 정의되어 있습니다. <code>handle()</code>를 호출하지 않는 상호ceptor가 길 따라 어디에서나 호출되지 않는 경우 <code>create()</code> 방법은 실행되지 않습니다. <code>handle()</code>가 호출되면 <code>Observable</code>는 반환됩니다 (<code>intercept()</code> 방법 반환 스트림에 가장 가입), <code>create()</code> 핸들러가 트리거됩니다. 핸들러의 결과가 스트림을 통해 흐름으로, 최종 결과가 콜러로 돌아 가기 전에 추가 작업을 적용 할 수 있습니다.</p>
<h2 id="aspect-interception">Aspect 인터네셔널</h2>
<p>우리가 볼 첫 번째 사용 케이스는 사용자가 상호 작용을 로그 (예를 들어, 사용자 통화 저장, 비동기적으로 파견 이벤트, 또는 타임스탬프를 계산). 다음 예제는 간단한 <code>LoggingInterceptor</code>을 보여줍니다.</p>
<pre data-lang='typescript title="logging.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    console.log('Before...');

    const now = Date.now();
    return next
      .handle()
      .pipe(
        tap(() =&gt; console.log(\`After... \${Date.now() - now}ms\`)),
      );
  }
}</code></pre>
<pre data-lang='javascript title="logging.interceptor.js"'><code>import { Injectable } from '@nestjs/common';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor {
  intercept(context, next) {
    console.log('Before...');

    const now = Date.now();
    return next
      .handle()
      .pipe(
        tap(() =&gt; console.log(\`After... \${Date.now() - now}ms\`)),
      );
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>NestInterceptor&lt;T, R&gt;</code>는 <code>T</code>가 <code>Observable&lt;T&gt;</code>에 의해 방출되는 값의 유형인 <code>T</code>가 생성한 일반적인 인터페이스입니다.handle()는 ( 응답 스트림)을 반환하고 <code>R</code>은 <code>Observable&lt;R&gt;</code>에 의해 방출된 값의 유형입니다.</p>
</blockquote>
<blockquote>
<p>공지 컨셉터, 프로바이더, 가드 등, 같은 인터셉터는 <code>constructor</code>을 통해 의존성을 주입할 수 있습니다.</p>
</blockquote>
<p><code>handle()</code>이 RxJS <code>Observable</code>를 반환하므로 다양한 연산자를 선택할 수 있습니다. 위의 예는 스트림이 응답 사이클과 달리 달리는 경로를 handler의 결과 방출 할 때 <code>tap()</code> 연산자를 사용합니다. 이 함수는 라우트 핸들러가 던져지면 호출되지 않습니다. 이 경우 논리를 실행하고 <code>error</code> 콜백을 <code>tap()</code>로 전달하거나 <code>finalize()</code> 연산자를 사용합니다.</p>
<blockquote>
<p>손으로 핸들러를 묶는 <strong>Hint</strong>는 APM이 무엇인지의 최소 버전입니다. <a href="https://www.observe.nestjs.com/">NestJS Observe</a>는 각 관제사, 프로바이더 및 큐 소비자를 위한 동일한 측정을 기록합니다, 쓰기 또는 묶기 위하여 interceptor 없이. 또한 기록 시간 각각의 하나에 지출, 모든 것을 기다리고 있 었을 때. 관찰 가능한 장보기. <a href="#/observability/overview">↗ 관측 가능성 개요</a></p>
</blockquote>
<h2 id="binding-interceptors">Binding interceptors</h2>
<p>인터셉터를 설정하려면 <code>@UseInterceptors()</code> 데코레이터를 사용하십시오. <a href="#/pipes">파이프</a> 및 <a href="#/guards">가드</a>와 같은 인터셉터는 컨트롤러로 구성, 방법 -스코프 또는 글로벌스코프가 될 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@UseInterceptors(LoggingInterceptor)
export class CatsController {}</code></pre>
<blockquote>
<p><code>@UseInterceptors()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>위 건설으로 <code>CatsController</code>은 <code>LoggingInterceptor</code>를 사용합니다. 클라이언트가 <code>GET /cats</code> 엔드포인트를 호출하면 표준 출력에서 다음을 볼 수 있습니다.</p>
<pre data-lang="typescript"><code>Before...
After... 1ms</code></pre>
<p><code>LoggingInterceptor</code> 클래스 (예를 들어)를 통과 한 메모는 프레임워크에 대한 즉각적인 책임을두고 의존성 주입을 가능하게합니다. 파이프, 가드 및 예외 필터로, 또한 내부 인스턴스를 통과 할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@UseInterceptors(new LoggingInterceptor())
export class CatsController {}</code></pre>
<p>위의 건설은이 컨트롤러에 의해 선언 된 모든 핸들러에 대한 상호 동의를 첨부합니다. 단일 방법의 상호 작용을 제한하려면, 방법 수준에 데코레이터를 적용합니다.</p>
<p>글로벌 인터셉터를 설정하려면 Nest Application 인스턴스의 <code>useGlobalInterceptors()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.useGlobalInterceptors(new LoggingInterceptor());</code></pre>
<p>글로벌 인터셉터는 모든 컨트롤러와 모든 라우트 핸들러에 적용한다. 그러나, 등록 된 모든 모듈 (<code>useGlobalInterceptors()</code>과 함께, 위의 예)의 외부에 임의를 주입 할 수 없기 때문에 등록은 어떤 모듈의 컨텍스트 밖에 발생. 이 문제를 해결하려면 다음 구성을 사용하여 어떤 모듈에서 직접 인터셉터를 등록하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 이 접근법을 사용하여 interceptor에 대한 의존성 주입을 수행 할 때, interceptor는 당신이 그것을 등록하는 모듈에 관계없이 글로벌입니다. 우리는 interceptor (<code>LoggingInterceptor</code> 위의 예에서)가 정의 된 모듈에서 그것을 등록하는 것이 좋습니다. 또한 <code>useClass</code>는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 등록하는 유일한 방법이 아닙니다. 더 많은 것을 배우기 위하여 Custom Provider를 보십시오.</p>
</blockquote>
<h2 id="response-mapping">응답 매핑</h2>
<p><code>handle()</code>에 의해 반환된 스트림은 라우트 핸들러에서 반환된 값을 포함하므로 RxJS의 <code>map()</code> 연산자로 변환 할 수 있습니다.</p>
<blockquote>
<p>경고 응답 매핑은 라이브러리 별 응답 전략, 즉, <code>@Res()</code>과 응답 객체를 주입하고 응답 자체를 보낼 때, i.e과 함께 작동하지 않습니다. 두 가지를 결합하려면 <code>passthrough</code> 옵션을 활성화하십시오 (도서 라이브러리 별 접근 방식을 참조). <a href="#/controllers#library-specific-approach">↗ 라이브러리별 구현 방법</a></p>
</blockquote>
<p><code>TransformInterceptor</code>을 만들려면 프로세스를 설명하는 트리 바이널 방식으로 각 응답을 수정합니다. RxJS의 <code>map()</code> 연산자를 사용하여 새로 생성 된 객체의 <code>data</code> 속성에 응답 객체를 할당하고 클라이언트에 새로운 객체를 반환합니다.</p>
<pre data-lang='typescript title="transform.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response&lt;T&gt; {
  data: T;
}

@Injectable()
export class TransformInterceptor&lt;T&gt; implements NestInterceptor&lt;T, Response&lt;T&gt;&gt; {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;Response&lt;T&gt;&gt; {
    return next.handle().pipe(map(data =&gt; ({ data })));
  }
}</code></pre>
<pre data-lang='javascript title="transform.interceptor.js"'><code>import { Injectable } from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class TransformInterceptor {
  intercept(context, next) {
    return next.handle().pipe(map(data =&gt; ({ data })));
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>intercept()</code> 방법은 비동기 또는 비동기 일 수 있습니다. 스트림을 반환하기 전에 무언가를 기다리고 필요한 경우 <code>async</code>를 결정하십시오.</p>
</blockquote>
<p>이 인터셉터 경계를 통해, <code>GET /cats</code> 요청은 라우트 핸들러가 빈 배열 <code>[]</code>를 반환합니다.</p>
<pre data-lang="json"><code>{
  "data": []
}</code></pre>
<p>Interceptors는 전체 애플리케이션을 가로지르는 요구 사항에 대한 재사용 가능한 솔루션을 구축하는 데 잘 적합합니다. 예를 들어, 빈 문자열 <code>''</code>로 모든 <code>null</code> 응답 값을 교체해야 합니다. 코드의 한 줄에 이것을 할 수 있으며, 각 등록 된 핸들러가 자동으로 사용됩니다.</p>
<pre data-lang="typescript"><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ExcludeNullInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    return next
      .handle()
      .pipe(map(value =&gt; value === null ? '' : value ));
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Injectable } from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class ExcludeNullInterceptor {
  intercept(context, next) {
    return next
      .handle()
      .pipe(map(value =&gt; value === null ? '' : value ));
  }
}</code></pre>
<h2 id="exception-mapping">예외 맵핑</h2>
<p>또 다른 사용 케이스는 RxJS의 <code>catchError()</code> 연산자와 함께 던지는 예외입니다.</p>
<pre data-lang='typescript title="errors.interceptor.ts"'><code>import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  BadGatewayException,
  CallHandler,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    return next
      .handle()
      .pipe(
        catchError(err =&gt; throwError(() =&gt; new BadGatewayException())),
      );
  }
}</code></pre>
<pre data-lang='javascript title="errors.interceptor.js"'><code>import { Injectable, BadGatewayException } from '@nestjs/common';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorsInterceptor {
  intercept(context, next) {
    return next
      .handle()
      .pipe(
        catchError(err =&gt; throwError(() =&gt; new BadGatewayException())),
      );
  }
}</code></pre>
<h2 id="stream-overriding">Stream overriding</h2>
<p>때로는 핸들러를 완전히 호출하고 대신 다른 값을 반환 할 수 있습니다. 일반적인 예는 응답 시간을 개선하는 캐시입니다. 캐시에서 응답을 반환하는 간단한 캐시 인터셉터를 살펴 보자. 현실적인 구현은 TTL, 캐시 유효성, 캐시 크기와 같은 요소를 고려해야 할 수도 있습니다. 이 토론의 범위를 넘어있다. 다음 기본 예제는 주요 개념을 보여줍니다.</p>
<pre data-lang='typescript title="cache.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, of } from 'rxjs';

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    const isCached = true;
    if (isCached) {
      return of([]);
    }
    return next.handle();
  }
}</code></pre>
<pre data-lang='javascript title="cache.interceptor.js"'><code>import { Injectable } from '@nestjs/common';
import { of } from 'rxjs';

@Injectable()
export class CacheInterceptor {
  intercept(context, next) {
    const isCached = true;
    if (isCached) {
      return of([]);
    }
    return next.handle();
  }
}</code></pre>
<p><code>CacheInterceptor</code>은 하드 코딩 <code>isCached</code> 변수와 하드 코딩된 응답 <code>[]</code>을 가지고 있습니다. 키 포인트는 RxJS의 <code>of()</code> 기능에 의해 생성 된 새로운 스트림을 반환하므로 라우트 핸들러가 전혀 호출되지 않습니다. 누군가가 <code>CacheInterceptor</code>을 사용하는 엔드포인트를 호출하면 응답 (dcoded, 빈 어레이)가 즉시 반환됩니다. 일반 솔루션을 구축하려면, <a href="#/guards">가드</a> 장에 설명 된 것과 같이 사용자 정의 데코레이터로 <code>Reflector</code>를 사용합니다.</p>
<h2 id="more-operators">더 많은 연산자</h2>
<p>RxJS 연산자와 스트림을 조작하는 것은 많은 가능성을 엽니다. 다른 일반적인 사용 사례를 고려하십시오: 노선 요청에 timeout 취급. endpoint가 주어진 기간 내에 아무것도 반환하지 않으면 오류 응답으로 요청을 종료하고 싶습니다. 다음 공사는이를 가능하게합니다 :</p>
<pre data-lang='typescript title="timeout.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler, RequestTimeoutException } from '@nestjs/common';
import { Observable, throwError, TimeoutError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    return next.handle().pipe(
      timeout(5000),
      catchError(err =&gt; {
        if (err instanceof TimeoutError) {
          return throwError(() =&gt; new RequestTimeoutException());
        }
        return throwError(() =&gt; err);
      }),
    );
  }
}</code></pre>
<pre data-lang='javascript title="timeout.interceptor.js"'><code>import { Injectable, RequestTimeoutException } from '@nestjs/common';
import { throwError, TimeoutError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

@Injectable()
export class TimeoutInterceptor {
  intercept(context, next) {
    return next.handle().pipe(
      timeout(5000),
      catchError(err =&gt; {
        if (err instanceof TimeoutError) {
          return throwError(() =&gt; new RequestTimeoutException());
        }
        return throwError(() =&gt; err);
      }),
    );
  }
}</code></pre>
<p>라우트 핸들러가 5 초 이내에 결과를 방출하지 않으면 <code>timeout()</code>은 <code>RequestTimeoutException</code>에 인터셉트 맵이 <code>TimeoutError</code>로 스트림을 실패합니다. 핸들러의 스트림에서 비결은 이미 시작된 핸들러가 작동하지 않습니다 (보통 데이터베이스 쿼리와 같은), 그래서 당신이 리소스를 방출해야하는 경우 <code>RequestTimeoutException</code>를 던지기 전에 사용자 정의 논리를 추가.</p>
`,
  en: `<p>An interceptor is a class annotated with the <code>@Injectable()</code> decorator that implements the <code>NestInterceptor</code> interface.</p>
<figure><img alt="Interceptors" class="illustrative-image" loading="lazy" src="assets/Interceptors_1.png"/></figure>
<p>Interceptors offer a set of capabilities inspired by the <a href="https://en.wikipedia.org/wiki/Aspect-oriented_programming">Aspect Oriented Programming</a> (AOP) technique. They make it possible to:</p>
<ul>
<li>bind extra logic before or after method execution</li>
<li>transform the result returned from a function</li>
<li>transform the exception thrown from a function</li>
<li>extend the basic function behavior</li>
<li>completely override a function depending on specific conditions (e.g., for caching purposes)</li>
</ul>
<h2 id="basics">Basics</h2>
<p>Each interceptor implements the <code>intercept()</code> method, which takes two arguments. The first is the <code>ExecutionContext</code> instance (exactly the same object as for <a href="#/guards">guards</a>). <code>ExecutionContext</code> extends <code>ArgumentsHost</code>, which we covered in the exception filters chapter. There, we saw that it's a wrapper around the arguments passed to the original handler, and that it contains different argument arrays depending on the type of application. See the <a href="#/exception-filters#arguments-host">exception filters</a> chapter for more on this topic.</p>
<h2 id="execution-context">Execution context</h2>
<p>By extending <code>ArgumentsHost</code>, <code>ExecutionContext</code> adds several helper methods that provide additional details about the current execution process. These details help you build more generic interceptors that work across a broad set of controllers, methods, and execution contexts. See the <a href="#/fundamentals/execution-context">execution context</a> chapter to learn more about <code>ExecutionContext</code>.</p>
<h2 id="call-handler">Call handler</h2>
<p>The second argument is a <code>CallHandler</code>. The <code>CallHandler</code> interface exposes a <code>handle()</code> method, which you use to invoke the route handler method at some point in your interceptor. If you don't call <code>handle()</code> in your implementation of the <code>intercept()</code> method, the route handler method won't be executed at all.</p>
<p>This means that the <code>intercept()</code> method effectively <strong>wraps</strong> the request/response stream. As a result, you can implement custom logic <strong>both before and after</strong> the execution of the final route handler. Running code <strong>before</strong> the handler is straightforward: place it before the <code>handle()</code> call. To act on what happens afterward, use the <code>Observable</code> that <code>handle()</code> returns: you can apply <a href="https://github.com/ReactiveX/rxjs">RxJS</a> operators to it to further manipulate the response. In Aspect Oriented Programming terminology, the invocation of the route handler (i.e., calling <code>handle()</code>) is called a <a href="https://en.wikipedia.org/wiki/Pointcut">Pointcut</a>, indicating that it's the point at which our additional logic is inserted.</p>
<p>Consider, for example, an incoming <code>POST /cats</code> request. This request is destined for the <code>create()</code> handler defined inside <code>CatsController</code>. If an interceptor that doesn't call <code>handle()</code> is invoked anywhere along the way, the <code>create()</code> method won't be executed. Once <code>handle()</code> is called and the <code>Observable</code> it returns is subscribed to (Nest subscribes to the stream your <code>intercept()</code> method returns), the <code>create()</code> handler is triggered. As the handler's result flows through the stream, you can apply additional operations to it before the final result is returned to the caller.</p>
<h2 id="aspect-interception">Aspect interception</h2>
<p>The first use case we'll look at is using an interceptor to log user interaction (e.g., storing user calls, asynchronously dispatching events, or calculating a timestamp). The following example shows a simple <code>LoggingInterceptor</code>:</p>
<pre data-lang='typescript title="logging.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    console.log('Before...');

    const now = Date.now();
    return next
      .handle()
      .pipe(
        tap(() =&gt; console.log(\`After... \${Date.now() - now}ms\`)),
      );
  }
}</code></pre>
<pre data-lang='javascript title="logging.interceptor.js"'><code>import { Injectable } from '@nestjs/common';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor {
  intercept(context, next) {
    console.log('Before...');

    const now = Date.now();
    return next
      .handle()
      .pipe(
        tap(() =&gt; console.log(\`After... \${Date.now() - now}ms\`)),
      );
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>NestInterceptor&lt;T, R&gt;</code> is a generic interface in which <code>T</code> is the type of the values emitted by the <code>Observable&lt;T&gt;</code> that <code>next.handle()</code> returns (the response stream), and <code>R</code> is the type of the values emitted by the <code>Observable&lt;R&gt;</code> that <code>intercept()</code> returns.</p>
</blockquote>
<blockquote>
<p><strong>Notice</strong> Interceptors, like controllers, providers, guards, and so on, can <strong>inject dependencies</strong> through their <code>constructor</code>.</p>
</blockquote>
<p>Since <code>handle()</code> returns an RxJS <code>Observable</code>, you can choose from a wide range of operators to manipulate the stream. The example above uses the <code>tap()</code> operator, which calls our logging function when the stream emits the route handler's result, without otherwise interfering with the response cycle. Note that this function is not called if the route handler throws; to run logic in that case as well, pass an observer object with an <code>error</code> callback to <code>tap()</code>, or use the <code>finalize()</code> operator.</p>
<blockquote>
<p><strong>Hint</strong> Timing a handler by hand, as above, is a minimal version of what an APM does. <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> records the same measurement for every controller, provider, and queue consumer, with no interceptor to write or bind. It also records the time each one spent on its own, with everything it awaited subtracted out. See the <a href="#/observability/overview">Observability</a> chapter.</p>
</blockquote>
<h2 id="binding-interceptors">Binding interceptors</h2>
<p>To set up the interceptor, use the <code>@UseInterceptors()</code> decorator. Like <a href="#/pipes">pipes</a> and <a href="#/guards">guards</a>, interceptors can be controller-scoped, method-scoped, or global-scoped.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@UseInterceptors(LoggingInterceptor)
export class CatsController {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@UseInterceptors()</code> decorator is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>With the construction above, each route handler defined in <code>CatsController</code> uses <code>LoggingInterceptor</code>. When a client calls the <code>GET /cats</code> endpoint, you'll see the following in standard output:</p>
<pre data-lang="typescript"><code>Before...
After... 1ms</code></pre>
<p>Note that we passed the <code>LoggingInterceptor</code> class (instead of an instance), leaving responsibility for instantiation to the framework and enabling dependency injection. As with pipes, guards, and exception filters, you can also pass an in-place instance:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@UseInterceptors(new LoggingInterceptor())
export class CatsController {}</code></pre>
<p>The construction above attaches the interceptor to every handler declared by this controller. To restrict the interceptor to a single method, apply the decorator at the <strong>method level</strong>.</p>
<p>To set up a global interceptor, use the <code>useGlobalInterceptors()</code> method of the Nest application instance:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.useGlobalInterceptors(new LoggingInterceptor());</code></pre>
<p>Global interceptors apply to every controller and every route handler in the application. However, a global interceptor registered outside of any module (with <code>useGlobalInterceptors()</code>, as in the example above) cannot inject dependencies, because the registration happens outside the context of any module. To solve this, register the interceptor <strong>directly from any module</strong> using the following construction:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> When you use this approach to perform dependency injection for the interceptor, the interceptor is global regardless of the module in which you register it. We recommend registering it in the module where the interceptor (<code>LoggingInterceptor</code> in the example above) is defined. Also, <code>useClass</code> is not the only way to register a custom provider. See <a href="#/fundamentals/custom-providers">Custom providers</a> to learn more.</p>
</blockquote>
<h2 id="response-mapping">Response mapping</h2>
<p>The stream returned by <code>handle()</code> contains the value <strong>returned</strong> from the route handler, so you can transform it with RxJS's <code>map()</code> operator.</p>
<blockquote>
<p><strong>Warning</strong> Response mapping doesn't work with the library-specific response strategy, i.e., when a route handler injects the response object with <code>@Res()</code> and sends the response itself. To combine the two, enable the <code>passthrough</code> option (see <a href="#/controllers#library-specific-approach">Library-specific approach</a>).</p>
</blockquote>
<p>Let's create a <code>TransformInterceptor</code> that modifies each response in a trivial way to demonstrate the process. It uses RxJS's <code>map()</code> operator to assign the response object to the <code>data</code> property of a newly created object, and returns the new object to the client.</p>
<pre data-lang='typescript title="transform.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response&lt;T&gt; {
  data: T;
}

@Injectable()
export class TransformInterceptor&lt;T&gt; implements NestInterceptor&lt;T, Response&lt;T&gt;&gt; {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;Response&lt;T&gt;&gt; {
    return next.handle().pipe(map(data =&gt; ({ data })));
  }
}</code></pre>
<pre data-lang='javascript title="transform.interceptor.js"'><code>import { Injectable } from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class TransformInterceptor {
  intercept(context, next) {
    return next.handle().pipe(map(data =&gt; ({ data })));
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>intercept()</code> method can be synchronous or asynchronous. Declare it <code>async</code> if you need to await something before returning the stream.</p>
</blockquote>
<p>With this interceptor bound, a <code>GET /cats</code> request whose route handler returns an empty array <code>[]</code> produces the following response:</p>
<pre data-lang="json"><code>{
  "data": []
}</code></pre>
<p>Interceptors are well suited to building reusable solutions for requirements that span the entire application. For example, imagine you need to replace every <code>null</code> response value with an empty string <code>''</code>. You can do this with one line of code, and bind the interceptor globally so that every registered handler uses it automatically.</p>
<pre data-lang="typescript"><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ExcludeNullInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    return next
      .handle()
      .pipe(map(value =&gt; value === null ? '' : value ));
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Injectable } from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class ExcludeNullInterceptor {
  intercept(context, next) {
    return next
      .handle()
      .pipe(map(value =&gt; value === null ? '' : value ));
  }
}</code></pre>
<h2 id="exception-mapping">Exception mapping</h2>
<p>Another use case is overriding thrown exceptions with RxJS's <code>catchError()</code> operator:</p>
<pre data-lang='typescript title="errors.interceptor.ts"'><code>import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  BadGatewayException,
  CallHandler,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    return next
      .handle()
      .pipe(
        catchError(err =&gt; throwError(() =&gt; new BadGatewayException())),
      );
  }
}</code></pre>
<pre data-lang='javascript title="errors.interceptor.js"'><code>import { Injectable, BadGatewayException } from '@nestjs/common';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorsInterceptor {
  intercept(context, next) {
    return next
      .handle()
      .pipe(
        catchError(err =&gt; throwError(() =&gt; new BadGatewayException())),
      );
  }
}</code></pre>
<h2 id="stream-overriding">Stream overriding</h2>
<p>Sometimes you may want to skip calling the handler entirely and return a different value instead. A typical example is a cache that improves response time. Let's look at a simple <strong>cache interceptor</strong> that returns its response from a cache. A realistic implementation would also need to consider factors such as TTL, cache invalidation, and cache size, which are beyond the scope of this discussion. The following basic example demonstrates the main concept.</p>
<pre data-lang='typescript title="cache.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, of } from 'rxjs';

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    const isCached = true;
    if (isCached) {
      return of([]);
    }
    return next.handle();
  }
}</code></pre>
<pre data-lang='javascript title="cache.interceptor.js"'><code>import { Injectable } from '@nestjs/common';
import { of } from 'rxjs';

@Injectable()
export class CacheInterceptor {
  intercept(context, next) {
    const isCached = true;
    if (isCached) {
      return of([]);
    }
    return next.handle();
  }
}</code></pre>
<p>Our <code>CacheInterceptor</code> has a hardcoded <code>isCached</code> variable and a hardcoded response <code>[]</code>. The key point is that it returns a new stream, created by RxJS's <code>of()</code> function, so the route handler <strong>won't be called</strong> at all. When someone calls an endpoint that uses <code>CacheInterceptor</code>, the response (a hardcoded, empty array) is returned immediately. To build a generic solution, use <code>Reflector</code> together with a custom decorator, as described in the <a href="#/guards">guards</a> chapter.</p>
<h2 id="more-operators">More operators</h2>
<p>Manipulating the stream with RxJS operators opens up many possibilities. Consider another common use case: handling <strong>timeouts</strong> on route requests. If an endpoint doesn't return anything within a given period, you want to terminate the request with an error response. The following construction enables this:</p>
<pre data-lang='typescript title="timeout.interceptor.ts"'><code>import { Injectable, NestInterceptor, ExecutionContext, CallHandler, RequestTimeoutException } from '@nestjs/common';
import { Observable, throwError, TimeoutError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;any&gt; {
    return next.handle().pipe(
      timeout(5000),
      catchError(err =&gt; {
        if (err instanceof TimeoutError) {
          return throwError(() =&gt; new RequestTimeoutException());
        }
        return throwError(() =&gt; err);
      }),
    );
  }
}</code></pre>
<pre data-lang='javascript title="timeout.interceptor.js"'><code>import { Injectable, RequestTimeoutException } from '@nestjs/common';
import { throwError, TimeoutError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

@Injectable()
export class TimeoutInterceptor {
  intercept(context, next) {
    return next.handle().pipe(
      timeout(5000),
      catchError(err =&gt; {
        if (err instanceof TimeoutError) {
          return throwError(() =&gt; new RequestTimeoutException());
        }
        return throwError(() =&gt; err);
      }),
    );
  }
}</code></pre>
<p>If the route handler doesn't emit a result within 5 seconds, <code>timeout()</code> fails the stream with a <code>TimeoutError</code>, which the interceptor maps to a <code>RequestTimeoutException</code>. Unsubscribing from the handler's stream doesn't abort work the handler has already started (such as a pending database query), so add custom logic before throwing <code>RequestTimeoutException</code> if you need to release resources.</p>
`
})
