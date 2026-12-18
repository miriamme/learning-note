registerDocument("/docs/app/getting-started/installation", {
  ko: `<p>새 Next.js 앱을 만들고 로컬 환경에서 실행해 봅시다.</p>
<h2 id="quick-start">빠른 시작</h2>
<ol>
<li><code>my-app</code>이라는 이름으로 Next.js 앱을 만듭니다.</li>
<li><code>cd my-app</code> 명령으로 이동한 뒤 개발 서버를 시작합니다.</li>
<li>브라우저에서 <code>http://localhost:3000</code>을 엽니다.</li>
</ol>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app@latest my-app --yes
cd my-app
pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest my-app --yes
cd my-app
npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app@latest my-app --yes
cd my-app
yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app@latest my-app --yes
cd my-app
bun dev</code></pre>
<ul>
<li><code>--yes</code> 옵션을 사용하면 저장된 설정이나 기본값이 적용되어 질문을 건너뜁니다. 기본 설정은 TypeScript, Tailwind CSS, ESLint, App Router, Turbopack을 활성화하고 가져오기 별칭으로 <code>@/*</code>를 사용합니다. 코딩 에이전트가 최신 Next.js 코드를 작성하도록 안내하는 <code>AGENTS.md</code>도 포함됩니다.</li>
</ul>
<h2 id="system-requirements">시스템 요구 사항</h2>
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
<h3 id="create-the-app-directory"><code>app</code> 디렉터리 만들기</h3>
<p>Next.js에서는 파일 시스템 기반 라우팅을 사용하므로 파일 배치에 따라 애플리케이션의 경로가 결정됩니다.</p>
<p><code>app</code> 폴더를 만들고 그 안에 <code>layout.tsx</code> 파일을 만드세요. 이 파일은 필수인 루트 레이아웃이며 <code>&lt;html&gt;</code>과 <code>&lt;body&gt;</code> 태그가 들어 있어야 합니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><code>app/page.tsx</code>에 다음과 같이 홈 페이지를 만드세요.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p>사용자가 루트 경로(<code>/</code>)에 접속하면 <code>layout.tsx</code>와 <code>page.tsx</code>가 함께 렌더링됩니다.</p>
<p><img alt="App Folder Structure" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/app-getting-started.png"/></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>루트 레이아웃을 만들지 않았다면 <code>next dev</code>로 개발 서버를 실행할 때 Next.js가 파일을 자동으로 생성합니다.</li>
<li>프로젝트 루트에 <a href="#/docs/app/api-reference/file-conventions/src-folder">src 폴더</a>를 만들어 애플리케이션 코드와 설정 파일을 분리해도 됩니다.</li>
</ul>
</blockquote>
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
<li><code>app/page.tsx</code>를 수정하고 저장한 뒤 브라우저에서 변경된 결과를 확인합니다.</li>
</ol>
<h2 id="set-up-typescript">TypeScript 설정</h2>
<blockquote>
<p>TypeScript 최소 버전은 <code>v5.1.0</code>입니다.</p>
</blockquote>
<p>Next.js는 TypeScript를 기본 지원합니다. 파일 확장자를 <code>.ts</code> 또는 <code>.tsx</code>로 바꾸고 <code>next dev</code>를 실행하세요. 필요한 의존성이 자동 설치되고 권장 설정을 담은 <code>tsconfig.json</code>이 생성됩니다.</p>
<h3 id="ide-plugin">IDE 플러그인</h3>
<p>Next.js는 VS Code 등의 편집기에서 고급 타입 검사와 자동 완성을 사용할 수 있도록 전용 TypeScript 플러그인과 타입 검사기를 제공합니다.</p>
<p>VS Code에서 다음 순서로 플러그인을 활성화하세요.</p>
<ol>
<li>명령 팔레트를 엽니다(<code>Ctrl/⌘</code> + <code>Shift</code> + <code>P</code>).</li>
<li>“TypeScript: Select TypeScript Version”을 검색합니다.</li>
<li>“Use Workspace Version”을 선택합니다.</li>
</ol>
<p><img alt="TypeScript Command Palette" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/typescript-command-palette.png"/></p>
<p>자세한 내용은 TypeScript 레퍼런스를 참고하세요. <a href="#/docs/app/api-reference/config/typescript">↗ TypeScript reference</a></p>
<h2 id="set-up-your-editor">편집기 설정</h2>
<p>App Router의 파일 이름 규칙 때문에 <code>page.tsx</code>, <code>layout.tsx</code>, <code>route.ts</code>처럼 이름이 같은 탭이 여러 개 열리기 쉽습니다. <code>blog/[id]</code>처럼 상위 폴더를 탭에 표시하면 파일을 구분하기 쉽습니다.</p>
<p>VS Code 1.88 이상 또는 Cursor에서는 <code>.vscode/settings.json</code>에 사용자 지정 레이블을 추가하세요. 상위 폴더를 두 단계까지 표시하면 <code>blog/[id]/page.tsx</code> 같은 동적 경로가 모두 <code>[id]</code>로 표시되는 문제를 피할 수 있습니다. <a href="https://code.visualstudio.com/updates/v1_88#_customize-editor-labels">↗ custom editor labels</a></p>
<pre data-lang='json title=".vscode/settings.json"'><code>{
  "workbench.editor.customLabels.patterns": {
    "**/app/**/page.tsx": "\${dirname(1)}/\${dirname} - page.tsx",
    "**/app/**/layout.tsx": "\${dirname(1)}/\${dirname} - layout.tsx",
    "**/app/**/loading.tsx": "\${dirname(1)}/\${dirname} - loading.tsx",
    "**/app/**/error.tsx": "\${dirname(1)}/\${dirname} - error.tsx",
    "**/app/**/not-found.tsx": "\${dirname(1)}/\${dirname} - not-found.tsx",
    "**/app/**/template.tsx": "\${dirname(1)}/\${dirname} - template.tsx",
    "**/app/**/default.tsx": "\${dirname(1)}/\${dirname} - default.tsx",
    "**/app/**/route.ts": "\${dirname(1)}/\${dirname} - route.ts"
  }
}</code></pre>
<p>또는 아래 요청문을 복사해 코딩 에이전트에 설정을 맡겨도 됩니다.</p>
<p>Next.js App Router 파일을 구분할 수 있게 편집기 탭 레이블을 설정해 주세요. https://nextjs.org/docs/app/getting-started/installation#set-up-your-editor 에 나온 workbench.editor.customLabels.patterns 설정을 .vscode/settings.json에 추가하고 파일이 없으면 만들어 주세요. 레이블은 적절히 조정해 주세요. 다른 편집기를 사용 중이면 같은 기능을 설정하거나 자동으로 적용되는지 알려 주세요. 다른 설정은 그대로 두세요.</p>
<blockquote>
<p>알아 두기</p>
<p>JetBrains IDE(WebStorm, IntelliJ)는 이름이 같은 파일의 폴더를 자동 표시하므로 별도 설정이 필요 없습니다.</p>
</blockquote>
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
  en: `<p>Create a new Next.js app and run it locally.</p>
<h2 id="quick-start">Quick start</h2>
<ol>
<li>Create a new Next.js app named <code>my-app</code></li>
<li><code>cd my-app</code> and start the dev server.</li>
<li>Visit <code>http://localhost:3000</code>.</li>
</ol>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app@latest my-app --yes
cd my-app
pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest my-app --yes
cd my-app
npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app@latest my-app --yes
cd my-app
yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app@latest my-app --yes
cd my-app
bun dev</code></pre>
<ul>
<li><code>--yes</code> skips prompts using saved preferences or defaults. The default setup enables TypeScript, Tailwind CSS, ESLint, App Router, and Turbopack, with import alias <code>@/*</code>, and includes <code>AGENTS.md</code> to guide coding agents to write up-to-date Next.js code.</li>
</ul>
<h2 id="system-requirements">System requirements</h2>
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
<h3 id="create-the-app-directory">Create the <code>app</code> directory</h3>
<p>Next.js uses file-system routing, which means the routes in your application are determined by how you structure your files.</p>
<p>Create an <code>app</code> folder. Then, inside <code>app</code>, create a <code>layout.tsx</code> file. This file is the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>. It's required and must contain the <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Create a home page <code>app/page.tsx</code> with some initial content:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p>Both <code>layout.tsx</code> and <code>page.tsx</code> will be rendered when the user visits the root of your application (<code>/</code>).</p>
<p><img alt="App Folder Structure" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/app-getting-started.png"/></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If you forget to create the root layout, Next.js will automatically create this file when running the development server with <code>next dev</code>.</li>
<li>You can optionally use a <a href="#/docs/app/api-reference/file-conventions/src-folder"><code>src</code> folder</a> in the root of your project to separate your application's code from configuration files.</li>
</ul>
</blockquote>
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
<li>Edit the <code>app/page.tsx</code> file and save it to see the updated result in your browser.</li>
</ol>
<h2 id="set-up-typescript">Set up TypeScript</h2>
<blockquote>
<p>Minimum TypeScript version: <code>v5.1.0</code></p>
</blockquote>
<p>Next.js comes with built-in TypeScript support. To add TypeScript to your project, rename a file to <code>.ts</code> / <code>.tsx</code> and run <code>next dev</code>. Next.js will automatically install the necessary dependencies and add a <code>tsconfig.json</code> file with the recommended config options.</p>
<h3 id="ide-plugin">IDE Plugin</h3>
<p>Next.js includes a custom TypeScript plugin and type checker, which VSCode and other code editors can use for advanced type-checking and auto-completion.</p>
<p>You can enable the plugin in VS Code by:</p>
<ol>
<li>Opening the command palette (<code>Ctrl/⌘</code> + <code>Shift</code> + <code>P</code>)</li>
<li>Searching for "TypeScript: Select TypeScript Version"</li>
<li>Selecting "Use Workspace Version"</li>
</ol>
<p><img alt="TypeScript Command Palette" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/typescript-command-palette.png"/></p>
<p>See the <a href="#/docs/app/api-reference/config/typescript">TypeScript reference</a> page for more information.</p>
<h2 id="set-up-your-editor">Set up your editor</h2>
<p>The App Router names files by convention, like <code>page.tsx</code>, <code>layout.tsx</code>, and <code>route.ts</code>, so your editor quickly fills with same-named tabs. Label each tab with its enclosing folders, like <code>blog/[id]</code>, so you can tell them apart.</p>
<p>In VS Code 1.88+ or Cursor, add <a href="https://code.visualstudio.com/updates/v1_88#_customize-editor-labels">custom editor labels</a> to <code>.vscode/settings.json</code>. Labeling two folders deep keeps dynamic routes like <code>blog/[id]/page.tsx</code> from all collapsing to the same <code>[id]</code> label:</p>
<pre data-lang='json title=".vscode/settings.json"'><code>{
  "workbench.editor.customLabels.patterns": {
    "**/app/**/page.tsx": "\${dirname(1)}/\${dirname} - page.tsx",
    "**/app/**/layout.tsx": "\${dirname(1)}/\${dirname} - layout.tsx",
    "**/app/**/loading.tsx": "\${dirname(1)}/\${dirname} - loading.tsx",
    "**/app/**/error.tsx": "\${dirname(1)}/\${dirname} - error.tsx",
    "**/app/**/not-found.tsx": "\${dirname(1)}/\${dirname} - not-found.tsx",
    "**/app/**/template.tsx": "\${dirname(1)}/\${dirname} - template.tsx",
    "**/app/**/default.tsx": "\${dirname(1)}/\${dirname} - default.tsx",
    "**/app/**/route.ts": "\${dirname(1)}/\${dirname} - route.ts"
  }
}</code></pre>
<p>Or copy this prompt to have your coding agent set it up:</p>
<p>Set up custom editor labels so my Next.js App Router files are easy to tell apart. Read https://nextjs.org/docs/app/getting-started/installation#set-up-your-editor and add the workbench.editor.customLabels.patterns config shown there to my .vscode/settings.json, creating the file if it doesn't exist. Adjust the labels to taste. If I use a different editor, apply the equivalent setting or tell me it's automatic, and leave my other settings untouched.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>JetBrains IDEs (WebStorm, IntelliJ) show the folder for same-named files automatically, so no setup is needed.</p>
</blockquote>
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
