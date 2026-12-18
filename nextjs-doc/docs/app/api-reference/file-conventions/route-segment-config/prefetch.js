registerDocument("/docs/app/api-reference/file-conventions/route-segment-config/prefetch", {
  ko: `<p><code>prefetch</code> 경로 세그먼트 구성은 클라이언트 측 내비게이션 중에 세그먼트가 어떻게 뚜렷하게 처리되는지 제어합니다. 기본적으로, 프레임워크는 앱의 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a> 설정에 따라 전략을 관리합니다. 세그먼트 당 override에, 이 내보내기을 아래에 값 중 하나에 설정합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>prefetch</code> 내보내기은 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>가 활성화될 때만 작동합니다.</li>
<li><code>prefetch</code>은 세그먼트가 클라이언트 컴포넌트일 때 사용할 수 없습니다.</li>
<li>설정하는 의미있는 값은 <code>'partial'</code> 및 <code>'force-disabled'</code>입니다. <code>'auto'</code>는 기본이며 내보내기을 omitting과 동일합니다. <code>prefetch = 'auto'</code>를 명시적으로 작성하지 마십시오.</li>
<li><code>page</code> 또는 <code>layout</code>는 <a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a> 함수를 호출하여 다른 이름 아래 가져올 필요가 있습니다. 예를 들어 <code>import { prefetch as prefetchStage } from 'next/cache'</code>.</li>
</ul>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>export const prefetch = 'partial'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const prefetch = 'partial'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="options">옵션</h2>
<h3 id="partial"><code>'partial'</code></h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a> 플래그를 활성화하지 않고 <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>으로 세그먼트를 옵트 합니다. <code>&lt;Link&gt;</code>는 <code>prefetch = 'partial'</code>가 레거시 전체 프리팹을 대신하는 per-route <a href="#/docs/app/glossary#app-shell">App Shell</a>을 로드합니다. 이 목적지를 설정하면 링크가 아닙니다.</p>
<p><a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>과 함께 더 넓은 prefetch를 선택하는 링크의 경우 Next.js는 링크 prefetching을 사용합니다. 서버는 URL 데이터를 해결하는 신선한 응답을 렌더링합니다 (<code>params</code>, <code>searchParams</code> 및 전체 URL). 모든 콘텐츠가 statically 렌더링 할 수 있는 페이지에 Next.js는 정적 캐시에서 prefetches를 제공합니다. 페이지가 비정상 데이터에 액세스하면 실행시에 미리 표시됩니다.</p>
<p>전체 앱을 한 번에 <code>partialPrefetching</code>을 활성화 할 수 없을 때 incremental 채택을 위해 이것을 사용하십시오. 범위의 모든 경로가 <code>prefetch = 'partial'</code>를 가지고, 글로벌 플래그를 활성화하고 per-route 내보내기을 제거합니다. ISR 캐시의 unlisted params를 위한 Upgrading App Shells는 세계적인 깃발을 요구합니다, 그래서 배경은 그것을 가능하게 한 번 및 캐시 쓰기를 예상합니다. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ App Shells for unlisted params</a></p>
<blockquote>
<p>알아 두기</p>
<p>Next.js가 세그먼트에 대한 per-link prefetch를 수행 할 때, 모든 다운스트림 세그먼트는 동일한 요청에 포함되어 있습니다. <code>'force-disabled'</code>로 구성 된 나무의 세그먼트 더 깊은 것은 여전히 응답의 일부로 미리 움직입니다.</p>
</blockquote>
<pre data-lang='tsx title="page.tsx"'><code>export const prefetch = 'partial'</code></pre>
<h3 id="force-disabled"><code>'force-disabled'</code></h3>
<p>이 세그먼트를 예치하지 마십시오. 클라이언트는 네비게이션의 세그먼트 데이터를 요청하지 않습니다. 미리 표를 뽑는 세그먼트에 이것을 사용하면, 예를 들어, 이미 방문한 인증 뒤에 페이지가 낭비됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>'force-disabled'</code>은 경로에 대한 prefetching metadata에서 Next.js를 방지하지 않습니다. 그러나이 세그먼트의 실제 세그먼트 데이터와 모든 심층 세그먼트는 prefetching에서 omitted 것입니다.</p>
</blockquote>
<h2 id="relationship-with-the-link-prefetch-prop"><code>&lt;Link prefetch&gt;</code> prop과 관계</h2>
<p>엑소치트는 <code>&lt;Link&gt;</code>로 시작되며, 인텐트를 표현하는 것은 (이 목적지는 미리 흠뻑 빠졌고, 어떻게 맹세하게), 그리고 비용 천장을 설정하는 세그먼트에서 끝납니다 (이 작업은 시간이 앞서가는 것이 좋습니다. 여기에서 어떤 링크가 있는지).</p>
<p>대상은 어떤 링크가 대상을 링크를 포함 할 수 없습니다, 그래서 세그먼트 구성은 어떤 <code>&lt;Link prefetch={true}&gt;</code> 끌어들일 수 있습니다:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch#partial">'partial'</a>: 기본 링크에 대한 앱 쉘; <code>&lt;Link prefetch={true}&gt;</code>는 URL 데이터 (<code>params</code>, <code>searchParams</code> 및 전체 URL) 및 캐시 된 내용을 추가적으로 해결합니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch#force-disabled">'force-disabled'</a>: 전반적으로 세그먼트 자료를 건너뛰기.</li>
</ul>
<p><code>&lt;Link prefetch={false}&gt;</code>는 목적지가 구성되는 방법에 관계없이 링크 수준에서 미리 표를 건너 뛰습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>모든 콘텐츠가 statically 렌더링 할 수 있는 페이지에 Next.js는 정적 캐시 (또는 CDN)에서 prefetches를 제공합니다. 페이지가 쿠키나 헤더와 같은 비정기 데이터에 액세스하면, 페이지 보기 당 서버 CPU를 차지하는 신선한 서버 렌더링과 실행 시간에 미리 표시됩니다.</p>
</blockquote>
<h2 id="typescript">TypeScript</h2>
<pre data-lang="tsx"><code>type Prefetch = 'auto' | 'partial' | 'force-disabled'

export const prefetch: Prefetch = 'partial'</code></pre>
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
<td><code>prefetch</code> 내보내기 안정, <code>unstable_prefetch</code> 교체 (Cache 컴포넌트 만).</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>연습에서 즉시 탐색을 사용하는 방법을 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
<li>즉, 경로 세그먼트에 대한 즉각적인 내비게이션 검증을 구성합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">↗ instant</a></li>
</ul>
`,
  en: `<p>The <code>prefetch</code> route segment config controls how a segment is prefetched during client-side navigation. By default, the framework manages the strategy based on the app's <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> setting. To override per segment, set this export to one of the values below.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>prefetch</code> export only works when <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled.</li>
<li><code>prefetch</code> cannot be used when the segment is a Client Component.</li>
<li>The meaningful values to set are <code>'partial'</code> and <code>'force-disabled'</code>. <code>'auto'</code> is the default and is equivalent to omitting the export; don't write <code>prefetch = 'auto'</code> explicitly.</li>
<li>A <code>page</code> or <code>layout</code> that also calls the <a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a> function needs to import it under another name, for example <code>import { prefetch as prefetchStage } from 'next/cache'</code>.</li>
</ul>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>export const prefetch = 'partial'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const prefetch = 'partial'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="options">Options</h2>
<h3 id="partial"><code>'partial'</code></h3>
<p>Opts the segment into <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a> without enabling the global <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> flag. A <code>&lt;Link&gt;</code> pointing at a segment with <code>prefetch = 'partial'</code> loads the per-route <a href="#/docs/app/glossary#app-shell">App Shell</a> instead of the legacy full prefetch. Set this on the destination, not the link.</p>
<p>For links that opt into a wider prefetch with <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a>, Next.js uses per-link prefetching. The server renders a fresh response that resolves URL data (<code>params</code>, <code>searchParams</code>, and the full URL). On pages where all the content is statically renderable, Next.js serves prefetches from the static cache. If a page accesses non-static data, it's prefetched at runtime.</p>
<p>Use this for incremental adoption when you can't enable <code>partialPrefetching</code> for the entire app at once. Once every route in scope has <code>prefetch = 'partial'</code>, enable the global flag and remove the per-route exports. Upgrading <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">App Shells for unlisted params</a> in the ISR cache requires the global flag, so expect background renders and cache writes once you enable it.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When Next.js performs a per-link prefetch for a segment, all downstream segments are included in the same request. Segments deeper in the tree that are configured with <code>'force-disabled'</code> will still be prefetched as part of the response.</p>
</blockquote>
<pre data-lang='tsx title="page.tsx"'><code>export const prefetch = 'partial'</code></pre>
<h3 id="force-disabled"><code>'force-disabled'</code></h3>
<p>Never prefetch this segment. The client will not request segment data ahead of navigation. Use this for segments where prefetching would be wasteful, for example pages behind authentication that are rarely visited.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>'force-disabled'</code> does not prevent Next.js from prefetching metadata about the route. However, the actual segment data for this segment and all deeper segments will be omitted from prefetching.</p>
</blockquote>
<h2 id="relationship-with-the-link-prefetch-prop">Relationship with the <code>&lt;Link prefetch&gt;</code> prop</h2>
<p>A prefetch starts with a <code>&lt;Link&gt;</code> that expresses intent (should this destination be prefetched, and how eagerly), and ends at a segment that sets a cost ceiling (how much work is it OK to do ahead of time, for any link that points here).</p>
<p>A destination can't know which links target it, so the segment config caps what any <code>&lt;Link prefetch={true}&gt;</code> pulls:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch#partial"><code>'partial'</code></a>: App Shell for default links; a <code>&lt;Link prefetch={true}&gt;</code> additionally resolves URL data (<code>params</code>, <code>searchParams</code>, and the full URL) and the cached content behind it.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch#force-disabled"><code>'force-disabled'</code></a>: skip segment data entirely.</li>
</ul>
<p><code>&lt;Link prefetch={false}&gt;</code> skips prefetching at the link level regardless of how the destination is configured.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>On pages where all the content is statically renderable, Next.js serves prefetches from the static cache (or a CDN). If a page accesses non-static data like cookies or headers, it's prefetched at runtime with a fresh server render, which costs server CPU per page view.</p>
</blockquote>
<h2 id="typescript">TypeScript</h2>
<pre data-lang="tsx"><code>type Prefetch = 'auto' | 'partial' | 'force-disabled'

export const prefetch: Prefetch = 'partial'</code></pre>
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
<td><code>prefetch</code> export stabilized, replacing <code>unstable_prefetch</code> (Cache Components only).</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn how to use instant navigations in practice.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant</a>: Configure instant navigation validation for a route segment.</li>
</ul>
`
})
