registerDocument("/cli/usages", {
  ko: `<h2 id="nest-new">새로운 Nest</h2>
<p>새로운 (표준 모드) Nest 프로젝트 또는 <code>--minimal</code>과 함께 하나의 파일 프로젝트. <a href="#/cli/usages#one-file-projects">↗ one-file project</a></p>
<pre data-lang="bash"><code>$ nest new &lt;name&gt; [options]
$ nest n &lt;name&gt; [options]</code></pre>
<h3 id="description">설명</h3>
<p>새로운 Nest 프로젝트를 만들고 초기화합니다. 이 명령은 옵션으로 전달하지 않는 모든 정보를 위해 프롬프트합니다. 프로젝트 이름, 패키지 관리자, 모듈 시스템 (ESM 또는 CommonJS), <a href="#/observability/overview">NestJS Observe</a>를 설정하는지 여부, 코딩 에이전트는 NestJS 에이전트 기술을 얻을. 모든 질문은 답변을 할 수 있는 옵션이 있습니다. <a href="#/first-steps#coding-agents">↗ NestJS agent skills</a></p>
<blockquote>
<p><strong>Hint</strong> 명령은 stdin 또는 stdout이 터미널이 아닌 경우, <code>CI</code> 환경 변수가 설정될 때 또는 <code>--no-interactive</code>를 통과할 때 (통합적인 것을 보이는 맨끝을 위해, 코딩 대리인과 같은 아무도 대답할 필요가 없습니다). 이때 옵션에 대답하지 않았다면, <code>nest-app</code>, CLI(또는 npm), ESM, Observe set up (프로젝트를 연결할 때까지 아무것도 보내지 않습니다), Codex, Cursor 및 Claude Code의 에이전트 기술에 대한 모든 질문에 대한 기본을 사용합니다. 그것은 예를 들어 <code>Not prompting, so @nestjs/observe is set up (it sends nothing until you run npx @nestjs/observe link). Pass --no-observe to skip it.</code>에 사용되는 각 기본을 인쇄합니다.</p>
</blockquote>
<blockquote>
<p><strong>ESM</strong> 비계를 선택하면 테스트에 대한 Vitest를 사용하는 ESM-First 프로젝트가 있습니다. <strong>CommonJS</strong> 비계를 선택하면 Jest를 사용하는 전통적인 레이아웃을 선택합니다. 두 변형은 linting에 대한 oxlint를 사용합니다.</p>
</blockquote>
<p>명령 :</p>
<ul>
<li>주어진 <code>&lt;name&gt;</code> 폴더를 만들거나, <code>nest new .</code>로 현재 폴더를 사용합니다. 이미 파일이 있는 폴더에서, 프로젝트는 혼자 남아 있지 않습니다, 기존 <code>README.md</code> 및 <code>.gitignore</code>는 유지되고, 다른 파일이 과잉될 경우, 명령은 그(것)들을 나열하고 아무것도 쓰기 전에 중지합니다. 기존의 git 저장소는 그대로 유지됩니다.</li>
<li>구성 파일로 폴더를 Populates</li>
<li>소스 코드 (<code>/src</code>) 및 종료 테스트 (<code>/test</code>, <code>--skip-tests</code> 또는 <code>--minimal</code>를 통과하지 않는 한)에 대한 하위 폴더를 만듭니다.</li>
<li>응용 구성 요소 및 테스트를 위한 기본 파일로 하위 폴더를 Populates</li>
<li>Observe가 설정된 경우, 지정된 조건을 한 번에 프로젝트에 연결하도록 제안한다. (통합 터미널에서만). <code>npx @nestjs/observe link</code>을 실행, 이는 앱 키와 비밀을 <code>.env</code>로 작성 - 터미널에서 링크 참조. 터미널 없이, 대신 명령을 인쇄하고, 코딩 에이전트를 묻고, 실행할 것을 알려줍니다. <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a></li>
</ul>
<h3 id="arguments">인수</h3>
<table>
<thead>
<tr>
<th>인수</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;name&gt;</code></td>
<td>새로운 프로젝트의 이름</td>
</tr>
</tbody></table>
<h3 id="options">옵션</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>--directory [directory]</code></td>
<td>대상 디렉터리.</td>
</tr>
<tr>
<td><code>--dry-run</code></td>
<td>filesystem을 변경하지 않고, 만들 수있는 변경 사항을보고.<br/>별명으로 설명합니다: <code>-d</code>.</td>
</tr>
<tr>
<td><code>--skip-git</code></td>
<td>git 저장소 초기화를 건너뛰기.<br/>별명으로 설명합니다: <code>-g</code>.</td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>제품 소개<br/>별명으로 설명합니다: <code>-s</code>.</td>
</tr>
<tr>
<td><code>--skip-tests</code></td>
<td>테스트없이 프로젝트를 작성하십시오. spec 또는 e2e 파일, Vitest 또는 Jest 구성, 테스트 스크립트 또는 테스트 의존성. <code>--minimal</code>과는 달리, 모듈, 컨트롤러 및 서비스 파일을 유지합니다.<br/>별명으로 설명합니다: <code>-t</code>.</td>
</tr>
<tr>
<td><code>--package-manager [package-manager]</code></td>
<td>패키지 관리자를 사용하여: <code>npm</code>, <code>yarn</code>, <code>pnpm</code>, <code>bun</code>. 패키지 관리자는 전 세계적으로 설치해야 합니다.<br/>별명으로 설명합니다: <code>-p</code>.</td>
</tr>
<tr>
<td><code>--language [language]</code></td>
<td>프로그래밍 언어: <code>TS</code> (기본값) 또는 <code>JS</code>. 값은 case-insensitive이며 <code>typescript</code> / <code>javascript</code>도 허용됩니다.<br/>별명으로 설명합니다: <code>-l</code>.</td>
</tr>
<tr>
<td><code>--type [type]</code></td>
<td>모듈 시스템: <code>esm</code> (기본적으로, 테스트 Vitest) 또는 <code>cjs</code> (Jest로 테스트). <code>--minimal</code>는 ESM 만, 그래서 <code>--minimal --type cjs</code>는 거부.</td>
</tr>
<tr>
<td><code>--collection [collectionName]</code></td>
<td>Schematics 컬렉션을 사용. schematic을 포함하는 설치 된 npm 패키지의 패키지 이름을 전달합니다.<br/>별명으로 설명합니다: <code>-c</code>.</td>
</tr>
<tr>
<td><code>--strict</code></td>
<td>TypeScript의 <code>strict</code> 모드(<code>strictPropertyInitialization</code> 비활성화)를 생성한 <code>tsconfig.json</code>로 활성화합니다. 기본적으로 활성화되어, 프로젝트 생성 후 <code>"strict": false</code>를 <code>tsconfig.json</code>에서 설정할 수 없습니다.</td>
</tr>
<tr>
<td><code>--format</code></td>
<td>Prettier를 사용하여 생성된 파일 형식.</td>
</tr>
<tr>
<td><code>--observe</code> / <code>--no-observe</code></td>
<td><code>@nestjs/observe</code> SDK를 설정하거나, 실행하지 않고 실행합니다. 대화형 터미널에서 모두 전달됩니다 (예를 표시된 프롬프트 기본값). 새로운 Nest가 프롬프트가 아닙니다 (단말, <code>CI</code> 세트 또는 --무작성 없음), 관찰은 설정되고 프로젝트를 연결 할 때까지 아무것도 보낼 수 없습니다. <code>--no-observe</code>을 건너 건너 뛰기 위해 통과하십시오.</td>
</tr>
<tr>
<td><code>--skills &lt;agents&gt;</code></td>
<td>이 코딩 <code>agents</code>, comma-separated에 대한 공식 NestJS 에이전트 기술을 추가하십시오 : <code>all</code> (<code>.agents/skills</code> 및 <code>.claude/skills</code>, Codex, Cursor 및 Claude 코드), <code>agents</code> (<code>.agents/skills</code>), <code>claude</code> (<code>.claude/skills</code>), <code>cursor</code> (<code>.cursor/skills</code>) 또는 <code>none</code>. 대화형 터미널에서 프롬프트를 실행합니다 (<code>all</code>). <code>nest new</code>가 프롬프트가 없으면 (단말, <code>CI</code> 세트 또는 <code>--no-interactive</code>), <code>all</code>이 사용됩니다. <code>--skip-install</code>로, 기술은 설치되지 않고 설치되는 명령을 인쇄합니다. <a href="https://github.com/nestjs/agent-skills">↗ NestJS agent skills</a></td>
</tr>
<tr>
<td><code>--skip-skills</code></td>
<td>NestJS 에이전트 기술을 추가하지 마십시오. <code>--skills none</code>과 동일합니다.</td>
</tr>
<tr>
<td><code>--no-interactive</code></td>
<td>절대로 프롬프트: 기본으로 플래그의 답변이 없는 모든 질문에 답변(이름 <code>nest-app</code>, CLI 또는 다른 npm, ESM, Observe set up, <code>all</code>)의 에이전트 기술, 그리고 기본적으로 사용. CLI는 또한 stdin과 stdout의 터미널 없이 프롬프트하지 않습니다. 또는 <code>CI</code>가 설정되면, 대화형을 보거나, 코딩 에이전트와 같은 대답할 수 없는 터미널의 이 플래그를 사용합니다.</td>
</tr>
<tr>
<td><code>--minimal</code></td>
<td>코드가 하나의 파일, <code>src/main.ts</code>, 테스트 없음, linter or formatter. 원파일 프로젝트를 참조하십시오. TypeScript 및 ESM 만. <a href="#/cli/usages#one-file-projects">↗ One-file projects</a></td>
</tr>
</tbody></table>
<h3 id="one-file-projects">One-file 프로젝트</h3>
<p><code>nest new &lt;name&gt; --minimal</code>은 작은 프로젝트 또는 첫 번째 버전의 레이아웃없이 실제 Nest 애플리케이션을 생성합니다.</p>
<pre data-lang="bash"><code>src/main.ts      # a service, a controller, a module and the bootstrap call
package.json     # build, start, start:dev and start:prod scripts
tsconfig.json
.gitignore
AGENTS.md</code></pre>
<pre data-lang="typescript"><code>import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

@Injectable()
class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}

@Controller()
class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

@Module({
  controllers: [AppController],
  providers: [AppService],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>npm run start:dev</code>로 실행합니다. TypeScript 컴파일러가 Type to work에 의한 주입용 장식용 메타데이터를 방출하기 때문에 다른 Nest 프로젝트와 같은 CLI를 통해 진행합니다. <code>tsx</code>, <code>appService</code> 위 <code>undefined</code>와 같은 그것을 방출하지 않는 도구에서.</p>
<p>CLI의 기본이 이미이 레이아웃을 설명하고 테스트, 소문, 형식, 또는 README가 없기 때문에 <code>nest-cli.json</code>이 없습니다. 필요한 경우 어떤 것을 추가하십시오.</p>
<p><code>nest generate</code>은 여기서 다른 곳에서 작동합니다. <code>*.module.ts</code> 파일을 등록하지 않고 <code>src/main.ts</code>의 모듈을 사용합니다.</p>
<pre data-lang="bash"><code>$ nest g resource users</code></pre>
<p><code>src/users/</code>를 작성하고 <code>src/main.ts</code>의 imports에 userModule을 추가합니다. Spec 파일은 <code>package.json</code>이 <code>@nestjs/testing</code>을 나열하지 않는 동안 왼쪽으로 나옵니다. 설치하거나 <code>--spec</code>를 전달하여 그들을 얻을 수 있습니다. <code>src/main.ts</code>가 오래 얻을 때, <code>src/app.module.ts</code>에 모듈을 이동하고 그에 저장하고, Nest는 대신 그 일을 생성한다.</p>
<p><code>nest generate</code>은 <code>@Module()</code> 클래스를 찾습니다. <code>NestFactory.create()</code>로 전달된 메타데이터를 <code>AppModule</code>로 교체하면 (Matdata에서 루트 모듈 참조), 여전히 파일을 작성하지만, 모듈을 발견하지 않은 경고는 아무것도 기록합니다. <a href="#/modules#root-module-from-metadata">↗ 메타데이터로 루트 모듈 구성하기</a></p>
<p><code>nest new</code>의 다른 옵션은 이러한 차이점과 함께 적용됩니다.</p>
<ul>
<li><code>--language js</code>은 거부됩니다. JavaScript는 Babel과 자체 입력 파일을 사용하여 데코레이터를 실행하므로 프로젝트는 하나의 파일에 머물지 않을 것입니다.</li>
<li>프로젝트는 항상 ESM이며 모듈 시스템에 대해 신속하게 수행되지 않습니다. CommonJS의 경우 표준 프로젝트를 생성합니다.</li>
<li><code>--observe</code> 와이어 SDK <code>src/main.ts</code>. <code>npx @nestjs/observe link</code>는 다음 키 쌍을, 평소처럼 쓰입니다. <code>--observe</code>이 없다면, SDK를 추가하면 <code>link</code>가 <code>main.ts</code> 가져오기 파일에 루트 모듈을 찾습니다 때문에 빠른 시작에서 3개의 편집이 걸립니다. <a href="https://observe.nestjs.com/documentation/sdk#quick-start">↗ three edits in its quick start</a></li>
<li><code>--skip-tests</code>은 건너뛰는 것은 없습니다.</li>
</ul>
<h2 id="nest-generate">Nest 생성</h2>
<p>생성 및/또는 schematic에 따라 파일을 수정합니다.</p>
<pre data-lang="bash"><code>$ nest generate &lt;schematic&gt; &lt;name&gt; [options]
$ nest g &lt;schematic&gt; &lt;name&gt; [options]</code></pre>
<h3 id="arguments-1">인수</h3>
<table>
<thead>
<tr>
<th>인수</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;schematic&gt;</code></td>
<td><code>schematic</code> 또는 <code>collection:schematic</code>를 생성합니다. 아래 테이블을 참조하여 사용할 수 있는 <code>schematic</code>s.</td>
</tr>
<tr>
<td><code>&lt;name&gt;</code></td>
<td>생성된 구성 요소의 이름. omitted 경우, schematic prompts for it. CLI가 프롬프트되지 않을 때 (<code>--no-interactive</code>), 이름은 필요합니다.</td>
</tr>
</tbody></table>
<h3 id="schematics">Schematics</h3>
<table>
<thead>
<tr>
<th>이름</th>
<th>별명</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>app</code></td>
<td></td>
<td>monorepo 내의 새로운 애플리케이션을 생성 (표준 모드 구조를 monorepo로 변환).</td>
</tr>
<tr>
<td><code>library</code></td>
<td><code>lib</code></td>
<td>monorepo 내의 새로운 라이브러리 생성 (표준 모드 구조를 monorepo로 변환).</td>
</tr>
<tr>
<td><code>class</code></td>
<td><code>cl</code></td>
<td>새로운 클래스를 생성.</td>
</tr>
<tr>
<td><code>controller</code></td>
<td><code>co</code></td>
<td>컨트롤러 선언을 생성한다.</td>
</tr>
<tr>
<td><code>decorator</code></td>
<td><code>d</code></td>
<td>사용자 정의 데코레이터를 생성. v12의로, 생성 된 데코레이터는 <code>Reflector.createDecorator()</code> 양식을 사용합니다.</td>
</tr>
<tr>
<td><code>filter</code></td>
<td><code>f</code></td>
<td>필터 선언을 생성한다.</td>
</tr>
<tr>
<td><code>gateway</code></td>
<td><code>ga</code></td>
<td>게이트웨이 선언을 생성한다.</td>
</tr>
<tr>
<td><code>guard</code></td>
<td><code>gu</code></td>
<td>보안 선언을 생성한다.</td>
</tr>
<tr>
<td><code>interface</code></td>
<td><code>itf</code></td>
<td>인터페이스를 생성한다.</td>
</tr>
<tr>
<td><code>interceptor</code></td>
<td><code>itc</code></td>
<td>상호명 : (주)디지털</td>
</tr>
<tr>
<td><code>middleware</code></td>
<td><code>mi</code></td>
<td>중간체 선언을 생성한다.</td>
</tr>
<tr>
<td><code>module</code></td>
<td><code>mo</code></td>
<td>모듈 선언을 생성한다.</td>
</tr>
<tr>
<td><code>pipe</code></td>
<td><code>pi</code></td>
<td>파이프 선언을 생성한다.</td>
</tr>
<tr>
<td><code>provider</code></td>
<td><code>pr</code></td>
<td>프로바이더 선언을 생성하십시오.</td>
</tr>
<tr>
<td><code>resolver</code></td>
<td><code>r</code></td>
<td>해결사 선언을 생성한다.</td>
</tr>
<tr>
<td><code>resource</code></td>
<td><code>res</code></td>
<td>새로운 CRUD 리소스 생성 (TypeScript 전용). CRUD(resource) 생성기를 참조하십시오. <a href="#/recipes/crud-generator">↗ CRUD (resource) generator</a></td>
</tr>
<tr>
<td><code>service</code></td>
<td><code>s</code></td>
<td>서비스 선언을 생성한다.</td>
</tr>
</tbody></table>
<h3 id="options-1">옵션</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>--dry-run</code></td>
<td>filesystem을 변경하지 않고, 만들 수있는 변경 사항을보고.<br/>별명으로 설명합니다: <code>-d</code>.</td>
</tr>
<tr>
<td><code>--project [project]</code></td>
<td>요소가 추가되어야한다는 프로젝트. 단청에서 CLI가 프롬프트가 아닌 경우, 기본 프로젝트가 사용됩니다.<br/>별명으로 설명합니다: <code>-p</code>.</td>
</tr>
<tr>
<td><code>--flat</code></td>
<td>요소에 대한 폴더를 생성하지 마십시오.</td>
</tr>
<tr>
<td><code>--no-flat</code></td>
<td>요소에 대한 폴더를 생성.</td>
</tr>
<tr>
<td><code>--collection [collectionName]</code></td>
<td>Schematics 컬렉션을 사용. schematic을 포함하는 설치 된 npm 패키지의 패키지 이름을 전달합니다.<br/>별명으로 설명합니다: <code>-c</code>.</td>
</tr>
<tr>
<td><code>--spec</code></td>
<td>spec 파일을 생성 (기본값, <code>package.json</code>이 <code>@nestjs/testing</code>를 나열하지 않는 한).</td>
</tr>
<tr>
<td><code>--no-spec</code></td>
<td>spec 파일을 생성하는 Skip.</td>
</tr>
<tr>
<td><code>--spec-file-suffix [suffix]</code></td>
<td>spec 파일을 위한 custom suffix를 사용하십시오.</td>
</tr>
<tr>
<td><code>--skip-import</code></td>
<td>생성된 요소를 가장 가까운 모듈로 가져갈 수 있습니다.</td>
</tr>
<tr>
<td><code>--format</code></td>
<td>Prettier를 사용하여 생성된 파일 형식.</td>
</tr>
<tr>
<td><code>--type &lt;type&gt;</code></td>
<td>(<code>resource</code> 전용) 전송 층 : <code>rest</code>, <code>graphql-code-first</code>, <code>graphql-schema-first</code>, <code>microservice</code> 또는 <code>ws</code>.</td>
</tr>
<tr>
<td><code>--crud [value]</code></td>
<td>(<code>resource</code>만) CRUD 엔트리 포인트 생성 여부 (<code>true</code> 또는 <code>false</code>).</td>
</tr>
<tr>
<td><code>--no-crud</code></td>
<td>(<code>resource</code> 전용) CRUD 항목 포인트없이 <code>resource</code> 생성. <code>--crud false</code>와 동일.</td>
</tr>
<tr>
<td><code>--prefix &lt;prefix&gt;</code></td>
<td>(<code>library</code> 전용) <code>library</code>의 경로 접두사 (기본값 : <code>@app</code>, <code>defaultLibraryPrefix</code> <code>nest-cli.json</code>).</td>
</tr>
<tr>
<td><code>--no-interactive</code></td>
<td>절대로 프롬프트: 옵션에 의해 응답하지 않는 모든 질문에 대한 기본을 사용, 그리고 사용 된 기본을 인쇄 (예를 들어, <code>Not prompting, so using the defaults: --type rest, --crud.</code>). 누락된 <code>&lt;name&gt;</code>는 오류입니다. CLI는 또한 stdin 또는 stdout이 터미널이 아닌 경우 또는 <code>CI</code>가 설정되면 프롬프트가 없습니다. 옵션은 schematics에 전달되므로 자신의 질문 (<code>resource</code>의 사람들과 같은)은 아무도 물어지지 않습니다.</td>
</tr>
</tbody></table>
<h2 id="nest-build">Nest 빌드</h2>
<p>Application 또는 workspace를 출력 폴더에 컴파일합니다.</p>
<p><code>build</code> 명령은 다음과 같이 책임집니다.</p>
<ul>
<li>mapping path (이 경우 경로 별명을 사용) <code>tsconfig-paths</code>을 통해</li>
<li>OpenAPI 데코레이터를 사용하여 DTO를 주석으로 입히기 (<code>@nestjs/swagger</code> CLI 플러그인이 활성화되면)</li>
<li>GraphQL 데코레이터와 DTO를 주석으로 입히기 (<code>@nestjs/graphql</code> CLI 플러그인이 활성화되면)</li>
</ul>
<pre data-lang="bash"><code>$ nest build [name...] [options]</code></pre>
<h3 id="arguments-2">인수</h3>
<table>
<thead>
<tr>
<th>인수</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>[name...]</code></td>
<td>프로젝트의 이름은 빌드합니다. 여러 프로젝트를 구축하기 위해 여러 이름을 통과하십시오. omitted 경우 기본 프로젝트가 내장되어 있습니다.</td>
</tr>
</tbody></table>
<h3 id="options-2">옵션</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>--path [path]</code></td>
<td><code>tsconfig</code> 파일로 경로.<br/>Alias <code>-p</code></td>
</tr>
<tr>
<td><code>--config [path]</code></td>
<td><code>nest-cli</code> 구성 파일 경로.<br/>Alias <code>-c</code></td>
</tr>
<tr>
<td><code>--watch</code></td>
<td>시계 모드에서 실행 (live-reload).<br/><code>tsc</code> 컴파일러를 사용하면 <code>rs</code>를 다시 시작하도록 할 수 있습니다. (<code>manualRestart</code> 옵션이 <code>true</code>로 설정됩니다).<br/>Alias <code>-w</code></td>
</tr>
<tr>
<td><code>--builder [name]</code></td>
<td>컴파일을 위해 컴파일을 하는 Builder (<code>tsc</code>, <code>swc</code>, <code>rspack</code>).<br/>Alias <code>-b</code></td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>webpack 기반 컴파일을 위한 레거시 플래그를 사전 처리합니다. <code>--builder rspack</code> 또는 다른 명시형 빌더를 대신 사용하십시오.</td>
</tr>
<tr>
<td><code>--webpackPath [path]</code></td>
<td>웹팩 구성 파일에 대한 기존의 경로를 정의합니다. 대신 선택한 빌더에 의해 지원되는 구성을 사용하십시오.</td>
</tr>
<tr>
<td><code>--rspackPath [path]</code></td>
<td>Rspack 구성 파일로 경로.</td>
</tr>
<tr>
<td><code>--tsc</code></td>
<td>강제 <code>tsc</code> 컴파일에 대 한 사용.</td>
</tr>
<tr>
<td><code>--watchAssets</code></td>
<td>비-TS 파일 보기 (<code>.graphql</code> 파일과 같은 집합). 자세한 내용은 자산 참조. <a href="#/cli/monorepo#assets">↗ Assets</a></td>
</tr>
<tr>
<td><code>--type-check</code></td>
<td>Enable type 검사 (WC가 사용중인 경우).</td>
</tr>
<tr>
<td><code>--no-type-check</code></td>
<td>(WSC가 사용중인 경우) 유형 검사.</td>
</tr>
<tr>
<td><code>--bundle-dependencies</code></td>
<td>출력으로 <code>node_modules</code>을 묶습니다 (Rspack이 사용됩니다). <code>compilerOptions.bundleDependencies</code>를 덮고 <code>exclude</code> 목록을 유지합니다.</td>
</tr>
<tr>
<td><code>--no-bundle-dependencies</code></td>
<td>출력 중 <code>node_modules</code>를 남겨 (Rspack이 사용중인 경우). <code>compilerOptions.bundleDependencies</code>를 덮습니다.</td>
</tr>
<tr>
<td><code>--emit-declarations</code></td>
<td>SWC 빌더를 사용할 때 Emit 선언 파일 (<code>.d.ts</code>).</td>
</tr>
<tr>
<td><code>--all</code></td>
<td>monorepo에서 모든 프로젝트를 구축하십시오.</td>
</tr>
<tr>
<td><code>--parallel [concurrency]</code></td>
<td>평행한 프로젝트 구축 (<code>--all</code>). concurrency를 제한하는 긍정적인 정수를 통과하거나 무제한 통화의 가치를 높입니다.</td>
</tr>
<tr>
<td><code>--silent</code></td>
<td>Suppress 정보 컴파일러 로그.</td>
</tr>
<tr>
<td><code>--preserveWatchOutput</code></td>
<td>화면을 정리 대신 시계 모드에서 출력을 유지하십시오. (<code>tsc</code> 시계 모드 만)</td>
</tr>
</tbody></table>
<h2 id="nest-start">Nest 시작</h2>
<p>컴파일 및 실행 (또는 작업 공간의 기본 프로젝트).</p>
<pre data-lang="bash"><code>$ nest start [name] [options]</code></pre>
<h3 id="arguments-3">인수</h3>
<table>
<thead>
<tr>
<th>인수</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>[name]</code></td>
<td>실행할 프로젝트의 이름. omitted 경우, 기본 프로젝트가 실행됩니다.</td>
</tr>
</tbody></table>
<h3 id="options-3">옵션</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>--path [path]</code></td>
<td><code>tsconfig</code> 파일로 경로.<br/>Alias <code>-p</code></td>
</tr>
<tr>
<td><code>--config [path]</code></td>
<td><code>nest-cli</code> 구성 파일 경로.<br/>Alias <code>-c</code></td>
</tr>
<tr>
<td><code>--watch</code></td>
<td>시계 모드에서 실행 (live-reload).<br/>Alias <code>-w</code></td>
</tr>
<tr>
<td><code>--builder [name]</code></td>
<td>컴파일을 위해 컴파일을 하는 Builder (<code>tsc</code>, <code>swc</code>, <code>rspack</code>).<br/>Alias <code>-b</code></td>
</tr>
<tr>
<td><code>--preserveWatchOutput</code></td>
<td>화면을 정리 대신 시계 모드에서 출력을 유지하십시오. (<code>tsc</code> 시계 모드 만)</td>
</tr>
<tr>
<td><code>--watchAssets</code></td>
<td>시계 모드 (라이브-리로드)에서 실행, 비-TS 파일을보고 (assets). 자세한 내용은 자산을 참조하십시오. <a href="#/cli/monorepo#assets">↗ Assets</a></td>
</tr>
<tr>
<td><code>--debug [hostport]</code></td>
<td>디버그 모드에서 실행 (<code>--inspect</code> 플래그 포함).<br/>Alias <code>-d</code></td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>webpack 기반 컴파일을 위한 레거시 플래그를 사전 처리합니다. <code>--builder rspack</code> 또는 다른 명시형 빌더를 대신 사용하십시오.</td>
</tr>
<tr>
<td><code>--webpackPath [path]</code></td>
<td>웹팩 구성 파일에 대한 기존의 경로를 정의합니다. 대신 선택한 빌더에 의해 지원되는 구성을 사용하십시오.</td>
</tr>
<tr>
<td><code>--rspackPath [path]</code></td>
<td>Rspack 구성 파일로 경로.</td>
</tr>
<tr>
<td><code>--tsc</code></td>
<td>강제 <code>tsc</code> 컴파일에 대 한 사용.</td>
</tr>
<tr>
<td><code>--type-check</code></td>
<td>Enable type 검사 (WC가 사용중인 경우).</td>
</tr>
<tr>
<td><code>--no-type-check</code></td>
<td>(WSC가 사용중인 경우) 유형 검사.</td>
</tr>
<tr>
<td><code>--bundle-dependencies</code></td>
<td>출력으로 <code>node_modules</code>을 묶습니다 (Rspack이 사용됩니다). <code>compilerOptions.bundleDependencies</code>를 덮고 <code>exclude</code> 목록을 유지합니다.</td>
</tr>
<tr>
<td><code>--no-bundle-dependencies</code></td>
<td>출력 중 <code>node_modules</code>를 남겨 (Rspack이 사용중인 경우). <code>compilerOptions.bundleDependencies</code>를 덮습니다.</td>
</tr>
<tr>
<td><code>--emit-declarations</code></td>
<td>SWC 빌더를 사용할 때 Emit 선언 파일 (<code>.d.ts</code>).</td>
</tr>
<tr>
<td><code>--silent</code></td>
<td>Suppress 정보 컴파일러 로그.</td>
</tr>
<tr>
<td><code>--sourceRoot [sourceRoot]</code></td>
<td>소스 코드의 뿌리 (<code>nest-cli.json</code>에서 <code>sourceRoot</code> 설정을 overrides).</td>
</tr>
<tr>
<td><code>--entryFile [entryFile]</code></td>
<td>실행할 수 있는 입력 파일 (<code>nest-cli.json</code>에서 <code>entryFile</code> 설정을 삭제합니다.</td>
</tr>
<tr>
<td><code>--exec [binary]</code></td>
<td>실행하는 바이너리 (기본: <code>node</code>).<br/>Alias <code>-e</code></td>
</tr>
<tr>
<td><code>--no-shell</code></td>
<td>Shell 내의 자식 프로세스를 스팸을 받지 마십시오 ( Node.js <code>child_process.spawn()</code> 문서를 참조).</td>
</tr>
<tr>
<td><code>--env-file [path]</code></td>
<td>파일에서 환경 변수를로드, 현재의 디렉터리에 상대, 그리고 <code>process.env</code>에 애플리케이션에 노출. 여러 파일을로드 할 수 있는 옵션을 반복합니다. 존재하지 않는 파일은, 통지와 함께 건너 뛰지 않습니다.</td>
</tr>
<tr>
<td><code>-- [key=value]</code></td>
<td>명령줄 인수는 <code>process.argv</code>에서 애플리케이션을 읽을 수 있습니다.</td>
</tr>
</tbody></table>
<h2 id="nest-add">Nest 추가</h2>
<p>schematic을 실행하는 Nest 라이브러리로 패키지 된 라이브러리를 가져옵니다.</p>
<pre data-lang="bash"><code>$ nest add &lt;name&gt; [options]</code></pre>
<h3 id="arguments-4">인수</h3>
<table>
<thead>
<tr>
<th>인수</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;name&gt;</code></td>
<td>도서관의 이름은 가져올 수 있습니다.</td>
</tr>
</tbody></table>
<h3 id="options-4">옵션</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>--dry-run</code></td>
<td>filesystem을 변경하지 않고, 만들 수있는 변경 사항을보고.<br/>별명으로 설명합니다: <code>-d</code>.</td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>제품 소개<br/>별명으로 설명합니다: <code>-s</code>.</td>
</tr>
<tr>
<td><code>--project [project]</code></td>
<td>라이브러리가 추가되어야 하는 프로젝트.<br/>별명으로 설명합니다: <code>-p</code>.</td>
</tr>
</tbody></table>
<h2 id="nest-upgrade">Nest 업그레이드</h2>
<p>최신 NestJS 주요 버전으로 기존 프로젝트를 업그레이드합니다.</p>
<pre data-lang="bash"><code>$ nest upgrade [options]
$ nest update [options]</code></pre>
<h3 id="description-1">설명</h3>
<p>NestJS v11 프로젝트의 뿌리에서 실행, <code>nest upgrade</code>는 v12에 의존성을 업데이트하고 이동의 기계적 부분을 적용합니다:</p>
<ul>
<li>Node.js에서 실행하는 것은 <code>require(esm)</code>이 부족한 것을 릴리즈합니다. (v20.19보다 오래 된 버전 또는 v22.x는 v22.12)보다 오래되었습니다.</li>
<li>모든 인식 <code>@nestjs/*</code> 패키지는 v12 호환 주요 (<code>@nestjs/graphql</code>, <code>@nestjs/apollo</code> 및 <code>@nestjs/mercurius</code> v14로 이동)에, 그리고 어떤 다른 <code>@nestjs/*</code> 패키지를보고 당신이 그것을 스스로 검토 할 수 없습니다</li>
<li>V6에 Bumps TypeScript (V12 CLI 및 schematics에 의해 요구), <code>package.json</code>에서 <code>&gt;=20.19.0</code>에 <code>engines.node</code>을 올리면 낮은 바닥을 선언합니다.</li>
<li><code>nest-cli.json</code> 을 deprecated <code>webpack</code> / <code>webpackConfigPath</code> 옵션과 <code>--builder rspack</code>, 일치 <code>package.json</code> 스크립트를 업데이트</li>
<li><code>graphiql</code>에 GraphQL <code>playground</code> 옵션을 변경하고 <code>subscriptions-transport-ws</code>에서 <code>graphql-ws</code>로 전환하고, 해당 패키지를 교체하십시오.</li>
<li><code>@nats-io/transport-node</code> / <code>@nats-io/nats-core</code>로 레거시 <code>nats</code> 패키지를 교체하고 <code>nats</code> 가져 오기를 다시 작성합니다.</li>
<li><code>validationOptions.libraryOptions</code> 및 범프 Joi에서 v18 (표준 Schema를 구현하는 첫 번째 릴리스)에 라이브러리 별 <code>@nestjs/config</code> 설정을 이동합니다.</li>
<li>V30 (및 <code>@types/jest</code> / <code>ts-jest</code> 일치 해제)에 Jest를 덤불로 잡고 <code>require()</code>는 Node.js v24.9 +에서만 ESM 전용 v12 패키지 만 할 수 있습니다</li>
<li><a href="#/observability/overview">@nestjs/observe</a>을 설치하고 와이어를 설치합니다. <code>--observe</code> 또는 <code>--no-observe</code>를 통과하지 않는 한 프롬프트입니다.</li>
<li>TypeScript 6 또는 ESM 전용 패키지가 더 이상 지원되지 않는 설정에 대한 <code>tsconfig.json</code> 및 <code>tsconfig.build.json</code>를 확인합니다. 레거시 <code>moduleResolution</code> 또는 누락 <code>rootDir</code></li>
<li>여러분의 소스를 스캔하고 변경된 행동에 대한 메모를 인쇄하지만 수명주기 후크 주문, 세련된 파이프 서명 및 구조화된 로깅 파라스와 같은 자동 마이그레이션 할 수 없습니다.</li>
</ul>
<p>업데이트된 종속(<code>--skip-install</code>이 지나지 않는)을 설치하여 명령을 완료하고, 변경된 모든 것을 보고, 경고를 얻고, 왼쪽으로 이동합니다.</p>
<blockquote>
<p><code>nest upgrade</code> 경고는 로컬 <code>@nestjs/cli</code> 의존성을 범합니다. <code>npm i -g @nestjs/cli@latest</code>로 글로벌 설치 CLI를 직접 업데이트하고, CLI를 자체로 발송하기 때문에 업그레이드를 실행하기 전에 수행하십시오.</p>
</blockquote>
<blockquote>
<p>명령을 deliberately 힌트는 ESM, Vitest 또는 oxlint에 프로젝트를 마이그레이션하지 않습니다. 이러한 새로 생성된 v12 프로젝트에 대한 기본 사항이지만 기존 프로젝트는 자체 일정에 적용할 수 있습니다. 전체 그림에 대한 이동 가이드를 참조하십시오. <a href="#/migration-guide">↗ migration guide</a></p>
</blockquote>
<h3 id="options-5">옵션</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>--dry-run</code></td>
<td>filesystem을 변경하지 않고, 만들 수있는 변경 사항을보고.<br/>별명으로 설명합니다: <code>-d</code>.</td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>제품 소개<br/>별명으로 설명합니다: <code>-s</code>.</td>
</tr>
<tr>
<td><code>--observe</code> / <code>--no-observe</code></td>
<td><code>@nestjs/observe</code>을 설정하거나, 설정을 건너 뛰기없이. 대화형 터미널에서 모두 전달됩니다 (그런데는 기본값이 없습니다). 터미널이 없거나 <code>CI</code>가 설정되면, Observe가 설정되지 않습니다.</td>
</tr>
<tr>
<td><code>--tag [tag]</code></td>
<td>npm dist-tag (e.g., <code>next</code>)를 기본 버전 범위 대신 사용하십시오.<br/>별명으로 설명합니다: <code>-t</code>.</td>
</tr>
<tr>
<td><code>--collection [collectionName]</code></td>
<td>Schematics 컬렉션을 사용. schematic을 포함하는 설치 된 npm 패키지의 패키지 이름을 전달합니다.<br/>별명으로 설명합니다: <code>-c</code>.</td>
</tr>
</tbody></table>
<h2 id="nest-deploy">배열 배포</h2>
<p><a href="https://mau.nestjs.com/">Mau</a>에 의해 구동되는 클라우드에 애플리케이션을 배포합니다.</p>
<pre data-lang="bash"><code>$ nest deploy [mau-options]</code></pre>
<h3 id="description-2">설명</h3>
<p><code>nest deploy</code>은 Mau CLI 주변의 얇은 래퍼입니다. 그것은 Mau 바이너리를 찾아 <code>mau deploy</code>로 전달하는 모든 인수를 전달합니다. 그래서 어떤 옵션 Mau는 여기에 변경되지 않습니다.</p>
<p>Mau가 프로젝트에 설치되지 않은 경우, 명령은 <code>@nestjs/mau</code>을 dev 의존성으로 추가하고 계속합니다. 비동기적 환경에서 (예: CI), 명령은 프롬프트 대신 실패하므로 Mau를 먼저 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save-dev @nestjs/mau</code></pre>
<p>Mau가 시작되면, 터미널을 소유하므로 출력 및 프롬프트가 직접 도달합니다. Mau가 어떻게 작동하고 구성하는 방법을 위한 배포 챕터를 참조하십시오. <a href="#/deployment#easy-deployment-with-mau">↗ Deployment chapter</a></p>
<h2 id="nest-info">Nest 정보</h2>
<p>설치 된 Nest 패키지 및 기타 유용한 시스템 정보에 대한 정보를 표시합니다. 예를 들어:</p>
<pre data-lang="bash"><code>$ nest info</code></pre>
<pre data-lang="bash"><code> _   _             _      ___  _____  _____  _     _____
| \\ | |           | |    |_  |/  ___|/  __ \\| |   |_   _|
|  \\| |  ___  ___ | |_     | |\\ \`--. | /  \\/| |     | |
| . \` | / _ \\/ __|| __|    | | \`--. \\| |    | |     | |
| |\\  ||  __/\\__ \\| |_ /\\__/ //\\__/ /| \\__/\\| |_____| |_
\\_| \\_/ \\___||___/ \\__|\\____/ \\____/  \\____/\\_____/\\___/

[System Information]
OS Version     : macOS Sequoia 24.6.0
NodeJS Version : v22.12.0
NPM Version    : 10.9.0

[Nest CLI]
Nest CLI Version : 12.0.3

[Nest Platform Information]
platform-express version : 12.0.4
schematics version       : 12.0.4
testing version          : 12.0.4
common version           : 12.0.4
core version             : 12.0.4
cli version              : 12.0.3</code></pre>
`,
  en: `<h2 id="nest-new">nest new</h2>
<p>Creates a new (standard mode) Nest project, or with <code>--minimal</code> a <a href="#/cli/usages#one-file-projects">one-file project</a>.</p>
<pre data-lang="bash"><code>$ nest new &lt;name&gt; [options]
$ nest n &lt;name&gt; [options]</code></pre>
<h3 id="description">Description</h3>
<p>Creates and initializes a new Nest project. The command prompts for any information you don't pass as an option: the project name, the package manager, the module system (ESM or CommonJS), whether to set up <a href="#/observability/overview">NestJS Observe</a>, and which coding agents get the <a href="#/first-steps#coding-agents">NestJS agent skills</a>. Every question has an option that answers it.</p>
<blockquote>
<p><strong>Hint</strong> The command doesn't prompt when stdin or stdout isn't a terminal, when the <code>CI</code> environment variable is set, or when you pass <code>--no-interactive</code> (for a terminal that looks interactive but has nobody to answer, such as a coding agent's). It then uses a default for every question you didn't answer with an option: the name <code>nest-app</code>, the package manager that ran the CLI (or npm), ESM, Observe set up (it sends nothing until you link the project), and the agent skills for Codex, Cursor and Claude Code. It prints each default it used, for example <code>Not prompting, so @nestjs/observe is set up (it sends nothing until you run npx @nestjs/observe link). Pass --no-observe to skip it.</code></p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Choosing <strong>ESM</strong> scaffolds an ESM-first project that uses Vitest for testing. Choosing <strong>CommonJS</strong> scaffolds the traditional layout, which uses Jest. Both variants use oxlint for linting.</p>
</blockquote>
<p>The command:</p>
<ul>
<li>Creates a folder with the given <code>&lt;name&gt;</code>, or uses the current folder with <code>nest new .</code>. In a folder that already has files, the files the project doesn't include are left alone, an existing <code>README.md</code> and <code>.gitignore</code> are kept, and if any other file would be overwritten, the command lists them and stops before writing anything. An existing git repository is kept as it is.</li>
<li>Populates the folder with configuration files</li>
<li>Creates subfolders for source code (<code>/src</code>) and end-to-end tests (<code>/test</code>, unless you pass <code>--skip-tests</code> or <code>--minimal</code>)</li>
<li>Populates the subfolders with default files for application components and tests</li>
<li>If Observe was set up, offers to link the project to it once the dependencies are installed (in an interactive terminal only). Accepting runs <code>npx @nestjs/observe link</code>, which writes the app key and secret into <code>.env</code> - see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>. Without a terminal, it prints that command instead, with a line asking a coding agent to tell you to run it</li>
</ul>
<h3 id="arguments">Arguments</h3>
<table>
<thead>
<tr>
<th>Argument</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;name&gt;</code></td>
<td>The name of the new project</td>
</tr>
</tbody></table>
<h3 id="options">Options</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>--directory [directory]</code></td>
<td>Destination directory.</td>
</tr>
<tr>
<td><code>--dry-run</code></td>
<td>Report the changes that would be made, without changing the filesystem.<br/> Alias: <code>-d</code></td>
</tr>
<tr>
<td><code>--skip-git</code></td>
<td>Skip git repository initialization.<br/> Alias: <code>-g</code></td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>Skip package installation.<br/> Alias: <code>-s</code></td>
</tr>
<tr>
<td><code>--skip-tests</code></td>
<td>Create the project without tests: no spec or e2e files, no Vitest or Jest configuration, test scripts or test dependencies. Unlike <code>--minimal</code>, keeps the module, controller and service files.<br/> Alias: <code>-t</code></td>
</tr>
<tr>
<td><code>--package-manager [package-manager]</code></td>
<td>Package manager to use: <code>npm</code>, <code>yarn</code>, <code>pnpm</code>, or <code>bun</code>. The package manager must be installed globally.<br/> Alias: <code>-p</code></td>
</tr>
<tr>
<td><code>--language [language]</code></td>
<td>Programming language: <code>TS</code> (default) or <code>JS</code>. The value is case-insensitive, and <code>typescript</code> / <code>javascript</code> are also accepted.<br/> Alias: <code>-l</code></td>
</tr>
<tr>
<td><code>--type [type]</code></td>
<td>Module system: <code>esm</code> (the default, tested with Vitest) or <code>cjs</code> (tested with Jest). <code>--minimal</code> is ESM only, so <code>--minimal --type cjs</code> is refused.</td>
</tr>
<tr>
<td><code>--collection [collectionName]</code></td>
<td>Schematics collection to use. Pass the package name of an installed npm package that contains the schematic.<br/> Alias: <code>-c</code></td>
</tr>
<tr>
<td><code>--strict</code></td>
<td>Enable TypeScript's <code>strict</code> mode (with <code>strictPropertyInitialization</code> disabled) in the generated <code>tsconfig.json</code>. Enabled by default, and there is no flag to disable it: to opt out, set <code>"strict": false</code> in <code>tsconfig.json</code> after generating the project.</td>
</tr>
<tr>
<td><code>--format</code></td>
<td>Format generated files using Prettier.</td>
</tr>
<tr>
<td><code>--observe</code> / <code>--no-observe</code></td>
<td>Set up the <code>@nestjs/observe</code> SDK, or skip it, without being prompted. Omit both to be prompted in an interactive terminal (the prompt defaults to yes). When <code>nest new</code> doesn't prompt (no terminal, <code>CI</code> set, or <code>--no-interactive</code>), Observe is set up, and sends nothing until you link the project; pass <code>--no-observe</code> to skip it.</td>
</tr>
<tr>
<td><code>--skills &lt;agents&gt;</code></td>
<td>Add the official <a href="https://github.com/nestjs/agent-skills">NestJS agent skills</a> for these coding agents, comma-separated: <code>all</code> (<code>.agents/skills</code> and <code>.claude/skills</code>, for Codex, Cursor and Claude Code), <code>agents</code> (<code>.agents/skills</code>), <code>claude</code> (<code>.claude/skills</code>), <code>cursor</code> (<code>.cursor/skills</code>), or <code>none</code>. Omit it to be prompted in an interactive terminal (the prompt defaults to <code>all</code>). When <code>nest new</code> doesn't prompt (no terminal, <code>CI</code> set, or <code>--no-interactive</code>), <code>all</code> is used. With <code>--skip-install</code>, the skills aren't installed and the command that installs them is printed.</td>
</tr>
<tr>
<td><code>--skip-skills</code></td>
<td>Do not add the NestJS agent skills. The same as <code>--skills none</code>.</td>
</tr>
<tr>
<td><code>--no-interactive</code></td>
<td>Never prompt: answer every question that no flag answers with its default (the name <code>nest-app</code>, the package manager that ran the CLI or else npm, ESM, Observe set up, and the agent skills for <code>all</code>), and print the defaults it used. The CLI also doesn't prompt without a terminal on stdin and stdout, or when <code>CI</code> is set; use this flag for terminals that look interactive but have nobody to answer, such as a coding agent's.</td>
</tr>
<tr>
<td><code>--minimal</code></td>
<td>Generate an application whose code is one file, <code>src/main.ts</code>, with no tests, linter or formatter. See <a href="#/cli/usages#one-file-projects">One-file projects</a>. TypeScript and ESM only.</td>
</tr>
</tbody></table>
<h3 id="one-file-projects">One-file projects</h3>
<p><code>nest new &lt;name&gt; --minimal</code> generates a real Nest application without the layout around it, for a small project or a first version:</p>
<pre data-lang="bash"><code>src/main.ts      # a service, a controller, a module and the bootstrap call
package.json     # build, start, start:dev and start:prod scripts
tsconfig.json
.gitignore
AGENTS.md</code></pre>
<pre data-lang="typescript"><code>import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

@Injectable()
class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}

@Controller()
class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

@Module({
  controllers: [AppController],
  providers: [AppService],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Run it with <code>npm run start:dev</code>. It goes through the CLI, like any other Nest project, because the TypeScript compiler has to emit decorator metadata for injection by type to work. Under a tool that doesn't emit it, such as <code>tsx</code>, <code>appService</code> above is <code>undefined</code>.</p>
<p>There's no <code>nest-cli.json</code>, because the CLI's defaults already describe this layout, and no tests, linter, formatter, or README. Add any of them when you need them.</p>
<p><code>nest generate</code> works here as it does anywhere else. With no <code>*.module.ts</code> file to register things in, it uses the module in <code>src/main.ts</code>:</p>
<pre data-lang="bash"><code>$ nest g resource users</code></pre>
<p>This writes <code>src/users/</code> and adds <code>UsersModule</code> to the imports in <code>src/main.ts</code>. Spec files are left out while <code>package.json</code> doesn't list <code>@nestjs/testing</code>: install it, or pass <code>--spec</code>, to get them. When <code>src/main.ts</code> gets long, move the module to <code>src/app.module.ts</code> and export it, and <code>nest generate</code> registers things there instead.</p>
<p><code>nest generate</code> looks for a <code>@Module()</code> class. If you replaced <code>AppModule</code> with metadata passed to <code>NestFactory.create()</code> (see <a href="#/modules#root-module-from-metadata">Root module from metadata</a>), it still writes the files, but warns that it found no module and registers nothing.</p>
<p>The other options to <code>nest new</code> apply, with these differences:</p>
<ul>
<li><code>--language js</code> is refused. JavaScript needs Babel and its own entry file to run decorators, so the project wouldn't stay one file.</li>
<li>The project is always ESM, and you aren't prompted for a module system. For CommonJS, generate a standard project.</li>
<li><code>--observe</code> wires the SDK into <code>src/main.ts</code>. <code>npx @nestjs/observe link</code> then writes the key pair, as usual. Without <code>--observe</code>, adding the SDK later takes the <a href="https://observe.nestjs.com/documentation/sdk#quick-start">three edits in its quick start</a>, because <code>link</code> looks for the root module in a file that <code>main.ts</code> imports.</li>
<li><code>--skip-tests</code> has nothing to skip.</li>
</ul>
<h2 id="nest-generate">nest generate</h2>
<p>Generates and/or modifies files based on a schematic.</p>
<pre data-lang="bash"><code>$ nest generate &lt;schematic&gt; &lt;name&gt; [options]
$ nest g &lt;schematic&gt; &lt;name&gt; [options]</code></pre>
<h3 id="arguments-1">Arguments</h3>
<table>
<thead>
<tr>
<th>Argument</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;schematic&gt;</code></td>
<td>The <code>schematic</code> or <code>collection:schematic</code> to generate. See the table below for the available schematics.</td>
</tr>
<tr>
<td><code>&lt;name&gt;</code></td>
<td>The name of the generated component. If omitted, the schematic prompts for it. When the CLI doesn't prompt (see <code>--no-interactive</code>), the name is required.</td>
</tr>
</tbody></table>
<h3 id="schematics">Schematics</h3>
<table>
<thead>
<tr>
<th>Name</th>
<th>Alias</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>app</code></td>
<td></td>
<td>Generate a new application within a monorepo (converting a standard mode structure to a monorepo).</td>
</tr>
<tr>
<td><code>library</code></td>
<td><code>lib</code></td>
<td>Generate a new library within a monorepo (converting a standard mode structure to a monorepo).</td>
</tr>
<tr>
<td><code>class</code></td>
<td><code>cl</code></td>
<td>Generate a new class.</td>
</tr>
<tr>
<td><code>controller</code></td>
<td><code>co</code></td>
<td>Generate a controller declaration.</td>
</tr>
<tr>
<td><code>decorator</code></td>
<td><code>d</code></td>
<td>Generate a custom decorator. As of v12, the generated decorator uses the <code>Reflector.createDecorator()</code> form.</td>
</tr>
<tr>
<td><code>filter</code></td>
<td><code>f</code></td>
<td>Generate a filter declaration.</td>
</tr>
<tr>
<td><code>gateway</code></td>
<td><code>ga</code></td>
<td>Generate a gateway declaration.</td>
</tr>
<tr>
<td><code>guard</code></td>
<td><code>gu</code></td>
<td>Generate a guard declaration.</td>
</tr>
<tr>
<td><code>interface</code></td>
<td><code>itf</code></td>
<td>Generate an interface.</td>
</tr>
<tr>
<td><code>interceptor</code></td>
<td><code>itc</code></td>
<td>Generate an interceptor declaration.</td>
</tr>
<tr>
<td><code>middleware</code></td>
<td><code>mi</code></td>
<td>Generate a middleware declaration.</td>
</tr>
<tr>
<td><code>module</code></td>
<td><code>mo</code></td>
<td>Generate a module declaration.</td>
</tr>
<tr>
<td><code>pipe</code></td>
<td><code>pi</code></td>
<td>Generate a pipe declaration.</td>
</tr>
<tr>
<td><code>provider</code></td>
<td><code>pr</code></td>
<td>Generate a provider declaration.</td>
</tr>
<tr>
<td><code>resolver</code></td>
<td><code>r</code></td>
<td>Generate a resolver declaration.</td>
</tr>
<tr>
<td><code>resource</code></td>
<td><code>res</code></td>
<td>Generate a new CRUD resource (TypeScript only). See the <a href="#/recipes/crud-generator">CRUD (resource) generator</a>.</td>
</tr>
<tr>
<td><code>service</code></td>
<td><code>s</code></td>
<td>Generate a service declaration.</td>
</tr>
</tbody></table>
<h3 id="options-1">Options</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>--dry-run</code></td>
<td>Report the changes that would be made, without changing the filesystem.<br/> Alias: <code>-d</code></td>
</tr>
<tr>
<td><code>--project [project]</code></td>
<td>Project that the element should be added to. In a monorepo, when the CLI doesn't prompt, the default project is used.<br/> Alias: <code>-p</code></td>
</tr>
<tr>
<td><code>--flat</code></td>
<td>Do not generate a folder for the element.</td>
</tr>
<tr>
<td><code>--no-flat</code></td>
<td>Generate a folder for the element.</td>
</tr>
<tr>
<td><code>--collection [collectionName]</code></td>
<td>Schematics collection to use. Pass the package name of an installed npm package that contains the schematic.<br/> Alias: <code>-c</code></td>
</tr>
<tr>
<td><code>--spec</code></td>
<td>Generate spec files (default, unless <code>package.json</code> doesn't list <code>@nestjs/testing</code>).</td>
</tr>
<tr>
<td><code>--no-spec</code></td>
<td>Skip generating spec files.</td>
</tr>
<tr>
<td><code>--spec-file-suffix [suffix]</code></td>
<td>Use a custom suffix for spec files.</td>
</tr>
<tr>
<td><code>--skip-import</code></td>
<td>Skip importing the generated element into its closest module.</td>
</tr>
<tr>
<td><code>--format</code></td>
<td>Format generated files using Prettier.</td>
</tr>
<tr>
<td><code>--type &lt;type&gt;</code></td>
<td>(<code>resource</code> only) Transport layer: <code>rest</code>, <code>graphql-code-first</code>, <code>graphql-schema-first</code>, <code>microservice</code>, or <code>ws</code>.</td>
</tr>
<tr>
<td><code>--crud [value]</code></td>
<td>(<code>resource</code> only) Whether to generate CRUD entry points (<code>true</code> or <code>false</code>).</td>
</tr>
<tr>
<td><code>--no-crud</code></td>
<td>(<code>resource</code> only) Generate the resource without CRUD entry points. The same as <code>--crud false</code>.</td>
</tr>
<tr>
<td><code>--prefix &lt;prefix&gt;</code></td>
<td>(<code>library</code> only) Import path prefix of the library (default: <code>@app</code>, or <code>defaultLibraryPrefix</code> in <code>nest-cli.json</code>).</td>
</tr>
<tr>
<td><code>--no-interactive</code></td>
<td>Never prompt: use the default for every question not answered by an option, and print the defaults used (for example, <code>Not prompting, so using the defaults: --type rest, --crud.</code>). A missing <code>&lt;name&gt;</code> is an error. The CLI also doesn't prompt when stdin or stdout isn't a terminal, or when <code>CI</code> is set. The option is passed on to the schematics, so their own questions (such as those of <code>resource</code>) aren't asked either.</td>
</tr>
</tbody></table>
<h2 id="nest-build">nest build</h2>
<p>Compiles an application or workspace into an output folder.</p>
<p>The <code>build</code> command is also responsible for:</p>
<ul>
<li>mapping paths (if you use path aliases) via <code>tsconfig-paths</code></li>
<li>annotating DTOs with OpenAPI decorators (if the <code>@nestjs/swagger</code> CLI plugin is enabled)</li>
<li>annotating DTOs with GraphQL decorators (if the <code>@nestjs/graphql</code> CLI plugin is enabled)</li>
</ul>
<pre data-lang="bash"><code>$ nest build [name...] [options]</code></pre>
<h3 id="arguments-2">Arguments</h3>
<table>
<thead>
<tr>
<th>Argument</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>[name...]</code></td>
<td>The name of the project to build. Pass several names to build several projects. If omitted, the default project is built.</td>
</tr>
</tbody></table>
<h3 id="options-2">Options</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>--path [path]</code></td>
<td>Path to <code>tsconfig</code> file. <br/>Alias <code>-p</code></td>
</tr>
<tr>
<td><code>--config [path]</code></td>
<td>Path to <code>nest-cli</code> configuration file. <br/>Alias <code>-c</code></td>
</tr>
<tr>
<td><code>--watch</code></td>
<td>Run in watch mode (live-reload).<br/> With the <code>tsc</code> compiler, you can type <code>rs</code> to restart the application (when the <code>manualRestart</code> option is set to <code>true</code>). <br/>Alias <code>-w</code></td>
</tr>
<tr>
<td><code>--builder [name]</code></td>
<td>Builder to use for compilation (<code>tsc</code>, <code>swc</code>, or <code>rspack</code>). <br/>Alias <code>-b</code></td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>Deprecated legacy flag for webpack-based compilation. Use <code>--builder rspack</code> or another explicit builder instead.</td>
</tr>
<tr>
<td><code>--webpackPath [path]</code></td>
<td>Deprecated legacy path to a webpack configuration file. Use the configuration supported by your selected builder instead.</td>
</tr>
<tr>
<td><code>--rspackPath [path]</code></td>
<td>Path to a Rspack configuration file.</td>
</tr>
<tr>
<td><code>--tsc</code></td>
<td>Force the use of <code>tsc</code> for compilation.</td>
</tr>
<tr>
<td><code>--watchAssets</code></td>
<td>Watch non-TS files (assets such as <code>.graphql</code> files). See <a href="#/cli/monorepo#assets">Assets</a> for more details.</td>
</tr>
<tr>
<td><code>--type-check</code></td>
<td>Enable type checking (when SWC is used).</td>
</tr>
<tr>
<td><code>--no-type-check</code></td>
<td>Disable type checking (when SWC is used).</td>
</tr>
<tr>
<td><code>--bundle-dependencies</code></td>
<td>Bundle <code>node_modules</code> into the output (when Rspack is used). Overrides <code>compilerOptions.bundleDependencies</code>, but keeps its <code>exclude</code> list.</td>
</tr>
<tr>
<td><code>--no-bundle-dependencies</code></td>
<td>Leave <code>node_modules</code> out of the output (when Rspack is used). Overrides <code>compilerOptions.bundleDependencies</code>.</td>
</tr>
<tr>
<td><code>--emit-declarations</code></td>
<td>Emit declaration files (<code>.d.ts</code>) when using the SWC builder.</td>
</tr>
<tr>
<td><code>--all</code></td>
<td>Build all projects in a monorepo.</td>
</tr>
<tr>
<td><code>--parallel [concurrency]</code></td>
<td>Build projects in parallel (use with <code>--all</code>). Pass a positive integer to limit concurrency, or omit the value for unlimited concurrency.</td>
</tr>
<tr>
<td><code>--silent</code></td>
<td>Suppress informational compiler logs.</td>
</tr>
<tr>
<td><code>--preserveWatchOutput</code></td>
<td>Keep outdated console output in watch mode instead of clearing the screen. (<code>tsc</code> watch mode only)</td>
</tr>
</tbody></table>
<h2 id="nest-start">nest start</h2>
<p>Compiles and runs an application (or the default project in a workspace).</p>
<pre data-lang="bash"><code>$ nest start [name] [options]</code></pre>
<h3 id="arguments-3">Arguments</h3>
<table>
<thead>
<tr>
<th>Argument</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>[name]</code></td>
<td>The name of the project to run. If omitted, the default project runs.</td>
</tr>
</tbody></table>
<h3 id="options-3">Options</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>--path [path]</code></td>
<td>Path to <code>tsconfig</code> file. <br/>Alias <code>-p</code></td>
</tr>
<tr>
<td><code>--config [path]</code></td>
<td>Path to <code>nest-cli</code> configuration file. <br/>Alias <code>-c</code></td>
</tr>
<tr>
<td><code>--watch</code></td>
<td>Run in watch mode (live-reload). <br/>Alias <code>-w</code></td>
</tr>
<tr>
<td><code>--builder [name]</code></td>
<td>Builder to use for compilation (<code>tsc</code>, <code>swc</code>, or <code>rspack</code>). <br/>Alias <code>-b</code></td>
</tr>
<tr>
<td><code>--preserveWatchOutput</code></td>
<td>Keep outdated console output in watch mode instead of clearing the screen. (<code>tsc</code> watch mode only)</td>
</tr>
<tr>
<td><code>--watchAssets</code></td>
<td>Run in watch mode (live-reload), watching non-TS files (assets). See <a href="#/cli/monorepo#assets">Assets</a> for more details.</td>
</tr>
<tr>
<td><code>--debug [hostport]</code></td>
<td>Run in debug mode (with the <code>--inspect</code> flag). <br/>Alias <code>-d</code></td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>Deprecated legacy flag for webpack-based compilation. Use <code>--builder rspack</code> or another explicit builder instead.</td>
</tr>
<tr>
<td><code>--webpackPath [path]</code></td>
<td>Deprecated legacy path to a webpack configuration file. Use the configuration supported by your selected builder instead.</td>
</tr>
<tr>
<td><code>--rspackPath [path]</code></td>
<td>Path to a Rspack configuration file.</td>
</tr>
<tr>
<td><code>--tsc</code></td>
<td>Force the use of <code>tsc</code> for compilation.</td>
</tr>
<tr>
<td><code>--type-check</code></td>
<td>Enable type checking (when SWC is used).</td>
</tr>
<tr>
<td><code>--no-type-check</code></td>
<td>Disable type checking (when SWC is used).</td>
</tr>
<tr>
<td><code>--bundle-dependencies</code></td>
<td>Bundle <code>node_modules</code> into the output (when Rspack is used). Overrides <code>compilerOptions.bundleDependencies</code>, but keeps its <code>exclude</code> list.</td>
</tr>
<tr>
<td><code>--no-bundle-dependencies</code></td>
<td>Leave <code>node_modules</code> out of the output (when Rspack is used). Overrides <code>compilerOptions.bundleDependencies</code>.</td>
</tr>
<tr>
<td><code>--emit-declarations</code></td>
<td>Emit declaration files (<code>.d.ts</code>) when using the SWC builder.</td>
</tr>
<tr>
<td><code>--silent</code></td>
<td>Suppress informational compiler logs.</td>
</tr>
<tr>
<td><code>--sourceRoot [sourceRoot]</code></td>
<td>Root of the source code (overrides the <code>sourceRoot</code> setting in <code>nest-cli.json</code>).</td>
</tr>
<tr>
<td><code>--entryFile [entryFile]</code></td>
<td>Entry file to run (overrides the <code>entryFile</code> setting in <code>nest-cli.json</code>).</td>
</tr>
<tr>
<td><code>--exec [binary]</code></td>
<td>Binary to run (default: <code>node</code>). <br/>Alias <code>-e</code></td>
</tr>
<tr>
<td><code>--no-shell</code></td>
<td>Do not spawn child processes within a shell (see the Node.js <code>child_process.spawn()</code> documentation).</td>
</tr>
<tr>
<td><code>--env-file [path]</code></td>
<td>Load environment variables from a file, relative to the current directory, and expose them to the application on <code>process.env</code>. Repeat the option to load several files. A file that doesn't exist is skipped, with a notice.</td>
</tr>
<tr>
<td><code>-- [key=value]</code></td>
<td>Command-line arguments that the application can read from <code>process.argv</code>.</td>
</tr>
</tbody></table>
<h2 id="nest-add">nest add</h2>
<p>Imports a library that has been packaged as a <strong>nest library</strong>, running its install schematic.</p>
<pre data-lang="bash"><code>$ nest add &lt;name&gt; [options]</code></pre>
<h3 id="arguments-4">Arguments</h3>
<table>
<thead>
<tr>
<th>Argument</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;name&gt;</code></td>
<td>The name of the library to import.</td>
</tr>
</tbody></table>
<h3 id="options-4">Options</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>--dry-run</code></td>
<td>Report the changes that would be made, without changing the filesystem.<br/> Alias: <code>-d</code></td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>Skip package installation.<br/> Alias: <code>-s</code></td>
</tr>
<tr>
<td><code>--project [project]</code></td>
<td>Project that the library should be added to.<br/> Alias: <code>-p</code></td>
</tr>
</tbody></table>
<h2 id="nest-upgrade">nest upgrade</h2>
<p>Upgrades an existing project to the latest NestJS major version.</p>
<pre data-lang="bash"><code>$ nest upgrade [options]
$ nest update [options]</code></pre>
<h3 id="description-1">Description</h3>
<p>Run from the root of a NestJS v11 project, <code>nest upgrade</code> updates your dependencies to v12 and applies the mechanical parts of the migration:</p>
<ul>
<li>Refuses to run on Node.js releases that lack <code>require(esm)</code> (anything older than v20.19, or v22.x older than v22.12)</li>
<li>Bumps every recognized <code>@nestjs/*</code> package to its v12-compatible major (<code>@nestjs/graphql</code>, <code>@nestjs/apollo</code>, and <code>@nestjs/mercurius</code> go to v14), and reports any other <code>@nestjs/*</code> package it doesn't recognize so you can review it yourself</li>
<li>Bumps TypeScript to v6 (required by the v12 CLI and schematics), and raises <code>engines.node</code> in <code>package.json</code> to <code>&gt;=20.19.0</code> if it declares a lower floor</li>
<li>Migrates <code>nest-cli.json</code> off the deprecated <code>webpack</code> / <code>webpackConfigPath</code> options and onto <code>--builder rspack</code>, updating matching <code>package.json</code> scripts</li>
<li>Renames the GraphQL <code>playground</code> option to <code>graphiql</code>, switches subscriptions from <code>subscriptions-transport-ws</code> to <code>graphql-ws</code>, and swaps the packages accordingly</li>
<li>Replaces the legacy <code>nats</code> package with <code>@nats-io/transport-node</code> / <code>@nats-io/nats-core</code> and rewrites <code>nats</code> imports</li>
<li>Moves library-specific <code>@nestjs/config</code> settings under <code>validationOptions.libraryOptions</code> and bumps Joi to v18 (the first release implementing Standard Schema)</li>
<li>Bumps Jest to v30 (and <code>@types/jest</code> / <code>ts-jest</code> to matching releases) where present, and warns that Jest can <code>require()</code> the ESM-only v12 packages only on Node.js v24.9+</li>
<li>Optionally installs and wires up <a href="#/observability/overview"><code>@nestjs/observe</code></a>. It prompts, unless you pass <code>--observe</code> or <code>--no-observe</code></li>
<li>Checks <code>tsconfig.json</code> and <code>tsconfig.build.json</code> for settings that TypeScript 6 or the ESM-only packages no longer support, such as a legacy <code>moduleResolution</code> or a missing <code>rootDir</code></li>
<li>Scans your sources and prints notes about behavior that changed but can't be migrated automatically, such as lifecycle hook ordering, refined pipe signatures, and structured logging params</li>
</ul>
<p>The command finishes by installing the updated dependencies (unless <code>--skip-install</code> is passed) and printing a report of everything it changed, warned about, and left for you.</p>
<blockquote>
<p><strong>Warning</strong> <code>nest upgrade</code> only bumps the <strong>local</strong> <code>@nestjs/cli</code> dependency. Update a globally installed CLI yourself with <code>npm i -g @nestjs/cli@latest</code>, and do it <strong>before</strong> running the upgrade, because the command itself ships with the CLI.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> The command deliberately does not migrate your project to ESM, Vitest, or oxlint. Those are the defaults for newly generated v12 projects, but existing projects can adopt them on their own schedule. See the <a href="#/migration-guide">migration guide</a> for the full picture.</p>
</blockquote>
<h3 id="options-5">Options</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>--dry-run</code></td>
<td>Report the changes that would be made, without changing the filesystem.<br/> Alias: <code>-d</code></td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>Skip package installation.<br/> Alias: <code>-s</code></td>
</tr>
<tr>
<td><code>--observe</code> / <code>--no-observe</code></td>
<td>Set up <code>@nestjs/observe</code>, or skip the setup, without being prompted. Omit both to be prompted in an interactive terminal (the prompt defaults to no). Without a terminal, or when <code>CI</code> is set, Observe is not set up.</td>
</tr>
<tr>
<td><code>--tag [tag]</code></td>
<td>Use an npm dist-tag (e.g., <code>next</code>) instead of the default version ranges.<br/> Alias: <code>-t</code></td>
</tr>
<tr>
<td><code>--collection [collectionName]</code></td>
<td>Schematics collection to use. Pass the package name of an installed npm package that contains the schematic.<br/> Alias: <code>-c</code></td>
</tr>
</tbody></table>
<h2 id="nest-deploy">nest deploy</h2>
<p>Deploys your application to the cloud, powered by <a href="https://mau.nestjs.com/">Mau</a>.</p>
<pre data-lang="bash"><code>$ nest deploy [mau-options]</code></pre>
<h3 id="description-2">Description</h3>
<p><code>nest deploy</code> is a thin wrapper around the Mau CLI. It locates the Mau binary and forwards every argument you pass to <code>mau deploy</code>, so any option Mau supports works here unchanged.</p>
<p>If Mau is not installed in your project, the command offers to add <code>@nestjs/mau</code> as a dev dependency and then continues. In a non-interactive environment (e.g., CI), the command fails instead of prompting, so install Mau explicitly first:</p>
<pre data-lang="bash"><code>$ npm install --save-dev @nestjs/mau</code></pre>
<p>Once Mau starts, it owns the terminal, so its output and prompts reach you directly. See the <a href="#/deployment#easy-deployment-with-mau">Deployment chapter</a> for what Mau does and how to configure it.</p>
<h2 id="nest-info">nest info</h2>
<p>Displays information about installed Nest packages and other useful system information. For example:</p>
<pre data-lang="bash"><code>$ nest info</code></pre>
<pre data-lang="bash"><code> _   _             _      ___  _____  _____  _     _____
| \\ | |           | |    |_  |/  ___|/  __ \\| |   |_   _|
|  \\| |  ___  ___ | |_     | |\\ \`--. | /  \\/| |     | |
| . \` | / _ \\/ __|| __|    | | \`--. \\| |    | |     | |
| |\\  ||  __/\\__ \\| |_ /\\__/ //\\__/ /| \\__/\\| |_____| |_
\\_| \\_/ \\___||___/ \\__|\\____/ \\____/  \\____/\\_____/\\___/

[System Information]
OS Version     : macOS Sequoia 24.6.0
NodeJS Version : v22.12.0
NPM Version    : 10.9.0

[Nest CLI]
Nest CLI Version : 12.0.3

[Nest Platform Information]
platform-express version : 12.0.4
schematics version       : 12.0.4
testing version          : 12.0.4
common version           : 12.0.4
core version             : 12.0.4
cli version              : 12.0.3</code></pre>
`
})
