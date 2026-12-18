registerDocument("/docs/app/getting-started/fonts", {
  ko: `<p><a href="#/docs/app/api-reference/components/font">next/font</a> 모듈은 자동으로 글꼴을 최적화하고 향상된 개인 정보 보호 및 성능을위한 외부 네트워크 요청을 제거합니다.</p>
<p>그것은 모든 글꼴 파일에 대 한 내장 자체 호스팅을 포함 합니다. 이것은 당신이 최적의 로드 웹 글꼴 레이아웃 이동 없이.</p>
<p><code>next/font</code>을 사용하기 위해서는 <a href="#/docs/app/getting-started/fonts#local-fonts">next/font/local</a> 또는 <a href="#/docs/app/getting-started/fonts#google-fonts">next/font/google</a>에서 가져가야하며 적절한 옵션으로 함수로 호출하고 글꼴을 적용하려는 요소의 <code>className</code>를 설정합니다. 예를 들어:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,3-5,9} title="app/layout.tsx"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,3-5,9} title="app/layout.js"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function Layout({ children }) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>글꼴은 사용 된 컴포넌트에 따라 다릅니다. 전체 애플리케이션에 글꼴을 적용하려면 <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">루트 레이아웃</a>에 추가하십시오.</p>
<p><code>next/font</code>이 비스타일 텍스트 (FOUT)의 플래시를 흡습하는 방법을 배우려면 글꼴로드가 흡음되기 전에 플래시를 방지합니다. <a href="#/docs/app/guides/preventing-flash-before-hydration#fonts">↗ Preventing flash before hydration</a></p>
<h2 id="google-fonts">Google 글꼴</h2>
<p>Google 글꼴을 자동으로 자동 호스팅 할 수 있습니다. 글꼴은 정적 자산과 같은 도메인에서 배포로 제공되며 사용자가 사이트를 방문 할 때 브라우저로 Google에 요청이 전송되지 않습니다.</p>
<p>Google 글꼴을 사용하여 시작하려면 <code>next/font/google</code>에서 선택한 글꼴을 가져야합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>우리는 최고의 성능과 유연성을 위해 가변 글꼴을 사용하는 것이 좋습니다. 그러나 변수 글꼴을 사용할 수 없다면 무게를 지정해야 합니다. <a href="https://fonts.google.com/variablefonts">↗ variable fonts</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/layout.tsx"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={roboto.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/layout.js"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={roboto.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h2 id="local-fonts">로컬 글꼴</h2>
<p>로컬 글꼴을 사용하려면 <code>next/font/local</code>에서 <code>localFont</code> 기능을 가져와 로컬 글꼴 파일의 <a href="#/docs/app/api-reference/components/font#src">src</a>를 지정하십시오. <code>localFont</code>이 호출되는 파일과 관련된 경로가 해결됩니다. 글꼴은 <a href="#/docs/app/api-reference/file-conventions/public-folder">public</a> 폴더 또는 <code>app</code> 폴더 내부에 위치 한 프로젝트를 어디에서든지 저장할 수 있습니다. 예를 들어, <code>app/fonts/</code>에 저장 된 글꼴을 사용하려면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import localFont from 'next/font/local'

const myFont = localFont({
  src: './my-font.woff2',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={myFont.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import localFont from 'next/font/local'

const myFont = localFont({
  src: './my-font.woff2',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={myFont.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>단 하나 글꼴 가족을 위한 여러 파일을 사용하려면 <code>src</code>은 배열이 될 수 있습니다.</p>
<pre data-lang="js"><code>const roboto = localFont({
  src: [
    {
      path: './Roboto-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './Roboto-Italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './Roboto-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './Roboto-BoldItalic.woff2',
      weight: '700',
      style: 'italic',
    },
  ],
})</code></pre>
<h2 id="api-reference">API 레퍼런스</h2>
<p>Next.js 글꼴의 전체 기능 설정에 대한 API 참조</p>
<ul>
<li>글꼴: 내장된 \`next/font\` 로드어를 가진 로딩 웹 글꼴 최적화. <a href="#/docs/app/api-reference/components/font">↗ Font</a></li>
</ul>
`,
  en: `<p>The <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a> module automatically optimizes your fonts and removes external network requests for improved privacy and performance.</p>
<p>It includes <strong>built-in self-hosting</strong> for any font file. This means you can optimally load web fonts with no layout shift.</p>
<p>To start using <code>next/font</code>, import it from <a href="#/docs/app/getting-started/fonts#local-fonts"><code>next/font/local</code></a> or <a href="#/docs/app/getting-started/fonts#google-fonts"><code>next/font/google</code></a>, call it as a function with the appropriate options, and set the <code>className</code> of the element you want to apply the font to. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,3-5,9} title="app/layout.tsx"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,3-5,9} title="app/layout.js"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function Layout({ children }) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Fonts are scoped to the component they're used in. To apply a font to your entire application, add it to the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">Root Layout</a>.</p>
<p>To learn how <code>next/font</code> reduces the flash of unstyled text (FOUT) while a font loads, see <a href="#/docs/app/guides/preventing-flash-before-hydration#fonts">Preventing flash before hydration</a>.</p>
<h2 id="google-fonts">Google fonts</h2>
<p>You can automatically self-host any Google Font. Fonts are included as static assets and served from the same domain as your deployment, meaning no requests are sent to Google by the browser when the user visits your site.</p>
<p>To start using a Google Font, import your chosen font from <code>next/font/google</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={geist.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>We recommend using <a href="https://fonts.google.com/variablefonts">variable fonts</a> for the best performance and flexibility. But if you can't use a variable font, you will need to specify a weight:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/layout.tsx"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={roboto.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/layout.js"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={roboto.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h2 id="local-fonts">Local fonts</h2>
<p>To use a local font, import the <code>localFont</code> function from <code>next/font/local</code> and specify the <a href="#/docs/app/api-reference/components/font#src"><code>src</code></a> of your local font file. The path is resolved relative to the file where <code>localFont</code> is called. Fonts can be stored anywhere in the project, including the <a href="#/docs/app/api-reference/file-conventions/public-folder"><code>public</code></a> folder or co-located inside the <code>app</code> folder. For example, to use a font stored in <code>app/fonts/</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import localFont from 'next/font/local'

const myFont = localFont({
  src: './my-font.woff2',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={myFont.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import localFont from 'next/font/local'

const myFont = localFont({
  src: './my-font.woff2',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={myFont.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>If you want to use multiple files for a single font family, <code>src</code> can be an array:</p>
<pre data-lang="js"><code>const roboto = localFont({
  src: [
    {
      path: './Roboto-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './Roboto-Italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './Roboto-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './Roboto-BoldItalic.woff2',
      weight: '700',
      style: 'italic',
    },
  ],
})</code></pre>
<h2 id="api-reference">API Reference</h2>
<p>See the API Reference for the full feature set of Next.js Font</p>
<ul>
<li><a href="#/docs/app/api-reference/components/font">Font</a>: Optimizing loading web fonts with the built-in \`next/font\` loaders.</li>
</ul>
`
})
