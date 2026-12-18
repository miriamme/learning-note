registerDocument("/docs/app/api-reference/config/next-config-js/exportPathMap", {
  ko: `<blockquote>
<p>이것은 레거시 API이고 더 이상 추천되지 않습니다. 그것은 아직도 뒤에 오는 겸용성을 위해 지원됩니다.</p>
</blockquote>
<blockquote>
<p>이 기능은 다음 내보내기과 현재 페이지 또는 createStaticParams의 호의에 deprecated.</p>
</blockquote>
<p><code>exportPathMap</code>을 사용하면 페이지 대상에 요청 경로의 매핑을 지정할 수 있습니다. <code>exportPathMap</code>에서 정의된 경로는 <a href="#/docs/app/api-reference/cli/next#next-dev-options">next dev</a>를 사용할 때 사용할 수 있습니다.</p>
<p>예를 들어, 다음 페이지와 앱에 대한 사용자 정의 <code>exportPathMap</code>을 만들 수 있습니다.</p>
<ul>
<li><code>pages/index.js</code></li>
<li><code>pages/about.js</code></li>
<li><code>pages/post.js</code></li>
</ul>
<p><code>next.config.js</code>을 열고 다음 <code>exportPathMap</code> 구성을 추가하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  exportPathMap: async function (
    defaultPathMap,
    { dev, dir, outDir, distDir, buildId }
  ) {
    return {
      '/': { page: '/' },
      '/about': { page: '/about' },
      '/p/hello-nextjs': { page: '/post', query: { title: 'hello-nextjs' } },
      '/p/learn-nextjs': { page: '/post', query: { title: 'learn-nextjs' } },
      '/p/deploy-nextjs': { page: '/post', query: { title: 'deploy-nextjs' } },
    }
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>exportPathMap</code>의 <code>query</code> 필드는 자동으로 최적화된 페이지 또는 <code>getStaticProps</code> 페이지에 HTML 파일에 렌더링되어 <code>next export</code> 중에 <code>query</code> 추가 정보가 제공되지 않는 상태에서 사용할 수 없습니다. <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">↗ automatically statically optimized pages</a> <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">↗ getStaticProps pages</a></p>
</blockquote>
<p>페이지는 HTML 파일로 내보내기 할 것입니다. 예를 들어 <code>/about</code>은 <code>/about.html</code>가됩니다.</p>
<p><code>exportPathMap</code>은 <code>async</code> 함수로, 2개의 인수를 받는다: 첫번째는 <code>defaultPathMap</code>이며, Next.js에 의해 사용되는 기본 맵입니다. 두번째 인자는 다음과 같은 객체입니다:</p>
<ul>
<li><code>dev</code> - <code>true</code> <code>exportPathMap</code>가 개발 중이라고합니다. <code>false</code>를 실행하면 <code>next export</code>를 실행합니다. 개발 <code>exportPathMap</code>는 경로 정의에 사용됩니다.</li>
<li><code>dir</code> - 프로젝트 디렉터리에 절대 경로</li>
<li><code>outDir</code> - <code>out/</code> 디렉터리에 절대 경로 (<code>-o</code>로 구성). <code>dev</code>가 <code>true</code>의 값 <code>outDir</code> <code>null</code>이 될 때. <a href="#/docs/app/api-reference/config/next-config-js/exportPathMap#customizing-the-output-directory">↗ configurable with -o</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/distDir">distDir</a> - <code>.next/</code> 디렉터리에 절대 경로 (<code>distDir</code> 구성과 구성)</li>
<li><code>buildId</code> - 생성 된 빌드 ID</li>
</ul>
<p>반환된 객체는 <code>key</code>이 <code>pathname</code>이고 <code>value</code>는 다음 필드를 수용하는 객체입니다.</p>
<ul>
<li><code>page</code>: <code>String</code> - <code>page</code> 내부 <code>pages</code> 디렉터리 렌더링</li>
<li><code>query</code>: <code>Object</code> - <code>query</code> 객체는 <code>getInitialProps</code>로 전달됩니다. <code>{}</code>로 기본값</li>
</ul>
<blockquote>
<p>내보내기 <code>pathname</code>은 파일 이름 (예를 들면, <code>/readme.md</code>) 일 수 있지만 <code>.html</code>보다 다른 경우 <code>text/html</code>에 <code>Content-Type</code> 헤더를 설정해야 할 수도 있습니다.</p>
</blockquote>
<h2 id="adding-a-trailing-slash">썰매를 추가</h2>
<p><code>index.html</code> 파일로 페이지 내보내기하기 위해 Next.js를 구성할 수 있으며 <code>/about</code>가 <code>/about/index.html</code>가 되고 <code>/about/</code>를 통해 routable이 됩니다. 이것은 next.js 9. 이전에 기본 동작이었습니다.</p>
<p>다시 전환하고 트레일 슬래시를 추가하려면, <code>next.config.js</code>을 열고 <code>trailingSlash</code> 구성을 활성화:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
}</code></pre>
<h2 id="customizing-the-output-directory">출력 디렉터리 지정</h2>
<p><a href="#/docs/app/guides/static-exports">next export</a>은 <code>out</code>를 기본 출력 디렉터리로 사용하므로 <code>-o</code> 인수를 사용하여 이것을 사용자 정의 할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>next export -o outdir</code></pre>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>exportPathMap</code>을 사용 하 여 deprecated 하 고 <code>getStaticPaths</code> 내부 <code>pages</code>에 의해 overridden. 우리는 함께 그들을 사용 하 여 권장 하지 않습니다.</p>
</blockquote>
`,
  en: `<blockquote>
<p>This is a legacy API and no longer recommended. It’s still supported for backward compatibility.</p>
</blockquote>
<blockquote>
<p>This feature is exclusive to <code>next export</code> and currently <strong>deprecated</strong> in favor of <code>getStaticPaths</code> with <code>pages</code> or <code>generateStaticParams</code> with <code>app</code>.</p>
</blockquote>
<p><code>exportPathMap</code> allows you to specify a mapping of request paths to page destinations, to be used during export. Paths defined in <code>exportPathMap</code> will also be available when using <a href="#/docs/app/api-reference/cli/next#next-dev-options"><code>next dev</code></a>.</p>
<p>Let's start with an example, to create a custom <code>exportPathMap</code> for an app with the following pages:</p>
<ul>
<li><code>pages/index.js</code></li>
<li><code>pages/about.js</code></li>
<li><code>pages/post.js</code></li>
</ul>
<p>Open <code>next.config.js</code> and add the following <code>exportPathMap</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  exportPathMap: async function (
    defaultPathMap,
    { dev, dir, outDir, distDir, buildId }
  ) {
    return {
      '/': { page: '/' },
      '/about': { page: '/about' },
      '/p/hello-nextjs': { page: '/post', query: { title: 'hello-nextjs' } },
      '/p/learn-nextjs': { page: '/post', query: { title: 'learn-nextjs' } },
      '/p/deploy-nextjs': { page: '/post', query: { title: 'deploy-nextjs' } },
    }
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>the <code>query</code> field in <code>exportPathMap</code> cannot be used with <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">automatically statically optimized pages</a> or <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code> pages</a> as they are rendered to HTML files at build-time and additional query information cannot be provided during <code>next export</code>.</p>
</blockquote>
<p>The pages will then be exported as HTML files, for example, <code>/about</code> will become <code>/about.html</code>.</p>
<p><code>exportPathMap</code> is an <code>async</code> function that receives 2 arguments: the first one is <code>defaultPathMap</code>, which is the default map used by Next.js. The second argument is an object with:</p>
<ul>
<li><code>dev</code> - <code>true</code> when <code>exportPathMap</code> is being called in development. <code>false</code> when running <code>next export</code>. In development <code>exportPathMap</code> is used to define routes.</li>
<li><code>dir</code> - Absolute path to the project directory</li>
<li><code>outDir</code> - Absolute path to the <code>out/</code> directory (<a href="#/docs/app/api-reference/config/next-config-js/exportPathMap#customizing-the-output-directory">configurable with <code>-o</code></a>). When <code>dev</code> is <code>true</code> the value of <code>outDir</code> will be <code>null</code>.</li>
<li><code>distDir</code> - Absolute path to the <code>.next/</code> directory (configurable with the <a href="#/docs/pages/api-reference/config/next-config-js/distDir"><code>distDir</code></a> config)</li>
<li><code>buildId</code> - The generated build id</li>
</ul>
<p>The returned object is a map of pages where the <code>key</code> is the <code>pathname</code> and the <code>value</code> is an object that accepts the following fields:</p>
<ul>
<li><code>page</code>: <code>String</code> - the page inside the <code>pages</code> directory to render</li>
<li><code>query</code>: <code>Object</code> - the <code>query</code> object passed to <code>getInitialProps</code> when prerendering. Defaults to <code>{}</code></li>
</ul>
<blockquote>
<p>The exported <code>pathname</code> can also be a filename (for example, <code>/readme.md</code>), but you may need to set the <code>Content-Type</code> header to <code>text/html</code> when serving its content if it is different than <code>.html</code>.</p>
</blockquote>
<h2 id="adding-a-trailing-slash">Adding a trailing slash</h2>
<p>It is possible to configure Next.js to export pages as <code>index.html</code> files and require trailing slashes, <code>/about</code> becomes <code>/about/index.html</code> and is routable via <code>/about/</code>. This was the default behavior prior to Next.js 9.</p>
<p>To switch back and add a trailing slash, open <code>next.config.js</code> and enable the <code>trailingSlash</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
}</code></pre>
<h2 id="customizing-the-output-directory">Customizing the output directory</h2>
<p><a href="#/docs/app/guides/static-exports"><code>next export</code></a> will use <code>out</code> as the default output directory, you can customize this using the <code>-o</code> argument, like so:</p>
<pre data-lang='bash title="Terminal"'><code>next export -o outdir</code></pre>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Using <code>exportPathMap</code> is deprecated and is overridden by <code>getStaticPaths</code> inside <code>pages</code>. We don't recommend using them together.</p>
</blockquote>
`
})
