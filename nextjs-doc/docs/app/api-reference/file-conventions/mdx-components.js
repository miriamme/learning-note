registerDocument("/docs/app/api-reference/file-conventions/mdx-components", {
  ko: `<p><code>mdx-components.js|tsx</code> 파일은 App Router를 사용하여 <code>@next/mdx</code>를 사용해야하며 작동하지 않습니다. 또한 스타일을 사용자 정의 할 수 있습니다. <a href="#/docs/app/guides/mdx">↗ @next/mdx with App Router</a> <a href="#/docs/app/guides/mdx#using-custom-styles-and-components">↗ customize styles</a></p>
<p>MDX 컴포넌트를 정의하기 위해 프로젝트의 루트에서 <code>mdx-components.tsx</code> (또는 <code>.js</code>)를 사용하여 파일 <code>mdx-components.tsx</code> (또는 <code>.js</code>)를 사용합니다. 예를 들어, 페이지 또는 앱과 같은 수준에서 해당 프로젝트의 경우 <code>src</code>에 해당합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {}

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="mdx-components.js"'><code>const components = {}

export function useMDXComponents() {
  return components
}</code></pre>
<h2 id="exports">내보내기</h2>
<h3 id="usemdxcomponents-function"><code>useMDXComponents</code> 기능</h3>
<p>파일은 <code>useMDXComponents</code>이라는 단일 함수를 내보내기해야 합니다. 이 함수는 어떤 인수를 허용하지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {}

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="mdx-components.js"'><code>const components = {}

export function useMDXComponents() {
  return components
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
<td><code>v13.1.2</code></td>
<td>MDX 부품 추가</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-mdx-components">MDX 컴포넌트에 대해 자세히</h2>
<ul>
<li><a href="#/docs/app/guides/mdx">MDX</a>: MDX를 구성하고 Next.js 앱에서 사용 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>mdx-components.js|tsx</code> file is <strong>required</strong> to use <a href="#/docs/app/guides/mdx"><code>@next/mdx</code> with App Router</a> and will not work without it. Additionally, you can use it to <a href="#/docs/app/guides/mdx#using-custom-styles-and-components">customize styles</a>.</p>
<p>Use the file <code>mdx-components.tsx</code> (or <code>.js</code>) in the root of your project to define MDX Components. For example, at the same level as <code>pages</code> or <code>app</code>, or inside <code>src</code> if applicable.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {}

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="mdx-components.js"'><code>const components = {}

export function useMDXComponents() {
  return components
}</code></pre>
<h2 id="exports">Exports</h2>
<h3 id="usemdxcomponents-function"><code>useMDXComponents</code> function</h3>
<p>The file must export a single function named <code>useMDXComponents</code>. This function does not accept any arguments.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {}

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="mdx-components.js"'><code>const components = {}

export function useMDXComponents() {
  return components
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
<td><code>v13.1.2</code></td>
<td>MDX Components added</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-mdx-components">Learn more about MDX Components</h2>
<ul>
<li><a href="#/docs/app/guides/mdx">MDX</a>: Learn how to configure MDX and use it in your Next.js apps.</li>
</ul>
`
})
