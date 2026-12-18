registerDocument("/docs/pages/guides/post-css", {
  ko: `<h2 id="default-behavior">기본 Behavior</h2>
<p>Next.js는 PostCSS를 사용하여 CSS를 내장 CSS 지원에 컴파일합니다. <a href="#/docs/app/getting-started/css">↗ built-in CSS support</a></p>
<p>구성이 없다면, Next.js는 CSS를 다음과 같은 변형으로 컴파일합니다.</p>
<ul>
<li><a href="https://github.com/postcss/autoprefixer">Autoprefixer</a>는 CSS 규칙 (IE11)로 자동으로 공급 업체를 추가합니다.</li>
<li>Cross-browser Flexbox 버그는 spec과 같은 행동을 수정했습니다. <a href="https://github.com/philipwalton/flexbugs">↗ Cross-browser Flexbox bugs</a> <a href="https://www.w3.org/TR/css-flexbox-1/">↗ the spec</a></li>
<li>새로운 CSS 기능은 Internet Explorer 11 호환성을 위해 자동으로 컴파일됩니다.<ul>
<li><code>all</code> 부동산 <a href="https://developer.mozilla.org/docs/Web/CSS/all">↗ 모든 속성</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/break-after">Break Properties</a></li>
<li><code>font-variant</code> 부동산 <a href="https://developer.mozilla.org/docs/Web/CSS/font-variant">↗ 글꼴-variant Property</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/gap">Gap 속성</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/Media_Queries/Using_media_queries#Syntax_improvements_in_Level_4">Media Query Ranges</a></li>
</ul>
</li>
</ul>
<p>기본적으로 <a href="https://www.w3.org/TR/css-grid-1/">CSS Grid</a> 및 <a href="https://developer.mozilla.org/docs/Web/CSS/var">Custom Properties</a>(CSS 변수)는 IE11 지원에 대해 컴파일되지 않습니다.</p>
<p>IE11의 <a href="https://developer.mozilla.org/docs/Web/CSS/grid">CSS Grid Layout</a>을 컴파일하려면 CSS 파일의 상단에 다음 주석을 배치할 수 있습니다.</p>
<pre data-lang="css"><code>/* autoprefixer grid: autoplace */</code></pre>
<p>또한 <a href="https://developer.mozilla.org/docs/Web/CSS/grid">CSS Grid Layout</a>을 위한 IE11 지원도 가능합니다. 아래 설정(collapsed)을 사용하여 전체 프로젝트에서 CSS Grid Layout을 지원할 수 있습니다. 자세한 내용은 아래 <a href="#/docs/pages/guides/post-css#customizing-plugins">"Customizing Plugins"</a>를 참조하세요.</p>
<p>CSS Grid Layout을 활성화하기 위해 구성을 보려면 클릭하십시오</p>
<pre data-lang='json title="postcss.config.json"'><code>{
  "plugins": [
    "postcss-flexbugs-fixes",
    [
      "postcss-preset-env",
      {
        "autoprefixer": {
          "flexbox": "no-2009",
          "grid": "autoplace"
        },
        "stage": 3,
        "features": {
          "custom-properties": false
        }
      }
    ]
  ]
}</code></pre>
<p>CSS 변수는 안전하게 수행 할 수 없기 때문에 컴파일되지 않습니다. 변수를 사용해야하는 경우 <a href="https://sass-lang.com/">Sass</a> 변수와 같은 무언가를 사용하여 고려하십시오. <a href="https://github.com/MadLittleMods/postcss-css-variables#caveats">↗ not possible to safely do so</a> <a href="https://sass-lang.com/documentation/variables">↗ Sass variables</a></p>
<h2 id="customizing-target-browsers">사용자 정의 대상 브라우저</h2>
<p>Next.js는 <a href="https://github.com/browserslist/browserslist">Browserslist</a>를 통해 대상 브라우저(<a href="https://github.com/postcss/autoprefixer">Autoprefixer</a> 및 컴파일된 css 기능)를 구성할 수 있습니다.</p>
<p><code>browserslist</code>을 사용자 정의하려면 <code>browserslist</code> 키가 <code>package.json</code>에서 이렇게 만듭니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "browserslist": ["&gt;0.3%", "not dead", "not op_mini all"]
}</code></pre>
<p><a href="https://browsersl.ist/?q=%3E0.3%25%2C+not+ie+11%2C+not+dead%2C+not+op_mini+all">browsersl.ist</a> 도구를 사용하여 대상 브라우저를 시각화 할 수 있습니다.</p>
<h2 id="css-modules">CSS 모듈</h2>
<p>CSS Modules를 지원할 필요가 없습니다. 파일에 CSS Modules를 활성화하려면 확장 <code>.module.css</code>을 가지고 파일을 이름을 변경하십시오.</p>
<p>Next.js의 CSS 모듈 지원에 대해 자세히 알아볼 수 있습니다. <a href="#/docs/app/getting-started/css">↗ Next.js' CSS Module support here</a></p>
<h2 id="customizing-plugins">Customizing Plugins</h2>
<blockquote>
<p><strong>Warning:</strong></p>
<p>사용자 정의 PostCSS 구성 파일을 정의 할 때, Next.js는 완전히 기본 동작을 비활성화합니다. <a href="https://github.com/postcss/autoprefixer">Autoprefixer</a>를 포함한 컴파일된 모든 기능을 수동으로 구성해야 합니다. 사용자 정의 구성에 포함 된 플러그인을 설치해야 합니다, 즉. <code>npm install postcss-flexbugs-fixes postcss-preset-env</code>. 의 <a href="#/docs/pages/guides/post-css#default-behavior">↗ default behavior</a></p>
</blockquote>
<p>PostCSS 구성을 사용자 정의하려면 프로젝트의 루트에 <code>postcss.config.json</code> 파일을 만듭니다.</p>
<p>다음은 Next.js에 의해 사용되는 기본 구성입니다.</p>
<pre data-lang='json title="postcss.config.json"'><code>{
  "plugins": [
    "postcss-flexbugs-fixes",
    [
      "postcss-preset-env",
      {
        "autoprefixer": {
          "flexbox": "no-2009"
        },
        "stage": 3,
        "features": {
          "custom-properties": false
        }
      }
    ]
  ]
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 또한 <code>.postcssrc.json</code>, 또는, <code>package.json</code>의 <code>postcss</code> 키에서 읽을 수 있는 파일을 허용합니다.</p>
</blockquote>
<p>그것은 또한 <code>postcss.config.js</code> 파일로 PostCSS를 구성 할 수 있으며, 환경에 따라 플러그인을 포함 할 때 유용합니다.</p>
<pre data-lang='js title="postcss.config.js"'><code>module.exports = {
  plugins:
    process.env.NODE_ENV === 'production'
      ? [
          'postcss-flexbugs-fixes',
          [
            'postcss-preset-env',
            {
              autoprefixer: {
                flexbox: 'no-2009',
              },
              stage: 3,
              features: {
                'custom-properties': false,
              },
            },
          ],
        ]
      : [
          // No transformations in development
        ],
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 또한 <code>.postcssrc.js</code>이라는 이름으로 파일이 가능하도록 합니다.</p>
</blockquote>
<p>PostCSS 플러그인을 가져 오기 위해 <code>require()</code>을 사용하지 마십시오. 플러그인은 문자열로 제공해야 합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>postcss.config.js</code>이 동일한 프로젝트에서 다른 비-Next.js 도구를 지원해야 하는 경우, 대신 상호 운용 가능한 객체 기반 형식을 사용해야 합니다.</p>
<pre data-lang="js"><code>module.exports = {
  plugins: {
    'postcss-flexbugs-fixes': {},
    'postcss-preset-env': {
      autoprefixer: {
        flexbox: 'no-2009',
      },
      stage: 3,
      features: {
        'custom-properties': false,
      },
    },
  },
}</code></pre>
</blockquote>
`,
  en: `<h2 id="default-behavior">Default Behavior</h2>
<p>Next.js compiles CSS for its <a href="#/docs/app/getting-started/css">built-in CSS support</a> using PostCSS.</p>
<p>Out of the box, with no configuration, Next.js compiles CSS with the following transformations:</p>
<ul>
<li><a href="https://github.com/postcss/autoprefixer">Autoprefixer</a> automatically adds vendor prefixes to CSS rules (back to IE11).</li>
<li><a href="https://github.com/philipwalton/flexbugs">Cross-browser Flexbox bugs</a> are corrected to behave like <a href="https://www.w3.org/TR/css-flexbox-1/">the spec</a>.</li>
<li>New CSS features are automatically compiled for Internet Explorer 11 compatibility:<ul>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/all"><code>all</code> Property</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/break-after">Break Properties</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/font-variant"><code>font-variant</code> Property</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/gap">Gap Properties</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/Media_Queries/Using_media_queries#Syntax_improvements_in_Level_4">Media Query Ranges</a></li>
</ul>
</li>
</ul>
<p>By default, <a href="https://www.w3.org/TR/css-grid-1/">CSS Grid</a> and <a href="https://developer.mozilla.org/docs/Web/CSS/var">Custom Properties</a> (CSS variables) are <strong>not compiled</strong> for IE11 support.</p>
<p>To compile <a href="https://developer.mozilla.org/docs/Web/CSS/grid">CSS Grid Layout</a> for IE11, you can place the following comment at the top of your CSS file:</p>
<pre data-lang="css"><code>/* autoprefixer grid: autoplace */</code></pre>
<p>You can also enable IE11 support for <a href="https://developer.mozilla.org/docs/Web/CSS/grid">CSS Grid Layout</a>
in your entire project by configuring autoprefixer with the configuration shown below (collapsed).
See <a href="#/docs/pages/guides/post-css#customizing-plugins">"Customizing Plugins"</a> below for more information.</p>
<p><strong>Click to view the configuration to enable CSS Grid Layout</strong></p>
<pre data-lang='json title="postcss.config.json"'><code>{
  "plugins": [
    "postcss-flexbugs-fixes",
    [
      "postcss-preset-env",
      {
        "autoprefixer": {
          "flexbox": "no-2009",
          "grid": "autoplace"
        },
        "stage": 3,
        "features": {
          "custom-properties": false
        }
      }
    ]
  ]
}</code></pre>
<p>CSS variables are not compiled because it is <a href="https://github.com/MadLittleMods/postcss-css-variables#caveats">not possible to safely do so</a>.
If you must use variables, consider using something like <a href="https://sass-lang.com/documentation/variables">Sass variables</a> which are compiled away by <a href="https://sass-lang.com/">Sass</a>.</p>
<h2 id="customizing-target-browsers">Customizing Target Browsers</h2>
<p>Next.js allows you to configure the target browsers (for <a href="https://github.com/postcss/autoprefixer">Autoprefixer</a> and compiled css features) through <a href="https://github.com/browserslist/browserslist">Browserslist</a>.</p>
<p>To customize browserslist, create a <code>browserslist</code> key in your <code>package.json</code> like so:</p>
<pre data-lang='json title="package.json"'><code>{
  "browserslist": ["&gt;0.3%", "not dead", "not op_mini all"]
}</code></pre>
<p>You can use the <a href="https://browsersl.ist/?q=%3E0.3%25%2C+not+ie+11%2C+not+dead%2C+not+op_mini+all">browsersl.ist</a> tool to visualize what browsers you are targeting.</p>
<h2 id="css-modules">CSS Modules</h2>
<p>No configuration is needed to support CSS Modules. To enable CSS Modules for a file, rename the file to have the extension <code>.module.css</code>.</p>
<p>You can learn more about <a href="#/docs/app/getting-started/css">Next.js' CSS Module support here</a>.</p>
<h2 id="customizing-plugins">Customizing Plugins</h2>
<blockquote>
<p><strong>Warning:</strong></p>
<p>When you define a custom PostCSS configuration file, Next.js <strong>completely disables</strong> the <a href="#/docs/pages/guides/post-css#default-behavior">default behavior</a>.
Be sure to manually configure all the features you need compiled, including <a href="https://github.com/postcss/autoprefixer">Autoprefixer</a>.
You also need to install any plugins included in your custom configuration manually, i.e. <code>npm install postcss-flexbugs-fixes postcss-preset-env</code>.</p>
</blockquote>
<p>To customize the PostCSS configuration, create a <code>postcss.config.json</code> file in the root of your project.</p>
<p>This is the default configuration used by Next.js:</p>
<pre data-lang='json title="postcss.config.json"'><code>{
  "plugins": [
    "postcss-flexbugs-fixes",
    [
      "postcss-preset-env",
      {
        "autoprefixer": {
          "flexbox": "no-2009"
        },
        "stage": 3,
        "features": {
          "custom-properties": false
        }
      }
    ]
  ]
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js also allows the file to be named <code>.postcssrc.json</code>, or, to be read from the <code>postcss</code> key in <code>package.json</code>.</p>
</blockquote>
<p>It is also possible to configure PostCSS with a <code>postcss.config.js</code> file, which is useful when you want to conditionally include plugins based on environment:</p>
<pre data-lang='js title="postcss.config.js"'><code>module.exports = {
  plugins:
    process.env.NODE_ENV === 'production'
      ? [
          'postcss-flexbugs-fixes',
          [
            'postcss-preset-env',
            {
              autoprefixer: {
                flexbox: 'no-2009',
              },
              stage: 3,
              features: {
                'custom-properties': false,
              },
            },
          ],
        ]
      : [
          // No transformations in development
        ],
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js also allows the file to be named <code>.postcssrc.js</code>.</p>
</blockquote>
<p>Do <strong>not use <code>require()</code></strong> to import the PostCSS Plugins. Plugins must be provided as strings.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If your <code>postcss.config.js</code> needs to support other non-Next.js tools in the same project, you must use the interoperable object-based format instead:</p>
<pre data-lang="js"><code>module.exports = {
  plugins: {
    'postcss-flexbugs-fixes': {},
    'postcss-preset-env': {
      autoprefixer: {
        flexbox: 'no-2009',
      },
      stage: 3,
      features: {
        'custom-properties': false,
      },
    },
  },
}</code></pre>
</blockquote>
`
})
