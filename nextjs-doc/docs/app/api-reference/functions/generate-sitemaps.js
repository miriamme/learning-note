registerDocument("/docs/app/api-reference/functions/generate-sitemaps", {
  ko: `<p><code>generateSitemaps</code> 함수를 사용하여 여러 사이트 맵을 생성 할 수 있습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>generateSitemaps</code>은 <code>id</code> 속성을 가진 객체의 배열을 반환합니다.</p>
<h2 id="urls">URL</h2>
<p>생성된 사이트 맵은 <code>/.../sitemap/[id].xml</code>에서 사용할 수 있습니다. 예를 들어, <code>/product/sitemap/1.xml</code>.</p>
<h2 id="example">예제</h2>
<p>예를 들어, <code>generateSitemaps</code>을 사용하여 사이트 맵을 분할하기 위해, 사이트 맵 <code>id</code>로 객체의 배열을 반환합니다. 그런 다음 <code>id</code>를 사용하여 고유한 사이트 맵을 생성하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/product/sitemap.ts"'><code>import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/app/lib/constants'

export async function generateSitemaps() {
  // Fetch the total number of products and calculate the number of sitemaps needed
  return [{ id: 0 }, { id: 1 }, { id: 2 }, { id: 3 }]
}

export default async function sitemap(props: {
  id: Promise&lt;string&gt;
}): Promise&lt;MetadataRoute.Sitemap&gt; {
  const id = await props.id
  // Google's limit is 50,000 URLs per sitemap
  const start = id * 50000
  const end = start + 50000
  const products = await getProducts(
    \`SELECT id, date FROM products WHERE id BETWEEN \${start} AND \${end}\`
  )
  return products.map((product) =&gt; ({
    url: \`\${BASE_URL}/product/\${product.id}\`,
    lastModified: product.date,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/product/sitemap.js"'><code>import { BASE_URL } from '@/app/lib/constants'

export async function generateSitemaps() {
  // Fetch the total number of products and calculate the number of sitemaps needed
  return [{ id: 0 }, { id: 1 }, { id: 2 }, { id: 3 }]
}

export default async function sitemap(props) {
  const id = await props.id
  // Google's limit is 50,000 URLs per sitemap
  const start = id * 50000
  const end = start + 50000
  const products = await getProducts(
    \`SELECT id, date FROM products WHERE id BETWEEN \${start} AND \${end}\`
  )
  return products.map((product) =&gt; ({
    url: \`\${BASE_URL}/product/\${product.id}\`,
    lastModified: product.date,
  }))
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
<td><code>v16.0.0</code></td>
<td><code>generateSitemaps</code>에서 반환된 <code>id</code> 값은 이제 <code>string</code>에서 사이트 맵 함수에 해결하는 약속으로 전달됩니다.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>generateSitemaps</code>은 이제 개발과 생산 간의 일관된 URL을 생성합니다.</td>
</tr>
<tr>
<td><code>v13.3.2</code></td>
<td><code>generateSitemaps</code> 도입. 개발에서 <code>/.../sitemap.xml/[id]</code>에서 생성 된 사이트 맵을 볼 수 있습니다. 예를 들어 <code>/product/sitemap.xml/1</code>.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>Next.js 애플리케이션에 대한 사이트 맵을 만드는 방법을 알아보세요.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a>: 사이트 맵.xml 파일에 대한 API 참조.</li>
</ul>
`,
  en: `<p>You can use the <code>generateSitemaps</code> function to generate multiple sitemaps for your application.</p>
<h2 id="returns">Returns</h2>
<p>The <code>generateSitemaps</code> returns an array of objects with an <code>id</code> property.</p>
<h2 id="urls">URLs</h2>
<p>Your generated sitemaps will be available at <code>/.../sitemap/[id].xml</code>. For example, <code>/product/sitemap/1.xml</code>.</p>
<h2 id="example">Example</h2>
<p>For example, to split a sitemap using <code>generateSitemaps</code>, return an array of objects with the sitemap <code>id</code>. Then, use the <code>id</code> to generate the unique sitemaps.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/product/sitemap.ts"'><code>import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/app/lib/constants'

export async function generateSitemaps() {
  // Fetch the total number of products and calculate the number of sitemaps needed
  return [{ id: 0 }, { id: 1 }, { id: 2 }, { id: 3 }]
}

export default async function sitemap(props: {
  id: Promise&lt;string&gt;
}): Promise&lt;MetadataRoute.Sitemap&gt; {
  const id = await props.id
  // Google's limit is 50,000 URLs per sitemap
  const start = id * 50000
  const end = start + 50000
  const products = await getProducts(
    \`SELECT id, date FROM products WHERE id BETWEEN \${start} AND \${end}\`
  )
  return products.map((product) =&gt; ({
    url: \`\${BASE_URL}/product/\${product.id}\`,
    lastModified: product.date,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/product/sitemap.js"'><code>import { BASE_URL } from '@/app/lib/constants'

export async function generateSitemaps() {
  // Fetch the total number of products and calculate the number of sitemaps needed
  return [{ id: 0 }, { id: 1 }, { id: 2 }, { id: 3 }]
}

export default async function sitemap(props) {
  const id = await props.id
  // Google's limit is 50,000 URLs per sitemap
  const start = id * 50000
  const end = start + 50000
  const products = await getProducts(
    \`SELECT id, date FROM products WHERE id BETWEEN \${start} AND \${end}\`
  )
  return products.map((product) =&gt; ({
    url: \`\${BASE_URL}/product/\${product.id}\`,
    lastModified: product.date,
  }))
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
<td><code>v16.0.0</code></td>
<td>The <code>id</code> values returned from <code>generateSitemaps</code> are now passed as a promise that resolves to a <code>string</code> to the sitemap function.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>generateSitemaps</code> now generates consistent URLs between development and production</td>
</tr>
<tr>
<td><code>v13.3.2</code></td>
<td><code>generateSitemaps</code> introduced. In development, you can view the generated sitemap on <code>/.../sitemap.xml/[id]</code>. For example, <code>/product/sitemap.xml/1</code>.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn how to create sitemaps for your Next.js application.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a>: API Reference for the sitemap.xml file.</li>
</ul>
`
})
