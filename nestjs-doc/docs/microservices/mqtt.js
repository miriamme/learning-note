registerDocument("/microservices/mqtt", {
  ko: `<p><a href="https://mqtt.org/">MQTT</a> (Message Queuing Telemetry Transport)는 오픈 소스, 낮은 대기 시간 동안 최적화 된 경량 메시징 프로토콜입니다. 게시/보내기 모델을 사용하여 장치를 연결하기 위해 확장 가능한 비용 효율적인 방법을 제공합니다. MQTT에 내장된 통신 시스템은 출판 서버, 브로커 및 하나 이상의 클라이언트로 구성되어 있습니다. 프로토콜은 제약된 장치 및 저 대역폭, 높은-latency, 또는 신뢰할 수 있는 네트워크에 대 한 설계 되었습니다.</p>
<h2 id="installation">설치</h2>
<p>MQTT 기반 마이크로서비스를 시작하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save mqtt</code></pre>
<h2 id="overview">개요</h2>
<p>MQTT 운송업자를 사용하려면 다음 옵션 객체를 <code>createMicroservice()</code> 메소드에 전달하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
  },
});</code></pre>
<blockquote>
<p><code>Transport</code> enum은 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="options">옵션</h2>
<p><code>options</code> 객체는 선택된 운송업자에 적합합니다. <strong>MQTT</strong> 운송업자는 MQTT.js 클라이언트 <code>options</code>뿐만 아니라 <code>url</code>, <code>subscribeOptions</code> (서비스 품질 참조) 및 <code>userProperties</code> (기록 빌더 참조) 특성을 노출합니다. 서버에서 <code>maxConnectionAttempts</code> 속성은 초기 연결 (기본값: <code>-1</code>, i.e., 무제한)을 설정하는 시도의 수를 제한합니다. 서버가 연결된 후의 제한이 적용되지 않습니다. <a href="https://github.com/mqttjs/MQTT.js/#mqttclientstreambuilder-options">↗ MQTT.js client options</a> <a href="#/microservices/mqtt#quality-of-service-qos">↗ Quality of Service</a> <a href="#/microservices/mqtt#record-builders">↗ record builders</a></p>
<p>NestJS v12.7부터 <code>maxMessageSize</code> 속성은 바이트 (기본값: <code>16777216</code>, i.e., 16 MiB)에서 메시지 페이로드의 크기를 제한합니다. 서버 로그와 더 큰 메시지를 건너, 클라이언트는 더 큰 응답을 삭제, 그래서 요청은 단지 그것을 밖으로 시간 때 실패. <code>Infinity</code>로 설정하여 한계를 들 수 있습니다.</p>
<p>서버에서 <code>gracefulShutdown</code> 옵션은 우아한 폐쇄를 가능하게합니다. 서버가 닫을 때, 그것은 주제에서 첫 번째 구독을 취소하고 연결 (기본 : <code>false</code>)를 종료하기 전에 처리 된 요청 및 이벤트를 기다립니다. <code>gracePeriod</code> 옵션은 가장 긴 시간을 설정하여 밀리 초 (기본값: <code>10000</code>). <code>clean: false</code>, MQTT 5)에 <code>sessionExpiryInterval</code> 플러스 영구 세션으로, unsubscribing 세션에서 구독을 제거, 그래서 QoS 1 및 2 메시지는 비 공유 구독에 게시 된 경우 재시작은 그것을 위해 할당되지 않습니다.</p>
<blockquote>
<p><strong>Hint</strong> A 핸들러는 결코 완료되지 않는 스트림을 반환하는 것은 여전히 처리되고, 그래서 서버를 닫고 전체 <code>gracePeriod</code>을 걸립니다.</p>
</blockquote>
<h2 id="client">클라이언트</h2>
<p>다른 microservice 운송업자와 마찬가지로 MQTT <code>ClientProxy</code> 인스턴스를 만들기위한 몇 가지 옵션이 있습니다. <a href="#/microservices/basics#client-producer-class">↗ several options</a></p>
<p>인스턴스를 만드는 방법은 <code>ClientsModule</code>을 사용한다. <code>register()</code> 메소드를 사용하여 <code>createMicroservice()</code> 메소드를 위와 같은 속성을 통과하고 <code>name</code> 속성을 사용하여 주입 토큰으로 사용할 수 있습니다. 개요의 클라이언트 섹션에서 <code>ClientsModule</code>에 대해 더 읽어보십시오. <a href="#/microservices/basics#client-producer-class">↗ client section of the overview</a></p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.MQTT,
        options: {
          url: 'mqtt://localhost:1883',
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p><code>ClientProxyFactory</code> 또는 <code>@Client()</code> 데코레이터를 클라이언트를 만들 수도 있습니다. 둘 다 개요의 클라이언트 섹션에 설명됩니다. <a href="#/microservices/basics#client-producer-class">↗ client section of the overview</a></p>
<h2 id="context">Context에</h2>
<p>더 복잡한 시나리오에서 수신 요청에 대한 추가 정보가 필요할 수 있습니다. MQTT 운송업자와 함께 <code>MqttContext</code> 객체에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: MqttContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> 및 <code>MqttContext</code>는 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>원래 MQTT 패킷에 액세스하려면 <code>MqttContext</code> 객체의 <code>getPacket()</code> 메소드를 사용합니다. <a href="https://github.com/mqttjs/mqtt-packet">↗ packet</a></p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: MqttContext) {
  console.log(context.getPacket());
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(context.getPacket());
}</code></pre>
<h2 id="wildcards">Wildcards</h2>
<p>구독은 명시된 주제를 대상으로 할 수 있습니다, 또는 와일드 카드 포함 할 수 있습니다. 두 와일드 카드는 사용할 수 있습니다 : <code>+</code>은 단일 주제 레벨과 <code>#</code>는 여러 주제 레벨을 일치합니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('sensors/+/temperature/+')
getTemperature(@Ctx() context: MqttContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Ctx())
@MessagePattern('sensors/+/temperature/+')
getTemperature(context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<h2 id="quality-of-service-qos">서비스 품질 (QoS)</h2>
<p>기본적으로 <code>@MessagePattern()</code> 및 <code>@EventPattern()</code> 데코레이터 사용 QoS 0으로 생성 된 구독. 더 높은 QoS가 필요하면 연결 설정시 <code>subscribeOptions</code> 블록으로 전 세계적으로 설정하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
    subscribeOptions: {
      qos: 2
    },
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
    subscribeOptions: {
      qos: 2
    },
  },
});</code></pre>
<h2 id="per-pattern-qos">Per-pattern QoS</h2>
<p>추가 객체의 <code>qos</code> 속성을 통과하여 개별 패턴에 대한 구독 QoS를 무시할 수 있습니다. <code>@MessagePattern()</code> 또는 <code>@EventPattern()</code> 데코레이터의 두 번째 인수. <code>qos</code>의 자체가 없는 패턴은 글로벌 <code>subscribeOptions.qos</code> 값을 사용합니다.</p>
<pre data-lang="typescript"><code>@EventPattern('critical-events', { qos: 2 })
handleCriticalEvent(@Payload() data: any) {
  // This subscription uses QoS 2
}

@EventPattern('metrics', { qos: 0 })
handleMetrics(@Payload() data: any) {
  // This subscription uses QoS 0
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload())
@EventPattern('critical-events', { qos: 2 })
handleCriticalEvent(data) {
  // This subscription uses QoS 2
}

@Bind(Payload())
@EventPattern('metrics', { qos: 0 })
handleMetrics(data) {
  // This subscription uses QoS 0
}</code></pre>
<h2 id="record-builders">기록 빌더</h2>
<p>메시지 옵션을 구성하려면 (QoS 레벨을 조정, Retain 또는 DUP 플래그를 설정, 또는 payload에 속성을 추가), <code>MqttRecordBuilder</code> 클래스를 사용합니다. 예를 들어, 다음 레코드 세트 QoS를 <code>1</code>로 <code>setQoS()</code> 메소드를 설정하고 <code>setProperties()</code> 메소드를 사용하여 사용자 속성을 추가합니다.</p>
<pre data-lang="typescript"><code>const userProperties = { 'x-version': '1.0.0' };
const record = new MqttRecordBuilder(':cat:')
  .setProperties({ userProperties })
  .setQoS(1)
  .build();
client.send('replace-emoji', record).subscribe(...);</code></pre>
<blockquote>
<p><code>MqttRecordBuilder</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>서버 측에서, 당신은 <code>MqttContext</code>를 통해 이 선택권을 읽을 수 있습니다:</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji(@Payload() data: string, @Ctx() context: MqttContext): string {
  const { properties: { userProperties } } = context.getPacket();
  return userProperties['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('replace-emoji')
replaceEmoji(data, context) {
  const { properties: { userProperties } } = context.getPacket();
  return userProperties['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<p>클라이언트가 보낸 모든 요청에 대한 사용자 속성을 구성하려면 <code>ClientProxyFactory</code> 옵션으로 전달하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: 'API_v1',
      useFactory: () =&gt;
        ClientProxyFactory.create({
          transport: Transport.MQTT,
          options: {
            url: 'mqtt://localhost:1883',
            userProperties: { 'x-version': '1.0.0' },
          },
        }),
    },
  ],
})
export class ApiModule {}</code></pre>
<p>NestJS v12.1.3로 시작하면 메시지 핸들러도 기록을 반환할 수 있습니다. Nest는 응답 메시지에 기록 데이터를 보내며 레코드 옵션을 적용 (예를 들어 QoS 수준 및 속성) :</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji() {
  return new MqttRecordBuilder(':cat:')
    .setProperties({ userProperties: { 'x-version': '1.0.0' } })
    .setQoS(1)
    .build();
}</code></pre>
<h2 id="instance-status-updates">Instance 상태 업데이트</h2>
<p>연결 및 underlying 드라이버 인스턴스의 상태에 실시간 업데이트를 얻으려면 <code>status</code> 스트림에 가입하십시오. 이 스트림은 선택된 드라이버에 <code>status</code> 업데이트를 제공합니다. MQTT 드라이버의 경우 <code>status</code> 스트림은 <code>connected</code>, <code>disconnected</code>, <code>reconnecting</code> 및 <code>closed</code> 이벤트를 방출합니다.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: MqttStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><code>MqttStatus</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>마찬가지로 서버 <code>status</code> 스트림에 가입하여 서버 <code>status</code>에 대한 알림을받을 수 있습니다.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: MqttStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-mqtt-events">MQTT 이벤트에 대한 듣기</h2>
<p>일부 경우에, 마이크로서비스로 방출 된 내부 이벤트를 듣는 것. 예를 들어 <code>error</code>이 발생했을 때 <code>error</code> 이벤트를 트리거할 수 있습니다. 이렇게하려면 아래 그림과 같이 <code>on()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>this.client.on('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<p>마찬가지로 서버 내부 이벤트를 듣게 될 수 있습니다.</p>
<pre data-lang="typescript"><code>server.on&lt;MqttEvents&gt;('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<blockquote>
<p><code>MqttEvents</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>NestJS v12.1.2부터 클라이언트의 <code>on()</code> 메소드가 <code>close()</code>를 호출할 때까지 등록 된 청취자는 다음 <code>send()</code> 또는 <code>emit()</code> 호출에 생성 된 새로운 MQTT 클라이언트에 첨부됩니다 (예를 들어 <code>reconnectPeriod</code>가 <code>0</code> 인 경우). 등록은 공개되지 않습니다, 그래서 각 청취자는 콜백에서 다시 한 번 또는 각 재연결 후.</p>
<h2 id="underlying-driver-access">아래 드라이버 접근</h2>
<p>더 고급 사용 사례를 위해, 당신은 예를 들어, 연결을 수동으로 닫거나 드라이버 별 방법을 사용하려면 아래 드라이버 인스턴스에 액세스해야 합니다. 대부분의 경우, 그러나, 당신은 드라이버에 직접 액세스 할 필요가 없습니다.</p>
<p>이렇게하려면 <code>unwrap()</code> 메소드를 사용하며, 언더리 드라이버 인스턴스를 반환합니다. 일반적인 유형 매개 변수는 당신이 기대하는 드라이버 인스턴스의 유형을 지정합니다.</p>
<pre data-lang="typescript"><code>const mqttClient = this.client.unwrap&lt;import('mqtt').MqttClient&gt;();</code></pre>
<p>마찬가지로, 서버의 언더리닝 드라이버 인스턴스에 액세스할 수 있습니다.</p>
<pre data-lang="typescript"><code>const mqttClient = server.unwrap&lt;import('mqtt').MqttClient&gt;();</code></pre>
`,
  en: `<p><a href="https://mqtt.org/">MQTT</a> (Message Queuing Telemetry Transport) is an open source, lightweight messaging protocol optimized for low latency. It provides a scalable and cost-efficient way to connect devices using a <strong>publish/subscribe</strong> model. A communication system built on MQTT consists of the publishing server, a broker, and one or more clients. The protocol is designed for constrained devices and for low-bandwidth, high-latency, or unreliable networks.</p>
<h2 id="installation">Installation</h2>
<p>To start building MQTT-based microservices, first install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save mqtt</code></pre>
<h2 id="overview">Overview</h2>
<p>To use the MQTT transporter, pass the following options object to the <code>createMicroservice()</code> method:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Transport</code> enum is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="options">Options</h2>
<p>The <code>options</code> object is specific to the chosen transporter. The <strong>MQTT</strong> transporter exposes the <a href="https://github.com/mqttjs/MQTT.js/#mqttclientstreambuilder-options">MQTT.js client options</a>, as well as the <code>url</code>, <code>subscribeOptions</code> (see <a href="#/microservices/mqtt#quality-of-service-qos">Quality of Service</a>), and <code>userProperties</code> (see <a href="#/microservices/mqtt#record-builders">record builders</a>) properties. On the server, the <code>maxConnectionAttempts</code> property limits the number of attempts to establish the initial connection (default: <code>-1</code>, i.e., unlimited). The limit doesn't apply to reconnections after the server has connected.</p>
<p>Starting with NestJS v12.7, the <code>maxMessageSize</code> property limits the size of a message payload, in bytes (default: <code>16777216</code>, i.e., 16 MiB). The server logs and skips a larger message, and the client drops a larger reply, so the request only fails when it times out. Set it to <code>Infinity</code> to lift the limit.</p>
<p>On the server, the <code>gracefulShutdown</code> option enables graceful shutdown: when the server closes, it first unsubscribes from its topics, then waits for the requests and events being handled before ending its connection (default: <code>false</code>). The <code>gracePeriod</code> option sets the longest time to wait, in milliseconds (default: <code>10000</code>). With a persistent session (<code>clean: false</code>, plus a <code>sessionExpiryInterval</code> on MQTT 5), unsubscribing removes the subscriptions from the session, so QoS 1 and 2 messages published to a non-shared subscription while the instance restarts are not queued for it.</p>
<blockquote>
<p><strong>Hint</strong> A handler that returns a stream which never completes is still being handled, so closing the server then takes the whole <code>gracePeriod</code>.</p>
</blockquote>
<h2 id="client">Client</h2>
<p>As with other microservice transporters, you have <a href="#/microservices/basics#client-producer-class">several options</a> for creating an MQTT <code>ClientProxy</code> instance.</p>
<p>One way to create an instance is to use the <code>ClientsModule</code>. Import it and use its <code>register()</code> method to pass an options object with the same properties shown above for the <code>createMicroservice()</code> method, plus a <code>name</code> property to use as the injection token. Read more about the <code>ClientsModule</code> in the <a href="#/microservices/basics#client-producer-class">client section of the overview</a>.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.MQTT,
        options: {
          url: 'mqtt://localhost:1883',
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p>You can also create a client with <code>ClientProxyFactory</code> or the <code>@Client()</code> decorator. Both are described in the <a href="#/microservices/basics#client-producer-class">client section of the overview</a>.</p>
<h2 id="context">Context</h2>
<p>In more complex scenarios, you may need additional information about the incoming request. With the MQTT transporter, you can access the <code>MqttContext</code> object.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: MqttContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> and <code>MqttContext</code> are imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>To access the original MQTT <a href="https://github.com/mqttjs/mqtt-packet">packet</a>, use the <code>getPacket()</code> method of the <code>MqttContext</code> object:</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: MqttContext) {
  console.log(context.getPacket());
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(context.getPacket());
}</code></pre>
<h2 id="wildcards">Wildcards</h2>
<p>A subscription can target an explicit topic, or it can include wildcards. Two wildcards are available: <code>+</code> matches a single topic level, and <code>#</code> matches multiple topic levels.</p>
<pre data-lang="typescript"><code>@MessagePattern('sensors/+/temperature/+')
getTemperature(@Ctx() context: MqttContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Ctx())
@MessagePattern('sensors/+/temperature/+')
getTemperature(context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<h2 id="quality-of-service-qos">Quality of Service (QoS)</h2>
<p>By default, subscriptions created with the <code>@MessagePattern()</code> and <code>@EventPattern()</code> decorators use QoS 0. If you need a higher QoS, set it globally with the <code>subscribeOptions</code> block when establishing the connection:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
    subscribeOptions: {
      qos: 2
    },
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.MQTT,
  options: {
    url: 'mqtt://localhost:1883',
    subscribeOptions: {
      qos: 2
    },
  },
});</code></pre>
<h2 id="per-pattern-qos">Per-pattern QoS</h2>
<p>You can override the subscription QoS for an individual pattern by passing a <code>qos</code> property in the extras object, the second argument of the <code>@MessagePattern()</code> or <code>@EventPattern()</code> decorator. Patterns without their own <code>qos</code> use the global <code>subscribeOptions.qos</code> value.</p>
<pre data-lang="typescript"><code>@EventPattern('critical-events', { qos: 2 })
handleCriticalEvent(@Payload() data: any) {
  // This subscription uses QoS 2
}

@EventPattern('metrics', { qos: 0 })
handleMetrics(@Payload() data: any) {
  // This subscription uses QoS 0
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload())
@EventPattern('critical-events', { qos: 2 })
handleCriticalEvent(data) {
  // This subscription uses QoS 2
}

@Bind(Payload())
@EventPattern('metrics', { qos: 0 })
handleMetrics(data) {
  // This subscription uses QoS 0
}</code></pre>
<h2 id="record-builders">Record builders</h2>
<p>To configure message options (adjust the QoS level, set the Retain or DUP flags, or add properties to the payload), use the <code>MqttRecordBuilder</code> class. For example, the following record sets QoS to <code>1</code> with the <code>setQoS()</code> method and adds a user property with the <code>setProperties()</code> method:</p>
<pre data-lang="typescript"><code>const userProperties = { 'x-version': '1.0.0' };
const record = new MqttRecordBuilder(':cat:')
  .setProperties({ userProperties })
  .setQoS(1)
  .build();
client.send('replace-emoji', record).subscribe(...);</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>MqttRecordBuilder</code> class is exported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>On the server side, you can read these options through the <code>MqttContext</code>:</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji(@Payload() data: string, @Ctx() context: MqttContext): string {
  const { properties: { userProperties } } = context.getPacket();
  return userProperties['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('replace-emoji')
replaceEmoji(data, context) {
  const { properties: { userProperties } } = context.getPacket();
  return userProperties['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<p>To configure user properties for all requests sent by a client, pass them as options to the <code>ClientProxyFactory</code>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: 'API_v1',
      useFactory: () =&gt;
        ClientProxyFactory.create({
          transport: Transport.MQTT,
          options: {
            url: 'mqtt://localhost:1883',
            userProperties: { 'x-version': '1.0.0' },
          },
        }),
    },
  ],
})
export class ApiModule {}</code></pre>
<p>Starting with NestJS v12.1.3, a message handler can also return a record. Nest sends the record data as the reply and applies the record options (for example, the QoS level and the properties) to the reply message:</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji() {
  return new MqttRecordBuilder(':cat:')
    .setProperties({ userProperties: { 'x-version': '1.0.0' } })
    .setQoS(1)
    .build();
}</code></pre>
<h2 id="instance-status-updates">Instance status updates</h2>
<p>To get real-time updates on the connection and the state of the underlying driver instance, subscribe to the <code>status</code> stream. This stream provides status updates specific to the chosen driver. For the MQTT driver, the <code>status</code> stream emits <code>connected</code>, <code>disconnected</code>, <code>reconnecting</code>, and <code>closed</code> events.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: MqttStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>MqttStatus</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Similarly, you can subscribe to the server's <code>status</code> stream to receive notifications about the server's status.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: MqttStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-mqtt-events">Listening to MQTT events</h2>
<p>In some cases, you might want to listen to internal events emitted by the microservice. For example, you could listen for the <code>error</code> event to trigger additional operations when an error occurs. To do this, use the <code>on()</code> method, as shown below:</p>
<pre data-lang="typescript"><code>this.client.on('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<p>Similarly, you can listen to the server's internal events:</p>
<pre data-lang="typescript"><code>server.on&lt;MqttEvents&gt;('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>MqttEvents</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Starting with NestJS v12.1.2, listeners registered with the client's <code>on()</code> method stay registered until you call <code>close()</code>, so they are also attached to the new MQTT client created on the next <code>send()</code> or <code>emit()</code> call after the previous one closed without reconnecting (for example, when <code>reconnectPeriod</code> is <code>0</code>). Registrations are not deduplicated, so register each listener once rather than again from its callback or after each reconnect.</p>
<h2 id="underlying-driver-access">Underlying driver access</h2>
<p>For more advanced use cases, you may need to access the underlying driver instance, for example, to close the connection manually or to use driver-specific methods. In most cases, however, you <strong>shouldn't need</strong> to access the driver directly.</p>
<p>To do so, use the <code>unwrap()</code> method, which returns the underlying driver instance. The generic type parameter specifies the type of driver instance you expect.</p>
<pre data-lang="typescript"><code>const mqttClient = this.client.unwrap&lt;import('mqtt').MqttClient&gt;();</code></pre>
<p>Similarly, you can access the server's underlying driver instance:</p>
<pre data-lang="typescript"><code>const mqttClient = server.unwrap&lt;import('mqtt').MqttClient&gt;();</code></pre>
`
})
