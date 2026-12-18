registerDocument("/docs/app/api-reference/file-conventions/metadata/sitemap", {
  ko: `<p><code>sitemap.(xml|js|ts)</code>은 사이트가 더 효율적으로 검색할 수 있도록 Sitemaps XML 형식과 일치하는 특수 파일입니다. <a href="https://www.sitemaps.org/protocol.html">↗ Sitemaps XML format</a></p>
<h3 id="sitemap-files-xml">Sitemap 파일 (.xml)</h3>
<p>작은 애플리케이션에 대 한 <code>sitemap.xml</code> 파일을 만들 수 있으며 <code>app</code> 디렉터리의 루트에 배치.</p>
<pre data-lang='xml title="app/sitemap.xml"'><code>&lt;urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;yearly&lt;/changefreq&gt;
    &lt;priority&gt;1&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/about&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;monthly&lt;/changefreq&gt;
    &lt;priority&gt;0.8&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/blog&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="generating-a-sitemap-using-code-js-ts">code를 사용하여 사이트 맵 생성 (.js, .ts)</h3>
<p>당신은 프로그래밍에 <code>sitemap.(js|ts)</code> 파일 컨벤션을 사용할 수 있습니다. 기본적으로 URL의 배열을 반환하는 함수를 내보내기하여 사이트 맵을 생성. TypeScript를 사용하는 경우, <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#returns">Sitemap</a> 유형이 가능합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>sitemap.js</code>은 요청시 API 또는 동적 설정 옵션을 사용하지 않는 한 기본적으로 캐시 된 특수 경로 핸들러입니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/guides/caching-without-cache-components#dynamic">↗ dynamic config</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/sitemap.js"'><code>export default function sitemap() {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;yearly&lt;/changefreq&gt;
    &lt;priority&gt;1&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/about&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;monthly&lt;/changefreq&gt;
    &lt;priority&gt;0.8&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/blog&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="prerendering-with-cache-components">Cache 컴포넌트로 Prerendering</h3>
<p>Cache 컴포넌트이 활성화되면 <code>lastModified</code>을 <code>new Date()</code>로 설정한 사이트 맵은 빌드 시간에 미리 렌더링되는 모든 요청에 따라 생성됩니다. 사이트 맵을 미리 정의하려면 함수 <code>async</code>를 만들고 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 지시어를 추가하고, 사이트 맵이 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 재생되는 방법을 설정한다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={2,4-6} title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'
import { cacheLife } from 'next/cache'

export default async function sitemap(): Promise&lt;MetadataRoute.Sitemap&gt; {
  'use cache'
  cacheLife('max')

  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
  ]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,3-5} title="app/sitemap.js"'><code>import { cacheLife } from 'next/cache'

export default async function sitemap() {
  'use cache'
  cacheLife('max')

  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
  ]
}</code></pre>
<p><code>max</code> 프로파일을 사용하면 Next.js는 30 일 동안 날짜를 재사용하고 다음 요청에 배경에 사이트 맵을 재생합니다. URL이 더 자주 변경하면 더 짧은 사전 설정 프로파일을 선택하십시오. <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles">↗ preset profile</a></p>
<p>현재 날짜는 <code>Date.now()</code>, <code>Math.random()</code> 및 <code>crypto.randomUUID()</code>와 함께 사전 렌더링되지 않은 임의 값과 타임스탬프 중 하나입니다. 사이트 맵은 CMS의 게시물 목록과 같은 캐싱없이 데이터를 fetches 할 때 모든 요청에 생성됩니다. <code>use cache</code> 지시어는 이러한 모든 것을 다룹니다. <a href="#/docs/app/getting-started/caching#random-values-and-timestamps">↗ random values and timestamps</a></p>
<p>빌드는 각 경우에 경고없이 성공하므로 <code>next build</code> 인쇄가 루트 테이블을 확인하십시오. 사전 렌더링 된 사이트 맵은 <code>○</code> (Static) 및 모든 요청에 생성 된 사이트 맵이 <code>ƒ</code> (Dynamic) 표시되어 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)       Revalidate  Expire
┌ ○ /
├ ○ /_not-found
└ ○ /sitemap.xml         30d      1y


○  (Static)  prerendered as static content</code></pre>
<h3 id="image-sitemaps">이미지 Sitemaps</h3>
<p><code>images</code> 속성을 사용하여 이미지 맵을 만들 수 있습니다. <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps">Google Developer Docs</a>에서 자세한 내용을 알아보십시오.</p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://example.com',
      lastModified: '2021-01-01',
      changeFrequency: 'weekly',
      priority: 0.5,
      images: ['https://example.com/image.jpg'],
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
&gt;
  &lt;url&gt;
    &lt;loc&gt;https://example.com&lt;/loc&gt;
    &lt;image:image&gt;
      &lt;image:loc&gt;https://example.com/image.jpg&lt;/image:loc&gt;
    &lt;/image:image&gt;
    &lt;lastmod&gt;2021-01-01&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="video-sitemaps">Video Sitemaps</h3>
<p><code>videos</code> 속성을 사용하여 비디오 사이트 맵을 만들 수 있습니다. <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps">Google Developer Docs</a>에서 더 많은 세부 정보를 알아보세요.</p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://example.com',
      lastModified: '2021-01-01',
      changeFrequency: 'weekly',
      priority: 0.5,
      videos: [
        {
          title: 'example',
          thumbnail_loc: 'https://example.com/image.jpg',
          description: 'this is the description',
        },
      ],
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
&gt;
  &lt;url&gt;
    &lt;loc&gt;https://example.com&lt;/loc&gt;
    &lt;video:video&gt;
      &lt;video:title&gt;example&lt;/video:title&gt;
      &lt;video:thumbnail_loc&gt;https://example.com/image.jpg&lt;/video:thumbnail_loc&gt;
      &lt;video:description&gt;this is the description&lt;/video:description&gt;
    &lt;/video:video&gt;
    &lt;lastmod&gt;2021-01-01&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="generate-a-localized-sitemap">현지화된 사이트 생성</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es',
          de: 'https://acme.com/de',
        },
      },
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/about',
          de: 'https://acme.com/de/about',
        },
      },
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/blog',
          de: 'https://acme.com/de/blog',
        },
      },
    },
  ]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/sitemap.js"'><code>export default function sitemap() {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es',
          de: 'https://acme.com/de',
        },
      },
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/about',
          de: 'https://acme.com/de/about',
        },
      },
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/blog',
          de: 'https://acme.com/de/blog',
        },
      },
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com&lt;/loc&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="es"
      href="https://acme.com/es"/&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="de"
      href="https://acme.com/de"/&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/about&lt;/loc&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="es"
      href="https://acme.com/es/about"/&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="de"
      href="https://acme.com/de/about"/&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/blog&lt;/loc&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="es"
      href="https://acme.com/es/blog"/&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="de"
      href="https://acme.com/de/blog"/&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="generating-multiple-sitemaps">여러 사이트 맵 생성</h3>
<p>단일 사이트 맵은 대부분의 애플리케이션에 대해 작동합니다. 큰 웹 애플리케이션에 대한 여러 파일로 사이트 맵을 분할 할 필요가 있습니다.</p>
<p>여러 사이트 맵을 만들 수있는 두 가지 방법이 있습니다.</p>
<ul>
<li>여러 경로의 <code>sitemap.(xml|js|ts)</code>을 배열하여 e.g. <code>app/sitemap.xml</code> 및 <code>app/products/sitemap.xml</code>를 설정합니다.</li>
<li><a href="#/docs/app/api-reference/functions/generate-sitemaps">generateSitemaps</a> 함수를 사용해서.</li>
</ul>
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
<p>생성된 사이트 맵은 <code>/.../sitemap/[id].xml</code>에서 사용할 수 있습니다. 예를 들어, <code>/product/sitemap/1.xml</code>.</p>
<p>자세한 내용은 <code>generateSitemaps</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/generate-sitemaps">↗ generateSitemaps API reference</a></p>
<h2 id="returns">반환값</h2>
<p><code>sitemap.(xml|ts|js)</code>에서 내보내기 된 기본 기능은 다음과 같은 속성을 가진 객체의 배열을 반환해야 합니다.</p>
<pre data-lang="tsx"><code>type Sitemap = Array&lt;{
  url: string
  lastModified?: string | Date
  changeFrequency?:
    | 'always'
    | 'hourly'
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'yearly'
    | 'never'
  priority?: number
  alternates?: {
    languages?: Languages&lt;string&gt;
  }
  images?: string[]
  videos?: Videos[]
}&gt;</code></pre>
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
<td><code>id</code>은 이제 <code>string</code>에 해결하는 약속입니다.</td>
</tr>
<tr>
<td><code>v14.2.0</code></td>
<td>로컬라이제이션 지원 추가</td>
</tr>
<tr>
<td><code>v13.4.14</code></td>
<td><code>changeFrequency</code>과 <code>priority</code> 속성을 sitemaps에 추가합니다.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>sitemap</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>generateSitemaps 함수를 사용하는 방법을 알아보세요.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-sitemaps">generateSitemaps</a>: 당신의 애플리케이션에 대한 여러 사이트 맵을 만들 수있는 generateSitemaps 기능을 사용하는 방법을 알아.</li>
</ul>
`,
  en: `<p><code>sitemap.(xml|js|ts)</code> is a special file that matches the <a href="https://www.sitemaps.org/protocol.html">Sitemaps XML format</a> to help search engine crawlers index your site more efficiently.</p>
<h3 id="sitemap-files-xml">Sitemap files (.xml)</h3>
<p>For smaller applications, you can create a <code>sitemap.xml</code> file and place it in the root of your <code>app</code> directory.</p>
<pre data-lang='xml title="app/sitemap.xml"'><code>&lt;urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;yearly&lt;/changefreq&gt;
    &lt;priority&gt;1&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/about&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;monthly&lt;/changefreq&gt;
    &lt;priority&gt;0.8&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/blog&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="generating-a-sitemap-using-code-js-ts">Generating a sitemap using code (.js, .ts)</h3>
<p>You can use the <code>sitemap.(js|ts)</code> file convention to programmatically <strong>generate</strong> a sitemap by exporting a default function that returns an array of URLs. If using TypeScript, a <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#returns"><code>Sitemap</code></a> type is available.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>sitemap.js</code> is a special Route Handler that is cached by default unless it uses a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> or <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic config</a> option.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/sitemap.js"'><code>export default function sitemap() {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;yearly&lt;/changefreq&gt;
    &lt;priority&gt;1&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/about&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;monthly&lt;/changefreq&gt;
    &lt;priority&gt;0.8&lt;/priority&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/blog&lt;/loc&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="prerendering-with-cache-components">Prerendering with Cache Components</h3>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled, a sitemap that sets <code>lastModified</code> with <code>new Date()</code> is generated on every request instead of being prerendered at build time. To prerender the sitemap, make the function <code>async</code>, add the <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> directive, and set how often the sitemap is regenerated with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={2,4-6} title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'
import { cacheLife } from 'next/cache'

export default async function sitemap(): Promise&lt;MetadataRoute.Sitemap&gt; {
  'use cache'
  cacheLife('max')

  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
  ]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,3-5} title="app/sitemap.js"'><code>import { cacheLife } from 'next/cache'

export default async function sitemap() {
  'use cache'
  cacheLife('max')

  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
  ]
}</code></pre>
<p>With the <code>max</code> profile, Next.js reuses the date for 30 days, then regenerates the sitemap in the background on the next request. Choose a shorter <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles">preset profile</a> if your URLs change more often.</p>
<p>The current date is one of the <a href="#/docs/app/getting-started/caching#random-values-and-timestamps">random values and timestamps</a> that are not prerendered, along with <code>Date.now()</code>, <code>Math.random()</code>, and <code>crypto.randomUUID()</code>. A sitemap is also generated on every request when it fetches data without caching it, such as a list of posts from a CMS. The <code>use cache</code> directive covers all of these cases.</p>
<p>The build succeeds without a warning in each case, so check the route table that <code>next build</code> prints. A prerendered sitemap is marked <code>○</code> (Static), and a sitemap generated on every request is marked <code>ƒ</code> (Dynamic):</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)       Revalidate  Expire
┌ ○ /
├ ○ /_not-found
└ ○ /sitemap.xml         30d      1y


○  (Static)  prerendered as static content</code></pre>
<h3 id="image-sitemaps">Image Sitemaps</h3>
<p>You can use <code>images</code> property to create image sitemaps. Learn more details in the <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps">Google Developer Docs</a>.</p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://example.com',
      lastModified: '2021-01-01',
      changeFrequency: 'weekly',
      priority: 0.5,
      images: ['https://example.com/image.jpg'],
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
&gt;
  &lt;url&gt;
    &lt;loc&gt;https://example.com&lt;/loc&gt;
    &lt;image:image&gt;
      &lt;image:loc&gt;https://example.com/image.jpg&lt;/image:loc&gt;
    &lt;/image:image&gt;
    &lt;lastmod&gt;2021-01-01&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="video-sitemaps">Video Sitemaps</h3>
<p>You can use <code>videos</code> property to create video sitemaps. Learn more details in the <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps">Google Developer Docs</a>.</p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://example.com',
      lastModified: '2021-01-01',
      changeFrequency: 'weekly',
      priority: 0.5,
      videos: [
        {
          title: 'example',
          thumbnail_loc: 'https://example.com/image.jpg',
          description: 'this is the description',
        },
      ],
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
&gt;
  &lt;url&gt;
    &lt;loc&gt;https://example.com&lt;/loc&gt;
    &lt;video:video&gt;
      &lt;video:title&gt;example&lt;/video:title&gt;
      &lt;video:thumbnail_loc&gt;https://example.com/image.jpg&lt;/video:thumbnail_loc&gt;
      &lt;video:description&gt;this is the description&lt;/video:description&gt;
    &lt;/video:video&gt;
    &lt;lastmod&gt;2021-01-01&lt;/lastmod&gt;
    &lt;changefreq&gt;weekly&lt;/changefreq&gt;
    &lt;priority&gt;0.5&lt;/priority&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="generate-a-localized-sitemap">Generate a localized Sitemap</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/sitemap.ts"'><code>import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es',
          de: 'https://acme.com/de',
        },
      },
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/about',
          de: 'https://acme.com/de/about',
        },
      },
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/blog',
          de: 'https://acme.com/de/blog',
        },
      },
    },
  ]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/sitemap.js"'><code>export default function sitemap() {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es',
          de: 'https://acme.com/de',
        },
      },
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/about',
          de: 'https://acme.com/de/about',
        },
      },
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      alternates: {
        languages: {
          es: 'https://acme.com/es/blog',
          de: 'https://acme.com/de/blog',
        },
      },
    },
  ]
}</code></pre>
<p>Output:</p>
<pre data-lang='xml title="acme.com/sitemap.xml"'><code>&lt;urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com&lt;/loc&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="es"
      href="https://acme.com/es"/&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="de"
      href="https://acme.com/de"/&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/about&lt;/loc&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="es"
      href="https://acme.com/es/about"/&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="de"
      href="https://acme.com/de/about"/&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
  &lt;/url&gt;
  &lt;url&gt;
    &lt;loc&gt;https://acme.com/blog&lt;/loc&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="es"
      href="https://acme.com/es/blog"/&gt;
    &lt;xhtml:link
      rel="alternate"
      hreflang="de"
      href="https://acme.com/de/blog"/&gt;
    &lt;lastmod&gt;2023-04-06T15:02:24.021Z&lt;/lastmod&gt;
  &lt;/url&gt;
&lt;/urlset&gt;</code></pre>
<h3 id="generating-multiple-sitemaps">Generating multiple sitemaps</h3>
<p>While a single sitemap will work for most applications. For large web applications, you may need to split a sitemap into multiple files.</p>
<p>There are two ways you can create multiple sitemaps:</p>
<ul>
<li>By nesting <code>sitemap.(xml|js|ts)</code> inside multiple route segments e.g. <code>app/sitemap.xml</code> and <code>app/products/sitemap.xml</code>.</li>
<li>By using the <a href="#/docs/app/api-reference/functions/generate-sitemaps"><code>generateSitemaps</code></a> function.</li>
</ul>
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
<p>Your generated sitemaps will be available at <code>/.../sitemap/[id].xml</code>. For example, <code>/product/sitemap/1.xml</code>.</p>
<p>See the <a href="#/docs/app/api-reference/functions/generate-sitemaps"><code>generateSitemaps</code> API reference</a> for more information.</p>
<h2 id="returns">Returns</h2>
<p>The default function exported from <code>sitemap.(xml|ts|js)</code> should return an array of objects with the following properties:</p>
<pre data-lang="tsx"><code>type Sitemap = Array&lt;{
  url: string
  lastModified?: string | Date
  changeFrequency?:
    | 'always'
    | 'hourly'
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'yearly'
    | 'never'
  priority?: number
  alternates?: {
    languages?: Languages&lt;string&gt;
  }
  images?: string[]
  videos?: Videos[]
}&gt;</code></pre>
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
<td><code>id</code> is now a promise that resolves to a <code>string</code>.</td>
</tr>
<tr>
<td><code>v14.2.0</code></td>
<td>Add localizations support.</td>
</tr>
<tr>
<td><code>v13.4.14</code></td>
<td>Add <code>changeFrequency</code> and <code>priority</code> attributes to sitemaps.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>sitemap</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn how to use the generateSitemaps function.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-sitemaps">generateSitemaps</a>: Learn how to use the generateSitemaps function to create multiple sitemaps for your application.</li>
</ul>
`
})
