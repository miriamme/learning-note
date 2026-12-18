registerDocument("/docs/pages/api-reference/config/eslint", {
  ko: `<p>Next.js는 ESLint 구성 패키지, <a href="https://www.npmjs.com/package/eslint-config-next">eslint-config-next</a>을 제공합니다. 애플리케이션에 일반적인 문제를 쉽게 잡을 수 있습니다. <a href="https://www.npmjs.com/package/eslint-plugin-react">eslint-plugin-react</a> 및 <a href="https://www.npmjs.com/package/eslint-plugin-react-hooks">eslint-plugin-react-hooks</a>에서 권장되는 규칙 세트와 함께 <a href="https://www.npmjs.com/package/@next/eslint-plugin-next">@next/eslint-plugin-next</a> 플러그인이 포함되어 있습니다.</p>
<p>패키지는 두 가지 주요 구성을 제공합니다 :</p>
<ul>
<li><code>eslint-config-next</code>: Next.js, React, React Hooks 규칙과 기본 구성. JavaScript 및 TypeScript 파일을 모두 지원합니다.</li>
<li><code>eslint-config-next/core-web-vitals</code>: 기본 설정에서 모든 것을 포함, 플러스 업그레이드 규칙은 경고에서 오류에 핵심 웹 비틀에 영향을 미치는. 대부분의 프로젝트에 추천. <a href="https://web.dev/vitals/">↗ Core Web Vitals</a></li>
</ul>
<p>또한 TypeScript 프로젝트의 경우:</p>
<ul>
<li><code>eslint-config-next/typescript</code>: <a href="https://typescript-eslint.io/">typescript-eslint</a>의 TypeScript-specific linting 규칙을 추가합니다. 이 기본 또는 core-web-vitals config와 함께 사용하십시오.</li>
</ul>
<h2 id="setup-eslint">Setup ESLint</h2>
<p>ESLint CLI (flat config)로 신속하게 일하는 것을 얻으십시오:</p>
<ol>
<li><p>ESLint 및 Next.js 구성을 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D eslint eslint-config-next</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i -D eslint eslint-config-next</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add --dev eslint eslint-config-next</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -d eslint eslint-config-next</code></pre>
</li>
<li><p>Next.js config로 <code>eslint.config.mjs</code>을 만듭니다.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
</li>
<li><p>ESLint를 실행하십시오:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm exec eslint .</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx eslint .</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn eslint .</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx eslint .</code></pre>
</li>
</ol>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>eslint-config-next</code>은 ESLint 9 및 ESLint 10을 지원합니다. ESLint 10은 Node.js <code>^20.19.0</code>, <code>^22.13.0</code> 또는 <code>&gt;=24</code>를 요구합니다.</li>
<li><code>eslint-config-next@16.4.0</code>부터, 기본 React 버전 감지는 ESLint 10과 함께 작동합니다. <code>settings.react.version</code> 과다한 <code>context.getFilename</code> 오류에 대한 작업으로 추가할 수 있습니다.</li>
<li><code>eslint-config-next</code>에 포함된 플러그인 중 일부는 ESLint 10를 자신의 동료 종속에 나열하지 않습니다. 그러나 패키지 관리자는 엄격한 동료 종속이 활성화 될 때 또는 실패를 보여줄 수 있습니다.</li>
</ul>
</blockquote>
<h2 id="reference">레퍼런스</h2>
<p><code>eslint-config-next</code> 패키지에는 다음 ESLint 플러그인에서 <code>recommended</code> 규칙 세트가 포함되어 있습니다.</p>
<ul>
<li><a href="https://www.npmjs.com/package/eslint-plugin-react"><code>eslint-plugin-react</code></a></li>
<li><a href="https://www.npmjs.com/package/eslint-plugin-react-hooks"><code>eslint-plugin-react-hooks</code></a></li>
<li><a href="https://www.npmjs.com/package/@next/eslint-plugin-next"><code>@next/eslint-plugin-next</code></a></li>
</ul>
<h3 id="rules">규칙</h3>
<p><code>@next/eslint-plugin-next</code> 규칙은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th align="center">권장된 구성에서 Enabled</th>
<th>【특전】</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/google-font-display">@next/next/google-font-display</a></td>
<td>Google 글꼴을 사용하여 글꼴 디스플레이 동작을 강화합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/google-font-preconnect">@next/next/google-font-preconnect</a></td>
<td><code>preconnect</code>을 Google 글꼴과 함께 사용.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/inline-script-id">@next/next/inline-script-id</a></td>
<td>인라인 콘텐츠로 <code>next/script</code> 컴포넌트에 <code>id</code> 속성을 강화합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/next-script-for-ga">@next/next/next-script-for-ga</a></td>
<td>Google Analytics의 인라인 스크립트를 사용할 때 Prefer <code>next/script</code> 컴포넌트.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-assign-module-variable">@next/next/no-assign-module-variable</a></td>
<td><code>module</code> 변수에 할당을 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-async-client-component">@next/next/no-async-client-component</a></td>
<td>async 함수에서 Client Components를 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-before-interactive-script-outside-document">@next/next/no-before-interactive-script-outside-document</a></td>
<td><code>next/script</code>의 <code>beforeInteractive</code> 전략을 <code>pages/_document.js</code> 밖에 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-css-tags">@next/next/no-css-tags</a></td>
<td>수동 스타일 시트 태그를 방지.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-document-import-in-page">@next/next/no-document-import-in-page</a></td>
<td><code>pages/_document.js</code> 외 <code>next/document</code>을 가져 오기 방지.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-duplicate-head">@next/next/no-duplicate-head</a></td>
<td><code>pages/_document.js</code>에서 <code>&lt;Head&gt;</code>의 중복 사용 방지.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-head-element">@next/next/no-head-element</a></td>
<td><code>&lt;head&gt;</code> 요소의 사용 방지.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-head-import-in-document">@next/next/no-head-import-in-document</a></td>
<td><code>next/head</code>의 <code>pages/_document.js</code>의 사용을 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-html-link-for-pages">@next/next/no-html-link-for-pages</a></td>
<td><code>&lt;a&gt;</code> 엘리먼트의 사용은 내부 Next.js 페이지로 이동할 수 있습니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-img-element">@next/next/no-img-element</a></td>
<td>느린 LCP 및 더 높은 대역폭 때문에 <code>&lt;img&gt;</code> 요소의 사용을 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-page-custom-font">@next/next/no-page-custom-font</a></td>
<td>페이지 전용 맞춤 글꼴을 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-script-component-in-head">@next/next/no-script-component-in-head</a></td>
<td><code>next/head</code> 부품에서 <code>next/script</code>의 사용을 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-styled-jsx-in-document">@next/next/no-styled-jsx-in-document</a></td>
<td><code>styled-jsx</code>의 <code>pages/_document.js</code>의 사용을 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-sync-scripts">@next/next/no-sync-scripts</a></td>
<td>synchronous 스크립트를 방지합니다.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-title-in-document-head">@next/next/no-title-in-document-head</a></td>
<td><code>next/document</code>에서 <code>Head</code> 컴포넌트을 가진 <code>&lt;title&gt;</code>의 사용을 방지하십시오.</td>
</tr>
<tr>
<td align="center">✓</td>
<td>@next/next/no-typos</td>
<td>Next.js의 데이터 fetching 기능에서 공통된 태스를 방지 <a href="#/docs/pages/building-your-application/data-fetching">↗ Next.js's data fetching functions</a></td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-unwanted-polyfillio">@next/next/no-unwanted-polyfillio</a></td>
<td>Polyfill.io에서 중복 polyfills를 방지합니다.</td>
</tr>
</tbody></table>
<p>우리는 개발 중에 코드 편집기에서 경고와 오류를 직접 볼 수있는 적절한 통합을 사용하는 것이 좋습니다. <a href="https://eslint.org/docs/user-guide/integrations#editors">↗ integration</a></p>
<p><code>next lint</code> 제거</p>
<p>Next.js 16로 시작된 <code>next lint</code>은 제거됩니다.</p>
<p>제거의 일부로서, <code>eslint</code> 옵션은 다음 구성 파일이 더 이상 필요하지 않으며 안전하게 제거 할 수 없습니다.</p>
<h2 id="examples">예제</h2>
<h3 id="specifying-a-root-directory-within-a-monorepo">monorepo 내의 루트 디렉터리 지정</h3>
<p>Next.js가 루트 디렉터리에 설치되지 않은 프로젝트에서 <code>@next/eslint-plugin-next</code>을 사용한다면, <code>@next/eslint-plugin-next</code>을 <code>settings</code> 속성을 <code>eslint.config.mjs</code>로 사용하여 Next.js 애플리케이션을 찾을 수 있습니다.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig } from 'eslint/config'
import eslintNextPlugin from '@next/eslint-plugin-next'

const eslintConfig = defineConfig([
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      '@next/next': eslintNextPlugin,
    },
    settings: {
      next: {
        rootDir: 'packages/my-app/',
      },
    },
  },
])

export default eslintConfig</code></pre>
<p><code>rootDir</code>은 경로 (관계 또는 절대), glob (i.e. <code>"packages/*/"</code>) 또는 경로 및 / 또는 globs의 배열이 될 수 있습니다.</p>
<h3 id="disabling-rules">Disabling 규칙</h3>
<p>지원되는 플러그인(<code>react</code>, <code>react-hooks</code>, <code>next</code>)에서 제공된 규칙을 수정하거나 비활성화하려면 <code>eslint.config.mjs</code>의 규칙 속성을 사용하여 직접 변경할 수 있습니다.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      '@next/next/no-page-custom-font': 'off',
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<h3 id="with-core-web-vitals">Core Web Vitals와</h3>
<p>ESLint config에서 <code>eslint-config-next/core-web-vitals</code> 구성을 활성화합니다.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<p><code>eslint-config-next/core-web-vitals</code>은 <code>@next/eslint-plugin-next</code>의 특정 런트 규칙을 경고에서 오류로 업그레이드하여 핵심 웹 비틀림 메트릭을 개선하는 데 도움이됩니다. <a href="https://web.dev/vitals/">↗ Core Web Vitals</a></p>
<blockquote>
<p><code>eslint-config-next/core-web-vitals</code> 구성은 다음 앱을 생성한 새로운 애플리케이션에 자동으로 포함되어 있습니다. <a href="#/docs/app/api-reference/cli/create-next-app">↗ Create Next App</a></p>
</blockquote>
<h3 id="with-typescript">TypeScript와</h3>
<p>다음 외에도, <code>create-next-app --typescript</code>은 <code>eslint-config-next/typescript</code>과 함께 TypeScript-specific lint 규칙을 구성할 수 있습니다.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<p><a href="https://typescript-eslint.io/linting/configs#recommended">plugin:@typescript-eslint/recommended</a>에 따라, typescript-eslint &gt; 자세한 내용은 Configs를 참조하세요. <a href="https://typescript-eslint.io/linting/configs">↗ typescript-eslint &gt; Configs</a></p>
<h4 id="with-typescript-7">TypeScript 7.로</h4>
<p>TypeScript 7을 사용할 때 <code>eslint-config-next</code>은 여전히 <code>typescript-eslint</code>용 TypeScript 6 컴파일러 API를 필요로 합니다. <code>typescript</code>로 TypeScript 7을 설치하면 ESLint 구성 로딩이 실패합니다.</p>
<p>npm로, <code>package.json</code>에서 이 별명을 사용하고 <code>npm install</code>를 실행합니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "devDependencies": {
    "@typescript/native": "npm:typescript@7.0.2",
    "typescript": "npm:@typescript/typescript6@6.0.2"
  }
}</code></pre>
<p>이 TypeScript 6 API를 사용하여 <code>tsc</code>이 TypeScript 7. <code>tsc6</code> 명령 실행 TypeScript 6.</p>
<p>Microsoft의 사이드 바이 사이드 설정 지침과 Native TypeScript 7 지원에 대한 typescript-eslint 추적 문제 참조. <a href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0">↗ side-by-side setup instructions</a> <a href="https://github.com/typescript-eslint/typescript-eslint/issues/10940">↗ typescript-eslint tracking issue</a></p>
<h3 id="with-prettier">Prettier와</h3>
<p>ESLint는 또한 기존의 <a href="https://prettier.io/">Prettier</a> 설정과 충돌할 수 있는 코드 형식 규칙을 포함합니다. ESLint와 Prettier를 만들기 위해 ESLint 구성에 있는 <a href="https://github.com/prettier/eslint-config-prettier">eslint-config-prettier</a>를 포함하여 추천하고 있습니다.</p>
<p>첫째, 신뢰성을 설치:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D eslint-config-prettier</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i -D eslint-config-prettier</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add --dev eslint-config-prettier</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -d eslint-config-prettier</code></pre>
<p>그런 다음 기존 ESLint config에 <code>prettier</code>을 추가하십시오.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-config-prettier/flat'

const eslintConfig = defineConfig([
  ...nextVitals,
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<h3 id="running-lint-on-staged-files">단계별 파일에서 실행중인 멈춤</h3>
<p>git 파일에 linter를 실행하기 위해 int-staged와 ESLint를 사용하려면 프로젝트의 루트에 <code>.lintstagedrc.js</code> 파일에 다음을 추가하십시오. <a href="https://github.com/okonet/lint-staged">↗ lint-staged</a></p>
<pre data-lang='js title=".lintstagedrc.js"'><code>const path = require('path')

const buildEslintCommand = (filenames) =&gt;
  \`eslint --fix \${filenames
    .map((f) =&gt; \`"\${path.relative(process.cwd(), f)}"\`)
    .join(' ')}\`

module.exports = {
  '*.{js,jsx,ts,tsx}': [buildEslintCommand],
}</code></pre>
<h2 id="migrating-existing-config">기존 구성을 마이그레이션</h2>
<p>이미 애플리케이션에 ESLint가 있다면, 설정에 따라 Next.js linting 규칙을 통합하는 두 가지 방법이 있습니다.</p>
<h4 id="using-the-plugin-directly">플러그인을 직접 사용하여</h4>
<p><code>@next/eslint-plugin-next</code>을 직접 사용하면 다음의 이미 구성이 있다면:</p>
<ul>
<li>별도의 플러그인을 설치하거나 다른 구성을 통해 (<code>airbnb</code> 또는 <code>react-app</code>와 같은):<ul>
<li><code>react</code></li>
<li><code>react-hooks</code></li>
<li><code>jsx-a11y</code></li>
<li><code>import</code></li>
</ul>
</li>
<li>다음에.js 기본에서 <code>parserOptions</code>을 다른 사용자 정의 (만 당신은 당신의 Babel 구성을 사용자 정의 한 경우) <a href="#/docs/pages/guides/babel">↗ customized your Babel configuration</a></li>
<li>사용자 정의 Node.js 및/또는 TypeScript 해결자 <code>eslint-plugin-import</code> <a href="https://github.com/benmosher/eslint-plugin-import#resolvers">↗ resolvers</a></li>
</ul>
<p>이 경우, <code>@next/eslint-plugin-next</code>을 직접 사용하여 충돌을 방지하십시오.</p>
<p>먼저 플러그인을 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D @next/eslint-plugin-next</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i -D @next/eslint-plugin-next</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add --dev @next/eslint-plugin-next</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -d @next/eslint-plugin-next</code></pre>
<p>그런 다음 ESLint config에 추가하십시오.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig } from 'eslint/config'
import nextPlugin from '@next/eslint-plugin-next'

const eslintConfig = defineConfig([
  // Your other configurations...
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      '@next/next': nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
    },
  },
])

export default eslintConfig</code></pre>
<p>이 접근법은 같은 플러그인이나 파서가 여러 구성에서 가져온 때 발생할 수 있는 충돌이나 오류의 위험을 제거합니다.</p>
<h4 id="adding-to-existing-config">기존 구성에 추가</h4>
<p>Next.js를 기존 ESLint 설정에 추가하면 Next.js config를 배열로 나눕니다.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import nextConfig from 'eslint-config-next/core-web-vitals'
// Your other config imports...

const eslintConfig = [
  // Your other configurations...
  ...nextConfig,
]

export default eslintConfig</code></pre>
<p><code>...nextConfig</code>을 확산하면 파일 패턴, 플러그인, 규칙, 무시, 파서 설정이 포함 된 여러 구성 객체를 추가 할 수 있습니다. ESLint는 주문에 구성을 적용하므로 나중에 규칙은 일치하는 파일에 대해 이전 것을 무시할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 접근은 straightforward 설치에 잘 작동합니다. 특정 파일 패턴 또는 플러그인 구성과 함께 복잡한 기존 구성이 있다면, 플러그인을 직접 사용 고려 (위와 같이) 더 과립 제어.</p>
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
<td><code>eslint-config-next</code>은 기본적으로 React 버전 감지를 지원하는 ESLint 10 호환성을 추가했습니다.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>next lint</code>과 <code>eslint</code> next.config.js 옵션은 ESLint CLI의 호의로 제거되었습니다. 코드 모듈은 마이그레이션을 돕기 위해 사용할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#migrate-from-next-lint-to-eslint-cli">↗ codemod</a></td>
</tr>
</tbody></table>
`,
  en: `<p>Next.js provides an ESLint configuration package, <a href="https://www.npmjs.com/package/eslint-config-next"><code>eslint-config-next</code></a>, that makes it easy to catch common issues in your application. It includes the <a href="https://www.npmjs.com/package/@next/eslint-plugin-next"><code>@next/eslint-plugin-next</code></a> plugin along with recommended rule-sets from <a href="https://www.npmjs.com/package/eslint-plugin-react"><code>eslint-plugin-react</code></a> and <a href="https://www.npmjs.com/package/eslint-plugin-react-hooks"><code>eslint-plugin-react-hooks</code></a>.</p>
<p>The package provides two main configurations:</p>
<ul>
<li><strong><code>eslint-config-next</code></strong>: Base configuration with Next.js, React, and React Hooks rules. Supports both JavaScript and TypeScript files.</li>
<li><strong><code>eslint-config-next/core-web-vitals</code></strong>: Includes everything from the base config, plus upgrades rules that impact <a href="https://web.dev/vitals/">Core Web Vitals</a> from warnings to errors. Recommended for most projects.</li>
</ul>
<p>Additionally, for TypeScript projects:</p>
<ul>
<li><strong><code>eslint-config-next/typescript</code></strong>: Adds TypeScript-specific linting rules from <a href="https://typescript-eslint.io/"><code>typescript-eslint</code></a>. Use this alongside the base or core-web-vitals config.</li>
</ul>
<h2 id="setup-eslint">Setup ESLint</h2>
<p>Get linting working quickly with the ESLint CLI (flat config):</p>
<ol>
<li><p>Install ESLint and the Next.js config:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D eslint eslint-config-next</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i -D eslint eslint-config-next</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add --dev eslint eslint-config-next</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -d eslint eslint-config-next</code></pre>
</li>
<li><p>Create <code>eslint.config.mjs</code> with the Next.js config:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
</li>
<li><p>Run ESLint:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm exec eslint .</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx eslint .</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn eslint .</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx eslint .</code></pre>
</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>eslint-config-next</code> supports ESLint 9 and ESLint 10. ESLint 10 requires Node.js <code>^20.19.0</code>, <code>^22.13.0</code>, or <code>&gt;=24</code>.</li>
<li>Starting with <code>eslint-config-next@16.4.0</code>, the default React version detection works with ESLint 10. You can remove a <code>settings.react.version</code> override added as a workaround for a <code>context.getFilename</code> error.</li>
<li>Some of the plugins included in <code>eslint-config-next</code> don't list ESLint 10 in their peer dependencies yet, so your package manager may show peer dependency warnings, or fail when strict peer dependencies are enabled.</li>
</ul>
</blockquote>
<h2 id="reference">Reference</h2>
<p>The <code>eslint-config-next</code> package includes the <code>recommended</code> rule-sets from the following ESLint plugins:</p>
<ul>
<li><a href="https://www.npmjs.com/package/eslint-plugin-react"><code>eslint-plugin-react</code></a></li>
<li><a href="https://www.npmjs.com/package/eslint-plugin-react-hooks"><code>eslint-plugin-react-hooks</code></a></li>
<li><a href="https://www.npmjs.com/package/@next/eslint-plugin-next"><code>@next/eslint-plugin-next</code></a></li>
</ul>
<h3 id="rules">Rules</h3>
<p>The <code>@next/eslint-plugin-next</code> rules included are:</p>
<table>
<thead>
<tr>
<th align="center">Enabled in recommended config</th>
<th>Rule</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/google-font-display">@next/next/google-font-display</a></td>
<td>Enforce font-display behavior with Google Fonts.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/google-font-preconnect">@next/next/google-font-preconnect</a></td>
<td>Ensure <code>preconnect</code> is used with Google Fonts.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/inline-script-id">@next/next/inline-script-id</a></td>
<td>Enforce <code>id</code> attribute on <code>next/script</code> components with inline content.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/next-script-for-ga">@next/next/next-script-for-ga</a></td>
<td>Prefer <code>next/script</code> component when using the inline script for Google Analytics.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-assign-module-variable">@next/next/no-assign-module-variable</a></td>
<td>Prevent assignment to the <code>module</code> variable.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-async-client-component">@next/next/no-async-client-component</a></td>
<td>Prevent Client Components from being async functions.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-before-interactive-script-outside-document">@next/next/no-before-interactive-script-outside-document</a></td>
<td>Prevent usage of <code>next/script</code>'s <code>beforeInteractive</code> strategy outside of <code>pages/_document.js</code>.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-css-tags">@next/next/no-css-tags</a></td>
<td>Prevent manual stylesheet tags.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-document-import-in-page">@next/next/no-document-import-in-page</a></td>
<td>Prevent importing <code>next/document</code> outside of <code>pages/_document.js</code>.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-duplicate-head">@next/next/no-duplicate-head</a></td>
<td>Prevent duplicate usage of <code>&lt;Head&gt;</code> in <code>pages/_document.js</code>.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-head-element">@next/next/no-head-element</a></td>
<td>Prevent usage of <code>&lt;head&gt;</code> element.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-head-import-in-document">@next/next/no-head-import-in-document</a></td>
<td>Prevent usage of <code>next/head</code> in <code>pages/_document.js</code>.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-html-link-for-pages">@next/next/no-html-link-for-pages</a></td>
<td>Prevent usage of <code>&lt;a&gt;</code> elements to navigate to internal Next.js pages.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-img-element">@next/next/no-img-element</a></td>
<td>Prevent usage of <code>&lt;img&gt;</code> element due to slower LCP and higher bandwidth.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-page-custom-font">@next/next/no-page-custom-font</a></td>
<td>Prevent page-only custom fonts.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-script-component-in-head">@next/next/no-script-component-in-head</a></td>
<td>Prevent usage of <code>next/script</code> in <code>next/head</code> component.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-styled-jsx-in-document">@next/next/no-styled-jsx-in-document</a></td>
<td>Prevent usage of <code>styled-jsx</code> in <code>pages/_document.js</code>.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-sync-scripts">@next/next/no-sync-scripts</a></td>
<td>Prevent synchronous scripts.</td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-title-in-document-head">@next/next/no-title-in-document-head</a></td>
<td>Prevent usage of <code>&lt;title&gt;</code> with <code>Head</code> component from <code>next/document</code>.</td>
</tr>
<tr>
<td align="center">✓</td>
<td>@next/next/no-typos</td>
<td>Prevent common typos in <a href="#/docs/pages/building-your-application/data-fetching">Next.js's data fetching functions</a></td>
</tr>
<tr>
<td align="center">✓</td>
<td><a href="https://nextjs.org/docs/messages/no-unwanted-polyfillio">@next/next/no-unwanted-polyfillio</a></td>
<td>Prevent duplicate polyfills from Polyfill.io.</td>
</tr>
</tbody></table>
<p>We recommend using an appropriate <a href="https://eslint.org/docs/user-guide/integrations#editors">integration</a> to view warnings and errors directly in your code editor during development.</p>
<p><strong><code>next lint</code> removal</strong></p>
<p>Starting with Next.js 16, <code>next lint</code> is removed.</p>
<p>As part of the removal, the <code>eslint</code> option in your Next config file is no longer needed and can be safely removed.</p>
<h2 id="examples">Examples</h2>
<h3 id="specifying-a-root-directory-within-a-monorepo">Specifying a root directory within a monorepo</h3>
<p>If you're using <code>@next/eslint-plugin-next</code> in a project where Next.js isn't installed in your root directory (such as a monorepo), you can tell <code>@next/eslint-plugin-next</code> where to find your Next.js application using the <code>settings</code> property in your <code>eslint.config.mjs</code>:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig } from 'eslint/config'
import eslintNextPlugin from '@next/eslint-plugin-next'

const eslintConfig = defineConfig([
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      '@next/next': eslintNextPlugin,
    },
    settings: {
      next: {
        rootDir: 'packages/my-app/',
      },
    },
  },
])

export default eslintConfig</code></pre>
<p><code>rootDir</code> can be a path (relative or absolute), a glob (i.e. <code>"packages/*/"</code>), or an array of paths and/or globs.</p>
<h3 id="disabling-rules">Disabling rules</h3>
<p>If you would like to modify or disable any rules provided by the supported plugins (<code>react</code>, <code>react-hooks</code>, <code>next</code>), you can directly change them using the <code>rules</code> property in your <code>eslint.config.mjs</code>:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      '@next/next/no-page-custom-font': 'off',
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<h3 id="with-core-web-vitals">With Core Web Vitals</h3>
<p>Enable the <code>eslint-config-next/core-web-vitals</code> configuration in your ESLint config.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<p><code>eslint-config-next/core-web-vitals</code> upgrades certain lint rules in <code>@next/eslint-plugin-next</code> from warnings to errors to help improve your <a href="https://web.dev/vitals/">Core Web Vitals</a> metrics.</p>
<blockquote>
<p>The <code>eslint-config-next/core-web-vitals</code> configuration is automatically included for new applications built with <a href="#/docs/app/api-reference/cli/create-next-app">Create Next App</a>.</p>
</blockquote>
<h3 id="with-typescript">With TypeScript</h3>
<p>In addition to the Next.js ESLint rules, <code>create-next-app --typescript</code> will also add TypeScript-specific lint rules with <code>eslint-config-next/typescript</code> to your config:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<p>Those rules are based on <a href="https://typescript-eslint.io/linting/configs#recommended"><code>plugin:@typescript-eslint/recommended</code></a>.
See <a href="https://typescript-eslint.io/linting/configs">typescript-eslint &gt; Configs</a> for more details.</p>
<h4 id="with-typescript-7">With TypeScript 7</h4>
<p>When using TypeScript 7, <code>eslint-config-next</code> still needs the TypeScript 6 compiler API for <code>typescript-eslint</code>. Installing TypeScript 7 directly as <code>typescript</code> causes ESLint configuration loading to fail.</p>
<p>With npm, use these aliases in your <code>package.json</code> and run <code>npm install</code>:</p>
<pre data-lang='json title="package.json"'><code>{
  "devDependencies": {
    "@typescript/native": "npm:typescript@7.0.2",
    "typescript": "npm:@typescript/typescript6@6.0.2"
  }
}</code></pre>
<p>This provides the TypeScript 6 API to linting tools while <code>tsc</code> runs TypeScript 7. The <code>tsc6</code> command runs TypeScript 6.</p>
<p>See Microsoft's <a href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0">side-by-side setup instructions</a> and the <a href="https://github.com/typescript-eslint/typescript-eslint/issues/10940">typescript-eslint tracking issue</a> for native TypeScript 7 support.</p>
<h3 id="with-prettier">With Prettier</h3>
<p>ESLint also contains code formatting rules, which can conflict with your existing <a href="https://prettier.io/">Prettier</a> setup. We recommend including <a href="https://github.com/prettier/eslint-config-prettier">eslint-config-prettier</a> in your ESLint config to make ESLint and Prettier work together.</p>
<p>First, install the dependency:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D eslint-config-prettier</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i -D eslint-config-prettier</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add --dev eslint-config-prettier</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -d eslint-config-prettier</code></pre>
<p>Then, add <code>prettier</code> to your existing ESLint config:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-config-prettier/flat'

const eslintConfig = defineConfig([
  ...nextVitals,
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig</code></pre>
<h3 id="running-lint-on-staged-files">Running lint on staged files</h3>
<p>If you would like to use ESLint with <a href="https://github.com/okonet/lint-staged">lint-staged</a> to run the linter on staged git files, add the following to the <code>.lintstagedrc.js</code> file in the root of your project:</p>
<pre data-lang='js title=".lintstagedrc.js"'><code>const path = require('path')

const buildEslintCommand = (filenames) =&gt;
  \`eslint --fix \${filenames
    .map((f) =&gt; \`"\${path.relative(process.cwd(), f)}"\`)
    .join(' ')}\`

module.exports = {
  '*.{js,jsx,ts,tsx}': [buildEslintCommand],
}</code></pre>
<h2 id="migrating-existing-config">Migrating existing config</h2>
<p>If you already have ESLint configured in your application, there are two approaches to integrate Next.js linting rules, depending on your setup.</p>
<h4 id="using-the-plugin-directly">Using the plugin directly</h4>
<p>Use <code>@next/eslint-plugin-next</code> directly if you have any of the following already configured:</p>
<ul>
<li>Conflicting plugins installed separately or through another config (such as <code>airbnb</code> or <code>react-app</code>):<ul>
<li><code>react</code></li>
<li><code>react-hooks</code></li>
<li><code>jsx-a11y</code></li>
<li><code>import</code></li>
</ul>
</li>
<li>Custom <code>parserOptions</code> different from Next.js defaults (only if you have <a href="#/docs/pages/guides/babel">customized your Babel configuration</a>)</li>
<li><code>eslint-plugin-import</code> with custom Node.js and/or TypeScript <a href="https://github.com/benmosher/eslint-plugin-import#resolvers">resolvers</a></li>
</ul>
<p>In these cases, use <code>@next/eslint-plugin-next</code> directly to avoid conflicts:</p>
<p>First, install the plugin:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D @next/eslint-plugin-next</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i -D @next/eslint-plugin-next</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add --dev @next/eslint-plugin-next</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -d @next/eslint-plugin-next</code></pre>
<p>Then add it to your ESLint config:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig } from 'eslint/config'
import nextPlugin from '@next/eslint-plugin-next'

const eslintConfig = defineConfig([
  // Your other configurations...
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      '@next/next': nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
    },
  },
])

export default eslintConfig</code></pre>
<p>This approach eliminates the risk of collisions or errors that can occur when the same plugins or parsers are imported across multiple configurations.</p>
<h4 id="adding-to-existing-config">Adding to existing config</h4>
<p>If you're adding Next.js to an existing ESLint setup, spread the Next.js config into your array:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import nextConfig from 'eslint-config-next/core-web-vitals'
// Your other config imports...

const eslintConfig = [
  // Your other configurations...
  ...nextConfig,
]

export default eslintConfig</code></pre>
<p>When you spread <code>...nextConfig</code>, you're adding multiple config objects that include file patterns, plugins, rules, ignores, and parser settings. ESLint applies configs in order, so later rules can override earlier ones for matching files.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This approach works well for straightforward setups. If you have a complex existing config with specific file patterns or plugin configurations that conflict, consider using the plugin directly (as shown above) for more granular control.</p>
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
<td><code>eslint-config-next</code> added ESLint 10 compatibility, including support for default React version detection.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>next lint</code> and the <code>eslint</code> next.config.js option were removed in favor of the ESLint CLI. A <a href="#/docs/app/guides/upgrading/codemods#migrate-from-next-lint-to-eslint-cli">codemod</a> is available to help you migrate.</td>
</tr>
</tbody></table>
`
})
