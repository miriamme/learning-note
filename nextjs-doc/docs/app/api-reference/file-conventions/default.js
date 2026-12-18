registerDocument("/docs/app/api-reference/file-conventions/default", {
  ko: `<p><code>default.js</code> 파일은 다음의 경우 평행한 경로 내에서의 낙하를 렌더링하는 데 사용됩니다.js는 전체 페이지 부하 후 슬롯의 활성 상태를 복구 할 수 없습니다. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ 병렬 라우트</a> <a href="#/docs/app/api-reference/file-conventions/parallel-routes#slots">↗ slot's</a></p>
<p>soft 항법 도중, Next.js는 각 구멍에 있는 유효 국가 (subpage)의 궤도를 지킵니다. 그러나, 하드 네비게이션 (full-page load)의 경우, Next.js는 활성 상태를 복구 할 수 없습니다. 이 경우 <code>default.js</code> 파일은 현재 URL과 일치하지 않는 하위 페이지에 렌더링 될 수 있습니다. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ soft navigation</a></p>
<p>다음 폴더 구조를 고려하십시오. <code>@team</code> 슬롯에는 <code>settings</code> 페이지가 있지만 <code>@analytics</code>는 아닙니다.</p>
<p><img alt="Parallel Routes unmatched routes" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-unmatched-routes.png"/></p>
<p><code>/settings</code>에 탐색 할 때 <code>@team</code> 슬롯은 <code>@analytics</code> 슬롯의 현재 활성 페이지를 유지하면서 설정 페이지를 렌더링합니다.</p>
<p>새로 고침시, Next.js는 <code>@analytics</code>의 <code>default.js</code>을 렌더링합니다. <code>default.js</code>이 존재하지 않는 경우, 오류는 <code>@team</code>, <code>@analytics</code> 등 이름을 반환하며 <code>default.js</code>을 계속 정의해야 합니다. 이러한 상황에서 404을 돌려보내는 오래된 행동을 보존하려는 경우, 포함 <code>default.js</code>을 만들 수 있습니다.</p>
<pre data-lang='jsx title="app/@team/default.js"'><code>import { notFound } from 'next/navigation'

export default function Default() {
  notFound()
}</code></pre>
<p>또한 <code>children</code>이 임의 슬롯이기 때문에 <code>default.js</code> 파일을 만들 필요가 있습니다. <code>children</code>의 낙하를 렌더링 할 때 Next.js는 부모 페이지의 활성 상태를 복구 할 수 없습니다. <code>children</code> 슬롯의 <code>default.js</code>를 만들지 않으면 404 페이지를 경로를 반환합니다.</p>
<h2 id="reference">레퍼런스</h2>
<h3 id="params-optional">(선택) <code>params</code></h3>
<p>루트 세그먼트에서 역동적 인 경로 매개 변수를 포함하는 객체에 해결하는 약속은 슬롯의 하위 페이지로. 예를 들어: <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[artist]/@sidebar/default.tsx"'><code>export default async function Default({
  params,
}: {
  params: Promise&lt;{ artist: string }&gt;
}) {
  const { artist } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[artist]/@sidebar/default.js"'><code>export default async function Default({ params }) {
  const { artist } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>예제</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/[artist]/@sidebar/default.js</code></td>
<td><code>/zack</code></td>
<td><code>Promise&lt;{ artist: 'zack' }&gt;</code></td>
</tr>
<tr>
<td><code>app/[artist]/[album]/@sidebar/default.js</code></td>
<td><code>/zack/next</code></td>
<td><code>Promise&lt;{ artist: 'zack', album: 'next' }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li><code>params</code> prop은 약속입니다. <a href="https://react.dev/reference/react/use">use</a> <code>async/await</code> 또는 React의 <code>use</code> 함수가 값을 접근하기 때문입니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>params</code>은 동기 부여되었습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 액세스 할 수 있지만,이 행동은 미래에 감탄 될 것입니다.</li>
</ul>
</li>
</ul>
<h2 id="learn-more-about-parallel-routes">병렬 루트에 대해 자세히</h2>
<ul>
<li>평행한 경로: 동시에 탐색될 수 있는 동일한 전망에 있는 1개 또는 더 많은 페이지를 집중하십시오. 높게 동적인 신청을 위한 본. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ 병렬 라우트</a></li>
</ul>
`,
  en: `<p>The <code>default.js</code> file is used to render a fallback within <a href="#/docs/app/api-reference/file-conventions/parallel-routes">Parallel Routes</a> when Next.js cannot recover a <a href="#/docs/app/api-reference/file-conventions/parallel-routes#slots">slot's</a> active state after a full-page load.</p>
<p>During <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">soft navigation</a>, Next.js keeps track of the active <em>state</em> (subpage) for each slot. However, for hard navigations (full-page load), Next.js cannot recover the active state. In this case, a <code>default.js</code> file can be rendered for subpages that don't match the current URL.</p>
<p>Consider the following folder structure. The <code>@team</code> slot has a <code>settings</code> page, but <code>@analytics</code> does not.</p>
<p><img alt="Parallel Routes unmatched routes" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-unmatched-routes.png"/></p>
<p>When navigating to <code>/settings</code>, the <code>@team</code> slot will render the <code>settings</code> page while maintaining the currently active page for the <code>@analytics</code> slot.</p>
<p>On refresh, Next.js will render a <code>default.js</code> for <code>@analytics</code>. If <code>default.js</code> doesn't exist, an error is returned for named slots (<code>@team</code>, <code>@analytics</code>, etc) and requires you to define a <code>default.js</code> in order to continue. If you want to preserve the old behavior of returning a 404 in these situations, you can create a <code>default.js</code> that contains:</p>
<pre data-lang='jsx title="app/@team/default.js"'><code>import { notFound } from 'next/navigation'

export default function Default() {
  notFound()
}</code></pre>
<p>Additionally, since <code>children</code> is an implicit slot, you also need to create a <code>default.js</code> file to render a fallback for <code>children</code> when Next.js cannot recover the active state of the parent page. If you don't create a <code>default.js</code> for the <code>children</code> slot, it will return a 404 page for the route.</p>
<h2 id="reference">Reference</h2>
<h3 id="params-optional"><code>params</code> (optional)</h3>
<p>A promise that resolves to an object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> from the root segment down to the slot's subpages. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[artist]/@sidebar/default.tsx"'><code>export default async function Default({
  params,
}: {
  params: Promise&lt;{ artist: string }&gt;
}) {
  const { artist } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[artist]/@sidebar/default.js"'><code>export default async function Default({ params }) {
  const { artist } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>Example</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/[artist]/@sidebar/default.js</code></td>
<td><code>/zack</code></td>
<td><code>Promise&lt;{ artist: 'zack' }&gt;</code></td>
</tr>
<tr>
<td><code>app/[artist]/[album]/@sidebar/default.js</code></td>
<td><code>/zack/next</code></td>
<td><code>Promise&lt;{ artist: 'zack', album: 'next' }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li>Since the <code>params</code> prop is a promise. You must use <code>async/await</code> or React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function to access the values.<ul>
<li>In version 14 and earlier, <code>params</code> was a synchronous prop. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
</ul>
<h2 id="learn-more-about-parallel-routes">Learn more about Parallel Routes</h2>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/parallel-routes">Parallel Routes</a>: Simultaneously render one or more pages in the same view that can be navigated independently. A pattern for highly dynamic applications.</li>
</ul>
`
})
