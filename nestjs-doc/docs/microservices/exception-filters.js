registerDocument("/microservices/exception-filters", {
  ko: `<p>HTTP 예외 필터 층과 대응 마이크로서비스 층 사이의 유일한 차이는 microservices가 <code>HttpException</code> 대신 <code>RpcException</code>을 던야한다는 것입니다. <a href="#/exception-filters">↗ exception filter</a></p>
<pre data-lang="typescript"><code>throw new RpcException('Invalid credentials.');</code></pre>
<blockquote>
<p><code>RpcException</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>Nest는 예외를 처리하고 다음 구조로 <code>error</code> 객체를 반환합니다.</p>
<pre data-lang="json"><code>{
  "status": "error",
  "message": "Invalid credentials."
}</code></pre>
<p>문자열 대신 <code>RpcException</code> 생성기에 객체를 전달하면 Nest는 객체를 반환합니다.</p>
<blockquote>
<p>경고 이벤트 핸들러는 응답 스트림이 없습니다. <code>@EventPattern()</code> 핸들러의 필터 리스트가 생산자에게 도달하지 않도록 필터 내부의 오류를 처리하는 오류.</p>
</blockquote>
<h2 id="filters">필터링</h2>
<p>Microservice 예외 필터는 HTTP 예외 필터와 같은 동작하며, 한 가지 차이: <code>catch()</code> 메서드는 <code>Observable</code>를 반환해야 합니다.</p>
<pre data-lang='typescript title="rpc-exception.filter.ts"'><code>import { Catch, RpcExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class ExceptionFilter implements RpcExceptionFilter&lt;RpcException&gt; {
  catch(exception: RpcException, host: ArgumentsHost): Observable&lt;any&gt; {
    return throwError(() =&gt; exception.getError());
  }
}</code></pre>
<pre data-lang='javascript title="rpc-exception.filter.js"'><code>import { Catch } from '@nestjs/common';
import { throwError } from 'rxjs';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class ExceptionFilter {
  catch(exception, host) {
    return throwError(() =&gt; exception.getError());
  }
}</code></pre>
<blockquote>
<p>주요 HTTP 애플리케이션에 등록 된 경고 글로벌 예외 필터는 <code>inheritAppConfig</code> 옵션을 설정하지 않고 <a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>에 연결된 마이크로서비스에 적용하지 않습니다. 구성을 공유합니다. <a href="#/faq/hybrid-application#sharing-configuration">↗ sharing configuration</a></p>
</blockquote>
<p>다음 예제는 수동으로 즉시 처리 된 방법 - 스코프 필터를 사용합니다. HTTP 기반 애플리케이션과 마찬가지로 Controller-scoped 필터 (즉, <code>@UseFilters()</code> 데코레이터와 컨트롤러 클래스를 접목)도 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@UseFilters(new ExceptionFilter())
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UseFilters(new ExceptionFilter())
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<h2 id="inheritance">Inheritance</h2>
<p>일반적으로, 애플리케이션의 요구 사항에 맞게 완벽하게 맞춤형 예외 필터를 만들 수 있습니다. 일부 경우에, 그러나, 당신은 핵심 예외 필터를 확장하고 특정 요인에 따라 행동을 과도하게 할 수 있습니다.</p>
<p>기본 필터에 대한 예외 처리를 삭제하려면 <code>BaseRpcExceptionFilter</code>을 확장하고 <code>catch()</code> 메소드를 호출합니다.</p>
<pre data-lang="typescript"><code>import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseRpcExceptionFilter } from '@nestjs/microservices';

@Catch()
export class AllExceptionsFilter extends BaseRpcExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    return super.catch(exception, host);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Catch } from '@nestjs/common';
import { BaseRpcExceptionFilter } from '@nestjs/microservices';

@Catch()
export class AllExceptionsFilter extends BaseRpcExceptionFilter {
  catch(exception, host) {
    return super.catch(exception, host);
  }
}</code></pre>
<p>위 구현은 접근을 보여 주는 쉘만입니다. 확장된 예외 필터의 구현은 자체 비즈니스 논리(예:, 다양한 조건을 처리)를 포함합니다.</p>
`,
  en: `<p>The only difference between the HTTP <a href="#/exception-filters">exception filter</a> layer and the corresponding microservices layer is that microservices should throw <code>RpcException</code> instead of <code>HttpException</code>.</p>
<pre data-lang="typescript"><code>throw new RpcException('Invalid credentials.');</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>RpcException</code> class is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Nest handles the thrown exception and returns an <code>error</code> object with the following structure:</p>
<pre data-lang="json"><code>{
  "status": "error",
  "message": "Invalid credentials."
}</code></pre>
<p>If you pass an object to the <code>RpcException</code> constructor instead of a string, Nest returns that object as is.</p>
<blockquote>
<p><strong>Warning</strong> An event handler has no response stream. An error that a filter rethrows for an <code>@EventPattern()</code> handler never reaches the producer, so handle the error inside the filter.</p>
</blockquote>
<h2 id="filters">Filters</h2>
<p>Microservice exception filters behave like HTTP exception filters, with one difference: the <code>catch()</code> method must return an <code>Observable</code>.</p>
<pre data-lang='typescript title="rpc-exception.filter.ts"'><code>import { Catch, RpcExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class ExceptionFilter implements RpcExceptionFilter&lt;RpcException&gt; {
  catch(exception: RpcException, host: ArgumentsHost): Observable&lt;any&gt; {
    return throwError(() =&gt; exception.getError());
  }
}</code></pre>
<pre data-lang='javascript title="rpc-exception.filter.js"'><code>import { Catch } from '@nestjs/common';
import { throwError } from 'rxjs';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class ExceptionFilter {
  catch(exception, host) {
    return throwError(() =&gt; exception.getError());
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Global exception filters registered on the main HTTP application don't apply to microservices connected to a <a href="#/faq/hybrid-application">hybrid application</a> unless you set the <code>inheritAppConfig</code> option. See <a href="#/faq/hybrid-application#sharing-configuration">sharing configuration</a>.</p>
</blockquote>
<p>The following example uses a manually instantiated method-scoped filter. As with HTTP-based applications, you can also use controller-scoped filters (i.e., prefix the controller class with a <code>@UseFilters()</code> decorator).</p>
<pre data-lang="typescript"><code>@UseFilters(new ExceptionFilter())
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UseFilters(new ExceptionFilter())
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<h2 id="inheritance">Inheritance</h2>
<p>Typically, you'll create fully customized exception filters tailored to your application's requirements. In some cases, however, you may want to extend the <strong>core exception filter</strong> and override its behavior based on certain factors.</p>
<p>To delegate exception processing to the base filter, extend <code>BaseRpcExceptionFilter</code> and call the inherited <code>catch()</code> method.</p>
<pre data-lang="typescript"><code>import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseRpcExceptionFilter } from '@nestjs/microservices';

@Catch()
export class AllExceptionsFilter extends BaseRpcExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    return super.catch(exception, host);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Catch } from '@nestjs/common';
import { BaseRpcExceptionFilter } from '@nestjs/microservices';

@Catch()
export class AllExceptionsFilter extends BaseRpcExceptionFilter {
  catch(exception, host) {
    return super.catch(exception, host);
  }
}</code></pre>
<p>The above implementation is only a shell that demonstrates the approach. Your implementation of the extended exception filter would include your own <strong>business logic</strong> (e.g., handling various conditions).</p>
`
})
