registerDocument("/docs/pages/getting-started/installation", {
  ko: `<h2 id="system-requirements">시스템 요구 사항</h2>
<p>시작하기 전에 개발 환경이 다음 조건을 충족하는지 확인하세요.</p>
<ul>
<li>Node.js 최소 버전은 <a href="https://nodejs.org/">20.9</a>입니다.</li>
<li>지원 운영체제는 macOS, Windows(WSL 포함), Linux입니다.</li>
</ul>
<h2 id="supported-browsers">지원된 브라우저</h2>
<p>Next.js는 별도 설정 없이 최신 브라우저를 지원합니다.</p>
<ul>
<li>Chrome 111+</li>
<li>Edge 111+</li>
<li>Firefox 111+</li>
<li>Safari 16.4+</li>
</ul>
<p>폴리필 설정과 특정 브라우저를 대상으로 지정하는 방법은 <a href="#/docs/architecture/supported-browsers">브라우저 지원</a> 문서를 참고하세요.</p>
<h2 id="create-with-the-cli">CLI로 프로젝트 만들기</h2>
<p>가장 빠른 방법은 모든 설정을 자동으로 처리하는 <a href="#/docs/app/api-reference/cli/create-next-app">create-next-app</a>을 사용하는 것입니다. 프로젝트를 만들려면 다음 명령을 실행하세요.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app</code></pre>
<p>설치 중에 다음 질문이 표시됩니다.</p>
<pre data-lang='txt title="Terminal"'><code>What is your project named? my-app
Would you like to use the recommended Next.js defaults?
    Yes, use recommended defaults - TypeScript, ESLint, No React Compiler, Tailwind CSS, No src/ directory, Cache Components, AGENTS.md, Agent feedback
    No, reuse previous settings
    No, customize settings - Choose your own preferences</code></pre>
<p>설정을 직접 지정하기로 선택하면 다음 질문이 이어집니다.</p>
<pre data-lang='txt title="Terminal"'><code>Would you like to use TypeScript? No / Yes
Which linter would you like to use? ESLint / Biome / None
Would you like to use React Compiler? No / Yes
Would you like to use Tailwind CSS? No / Yes
Would you like your code inside a \`src/\` directory? No / Yes
Would you like to use Cache Components? No / Yes
Would you like to customize the import alias (\`@/*\` by default)? No / Yes
What import alias would you like configured? @/*
Would you like to include AGENTS.md to guide coding agents to write up-to-date Next.js code? No / Yes
Would you like to help improve Next.js by letting agents prepare anonymized feedback for your review as you code? (Disable anytime with \`experimental.agentFeedback: false\`.) No / Yes</code></pre>
<p>답변을 마치면 <a href="#/docs/app/api-reference/cli/create-next-app">create-next-app</a>이 프로젝트 이름으로 폴더를 만들고 필요한 의존성을 설치합니다.</p>
<h2 id="manual-installation">수동 설치</h2>
<p>직접 Next.js 앱을 만들려면 먼저 필요한 패키지를 설치하세요.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm i next@latest react@latest react-dom@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i next@latest react@latest react-dom@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>App Router</code>는 React 19의 안정화된 변경 사항 전체와 프레임워크에서 검증 중인 새 기능을 포함한 React 카나리 버전을 내장합니다. 도구 및 생태계와의 호환성을 위해 package.json에 react와 react-dom을 명시하세요. <a href="https://react.dev/blog/2023/05/03/react-canaries">↗ React canary releases</a></li>
<li><code>Pages Router</code>는 <code>package.json</code>에 지정한 React 버전을 사용합니다.</li>
</ul>
</blockquote>
<p>다음 스크립트를 <code>package.json</code> 파일에 추가합니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "lint:fix": "eslint --fix"
  }
}</code></pre>
<p>각 스크립트는 개발 단계에 따라 다음 역할을 합니다.</p>
<ul>
<li><code>next dev</code>는 기본 번들러인 Turbopack으로 개발 서버를 시작합니다.</li>
<li><code>next build</code>는 프로덕션용 애플리케이션을 빌드합니다.</li>
<li><code>next start</code>는 프로덕션 서버를 시작합니다.</li>
<li><code>eslint</code>는 ESLint를 실행합니다.</li>
</ul>
<p>이제 기본 번들러는 Turbopack입니다. Webpack을 쓰려면 <code>next dev --webpack</code> 또는 <code>next build --webpack</code>을 실행하세요. 자세한 설정은 <a href="#/docs/app/api-reference/turbopack">Turbopack 문서</a>를 참고하세요.</p>
<h3 id="create-the-pages-directory"><code>pages</code> 디렉터리 생성</h3>
<p>Next.js에서는 파일 시스템 기반 라우팅을 사용하므로 파일 배치에 따라 애플리케이션의 경로가 결정됩니다.</p>
<p>프로젝트의 루트에서 <code>pages</code> 디렉터리를 만듭니다. 그런 다음 <code>pages</code> 폴더 내부 <code>index.tsx</code> 파일을 추가하십시오. 이것은 홈 페이지 (<code>/</code>)가 될 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p>다음, <code>pages/</code> 내부 <code>_app.tsx</code> 파일을 추가하여 글로벌 레이아웃을 정의합니다. 사용자 정의 앱 파일에 대해 자세히 알아보세요. <a href="#/docs/pages/building-your-application/routing/custom-app">↗ custom App file</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.js"'><code>export default function App({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>마지막으로 <code>pages/</code> 내부 <code>_document.tsx</code> 파일을 추가하여 서버의 초기 응답을 제어합니다. 사용자 정의 문서 파일에 대해 자세히 알아보세요. <a href="#/docs/pages/building-your-application/routing/custom-document">↗ custom Document file</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_document.js"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<h3 id="create-the-public-folder-optional"><code>public</code> 폴더 만들기(선택 사항)</h3>
<p>프로젝트 루트에 <code>public</code> 폴더를 만들고 이미지와 글꼴 같은 정적 파일을 저장하세요. 코드에서 기본 URL(<code>/</code>)을 기준으로 이 폴더 안의 파일을 참조할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/public-folder">↗ public folder</a></p>
<p>루트 경로(<code>/</code>)로 시작하는 주소를 사용합니다. 예를 들어 <code>public/profile.png</code>는 <code>/profile.png</code>로 참조할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="/profile.png" alt="Profile" width={100} height={100} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="/profile.png" alt="Profile" width={100} height={100} /&gt;
}</code></pre>
<h2 id="run-the-development-server">개발 서버 실행</h2>
<ol>
<li><code>npm run dev</code>로 개발 서버를 시작합니다.</li>
<li><code>http://localhost:3000</code>에서 애플리케이션을 확인합니다.</li>
<li><code>pages/index.tsx</code> 파일을 편집하고 브라우저에서 업데이트 된 결과를 볼 수 있습니다.</li>
</ol>
<h2 id="set-up-typescript">TypeScript 설정</h2>
<blockquote>
<p>TypeScript 최소 버전은 <code>v5.1.0</code>입니다.</p>
</blockquote>
<p>Next.js는 TypeScript를 기본 지원합니다. 파일 확장자를 <code>.ts</code> 또는 <code>.tsx</code>로 바꾸고 <code>next dev</code>를 실행하세요. 필요한 의존성이 자동 설치되고 권장 설정을 담은 <code>tsconfig.json</code>이 생성됩니다.</p>
<p>자세한 내용은 TypeScript 레퍼런스를 참고하세요. <a href="#/docs/app/api-reference/config/typescript">↗ TypeScript reference</a></p>
<h2 id="set-up-linting">린트 설정</h2>
<p>Next.js는 ESLint와 Biome을 지원합니다. 원하는 린터를 선택해 <code>package.json</code> 스크립트에서 직접 실행하세요.</p>
<ul>
<li>다양한 규칙이 필요하다면 ESLint를 사용하세요.</li>
</ul>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "eslint",
    "lint:fix": "eslint --fix"
  }
}</code></pre>
<ul>
<li>빠른 린터와 포매터를 함께 쓰려면 Biome을 사용하세요.</li>
</ul>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "biome check",
    "format": "biome format --write"
  }
}</code></pre>
<p>기존 프로젝트에서 <code>next lint</code>를 사용했다면 다음 코드 변환 도구로 스크립트를 ESLint CLI로 이전하세요.</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p>ESLint를 쓴다면 설정 파일을 직접 만드세요. <code>eslint.config.mjs</code>를 권장합니다. 기존 <code>.eslintrc.*</code>와 새 <code>eslint.config.mjs</code> 형식을 모두 지원합니다. 권장 설정은 ESLint API 레퍼런스를 참고하세요. <a href="https://eslint.org/docs/latest/use/configure/configuration-files#configuring-eslint">↗ the legacy .eslintrc.* and the newer eslint.config.mjs formats</a> <a href="#/docs/app/api-reference/config/eslint#with-core-web-vitals">↗ ESLint API reference</a></p>
<blockquote>
<p>알아 두기</p>
<p>Next.js 16부터 <code>next build</code>는 린터를 자동 실행하지 않습니다. npm 스크립트로 린터를 실행할 수 있습니다.</p>
</blockquote>
<p>자세한 내용은 <a href="#/docs/app/api-reference/config/eslint">ESLint 플러그인</a> 문서를 참고하세요.</p>
<h2 id="set-up-absolute-imports-and-module-path-aliases">절대 경로 가져오기와 모듈 경로 별칭 설정</h2>
<p>Next.js는 <code>tsconfig.json</code>과 <code>jsconfig.json</code>의 paths 및 baseUrl 옵션을 기본 지원합니다.</p>
<p>프로젝트 디렉터리의 절대 경로에 별칭을 지정하면 모듈을 더 간결하게 가져올 수 있습니다.</p>
<pre data-lang="jsx"><code>// Before
import { Button } from '../../../components/button'

// After
import { Button } from '@/components/button'</code></pre>
<p>절대 경로를 사용하려면 다음처럼 <code>tsconfig.json</code> 또는 <code>jsconfig.json</code>에 <code>baseUrl</code> 옵션을 추가하세요.</p>
<pre data-lang='json title="tsconfig.json or jsconfig.json"'><code>{
  "compilerOptions": {
    "baseUrl": "src/"
  }
}</code></pre>
<p><code>baseUrl</code>과 함께 paths 옵션을 사용하면 모듈 경로에 별칭을 지정할 수 있습니다.</p>
<p>다음 예시는 <code>@/components/*</code>를 <code>components/*</code>에 연결합니다.</p>
<pre data-lang='json title="tsconfig.json or jsconfig.json"'><code>{
  "compilerOptions": {
    "baseUrl": "src/",
    "paths": {
      "@/styles/*": ["styles/*"],
      "@/components/*": ["components/*"]
    }
  }
}</code></pre>
<p>paths에 지정한 각 경로는 <code>baseUrl</code>을 기준으로 해석됩니다.</p>
<h2 id="upgrade-your-nextjs-app">Next.js 앱 업그레이드</h2>
<p>Next.js를 최신 버전으로 유지하세요. 각 릴리스에는 새 기능과 함께 보안 패치, 버그 수정, 성능 개선이 포함됩니다. 자주 업데이트하면 한 번에 적용해야 할 변경이 줄어듭니다. 다음 명령을 실행하세요.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next upgrade</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next upgrade</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next upgrade</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next upgrade</code></pre>
<p>업그레이드하면 <code>next</code> 패키지의 <code>node_modules/next/dist/docs/</code>에 포함된 문서도 갱신됩니다. 새 기능의 문서가 추가되고 기존 문서에는 새 지침과 주의 사항이 반영됩니다. 프로젝트의 AI 코딩 에이전트는 설치된 버전에 맞는 문서를 참고할 수 있습니다. <a href="#/docs/app/guides/ai-agents">↗ AI coding agents</a></p>
<p>에이전트에 업그레이드와 검증을 맡기려면 <code>npx next@canary upgrade --agent=latest</code>를 실행하세요. 다른 정책은 <a href="#/docs/app/guides/upgrading/agent-upgrade">코딩 에이전트로 업그레이드하기</a> 문서를 참고하세요.</p>
<p>버전별 안내와 수동 <a href="#/docs/app/getting-started/upgrading">업그레이드</a> 절차는 업그레이드 문서에서, 정식 출시 전 기능은 <a href="https://preview.nextjs.org">미리 보기 문서</a>에서 확인하세요.</p>
`,
  en: `<h2 id="system-requirements">System requirements</h2>
<p>Before you begin, make sure your development environment meets the following requirements:</p>
<ul>
<li>Minimum Node.js version: <a href="https://nodejs.org/">20.9</a></li>
<li>Operating systems: macOS, Windows (including WSL), and Linux.</li>
</ul>
<h2 id="supported-browsers">Supported browsers</h2>
<p>Next.js supports modern browsers with zero configuration.</p>
<ul>
<li>Chrome 111+</li>
<li>Edge 111+</li>
<li>Firefox 111+</li>
<li>Safari 16.4+</li>
</ul>
<p>Learn more about <a href="#/docs/architecture/supported-browsers">browser support</a>, including how to configure polyfills and target specific browsers.</p>
<h2 id="create-with-the-cli">Create with the CLI</h2>
<p>The quickest way to create a new Next.js app is using <a href="#/docs/app/api-reference/cli/create-next-app"><code>create-next-app</code></a>, which sets up everything automatically for you. To create a project, run:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app</code></pre>
<p>On installation, you'll see the following prompts:</p>
<pre data-lang='txt title="Terminal"'><code>What is your project named? my-app
Would you like to use the recommended Next.js defaults?
    Yes, use recommended defaults - TypeScript, ESLint, No React Compiler, Tailwind CSS, No src/ directory, Cache Components, AGENTS.md, Agent feedback
    No, reuse previous settings
    No, customize settings - Choose your own preferences</code></pre>
<p>If you choose to <code>customize settings</code>, you'll see the following prompts:</p>
<pre data-lang='txt title="Terminal"'><code>Would you like to use TypeScript? No / Yes
Which linter would you like to use? ESLint / Biome / None
Would you like to use React Compiler? No / Yes
Would you like to use Tailwind CSS? No / Yes
Would you like your code inside a \`src/\` directory? No / Yes
Would you like to use Cache Components? No / Yes
Would you like to customize the import alias (\`@/*\` by default)? No / Yes
What import alias would you like configured? @/*
Would you like to include AGENTS.md to guide coding agents to write up-to-date Next.js code? No / Yes
Would you like to help improve Next.js by letting agents prepare anonymized feedback for your review as you code? (Disable anytime with \`experimental.agentFeedback: false\`.) No / Yes</code></pre>
<p>After the prompts, <a href="#/docs/app/api-reference/cli/create-next-app"><code>create-next-app</code></a> will create a folder with your project name and install the required dependencies.</p>
<h2 id="manual-installation">Manual installation</h2>
<p>To manually create a new Next.js app, install the required packages:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm i next@latest react@latest react-dom@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i next@latest react@latest react-dom@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>App Router</code> uses <a href="https://react.dev/blog/2023/05/03/react-canaries">React canary releases</a> built-in, which include all the stable React 19 changes, as well as newer features being validated in frameworks, but you should still declare react and react-dom in package.json for tooling and ecosystem compatibility.</li>
<li>The <code>Pages Router</code> uses the React version from your <code>package.json</code>.</li>
</ul>
</blockquote>
<p>Then, add the following scripts to your <code>package.json</code> file:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "lint:fix": "eslint --fix"
  }
}</code></pre>
<p>These scripts refer to the different stages of developing an application:</p>
<ul>
<li><code>next dev</code>: Starts the development server using Turbopack (default bundler).</li>
<li><code>next build</code>: Builds the application for production.</li>
<li><code>next start</code>: Starts the production server.</li>
<li><code>eslint</code>: Runs ESLint.</li>
</ul>
<p>Turbopack is now the default bundler. To use Webpack run <code>next dev --webpack</code> or <code>next build --webpack</code>. See the <a href="#/docs/app/api-reference/turbopack">Turbopack docs</a> for configuration details.</p>
<h3 id="create-the-pages-directory">Create the <code>pages</code> directory</h3>
<p>Next.js uses file-system routing, which means the routes in your application are determined by how you structure your files.</p>
<p>Create a <code>pages</code> directory at the root of your project. Then, add an <code>index.tsx</code> file inside your <code>pages</code> folder. This will be your home page (<code>/</code>):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p>Next, add an <code>_app.tsx</code> file inside <code>pages/</code> to define the global layout. Learn more about the <a href="#/docs/pages/building-your-application/routing/custom-app">custom App file</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.js"'><code>export default function App({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>Finally, add a <code>_document.tsx</code> file inside <code>pages/</code> to control the initial response from the server. Learn more about the <a href="#/docs/pages/building-your-application/routing/custom-document">custom Document file</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_document.js"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<h3 id="create-the-public-folder-optional">Create the <code>public</code> folder (optional)</h3>
<p>Create a <a href="#/docs/app/api-reference/file-conventions/public-folder"><code>public</code> folder</a> at the root of your project to store static assets such as images, fonts, etc. Files inside <code>public</code> can then be referenced by your code starting from the base URL (<code>/</code>).</p>
<p>You can then reference these assets using the root path (<code>/</code>). For example, <code>public/profile.png</code> can be referenced as <code>/profile.png</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="/profile.png" alt="Profile" width={100} height={100} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="/profile.png" alt="Profile" width={100} height={100} /&gt;
}</code></pre>
<h2 id="run-the-development-server">Run the development server</h2>
<ol>
<li>Run <code>npm run dev</code> to start the development server.</li>
<li>Visit <code>http://localhost:3000</code> to view your application.</li>
<li>Edit the <code>pages/index.tsx</code> file and save it to see the updated result in your browser.</li>
</ol>
<h2 id="set-up-typescript">Set up TypeScript</h2>
<blockquote>
<p>Minimum TypeScript version: <code>v5.1.0</code></p>
</blockquote>
<p>Next.js comes with built-in TypeScript support. To add TypeScript to your project, rename a file to <code>.ts</code> / <code>.tsx</code> and run <code>next dev</code>. Next.js will automatically install the necessary dependencies and add a <code>tsconfig.json</code> file with the recommended config options.</p>
<p>See the <a href="#/docs/app/api-reference/config/typescript">TypeScript reference</a> page for more information.</p>
<h2 id="set-up-linting">Set up linting</h2>
<p>Next.js supports linting with either ESLint or Biome. Choose a linter and run it directly via <code>package.json</code> scripts.</p>
<ul>
<li>Use <strong>ESLint</strong> (comprehensive rules):</li>
</ul>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "eslint",
    "lint:fix": "eslint --fix"
  }
}</code></pre>
<ul>
<li>Or use <strong>Biome</strong> (fast linter + formatter):</li>
</ul>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "biome check",
    "format": "biome format --write"
  }
}</code></pre>
<p>If your project previously used <code>next lint</code>, migrate your scripts to the ESLint CLI with the codemod:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p>If you use ESLint, create an explicit config (recommended <code>eslint.config.mjs</code>). ESLint supports both <a href="https://eslint.org/docs/latest/use/configure/configuration-files#configuring-eslint">the legacy <code>.eslintrc.*</code> and the newer <code>eslint.config.mjs</code> formats</a>. See the <a href="#/docs/app/api-reference/config/eslint#with-core-web-vitals">ESLint API reference</a> for a recommended setup.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Starting with Next.js 16, <code>next build</code> no longer runs the linter automatically. Instead, you can run your linter through NPM scripts.</p>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/config/eslint">ESLint Plugin</a> page for more information.</p>
<h2 id="set-up-absolute-imports-and-module-path-aliases">Set up Absolute Imports and Module Path Aliases</h2>
<p>Next.js has in-built support for the <code>"paths"</code> and <code>"baseUrl"</code> options of <code>tsconfig.json</code> and <code>jsconfig.json</code> files.</p>
<p>These options allow you to alias project directories to absolute paths, making it easier and cleaner to import modules. For example:</p>
<pre data-lang="jsx"><code>// Before
import { Button } from '../../../components/button'

// After
import { Button } from '@/components/button'</code></pre>
<p>To configure absolute imports, add the <code>baseUrl</code> configuration option to your <code>tsconfig.json</code> or <code>jsconfig.json</code> file. For example:</p>
<pre data-lang='json title="tsconfig.json or jsconfig.json"'><code>{
  "compilerOptions": {
    "baseUrl": "src/"
  }
}</code></pre>
<p>In addition to configuring the <code>baseUrl</code> path, you can use the <code>"paths"</code> option to <code>"alias"</code> module paths.</p>
<p>For example, the following configuration maps <code>@/components/*</code> to <code>components/*</code>:</p>
<pre data-lang='json title="tsconfig.json or jsconfig.json"'><code>{
  "compilerOptions": {
    "baseUrl": "src/",
    "paths": {
      "@/styles/*": ["styles/*"],
      "@/components/*": ["components/*"]
    }
  }
}</code></pre>
<p>Each of the <code>"paths"</code> are relative to the <code>baseUrl</code> location.</p>
<h2 id="upgrade-your-nextjs-app">Upgrade your Next.js app</h2>
<p>Keep your Next.js version up to date. Each release ships security patches, bug fixes, and performance optimizations alongside new features, and staying current keeps every individual upgrade small. Run the <code>upgrade</code> command:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next upgrade</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next upgrade</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next upgrade</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next upgrade</code></pre>
<p>Upgrading also updates the documentation bundled inside the <code>next</code> package at <code>node_modules/next/dist/docs/</code>. New features arrive with their docs, and existing pages pick up new guidance and pitfalls discovered along the way. <a href="#/docs/app/guides/ai-agents">AI coding agents</a> in your project then work from the version you have installed rather than their training data.</p>
<p>To have a coding agent perform and verify the upgrade, run <code>npx next@canary upgrade --agent=latest</code>. See <a href="#/docs/app/guides/upgrading/agent-upgrade">Upgrade with a coding agent</a> for other policies.</p>
<p>See <a href="#/docs/app/getting-started/upgrading">Upgrading</a> for version guides and manual upgrade steps, or the <a href="https://preview.nextjs.org">preview docs</a> to explore features before they ship in a stable version.</p>
`
})
