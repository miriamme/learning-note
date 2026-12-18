registerDocument("/faq/versions", {
  ko: `<p>이 페이지는 Node.js와 RxJS 버전의 각 주요 버전의 Nest가 작동하고, 다음으로 하나의 주요 버전에서 프로젝트를 이동하는 방법을 설명합니다.</p>
<p>프로젝트 사용 버전을 확인하려면 루트 디렉터리에서 <code>nest info</code>을 실행하거나 <code>@nestjs/core</code> 버전에서 <code>package.json</code>를 찾습니다.</p>
<h2 id="compatibility-table">호환성 테이블</h2>
<table>
<thead>
<tr>
<th>Nest</th>
<th>Node.js</th>
<th>RxJS</th>
<th>출시 된 설명.</th>
</tr>
</thead>
<tbody><tr>
<td>12.x</td>
<td>v20.19+ 또는 v22.12+ 22.x 라인에</td>
<td>7.1+</td>
<td>8 월 2026에</td>
</tr>
<tr>
<td>11.x</td>
<td>v20 +</td>
<td>7.1+</td>
<td>1 월 2025에</td>
</tr>
<tr>
<td>10.x</td>
<td>v16+</td>
<td>7.1+</td>
<td>6 월 2023에</td>
</tr>
<tr>
<td>9.x</td>
<td>v12 +를 설명합니다. v13을 제외한.</td>
<td>7.1+</td>
<td>7 월 2022에</td>
</tr>
<tr>
<td>8.x</td>
<td>v10.13 +를 설명합니다. v13을 제외한.</td>
<td>7.1+</td>
<td>2021 년 7 월</td>
</tr>
</tbody></table>
<p><strong>Node.js</strong> 컬럼은 각 주요 버전의 문서가 애플리케이션을 실행하도록 요청하는 버전을 보여줍니다. Nest 12에서 CLI의 발전기 (<code>nest new</code>, <code>nest generate</code> 및 <code>nest upgrade</code>)는 그보다 더 새로운 릴리스가 필요합니다. 세부 사항에 대한 <a href="#/migration-guide">마이그레이션 가이드</a>에 Node.js 요구 사항을 참조하십시오.</p>
<p><strong>RxJS</strong> 열은 <code>@nestjs/core</code>와 <code>@nestjs/common</code>의 <code>rxjs</code> 동료 의존성 범위를 보여줍니다. 이는 <code>^7.1.0</code>이 모든 버전에서 보여줍니다.</p>
<p><code>@nestjs/config</code> 또는 <code>@nestjs/swagger</code>와 같은 Companion 패키지는 자체 릴리스 라인을 따르십시오. <code>peerDependencies</code>가 프로젝트에 <code>@nestjs/core</code> 및 <code>@nestjs/common</code>의 주요 버전을 수락하는 릴리스를 사용하십시오.</p>
<h2 id="moving-between-major-versions">주요 버전과의 이동</h2>
<p>각 마이그레이션 가이드는 하나의 주요 버전에서 다음 단계로 다룹니다. 이 사이트는 항상 최신 단계에 대한 가이드를 보여줍니다. 이전 단계의 가이드는 버전의 아카이브 문서에 남아 그들은 다음과 같이 업그레이드:</p>
<table>
<thead>
<tr>
<th>From</th>
<th>To</th>
<th>마이그레이션 가이드</th>
</tr>
</thead>
<tbody><tr>
<td>v11</td>
<td>v12</td>
<td><a href="#/migration-guide">마이그레이션 가이드</a></td>
</tr>
<tr>
<td>v10</td>
<td>v11</td>
<td><a href="https://docs.nestjs.com/v11/migration-guide">docs.nestjs.com/v11/migration-guide</a></td>
</tr>
<tr>
<td>v9</td>
<td>v10</td>
<td><a href="https://docs.nestjs.com/v10/migration-guide">docs.nestjs.com/v10/migration-guide</a></td>
</tr>
<tr>
<td>v8</td>
<td>v9</td>
<td><a href="https://docs.nestjs.com/v9/migration-guide">docs.nestjs.com/v9/migration-guide</a></td>
</tr>
<tr>
<td>v7</td>
<td>v8</td>
<td><a href="https://docs.nestjs.com/v8/migration-guide">docs.nestjs.com/v8/migration-guide</a></td>
</tr>
</tbody></table>
<p>각 가이드는 두 개의 인접한 주요 버전 사이의 변화를 설명하기 때문에, 한 번에 하나의 주요 버전 뒤에 여러 버전의 프로젝트를 업그레이드합니다. 주문 가이드를 따라 다음 단계를 시작하기 전에 응용 빌드 및 테스트 패스를 확인하십시오. 각 단계 전에 Node.js 버전이 위의 표의 대상 행에 일치한다는 것을 확인하십시오.</p>
<p>v11에서 v12로 단계에 대해 CLI는 <a href="#/cli/usages#nest-upgrade">nest upgrade</a> 명령을 제공하여 패키지를 업데이트하고 마이그레이션의 기계적 부분을 적용합니다. 자세한 내용은 <code>nest upgrade</code> 참조. 명령은 v11보다 이전 프로젝트에서 실행되지 않습니다. 그래서 v11에 그런 프로젝트를 먼저 가져다줍니다.</p>
<p>이전 단계의 경우 패키지를 직접 업데이트하십시오. 프레임워크 패키지 (<code>@nestjs/core</code>, <code>@nestjs/common</code>, <code>@nestjs/testing</code> 및 <code>@nestjs/platform-*</code>, <code>@nestjs/microservices</code> 및 <code>@nestjs/websockets</code> 패키지 사용)뿐만 아니라 <code>@nestjs/cli</code> 및 <code>@nestjs/schematics</code>, Nest의 주요 버전 번호를 공유합니다. 단일 명령의 대상 주요 버전으로 이동하므로 npm은 동료의 의존도를 해결합니다. npm은 <code>package.json</code> 섹션에서 각 패키지를 이미 유지하십시오. 예를 들어, v10에서 v11로:</p>
<pre data-lang="bash"><code>$ npm i @nestjs/core@11 @nestjs/common@11 @nestjs/platform-express@11 @nestjs/testing@11 @nestjs/cli@11 @nestjs/schematics@11</code></pre>
<blockquote>
<p><code>@nestjs/config</code> 또는 <code>@nestjs/swagger</code>와 같은 프로젝트에서 다른 패키지가 있다면 <code>peerDependencies</code>의 대상 주요 버전을 수락하지 않습니다. npm은 동료의 의존성 충돌을보고합니다. 해당 패키지를 동일한 명령으로 추가하면, 대상 주요 버전을 수용하는 해제에서. 릴리스가 허용되는 것을 보려면 <code>npm view &lt;package&gt;@&lt;version&gt; peerDependencies</code>를 실행하십시오.</p>
</blockquote>
<h2 id="older-major-versions">이전 버전에</h2>
<p>이전 주요 버전의 문서, v4로 돌아가, 자신의 경로에서 사용할 수 있습니다, 예를 들어 <a href="https://docs.nestjs.com/v11">docs.nestjs.com/v11</a> 또는 docs.Nestjs.com / v10. <a href="https://docs.nestjs.com/v10">↗ docs.nestjs.com/v10</a></p>
`,
  en: `<p>This page lists the Node.js and RxJS versions that each major version of Nest works with, and explains how to move a project from one major version to the next.</p>
<p>To check which version a project uses, run <code>nest info</code> in its root directory, or look at the <code>@nestjs/core</code> version in <code>package.json</code>.</p>
<h2 id="compatibility-table">Compatibility table</h2>
<table>
<thead>
<tr>
<th>Nest</th>
<th>Node.js</th>
<th>RxJS</th>
<th>Released</th>
</tr>
</thead>
<tbody><tr>
<td>12.x</td>
<td>v20.19+, or v22.12+ on the 22.x line</td>
<td>7.1+</td>
<td>August 2026</td>
</tr>
<tr>
<td>11.x</td>
<td>v20+</td>
<td>7.1+</td>
<td>January 2025</td>
</tr>
<tr>
<td>10.x</td>
<td>v16+</td>
<td>7.1+</td>
<td>June 2023</td>
</tr>
<tr>
<td>9.x</td>
<td>v12+, except v13</td>
<td>7.1+</td>
<td>July 2022</td>
</tr>
<tr>
<td>8.x</td>
<td>v10.13+, except v13</td>
<td>7.1+</td>
<td>July 2021</td>
</tr>
</tbody></table>
<p>The <strong>Node.js</strong> column shows the version that the documentation of each major version asks for to run an application. In Nest 12, the CLI's generators (<code>nest new</code>, <code>nest generate</code>, and <code>nest upgrade</code>) need a newer release than that. See Node.js requirements in the <a href="#/migration-guide">migration guide</a> for details.</p>
<p>The <strong>RxJS</strong> column shows the <code>rxjs</code> peer dependency range of <code>@nestjs/core</code> and <code>@nestjs/common</code>, which is <code>^7.1.0</code> in all of these versions.</p>
<p>Companion packages, such as <code>@nestjs/config</code> or <code>@nestjs/swagger</code>, follow their own release lines. Use a release whose <code>peerDependencies</code> accept the major version of <code>@nestjs/core</code> and <code>@nestjs/common</code> that your project is on.</p>
<h2 id="moving-between-major-versions">Moving between major versions</h2>
<p>Each migration guide covers a single step, from one major version to the next. This site always shows the guide for the latest step. The guides for earlier steps remain in the archived documentation of the version they upgrade to:</p>
<table>
<thead>
<tr>
<th>From</th>
<th>To</th>
<th>Migration guide</th>
</tr>
</thead>
<tbody><tr>
<td>v11</td>
<td>v12</td>
<td><a href="#/migration-guide">Migration guide</a></td>
</tr>
<tr>
<td>v10</td>
<td>v11</td>
<td><a href="https://docs.nestjs.com/v11/migration-guide">docs.nestjs.com/v11/migration-guide</a></td>
</tr>
<tr>
<td>v9</td>
<td>v10</td>
<td><a href="https://docs.nestjs.com/v10/migration-guide">docs.nestjs.com/v10/migration-guide</a></td>
</tr>
<tr>
<td>v8</td>
<td>v9</td>
<td><a href="https://docs.nestjs.com/v9/migration-guide">docs.nestjs.com/v9/migration-guide</a></td>
</tr>
<tr>
<td>v7</td>
<td>v8</td>
<td><a href="https://docs.nestjs.com/v8/migration-guide">docs.nestjs.com/v8/migration-guide</a></td>
</tr>
</tbody></table>
<p>Because each guide only describes the changes between two adjacent major versions, upgrade a project that is several versions behind <strong>one major version at a time</strong>. Follow the guides in order, and make sure the application builds and its tests pass before you start the next step. Before each step, check that your Node.js version matches the target row of the table above.</p>
<p>For the step from v11 to v12, the CLI provides the <code>nest upgrade</code> command, which updates your packages and applies the mechanical parts of the migration. See <a href="#/cli/usages#nest-upgrade">nest upgrade</a> for details. The command doesn't run on a project older than v11, so bring such a project to v11 first.</p>
<p>For the earlier steps, update the packages yourself. The framework packages (<code>@nestjs/core</code>, <code>@nestjs/common</code>, <code>@nestjs/testing</code>, and the <code>@nestjs/platform-*</code>, <code>@nestjs/microservices</code>, and <code>@nestjs/websockets</code> packages you use), as well as <code>@nestjs/cli</code> and <code>@nestjs/schematics</code>, share the major version number of Nest. Move them to the target major version in a single command, so that npm resolves their peer dependencies together. npm keeps each package in the <code>package.json</code> section it is already in. For example, from v10 to v11:</p>
<pre data-lang="bash"><code>$ npm i @nestjs/core@11 @nestjs/common@11 @nestjs/platform-express@11 @nestjs/testing@11 @nestjs/cli@11 @nestjs/schematics@11</code></pre>
<blockquote>
<p><strong>Hint</strong> If another package in your project, such as <code>@nestjs/config</code> or <code>@nestjs/swagger</code>, doesn't accept the target major version in its <code>peerDependencies</code>, npm reports a peer dependency conflict for it. Add that package to the same command, at a release that accepts the target major version. To see what a release accepts, run <code>npm view &lt;package&gt;@&lt;version&gt; peerDependencies</code>.</p>
</blockquote>
<h2 id="older-major-versions">Older major versions</h2>
<p>The documentation for previous major versions, back to v4, remains available under their own paths, for example <a href="https://docs.nestjs.com/v11">docs.nestjs.com/v11</a> or <a href="https://docs.nestjs.com/v10">docs.nestjs.com/v10</a>.</p>
`
})
