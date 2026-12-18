registerDocument("/docs/app/api-reference/functions/generate-viewport", {
  ko: `<p>정적 <code>viewport</code> 객체 또는 동적 <code>generateViewport</code> 함수를 가진 페이지의 초기 <code>viewport</code>을 사용자 정의할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>viewport</code> 객체와 <code>generateViewport</code> 함수 내보내기는 Server 컴포넌트에서만 지원됩니다.</li>
<li><code>viewport</code> 객체와 <code>generateViewport</code> 함수를 모두 같은 경로 세그먼트에서 내보내지 못합니다.</li>
<li><code>metadata</code> 내보내기을 마이그레이션하는 경우 <a href="#/docs/app/guides/upgrading/codemods#metadata-to-viewport-export">metadata-to-viewport-export codemod</a>를 사용하여 변경 사항을 업데이트 할 수 있습니다.</li>
</ul>
</blockquote>
<h2 id="the-viewport-object"><code>viewport</code> 객체</h2>
<p><code>viewport</code> 옵션을 정의하려면 <code>layout.jsx</code> 또는 <code>page.jsx</code> 파일에서 <code>viewport</code> 객체를 내보내십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: 'black',
}

export default function Page() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  themeColor: 'black',
}

export default function Page() {}</code></pre>
<h2 id="generateviewport-function"><code>generateViewport</code> 기능</h2>
<p><code>generateViewport</code>은 <code>Viewport</code> 객체를 하나 이상의 viewport 필드를 반환해야 합니다. <a href="#/docs/app/api-reference/functions/generate-viewport#viewport-fields">↗ Viewport object</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>export function generateViewport({ params }) {
  return {
    themeColor: '...',
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export function generateViewport({ params }) {
  return {
    themeColor: '...',
  }
}</code></pre>
<p>TypeScript에서 <code>params</code> 인수는 <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper">PageProps&lt;'/route'&gt;</a> 또는 <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper">LayoutProps&lt;'/route'&gt;</a>를 통해 <code>generateViewport</code>가 정의된 경우 입력할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>viewport</code>이 요청 정보에 의존하지 않으면 <code>generateViewport</code>보다 정적 <a href="#/docs/app/api-reference/functions/generate-viewport#the-viewport-object">viewport 객체</a>를 사용하여 정의해야 합니다.</li>
</ul>
</blockquote>
<h2 id="viewport-fields">Viewport Fields</h2>
<p>Viewport 필드는 viewport, 테마 색상 및 색상 구성 메타 태그를 구성합니다.</p>
<h3 id="themecolor"><code>themeColor</code></h3>
<p><code>themeColor</code>는 <code>theme-color</code> 메타 태그를 설정합니다. 다른 조건을 위해 다른 색상을 제공 미디어 쿼리를 사용합니다.</p>
<p><a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta/name/theme-color">theme-color</a>에 대해 자세히 알아보기.</p>
<p>간단한 테마 색상</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: 'black',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  themeColor: 'black',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="theme-color" content="black" /&gt;</code></pre>
<p>미디어 속성</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'cyan' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'cyan' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="theme-color" media="(prefers-color-scheme: light)" content="cyan" /&gt;
&lt;meta name="theme-color" media="(prefers-color-scheme: dark)" content="black" /&gt;</code></pre>
<p><code>themeColor</code>은 색상 문자열, <code>{ color: string, media?: string }</code> 디지터 또는 원고의 배열을 허용합니다.</p>
<h3 id="width-initialscale-maximumscale-and-userscalable"><code>width</code>, <code>initialScale</code>, <code>maximumScale</code> 및 <code>userScalable</code></h3>
<p>Next.js는 <code>width: 'device-width'</code>과 <code>initialScale: 1</code>를 기본적으로 설정합니다. <code>viewport</code> 내보내기 또는 <code>generateViewport</code> 반환 값은 필드에만 제공됩니다. Omitted 필드는 상속 또는 기본 값을 유지합니다. 기본 <code>initial-scale</code> 지침을 제거하려면 <code>initialScale: undefined</code>을 설정합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta
  name="viewport"
  content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
/&gt;</code></pre>
<p>Next.js는 이러한 레이아웃 필드를 받아들입니다. 지침과 브라우저 지원에 대한 <code>viewport</code> 참조를 참조하십시오. <a href="https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meta/name/viewport">↗ viewport reference</a></p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td>폭, 높이</td>
<td><code>string</code> 또는 <code>number</code></td>
</tr>
<tr>
<td><code>initialScale</code>, 최소 통계, 최대 통계</td>
<td><code>number</code></td>
</tr>
<tr>
<td><code>userScalable</code></td>
<td><code>boolean</code> (단위 <code>yes</code> 또는 <code>no</code>)</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/functions/generate-viewport#viewportfit"><code>viewportFit</code></a></td>
<td><code>'auto'</code>, <code>'contain'</code> 또는 <code>'cover'</code></td>
</tr>
<tr>
<td><code>interactiveWidget</code></td>
<td><code>'resizes-visual'</code>, <code>'resizes-content'</code> 또는 <code>'overlays-content'</code></td>
</tr>
</tbody></table>
<h3 id="viewportfit"><code>viewportFit</code></h3>
<p><code>viewportFit</code>는 viewport 메타 태그에서 <code>viewport-fit</code> 지시어를 설정합니다.</p>
<p><code>'cover'</code>을 사용하여 장치 디스플레이를 채우십시오. CSS를 사용하여 디스플레이 컷 아웃의 내용이 명확하게 유지하도록 설정된 변수를 보호합니다. <a href="https://developer.mozilla.org/docs/Web/CSS/env#parameters">↗ safe area inset variables</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  viewportFit: 'cover',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  viewportFit: 'cover',
}</code></pre>
<p>기본 <code>width</code>과 <code>initialScale</code> 값은 유지됩니다.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta
  name="viewport"
  content="width=device-width, initial-scale=1, viewport-fit=cover"
/&gt;</code></pre>
<h3 id="colorscheme"><code>colorScheme</code></h3>
<p><code>colorScheme</code>는 <code>color-scheme</code> 메타 태그를 설정합니다.</p>
<p><a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta/name#:~:text=color%2Dscheme%3A%20specifies,of%20the%20following%3A">color-scheme</a>에 대해 자세히 알아보기.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  colorScheme: 'dark',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  colorScheme: 'dark',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="color-scheme" content="dark" /&gt;</code></pre>
<p><code>colorScheme</code>는 <code>'normal'</code>, <code>'light'</code>, <code>'dark'</code>, <code>'light dark'</code>, <code>'dark light'</code> 또는 <code>'only light'</code>을 허용합니다.</p>
<h2 id="with-cache-components">캐시 컴포넌트와</h2>
<p><a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>가 활성화되면 <code>generateViewport</code>은 다른 컴포넌트와 동일한 규칙을 따릅니다. viewport가 실행 시간 데이터 (<code>cookies()</code>, <code>headers()</code>, <code>params</code>, <code>searchParams</code>)에 액세스하거나 uncached 데이터 fetching을 수행하면 시간을 요청할 수 있습니다.</p>
<p>메타데이터와는 달리, 뷰포트는 초기 페이지로드 UI에 영향을 끼치지 못합니다. <code>generateViewport</code>가 시간을 요청할 경우, 페이지를 해결할 때까지 차단해야 합니다.</p>
<p>viewport가 외부 데이터에 의존하지만 실행되지 않는 경우, <code>use cache</code>을 사용하십시오.</p>
<pre data-lang='tsx highlight={2} title="app/layout.tsx"'><code>export async function generateViewport() {
  'use cache'
  const { width, initialScale } = await db.query('viewport-size')
  return { width, initialScale }
}</code></pre>
<p>viewport가 정품적으로 실행 시간 데이터를 필요로한다면 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계에서 문서를 <code>&lt;body&gt;</code>을 감싸고 완전히 동적 렌더링을 허용하십시오.</p>
<pre data-lang='tsx highlight={1,13,17} title="app/layout.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'

export async function generateViewport() {
  const cookieJar = await cookies()
  return {
    themeColor: cookieJar.get('theme-color')?.value,
  }
}

export default function RootLayout({ children }) {
  return (
    &lt;Suspense fallback={null}&gt;
      &lt;html&gt;
        &lt;body&gt;{children}&lt;/body&gt;
      &lt;/html&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>이 경계의 빈 fallback은 볼 수 있는 초기 로딩 상태를 허용한다. <a href="#/docs/app/guides/streaming#choosing-a-fallback">↗ empty fallback</a></p>
<p>또는 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant = false</a>과 즉시 탐색 검증의 세그먼트를 선택합니다. 경로는 모든 요청과 탐색 블록을 렌더링 할 때까지 다음과 같습니다.</p>
<pre data-lang='tsx highlight={1,3} title="app/dashboard/layout.tsx"'><code>import { cookies } from 'next/headers'

export const instant = false

export async function generateViewport() {
  const cookieJar = await cookies()
  return {
    themeColor: cookieJar.get('theme-color')?.value,
  }
}

export default function DashboardLayout({ children }) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p><code>instant = false</code> 설정은 그 밖으로 내보내기 세그먼트 만 선택. Descendant 세그먼트는 여전히 글로벌 기본으로 검증됩니다. 다음을 참조하십시오.js는 <code>generateViewport()</code>의 실행 시간 데이터를 수정 옵션, 거래 오프 및 하위 트리 전체 선택 아웃의 전체 세트에 대해 보여줍니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-viewport-runtime">↗ Next.js encountered runtime data in generateViewport()</a></p>
<blockquote>
<p>알아 두기</p>
<p>여러 루트 레이아웃을 사용하여 특정 경로에 완전히 동적 뷰 포트를 격리하고, 여전히 애플리케이션에 다른 루트를 넣는 동안 정적 쉘을 생성합니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ multiple root layouts</a></p>
</blockquote>
<h2 id="types">유형</h2>
<p><code>Viewport</code> 타입을 사용하여 <code>Viewport</code> 객체에 유형 안전을 추가할 수 있습니다. IDE에서 내장 TypeScript 플러그인을 사용하는 경우 수동으로 유형을 추가할 필요가 없지만 원하는 경우 여전히 명시적으로 추가할 수 있습니다. <a href="#/docs/app/api-reference/config/typescript">↗ built-in TypeScript plugin</a></p>
<h3 id="viewport-object"><code>viewport</code> 객체</h3>
<pre data-lang="tsx"><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: 'black',
}</code></pre>
<h3 id="generateviewport-function-1"><code>generateViewport</code> 기능</h3>
<h4 id="regular-function">정규 함수</h4>
<pre data-lang="tsx"><code>import type { Viewport } from 'next'

export function generateViewport(): Viewport {
  return {
    themeColor: 'black',
  }
}</code></pre>
<h4 id="with-segment-props">세그먼트 props와</h4>
<pre data-lang="tsx"><code>import type { Viewport } from 'next'

type Props = {
  params: Promise&lt;{ id: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export function generateViewport({ params, searchParams }: Props): Viewport {
  return {
    themeColor: 'black',
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<h4 id="javascript-projects">JavaScript Projects</h4>
<p>JavaScript 프로젝트의 경우, JSDoc을 사용하여 유형의 안전을 추가할 수 있습니다.</p>
<pre data-lang="js"><code>/** @type {import("next").Viewport} */
export const viewport = {
  themeColor: 'black',
}</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.0.0</code></td>
<td><code>viewport</code> 및 <code>generateViewport</code> 도입.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>Metadata API 옵션 보기.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: 메타데이터 파일 형식의 API 문서.</li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>You can customize the initial viewport of the page with the static <code>viewport</code> object or the dynamic <code>generateViewport</code> function.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>viewport</code> object and <code>generateViewport</code> function exports are <strong>only supported in Server Components</strong>.</li>
<li>You cannot export both the <code>viewport</code> object and <code>generateViewport</code> function from the same route segment.</li>
<li>If you're coming from migrating <code>metadata</code> exports, you can use <a href="#/docs/app/guides/upgrading/codemods#metadata-to-viewport-export">metadata-to-viewport-export codemod</a> to update your changes.</li>
</ul>
</blockquote>
<h2 id="the-viewport-object">The <code>viewport</code> object</h2>
<p>To define the viewport options, export a <code>viewport</code> object from a <code>layout.jsx</code> or <code>page.jsx</code> file.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: 'black',
}

export default function Page() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  themeColor: 'black',
}

export default function Page() {}</code></pre>
<h2 id="generateviewport-function"><code>generateViewport</code> function</h2>
<p><code>generateViewport</code> should return a <a href="#/docs/app/api-reference/functions/generate-viewport#viewport-fields"><code>Viewport</code> object</a> containing one or more viewport fields.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>export function generateViewport({ params }) {
  return {
    themeColor: '...',
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export function generateViewport({ params }) {
  return {
    themeColor: '...',
  }
}</code></pre>
<p>In TypeScript, the <code>params</code> argument can be typed via <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper"><code>PageProps&lt;'/route'&gt;</code></a> or <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper"><code>LayoutProps&lt;'/route'&gt;</code></a> depending on where <code>generateViewport</code> is defined.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If the viewport doesn't depend on request information, it should be defined using the static <a href="#/docs/app/api-reference/functions/generate-viewport#the-viewport-object"><code>viewport</code> object</a> rather than <code>generateViewport</code>.</li>
</ul>
</blockquote>
<h2 id="viewport-fields">Viewport Fields</h2>
<p>Viewport fields configure the viewport, theme color, and color scheme meta tags.</p>
<h3 id="themecolor"><code>themeColor</code></h3>
<p><code>themeColor</code> sets the <code>theme-color</code> meta tag. Use media queries to provide different colors for different conditions.</p>
<p>Learn more about <a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta/name/theme-color"><code>theme-color</code></a>.</p>
<p><strong>Simple theme color</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: 'black',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  themeColor: 'black',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="theme-color" content="black" /&gt;</code></pre>
<p><strong>With media attribute</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'cyan' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'cyan' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="theme-color" media="(prefers-color-scheme: light)" content="cyan" /&gt;
&lt;meta name="theme-color" media="(prefers-color-scheme: dark)" content="black" /&gt;</code></pre>
<p><code>themeColor</code> accepts a color string, a <code>{ color: string, media?: string }</code> descriptor, or an array of descriptors.</p>
<h3 id="width-initialscale-maximumscale-and-userscalable"><code>width</code>, <code>initialScale</code>, <code>maximumScale</code> and <code>userScalable</code></h3>
<p>Next.js sets <code>width: 'device-width'</code> and <code>initialScale: 1</code> by default. A <code>viewport</code> export or <code>generateViewport</code> return value overrides only the fields it provides. Omitted fields retain inherited or default values. To remove the default <code>initial-scale</code> directive, set <code>initialScale: undefined</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta
  name="viewport"
  content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
/&gt;</code></pre>
<p>Next.js accepts these layout fields. See the <a href="https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meta/name/viewport"><code>viewport</code> reference</a> for directive meanings and browser support.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>width</code>, <code>height</code></td>
<td><code>string</code> or <code>number</code></td>
</tr>
<tr>
<td><code>initialScale</code>, <code>minimumScale</code>, <code>maximumScale</code></td>
<td><code>number</code></td>
</tr>
<tr>
<td><code>userScalable</code></td>
<td><code>boolean</code> (emits <code>yes</code> or <code>no</code>)</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/functions/generate-viewport#viewportfit"><code>viewportFit</code></a></td>
<td><code>'auto'</code>, <code>'contain'</code>, or <code>'cover'</code></td>
</tr>
<tr>
<td><code>interactiveWidget</code></td>
<td><code>'resizes-visual'</code>, <code>'resizes-content'</code>, or <code>'overlays-content'</code></td>
</tr>
</tbody></table>
<h3 id="viewportfit"><code>viewportFit</code></h3>
<p><code>viewportFit</code> sets the <code>viewport-fit</code> directive in the viewport meta tag.</p>
<p>Use <code>'cover'</code> to fill the device display. Use CSS <a href="https://developer.mozilla.org/docs/Web/CSS/env#parameters">safe area inset variables</a> to keep content clear of display cutouts.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  viewportFit: 'cover',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  viewportFit: 'cover',
}</code></pre>
<p>The default <code>width</code> and <code>initialScale</code> values are retained:</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta
  name="viewport"
  content="width=device-width, initial-scale=1, viewport-fit=cover"
/&gt;</code></pre>
<h3 id="colorscheme"><code>colorScheme</code></h3>
<p><code>colorScheme</code> sets the <code>color-scheme</code> meta tag.</p>
<p>Learn more about <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta/name#:~:text=color%2Dscheme%3A%20specifies,of%20the%20following%3A"><code>color-scheme</code></a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  colorScheme: 'dark',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.jsx | page.jsx"'><code>export const viewport = {
  colorScheme: 'dark',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="color-scheme" content="dark" /&gt;</code></pre>
<p><code>colorScheme</code> accepts <code>'normal'</code>, <code>'light'</code>, <code>'dark'</code>, <code>'light dark'</code>, <code>'dark light'</code>, or <code>'only light'</code>.</p>
<h2 id="with-cache-components">With Cache Components</h2>
<p>When <a href="#/docs/app/getting-started/caching">Cache Components</a> is enabled, <code>generateViewport</code> follows the same rules as other components. If viewport accesses runtime data (<code>cookies()</code>, <code>headers()</code>, <code>params</code>, <code>searchParams</code>) or performs uncached data fetching, it defers to request time.</p>
<p>Unlike metadata, viewport cannot be streamed because it affects initial page load UI. If <code>generateViewport</code> defers to request time, the page would need to block until resolved.</p>
<p>If viewport depends on external data but not runtime data, use <code>use cache</code>:</p>
<pre data-lang='tsx highlight={2} title="app/layout.tsx"'><code>export async function generateViewport() {
  'use cache'
  const { width, initialScale } = await db.query('viewport-size')
  return { width, initialScale }
}</code></pre>
<p>If viewport genuinely requires runtime data, wrap the document <code>&lt;body&gt;</code> in a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary to accept fully dynamic rendering:</p>
<pre data-lang='tsx highlight={1,13,17} title="app/layout.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'

export async function generateViewport() {
  const cookieJar = await cookies()
  return {
    themeColor: cookieJar.get('theme-color')?.value,
  }
}

export default function RootLayout({ children }) {
  return (
    &lt;Suspense fallback={null}&gt;
      &lt;html&gt;
        &lt;body&gt;{children}&lt;/body&gt;
      &lt;/html&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>This boundary's <a href="#/docs/app/guides/streaming#choosing-a-fallback">empty fallback</a> accepts a blank initial loading state while the viewport resolves.</p>
<p>Alternatively, opt the segment out of instant-navigation validation with <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant"><code>instant = false</code></a>. The route renders on every request and the navigation blocks until the render completes:</p>
<pre data-lang='tsx highlight={1,3} title="app/dashboard/layout.tsx"'><code>import { cookies } from 'next/headers'

export const instant = false

export async function generateViewport() {
  const cookieJar = await cookies()
  return {
    themeColor: cookieJar.get('theme-color')?.value,
  }
}

export default function DashboardLayout({ children }) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p>Setting <code>instant = false</code> opts only the segment that exports it out. Descendant segments are still validated by the global default. See <a href="https://nextjs.org/docs/messages/blocking-prerender-viewport-runtime">Next.js encountered runtime data in <code>generateViewport()</code></a> for the full set of fix options, trade-offs, and the subtree-wide opt-out.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">multiple root layouts</a> to isolate fully dynamic viewport to specific routes, while still letting other routes in your application generate a static shell.</p>
</blockquote>
<h2 id="types">Types</h2>
<p>You can add type safety to your viewport object by using the <code>Viewport</code> type. If you are using the <a href="#/docs/app/api-reference/config/typescript">built-in TypeScript plugin</a> in your IDE, you do not need to manually add the type, but you can still explicitly add it if you want.</p>
<h3 id="viewport-object"><code>viewport</code> object</h3>
<pre data-lang="tsx"><code>import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: 'black',
}</code></pre>
<h3 id="generateviewport-function-1"><code>generateViewport</code> function</h3>
<h4 id="regular-function">Regular function</h4>
<pre data-lang="tsx"><code>import type { Viewport } from 'next'

export function generateViewport(): Viewport {
  return {
    themeColor: 'black',
  }
}</code></pre>
<h4 id="with-segment-props">With segment props</h4>
<pre data-lang="tsx"><code>import type { Viewport } from 'next'

type Props = {
  params: Promise&lt;{ id: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export function generateViewport({ params, searchParams }: Props): Viewport {
  return {
    themeColor: 'black',
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<h4 id="javascript-projects">JavaScript Projects</h4>
<p>For JavaScript projects, you can use JSDoc to add type safety.</p>
<pre data-lang="js"><code>/** @type {import("next").Viewport} */
export const viewport = {
  themeColor: 'black',
}</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.0.0</code></td>
<td><code>viewport</code> and <code>generateViewport</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>View all the Metadata API options.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: API documentation for the metadata file conventions.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
</ul>
`
})
