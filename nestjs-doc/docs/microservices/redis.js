registerDocument("/microservices/redis", {
  ko: `<p><a href="https://redis.io/">Redis</a> 운송업자는 출판/보통 메시징 패러다임을 구현하고 Redis의 <a href="https://redis.io/topics/pubsub">Pub/Sub</a> 기능을 사용합니다. 게시된 메시지는 채널에 분류되며, 게시자가 누구의 가입자 (모든 경우)가 받게됩니다. 각 microservice는 수로에 가입할 수 있으며, 단일 메시지는 여러 가입자에 의해 수신 될 수 있습니다. 채널을 통해 교환 된 메시지는 화재 및 잊어 : 메시지가 게시되고 가입자가 그것에 관심이 없으면 메시지가 제거되고 복구되지 않습니다. 결과적으로 메시지나 이벤트가 적어도 하나의 서비스에 의해 처리된다는 보증이 없습니다.</p>
<figure><img alt="Redis" class="illustrative-image" loading="lazy" src="assets/Redis_1.png"/></figure>
<h2 id="installation">설치</h2>
<p>Redis 기반 microservices를 구축하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save ioredis</code></pre>
<h2 id="overview">개요</h2>
<p>Redis 운송업자를 사용하려면 다음 옵션 객체를 <code>createMicroservice()</code> 메소드에 전달하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.REDIS,
  options: {
    host: 'localhost',
    port: 6379,
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.REDIS,
  options: {
    host: 'localhost',
    port: 6379,
  },
});</code></pre>
<blockquote>
<p><code>Transport</code> enum은 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="options">옵션</h2>
<p><code>options</code> 속성은 선택한 운송업자에 따라 다릅니다. <strong>Redis</strong> 운송업자는 아래에 설명된 속성을 노출합니다.</p>
<table>
<tr>
<td><code>host</code></td>
<td>연결 hostname</td>
</tr>
<tr>
<td><code>port</code></td>
<td>연결 포트</td>
</tr>
<tr>
<td><code>retryAttempts</code></td>
<td>연결 (기본: <code>0</code>, i.e., retries)를 재기하는 시간의 수</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>연결 재시 시도 (ms) 사이 지연 (기본값: <code>5000</code>)</td>
</tr>
<tr>
<td><code>wildcards</code></td>
<td>Redis wildcard 구독을 활성화 하려면, 후드 아래에 <code>psubscribe</code>/<code>pmessage</code>를 사용하도록 수송기 지시 (기본값: <code>false</code>)</td>
</tr>
<tr>
<td><code>maxWildcardChannelLength</code></td>
<td><code>wildcards</code>로, 와일드카드 패턴에 매칭한 채널의 최대 길이(자)가 공개될 수 있습니다. 더 긴 채널에 요청은 응답되지 않으며 오류가 기록됩니다. <code>NaN</code>는 <code>Number()</code>가 설정되지 않는 환경 변수를 만들고, 기본값을 가져옵니다. <code>0</code>로 설정하여 비활성화합니다 (기본값: <code>1024</code>).</td>
</tr>
<tr>
<td><code>maxMessageSize</code></td>
<td>메시지의 최대 크기, 문자 (<code>returnBuffers</code>) 클라이언트에 대한 바이트. 서버 로그와 더 큰 메시지를 건너, 클라이언트는 더 큰 응답을 삭제, 그래서 요청은 단지 그것을 밖으로 시간 때 실패. <code>Infinity</code>로 설정하여 한계를 들으십시오. 필요 NestJS v12.7 이상 (기본값: <code>16777216</code>, i.e., 16 MiB)</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>우아한 폐쇄를 가능하게 합니다. 활성화되면 서버는 채널에서 첫 번째 취소를 취소하고 연결 (기본값: <code>false</code>)을 닫기 전에 처리되는 요청 및 이벤트를 기다립니다.</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td><code>gracefulShutdown</code>이 활성화 될 때 처리되는 요청 및 이벤트를 기다리는 가장 긴 시간 (MS) (기본값: <code>10000</code>)</td>
</tr>
<tr>
<td><code>returnBuffers</code></td>
<td>클라이언트만. <code>message</code> 대신 ioredis의 <code>messageBuffer</code> 이벤트에 들어봤는데, 비 JSON는 <code>Buffer</code> 인스턴스로 deserializer에 도달합니다. (이진 응답을 참조하십시오. 기본값: <code>false</code>) <a href="#/microservices/redis#binary-responses">↗ binary responses</a></td>
</tr>
</table>
<p>운송업자는 또한 공식 <a href="https://redis.github.io/ioredis/index.html#RedisOptions">ioredis</a> 클라이언트의 모든 특성을 지원합니다.</p>
<blockquote>
<p><strong>Hint</strong> A 핸들러는 결코 완료되지 않는 스트림을 반환하는 것은 여전히 처리되고, 그래서 서버를 닫고 전체 <code>gracePeriod</code>을 걸립니다.</p>
</blockquote>
<h2 id="client">클라이언트</h2>
<p>다른 microservice 운송업자와 마찬가지로 Redis <code>ClientProxy</code> 인스턴스를 만들기위한 몇 가지 옵션이 있습니다. <a href="#/microservices/basics#client-producer-class">↗ several options</a></p>
<p>인스턴스를 만드는 방법은 <code>ClientsModule</code>을 사용한다. <code>register()</code> 메소드를 사용하여 <code>createMicroservice()</code> 메소드를 위와 같은 속성을 통과하고 <code>name</code> 속성을 사용하여 주입 토큰으로 사용할 수 있습니다. 개요의 클라이언트 섹션에서 <code>ClientsModule</code>에 대해 더 읽어보십시오. <a href="#/microservices/basics#client-producer-class">↗ client section of the overview</a></p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: 'localhost',
          port: 6379,
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p><code>ClientProxyFactory</code> 또는 <code>@Client()</code> 데코레이터를 클라이언트를 만들 수도 있습니다. 둘 다 개요의 클라이언트 섹션에 설명됩니다. <a href="#/microservices/basics#client-producer-class">↗ client section of the overview</a></p>
<h2 id="binary-responses">바이너리 응답</h2>
<p>UTF-8 디코딩 없이 Redis 클라이언트에 비 JSON 바이너리를 수신하려면, set <code>returnBuffers: true</code> 이며, 매 버퍼를 일치 패킷 ID로 <code>IncomingResponse</code>로 디코딩하는 사용자 정의 <code>deserializer</code>를 제공합니다. 아래 예는 응답자가 <code>&lt;id&gt;:&lt;payload&gt;</code> 의 <code>&lt;pattern&gt;.reply</code> 채널을 게시합니다.</p>
<pre data-lang="typescript"><code>import { Deserializer, IncomingResponse } from '@nestjs/microservices';

class BinaryDeserializer implements Deserializer&lt;
  Buffer | IncomingResponse,
  IncomingResponse
&gt; {
  deserialize(value: Buffer | IncomingResponse): IncomingResponse {
    if (!Buffer.isBuffer(value)) {
      return value;
    }
    const separatorIndex = value.indexOf(':');
    if (separatorIndex === -1) {
      throw new Error('Invalid binary reply frame');
    }
    return {
      id: value.subarray(0, separatorIndex).toString(),
      isDisposed: true, // marks the single reply as complete
      err: null,
      response: value.subarray(separatorIndex + 1),
    };
  }
}</code></pre>
<p><code>returnBuffers: true</code> 및 <code>deserializer: new BinaryDeserializer()</code>를 클라이언트 <code>options</code>에서 전달합니다. 클라이언트는 <code>deserialize()</code>를 호출하기 전에 각 응답에 <code>JSON.parse()</code>를 시도했지만, 유효 JSON은 비 JSON 페이로드가 <code>Buffer</code> 인스턴스로 도착하면서 파싱 된 객체로 도착합니다. 사용자 정의 <code>deserializer</code>없이, 비 JSON 버퍼는 <code>send()</code> 통화를 종료 할 수 없습니다.</p>
<h2 id="context">Context에</h2>
<p>더 복잡한 시나리오에서 수신 요청에 대한 추가 정보가 필요할 수 있습니다. Redis 운송업자와 함께 <code>RedisContext</code> 객체에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RedisContext) {
  console.log(\`Channel: \${context.getChannel()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Channel: \${context.getChannel()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> 및 <code>RedisContext</code>는 <code>@nestjs/microservices</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="wildcards">Wildcards</h2>
<p>와일드카드 지원이 가능하기 위해 <code>wildcards</code> 옵션을 <code>true</code>로 설정하십시오. 이 운송업자는 <code>psubscribe</code> 및 <code>pmessage</code>를 사용하도록 지시합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.REDIS,
  options: {
    // Other options
    wildcards: true,
  },
});</code></pre>
<p>클라이언트 인스턴스를 만들 때 <code>wildcards</code> 옵션을 전달합니다.</p>
<p>이 옵션을 활성화하면 메시지 및 이벤트 패턴에서 와일드 카드를 사용할 수 있습니다. 예를 들어 <code>notifications.</code>로 시작하는 모든 채널에 가입하려면 다음 패턴을 사용하십시오.</p>
<pre data-lang="typescript"><code>@EventPattern('notifications.*')</code></pre>
<h2 id="instance-status-updates">Instance 상태 업데이트</h2>
<p>연결 및 underlying 드라이버 인스턴스의 상태에 실시간 업데이트를 얻으려면 <code>status</code> 스트림에 가입하십시오. 이 스트림은 선택된 드라이버에 <code>status</code> 업데이트를 제공합니다. Redis 드라이버의 경우 <code>status</code> 스트림은 <code>connected</code>, <code>disconnected</code> 및 <code>reconnecting</code> 이벤트를 방출합니다.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: RedisStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><code>RedisStatus</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>마찬가지로 서버 <code>status</code> 스트림에 가입하여 서버 <code>status</code>에 대한 알림을받을 수 있습니다.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: RedisStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-redis-events">Redis 이벤트에 대한 듣기</h2>
<p>일부 경우에, 마이크로서비스로 방출 된 내부 이벤트를 듣는 것. 예를 들어 <code>error</code>이 발생했을 때 <code>error</code> 이벤트를 트리거할 수 있습니다. 이렇게하려면 <code>on()</code> 메소드를 사용합니다. Redis 운송업자는 두 개의 연결 (아래 드라이버 액세스 참조)를 사용하므로 콜백은 첫 번째 인수로 이벤트 (<code>'pub'</code> 또는 <code>'sub'</code>)를 방출 한 연결을받습니다. <a href="#/microservices/redis#underlying-driver-access">↗ underlying driver access</a></p>
<pre data-lang="typescript"><code>this.client.on('error', (client, err) =&gt; {
  console.error(client, err);
});</code></pre>
<p>마찬가지로 서버 내부 이벤트를 듣게 될 수 있습니다.</p>
<pre data-lang="typescript"><code>server.on&lt;RedisEvents&gt;('error', (client, err) =&gt; {
  console.error(client, err);
});</code></pre>
<blockquote>
<p><code>RedisEvents</code> 타입은 <code>@nestjs/microservices</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>NestJS v12.1부터 클라이언트 <code>on()</code> 메소드가 <code>close()</code>로 등록되어 있는 청취자는 새로운 <code>pub</code> 및 <code>sub</code> 연결에 연결되므로 연결이 종료된 후 다음 <code>send()</code> 또는 <code>emit()</code> 통화에 클라이언트가 생성됩니다. (<code>retryAttempts</code> 구성이 소진된 경우). 등록은 공개되지 않습니다, 그래서 각 청취자는 콜백에서 다시 한 번 또는 각 재연결 후.</p>
<h2 id="underlying-driver-access">아래 드라이버 접근</h2>
<p>더 고급 사용 사례를 위해, 당신은 예를 들어, 연결을 수동으로 닫거나 드라이버 별 방법을 사용하려면 아래 드라이버 인스턴스에 액세스해야 합니다. 대부분의 경우, 그러나, 당신은 드라이버에 직접 액세스 할 필요가 없습니다.</p>
<p>이렇게하려면 <code>unwrap()</code> 메소드를 사용하며, 언더리 드라이버 인스턴스를 반환합니다. 일반적인 유형 매개 변수는 당신이 기대하는 드라이버 인스턴스의 유형을 지정합니다.</p>
<pre data-lang="typescript"><code>const [pub, sub] =
  this.client.unwrap&lt;[import('ioredis').Redis, import('ioredis').Redis]&gt;();</code></pre>
<p>마찬가지로, 서버의 언더리닝 드라이버 인스턴스에 액세스할 수 있습니다.</p>
<pre data-lang="typescript"><code>const [pub, sub] =
  server.unwrap&lt;[import('ioredis').Redis, import('ioredis').Redis]&gt;();</code></pre>
<p>다른 운송 업체와 달리 Redis 운송업자는 두 개의 <code>ioredis</code> 인스턴스의 튜플을 반환합니다. 첫 번째는 메시지와 두 번째는 그들에 가입합니다.</p>
`,
  en: `<p>The <a href="https://redis.io/">Redis</a> transporter implements the publish/subscribe messaging paradigm and uses the <a href="https://redis.io/topics/pubsub">Pub/Sub</a> feature of Redis. Published messages are categorized in channels, without the publisher knowing which subscribers (if any) will receive them. Each microservice can subscribe to any number of channels, and a single message can be received by multiple subscribers. Messages exchanged through channels are <strong>fire-and-forget</strong>: if a message is published and no subscriber is interested in it, the message is removed and can't be recovered. As a result, there is no guarantee that a message or event is handled by at least one service.</p>
<figure><img alt="Redis" class="illustrative-image" loading="lazy" src="assets/Redis_1.png"/></figure>
<h2 id="installation">Installation</h2>
<p>To start building Redis-based microservices, first install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save ioredis</code></pre>
<h2 id="overview">Overview</h2>
<p>To use the Redis transporter, pass the following options object to the <code>createMicroservice()</code> method:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.REDIS,
  options: {
    host: 'localhost',
    port: 6379,
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.REDIS,
  options: {
    host: 'localhost',
    port: 6379,
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Transport</code> enum is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="options">Options</h2>
<p>The <code>options</code> property is specific to the chosen transporter. The <strong>Redis</strong> transporter exposes the properties described below.</p>
<table>
<tr>
<td><code>host</code></td>
<td>Connection hostname</td>
</tr>
<tr>
<td><code>port</code></td>
<td>Connection port</td>
</tr>
<tr>
<td><code>retryAttempts</code></td>
<td>Number of times to retry the connection (default: <code>0</code>, i.e., no retries)</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>Delay between connection retry attempts (ms) (default: <code>5000</code>)</td>
</tr>
<tr>
<td><code>wildcards</code></td>
<td>Enables Redis wildcard subscriptions, instructing the transporter to use <code>psubscribe</code>/<code>pmessage</code> under the hood (default: <code>false</code>)</td>
</tr>
<tr>
<td><code>maxWildcardChannelLength</code></td>
<td>With <code>wildcards</code>, the maximum length (in characters) of the channel that a request matched by a wildcard pattern may be published to. A request on a longer channel is not answered, and an error is logged. A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default. Set to <code>0</code> to disable (default: <code>1024</code>)</td>
</tr>
<tr>
<td><code>maxMessageSize</code></td>
<td>Maximum size of a message, in characters (in bytes for a client with <code>returnBuffers</code>). The server logs and skips a larger message, and the client drops a larger reply, so the request only fails when it times out. Set it to <code>Infinity</code> to lift the limit. Requires NestJS v12.7 or later (default: <code>16777216</code>, i.e., 16 MiB)</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>Enables graceful shutdown. When enabled, the server first unsubscribes from its channels, then waits for the requests and events being handled before closing its connections (default: <code>false</code>)</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>Longest time to wait for the requests and events being handled when <code>gracefulShutdown</code> is enabled (ms) (default: <code>10000</code>)</td>
</tr>
<tr>
<td><code>returnBuffers</code></td>
<td>Client only. Listens to ioredis's <code>messageBuffer</code> event instead of <code>message</code> so non-JSON replies reach the deserializer as raw <code>Buffer</code> instances (see <a href="#/microservices/redis#binary-responses">binary responses</a>; default: <code>false</code>)</td>
</tr>
</table>
<p>The transporter also supports all the properties of the official <a href="https://redis.github.io/ioredis/index.html#RedisOptions">ioredis</a> client.</p>
<blockquote>
<p><strong>Hint</strong> A handler that returns a stream which never completes is still being handled, so closing the server then takes the whole <code>gracePeriod</code>.</p>
</blockquote>
<h2 id="client">Client</h2>
<p>As with other microservice transporters, you have <a href="#/microservices/basics#client-producer-class">several options</a> for creating a Redis <code>ClientProxy</code> instance.</p>
<p>One way to create an instance is to use the <code>ClientsModule</code>. Import it and use its <code>register()</code> method to pass an options object with the same properties shown above for the <code>createMicroservice()</code> method, plus a <code>name</code> property to use as the injection token. Read more about the <code>ClientsModule</code> in the <a href="#/microservices/basics#client-producer-class">client section of the overview</a>.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: 'localhost',
          port: 6379,
        }
      },
    ]),
  ]
  ...
})</code></pre>
<p>You can also create a client with <code>ClientProxyFactory</code> or the <code>@Client()</code> decorator. Both are described in the <a href="#/microservices/basics#client-producer-class">client section of the overview</a>.</p>
<h2 id="binary-responses">Binary responses</h2>
<p>To receive non-JSON binary replies on a Redis client without UTF-8 decoding, set <code>returnBuffers: true</code> and provide a custom <code>deserializer</code> that decodes each <code>Buffer</code> into an <code>IncomingResponse</code> with the matching packet <code>id</code>. The example below assumes the responder publishes <code>&lt;id&gt;:&lt;payload&gt;</code> on the <code>&lt;pattern&gt;.reply</code> channel:</p>
<pre data-lang="typescript"><code>import { Deserializer, IncomingResponse } from '@nestjs/microservices';

class BinaryDeserializer implements Deserializer&lt;
  Buffer | IncomingResponse,
  IncomingResponse
&gt; {
  deserialize(value: Buffer | IncomingResponse): IncomingResponse {
    if (!Buffer.isBuffer(value)) {
      return value;
    }
    const separatorIndex = value.indexOf(':');
    if (separatorIndex === -1) {
      throw new Error('Invalid binary reply frame');
    }
    return {
      id: value.subarray(0, separatorIndex).toString(),
      isDisposed: true, // marks the single reply as complete
      err: null,
      response: value.subarray(separatorIndex + 1),
    };
  }
}</code></pre>
<p>Pass <code>returnBuffers: true</code> and <code>deserializer: new BinaryDeserializer()</code> in the client's <code>options</code>. The client still attempts <code>JSON.parse()</code> on each reply before calling <code>deserialize()</code>, so valid JSON replies arrive as parsed objects while non-JSON payloads arrive as raw <code>Buffer</code> instances. Without a custom <code>deserializer</code>, non-JSON buffers cannot be matched to a pending <code>send()</code> call.</p>
<h2 id="context">Context</h2>
<p>In more complex scenarios, you may need additional information about the incoming request. With the Redis transporter, you can access the <code>RedisContext</code> object.</p>
<pre data-lang="typescript"><code>@MessagePattern('notifications')
getNotifications(@Payload() data: number[], @Ctx() context: RedisContext) {
  console.log(\`Channel: \${context.getChannel()}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('notifications')
getNotifications(data, context) {
  console.log(\`Channel: \${context.getChannel()}\`);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code> and <code>RedisContext</code> are imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="wildcards">Wildcards</h2>
<p>To enable wildcard support, set the <code>wildcards</code> option to <code>true</code>. This instructs the transporter to use <code>psubscribe</code> and <code>pmessage</code> under the hood.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.REDIS,
  options: {
    // Other options
    wildcards: true,
  },
});</code></pre>
<p>Pass the <code>wildcards</code> option when creating a client instance as well.</p>
<p>With this option enabled, you can use wildcards in your message and event patterns. For example, to subscribe to all channels starting with <code>notifications.</code>, use the following pattern:</p>
<pre data-lang="typescript"><code>@EventPattern('notifications.*')</code></pre>
<h2 id="instance-status-updates">Instance status updates</h2>
<p>To get real-time updates on the connection and the state of the underlying driver instance, subscribe to the <code>status</code> stream. This stream provides status updates specific to the chosen driver. For the Redis driver, the <code>status</code> stream emits <code>connected</code>, <code>disconnected</code>, and <code>reconnecting</code> events.</p>
<pre data-lang="typescript"><code>this.client.status.subscribe((status: RedisStatus) =&gt; {
  console.log(status);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>RedisStatus</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Similarly, you can subscribe to the server's <code>status</code> stream to receive notifications about the server's status.</p>
<pre data-lang="typescript"><code>const server = app.connectMicroservice&lt;MicroserviceOptions&gt;(...);
server.status.subscribe((status: RedisStatus) =&gt; {
  console.log(status);
});</code></pre>
<h2 id="listening-to-redis-events">Listening to Redis events</h2>
<p>In some cases, you might want to listen to internal events emitted by the microservice. For example, you could listen for the <code>error</code> event to trigger additional operations when an error occurs. To do this, use the <code>on()</code> method. Because the Redis transporter uses two connections (see <a href="#/microservices/redis#underlying-driver-access">underlying driver access</a>), the callback receives the connection that emitted the event (<code>'pub'</code> or <code>'sub'</code>) as its first argument:</p>
<pre data-lang="typescript"><code>this.client.on('error', (client, err) =&gt; {
  console.error(client, err);
});</code></pre>
<p>Similarly, you can listen to the server's internal events:</p>
<pre data-lang="typescript"><code>server.on&lt;RedisEvents&gt;('error', (client, err) =&gt; {
  console.error(client, err);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>RedisEvents</code> type is imported from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>Starting with NestJS v12.1, listeners registered with the client's <code>on()</code> method stay registered until you call <code>close()</code>, so they are also attached to the new <code>pub</code> and <code>sub</code> connections the client creates on the next <code>send()</code> or <code>emit()</code> call after the connection ended (once any configured <code>retryAttempts</code> are exhausted). Registrations are not deduplicated, so register each listener once rather than again from its callback or after each reconnect.</p>
<h2 id="underlying-driver-access">Underlying driver access</h2>
<p>For more advanced use cases, you may need to access the underlying driver instance, for example, to close the connection manually or to use driver-specific methods. In most cases, however, you <strong>shouldn't need</strong> to access the driver directly.</p>
<p>To do so, use the <code>unwrap()</code> method, which returns the underlying driver instance. The generic type parameter specifies the type of driver instance you expect.</p>
<pre data-lang="typescript"><code>const [pub, sub] =
  this.client.unwrap&lt;[import('ioredis').Redis, import('ioredis').Redis]&gt;();</code></pre>
<p>Similarly, you can access the server's underlying driver instance:</p>
<pre data-lang="typescript"><code>const [pub, sub] =
  server.unwrap&lt;[import('ioredis').Redis, import('ioredis').Redis]&gt;();</code></pre>
<p>Unlike other transporters, the Redis transporter returns a tuple of two <code>ioredis</code> instances: the first one publishes messages, and the second one subscribes to them.</p>
`
})
