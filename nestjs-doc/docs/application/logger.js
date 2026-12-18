registerDocument("/application/logger", {
  ko: `<p>Nest는 애플리케이션의 부트 스트랩 및 여러 다른 상황에서 사용되는 내장 로거로 제공됩니다. 캡처 예외 표시 (즉, 시스템 로깅). <code>@nestjs/common</code> 패키지의 <code>Logger</code> 클래스에 의해 제공됩니다. 로깅 시스템의 동작을 완전히 제어 할 수 있습니다. 다음 중 하나를 포함하십시오.</p>
<ul>
<li>완전히 해소 할 수 있습니다.</li>
<li>세부 사항의 수준을 지정합니다 (예 : 표시 오류, 경고, 디버그 정보 등)</li>
<li>로그 메시지의 형식 설정 (raw, JSON, colorized, 등)</li>
<li>기본값으로 타임탬프를 override (예를 들어, 날짜 형식으로 ISO 8601 표준을 사용한다)</li>
<li>완전히 과다한 기본값으로 거짓합니다.</li>
<li>확장하여 기본 로거를 사용자 정의</li>
<li>당신의 애플리케이션을 구성하고 테스트하기 위해 의존성 주입을 사용</li>
</ul>
<p>내장된 로거를 사용할 수도 있고, 자신의 사용자 정의 구현을 만들 수도 있습니다.</p>
<p>내장된 로거는 개발 편의가 아닙니다. JSON 출력, 구조화된 로깅 파라ms 및 <a href="#/application/logger#correlating-logs-with-requests">NestJS Observe</a>가 요청시 각 라인에 부착되는 추적 id와 결합하여, 로그에서 가장 생산 애플리케이션이 필요한 것을 다룹니다. stdout, 쿼리 가능한 필드, 로그 레벨에 대한 라인당 하나의 기계 읽기 가능한 레코드 및 각 라인에 묶는 방법을 썼습니다. 컨테이너 플랫폼 및 로그 집계 (CloudWatch, Cloud Logging, Datadog, Loki, Elasticsearch 등)는 애플리케이션에 추가 의존성 없이 as-is를 출력하는 것을 유도합니다. 아래 생산 섹션에서 로깅은 전체 설정을 보여줍니다. <a href="#/application/logger#json-logging">↗ JSON output</a> <a href="#/application/logger#structured-logging-params">↗ structured logging params</a> <a href="#/application/logger#logging-in-production">↗ Logging in production</a></p>
<p><a href="https://github.com/pinojs/pino">Pino</a> 또는 <a href="https://github.com/winstonjs/winston">Winston</a>과 같은 전용 라이브러리에 도달하면 내장 된 로거 deliberately 잎이 필요합니다. 파일이나 다른 운송에 대한 쓰기 프로세스, 사용자 정의 serializers 또는 매우 로그 - 무거운 서비스에 처리의 마지막 비트. 외부로그를 사용하세요. <a href="#/application/logger#use-external-logger">↗ Use external logger</a></p>
<h2 id="basic-customization">Basic 사용자 정의</h2>
<p>로깅을 비활성화하려면 <code>logger</code> 속성을 <code>false</code> (옵션) Nest 응용 옵션 객체에 설정하여 <code>NestFactory.create()</code> 메소드에 두 번째 인수로 전달합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: false,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>특정 로그 레벨을 활성화하려면 <code>logger</code> 속성을 로그 레벨을 표시하는 문자열의 배열에 설정하려면 다음과 같이:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: ['error', 'warn'],
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>배열의 가치는 <code>'log'</code>, <code>'fatal'</code>, <code>'error'</code>, <code>'warn'</code>, <code>'debug'</code> 및 <code>'verbose'</code>의 어떤 조합일 수 있습니다.</p>
<blockquote>
<p>배열에서 가장 심한 수준에서 <strong>Hint</strong> Log 레벨 폭포: 모든 레벨은 적어도 그 하나도 활성화되어 있기 때문에 심한. <code>['log']</code> 따라서 <code>'warn'</code>, <code>'error'</code> 및 <code>'fatal'</code>를 활성화합니다. 더 적은 심한 수준은 목록으로 만들어진 경우에만 가능하게 합니다, 그래서 <code>['debug', 'error']</code>는 <code>'debug'</code>, <code>'error'</code> 및 <code>'fatal'</code>를 가능하게 하고, 그러나 <code>'log'</code> 또는 <code>'warn'</code>가 아닙니다.</p>
</blockquote>
<p>레벨을 활성화하고 그보다 더 심한 모든 것을 가능하게하려면, 손으로 레벨을 나열하는 대신 <code>filterLogLevels()</code>과 배열을 구축하십시오. 그것은 문자열을 가지고, 이는 환경 변수에 적합:</p>
<pre data-lang="typescript"><code>import { filterLogLevels } from '@nestjs/common';

const app = await NestFactory.create(AppModule, {
  logger: filterLogLevels(process.env.LOG_LEVEL ?? '&gt;=warn'), // ['warn', 'error', 'fatal']
});</code></pre>
<p><code>'&gt;=warn'</code> 외에도 <code>'&gt;warn'</code> (<code>warn</code> 만보다 심한) <code>'log,error'</code> 또는 단일 레벨과 같은 comma-separated 목록을받습니다. 빈 또는 인식되지 않은 문자열은 모든 레벨을 반환, 그리고 <code>&gt;</code> 또는 <code>&gt;=</code>가 던져 후 알 수없는 수준.</p>
<p>이 작업을 수행 할 필요가 없습니다. 환경에서 수준을 읽을 필요가 없습니다. 레벨이 통과되지 않을 때, 내장 <code>ConsoleLogger</code>은 <code>NEST_LOG_LEVEL</code> 환경 변수를 읽습니다.</p>
<pre data-lang="bash"><code>NEST_LOG_LEVEL='&gt;=warn' node dist/main.js</code></pre>
<p>변수는 <code>logger</code>가 <code>@nestjs/common</code>이 가져올 때 레벨을 확인하는 첫 번째 시간을 읽습니다. 그래서 <code>.env</code> 파일에서 나중에로드 된 값은 여전히 픽업됩니다. 코드에서 통과한 레벨 (로거 옵션을 통해, <code>logLevels</code> 옵션, 또는 <code>app.useLogger()</code>)는 그것을 통해 우선 순위를 부여합니다. 잘못된 값은 경고를 기록하고 모든 레벨을 활성화합니다.</p>
<p>애플리케이션이 생성 된 후 레벨을 변경하려면 (예를 들어, 구성이 로드되면), <code>app.useLogger()</code>에 레벨의 배열을 통과합니다. 현재 로그의 <code>setLogLevels()</code> 방법에 따라 네트 손을 :</p>
<pre data-lang="typescript"><code>app.useLogger(['error', 'warn']);</code></pre>
<p>색상 출력을 비활성화하려면 <code>colors</code> 속성을 <code>logger</code> 속성의 값으로 <code>false</code>로 설정된 <code>ConsoleLogger</code> 인스턴스를 전달하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    colors: false,
  }),
});</code></pre>
<p>색상은 <code>NO_COLOR</code> 환경 변수가 비비가 아닌 값으로 설정될 때 기본적으로 꺼집니다.</p>
<p>각 로그 메시지에 대한 <code>prefix</code>를 구성하려면 <code>ConsoleLogger</code> 인스턴스를 <code>prefix</code> 속성 설정으로 전달하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    prefix: 'MyApp', // Default is "Nest"
  }),
});</code></pre>
<p>다음 표는 모든 유효한 선택권을 목록으로 만듭니다:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>logLevels</code></td>
<td>로그 레벨을 활성화. 설정하지 않을 때, <code>NEST_LOG_LEVEL</code> 환경 변수에서 읽습니다.</td>
<td><code>['log', 'fatal', 'error', 'warn', 'debug', 'verbose']</code></td>
</tr>
<tr>
<td><code>timestamp</code></td>
<td>활성화되면, 현재와 이전 로그 메시지 사이에 타임스탬프 (시간 차이)를 인쇄합니다. 참고 : <code>json</code>이 활성화되면이 옵션이 사용되지 않습니다.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>prefix</code></td>
<td>각 로그 메시지에 사용할 수 있는 접두사. 참고 : <code>json</code>이 활성화되면이 옵션은 사용하지 않습니다.</td>
<td><code>Nest</code></td>
</tr>
<tr>
<td><code>json</code></td>
<td>활성화되면 JSON 형식의 로그 메시지를 인쇄합니다.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>colors</code></td>
<td>활성화되면 로그인 메시지를 색상으로 인쇄합니다.</td>
<td><code>true</code> (<code>false</code> <code>json</code>가 활성화되거나 <code>NO_COLOR</code>가 설정된 경우)</td>
</tr>
<tr>
<td><code>context</code></td>
<td>Logger의 맥락.</td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>forceConsole</code></td>
<td>활성화되면 <code>process.stdout.write</code>/<code>process.stderr.write</code> 대신 <code>console.log</code>/<code>console.error</code>를 사용합니다. Jest와 같은 테스트 환경에서 유용합니다. 그 버퍼 콘솔 호출.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>compact</code></td>
<td>활성화되면 단일 라인에 로그 메시지를 인쇄 할 수 있습니다. 여러 속성을 가진 객체라면. 숫자로 설정하면 가장 n 개의 내부 요소는 BreakLength에 맞는 모든 속성이 한 줄에 결합됩니다. 짧은 배열 성분은 또한 함께 그룹화됩니다.</td>
<td><code>false</code> (<code>true</code> <code>json</code>가 활성화되면)</td>
</tr>
<tr>
<td><code>maxArrayLength</code></td>
<td>배열, TypedArray, Map, Set, WeakMap, WeakSet 엘리먼트의 최대 수를 지정하여 형식화할 수 있습니다. null 또는 Infinity로 설정하여 모든 요소를 표시합니다. 0개 또는 부정적인으로 엘리먼트를 표시하십시오. <code>json</code>이 활성화되면, 색상이 비활성화되고, 컴팩트는 파싱 가능한 JSON 출력을 생성하기 때문에 true로 설정됩니다.</td>
<td><code>100</code></td>
</tr>
<tr>
<td><code>maxStringLength</code></td>
<td>형식을 지정할 때 포함할 수 있는 최대 숫자를 지정합니다. null 또는 Infinity로 설정하여 모든 요소를 표시합니다. 문자가 없는 문자를 표시하는 0 또는 음으로 설정한다. <code>json</code>이 활성화되면, 색상이 비활성화되고, 컴팩트는 파싱 가능한 JSON 출력을 생성하기 때문에 true로 설정됩니다.</td>
<td><code>10000</code></td>
</tr>
<tr>
<td><code>sorted</code></td>
<td>활성화된 경우, 객체를 포맷하는 동안 키 정렬합니다. 또한 주문 분류 기능 일 수 있습니다. <code>json</code>이 활성화되면, 색상이 비활성화되고, 컴팩트는 파싱 가능한 JSON 출력을 생성하기 때문에 true로 설정됩니다.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>depth</code></td>
<td>객체를 포맷하는 동안 재귀할 수 있는 시간의 수를 지정합니다. 큰 물체를 검사하는 것이 유용합니다. 최대 통화 스택 크기가 Infinity 또는 null을 전달하도록 합니다. <code>json</code>이 활성화되면, 색상이 비활성화되고, 컴팩트는 파싱 가능한 JSON 출력을 생성하기 때문에 true로 설정됩니다.</td>
<td><code>5</code></td>
</tr>
<tr>
<td><code>showHidden</code></td>
<td>true가면, 객체의 비 유연한 기호와 속성이 형식화 된 결과에 포함되어 있습니다. WeakMap 및 WeakSet 항목도 포함되며 사용자 정의 프로토 타입 속성</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>redact</code></td>
<td>로그 값에 마스크에 속성, 키 이름 (<code>'password'</code>) 또는 dotted 경로 (<code>'user.password'</code>). 민감한 값을 검색. <a href="#/application/logger#redacting-sensitive-values">↗ Redacting sensitive values</a></td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>breakLength</code></td>
<td>입력 값이 여러 줄에 걸쳐 나뉩니다. Infinity로 입력을 단일 라인(<code>compact</code>)로 설정하여 true로 설정합니다. <code>json</code>이 활성화되면, 색상이 비활성화되고, 컴팩트는 파싱 가능한 JSON 출력을 생성하기 때문에 true로 설정됩니다.</td>
<td><code>Infinity</code> <code>compact</code>가 활성화 될 때, 또는 색상이 꺼지고 <code>compact</code>는 <code>false</code>이 명시되지 않습니다. <code>80</code>는 그렇지 않으면</td>
</tr>
</tbody></table>
<h2 id="json-logging">JSON 로깅</h2>
<p>JSON logging은 애플리케이션 관찰성에 필수적이며 로그 관리 시스템과 통합됩니다. <code>ConsoleLogger</code> 속성을 <code>true</code>로 설정한 <code>json</code> 인스턴스를 생성하고, <code>logger</code> 속성의 값으로 전달하면 Application 인스턴스를 생성할 수 있습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    json: true,
  }),
});</code></pre>
<p>이 구성 출력은 로그 집계 및 클라우드 플랫폼과 같은 외부 시스템과 통합하기 쉬운 구조화된 JSON 형식으로 로그를 출력합니다. 예를 들어 <strong>AWS ECS</strong>(Elastic Container Service)와 같은 플랫폼은 기본적으로 JSON 로그를 지원하며 다음과 같은 기능을 수행할 수 있습니다.</p>
<ul>
<li>로그 필터링: 로그 레벨, 타임 탬프, 또는 사용자 정의 메타데이터와 같은 필드에 근거를 둔 좁은 다운 로그.</li>
<li><strong>Search and analysis</strong>: 의 애플리케이션의 행동에 대한 분석 및 트랙 동향을 사용.</li>
</ul>
<p><a href="https://mau.nestjs.com">NestJS Mau</a>를 사용한다면, JSON 로깅은 또한, 디버깅 및 성능 모니터링에 특히 유용합니다 잘 조직 된 구조형 형식으로 로그를 볼 수 있습니다.</p>
<blockquote>
<p><code>json</code>이 <code>true</code>로 설정되면, consoleLogger는 기본값은 <code>false</code>로 설정하고 <code>true</code>로 줄입니다. 두 값으로 각 항목은 <code>JSON.stringify()</code>로 일렬화되어 출력은 JSON을 유효하게 하며, 형식화 artifacts를 제외한다. 개발의 경우, 색상을 <code>true</code>로 설정할 수 있습니다. (또는 <code>false</code>로 압축). Entries는 Node의 <code>util.inspect()</code>로 렌더링되어 로컬 디버깅 중에 쉽게 읽을 수 있지만 더 이상 엄격한 JSON이 없습니다.</p>
</blockquote>
<p>JSON 로깅이 활성화되면 로그 출력이 (단일 라인에)와 같습니다.</p>
<pre data-lang="json"><code>{
  "level": "log",
  "pid": 19096,
  "timestamp": 1607370779834,
  "message": "Starting Nest application...",
  "context": "NestFactory"
}</code></pre>
<p>각 항목에는 다음과 같은 필드가 있습니다.</p>
<ul>
<li><code>level</code>: 로그 <code>level</code>.</li>
<li><code>pid</code>: 과정 ID.</li>
<li><code>timestamp</code>: 입력이 유닉스 epoch 이후 밀리 초에서 기록되었을 때. <code>timestamp</code> 및 <code>prefix</code> 옵션, 사용자 정의 <code>timestamp</code> 형식, 텍스트 출력에만 적용. <a href="#/application/logger#extend-built-in-logger">↗ custom timestamp format</a></li>
<li><code>message</code>: <code>message</code>, 로그에 전달.</li>
<li><code>context</code>: 로그 <code>context</code>, 어느 때 하나.</li>
<li><code>stack</code>: <code>error()</code>로 전달된 <code>stack</code> 추적은 하나가 있을 때.</li>
<li><code>params</code>: 구조화된 로깅 <code>params</code>, 어떤 것이 통과되었을 때. <a href="#/application/logger#structured-logging-params">↗ structured logging params</a></li>
</ul>
<p>텍스트 모드에서 <code>error</code> 항목은 stderr 및 다른 모든 레벨에 쓰여져 stdout에 기록됩니다.</p>
<h2 id="structured-logging-params">구조화 로깅 파라스</h2>
<p>로그인 메시지는 종종 메타데이터를 수행해야 합니다 : 사용자 ID, 요청 기간, 상관 관계 ID. NestJS v12로 시작하면, 첫 번째 메시지 인수가 구조화된 파라셈으로 처리되고 별도의 로그 레코드로 방출되는 대신 동일한 로그 입력에 첨부됩니다.</p>
<pre data-lang="typescript"><code>const logger = new Logger('UserService');
logger.log('User created', { userId: 1, email: 'foo@bar.com' });</code></pre>
<p>텍스트 모드에서, params는 같은 형식의 라인에 부합됩니다:</p>
<pre data-lang="plaintext"><code>[Nest] 3785  - 02/26/2026, 10:04:41 AM     LOG [UserService] User created { userId: 1, email: 'foo@bar.com' }</code></pre>
<p>몇몇 일반 객체가 통과되면, 그들은 파라스의 단일 세트로 합병됩니다.</p>
<pre data-lang="typescript"><code>logger.log('Request handled', { method: 'GET' }, { path: '/api', duration: 42 });</code></pre>
<pre data-lang="plaintext"><code>[Nest] 3785  - 02/26/2026, 10:04:41 AM     LOG [UserService] Request handled { method: 'GET', path: '/api', duration: 42 }</code></pre>
<p>JSON 모드에서 <code>params</code>은 <code>params</code> 키 아래에서 기본적으로 배열됩니다.</p>
<pre data-lang="json"><code>{
  "level": "log",
  "pid": 3785,
  "timestamp": 1772089691769,
  "message": "User created",
  "context": "UserService",
  "params": { "userId": 1, "email": "foo@bar.com" }
}</code></pre>
<p>대신 JSON 객체의 루트로 퍼지는 것은 (그런 로그 골수가 선호하는) <code>flattenParams</code>을 활성화합니다.</p>
<pre data-lang="typescript"><code>new ConsoleLogger({ json: true, flattenParams: true });</code></pre>
<pre data-lang="json"><code>{
  "level": "log",
  "pid": 3785,
  "timestamp": 1772089691769,
  "message": "User created",
  "context": "UserService",
  "userId": 1,
  "email": "foo@bar.com"
}</code></pre>
<p>관련 <code>ConsoleLogger</code> 옵션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>structuredParams</code></td>
<td>활성화되면, 메시지가 퍼짐과 같은 항목에 붙어있는 경우 일반 객체.</td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>flattenParams</code></td>
<td>활성화되면 <code>params</code>은 <code>params</code>에서 배열된 JSON 레코드의 루트로 확산됩니다. 기록이 이미 사용중인 패러움 (<code>message</code> 또는 <code>level</code>)이 떨어졌다. JSON 모드만; <code>structuredParams</code>를 요구합니다.</td>
<td><code>false</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong>는 보통 물체만 params로 대우됩니다. 배열, 문자열, 숫자, 클래스 인스턴스, 그리고 <code>null</code>는 여전히 별도의 메시지로 기록됩니다 (마지막 인수로 전달되는 문자열은 여전히 상황에 따라 처리됩니다), 그리고 첫 번째 인수로 전달 된 일반 객체는 여전히 메시지 자체로 처리됩니다. <code>structuredParams: false</code>를 설정하여 사전 v12 동작을 복원합니다.</p>
</blockquote>
<h2 id="redacting-sensitive-values">Redacting 민감한 값</h2>
<p>헤더, 요청 기관, 및 HTTP 클라이언트에서 오류는 종종 비밀을 수행. 출력에서 그들을 유지하려면 <code>redact</code> 옵션에 마스크에 속성을 나열:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    json: true,
    redact: ['password', 'authorization', 'user.token'],
  }),
});</code></pre>
<pre data-lang="typescript"><code>logger.log('User signed in', {
  userId: 1,
  password: 'secret',
  headers: { authorization: 'Bearer abc' },
});
// {"level":"log",...,"message":"User signed in","params":{"userId":1,"password":"[REDACTED]","headers":{"authorization":"[REDACTED]"}}}</code></pre>
<p>dots (<code>password</code>)가없는 이름은 어떤 깊이에서 그 이름을 가진 속성에 일치합니다. 속성에 존재하는 마지막 키가 그 키에, 또한 어떤 깊이에 도달 할 때 도트 경로 (<code>user.token</code>) 일치. 배열 인덱스는 건너 뛰기 때문에 <code>users.token</code>도 <code>{ users: [{ token }] }</code>도 일치합니다. 키는 case-insensitively와 비교됩니다. <code>"[REDACTED]"</code>보다 다른 교체를 사용하려면 객체를 전달하십시오. <code>redact: { paths: ['password'], censor: '***' }</code>.</p>
<p>Redaction은 구조화 된 파라셈과 문자열이 아닌 메시지에 적용됩니다 (물론, 배열, 오류, <code>cause</code>), 텍스트 및 JSON 모드 모두. 문자열 메시지, 오류 메시지, 스택 추적은 그들이로 인쇄됩니다, 그래서 그들에 비밀을 interpolate하지 않습니다. 로그인 값은 결코 mutated: 마스킹 속성에 대한 방법의 대상만 복사됩니다.</p>
<h2 id="logging-in-production">프로덕션에서 로깅</h2>
<p>함께 넣어, JSON 출력 및 구조 된 params는 내장 된 logger에서 생산 등급 로그를 혼자 제공합니다 :</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    json: true,
    logLevels: ['log', 'warn', 'error', 'fatal'],
  }),
});</code></pre>
<pre data-lang="typescript"><code>// orders.service.ts
@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  async capture(order: Order) {
    // ...
    this.logger.log('Payment captured', { orderId: order.id, amount: order.total });
  }
}</code></pre>
<p><a href="#/application/logger#correlating-logs-with-requests">NestJS Observe</a>가 설치되어 요청시 각 행이 각각 단일 로그 호출을 변경하지 않고 해당 요청의 추적 ID를 운반합니다.</p>
<pre data-lang="json"><code>{"level":"log","pid":66803,"timestamp":1789978166281,"message":"Payment captured","context":"OrdersService","params":{"orderId":"ord_8f2a","amount":4200},"traceId":"0199a3f2-7c1e-7b40-9d2a-5e8f1c3b7a64"}</code></pre>
<p>즉, 단일 라인은 레벨과 컨텍스트로 필터링되며 <code>orderId</code>에 의해 쿼리할 수 있으며, 대부분의 팀이 제3자 로그를 설치하여 동일한 요청에서 다른 모든 라인에 참여할 수 있습니다. 이처럼 stdout에 로그를 작성하고 플랫폼 (Docker, Kubernetes, ECS, Cloud Run 등)을 수집하고 발송하십시오. 그것은 당신의 신청 과정의 교체, 완충 및 납품을 지킵니다.</p>
<blockquote>
<p><strong>Hint</strong> Set <code>flattenParams: true</code> 은 골재가 최고 수준의 필드를 인덱스하면 <code>orderId</code> 는 <code>params.orderId</code> 대신 루트 레벨 필드가 됩니다.</p>
</blockquote>
<h2 id="using-the-logger-for-application-logging">애플리케이션 로깅을 위한 logger를 사용합니다.</h2>
<p>Nest 시스템 로깅과 자신의 애플리케이션 이벤트/메시지 로깅을 통해 일관성있는 행동과 포맷을 제공하는 기술의 여러 결합 할 수 있습니다.</p>
<p>좋은 연습은 <code>Logger</code> 생성기의 컨텍스트 인수로 서비스 이름을 공급하는 서비스에서 <code>@nestjs/common</code>에서 <code>Logger</code> 클래스를 즉석에 부여하는 것입니다:</p>
<pre data-lang="typescript"><code>import { Logger, Injectable } from '@nestjs/common';

@Injectable()
class MyService {
  private readonly logger = new Logger(MyService.name);

  doSomething() {
    this.logger.log('Doing something...');
  }
}</code></pre>
<p>기본 로거 구현에서 <code>context</code>은 아래 예에서 <code>NestFactory</code>와 같은 사각형 브래킷으로 인쇄됩니다.</p>
<pre data-lang="bash"><code>[Nest] 19096  - 12/08/2019, 7:12:59 AM     LOG [NestFactory] Starting Nest application...</code></pre>
<p>메시지가 비싸면, 대신 반환하는 함수를 전달합니다. 기본 텍스트 형식에서, 내장 <code>ConsoleLogger</code>는 레벨이 활성화되면만 기능을 호출, 그래서 비활성화 <code>debug</code> 라인은 아무것도 비용:</p>
<pre data-lang="typescript"><code>this.logger.debug(() =&gt; \`Cache state: \${JSON.stringify(this.cache.dump())}\`);</code></pre>
<p><code>app.useLogger()</code>을 통해 사용자 정의 로그를 공급하는 경우 Nest는 내부적으로 사용되며 <code>Logger</code> 인스턴스를 통해 호출됩니다. 코드는 구현 agnostic을 유지하고 <code>app.useLogger()</code>을 호출하여 기본 logger를 대체 할 수 있습니다.</p>
<p>예를 들어, 아래의 Dependency Injection 섹션에서 단계를 따르고 <code>app.useLogger(app.get(MyLogger))</code>을 호출하면 <code>this.logger.log()</code>의 <code>MyService</code> 결과에서 <code>log()</code> 메소드에 <code>MyLogger</code> 인스턴스를 호출합니다. <a href="#/application/logger#dependency-injection">↗ 의존성 주입</a></p>
<p>이것은 대부분의 경우에 적합합니다. 더 많은 사용자 정의 (사용자 정의 방법을 추가하고 호출)이 필요하면 사용자 정의 로거 섹션을 주입합니다. <a href="#/application/logger#injecting-a-custom-logger">↗ Injecting a custom logger</a></p>
<h2 id="logs-with-timestamps">타임스탬프와 함께 로그</h2>
<p>모든 로그 메시지에 대한 타임 스탬프 차이를 인쇄하려면 로그 인스턴스를 생성 할 때 옵션 <code>timestamp: true</code> 설정을 통과하십시오.</p>
<pre data-lang="typescript"><code>import { Logger, Injectable } from '@nestjs/common';

@Injectable()
class MyService {
  private readonly logger = new Logger(MyService.name, { timestamp: true });

  doSomething() {
    this.logger.log('Doing something with timestamp here -&gt;');
  }
}</code></pre>
<p>이 출력을 다음 형식으로 생성합니다.</p>
<pre data-lang="bash"><code>[Nest] 19096  - 04/19/2024, 7:12:59 AM     LOG [MyService] Doing something with timestamp here -&gt; +5ms</code></pre>
<p><code>+5ms</code>을 라인의 끝에 참고하십시오. 이 로거에 의해 아닌 프로세스에서 <code>ConsoleLogger</code>에 의해 작성된 이전 라인부터 이행됩니다.</p>
<h2 id="custom-implementation">사용자 정의 구현</h2>
<p>Nest를 위한 사용자 정의 <code>logger</code> 구현을 제공 할 수 있습니다. 시스템 로깅을 위해 <code>logger</code> 속성을 <code>LoggerService</code> 인터페이스를 충족하는 객체로 설정할 수 있습니다. 예를 들어, 다음과 같이 글로벌 JavaScript <code>console</code> 객체 (<code>LoggerService</code> 인터페이스를 구현하는)를 사용하는 Nest를 말할 수 있습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: console,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>자신의 사용자 정의 로그를 구현하려면 <code>LoggerService</code> 인터페이스의 각을 구현하고 아래 표시된 것과 같이:</p>
<pre data-lang="typescript"><code>import { LoggerService, LogLevel, Injectable } from '@nestjs/common';

@Injectable()
export class MyLogger implements LoggerService {
  /**
   * Write a 'log' level log.
   */
  log(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'fatal' level log.
   */
  fatal(message: any, ...optionalParams: any[]) {}

  /**
   * Write an 'error' level log.
   */
  error(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'warn' level log.
   */
  warn(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'debug' level log.
   */
  debug?(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'verbose' level log.
   */
  verbose?(message: any, ...optionalParams: any[]) {}

  /**
   * Set the enabled log levels. Called by \`app.useLogger()\`
   * when it's given an array of levels.
   */
  setLogLevels?(levels: LogLevel[]) {}
}</code></pre>
<p>Nest는 로그에 스트레이트를 통과하여, <code>error()</code>에서 스택 추적과 컨텍스트가 동일한 위치에 도착할 수 있습니다. <code>Logger</code> 인스턴스는 context가 마지막 인수로 부과될 때 <code>error()</code>이 혼자 메시지로 호출될 때 <code>undefined</code>를 스택 위치에 먼저 넣습니다.</p>
<table>
<thead>
<tr>
<th>통화</th>
<th><code>optionalParams</code>는 <code>error()</code>에 의해 받았습니다</th>
</tr>
</thead>
<tbody><tr>
<td><code>Logger.error('Failed', err.stack)</code></td>
<td><code>[err.stack]</code></td>
</tr>
<tr>
<td><code>Logger.error('Failed', 'MyService')</code></td>
<td><code>['MyService']</code></td>
</tr>
<tr>
<td><code>new Logger('MyService').error('Failed')</code></td>
<td><code>[undefined, 'MyService']</code></td>
</tr>
<tr>
<td><code>new Logger('MyService').error('Failed', err.stack)</code></td>
<td><code>[err.stack, 'MyService']</code></td>
</tr>
<tr>
<td><code>new Logger('MyService').error(err)</code></td>
<td><code>[undefined, 'MyService']</code></td>
</tr>
</tbody></table>
<p>하나의 인수로, 그것은 할 수 있습니다. 내장 <code>ConsoleLogger</code>은 스택 프레임이 포함될 때 스택 트래커로 문자열을 취합니다 (<code>at bootstrap (main.ts:8:9)</code>와 같은 indented line), 그리고 다른 컨텍스트로. 두 개로, 그들은 스택 추적 (또는 <code>undefined</code>) 및 그 순서에서 컨텍스트입니다. 메시지가 오류가 발생하면 마지막 행에 스택 추적은 오류 자체 (<code>message.stack</code>)에 있습니다. Nest의 예외 필터 로그는 <code>'ExceptionsHandler'</code> 컨텍스트와 함께 이 방법을 구별하지 않습니다.</p>
<p>Nest 애플리케이션 옵션 객체의 <code>logger</code> 속성을 통해 <code>MyLogger</code> 인스턴스를 공급할 수 있습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new MyLogger(),
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>이 기법은 단순하지만 <code>MyLogger</code> 클래스에 <a href="#/application/logger#dependency-injection">의존성 주입</a>을 사용하지 않습니다. 이 문제를 넓히고 특히 테스트에 대한, <code>MyLogger</code>의 재사용을 제한 할 수 있습니다. 더 나은 솔루션을 위해 아래의 Dependency Injection 섹션을 참조하십시오.</p>
<h2 id="extend-built-in-logger">확장 내장 로그</h2>
<p>스크래치에서 로거를 작성하는 것보다, 기본 구현의 내장 <code>ConsoleLogger</code> 클래스와 overriding 선택한 행동을 확장하여 귀하의 요구를 충족 할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { ConsoleLogger } from '@nestjs/common';

export class MyLogger extends ConsoleLogger {
  error(message: any, ...optionalParams: any[]) {
    // add your tailored logic here
    super.error(message, ...optionalParams);
  }
}</code></pre>
<p>Stack trace와 context가 <code>optionalParams</code>에 Custom 구현 섹션에 나열된 상태에서 도달합니다. <a href="#/application/logger#custom-implementation">↗ Custom implementation</a></p>
<p>동일한 접근법은 타임스탬프 형식을 변경합니다. 예를 들어, 로컬 형식의 날짜 대신 ISO 8601 타임스탬프를 인쇄하기 위해 보호 된 <code>getTimestamp()</code> 방법을 무시합니다.</p>
<pre data-lang="typescript"><code>import { ConsoleLogger } from '@nestjs/common';

export class IsoTimestampLogger extends ConsoleLogger {
  protected getTimestamp() {
    return new Date().toISOString();
  }
}</code></pre>
<pre data-lang="bash"><code>[Nest] 19096  - 2026-09-28T06:46:17.869Z     LOG [NestFactory] Starting Nest application...</code></pre>
<p>이것은 텍스트 출력에만 적용됩니다. <a href="#/application/logger#json-logging">JSON 로깅</a>으로 <code>timestamp</code> 필드는 항상 유닉스 epoch 이후 밀리 초입니다.</p>
<p>위의 애플리케이션 로깅 섹션을 위해 logger를 사용하여 기능 모듈에서 확장 된 로거를 사용할 수 있습니다. <a href="#/application/logger#using-the-logger-for-application-logging">↗ Using the logger for application logging</a></p>
<p>시스템 로깅을 위해 확장 된 <code>logger</code>을 사용하여 Nest를 말할 수 있습니다. <code>logger</code> 속성을 통해 시스템 로깅을 통해 응용 옵션 객체 (위의 <a href="#/application/logger#custom-implementation">사용자 정의 구현</a> 섹션에서 표시된대로) 또는 아래의 Dependency 주입 섹션에서 보이는 기술을 사용하여. 만약 당신이 그렇게하면, 위의 샘플 코드에서 보이는 것처럼 <code>super</code>를 호출, 부모 (붙박이) 클래스에 로그 방법을 호출하여 Nest가 기대하는 내장 기능에 의존 할 수 있도록. <a href="#/application/logger#dependency-injection">↗ 의존성 주입</a></p>
<h2 id="dependency-injection">의존성 주입</h2>
<p>더 진보 된 로깅 기능을 위해, 의존성 주입의 이점을 가지고. 예를 들어, <code>ConfigService</code>을 로그에 삽입하고, 다른 컨트롤러 및 / 또는 프로바이더로 사용자 정의 로그를 주입 할 수 있습니다. 사용자 정의 로그에 대한 의존성 주입을 활성화하려면 <code>LoggerService</code>을 구현하고 모듈의 프로바이더로서 클래스를 등록하십시오. 예를 들어, 다음을 할 수 있습니다.</p>
<ol>
<li><code>MyLogger</code> 클래스를 정의하여 내장 <code>ConsoleLogger</code> 또는 완전하게 이전 섹션에서 표시된 것과 같이,. <code>LoggerService</code> 인터페이스를 구현해야 합니다.</li>
<li><code>LoggerModule</code>을 아래에서 표시하고, 그 모듈에서 <code>MyLogger</code>를 제공합니다.</li>
</ol>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { MyLogger } from './my-logger.service.js';

@Module({
  providers: [MyLogger],
  exports: [MyLogger],
})
export class LoggerModule {}</code></pre>
<p>이 생성물로, 당신의 주문 통나무는 다른 어떤 단위든지에 유효합니다. <code>MyLogger</code> 클래스가 모듈의 일부이기 때문에 의존성 주입 (예를 들어 <code>ConfigService</code>)를 주입 할 수 있습니다. Nest에 대해 더 많은 단계가 필요하며 시스템 로깅 (예 : 부츠 스트랩 및 오류 처리)에 대한이 사용자 정의 로거를 사용합니다.</p>
<p>Application Instantiation (<code>NestFactory.create()</code>)가 어떤 모듈의 컨텍스트 밖에 발생하므로 초기화의 정상적인 의존성 주입 단계에 참여하지 않습니다. 따라서 최소한 하나의 애플리케이션 모듈이 <code>LoggerModule</code>를 가져올 수 있도록 <code>MyLogger</code> 클래스의 단일 톤 인스턴스를 즉시 트리거합니다.</p>
<p>다음 구성을 가진 <code>MyLogger</code>의 동일한 싱글턴 인스턴스를 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  bufferLogs: true,
});
app.useLogger(app.get(MyLogger));
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p>위의 예에서 <code>bufferLogs</code>은 <code>true</code>로 설정되어 모든 로그가 버퍼에서 정의 로그 (<code>MyLogger</code>이 경우)가 첨부되어있을 때까지 열립니다. <code>autoFlushLogs</code> 활성화 (기본값), Nest는 <code>app.listen()</code>에서 듣는 시작을 시작할 때 HTTP 애플리케이션 (또는 마이크로서비스)가 플러시를 플러시하고 독립 애플리케이션 컨텍스트가 <code>app.useLogger()</code>로 호출 할 때 플러시됩니다. 초기화가 실패하면 Nest가 바로 꺼집니다. Nest가 프로바이더를 만들 수 없습니다 (예를 들어, 공장이 던져지기 때문에), 그것은 버퍼와 오류를 인쇄하는 원래 <code>ConsoleLogger</code>로 돌아갑니다. <code>onModuleInit()</code> 리젝스와 같은 수명주기 후크가 될 때 Nest는 붙어있는 로그거를 통해 버퍼를 인쇄합니다 (또는 원래의 것을 통해 아무도 붙어있는 경우) 그러나 오류를 로그하지 않습니다 : <code>app.listen()</code>와 같은 초기화 시작 통화, 그것을 거부합니다. <code>autoFlushLogs</code>를 <code>false</code>로 설정하여 <code>app.flushLogs()</code> (또는 정적 <code>Logger.flush()</code>)로 버퍼를 직접 플러시합니다. <a href="#/standalone-applications">↗ application context</a></p>
</blockquote>
<p><code>NestApplication</code> 인스턴스의 <code>get()</code> 메소드는 <code>MyLogger</code>의 싱글톤 인스턴스를 검색합니다. 이 기술은 Nest에 의해 사용을위한 logger 인스턴스를 "inject"하는 데 필수적입니다. <code>app.get()</code> 통화는 모듈 가져 오기를 통해 인스턴스가 먼저 즉시 처리됩니다.</p>
<p>이 <code>MyLogger</code> 프로바이더를 기능 클래스에 주입할 수 있으며, Nest 시스템 로깅 및 애플리케이션 로깅을 통해 일관된 로깅 작업을 보장합니다. LOGGER를 사용하여 응용 로깅을하고 더 많은 정보를 위해 아래 사용자 정의 로거를 주입하십시오. <a href="#/application/logger#using-the-logger-for-application-logging">↗ Using the logger for application logging</a> <a href="#/application/logger#injecting-a-custom-logger">↗ Injecting a custom logger</a></p>
<blockquote>
<p>경고 프로바이더 공장 또는 lifecycle 걸이는 <code>process.exit()</code> 자체 (예를 들면, 실패한 연결 체크 후에), 또는 시작 단계 결코 정착하지 않습니다 (재고를 지키는 연결과 같은), 완충기에서 아무것도 인쇄되지 않습니다, 당신이 <code>Ctrl+C</code>로 과정을 멈추면. 오류를 제거하려면 초기화가 실패하고 Nest가 버퍼를 플러시합니다.</p>
</blockquote>
<p>시작 로그가 항상 볼 수있을 때, 프로세스 출구 또는 씰이면 버퍼링하지 마십시오. <code>logger</code> 인스턴스를 <code>logger</code> 옵션으로 <code>NestFactory.create()</code>로 전달하십시오. <a href="#/application/logger#custom-implementation">사용자 정의 구현</a>에 표시된 것처럼 각 줄을 로그로 기록됩니다. 즉, 의존성 주입 시스템 밖에서 생성되므로 <code>ConfigService</code>와 같은 제공업체를 주입할 수 없습니다.</p>
<h2 id="injecting-a-custom-logger">사용자 정의 로그를 주입하는 설명.</h2>
<p>시작하려면 다음과 같은 코드로 내장 된 로거를 확장하십시오. <code>scope</code> 옵션은 <code>ConsoleLogger</code> 하위 클래스의 구성 메타데이터로 제공되므로 각 소비자가 자신의 로그 인스턴스를 얻는 것과 동일한 <code>scope</code>을 지정합니다. 이 모듈은 <code>setContext()</code>을 통해 로그거에 고유한 컨텍스트를 설정하기 때문에 중요한 것은 단일턴과 함께 호출하는 것은 전체 앱의 컨텍스트를 덮어쓰게 됩니다. 이 예제에서는, 우리는 당신이 그렇게 할 수 있지만 <code>log()</code>, <code>warn()</code>, 등과 같은 개별 <code>ConsoleLogger</code> 방법을 확장하지 않습니다. <a href="#/fundamentals/injection-scopes">↗ transient</a></p>
<pre data-lang="typescript"><code>import { Injectable, Scope, ConsoleLogger } from '@nestjs/common';

@Injectable({ scope: Scope.TRANSIENT })
export class MyLogger extends ConsoleLogger {
  customLog() {
    this.log('Please feed the cat!');
  }
}</code></pre>
<p>다음, <code>LoggerModule</code>을 만들 같은 건설:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { MyLogger } from './my-logger.service.js';

@Module({
  providers: [MyLogger],
  exports: [MyLogger],
})
export class LoggerModule {}</code></pre>
<p>다음, <code>LoggerModule</code>을 기능 모듈로 가져 오기. <code>MyLogger</code>가 <code>ConsoleLogger</code>를 확장했기 때문에 <code>setContext()</code> 방법을 사용하고 컨텍스트 인식 사용자 정의 로그를 사용하여 시작 할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { MyLogger } from './my-logger.service.js';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  constructor(private myLogger: MyLogger) {
    // Due to transient scope, CatsService has its own unique instance of MyLogger,
    // so setting context here will not affect other instances in other services
    this.myLogger.setContext('CatsService');
  }

  findAll(): Cat[] {
    // You can call all the default methods
    this.myLogger.warn('About to return cats!');
    // And your custom methods
    this.myLogger.customLog();
    return this.cats;
  }
}</code></pre>
<p><code>MyLogger</code>은 <code>ConsoleLogger</code> API의 나머지를 상속합니다. <code>resetContext()</code>는 생성자에 전달된 컨텍스트를 복원하고 <code>isLevelEnabled('debug')</code>는 레벨이 현재 활성화되었는지 알려줍니다. 따라서 Discarded 라인에 대한 데이터를 준비할 수 있습니다.</p>
<p>마지막으로, Nest는 <code>main.ts</code> 파일에서 사용자 정의 로그의 인스턴스를 사용하려면 아래 그림과 같이. 이 예제는 로그 행동을 사용자 정의하지 않습니다 (<code>log()</code>, <code>warn()</code> 등과 같은 <code>ConsoleLogger</code> 방법을 overriding하면), 그래서이 단계는 엄격하게 여기에 필요하지 않습니다. 사용자 정의 논리를 그 방법에 추가하고 Nest를 원하면 동일한 구현을 사용합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  bufferLogs: true,
});
app.useLogger(new MyLogger());
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p><code>bufferLogs</code>을 <code>true</code>로 설정하는 대신 <strong>Hint</strong> Alternatively는 <code>logger: false</code> 옵션으로 로그를 일시적으로 비활성화 할 수 있습니다. <code>logger: false</code>를 <code>NestFactory.create()</code>로 전달하면 <code>useLogger()</code>로 호출 할 때까지 아무 것도 로그되지 않습니다. 그래서 중요한 초기화 오류를 놓치지 않을 수 있습니다. 기본 로그에 로그인한 초기 메시지가 마음에 들지 않으면 <code>logger: false</code> 옵션을 omit 합니다.</p>
</blockquote>
<h2 id="correlating-logs-with-requests">요청을 가진 상관관계 로그</h2>
<p>Centralizing logs는 저장을 해결, 조사하지. 모든 인스턴스가 동일한 장소에 발송되면 하드 부분은 수천 개의 간헐적인 라인에서 단일 요청을 재구성합니다. 즉, 매우 많은 생산 디버깅은 정말 상관 관계 ID를 발명의 작업이며, 모든 로그 통화를 통해 스레드, 그리고 그것을 통과하는 경로에 아무것도 떨어 뜨리고.</p>
<p><a href="https://www.observe.nestjs.com/">NestJS Observe</a>는 저작물을 제거합니다. Nest's <code>Logger</code>를 통해 작성된 <code>forwardLogs</code>과 각 라인에 턴하면 이미 부착 된 흔적이 붙었습니다.</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  serviceId: 'orders-api',
  forwardLogs: true,
});</code></pre>
<p><code>this.logger.log()</code>을 <code>orderId</code> 퍼럼으로 정확히 호출하십시오. 상관 관계가 없으며 서비스 레이어를 통해 스레드에 컨텍스트 객체가 없습니다. 실행 페이지에서, 하나의 요청을 위한 로그는 추적의 자신의 시계에 배치됩니다, 각 라인은 비행에 때 기록 된 때, 그래서 "오류 경고는 종료 전에 불을 경고"는 당신이 3 개의 로그 스트림을 통해 타임스탬프 대신 볼 수있는 무언가입니다.</p>
<p>구조화된 로깅 파라스는 또한 수행하므로 <code>orderId</code>은 메시지 텍스트로 평평하게되는 것보다 쿼리 가능한 필드를 유지한다. 로그 라인은 또한 자신의 권리에 경고, 예를 들면: "<code>payment declined</code>가 15 분에서 10 배 이상 나타나는 경우 나를 텔아.</p>
<p>만약 당신이 오히려 자신의 집계에 로그 콘텐츠를 유지한다면, 당신은 아무것도 전달하지 않습니다. <code>forwardLogs</code> 을 끄는 경우에도, SDK augments <code>ConsoleLogger</code> 는 요청 시 매수 ID를 처리하는 모든 라인입니다. 기본 형식의 선의 끝에 (<code>Trace ID: &lt;id&gt;</code>, 메시지 후), 그리고 <a href="#/application/logger#json-logging">JSON 로깅</a> 활성화를 가진 <code>traceId</code> 필드로:</p>
<pre data-lang="json"><code>{"level":"log","pid":66803,"timestamp":1789978166281,"message":"Payment captured","context":"OrdersService","traceId":"0199a3f2-7c1e-7b40-9d2a-5e8f1c3b7a64"}</code></pre>
<p>id는 기존의 스택에서 전체 추적으로 이동하기에 충분합니다. 기본적으로 <code>attachTraceIdToLogs</code> 옵션(<a href="#/observability/sdk#trace-correlation">Trace correlation</a> 참조)에 의해 제어됩니다. 요청 밖에서 작성된 라인(부트 스트랩, 예시)은 그대로 남아 있습니다. augmentation는 Nest의 내장 <code>ConsoleLogger</code>에만 적용됩니다. 외부 로거로 교체하면 <code>TracerService.currentTraceId()</code>로 id를 읽습니다. 앞으로와 그 중복 설정에 대한 SDK 참조를 참조하십시오. <a href="#/application/logger#use-external-logger">↗ external logger</a> <a href="#/observability/sdk#logs">↗ SDK reference</a></p>
<p>추적 ID는 요청의 길이에 사는 유일한 것은 아닙니다. SDK는 모든 요청, 작업, 메시지가 악기를 위한 <code>AsyncLocalStorage</code> 저장소를 유지하며 <code>setAttribute()</code>와 <code>getAttribute()</code>를 통해 <code>TracerService</code>가 노출됩니다. 그것은 사용자 또는 10에 대한 자연 장소이며, 요청은 모든 통화를 통해 스레드없이 모든 다운 스트림에서 읽기, 행동하고 있습니다. 요청시 발생하는 속성을 보고, Async 로컬 저장소 레시피는 상점에 직접 설정하는 것과 비교합니다. <a href="#/observability/manual-instrumentation#request-scoped-attributes">↗ Request-scoped attributes</a> <a href="#/recipes/async-local-storage">↗ 비동기 로컬 스토리지</a></p>
<h2 id="use-external-logger">외부 로거를 사용합니다.</h2>
<p>생산 쇼에서 로깅으로, 내장 로거는 이미 대부분의 애플리케이션에 대한 구조화 된 로깅을 다룹니다. 일부 요구 사항은 여전히 <a href="https://github.com/pinojs/pino">Pino</a> 또는 <a href="https://github.com/winstonjs/winston">Winston</a>과 같은 전용 라이브러리에 전화합니다. 여러 처리 운송 (파일, syslog, HTTP), 사용자 정의 serializers 또는 매우 높은 볼륨으로 로그인하는 서비스에 가장 낮은 가능한 오버 헤드. Node.js 애플리케이션과 마찬가지로 Nest의 이러한 모듈의 전체 이점을 얻을 수 있습니다. Custom 구현에 설명된 <code>LoggerService</code> 인터페이스를 구현하거나 커뮤니티 통합을 사용합니다. <a href="#/application/logger#logging-in-production">↗ Logging in production</a> <a href="#/application/logger#custom-implementation">↗ Custom implementation</a></p>
`,
  en: `<p>Nest comes with a built-in logger that is used during application bootstrapping and in several other circumstances, such as displaying caught exceptions (i.e., system logging). This functionality is provided by the <code>Logger</code> class in the <code>@nestjs/common</code> package. You can fully control the behavior of the logging system, including any of the following:</p>
<ul>
<li>disable logging entirely</li>
<li>specify the level of detail (e.g., display errors, warnings, debug information, etc.)</li>
<li>configure the formatting of log messages (raw, JSON, colorized, etc.)</li>
<li>override the timestamp in the default logger (e.g., use the ISO 8601 standard as the date format)</li>
<li>completely override the default logger</li>
<li>customize the default logger by extending it</li>
<li>use dependency injection to simplify composing and testing your application</li>
</ul>
<p>You can also use the built-in logger, or create your own custom implementation, to log your own application-level events and messages.</p>
<p>The built-in logger is not only a development convenience. Combined with <a href="#/application/logger#json-logging">JSON output</a>, <a href="#/application/logger#structured-logging-params">structured logging params</a>, and the trace id that <a href="#/application/logger#correlating-logs-with-requests">NestJS Observe</a> attaches to every line written during a request, it covers what most production applications need from a logger: one machine-readable record per line on stdout, queryable fields, log levels, and a way to tie each line back to the request that wrote it. Container platforms and log aggregators (CloudWatch, Cloud Logging, Datadog, Loki, Elasticsearch, and so on) ingest that output as-is, with no extra dependency in your application. The <a href="#/application/logger#logging-in-production">Logging in production</a> section below shows the full setup.</p>
<p>Reach for a dedicated library such as <a href="https://github.com/pinojs/pino">Pino</a> or <a href="https://github.com/winstonjs/winston">Winston</a> when you need something the built-in logger deliberately leaves out: writing to files or other transports from inside the process, custom serializers, or the last bit of throughput on very log-heavy services. See <a href="#/application/logger#use-external-logger">Use external logger</a>.</p>
<h2 id="basic-customization">Basic customization</h2>
<p>To disable logging, set the <code>logger</code> property to <code>false</code> in the (optional) Nest application options object, passed as the second argument to the <code>NestFactory.create()</code> method.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: false,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>To enable specific log levels, set the <code>logger</code> property to an array of strings specifying the log levels to display, as follows:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: ['error', 'warn'],
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>Values in the array can be any combination of <code>'log'</code>, <code>'fatal'</code>, <code>'error'</code>, <code>'warn'</code>, <code>'debug'</code>, and <code>'verbose'</code>.</p>
<blockquote>
<p><strong>Hint</strong> Log levels cascade from the most severe level in the array: every level at least as severe as that one is enabled too. <code>['log']</code> therefore also enables <code>'warn'</code>, <code>'error'</code>, and <code>'fatal'</code>. Less severe levels are enabled only if they are listed, so <code>['debug', 'error']</code> enables <code>'debug'</code>, <code>'error'</code>, and <code>'fatal'</code>, but not <code>'log'</code> or <code>'warn'</code>.</p>
</blockquote>
<p>To enable a level and everything more severe than it, build the array with <code>filterLogLevels()</code> instead of listing the levels by hand. It takes a string, which makes it a good fit for an environment variable:</p>
<pre data-lang="typescript"><code>import { filterLogLevels } from '@nestjs/common';

const app = await NestFactory.create(AppModule, {
  logger: filterLogLevels(process.env.LOG_LEVEL ?? '&gt;=warn'), // ['warn', 'error', 'fatal']
});</code></pre>
<p>Besides <code>'&gt;=warn'</code>, it accepts <code>'&gt;warn'</code> (more severe than <code>warn</code> only), a comma-separated list such as <code>'log,error'</code>, or a single level. An empty or unrecognized string returns all levels, and an unknown level after <code>&gt;</code> or <code>&gt;=</code> throws.</p>
<p>You don't need to wire this up yourself to read the levels from the environment: when no levels are passed, the built-in <code>ConsoleLogger</code> reads the <code>NEST_LOG_LEVEL</code> environment variable, in the same formats:</p>
<pre data-lang="bash"><code>NEST_LOG_LEVEL='&gt;=warn' node dist/main.js</code></pre>
<p>The variable is read the first time the logger checks a level, not when <code>@nestjs/common</code> is imported, so a value loaded later from a <code>.env</code> file is still picked up. Levels passed in code (through the <code>logger</code> option, the <code>logLevels</code> option, or <code>app.useLogger()</code>) take precedence over it. An invalid value logs a warning and enables every level.</p>
<p>To change the levels after the application has been created (for example, once your configuration has loaded), pass an array of levels to <code>app.useLogger()</code>. Nest hands it to the current logger's <code>setLogLevels()</code> method:</p>
<pre data-lang="typescript"><code>app.useLogger(['error', 'warn']);</code></pre>
<p>To disable colorized output, pass a <code>ConsoleLogger</code> instance with the <code>colors</code> property set to <code>false</code> as the value of the <code>logger</code> property:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    colors: false,
  }),
});</code></pre>
<p>Colors are also off by default when the <code>NO_COLOR</code> environment variable is set to any non-empty value.</p>
<p>To configure a prefix for each log message, pass a <code>ConsoleLogger</code> instance with the <code>prefix</code> property set:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    prefix: 'MyApp', // Default is "Nest"
  }),
});</code></pre>
<p>The following table lists all available options:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>logLevels</code></td>
<td>Enabled log levels. When not set, read from the <code>NEST_LOG_LEVEL</code> environment variable.</td>
<td><code>['log', 'fatal', 'error', 'warn', 'debug', 'verbose']</code></td>
</tr>
<tr>
<td><code>timestamp</code></td>
<td>If enabled, will print timestamp (time difference) between current and previous log message. Note: This option is not used when <code>json</code> is enabled.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>prefix</code></td>
<td>A prefix to be used for each log message. Note: This option is not used when <code>json</code> is enabled.</td>
<td><code>Nest</code></td>
</tr>
<tr>
<td><code>json</code></td>
<td>If enabled, will print the log message in JSON format.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>colors</code></td>
<td>If enabled, will print the log message in color.</td>
<td><code>true</code> (<code>false</code> if <code>json</code> is enabled or <code>NO_COLOR</code> is set)</td>
</tr>
<tr>
<td><code>context</code></td>
<td>The context of the logger.</td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>forceConsole</code></td>
<td>If enabled, will use <code>console.log</code>/<code>console.error</code> instead of <code>process.stdout.write</code>/<code>process.stderr.write</code>. Useful in test environments, such as Jest, that buffer console calls.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>compact</code></td>
<td>If enabled, will print the log message in a single line, even if it is an object with multiple properties. If set to a number, the most n inner elements are united on a single line as long as all properties fit into breakLength. Short array elements are also grouped together.</td>
<td><code>false</code> (<code>true</code> if <code>json</code> is enabled)</td>
</tr>
<tr>
<td><code>maxArrayLength</code></td>
<td>Specifies the maximum number of Array, TypedArray, Map, Set, WeakMap, and WeakSet elements to include when formatting. Set to null or Infinity to show all elements. Set to 0 or negative to show no elements. Ignored when <code>json</code> is enabled, colors are disabled, and <code>compact</code> is set to true as it produces a parseable JSON output.</td>
<td><code>100</code></td>
</tr>
<tr>
<td><code>maxStringLength</code></td>
<td>Specifies the maximum number of characters to include when formatting. Set to null or Infinity to show all elements. Set to 0 or negative to show no characters. Ignored when <code>json</code> is enabled, colors are disabled, and <code>compact</code> is set to true as it produces a parseable JSON output.</td>
<td><code>10000</code></td>
</tr>
<tr>
<td><code>sorted</code></td>
<td>If enabled, will sort keys while formatting objects. Can also be a custom sorting function. Ignored when <code>json</code> is enabled, colors are disabled, and <code>compact</code> is set to true as it produces a parseable JSON output.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>depth</code></td>
<td>Specifies the number of times to recurse while formatting object. This is useful for inspecting large objects. To recurse up to the maximum call stack size pass Infinity or null. Ignored when <code>json</code> is enabled, colors are disabled, and <code>compact</code> is set to true as it produces a parseable JSON output.</td>
<td><code>5</code></td>
</tr>
<tr>
<td><code>showHidden</code></td>
<td>If true, object's non-enumerable symbols and properties are included in the formatted result. WeakMap and WeakSet entries are also included as well as user defined prototype properties</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>redact</code></td>
<td>Properties to mask in logged values, as key names (<code>'password'</code>) or dotted paths (<code>'user.password'</code>). See <a href="#/application/logger#redacting-sensitive-values">Redacting sensitive values</a>.</td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>breakLength</code></td>
<td>The length at which input values are split across multiple lines. Set to Infinity to format the input as a single line (in combination with "compact" set to true). Ignored when <code>json</code> is enabled, colors are disabled, and <code>compact</code> is set to true as it produces a parseable JSON output.</td>
<td><code>Infinity</code> when <code>compact</code> is enabled, or when colors are off and <code>compact</code> isn't explicitly <code>false</code>; <code>80</code> otherwise</td>
</tr>
</tbody></table>
<h2 id="json-logging">JSON logging</h2>
<p>JSON logging is essential for application observability and for integration with log management systems. To enable it, create a <code>ConsoleLogger</code> instance with its <code>json</code> property set to <code>true</code>, and pass it as the value of the <code>logger</code> property when creating the application instance:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    json: true,
  }),
});</code></pre>
<p>This configuration outputs logs in a structured JSON format, which makes it easier to integrate with external systems such as log aggregators and cloud platforms. For example, platforms like <strong>AWS ECS</strong> (Elastic Container Service) natively support JSON logs, enabling features like:</p>
<ul>
<li><strong>Log filtering</strong>: narrow down logs based on fields like log level, timestamp, or custom metadata.</li>
<li><strong>Search and analysis</strong>: use query tools to analyze and track trends in your application's behavior.</li>
</ul>
<p>If you're using <a href="https://mau.nestjs.com">NestJS Mau</a>, JSON logging also lets you view logs in a well-organized, structured format, which is especially useful for debugging and performance monitoring.</p>
<blockquote>
<p><strong>Note</strong> When <code>json</code> is set to <code>true</code>, the <code>ConsoleLogger</code> defaults <code>colors</code> to <code>false</code> and <code>compact</code> to <code>true</code>. With those two values, each entry is serialized with <code>JSON.stringify()</code>, so the output is valid JSON, free of formatting artifacts. For development, you can explicitly set <code>colors</code> to <code>true</code> (or <code>compact</code> to <code>false</code>). Entries are then rendered with Node's <code>util.inspect()</code>, which is easier to read during local debugging but is no longer strict JSON.</p>
</blockquote>
<p>When JSON logging is enabled, the log output looks like this (on a single line):</p>
<pre data-lang="json"><code>{
  "level": "log",
  "pid": 19096,
  "timestamp": 1607370779834,
  "message": "Starting Nest application...",
  "context": "NestFactory"
}</code></pre>
<p>Each entry has the following fields:</p>
<ul>
<li><code>level</code>: the log level.</li>
<li><code>pid</code>: the process id.</li>
<li><code>timestamp</code>: when the entry was written, in milliseconds since the Unix epoch. The <code>timestamp</code> and <code>prefix</code> options, and a <a href="#/application/logger#extend-built-in-logger">custom timestamp format</a>, apply to text output only.</li>
<li><code>message</code>: the message, as passed to the logger.</li>
<li><code>context</code>: the logger context, when there is one.</li>
<li><code>stack</code>: the stack trace passed to <code>error()</code>, when there is one.</li>
<li><code>params</code>: the <a href="#/application/logger#structured-logging-params">structured logging params</a>, when any were passed.</li>
</ul>
<p>As in text mode, <code>error</code> entries are written to stderr and all other levels to stdout.</p>
<h2 id="structured-logging-params">Structured logging params</h2>
<p>Log messages often need to carry metadata: a user id, a request duration, a correlation id. Starting with NestJS v12, plain objects passed <strong>after</strong> the first message argument are treated as structured params and attached to the same log entry instead of being emitted as separate log records.</p>
<pre data-lang="typescript"><code>const logger = new Logger('UserService');
logger.log('User created', { userId: 1, email: 'foo@bar.com' });</code></pre>
<p>In text mode, the params are appended inline to the same formatted line:</p>
<pre data-lang="plaintext"><code>[Nest] 3785  - 02/26/2026, 10:04:41 AM     LOG [UserService] User created { userId: 1, email: 'foo@bar.com' }</code></pre>
<p>When several plain objects are passed, they are merged into a single set of params:</p>
<pre data-lang="typescript"><code>logger.log('Request handled', { method: 'GET' }, { path: '/api', duration: 42 });</code></pre>
<pre data-lang="plaintext"><code>[Nest] 3785  - 02/26/2026, 10:04:41 AM     LOG [UserService] Request handled { method: 'GET', path: '/api', duration: 42 }</code></pre>
<p>In JSON mode, params are nested under a <code>params</code> key by default:</p>
<pre data-lang="json"><code>{
  "level": "log",
  "pid": 3785,
  "timestamp": 1772089691769,
  "message": "User created",
  "context": "UserService",
  "params": { "userId": 1, "email": "foo@bar.com" }
}</code></pre>
<p>To spread them into the root of the JSON object instead (which some log aggregators prefer), enable <code>flattenParams</code>:</p>
<pre data-lang="typescript"><code>new ConsoleLogger({ json: true, flattenParams: true });</code></pre>
<pre data-lang="json"><code>{
  "level": "log",
  "pid": 3785,
  "timestamp": 1772089691769,
  "message": "User created",
  "context": "UserService",
  "userId": 1,
  "email": "foo@bar.com"
}</code></pre>
<p>The relevant <code>ConsoleLogger</code> options are:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>structuredParams</code></td>
<td>If enabled, plain objects logged after the message are attached to the same entry as params.</td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>flattenParams</code></td>
<td>If enabled, params are spread into the root of the JSON record instead of nested under <code>params</code>. A param whose key the record already uses (such as <code>message</code> or <code>level</code>) is dropped. JSON mode only; requires <code>structuredParams</code>.</td>
<td><code>false</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> Only <strong>plain objects</strong> are treated as params. Arrays, strings, numbers, class instances, and <code>null</code> are still logged as separate messages (a string passed as the <em>last</em> argument is still treated as the context), and a plain object passed as the <em>first</em> argument is still treated as the message itself. Set <code>structuredParams: false</code> to restore the pre-v12 behavior.</p>
</blockquote>
<h2 id="redacting-sensitive-values">Redacting sensitive values</h2>
<p>Headers, request bodies, and errors from HTTP clients passed to the logger often carry secrets. To keep them out of the output, list the properties to mask in the <code>redact</code> option:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    json: true,
    redact: ['password', 'authorization', 'user.token'],
  }),
});</code></pre>
<pre data-lang="typescript"><code>logger.log('User signed in', {
  userId: 1,
  password: 'secret',
  headers: { authorization: 'Bearer abc' },
});
// {"level":"log",...,"message":"User signed in","params":{"userId":1,"password":"[REDACTED]","headers":{"authorization":"[REDACTED]"}}}</code></pre>
<p>A name without dots (<code>password</code>) matches a property with that name at any depth. A dotted path (<code>user.token</code>) matches when the last keys leading to a property are those keys, also at any depth. Array indices are skipped, so <code>users.token</code> also matches <code>{ users: [{ token }] }</code>. Keys are compared case-insensitively. To use another replacement than <code>"[REDACTED]"</code>, pass an object: <code>redact: { paths: ['password'], censor: '***' }</code>.</p>
<p>Redaction applies to structured params and to messages that are not strings (objects, arrays, and errors, including their <code>cause</code>), in both text and JSON mode. String messages, the error message, and the stack trace are printed as they are, so don't interpolate secrets into them. The values you log are never mutated: only the objects on the way to a masked property are copied.</p>
<h2 id="logging-in-production">Logging in production</h2>
<p>Put together, JSON output and structured params give you production-grade logs from the built-in logger alone:</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule, {
  logger: new ConsoleLogger({
    json: true,
    logLevels: ['log', 'warn', 'error', 'fatal'],
  }),
});</code></pre>
<pre data-lang="typescript"><code>// orders.service.ts
@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  async capture(order: Order) {
    // ...
    this.logger.log('Payment captured', { orderId: order.id, amount: order.total });
  }
}</code></pre>
<p>With <a href="#/application/logger#correlating-logs-with-requests">NestJS Observe</a> installed, each line written during a request also carries that request's trace id, without changing a single log call:</p>
<pre data-lang="json"><code>{"level":"log","pid":66803,"timestamp":1789978166281,"message":"Payment captured","context":"OrdersService","params":{"orderId":"ord_8f2a","amount":4200},"traceId":"0199a3f2-7c1e-7b40-9d2a-5e8f1c3b7a64"}</code></pre>
<p>That single line is filterable by level and context, queryable by <code>orderId</code>, and joinable to every other line from the same request, which is the job most teams install a third-party logger to do. Write logs to stdout like this and let the platform (Docker, Kubernetes, ECS, Cloud Run, and so on) collect and ship them. That keeps rotation, buffering, and delivery out of your application process.</p>
<blockquote>
<p><strong>Hint</strong> Set <code>flattenParams: true</code> if your aggregator indexes top-level fields only, so <code>orderId</code> becomes a root-level field instead of <code>params.orderId</code>.</p>
</blockquote>
<h2 id="using-the-logger-for-application-logging">Using the logger for application logging</h2>
<p>You can combine several of the techniques above to provide consistent behavior and formatting across both Nest system logging and your own application event/message logging.</p>
<p>A good practice is to instantiate the <code>Logger</code> class from <code>@nestjs/common</code> in each of your services, supplying the service name as the <code>context</code> argument of the <code>Logger</code> constructor:</p>
<pre data-lang="typescript"><code>import { Logger, Injectable } from '@nestjs/common';

@Injectable()
class MyService {
  private readonly logger = new Logger(MyService.name);

  doSomething() {
    this.logger.log('Doing something...');
  }
}</code></pre>
<p>In the default logger implementation, <code>context</code> is printed in square brackets, like <code>NestFactory</code> in the example below:</p>
<pre data-lang="bash"><code>[Nest] 19096  - 12/08/2019, 7:12:59 AM     LOG [NestFactory] Starting Nest application...</code></pre>
<p>If a message is expensive to build, pass a function that returns it instead. In the default text format, the built-in <code>ConsoleLogger</code> calls the function only when the level is enabled, so a disabled <code>debug</code> line costs nothing:</p>
<pre data-lang="typescript"><code>this.logger.debug(() =&gt; \`Cache state: \${JSON.stringify(this.cache.dump())}\`);</code></pre>
<p>If you supply a custom logger via <code>app.useLogger()</code>, Nest uses it internally, and calls made through <code>Logger</code> instances are delegated to it. Your code remains implementation agnostic, and you can substitute the default logger with your own by calling <code>app.useLogger()</code>.</p>
<p>For example, if you follow the steps in the <a href="#/application/logger#dependency-injection">Dependency injection</a> section below and call <code>app.useLogger(app.get(MyLogger))</code>, subsequent calls to <code>this.logger.log()</code> from <code>MyService</code> result in calls to the <code>log()</code> method of the <code>MyLogger</code> instance.</p>
<p>This is suitable for most cases. If you need more customization (like adding and calling custom methods), see the <a href="#/application/logger#injecting-a-custom-logger">Injecting a custom logger</a> section.</p>
<h2 id="logs-with-timestamps">Logs with timestamps</h2>
<p>To print a timestamp difference for every logged message, pass the optional <code>timestamp: true</code> setting when creating the logger instance:</p>
<pre data-lang="typescript"><code>import { Logger, Injectable } from '@nestjs/common';

@Injectable()
class MyService {
  private readonly logger = new Logger(MyService.name, { timestamp: true });

  doSomething() {
    this.logger.log('Doing something with timestamp here -&gt;');
  }
}</code></pre>
<p>This will produce output in the following format:</p>
<pre data-lang="bash"><code>[Nest] 19096  - 04/19/2024, 7:12:59 AM     LOG [MyService] Doing something with timestamp here -&gt; +5ms</code></pre>
<p>Note the <code>+5ms</code> at the end of the line. It is the time elapsed since the previous line written by any <code>ConsoleLogger</code> in the process, not only by this logger.</p>
<h2 id="custom-implementation">Custom implementation</h2>
<p>You can provide a custom logger implementation for Nest to use for system logging by setting the <code>logger</code> property to an object that fulfills the <code>LoggerService</code> interface. For example, you can tell Nest to use the global JavaScript <code>console</code> object (which implements the <code>LoggerService</code> interface), as follows:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: console,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>To implement your own custom logger, implement each of the methods of the <code>LoggerService</code> interface, as shown below:</p>
<pre data-lang="typescript"><code>import { LoggerService, LogLevel, Injectable } from '@nestjs/common';

@Injectable()
export class MyLogger implements LoggerService {
  /**
   * Write a 'log' level log.
   */
  log(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'fatal' level log.
   */
  fatal(message: any, ...optionalParams: any[]) {}

  /**
   * Write an 'error' level log.
   */
  error(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'warn' level log.
   */
  warn(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'debug' level log.
   */
  debug?(message: any, ...optionalParams: any[]) {}

  /**
   * Write a 'verbose' level log.
   */
  verbose?(message: any, ...optionalParams: any[]) {}

  /**
   * Set the enabled log levels. Called by \`app.useLogger()\`
   * when it's given an array of levels.
   */
  setLogLevels?(levels: LogLevel[]) {}
}</code></pre>
<p>Nest passes the arguments of a call straight through to your logger, so in <code>error()</code> a stack trace and a context can arrive in the same position. A <code>Logger</code> instance created with a context appends it as the last argument and, when <code>error()</code> was called with the message alone, puts <code>undefined</code> in the stack position first:</p>
<table>
<thead>
<tr>
<th>Call</th>
<th><code>optionalParams</code> received by <code>error()</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Logger.error('Failed', err.stack)</code></td>
<td><code>[err.stack]</code></td>
</tr>
<tr>
<td><code>Logger.error('Failed', 'MyService')</code></td>
<td><code>['MyService']</code></td>
</tr>
<tr>
<td><code>new Logger('MyService').error('Failed')</code></td>
<td><code>[undefined, 'MyService']</code></td>
</tr>
<tr>
<td><code>new Logger('MyService').error('Failed', err.stack)</code></td>
<td><code>[err.stack, 'MyService']</code></td>
</tr>
<tr>
<td><code>new Logger('MyService').error(err)</code></td>
<td><code>[undefined, 'MyService']</code></td>
</tr>
</tbody></table>
<p>With one argument, it can be either. The built-in <code>ConsoleLogger</code> takes a string as a stack trace when it contains stack frames (an indented line such as <code>at bootstrap (main.ts:8:9)</code> after the first line), and as a context otherwise. With two, they are the stack trace (or <code>undefined</code>) and the context, in that order. When the message is an error, as in the last row, its stack trace is on the error itself (<code>message.stack</code>). Nest's exception filters log unhandled exceptions this way, with the <code>'ExceptionsHandler'</code> context.</p>
<p>You can then supply an instance of <code>MyLogger</code> via the <code>logger</code> property of the Nest application options object:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  logger: new MyLogger(),
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>This technique, while simple, doesn't use dependency injection for the <code>MyLogger</code> class. This can pose challenges, particularly for testing, and limits the reusability of <code>MyLogger</code>. For a better solution, see the <a href="#/application/logger#dependency-injection">Dependency injection</a> section below.</p>
<h2 id="extend-built-in-logger">Extend built-in logger</h2>
<p>Rather than writing a logger from scratch, you may be able to meet your needs by extending the built-in <code>ConsoleLogger</code> class and overriding selected behavior of the default implementation:</p>
<pre data-lang="typescript"><code>import { ConsoleLogger } from '@nestjs/common';

export class MyLogger extends ConsoleLogger {
  error(message: any, ...optionalParams: any[]) {
    // add your tailored logic here
    super.error(message, ...optionalParams);
  }
}</code></pre>
<p>The stack trace and the context reach <code>optionalParams</code> as listed in the <a href="#/application/logger#custom-implementation">Custom implementation</a> section.</p>
<p>The same approach changes the timestamp format. For example, to print ISO 8601 timestamps instead of the locale-formatted date, override the protected <code>getTimestamp()</code> method:</p>
<pre data-lang="typescript"><code>import { ConsoleLogger } from '@nestjs/common';

export class IsoTimestampLogger extends ConsoleLogger {
  protected getTimestamp() {
    return new Date().toISOString();
  }
}</code></pre>
<pre data-lang="bash"><code>[Nest] 19096  - 2026-09-28T06:46:17.869Z     LOG [NestFactory] Starting Nest application...</code></pre>
<p>This applies to text output only. With <a href="#/application/logger#json-logging">JSON logging</a>, the <code>timestamp</code> field is always milliseconds since the Unix epoch.</p>
<p>You can use such an extended logger in your feature modules as described in the <a href="#/application/logger#using-the-logger-for-application-logging">Using the logger for application logging</a> section above.</p>
<p>You can tell Nest to use your extended logger for system logging by passing an instance of it via the <code>logger</code> property of the application options object (as shown in the <a href="#/application/logger#custom-implementation">Custom implementation</a> section above), or by using the technique shown in the <a href="#/application/logger#dependency-injection">Dependency injection</a> section below. If you do so, call <code>super</code>, as shown in the sample code above, to delegate the log method call to the parent (built-in) class so that Nest can rely on the built-in features it expects.</p>
<h2 id="dependency-injection">Dependency injection</h2>
<p>For more advanced logging functionality, take advantage of dependency injection. For example, you may want to inject a <code>ConfigService</code> into your logger to customize it, and in turn inject your custom logger into other controllers and/or providers. To enable dependency injection for your custom logger, create a class that implements <code>LoggerService</code> and register that class as a provider in a module. For example, you can:</p>
<ol>
<li>Define a <code>MyLogger</code> class that either extends the built-in <code>ConsoleLogger</code> or completely overrides it, as shown in the previous sections. Be sure to implement the <code>LoggerService</code> interface.</li>
<li>Create a <code>LoggerModule</code> as shown below, and provide <code>MyLogger</code> from that module.</li>
</ol>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { MyLogger } from './my-logger.service.js';

@Module({
  providers: [MyLogger],
  exports: [MyLogger],
})
export class LoggerModule {}</code></pre>
<p>With this construct, your custom logger is available to any other module. Because your <code>MyLogger</code> class is part of a module, it can use dependency injection (for example, to inject a <code>ConfigService</code>). One more step is needed for Nest to use this custom logger for system logging (e.g., for bootstrapping and error handling).</p>
<p>Because application instantiation (<code>NestFactory.create()</code>) happens outside the context of any module, it doesn't participate in the normal dependency injection phase of initialization. So you must ensure that at least one application module imports the <code>LoggerModule</code>, which triggers Nest to instantiate a singleton instance of the <code>MyLogger</code> class.</p>
<p>You can then instruct Nest to use the same singleton instance of <code>MyLogger</code> with the following construction:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  bufferLogs: true,
});
app.useLogger(app.get(MyLogger));
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p><strong>Note</strong> In the example above, <code>bufferLogs</code> is set to <code>true</code> so that all logs are held in a buffer until a custom logger (<code>MyLogger</code> in this case) is attached. With <code>autoFlushLogs</code> enabled (the default), Nest flushes the buffer on its own: an HTTP application (or microservice) flushes it when it starts listening in <code>app.listen()</code>, and a standalone <a href="#/standalone-applications">application context</a> flushes it when you call <code>app.useLogger()</code>. If initialization fails, Nest flushes it right away. When Nest can't create a provider (for example, because its factory throws), it falls back to the original <code>ConsoleLogger</code> to print the buffer and the error. When a lifecycle hook such as <code>onModuleInit()</code> rejects, Nest prints the buffer through the logger you attached (or through the original one, if none is attached yet) but doesn't log the error: the call that started initialization, such as <code>app.listen()</code>, rejects with it. Set <code>autoFlushLogs</code> to <code>false</code> to flush the buffer yourself with <code>app.flushLogs()</code> (or the static <code>Logger.flush()</code>).</p>
</blockquote>
<p>Here, the <code>get()</code> method of the <code>NestApplication</code> instance retrieves the singleton instance of <code>MyLogger</code>. This technique is essentially a way to "inject" a logger instance for use by Nest. The <code>app.get()</code> call depends on that instance first being instantiated through a module import, as described above.</p>
<p>You can also inject this <code>MyLogger</code> provider into your feature classes, ensuring consistent logging behavior across both Nest system logging and application logging. See <a href="#/application/logger#using-the-logger-for-application-logging">Using the logger for application logging</a> and <a href="#/application/logger#injecting-a-custom-logger">Injecting a custom logger</a> below for more information.</p>
<blockquote>
<p><strong>Warning</strong> If a provider factory or a lifecycle hook calls <code>process.exit()</code> itself (for example, after a failed connection check), or a startup step never settles (such as a connection that keeps retrying), nothing in the buffer is printed, not even when you stop the process with <code>Ctrl+C</code>. Throw an error instead, so that initialization fails and Nest flushes the buffer.</p>
</blockquote>
<p>When startup logs must always be visible, even if the process exits or stalls, don't buffer them: pass a logger instance as the <code>logger</code> option of <code>NestFactory.create()</code>, as shown in <a href="#/application/logger#custom-implementation">Custom implementation</a>, so that Nest hands each line to it as soon as it is logged. That instance is created outside the dependency injection system, so it can't inject providers such as <code>ConfigService</code>.</p>
<h2 id="injecting-a-custom-logger">Injecting a custom logger</h2>
<p>To start, extend the built-in logger with code like the following. The <code>scope</code> option, supplied as configuration metadata for the <code>ConsoleLogger</code> subclass, specifies a <a href="#/fundamentals/injection-scopes">transient</a> scope so that each consumer gets its own logger instance. This is important because each module sets a unique context on its logger via <code>setContext()</code> — with a singleton, that call would overwrite the context across the entire app. In this example, we do not extend the individual <code>ConsoleLogger</code> methods (like <code>log()</code>, <code>warn()</code>, etc.), though you may choose to do so.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope, ConsoleLogger } from '@nestjs/common';

@Injectable({ scope: Scope.TRANSIENT })
export class MyLogger extends ConsoleLogger {
  customLog() {
    this.log('Please feed the cat!');
  }
}</code></pre>
<p>Next, create a <code>LoggerModule</code> with a construction like this:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { MyLogger } from './my-logger.service.js';

@Module({
  providers: [MyLogger],
  exports: [MyLogger],
})
export class LoggerModule {}</code></pre>
<p>Next, import the <code>LoggerModule</code> into your feature module. Because <code>MyLogger</code> extends <code>ConsoleLogger</code>, you can use its <code>setContext()</code> method and start using the context-aware custom logger, like this:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { MyLogger } from './my-logger.service.js';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  constructor(private myLogger: MyLogger) {
    // Due to transient scope, CatsService has its own unique instance of MyLogger,
    // so setting context here will not affect other instances in other services
    this.myLogger.setContext('CatsService');
  }

  findAll(): Cat[] {
    // You can call all the default methods
    this.myLogger.warn('About to return cats!');
    // And your custom methods
    this.myLogger.customLog();
    return this.cats;
  }
}</code></pre>
<p><code>MyLogger</code> inherits the rest of the <code>ConsoleLogger</code> API too: <code>resetContext()</code> restores the context passed to the constructor, and <code>isLevelEnabled('debug')</code> tells you whether a level is currently enabled, so you can skip preparing data for a line that would be discarded.</p>
<p>Finally, instruct Nest to use an instance of the custom logger in your <code>main.ts</code> file, as shown below. This example doesn't customize the logger behavior (by overriding <code>ConsoleLogger</code> methods like <code>log()</code>, <code>warn()</code>, etc.), so this step isn't strictly needed here. It <strong>is</strong> needed if you add custom logic to those methods and want Nest to use the same implementation.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  bufferLogs: true,
});
app.useLogger(new MyLogger());
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p><strong>Hint</strong> Alternatively, instead of setting <code>bufferLogs</code> to <code>true</code>, you could temporarily disable the logger with the <code>logger: false</code> option. Be aware that if you pass <code>logger: false</code> to <code>NestFactory.create()</code>, nothing is logged until you call <code>useLogger()</code>, so you may miss important initialization errors. If you don't mind some initial messages being logged with the default logger, omit the <code>logger: false</code> option.</p>
</blockquote>
<h2 id="correlating-logs-with-requests">Correlating logs with requests</h2>
<p>Centralizing logs solves storage, not investigation. Once every instance ships to the same place, the hard part becomes reconstructing a <em>single</em> request out of thousands of interleaved lines. That is why so much production debugging is really the work of inventing a correlation id, threading it through every log call, and hoping nothing on the path forgot to pass it along.</p>
<p><a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> removes that bookkeeping. Turn on <code>forwardLogs</code> and every line written through Nest's <code>Logger</code> is captured with the trace it was written in already attached:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  serviceId: 'orders-api',
  forwardLogs: true,
});</code></pre>
<p>You keep calling <code>this.logger.log()</code> with an <code>orderId</code> param exactly as before: no correlation id to generate, no context object to thread through your service layer. On an execution page, the logs for that one request are then placed on the trace's own clock, each line sitting next to the span that was in flight when it was written, so "the retry warning fired <em>before</em> the timeout, not after" is something you can see instead of infer from timestamps across three log streams.</p>
<p>Structured logging params carry through as well, so <code>orderId</code> stays a queryable field rather than being flattened into the message text. Log lines are also alertable in their own right, for example: "tell me when <code>payment declined</code> appears more than 10 times in 15 minutes".</p>
<p>If you would rather keep log content in your own aggregator, you do not have to forward anything. Even with <code>forwardLogs</code> off, the SDK augments <code>ConsoleLogger</code> so every line written during a request carries that request's trace id: at the end of the line in the default format (<code>   Trace ID: &lt;id&gt;</code>, after the message), and as a <code>traceId</code> field with <a href="#/application/logger#json-logging">JSON logging</a> enabled:</p>
<pre data-lang="json"><code>{"level":"log","pid":66803,"timestamp":1789978166281,"message":"Payment captured","context":"OrdersService","traceId":"0199a3f2-7c1e-7b40-9d2a-5e8f1c3b7a64"}</code></pre>
<p>That id is enough to jump from a line in your existing stack to the full trace in the dashboard. It is on by default and controlled by the <code>attachTraceIdToLogs</code> option (see <a href="#/observability/sdk#trace-correlation">Trace correlation</a>). Lines written outside a request (during bootstrap, for example) are left as they are. The augmentation applies to Nest's built-in <code>ConsoleLogger</code> only, so if you replace it with an <a href="#/application/logger#use-external-logger">external logger</a>, read the id yourself with <code>TracerService.currentTraceId()</code>. See the <a href="#/observability/sdk#logs">SDK reference</a> for forwarding and its redaction settings.</p>
<p>The trace id is not the only thing that lives for the length of a request. The SDK keeps an <code>AsyncLocalStorage</code> store for every request, job, and message it instruments, and <code>TracerService</code> exposes it through <code>setAttribute()</code> and <code>getAttribute()</code>. That is the natural place for the user or tenant a request is acting for, readable from anywhere downstream without threading it through every call. See <a href="#/observability/manual-instrumentation#request-scoped-attributes">Request-scoped attributes</a>, and the <a href="#/recipes/async-local-storage">Async local storage</a> recipe for how it compares to a store you set up yourself.</p>
<h2 id="use-external-logger">Use external logger</h2>
<p>As <a href="#/application/logger#logging-in-production">Logging in production</a> shows, the built-in logger already covers structured, centralized logging for most applications. Some requirements still call for a dedicated library such as <a href="https://github.com/pinojs/pino">Pino</a> or <a href="https://github.com/winstonjs/winston">Winston</a>: multiple in-process transports (files, syslog, HTTP), custom serializers, or the lowest possible overhead on services that log at very high volume. As with any standard Node.js application, you can take full advantage of such modules in Nest: implement the <code>LoggerService</code> interface as described in <a href="#/application/logger#custom-implementation">Custom implementation</a>, or use a community integration.</p>
`
})
