registerDocument("/docs/app/api-reference/file-conventions/route-segment-config/maxDuration", {
  ko: `<p><code>maxDuration</code> 옵션은 경로 세그먼트에서 서버 측 논리를 위해 최대 실행 시간을 설정할 수 있습니다. 배포 플랫폼은 다음에서 <code>maxDuration</code>을 사용할 수 있습니다.js는 특정 실행 제한을 추가하기 위해 출력을 빌드합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const maxDuration = 5</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const maxDuration = 5</code></pre>
<h2 id="server-actions">Server Actions</h2>
<p><a href="#/docs/app/getting-started/mutating-data">Server Actions</a>를 사용한다면, 페이지 레벨에서 <code>maxDuration</code>을 설정하여 페이지에 사용된 모든 Server Actions의 기본 시각을 변경합니다.</p>
<h2 id="long-running-work">긴 실행 작업</h2>
<p><code>maxDuration</code>은 단일 요청을 제한합니다. 플랫폼보다 더 오래 걸리는 작업을 실행하려면 요청이 실패하면 <code>maxDuration</code>을 올리는 대신 배경 작업을 사용해야 합니다. 배경 작업을 참조하십시오. <a href="#/docs/app/guides/background-jobs">↗ Background Jobs</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.4.10</code></td>
<td><code>maxDuration</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>maxDuration</code> option allows you to set the maximum execution time (in seconds) for server-side logic in a route segment. Deployment platforms can use <code>maxDuration</code> from the Next.js build output to add specific execution limits.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const maxDuration = 5</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const maxDuration = 5</code></pre>
<h2 id="server-actions">Server Actions</h2>
<p>If using <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>, set the <code>maxDuration</code> at the page level to change the default timeout of all Server Actions used on the page.</p>
<h2 id="long-running-work">Long-running work</h2>
<p><code>maxDuration</code> limits a single request. To run work that takes longer than your platform allows, or that must complete even if a request fails, use a background job instead of raising <code>maxDuration</code>. See <a href="#/docs/app/guides/background-jobs">Background Jobs</a>.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.4.10</code></td>
<td><code>maxDuration</code> introduced.</td>
</tr>
</tbody></table>
`
})
