registerDocument("/docs/pages/api-reference/config/next-config-js/webpack", {
  ko: `<blockquote>
<p>알아 두기</p>
<p>webpack config에 대한 변경은 semver에 의해 적용되지 않습니다 그래서 당신의 자신의 위험에 진행</p>
</blockquote>
<p>애플리케이션에 사용자 정의 웹팩 구성을 추가하기 전에 다음을 확인해야 합니다.js는 이미 사용 사례를 지원하지 않습니다.</p>
<ul>
<li><a href="#/docs/app/getting-started/css">CSS 가져오기</a></li>
<li><a href="#/docs/app/getting-started/css">CSS 모듈</a></li>
<li><a href="#/docs/pages/guides/sass">Sass/SCSS 가져 오기</a></li>
<li><a href="#/docs/pages/guides/sass">Sass/SCSS 모듈</a></li>
<li><a href="#/docs/pages/guides/babel">사용자 정의 Babel 구성</a></li>
</ul>
<p>일반적으로 기능에 대한 요청은 플러그인으로 사용할 수 있습니다.</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/packages/next-mdx">@next/mdx</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/packages/next-bundle-analyzer">@next/bundle-analyzer</a></li>
</ul>
<p><code>webpack</code>의 사용법을 확장하려면 <code>next.config.js</code> 내부의 구성을 확장하는 기능을 정의 할 수 있으므로 다음과 같습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  webpack: (
    config,
    { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
  ) =&gt; {
    // Important: return the modified config
    return config
  },
}</code></pre>
<blockquote>
<p><code>webpack</code> 함수는 서버(nodejs / Edge runtime)을 두 번 실행하고 클라이언트를 위해 한 번 실행됩니다. 이는 클라이언트와 서버 구성과 <code>isServer</code> 속성을 사용하여 구별할 수 있습니다.</p>
</blockquote>
<p><code>webpack</code> 함수의 두 번째 인수는 다음과 같은 속성을 가진 객체입니다.</p>
<ul>
<li><code>buildId</code>: <code>String</code> - 빌드 사이에 고유 식별자로 사용되는 빌드 ID.</li>
<li><code>dev</code>: <code>Boolean</code> - 컴파일이 개발에서 수행되는 경우 표시.</li>
<li><code>isServer</code>: <code>Boolean</code> - 서버 측 컴파일을 위한 <code>true</code>, 클라이언트 측 컴파일을 위한 <code>false</code>입니다.</li>
<li><code>nextRuntime</code>: <code>String | undefined</code> - 서버 측 컴파일을 위한 표적 실행 시간; <code>"edge"</code> 또는 <code>"nodejs"</code>, 그것은 클라이언트 측 편집을 위한 <code>undefined</code>입니다.</li>
<li><code>defaultLoaders</code>: <code>Object</code> - 내부적으로 사용되는 과태 장전기 Next.js:<ul>
<li><code>babel</code>: <code>Object</code> - 기본 <code>babel-loader</code> 구성.</li>
</ul>
</li>
</ul>
<p><code>defaultLoaders.babel</code>의 예 사용:</p>
<pre data-lang="js"><code>// Example config for adding a loader that depends on babel-loader
// This source was taken from the @next/mdx plugin source:
// https://github.com/vercel/next.js/tree/canary/packages/next-mdx
module.exports = {
  webpack: (config, options) =&gt; {
    config.module.rules.push({
      test: /\\.mdx/,
      use: [
        options.defaultLoaders.babel,
        {
          loader: '@mdx-js/loader',
          options: pluginOptions.options,
        },
      ],
    })

    return config
  },
}</code></pre>
<h4 id="nextruntime"><code>nextRuntime</code></h4>
<p><code>isServer</code>가 <code>nextRuntime</code>이 <code>"edge"</code> 또는 <code>"nodejs"</code>인 경우 <code>true</code> 인 경우 <code>nextRuntime</code> <code>"edge"</code>는 현재 proxy 및 Server Components에 대한 것입니다.</p>
`,
  en: `<blockquote>
<p><strong>Good to know:</strong></p>
<p>changes to webpack config are not covered by semver so proceed at your own risk</p>
</blockquote>
<p>Before continuing to add custom webpack configuration to your application make sure Next.js doesn't already support your use-case:</p>
<ul>
<li><a href="#/docs/app/getting-started/css">CSS imports</a></li>
<li><a href="#/docs/app/getting-started/css">CSS modules</a></li>
<li><a href="#/docs/pages/guides/sass">Sass/SCSS imports</a></li>
<li><a href="#/docs/pages/guides/sass">Sass/SCSS modules</a></li>
<li><a href="#/docs/pages/guides/babel">Customizing babel configuration</a></li>
</ul>
<p>Some commonly asked for features are available as plugins:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/packages/next-mdx">@next/mdx</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/packages/next-bundle-analyzer">@next/bundle-analyzer</a></li>
</ul>
<p>In order to extend our usage of <code>webpack</code>, you can define a function that extends its config inside <code>next.config.js</code>, like so:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  webpack: (
    config,
    { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
  ) =&gt; {
    // Important: return the modified config
    return config
  },
}</code></pre>
<blockquote>
<p>The <code>webpack</code> function is executed three times, twice for the server (nodejs / edge runtime) and once for the client. This allows you to distinguish between client and server configuration using the <code>isServer</code> property.</p>
</blockquote>
<p>The second argument to the <code>webpack</code> function is an object with the following properties:</p>
<ul>
<li><code>buildId</code>: <code>String</code> - The build id, used as a unique identifier between builds.</li>
<li><code>dev</code>: <code>Boolean</code> - Indicates if the compilation will be done in development.</li>
<li><code>isServer</code>: <code>Boolean</code> - It's <code>true</code> for server-side compilation, and <code>false</code> for client-side compilation.</li>
<li><code>nextRuntime</code>: <code>String | undefined</code> - The target runtime for server-side compilation; either <code>"edge"</code> or <code>"nodejs"</code>, it's <code>undefined</code> for client-side compilation.</li>
<li><code>defaultLoaders</code>: <code>Object</code> - Default loaders used internally by Next.js:<ul>
<li><code>babel</code>: <code>Object</code> - Default <code>babel-loader</code> configuration.</li>
</ul>
</li>
</ul>
<p>Example usage of <code>defaultLoaders.babel</code>:</p>
<pre data-lang="js"><code>// Example config for adding a loader that depends on babel-loader
// This source was taken from the @next/mdx plugin source:
// https://github.com/vercel/next.js/tree/canary/packages/next-mdx
module.exports = {
  webpack: (config, options) =&gt; {
    config.module.rules.push({
      test: /\\.mdx/,
      use: [
        options.defaultLoaders.babel,
        {
          loader: '@mdx-js/loader',
          options: pluginOptions.options,
        },
      ],
    })

    return config
  },
}</code></pre>
<h4 id="nextruntime"><code>nextRuntime</code></h4>
<p>Notice that <code>isServer</code> is <code>true</code> when <code>nextRuntime</code> is <code>"edge"</code> or <code>"nodejs"</code>, <code>nextRuntime</code> <code>"edge"</code> is currently for proxy and Server Components in edge runtime only.</p>
`
})
