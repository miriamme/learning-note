registerDocument("/docs/app/guides/testing/cypress", {
  ko: `<p><a href="https://www.cypress.io/">Cypress</a>는 End-to-End (E2E) 및 Component Testing에 사용되는 테스트 런너입니다. 이 페이지는 Next.js로 Cypress를 설정하고 첫 번째 테스트를 작성하는 방법을 보여줍니다.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<ul>
<li>13.6.3 이하의 Cypress 버전은 <code>moduleResolution:"bundler"</code>과 TypeScript 버전 5을 지원하지 않습니다. 그러나이 문제는 Cypress 버전 13.6.3 이상에서 해결되었습니다. <a href="https://docs.cypress.io/guides/references/changelog#13-6-3">cypress v13.6.3</a> <a href="https://github.com/cypress-io/cypress/issues/27731">↗ TypeScript version 5</a></li>
</ul>
</blockquote>
<h2 id="quickstart">Quickstart</h2>
<p><code>create-next-app</code>을 사용하여 a-cypress 예제를 사용하여 빠르게 시작할 수 있습니다. <a href="https://github.com/vercel/next.js/tree/canary/examples/with-cypress">↗ with-cypress example</a></p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-cypress with-cypress-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-cypress with-cypress-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-cypress with-cypress-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-cypress with-cypress-app</code></pre>
<h2 id="manual-setup">수동 설정</h2>
<p>수동으로 Cypress를 설정하려면, dev 의존성으로 <code>cypress</code>을 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D cypress</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D cypress</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D cypress</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D cypress</code></pre>
<p>Cypress <code>open</code> 명령을 <code>package.json</code> 스크립트 필드에 추가하십시오.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "cypress:open": "cypress open"
  }
}</code></pre>
<p>Cypress 테스트 스위트를 열려면 처음으로 Cypress를 실행하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm cypress:open</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run cypress:open</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn cypress:open</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run cypress:open</code></pre>
<p>E2E 테스트 및/또는 컴포넌트 테스트를 구성하도록 선택할 수 있습니다. 이 옵션 중 하나를 선택하면 <code>cypress.config.js</code> 파일과 <code>cypress</code> 폴더를 프로젝트에서 자동으로 생성합니다.</p>
<h2 id="creating-your-first-cypress-e2e-test">첫 번째 Cypress E2E 테스트 만들기</h2>
<p><code>cypress.config</code> 파일을 다음 구성을 보장합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="cypress.config.ts"'><code>import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {},
  },
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="cypress.config.js"'><code>const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {},
  },
})</code></pre>
<p>그런 다음 두 개의 새로운 Next.js 파일을 만듭니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;About&lt;/h1&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>당신의 탐색을 확인하기 위해 테스트 추가는 올바르게 작동:</p>
<pre data-lang='js title="cypress/e2e/app.cy.js"'><code>describe('Navigation', () =&gt; {
  it('should navigate to the about page', () =&gt; {
    // Start from the index page
    cy.visit('http://localhost:3000/')

    // Find a link with an href attribute containing "about" and click it
    cy.get('a[href*="about"]').click()

    // The new url should include "/about"
    cy.url().should('include', '/about')

    // The new page should contain an h1 with "About"
    cy.get('h1').filter(':visible').contains('About')
  })
})</code></pre>
<h3 id="testing-routes-preserved-by-cache-components">Cache 부품에 의해 보존 된 테스트 경로</h3>
<p>Cache 컴포넌트로, 이전 페이지는 클라이언트 측 탐색 후 DOM에 숨겨져 있습니다. <code>cy.get()</code>과 같은 쿼리는 여전히 그 요소를 일치 할 수 있습니다. <a href="https://docs.cypress.io/api/commands/filter#Filter-to-visible-elements-with-the-visible-selector">.filter(':visible')</a>를 사용하여 상호 작용하거나 계산하기 전에 일치를 축소하십시오. 더 자세한 내용은 테스트 보존 UI를 참조하십시오. <a href="#/docs/app/guides/preserving-ui-state#testing">↗ Testing preserved UI</a></p>
<h3 id="running-e2e-tests">E2E 시험 실행</h3>
<p>Cypress는 사용자의 애플리케이션을 탐색하는 데 가장 적합합니다. 다음을 필요로합니다.js 서버가 실행되도록합니다. 우리는 더 긴밀하게 호환되는 생산 코드에 대한 테스트를 실행하는 것이 좋습니다. 애플리케이션이 행동하는 방법을.</p>
<p><code>npm run build &amp;&amp; npm run start</code>을 실행하여 다음을 빌드하십시오.js 애플리케이션을 실행하고, 다른 터미널 창에서 <code>npm run cypress:open</code>을 실행하여 Cypress를 시작하고 E2E 테스트 스위트를 실행하십시오.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>cy.visit("http://localhost:3000/")</code> 대신 <code>cy.visit("http://localhost:3000/")</code> <code>cypress.config.js</code> 설정파일에 cy.localhost:3000' 를 추가하여 사용할 수 있습니다.</li>
<li>대체로, Cypress와 함께 Next.js 생산 서버를 실행하기 위해 <a href="https://www.npmjs.com/package/start-server-and-test">start-server-and-test</a> 패키지를 설치할 수 있습니다. 설치 후 <code>"test": "start-server-and-test start http://localhost:3000 cypress"</code>를 <code>package.json</code> 스크립트 필드에 추가합니다. 새로운 변경 후 애플리케이션을 다시 구축하십시오.</li>
</ul>
</blockquote>
<h2 id="creating-your-first-cypress-component-test">첫 번째 Cypress 컴포넌트 테스트 만들기</h2>
<p>컴포넌트 테스트 빌드 및 전체 애플리케이션을 묶지 않고 특정 컴포넌트를 마운트하거나 서버를 시작합니다.</p>
<p>Cypress 앱에서 컴포넌트 테스트를 선택하면 다음을 선택하십시오. 프론트 엔드 프레임워크로 다음. <code>cypress/component</code> 폴더는 프로젝트에서 생성되며 <code>cypress.config.js</code> 파일은 컴포넌트 테스트를 활성화하도록 업데이트됩니다.</p>
<p><code>cypress.config</code> 파일을 다음 구성을 보장합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="cypress.config.ts"'><code>import { defineConfig } from 'cypress'

export default defineConfig({
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },
  },
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="cypress.config.js"'><code>const { defineConfig } = require('cypress')

module.exports = defineConfig({
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },
  },
})</code></pre>
<p>이전 섹션에서 동일한 컴포넌트를 움직여, 유효성을 검증하는 테스트가 예상 출력을 렌더링하는 것을 추가하십시오.</p>
<pre data-lang='tsx title="cypress/component/about.cy.tsx"'><code>import Page from '../../app/page'

describe('&lt;Page /&gt;', () =&gt; {
  it('should render and display expected content', () =&gt; {
    // Mount the React component for the Home page
    cy.mount(&lt;Page /&gt;)

    // The new page should contain an h1 with "Home"
    cy.get('h1').contains('Home')

    // Validate that a link with the expected URL is present
    // Following the link is better suited to an E2E test
    cy.get('a[href="/about"]').should('be.visible')
  })
})</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Cypress는 현재 <code>async</code> Server Components에 대한 컴포넌트 테스트를 지원하지 않습니다. 우리는 E2E 테스트를 사용하는 것이 좋습니다.</li>
<li>컴포넌트 테스트가 Next.js 서버가 필요하지 않기 때문에, 서버에서 다시 사용할 수 있는 <code>&lt;Image /&gt;</code> 같은 기능이 작동되지 않을 수 있습니다.</li>
</ul>
</blockquote>
<h3 id="running-component-tests">Component Tests를 실행</h3>
<p>Cypress를 시작하고 Component Testing Suite를 실행하기 위해 터미널에서 <code>npm run cypress:open</code>을 실행하십시오.</p>
<h2 id="continuous-integration-ci">연속 통합 (CI)</h2>
<p>대화형 테스트 외에도, CI 환경에 더 잘 적응되는 <code>cypress run</code> 명령을 사용하여 Cypress를 완전히 실행할 수 있습니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    //...
    "e2e": "start-server-and-test dev http://localhost:3000 \\"cypress open --e2e\\"",
    "e2e:headless": "start-server-and-test dev http://localhost:3000 \\"cypress run --e2e\\"",
    "component": "cypress open --component",
    "component:headless": "cypress run --component"
  }
}</code></pre>
<p>Cypress 및 Continuous Integration에 대해 자세히 알아볼 수 있습니다.</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-cypress">Cypress 예제와 Next.js</a></li>
<li><a href="https://docs.cypress.io/guides/continuous-integration/introduction">Cypress Continuous Integration Docs</a></li>
<li><a href="https://on.cypress.io/github-actions">Cypress GitHub Actions Guide</a></li>
<li><a href="https://github.com/cypress-io/github-action">공식 Cypress GitHub Action</a></li>
<li><a href="https://discord.com/invite/cypress">Cypress Discord</a></li>
</ul>
`,
  en: `<p><a href="https://www.cypress.io/">Cypress</a> is a test runner used for <strong>End-to-End (E2E)</strong> and <strong>Component Testing</strong>. This page will show you how to set up Cypress with Next.js and write your first tests.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<ul>
<li>Cypress versions below 13.6.3 do not support <a href="https://github.com/cypress-io/cypress/issues/27731">TypeScript version 5</a> with <code>moduleResolution:"bundler"</code>. However, this issue has been resolved in Cypress version 13.6.3 and later. <a href="https://docs.cypress.io/guides/references/changelog#13-6-3">cypress v13.6.3</a></li>
</ul>
</blockquote>
<h2 id="quickstart">Quickstart</h2>
<p>You can use <code>create-next-app</code> with the <a href="https://github.com/vercel/next.js/tree/canary/examples/with-cypress">with-cypress example</a> to quickly get started.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-cypress with-cypress-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-cypress with-cypress-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-cypress with-cypress-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-cypress with-cypress-app</code></pre>
<h2 id="manual-setup">Manual setup</h2>
<p>To manually set up Cypress, install <code>cypress</code> as a dev dependency:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D cypress</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D cypress</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D cypress</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D cypress</code></pre>
<p>Add the Cypress <code>open</code> command to the <code>package.json</code> scripts field:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "cypress:open": "cypress open"
  }
}</code></pre>
<p>Run Cypress for the first time to open the Cypress testing suite:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm cypress:open</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run cypress:open</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn cypress:open</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run cypress:open</code></pre>
<p>You can choose to configure <strong>E2E Testing</strong> and/or <strong>Component Testing</strong>. Selecting any of these options will automatically create a <code>cypress.config.js</code> file and a <code>cypress</code> folder in your project.</p>
<h2 id="creating-your-first-cypress-e2e-test">Creating your first Cypress E2E test</h2>
<p>Ensure your <code>cypress.config</code> file has the following configuration:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="cypress.config.ts"'><code>import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {},
  },
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="cypress.config.js"'><code>const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {},
  },
})</code></pre>
<p>Then, create two new Next.js files:</p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;About&lt;/h1&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Add a test to check your navigation is working correctly:</p>
<pre data-lang='js title="cypress/e2e/app.cy.js"'><code>describe('Navigation', () =&gt; {
  it('should navigate to the about page', () =&gt; {
    // Start from the index page
    cy.visit('http://localhost:3000/')

    // Find a link with an href attribute containing "about" and click it
    cy.get('a[href*="about"]').click()

    // The new url should include "/about"
    cy.url().should('include', '/about')

    // The new page should contain an h1 with "About"
    cy.get('h1').filter(':visible').contains('About')
  })
})</code></pre>
<h3 id="testing-routes-preserved-by-cache-components">Testing routes preserved by Cache Components</h3>
<p>With Cache Components, previous pages remain hidden in the DOM after client-side navigation. Queries such as <code>cy.get()</code> can still match those elements. Use <a href="https://docs.cypress.io/api/commands/filter#Filter-to-visible-elements-with-the-visible-selector"><code>.filter(':visible')</code></a> to narrow the matches before interacting or asserting on their count. See <a href="#/docs/app/guides/preserving-ui-state#testing">Testing preserved UI</a> for more details.</p>
<h3 id="running-e2e-tests">Running E2E Tests</h3>
<p>Cypress will simulate a user navigating your application, this requires your Next.js server to be running. We recommend running your tests against your production code to more closely resemble how your application will behave.</p>
<p>Run <code>npm run build &amp;&amp; npm run start</code> to build your Next.js application, then run <code>npm run cypress:open</code> in another terminal window to start Cypress and run your E2E Testing suite.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>You can use <code>cy.visit("/")</code> instead of <code>cy.visit("http://localhost:3000/")</code> by adding <code>baseUrl: 'http://localhost:3000'</code> to the <code>cypress.config.js</code> configuration file.</li>
<li>Alternatively, you can install the <a href="https://www.npmjs.com/package/start-server-and-test"><code>start-server-and-test</code></a> package to run the Next.js production server in conjunction with Cypress. After installation, add <code>"test": "start-server-and-test start http://localhost:3000 cypress"</code> to your <code>package.json</code> scripts field. Remember to rebuild your application after new changes.</li>
</ul>
</blockquote>
<h2 id="creating-your-first-cypress-component-test">Creating your first Cypress component test</h2>
<p>Component tests build and mount a specific component without having to bundle your whole application or start a server.</p>
<p>Select <strong>Component Testing</strong> in the Cypress app, then select <strong>Next.js</strong> as your front-end framework. A <code>cypress/component</code> folder will be created in your project, and a <code>cypress.config.js</code> file will be updated to enable Component Testing.</p>
<p>Ensure your <code>cypress.config</code> file has the following configuration:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="cypress.config.ts"'><code>import { defineConfig } from 'cypress'

export default defineConfig({
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },
  },
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="cypress.config.js"'><code>const { defineConfig } = require('cypress')

module.exports = defineConfig({
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },
  },
})</code></pre>
<p>Assuming the same components from the previous section, add a test to validate a component is rendering the expected output:</p>
<pre data-lang='tsx title="cypress/component/about.cy.tsx"'><code>import Page from '../../app/page'

describe('&lt;Page /&gt;', () =&gt; {
  it('should render and display expected content', () =&gt; {
    // Mount the React component for the Home page
    cy.mount(&lt;Page /&gt;)

    // The new page should contain an h1 with "Home"
    cy.get('h1').contains('Home')

    // Validate that a link with the expected URL is present
    // Following the link is better suited to an E2E test
    cy.get('a[href="/about"]').should('be.visible')
  })
})</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Cypress currently doesn't support Component Testing for <code>async</code> Server Components. We recommend using E2E testing.</li>
<li>Since component tests do not require a Next.js server, features like <code>&lt;Image /&gt;</code> that rely on a server being available may not function out-of-the-box.</li>
</ul>
</blockquote>
<h3 id="running-component-tests">Running Component Tests</h3>
<p>Run <code>npm run cypress:open</code> in your terminal to start Cypress and run your Component Testing suite.</p>
<h2 id="continuous-integration-ci">Continuous Integration (CI)</h2>
<p>In addition to interactive testing, you can also run Cypress headlessly using the <code>cypress run</code> command, which is better suited for CI environments:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    //...
    "e2e": "start-server-and-test dev http://localhost:3000 \\"cypress open --e2e\\"",
    "e2e:headless": "start-server-and-test dev http://localhost:3000 \\"cypress run --e2e\\"",
    "component": "cypress open --component",
    "component:headless": "cypress run --component"
  }
}</code></pre>
<p>You can learn more about Cypress and Continuous Integration from these resources:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-cypress">Next.js with Cypress example</a></li>
<li><a href="https://docs.cypress.io/guides/continuous-integration/introduction">Cypress Continuous Integration Docs</a></li>
<li><a href="https://on.cypress.io/github-actions">Cypress GitHub Actions Guide</a></li>
<li><a href="https://github.com/cypress-io/github-action">Official Cypress GitHub Action</a></li>
<li><a href="https://discord.com/invite/cypress">Cypress Discord</a></li>
</ul>
`
})
