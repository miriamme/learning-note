registerDocument("/microservices/nats", {
  ko: `<p><a href="https://nats.io">NATS</a>는 클라우드 네이티브 애플리케이션, IoT 메시징 및 마이크로서비스 아키텍처를 위한 간단하고 안전한 고성능 오픈 소스 메시징 시스템입니다. NATS 서버는 Go에 작성되며 클라이언트 라이브러리는 수십 가지 주요 프로그래밍 언어에 사용할 수 있습니다. NATS는 한 번에 대부분의 경우와 적어도 한 번 배달을 지원합니다. 그것은 어디에서나, 큰 서버 및 클라우드 인스턴스에서 가장자리 게이트웨이 및 사물 장치의 인터넷에.</p>
<h2 id="installation">설치</h2>
<p>NATS 기반 마이크로서비스를 구축하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nats-io/transport-node</code></pre>
<blockquote>
<p>NestJS v12의 경고로, NATS 운송업자는 <strong>NATS v3</strong>를 표적하고 <code>@nats-io/transport-node</code> 운전사를 이용합니다. 이전 버전에서 업그레이드하면 레거시 <code>nats</code> 패키지 (<code>npm uninstall nats</code>)를 제거하고 <code>@nats-io/transport-node</code>을 대신 설치하십시오. 자세한 내용은 이동 가이드를 참조하십시오. <a href="#/migration-guide#nats-v3">↗ migration guide</a></p>
</blockquote>
<h2 id="overview">개요</h2>
<p>NATS 운송업자를 사용하려면 다음 옵션 객체를 <code>createMicroservice()</code> 메소드에 전달하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.NATS,
  options: {
    servers: ['nats://localhost:4222'],
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.NATS,
  options: {
    servers: ['nats://localhost:4222'],
  },
});</code></pre>
<blockquote>
<p><code>Transport</code> enum은 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="options">옵션</h2>
<p><code>options</code> 객체는 선택된 운송업자에 특이합니다. <strong>NATS</strong> 운송업자는 NATS 연결 <code>options</code> 및 다음과 같은 속성을 노출합니다. <a href="https://github.com/nats-io/nats.js/blob/main/core/README.md#connecting-to-a-nats-server">↗ NATS connection options</a></p>
<table>
<tr>
<td><code>queue</code></td>
<td>서버가 (이 설정을 무시하는 <code>undefined</code>을 무시하는)와 함께 구독하는 Queue 그룹. 아래 NATS 큐 그룹에 대해 더 읽어보십시오. <a href="#/microservices/nats#queue-groups">↗ below</a></td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>우아한 폐쇄를 가능하게 합니다. 활성화되면 서버는 모든 주제에서 첫 번째 취소를 취소하고 연결하기 전에 처리되는 요청 및 이벤트를 기다립니다. 기본값은 <code>false</code>입니다.</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td><code>gracefulShutdown</code>이 활성화되면 처리되는 요청 및 이벤트를 기다리는 가장 긴 시간. 서버는 이전 완료되면 곧 종료됩니다. 기본값은 <code>10000</code> ms입니다.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>Headers는 클라이언트가 보낸 모든 메시지에 추가 (기록 빌더 참조). <a href="#/microservices/nats#record-builders">↗ record builders</a></td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> A 핸들러는 결코 완료되지 않는 스트림을 반환하는 것은 여전히 처리되고, 그래서 서버를 닫고 전체 <code>gracePeriod</code>을 걸립니다.</p>
</blockquote>
<h2 id="client">클라이언트</h2>
<p>다른 microservice 운송업자와 마찬가지로, NATS <code>ClientProxy</code> 인스턴스를 만들기위한 몇 가지 옵션이 있습니다. <a href="#/microservices/basics#client-producer-class">↗ several options</a></p>
<p>인스턴스를 만드는 방법은 <code>ClientsModule</code>을 사용한다. <code>register()</code> 메소드를 사용하여 <code>createMicroservice()</code> 메소드를 위와 같은 속성을 통과하고 <code>name</code> 속성을 사용하여 주입 토큰으로 사용할 수 있습니다. 개요의 클라이언트 섹션에서 <code>ClientsModule</code>에 대해 더 읽어보십시오. <a href="#/microservices/basics#client-producer-class">↗ client section of the overview</a></p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.NATS,
        options: {
          servers: ['nats://localhost:4222'],
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p><code>ClientProxyFactory</code> 또는 <code>@Client()</code> 데코레이터를 클라이언트를 만들 수도 있습니다. 둘 다 개요의 클라이언트 섹션에 설명됩니다. <a href="#/microservices/basics#client-producer-class">↗ client section of the overview</a></p>
<h2 id="request-response">요청 응답</h2>
<p>요청 응답 메시지 스타일에 대한, NATS 운송업자는 내장 NATS 요청 리플라이 API를 사용하지 않습니다. 대신 클라이언트는 <code>publish()</code> 방법 및 고유 한 응답 주제 이름과 주어진 주제에 "request"를 게시합니다. 응답자는 그 주제를 듣고 응답 주제에 응답을 보냅니다. 답변 주제는 당사자의 위치와 관계없이 전적으로 requester로 돌아갑니다. <a href="#/microservices/basics#request-response">↗ request-response</a> <a href="https://docs.nats.io/nats-concepts/reqreply">↗ Request-Reply</a></p>
<h2 id="event-based">Event-based</h2>
<p>이벤트 기반 메시지 스타일에 대한 NATS 운송업자는 내장 NATS <a href="https://docs.nats.io/nats-concepts/pubsub">Publish-Subscribe</a> 메커니즘을 사용합니다. 게시자는 주제에 메시지를 보내며, 해당 주제에 대한 모든 활성 가입자는 메시지를받습니다. 구독자는 와일드카드 대상에 대한 관심을 등록할 수 있습니다. 이 원-에-맨 패턴은 때때로 팬-아웃을 호출합니다. <a href="#/microservices/basics#event-based">↗ event-based</a> <a href="#/microservices/nats#wildcards">↗ wildcard</a></p>
<h2 id="queue-groups">Queue 그룹</h2>
<p>NATS는 분산 큐라는 내장 로드 밸런싱 기능을 제공합니다. <code>queue</code> 구독을 만들기 위해 <code>queue</code> 속성을 다음과 같이 사용하십시오. <a href="https://docs.nats.io/nats-concepts/queue">↗ distributed queues</a></p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.NATS,
  options: {
    servers: ['nats://localhost:4222'],
    queue: 'cats_queue',
  },
});</code></pre>
<p>서버 전체 <code>queue</code> 그룹을 개인 대상에 덮어 <code>queue</code>을 <code>@EventPattern()</code> 또는 <code>@MessagePattern()</code>로 삼는 인수로 전달합니다. override가 없는 주제는 서버 전체 <code>queue</code> 그룹을 사용하지 않고, 한 개가 구성되는 경우.</p>
<pre data-lang="typescript"><code>import { Controller } from '@nestjs/common';
import { EventPattern, Payload, Transport } from '@nestjs/microservices';

@Controller()
export class CatsController {
  @EventPattern('cats.created', Transport.NATS, { queue: 'cats_created_queue' })
  handleCatCreated(@Payload() event: { id: string }) {
    console.log(event.id);
  }
}</code></pre>
<h2 id="context">Context에</h2>
<p>더 복잡한 시나리오에서 수신 요청에 대한 추가 정보가 필요할 수 있습니다. NATS 운송업자와 함께 <code>NatsContext</code> 객체에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: NatsContext) {
  console.log(\`Subject: \${context.getSubject()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Subject: \${context.getSubject()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> 및 <code>NatsContext</code>는 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="wildcards">Wildcards</h2>
<p>구독은 명시된 주제를 대상으로 할 수 있으며 와일드카드를 포함 할 수 있습니다.</p>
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
<h2 id="record-builders">기록 빌더</h2>
<p>메시지 옵션을 구성하려면 <code>NatsRecordBuilder</code> 클래스를 사용합니다. 요청 응답 및 이벤트 기반 흐름 모두 작동 합니다. 예를 들어 <code>x-version</code> 헤더를 추가하려면 <code>setHeaders()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>import * as nats from '@nats-io/nats-core';

// somewhere in your code
const headers = nats.headers();
headers.set('x-version', '1.0.0');

const record = new NatsRecordBuilder(':cat:').setHeaders(headers).build();
this.client.send('replace-emoji', record).subscribe(...);</code></pre>
<blockquote>
<p><code>NatsRecordBuilder</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>서버 측에서, 당신은 <code>NatsContext</code>를 통해 이 우두머리를 읽을 수 있습니다:</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji(@Payload() data: string, @Ctx() context: NatsContext): string {
  const headers = context.getHeaders();
  return headers?.get('x-version') === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('replace-emoji')
replaceEmoji(data, context) {
  const headers = context.getHeaders();
  return headers?.get('x-version') === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<p>클라이언트가 보낸 모든 요청에 대한 헤더를 구성하려면 <code>ClientProxyFactory</code> 옵션으로 전달하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: 'API_v1',
      useFactory: () =&gt;
        ClientProxyFactory.create({
          transport: Transport.NATS,
          options: {
            servers: ['nats://localhost:4222'],
            headers: { 'x-version': '1.0.0' },
          },
        }),
    },
  ],
})
export class ApiModule {}</code></pre>
<p>헤더는 클라이언트 레벨 <code>headers</code> 옵션에 대한 레코드를 입력합니다.</p>
<p>NestJS v12.1.3로 시작해서, 메시지 핸들러는 또한 기록을 돌려보낼 수 있습니다. Nest는 대답 메시지의 우두머리로 기록 자료 및 기록 우두머리를 보냅니다:</p>
<pre data-lang="typescript"><code>import * as nats from '@nats-io/nats-core';

@MessagePattern('replace-emoji')
replaceEmoji() {
  const headers = nats.headers();
  headers.set('x-version', '1.0.0');

  return new NatsRecordBuilder(':cat:').setHeaders(headers).build();
}</code></pre>
<h2 id="custom-serializers-and-deserializers">주문 serializers 및 deserializers</h2>
<p>NestJS v12로 시작된 Nest는 JSON 문자열로 NATS 패킷을 직렬화하고, 사용자 정의 NATS deserializers는 원시 <code>Uint8Array</code> 대신 전체 NATS 메시지 객체를 수신합니다. 사용자 정의 deserializer를 작성한 경우, 수동으로 디코딩 바이트보다 <code>msg.json()</code>를 통해 payload를 읽으십시오.</p>
<pre data-lang="typescript"><code>import { Deserializer, IncomingRequest } from '@nestjs/microservices';

export class CustomNatsDeserializer implements Deserializer {
  deserialize(msg: any): IncomingRequest {
    // Previously: JSON.parse(new TextDecoder().decode(msg));
    return msg.json();
  }
}</code></pre>
<h2 id="instance-status-updates">Instance 상태 업데이트</h2>
<p>연결 및 underlying 드라이버 인스턴스의 상태에 실시간 업데이트를 얻으려면 <code>status</code> 스트림에 가입하십시오. 이 스트림은 선택된 드라이버에 <code>status</code> 업데이트를 제공합니다. NATS 드라이버의 경우 <code>status</code> 스트림은 <code>connected</code>, <code>disconnected</code> 및 <code>reconnecting</code> 이벤트를 방출합니다.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: NatsStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><code>NatsStatus</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>마찬가지로 서버 <code>status</code> 스트림에 가입하여 서버 <code>status</code>에 대한 알림을받을 수 있습니다.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: NatsStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-nats-events">NATS 이벤트에 대한 듣기</h2>
<p>일부 경우에, 마이크로서비스로 방출 된 내부 이벤트를 듣는 것. NATS 운송업자는 <code>disconnect</code>, <code>reconnect</code> 및 <code>update</code> ( 클러스터 서버가 추가되거나 제거됨) 이벤트를 방출합니다. 예를 들어, 연결이 잃을 때 추가 작업을 트리거하기 위해 <code>disconnect</code> 이벤트를 듣게 될 수 있습니다. 이렇게하려면 아래 그림과 같이 <code>on()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>this.client.on('disconnect', (serverUrl) =&gt; {
  console.error(\`Disconnected from \${serverUrl}\`);
});</code></pre>
<p>마찬가지로 서버 내부 이벤트를 듣게 될 수 있습니다.</p>
<pre data-lang="typescript"><code>server.on&lt;NatsEvents&gt;('disconnect', (serverUrl) =&gt; {
  console.error(\`Disconnected from \${serverUrl}\`);
});</code></pre>
<blockquote>
<p><code>NatsEvents</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<h2 id="underlying-driver-access">아래 드라이버 접근</h2>
<p>더 고급 사용 사례를 위해, 당신은 예를 들어, 연결을 수동으로 닫거나 드라이버 별 방법을 사용하려면 아래 드라이버 인스턴스에 액세스해야 합니다. 대부분의 경우, 그러나, 당신은 드라이버에 직접 액세스 할 필요가 없습니다.</p>
<p>이렇게하려면 <code>unwrap()</code> 메소드를 사용하며, 언더리 드라이버 인스턴스를 반환합니다. 일반적인 유형 매개 변수는 당신이 기대하는 드라이버 인스턴스의 유형을 지정합니다.</p>
<pre data-lang="typescript"><code>const natsConnection =
  this.client.unwrap&lt;import('@nats-io/transport-node').NatsConnection&gt;();</code></pre>
<p>마찬가지로, 서버의 언더리닝 드라이버 인스턴스에 액세스할 수 있습니다.</p>
<pre data-lang="typescript"><code>const natsConnection =
  server.unwrap&lt;import('@nats-io/transport-node').NatsConnection&gt;();</code></pre>
`,
  en: `<p><a href="https://nats.io">NATS</a> is a simple, secure, and high-performance open source messaging system for cloud native applications, IoT messaging, and microservices architectures. The NATS server is written in Go, and client libraries are available for dozens of major programming languages. NATS supports both <strong>At Most Once</strong> and <strong>At Least Once</strong> delivery. It runs anywhere, from large servers and cloud instances to edge gateways and Internet of Things devices.</p>
<h2 id="installation">Installation</h2>
<p>To start building NATS-based microservices, first install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save @nats-io/transport-node</code></pre>
<blockquote>
<p><strong>Warning</strong> As of NestJS v12, the NATS transporter targets <strong>NATS v3</strong> and uses the <code>@nats-io/transport-node</code> driver. If you are upgrading from an earlier version, uninstall the legacy <code>nats</code> package (<code>npm uninstall nats</code>) and install <code>@nats-io/transport-node</code> instead. See the <a href="#/migration-guide#nats-v3">migration guide</a> for details.</p>
</blockquote>
<h2 id="overview">Overview</h2>
<p>To use the NATS transporter, pass the following options object to the <code>createMicroservice()</code> method:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.NATS,
  options: {
    servers: ['nats://localhost:4222'],
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.NATS,
  options: {
    servers: ['nats://localhost:4222'],
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Transport</code> enum is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="options">Options</h2>
<p>The <code>options</code> object is specific to the chosen transporter. The <strong>NATS</strong> transporter exposes the <a href="https://github.com/nats-io/nats.js/blob/main/core/README.md#connecting-to-a-nats-server">NATS connection options</a>, as well as the following properties:</p>
<table>
<tr>
<td><code>queue</code></td>
<td>Queue group that your server subscribes with (leave <code>undefined</code> to ignore this setting). Read more about NATS queue groups <a href="#/microservices/nats#queue-groups">below</a>.</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>Enables graceful shutdown. When enabled, the server first unsubscribes from all subjects, then waits for the requests and events being handled before closing the connection. Default is <code>false</code>.</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>Longest time in milliseconds to wait for the requests and events being handled when <code>gracefulShutdown</code> is enabled. The server closes sooner when they are done before that. Default is <code>10000</code> ms.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>Headers added to every message a client sends (see <a href="#/microservices/nats#record-builders">record builders</a>).</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> A handler that returns a stream which never completes is still being handled, so closing the server then takes the whole <code>gracePeriod</code>.</p>
</blockquote>
<h2 id="client">Client</h2>
<p>As with other microservice transporters, you have <a href="#/microservices/basics#client-producer-class">several options</a> for creating a NATS <code>ClientProxy</code> instance.</p>
<p>One way to create an instance is to use the <code>ClientsModule</code>. Import it and use its <code>register()</code> method to pass an options object with the same properties shown above for the <code>createMicroservice()</code> method, plus a <code>name</code> property to use as the injection token. Read more about the <code>ClientsModule</code> in the <a href="#/microservices/basics#client-producer-class">client section of the overview</a>.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.NATS,
        options: {
          servers: ['nats://localhost:4222'],
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p>You can also create a client with <code>ClientProxyFactory</code> or the <code>@Client()</code> decorator. Both are described in the <a href="#/microservices/basics#client-producer-class">client section of the overview</a>.</p>
<h2 id="request-response">Request-response</h2>
<p>For the <a href="#/microservices/basics#request-response">request-response</a> message style, the NATS transporter doesn't use the built-in NATS <a href="https://docs.nats.io/nats-concepts/reqreply">Request-Reply</a> API. Instead, the client publishes a "request" on a given subject with the <code>publish()</code> method and a unique reply subject name. Responders listen on that subject and send responses to the reply subject. Reply subjects are routed back to the requester dynamically, regardless of the location of either party.</p>
<h2 id="event-based">Event-based</h2>
<p>For the <a href="#/microservices/basics#event-based">event-based</a> message style, the NATS transporter uses the built-in NATS <a href="https://docs.nats.io/nats-concepts/pubsub">Publish-Subscribe</a> mechanism. A publisher sends a message on a subject, and every active subscriber listening on that subject receives the message. Subscribers can also register interest in <a href="#/microservices/nats#wildcards">wildcard</a> subjects. This one-to-many pattern is sometimes called fan-out.</p>
<h2 id="queue-groups">Queue groups</h2>
<p>NATS provides a built-in load balancing feature called <a href="https://docs.nats.io/nats-concepts/queue">distributed queues</a>. To create a queue subscription, use the <code>queue</code> property as follows:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.NATS,
  options: {
    servers: ['nats://localhost:4222'],
    queue: 'cats_queue',
  },
});</code></pre>
<p>To override the server-wide queue group for an individual subject, pass a <code>queue</code> in the third argument to <code>@EventPattern()</code> or <code>@MessagePattern()</code>. Subjects without an override use the server-wide queue group, if one is configured.</p>
<pre data-lang="typescript"><code>import { Controller } from '@nestjs/common';
import { EventPattern, Payload, Transport } from '@nestjs/microservices';

@Controller()
export class CatsController {
  @EventPattern('cats.created', Transport.NATS, { queue: 'cats_created_queue' })
  handleCatCreated(@Payload() event: { id: string }) {
    console.log(event.id);
  }
}</code></pre>
<h2 id="context">Context</h2>
<p>In more complex scenarios, you may need additional information about the incoming request. With the NATS transporter, you can access the <code>NatsContext</code> object.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: NatsContext) {
  console.log(\`Subject: \${context.getSubject()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Subject: \${context.getSubject()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> and <code>NatsContext</code> are imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="wildcards">Wildcards</h2>
<p>A subscription can target an explicit subject, or it can include wildcards.</p>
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
<h2 id="record-builders">Record builders</h2>
<p>To configure message options, use the <code>NatsRecordBuilder</code> class. It works for both request-response and event-based flows. For example, to add an <code>x-version</code> header, use the <code>setHeaders()</code> method:</p>
<pre data-lang="typescript"><code>import * as nats from '@nats-io/nats-core';

// somewhere in your code
const headers = nats.headers();
headers.set('x-version', '1.0.0');

const record = new NatsRecordBuilder(':cat:').setHeaders(headers).build();
this.client.send('replace-emoji', record).subscribe(...);</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>NatsRecordBuilder</code> class is exported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>On the server side, you can read these headers through the <code>NatsContext</code>:</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji(@Payload() data: string, @Ctx() context: NatsContext): string {
  const headers = context.getHeaders();
  return headers?.get('x-version') === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('replace-emoji')
replaceEmoji(data, context) {
  const headers = context.getHeaders();
  return headers?.get('x-version') === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<p>To configure headers for all requests sent by a client, pass them as options to the <code>ClientProxyFactory</code>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: 'API_v1',
      useFactory: () =&gt;
        ClientProxyFactory.create({
          transport: Transport.NATS,
          options: {
            servers: ['nats://localhost:4222'],
            headers: { 'x-version': '1.0.0' },
          },
        }),
    },
  ],
})
export class ApiModule {}</code></pre>
<p>Headers set on a record take precedence over the client-level <code>headers</code> option.</p>
<p>Starting with NestJS v12.1.3, a message handler can also return a record. Nest sends the record data as the reply and the record headers as the headers of the reply message:</p>
<pre data-lang="typescript"><code>import * as nats from '@nats-io/nats-core';

@MessagePattern('replace-emoji')
replaceEmoji() {
  const headers = nats.headers();
  headers.set('x-version', '1.0.0');

  return new NatsRecordBuilder(':cat:').setHeaders(headers).build();
}</code></pre>
<h2 id="custom-serializers-and-deserializers">Custom serializers and deserializers</h2>
<p>Starting with NestJS v12, Nest serializes NATS packets as JSON strings, and custom NATS deserializers receive the full NATS message object instead of a raw <code>Uint8Array</code>. If you have written a custom deserializer, read the payload through <code>msg.json()</code> rather than decoding bytes manually:</p>
<pre data-lang="typescript"><code>import { Deserializer, IncomingRequest } from '@nestjs/microservices';

export class CustomNatsDeserializer implements Deserializer {
  deserialize(msg: any): IncomingRequest {
    // Previously: JSON.parse(new TextDecoder().decode(msg));
    return msg.json();
  }
}</code></pre>
<h2 id="instance-status-updates">Instance status updates</h2>
<p>To get real-time updates on the connection and the state of the underlying driver instance, subscribe to the <code>status</code> stream. This stream provides status updates specific to the chosen driver. For the NATS driver, the <code>status</code> stream emits <code>connected</code>, <code>disconnected</code>, and <code>reconnecting</code> events.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: NatsStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>NatsStatus</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Similarly, you can subscribe to the server's <code>status</code> stream to receive notifications about the server's status.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: NatsStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-nats-events">Listening to NATS events</h2>
<p>In some cases, you might want to listen to internal events emitted by the microservice. The NATS transporter emits the <code>disconnect</code>, <code>reconnect</code>, and <code>update</code> (cluster servers added or removed) events. For example, you could listen for the <code>disconnect</code> event to trigger additional operations when the connection is lost. To do this, use the <code>on()</code> method, as shown below:</p>
<pre data-lang="typescript"><code>this.client.on('disconnect', (serverUrl) =&gt; {
  console.error(\`Disconnected from \${serverUrl}\`);
});</code></pre>
<p>Similarly, you can listen to the server's internal events:</p>
<pre data-lang="typescript"><code>server.on&lt;NatsEvents&gt;('disconnect', (serverUrl) =&gt; {
  console.error(\`Disconnected from \${serverUrl}\`);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>NatsEvents</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="underlying-driver-access">Underlying driver access</h2>
<p>For more advanced use cases, you may need to access the underlying driver instance, for example, to close the connection manually or to use driver-specific methods. In most cases, however, you <strong>shouldn't need</strong> to access the driver directly.</p>
<p>To do so, use the <code>unwrap()</code> method, which returns the underlying driver instance. The generic type parameter specifies the type of driver instance you expect.</p>
<pre data-lang="typescript"><code>const natsConnection =
  this.client.unwrap&lt;import('@nats-io/transport-node').NatsConnection&gt;();</code></pre>
<p>Similarly, you can access the server's underlying driver instance:</p>
<pre data-lang="typescript"><code>const natsConnection =
  server.unwrap&lt;import('@nats-io/transport-node').NatsConnection&gt;();</code></pre>
`
})
