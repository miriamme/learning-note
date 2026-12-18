registerDocument("/microservices/rabbitmq", {
  ko: `<p><a href="https://www.rabbitmq.com/">RabbitMQ</a>는 오픈 소스, 여러 메시징 프로토콜을 지원하는 경량 메시지 브로커입니다. 그것은 분산 및 확장 구성에서 배치 될 수 있습니다 고중량, 높은 가용성 요구 사항을 충족, 그리고 그것은 가장 널리 배포 된 메시지 브로커 중 하나, 작은 시작과 큰 기업과 같은에 의해 사용.</p>
<blockquote>
<p>RabbitMQ를 통해 이야기하는 두 가지 완벽한 서비스를 위해 이벤트, 요청 응답, retries, 죽은 letter 큐 및 충돌을 생존하는 메시지가 필요합니다. RabbitMQ와 Node.js에서 microservices를 빌드하십시오. <a href="#/tutorials/microservices-rabbitmq">↗ Build microservices in Node.js with RabbitMQ</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p>RabbitMQ 기반 마이크로서비스를 시작하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save amqplib amqp-connection-manager</code></pre>
<h2 id="overview">개요</h2>
<p>RabbitMQ 운송업자를 사용하려면 다음 옵션 객체를 <code>createMicroservice()</code> 메소드로 전달하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.RMQ,
  options: {
    urls: ['amqp://localhost:5672'],
    queue: 'cats_queue',
    queueOptions: {
      durable: false
    },
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.RMQ,
  options: {
    urls: ['amqp://localhost:5672'],
    queue: 'cats_queue',
    queueOptions: {
      durable: false
    },
  },
});</code></pre>
<blockquote>
<p><code>Transport</code> enum은 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="options">옵션</h2>
<p><code>options</code> 속성은 선택한 운송업자에 따라 다릅니다. <strong>RabbitMQ</strong> 운송업자는 다음과 같은 속성을 노출합니다.</p>
<table>
<tr>
<td><code>urls</code></td>
<td>연결 URL의 배열은 순서로 시도</td>
</tr>
<tr>
<td><code>queue</code></td>
<td>서버가 듣는 큐의 이름</td>
</tr>
<tr>
<td><code>prefetchCount</code></td>
<td>채널의 prefetch count를 설정한다.</td>
</tr>
<tr>
<td><code>isGlobalPrefetchCount</code></td>
<td><code>true</code>이 아닌 채널당 프리팹치 카운트를 적용하면</td>
</tr>
<tr>
<td><code>noAck</code></td>
<td><code>false</code>이면 수동 acknowledgment 모드를 활성화합니다. <code>true</code>로 기본값</td>
</tr>
<tr>
<td><code>nackOnInternalError</code></td>
<td><code>true</code> (과 <code>noAck</code>는 <code>false</code>)이면 내부 오류가 실패할 때, 부정적으로 메시지가 인식되므로 죽은 편지 교환이 수신됩니다 (메시지 승인 참조). <code>false</code>에 기본값 <a href="#/microservices/rabbitmq#message-acknowledgement">↗ Message acknowledgement</a></td>
</tr>
<tr>
<td><code>consumerTag</code></td>
<td>서버는 소비자에게 메시지 전송을 구별하는 데 사용됩니다. 이미 채널에서 사용할 수 없습니다. 서버가 임의 이름을 생성하고 답장에서 공급하는 경우 (amqplib 문서에서 <code>channel.consume()</code> 참조) <a href="https://amqp-node.github.io/amqplib/channel_api.html#channel_consume">↗ channel.consume() in the amqplib documentation</a></td>
</tr>
<tr>
<td><code>queueOptions</code></td>
<td>추가 큐 옵션 (amqplib 문서에서 <code>channel.assertQueue()</code> 참조) <a href="https://amqp-node.github.io/amqplib/channel_api.html#channel_assertQueue">↗ channel.assertQueue() in the amqplib documentation</a></td>
</tr>
<tr>
<td><code>socketOptions</code></td>
<td>추가 소켓 옵션 (amqplib 문서에서 <code>connect()</code> 참조) <a href="https://amqp-node.github.io/amqplib/channel_api.html#connect">↗ connect() in the amqplib documentation</a></td>
</tr>
<tr>
<td><code>headers</code></td>
<td>모든 메시지를 보낼 헤더. 생산자 (client) 구성에만 적용됩니다</td>
</tr>
<tr>
<td><code>replyQueue</code></td>
<td>제작자를 위한 대답 큐. <code>amq.rabbitmq.reply-to</code>에 기본값</td>
</tr>
<tr>
<td><code>persistent</code></td>
<td>진실한 경우, 메시지는 브로커 재시작을 살아남을 수 있습니다, 제공 그들은 또한 재시작을 살아야</td>
</tr>
<tr>
<td><code>noAssert</code></td>
<td><code>true</code>이면, 큐가 소모되기 전에 asserted되지 않습니다. <code>false</code>에 기본값</td>
</tr>
<tr>
<td><code>wildcards</code></td>
<td>queues로 메시지를 전달하려면 항목 교환을 사용하려면 <code>true</code>로 설정하십시오. 메시지를 전달하고 이벤트 패턴에서 와일드 카드 (<code>*</code>, <code>#</code>)을 사용할 수 있도록합니다.</td>
</tr>
<tr>
<td><code>exchange</code></td>
<td>교환의 이름. <code>wildcards</code>이 <code>true</code>로 설정될 때 큐 이름과 기본값</td>
</tr>
<tr>
<td><code>exchangeType</code></td>
<td>교환 유형. <code>topic</code>에 기본. 표준 AMQP 유형 <code>direct</code>, <code>fanout</code>, <code>topic</code> 및 <code>headers</code> 또는 사용자 정의 교환 유형의 이름을 수락</td>
</tr>
<tr>
<td><code>exchangeArguments</code></td>
<td>거래소를 asserting 할 때 전달되는 추가 인수</td>
</tr>
<tr>
<td><code>routingKey</code></td>
<td>화제 교환을 위한 추가 여정 열쇠</td>
</tr>
<tr>
<td><code>maxConnectionAttempts</code></td>
<td>최대 연결 시도 수. 소비자 구성에만 적용됩니다. <code>-1</code> (infinite)에 기본값</td>
</tr>
<tr>
<td><code>maxMessageSize</code></td>
<td>메시지 몸의 최대 크기, 바이트에서. 서버 로그를 기록하고 <code>noAck</code>이 <code>false</code> 인 경우 수신하지 않고 더 큰 메시지를 건너 뛸 수 있으며 요청은 오류 회신을 얻고 클라이언트는 응답이 더 큰 요청을 실패합니다. NestJS v12.7부터 서버는 자체 응답에 적용되며 더 큰 것은 전송되지 않으며, 요청자는 오류를 얻습니다. <code>Infinity</code>로 설정하여 한계를 들 수 있습니다. <code>NaN</code>와 같은 숫자가 아닌 값은 <code>Number()</code>가 설정되지 않는 환경 변수를 만든다는 것을 기본값으로 가져옵니다. <code>16777216</code> (16 MiB)에 기본값</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>우아한 폐쇄를 가능하게 합니다. 활성화되면 서버를 닫는 것은 소비자를 취소 한 다음 채널과 연결이 닫기 전에 처리 된 요청 및 이벤트를 기다립니다. 소비자 구성에만 적용됩니다. <code>false</code>에 기본값</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td><code>gracefulShutdown</code>이 활성화되면 처리되는 요청 및 이벤트를 기다리는 가장 긴 시간. 서버는 이전의 작업을 수행 할 때 더 빨리 닫습니다. 소비자 구성에만 적용됩니다. <code>10000</code>에 기본값</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> A 핸들러는 결코 완료되지 않는 스트림을 반환하는 것은 여전히 처리되고, 그래서 서버를 닫고 전체 <code>gracePeriod</code>을 걸립니다. <code>noAck</code>는 <code>false</code>로 설정되어, 브로커는 채널이 닫을 때 여전히 unacknowledged 인 메시지를 수신하므로 <code>gracePeriod</code>을 다시 전달하는 메시지를 수신합니다.</p>
</blockquote>
<h2 id="client">클라이언트</h2>
<p>다른 microservice 운송 업체와 마찬가지로 RabbitMQ <code>ClientProxy</code> 인스턴스를 만들기위한 몇 가지 옵션이 있습니다. <a href="#/microservices/basics#client-producer-class">↗ several options</a></p>
<p>인스턴스를 만드는 방법은 <code>ClientsModule</code>을 사용한다. <code>register()</code> 메소드를 가져 와서 <code>createMicroservice()</code> 메소드 위에 표시된 동일한 속성과 같은 옵션을 통과하고 <code>name</code> 속성을 주입 토큰으로 사용하도록 호출하십시오. microservices 개요에 <code>ClientsModule</code>에 대해 더 읽어 보세요. <a href="#/microservices/basics#client-producer-class">↗ microservices overview</a></p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'cats_queue',
          queueOptions: {
            durable: false
          },
        },
      },
    ]),
  ]
  ...
})</code></pre>
<p>또한 <code>ClientProxyFactory</code> 또는 <code>@Client()</code> 클라이언트를 만들 수 있습니다. microservices 개요에 설명 된대로. <a href="#/microservices/basics#client-producer-class">↗ microservices overview</a></p>
<h2 id="context">Context에</h2>
<p>더 복잡한 시나리오에서 수신 요청에 대한 추가 정보가 필요할 수 있습니다. RabbitMQ 운송업자를 사용할 때 <code>RmqContext</code> 객체에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  console.log(\`Pattern: \${context.getPattern()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Pattern: \${context.getPattern()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> 및 <code>RmqContext</code>는 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>원래 RabbitMQ 메시지에 액세스하려면 ( 속성, 필드 및 내용), <code>RmqContext</code> 객체의 getMessage () 방법을 사용합니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  console.log(context.getMessage());
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(context.getMessage());
}</code></pre>
<p>RabbitMQ 채널에 대한 참조를 검색하려면 <code>RmqContext</code> 객체의 <code>getChannelRef()</code> 방법을 사용하십시오. <a href="https://www.rabbitmq.com/channels.html">↗ channel</a></p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  console.log(context.getChannelRef());
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(context.getChannelRef());
}</code></pre>
<h2 id="message-acknowledgement">메시지의 인정</h2>
<p>메시지를 잃지 않도록, RabbitMQ는 메시지의 인식을 지원합니다. 소비자는 RabbitMQ를 특정 메시지가 수신되고 처리 된 것으로 알려지게 된 것으로 인정을 받으며 RabbitMQ는 삭제할 수 없습니다. 소비자가 죽는 경우 (그 채널은 닫히고, 연결이 닫히거나, TCP 연결이 잃어버린) ack을 보내지 않고, RabbitMQ는 메시지를 완전히 처리하고 재 큐하지 않았다. <a href="https://www.rabbitmq.com/confirms.html">↗ message acknowledgements</a></p>
<p>기본적으로 RabbitMQ 운송업자는 인정을 기대하지 않습니다 (<code>noAck</code>는 <code>true</code>). 수동 acknowledgment 모드를 활성화하려면 <code>noAck</code> 속성을 <code>false</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>options: {
  urls: ['amqp://localhost:5672'],
  queue: 'cats_queue',
  noAck: false,
  queueOptions: {
    durable: false
  },
},</code></pre>
<p>수동 소비자 인식이 켜지면 작업자에서 작업자가 작업을 완료 한 신호로 인정을 받아야합니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  const channel = context.getChannelRef();
  const originalMsg = context.getMessage();

  channel.ack(originalMsg);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  const channel = context.getChannelRef();
  const originalMsg = context.getMessage();

  channel.ack(originalMsg);
}</code></pre>
<p>핸들러가 실패할 때, 서버는 메시지 unacknowledged를 나타냅니다. 메시지는 채널이 닫을 때까지 <code>prefetchCount</code> 슬롯 중 하나를 유지, 그리고 브로커는 다시 전달, 그래서 처리 할 수없는 유료로드는 모든 재연결 후 다시 와서 죽은 편지 교환에 도달하지. 같은 메시지가 죽은 편지로 <code>nackOnInternalError</code>를 <code>true</code>로 설정 (<code>@nestjs/microservices</code> 12.6.1 이상에서 사용 가능) : <a href="https://www.rabbitmq.com/docs/dlx">↗ dead letter exchange</a></p>
<pre data-lang="typescript"><code>options: {
  urls: ['amqp://localhost:5672'],
  queue: 'orders',
  noAck: false,
  nackOnInternalError: true,
  queueOptions: {
    durable: true,
    arguments: { 'x-dead-letter-exchange': 'orders.dlx' },
  },
},</code></pre>
<p>옵션으로, 서버는 <code>nack(message, false, false)</code>을 호출하면 이벤트 또는 요청 핸들러가 내부 오류로 실패합니다. <code>RpcException</code> 이외의 예외는 "내부 서버 오류"로 기본 예외 필터의 답변을 나타냅니다. 메시지는 requeued, 그래서 큐의 죽은 편지 교환은 그것을받을, 또는 브로커는 큐가 아무도없는 경우 그것을 방울. 요청은 여전히 오류 응답을 가져옵니다. 옵션은 다음과 같이 다른 모든 것을 나타낸다:</p>
<ul>
<li>핸들러 또는 "Forbidden resource"의 "찾지 못하는"과 같은 <code>RpcException</code>은 가드이 사업 오류입니다. 메시지는 unacknowledged를 유지합니다.</li>
<li>아직도 그 메시지를 인정하는 핸들러.</li>
<li>이미 인정되거나 거부된 handler(또는 interceptor)는, RabbitMQ가 채널을 닫을 때 두 번째로 침입되지 않습니다.</li>
<li><code>BaseRpcExceptionFilter</code>의 <code>super.catch()</code>을 호출하는 대신 자체 페이로드와 함께 답변하는 사용자 정의 예외 필터는 내부 오류로 계산되지 않습니다.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Validation 파이프는 <code>BadRequestException</code>을 던지고, <code>RpcException</code>가 아닌, 유효성 검사가 죽었다 : 당신은 독 메시지를 원한다. 유효성 검사를 대신하는 사업 오류로 치료하려면 <code>RpcException</code>를 반환하는 <code>exceptionFactory</code> 파이프를 제공합니다.</p>
</blockquote>
<h2 id="record-builders">기록 빌더</h2>
<p>메시지 옵션을 구성하려면 <code>RmqRecordBuilder</code> 클래스 (이 작업은 이벤트 기반 흐름뿐만 아니라)를 사용합니다. 예를 들어 <code>headers</code> 및 <code>priority</code> 속성을 설정하려면 <code>setOptions()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>const message = ':cat:';
const record = new RmqRecordBuilder(message)
  .setOptions({
    headers: {
      ['x-version']: '1.0.0',
    },
    priority: 3,
  })
  .build();

this.client.send('replace-emoji', record).subscribe(...);</code></pre>
<blockquote>
<p><code>RmqRecordBuilder</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>AMQP는 대부분의 255 바이트에서 짧은 문자열로 일부 메시지 속성을 수행합니다. <code>contentType</code>, <code>contentEncoding</code>, <code>correlationId</code>, AnswerTo, <code>expiration</code>, <code>messageId</code>, <code>type</code>, <code>userId</code> 및 <code>appId</code>. 클라이언트는 전송 () 또는 방출 () 그 옵션은 더 긴 하나 설정, 또는, 와일드 카드 또는 팬 아웃 교환, 그 패턴, 라우팅 키가되는, 255 바이트보다 더 긴. 서버는 응답을 요청하지 않습니다. 응답을 하거나 상관 관계가 더 길어지고 오류를 로그합니다.</p>
<p>서버 측에 이러한 값을 읽을 수 있으며 <code>RmqContext</code>에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji(@Payload() data: string, @Ctx() context: RmqContext): string {
  const { properties: { headers } } = context.getMessage();
  return headers['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('replace-emoji')
replaceEmoji(data, context) {
  const { properties: { headers } } = context.getMessage();
  return headers['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<p>NestJS v12.1.3로 시작하면 메시지 핸들러도 기록을 반환할 수 있습니다. Nest는 응답 메시지에 기록 데이터를 보내며 레코드 옵션을 적용 (예를 들어, <code>headers</code> 및 <code>priority</code> 속성) :</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji() {
  return new RmqRecordBuilder(':cat:')
    .setOptions({
      headers: {
        ['x-version']: '1.0.0',
      },
      priority: 3,
    })
    .build();
}</code></pre>
<p>응답은 항상 요청에 대한 상관 ID를 운반하므로 클라이언트는 요청에 일치 할 수 있습니다.</p>
<h2 id="instance-status-updates">Instance 상태 업데이트</h2>
<p>연결 및 underlying 드라이버 인스턴스의 상태에 실시간 업데이트를 얻으려면 <code>status</code> 스트림에 가입하십시오. 이 스트림은 선택된 드라이버에 <code>status</code> 업데이트를 제공합니다. RMQ 드라이버의 경우 <code>status</code> 스트림은 <code>connected</code>, <code>disconnected</code>, <code>blocked</code> 및 <code>unblocked</code> 이벤트를 방출합니다.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: RmqStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><code>RmqStatus</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>마찬가지로 서버 <code>status</code> 스트림에 가입하여 서버의 <code>status</code>에 대한 알림을받을 수 있습니다.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: RmqStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-rabbitmq-events">RabbitMQ 이벤트에 대한 듣기</h2>
<p>일부 경우에, 마이크로서비스로 방출 된 내부 이벤트를 듣는 것. 예를 들어 <code>error</code>이 발생했을 때 <code>error</code> 이벤트를 트리거할 수 있습니다. 이렇게하려면 <code>on()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>this.client.on('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<p>마찬가지로 서버 내부 이벤트를 듣게 될 수 있습니다.</p>
<pre data-lang="typescript"><code>server.on&lt;RmqEvents&gt;('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<blockquote>
<p><code>RmqEvents</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>NestJS v12.1.2로 시작하면 클라이언트 <code>on()</code> 메소드가 <code>close()</code>로 등록되어 있으므로 클라이언트가 연결 시도가 실패한 후 다음 <code>send()</code> 또는 <code>emit()</code> 통화로 생성하는 새로운 연결에 연결됩니다. 등록은 공개되지 않습니다, 그래서 실패 시도 후 다시 한 번 각 청취자를 등록.</p>
<h2 id="underlying-driver-access">아래 드라이버 접근</h2>
<p>더 고급 사용 사례를 위해, 당신은 예를 들어, 연결을 수동으로 닫거나 드라이버 별 방법을 사용하려면 아래 드라이버 인스턴스에 액세스해야 합니다. 그러나 대부분의 경우 드라이버에 직접 액세스 할 필요가 없습니다.</p>
<p>이렇게하려면 아래 드라이버 인스턴스를 반환하는 <code>unwrap()</code> 메소드를 사용하십시오. 예상 드라이버 인스턴스의 유형을 지정하기 위해 일반적인 유형 매개 변수를 사용하십시오.</p>
<pre data-lang="typescript"><code>const managerRef =
  this.client.unwrap&lt;import('amqp-connection-manager').AmqpConnectionManager&gt;();</code></pre>
<p>마찬가지로, 서버의 언더리닝 드라이버 인스턴스에 액세스할 수 있습니다.</p>
<pre data-lang="typescript"><code>const managerRef =
  server.unwrap&lt;import('amqp-connection-manager').AmqpConnectionManager&gt;();</code></pre>
<h2 id="wildcards">Wildcards</h2>
<p>RabbitMQ는 유연한 메시지 라우팅을 허용하기 위해 라우팅 키의 와일드 카드의 사용을 지원합니다. <code>#</code> 와일드 카드는 0 이상 단어를 일치하지만 <code>*</code> 와일드 카드는 정확히 하나의 단어를 일치합니다.</p>
<p>예를 들어, 라우팅 키 <code>cats.#</code> 일치 <code>cats</code>, <code>cats.meow</code>, <code>cats.meow.purr</code>. 라우팅 열쇠 <code>cats.*</code> 일치 <code>cats.meow</code> 하지만 <code>cats.meow.purr</code>.</p>
<p>RabbitMQ microservice에서 와일드카드 지원을 활성화하려면, 옵션 객체에서 <code>true</code>로 와일드카드 구성 옵션을 설정하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
  AppModule,
  {
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'cats_queue',
      wildcards: true,
    },
  },
);</code></pre>
<p>이 구성으로 이벤트와 메시지에 하위 호출 할 때 라우팅 키에 와일드 카드를 사용할 수 있습니다. 예를 들어, 키 <code>cats.#</code>을 라우팅하는 메시지를 들으려면:</p>
<pre data-lang="typescript"><code>@MessagePattern('cats.#')
getCats(@Payload() data: { message: string }, @Ctx() context: RmqContext) {
  console.log(\`Received message with routing key: \${context.getPattern()}\`);

  return {
    message: 'Hello from the cats service!',
  }
}</code></pre>
<p>특정 라우팅 키로 메시지를 보내려면 <code>ClientProxy</code> 인스턴스의 <code>send()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>this.client.send('cats.meow', { message: 'Meow!' }).subscribe((response) =&gt; {
  console.log(response);
});</code></pre>
<p>routing key는 대부분의 255 바이트에서 보유하므로 패턴이 더 이상 255 문자가 와일드 카드 패턴을 일치하지 않는 메시지가 표시됩니다.</p>
`,
  en: `<p><a href="https://www.rabbitmq.com/">RabbitMQ</a> is an open-source, lightweight message broker that supports multiple messaging protocols. It can be deployed in distributed and federated configurations to meet high-scale, high-availability requirements, and it is one of the most widely deployed message brokers, used by small startups and large enterprises alike.</p>
<blockquote>
<p><strong>Hint</strong> For two complete services that talk over RabbitMQ, with events, request-response, retries, a dead-letter queue and messages that survive a crash, follow <a href="#/tutorials/microservices-rabbitmq">Build microservices in Node.js with RabbitMQ</a>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>To start building RabbitMQ-based microservices, first install the required packages:</p>
<pre data-lang="bash"><code>$ npm i --save amqplib amqp-connection-manager</code></pre>
<h2 id="overview">Overview</h2>
<p>To use the RabbitMQ transporter, pass the following options object to the <code>createMicroservice()</code> method:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.RMQ,
  options: {
    urls: ['amqp://localhost:5672'],
    queue: 'cats_queue',
    queueOptions: {
      durable: false
    },
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.RMQ,
  options: {
    urls: ['amqp://localhost:5672'],
    queue: 'cats_queue',
    queueOptions: {
      durable: false
    },
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Transport</code> enum is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="options">Options</h2>
<p>The <code>options</code> property is specific to the chosen transporter. The <strong>RabbitMQ</strong> transporter exposes the following properties.</p>
<table>
<tr>
<td><code>urls</code></td>
<td>An array of connection URLs to try in order</td>
</tr>
<tr>
<td><code>queue</code></td>
<td>Name of the queue your server listens to</td>
</tr>
<tr>
<td><code>prefetchCount</code></td>
<td>Sets the prefetch count for the channel</td>
</tr>
<tr>
<td><code>isGlobalPrefetchCount</code></td>
<td>If <code>true</code>, applies the prefetch count per channel instead of per consumer</td>
</tr>
<tr>
<td><code>noAck</code></td>
<td>If <code>false</code>, enables manual acknowledgment mode. Defaults to <code>true</code></td>
</tr>
<tr>
<td><code>nackOnInternalError</code></td>
<td>If <code>true</code> (and <code>noAck</code> is <code>false</code>), negatively acknowledges a message without requeue when its handler fails with an internal error, so a dead letter exchange receives it (see <a href="#/microservices/rabbitmq#message-acknowledgement">Message acknowledgement</a>). Defaults to <code>false</code></td>
</tr>
<tr>
<td><code>consumerTag</code></td>
<td>A name the server uses to distinguish message deliveries for the consumer; it must not already be in use on the channel. It's usually easier to omit it, in which case the server creates a random name and supplies it in the reply (see <a href="https://amqp-node.github.io/amqplib/channel_api.html#channel_consume" rel="nofollow" target="_blank"><code>channel.consume()</code> in the amqplib documentation</a>)</td>
</tr>
<tr>
<td><code>queueOptions</code></td>
<td>Additional queue options (see <a href="https://amqp-node.github.io/amqplib/channel_api.html#channel_assertQueue" rel="nofollow" target="_blank"><code>channel.assertQueue()</code> in the amqplib documentation</a>)</td>
</tr>
<tr>
<td><code>socketOptions</code></td>
<td>Additional socket options (see <a href="https://amqp-node.github.io/amqplib/channel_api.html#connect" rel="nofollow" target="_blank"><code>connect()</code> in the amqplib documentation</a>)</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>Headers to send with every message. Applies only to the producer (client) configuration</td>
</tr>
<tr>
<td><code>replyQueue</code></td>
<td>Reply queue for the producer. Defaults to <code>amq.rabbitmq.reply-to</code></td>
</tr>
<tr>
<td><code>persistent</code></td>
<td>If truthy, messages survive broker restarts, provided they are in a queue that also survives restarts</td>
</tr>
<tr>
<td><code>noAssert</code></td>
<td>If <code>true</code>, the queue is not asserted before consuming. Defaults to <code>false</code></td>
</tr>
<tr>
<td><code>wildcards</code></td>
<td>Set to <code>true</code> only if you want to use a topic exchange to route messages to queues. Enabling it lets you use wildcards (<code>*</code>, <code>#</code>) in message and event patterns</td>
</tr>
<tr>
<td><code>exchange</code></td>
<td>Name of the exchange. Defaults to the queue name when <code>wildcards</code> is set to <code>true</code></td>
</tr>
<tr>
<td><code>exchangeType</code></td>
<td>Type of the exchange. Defaults to <code>topic</code>. Accepts the standard AMQP types <code>direct</code>, <code>fanout</code>, <code>topic</code>, and <code>headers</code>, or the name of a custom exchange type</td>
</tr>
<tr>
<td><code>exchangeArguments</code></td>
<td>Additional arguments passed when asserting the exchange</td>
</tr>
<tr>
<td><code>routingKey</code></td>
<td>Additional routing key for the topic exchange</td>
</tr>
<tr>
<td><code>maxConnectionAttempts</code></td>
<td>Maximum number of connection attempts. Applies only to the consumer configuration. Defaults to <code>-1</code> (infinite)</td>
</tr>
<tr>
<td><code>maxMessageSize</code></td>
<td>Maximum size of a message body, in bytes. The server logs and skips a larger message without decoding it (it is negatively acknowledged without requeue when <code>noAck</code> is <code>false</code>, and a request gets an error reply), and the client fails a request whose reply is larger. Starting with NestJS v12.7, the server also applies it to its own replies: a larger one isn't sent, and the requester gets an error. Set it to <code>Infinity</code> to lift the limit. A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default. Defaults to <code>16777216</code> (16 MiB)</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>Enables graceful shutdown. When enabled, closing the server first cancels its consumer, then waits for the requests and events being handled before it closes its channel and its connection. Applies only to the consumer configuration. Defaults to <code>false</code></td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>Longest time in milliseconds to wait for the requests and events being handled when <code>gracefulShutdown</code> is enabled. The server closes sooner when they are done before that. Applies only to the consumer configuration. Defaults to <code>10000</code></td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> A handler that returns a stream which never completes is still being handled, so closing the server then takes the whole <code>gracePeriod</code>. With <code>noAck</code> set to <code>false</code>, the broker requeues the messages that are still unacknowledged when the channel closes, so a message whose handler outlasts the <code>gracePeriod</code> is delivered again.</p>
</blockquote>
<h2 id="client">Client</h2>
<p>As with other microservice transporters, you have <a href="#/microservices/basics#client-producer-class">several options</a> for creating a RabbitMQ <code>ClientProxy</code> instance.</p>
<p>One way to create an instance is to use the <code>ClientsModule</code>. Import it and call its <code>register()</code> method, passing an options object with the same properties shown above for the <code>createMicroservice()</code> method, plus a <code>name</code> property to use as the injection token. Read more about <code>ClientsModule</code> in the <a href="#/microservices/basics#client-producer-class">microservices overview</a>.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'cats_queue',
          queueOptions: {
            durable: false
          },
        },
      },
    ]),
  ]
  ...
})</code></pre>
<p>You can also create a client with <code>ClientProxyFactory</code> or <code>@Client()</code>, as described in the <a href="#/microservices/basics#client-producer-class">microservices overview</a>.</p>
<h2 id="context">Context</h2>
<p>In more complex scenarios, you may need additional information about the incoming request. When using the RabbitMQ transporter, you can access the <code>RmqContext</code> object.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  console.log(\`Pattern: \${context.getPattern()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Pattern: \${context.getPattern()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> and <code>RmqContext</code> are imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>To access the original RabbitMQ message (with its <code>properties</code>, <code>fields</code>, and <code>content</code>), use the <code>getMessage()</code> method of the <code>RmqContext</code> object:</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  console.log(context.getMessage());
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(context.getMessage());
}</code></pre>
<p>To retrieve a reference to the RabbitMQ <a href="https://www.rabbitmq.com/channels.html">channel</a>, use the <code>getChannelRef()</code> method of the <code>RmqContext</code> object:</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  console.log(context.getChannelRef());
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(context.getChannelRef());
}</code></pre>
<h2 id="message-acknowledgement">Message acknowledgement</h2>
<p>To make sure a message is never lost, RabbitMQ supports <a href="https://www.rabbitmq.com/confirms.html">message acknowledgements</a>. The consumer sends an acknowledgement back to tell RabbitMQ that a particular message has been received and processed, and that RabbitMQ is free to delete it. If a consumer dies (its channel is closed, its connection is closed, or the TCP connection is lost) without sending an ack, RabbitMQ assumes the message wasn't fully processed and re-queues it.</p>
<p>By default, the RabbitMQ transporter doesn't expect acknowledgements (<code>noAck</code> is <code>true</code>). To enable manual acknowledgment mode, set the <code>noAck</code> property to <code>false</code>:</p>
<pre data-lang="typescript"><code>options: {
  urls: ['amqp://localhost:5672'],
  queue: 'cats_queue',
  noAck: false,
  queueOptions: {
    durable: false
  },
},</code></pre>
<p>When manual consumer acknowledgements are turned on, you must send an acknowledgement from the worker to signal that it has finished the task:</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RmqContext) {
  const channel = context.getChannelRef();
  const originalMsg = context.getMessage();

  channel.ack(originalMsg);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  const channel = context.getChannelRef();
  const originalMsg = context.getMessage();

  channel.ack(originalMsg);
}</code></pre>
<p>When a handler fails, the server leaves its message unacknowledged. The message keeps one of the <code>prefetchCount</code> slots until the channel closes, and the broker then delivers it again, so a payload that can never be handled comes back after every reconnect and never reaches a <a href="https://www.rabbitmq.com/docs/dlx">dead letter exchange</a>. To dead-letter such messages, set <code>nackOnInternalError</code> to <code>true</code> (available in <code>@nestjs/microservices</code> 12.6.1 and later):</p>
<pre data-lang="typescript"><code>options: {
  urls: ['amqp://localhost:5672'],
  queue: 'orders',
  noAck: false,
  nackOnInternalError: true,
  queueOptions: {
    durable: true,
    arguments: { 'x-dead-letter-exchange': 'orders.dlx' },
  },
},</code></pre>
<p>With the option on, the server calls <code>nack(message, false, false)</code> when an event or request handler fails with an internal error: an exception other than an <code>RpcException</code>, which the default exception filter answers with "Internal server error". The message isn't requeued, so the queue's dead letter exchange receives it, or the broker drops it if the queue has none. A request still gets its error reply. The option leaves everything else as it was:</p>
<ul>
<li>An <code>RpcException</code>, such as a "not found" from the handler or the "Forbidden resource" a guard throws, is a business error: the message stays unacknowledged.</li>
<li>A handler that succeeds still acknowledges its message itself.</li>
<li>A message the handler (or an interceptor) already acknowledged or rejected isn't settled a second time, which RabbitMQ would answer by closing the channel.</li>
<li>A custom exception filter that answers with its own payload, instead of calling <code>super.catch()</code> of <code>BaseRpcExceptionFilter</code>, doesn't count as an internal error.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Validation pipes throw a <code>BadRequestException</code>, which isn't an <code>RpcException</code>, so a payload that fails validation is dead-lettered: what you want for a poison message. To treat validation failures as business errors instead, give the pipe an <code>exceptionFactory</code> that returns an <code>RpcException</code>.</p>
</blockquote>
<h2 id="record-builders">Record builders</h2>
<p>To configure message options, use the <code>RmqRecordBuilder</code> class (this works for event-based flows as well). For example, to set the <code>headers</code> and <code>priority</code> properties, use the <code>setOptions()</code> method:</p>
<pre data-lang="typescript"><code>const message = ':cat:';
const record = new RmqRecordBuilder(message)
  .setOptions({
    headers: {
      ['x-version']: '1.0.0',
    },
    priority: 3,
  })
  .build();

this.client.send('replace-emoji', record).subscribe(...);</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>RmqRecordBuilder</code> class is exported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>AMQP carries some message properties as short strings, of at most 255 bytes: <code>contentType</code>, <code>contentEncoding</code>, <code>correlationId</code>, <code>replyTo</code>, <code>expiration</code>, <code>messageId</code>, <code>type</code>, <code>userId</code> and <code>appId</code>. The client fails a <code>send()</code> or <code>emit()</code> whose options set a longer one, or, with <code>wildcards</code> or a <code>fanout</code> exchange, whose pattern, which becomes the routing key, is longer than 255 bytes. A server doesn't reply to a request whose <code>replyTo</code> or <code>correlationId</code> is longer, and logs an error.</p>
<p>You can read these values on the server side as well, by accessing the <code>RmqContext</code>:</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji(@Payload() data: string, @Ctx() context: RmqContext): string {
  const { properties: { headers } } = context.getMessage();
  return headers['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('replace-emoji')
replaceEmoji(data, context) {
  const { properties: { headers } } = context.getMessage();
  return headers['x-version'] === '1.0.0' ? '🐱' : '🐈';
}</code></pre>
<p>Starting with NestJS v12.1.3, a message handler can also return a record. Nest sends the record data as the reply and applies the record options (for example, the <code>headers</code> and <code>priority</code> properties) to the reply message:</p>
<pre data-lang="typescript"><code>@MessagePattern('replace-emoji')
replaceEmoji() {
  return new RmqRecordBuilder(':cat:')
    .setOptions({
      headers: {
        ['x-version']: '1.0.0',
      },
      priority: 3,
    })
    .build();
}</code></pre>
<p>The reply always carries the correlation id of the request, so the client can match it to the request.</p>
<h2 id="instance-status-updates">Instance status updates</h2>
<p>To get real-time updates on the connection and the state of the underlying driver instance, subscribe to the <code>status</code> stream. This stream provides status updates specific to the chosen driver. For the RMQ driver, the <code>status</code> stream emits <code>connected</code>, <code>disconnected</code>, <code>blocked</code>, and <code>unblocked</code> events.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: RmqStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>RmqStatus</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Similarly, you can subscribe to the server's <code>status</code> stream to receive notifications about the server's status:</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: RmqStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-rabbitmq-events">Listening to RabbitMQ events</h2>
<p>In some cases, you might want to listen to internal events emitted by the microservice. For example, you could listen for the <code>error</code> event to trigger additional operations when an error occurs. To do this, use the <code>on()</code> method:</p>
<pre data-lang="typescript"><code>this.client.on('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<p>Similarly, you can listen to the server's internal events:</p>
<pre data-lang="typescript"><code>server.on&lt;RmqEvents&gt;('error', (err) =&gt; {
  console.error(err);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>RmqEvents</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Starting with NestJS v12.1.2, listeners registered with the client's <code>on()</code> method stay registered until you call <code>close()</code>, so they are also attached to the new connection the client creates on the next <code>send()</code> or <code>emit()</code> call after a connection attempt failed. Registrations are not deduplicated, so register each listener once rather than again after a failed attempt.</p>
<h2 id="underlying-driver-access">Underlying driver access</h2>
<p>For more advanced use cases, you may need to access the underlying driver instance, for example, to close the connection manually or to use driver-specific methods. However, in most cases you <strong>shouldn't need</strong> to access the driver directly.</p>
<p>To do so, use the <code>unwrap()</code> method, which returns the underlying driver instance. Use the generic type parameter to specify the type of driver instance you expect.</p>
<pre data-lang="typescript"><code>const managerRef =
  this.client.unwrap&lt;import('amqp-connection-manager').AmqpConnectionManager&gt;();</code></pre>
<p>Similarly, you can access the server's underlying driver instance:</p>
<pre data-lang="typescript"><code>const managerRef =
  server.unwrap&lt;import('amqp-connection-manager').AmqpConnectionManager&gt;();</code></pre>
<h2 id="wildcards">Wildcards</h2>
<p>RabbitMQ supports the use of wildcards in routing keys to allow for flexible message routing. The <code>#</code> wildcard matches zero or more words, while the <code>*</code> wildcard matches exactly one word.</p>
<p>For example, the routing key <code>cats.#</code> matches <code>cats</code>, <code>cats.meow</code>, and <code>cats.meow.purr</code>. The routing key <code>cats.*</code> matches <code>cats.meow</code> but not <code>cats.meow.purr</code>.</p>
<p>To enable wildcard support in your RabbitMQ microservice, set the <code>wildcards</code> configuration option to <code>true</code> in the options object:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(
  AppModule,
  {
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'cats_queue',
      wildcards: true,
    },
  },
);</code></pre>
<p>With this configuration, you can use wildcards in your routing keys when subscribing to events and messages. For example, to listen for messages with the routing key <code>cats.#</code>:</p>
<pre data-lang="typescript"><code>@MessagePattern('cats.#')
getCats(@Payload() data: { message: string }, @Ctx() context: RmqContext) {
  console.log(\`Received message with routing key: \${context.getPattern()}\`);

  return {
    message: 'Hello from the cats service!',
  }
}</code></pre>
<p>To send a message with a specific routing key, use the <code>send()</code> method of the <code>ClientProxy</code> instance:</p>
<pre data-lang="typescript"><code>this.client.send('cats.meow', { message: 'Meow!' }).subscribe((response) =&gt; {
  console.log(response);
});</code></pre>
<p>A routing key holds at most 255 bytes, so a message whose pattern is longer than 255 characters matches no wildcard pattern.</p>
`
})
