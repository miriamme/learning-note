registerDocument("/docs/app/api-reference/file-conventions/route-segment-config", {
  ko: `<p>Route Segment Config 옵션은 다음 변수를 직접 내보내기하여 페이지, 레이아웃, 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>의 동작을 구성할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a> <a href="#/docs/app/api-reference/file-conventions/layout">↗ Layout</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>dynamicParams</code></a></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime"><code>runtime</code></a></td>
<td><code>'nodejs' | 'edge' (deprecated)</code></td>
<td><code>'nodejs'</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/preferredRegion"><code>preferredRegion</code></a></td>
<td><code>'auto' | 'global' | 'home' | string | string[] (deprecated)</code></td>
<td><code>'auto'</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration"><code>maxDuration</code></a></td>
<td><code>number</code></td>
<td>배포 플랫폼에 의해 설정</td>
</tr>
</tbody></table>
<p>Cache 컴포넌트가 활성화되어 페이지와 레이아웃은 다음과 같은 옵션을 지원합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic"><code>ensureStatic</code></a></td>
<td><code>'auto'</code> | <code>'shell'</code> | <code>'prefetch'</code> | <code>'navigation'</code> | <code>false</code></td>
<td><code>'auto'</code></td>
</tr>
</tbody></table>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>dynamic</code>, <code>dynamicParams</code>, <code>revalidate</code> 및 <code>fetchCache</code>는 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>가 활성화 될 때 제거. 캐시 컴포넌트가 활성화 될 때 캐싱 및 재검증 (이전 모델). <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config">↗ 캐싱과 재검증(이전 모델)</a></td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>export const experimental_ppr = true</code> 제거. 코드모드가 가능합니다. <a href="#/docs/app/guides/upgrading/codemods#remove-experimental_ppr-route-segment-config-from-app-router-pages-and-layouts">↗ codemod</a></td>
</tr>
<tr>
<td><code>v15.0.0-RC</code></td>
<td><code>export const runtime = "experimental-edge"</code>가 비활성화되었습니다. 코드모드가 가능합니다. <a href="#/docs/app/guides/upgrading/codemods#transform-app-router-route-segment-config-runtime-value-from-experimental-edge-to-edge">↗ codemod</a></td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">dynamicParams</a>: 동적Params 경로 세그먼트 구성 옵션에 대한 API 참조.</li>
<li>keepStatic: 선택된 경로 출력을 선택하여, 은은 대신에 의향을 유지해야 합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">↗ ensureStatic</a></li>
<li>즉, 경로 세그먼트에 대한 즉각적인 내비게이션 검증을 구성합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">↗ instant</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a>: maxDuration 경로 세그먼트 구성 옵션에 대한 API 참조.</li>
<li>preferRegion (deprecated): 선호하는Region 경로 세그먼트 구성 선택권을 위한 API 참고. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/preferredRegion">↗ preferredRegion (지원 중단 예정)</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch config</a>: 클라이언트 탐색 중에 경로 세그먼트가 어떻게 미리 표시되는지 구성하십시오.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">runtime</a>: runtime route 세그먼트 설정 옵션에 대한 API 참조.</li>
</ul>
`,
  en: `<p>The Route Segment Config options allow you to configure the behavior of a <a href="#/docs/app/api-reference/file-conventions/page">Page</a>, <a href="#/docs/app/api-reference/file-conventions/layout">Layout</a>, or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> by directly exporting the following variables:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>dynamicParams</code></a></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime"><code>runtime</code></a></td>
<td><code>'nodejs' | 'edge' (deprecated)</code></td>
<td><code>'nodejs'</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/preferredRegion"><code>preferredRegion</code></a></td>
<td><code>'auto' | 'global' | 'home' | string | string[] (deprecated)</code></td>
<td><code>'auto'</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration"><code>maxDuration</code></a></td>
<td><code>number</code></td>
<td>Set by deployment platform</td>
</tr>
</tbody></table>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> enabled, pages and layouts also support the following option:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic"><code>ensureStatic</code></a></td>
<td><code>'auto'</code> | <code>'shell'</code> | <code>'prefetch'</code> | <code>'navigation'</code> | <code>false</code></td>
<td><code>'auto'</code></td>
</tr>
</tbody></table>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>dynamic</code>, <code>dynamicParams</code>, <code>revalidate</code>, and <code>fetchCache</code> removed when <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled. See <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config">Caching and Revalidating (Previous Model)</a>.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>export const experimental_ppr = true</code> removed. A <a href="#/docs/app/guides/upgrading/codemods#remove-experimental_ppr-route-segment-config-from-app-router-pages-and-layouts">codemod</a> is available.</td>
</tr>
<tr>
<td><code>v15.0.0-RC</code></td>
<td><code>export const runtime = "experimental-edge"</code> deprecated. A <a href="#/docs/app/guides/upgrading/codemods#transform-app-router-route-segment-config-runtime-value-from-experimental-edge-to-edge">codemod</a> is available.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">dynamicParams</a>: API reference for the dynamicParams route segment config option.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">ensureStatic</a>: Require selected route output to remain static instead of rendering per request with the ensureStatic route segment config.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant</a>: Configure instant navigation validation for a route segment.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a>: API reference for the maxDuration route segment config option.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/preferredRegion">preferredRegion (deprecated)</a>: API reference for the preferredRegion route segment config option.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch config</a>: Configure how a route segment is prefetched during client navigation.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">runtime</a>: API reference for the runtime route segment config option.</li>
</ul>
`
})
