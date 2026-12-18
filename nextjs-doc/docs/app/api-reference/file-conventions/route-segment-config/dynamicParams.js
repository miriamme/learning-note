registerDocument("/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams", {
  ko: `<p><code>dynamicParams</code> 옵션은 동적 세그먼트가 생성되지 않았을 때 발생하는 것을 제어 할 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const dynamicParams = true // true | false</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const dynamicParams = true // true | false</code></pre>
<ul>
<li><code>true</code> (기본값): <code>generateStaticParams</code>에 포함되지 않은 동적 경로 세그먼트는 요청 시간에 생성됩니다.</li>
<li><code>false</code>: <code>generateStaticParams</code>에 포함되지 않은 동적 경로 세그먼트는 404을 반환합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>이 옵션은 fallback: true | false | 페이지 디렉터리의 <code>getStaticPaths</code>의 차단 옵션입니다.</li>
</ul>
</blockquote>
<h2 id="with-cache-components">캐시 컴포넌트와</h2>
<p><code>dynamicParams</code>은 Cache 컴포넌트이 활성화되면 사용할 수 없습니다. <code>generateStaticParams</code>로 반환하지 않는 경로는 요청 시간에 처리됩니다. 요청된 리소스가 존재하지 않는 경우 <a href="#/docs/app/api-reference/functions/not-found">notFound()</a>를 호출합니다. HTTP 상태에 영향을 미치는 방법의 상태 코드를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a> <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
`,
  en: `<p>The <code>dynamicParams</code> option allows you to control what happens when a dynamic segment is visited that was not generated with <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const dynamicParams = true // true | false</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const dynamicParams = true // true | false</code></pre>
<ul>
<li><strong><code>true</code></strong> (default): Dynamic route segments not included in <code>generateStaticParams</code> are generated at request time.</li>
<li><strong><code>false</code></strong>: Dynamic route segments not included in <code>generateStaticParams</code> will return a 404.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>This option replaces the <code>fallback: true | false | blocking</code> option of <code>getStaticPaths</code> in the <code>pages</code> directory.</li>
</ul>
</blockquote>
<h2 id="with-cache-components">With Cache Components</h2>
<p><code>dynamicParams</code> is not available when <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled. Paths not returned by <code>generateStaticParams</code> are handled at request time. Call <a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code></a> in the page when the requested resource does not exist to render the not-found UI. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a> for how streaming affects the HTTP status.</p>
`
})
