registerDocument("/microservices/basics", {
  ko: `<p>기존 (일때는 모놀리딕) 응용 건축 외에도 Nest는 기본적으로 개발의 microservice 건축 스타일을 지원합니다. 대부분의 개념은 의존성 주입, 장식, 예외 필터, 파이프, 가드 및 interceptors와 같은이 문서에서 다른 곳에서 논의, microservices에 똑같게 적용. 가능한 경우, Nest 추상 구현 세부 사항이 동일한 구성 요소가 HTTP 기반 플랫폼, WebSockets 및 microservices를 통해 실행할 수 있도록 합니다. 이 섹션은 마이크로서비스에 특정 Nest의 측면을 다룹니다.</p>
<p>Nest에서 microservice는 기본적으로 HTTP보다 다른 전송 레이어를 사용하는 애플리케이션입니다.</p>
<blockquote>
<p>RabbitMQ를 통해 이야기하는 두 가지 완벽한 서비스를 위해 이벤트, 요청 응답, retries, 죽은 letter 큐 및 충돌을 생존하는 메시지가 필요합니다. RabbitMQ와 Node.js에서 microservices를 빌드하십시오. <a href="#/tutorials/microservices-rabbitmq">↗ Build microservices in Node.js with RabbitMQ</a></p>
</blockquote>
<figure><img alt="Overview" class="illustrative-image" loading="lazy" src="assets/Microservices_1.png"/></figure>
<p>Nest는 여러 내장 된 운송 층 구현을 지원하며 운송업자라고하며 다른 microservice 인스턴스 사이의 메시지를 전달하는 역할을 담당합니다. 대부분의 운송업자는 요청 응답 및 이벤트 기반 메시지 스타일 모두 기본적으로 지원합니다. Nest는 두 스타일에 대한 canonical 인터페이스 뒤에 각 운송업자의 구현 세부 사항을 요약합니다. 이로 인해 하나의 전송층에서 다른 (예를 들어, 특정 전송층의 신뢰성 또는 성능 기능을 활용)으로 전환 할 수 있습니다.</p>
<h2 id="installation">설치</h2>
<p>microservices를 구축하기 위해, 먼저 필요한 패키지를 설치:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/microservices</code></pre>
<h2 id="getting-started">시작하기</h2>
<p>microservice를 즉시 사용하려면 <code>NestFactory</code> 클래스의 <code>createMicroservice()</code> 메소드를 사용하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    {
      transport: Transport.TCP,
    },
  );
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
  await app.listen();
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong> Microservices는 <strong>TCP</strong> 전송 레이어를 기본적으로 사용합니다.</p>
</blockquote>
<p><code>createMicroservice()</code> 방법의 두 번째 인수는 <code>options</code> 객체입니다.</p>
<table>
<tr>
<td><code>transport</code></td>
<td>운송업자 (예 : <code>Transport.NATS</code>)를 지정합니다.</td>
</tr>
<tr>
<td><code>options</code></td>
<td>운송업자 행동을 결정하는 운송업자 별 옵션 객체</td>
</tr>
</table>
<p><code>options</code> 객체는 선택된 운송업자에 적합합니다. <strong>TCP</strong> 운송업자는 아래에 설명된 속성을 노출합니다. 다른 운송업자 (예를들면, Redis 또는 MQTT)는, 유효한 <code>options</code>의 묘사를 위한 관련 장을 참조하십시오.</p>
<table>
<tr>
<td><code>host</code></td>
<td>연결 hostname (기본값: <code>'localhost'</code>). NestJS v12.5로 시작, 빈 값 (<code>undefined</code>, <code>null</code> 또는 <code>''</code>)은 <code>'localhost'</code>을 의미하며 다른 호스트가 연결되는 서버는 컨테이너에서 실행되는 예를 들어 <code>'0.0.0.0'</code> 또는 <code>'::'</code>을 설정해야 합니다.</td>
</tr>
<tr>
<td><code>port</code></td>
<td>연결 포트 (기본값: <code>3000</code>)</td>
</tr>
<tr>
<td><code>retryAttempts</code></td>
<td>서버의 수는 예상치 못한 (기본값: <code>0</code>)를 닫은 후 다시 듣는 것입니다.</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>시도 (ms) 사이 지연 (기본값: <code>0</code>)</td>
</tr>
<tr>
<td><code>serializer</code></td>
<td>통근 메시지에 대한 사용자 정의 <a href="https://github.com/nestjs/nest/blob/master/packages/microservices/interfaces/serializer.interface.ts">serializer</a></td>
</tr>
<tr>
<td><code>deserializer</code></td>
<td>수신된 메시지에 대한 Custom <a href="https://github.com/nestjs/nest/blob/master/packages/microservices/interfaces/deserializer.interface.ts">deserializer</a></td>
</tr>
<tr>
<td><code>socketClass</code></td>
<td><code>TcpSocket</code> (기본값: <code>JsonSocket</code>)를 확장하는 사용자 정의 소켓</td>
</tr>
<tr>
<td><code>tlsOptions</code></td>
<td>TLS 프로토콜을 구성하는 옵션 (TLS 지원 참조) <a href="#/microservices/basics#tls-support">↗ TLS support</a></td>
</tr>
<tr>
<td><code>maxBufferSize</code></td>
<td>단일 패킷의 최대 길이, 문자 (기본값: <code>16 * 1024 * 1024</code>). 더 큰 길이를 선언하는 패킷은 버퍼링되기 전에 거부되며 연결이 떨어졌습니다. NestJS v12.5로 시작하면 각 패킷에 적용되며, 기본값은 <code>128 * 1024 * 1024</code>로 낮아졌습니다. 클라이언트는 자신의 <code>maxBufferSize</code>를 replies에 적용하여 수신합니다. NestJS v12.7부터, 전송된 패킷에 적용된다. 더 긴 것은 자신의 요청, 응답, 또는 이벤트가 실패하므로 두 끝 모두 제한을 올릴 수 있습니다.</td>
</tr>
<tr>
<td><code>incompleteMessageTimeout</code></td>
<td>얼마나 (MS) 동료가 연결이 떨어질 때까지 패킷의 중간에 침묵을 유지할 수 있습니다. <code>0</code>로 설정하여 비활성화하십시오 (기본값: <code>30000</code>)</td>
</tr>
<tr>
<td><code>messageReceiveTimeout</code></td>
<td>얼마나 오래 (MS) 동료는 연결이 떨어질 때까지 첫 번째 문자에서 단일 패킷을 보낼 수 있습니다. <code>incompleteMessageTimeout</code>과는 달리, 더 읽기는 그것을 확장하지 않습니다. <code>0</code>로 설정하여 비활성화합니다. (기본값: <code>300000</code>).</td>
</tr>
<tr>
<td><code>maxSendBufferSize</code></td>
<td>연결이 떨어질 때까지 읽지 않는 동료를 위해 할당될 수 있는 응답 바이트의 최대 수는 떨어졌습니다. <code>0</code>로 설정하여 비활성화하십시오 (기본: 128MB)</td>
</tr>
<tr>
<td><code>drainTimeout</code></td>
<td>얼마나 (MS) 응답은 연결이 떨어질 전에 작성된 그들 중 하나가없는 경우, 이동할 수 있습니다. <code>0</code>로 설정하여 비활성화하십시오 (기본값: <code>30000</code>)</td>
</tr>
<tr>
<td><code>maxConcurrentMessages</code></td>
<td>단일 피어의 많은 메시지가 동시에 처리 될 수 있습니다. 핸들러가 될 때까지 메시지가 계산되며, 스트림이 반환되고, 정착했습니다. 나중에 메시지 대기, 그리고 <code>maxBufferSize</code> 문자 이상 한 번 기다리고 있습니다, 동료에서 읽기가 중단됩니다. 메시지가 대기하고 <code>drainTimeout</code>에 대한 결산 된 것 중 아무도없는 경우 연결이 떨어졌습니다. <code>0</code>로 설정하여 비활성화합니다 (기본값: <code>1000</code>).</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>우아한 폐쇄를 가능하게 합니다. 서버가 닫을 때 서버가 요청 또는 이벤트가 처리 된 연결을 유지하면 그 작업을 수행 할 때까지 더 이상 메시지가 걸립니다. 다른 연결은 닫히는 즉시 (기본값: <code>false</code>)</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>모든 연결의 가장 긴 시간은 <code>gracefulShutdown</code>이 활성화 될 때 닫힙니다 (기본값: <code>10000</code>)</td>
</tr>
</table>
<p><code>maxBufferSize</code>, <code>incompleteMessageTimeout</code>, <code>messageReceiveTimeout</code>, <code>maxSendBufferSize</code>, <code>drainTimeout</code> 또는 <code>maxConcurrentMessages</code>는 <code>NaN</code>이 아닌 <code>Number()</code>이 설정되지 않는 환경 변수로 만들어서 기본값을 얻습니다.</p>
<blockquote>
<p>응답에서 <strong>Hint</strong> Unsubscribing은 서버의 스트림을 끝낼 수 없으며 <code>maxConcurrentMessages</code>을 향해 계산하는 것을 유지합니다. 많은 통화가 결코 끝나지 않는 패턴에 대한 클라이언트를 공유하면, 한계를 올리거나 그 패턴을 자신의 클라이언트에게 부여합니다.</p>
</blockquote>
<h2 id="message-and-event-patterns">메시지와 이벤트 패턴</h2>
<p>Microservices는 패턴에 의해 메시지와 이벤트를 모두 인식합니다. 패턴은 일반 값, 예를들면, 리터 객체 또는 문자열입니다. 패턴은 자동으로 직렬화되어 메시지의 데이터 부분과 함께 네트워크를 통해 전송됩니다. 이 방법, 메시지 발송인 및 소비자는 어떤 처리가 소비되는지 조정할 수 있습니다.</p>
<p>Nest는 키와 값에 의해 핸들러에 객체 패턴을 일치합니다. 고정 제한 내에서 : 객체 당 최대 5 레벨, 20 키 (또는 배열 당 항목), 최대 256 문자의 키, 최대 4096 문자의 문자열 값, 전체 패턴의 100 키. 이 한계를 넘어 패턴의 일부 또는 과거 100 키의 전체 패턴은 일치하기 전에 <code>[TOO_MANY_KEYS]</code>과 같은 마커로 대체되므로 핸들러의 패턴을 유지하십시오. JSON 텍스트로 도착하는 패턴은 1 MiB보다 긴 1 MiB가 평평한 문자열로 일치합니다.</p>
<h2 id="request-response">요청 응답</h2>
<p>요청 응답 메시지 스타일은 서비스간에 메시지를 교환 할 때 유용합니다. 그것은 서비스를 실제로 메시지 수신, 당신이 수동으로 acknowledgment 프로토콜을 구현하는 필요 없이. 그러나, 요청 응답은 항상 최선의 적합하지 않습니다. 예를 들어, <a href="https://docs.confluent.io/3.0.0/streams/">Kafka</a> 또는 <a href="https://docs.nats.io/nats-concepts/jetstream">NATS JetStream</a>과 같은 로그 기반 지속성을 사용하는 스트리밍 플랫폼은 다른 과제를 위해 최적화되어 이벤트 메시징 패러다임과 더 많은 정렬됩니다 (더 자세한 내용은 이벤트 기반 메시징 참조). <a href="#/microservices/basics#event-based">↗ event-based messaging</a></p>
<p>요청 응답 메시지를 활성화하려면 Nest는 두 개의 논리 채널을 생성합니다. 수신 응답을 기다리는 데이터와 다른 사람. 몇몇 underlying 수송을 위해, <a href="https://nats.io/">NATS</a> 같이, 이 이중 수로 지원은 상자에서 제공됩니다. 다른 사람들을 위해, Nest는 수동으로 분리 된 채널을 생성하여 보상합니다. 요청 응답 메시지 스타일이 필요하지 않으면 이벤트 기반 방법을 사용 고려하십시오.</p>
<p>request-response paradigm에 근거를 둔 메시지 핸들러를 만들기 위하여는, <code>@nestjs/microservices</code> 포장에서 가져오기되는 <code>@MessagePattern()</code> 장식새김을 이용합니다. 컨트롤러 클래스 내에서만 이 데코레이터를 사용하며, 애플리케이션에 대한 항목 점수로 봉사합니다. Nest runtime은 프로바이더에서 무시합니다. <a href="#/controllers">↗ controller</a></p>
<pre data-lang='typescript title="math.controller.ts"'><code>import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class MathController {
  @MessagePattern({ cmd: 'sum' })
  accumulate(data: number[]): number {
    return (data || []).reduce((a, b) =&gt; a + b);
  }
}</code></pre>
<pre data-lang='javascript title="math.controller.js"'><code>import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class MathController {
  @MessagePattern({ cmd: 'sum' })
  accumulate(data) {
    return (data || []).reduce((a, b) =&gt; a + b);
  }
}</code></pre>
<p>위 코드에서 <code>accumulate()</code> 메시지 핸들러는 <code>{ cmd: 'sum' }</code> 메시지 패턴과 일치하는 메시지를 듣습니다. 메시지 핸들러는 단일 인수를 취하며 <code>data</code>는 클라이언트에서 전달됩니다. 이 경우 <code>data</code>는 축적된 숫자의 배열입니다.</p>
<h2 id="asynchronous-responses">Asynchronous 응답</h2>
<p>메시지 핸들러는 비동기 또는 비동기적으로 반응할 수 있으므로 <code>async</code> 방법은 지원됩니다.</p>
<pre data-lang="typescript"><code>@MessagePattern({ cmd: 'sum' })
async accumulate(data: number[]): Promise&lt;number&gt; {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@MessagePattern({ cmd: 'sum' })
async accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<p>메시지 핸들러는 <code>Observable</code>을 돌려 스트림이 완료 될 때까지 결과를 표시하는 경우,</p>
<pre data-lang="typescript"><code>@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): Observable&lt;number&gt; {
  return from([1, 2, 3]);
}</code></pre>
<pre data-lang="javascript"><code>@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return from([1, 2, 3]);
}</code></pre>
<p>위의 예에서, 메시지 핸들러는 배열의 각 항목에 대해 한 번 세 번 응답합니다.</p>
<h2 id="event-based">Event-based</h2>
<p>요청 응답 방법들은 서비스 간의 메시지를 교환하는 데 잘 작동하지만, 응답을 기다리지 않고 <strong>이벤트</strong>를 게시 할 수 있는 이벤트 기반 메시징에 더 적합합니다. 이러한 경우, 요청 응답에 대한 두 채널을 유지의 머리가 불필요합니다.</p>
<p>예를 들어, 특정 조건이 시스템의이 부분에 발생 한 다른 서비스를 통지하려는 경우, 이벤트 기반 메시지 스타일을 사용합니다.</p>
<p>이벤트 핸들러를 만들려면 <code>@EventPattern()</code> 꾸러미를 사용하여 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
<pre data-lang="typescript"><code>@EventPattern('user_created')
async handleUserCreated(data: Record&lt;string, unknown&gt;) {
  // business logic
}</code></pre>
<pre data-lang="javascript"><code>@EventPattern('user_created')
async handleUserCreated(data) {
  // business logic
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 단일 이벤트 패턴에 대한 여러 이벤트 핸들러를 등록 할 수 있으며, Nest는 모든 것을 병렬로 세웁니다.</p>
</blockquote>
<p><code>handleUserCreated()</code> 이벤트 핸들러는 <code>'user_created'</code> 이벤트를 듣습니다. 이벤트 핸들러는 클라이언트로부터 <code>data</code>가 전달됩니다 (이 경우, 네트워크에 전송되는 이벤트 페이로드).</p>
<h2 id="additional-request-details">추가 요청 세부 사항</h2>
<p>더 고급 시나리오에서 수신 요청에 대한 추가 세부 정보가 필요할 수 있습니다. 예를 들어, 와일드카드 구독을 사용하여 NATS를 사용할 때, 제작자가 메시지를 보내는 원래 주제를 검색 할 수 있습니다. 마찬가지로 Kafka와 마찬가지로 메시지 헤더에 액세스 할 필요가 있습니다. 이렇게하려면 아래에서 내장 된 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>@MessagePattern('time.us.*')
getDate(@Payload() data: number[], @Ctx() context: NatsContext) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('time.us.*')
getDate(data, context) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}</code></pre>
<blockquote>
<p>힌트 <code>@Payload()</code>, <code>@Ctx()</code>, <code>NatsContext</code>는 <code>@nestjs/microservices</code>에서 가져오기됩니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong>는 <code>@Payload()</code> 데코레이터에 속성 키를 전달하여 들어오는 페이로드 객체, 예를 들어 <code>@Payload('id')</code>의 특정 속성을 추출 할 수 있습니다. schema에 대한 페이로드를 검증하려면 microservice 파이프를 참조하십시오. <a href="#/microservices/pipes">↗ microservice pipes</a></p>
</blockquote>
<h2 id="client-producer-class">Client(producer class)</h2>
<p>클라이언트 Nest 애플리케이션은 메시지, 또는 이벤트를 게시 할 수 있습니다, <code>ClientProxy</code> 클래스를 사용하여 Nest 마이크로서비스. 이 클래스는 <code>send()</code> (요청-response 메시징) 및 <code>emit()</code> (이벤트 구동 메시징)와 같은 원격 마이크로서비스로 기념하기위한 여러 방법을 제공합니다. 다음의 방법으로 이 클래스의 인스턴스를 얻을 수 있습니다.</p>
<p>한 가지 접근법은 <code>ClientsModule</code>을 가져올 것입니다. 이는 정적 <code>register()</code> 방법을 노출합니다. 이 방법은 microservice 수송기를 대표하는 객체의 배열을 가지고 있습니다. 각 객체는 <code>name</code> 속성을 포함해야하며 <code>transport</code> 속성 (omitted 경우 Nest는 <code>Transport.TCP</code>를 사용) 및 <code>options</code> 속성을 포함 할 수 있습니다.</p>
<p><code>name</code> 속성은 <code>ClientProxy</code> 인스턴스를 주입하는 데 사용할 수 있는 주입 토큰 역할을합니다. 이 값은 비 class-based Provider 토큰에 설명된 것과 같이 문자열이나 JavaScript 기호가 될 수 있습니다. <a href="#/fundamentals/custom-providers#non-class-based-provider-tokens">↗ non-class-based provider tokens</a></p>
<p><code>options</code> 속성은 <code>createMicroservice()</code> 방법 이전을 본 동일한 속성을 가진 객체입니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      { name: 'MATH_SERVICE', transport: Transport.TCP },
    ]),
  ],
})</code></pre>
<p>또는 설정 중 구성을 제공하거나 다른 비동기 프로세스를 수행해야하는 경우 <code>registerAsync()</code> 방법을 사용합니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        imports: [ConfigModule],
        name: 'MATH_SERVICE',
        useFactory: async (configService: ConfigService) =&gt; ({
          transport: Transport.TCP,
          options: {
            host: configService.get('HOST'),
            port: configService.get('PORT'),
          },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
})</code></pre>
<p>모듈이 가져오기되면 <code>@Inject()</code>의 데코레이터를 사용하여 <code>ClientProxy</code> 인스턴스를 <code>'MATH_SERVICE'</code> 운송업자에 삽입합니다.</p>
<pre data-lang="typescript"><code>constructor(
  @Inject('MATH_SERVICE') private client: ClientProxy,
) {}</code></pre>
<blockquote>
<p><code>ClientsModule</code> 및 <code>ClientProxy</code> 클래스를 <strong>Hint</strong>는 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>한 번에, 당신은 다른 서비스 (<code>ConfigService</code>)에서 운송업자 구성을 표를 할 필요가 있습니다. 오히려 클라이언트 애플리케이션에 하드 코딩보다. 이렇게하려면 <code>ClientProxyFactory</code> 클래스를 사용하여 사용자 정의 프로바이더를 등록하십시오. 이 클래스는 운송 옵션 객체를 수용하는 정적 <code>create()</code> 메소드를 제공하며 사용자 정의 <code>ClientProxy</code> 인스턴스를 반환합니다. <a href="#/fundamentals/custom-providers">↗ custom provider</a></p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: 'MATH_SERVICE',
      useFactory: (configService: ConfigService) =&gt; {
        const mathSvcOptions = configService.getMathSvcOptions();
        return ClientProxyFactory.create(mathSvcOptions);
      },
      inject: [ConfigService],
    }
  ]
  ...
})</code></pre>
<blockquote>
<p><code>ClientProxyFactory</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>또 다른 옵션은 <code>@Client()</code> 속성 데코레이터를 사용하도록합니다.</p>
<pre data-lang="typescript"><code>@Client({ transport: Transport.TCP })
client: ClientProxy;</code></pre>
<blockquote>
<p><code>@Client()</code> 데코레이터는 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>@Client()</code> 데코레이터는 선호하는 기술이 아니며 클라이언트가이 방법을 생성하기 때문에 테스트하고 공유하기가 어렵습니다.</p>
<p><code>ClientProxy</code>은 게으른다. 연결이 즉시 시작되지 않습니다. 대신, 연결은 첫번째 microservice 호출의 앞에 설치되고 각 후에 호출을 위해 재사용됩니다. 연결이 설치될 때까지 애플리케이션 부트 스트랩 프로세스를 지연시키고 싶다면 <code>ClientProxy</code> 객체의 <code>connect()</code> 메소드를 <code>onApplicationBootstrap()</code> Lifecycle Hook 내부에 수동으로 연결하십시오.</p>
<pre data-lang="typescript"><code>async onApplicationBootstrap() {
  await this.client.connect();
}</code></pre>
<p>연결이 생성되지 않으면 <code>connect()</code> 메소드가 해당 오류 객체로 거부합니다.</p>
<h2 id="sending-messages">메시지 보내기</h2>
<p><code>ClientProxy</code>은 <code>send()</code> 메소드를 노출하여 마이크로서비스를 호출하고 <code>Observable</code>를 응답으로 반환합니다.</p>
<pre data-lang="typescript"><code>accumulate(): Observable&lt;number&gt; {
  const pattern = { cmd: 'sum' };
  const payload = [1, 2, 3];
  return this.client.send&lt;number&gt;(pattern, payload);
}</code></pre>
<pre data-lang="javascript"><code>accumulate() {
  const pattern = { cmd: 'sum' };
  const payload = [1, 2, 3];
  return this.client.send(pattern, payload);
}</code></pre>
<p><code>send()</code> 방법은 두 개의 인수, <code>pattern</code> 및 <code>payload</code>를 포함합니다. <code>pattern</code>는 <code>@MessagePattern()</code> 데코레이터에서 정의된 것을 일치해야 합니다. <code>payload</code>는 원격 마이크로서비스로 전송하는 메시지입니다. 이 방법은 감기 <code>Observable</code>를 반환, 이는 당신이 메시지를 명시적으로 수신해야한다는 것을 의미한다.</p>
<h2 id="publishing-events">출판 이벤트</h2>
<p>이벤트를 보내려면 <code>ClientProxy</code> 객체의 <code>emit()</code> 메소드를 사용하십시오. 이 방법은 메시지 브로커에 이벤트를 게시합니다.</p>
<pre data-lang="typescript"><code>async publish() {
  this.client.emit&lt;number&gt;('user_created', new UserCreatedEvent());
}</code></pre>
<pre data-lang="javascript"><code>async publish() {
  this.client.emit('user_created', new UserCreatedEvent());
}</code></pre>
<p><code>emit()</code> 방법은 두 개의 인수, <code>pattern</code> 및 <code>payload</code>를 포함합니다. <code>pattern</code>는 <code>@EventPattern()</code> 데코레이터에서 정의된 한 가지를 일치해야 하며 <code>payload</code>는 원격 마이크로서비스로 전송하는 이벤트 데이터입니다. 이 메소드는 <code>send()</code>에 의해 반환된 차가운 <code>Observable</code>에 대비하여 뜨거운 <code>Observable</code>를 반환합니다. 즉, 프록시가 즉시 이벤트를 전달하려고 시도하거나 관찰 할 수없는 경우.</p>
<h2 id="request-scoping">견적 요청</h2>
<p>다른 프로그래밍 언어 배경에서 온 경우 Nest에서 가장 많은 것들이 들어오는 요청에 따라 공유 될 수 있습니다. 이 데이터베이스 연결 풀, 글로벌 상태와 단일 톤 서비스, 그리고 더 많은. Node.js는 요청/response 멀티 스레드 무인 모델을 따르지 않습니다. 각 요청이 분리된 스레드로 처리됩니다. 단 하나톤 인스턴스를 사용하는 결과가 귀하의 애플리케이션에 안전합니다.</p>
<p>그러나 핸들러의 요청 기반 수명이 GraphQL 애플리케이션, 요청 추적, 또는 멀티 텐시드에서 per-request 캐싱과 같은 바람직 할 수 있습니다. <a href="#/fundamentals/injection-scopes">주입 범위</a> 장에서 범위를 제어하는 방법을 알아.</p>
<p>요청-경우 핸들러 및 프로바이더는 <code>CONTEXT</code> 토큰과 함께 <code>@Inject()</code> 데코레이터를 사용하여 <code>RequestContext</code>을 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope, Inject } from '@nestjs/common';
import { CONTEXT, type RequestContext } from '@nestjs/microservices';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {
  constructor(@Inject(CONTEXT) private ctx: RequestContext) {}
}</code></pre>
<p><code>RequestContext</code> 객체에 접근할 수 있는 다음 형태를 가지고 있는 경우:</p>
<pre data-lang="typescript"><code>export interface RequestContext&lt;TData = any, TContext extends BaseRpcContext = any&gt; {
  pattern: string | Record&lt;string, any&gt;;
  data: TData;
  context?: TContext;
  getData(): TData;
  getPattern(): string | Record&lt;string, any&gt;;
  getContext(): TContext;
}</code></pre>
<p><code>data</code> 속성은 메시지 제작자가 전송 한 메시지의 페이로드입니다. <code>pattern</code> 속성은 <code>pattern</code>는 수신된 메시지에 대한 핸들러를 식별하는 데 사용됩니다. <code>context</code> 속성은 운송자 별 <code>context</code> 객체 (예 : <code>NatsContext</code>), <code>@Ctx()</code> 데코레이터 주입가 주입하는 동일한 객체를 보유하고 있습니다.</p>
<h2 id="instance-status-updates">Instance 상태 업데이트</h2>
<p>연결 및 underlying 드라이버 인스턴스의 상태에 실시간 업데이트를 얻으려면 <code>status</code> 스트림에 가입하십시오. 이 스트림은 선택된 드라이버에 <code>status</code> 업데이트를 제공합니다. 예를 들어 TCP 운송기 (기본값)과 함께 <code>status</code> 스트림은 <code>connected</code> 및 <code>disconnected</code> 이벤트를 방출합니다.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: TcpStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><code>TcpStatus</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>마찬가지로 서버 <code>status</code> 스트림에 가입하여 서버 <code>status</code>에 대한 알림을받을 수 있습니다.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: TcpStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-internal-events">내부 이벤트에 대한 듣기</h2>
<p>일부 경우에, 마이크로서비스로 방출 된 내부 이벤트를 듣는 것. 예를 들어 <code>error</code>이 발생했을 때 <code>error</code> 이벤트를 트리거할 수 있습니다. 이렇게하려면 <code>on()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>this.client.on('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<p>마찬가지로 서버 내부 이벤트를 듣게 될 수 있습니다.</p>
<pre data-lang="typescript"><code>server.on&lt;TcpEvents&gt;('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<blockquote>
<p><code>TcpEvents</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>NestJS v12.1.1부터 시작된 TCP 운송업자로, 클라이언트의 <code>on()</code> 메소드가 <code>close()</code>로 등록되어 있는 청취자는, 연결이 닫혔던 후 다음 <code>send()</code> 또는 <code>emit()</code> 통화에 새로운 소켓에 연결되어 있는 새로운 소켓에 연결됩니다. 등록은 공개되지 않습니다, 그래서 각 청취자는 콜백에서 다시 한 번 또는 각 재연결 후.</p>
<h2 id="underlying-driver-access">아래 드라이버 접근</h2>
<p>더 고급 사용 사례를 위해, 당신은 예를 들어, 연결을 수동으로 닫거나 드라이버 별 방법을 사용하려면 아래 드라이버 인스턴스에 액세스해야 합니다. 대부분의 경우, 그러나, 당신은 드라이버에 직접 액세스 할 필요가 없습니다.</p>
<p>이렇게하려면 <code>unwrap()</code> 메소드를 사용하며, 언더리 드라이버 인스턴스를 반환합니다. 일반적인 유형 매개 변수는 당신이 기대하는 드라이버 인스턴스의 유형을 지정합니다.</p>
<pre data-lang="typescript"><code>const netSocket = this.client.unwrap&lt;Socket&gt;();</code></pre>
<p><code>Socket</code>은 <code>net</code> 모듈에서 가져온 타입입니다.</p>
<p>마찬가지로, 서버의 언더리닝 드라이버 인스턴스에 액세스할 수 있습니다.</p>
<pre data-lang="typescript"><code>const netServer = server.unwrap&lt;Server&gt;();</code></pre>
<p>애플리케이션 종료 수명주기 후크를 실행하지 않고 운송 리리스터 (항선 또는 연결 해제)를 중지해야만 하면 하이브리드 애플리케이션에서 예를 들어, 마이크로서비스 인스턴스에서 <code>getTransportServer()</code> 호출:</p>
<pre data-lang="typescript"><code>await server.getTransportServer().close();</code></pre>
<p><code>getTransportServer()</code>은 <code>ITransportServer</code> (<code>@nestjs/common</code>, exposing <code>listen()</code> 및 <code>close()</code>)로 Nest의 전송 서버를 반환하지만 <code>unwrap()</code>에 의해 반환되는 언더리스 드라이버보다는.</p>
<h2 id="handling-timeouts">timeouts를 처리하는 설명입니다.</h2>
<p>분산 시스템에서 microservices는 때때로 또는 사용할 수 없습니다. 무한하게 대기를 피하려면 <a href="https://rxjs.dev">RxJS</a> <code>timeout</code> 연산자와 마이크로서비스 호출에 <code>timeout</code>을 적용합니다. microservice가 지정된 시간 내에 응답하지 않으면 오류가 발생하며 적절하게 처리 할 수 있습니다.</p>
<p>관 내의 <code>timeout</code> 연산자를 적용하십시오:</p>
<pre data-lang="typescript"><code>this.client
  .send&lt;TResult, TInput&gt;(pattern, data)
  .pipe(timeout(5000));</code></pre>
<pre data-lang="javascript"><code>this.client
  .send(pattern, data)
  .pipe(timeout(5000));</code></pre>
<blockquote>
<p><code>timeout</code> 연산자는 <code>rxjs/operators</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>마이크로서비스가 5초 이내에 반응하지 않으면 <code>Observable</code> 오류가 <code>TimeoutError</code>로 나타날 수 있습니다.</p>
<h2 id="sending-metadata-with-every-message">모든 메시지로 메타 데이터를 전송하는 설명입니다.</h2>
<p>급여의 일부가 아닌 값에 첨부하려면 (부패 id, tenant, locale)을 모든 outgoing 요청 및 이벤트에 연결하고 <code>setOnDispatchHook()</code> 클라이언트에 걸이를 등록하십시오. Hook은 전송하기 전에 각 패킷을 오른쪽으로 수신하며 <code>packet.metadata</code>를 할당할 수 있습니다. 문자열 값의 기록:</p>
<pre data-lang="typescript"><code>client.setOnDispatchHook((packet) =&gt; {
  packet.metadata = { 'x-correlation-id': getCorrelationId() };
});</code></pre>
<p>걸이에 <code>pattern</code> 또는 <code>data</code>를 대체하지 마십시오. 수신 측에서 <code>getMetadata()</code>의 전송 컨텍스트 (<code>TcpContext</code>, <code>RedisContext</code>, <code>NatsContext</code>, <code>RmqContext</code>, <code>MqttContext</code> 또는 <code>KafkaContext</code>)의 값을 읽으십시오.</p>
<pre data-lang="typescript"><code>@MessagePattern('orders.create')
create(@Payload() data: CreateOrderDto, @Ctx() context: NatsContext) {
  const correlationId = context.getMetadata()?.['x-correlation-id'];
}</code></pre>
<p>TCP와 Redis는 패킷 내부 메타데이터를 수행합니다. NATS, Kafka, RabbitMQ, MQTT 5 및 gRPC는 후크에 주어진 이름 아래 메시지 헤더 (gRPC : 호출 메타 데이터)로 수행하고, 페이로드에 절대. <code>NatsRecordBuilder</code>, <code>RmqRecordBuilder</code> 또는 <code>MqttRecordBuilder</code>와 같은 레코드 자체에 헤더 설정은 동일한 이름의 메타 데이터 입력을 통해 승리합니다. MQTT 3에는 헤더 채널이 없습니다. 메타데이터가 여행하지 않습니다.</p>
<blockquote>
<p>NATS, Kafka 및 RabbitMQ, <code>getMetadata()</code>은 단일 문자열 값으로 헤더만 반환하며 MQTT는 단일 값으로 사용자 속성만 사용합니다. <code>getHeaders()</code> (NATS), <code>getMessage()</code> (Kafka, RabbitMQ) 또는 <code>getPacket()</code> (MQTT)와 다른 사람을 읽으십시오.</p>
</blockquote>
<h2 id="tracing-a-request-across-services">서비스 전반에 걸쳐 요청을 추적하는 설명입니다.</h2>
<p>Timeouts는 전화를 한 번에 다시 와서 실패했다고 알려줍니다. 그들은 시간이 갔다 어디를 알려지지 않으며 TCP, NATS, Kafka, 그 문제에 대해 이야기하는 다섯 가지 서비스 시스템에서. 3 초가 걸리는 게이트웨이 요청은 의심하지 않는 다운스트림 서비스에서 2.9을 소비 할 수 있지만 각 서비스 자체 로그는 모든 것이 잘 보이는 표시를 보여줍니다.</p>
<p>보통 수정은 모든 수송을 통해 손으로 상관 ID를 전파하는 것입니다, 그 후에 사실 후에 적시를 다시 바쳐. <a href="https://www.observe.nestjs.com/">NestJS Observe</a>는 당신을 위해 바느질하는 것을 말합니다. <code>@nestjs/observe</code> SDK를 가진 각 서비스는 이미 전송을 갖는 어떤 수로에 추적 ID를 전달합니다 (NATS 헤더, 또는 TCP 탑재량에 필드), 그리고 대쉬보드는 참여한 모든 서비스를 중단합니다:</p>
<figure><img alt="Trace correlation across services" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/service-flow.webp"/></figure>
<p>거기에서, the timeout stops being mystery. 게이트웨이의 <code>send()</code> 대기를 볼 수 있습니다. 소비자는 메시지를 픽업 (그리고 그 전에 기다리는 메시지), 긴 랭크 핸들 내부 쿼리, 그리고 그 소스 라인과 오류, 모든 한 시계. 메시지 및 이벤트 핸들러는 자동 기기이므로 <code>@MessagePattern()</code> 및 <code>@EventPattern()</code> 핸들러는 수동 스팬 배선없이 작동 할 수 있습니다.</p>
<p>추적 ID를 전달하는 것은 응용 코드가 필요한 한 조각입니다., 당신은 단지 당신이 당신의 수송을 자유롭게 수 있도록 알고 있기 때문에. 수송당 패턴을 뽑아서, 관찰 가능한 장들을 묶어 놓아 놓습니다. <a href="#/observability/distributed-tracing">↗ 분산 추적</a> <a href="#/observability/overview">↗ 관측 가능성 개요</a></p>
<h2 id="tls-support">TLS 지원 설명.</h2>
<p>개인 네트워크 밖에서 통신할 때 트래픽을 암호화합니다. TCP 운송업자는 <a href="https://nodejs.org/api/tls.html">TLS</a>를 위한 내장 지원이 있으며, Node의 TLS 모듈을 기반으로 하며, microservices와 클라이언트 간의 통신을 암호화할 수 있습니다.</p>
<p>TCP 서버를 위한 TLS를 활성화하려면, PEM 형식의 개인 키와 인증서를 모두 필요로 합니다. <code>tlsOptions</code> 속성을 가진 서버의 옵션에 추가하십시오:</p>
<pre data-lang="typescript"><code>import * as fs from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const key = fs.readFileSync('&lt;pathToKeyFile&gt;', 'utf8').toString();
  const cert = fs.readFileSync('&lt;pathToCertFile&gt;', 'utf8').toString();

  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        tlsOptions: {
          key,
          cert,
        },
      },
    },
  );

  await app.listen();
}
await bootstrap();</code></pre>
<p>클라이언트는 TLS를 통해 안전하게 통신 할 수 있으며 <code>tlsOptions</code> 객체를 정의하고 CA 인증서를 가진이 시간, 즉, 서버의 인증서를 서명 한 권한의 인증서. 클라이언트가 서버의 인증서를 신뢰하고 안전한 연결을 설정할 수 있다는 것을 보장합니다.</p>
<pre data-lang="typescript"><code>import * as fs from 'node:fs';
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.TCP,
        options: {
          tlsOptions: {
            ca: [fs.readFileSync('&lt;pathToCaFile&gt;', 'utf-8').toString()],
          },
        },
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<p><code>ca</code> 속성은 배열을 허용하므로 설정이 여러 신뢰할 수 있는 당국을 포함하면 여러 CA를 나열 할 수 있습니다.</p>
<p>모든 것이 설정되면 <code>ClientProxy</code>을 <code>@Inject()</code> 데코레이터로 주입합니다. microservices 간의 통신은 암호화된 디폴트의 TLS 모듈과 함께 암호화된 세부 정보를 처리합니다.</p>
<p>자세한 내용은 Node의 TLS 문서를 참조하세요. <a href="https://nodejs.org/api/tls.html">↗ TLS documentation</a></p>
<h2 id="dynamic-configuration">동적 구성</h2>
<p>마이크로서비스의 수송 옵션은 <code>createMicroservice()</code>로 전달되며, 모든 프로바이더의 앞에 (<code>ConfigService</code> 패키지에서 <code>@nestjs/config</code>와 같은)는 주입될 수 있습니다. 주입된 프로바이더를 가진 microservice를 구성하려면, <code>AsyncMicroserviceOptions</code>를 대신 통과하십시오: Nest는 <code>inject</code>에 목록으로 만들어진 프로바이더를 해결하고 수송 선택권을 돌려주는 <code>useFactory</code> 기능에 그(것)들을 전달합니다.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AsyncMicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;AsyncMicroserviceOptions&gt;(
    AppModule,
    {
      useFactory: (configService: ConfigService) =&gt; ({
        transport: Transport.TCP,
        options: {
          host: configService.get&lt;string&gt;('HOST'),
          port: configService.get&lt;number&gt;('PORT'),
        },
      }),
      inject: [ConfigService],
    },
  );

  await app.listen();
}
await bootstrap();</code></pre>
<h2 id="talking-to-a-server-that-is-not-nest">Nest가 아닌 서버로 Talking</h2>
<p>대부분의 마이크로서비스 설정은 Nest에 대해 아무것도 모르는 최소한 하나의 시스템에 대해 이야기합니다. 이미 프로덕션에서 게이트웨이, 다른 언어로 작성된 노동자, 다른 서비스도 소비하는 큐. TCP 및 Redis 운송을 통해 여행하는 패킷은 고정형이므로 시스템은 핸들러를 호출하고 <code>@nestjs/microservices</code> 패키지없이 클라이언트에 응답 할 수 있습니다.</p>
<p>요청은 세 개의 필드가 있습니다. <code>pattern</code>은 핸들러 (Redis 이상, 채널은 아래에 설명 된대로)를 선택, <code>data</code>는 핸들러가 수신하는 것을, <code>id</code>는 요청에 대한 답변을 보장합니다. <code>id</code>는 대부분의 256 문자의 숫자 또는 문자열입니다. 다른 <code>id</code>의 요청은 응답이 없으며 서버는 오류를 로그합니다.</p>
<pre data-lang="json"><code>{ "pattern": "sum", "data": [1, 2], "id": "b7e1c0" }</code></pre>
<p>대답은 <code>id</code>을 반복하고 <code>response</code> 또는 <code>err</code>를 운반합니다. 성공적인 대답은 또한 <code>isDisposed</code>를 설정하고, 이는 요청이 넘은 Nest 클라이언트를 알려줍니다.</p>
<pre data-lang="json"><code>{ "id": "b7e1c0", "response": 3, "isDisposed": true }</code></pre>
<p><code>isDisposed</code>이 아닌 값은 여전히 콜러에 도달하지만 <code>send()</code>는 완료하지 않습니다 : <code>lastValueFrom()</code> 및 기타 모든 관찰 가능한 장애물을 닫습니다. 핸들러가 스트림을 반환 할 때, Nest 서버는 각 값에 대한 하나의 응답을 보내 방출하고 <code>isDisposed</code>을 마지막에 설정하거나, 스트림이 전송 된 후 완료되면 <code>response</code>없이 자체의 대답.</p>
<p>실패한 요청은 <code>err</code> 대신 <code>isDisposed</code>가 설정되거나 하지 않는 경우 요청을 종료합니다.</p>
<pre data-lang="json"><code>{ "id": "b7e1c0", "err": { "message": "Division by zero", "status": "error" } }</code></pre>
<p>다른 어떤 필드를 답장에서 남겨두십시오. Nest 클라이언트는 필드와 패킷을 가지고 Nest 대답이 아니라, 전체 패킷은 응답이됩니다.</p>
<p><code>id</code>없이 패킷은 이벤트로 파견됩니다 : 핸들러가 실행되지 않고 다시 여행 할 수 없습니다. <code>emit()</code> 모양은 다음과 같습니다.</p>
<pre data-lang="json"><code>{ "pattern": "user_created", "data": { "id": 42 } }</code></pre>
<p>다른 ID로 도착한 응답, 또는 아무도, 일치하지 않고, 콜러는 대기를 유지. 전송 ()는 기본 시간 제한이 없습니다: 콜러가 타이머를 통해 그것을 할 경우 (처리 시간), 연결이 닫을 때까지 기다리는, 연결 폐쇄 오류가 실패. 패턴은 문자열 대신 객체가 될 수 있으며, 키와 값에 별 일치하며, 메시지와 이벤트 패턴 목록의 한계가 있습니다. TCP를 통해 Nest 클라이언트는 요청의 객체로 패턴을 보냅니다. 그러나 문자열로, 그 경로, 이벤트에서, 여기서 <code>{ cmd: 'sum' }</code>은 {{ '{'}"cmd":"sum"{{ '}' }' }}으로 도착합니다. Nest가 아닌 서버는 두 가지 형태를 수용해야 합니다. <a href="#/microservices/basics#handling-timeouts">↗ Handling timeouts</a> <a href="#/microservices/basics#message-and-event-patterns">↗ message and event patterns</a></p>
<p>TCP 수송은 베어 JSON으로 패킷을 쓸 수 없습니다. <code>JsonSocket</code>, 소켓 서버 및 클라이언트 공유, JSON 텍스트의 길이를 먼저 넣는다, 그런 다음 <code>#</code>, 다음 텍스트 자체 :</p>
<pre data-lang="typescript"><code>import { connect } from 'node:net';

const packet = JSON.stringify({ pattern: 'sum', data: [1, 2], id: 'b7e1c0' });
const socket = connect({ host: 'localhost', port: 3000 }, () =&gt; {
  socket.write(\`\${packet.length}#\${packet}\`);
});</code></pre>
<p>그 길이는 UTF-16 코드 단위의 JSON 텍스트, 이는 <code>String#length</code>가 JavaScript에 반환하는 것을, 바이트가 아닌. byte 카운트를 작성하는 동료는 비 ASCII 문자와 함께 모든 페이로드에 동기화, 악센트 편지와 같은, 그리고 <code>len()</code> 파이썬에서 Unicode 코드 포인트를 계산하는 하나, 기본 비행기 밖에 문자에 desynchronizes, emoji.</p>
<p>Redis 수송은 일반 JSON 텍스트로 패킷을 게시하고, 패킷이 핸들러를 선택하여 <code>pattern</code> 필드가 아닌 채널을 게시합니다. <code>sum</code> <code>pattern</code>의 요청 또는 이벤트는 <code>sum</code> 채널에 게시되며 <code>sum.reply</code> 채널에 요청할 수 있습니다. object <code>pattern</code>는 <code>{"cmd":"sum"}</code>와 같은 채널 이름으로 경로를 사용합니다.</p>
<p>TCP 및 Redis 이상, <code>metadata</code> 클라이언트는 패킷 <code>metadata</code> 필드에서 <code>setOnDispatchHook()</code> 여행, 문자열 값의 기록. 다른 운송은 헤더로 수행되며, <code>metadata</code>를 모든 메시지가 설명합니다. <a href="#/microservices/basics#sending-metadata-with-every-message">↗ sending metadata with every message</a></p>
`,
  en: `<p>In addition to traditional (sometimes called monolithic) application architectures, Nest natively supports the microservice architectural style of development. Most of the concepts discussed elsewhere in this documentation, such as dependency injection, decorators, exception filters, pipes, guards, and interceptors, apply equally to microservices. Wherever possible, Nest abstracts implementation details so that the same components can run across HTTP-based platforms, WebSockets, and microservices. This section covers the aspects of Nest that are specific to microservices.</p>
<p>In Nest, a microservice is fundamentally an application that uses a different <strong>transport</strong> layer than HTTP.</p>
<blockquote>
<p><strong>Hint</strong> For two complete services that talk over RabbitMQ, with events, request-response, retries, a dead-letter queue and messages that survive a crash, follow <a href="#/tutorials/microservices-rabbitmq">Build microservices in Node.js with RabbitMQ</a>.</p>
</blockquote>
<figure><img alt="Overview" class="illustrative-image" loading="lazy" src="assets/Microservices_1.png"/></figure>
<p>Nest supports several built-in transport layer implementations, called <strong>transporters</strong>, which are responsible for transmitting messages between different microservice instances. Most transporters natively support both <strong>request-response</strong> and <strong>event-based</strong> message styles. Nest abstracts the implementation details of each transporter behind a canonical interface for both styles. This lets you switch from one transport layer to another (e.g., to take advantage of the reliability or performance features of a particular transport layer) without changing your application code.</p>
<h2 id="installation">Installation</h2>
<p>To start building microservices, first install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/microservices</code></pre>
<h2 id="getting-started">Getting started</h2>
<p>To instantiate a microservice, use the <code>createMicroservice()</code> method of the <code>NestFactory</code> class:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    {
      transport: Transport.TCP,
    },
  );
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
  await app.listen();
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong> Microservices use the <strong>TCP</strong> transport layer by default.</p>
</blockquote>
<p>The second argument of the <code>createMicroservice()</code> method is an <code>options</code> object with two members:</p>
<table>
<tr>
<td><code>transport</code></td>
<td>Specifies the transporter (e.g., <code>Transport.NATS</code>)</td>
</tr>
<tr>
<td><code>options</code></td>
<td>A transporter-specific options object that determines transporter behavior</td>
</tr>
</table>
<p>
  The <code>options</code> object is specific to the chosen transporter. The <strong>TCP</strong> transporter exposes
  the properties described below. For other transporters (e.g., Redis or MQTT), see the relevant chapter for a description of the available options.
</p>
<table>
<tr>
<td><code>host</code></td>
<td>Connection hostname (default: <code>'localhost'</code>). Starting with NestJS v12.5, an empty value (<code>undefined</code>, <code>null</code> or <code>''</code>) means <code>'localhost'</code> as well, so a server that other hosts connect to, e.g. one running in a container, has to set <code>'0.0.0.0'</code> or <code>'::'</code></td>
</tr>
<tr>
<td><code>port</code></td>
<td>Connection port (default: <code>3000</code>)</td>
</tr>
<tr>
<td><code>retryAttempts</code></td>
<td>Number of times the server tries to listen again after it closes unexpectedly (default: <code>0</code>)</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>Delay between those attempts (ms) (default: <code>0</code>)</td>
</tr>
<tr>
<td><code>serializer</code></td>
<td>Custom <a href="https://github.com/nestjs/nest/blob/master/packages/microservices/interfaces/serializer.interface.ts" target="_blank">serializer</a> for outgoing messages</td>
</tr>
<tr>
<td><code>deserializer</code></td>
<td>Custom <a href="https://github.com/nestjs/nest/blob/master/packages/microservices/interfaces/deserializer.interface.ts" target="_blank">deserializer</a> for incoming messages</td>
</tr>
<tr>
<td><code>socketClass</code></td>
<td>A custom Socket that extends <code>TcpSocket</code> (default: <code>JsonSocket</code>)</td>
</tr>
<tr>
<td><code>tlsOptions</code></td>
<td>Options to configure the TLS protocol (see <a href="#/microservices/basics#tls-support">TLS support</a>)</td>
</tr>
<tr>
<td><code>maxBufferSize</code></td>
<td>Maximum length of a single packet, in characters (default: <code>16 * 1024 * 1024</code>). A packet declaring a greater length is rejected before any of it is buffered, and the connection is dropped. Starting with NestJS v12.5, it applies to each packet, and its default was lowered from <code>128 * 1024 * 1024</code>. A client applies its own <code>maxBufferSize</code> to the replies it receives. Starting with NestJS v12.7, it also applies to the packets sent: a longer one fails its own request, reply, or event, so raise the limit on both ends</td>
</tr>
<tr>
<td><code>incompleteMessageTimeout</code></td>
<td>How long (ms) a peer may stay silent in the middle of a packet before the connection is dropped. Set to <code>0</code> to disable (default: <code>30000</code>)</td>
</tr>
<tr>
<td><code>messageReceiveTimeout</code></td>
<td>How long (ms) a peer may take to send a single packet, from its first character to its last, before the connection is dropped. Unlike <code>incompleteMessageTimeout</code>, further reads don't extend it. Set to <code>0</code> to disable (default: <code>300000</code>)</td>
</tr>
<tr>
<td><code>maxSendBufferSize</code></td>
<td>Maximum number of response bytes that may be queued for a peer that isn't reading them before the connection is dropped. Set to <code>0</code> to disable (default: 128MB)</td>
</tr>
<tr>
<td><code>drainTimeout</code></td>
<td>How long (ms) the responses queued for a peer may go without any of them being written out before the connection is dropped. Set to <code>0</code> to disable (default: <code>30000</code>)</td>
</tr>
<tr>
<td><code>maxConcurrentMessages</code></td>
<td>How many messages of a single peer may be handled at the same time. A message counts until its handler, and the stream it returned, have settled. Later messages wait, and once more than <code>maxBufferSize</code> characters are waiting, reading from the peer is suspended. If messages are waiting and none of the pending ones settles for <code>drainTimeout</code>, the connection is dropped. Set to <code>0</code> to disable (default: <code>1000</code>)</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>Enables graceful shutdown. When enabled, closing the server keeps the connections that have requests or events being handled open until those are done, and takes no further message from them. The other connections are closed right away (default: <code>false</code>)</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>Longest time before every connection is closed when <code>gracefulShutdown</code> is enabled (ms) (default: <code>10000</code>)</td>
</tr>
</table>
<p>A <code>maxBufferSize</code>, <code>incompleteMessageTimeout</code>, <code>messageReceiveTimeout</code>, <code>maxSendBufferSize</code>, <code>drainTimeout</code> or <code>maxConcurrentMessages</code> that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets its default.</p>
<blockquote>
<p><strong>Hint</strong> Unsubscribing from a response doesn't end its stream on the server, where it keeps counting toward <code>maxConcurrentMessages</code>. If many callers share a client for a pattern whose stream never ends, raise the limit or give that pattern a client of its own.</p>
</blockquote>
<h2 id="message-and-event-patterns">Message and Event Patterns</h2>
<p>Microservices recognize both messages and events by <strong>patterns</strong>. A pattern is a plain value, e.g., a literal object or a string. Patterns are automatically serialized and sent over the network along with the data portion of a message. This way, message senders and consumers can coordinate which requests are consumed by which handlers.</p>
<p>Nest matches an object pattern to its handler by its keys and values, within fixed limits: at most 5 levels of nesting, 20 keys per object (or items per array), keys of up to 256 characters, string values of up to 4096 characters, and 100 keys in the whole pattern. A part of a pattern beyond these limits, or the whole pattern past 100 keys, is replaced with a marker such as <code>[TOO_MANY_KEYS]</code> before it's matched, so keep the patterns of your handlers within them. A pattern that arrives as JSON text longer than 1 MiB is matched as a plain string, without being parsed.</p>
<h2 id="request-response">Request-response</h2>
<p>The request-response message style is useful when you need to <strong>exchange</strong> messages between services. It ensures that the service has actually received the message, without requiring you to implement an acknowledgment protocol manually. However, request-response isn't always the best fit. For example, streaming platforms that use log-based persistence, such as <a href="https://docs.confluent.io/3.0.0/streams/">Kafka</a> or <a href="https://docs.nats.io/nats-concepts/jetstream">NATS JetStream</a>, are optimized for a different set of challenges, more aligned with the event messaging paradigm (see <a href="#/microservices/basics#event-based">event-based messaging</a> for more details).</p>
<p>To enable the request-response message type, Nest creates two logical channels: one for transferring data and another for waiting for incoming responses. For some underlying transports, like <a href="https://nats.io/">NATS</a>, this dual-channel support is provided out of the box. For others, Nest compensates by creating separate channels manually, which can introduce some overhead. If you don't need the request-response message style, consider using the event-based method instead.</p>
<p>To create a message handler based on the request-response paradigm, use the <code>@MessagePattern()</code> decorator, which is imported from the <code>@nestjs/microservices</code> package. Use this decorator only within <a href="#/controllers">controller</a> classes, as they serve as the entry points for your application. The Nest runtime ignores it in providers.</p>
<pre data-lang='typescript title="math.controller.ts"'><code>import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class MathController {
  @MessagePattern({ cmd: 'sum' })
  accumulate(data: number[]): number {
    return (data || []).reduce((a, b) =&gt; a + b);
  }
}</code></pre>
<pre data-lang='javascript title="math.controller.js"'><code>import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class MathController {
  @MessagePattern({ cmd: 'sum' })
  accumulate(data) {
    return (data || []).reduce((a, b) =&gt; a + b);
  }
}</code></pre>
<p>In the above code, the <code>accumulate()</code> <strong>message handler</strong> listens for messages that match the <code>{ cmd: 'sum' }</code> message pattern. The message handler takes a single argument, the <code>data</code> passed from the client. In this case, the data is an array of numbers to be accumulated.</p>
<h2 id="asynchronous-responses">Asynchronous responses</h2>
<p>Message handlers can respond either synchronously or <strong>asynchronously</strong>, so <code>async</code> methods are supported.</p>
<pre data-lang="typescript"><code>@MessagePattern({ cmd: 'sum' })
async accumulate(data: number[]): Promise&lt;number&gt; {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@MessagePattern({ cmd: 'sum' })
async accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<p>A message handler can also return an <code>Observable</code>, in which case the result values are emitted until the stream completes.</p>
<pre data-lang="typescript"><code>@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): Observable&lt;number&gt; {
  return from([1, 2, 3]);
}</code></pre>
<pre data-lang="javascript"><code>@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return from([1, 2, 3]);
}</code></pre>
<p>In the example above, the message handler responds <strong>three times</strong>, once for each item in the array.</p>
<h2 id="event-based">Event-based</h2>
<p>While the request-response method works well for exchanging messages between services, it is less suited to event-based messaging, where you want to publish <strong>events</strong> without waiting for a response. In such cases, the overhead of maintaining two channels for request-response is unnecessary.</p>
<p>For example, if you want to notify another service that a specific condition has occurred in this part of the system, use the event-based message style.</p>
<p>To create an event handler, use the <code>@EventPattern()</code> decorator, which is imported from the <code>@nestjs/microservices</code> package.</p>
<pre data-lang="typescript"><code>@EventPattern('user_created')
async handleUserCreated(data: Record&lt;string, unknown&gt;) {
  // business logic
}</code></pre>
<pre data-lang="javascript"><code>@EventPattern('user_created')
async handleUserCreated(data) {
  // business logic
}</code></pre>
<blockquote>
<p><strong>Hint</strong> You can register multiple event handlers for a <strong>single</strong> event pattern, and Nest triggers all of them in parallel.</p>
</blockquote>
<p>The <code>handleUserCreated()</code> <strong>event handler</strong> listens for the <code>'user_created'</code> event. The event handler takes a single argument, the <code>data</code> passed from the client (in this case, an event payload sent over the network).</p>
<h2 id="additional-request-details">Additional request details</h2>
<p>In more advanced scenarios, you might need additional details about the incoming request. For instance, when using NATS with wildcard subscriptions, you may want to retrieve the original subject that the producer sent the message to. Similarly, with Kafka, you may need to access the message headers. To do so, use the built-in decorators shown below:</p>
<pre data-lang="typescript"><code>@MessagePattern('time.us.*')
getDate(@Payload() data: number[], @Ctx() context: NatsContext) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('time.us.*')
getDate(data, context) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code>, and <code>NatsContext</code> are imported from <code>@nestjs/microservices</code>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> You can also pass a property key to the <code>@Payload()</code> decorator to extract a specific property from the incoming payload object, e.g., <code>@Payload('id')</code>. To validate the payload against a schema, see <a href="#/microservices/pipes">microservice pipes</a>.</p>
</blockquote>
<h2 id="client-producer-class">Client (producer class)</h2>
<p>A client Nest application can exchange messages with, or publish events to, a Nest microservice using the <code>ClientProxy</code> class. This class provides several methods for communicating with a remote microservice, such as <code>send()</code> (for request-response messaging) and <code>emit()</code> (for event-driven messaging). You can obtain an instance of this class in the following ways.</p>
<p>One approach is to import the <code>ClientsModule</code>, which exposes the static <code>register()</code> method. This method takes an array of objects representing microservice transporters. Each object must include a <code>name</code> property, and can include a <code>transport</code> property (if omitted, Nest uses <code>Transport.TCP</code>) and an <code>options</code> property.</p>
<p>The <code>name</code> property acts as an <strong>injection token</strong>, which you can use to inject an instance of <code>ClientProxy</code> wherever needed. Its value can be any string or JavaScript symbol, as described in <a href="#/fundamentals/custom-providers#non-class-based-provider-tokens">non-class-based provider tokens</a>.</p>
<p>The <code>options</code> property is an object with the same properties we saw in the <code>createMicroservice()</code> method earlier.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      { name: 'MATH_SERVICE', transport: Transport.TCP },
    ]),
  ],
})</code></pre>
<p>Alternatively, use the <code>registerAsync()</code> method if you need to provide configuration or perform other asynchronous processes during setup.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        imports: [ConfigModule],
        name: 'MATH_SERVICE',
        useFactory: async (configService: ConfigService) =&gt; ({
          transport: Transport.TCP,
          options: {
            host: configService.get('HOST'),
            port: configService.get('PORT'),
          },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
})</code></pre>
<p>Once the module has been imported, use the <code>@Inject()</code> decorator to inject the <code>ClientProxy</code> instance configured for the <code>'MATH_SERVICE'</code> transporter.</p>
<pre data-lang="typescript"><code>constructor(
  @Inject('MATH_SERVICE') private client: ClientProxy,
) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ClientsModule</code> and <code>ClientProxy</code> classes are imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>At times, you may need to fetch the transporter configuration from another service (such as a <code>ConfigService</code>) rather than hard-coding it in your client application. To do so, register a <a href="#/fundamentals/custom-providers">custom provider</a> using the <code>ClientProxyFactory</code> class. This class provides a static <code>create()</code> method that accepts a transporter options object and returns a customized <code>ClientProxy</code> instance.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: 'MATH_SERVICE',
      useFactory: (configService: ConfigService) =&gt; {
        const mathSvcOptions = configService.getMathSvcOptions();
        return ClientProxyFactory.create(mathSvcOptions);
      },
      inject: [ConfigService],
    }
  ]
  ...
})</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ClientProxyFactory</code> class is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Another option is to use the <code>@Client()</code> property decorator.</p>
<pre data-lang="typescript"><code>@Client({ transport: Transport.TCP })
client: ClientProxy;</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Client()</code> decorator is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>The <code>@Client()</code> decorator isn't the preferred technique, because a client created this way is harder to test and harder to share.</p>
<p>The <code>ClientProxy</code> is <strong>lazy</strong>. It doesn't initiate a connection immediately. Instead, the connection is established before the first microservice call and reused for each subsequent call. If you want to delay the application bootstrapping process until a connection is established, initiate the connection manually with the <code>ClientProxy</code> object's <code>connect()</code> method inside the <code>onApplicationBootstrap()</code> lifecycle hook.</p>
<pre data-lang="typescript"><code>async onApplicationBootstrap() {
  await this.client.connect();
}</code></pre>
<p>If the connection can't be created, the <code>connect()</code> method rejects with the corresponding error object.</p>
<h2 id="sending-messages">Sending messages</h2>
<p>The <code>ClientProxy</code> exposes a <code>send()</code> method, which calls the microservice and returns an <code>Observable</code> with its response.</p>
<pre data-lang="typescript"><code>accumulate(): Observable&lt;number&gt; {
  const pattern = { cmd: 'sum' };
  const payload = [1, 2, 3];
  return this.client.send&lt;number&gt;(pattern, payload);
}</code></pre>
<pre data-lang="javascript"><code>accumulate() {
  const pattern = { cmd: 'sum' };
  const payload = [1, 2, 3];
  return this.client.send(pattern, payload);
}</code></pre>
<p>The <code>send()</code> method takes two arguments, <code>pattern</code> and <code>payload</code>. The <code>pattern</code> should match one defined in a <code>@MessagePattern()</code> decorator. The <code>payload</code> is the message to transmit to the remote microservice. This method returns a <strong>cold <code>Observable</code></strong>, which means that you have to subscribe to it explicitly before the message is sent.</p>
<h2 id="publishing-events">Publishing events</h2>
<p>To send an event, use the <code>ClientProxy</code> object's <code>emit()</code> method. This method publishes an event to the message broker.</p>
<pre data-lang="typescript"><code>async publish() {
  this.client.emit&lt;number&gt;('user_created', new UserCreatedEvent());
}</code></pre>
<pre data-lang="javascript"><code>async publish() {
  this.client.emit('user_created', new UserCreatedEvent());
}</code></pre>
<p>The <code>emit()</code> method takes two arguments, <code>pattern</code> and <code>payload</code>. The <code>pattern</code> should match one defined in an <code>@EventPattern()</code> decorator, while the <code>payload</code> is the event data to transmit to the remote microservice. This method returns a <strong>hot <code>Observable</code></strong> (in contrast to the cold <code>Observable</code> returned by <code>send()</code>), which means that the proxy immediately attempts to deliver the event, whether or not you subscribe to the observable.</p>
<h2 id="request-scoping">Request-scoping</h2>
<p>If you come from a different programming language background, it may be surprising that in Nest, most things are shared across incoming requests. This includes the database connection pool, singleton services with global state, and more. Node.js doesn't follow the request/response multi-threaded stateless model, in which each request is processed by a separate thread. As a result, using singleton instances is <strong>safe</strong> for your applications.</p>
<p>However, there are edge cases where a request-based lifetime for the handler might be desirable, such as per-request caching in GraphQL applications, request tracking, or multi-tenancy. Learn how to control scopes in the <a href="#/fundamentals/injection-scopes">injection scopes</a> chapter.</p>
<p>Request-scoped handlers and providers can inject <code>RequestContext</code> using the <code>@Inject()</code> decorator in combination with the <code>CONTEXT</code> token:</p>
<pre data-lang="typescript"><code>import { Injectable, Scope, Inject } from '@nestjs/common';
import { CONTEXT, type RequestContext } from '@nestjs/microservices';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {
  constructor(@Inject(CONTEXT) private ctx: RequestContext) {}
}</code></pre>
<p>This provides access to the <code>RequestContext</code> object, which has the following shape:</p>
<pre data-lang="typescript"><code>export interface RequestContext&lt;TData = any, TContext extends BaseRpcContext = any&gt; {
  pattern: string | Record&lt;string, any&gt;;
  data: TData;
  context?: TContext;
  getData(): TData;
  getPattern(): string | Record&lt;string, any&gt;;
  getContext(): TContext;
}</code></pre>
<p>The <code>data</code> property is the message payload sent by the message producer. The <code>pattern</code> property is the pattern used to identify the handler for the incoming message. The <code>context</code> property holds the transporter-specific context object (e.g., <code>NatsContext</code>), the same object that the <code>@Ctx()</code> decorator injects.</p>
<h2 id="instance-status-updates">Instance status updates</h2>
<p>To get real-time updates on the connection and the state of the underlying driver instance, subscribe to the <code>status</code> stream. This stream provides status updates specific to the chosen driver. For instance, with the TCP transporter (the default), the <code>status</code> stream emits <code>connected</code> and <code>disconnected</code> events.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: TcpStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>TcpStatus</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Similarly, you can subscribe to the server's <code>status</code> stream to receive notifications about the server's status.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: TcpStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-internal-events">Listening to internal events</h2>
<p>In some cases, you might want to listen to internal events emitted by the microservice. For example, you could listen for the <code>error</code> event to trigger additional operations when an error occurs. To do this, use the <code>on()</code> method:</p>
<pre data-lang="typescript"><code>this.client.on('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<p>Similarly, you can listen to the server's internal events:</p>
<pre data-lang="typescript"><code>server.on&lt;TcpEvents&gt;('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>TcpEvents</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>With the TCP transporter, starting with NestJS v12.1.1, listeners registered with the client's <code>on()</code> method stay registered until you call <code>close()</code>, so they are also attached to the new socket the client opens on the next <code>send()</code> or <code>emit()</code> call after the connection was closed. Registrations are not deduplicated, so register each listener once rather than again from its callback or after each reconnect.</p>
<h2 id="underlying-driver-access">Underlying driver access</h2>
<p>For more advanced use cases, you may need to access the underlying driver instance, for example, to close the connection manually or to use driver-specific methods. In most cases, however, you <strong>shouldn't need</strong> to access the driver directly.</p>
<p>To do so, use the <code>unwrap()</code> method, which returns the underlying driver instance. The generic type parameter specifies the type of driver instance you expect.</p>
<pre data-lang="typescript"><code>const netSocket = this.client.unwrap&lt;Socket&gt;();</code></pre>
<p>Here, <code>Socket</code> is a type imported from the <code>net</code> module.</p>
<p>Similarly, you can access the server's underlying driver instance:</p>
<pre data-lang="typescript"><code>const netServer = server.unwrap&lt;Server&gt;();</code></pre>
<p>If you only need to stop the transport listener (closing its port or connection) without running the application shutdown lifecycle hooks, for example in a hybrid application, call <code>getTransportServer()</code> on the microservice instance:</p>
<pre data-lang="typescript"><code>await server.getTransportServer().close();</code></pre>
<p><code>getTransportServer()</code> returns Nest's transport server as an <code>ITransportServer</code> (from <code>@nestjs/common</code>, exposing <code>listen()</code> and <code>close()</code>), rather than the underlying driver returned by <code>unwrap()</code>.</p>
<h2 id="handling-timeouts">Handling timeouts</h2>
<p>In distributed systems, microservices are sometimes down or unavailable. To avoid waiting indefinitely, apply a timeout to your microservice calls with the <a href="https://rxjs.dev">RxJS</a> <code>timeout</code> operator. If the microservice doesn't respond within the specified time, an error is thrown, which you can catch and handle appropriately.</p>
<p>Apply the <code>timeout</code> operator within the pipe:</p>
<pre data-lang="typescript"><code>this.client
  .send&lt;TResult, TInput&gt;(pattern, data)
  .pipe(timeout(5000));</code></pre>
<pre data-lang="javascript"><code>this.client
  .send(pattern, data)
  .pipe(timeout(5000));</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>timeout</code> operator is imported from the <code>rxjs/operators</code> package.</p>
</blockquote>
<p>If the microservice doesn't respond within 5 seconds, the <code>Observable</code> errors with a <code>TimeoutError</code>.</p>
<h2 id="sending-metadata-with-every-message">Sending metadata with every message</h2>
<p>To attach a value that is not part of the payload (a correlation id, a tenant, a locale) to every outgoing request and event, register a hook on the client with <code>setOnDispatchHook()</code>. The hook receives each packet right before it goes to the transport and may assign <code>packet.metadata</code>, a record of string values:</p>
<pre data-lang="typescript"><code>client.setOnDispatchHook((packet) =&gt; {
  packet.metadata = { 'x-correlation-id': getCorrelationId() };
});</code></pre>
<p>Do not replace <code>pattern</code> or <code>data</code> in the hook. On the receiving side, read the values with <code>getMetadata()</code> of the transport context (<code>TcpContext</code>, <code>RedisContext</code>, <code>NatsContext</code>, <code>RmqContext</code>, <code>MqttContext</code> or <code>KafkaContext</code>):</p>
<pre data-lang="typescript"><code>@MessagePattern('orders.create')
create(@Payload() data: CreateOrderDto, @Ctx() context: NatsContext) {
  const correlationId = context.getMetadata()?.['x-correlation-id'];
}</code></pre>
<p>TCP and Redis carry the metadata inside the packet. NATS, Kafka, RabbitMQ, MQTT 5 and gRPC carry it as message headers (gRPC: call metadata) under the names given in the hook, and never in the payload. A header set on the record itself, such as with <code>NatsRecordBuilder</code>, <code>RmqRecordBuilder</code> or <code>MqttRecordBuilder</code>, wins over a metadata entry of the same name. MQTT 3 has no header channel, so the metadata does not travel over it.</p>
<blockquote>
<p><strong>Hint</strong> On NATS, Kafka and RabbitMQ, <code>getMetadata()</code> returns only the headers with a single string value, and on MQTT only the user properties with a single value. Read the others with <code>getHeaders()</code> (NATS), <code>getMessage()</code> (Kafka, RabbitMQ) or <code>getPacket()</code> (MQTT).</p>
</blockquote>
<h2 id="tracing-a-request-across-services">Tracing a request across services</h2>
<p>Timeouts tell you that a call failed to come back in time. They don't tell you <em>where</em> the time went, and in a system of five services talking over TCP, NATS, and Kafka, that is the question that matters. A gateway request that takes 3 seconds might spend 2.9 of them in a downstream service that nobody suspected, while each service's own logs show that everything looked fine.</p>
<p>The usual fix is to propagate a correlation ID by hand through every transport, then stitch the timelines back together after the fact. <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> does that stitching for you. Instrument each service with the <code>@nestjs/observe</code> SDK and forward the trace ID on whatever channel the transport already has (a Kafka header, a NATS header, or a field on the TCP payload), and the dashboard reassembles one waterfall spanning every service that participated:</p>
<figure><img alt="Trace correlation across services" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/service-flow.webp"/></figure>
<p>From there, the timeout stops being a mystery. You can see the gateway's <code>send()</code> waiting, the consumer picking up the message (and how long the message waited before that), the query inside the handler that ran long, and the error it eventually threw, with its source lines, all on one clock. Message and event handlers are instrumented automatically, so <code>@MessagePattern()</code> and <code>@EventPattern()</code> handlers show up as operations without any manual span wiring.</p>
<p>Forwarding the trace ID is the one piece that requires application code, because only you know which channel your transport leaves free. See <a href="#/observability/distributed-tracing">Distributed tracing</a> for the pattern per transport, and the <a href="#/observability/overview">Observability</a> chapter to get set up.</p>
<h2 id="tls-support">TLS support</h2>
<p>When communicating outside of a private network, encrypt the traffic. The TCP transporter has built-in support for TLS, based on Node's <a href="https://nodejs.org/api/tls.html">TLS</a> module, which lets you encrypt communication between microservices and their clients.</p>
<p>To enable TLS for a TCP server, you need both a private key and a certificate in PEM format. Add them to the server's options with the <code>tlsOptions</code> property:</p>
<pre data-lang="typescript"><code>import * as fs from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const key = fs.readFileSync('&lt;pathToKeyFile&gt;', 'utf8').toString();
  const cert = fs.readFileSync('&lt;pathToCertFile&gt;', 'utf8').toString();

  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        tlsOptions: {
          key,
          cert,
        },
      },
    },
  );

  await app.listen();
}
await bootstrap();</code></pre>
<p>For a client to communicate securely over TLS, define the <code>tlsOptions</code> object as well, this time with the CA certificate, i.e., the certificate of the authority that signed the server's certificate. This ensures that the client trusts the server's certificate and can establish a secure connection.</p>
<pre data-lang="typescript"><code>import * as fs from 'node:fs';
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.TCP,
        options: {
          tlsOptions: {
            ca: [fs.readFileSync('&lt;pathToCaFile&gt;', 'utf-8').toString()],
          },
        },
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<p>The <code>ca</code> property accepts an array, so you can list several CAs if your setup involves multiple trusted authorities.</p>
<p>Once everything is set up, inject the <code>ClientProxy</code> as usual with the <code>@Inject()</code> decorator. Communication between your microservices is then encrypted, with Node's TLS module handling the encryption details.</p>
<p>For more information, refer to Node's <a href="https://nodejs.org/api/tls.html">TLS documentation</a>.</p>
<h2 id="dynamic-configuration">Dynamic configuration</h2>
<p>A microservice's transport options are passed to <code>createMicroservice()</code>, before any provider (such as the <code>ConfigService</code> from the <code>@nestjs/config</code> package) can be injected. To configure the microservice with injected providers, pass <code>AsyncMicroserviceOptions</code> instead: Nest resolves the providers listed in <code>inject</code> and passes them to the <code>useFactory</code> function, which returns the transport options.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AsyncMicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;AsyncMicroserviceOptions&gt;(
    AppModule,
    {
      useFactory: (configService: ConfigService) =&gt; ({
        transport: Transport.TCP,
        options: {
          host: configService.get&lt;string&gt;('HOST'),
          port: configService.get&lt;number&gt;('PORT'),
        },
      }),
      inject: [ConfigService],
    },
  );

  await app.listen();
}
await bootstrap();</code></pre>
<h2 id="talking-to-a-server-that-is-not-nest">Talking to a server that is not Nest</h2>
<p>Most microservice setups talk to at least one system that knows nothing about Nest: a gateway already in production, a worker written in another language, a queue that other services also consume. The packets that travel over the TCP and Redis transports have a fixed shape, so that system can call a handler and answer a client without the <code>@nestjs/microservices</code> package.</p>
<p>A request has three fields. <code>pattern</code> selects the handler (over Redis, the channel does, as described below), <code>data</code> is what the handler receives, and <code>id</code> ties the reply to its request. The <code>id</code> is a number or a string of at most 256 characters: a request with any other <code>id</code> gets no reply, and the server logs an error.</p>
<pre data-lang="json"><code>{ "pattern": "sum", "data": [1, 2], "id": "b7e1c0" }</code></pre>
<p>The reply repeats the <code>id</code> and carries either a <code>response</code> or an <code>err</code>. A successful reply also sets <code>isDisposed</code>, which is what tells a Nest client that the request is over:</p>
<pre data-lang="json"><code>{ "id": "b7e1c0", "response": 3, "isDisposed": true }</code></pre>
<p>Without <code>isDisposed</code> the value still reaches the caller, but <code>send()</code> never completes: <code>lastValueFrom()</code> and anything else waiting for the observable to close hangs. When a handler returns a stream, the Nest server sends one reply for each value it emits, and sets <code>isDisposed</code> on the last of them or, when the stream completes after its last value has been sent, in a reply of its own without a <code>response</code>.</p>
<p>A failed request gets an <code>err</code> instead, which ends the request whether <code>isDisposed</code> is set or not:</p>
<pre data-lang="json"><code>{ "id": "b7e1c0", "err": { "message": "Division by zero", "status": "error" } }</code></pre>
<p>Leave any other field out of a reply. A Nest client takes a packet with a field it doesn't expect for a payload that isn't a Nest reply, and the whole packet becomes the response.</p>
<p>A packet without an <code>id</code> is dispatched as an event: the handler runs and nothing travels back. That is the shape <code>emit()</code> sends:</p>
<pre data-lang="json"><code>{ "pattern": "user_created", "data": { "id": 42 } }</code></pre>
<p>A reply that arrives with a different <code>id</code>, or with none, matches no request, and the caller keeps waiting. <code>send()</code> has no default timeout: unless the caller pipes it through the <code>timeout()</code> operator (see <a href="#/microservices/basics#handling-timeouts">Handling timeouts</a>), it waits until the connection closes, and then fails with a <code>Connection closed</code> error. A <code>pattern</code> can also be an object instead of a string, which Nest matches by its keys and values, with the limits that <a href="#/microservices/basics#message-and-event-patterns">message and event patterns</a> lists. Over TCP, a Nest client sends such a pattern as an object in a request, but as a string, its route, in an event, where <code>{ cmd: 'sum' }</code> arrives as <code>{"cmd":"sum"}</code>. A server that is not Nest should accept both forms.</p>
<p>The TCP transport writes neither packet as bare JSON. <code>JsonSocket</code>, the socket the server and the client share, puts the length of the JSON text first, then a <code>#</code>, then the text itself:</p>
<pre data-lang="typescript"><code>import { connect } from 'node:net';

const packet = JSON.stringify({ pattern: 'sum', data: [1, 2], id: 'b7e1c0' });
const socket = connect({ host: 'localhost', port: 3000 }, () =&gt; {
  socket.write(\`\${packet.length}#\${packet}\`);
});</code></pre>
<p>That length counts the UTF-16 code units of the JSON text, which is what <code>String#length</code> returns in JavaScript, not its bytes. A peer that writes a byte count desynchronizes on any payload with a non-ASCII character, such as an accented letter, and one that counts Unicode code points, as <code>len()</code> does in Python, desynchronizes on characters outside the basic plane, such as emoji.</p>
<p>The Redis transport publishes the packets as plain JSON text, and there the channel a packet is published on selects the handler, not its <code>pattern</code> field. A request or event for the <code>sum</code> pattern is published on the <code>sum</code> channel, and the replies to a request on the <code>sum.reply</code> channel. An object pattern uses its route as the channel name, such as <code>{"cmd":"sum"}</code>.</p>
<p>Over TCP and Redis, the metadata a client attaches with <code>setOnDispatchHook()</code> travels in the packet's <code>metadata</code> field, a record of string values. The other transports carry it as headers, as <a href="#/microservices/basics#sending-metadata-with-every-message">sending metadata with every message</a> describes.</p>
`
})
