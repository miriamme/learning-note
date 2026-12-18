registerDocument("/docs/pages/api-reference/config/next-config-js/assetPrefix", {
  ko: `<blockquote>
<p><strong>Attention:</strong></p>
<p>Vercel을 배포하면 Next.js 프로젝트에 대한 글로벌 CDN을 자동으로 구성합니다. Asset Prefix를 수동으로 설정할 필요가 없습니다. <a href="#/docs/pages/getting-started/deploying">↗ Deploying to Vercel</a></p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<p>Next.js 9.5+는 <code>/docs</code>과 같은 서브 경로를 호스팅하기 위해 더 나은 적응 된 맞춤형 기본 경로에 대한 지원을 추가했습니다. 우리는이 사용 사례에 대한 사용자 정의 자산 접두사를 사용하지 않습니다. <a href="#/docs/app/api-reference/config/next-config-js/basePath">↗ Base Path</a></p>
</blockquote>
<h2 id="set-up-a-cdn">CDN을 설정</h2>
<p><a href="https://en.wikipedia.org/wiki/Content_delivery_network">CDN</a>을 설정하려면, 자산 접두사를 설정하고 Next.js가 호스팅되는 도메인에 해결하기 위해 CDN의 기원을 구성할 수 있습니다.</p>
<p><code>next.config.mjs</code>을 열고 단계에 따라 <code>assetPrefix</code> 구성을 추가합니다. <a href="#/docs/app/api-reference/config/next-config-js#async-configuration">↗ phase</a></p>
<pre data-lang='js title="next.config.mjs"'><code>// @ts-check
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants'

export default (phase) =&gt; {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    assetPrefix: isDev ? undefined : 'https://cdn.mydomain.com',
  }
  return nextConfig
}</code></pre>
<p>Next.js는 JavaScript 및 CSS 파일에 대한 자산 접두사를 자동으로 사용합니다. <code>/_next/</code> 경로 (<code>.next/static/</code> 폴더)에서로드합니다. 예를 들어 위의 구성과 함께 JS 펑크의 다음 요청을 참조하십시오.</p>
<pre data-lang=""><code>/_next/static/chunks/4b9b41aaa062cbbfeff4add70f256968c51ece5d.4d708494b3aed70c04f0.js</code></pre>
<p>대신이 될 것:</p>
<pre data-lang=""><code>https://cdn.mydomain.com/_next/static/chunks/4b9b41aaa062cbbfeff4add70f256968c51ece5d.4d708494b3aed70c04f0.js</code></pre>
<p>주어진 CDN에 파일을 업로드하기위한 정확한 구성은 선택의 CDN에 따라 달라집니다. CDN에 호스트해야 할 유일한 폴더는 <code>.next/static/</code>의 내용이며, 위의 URL 요청으로 <code>_next/static/</code>로 업로드되어야합니다. <code>.next/</code> 폴더의 나머지를 업로드하지 마십시오. 서버 코드와 다른 구성을 공개하지 않도록하십시오.</p>
<p><code>assetPrefix</code>은 <code>_next/static</code>에 요청을 다루지만 다음 경로에 영향을 미치지 않습니다.</p>
<ul>
<li>공공 폴더의 파일; CDN에 자산을 봉사하려는 경우, 당신은 자신을 미리 설정해야 <a href="#/docs/pages/api-reference/file-conventions/public-folder">↗ public</a></li>
<li><code>/_next/data/</code>은 <code>getServerSideProps</code> 페이지에 대한 요청입니다. 이 요청은 항상 정적이 없기 때문에 주요 도메인에 대해 할 것입니다.</li>
<li><code>/_next/data/</code>은 <code>getStaticProps</code> 페이지에 대한 요청입니다. 이 요청은 항상 기본 도메인에 대해 만들어졌으며, 사용되지 않은 경우에도 (정확한). <a href="#/docs/pages/guides/incremental-static-regeneration">↗ Incremental Static Generation</a></li>
</ul>
`,
  en: `<blockquote>
<p><strong>Attention:</strong></p>
<p><a href="#/docs/pages/getting-started/deploying">Deploying to Vercel</a> automatically configures a global CDN for your Next.js project.
You do not need to manually set up an Asset Prefix.</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js 9.5+ added support for a customizable <a href="#/docs/app/api-reference/config/next-config-js/basePath">Base Path</a>, which is better
suited for hosting your application on a sub-path like <code>/docs</code>.
We do not suggest you use a custom Asset Prefix for this use case.</p>
</blockquote>
<h2 id="set-up-a-cdn">Set up a CDN</h2>
<p>To set up a <a href="https://en.wikipedia.org/wiki/Content_delivery_network">CDN</a>, you can set up an asset prefix and configure your CDN's origin to resolve to the domain that Next.js is hosted on.</p>
<p>Open <code>next.config.mjs</code> and add the <code>assetPrefix</code> config based on the <a href="#/docs/app/api-reference/config/next-config-js#async-configuration">phase</a>:</p>
<pre data-lang='js title="next.config.mjs"'><code>// @ts-check
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants'

export default (phase) =&gt; {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    assetPrefix: isDev ? undefined : 'https://cdn.mydomain.com',
  }
  return nextConfig
}</code></pre>
<p>Next.js will automatically use your asset prefix for the JavaScript and CSS files it loads from the <code>/_next/</code> path (<code>.next/static/</code> folder). For example, with the above configuration, the following request for a JS chunk:</p>
<pre data-lang=""><code>/_next/static/chunks/4b9b41aaa062cbbfeff4add70f256968c51ece5d.4d708494b3aed70c04f0.js</code></pre>
<p>Would instead become:</p>
<pre data-lang=""><code>https://cdn.mydomain.com/_next/static/chunks/4b9b41aaa062cbbfeff4add70f256968c51ece5d.4d708494b3aed70c04f0.js</code></pre>
<p>The exact configuration for uploading your files to a given CDN will depend on your CDN of choice. The only folder you need to host on your CDN is the contents of <code>.next/static/</code>, which should be uploaded as <code>_next/static/</code> as the above URL request indicates. <strong>Do not upload the rest of your <code>.next/</code> folder</strong>, as you should not expose your server code and other configuration to the public.</p>
<p>While <code>assetPrefix</code> covers requests to <code>_next/static</code>, it does not influence the following paths:</p>
<ul>
<li>Files in the <a href="#/docs/pages/api-reference/file-conventions/public-folder">public</a> folder; if you want to serve those assets over a CDN, you'll have to introduce the prefix yourself</li>
<li><code>/_next/data/</code> requests for <code>getServerSideProps</code> pages. These requests will always be made against the main domain since they're not static.</li>
<li><code>/_next/data/</code> requests for <code>getStaticProps</code> pages. These requests will always be made against the main domain to support <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Generation</a>, even if you're not using it (for consistency).</li>
</ul>
`
})
