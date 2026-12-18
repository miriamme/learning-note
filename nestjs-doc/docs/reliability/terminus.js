registerDocument("/reliability/terminus", {
  ko: `<p><strong>Terminus</strong> 통합은 <strong>readiness/liveness</strong> 상태 검사를 제공합니다. 상태 검사는 복잡한 백엔드 설정에서 중요합니다. 웹 개발에서, 상태 검사는 일반적으로 전용 주소로 구성, 예를 들어, <code>https://my-website.com/health/readiness</code>. 인프라의 서비스 또는 구성 요소 (예 : <a href="https://kubernetes.io/">Kubernetes</a>)는이 주소를 지속적으로 확인합니다. 이 주소에 <code>GET</code> 요청에서 반환된 HTTP 상태 코드에 따라, 서비스는 "불능" 응답을받을 때 동작을 취합니다. "건강" 또는 "건강"의 정의가 제공 서비스의 유형과 다릅니다 때문에 Terminus 통합은 건강 지표 세트를 제공합니다.</p>
<p>예를 들어, 웹 서버가 MongoDB를 사용하여 데이터를 저장하는 경우 MongoDB가 여전히 작동하고 중요한 정보인지 여부. 그 경우 <code>MongooseHealthIndicator</code>을 사용할 수 있습니다. 구성되면 (아래 설명), 당신의 상태 검사 주소는 MongoDB가 실행중인지 여부에 따라 건강하거나 건강하지 않은 HTTP 상태 코드를 반환합니다.</p>
<h2 id="getting-started">시작하기</h2>
<p><code>@nestjs/terminus</code>로 시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/terminus</code></pre>
<h2 id="setting-up-a-health-check">상태 검사를 설정하는 설명입니다.</h2>
<p>건강검진은 건강검진을 나타냅니다. 건강 지표는 건강 또는 건강 상태에 있는지 확인합니다. 상태 검사는 모든 할당된 건강 지시자가 위로 이고 달리는 경우에 긍정적입니다.</p>
<p>첫 번째 상태 검사로 시작하려면 <code>HealthModule</code>을 만들고 <code>TerminusModule</code>를 <code>imports</code> 배열에 추가하십시오.</p>
<blockquote>
<p><a href="#/cli/overview">Nest CLI</a>를 사용하여 모듈을 생성하려면 <code>$ nest g module health</code> 명령을 실행하십시오.</p>
</blockquote>
<pre data-lang='typescript title="health.module.ts"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';

@Module({
  imports: [TerminusModule]
})
export class HealthModule {}</code></pre>
<p>Health Checks는 <a href="#/cli/overview">Nest CLI</a>를 생성할 수 있는 컨트롤러에 의해 실행됩니다. <a href="#/controllers">↗ controller</a></p>
<pre data-lang="bash"><code>$ nest g controller health</code></pre>
<blockquote>
<p><strong>Hint</strong> 우리는 매우 당신의 애플리케이션에 종료 후크를 활성화하는 것이 좋습니다. 테르미니우스 통합은 <code>'shutting_down'</code> 상태를 보고 우아한 폐쇄 시간 아웃을 적용하기 위해이 수명주기 이벤트를 사용합니다. Application 종료 섹션에서 자세히 알아보세요. <a href="#/reliability/terminus#graceful-shutdown-timeout">↗ graceful shutdown timeout</a> <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ application shutdown</a></p>
</blockquote>
<h2 id="liveness-and-readiness">삶과 읽기</h2>
<p><code>@nestjs/terminus</code>을 설치하면 <code>TerminusModule</code>를 가져오기하고 새로운 컨트롤러를 만들면 상태 검사를 만들 준비가되어 있습니다.</p>
<p>쿠버네티스와 같은 오케스트라는 두 가지 다른 질문을 묻습니다. 그래서 대부분의 애플리케이션은 두 가지 상태 검사가 있습니다.</p>
<ul>
<li><strong>Liveness</strong>: 프로세스가 깨진? 이 체크가 실패하면, 오케스트라는 컨테이너를 다시 시작합니다. 여기에서 의존도를 검사하지 마십시오. 재시작은 아래로 데이터베이스를 수리하지 않습니다.</li>
<li><strong>Readiness</strong>: 애플리케이션은 지금 바로 요청을 제공 할 수 있습니까? 이 체크가 실패하면, 관현관은 체크가 다시 통과 할 때까지 트래픽을 전송합니다. 의 조건을 확인하면 애플리케이션은 작동하지 않습니다.</li>
</ul>
<pre data-lang='typescript title="health.controller.ts"'><code>import { Controller, Get } from '@nestjs/common';
import { HealthCheckService, FetchHealthIndicator, DiskHealthIndicator, HealthCheck } from '@nestjs/terminus';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private http: FetchHealthIndicator,
    private disk: DiskHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([
      () =&gt; this.http.pingCheck('payments', 'https://payments.example.com/health'),
      () =&gt; this.disk.checkStorage('storage', { path: '/', thresholdPercent: 0.9 }),
    ]);
  }
}</code></pre>
<pre data-lang='javascript title="health.controller.js"'><code>import { Controller, Dependencies, Get } from '@nestjs/common';
import { HealthCheckService, FetchHealthIndicator, DiskHealthIndicator, HealthCheck } from '@nestjs/terminus';

@Controller('health')
@Dependencies(HealthCheckService, FetchHealthIndicator, DiskHealthIndicator)
export class HealthController {
  constructor(health, http, disk) {
    this.health = health;
    this.http = http;
    this.disk = disk;
  }

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([
      () =&gt; this.http.pingCheck('payments', 'https://payments.example.com/health'),
      () =&gt; this.disk.checkStorage('storage', { path: '/', thresholdPercent: 0.9 }),
    ]);
  }
}</code></pre>
<p>실습 검사에는 표시가 없습니다. 대답은 그 과정이 살아있을 것입니다. 메모리 건강 지표와 같은 프로세스 자체를 살펴볼 수있는 지표를 추가 할 수 있습니다. <a href="#/reliability/terminus#memory-health-indicator">↗ memory health indicator</a></p>
<p>지불 API 답변과 디스크의 90 % 미만이 사용되면 <code>http://localhost:3000/health/ready</code>의 경로는 <code>200</code> 상태 코드와 다음 객체를 반환합니다.</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "payments": { "status": "up", "responseTime": 87 },
    "storage": { "status": "up", "responseTime": 1 }
  },
  "error": {},
  "details": {
    "payments": { "status": "up", "responseTime": 87 },
    "storage": { "status": "up", "responseTime": 1 }
  }
}</code></pre>
<p><code>@nestjs/terminus</code> 패키지는 <code>HealthCheckResult</code>로 이 응답 객체의 유형을 내보내기합니다.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>status</code></td>
<td>어떤 건강 지표가 실패하면 상태는 <code>'error'</code>입니다. 표시가 실패하지 않으면 적어도 하나는 <code>'degraded'</code>, 상태는 <code>'degraded'</code>입니다. Nest 애플리케이션이 종료되었지만 여전히 HTTP 요청을 수락하면 상태는 <code>'shutting_down'</code>입니다.</td>
<td><code>'error' | 'ok' | 'degraded' | 'shutting_down'</code></td>
</tr>
<tr>
<td><code>info</code></td>
<td>각 건강 지표에 대한 정보를 포함하는 객체는 <code>'up'</code> 또는 <code>'degraded'</code>, 즉, "실행"입니다.</td>
<td><code>object</code></td>
</tr>
<tr>
<td><code>error</code></td>
<td>각 건강 지표에 대한 정보를 포함하는 객체는 <code>'down'</code>, 즉, "불능"입니다.</td>
<td><code>object</code></td>
</tr>
<tr>
<td><code>details</code></td>
<td>각 건강 지표에 대한 정보를 포함하는 객체.</td>
<td><code>object</code></td>
</tr>
</tbody></table>
<p>상태 검사의 상태는 그것의 지시자에서 따릅니다:</p>
<table>
<thead>
<tr>
<th>관련 기사</th>
<th><code>status</code></th>
<th>HTTP 상태 코드 설명.</th>
</tr>
</thead>
<tbody><tr>
<td>모든 <code>'up'</code></td>
<td><code>'ok'</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td>적어도 하나의 <code>'degraded'</code>, 아무도 <code>'down'</code></td>
<td><code>'degraded'</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td>적어도 하나의 <code>'down'</code></td>
<td><code>'error'</code></td>
<td><code>503</code></td>
</tr>
</tbody></table>
<h2 id="built-in-health-indicators">내장 된 건강 지표</h2>
<p>많은 애플리케이션이 유사한 건강 지표가 필요하기 때문에 <a href="https://github.com/nestjs/terminus">@nestjs/terminus</a>은 사전 정의 된 지표 세트를 제공합니다.</p>
<table>
<thead>
<tr>
<th>(주)엠씨</th>
<th>기타 제품</th>
<th>필수 패키지</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/reliability/terminus#http-health-check">FetchHealthIndicator</a> (deprecated <code>HttpHealthIndicator</code>)</td>
<td>HTTP 엔드포인트 답변</td>
<td>아무도</td>
</tr>
<tr>
<td><a href="#/reliability/terminus#typeorm-health-indicator"><code>TypeOrmHealthIndicator</code></a></td>
<td>데이터베이스가 쿼리를 답합니다.</td>
<td><code>@nestjs/typeorm</code>, <code>typeorm</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>MongooseHealthIndicator</code></a></td>
<td>데이터베이스가 핑을 답합니다.</td>
<td><code>@nestjs/mongoose</code>, <code>mongoose</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>SequelizeHealthIndicator</code></a></td>
<td>데이터베이스가 쿼리를 답합니다.</td>
<td><code>@nestjs/sequelize</code>, <code>sequelize</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>MikroOrmHealthIndicator</code></a></td>
<td>데이터베이스가 쿼리를 답합니다.</td>
<td><code>@mikro-orm/nestjs</code>, <code>@mikro-orm/core</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>PrismaHealthIndicator</code></a></td>
<td>데이터베이스가 쿼리를 답합니다.</td>
<td><code>@prisma/client</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#microservice-health-indicator"><code>MicroserviceHealthIndicator</code></a></td>
<td>마이크로서비스 운송을 연결합니다.</td>
<td><code>@nestjs/microservices</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#grpc-health-indicator"><code>GRPCHealthIndicator</code></a></td>
<td>gRPC 서비스 보고서 <code>SERVING</code></td>
<td><code>@nestjs/microservices</code>, <code>@grpc/grpc-js</code>, <code>@grpc/proto-loader</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#memory-health-indicator"><code>MemoryHealthIndicator</code></a></td>
<td>메모리 제한 아래 프로세스가 유지됩니다.</td>
<td>아무도</td>
</tr>
<tr>
<td><a href="#/reliability/terminus#disk-health-indicator"><code>DiskHealthIndicator</code></a></td>
<td>사용 제한 아래 디스크의 체류</td>
<td>아무도</td>
</tr>
</tbody></table>
<p>Terminus는 주입위 표시기 패키지를로드합니다.</p>
<h2 id="http-health-check">HTTP 상태 검사</h2>
<p><code>FetchHealthIndicator</code>은 기본 <code>fetch()</code> 함수를 가진 HTTP 엔드포인트를 확인합니다:</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.http.pingCheck('nestjs-docs', 'https://docs.nestjs.com'),
  ]);
}</code></pre>
<p>주소가 <code>2xx</code> 상태 코드에 1 초 이내에 답변하면 지표는 <code>'up'</code>입니다.</p>
<h3 id="check-for-specific-http-response-codes">특정 HTTP 응답 코드를 검사합니다.</h3>
<p>특정 경우에 특정 기준을 확인하고 응답을 검증 할 수 있습니다. 예를 들어 <code>https://my-external-service.com</code>은 <code>204</code> 응답 코드를 반환합니다. <code>verify</code> 옵션으로, 당신은 그 응답 코드를 특별히 확인하고 건강 한으로 다른 모든 코드를 치료할 수 있습니다.</p>
<p><code>verify</code>은 응답을 수신하는 함수(sync or async)이며, 건강 (<code>true</code>) 또는 건강 (<code>false</code>)로 간주되는지 나타내는 불린을 반환합니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt;
      this.http.pingCheck('my-external-service', 'https://my-external-service.com', {
        verify: (res) =&gt; res.status === 204,
      }),
  ]);
}</code></pre>
<p>비 건강 응답으로 서비스 답변이되면 <code>statusCode</code> 및 <code>statusText</code>는 그 응답이 결과에 추가됩니다.</p>
<h3 id="use-another-http-client">다른 HTTP 클라이언트를 사용합니다.</h3>
<p>기본적으로, 요청은 기본 <code>fetch()</code> 함수로 보내집니다. 자신의 HTTP 클라이언트를 사용하려면 <code>fetch</code> 옵션으로 함수를 전달합니다.</p>
<p><a href="#/application/http-client">@nestjs/http-client</a>로 <code>request()</code> 방법을 전달합니다.</p>
<pre data-lang="typescript"><code>this.http.pingCheck('billing', 'https://billing.example.com/health', {
  fetch: this.httpClient.request,
});</code></pre>
<p>클라이언트는 <code>4xx</code> 또는 <code>5xx</code> 응답에 던져, 과 기본적으로 검사의 타임 아웃 내에서 <code>503</code>와 같은 일부의 일부를 retries. <code>verify</code>와 같은 응답을 확인하려면 <code>throwOnHttpError</code> 및 <code>retry</code>를 <code>false</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>this.http.pingCheck('billing', 'https://billing.example.com/health', {
  fetch: (url, init) =&gt; this.httpClient.request(url, { ...init, throwOnHttpError: false, retry: false }),
  verify: (res) =&gt; res.status === 503,
});</code></pre>
<p><code>@nestjs/axios</code>을 통해, Promise로 Observable을 설정하십시오.</p>
<pre data-lang="typescript"><code>this.http.pingCheck('billing', 'https://billing.example.com/health', {
  fetch: (url, init) =&gt; lastValueFrom(this.httpService.request({ url, ...init })),
});</code></pre>
<blockquote>
<p><code>HttpHealthIndicator</code> 경고, <code>@nestjs/axios</code> 패키지를 필요로하는, 경고. 대신 <code>FetchHealthIndicator</code>를 사용합니다.</p>
</blockquote>
<h2 id="typeorm-health-indicator">TypeOrm 건강 지표</h2>
<p>Terminus는 데이터베이스를 상태 검사에 추가합니다. 이 건강 지표를 사용하기 전에 데이터베이스 장을 읽고 애플리케이션의 데이터베이스 연결을 확인. <a href="#/data/typeorm">↗ database</a></p>
<blockquote>
<p>장면 뒤에 <strong>Hint</strong>, <code>TypeOrmHealthIndicator</code>은 데이터베이스가 여전히 살아 있는지 확인하는 일반적으로 사용되는 <code>SELECT 1</code> SQL 명령을 실행합니다. Oracle 데이터베이스의 경우 <code>SELECT 1 FROM DUAL</code> 및 SAP HANA, <code>SELECT now() FROM dummy</code>를 사용합니다.</p>
</blockquote>
<p><code>TypeOrmHealthIndicator</code>을 <code>HealthController</code>로 주입하고 상태 검사에 추가하십시오.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1s'),
  ]);
}</code></pre>
<p>데이터베이스가 가용되면 <code>GET</code> 요청을 <code>http://localhost:3000/health</code>로 반환합니다.</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "database": { "status": "up", "responseTime": 12 }
  },
  "error": {},
  "details": {
    "database": { "status": "up", "responseTime": 12 }
  }
}</code></pre>
<p>애플리케이션이 여러 데이터베이스를 사용한다면, 각 데이터 소스를 <code>HealthController</code>에 주입합니다. 그런 다음 연결 옵션을 사용하여 <code>TypeOrmHealthIndicator</code>에 데이터 소스 참조를 전달합니다. <a href="#/data/typeorm#multiple-databases">↗ multiple databases</a></p>
<pre data-lang='typescript title="health.controller.ts"'><code>@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: TypeOrmHealthIndicator,
    @InjectDataSource('albumsConnection')
    private albumsConnection: DataSource,
    @InjectDataSource()
    private defaultConnection: DataSource,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () =&gt; this.db.pingCheck('albums-database', { connection: this.albumsConnection }).withTimeout('1s'),
      () =&gt; this.db.pingCheck('database', { connection: this.defaultConnection }).withTimeout('1s'),
    ]);
  }
}</code></pre>
<h2 id="other-database-indicators">다른 데이터베이스 지표</h2>
<p>다른 데이터베이스 표시기는 <code>TypeOrmHealthIndicator</code>과 같은 작업을 수행합니다. 표시기를 주입하고 확인을 추가하십시오.</p>
<pre data-lang="typescript"><code>this.mongoose.pingCheck('mongodb');
this.sequelize.pingCheck('database');
this.mikroOrm.pingCheck('database');
this.prisma.pingCheck('database', this.prismaClient);</code></pre>
<h2 id="disk-health-indicator">Disk Health 지표</h2>
<p><code>DiskHealthIndicator</code>은 얼마나 많은 저장이 사용중인지 확인합니다. 시작하려면 <code>DiskHealthIndicator</code>을 <code>HealthController</code>로 주입합니다. 다음 예제는 경로 <code>/</code> (Windows에서 <code>C:\\\\</code>를 사용)에 의해 사용되는 저장을 확인합니다. 전체 저장 공간의 50% 이상이 사용되면 상태 검사는 건강 상태를 보고합니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.disk.checkStorage('storage', { path: '/', thresholdPercent: 0.5 }),
  ]);
}</code></pre>
<p><code>DiskHealthIndicator.checkStorage()</code> 방법은 고정된 공간에 대해 확인할 수 있습니다. 다음 예는 <code>/</code>가 250GB를 초과하는 저장이 허용되지 않는 경우입니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.disk.checkStorage('storage', { path: '/', threshold: '250gb' })
  ]);
}</code></pre>
<h2 id="memory-health-indicator">메모리 건강 지표</h2>
<p><code>MemoryHealthIndicator</code>을 사용하여 프로세스가 특정 메모리 제한을 초과하지 않도록하십시오. 다음 예는 프로세스의 힙을 확인합니다.</p>
<blockquote>
<p><strong>Hint</strong> The heap는 역동적으로 할당 된 메모리가 있는 메모리의 부분입니다. <code>checkHeap()</code>는 <code>process.memoryUsage()</code> (V8 힙 메모리는 현재 사용중인)에 의해 보고된 <code>heapUsed</code> 값을 비교합니다. 주어진 임계값에 대한: 바이트 수 또는 <code>'512kb'</code>, <code>'150mb'</code> 또는 <code>'2gb'</code>와 같은 문자열.</p>
</blockquote>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.memory.checkHeap('memory_heap', '150mb'),
  ]);
}</code></pre>
<p><code>MemoryHealthIndicator.checkRSS()</code>로 처리하는 RSS도 확인할 수 있습니다. 다음 예시들은 150MB 이상의 할당된 경우 건강 응답 코드를 반환합니다.</p>
<blockquote>
<p><strong>Hint</strong> RSS (Resident Set Size)는 램에서 처리하고 개최되는 얼마나 많은 메모리가 할당되는지 보여줍니다. 교환 된 메모리가 포함되지 않습니다. 그것은 공유 라이브러리에서 메모리를 포함, 그 라이브러리에서 페이지는 실제로 메모리, 뿐만 아니라 모든 스택과 힙 메모리.</p>
</blockquote>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.memory.checkRSS('memory_rss', '150mb'),
  ]);
}</code></pre>
<h2 id="microservice-health-indicator">Microservice 건강 지표</h2>
<p><code>MicroserviceHealthIndicator</code>은 애플리케이션이 Redis, NATS, TCP와 같은 마이크로서비스 운송에 연결할 수 있다는 것을 확인합니다. <code>@nestjs/microservices</code> 패키지와 운송 패키지가 필요합니다. <a href="#/microservices/basics">↗ microservice transport</a></p>
<p><code>transport</code> 클라이언트를 위해 사용하는 동일한 <code>transport</code> 및 <code>options</code>를 통과하십시오. 다음 예는 Redis 서버를 확인합니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt;
      this.microservice.pingCheck&lt;RedisOptions&gt;('redis', {
        transport: Transport.REDIS,
        options: { host: 'localhost', port: 6379 },
      }),
  ]);
}</code></pre>
<p>연결이 1 초 이내에 설치되지 않으면 지표는 <code>'down'</code>입니다.</p>
<h2 id="grpc-health-indicator">gRPC 건강 지표</h2>
<p><code>GRPCHealthIndicator</code>은 표준 <a href="#/microservices/grpc">gRPC</a> 상태 검사 프로토콜을 구현하는 gRPC 서비스를 확인합니다. <code>@nestjs/microservices</code>, <code>@grpc/grpc-js</code> 및 <code>@grpc/proto-loader</code> 패키지가 필요합니다. <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">↗ gRPC health checking protocol</a></p>
<p>두 번째 인수는 요청하는 서비스의 이름입니다. 표시는 <code>'up'</code>입니다. 서비스 보고서 <code>SERVING</code> 1 초 안에.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt;
      this.grpc.checkService&lt;GrpcOptions&gt;('hero_service', 'hero.health.v1', {
        url: 'localhost:5000',
      }),
  ]);
}</code></pre>
<h2 id="custom-health-indicator">사용자 정의 건강 지표</h2>
<p>일부 경우에 <code>@nestjs/terminus</code>에 의해 제공되는 사전 정의 된 건강 지표는 상태 검사 요구 사항을 모두 커버하지 않습니다. 그 경우, 당신은 사용자 정의 건강 지표를 만들 수 있습니다.</p>
<p>대부분의 건강 지표는 동일한 패턴을 따릅니다 : 작동을 실행하고 <code>'up'</code>로 표시하면 <code>'down'</code>가 실패하면됩니다. <code>HealthIndicatorService</code>는 <code>attempt()</code>이 패턴을 구현합니다. 지표가 구조화되는 방법을 보여주기 위해, 우리는 예를 만들 것입니다 <code>QueueHealthIndicator</code>. <code>'up'</code>은 <code>emails</code> 큐의 답변으로 1초 이내에 있습니다. <a href="#/application/queues">↗ queue</a></p>
<pre data-lang='typescript title="queue.health.ts"'><code>import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { HealthIndicatorService } from '@nestjs/terminus';
import { Queue } from 'bullmq';

@Injectable()
export class QueueHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    @InjectQueue('emails') private readonly queue: Queue,
  ) {}

  isHealthy(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(() =&gt; this.queue.getWaitingCount())
      .withSuccessData((waiting) =&gt; ({ waiting }))
      .withTimeout('1s');
  }
}</code></pre>
<pre data-lang='javascript title="queue.health.js"'><code>import { getQueueToken } from '@nestjs/bullmq';
import { Injectable, Dependencies } from '@nestjs/common';
import { HealthIndicatorService } from '@nestjs/terminus';

@Injectable()
@Dependencies(HealthIndicatorService, getQueueToken('emails'))
export class QueueHealthIndicator {
  constructor(healthIndicatorService, queue) {
    this.healthIndicatorService = healthIndicatorService;
    this.queue = queue;
  }

  isHealthy(key) {
    return this.healthIndicatorService
      .check(key)
      .attempt(() =&gt; this.queue.getWaitingCount())
      .withSuccessData((waiting) =&gt; ({ waiting }))
      .withTimeout('1s');
  }
}</code></pre>
<p><code>attempt()</code>은 동기화 또는 동기화 기능을 허용하고 <code>'up'</code>로 표시하면 해결됩니다. <code>withSuccessData()</code>는 값이 반환된 함수를 수신하고 결과에 추가되는 데이터를 선택합니다. (<a href="#/reliability/terminus#additional-data">추가 데이터</a> 참조). 함수가 던지면, 표시기는 <code>'down'</code>로 표시되며 오류 메시지가 결과에 추가됩니다. 두 경우, 함수는 <code>responseTime</code>로 보고되었습니다. <code>withTimeout()</code>는 시도가 걸릴 수 있습니다 제한 시간 (확인 방식을 참조). <a href="#/reliability/terminus#configuring-a-check">↗ Configuring a check</a></p>
<p>다음으로, 프로바이더로 건강 지표를 등록:</p>
<pre data-lang='typescript title="health.module.ts"'><code>import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller.js';
import { QueueHealthIndicator } from './queue.health.js';

@Module({
  controllers: [HealthController],
  imports: [TerminusModule, BullModule.registerQueue({ name: 'emails' })],
  providers: [QueueHealthIndicator],
})
export class HealthModule {}</code></pre>
<p>마지막 단계는 상태 검사 종료점에 새로운 건강 지시자를 추가하는 것입니다:</p>
<pre data-lang='typescript title="health.controller.ts"'><code>import { HealthCheckService, HealthCheck } from '@nestjs/terminus';
import { Controller, Get } from '@nestjs/common';
import { QueueHealthIndicator } from './queue.health.js';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private queueHealthIndicator: QueueHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  healthCheck() {
    return this.health.check([
      () =&gt; this.queueHealthIndicator.isHealthy('queue'),
    ]);
  }
}</code></pre>
<pre data-lang='javascript title="health.controller.js"'><code>import { HealthCheckService, HealthCheck } from '@nestjs/terminus';
import { Controller, Dependencies, Get } from '@nestjs/common';
import { QueueHealthIndicator } from './queue.health.js';

@Controller('health')
@Dependencies(HealthCheckService, QueueHealthIndicator)
export class HealthController {
  constructor(health, queueHealthIndicator) {
    this.health = health;
    this.queueHealthIndicator = queueHealthIndicator;
  }

  @Get()
  @HealthCheck()
  healthCheck() {
    return this.health.check([
      () =&gt; this.queueHealthIndicator.isHealthy('queue'),
    ]);
  }
}</code></pre>
<p>시간에 큐 답변이 있다면, 상태 검사는 다음과 같은 결과를 반환합니다.</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "queue": { "status": "up", "waiting": 3, "responseTime": 4 }
  },
  "error": {},
  "details": {
    "queue": { "status": "up", "waiting": 3, "responseTime": 4 }
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Terminus는 시도 자체를 실행하므로 <code>health.check([...])</code>에 직접 시도를 통과 할 수 있습니다 (<code>this.queueHealthIndicator.isHealthy('queue')</code>) 또는 위의 예로 기능에 감싸.</p>
</blockquote>
<h3 id="explicit-control-with-up-and-down">Explicit 제어() 및 다운()</h3>
<p>때때로 "건강"은 "작업이 던지지 않았다"는 것을 의미합니다. 직접 상태를 결정하려면 <code>up()</code> 또는 <code>down()</code>를 <code>attempt()</code>를 사용 대신 반환하십시오. 다음 표시기는 캐시가 연결되는 동안만 건강합니다.</p>
<pre data-lang='typescript title="cache.health.ts"'><code>@Injectable()
export class CacheHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    private readonly cache: CacheService,
  ) {}

  async isHealthy(key: string) {
    const indicator = this.healthIndicatorService.check(key);
    const isConnected = await this.cache.isConnected();

    if (!isConnected) {
      return indicator.down('cache unreachable');
    }

    return indicator.up();
  }
}</code></pre>
<p><code>up()</code>과 <code>down()</code> 모두 <code>message</code> 속성으로 추가된 결과에 부합되는 추가 데이터와 객체를 수용합니다.</p>
<h3 id="degraded-state">Degraded 상태</h3>
<p>모든 문제는 교체에서 애플리케이션을 복용을 만드지 않습니다. 예를 들어, 접근할 수없는 캐시가 느리지만 그것을 깨지지 않습니다. 이러한 경우, 지표는 <code>degraded()</code>을 반환 할 수 있습니다. degraded 지시자는 상태 검사를 실패하지 않습니다: 그것은 <code>info</code>의 밑에 목록으로 만들어, 전반적인 상태는 <code>'degraded'</code>이고, HTTP 상태 부호는 <code>200</code>를 체재합니다. Orchestrators는 트래픽을 올리는 것을 계속하고, 상태는 모니터링에서 볼 수 있습니다.</p>
<pre data-lang='typescript title="cache.health.ts"'><code>// Within the \`CacheHealthIndicator\`-class
if (!isConnected) {
  return indicator.degraded('cache unreachable, serving without cache');
}</code></pre>
<pre data-lang="json"><code>{
  "status": "degraded",
  "info": {
    "cache": { "status": "degraded", "message": "cache unreachable, serving without cache" }
  },
  "error": {},
  "details": {
    "cache": { "status": "degraded", "message": "cache unreachable, serving without cache" }
  }
}</code></pre>
<p><code>up()</code>과 <code>down()</code>처럼 <code>degraded()</code>는 추가 데이터 또는 메시지 문자열을 가진 객체를 허용합니다. 모든 지표가 <code>'down'</code>이기 때문에 전체 상태는 <code>'error'</code>입니다.</p>
<blockquote>
<p><code>up()</code>, <code>down()</code>, <code>degraded()</code>로 구성된 건강 지표를 경고하여 그 상태를 보고합니다. 이러한 지표에 의해 발생 오류는 버그로 처리되어, 건강 상태는 아닙니다. <code>503</code> 대신 <code>500</code> 응답에서 전체 상태 검사 및 결과를 낙관합니다. 표시가 발생 할 수 있는 작업을 포장하면 <code>attempt()</code>을 사용하여 <code>'down'</code> 상태에 던져진 오류를 변환합니다.</p>
</blockquote>
<h2 id="configuring-a-check">자주 묻는 질문</h2>
<p><code>attempt()</code>과 함께 구축 된 모든 체크는 <code>HealthCheckAttempt</code>를 반환합니다. 이것은 사용자 정의 지표뿐만 아니라 deprecated <code>HttpHealthIndicator</code>를 제외하고 내장 지표를 포함합니다. 시도가 실행되기 전에, 아래의 메소드를 chaining하여 구성할 수 있습니다. 그대에게는 그대가 아니라는 것을 주문한다.</p>
<p>매번 값은 밀리 초 또는 <code>'200ms'</code>, <code>'2s'</code> 또는 <code>'15m'</code>과 같은 문자열을 포함합니다.</p>
<h3 id="timeouts">Timeouts</h3>
<p><code>withTimeout()</code>는 시도가 걸릴 수 있습니다. 시간이 올 때, 표시기는 <code>'down'</code>로 표시되며 <code>AbortSignal</code>는 함수가 인수의 <code>signal</code> 속성으로 수신됩니다. <code>signal</code>는 <code>fetch()</code>의 아래 작업에 전달하므로, 배경에서 lingering보다는 취소됩니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1.5s'),
    () =&gt; this.queueHealthIndicator.isHealthy('queue'),
  ]);
}</code></pre>
<p>사용자 정의 표시기에서 큐가 1 초 이내에 응답하지 않으면 상태 검사는 다음과 같은 결과와 응답합니다.</p>
<pre data-lang="json"><code>{
  "status": "error",
  "info": {
    "database": { "status": "up", "responseTime": 12 }
  },
  "error": {
    "queue": { "status": "down", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  },
  "details": {
    "database": { "status": "up", "responseTime": 12 },
    "queue": { "status": "down", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  }
}</code></pre>
<blockquote>
<p>경고 내장 데이터베이스, 마이크로서비스 및 gRPC 지표의 <code>timeout</code> 옵션 (예 : <code>this.db.pingCheck('database', { timeout: 1500 })</code>)가 deprecated. Chain <code>.withTimeout()</code> 대신 반환된 시도에.</p>
</blockquote>
<h3 id="caching">캐싱</h3>
<p>관현악기는 일반적으로 몇 초마다 오염된 상태 검사를 실시하고, 몇몇 검사는 각 요청에 따라 실행할 너무 비싸다. <code>cacheFor()</code>는 주어진 시간 동안 시도의 결과를 캐시합니다. 신선한 결과가 존재하지만, 함수는 다시 실행되지 않고 동시적인 상태 검사는 단일 in-flight 실행을 공유합니다. 캐시는 요청을 통해 공유되며 지표 키에 의해 키워집니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1.5s').cacheFor('5s'),
  ]);
}</code></pre>
<p>캐시에서 제공되는 결과는 <code>cachedResponse: true</code>로 표시됩니다.</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "database": { "status": "up", "responseTime": 12, "cachedResponse": true }
  },
  "error": {},
  "details": {
    "database": { "status": "up", "responseTime": 12, "cachedResponse": true }
  }
}</code></pre>
<h3 id="slow-checks">느린 체크</h3>
<p>아직도 답변이 아니라 천천히 <code>'down'</code>이 아닙니다. <code>degradedAfter()</code>는 <code>'up'</code> 대신 <code>'degraded'</code>로 시도를 표시하지만 주어진 시간을 더 이상 걸립니다. <code>withTimeout()</code>와 <code>'down'</code>이 느리게 되면 결정할 수 있습니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    // &lt; 200ms: up, 200-1000ms: degraded, &gt; 1000ms: down
    () =&gt; this.db.pingCheck('database').degradedAfter('200ms').withTimeout('1s'),
  ]);
}</code></pre>
<p>800 밀리 초 후에 데이터베이스 답변이면 상태 검사는 상태 코드 <code>200</code>과 여전히 응답하지만 <code>'degraded'</code> 상태 (<a href="#/reliability/terminus#degraded-state">Degraded state</a> 참조)를보고합니다.</p>
<pre data-lang="json"><code>{
  "status": "degraded",
  "info": {
    "database": { "status": "degraded", "responseTime": 800 }
  },
  "error": {},
  "details": {
    "database": { "status": "degraded", "responseTime": 800 }
  }
}</code></pre>
<h3 id="non-critical-checks">비범성 검사</h3>
<p>일부 의존성은 요청을 제공하지 않습니다. <code>emails</code> 큐가 비정치가 없다면, 예를 들어 <code>emails</code>은 나중에 보내지만 여전히 작동합니다. 상태 검사에 문제가 보고 싶으신가요? 관현관은 교체에서 애플리케이션을 갖지 못합니다. <code>degradedOnFailure()</code>는 <code>'down'</code> 대신 <code>'degraded'</code>로 실패한 시도를 나타냅니다. 이 오류를 발생시키고, 타임아웃에 적용된다. 오류 메시지는 결과에 있습니다.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1.5s'),
    () =&gt; this.queueHealthIndicator.isHealthy('queue').degradedOnFailure(),
  ]);
}</code></pre>
<p>큐가 시간에 응답하지 않는 경우, 상태 검사는 상태 코드 <code>200</code>과 다음 결과와 응답합니다:</p>
<pre data-lang="json"><code>{
  "status": "degraded",
  "info": {
    "database": { "status": "up", "responseTime": 12 },
    "queue": { "status": "degraded", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  },
  "error": {},
  "details": {
    "database": { "status": "up", "responseTime": 12 },
    "queue": { "status": "degraded", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  }
}</code></pre>
<p>동일한 시도에 두 가지 방법을 결합 할 수 있습니다. 느린 시도와 실패 시도는 <code>'degraded'</code> 모두입니다. 실패한 것은 <code>message</code>가 있습니다.</p>
<h3 id="additional-data">추가 데이터</h3>
<p>세 가지 방법은 확인 결과에 자신의 데이터를 추가합니다.</p>
<ul>
<li><code>withData()</code>은 정적 데이터를 각 결과에 추가합니다.</li>
<li><code>withSuccessData()</code>는 시도 기능에 의해 반환된 값에서 데이터를 선택합니다. 체크가 성공할 때.</li>
<li><code>withFailureData()</code>는 오류에서 데이터를 선택, 체크가 실패했을 때.</li>
</ul>
<pre data-lang="typescript"><code>this.healthIndicatorService
  .check('payments')
  .attempt(() =&gt; this.payments.ping())
  .withData({ owner: 'team-billing' })
  .withSuccessData((result) =&gt; ({ region: result.region }))
  .withFailureData((error) =&gt; ({ code: (error as PaymentError).code }));</code></pre>
<p>결제 서비스는 연결이 거부되면, 결과는 다음과 같습니다.</p>
<pre data-lang="json"><code>{
  "status": "error",
  "info": {},
  "error": {
    "payments": { "status": "down", "message": "connect ECONNREFUSED 10.0.0.7:443", "owner": "team-billing", "code": "ECONNREFUSED", "responseTime": 4 }
  },
  "details": {
    "payments": { "status": "down", "message": "connect ECONNREFUSED 10.0.0.7:443", "owner": "team-billing", "code": "ECONNREFUSED", "responseTime": 4 }
  }
}</code></pre>
<p><code>withSuccessData()</code> 및 <code>withFailureData()</code>는 동기화 또는 동기화 기능을 허용하거나 객체. 이 방법은 예를 들어 <code>this.db.pingCheck('database').withData({ owner: 'team-billing' })</code>에 내장 표시 표시기에서 작동.</p>
<p>데이터를 추가할 때 다음을 지키십시오:</p>
<ul>
<li>동일한 방법으로 통화가 합병되고, 마지막 승리.</li>
<li>키 <code>status</code>, <code>responseTime</code> 및 <code>cachedResponse</code>는 Terminus에 의해 예약됩니다. 데이터에서 무시되고 경고는 표시 당 한 번 기록됩니다.</li>
</ul>
<h2 id="logging">로깅</h2>
<p>기본적으로, Terminus는 상태 검사가 실패할 때 오류를 로그합니다. 우아한 폐쇄 시간 아웃이 구성되면 폐쇄의 진행 상황을 기록합니다. <code>TerminusModule.forRoot()</code> 메서드는 오류가 로그온된 방법에 대한 더 많은 제어를 제공하고, 완전히 로깅을 수행 할 수 있습니다.</p>
<p>사용자 정의 로거, <code>TerminusLogger</code>을 만들기를 통해 당신을 걸어. 이 로거는 내장 <code>ConsoleLogger</code>를 확장, 그래서 당신은 거버의 일부가 과도하게 할 수 있습니다.</p>
<blockquote>
<p>Nest의 사용자 정의 로그에 대해 더 자세히 알아 보려면 사용자 정의 로그를 주입하십시오. <a href="#/application/logger#injecting-a-custom-logger">↗ injecting a custom logger</a></p>
</blockquote>
<pre data-lang='typescript title="terminus-logger.service.ts"'><code>import { Injectable, Scope, ConsoleLogger } from '@nestjs/common';

@Injectable({ scope: Scope.TRANSIENT })
export class TerminusLogger extends ConsoleLogger {
  error(message: any, stack?: string, context?: string): void;
  error(message: any, ...optionalParams: any[]): void;
  error(
    message: unknown,
    stack?: unknown,
    context?: unknown,
    ...rest: unknown[]
  ): void {
    // Override how error messages are logged here
  }
}</code></pre>
<p>사용자 정의 로그를 만들면 <code>TerminusModule.forRoot()</code>로 전달하십시오.</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
imports: [
  TerminusModule.forRoot({
    logger: TerminusLogger,
  }),
],
})
export class HealthModule {}</code></pre>
<p>오류 메시지를 포함하여 Terminus에서 모든 로그 메시지를 억제하려면 <code>logger</code> 옵션을 <code>false</code>로 설정하십시오.</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
imports: [
  TerminusModule.forRoot({
    logger: false,
  }),
],
})
export class HealthModule {}</code></pre>
<p>또한, 상태 검사 오류가 로그에 표시된 방법을 구성할 수 있습니다.</p>
<table>
<thead>
<tr>
<th align="left">오류 로그 스타일</th>
<th align="left">설명</th>
<th align="left">예제</th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>json</code> (기본값)</td>
<td align="left">체크가 실패할 때 상태 검사 결과의 요약을 인쇄합니다.</td>
<td align="left"><figure><img alt="Health checks" loading="lazy" src="assets/Terminus_Error_Log_Json.png"/></figure></td>
</tr>
<tr>
<td align="left"><code>pretty</code></td>
<td align="left">검사가 실패할 때, 성공적으로 강조하고 실패한 결과가 형식화 된 상자의 상태 검사 결과 요약을 인쇄합니다.</td>
<td align="left"><figure><img alt="Health checks" loading="lazy" src="assets/Terminus_Error_Log_Pretty.png"/></figure></td>
</tr>
</tbody></table>
<p>로그 스타일을 변경하려면 <code>errorLogStyle</code> 구성 옵션을 사용하십시오.</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
  imports: [
    TerminusModule.forRoot({
      errorLogStyle: 'pretty',
    }),
  ]
})
export class HealthModule {}</code></pre>
<h2 id="graceful-shutdown-timeout">Graceful 폐쇄 타임 아웃</h2>
<p>애플리케이션이 종료를 postpone에 필요한 경우, Terminus는 <code>gracefulShutdownTimeoutMs</code> 옵션 (밀리 초, <code>0</code> 기본)으로 당신을 위해 처리 할 수 있습니다. 이 설정은 쿠버네티스와 같은 관현악관과 특히 유용합니다. 읽음 체크 간격보다 약간 더 지연을 설정하면 컨테이너를 종료 할 때 <code>0</code> 가동 시간을 달성 할 수 있습니다. 종료 신호가 수신되면 <code>503</code> 상태 코드가있는 상태 검사 보고서 <code>'shutting_down'</code>를보고 있으므로 오케스트라터는 지연 중에 애플리케이션이 불쾌한 요청을 완료하는 동안 새로운 트래픽을 routing 중지합니다.</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
  imports: [
    TerminusModule.forRoot({
      gracefulShutdownTimeoutMs: 1000,
    }),
  ]
})
export class HealthModule {}</code></pre>
<blockquote>
<p>경고 지연은 <code>SIGTERM</code>에만 적용됩니다. 쿠버네티스와 같은 신호 오케스트라는 컨테이너를 중지할 때 보냅니다. 다른 신호 (e.g. <code>SIGINT</code>는 <code>Ctrl+C</code>에서 여전히 상태 검사를 <code>'shutting_down'</code>로 전환하지만 즉시 애플리케이션을 종료합니다. 종료 후크가 활성화되었는지 확인하십시오. 그렇지 않으면, Terminus는 신호를받지 않습니다. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ shutdown hooks</a></p>
</blockquote>
<h2 id="swagger-documentation">Swagger 문서 설명.</h2>
<p><code>@nestjs/swagger</code> 패키지가 설치되면 <code>@HealthCheck()</code> 데코레이터 문서가 당신을 위해 엔드포인트를 저장합니다. <code>200</code>와 <code>503</code> 응답을 설명하고 상태 검사 엔드 포인트 공유를 모두 두 개의 스키마를 등록합니다. <code>TerminusHealthCheckResult</code> 및 <code>TerminusHealthIndicatorResult</code>.</p>
<p>endpoint에 대한 문서를 끄려면 <code>swaggerDocumentation</code> 옵션을 <code>false</code>로 설정하십시오.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck({ swaggerDocumentation: false })
check() {
  return this.health.check([]);
}</code></pre>
<h2 id="bundling">번들링</h2>
<p>Terminus는 <code>import()</code>를 가진 그것의 선택적인 동료 종속 (예를 들면, <code>@nestjs/typeorm</code> 또는 <code>@nestjs/mongoose</code>)를 적재합니다, 그래서 뭉치는 그(것)들을 포함할 수 있습니다. 빌드가 <code>node_modules</code> 외부를 유지하면 Nest CLI의 기본값인 경우 아무것도 할 필요가 없습니다.</p>
<p>의존성으로 애플리케이션을 묶으면 번들러도 설치되지 않은 옵션 피어 의존성에 대해 볼 수 있으며 빌드가 실패합니다. 외부로 패키지를 표시하십시오. 예를 들어, esbuild:</p>
<pre data-lang="typescript"><code>await build({
  entryPoints: ['dist/main.js'],
  bundle: true,
  platform: 'node',
  external: ['@nestjs/mongoose', '@nestjs/sequelize', '@mikro-orm/core'],
});</code></pre>
<p>webpack 또는 Rspack을 사용하면 <code>externals</code> 옵션 또는 <code>IgnorePlugin</code>를 사용합니다. 롤업, 롤다운 및 Vite는 기본적으로 외부를 해결할 수 없습니다.</p>
<p><code>@nestjs/swagger</code> 패키지는 예외입니다. Terminus는 <code>require()</code>로로드되며 웹팩만 다음과 같습니다. 다른 번들러와 함께 <code>@nestjs/swagger</code> 외부를 유지하거나, 상태 검사 엔드포인트는 Swagger 문서에 누락됩니다. 그들은 또한 esbuild로 내장 된 CommonJS 번들에서 누락되어, <code>platform: 'node'</code>의 기본 출력, Terminus가 패키지를로드 할 수 없기 때문에. <a href="#/reliability/terminus#swagger-documentation">↗ Swagger documentation</a></p>
<h2 id="testing">테스트</h2>
<p>애플리케이션을 테스트하려면 실패 의존도를보고, 최종 테스트에서 지표를 대체 : <a href="#/fundamentals/testing#end-to-end-testing">↗ end-to-end test</a></p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(QueueHealthIndicator)
  .useValue({
    isHealthy: () =&gt; ({ queue: { status: 'down', message: 'queue unreachable' } }),
  })
  .compile();

const app = moduleRef.createNestApplication();
await app.init();

await request(app.getHttpServer()).get('/health').expect(503);</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@nestjs/terminus</code>은 ES 모듈로 게시됩니다. 테스트가 Jest에서 실행되면 <a href="#/migration-guide#testing-stack">마이그레이션 가이드</a>를 참조하십시오.</p>
</blockquote>
<h2 id="observability">관측 가능성 개요</h2>
<p>상태 검사는 관현관에 대한 하나의 질문에 답합니다. 이 인스턴스는 트래픽을 얻을 수 있습니까? 마지막 배포 후 더 느리게 되었거나, 읽음 프로브가 바쁘게 실패한 경우를 알려지지 않습니다. <a href="https://www.observe.nestjs.com/?ref=docs-terminus">NestJS Observe</a>, 공식 관찰 플랫폼, 나머지를 기록 - 요청, 작업, 오류, 쿼리 및 추적, CPU, 메모리 및 이벤트 루프 지연 각 인스턴스 내부에서 샘플 - 그리고이 장의 체크와 함께 설정 작업의 두.</p>
<p>Probes는 건강 엔드 포인트를 매 몇 초마다 호출하고, 왼쪽, 그들은 요청 메트릭에서 실제 트래픽을 버리. SDK의 <code>http.ignore</code> 옵션으로 나눕니다. (이제노이즈 작업을 무시하십시오): <a href="#/observability/sdk#ignoring-noisy-operations">↗ Ignoring noisy operations</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>ObserveModule.forRoot({
  // ...
  http: { ignore: ['/health'] },
});</code></pre>
<p>의향을 확인하는 것은 아무것도 제공하지 않습니다. 시계 주변을 실행하는 애플리케이션을 위해, 내장 된 경고 이메일이 조용한 경우 또는 오류율은 무료 계층을 포함한 모든 계획에 비정상적으로 변합니다. 관찰 가능한 장보기. <a href="#/observability/overview">↗ 관측 가능성 개요</a></p>
<h2 id="more-examples">더 많은 예제</h2>
<p>주방 싱크 샘플은이 장의 대부분을 결합하는 작은 애플리케이션입니다 : 생동감과 읽음 검사, 내장 및 사용자 정의 건강 지표, <code>'degraded'</code> 상태 및 테스트. 그것은 데이터베이스가 없습니다. <a href="https://github.com/nestjs/terminus/tree/master/sample/000-kitchen-sink-app">↗ kitchen sink sample</a></p>
<p>더 많은 작업 예제, 내장 된 건강 지표 당 하나, Terminus 샘플 디렉터리에서 사용할 수 있습니다. <a href="https://github.com/nestjs/terminus/tree/master/sample">↗ Terminus samples directory</a></p>
`,
  en: `<p>The Terminus integration provides <strong>readiness/liveness</strong> health checks. Health checks are crucial in complex backend setups. In web development, a health check usually consists of a dedicated address, for example, <code>https://my-website.com/health/readiness</code>.
A service or component of your infrastructure (e.g., <a href="https://kubernetes.io/">Kubernetes</a>) checks this address continuously. Depending on the HTTP status code returned from a <code>GET</code> request to this address, the service takes action when it receives an "unhealthy" response.
Because the definition of "healthy" or "unhealthy" varies with the type of service you provide, the <strong>Terminus</strong> integration offers a set of <strong>health indicators</strong>.</p>
<p>For example, if your web server uses MongoDB to store its data, whether MongoDB is still up and running is vital information.
In that case, you can use the <code>MongooseHealthIndicator</code>. Once configured (as described below), your health check address returns
a healthy or unhealthy HTTP status code, depending on whether MongoDB is running.</p>
<h2 id="getting-started">Getting started</h2>
<p>To get started with <code>@nestjs/terminus</code>, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/terminus</code></pre>
<h2 id="setting-up-a-health-check">Setting up a health check</h2>
<p>A health check represents a summary of <strong>health indicators</strong>. A health indicator checks whether a service is in a healthy or unhealthy state. A health check is positive if all the assigned health indicators are up and running.</p>
<p>To get started with our first health check, let's create the <code>HealthModule</code> and add the <code>TerminusModule</code> to its <code>imports</code> array.</p>
<blockquote>
<p><strong>Hint</strong> To create the module using the <a href="#/cli/overview">Nest CLI</a>, run the <code>$ nest g module health</code> command.</p>
</blockquote>
<pre data-lang='typescript title="health.module.ts"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';

@Module({
  imports: [TerminusModule]
})
export class HealthModule {}</code></pre>
<p>Health checks are executed by a <a href="#/controllers">controller</a>, which you can generate with the <a href="#/cli/overview">Nest CLI</a>.</p>
<pre data-lang="bash"><code>$ nest g controller health</code></pre>
<blockquote>
<p><strong>Hint</strong> We highly recommend enabling shutdown hooks in your application. When they are enabled, the Terminus integration uses this lifecycle event to report the <code>'shutting_down'</code> status and to apply the <a href="#/reliability/terminus#graceful-shutdown-timeout">graceful shutdown timeout</a>. Learn more in the <a href="#/fundamentals/lifecycle-events#application-shutdown">application shutdown</a> section.</p>
</blockquote>
<h2 id="liveness-and-readiness">Liveness and readiness</h2>
<p>Once you have installed <code>@nestjs/terminus</code>, imported the <code>TerminusModule</code>, and created a new controller, you are ready to create a health check.</p>
<p>Orchestrators such as Kubernetes ask two different questions, so most applications have two health checks:</p>
<ul>
<li><strong>Liveness</strong>: is the process broken? If this check fails, the orchestrator restarts the container. Don't check dependencies here. A restart doesn't repair a database that is down.</li>
<li><strong>Readiness</strong>: can the application serve requests right now? If this check fails, the orchestrator stops sending traffic until the check passes again. Check the dependencies the application can't work without.</li>
</ul>
<pre data-lang='typescript title="health.controller.ts"'><code>import { Controller, Get } from '@nestjs/common';
import { HealthCheckService, FetchHealthIndicator, DiskHealthIndicator, HealthCheck } from '@nestjs/terminus';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private http: FetchHealthIndicator,
    private disk: DiskHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([
      () =&gt; this.http.pingCheck('payments', 'https://payments.example.com/health'),
      () =&gt; this.disk.checkStorage('storage', { path: '/', thresholdPercent: 0.9 }),
    ]);
  }
}</code></pre>
<pre data-lang='javascript title="health.controller.js"'><code>import { Controller, Dependencies, Get } from '@nestjs/common';
import { HealthCheckService, FetchHealthIndicator, DiskHealthIndicator, HealthCheck } from '@nestjs/terminus';

@Controller('health')
@Dependencies(HealthCheckService, FetchHealthIndicator, DiskHealthIndicator)
export class HealthController {
  constructor(health, http, disk) {
    this.health = health;
    this.http = http;
    this.disk = disk;
  }

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([
      () =&gt; this.http.pingCheck('payments', 'https://payments.example.com/health'),
      () =&gt; this.disk.checkStorage('storage', { path: '/', thresholdPercent: 0.9 }),
    ]);
  }
}</code></pre>
<p>The liveness check has no indicators: an answer shows that the process is alive. You can still add indicators that only look at the process itself, such as the <a href="#/reliability/terminus#memory-health-indicator">memory health indicator</a>.</p>
<p>If the payment API answers and less than 90% of the disk is used, the route at <code>http://localhost:3000/health/ready</code> returns
the following object with a <code>200</code> status code:</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "payments": { "status": "up", "responseTime": 87 },
    "storage": { "status": "up", "responseTime": 1 }
  },
  "error": {},
  "details": {
    "payments": { "status": "up", "responseTime": 87 },
    "storage": { "status": "up", "responseTime": 1 }
  }
}</code></pre>
<p>The <code>@nestjs/terminus</code> package exports the type of this response object as <code>HealthCheckResult</code>.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>status</code></td>
<td>If any health indicator failed, the status is <code>'error'</code>. If no indicator failed but at least one is <code>'degraded'</code>, the status is <code>'degraded'</code>. If the Nest application is shutting down but still accepting HTTP requests, the status is <code>'shutting_down'</code>.</td>
<td><code>'error' | 'ok' | 'degraded' | 'shutting_down'</code></td>
</tr>
<tr>
<td><code>info</code></td>
<td>Object containing information about each health indicator whose status is <code>'up'</code> or <code>'degraded'</code>, in other words, "still serving".</td>
<td><code>object</code></td>
</tr>
<tr>
<td><code>error</code></td>
<td>Object containing information about each health indicator whose status is <code>'down'</code>, in other words, "unhealthy".</td>
<td><code>object</code></td>
</tr>
<tr>
<td><code>details</code></td>
<td>Object containing information about every health indicator.</td>
<td><code>object</code></td>
</tr>
</tbody></table>
<p>The status of the health check follows from its indicators:</p>
<table>
<thead>
<tr>
<th>Indicators</th>
<th><code>status</code></th>
<th>HTTP status code</th>
</tr>
</thead>
<tbody><tr>
<td>All <code>'up'</code></td>
<td><code>'ok'</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td>At least one <code>'degraded'</code>, none <code>'down'</code></td>
<td><code>'degraded'</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td>At least one <code>'down'</code></td>
<td><code>'error'</code></td>
<td><code>503</code></td>
</tr>
</tbody></table>
<h2 id="built-in-health-indicators">Built-in health indicators</h2>
<p>Because many applications need similar health indicators, <a href="https://github.com/nestjs/terminus"><code>@nestjs/terminus</code></a> provides a set of predefined indicators:</p>
<table>
<thead>
<tr>
<th>Indicator</th>
<th>Checks that</th>
<th>Required packages</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/reliability/terminus#http-health-check"><code>FetchHealthIndicator</code></a> (replaces the deprecated <code>HttpHealthIndicator</code>)</td>
<td>an HTTP endpoint answers</td>
<td>none</td>
</tr>
<tr>
<td><a href="#/reliability/terminus#typeorm-health-indicator"><code>TypeOrmHealthIndicator</code></a></td>
<td>the database answers a query</td>
<td><code>@nestjs/typeorm</code>, <code>typeorm</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>MongooseHealthIndicator</code></a></td>
<td>the database answers a ping</td>
<td><code>@nestjs/mongoose</code>, <code>mongoose</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>SequelizeHealthIndicator</code></a></td>
<td>the database answers a query</td>
<td><code>@nestjs/sequelize</code>, <code>sequelize</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>MikroOrmHealthIndicator</code></a></td>
<td>the database answers a query</td>
<td><code>@mikro-orm/nestjs</code>, <code>@mikro-orm/core</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#other-database-indicators"><code>PrismaHealthIndicator</code></a></td>
<td>the database answers a query</td>
<td><code>@prisma/client</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#microservice-health-indicator"><code>MicroserviceHealthIndicator</code></a></td>
<td>a microservice transport connects</td>
<td><code>@nestjs/microservices</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#grpc-health-indicator"><code>GRPCHealthIndicator</code></a></td>
<td>a gRPC service reports <code>SERVING</code></td>
<td><code>@nestjs/microservices</code>, <code>@grpc/grpc-js</code>, <code>@grpc/proto-loader</code></td>
</tr>
<tr>
<td><a href="#/reliability/terminus#memory-health-indicator"><code>MemoryHealthIndicator</code></a></td>
<td>the process stays below a memory limit</td>
<td>none</td>
</tr>
<tr>
<td><a href="#/reliability/terminus#disk-health-indicator"><code>DiskHealthIndicator</code></a></td>
<td>the disk stays below a usage limit</td>
<td>none</td>
</tr>
</tbody></table>
<p>Terminus only loads the packages of the indicators you inject.</p>
<h2 id="http-health-check">HTTP health check</h2>
<p>The <code>FetchHealthIndicator</code> checks an HTTP endpoint with the native <code>fetch()</code> function:</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.http.pingCheck('nestjs-docs', 'https://docs.nestjs.com'),
  ]);
}</code></pre>
<p>If the address answers with a <code>2xx</code> status code within one second, the indicator is <code>'up'</code>.</p>
<h3 id="check-for-specific-http-response-codes">Check for specific HTTP response codes</h3>
<p>In certain cases, you might want to check for specific criteria and validate the response. For example, assume
<code>https://my-external-service.com</code> returns a <code>204</code> response code. With the <code>verify</code> option, you can
check for that response code specifically and treat all other codes as unhealthy.</p>
<p><code>verify</code> is a function (sync or async) that receives the response and returns a boolean indicating whether
it is considered healthy (<code>true</code>) or unhealthy (<code>false</code>).</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt;
      this.http.pingCheck('my-external-service', 'https://my-external-service.com', {
        verify: (res) =&gt; res.status === 204,
      }),
  ]);
}</code></pre>
<p>If the service answers with an unhealthy response, the <code>statusCode</code> and <code>statusText</code> of that response are added to the result.</p>
<h3 id="use-another-http-client">Use another HTTP client</h3>
<p>By default, the request is sent with the native <code>fetch()</code> function. To use your own HTTP client, pass a function with the <code>fetch</code> option.</p>
<p>With <a href="#/application/http-client"><code>@nestjs/http-client</code></a>, pass the <code>request()</code> method:</p>
<pre data-lang="typescript"><code>this.http.pingCheck('billing', 'https://billing.example.com/health', {
  fetch: this.httpClient.request,
});</code></pre>
<p>The client throws on a <code>4xx</code> or <code>5xx</code> response, and by default retries some of them, such as a <code>503</code>, within the timeout of the check. To check such a response with <code>verify</code>, set <code>throwOnHttpError</code> and <code>retry</code> to <code>false</code>:</p>
<pre data-lang="typescript"><code>this.http.pingCheck('billing', 'https://billing.example.com/health', {
  fetch: (url, init) =&gt; this.httpClient.request(url, { ...init, throwOnHttpError: false, retry: false }),
  verify: (res) =&gt; res.status === 503,
});</code></pre>
<p>With <code>@nestjs/axios</code>, turn the Observable into a Promise:</p>
<pre data-lang="typescript"><code>this.http.pingCheck('billing', 'https://billing.example.com/health', {
  fetch: (url, init) =&gt; lastValueFrom(this.httpService.request({ url, ...init })),
});</code></pre>
<blockquote>
<p><strong>Warning</strong> The <code>HttpHealthIndicator</code>, which requires the <code>@nestjs/axios</code> package, is deprecated. Use the <code>FetchHealthIndicator</code> instead.</p>
</blockquote>
<h2 id="typeorm-health-indicator">TypeOrm health indicator</h2>
<p>Terminus lets you add database checks to your health check. Before using this health indicator, read the
<a href="#/data/typeorm">database</a> chapter and make sure your application's database connection is established.</p>
<blockquote>
<p><strong>Hint</strong> Behind the scenes, the <code>TypeOrmHealthIndicator</code> executes a <code>SELECT 1</code> SQL command, which is commonly used to verify whether the database is still alive. For Oracle databases, it uses <code>SELECT 1 FROM DUAL</code>, and for SAP HANA, <code>SELECT now() FROM dummy</code>.</p>
</blockquote>
<p>Inject the <code>TypeOrmHealthIndicator</code> into your <code>HealthController</code> and add it to the health check:</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1s'),
  ]);
}</code></pre>
<p>If your database is reachable, a <code>GET</code> request to <code>http://localhost:3000/health</code> returns the following JSON result:</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "database": { "status": "up", "responseTime": 12 }
  },
  "error": {},
  "details": {
    "database": { "status": "up", "responseTime": 12 }
  }
}</code></pre>
<p>If your application uses <a href="#/data/typeorm#multiple-databases">multiple databases</a>, inject each
data source into your <code>HealthController</code>. Then, pass the data source reference to the <code>TypeOrmHealthIndicator</code> using the <code>connection</code> option.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: TypeOrmHealthIndicator,
    @InjectDataSource('albumsConnection')
    private albumsConnection: DataSource,
    @InjectDataSource()
    private defaultConnection: DataSource,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () =&gt; this.db.pingCheck('albums-database', { connection: this.albumsConnection }).withTimeout('1s'),
      () =&gt; this.db.pingCheck('database', { connection: this.defaultConnection }).withTimeout('1s'),
    ]);
  }
}</code></pre>
<h2 id="other-database-indicators">Other database indicators</h2>
<p>The other database indicators work like the <code>TypeOrmHealthIndicator</code>. Inject the indicator and add its check:</p>
<pre data-lang="typescript"><code>this.mongoose.pingCheck('mongodb');
this.sequelize.pingCheck('database');
this.mikroOrm.pingCheck('database');
this.prisma.pingCheck('database', this.prismaClient);</code></pre>
<h2 id="disk-health-indicator">Disk health indicator</h2>
<p>The <code>DiskHealthIndicator</code> checks how much storage is in use. To get started, inject the <code>DiskHealthIndicator</code>
into your <code>HealthController</code>. The following example checks the storage used by the path <code>/</code> (on Windows, use <code>C:\\\\</code>).
If more than 50% of the total storage space is used, the health check reports an unhealthy state.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.disk.checkStorage('storage', { path: '/', thresholdPercent: 0.5 }),
  ]);
}</code></pre>
<p>The <code>DiskHealthIndicator.checkStorage()</code> method can also check against a fixed amount of space.
The following example is unhealthy if the storage used by the path <code>/</code> exceeds 250GB.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.disk.checkStorage('storage', { path: '/', threshold: '250gb' })
  ]);
}</code></pre>
<h2 id="memory-health-indicator">Memory health indicator</h2>
<p>Use the <code>MemoryHealthIndicator</code> to make sure your process doesn't exceed a certain memory limit.
The following example checks the heap of your process.</p>
<blockquote>
<p><strong>Hint</strong> The heap is the portion of memory where dynamically allocated memory resides. <code>checkHeap()</code> compares the <code>heapUsed</code> value reported by <code>process.memoryUsage()</code> (the V8 heap memory currently in use) against the given threshold: a number of bytes or a string such as <code>'512kb'</code>, <code>'150mb'</code> or <code>'2gb'</code>.</p>
</blockquote>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.memory.checkHeap('memory_heap', '150mb'),
  ]);
}</code></pre>
<p>You can also verify the RSS of your process with <code>MemoryHealthIndicator.checkRSS()</code>. The following example
returns an unhealthy response code if your process has more than 150MB allocated.</p>
<blockquote>
<p><strong>Hint</strong> RSS (Resident Set Size) shows how much memory is allocated to the process and held in RAM.
It doesn't include memory that is swapped out. It does include memory from shared libraries, as long as the pages from
those libraries are actually in memory, as well as all stack and heap memory.</p>
</blockquote>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.memory.checkRSS('memory_rss', '150mb'),
  ]);
}</code></pre>
<h2 id="microservice-health-indicator">Microservice health indicator</h2>
<p>The <code>MicroserviceHealthIndicator</code> checks that your application can connect to a <a href="#/microservices/basics">microservice transport</a>, such as Redis, NATS, or TCP. It requires the <code>@nestjs/microservices</code> package and the package of the transport.</p>
<p>Pass the same <code>transport</code> and <code>options</code> that you use for the client of that transport. The following example checks a Redis server:</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt;
      this.microservice.pingCheck&lt;RedisOptions&gt;('redis', {
        transport: Transport.REDIS,
        options: { host: 'localhost', port: 6379 },
      }),
  ]);
}</code></pre>
<p>If the connection isn't established within one second, the indicator is <code>'down'</code>.</p>
<h2 id="grpc-health-indicator">gRPC health indicator</h2>
<p>The <code>GRPCHealthIndicator</code> checks a <a href="#/microservices/grpc">gRPC</a> service that implements the standard <a href="https://github.com/grpc/grpc/blob/master/doc/health-checking.md">gRPC health checking protocol</a>. It requires the <code>@nestjs/microservices</code>, <code>@grpc/grpc-js</code>, and <code>@grpc/proto-loader</code> packages.</p>
<p>The second argument is the name of the service to ask for. The indicator is <code>'up'</code> if the service reports <code>SERVING</code> within one second.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class

@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt;
      this.grpc.checkService&lt;GrpcOptions&gt;('hero_service', 'hero.health.v1', {
        url: 'localhost:5000',
      }),
  ]);
}</code></pre>
<h2 id="custom-health-indicator">Custom health indicator</h2>
<p>In some cases, the predefined health indicators provided by <code>@nestjs/terminus</code> don't cover all of your health check requirements. In that case, you can create a custom health indicator.</p>
<p>Most health indicators follow the same pattern: run an operation, then mark the indicator as <code>'up'</code> if it succeeds and as <code>'down'</code> if it fails. The <code>HealthIndicatorService</code> implements this pattern with <code>attempt()</code>. To show how an indicator is structured, we will create an example <code>QueueHealthIndicator</code>. It has the state <code>'up'</code> as long as the <code>emails</code> <a href="#/application/queues">queue</a> answers within one second.</p>
<pre data-lang='typescript title="queue.health.ts"'><code>import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { HealthIndicatorService } from '@nestjs/terminus';
import { Queue } from 'bullmq';

@Injectable()
export class QueueHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    @InjectQueue('emails') private readonly queue: Queue,
  ) {}

  isHealthy(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(() =&gt; this.queue.getWaitingCount())
      .withSuccessData((waiting) =&gt; ({ waiting }))
      .withTimeout('1s');
  }
}</code></pre>
<pre data-lang='javascript title="queue.health.js"'><code>import { getQueueToken } from '@nestjs/bullmq';
import { Injectable, Dependencies } from '@nestjs/common';
import { HealthIndicatorService } from '@nestjs/terminus';

@Injectable()
@Dependencies(HealthIndicatorService, getQueueToken('emails'))
export class QueueHealthIndicator {
  constructor(healthIndicatorService, queue) {
    this.healthIndicatorService = healthIndicatorService;
    this.queue = queue;
  }

  isHealthy(key) {
    return this.healthIndicatorService
      .check(key)
      .attempt(() =&gt; this.queue.getWaitingCount())
      .withSuccessData((waiting) =&gt; ({ waiting }))
      .withTimeout('1s');
  }
}</code></pre>
<p><code>attempt()</code> accepts a sync or async function and marks the indicator as <code>'up'</code> once it resolves. <code>withSuccessData()</code> receives the value the function returned and chooses the data that is added to the result (see <a href="#/reliability/terminus#additional-data">Additional data</a>). If the function throws, the indicator is marked as <code>'down'</code> and the error message is added to the result. In both cases, the time the function took is reported as <code>responseTime</code>. <code>withTimeout()</code> limits the time the attempt can take (see <a href="#/reliability/terminus#configuring-a-check">Configuring a check</a>).</p>
<p>Next, register the health indicator as a provider:</p>
<pre data-lang='typescript title="health.module.ts"'><code>import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller.js';
import { QueueHealthIndicator } from './queue.health.js';

@Module({
  controllers: [HealthController],
  imports: [TerminusModule, BullModule.registerQueue({ name: 'emails' })],
  providers: [QueueHealthIndicator],
})
export class HealthModule {}</code></pre>
<p>The last step is to add the new health indicator to the health check endpoint:</p>
<pre data-lang='typescript title="health.controller.ts"'><code>import { HealthCheckService, HealthCheck } from '@nestjs/terminus';
import { Controller, Get } from '@nestjs/common';
import { QueueHealthIndicator } from './queue.health.js';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private queueHealthIndicator: QueueHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  healthCheck() {
    return this.health.check([
      () =&gt; this.queueHealthIndicator.isHealthy('queue'),
    ]);
  }
}</code></pre>
<pre data-lang='javascript title="health.controller.js"'><code>import { HealthCheckService, HealthCheck } from '@nestjs/terminus';
import { Controller, Dependencies, Get } from '@nestjs/common';
import { QueueHealthIndicator } from './queue.health.js';

@Controller('health')
@Dependencies(HealthCheckService, QueueHealthIndicator)
export class HealthController {
  constructor(health, queueHealthIndicator) {
    this.health = health;
    this.queueHealthIndicator = queueHealthIndicator;
  }

  @Get()
  @HealthCheck()
  healthCheck() {
    return this.health.check([
      () =&gt; this.queueHealthIndicator.isHealthy('queue'),
    ]);
  }
}</code></pre>
<p>If the queue answers in time, the health check returns the following result:</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "queue": { "status": "up", "waiting": 3, "responseTime": 4 }
  },
  "error": {},
  "details": {
    "queue": { "status": "up", "waiting": 3, "responseTime": 4 }
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Terminus executes attempts itself, so you can pass an attempt to <code>health.check([...])</code> either directly (<code>this.queueHealthIndicator.isHealthy('queue')</code>) or wrapped in a function, as in the example above.</p>
</blockquote>
<h3 id="explicit-control-with-up-and-down">Explicit control with up() and down()</h3>
<p>Sometimes "healthy" means more than "the operation didn't throw". To decide the state yourself, return <code>up()</code> or <code>down()</code> directly instead of using <code>attempt()</code>. The following indicator is only healthy while the cache is connected.</p>
<pre data-lang='typescript title="cache.health.ts"'><code>@Injectable()
export class CacheHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    private readonly cache: CacheService,
  ) {}

  async isHealthy(key: string) {
    const indicator = this.healthIndicatorService.check(key);
    const isConnected = await this.cache.isConnected();

    if (!isConnected) {
      return indicator.down('cache unreachable');
    }

    return indicator.up();
  }
}</code></pre>
<p>Both <code>up()</code> and <code>down()</code> accept either an object with additional data, which is appended to the result, or a string, which is added as the <code>message</code> property.</p>
<h3 id="degraded-state">Degraded state</h3>
<p>Not every problem justifies taking the application out of rotation. An unreachable cache, for example, slows the application down but doesn't break it. For such cases, an indicator can return <code>degraded()</code>. A degraded indicator doesn't fail the health check: it is listed under <code>info</code>, the overall status becomes <code>'degraded'</code>, and the HTTP status code stays <code>200</code>. Orchestrators keep routing traffic, while the state remains visible in monitoring.</p>
<pre data-lang='typescript title="cache.health.ts"'><code>// Within the \`CacheHealthIndicator\`-class
if (!isConnected) {
  return indicator.degraded('cache unreachable, serving without cache');
}</code></pre>
<pre data-lang="json"><code>{
  "status": "degraded",
  "info": {
    "cache": { "status": "degraded", "message": "cache unreachable, serving without cache" }
  },
  "error": {},
  "details": {
    "cache": { "status": "degraded", "message": "cache unreachable, serving without cache" }
  }
}</code></pre>
<p>Like <code>up()</code> and <code>down()</code>, <code>degraded()</code> accepts either an object with additional data or a message string. As soon as any indicator is <code>'down'</code>, the overall status is <code>'error'</code> regardless of degraded indicators.</p>
<blockquote>
<p><strong>Warning</strong> A health indicator built with <code>up()</code>, <code>down()</code>, and <code>degraded()</code> reports its state by returning one of them. An error thrown by such an indicator is treated as a bug, not an unhealthy state: it aborts the whole health check and results in a <code>500</code> response instead of a <code>503</code>. If your indicator wraps an operation that may throw, use <code>attempt()</code>, which translates a thrown error into a <code>'down'</code> state.</p>
</blockquote>
<h2 id="configuring-a-check">Configuring a check</h2>
<p>Every check built with <code>attempt()</code> returns a <code>HealthCheckAttempt</code>. This includes your custom indicators as well as the built-in indicators, except the deprecated <code>HttpHealthIndicator</code>. Before the attempt is executed, you can configure it by chaining the methods below. The order in which you chain them doesn't matter.</p>
<p>Every time value takes milliseconds or a string such as <code>'200ms'</code>, <code>'2s'</code> or <code>'15m'</code>.</p>
<h3 id="timeouts">Timeouts</h3>
<p><code>withTimeout()</code> limits the time the attempt can take. Once the time is up, the indicator is marked as <code>'down'</code> and the <code>AbortSignal</code> that your function receives as the <code>signal</code> property of its argument is aborted. Pass that <code>signal</code> to the underlying operation, for example to <code>fetch()</code>, so that it is canceled as well, rather than lingering in the background.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1.5s'),
    () =&gt; this.queueHealthIndicator.isHealthy('queue'),
  ]);
}</code></pre>
<p>If the queue from the custom indicator doesn't answer within one second, the health check responds with the following result:</p>
<pre data-lang="json"><code>{
  "status": "error",
  "info": {
    "database": { "status": "up", "responseTime": 12 }
  },
  "error": {
    "queue": { "status": "down", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  },
  "details": {
    "database": { "status": "up", "responseTime": 12 },
    "queue": { "status": "down", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> The <code>timeout</code> option of the built-in database, microservice, and gRPC indicators (e.g., <code>this.db.pingCheck('database', { timeout: 1500 })</code>) is deprecated. Chain <code>.withTimeout()</code> on the returned attempt instead.</p>
</blockquote>
<h3 id="caching">Caching</h3>
<p>Orchestrators typically poll health checks every few seconds, and some checks are too expensive to run on every request. <code>cacheFor()</code> caches the result of an attempt for the given time. While a fresh result exists, the function isn't executed again, and concurrent health checks share a single in-flight execution. The cache is shared across requests and keyed by the indicator key.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1.5s').cacheFor('5s'),
  ]);
}</code></pre>
<p>Results served from the cache are marked with <code>cachedResponse: true</code>:</p>
<pre data-lang="json"><code>{
  "status": "ok",
  "info": {
    "database": { "status": "up", "responseTime": 12, "cachedResponse": true }
  },
  "error": {},
  "details": {
    "database": { "status": "up", "responseTime": 12, "cachedResponse": true }
  }
}</code></pre>
<h3 id="slow-checks">Slow checks</h3>
<p>A dependency that still answers, but slowly, isn't <code>'down'</code>. <code>degradedAfter()</code> marks an attempt as <code>'degraded'</code> instead of <code>'up'</code> if it succeeds but takes the given time or longer. Combine it with <code>withTimeout()</code> to decide when slow becomes <code>'down'</code>.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    // &lt; 200ms: up, 200-1000ms: degraded, &gt; 1000ms: down
    () =&gt; this.db.pingCheck('database').degradedAfter('200ms').withTimeout('1s'),
  ]);
}</code></pre>
<p>If the database answers after 800 milliseconds, the health check still responds with the status code <code>200</code>, but reports the <code>'degraded'</code> state (see <a href="#/reliability/terminus#degraded-state">Degraded state</a>):</p>
<pre data-lang="json"><code>{
  "status": "degraded",
  "info": {
    "database": { "status": "degraded", "responseTime": 800 }
  },
  "error": {},
  "details": {
    "database": { "status": "degraded", "responseTime": 800 }
  }
}</code></pre>
<h3 id="non-critical-checks">Non-critical checks</h3>
<p>Some dependencies aren't required to serve requests. If the <code>emails</code> queue is unreachable, for example, emails are sent later, but the application still works. You want to see the problem in the health check, but the orchestrator shouldn't take the application out of rotation. <code>degradedOnFailure()</code> marks a failed attempt as <code>'degraded'</code> instead of <code>'down'</code>. This applies to thrown errors as well as to timeouts. The error message stays in the result.</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck()
check() {
  return this.health.check([
    () =&gt; this.db.pingCheck('database').withTimeout('1.5s'),
    () =&gt; this.queueHealthIndicator.isHealthy('queue').degradedOnFailure(),
  ]);
}</code></pre>
<p>If the queue doesn't answer in time, the health check responds with the status code <code>200</code> and the following result:</p>
<pre data-lang="json"><code>{
  "status": "degraded",
  "info": {
    "database": { "status": "up", "responseTime": 12 },
    "queue": { "status": "degraded", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  },
  "error": {},
  "details": {
    "database": { "status": "up", "responseTime": 12 },
    "queue": { "status": "degraded", "message": "timeout of 1000ms exceeded", "responseTime": 1001 }
  }
}</code></pre>
<p>You can combine both methods on the same attempt. A slow attempt and a failed attempt are then both <code>'degraded'</code>; only the failed one has a <code>message</code>.</p>
<h3 id="additional-data">Additional data</h3>
<p>Three methods add your own data to the result of a check:</p>
<ul>
<li><code>withData()</code> adds static data to every result, such as the team that owns a dependency.</li>
<li><code>withSuccessData()</code> picks data from the value returned by the attempt function, when the check succeeds.</li>
<li><code>withFailureData()</code> picks data from the error, when the check fails.</li>
</ul>
<pre data-lang="typescript"><code>this.healthIndicatorService
  .check('payments')
  .attempt(() =&gt; this.payments.ping())
  .withData({ owner: 'team-billing' })
  .withSuccessData((result) =&gt; ({ region: result.region }))
  .withFailureData((error) =&gt; ({ code: (error as PaymentError).code }));</code></pre>
<p>If the payment service refuses the connection, the result looks like this:</p>
<pre data-lang="json"><code>{
  "status": "error",
  "info": {},
  "error": {
    "payments": { "status": "down", "message": "connect ECONNREFUSED 10.0.0.7:443", "owner": "team-billing", "code": "ECONNREFUSED", "responseTime": 4 }
  },
  "details": {
    "payments": { "status": "down", "message": "connect ECONNREFUSED 10.0.0.7:443", "owner": "team-billing", "code": "ECONNREFUSED", "responseTime": 4 }
  }
}</code></pre>
<p><code>withSuccessData()</code> and <code>withFailureData()</code> accept a sync or async function, or an object. The methods also work on the built-in indicators, for example <code>this.db.pingCheck('database').withData({ owner: 'team-billing' })</code>.</p>
<p>Keep the following in mind when you add data:</p>
<ul>
<li>Calls to the same method are merged, and the last one wins.</li>
<li>The keys <code>status</code>, <code>responseTime</code>, and <code>cachedResponse</code> are reserved by Terminus. In your data, they are ignored and a warning is logged once per indicator.</li>
</ul>
<h2 id="logging">Logging</h2>
<p>By default, Terminus logs an error when a health check fails. When a graceful shutdown timeout is configured, it also logs the progress of the shutdown. The <code>TerminusModule.forRoot()</code> method gives you more control over how errors are logged, and lets you take over logging entirely.</p>
<p>This section walks you through creating a custom logger, <code>TerminusLogger</code>. This logger extends the built-in <code>ConsoleLogger</code>,
so you can choose which parts of the logger to override.</p>
<blockquote>
<p><strong>Hint</strong> To learn more about custom loggers in Nest, see <a href="#/application/logger#injecting-a-custom-logger">injecting a custom logger</a>.</p>
</blockquote>
<pre data-lang='typescript title="terminus-logger.service.ts"'><code>import { Injectable, Scope, ConsoleLogger } from '@nestjs/common';

@Injectable({ scope: Scope.TRANSIENT })
export class TerminusLogger extends ConsoleLogger {
  error(message: any, stack?: string, context?: string): void;
  error(message: any, ...optionalParams: any[]): void;
  error(
    message: unknown,
    stack?: unknown,
    context?: unknown,
    ...rest: unknown[]
  ): void {
    // Override how error messages are logged here
  }
}</code></pre>
<p>Once you have created your custom logger, pass it to <code>TerminusModule.forRoot()</code>:</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
imports: [
  TerminusModule.forRoot({
    logger: TerminusLogger,
  }),
],
})
export class HealthModule {}</code></pre>
<p>To suppress all log messages from Terminus, including error messages, set the <code>logger</code> option to <code>false</code>:</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
imports: [
  TerminusModule.forRoot({
    logger: false,
  }),
],
})
export class HealthModule {}</code></pre>
<p>You can also configure how health check errors are displayed in your logs.</p>
<table>
<thead>
<tr>
<th align="left">Error Log Style</th>
<th align="left">Description</th>
<th align="left">Example</th>
</tr>
</thead>
<tbody><tr>
<td align="left"><code>json</code>  (default)</td>
<td align="left">Prints a summary of the health check result as a JSON object when a check fails</td>
<td align="left"><figure><img alt="Health checks" loading="lazy" src="assets/Terminus_Error_Log_Json.png"/></figure></td>
</tr>
<tr>
<td align="left"><code>pretty</code></td>
<td align="left">Prints a summary of the health check result in formatted boxes when a check fails, highlighting successful and failed results</td>
<td align="left"><figure><img alt="Health checks" loading="lazy" src="assets/Terminus_Error_Log_Pretty.png"/></figure></td>
</tr>
</tbody></table>
<p>To change the log style, use the <code>errorLogStyle</code> configuration option:</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
  imports: [
    TerminusModule.forRoot({
      errorLogStyle: 'pretty',
    }),
  ]
})
export class HealthModule {}</code></pre>
<h2 id="graceful-shutdown-timeout">Graceful shutdown timeout</h2>
<p>If your application needs to postpone its shutdown, Terminus can handle it for you with the <code>gracefulShutdownTimeoutMs</code> option (in milliseconds, <code>0</code> by default).
This setting is particularly useful with an orchestrator such as Kubernetes.
By setting a delay slightly longer than the readiness check interval, you can achieve zero downtime when shutting down containers: as soon as a termination signal is received, the health check reports <code>'shutting_down'</code> with a <code>503</code> status code, so the orchestrator stops routing new traffic while the application finishes in-flight requests during the delay.</p>
<pre data-lang='typescript title="health.module.ts"'><code>@Module({
  imports: [
    TerminusModule.forRoot({
      gracefulShutdownTimeoutMs: 1000,
    }),
  ]
})
export class HealthModule {}</code></pre>
<blockquote>
<p><strong>Warning</strong> The delay is only applied on <code>SIGTERM</code>, which is the signal orchestrators such as Kubernetes send when stopping a container. Other signals (e.g. <code>SIGINT</code> from <code>Ctrl+C</code>) still switch the health check to <code>'shutting_down'</code> but shut the application down immediately. Make sure <a href="#/fundamentals/lifecycle-events#application-shutdown">shutdown hooks</a> are enabled; otherwise, Terminus never receives the signal.</p>
</blockquote>
<h2 id="swagger-documentation">Swagger documentation</h2>
<p>If the <code>@nestjs/swagger</code> package is installed, the <code>@HealthCheck()</code> decorator documents the endpoint for you. It describes the <code>200</code> and the <code>503</code> response and registers two schemas that all your health check endpoints share: <code>TerminusHealthCheckResult</code> and <code>TerminusHealthIndicatorResult</code>.</p>
<p>To turn the documentation off for an endpoint, set the <code>swaggerDocumentation</code> option to <code>false</code>:</p>
<pre data-lang='typescript title="health.controller.ts"'><code>// Within the \`HealthController\`-class
@Get()
@HealthCheck({ swaggerDocumentation: false })
check() {
  return this.health.check([]);
}</code></pre>
<h2 id="bundling">Bundling</h2>
<p>Terminus loads its optional peer dependencies (for example, <code>@nestjs/typeorm</code> or <code>@nestjs/mongoose</code>) with <code>import()</code>, so that bundlers can include them. If your build keeps <code>node_modules</code> external, which is the default of the Nest CLI, you don't need to do anything.</p>
<p>If you bundle your application together with its dependencies, the bundler also looks for the optional peer dependencies that you haven't installed, and the build fails. Mark those packages as external. For example, with esbuild:</p>
<pre data-lang="typescript"><code>await build({
  entryPoints: ['dist/main.js'],
  bundle: true,
  platform: 'node',
  external: ['@nestjs/mongoose', '@nestjs/sequelize', '@mikro-orm/core'],
});</code></pre>
<p>With webpack or Rspack, use the <code>externals</code> option or the <code>IgnorePlugin</code>. Rollup, Rolldown, and Vite keep packages they can't resolve external by default.</p>
<p>The <code>@nestjs/swagger</code> package is the exception: Terminus loads it with <code>require()</code>, which only webpack follows. With other bundlers, keep <code>@nestjs/swagger</code> external, or the health check endpoints are missing in the <a href="#/reliability/terminus#swagger-documentation">Swagger documentation</a>. They are also missing in a CommonJS bundle built with esbuild, its default output for <code>platform: 'node'</code>, because Terminus can't load the package there.</p>
<h2 id="testing">Testing</h2>
<p>To test how your application reports a failing dependency, replace the indicator in an <a href="#/fundamentals/testing#end-to-end-testing">end-to-end test</a>:</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(QueueHealthIndicator)
  .useValue({
    isHealthy: () =&gt; ({ queue: { status: 'down', message: 'queue unreachable' } }),
  })
  .compile();

const app = moduleRef.createNestApplication();
await app.init();

await request(app.getHttpServer()).get('/health').expect(503);</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@nestjs/terminus</code> is published as ES modules. If your tests run on Jest, see the <a href="#/migration-guide#testing-stack">migration guide</a>.</p>
</blockquote>
<h2 id="observability">Observability</h2>
<p>A health check answers one question for the orchestrator: should this instance get traffic? It doesn't tell you which route got slower after the last deploy, or what the instance that failed its readiness probe was busy with. <a href="https://www.observe.nestjs.com/?ref=docs-terminus" title="NestJS Observe">NestJS Observe</a>, our official observability platform, records the rest - requests, jobs, errors, queries, and traces, plus CPU, memory, and event loop delay sampled from inside each instance - and two of its settings work alongside the checks in this chapter.</p>
<p>Probes call the health endpoint every few seconds, and left in, they bury real traffic in the request metrics. Leave them out with the SDK's <code>http.ignore</code> option (see <a href="#/observability/sdk#ignoring-noisy-operations">Ignoring noisy operations</a>):</p>
<pre data-lang='typescript title="app.module.ts"'><code>ObserveModule.forRoot({
  // ...
  http: { ignore: ['/health'] },
});</code></pre>
<p>A passing liveness check also doesn't mean anything is being served. For an application that runs around the clock, a built-in alert emails you when it goes quiet or its error rate turns unusual, on every plan including the free tier. See the <a href="#/observability/overview">Observability</a> chapter.</p>
<h2 id="more-examples">More examples</h2>
<p>The <a href="https://github.com/nestjs/terminus/tree/master/sample/000-kitchen-sink-app">kitchen sink sample</a> is a small application that combines most of this chapter: a liveness and a readiness check, built-in and custom health indicators, the <code>'degraded'</code> state, and tests. It needs no database.</p>
<p>More working examples, one per built-in health indicator, are available in the <a href="https://github.com/nestjs/terminus/tree/master/sample">Terminus samples directory</a>.</p>
`
})
