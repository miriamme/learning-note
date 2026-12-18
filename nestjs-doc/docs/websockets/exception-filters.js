registerDocument("/websockets/exception-filters", {
  ko: `<p>WebSockets 예외 레이어는 HTTP 예외 필터 레이어와 같은 동작을 합니다. <code>HttpException</code>을 던지는 대신 <code>WsException</code>를 던집니다. <a href="#/exception-filters">↗ exception filter</a></p>
<pre data-lang="typescript"><code>throw new WsException('Invalid credentials.');</code></pre>
<blockquote>
<p><code>WsException</code> 클래스는 <code>@nestjs/websockets</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>핸들러가 <code>exception</code> 위를 던질 때 Nest는 <code>exception</code> 메시지를 다음 구조로 방출합니다.</p>
<pre data-lang="typescript"><code>{
  status: 'error',
  message: 'Invalid credentials.',
  cause: {
    pattern: 'events', // pattern of the message that caused the exception
    data: { name: 'Nest' }, // payload of that message
  },
}</code></pre>
<p><code>cause</code> 속성은 클라이언트가 트리거 된 메시지와 오류를 연관시킵니다. <code>WsException</code> 생성기에 객체를 전달하면 Nest가 객체를 생성합니다. <code>WsException</code>가 같은 구조를 생성하지 않는 예외는 <code>'Internal server error'</code>과 같은 메시지로 나뉩니다. <code>ws</code> 어댑터를 사용하면 명명 된 이벤트가 없다면 클라이언트는 <code>{ "event": "exception", "data": ... }</code> 양식의 JSON 문자열을 대신받습니다.</p>
<h2 id="filters">필터링</h2>
<p>WebSocket 예외 필터는 HTTP 예외 필터와 같은 방법을 행동합니다. 다음 예제는 수동으로 즉시 처리 된 방법 - 스코프 필터를 사용합니다. HTTP 기반 애플리케이션과 마찬가지로 Gateway-scoped 필터 (즉, <code>@UseFilters()</code>)를 사용하여 게이트웨이 클래스를 장식 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@UseFilters(new WsExceptionFilter())
@SubscribeMessage('events')
onEvent(client, data: any): WsResponse&lt;any&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<blockquote>
<p>경고 글로벌 예외 필터 (<code>app.useGlobalFilters()</code> 또는 <code>APP_FILTER</code> 토큰 등록) 게이트웨이에 적용되지 않습니다. 게이트웨이 또는 <code>@UseFilters()</code>로 방법 수준에 Bind WebSocket 예외 필터.</p>
</blockquote>
<h2 id="inheritance">Inheritance</h2>
<p>일반적으로, 당신은 당신의 신청 필요조건에 tailored 완전히 사용자 정의 예외 필터를 창조할 것입니다. 그러나 때때로 핵심 예외 필터를 확장하고 특정 요인에 따라 행동을 무시할 수 있습니다.</p>
<p>기본 필터에 대한 예외 처리를 삭제하려면 <code>BaseWsExceptionFilter</code>을 확장하고 <code>catch()</code> 메소드를 호출합니다.</p>
<pre data-lang="typescript"><code>import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseWsExceptionFilter } from '@nestjs/websockets';

@Catch()
export class AllExceptionsFilter extends BaseWsExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    super.catch(exception, host);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Catch } from '@nestjs/common';
import { BaseWsExceptionFilter } from '@nestjs/websockets';

@Catch()
export class AllExceptionsFilter extends BaseWsExceptionFilter {
  catch(exception, host) {
    super.catch(exception, host);
  }
}</code></pre>
<p>위의 구현은 접근을 설명하는 쉘 만입니다. 실제 확장된 예외 필터는 자신의 비즈니스 논리 (예를 들어, 다양한 조건을 처리)를 추가합니다.</p>
<p><code>BaseWsExceptionFilter</code> 생성기는 옵션 객체를 허용합니다. <code>includeCause</code>를 <code>false</code>로 설정하여 오류 메시지에서 <code>cause</code> 속성을 omit 또는 <code>causeFactory(pattern, data)</code> 기능을 전달하여 모양을 제어합니다. <code>data</code>는 <code>cause</code>의 메시지 객체입니다. 오류가 처리 될 때이므로, 보안, 파이프 또는 핸들러가 그것을 썼는 것을 포함합니다. NestJS v12.7부터 핸들러가 반환된 <code>Observable</code>의 오류에 대해 omitted입니다.</p>
`,
  en: `<p>The WebSockets exceptions layer works like the HTTP <a href="#/exception-filters">exception filter</a> layer, with one difference: instead of throwing <code>HttpException</code>, throw <code>WsException</code>.</p>
<pre data-lang="typescript"><code>throw new WsException('Invalid credentials.');</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>WsException</code> class is imported from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<p>When a handler throws the exception above, Nest catches it and emits an <code>exception</code> message to the client with the following structure:</p>
<pre data-lang="typescript"><code>{
  status: 'error',
  message: 'Invalid credentials.',
  cause: {
    pattern: 'events', // pattern of the message that caused the exception
    data: { name: 'Nest' }, // payload of that message
  },
}</code></pre>
<p>The <code>cause</code> property lets the client associate the error with the message that triggered it. If you pass an object (rather than a string) to the <code>WsException</code> constructor, Nest emits that object as is. Any exception that isn't a <code>WsException</code> produces the same structure, with <code>'Internal server error'</code> as the message. With the <code>ws</code> adapter, which has no named events, the client receives a JSON string of the form <code>{ "event": "exception", "data": ... }</code> instead.</p>
<h2 id="filters">Filters</h2>
<p>WebSocket exception filters behave the same way as HTTP exception filters. The following example uses a manually instantiated method-scoped filter. As with HTTP-based applications, you can also use gateway-scoped filters (i.e., decorate the gateway class with <code>@UseFilters()</code>).</p>
<pre data-lang="typescript"><code>@UseFilters(new WsExceptionFilter())
@SubscribeMessage('events')
onEvent(client, data: any): WsResponse&lt;any&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Global exception filters (registered with <code>app.useGlobalFilters()</code> or the <code>APP_FILTER</code> token) don't apply to gateways. Bind WebSocket exception filters at the gateway or method level with <code>@UseFilters()</code>.</p>
</blockquote>
<h2 id="inheritance">Inheritance</h2>
<p>Typically, you'll create fully customized exception filters tailored to your application requirements. However, sometimes you may want to extend the <strong>core exception filter</strong> and override its behavior based on certain factors.</p>
<p>To delegate exception processing to the base filter, extend <code>BaseWsExceptionFilter</code> and call the inherited <code>catch()</code> method.</p>
<pre data-lang="typescript"><code>import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseWsExceptionFilter } from '@nestjs/websockets';

@Catch()
export class AllExceptionsFilter extends BaseWsExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    super.catch(exception, host);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Catch } from '@nestjs/common';
import { BaseWsExceptionFilter } from '@nestjs/websockets';

@Catch()
export class AllExceptionsFilter extends BaseWsExceptionFilter {
  catch(exception, host) {
    super.catch(exception, host);
  }
}</code></pre>
<p>The implementation above is only a shell that demonstrates the approach. A real extended exception filter would add your own <strong>business logic</strong> (e.g., handling various conditions).</p>
<p>The <code>BaseWsExceptionFilter</code> constructor accepts an options object. Set <code>includeCause</code> to <code>false</code> to omit the <code>cause</code> property from error messages, or pass a <code>causeFactory(pattern, data)</code> function to control its shape. The <code>data</code> in the <code>cause</code> is the message object as it is when the error is handled, so it also includes what a guard, a pipe, or the handler wrote onto it. Starting with NestJS v12.7, it is omitted for errors of an <code>Observable</code> that a handler returned.</p>
`
})
