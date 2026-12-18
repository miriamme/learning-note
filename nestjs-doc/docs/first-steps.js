registerDocument("/first-steps", {
  ko: `<p>이 장에서는 Nest의 핵심 개념을 살펴봅니다. 다양한 기초 기능을 다루는 간단한 CRUD 애플리케이션을 만들면서 Nest 앱의 기본 구성 요소를 익혀 보겠습니다.</p>
<h2 id="language">사용 언어</h2>
<p>Nest는 <a href="https://www.typescriptlang.org/">TypeScript</a>로 작성되었으며 <a href="https://nodejs.org/en/">Node.js</a>에서 실행됩니다. TypeScript와 일반 JavaScript를 모두 지원합니다. 최신 언어 기능을 활용하기 때문에 일반 JavaScript와 함께 사용할 때는 <a href="https://babeljs.io/">Babel</a>이 필요합니다.</p>
<p>대부분의 예제는 TypeScript를 사용합니다. 공식 사이트에서는 코드 오른쪽 위의 언어 전환 버튼으로 JavaScript 문법을 확인할 수 있습니다. 이 학습 노트에서는 원문에 두 버전이 함께 제공된 경우 나란히 이어서 표시합니다.</p>
<h2 id="prerequisites">사전 준비</h2>
<p>운영체제에 <a href="https://nodejs.org">Node.js</a>가 설치되어 있는지 확인하세요. Nest 앱을 실행하려면 v20.19 이상(22.x 계열은 v22.12 이상)이 필요합니다. <code>nest new</code>와 <code>nest generate</code> 같은 Nest CLI 생성기는 v22.22.3 이상, v24.15 이상 또는 v26 이상이 필요합니다. 두 조건을 모두 만족하는 최신 활성 LTS 버전을 권장합니다.</p>
<h2 id="setup">설정</h2>
<p>가장 빠른 방법은 <a href="#/cli/overview">Nest CLI</a>를 사용하는 것입니다. <a href="https://www.npmjs.com/">npm</a>을 설치한 다음 터미널에서 아래 명령을 실행하세요.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new project-name</code></pre>
<p>CLI가 모듈 시스템을 묻습니다. 기본값인 ESM은 Vitest를, CommonJS는 Jest를 테스트 실행기로 사용합니다. 질문을 건너뛰려면 <code>--type esm</code> 또는 <code>--type cjs</code>를 지정하세요.</p>
<p>이어서 공식 관측 플랫폼인 <a href="https://www.observe.nestjs.com/">NestJS Observe</a> 설정 여부를 묻습니다. 동의하면 <code>@nestjs/observe</code> SDK가 <code>AppModule</code> 및 <code>NestFactory.create()</code>에 연결됩니다. 대화형 터미널의 기본값은 ‘예’입니다. CI나 코딩 에이전트의 셸처럼 대화형 터미널이 없는 경우 질문을 생략하고 Observe를 추가하지만 프로젝트를 연결하기 전까지 데이터는 전송되지 않습니다. <code>--observe</code> 또는 <code>--no-observe</code>로 선택을 미리 지정할 수 있습니다. 자세한 기능은 <a href="#/observability/overview">관측 가능성 개요</a>를 참고하세요.</p>
<p>Observe를 설정하면 의존성 설치 뒤 새 프로젝트를 연결할지 묻습니다. 수락하면 <a href="https://www.observe.nestjs.com/link">observe.nestjs.com/link</a>에서 승인할 코드가 표시됩니다. 계정이 없다면 먼저 가입하세요. 무료 요금제에는 결제 정보가 필요 없습니다. CLI는 앱 키와 비밀값을 <code>.env</code>에 기록하고 모든 <code>nest start</code> 스크립트(<code>start</code>, <code>start:dev</code>, <code>start:debug</code>)가 이 파일을 읽도록 설정합니다. 다음 실행부터 요청, 백그라운드 작업, 오류, 분산 추적 데이터가 보고됩니다. 나중에 연결하거나 터미널이 없거나 <code>--skip-install</code>로 실행해 안내가 나오지 않았다면 프로젝트에서 <code>npx @nestjs/observe link</code>를 실행하세요. <a href="#/observability/sdk#linking-from-the-terminal">터미널에서 연결하기</a>를 참고하세요.</p>
<p>공식 NestJS 에이전트 스킬을 설치할 <a href="#/first-steps#coding-agents">코딩 에이전트</a>도 선택합니다. 기본값은 전체입니다. 코딩 에이전트 항목을 참고하세요.</p>
<p>스크립트나 코딩 에이전트의 셸에서 현재 폴더에 프로젝트를 만들려면 다음 명령을 실행하세요.</p>
<pre data-lang="bash"><code>$ npx @nestjs/cli new . --skip-git --package-manager npm</code></pre>
<p>대화형 터미널이 없으면 질문 없이 ESM, Observe, Codex와 Cursor 및 Claude Code용 에이전트 스킬이 기본으로 설정됩니다.</p>
<blockquote>
<p>참고 — 새 프로젝트는 TypeScript의 <a href="https://www.typescriptlang.org/tsconfig#strict">strict</a> 모드가 기본으로 활성화됩니다. 끄려면 생성된 <code>tsconfig.json</code>에서 <code>"strict": false</code>로 설정하세요.</p>
</blockquote>
<p>CLI는 <code>project-name</code> 디렉터리를 만들고 의존성을 설치한 뒤 기본 파일을 생성하고 <code>src/</code> 디렉터리에 핵심 파일을 배치합니다.</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">app.controller.spec.ts</div>
<div class="item">app.controller.ts</div>
<div class="item">app.module.ts</div>
<div class="item">app.service.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<p>다음 표에서 각 파일의 역할을 확인하세요.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>app.controller.ts</code></td>
<td>경로가 하나인 기본 컨트롤러입니다.</td>
</tr>
<tr>
<td><code>app.controller.spec.ts</code></td>
<td>컨트롤러의 단위 테스트입니다.</td>
</tr>
<tr>
<td><code>app.module.ts</code></td>
<td>애플리케이션의 루트 모듈입니다.</td>
</tr>
<tr>
<td><code>app.service.ts</code></td>
<td>메서드가 하나인 기본 서비스입니다.</td>
</tr>
<tr>
<td><code>main.ts</code></td>
<td>앱의 진입점입니다. <code>NestFactory</code>로 Nest 애플리케이션 인스턴스를 만듭니다.</td>
</tr>
</tbody></table>
<p><code>main.ts</code> 파일에는 애플리케이션을 초기화하고 실행하는 비동기 함수가 있습니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Nest 애플리케이션 인스턴스를 만들 때는 <code>@nestjs/core</code>에서 제공하는 <code>NestFactory</code>의 메서드를 사용합니다. <code>create()</code>는 <code>INestApplication</code> 인터페이스를 구현한 애플리케이션 객체를 반환합니다. 이 객체의 메서드는 다음 장들에서 설명합니다. 위 <code>main.ts</code> 예제에서는 HTTP 리스너를 시작하고 요청을 기다립니다.</p>
<p>Nest CLI가 만드는 프로젝트 구조는 모듈마다 별도의 디렉터리를 두는 관례를 따르도록 유도합니다.</p>
<blockquote>
<p>참고 — 기본적으로 앱 생성 중 오류가 발생하면 프로세스가 종료 코드 <code>1</code>로 끝납니다. 대신 예외가 발생하도록 하려면 NestFactory.create(AppModule, { <code>abortOnError</code>: false })처럼 <code>abortOnError</code> 옵션을 끄세요.</p>
</blockquote>
<h2 id="platform">플랫폼</h2>
<p>Nest는 특정 플랫폼에 의존하지 않도록 설계되었습니다. 따라서 여러 종류의 애플리케이션에서 같은 로직을 재사용할 수 있습니다. 어댑터를 만들면 어떤 Node.js HTTP 프레임워크와도 함께 사용할 수 있습니다. 기본 지원 플랫폼은 <a href="https://expressjs.com/">Express</a>, <a href="https://www.fastify.io">Fastify</a>, Node.js에 내장된 <a href="https://nodejs.org/api/http.html">node:http</a>입니다. <a href="#/http/performance">HTTP 어댑터</a> 문서를 참고해 적합한 플랫폼을 선택하세요.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>platform-express</code></td>
<td><a href="https://expressjs.com/">Express</a>는 널리 알려진 간결한 Node.js 웹 프레임워크입니다. 실무에서 검증됐고 커뮤니티 자료가 풍부합니다. Nest가 기본으로 <code>@nestjs/platform-express</code>를 사용하므로 추가 설정이 필요 없습니다.</td>
</tr>
<tr>
<td><code>platform-fastify</code></td>
<td><a href="https://www.fastify.io/">Fastify</a>는 오버헤드가 작고 효율성과 속도에 중점을 둔 고성능 프레임워크입니다. 사용법은 <a href="#/http/performance#fastify-adapter">Fastify 어댑터</a>를 참고하세요.</td>
</tr>
<tr>
<td><code>platform-node</code></td>
<td><code>NodeAdapter</code>는 Node.js의 <code>node:http</code> 위에서 Nest를 직접 실행하며 세 가지 중 가장 빠릅니다. 요청과 응답 객체가 Express 방식의 헬퍼를 제공해 대부분의 Express 미들웨어가 작동합니다. 공식 문서는 v12.3부터 이 어댑터를 권장하며 v13에서 기본값이 될 예정이라고 설명합니다. 자세한 내용은 <a href="#/http/performance#node-adapter">Node 어댑터</a>를 참고하세요.</td>
</tr>
</tbody></table>
<p>각 플랫폼은 각각 <code>NestExpressApplication</code>, <code>NestFastifyApplication</code>, <code>NestNodeApplication</code> 인터페이스를 제공합니다.</p>
<p>v12.6부터 <code>NestFactory.create()</code>에 어댑터 인스턴스를 전달하면 <code>app</code>의 타입을 자동으로 추론해 해당 플랫폼 전용 메서드를 사용할 수 있습니다. 어댑터를 지정하지 않으면 Express에서 실행됩니다. 다음 예제처럼 타입을 명시하면 <code>app</code>에서 Express 메서드를 쓸 수 있습니다. 기반 플랫폼 API를 직접 사용하지 않는다면 타입을 지정할 필요가 없습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);</code></pre>
<h3 id="using-the-node-adapter">Node 어댑터 사용하기</h3>
<p>v12.3부터 새 앱에는 Node 어댑터를 권장합니다. 아직 기본값이 아니므로 패키지를 설치하세요.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-node</code></pre>
<p><code>main.ts</code>에서 <code>NodeAdapter</code> 인스턴스를 <code>NestFactory.create()</code>에 전달합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NodeAdapter } from '@nestjs/platform-node';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // A NestNodeApplication, inferred from the adapter
  const app = await NestFactory.create(AppModule, new NodeAdapter());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { NodeAdapter } from '@nestjs/platform-node';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>컨트롤러, 프로바이더, 대부분의 Express 미들웨어는 수정 없이 작동합니다. Express와 달라지는 부분은 <a href="#/http/performance#node-adapter">Node 어댑터</a> 항목을 참고하세요.</p>
<p>CLI가 만든 엔드 투 엔드 테스트(<code>test/app.e2e-spec.ts</code>)는 자체 앱을 생성합니다. 어댑터를 생략하면 Express로 실행됩니다. 실제 앱과 같은 어댑터에서 테스트하려면 <code>createNestApplication()</code>에도 <code>new NodeAdapter()</code>를 전달하세요.</p>
<h2 id="running-the-application">애플리케이션 실행</h2>
<p>설치가 완료되면 다음 명령으로 애플리케이션을 시작하고 HTTP 요청을 받습니다.</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<blockquote>
<p>참고 — 개발 빌드 속도를 높이려면 <code>npm run start -- -b swc</code>처럼 시작 스크립트에 <code>-b swc</code> 플래그를 전달해 <a href="#/recipes/swc">SWC 빌더</a>를 사용하세요.</p>
</blockquote>
<p>이 명령은 <code>src/main.ts</code>에 정의된 포트에서 HTTP 서버를 시작합니다. <code>PORT</code> 환경 변수를 설정하지 않으면 <code>3000</code>번을 사용합니다. 브라우저에서 <code>http://localhost:3000/</code>을 열면 <code>Hello World!</code> 메시지가 표시됩니다.</p>
<p>파일 변경을 자동으로 감지하려면 다음 명령으로 시작하세요.</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>파일이 바뀔 때마다 다시 컴파일하고 서버를 재시작합니다.</p>
<h2 id="linting-and-formatting">린트와 코드 포맷팅</h2>
<p><a href="#/cli/overview">Nest CLI</a>는 프로젝트가 커져도 안정적으로 쓸 수 있는 개발 환경을 만드는 것이 목표입니다. 생성되는 TypeScript 프로젝트에는 빠르게 개발을 시작할 수 있도록 린터 <a href="https://oxc.rs/docs/guide/usage/linter.html">oxlint</a>와 포매터 <a href="https://prettier.io/">Prettier</a>가 설치되어 있습니다.</p>
<blockquote>
<p>참고 — 포매터와 린터의 차이가 궁금하다면 Prettier의 비교 설명을 참고하세요. <a href="https://prettier.io/docs/en/comparison.html">↗ comparison</a></p>
</blockquote>
<p>지속적 통합이나 Git 훅처럼 IDE를 사용하지 않는 환경을 위해 <a href="https://www.npmjs.com/package/oxlint">oxlint</a>와 <a href="https://www.npmjs.com/package/prettier">prettier</a>를 실행하는 <code>npm</code> 스크립트도 제공합니다.</p>
<pre data-lang="bash"><code># Lint with oxlint
$ npm run lint

# Format with prettier
$ npm run format</code></pre>
<h2 id="coding-agents">코딩 에이전트</h2>
<p><code>nest new</code>로 생성한 프로젝트에는 Codex, Cursor, Claude Code 같은 코딩 에이전트를 위한 설정이 포함됩니다. <code>AGENTS.md</code>가 프로젝트와 문서를 안내하고, 공식 NestJS 에이전트 스킬이 프로젝트 시작, 기능 추가, 인증과 인가, 데이터, 테스트, 프로덕션 운영을 다룹니다. 최신 API와 테스트만으로 발견하기 힘든 오류도 설명합니다. 에이전트는 작업에 맞는 스킬을 자동으로 불러옵니다. 모든 장을 색인한 <a href="https://docs.nestjs.com/llms.txt">llms.txt</a>를 통해 마크다운 문서도 읽을 수 있습니다. <a href="https://github.com/nestjs/agent-skills">↗ NestJS agent skills</a> <a href="https://agentskills.io">↗ Agent Skills</a></p>
<p>기본적으로 <code>nest new</code>는 Codex, Cursor, Claude Code용 스킬을 <code>.agents/skills</code>와 <code>.claude/skills</code>에 추가합니다. <code>--skills cursor</code> 또는 <code>--skills claude,agents</code>처럼 <code>--skills</code>로 대상을 지정하세요. 설치를 생략하려면 <code>--skip-skills</code>를 전달합니다. <code>new</code> 명령 옵션을 참고하세요. <a href="#/cli/usages#nest-new">↗ the new command's options</a></p>
<p>에이전트가 <code>nest new</code>를 실행하면 대화형 응답이 없어 기본값이 적용됩니다. <a href="#/observability/overview">NestJS Observe</a>는 설정되지만 연결 전에는 아무것도 전송하지 않습니다. CLI 출력과 생성된 <code>AGENTS.md</code>는 에이전트에게 <code>npx @nestjs/observe link</code> 실행 방법을 사용자에게 안내하도록 요청합니다. 브라우저에서 코드를 승인하면 연결됩니다. Observe가 필요 없다면 <code>--no-observe</code>를 지정하세요.</p>
<p>기존 프로젝트에 스킬을 추가하거나 최신 버전으로 갱신하려면 다음 명령을 실행하세요.</p>
<pre data-lang="bash"><code>$ npx @nestjs/skills@latest add</code></pre>
<p>이 명령은 Codex와 Cursor가 읽는 <code>.agents/skills</code>에 스킬을 복사합니다. Claude Code의 <code>.claude/skills</code>에 복사하려면 <code>--agent claude</code>, 두 곳 모두에는 <code>--agent all</code>, 컴퓨터의 모든 프로젝트에 설치하려면 <code>--global</code>을 사용하세요. Claude Code에서는 플러그인으로도 이용 가능합니다.</p>
<pre data-lang="bash"><code>$ claude plugin marketplace add nestjs/agent-skills
$ claude plugin install nestjs@nestjs</code></pre>
<h2 id="adding-features">기능 추가하기</h2>
<p>로그인, 데이터베이스, 백그라운드 작업, 이메일, 파일 저장소 등 대부분의 기능은 공식 패키지로 제공됩니다. npm으로 설치한 뒤 해당 모듈을 가져오세요. <a href="#/faq/batteries-included">기능별 공식 패키지</a>에서 용도에 맞는 패키지를 찾을 수 있으며, 실전 튜토리얼에서는 이 패키지들로 앱을 단계별로 완성합니다. <a href="#/tutorials/overview">↗ tutorials</a></p>
`,
  en: `<p>This set of articles covers the <strong>core fundamentals</strong> of Nest. To introduce the essential building blocks of a Nest application, we'll build a basic CRUD application whose features cover a lot of ground at an introductory level.</p>
<h2 id="language">Language</h2>
<p>Nest is written in <a href="https://www.typescriptlang.org/">TypeScript</a> and runs on <a href="https://nodejs.org/en/">Node.js</a>, and it supports both TypeScript and plain JavaScript. Because Nest relies on the latest language features, using it with plain JavaScript requires <a href="https://babeljs.io/">Babel</a>.</p>
<p>Most examples in this documentation use TypeScript, but you can <strong>switch any code snippet</strong> to plain JavaScript syntax with the language toggle in the upper-right corner of the snippet.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p>Make sure that <a href="https://nodejs.org">Node.js</a> is installed on your operating system. Running a Nest application requires <strong>v20.19 or later</strong> (or <strong>v22.12+</strong> on the 22.x line). The Nest CLI's generators (such as <code>nest new</code> and <code>nest generate</code>) require <strong>v22.22.3+, v24.15+, or v26+</strong>. We recommend the latest active LTS release, which satisfies both requirements.</p>
<h2 id="setup">Setup</h2>
<p>The quickest way to set up a new project is with the <a href="#/cli/overview">Nest CLI</a>. With <a href="https://www.npmjs.com/">npm</a> installed, run the following commands in your terminal:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new project-name</code></pre>
<p>The CLI asks which module system to use: ESM (the default), which uses Vitest as the test runner, or CommonJS, which uses Jest. Pass <code>--type esm</code> or <code>--type cjs</code> to choose without being asked.</p>
<p>It also asks whether to set up <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a>, the official observability platform for Nest. If you answer yes, the generated project includes the <code>@nestjs/observe</code> SDK, already wired into <code>AppModule</code> and <code>NestFactory.create()</code>. In an interactive terminal, the prompt defaults to yes; without one, such as in CI or a coding agent's shell, it is skipped and Observe is added, sending nothing until you link the project. Pass <code>--observe</code> or <code>--no-observe</code> to skip the prompt either way. See the <a href="#/observability/overview">Observability</a> chapter for what Observe covers.</p>
<p>If you set up Observe, the CLI then offers to link the new project to it, once the dependencies are installed. Accepting prints a code to approve at <a href="https://www.observe.nestjs.com/link" title="Link a project to NestJS Observe">observe.nestjs.com/link</a> (signing up first if you don't have an account; the free plan needs no payment details), and the CLI then writes the app key and secret into <code>.env</code> and makes every <code>nest start</code> script (<code>start</code>, <code>start:dev</code>, and <code>start:debug</code>) load it. Requests, background jobs, errors, and distributed traces start reporting the next time you start the application. To link later, or when the CLI doesn't offer it (without a terminal, or with <code>--skip-install</code>), run <code>npx @nestjs/observe link</code> in the project directory - see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>.</p>
<p>It also asks which coding agents should get the official NestJS agent skills (all of them by default). See <a href="#/first-steps#coding-agents">Coding agents</a>.</p>
<p>To create the project in the current folder instead, from a script or a coding agent's shell, run:</p>
<pre data-lang="bash"><code>$ npx @nestjs/cli new . --skip-git --package-manager npm</code></pre>
<p>Without a terminal, the CLI asks nothing and uses the defaults described above: ESM, Observe, and the agent skills for Codex, Cursor and Claude Code.</p>
<blockquote>
<p><strong>Hint</strong> New projects are generated with TypeScript's <a href="https://www.typescriptlang.org/tsconfig#strict">strict</a> mode enabled. To opt out, set <code>"strict": false</code> in the generated <code>tsconfig.json</code>.</p>
</blockquote>
<p>The CLI creates a <code>project-name</code> directory, installs the dependencies, generates a few boilerplate files, and populates a <code>src/</code> directory with several core files.</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">app.controller.spec.ts</div>
<div class="item">app.controller.ts</div>
<div class="item">app.module.ts</div>
<div class="item">app.service.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<p>The following table describes these core files:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>app.controller.ts</code></td>
<td>A basic controller with a single route.</td>
</tr>
<tr>
<td><code>app.controller.spec.ts</code></td>
<td>The unit tests for the controller.</td>
</tr>
<tr>
<td><code>app.module.ts</code></td>
<td>The root module of the application.</td>
</tr>
<tr>
<td><code>app.service.ts</code></td>
<td>A basic service with a single method.</td>
</tr>
<tr>
<td><code>main.ts</code></td>
<td>The entry file of the application. It uses <code>NestFactory</code> to create a Nest application instance.</td>
</tr>
</tbody></table>
<p>The <code>main.ts</code> file contains an async function that <strong>bootstraps</strong> the application:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>To create a Nest application instance, use <code>NestFactory</code> from <code>@nestjs/core</code>, which exposes a few methods for this purpose. The <code>create()</code> method returns an application object that implements the <code>INestApplication</code> interface. The methods of this object are described in the following chapters. In the <code>main.ts</code> example above, the application starts an HTTP listener and waits for inbound HTTP requests.</p>
<p>The project structure generated by the Nest CLI encourages the convention of keeping each module in its own dedicated directory.</p>
<blockquote>
<p><strong>Hint</strong> By default, if an error occurs while the application is being created, the process exits with code <code>1</code>. To have the error thrown instead, disable the <code>abortOnError</code> option (e.g., <code>NestFactory.create(AppModule, { abortOnError: false })</code>).</p>
</blockquote>
<h2 id="platform">Platform</h2>
<p>Nest is designed to be platform-agnostic. Platform independence lets you create reusable logical parts that can be used across several different types of applications. Nest can work with any Node.js HTTP framework once an adapter is created for it. Three HTTP platforms are supported out of the box: <a href="https://expressjs.com/">Express</a>, <a href="https://www.fastify.io">Fastify</a>, and the <a href="https://nodejs.org/api/http.html"><code>node:http</code></a> module built into Node.js. Choose the one that best suits your needs (see <a href="#/http/performance">HTTP adapters</a>).</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>platform-express</code></td>
<td><a href="https://expressjs.com/">Express</a> is a well-known, minimalist web framework for Node.js. It is a battle-tested, production-ready library with extensive community resources. Nest uses the <code>@nestjs/platform-express</code> package by default, so no setup is required.</td>
</tr>
<tr>
<td><code>platform-fastify</code></td>
<td><a href="https://www.fastify.io/">Fastify</a> is a high-performance, low-overhead framework focused on efficiency and speed. To learn how to use it, see <a href="#/http/performance#fastify-adapter">Fastify adapter</a>.</td>
</tr>
<tr>
<td><code>platform-node</code></td>
<td>The <code>NodeAdapter</code> runs Nest directly on the <code>node:http</code> module of Node.js, and is the fastest of the three. Its request and response objects come with the Express-style helpers, so most Express middleware works with it. We recommend it starting with v12.3, and it will become the default in v13. To learn how to use it, see <a href="#/http/performance#node-adapter">Node adapter</a>.</td>
</tr>
</tbody></table>
<p>Each platform exposes its own application interface: <code>NestExpressApplication</code>, <code>NestFastifyApplication</code>, and <code>NestNodeApplication</code>, respectively.</p>
<p>Starting with v12.6, when you pass an adapter instance to the <code>NestFactory.create()</code> method, the type of the <code>app</code> object is inferred from it, so it exposes the methods that are available only on that platform. Without an adapter, Nest runs on Express, and the <code>app</code> object exposes the Express methods once you pass a type, as in the example below. You don't <strong>need</strong> to specify a type <strong>unless</strong> you want to access the underlying platform API.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);</code></pre>
<h3 id="using-the-node-adapter">Using the Node adapter</h3>
<p>Starting with v12.3, we recommend running new applications on the Node adapter. It is not the default yet, so install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-node</code></pre>
<p>Then pass a <code>NodeAdapter</code> instance to <code>NestFactory.create()</code> in the <code>main.ts</code> file:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NodeAdapter } from '@nestjs/platform-node';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // A NestNodeApplication, inferred from the adapter
  const app = await NestFactory.create(AppModule, new NodeAdapter());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { NodeAdapter } from '@nestjs/platform-node';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Nothing else in the application changes: controllers, providers, and most Express middleware work as they are. See <a href="#/http/performance#node-adapter">Node adapter</a> for the few places where it differs from Express.</p>
<p>The end-to-end test that the CLI generated (<code>test/app.e2e-spec.ts</code>) creates its own application, which runs on Express unless you pass an adapter. Pass <code>new NodeAdapter()</code> to its <code>createNestApplication()</code> call as well, so that the test runs on the same adapter as the application.</p>
<h2 id="running-the-application">Running the application</h2>
<p>Once the installation is complete, run the following command to start the application and listen for inbound HTTP requests:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<blockquote>
<p><strong>Hint</strong> To speed up development builds, use the <a href="#/recipes/swc">SWC builder</a> by passing the <code>-b swc</code> flag to the <code>start</code> script: <code>npm run start -- -b swc</code>.</p>
</blockquote>
<p>This command starts the HTTP server on the port defined in the <code>src/main.ts</code> file (<code>3000</code>, unless the <code>PORT</code> environment variable is set). Once the application is running, open your browser and navigate to <code>http://localhost:3000/</code>. You should see the <code>Hello World!</code> message.</p>
<p>To watch your files for changes, start the application with the following command instead:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>This command watches your files and, whenever they change, recompiles and restarts the server.</p>
<h2 id="linting-and-formatting">Linting and formatting</h2>
<p>The <a href="#/cli/overview">Nest CLI</a> aims to scaffold a reliable development workflow that scales. For a fast default workflow, generated TypeScript projects come with a code <strong>linter</strong> and a <strong>formatter</strong> preinstalled: <a href="https://oxc.rs/docs/guide/usage/linter.html">oxlint</a> and <a href="https://prettier.io/">Prettier</a>, respectively.</p>
<blockquote>
<p><strong>Hint</strong> Not sure how formatters and linters differ? See Prettier's <a href="https://prettier.io/docs/en/comparison.html">comparison</a>.</p>
</blockquote>
<p>For headless environments where an IDE is not involved (continuous integration, Git hooks, etc.), the project includes ready-to-use <code>npm</code> scripts that run <a href="https://www.npmjs.com/package/oxlint"><code>oxlint</code></a> and <a href="https://www.npmjs.com/package/prettier"><code>prettier</code></a>:</p>
<pre data-lang="bash"><code># Lint with oxlint
$ npm run lint

# Format with prettier
$ npm run format</code></pre>
<h2 id="coding-agents">Coding agents</h2>
<p>Projects generated by <code>nest new</code> are set up for coding agents such as Codex, Cursor and Claude Code. They include an <code>AGENTS.md</code> file, which tells agents about the project and points them to this documentation, and the official <a href="https://github.com/nestjs/agent-skills">NestJS agent skills</a>. These <a href="https://agentskills.io">Agent Skills</a> cover starting a project, adding features, authentication and authorization, data, testing and production, with the current APIs and the mistakes that still pass tests. An agent loads a skill on its own when the task matches it. Agents can also read this documentation as markdown: <a href="https://docs.nestjs.com/llms.txt">llms.txt</a> indexes every chapter.</p>
<p>By default, <code>nest new</code> adds the skills to <code>.agents/skills</code> and <code>.claude/skills</code>, for Codex, Cursor and Claude Code. To choose the agents, pass <code>--skills</code> (for example, <code>--skills cursor</code> or <code>--skills claude,agents</code>), or pass <code>--skip-skills</code> to leave the skills out. See <a href="#/cli/usages#nest-new">the <code>new</code> command's options</a>.</p>
<p>When an agent runs <code>nest new</code>, nobody answers the prompts, so the project gets the defaults: <a href="#/observability/overview">NestJS Observe</a> is set up but not linked, and sends nothing until it is. The CLI's output and the generated <code>AGENTS.md</code> ask the agent to tell you to run <code>npx @nestjs/observe link</code>, which links the project once you approve a code in the browser. Pass <code>--no-observe</code> to leave Observe out.</p>
<p>To add the skills to an existing project, or to update them to the latest version, run:</p>
<pre data-lang="bash"><code>$ npx @nestjs/skills@latest add</code></pre>
<p>This copies the skills into <code>.agents/skills</code>, which Codex and Cursor read. Pass <code>--agent claude</code> to copy them into <code>.claude/skills</code> for Claude Code, <code>--agent all</code> for both, or <code>--global</code> to install them for every project on your machine. In Claude Code, the skills are also available as a plugin:</p>
<pre data-lang="bash"><code>$ claude plugin marketplace add nestjs/agent-skills
$ claude plugin install nestjs@nestjs</code></pre>
<h2 id="adding-features">Adding features</h2>
<p>Sign-in, a database, background jobs, email, file storage and most other features come from first-party packages: install one with npm and import its module. <a href="#/faq/batteries-included">Batteries included</a> lists the package for each need, and the <a href="#/tutorials/overview">tutorials</a> build complete applications with them, one step at a time.</p>
`
})
