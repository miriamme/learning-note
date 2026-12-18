registerDocument("/docs/pages/api-reference/config/next-config-js/urlImports", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>URL 가져오기는 외부 서버에서 모듈을 직접 가져올 수 있는 실험적인 기능입니다 (국부 디스크에서 제외).</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>다운로드하고 실행할 수 있는 도메인만 사용하세요. 기능까지 재량, 주의사항을 안정적이고 안정적으로 끌어올릴 수 있습니다.</p>
</blockquote>
<p>선택하려면 <code>next.config.js</code> 내부 허용 URL 접두사를 추가하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    urlImports: ['https://example.com/assets/', 'https://cdn.skypack.dev'],
  },
}</code></pre>
<p>그런 다음 URL에서 모듈을 직접 가져올 수 있습니다.</p>
<pre data-lang="js"><code>import { a, b, c } from 'https://example.com/assets/some/module.js'</code></pre>
<p>URL 가져오기는 정상적인 패키지 가져오기에 사용할 수 있습니다.</p>
<h2 id="security-model">보안 모델</h2>
<p>이 기능은 보안을 최우선으로 설계되어 있습니다. 시작하려면 URL 가져오기를 명시적으로 허용하는 실험 플래그를 추가했습니다. 이 추가 URL을 제한하여 <a href="#/docs/app/api-reference/edge">Edge Runtime</a>을 사용하여 브라우저 샌드박스에서 실행할 수 있습니다.</p>
<h2 id="lockfile">Lockfile</h2>
<p>URL 가져오기를 사용할 때, Next.js는 lockfile과 fetched Asset을 포함하는 <code>next.lock</code> 디렉터리를 만들 것입니다. 이 디렉터리는 <code>.gitignore</code>에 의해 무시되지 Git에 투입되어야합니다.</p>
<ul>
<li><code>next dev</code>을 실행할 때, Next.js는 모든 새로 발견 된 URL 가져 오기를 잠금 파일에 추가합니다.</li>
<li><code>next build</code>을 실행할 때, Next.js는 생산에 대한 애플리케이션을 구축하기 위해 lockfile만 사용합니다.</li>
</ul>
<p>일반적으로 네트워크 요청이 필요 없으며 어떤 결과를 받지 않는 lockfile은 실패 할 빌드를 일으킬 것입니다. 1개의 예외는 <code>Cache-Control: no-cache</code>에 대응하는 자원입니다. 이 리소스는 lockfile에 <code>no-cache</code> 항목이 있으며 항상 각 빌드에 네트워크에서 fetched 것입니다.</p>
<h2 id="examples">예제</h2>
<h3 id="skypack">Skypack</h3>
<pre data-lang="js"><code>import confetti from 'https://cdn.skypack.dev/canvas-confetti'
import { useEffect } from 'react'

export default () =&gt; {
  useEffect(() =&gt; {
    confetti()
  })
  return &lt;p&gt;Hello&lt;/p&gt;
}</code></pre>
<h3 id="static-image-imports">Static Image Imports</h3>
<pre data-lang="js"><code>import Image from 'next/image'
import logo from 'https://example.com/assets/logo.png'

export default () =&gt; (
  &lt;div&gt;
    &lt;Image src={logo} placeholder="blur" /&gt;
  &lt;/div&gt;
)</code></pre>
<h3 id="urls-in-css">CSS의 URL</h3>
<pre data-lang="css"><code>.className {
  background: url('https://example.com/assets/hero.jpg');
}</code></pre>
<h3 id="asset-imports">Asset Imports</h3>
<pre data-lang="js"><code>const logo = new URL('https://example.com/assets/file.txt', import.meta.url)

console.log(logo.pathname)

// prints "/_next/static/media/file.a9727b5d.txt"</code></pre>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>URL imports are an experimental feature that allows you to import modules directly from external servers (instead of from the local disk).</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Only use domains that you trust to download and execute on your machine. Please exercise discretion, and caution until the feature is flagged as stable.</p>
</blockquote>
<p>To opt-in, add the allowed URL prefixes inside <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    urlImports: ['https://example.com/assets/', 'https://cdn.skypack.dev'],
  },
}</code></pre>
<p>Then, you can import modules directly from URLs:</p>
<pre data-lang="js"><code>import { a, b, c } from 'https://example.com/assets/some/module.js'</code></pre>
<p>URL Imports can be used everywhere normal package imports can be used.</p>
<h2 id="security-model">Security Model</h2>
<p>This feature is being designed with <strong>security as the top priority</strong>. To start, we added an experimental flag forcing you to explicitly allow the domains you accept URL imports from. We're working to take this further by limiting URL imports to execute in the browser sandbox using the <a href="#/docs/app/api-reference/edge">Edge Runtime</a>.</p>
<h2 id="lockfile">Lockfile</h2>
<p>When using URL imports, Next.js will create a <code>next.lock</code> directory containing a lockfile and fetched assets.
This directory <strong>must be committed to Git</strong>, not ignored by <code>.gitignore</code>.</p>
<ul>
<li>When running <code>next dev</code>, Next.js will download and add all newly discovered URL Imports to your lockfile.</li>
<li>When running <code>next build</code>, Next.js will use only the lockfile to build the application for production.</li>
</ul>
<p>Typically, no network requests are needed and any outdated lockfile will cause the build to fail.
One exception is resources that respond with <code>Cache-Control: no-cache</code>.
These resources will have a <code>no-cache</code> entry in the lockfile and will always be fetched from the network on each build.</p>
<h2 id="examples">Examples</h2>
<h3 id="skypack">Skypack</h3>
<pre data-lang="js"><code>import confetti from 'https://cdn.skypack.dev/canvas-confetti'
import { useEffect } from 'react'

export default () =&gt; {
  useEffect(() =&gt; {
    confetti()
  })
  return &lt;p&gt;Hello&lt;/p&gt;
}</code></pre>
<h3 id="static-image-imports">Static Image Imports</h3>
<pre data-lang="js"><code>import Image from 'next/image'
import logo from 'https://example.com/assets/logo.png'

export default () =&gt; (
  &lt;div&gt;
    &lt;Image src={logo} placeholder="blur" /&gt;
  &lt;/div&gt;
)</code></pre>
<h3 id="urls-in-css">URLs in CSS</h3>
<pre data-lang="css"><code>.className {
  background: url('https://example.com/assets/hero.jpg');
}</code></pre>
<h3 id="asset-imports">Asset Imports</h3>
<pre data-lang="js"><code>const logo = new URL('https://example.com/assets/file.txt', import.meta.url)

console.log(logo.pathname)

// prints "/_next/static/media/file.a9727b5d.txt"</code></pre>
`
})
