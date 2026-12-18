registerDocument("/docs/app/guides/local-development", {
  ko: `<p>Next.js는 훌륭한 개발자 경험을 제공하기 위해 설계되었습니다. 애플리케이션 성장으로, 당신은 더 느리게 편집 시간을 로컬 개발 중에 알 수 있습니다. 이 가이드는 공통 컴파일 시간의 성능 문제를 식별하고 수정할 수 있도록 도와줍니다.</p>
<h2 id="local-dev-vs-production">로컬 dev vs. 생산</h2>
<p><code>next dev</code>을 가진 개발 과정은 <code>next build</code>와 <code>next start</code> 보다는 다릅니다.</p>
<p><code>next dev</code>은 애플리케이션에 경로가 열리고 탐색합니다. 컴파일하기 위해 모든 경로에 대기하지 않고 dev 서버를 시작할 수 있습니다. 이는 빠르고 적은 메모리를 사용합니다. 생산 빌드를 실행하면 축소 파일과 콘텐츠 해시를 생성하고, 로컬 개발을 위해 필요하지 않습니다.</p>
<h2 id="system-configuration">System 구성</h2>
<h3 id="1-check-your-computers-antivirus">1. 컴퓨터의 바이러스를 검사</h3>
<p>바이러스 백신 소프트웨어는 파일 액세스를 느리게 할 수 있습니다. Windows 기계에서 더 일반적이더라도이 바이러스 백신 도구가 설치된 모든 시스템에 대한 문제가 될 수 있습니다.</p>
<p>Windows에서 Microsoft Defender Antivirus exclusion 목록에 프로젝트를 추가 할 수 있습니다. <a href="https://support.microsoft.com/en-us/windows/virus-and-threat-protection-in-the-windows-security-app-1362f4cd-d71a-b52a-0b66-c2820032b65e#bkmk_threat-protection-settings">↗ Microsoft Defender Antivirus exclusion list</a></p>
<ol>
<li>"Windows Security" 애플리케이션을 열고 "Virus &amp; Threat Protection" → "Manage settings" → "Add or remove exclusions"을 선택하십시오.</li>
<li>"Folder"를 추가합니다. 프로젝트 폴더를 선택하십시오.</li>
</ol>
<p>또는, Microsoft Defender의 "performance mode"를 사용하는 <a href="#/docs/app/guides/local-development#3-windows-use-dev-drive-or-wsl-2">Dev Drive</a>를 활성화하고 사용할 수 있습니다. <a href="https://learn.microsoft.com/en-us/windows/dev-drive/#understanding-security-risks-and-trust-in-relation-to-dev-drive">↗ uses Microsoft Defender's "performance mode"</a></p>
<p>macOS에서 터미널 내부의 게이트키를 비활성화 할 수 있습니다. <a href="https://support.apple.com/guide/security/gatekeeper-and-runtime-protection-sec5599b66df/web">↗ Gatekeeper</a></p>
<ol>
<li>터미널에서 <code>sudo spctl developer-mode enable-terminal</code>을 실행합니다.</li>
<li>"System Settings" 앱을 열고 "Privacy &amp; Security" → "Developer Tools"를 선택하십시오.</li>
<li>터미널을 열고 활성화합니다. iTerm 또는 Ghostty와 같은 제3자 터미널을 사용하는 경우, 해당 목록에 추가하십시오.</li>
<li>터미널을 재시작합니다.</li>
</ol>
<p><img alt="Screenshot of macOS System Settings showing the Privacy &amp; Security pane" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/macos-gatekeeper-privacy-and-security.png"/></p>
<p><img alt="Screenshot of macOS System Settings showing the Developer Tools options" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/macos-gatekeeper-developer-tools.png"/></p>
<p>만약 당신이 또는 고용주가 시스템에 다른 안티 바이러스 솔루션을 구성, 당신은 그 제품에 대한 관련 설정을 검사해야 합니다.</p>
<h3 id="2-avoid-common-docker-pitfalls">2. 일반적인 도커 pitfalls를 피하십시오</h3>
<p>Mac 또는 Windows에서 개발을위한 Docker를 사용하는 경우 Docker가 Docker없이 Next.js를 실행하는 것보다 훨씬 느리게 성능을 경험할 수 있습니다.</p>
<p>이 일반적으로 생산 또는 Docker가 Linux에서 기본적으로 실행할 때 문제가되지 않습니다. 프로젝트 파일이 Docker Desktop의 호스트 - VM 파일 공유 레이어를 가로지르지 않기 때문입니다.</p>
<p>프로젝트 파일은 macOS 또는 Windows 호스트에 저장되며 Docker Desktop 또는 이와 유사한 도구를 통해 컨테이너에 장착 된 호스트 - VM 파일 - 쉐이링 레이어는 파일 시스템 이벤트를 전파하거나 실패 할 수 있습니다. 이 빠른 초 또는 분 정도를 끄는 것을 초래할 수 있습니다, 동일한 신청은 독수리 없이 주인에 개발할 때 빨리 갱신을 보여줍니다. <a href="#/docs/architecture/fast-refresh">↗ Fast Refresh</a></p>
<p>최고의 개발 경험</p>
<ul>
<li>개발 중에 Docker (<code>npm run dev</code> 또는 <code>pnpm dev</code>)가 없는 Next.js를 실행하십시오.</li>
<li>생산 배치 및 테스트 생산 빌드에 대한 Docker를 예약하십시오.</li>
<li>개발용 Docker를 사용해야 하는 경우, Linux 기계 또는 수동으로 구성된 가상 머신에서 Docker를 기본적으로 실행하는 것을 고려하십시오. 수동으로 구성된 가상 머신을 사용하는 경우 소스 코드를 VM으로 이동하고 호스트에서 공유하지 마십시오.</li>
<li>Docker Desktop을 사용한다면 동기화된 파일 공유를 사용하여 평가하십시오. 동기화된 파일 공유는 여전히 호스트에 Next.js를 직접 실행하기에 비해 지연 시간을 추가하지만, 오염에 대한 리조트없이 파일 표시 신뢰성을 향상시킬 수 있습니다. <a href="https://docs.docker.com/desktop/features/synchronized-file-sharing/">↗ synchronized file shares</a></li>
<li><code>watchOptions.pollIntervalMs</code>을 사용하여 <code>next.config.js</code>를 사용하여 빠른 새로 고침 문제를 작업하십시오. 마지막 리조트로만 사용하십시오. 오염은 상당한 대기 시간을 추가하고 CPU 및 I / O 사용을 압축 할 수 있습니다.</li>
</ul>
<p>생산용 Docker 배포에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/deploying#docker">↗ Learn more about Docker deployment</a></p>
<h3 id="3-windows-use-dev-drive-or-wsl-2">3. (Windows) Dev 드라이브 또는 WSL 2를 사용하십시오</h3>
<p>Windows 11의 Dev Drive 기능은 일반적인 개발 워크플로우에 대한 성능을 향상시키기 위해 대안 파일 시스템을 사용합니다. Microsoft는 구성하는 방법을 설명하는 가이드가 있습니다. <a href="https://learn.microsoft.com/en-us/windows/dev-drive/">↗ Microsoft has a guide explaining how to configure it</a></p>
<p>또는 Windows는 Linux 용 Windows Subsystem을 사용하여 Linux 가상 머신을 설정하는 쉬운 방법을 제공합니다. WSL 2.를 사용하여 더 나은 성능을 볼 수 있습니다. <a href="https://learn.microsoft.com/en-us/windows/wsl/">↗ Windows Subsystem for Linux</a></p>
<p>WSL 2를 사용할 때 가상 머신의 파일 시스템 내부의 프로젝트 디렉터리를 저장하십시오 (예 : <code>/home/$USER/project</code>) 및 Windows 드라이브에 있지 않음 (예 : <code>C:\\</code> 또는 <code>/mnt/c</code>). 이 작업을 수행하지 않으면, 당신은 더 나쁜 성능과 파일 업데이트가 제대로 반영되지 않을 수 있습니다.</p>
<h2 id="improving-application-development-performance">적용분야의</h2>
<h3 id="1-update-nextjs-and-use-turbopack">1. Update Next.js 및 Turbopack 사용</h3>
<p>Next.js의 최신 버전을 사용했는지 확인하십시오. 각 새로운 버전은 종종 성능 개선을 포함합니다.</p>
<p>Turbopack은 이제 Next.js 개발의 기본 묶음 장치이며 webpack에 상당한 성능 개선을 제공합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest
pnpm dev  # Turbopack is used by default</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest
npm run dev  # Turbopack is used by default</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest
yarn dev  # Turbopack is used by default</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest
bun dev  # Turbopack is used by default</code></pre>
<p>Turbopack 대신 Webpack을 사용해야하는 경우, 선택 할 수 있습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev --webpack</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev -- --webpack</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev --webpack</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run dev --webpack</code></pre>
<p>Turbopack에 대해 자세히 알아보세요. 더 많은 정보를 위해 업그레이드 가이드와 코모드를 참조하십시오. <a href="https://nextjs.org/blog/turbopack-for-development-stable">↗ Learn more about Turbopack</a> <a href="#/docs/app/guides/upgrading">↗ upgrade guides</a></p>
<h3 id="2-check-your-imports">2. 가져오기 확인</h3>
<p>코드를 가져올 방법은 컴파일 및 번들링 시간에 크게 영향을 줄 수 있습니다. 패키지 번들링에 대한 자세한 내용을 알아보고 <a href="https://github.com/sverweij/dependency-cruiser">Dependency Cruiser</a> 또는 <a href="https://github.com/pahen/madge">Madge</a>와 같은 도구를 탐험하십시오. <a href="#/docs/app/guides/package-bundling">↗ optimizing package bundling</a></p>
<h4 id="icon-libraries">Icon 라이브러리</h4>
<p><code>@material-ui/icons</code>, <code>@phosphor-icons/react</code>, <code>react-icons</code> 같은 라이브러리는 수천 개의 아이콘을 가져올 수 있습니다. 단 몇 가지만 사용할 수 있습니다. 필요한 아이콘만 가져올 수 있습니다.</p>
<pre data-lang="jsx"><code>// Instead of this:
import { TriangleIcon } from '@phosphor-icons/react'

// Do this:
import { TriangleIcon } from '@phosphor-icons/react/dist/csr/Triangle'</code></pre>
<p>당신은 종종 당신이 사용하는 아이콘 라이브러리에 대한 문서에 사용 할 수 있는 가져 오기 패턴을 찾을 수 있습니다. 이 예는 <a href="https://www.npmjs.com/package/@phosphor-icons/react#import-performance-optimization">@phosphor-icons/react</a> 권고를 따르십시오.</p>
<p><code>react-icons</code>과 같은 라이브러리에는 다양한 아이콘 세트가 포함되어 있습니다. 그 세트를 가진 1 세트와 스틱을 선택하십시오.</p>
<p>예를 들어, 애플리케이션 <code>react-icons</code>을 사용 하 여 이러한 모든 가져올 경우:</p>
<ul>
<li><code>pi</code> (퍼포스 아이콘)</li>
<li><code>md</code> (물자 디자인 아이콘)</li>
<li><code>tb</code> (태블러 아이콘)</li>
<li><code>cg</code> (메가바이트)</li>
</ul>
<p>결합된 그들은 컴파일러가 핸들을 가지고 있는 수천 개의 모듈의 10개가 될 것이며, 각 단일 가져오기만 사용할 경우도 있습니다.</p>
<h4 id="barrel-files">배럴 파일</h4>
<p>"Barrel file"는 다른 파일에서 많은 항목을 내보내기하는 파일입니다. 컴파일러가 가져 오기를 사용하여 모듈 범위의 부작용이 있는지 찾아서 빌드를 느리게 할 수 있습니다.</p>
<p>특정 파일에서 직접 가져올 수 있습니다. 배럴 파일과 Next.js의 내장 최적화에 대해 자세히 알아보세요. <a href="https://vercel.com/blog/how-we-optimized-package-imports-in-next-js">↗ Learn more about barrel files</a></p>
<h4 id="optimize-package-imports">패키지 가져오기 최적화</h4>
<p>Next.js는 특정 패키지에 대한 가져오기을 자동으로 최적화 할 수 있습니다. 배럴 파일을 사용하는 패키지를 사용하는 경우 <code>next.config.js</code>에 추가하십시오.</p>
<pre data-lang="jsx"><code>module.exports = {
  experimental: {
    optimizePackageImports: ['package-name'],
  },
}</code></pre>
<p>Turbopack은 자동으로 가져오기을 분석하고 최적화합니다. 이 구성이 필요하지 않습니다.</p>
<h3 id="3-check-your-tailwind-css-setup">3. Tailwind CSS 설정 확인</h3>
<p>Tailwind CSS를 사용한다면 제대로 설정해야 합니다.</p>
<p>일반적인 실수는 <code>node_modules</code> 또는 스캔되지 않은 파일의 다른 큰 디렉터리를 포함하는 방식으로 <code>content</code> 배열을 구성합니다.</p>
<p>Tailwind CSS 버전 3.4.8 또는 새로운 버전은 빌드를 느리게 할 수 있는 설정에 대해 경고합니다.</p>
<ol>
<li><p><code>tailwind.config.js</code>에서 스캔 할 파일에 대해 특정합니다.</p>
<pre data-lang="jsx"><code>module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}', // Good
    // This might be too broad
    // It will match \`packages/**/node_modules\` too
    // '../../packages/**/*.{js,ts,jsx,tsx}',
  ],
}</code></pre>
</li>
<li><p>불필요한 파일을 스캐닝하지 마십시오:</p>
<pre data-lang="jsx"><code>module.exports = {
  content: [
    // Better - only scans the 'src' folder
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
}</code></pre>
</li>
</ol>
<h3 id="4-check-custom-webpack-settings">4. 사용자 정의 웹팩 설정 확인</h3>
<p>사용자 정의 웹팩 설정을 추가하면 컴파일을 느리게 할 수 있습니다.</p>
<p>로컬 개발에 필요한 경우 고려하십시오. 생산 빌드에 대한 특정 도구를 포함하거나 기본 Turbopack 번들러를 사용하여 탐색하고 대신로드를 구성 할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">↗ loaders</a></p>
<h3 id="5-optimize-memory-usage">5. 메모리 사용 최적화</h3>
<p>앱이 매우 크면 메모리가 더 필요 할 수 있습니다.</p>
<p>Memory 사용 최적화에 대해 자세히 알아보세요. <a href="#/docs/app/guides/memory-usage">↗ Learn more about optimizing memory usage</a></p>
<h3 id="6-server-components-and-data-fetching">6. 서버 성분 및 자료 fetching</h3>
<p>Server 컴포넌트로 변경은 컴포넌트에 대한 새로운 데이터를 가져 오는 새로운 변경을 표시하기 위해 로컬에서 렌더링하는 전체 페이지를 다시 렌더링합니다.</p>
<p>실험적인 <code>serverComponentsHmrCache</code> 옵션은 핫 모듈 교체 (HMR)의 서버 컴포넌트에 <code>fetch</code> 응답을 캐시 할 수 있습니다 로컬 개발에서 새로 고침. 이 결과가 빠른 응답으로 감소하고 청구 된 API 통화에 대한 비용을 절감합니다.</p>
<p>실험 옵션에 대해 더 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache">↗ Learn more about the experimental option</a></p>
<h2 id="tools-for-finding-problems">문제를 찾는 도구</h2>
<h3 id="detailed-fetch-logging">상세한 fetch 로깅</h3>
<p><code>next.config.js</code> 파일에서 <code>logging.fetches</code> 옵션을 사용하여 개발 중에 일어나는 일에 대한 자세한 정보를 보려면:</p>
<pre data-lang="js"><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<p>fetch logging에 대해 자세히 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/logging">↗ Learn more about fetch logging</a></p>
<h3 id="turbopack-tracing">Turbopack tracing</h3>
<p>Turbopack tracing은 로컬 개발 중에 애플리케이션의 성능을 이해하는 데 도움이되는 도구입니다. 컴파일하고 관련있는 방법을 각 모듈에 대해 자세히 알아볼 수 있습니다.</p>
<ol>
<li><p>다음의 최신 버전이 설치되어 있는지 확인하십시오.</p>
</li>
<li><p>Turbopack 추적 파일을 생성:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev --internal-trace</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev -- --internal-trace</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev --internal-trace</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev --internal-trace</code></pre>
</li>
<li><p>애플리케이션을 탐색하거나 문제를 재현하기 위해 파일을 편집합니다.</p>
</li>
<li><p>Next.js 개발 서버를 중지합니다.</p>
</li>
<li><p><code>trace-turbopack.bin</code>라는 파일은 <code>.next-profiles</code> 폴더에서 사용할 수 있습니다.</p>
</li>
<li><p><code>npx next internal trace [path-to-file]</code>을 사용하여 파일을 해석 할 수 있습니다.</p>
<pre data-lang="bash"><code>npx next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p><code>trace</code>이 사용할 수없는 버전에서 명령은 <code>turbo-trace-server</code>라는 이름이었습니다.</p>
<pre data-lang="bash"><code>npx next internal turbo-trace-server .next-profiles/trace-turbopack.bin</code></pre>
</li>
<li><p>추적 서버가 실행되면 <a href="https://trace.nextjs.org/">https://trace.nextjs.org/</a>에서 추적을 볼 수 있습니다.</p>
</li>
<li><p>기본적으로 추적 뷰어는 각 개별 시간을 볼 수 있도록 타이밍을 집계합니다. "주문에서"로 전환 할 수 있습니다. "주문에서"로 볼 수 있습니다.</p>
</li>
</ol>
<blockquote>
<p>알아 두기</p>
<p>trace 파일은 프로젝트 루트의 <code>.next-profiles</code> 디렉터리에 배치됩니다.</p>
</blockquote>
<h3 id="still-having-problems">아직도 문제가 있습니까?</h3>
<p><a href="#/docs/app/guides/local-development#turbopack-tracing">Turbopack Tracing</a> 섹션에서 생성된 추적 파일을 공유하고 GitHub 의 토론 또는 <a href="https://nextjs.org/discord">Discord</a>에 공유하십시오. <a href="https://github.com/vercel/next.js/discussions">↗ GitHub의 토론</a></p>
`,
  en: `<p>Next.js is designed to provide a great developer experience. As your application grows, you might notice slower compilation times during local development. This guide will help you identify and fix common compile-time performance issues.</p>
<h2 id="local-dev-vs-production">Local dev vs. production</h2>
<p>The development process with <code>next dev</code> is different than <code>next build</code> and <code>next start</code>.</p>
<p><code>next dev</code> compiles routes in your application as you open or navigate to them. This enables you to start the dev server without waiting for every route in your application to compile, which is both faster and uses less memory. Running a production build applies other optimizations, like minifying files and creating content hashes, which are not needed for local development.</p>
<h2 id="system-configuration">System configuration</h2>
<h3 id="1-check-your-computers-antivirus">1. Check your computer's antivirus</h3>
<p>Antivirus software can slow down file access. While this is more common on Windows machines, this can be an issue for any system with an antivirus tool installed.</p>
<p><strong>On Windows,</strong> you can add your project to the <a href="https://support.microsoft.com/en-us/windows/virus-and-threat-protection-in-the-windows-security-app-1362f4cd-d71a-b52a-0b66-c2820032b65e#bkmk_threat-protection-settings">Microsoft Defender Antivirus exclusion list</a>.</p>
<ol>
<li>Open the <strong>"Windows Security"</strong> application and then select <strong>"Virus &amp; threat protection"</strong> → <strong>"Manage settings"</strong> → <strong>"Add or remove exclusions"</strong>.</li>
<li>Add a <strong>"Folder"</strong> exclusion. Select your project folder.</li>
</ol>
<p>Alternatively, you can enable and use a <a href="#/docs/app/guides/local-development#3-windows-use-dev-drive-or-wsl-2">Dev Drive</a>, which <a href="https://learn.microsoft.com/en-us/windows/dev-drive/#understanding-security-risks-and-trust-in-relation-to-dev-drive">uses Microsoft Defender's "performance mode"</a>.</p>
<p><strong>On macOS,</strong> you can disable <a href="https://support.apple.com/guide/security/gatekeeper-and-runtime-protection-sec5599b66df/web">Gatekeeper</a> inside of your terminal.</p>
<ol>
<li>Run <code>sudo spctl developer-mode enable-terminal</code> in your terminal.</li>
<li>Open the <strong>"System Settings"</strong> app and then select <strong>"Privacy &amp; Security"</strong> → <strong>"Developer Tools"</strong>.</li>
<li>Ensure your terminal is listed and enabled. If you're using a third-party terminal like iTerm or Ghostty, add that to the list.</li>
<li>Restart your terminal.</li>
</ol>
<p><img alt="Screenshot of macOS System Settings showing the Privacy &amp; Security pane" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/macos-gatekeeper-privacy-and-security.png"/></p>
<p><img alt="Screenshot of macOS System Settings showing the Developer Tools options" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/macos-gatekeeper-developer-tools.png"/></p>
<p>If you or your employer have configured any other Antivirus solutions on your system, you should inspect the relevant settings for those products.</p>
<h3 id="2-avoid-common-docker-pitfalls">2. Avoid common Docker pitfalls</h3>
<p>If you're using Docker for development on Mac or Windows, you may experience significantly slower performance compared to running Next.js without Docker.</p>
<p>This generally isn't an issue in production or when Docker runs natively on Linux, because project files don't cross Docker Desktop's host-to-VM file-sharing layer.</p>
<p>When project files are stored on the macOS or Windows host and mounted into a container through Docker Desktop or similar tools, the host-to-VM file-sharing layer can delay or fail to propagate filesystem events. This can cause <a href="#/docs/architecture/fast-refresh">Fast Refresh</a> to take seconds or even minutes, while the same application shows updates quickly when developed on the host without Docker.</p>
<p>For the best development experience:</p>
<ul>
<li>Run Next.js without Docker (<code>npm run dev</code> or <code>pnpm dev</code>) during development.</li>
<li>Reserve Docker for production deployments and testing production builds.</li>
<li>If you must use Docker for development, consider running Docker natively on a Linux machine or a manually configured virtual machine. If using a manually configured virtual machine, move the source code into the VM and do not share it from the host.</li>
<li>If you're using Docker Desktop, evaluate using <a href="https://docs.docker.com/desktop/features/synchronized-file-sharing/">synchronized file shares</a>. Synchronized file shares still add latency compared to running Next.js directly on the host, but can improve file-watching reliability without resorting to polling.</li>
<li>Avoid using <code>watchOptions.pollIntervalMs</code> in <code>next.config.js</code> to work around Fast Refresh issues. Only use it as a last resort. Polling adds significant latency and can drastically increase CPU and I/O usage.</li>
</ul>
<p><a href="#/docs/app/getting-started/deploying#docker">Learn more about Docker deployment</a> for production use.</p>
<h3 id="3-windows-use-dev-drive-or-wsl-2">3. (Windows) Use Dev Drive or WSL 2</h3>
<p>Windows 11's Dev Drive feature uses an alternative filesystem to improve performance for common development workflows. <a href="https://learn.microsoft.com/en-us/windows/dev-drive/">Microsoft has a guide explaining how to configure it</a>.</p>
<p>Alternatively, Windows provides an easy way to set up a Linux virtual machine using <a href="https://learn.microsoft.com/en-us/windows/wsl/">Windows Subsystem for Linux</a>. You may see better performance by using WSL 2.</p>
<p>When using WSL 2, store your project directory inside the virtual machine's filesystem (e.g. <code>/home/$USER/project</code>) and not on a Windows drive (e.g. <code>C:\\</code> or <code>/mnt/c</code>). If you do not do this, you will experience worse performance and file updates may not be reflected properly in development.</p>
<h2 id="improving-application-development-performance">Improving application development performance</h2>
<h3 id="1-update-nextjs-and-use-turbopack">1. Update Next.js and use Turbopack</h3>
<p>Make sure you're using the latest version of Next.js. Each new version often includes performance improvements.</p>
<p>Turbopack is now the default bundler for Next.js development and provides significant performance improvements over webpack.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest
pnpm dev  # Turbopack is used by default</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest
npm run dev  # Turbopack is used by default</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest
yarn dev  # Turbopack is used by default</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest
bun dev  # Turbopack is used by default</code></pre>
<p>If you need to use Webpack instead of Turbopack, you can opt-in:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev --webpack</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev -- --webpack</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev --webpack</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run dev --webpack</code></pre>
<p><a href="https://nextjs.org/blog/turbopack-for-development-stable">Learn more about Turbopack</a>. See our <a href="#/docs/app/guides/upgrading">upgrade guides</a> and codemods for more information.</p>
<h3 id="2-check-your-imports">2. Check your imports</h3>
<p>The way you import code can greatly affect compilation and bundling time. Learn more about <a href="#/docs/app/guides/package-bundling">optimizing package bundling</a> and explore tools like <a href="https://github.com/sverweij/dependency-cruiser">Dependency Cruiser</a> or <a href="https://github.com/pahen/madge">Madge</a>.</p>
<h4 id="icon-libraries">Icon libraries</h4>
<p>Libraries like <code>@material-ui/icons</code>, <code>@phosphor-icons/react</code>, or <code>react-icons</code> can import thousands of icons, even if you only use a few. Try to import only the icons you need:</p>
<pre data-lang="jsx"><code>// Instead of this:
import { TriangleIcon } from '@phosphor-icons/react'

// Do this:
import { TriangleIcon } from '@phosphor-icons/react/dist/csr/Triangle'</code></pre>
<p>You can often find what import pattern to use in the documentation for the icon library you're using. This example follows <a href="https://www.npmjs.com/package/@phosphor-icons/react#import-performance-optimization"><code>@phosphor-icons/react</code></a> recommendation.</p>
<p>Libraries like <code>react-icons</code> includes many different icon sets. Choose one set and stick with that set.</p>
<p>For example, if your application uses <code>react-icons</code> and imports all of these:</p>
<ul>
<li><code>pi</code> (Phosphor Icons)</li>
<li><code>md</code> (Material Design Icons)</li>
<li><code>tb</code> (tabler-icons)</li>
<li><code>cg</code> (cssgg)</li>
</ul>
<p>Combined they will be tens of thousands of modules that the compiler has to handle, even if you only use a single import from each.</p>
<h4 id="barrel-files">Barrel files</h4>
<p>"Barrel files" are files that export many items from other files. They can slow down builds because the compiler has to parse them to find if there are side-effects in the module scope by using the import.</p>
<p>Try to import directly from specific files when possible. <a href="https://vercel.com/blog/how-we-optimized-package-imports-in-next-js">Learn more about barrel files</a> and the built-in optimizations in Next.js.</p>
<h4 id="optimize-package-imports">Optimize package imports</h4>
<p>Next.js can automatically optimize imports for certain packages. If you are using packages that utilize barrel files, add them to your <code>next.config.js</code>:</p>
<pre data-lang="jsx"><code>module.exports = {
  experimental: {
    optimizePackageImports: ['package-name'],
  },
}</code></pre>
<p>Turbopack automatically analyzes imports and optimizes them. It does not require this configuration.</p>
<h3 id="3-check-your-tailwind-css-setup">3. Check your Tailwind CSS setup</h3>
<p>If you're using Tailwind CSS, make sure it's set up correctly.</p>
<p>A common mistake is configuring your <code>content</code> array in a way which includes <code>node_modules</code> or other large directories of files that should not be scanned.</p>
<p>Tailwind CSS version 3.4.8 or newer will warn you about settings that might slow down your build.</p>
<ol>
<li><p>In your <code>tailwind.config.js</code>, be specific about which files to scan:</p>
<pre data-lang="jsx"><code>module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}', // Good
    // This might be too broad
    // It will match \`packages/**/node_modules\` too
    // '../../packages/**/*.{js,ts,jsx,tsx}',
  ],
}</code></pre>
</li>
<li><p>Avoid scanning unnecessary files:</p>
<pre data-lang="jsx"><code>module.exports = {
  content: [
    // Better - only scans the 'src' folder
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
}</code></pre>
</li>
</ol>
<h3 id="4-check-custom-webpack-settings">4. Check custom webpack settings</h3>
<p>If you've added custom webpack settings, they might be slowing down compilation.</p>
<p>Consider if you really need them for local development. You can optionally only include certain tools for production builds, or explore using the default Turbopack bundler and configuring <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">loaders</a> instead.</p>
<h3 id="5-optimize-memory-usage">5. Optimize memory usage</h3>
<p>If your app is very large, it might need more memory.</p>
<p><a href="#/docs/app/guides/memory-usage">Learn more about optimizing memory usage</a>.</p>
<h3 id="6-server-components-and-data-fetching">6. Server Components and data fetching</h3>
<p>Changes to Server Components cause the entire page to re-render locally in order to show the new changes, which includes fetching new data for the component.</p>
<p>The experimental <code>serverComponentsHmrCache</code> option allows you to cache <code>fetch</code> responses in Server Components across Hot Module Replacement (HMR) refreshes in local development. This results in faster responses and reduced costs for billed API calls.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache">Learn more about the experimental option</a>.</p>
<h2 id="tools-for-finding-problems">Tools for finding problems</h2>
<h3 id="detailed-fetch-logging">Detailed fetch logging</h3>
<p>Use the <code>logging.fetches</code> option in your <code>next.config.js</code> file, to see more detailed information about what's happening during development:</p>
<pre data-lang="js"><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<p><a href="#/docs/app/api-reference/config/next-config-js/logging">Learn more about fetch logging</a>.</p>
<h3 id="turbopack-tracing">Turbopack tracing</h3>
<p>Turbopack tracing is a tool that helps you understand the performance of your application during local development.
It provides detailed information about the time taken for each module to compile and how they are related.</p>
<ol>
<li><p>Make sure you have the latest version of Next.js installed.</p>
</li>
<li><p>Generate a Turbopack trace file:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev --internal-trace</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev -- --internal-trace</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev --internal-trace</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev --internal-trace</code></pre>
</li>
<li><p>Navigate around your application or make edits to files to reproduce the problem.</p>
</li>
<li><p>Stop the Next.js development server.</p>
</li>
<li><p>A file called <code>trace-turbopack.bin</code> will be available in the <code>.next-profiles</code> folder.</p>
</li>
<li><p>You can interpret the file using <code>npx next internal trace [path-to-file]</code>:</p>
<pre data-lang="bash"><code>npx next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p>On versions where <code>trace</code> is not available, the command was named <code>turbo-trace-server</code>:</p>
<pre data-lang="bash"><code>npx next internal turbo-trace-server .next-profiles/trace-turbopack.bin</code></pre>
</li>
<li><p>Once the trace server is running you can view the trace at <a href="https://trace.nextjs.org/">https://trace.nextjs.org/</a>.</p>
</li>
<li><p>By default the trace viewer will aggregate timings, in order to see each individual time you can switch from "Aggregated in order" to "Spans in order" at the top right of the viewer.</p>
</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The trace file is placed in the <code>.next-profiles</code> directory at the project root.</p>
</blockquote>
<h3 id="still-having-problems">Still having problems?</h3>
<p>Share the trace file generated in the <a href="#/docs/app/guides/local-development#turbopack-tracing">Turbopack Tracing</a> section and share it on <a href="https://github.com/vercel/next.js/discussions">GitHub Discussions</a> or <a href="https://nextjs.org/discord">Discord</a>.</p>
`
})
