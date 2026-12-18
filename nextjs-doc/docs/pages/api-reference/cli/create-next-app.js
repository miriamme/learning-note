registerDocument("/docs/pages/api-reference/cli/create-next-app", {
  ko: `<p><code>create-next-app</code> CLI는 기본 템플릿 또는 공용 GitHub 저장소에서 예를 사용하여 새로운 Next.js 애플리케이션을 만들 수 있습니다. Next.js로 시작하는 가장 쉬운 방법입니다. <a href="https://github.com/vercel/next.js/tree/canary/examples">↗ example</a></p>
<p>기본 사용법</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app [project-name] [options]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest [project-name] [options]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app [project-name] [options]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app [project-name] [options]</code></pre>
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
<td>출력 버전 번호</td>
</tr>
<tr>
<td><code>--no-*</code></td>
<td>기본 옵션 Negate. E.g. <code>--no-ts</code></td>
</tr>
<tr>
<td><code>--ts</code> 또는 <code>--typescript</code></td>
<td>TypeScript 프로젝트 초기화 (기본값)</td>
</tr>
<tr>
<td><code>--js</code> 또는 <code>--javascript</code></td>
<td>JavaScript 프로젝트로 초기화</td>
</tr>
<tr>
<td><code>--tailwind</code></td>
<td>Tailwind CSS 설정 초기화 (기본값)</td>
</tr>
<tr>
<td><code>--react-compiler</code></td>
<td>React Compiler를 사용 초기화</td>
</tr>
<tr>
<td><code>--cache-components</code></td>
<td>Cache 컴포넌트를 활성화 (App Router의 기본)</td>
</tr>
<tr>
<td><code>--eslint</code></td>
<td>ESLint config로 초기화</td>
</tr>
<tr>
<td><code>--biome</code></td>
<td>Biome config로 초기화</td>
</tr>
<tr>
<td><code>--no-linter</code></td>
<td>linter 구성</td>
</tr>
<tr>
<td><code>--app</code></td>
<td>App Router 프로젝트로 초기화</td>
</tr>
<tr>
<td><code>--api</code></td>
<td>프로젝트 초기화</td>
</tr>
<tr>
<td><code>--src-dir</code></td>
<td><code>src/</code> 디렉터리 내부 초기화</td>
</tr>
<tr>
<td><code>--rspack</code></td>
<td>번들러로 Enable Rspack</td>
</tr>
<tr>
<td><code>--import-alias &lt;alias-to-configure&gt;</code></td>
<td>import alias를 지정하여 (기본 "@/*")를 사용하도록 지정합니다.</td>
</tr>
<tr>
<td><code>--empty</code></td>
<td>빈 프로젝트를 초기화</td>
</tr>
<tr>
<td><code>--use-npm</code></td>
<td>Explicitly는 npm을 사용하여 애플리케이션을 부트 스트랩에 CLI를 말한다.</td>
</tr>
<tr>
<td><code>--use-pnpm</code></td>
<td>Explicitly는 CLI를 호출하여 pnpm을 사용하여 애플리케이션을 부팅합니다.</td>
</tr>
<tr>
<td><code>--use-yarn</code></td>
<td>Explicitly는 CLI를 부트 스트랩 원사 사용 애플리케이션을 알려줍니다.</td>
</tr>
<tr>
<td><code>--use-bun</code></td>
<td>Explicitly는 CLI를 Bun을 사용하여 부트 스트랩 애플리케이션을 알려줍니다.</td>
</tr>
<tr>
<td><code>-e</code> 또는 <code>--example [name] [github-url]</code></td>
<td>앱을 부팅하는 예</td>
</tr>
<tr>
<td><code>--example-path &lt;path-to-example&gt;</code></td>
<td>예를 따로 설정할 수 있는 경로</td>
</tr>
<tr>
<td><code>--reset-preferences</code></td>
<td>Explicitly는 저장된 선호도를 재설정하기 위해 CLI를 알려줍니다.</td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>Explicitly는 CLI가 패키지를 설치하도록 말했습니다.</td>
</tr>
<tr>
<td><code>--disable-git</code></td>
<td>Explicitly는 CLI를 호출하여 git 초기화를 비활성화합니다.</td>
</tr>
<tr>
<td><code>--agents-md</code></td>
<td>코딩 에이전트를 안내하는 <code>AGENTS.md</code> 포함 (기본)</td>
</tr>
<tr>
<td><code>--agent-feedback</code></td>
<td>다음을 준비하십시오.js 리뷰에 대한 피드백</td>
</tr>
<tr>
<td><code>--no-agent-feedback</code></td>
<td>리뷰를 위한 익명화된 Next.js 피드백을 준비하지 마십시오</td>
</tr>
<tr>
<td><code>--yes</code></td>
<td>모든 옵션에 대한 이전 선호도 또는 기본값을 사용하십시오.</td>
</tr>
</tbody></table>
<h2 id="examples">예제</h2>
<h3 id="with-the-default-template">기본 템플릿</h3>
<p>기본 템플릿을 사용하여 새로운 앱을 만들려면 터미널에서 다음 명령을 실행하십시오.</p>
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
<p>답변을 마치면 <code>create-next-app</code>이 프로젝트 이름으로 폴더를 만들고 필요한 의존성을 설치합니다.</p>
<h3 id="linter-options">Linter Options</h3>
<p>ESLint: 전통과 가장 인기있는 JavaScript linter. <code>@next/eslint-plugin-next</code>의 Next.js-specific 규칙을 포함합니다.</p>
<p>Biome: ESLint와 Prettier의 기능을 결합한 빠르고 현대적인 linter 및 formatter. 다음을 포함합니다.</p>
<p>아무도: 전적으로 linter 윤곽을 건너. 당신은 항상 linter를 나중에 추가할 수 있습니다.</p>
<p>신속한 답변을 받으시면 새로운 프로젝트가 선택한 구성으로 만들 것입니다.</p>
<h3 id="with-an-official-nextjs-example">공식 Next.js 예제와</h3>
<p>공식 Next.js 예제를 사용하여 새로운 앱을 만들려면 <code>--example</code> 플래그를 사용합니다. 예를 들어:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example [example-name] [your-project-name]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example [example-name] [your-project-name]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example [example-name] [your-project-name]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example [example-name] [your-project-name]</code></pre>
<p>다음의 설정 지침과 함께 제공되는 모든 사용 가능한 예 목록을 볼 수 있습니다.js 저장소. <a href="https://github.com/vercel/next.js/tree/canary/examples">↗ Next.js repository</a></p>
<h3 id="with-any-public-github-example">GitHub 예제와</h3>
<p>GitHub 예제를 사용하여 새로운 앱을 만들려면 GitHub 저장소의 URL을 사용하여 <code>--example</code> 옵션을 사용하십시오. 예를 들어:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example "https://github.com/.../" [your-project-name]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example "https://github.com/.../" [your-project-name]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example "https://github.com/.../" [your-project-name]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example "https://github.com/.../" [your-project-name]</code></pre>
`,
  en: `<p>The <code>create-next-app</code> CLI allow you to create a new Next.js application using the default template or an <a href="https://github.com/vercel/next.js/tree/canary/examples">example</a> from a public GitHub repository. It is the easiest way to get started with Next.js.</p>
<p>Basic usage:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app [project-name] [options]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest [project-name] [options]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app [project-name] [options]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app [project-name] [options]</code></pre>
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
<td>Show all available options</td>
</tr>
<tr>
<td><code>-v</code> or <code>--version</code></td>
<td>Output the version number</td>
</tr>
<tr>
<td><code>--no-*</code></td>
<td>Negate default options. E.g. <code>--no-ts</code></td>
</tr>
<tr>
<td><code>--ts</code> or <code>--typescript</code></td>
<td>Initialize as a TypeScript project (default)</td>
</tr>
<tr>
<td><code>--js</code> or <code>--javascript</code></td>
<td>Initialize as a JavaScript project</td>
</tr>
<tr>
<td><code>--tailwind</code></td>
<td>Initialize with Tailwind CSS config (default)</td>
</tr>
<tr>
<td><code>--react-compiler</code></td>
<td>Initialize with React Compiler enabled</td>
</tr>
<tr>
<td><code>--cache-components</code></td>
<td>Initialize with Cache Components enabled (default for App Router)</td>
</tr>
<tr>
<td><code>--eslint</code></td>
<td>Initialize with ESLint config</td>
</tr>
<tr>
<td><code>--biome</code></td>
<td>Initialize with Biome config</td>
</tr>
<tr>
<td><code>--no-linter</code></td>
<td>Skip linter configuration</td>
</tr>
<tr>
<td><code>--app</code></td>
<td>Initialize as an App Router project</td>
</tr>
<tr>
<td><code>--api</code></td>
<td>Initialize a project with only route handlers</td>
</tr>
<tr>
<td><code>--src-dir</code></td>
<td>Initialize inside a <code>src/</code> directory</td>
</tr>
<tr>
<td><code>--rspack</code></td>
<td>Enable Rspack as the bundler</td>
</tr>
<tr>
<td><code>--import-alias &lt;alias-to-configure&gt;</code></td>
<td>Specify import alias to use (default "@/*")</td>
</tr>
<tr>
<td><code>--empty</code></td>
<td>Initialize an empty project</td>
</tr>
<tr>
<td><code>--use-npm</code></td>
<td>Explicitly tell the CLI to bootstrap the application using npm</td>
</tr>
<tr>
<td><code>--use-pnpm</code></td>
<td>Explicitly tell the CLI to bootstrap the application using pnpm</td>
</tr>
<tr>
<td><code>--use-yarn</code></td>
<td>Explicitly tell the CLI to bootstrap the application using Yarn</td>
</tr>
<tr>
<td><code>--use-bun</code></td>
<td>Explicitly tell the CLI to bootstrap the application using Bun</td>
</tr>
<tr>
<td><code>-e</code> or <code>--example [name] [github-url]</code></td>
<td>An example to bootstrap the app with</td>
</tr>
<tr>
<td><code>--example-path &lt;path-to-example&gt;</code></td>
<td>Specify the path to the example separately</td>
</tr>
<tr>
<td><code>--reset-preferences</code></td>
<td>Explicitly tell the CLI to reset any stored preferences</td>
</tr>
<tr>
<td><code>--skip-install</code></td>
<td>Explicitly tell the CLI to skip installing packages</td>
</tr>
<tr>
<td><code>--disable-git</code></td>
<td>Explicitly tell the CLI to disable git initialization</td>
</tr>
<tr>
<td><code>--agents-md</code></td>
<td>Include <code>AGENTS.md</code> to guide coding agents (default)</td>
</tr>
<tr>
<td><code>--agent-feedback</code></td>
<td>Prepare anonymized Next.js feedback for your review</td>
</tr>
<tr>
<td><code>--no-agent-feedback</code></td>
<td>Do not prepare anonymized Next.js feedback for your review</td>
</tr>
<tr>
<td><code>--yes</code></td>
<td>Use previous preferences or defaults for all options</td>
</tr>
</tbody></table>
<h2 id="examples">Examples</h2>
<h3 id="with-the-default-template">With the default template</h3>
<p>To create a new app using the default template, run the following command in your terminal:</p>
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
<p>After the prompts, <code>create-next-app</code> will create a folder with your project name and install the required dependencies.</p>
<h3 id="linter-options">Linter Options</h3>
<p><strong>ESLint</strong>: The traditional and most popular JavaScript linter. Includes Next.js-specific rules from <code>@next/eslint-plugin-next</code>.</p>
<p><strong>Biome</strong>: A fast, modern linter and formatter that combines the functionality of ESLint and Prettier. Includes built-in Next.js and React domain support for optimal performance.</p>
<p><strong>None</strong>: Skip linter configuration entirely. You can always add a linter later.</p>
<p>Once you've answered the prompts, a new project will be created with your chosen configuration.</p>
<h3 id="with-an-official-nextjs-example">With an official Next.js example</h3>
<p>To create a new app using an official Next.js example, use the <code>--example</code> flag. For example:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example [example-name] [your-project-name]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example [example-name] [your-project-name]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example [example-name] [your-project-name]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example [example-name] [your-project-name]</code></pre>
<p>You can view a list of all available examples along with setup instructions in the <a href="https://github.com/vercel/next.js/tree/canary/examples">Next.js repository</a>.</p>
<h3 id="with-any-public-github-example">With any public GitHub example</h3>
<p>To create a new app using any public GitHub example, use the <code>--example</code> option with the GitHub repository's URL. For example:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example "https://github.com/.../" [your-project-name]</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example "https://github.com/.../" [your-project-name]</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example "https://github.com/.../" [your-project-name]</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example "https://github.com/.../" [your-project-name]</code></pre>
`
})
