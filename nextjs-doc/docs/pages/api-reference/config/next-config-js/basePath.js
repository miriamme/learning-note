registerDocument("/docs/pages/api-reference/config/next-config-js/basePath", {
  ko: `<p>다음을 배포하려면.js 애플리케이션을 도메인의 하위 경로에 따라 <code>basePath</code> 구성 옵션을 사용할 수 있습니다.</p>
<p><code>basePath</code>은 애플리케이션에 대한 경로 접두사를 설정할 수 있습니다. 예를 들어 <code>/docs</code> 대신 <code>''</code> ( 빈 문자열, 기본), <code>next.config.js</code>을 열고 <code>basePath</code> 구성을 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 값은 빌드 시간에 설정해야하며, 클라이언트 측 번들에 할당된 값으로 재건축하지 않고 변경할 수 없습니다.</p>
</blockquote>
<h3 id="links">ᄋᄋᄋᄋ</h3>
<p><code>next/link</code> 및 <code>next/router</code>를 사용하여 다른 페이지로 연결하면 <code>basePath</code>가 자동으로 적용됩니다.</p>
<p>예를 들어, <code>/about</code>를 사용하여 /Path가 <code>/docs</code>로 설정될 때 <code>/docs/about</code>가 자동으로 됩니다.</p>
<pre data-lang="js"><code>export default function HomePage() {
  return (
    &lt;&gt;
      &lt;Link href="/about"&gt;About Page&lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>출력 HTML</p>
<pre data-lang="html"><code>&lt;a href="/docs/about"&gt;About Page&lt;/a&gt;</code></pre>
<p><code>basePath</code> 값을 변경할 때 애플리케이션에 모든 링크를 변경할 필요가 없다는 것을 확인합니다.</p>
<h3 id="images">이미지</h3>
<p><a href="#/docs/pages/api-reference/components/image">next/image</a> 컴포넌트을 사용할 때 <code>basePath</code>를 <code>src</code> 앞에 추가해야 합니다.</p>
<p>예를 들어 <code>/docs/me.png</code>을 사용하여 <code>basePath</code>가 <code>/docs</code>로 설정될 때 이미지를 제대로 제공합니다.</p>
<pre data-lang="jsx"><code>import Image from 'next/image'

function Home() {
  return (
    &lt;&gt;
      &lt;h1&gt;My Homepage&lt;/h1&gt;
      &lt;Image
        src="/docs/me.png"
        alt="Picture of the author"
        width={500}
        height={500}
      /&gt;
      &lt;p&gt;Welcome to my homepage!&lt;/p&gt;
    &lt;/&gt;
  )
}

export default Home</code></pre>
`,
  en: `<p>To deploy a Next.js application under a sub-path of a domain you can use the <code>basePath</code> config option.</p>
<p><code>basePath</code> allows you to set a path prefix for the application. For example, to use <code>/docs</code> instead of <code>''</code> (an empty string, the default), open <code>next.config.js</code> and add the <code>basePath</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This value must be set at build time and cannot be changed without re-building as the value is inlined in the client-side bundles.</p>
</blockquote>
<h3 id="links">Links</h3>
<p>When linking to other pages using <code>next/link</code> and <code>next/router</code> the <code>basePath</code> will be automatically applied.</p>
<p>For example, using <code>/about</code> will automatically become <code>/docs/about</code> when <code>basePath</code> is set to <code>/docs</code>.</p>
<pre data-lang="js"><code>export default function HomePage() {
  return (
    &lt;&gt;
      &lt;Link href="/about"&gt;About Page&lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Output html:</p>
<pre data-lang="html"><code>&lt;a href="/docs/about"&gt;About Page&lt;/a&gt;</code></pre>
<p>This makes sure that you don't have to change all links in your application when changing the <code>basePath</code> value.</p>
<h3 id="images">Images</h3>
<p>When using the <a href="#/docs/pages/api-reference/components/image"><code>next/image</code></a> component, you will need to add the <code>basePath</code> in front of <code>src</code>.</p>
<p>For example, using <code>/docs/me.png</code> will properly serve your image when <code>basePath</code> is set to <code>/docs</code>.</p>
<pre data-lang="jsx"><code>import Image from 'next/image'

function Home() {
  return (
    &lt;&gt;
      &lt;h1&gt;My Homepage&lt;/h1&gt;
      &lt;Image
        src="/docs/me.png"
        alt="Picture of the author"
        width={500}
        height={500}
      /&gt;
      &lt;p&gt;Welcome to my homepage!&lt;/p&gt;
    &lt;/&gt;
  )
}

export default Home</code></pre>
`
})
