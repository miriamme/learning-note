registerDocument("/microservices/custom-transport", {
  ko: `<p>Nest는 다양한 운송업자를 상자에서 제공하고, API는 맞춤형 운송 전략을 구축합니다. Transporters는 플러그 가능 통신 레이어와 간단한 응용 수준 메시지 프로토콜 (전체 기사 참조)를 사용하여 네트워크에 구성 요소를 연결 할 수 있습니다. <a href="https://dev.to/nestjs/integrate-nestjs-with-external-services-using-microservice-transporters-part-1-p3">↗ full article</a></p>
<blockquote>
<p>Nest를 가진 microservice를 구축하는 것은 반드시 <code>@nestjs/microservices</code> 패키지를 사용해야 합니다. 예를 들어, 외부 서비스 (예 : 다른 언어로 작성된 다른 microservices)와 통신하려는 경우 <code>@nestjs/microservices</code> 라이브러리에 의해 제공되는 모든 기능을 필요로 할 수 없습니다. 가입자를 선언적으로 정의 할 수 있는 데코레이터가 필요하지 않은 경우 (<code>@EventPattern</code> 또는 <code>@MessagePattern</code>), 독립 애플리케이션을 실행하고 연결 및 채널 구독을 수동으로 관리하고 가장 사용 사례에 충분합니다. 더 많은 유연성을 제공합니다. <a href="#/standalone-applications">↗ standalone application</a></p>
</blockquote>
<p>사용자 정의 운송업자로, 당신은 어떤 메시징 체계 또는 의정서 (Google Cloud Pub/Sub, Amazon Kinesis 및 다른 사람을 포함하여) 통합할 수 있고, 또는 여분 특징 (예를 들면, MQTT를 위한 <a href="https://github.com/mqttjs/MQTT.js/blob/master/README.md#qos">QoS</a>)를 가진 기존한 것을 확장합니다.</p>
<blockquote>
<p>Nest 마이크로서비스 작업과 기존 운송업자의 기능을 확장 할 수 있는 방법을 잘 이해하기 위해 NestJS Microservices를 Action 및 Advanced NestJS MicroserviceS 기사 시리즈에서 읽는 것이 좋습니다. <a href="https://dev.to/johnbiundo/series/4724">↗ NestJS Microservices in Action</a> <a href="https://dev.to/nestjs/part-1-introduction-and-setup-1a2l">↗ Advanced NestJS Microservices</a></p>
</blockquote>
<h2 id="creating-a-strategy">전략을 만드는 설명.</h2>
<p>첫째, 사용자 정의 운송업자를 대표하는 클래스를 정의 할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { CustomTransportStrategy, Server } from '@nestjs/microservices';

class GoogleCloudPubSubServer
  extends Server
  implements CustomTransportStrategy
{
  /**
   * Triggered when you run "app.listen()".
   */
  listen(callback: () =&gt; void) {
    callback();
  }

  /**
   * Triggered on application shutdown.
   */
  close() {}

  /**
   * You can ignore this method if you don't want transporter users
   * to be able to register event listeners. Most custom implementations
   * will not need this.
   */
  on(event: string, callback: Function) {
    throw new Error('Method not implemented.');
  }

  /**
   * You can ignore this method if you don't want transporter users
   * to be able to retrieve the underlying native server. Most custom implementations
   * will not need this.
   */
  unwrap&lt;T = never&gt;(): T {
    throw new Error('Method not implemented.');
  }
}</code></pre>
<blockquote>
<p>완전히 기능이 뛰어난 Google Cloud Pub/Sub 서버를 구현하지 않으며, 이는 운송업체에 적합한 기술 세부 정보를 필요로 할 것입니다.</p>
</blockquote>
<p>위의 예에서 <code>GoogleCloudPubSubServer</code> 클래스를 선언하고 <code>listen()</code> 및 <code>close()</code> 메소드가 <code>CustomTransportStrategy</code> 인터페이스에 의해 시행되었습니다. 우리의 클래스는 <code>@nestjs/microservices</code> 패키지에서 <code>Server</code> 클래스를 확장, 이는 여러 유용한 방법을 제공, 같은 Nest 실행 사용으로 메시지 핸들러를 등록합니다. 기존의 운송 전략의 기능을 확장하려면 해당 서버 클래스를 확장 할 수 있습니다. 예를 들어 <code>ServerRedis</code>. 컨벤션에 의해, 우리는 클래스 이름에 <code>"Server"</code> 스프릭스를 추가, 클래스는 메시지와 이벤트에 대한 하위 호출에 책임 (그리고 그들에게 응답, 필요한 경우).</p>
<p>이 곳에서는 내장 운송업자 대신 우리의 맞춤 전략을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
  AppModule,
  {
    strategy: new GoogleCloudPubSubServer(),
  },
);</code></pre>
<p><code>transport</code> 및 <code>options</code> 속성이있는 일반적인 운송업자 <code>options</code> 객체를 전달하는 대신, 우리는 단일 속성을 통과, <code>strategy</code>, 그 값은 우리의 사용자 정의 운송업자 클래스의 인스턴스입니다.</p>
<p><code>GoogleCloudPubSubServer</code> 클래스로 돌아가기. 실제 애플리케이션에서 <code>listen()</code> 방법은 메시지 브로커 또는 외부 서비스에 연결하고 가입자 또는 특정 채널을 듣는 것입니다 (그리고 <code>close()</code> 찢어지 방법은 구독을 제거하고 연결을 닫을 것입니다). 이 때문에 Nest microservices가 서로 소통하는 방법에 대한 좋은 이해가 필요합니다. 고급 NestJS Microservices 기사 시리즈를 읽는 것이 좋습니다. 이 장 대신 <code>Server</code> 클래스를 제공하는 기능에 초점을 맞추고 맞춤 전략을 구축 할 수 있는 방법을 사용할 수 있습니다. <a href="https://dev.to/nestjs/part-1-introduction-and-setup-1a2l">↗ Advanced NestJS Microservices article series</a></p>
<p>예를 들어, 다음 메시지 핸들러가 우리의 애플리케이션에 정의 된 것을 말한다 :</p>
<pre data-lang="typescript"><code>@MessagePattern('echo')
echo(@Payload() data: object) {
  return data;
}</code></pre>
<p>Nest runtime은 이 메시지 핸들러를 자동으로 등록합니다. <code>Server</code> 클래스를 사용하면 메시지 패턴이 등록되고 액세스하고 그에 할당 된 방법을 실행할 수 있습니다. 이 작업을 테스트하려면, 호출 기능 이전에 Listen() 메소드 내부에 <code>console.log</code> 호출을 추가하자:</p>
<pre data-lang="typescript"><code>listen(callback: () =&gt; void) {
  console.log(this.messageHandlers);
  callback();
}</code></pre>
<p>애플리케이션 재시작 후, 터미널에서 다음 로그를 볼 수 있습니다.</p>
<pre data-lang="text"><code>Map(1) {
  'echo' =&gt; [AsyncFunction (anonymous)] { isEventHandler: false, extras: {} }
}</code></pre>
<blockquote>
<p><code>@EventPattern</code> 데코레이터와 <strong>Hint</strong>, 당신은 동일한 출력을 볼 수 있지만 <code>isEventHandler</code> 속성은 <code>true</code>로 설정합니다.</p>
</blockquote>
<p><code>messageHandlers</code> 속성은 모든 메시지 (및 이벤트) 핸들러의 <code>Map</code>이며 패턴에 의해 키가 납니다. 메시지 핸들러에 대한 참조를 얻기 위해 키 (예 : <code>"echo"</code>)를 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>async listen(callback: () =&gt; void) {
  const echoHandler = this.messageHandlers.get('echo');
  console.log(await echoHandler('Hello world!'));
  callback();
}</code></pre>
<p><code>echoHandler</code>을 인수로 임의 문자열로 실행할 때 (<code>"Hello world!"</code> 여기에), 우리는 콘솔에서 그것을 볼 수:</p>
<pre data-lang="text"><code>Hello world!</code></pre>
<p>이 방법은 우리의 핸들러 메소드가 올바르게 실행되었는지 의미합니다.</p>
<p>가로수는 <code>CustomTransportStrategy</code>을 사용하면 핸들러가 RxJS 스트림에 감싸고 있습니다. 이것은 스트림을 실행하기 위해 구독해야 할 것을 의미합니다 (예 : interceptor가 실행 한 후 컨트롤러 논리로 계속). <a href="#/interceptors">↗ interceptors</a></p>
<p>예를 들면:</p>
<pre data-lang="typescript"><code>async listen(callback: () =&gt; void) {
  const echoHandler = this.messageHandlers.get('echo');
  const streamOrResult = await echoHandler('Hello World');
  if (isObservable(streamOrResult)) {
    streamOrResult.subscribe();
  }
  callback();
}</code></pre>
<h2 id="reporting-event-handler-errors">이벤트 핸들러 오류를보고</h2>
<p>이벤트 핸들러는 응답 스트림이 없습니다, 그래서 오류가 발생 하나 안에는 아무 것도 갈 수 없습니다. Nest는 대신 로그를 기록하지만 예외 필터가 실행된 후만. 필터가 예외에 일치하면 필터는 유일한 보고서입니다.</p>
<p>일부 운송업자는 이벤트 스트림을 스스로 기다리고 클라이언트 라이브러리에 실패를 손으로. <code>ServerKafka</code>은 다음과 같습니다. <code>kafkajs</code>는 거부를 기록하므로 Nest의 두 번째 보고서는 복제 할 것입니다. <code>propagatesEventHandlerErrors</code>를 <code>true</code>로 설정하면 다음을 설정한다.</p>
<pre data-lang="typescript"><code>class GoogleCloudPubSubServer
  extends Server
  implements CustomTransportStrategy
{
  /**
   * The client library reports an event handler failure, so Nest must not
   * log it a second time.
   */
  public override readonly propagatesEventHandlerErrors = true;
}</code></pre>
<p>기본값은 <code>false</code>이며, 상속 <code>handleEvent</code>를 사용하는 운송업자에 적합합니다. 이벤트 스트림에 가입하지 않고, Nest는 실패를보고 할 수 있는 유일한 일입니다.</p>
<h2 id="client-proxy">Client proxy</h2>
<p>첫번째 섹션에서 언급했듯이, 당신은 반드시 microservices를 창조하기 위하여 <code>@nestjs/microservices</code> 포장을 필요로 하지 않습니다. 그러나, 당신이 그것을 사용하고 사용자 정의 전략을 통합 할 필요가 있다면, 당신은 또한 "클라이언트"클래스를 제공해야 합니다.</p>
<blockquote>
<p>모든 <code>@nestjs/microservices</code> 기능 (예: 스트리밍)과 호환되는 완벽한 기능을 갖춘 클라이언트 클래스를 구현하는 <strong>Hint</strong>는 통신 기술에 대한 좋은 이해를 필요로한다. 프레임워크 사용. 더 많은 것을 배우기 위해, 기본적인 클라이언트 성분 기사를 보십시오. <a href="https://dev.to/nestjs/part-4-basic-client-component-16f9">↗ basic client component article</a></p>
</blockquote>
<p>외부 서비스 및 게시 메시지와 통신하기 (또는 방출 이벤트), 당신은 라이브러리 별 SDK 패키지를 사용하거나 <code>ClientProxy</code>을 확장하는 사용자 정의 클라이언트 클래스를 구현할 수 있습니다:</p>
<pre data-lang="typescript"><code>import { ClientProxy, ReadPacket, WritePacket } from '@nestjs/microservices';

class GoogleCloudPubSubClient extends ClientProxy {
  async connect(): Promise&lt;any&gt; {}
  async close() {}
  async dispatchEvent(packet: ReadPacket&lt;any&gt;): Promise&lt;any&gt; {}
  publish(
    packet: ReadPacket&lt;any&gt;,
    callback: (packet: WritePacket&lt;any&gt;) =&gt; void,
  ): () =&gt; void {}
  unwrap&lt;T = never&gt;(): T {
    throw new Error('Method not implemented.');
  }
}</code></pre>
<blockquote>
<p>완전히 기능을 갖춘 Google Cloud Pub/Sub 클라이언트를 구현하지 않으며, 이는 운송업체에 대한 기술 세부 정보를 필요로 할 것입니다.</p>
</blockquote>
<p><code>ClientProxy</code> 클래스는 연결 설정 및 폐쇄 방법을 구현해야하며, 게시 메시지 (<code>publish()</code>) 및 이벤트 (<code>dispatchEvent()</code>). 요청 응답 통신 스타일을 지원하지 않으면 <code>publish()</code> 메소드를 빈 상태로 남길 수 있습니다. 마찬가지로, 이벤트 기반 통신을 지원하지 않으면 <code>dispatchEvent()</code> 방법을 빈 상태로 남깁니다.</p>
<p>이러한 방법 실행의 것을 관찰하려면, 언제, 몇 <code>console.log</code> 통화를 추가하자:</p>
<pre data-lang="typescript"><code>class GoogleCloudPubSubClient extends ClientProxy {
  async connect(): Promise&lt;any&gt; {
    console.log('connect');
  }

  async close() {
    console.log('close');
  }

  async dispatchEvent(packet: ReadPacket&lt;any&gt;): Promise&lt;any&gt; {
    return console.log('event to dispatch: ', packet);
  }

  publish(
    packet: ReadPacket&lt;any&gt;,
    callback: (packet: WritePacket&lt;any&gt;) =&gt; void,
  ): () =&gt; void {
    console.log('message:', packet);

    // In a real-world application, the "callback" function should be executed
    // with the payload sent back from the responder. Here, we simulate a response
    // (after a 5-second delay) by passing back the same "data" we originally sent.
    //
    // The "isDisposed" flag on the WritePacket signals that no further data is
    // expected. If it's omitted or false, the data is emitted to the Observable.
    setTimeout(() =&gt; callback({ 
      response: packet.data,
      isDisposed: true,
    }), 5000);

    return () =&gt; console.log('teardown');
  }

  unwrap&lt;T = never&gt;(): T {
    throw new Error('Method not implemented.');
  }
}</code></pre>
<p>이 곳에서는 <code>GoogleCloudPubSubClient</code> 클래스의 인스턴스를 만들고 <code>send()</code> 메소드를 호출합니다. (이전 장에서 볼 수 있음), 반환된 관찰 가능한 스트림에 대한 하위 호출 :</p>
<pre data-lang="typescript"><code>const googlePubSubClient = new GoogleCloudPubSubClient();
googlePubSubClient
  .send('pattern', 'Hello world!')
  .subscribe((response) =&gt; console.log(response));</code></pre>
<p>터미널에서 다음 출력을 볼 수 있습니다.</p>
<pre data-lang="typescript"><code>connect
message: { pattern: 'pattern', data: 'Hello world!' }
Hello world! // &lt;-- after 5 seconds</code></pre>
<p>눈물다운 함수 (우리 <code>publish()</code> 방법 반환)가 실행되는지 테스트하려면 <code>timeout</code> 연산자를 스트림으로 적용하여 <code>setTimeout</code> 호출하기 전에 2 초로 설정하면 <code>callback</code> 함수를 호출합니다.</p>
<pre data-lang="typescript"><code>const googlePubSubClient = new GoogleCloudPubSubClient();
googlePubSubClient
  .send('pattern', 'Hello world!')
  .pipe(timeout(2000))
  .subscribe({
    next: (response) =&gt; console.log(response),
    error: (error) =&gt; console.error(error.message),
  });</code></pre>
<blockquote>
<p><code>timeout</code> 연산자는 <code>rxjs/operators</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p><code>timeout</code> 연산자 적용, 터미널 출력은 다음과 같이 보일 수 있습니다.</p>
<pre data-lang="typescript"><code>connect
message: { pattern: 'pattern', data: 'Hello world!' }
teardown // &lt;-- teardown
Timeout has occurred</code></pre>
<p>이벤트를 파견하기 위해 (메시지를 전송하는 것), <code>emit()</code> 방법을 사용합니다 :</p>
<pre data-lang="typescript"><code>googlePubSubClient.emit('event', 'Hello world!');</code></pre>
<p>콘솔에서 다음을 볼 수 있습니다:</p>
<pre data-lang="typescript"><code>connect
event to dispatch:  { pattern: 'event', data: 'Hello world!' }</code></pre>
<h2 id="message-serialization">메시지 serialization</h2>
<p>클라이언트 측에 응답의 serialization의 주위에 사용자 정의 논리를 추가하려면, 클라이언트 클래스를 확장하는 사용자 정의 클래스를 사용하거나 자녀 클래스의 하나. 성공적인 응답을 수정하려면 <code>serializeResponse()</code> 메소드를 무시합니다. 이 클라이언트를 통해 이동하는 오류를 수정하기 위해 <code>serializeError()</code> 메소드를 override합니다. 이 사용자 정의 클래스를 사용하려면 <code>customClass</code> 속성을 사용하여 <code>ClientsModule.register()</code> 메소드에 클래스를 직접 전달합니다. 아래는 <code>RpcException</code>에 각 오류를 직렬화하는 custom <code>ClientProxy</code>의 예입니다.</p>
<pre data-lang='typescript title="error-handling.proxy.ts"'><code>import { ClientTCP, RpcException } from '@nestjs/microservices';

class ErrorHandlingProxy extends ClientTCP {
  serializeError(err: Error) {
    return new RpcException(err);
  }
}</code></pre>
<p>그런 다음 <code>ClientsModule</code>에서 사용하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ClientsModule.register([{
      name: 'CustomProxy',
      customClass: ErrorHandlingProxy,
    }]),
  ]
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 클래스의 인스턴스가 아닌 <code>customClass</code> 클래스를 통과합니다. Nest는 <code>options</code> 속성에서 새로운 <code>ClientProxy</code>에 주어진 <code>options</code>를 전달합니다.</p>
</blockquote>
`,
  en: `<p>Nest provides a variety of <strong>transporters</strong> out of the box, as well as an API for building custom transport strategies.
Transporters let you connect components over a network using a pluggable communications layer and a simple application-level message protocol (see the <a href="https://dev.to/nestjs/integrate-nestjs-with-external-services-using-microservice-transporters-part-1-p3">full article</a>).</p>
<blockquote>
<p><strong>Hint</strong> Building a microservice with Nest doesn't necessarily mean you must use the <code>@nestjs/microservices</code> package. For example, if you want to communicate with external services (e.g., other microservices written in different languages), you may not need all the features provided by the <code>@nestjs/microservices</code> library.
If you don't need the decorators that let you define subscribers declaratively (<code>@EventPattern</code> or <code>@MessagePattern</code>), running a <a href="#/standalone-applications">standalone application</a> and managing connections and channel subscriptions manually is enough for most use cases, and gives you more flexibility.</p>
</blockquote>
<p>With a custom transporter, you can integrate any messaging system or protocol (including Google Cloud Pub/Sub, Amazon Kinesis, and others), or extend an existing one with extra features (for example, <a href="https://github.com/mqttjs/MQTT.js/blob/master/README.md#qos">QoS</a> for MQTT).</p>
<blockquote>
<p><strong>Hint</strong> To better understand how Nest microservices work and how you can extend the capabilities of existing transporters, we recommend reading the <a href="https://dev.to/johnbiundo/series/4724">NestJS Microservices in Action</a> and <a href="https://dev.to/nestjs/part-1-introduction-and-setup-1a2l">Advanced NestJS Microservices</a> article series.</p>
</blockquote>
<h2 id="creating-a-strategy">Creating a strategy</h2>
<p>First, let's define a class representing our custom transporter:</p>
<pre data-lang="typescript"><code>import { CustomTransportStrategy, Server } from '@nestjs/microservices';

class GoogleCloudPubSubServer
  extends Server
  implements CustomTransportStrategy
{
  /**
   * Triggered when you run "app.listen()".
   */
  listen(callback: () =&gt; void) {
    callback();
  }

  /**
   * Triggered on application shutdown.
   */
  close() {}

  /**
   * You can ignore this method if you don't want transporter users
   * to be able to register event listeners. Most custom implementations
   * will not need this.
   */
  on(event: string, callback: Function) {
    throw new Error('Method not implemented.');
  }

  /**
   * You can ignore this method if you don't want transporter users
   * to be able to retrieve the underlying native server. Most custom implementations
   * will not need this.
   */
  unwrap&lt;T = never&gt;(): T {
    throw new Error('Method not implemented.');
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> This chapter doesn't implement a fully-featured Google Cloud Pub/Sub server, as that would require diving into transporter-specific technical details.</p>
</blockquote>
<p>In the example above, we declared the <code>GoogleCloudPubSubServer</code> class and provided the <code>listen()</code> and <code>close()</code> methods enforced by the <code>CustomTransportStrategy</code> interface.
Our class also extends the <code>Server</code> class from the <code>@nestjs/microservices</code> package, which provides several useful methods, such as the ones the Nest runtime uses to register message handlers. Alternatively, to extend the capabilities of an existing transport strategy, you can extend the corresponding server class, for example, <code>ServerRedis</code>.
By convention, we added the <code>"Server"</code> suffix to the class name, because the class is responsible for subscribing to messages and events (and responding to them, if necessary).</p>
<p>With this in place, we can use our custom strategy instead of a built-in transporter:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
  AppModule,
  {
    strategy: new GoogleCloudPubSubServer(),
  },
);</code></pre>
<p>Instead of passing the usual transporter options object with the <code>transport</code> and <code>options</code> properties, we pass a single property, <code>strategy</code>, whose value is an instance of our custom transporter class.</p>
<p>Back to the <code>GoogleCloudPubSubServer</code> class. In a real-world application, the <code>listen()</code> method would establish a connection to the message broker or external service and register subscribers or listen to specific channels (and the <code>close()</code> teardown method would remove the subscriptions and close the connection).
Since this requires a good understanding of how Nest microservices communicate with each other, we recommend reading the <a href="https://dev.to/nestjs/part-1-introduction-and-setup-1a2l">Advanced NestJS Microservices article series</a>.
This chapter instead focuses on the capabilities the <code>Server</code> class provides and how you can use them to build custom strategies.</p>
<p>For example, let's say that the following message handler is defined somewhere in our application:</p>
<pre data-lang="typescript"><code>@MessagePattern('echo')
echo(@Payload() data: object) {
  return data;
}</code></pre>
<p>The Nest runtime registers this message handler automatically. With the <code>Server</code> class, you can see which message patterns have been registered, and access and execute the methods assigned to them.
To test this out, let's add a <code>console.log</code> call inside the <code>listen()</code> method, before the <code>callback</code> function is called:</p>
<pre data-lang="typescript"><code>listen(callback: () =&gt; void) {
  console.log(this.messageHandlers);
  callback();
}</code></pre>
<p>After your application restarts, you'll see the following log in your terminal:</p>
<pre data-lang="text"><code>Map(1) {
  'echo' =&gt; [AsyncFunction (anonymous)] { isEventHandler: false, extras: {} }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> With the <code>@EventPattern</code> decorator, you would see the same output, but with the <code>isEventHandler</code> property set to <code>true</code>.</p>
</blockquote>
<p>The <code>messageHandlers</code> property is a <code>Map</code> of all message (and event) handlers, keyed by pattern.
You can use a key (for example, <code>"echo"</code>) to get a reference to the message handler:</p>
<pre data-lang="typescript"><code>async listen(callback: () =&gt; void) {
  const echoHandler = this.messageHandlers.get('echo');
  console.log(await echoHandler('Hello world!'));
  callback();
}</code></pre>
<p>When we execute <code>echoHandler</code> with an arbitrary string as the argument (<code>"Hello world!"</code> here), we should see it in the console:</p>
<pre data-lang="text"><code>Hello world!</code></pre>
<p>This means that our handler method was executed correctly.</p>
<p>When you use a <code>CustomTransportStrategy</code> with <a href="#/interceptors">interceptors</a>, the handlers are wrapped in RxJS streams. This means you need to subscribe to them to execute the streams' underlying logic (e.g., to continue into the controller logic after an interceptor has run).</p>
<p>For example:</p>
<pre data-lang="typescript"><code>async listen(callback: () =&gt; void) {
  const echoHandler = this.messageHandlers.get('echo');
  const streamOrResult = await echoHandler('Hello World');
  if (isObservable(streamOrResult)) {
    streamOrResult.subscribe();
  }
  callback();
}</code></pre>
<h2 id="reporting-event-handler-errors">Reporting event handler errors</h2>
<p>An event handler has no response stream, so an error thrown inside one has nowhere to go. Nest logs it instead, but only after your exception filters run. If one of your filters matches the exception, that filter is the only report.</p>
<p>Some transporters await the event stream themselves and hand the failure to their client library, which reports it. <code>ServerKafka</code> does this: <code>kafkajs</code> logs the rejection, so a second report from Nest would duplicate it. Set <code>propagatesEventHandlerErrors</code> to <code>true</code> in that case:</p>
<pre data-lang="typescript"><code>class GoogleCloudPubSubServer
  extends Server
  implements CustomTransportStrategy
{
  /**
   * The client library reports an event handler failure, so Nest must not
   * log it a second time.
   */
  public override readonly propagatesEventHandlerErrors = true;
}</code></pre>
<p>The default is <code>false</code>, which suits a transporter that uses the inherited <code>handleEvent</code>. Nothing subscribes to the event stream there, so Nest is the only thing that can report the failure.</p>
<h2 id="client-proxy">Client proxy</h2>
<p>As mentioned in the first section, you don't necessarily need the <code>@nestjs/microservices</code> package to create microservices. However, if you use it and need to integrate a custom strategy, you also need to provide a "client" class.</p>
<blockquote>
<p><strong>Hint</strong> Implementing a fully-featured client class compatible with all <code>@nestjs/microservices</code> features (e.g., streaming) requires a good understanding of the communication techniques the framework uses. To learn more, see the <a href="https://dev.to/nestjs/part-4-basic-client-component-16f9">basic client component article</a>.</p>
</blockquote>
<p>To communicate with an external service and publish messages (or emit events), you can either use a library-specific SDK package or implement a custom client class that extends <code>ClientProxy</code>:</p>
<pre data-lang="typescript"><code>import { ClientProxy, ReadPacket, WritePacket } from '@nestjs/microservices';

class GoogleCloudPubSubClient extends ClientProxy {
  async connect(): Promise&lt;any&gt; {}
  async close() {}
  async dispatchEvent(packet: ReadPacket&lt;any&gt;): Promise&lt;any&gt; {}
  publish(
    packet: ReadPacket&lt;any&gt;,
    callback: (packet: WritePacket&lt;any&gt;) =&gt; void,
  ): () =&gt; void {}
  unwrap&lt;T = never&gt;(): T {
    throw new Error('Method not implemented.');
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> This chapter doesn't implement a fully-featured Google Cloud Pub/Sub client, as that would require diving into transporter-specific technical details.</p>
</blockquote>
<p>The <code>ClientProxy</code> class requires you to implement methods for establishing and closing the connection, and for publishing messages (<code>publish()</code>) and events (<code>dispatchEvent()</code>).
If you don't need to support the request-response communication style, you can leave the <code>publish()</code> method empty. Likewise, if you don't need to support event-based communication, leave the <code>dispatchEvent()</code> method empty.</p>
<p>To observe which of these methods run, and when, let's add several <code>console.log</code> calls:</p>
<pre data-lang="typescript"><code>class GoogleCloudPubSubClient extends ClientProxy {
  async connect(): Promise&lt;any&gt; {
    console.log('connect');
  }

  async close() {
    console.log('close');
  }

  async dispatchEvent(packet: ReadPacket&lt;any&gt;): Promise&lt;any&gt; {
    return console.log('event to dispatch: ', packet);
  }

  publish(
    packet: ReadPacket&lt;any&gt;,
    callback: (packet: WritePacket&lt;any&gt;) =&gt; void,
  ): () =&gt; void {
    console.log('message:', packet);

    // In a real-world application, the "callback" function should be executed
    // with the payload sent back from the responder. Here, we simulate a response
    // (after a 5-second delay) by passing back the same "data" we originally sent.
    //
    // The "isDisposed" flag on the WritePacket signals that no further data is
    // expected. If it's omitted or false, the data is emitted to the Observable.
    setTimeout(() =&gt; callback({ 
      response: packet.data,
      isDisposed: true,
    }), 5000);

    return () =&gt; console.log('teardown');
  }

  unwrap&lt;T = never&gt;(): T {
    throw new Error('Method not implemented.');
  }
}</code></pre>
<p>With this in place, let's create an instance of the <code>GoogleCloudPubSubClient</code> class and call the <code>send()</code> method (which you might have seen in earlier chapters), subscribing to the returned observable stream:</p>
<pre data-lang="typescript"><code>const googlePubSubClient = new GoogleCloudPubSubClient();
googlePubSubClient
  .send('pattern', 'Hello world!')
  .subscribe((response) =&gt; console.log(response));</code></pre>
<p>You should see the following output in your terminal:</p>
<pre data-lang="typescript"><code>connect
message: { pattern: 'pattern', data: 'Hello world!' }
Hello world! // &lt;-- after 5 seconds</code></pre>
<p>To test whether the teardown function (which our <code>publish()</code> method returns) runs, let's apply the <code>timeout</code> operator to the stream, set to 2 seconds so that it throws before our <code>setTimeout</code> calls the <code>callback</code> function:</p>
<pre data-lang="typescript"><code>const googlePubSubClient = new GoogleCloudPubSubClient();
googlePubSubClient
  .send('pattern', 'Hello world!')
  .pipe(timeout(2000))
  .subscribe({
    next: (response) =&gt; console.log(response),
    error: (error) =&gt; console.error(error.message),
  });</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>timeout</code> operator is imported from the <code>rxjs/operators</code> package.</p>
</blockquote>
<p>With the <code>timeout</code> operator applied, your terminal output should look as follows:</p>
<pre data-lang="typescript"><code>connect
message: { pattern: 'pattern', data: 'Hello world!' }
teardown // &lt;-- teardown
Timeout has occurred</code></pre>
<p>To dispatch an event (instead of sending a message), use the <code>emit()</code> method:</p>
<pre data-lang="typescript"><code>googlePubSubClient.emit('event', 'Hello world!');</code></pre>
<p>You should see the following in the console:</p>
<pre data-lang="typescript"><code>connect
event to dispatch:  { pattern: 'event', data: 'Hello world!' }</code></pre>
<h2 id="message-serialization">Message serialization</h2>
<p>To add custom logic around the serialization of responses on the client side, use a custom class that extends the <code>ClientProxy</code> class or one of its child classes. To modify successful responses, override the <code>serializeResponse()</code> method; to modify any errors that go through this client, override the <code>serializeError()</code> method. To use this custom class, pass the class itself to the <code>ClientsModule.register()</code> method using the <code>customClass</code> property. Below is an example of a custom <code>ClientProxy</code> that serializes each error into an <code>RpcException</code>.</p>
<pre data-lang='typescript title="error-handling.proxy.ts"'><code>import { ClientTCP, RpcException } from '@nestjs/microservices';

class ErrorHandlingProxy extends ClientTCP {
  serializeError(err: Error) {
    return new RpcException(err);
  }
}</code></pre>
<p>Then use it in the <code>ClientsModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ClientsModule.register([{
      name: 'CustomProxy',
      customClass: ErrorHandlingProxy,
    }]),
  ]
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> You pass the class itself to <code>customClass</code>, not an instance of the class. Nest creates the instance for you and passes any options given in the <code>options</code> property to the new <code>ClientProxy</code>.</p>
</blockquote>
`
})
