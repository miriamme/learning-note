registerDocument("/docs/pages/api-reference/config/next-config-js/useTypeScriptCli", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>기본적으로 <code>next build</code>은 TypeScript JavaScript 컴파일러 API를 로딩하는 대신 프로젝트 로컬 <code>tsc</code> 명령어를 실행합니다. 이 지원 TypeScript 6 및 <a href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/">TypeScript 7</a>을 활성화하여 JavaScript API를 사용할 수 없습니다.</p>
<p>TypeScript 7을 프로젝트에 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D typescript@^7</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D typescript@^7</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D typescript@^7</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D typescript@^7</code></pre>
<p>CLI 검수기는 기본적으로 활성화됩니다. 대신 TypeScript JavaScript 컴파일러 API를 사용하려면 <code>experimental.useTypeScriptCli</code>을 <code>false</code>로 설정하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useTypeScriptCli: false,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useTypeScriptCli: false,
  },
}

module.exports = nextConfig</code></pre>
<p>TypeScript 7을 사용하면서 선택하면 TypeScript JavaScript 컴파일러 API가 사용할 수 없기 때문에 <code>next build</code> 출구가 종료됩니다.</p>
<h2 id="behavior">동작 방식</h2>
<ul>
<li>Next.js는 <code>next-env.d.ts</code> 및 경로 유형을 생성하고 체크너를 실행하기 전에 권장 <code>tsconfig</code> 설정을 적용 할 수 있습니다.</li>
<li>TypeScript 진단은 <code>tsc</code>에서 직접 인쇄됩니다. Next.js-specific code 프레임과 오류 리필링은 적용되지 않습니다.</li>
<li><code>tsconfig</code> 파일이 선택된 전체 프로젝트는 테스트 파일과 <code>.next/dev/types</code>를 포함하여 검사됩니다. <a href="#/docs/app/api-reference/cli/next#next-build-options">--debug-build-paths</a> 옵션은 이 세트를 제한하지 않으며 CLI 검지기와 결합될 때 경고를 생성합니다.</li>
<li><a href="#/docs/app/api-reference/config/typescript#custom-tsconfig-path">typescript.tsconfigPath</a>은 <code>tsc</code>로 전달된 프로젝트를 선택합니다.</li>
<li><a href="#/docs/app/api-reference/config/typescript#disabling-typescript-errors-in-production">typescript.ignoreBuildErrors</a>는 CLI 검수기를 포함한 유형 검사 단계를 건너 뛰고 있습니다.</li>
</ul>
<p>TypeScript 7을 다음으로 사용하도록 더 알아보기.js. <a href="#/docs/app/api-reference/config/typescript#using-typescript-7">↗ using TypeScript 7 with Next.js</a></p>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>By default, <code>next build</code> runs the project-local <code>tsc</code> command instead of loading the TypeScript JavaScript compiler API. This supports TypeScript 6 and enables <a href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/">TypeScript 7</a> while its JavaScript API is unavailable.</p>
<p>Install TypeScript 7 in your project:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D typescript@^7</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D typescript@^7</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D typescript@^7</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D typescript@^7</code></pre>
<p>The CLI checker is enabled by default. To use the TypeScript JavaScript compiler API instead, set <code>experimental.useTypeScriptCli</code> to <code>false</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useTypeScriptCli: false,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useTypeScriptCli: false,
  },
}

module.exports = nextConfig</code></pre>
<p>If you opt out while using TypeScript 7, <code>next build</code> exits because the TypeScript JavaScript compiler API is unavailable.</p>
<h2 id="behavior">Behavior</h2>
<ul>
<li>Next.js continues to generate <code>next-env.d.ts</code> and route types and to apply its recommended <code>tsconfig</code> settings before running the checker.</li>
<li>TypeScript diagnostics are printed directly from <code>tsc</code>. Next.js-specific code frames and error rewriting are not applied.</li>
<li>The complete project selected by the configured <code>tsconfig</code> file is checked, including test files and <code>.next/dev/types</code> when included. The <a href="#/docs/app/api-reference/cli/next#next-build-options"><code>--debug-build-paths</code></a> option does not limit this set and produces a warning when combined with the CLI checker.</li>
<li><a href="#/docs/app/api-reference/config/typescript#custom-tsconfig-path"><code>typescript.tsconfigPath</code></a> selects the project passed to <code>tsc</code>.</li>
<li><a href="#/docs/app/api-reference/config/typescript#disabling-typescript-errors-in-production"><code>typescript.ignoreBuildErrors</code></a> skips the type-checking step, including the CLI checker.</li>
</ul>
<p>Learn more about <a href="#/docs/app/api-reference/config/typescript#using-typescript-7">using TypeScript 7 with Next.js</a>.</p>
`
})
