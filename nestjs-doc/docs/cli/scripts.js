registerDocument("/cli/scripts", {
  ko: `<p>는 <code>nest</code> 명령이 컴파일러와 스크립트와 상호 작용하는 방법을 설명하고 DevOps 인력이 개발 환경을 관리하는 데 도움이 됩니다.</p>
<p>Nest Application은 실행할 수 있는 전에 JavaScript에 컴파일해야 하는 표준 TypeScript 애플리케이션입니다. 컴파일 단계와 개발자와 팀이 모두 잘 작동하도록 하는 다양한 방법이 있습니다. 그 마음으로, Nest는 다음과 같은 것을 목표로 상자에서 도구 세트를 제공합니다:</p>
<ul>
<li>표준 빌드/execute 프로세스를 제공, 명령줄에서 사용할 수, 그것은 합리적인 기본으로 작동.</li>
<li>build/execute process <strong>open</strong>을 유지하므로 개발자는 직접 언더링 도구를 접근하고 기본 기능과 옵션을 사용하여 사용자 정의 할 수 있습니다.</li>
<li>완전히 표준 TypeScript/Node.js 프레임워크를 다시 시작하므로, 외부 도구가 선택된 팀이 전체 컴파일/deploy/execute 파이프라인을 관리할 수 있습니다.</li>
</ul>
<p>Nest는 <code>nest</code> 명령의 조합을 통해 이것을 달성하고 로컬로 설치된 TypeScript 컴파일러 및 <code>package.json</code> 스크립트를 설치합니다. 아래 섹션은이 조각이 함께 작동하는 방법을 설명합니다. 빌드 / 급성 프로세스의 각 단계에서 어떻게 작동하고 그 행동을 사용자 정의하는 방법.</p>
<h2 id="the-nest-binary">Nest 바이너리</h2>
<p><code>nest</code> 명령은 OS-level 바이너리 (즉, OS 명령줄에서 실행)입니다. 그것은 아래에 설명된 3개의 명백한 지역을 커버합니다. 프로젝트가 진행될 때 생성되는 <code>package.json</code> 스크립트를 통해 빌드(<code>nest build</code>) 및 실행(<code>nest start</code>) 서브컴맨드를 실행하는 것이 좋습니다. (<code>nest new</code> 실행 대신 저장소 복제를 복제하는 것을 선호하는 경우 <a href="https://github.com/nestjs/typescript-starter">typescript starter</a>를 참조하세요.).</p>
<h2 id="build">빌드</h2>
<p><code>nest build</code>은 표준 <code>tsc</code> 또는 <code>swc</code> 컴파일러 (표준 프로젝트용) 또는 Rspack 번들러 (모노레포지용)의 포장입니다. <code>tsconfig-paths</code>를 처리하고 활성화된 CLI 플러그인을 실행하는 것과 같은, 그것은 컴파일 기능이나 그 자체의 단계를 추가하지 않습니다. 그것은 대부분의 개발자가, 특히 Nest로 시작될 때, 컴파일러 옵션을 조정할 필요가 없습니다 (예: <code>tsconfig.json</code> 파일에서), 속임수 될 수 있습니다. <a href="#/cli/overview#project-structure">↗ standard projects</a> <a href="#/cli/overview#project-structure">↗ monorepos</a></p>
<p>더 자세한 내용은 <a href="#/cli/usages#nest-build">Nest 빌드</a> 문서를 참조하십시오.</p>
<h2 id="execution">계정 관리</h2>
<p><code>nest start</code>은 프로젝트가 내장되어 있습니다 (<code>nest build</code>), 컴파일된 애플리케이션을 실행하는 휴대용 방식으로 <code>node</code> 명령을 호출합니다. 빌드와 마찬가지로 <code>nest start</code> 명령과 옵션으로 이 프로세스를 사용자 정의하거나 완전히 대체 할 수 있습니다. 전체 프로세스는 표준 TypeScript 빌드 및 실행 파이프라인이며, 같은 작업을 관리할 수 있습니다.</p>
<p>더 자세한 내용은 <a href="#/cli/usages#nest-start">Nest 시작</a> 문서를 참조하십시오.</p>
<h2 id="generation">(주)제이</h2>
<p><code>nest generate</code> 명령은 작업 공간 내에서 새로운 구성 요소 또는 새로운 애플리케이션 및 라이브러리를 생성합니다. (새로운 프로젝트를 만들려면 <code>nest new</code>를 사용하십시오.)</p>
<h2 id="package-scripts">패키지 스크립트</h2>
<p>OS 명령 레벨에서 <code>nest</code> 명령을 실행하면 <code>nest</code> 바이너리가 전 세계적으로 설치되어야 합니다. 이 표준 npm 기능, 외부 Nest의 직접 제어입니다. 한 결과가 전 세계적으로 <code>nest</code> 바이너리를 설치하지 못한다는 것입니다. 프로젝트의 의존성 <code>package.json</code>, 그래서 두 개발자는 두 가지 다른 버전을 실행할 수 있습니다. 표준 솔루션은 패키지 스크립트를 사용하므로 빌드에서 사용되는 도구를 치료하고 개발 의존성으로 단계를 실행할 수 있습니다.</p>
<p><code>nest new</code>을 실행하거나 <code>typescript</code> 스타터를 복제하면, Nest는 <code>build</code> 및 <code>start</code>과 같은 명령을 가진 새로운 프로젝트의 <code>package.json</code> 스크립트를 포괄합니다. 또한, 컴파일러 도구(<code>typescript</code>와 같은)를 dev 의존성으로 설치합니다. <a href="https://github.com/nestjs/typescript-starter">↗ typescript starter</a></p>
<p>빌드를 실행하고 같은 명령과 스크립트를 실행:</p>
<pre data-lang="bash"><code>$ npm run build</code></pre>
<p>and</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>이 명령은 npm의 스크립트 runner를 사용하여 로컬로 <code>nest build</code> 또는 <code>nest start</code>를 <code>nest</code> 바이너리를 설치합니다. 이 내장 패키지 스크립트를 사용하여 Nest CLI 명령어를 통해 전체 의존성 관리가 가능합니다.* 이 권장된 사용법을 따르면 조직의 모든 구성원은 명령의 동일한 버전을 실행합니다.</p>
<p>*이 <code>build</code>과 <code>start</code> 명령에 적용됩니다. <code>nest new</code> 및 <code>nest generate</code> 명령은 <code>build</code>/execute 파이프라인의 일부가 아니며 다른 컨텍스트에서 작동하며 <code>package.json</code> 스크립트를 내장하지 않습니다.</p>
<p>우리는 대부분의 개발자와 팀이 패키지 스크립트를 사용하여 Nest 프로젝트를 구축하고 실행하는 것을 권장합니다. 이 스크립트의 동작을 사용자 정의할 수 있습니다. 옵션으로, <code>tsc</code>, <code>swc</code> 또는 Rspack 구성 파일을 사용자 정의할 수(예: <code>tsconfig.json</code>) 필요한 경우. TypeScript를 컴파일하기 위한 완전 맞춤 빌드 프로세스를 실행할 수 있습니다. (또는 <code>ts-node</code>로 TypeScript를 직접 실행할 수도 있습니다.).</p>
<h2 id="backward-compatibility">백워드 호환성</h2>
<p>Nest 애플리케이션은 순수한 TypeScript 애플리케이션이므로 Nest build/execute 스크립트의 이전 버전은 계속 작동합니다. 당신은 그들을 업그레이드 할 필요가 없습니다. 준비할 때 <code>nest build</code> 및 <code>nest start</code> 명령을 채택하거나 이전 또는 사용자 정의 스크립트를 실행할 수 있습니다.</p>
<h2 id="migration">마이그레이션</h2>
<p>변경 사항을 만들 필요가 없지만 <code>tsc-watch</code> 또는 <code>ts-node</code>와 같은 도구 대신 CLI 명령으로 전환 할 수 있습니다. 이렇게하려면, <code>@nestjs/cli</code>의 최신 버전을 세계로 설치하고 현지으로:</p>
<pre data-lang="bash"><code>$ npm install -g @nestjs/cli
$ cd /some/project/root/folder
$ npm install -D @nestjs/cli</code></pre>
<p>그런 다음 <code>scripts</code>을 <code>package.json</code>에서 다음과 같이 정의합니다.</p>
<pre data-lang="typescript"><code>"build": "nest build",
"start": "nest start",
"start:dev": "nest start --watch",
"start:debug": "nest start --debug --watch",</code></pre>
`,
  en: `<p>This section explains how the <code>nest</code> command interacts with compilers and scripts, to help DevOps personnel manage the development environment.</p>
<p>A Nest application is a <strong>standard</strong> TypeScript application that must be compiled to JavaScript before it can run. There are various ways to handle the compilation step, and developers and teams are free to choose the one that works best for them. With that in mind, Nest provides a set of tools out of the box that aim to:</p>
<ul>
<li>Provide a standard build/execute process, available at the command line, that works with reasonable defaults.</li>
<li>Keep the build/execute process <strong>open</strong>, so developers can access the underlying tools directly and customize them using their native features and options.</li>
<li>Remain a completely standard TypeScript/Node.js framework, so that any external tools the team chooses can manage the entire compile/deploy/execute pipeline.</li>
</ul>
<p>Nest achieves this through a combination of the <code>nest</code> command, a locally installed TypeScript compiler, and <code>package.json</code> scripts. The sections below describe how these pieces work together, what happens at each step of the build/execute process, and how to customize that behavior.</p>
<h2 id="the-nest-binary">The nest binary</h2>
<p>The <code>nest</code> command is an OS-level binary (i.e., it runs from the OS command line). It covers three distinct areas, described below. We recommend running the build (<code>nest build</code>) and execution (<code>nest start</code>) subcommands through the <code>package.json</code> scripts that are generated when you scaffold a project (see the <a href="https://github.com/nestjs/typescript-starter">typescript starter</a> if you prefer to start by cloning a repository instead of running <code>nest new</code>).</p>
<h2 id="build">Build</h2>
<p><code>nest build</code> is a wrapper around the standard <code>tsc</code> or <code>swc</code> compiler (for <a href="#/cli/overview#project-structure">standard projects</a>) or the Rspack bundler (for <a href="#/cli/overview#project-structure">monorepos</a>). Apart from handling <code>tsconfig-paths</code> and running any enabled CLI plugins, it adds no compilation features or steps of its own. It exists because most developers, especially when starting out with Nest, don't need to adjust compiler options (e.g., in the <code>tsconfig.json</code> file), which can be tricky.</p>
<p>See the <a href="#/cli/usages#nest-build">nest build</a> documentation for more details.</p>
<h2 id="execution">Execution</h2>
<p><code>nest start</code> ensures the project has been built (same as <code>nest build</code>), then invokes the <code>node</code> command in a portable way to execute the compiled application. As with builds, you can customize this process through the <code>nest start</code> command and its options, or replace it entirely. The whole process is a standard TypeScript build and execute pipeline, and you can manage it as such.</p>
<p>See the <a href="#/cli/usages#nest-start">nest start</a> documentation for more details.</p>
<h2 id="generation">Generation</h2>
<p>The <code>nest generate</code> commands generate new components, or new applications and libraries within a workspace. (To create a new project, use <code>nest new</code>.)</p>
<h2 id="package-scripts">Package scripts</h2>
<p>Running <code>nest</code> commands at the OS command level requires the <code>nest</code> binary to be installed globally. This is a standard npm feature, outside Nest's direct control. One consequence is that the globally installed <code>nest</code> binary is <strong>not</strong> managed as a project dependency in <code>package.json</code>, so two developers can run two different versions of it. The standard solution is to use package scripts, so that you can treat the tools used in the build and execute steps as development dependencies.</p>
<p>When you run <code>nest new</code>, or clone the <a href="https://github.com/nestjs/typescript-starter">typescript starter</a>, Nest populates the new project's <code>package.json</code> scripts with commands such as <code>build</code> and <code>start</code>. It also installs the underlying compiler tools (such as <code>typescript</code>) as <strong>dev dependencies</strong>.</p>
<p>You run the build and execute scripts with commands such as:</p>
<pre data-lang="bash"><code>$ npm run build</code></pre>
<p>and</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>These commands use npm's script runner to execute <code>nest build</code> or <code>nest start</code> with the <strong>locally installed</strong> <code>nest</code> binary. By using these built-in package scripts, you get full dependency management over the Nest CLI commands*. By following this <strong>recommended</strong> usage, all members of your organization run the same version of the commands.</p>
<p>*This applies to the <code>build</code> and <code>start</code> commands. The <code>nest new</code> and <code>nest generate</code> commands aren't part of the build/execute pipeline, so they operate in a different context and don't come with built-in <code>package.json</code> scripts.</p>
<p>We recommend that most developers and teams use the package scripts to build and run their Nest projects. You can customize the behavior of these scripts through their options, and customize the <code>tsc</code>, <code>swc</code>, or Rspack configuration files (e.g., <code>tsconfig.json</code>) as needed. You are also free to run a completely custom build process to compile the TypeScript (or even to execute TypeScript directly with <code>ts-node</code>).</p>
<h2 id="backward-compatibility">Backward compatibility</h2>
<p>Because Nest applications are pure TypeScript applications, previous versions of the Nest build/execute scripts continue to work. You are not required to upgrade them. You can adopt the <code>nest build</code> and <code>nest start</code> commands when you're ready, or keep running your previous or customized scripts.</p>
<h2 id="migration">Migration</h2>
<p>You are not required to make any changes, but you may want to switch to the CLI commands instead of tools such as <code>tsc-watch</code> or <code>ts-node</code>. To do so, install the latest version of <code>@nestjs/cli</code> both globally and locally:</p>
<pre data-lang="bash"><code>$ npm install -g @nestjs/cli
$ cd /some/project/root/folder
$ npm install -D @nestjs/cli</code></pre>
<p>Then replace the <code>scripts</code> defined in <code>package.json</code> with the following:</p>
<pre data-lang="typescript"><code>"build": "nest build",
"start": "nest start",
"start:dev": "nest start --watch",
"start:debug": "nest start --debug --watch",</code></pre>
`
})
