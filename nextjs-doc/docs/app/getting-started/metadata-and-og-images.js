registerDocument("/docs/app/getting-started/metadata-and-og-images", {
  ko: `<p>Metadata APIs는 향상된 SEO 및 웹 공유성을 위해 애플리케이션 메타 데이터를 정의하는 데 사용될 수 있으며 다음과 같습니다.</p>
<ol>
<li>정적 <code>metadata</code> 객체 <a href="#/docs/app/getting-started/metadata-and-og-images#static-metadata">↗ 정적 메타 데이터 객체</a></li>
<li>동적 <code>generateMetadata</code> 기능 <a href="#/docs/app/getting-started/metadata-and-og-images#generated-metadata">↗ 동적 generateMetadata 함수</a></li>
<li>정적 또는 동적 생성 <a href="#/docs/app/getting-started/metadata-and-og-images#favicons">favicons</a> 및 OG 이미지를 추가하는 데 사용할 수 있는 특수 파일 컨벤션. <a href="#/docs/app/api-reference/file-conventions/metadata">↗ file conventions</a> <a href="#/docs/app/getting-started/metadata-and-og-images#static-open-graph-images">↗ OG images</a></li>
</ol>
<p>위의 모든 옵션으로 Next.js는 브라우저의 개발자 도구에서 검사 할 수 있는 페이지에 관련된 <code>&lt;head&gt;</code> 태그를 자동으로 생성합니다.</p>
<p><code>metadata</code> 객체와 <code>generateMetadata</code> 함수 내보내기는 Server 컴포넌트에서만 지원됩니다.</p>
<h2 id="default-fields">기본 필드</h2>
<p>항상 루트가 메타데이터를 정의하지 않는 경우에도 두 개의 기본 <code>meta</code> 태그가 있습니다.</p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta#attr-charset">meta charset tag</a>는 웹 사이트에 문자 인코딩을 설정합니다.</li>
<li><a href="https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag">meta viewport tag</a>는 다른 장치를 위해 조정하기 위하여 웹사이트에 대한 전망 항구 폭과 가늠자를 놓습니다.</li>
</ul>
<pre data-lang="html"><code>&lt;meta charset="utf-8" /&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;</code></pre>
<p>다른 메타데이터 필드는 <code>Metadata</code> 객체(정전 메타데이터) 또는 <code>generateMetadata</code> 함수( 생성된 메타데이터)로 정의할 수 있습니다. <a href="#/docs/app/getting-started/metadata-and-og-images#static-metadata">↗ static metadata</a> <a href="#/docs/app/getting-started/metadata-and-og-images#generated-metadata">↗ generated metadata</a></p>
<h2 id="static-metadata">Static metadata</h2>
<p>정적 메타데이터를 정의하려면 <code>Metadata</code> 객체를 정적 <a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a> 또는 <a href="#/docs/app/api-reference/file-conventions/page">page.js</a> 파일로부터 내보내십시오. 예를 들어, 블로그 경로에 제목과 설명을 추가하려면: <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-object">↗ Metadata object</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Blog',
  description: '...',
}

export default function Layout() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/layout.js"'><code>export const metadata = {
  title: 'My Blog',
  description: '...',
}

export default function Layout() {}</code></pre>
<p><code>generateMetadata</code> 문서에서 사용 가능한 옵션의 전체 목록을 볼 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields">↗ generateMetadata documentation</a></p>
<h2 id="generated-metadata">메타데이터</h2>
<p><a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a> 함수를 <code>fetch</code> 메타데이터에 사용할 수 있습니다. 예를 들어 <code>fetch</code>에 제목과 특정 블로그 게시물에 대한 설명:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise&lt;Metadata&gt; {
  const slug = (await params).slug

  // fetch post information
  const post = await fetch(\`https://api.vercel.app/blog/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return {
    title: post.title,
    description: post.description,
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateMetadata({ params, searchParams }, parent) {
  const slug = (await params).slug

  // fetch post information
  const post = await fetch(\`https://api.vercel.app/blog/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return {
    title: post.title,
    description: post.description,
  }
}

export default function Page({ params, searchParams }) {}</code></pre>
<h3 id="streaming-metadata">metadata를 스트리밍</h3>
<p>동적 렌더링 된 페이지를 위해 Next.js는 메타 데이터를 별도로 스트리밍하며, UI 렌더링을 차단하지 않고 HTML에 주입하면 생성됩니다.</p>
<p>metadata 스트리밍은 시각화 콘텐츠를 스트림을 먼저 할 수 있도록 감지 된 성능을 향상시킵니다.</p>
<p>메타데이터를 스트리밍하는 것은 <code>&lt;head&gt;</code> 태그(예: <code>Twitterbot</code>, <code>Slackbot</code>, <code>Bingbot</code>)에서 메타데이터를 기대하는 봇과 크롤러에 대한 사용이 불가능합니다. 이 기능은 수신 요청에서 User Agent 헤더를 사용하여 감지됩니다.</p>
<p>다음의 <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#disabling">htmlLimitedBots</a> 옵션과 함께 Metadata를 완전하게 스트리밍하거나 비활성화할 수 있습니다.</p>
<p>Prerendered pages는 메타데이터가 구축 시간에 해결되지 않았기 때문에 스트리밍을 사용하지 않습니다.</p>
<p>Metadata 스트리밍에 대해 자세히 알아보세요. <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">↗ streaming metadata</a></p>
<h3 id="memoizing-data-requests">Memoizing 데이터 요청</h3>
<p>메타데이터와 페이지 자체에 대한 동일한 데이터를 읽을 필요가있는 경우가 있습니다. 중복 요청을 방지하려면 React의 <code>cache</code> 함수를 사용하여 반품 값만 제거하고 데이터를 한번에 끌어올릴 수 있습니다. 예를 들어, 블로그 게시물 정보를 메타 데이터와 페이지 모두에 넣기 : <a href="https://react.dev/reference/react/cache">↗ cache function</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="app/lib/data.ts"'><code>import { cache } from 'react'
import { db } from '@/app/lib/db'

// getPost will be used twice, but execute only once
export const getPost = cache(async (slug: string) =&gt; {
  const res = await db.query.posts.findFirst({ where: eq(posts.slug, slug) })
  return res
})</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { getPost } from '@/app/lib/data'

export async function generateMetadata({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)
  return {
    title: post.title,
    description: post.description,
  }
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)
  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={5} title="app/lib/data.js"'><code>import { cache } from 'react'
import { db } from '@/app/lib/db'

// getPost will be used twice, but execute only once
export const getPost = cache(async (slug) =&gt; {
  const res = await db.query.posts.findFirst({ where: eq(posts.slug, slug) })
  return res
})</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { getPost } from '@/app/lib/data'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  return {
    title: post.title,
    description: post.description,
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<h2 id="file-based-metadata">File-based metadata</h2>
<p>다음 특수 파일은 metadata에 사용할 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon.ico, 사과-icon.jpg, 아이콘.jpg</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">파일 형식: .jpg (2000x768)</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots">robots.txt</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a></li>
</ul>
<p>이 파일을 static metadata로 사용할 수 있습니다. 또는 프로그래밍할 수 있습니다.</p>
<h2 id="favicons">Favicons</h2>
<p>Favicons는 책갈피 및 검색 결과에 귀하의 사이트를 나타내는 작은 아이콘입니다. 애플리케이션에 favicon을 추가하려면 <code>favicon.ico</code>을 만들고 앱 폴더의 루트에 추가하십시오.</p>
<p><img alt="Favicon Special File inside the App Folder with sibling layout and page files" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/favicon-ico.png"/></p>
<blockquote>
<p>또한 프로그래밍할 수 있습니다. favicons를 코드를 사용하여 생성합니다. 자세한 내용은 <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon docs</a>를 참조하십시오.</p>
</blockquote>
<h2 id="static-open-graph-images">Static Open Graph 이미지</h2>
<p>Graph (OG) 이미지를 열고 소셜 미디어에서 사이트를 나타내는 이미지입니다. 애플리케이션에 정적 OG 이미지를 추가하려면 앱 폴더의 루트에 <code>opengraph-image.jpg</code> 파일을 만듭니다.</p>
<p><img alt="OG image special file inside the App folder with sibling layout and page files" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/opengraph-image.png"/></p>
<p><code>opengraph-image.jpg</code>을 더 깊이 폴더 구조를 만들 수 있는 특정 경로에 OG 이미지를 추가할 수 있습니다. 예를 들어 <code>/blog</code> 경로에 OG 이미지를 생성하기 위해 <code>opengraph-image.jpg</code> 파일을 <code>blog</code> 폴더에 추가하십시오.</p>
<p><img alt="OG image special file inside the blog folder" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/opengraph-image-blog.png"/></p>
<p>더 구체적인 이미지는 폴더 구조에서 위의 OG 이미지에 대한 선행을 취할 것입니다.</p>
<blockquote>
<p><code>jpeg</code>, <code>png</code>, <code>gif</code>등의 다른 이미지 포맷도 지원됩니다. 자세한 내용은 <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">Open Graph Image docs</a>를 참조하십시오.</p>
</blockquote>
<h2 id="generated-open-graph-images">Open Graph 이미지를 생성</h2>
<p><code>ImageResponse</code> 생성기는 JSX 및 CSS를 사용하여 동적 이미지를 생성 할 수 있습니다. 이것은 데이터에 따라 OG 이미지에 유용합니다. <a href="#/docs/app/api-reference/functions/image-response">↗ ImageResponse constructor</a></p>
<p>예를 들어, 각 블로그 게시물에 대한 고유 OG 이미지를 생성하기 위해 <code>blog/[slug]</code> 폴더 내부 <code>opengraph-image.tsx</code> 파일을 추가하고 <code>next/og</code>에서 <code>ImageResponse</code> 생성기를 가져다 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { getPost } from '@/app/lib/data'

// Image metadata
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
export default async function Image({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)

  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { getPost } from '@/app/lib/data'

// Image metadata
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
export default async function Image({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><code>ImageResponse</code>은 Flexbox 및 절대 위치, 사용자 정의 글꼴, 텍스트 포장, 중심, 및 배열 된 이미지를 포함한 일반적인 CSS 특성을 지원합니다. 지원된 CSS 속성의 전체 목록을 참조하십시오. <a href="#/docs/app/api-reference/functions/image-response">↗ See the full list of supported CSS properties</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Vercel OG 놀이터에서 예제를 사용할 수 있습니다. <a href="https://og-playground.vercel.app/">↗ Vercel OG Playground</a></li>
<li><code>ImageResponse</code>은 <a href="https://vercel.com/docs/og-image-generation">@vercel/og</a>, <a href="https://github.com/vercel/satori">satori</a> 및 <code>resvg</code>를 사용하여 HTML 및 CSS를 PNG로 변환합니다.</li>
<li>CSS 속성의 flexbox 및 하위 세트만 지원됩니다. 고급 레이아웃 (예 : <code>display: grid</code>)은 작동하지 않습니다.</li>
</ul>
</blockquote>
<h2 id="api-reference">API 레퍼런스</h2>
<p>이 페이지에 언급 된 Metadata API에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>: Metadata를 Next.js 애플리케이션에 추가하는 방법을 알아보세요. 검색 엔진 최적화 (SEO) 및 웹 공유성.</li>
<li><a href="#/docs/app/api-reference/functions/generate-viewport">generateViewport</a>: 생성된 API에 대한 참조.</li>
<li><a href="#/docs/app/api-reference/functions/image-response">ImageResponse</a>: ImageResponse 생성자에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: 메타데이터 파일 형식의 API 문서.</li>
<li>favicon, 아이콘 및 사과 아이콘 : Favicon, Icon 및 Apple Icon 파일 컨벤션에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">↗ favicon, icon, apple-icon</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image and twitter-image</a>: 오픈 그래프 이미지 및 Twitter 이미지 파일 형식의 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots">robots.txt</a>: robots.txt 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a>: 사이트 맵.xml 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots">htmlLimitedBots</a>: 초기 HTML 응답에서 메타데이터를 요구하는 사용자 에이전트를 지정합니다.</li>
</ul>
`,
  en: `<p>The Metadata APIs can be used to define your application metadata for improved SEO and web shareability and include:</p>
<ol>
<li><a href="#/docs/app/getting-started/metadata-and-og-images#static-metadata">The static <code>metadata</code> object</a></li>
<li><a href="#/docs/app/getting-started/metadata-and-og-images#generated-metadata">The dynamic <code>generateMetadata</code> function</a></li>
<li>Special <a href="#/docs/app/api-reference/file-conventions/metadata">file conventions</a> that can be used to add static or dynamically generated <a href="#/docs/app/getting-started/metadata-and-og-images#favicons">favicons</a> and <a href="#/docs/app/getting-started/metadata-and-og-images#static-open-graph-images">OG images</a>.</li>
</ol>
<p>With all the options above, Next.js will automatically generate the relevant <code>&lt;head&gt;</code> tags for your page, which can be inspected in the browser's developer tools.</p>
<p>The <code>metadata</code> object and <code>generateMetadata</code> function exports are only supported in Server Components.</p>
<h2 id="default-fields">Default fields</h2>
<p>There are two default <code>meta</code> tags that are always added even if a route doesn't define metadata:</p>
<ul>
<li>The <a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta#attr-charset">meta charset tag</a> sets the character encoding for the website.</li>
<li>The <a href="https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag">meta viewport tag</a> sets the viewport width and scale for the website to adjust for different devices.</li>
</ul>
<pre data-lang="html"><code>&lt;meta charset="utf-8" /&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;</code></pre>
<p>The other metadata fields can be defined with the <code>Metadata</code> object (for <a href="#/docs/app/getting-started/metadata-and-og-images#static-metadata">static metadata</a>) or the <code>generateMetadata</code> function (for <a href="#/docs/app/getting-started/metadata-and-og-images#generated-metadata">generated metadata</a>).</p>
<h2 id="static-metadata">Static metadata</h2>
<p>To define static metadata, export a <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-object"><code>Metadata</code> object</a> from a static <a href="#/docs/app/api-reference/file-conventions/layout"><code>layout.js</code></a> or <a href="#/docs/app/api-reference/file-conventions/page"><code>page.js</code></a> file. For example, to add a title and description to the blog route:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Blog',
  description: '...',
}

export default function Layout() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/layout.js"'><code>export const metadata = {
  title: 'My Blog',
  description: '...',
}

export default function Layout() {}</code></pre>
<p>You can view a full list of available options, in the <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields"><code>generateMetadata</code> documentation</a>.</p>
<h2 id="generated-metadata">Generated metadata</h2>
<p>You can use <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> function to <code>fetch</code> metadata that depends on data. For example, to fetch the title and description for a specific blog post:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise&lt;Metadata&gt; {
  const slug = (await params).slug

  // fetch post information
  const post = await fetch(\`https://api.vercel.app/blog/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return {
    title: post.title,
    description: post.description,
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateMetadata({ params, searchParams }, parent) {
  const slug = (await params).slug

  // fetch post information
  const post = await fetch(\`https://api.vercel.app/blog/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return {
    title: post.title,
    description: post.description,
  }
}

export default function Page({ params, searchParams }) {}</code></pre>
<h3 id="streaming-metadata">Streaming metadata</h3>
<p>For dynamically rendered pages, Next.js streams metadata separately, injecting it into the HTML once <code>generateMetadata</code> resolves, without blocking UI rendering.</p>
<p>Streaming metadata improves perceived performance by allowing visual content to stream first.</p>
<p>Streaming metadata is <strong>disabled for bots and crawlers</strong> that expect metadata to be in the <code>&lt;head&gt;</code> tag (e.g. <code>Twitterbot</code>, <code>Slackbot</code>, <code>Bingbot</code>). These are detected by using the User Agent header from the incoming request.</p>
<p>You can customize or <strong>disable</strong> streaming metadata completely, with the <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#disabling"><code>htmlLimitedBots</code></a> option in your Next.js config file.</p>
<p>Prerendered pages don’t use streaming since metadata is resolved at build time.</p>
<p>Learn more about <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">streaming metadata</a>.</p>
<h3 id="memoizing-data-requests">Memoizing data requests</h3>
<p>There may be cases where you need to fetch the <strong>same</strong> data for metadata and the page itself. To avoid duplicate requests, you can use React's <a href="https://react.dev/reference/react/cache"><code>cache</code> function</a> to memoize the return value and only fetch the data once. For example, to fetch the blog post information for both the metadata and the page:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="app/lib/data.ts"'><code>import { cache } from 'react'
import { db } from '@/app/lib/db'

// getPost will be used twice, but execute only once
export const getPost = cache(async (slug: string) =&gt; {
  const res = await db.query.posts.findFirst({ where: eq(posts.slug, slug) })
  return res
})</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { getPost } from '@/app/lib/data'

export async function generateMetadata({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)
  return {
    title: post.title,
    description: post.description,
  }
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)
  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={5} title="app/lib/data.js"'><code>import { cache } from 'react'
import { db } from '@/app/lib/db'

// getPost will be used twice, but execute only once
export const getPost = cache(async (slug) =&gt; {
  const res = await db.query.posts.findFirst({ where: eq(posts.slug, slug) })
  return res
})</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { getPost } from '@/app/lib/data'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  return {
    title: post.title,
    description: post.description,
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<h2 id="file-based-metadata">File-based metadata</h2>
<p>The following special files are available for metadata:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon.ico, apple-icon.jpg, and icon.jpg</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image.jpg and twitter-image.jpg</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots">robots.txt</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a></li>
</ul>
<p>You can use these for static metadata, or you can programmatically generate these files with code.</p>
<h2 id="favicons">Favicons</h2>
<p>Favicons are small icons that represent your site in bookmarks and search results. To add a favicon to your application, create a <code>favicon.ico</code> and add to the root of the app folder.</p>
<p><img alt="Favicon Special File inside the App Folder with sibling layout and page files" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/favicon-ico.png"/></p>
<blockquote>
<p>You can also programmatically generate favicons using code. See the <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon docs</a> for more information.</p>
</blockquote>
<h2 id="static-open-graph-images">Static Open Graph images</h2>
<p>Open Graph (OG) images are images that represent your site in social media. To add a static OG image to your application, create a <code>opengraph-image.jpg</code> file in the root of the app folder.</p>
<p><img alt="OG image special file inside the App folder with sibling layout and page files" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/opengraph-image.png"/></p>
<p>You can also add OG images for specific routes by creating a <code>opengraph-image.jpg</code> deeper down the folder structure. For example, to create an OG image specific to the <code>/blog</code> route, add a <code>opengraph-image.jpg</code> file inside the <code>blog</code> folder.</p>
<p><img alt="OG image special file inside the blog folder" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/opengraph-image-blog.png"/></p>
<p>The more specific image will take precedence over any OG images above it in the folder structure.</p>
<blockquote>
<p>Other image formats such as <code>jpeg</code>, <code>png</code>, and <code>gif</code> are also supported. See the <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">Open Graph Image docs</a> for more information.</p>
</blockquote>
<h2 id="generated-open-graph-images">Generated Open Graph images</h2>
<p>The <a href="#/docs/app/api-reference/functions/image-response"><code>ImageResponse</code> constructor</a> allows you to generate dynamic images using JSX and CSS. This is useful for OG images that depend on data.</p>
<p>For example, to generate a unique OG image for each blog post, add an <code>opengraph-image.tsx</code> file inside the <code>blog/[slug]</code> folder, and import the <code>ImageResponse</code> constructor from <code>next/og</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { getPost } from '@/app/lib/data'

// Image metadata
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
export default async function Image({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)

  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { getPost } from '@/app/lib/data'

// Image metadata
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
export default async function Image({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><code>ImageResponse</code> supports common CSS properties including flexbox and absolute positioning, custom fonts, text wrapping, centering, and nested images. <a href="#/docs/app/api-reference/functions/image-response">See the full list of supported CSS properties</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Examples are available in the <a href="https://og-playground.vercel.app/">Vercel OG Playground</a>.</li>
<li><code>ImageResponse</code> uses <a href="https://vercel.com/docs/og-image-generation"><code>@vercel/og</code></a>, <a href="https://github.com/vercel/satori"><code>satori</code></a>, and <code>resvg</code> to convert HTML and CSS into PNG.</li>
<li>Only flexbox and a subset of CSS properties are supported. Advanced layouts (e.g. <code>display: grid</code>) will not work.</li>
</ul>
</blockquote>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about the Metadata APIs mentioned in this page.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>: Learn how to add Metadata to your Next.js application for improved search engine optimization (SEO) and web shareability.</li>
<li><a href="#/docs/app/api-reference/functions/generate-viewport">generateViewport</a>: API Reference for the generateViewport function.</li>
<li><a href="#/docs/app/api-reference/functions/image-response">ImageResponse</a>: API Reference for the ImageResponse constructor.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: API documentation for the metadata file conventions.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon, icon, and apple-icon</a>: API Reference for the Favicon, Icon and Apple Icon file conventions.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image and twitter-image</a>: API Reference for the Open Graph Image and Twitter Image file conventions.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots">robots.txt</a>: API Reference for robots.txt file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a>: API Reference for the sitemap.xml file.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots">htmlLimitedBots</a>: Specify user agents that require metadata in the initial HTML response.</li>
</ul>
`
})
