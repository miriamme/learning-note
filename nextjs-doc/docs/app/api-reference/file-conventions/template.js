registerDocument("/docs/app/api-reference/file-conventions/template", {
  ko: `<p>템플릿 파일은 <a href="#/docs/app/getting-started/layouts-and-pages#creating-a-layout">레이아웃</a>이나 페이지를 감싸는 레이아웃과 유사합니다. 경로에 대한 지속적 인 레이아웃과 상태 유지, 템플릿은 독특한 키를 부여, children 클라이언트 컴포넌트는 탐색에 대한 상태를 재설정.</p>
<p>당신이 필요로 할 때 유용</p>
<ul>
<li><code>useEffect</code>을 탐색에 동기화합니다.</li>
<li>네비게이션의 아이 클라이언트 컴포넌트의 상태를 재설정합니다. 예를 들어 입력 필드.</li>
<li>기본 프레임워크 동작을 변경하려면. 예를 들어, 템플릿이 모든 탐색에 표시하는 동안 템플릿이 첫 번째 로드에 떨어지게 표시된 레이아웃 내부의 스스펜스 경계를 나타냅니다.</li>
</ul>
<h2 id="convention">협약</h2>
<p>템플릿은 <code>template.js</code> 파일에서 기본 React 컴포넌트를 내보내기하여 정의할 수 있습니다. 컴포넌트는 <code>children</code> prop을 수용해야 합니다.</p>
<p><img alt="template.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/template-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/template.tsx"'><code>export default function Template({ children }: { children: React.ReactNode }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/template.js"'><code>export default function Template({ children }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p>배열의 관점에서 <code>template.js</code>은 레이아웃과 children 사이에 렌더링됩니다. 다음은 단순 출력입니다.</p>
<pre data-lang='jsx title="Output"'><code>&lt;Layout&gt;
  {/* Note that the template is given a unique key. */}
  &lt;Template key={routeParam}&gt;{children}&lt;/Template&gt;
&lt;/Layout&gt;</code></pre>
<p>컴포넌트 계층에서 <code>template.js</code>은 <code>layout.js</code>와 <code>error.js</code> 사이의 렌더링합니다. <code>error.js</code>, <code>loading.js</code>, <code>not-found.js</code> 및 <code>page.js</code>를 포장하지만 <code>layout.js</code>를 동일한 세그먼트로 감싸지 않습니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ component hierarchy</a></p>
<h2 id="props">속성</h2>
<h3 id="children-required"><code>children</code> (필수)</h3>
<p>템플릿은 <code>children</code> prop을 허용합니다.</p>
<pre data-lang='jsx title="Output"'><code>&lt;Layout&gt;
  {/* Note that the template is automatically given a unique key. */}
  &lt;Template key={routeParam}&gt;{children}&lt;/Template&gt;
&lt;/Layout&gt;</code></pre>
<h2 id="behavior">동작 방식</h2>
<ul>
<li>Server Components: 기본적으로 템플릿은 Server Components입니다.</li>
<li>탐색: 템플릿은 자신의 세그먼트 수준에 대한 독특한 키를받습니다. 그들은 그 세그먼트 (를 포함하여 그것의 동적인 params) 변화를 remount. 더 깊은 세그먼트 내의 탐색은 더 높은 수준의 템플릿을 다시 마운트하지 않습니다. 검색 params는 remounts를 트리거하지 않습니다.</li>
<li>상태 재설정: 템플릿 내부의 모든 클라이언트 컴포넌트는 탐색에 대한 상태를 재설정합니다.</li>
<li>효과 재 실행: <code>useEffect</code> 같은 효과는 컴포넌트 remounts로 재 동기화 할 것입니다.</li>
<li>DOM 리셋: 템플릿 내부 DOM 엘리먼트는 완전히 재창조됩니다.</li>
</ul>
<h3 id="templates-during-navigation-and-remounting">탐색 및 재설치 중 템플릿</h3>
<p>이 섹션은 탐색 중에 템플릿을 어떻게 설명합니다. 그것은 단계별로 보여줍니다. 각 경로 변경과 왜 템플릿이 다시 마운트됩니다.</p>
<p>이 프로젝트 트리를 사용하여:</p>
<pre data-lang=""><code>app
├── about
│   ├── page.tsx
├── blog
│   ├── [slug]
│   │   └── page.tsx
│   ├── page.tsx
│   └── template.tsx
├── layout.tsx
├── page.tsx
└── template.tsx</code></pre>
<p><code>/</code>에서 React 트리는 다음과 같이 보입니다.</p>
<blockquote>
<p>참고: 예에서 보이는 <code>key</code> 값은 설명되어, 애플리케이션의 값은 다를 수 있습니다.</p>
</blockquote>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx */}
  &lt;Template key="/"&gt;
    &lt;Page /&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p><code>/about</code> (첫 번째 세그먼트 변경)로 탐색, 루트 템플릿 키 변경, 그것은 다시 마운트:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx */}
  &lt;Template key="/about"&gt;
    &lt;AboutPage /&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p><code>/blog</code> (첫 번째 세그먼트 변경)로 탐색, 루트 템플릿 키 변경, 그것은 다시 마운트 및 블로그 레벨 템플릿 마운트:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx (root) */}
  &lt;Template key="/blog"&gt;
    {/* app/blog/template.tsx */}
    &lt;Template key="/blog"&gt;
      &lt;BlogIndexPage /&gt;
    &lt;/Template&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p><code>/blog/first-post</code> (children 세그먼트 변경)에 동일한 첫 번째 세그먼트 내에서 탐색, 루트 템플릿 키 변경하지 않습니다, 하지만 블로그 레벨 템플릿 키 변경, 그것은 다시 마운트:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx (root) */}
  &lt;Template key="/blog"&gt;
    {/* app/blog/template.tsx */}
    {/* remounts because the child segment at this level changed */}
    &lt;Template key="/blog/first-post"&gt;
      &lt;BlogPostPage slug="first-post" /&gt;
    &lt;/Template&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p><code>/blog/second-post</code> (same first 세그먼트, 다른 children 세그먼트)로 탐색, 루트 템플릿 키가 변경되지 않습니다, 하지만 블로그 레벨 템플릿 키 변경, 그것은 다시 다시 다시 마운트:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx (root) */}
  &lt;Template key="/blog"&gt;
    {/* app/blog/template.tsx */}
    {/* remounts again due to changed child segment */}
    &lt;Template key="/blog/second-post"&gt;
      &lt;BlogPostPage slug="second-post" /&gt;
    &lt;/Template&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>template</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>A <strong>template</strong> file is similar to a <a href="#/docs/app/getting-started/layouts-and-pages#creating-a-layout">layout</a> in that it wraps a layout or page. Unlike layouts that persist across routes and maintain state, templates are given a unique key, meaning children Client Components reset their state on navigation.</p>
<p>They are useful when you need to:</p>
<ul>
<li>Resynchronize <code>useEffect</code> on navigation.</li>
<li>Reset the state of a child Client Components on navigation. For example, an input field.</li>
<li>To change default framework behavior. For example, Suspense boundaries inside layouts only show a fallback on first load, while templates show it on every navigation.</li>
</ul>
<h2 id="convention">Convention</h2>
<p>A template can be defined by exporting a default React component from a <code>template.js</code> file. The component should accept a <code>children</code> prop.</p>
<p><img alt="template.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/template-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/template.tsx"'><code>export default function Template({ children }: { children: React.ReactNode }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/template.js"'><code>export default function Template({ children }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p>In terms of nesting, <code>template.js</code> is rendered between a layout and its children. Here's a simplified output:</p>
<pre data-lang='jsx title="Output"'><code>&lt;Layout&gt;
  {/* Note that the template is given a unique key. */}
  &lt;Template key={routeParam}&gt;{children}&lt;/Template&gt;
&lt;/Layout&gt;</code></pre>
<p>In the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">component hierarchy</a>, <code>template.js</code> renders between <code>layout.js</code> and <code>error.js</code>. It wraps <code>error.js</code>, <code>loading.js</code>, <code>not-found.js</code>, and <code>page.js</code>, but does <strong>not</strong> wrap the <code>layout.js</code> in the same segment.</p>
<h2 id="props">Props</h2>
<h3 id="children-required"><code>children</code> (required)</h3>
<p>Template accepts a <code>children</code> prop.</p>
<pre data-lang='jsx title="Output"'><code>&lt;Layout&gt;
  {/* Note that the template is automatically given a unique key. */}
  &lt;Template key={routeParam}&gt;{children}&lt;/Template&gt;
&lt;/Layout&gt;</code></pre>
<h2 id="behavior">Behavior</h2>
<ul>
<li><strong>Server Components</strong>: By default, templates are Server Components.</li>
<li><strong>With navigation</strong>: Templates receive a unique key for their own segment level. They remount when that segment (including its dynamic params) changes. Navigations within deeper segments do not remount higher-level templates. Search params do not trigger remounts.</li>
<li><strong>State reset</strong>: Any Client Component inside the template will reset its state on navigation.</li>
<li><strong>Effect re-run</strong>: Effects like <code>useEffect</code> will re-synchronize as the component remounts.</li>
<li><strong>DOM reset</strong>: DOM elements inside the template are fully recreated.</li>
</ul>
<h3 id="templates-during-navigation-and-remounting">Templates during navigation and remounting</h3>
<p>This section illustrates how templates behave during navigation. It shows, step by step, which templates remount on each route change and why.</p>
<p>Using this project tree:</p>
<pre data-lang=""><code>app
├── about
│   ├── page.tsx
├── blog
│   ├── [slug]
│   │   └── page.tsx
│   ├── page.tsx
│   └── template.tsx
├── layout.tsx
├── page.tsx
└── template.tsx</code></pre>
<p>Starting at <code>/</code>, the React tree looks roughly like this.</p>
<blockquote>
<p>Note: The <code>key</code> values shown in the examples are illustrative, the values in your application may differ.</p>
</blockquote>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx */}
  &lt;Template key="/"&gt;
    &lt;Page /&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p>Navigating to <code>/about</code> (first segment changes), the root template key changes, it remounts:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx */}
  &lt;Template key="/about"&gt;
    &lt;AboutPage /&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p>Navigating to <code>/blog</code> (first segment changes), the root template key changes, it remounts and the blog-level template mounts:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx (root) */}
  &lt;Template key="/blog"&gt;
    {/* app/blog/template.tsx */}
    &lt;Template key="/blog"&gt;
      &lt;BlogIndexPage /&gt;
    &lt;/Template&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p>Navigating within the same first segment to <code>/blog/first-post</code> (child segment changes), the root template key doesn't change, but the blog-level template key changes, it remounts:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx (root) */}
  &lt;Template key="/blog"&gt;
    {/* app/blog/template.tsx */}
    {/* remounts because the child segment at this level changed */}
    &lt;Template key="/blog/first-post"&gt;
      &lt;BlogPostPage slug="first-post" /&gt;
    &lt;/Template&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<p>Navigating to <code>/blog/second-post</code> (same first segment, different child segment), the root template key doesn't change, but the blog-level template key changes, it remounts again:</p>
<pre data-lang='jsx title="Output"'><code>&lt;RootLayout&gt;
  {/* app/template.tsx (root) */}
  &lt;Template key="/blog"&gt;
    {/* app/blog/template.tsx */}
    {/* remounts again due to changed child segment */}
    &lt;Template key="/blog/second-post"&gt;
      &lt;BlogPostPage slug="second-post" /&gt;
    &lt;/Template&gt;
  &lt;/Template&gt;
&lt;/RootLayout&gt;</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>template</code> introduced.</td>
</tr>
</tbody></table>
`
})
