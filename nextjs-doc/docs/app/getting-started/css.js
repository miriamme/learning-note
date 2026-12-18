registerDocument("/docs/app/getting-started/css", {
  ko: `<p>Next.js는 CSS를 사용하여 애플리케이션을 스타일링하는 여러 가지 방법을 제공합니다.</p>
<ul>
<li><a href="#/docs/app/getting-started/css#tailwind-css">Tailwind CSS</a></li>
<li><a href="#/docs/app/getting-started/css#css-modules">CSS 모듈</a></li>
<li><a href="#/docs/app/getting-started/css#global-css">Global CSS</a></li>
<li><a href="#/docs/app/getting-started/css#external-stylesheets">External Stylesheets</a></li>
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
<pre data-lang='css title="app/globals.css"'><code>@import 'tailwindcss';</code></pre>
<p>CSS 파일을 루트 레이아웃에 가져 오기 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import './globals.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>이제 애플리케이션에서 Tailwind의 유틸리티 클래스를 사용하여 시작할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return (
    &lt;main className="flex min-h-screen flex-col items-center justify-between p-24"&gt;
      &lt;h1 className="text-4xl font-bold"&gt;Welcome to Next.js!&lt;/h1&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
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
<p>CSS Modules를 사용하기 위해서는 확장 <code>.module.css</code>을 사용하여 새 파일을 만들고 <code>app</code> 디렉터리 내의 모든 컴포넌트에 가져 오기 :</p>
<pre data-lang='css title="app/blog/blog.module.css"'><code>.blog {
  padding: 24px;
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import styles from './blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import styles from './blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<h2 id="global-css">Global CSS</h2>
<p>애플리케이션을 통해 스타일을 적용 할 수 있는 글로벌 CSS를 사용할 수 있습니다.</p>
<p><code>app/global.css</code> 파일을 만들고 루트 레이아웃에 가져가서 애플리케이션에서 모든 경로에 스타일을 적용하십시오.</p>
<pre data-lang='css title="app/global.css"'><code>body {
  padding: 20px 20px 60px;
  max-width: 680px;
  margin: 0 auto;
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>// These styles apply to every route in the application
import './global.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>// These styles apply to every route in the application
import './global.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>글로벌 스타일은 <code>app</code> 디렉터리에 있는 모든 레이아웃, 페이지, 또는 컴포넌트로 가져올 수 있습니다. 그러나 Next.js가 React의 내장 지원이 Suspense와 통합되도록 스타일의 시트를 사용하므로 현재는 충돌로 이어질 수 있는 경로로 탐색하는 스타일 시트를 제거하지 않습니다. 글로벌 CSS(Slidwind's Base Styles), 컴포넌트 스타일링, <a href="#/docs/app/getting-started/css#css-modules">CSS 모듈</a>을 사용하여 필요한 경우 맞춤형 CSS를 사용할 수 있습니다. <a href="#/docs/app/getting-started/css#tailwind-css">↗ Tailwind CSS</a></p>
</blockquote>
<h2 id="external-stylesheets">외부 스타일 시트</h2>
<p>외부 패키지에 의해 출판 된 Stylesheets는 <code>app</code> 디렉터리에서 어디에서든지 가져올 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import 'bootstrap/dist/css/bootstrap.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body className="container"&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import 'bootstrap/dist/css/bootstrap.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body className="container"&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>React 19, <code>&lt;link rel="stylesheet" href="..." /&gt;</code>도 사용할 수 있습니다. 자세한 내용은 React <code>link</code> 문서를 참조하십시오. <a href="https://react.dev/reference/react-dom/components/link">↗ React link documentation</a></p>
</blockquote>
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
<p>가져온 스타일 시트는 서버 렌더링 HTML의 <code>&lt;head&gt;</code>에 연결되므로 브라우저는 첫 번째 페인트 전에 적용됩니다. 다음에 대한 하이드레이션 전에 플래시 방지를 참조하십시오. JS는 unstyled 내용 (FOUC)의 플래시를 피합니다. <a href="#/docs/app/guides/preventing-flash-before-hydration#stylesheets-and-fonts">↗ Preventing flash before hydration</a></p>
<h2 id="next-steps">다음 단계</h2>
<p>CSS를 애플리케이션에 사용할 수 있는 대안 방법에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/tailwind-v3-css">Tailwind CSS v3</a>: 브라우저 지원을위한 Tailwind CSS v3를 사용하여 Next.js 애플리케이션을 스타일링하십시오.</li>
<li><a href="#/docs/app/guides/sass">Sass</a>: Sass를 사용하여 Next.js 애플리케이션을 스타일링합니다.</li>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a>: 다음과 CSS-in-JS 라이브러리를 사용하세요.js</li>
</ul>
`,
  en: `<p>Next.js provides several ways to style your application using CSS, including:</p>
<ul>
<li><a href="#/docs/app/getting-started/css#tailwind-css">Tailwind CSS</a></li>
<li><a href="#/docs/app/getting-started/css#css-modules">CSS Modules</a></li>
<li><a href="#/docs/app/getting-started/css#global-css">Global CSS</a></li>
<li><a href="#/docs/app/getting-started/css#external-stylesheets">External Stylesheets</a></li>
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
<pre data-lang='css title="app/globals.css"'><code>@import 'tailwindcss';</code></pre>
<p>Import the CSS file in your root layout:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import './globals.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Now you can start using Tailwind's utility classes in your application:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return (
    &lt;main className="flex min-h-screen flex-col items-center justify-between p-24"&gt;
      &lt;h1 className="text-4xl font-bold"&gt;Welcome to Next.js!&lt;/h1&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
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
<p>To start using CSS Modules, create a new file with the extension <code>.module.css</code> and import it into any component inside the <code>app</code> directory:</p>
<pre data-lang='css title="app/blog/blog.module.css"'><code>.blog {
  padding: 24px;
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import styles from './blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import styles from './blog.module.css'

export default function Page() {
  return &lt;main className={styles.blog}&gt;&lt;/main&gt;
}</code></pre>
<h2 id="global-css">Global CSS</h2>
<p>You can use global CSS to apply styles across your application.</p>
<p>Create a <code>app/global.css</code> file and import it in the root layout to apply the styles to <strong>every route</strong> in your application:</p>
<pre data-lang='css title="app/global.css"'><code>body {
  padding: 20px 20px 60px;
  max-width: 680px;
  margin: 0 auto;
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>// These styles apply to every route in the application
import './global.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>// These styles apply to every route in the application
import './global.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Global styles can be imported into any layout, page, or component inside the <code>app</code> directory. However, since Next.js uses React's built-in support for stylesheets to integrate with Suspense, this currently does not remove stylesheets as you navigate between routes which can lead to conflicts. We recommend using global styles for <em>truly</em> global CSS (like Tailwind's base styles), <a href="#/docs/app/getting-started/css#tailwind-css">Tailwind CSS</a> for component styling, and <a href="#/docs/app/getting-started/css#css-modules">CSS Modules</a> for custom scoped CSS when needed.</p>
</blockquote>
<h2 id="external-stylesheets">External stylesheets</h2>
<p>Stylesheets published by external packages can be imported anywhere in the <code>app</code> directory, including colocated components:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import 'bootstrap/dist/css/bootstrap.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body className="container"&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import 'bootstrap/dist/css/bootstrap.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body className="container"&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In React 19, <code>&lt;link rel="stylesheet" href="..." /&gt;</code> can also be used. See the <a href="https://react.dev/reference/react-dom/components/link">React <code>link</code> documentation</a> for more information.</p>
</blockquote>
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
<p>Imported stylesheets are linked in the <code>&lt;head&gt;</code> of the server-rendered HTML, so the browser applies them before the first paint. See <a href="#/docs/app/guides/preventing-flash-before-hydration#stylesheets-and-fonts">Preventing flash before hydration</a> for how Next.js avoids a flash of unstyled content (FOUC).</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about the alternatives ways you can use CSS in your application.</p>
<ul>
<li><a href="#/docs/app/guides/tailwind-v3-css">Tailwind CSS v3</a>: Style your Next.js Application using Tailwind CSS v3 for broader browser support.</li>
<li><a href="#/docs/app/guides/sass">Sass</a>: Style your Next.js application using Sass.</li>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a>: Use CSS-in-JS libraries with Next.js</li>
</ul>
`
})
