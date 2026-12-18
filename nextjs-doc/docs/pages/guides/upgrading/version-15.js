registerDocument("/docs/pages/guides/upgrading/version-15", {
  ko: `<h2 id="upgrading-from-14-to-15">14에서 15까지의 업그레이드</h2>
<p>Next.js 버전 15에 업데이트하려면 <code>upgrade</code> codemod를 사용할 수 있습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary upgrade latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary upgrade latest</code></pre>
<p>수동으로 수행하려면 최신 Next &amp; React 버전을 설치해야 합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>피어 의존성 경고를 볼 경우, <code>react</code> 및 <code>react-dom</code>를 제안한 버전으로 업데이트하거나 <code>--force</code> 또는 <code>--legacy-peer-deps</code> 플래그를 사용하여 경고를 무시해야 합니다. 이 두 번 필요 없습니다. Next.js 15 및 React 19는 안정됩니다.</li>
</ul>
</blockquote>
<h2 id="react-19">React 19</h2>
<ul>
<li><p>페이지 라우터는 React 18과 React 19,를 모두 지원하므로 <code>react</code> 및 <code>react-dom</code>를 19로 업그레이드하면 선택 사항이 있습니다.</p>
</li>
<li><p><code>useFormState</code>은 <code>useActionState</code>로 대체되었습니다. <code>useFormState</code> Hook은 React 19,에서 여전히 사용할 수 있지만, deprecated 이고 미래의 릴리스에서 제거됩니다. <code>useActionState</code>는 <code>pending</code> 국가를 직접 읽는 것과 같은 추가 특성을 추천하고 포함합니다. <a href="https://react.dev/reference/react/useActionState">더 알아보기</a></p>
</li>
<li><p><code>useFormStatus</code>은 이제 <code>data</code>, <code>method</code>, <code>action</code>과 같은 추가 키를 포함합니다. React 19,를 사용하지 않는 경우 <code>pending</code> 키만 사용할 수 있습니다. 자세히 알아보기. <a href="https://react.dev/reference/react-dom/hooks/useFormStatus">↗ 더 알아보기</a></p>
</li>
<li><p>React 19 업그레이드 가이드에서 더 많은 것을 읽으십시오. <a href="https://react.dev/blog/2024/04/25/react-19-upgrade-guide">↗ React 19 upgrade guide</a></p>
</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>TypeScript를 사용한다면, 최신 버전으로 <code>@types/react</code> 및 <code>@types/react-dom</code>를 업그레이드하십시오.</p>
</blockquote>
<h2 id="nextfont"><code>next/font</code></h2>
<p>@<a href="#/docs/app/api-reference/components/font">next/font</a> 패키지는 내장 <code>next/font</code>의 호의에서 제거되었습니다. 코드는 안전하고 자동으로 가져오기을 변경할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#built-in-next-font">↗ codemod is available</a></p>
<pre data-lang='js title="app/layout.js"'><code>// Before
import { Inter } from '@next/font/google'

// After
import { Inter } from 'next/font/google'</code></pre>
<h2 id="bundlepagesrouterdependencies">bundlePagesRouterDependencies</h2>
<p><code>experimental.bundlePagesExternals</code>은 이제 안정적이고 <code>bundlePagesRouterDependencies</code>로 이름을 변경합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    bundlePagesExternals: true,
  },

  // After
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<h2 id="serverexternalpackages">serverExternalPackages</h2>
<p><code>experimental.serverComponentsExternalPackages</code>은 이제 안정적이고 <code>serverExternalPackages</code>로 이름을 변경합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    serverComponentsExternalPackages: ['package-name'],
  },

  // After
  serverExternalPackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<h2 id="speed-insights">Speed Insights</h2>
<p>Speed Insights의 자동 계측은 Next.js 15에서 제거되었습니다.</p>
<p>Speed Insights를 계속 사용하려면 <a href="https://vercel.com/docs/speed-insights/quickstart">Vercel Speed Insights Quickstart</a> 가이드를 따르십시오.</p>
<h2 id="nextrequest-geolocation"><code>NextRequest</code> 위치</h2>
<p><code>NextRequest</code>의 지오 및 IP 속성은 호스팅 제공 업체에 의해 이러한 값으로 제거되었습니다. 이 마이그레이션을 자동화 할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#150">↗ codemod</a></p>
<p>Vercel을 사용한다면, 대신 <a href="https://vercel.com/docs/functions/functions-api-reference/vercel-functions-package">@vercel/functions</a>에서 <code>geolocation</code> 및 <code>ipAddress</code> 함수를 사용할 수 있습니다.</p>
<pre data-lang='ts title="middleware.ts"'><code>import { geolocation } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { city } = geolocation(request)

  // ...
}</code></pre>
<pre data-lang='ts title="middleware.ts"'><code>import { ipAddress } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const ip = ipAddress(request)

  // ...
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="installation-fails-after-upgrading-to-react-19">설치는 React 19로 업그레이드 한 후 실패</h3>
<ul>
<li>다른 패키지의 동료 종속성 리젝트 React 19, 역동적 반응, 반응-dom, 그들의 유형, 그리고 <code>react-is</code> (현재) 이전 버전으로, 대상 Next.js 버전과 라우터가 지원됩니다.</li>
<li><code>package.json</code> 또는 <code>pnpm-workspace.yaml</code>의 업그레이드에 의해 추가된 React 유형의 과도 또는 해상도를 복원하거나 제거하십시오.</li>
<li>설치가 업그레이드 명령을 중단하면 <code>--skip-react-upgrade</code>과 동일한 정확한 대상을 복원하여 수리된 종속을 보존합니다. Next.js가 이미 대상을 일치하면 종속성을 설치하고 개인적으로 건너뛰는 코드 모듈을 실행합니다. 앱의 체크를 실행합니다.</li>
</ul>
<h3 id="installation-fails-after-upgrading-to-eslint-9">설치는 ESLint 9에 격상한 후에 실패합니다</h3>
<ul>
<li>다른 패키지의 동료 종점이 ESLint 9를 거부하면 이전 lint 구성과 함께 <code>eslint</code>, <code>eslint-config-next</code> 및 <code>@next/eslint-plugin-next</code> (현재)의 이전 호환 버전을 복원합니다.</li>
<li>설치가 업그레이드 명령을 중단하면 <code>--skip-eslint-upgrade</code>과 동일한 정확한 대상을 복원하여 수리된 의존도를 보존합니다. Next.js가 이미 대상을 일치하면 종속성을 설치하고 개인적으로 건너뛰는 코드 모듈을 실행합니다. 필요한 모든 lint 마이그레이션을 수동으로 완료하면 앱의 lint 체크를 실행합니다.</li>
</ul>
<h2 id="review-migration-checklist">검토 마이그레이션 체크리스트</h2>
<p>앱과 관련된 변경 사항을 적용한 후, 이 작업을 완료하기 전에 이러한 작업 항목을 검토하십시오.</p>
<ul>
<li>React 의존도와 유형은 앱의 라우터에 대한 React 19 요구사항을 충족합니다.</li>
<li><code>@next/font</code> 대신 <code>next/font</code>을 가져 오기.</li>
<li><code>bundlePagesExternals</code> 및 <code>serverComponentsExternalPackages</code> 설정을 기존하는 것은 패키지 구성을 보존하면서 문서화된 안정적인 이름을 사용합니다.</li>
<li><code>NextRequest</code> <code>geo</code> 및 <code>ip</code> 소비자는 실제 호스팅 공급자에 적합한 소스를 사용합니다.</li>
<li>자동 속도 Insights 계측에 의존하는 앱은 여전히 필요할 경우 명시적 통합이 있습니다.</li>
<li>앱의 지원된 체크 및 영향을 받던 실행 시간 행동 패스. 필요한 실패를 다시 시작하면 마이그레이션 불완전을 유지한다.</li>
</ul>
`,
  en: `<h2 id="upgrading-from-14-to-15">Upgrading from 14 to 15</h2>
<p>To update to Next.js version 15, you can use the <code>upgrade</code> codemod:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary upgrade latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary upgrade latest</code></pre>
<p>If you prefer to do it manually, ensure that you're installing the latest Next &amp; React versions:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If you see a peer dependencies warning, you may need to update <code>react</code> and <code>react-dom</code> to the suggested versions, or use the <code>--force</code> or <code>--legacy-peer-deps</code> flag to ignore the warning. This won't be necessary once both Next.js 15 and React 19 are stable.</li>
</ul>
</blockquote>
<h2 id="react-19">React 19</h2>
<ul>
<li><p>The Pages Router supports both React 18 and React 19, so upgrading <code>react</code> and <code>react-dom</code> to 19 is optional.</p>
</li>
<li><p><code>useFormState</code> has been replaced by <code>useActionState</code>. The <code>useFormState</code> hook is still available in React 19, but it is deprecated and will be removed in a future release. <code>useActionState</code> is recommended and includes additional properties like reading the <code>pending</code> state directly. <a href="https://react.dev/reference/react/useActionState">Learn more</a>.</p>
</li>
<li><p><code>useFormStatus</code> now includes additional keys like <code>data</code>, <code>method</code>, and <code>action</code>. If you are not using React 19, only the <code>pending</code> key is available. <a href="https://react.dev/reference/react-dom/hooks/useFormStatus">Learn more</a>.</p>
</li>
<li><p>Read more in the <a href="https://react.dev/blog/2024/04/25/react-19-upgrade-guide">React 19 upgrade guide</a>.</p>
</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their latest versions.</p>
</blockquote>
<h2 id="nextfont"><code>next/font</code></h2>
<p>The <code>@next/font</code> package has been removed in favor of the built-in <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a>. A <a href="#/docs/app/guides/upgrading/codemods#built-in-next-font">codemod is available</a> to safely and automatically rename your imports.</p>
<pre data-lang='js title="app/layout.js"'><code>// Before
import { Inter } from '@next/font/google'

// After
import { Inter } from 'next/font/google'</code></pre>
<h2 id="bundlepagesrouterdependencies">bundlePagesRouterDependencies</h2>
<p><code>experimental.bundlePagesExternals</code> is now stable and renamed to <code>bundlePagesRouterDependencies</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    bundlePagesExternals: true,
  },

  // After
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<h2 id="serverexternalpackages">serverExternalPackages</h2>
<p><code>experimental.serverComponentsExternalPackages</code> is now stable and renamed to <code>serverExternalPackages</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    serverComponentsExternalPackages: ['package-name'],
  },

  // After
  serverExternalPackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<h2 id="speed-insights">Speed Insights</h2>
<p>Auto instrumentation for Speed Insights was removed in Next.js 15.</p>
<p>To continue using Speed Insights, follow the <a href="https://vercel.com/docs/speed-insights/quickstart">Vercel Speed Insights Quickstart</a> guide.</p>
<h2 id="nextrequest-geolocation"><code>NextRequest</code> Geolocation</h2>
<p>The <code>geo</code> and <code>ip</code> properties on <code>NextRequest</code> have been removed as these values are provided by your hosting provider. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available to automate this migration.</p>
<p>If you are using Vercel, you can alternatively use the <code>geolocation</code> and <code>ipAddress</code> functions from <a href="https://vercel.com/docs/functions/functions-api-reference/vercel-functions-package"><code>@vercel/functions</code></a> instead:</p>
<pre data-lang='ts title="middleware.ts"'><code>import { geolocation } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { city } = geolocation(request)

  // ...
}</code></pre>
<pre data-lang='ts title="middleware.ts"'><code>import { ipAddress } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const ip = ipAddress(request)

  // ...
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="installation-fails-after-upgrading-to-react-19">Installation fails after upgrading to React 19</h3>
<ul>
<li><input disabled="" type="checkbox"/> If another package's peer dependencies reject React 19, revert <code>react</code>, <code>react-dom</code>, their types, and <code>react-is</code> (if present) to the previous versions, provided the target Next.js version and router support them.</li>
<li><input disabled="" type="checkbox"/> Restore or remove React type overrides or resolutions added by the upgrade in <code>package.json</code> or <code>pnpm-workspace.yaml</code>.</li>
<li><input disabled="" type="checkbox"/> If installation interrupted the upgrade command, retry the same exact target with <code>--skip-react-upgrade</code> to preserve the repaired dependencies. If Next.js already matches the target, install dependencies and run any skipped codemods individually. Run the app's checks.</li>
</ul>
<h3 id="installation-fails-after-upgrading-to-eslint-9">Installation fails after upgrading to ESLint 9</h3>
<ul>
<li><input disabled="" type="checkbox"/> If another package's peer dependencies reject ESLint 9, restore the previous compatible versions of <code>eslint</code>, <code>eslint-config-next</code>, and <code>@next/eslint-plugin-next</code> (if present), along with the previous lint configuration.</li>
<li><input disabled="" type="checkbox"/> If installation interrupted the upgrade command, retry the same exact target with <code>--skip-eslint-upgrade</code> to preserve the repaired dependency. If Next.js already matches the target, install dependencies and run any skipped codemods individually. Complete any required lint migration manually, then run the app's lint checks.</li>
</ul>
<h2 id="review-migration-checklist">Review migration checklist</h2>
<p>After applying the changes relevant to your app, review these action items before
you consider the migration complete:</p>
<ul>
<li><input disabled="" type="checkbox"/> React dependencies and types meet the React 19 requirements for the app's router.</li>
<li><input disabled="" type="checkbox"/> Font imports use <code>next/font</code> instead of <code>@next/font</code>.</li>
<li><input disabled="" type="checkbox"/> Existing <code>bundlePagesExternals</code> and <code>serverComponentsExternalPackages</code> settings use their documented stable names while preserving package configuration.</li>
<li><input disabled="" type="checkbox"/> <code>NextRequest</code> <code>geo</code> and <code>ip</code> consumers use an appropriate source for the actual hosting provider.</li>
<li><input disabled="" type="checkbox"/> Apps that relied on automatic Speed Insights instrumentation have an explicit integration if they still need it.</li>
<li><input disabled="" type="checkbox"/> The app's supported checks and affected runtime behavior pass. Remaining required failures keep the migration incomplete.</li>
</ul>
`
})
