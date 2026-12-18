registerDocument("/docs/app/guides/testing/vitest", {
  ko: `<p>테스트 라이브러리는 Unit Testing에 자주 사용됩니다. 이 가이드는 Next.js로 가장 높은 테스트를 설정하고 첫 번째 테스트를 작성하는 방법을 보여줍니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>async</code> Server 컴포넌트는 React 생태계에 새로운 기능이므로, Vitest는 현재 지원하지 않습니다. 비동기 서버 및 클라이언트 컴포넌트에 대한 단위 테스트를 실행할 수 있지만, <code>async</code> 컴포넌트에 대한 E2E 테스트를 사용하는 것이 좋습니다.</p>
</blockquote>
<h2 id="quickstart">Quickstart</h2>
<p>다음으로 <code>create-next-app</code>을 사용할 수 있습니다.js와 함께 시작하려면 다음을 활성화하십시오. <a href="https://github.com/vercel/next.js/tree/canary/examples/with-vitest">↗ with-vitest</a></p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-vitest with-vitest-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-vitest with-vitest-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-vitest with-vitest-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-vitest with-vitest-app</code></pre>
<h2 id="manual-setup">수동 설정</h2>
<p>Vitest 5 및 jsdom 31은 다음보다 새로운 Node.js 버전을 요구합니다. Node.js 24.15 이상에서 Node.js 24 릴리스 라인에서 설정에 대한. 다른 Node.js 버전을 사용한다면, Vitest 설치 요구 사항 및 jsdom 요구 사항을 사용하여 호환되는 의존성 버전을 선택하십시오. <a href="#/docs/app/getting-started/installation#system-requirements">↗ Next.js minimum</a> <a href="https://vitest.dev/guide/">↗ Vitest installation requirements</a> <a href="https://github.com/jsdom/jsdom#basic-usage">↗ jsdom requirements</a></p>
<p>TypeScript 프로젝트의 경우, 아래 명령어는 <code>@types/node@24</code>를 설치하여 실행시간과 Vitest 5's 피어 의존성을 만족시킵니다. 이것은 생성한 프로젝트에서 <code>@types/node@20</code> 의존성을 대체합니다. Node.js를 혼자 업그레이드하지 않습니다 이러한 유형 정의를 업데이트하지 않습니다.</p>
<p>수동으로 Vitest를 설정하려면 <code>vitest</code> 및 dev 의존성으로 다음 패키지를 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code># Using TypeScript
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code># Using TypeScript
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code># Using TypeScript
yarn add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
yarn add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code># Using TypeScript
bun add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
bun add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p>프로젝트의 루트에 <code>vitest.config.mts|js</code> 파일을 만들고 다음 옵션을 추가하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="vitest.config.mts"'><code>import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: 'jsdom',
  },
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="vitest.config.js"'><code>import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
})</code></pre>
<p>Vitest 구성에 대한 자세한 내용은 <a href="https://vitest.dev/config/#configuration">Vitest Configuration</a> docs를 참조하시기 바랍니다.</p>
<p>그런 다음 <code>test</code> 스크립트를 <code>package.json</code>로 추가하십시오.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "vitest"
  }
}</code></pre>
<p><code>npm run test</code>을 실행하면 Vitest는 기본적으로 프로젝트의 변경을 볼 수 있습니다.</p>
<h2 id="creating-your-first-vitest-unit-test">첫 번째 시험 단위 테스트 만들기</h2>
<p><code>&lt;Page /&gt;</code> 컴포넌트가 성공적으로 헤드링을 렌더링하는 경우, 테스트 생성을 통해 모든 작업을 확인:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="__tests__/page.test.tsx"'><code>import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

test('Page', () =&gt; {
  render(&lt;Page /&gt;)
  expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeDefined()
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx title="__tests__/page.test.jsx"'><code>import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

test('Page', () =&gt; {
  render(&lt;Page /&gt;)
  expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeDefined()
})</code></pre>
<blockquote>
<p>알아 두기</p>
<p>위의 예는 일반적인 <code>__tests__</code> 컨벤션을 사용하지만, 테스트 파일도 <code>app</code> 라우터 내부에 배치 할 수 있습니다.</p>
</blockquote>
<p>Vitest의 jsdom 설정은 App Router 네비게이션 실행 시간을 실행하지 않습니다. <code>useLinkStatus</code>를 사용하는 <code>onNavigate</code> 논리 또는 UI를 테스트하기 위해 명시된 모조를 사용합니다. 네비게이션과 보류 상태를 확인하려면 다음을 실행하는 Playwright E2E 테스트를 사용하십시오. <a href="#/docs/app/guides/testing/playwright#creating-your-first-playwright-e2e-test">↗ Playwright E2E tests</a></p>
<h2 id="running-your-tests">테스트 실행</h2>
<p>그런 다음, 테스트 실행을 위해 다음 명령을 실행하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm test</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run test</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn test</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run test</code></pre>
<h2 id="additional-resources">추가 리소스</h2>
<p>이 리소스를 찾을 수 있습니다.</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-vitest">Vitest 예제와 Next.js</a></li>
<li><a href="https://vitest.dev/guide/">Vitest Docs</a></li>
<li><a href="https://testing-library.com/docs/react-testing-library/intro/">React Testing Library Docs</a></li>
</ul>
`,
  en: `<p>Vitest and React Testing Library are frequently used together for <strong>Unit Testing</strong>. This guide will show you how to set up Vitest with Next.js and write your first tests.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Since <code>async</code> Server Components are new to the React ecosystem, Vitest currently does not support them. While you can still run <strong>unit tests</strong> for synchronous Server and Client Components, we recommend using <strong>E2E tests</strong> for <code>async</code> components.</p>
</blockquote>
<h2 id="quickstart">Quickstart</h2>
<p>You can use <code>create-next-app</code> with the Next.js <a href="https://github.com/vercel/next.js/tree/canary/examples/with-vitest">with-vitest</a> example to quickly get started:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-vitest with-vitest-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-vitest with-vitest-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-vitest with-vitest-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-vitest with-vitest-app</code></pre>
<h2 id="manual-setup">Manual Setup</h2>
<p>Vitest 5 and jsdom 31 require a newer Node.js version than the <a href="#/docs/app/getting-started/installation#system-requirements">Next.js minimum</a>. Use Node.js 24.15 or later in the Node.js 24 release line for the setup below. If you use another Node.js version, choose compatible dependency versions using the <a href="https://vitest.dev/guide/">Vitest installation requirements</a> and <a href="https://github.com/jsdom/jsdom#basic-usage">jsdom requirements</a>.</p>
<p>For TypeScript projects, the commands below also install <code>@types/node@24</code> to match this runtime and satisfy Vitest 5's peer dependency. This replaces the <code>@types/node@20</code> dependency in projects generated by <code>create-next-app</code>. Upgrading Node.js alone does not update these type definitions.</p>
<p>To manually set up Vitest, install <code>vitest</code> and the following packages as dev dependencies:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code># Using TypeScript
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code># Using TypeScript
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code># Using TypeScript
yarn add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
yarn add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code># Using TypeScript
bun add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
# Using JavaScript
bun add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom</code></pre>
<p>Create a <code>vitest.config.mts|js</code> file in the root of your project, and add the following options:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="vitest.config.mts"'><code>import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: 'jsdom',
  },
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="vitest.config.js"'><code>import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
})</code></pre>
<p>For more information on configuring Vitest, please refer to the <a href="https://vitest.dev/config/#configuration">Vitest Configuration</a> docs.</p>
<p>Then, add a <code>test</code> script to your <code>package.json</code>:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "vitest"
  }
}</code></pre>
<p>When you run <code>npm run test</code>, Vitest will <strong>watch</strong> for changes in your project by default.</p>
<h2 id="creating-your-first-vitest-unit-test">Creating your first Vitest Unit Test</h2>
<p>Check that everything is working by creating a test to check if the <code>&lt;Page /&gt;</code> component successfully renders a heading:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="__tests__/page.test.tsx"'><code>import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

test('Page', () =&gt; {
  render(&lt;Page /&gt;)
  expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeDefined()
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx title="__tests__/page.test.jsx"'><code>import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

test('Page', () =&gt; {
  render(&lt;Page /&gt;)
  expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeDefined()
})</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The example above uses the common <code>__tests__</code> convention, but test files can also be colocated inside the <code>app</code> router.</p>
</blockquote>
<p>Vitest's jsdom setup does not run the App Router navigation runtime. Use explicit mocks to test your own <code>onNavigate</code> logic or UI that uses <code>useLinkStatus</code>. To verify navigation and pending state, use <a href="#/docs/app/guides/testing/playwright#creating-your-first-playwright-e2e-test">Playwright E2E tests</a> against a running Next.js application.</p>
<h2 id="running-your-tests">Running your tests</h2>
<p>Then, run the following command to run your tests:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm test</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run test</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn test</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run test</code></pre>
<h2 id="additional-resources">Additional Resources</h2>
<p>You may find these resources helpful:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-vitest">Next.js with Vitest example</a></li>
<li><a href="https://vitest.dev/guide/">Vitest Docs</a></li>
<li><a href="https://testing-library.com/docs/react-testing-library/intro/">React Testing Library Docs</a></li>
</ul>
`
})
