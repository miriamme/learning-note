// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/dashboard-host", {
  ko: `<p>자체의 프로그램으로 대쉬보드는 설정만으로 구성 (4.8). <a href="#/quartz-4.x/packages/http-api">HTTP API</a>를 통해 스케줄러를 프론트에 읽고 데이터베이스에 모든 스케줄러를 읽고 에이전트로 다이얼을 받아 들일 수 있습니다. 1개의 프로그램, 2개의 배급: <a href="#/quartz-4.x/packages/dashboard">↗ 대시보드</a> <a href="#/quartz-4.x/packages/dashboard-agent">↗ 대시보드 에이전트</a></p>
<table>
<thead>
<tr>
<th></th>
<th>그것</th>
<th>설정에서</th>
</tr>
</thead>
<tbody><tr>
<td><code>dotnet tool</code></td>
<td><code>dotnet tool install --global Quartz.Dashboard.Host</code>, 그 다음 <code>quartz-dashboard</code></td>
<td>Arguments, 환경 변수, 작업 디렉터리의 <code>appsettings.json</code></td>
</tr>
<tr>
<td>컨테이너 이미지</td>
<td><code>ghcr.io/quartznet/quartz-dashboard</code></td>
<td>환경 변수, <code>appsettings.json</code>는 <code>/app</code>에 장착</td>
</tr>
</tbody></table>
<p>Aspire <code>AppHost</code>에서 <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>을 사용하여 이미지를 실행하고 설정을 작성합니다.</p>
<h2 id="running-it">그것을 실행</h2>
<pre data-lang="shell"><code>quartz-dashboard --urls http://localhost:5000 \\
  --Quartz:Dashboard:Authentication:Mode=Token \\
  --Quartz:Dashboard:Authentication:Tokens:Administrator=&lt;32 random characters&gt; \\
  --Quartz:Dashboard:Targets:orders:ConnectionString="Host=db;Database=quartz;Username=quartz;Password=…"</code></pre>
<pre data-lang="shell"><code>docker run -p 8080:8080 \\
  -e Quartz__Dashboard__Authentication__Mode=Token \\
  -e Quartz__Dashboard__Authentication__Tokens__Administrator=&lt;32 random characters&gt; \\
  -e Quartz__Dashboard__Targets__orders__ConnectionString="Host=db;Database=quartz;Username=quartz;Password=…" \\
  ghcr.io/quartznet/quartz-dashboard:4.8</code></pre>
<p><code>/quartz</code>을 열고 토큰과 서명하십시오. <code>Quartz:Dashboard</code> 아래에 모든 키는 <code>Quartz__Dashboard__…</code>을 환경 변수로 작성했습니다.</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>/quartz</code></td>
<td>대시보드 (<code>DashboardPath</code>)를 설명합니다. <code>/</code>는 여기에서 리디렉션합니다.</td>
</tr>
<tr>
<td><code>/login</code>, <code>/logout</code></td>
<td>Sign-in 및 sign-out (<code>Token</code> 모드)</td>
</tr>
<tr>
<td><code>/quartz/agents</code></td>
<td>에이전트 토큰이 설정될 때 에이전트 허브</td>
</tr>
<tr>
<td><code>/quartz-api</code></td>
<td>모든 스케줄러의 <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">HTTP API</a>는 대쉬보드 쇼, <code>HttpApi:Enabled</code> (4.9)</td>
</tr>
<tr>
<td><code>/quartz-mcp</code></td>
<td><a href="#/quartz-4.x/packages/dashboard-host#mcp-endpoint">MCP 엔드포인트</a>는 모든 스케줄러 대시보드 쇼, <code>Mcp:Enabled</code> (4.9)</td>
</tr>
<tr>
<td><code>/healthz</code></td>
<td>익명성: <code>200 Healthy</code> 프로세스 답변 동안. 그것은 대상과 데이터베이스를 묻지 않습니다</td>
</tr>
</tbody></table>
<h2 id="authentication">인증</h2>
<p><code>Authentication:Mode</code>이 필요합니다. 호스트가 시작하지 않고: 이벤트 <code>9402</code>를 로그하고 코드 1을 종료하면 설정에서 다른 실수를하지 않습니다.</p>
<table>
<thead>
<tr>
<th>모드</th>
<th>누가 표지판</th>
<th>Settings</th>
</tr>
</thead>
<tbody><tr>
<td><code>Token</code></td>
<td>누구든지 해당 토큰의 역할에 서명 형태로 토큰을 선물합니다.</td>
<td><code>Tokens:Viewer</code>, <code>Tokens:Operator</code>, <code>Tokens:Administrator</code> (최소한도, 16+ 문자, 모든 다른); <code>AllowTokenInUrl</code></td>
</tr>
<tr>
<td><code>OpenIdConnect</code></td>
<td><code>Roles:*</code>의 역할에 정체적 공급자의 사용자는 그들의 자신의</td>
<td><code>Authority</code>, <code>ClientId</code>, <code>ClientSecret</code>, <code>Scopes</code>, <code>NameClaimType</code> (<code>name</code>), <code>RoleClaimType</code> (<code>roles</code>), <code>RequireHttpsMetadata</code> (<code>true</code>)</td>
</tr>
<tr>
<td><code>Unsecured</code></td>
<td>모든 방문자, credential없이</td>
<td><code>UnsecuredAccess</code> : <code>View</code> (기본값) 또는 <code>Operate</code>, 결코 <code>Administer</code></td>
</tr>
</tbody></table>
<ul>
<li>역할은 연산자 역할입니다. 뷰어는, 연산자는 일시 정지, 재시작, 트리거 및 중단, 관리자는 또한 추가, 편집 및 삭제. 호스트는 <code>RequireSchedulerRoles</code>과 정책을 구축합니다.</li>
<li><code>Token</code> 모드는 일정한 시간에 토큰을 비교하고 <code>HttpOnly</code>, <code>SameSite</code>=Strict 쿠키를 사용하여 방문자를 8 시간 동안 갱신하고 사용 중 갱신합니다. <code>AllowTokenInUrl=true</code>는 <code>/login?t=&lt;token&gt;</code>도 허용하며, 주소에 대한 브라우저를 이동하십시오. 기본적으로 OFF; <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>은 서명 링크에 대해 설정합니다.</li>
<li><code>OpenIdConnect</code> 모드는 <code>Roles:Viewers</code>, <code>Roles:Operators</code> 또는 <code>Roles:Administrators</code>, 공급자의 역할 값이 필요합니다. 호스트가 시작되지 않는 한 호스트가 거부합니다. 쿠키는 <code>SameSite</code>=Lax: 공급자는 다른 사이트에서 브라우저를 다시 보냅니다. 리디렉션 URI로 <code>{host}/signin-oidc</code> 등록.</li>
<li><code>Unsecured</code> 모드는 모든 시작에서 경고 <code>9401</code>를 기록합니다. 모든 방문자가 이미 신뢰할 수 있는 네트워크에 사용합니다.</li>
<li>모든 모드에서 <code>Roles:Operations:&lt;operation&gt;</code>으로 작업을 <code>Operate</code> 또는 <code>Administer</code>에 배정할 수 있습니다. 예를 들면 <code>Roles:Operations:AddCalendar=Operate</code>입니다. HTTP API가 공개하지 않는 이름을 지정하면 시작이 거부됩니다. <code>Unsecured</code> 모드에서는 기본적으로 <code>Administer</code>가 필요한 <code>AddJob</code>, <code>DeleteJob</code>, <code>Shutdown</code>을 <code>Operate</code>로 낮춰도 호스트가 시작되지 않습니다. 익명 방문자에게 <code>Administer</code> 작업을 허용하지 않기 때문입니다. 요구 권한을 <code>Administer</code>로 높이는 것은 가능합니다.</li>
</ul>
<p>호스트는 토큰을 로그하지 않습니다 : 호스팅 레이어의 요청 라인, 주소와 쿼리를 수행, <code>Warning</code>에 <code>Logging</code> 말한다, <code>Logging:Console:LogLevel</code> 포함과 같은 per-provider 설정.</p>
<h2 id="targets">Targets</h2>
<p><code>Targets:&lt;name&gt;</code>은 하나의 대상이며 <code>&lt;name&gt;</code>는 대시보드에 각 스케줄러의 정체성의 첫 반입니다 (<strong>or</strong>ders<code>/</code>OrdersScheduler). <code>/</code> 또는 <code>+</code>를 포함 할 수 없습니다. 대상은 스케줄러의 HTTP API 또는 데이터베이스입니다. 두 가지가 시작을 거부합니다.</p>
<table>
<thead>
<tr>
<th>HTTP 대상 키</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>Url</code></td>
<td>*필수</td>
<td>HTTP API의 기본 주소 : <code>https://orders.internal/quartz-api/</code></td>
</tr>
<tr>
<td><code>SchedulerName</code></td>
<td>*필수</td>
<td>원격 스케줄러의 이름</td>
</tr>
<tr>
<td><code>BearerToken</code></td>
<td>—</td>
<td><code>Authorization: Bearer</code>로 전송합니다.</td>
</tr>
<tr>
<td><code>Headers:&lt;header&gt;</code></td>
<td>—</td>
<td>모든 요청에 대해 문장</td>
</tr>
<tr>
<td><code>Timeout</code></td>
<td>100 s</td>
<td><code>HttpClient</code> 타임 아웃</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Store-attached 대상 키</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>ConnectionString</code></td>
<td>—</td>
<td>데이터베이스 또는 <code>ConnectionStringName</code>과 함께 이름</td>
</tr>
<tr>
<td><code>ConnectionStringName</code></td>
<td>—</td>
<td>호스트의 자신의 설정에 <code>ConnectionStrings:&lt;name&gt;</code> 항목</td>
</tr>
<tr>
<td><code>Provider</code></td>
<td>불행히</td>
<td><code>Npgsql</code>, <code>SqlServer</code>, <code>MySqlConnector</code>, <code>OracleODPManaged</code>, <code>SQLite-Microsoft</code> 또는 <code>Firebird</code></td>
</tr>
<tr>
<td><code>TablePrefix</code></td>
<td><code>QRTZ_</code></td>
<td>노드의 테이블 접두사</td>
</tr>
<tr>
<td><code>Serializer</code></td>
<td><code>SystemTextJson</code></td>
<td><code>SystemTextJson</code> 또는 <code>Newtonsoft</code>를 설명합니다. 노드가 작성하는 것을 의미합니다.</td>
</tr>
<tr>
<td><code>ExecutionHistory</code></td>
<td><code>false</code></td>
<td>노드는 데이터베이스에 대한 역사 유지 (<code>UseExecutionHistory()</code>)</td>
</tr>
<tr>
<td><code>RediscoveryInterval</code></td>
<td><code>00:01:00</code></td>
<td>데이터베이스가 일정가 붙는 것을 묻는 방법; <code>00:00:00</code>는 한 번 묻습니다</td>
</tr>
</tbody></table>
<ul>
<li>공급자는 규칙 Quartz.Aspire 사용에 의해 연결 문자열의 키워드에서 inferred. 주변 문자열은 시작을 거부합니다; <code>Provider</code>을 설정합니다. <code>MySql</code> 및 <code>SQLite</code>는 <code>MySqlConnector</code> 및 Microsoft.Data.Sqlite로 읽습니다. 드라이버는 호스트가 운반합니다. <a href="#/quartz-4.x/packages/aspire#which-database-the-connection-string-is-for">↗ 어떤 데이터베이스 연결 문자열이</a></li>
<li>저장 위치 대상은 작업 데이터 유형 Quartz 자체를 읽습니다. 호스트는 애플리케이션의 유형이 없으므로 작업 데이터 맵을 유지하면 읽을 수 있습니다.</li>
<li>저장소이 있는 대상은 저장소이 될 수 없으며, 저장소이 있는 대상이 될 수 없습니다. <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></li>
</ul>
<h2 id="agents">에이전트</h2>
<p><code>Agents:Tokens:Primary</code>은 호스트가 {DashboardPath}/<a href="#/quartz-4.x/packages/dashboard-agent">agents</a>에서 에이전트를 수락합니다. 노동자는 <code>Quartz:DashboardAgent:Endpoint</code>, <code>Token</code> 및 <code>Target</code> 세트 <code>UseDashboardAgent()</code>을 호출합니다.</p>
<table>
<thead>
<tr>
<th>키</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>Agents:Tokens:Primary</code></td>
<td>—</td>
<td>토큰 에이전트가 존재합니다. 에이전트를 수락하기 위해 설정하십시오.</td>
</tr>
<tr>
<td><code>Agents:Tokens:Secondary</code></td>
<td>—</td>
<td>두 번째 토큰은 회전이 길어지면서</td>
</tr>
<tr>
<td><code>Agents:HeartbeatInterval</code></td>
<td><code>00:00:15</code></td>
<td>자주 에이전트 보고서</td>
</tr>
<tr>
<td><code>Agents:OfflineAfterMissedHeartbeats</code></td>
<td><code>3</code></td>
<td>에이전트 전에 미끄러운 심부는 알 수없는 것처럼 보입니다.</td>
</tr>
<tr>
<td><code>Agents:OperationTimeout</code></td>
<td><code>00:00:30</code></td>
<td>에이전트를 통해 얼마나 하나의 요청을 취할 수 있습니다</td>
</tr>
<tr>
<td><code>Agents:MaxMessageBytes</code></td>
<td>4 MB</td>
<td>에이전트가 보낼 수있는 가장 큰 대답</td>
</tr>
<tr>
<td><code>Agents:ForgetAfter</code></td>
<td><code>01:00:00</code></td>
<td>몇 가지 단절된 에이전트가 나열된</td>
</tr>
</tbody></table>
<p>호스트가 에이전트를 수락하면서 한 인스턴스를 실행합니다. 그들의 연결과 비행의 답변은 그 프로세스의 메모리에 있습니다.</p>
<h2 id="the-http-api">HTTP API</h2>
<p>4.9에서 <code>HttpApi:Enabled=true</code>은 스케줄러 <a href="#/quartz-4.x/packages/http-api">HTTP API</a>를 각 스케줄러에 대 한 서브 보드 쇼, 한 경로. <code>?target=</code>: <code>GET /quartz-api/schedulers/OrdersScheduler/jobs?target=orders</code>를 가진 표적 뒤에 스케줄러를 요청하십시오. 주소, 저장소 위치 및 오류 상태는 <a href="#/quartz-4.x/packages/http-api#through-the-dashboard-host-target">대쉬보드 호스트를 통해</a> 있습니다.</p>
<table>
<thead>
<tr>
<th>키</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpApi:Enabled</code></td>
<td><code>false</code></td>
<td>API를 구합니다. 꺼짐, 새로운 쓰기 표면이 실행중인 배포에 대해 물어</td>
</tr>
<tr>
<td><code>HttpApi:Path</code></td>
<td><code>/quartz-api</code></td>
<td><code>/</code>이 아닌, 대쉬보드의 경로, <code>/login</code>, <code>/logout</code> 또는 <code>/healthz</code>는, 그 밑에</td>
</tr>
<tr>
<td><code>HttpApi:ReadOnly</code></td>
<td>호스트의 <code>ReadOnly</code></td>
<td>API를 통해 각 변경 사항을 수정합니다.</td>
</tr>
<tr>
<td><code>AllowedOrigins:&lt;n&gt;</code></td>
<td>아무도</td>
<td>브라우저는 <code>scheme://host[:port]</code>로 API를 호출 할 수 있습니다.</td>
</tr>
<tr>
<td><code>Authentication:ApiAudience</code></td>
<td>—</td>
<td><code>OpenIdConnect</code> 모드: 관객에게 곰기 토큰을 수행해야 합니다. API에 필요한</td>
</tr>
</tbody></table>
<p><strong>곰 꾼 만.</strong> API는 로그인 쿠키를 읽지 못했습니다. 그래서 다른 사이트의 페이지는 방문자의 세션을 빌릴 수 없으며 <code>?t=</code>을 읽지 못합니다. 비공식 통화는 <code>401</code>입니다. <code>WWW-Authenticate: Bearer</code>, 리디렉션이 없습니다.</p>
<table>
<thead>
<tr>
<th>모드</th>
<th>곰 꾼</th>
</tr>
</thead>
<tbody><tr>
<td><code>Token</code></td>
<td>역할별 토큰을 <code>Authorization: Bearer &lt;Tokens:Operator&gt;</code> 형식으로 전달하면 해당 역할이 적용됩니다. 거부된 토큰은 값을 제외하고 이벤트 <code>9410</code>으로 기록합니다.</td>
</tr>
<tr>
<td><code>OpenIdConnect</code></td>
<td><code>Authority</code>가 발급하고 <code>aud</code>가 <code>ApiAudience</code>인 JWT입니다. 역할은 <code>RoleClaimType</code>에서 읽어 <code>Roles:*</code>로 매핑합니다. 파이프라인에서는 클라이언트 자격 증명 방식으로 발급받습니다.</td>
</tr>
<tr>
<td><code>Unsecured</code></td>
<td>없음: 모든 콜러는 익명 방문자, <code>UnsecuredAccess</code>에서</td>
</tr>
</tbody></table>
<ul>
<li>운영자 역할은 대쉬보드의 버튼, <code>Roles:Operations</code> 오버라이드에 적용됩니다. <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a></li>
<li><code>Origin</code> 헤더가 <code>403</code>로 거부되는 모든 요청은 <code>AllowedOrigins</code>에 있는 경우, 스크립트가 아무 것도 보내지 않습니다. 이 멈춘 수록, DNS 레빈딩 페이지가 포함되어 있습니다.</li>
<li>재회장 페이지의 읽음을 멈추지 않습니다. 호스트의 페이지의 이름점이 한 번 <code>GET</code>은 동일하게 유지되며 <code>Origin</code>가 없습니다. <code>AllowedHosts</code> (ASP.NET Core의 호스트 필터링, 최상위 키)를 호스트에 설정하면 <code>AllowedHosts=quartz.example.com</code>와 같은 별명이 도달됩니다. 리바운드 요청은 페이지의 이름을 가지고 거부됩니다. <code>Unsecured</code> 모드에서, 자격이 필요하지 않은 경우, 또한 루프백 호스트를 바인딩합니다 (<code>--urls http://127.0.0.1:5000</code>).</li>
<li>각 변경 및 각 refusal은 HTTP API를 통해 <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a>에 참여하고 감사 라인, <code>9007</code> 또는 <code>9009</code>를 사용합니다.</li>
<li>대상은 호스트의 자격 증명을 볼 수 있습니다. 방문자를 위해 다음과 같이: 제한을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard-host#limitations">↗ 제약 사항</a></li>
</ul>
<h2 id="mcp-endpoint">MCP 엔드포인트</h2>
<p>4.9에서 <code>Mcp:Enabled=true</code>은 <a href="#/quartz-4.x/packages/mcp">MCP 엔드포인트</a>를 매 스케줄러 대시보드 쇼에 제공합니다. 도구는 <code>orders/OrdersScheduler</code>의 스케줄러를 이름을 사용합니다.</p>
<table>
<thead>
<tr>
<th>키</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>Mcp:Enabled</code></td>
<td><code>false</code></td>
<td>endpoint를 구합니다. 에이전트에 대한 새로운 표면이 요청되기 때문에</td>
</tr>
<tr>
<td><code>Mcp:Path</code></td>
<td><code>/quartz-mcp</code></td>
<td>어디에. 호스트의 자체 경로가 아니라 API의, 또는 아래</td>
</tr>
<tr>
<td><code>Mcp:ReadOnly</code></td>
<td><code>true</code></td>
<td>모든 변경을 수정합니다. 호스트 <code>ReadOnly</code> : 에이전트는 많은 단어에 말했다 유일한 쓰기</td>
</tr>
<tr>
<td><code>AllowedOrigins:&lt;n&gt;</code></td>
<td>아무도</td>
<td>API와 공유: 브라우저를 기원하면 호출할 수 있습니다.</td>
</tr>
<tr>
<td><code>Authentication:ApiAudience</code></td>
<td>—</td>
<td><code>OpenIdConnect</code> 모드: 관객에게 곰기 토큰을 수행해야 합니다. endpoint에 필요한</td>
</tr>
</tbody></table>
<ul>
<li>API와 같은 Bearers, 모드로, 그리고 같은 refusals: 결코 서명에서 쿠키, 결코 <code>?t=</code>, 그리고 <code>401</code> 오히려 리디렉션. <code>Token</code> 모드의 역할 토큰은 안정적인 정체성이므로 관리자의 토큰은 <code>reschedule</code> 및 <code>unschedule</code>를 제공합니다. 토큰의 모든 홀더는 하나의 호출기입니다.</li>
<li>연산자 역할은, <code>Roles:Operations</code> overrides 포함, 에이전트 <code>MaxAccess</code> 천장입니다. <a href="#/quartz-4.x/packages/dashboard#operator-roles">↗ 연산자 역할</a></li>
<li><code>ModelContextProtocol</code> 카테고리는 <code>Logging</code>가 <code>Logging:LogLevel:ModelContextProtocol.Server=Trace</code>와 같은 더 긴 범주를 <code>Information</code>에서 개최되며, 각 프로바이더 설정이 포함되어 있습니다. <code>Information</code> 아래 SDK는 전체 JSON-RPC 메시지를 작성하고, 메시지는 확인 토큰을 수행 할 수 있습니다.</li>
<li>각 변경 및 각 변경은 MCP, 사용자 및 클라이언트의 이름과 함께 행동 로그 항목입니다. <a href="#/quartz-4.x/packages/dashboard#action-log">↗ Action Log</a></li>
<li>확인 토큰은 호스트의 데이터 보호 키에 의해 보호됩니다 : <code>DataProtection:KeysPath</code>을 다시 시작하거나 두 번째 인스턴스를 설정하면 토큰을 첫 번째 발행을 읽습니다.</li>
</ul>
<h2 id="the-dashboard-and-the-process">대시보드와 프로세스</h2>
<table>
<thead>
<tr>
<th>키</th>
<th>기본값</th>
<th>그것이 무엇인지</th>
</tr>
</thead>
<tbody><tr>
<td><code>DashboardPath</code></td>
<td><code>/quartz</code></td>
<td>대시보드가 제공되는 곳</td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td>모든 변경을 숨기기 및 거부, 방문자의 역할</td>
</tr>
<tr>
<td><code>ClusterDetectionInterval</code></td>
<td><code>00:01:00</code></td>
<td>종종 대상이 클러스터로 합병되는 방법; <code>00:00:00</code> 결코</td>
</tr>
<tr>
<td><code>HistoryRetention</code></td>
<td><code>1.00:00:00</code></td>
<td>호스트의 실행 기록이 얼마나 뒤로 덮습니다. 첨부된 저장소의 창은 각 행을 표시하면 노드가 다른 값(4.11)로 설정된 경우 유지됩니다.</td>
</tr>
<tr>
<td><code>HistoryMaxEntriesPerScheduler</code></td>
<td><code>2000</code></td>
<td>스케줄러 당 많은 실행과 misfires가 호스트의 실행 기록을 유지</td>
</tr>
<tr>
<td><code>DataProtection:KeysPath</code></td>
<td>—</td>
<td>데이터 보호 키에 대한 디렉터리, 그래서 사인 인은 재시작을 살아. 컨테이너에 볼륨을 마운트</td>
</tr>
</tbody></table>
<ul>
<li>원격 측정: <code>OTEL_EXPORTER_OTLP_ENDPOINT</code> 세트, Quartz의 스팬 및 악기, ASP.NET 코어의 도구와 로그 수집가로 이동합니다. ASP.NET 핵심의 요청 스팬은 수출되지 않습니다 : 스팬은 주소를 운반하고 주소는 토큰을 운반 할 수 있습니다.</li>
<li><strong>로그</strong>: 이벤트 <code>9400</code> 에 <code>9410</code>, 로 로그인 이벤트에 나열. <code>9400</code> 호스트가 제공하는 것을 시작, <code>9402</code> 각 이유가 시작되지 않습니다. <a href="#/quartz-4.x/log-events">↗ 로그 이벤트</a></li>
<li>역 프록시 뒤에, <code>ASPNETCORE_FORWARDEDHEADERS_ENABLED=true</code>을 설정하여 쿠키와 <code>OpenID</code> 연결 리디렉션은 원래의 계획과 호스트를 볼 수 있습니다.</li>
</ul>
<h2 id="the-container-image">컨테이너 이미지</h2>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>이미지</td>
<td><code>ghcr.io/quartznet/quartz-dashboard</code></td>
</tr>
<tr>
<td>태그</td>
<td><code>X.Y.Z</code> 출시; <code>X.Y</code>, <code>X</code> 및 <code>latest</code> 라인의 최신 때. 사전 릴리스, 그것의 정확한 버전 만. 아무것도 분기에서 출판</td>
</tr>
<tr>
<td>회사연혁</td>
<td><code>linux/amd64</code>과 <code>linux/arm64</code>, 하나의 인덱스</td>
</tr>
<tr>
<td>Base에</td>
<td><code>mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled-extra</code> : 쉘 없음, ICU 및 시간대 포함.</td>
</tr>
<tr>
<td>사용자</td>
<td>기본 이미지의 비 루트 <code>app</code> 사용자</td>
</tr>
<tr>
<td>포트</td>
<td><code>8080</code></td>
</tr>
<tr>
<td>건강</td>
<td><code>GET /healthz</code>. 이미지에는 쉘이 없습니다. 그래서 프로브는 오케스트라의</td>
</tr>
</tbody></table>
<p>모든 이미지는 <code>GitHub</code> 빌드 검증을 수행한다. 하나를 확인하려면 :</p>
<pre data-lang="shell"><code>gh attestation verify oci://ghcr.io/quartznet/quartz-dashboard:4.8 --owner quartznet</code></pre>
<h2 id="limitations">제약 사항</h2>
<ul>
<li>그 동안 한 가지 인스턴스는 에이전트를 수락하고, 위와 같이.</li>
<li>Store-attached Targets는 Quartz의 자신의 작업 데이터 유형을 상기로 읽습니다.</li>
<li>연산자의 정체성은 대쉬보드 또는 <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">HTTP API</a>에서 전달되지 않습니다. HTTP 대상은 대상 <code>BearerToken</code>을 보고 에이전트 토큰을 에이전트를 참조합니다. 콜러의 권리는 그들의 역할과 대상이 허용하는 것의 낮은 것; 호스트의 행동 로그 및 감사 라인에서 무슨 일이 있었는지.</li>
</ul>
`,
  en: `<p>The <a href="#/quartz-4.x/packages/dashboard">dashboard</a> as a program of its own, configured from settings alone (4.8). It fronts schedulers
over their <a href="#/quartz-4.x/packages/http-api">HTTP API</a>, reads every scheduler in a database, and accepts workers that dial in as
<a href="#/quartz-4.x/packages/dashboard-agent">agents</a>. One program, two distributions:</p>
<table>
<thead>
<tr>
<th></th>
<th>Get it</th>
<th>Settings from</th>
</tr>
</thead>
<tbody><tr>
<td><code>dotnet tool</code></td>
<td><code>dotnet tool install --global Quartz.Dashboard.Host</code>, then <code>quartz-dashboard</code></td>
<td>Arguments, environment variables, <code>appsettings.json</code> in the working directory</td>
</tr>
<tr>
<td>Container image</td>
<td><code>ghcr.io/quartznet/quartz-dashboard</code></td>
<td>Environment variables, <code>appsettings.json</code> mounted at <code>/app</code></td>
</tr>
</tbody></table>
<p>From an Aspire AppHost, use <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a>, which runs the image and writes its settings.</p>
<h2 id="running-it">Running it</h2>
<pre data-lang="shell"><code>quartz-dashboard --urls http://localhost:5000 \\
  --Quartz:Dashboard:Authentication:Mode=Token \\
  --Quartz:Dashboard:Authentication:Tokens:Administrator=&lt;32 random characters&gt; \\
  --Quartz:Dashboard:Targets:orders:ConnectionString="Host=db;Database=quartz;Username=quartz;Password=…"</code></pre>
<pre data-lang="shell"><code>docker run -p 8080:8080 \\
  -e Quartz__Dashboard__Authentication__Mode=Token \\
  -e Quartz__Dashboard__Authentication__Tokens__Administrator=&lt;32 random characters&gt; \\
  -e Quartz__Dashboard__Targets__orders__ConnectionString="Host=db;Database=quartz;Username=quartz;Password=…" \\
  ghcr.io/quartznet/quartz-dashboard:4.8</code></pre>
<p>Open <code>/quartz</code> and sign in with the token. Every key below is under <code>Quartz:Dashboard</code>, written
<code>Quartz__Dashboard__…</code> as an environment variable.</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>/quartz</code></td>
<td>The dashboard (<code>DashboardPath</code>). <code>/</code> redirects here</td>
</tr>
<tr>
<td><code>/login</code>, <code>/logout</code></td>
<td>Sign-in and sign-out (<code>Token</code> mode)</td>
</tr>
<tr>
<td><code>/quartz/agents</code></td>
<td>The agent hub, when an agent token is set</td>
</tr>
<tr>
<td><code>/quartz-api</code></td>
<td>The <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">HTTP API</a> for every scheduler the dashboard shows, when <code>HttpApi:Enabled</code> (4.9)</td>
</tr>
<tr>
<td><code>/quartz-mcp</code></td>
<td>The <a href="#/quartz-4.x/packages/dashboard-host#mcp-endpoint">MCP endpoint</a> for every scheduler the dashboard shows, when <code>Mcp:Enabled</code> (4.9)</td>
</tr>
<tr>
<td><code>/healthz</code></td>
<td>Anonymous liveness: <code>200 Healthy</code> while the process answers. It asks no target and no database</td>
</tr>
</tbody></table>
<h2 id="authentication">Authentication</h2>
<p><code>Authentication:Mode</code> is required. <strong>Without it the host refuses to start</strong>: it logs event <code>9402</code> and exits with
code 1, as it does for any other mistake in its settings.</p>
<table>
<thead>
<tr>
<th>Mode</th>
<th>Who signs in</th>
<th>Settings</th>
</tr>
</thead>
<tbody><tr>
<td><code>Token</code></td>
<td>Whoever presents a token on the sign-in form, at that token's role</td>
<td><code>Tokens:Viewer</code>, <code>Tokens:Operator</code>, <code>Tokens:Administrator</code> (at least one, 16+ characters, all different); <code>AllowTokenInUrl</code></td>
</tr>
<tr>
<td><code>OpenIdConnect</code></td>
<td>Users of an identity provider, at the role <code>Roles:*</code> maps theirs to</td>
<td><code>Authority</code>, <code>ClientId</code>, <code>ClientSecret</code>, <code>Scopes</code>, <code>NameClaimType</code> (<code>name</code>), <code>RoleClaimType</code> (<code>roles</code>), <code>RequireHttpsMetadata</code> (<code>true</code>)</td>
</tr>
<tr>
<td><code>Unsecured</code></td>
<td>Every visitor, without a credential</td>
<td><code>UnsecuredAccess</code>: <code>View</code> (default) or <code>Operate</code>, never <code>Administer</code></td>
</tr>
</tbody></table>
<ul>
<li><strong>The roles are the <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator roles</a>.</strong> A viewer reads, an operator also pauses,
resumes, triggers and interrupts, an administrator also adds, edits and deletes. The host builds the policy with
<code>RequireSchedulerRoles</code>.</li>
<li><strong><code>Token</code> mode</strong> compares tokens in constant time and signs the visitor in with an HttpOnly, SameSite=Strict
cookie for eight hours, renewed while in use. <code>AllowTokenInUrl=true</code> also accepts <code>/login?t=&lt;token&gt;</code>, and moves
the browser on to an address without it. Off by default; <a href="#/quartz-4.x/packages/aspire-hosting">Aspire Hosting</a> sets it for its
sign-in link.</li>
<li><strong><code>OpenIdConnect</code> mode</strong> needs <code>Roles:Viewers</code>, <code>Roles:Operators</code> or <code>Roles:Administrators</code>, the provider's role
values; <strong>without them the host refuses to start</strong>. Its cookie is SameSite=Lax: the provider sends the browser
back from another site. Register <code>{host}/signin-oidc</code> as the redirect URI.</li>
<li><strong><code>Unsecured</code> mode</strong> logs warning <code>9401</code> at every start. Use it on a network where every visitor is already
trusted.</li>
<li><strong><code>Roles:Operations:&lt;operation&gt;</code></strong> moves an operation to <code>Operate</code> or <code>Administer</code> in every mode:
<code>Roles:Operations:AddCalendar=Operate</code>. A name the HTTP API does not publish refuses the start. In <code>Unsecured</code>
mode the host also refuses to start when an entry lowers an operation that is <code>Administer</code> by default
(<code>AddJob</code>, <code>DeleteJob</code>, <code>Shutdown</code>) to <code>Operate</code>: an anonymous visitor is never given an Administer operation.
Raising an operation to <code>Administer</code> stays allowed.</li>
</ul>
<p>The host never logs a token: the hosting layer's request lines, which carry the address and its query, are held
at <code>Warning</code> whatever <code>Logging</code> says, per-provider settings such as <code>Logging:Console:LogLevel</code> included.</p>
<h2 id="targets">Targets</h2>
<p><code>Targets:&lt;name&gt;</code> is one target, and <code>&lt;name&gt;</code> is the first half of each scheduler's identity on the dashboard
(<code>orders/OrdersScheduler</code>). It cannot contain <code>/</code> or <code>+</code>. A target is a scheduler's HTTP API <strong>or</strong> a database;
saying both refuses the start.</p>
<table>
<thead>
<tr>
<th>HTTP target key</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>Url</code></td>
<td>required</td>
<td>The HTTP API's base address: <code>https://orders.internal/quartz-api/</code></td>
</tr>
<tr>
<td><code>SchedulerName</code></td>
<td>required</td>
<td>The remote scheduler's name</td>
</tr>
<tr>
<td><code>BearerToken</code></td>
<td>—</td>
<td>Sent as <code>Authorization: Bearer</code></td>
</tr>
<tr>
<td><code>Headers:&lt;header&gt;</code></td>
<td>—</td>
<td>Sent on every request</td>
</tr>
<tr>
<td><code>Timeout</code></td>
<td>100 s</td>
<td>The <code>HttpClient</code> timeout</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Store-attached target key</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>ConnectionString</code></td>
<td>—</td>
<td>The database, or name one with <code>ConnectionStringName</code></td>
</tr>
<tr>
<td><code>ConnectionStringName</code></td>
<td>—</td>
<td>A <code>ConnectionStrings:&lt;name&gt;</code> entry in the host's own settings</td>
</tr>
<tr>
<td><code>Provider</code></td>
<td>inferred</td>
<td><code>Npgsql</code>, <code>SqlServer</code>, <code>MySqlConnector</code>, <code>OracleODPManaged</code>, <code>SQLite-Microsoft</code> or <code>Firebird</code></td>
</tr>
<tr>
<td><code>TablePrefix</code></td>
<td><code>QRTZ_</code></td>
<td>The nodes' table prefix</td>
</tr>
<tr>
<td><code>Serializer</code></td>
<td><code>SystemTextJson</code></td>
<td><code>SystemTextJson</code> or <code>Newtonsoft</code>, whichever the nodes write with</td>
</tr>
<tr>
<td><code>ExecutionHistory</code></td>
<td><code>false</code></td>
<td>The nodes keep their history in the database (<code>UseExecutionHistory()</code>)</td>
</tr>
<tr>
<td><code>RediscoveryInterval</code></td>
<td><code>00:01:00</code></td>
<td>How often the database is asked which schedulers it holds; <code>00:00:00</code> asks once</td>
</tr>
</tbody></table>
<ul>
<li><strong>The provider is inferred</strong> from the connection string's keywords, by the rules
<a href="#/quartz-4.x/packages/aspire#which-database-the-connection-string-is-for">Quartz.Aspire uses</a>. An ambiguous string refuses the
start; set <code>Provider</code>. <code>MySql</code> and <code>SQLite</code> are read with MySqlConnector and Microsoft.Data.Sqlite, the drivers the
host carries.</li>
<li><strong>A store-attached target reads the job data types Quartz writes itself.</strong> The host does not have the
application's types, so a job data map holding one is shown as unreadable.</li>
<li>What a store-attached target can and cannot do is in <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">Store-attached targets</a>.</li>
</ul>
<h2 id="agents">Agents</h2>
<p><code>Agents:Tokens:Primary</code> makes the host accept <a href="#/quartz-4.x/packages/dashboard-agent">agents</a> at <code>{DashboardPath}/agents</code>. A worker
calls <code>UseDashboardAgent()</code> with <code>Quartz:DashboardAgent:Endpoint</code>, <code>Token</code> and <code>Target</code> set.</p>
<table>
<thead>
<tr>
<th>Key</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>Agents:Tokens:Primary</code></td>
<td>—</td>
<td>The token agents present. Set it to accept agents</td>
</tr>
<tr>
<td><code>Agents:Tokens:Secondary</code></td>
<td>—</td>
<td>A second token, while a rotation is under way</td>
</tr>
<tr>
<td><code>Agents:HeartbeatInterval</code></td>
<td><code>00:00:15</code></td>
<td>How often agents report</td>
</tr>
<tr>
<td><code>Agents:OfflineAfterMissedHeartbeats</code></td>
<td><code>3</code></td>
<td>Missed heartbeats before an agent is shown as unknown</td>
</tr>
<tr>
<td><code>Agents:OperationTimeout</code></td>
<td><code>00:00:30</code></td>
<td>How long one request through an agent may take</td>
</tr>
<tr>
<td><code>Agents:MaxMessageBytes</code></td>
<td>4 MB</td>
<td>The largest answer an agent may send</td>
</tr>
<tr>
<td><code>Agents:ForgetAfter</code></td>
<td><code>01:00:00</code></td>
<td>How long a disconnected agent stays listed</td>
</tr>
</tbody></table>
<p><strong>Run one instance while the host accepts agents.</strong> Their connections and the answers in flight are in that
process's memory.</p>
<h2 id="the-http-api">The HTTP API</h2>
<p>From 4.9, <code>HttpApi:Enabled=true</code> serves the scheduler <a href="#/quartz-4.x/packages/http-api">HTTP API</a> for every scheduler the dashboard
shows, at one path. A request names a scheduler behind a target with <code>?target=</code>:
<code>GET /quartz-api/schedulers/OrdersScheduler/jobs?target=orders</code>. Addressing, the store-attached routes and the
error statuses are in <a href="#/quartz-4.x/packages/http-api#through-the-dashboard-host-target">Through the dashboard host</a>.</p>
<table>
<thead>
<tr>
<th>Key</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpApi:Enabled</code></td>
<td><code>false</code></td>
<td>Serve the API. Off, because a new write surface on a running deployment is asked for</td>
</tr>
<tr>
<td><code>HttpApi:Path</code></td>
<td><code>/quartz-api</code></td>
<td>Where. Not <code>/</code>, the dashboard's path, <code>/login</code>, <code>/logout</code> or <code>/healthz</code>, nor under them</td>
</tr>
<tr>
<td><code>HttpApi:ReadOnly</code></td>
<td>the host's <code>ReadOnly</code></td>
<td>Refuse every change through the API</td>
</tr>
<tr>
<td><code>AllowedOrigins:&lt;n&gt;</code></td>
<td>none</td>
<td>Origins a browser may call the API from, as <code>scheme://host[:port]</code></td>
</tr>
<tr>
<td><code>Authentication:ApiAudience</code></td>
<td>—</td>
<td><code>OpenIdConnect</code> mode: the audience a bearer token must carry. Required with the API</td>
</tr>
</tbody></table>
<p><strong>Bearer only.</strong> The API never reads the sign-in cookie, so a page of another site cannot borrow a visitor's
session, and it never reads <code>?t=</code>. An unauthenticated call is <code>401</code> with <code>WWW-Authenticate: Bearer</code>, never a
redirect.</p>
<table>
<thead>
<tr>
<th>Mode</th>
<th>The bearer</th>
</tr>
</thead>
<tbody><tr>
<td><code>Token</code></td>
<td>A role's token: <code>Authorization: Bearer &lt;Tokens:Operator&gt;</code>, at that role. A refused token is logged as <code>9410</code>, without its value</td>
</tr>
<tr>
<td><code>OpenIdConnect</code></td>
<td>A JWT from <code>Authority</code> whose <code>aud</code> is <code>ApiAudience</code>, its roles in <code>RoleClaimType</code> and mapped by <code>Roles:*</code>. A pipeline gets one with the client-credentials grant</td>
</tr>
<tr>
<td><code>Unsecured</code></td>
<td>None: every caller is the anonymous visitor, at <code>UnsecuredAccess</code></td>
</tr>
</tbody></table>
<ul>
<li>The <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator roles</a> apply as for the dashboard's buttons, <code>Roles:Operations</code>
overrides included.</li>
<li><strong>Every request with an <code>Origin</code> header is refused with <code>403</code></strong> unless the origin is in <code>AllowedOrigins</code>. A
script sends none. This stops cross-origin writes, a DNS-rebinding page's included.</li>
<li><strong>It does not stop a rebinding page's reads</strong>: once the page's name points at the host, its <code>GET</code> is
same-origin and carries no <code>Origin</code>. Set <code>AllowedHosts</code> (ASP.NET Core's host filtering, a top-level key) to the
names the host is reached by, such as <code>AllowedHosts=quartz.example.com</code>; a rebound request carries the page's
own name and is refused. In <code>Unsecured</code> mode, where no credential is needed, also bind the host to loopback
(<code>--urls http://127.0.0.1:5000</code>).</li>
<li>Each change and each refusal is an entry in the <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> with <em>Via HTTP API</em>, and an
audit line, <code>9007</code> or <code>9009</code>.</li>
<li>A target sees the host's credential, as it does for a visitor: see <a href="#/quartz-4.x/packages/dashboard-host#limitations">Limitations</a>.</li>
</ul>
<h2 id="mcp-endpoint">MCP endpoint</h2>
<p>From 4.9, <code>Mcp:Enabled=true</code> serves the <a href="#/quartz-4.x/packages/mcp">MCP endpoint</a> for every scheduler the dashboard shows. A tool names
a scheduler by its key: <code>orders/OrdersScheduler</code>.</p>
<table>
<thead>
<tr>
<th>Key</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>Mcp:Enabled</code></td>
<td><code>false</code></td>
<td>Serve the endpoint. Off, because a new surface for an agent is asked for</td>
</tr>
<tr>
<td><code>Mcp:Path</code></td>
<td><code>/quartz-mcp</code></td>
<td>Where. Not the host's own paths, nor the API's, nor under either</td>
</tr>
<tr>
<td><code>Mcp:ReadOnly</code></td>
<td><code>true</code></td>
<td>Refuse every change. Not the host's <code>ReadOnly</code>: an agent writes only where it is said in so many words</td>
</tr>
<tr>
<td><code>AllowedOrigins:&lt;n&gt;</code></td>
<td>none</td>
<td>Shared with the API: origins a browser may call from</td>
</tr>
<tr>
<td><code>Authentication:ApiAudience</code></td>
<td>—</td>
<td><code>OpenIdConnect</code> mode: the audience a bearer token must carry. Required with the endpoint</td>
</tr>
</tbody></table>
<ul>
<li><strong>The same bearers as the API</strong>, by mode, and the same refusals: never the sign-in cookie, never <code>?t=</code>, and <code>401</code>
rather than a redirect. A role's token in <code>Token</code> mode is a stable identity, so an administrator's token is offered
<code>reschedule</code> and <code>unschedule</code>; every holder of that token is one caller.</li>
<li>The <a href="#/quartz-4.x/packages/dashboard#operator-roles">operator roles</a> apply, <code>Roles:Operations</code> overrides included, and an agent's
<code>MaxAccess</code> is a ceiling.</li>
<li>Every <code>ModelContextProtocol</code> category is held at <code>Information</code> whatever <code>Logging</code> says: a longer category such as
<code>Logging:LogLevel:ModelContextProtocol.Server=Trace</code>, and a per-provider setting, included. Below <code>Information</code> the
SDK writes whole JSON-RPC messages, and a message can carry a confirmation token.</li>
<li>Each change and each refused change is an <a href="#/quartz-4.x/packages/dashboard#action-log">Action Log</a> entry with <em>Via MCP</em>, the user and
the client's name.</li>
<li>A confirmation token is protected by the host's Data Protection keys: set <code>DataProtection:KeysPath</code> so a restart, or
a second instance, reads the tokens the first issued.</li>
</ul>
<h2 id="the-dashboard-and-the-process">The dashboard and the process</h2>
<table>
<thead>
<tr>
<th>Key</th>
<th>Default</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>DashboardPath</code></td>
<td><code>/quartz</code></td>
<td>Where the dashboard is served</td>
</tr>
<tr>
<td><code>ReadOnly</code></td>
<td><code>false</code></td>
<td>Hide and refuse every change, whatever the visitor's role</td>
</tr>
<tr>
<td><code>ClusterDetectionInterval</code></td>
<td><code>00:01:00</code></td>
<td>How often targets are merged into clusters; <code>00:00:00</code> never</td>
</tr>
<tr>
<td><code>HistoryRetention</code></td>
<td><code>1.00:00:00</code></td>
<td>How far back the host's execution history reaches. Its window on an attached store's shows every row the nodes keep unless this is set to another value (4.11)</td>
</tr>
<tr>
<td><code>HistoryMaxEntriesPerScheduler</code></td>
<td><code>2000</code></td>
<td>How many executions and misfires per scheduler the host's execution history keeps</td>
</tr>
<tr>
<td><code>DataProtection:KeysPath</code></td>
<td>—</td>
<td>A directory for the data protection keys, so sign-ins survive a restart. Mount a volume there in a container</td>
</tr>
</tbody></table>
<ul>
<li><strong>Telemetry</strong>: with <code>OTEL_EXPORTER_OTLP_ENDPOINT</code> set, Quartz's spans and instruments, ASP.NET Core's
instruments and the logs go to that collector. ASP.NET Core's request spans are not exported: a span carries the
address, and an address can carry a token.</li>
<li><strong>Logs</strong>: events <code>9400</code> to <code>9410</code>, listed in <a href="#/quartz-4.x/log-events">Log Events</a>. <code>9400</code> says at start what the host
serves, and <code>9402</code> each reason it will not start.</li>
<li><strong>Behind a reverse proxy</strong>, set <code>ASPNETCORE_FORWARDEDHEADERS_ENABLED=true</code> so the cookie and the OpenID Connect
redirect see the original scheme and host.</li>
</ul>
<h2 id="the-container-image">The container image</h2>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Image</td>
<td><code>ghcr.io/quartznet/quartz-dashboard</code></td>
</tr>
<tr>
<td>Tags</td>
<td>A release <code>X.Y.Z</code>; and <code>X.Y</code>, <code>X</code> and <code>latest</code> when it is the newest of its line. A prerelease, its exact version only. Nothing is published from a branch</td>
</tr>
<tr>
<td>Architectures</td>
<td><code>linux/amd64</code> and <code>linux/arm64</code>, one index</td>
</tr>
<tr>
<td>Base</td>
<td><code>mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled-extra</code>: no shell, ICU and time zones included</td>
</tr>
<tr>
<td>User</td>
<td>The base image's non-root <code>app</code> user</td>
</tr>
<tr>
<td>Port</td>
<td><code>8080</code></td>
</tr>
<tr>
<td>Health</td>
<td><code>GET /healthz</code>. The image has no shell, so the probe is the orchestrator's</td>
</tr>
</tbody></table>
<p>Every image carries a GitHub build provenance attestation. To check one:</p>
<pre data-lang="shell"><code>gh attestation verify oci://ghcr.io/quartznet/quartz-dashboard:4.8 --owner quartznet</code></pre>
<h2 id="limitations">Limitations</h2>
<ul>
<li><strong>One instance while it accepts agents</strong>, as above.</li>
<li><strong>Store-attached targets read Quartz's own job data types</strong>, as above.</li>
<li><strong>The operator's identity is not forwarded</strong>, from the dashboard or from the <a href="#/quartz-4.x/packages/dashboard-host#the-http-api">HTTP API</a>. An HTTP
target sees the target's <code>BearerToken</code>, and an agent the agent token, whoever is signed in. A caller's rights are
the lower of their role and what the target allows; who did what is in the host's Action Log and audit lines.</li>
</ul>
`
})
