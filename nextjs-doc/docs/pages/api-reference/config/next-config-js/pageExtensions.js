registerDocument("/docs/pages/api-reference/config/next-config-js/pageExtensions", {
  ko: `<p>Next<code>.js</code>에 의해 사용되는 기본 페이지 확장 (<code>.tsx</code>, <code>.ts</code>, <code>.jsx</code>, <code>.js</code>)을 확장 할 수 있습니다. <code>next.config.js</code> 내부는 <code>pageExtensions</code> 구성을 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  pageExtensions: ['mdx', 'md', 'jsx', 'js', 'tsx', 'ts'],
}</code></pre>
<p>이 값을 변경하면 다음을 포함한 모든 Next.js 페이지에 영향을 미칩니다.</p>
<ul>
<li><a href="#/docs/pages/api-reference/file-conventions/proxy"><code>proxy.js</code></a></li>
<li><a href="#/docs/pages/guides/instrumentation"><code>instrumentation.js</code></a></li>
<li><code>pages/_document.js</code></li>
<li><code>pages/_app.js</code></li>
<li><code>pages/api/</code></li>
</ul>
<p>예를 들어 <code>.ts</code> 페이지 확장을 <code>.page.ts</code>로 재구성하면 <code>proxy.page.ts</code>, <code>instrumentation.page.ts</code>, <code>_app.page.ts</code>와 같은 페이지를 이름을 변경할 수 있습니다.</p>
<h2 id="including-non-page-files-in-the-pages-directory"><code>pages</code> 디렉터리의 비 페이지 파일을 포함</h2>
<p><code>pages</code> 디렉터리에 있는 컴포넌트에 의해 사용되는 테스트 파일 또는 다른 파일을 찾을 수 있습니다. <code>next.config.js</code> 내부에서 <code>pageExtensions</code> 구성을 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  pageExtensions: ['page.tsx', 'page.ts', 'page.jsx', 'page.js'],
}</code></pre>
<p>그런 다음, <code>.page</code> (예를 들어 <code>MyPage.tsx</code>로 <code>MyPage.page.tsx</code>)에 이름을 붙여 넣기 파일 확장을 가지고 페이지를 이름을 변경합니다. 위에서 언급 한 파일을 포함하여 모든 Next.js 페이지를 이름을 변경하십시오.</p>
`,
  en: `<p>You can extend the default Page extensions (<code>.tsx</code>, <code>.ts</code>, <code>.jsx</code>, <code>.js</code>) used by Next.js. Inside <code>next.config.js</code>, add the <code>pageExtensions</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  pageExtensions: ['mdx', 'md', 'jsx', 'js', 'tsx', 'ts'],
}</code></pre>
<p>Changing these values affects <em>all</em> Next.js pages, including the following:</p>
<ul>
<li><a href="#/docs/pages/api-reference/file-conventions/proxy"><code>proxy.js</code></a></li>
<li><a href="#/docs/pages/guides/instrumentation"><code>instrumentation.js</code></a></li>
<li><code>pages/_document.js</code></li>
<li><code>pages/_app.js</code></li>
<li><code>pages/api/</code></li>
</ul>
<p>For example, if you reconfigure <code>.ts</code> page extensions to <code>.page.ts</code>, you would need to rename pages like <code>proxy.page.ts</code>, <code>instrumentation.page.ts</code>, <code>_app.page.ts</code>.</p>
<h2 id="including-non-page-files-in-the-pages-directory">Including non-page files in the <code>pages</code> directory</h2>
<p>You can colocate test files or other files used by components in the <code>pages</code> directory. Inside <code>next.config.js</code>, add the <code>pageExtensions</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  pageExtensions: ['page.tsx', 'page.ts', 'page.jsx', 'page.js'],
}</code></pre>
<p>Then, rename your pages to have a file extension that includes <code>.page</code> (e.g. rename <code>MyPage.tsx</code> to <code>MyPage.page.tsx</code>). Ensure you rename <em>all</em> Next.js pages, including the files mentioned above.</p>
`
})
