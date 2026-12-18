registerDocument("/docs/app/api-reference/config/next-config-js/typedRoutes", {
  ko: `<blockquote>
<p><strong>Note:</strong></p>
<p>이 옵션은 안정으로 표시되어 있으므로 <code>typedRoutes</code> 대신 <code>experimental.typedRoutes</code>를 사용해야 합니다.</p>
</blockquote>
<p>statically 유형의 링크에 대한 지원. 이 기능은 프로젝트의 TypeScript를 사용해야 합니다. <a href="#/docs/app/api-reference/config/typescript#statically-typed-links">↗ statically typed links</a></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
}

module.exports = nextConfig</code></pre>
`,
  en: `<blockquote>
<p><strong>Note:</strong></p>
<p>This option has been marked as stable, so you should use <code>typedRoutes</code> instead of <code>experimental.typedRoutes</code>.</p>
</blockquote>
<p>Support for <a href="#/docs/app/api-reference/config/typescript#statically-typed-links">statically typed links</a>. This feature requires using TypeScript in your project.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
}

module.exports = nextConfig</code></pre>
`
})
