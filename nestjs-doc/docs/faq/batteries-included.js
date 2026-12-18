registerDocument("/faq/batteries-included", {
  ko: `<p>Nest는 인증, 데이터 액세스, 큐, 메일, 파일 저장, 관측성 및 AI를 위한 첫 번째 파티 패키지와 함께 배터리 포함 Node.js 프레임워크입니다. 핵심과 함께, 그들은 GraphQL, WebSockets, microservices, OpenAPI 및 테스트에 검증 및 구성에서 라우팅을 넘어 어떤 백엔드 요구를 다룹니다. 이 페이지는 필요한 문서와 함께, 각 문서의 장과.</p>
<p>각 배터리는 자체 패키지이므로 프로젝트는 어떤 용도 만 설치하고 동일한 방식으로 플러그합니다. 모듈 가져오기, 프로바이더가 주입 및 데코레이터가 교실에 있습니다.</p>
<h2 id="what-a-new-project-starts-with">새로운 프로젝트가 시작되는 것</h2>
<p><code>nest new</code>은 모듈, 의존성 주입, HTTP 서버, 테스트 설정 및 스크립트를 사용하여 TypeScript 프로젝트를 생성하고 실행하고 볼 수 있습니다. CLI는 또한 <a href="#/observability/overview">NestJS Observe</a>를 추적하고 오류 모니터링 및 코딩 에이전트의 공식 에이전트 기술을 설정합니다. 첫 번째 단계가 있습니다. <a href="#/first-steps">↗ 첫 프로젝트 만들기</a></p>
<p>이 코어와 함께, 추가 패키지 없이:</p>
<table>
<thead>
<tr>
<th>필요</th>
<th>어떤 Nest가 당신에게 제공.</th>
</tr>
</thead>
<tbody><tr>
<td>유효한 요청 몸, 모수 및 쿼리</td>
<td>검증 파이프, 클래스 유효성 클래스 또는 Zod, Valibot, ArkType 및 기타 표준 Schema 라이브러리 <a href="#/application/validation">↗ Validation pipes</a></td>
</tr>
<tr>
<td>모양과 필터 응답</td>
<td><a href="#/application/serialization">직렬화</a></td>
</tr>
<tr>
<td>경로와 핸들 오류를 방지합니다.</td>
<td><a href="#/guards">가드</a>, <a href="#/interceptors">인터셉터</a> 및 <a href="#/exception-filters">예외 필터</a></td>
</tr>
<tr>
<td>보안 헤더, CSRF 보호 및 CORS</td>
<td><a href="#/security/helmet">보안 헤더</a>, <a href="#/security/csrf">CSRF 보호</a> 및 <a href="#/security/cors">CORS</a>, 모든 HTTP 어댑터</td>
</tr>
<tr>
<td>쿠키</td>
<td><a href="#/http/cookies">쿠키</a>, 모든 HTTP 어댑터</td>
</tr>
<tr>
<td>파일 업로드</td>
<td>파일 업로드 및 스트리밍, 유형 및 크기 검증기. Fastify에서, <code>@fastify/multipart</code>을 설치 <a href="#/http/file-upload">↗ 파일 업로드와 스트리밍</a></td>
</tr>
<tr>
<td>스트림 응답과 서버 상태 이벤트</td>
<td>스트리밍 응답 및 Server-Sent 이벤트 <a href="#/http/streaming-responses">↗ 응답 스트리밍</a> <a href="#/http/server-sent-events">↗ 서버 전송 이벤트(SSE)</a></td>
</tr>
<tr>
<td>API 버전 설명.</td>
<td><a href="#/http/versioning">API 버전 관리</a></td>
</tr>
<tr>
<td>로깅</td>
<td><a href="#/application/logger">Logger</a></td>
</tr>
<tr>
<td>Lifecycle Hooks와 우아한 폐쇄</td>
<td><a href="#/fundamentals/lifecycle-events">생명주기 이벤트</a></td>
</tr>
<tr>
<td>대화형 콘솔을 실행하는 응용</td>
<td><a href="#/recipes/repl">REPL</a></td>
</tr>
<tr>
<td>Express, Fastify 또는 <code>node:http</code>에서 실행</td>
<td><a href="#/http/performance">HTTP 어댑터</a></td>
</tr>
</tbody></table>
<h2 id="first-party-packages-by-need">First-party 패키지</h2>
<p>아래 패키지는 Nest 핵심 팀에 의해 유지됩니다. npm과 프로젝트의 필요성을 설치하십시오.</p>
<p><strong>보안</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>암호, 세션, 액세스 및 재생 토큰, 두 요인 인증, 마법 링크, OpenID 연결 및 API 키로 로그인</td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">인증</a></td>
</tr>
<tr>
<td>정책에 따라 권한이 있는지</td>
<td><code>@nestjs/authorization</code></td>
<td><a href="#/security/authorization">인가</a></td>
</tr>
<tr>
<td>요청 빈도 제한</td>
<td><code>@nestjs/throttler</code></td>
<td><a href="#/security/rate-limiting">요청 빈도 제한</a></td>
</tr>
<tr>
<td>JWTs를 표시하고 검증합니다.</td>
<td><code>@nestjs/jwt</code></td>
<td><a href="#/recipes/passport">Passport 인증</a></td>
</tr>
</tbody></table>
<p><strong>데이터</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Drizzle ORM과 SQL</td>
<td><code>@nestjs/drizzle</code></td>
<td><a href="#/data/drizzle">Drizzle</a></td>
</tr>
<tr>
<td>TypeORM과 SQL</td>
<td><code>@nestjs/typeorm</code></td>
<td><a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td>Sequelize와 SQL</td>
<td><code>@nestjs/sequelize</code></td>
<td><a href="#/data/sequelize">Sequelize</a></td>
</tr>
<tr>
<td>Mongoose와 MongoDB</td>
<td><code>@nestjs/mongoose</code></td>
<td><a href="#/data/mongodb">MongoDB</a></td>
</tr>
<tr>
<td>캐싱</td>
<td><code>@nestjs/cache-manager</code></td>
<td><a href="#/data/caching">캐싱</a></td>
</tr>
</tbody></table>
<p><strong>Application 서비스</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>구성과 환경 변수</td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">설정</a></td>
</tr>
<tr>
<td>배경 작업</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">큐</a></td>
</tr>
<tr>
<td>Cron 작업, 간격 및 타임 아웃</td>
<td><code>@nestjs/schedule</code></td>
<td><a href="#/application/task-scheduling">작업 스케줄링</a></td>
</tr>
<tr>
<td>In-process 이벤트</td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">이벤트</a></td>
</tr>
<tr>
<td>다른 HTTP API에 통화</td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP 클라이언트</a></td>
</tr>
<tr>
<td>템플릿의 이메일, SMTP 또는 이메일 API</td>
<td><code>@nestjs/mail</code></td>
<td><a href="#/application/mail">메일</a></td>
</tr>
<tr>
<td>로컬 폴더, S3 또는 S3- 호환 저장소의 파일, 서명 URL</td>
<td><code>@nestjs/storage</code></td>
<td><a href="#/application/file-storage">파일 저장소</a></td>
</tr>
<tr>
<td>언어: 한국어</td>
<td><code>@nestjs/i18n</code></td>
<td><a href="#/application/i18n">국제화</a></td>
</tr>
<tr>
<td>Static 파일</td>
<td><code>@nestjs/serve-static</code></td>
<td><a href="#/recipes/serve-static">정적 파일 제공</a></td>
</tr>
<tr>
<td>명령, 쿼리 및 이벤트가 출발합니다.</td>
<td><code>@nestjs/cqrs</code></td>
<td><a href="#/recipes/cqrs">CQRS</a></td>
</tr>
</tbody></table>
<p><strong>제품 설명</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Retries, timeouts 및 Circuit Breakers</td>
<td><code>@nestjs/resilience</code></td>
<td><a href="#/reliability/resilience">복원력</a></td>
</tr>
<tr>
<td>반복하기 위해 안전하다는 요청</td>
<td><code>@nestjs/idempotency</code></td>
<td><a href="#/reliability/idempotency">멱등성 키</a></td>
</tr>
<tr>
<td>같은 거래에서 보낸 메시지는 데이터로</td>
<td><code>@nestjs/outbox</code></td>
<td><a href="#/reliability/outbox">트랜잭셔널 아웃박스</a></td>
</tr>
<tr>
<td>재시작을 살아가는 긴 실행 과정</td>
<td><code>@nestjs/workflows</code></td>
<td><a href="#/reliability/workflows">중단 후 재개 가능한 워크플로</a></td>
</tr>
<tr>
<td>일의 조각을 한 번에 한 번의 인스턴스</td>
<td><code>@nestjs/locks</code></td>
<td><a href="#/reliability/locks">분산 잠금</a></td>
</tr>
<tr>
<td>Webhooks: 서명하고 당신이 그들을 보낼 때, 확인</td>
<td><code>@nestjs/webhooks</code></td>
<td><a href="#/http/webhooks">웹훅</a></td>
</tr>
<tr>
<td>상태 검사</td>
<td><code>@nestjs/terminus</code></td>
<td><a href="#/reliability/terminus">상태 검사</a></td>
</tr>
</tbody></table>
<p><strong>API 및 운송</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>OpenAPI 문서와 Swagger UI</td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td>아폴로 또는 Mercurius와 GraphQL</td>
<td><code>@nestjs/graphql</code></td>
<td><a href="#/graphql/quick-start">GraphQL</a></td>
</tr>
<tr>
<td>WebSockets, Socket.IO 또는 <code>ws</code>과</td>
<td><code>@nestjs/websockets</code></td>
<td><a href="#/websockets/gateways">게이트웨이</a></td>
</tr>
<tr>
<td>Redis, MQTT, NATS, RabbitMQ, 카프카 및 gRPC 운송</td>
<td><code>@nestjs/microservices</code></td>
<td><a href="#/microservices/basics">마이크로서비스</a></td>
</tr>
<tr>
<td>AI 조수에 대한 MCP 서버</td>
<td><code>@nestjs/mcp</code></td>
<td><a href="#/mcp/overview">MCP</a></td>
</tr>
</tbody></table>
<p><strong>AI</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>언어 모델, 도구로 프로바이더를 호출하는 에이전트, 및 embeddings</td>
<td><code>@nestjs/ai</code></td>
<td><a href="#/ai/overview">AI</a></td>
</tr>
</tbody></table>
<p><strong>Observability 및 운영</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>NestJS Observe와 함께 Tracing, 오류 모니터링 및 로그</td>
<td><code>@nestjs/observe</code></td>
<td><a href="#/observability/overview">관측 가능성 개요</a></td>
</tr>
<tr>
<td>모듈, 프로바이더 및 경로의 실시간 그래프</td>
<td><code>@nestjs/devtools-integration</code></td>
<td><a href="#/devtools/overview">Devtools</a></td>
</tr>
<tr>
<td>AWS로 배포하기</td>
<td><code>@nestjs/mau</code></td>
<td><a href="#/deployment">배포</a></td>
</tr>
</tbody></table>
<p><strong>도구 설명.</strong></p>
<table>
<thead>
<tr>
<th>필요</th>
<th>패키지</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>프로젝트, 모듈, 리소스 및 라이브러리 생성</td>
<td><code>@nestjs/cli</code></td>
<td><a href="#/cli/overview">CLI</a></td>
</tr>
<tr>
<td>프로바이더를 대체하는 단위와 최후의 시험</td>
<td><code>@nestjs/testing</code></td>
<td><a href="#/fundamentals/testing">테스트</a></td>
</tr>
</tbody></table>
<h2 id="works-with-what-you-already-use">이미 사용중인 것과 함께 작동합니다.</h2>
<p>배터리 플러그 서비스 및 라이브러리는 이미 실행됩니다.</p>
<ul>
<li>귀하의 <a href="#/data/overview">데이터</a>베이스. 공식 패키지는 Drizzle, TypeORM, Sequelize 및 Mongoose 및 <a href="#/data/prisma">Prisma</a> 및 <a href="#/data/mikroorm">MikroORM</a>을 통합하여 ORM을 사용하여 팀의 노하우를 잘 알고 있습니다. 데이터는 그(것)들을 비교합니다.</li>
<li><strong>귀하의 인프라.</strong> Redis에서 실행되는 배경 작업, BullMQ를 통해. 메일은 SMTP 또는 이메일 프로바이더의 API를 통해 진행되며, 파일은 로컬 폴더 또는 S3 또는 R2와 같은 물통에 보관됩니다.</li>
<li>모든 모델 프로바이더. <code>@nestjs/ai</code>는 AI SDK에 구축하므로 <code>@ai-sdk/anthropic</code> 또는 <code>@ai-sdk/openai</code>와 같은 모델의 프로바이더 패키지와 함께 작동합니다.</li>
<li><strong>당신의 친구.</strong> Nest는 웹 및 모바일 앱과 같은 백엔드를 구축합니다. 그것은 모델 - 뷰 컨트롤러와 서버 측 페이지를 렌더링, 그리고 다음과 같은 별도의 frontend.js API와 함께 유형을 공유 할 수 있습니다. <a href="#/http/mvc">↗ 모델·뷰·컨트롤러(MVC)</a> <a href="#/recipes/nextjs">↗ Next.js</a></li>
</ul>
<h2 id="common-questions">일반적인 질문</h2>
<h3 id="what-does-batteries-included-mean">배터리 포함 된 것은 무엇입니까?</h3>
<p>배터리 포함 프레임워크는 라우팅 옆에, 대부분의 애플리케이션 필요: sign-in, permissions, data access, configuration, background jobs, email and testing, 유지 한 팀에 의해 유지 하 고 함께 작업. Express와 같은 최소 프레임워크는 각 선택을 당신에게 나타냅니다. Nest는 배터리 포함 된 접근 방식을 취하고 각 배터리를 선택 패키지로 유지합니다.</p>
<h3 id="is-nestjs-batteries-included">NestJS 배터리 포함?</h3>
<p>Yes. 핵심에 라우팅, 검증 및 의존성 주입 외에도 Nest 팀은 인증 및 큐에서 webhooks, 워크플로우, GraphQL, WebSockets, 메일 및 번역에 나열된 패키지를 유지합니다. Nest는 TypeScript와 각 패키지에 쓰여져서 TypeScript 프레임워크도 포함되어 있습니다.</p>
<h3 id="does-nest-have-an-orm">Nest는 ORM이 있습니까?</h3>
<p>Nest는 4개의 공식 패키지를 가지고 있습니다: <a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a> 및 SQL <a href="#/data/overview">데이터</a>베이스에 대한 <a href="#/data/sequelize">Sequelize</a>, MongoDB를 위한 <a href="#/data/mongodb">Mongoose</a>. 각 데이터베이스 연결 및 ORM의 모델 또는 저장소를 등록하여 프로바이더로 주입합니다. 대부분의 튜토리얼은 Drizzle을 사용하고 Data는 비교합니다. <a href="#/tutorials/overview">↗ tutorials</a></p>
<h3 id="does-nest-have-built-in-authentication">Nest는 내장 인증을 가지고 있습니까?</h3>
<p>예: <a href="#/security/authentication">@nestjs/authentication</a>은 암호, 세션, 액세스 및 재생 토큰, 두 팩 인증, 마법 링크, OpenID는 Google, API 키와 같은 프로바이더를 연결하고, Passport 전략을 구성 할 수 없습니다. <a href="#/security/authorization">@nestjs/authorization</a>는 정책의 권한을 확인합니다.</p>
<h3 id="is-nest-a-full-stack-framework">전체 스택 프레임워크는?</h3>
<p>Nest는 백엔드 프레임워크입니다. 그것은 <a href="#/http/mvc">Model-View-Controller</a>와 서버 측 페이지를 렌더링 할 수 있지만, 대부분의 애플리케이션은 다음과 같은 별도의 frontend와 함께 쌍을.js, 모바일 앱 또는 둘 다. <a href="#/recipes/nextjs">↗ Next.js</a></p>
<h3 id="how-do-i-add-a-battery">배터리를 어떻게 추가합니까?</h3>
<p>npm로 패키지를 설치하고 <code>AppModule</code>에 모듈 가져오기. 각 장은 보여줍니다. 첫 번째 단계는 프로젝트를 만들고, 튜토리얼은 한 번에 하나의 장을 필요로 패키지를 추가합니다. <a href="#/first-steps">↗ 첫 프로젝트 만들기</a> <a href="#/tutorials/overview">↗ tutorials</a></p>
<h2 id="see-them-together">함께 본다.</h2>
<p>각 튜토리얼은 빈 프로젝트에서 완벽한 애플리케이션을 구축하고, 대부분의이 패키지의 여러 결합 : 멀티텐트 SaaS 백엔드 및 전자 상거래 백엔드, 예를 들어. 각 튜토리얼은 GitHub의 일치 예제 저장소가 있습니다. <a href="#/tutorials/overview">↗ tutorial</a> <a href="#/tutorials/multi-tenant-saas">↗ multi-tenant SaaS backend</a> <a href="#/tutorials/ecommerce-backend">↗ e-commerce backend</a></p>
<p>최소 프레임워크와 Nest를 비교하려면 Nest vs Fastify, Express 및 Hono를 참조하십시오. 다른 배터리 포함 프레임워크에서 온 경우, <a href="#/migrating/laravel">Laravel</a>, <a href="#/migrating/django">Django</a>, <a href="#/migrating/spring-boot">Spring Boot</a> 및 <a href="#/migrating/aspnet-core">ASP.NET Core</a>의 가이드는 Nest에 대한 개념을 맵니다. <a href="#/faq/nest-vs-fastify-express-hono">↗ Nest와 Fastify, Express, Hono 비교</a></p>
`,
  en: `<p>Nest is a batteries-included Node.js framework, with first-party packages for authentication, data access, queues, mail, file storage, observability and AI. Together with the core, they cover what a backend needs beyond routing, from validation and configuration to GraphQL, WebSockets, microservices, OpenAPI and testing. This page lists them by need, with the chapter that documents each one.</p>
<p>Each battery is its own package, so a project installs only what it uses, and they plug in the same way: a module you import, providers you inject, and decorators on your classes.</p>
<h2 id="what-a-new-project-starts-with">What a new project starts with</h2>
<p><code>nest new</code> generates a TypeScript project with modules, dependency injection, an HTTP server, a test setup, and scripts to build, run and watch it. The CLI also sets up <a href="#/observability/overview">NestJS Observe</a> for tracing and error monitoring, and the official agent skills for coding agents. See <a href="#/first-steps">First steps</a>.</p>
<p>These come with the core, with no extra package:</p>
<table>
<thead>
<tr>
<th>Need</th>
<th>What Nest gives you</th>
</tr>
</thead>
<tbody><tr>
<td>Validate request bodies, parameters and queries</td>
<td><a href="#/application/validation">Validation pipes</a>, with class-validator classes or Zod, Valibot, ArkType and other Standard Schema libraries</td>
</tr>
<tr>
<td>Shape and filter responses</td>
<td><a href="#/application/serialization">Serialization</a></td>
</tr>
<tr>
<td>Protect routes and handle errors</td>
<td><a href="#/guards">Guards</a>, <a href="#/interceptors">interceptors</a> and <a href="#/exception-filters">exception filters</a></td>
</tr>
<tr>
<td>Security headers, CSRF protection and CORS</td>
<td><a href="#/security/helmet">Security headers</a>, <a href="#/security/csrf">CSRF protection</a> and <a href="#/security/cors">CORS</a>, on every HTTP adapter</td>
</tr>
<tr>
<td>Cookies</td>
<td><a href="#/http/cookies">Cookies</a>, on every HTTP adapter</td>
</tr>
<tr>
<td>File uploads</td>
<td><a href="#/http/file-upload">File upload and streaming</a>, with type and size validators. On Fastify, install <code>@fastify/multipart</code> as well</td>
</tr>
<tr>
<td>Stream responses and server-sent events</td>
<td><a href="#/http/streaming-responses">Streaming responses</a> and <a href="#/http/server-sent-events">Server-Sent Events</a></td>
</tr>
<tr>
<td>Version an API</td>
<td><a href="#/http/versioning">Versioning</a></td>
</tr>
<tr>
<td>Logging</td>
<td><a href="#/application/logger">Logger</a></td>
</tr>
<tr>
<td>Lifecycle hooks and graceful shutdown</td>
<td><a href="#/fundamentals/lifecycle-events">Lifecycle events</a></td>
</tr>
<tr>
<td>An interactive console into a running application</td>
<td><a href="#/recipes/repl">REPL</a></td>
</tr>
<tr>
<td>Run on Express, Fastify or <code>node:http</code></td>
<td><a href="#/http/performance">HTTP adapters</a></td>
</tr>
</tbody></table>
<h2 id="first-party-packages-by-need">First-party packages, by need</h2>
<p>The packages below are maintained by the Nest core team. Install the ones a project needs with npm.</p>
<p><strong>Security</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Sign-in with passwords, sessions, access and refresh tokens, two-factor authentication, magic links, OpenID Connect and API keys</td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">Authentication</a></td>
</tr>
<tr>
<td>Permissions checked in policies</td>
<td><code>@nestjs/authorization</code></td>
<td><a href="#/security/authorization">Authorization</a></td>
</tr>
<tr>
<td>Rate limiting</td>
<td><code>@nestjs/throttler</code></td>
<td><a href="#/security/rate-limiting">Rate limiting</a></td>
</tr>
<tr>
<td>Sign and verify JWTs</td>
<td><code>@nestjs/jwt</code></td>
<td><a href="#/recipes/passport">Passport (auth)</a></td>
</tr>
</tbody></table>
<p><strong>Data</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>SQL with Drizzle ORM</td>
<td><code>@nestjs/drizzle</code></td>
<td><a href="#/data/drizzle">Drizzle</a></td>
</tr>
<tr>
<td>SQL with TypeORM</td>
<td><code>@nestjs/typeorm</code></td>
<td><a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td>SQL with Sequelize</td>
<td><code>@nestjs/sequelize</code></td>
<td><a href="#/data/sequelize">Sequelize</a></td>
</tr>
<tr>
<td>MongoDB with Mongoose</td>
<td><code>@nestjs/mongoose</code></td>
<td><a href="#/data/mongodb">MongoDB</a></td>
</tr>
<tr>
<td>Caching</td>
<td><code>@nestjs/cache-manager</code></td>
<td><a href="#/data/caching">Caching</a></td>
</tr>
</tbody></table>
<p><strong>Application services</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Configuration and environment variables</td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">Configuration</a></td>
</tr>
<tr>
<td>Background jobs</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">Queues</a></td>
</tr>
<tr>
<td>Cron jobs, intervals and timeouts</td>
<td><code>@nestjs/schedule</code></td>
<td><a href="#/application/task-scheduling">Task scheduling</a></td>
</tr>
<tr>
<td>In-process events</td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">Events</a></td>
</tr>
<tr>
<td>Calls to other HTTP APIs</td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP client</a></td>
</tr>
<tr>
<td>Email from templates, over SMTP or an email API</td>
<td><code>@nestjs/mail</code></td>
<td><a href="#/application/mail">Mail</a></td>
</tr>
<tr>
<td>Files in a local folder, S3 or an S3-compatible store, with signed URLs</td>
<td><code>@nestjs/storage</code></td>
<td><a href="#/application/file-storage">File storage</a></td>
</tr>
<tr>
<td>Translations</td>
<td><code>@nestjs/i18n</code></td>
<td><a href="#/application/i18n">Internationalization</a></td>
</tr>
<tr>
<td>Static files</td>
<td><code>@nestjs/serve-static</code></td>
<td><a href="#/recipes/serve-static">Serve static</a></td>
</tr>
<tr>
<td>Commands, queries and events kept apart</td>
<td><code>@nestjs/cqrs</code></td>
<td><a href="#/recipes/cqrs">CQRS</a></td>
</tr>
</tbody></table>
<p><strong>Reliability</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Retries, timeouts and circuit breakers</td>
<td><code>@nestjs/resilience</code></td>
<td><a href="#/reliability/resilience">Resilience</a></td>
</tr>
<tr>
<td>Requests that are safe to repeat</td>
<td><code>@nestjs/idempotency</code></td>
<td><a href="#/reliability/idempotency">Idempotency keys</a></td>
</tr>
<tr>
<td>Messages sent in the same transaction as the data</td>
<td><code>@nestjs/outbox</code></td>
<td><a href="#/reliability/outbox">Transactional outbox</a></td>
</tr>
<tr>
<td>Long-running processes that survive restarts</td>
<td><code>@nestjs/workflows</code></td>
<td><a href="#/reliability/workflows">Durable workflows</a></td>
</tr>
<tr>
<td>One instance at a time doing a piece of work</td>
<td><code>@nestjs/locks</code></td>
<td><a href="#/reliability/locks">Distributed locks</a></td>
</tr>
<tr>
<td>Webhooks: signed and retried when you send them, verified when you receive them</td>
<td><code>@nestjs/webhooks</code></td>
<td><a href="#/http/webhooks">Webhooks</a></td>
</tr>
<tr>
<td>Health checks</td>
<td><code>@nestjs/terminus</code></td>
<td><a href="#/reliability/terminus">Health checks</a></td>
</tr>
</tbody></table>
<p><strong>APIs and transports</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>OpenAPI documents and Swagger UI</td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td>GraphQL, with Apollo or Mercurius</td>
<td><code>@nestjs/graphql</code></td>
<td><a href="#/graphql/quick-start">GraphQL</a></td>
</tr>
<tr>
<td>WebSockets, with Socket.IO or <code>ws</code></td>
<td><code>@nestjs/websockets</code></td>
<td><a href="#/websockets/gateways">Gateways</a></td>
</tr>
<tr>
<td>Redis, MQTT, NATS, RabbitMQ, Kafka and gRPC transports</td>
<td><code>@nestjs/microservices</code></td>
<td><a href="#/microservices/basics">Microservices</a></td>
</tr>
<tr>
<td>MCP servers for AI assistants</td>
<td><code>@nestjs/mcp</code></td>
<td><a href="#/mcp/overview">MCP</a></td>
</tr>
</tbody></table>
<p><strong>AI</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Language models, agents that call your providers as tools, and embeddings</td>
<td><code>@nestjs/ai</code></td>
<td><a href="#/ai/overview">AI</a></td>
</tr>
</tbody></table>
<p><strong>Observability and operations</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Tracing, error monitoring and logs, with NestJS Observe</td>
<td><code>@nestjs/observe</code></td>
<td><a href="#/observability/overview">Observability</a></td>
</tr>
<tr>
<td>A live graph of modules, providers and routes</td>
<td><code>@nestjs/devtools-integration</code></td>
<td><a href="#/devtools/overview">Devtools</a></td>
</tr>
<tr>
<td>Deployment to AWS with Mau</td>
<td><code>@nestjs/mau</code></td>
<td><a href="#/deployment">Deployment</a></td>
</tr>
</tbody></table>
<p><strong>Tooling</strong></p>
<table>
<thead>
<tr>
<th>Need</th>
<th>Package</th>
<th>Chapter</th>
</tr>
</thead>
<tbody><tr>
<td>Generate projects, modules, resources and libraries</td>
<td><code>@nestjs/cli</code></td>
<td><a href="#/cli/overview">CLI</a></td>
</tr>
<tr>
<td>Unit and end-to-end tests that replace providers</td>
<td><code>@nestjs/testing</code></td>
<td><a href="#/fundamentals/testing">Testing</a></td>
</tr>
</tbody></table>
<h2 id="works-with-what-you-already-use">Works with what you already use</h2>
<p>The batteries plug into the services and libraries your team already runs:</p>
<ul>
<li><strong>Your database.</strong> First-party packages integrate Drizzle, TypeORM, Sequelize and Mongoose, and <a href="#/data/prisma">Prisma</a> and <a href="#/data/mikroorm">MikroORM</a> have integrations of their own, so you work with the ORM your team knows. <a href="#/data/overview">Data</a> compares them.</li>
<li><strong>Your infrastructure.</strong> Background jobs run on Redis, through BullMQ. Mail goes out over SMTP or an email provider's API, and files are kept in a local folder or a bucket such as S3 or R2.</li>
<li><strong>Any model provider.</strong> <code>@nestjs/ai</code> builds on the AI SDK, so it works with the provider package of the models you use, such as <code>@ai-sdk/anthropic</code> or <code>@ai-sdk/openai</code>.</li>
<li><strong>Your frontend.</strong> Nest builds the backend for web and mobile apps alike. It renders server-side pages with <a href="#/http/mvc">Model-View-Controller</a>, and a separate frontend such as <a href="#/recipes/nextjs">Next.js</a> can share types with the API.</li>
</ul>
<h2 id="common-questions">Common questions</h2>
<h3 id="what-does-batteries-included-mean">What does batteries-included mean?</h3>
<p>A batteries-included framework ships, next to routing, the pieces most applications need: sign-in, permissions, data access, configuration, background jobs, email and testing, maintained by one team and built to work together. A minimal framework, such as Express, leaves each of those choices to you. Nest takes the batteries-included approach, and keeps each battery an optional package.</p>
<h3 id="is-nestjs-batteries-included">Is NestJS batteries-included?</h3>
<p>Yes. Besides routing, validation and dependency injection in the core, the Nest team maintains the packages listed on this page, from authentication and queues to webhooks, workflows, GraphQL, WebSockets, mail and translations. Nest is written in TypeScript and every package is typed, so it's also a batteries-included TypeScript framework.</p>
<h3 id="does-nest-have-an-orm">Does Nest have an ORM?</h3>
<p>Nest has first-party packages for four: <a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a> and <a href="#/data/sequelize">Sequelize</a> for SQL databases, and <a href="#/data/mongodb">Mongoose</a> for MongoDB. Each registers the database connection, and the ORM's models or repositories, as providers you inject. Most of the <a href="#/tutorials/overview">tutorials</a> use Drizzle, and <a href="#/data/overview">Data</a> compares them.</p>
<h3 id="does-nest-have-built-in-authentication">Does Nest have built-in authentication?</h3>
<p>Yes: <a href="#/security/authentication"><code>@nestjs/authentication</code></a> signs users in with passwords, sessions, access and refresh tokens, two-factor authentication, magic links, OpenID Connect providers such as Google, and API keys, with no Passport strategies to configure. <a href="#/security/authorization"><code>@nestjs/authorization</code></a> checks permissions in policies.</p>
<h3 id="is-nest-a-full-stack-framework">Is Nest a full-stack framework?</h3>
<p>Nest is a backend framework. It can render server-side pages with <a href="#/http/mvc">Model-View-Controller</a>, but most applications pair it with a separate frontend, such as <a href="#/recipes/nextjs">Next.js</a>, a mobile app, or both.</p>
<h3 id="how-do-i-add-a-battery">How do I add a battery?</h3>
<p>Install its package with npm and import its module in your <code>AppModule</code>, as each chapter shows. <a href="#/first-steps">First steps</a> creates the project, and the <a href="#/tutorials/overview">tutorials</a> add the packages an application needs one chapter at a time.</p>
<h2 id="see-them-together">See them together</h2>
<p>Each <a href="#/tutorials/overview">tutorial</a> builds a complete application from an empty project, and most combine several of these packages: the <a href="#/tutorials/multi-tenant-saas">multi-tenant SaaS backend</a> and the <a href="#/tutorials/ecommerce-backend">e-commerce backend</a>, for example. Each tutorial has a matching example repository on GitHub.</p>
<p>To compare Nest with minimal frameworks, see <a href="#/faq/nest-vs-fastify-express-hono">Nest vs Fastify, Express and Hono</a>. If you're coming from another batteries-included framework, the guides for <a href="#/migrating/laravel">Laravel</a>, <a href="#/migrating/django">Django</a>, <a href="#/migrating/spring-boot">Spring Boot</a> and <a href="#/migrating/aspnet-core">ASP.NET Core</a> map its concepts to Nest.</p>
`
})
