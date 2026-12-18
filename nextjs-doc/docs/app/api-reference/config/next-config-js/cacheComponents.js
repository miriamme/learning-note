registerDocument("/docs/app/api-reference/config/next-config-js/cacheComponents", {
  ko: `<p>Cache 컴포넌트는 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 지시어를 사용하여 컴포넌트와 함수 수준의 캐싱을 가능하게 합니다. Data fetching은 기본적으로 동적이며, 페이지, 컴포넌트 또는 함수 수준에서 캐시하는 것을 선택합니다. Next.js는 즉시 동적 콘텐츠 스트림을 준비 할 때 즉시 제공되는 정적 HTML 쉘을 미리 렌더링하여 단일 경로 내에서 정적 및 동적 콘텐츠를 믹싱합니다.</p>
<h2 id="usage">사용법</h2>
<p><code>cacheComponents</code> 플래그를 활성화하려면, <code>next.config.ts</code> 파일에서 <code>true</code>로 설정하면 부분의Prefetching과 함께: <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching</a></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p><code>partialPrefetching</code>을 명시적으로 설정하십시오. Cache 컴포넌트의 첫 번째 릴리스가 Partial Prefetching을 포함하지 않기 때문에 경고를 제거. Partial Prefetching의 앞에 Cache 성분을 채택한 앱을 마이그레이션하면서 <code>false</code>로 설정하십시오. 두 기능은 다음 주요 릴리스에서 모든 곳에서 사용할 수 있으며 옵션이 제거됩니다. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ migrating an app that adopted Cache Components before Partial Prefetching</a></p>
<blockquote>
<p>알아 두기</p>
<p>Cache 컴포넌트는 Node.js <code>runtime</code>을 필요로 하며 <code>runtime</code> 경로 설정이 지원되지 않습니다. <code>runtime = 'nodejs'</code> 및 deprecated <code>runtime = 'edge'</code>를 포함한 모든 <code>runtime</code> 내보내기을 제거하십시오. 다른 서버 측 JavaScript 런타임은 작동하지 않습니다. Cache 컴포넌트에 마이그레이션을 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">↗ runtime route segment config</a> <a href="#/docs/app/guides/migrating-to-cache-components#runtime--edge">↗ 캐시 컴포넌트로 이전</a></p>
</blockquote>
<p><code>cacheComponents</code>이 활성화되면 다음 캐시 함수와 구성을 사용할 수 있습니다.</p>
<ul>
<li><code>use cache</code> 지시어 <a href="#/docs/app/api-reference/directives/use-cache">↗ use cache directive</a></li>
<li>사용 캐시와 캐시 라이프 함수 <a href="#/docs/app/api-reference/config/next-config-js/cacheLife">↗ cacheLife function</a></li>
<li><code>cacheTag</code> 기능 <a href="#/docs/app/api-reference/functions/cacheTag">↗ cacheTag function</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>experimental.useCache</code> 또는 <code>experimental.dynamicIO</code>를 사용하는 경우 버전 16 업그레이드 가이드를 사용하여 마이그레이션하십시오. 경로 세그먼트 구성 및 기타 캐싱 패턴을 마이그레이션하려면 캐시 컴포넌트로 마이그레이션하십시오. <a href="#/docs/app/guides/upgrading/version-16#experimentaldynamicio-and-experimentalusecache">↗ Version 16 upgrade guide</a> <a href="#/docs/app/guides/migrating-to-cache-components">↗ 캐시 컴포넌트로 이전</a></p>
</blockquote>
<p>또한 <code>cacheComponents</code>은 App Router의 기본 동작으로 Partial Prerendering(PPR)을 구현합니다. <code>experimental.ppr</code> 구성 플래그와 <code>experimental_ppr</code> 경로 세그먼트 구성이 더 이상 필요하지 않으며 제거되었습니다. <a href="#/docs/app/glossary#partial-prerendering-ppr">↗ Partial Prerendering (PPR)</a></p>
<p>정적 쉘과 스트리밍이 어떻게 함께 맞는지 미리 알아보세요. <a href="#/docs/app/getting-started/caching#prerendering">↗ Prerendering</a></p>
<blockquote>
<p>알아 두기</p>
<p>Next.js 15에서 실험 PPR를 사용한다면, 마이그레이션시 버전 16 업그레이드 가이드의 <a href="#/docs/app/guides/upgrading/version-16#partial-prerendering-ppr">Partial Prerendering (PPR)</a> 섹션을 참조하십시오.</p>
</blockquote>
<h2 id="navigation-with-activity">Activity로 Navigation</h2>
<p><code>cacheComponents</code>이 활성화되면 Next.js는 React의 <a href="https://react.dev/reference/react/Activity">&lt;Activity&gt;</a> 컴포넌트를 사용하여 클라이언트 측 내비게이션 중에 컴포넌트를 보존합니다.</p>
<p>이전 루트를 사용하지 않고, Next.js는 <a href="https://react.dev/reference/react/Activity#activity">"hidden"</a>에 Activity Mode를 설정합니다. 이렇게 하면:</p>
<ul>
<li>Component state는 경로의 탐색를 할 때 보존됩니다.</li>
<li>다시 탐색 할 때, 이전 경로는 그것의 상태 intact로 다시 나타납니다</li>
<li>루트가 숨겨져있을 때의 효과는 깨끗하고 다시 만들 때</li>
</ul>
<p>이 행동은 UI state를 유지함으로써 탐색 경험을 향상 (입력, 또는 확장 섹션) 사용자가 경로 사이에 다시 돌아와 나타날 때.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 최근 몇 가지 경로 <code>"hidden"</code>을 방문하기 위해 heuristics를 사용하며, 이전 경로는 DOM에서 과도한 성장을 방지합니다.</p>
</blockquote>
<p>일부 UI 패턴은 컴포넌트가 부족하지 않고 장착되면 다르게 동작합니다. 드롭다운, 대화 상자 및 테스트와 같은 일반적인 패턴을 처리하기위한 사전 보호 UI 상태 가이드를 참조하십시오. <a href="#/docs/app/guides/preserving-ui-state">↗ Preserving UI state guide</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>(주)</th>
</tr>
</thead>
<tbody><tr>
<td>16.0.0</td>
<td><code>cacheComponents</code> 안정화 및 <code>experimental.cacheComponents</code>에서 최고 수준의 <code>cacheComponents</code> 옵션으로 이동. 이 플래그는 <code>ppr</code>, <code>useCache</code> 및 <code>dynamicIO</code> 플래그를 단일 통합 구성으로 제어합니다.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: 동적 경로의 하위 세트를 미리 정의하는 방법을 알아 보려면 나머지를 위해 App Shells를 봉사하고, 첫 번째 방문 후 업그레이드하십시오.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li>캐시를 사용: 원격: 원격 캐시를 사용하는 방법을 알아내기: 원격" persistent를 위한 지시, 원격 캐시 핸들러를 사용하여 공유 캐싱. <a href="#/docs/app/api-reference/directives/use-cache-remote">↗ 사용 캐시: 리모트</a></li>
</ul>
`,
  en: `<p>Cache Components enables component and function-level caching using the <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> directive. Data fetching is dynamic by default, and you choose what to cache at the page, component, or function level. Next.js prerenders a static HTML shell that is served immediately while dynamic content streams in when ready, letting you mix static and dynamic content within a single route.</p>
<h2 id="usage">Usage</h2>
<p>To enable the <code>cacheComponents</code> flag, set it to <code>true</code> in your <code>next.config.ts</code> file, together with <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>Set <code>partialPrefetching</code> explicitly. Leaving it unset logs a warning, because the first release of Cache Components did not include Partial Prefetching. Set it to <code>false</code> only while <a href="#/docs/app/guides/adopting-partial-prefetching">migrating an app that adopted Cache Components before Partial Prefetching</a>. Both features will be enabled everywhere in the next major release, and the options will be removed.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Cache Components requires the Node.js runtime and does not support the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime"><code>runtime</code> route segment config</a>. Remove any <code>runtime</code> export, including <code>runtime = 'nodejs'</code> and the deprecated <code>runtime = 'edge'</code>. Other server-side JavaScript runtimes are not guaranteed to work. See <a href="#/docs/app/guides/migrating-to-cache-components#runtime--edge">Migrating to Cache Components</a>.</p>
</blockquote>
<p>When <code>cacheComponents</code> is enabled, you can use the following cache functions and configurations:</p>
<ul>
<li>The <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code> directive</a></li>
<li>The <a href="#/docs/app/api-reference/config/next-config-js/cacheLife"><code>cacheLife</code> function</a> with <code>use cache</code></li>
<li>The <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code> function</a></li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you used <code>experimental.useCache</code> or <code>experimental.dynamicIO</code>, migrate using the <a href="#/docs/app/guides/upgrading/version-16#experimentaldynamicio-and-experimentalusecache">Version 16 upgrade guide</a>. To migrate route segment configs and other caching patterns, see <a href="#/docs/app/guides/migrating-to-cache-components">Migrating to Cache Components</a>.</p>
</blockquote>
<p>Additionally, <code>cacheComponents</code> implements <strong><a href="#/docs/app/glossary#partial-prerendering-ppr">Partial Prerendering (PPR)</a></strong> as the default behavior in the App Router. This means the <code>experimental.ppr</code> configuration flag and the <code>experimental_ppr</code> route segment configuration are no longer necessary and have been removed.</p>
<p>Read <a href="#/docs/app/getting-started/caching#prerendering">Prerendering</a> for how the static shell and streaming fit together.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you used experimental PPR in Next.js 15, refer to the <a href="#/docs/app/guides/upgrading/version-16#partial-prerendering-ppr">Partial Prerendering (PPR)</a> section of the Version 16 upgrade guide when migrating.</p>
</blockquote>
<h2 id="navigation-with-activity">Navigation with Activity</h2>
<p>When <code>cacheComponents</code> is enabled, Next.js uses React's <a href="https://react.dev/reference/react/Activity"><code>&lt;Activity&gt;</code></a> component to preserve component state during client-side navigation.</p>
<p>Rather than unmounting the previous route when you navigate away, Next.js sets the Activity mode to <a href="https://react.dev/reference/react/Activity#activity"><code>"hidden"</code></a>. This means:</p>
<ul>
<li>Component state is preserved when navigating between routes</li>
<li>When you navigate back, the previous route reappears with its state intact</li>
<li>Effects are cleaned up when a route is hidden, and recreated when it becomes visible again</li>
</ul>
<p>This behavior improves the navigation experience by maintaining UI state (form inputs, or expanded sections) when users navigate back and forth between routes.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js uses heuristics to keep a few recently visited routes <code>"hidden"</code>, while older routes are removed from the DOM to prevent excessive growth.</p>
</blockquote>
<p>Some UI patterns behave differently when components stay mounted instead of unmounting. See the <a href="#/docs/app/guides/preserving-ui-state">Preserving UI state guide</a> for handling common patterns like dropdowns, dialogs, and testing.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Change</th>
</tr>
</thead>
<tbody><tr>
<td>16.0.0</td>
<td><code>cacheComponents</code> stabilized and moved from <code>experimental.cacheComponents</code> to the top-level <code>cacheComponents</code> option. This flag controls the <code>ppr</code>, <code>useCache</code>, and <code>dynamicIO</code> flags as a single, unified configuration.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: Learn how to prerender a subset of dynamic routes, serve App Shells for the rest, and upgrade them after the first visit.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>: Learn how to use the "use cache: remote" directive for persistent, shared caching using remote cache handlers.</li>
</ul>
`
})
