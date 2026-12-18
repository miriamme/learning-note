registerDocument("/microservices/kafka", {
  ko: `<p><a href="https://kafka.apache.org/">Kafka</a>는 오픈 소스, 분산 스트리밍 플랫폼으로 3개의 주요 기능을 제공합니다:</p>
<ul>
<li>메시지 큐 또는 엔터프라이즈 메시징 시스템과 유사한 레코드의 스트림을 게시하고 구독하십시오.</li>
<li>잘못된 내구성의 방법으로 레코드의 저장 스트림.</li>
<li>그들이 발생 한대로 기록의 프로세스 스트림.</li>
</ul>
<p>Kafka 프로젝트는 실시간 데이터 피드를 처리하기위한 통합, 높은 처리량, 낮은 수준의 플랫폼을 제공하도록 목표로합니다. 실시간 스트리밍 데이터 분석에 대한 Apache Storm 및 Spark와 통합됩니다.</p>
<h2 id="installation">설치</h2>
<p>Kafka 기반 microservices를 구축하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save kafkajs</code></pre>
<h2 id="overview">개요</h2>
<p>다른 Nest 마이크로서비스 <code>transport</code> 층 구현과 마찬가지로, <code>createMicroservice()</code> 방법로 <code>options</code> 객체의 <code>transport</code> 특성을 사용하여 Kafka 운송업자를 선택하여, 옵션 <code>options</code> 속성과 함께 아래 표시 :</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    }
  }
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    }
  }
});</code></pre>
<blockquote>
<p><code>Transport</code> enum은 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="options">옵션</h2>
<p><code>options</code> 속성은 선택한 운송업자에 따라 다릅니다. <strong>Kafka</strong> 운송업자는 다음과 같은 속성을 노출합니다.</p>
<table>
<tr>
<td><code>client</code></td>
<td>클라이언트 구성 옵션 (KafkaJS 클라이언트 구성 참조) <a href="https://kafka.js.org/docs/configuration">↗ KafkaJS client configuration</a></td>
</tr>
<tr>
<td><code>consumer</code></td>
<td>소비자 구성 옵션 (KafkaJS 소비자 옵션 참조) <a href="https://kafka.js.org/docs/consuming#a-name-options-a-options">↗ KafkaJS consumer options</a></td>
</tr>
<tr>
<td><code>run</code></td>
<td>소비자 <code>run()</code> 방법 (KafkaJS consuming 메시지 참조)에 전달되는 옵션 <a href="https://kafka.js.org/docs/consuming">↗ KafkaJS consuming messages</a></td>
</tr>
<tr>
<td><code>subscribe</code></td>
<td><code>topics</code>를 제외한 소비자 <code>subscribe()</code> 방법로 전달되는 옵션은, 지정된 패턴에서 Nest 파생물 (<a href="https://kafka.js.org/docs/consuming#frombeginning">KafkaJS fromBeginning</a> 참조)</td>
</tr>
<tr>
<td><code>producer</code></td>
<td>Producer 구성 옵션 (KafkaJS 생산 옵션 참조) <a href="https://kafka.js.org/docs/producing#options">↗ KafkaJS producer options</a></td>
</tr>
<tr>
<td><code>send</code></td>
<td><code>topic</code> 및 <code>messages</code>를 제외한 생산자의 <code>send()</code> 방법로 전달되는 옵션 (KafkaJS 생성 <code>messages</code>) <a href="https://kafka.js.org/docs/producing#options">↗ KafkaJS producing messages</a></td>
</tr>
<tr>
<td><code>parser</code></td>
<td>의 옵션은 궤멸된 메시지: <code>keepBinary</code>는 대신 버퍼로 핸들러에 메시지를 전달합니다 (<code>boolean</code>), <code>maxMessageSize</code>는 바이트에 크기이며, 위 메시지가 디코딩 대신 건너 뛰는 메시지가 있습니다. <code>16777216</code> (16 MiB) (<code>number</code>)에 기본값</td>
</tr>
<tr>
<td><code>producerOnlyMode</code></td>
<td>클라이언트만. 소비자 그룹 등록을 건너 뛰기 때문에 클라이언트는 생산자 (<code>boolean</code>)만 작동</td>
</tr>
<tr>
<td><code>postfixId</code></td>
<td><code>clientId</code>과 <code>groupId</code> 값에 추가된 스프릭스. 클라이언트(<code>string</code>)에서 서버 및 <code>'-client'</code>에 <code>'-server'</code>에 기본값</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>서버만. 서버가 대기를 닫는 밀리 초에서 가장 긴 시간, 소비자가 중지 한 후, replies는 여전히 생산자를 끊기 전에 보내집니다. <code>0</code>로 설정하여 한 번에 연결하십시오. <code>10000</code> (<code>number</code>)에 기본값</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> 소비자는 실행되는 사건 핸들러만 완료하고 처리되는 각 요구는 그것의 첫번째 대답을 생성했습니다; <code>gracePeriod</code>는 기다리는 한계가 없습니다. 스트림을 반환하는 요청 핸들러는 그 다음 전체 <code>gracePeriod</code>을 가지고.</p>
</blockquote>
<h2 id="client">클라이언트</h2>
<p>Kafka는 다른 마이크로서비스 운송업자에서 약간 다릅니다. <code>ClientProxy</code> 유형 대신 <code>ClientKafkaProxy</code>를 사용합니다.</p>
<p>다른 microservice 운송업자와 마찬가지로, <code>ClientKafkaProxy</code> 인스턴스를 만들기위한 몇 가지 옵션이 있습니다. <a href="#/microservices/basics#client-producer-class">↗ several options</a></p>
<p>1개의 선택권은 <code>ClientsModule</code>입니다. <code>register()</code> 메소드를 사용하여 <code>createMicroservice()</code> 메소드를 위와 같은 속성을 통과하고 <code>name</code> 속성을 주입 토큰으로 사용했습니다. microservices 개요의 클라이언트 섹션을 참조하여 <code>ClientsModule</code>에 대해 자세히 알아보세요. <a href="#/microservices/basics#client-producer-class">↗ client section of the microservices overview</a></p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'HERO_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'hero',
            brokers: ['localhost:9092'],
          },
          consumer: {
            groupId: 'hero-consumer'
          }
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p>또한 <code>ClientProxyFactory</code> 또는 <code>@Client()</code> 데코레이터를 사용하여 클라이언트를 만들 수 있습니다. 마이크로서비스 개요에 설명 된 두 가지. <a href="#/microservices/basics#client-producer-class">↗ microservices overview</a></p>
<p>다음과 같이 <code>@Client()</code> 장식새김을 사용하십시오:</p>
<pre data-lang="typescript"><code>@Client({
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'hero',
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'hero-consumer'
    }
  }
})
client: ClientKafkaProxy;</code></pre>
<h2 id="message-pattern">메시지 패턴</h2>
<p>Kafka microservice 메시지 패턴은 요청 및 응답 채널에 대한 두 가지 주제를 사용합니다. <code>ClientKafkaProxy.send()</code> 방법은 상관 관계, 응답 주제 및 요청 메시지와 함께 회신 주소로 메시지를 보냅니다. 이것은 <code>ClientKafkaProxy</code> 인스턴스가 응답 주제에 가입하고 메시지를 보내기 전에 적어도 하나의 파티션에 할당됩니다. <a href="https://www.enterpriseintegrationpatterns.com/patterns/messaging/ReturnAddress.html">↗ return address</a> <a href="https://www.enterpriseintegrationpatterns.com/patterns/messaging/CorrelationIdentifier.html">↗ correlation id</a></p>
<p>결과적으로, 당신은 적어도 하나의 응답 주제 파티션을 모든 실행 Nest 애플리케이션에 대 한 필요. 예를 들어, 4 Nest 애플리케이션을 실행하면 응답 주제는 3 파티션 만 가지고 있으며, Nest 애플리케이션의 1은 메시지를 보낼 때 실패합니다.</p>
<p>새로운 <code>ClientKafkaProxy</code> 인스턴스가 출시되면 소비자 그룹에 가입하고 해당 주제에 가입합니다. 이 트리거는 그룹에서 소비자에게 할당 된 주제 파티션의 재 균형.</p>
<p>일반적으로, 주제 파티션은 애플리케이션 실행에 무작위로 설정된 소비자 이름에 의해 분류된 소비자의 수집에 항목 파티션을 할당하는 라운드 로빈 할당기를 사용하여 할당됩니다. 그러나 새로운 소비자가 소비자 그룹에 가입하면 그 수집 내에서 어디에서나 배치 할 수 있습니다. 새로운 소비자가 할당 된 다른 파티션을 할당 할 수 후 위치 한 전 기존 소비자는 재 균형 전에 보내진 요청의 응답 메시지를 잃습니다.</p>
<p>응답 메시지를 잃는 <code>ClientKafkaProxy</code> 소비자를 방지하기 위해 Nest는 내장 사용자 정의 파티션 할당기를 사용합니다. 재밸런스 중, 각 기존의 소비자가 이전에 할당 된 응답 파티션을 유지하고 다른 소비자들 사이에서 나머지 파티션을 배포합니다.</p>
<h2 id="regular-expression-patterns">정규 표현식 패턴</h2>
<p>KafkaJS는 정규 표현식으로 주제에 대한 하위를 지원합니다. NestJS v12로 시작하면 <code>@MessagePattern()</code> 또는 <code>@EventPattern()</code>로 <code>RegExp</code>을 직접 통과 할 수 있습니다. Nest는 패턴을 보존하고 KafkaJS <code>subscribe()</code> 통화로 전달하며 수신된 주제에 대한 핸들러를 다시 해결할 때 일반 표현식을 다시 떨어뜨립니다.</p>
<pre data-lang="typescript"><code>@EventPattern(/^hero\\..+$/)
handleHeroEvents(@Payload() data: any, @Ctx() context: KafkaContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@EventPattern(/^hero\\..+$/)
handleHeroEvents(data, context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<p>이 handler를 각 항목에 매칭 (<code>hero.kill.dragon</code>, <code>hero.rescue.villager</code> 등)을 명시적으로 등록하지 않고도 표현합니다. <code>context.getTopic()</code>를 사용하여 어떤 주제가 메시지를 전달하는 것을 알아냅니다.</p>
<blockquote>
<p><strong>Hint</strong> 정규식 표현식 패턴은 Kafka-specific 기능입니다. 다른 운송업자는 정확한 값으로 패턴을 일치시킵니다. 일치하기 전에 Nest 리셋 <code>lastIndex</code>, 그래서 글로벌 (<code>/g</code>) 및 끈적 끈적 끈 (<code>/y</code>) 표현은 stateful misses를 생산하지 않습니다.</p>
</blockquote>
<h2 id="message-response-subscription">메시지 응답 구독</h2>
<blockquote>
<p>요청 응답 메시지 스타일 (<code>@MessagePattern()</code> 데코레이터 및 <code>ClientKafkaProxy.send()</code> 방법)을 사용하는 경우에만 관련이 있습니다. 응답 주제에 대한 반대는 이벤트 기반 통신에 필요하지 않습니다 (<code>@EventPattern()</code> 데코레이터 및 <code>ClientKafkaProxy.emit()</code> 방법). <a href="#/microservices/basics#request-response">↗ request-response</a> <a href="#/microservices/basics#event-based">↗ event-based</a></p>
</blockquote>
<p><code>ClientKafkaProxy</code>은 <code>subscribeToResponseOf()</code> 메소드를 제공하며, 요청의 항목 이름을 인수로 가져 와서 응답 주제의 컬렉션에 파생 된 응답 항목 이름을 추가합니다. 이 방법은 메시지 패턴을 구현할 때 필요합니다.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>onModuleInit() {
  this.client.subscribeToResponseOf('hero.kill.dragon');
}</code></pre>
<p><code>ClientKafkaProxy</code> 인스턴스가 비동기적으로 생성되면, Connect() 메소드를 호출하기 전에 JoinToResponseOf() 메소드를 부릅니다.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>async onModuleInit() {
  this.client.subscribeToResponseOf('hero.kill.dragon');
  await this.client.connect();
}</code></pre>
<h2 id="incoming">들어오는</h2>
<p>Nest는 키, 값, 헤더 속성을 가진 객체로 Kafka 메시지를 수신합니다. 버퍼를 문자열로 변환하여 이 값을 구합니다. 문자열이 "object-like"(즉, 컬리 브레이스 또는 스퀘어 브라켓으로 시작)인 Nest는 kfka_correlationId, <code>kafka_replyTopic</code> 및 kafka_ReplyPartition 헤더를 제외하고 JSON으로 파싱하려고 시도합니다. 문자열로 항상 유지됩니다. 값은 관련 핸들러로 전달됩니다.</p>
<p>Nest는 16 MiB보다 큰 메시지를 디코딩하지 않고 키, 그 헤더를 계산하고 <code>parser.keepBinary</code>이 설정되지 않는 한, 그 값. 그것은 로그와 메시지를 건너, 그래서 그 오프셋이 최선을 다하고, <code>ClientKafkaProxy</code> 같은 대답의 요청을 실패. 제한을 변경하려면 <code>parser.maxMessageSize</code> 옵션을 설정합니다. <code>NaN</code>와 같은 숫자가 아닌 값은 <code>Number()</code>가 설정되지 않는 환경 변수를 만든다는 것을 기본값으로 가져옵니다.</p>
<p>Nest는 <code>kafka_correlationId</code> 헤더가 256자 이상인 요청을 응답하지 않습니다. 오류를 로그하고 메시지를 삭제하므로 오프셋이 투입됩니다.</p>
<h2 id="outgoing">나가는 설명.</h2>
<p>이벤트를 게시하거나 메시지를 전송하기 전에 Kafka 메시지를 전송하는 Nest serializes. 직렬화는 <code>ClientKafkaProxy</code> <code>emit()</code> 및 <code>send()</code> 메소드로 전달된 인수에 적용되며 <code>@MessagePattern()</code> 메소드에서 반환된 값에 해당합니다. <code>JSON.stringify()</code> 또는 <code>toString()</code> 프로토 타입 방법을 사용하여 문자열이나 버퍼가 아닌 "stringifies" 값입니다.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @MessagePattern('hero.kill.dragon')
  killDragon(@Payload() message: KillDragonMessage): any {
    const dragonId = message.dragonId;
    const items = [
      { id: 1, name: 'Mythical Sword' },
      { id: 2, name: 'Key to Dungeon' },
    ];
    return items;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>는 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>key</code> 및 <code>value</code> 속성을 사용하여 <code>key</code> 아웃고딩 메시지를 할 수도 있습니다. 키팅 메시지는 공동 공급 요구 사항을 충족하는 데 중요합니다. <a href="https://docs.confluent.io/current/ksql/docs/developer-guide/partition-data.html#co-partitioning-requirements">↗ co-partitioning requirement</a></p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @MessagePattern('hero.kill.dragon')
  killDragon(@Payload() message: KillDragonMessage): any {
    const realm = 'Nest';
    const heroId = message.heroId;
    const dragonId = message.dragonId;

    const items = [
      { id: 1, name: 'Mythical Sword' },
      { id: 2, name: 'Key to Dungeon' },
    ];

    return {
      headers: {
        realm
      },
      key: heroId,
      value: items
    }
  }
}</code></pre>
<p>이 형식으로 전달된 메시지는 <code>headers</code> 속성에서 사용자 정의 <code>headers</code> 세트를 포함 할 수 있습니다. 헤더 값은 <code>string</code> 또는 <code>Buffer</code> 유형이어야 하며, 이 메시지는 대부분의 10,000에서 수행 할 수 있으며, 한 번 항목 당 한 번의 배열 값 계산. Nest는 더 많은 메시지를 보낼 수 없습니다 : <code>emit()</code> 및 <code>send()</code> 실패, <code>@MessagePattern()</code> 대답은 로그 및 삭제됩니다.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @MessagePattern('hero.kill.dragon')
  killDragon(@Payload() message: KillDragonMessage): any {
    const realm = 'Nest';
    const heroId = message.heroId;
    const dragonId = message.dragonId;

    const items = [
      { id: 1, name: 'Mythical Sword' },
      { id: 2, name: 'Key to Dungeon' },
    ];

    return {
      headers: {
        kafka_nestRealm: realm
      },
      key: heroId,
      value: items
    }
  }
}</code></pre>
<h2 id="event-based">Event-based</h2>
<p>요청 응답 방법 중 서비스 사이에 메시지를 교환하는 데 이상적입니다. 메시지 스타일이 이벤트 기반 (Kafka에 이상적입니다) 때 응답을 기다리지 않고 이벤트를 게시 할 때보다 적습니다. 그 경우, 요청 응답이 필요한 두 가지 주제를 유지하면서 머리 위쪽을 원하지 않습니다.</p>
<p>개요: 이벤트 기반 및 개요: 더 많은 것을 배우기 위해 출판 이벤트. <a href="#/microservices/basics#event-based">↗ Overview: Event-based</a> <a href="#/microservices/basics#publishing-events">↗ Overview: Publishing events</a></p>
<h2 id="context">Context에</h2>
<p>더 복잡한 시나리오에서 수신 요청에 대한 추가 정보가 필요할 수 있습니다. Kafka 운송업자를 사용할 때 <code>KafkaContext</code> 객체에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('hero.kill.dragon')
killDragon(@Payload() message: KillDragonMessage, @Ctx() context: KafkaContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('hero.kill.dragon')
killDragon(message, context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> 및 <code>KafkaContext</code>는 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>원래 Kafka <code>IncomingMessage</code> 객체에 액세스하려면, 다음과 같이 <code>KafkaContext</code> 객체의 <code>getMessage()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>@MessagePattern('hero.kill.dragon')
killDragon(@Payload() message: KillDragonMessage, @Ctx() context: KafkaContext) {
  const originalMessage = context.getMessage();
  const partition = context.getPartition();
  const { headers, timestamp } = originalMessage;
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('hero.kill.dragon')
killDragon(message, context) {
  const originalMessage = context.getMessage();
  const partition = context.getPartition();
  const { headers, timestamp } = originalMessage;
}</code></pre>
<p><code>IncomingMessage</code> 객체는 다음 인터페이스를 충족합니다.</p>
<pre data-lang="typescript"><code>interface IncomingMessage {
  topic: string;
  partition: number;
  timestamp: string;
  size: number;
  attributes: number;
  offset: string;
  key: any;
  value: any;
  headers: Record&lt;string, any&gt;;
}</code></pre>
<p>핸들러가 <code>heartbeat</code> 콜백을 사용하여 각 메시지를 처리하는 데 오랜 시간이 걸립니다. <code>heartbeat</code> 기능을 검색하려면 <code>getHeartbeat()</code> 메소드를 <code>KafkaContext</code>, 다음과 같이 사용하십시오.</p>
<pre data-lang="typescript"><code>@MessagePattern('hero.kill.dragon')
async killDragon(@Payload() message: KillDragonMessage, @Ctx() context: KafkaContext) {
  const heartbeat = context.getHeartbeat();

  // Do some slow processing
  await doWorkPart1();

  // Send heartbeat to not exceed the sessionTimeout
  await heartbeat();

  // Do some slow processing again
  await doWorkPart2();
}</code></pre>
<h2 id="naming-conventions">Naming Conventions</h2>
<p>Kafka microservice 구성 요소는 Nest microservice 클라이언트와 서버 구성 요소 간의 충돌을 방지하기 위해 <code>client.clientId</code> 및 <code>consumer.groupId</code> 옵션에 대한 설명이 포함되어 있습니다. 기본적으로 <code>ClientKafkaProxy</code> 구성 요소가 <code>-client</code> 및 <code>ServerKafka</code> 구성 요소가 <code>-server</code>를 두 옵션으로 부칩니다. 아래 의견은 제공된 값이 변형되는 방법을 보여줍니다.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'hero', // hero-server
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'hero-consumer' // hero-consumer-server
    },
  }
});</code></pre>
<p>그리고 클라이언트를 위해:</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Client({
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'hero', // hero-client
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'hero-consumer' // hero-consumer-client
    }
  }
})
client: ClientKafkaProxy;</code></pre>
<blockquote>
<p>부록을 변경하려면 <code>postfixId</code> 옵션을 설정합니다. 클라이언트와 소비자 naming 컨벤션의 더 주문화를 위해, 당신의 자신의 주문 프로바이더에 있는 <code>ClientKafka</code>와 <code>ServerKafka</code> 종류를 확장하고 건설자를 과도하게 합니다.</p>
</blockquote>
<p>Kafka microservice 메시지 패턴은 요청 및 응답 채널에 대한 두 가지 주제를 사용하므로, 응답 패턴은 요청 주제에서 파생됩니다. 기본적으로, 응답 항목의 이름은 <code>.reply</code> appended와 요청 항목 이름입니다.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>onModuleInit() {
  this.client.subscribeToResponseOf('hero.get'); // hero.get.reply
}</code></pre>
<blockquote>
<p>응답 주제를 사용자 정의하기 위해 <strong>Hint</strong>는 naming 컨벤션을, 자신의 사용자 정의 프로바이더에 <code>ClientKafka</code> 클래스를 확장하고 <code>getResponsePatternName()</code> 방법을 override.</p>
</blockquote>
<h2 id="retriable-exceptions">Retriable 예외</h2>
<p>다른 운송업자와 마찬가지로, unhandled 예외는 "user-friendly" 형식으로 자동 변환됩니다. 그러나, 일부 가장자리 경우이 메커니즘을 우회하고 대신 <code>kafkajs</code> 드라이버가 예외를 소모 할 수 있습니다. 메시지가 <code>kafkajs</code>을 재구성하여 메시지를 처리하면서 예외를 던져 (redeliver it)를 재발시키는 것은 메시지 (또는 이벤트) 핸들러가 방아쇠를 앓고 있다고 의미하며, 오프셋은 Kafka에 투입되지 않습니다.</p>
<blockquote>
<p>이벤트 핸들러 (Event-based communication)의 경고, 모든 unhandled 예외는 기본적으로 재적할 수 있는 예외로 간주됩니다.</p>
</blockquote>
<p>메시지 핸들러의 경우, 다음과 같이 전용 <code>KafkaRetriableException</code> 클래스를 사용합니다.</p>
<pre data-lang="typescript"><code>throw new KafkaRetriableException('...');</code></pre>
<blockquote>
<p><code>KafkaRetriableException</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<blockquote>
<p>경고 Nest는 <code>kafka_correlationId</code>과 <code>kafka_replyTopic</code> 헤더를 <code>ClientKafkaProxy.send()</code>가 추가 할 때만 요청으로 메시지를 처리합니다. 다른 메시지는 Nest 이외의 생산자에 의해 작성된 것과 같은 다른 메시지는 <code>@MessagePattern()</code> 핸들러에 도달 할 때 이벤트로 처리됩니다. 그 무손 예외는 재조작 할 수 있으며 파티션의 다음 메시지는 핸들러가 완료되면 처리됩니다. 다른 제작자가 쓴 주제를 위해, 메시지 핸들러가 완전한 스트림을 돌려주고, 그들이 대신 돌리기의 처리 할 수없는 메시지를 처리 할 수 있도록, 이러한 redelivered해야한다.</p>
</blockquote>
<h2 id="custom-exception-handling">사용자 정의 예외 취급</h2>
<p>기본 오류 처리 메커니즘과 함께, 당신은 재량 논리를 관리하기 위해 카프카 이벤트에 대한 사용자 정의 예외 필터를 만들 수 있습니다. 예를 들어, 아래에 필터는 구성 가능한 수의 저장소를 통해 문제 이벤트를 건너 뛰기:</p>
<pre data-lang="typescript"><code>import { Catch, ArgumentsHost, ExceptionFilter, Logger } from '@nestjs/common';
import { KafkaContext } from '@nestjs/microservices';
import type { Producer } from 'kafkajs';

@Catch()
export class KafkaMaxRetryExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(KafkaMaxRetryExceptionFilter.name);

  constructor(
    private readonly producer: Producer,
    private readonly maxRetries: number,
    // Optional custom function executed when max retries are exceeded
    private readonly skipHandler?: (message: any) =&gt; Promise&lt;void&gt;,
  ) {}

  async catch(exception: unknown, host: ArgumentsHost) {
    const kafkaContext = host.switchToRpc().getContext&lt;KafkaContext&gt;();
    const message = kafkaContext.getMessage();
    const currentRetryCount = this.getRetryCountFromContext(kafkaContext);

    if (currentRetryCount &gt;= this.maxRetries) {
      this.logger.warn(
        \`Max retries (\${
          this.maxRetries
        }) exceeded for message: \${JSON.stringify(message)}\`,
      );

      if (this.skipHandler) {
        try {
          await this.skipHandler(message);
        } catch (err) {
          this.logger.error('Error in skipHandler:', err);
        }
      }

      try {
        await this.commitOffset(kafkaContext);
      } catch (commitError) {
        this.logger.error('Failed to commit offset:', commitError);
      }
      return; // Stop propagating the exception
    }

    // Republish the message to the same topic with incremented retry count
    try {
      await this.republishWithRetry(kafkaContext, currentRetryCount + 1);
      await this.commitOffset(kafkaContext);
    } catch (republishError) {
      this.logger.error(
        'Failed to republish message for retry:',
        republishError,
      );
      // Rethrow so that KafkaJS retries the message
      throw exception;
    }
  }

  private getRetryCountFromContext(context: KafkaContext): number {
    const headers = context.getMessage().headers || {};
    const retryHeader = headers['retry-count'];
    if (!retryHeader) {
      return 0;
    }
    // Header values are Buffers, so convert to string first
    const value = Buffer.isBuffer(retryHeader)
      ? retryHeader.toString()
      : String(retryHeader);
    return parseInt(value, 10) || 0;
  }

  private async republishWithRetry(
    context: KafkaContext,
    retryCount: number,
  ): Promise&lt;void&gt; {
    const topic = context.getTopic();
    const message = context.getMessage();
    // getMessage() returns the message as Nest parsed it: a key, value or
    // header that reads as JSON is an object there, and kafkajs sends only
    // strings and Buffers, so turn those back into JSON
    const toKafka = (value: unknown): string | Buffer | null =&gt;
      value == null
        ? null
        : typeof value === 'string' || Buffer.isBuffer(value)
          ? value
          : JSON.stringify(value);
    const headers = Object.fromEntries(
      Object.entries(message.headers ?? {}).map(([name, value]) =&gt; [
        name,
        // A header that is repeated is an array of its values
        Array.isArray(value) ? value.map(toKafka) : toKafka(value),
      ]),
    );

    await this.producer.send({
      topic,
      messages: [
        {
          key: toKafka(message.key),
          value: toKafka(message.value),
          headers: {
            ...headers,
            'retry-count': retryCount.toString(),
          },
        },
      ],
    });
  }

  private async commitOffset(context: KafkaContext): Promise&lt;void&gt; {
    const consumer = context.getConsumer();
    if (!consumer) {
      throw new Error('Consumer instance is not available from KafkaContext.');
    }

    const topic = context.getTopic();
    const partition = context.getPartition();
    const message = context.getMessage();
    const offset = message.offset;

    if (!topic || partition === undefined || offset === undefined) {
      throw new Error(
        'Incomplete Kafka message context for committing offset.',
      );
    }

    await consumer.commitOffsets([
      {
        topic,
        partition,
        // When committing an offset, commit the next number (i.e., current offset + 1)
        offset: (Number(offset) + 1).toString(),
      },
    ]);
  }
}</code></pre>
<p>이 필터는 Kafka 이벤트를 구성할 수 있는 수의 시간까지 처리합니다. 예외가 발생하면, 이 메시지를 incremented <code>retry-count</code> 헤더와 동일한 항목으로 다시 게시하면 현재 오프셋을 커밋합니다. 최대 수의 화물이 도달되면, 사용자 정의 <code>skipHandler</code> (제공되는 경우)를 호출하고 오프셋을 투입하고, 문제가있는 이벤트를 건너 뛰는 것입니다. 이 후속 이벤트는 중단 없이 처리될 수 있습니다.</p>
<p>이 필터를 전 세계적으로 또는 컨트롤러 레벨에 등록할 수 있습니다. Kafka 프로듀서 인스턴스가 필요합니다.</p>
<pre data-lang='typescript title="kafka-retry.filter.ts"'><code>import { Inject, Injectable } from '@nestjs/common';
import type { Producer } from 'kafkajs';

@Injectable()
export class AppKafkaRetryFilter extends KafkaMaxRetryExceptionFilter {
  constructor(@Inject('KAFKA_PRODUCER') producer: Producer) {
    super(producer, 5); // maxRetries = 5
  }
}</code></pre>
<pre data-lang='javascript title="kafka-retry.filter.js"'><code>import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AppKafkaRetryFilter extends KafkaMaxRetryExceptionFilter {
  constructor(@Inject('KAFKA_PRODUCER') producer) {
    super(producer, 5); // maxRetries = 5
  }
}</code></pre>
<pre data-lang='typescript title="my-event.handler.ts"'><code>@Controller()
@UseFilters(AppKafkaRetryFilter)
export class MyEventHandler {
  @EventPattern('your-topic')
  async handleEvent(@Payload() data: any, @Ctx() context: KafkaContext) {
    // Your event processing logic...
  }
}</code></pre>
<pre data-lang='javascript title="my-event.handler.js"'><code>@Controller()
@UseFilters(AppKafkaRetryFilter)
export class MyEventHandler {
  @Bind(Payload(), Ctx())
  @EventPattern('your-topic')
  async handleEvent(data, context) {
    // Your event processing logic...
  }
}</code></pre>
<p>모듈의 Kafka 생산자를 제공해야 합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Kafka } from 'kafkajs';

@Module({
  providers: [
    AppKafkaRetryFilter,
    {
      provide: 'KAFKA_PRODUCER',
      useFactory: async () =&gt; {
        const kafka = new Kafka({ brokers: ['localhost:9092'] });
        const producer = kafka.producer();
        await producer.connect();
        return producer;
      },
    },
  ],
})
export class AppModule {}</code></pre>
<h2 id="commit-offsets">Commit offsets</h2>
<p>축소는 Kafka와 함께 작동 할 때 필수적입니다. 기본적으로, 메시지는 특정 시간 후에 자동으로 투입됩니다 (KafkaJS autocommit 문서를 참조하십시오). <code>KafkaContext</code>은 수동으로 상쇄를 위한 적극적인 소비자에 접근할 수 있습니다. 소비자는 KafkaJS 소비자이며, 네이티브 KafkaJS 구현과 같은 작품입니다. <a href="https://kafka.js.org/docs/consuming#autocommit">↗ KafkaJS autocommit documentation</a> <a href="https://kafka.js.org/docs/consuming#manual-committing">↗ native KafkaJS implementation</a></p>
<pre data-lang="typescript"><code>@EventPattern('user.created')
async handleUserCreated(@Payload() data: IncomingMessage, @Ctx() context: KafkaContext) {
  // business logic

  const { offset } = context.getMessage();
  const partition = context.getPartition();
  const topic = context.getTopic();
  const consumer = context.getConsumer();
  // Commit the next offset to consume (i.e., current offset + 1)
  await consumer.commitOffsets([
    { topic, partition, offset: (Number(offset) + 1).toString() },
  ]);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@EventPattern('user.created')
async handleUserCreated(data, context) {
  // business logic

  const { offset } = context.getMessage();
  const partition = context.getPartition();
  const topic = context.getTopic();
  const consumer = context.getConsumer();
  // Commit the next offset to consume (i.e., current offset + 1)
  await consumer.commitOffsets([
    { topic, partition, offset: (Number(offset) + 1).toString() },
  ]);
}</code></pre>
<p>자동 조정을 해제하려면 <code>run</code> 구성에서 <code>autoCommit: false</code>을 설정하십시오. 다음과 같습니다.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    },
    run: {
      autoCommit: false
    }
  }
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    },
    run: {
      autoCommit: false
    }
  }
});</code></pre>
<h2 id="instance-status-updates">Instance 상태 업데이트</h2>
<p>연결 및 underlying 드라이버 인스턴스의 상태에 실시간 업데이트를 얻으려면 <code>status</code> 스트림에 가입하십시오. 이 스트림은 선택된 드라이버에 <code>status</code> 업데이트를 제공합니다. 카프카 드라이버의 경우 <code>status</code> 스트림은 <code>connected</code>, <code>disconnected</code>, <code>rebalancing</code>, <code>crashed</code> 및 <code>stopped</code> 이벤트를 방출합니다.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: KafkaStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><code>KafkaStatus</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>마찬가지로 서버 <code>status</code> 스트림에 가입하여 서버의 <code>status</code>에 대한 알림을받을 수 있습니다.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: KafkaStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="underlying-producer-and-consumer">Underlying 생산자와 소비자</h2>
<p>더 고급 사용 사례를 위해서는, 아래에서 생산자와 소비자 인스턴스에 액세스해야 할 수도 있습니다. 예를 들어, 연결을 수동으로 닫거나 드라이버 별 방법을 사용하려면. 대부분의 경우, 그러나, 당신은 드라이버에 직접 액세스 할 필요가 없습니다.</p>
<p>이렇게하려면 <code>producer</code>과 <code>consumer</code> 속성을 <code>ClientKafkaProxy</code> 인스턴스에 노출합니다.</p>
<pre data-lang="typescript"><code>const producer = this.client.producer;
const consumer = this.client.consumer;</code></pre>
<h2 id="observability">관측 가능성 개요</h2>
<p>3개의 서비스 다운스트림이 로그에서 따를 수 없는 메시지입니다. <a href="https://www.observe.nestjs.com/?ref=docs-kafka">NestJS Observe</a>를 통해, 각 서비스에서 설치된 우리의 공식 관찰성 플랫폼은 <code>@MessagePattern()</code>과 <code>@EventPattern()</code> 핸들러가 자동으로 기기되고 <code>@nestjs/microservices</code> 12.3.3에서 각 레코드에 추적 ID가 제공될 때마다 <code>ClientKafka</code>가 프로바이더로 등록됩니다 (예를 들어 <code>ClientsModule</code>). 생산자의 요청과 소비자의 핸들러 토지는 한 폭포에, 쿼리와 각 측면을 호출, 그리고 어떤 tracing 코드 하나. 분산된 추적을 참조하십시오. <a href="#/observability/distributed-tracing#tcp-redis-nats-and-other-microservice-transports">↗ 분산 추적</a></p>
<figure><img alt="Trace correlation across services" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/service-flow.webp"/></figure>`,
  en: `<p><a href="https://kafka.apache.org/">Kafka</a> is an open source, distributed streaming platform with three key capabilities:</p>
<ul>
<li>Publish and subscribe to streams of records, similar to a message queue or enterprise messaging system.</li>
<li>Store streams of records in a fault-tolerant durable way.</li>
<li>Process streams of records as they occur.</li>
</ul>
<p>The Kafka project aims to provide a unified, high-throughput, low-latency platform for handling real-time data feeds. It integrates with Apache Storm and Spark for real-time streaming data analysis.</p>
<h2 id="installation">Installation</h2>
<p>To start building Kafka-based microservices, first install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save kafkajs</code></pre>
<h2 id="overview">Overview</h2>
<p>As with other Nest microservice transport layer implementations, you select the Kafka transporter using the <code>transport</code> property of the options object passed to the <code>createMicroservice()</code> method, along with an optional <code>options</code> property, as shown below:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    }
  }
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    }
  }
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Transport</code> enum is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="options">Options</h2>
<p>The <code>options</code> property is specific to the chosen transporter. The <strong>Kafka</strong> transporter exposes the following properties.</p>
<table>
<tr>
<td><code>client</code></td>
<td>Client configuration options (see the
      <a href="https://kafka.js.org/docs/configuration" rel="nofollow" target="_blank">KafkaJS client configuration</a>)</td>
</tr>
<tr>
<td><code>consumer</code></td>
<td>Consumer configuration options (see the
      <a href="https://kafka.js.org/docs/consuming#a-name-options-a-options" rel="nofollow" target="_blank">KafkaJS consumer options</a>)</td>
</tr>
<tr>
<td><code>run</code></td>
<td>Options passed to the consumer's <code>run()</code> method (see
      <a href="https://kafka.js.org/docs/consuming" rel="nofollow" target="_blank">KafkaJS consuming messages</a>)</td>
</tr>
<tr>
<td><code>subscribe</code></td>
<td>Options passed to the consumer's <code>subscribe()</code> method, except <code>topics</code>, which Nest derives from the registered patterns (see
      <a href="https://kafka.js.org/docs/consuming#frombeginning" rel="nofollow" target="_blank">KafkaJS fromBeginning</a>)</td>
</tr>
<tr>
<td><code>producer</code></td>
<td>Producer configuration options (see the
      <a href="https://kafka.js.org/docs/producing#options" rel="nofollow" target="_blank">KafkaJS producer options</a>)</td>
</tr>
<tr>
<td><code>send</code></td>
<td>Options passed to the producer's <code>send()</code> method, except <code>topic</code> and <code>messages</code> (see the
      <a href="https://kafka.js.org/docs/producing#options" rel="nofollow" target="_blank">KafkaJS producing messages</a>)</td>
</tr>
<tr>
<td><code>parser</code></td>
<td>Options of the parser that decodes incoming messages: <code>keepBinary</code> passes message values to handlers as buffers instead of decoding them (<code>boolean</code>), and <code>maxMessageSize</code> is the size in bytes, after decompression, above which a message is skipped instead of decoded. Defaults to <code>16777216</code> (16 MiB) (<code>number</code>)</td>
</tr>
<tr>
<td><code>producerOnlyMode</code></td>
<td>Client only. Skips consumer group registration so the client acts only as a producer (<code>boolean</code>)</td>
</tr>
<tr>
<td><code>postfixId</code></td>
<td>Suffix appended to the <code>clientId</code> and <code>groupId</code> values. Defaults to <code>'-server'</code> on the server and <code>'-client'</code> on the client (<code>string</code>)</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>Server only. Longest time in milliseconds that closing the server waits, after its consumer has stopped, for the replies still being sent before it disconnects its producer. Set to <code>0</code> to disconnect it at once. Defaults to <code>10000</code> (<code>number</code>)</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> The consumer stops only once the event handlers that are running have completed and each request being handled has produced its first reply; <code>gracePeriod</code> does not limit that wait. A request handler that returns a stream which never completes then takes the whole <code>gracePeriod</code>.</p>
</blockquote>
<h2 id="client">Client</h2>
<p>Kafka differs slightly from other microservice transporters: instead of the <code>ClientProxy</code> type, you use <code>ClientKafkaProxy</code>.</p>
<p>As with other microservice transporters, you have <a href="#/microservices/basics#client-producer-class">several options</a> for creating a <code>ClientKafkaProxy</code> instance.</p>
<p>One option is the <code>ClientsModule</code>. Import it and use its <code>register()</code> method to pass an options object with the same properties shown above for the <code>createMicroservice()</code> method, plus a <code>name</code> property used as the injection token. See the <a href="#/microservices/basics#client-producer-class">client section of the microservices overview</a> to learn more about <code>ClientsModule</code>.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'HERO_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'hero',
            brokers: ['localhost:9092'],
          },
          consumer: {
            groupId: 'hero-consumer'
          }
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p>You can also create a client with <code>ClientProxyFactory</code> or the <code>@Client()</code> decorator, both described in the <a href="#/microservices/basics#client-producer-class">microservices overview</a>.</p>
<p>Use the <code>@Client()</code> decorator as follows:</p>
<pre data-lang="typescript"><code>@Client({
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'hero',
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'hero-consumer'
    }
  }
})
client: ClientKafkaProxy;</code></pre>
<h2 id="message-pattern">Message pattern</h2>
<p>The Kafka microservice message pattern uses two topics for the request and reply channels. The <code>ClientKafkaProxy.send()</code> method sends messages with a <a href="https://www.enterpriseintegrationpatterns.com/patterns/messaging/ReturnAddress.html">return address</a> by associating a <a href="https://www.enterpriseintegrationpatterns.com/patterns/messaging/CorrelationIdentifier.html">correlation id</a>, reply topic, and reply partition with the request message. This requires the <code>ClientKafkaProxy</code> instance to be subscribed to the reply topic and assigned to at least one partition before sending a message.</p>
<p>As a result, you need at least one reply topic partition for every running Nest application. For example, if you run 4 Nest applications but the reply topic has only 3 partitions, 1 of the Nest applications will fail when it tries to send a message.</p>
<p>When new <code>ClientKafkaProxy</code> instances launch, they join the consumer group and subscribe to their respective topics. This triggers a rebalance of the topic partitions assigned to the consumers in the group.</p>
<p>Normally, topic partitions are assigned using the round-robin assigner, which assigns topic partitions to a collection of consumers sorted by consumer names that are randomly set on application launch. However, when a new consumer joins the consumer group, it can be positioned anywhere within that collection. Pre-existing consumers positioned after the new consumer can then be assigned different partitions, and those consumers lose the response messages of requests sent before the rebalance.</p>
<p>To prevent <code>ClientKafkaProxy</code> consumers from losing response messages, Nest uses a built-in custom partition assigner. During a rebalance, it lets each existing consumer keep the reply partition it was previously assigned, and distributes the remaining partitions among the other consumers.</p>
<h2 id="regular-expression-patterns">Regular expression patterns</h2>
<p>KafkaJS supports subscribing to topics by regular expression. Starting with NestJS v12, you can pass a <code>RegExp</code> directly to <code>@MessagePattern()</code> or <code>@EventPattern()</code>. Nest preserves the pattern, forwards it to the KafkaJS <code>subscribe()</code> call, and falls back to regular expression matching when resolving a handler for an incoming topic.</p>
<pre data-lang="typescript"><code>@EventPattern(/^hero\\..+$/)
handleHeroEvents(@Payload() data: any, @Ctx() context: KafkaContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@EventPattern(/^hero\\..+$/)
handleHeroEvents(data, context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<p>This subscribes the handler to every topic matching the expression (<code>hero.kill.dragon</code>, <code>hero.rescue.villager</code>, and so on) without registering each one explicitly. Use <code>context.getTopic()</code> to find out which topic delivered the message.</p>
<blockquote>
<p><strong>Hint</strong> Regular expression patterns are a Kafka-specific capability; other transporters continue to match patterns by exact value. Nest resets <code>lastIndex</code> before matching, so global (<code>/g</code>) and sticky (<code>/y</code>) expressions do not produce stateful misses.</p>
</blockquote>
<h2 id="message-response-subscription">Message response subscription</h2>
<blockquote>
<p><strong>Note</strong> This section is relevant only if you use the <a href="#/microservices/basics#request-response">request-response</a> message style (the <code>@MessagePattern()</code> decorator and the <code>ClientKafkaProxy.send()</code> method). Subscribing to the response topic is not necessary for <a href="#/microservices/basics#event-based">event-based</a> communication (the <code>@EventPattern()</code> decorator and the <code>ClientKafkaProxy.emit()</code> method).</p>
</blockquote>
<p><code>ClientKafkaProxy</code> provides the <code>subscribeToResponseOf()</code> method, which takes a request's topic name as an argument and adds the derived reply topic name to a collection of reply topics. This method is required when implementing the message pattern.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>onModuleInit() {
  this.client.subscribeToResponseOf('hero.kill.dragon');
}</code></pre>
<p>If the <code>ClientKafkaProxy</code> instance is created asynchronously, call the <code>subscribeToResponseOf()</code> method before calling the <code>connect()</code> method.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>async onModuleInit() {
  this.client.subscribeToResponseOf('hero.kill.dragon');
  await this.client.connect();
}</code></pre>
<h2 id="incoming">Incoming</h2>
<p>Nest receives incoming Kafka messages as objects with <code>key</code>, <code>value</code>, and <code>headers</code> properties whose values are of type <code>Buffer</code>. Nest parses these values by converting the buffers into strings. If a string is "object-like" (i.e., it starts with a curly brace or a square bracket), Nest attempts to parse it as JSON, except for the <code>kafka_correlationId</code>, <code>kafka_replyTopic</code> and <code>kafka_replyPartition</code> headers it routes replies with, which are always kept as strings. The <code>value</code> is then passed to the associated handler.</p>
<p>Nest does not decode a message larger than 16 MiB after decompression, counting its key, its headers and, unless <code>parser.keepBinary</code> is set, its value. It logs and skips the message, so that its offset is committed, and a <code>ClientKafkaProxy</code> fails the request that such a reply answers. To change the limit, set the <code>parser.maxMessageSize</code> option. A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default.</p>
<p>Nest doesn't answer a request whose <code>kafka_correlationId</code> header is longer than 256 characters. It logs an error and drops the message, so that its offset is committed.</p>
<h2 id="outgoing">Outgoing</h2>
<p>Nest serializes outgoing Kafka messages before publishing events or sending messages. Serialization applies to the arguments passed to the <code>ClientKafkaProxy</code> <code>emit()</code> and <code>send()</code> methods, and to the values returned from a <code>@MessagePattern()</code> method. It "stringifies" values that are not strings or buffers by using <code>JSON.stringify()</code> or the <code>toString()</code> prototype method.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @MessagePattern('hero.kill.dragon')
  killDragon(@Payload() message: KillDragonMessage): any {
    const dragonId = message.dragonId;
    const items = [
      { id: 1, name: 'Mythical Sword' },
      { id: 2, name: 'Key to Dungeon' },
    ];
    return items;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code> is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>You can also key outgoing messages by passing an object with the <code>key</code> and <code>value</code> properties. Keying messages is important for meeting the <a href="https://docs.confluent.io/current/ksql/docs/developer-guide/partition-data.html#co-partitioning-requirements">co-partitioning requirement</a>.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @MessagePattern('hero.kill.dragon')
  killDragon(@Payload() message: KillDragonMessage): any {
    const realm = 'Nest';
    const heroId = message.heroId;
    const dragonId = message.dragonId;

    const items = [
      { id: 1, name: 'Mythical Sword' },
      { id: 2, name: 'Key to Dungeon' },
    ];

    return {
      headers: {
        realm
      },
      key: heroId,
      value: items
    }
  }
}</code></pre>
<p>Messages passed in this format can also contain custom headers set in the <code>headers</code> property. Header values must be of type <code>string</code> or <code>Buffer</code>, and a message can carry at most 10,000 of them, an array value counting once per item. Nest does not send a message with more: <code>emit()</code> and <code>send()</code> fail, and a <code>@MessagePattern()</code> reply is logged and dropped.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @MessagePattern('hero.kill.dragon')
  killDragon(@Payload() message: KillDragonMessage): any {
    const realm = 'Nest';
    const heroId = message.heroId;
    const dragonId = message.dragonId;

    const items = [
      { id: 1, name: 'Mythical Sword' },
      { id: 2, name: 'Key to Dungeon' },
    ];

    return {
      headers: {
        kafka_nestRealm: realm
      },
      key: heroId,
      value: items
    }
  }
}</code></pre>
<h2 id="event-based">Event-based</h2>
<p>While the request-response method is ideal for exchanging messages between services, it is less suitable when your message style is event-based (which is ideal for Kafka), that is, when you want to publish events <strong>without waiting for a response</strong>. In that case, you don't want the overhead of maintaining two topics that request-response requires.</p>
<p>See <a href="#/microservices/basics#event-based">Overview: Event-based</a> and <a href="#/microservices/basics#publishing-events">Overview: Publishing events</a> to learn more.</p>
<h2 id="context">Context</h2>
<p>In more complex scenarios, you may need additional information about the incoming request. When using the Kafka transporter, you can access the <code>KafkaContext</code> object.</p>
<pre data-lang="typescript"><code>@MessagePattern('hero.kill.dragon')
killDragon(@Payload() message: KillDragonMessage, @Ctx() context: KafkaContext) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('hero.kill.dragon')
killDragon(message, context) {
  console.log(\`Topic: \${context.getTopic()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> and <code>KafkaContext</code> are imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>To access the original Kafka <code>IncomingMessage</code> object, use the <code>getMessage()</code> method of the <code>KafkaContext</code> object, as follows:</p>
<pre data-lang="typescript"><code>@MessagePattern('hero.kill.dragon')
killDragon(@Payload() message: KillDragonMessage, @Ctx() context: KafkaContext) {
  const originalMessage = context.getMessage();
  const partition = context.getPartition();
  const { headers, timestamp } = originalMessage;
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('hero.kill.dragon')
killDragon(message, context) {
  const originalMessage = context.getMessage();
  const partition = context.getPartition();
  const { headers, timestamp } = originalMessage;
}</code></pre>
<p>The <code>IncomingMessage</code> object fulfills the following interface:</p>
<pre data-lang="typescript"><code>interface IncomingMessage {
  topic: string;
  partition: number;
  timestamp: string;
  size: number;
  attributes: number;
  offset: string;
  key: any;
  value: any;
  headers: Record&lt;string, any&gt;;
}</code></pre>
<p>If your handler takes a long time to process each message, consider using the <code>heartbeat</code> callback. To retrieve the <code>heartbeat</code> function, use the <code>getHeartbeat()</code> method of the <code>KafkaContext</code>, as follows:</p>
<pre data-lang="typescript"><code>@MessagePattern('hero.kill.dragon')
async killDragon(@Payload() message: KillDragonMessage, @Ctx() context: KafkaContext) {
  const heartbeat = context.getHeartbeat();

  // Do some slow processing
  await doWorkPart1();

  // Send heartbeat to not exceed the sessionTimeout
  await heartbeat();

  // Do some slow processing again
  await doWorkPart2();
}</code></pre>
<h2 id="naming-conventions">Naming conventions</h2>
<p>The Kafka microservice components append a description of their role to the <code>client.clientId</code> and <code>consumer.groupId</code> options to prevent collisions between Nest microservice client and server components. By default, the <code>ClientKafkaProxy</code> components append <code>-client</code> and the <code>ServerKafka</code> components append <code>-server</code> to both options. The comments below show how the provided values are transformed.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'hero', // hero-server
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'hero-consumer' // hero-consumer-server
    },
  }
});</code></pre>
<p>And for the client:</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Client({
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'hero', // hero-client
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'hero-consumer' // hero-consumer-client
    }
  }
})
client: ClientKafkaProxy;</code></pre>
<blockquote>
<p><strong>Hint</strong> To change the appended suffix, set the <code>postfixId</code> option. For further customization of the client and consumer naming conventions, extend the <code>ClientKafka</code> and <code>ServerKafka</code> classes in your own custom provider and override the constructor.</p>
</blockquote>
<p>Because the Kafka microservice message pattern uses two topics for the request and reply channels, the reply pattern is derived from the request topic. By default, the name of the reply topic is the request topic name with <code>.reply</code> appended.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>onModuleInit() {
  this.client.subscribeToResponseOf('hero.get'); // hero.get.reply
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To customize the reply topic naming convention, extend the <code>ClientKafka</code> class in your own custom provider and override the <code>getResponsePatternName()</code> method.</p>
</blockquote>
<h2 id="retriable-exceptions">Retriable exceptions</h2>
<p>As with other transporters, unhandled exceptions are automatically converted to a "user-friendly" format. However, in some edge cases you might want to bypass this mechanism and let the <code>kafkajs</code> driver consume exceptions instead. Throwing an exception while processing a message instructs <code>kafkajs</code> to <strong>retry</strong> it (redeliver it), which means that even though the message (or event) handler was triggered, the offset won't be committed to Kafka.</p>
<blockquote>
<p><strong>Warning</strong> For event handlers (event-based communication), all unhandled exceptions are considered <strong>retriable exceptions</strong> by default.</p>
</blockquote>
<p>For message handlers, use the dedicated <code>KafkaRetriableException</code> class, as follows:</p>
<pre data-lang="typescript"><code>throw new KafkaRetriableException('...');</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>KafkaRetriableException</code> class is exported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Nest handles a message as a request only when it carries the <code>kafka_correlationId</code> and <code>kafka_replyTopic</code> headers that <code>ClientKafkaProxy.send()</code> adds. Any other message, such as one written by a producer other than Nest, is handled as an event, even when it reaches a <code>@MessagePattern()</code> handler: its unhandled exceptions are retriable, and the next message of the partition is only processed once the stream the handler returns completes. For topics that other producers write to, make sure message handlers return streams that complete, and handle the messages they cannot process instead of throwing, unless these should be redelivered.</p>
</blockquote>
<h2 id="custom-exception-handling">Custom exception handling</h2>
<p>Along with the default error handling mechanisms, you can create a custom exception filter for Kafka events to manage retry logic. For example, the filter below skips a problematic event after a configurable number of retries:</p>
<pre data-lang="typescript"><code>import { Catch, ArgumentsHost, ExceptionFilter, Logger } from '@nestjs/common';
import { KafkaContext } from '@nestjs/microservices';
import type { Producer } from 'kafkajs';

@Catch()
export class KafkaMaxRetryExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(KafkaMaxRetryExceptionFilter.name);

  constructor(
    private readonly producer: Producer,
    private readonly maxRetries: number,
    // Optional custom function executed when max retries are exceeded
    private readonly skipHandler?: (message: any) =&gt; Promise&lt;void&gt;,
  ) {}

  async catch(exception: unknown, host: ArgumentsHost) {
    const kafkaContext = host.switchToRpc().getContext&lt;KafkaContext&gt;();
    const message = kafkaContext.getMessage();
    const currentRetryCount = this.getRetryCountFromContext(kafkaContext);

    if (currentRetryCount &gt;= this.maxRetries) {
      this.logger.warn(
        \`Max retries (\${
          this.maxRetries
        }) exceeded for message: \${JSON.stringify(message)}\`,
      );

      if (this.skipHandler) {
        try {
          await this.skipHandler(message);
        } catch (err) {
          this.logger.error('Error in skipHandler:', err);
        }
      }

      try {
        await this.commitOffset(kafkaContext);
      } catch (commitError) {
        this.logger.error('Failed to commit offset:', commitError);
      }
      return; // Stop propagating the exception
    }

    // Republish the message to the same topic with incremented retry count
    try {
      await this.republishWithRetry(kafkaContext, currentRetryCount + 1);
      await this.commitOffset(kafkaContext);
    } catch (republishError) {
      this.logger.error(
        'Failed to republish message for retry:',
        republishError,
      );
      // Rethrow so that KafkaJS retries the message
      throw exception;
    }
  }

  private getRetryCountFromContext(context: KafkaContext): number {
    const headers = context.getMessage().headers || {};
    const retryHeader = headers['retry-count'];
    if (!retryHeader) {
      return 0;
    }
    // Header values are Buffers, so convert to string first
    const value = Buffer.isBuffer(retryHeader)
      ? retryHeader.toString()
      : String(retryHeader);
    return parseInt(value, 10) || 0;
  }

  private async republishWithRetry(
    context: KafkaContext,
    retryCount: number,
  ): Promise&lt;void&gt; {
    const topic = context.getTopic();
    const message = context.getMessage();
    // getMessage() returns the message as Nest parsed it: a key, value or
    // header that reads as JSON is an object there, and kafkajs sends only
    // strings and Buffers, so turn those back into JSON
    const toKafka = (value: unknown): string | Buffer | null =&gt;
      value == null
        ? null
        : typeof value === 'string' || Buffer.isBuffer(value)
          ? value
          : JSON.stringify(value);
    const headers = Object.fromEntries(
      Object.entries(message.headers ?? {}).map(([name, value]) =&gt; [
        name,
        // A header that is repeated is an array of its values
        Array.isArray(value) ? value.map(toKafka) : toKafka(value),
      ]),
    );

    await this.producer.send({
      topic,
      messages: [
        {
          key: toKafka(message.key),
          value: toKafka(message.value),
          headers: {
            ...headers,
            'retry-count': retryCount.toString(),
          },
        },
      ],
    });
  }

  private async commitOffset(context: KafkaContext): Promise&lt;void&gt; {
    const consumer = context.getConsumer();
    if (!consumer) {
      throw new Error('Consumer instance is not available from KafkaContext.');
    }

    const topic = context.getTopic();
    const partition = context.getPartition();
    const message = context.getMessage();
    const offset = message.offset;

    if (!topic || partition === undefined || offset === undefined) {
      throw new Error(
        'Incomplete Kafka message context for committing offset.',
      );
    }

    await consumer.commitOffsets([
      {
        topic,
        partition,
        // When committing an offset, commit the next number (i.e., current offset + 1)
        offset: (Number(offset) + 1).toString(),
      },
    ]);
  }
}</code></pre>
<p>This filter retries processing a Kafka event up to a configurable number of times. When an exception occurs, it republishes the message to the same topic with an incremented <code>retry-count</code> header, then commits the current offset. Once the maximum number of retries is reached, it calls the custom <code>skipHandler</code> (if provided) and commits the offset, skipping the problematic event. This allows subsequent events to be processed without interruption.</p>
<p>You can register this filter globally or at the controller level. It requires a Kafka producer instance:</p>
<pre data-lang='typescript title="kafka-retry.filter.ts"'><code>import { Inject, Injectable } from '@nestjs/common';
import type { Producer } from 'kafkajs';

@Injectable()
export class AppKafkaRetryFilter extends KafkaMaxRetryExceptionFilter {
  constructor(@Inject('KAFKA_PRODUCER') producer: Producer) {
    super(producer, 5); // maxRetries = 5
  }
}</code></pre>
<pre data-lang='javascript title="kafka-retry.filter.js"'><code>import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AppKafkaRetryFilter extends KafkaMaxRetryExceptionFilter {
  constructor(@Inject('KAFKA_PRODUCER') producer) {
    super(producer, 5); // maxRetries = 5
  }
}</code></pre>
<pre data-lang='typescript title="my-event.handler.ts"'><code>@Controller()
@UseFilters(AppKafkaRetryFilter)
export class MyEventHandler {
  @EventPattern('your-topic')
  async handleEvent(@Payload() data: any, @Ctx() context: KafkaContext) {
    // Your event processing logic...
  }
}</code></pre>
<pre data-lang='javascript title="my-event.handler.js"'><code>@Controller()
@UseFilters(AppKafkaRetryFilter)
export class MyEventHandler {
  @Bind(Payload(), Ctx())
  @EventPattern('your-topic')
  async handleEvent(data, context) {
    // Your event processing logic...
  }
}</code></pre>
<p>Make sure to provide the Kafka producer in your module:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Kafka } from 'kafkajs';

@Module({
  providers: [
    AppKafkaRetryFilter,
    {
      provide: 'KAFKA_PRODUCER',
      useFactory: async () =&gt; {
        const kafka = new Kafka({ brokers: ['localhost:9092'] });
        const producer = kafka.producer();
        await producer.connect();
        return producer;
      },
    },
  ],
})
export class AppModule {}</code></pre>
<h2 id="commit-offsets">Commit offsets</h2>
<p>Committing offsets is essential when working with Kafka. By default, messages are committed automatically after a specific time (see the <a href="https://kafka.js.org/docs/consuming#autocommit">KafkaJS autocommit documentation</a>). <code>KafkaContext</code> gives you access to the active consumer for committing offsets manually. The consumer is the KafkaJS consumer and works like the <a href="https://kafka.js.org/docs/consuming#manual-committing">native KafkaJS implementation</a>.</p>
<pre data-lang="typescript"><code>@EventPattern('user.created')
async handleUserCreated(@Payload() data: IncomingMessage, @Ctx() context: KafkaContext) {
  // business logic

  const { offset } = context.getMessage();
  const partition = context.getPartition();
  const topic = context.getTopic();
  const consumer = context.getConsumer();
  // Commit the next offset to consume (i.e., current offset + 1)
  await consumer.commitOffsets([
    { topic, partition, offset: (Number(offset) + 1).toString() },
  ]);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@EventPattern('user.created')
async handleUserCreated(data, context) {
  // business logic

  const { offset } = context.getMessage();
  const partition = context.getPartition();
  const topic = context.getTopic();
  const consumer = context.getConsumer();
  // Commit the next offset to consume (i.e., current offset + 1)
  await consumer.commitOffsets([
    { topic, partition, offset: (Number(offset) + 1).toString() },
  ]);
}</code></pre>
<p>To disable auto-committing, set <code>autoCommit: false</code> in the <code>run</code> configuration, as follows:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    },
    run: {
      autoCommit: false
    }
  }
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    },
    run: {
      autoCommit: false
    }
  }
});</code></pre>
<h2 id="instance-status-updates">Instance status updates</h2>
<p>To get real-time updates on the connection and the state of the underlying driver instance, subscribe to the <code>status</code> stream. This stream provides status updates specific to the chosen driver. For the Kafka driver, the <code>status</code> stream emits <code>connected</code>, <code>disconnected</code>, <code>rebalancing</code>, <code>crashed</code>, and <code>stopped</code> events.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: KafkaStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>KafkaStatus</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Similarly, you can subscribe to the server's <code>status</code> stream to receive notifications about the server's status:</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: KafkaStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="underlying-producer-and-consumer">Underlying producer and consumer</h2>
<p>For more advanced use cases, you may need to access the underlying producer and consumer instances, for example, to close the connection manually or to use driver-specific methods. In most cases, however, you <strong>shouldn't need</strong> to access the driver directly.</p>
<p>To do so, use the <code>producer</code> and <code>consumer</code> properties exposed by the <code>ClientKafkaProxy</code> instance.</p>
<pre data-lang="typescript"><code>const producer = this.client.producer;
const consumer = this.client.consumer;</code></pre>
<h2 id="observability">Observability</h2>
<p>A message that fails three services downstream is hard to follow from logs. With <a href="https://www.observe.nestjs.com/?ref=docs-kafka" title="NestJS Observe">NestJS Observe</a>, our official observability platform, installed in each service, <code>@MessagePattern()</code> and <code>@EventPattern()</code> handlers are instrumented automatically, and from <code>@nestjs/microservices</code> 12.3.3 the trace id travels on each record as a header whenever the producer's <code>ClientKafka</code> is registered as a provider (for example, with <code>ClientsModule</code>). The producer's request and the consumer's handler land in one waterfall, with the queries and calls each side made, and no tracing code in either. See <a href="#/observability/distributed-tracing#tcp-redis-nats-and-other-microservice-transports">Distributed tracing</a>.</p>
<figure><img alt="Trace correlation across services" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/service-flow.webp"/></figure>`
})
