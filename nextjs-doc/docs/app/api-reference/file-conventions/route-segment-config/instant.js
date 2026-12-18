registerDocument("/docs/app/api-reference/file-conventions/route-segment-config/instant", {
  ko: `<p><code>instant</code> 경로 세그먼트 구성은 다음에.js가 이 세그먼트에 탐색이 <code>instant</code> UI를 생성 할 것인지 검증하는 방법을 제어합니다.</p>
<p>Next.js는 현재 페이지에 모든 인앱 링크에 대한 사전로드 탐색을 사용합니다. 그러나 클라이언트 측 데이터 fetching 또는 서버의 부분적으로 사전 렌더링 된 결과가 즉시 UI를 업데이트하지 않는 탐색으로 이어질 수 있습니다. 빠른 발기부전을 구축하는 데 도움이되는 <code>instant</code>은 다음을 알려줍니다.js는 구성 된 세그먼트를 통해 탐색에서 기대할 수 있습니다. 예를 들어, 이 세그먼트에 네비게이션이 외부 로드된 데이터에 대기하지 않고 즉시 렌더링하는 UI를 생성해야 합니다. <code>instant</code>이 될 것으로 예상되지 않은 네비게이션이 표시될 수 있습니다.</p>
<p>세그먼트가 즉시 UI를 기대하도록 구성되면 Next.js는 UI를 즉시 업데이트하여 탐색을 차단할 수 있는 애플리케이션에 있는 모든 코드를 표시합니다. 최종 업데이트 워크루를 위한 즉각적인 탐색 가이드를 참조하십시오. <a href="#/docs/app/guides/instant-navigation">↗ Instant Navigation guide</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>instant</code> 내보내기은 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>가 활성화될 때만 작동합니다.</li>
<li><code>instant</code>은 클라이언트 컴포넌트에서 사용할 수 없습니다. 오류를 발생시킵니다.</li>
<li>Next.js는 개발에서 prefetches를 수행하지 않습니다. 그래서 탐색은 생산에 관해서 즉시 느낄 수 없습니다. 유효성 검사는 <code>next start</code>에서 일어날 것, 사전 표를 활성화하는.</li>
</ul>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>export const instant = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const instant = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<p>내보내기은 받아들입니다:</p>
<ul>
<li><code>true</code>: 모든 레벨에서 검증된 세그먼트를 옵트는 글로벌(<a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#configuring-validation-defaults">Configuring validation defaults</a>)로 구성됩니다. 프레임워크 디폴트로, 검증은 개발과 표면 오류에서 dev 오버레이로 실행됩니다.</li>
<li><code>false</code>: 세그먼트를 밖으로 옵트 (<a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#disabling-instant">즉시 비활성화</a> 참조).</li>
<li>객체: 추가 옵션으로 Opts. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#level">level</a> 참조.</li>
</ul>
<h3 id="level"><code>level</code></h3>
<p>이 세그먼트에 대한 검증 실행을 실행하는 severity를 설정합니다.</p>
<pre data-lang='tsx title="page.tsx"'><code>export const instant = {
  level: 'warning',
}</code></pre>
<ul>
<li><code>'warning'</code>: 개발에서만 검증됩니다. 오류는 dev 오버레이에 나타납니다. 빌드는 비공식적입니다.</li>
</ul>
<p>빌드 기간 동안 유효성을 지원하는 검증 수준에서 지원됩니다. 실험적 검증 모드를 사용할 수 없으면 <code>"warning"</code>이 유효하므로 레벨을 지정할 필요가 없습니다.</p>
<p><code>level</code>이 omitted (또는 <code>instant = true</code>는 사용)일 때, 세그먼트는 <code>level</code>이 글로벌 설정된 경우, <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#configuring-validation-defaults">Configuring validation defaults</a>를 참조합니다.</p>
<h3 id="disabling-instant">즉시 비활성화</h3>
<p>레이아웃 또는 페이지에 <code>false</code>을 설정하면 이 세그먼트가 나타날 때 차단할 수 있음을 나타냅니다.</p>
<p>심층적인 페이지가 즉시 있어야 할 때 유용합니다. 조상은 할 수 없습니다. 예를 들어, 공유 레이아웃이 즉시로드 할 수 없지만이 레이아웃 아래에 페이지를 assert하려는 경우 즉시 탐색 할 수 있습니다. 공유 레이아웃이 <code>instant = false</code>이있는 동안 <code>instant = true</code>이있는 페이지를 보증 할 수 있습니다.</p>
<pre data-lang='tsx title="app/tabs/layout.tsx"'><code>export const instant = false</code></pre>
<pre data-lang='tsx title="app/tabs/[tab]/page.tsx"'><code>export const instant = true</code></pre>
<p>탭에 외부에서 Navigations는 레이아웃에서 차단할 수 있습니다. 탭 사이의 Navigations는 즉시 UI에 유효하게 됩니다.</p>
<p>레이아웃에 <code>instant = false</code> 설정은 모든 children 페이지에 대한 탐색 유효성을 비활성화하지 않습니다. 공유 레이아웃 아래에 페이지 사이 탐색은 여전히 유효하며, 페이지는 기본적으로 검증됩니다. children 페이지를 선택 하려면, 그 페이지에서 <code>instant = false</code>을 내보내기.</p>
<p><code>false</code>을 즉시 페이지의 조상에 추가할 필요가 없습니다. <code>instant = true</code>가 더 높은 것은 검증을 위해 후손자를 강제하지 않으며 조상이 구성되지 않는 것을 잘 남겨두지 않습니다. <code>false</code>에 도달하면 즉시 심층 페이지를 구성하고 조상을 통과하는 탐색을 면제해야 합니다.</p>
<p><code>instant = false</code>은 즉시 동작 검증을 제어합니다. 경로는 여전히 사전 렌더링 및 스트리밍을 사용합니다. 상태 코드를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
<h4 id="client-component-pages">Client Component 페이지</h4>
<p><code>instant</code> 내보내기은 클라이언트 컴포넌트 모듈에서 사용할 수 없습니다. <code>'use client'</code> 지시어를 가지고 있는 경우, <code>app/dashboard/dashboard.tsx</code>(또는 <code>dashboard.js</code>)과 같은 별도의 파일로 기존 컴포넌트을 이동하고, <code>'use client'</code> 파일을 유지한다. 그런 다음 <code>instant = false</code>를 내보내는 Server Component 페이지에서 렌더링하십시오. <a href="#/docs/app/api-reference/directives/use-client">↗ Client Component</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import Dashboard from './dashboard'

export const instant = false

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import Dashboard from './dashboard'

export const instant = false

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<p>페이지는 유효성 설정을 소유하고 <code>Dashboard</code>은 클라이언트 컴포넌트를 유지한다. <code>Dashboard</code>이 사용하는 모든 페이지 버퍼를 통해 전달한다.</p>
<h3 id="disabling-static-shell-validation">static 포탄 검증을 해제</h3>
<p>Cache 컴포넌트는 앱의 각 페이지가 미리 렌더링 시간에 비 빈번한 정적 쉘을 생산한다는 것을 검증합니다. 이 검증에서 경로를 선택하려면 루트의 트리의 가장 높은 <code>instant</code> 구성을 <code>false</code> - 나무에서 <code>false</code>가 더 높은 것은 정적 쉘 체크에 대한 <code>true</code>를 더 깊게 통해 우선합니다.</p>
<p>루트 레이아웃에 <code>false</code>을 설정은 전체 애플리케이션에 대한 정적 쉘 검증을 비활성화합니다. <code>false</code>을 가능한 한 낮게 배치하십시오. 선택하려는 루트를 다루기 위해 필요하므로 앱의 나머지는 유효성을 유지하십시오.</p>
<h2 id="how-validation-works">유효성 검사가 어떻게 작동했는지</h2>
<p><code>instant</code>는 경로에 있는 모든 공유 배치 경계에 유효한 방아쇠를 칩니다. 유효성은 발달 (페이지 짐 및 HMR 갱신에) 및 dev 과감한 과감한에 있는 표면 과실 도중 실행됩니다.</p>
<p>각 오류는 네비게이션을 차단할 컴포넌트를 식별합니다. 수정은 <code>use cache</code>로 데이터를 캐시하거나 <code>&lt;Suspense&gt;</code> 경계에 감싸는 것입니다.</p>
<h2 id="how-instant-differs-from-ensurestatic"><code>instant</code>이 <code>ensureStatic</code>와 다릅니다.</h2>
<p><code>instant</code>는 탐색이 UI를 즉시 보여줍니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">ensureStatic</a>는 각 요청에 대해 렌더링 대신 정적 인 서버 렌더링 출력을 요구합니다. 경로를 완전히 정적 할 수 있으며 여전히 브라우저의 클라이언트 컴포넌트가 데이터를로드 할 때 탐색을 차단합니다.</p>
<h2 id="configuring-validation-defaults">유효성 검사</h2>
<p>기본적으로 (<code>validationLevel: 'warning'</code>), Cache 컴포넌트 앱은 개발의 모든 페이지와 기본 세그먼트를 검증합니다. <code>experimental.instantInsights.validationLevel</code> 구성은 <code>instant</code>을 통해 명시적으로 선택된 세그먼트에 대한 유효성을 제한하기 위해이 동작을 조정합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    instantInsights: {
      validationLevel: 'warning',
    },
  },
}</code></pre>
<p>지원된 레벨</p>
<ul>
<li><code>'warning'</code> (framework default): 모든 페이지와 기본 세그먼트는 경고 수준 (dev only)에 불허하게 검증됩니다.</li>
<li><code>'manual-warning'</code>: 명시된 <code>instant</code>를 가진 세그먼트만 유효하며, 경고 레벨(dev only)에서 검증됩니다.</li>
</ul>
<p>세그먼트에 <code>instant = false</code>을 설정하면 완전히 검증을 실행합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>프레임워크 기본값은 사용자가 더 높은 수준의 검증을 선택하기 위해 미래의 버전에서 변경할 수 있습니다. 이 기능은 실험적이므로, 변경은 깨어나는 변화로 간주되지 않습니다. 특정 행동을 핀으로, <code>validationLevel</code>을 명시적으로 설정.</li>
<li>Framework-합성 오류 경로 (<code>/_global-error</code>, <code>/_not-found</code>)는 임의 유효성 검사에서 제외됩니다. 이를 검증하려면 <code>instant</code>과 명시적으로 선택하십시오.</li>
</ul>
</blockquote>
<h2 id="inspecting-loading-states">적재 상태를 검사하는</h2>
<p>Navigation Inspector는 캐시 컴포넌트가 활성화되면 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
}</code></pre>
<p>Next.js DevTools를 열고 Navigation Inspector를 선택하고 탐색에 Pause를 켜십시오. toggle가 켜져있는 동안 :</p>
<ul>
<li>경로를 위해 생성 된 초기 정적 UI를 얼어붙일 수 있는 페이지를 새로 고침, 동적 데이터 스트림 전에.</li>
<li>대상 루트에 대한 prefetched UI를 얼리는 링크를 클릭합니다.</li>
</ul>
<p>UI가 얼어붙을 때, 현재 탐색이 완료될 수 있도록 이력서를 클릭합니다. toggle는 다음의 새로 고침 또는 링크가 일시 중지됩니다. 당신이 할 때 그것을 끄십시오. 모든 페이지를 새로 고침하고 링크 클릭을 사용하여 선적 국가가 처음 방문 및 탐색을 오른쪽으로 확인합니다.</p>
<h2 id="testing-instant-navigation">시험 즉시 항법</h2>
<p>Cache 컴포넌트로, 동적 콘텐츠 스트림 전에 탐색 후 즉시 볼 수 있습니다. <code>@next/playwright</code>의 <code>instant()</code>  헬스터는 테스트가 초기 부하 또는 클라이언트 탐색에 대한 사전 표시 UI를 체크하면서 콘텐츠가 표시됩니다.</p>
<p>이 돕는 <code>export const instant</code> 경로 옵션과 분리됩니다. 설정 및 예에 대한 즉각적인 탐색을 참조하십시오. <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">↗ 시험 즉시 항법</a></p>
<h2 id="known-issue-shared-cookie-across-projects">Known Issue: 프로젝트 전반에 걸쳐 공유된 쿠키</h2>
<p>DevTools는 <code>next-instant-navigation-testing</code> 쿠키를 사용하여 동적 콘텐츠를 다시 잡고 즉시 UI에서 페이지를 동결합니다. 쿠키는 도메인에 적용되어 포트가 아닌, 동일한 도메인에 여러 프로젝트를 실행하는 (일반 <code>localhost</code>)는 쿠키가 그들 전체에 공유되고 예상치 못한 행동을 일으킬 수 있음을 의미합니다. 쿠키를 제거하거나 문제의 방지하기 위해 프로젝트 간의 전환 할 때 탐색 검사기 패널을 닫습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 기능은 안정화의 일부로 고정됩니다.</p>
</blockquote>
<h2 id="typescript">TypeScript</h2>
<pre data-lang="tsx"><code>type InstantConfig =
  | true
  | false
  | {
      level?: 'warning'
    }

export const instant: InstantConfig = true</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>instant</code> 내보내기 안정, <code>unstable_instant</code> 교체 (Cache 컴포넌트 만).</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>연습에서 즉시 탐색을 사용하는 방법을 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
<li>keepStatic: 선택된 경로 출력을 선택하여, 은은 대신에 의향을 유지해야 합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">↗ ensureStatic</a></li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/getting-started/revalidating">재검증</a> — 시간이 지나거나 요청이 들어올 때 캐시된 데이터를 재검증합니다.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>instant</code> route segment config controls how Next.js validates whether a navigation into this segment would produce an instant UI.</p>
<p>Next.js uses prefetching to preload navigations for all in-app links on the current page. However, client-side data fetching or partially prerendered results from the server can lead to navigations that don't update the UI immediately. To help you build fast-feeling navigations, <code>instant</code> lets you tell Next.js what to expect from navigations through the configured segment. For instance, you can indicate that navigations into this segment should produce a UI that renders instantly without waiting on any externally loaded data. You can also indicate that navigations aren't expected to be instant.</p>
<p>When a segment is configured to expect an instant UI, Next.js surfaces any code in your application that would block the navigation from updating the UI immediately. See the <a href="#/docs/app/guides/instant-navigation">Instant Navigation guide</a> for an end-to-end walkthrough.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>instant</code> export only works when <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled.</li>
<li><code>instant</code> cannot be used in Client Components. It will throw an error.</li>
<li>Next.js does not perform prefetches in development, so navigations may not feel as instant as they will in production. Validation reflects what will happen during <code>next start</code>, where prefetching is enabled.</li>
</ul>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>export const instant = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const instant = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="reference">Reference</h2>
<p>The export accepts:</p>
<ul>
<li><strong><code>true</code></strong>: Opts the segment into validation at whatever level is configured globally (see <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#configuring-validation-defaults">Configuring validation defaults</a>). With the framework defaults, validation runs in development only and surfaces errors in the dev overlay.</li>
<li><strong><code>false</code></strong>: Opts the segment out (see <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#disabling-instant">Disabling instant</a>).</li>
<li>An <strong>object</strong>: Opts in with additional options. See <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#level"><code>level</code></a>.</li>
</ul>
<h3 id="level"><code>level</code></h3>
<p>Sets the severity at which validation runs for this segment.</p>
<pre data-lang='tsx title="page.tsx"'><code>export const instant = {
  level: 'warning',
}</code></pre>
<ul>
<li><strong><code>'warning'</code></strong>: Validates in development only. Errors appear in the dev overlay; the build is unaffected.</li>
</ul>
<p>In the future a validation level that supports validation during build will be supported. Unless you are enabling experimental validation modes there is no need to specify level since the only level available is <code>"warning"</code>.</p>
<p>When <code>level</code> is omitted (or <code>instant = true</code> is used), the segment is validated at whatever level is configured globally — see <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#configuring-validation-defaults">Configuring validation defaults</a>.</p>
<h3 id="disabling-instant">Disabling instant</h3>
<p>Set <code>false</code> on a layout or page to indicate that this segment is allowed to block when navigating to it.</p>
<p>This is useful when a deeper page should be instant but an ancestor can't be. For instance, if a shared layout cannot load instantly but you still want to assert that pages beneath this layout can be navigated to instantly, you can ensure that the pages have <code>instant = true</code> while the shared layout has <code>instant = false</code>.</p>
<pre data-lang='tsx title="app/tabs/layout.tsx"'><code>export const instant = false</code></pre>
<pre data-lang='tsx title="app/tabs/[tab]/page.tsx"'><code>export const instant = true</code></pre>
<p>Navigations from outside into a tab are allowed to block at the layout. Navigations between tabs are validated for instant UI.</p>
<p>Setting <code>instant = false</code> on a layout does not disable navigation validation for all child pages. Navigations between pages beneath that shared layout are still validated, including pages validated by default. To opt out a child page, export <code>instant = false</code> from that page.</p>
<p>You don't need to add <code>false</code> to ancestors of an instant page just because they do something blocking. A higher-up <code>instant = true</code> doesn't force its descendants to validate, and leaving an ancestor unconfigured is fine. Reach for <code>false</code> only when you've configured a deeper page as instant and need to exempt navigations that pass through a blocking ancestor.</p>
<p><code>instant = false</code> controls instant-navigation validation. The route still uses prerendering and streaming. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a>.</p>
<h4 id="client-component-pages">Client Component pages</h4>
<p>The <code>instant</code> export cannot be used in a <a href="#/docs/app/api-reference/directives/use-client">Client Component</a> module. If your page has a <code>'use client'</code> directive, move its existing component into a separate file, such as <code>app/dashboard/dashboard.tsx</code> (or <code>dashboard.js</code>), and keep <code>'use client'</code> in that file. Then render it from a Server Component page that exports <code>instant = false</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import Dashboard from './dashboard'

export const instant = false

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import Dashboard from './dashboard'

export const instant = false

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<p>The page owns the validation config, and <code>Dashboard</code> remains a Client Component. Pass through any page props that <code>Dashboard</code> uses.</p>
<h3 id="disabling-static-shell-validation">Disabling static shell validation</h3>
<p>Cache Components also validates that each page in your app produces a non-empty static shell at prerender time. To opt a route out of this validation, ensure the highest <code>instant</code> config in the route's tree is <code>false</code> — a <code>false</code> higher in the tree takes precedence over any deeper <code>true</code> for the static-shell check.</p>
<p>Setting <code>false</code> on the root layout disables static shell validation for the entire app. Place the <code>false</code> as low as possible — only as high as needed to cover the routes you want to opt out — so the rest of the app keeps validating.</p>
<h2 id="how-validation-works">How validation works</h2>
<p><code>instant</code> triggers validation at every shared layout boundary in the route. Validation runs during development (on page loads and HMR updates) and surfaces errors in the dev error overlay.</p>
<p>Each error identifies the component that would block navigation. The fix is usually to cache the data with <code>use cache</code> or wrap it in a <code>&lt;Suspense&gt;</code> boundary.</p>
<h2 id="how-instant-differs-from-ensurestatic">How <code>instant</code> differs from <code>ensureStatic</code></h2>
<p><code>instant</code> validates whether a navigation shows UI immediately. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic"><code>ensureStatic</code></a> requires selected server-rendered output to be static instead of rendered for each request. A route can be fully static and still block a navigation, for example when a Client Component loads data in the browser.</p>
<h2 id="configuring-validation-defaults">Configuring validation defaults</h2>
<p>By default (<code>validationLevel: 'warning'</code>), Cache Components apps validate every Page and Default segment in development. The <code>experimental.instantInsights.validationLevel</code> config tunes this behavior — for example, to limit validation to segments that opt in explicitly via <code>instant</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    instantInsights: {
      validationLevel: 'warning',
    },
  },
}</code></pre>
<p>The supported levels are:</p>
<ul>
<li><strong><code>'warning'</code></strong> <em>(framework default)</em>: Every Page and Default segment is implicitly validated at warning level (dev only).</li>
<li><strong><code>'manual-warning'</code></strong>: Only segments with an explicit <code>instant</code> are validated, at warning level (dev only).</li>
</ul>
<p>Setting <code>instant = false</code> on a segment opts it out of validation entirely.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The framework default may change in future versions to opt users into higher levels of validation. Because this feature is experimental, that change is not considered a breaking change. To pin a specific behavior, set <code>validationLevel</code> explicitly.</li>
<li>Framework-synthesized error routes (<code>/_global-error</code>, <code>/_not-found</code>) are excluded from implicit validation. To validate them, opt in explicitly with <code>instant</code>.</li>
</ul>
</blockquote>
<h2 id="inspecting-loading-states">Inspecting loading states</h2>
<p>The Navigation Inspector is available when Cache Components is enabled:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
}</code></pre>
<p>Open the Next.js DevTools and select <strong>Navigation Inspector</strong>, then turn on <strong>Pause on navigations</strong>. While the toggle is on:</p>
<ul>
<li>Refresh the page to freeze the initial static UI generated for the route, before any dynamic data streams in.</li>
<li>Click a link to freeze the prefetched UI for the destination route.</li>
</ul>
<p>When the UI is frozen, click <strong>Resume</strong> to let the current navigation finish. The toggle stays on, so the next refresh or link click pauses too. Turn it off when you are done. Use both page refreshes and link clicks to check that your loading states look right on first visit and on navigation.</p>
<h2 id="testing-instant-navigation">Testing instant navigation</h2>
<p>With Cache Components, you can also test what is visible immediately after a navigation, before dynamic content streams in. The <code>instant()</code> helper from <code>@next/playwright</code> pauses that content while your test checks the static shell on an initial load or the prefetched UI on a client navigation.</p>
<p>This helper is separate from the <code>export const instant</code> route option. See <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">Testing instant navigations</a> for setup and examples.</p>
<h2 id="known-issue-shared-cookie-across-projects">Known issue: shared cookie across projects</h2>
<p>The DevTools use a <code>next-instant-navigation-testing</code> cookie to hold back dynamic content and freeze the page at the instant UI. Because cookies are scoped to the domain and not the port, running multiple projects on the same domain (typically <code>localhost</code>) means the cookie is shared across them and can cause unexpected behavior. Clear the cookie or close the Navigation Inspector panel when switching between projects to avoid issues.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This will be fixed as part of stabilizing the feature.</p>
</blockquote>
<h2 id="typescript">TypeScript</h2>
<pre data-lang="tsx"><code>type InstantConfig =
  | true
  | false
  | {
      level?: 'warning'
    }

export const instant: InstantConfig = true</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>instant</code> export stabilized, replacing <code>unstable_instant</code> (Cache Components only).</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn how to use instant navigations in practice.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">ensureStatic</a>: Require selected route output to remain static instead of rendering per request with the ensureStatic route segment config.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/getting-started/revalidating">Revalidating</a>: Learn how to revalidate cached data using time-based and on-demand strategies.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
</ul>
`
})
