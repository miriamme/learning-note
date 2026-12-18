registerDocument("/docs/app/api-reference/config/next-config-js/exposeTestingApiInProductionBuild", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.exposeTestingApiInProductionBuild</code>을 사용하여 생산 빌드에서 즉시 탐색 테스트 API를 포함하십시오. <code>@next/playwright</code>의 <code>instant()</code> 헬퍼는이 API를 사용하여 요청 시간 컨텐츠를 일시적으로 일시적으로 일시 중지하고 UI의 최종 테스트 asserts를 즉시 사용할 수 있습니다. <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">↗ instant() helper from @next/playwright</a></p>
<p>전용 테스트 빌드에만 옵션을 사용:</p>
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
<p>서버는 <code>next.config</code>을 시작으로 재로드하므로 <code>next start</code>를 실행할 때 활성화된 옵션을 유지하십시오. 시작시 옵션이 비활성화되면 <code>instant()</code>는 초기 페이지로드가 요청 시간 콘텐츠를 렌더링하는 데 걸리며 일시적인 콘텐츠가 계속 일시적으로 전달됩니다.</p>
<p><code>next start</code>의 상태만 설정하면 기존 빌드에 테스트 API를 추가하지 않습니다.</p>
<h2 id="reference">레퍼런스</h2>
<table>
<thead>
<tr>
<th>값</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code> 또는 무인장</td>
<td>생산 빌드에서 테스트 API를 제외합니다. 이것은 기본값입니다.</td>
</tr>
<tr>
<td><code>true</code></td>
<td>생산 빌드에서 테스트 API를 포함합니다.</td>
</tr>
</tbody></table>
<p>옵션은 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>을 필요로 합니다. 개발 빌드는 Cache 컴포넌트가 활성화될 때 테스트 API를 자동으로 노출시킵니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 옵션을 사용할 수 없습니다 사용자 기반 생산 배포. 로컬 생산 빌드, 미리보기 배포, 또는 다른 환경에 대한 제한 end-to-end 테스트에 사용됩니다.</p>
</blockquote>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>experimental.exposeTestingApiInProductionBuild</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>검사 및 테스트 즉시 탐색을 수행하는 방법을 알아보세요.</p>
<ul>
<li>즉, 경로 세그먼트에 대한 즉각적인 내비게이션 검증을 구성합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">↗ instant</a></li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
<li><a href="#/docs/app/guides/testing/playwright">Playwright</a>: End-to-End (E2E) 테스트를 위해 Next.js와 Playwright를 설정하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>Use <code>experimental.exposeTestingApiInProductionBuild</code> to include the Instant Navigation testing API in a production build. The <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code> helper from <code>@next/playwright</code></a> uses this API to pause request-time content while an end-to-end test asserts on the UI available immediately.</p>
<p>Enable the option only for a dedicated test build:</p>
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
<p>The server reloads <code>next.config</code> at startup, so keep the option enabled when you run <code>next start</code>. If you disable the option at startup, <code>instant()</code> allows initial page loads to render request-time content while continuing to pause client navigations.</p>
<p>Setting the condition only for <code>next start</code> does not add the testing API to an existing build.</p>
<h2 id="reference">Reference</h2>
<table>
<thead>
<tr>
<th>Value</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code> or unset</td>
<td>Excludes the testing API from production builds. This is the default.</td>
</tr>
<tr>
<td><code>true</code></td>
<td>Includes the testing API in the production build.</td>
</tr>
</tbody></table>
<p>The option requires <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a>. Development builds expose the testing API automatically when Cache Components is enabled.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Do not enable this option for a user-facing production deployment. Restrict it to local production builds, preview deployments, or other environments used for end-to-end tests.</p>
</blockquote>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>experimental.exposeTestingApiInProductionBuild</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>Learn how to inspect and test instant navigation.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant</a>: Configure instant navigation validation for a route segment.</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
<li><a href="#/docs/app/guides/testing/playwright">Playwright</a>: Learn how to set up Playwright with Next.js for End-to-End (E2E) Testing.</li>
</ul>
`
})
