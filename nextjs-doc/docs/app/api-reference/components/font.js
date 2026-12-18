registerDocument("/docs/app/api-reference/components/font", {
  ko: `<p><a href="#/docs/app/api-reference/components/font">next/font</a>은 자동으로 글꼴 (사용자 정의 글꼴 포함)을 최적화하고 개선 된 개인 정보 보호 및 성능을위한 외부 네트워크 요청을 제거합니다.</p>
<p>그것은 내장된 자동 자체 호스팅을 포함 하 여 모든 글꼴 파일. 이것은 당신이 최적의 로드 웹 글꼴 레이아웃 이동 없이. <a href="https://web.dev/articles/cls">↗ layout shift</a></p>
<p>또한 모든 <a href="https://fonts.google.com/">Google 글꼴</a>을 편리하게 사용할 수 있습니다. CSS 및 글꼴 파일은 정적 자산의 나머지와 함께 빌드 시간과 자체 호스팅에 다운로드됩니다. 브라우저로 Google에 요청이 전송되지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>😀 시계</p>
<p><code>next/font</code> → YouTube (6 분)을 사용하는 것에 대해 자세히 알아보세요. <a href="https://www.youtube.com/watch?v=L8_98i_bMMA">↗ YouTube (6 minutes)</a></p>
</blockquote>
<h2 id="reference">레퍼런스</h2>
<table>
<thead>
<tr>
<th>키</th>
<th><code>font/google</code></th>
<th><code>font/local</code></th>
<th>타입</th>
<th>필수</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/font#src"><code>src</code></a></td>
<td>✗</td>
<td>✓</td>
<td>문자열 또는 Objects의 배열</td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#weight"><code>weight</code></a></td>
<td>✓</td>
<td>✓</td>
<td>문자열 또는 배열</td>
<td>Required/Optional</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#style"><code>style</code></a></td>
<td>✓</td>
<td>✓</td>
<td>문자열 또는 배열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#subsets"><code>subsets</code></a></td>
<td>✓</td>
<td>✗</td>
<td>문자열의 배열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#axes"><code>axes</code></a></td>
<td>✓</td>
<td>✗</td>
<td>문자열의 배열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#display"><code>display</code></a></td>
<td>✓</td>
<td>✓</td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#preload"><code>preload</code></a></td>
<td>✓</td>
<td>✓</td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#fallback"><code>fallback</code></a></td>
<td>✓</td>
<td>✓</td>
<td>문자열의 배열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#adjustfontfallback"><code>adjustFontFallback</code></a></td>
<td>✓</td>
<td>✓</td>
<td>Boolean 또는 String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#variable"><code>variable</code></a></td>
<td>✓</td>
<td>✓</td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#declarations"><code>declarations</code></a></td>
<td>✗</td>
<td>✓</td>
<td>Objects의 배열</td>
<td>-</td>
</tr>
</tbody></table>
<h3 id="src"><code>src</code></h3>
<p>글꼴의 경로는 문자열 또는 객체의 배열 (<code>Array&lt;{path: string, weight?: string, style?: string}&gt;</code>)과 같은 유형의 객체의 경로는 글꼴 로더 함수가 호출되는 디렉터리에 관계.</p>
<p><code>next/font/local</code>에서 사용하는</p>
<ul>
<li>필수</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>src:'./fonts/my-font.woff2'</code> <code>my-font.woff2</code>는 <code>app</code> 디렉터리에 <code>fonts</code>라는 디렉터리에 배치됩니다.</li>
<li><code>src:[{path: './inter/Inter-Thin.ttf', weight: '100',},{path: './inter/Inter-Regular.ttf',weight: '400',},{path: './inter/Inter-Bold-Italic.ttf', weight: '700',style: 'italic',},]</code></li>
<li><code>src:'../styles/fonts/my-font.ttf'</code>를 사용하여 <code>app/page.tsx</code>에 호출되는 경우 <code>my-font.ttf</code>는 프로젝트의 루트에서 <code>styles/fonts</code>에 배치됩니다.</li>
</ul>
<h3 id="weight"><code>weight</code></h3>
<p>다음 가능성과 글꼴 <a href="https://fonts.google.com/knowledge/glossary/weight">weight</a> :</p>
<ul>
<li>특정 폰트 또는 변수 글꼴의 범위에 사용할 수 있는 무게의 가능한 값과 문자열 <a href="https://fonts.google.com/variablefonts">↗ variable</a></li>
<li>글꼴이 변수 google 글꼴이 아닌 경우 무게 값의 배열. 그것은 <code>next/font/google</code>에만 적용됩니다. <a href="https://fonts.google.com/variablefonts">↗ variable google font</a></li>
</ul>
<p><code>next/font/google</code> 및 <code>next/font/local</code>에서 사용</p>
<ul>
<li>사용중인 글꼴이 변수가 아닌 경우 <a href="https://fonts.google.com/variablefonts">↗ variable</a></li>
</ul>
<p>Examples:</p>
<ul>
<li><code>weight: '400'</code>: 단 하나 무게 가치를 위한 문자열 - 글꼴 <a href="https://fonts.google.com/specimen/Inter?query=inter">Inter</a>를 위해, 가능한 값은 <code>'100'</code>, <code>'200'</code>, <code>'300'</code>, <code>'400'</code>, <code>'500'</code>, <code>'600'</code>, <code>'700'</code>, <code>'800'</code>, <code>'900'</code> 또는 <code>'variable'</code>가 기본인 <code>'variable'</code>입니다)</li>
<li><code>weight: '100 900'</code>: <code>100</code>와 <code>900</code> 사이의 범위에 대한 문자열을 변수 글꼴</li>
<li><code>weight: ['100','400','900']</code>: 비 변수 글꼴에 대한 3 가능한 값의 배열</li>
</ul>
<h3 id="style"><code>style</code></h3>
<p>다음 가능성과 글꼴 <a href="https://developer.mozilla.org/docs/Web/CSS/font-style">style</a> :</p>
<ul>
<li><code>'normal'</code>의 기본 값과 문자열 값 <a href="https://developer.mozilla.org/docs/Web/CSS/font-style#values">↗ value</a></li>
<li>글꼴이 변수 google 글꼴이 아닌 경우 스타일 값의 배열. 그것은 <code>next/font/google</code>에만 적용됩니다. <a href="https://fonts.google.com/variablefonts">↗ variable google font</a></li>
</ul>
<p><code>next/font/google</code> 및 <code>next/font/local</code>에서 사용</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>style: 'italic'</code>: 문자열 - <code>normal</code> 또는 <code>italic</code> <code>next/font/google</code></li>
<li><code>style: 'oblique'</code>: 문자열 - <code>next/font/local</code>에 대한 모든 값을 가져갈 수 있지만 표준 글꼴 스타일로 올 것으로 예상됩니다. <a href="https://developer.mozilla.org/docs/Web/CSS/font-style">↗ standard font styles</a></li>
<li><code>style: ['italic','normal']</code>: <code>next/font/google</code>의 2값의 배열 - 값은 <code>normal</code> 및 <code>italic</code>에서 입니다.</li>
</ul>
<h3 id="subsets"><code>subsets</code></h3>
<p>글꼴 <a href="https://fonts.google.com/knowledge/glossary/subsetting">subsets</a>은 각 하위 세트의 이름으로 문자열 값의 배열에 의해 정의됩니다. <code>subsets</code>을 통해 지정된 글꼴은 <a href="#/docs/app/api-reference/components/font#preload">preload</a> 옵션이 true일 때 <code>preload</code> 태그가 머리에 삽입됩니다. <a href="#/docs/app/api-reference/components/font#specifying-a-subset">↗ preloaded</a></p>
<p><code>next/font/google</code>에서 사용하는</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>subsets: ['latin']</code>: 서브셋 <code>latin</code>와 어레이</li>
</ul>
<p>글꼴에 대한 Google 글꼴 페이지의 모든 하위 세트 목록을 찾을 수 있습니다.</p>
<h3 id="axes"><code>axes</code></h3>
<p>일부 변수 글꼴에는 추가 <code>axes</code>이 포함되어 있습니다. 기본적으로 글꼴 무게 만 파일 크기를 유지하도록 포함됩니다. <code>axes</code>의 가능한 값은 특정 글꼴에 달려 있습니다.</p>
<p><code>next/font/google</code>에서 사용하는</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>axes: ['slnt']</code>: <code>Inter</code> 가변 글꼴에 대한 값 <code>slnt</code>와 배열은 <code>slnt</code>를 <code>axes</code>로 추가하는 것을 여기에서 볼 수 있습니다. Google 변수 글꼴 페이지에 필터를 사용하여 글꼴에 대한 가능한 <code>axes</code> 값을 찾을 수 있으며 <code>axes</code> 이외의 <code>wght</code>를 찾고 있습니다. <a href="https://fonts.google.com/variablefonts?vfquery=inter#font-families">↗ here</a> <a href="https://fonts.google.com/variablefonts#font-families">↗ Google variable fonts page</a></li>
</ul>
<h3 id="display"><code>display</code></h3>
<p><code>'auto'</code>, <code>'block'</code>, <code>'swap'</code>, <code>'fallback'</code> 또는 <code>'optional'</code>의 가능한 문자열 값과 <a href="https://developer.mozilla.org/docs/Web/CSS/@font-face/font-display">display</a> 글꼴 <code>'swap'</code>. <a href="https://developer.mozilla.org/docs/Web/CSS/@font-face/font-display#values">↗ values</a></p>
<p><code>next/font</code>이 불면증 텍스트 (FOUT)의 플래시를 줄이는 방법을 위해 하이드레이션 전에 플래시를 방지하십시오. <a href="#/docs/app/guides/preventing-flash-before-hydration#fonts">↗ Preventing flash before hydration</a></p>
<p><code>next/font/google</code> 및 <code>next/font/local</code>에서 사용</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>display: 'optional'</code>: <code>optional</code> 값에 할당된 문자열</li>
</ul>
<h3 id="preload"><code>preload</code></h3>
<p>글꼴이 사전 로드되거나 그렇지 않다는 것을 지정하는 불린 값. 기본값은 <code>true</code>입니다. <a href="#/docs/app/api-reference/components/font#preloading">↗ preloaded</a></p>
<p>모든 글꼴 파일은이 설정을 공유합니다. <code>@font-face</code> 규칙의 단일 그룹이 1 <code>font-family</code>로되어 있기 때문에.</p>
<p><code>next/font/google</code> 및 <code>next/font/local</code>에서 사용</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>preload: false</code></li>
</ul>
<h3 id="fallback"><code>fallback</code></h3>
<p>글꼴이 로드될 수 없는 경우를 사용하는 fallback 글꼴. 기본값이 없는 fallback 글꼴의 문자열의 배열.</p>
<ul>
<li>선택 사항</li>
</ul>
<p><code>next/font/google</code> 및 <code>next/font/local</code>에서 사용</p>
<p>Examples:</p>
<ul>
<li><code>fallback: ['system-ui', 'arial']</code>: <code>system-ui</code> 또는 <code>arial</code>에 fallback 글꼴을 설정하는 배열</li>
</ul>
<h3 id="adjustfontfallback"><code>adjustFontFallback</code></h3>
<ul>
<li><code>next/font/google</code>: 자동적인 fallback 글꼴이 <a href="https://web.dev/cls/">Cumulative Layout Shift</a>를 줄이기 위해 사용되어야 하는 boolean 값입니다. 기본값은 <code>true</code>입니다.</li>
<li><code>next/font/local</code>: 자동적인 미백 글꼴이 <a href="https://web.dev/cls/">Cumulative Layout Shift</a>를 줄이기 위해 사용되어야 하는지 세트를 놓는 문자열 또는 불린 <code>false</code> 값. 가능한 값은 <code>'Arial'</code>, <code>'Times New Roman'</code> 또는 <code>false</code>입니다. 기본값은 <code>'Arial'</code>입니다.</li>
</ul>
<p><code>next/font/google</code> 및 <code>next/font/local</code>에서 사용</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>adjustFontFallback: false</code>: <code>next/font/google</code>를 위해</li>
<li><code>adjustFontFallback: 'Times New Roman'</code>: <code>next/font/local</code>를 위해</li>
</ul>
<h3 id="variable"><code>variable</code></h3>
<p>CSS 변수 메소드를 적용하면 스타일이 CSS 변수 메소드에 적용된 경우 CSS 변수 이름을 정의하는 문자열 값. <a href="#/docs/app/api-reference/components/font#css-variables">↗ CSS variable method</a></p>
<p><code>next/font/google</code> 및 <code>next/font/local</code>에서 사용</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>variable: '--my-font'</code>: CSS 변수 <code>--my-font</code>는 선언</li>
</ul>
<h3 id="declarations"><code>declarations</code></h3>
<p>생성된 <code>@font-face</code>을 더 정의하는 글꼴 얼굴 <a href="https://developer.mozilla.org/docs/Web/CSS/@font-face#descriptors">descriptor</a> 키값 쌍의 배열.</p>
<p><code>font-family</code> 설정은 다음 이름을 대체합니다.js 생성. 내보내기 된 일정과 동일하게 값을 유지, 그래서 <code>className</code> 및 CSS 변수 참조 같은 가족.</p>
<pre data-lang='ts title="app/fonts.ts"'><code>import localFont from 'next/font/local'

export const myFont = localFont({
  src: './my-font.woff2',
  declarations: [{ prop: 'font-family', value: 'myFont' }],
})</code></pre>
<p><code>next/font/local</code>에서 사용하는</p>
<ul>
<li>선택 사항</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>declarations: [{ prop: 'ascent-override', value: '90%' }]</code></li>
</ul>
<h2 id="examples">예제</h2>
<h2 id="google-fonts">Google 글꼴</h2>
<p>Google 글꼴을 사용하려면 <code>next/font/google</code>에서 함수로 가져가십시오. 우리는 최고의 성능과 유연성을 위해 가변 글꼴을 사용하는 것이 좋습니다. <a href="https://fonts.google.com/variablefonts">↗ variable fonts</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>변수 글꼴을 사용하지 않으면 무게를 지정해야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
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
<pre data-lang='jsx title="app/layout.js"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={roboto.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>배열을 사용하여 여러 가지 무게 및 / 또는 스타일을 지정할 수 있습니다.</p>
<pre data-lang='jsx title="app/layout.js"'><code>const roboto = Roboto({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
})</code></pre>
<blockquote>
<p>알아 두기</p>
<p>여러 단어로 글꼴 이름에 대한 하위 코어 (_)를 사용합니다. E.g. <code>Roboto Mono</code>은 <code>Roboto_Mono</code>로 가져올 수 있습니다.</p>
</blockquote>
<h3 id="specifying-a-subset">하위 세트 지정</h3>
<p>Google 글꼴은 자동으로 하위 설정입니다. 이 폰트 파일의 크기를 감소시키고 성능을 향상시킵니다. <a href="#/docs/app/api-reference/components/font#preload">preload</a>을 원할 수 있는 이 하위 세트를 정의해야 합니다. <code>preload</code>이 <code>true</code>가 경고에 발생하면 어떤 하위셋을 지정하는 데 실패합니다. <a href="https://fonts.google.com/knowledge/glossary/subsetting">↗ subset</a></p>
<p>함수 호출에 추가하여 수행 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>const inter = Inter({ subsets: ['latin'] })</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>const inter = Inter({ subsets: ['latin'] })</code></pre>
<p>더 많은 정보를 위한 <a href="#/docs/app/api-reference/components/font">Font API Reference</a>를 보세요.</p>
<h2 id="using-multiple-fonts">여러 글꼴을 사용하여</h2>
<p>애플리케이션에 여러 글꼴을 가져올 수 있습니다. 걸릴 수있는 두 가지 방법이 있습니다.</p>
<p>첫 번째 접근법은 글꼴을 내보내는 유틸리티 기능을 만들고, 그것을 가져오기하고, 필요한 <code>className</code>을 적용합니다. 이것은 글꼴이 렌더링 될 때만 사전로드됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/fonts.ts"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
})</code></pre>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { inter } from './fonts'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { roboto_mono } from './fonts'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1 className={roboto_mono.className}&gt;My page&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/fonts.js"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
})</code></pre>
<pre data-lang='jsx title="app/layout.js"'><code>import { inter } from './fonts'

export default function Layout({ children }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { roboto_mono } from './fonts'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1 className={roboto_mono.className}&gt;My page&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>위의 예에서 <code>Inter</code>은 전 세계적으로 적용되며 <code>Roboto Mono</code>는 필요에 따라 가져오기 및 적용 할 수 있습니다.</p>
<p>또는 CSS 변수를 만들 수 있으며 선호 CSS 솔루션으로 사용 할 수 있습니다. <a href="#/docs/app/api-reference/components/font#variable">↗ CSS variable</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={\`\${inter.variable} \${roboto_mono.variable}\`}&gt;
      &lt;body&gt;
        &lt;h1&gt;My App&lt;/h1&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={\`\${inter.variable} \${roboto_mono.variable}\`}&gt;
      &lt;body&gt;
        &lt;h1&gt;My App&lt;/h1&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='css title="app/global.css"'><code>html {
  font-family: var(--font-inter);
}

h1 {
  font-family: var(--font-roboto-mono);
}</code></pre>
<p>위의 예에서 <code>Inter</code>은 전 세계적으로 적용되며 <code>&lt;h1&gt;</code> 태그는 <code>Roboto Mono</code>로 스타일링됩니다.</p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p>각 새 글꼴이 추가 리소스이기 때문에 여러 글꼴을 사용하여 클라이언트가 다운로드 할 수 있습니다.</p>
</blockquote>
<h3 id="local-fonts">Local Fonts</h3>
<p><code>next/font/local</code> 가져 오기 및 로컬 글꼴 파일의 <code>src</code>를 지정합니다. 우리는 최고의 성능과 유연성을 위해 가변 글꼴을 사용하는 것이 좋습니다. <a href="https://fonts.google.com/variablefonts">↗ variable fonts</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import localFont from 'next/font/local'

// Font files can be colocated inside of \`app\`
const myFont = localFont({
  src: './my-font.woff2',
  display: 'swap',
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

// Font files can be colocated inside of \`app\`
const myFont = localFont({
  src: './my-font.woff2',
  display: 'swap',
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
<p>더 많은 정보를 위한 <a href="#/docs/app/api-reference/components/font">Font API Reference</a>를 보세요.</p>
<h3 id="with-tailwind-css">Tailwind CSS와</h3>
<p><code>next/font</code>은 CSS 변수를 사용하여 <a href="https://tailwindcss.com/">Tailwind CSS</a>와 완벽하게 통합합니다. <a href="#/docs/app/api-reference/components/font#css-variables">↗ CSS variables</a></p>
<p>아래 예에서 <code>Inter</code>과 <code>Roboto_Mono</code> 폰트를 <code>next/font/google</code> (Google Font 또는 Local Font를 사용할 수 있습니다). <code>variable</code> 옵션을 사용하여 CSS <code>variable</code> 이름을 정의하고 <code>inter</code> 및 <code>roboto_mono</code>와 같은 이러한 글꼴을 각각 정의합니다. 그런 다음 <code>inter.variable</code> 및 <code>roboto_mono.variable</code>을 HTML 문서에서 CSS 변수를 포함 시키십시오.</p>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;html&gt;</code> 또는 <code>&lt;body&gt;</code> 태그에 이러한 변수를 추가할 수 있습니다., 당신의 선호도에 따라, 스타일링 요구 사항 또는 프로젝트 요구 사항.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html
      lang="en"
      className={\`\${inter.variable} \${roboto_mono.variable} antialiased\`}
    &gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
})

export default function RootLayout({ children }) {
  return (
    &lt;html
      lang="en"
      className={\`\${inter.variable} \${roboto_mono.variable} antialiased\`}
    &gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>마지막으로, 당신의 Tailwind CSS 설정에 CSS 변수를 추가하십시오. <a href="#/docs/app/getting-started/css#tailwind-css">↗ Tailwind CSS config</a></p>
<pre data-lang='css title="global.css"'><code>@import 'tailwindcss';

@theme inline {
  --font-sans: var(--font-inter);
  --font-mono: var(--font-roboto-mono);
}</code></pre>
<h3 id="tailwind-css-v3">Tailwind CSS v3</h3>
<pre data-lang='js title="tailwind.config.js"'><code>/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)'],
        mono: ['var(--font-roboto-mono)'],
      },
    },
  },
  plugins: [],
}</code></pre>
<p>이제 <code>font-sans</code>과 <code>font-mono</code> 유틸리티 클래스를 사용하여 글꼴을 구성 할 수 있습니다.</p>
<pre data-lang="html"><code>&lt;p class="font-sans ..."&gt;The quick brown fox ...&lt;/p&gt;
&lt;p class="font-mono ..."&gt;The quick brown fox ...&lt;/p&gt;</code></pre>
<h3 id="applying-styles">적용 스타일</h3>
<p>세 가지 방법으로 글꼴 스타일을 적용 할 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/components/font#classname"><code>className</code></a></li>
<li><a href="#/docs/app/api-reference/components/font#style-1"><code>style</code></a></li>
<li><a href="#/docs/app/api-reference/components/font#css-variables">CSS 변수</a></li>
</ul>
<h4 id="classname"><code>className</code></h4>
<p>로드된 글꼴에 대한 읽기 전용 CSS <code>className</code>을 반환하여 HTML 요소로 전달됩니다.</p>
<pre data-lang="tsx"><code>&lt;p className={inter.className}&gt;Hello, Next.js!&lt;/p&gt;</code></pre>
<h4 id="style-1"><code>style</code></h4>
<p>로드된 글꼴에 대한 읽기 전용 CSS <code>style</code> 개체를 반환하여 <code>style.fontFamily</code>를 포함한 HTML 요소로 전달하여 글꼴 가족 이름과 fallback 글꼴에 액세스합니다.</p>
<pre data-lang="tsx"><code>&lt;p style={inter.style}&gt;Hello World&lt;/p&gt;</code></pre>
<h4 id="css-variables">CSS 변수</h4>
<p>외부 스타일 시트에 스타일을 설정하고 추가 옵션을 지정하려면 CSS 변수 방법을 사용하십시오.</p>
<p>글꼴을 가져올뿐만 아니라 CSS 변수가 정의되고 다음과 같이 글꼴 로더 객체의 변수 옵션을 설정하는 CSS 파일을 가져올 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Inter } from 'next/font/google'
import styles from '../styles/component.module.css'

const inter = Inter({
  variable: '--font-inter',
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Inter } from 'next/font/google'
import styles from '../styles/component.module.css'

const inter = Inter({
  variable: '--font-inter',
})</code></pre>
<p>글꼴을 사용하려면, 텍스트의 부모 컨테이너의 <code>className</code>을 설정하면 글꼴 로더의 변수 값과 외부 CSS 파일에서 스타일 속성에 텍스트의 <code>className</code>을 스타일로 지정합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;main className={inter.variable}&gt;
  &lt;p className={styles.text}&gt;Hello World&lt;/p&gt;
&lt;/main&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>&lt;main className={inter.variable}&gt;
  &lt;p className={styles.text}&gt;Hello World&lt;/p&gt;
&lt;/main&gt;</code></pre>
<p><code>text</code> 선택기 클래스를 <code>component.module.css</code> CSS 파일에 정의합니다.</p>
<pre data-lang='css title="styles/component.module.css"'><code>.text {
  font-family: var(--font-inter);
  font-weight: 200;
  font-style: italic;
}</code></pre>
<p>위의 예에서 텍스트 <code>Hello World</code>은 <code>Inter</code> 글꼴과 <code>font-weight: 200</code> 및 <code>font-style: italic</code>로 생성 된 글꼴이 떨어지는 것을 사용하여 스타일링됩니다.</p>
<h3 id="using-a-font-definitions-file">글꼴 정의 파일을 사용하여</h3>
<p><code>localFont</code> 또는 Google 글꼴 함수를 호출하는 때마다 글꼴은 애플리케이션에 한 인스턴스로 호스팅됩니다. 따라서, 여러 곳에서 동일한 글꼴을 사용해야 할 경우, 당신은 한 곳에서로드하고 필요한 관련 글꼴 개체를 가져야합니다. 이것은 글꼴 정의 파일을 사용하여 수행됩니다.</p>
<p>예를 들어, 앱 디렉터리의 루트에서 <code>styles</code> 폴더에 <code>fonts.ts</code> 파일을 생성합니다.</p>
<p>그런 다음 글꼴 정의를 다음과 같이 지정하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="styles/fonts.ts"'><code>import { Inter, Lora, Source_Sans_3 } from 'next/font/google'
import localFont from 'next/font/local'

// define your variable fonts
const inter = Inter()
const lora = Lora()
// define 2 weights of a non-variable font
const sourceCodePro400 = Source_Sans_3({ weight: '400' })
const sourceCodePro700 = Source_Sans_3({ weight: '700' })
// define a custom local font where GreatVibes-Regular.ttf is stored in the styles folder
const greatVibes = localFont({ src: './GreatVibes-Regular.ttf' })

export { inter, lora, sourceCodePro400, sourceCodePro700, greatVibes }</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="styles/fonts.js"'><code>import { Inter, Lora, Source_Sans_3 } from 'next/font/google'
import localFont from 'next/font/local'

// define your variable fonts
const inter = Inter()
const lora = Lora()
// define 2 weights of a non-variable font
const sourceCodePro400 = Source_Sans_3({ weight: '400' })
const sourceCodePro700 = Source_Sans_3({ weight: '700' })
// define a custom local font where GreatVibes-Regular.ttf is stored in the styles folder
const greatVibes = localFont({ src: './GreatVibes-Regular.ttf' })

export { inter, lora, sourceCodePro400, sourceCodePro700, greatVibes }</code></pre>
<p>이제 다음과 같이 코드를 정의할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { inter, lora, sourceCodePro700, greatVibes } from '../styles/fonts'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p className={inter.className}&gt;Hello world using Inter font&lt;/p&gt;
      &lt;p style={lora.style}&gt;Hello world using Lora font&lt;/p&gt;
      &lt;p className={sourceCodePro700.className}&gt;
        Hello world using Source_Sans_3 font with weight 700
      &lt;/p&gt;
      &lt;p className={greatVibes.className}&gt;My title in Great Vibes font&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { inter, lora, sourceCodePro700, greatVibes } from '../styles/fonts'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p className={inter.className}&gt;Hello world using Inter font&lt;/p&gt;
      &lt;p style={lora.style}&gt;Hello world using Lora font&lt;/p&gt;
      &lt;p className={sourceCodePro700.className}&gt;
        Hello world using Source_Sans_3 font with weight 700
      &lt;/p&gt;
      &lt;p className={greatVibes.className}&gt;My title in Great Vibes font&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>코드를 글꼴 정의에 쉽게 접근하려면 <code>tsconfig.json</code> 또는 <code>jsconfig.json</code> 파일에서 경로 별명을 다음과 같이 정의할 수 있습니다.</p>
<pre data-lang='json title="tsconfig.json"'><code>{
  "compilerOptions": {
    "paths": {
      "@/fonts": ["./styles/fonts"]
    }
  }
}</code></pre>
<p>이제 다음과 같이 글꼴 정의를 가져올 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import { greatVibes, sourceCodePro400 } from '@/fonts'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/about/page.js"'><code>import { greatVibes, sourceCodePro400 } from '@/fonts'</code></pre>
<h3 id="preloading">Preloading</h3>
<p>글꼴 기능이 사이트의 페이지에 호출되면 전 세계적으로 사용할 수 없으며 모든 경로에 사전로드되지 않습니다. Rather, 글꼴은 사용중인 파일 유형에 따라 관련 경로에 사전로드됩니다.</p>
<ul>
<li>독특한 페이지라면 그 페이지의 독특한 경로에 사전로드됩니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ unique page</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a>이 있다면, 레이아웃에 의해 감싸는 모든 경로에 미리로드됩니다.</li>
<li>루트 레이아웃이라면 모든 루트에 사전 로드됩니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></li>
</ul>
<h2 id="version-changes">버전 변경</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.2.0</code></td>
<td><code>@next/font</code>는 <code>next/font</code>로 이름을 변경했습니다. 설치가 더 이상 필요하지 않습니다.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>@next/font</code> 추가되었습니다.</td>
</tr>
</tbody></table>
`,
  en: `<p><a href="#/docs/app/api-reference/components/font"><code>next/font</code></a> automatically optimizes your fonts (including custom fonts) and removes external network requests for improved privacy and performance.</p>
<p>It includes <strong>built-in automatic self-hosting</strong> for any font file. This means you can optimally load web fonts with no <a href="https://web.dev/articles/cls">layout shift</a>.</p>
<p>You can also conveniently use all <a href="https://fonts.google.com/">Google Fonts</a>. CSS and font files are downloaded at build time and self-hosted with the rest of your static assets. <strong>No requests are sent to Google by the browser.</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>🎥 Watch:</strong></p>
<p>Learn more about using <code>next/font</code> → <a href="https://www.youtube.com/watch?v=L8_98i_bMMA">YouTube (6 minutes)</a>.</p>
</blockquote>
<h2 id="reference">Reference</h2>
<table>
<thead>
<tr>
<th>Key</th>
<th><code>font/google</code></th>
<th><code>font/local</code></th>
<th>Type</th>
<th>Required</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/font#src"><code>src</code></a></td>
<td>✗</td>
<td>✓</td>
<td>String or Array of Objects</td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#weight"><code>weight</code></a></td>
<td>✓</td>
<td>✓</td>
<td>String or Array</td>
<td>Required/Optional</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#style"><code>style</code></a></td>
<td>✓</td>
<td>✓</td>
<td>String or Array</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#subsets"><code>subsets</code></a></td>
<td>✓</td>
<td>✗</td>
<td>Array of Strings</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#axes"><code>axes</code></a></td>
<td>✓</td>
<td>✗</td>
<td>Array of Strings</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#display"><code>display</code></a></td>
<td>✓</td>
<td>✓</td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#preload"><code>preload</code></a></td>
<td>✓</td>
<td>✓</td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#fallback"><code>fallback</code></a></td>
<td>✓</td>
<td>✓</td>
<td>Array of Strings</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#adjustfontfallback"><code>adjustFontFallback</code></a></td>
<td>✓</td>
<td>✓</td>
<td>Boolean or String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#variable"><code>variable</code></a></td>
<td>✓</td>
<td>✓</td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/font#declarations"><code>declarations</code></a></td>
<td>✗</td>
<td>✓</td>
<td>Array of Objects</td>
<td>-</td>
</tr>
</tbody></table>
<h3 id="src"><code>src</code></h3>
<p>The path of the font file as a string or an array of objects (with type <code>Array&lt;{path: string, weight?: string, style?: string}&gt;</code>) relative to the directory where the font loader function is called.</p>
<p>Used in <code>next/font/local</code></p>
<ul>
<li>Required</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>src:'./fonts/my-font.woff2'</code> where <code>my-font.woff2</code> is placed in a directory named <code>fonts</code> inside the <code>app</code> directory</li>
<li><code>src:[{path: './inter/Inter-Thin.ttf', weight: '100',},{path: './inter/Inter-Regular.ttf',weight: '400',},{path: './inter/Inter-Bold-Italic.ttf', weight: '700',style: 'italic',},]</code></li>
<li>if the font loader function is called in <code>app/page.tsx</code> using <code>src:'../styles/fonts/my-font.ttf'</code>, then <code>my-font.ttf</code> is placed in <code>styles/fonts</code> at the root of the project</li>
</ul>
<h3 id="weight"><code>weight</code></h3>
<p>The font <a href="https://fonts.google.com/knowledge/glossary/weight"><code>weight</code></a> with the following possibilities:</p>
<ul>
<li>A string with possible values of the weights available for the specific font or a range of values if it's a <a href="https://fonts.google.com/variablefonts">variable</a> font</li>
<li>An array of weight values if the font is not a <a href="https://fonts.google.com/variablefonts">variable google font</a>. It applies to <code>next/font/google</code> only.</li>
</ul>
<p>Used in <code>next/font/google</code> and <code>next/font/local</code></p>
<ul>
<li>Required if the font being used is <strong>not</strong> <a href="https://fonts.google.com/variablefonts">variable</a></li>
</ul>
<p>Examples:</p>
<ul>
<li><code>weight: '400'</code>: A string for a single weight value - for the font <a href="https://fonts.google.com/specimen/Inter?query=inter"><code>Inter</code></a>, the possible values are <code>'100'</code>, <code>'200'</code>, <code>'300'</code>, <code>'400'</code>, <code>'500'</code>, <code>'600'</code>, <code>'700'</code>, <code>'800'</code>, <code>'900'</code> or <code>'variable'</code> where <code>'variable'</code> is the default)</li>
<li><code>weight: '100 900'</code>: A string for the range between <code>100</code> and <code>900</code> for a variable font</li>
<li><code>weight: ['100','400','900']</code>: An array of 3 possible values for a non variable font</li>
</ul>
<h3 id="style"><code>style</code></h3>
<p>The font <a href="https://developer.mozilla.org/docs/Web/CSS/font-style"><code>style</code></a> with the following possibilities:</p>
<ul>
<li>A string <a href="https://developer.mozilla.org/docs/Web/CSS/font-style#values">value</a> with default value of <code>'normal'</code></li>
<li>An array of style values if the font is not a <a href="https://fonts.google.com/variablefonts">variable google font</a>. It applies to <code>next/font/google</code> only.</li>
</ul>
<p>Used in <code>next/font/google</code> and <code>next/font/local</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>style: 'italic'</code>: A string - it can be <code>normal</code> or <code>italic</code> for <code>next/font/google</code></li>
<li><code>style: 'oblique'</code>: A string - it can take any value for <code>next/font/local</code> but is expected to come from <a href="https://developer.mozilla.org/docs/Web/CSS/font-style">standard font styles</a></li>
<li><code>style: ['italic','normal']</code>: An array of 2 values for <code>next/font/google</code> - the values are from <code>normal</code> and <code>italic</code></li>
</ul>
<h3 id="subsets"><code>subsets</code></h3>
<p>The font <a href="https://fonts.google.com/knowledge/glossary/subsetting"><code>subsets</code></a> defined by an array of string values with the names of each subset you would like to be <a href="#/docs/app/api-reference/components/font#specifying-a-subset">preloaded</a>. Fonts specified via <code>subsets</code> will have a link preload tag injected into the head when the <a href="#/docs/app/api-reference/components/font#preload"><code>preload</code></a> option is true, which is the default.</p>
<p>Used in <code>next/font/google</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>subsets: ['latin']</code>: An array with the subset <code>latin</code></li>
</ul>
<p>You can find a list of all subsets on the Google Fonts page for your font.</p>
<h3 id="axes"><code>axes</code></h3>
<p>Some variable fonts have extra <code>axes</code> that can be included. By default, only the font weight is included to keep the file size down. The possible values of <code>axes</code> depend on the specific font.</p>
<p>Used in <code>next/font/google</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>axes: ['slnt']</code>: An array with value <code>slnt</code> for the <code>Inter</code> variable font which has <code>slnt</code> as additional <code>axes</code> as shown <a href="https://fonts.google.com/variablefonts?vfquery=inter#font-families">here</a>. You can find the possible <code>axes</code> values for your font by using the filter on the <a href="https://fonts.google.com/variablefonts#font-families">Google variable fonts page</a> and looking for axes other than <code>wght</code></li>
</ul>
<h3 id="display"><code>display</code></h3>
<p>The font <a href="https://developer.mozilla.org/docs/Web/CSS/@font-face/font-display"><code>display</code></a> with possible string <a href="https://developer.mozilla.org/docs/Web/CSS/@font-face/font-display#values">values</a> of <code>'auto'</code>, <code>'block'</code>, <code>'swap'</code>, <code>'fallback'</code> or <code>'optional'</code> with default value of <code>'swap'</code>.</p>
<p>See <a href="#/docs/app/guides/preventing-flash-before-hydration#fonts">Preventing flash before hydration</a> for how <code>next/font</code> reduces a flash of unstyled text (FOUT).</p>
<p>Used in <code>next/font/google</code> and <code>next/font/local</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>display: 'optional'</code>: A string assigned to the <code>optional</code> value</li>
</ul>
<h3 id="preload"><code>preload</code></h3>
<p>A boolean value that specifies whether the font should be <a href="#/docs/app/api-reference/components/font#preloading">preloaded</a> or not. The default is <code>true</code>.</p>
<p>Every font file a call loads shares this setting, because they become a single group of <code>@font-face</code> rules with one <code>font-family</code>.</p>
<p>Used in <code>next/font/google</code> and <code>next/font/local</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>preload: false</code></li>
</ul>
<h3 id="fallback"><code>fallback</code></h3>
<p>The fallback font to use if the font cannot be loaded. An array of strings of fallback fonts with no default.</p>
<ul>
<li>Optional</li>
</ul>
<p>Used in <code>next/font/google</code> and <code>next/font/local</code></p>
<p>Examples:</p>
<ul>
<li><code>fallback: ['system-ui', 'arial']</code>: An array setting the fallback fonts to <code>system-ui</code> or <code>arial</code></li>
</ul>
<h3 id="adjustfontfallback"><code>adjustFontFallback</code></h3>
<ul>
<li>For <code>next/font/google</code>: A boolean value that sets whether an automatic fallback font should be used to reduce <a href="https://web.dev/cls/">Cumulative Layout Shift</a>. The default is <code>true</code>.</li>
<li>For <code>next/font/local</code>: A string or boolean <code>false</code> value that sets whether an automatic fallback font should be used to reduce <a href="https://web.dev/cls/">Cumulative Layout Shift</a>. The possible values are <code>'Arial'</code>, <code>'Times New Roman'</code> or <code>false</code>. The default is <code>'Arial'</code>.</li>
</ul>
<p>Used in <code>next/font/google</code> and <code>next/font/local</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>adjustFontFallback: false</code>: for <code>next/font/google</code></li>
<li><code>adjustFontFallback: 'Times New Roman'</code>: for <code>next/font/local</code></li>
</ul>
<h3 id="variable"><code>variable</code></h3>
<p>A string value to define the CSS variable name to be used if the style is applied with the <a href="#/docs/app/api-reference/components/font#css-variables">CSS variable method</a>.</p>
<p>Used in <code>next/font/google</code> and <code>next/font/local</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>variable: '--my-font'</code>: The CSS variable <code>--my-font</code> is declared</li>
</ul>
<h3 id="declarations"><code>declarations</code></h3>
<p>An array of font face <a href="https://developer.mozilla.org/docs/Web/CSS/@font-face#descriptors">descriptor</a> key-value pairs that define the generated <code>@font-face</code> further.</p>
<p>Setting <code>font-family</code> replaces the name Next.js generates. Keep the value the same as the exported constant, so <code>className</code> and the CSS variable reference the same family.</p>
<pre data-lang='ts title="app/fonts.ts"'><code>import localFont from 'next/font/local'

export const myFont = localFont({
  src: './my-font.woff2',
  declarations: [{ prop: 'font-family', value: 'myFont' }],
})</code></pre>
<p>Used in <code>next/font/local</code></p>
<ul>
<li>Optional</li>
</ul>
<p>Examples:</p>
<ul>
<li><code>declarations: [{ prop: 'ascent-override', value: '90%' }]</code></li>
</ul>
<h2 id="examples">Examples</h2>
<h2 id="google-fonts">Google Fonts</h2>
<p>To use a Google font, import it from <code>next/font/google</code> as a function. We recommend using <a href="https://fonts.google.com/variablefonts">variable fonts</a> for the best performance and flexibility.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter } from 'next/font/google'

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>If you can't use a variable font, you will <strong>need to specify a weight</strong>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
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
<pre data-lang='jsx title="app/layout.js"'><code>import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={roboto.className}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>You can specify multiple weights and/or styles by using an array:</p>
<pre data-lang='jsx title="app/layout.js"'><code>const roboto = Roboto({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
})</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use an underscore (_) for font names with multiple words. E.g. <code>Roboto Mono</code> should be imported as <code>Roboto_Mono</code>.</p>
</blockquote>
<h3 id="specifying-a-subset">Specifying a subset</h3>
<p>Google Fonts are automatically <a href="https://fonts.google.com/knowledge/glossary/subsetting">subset</a>. This reduces the size of the font file and improves performance. You'll need to define which of these subsets you want to preload. Failing to specify any subsets while <a href="#/docs/app/api-reference/components/font#preload"><code>preload</code></a> is <code>true</code> will result in a warning.</p>
<p>This can be done by adding it to the function call:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>const inter = Inter({ subsets: ['latin'] })</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>const inter = Inter({ subsets: ['latin'] })</code></pre>
<p>View the <a href="#/docs/app/api-reference/components/font">Font API Reference</a> for more information.</p>
<h2 id="using-multiple-fonts">Using Multiple Fonts</h2>
<p>You can import and use multiple fonts in your application. There are two approaches you can take.</p>
<p>The first approach is to create a utility function that exports a font, imports it, and applies its <code>className</code> where needed. This ensures the font is preloaded only when it's rendered:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/fonts.ts"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
})</code></pre>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { inter } from './fonts'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { roboto_mono } from './fonts'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1 className={roboto_mono.className}&gt;My page&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/fonts.js"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
})</code></pre>
<pre data-lang='jsx title="app/layout.js"'><code>import { inter } from './fonts'

export default function Layout({ children }) {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { roboto_mono } from './fonts'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1 className={roboto_mono.className}&gt;My page&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>In the example above, <code>Inter</code> will be applied globally, and <code>Roboto Mono</code> can be imported and applied as needed.</p>
<p>Alternatively, you can create a <a href="#/docs/app/api-reference/components/font#variable">CSS variable</a> and use it with your preferred CSS solution:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en" className={\`\${inter.variable} \${roboto_mono.variable}\`}&gt;
      &lt;body&gt;
        &lt;h1&gt;My App&lt;/h1&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" className={\`\${inter.variable} \${roboto_mono.variable}\`}&gt;
      &lt;body&gt;
        &lt;h1&gt;My App&lt;/h1&gt;
        &lt;div&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='css title="app/global.css"'><code>html {
  font-family: var(--font-inter);
}

h1 {
  font-family: var(--font-roboto-mono);
}</code></pre>
<p>In the example above, <code>Inter</code> will be applied globally, and any <code>&lt;h1&gt;</code> tags will be styled with <code>Roboto Mono</code>.</p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p>Use multiple fonts conservatively since each new font is an additional resource the client has to download.</p>
</blockquote>
<h3 id="local-fonts">Local Fonts</h3>
<p>Import <code>next/font/local</code> and specify the <code>src</code> of your local font file. We recommend using <a href="https://fonts.google.com/variablefonts">variable fonts</a> for the best performance and flexibility.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import localFont from 'next/font/local'

// Font files can be colocated inside of \`app\`
const myFont = localFont({
  src: './my-font.woff2',
  display: 'swap',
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

// Font files can be colocated inside of \`app\`
const myFont = localFont({
  src: './my-font.woff2',
  display: 'swap',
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
<p>View the <a href="#/docs/app/api-reference/components/font">Font API Reference</a> for more information.</p>
<h3 id="with-tailwind-css">With Tailwind CSS</h3>
<p><code>next/font</code> integrates seamlessly with <a href="https://tailwindcss.com/">Tailwind CSS</a> using <a href="#/docs/app/api-reference/components/font#css-variables">CSS variables</a>.</p>
<p>In the example below, we use the <code>Inter</code> and <code>Roboto_Mono</code> fonts from <code>next/font/google</code> (you can use any Google Font or Local Font). Use the <code>variable</code> option to define a CSS variable name, such as <code>inter</code> and <code>roboto_mono</code> for these fonts, respectively. Then, apply <code>inter.variable</code> and <code>roboto_mono.variable</code> to include the CSS variables in your HTML document.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can add these variables to the <code>&lt;html&gt;</code> or <code>&lt;body&gt;</code> tag, depending on your preference, styling needs or project requirements.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html
      lang="en"
      className={\`\${inter.variable} \${roboto_mono.variable} antialiased\`}
    &gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
})

export default function RootLayout({ children }) {
  return (
    &lt;html
      lang="en"
      className={\`\${inter.variable} \${roboto_mono.variable} antialiased\`}
    &gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Finally, add the CSS variable to your <a href="#/docs/app/getting-started/css#tailwind-css">Tailwind CSS config</a>:</p>
<pre data-lang='css title="global.css"'><code>@import 'tailwindcss';

@theme inline {
  --font-sans: var(--font-inter);
  --font-mono: var(--font-roboto-mono);
}</code></pre>
<h3 id="tailwind-css-v3">Tailwind CSS v3</h3>
<pre data-lang='js title="tailwind.config.js"'><code>/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)'],
        mono: ['var(--font-roboto-mono)'],
      },
    },
  },
  plugins: [],
}</code></pre>
<p>You can now use the <code>font-sans</code> and <code>font-mono</code> utility classes to apply the font to your elements.</p>
<pre data-lang="html"><code>&lt;p class="font-sans ..."&gt;The quick brown fox ...&lt;/p&gt;
&lt;p class="font-mono ..."&gt;The quick brown fox ...&lt;/p&gt;</code></pre>
<h3 id="applying-styles">Applying Styles</h3>
<p>You can apply the font styles in three ways:</p>
<ul>
<li><a href="#/docs/app/api-reference/components/font#classname"><code>className</code></a></li>
<li><a href="#/docs/app/api-reference/components/font#style-1"><code>style</code></a></li>
<li><a href="#/docs/app/api-reference/components/font#css-variables">CSS Variables</a></li>
</ul>
<h4 id="classname"><code>className</code></h4>
<p>Returns a read-only CSS <code>className</code> for the loaded font to be passed to an HTML element.</p>
<pre data-lang="tsx"><code>&lt;p className={inter.className}&gt;Hello, Next.js!&lt;/p&gt;</code></pre>
<h4 id="style-1"><code>style</code></h4>
<p>Returns a read-only CSS <code>style</code> object for the loaded font to be passed to an HTML element, including <code>style.fontFamily</code> to access the font family name and fallback fonts.</p>
<pre data-lang="tsx"><code>&lt;p style={inter.style}&gt;Hello World&lt;/p&gt;</code></pre>
<h4 id="css-variables">CSS Variables</h4>
<p>If you would like to set your styles in an external style sheet and specify additional options there, use the CSS variable method.</p>
<p>In addition to importing the font, also import the CSS file where the CSS variable is defined and set the variable option of the font loader object as follows:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Inter } from 'next/font/google'
import styles from '../styles/component.module.css'

const inter = Inter({
  variable: '--font-inter',
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Inter } from 'next/font/google'
import styles from '../styles/component.module.css'

const inter = Inter({
  variable: '--font-inter',
})</code></pre>
<p>To use the font, set the <code>className</code> of the parent container of the text you would like to style to the font loader's <code>variable</code> value and the <code>className</code> of the text to the <code>styles</code> property from the external CSS file.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;main className={inter.variable}&gt;
  &lt;p className={styles.text}&gt;Hello World&lt;/p&gt;
&lt;/main&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>&lt;main className={inter.variable}&gt;
  &lt;p className={styles.text}&gt;Hello World&lt;/p&gt;
&lt;/main&gt;</code></pre>
<p>Define the <code>text</code> selector class in the <code>component.module.css</code> CSS file as follows:</p>
<pre data-lang='css title="styles/component.module.css"'><code>.text {
  font-family: var(--font-inter);
  font-weight: 200;
  font-style: italic;
}</code></pre>
<p>In the example above, the text <code>Hello World</code> is styled using the <code>Inter</code> font and the generated font fallback with <code>font-weight: 200</code> and <code>font-style: italic</code>.</p>
<h3 id="using-a-font-definitions-file">Using a font definitions file</h3>
<p>Every time you call the <code>localFont</code> or Google font function, that font will be hosted as one instance in your application. Therefore, if you need to use the same font in multiple places, you should load it in one place and import the related font object where you need it. This is done using a font definitions file.</p>
<p>For example, create a <code>fonts.ts</code> file in a <code>styles</code> folder at the root of your app directory.</p>
<p>Then, specify your font definitions as follows:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="styles/fonts.ts"'><code>import { Inter, Lora, Source_Sans_3 } from 'next/font/google'
import localFont from 'next/font/local'

// define your variable fonts
const inter = Inter()
const lora = Lora()
// define 2 weights of a non-variable font
const sourceCodePro400 = Source_Sans_3({ weight: '400' })
const sourceCodePro700 = Source_Sans_3({ weight: '700' })
// define a custom local font where GreatVibes-Regular.ttf is stored in the styles folder
const greatVibes = localFont({ src: './GreatVibes-Regular.ttf' })

export { inter, lora, sourceCodePro400, sourceCodePro700, greatVibes }</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="styles/fonts.js"'><code>import { Inter, Lora, Source_Sans_3 } from 'next/font/google'
import localFont from 'next/font/local'

// define your variable fonts
const inter = Inter()
const lora = Lora()
// define 2 weights of a non-variable font
const sourceCodePro400 = Source_Sans_3({ weight: '400' })
const sourceCodePro700 = Source_Sans_3({ weight: '700' })
// define a custom local font where GreatVibes-Regular.ttf is stored in the styles folder
const greatVibes = localFont({ src: './GreatVibes-Regular.ttf' })

export { inter, lora, sourceCodePro400, sourceCodePro700, greatVibes }</code></pre>
<p>You can now use these definitions in your code as follows:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { inter, lora, sourceCodePro700, greatVibes } from '../styles/fonts'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p className={inter.className}&gt;Hello world using Inter font&lt;/p&gt;
      &lt;p style={lora.style}&gt;Hello world using Lora font&lt;/p&gt;
      &lt;p className={sourceCodePro700.className}&gt;
        Hello world using Source_Sans_3 font with weight 700
      &lt;/p&gt;
      &lt;p className={greatVibes.className}&gt;My title in Great Vibes font&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { inter, lora, sourceCodePro700, greatVibes } from '../styles/fonts'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p className={inter.className}&gt;Hello world using Inter font&lt;/p&gt;
      &lt;p style={lora.style}&gt;Hello world using Lora font&lt;/p&gt;
      &lt;p className={sourceCodePro700.className}&gt;
        Hello world using Source_Sans_3 font with weight 700
      &lt;/p&gt;
      &lt;p className={greatVibes.className}&gt;My title in Great Vibes font&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>To make it easier to access the font definitions in your code, you can define a path alias in your <code>tsconfig.json</code> or <code>jsconfig.json</code> files as follows:</p>
<pre data-lang='json title="tsconfig.json"'><code>{
  "compilerOptions": {
    "paths": {
      "@/fonts": ["./styles/fonts"]
    }
  }
}</code></pre>
<p>You can now import any font definition as follows:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import { greatVibes, sourceCodePro400 } from '@/fonts'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/about/page.js"'><code>import { greatVibes, sourceCodePro400 } from '@/fonts'</code></pre>
<h3 id="preloading">Preloading</h3>
<p>When a font function is called on a page of your site, it is not globally available and preloaded on all routes. Rather, the font is only preloaded on the related routes based on the type of file where it is used:</p>
<ul>
<li>If it's a <a href="#/docs/app/api-reference/file-conventions/page">unique page</a>, it is preloaded on the unique route for that page.</li>
<li>If it's a <a href="#/docs/app/api-reference/file-conventions/layout">layout</a>, it is preloaded on all the routes wrapped by the layout.</li>
<li>If it's the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>, it is preloaded on all routes.</li>
</ul>
<h2 id="version-changes">Version Changes</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.2.0</code></td>
<td><code>@next/font</code> renamed to <code>next/font</code>. Installation no longer required.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>@next/font</code> was added.</td>
</tr>
</tbody></table>
`
})
