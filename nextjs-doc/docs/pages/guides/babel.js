registerDocument("/docs/pages/guides/babel", {
  ko: `<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-custom-babel-config">사용자 정의 Babel 구성</a></li>
</ul>
<p>Next.js는 React 애플리케이션과 서버 측 코드를 컴파일하는 데 필요한 모든 것을 포함하는 앱에 <code>next/babel</code> 미리 설치를 포함합니다. 그러나 기본 Babel 구성을 확장하려면 가능한 것입니다.</p>
<h2 id="adding-presets-and-plugins">Presets 및 Plugins 추가</h2>
<p>시작하려면 프로젝트의 루트 디렉터리에서 <code>.babelrc</code> 파일 (또는 <code>babel.config.js</code>)를 정의해야 합니다. 그런 파일이 발견되면 진실의 근원으로 간주되며, 따라서 <code>next/babel</code> 미리 설정인 Next.js가 필요한 것을 정의해야 합니다.</p>
<p>다음은 <code>.babelrc</code> 파일입니다.</p>
<pre data-lang='json title=".babelrc"'><code>{
  "presets": ["next/babel"],
  "plugins": []
}</code></pre>
<p><code>next/babel</code>에 포함된 사전 설정에 대해 알아볼 수 있습니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/babel/preset.ts">↗ take a look at this file</a></p>
<p>설정하지 않고 미리 설정/플러그인을 추가하려면, 이 방법을 수행 할 수 있습니다:</p>
<pre data-lang='json title=".babelrc"'><code>{
  "presets": ["next/babel"],
  "plugins": ["@babel/plugin-proposal-do-expressions"]
}</code></pre>
<h2 id="customizing-presets-and-plugins">Customizing Presets 및 Plugins</h2>
<p>사용자 정의 구성으로 presets/plugins를 추가하려면 <code>next/babel</code> preset에 이렇게하십시오.</p>
<pre data-lang='json title=".babelrc"'><code>{
  "presets": [
    [
      "next/babel",
      {
        "preset-env": {},
        "transform-runtime": {},
        "styled-jsx": {},
        "class-properties": {}
      }
    ]
  ],
  "plugins": []
}</code></pre>
<p>각 구성에 대한 사용 가능한 옵션에 대해 더 알아 보려면, Babel의 문서 사이트를 방문하십시오. <a href="https://babeljs.io/docs/">↗ documentation</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Next.js는 서버 측 컴파일을 위한 현재 Node.js 버전을 사용합니다. <a href="https://github.com/nodejs/release#release-schedule">↗ current Node.js version</a></li>
<li><code>"preset-env"</code>의 <code>modules</code> 옵션은 <code>false</code>로 유지되어야하며, 그렇지 않으면 웹팩 코드 분할이 꺼집니다.</li>
</ul>
</blockquote>
`,
  en: `<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-custom-babel-config">Customizing babel configuration</a></li>
</ul>
<p>Next.js includes the <code>next/babel</code> preset to your app, which includes everything needed to compile React applications and server-side code. But if you want to extend the default Babel configs, it's also possible.</p>
<h2 id="adding-presets-and-plugins">Adding Presets and Plugins</h2>
<p>To start, you only need to define a <code>.babelrc</code> file (or <code>babel.config.js</code>) in the root directory of your project. If such a file is found, it will be considered as the <em>source of truth</em>, and therefore it needs to define what Next.js needs as well, which is the <code>next/babel</code> preset.</p>
<p>Here's an example <code>.babelrc</code> file:</p>
<pre data-lang='json title=".babelrc"'><code>{
  "presets": ["next/babel"],
  "plugins": []
}</code></pre>
<p>You can <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/build/babel/preset.ts">take a look at this file</a> to learn about the presets included by <code>next/babel</code>.</p>
<p>To add presets/plugins <strong>without configuring them</strong>, you can do it this way:</p>
<pre data-lang='json title=".babelrc"'><code>{
  "presets": ["next/babel"],
  "plugins": ["@babel/plugin-proposal-do-expressions"]
}</code></pre>
<h2 id="customizing-presets-and-plugins">Customizing Presets and Plugins</h2>
<p>To add presets/plugins <strong>with custom configuration</strong>, do it on the <code>next/babel</code> preset like so:</p>
<pre data-lang='json title=".babelrc"'><code>{
  "presets": [
    [
      "next/babel",
      {
        "preset-env": {},
        "transform-runtime": {},
        "styled-jsx": {},
        "class-properties": {}
      }
    ]
  ],
  "plugins": []
}</code></pre>
<p>To learn more about the available options for each config, visit babel's <a href="https://babeljs.io/docs/">documentation</a> site.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Next.js uses the <a href="https://github.com/nodejs/release#release-schedule"><strong>current</strong> Node.js version</a> for server-side compilations.</li>
<li>The <code>modules</code> option on <code>"preset-env"</code> should be kept to <code>false</code>, otherwise webpack code splitting is turned off.</li>
</ul>
</blockquote>
`
})
