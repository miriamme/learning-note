registerDocument("/microservices/grpc", {
  ko: `<p><a href="https://github.com/grpc/grpc-node">gRPC</a>는 현대, 오픈 소스, 모든 환경에서 실행할 수 있는 고성능 RPC 프레임워크입니다. 그것은 데이터 센터에 서비스를 연결하고, 부하 균형, 추적, 상태 검사 및 인증에 대한 플러그 가능 지원.</p>
<p>많은 RPC 시스템처럼, gRPC는 원격으로 호출 할 수 있는 기능 (methods)의 측면에서 서비스를 정의하는 데 기반합니다. 각 방법의 경우, 매개 변수와 반환 유형 정의. 서비스, 매개 변수 및 반환 유형은 Google의 오픈 소스, 언어 중립 프로토콜 버퍼 메커니즘을 사용하여 <code>.proto</code> 파일에서 정의됩니다. <a href="https://protobuf.dev">↗ protocol buffers</a></p>
<p>GRPC 운송업자와 함께 Nest는 <code>.proto</code> 파일을 동적으로 결합하여 클라이언트와 서버를 결합하여 원격 절차가 실행하고 직렬화하고 구조화된 데이터를 자동으로 분산시킵니다.</p>
<h2 id="installation">설치</h2>
<p>gRPC 기반 마이크로서비스를 시작하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @grpc/grpc-js @grpc/proto-loader</code></pre>
<h2 id="overview">개요</h2>
<p>다른 Nest 마이크로서비스 <code>transport</code> 층 구현과 마찬가지로 <code>createMicroservice()</code> 방법로 <code>options</code> 객체의 <code>transport</code> 특성을 사용하여 gRPC 운송기를 선택합니다. 다음 예에서 우리는 영웅 서비스를 설정할 것입니다. <code>options</code> 속성은 해당 서비스에 대한 메타 데이터를 제공합니다. 속성은 아래의 <a href="#/microservices/grpc#options">옵션</a>에 설명되어 있습니다.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
  },
});</code></pre>
<blockquote>
<p>힌트 <code>join()</code> 기능은 <code>path</code> 패키지에서 가져오기되며 <code>@nestjs/microservices</code> 패키지에서 <code>Transport</code> enum입니다.</p>
</blockquote>
<p><code>nest-cli.json</code> 파일에서, <code>assets</code> 속성을 추가하여 비 TypeScript 파일을 배포하고 <code>watchAssets</code>는 모든 non-TypeScript <code>assets</code>를 볼 수 있습니다. 이 경우 <code>.proto</code> 파일을 <code>dist</code> 폴더에 복사하고 싶습니다.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "assets": ["**/*.proto"],
    "watchAssets": true
  }
}</code></pre>
<h2 id="options">옵션</h2>
<p><strong>gRPC</strong> 운송 옵션 객체는 다음과 같은 속성을 노출합니다.</p>
<table>
<tr>
<td><code>package</code></td>
<td>Protobuf <code>package</code> 이름 (<code>.proto</code> 파일에서 <code>package</code> 설정을 매칭). 또한 <code>package</code> 이름의 배열을 받아들입니다. 필수</td>
</tr>
<tr>
<td><code>protoPath</code></td>
<td><code>.proto</code> 파일 또는 경로에 대한 절대 (또는 현재 작업 디렉터리와 관계) 경로. 당신이 대신 <code>packageDefinition</code>를 전달하지 않는 한 필수</td>
</tr>
<tr>
<td><code>url</code></td>
<td>연결 URL. <code>ip address/dns name:port</code> 형식의 문자열 (예: Docker 서버의 <code>'0.0.0.0:50051'</code>)는 이 운송업자가 연결되는 주소와 포트를 정의합니다. Optional. <code>'localhost:5000'</code>에 기본값</td>
</tr>
<tr>
<td><code>protoLoader</code></td>
<td>유틸리티의 NPM 패키지 이름은 <code>.proto</code> 파일을로드합니다. 선택 사항. <code>'@grpc/proto-loader'</code>에 기본값</td>
</tr>
<tr>
<td><code>loader</code></td>
<td><code>@grpc/proto-loader</code> 옵션, <code>.proto</code> 파일이 로드되는 방법을 제어합니다. 선택 사항. 세부 사항에 대한 프로토로드 README를 참조하십시오. <a href="https://github.com/grpc/grpc-node/blob/master/packages/proto-loader/README.md">↗ proto-loader README</a></td>
</tr>
<tr>
<td><code>credentials</code></td>
<td>서버 자격 증명 (클라이언트에 의해 사용될 때 수 있는 수로 자격 증명). 선택. insecure 자격 증명에 기본값. <code>ServerCredentials</code> 참고를 보십시오 <a href="https://grpc.io/grpc/node/grpc.ServerCredentials.html">↗ ServerCredentials reference</a></td>
</tr>
<tr>
<td><code>maxPendingResponses</code></td>
<td>스트리밍 통화의 최대 응답은 클라이언트가 그들을 읽지 못하는 것을 기다릴 수 있습니다. 더 많은 것을 기다리고있는 경우, 통화는 <code>RESOURCE_EXHAUSTED</code>과 핸들러 <code>Observable</code>가 구독되지 않습니다. 핸들러가 한 곳에서 방출되는 응답은 클라이언트가 <code>from(rows)</code>로 돌아올 때, 결과가 계산되지 않습니다. 서버에서만 적용됩니다. Optional. <code>0</code>로 설정하여 비활성화합니다. <code>NaN</code>와 같은 숫자가 아닌 값은 <code>Number()</code>이 설정되지 않는 환경 변수를 만든다는 것입니다. 기본값을 가져옵니다. <code>1000</code>에 기본값</td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>우아한 폐쇄를 가능하게 합니다. 활성화되면 서버가 새로운 통화를 복용하고 진행 상황을 기다리는 것을 막을 때 <code>gracePeriod</code>을 가장 많이 사용하려면 여전히 실행을 취소하기 전에 서버가 종료됩니다. 비활성화되면 서버가 즉시 진행중인 통화를 취소합니다. 서버에서만 적용됩니다. Optional. <code>false</code>에 기본값</td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td><code>gracefulShutdown</code>이 활성화되면 진도의 통화를 기다리는 밀리 초의 가장 긴 시간. 서버는 이전의 작업을 수행 할 때 더 빨리 닫습니다. <code>0</code>로 설정하여 한 번에 전화를 취소하십시오. 서버에서만 적용됩니다. Optional. <code>10000</code>에 기본값</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> A 스트리밍 통화는 여전히 진행 중이며, <code>gracefulShutdown</code> 서버가 호출되기 전에 전체 <code>gracePeriod</code>를 갖게 됩니다.</p>
</blockquote>
<h2 id="sample-grpc-service">샘플 gRPC 서비스</h2>
<p><code>HeroesService</code>라는 샘플 gRPC 서비스를 정의하자. <code>options</code> 객체에서 <code>protoPath</code> 속성은 <code>hero.proto</code> 정의 파일에 경로를 설정합니다. <code>hero.proto</code> 파일은 프로토콜 버퍼를 사용하여 구조화됩니다. <a href="https://developers.google.com/protocol-buffers">↗ protocol buffers</a></p>
<pre data-lang="typescript"><code>// hero/hero.proto
syntax = "proto3";

package hero;

service HeroesService {
  rpc FindOne (HeroById) returns (Hero) {}
}

message HeroById {
  int32 id = 1;
}

message Hero {
  int32 id = 1;
  string name = 2;
}</code></pre>
<p><code>HeroesService</code>는 <code>FindOne()</code> 방법을 노출합니다. 이 방법은 <code>HeroById</code> 유형의 입력 인수를 기대하고 <code>Hero</code> <code>message</code> (protocol 버퍼는 <code>message</code> 요소를 사용하여 매개 변수 유형과 반환 유형 모두 정의합니다).</p>
<p>다음, 서비스를 구현합니다. 이 정의를 성취하는 핸들러를 정의하려면 아래와 같이 컨트롤러에서 <code>@GrpcMethod()</code> 데코레이터를 사용하십시오. 이 데코레이터는 gRPC 서비스 방법로 선언해야 할 메타 데이터를 제공합니다.</p>
<blockquote>
<p>이전 마이크로서비스 장에서 소개된 <code>@MessagePattern()</code> 데코레이터 (요청 사항)는 gRPC 기반 마이크로서비스와 함께 사용하지 않습니다. <code>@GrpcMethod()</code> 데코레이터는 그 자리에 걸립니다. <a href="#/microservices/basics#request-response">↗ request-response</a></p>
</blockquote>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService', 'FindOne')
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService', 'FindOne')
  findOne(data, metadata, call) {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<blockquote>
<p><code>@GrpcMethod()</code> 데코레이터는 <code>@nestjs/microservices</code> 패키지에서 가져오기되며 <code>Metadata</code> 및 <code>ServerUnaryCall</code>는 <code>@grpc/grpc-js</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>꾸러미는 두 가지 인수를 취합니다. 첫번째는 <code>hero.proto</code>에 있는 <code>HeroesService</code> 서비스 정의에 대응하는 서비스 이름 (e.g., <code>'HeroesService'</code>)입니다. 두 번째 (문자 <code>'FindOne'</code>)는 <code>HeroesService</code>에서 <code>hero.proto</code>로 정의 된 <code>FindOne()</code> rpc 메소드에 해당합니다.</p>
<p><code>findOne()</code> 핸들러 방법은 3개의 인수를 갖습니다. <code>data</code>는 호출기에서 전달되었으며, <code>metadata</code>는 gRPC 요청 <code>metadata</code>를 저장하고 <code>call</code> 객체를 <code>sendMetadata()</code>와 같은 <code>metadata</code>를 클라이언트에게 전송합니다.</p>
<p><code>@GrpcMethod()</code>의 장식 인자 모두 선택 사항입니다. 두 번째 인수 (예를 들어, <code>'FindOne'</code>)를 오른 경우, Nest는 <code>.proto</code> rpc 메소드를 사용하여 핸들러 이름을 첫 글자로 캐비티 (예를 들어 <code>findOne</code> 핸들러가 <code>FindOne</code> rpc 정의와 관련되어 있습니다)를 아래와 일치합니다.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService')
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService')
  findOne(data, metadata, call) {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<p>첫 <code>@GrpcMethod()</code> 인수를 구할 수도 있습니다. 이 경우 Nest는 핸들러가 정의된 클래스의 이름을 기준으로 <code>.proto</code> 파일에서 서비스 정의를 가진 핸들러를 연결합니다. 예를 들어, 다음 코드에서 <code>HeroesService</code> 클래스는 <code>HeroesService</code> 서비스 정의를 <code>hero.proto</code>로 처리하는 핸들러 방법을 이름 일치하기 때문에 동료.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data, metadata, call) {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<h2 id="client">클라이언트</h2>
<p>Nest 애플리케이션은 <code>.proto</code> 파일에서 정의된 gRPC 클라이언트로 작동할 수 있습니다. <code>ClientGrpc</code> 객체를 통해 원격 서비스에 액세스할 수 있으며, 여러 가지 방법으로 얻을 수 있습니다.</p>
<p>선호하는 기술은 <code>ClientsModule</code>을 가져올 것입니다. <code>register()</code> 메소드를 사용하여 <code>.proto</code> 파일에서 주입 토큰으로 정의된 서비스 패키지를 바인딩하고 서비스를 구성합니다. <code>name</code> 속성은 주입 토큰입니다. gRPC 서비스에 대한, <code>transport: Transport.GRPC</code>를 사용합니다. <code>options</code> 속성은 위의 <a href="#/microservices/grpc#options">옵션</a>에 설명 된 동일한 속성을 가진 객체입니다.</p>
<pre data-lang="typescript"><code>imports: [
  ClientsModule.register([
    {
      name: 'HERO_PACKAGE',
      transport: Transport.GRPC,
      options: {
        package: 'hero',
        protoPath: join(import.meta.dirname, 'hero/hero.proto'),
      },
    },
  ]),
];</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>register()</code> 방법은 객체의 배열을 가지고 있습니다. 여러 패키지를 등록하려면 등록 객체의 필수 목록이 제공됩니다.</p>
</blockquote>
<p>등록되면 <code>@Inject()</code>로 구성된 <code>ClientGrpc</code> 객체를 주입합니다. 그런 다음 <code>ClientGrpc</code> 객체의 <code>getService()</code> 메소드를 사용하여 서비스 인스턴스를 검색하고 아래 표시된 것과 같이 사용합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class AppService implements OnModuleInit {
  private heroesService: HeroesService;

  constructor(@Inject('HERO_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.heroesService = this.client.getService&lt;HeroesService&gt;('HeroesService');
  }

  getHero(): Observable&lt;Hero&gt; {
    return this.heroesService.findOne({ id: 1 });
  }
}</code></pre>
<blockquote>
<p>경고 gRPC 클라이언트는 <code>keepCase</code> 옵션이 프로토 타입 로더 구성 (<code>options.loader.keepCase</code> 마이크로서비스 운송업자 구성)에서 <code>true</code>로 설정되지 않는 한 이름의 underscore (<code>_</code>)를 포함 필드를 보낼 수 없습니다.</p>
</blockquote>
<p>다른 microservice 수송기와 함께 사용되는 기술에서 약간 다릅니다. <code>ClientProxy</code> 클래스 대신 <code>ClientGrpc</code> 클래스를 사용하므로 <code>getService()</code> 메소드를 제공합니다. generic <code>getService()</code> 메소드는 인수로 서비스 이름을 가져다가 인스턴스를 반환합니다. (사용할 경우).</p>
<p>또는 <code>@Client()</code> 데코레이터를 사용하여 <code>ClientGrpc</code> 객체를 즉석으로 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class AppService implements OnModuleInit {
  @Client({
    transport: Transport.GRPC,
    options: {
      package: 'hero',
      protoPath: join(import.meta.dirname, 'hero/hero.proto'),
    },
  })
  client: ClientGrpc;

  private heroesService: HeroesService;

  onModuleInit() {
    this.heroesService = this.client.getService&lt;HeroesService&gt;('HeroesService');
  }

  getHero(): Observable&lt;Hero&gt; {
    return this.heroesService.findOne({ id: 1 });
  }
}</code></pre>
<p>마지막으로, 더 복잡한 시나리오에 대해, 당신은 마이크로서비스 개요의 클라이언트 섹션에 설명 된 <code>ClientProxyFactory</code> 클래스를 사용하여 동적 구성 클라이언트를 주입 할 수 있습니다. <a href="#/microservices/basics#client-producer-class">↗ client section of the microservices overview</a></p>
<p>각 경우 <code>HeroesService</code> 프록시 객체에 대한 참조로 끝나고 <code>.proto</code> 파일에 정의 된 방법의 동일한 세트를 노출합니다. 이 프록시 객체(즉, <code>heroesService</code>)를 호출할 때, gRPC는 요청을 직렬화하고, 원격 시스템에 전달하고 응답을 반환하고 응답을 deserializes. gRPC는 이러한 네트워크 통신 세부 정보에서 당신을 보호하기 때문에, <code>heroesService</code>는 로컬 프로바이더와 같은 행동한다.</p>
<p>모든 서비스 방법은 더 낮은 낙태, 언어의 자연적 협약을 따르는 것입니다. 예를 들어, <code>.proto</code> 파일의 <code>HeroesService</code> 정의가 <code>FindOne()</code> 기능을 포함하면서 <code>heroesService</code> 인스턴스는 <code>findOne()</code> 메소드를 제공합니다.</p>
<pre data-lang="typescript"><code>interface Hero {
  id: number;
  name: string;
}

interface HeroesService {
  findOne(data: { id: number }): Observable&lt;Hero&gt;;
}</code></pre>
<p>핸들러는 <code>Observable</code>을 돌려 스트림이 완료 될 때까지 결과를 방출합니다.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Get()
call(): Observable&lt;Hero&gt; {
  return this.heroesService.findOne({ id: 1 });
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Get()
call() {
  return this.heroesService.findOne({ id: 1 });
}</code></pre>
<p>gRPC 메타데이터를 요청으로 보내려면, 두 번째 인수를 전달합니다.</p>
<pre data-lang="typescript"><code>call(): Observable&lt;Hero&gt; {
  const metadata = new Metadata();
  metadata.add('Set-Cookie', 'yummy_cookie=choco');

  return this.heroesService.findOne({ id: 1 }, metadata);
}</code></pre>
<blockquote>
<p><code>Metadata</code> 클래스는 <code>@grpc/grpc-js</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>이것은 <code>HeroesService</code> 인터페이스를 이전 정의하여 두 번째 인수를 허용하도록 업데이트해야 합니다.</p>
<h2 id="exception-handling">예외 처리</h2>
<p>gRPC 핸들러는 <code>RpcException</code>을 던질 수 있지만, 일반 <code>RpcException</code>은 gRPC 상태 코드를 수행하지 않습니다. 따라서 고객은 <code>UNKNOWN</code>를 모든 실패에 대해받습니다. NestJS v12로 시작된 <code>@nestjs/microservices</code> 패키지는 gRPC 예외와 <code>GrpcExceptionFilter</code>를 전용으로 배송하여 적절한 gRPC 오류 객체로 맵핑합니다.</p>
<p>핸들러의 상태별 예외 중 하나를 찾아보세요:</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>import { GrpcAlreadyExistsException } from '@nestjs/microservices';

@GrpcMethod('HeroesService')
create(data: Hero): Hero {
  if (this.heroes.has(data.id)) {
    throw new GrpcAlreadyExistsException('Hero already exists');
  }
  return this.heroes.add(data);
}</code></pre>
<p>그런 예외가 gRPC 오류로 일련 된 필터를 등록하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>import { GrpcExceptionFilter } from '@nestjs/microservices';

const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
  },
});
app.useGlobalFilters(new GrpcExceptionFilter());</code></pre>
<p>필터가 있는 상태에서 클라이언트는 <code>ALREADY_EXISTS</code> 대신 <code>UNKNOWN</code>를 받습니다.</p>
<p>일반 <code>GrpcException</code>을 사용 하 고 명시된 상태를 전달할 수 있습니다:</p>
<pre data-lang="typescript"><code>import { GrpcException, GrpcStatus } from '@nestjs/microservices';

throw new GrpcException('Rate limit exceeded', GrpcStatus.RESOURCE_EXHAUSTED);</code></pre>
<p>다음의 상태별 예외 클래스가 있습니다. 각 <code>GrpcStatus</code>의 구성원에 해당합니다.</p>
<table>
<tr>
<td><code>GrpcCancelledException</code></td>
<td><code>GrpcUnknownException</code></td>
<td><code>GrpcInvalidArgumentException</code></td>
<td><code>GrpcDeadlineExceededException</code></td>
</tr>
<tr>
<td><code>GrpcNotFoundException</code></td>
<td><code>GrpcAlreadyExistsException</code></td>
<td><code>GrpcPermissionDeniedException</code></td>
<td><code>GrpcResourceExhaustedException</code></td>
</tr>
<tr>
<td><code>GrpcFailedPreconditionException</code></td>
<td><code>GrpcAbortedException</code></td>
<td><code>GrpcOutOfRangeException</code></td>
<td><code>GrpcUnimplementedException</code></td>
</tr>
<tr>
<td><code>GrpcInternalException</code></td>
<td><code>GrpcUnavailableException</code></td>
<td><code>GrpcDataLossException</code></td>
<td><code>GrpcUnauthenticatedException</code></td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> <code>GrpcExceptionFilter</code>은 <code>RpcException</code>를 처리합니다. <code>RpcException</code> 생성기로 전달된 오류 객체가 숫자 <code>code</code> 또는 <code>status</code> 속성을 가지고 있다면, 그 값은 gRPC <code>status</code>로 사용됩니다. 그렇지 않으면 오류가 <code>UNKNOWN</code>로 표시됩니다. 다른 예외는 일반적인 메시지로 <code>UNKNOWN</code>로보고됩니다.</p>
</blockquote>
<h2 id="example">예제</h2>
<p>작업 예제는 NestJS 저장소의 gRPC 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/04-grpc">↗ gRPC sample</a></p>
<h2 id="grpc-reflection">gRPC 반사</h2>
<p><a href="https://grpc.io/docs/guides/reflection/#overview">gRPC Server Reflection Specification</a>은 API에 대한 세부 정보를 요청할 수 있는 표준이며, REST API에 OpenAPI 문서를 exposing과 유사합니다. 이 도구는 grpc-ui 또는 Postman과 같은 디버깅 도구로 쉽게 작동 할 수 있습니다.</p>
<p>서버에 gRPC 반사 지원을 추가하려면 먼저 구현 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @grpc/reflection</code></pre>
<p>그런 다음 gRPC 서버 옵션에서 <code>onLoadPackageDefinition</code> 후크를 사용하여 gRPC 서버로 훅하십시오. 다음과 같습니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { ReflectionService } from '@grpc/reflection';

const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
    onLoadPackageDefinition: (pkg, server) =&gt; {
      new ReflectionService(pkg).addToServer(server);
    },
  },
});</code></pre>
<p>이제 서버는 API 세부 사항에 대한 반영 요청에 응답합니다.</p>
<h2 id="grpc-streaming">gRPC 스트리밍</h2>
<p>gRPC는 <code>streams</code>로 기존의 긴 수명 연결이 지원됩니다. 스트림은 채팅, 관측, 또는 chunked 데이터 전송과 같은 경우에 유용합니다. gRPC 핵심 개념을 자세히 살펴보십시오. <a href="https://grpc.io/docs/guides/concepts/">↗ gRPC core concepts guide</a></p>
<p>Nest는 두 가지 방법으로 gRPC 스트림 핸들러를 지원합니다.</p>
<ul>
<li>RxJS <code>Subject</code> + <code>Observable</code> 핸들러: 컨트롤러 방법 내부에 직접 응답을 작성하는 데 유용합니다. 또는 <code>Subject</code>/<code>Observable</code> 소비자에게 전달하기 위해</li>
<li>Pure gRPC 호출 스트림 핸들러: 표준 Node.js <code>Duplex</code> 스트림에 대한 파견의 나머지를 처리하는 실행 파일에 호출을 전달하는 데 유용합니다</li>
</ul>
<h2 id="streaming-sample">스트리밍 샘플</h2>
<p><code>HelloService</code>라는 새로운 샘플 gRPC 서비스를 정의하자. <code>hello.proto</code> 파일은 프로토콜 버퍼를 사용하여 구조화된다. <a href="https://developers.google.com/protocol-buffers">↗ protocol buffers</a></p>
<pre data-lang="typescript"><code>// hello/hello.proto
syntax = "proto3";

package hello;

service HelloService {
  rpc BidiHello(stream HelloRequest) returns (stream HelloResponse);
  rpc LotsOfGreetings(stream HelloRequest) returns (HelloResponse);
}

message HelloRequest {
  string greeting = 1;
}

message HelloResponse {
  string reply = 1;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>LotsOfGreetings</code> 스트림 요청하지만 단일 응답을 반환합니다. 요청이 스트림되기 때문에 <code>@GrpcMethod()</code>로 구현할 수 없습니다. <code>@GrpcStreamMethod()</code> (이후 <code>Observable</code> 방출이 응답으로 전송되는 마지막 값) 또는 <code>@GrpcStreamCall()</code> ( 콜백을 통해 응답)을 두 개 모두 사용합니다.</p>
</blockquote>
<p>이 <code>.proto</code> 파일을 기반으로 <code>HelloService</code> 인터페이스를 정의합니다.</p>
<pre data-lang="typescript"><code>interface HelloService {
  bidiHello(upstream: Observable&lt;HelloRequest&gt;): Observable&lt;HelloResponse&gt;;
  lotsOfGreetings(
    upstream: Observable&lt;HelloRequest&gt;,
  ): Observable&lt;HelloResponse&gt;;
}

interface HelloRequest {
  greeting: string;
}

interface HelloResponse {
  reply: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <a href="https://github.com/stephenh/ts-proto">ts-proto</a> 패키지에 의해 프로토 인터페이스를 자동으로 생성 할 수 있습니다. ts-proTO NestJS 가이드를 참조하십시오. <a href="https://github.com/stephenh/ts-proto/blob/main/NESTJS.markdown">↗ ts-proto NestJS guide</a></p>
</blockquote>
<h2 id="subject-strategy">주제 전략</h2>
<p><code>@GrpcStreamMethod()</code> 데코레이터는 RxJS <code>Observable</code>로 함수 매개 변수를 제공하므로 핸들러는 여러 메시지를 수신하고 처리 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@GrpcStreamMethod()
bidiHello(messages: Observable&lt;any&gt;, metadata: Metadata, call: ServerDuplexStream&lt;any, any&gt;): Observable&lt;any&gt; {
  const subject = new Subject();

  const onNext = message =&gt; {
    console.log(message);
    subject.next({
      reply: 'Hello, world!'
    });
  };
  const onComplete = () =&gt; subject.complete();
  messages.subscribe({
    next: onNext,
    complete: onComplete,
  });


  return subject.asObservable();
}</code></pre>
<blockquote>
<p><code>@GrpcStreamMethod()</code> 데코레이터와 전체 쌍 상호 작용을 지원하기 위해, 컨트롤러 방법은 RxJS <code>Observable</code>를 반환해야 합니다.</p>
</blockquote>
<blockquote>
<p><code>Metadata</code> 클래스와 <code>ServerDuplexStream</code> 인터페이스는 <code>@grpc/grpc-js</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p><code>.proto</code> 파일의 서비스 정의에 따르면, <code>BidiHello</code> 방법은 서비스에 대한 요청을 스트림합니다. 클라이언트에서 스트림에 여러 비동기 메시지를 보낼려면 RxJS <code>ReplaySubject</code>를 사용하십시오.</p>
<pre data-lang="typescript"><code>const helloService = this.client.getService&lt;HelloService&gt;('HelloService');
const helloRequest$ = new ReplaySubject&lt;HelloRequest&gt;();

helloRequest$.next({ greeting: 'Hello (1)!' });
helloRequest$.next({ greeting: 'Hello (2)!' });
helloRequest$.complete();

return helloService.bidiHello(helloRequest$);</code></pre>
<p>위의 예에서 우리는 스트림에 두 개의 메시지를 썼다 (<code>next()</code> 통화) 우리는 데이터를 전송 완료 한 서비스 (<code>complete()</code> 통화).</p>
<h2 id="call-stream-handler">콜 스트림 핸들러</h2>
<p><code>stream</code>로 정의된 <code>@GrpcStreamCall()</code>의 데코레이터는 <code>.on('data', callback)</code>, <code>.write(message)</code>, <code>.end()</code>과 같은 표준 방법을 지원하는 <code>grpc.ServerDuplexStream</code>로 함수 매개 변수를 제공합니다. 전체적인 메소드의 gRPC Node.js API 참조를 참조하십시오. <a href="https://grpc.github.io/grpc/node/grpc-ClientDuplexStream.html">↗ gRPC Node.js API reference</a></p>
<p>방법의 응답이 <code>stream</code>이 아닌 경우, <code>@GrpcStreamCall()</code> 데코레이터는 <code>grpc.ServerReadableStream</code> (<code>ServerReadableStream</code> 참조 참조)와 <code>callback</code>를 제공합니다. <a href="https://grpc.github.io/grpc/node/grpc-ServerReadableStream.html">↗ ServerReadableStream reference</a></p>
<p><code>BidiHello</code>을 구현하여 시작하자. 전체적인 상호 작용을 지원하는 것이</p>
<pre data-lang="typescript"><code>@GrpcStreamCall()
bidiHello(requestStream: any) {
  requestStream.on('data', message =&gt; {
    console.log(message);
    requestStream.write({
      reply: 'Hello, world!'
    });
  });
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 데코레이터는 핸들러가 아무것도 돌려보낼 필요가 없습니다. 다른 표준 스트림이 될 때 스트림을 처리 할 수 있습니다.</p>
</blockquote>
<p>위의 예에서 <code>write()</code> 메소드를 사용하여 객체를 응답 스트림에 쓰기. 두 번째 매개 변수로 <code>.on()</code> 메소드에 전달된 콜백은 매번 호출되며, 서비스는 데이터의 새로운 펑크를받습니다.</p>
<p>다음, <code>LotsOfGreetings</code> 방법을 구현합니다.</p>
<pre data-lang="typescript"><code>@GrpcStreamCall()
lotsOfGreetings(requestStream: any, callback: (err: unknown, value: HelloResponse) =&gt; void) {
  requestStream.on('data', message =&gt; {
    console.log(message);
  });
  requestStream.on('end', () =&gt; callback(null, { reply: 'Hello, world!' }));
}</code></pre>
<p>여기서 <code>callback</code> 함수는 <code>requestStream</code>가 완전히 처리 된 응답을 보냅니다.</p>
<h2 id="health-checks">상태 검사</h2>
<p>쿠버네티스와 같은 관현악기에서 gRPC 애플리케이션을 실행하면, 관현악기는 애플리케이션이 실행되고 건강하다는 것을 알 필요가 있습니다. gRPC Health Check Specification은 gRPC 서버를 노출시켜 관현관이 행동할 수 있도록 표준입니다. <a href="https://grpc.io/docs/guides/health-checking/">↗ gRPC Health Check specification</a></p>
<p>gRPC 상태 검사 지원을 추가하려면 먼저 <a href="https://github.com/grpc/grpc-node/tree/master/packages/grpc-health-check">grpc-health-check</a> 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save grpc-health-check</code></pre>
<p>그런 다음 GRPC 서버 옵션에서 <code>onLoadPackageDefinition</code> 후크를 사용하여 gRPC 서비스에 훅하십시오. <code>protoPath</code>는 상태 검사와 영웅 <code>.proto</code> 파일을 모두 포함해야 합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { HealthImplementation, protoPath as healthCheckProtoPath } from 'grpc-health-check';

const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: [
      healthCheckProtoPath,
      join(import.meta.dirname, 'hero/hero.proto'),
    ],
    onLoadPackageDefinition: (pkg, server) =&gt; {
      const healthImpl = new HealthImplementation({
        '': 'UNKNOWN',
      });

      healthImpl.addToServer(server);
      healthImpl.setStatus('', 'SERVING');
    },
  },
});</code></pre>
<blockquote>
<p>GRPC 건강 프로브는 컨테이너화된 환경에서 gRPC 상태 검사를 테스트하는 CLI입니다. <a href="https://github.com/grpc-ecosystem/grpc-health-probe">↗ gRPC health probe</a></p>
</blockquote>
<h2 id="grpc-metadata">gRPC 메타데이터</h2>
<p>Metadata는 키값 쌍의 목록의 형태로 특정 RPC 통화에 대한 정보이며, 키는 문자열이며 값은 일반적으로 문자열이지만 바이너리 데이터가 될 수 있습니다. Metadata는 gRPC 자체에 opaque입니다. 클라이언트는 서버와 관련한 정보를 제공하며, vice versa. Metadata는 인증 토큰, 요청 식별자 및 태그를 포함 할 수 있습니다. 모니터링 목적으로, 데이터 세트의 레코드 수와 같은 데이터 정보.</p>
<p><code>@GrpcMethod()</code> 핸들러에서 메타데이터를 읽으려면, <code>Metadata</code>( <code>@grpc/grpc-js</code> 패키지에서 가져온) 타입의 두 번째 인수(<code>metadata</code>)를 사용합니다.</p>
<p>핸들러에서 메타데이터를 다시 보내려면 <code>ServerUnaryCall#sendMetadata()</code> 메소드를 사용하십시오 (제 3 자 인수).</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const serverMetadata = new Metadata();
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];

    serverMetadata.add('Set-Cookie', 'yummy_cookie=choco');
    call.sendMetadata(serverMetadata);

    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data, metadata, call) {
    const serverMetadata = new Metadata();
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];

    serverMetadata.add('Set-Cookie', 'yummy_cookie=choco');
    call.sendMetadata(serverMetadata);

    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<p>마찬가지로, 핸들러에서 <code>metadata</code>를 읽는 것은 <code>@GrpcStreamMethod()</code> 꾸러미 (<a href="#/microservices/grpc#subject-strategy">주제 전략</a> 참조)로 표기되어 <code>Metadata</code> (<code>@grpc/grpc-js</code> 패키지에서 가져온)의 두 번째 인수 (<code>metadata</code>)를 사용합니다.</p>
<p>핸들러에서 메타데이터를 다시 보내려면 <code>ServerDuplexStream#sendMetadata()</code> 메소드를 사용하십시오 (제 3 자 인수).</p>
<p>콜 스트림 핸들러 내에서 <code>metadata</code>를 읽으십시오 (<code>@GrpcStreamCall()</code> 데코레이터로 표기된 핸들러), <code>metadata</code> 이벤트를 <code>requestStream</code> 참조에서 다음으로 듣습니다. <a href="#/microservices/grpc#call-stream-handler">↗ call stream handlers</a></p>
<pre data-lang="typescript"><code>requestStream.on('metadata', (metadata: Metadata) =&gt; {
  const meta = metadata.get('X-Meta');
});</code></pre>
`,
  en: `<p><a href="https://github.com/grpc/grpc-node">gRPC</a> is a modern, open source, high-performance RPC framework that can run in any environment. It connects services in and across data centers, with pluggable support for load balancing, tracing, health checking, and authentication.</p>
<p>Like many RPC systems, gRPC is based on defining a service in terms of functions (methods) that can be called remotely. For each method, you define the parameters and return types. Services, parameters, and return types are defined in <code>.proto</code> files using Google's open source, language-neutral <a href="https://protobuf.dev">protocol buffers</a> mechanism.</p>
<p>With the gRPC transporter, Nest uses <code>.proto</code> files to dynamically bind clients and servers, which makes remote procedure calls straightforward to implement and serializes and deserializes structured data automatically.</p>
<h2 id="installation">Installation</h2>
<p>To start building gRPC-based microservices, first install the required packages:</p>
<pre data-lang="bash"><code>$ npm i --save @grpc/grpc-js @grpc/proto-loader</code></pre>
<h2 id="overview">Overview</h2>
<p>As with other Nest microservice transport layer implementations, you select the gRPC transporter using the <code>transport</code> property of the options object passed to the <code>createMicroservice()</code> method. In the following example, we'll set up a hero service. The <code>options</code> property provides metadata about that service; its properties are described in <a href="#/microservices/grpc#options">Options</a> below.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
  },
});</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>join()</code> function is imported from the <code>path</code> package, and the <code>Transport</code> enum from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<p>In the <code>nest-cli.json</code> file, add the <code>assets</code> property to distribute non-TypeScript files, and <code>watchAssets</code> to watch all non-TypeScript assets. In this case, we want <code>.proto</code> files to be copied to the <code>dist</code> folder automatically.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "assets": ["**/*.proto"],
    "watchAssets": true
  }
}</code></pre>
<h2 id="options">Options</h2>
<p>The <strong>gRPC</strong> transporter options object exposes the following properties.</p>
<table>
<tr>
<td><code>package</code></td>
<td>Protobuf package name (matches the <code>package</code> setting in the <code>.proto</code> file). Also accepts an array of package names. Required</td>
</tr>
<tr>
<td><code>protoPath</code></td>
<td>
      Absolute (or relative to the current working directory) path to the
      <code>.proto</code> file, or an array of paths. Required unless you pass a preloaded <code>packageDefinition</code> instead
    </td>
</tr>
<tr>
<td><code>url</code></td>
<td>Connection URL. A string in the format <code>ip address/dns name:port</code> (e.g., <code>'0.0.0.0:50051'</code> for a Docker server) that defines the address and port on which the transporter establishes a connection. Optional. Defaults to <code>'localhost:5000'</code></td>
</tr>
<tr>
<td><code>protoLoader</code></td>
<td>NPM package name for the utility to load <code>.proto</code> files. Optional. Defaults to <code>'@grpc/proto-loader'</code></td>
</tr>
<tr>
<td><code>loader</code></td>
<td>
<code>@grpc/proto-loader</code> options, which control how <code>.proto</code> files are loaded. Optional. See the
      <a href="https://github.com/grpc/grpc-node/blob/master/packages/proto-loader/README.md" rel="nofollow" target="_blank">proto-loader README</a> for details
    </td>
</tr>
<tr>
<td><code>credentials</code></td>
<td>
      Server credentials (channel credentials when used by a client). Optional. Defaults to insecure credentials. See the <a href="https://grpc.io/grpc/node/grpc.ServerCredentials.html" rel="nofollow" target="_blank"><code>ServerCredentials</code> reference</a>
</td>
</tr>
<tr>
<td><code>maxPendingResponses</code></td>
<td>Maximum number of responses of a streaming call that may wait for a client that isn't reading them. Once more are waiting, the call fails with <code>RESOURCE_EXHAUSTED</code> and the handler's <code>Observable</code> is unsubscribed from. Responses that a handler emits in one go while its client keeps up, such as a result returned with <code>from(rows)</code>, are not counted. Applies only to the server. Optional. Set to <code>0</code> to disable. A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default. Defaults to <code>1000</code></td>
</tr>
<tr>
<td><code>gracefulShutdown</code></td>
<td>Enables graceful shutdown. When enabled, closing the server stops it from taking new calls and waits for the calls in progress to finish, for <code>gracePeriod</code> at most, before it cancels those still running. When disabled, closing the server cancels the calls in progress right away. Applies only to the server. Optional. Defaults to <code>false</code></td>
</tr>
<tr>
<td><code>gracePeriod</code></td>
<td>Longest time in milliseconds to wait for the calls in progress when <code>gracefulShutdown</code> is enabled. The server closes sooner when they are done before that. Set to <code>0</code> to cancel the calls at once. Applies only to the server. Optional. Defaults to <code>10000</code></td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> A streaming call that never ends is still in progress, so closing the server with <code>gracefulShutdown</code> takes the whole <code>gracePeriod</code> before the call is cancelled.</p>
</blockquote>
<h2 id="sample-grpc-service">Sample gRPC service</h2>
<p>Let's define a sample gRPC service called <code>HeroesService</code>. In the <code>options</code> object above, the <code>protoPath</code> property sets the path to the <code>hero.proto</code> definitions file. The <code>hero.proto</code> file is structured using <a href="https://developers.google.com/protocol-buffers">protocol buffers</a>:</p>
<pre data-lang="typescript"><code>// hero/hero.proto
syntax = "proto3";

package hero;

service HeroesService {
  rpc FindOne (HeroById) returns (Hero) {}
}

message HeroById {
  int32 id = 1;
}

message Hero {
  int32 id = 1;
  string name = 2;
}</code></pre>
<p><code>HeroesService</code> exposes a <code>FindOne()</code> method. This method expects an input argument of type <code>HeroById</code> and returns a <code>Hero</code> message (protocol buffers use <code>message</code> elements to define both parameter types and return types).</p>
<p>Next, implement the service. To define a handler that fulfills this definition, use the <code>@GrpcMethod()</code> decorator in a controller, as shown below. This decorator provides the metadata needed to declare a method as a gRPC service method.</p>
<blockquote>
<p><strong>Hint</strong> The <code>@MessagePattern()</code> decorator (see <a href="#/microservices/basics#request-response">request-response</a>) introduced in previous microservices chapters is not used with gRPC-based microservices. The <code>@GrpcMethod()</code> decorator takes its place.</p>
</blockquote>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService', 'FindOne')
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService', 'FindOne')
  findOne(data, metadata, call) {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@GrpcMethod()</code> decorator is imported from the <code>@nestjs/microservices</code> package, while <code>Metadata</code> and <code>ServerUnaryCall</code> are imported from the <code>@grpc/grpc-js</code> package.</p>
</blockquote>
<p>The decorator takes two arguments. The first is the service name (e.g., <code>'HeroesService'</code>), corresponding to the <code>HeroesService</code> service definition in <code>hero.proto</code>. The second (the string <code>'FindOne'</code>) corresponds to the <code>FindOne()</code> rpc method defined within <code>HeroesService</code> in <code>hero.proto</code>.</p>
<p>The <code>findOne()</code> handler method takes three arguments: the <code>data</code> passed from the caller, the <code>metadata</code> that stores gRPC request metadata, and the <code>call</code> object, which exposes members such as <code>sendMetadata()</code> for sending metadata to the client.</p>
<p>Both <code>@GrpcMethod()</code> decorator arguments are optional. If you omit the second argument (e.g., <code>'FindOne'</code>), Nest associates the handler with the <code>.proto</code> rpc method whose name matches the handler name with its first letter capitalized (e.g., the <code>findOne</code> handler is associated with the <code>FindOne</code> rpc definition), as shown below.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService')
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesController {
  @GrpcMethod('HeroesService')
  findOne(data, metadata, call) {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<p>You can also omit the first <code>@GrpcMethod()</code> argument. In this case, Nest associates the handler with the service definition in the <code>.proto</code> file based on the name of the <strong>class</strong> where the handler is defined. For example, in the following code, the <code>HeroesService</code> class associates its handler methods with the <code>HeroesService</code> service definition in <code>hero.proto</code> because the names match.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data, metadata, call) {
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];
    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<h2 id="client">Client</h2>
<p>Nest applications can act as gRPC clients, consuming services defined in <code>.proto</code> files. You access remote services through a <code>ClientGrpc</code> object, which you can obtain in several ways.</p>
<p>The preferred technique is to import the <code>ClientsModule</code>. Use its <code>register()</code> method to bind a package of services defined in a <code>.proto</code> file to an injection token, and to configure the service. The <code>name</code> property is the injection token. For gRPC services, use <code>transport: Transport.GRPC</code>. The <code>options</code> property is an object with the same properties described in <a href="#/microservices/grpc#options">Options</a> above.</p>
<pre data-lang="typescript"><code>imports: [
  ClientsModule.register([
    {
      name: 'HERO_PACKAGE',
      transport: Transport.GRPC,
      options: {
        package: 'hero',
        protoPath: join(import.meta.dirname, 'hero/hero.proto'),
      },
    },
  ]),
];</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>register()</code> method takes an array of objects. To register multiple packages, provide a comma-separated list of registration objects.</p>
</blockquote>
<p>Once registered, inject the configured <code>ClientGrpc</code> object with <code>@Inject()</code>. Then use the <code>ClientGrpc</code> object's <code>getService()</code> method to retrieve the service instance, as shown below.</p>
<pre data-lang="typescript"><code>@Injectable()
export class AppService implements OnModuleInit {
  private heroesService: HeroesService;

  constructor(@Inject('HERO_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.heroesService = this.client.getService&lt;HeroesService&gt;('HeroesService');
  }

  getHero(): Observable&lt;Hero&gt; {
    return this.heroesService.findOne({ id: 1 });
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> The gRPC client does not send fields that contain an underscore (<code>_</code>) in their names unless the <code>keepCase</code> option is set to <code>true</code> in the proto loader configuration (<code>options.loader.keepCase</code> in the microservice transporter configuration).</p>
</blockquote>
<p>This differs slightly from the technique used with other microservice transporters. Instead of the <code>ClientProxy</code> class, you use the <code>ClientGrpc</code> class, which provides the <code>getService()</code> method. The generic <code>getService()</code> method takes a service name as an argument and returns its instance (if available).</p>
<p>Alternatively, you can use the <code>@Client()</code> decorator to instantiate a <code>ClientGrpc</code> object, as follows:</p>
<pre data-lang="typescript"><code>@Injectable()
export class AppService implements OnModuleInit {
  @Client({
    transport: Transport.GRPC,
    options: {
      package: 'hero',
      protoPath: join(import.meta.dirname, 'hero/hero.proto'),
    },
  })
  client: ClientGrpc;

  private heroesService: HeroesService;

  onModuleInit() {
    this.heroesService = this.client.getService&lt;HeroesService&gt;('HeroesService');
  }

  getHero(): Observable&lt;Hero&gt; {
    return this.heroesService.findOne({ id: 1 });
  }
}</code></pre>
<p>Finally, for more complex scenarios, you can inject a dynamically configured client using the <code>ClientProxyFactory</code> class, as described in the <a href="#/microservices/basics#client-producer-class">client section of the microservices overview</a>.</p>
<p>In each case, you end up with a reference to the <code>HeroesService</code> proxy object, which exposes the same set of methods that are defined in the <code>.proto</code> file. When you call this proxy object (i.e., <code>heroesService</code>), gRPC serializes the request, forwards it to the remote system, returns a response, and deserializes the response. Because gRPC shields you from these network communication details, <code>heroesService</code> looks and acts like a local provider.</p>
<p>All service methods are <strong>lower camel cased</strong>, following the natural convention of the language. For example, while the <code>HeroesService</code> definition in the <code>.proto</code> file contains the <code>FindOne()</code> function, the <code>heroesService</code> instance provides the <code>findOne()</code> method.</p>
<pre data-lang="typescript"><code>interface Hero {
  id: number;
  name: string;
}

interface HeroesService {
  findOne(data: { id: number }): Observable&lt;Hero&gt;;
}</code></pre>
<p>A handler can also return an <code>Observable</code>, in which case the result values are emitted until the stream completes.</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Get()
call(): Observable&lt;Hero&gt; {
  return this.heroesService.findOne({ id: 1 });
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Get()
call() {
  return this.heroesService.findOne({ id: 1 });
}</code></pre>
<p>To send gRPC metadata along with the request, pass a second argument, as follows:</p>
<pre data-lang="typescript"><code>call(): Observable&lt;Hero&gt; {
  const metadata = new Metadata();
  metadata.add('Set-Cookie', 'yummy_cookie=choco');

  return this.heroesService.findOne({ id: 1 }, metadata);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Metadata</code> class is imported from the <code>@grpc/grpc-js</code> package.</p>
</blockquote>
<p>This requires updating the <code>HeroesService</code> interface defined earlier to accept the second argument.</p>
<h2 id="exception-handling">Exception handling</h2>
<p>gRPC handlers can throw <code>RpcException</code>, but a plain <code>RpcException</code> does not carry a gRPC status code, so clients receive <code>UNKNOWN</code> for every failure. Starting with NestJS v12, the <code>@nestjs/microservices</code> package ships dedicated gRPC exceptions and a <code>GrpcExceptionFilter</code> that maps them to proper gRPC error objects.</p>
<p>Throw one of the status-specific exceptions from your handler:</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>import { GrpcAlreadyExistsException } from '@nestjs/microservices';

@GrpcMethod('HeroesService')
create(data: Hero): Hero {
  if (this.heroes.has(data.id)) {
    throw new GrpcAlreadyExistsException('Hero already exists');
  }
  return this.heroes.add(data);
}</code></pre>
<p>Then register the filter so those exceptions are serialized into gRPC errors:</p>
<pre data-lang='typescript title="main.ts"'><code>import { GrpcExceptionFilter } from '@nestjs/microservices';

const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
  },
});
app.useGlobalFilters(new GrpcExceptionFilter());</code></pre>
<p>With the filter in place, the client receives <code>ALREADY_EXISTS</code> instead of <code>UNKNOWN</code>.</p>
<p>You can also use the generic <code>GrpcException</code> and pass a status explicitly:</p>
<pre data-lang="typescript"><code>import { GrpcException, GrpcStatus } from '@nestjs/microservices';

throw new GrpcException('Rate limit exceeded', GrpcStatus.RESOURCE_EXHAUSTED);</code></pre>
<p>The following status-specific exception classes are available. Each corresponds to a member of the <code>GrpcStatus</code> enum:</p>
<table>
<tr>
<td><code>GrpcCancelledException</code></td>
<td><code>GrpcUnknownException</code></td>
<td><code>GrpcInvalidArgumentException</code></td>
<td><code>GrpcDeadlineExceededException</code></td>
</tr>
<tr>
<td><code>GrpcNotFoundException</code></td>
<td><code>GrpcAlreadyExistsException</code></td>
<td><code>GrpcPermissionDeniedException</code></td>
<td><code>GrpcResourceExhaustedException</code></td>
</tr>
<tr>
<td><code>GrpcFailedPreconditionException</code></td>
<td><code>GrpcAbortedException</code></td>
<td><code>GrpcOutOfRangeException</code></td>
<td><code>GrpcUnimplementedException</code></td>
</tr>
<tr>
<td><code>GrpcInternalException</code></td>
<td><code>GrpcUnavailableException</code></td>
<td><code>GrpcDataLossException</code></td>
<td><code>GrpcUnauthenticatedException</code></td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> <code>GrpcExceptionFilter</code> also handles <code>RpcException</code>. If the error object passed to the <code>RpcException</code> constructor carries a numeric <code>code</code> or <code>status</code> property, that value is used as the gRPC status; otherwise, the error is reported as <code>UNKNOWN</code>. Any other exception is reported as <code>UNKNOWN</code> with a generic message.</p>
</blockquote>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/04-grpc">gRPC sample</a> of the NestJS repository.</p>
<h2 id="grpc-reflection">gRPC Reflection</h2>
<p>The <a href="https://grpc.io/docs/guides/reflection/#overview">gRPC Server Reflection Specification</a> is a standard that allows gRPC clients to request details about the API the server exposes, similar to exposing an OpenAPI document for a REST API. This makes it easier to work with debugging tools such as grpc-ui or Postman.</p>
<p>To add gRPC reflection support to your server, first install the implementation package:</p>
<pre data-lang="bash"><code>$ npm i --save @grpc/reflection</code></pre>
<p>Then hook it into the gRPC server using the <code>onLoadPackageDefinition</code> hook in your gRPC server options, as follows:</p>
<pre data-lang='typescript title="main.ts"'><code>import { ReflectionService } from '@grpc/reflection';

const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: join(import.meta.dirname, 'hero/hero.proto'),
    onLoadPackageDefinition: (pkg, server) =&gt; {
      new ReflectionService(pkg).addToServer(server);
    },
  },
});</code></pre>
<p>Your server now responds to reflection requests for API details.</p>
<h2 id="grpc-streaming">gRPC Streaming</h2>
<p>gRPC supports long-lived connections, conventionally known as <code>streams</code>. Streams are useful for cases such as chat, observation, or chunked data transfers. See the <a href="https://grpc.io/docs/guides/concepts/">gRPC core concepts guide</a> for details.</p>
<p>Nest supports gRPC stream handlers in two ways:</p>
<ul>
<li>RxJS <code>Subject</code> + <code>Observable</code> handler: useful for writing responses directly inside a controller method, or for passing them to a <code>Subject</code>/<code>Observable</code> consumer</li>
<li>Pure gRPC call stream handler: useful for passing the call to an executor that handles the rest of the dispatch for the standard Node.js <code>Duplex</code> stream</li>
</ul>
<h2 id="streaming-sample">Streaming sample</h2>
<p>Let's define a new sample gRPC service called <code>HelloService</code>. The <code>hello.proto</code> file is structured using <a href="https://developers.google.com/protocol-buffers">protocol buffers</a>:</p>
<pre data-lang="typescript"><code>// hello/hello.proto
syntax = "proto3";

package hello;

service HelloService {
  rpc BidiHello(stream HelloRequest) returns (stream HelloResponse);
  rpc LotsOfGreetings(stream HelloRequest) returns (HelloResponse);
}

message HelloRequest {
  string greeting = 1;
}

message HelloResponse {
  string reply = 1;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>LotsOfGreetings</code> streams requests but returns a single response. Because its requests are streamed, it can't be implemented with <code>@GrpcMethod()</code>; use <code>@GrpcStreamMethod()</code> (the last value the returned <code>Observable</code> emits is sent as the response) or <code>@GrpcStreamCall()</code> (respond through the callback), both shown below.</p>
</blockquote>
<p>Based on this <code>.proto</code> file, define the <code>HelloService</code> interface:</p>
<pre data-lang="typescript"><code>interface HelloService {
  bidiHello(upstream: Observable&lt;HelloRequest&gt;): Observable&lt;HelloResponse&gt;;
  lotsOfGreetings(
    upstream: Observable&lt;HelloRequest&gt;,
  ): Observable&lt;HelloResponse&gt;;
}

interface HelloRequest {
  greeting: string;
}

interface HelloResponse {
  reply: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The proto interface can be generated automatically by the <a href="https://github.com/stephenh/ts-proto">ts-proto</a> package. See the <a href="https://github.com/stephenh/ts-proto/blob/main/NESTJS.markdown">ts-proto NestJS guide</a> to learn more.</p>
</blockquote>
<h2 id="subject-strategy">Subject strategy</h2>
<p>The <code>@GrpcStreamMethod()</code> decorator provides the function parameter as an RxJS <code>Observable</code>, so the handler can receive and process multiple messages.</p>
<pre data-lang="typescript"><code>@GrpcStreamMethod()
bidiHello(messages: Observable&lt;any&gt;, metadata: Metadata, call: ServerDuplexStream&lt;any, any&gt;): Observable&lt;any&gt; {
  const subject = new Subject();

  const onNext = message =&gt; {
    console.log(message);
    subject.next({
      reply: 'Hello, world!'
    });
  };
  const onComplete = () =&gt; subject.complete();
  messages.subscribe({
    next: onNext,
    complete: onComplete,
  });


  return subject.asObservable();
}</code></pre>
<blockquote>
<p><strong>Warning</strong> To support full-duplex interaction with the <code>@GrpcStreamMethod()</code> decorator, the controller method must return an RxJS <code>Observable</code>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> The <code>Metadata</code> class and the <code>ServerDuplexStream</code> interface are imported from the <code>@grpc/grpc-js</code> package.</p>
</blockquote>
<p>According to the service definition in the <code>.proto</code> file, the <code>BidiHello</code> method streams requests to the service. To send multiple asynchronous messages to the stream from a client, use an RxJS <code>ReplaySubject</code>.</p>
<pre data-lang="typescript"><code>const helloService = this.client.getService&lt;HelloService&gt;('HelloService');
const helloRequest$ = new ReplaySubject&lt;HelloRequest&gt;();

helloRequest$.next({ greeting: 'Hello (1)!' });
helloRequest$.next({ greeting: 'Hello (2)!' });
helloRequest$.complete();

return helloService.bidiHello(helloRequest$);</code></pre>
<p>In the example above, we wrote two messages to the stream (the <code>next()</code> calls) and notified the service that we finished sending data (the <code>complete()</code> call).</p>
<h2 id="call-stream-handler">Call stream handler</h2>
<p>When the method's response is defined as a <code>stream</code>, the <code>@GrpcStreamCall()</code> decorator provides the function parameter as a <code>grpc.ServerDuplexStream</code>, which supports standard methods such as <code>.on('data', callback)</code>, <code>.write(message)</code>, and <code>.end()</code>. See the <a href="https://grpc.github.io/grpc/node/grpc-ClientDuplexStream.html">gRPC Node.js API reference</a> for the full list of methods.</p>
<p>When the method's response is not a <code>stream</code>, the <code>@GrpcStreamCall()</code> decorator provides two function parameters: a <code>grpc.ServerReadableStream</code> (see the <a href="https://grpc.github.io/grpc/node/grpc-ServerReadableStream.html"><code>ServerReadableStream</code> reference</a>) and a <code>callback</code>.</p>
<p>Let's start by implementing <code>BidiHello</code>, which supports full-duplex interaction.</p>
<pre data-lang="typescript"><code>@GrpcStreamCall()
bidiHello(requestStream: any) {
  requestStream.on('data', message =&gt; {
    console.log(message);
    requestStream.write({
      reply: 'Hello, world!'
    });
  });
}</code></pre>
<blockquote>
<p><strong>Hint</strong> This decorator doesn't require the handler to return anything. You handle the stream as you would any other standard stream.</p>
</blockquote>
<p>In the example above, we used the <code>write()</code> method to write objects to the response stream. The callback passed to the <code>.on()</code> method as the second parameter is called every time the service receives a new chunk of data.</p>
<p>Next, implement the <code>LotsOfGreetings</code> method.</p>
<pre data-lang="typescript"><code>@GrpcStreamCall()
lotsOfGreetings(requestStream: any, callback: (err: unknown, value: HelloResponse) =&gt; void) {
  requestStream.on('data', message =&gt; {
    console.log(message);
  });
  requestStream.on('end', () =&gt; callback(null, { reply: 'Hello, world!' }));
}</code></pre>
<p>Here, the <code>callback</code> function sends the response once the <code>requestStream</code> has been fully processed.</p>
<h2 id="health-checks">Health checks</h2>
<p>When you run a gRPC application in an orchestrator such as Kubernetes, the orchestrator needs to know whether the application is running and healthy. The <a href="https://grpc.io/docs/guides/health-checking/">gRPC Health Check specification</a> is a standard that lets gRPC servers expose their health status so that the orchestrator can act accordingly.</p>
<p>To add gRPC health check support, first install the <a href="https://github.com/grpc/grpc-node/tree/master/packages/grpc-health-check">grpc-health-check</a> package:</p>
<pre data-lang="bash"><code>$ npm i --save grpc-health-check</code></pre>
<p>Then hook it into the gRPC service using the <code>onLoadPackageDefinition</code> hook in your gRPC server options, as follows. The <code>protoPath</code> must include both the health check and the hero <code>.proto</code> files.</p>
<pre data-lang='typescript title="main.ts"'><code>import { HealthImplementation, protoPath as healthCheckProtoPath } from 'grpc-health-check';

const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
  transport: Transport.GRPC,
  options: {
    package: 'hero',
    protoPath: [
      healthCheckProtoPath,
      join(import.meta.dirname, 'hero/hero.proto'),
    ],
    onLoadPackageDefinition: (pkg, server) =&gt; {
      const healthImpl = new HealthImplementation({
        '': 'UNKNOWN',
      });

      healthImpl.addToServer(server);
      healthImpl.setStatus('', 'SERVING');
    },
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <a href="https://github.com/grpc-ecosystem/grpc-health-probe">gRPC health probe</a> is a CLI for testing gRPC health checks in a containerized environment.</p>
</blockquote>
<h2 id="grpc-metadata">gRPC Metadata</h2>
<p>Metadata is information about a particular RPC call in the form of a list of key-value pairs, where the keys are strings and the values are typically strings but can be binary data. Metadata is opaque to gRPC itself: it lets the client provide information associated with the call to the server, and vice versa. Metadata may include authentication tokens, request identifiers and tags for monitoring purposes, and data information such as the number of records in a data set.</p>
<p>To read the metadata in a <code>@GrpcMethod()</code> handler, use the second argument (<code>metadata</code>), which is of type <code>Metadata</code> (imported from the <code>@grpc/grpc-js</code> package).</p>
<p>To send metadata back from the handler, use the <code>ServerUnaryCall#sendMetadata()</code> method (on the third handler argument).</p>
<pre data-lang='typescript title="heroes.controller.ts"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data: HeroById, metadata: Metadata, call: ServerUnaryCall&lt;any, any&gt;): Hero {
    const serverMetadata = new Metadata();
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];

    serverMetadata.add('Set-Cookie', 'yummy_cookie=choco');
    call.sendMetadata(serverMetadata);

    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<pre data-lang='javascript title="heroes.controller.js"'><code>@Controller()
export class HeroesService {
  @GrpcMethod()
  findOne(data, metadata, call) {
    const serverMetadata = new Metadata();
    const items = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Doe' },
    ];

    serverMetadata.add('Set-Cookie', 'yummy_cookie=choco');
    call.sendMetadata(serverMetadata);

    return items.find(({ id }) =&gt; id === data.id);
  }
}</code></pre>
<p>Likewise, to read the metadata in handlers annotated with the <code>@GrpcStreamMethod()</code> decorator (see <a href="#/microservices/grpc#subject-strategy">Subject strategy</a>), use the second argument (<code>metadata</code>), which is of type <code>Metadata</code> (imported from the <code>@grpc/grpc-js</code> package).</p>
<p>To send metadata back from the handler, use the <code>ServerDuplexStream#sendMetadata()</code> method (on the third handler argument).</p>
<p>To read metadata from within <a href="#/microservices/grpc#call-stream-handler">call stream handlers</a> (handlers annotated with the <code>@GrpcStreamCall()</code> decorator), listen to the <code>metadata</code> event on the <code>requestStream</code> reference, as follows:</p>
<pre data-lang="typescript"><code>requestStream.on('metadata', (metadata: Metadata) =&gt; {
  const meta = metadata.get('X-Meta');
});</code></pre>
`
})
