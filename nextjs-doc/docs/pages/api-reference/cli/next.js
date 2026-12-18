registerDocument("/docs/pages/api-reference/cli/next", {
  ko: `<p>Next.js CLI는 개발, 빌드, 애플리케이션을 시작, 더 많은 것을 허용합니다.</p>
<p>기본 사용법</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next [command] [options]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next [command] [options]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next [command] [options]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next [command] [options]</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>npm run</code>을 사용하면 CLI 플래그 앞에 <code>--</code>를 사용하므로 npm은 <code>next</code>로 전달됩니다. <code>pnpm</code>, <code>yarn</code> 또는 <code>bun</code>에는 필요하지 않습니다.</p>
</blockquote>
<h2 id="reference">레퍼런스</h2>
<p>다음 옵션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h</code> 또는 <code>--help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>-v</code> 또는 <code>--version</code></td>
<td>Next.js 버전 번호를 출력</td>
</tr>
</tbody></table>
<h3 id="commands">명령</h3>
<p>다음 명령은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>명령</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-dev-options"><code>dev</code></a></td>
<td>Hot Module Reloading, 오류 보고 등을 가진 개발 모드에서 Next.js를 시작합니다.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-build-options"><code>build</code></a></td>
<td>애플리케이션의 최적화 된 생산 빌드를 만듭니다. 각 경로에 대한 정보를 표시하십시오.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-start-options"><code>start</code></a></td>
<td>생산 모드에서 Next.js를 시작합니다. 이 애플리케이션은 <code>next build</code>과 먼저 컴파일되어야 합니다.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-info-options"><code>info</code></a></td>
<td>Next.js 버그를 보고하는 데 사용될 수있는 현재 시스템에 대한 관련 세부 정보를 인쇄합니다.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-telemetry-options"><code>telemetry</code></a></td>
<td>Next.js를 활성화하거나 비활성화 할 수 있습니다. 완전히 익명의 원격 측정 컬렉션.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-typegen-options"><code>typegen</code></a></td>
<td>경로, 페이지, 레이아웃 및 전체 빌드를 실행하지 않고 경로를 정의합니다.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-upgrade-options"><code>upgrade</code></a></td>
<td>최신 버전으로 Next.js 애플리케이션을 업그레이드합니다.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-analyze-options"><code>analyze</code></a></td>
<td>Turbopack을 사용하여 묶음 번들 출력. 건축 artifacts를 일으키지 않습니다.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-experimental-request-insights-options"><code>experimental-request-insights</code></a></td>
<td>Inspects 최근 App Router 요청 시간의 실행 서버.</td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<p>명령없이 <code>next</code> 실행은 <code>next dev</code>의 별칭입니다.</p>
</blockquote>
<h3 id="next-dev-options"><code>next dev</code> 옵션</h3>
<p><code>next dev</code>은 Hot Module Reloading (HMR), 오류 보고 및 더 많은 개발 모드에서 애플리케이션을 시작합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>.next</code> 대신 <code>.next/dev</code>에 출력을 개발합니다. 이것은 충돌없이 <code>next dev</code> 및 <code>next build</code> 동시 실행 할 수 있습니다.</p>
</blockquote>
<p><code>next dev</code>을 실행할 때 다음 옵션이 제공됩니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>애플리케이션을 구축하는 디렉터리. 제공되지 않은 경우, 현재 디렉터리는 사용됩니다.</td>
</tr>
<tr>
<td><code>--turbopack</code></td>
<td>Force는 <a href="#/docs/app/api-reference/turbopack">Turbopack</a>(기본적으로 사용 가능)을 지원합니다. 또한 <code>--turbo</code>로도 사용할 수 있습니다.</td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>개발을위한 기본 <a href="#/docs/app/api-reference/turbopack">Turbopack</a> 번들러 대신 번들 웹팩을 사용합니다.</td>
</tr>
<tr>
<td><code>--custom-webpack</code></td>
<td>프로젝트 설치 webpack을 개발합니다. <a href="#/docs/app/guides/custom-webpack">↗ project-installed webpack</a></td>
</tr>
<tr>
<td><code>-p</code> 또는 <code>--port &lt;port&gt;</code></td>
<td>포트 번호를 지정하여 애플리케이션을 시작하십시오. 기본값: 3000, env: PORT</td>
</tr>
<tr>
<td><code>-H</code> 또는 <code>--hostname &lt;hostname&gt;</code></td>
<td>애플리케이션을 시작하려면 호스트 이름을 지정하십시오. 네트워크의 다른 장치에 사용할 수 있는 애플리케이션을 만들기에 유용합니다. 기본값 : 0.0.0.0</td>
</tr>
<tr>
<td><code>--experimental-https</code></td>
<td>HTTPS로 서버를 시작하고 자체 서명 인증서를 생성합니다.</td>
</tr>
<tr>
<td><code>--experimental-https-key &lt;path&gt;</code></td>
<td>HTTPS 키 파일로 경로.</td>
</tr>
<tr>
<td><code>--experimental-https-cert &lt;path&gt;</code></td>
<td>HTTPS 인증서 파일 경로.</td>
</tr>
<tr>
<td><code>--experimental-https-ca &lt;path&gt;</code></td>
<td>HTTPS 인증서 권한 파일로 경로.</td>
</tr>
<tr>
<td><code>--experimental-upload-trace &lt;traceUrl&gt;</code></td>
<td>원격 HTTP URL에 디버깅 추적의 하위 설정을 보여줍니다.</td>
</tr>
<tr>
<td><code>--experimental-cpu-prof</code></td>
<td>V8의 검사기를 사용하여 CPU 프로파일링을 가능하게 합니다. 프로파일은 출구에서 <code>.next-profiles/</code>에 저장됩니다.</td>
</tr>
</tbody></table>
<h3 id="next-build-options"><code>next build</code> 옵션</h3>
<p><code>next build</code>은 애플리케이션의 최적화된 생산 빌드를 만듭니다. 각 경로에 대한 출력 표시 정보. 예를 들어:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /_not-found
└ ƒ /products/[id]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand</code></pre>
<p>출력을 읽는 방법을 배우는 건물 가이드를 참조, 동적 경로, 디버그 빌드 오류. <a href="#/docs/app/guides/building">↗ Building guide</a></p>
<p>다음 옵션은 <code>next build</code> 명령을 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>애플리케이션을 구축하는 디렉터리. 제공되지 않은 경우, 현재 디렉터리가 사용됩니다.</td>
</tr>
<tr>
<td><code>--turbopack</code></td>
<td>Force는 <a href="#/docs/app/api-reference/turbopack">Turbopack</a>(기본적으로 사용 가능)을 지원합니다. 또한 <code>--turbo</code>로도 사용할 수 있습니다.</td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>번들 웹팩을 사용하여 빌드.</td>
</tr>
<tr>
<td><code>--custom-webpack</code></td>
<td>프로젝트 설치 webpack을 사용하여 빌드합니다. <a href="#/docs/app/guides/custom-webpack">↗ project-installed webpack</a></td>
</tr>
<tr>
<td><code>--analyze</code></td>
<td>Turbopack 빌드 중에 상호 작용 분석 데이터를 생성합니다.</td>
</tr>
<tr>
<td><code>-d</code> 또는 <code>--debug</code></td>
<td>더 많은 동서 빌드 출력을 가능하게 합니다. 이 플래그를 사용하여 추가 빌드 출력을 다시 작성, 리디렉션, 헤더가 표시될 것입니다.</td>
</tr>
<tr>
<td><code>--profile</code></td>
<td>React의 생산 프로파일링을 가능하게 합니다. <a href="https://react.dev/reference/react/Profiler">↗ profiling for React</a></td>
</tr>
<tr>
<td><code>--no-mangling</code></td>
<td>벌레잡기. 이것은 성능에 영향을 미치고 벌레잡기 목적으로만 사용되어야 합니다. <a href="https://en.wikipedia.org/wiki/Name_mangling">↗ mangling</a></td>
</tr>
<tr>
<td><code>--experimental-app-only</code></td>
<td>App Router 경로만 빌드합니다.</td>
</tr>
<tr>
<td><code>--experimental-build-mode [mode]</code></td>
<td>실험적인 빌드 모드를 사용합니다. (초음: "compile", "generate", default: "default")</td>
</tr>
<tr>
<td><code>--debug-prerender</code></td>
<td>개발 오류를 벌레.</td>
</tr>
<tr>
<td><code>--debug-build-paths=&lt;patterns&gt;</code></td>
<td>디버깅을 위한 특정 경로만 빌드합니다.</td>
</tr>
<tr>
<td><code>--experimental-cpu-prof</code></td>
<td>V8의 검사기를 사용하여 CPU 프로파일링을 가능하게 합니다. 프로파일은 출구에서 <code>.next-profiles/</code>에 저장됩니다.</td>
</tr>
</tbody></table>
<h3 id="next-start-options"><code>next start</code> 옵션</h3>
<p><code>next start</code>은 생산 모드에서 애플리케이션을 시작합니다. 애플리케이션은 <a href="#/docs/pages/api-reference/cli/next#next-build-options">next build</a>로 컴파일되어야한다.</p>
<p>다음 옵션은 <code>next start</code> 명령을 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h</code> 또는 <code>--help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>애플리케이션을 시작하려면 디렉터리. 디렉터리가 제공되지 않은 경우, 현재 디렉터리가 사용될 것입니다.</td>
</tr>
<tr>
<td><code>-p</code> 또는 <code>--port &lt;port&gt;</code></td>
<td>포트 번호를 지정하여 애플리케이션을 시작하십시오. (기본값 : 3000, env : PORT)</td>
</tr>
<tr>
<td><code>-H</code> 또는 <code>--hostname &lt;hostname&gt;</code></td>
<td>애플리케이션을 시작하려면 호스트 이름 지정 (기본값: 0.0.0.0).</td>
</tr>
<tr>
<td><code>--keepAliveTimeout &lt;keepAliveTimeout&gt;</code></td>
<td>최대 밀리 초의 양을 비활성 연결 닫기 전에 대기합니다.</td>
</tr>
<tr>
<td><code>--experimental-cpu-prof</code></td>
<td>V8의 검사기를 사용하여 CPU 프로파일링을 가능하게 합니다. 프로파일은 출구에서 <code>.next-profiles/</code>에 저장됩니다.</td>
</tr>
<tr>
<td><code>--experimental-new-server</code></td>
<td>실험적인 Switchyard 서버를 사용합니다. Switchyard 바이너리를 요구합니다.</td>
</tr>
</tbody></table>
<h3 id="next-info-options"><code>next info</code> 옵션</h3>
<p><code>next info</code>은 GitHub 문제점을 열 때 Next.js 버그를 보고하는 데 사용될 수있는 현재 시스템에 대한 관련 세부 정보를 인쇄합니다. 이 정보는 운영 체제 플랫폼/arch/version, Binaries (Node.js, npm, Yarn, pnpm), 패키지 버전 (<code>next</code>, <code>react</code>, <code>react-dom</code>) 및 더 많은 것을 포함합니다. <a href="https://github.com/vercel/next.js/issues">↗ GitHub issue</a></p>
<p>출력은 다음과 같이 보일 수 있습니다.:</p>
<pre data-lang='bash title="Terminal"'><code>Operating System:
  Platform: darwin
  Arch: arm64
  Version: Darwin Kernel Version 23.6.0
  Available memory (MB): 65536
  Available CPU cores: 10
Binaries:
  Node: 20.12.0
  npm: 10.5.0
  Yarn: 1.22.19
  pnpm: 9.6.0
Relevant Packages:
  next: 15.0.0-canary.115 // Latest available version is detected (15.0.0-canary.115).
  eslint-config-next: 14.2.5
  react: 19.0.0-rc
  react-dom: 19.0.0
  typescript: 5.5.4
Next.js Config:
  output: N/A</code></pre>
<p>다음 옵션은 <code>next info</code> 명령을 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h</code> 또는 <code>--help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>--verbose</code></td>
<td>디버깅에 대한 추가 정보를 수집합니다.</td>
</tr>
</tbody></table>
<h3 id="next-telemetry-options"><code>next telemetry</code> 옵션</h3>
<p>Next.js는 일반 사용에 대한 완전 익명의 원격 측정 데이터를 수집합니다. 이 익명 프로그램에 참여하면 정보를 공유하지 않는 경우 선택 해제 할 수 있습니다.</p>
<p>다음 옵션은 <code>next telemetry</code> 명령을 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>--enable</code></td>
<td>Next.js의 원격 측정 컬렉션을 사용</td>
</tr>
<tr>
<td><code>--disable</code></td>
<td>Next.js의 원격 측정 컬렉션을 비활성화합니다.</td>
</tr>
</tbody></table>
<p><a href="https://nextjs.org/telemetry">Telemetry</a>에 대해 자세히 알아보세요.</p>
<h3 id="next-typegen-options"><code>next typegen</code> 옵션</h3>
<p><code>next typegen</code>은 전체 빌드를 수행하지 않고 애플리케이션의 경로에 대한 TypeScript 정의를 생성합니다. 이것은 IDE autocomplete 및 CI 유형 검사에 유용합니다.</p>
<p>이전, 경로 유형은 <code>next dev</code> 또는 <code>next build</code> 중 만 생성되었습니다. 즉, tsc를 실행하지 않는 --noEmit은 직접 경로 유형을 유효하지 않을 것입니다. 이제 당신은 독립적으로 유형을 생성하고 외부로 검증 할 수 있습니다 :</p>
<pre data-lang='bash title="Terminal"'><code># Generate route types first, then validate with TypeScript
next typegen &amp;&amp; tsc --noEmit

# Or in CI workflows for type checking without building
next typegen &amp;&amp; npm run type-check</code></pre>
<p>다음 옵션은 <code>next typegen</code> 명령을 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>입력할 수 있는 디렉터리. 제공되지 않은 경우, 현재 디렉터리가 사용됩니다.</td>
</tr>
</tbody></table>
<p>출력 파일은 <code>&lt;distDir&gt;/types</code> (일반적으로 <code>.next/types</code>)에 쓰여져 있습니다. <code>next dev</code>는 <code>.next/dev/types</code>에 자신의 유형을 쓰입니다. <code>next dev</code> 서버가 실행되지 않을 때, 다음 typegen은 .next/dev/type을 제거하여 이동하거나 삭제된 경로가 실패하지 않는 유형 검사를 사용하지 않도록 합니다. <code>next dev</code>는 시작할 때 다시 생성합니다.</p>
<pre data-lang='bash title="Terminal"'><code>next typegen
# or for a specific app
next typegen ./apps/web</code></pre>
<p>또한 <code>next typegen</code>은 <code>next-env.d.ts</code> 파일을 생성합니다. <code>next-env.d.ts</code> 파일을 <code>.gitignore</code> 파일에 추가하는 것이 좋습니다.</p>
<p><code>next-env.d.ts</code> 파일은 <code>tsconfig.json</code> 파일에 포함되어 있으며, 다음을 만들 수 있습니다. 프로젝트에서 다음을 사용할 수 있습니다.</p>
<p><code>next-env.d.ts</code>을 확인하려면 타입 체크 실행 <code>next typegen</code> 이전에 존재합니다. 명령 <code>next dev</code> 및 <code>next build</code>은 <code>next-env.d.ts</code> 파일을 생성하지만, CI/CD 환경에서 예를 들어, 이러한 유형 체크를 실행할 수 없습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>next typegen</code>는 생산 빌드 단계를 사용하여 Next.js config (<code>next.config.js</code>, <code>next.config.mjs</code>, <code>next.config.ts</code>)를로드합니다. 필요한 환경 변수와 의존성을 보장하기 위해 config가 올바르게로드 할 수 있도록 설정할 수 있습니다.</p>
</blockquote>
<h3 id="next-upgrade-options"><code>next upgrade</code> 옵션</h3>
<p><code>next upgrade</code>은 최신 버전으로 Next.js 애플리케이션을 업그레이드합니다.</p>
<p>다음 옵션은 <code>next upgrade</code> 명령을 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>Next.js 애플리케이션을 사용하여 업그레이드합니다. 제공되지 않은 경우, 현재 디렉터리가 사용됩니다.</td>
</tr>
<tr>
<td><code>--revision &lt;revision&gt;</code></td>
<td>Next.js 버전 또는 태그를 지정하여 (예를들면 <code>latest</code>, <code>canary</code>, <code>15.0.0</code>)로 업그레이드하십시오. 릴리스 채널에 기본값은 현재 설치되었습니다.</td>
</tr>
<tr>
<td><code>--verbose</code></td>
<td>업그레이드 과정에서 동위 출력을 표시합니다.</td>
</tr>
<tr>
<td><code>--agent [type]</code></td>
<td><code>security</code>, <code>latest</code>, <code>experimental-future</code>를 사용하여 코딩 에이전트로 업그레이드하십시오. <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">experimental.agentUpgrade</a> 또는 <code>security</code>에 기본값. <code>--revision</code>과 결합 할 수 없습니다. <a href="#/docs/app/guides/upgrading/agent-upgrade">↗ 코딩 에이전트로 업그레이드하기</a></td>
</tr>
<tr>
<td><code>--ci [policy]</code></td>
<td>GitHub에서 예약된 업그레이드를 설정하십시오. 정책이 제공되지 않은 경우 <code>security</code> 또는 <code>latest</code>의 Prompts 또는 <code>security</code>을 사용하여 코딩 에이전트에서 실행할 수 있습니다. <code>--agent</code> 또는 <code>--revision</code>과 결합할 수 없습니다. <a href="#/docs/app/guides/upgrading/agent-upgrade#run-scheduled-upgrades-on-github">↗ Set up scheduled upgrades on GitHub</a></td>
</tr>
</tbody></table>
<h3 id="next-analyze-options"><code>next analyze</code> 옵션</h3>
<p><code>next analyze</code>은 <a href="#/docs/app/api-reference/turbopack">Turbopack</a>을 사용하여 애플리케이션의 번들 출력을 분석합니다. 이 명령은 JavaScript, CSS 및 기타 자산을 포함한 번들의 크기와 구성을 이해하는 데 도움이됩니다. 이 명령은 애플리케이션 빌드를 생성하지 않습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next analyze</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next analyze</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next analyze</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next analyze</code></pre>
<p>기본적으로, 명령은 분석 완료 후 로컬 서버가 시작되며 브라우저의 번들 구성을 탐색 할 수 있습니다. 분석가가가를 lets:</p>
<ul>
<li>클라이언트와 서버 전망 사이 경로과 스위치에 의하여 뭉치 필터</li>
<li>왜 모듈이 포함 된지 보여주는 전체 가져오기 체인보기</li>
<li>서버 클라이언트 컴포넌트 경계 및 동적 가져오기에 걸쳐 Trace 가져오기</li>
</ul>
<p>최적화 전략을 위한 <a href="#/docs/app/guides/package-bundling#optimizing-large-bundles">Package Bundling</a>을 참조하세요.</p>
<p>서버 시작 없이 디스크에 분석 출력을 쓰기 위해, <code>--output</code>을 사용합니다. Snapshot 및 대화형 UI 파일은 <code>&lt;distDir&gt;/diagnostics/analyze</code> (일반적으로 <code>.next/diagnostics/analyze</code>)로 작성됩니다.</p>
<pre data-lang='bash title="Terminal"'><code># Build and save a snapshot without starting the UI server
npx next analyze --output --snapshot audit-1

# Stream that saved graph as one JSON object per line, without rebuilding
npx next analyze export --snapshot audit-1 &gt; graph.jsonl</code></pre>
<p>다음 옵션은 <code>next analyze</code> 명령을 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 옵션 보기</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>애플리케이션을 분석하는 디렉터리. 제공되지 않은 경우, 현재 디렉터리가 사용됩니다.</td>
</tr>
<tr>
<td><code>--no-mangling</code></td>
<td>벌레잡기. 이것은 성능에 영향을 미치고 벌레잡기 목적으로만 사용되어야 합니다. <a href="https://en.wikipedia.org/wiki/Name_mangling">↗ mangling</a></td>
</tr>
<tr>
<td><code>--profile</code></td>
<td>React의 생산 프로파일링을 가능하게 합니다. 이것은 성능에 영향을 줄 수 있습니다. <a href="https://react.dev/reference/react/Profiler">↗ profiling for React</a></td>
</tr>
<tr>
<td><code>-o, --output</code></td>
<td>바이너리 분석기 데이터 및 UI 파일을 <code>&lt;distDir&gt;/diagnostics/analyze</code>로 배포하고 저장하십시오.</td>
</tr>
<tr>
<td><code>--snapshot &lt;name&gt;</code></td>
<td>이름의 스냅샷을 저장하고, 이전 캡처를 같은 이름으로 대체합니다.</td>
</tr>
<tr>
<td><code>--port &lt;port&gt;</code></td>
<td>분석기를 제공 할 포트 번호 지정. (기본: 4000, env: PORT)</td>
</tr>
</tbody></table>
<h3 id="next-analyze-export-options"><code>next analyze export</code> 옵션</h3>
<p><code>export</code> 서브콤맨드는 기존 스냅샷을 JSON 라인의 시리즈로 스트리밍합니다. 분석 자체를 실행하지 않거나 웹 UI를 시작하지 않습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 유효한 내보내기 선택권을 보여주십시오.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>저장된 분석이 포함된 응용 디렉터리. 현재 디렉터리에 기본값.</td>
</tr>
<tr>
<td><code>--snapshot &lt;name&gt;</code></td>
<td>이름으로 저장된 스냅 샷을 선택하십시오. 최신 유지 스냅 샷에 기본값.</td>
</tr>
<tr>
<td><code>--route &lt;route&gt;</code></td>
<td>1개의 경로에 제한 내보내기 (완전한 단위 도표를 포함하십시오).</td>
</tr>
<tr>
<td><code>--dist-dir &lt;directory&gt;</code></td>
<td><code>next.config</code>을 읽지 않고 명시된 상대 또는 절대적인 빌드 디렉터리를 선택하십시오.</td>
</tr>
</tbody></table>
<h3 id="next-experimental-request-insights-options"><code>next experimental-request-insights</code> 옵션</h3>
<p><code>next experimental-request-insights</code>은 실행중인 개발 서버에서 최근의 App Router 요청 시간을 검사합니다. <code>experimental.requestInsights</code>를 요구합니다. 진단 워크플로우에 대한 느린 요청을 진단하십시오. <a href="#/docs/app/guides/request-insights">↗ Diagnosing slow requests</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>모든 옵션 보기</td>
</tr>
</tbody></table>
<h3 id="next-experimental-request-insights-list-options"><code>next experimental-request-insights list</code> 옵션</h3>
<p><code>list</code> 하위컴맨드 (alias <code>ls</code>) 최근 요청 목록.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>[directory]</code></td>
<td>Next.js 애플리케이션을 포함하는 디렉터리. 현재 디렉터리에 기본값.</td>
</tr>
<tr>
<td><code>--url &lt;url&gt;</code></td>
<td>실행 개발 서버의 URL을 가진 자동 발견을 삭제합니다.</td>
</tr>
<tr>
<td><code>--json</code></td>
<td>JSON으로 출력 요청 요약.</td>
</tr>
<tr>
<td><code>--route &lt;route&gt;</code></td>
<td>경로 템플릿 또는 URL 경로 이름을 일치.</td>
</tr>
<tr>
<td><code>--sort &lt;order&gt;</code></td>
<td><code>newest</code> (기본값) 또는 <code>start</code> 시간 순서. 둘 다 가장 최근의 요청을 유지.</td>
</tr>
<tr>
<td><code>--limit &lt;count&gt;</code></td>
<td>반환할 요청의 최대 번호. 기본값은 10입니다.</td>
</tr>
</tbody></table>
<h3 id="next-experimental-request-insights-get-options"><code>next experimental-request-insights get</code> 옵션</h3>
<p><code>get</code> subcommand는 1개의 요구를 검열합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;request-id&gt;</code></td>
<td>전체 요청 ID 또는 비 주변 접두사.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>Next.js 애플리케이션을 포함하는 디렉터리. 현재 디렉터리에 기본값.</td>
</tr>
<tr>
<td><code>--url &lt;url&gt;</code></td>
<td>실행 개발 서버의 URL을 가진 자동 발견을 삭제합니다.</td>
</tr>
<tr>
<td><code>--json</code></td>
<td>JSON과 같은 span 속성을 포함한 완전한 요청을 출력합니다.</td>
</tr>
<tr>
<td><code>--kind &lt;kind&gt;</code></td>
<td><code>request</code> 또는 <code>instant-insights</code>를 선택하면 ID를 공유할 수 있습니다.</td>
</tr>
</tbody></table>
<h2 id="examples">예제</h2>
<h3 id="debugging-prerender-errors">디버깅 prerender 오류</h3>
<p><code>next build</code> 중에 미리 렌더링 오류를 발생하면 <code>--debug-prerender</code> 플래그를 전달하여 자세한 출력을 얻을 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>next build --debug-prerender</code></pre>
<p>이 옵션을 사용하여 쉽게 디버깅 할 수 있습니다.</p>
<ul>
<li>서버 코드 축소를 비활성화<ul>
<li><code>experimental.serverMinification = false</code></li>
<li><code>experimental.turbopackMinify = false</code></li>
</ul>
</li>
<li>서버 번들에 소스 맵 생성:<ul>
<li><code>experimental.serverSourceMaps = true</code></li>
</ul>
</li>
<li>처음의 사전 렌더링 오류가 발생하면 계속 건물을 볼 수 있습니다.<ul>
<li><code>experimental.prerenderEarlyExit = false</code></li>
</ul>
</li>
</ul>
<p>이것은 표면 더 읽기 쉬운 더미 추적 및 코드 프레임을 빌드 출력에 도움이됩니다.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>--debug-prerender</code>은 개발에만 디버깅을 위해 사용됩니다. <code>--debug-prerender</code>과 생산으로 생성 된 빌드를 배포하지 마십시오. 성능에 영향을 줄 수 있습니다.</p>
</blockquote>
<h3 id="building-specific-routes">특정 루트를 구축</h3>
<p><code>--debug-build-paths</code> 옵션을 사용하여 App 및 Pages Routers에서 특정 경로 만 구축 할 수 있습니다. 큰 애플리케이션과 작업 할 때 빠른 디버깅에 유용합니다. <code>--debug-build-paths</code> 옵션은 comma-separated 파일 경로에 허용되며, glob 패턴을 지원하며 <code>!</code>로 사전 설정된 경로 제외:</p>
<pre data-lang='bash title="Terminal"'><code># Build a specific route
next build --debug-build-paths="app/page.tsx"

# Build more than one route
next build --debug-build-paths="app/page.tsx,pages/index.tsx"

# Include route group folders in the path
next build --debug-build-paths="app/(marketing)/about/page.tsx"

# Use glob patterns
next build --debug-build-paths="app/**/page.tsx"
next build --debug-build-paths="pages/*.tsx"

# Exclude routes with a ! prefix
next build --debug-build-paths="app/**/page.tsx,!app/admin/**"</code></pre>
<p><code>--debug-build-paths</code>과 <code>--debug-prerender</code>를 더 상세한 사전 렌더링 진단에 결합할 수 있습니다.</p>
<p><code>src/</code> 아래 루트를 유지하는 프로젝트에서 <code>src/</code> 접두사없이 경로가 해결되므로 <code>app/page.tsx</code> 및 <code>src/app/page.tsx</code> 모두 동일한 경로와 일치합니다.</p>
<p>해당 경로는 경로 테이블에 나타납니다. App Router 경로을 선택할 때, Next.js는 내장 <code>/_not-found</code> 경로도 포함되어 있습니다.</p>
<h3 id="changing-the-default-port">기본 포트 변경</h3>
<p>기본적으로, Next.js는 <code>http://localhost:3000</code>을 개발 중에 사용하고 <code>next start</code>로 사용합니다. 기본 포트는 <code>-p</code> 옵션으로 변경할 수 있으므로 다음과 같습니다.</p>
<pre data-lang='bash title="Terminal"'><code>next dev -p 4000</code></pre>
<p>또는 <code>PORT</code> 환경 변수를 사용하여:</p>
<pre data-lang='bash title="Terminal"'><code>PORT=4000 next dev</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>PORT</code>은 <code>.env</code>에서 설정할 수 없습니다. HTTP 서버를 부팅하면 다른 코드가 초기화되기 때문입니다.</p>
</blockquote>
<h3 id="using-https-during-development">개발 중에 HTTPS 사용</h3>
<p>webhooks 또는 인증과 같은 특정 사용 사례를 위해 로컬 호스트의 안전한 환경을 가질 <a href="https://developer.mozilla.org/en-US/docs/Glossary/HTTPS">HTTPS</a>를 사용할 수 있습니다. Next.js는 <code>--experimental-https</code> 플래그를 사용하여 <code>next dev</code>를 사용하여 자체 서명 인증서를 생성 할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>next dev --experimental-https</code></pre>
<p>생성된 인증서로, Next.js 개발 서버는 <code>https://localhost:3000</code>에 존재합니다. 포트가 <code>-p</code>, <code>--port</code> 또는 <code>PORT</code>로 지정되는 경우 기본 포트 <code>3000</code>는 사용되지 않습니다.</p>
<p><code>--experimental-https-key</code> 및 <code>--experimental-https-cert</code>로 사용자 정의 인증서와 키를 제공 할 수 있습니다. 선택적으로 <code>--experimental-https-ca</code>과 사용자 정의 CA 인증서를 제공 할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>next dev --experimental-https --experimental-https-key ./certificates/localhost-key.pem --experimental-https-cert ./certificates/localhost.pem</code></pre>
<p><code>next dev --experimental-https</code>은 개발에만 예정이며 <a href="https://github.com/FiloSottile/mkcert">mkcert</a>로 로컬 신뢰할 수 있는 인증서를 만듭니다. 생산에서 신뢰할 수 있는 당국에서 제대로 발행 된 인증서를 사용하십시오.</p>
<h3 id="configuring-a-timeout-for-downstream-proxies">downstream 프록시에 대한 타임아웃 구성</h3>
<p>다음을 배포할 때.js는 다운스트림 프록시 (예: AWS ELB/ALB와 같은 로드밸런서), 그것은 HTTP 서버를 구성하는 것이 중요하에 HTTP 서버가 다운스트림 프록시의 타임아웃보다 더 큰 고정 시간 아웃. 그렇지 않으면, 일단 유지 보수 시간 초과 주어진 TCP 연결을 위해 도달, Node.js는 즉시 다운스트림 프록시를 삭제하지 않고 연결 종료합니다. Node.js가 이미 종료된 연결을 재사용하려고 시도할 때마다 프록시 오류에 이 결과가 있습니다. <a href="https://nodejs.org/api/http.html#http_server_keepalivetimeout">↗ keep-alive timeouts</a></p>
<p>생산에 대한 타임아웃 값을 구성하려면 Next.js 서버, <code>--keepAliveTimeout</code> (밀리 초)를 <code>next start</code>로 전달합니다.</p>
<pre data-lang='bash title="Terminal"'><code>next start --keepAliveTimeout 70000</code></pre>
<h3 id="passing-nodejs-arguments">Node.js 인수를 전달</h3>
<p><code>next</code> 명령에 노드 인수를 전달할 수 있습니다. 예를 들어: <a href="https://nodejs.org/api/cli.html#cli_node_options_options">↗ node arguments</a></p>
<pre data-lang='bash title="Terminal"'><code>NODE_OPTIONS='--throw-deprecation' next
NODE_OPTIONS='-r esm' next
NODE_OPTIONS='--inspect' next</code></pre>
<h3 id="cpu-profiling">CPU 프로파일링</h3>
<p>Next.js 애플리케이션에서 성능 병목을 분석하는 CPU 프로파일을 캡처 할 수 있습니다. <code>--experimental-cpu-prof</code> 플래그는 V8의 내장 CPU 프로파일러를 활성화하고 프로세스 종료시 <code>.next-profiles/</code>에 프로파일을 저장합니다.</p>
<pre data-lang='bash title="Terminal"'><code># Profile the build process
next build --experimental-cpu-prof

# Profile the dev server (profile saved on Ctrl+C or SIGTERM)
next dev --experimental-cpu-prof

# Profile the production server
next start --experimental-cpu-prof</code></pre>
<p>생성된 <code>.cpuprofile</code> 파일은 Chrome DevTools (Performance 탭 → 로드 프로파일) 또는 기타 V8 호환 프로파일링 도구에서 열 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>프로필 파일은 descriptive prefix, timestamp, 프로세스 ID로 지정됩니다. 생성된 프로필은 명령에 따라 다릅니다.</p>
<p><strong><code>next dev</code>:</strong></p>
<ul>
<li><code>dev-main-*</code> - 부모 과정 (dev 서버 오케스트라션)</li>
<li><code>dev-server-*</code> - children 서버 프로세스 (복구 처리 및 렌더링) - 이것은 일반적으로 분석 할 수 있는 것</li>
</ul>
<p><code>next build</code> (터보팩):</p>
<ul>
<li><code>build-main-*</code> - Turbopack 컴파일을 포함한 메인 빌드 오케스트라 처리</li>
<li><code>build-static-worker-*</code> - 정적 세대 노동자, 노동자 당 한 프로필</li>
</ul>
<p><code>next build</code> (웹팩):</p>
<ul>
<li><code>build-main-*</code> - 메인 빌드 오케스트라 처리</li>
<li><code>build-webpack-client-*</code> - 클라이언트 번들 컴파일 노동자</li>
<li><code>build-webpack-server-*</code> - 서버 번들 컴파일 작업자</li>
<li><code>build-webpack-edge-server-*</code> - 가장자리 런타임 컴파일 노동자</li>
<li><code>build-static-worker-*</code> - 정적 세대 노동자, 노동자 당 한 프로필</li>
</ul>
<p><strong><code>next start</code>:</strong></p>
<ul>
<li><code>start-main-*</code> - 생산 서버 프로세스</li>
</ul>
</blockquote>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>next analyze export</code> 명령을 추가합니다.</td>
</tr>
<tr>
<td><code>v16.1.0</code></td>
<td><code>next upgrade</code> 명령을 추가</td>
</tr>
<tr>
<td><code>v16.1.0</code></td>
<td><code>next experimental-analyze</code> 명령을 추가</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td>JS 번들 크기 미터는 <code>next build</code>에서 제거되었습니다</td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td><code>next typegen</code> 명령을 추가</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td><code>next build</code>의 <code>--debug-prerender</code> 옵션을 추가하여 오류를 제거 할 수 있습니다.</td>
</tr>
</tbody></table>
`,
  en: `<p>The Next.js CLI allows you to develop, build, start your application, and more.</p>
<p>Basic usage:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next [command] [options]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next [command] [options]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next [command] [options]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next [command] [options]</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With <code>npm run</code>, use <code>--</code> before CLI flags so npm forwards them to <code>next</code>. This is not required for <code>pnpm</code>, <code>yarn</code>, or <code>bun</code>.</p>
</blockquote>
<h2 id="reference">Reference</h2>
<p>The following options are available:</p>
<table>
<thead>
<tr>
<th>Options</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h</code> or <code>--help</code></td>
<td>Shows all available options</td>
</tr>
<tr>
<td><code>-v</code> or <code>--version</code></td>
<td>Outputs the Next.js version number</td>
</tr>
</tbody></table>
<h3 id="commands">Commands</h3>
<p>The following commands are available:</p>
<table>
<thead>
<tr>
<th>Command</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-dev-options"><code>dev</code></a></td>
<td>Starts Next.js in development mode with Hot Module Reloading, error reporting, and more.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-build-options"><code>build</code></a></td>
<td>Creates an optimized production build of your application. Displaying information about each route.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-start-options"><code>start</code></a></td>
<td>Starts Next.js in production mode. The application should be compiled with <code>next build</code> first.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-info-options"><code>info</code></a></td>
<td>Prints relevant details about the current system which can be used to report Next.js bugs.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-telemetry-options"><code>telemetry</code></a></td>
<td>Allows you to enable or disable Next.js' completely anonymous telemetry collection.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-typegen-options"><code>typegen</code></a></td>
<td>Generates TypeScript definitions for routes, pages, layouts, and route handlers without running a full build.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-upgrade-options"><code>upgrade</code></a></td>
<td>Upgrades your Next.js application to the latest version.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-analyze-options"><code>analyze</code></a></td>
<td>Analyzes bundle output using Turbopack. Does not produce build artifacts.</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/cli/next#next-experimental-request-insights-options"><code>experimental-request-insights</code></a></td>
<td>Inspects recent App Router request timelines from a running development server.</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Running <code>next</code> without a command is an alias for <code>next dev</code>.</p>
</blockquote>
<h3 id="next-dev-options"><code>next dev</code> options</h3>
<p><code>next dev</code> starts the application in development mode with Hot Module Reloading (HMR), error reporting, and more.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Development builds output to <code>.next/dev</code> instead of <code>.next</code>. This allows you to run <code>next dev</code> and <code>next build</code> concurrently without conflicts.</p>
</blockquote>
<p>The following options are available when running <code>next dev</code>:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available options.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>A directory in which to build the application. If not provided, current directory is used.</td>
</tr>
<tr>
<td><code>--turbopack</code></td>
<td>Force enable <a href="#/docs/app/api-reference/turbopack">Turbopack</a> (enabled by default). Also available as <code>--turbo</code>.</td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>Use the bundled Webpack instead of the default <a href="#/docs/app/api-reference/turbopack">Turbopack</a> bundler for development.</td>
</tr>
<tr>
<td><code>--custom-webpack</code></td>
<td>Use <a href="#/docs/app/guides/custom-webpack">project-installed webpack</a> for development.</td>
</tr>
<tr>
<td><code>-p</code> or <code>--port &lt;port&gt;</code></td>
<td>Specify a port number on which to start the application. Default: 3000, env: PORT</td>
</tr>
<tr>
<td><code>-H</code> or <code>--hostname &lt;hostname&gt;</code></td>
<td>Specify a hostname on which to start the application. Useful for making the application available for other devices on the network. Default: 0.0.0.0</td>
</tr>
<tr>
<td><code>--experimental-https</code></td>
<td>Starts the server with HTTPS and generates a self-signed certificate.</td>
</tr>
<tr>
<td><code>--experimental-https-key &lt;path&gt;</code></td>
<td>Path to a HTTPS key file.</td>
</tr>
<tr>
<td><code>--experimental-https-cert &lt;path&gt;</code></td>
<td>Path to a HTTPS certificate file.</td>
</tr>
<tr>
<td><code>--experimental-https-ca &lt;path&gt;</code></td>
<td>Path to a HTTPS certificate authority file.</td>
</tr>
<tr>
<td><code>--experimental-upload-trace &lt;traceUrl&gt;</code></td>
<td>Reports a subset of the debugging trace to a remote HTTP URL.</td>
</tr>
<tr>
<td><code>--experimental-cpu-prof</code></td>
<td>Enables CPU profiling using V8's inspector. Profiles are saved to <code>.next-profiles/</code> on exit.</td>
</tr>
</tbody></table>
<h3 id="next-build-options"><code>next build</code> options</h3>
<p><code>next build</code> creates an optimized production build of your application. The output displays information about each route. For example:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /_not-found
└ ƒ /products/[id]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand</code></pre>
<p>See the <a href="#/docs/app/guides/building">Building guide</a> to learn how to read the output, prerender dynamic routes, and debug build errors.</p>
<p>The following options are available for the <code>next build</code> command:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available options.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>A directory on which to build the application. If not provided, the current directory will be used.</td>
</tr>
<tr>
<td><code>--turbopack</code></td>
<td>Force enable <a href="#/docs/app/api-reference/turbopack">Turbopack</a> (enabled by default). Also available as <code>--turbo</code>.</td>
</tr>
<tr>
<td><code>--webpack</code></td>
<td>Build using the bundled Webpack.</td>
</tr>
<tr>
<td><code>--custom-webpack</code></td>
<td>Build using <a href="#/docs/app/guides/custom-webpack">project-installed webpack</a>.</td>
</tr>
<tr>
<td><code>--analyze</code></td>
<td>Generate bundle analysis data for the interactive analyzer during a Turbopack build.</td>
</tr>
<tr>
<td><code>-d</code> or <code>--debug</code></td>
<td>Enables a more verbose build output. With this flag enabled additional build output like rewrites, redirects, and headers will be shown.</td>
</tr>
<tr>
<td><code>--profile</code></td>
<td>Enables production <a href="https://react.dev/reference/react/Profiler">profiling for React</a>.</td>
</tr>
<tr>
<td><code>--no-mangling</code></td>
<td>Disables <a href="https://en.wikipedia.org/wiki/Name_mangling">mangling</a>. This may affect performance and should only be used for debugging purposes.</td>
</tr>
<tr>
<td><code>--experimental-app-only</code></td>
<td>Builds only App Router routes.</td>
</tr>
<tr>
<td><code>--experimental-build-mode [mode]</code></td>
<td>Uses an experimental build mode. (choices: "compile", "generate", default: "default")</td>
</tr>
<tr>
<td><code>--debug-prerender</code></td>
<td>Debug prerender errors in development.</td>
</tr>
<tr>
<td><code>--debug-build-paths=&lt;patterns&gt;</code></td>
<td>Build only specific routes for debugging.</td>
</tr>
<tr>
<td><code>--experimental-cpu-prof</code></td>
<td>Enables CPU profiling using V8's inspector. Profiles are saved to <code>.next-profiles/</code> on exit.</td>
</tr>
</tbody></table>
<h3 id="next-start-options"><code>next start</code> options</h3>
<p><code>next start</code> starts the application in production mode. The application should be compiled with <a href="#/docs/pages/api-reference/cli/next#next-build-options"><code>next build</code></a> first.</p>
<p>The following options are available for the <code>next start</code> command:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h</code> or <code>--help</code></td>
<td>Show all available options.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>A directory on which to start the application. If no directory is provided, the current directory will be used.</td>
</tr>
<tr>
<td><code>-p</code> or <code>--port &lt;port&gt;</code></td>
<td>Specify a port number on which to start the application. (default: 3000, env: PORT)</td>
</tr>
<tr>
<td><code>-H</code> or <code>--hostname &lt;hostname&gt;</code></td>
<td>Specify a hostname on which to start the application (default: 0.0.0.0).</td>
</tr>
<tr>
<td><code>--keepAliveTimeout &lt;keepAliveTimeout&gt;</code></td>
<td>Specify the maximum amount of milliseconds to wait before closing the inactive connections.</td>
</tr>
<tr>
<td><code>--experimental-cpu-prof</code></td>
<td>Enables CPU profiling using V8's inspector. Profiles are saved to <code>.next-profiles/</code> on exit.</td>
</tr>
<tr>
<td><code>--experimental-new-server</code></td>
<td>Uses the experimental Switchyard server. Requires a Switchyard binary.</td>
</tr>
</tbody></table>
<h3 id="next-info-options"><code>next info</code> options</h3>
<p><code>next info</code> prints relevant details about the current system which can be used to report Next.js bugs when opening a <a href="https://github.com/vercel/next.js/issues">GitHub issue</a>. This information includes Operating System platform/arch/version, Binaries (Node.js, npm, Yarn, pnpm), package versions (<code>next</code>, <code>react</code>, <code>react-dom</code>), and more.</p>
<p>The output should look like this:</p>
<pre data-lang='bash title="Terminal"'><code>Operating System:
  Platform: darwin
  Arch: arm64
  Version: Darwin Kernel Version 23.6.0
  Available memory (MB): 65536
  Available CPU cores: 10
Binaries:
  Node: 20.12.0
  npm: 10.5.0
  Yarn: 1.22.19
  pnpm: 9.6.0
Relevant Packages:
  next: 15.0.0-canary.115 // Latest available version is detected (15.0.0-canary.115).
  eslint-config-next: 14.2.5
  react: 19.0.0-rc
  react-dom: 19.0.0
  typescript: 5.5.4
Next.js Config:
  output: N/A</code></pre>
<p>The following options are available for the <code>next info</code> command:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h</code> or <code>--help</code></td>
<td>Show all available options</td>
</tr>
<tr>
<td><code>--verbose</code></td>
<td>Collects additional information for debugging.</td>
</tr>
</tbody></table>
<h3 id="next-telemetry-options"><code>next telemetry</code> options</h3>
<p>Next.js collects <strong>completely anonymous</strong> telemetry data about general usage. Participation in this anonymous program is optional, and you can opt-out if you prefer not to share information.</p>
<p>The following options are available for the <code>next telemetry</code> command:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available options.</td>
</tr>
<tr>
<td><code>--enable</code></td>
<td>Enables Next.js' telemetry collection.</td>
</tr>
<tr>
<td><code>--disable</code></td>
<td>Disables Next.js' telemetry collection.</td>
</tr>
</tbody></table>
<p>Learn more about <a href="https://nextjs.org/telemetry">Telemetry</a>.</p>
<h3 id="next-typegen-options"><code>next typegen</code> options</h3>
<p><code>next typegen</code> generates TypeScript definitions for your application's routes without performing a full build. This is useful for IDE autocomplete and CI type-checking of route usage.</p>
<p>Previously, route types were only generated during <code>next dev</code> or <code>next build</code>, which meant running <code>tsc --noEmit</code> directly wouldn't validate your route types. Now you can generate types independently and validate them externally:</p>
<pre data-lang='bash title="Terminal"'><code># Generate route types first, then validate with TypeScript
next typegen &amp;&amp; tsc --noEmit

# Or in CI workflows for type checking without building
next typegen &amp;&amp; npm run type-check</code></pre>
<p>The following options are available for the <code>next typegen</code> command:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available options.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>A directory on which to generate types. If not provided, the current directory will be used.</td>
</tr>
</tbody></table>
<p>Output files are written to <code>&lt;distDir&gt;/types</code> (typically <code>.next/types</code>). <code>next dev</code> writes its own types to <code>.next/dev/types</code>. When no <code>next dev</code> server is running, <code>next typegen</code> removes <code>.next/dev/types</code> so that types for moved or deleted routes don't fail type checking. <code>next dev</code> regenerates them when it starts.</p>
<pre data-lang='bash title="Terminal"'><code>next typegen
# or for a specific app
next typegen ./apps/web</code></pre>
<p>Additionally, <code>next typegen</code> generates a <code>next-env.d.ts</code> file. We recommend adding <code>next-env.d.ts</code> to your <code>.gitignore</code> file.</p>
<p>The <code>next-env.d.ts</code> file is included into your <code>tsconfig.json</code> file, to make Next.js types available to your project.</p>
<p>To ensure <code>next-env.d.ts</code> is present before type-checking run <code>next typegen</code>. The commands <code>next dev</code> and <code>next build</code> also generate the <code>next-env.d.ts</code> file, but it is often undesirable to run these just to type-check, for example in CI/CD environments.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>next typegen</code> loads your Next.js config (<code>next.config.js</code>, <code>next.config.mjs</code>, or <code>next.config.ts</code>) using the production build phase. Ensure any required environment variables and dependencies are available so the config can load correctly.</p>
</blockquote>
<h3 id="next-upgrade-options"><code>next upgrade</code> options</h3>
<p><code>next upgrade</code> upgrades your Next.js application to the latest version.</p>
<p>The following options are available for the <code>next upgrade</code> command:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available options.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>A directory with the Next.js application to upgrade. If not provided, the current directory will be used.</td>
</tr>
<tr>
<td><code>--revision &lt;revision&gt;</code></td>
<td>Specify a Next.js version or tag to upgrade to (e.g., <code>latest</code>, <code>canary</code>, <code>15.0.0</code>). Defaults to the release channel you have currently installed.</td>
</tr>
<tr>
<td><code>--verbose</code></td>
<td>Show verbose output during the upgrade process.</td>
</tr>
<tr>
<td><code>--agent [type]</code></td>
<td><a href="#/docs/app/guides/upgrading/agent-upgrade">Upgrade with a coding agent</a> using <code>security</code>, <code>latest</code>, or <code>experimental-future</code>. Defaults to <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade"><code>experimental.agentUpgrade</code></a>, or <code>security</code>. Cannot be combined with <code>--revision</code>.</td>
</tr>
<tr>
<td><code>--ci [policy]</code></td>
<td><a href="#/docs/app/guides/upgrading/agent-upgrade#run-scheduled-upgrades-on-github">Set up scheduled upgrades on GitHub</a>. Prompts for <code>security</code> or <code>latest</code> if no policy is provided, or uses <code>security</code> when run from a coding agent. Cannot be combined with <code>--agent</code> or <code>--revision</code>.</td>
</tr>
</tbody></table>
<h3 id="next-analyze-options"><code>next analyze</code> options</h3>
<p><code>next analyze</code> analyzes your application's bundle output using <a href="#/docs/app/api-reference/turbopack">Turbopack</a>. This command helps you understand the size and composition of your bundles, including JavaScript, CSS, and other assets. This command doesn't produce an application build.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next analyze</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next analyze</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next analyze</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next analyze</code></pre>
<p>By default, the command starts a local server after analysis completes, allowing you to explore your bundle composition in the browser. The analyzer lets you:</p>
<ul>
<li>Filter bundles by route and switch between client and server views</li>
<li>View the full import chain showing why a module is included</li>
<li>Trace imports across server-to-client component boundaries and dynamic imports</li>
</ul>
<p>See <a href="#/docs/app/guides/package-bundling#optimizing-large-bundles">Package Bundling</a> for optimization strategies.</p>
<p>To write the analysis output to disk without starting the server, use <code>--output</code>. Snapshot and interactive UI files are written to <code>&lt;distDir&gt;/diagnostics/analyze</code> (normally <code>.next/diagnostics/analyze</code>).</p>
<pre data-lang='bash title="Terminal"'><code># Build and save a snapshot without starting the UI server
npx next analyze --output --snapshot audit-1

# Stream that saved graph as one JSON object per line, without rebuilding
npx next analyze export --snapshot audit-1 &gt; graph.jsonl</code></pre>
<p>The following options are available for the <code>next analyze</code> command:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available options.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>A directory on which to analyze the application. If not provided, the current directory will be used.</td>
</tr>
<tr>
<td><code>--no-mangling</code></td>
<td>Disables <a href="https://en.wikipedia.org/wiki/Name_mangling">mangling</a>. This may affect performance and should only be used for debugging purposes.</td>
</tr>
<tr>
<td><code>--profile</code></td>
<td>Enables production <a href="https://react.dev/reference/react/Profiler">profiling for React</a>. This may affect performance.</td>
</tr>
<tr>
<td><code>-o, --output</code></td>
<td>Build and save binary analyzer data and UI files to <code>&lt;distDir&gt;/diagnostics/analyze</code> without serving.</td>
</tr>
<tr>
<td><code>--snapshot &lt;name&gt;</code></td>
<td>Save a named snapshot, replacing an earlier capture with the same name.</td>
</tr>
<tr>
<td><code>--port &lt;port&gt;</code></td>
<td>Specify a port number to serve the analyzer on. (default: 4000, env: PORT)</td>
</tr>
</tbody></table>
<h3 id="next-analyze-export-options"><code>next analyze export</code> options</h3>
<p>The <code>export</code> subcommand streams an existing snapshot as a series of JSON Lines. It does not run analysis itself or start the web UI.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available export options.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>The application directory containing the saved analysis. Defaults to the current directory.</td>
</tr>
<tr>
<td><code>--snapshot &lt;name&gt;</code></td>
<td>Select a saved snapshot by name. Defaults to the newest retained snapshot.</td>
</tr>
<tr>
<td><code>--route &lt;route&gt;</code></td>
<td>Restrict export to one route (still includes the full module graph).</td>
</tr>
<tr>
<td><code>--dist-dir &lt;directory&gt;</code></td>
<td>Select an explicit relative or absolute build directory without reading <code>next.config</code>.</td>
</tr>
</tbody></table>
<h3 id="next-experimental-request-insights-options"><code>next experimental-request-insights</code> options</h3>
<p><code>next experimental-request-insights</code> inspects recent App Router request timelines from a running development server. Requires <code>experimental.requestInsights</code>. See <a href="#/docs/app/guides/request-insights">Diagnosing slow requests</a> for the diagnostic workflow.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>-h, --help</code></td>
<td>Show all available options.</td>
</tr>
</tbody></table>
<h3 id="next-experimental-request-insights-list-options"><code>next experimental-request-insights list</code> options</h3>
<p>The <code>list</code> subcommand (alias <code>ls</code>) lists recent requests.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>[directory]</code></td>
<td>A directory containing the Next.js application. Defaults to the current directory.</td>
</tr>
<tr>
<td><code>--url &lt;url&gt;</code></td>
<td>Override automatic discovery with the running development server's URL.</td>
</tr>
<tr>
<td><code>--json</code></td>
<td>Output request summaries as JSON.</td>
</tr>
<tr>
<td><code>--route &lt;route&gt;</code></td>
<td>Match a route template or request URL pathname.</td>
</tr>
<tr>
<td><code>--sort &lt;order&gt;</code></td>
<td>Order by <code>newest</code> (default) or <code>start</code> time. Both keep the most recent requests.</td>
</tr>
<tr>
<td><code>--limit &lt;count&gt;</code></td>
<td>Maximum number of requests to return. Defaults to 10.</td>
</tr>
</tbody></table>
<h3 id="next-experimental-request-insights-get-options"><code>next experimental-request-insights get</code> options</h3>
<p>The <code>get</code> subcommand inspects one request.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;request-id&gt;</code></td>
<td>A full request ID or unambiguous prefix.</td>
</tr>
<tr>
<td><code>[directory]</code></td>
<td>A directory containing the Next.js application. Defaults to the current directory.</td>
</tr>
<tr>
<td><code>--url &lt;url&gt;</code></td>
<td>Override automatic discovery with the running development server's URL.</td>
</tr>
<tr>
<td><code>--json</code></td>
<td>Output the complete request, including span attributes, as JSON.</td>
</tr>
<tr>
<td><code>--kind &lt;kind&gt;</code></td>
<td>Select <code>request</code> or <code>instant-insights</code> when both share an ID.</td>
</tr>
</tbody></table>
<h2 id="examples">Examples</h2>
<h3 id="debugging-prerender-errors">Debugging prerender errors</h3>
<p>If you encounter prerendering errors during <code>next build</code>, you can pass the <code>--debug-prerender</code> flag to get more detailed output:</p>
<pre data-lang='bash title="Terminal"'><code>next build --debug-prerender</code></pre>
<p>This enables several experimental options to make debugging easier:</p>
<ul>
<li>Disables server code minification:<ul>
<li><code>experimental.serverMinification = false</code></li>
<li><code>experimental.turbopackMinify = false</code></li>
</ul>
</li>
<li>Generates source maps for server bundles:<ul>
<li><code>experimental.serverSourceMaps = true</code></li>
</ul>
</li>
<li>Continues building even after the first prerender error, so you can see all issues at once:<ul>
<li><code>experimental.prerenderEarlyExit = false</code></li>
</ul>
</li>
</ul>
<p>This helps surface more readable stack traces and code frames in the build output.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>--debug-prerender</code> is for debugging in development only. Do not deploy builds generated with <code>--debug-prerender</code> to production, as it may impact performance.</p>
</blockquote>
<h3 id="building-specific-routes">Building specific routes</h3>
<p>You can build only specific routes in the App and Pages Routers using the <code>--debug-build-paths</code> option. This is useful for faster debugging when working with large applications. The <code>--debug-build-paths</code> option accepts comma-separated file paths, supports glob patterns, and excludes any path prefixed with <code>!</code>:</p>
<pre data-lang='bash title="Terminal"'><code># Build a specific route
next build --debug-build-paths="app/page.tsx"

# Build more than one route
next build --debug-build-paths="app/page.tsx,pages/index.tsx"

# Include route group folders in the path
next build --debug-build-paths="app/(marketing)/about/page.tsx"

# Use glob patterns
next build --debug-build-paths="app/**/page.tsx"
next build --debug-build-paths="pages/*.tsx"

# Exclude routes with a ! prefix
next build --debug-build-paths="app/**/page.tsx,!app/admin/**"</code></pre>
<p>You can combine <code>--debug-build-paths</code> with <code>--debug-prerender</code> for more detailed prerender diagnostics.</p>
<p>In projects that keep routes under <code>src/</code>, paths resolve with or without the <code>src/</code> prefix, so both <code>app/page.tsx</code> and <code>src/app/page.tsx</code> match the same route.</p>
<p>Only matching routes appear in the route table. When you select an App Router route, Next.js also includes the built-in <code>/_not-found</code> route.</p>
<h3 id="changing-the-default-port">Changing the default port</h3>
<p>By default, Next.js uses <code>http://localhost:3000</code> during development and with <code>next start</code>. The default port can be changed with the <code>-p</code> option, like so:</p>
<pre data-lang='bash title="Terminal"'><code>next dev -p 4000</code></pre>
<p>Or using the <code>PORT</code> environment variable:</p>
<pre data-lang='bash title="Terminal"'><code>PORT=4000 next dev</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>PORT</code> cannot be set in <code>.env</code> as booting up the HTTP server happens before any other code is initialized.</p>
</blockquote>
<h3 id="using-https-during-development">Using HTTPS during development</h3>
<p>For certain use cases like webhooks or authentication, you can use <a href="https://developer.mozilla.org/en-US/docs/Glossary/HTTPS">HTTPS</a> to have a secure environment on <code>localhost</code>. Next.js can generate a self-signed certificate with <code>next dev</code> using the <code>--experimental-https</code> flag:</p>
<pre data-lang='bash title="Terminal"'><code>next dev --experimental-https</code></pre>
<p>With the generated certificate, the Next.js development server will exist at <code>https://localhost:3000</code>. The default port <code>3000</code> is used unless a port is specified with <code>-p</code>, <code>--port</code>, or <code>PORT</code>.</p>
<p>You can also provide a custom certificate and key with <code>--experimental-https-key</code> and <code>--experimental-https-cert</code>. Optionally, you can provide a custom CA certificate with <code>--experimental-https-ca</code> as well.</p>
<pre data-lang='bash title="Terminal"'><code>next dev --experimental-https --experimental-https-key ./certificates/localhost-key.pem --experimental-https-cert ./certificates/localhost.pem</code></pre>
<p><code>next dev --experimental-https</code> is only intended for development and creates a locally trusted certificate with <a href="https://github.com/FiloSottile/mkcert"><code>mkcert</code></a>. In production, use properly issued certificates from trusted authorities.</p>
<h3 id="configuring-a-timeout-for-downstream-proxies">Configuring a timeout for downstream proxies</h3>
<p>When deploying Next.js behind a downstream proxy (e.g. a load-balancer like AWS ELB/ALB), it's important to configure Next's underlying HTTP server with <a href="https://nodejs.org/api/http.html#http_server_keepalivetimeout">keep-alive timeouts</a> that are <em>larger</em> than the downstream proxy's timeouts. Otherwise, once a keep-alive timeout is reached for a given TCP connection, Node.js will immediately terminate that connection without notifying the downstream proxy. This results in a proxy error whenever it attempts to reuse a connection that Node.js has already terminated.</p>
<p>To configure the timeout values for the production Next.js server, pass <code>--keepAliveTimeout</code> (in milliseconds) to <code>next start</code>, like so:</p>
<pre data-lang='bash title="Terminal"'><code>next start --keepAliveTimeout 70000</code></pre>
<h3 id="passing-nodejs-arguments">Passing Node.js arguments</h3>
<p>You can pass any <a href="https://nodejs.org/api/cli.html#cli_node_options_options">node arguments</a> to <code>next</code> commands. For example:</p>
<pre data-lang='bash title="Terminal"'><code>NODE_OPTIONS='--throw-deprecation' next
NODE_OPTIONS='-r esm' next
NODE_OPTIONS='--inspect' next</code></pre>
<h3 id="cpu-profiling">CPU profiling</h3>
<p>You can capture CPU profiles to analyze performance bottlenecks in your Next.js application. The <code>--experimental-cpu-prof</code> flag enables V8's built-in CPU profiler and saves profiles to <code>.next-profiles/</code> when the process exits:</p>
<pre data-lang='bash title="Terminal"'><code># Profile the build process
next build --experimental-cpu-prof

# Profile the dev server (profile saved on Ctrl+C or SIGTERM)
next dev --experimental-cpu-prof

# Profile the production server
next start --experimental-cpu-prof</code></pre>
<p>The generated <code>.cpuprofile</code> files can be opened in Chrome DevTools (Performance tab → Load profile) or other V8-compatible profiling tools.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Profile files are named with a descriptive prefix, a timestamp, and the process ID. The profiles generated depend on the command:</p>
<p><strong><code>next dev</code>:</strong></p>
<ul>
<li><code>dev-main-*</code> - Parent process (dev server orchestration)</li>
<li><code>dev-server-*</code> - Child server process (request handling and rendering) - this is typically what you want to analyze</li>
</ul>
<p><strong><code>next build</code> (Turbopack):</strong></p>
<ul>
<li><code>build-main-*</code> - Main build orchestration process, including Turbopack compilation</li>
<li><code>build-static-worker-*</code> - Static generation worker, one profile per worker</li>
</ul>
<p><strong><code>next build</code> (Webpack):</strong></p>
<ul>
<li><code>build-main-*</code> - Main build orchestration process</li>
<li><code>build-webpack-client-*</code> - Client bundle compilation worker</li>
<li><code>build-webpack-server-*</code> - Server bundle compilation worker</li>
<li><code>build-webpack-edge-server-*</code> - Edge runtime compilation worker</li>
<li><code>build-static-worker-*</code> - Static generation worker, one profile per worker</li>
</ul>
<p><strong><code>next start</code>:</strong></p>
<ul>
<li><code>start-main-*</code> - Production server process</li>
</ul>
</blockquote>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td>Add the <code>next analyze export</code> command.</td>
</tr>
<tr>
<td><code>v16.1.0</code></td>
<td>Add the <code>next upgrade</code> command</td>
</tr>
<tr>
<td><code>v16.1.0</code></td>
<td>Add the <code>next experimental-analyze</code> command</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td>The JS bundle size metrics have been removed from <code>next build</code></td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td>Add the <code>next typegen</code> command</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td>Add <code>--debug-prerender</code> option for <code>next build</code> to help debug prerender errors.</td>
</tr>
</tbody></table>
`
})
