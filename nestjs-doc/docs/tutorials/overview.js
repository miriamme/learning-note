registerDocument("/tutorials/overview", {
  ko: `<p>NestJS: REST 및 GraphQL APIs, MongoDB, microservices, MCP 서버 및 AI를 사용하여 TypeScript에서 Node.js 백엔드를 빌드하는 단계별 튜토리얼.</p>
<p>각 튜토리얼은 실제 선박의 한 애플리케이션을 구축, 빈 프로젝트에서 코드를 배포 할 수, 그리고 각 부분의 세부 사항에 대한이 문서의 장에 대한 링크. 현재 API를 사용합니다: Zod 스키마, Node 어댑터, <a href="#/security/authentication">@nestjs/authentication</a> 및 PostgreSQL의 Drizzle 또는 Mongoose와 검증. 모든 목록은 내장 및 테스트 된 애플리케이션에서 제공되며 페이지의 모든 출력은 실행 중입니다. 각 완성된 애플리케이션은 GitHub에서, <code>nestjs/example-&lt;slug&gt;</code>: 예를 들어 Nestjs/example-rest-api-jwt-authentication. <a href="https://github.com/nestjs/example-rest-api-jwt-authentication">↗ nestjs/example-rest-api-jwt-authentication</a></p>
<p>백엔드의 대부분은 일반 CRUD이므로 튜토리얼은 그 부분에서 시간을 소비합니다. 두 요청이 한 번 도착하면 클라이언트가 재향할 때 또는 토큰이 도난 될 때 발생합니다. 각 테스트는 실제 데이터베이스에 대한 보증, 아니 조.</p>
<h2 id="where-to-start">어디서 시작해야 합니다.</h2>
<p>Node.js에서 JWT 인증으로 REST API를 빌드하십시오. 단일 파일로 시작하고, 요청 유효성 검사를 추가, PostgreSQL 데이터베이스, 액세스 및 재생 토큰, 제한 속도, 보안 헤더, OpenAPI 문서, 상태 검사, JSON 로그 및 엔드 투 엔드 테스트와 서명. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication in Node.js</a></p>
<p>다른 튜토리얼의 대부분은 완성 된 애플리케이션에서 시작, 그리고 그들의 작업이 필요한 것을 추가. 웹훅과 함께 지불을 받아들이는 것은 대신 전자 상거래 백엔드를 계속. <a href="#/tutorials/payments-webhooks">↗ Accept payments with webhooks</a></p>
<p>MongoDB를 사용한다면 대신 Node.js 및 MongoDB를 사용하여 CRUD REST API를 빌드하십시오. 빈 프로젝트에서 시작된 자체에 속합니다. <a href="#/tutorials/mongodb-crud-api">↗ Build a CRUD REST API with Node.js and MongoDB</a></p>
<h2 id="the-tutorials">튜토리얼</h2>
<table>
<thead>
<tr>
<th>튜토리얼</th>
<th>당신이 빌드하는 것</th>
<th>해결하는 어려운 부분</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/tutorials/rest-api-jwt-authentication">JWT 인증을 사용하는 REST API</a></td>
<td>Sign-up, Access 및 새로 고침 토큰, PostgreSQL, OpenAPI, 상태 검사 및 테스트와 같은 메모 API</td>
<td>새로 고침, 계정 공개 타이밍, 그 경주를 작성</td>
</tr>
<tr>
<td><a href="#/tutorials/google-login">Google 로그인</a></td>
<td>노트 API에 대한 Google에 로그인 : 웹 및 모바일 앱의 ID 토큰, API의 자체 JWT를 교환하고 연결 계정</td>
<td>먼저 이메일과 서명한 계정을 받지 못했지만, 1개의 계정이 있지만, 많은 첫 번째 서명인 레이스</td>
</tr>
<tr>
<td><a href="#/tutorials/mongodb-crud-api">MongoDB를 사용하여 CRUD REST API</a></td>
<td>Mongoose를 통해 MongoDB에 제품 카탈로그 : 생성, 목록, 도착, 부분 업데이트 및 삭제</td>
<td>500s, 운영자 주입, 제품 반복 또는 제품을 건너뛰지 않는 페이지가 아닌 SKU를 ids 및 중복한 SKU를 변형하고, 다른 각을 덮지 않는 편집</td>
</tr>
<tr>
<td><a href="#/tutorials/graphql-api">GraphQL API</a></td>
<td>블로그에 대한 GraphQL API : 초안, 의견, 큐서의 질, 서명 -에서 mutations 및 코멘트 구독, Apollo 및 PostgreSQL에 게시물</td>
<td>N+1 쿼리 배치 당 요청, 초안 및 이메일에 숨겨진 모든 경로, 오류 코드 클라이언트는에서 작동 할 수 있습니다, 그리고 WebSocket 같은 확인 HTTP로 개최</td>
</tr>
<tr>
<td><a href="#/tutorials/ecommerce-backend">전자상거래 백엔드</a></td>
<td>직원 편집, 카트, 체크 아웃, 취소 및 배송 카탈로그</td>
<td>더 이상 판매 하지 않는 주식, 그러나 많은 고객 체크 아웃 한 번에</td>
</tr>
<tr>
<td><a href="#/tutorials/multi-tenant-saas">멀티테넌트 SaaS 백엔드</a></td>
<td>조직, 역할, 이메일 초대, 열성적인 프로젝트, 감사 로그</td>
<td>조직의 마지막 소유자를 잃지 않고, 각 쿼리를 유지</td>
</tr>
<tr>
<td><a href="#/tutorials/project-management-api">프로젝트 관리 API</a></td>
<td>프로젝트, 작업 및 의견, Server-Sent 이벤트에 대한 라이브 업데이트, due-date 알림</td>
<td>기록에 의해 입력된 기록 및 상태 변경은 각 다른 것을 덮어쓰지 않는</td>
</tr>
<tr>
<td><a href="#/tutorials/realtime-chat">실시간 채팅 백엔드</a></td>
<td>객실, 메시지 역사, 존재 및 태핑 지표가있는 WebSocket Gateway</td>
<td>정통 소켓 및 각 메시지에 회원 확인</td>
</tr>
<tr>
<td><a href="#/tutorials/booking-system">예약 시스템</a></td>
<td>예약 가능한 자원, 일 당 무료 슬롯, 예약 및 취소</td>
<td>데이터베이스에 의해 보장되는 두 배 예약 없음</td>
</tr>
<tr>
<td><a href="#/tutorials/background-jobs">이메일과 백그라운드 작업</a></td>
<td>환영 이메일과 매일 digest, BullMQ 큐에서 보내</td>
<td>두 번 잃거나 보내지 않는 이메일, 한 번에 실행되는 예약된 작업</td>
</tr>
<tr>
<td><a href="#/tutorials/file-uploads">파일 업로드 서비스</a></td>
<td>업로드, 다운로드, 만료 링크 및 사용자 인용, 디스크 또는 S3</td>
<td>스트리밍 및 동시 업로드에 따른 인용 유형 및 크기 확인</td>
</tr>
<tr>
<td><a href="#/tutorials/payments-webhooks">웹훅을 이용한 결제 처리</a></td>
<td>전자 상거래 백엔드의 지불, 프로바이더의 서명 된 webhooks에 의해 확인</td>
<td>각 지불 이벤트를 즉시 적용, 어떤 순서에서</td>
</tr>
<tr>
<td><a href="#/tutorials/ai-chat-backend">AI 채팅 백엔드</a></td>
<td>사용자의 메모를 통해 채팅봇, 도구 및 답변은 브라우저에 스트림</td>
<td>사용자의 데이터만 볼 수 있는 도구, 브라우저가 나올 때 모델을 멈추어</td>
</tr>
<tr>
<td><a href="#/tutorials/mcp-server">MCP 서버</a></td>
<td>Helpdesk용 MCP 서버: 티켓, 리소스로 티켓, 응답 프롬프트, 스트리밍 가능한 HTTP 및 stdio에 대한 검색 및 답변</td>
<td>OAuth 액세스 토큰은 리소스 서버로 확인되었으며, 한 팀의 토큰은 다른 팀의 티켓을 도달하지 않고 모델이 주변을 얻을 수 없습니다.</td>
</tr>
<tr>
<td><a href="#/tutorials/microservices-rabbitmq">RabbitMQ 기반 마이크로서비스</a></td>
<td>순서 API와 한 모노레포에 대한 성취 노동자, 이벤트와 요청 응답으로 RabbitMQ에 대해 이야기</td>
<td>메시지는 충돌 또는 브로커 아웃리지로 결코 잃지 않습니다, 독 메시지가 사망, 한 번 처리 한 각 이벤트</td>
</tr>
</tbody></table>
<h2 id="what-you-need">당신이 필요로하는 것</h2>
<ul>
<li>Node.js 22 이상, <a href="#/cli/overview">Nest CLI</a>.</li>
<li>Docker, 로컬로 PostgreSQL을 실행하기 위해, MongoDB, RabbitMQ 및 Redis는 사용 튜토리얼을 위해.</li>
<li><code>curl</code>, 엔드포인트를 시도합니다. 각 튜토리얼은 Swagger UI를 사용하여 OpenAPI 문서를 제공합니다.</li>
</ul>
<p>AI 채팅 튜토리얼은 모델 프로바이더의 API 키없이 실행됩니다 : 그것은 스크립트 모델을 사용하고 실제 1의 구성을 보여줍니다.</p>
<h2 id="more">더 보기</h2>
<ul>
<li>Nest가 프로젝트에 맞는지 결정하십시오. Nest vs Fastify, Express 및 Hono. <a href="#/faq/nest-vs-fastify-express-hono">↗ Nest와 Fastify, Express, Hono 비교</a></li>
<li>기존 애플리케이션을 이동: Express에서 마이그레이션 및 Fastify에서 마이그레이션. <a href="#/migrating/express">↗ Migrating from Express</a> <a href="#/migrating/fastify">↗ Migrating from Fastify</a></li>
<li>프로덕션에서 API가 무엇인지 알아보십시오. <a href="#/observability/overview">NestJS Observe</a>.</li>
</ul>
`,
  en: `<p>Step-by-step tutorials that build complete Node.js backends in TypeScript with NestJS: REST and GraphQL APIs, MongoDB, microservices, MCP servers and AI.</p>
<p>Each tutorial builds one application of the kind teams actually ship, from an empty project to code you could deploy, and links to the chapters of this documentation for the details of each part. They use the current APIs: validation with Zod schemas, the Node adapter, <a href="#/security/authentication"><code>@nestjs/authentication</code></a>, and Drizzle on PostgreSQL, or Mongoose on MongoDB. Every listing comes from an application that was built and tested, and every output on the pages comes from running it. Each finished application is also on GitHub, as <code>nestjs/example-&lt;slug&gt;</code>: for example <a href="https://github.com/nestjs/example-rest-api-jwt-authentication">nestjs/example-rest-api-jwt-authentication</a>.</p>
<p>Most of a backend is ordinary CRUD, so the tutorials spend their time on the parts that aren't: what happens when two requests arrive at once, when a client retries, or when a token is stolen. Each one tests those guarantees against a real database, not a mock.</p>
<h2 id="where-to-start">Where to start</h2>
<p>Start with <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication in Node.js</a>. It begins with a single file, and adds request validation, a PostgreSQL database, sign-up with access and refresh tokens, rate limiting, security headers, an OpenAPI document, health checks, JSON logs and end-to-end tests.</p>
<p>Most of the other tutorials start from its finished application, and add what their task needs. <a href="#/tutorials/payments-webhooks">Accept payments with webhooks</a> continues the e-commerce backend instead.</p>
<p>If you use MongoDB, start with <a href="#/tutorials/mongodb-crud-api">Build a CRUD REST API with Node.js and MongoDB</a> instead. It stands on its own, starting from an empty project.</p>
<h2 id="the-tutorials">The tutorials</h2>
<table>
<thead>
<tr>
<th>Tutorial</th>
<th>What you build</th>
<th>The hard part it solves</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/tutorials/rest-api-jwt-authentication">REST API with JWT authentication</a></td>
<td>A notes API with sign-up, access and refresh tokens, PostgreSQL, OpenAPI, health checks and tests</td>
<td>Refresh-token reuse, sign-in timing that reveals accounts, writes that race</td>
</tr>
<tr>
<td><a href="#/tutorials/google-login">Google login</a></td>
<td>Sign in with Google for the notes API: ID tokens from the web and mobile apps, exchanged for the API's own JWTs, and connected accounts</td>
<td>Never handing an account to whoever signed up with its email first, and one account however many first sign-ins race</td>
</tr>
<tr>
<td><a href="#/tutorials/mongodb-crud-api">CRUD REST API with MongoDB</a></td>
<td>A product catalog on MongoDB through Mongoose: create, list, get, partial update and delete</td>
<td>Malformed ids and duplicate SKUs that aren't 500s, operator injection, pages that never repeat or skip a product, and edits that don't overwrite each other</td>
</tr>
<tr>
<td><a href="#/tutorials/graphql-api">GraphQL API</a></td>
<td>A GraphQL API for a blog: posts with drafts, comments, cursor pagination, sign-in mutations and a comment subscription, on Apollo and PostgreSQL</td>
<td>N+1 queries batched per request, drafts and emails hidden on every path, error codes a client can act on, and a WebSocket held to the same checks as HTTP</td>
</tr>
<tr>
<td><a href="#/tutorials/ecommerce-backend">E-commerce backend</a></td>
<td>A catalog that only staff edit, carts, checkout, cancelling and shipping</td>
<td>Never selling more than is in stock, however many customers check out at once</td>
</tr>
<tr>
<td><a href="#/tutorials/multi-tenant-saas">Multi-tenant SaaS backend</a></td>
<td>Organizations, roles, email invitations, tenant-owned projects, an audit log</td>
<td>Keeping every query inside its tenant, and never losing an organization's last owner</td>
</tr>
<tr>
<td><a href="#/tutorials/project-management-api">Project-management API</a></td>
<td>Projects, tasks and comments, live updates over Server-Sent Events, due-date reminders</td>
<td>Permissions checked record by record, and status changes that don't overwrite each other</td>
</tr>
<tr>
<td><a href="#/tutorials/realtime-chat">Real-time chat backend</a></td>
<td>A WebSocket gateway with rooms, message history, presence and typing indicators</td>
<td>Authenticating sockets, and checking membership on every message</td>
</tr>
<tr>
<td><a href="#/tutorials/booking-system">Booking system</a></td>
<td>Bookable resources, free slots per day, bookings and cancellations</td>
<td>No double bookings, guaranteed by the database</td>
</tr>
<tr>
<td><a href="#/tutorials/background-jobs">Emails and background jobs</a></td>
<td>A welcome email and a daily digest, sent from a BullMQ queue</td>
<td>Emails that are never lost or sent twice, and scheduled jobs that run on one instance</td>
</tr>
<tr>
<td><a href="#/tutorials/file-uploads">File upload service</a></td>
<td>Uploads, downloads, expiring links and per-user quotas, on disk or S3</td>
<td>Checking type and size while streaming, and quotas under concurrent uploads</td>
</tr>
<tr>
<td><a href="#/tutorials/payments-webhooks">Payments with webhooks</a></td>
<td>Payments for the e-commerce backend, confirmed by the provider's signed webhooks</td>
<td>Applying each payment event exactly once, in any order</td>
</tr>
<tr>
<td><a href="#/tutorials/ai-chat-backend">AI chat backend</a></td>
<td>A chatbot over the user's notes, with tools and answers streamed to the browser</td>
<td>Tools that see only the user's own data, and stopping the model when the browser goes away</td>
</tr>
<tr>
<td><a href="#/tutorials/mcp-server">MCP server</a></td>
<td>An MCP server for a helpdesk: tools to search and reply to tickets, tickets as resources, a reply prompt, over Streamable HTTP and stdio</td>
<td>OAuth access tokens verified as a resource server, one team's token never reaching another team's tickets, and a write scope the model can't get around</td>
</tr>
<tr>
<td><a href="#/tutorials/microservices-rabbitmq">Microservices with RabbitMQ</a></td>
<td>An orders API and a fulfillment worker in one monorepo, talking over RabbitMQ with events and request-response</td>
<td>Messages never lost to a crash or a broker outage, poison messages dead-lettered, each event handled once</td>
</tr>
</tbody></table>
<h2 id="what-you-need">What you need</h2>
<ul>
<li>Node.js 22 or later, and the <a href="#/cli/overview">Nest CLI</a>.</li>
<li>Docker, to run PostgreSQL locally, MongoDB, RabbitMQ and Redis for the tutorials that use them.</li>
<li><code>curl</code>, to try the endpoints. Each tutorial also serves its OpenAPI document with Swagger UI.</li>
</ul>
<p>The AI chat tutorial runs without a model provider's API key: it uses a scripted model, and shows the configuration for a real one.</p>
<h2 id="more">More</h2>
<ul>
<li>Deciding whether Nest fits your project: <a href="#/faq/nest-vs-fastify-express-hono">Nest vs Fastify, Express and Hono</a>.</li>
<li>Moving an existing application: <a href="#/migrating/express">Migrating from Express</a> and <a href="#/migrating/fastify">Migrating from Fastify</a>.</li>
<li>Seeing what your API does in production: <a href="#/observability/overview">NestJS Observe</a>.</li>
</ul>
`
})
