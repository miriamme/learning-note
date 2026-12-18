registerDocument("/cli/overview", {
  ko: `<p><a href="https://github.com/nestjs/nest-cli">Nest CLI</a>는 초기화, 개발 및 유지 Nest 애플리케이션을 돕는 명령행 도구입니다. 그것은 비계 프로젝트, 개발 모드에서 그들을 봉사, 생산에 대 한 그들을 구축 및 번들. 또한 잘 구조화된 애플리케이션을 격려하기 위해 최고의 실천적인 건축 패턴을 구현합니다.</p>
<h2 id="installation">설치</h2>
<p>참고: 이 가이드는 Nest CLI를 포함한 패키지를 설치하기 위해 <a href="https://docs.npmjs.com/downloading-and-installing-node-js-and-npm">npm</a>을 사용합니다. 다른 패키지 관리자를 사용할 수 있습니다. npm은 OS 명령줄이 <code>nest</code> 바이너리를 해결하는 방법을 제어하는 여러 가지 방법을 제공합니다. 여기에서 <code>-g</code> 옵션으로 전세계적으로 설치합니다. 이것은 편리하고, 문서의 나머지는 가정합니다. npm 패키지를 전 세계적으로 설치하면 올바른 버전을 실행할 수 있습니다. 또한 모든 프로젝트가 CLI의 동일한 버전을 실행한다는 것을 의미합니다. npm CLI(다른 패키지 관리자들은 유사한 기능을 가지고 있는 <a href="https://github.com/npm/cli/blob/latest/docs/lib/content/commands/npx.md">npx</a> 프로그램입니다) 프로그램에는 Nest CLI의 관리 버전을 실행하는 것을 보장하는 것이 좋습니다. 자세한 내용은 npx 문서 또는 DevOps 팀과 상담하세요. <a href="https://github.com/npm/cli/blob/latest/docs/lib/content/commands/npx.md">↗ npx documentation</a></p>
<p><code>npm install -g</code> 명령을 사용하여 CLI를 설치 (글로벌 설치에 대한 세부 정보를 보려면 위의 참고 참조).</p>
<pre data-lang="bash"><code>$ npm install -g @nestjs/cli</code></pre>
<blockquote>
<p><strong>Hint</strong> Alternatively, <code>npx @nestjs/cli@latest</code>을 실행하여 CLI를 사용하여 글로벌 설치하지 않고.</p>
</blockquote>
<h2 id="basic-workflow">Basic 워크플로우</h2>
<p>CLI가 설치되면, <code>nest</code> 실행을 통해 OS 명령줄에서 명령을 호출 할 수 있습니다. 사용 가능한 명령을 나열하려면 실행하십시오.</p>
<pre data-lang="bash"><code>$ nest --help</code></pre>
<p>개별 명령에 대한 자세한 도움말을 얻으려면 <code>--help</code>를 전달하십시오. 새 또는 추가와 같은 명령을 구성하려면 아래 예에서 생성하십시오.</p>
<pre data-lang="bash"><code>$ nest generate --help</code></pre>
<p>개발 모드의 새로운 Nest 프로젝트를 만들고, 빌드하고 실행하려면 새 프로젝트를 포함해야 폴더로 이동하고 다음 명령을 실행하십시오.</p>
<pre data-lang="bash"><code>$ nest new my-nest-project
$ cd my-nest-project
$ npm run start:dev</code></pre>
<p><code>new</code> 명령은 모듈 시스템을 선택할 수 있습니다. ESM (기본값), 테스트에 대한 Vitest를 사용하는 또는 Jest를 사용하는 CommonJS. linting를 위한 oxlint 둘 다. 다른 프롬프트 및 옵션에 대한 <a href="#/cli/usages#nest-new">nest new</a>를 참조하십시오.</p>
<p>브라우저에서 <a href="http://localhost:3000">http://localhost:3000</a>을 열고 새 애플리케이션을 실행할 수 있습니다. 애플리케이션은 소스 파일을 변경할 때마다 자동으로 재컴파일과 재로드합니다.</p>
<blockquote>
<p>빠른 빌드를 위해 <strong>Hint</strong>, 우리는 기본 TypeScript 컴파일러보다 약 10x의 더 빠른 <a href="#/recipes/swc">SWC 빌더</a>를 추천합니다.</p>
</blockquote>
<blockquote>
<p>작은 프로젝트를 위해 <strong>Hint</strong>, <code>nest new my-nest-project --minimal</code>는 나중에 성장할 수 있는 하나의 파일인 애플리케이션을 생성합니다. <a href="#/cli/usages#one-file-projects">One-file 프로젝트</a>를 참조하십시오.</p>
</blockquote>
<h2 id="project-structure">프로젝트 구조</h2>
<p><code>nest new</code>을 실행할 때 Nest는 새로운 폴더를 만들고 보일러판 애플리케이션에 붙여넣습니다. 이 기본 구조에서 작업하고 이 문서에 대해 설명 한대로 새로운 구성 요소를 추가 할 수 있습니다. <code>nest new</code>에서 표준 모드로 생성된 프로젝트 구조에 대해 참조합니다. Nest는 또한 여러 프로젝트와 라이브러리를 관리하기위한 대체 구조를 지원하며 monorepo 모드라고합니다.</p>
<p>두 모드는 빌드 프로세스가 어떻게 작동하는지 (monorepo 모드는 monorepo-style 프로젝트 구조에서 발생할 수 있는 빌드 복잡성을 단순화) 및 내장 라이브러리 지원에서 다르다. 다른 모든 Nest 기능 및이 문서는 모두 똑같게 적용됩니다. 표준 모드에서 단일 모드로 전환 할 수 있습니다. 단일 모드로 전환하여, 이제는 여전히 Nest를 배우는 동안이 결정을 안전하게 방어 할 수 있습니다. <a href="#/cli/libraries">↗ library</a></p>
<p>여러 프로젝트를 관리하기 위해 모드를 사용할 수 있습니다. 다음 표는 차이점을 요약합니다.</p>
<table>
<thead>
<tr>
<th>제품 정보</th>
<th>표준 모드</th>
<th>Monorepo 모드</th>
</tr>
</thead>
<tbody><tr>
<td>여러 프로젝트</td>
<td>별도의 파일 시스템 구조</td>
<td>단일 파일 시스템 구조</td>
</tr>
<tr>
<td><code>node_modules</code> 및 <code>package.json</code></td>
<td>별도의 인스턴스</td>
<td>monorepo에서 공유</td>
</tr>
<tr>
<td>Default compiler</td>
<td><code>tsc</code></td>
<td>rspack</td>
</tr>
<tr>
<td>Compiler 설정</td>
<td>별도로 지정합니다.</td>
<td>프로젝트 당 overridden 할 수 있는 Monorepo 기본값</td>
</tr>
<tr>
<td>Lint 및 formatter config 파일</td>
<td>별도로 지정합니다.</td>
<td>monorepo에서 공유</td>
</tr>
<tr>
<td><code>nest build</code>과 <code>nest start</code> 명령</td>
<td>Target defaults는 context에서 (만) 프로젝트로 자동으로</td>
<td>monorepo의 기본 프로젝트에 대한 기본 사항</td>
</tr>
<tr>
<td>라이브러리</td>
<td>수동으로 관리, 일반적으로 npm 포장을 통해</td>
<td>경로를 포함하여 내장 지원, 관리 및 번들링</td>
</tr>
</tbody></table>
<p>당신이 가장 잘 맞는 모드를 결정하는 데 도움이 더 자세히 알아보기 <a href="#/cli/monorepo">Workspaces</a> 및 <a href="#/cli/libraries">라이브러리</a>를 참조하십시오.</p>
<h2 id="cli-command-syntax">CLI 명령 구문</h2>
<p>모든 <code>nest</code> 명령은 동일한 형식을 따르십시오.</p>
<pre data-lang="bash"><code>nest commandOrAlias requiredArg [optionalArg] [options]</code></pre>
<p>예를 들면:</p>
<pre data-lang="bash"><code>$ nest new my-nest-project --dry-run</code></pre>
<p>여기, <code>new</code>은 comma<code>n</code>dOrAlias입니다. 별명은 <code>n</code>입니다. <code>my-nest-project</code>는 필가져오기니다. 명령줄에 requireArg를 제공하지 않으면 <code>nest</code>가 프롬프트를 갖습니다. <code>--dry-run</code> 옵션은 짧은 형태 <code>-d</code>가 있습니다. 다음과 같은 명령은 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ nest n my-nest-project -d</code></pre>
<p>대부분의 명령, 그리고 일부 옵션, 별명으로. <code>nest new --help</code>을 실행하여 볼 수 있습니다.</p>
<h2 id="command-overview">명령 개요</h2>
<p><code>nest &lt;command&gt; --help</code>을 실행하면 다음 명령의 옵션이 표시됩니다. 각 명령의 상세한 설명에 대한 CLI 명령 참조를 참조하십시오. <a href="#/cli/usages">↗ CLI command reference</a></p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>별명</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>new</code></td>
<td><code>n</code></td>
<td>모든 보일러판 파일이 실행해야 하는 새로운 표준 모드 애플리케이션을 비계합니다.</td>
</tr>
<tr>
<td><code>generate</code></td>
<td><code>g</code></td>
<td>생성 및/또는 schematic에 따라 파일을 수정합니다.</td>
</tr>
<tr>
<td><code>build</code></td>
<td></td>
<td>Application 또는 workspace를 출력 폴더에 컴파일합니다.</td>
</tr>
<tr>
<td><code>start</code></td>
<td></td>
<td>컴파일 및 실행 (또는 작업 공간의 기본 프로젝트).</td>
</tr>
<tr>
<td><code>add</code></td>
<td></td>
<td>schematic을 실행하는 Nest 라이브러리로 패키지 된 라이브러리를 가져옵니다.</td>
</tr>
<tr>
<td><code>upgrade</code></td>
<td><code>update</code></td>
<td>최신 NestJS 주요 버전으로 기존 프로젝트를 업그레이드합니다.</td>
</tr>
<tr>
<td><code>deploy</code></td>
<td></td>
<td><a href="https://mau.nestjs.com/">Mau</a>에 의해 구동되는 클라우드에 애플리케이션을 배포합니다.</td>
</tr>
<tr>
<td><code>info</code></td>
<td><code>i</code></td>
<td>설치된 Nest 패키지 및 기타 유용한 시스템 정보에 대한 정보를 표시합니다.</td>
</tr>
</tbody></table>
<h2 id="requirements">요구 사항</h2>
<p>CLI 바이너리 자체는 Node.js v20.11 이상에서 실행되지만 <code>nest new</code>, <code>nest generate</code> 및 <code>nest upgrade</code> (<code>@nestjs/schematics</code>) 뒤에는 Node.js V22.22.3+, v24.15+ 또는 v26+가 필요합니다. Nest 애플리케이션을 실행하는 것은 더 낮은 바닥 (이동 가이드에서 <a href="#/migration-guide#nodejs-requirements">Node.js 요구 사항</a>을 참조). 당신이 위에 개발하는 기계에 코드를 생성하면, 최신 활성 LTS 릴리스를 사용합니다.</p>
<p>Nest CLI는 Node.js 다운로드 페이지에서 공식 binaries와 같은 국제화 지원 (ICU)을 기반으로 한 Node.js 바이너리를 요구합니다. ICU 관련 오류를 발생하면, 바이너리가이 요구 사항을 충족한다는 것을 확인하십시오. <a href="https://nodejs.org/api/intl.html">↗ internationalization support</a> <a href="https://nodejs.org/en/download">↗ Node.js download page</a></p>
<pre data-lang="bash"><code>node -p process.versions.icu</code></pre>
<p>명령이 <code>undefined</code>을 인쇄하면 Node.js 바이너리는 국제화 지원이 없습니다.</p>
`,
  en: `<p>The <a href="https://github.com/nestjs/nest-cli">Nest CLI</a> is a command-line tool that helps you initialize, develop, and maintain Nest applications. It scaffolds projects, serves them in development mode, and builds and bundles them for production. It also embodies best-practice architectural patterns to encourage well-structured applications.</p>
<h2 id="installation">Installation</h2>
<p><strong>Note</strong>: This guide uses <a href="https://docs.npmjs.com/downloading-and-installing-node-js-and-npm">npm</a> to install packages, including the Nest CLI. You can use another package manager if you prefer. npm offers several ways to control how your OS command line resolves the <code>nest</code> binary. Here, we install it globally with the <code>-g</code> option. This is convenient, and it is the approach the rest of the documentation assumes. Keep in mind that when you install <strong>any</strong> npm package globally, you are responsible for making sure you run the correct version. It also means that all your projects run the <strong>same</strong> version of the CLI. A reasonable alternative is the <a href="https://github.com/npm/cli/blob/latest/docs/lib/content/commands/npx.md">npx</a> program built into the npm CLI (other package managers have similar features), which ensures that you run a <strong>managed version</strong> of the Nest CLI. For more information, consult the <a href="https://github.com/npm/cli/blob/latest/docs/lib/content/commands/npx.md">npx documentation</a> or your DevOps team.</p>
<p>Install the CLI globally using the <code>npm install -g</code> command (see the <strong>Note</strong> above for details about global installs).</p>
<pre data-lang="bash"><code>$ npm install -g @nestjs/cli</code></pre>
<blockquote>
<p><strong>Hint</strong> Alternatively, run <code>npx @nestjs/cli@latest</code> to use the CLI without installing it globally.</p>
</blockquote>
<h2 id="basic-workflow">Basic workflow</h2>
<p>Once the CLI is installed, you can invoke its commands from your OS command line through the <code>nest</code> executable. To list the available commands, run:</p>
<pre data-lang="bash"><code>$ nest --help</code></pre>
<p>To get detailed help on an individual command, pass <code>--help</code> to it. Substitute any command, such as <code>new</code> or <code>add</code>, for <code>generate</code> in the example below:</p>
<pre data-lang="bash"><code>$ nest generate --help</code></pre>
<p>To create, build, and run a new Nest project in development mode, go to the folder that should contain your new project and run the following commands:</p>
<pre data-lang="bash"><code>$ nest new my-nest-project
$ cd my-nest-project
$ npm run start:dev</code></pre>
<p>The <code>new</code> command prompts you to choose a module system: ESM (the default), which uses Vitest for testing, or CommonJS, which uses Jest. Both use oxlint for linting. See <a href="#/cli/usages#nest-new"><code>nest new</code></a> for the other prompts and options.</p>
<p>In your browser, open <a href="http://localhost:3000">http://localhost:3000</a> to see the new application running. The application recompiles and reloads automatically whenever you change a source file.</p>
<blockquote>
<p><strong>Hint</strong> For faster builds, we recommend the <a href="#/recipes/swc">SWC builder</a>, which is about 10x faster than the default TypeScript compiler.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> For a small project, <code>nest new my-nest-project --minimal</code> generates an application whose code is one file, which you can grow later. See <a href="#/cli/usages#one-file-projects">One-file projects</a>.</p>
</blockquote>
<h2 id="project-structure">Project structure</h2>
<p>When you run <code>nest new</code>, Nest creates a new folder and populates it with a boilerplate application. You can keep working in this default structure and add new components as described throughout this documentation. We refer to the project structure generated by <code>nest new</code> as <strong>standard mode</strong>. Nest also supports an alternate structure for managing multiple projects and libraries, called <strong>monorepo mode</strong>.</p>
<p>The two modes differ only in how the <strong>build</strong> process works (monorepo mode simplifies build complexities that can arise in monorepo-style project structures) and in built-in <a href="#/cli/libraries">library</a> support. All other Nest features, and this documentation, apply equally to both. You can switch from standard mode to monorepo mode at any time, so you can safely defer this decision while you're still learning Nest.</p>
<p>You can use either mode to manage multiple projects. The following table summarizes the differences:</p>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Standard Mode</th>
<th>Monorepo Mode</th>
</tr>
</thead>
<tbody><tr>
<td>Multiple projects</td>
<td>Separate file system structure</td>
<td>Single file system structure</td>
</tr>
<tr>
<td><code>node_modules</code> &amp; <code>package.json</code></td>
<td>Separate instances</td>
<td>Shared across monorepo</td>
</tr>
<tr>
<td>Default compiler</td>
<td><code>tsc</code></td>
<td>rspack</td>
</tr>
<tr>
<td>Compiler settings</td>
<td>Specified separately</td>
<td>Monorepo defaults that can be overridden per project</td>
</tr>
<tr>
<td>Lint and formatter config files</td>
<td>Specified separately</td>
<td>Shared across monorepo</td>
</tr>
<tr>
<td><code>nest build</code> and <code>nest start</code> commands</td>
<td>Target defaults automatically to the (only) project in the context</td>
<td>Target defaults to the <strong>default project</strong> in the monorepo</td>
</tr>
<tr>
<td>Libraries</td>
<td>Managed manually, usually via npm packaging</td>
<td>Built-in support, including path management and bundling</td>
</tr>
</tbody></table>
<p>See <a href="#/cli/monorepo">Workspaces</a> and <a href="#/cli/libraries">Libraries</a> for more detail to help you decide which mode suits you best.</p>
<h2 id="cli-command-syntax">CLI command syntax</h2>
<p>All <code>nest</code> commands follow the same format:</p>
<pre data-lang="bash"><code>nest commandOrAlias requiredArg [optionalArg] [options]</code></pre>
<p>For example:</p>
<pre data-lang="bash"><code>$ nest new my-nest-project --dry-run</code></pre>
<p>Here, <code>new</code> is the <em>commandOrAlias</em>; its alias is <code>n</code>. <code>my-nest-project</code> is the <em>requiredArg</em>. If you don't supply a <em>requiredArg</em> on the command line, <code>nest</code> prompts for it. The <code>--dry-run</code> option has the short form <code>-d</code>. The following command is therefore equivalent to the one above:</p>
<pre data-lang="bash"><code>$ nest n my-nest-project -d</code></pre>
<p>Most commands, and some options, have aliases. Run <code>nest new --help</code> to see them.</p>
<h2 id="command-overview">Command overview</h2>
<p>Run <code>nest &lt;command&gt; --help</code> for any of the following commands to see its options. See the <a href="#/cli/usages">CLI command reference</a> for a detailed description of each command.</p>
<table>
<thead>
<tr>
<th>Command</th>
<th>Alias</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>new</code></td>
<td><code>n</code></td>
<td>Scaffolds a new <em>standard mode</em> application with all the boilerplate files it needs to run.</td>
</tr>
<tr>
<td><code>generate</code></td>
<td><code>g</code></td>
<td>Generates and/or modifies files based on a schematic.</td>
</tr>
<tr>
<td><code>build</code></td>
<td></td>
<td>Compiles an application or workspace into an output folder.</td>
</tr>
<tr>
<td><code>start</code></td>
<td></td>
<td>Compiles and runs an application (or the default project in a workspace).</td>
</tr>
<tr>
<td><code>add</code></td>
<td></td>
<td>Imports a library that has been packaged as a <strong>nest library</strong>, running its install schematic.</td>
</tr>
<tr>
<td><code>upgrade</code></td>
<td><code>update</code></td>
<td>Upgrades an existing project to the latest NestJS major version.</td>
</tr>
<tr>
<td><code>deploy</code></td>
<td></td>
<td>Deploys your application to the cloud, powered by <a href="https://mau.nestjs.com/">Mau</a>.</td>
</tr>
<tr>
<td><code>info</code></td>
<td><code>i</code></td>
<td>Displays information about installed Nest packages and other useful system information.</td>
</tr>
</tbody></table>
<h2 id="requirements">Requirements</h2>
<p>The CLI binary itself runs on <strong>Node.js v20.11 or later</strong>, but the schematics behind <code>nest new</code>, <code>nest generate</code>, and <code>nest upgrade</code> (<code>@nestjs/schematics</code>) require <strong>Node.js v22.22.3+, v24.15+, or v26+</strong>. Running a Nest application has a lower floor (see <a href="#/migration-guide#nodejs-requirements">Node.js requirements</a> in the migration guide). If you generate code on the machine you develop on, use the latest active LTS release.</p>
<p>The Nest CLI also requires a Node.js binary built with <a href="https://nodejs.org/api/intl.html">internationalization support</a> (ICU), such as the official binaries from the <a href="https://nodejs.org/en/download">Node.js download page</a>. If you encounter ICU-related errors, check that your binary meets this requirement:</p>
<pre data-lang="bash"><code>node -p process.versions.icu</code></pre>
<p>If the command prints <code>undefined</code>, your Node.js binary has no internationalization support.</p>
`
})
