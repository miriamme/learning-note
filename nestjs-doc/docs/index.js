registerDocument("/", {
  ko: `<p>Nest(NestJS)는 파일 하나로 구성된 작은 API부터 여러 팀이 참여하는 기업용 시스템까지, 효율적이고 확장성 높은 <a href="https://nodejs.org/">Node.js</a> 서버 애플리케이션을 만드는 프레임워크입니다. 최신 JavaScript 기능을 활용하며 <a href="https://www.typescriptlang.org/">TypeScript</a>로 작성되어 TypeScript를 완전히 지원합니다. 일반 JavaScript도 사용할 수 있습니다. 객체 지향 프로그래밍(OOP), 함수형 프로그래밍(FP), 함수형 반응형 프로그래밍(FRP)의 요소를 결합합니다.</p>
<p>Nest는 기본적으로 <a href="https://expressjs.com/">Express</a>를 HTTP 서버 프레임워크로 사용합니다. <a href="https://github.com/fastify/fastify">Fastify</a> 또는 Node.js에 내장된 <code>node:http</code>를 사용하도록 설정할 수도 있습니다. 자세한 설정은 <a href="#/http/performance">HTTP 어댑터</a>를, 프레임워크별 차이는 <a href="#/faq/nest-vs-fastify-express-hono">Nest와 Fastify, Express, Hono 비교</a>를 참고하세요.</p>
<p>공식 <a href="#/faq/nest-vs-fastify-express-hono#performance">벤치마크</a>에서 <a href="#/http/performance#node-adapter">NodeAdapter</a>를 통해 <code>node:http</code>를 사용하는 Nest의 초당 요청 처리량은 Fastify를 단독으로 사용할 때보다 약 3% 낮고 Express보다 약 50% 높습니다.</p>
<p>Nest는 Express와 Fastify 같은 Node.js 프레임워크 위에 추상화 계층을 제공하며, 개발자가 해당 프레임워크의 API에 직접 접근할 수도 있습니다. 덕분에 기반 플랫폼의 다양한 외부 모듈을 자유롭게 활용할 수 있습니다.</p>
<h2 id="philosophy">설계 철학</h2>
<p>Node.js가 등장하면서 JavaScript는 웹의 프런트엔드와 백엔드에서 공통으로 쓰이는 언어가 되었습니다. <a href="https://angular.dev/">Angular</a>, <a href="https://github.com/facebook/react">React</a>, <a href="https://github.com/vuejs/core">Vue</a> 같은 프로젝트는 개발 생산성을 높이고 빠르면서도 테스트와 확장이 쉬운 프런트엔드 애플리케이션을 만들 수 있게 했습니다. Node.js와 서버용 JavaScript에도 훌륭한 라이브러리와 도구가 많지만, 애플리케이션의 구조를 어떻게 설계할 것인지는 여전히 중요한 과제로 남았습니다.</p>
<p>Nest는 Angular에서 많은 영감을 받은 기본 아키텍처를 제공합니다. 개인과 팀은 이 구조를 바탕으로 결합도가 낮고 테스트, 확장, 유지보수가 쉬운 애플리케이션을 만들 수 있습니다.</p>
<p>Nest 팀은 이 아키텍처를 중심으로 인증과 인가, 데이터 접근, 큐와 작업 스케줄링, 메일, 파일 저장, 번역, 웹훅, 워크플로, GraphQL, 웹소켓, 마이크로서비스, 관측 가능성, AI 등을 위한 공식 패키지를 관리합니다. 대부분의 백엔드에 필요한 기능을 같은 방식으로 연결할 수 있습니다. 용도에 맞는 패키지는 <a href="#/faq/batteries-included">기능별 공식 패키지</a>에서 확인하세요.</p>
<h2 id="installation">설치</h2>
<p><a href="#/cli/overview">Nest CLI</a>로 프로젝트의 기본 구조를 만들거나 <a href="#/#alternatives">스타터 프로젝트를 복제</a>할 수 있습니다. 두 방법으로 같은 결과를 얻을 수 있습니다.</p>
<p><strong>Nest CLI</strong>로 시작하려면 다음 명령을 실행하세요. 새 프로젝트 디렉터리가 만들어지고 Nest의 핵심 파일과 지원 모듈이 표준 구조로 배치됩니다. 처음 사용하는 분에게는 Nest CLI를 권장합니다. 다음 장인 <a href="#/first-steps">첫 프로젝트 만들기</a>도 이 방식을 따릅니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new project-name</code></pre>
<p>소규모 프로젝트나 초기 버전은 <code>nest new project-name --minimal</code> 명령으로 코드가 <a href="#/cli/usages#one-file-projects">파일 하나</a>에 담긴 앱을 만들 수 있습니다.</p>
<p><a href="#/security/authentication">인증</a>, <a href="#/application/mail">메일</a>, <a href="#/application/file-storage">파일 저장소</a>, <a href="#/http/webhooks">웹훅</a>, <a href="#/application/queues">큐</a>, <a href="#/ai/overview">AI</a>, <a href="#/mcp/overview">MCP</a> 등 대부분의 백엔드 기능에는 Nest 공식 패키지가 있습니다. 다른 라이브러리를 추가하기 전에 먼저 확인하세요.</p>
<h2 id="alternatives">다른 설치 방법</h2>
<p><strong>Git</strong>으로 TypeScript 스타터 프로젝트를 복제해 설치할 수도 있습니다.</p>
<pre data-lang="bash"><code>$ git clone https://github.com/nestjs/typescript-starter.git project
$ cd project
$ npm install
$ npm run start</code></pre>
<blockquote>
<p>참고 — Git 커밋 이력 없이 저장소를 복제하려면 <a href="https://github.com/Rich-Harris/degit">degit</a>을 사용하세요.</p>
</blockquote>
<p>브라우저에서 <a href="http://localhost:3000/">http://localhost:3000/</a> 주소를 여세요.</p>
<p>JavaScript 버전을 설치하려면 위 명령에서 저장소 이름을 <code>javascript-starter.git</code>으로 바꾸세요.</p>
<p>필요한 패키지를 직접 설치해 처음부터 프로젝트를 구성할 수도 있습니다. 이 경우 기본 파일을 직접 준비해야 합니다. 최소 의존성은 <code>@nestjs/core</code>, <code>@nestjs/common</code>, <code>rxjs</code>, <code>reflect-metadata</code>입니다. 전체 프로젝트 구성 과정은 <a href="https://dev.to/micalevisk/5-steps-to-create-a-bare-minimum-nestjs-app-from-scratch-5c3b">NestJS 최소 앱을 처음부터 만드는 다섯 단계</a>에서 살펴볼 수 있습니다.</p>
`,
  en: `<p>Nest (NestJS) is a framework for building efficient, scalable <a href="https://nodejs.org/">Node.js</a> server-side applications, from a small API in one file to enterprise-grade systems with many teams. It uses progressive JavaScript, is built with and fully supports <a href="https://www.typescriptlang.org/">TypeScript</a> (while still letting you write plain JavaScript), and combines elements of OOP (object-oriented programming), FP (functional programming), and FRP (functional reactive programming).</p>
<p>Under the hood, Nest uses robust HTTP server frameworks such as <a href="https://expressjs.com/">Express</a> (the default), and can optionally be configured to use <a href="https://github.com/fastify/fastify">Fastify</a> or Node's own <code>node:http</code> instead (see <a href="#/http/performance">HTTP adapters</a>). To compare Nest with these frameworks and with Hono, see <a href="#/faq/nest-vs-fastify-express-hono">Nest vs Fastify, Express and Hono</a>.</p>
<p>On <code>node:http</code>, through the <a href="#/http/performance#node-adapter"><code>NodeAdapter</code></a>, Nest handles about 3% fewer requests per second than plain Fastify and about 50% more than Express (<a href="#/faq/nest-vs-fastify-express-hono#performance">benchmark</a>).</p>
<p>Nest provides a level of abstraction above these common Node.js frameworks (Express and Fastify), but also exposes their APIs directly to the developer. This gives you the freedom to use the myriad third-party modules available for the underlying platform.</p>
<h2 id="philosophy">Philosophy</h2>
<p>In recent years, thanks to Node.js, JavaScript has become the "lingua franca" of the web for both frontend and backend applications. This has given rise to projects like <a href="https://angular.dev/">Angular</a>, <a href="https://github.com/facebook/react">React</a>, and <a href="https://github.com/vuejs/core">Vue</a>, which improve developer productivity and enable the creation of fast, testable, and extensible frontend applications. However, while plenty of excellent libraries, helpers, and tools exist for Node.js (and server-side JavaScript), none of them effectively solves the main problem of <strong>architecture</strong>.</p>
<p>Nest provides an out-of-the-box application architecture that lets developers and teams create highly testable, scalable, loosely coupled, and maintainable applications. The architecture is heavily inspired by Angular.</p>
<p>Around that architecture, the Nest team maintains first-party packages for what most backends need: authentication and authorization, data access, queues and scheduling, mail, file storage, translations, webhooks, workflows, GraphQL, WebSockets, microservices, observability and AI. They plug in the same way, so Nest is a batteries-included framework. See <a href="#/faq/batteries-included">Batteries included</a> for the package for each need.</p>
<h2 id="installation">Installation</h2>
<p>To get started, you can either scaffold the project with the <a href="#/cli/overview">Nest CLI</a> or <a href="#/#alternatives">clone a starter project</a>. Both produce the same outcome.</p>
<p>To scaffold the project with the Nest CLI, run the following commands. They create a new project directory and populate it with the initial core Nest files and supporting modules, giving your project a conventional base structure. We recommend the <strong>Nest CLI</strong> for first-time users, and the <a href="#/first-steps">First steps</a> chapter continues with this approach.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new project-name</code></pre>
<p>For a small project or a first version, <code>nest new project-name --minimal</code> generates an application whose code is <a href="#/cli/usages#one-file-projects">one file</a>.</p>
<p>Nest also has first-party packages for what most backends need, such as <a href="#/security/authentication">authentication</a>, <a href="#/application/mail">mail</a>, <a href="#/application/file-storage">file storage</a>, <a href="#/http/webhooks">webhooks</a>, <a href="#/application/queues">queues</a>, <a href="#/ai/overview">AI</a> and <a href="#/mcp/overview">MCP</a>, so check them before adding another library.</p>
<h2 id="alternatives">Alternatives</h2>
<p>Alternatively, you can install the TypeScript starter project with <strong>Git</strong>:</p>
<pre data-lang="bash"><code>$ git clone https://github.com/nestjs/typescript-starter.git project
$ cd project
$ npm install
$ npm run start</code></pre>
<blockquote>
<p><strong>Hint</strong> To clone the repository without its Git history, use <a href="https://github.com/Rich-Harris/degit">degit</a>.</p>
</blockquote>
<p>Open your browser and navigate to <a href="http://localhost:3000/"><code>http://localhost:3000/</code></a>.</p>
<p>To install the JavaScript flavor of the starter project, use <code>javascript-starter.git</code> in the command sequence above.</p>
<p>You can also start a new project from scratch by installing the core and supporting packages yourself. In that case, you need to set up the project boilerplate files on your own. At a minimum, you need these dependencies: <code>@nestjs/core</code>, <code>@nestjs/common</code>, <code>rxjs</code>, and <code>reflect-metadata</code>. For a walkthrough of creating a complete project this way, see <a href="https://dev.to/micalevisk/5-steps-to-create-a-bare-minimum-nestjs-app-from-scratch-5c3b">5 steps to create a bare minimum NestJS app from scratch</a>.</p>
`
})
