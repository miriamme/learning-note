registerDocument("/docs/pages/guides/sass", {
  ko: `<p>Next.js는 패키지가 <code>.scss</code> 및 <code>.sass</code> 확장 모두를 사용하여 설치 한 후 Sass와 통합하기위한 내장 지원이 있습니다. CSS 모듈과 <code>.module.scss</code> 또는 <code>.module.sass</code> 확장을 통해 컴포넌트 레벨 Sass를 사용할 수 있습니다.</p>
<p>먼저 <a href="https://github.com/sass/sass">sass</a>을 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D sass</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install --save-dev sass</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D sass</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D sass</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Sass는 두 가지 다른 문법을 지원하며, 각각 자신의 확장을 지원합니다. <code>.scss</code> 확장은 SCSS 문법을 사용해야 하며 <code>.sass</code> 확장은 Indented Syntax ( "Sass"). <a href="https://sass-lang.com/documentation/syntax">↗ two different syntaxes</a> <a href="https://sass-lang.com/documentation/syntax#scss">↗ SCSS syntax</a> <a href="https://sass-lang.com/documentation/syntax#the-indented-syntax">↗ Indented Syntax ("Sass")</a></p>
<p>선택하지 않은 경우, CSS의 슈퍼셋 인 <code>.scss</code> 확장을 시작하며 Indented Syntax ( "Sass").</p>
</blockquote>
<h3 id="customizing-sass-options">Customizing Sass Options</h3>
<p>Sass 옵션을 구성하려면 <code>sassOptions</code>을 <code>next.config</code>로 사용하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: \`$var: red;\`,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

const nextConfig = {
  sassOptions: {
    additionalData: \`$var: red;\`,
  },
}

module.exports = nextConfig</code></pre>
<h4 id="implementation">구현</h4>
<p>Sass <code>implementation</code>을 사용하려면 <code>implementation</code> 속성을 사용할 수 있습니다. 기본적으로 Next.js는 <a href="https://www.npmjs.com/package/sass">sass</a> 패키지를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  sassOptions: {
    implementation: 'sass-embedded',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

const nextConfig = {
  sassOptions: {
    implementation: 'sass-embedded',
  },
}

module.exports = nextConfig</code></pre>
<h3 id="sass-variables">Sass 변수</h3>
<p>Next.js는 CSS Module 파일에서 Sass 변수를 지원합니다.</p>
<p>예를 들어, 내보내기 <code>primaryColor</code> Sass 변수를 사용하여:</p>
<pre data-lang='scss title="app/variables.module.scss"'><code>$primary-color: #64ff00;

:export {
  primaryColor: $primary-color;
}</code></pre>
<pre data-lang='jsx title="pages/_app.js"'><code>import variables from '../styles/variables.module.scss'

export default function MyApp({ Component, pageProps }) {
  return (
    &lt;Layout color={variables.primaryColor}&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
`,
  en: `<p>Next.js has built-in support for integrating with Sass after the package is installed using both the <code>.scss</code> and <code>.sass</code> extensions. You can use component-level Sass via CSS Modules and the <code>.module.scss</code> or <code>.module.sass</code> extension.</p>
<p>First, install <a href="https://github.com/sass/sass"><code>sass</code></a>:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D sass</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install --save-dev sass</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D sass</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D sass</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Sass supports <a href="https://sass-lang.com/documentation/syntax">two different syntaxes</a>, each with their own extension.
The <code>.scss</code> extension requires you use the <a href="https://sass-lang.com/documentation/syntax#scss">SCSS syntax</a>,
while the <code>.sass</code> extension requires you use the <a href="https://sass-lang.com/documentation/syntax#the-indented-syntax">Indented Syntax ("Sass")</a>.</p>
<p>If you're not sure which to choose, start with the <code>.scss</code> extension which is a superset of CSS, and doesn't require you learn the
Indented Syntax ("Sass").</p>
</blockquote>
<h3 id="customizing-sass-options">Customizing Sass Options</h3>
<p>If you want to configure your Sass options, use <code>sassOptions</code> in <code>next.config</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: \`$var: red;\`,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

const nextConfig = {
  sassOptions: {
    additionalData: \`$var: red;\`,
  },
}

module.exports = nextConfig</code></pre>
<h4 id="implementation">Implementation</h4>
<p>You can use the <code>implementation</code> property to specify the Sass implementation to use. By default, Next.js uses the <a href="https://www.npmjs.com/package/sass"><code>sass</code></a> package.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  sassOptions: {
    implementation: 'sass-embedded',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

const nextConfig = {
  sassOptions: {
    implementation: 'sass-embedded',
  },
}

module.exports = nextConfig</code></pre>
<h3 id="sass-variables">Sass Variables</h3>
<p>Next.js supports Sass variables exported from CSS Module files.</p>
<p>For example, using the exported <code>primaryColor</code> Sass variable:</p>
<pre data-lang='scss title="app/variables.module.scss"'><code>$primary-color: #64ff00;

:export {
  primaryColor: $primary-color;
}</code></pre>
<pre data-lang='jsx title="pages/_app.js"'><code>import variables from '../styles/variables.module.scss'

export default function MyApp({ Component, pageProps }) {
  return (
    &lt;Layout color={variables.primaryColor}&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
`
})
