registerDocument("/docs/pages/building-your-application/routing/dynamic-routes", {
  ko: `<p>정확한 세그먼트 이름을 미리 알 수 없으면 동적 데이터에서 경로를 만들고 싶으면 요청 시간에 채워진 동적 세그먼트를 사용할 수 있습니다. <a href="#/docs/pages/building-your-application/data-fetching/get-static-paths">↗ prerendered</a></p>
<h2 id="convention">협약</h2>
<p>동적 세그먼트는 파일 또는 폴더 이름을 사각형 브래킷에 감싸서 생성 할 수 있습니다. <code>[segmentName]</code>. 예를 들어, <code>[id]</code> 또는 <code>[slug]</code>.</p>
<p>동적 세그먼트는 <a href="#/docs/pages/api-reference/functions/use-router">useRouter</a>에서 액세스 할 수 있습니다.</p>
<h2 id="example">예제</h2>
<p>예를 들어, 블로그는 <code>[slug]</code>가 블로그 게시물에 대한 동적 세그먼트 인 <code>pages/blog/[slug].js</code>을 포함 할 수 있습니다.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()
  return &lt;p&gt;Post: {router.query.slug}&lt;/p&gt;
}</code></pre>
<table>
<thead>
<tr>
<th>경로</th>
<th>예 URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>pages/blog/[slug].js</code></td>
<td><code>/blog/a</code></td>
<td><code>{ slug: 'a' }</code></td>
</tr>
<tr>
<td><code>pages/blog/[slug].js</code></td>
<td><code>/blog/b</code></td>
<td><code>{ slug: 'b' }</code></td>
</tr>
<tr>
<td><code>pages/blog/[slug].js</code></td>
<td><code>/blog/c</code></td>
<td><code>{ slug: 'c' }</code></td>
</tr>
</tbody></table>
<h2 id="catch-all-segments">Catch-all Segments</h2>
<p>동적 세그먼트는 브래킷 <code>[...segmentName]</code> 내부의 ellipsis를 추가하여 모든 후속 세그먼트를 잡을 수 있습니다.</p>
<p>예를 들어, 페이지 / 쇼핑 / [...slug].js는 /shop /clothes와 일치하지만 /shop /clothes /tops, /shop /clothes /tops / t-shirts와 일치합니다.</p>
<table>
<thead>
<tr>
<th>경로</th>
<th>예 URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h2 id="optional-catch-all-segments">옵션 캐치 - 모든 세그먼트</h2>
<p>Catch-all Segments는 두 배 정연한 부류에 있는 모수를 포함하여 선택될 수 있습니다: <code>[[...segmentName]]</code>.</p>
<p>예를 들어 <code>pages/shop/[[...slug]].js</code>은 <code>/shop</code>, <code>/shop/clothes</code>, <code>/shop/clothes/tops</code>, <code>/shop/clothes/tops/t-shirts</code>와 일치합니다.</p>
<p>catch-all과 선택적인 catch-all 세그먼트의 차이는 선택적, 매개변수 없는 경로는 또한 일치합니다 (위의 예에서 <code>/shop</code>).</p>
<table>
<thead>
<tr>
<th>경로</th>
<th>예 URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop</code></td>
<td><code>{ slug: undefined }</code></td>
</tr>
<tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>다음을 할 수 있는 것에 대한 자세한 내용은 다음 섹션을 권장합니다.</p>
<ul>
<li>링크 및 탐색 : 다음에서 탐색 작동하는 방법을 알아보세요.js, 그리고 링크 컴포넌트와 \`useRouter\`훅을 사용하는 방법. <a href="#/docs/pages/building-your-application/routing/linking-and-navigating">↗ 링크와 페이지 이동</a></li>
<li><a href="#/docs/pages/api-reference/functions/use-router">useRouter</a>: 다음의 API에 대해 자세히 알아보세요.js 라우터, 그리고 useRouter Hook을 사용하여 페이지에 라우터 인스턴스에 액세스하십시오.</li>
</ul>
`,
  en: `<p>When you don't know the exact segment names ahead of time and want to create routes from dynamic data, you can use Dynamic Segments that are filled in at request time or <a href="#/docs/pages/building-your-application/data-fetching/get-static-paths">prerendered</a> at build time.</p>
<h2 id="convention">Convention</h2>
<p>A Dynamic Segment can be created by wrapping a file or folder name in square brackets: <code>[segmentName]</code>. For example, <code>[id]</code> or <code>[slug]</code>.</p>
<p>Dynamic Segments can be accessed from <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter</code></a>.</p>
<h2 id="example">Example</h2>
<p>For example, a blog could include the following route <code>pages/blog/[slug].js</code> where <code>[slug]</code> is the Dynamic Segment for blog posts.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()
  return &lt;p&gt;Post: {router.query.slug}&lt;/p&gt;
}</code></pre>
<table>
<thead>
<tr>
<th>Route</th>
<th>Example URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>pages/blog/[slug].js</code></td>
<td><code>/blog/a</code></td>
<td><code>{ slug: 'a' }</code></td>
</tr>
<tr>
<td><code>pages/blog/[slug].js</code></td>
<td><code>/blog/b</code></td>
<td><code>{ slug: 'b' }</code></td>
</tr>
<tr>
<td><code>pages/blog/[slug].js</code></td>
<td><code>/blog/c</code></td>
<td><code>{ slug: 'c' }</code></td>
</tr>
</tbody></table>
<h2 id="catch-all-segments">Catch-all Segments</h2>
<p>Dynamic Segments can be extended to <strong>catch-all</strong> subsequent segments by adding an ellipsis inside the brackets <code>[...segmentName]</code>.</p>
<p>For example, <code>pages/shop/[...slug].js</code> will match <code>/shop/clothes</code>, but also <code>/shop/clothes/tops</code>, <code>/shop/clothes/tops/t-shirts</code>, and so on.</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>Example URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h2 id="optional-catch-all-segments">Optional Catch-all Segments</h2>
<p>Catch-all Segments can be made <strong>optional</strong> by including the parameter in double square brackets: <code>[[...segmentName]]</code>.</p>
<p>For example, <code>pages/shop/[[...slug]].js</code> will <strong>also</strong> match <code>/shop</code>, in addition to <code>/shop/clothes</code>, <code>/shop/clothes/tops</code>, <code>/shop/clothes/tops/t-shirts</code>.</p>
<p>The difference between <strong>catch-all</strong> and <strong>optional catch-all</strong> segments is that with optional, the route without the parameter is also matched (<code>/shop</code> in the example above).</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>Example URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop</code></td>
<td><code>{ slug: undefined }</code></td>
</tr>
<tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>pages/shop/[[...slug]].js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>For more information on what to do next, we recommend the following sections</p>
<ul>
<li><a href="#/docs/pages/building-your-application/routing/linking-and-navigating">Linking and Navigating</a>: Learn how navigation works in Next.js, and how to use the Link Component and \`useRouter\` hook.</li>
<li><a href="#/docs/pages/api-reference/functions/use-router">useRouter</a>: Learn more about the API of the Next.js Router, and access the router instance in your page with the useRouter hook.</li>
</ul>
`
})
