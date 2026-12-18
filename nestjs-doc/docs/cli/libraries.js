registerDocument("/cli/libraries", {
  ko: `<p>많은 애플리케이션은 동일한 일반적인 문제를 해결해야, 또는 여러 가지 상황에 모듈 구성 요소를 재사용. Nest는이 주소를 몇 가지 방법을 제공합니다. 서로 다른 수준에서 각 작품은 서로 다른 건축과 조직적 목표를 충족하는 데 도움이됩니다.</p>
<p>Nest <a href="#/modules">모듈</a>은 구성 요소를 단일 애플리케이션에 공유 할 수 있는 실행 컨텍스트를 제공합니다. <a href="https://npmjs.com">npm</a>을 사용하여 다른 프로젝트가 설치할 수 있는 재사용 가능한 라이브러리를 만들 수도 있습니다. 이 구성 가능한 배포, 재사용 가능한 라이브러리를 풀리거나 비공개 조직(예: 제3자 라이브러리 배포 및 설치)에 의해 효과적으로 배포하는 방법입니다.</p>
<p>긴밀하게 조직 그룹 내에서 코드를 공유하기 (예 : 회사 또는 프로젝트 경계 내에서), 더 가벼운 접근은 유용 할 수 있습니다. Monorepos는 이를 가능하게 하고, monorepo 안에, 도서관은 코드를 공유하는 경량 방법을 제공합니다. Nest monorepo에서 라이브러리는 구성 요소를 공유하는 애플리케이션을 조립하기 위해 곧바로 만듭니다. 이 또한 디모 슨 모노리딕 애플리케이션에 초점을 맞추고 모듈 구성 요소를 구성하는 데 중점을 둡니다.</p>
<h2 id="nest-libraries">Nest 라이브러리</h2>
<p>Nest library는 애플리케이션과 달리 자체에서 실행할 수 없는 Nest 프로젝트입니다. 라이브러리는 코드를 위한 포함 된 애플리케이션에 가져야 합니다. 이 섹션에서 설명된 라이브러리에 대한 내장 지원은 <strong>monorepos</strong> (표준 모드 프로젝트는 npm 패키지를 사용하여 유사한 기능을 달성 할 수 있습니다)에서만 사용할 수 있습니다.</p>
<p>예를 들어, 조직은 <code>AuthModule</code>을 개발할 수 있으며, 모든 내부 애플리케이션을 관리하는 회사 정책을 구현함으로써 인증을 관리할 수 있습니다. 각 애플리케이션에 대해 별도로 모듈을 구축하거나 npm과 코드를 포장하고 설치하기 위해 각 프로젝트를 필요로하는 것보다, monorepo는 모듈을 라이브러리로 정의 할 수 있습니다. 이 방법을 조직, 라이브러리 모듈의 모든 소비자는 곧 <code>AuthModule</code>의 최신 버전을 볼 수 있습니다. 이것은 크게 구성 요소 개발 및 어셈블리를 조정하는 데 도움이 될 수 있으며, 최종 테스트 단순화.</p>
<h2 id="creating-libraries">라이브러리를 만듭니다.</h2>
<p>재사용에 적합한 기능들은 라이브러리의 후보자입니다. 도서관이 있어야 하는 것을 결정하고, 신청의 일부가되어야하는 것은 건축 설계 결정입니다. 라이브러리를 생성하는 것은 기존 애플리케이션에서 더 많은 사본 코드를 포함: 라이브러리 코드는 애플리케이션에서 분리되어야 합니다. 이것은 당신이 더 단단하게 결합된 부호로 직면하지 않을 것이라는 점을 정면과 힘 디자인 결정 더 많은 시간을 가지고 갈지도 모릅니다. 이 노력은 라이브러리가 여러 애플리케이션을 더 빨리 조립 할 때 지불합니다.</p>
<p>라이브러리를 만들려면 다음 명령을 실행하십시오.</p>
<pre data-lang="bash"><code>$ nest g library my-library</code></pre>
<p>명령을 실행할 때 <code>library</code> schematic은 <code>library</code>에 대한 접두사 (일부 별명으로도 알려져 있음)를 신속하게합니다.</p>
<pre data-lang="bash"><code>What prefix would you like to use for the library (default: @app or 'defaultLibraryPrefix' setting value)?</code></pre>
<p>기본 접두사는 <code>@app</code>이며 <code>nest-cli.json</code> 파일이 <code>defaultLibraryPrefix</code> 속성을 설정합니다.</p>
<p>명령은 작업 공간에서 <code>my-library</code>라는 새로운 프로젝트를 만듭니다. Application-type 프로젝트와 같이 라이브러리 타입 프로젝트는 schematic에 의해 명명된 폴더로 생성됩니다. Libraries는 모노레포 루트의 <code>libs</code> 폴더에서 살고 있습니다. Nest는 첫 번째 라이브러리를 만들 때 <code>libs</code> 폴더를 만듭니다.</p>
<p>라이브러리에 생성된 파일은 애플리케이션에 생성된 것들과 다릅니다. 위의 명령을 실행한 후 <code>libs</code> 폴더의 내용이 있습니다.</p>
<div class="file-tree">
<div class="item">libs</div>
<div class="children">
<div class="item">my-library</div>
<div class="children">
<div class="item">src</div>
<div class="children">
<div class="item">index.ts</div>
<div class="item">my-library.module.ts</div>
<div class="item">my-library.service.ts</div>
</div>
<div class="item">tsconfig.lib.json</div>
</div>
</div>
</div>
<p><code>nest-cli.json</code> 파일은 이제 <code>"projects"</code> 키 아래에 라이브러리에 대한 새로운 항목이 있습니다.</p>
<pre data-lang="javascript"><code>...
{
    "my-library": {
      "type": "library",
      "root": "libs/my-library",
      "entryFile": "index",
      "sourceRoot": "libs/my-library/src",
      "compilerOptions": {
        "tsConfigPath": "libs/my-library/tsconfig.lib.json"
      }
}
...</code></pre>
<p>라이브러리와 애플리케이션 간의 <code>nest-cli.json</code> 메타데이터의 두 가지 차이점이 있습니다.</p>
<ul>
<li><code>"type"</code> 속성은 <code>"application"</code> 대신 <code>"library"</code>로 설정됩니다.</li>
<li><code>"entryFile"</code> 속성은 <code>"main"</code> 대신 <code>"index"</code>로 설정됩니다.</li>
</ul>
<p>이러한 차이는 적절한 라이브러리를 처리하는 빌드 프로세스를 말합니다. 예를 들어, 라이브러리는 <code>index.js</code> 파일을 통해 기능을 내보내고 있습니다.</p>
<p>애플리케이션 유형 프로젝트처럼, 각 라이브러리는 루트 (monorepo-wide) <code>tsconfig.json</code> 파일을 확장하는 자체 <code>tsconfig.lib.json</code> 파일이 있습니다. 이 파일을 수정하여 라이브러리별 컴파일러 옵션을 제공 할 수 있습니다.</p>
<p>라이브러리를 구축하려면, 실행:</p>
<pre data-lang="bash"><code>$ nest build my-library</code></pre>
<h2 id="using-libraries">라이브러리를 사용하여</h2>
<p>libraries를 사용하여 생성 된 구성 파일이 straightforward입니다. <code>my-project</code> 애플리케이션에 <code>my-library</code> 라이브러리에서 <code>MyLibraryService</code>을 사용하고 싶습니다.</p>
<p>라이브러리 모듈을 사용하여 다른 Nest 모듈을 사용하여 동일합니다. monorepo는 라이브러리를 가져오고 빌드를 생성하는 경로들을 관리합니다. <code>MyLibraryService</code>을 사용하려면, 모듈을 선언합니다. <code>my-project/src/app.module.ts</code>를 <code>MyLibraryModule</code> 가져 오기에 따라 수정 :</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MyLibraryModule } from '@app/my-library';

@Module({
  imports: [MyLibraryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<p><code>import</code>은 <code>@app</code> 경로 별명을 사용합니다. <code>prefix</code>는 <code>nest g library</code> 명령에 공급됩니다. Nest는 tsconfig 경로 매핑을 통해 이것을 구현합니다. 라이브러리를 추가할 때 Nest는 <code>"paths"</code> 키의 글로벌(monorepo) <code>tsconfig.json</code> 파일을 다음과 같이 업데이트합니다.</p>
<pre data-lang="javascript"><code>"paths": {
    "@app/my-library": [
        "./libs/my-library/src"
    ],
    "@app/my-library/*": [
        "./libs/my-library/src/*"
    ]
}</code></pre>
<p>ESM 프로젝트에서 라이브러리의 항목 파일 대신 (<code>./libs/my-library/src/index.ts</code>)의 첫 번째 항목 포인트.</p>
<blockquote>
<p><code>paths</code> mapping을 경고하면 TypeScript 컴파일러에서만 이해됩니다. Test runners는 모듈을 자체에 해결합니다. Jest와 함께 애플리케이션의 엔드 투 엔드 테스트를 실행하면, 그 애플리케이션의 e2e Jest config <code>moduleNameMapper</code> 옵션에서 각 별명을 미러합니다. 예를 들어: <code>"moduleNameMapper": { "^@app/my-library(|/.*)$": "&lt;rootDir&gt;/../../libs/my-library/src/$1" }</code>. 그렇지 않으면, alias를 통해 가져올 것은 프로젝트가 컴파일하더라도 테스트 실행 시간에 실패.</p>
</blockquote>
<p>함께, monorepo 및 라이브러리 기능은 애플리케이션에 라이브러리 모듈을 포함하기 위해 straightforward를 만듭니다.</p>
<p>동일한 메커니즘은 라이브러리를 구성하고 배포 할 수 있습니다. <code>MyLibraryModule</code>을 가져 오면 <code>nest build</code>는 모듈 해상도를 자동으로 처리하고 애플리케이션을 번들하며, 라이브러리 의존성, 배포를 위해 사용됩니다. monorepo의 기본 컴파일러는 <strong>Rspack</strong>이므로 출력은 모든 transpiled JavaScript를 묶는 단일 파일입니다. <a href="#/cli/monorepo#global-compiler-options">Global 컴파일러 옵션</a>에 설명된 <code>tsc</code>로 전환할 수 있습니다.</p>
`,
  en: `<p>Many applications need to solve the same general problems, or reuse a modular component in several contexts. Nest offers a few ways to address this. Each works at a different level and helps meet different architectural and organizational objectives.</p>
<p>Nest <a href="#/modules">modules</a> provide an execution context that lets components be shared within a single application. You can also package modules with <a href="https://npmjs.com">npm</a> to create a reusable library that different projects can install. This is an effective way to distribute configurable, reusable libraries to loosely connected or unaffiliated organizations (e.g., by distributing and installing third-party libraries).</p>
<p>For sharing code within closely organized groups (e.g., within company or project boundaries), a more lightweight approach can be useful. Monorepos emerged to enable that, and within a monorepo, a <strong>library</strong> provides a lightweight way to share code. In a Nest monorepo, libraries make it straightforward to assemble applications that share components. This also encourages you to decompose monolithic applications, and to focus development on building and composing modular components.</p>
<h2 id="nest-libraries">Nest libraries</h2>
<p>A Nest library is a Nest project that, unlike an application, cannot run on its own. A library must be imported into a containing application for its code to execute. The built-in support for libraries described in this section is only available for <strong>monorepos</strong> (standard mode projects can achieve similar functionality using npm packages).</p>
<p>For example, an organization may develop an <code>AuthModule</code> that manages authentication by implementing the company policies that govern all internal applications. Rather than building that module separately for each application, or packaging the code with npm and requiring each project to install it, a monorepo can define the module as a library. Organized this way, all consumers of the library module see an up-to-date version of <code>AuthModule</code> as soon as it is committed. This can significantly help coordinate component development and assembly, and it simplifies end-to-end testing.</p>
<h2 id="creating-libraries">Creating libraries</h2>
<p>Any functionality that is suitable for reuse is a candidate for a library. Deciding what should be a library, and what should be part of an application, is an architectural design decision. Creating a library involves more than copying code from an existing application into it: library code must be decoupled from the application. This may take <strong>more</strong> time up front and force design decisions that you wouldn't face with more tightly coupled code. The effort pays off when the library lets you assemble multiple applications more quickly.</p>
<p>To create a library, run the following command:</p>
<pre data-lang="bash"><code>$ nest g library my-library</code></pre>
<p>When you run the command, the <code>library</code> schematic prompts you for a prefix (also known as an alias) for the library:</p>
<pre data-lang="bash"><code>What prefix would you like to use for the library (default: @app or 'defaultLibraryPrefix' setting value)?</code></pre>
<p>The default prefix is <code>@app</code>, unless your <code>nest-cli.json</code> file sets a <code>defaultLibraryPrefix</code> property.</p>
<p>The command creates a new project called <code>my-library</code> in your workspace. Like an application-type project, a library-type project is generated into a named folder by a schematic. Libraries live in the <code>libs</code> folder of the monorepo root. Nest creates the <code>libs</code> folder when you create the first library.</p>
<p>The files generated for a library differ slightly from those generated for an application. Here are the contents of the <code>libs</code> folder after running the command above:</p>
<div class="file-tree">
<div class="item">libs</div>
<div class="children">
<div class="item">my-library</div>
<div class="children">
<div class="item">src</div>
<div class="children">
<div class="item">index.ts</div>
<div class="item">my-library.module.ts</div>
<div class="item">my-library.service.ts</div>
</div>
<div class="item">tsconfig.lib.json</div>
</div>
</div>
</div>
<p>The <code>nest-cli.json</code> file now has a new entry for the library under the <code>"projects"</code> key:</p>
<pre data-lang="javascript"><code>...
{
    "my-library": {
      "type": "library",
      "root": "libs/my-library",
      "entryFile": "index",
      "sourceRoot": "libs/my-library/src",
      "compilerOptions": {
        "tsConfigPath": "libs/my-library/tsconfig.lib.json"
      }
}
...</code></pre>
<p>There are two differences in <code>nest-cli.json</code> metadata between libraries and applications:</p>
<ul>
<li>the <code>"type"</code> property is set to <code>"library"</code> instead of <code>"application"</code></li>
<li>the <code>"entryFile"</code> property is set to <code>"index"</code> instead of <code>"main"</code></li>
</ul>
<p>These differences tell the build process to handle libraries appropriately. For example, a library exports its functionality through the <code>index.js</code> file.</p>
<p>Like application-type projects, each library has its own <code>tsconfig.lib.json</code> file that extends the root (monorepo-wide) <code>tsconfig.json</code> file. You can modify this file to provide library-specific compiler options.</p>
<p>To build the library, run:</p>
<pre data-lang="bash"><code>$ nest build my-library</code></pre>
<h2 id="using-libraries">Using libraries</h2>
<p>With the generated configuration files in place, using libraries is straightforward. Suppose you want to use <code>MyLibraryService</code> from the <code>my-library</code> library in the <code>my-project</code> application.</p>
<p>Using library modules is the same as using any other Nest module. The monorepo manages paths so that importing libraries and generating builds is transparent. To use <code>MyLibraryService</code>, import its declaring module. Modify <code>my-project/src/app.module.ts</code> as follows to import <code>MyLibraryModule</code>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MyLibraryModule } from '@app/my-library';

@Module({
  imports: [MyLibraryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<p>The <code>import</code> statement above uses the <code>@app</code> path alias, which is the <code>prefix</code> we supplied to the <code>nest g library</code> command. Nest implements this through tsconfig path mapping. When you add a library, Nest updates the <code>"paths"</code> key of the global (monorepo) <code>tsconfig.json</code> file like this:</p>
<pre data-lang="javascript"><code>"paths": {
    "@app/my-library": [
        "./libs/my-library/src"
    ],
    "@app/my-library/*": [
        "./libs/my-library/src/*"
    ]
}</code></pre>
<p>In an ESM project, the first entry points at the library's entry file instead (<code>./libs/my-library/src/index.ts</code>).</p>
<blockquote>
<p><strong>Warning</strong> The <code>paths</code> mapping is understood only by the TypeScript compiler. Test runners resolve modules on their own. If you run an application's end-to-end tests with Jest, mirror each alias in that application's e2e Jest config <code>moduleNameMapper</code> option, for example: <code>"moduleNameMapper": { "^@app/my-library(|/.*)$": "&lt;rootDir&gt;/../../libs/my-library/src/$1" }</code>. Otherwise, imports through the alias fail at test runtime even though the project compiles.</p>
</blockquote>
<p>Together, the monorepo and library features make it straightforward to include library modules in applications.</p>
<p>The same mechanism lets you build and deploy applications that compose libraries. Once you've imported <code>MyLibraryModule</code>, <code>nest build</code> handles module resolution automatically and bundles the application, along with any library dependencies, for deployment. The default compiler for a monorepo is <strong>Rspack</strong>, so the output is a single file that bundles all the transpiled JavaScript. You can switch to <code>tsc</code> as described in <a href="#/cli/monorepo#global-compiler-options">Global compiler options</a>.</p>
`
})
