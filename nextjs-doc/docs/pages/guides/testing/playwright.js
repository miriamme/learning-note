registerDocument("/docs/pages/guides/testing/playwright", {
  ko: `<p>Playwright는 단일 API를 사용하여 Chromium, Firefox 및 WebKit을 자동화 할 수 있는 테스트 프레임워크입니다. End-to-End (E2E) 테스트를 작성할 수 있습니다. 이 가이드는 Next.js와 Playwright를 설정하고 첫 번째 테스트를 작성하는 방법을 보여줍니다.</p>
<h2 id="quickstart">Quickstart</h2>
<p>시작을 가장 빠른 방법은 <code>create-next-app</code>을 with-playwright 예제로 사용합니다. 이것은 Playwright가 구성 된 Next.js 프로젝트가 완료됩니다. <a href="https://github.com/vercel/next.js/tree/canary/examples/with-playwright">↗ with-playwright example</a></p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-playwright with-playwright-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-playwright with-playwright-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-playwright with-playwright-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-playwright with-playwright-app</code></pre>
<h2 id="manual-setup">수동 설정</h2>
<p>Playwright를 설치하려면 다음 명령을 실행하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create playwright</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm init playwright</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create playwright</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create playwright</code></pre>
<p>이 프로젝트의 Playwright를 설정하고 <code>playwright.config.ts</code> 파일을 추가하는 것을 포함하여 일련의 프롬프트를 통해 이동합니다. 단계별 가이드에 대한 Playwright 설치 가이드를 참조하십시오. <a href="https://playwright.dev/docs/intro#installation">↗ Playwright installation guide</a></p>
<h2 id="creating-your-first-playwright-e2e-test">첫 번째 Playwright E2E 테스트 만들기</h2>
<p>두 가지 새로운 Next.js 페이지</p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="pages/about.tsx"'><code>import Link from 'next/link'

export default function About() {
  return (
    &lt;div&gt;
      &lt;h1&gt;About&lt;/h1&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>그런 다음, 당신의 탐색이 올바르게 작동한다는 것을 확인하는 테스트 추가 :</p>
<pre data-lang='ts title="tests/example.spec.ts"'><code>import { test, expect } from '@playwright/test'

test('should navigate to the about page', async ({ page }) =&gt; {
  // Start from the index page (the baseURL is set via the webServer in the playwright.config.ts)
  await page.goto('http://localhost:3000/')
  // Find an element with the text 'About' and click on it
  await page.getByRole('link', { name: 'About' }).click()
  // The new URL should be "/about" (baseURL is used there)
  await expect(page).toHaveURL('http://localhost:3000/about')
  // The new page should contain an h1 with "About"
  await expect(page.getByRole('heading', { level: 1 })).toContainText('About')
})</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>page.goto("http://localhost:3000/")</code> 대신 <code>page.goto("/")</code>을 사용할 수 있습니다. <a href="https://playwright.dev/docs/api/class-testoptions#test-options-base-url">"baseURL": "http://localhost:3000"</a>을 <code>playwright.config.ts</code> 구성 파일에 추가하면 됩니다. <a href="https://playwright.dev/docs/test-configuration">↗ configuration file</a></p>
</blockquote>
<h3 id="running-your-playwright-tests">Playwright 테스트 실행</h3>
<p>Playwright는 사용자를 3개의 브라우저를 사용하여 네비게이션을 시뮬레이션합니다: 크롬, 파이어 폭스 및 WebKit, 이것은 다음을 요구합니다.js 서버가 실행될 것입니다. 우리는 당신의 생산 코드를 더 밀접하게 닮은 것에 대한 테스트를 실행하는 것이 좋습니다. 애플리케이션이 행동하는 방법을.</p>
<p><code>npm run build</code>과 <code>npm run start</code>를 실행하면 Playwright 테스트를 실행하기 위해 다른 터미널 창에서 <code>npx playwright test</code>을 실행합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>또는 Playwright가 개발 서버를 시작하고 완전히 사용할 때까지 기다리는 <a href="https://playwright.dev/docs/test-webserver/">webServer</a> 기능을 사용할 수 있습니다.</p>
</blockquote>
<h4 id="testing-standalone-output">테스트 독립 출력</h4>
<p><code>output: 'standalone'</code>을 실행하고 <code>npm run build</code>을 실행하고 독립 폴더에 정적 자산을 복사합니다. 그런 다음 생성 된 서버를 테스트하기 위해 <code>npx playwright test</code>을 실행하십시오. <a href="#/docs/app/api-reference/config/next-config-js/output#running-standalone-output">↗ copy the static assets into the standalone folder</a></p>
<pre data-lang='ts title="playwright.config.ts"'><code>import { defineConfig } from '@playwright/test'

const baseURL = 'http://localhost:3000'

export default defineConfig({
  webServer: {
    command: 'node .next/standalone/server.js',
    env: { HOSTNAME: 'localhost', PORT: '3000' },
    url: baseURL,
  },
  use: { baseURL },
})</code></pre>
<h3 id="running-playwright-on-continuous-integration-ci">연속 통합 (CI)에서 Playwright 실행</h3>
<p>Playwright는 기본적으로 헤드리스 모드에서 테스트를 실행합니다. 모든 Playwright 의존성을 설치하려면 <code>npx playwright install-deps</code>을 실행하십시오. <a href="https://playwright.dev/docs/ci#running-headed">↗ headless mode</a></p>
<p>이 리소스에서 Playwright 및 Continuous Integration에 대해 더 알아볼 수 있습니다.</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-playwright">Playwright 예제와 함께 Next.js</a></li>
<li><a href="https://playwright.dev/docs/ci">CI 공급자에 Playwright</a></li>
<li><a href="https://discord.com/invite/playwright-807756831384403968">Playwright Discord</a></li>
</ul>
`,
  en: `<p>Playwright is a testing framework that lets you automate Chromium, Firefox, and WebKit with a single API. You can use it to write <strong>End-to-End (E2E)</strong> testing. This guide will show you how to set up Playwright with Next.js and write your first tests.</p>
<h2 id="quickstart">Quickstart</h2>
<p>The fastest way to get started is to use <code>create-next-app</code> with the <a href="https://github.com/vercel/next.js/tree/canary/examples/with-playwright">with-playwright example</a>. This will create a Next.js project complete with Playwright configured.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-playwright with-playwright-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-playwright with-playwright-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-playwright with-playwright-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-playwright with-playwright-app</code></pre>
<h2 id="manual-setup">Manual setup</h2>
<p>To install Playwright, run the following command:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create playwright</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm init playwright</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create playwright</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create playwright</code></pre>
<p>This will take you through a series of prompts to set up and configure Playwright for your project, including adding a <code>playwright.config.ts</code> file. Please refer to the <a href="https://playwright.dev/docs/intro#installation">Playwright installation guide</a> for the step-by-step guide.</p>
<h2 id="creating-your-first-playwright-e2e-test">Creating your first Playwright E2E test</h2>
<p>Create two new Next.js pages:</p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="pages/about.tsx"'><code>import Link from 'next/link'

export default function About() {
  return (
    &lt;div&gt;
      &lt;h1&gt;About&lt;/h1&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Then, add a test to verify that your navigation is working correctly:</p>
<pre data-lang='ts title="tests/example.spec.ts"'><code>import { test, expect } from '@playwright/test'

test('should navigate to the about page', async ({ page }) =&gt; {
  // Start from the index page (the baseURL is set via the webServer in the playwright.config.ts)
  await page.goto('http://localhost:3000/')
  // Find an element with the text 'About' and click on it
  await page.getByRole('link', { name: 'About' }).click()
  // The new URL should be "/about" (baseURL is used there)
  await expect(page).toHaveURL('http://localhost:3000/about')
  // The new page should contain an h1 with "About"
  await expect(page.getByRole('heading', { level: 1 })).toContainText('About')
})</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can use <code>page.goto("/")</code> instead of <code>page.goto("http://localhost:3000/")</code>, if you add <a href="https://playwright.dev/docs/api/class-testoptions#test-options-base-url"><code>"baseURL": "http://localhost:3000"</code></a> to the <code>playwright.config.ts</code> <a href="https://playwright.dev/docs/test-configuration">configuration file</a>.</p>
</blockquote>
<h3 id="running-your-playwright-tests">Running your Playwright tests</h3>
<p>Playwright will simulate a user navigating your application using three browsers: Chromium, Firefox and WebKit, this requires your Next.js server to be running. We recommend running your tests against your production code to more closely resemble how your application will behave.</p>
<p>Run <code>npm run build</code> and <code>npm run start</code>, then run <code>npx playwright test</code> in another terminal window to run the Playwright tests.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Alternatively, you can use the <a href="https://playwright.dev/docs/test-webserver/"><code>webServer</code></a> feature to let Playwright start the development server and wait until it's fully available.</p>
</blockquote>
<h4 id="testing-standalone-output">Testing standalone output</h4>
<p>With <code>output: 'standalone'</code>, run <code>npm run build</code> and <a href="#/docs/app/api-reference/config/next-config-js/output#running-standalone-output">copy the static assets into the standalone folder</a>. Then run <code>npx playwright test</code> with this configuration to test the generated server:</p>
<pre data-lang='ts title="playwright.config.ts"'><code>import { defineConfig } from '@playwright/test'

const baseURL = 'http://localhost:3000'

export default defineConfig({
  webServer: {
    command: 'node .next/standalone/server.js',
    env: { HOSTNAME: 'localhost', PORT: '3000' },
    url: baseURL,
  },
  use: { baseURL },
})</code></pre>
<h3 id="running-playwright-on-continuous-integration-ci">Running Playwright on Continuous Integration (CI)</h3>
<p>Playwright will by default run your tests in the <a href="https://playwright.dev/docs/ci#running-headed">headless mode</a>. To install all the Playwright dependencies, run <code>npx playwright install-deps</code>.</p>
<p>You can learn more about Playwright and Continuous Integration from these resources:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-playwright">Next.js with Playwright example</a></li>
<li><a href="https://playwright.dev/docs/ci">Playwright on your CI provider</a></li>
<li><a href="https://discord.com/invite/playwright-807756831384403968">Playwright Discord</a></li>
</ul>
`
})
