registerDocument("/docs/app/api-reference/file-conventions/forbidden", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a> 파일이 <code>forbidden</code> 함수가 호출될 때 UI를 렌더링합니다.</p>
<p>스트리밍 시작 전에, Next.js는 <code>403</code> 상태 코드를 반환합니다. 스트리밍 시작 후, 상태 코드는 <code>200</code> 및 응답의 금지 UI 렌더링 남아 있습니다. Next.js는 두 경우에 <code>&lt;meta name="robots" content="noindex" /&gt;</code> 태그를 주사합니다. 세부 사항에 대한 상태 코드를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/forbidden.tsx"'><code>import Link from 'next/link'

export default function Forbidden() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Forbidden&lt;/h2&gt;
      &lt;p&gt;You are not authorized to access this resource.&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/forbidden.jsx"'><code>import Link from 'next/link'

export default function Forbidden() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Forbidden&lt;/h2&gt;
      &lt;p&gt;You are not authorized to access this resource.&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="props">속성</h3>
<p><code>forbidden.js</code> 컴포넌트는 어떤 props를 허용하지 않습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 각 <code>forbidden.js</code> 파일을 모든 경로에 <code>forbidden()</code>이 호출되지 않고 클라이언트 컴포넌트를로드하여 그 페이지에 가져올 수 있습니다. Prefer Server 컴포넌트 및 <a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>는 대화형 UI를 통해 존재합니다.</p>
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
<td><code>v15.1.0</code></td>
<td><code>forbidden.js</code> 소개.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: forbidden 함수를 위한 API 참고.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <strong>forbidden</strong> file renders UI when the <a href="#/docs/app/api-reference/functions/forbidden"><code>forbidden</code></a> function is invoked.</p>
<p>Before streaming starts, Next.js returns a <code>403</code> status code. After streaming starts, the status code remains <code>200</code> and the forbidden UI renders in the response. Next.js injects a <code>&lt;meta name="robots" content="noindex" /&gt;</code> tag in both cases. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a> for details.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/forbidden.tsx"'><code>import Link from 'next/link'

export default function Forbidden() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Forbidden&lt;/h2&gt;
      &lt;p&gt;You are not authorized to access this resource.&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/forbidden.jsx"'><code>import Link from 'next/link'

export default function Forbidden() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Forbidden&lt;/h2&gt;
      &lt;p&gt;You are not authorized to access this resource.&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="props">Props</h3>
<p><code>forbidden.js</code> components do not accept any props.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js sends each <code>forbidden.js</code> file with every route under its segment, even when <code>forbidden()</code> is never called, and loads the Client Components it imports on those pages. Prefer Server Components and <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> there over interactive UI.</p>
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
<td><code>v15.1.0</code></td>
<td><code>forbidden.js</code> introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: API Reference for the forbidden function.</li>
</ul>
`
})
