registerDocument("/docs/pages/api-reference/config/next-config-js/output", {
  ko: `<p>빌드 중, Next.js는 각 페이지를 자동으로 추적하고 애플리케이션의 생산 버전을 배포하는 데 필요한 모든 파일을 결정하는 데 의존합니다.</p>
<p>이 기능은 배포의 크기를 감소 시키는 데 도움이됩니다. 이전, Docker와 함께 배포할 때 패키지 <code>dependencies</code>에서 모든 파일을 <code>next start</code>를 실행해야 합니다. Next.js 12로 시작하면 <code>.next/</code> 디렉터리에서 출력 파일 Tracing을 레버리지 할 수 있습니다. 필요한 파일만 포함하십시오.</p>
<p>또한, 이 다양한 문제를 일으킬 수 있는 deprecated <code>serverless</code> 대상에 대한 필요성을 제거하고 불필요한 복제를 만듭니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p><code>next build</code> 동안, Next.js는 <a href="https://github.com/vercel/nft">@vercel/nft</a>를 사용하여 <code>import</code>, <code>require</code> 및 <code>fs</code> 사용을 분석하여 모든 파일을 페이지로드 할 수 있습니다.</p>
<p>Next.js의 생산 서버는 <code>.next/next-server.js.nft.json</code>에서 필요한 파일과 출력을 추적하여 생산에 활용할 수 있습니다.</p>
<p><code>.nft.json</code> 파일이 <code>.next</code> 출력 디렉터리에 방출되도록 각 추적의 목록을 읽을 수 있습니다. <code>.nft.json</code> 파일과 관련하여 다음 배포 위치로 복사합니다.</p>
<h3 id="turbopack-nft-extensions">Turbopack NFT 확장</h3>
<p>Turbopack <code>.nft.json</code> 파일은 <code>fileHashes</code> 및 <code>symlinks</code> 확장 파일이 포함되어 있습니다.</p>
<ul>
<li><code>fileHashes</code>은 <code>files</code>로 동일한 길이와 주문이 가능한 병렬 배열입니다. 예를 들어 <code>fileHashes[0]</code>는 <code>files[0]</code>의 해시입니다. 소비자는 캐싱 또는 탈취된 자산에 대한 내용 식별자로 해시를 사용할 수 있습니다.</li>
<li><code>symlinks</code> 맵은 즉시 대상에 <code>files</code> 배열을 sibling에 색인합니다. <code>symlinks</code>이 현재되면 해당 항목이 <code>files</code> 또는 감독이 될 수 없으면 <code>files</code>가 존재합니다.</li>
</ul>
<p>추가 루트를 사용하는 것은 <code>additionalRoots</code> 확장을 포함: <a href="#/docs/app/api-reference/config/next-config-js/turbopack#additional-roots-experimental">↗ additional roots</a></p>
<ul>
<li><code>additionalRoots</code>은 소스 루트의 주문 목록입니다. 각 루트는 <code>files</code>, <code>fileHashes</code>, <code>symlinks</code> 목록을 소유하고 있습니다. <code>path</code>는 <code>.nft.json</code> 파일을 포함하는 디렉터리에 관계되며 빌드 기계의 소스 위치를 식별합니다. 이름은 유효한 디렉터리 이름이기 위하여 보장됩니다.</li>
</ul>
<h2 id="automatically-copying-traced-files">자동 복사 Traced Files</h2>
<p>Next.js는 <code>node_modules</code>에서 선택 파일을 포함하여 생산 배포에 필요한 파일만을 복사하는 <code>standalone</code> 폴더를 자동으로 생성합니다.</p>
<p>이 자동 복사를 활용하려면 <code>next.config.js</code>에서 활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  output: 'standalone',
}</code></pre>
<p>노드_modules를 설치하지 않고 자체에 배포할 수 있는 <code>.next/standalone</code> 폴더를 만들 것입니다.</p>
<p>Windows에서 디렉터리 symlinks를 생성하면 높은 권한 또는 개발자 모드가 필요할 수 있습니다. 독립 세대가 정션 포인트로 돌아야하면 Windows는 절대적인 대상을 저장하고 특정 출력이 재작용되지 않습니다. <a href="https://blogs.windows.com/windowsdeveloper/2016/12/02/symlinks-windows-10/">↗ can require elevated privileges or Developer Mode</a></p>
<h3 id="running-standalone-output">실행 독립 출력</h3>
<p>최소 <code>server.js</code> 파일은 <code>next start</code> 대신 사용할 수 있는 출력입니다. 이 최소 서버는 <code>public</code> 또는 <code>.next/static</code> 폴더를 기본적으로 복사하지 않습니다. 대신 CDN에 의해 처리되어야하지만,이 폴더는 <code>standalone/public</code> 및 <code>standalone/.next/static</code> 폴더에 수동으로 복사 할 수 있지만, <code>server.js</code> 파일이 자동으로 제공됩니다.</p>
<p>수동으로 복사하려면 <code>cp</code> 명령줄 도구를 사용하여 <code>next build</code>를 실행할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>cp -r public .next/standalone/ &amp;&amp; cp -r .next/static .next/standalone/.next/</code></pre>
<p>로컬로 최소 <code>server.js</code> 파일을 시작하려면 다음 명령을 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>node .next/standalone/server.js</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>next.config.js</code>은 <code>next build</code> 중 읽으며 <code>server.js</code> 출력 파일로 직렬화됩니다.</li>
<li>프로젝트가 특정 포트 또는 호스트 이름에 들어야 할 경우 <code>PORT</code> 또는 <code>HOSTNAME</code> 환경 변수를 <code>server.js</code> 실행하기 전에 정의 할 수 있습니다. 예를 들어 <code>PORT=8080 HOSTNAME=0.0.0.0 node server.js</code>을 실행하여 <code>http://0.0.0.0:8080</code>에서 서버를 시작합니다.</li>
</ul>
</blockquote>
<h3 id="environment-variable-files">환경변수 파일</h3>
<p><code>next build</code>가 <code>.env</code> 또는 <code>.env.production</code> 파일을로드 할 때 독립 출력은 <code>.next/standalone</code>에서 복사본을 포함합니다. 실행시 <code>server.js</code>는 기본적으로 이러한 복사본을 읽습니다. 서버가 우선적으로 진행될 때 설정된 환경변수, 복사된 값으로 다시 설정하지 않는 변수는 어떤 변수도 없습니다.</p>
<p>다른 파일은 <code>.env.local</code> 및 <code>.env.production.local</code>과 같은 빌드로드를 복사하지 않습니다. 그들의 값은 여전히 미리 렌더링 된 페이지와 인라인 <code>NEXT_PUBLIC_</code> 변수와 같은 빌드 시간 작업을 적용하지만 서버가 시작될 때만 요청 시간에 실행되는 서버 코드는 볼 수 있습니다.</p>
<p>독립 출력을 가진 복사된 파일 발송 때문에, 비-secret 기본적으로 유지하고 <code>server.js</code>을 시작할 때 환경 변수로 비밀을 제공하십시오. 예를 들어 호스팅 플랫폼의 환경 설정 또는 비밀 관리자에서. Docker 예제는 <code>.env</code>를 빌드 컨텍스트에서 <code>.dockerignore</code>를 떠난다. <a href="#/docs/app/guides/environment-variables">↗ environment variables</a> <a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker">↗ Docker example</a></p>
<p>이 복사는 파일 추적에서 분리되어 있으므로 <code>outputFileTracingExcludes</code>은이 파일을 제거하지 않습니다. 제거하려면 <code>next build</code> 이후 삭제하십시오. <a href="#/docs/pages/api-reference/config/next-config-js/output#caveats">↗ file tracing</a></p>
<pre data-lang='bash title="Terminal"'><code>rm -f .next/standalone/.env .next/standalone/.env.production</code></pre>
<blockquote>
<p>알아 두기</p>
<p>파일을 삭제하면 해당 폴더의 드롭백 값을 제거하므로, 서버가 실행 시간에 필요한 모든 변수를 설정합니다. 프로젝트 디렉터리의 <code>outputFileTracingRoot</code> 포인트가 되면, 파일이 해당 루트에 대한 상대를 복사합니다. 예를 들어 <code>.next/standalone/packages/web-app/.env</code>.</p>
</blockquote>
<h2 id="caveats">동굴</h2>
<ul>
<li>monorepo 설정에서 tracing 동안, 프로젝트 디렉터리는 기본적으로 tracing에 사용됩니다. <code>next build packages/web-app</code>의 경우 <code>packages/web-app</code>는 루트를 tracing하고 폴더의 외부는 포함되지 않습니다. 이 폴더의 외부 파일들을 포함하려면 <code>next.config.js</code>에서 <code>outputFileTracingRoot</code>를 설정할 수 있습니다.</li>
</ul>
<pre data-lang='js title="packages/web-app/next.config.js"'><code>const path = require('path')

module.exports = {
  // this includes files from the monorepo base two directories up
  outputFileTracingRoot: path.join(__dirname, '../../'),
}</code></pre>
<ul>
<li>다음에는 일부 경우에 있습니다.js는 필요한 파일이 포함되지 않을 수 있으며, 잘못 사용되지 않은 파일을 포함 할 수 있습니다. 그 경우 <code>outputFileTracingIncludes</code>과 <code>outputFileTracingExcludes</code>를 각각 <code>next.config.js</code>로 활용할 수 있습니다. 각 옵션은 키가 경로 globs ( 경로 경로 경로에 대한 <a href="https://www.npmjs.com/package/picomatch#basic-globbing">picomatch</a>와 일치, 예를 들어, 해당 객체를 허용합니다. <code>/api/hello</code>) 그리고 그 값은 glob 패턴이 파일에 포함하거나 추적을 제외하는 프로젝트 루트에서 해결됩니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>monorepo에서 <code>project root</code>은 Next.js <code>project root</code> (Next.config.js, e.g., package/web-app 포함 폴더)를 의미합니다.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingExcludes: {
    '/api/hello': ['./un-necessary-folder/**/*'],
  },
  outputFileTracingIncludes: {
    '/api/another': ['./necessary-folder/**/*'],
    '/api/login/\\\\[\\\\[\\\\.\\\\.\\\\.slug\\\\]\\\\]': [
      './node_modules/aws-crt/dist/bin/**/*',
    ],
  },
}</code></pre>
<p><code>src/</code> 디렉터리를 사용하여이 옵션을 작성하는 방법을 변경하지 않습니다.</p>
<ul>
<li>키는 여전히 경로 (<code>'/api/hello'</code>, <code>'/products/[id]'</code> 등)와 일치합니다.</li>
<li>값은 프로젝트 루트에 상대를 해결하기 때문에 <code>src/</code> 아래의 경로 참조 할 수 있습니다.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingIncludes: {
    '/products/*': ['src/lib/payments/**/*'],
    '/*': ['src/config/runtime/**/*.json'],
  },
  outputFileTracingExcludes: {
    '/api/*': ['src/temp/**/*', 'public/large-logs/**/*'],
  },
}</code></pre>
<p><code>'/*'</code>과 같은 글로벌 키로 모든 루트를 대상을 지정할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingIncludes: {
    '/*': ['src/i18n/locales/**/*.json'],
  },
}</code></pre>
<p>이 옵션은 서버 추적에 적용되며 서버 추적 파일을 생성하지 않는 루트에 영향을 미치지 않습니다.</p>
<ul>
<li>Edge Runtime 경로는 영향을받지 않습니다.</li>
<li>완전히 정적 페이지는 영향을 미치지 않습니다.</li>
</ul>
<p>독립 출력 사본을 가진 <code>.env</code> 및 <code>.env.production</code> 파일에 영향을 미치지 않습니다. 환경 변수 파일을 참조하십시오. <a href="#/docs/pages/api-reference/config/next-config-js/output#environment-variable-files">↗ 환경변수 파일</a></p>
<p>독립 출력은 또한 생산 서버 추적 (<code>.next/next-server.js.nft.json</code>)에 있는 파일을 복사합니다. 이 추적을 위해, 키를 제외하고는 경로 경로 대신 <code>next-server</code> 이름을 일치, 그래서 <code>'/*'</code>와 같은 슬래시 시작 globs를 루트에 적용하지 않습니다. 이 추적에서 파일을 제외하고 <code>'next-server'</code> 키 <code>outputFileTracingExcludes</code>를 사용합니다. 이 키는 제외에만 지원됩니다:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingExcludes: {
    // Route traces
    '/*': ['./scripts/**/*'],
    // Production server trace
    'next-server': ['./scripts/**/*'],
  },
}</code></pre>
<p>monorepos 또는 앱 폴더 밖에 파일을 포함 할 때, 포함 <code>outputFileTracingRoot</code>을 결합:</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('path')

module.exports = {
  // Trace from the monorepo root
  outputFileTracingRoot: path.join(__dirname, '../../'),
  outputFileTracingIncludes: {
    '/route1': ['../shared/assets/**/*'],
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>전후 싱싱 (<code>/</code>) 의 패턴에 대한 크로스 플랫폼 호환성.</li>
<li>오버사이즈 추적을 피하기 위해 좁은 패턴을 유지하십시오 (Repo 루트에서 <code>**/*</code> 아치).</li>
</ul>
</blockquote>
<p>일반은 기본/실행 자산의 패턴을 포함합니다:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingIncludes: {
    '/*': ['node_modules/sharp/**/*', 'node_modules/aws-crt/dist/bin/**/*'],
  },
}</code></pre>
`,
  en: `<p>During a build, Next.js will automatically trace each page and its dependencies to determine all of the files that are needed for deploying a production version of your application.</p>
<p>This feature helps reduce the size of deployments drastically. Previously, when deploying with Docker you would need to have all files from your package's <code>dependencies</code> installed to run <code>next start</code>. Starting with Next.js 12, you can leverage Output File Tracing in the <code>.next/</code> directory to only include the necessary files.</p>
<p>Furthermore, this removes the need for the deprecated <code>serverless</code> target which can cause various issues and also creates unnecessary duplication.</p>
<h2 id="how-it-works">How it Works</h2>
<p>During <code>next build</code>, Next.js will use <a href="https://github.com/vercel/nft"><code>@vercel/nft</code></a> to statically analyze <code>import</code>, <code>require</code>, and <code>fs</code> usage to determine all files that a page might load.</p>
<p>Next.js' production server is also traced for its needed files and output at <code>.next/next-server.js.nft.json</code> which can be leveraged in production.</p>
<p>To leverage the <code>.nft.json</code> files emitted to the <code>.next</code> output directory, you can read the list of files in each trace that are relative to the <code>.nft.json</code> file and then copy them to your deployment location.</p>
<h3 id="turbopack-nft-extensions">Turbopack NFT extensions</h3>
<p>Turbopack <code>.nft.json</code> files include <code>fileHashes</code> and <code>symlinks</code> extensions:</p>
<ul>
<li><code>fileHashes</code> is a parallel array with the same length and ordering as <code>files</code>. For example, <code>fileHashes[0]</code> is the hash for <code>files[0]</code>. A consumer can use the hash as a content identifier for caching or deduplicating traced assets.</li>
<li><code>symlinks</code> maps indexes in the sibling <code>files</code> array to their immediate targets. When <code>symlinks</code> is present, files without a corresponding entry can be assumed to be normal files or directories.</li>
</ul>
<p>Traces that use <a href="#/docs/app/api-reference/config/next-config-js/turbopack#additional-roots-experimental">additional roots</a> also include the <code>additionalRoots</code> extension:</p>
<ul>
<li><code>additionalRoots</code> is an ordered list of named source roots. Each root has its own <code>files</code>, <code>fileHashes</code>, and <code>symlinks</code> lists. Its <code>path</code> is relative to the directory containing the <code>.nft.json</code> file and identifies the source location on the build machine. Names are guaranteed to be valid directory names.</li>
</ul>
<h2 id="automatically-copying-traced-files">Automatically Copying Traced Files</h2>
<p>Next.js can automatically create a <code>standalone</code> folder that copies only the necessary files for a production deployment including select files in <code>node_modules</code>.</p>
<p>To leverage this automatic copying you can enable it in your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  output: 'standalone',
}</code></pre>
<p>This will create a folder at <code>.next/standalone</code> which can then be deployed on its own without installing <code>node_modules</code>.</p>
<p>On Windows, creating directory symlinks <a href="https://blogs.windows.com/windowsdeveloper/2016/12/02/symlinks-windows-10/">can require elevated privileges or Developer Mode</a>. If standalone generation must fall back to a junction point, Windows stores an absolute target and that particular output is not relocatable.</p>
<h3 id="running-standalone-output">Running standalone output</h3>
<p>A minimal <code>server.js</code> file is also output which can be used instead of <code>next start</code>. This minimal server does not copy the <code>public</code> or <code>.next/static</code> folders by default as these should ideally be handled by a CDN instead, although these folders can be copied to the <code>standalone/public</code> and <code>standalone/.next/static</code> folders manually, after which <code>server.js</code> file will serve these automatically.</p>
<p>To copy these manually, you can use the <code>cp</code> command-line tool after you <code>next build</code>:</p>
<pre data-lang='bash title="Terminal"'><code>cp -r public .next/standalone/ &amp;&amp; cp -r .next/static .next/standalone/.next/</code></pre>
<p>To start your minimal <code>server.js</code> file locally, run the following command:</p>
<pre data-lang='bash title="Terminal"'><code>node .next/standalone/server.js</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>next.config.js</code> is read during <code>next build</code> and serialized into the <code>server.js</code> output file.</li>
<li>If your project needs to listen to a specific port or hostname, you can define <code>PORT</code> or <code>HOSTNAME</code> environment variables before running <code>server.js</code>. For example, run <code>PORT=8080 HOSTNAME=0.0.0.0 node server.js</code> to start the server on <code>http://0.0.0.0:8080</code>.</li>
</ul>
</blockquote>
<h3 id="environment-variable-files">Environment variable files</h3>
<p>When <code>next build</code> loads a <code>.env</code> or <code>.env.production</code> file, standalone output includes a copy of it in <code>.next/standalone</code>. At runtime, <code>server.js</code> reads these copies as defaults: environment variables set when the server starts take precedence, and any variable you do not set falls back to the copied value.</p>
<p>Other files the build loads, such as <code>.env.local</code> and <code>.env.production.local</code>, are not copied. Their values still apply to build-time work, like prerendered pages and inlined <code>NEXT_PUBLIC_</code> variables, but server code running at request time only sees them if you set them when the server starts.</p>
<p>Since the copied files ship with the standalone output, keep only non-secret defaults in them and provide secrets as <a href="#/docs/app/guides/environment-variables">environment variables</a> when you start <code>server.js</code>, for example from your hosting platform's environment settings or a secret manager. The <a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker">Docker example</a> follows this approach by leaving <code>.env</code> out of the build context with <code>.dockerignore</code>.</p>
<p>This copy is separate from <a href="#/docs/pages/api-reference/config/next-config-js/output#caveats">file tracing</a>, so <code>outputFileTracingExcludes</code> does not remove these files. To remove them, delete them after <code>next build</code>:</p>
<pre data-lang='bash title="Terminal"'><code>rm -f .next/standalone/.env .next/standalone/.env.production</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Deleting the files also removes their fallback values, so set every variable the server needs at runtime. When <code>outputFileTracingRoot</code> points above the project directory, the files are copied relative to that root, for example <code>.next/standalone/packages/web-app/.env</code>.</p>
</blockquote>
<h2 id="caveats">Caveats</h2>
<ul>
<li>While tracing in monorepo setups, the project directory is used for tracing by default. For <code>next build packages/web-app</code>, <code>packages/web-app</code> would be the tracing root and any files outside of that folder will not be included. To include files outside of this folder you can set <code>outputFileTracingRoot</code> in your <code>next.config.js</code>.</li>
</ul>
<pre data-lang='js title="packages/web-app/next.config.js"'><code>const path = require('path')

module.exports = {
  // this includes files from the monorepo base two directories up
  outputFileTracingRoot: path.join(__dirname, '../../'),
}</code></pre>
<ul>
<li>There are some cases in which Next.js might fail to include required files, or might incorrectly include unused files. In those cases, you can leverage <code>outputFileTracingIncludes</code> and <code>outputFileTracingExcludes</code> respectively in <code>next.config.js</code>. Each option accepts an object whose keys are <strong>route globs</strong> (matched with <a href="https://www.npmjs.com/package/picomatch#basic-globbing">picomatch</a> against the route path, e.g. <code>/api/hello</code>) and whose values are <strong>glob patterns resolved from the project root</strong> that specify files to include or exclude in the trace.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In a monorepo, <code>project root</code> refers to the Next.js project root (the folder containing next.config.js, e.g., packages/web-app), not necessarily the monorepo root.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingExcludes: {
    '/api/hello': ['./un-necessary-folder/**/*'],
  },
  outputFileTracingIncludes: {
    '/api/another': ['./necessary-folder/**/*'],
    '/api/login/\\\\[\\\\[\\\\.\\\\.\\\\.slug\\\\]\\\\]': [
      './node_modules/aws-crt/dist/bin/**/*',
    ],
  },
}</code></pre>
<p>Using a <code>src/</code> directory does not change how you write these options:</p>
<ul>
<li><strong>Keys</strong> still match the route path (<code>'/api/hello'</code>, <code>'/products/[id]'</code>, etc.).</li>
<li><strong>Values</strong> can reference paths under <code>src/</code> since they are resolved relative to the project root.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingIncludes: {
    '/products/*': ['src/lib/payments/**/*'],
    '/*': ['src/config/runtime/**/*.json'],
  },
  outputFileTracingExcludes: {
    '/api/*': ['src/temp/**/*', 'public/large-logs/**/*'],
  },
}</code></pre>
<p>You can also target all routes using a global key like <code>'/*'</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingIncludes: {
    '/*': ['src/i18n/locales/**/*.json'],
  },
}</code></pre>
<p>These options are applied to server traces and do not affect routes that do not produce a server trace file:</p>
<ul>
<li>Edge Runtime routes are not affected.</li>
<li>Fully static pages are not affected.</li>
</ul>
<p>They also do not affect the <code>.env</code> and <code>.env.production</code> files that standalone output copies. See <a href="#/docs/pages/api-reference/config/next-config-js/output#environment-variable-files">Environment variable files</a>.</p>
<p>Standalone output also copies the files in the production server trace (<code>.next/next-server.js.nft.json</code>). For this trace, exclude keys are matched against the name <code>next-server</code> instead of a route path, so route globs that start with a slash, such as <code>'/*'</code>, do not apply to it. To exclude files from this trace, use the <code>'next-server'</code> key in <code>outputFileTracingExcludes</code>. This key is only supported for excludes:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingExcludes: {
    // Route traces
    '/*': ['./scripts/**/*'],
    // Production server trace
    'next-server': ['./scripts/**/*'],
  },
}</code></pre>
<p>In monorepos or when you need to include files outside the app folder, combine <code>outputFileTracingRoot</code> with includes:</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('path')

module.exports = {
  // Trace from the monorepo root
  outputFileTracingRoot: path.join(__dirname, '../../'),
  outputFileTracingIncludes: {
    '/route1': ['../shared/assets/**/*'],
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Prefer forward slashes (<code>/</code>) in patterns for cross-platform compatibility.</li>
<li>Keep patterns as narrow as possible to avoid oversized traces (avoid <code>**/*</code> at the repo root).</li>
</ul>
</blockquote>
<p>Common include patterns for native/runtime assets:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  outputFileTracingIncludes: {
    '/*': ['node_modules/sharp/**/*', 'node_modules/aws-crt/dist/bin/**/*'],
  },
}</code></pre>
`
})
