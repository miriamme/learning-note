registerDocument("/docs/app/api-reference/file-conventions/route-segment-config/runtime", {
  ko: `<p><code>runtime</code> 옵션은 경로 렌더링에 사용되는 JavaScript <code>runtime</code>을 선택할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const runtime = 'nodejs'
// 'nodejs'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const runtime = 'nodejs'
// 'nodejs'</code></pre>
<ul>
<li><code>'nodejs'</code> (과태)</li>
<li><code>'edge'</code> (전송)</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Edge Runtime은 deprecated입니다. 경로 파일에서 <code>runtime</code> 내보내기를 제거하십시오. <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">Edge Runtime Deprecated</a>를 참조하십시오.</li>
<li>Cache 컴포넌트가 활성화되면 <code>runtime</code> 내보내기를 제거하십시오. <code>runtime = 'nodejs'</code>. Cache 컴포넌트는 기본 Node.js <code>runtime</code>을 사용하며 <code>runtime</code> 경로 설정이 지원되지 않습니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>에 마이그레이션하십시오. <a href="#/docs/app/guides/migrating-to-cache-components#runtime--edge">↗ 캐시 컴포넌트로 이전</a></li>
<li>이 옵션은 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 사용할 수 없습니다.</li>
</ul>
</blockquote>
`,
  en: `<p>The <code>runtime</code> option allows you to select the JavaScript runtime used for rendering your route.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const runtime = 'nodejs'
// 'nodejs'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const runtime = 'nodejs'
// 'nodejs'</code></pre>
<ul>
<li><strong><code>'nodejs'</code></strong> (default)</li>
<li><strong><code>'edge'</code></strong> (deprecated)</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The Edge Runtime is deprecated. Remove the <code>runtime</code> export from your route files. See <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">Edge Runtime Deprecated</a>.</li>
<li>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled, remove the <code>runtime</code> export, including <code>runtime = 'nodejs'</code>. Cache Components uses the default Node.js runtime and does not support the <code>runtime</code> route segment config. See <a href="#/docs/app/guides/migrating-to-cache-components#runtime--edge">Migrating to Cache Components</a>.</li>
<li>This option cannot be used in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>.</li>
</ul>
</blockquote>
`
})
