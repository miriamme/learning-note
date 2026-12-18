registerDocument("/docs/pages/getting-started/css", {
  ko: `<p>Next.js는 CSS를 사용하여 애플리케이션을 스타일링하는 여러 가지 방법을 제공합니다.</p>
<ul>
<li><a href="#/docs/pages/getting-started/css#tailwind-css">Tailwind CSS</a></li>
<li><a href="#/docs/pages/getting-started/css#css-modules">CSS 모듈</a></li>
<li><a href="#/docs/pages/getting-started/css#global-css">Global CSS</a></li>
<li><a href="#/docs/pages/getting-started/css#external-stylesheets">External Stylesheets</a></li>
<li><a href="#/docs/app/guides/sass">Sass</a></li>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a></li>
</ul>
<h2 id="tailwind-css">Tailwind CSS</h2>
<p><a href="https://tailwindcss.com/">Tailwind CSS</a>는 사용자 정의 디자인을 구축하기 위해 저수준의 유틸리티 클래스를 제공하는 유틸리티 최초의 CSS 프레임워크입니다.</p>
<p>Tailwind CSS 및 Turbopack 로더 설치:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D tailwindcss @tailwindcss/turbopack</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D tailwindcss @tailwindcss/turbopack</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D tailwindcss @tailwindcss/turbopack</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D tailwindcss @tailwindcss/turbopack</code></pre>
<p><code>next.config</code> 파일에서 <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">turbopack.rules</a> 로더를 추가하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

module.exports = nextConfig</code></pre>
<p>웹팩 (<code>--webpack</code>) 또는 Rspack을 빌드하면 <code>@tailwindcss/turbopack</code> 대신 <code>@tailwindcss/postcss</code>를 설치하고 <code>turbopack.rules</code> 항목을 건너 뛰고 <code>postcss.config.mjs</code> 파일에 PostCSS 플러그인을 추가하십시오.</p>
<pre data-lang='js title="postcss.config.mjs"'><code>export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>create-next-app</code>은 Turbopack 설정이 기본적으로 생성되며, Rspack을 선택할 때 PostCSS 설정이 가능합니다.</p>
</blockquote>
<p>글로벌 CSS 파일에 Tailwind 가져 오기 :</p>
<pre data-lang='css title="styles/globals.css"'><code>@import 'tailwindcss';</code></pre>
<p><code>pages/_app.js</code> 파일에 CSS 파일을 가져 오기 :</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import '@/styles/globals.css'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>이제 애플리케이션에서 Tailwind의 유틸리티 클래스를 사용하여 시작할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>export default function Home() {
  return (
    &lt;main className="flex min-h-screen flex-col items-center justify-between p-24"&gt;
      &lt;h1 className="text-4xl font-bold"&gt;Welcome to Next.js!&lt;/h1&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export default function Home() {
  return (
    &lt;main className="flex min-h-screen flex-col items-center justify-between p-24"&gt;
      &lt;h1 className="text-4xl font-bold"&gt;Welcome to Next.js!&lt;/h1&gt;
    &lt;/main&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>브라우저가 매우 오래된 브라우저에 대한 더 넓은 브라우저가 지원되는 경우, Tailwind CSS v3 설정 지침을 참조하십시오. <a href="#/docs/app/guides/tailwind-v3-css">↗ Tailwind CSS v3 setup instructions</a></p>
</blockquote>
<h2 id="css-modules">CSS 모듈</h2>
<p>CSS Modules 로컬 범위 CSS는 고유 한 클래스 이름을 생성함으로써. 이것은 naming 충돌에 대해 걱정없이 다른 파일에서 동일한 클래스를 사용할 수 있습니다.</p>
<p>CSS Modules를 사용하기 위해서는 확장 <code>.module.css</code>을 사용하여 새 파일을 만들고 <code>pages</code> 디렉터리 내의 모든 컴포넌트에 가져 오기 :</p>
<pre data-lang='css title="styles/blog.module.css"'><code>.blog {
  padding: 24px;
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/index.tsx"'><code>import styles from '@/styles/blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/index.js"'><code>import styles from '@/styles/blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<h2 id="global-css">Global CSS</h2>
<p>애플리케이션을 통해 스타일을 적용 할 수 있는 글로벌 CSS를 사용할 수 있습니다.</p>
<p><code>pages/_app.js</code> 파일에 stylesheet를 가져 애플리케이션에서 모든 경로에 스타일을 적용하려면:</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import '@/styles/global.css'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>stylesheets의 글로벌 자연에, 충돌을 방지하기 위해, 당신은 <a href="#/docs/pages/building-your-application/routing/custom-app">pages/_app.js</a> 내부를 가져야한다.</p>
<h2 id="external-stylesheets">외부 스타일 시트</h2>
<p>Next.js는 JavaScript 파일에서 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/import">import</a> CSS 파일로 변환할 수 있습니다. 다음에.js가 JavaScript를 넘어 <code>import</code>의 개념을 확장하기 때문에 가능합니다.</p>
<h3 id="import-styles-from-node_modules"><code>node_modules</code>에서 가져온 스타일</h3>
<p>Next.js 9.5.4 이후 <code>node_modules</code>에서 CSS 파일을 가져가 애플리케이션에 어디에서나 허용됩니다.</p>
<p><code>bootstrap</code> 또는 <code>nprogress</code>와 같은 글로벌 스타일 시트의 경우 <code>pages/_app.js</code> 내부 파일을 가져야 합니다. 예를 들어:</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import 'bootstrap/dist/css/bootstrap.css'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>제3자 컴포넌트에 의해 요구되는 CSS를 가져올려면 컴포넌트에서 이렇게 할 수 있습니다. 예를 들어:</p>
<pre data-lang='jsx title="components/example-dialog.js"'><code>import { useState } from 'react'
import { Dialog } from '@reach/dialog'
import VisuallyHidden from '@reach/visually-hidden'
import '@reach/dialog/styles.css'

function ExampleDialog(props) {
  const [showDialog, setShowDialog] = useState(false)
  const open = () =&gt; setShowDialog(true)
  const close = () =&gt; setShowDialog(false)

  return (
    &lt;div&gt;
      &lt;button onClick={open}&gt;Open Dialog&lt;/button&gt;
      &lt;Dialog isOpen={showDialog} onDismiss={close}&gt;
        &lt;button className="close-button" onClick={close}&gt;
          &lt;VisuallyHidden&gt;Close&lt;/VisuallyHidden&gt;
          &lt;span aria-hidden&gt;×&lt;/span&gt;
        &lt;/button&gt;
        &lt;p&gt;Hello there. I am a dialog&lt;/p&gt;
      &lt;/Dialog&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="ordering-and-merging">주문 및 합병</h2>
<p>Next.js는 chunking (merging) stylesheets에 의해 생산 빌드 중에 CSS를 최적화합니다. CSS의 주문은 코드에서 스타일을 가져 오는 순서에 따라 다릅니다.</p>
<p>예를 들어, <code>base-button.module.css</code>는 <code>page.module.css</code>가 <code>&lt;BaseButton&gt;</code>가 페이지.module.css 이전에 가져올 때 주문됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="page.tsx"'><code>import { BaseButton } from './base-button'
import styles from './page.module.css'

export default function Page() {
  return &lt;BaseButton className={styles.primary} /&gt;
}</code></pre>
<pre data-lang='tsx title="base-button.tsx"'><code>import styles from './base-button.module.css'

export function BaseButton() {
  return &lt;button className={styles.primary} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="page.js"'><code>import { BaseButton } from './base-button'
import styles from './page.module.css'

export default function Page() {
  return &lt;BaseButton className={styles.primary} /&gt;
}</code></pre>
<pre data-lang='jsx title="base-button.js"'><code>import styles from './base-button.module.css'

export function BaseButton() {
  return &lt;button className={styles.primary} /&gt;
}</code></pre>
<h3 id="recommendations">권고</h3>
<p>CSS 주문 예측을 유지하려면:</p>
<ul>
<li>CSS 가져오기를 단일 JavaScript 또는 TypeScript 입력 파일에 포함</li>
<li>애플리케이션의 루트에 글로벌 스타일과 테일 윈드 스타일 시트를 가져 오기.</li>
<li>대부분의 스타일링 요구에 대한 Tailwind CSS를 사용하여 유틸리티 클래스와 공통 디자인 패턴을 다룹니다.</li>
<li>Tailwind 유틸리티가 충분하지 않을 때 컴포넌트 별 스타일에 CSS 모듈을 사용하십시오.</li>
<li>CSS 모듈에 대한 일관된 naming 컨벤션을 사용합니다. 예를 들어 <code>&lt;name&gt;.module.css</code>을 <code>&lt;name&gt;.tsx</code> 이상 사용하여.</li>
<li>중복 가져오기을 피하기 위해 공유 된 컴포넌트로 혼합 된 스타일을 추출합니다.</li>
<li>linters 또는 formatters를 끄는 자동 정렬은 ESLint의 <a href="https://eslint.org/docs/latest/rules/sort-imports">sort-imports</a>과 같은 가져오기을 가져옵니다.</li>
<li><code>next.config.js</code>의 <a href="#/docs/app/api-reference/config/next-config-js/cssChunking">cssChunking</a> 옵션을 사용하여 CSS가 chunked 방식을 제어 할 수 있습니다.</li>
</ul>
<h2 id="development-vs-production">개발 vs 생산</h2>
<ul>
<li>개발 (<code>next dev</code>)에서 CSS 업데이트는 빠른 리프레시와 즉시 적용됩니다. <a href="#/docs/architecture/fast-refresh">↗ Fast Refresh</a></li>
<li>생산 (<code>next build</code>)에서 모든 CSS 파일은 여러 분화 및 코드 분할 <code>.css</code> 파일로 자동으로 결합되어 최소 CSS의 최소 금액을 루트로로드합니다.</li>
<li>CSS는 여전히 생산에서 JavaScript를 사용하지 않고 JavaScript가 빠른 새로 고침에 대한 개발에 필요합니다.</li>
<li>CSS 주문은 개발에서 다르게 행동 할 수 있으며, 항상 최종 CSS 순서를 확인하기 위해 빌드 (<code>next build</code>)를 확인하십시오.</li>
</ul>
<h2 id="next-steps">다음 단계</h2>
<p>이 페이지에서 언급된 기능에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/pages/guides/tailwind-v3-css">Tailwind CSS</a>: 테일윈드 CSS를 사용하여 Next.js 애플리케이션을 스타일링합니다.</li>
<li><a href="#/docs/pages/guides/sass">Sass</a>: Next.js 애플리케이션에서 Sass를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/pages/guides/css-in-js">CSS-in-JS</a>: 다음과 CSS-in-JS 라이브러리를 사용하세요.js</li>
</ul>
`,
  en: `<p>Next.js provides several ways to style your application using CSS, including:</p>
<ul>
<li><a href="#/docs/pages/getting-started/css#tailwind-css">Tailwind CSS</a></li>
<li><a href="#/docs/pages/getting-started/css#css-modules">CSS Modules</a></li>
<li><a href="#/docs/pages/getting-started/css#global-css">Global CSS</a></li>
<li><a href="#/docs/pages/getting-started/css#external-stylesheets">External Stylesheets</a></li>
<li><a href="#/docs/app/guides/sass">Sass</a></li>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a></li>
</ul>
<h2 id="tailwind-css">Tailwind CSS</h2>
<p><a href="https://tailwindcss.com/">Tailwind CSS</a> is a utility-first CSS framework that provides low-level utility classes to build custom designs.</p>
<p>Install Tailwind CSS and its Turbopack loader:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D tailwindcss @tailwindcss/turbopack</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D tailwindcss @tailwindcss/turbopack</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D tailwindcss @tailwindcss/turbopack</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D tailwindcss @tailwindcss/turbopack</code></pre>
<p>Add the loader to <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders"><code>turbopack.rules</code></a> in your <code>next.config</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

module.exports = nextConfig</code></pre>
<p>If you build with webpack (<code>--webpack</code>) or Rspack, install <code>@tailwindcss/postcss</code> instead of <code>@tailwindcss/turbopack</code>, skip the <code>turbopack.rules</code> entry, and add the PostCSS plugin to a <code>postcss.config.mjs</code> file:</p>
<pre data-lang='js title="postcss.config.mjs"'><code>export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>create-next-app</code> generates the Turbopack setup by default, and the PostCSS setup when you choose Rspack.</p>
</blockquote>
<p>Import Tailwind in your global CSS file:</p>
<pre data-lang='css title="styles/globals.css"'><code>@import 'tailwindcss';</code></pre>
<p>Import the CSS file in your <code>pages/_app.js</code> file:</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import '@/styles/globals.css'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>Now you can start using Tailwind's utility classes in your application:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>export default function Home() {
  return (
    &lt;main className="flex min-h-screen flex-col items-center justify-between p-24"&gt;
      &lt;h1 className="text-4xl font-bold"&gt;Welcome to Next.js!&lt;/h1&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export default function Home() {
  return (
    &lt;main className="flex min-h-screen flex-col items-center justify-between p-24"&gt;
      &lt;h1 className="text-4xl font-bold"&gt;Welcome to Next.js!&lt;/h1&gt;
    &lt;/main&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you need broader browser support for very old browsers, see the <a href="#/docs/app/guides/tailwind-v3-css">Tailwind CSS v3 setup instructions</a>.</p>
</blockquote>
<h2 id="css-modules">CSS Modules</h2>
<p>CSS Modules locally scope CSS by generating unique class names. This allows you to use the same class in different files without worrying about naming collisions.</p>
<p>To start using CSS Modules, create a new file with the extension <code>.module.css</code> and import it into any component inside the <code>pages</code> directory:</p>
<pre data-lang='css title="styles/blog.module.css"'><code>.blog {
  padding: 24px;
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/index.tsx"'><code>import styles from '@/styles/blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/index.js"'><code>import styles from '@/styles/blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<h2 id="global-css">Global CSS</h2>
<p>You can use global CSS to apply styles across your application.</p>
<p>Import the stylesheet in the <code>pages/_app.js</code> file to apply the styles to <strong>every route</strong> in your application:</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import '@/styles/global.css'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>Due to the global nature of stylesheets, and to avoid conflicts, you should import them inside <a href="#/docs/pages/building-your-application/routing/custom-app"><code>pages/_app.js</code></a>.</p>
<h2 id="external-stylesheets">External stylesheets</h2>
<p>Next.js allows you to import CSS files from a JavaScript file. This is possible because Next.js extends the concept of <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/import"><code>import</code></a> beyond JavaScript.</p>
<h3 id="import-styles-from-node_modules">Import styles from <code>node_modules</code></h3>
<p>Since Next.js <strong>9.5.4</strong>, importing a CSS file from <code>node_modules</code> is permitted anywhere in your application.</p>
<p>For global stylesheets, like <code>bootstrap</code> or <code>nprogress</code>, you should import the file inside <code>pages/_app.js</code>. For example:</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import 'bootstrap/dist/css/bootstrap.css'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>To import CSS required by a third-party component, you can do so in your component. For example:</p>
<pre data-lang='jsx title="components/example-dialog.js"'><code>import { useState } from 'react'
import { Dialog } from '@reach/dialog'
import VisuallyHidden from '@reach/visually-hidden'
import '@reach/dialog/styles.css'

function ExampleDialog(props) {
  const [showDialog, setShowDialog] = useState(false)
  const open = () =&gt; setShowDialog(true)
  const close = () =&gt; setShowDialog(false)

  return (
    &lt;div&gt;
      &lt;button onClick={open}&gt;Open Dialog&lt;/button&gt;
      &lt;Dialog isOpen={showDialog} onDismiss={close}&gt;
        &lt;button className="close-button" onClick={close}&gt;
          &lt;VisuallyHidden&gt;Close&lt;/VisuallyHidden&gt;
          &lt;span aria-hidden&gt;×&lt;/span&gt;
        &lt;/button&gt;
        &lt;p&gt;Hello there. I am a dialog&lt;/p&gt;
      &lt;/Dialog&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="ordering-and-merging">Ordering and Merging</h2>
<p>Next.js optimizes CSS during production builds by automatically chunking (merging) stylesheets. The <strong>order of your CSS</strong> depends on the <strong>order you import styles in your code</strong>.</p>
<p>For example, <code>base-button.module.css</code> will be ordered before <code>page.module.css</code> since <code>&lt;BaseButton&gt;</code> is imported before <code>page.module.css</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="page.tsx"'><code>import { BaseButton } from './base-button'
import styles from './page.module.css'

export default function Page() {
  return &lt;BaseButton className={styles.primary} /&gt;
}</code></pre>
<pre data-lang='tsx title="base-button.tsx"'><code>import styles from './base-button.module.css'

export function BaseButton() {
  return &lt;button className={styles.primary} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="page.js"'><code>import { BaseButton } from './base-button'
import styles from './page.module.css'

export default function Page() {
  return &lt;BaseButton className={styles.primary} /&gt;
}</code></pre>
<pre data-lang='jsx title="base-button.js"'><code>import styles from './base-button.module.css'

export function BaseButton() {
  return &lt;button className={styles.primary} /&gt;
}</code></pre>
<h3 id="recommendations">Recommendations</h3>
<p>To keep CSS ordering predictable:</p>
<ul>
<li>Try to contain CSS imports to a single JavaScript or TypeScript entry file</li>
<li>Import global styles and Tailwind stylesheets in the root of your application.</li>
<li><strong>Use Tailwind CSS</strong> for most styling needs as it covers common design patterns with utility classes.</li>
<li>Use CSS Modules for component-specific styles when Tailwind utilities aren't sufficient.</li>
<li>Use a consistent naming convention for your CSS modules. For example, using <code>&lt;name&gt;.module.css</code> over <code>&lt;name&gt;.tsx</code>.</li>
<li>Extract shared styles into shared components to avoid duplicate imports.</li>
<li>Turn off linters or formatters that auto-sort imports like ESLint’s <a href="https://eslint.org/docs/latest/rules/sort-imports"><code>sort-imports</code></a>.</li>
<li>You can use the <a href="#/docs/app/api-reference/config/next-config-js/cssChunking"><code>cssChunking</code></a> option in <code>next.config.js</code> to control how CSS is chunked.</li>
</ul>
<h2 id="development-vs-production">Development vs Production</h2>
<ul>
<li>In development (<code>next dev</code>), CSS updates apply instantly with <a href="#/docs/architecture/fast-refresh">Fast Refresh</a>.</li>
<li>In production (<code>next build</code>), all CSS files are automatically concatenated into <strong>many minified and code-split</strong> <code>.css</code> files, ensuring the minimal amount of CSS is loaded for a route.</li>
<li>CSS still loads with JavaScript disabled in production, but JavaScript is required in development for Fast Refresh.</li>
<li>CSS ordering can behave differently in development, always ensure to check the build (<code>next build</code>) to verify the final CSS order.</li>
</ul>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about the features mentioned in this page.</p>
<ul>
<li><a href="#/docs/pages/guides/tailwind-v3-css">Tailwind CSS</a>: Style your Next.js Application using Tailwind CSS.</li>
<li><a href="#/docs/pages/guides/sass">Sass</a>: Learn how to use Sass in your Next.js application.</li>
<li><a href="#/docs/pages/guides/css-in-js">CSS-in-JS</a>: Use CSS-in-JS libraries with Next.js</li>
</ul>
`
})
