registerDocument("/docs/app/guides/tailwind-v3-css", {
  ko: `<p>이 가이드는 다음의 <a href="https://v3.tailwindcss.com/">Tailwind CSS v3</a>를 설치하는 방법을 통해 걸어갈 것입니다.</p>
<blockquote>
<p>알아 두기</p>
<p>최신 Tailwind 4 설정의 경우, Tailwind CSS 설정 지침을 참조하십시오. <a href="#/docs/app/getting-started/css#tailwind-css">↗ Tailwind CSS setup instructions</a></p>
</blockquote>
<h2 id="installing-tailwind-v3">Tailwind v3 설치</h2>
<p>Tailwind CSS 및 동료 의존성을 설치 한 다음 <code>init</code> 명령을 실행하여 <code>tailwind.config.js</code> 및 <code>postcss.config.js</code> 파일을 모두 생성합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D tailwindcss@^3 postcss autoprefixer
bunx tailwindcss init -p</code></pre>
<h2 id="configuring-tailwind-v3">Tailwind v3 구성</h2>
<p><code>tailwind.config.js</code> 파일에 템플릿 경로 구성:</p>
<pre data-lang='js title="tailwind.config.js"'><code>/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}</code></pre>
<p>글로벌 CSS 파일에 Tailwind 지시어를 추가하십시오.</p>
<pre data-lang='css title="app/globals.css"'><code>@tailwind base;
@tailwind components;
@tailwind utilities;</code></pre>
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
<h2 id="using-classes">클래스를 사용하여</h2>
<p>Tailwind CSS를 설치하고 글로벌 스타일을 추가한 후, 애플리케이션에서 Tailwind의 유틸리티 클래스를 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1 className="text-3xl font-bold underline"&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1 className="text-3xl font-bold underline"&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<h2 id="usage-with-turbopack">Turbopack과의 사용법</h2>
<p>Next.js 13.1의 경우, 테일윈 CSS 및 PostCSS는 <a href="https://turbo.build/pack/docs/features/css#tailwind-css">Turbopack</a>과 함께 지원됩니다.</p>
`,
  en: `<p>This guide will walk you through how to install <a href="https://v3.tailwindcss.com/">Tailwind CSS v3</a> in your Next.js application.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>For the latest Tailwind 4 setup, see the <a href="#/docs/app/getting-started/css#tailwind-css">Tailwind CSS setup instructions</a>.</p>
</blockquote>
<h2 id="installing-tailwind-v3">Installing Tailwind v3</h2>
<p>Install Tailwind CSS and its peer dependencies, then run the <code>init</code> command to generate both <code>tailwind.config.js</code> and <code>postcss.config.js</code> files:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D tailwindcss@^3 postcss autoprefixer
bunx tailwindcss init -p</code></pre>
<h2 id="configuring-tailwind-v3">Configuring Tailwind v3</h2>
<p>Configure your template paths in your <code>tailwind.config.js</code> file:</p>
<pre data-lang='js title="tailwind.config.js"'><code>/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}</code></pre>
<p>Add the Tailwind directives to your global CSS file:</p>
<pre data-lang='css title="app/globals.css"'><code>@tailwind base;
@tailwind components;
@tailwind utilities;</code></pre>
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
<h2 id="using-classes">Using classes</h2>
<p>After installing Tailwind CSS and adding the global styles, you can use Tailwind's utility classes in your application.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1 className="text-3xl font-bold underline"&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1 className="text-3xl font-bold underline"&gt;Hello, Next.js!&lt;/h1&gt;
}</code></pre>
<h2 id="usage-with-turbopack">Usage with Turbopack</h2>
<p>As of Next.js 13.1, Tailwind CSS and PostCSS are supported with <a href="https://turbo.build/pack/docs/features/css#tailwind-css">Turbopack</a>.</p>
`
})
