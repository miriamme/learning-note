registerDocument("/docs/app/guides/testing/playwright", {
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
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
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
<h3 id="testing-routes-preserved-by-cache-components">Cache 부품에 의해 보존 된 테스트 경로</h3>
<p>Cache 컴포넌트로, 이전 페이지는 클라이언트 측 탐색 후 DOM에 숨겨져 있습니다. 테스트 위치는 두 눈에 보이는 숨겨진 경로에 요소와 일치 할 수 있습니다. 가시성-aware 로케이터를 사용합니다. 예제 및 위치 행동에 대한 테스트 보존 UI를 참조하십시오. <a href="#/docs/app/guides/preserving-ui-state#testing">↗ Testing preserved UI</a></p>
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
<h2 id="testing-instant-navigations">시험 즉시 항법</h2>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>를 사용 하는 경우, 즉시() <code>@next/playwright</code>에서 도움자는, 당신은 탐색 후 즉시 볼 수 있는 것을 주장, 어떤 동적 콘텐츠 스트림에. 도우미는 실험.</p>
<blockquote>
<p>알아 두기</p>
<p>콜백은 동일한 UI를 테스트하여 <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">Navigation Inspector</a>의 탐색에 일시 중지를 검사할 수 있습니다. 콜백이 끝나면 <code>instant()</code>은 재사용을 해제하고 이력서를 클릭하고 있습니다.</p>
</blockquote>
<h3 id="installing-the-helper">도움자 설치</h3>
<p>Playwright 체크를 실행하는 패키지에 대한 돕기를 추가하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D @next/playwright</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D @next/playwright</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D @next/playwright</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D @next/playwright</code></pre>
<p>Cache 컴포넌트가 활성화되어 추가 구성 없이 <code>next dev</code>의 돕기를 사용할 수 있습니다. <code>next build</code> 및 <code>next start</code>의 경우 <a href="#/docs/app/guides/testing/playwright#production-builds">생산 빌드</a>에서 표시된 테스트 API를 활성화합니다.</p>
<p><code>playwright</code> 또는 <code>playwright-core</code>에서 독립 스크립트에서 <code>instant()</code>로 <code>Page</code>을 통과할 수 있습니다. <code>@playwright/test</code> 런너는 선택 사항입니다.</p>
<h3 id="initial-page-loads">초기 페이지로드</h3>
<p>초기 페이지로드 또는 재로드에서 <code>instant()</code>은 동적 서버 콘텐츠가 일시적으로 일시적으로 쉘을 테스트 할 수 있습니다.</p>
<pre data-lang='ts highlight={5-15} title="e2e/initial-load.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('shows the initial shell', async ({ page, baseURL }) =&gt; {
  await instant(
    page,
    async () =&gt; {
      await page.goto('/dashboard')
      await expect(
        page.getByRole('heading', { name: 'Dashboard' })
      ).toBeVisible()
    },
    { baseURL }
  )
})</code></pre>
<p>Pass Playwright의 구성 된 <code>baseURL</code> 그래서 돕는 페이지의 앞에 일시 중지를 설정할 수 있습니다.goto(). 콜백 내부, 정적 내용과 선적 상태에 assert. 즉시() 반환 후 동적 콘텐츠는 스트림을 할 수 있으며 완료된 페이지에 assert 할 수 있습니다.</p>
<h3 id="client-navigations">Client 항법</h3>
<p>클라이언트 네비게이션에서 <code>instant()</code>은 대상의 사전 예시 UI를 테스트할 수 있습니다. 콜백 내부의 링크를 클릭:</p>
<pre data-lang='ts highlight={7-11} title="e2e/navigation.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('shows the dashboard shell', async ({ page }) =&gt; {
  await page.goto('/')

  await instant(page, async () =&gt; {
    await page.getByRole('link', { name: 'Dashboard' }).click()
    await page.waitForURL((url) =&gt; url.pathname === '/dashboard')
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
  })
})</code></pre>
<p>prefetched UI는 링크의 prefetch 구성에 따라 초기 정적 쉘보다 더 많은 것을 포함 할 수 있습니다. 모든 페이지의 내용이 캐시되거나 미리 표시되면 콜백 내부 전체 페이지에 저장 할 수 있습니다. <code>instant()</code>가 반환한 후 남은 동적 콘텐츠를 확인합니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ prefetch configuration</a></p>
<p>UI를 넣기 전에 대상 URL을 기다립니다. 그렇지 않으면, 공유 선택자는 탐색 완료 전에 소스 페이지를 일치 할 수 있습니다. 목적지가 동적 콘텐츠가 일시적으로 나타나지 않는 경우, URL이 대기 시간 및 테스트 실패합니다.</p>
<p>Cache 컴포넌트는 DOM에 숨겨진 이전 페이지를 보존 할 수 있습니다. <code>getByRole</code>을 사용하여 기본으로 숨겨진 요소를 제외하거나 <code>.filter({ visible: true })</code>로 다른 위치자를 필터링합니다. 보존 된 UI를 참조하십시오. <a href="#/docs/app/guides/preserving-ui-state#testing">↗ Testing preserved UI</a></p>
<h3 id="production-builds">생산 빌드</h3>
<p>테스트 API는 Cache 컴포넌트 <code>next dev</code>에서 자동으로 사용할 수 있습니다. 생산 빌드를 테스트하려면 테스트 서버에서만 <a href="#/docs/app/api-reference/config/next-config-js/exposeTestingApiInProductionBuild">experimental.exposeTestingApiInProductionBuild</a>를 활성화하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={3,8} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const exposeTestingApi = process.env.EXPOSE_TESTING_API === '1'

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    exposeTestingApiInProductionBuild: exposeTestingApi,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,7} title="next.config.js"'><code>const exposeTestingApi = process.env.EXPOSE_TESTING_API === '1'

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  experimental: {
    exposeTestingApiInProductionBuild: exposeTestingApi,
  },
}

module.exports = nextConfig</code></pre>
<p>테스트 서버를 구축하고 시작할 때 <code>EXPOSE_TESTING_API=1</code>을 설정합니다.</p>
<pre data-lang='bash title="Terminal"'><code>EXPOSE_TESTING_API=1 pnpm build
EXPOSE_TESTING_API=1 pnpm start</code></pre>
<p>이 옵션을 사용 중지에 대한 사용자의 배치.</p>
<h3 id="parameters">매개변수</h3>
<pre data-lang="ts"><code>function instant&lt;T&gt;(
  page: Page,
  callback: () =&gt; Promise&lt;T&gt;,
  options?: { baseURL?: string }
): Promise&lt;T&gt;</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>page</code></td>
<td>Playwright 페이지는 탐색 및 검사합니다.</td>
</tr>
<tr>
<td><code>callback</code></td>
<td>네비게이션 작업과 assertions를 포함하는 async 기능. 동적 서버 콘텐츠는 완료 될 때까지 일시 중지됩니다.</td>
</tr>
<tr>
<td><code>options.baseURL</code></td>
<td>응용 URL. 첫 페이지로드 전에 필요합니다. 페이지가로드되면 <code>page.url()</code>에 기본값이 표시됩니다.</td>
</tr>
</tbody></table>
<p>반환 약속은 콜백의 결과와 함께 해결하거나 오류로 거부합니다. 돕는 쉼표가 실패했을 때 콜백이 종료되면 일시 중지를 방출합니다.</p>
<h3 id="request-interception-in-development">개발에서 요청 인터네트</h3>
<p>Playwright는 <a href="https://playwright.dev/docs/api/class-page#page-route">page.route()</a> 또는 <a href="https://playwright.dev/docs/api/class-browsercontext#browser-context-route">browserContext.route()</a>로 네트워크 요청을 가로 질러줍니다. 예를 들어, 테스트는 로드 상태를 검사하거나 오류를 반환하여 페이지가 실패한 요청을 처리하는 방법을 볼 수 있습니다.</p>
<p>핸들러가 브라우저의 HTTP 캐시를 비활성화하면 요청 일치가 없을 경우에도. Chromium는 <code>Cache-Control: no-cache</code>을 요청에 보냅니다. 초기 페이지로드를 포함하여. <code>next dev</code>가 헤더를 받으면 서버 캐시를 우회하고 해당 요청의 즉각적인 탐색 유효성을 건너 뛸 수 있습니다. 시험은 항법 구획이 보고 없이 통과할 수 있습니다. <a href="https://nextjs.org/docs/messages/cache-bypass-in-dev">↗ bypasses server caches</a> <a href="https://nextjs.org/docs/messages/instant-navigation-validation">↗ Instant Navigation validation</a></p>
<ul>
<li>내비게이션 동안 로딩 상태를 확인하려면, 페이지로드를 포장하거나 요청을 지연시키는 대신 <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a>에서 링크를 클릭하십시오. 콜백 내부의 로딩 UI에 대한 지원은 콜백 반환 후 완성된 페이지를 확인합니다. Instant Navigation 가이드는 온갖 항법을 보여줍니다. <a href="#/docs/app/guides/instant-navigation#prevent-regressions-with-e2e-tests">↗ Instant Navigation guide</a></li>
<li>실패한 요청을 시뮬레이션하려면 경로 핸들러를 유지하십시오. 동일한 페이지로 탐색을 검증하려면 인터네트없이 신선한 브라우저 컨텍스트에서 열립니다. 경로 블록이면 브라우저 또는 <code>next dev</code> 터미널이 차단되는 것을 보여줍니다. <a href="#/docs/app/guides/instant-navigation#fixing-a-navigation-that-blocks">↗ what blocked it</a></li>
</ul>
<h3 id="limitations">제한</h3>
<ul>
<li>경로를 정적 쉘이 없다면 <code>instant()</code>은 표시할 수 없으며 Next.js는 일시 중지를 해제합니다. <code>next dev</code>의 <code>instant()</code> 바깥쪽을 열고 차단한 것을 볼 수 있습니다. 블록을 제거하십시오. <a href="#/docs/app/guides/instant-navigation#fixing-a-navigation-that-blocks">↗ 블록을 차단하는 탐색</a></li>
<li>이 테스트는 동적 서버 콘텐츠가 도착하기 전에 열악한 캐시와 체크를 가정합니다. 그들은 추운 캐시 로딩 시간 또는 prefetch 대기 시간을 측정하지 않습니다.</li>
<li>일시 중지는 브라우저 상황에 적용됩니다. 동일한 컨텍스트에서 나 동시 <code>instant()</code> 호출은 오류를 발생시킵니다. 동시 테스트를 위한 별도의 컨텍스트를 사용하십시오.</li>
<li>일시 중지는 역동적 서버 콘텐츠를 다시 보유하지만 하이드레이션가 계속됩니다. assertions가 실행될 때 콘텐츠가 이미 볼 수 없다는 것을 클라이언트 컴포넌트.</li>
<li>일시 중지는 호스트 이름에 따라 쿠키를 사용합니다. 포트가 아닌 다른 애플리케이션을 사용하여 다른 브라우저 컨텍스트에서 같은 호스트 이름에 사용하지 마십시오.</li>
</ul>
<h3 id="search-parameter-updates">Search-parameter 업데이트</h3>
<p>검색 매개 변수만 변경하면 기존 페이지 업데이트. 미리 표시되지 않은 데이터에 업데이트가 중단되면 React는 이전 콘텐츠가 떨어지는 것을 보여주는 대신 볼 수 있습니다.</p>
<p><code>instant()</code>은 콜백 마감까지 데이터를 보유합니다. 콜백 내부의 업데이트 URL 또는 콘텐츠에 대한 대기는 정규 탐색이 작동 할 때에도 시간이 지남에 따라 할 수 있습니다. 콘텐츠 유지가 의도한 경험이라면, 피드백을 테스트하고 일시 중지없이 완료된 업데이트가 됩니다. 검색 매개 변수 업데이트는 이미 사용할 수 있는 내용이 언제 즉시 될 수 있습니다. <a href="#/docs/app/guides/interactive-apps#step-3-filter-with-pending-feedback">↗ pending feedback</a></p>
<p>즉시 탐색을 테스트하는 방법에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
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
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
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
<h3 id="testing-routes-preserved-by-cache-components">Testing routes preserved by Cache Components</h3>
<p>With Cache Components, previous pages remain hidden in the DOM after client-side navigation. Test locators can match elements in both visible and hidden routes. Use visibility-aware locators. See <a href="#/docs/app/guides/preserving-ui-state#testing">Testing preserved UI</a> for examples and locator behavior.</p>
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
<h2 id="testing-instant-navigations">Testing instant navigations</h2>
<p>If you're using <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, the <code>instant()</code> helper from <code>@next/playwright</code> lets you assert what is visible immediately after a navigation, before any dynamic content streams in. The helper is experimental.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The callback tests the same UI you can inspect with <strong>Pause on navigations</strong> in the <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">Navigation Inspector</a>. When the callback finishes, <code>instant()</code> releases the pause, like clicking <strong>Resume</strong>.</p>
</blockquote>
<h3 id="installing-the-helper">Installing the helper</h3>
<p>Add the helper to the package that runs your Playwright checks:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D @next/playwright</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D @next/playwright</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D @next/playwright</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D @next/playwright</code></pre>
<p>With Cache Components enabled, you can use the helper in <code>next dev</code> without additional configuration. For <code>next build</code> and <code>next start</code>, enable the testing API as shown in <a href="#/docs/app/guides/testing/playwright#production-builds">Production builds</a>.</p>
<p>You can also pass a <code>Page</code> from <code>playwright</code> or <code>playwright-core</code> to <code>instant()</code> in a standalone script. The <code>@playwright/test</code> runner is optional.</p>
<h3 id="initial-page-loads">Initial page loads</h3>
<p>On an initial page load or reload, <code>instant()</code> lets you test the route's static shell while dynamic server content remains paused:</p>
<pre data-lang='ts highlight={5-15} title="e2e/initial-load.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('shows the initial shell', async ({ page, baseURL }) =&gt; {
  await instant(
    page,
    async () =&gt; {
      await page.goto('/dashboard')
      await expect(
        page.getByRole('heading', { name: 'Dashboard' })
      ).toBeVisible()
    },
    { baseURL }
  )
})</code></pre>
<p>Pass Playwright's configured <code>baseURL</code> so the helper can set up the pause before <code>page.goto()</code>. Inside the callback, assert on the static content and loading states. After <code>instant()</code> returns, dynamic content can stream in and you can assert on the completed page.</p>
<h3 id="client-navigations">Client navigations</h3>
<p>On a client navigation, <code>instant()</code> lets you test the destination's prefetched UI. Click a link inside the callback:</p>
<pre data-lang='ts highlight={7-11} title="e2e/navigation.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('shows the dashboard shell', async ({ page }) =&gt; {
  await page.goto('/')

  await instant(page, async () =&gt; {
    await page.getByRole('link', { name: 'Dashboard' }).click()
    await page.waitForURL((url) =&gt; url.pathname === '/dashboard')
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
  })
})</code></pre>
<p>The prefetched UI can contain more than the initial static shell, depending on the link's <a href="#/docs/app/guides/optimizing-prefetching">prefetch configuration</a>. If all the page's content is cached or prefetched, you can assert on the whole page inside the callback. Check any remaining dynamic content after <code>instant()</code> returns.</p>
<p>Wait for the destination URL before asserting on its UI. Otherwise, a shared selector could match the source page before the navigation completes. If the destination cannot appear while dynamic content is paused, the URL wait times out and the test fails.</p>
<p>Cache Components can preserve previous pages hidden in the DOM. Use <code>getByRole</code>, which excludes hidden elements by default, or filter other locators with <code>.filter({ visible: true })</code>. See <a href="#/docs/app/guides/preserving-ui-state#testing">Testing preserved UI</a>.</p>
<h3 id="production-builds">Production builds</h3>
<p>The testing API is available automatically in <code>next dev</code> with Cache Components. To test a production build, enable <a href="#/docs/app/api-reference/config/next-config-js/exposeTestingApiInProductionBuild"><code>experimental.exposeTestingApiInProductionBuild</code></a> only for the test server:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={3,8} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const exposeTestingApi = process.env.EXPOSE_TESTING_API === '1'

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    exposeTestingApiInProductionBuild: exposeTestingApi,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,7} title="next.config.js"'><code>const exposeTestingApi = process.env.EXPOSE_TESTING_API === '1'

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  experimental: {
    exposeTestingApiInProductionBuild: exposeTestingApi,
  },
}

module.exports = nextConfig</code></pre>
<p>Set <code>EXPOSE_TESTING_API=1</code> when you build and start the test server.</p>
<pre data-lang='bash title="Terminal"'><code>EXPOSE_TESTING_API=1 pnpm build
EXPOSE_TESTING_API=1 pnpm start</code></pre>
<p>Keep this option disabled on user-facing production deployments.</p>
<h3 id="parameters">Parameters</h3>
<pre data-lang="ts"><code>function instant&lt;T&gt;(
  page: Page,
  callback: () =&gt; Promise&lt;T&gt;,
  options?: { baseURL?: string }
): Promise&lt;T&gt;</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>page</code></td>
<td>The Playwright page to navigate and inspect.</td>
</tr>
<tr>
<td><code>callback</code></td>
<td>An async function containing navigation actions and assertions. Dynamic server content stays paused until it finishes.</td>
</tr>
<tr>
<td><code>options.baseURL</code></td>
<td>The application URL. Required before the first page load. Defaults to <code>page.url()</code> once a page has loaded.</td>
</tr>
</tbody></table>
<p>The returned promise resolves with the callback's result or rejects with its error. The helper releases the pause when the callback finishes, including when an assertion fails.</p>
<h3 id="request-interception-in-development">Request interception in development</h3>
<p>Playwright lets you intercept network requests with <a href="https://playwright.dev/docs/api/class-page#page-route"><code>page.route()</code></a> or <a href="https://playwright.dev/docs/api/class-browsercontext#browser-context-route"><code>browserContext.route()</code></a>. For example, a test can delay a response to inspect a loading state or return an error to see how the page handles a failed request.</p>
<p>Registering either handler disables the browser's HTTP cache, even if no request matches. Chromium then sends <code>Cache-Control: no-cache</code> on requests, including the initial page load. When <code>next dev</code> receives that header, it <a href="https://nextjs.org/docs/messages/cache-bypass-in-dev">bypasses server caches</a> and skips <a href="https://nextjs.org/docs/messages/instant-navigation-validation">Instant Navigation validation</a> for that request. A test can pass without reporting that the navigation blocks.</p>
<ul>
<li><strong>To check a loading state during navigation</strong>, wrap the page load or link click in <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> instead of delaying a request. Assert on the loading UI inside the callback, then check the finished page after the callback returns. The <a href="#/docs/app/guides/instant-navigation#prevent-regressions-with-e2e-tests">Instant Navigation guide</a> shows both kinds of navigation.</li>
<li><strong>To simulate a failed request</strong>, keep the route handler. To validate navigation to the same page, open it in a fresh browser context without interception. If the route blocks, the browser or the <code>next dev</code> terminal shows <a href="#/docs/app/guides/instant-navigation#fixing-a-navigation-that-blocks">what blocked it</a>.</li>
</ul>
<h3 id="limitations">Limitations</h3>
<ul>
<li>If a route has no static shell, <code>instant()</code> cannot display it and Next.js releases the pause. Open the route outside <code>instant()</code> in <code>next dev</code> to see what blocked it. See <a href="#/docs/app/guides/instant-navigation#fixing-a-navigation-that-blocks">Fixing a navigation that blocks</a>.</li>
<li>These tests assume a warm cache and check which UI can render before dynamic server content arrives. They do not measure cold-cache loading time or prefetch latency.</li>
<li>The pause applies to the browser context. Nested or concurrent <code>instant()</code> calls in the same context throw an error. Use separate contexts for concurrent tests.</li>
<li>The pause holds back dynamic server content but allows hydration to continue. Client Components that do not need that content may already be visible when assertions run.</li>
<li>The pause uses a cookie scoped to the hostname, not the port. Avoid using it across different applications on the same hostname in one browser context.</li>
</ul>
<h3 id="search-parameter-updates">Search-parameter updates</h3>
<p>Changing only search parameters updates the existing page. If the update suspends on data that was not prefetched, React can keep the previous content visible instead of showing a fallback.</p>
<p><code>instant()</code> holds that data until the callback finishes. Waiting for the updated URL or content inside the callback can therefore time out even when ordinary navigation works. If retaining content is the intended experience, test <a href="#/docs/app/guides/interactive-apps#step-3-filter-with-pending-feedback">pending feedback</a> and the completed update without the pause. A search-parameter update can still be instant when the content it needs is already available.</p>
<p>Learn more about testing instant navigations.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
</ul>
`
})
