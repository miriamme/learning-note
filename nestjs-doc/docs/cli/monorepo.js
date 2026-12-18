registerDocument("/cli/monorepo", {
  ko: `<p>Nest에는 구성 코드를 위한 두 가지 모드가 있습니다:</p>
<ul>
<li>표준 모드: 개별, 프로젝트 중심 애플리케이션에 적합하여 자신의 의존성 및 설정이 있고 모듈 또는 복잡한 빌드를 위해 최적화할 필요가 없습니다. 기본값은 입니다.</li>
<li><strong>monorepo</strong> 모드: 경량 monorepo의 일부로 코드 artifacts를 대우하고, 개발자 및/또는 다 프로젝트 환경의 팀에 더 적합할지도 모릅니다. 모듈형 구성품을 만들고 구성하기 쉬운 빌드 프로세스의 부품을 자동화합니다. 그것은 코드를 재사용, 통합 테스트를 쉽게 만들, 쉽게 lint 규칙 및 기타 구성 정책과 같은 프로젝트 전체적인 artifacts를 공유하기 쉬운, 그리고 Git submodules와 같은 대안보다 쉽게 사용할 수 있습니다. Monorepo 모드는 <code>nest-cli.json</code> 파일에 대표된 작업 공간의 개념을 사용하여 모노레포의 구성 요소 사이의 관계를 조정합니다.</li>
</ul>
<p>Nest의 모든 기능은 코드 조직 모드의 독립적입니다. 이 선택의 유일한 효과는 프로젝트가 구성되고 어떻게 artifacts를 생성하는지입니다. CLI에서 코어 모듈을 추가하여 모듈에 동일한 기능을 모두 사용하여 모드와 동일하게 작동합니다.</p>
<p>표준 모드에서 단일 모드로 전환 할 수 있으므로 한 가지 접근법의 이점 또는 다른 사람이 더 명확하게 될 때까지이 결정을 지연시킬 수 있습니다.</p>
<h2 id="standard-mode">표준 모드</h2>
<p><code>nest new</code>을 실행할 때 Nest는 내장 schematic을 사용하여 새로운 프로젝트를 만듭니다. Nest는 다음과 같습니다.</p>
<ol>
<li><code>name</code> 인수가 <code>nest new</code>로 전달된 후 이름을 새 폴더를 만듭니다.</li>
<li>최소 Nest 애플리케이션의 기본 파일로 폴더를 붙여 넣으십시오. 이 파일을 <a href="https://github.com/nestjs/typescript-starter">typescript-starter</a> 저장소에서 확인할 수 있습니다.</li>
<li><code>nest-cli.json</code>, <code>package.json</code>, <code>tsconfig.json</code>과 같은 파일을 추가하여 컴파일, 테스트, 그리고 애플리케이션을 제공 할 수 있는 도구를 구성합니다.</li>
</ol>
<p>이 문서는 시작 파일에 수정할 수 있으며, 새로운 구성 요소와 의존성(예: <code>npm install</code>)을 추가하고, 이 문서의 나머지 부분에 설명된대로 애플리케이션을 개발할 수 있습니다.</p>
<h2 id="monorepo-mode">Monorepo 모드</h2>
<p>monorepo 모드를 활성화하려면 표준 모드 구조로 시작하고 프로젝트를 추가하십시오. 프로젝트는 풀 애플리케이션 (<code>nest generate app</code>) 또는 라이브러리 (nest generate <strong>library</strong>)를 사용하여 작업 공간에 추가 할 수 있습니다. 우리는 아래의 프로젝트 유형에 대해 논의합니다. 현재 핵심 포인트는 기존 표준 모드 구조에 프로젝트를 추가하는 역할을 모노레포 모드로 변환하는 것입니다. 예제를 살펴 보자.</p>
<p>우리가 실행하는 경우:</p>
<pre data-lang="bash"><code>$ nest new my-project</code></pre>
<p>우리는 다음과 같은 폴더와 파일로 표준 모드 구조를 얻습니다.</p>
<div class="file-tree">
<div class="item">node_modules</div>
<div class="item">src</div>
<div class="children">
<div class="item">app.controller.ts</div>
<div class="item">app.module.ts</div>
<div class="item">app.service.ts</div>
<div class="item">main.ts</div>
</div>
<div class="item">nest-cli.json</div>
<div class="item">package.json</div>
<div class="item">tsconfig.json</div>
<div class="item">lint config</div>
</div>
<p>다음과 같이 monorepo 모드 구조로 변환 할 수 있습니다.</p>
<pre data-lang="bash"><code>$ cd my-project
$ nest generate app my-app</code></pre>
<p>이 시점에서 <code>nest</code>은 몇 가지 중요한 변경 사항으로 결과 monorepo 모드 구조에 기존 구조를 변환합니다. 폴더 구조는 이제 다음과 같습니다.</p>
<div class="file-tree">
<div class="item">apps</div>
<div class="children">
<div class="item">my-app</div>
<div class="children">
<div class="item">src</div>
<div class="children">
<div class="item">my-app.controller.ts</div>
<div class="item">my-app.module.ts</div>
<div class="item">my-app.service.ts</div>
<div class="item">main.ts</div>
</div>
<div class="item">tsconfig.app.json</div>
</div>
<div class="item">my-project</div>
<div class="children">
<div class="item">src</div>
<div class="children">
<div class="item">app.controller.ts</div>
<div class="item">app.module.ts</div>
<div class="item">app.service.ts</div>
<div class="item">main.ts</div>
</div>
<div class="item">tsconfig.app.json</div>
</div>
</div>
<div class="item">nest-cli.json</div>
<div class="item">package.json</div>
<div class="item">tsconfig.json</div>
<div class="item">lint config</div>
</div>
<p>생성된 앱 schematic는 코드를 재구성했습니다: 앱 폴더의 각 애플리케이션 프로젝트를 이동하고 각 프로젝트의 루트 폴더에 프로젝트 별 <code>tsconfig.app.json</code> 파일을 추가했습니다. 우리의 원래 <code>my-project</code> 앱은 monorepo에 대한 기본 프로젝트가되었으며 이제 앱 폴더 아래에 새로 추가 된 <code>my-app</code>의 동료입니다. 우리는 아래 기본 프로젝트를 다룹니다.</p>
<blockquote>
<p>표준 모드 구조를 단일레포로 변환하는 경고는 canonical Nest 프로젝트 구조를 따르는 프로젝트에만 작동합니다. 변환 중, schematic은 프로젝트의 <code>src</code> 및 <code>test</code> 폴더를 루트 <code>apps</code> 폴더 아래에 프로젝트 폴더로 이동합니다. 이 구조를 사용하지 않는 경우 변환은 실패하거나 신뢰할 수 없는 결과를 생성합니다.</p>
</blockquote>
<h2 id="workspace-projects">Workspace 프로젝트</h2>
<p>monorepo는 구성원을 관리하기 위해 작업 공간의 개념을 사용합니다. 작업 공간은 프로젝트로 구성됩니다. 프로젝트는 다음과 같습니다.</p>
<ul>
<li>애플리케이션: <code>main.ts</code> 파일을 포함하여 전체 Nest 애플리케이션, 그것을 부트 스트랩. 컴파일과 빌드 고려 사항 외에도 작업 공간 내의 애플리케이션 유형 프로젝트는 표준 모드 구조에서 애플리케이션에 동일합니다.</li>
<li><a href="#/cli/libraries">라이브러리</a>: 일반 용도의 패키지(modules, Provider, Controllers 등) 다른 프로젝트가 사용할 수 있습니다. 라이브러리는 자체에 실행할 수 없으며 <code>main.ts</code> 파일을 없습니다. 자세한 내용은 Libraries를 참조하십시오.</li>
</ul>
<p>모든 작업 공간에는 애플리케이션 유형 프로젝트가 있어야 기본 프로젝트가 있습니다. <code>nest-cli.json</code> 파일에 있는 최상위 <code>"root"</code> 속성에 의해 정의되며, 기본 프로젝트의 루트에 포인트가 됩니다. (아래 <a href="#/cli/monorepo#cli-properties">CLI 속성</a> 참조). 일반적으로, 이것은 당신이 시작된 표준 형태 신청이고 나중에 <code>nest generate app</code>를 사용하여 monorepo로 개조했습니다. 그 경우, 재산은 자동으로 채워집니다.</p>
<p><code>nest</code> 명령은 <code>nest build</code> 및 <code>nest start</code>와 같은 기본 프로젝트가 없다면 프로젝트 이름을 공급하지 않습니다.</p>
<p>예를 들어, 위의 모노레포 구조에서 실행</p>
<pre data-lang="bash"><code>$ nest start</code></pre>
<p><code>my-project</code> 앱을 시작합니다. <code>my-app</code>를 시작하려면 실행하십시오.</p>
<pre data-lang="bash"><code>$ nest start my-app</code></pre>
<h2 id="applications">응용 분야</h2>
<p>Application-type 프로젝트는 "application"이라고 알려졌으며 실행 및 배포 할 수 있는 완전한 Nest 애플리케이션입니다. <code>nest generate app</code>로 하나 생성하십시오.</p>
<p>이 명령은 표준 <code>src</code> 및 <code>test</code> 폴더를 포함하여 프로젝트 스켈레톤을 생성합니다. 표준 모드에서는 monorepo의 응용 프로젝트에는 <code>.prettierrc</code> 또는 lint 구성 파일과 같은 다른 프로젝트 구성 artifacts가 패키지 의존성 파일 (<code>package.json</code>) 및 다른 프로젝트 구성이 없습니다. 대신, 그것은 monorepo 넓은 종점 및 구성 파일을 사용합니다. <a href="https://github.com/nestjs/typescript-starter">↗ typescript starter</a></p>
<p>schematic은, 그러나, 프로젝트의 루트 폴더에 프로젝트 별 <code>tsconfig.app.json</code> 파일을 생성. 이 파일은 컴파일 출력 폴더를 포함하여 적절한 빌드 옵션을 설정합니다. 그것은 최고 수준의 (monorepo) <code>tsconfig.json</code> 파일을 확장하므로 필요한 경우 프로젝트 수준에서 글로벌 설정 monorepo-wide를 관리하고 프로젝트 레벨에서 배제 할 수 있습니다.</p>
<h2 id="libraries">라이브러리</h2>
<p><a href="#/cli/libraries">라이브러리</a> 타입 프로젝트 또는 간단히 "libraries"는 애플리케이션으로 구성해야 할 Nest 구성 요소의 패키지입니다. <code>nest generate library</code>로 하나 생성. 도서관에 속한 것을 결정하는 것은 건축 설계 결정입니다. 우리는 Libraries 장에서 깊이에 대한 라이브러리를 토론합니다.</p>
<h2 id="cli-properties">CLI 속성</h2>
<p>Nest는 <code>nest-cli.json</code> 파일에서 표준 및 모노레포 프로젝트를 구성, 빌드 및 배치해야 하는 메타데이터를 유지합니다. Nest 업데이트 이 파일은 자동으로 프로젝트를 추가하므로 일반적으로 편집 할 필요가 없습니다. 그러나, 당신은 수동으로 몇 가지 설정을 변경할 수 있습니다, 그래서 그것은 파일의 구조를 이해하는 데 도움이됩니다.</p>
<p>위의 단계 후, <code>nest-cli.json</code> 파일은 다음과 같습니다.</p>
<pre data-lang="javascript"><code>{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "apps/my-project/src",
  "compilerOptions": {
    "deleteOutDir": true,
    "builder": "rspack",
    "tsConfigPath": "apps/my-project/tsconfig.app.json"
  },
  "monorepo": true,
  "root": "apps/my-project",
  "projects": {
    "my-app": {
      "type": "application",
      "root": "apps/my-app",
      "entryFile": "main",
      "sourceRoot": "apps/my-app/src",
      "compilerOptions": {
        "tsConfigPath": "apps/my-app/tsconfig.app.json"
      }
    },
    "my-project": {
      "type": "application",
      "root": "apps/my-project",
      "entryFile": "main",
      "sourceRoot": "apps/my-project/src",
      "compilerOptions": {
        "tsConfigPath": "apps/my-project/tsconfig.app.json"
      }
    }
  }
}</code></pre>
<p>파일은 섹션으로 나뉩니다.</p>
<ul>
<li>표준과 단일성 설정 제어를 위한 최고 수준의 속성을 가진 글로벌 섹션</li>
<li>각 프로젝트에 대해 메타데이터를 가진 최상위 속성 (<code>"projects"</code>). 이 섹션은 모노레포 모드 구조에만 있습니다.</li>
</ul>
<p>최상위 속성은 다음과 같습니다.</p>
<ul>
<li><code>"collection"</code>: 구성 요소를 생성하기 위해 사용되는 schematics의 수집에 점; 당신은 일반적으로 이 값을 변경하지 않아야</li>
<li><code>"sourceRoot"</code>: 표준 모드 구조의 단일 프로젝트의 소스 코드의 루트에 포인트, 또는 monorepo 모드 구조의 기본 프로젝트</li>
<li><code>"compilerOptions"</code>: 컴파일러 옵션과 옵션 설정 지정 값을 지정하는 키와지도; 아래 세부 사항을 참조</li>
<li><code>"generateOptions"</code>: 글로벌 생성 옵션과 값을 지정하는 키와 지도를 입력하여 옵션 설정 지정; 아래 세부 정보를 참조</li>
<li><code>"monorepo"</code>: (monorepo 전용) 항상 모노레포 모드 구조에 대한 <code>true</code></li>
<li><code>"root"</code>: (monorepo 만) 기본 프로젝트의 프로젝트 루트에 포인트</li>
</ul>
<h2 id="global-compiler-options">Global 컴파일러 옵션</h2>
<p>이 속성은 컴파일러를 사용하여 컴파일러를 지정하고, 컴파일 단계에 영향을 주는 옵션으로 <code>nest build</code> 또는 <code>nest start</code>의 일부로 실행되는지 여부, 컴파일러를 사용(<code>tsc</code>, <code>swc</code>, Rspack).</p>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>속성 값 유형</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>webpack</code></td>
<td>boolean</td>
<td>webpack 기반 컴파일을 위한 레거시 플래그를 제거한다. 대신 <code>builder</code>을 사용한다.</td>
</tr>
<tr>
<td><code>tsConfigPath</code></td>
<td>string</td>
<td>(monorepo 만) <code>nest build</code> 또는 <code>nest start</code>가 <code>project</code> 옵션없이 호출 될 때 <code>tsconfig.json</code> 설정이 포함 된 파일에 포인트 (예를 들어, 기본 <code>project</code>이 내장되거나 시작될 때).</td>
</tr>
<tr>
<td><code>webpackConfigPath</code></td>
<td>string</td>
<td>웹팩 옵션에 대한 기존의 유산 경로. 대신 <code>builder.options.configPath</code>을 사용하십시오.</td>
</tr>
<tr>
<td><code>deleteOutDir</code></td>
<td>boolean</td>
<td><code>true</code>이 컴파일러가 컴파일된 경우 컴파일 출력 디렉터리를 제거한다 (<code>tsconfig.json</code>로 구성되는 경우, 기본값은 <code>./dist</code>) 매번 호출된다.</td>
</tr>
<tr>
<td><code>assets</code></td>
<td>배열</td>
<td>컴파일 단계가 시작될 때마다 비 TypeScript 자산의 자동 배포를 활성화합니다. (<code>--watch</code> 모드에서 incremental 컴파일에 배포되지 않음). 자세한 내용은 아래를 참조하십시오.</td>
</tr>
<tr>
<td><code>watchAssets</code></td>
<td>boolean</td>
<td><code>true</code>이 되면, 시계 모드에서 실행되며, 모든 비 TypeScript 자산을 시청합니다. (그 자산을 보시려면, 아래의 자산 섹션을 참조하세요.) <a href="#/cli/monorepo#assets">↗ Assets</a></td>
</tr>
<tr>
<td><code>manualRestart</code></td>
<td>boolean</td>
<td><code>true</code>이면 <code>rs</code> 단축키를 수동으로 다시 시작합니다. <code>false</code>로 기본값.</td>
</tr>
<tr>
<td><code>builder</code></td>
<td>string/object</td>
<td>Builder는 CLI를 사용하여 프로젝트 (<code>tsc</code>, <code>swc</code> 또는 <code>rspack</code>)를 컴파일합니다. Builder의 동작을 사용자 정의하려면 두 속성을 가진 객체를 전달하십시오. <code>type</code> (<code>tsc</code>), <code>swc</code>, 또는 <code>rspack</code>) 및 <code>options</code>.</td>
</tr>
<tr>
<td><code>typeCheck</code></td>
<td>boolean</td>
<td><code>true</code>이면 SWC 구동 프로젝트를 위한 유형 검사를 가능하게 합니다. (<code>builder</code>가 <code>swc</code>). <code>false</code>로 기본값.</td>
</tr>
<tr>
<td><code>emitDeclarations</code></td>
<td>boolean</td>
<td><code>true</code>이면 SWC 빌더를 사용할 때 선언 파일 (<code>.d.ts</code>)를 방출합니다. <code>false</code>에 기본값.</td>
</tr>
<tr>
<td><code>bundleDependencies</code></td>
<td>boolean/object</td>
<td><code>true</code>이면, Rspack 빌더는 <code>node_modules</code>에서 출력으로 의존성을 묶습니다. Node.js 내장 모듈, 기본 애드온 패키지, <code>swagger-ui-dist</code>(그 파일은 실행시 디스크에서 읽습니다). 이 외부 유지하고 번들 옆에 <code>package.json</code> 방출 된에 핀이 져 있으므로 출력 디렉터리에서 <code>npm install --omit=dev</code>를 실행하면됩니다. 외부 패키지를 유지하려면 대신 객체를 전달하십시오. <code>{ "exclude": ["typeorm"] }</code>. 다른 빌더와 아무런 영향을 미치지 않습니다. <code>false</code>에 기본값.</td>
</tr>
<tr>
<td><code>includeLibraryAssets</code></td>
<td>배열</td>
<td>(monorepo 만) 이 애플리케이션을 구축 할 때 자산이 복사 될 수 있는 라이브러리 프로젝트 이름 목록.</td>
</tr>
</tbody></table>
<blockquote>
<p>monorepo 모드에서 경고, 프로젝트의 <code>compilerOptions</code>는 최상위 <code>compilerOptions</code>과 병합되지 않습니다. 예를 들어, 프로젝트 레벨 <code>assets</code> 배열은 대신 <code>assets</code> 배열을 대체합니다. 애플리케이션을 구축 할 때 라이브러리 <code>assets</code>를 복사하려면 <code>includeLibraryAssets</code>의 라이브러리를 나열하십시오.</p>
</blockquote>
<h2 id="global-generate-options">Global generate 옵션</h2>
<p>이 속성은 <code>nest generate</code> 명령의 기본 옵션을 지정합니다.</p>
<table>
<thead>
<tr>
<th>속성 이름</th>
<th>속성 값 유형</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>spec</code></td>
<td>boolean 또는 객체</td>
<td>값이 불린이라면 <code>true</code>은 <code>spec</code> 세대를 기본적으로 활성화하고 <code>false</code>가 비활성화합니다. 명령줄에 전달된 플래그는 프로젝트 별 <code>generateOptions</code> 설정(아래 참조)을 실행하는 것과 같이 이 설정을 무시합니다. 값이 객체라면 각 키는 schematic 이름이며, boolean 값은 schematic을 위한 기본 <code>spec</code> 생성을 활성화하거나 비활성화합니다.</td>
</tr>
<tr>
<td><code>flat</code></td>
<td>boolean</td>
<td><code>true</code>이면, 모든 명령이 평평한 구조를 생성합니다.</td>
</tr>
</tbody></table>
<p>다음 예제는 모든 프로젝트에 기본으로 boolean 값을 disable spec file generation를 사용한다:</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "spec": false
  },
  ...
}</code></pre>
<p>다음 예제는 boolean 값을 사용하여 평평한 파일 생성을 모든 프로젝트에 대한 기본으로 만듭니다.</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "flat": true
  },
  ...
}</code></pre>
<p>다음 예에서 <code>spec</code> 파일 생성은 <code>service</code> schematics (예 : <code>nest generate service...</code>)에서만 사용 가능합니다.</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "spec": {
      "service": false
    }
  },
  ...
}</code></pre>
<blockquote>
<p><code>spec</code>을 객체로 지정할 때, <code>s</code>chematic 키는 별명을 지원하지 않습니다. 예를 들어 <code>service: false</code>를 설정한 경우, alia<code>s</code> <code>s</code>를 통해 서비스를 생성하면 <code>spec</code> 파일은 여전히 생성됩니다. <code>s</code>chematic 이름과 별명을 모두 다루기 위해, 아래에 표시된 것과 같이 둘 다 지정하십시오.</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "spec": {
      "service": false,
      "s": false
    }
  },
  ...
}</code></pre>
</blockquote>
<h2 id="project-specific-generate-options">Project-specific 생성 옵션</h2>
<p>글로벌 생성 옵션 외에도 프로젝트 별 생성 옵션을 지정할 수 있습니다. 그들은 글로벌 옵션과 같은 형식을 사용하지만, 각 프로젝트에 직접 설정.</p>
<p>Project-specific는 옵션을 override 글로벌 생성 옵션으로 만듭니다.</p>
<pre data-lang="javascript"><code>{
  "projects": {
    "cats-project": {
      "generateOptions": {
        "spec": {
          "service": false
        }
      },
      ...
    }
  },
  ...
}</code></pre>
<blockquote>
<p>경고 생성 옵션은 다음 순서에 적용됩니다 : 명령줄에 전달 된 옵션은 프로젝트 별 옵션을 통해 우선 순위를 잡습니다.</p>
</blockquote>
<h2 id="specified-compiler">Specified 컴파일러</h2>
<p>표준 모드 및 monorepo 모드는 다른 기본 컴파일러를 사용하므로, 더 큰 프로젝트 (모노레포에서 더 많은 일반적인), Rspack은 빌드 시간을 크게 줄이고 모든 프로젝트 구성 요소를 묶는 단일 파일을 생산할 수 있습니다. 대신 개별 파일을 생성하려면, Builder를 <code>tsc</code> 또는 <code>swc</code>로 설정합니다.</p>
<h2 id="assets">Assets</h2>
<p>TypeScript 컴파일은 지정된 출력 디렉터리에 컴파일러 출력(<code>.js</code> 및 <code>.d.ts</code> 파일)을 자동으로 배포합니다. <code>.graphql</code> 파일, 이미지, <code>.html</code> 파일 및 기타 자산과 같은 비 TypeScript 파일을 배포하는 것도 편리합니다. <code>nest build</code> (과 어떤 초기 컴파일 단계)를 경량 개발 빌드 단계로 치료할 수 있도록, 당신은 비 TypeScript 파일을 편집하고 그것을 테스트. 자산은 <code>src</code> 폴더에 있어야 합니다. 그렇지 않으면, 복사되지 않습니다.</p>
<p><code>assets</code> 키의 값은 파일 배포를 지정하는 요소의 배열입니다. 요소는 <code>glob</code>-like 파일 specs와 간단한 문자열이 될 수 있습니다. 예를 들어:</p>
<pre data-lang="typescript"><code>"assets": ["**/*.graphql"],
"watchAssets": true,</code></pre>
<p>미세 제어의 경우, 요소는 다음과 같은 키로 객체가 될 수 있습니다.</p>
<ul>
<li><code>"include"</code>: <code>glob</code>-like 파일 사양은 자산에 배포됩니다.</li>
<li>"<strong>exclude</strong>": <code>glob</code>와 같은 파일 사양은 <code>include</code> 목록에서 제외</li>
<li><code>"outDir"</code>: 경로 (근법 폴더에 대한 관계) 자산을 배포합니다. 컴파일러 출력을 위해 구성된 출력 디렉터리에 기본값.</li>
<li><code>"watchAssets"</code>: 불린; <code>true</code>가 시계 형태에서 실행하면 지정된 자산을 보며</li>
</ul>
<p>예를 들면:</p>
<pre data-lang="typescript"><code>"assets": [
  { "include": "**/*.graphql", "exclude": "**/omitted.graphql", "watchAssets": true },
]</code></pre>
<blockquote>
<p><code>watchAssets</code>을 <code>compilerOptions</code>로 설정하면 <code>assets</code> 속성 내에서 <code>watchAssets</code> 설정을 덮습니다.</p>
</blockquote>
<h2 id="project-properties">Project 속성</h2>
<p>이 요소는 monorepo 모드 구조에서만 존재합니다. Nest가 프로젝트와 Monorepo 내의 구성 옵션을 찾을 수 있도록하기 때문에 이러한 특성을 수정하지 않아야합니다.</p>
`,
  en: `<p>Nest has two modes for organizing code:</p>
<ul>
<li><strong>standard mode</strong>: suited to individual, project-focused applications that have their own dependencies and settings and don't need to optimize for sharing modules or for complex builds. This is the default mode.</li>
<li><strong>monorepo mode</strong>: treats code artifacts as part of a lightweight <strong>monorepo</strong>, and may be more appropriate for teams of developers and/or multi-project environments. It automates parts of the build process to make it easy to create and compose modular components. It promotes code reuse, makes integration testing easier, makes it easy to share project-wide artifacts such as lint rules and other configuration policies, and is easier to use than alternatives such as Git submodules. Monorepo mode uses the concept of a <strong>workspace</strong>, represented in the <code>nest-cli.json</code> file, to coordinate the relationships between the components of the monorepo.</li>
</ul>
<p>Virtually all of Nest's features are independent of your code organization mode. The <strong>only</strong> effect of this choice is how your projects are composed and how build artifacts are generated. All other functionality, from the CLI to core modules to add-on modules, works the same in either mode.</p>
<p>You can also switch from <strong>standard mode</strong> to <strong>monorepo mode</strong> at any time, so you can delay this decision until the benefits of one approach or the other become clearer.</p>
<h2 id="standard-mode">Standard mode</h2>
<p>When you run <code>nest new</code>, Nest creates a new <strong>project</strong> using a built-in schematic. Nest does the following:</p>
<ol>
<li>Creates a new folder named after the <code>name</code> argument you pass to <code>nest new</code>.</li>
<li>Populates that folder with the default files of a minimal Nest application. You can examine these files in the <a href="https://github.com/nestjs/typescript-starter">typescript-starter</a> repository.</li>
<li>Adds files such as <code>nest-cli.json</code>, <code>package.json</code>, and <code>tsconfig.json</code> that configure the tools for compiling, testing, and serving your application.</li>
</ol>
<p>From there, you can modify the starter files, add new components and dependencies (e.g., <code>npm install</code>), and develop your application as described in the rest of this documentation.</p>
<h2 id="monorepo-mode">Monorepo mode</h2>
<p>To enable monorepo mode, start with a <em>standard mode</em> structure and add <strong>projects</strong>. A project can be a full <strong>application</strong> (which you add to the workspace with <code>nest generate app</code>) or a <strong>library</strong> (which you add with <code>nest generate library</code>). We discuss these project types below. The key point for now is that the <strong>act of adding a project</strong> to an existing standard mode structure <strong>converts it</strong> to monorepo mode. Let's look at an example.</p>
<p>If we run:</p>
<pre data-lang="bash"><code>$ nest new my-project</code></pre>
<p>we get a <em>standard mode</em> structure with the following folders and files:</p>
<div class="file-tree">
<div class="item">node_modules</div>
<div class="item">src</div>
<div class="children">
<div class="item">app.controller.ts</div>
<div class="item">app.module.ts</div>
<div class="item">app.service.ts</div>
<div class="item">main.ts</div>
</div>
<div class="item">nest-cli.json</div>
<div class="item">package.json</div>
<div class="item">tsconfig.json</div>
<div class="item">lint config</div>
</div>
<p>We can convert this to a monorepo mode structure as follows:</p>
<pre data-lang="bash"><code>$ cd my-project
$ nest generate app my-app</code></pre>
<p>At this point, <code>nest</code> converts the existing structure to a <strong>monorepo mode</strong> structure, which results in a few important changes. The folder structure now looks like this:</p>
<div class="file-tree">
<div class="item">apps</div>
<div class="children">
<div class="item">my-app</div>
<div class="children">
<div class="item">src</div>
<div class="children">
<div class="item">my-app.controller.ts</div>
<div class="item">my-app.module.ts</div>
<div class="item">my-app.service.ts</div>
<div class="item">main.ts</div>
</div>
<div class="item">tsconfig.app.json</div>
</div>
<div class="item">my-project</div>
<div class="children">
<div class="item">src</div>
<div class="children">
<div class="item">app.controller.ts</div>
<div class="item">app.module.ts</div>
<div class="item">app.service.ts</div>
<div class="item">main.ts</div>
</div>
<div class="item">tsconfig.app.json</div>
</div>
</div>
<div class="item">nest-cli.json</div>
<div class="item">package.json</div>
<div class="item">tsconfig.json</div>
<div class="item">lint config</div>
</div>
<p>The <code>generate app</code> schematic has reorganized the code: it moved each <strong>application</strong> project under the <code>apps</code> folder and added a project-specific <code>tsconfig.app.json</code> file to each project's root folder. Our original <code>my-project</code> app has become the <strong>default project</strong> for the monorepo, and is now a peer of the newly added <code>my-app</code>, under the <code>apps</code> folder. We cover default projects below.</p>
<blockquote>
<p><strong>Warning</strong> Converting a standard mode structure to a monorepo only works for projects that follow the canonical Nest project structure. During conversion, the schematic moves the project's <code>src</code> and <code>test</code> folders into a project folder beneath the root <code>apps</code> folder. If a project doesn't use this structure, the conversion fails or produces unreliable results.</p>
</blockquote>
<h2 id="workspace-projects">Workspace projects</h2>
<p>A monorepo uses the concept of a workspace to manage its members. Workspaces are composed of <strong>projects</strong>. A project is either:</p>
<ul>
<li>an <strong>application</strong>: a full Nest application, including a <code>main.ts</code> file that bootstraps it. Aside from compile and build considerations, an application-type project within a workspace is functionally identical to an application in a <em>standard mode</em> structure.</li>
<li>a <strong>library</strong>: a package of general-purpose features (modules, providers, controllers, etc.) that other projects can use. A library cannot run on its own and has no <code>main.ts</code> file. See <a href="#/cli/libraries">Libraries</a> for details.</li>
</ul>
<p>Every workspace has a <strong>default project</strong>, which should be an application-type project. It is defined by the top-level <code>"root"</code> property in the <code>nest-cli.json</code> file, which points at the root of the default project (see <a href="#/cli/monorepo#cli-properties">CLI properties</a> below). Usually, this is the <strong>standard mode</strong> application you started with and later converted to a monorepo using <code>nest generate app</code>. In that case, the property is populated automatically.</p>
<p><code>nest</code> commands such as <code>nest build</code> and <code>nest start</code> use the default project when you don't supply a project name.</p>
<p>For example, in the monorepo structure above, running</p>
<pre data-lang="bash"><code>$ nest start</code></pre>
<p>starts the <code>my-project</code> app. To start <code>my-app</code>, run:</p>
<pre data-lang="bash"><code>$ nest start my-app</code></pre>
<h2 id="applications">Applications</h2>
<p>Application-type projects, informally called "applications", are complete Nest applications that you can run and deploy. You generate one with <code>nest generate app</code>.</p>
<p>This command generates a project skeleton, including the standard <code>src</code> and <code>test</code> folders from the <a href="https://github.com/nestjs/typescript-starter">typescript starter</a>. Unlike in standard mode, an application project in a monorepo has no package dependency file (<code>package.json</code>) and no other project configuration artifacts, such as <code>.prettierrc</code> or the lint configuration file. Instead, it uses the monorepo-wide dependencies and configuration files.</p>
<p>The schematic does, however, generate a project-specific <code>tsconfig.app.json</code> file in the project's root folder. This file sets the appropriate build options, including the compilation output folder. It extends the top-level (monorepo) <code>tsconfig.json</code> file, so you can manage global settings monorepo-wide and override them at the project level when needed.</p>
<h2 id="libraries">Libraries</h2>
<p>Library-type projects, or simply "libraries", are packages of Nest components that must be composed into applications to run. You generate one with <code>nest generate library</code>. Deciding what belongs in a library is an architectural design decision. We discuss libraries in depth in the <a href="#/cli/libraries">Libraries</a> chapter.</p>
<h2 id="cli-properties">CLI properties</h2>
<p>Nest keeps the metadata needed to organize, build, and deploy both standard and monorepo projects in the <code>nest-cli.json</code> file. Nest updates this file automatically as you add projects, so you usually don't have to edit it. However, you may want to change some settings manually, so it helps to understand the file's structure.</p>
<p>After the steps above, the <code>nest-cli.json</code> file looks like this:</p>
<pre data-lang="javascript"><code>{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "apps/my-project/src",
  "compilerOptions": {
    "deleteOutDir": true,
    "builder": "rspack",
    "tsConfigPath": "apps/my-project/tsconfig.app.json"
  },
  "monorepo": true,
  "root": "apps/my-project",
  "projects": {
    "my-app": {
      "type": "application",
      "root": "apps/my-app",
      "entryFile": "main",
      "sourceRoot": "apps/my-app/src",
      "compilerOptions": {
        "tsConfigPath": "apps/my-app/tsconfig.app.json"
      }
    },
    "my-project": {
      "type": "application",
      "root": "apps/my-project",
      "entryFile": "main",
      "sourceRoot": "apps/my-project/src",
      "compilerOptions": {
        "tsConfigPath": "apps/my-project/tsconfig.app.json"
      }
    }
  }
}</code></pre>
<p>The file is divided into sections:</p>
<ul>
<li>a global section with top-level properties that control standard and monorepo-wide settings</li>
<li>a top-level property (<code>"projects"</code>) with metadata about each project. This section is present only in monorepo mode structures.</li>
</ul>
<p>The top-level properties are as follows:</p>
<ul>
<li><code>"collection"</code>: points at the collection of schematics used to generate components; you generally shouldn't change this value</li>
<li><code>"sourceRoot"</code>: points at the root of the source code for the single project in standard mode structures, or the <em>default project</em> in monorepo mode structures</li>
<li><code>"compilerOptions"</code>: a map with keys specifying compiler options and values specifying the option setting; see details below</li>
<li><code>"generateOptions"</code>: a map with keys specifying global generate options and values specifying the option setting; see details below</li>
<li><code>"monorepo"</code>: (monorepo only) always <code>true</code> for a monorepo mode structure</li>
<li><code>"root"</code>: (monorepo only) points at the project root of the <em>default project</em></li>
</ul>
<h2 id="global-compiler-options">Global compiler options</h2>
<p>These properties specify the compiler to use, as well as options that affect <strong>any</strong> compilation step, whether it runs as part of <code>nest build</code> or <code>nest start</code>, and whichever compiler you use (<code>tsc</code>, <code>swc</code>, or Rspack).</p>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Property Value Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>webpack</code></td>
<td>boolean</td>
<td>Deprecated legacy flag for webpack-based compilation. Use <code>builder</code> instead.</td>
</tr>
<tr>
<td><code>tsConfigPath</code></td>
<td>string</td>
<td>(<strong>monorepo only</strong>) Points at the file containing the <code>tsconfig.json</code> settings that will be used when <code>nest build</code> or <code>nest start</code> is called without a <code>project</code> option (e.g., when the default project is built or started).</td>
</tr>
<tr>
<td><code>webpackConfigPath</code></td>
<td>string</td>
<td>Deprecated legacy path for webpack options. Use <code>builder.options.configPath</code> instead.</td>
</tr>
<tr>
<td><code>deleteOutDir</code></td>
<td>boolean</td>
<td>If <code>true</code>, the compiler first removes the compilation output directory (as configured in <code>tsconfig.json</code>; the default is <code>./dist</code>) every time it is invoked.</td>
</tr>
<tr>
<td><code>assets</code></td>
<td>array</td>
<td>Enables automatic distribution of non-TypeScript assets whenever a compilation step begins (assets are <strong>not</strong> distributed on incremental compiles in <code>--watch</code> mode). See below for details.</td>
</tr>
<tr>
<td><code>watchAssets</code></td>
<td>boolean</td>
<td>If <code>true</code>, runs in watch mode, watching <strong>all</strong> non-TypeScript assets. (For finer-grained control over which assets to watch, see the <a href="#/cli/monorepo#assets">Assets</a> section below.)</td>
</tr>
<tr>
<td><code>manualRestart</code></td>
<td>boolean</td>
<td>If <code>true</code>, enables the <code>rs</code> shortcut to restart the server manually. Defaults to <code>false</code>.</td>
</tr>
<tr>
<td><code>builder</code></td>
<td>string/object</td>
<td>The builder the CLI uses to compile the project (<code>tsc</code>, <code>swc</code>, or <code>rspack</code>). To customize the builder's behavior, pass an object with two attributes: <code>type</code> (<code>tsc</code>, <code>swc</code>, or <code>rspack</code>) and <code>options</code>.</td>
</tr>
<tr>
<td><code>typeCheck</code></td>
<td>boolean</td>
<td>If <code>true</code>, enables type checking for SWC-driven projects (when <code>builder</code> is <code>swc</code>). Defaults to <code>false</code>.</td>
</tr>
<tr>
<td><code>emitDeclarations</code></td>
<td>boolean</td>
<td>If <code>true</code>, emits declaration files (<code>.d.ts</code>) when using the SWC builder. Defaults to <code>false</code>.</td>
</tr>
<tr>
<td><code>bundleDependencies</code></td>
<td>boolean/object</td>
<td>If <code>true</code>, the Rspack builder bundles the dependencies from <code>node_modules</code> into the output, except Node.js built-in modules, packages with native addons, and <code>swagger-ui-dist</code> (its files are read from disk at runtime). These stay external and are pinned in a <code>package.json</code> emitted next to the bundle, so running <code>npm install --omit=dev</code> in the output directory installs only them. To keep more packages external, pass an object instead: <code>{ "exclude": ["typeorm"] }</code>. Has no effect with other builders. Defaults to <code>false</code>.</td>
</tr>
<tr>
<td><code>includeLibraryAssets</code></td>
<td>array</td>
<td>(<strong>monorepo only</strong>) List of library project names whose assets should also be copied when building this application.</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Warning</strong> In monorepo mode, a project's <code>compilerOptions</code> are not merged with the top-level <code>compilerOptions</code>. For example, a project-level <code>assets</code> array replaces the top-level <code>assets</code> array instead of adding to it. To also copy a library's assets when building an application, list the library in <code>includeLibraryAssets</code>.</p>
</blockquote>
<h2 id="global-generate-options">Global generate options</h2>
<p>These properties specify the default options for the <code>nest generate</code> command.</p>
<table>
<thead>
<tr>
<th>Property Name</th>
<th>Property Value Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>spec</code></td>
<td>boolean <em>or</em> object</td>
<td>If the value is a boolean, <code>true</code> enables <code>spec</code> generation by default and <code>false</code> disables it. A flag passed on the command line overrides this setting, as does a project-specific <code>generateOptions</code> setting (see below). If the value is an object, each key is a schematic name, and its boolean value enables or disables default spec generation for that schematic.</td>
</tr>
<tr>
<td><code>flat</code></td>
<td>boolean</td>
<td>If <code>true</code>, all generate commands generate a flat structure.</td>
</tr>
</tbody></table>
<p>The following example uses a boolean value to disable spec file generation by default for all projects:</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "spec": false
  },
  ...
}</code></pre>
<p>The following example uses a boolean value to make flat file generation the default for all projects:</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "flat": true
  },
  ...
}</code></pre>
<p>In the following example, <code>spec</code> file generation is disabled only for <code>service</code> schematics (e.g., <code>nest generate service...</code>):</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "spec": {
      "service": false
    }
  },
  ...
}</code></pre>
<blockquote>
<p><strong>Warning</strong> When you specify <code>spec</code> as an object, the schematic keys don't support aliases. For example, if you set <code>service: false</code> and then generate a service through its alias <code>s</code>, the spec file is still generated. To cover both the schematic name and its alias, specify both, as shown below.</p>
<pre data-lang="javascript"><code>{
  "generateOptions": {
    "spec": {
      "service": false,
      "s": false
    }
  },
  ...
}</code></pre>
</blockquote>
<h2 id="project-specific-generate-options">Project-specific generate options</h2>
<p>In addition to global generate options, you can specify project-specific generate options. They use the same format as the global options, but you set them directly on each project.</p>
<p>Project-specific generate options override global generate options.</p>
<pre data-lang="javascript"><code>{
  "projects": {
    "cats-project": {
      "generateOptions": {
        "spec": {
          "service": false
        }
      },
      ...
    }
  },
  ...
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Generate options are applied in the following order of precedence: options passed on the command line take precedence over project-specific options, which in turn override global options.</p>
</blockquote>
<h2 id="specified-compiler">Specified compiler</h2>
<p>Standard mode and monorepo mode use different default compilers because, for larger projects (more typical in a monorepo), Rspack can significantly reduce build times and produces a single file that bundles all project components together. To generate individual files instead, set the builder to <code>tsc</code> or <code>swc</code>.</p>
<h2 id="assets">Assets</h2>
<p>TypeScript compilation automatically distributes compiler output (<code>.js</code> and <code>.d.ts</code> files) to the specified output directory. It can also be convenient to distribute non-TypeScript files, such as <code>.graphql</code> files, images, <code>.html</code> files, and other assets. This lets you treat <code>nest build</code> (and any initial compilation step) as a lightweight <strong>development build</strong> step, in which you edit non-TypeScript files and compile and test iteratively.
Assets must be located in the <code>src</code> folder; otherwise, they are not copied.</p>
<p>The value of the <code>assets</code> key is an array of elements that specify the files to distribute. The elements can be simple strings with <code>glob</code>-like file specs, for example:</p>
<pre data-lang="typescript"><code>"assets": ["**/*.graphql"],
"watchAssets": true,</code></pre>
<p>For finer control, the elements can be objects with the following keys:</p>
<ul>
<li><code>"include"</code>: <code>glob</code>-like file specifications for the assets to be distributed</li>
<li><code>"exclude"</code>: <code>glob</code>-like file specifications for assets to <strong>exclude</strong> from the <code>include</code> list</li>
<li><code>"outDir"</code>: the path (relative to the root folder) to distribute the assets to. Defaults to the output directory configured for compiler output.</li>
<li><code>"watchAssets"</code>: boolean; if <code>true</code>, runs in watch mode, watching the specified assets</li>
</ul>
<p>For example:</p>
<pre data-lang="typescript"><code>"assets": [
  { "include": "**/*.graphql", "exclude": "**/omitted.graphql", "watchAssets": true },
]</code></pre>
<blockquote>
<p><strong>Warning</strong> Setting <code>watchAssets</code> in a top-level <code>compilerOptions</code> property overrides any <code>watchAssets</code> settings within the <code>assets</code> property.</p>
</blockquote>
<h2 id="project-properties">Project properties</h2>
<p>This element exists only in monorepo mode structures. You generally shouldn't edit these properties, because Nest uses them to locate projects and their configuration options within the monorepo.</p>
`
})
