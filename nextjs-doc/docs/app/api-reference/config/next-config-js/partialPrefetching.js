registerDocument("/docs/app/api-reference/config/next-config-js/partialPrefetching", {
  ko: `<p><code>partialPrefetching</code>은 앱 레벨에서 Partial Prefetching을 가능하게 합니다. 프레임워크는 각 경로의 정적 부분을 기본적으로 떼어냅니다. <code>prefetch={true}</code>를 개별 링크에서 설정하여 각 링크의 사전 묶음과 더 많은 것을 묶습니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetching</a></p>
<h2 id="usage">사용법</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={3} title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
  partialPrefetching: true,
}</code></pre>
<p><code>partialPrefetching</code>은 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>를 요구합니다. 그것 없이, <code>next dev</code>와 <code>next build</code>는 구성 유효성을 던졌습니다.</p>
<h2 id="reference">레퍼런스</h2>
<table>
<thead>
<tr>
<th>값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>true</code></td>
<td>앱을 통해 Partial Prefetching을 활성화합니다.</td>
</tr>
<tr>
<td><code>false</code></td>
<td>이전의 프리 펫 행동을 유지, 부분적인 프리 펫팅 전에 캐시 컴포넌트를 채택 하는 애플리케이션에 대 한 사용할 수 있었습니다.</td>
</tr>
</tbody></table>
<p><code>false</code>과 같은 옵션을 제거하고 <code>cacheComponents</code>가 활성화 될 때 경고를 기록합니다. 두 기능은 다음 주요 릴리스에서 어디에서나 활성화되며 옵션이 제거됩니다.</p>
<h2 id="how-prefetches-resolve">어떻게 prefetches가 해결하는지</h2>
<p>Partial Prefetching 전에, Next.js는 눈에 보이는 링크 당 사전 표를 붙였습니다. N 링크를 통해 N 경로를 생성했습니다. ~N 경로를 Prefetches를 링크로 입력하면 viewport에 입력됩니다.</p>
<p><code>partialPrefetching: true</code>, Next.js가 대신 경로 당 하나의 재사용 가능한 앱 쉘을 미리 뚫습니다. <a href="#/docs/app/glossary#app-shell">App Shell</a>은 링크의 URL에 의존하지 않는 렌더링 된 출력을 포함합니다. <code>params</code> 또는 <code>searchParams</code>에 따라 내용이 포함 된 URL 별 콘텐츠는 기본으로 탐색 후 해결됩니다. 앱 쉘은 클라이언트에 캐시되어 있으므로 동일한 경로로 연결하면 1 개의 prefetch를 재사용합니다.</p>
<p>패턴은 단일 페이지 앱에서 분할하는 per-route 코드와 유사합니다. 경로 당 하나의 artifact, 그것을 점에 공유하는 모든 링크.</p>
<blockquote>
<p>알아 두기</p>
<p><code>cookies()</code> 또는 <code>headers()</code>를 읽는 경로는 세션 데이터를 포함하는 앱 쉘을 생성합니다. 프레임워크는이를 자동 감지하고 클라이언트의 세션 당 쉘을 캐시합니다.</p>
</blockquote>
<p>링크는 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>과 앱 쉘보다 더 많은 것을 요청할 수 있습니다. 미리 표를 <code>params</code>, <code>searchParams</code>, 전체 URL, 그리고 캐시 된 콘텐츠와 같은 URL 데이터를 해결합니다. 최적화된 프리팹을 참조하십시오. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;Link prefetch={true}&gt;</code>을 Partial Prefetching에 선택하지 않은 경로로 사용하는 경우, dev 콘솔 오류는 세그먼트에 <code>partialPrefetching</code> 앱 전체 또는 <code>prefetch = 'partial'</code>를 활성화하는 것이 좋습니다. dev 경고 통찰력은 세부 사항에 각 수정을 다룹니다. <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial">↗ dev warning Insight</a></p>
</blockquote>
<h2 id="per-segment-overrides">Per-segment overrides</h2>
<p>명시된 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch</a> 값의 내보내기은 해당 경로에 대한 앱 레벨 기본값을 무시합니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>(주)</th>
</tr>
</thead>
<tbody><tr>
<td>16.3.0</td>
<td><code>partialPrefetching</code> 도입. <code>cacheComponents</code>를 활성화해야 합니다.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조 및 가이드를 볼 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch config</a>: 클라이언트 탐색 중에 경로 세그먼트가 어떻게 미리 표시되는지 구성하십시오.</li>
<li>링크 컴포넌트: 내장된 \`next/link\` 컴포넌트와 빠른 클라이언트 측 내비게이션을 활성화합니다. <a href="#/docs/app/api-reference/components/link">↗ Link 컴포넌트</a></li>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
</ul>
`,
  en: `<p><code>partialPrefetching</code> enables Partial Prefetching at the app level. The framework prefetches the static parts of each route by default; set <code>prefetch={true}</code> on individual links to use <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a> and fetch more.</p>
<h2 id="usage">Usage</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={3} title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
  partialPrefetching: true,
}</code></pre>
<p><code>partialPrefetching</code> requires <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a>. Without it, <code>next dev</code> and <code>next build</code> throw at config validation.</p>
<h2 id="reference">Reference</h2>
<table>
<thead>
<tr>
<th>Value</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>true</code></td>
<td>Enables Partial Prefetching across the app.</td>
</tr>
<tr>
<td><code>false</code></td>
<td>Keeps the previous prefetch behavior, for apps that adopted Cache Components before Partial Prefetching was available.</td>
</tr>
</tbody></table>
<p>Leaving the option unset behaves like <code>false</code> and logs a warning when <code>cacheComponents</code> is enabled. Both features will be enabled everywhere in the next major release, and the options will be removed.</p>
<h2 id="how-prefetches-resolve">How prefetches resolve</h2>
<p>Before Partial Prefetching, Next.js prefetched per visible link: a page with N links to N routes produced ~N route prefetches as those links entered the viewport.</p>
<p>With <code>partialPrefetching: true</code>, Next.js prefetches one reusable <a href="#/docs/app/glossary#app-shell">App Shell</a> per route instead. The App Shell contains rendered output that does not depend on a link's URL. URL-specific content, including content that depends on <code>params</code> or <code>searchParams</code>, resolves after navigation by default. App Shells are cached on the client, so links to the same route reuse one prefetch.</p>
<p>The pattern is similar to per-route code splitting in single-page apps: one artifact per route, shared by every link that points to it.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Routes that read <code>cookies()</code> or <code>headers()</code> produce an App Shell that includes session data. The framework auto-detects this and caches the shell per session on the client.</p>
</blockquote>
<p>A link can ask for more than the App Shell with <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a>. The prefetch also resolves URL data like <code>params</code>, <code>searchParams</code>, and the full URL, and the cached content behind it. See <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you use <code>&lt;Link prefetch={true}&gt;</code> to a route that hasn't opted into Partial Prefetching, a dev console error suggests enabling <code>partialPrefetching</code> app-wide or <code>prefetch = 'partial'</code> on the segment. The <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial">dev warning Insight</a> covers each fix in detail.</p>
</blockquote>
<h2 id="per-segment-overrides">Per-segment overrides</h2>
<p>A segment that exports an explicit <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch"><code>prefetch</code></a> value overrides the app-level default for that route.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Change</th>
</tr>
</thead>
<tbody><tr>
<td>16.3.0</td>
<td><code>partialPrefetching</code> introduced. Requires <code>cacheComponents</code> to be enabled.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>View related API references and guides.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch config</a>: Configure how a route segment is prefetched during client navigation.</li>
<li><a href="#/docs/app/api-reference/components/link">Link Component</a>: Enable fast client-side navigation with the built-in \`next/link\` component.</li>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
</ul>
`
})
