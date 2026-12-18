registerDocument("/docs/app/api-reference/file-conventions/dynamic-routes", {
  ko: `<p>URL 경로는 경로 세그먼트의 순서입니다. App Router에서 세그먼트는 정적일 수 있습니다 (리터 값은 정확히 일치) 또는 동적 (URL에서 값을 캡처 한 위 홀더). 시간의 앞에 세그먼트의 값을 알 수 없다면 동적 데이터를 생성하기 위해 Dynamic Segment를 정의합니다. Next.js는 요청 시간에 채워진 경로 <code>params</code> prop을 통해 페이지에 캡처 된 값을 전달하거나 빌드 시간에 미리 렌더링합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>동적 세그먼트는 종종 경로 퍼짐, 루트 퍼짐, 또는 URL 퍼짐으로 언급됩니다.</p>
</blockquote>
<h2 id="convention">협약</h2>
<p>동적 세그먼트는 <code>[folderName]</code>의 정연한 브래킷의 폴더 이름을 감싸서 생성될 수 있습니다. 예를 들어, <code>[slug]</code>가 블로그 게시물에 대한 동적 세그먼트 인 <code>app/blog/[slug]/page.js</code>를 포함 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  return &lt;div&gt;My Post: {slug}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default async function Page({ params }) {
  const { slug } = await params
  return &lt;div&gt;My Post: {slug}&lt;/div&gt;
}</code></pre>
<p>동적 세그먼트는 <a href="#/docs/app/api-reference/file-conventions/layout">layout</a>, <a href="#/docs/app/api-reference/file-conventions/page">page</a>, <a href="#/docs/app/api-reference/file-conventions/route">route</a> 및 <a href="#/docs/app/api-reference/functions/generate-metadata#generatemetadata-function">generateMetadata</a> 기능에 <code>params</code> prop로 전달됩니다.</p>
<table>
<thead>
<tr>
<th>경로</th>
<th>예 URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>/blog/a</code></td>
<td><code>{ slug: 'a' }</code></td>
</tr>
<tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>/blog/b</code></td>
<td><code>{ slug: 'b' }</code></td>
</tr>
<tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>/blog/c</code></td>
<td><code>{ slug: 'c' }</code></td>
</tr>
</tbody></table>
<p>루트 레이아웃 전에 나타나는 동적 세그먼트는 <a href="#/docs/app/api-reference/functions/next-root-params">next/root-params</a>과 함께 모든 서버 컴포넌트에서 추가 할 수 있는 루트 매개 변가져오기니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<h3 id="in-client-components">클라이언트 컴포넌트에</h3>
<p>클라이언트 컴포넌트 페이지에서, props의 동적 세그먼트는 <a href="https://react.dev/reference/react/use">use</a> API를 사용하여 액세스 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>'use client'
import { use } from 'react'

export default function BlogPostPage({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = use(params)

  return (
    &lt;div&gt;
      &lt;p&gt;{slug}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>'use client'
import { use } from 'react'

export default function BlogPostPage({ params }) {
  const { slug } = use(params)

  return (
    &lt;div&gt;
      &lt;p&gt;{slug}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>또는 클라이언트 컴포넌트는 <a href="#/docs/app/api-reference/functions/use-params">useParams</a> 후크를 사용하여 <code>params</code>에 액세스 할 수 있습니다.</p>
<h3 id="catch-all-segments">Catch-all Segments</h3>
<p>동적 세그먼트는 브래킷 <code>[...folderName]</code> 내부의 ellipsis를 추가하여 모든 후속 세그먼트를 잡을 수 있습니다.</p>
<p>예를 들어, 앱/샵/[...slug]/page.js는 <code>/shop/clothes</code>와 일치하지만, <code>/shop/clothes/tops</code>, <code>/shop/clothes/tops/t-shirts</code>와 같은 <code>/shop/clothes/tops/t-shirts</code>와 일치합니다.</p>
<table>
<thead>
<tr>
<th>경로</th>
<th>예 URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h3 id="optional-catch-all-segments">옵션 캐치 - 모든 세그먼트</h3>
<p>Catch-all Segments는 두 배 정연한 부류에 있는 모수를 포함하여 선택될 수 있습니다: <code>[[...folderName]]</code>.</p>
<p>예를 들어 <code>app/shop/[[...slug]]/page.js</code>은 <code>/shop</code>, <code>/shop/clothes</code>, <code>/shop/clothes/tops</code>, <code>/shop/clothes/tops/t-shirts</code>와 일치합니다.</p>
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
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop</code></td>
<td><code>{ slug: undefined }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h3 id="typescript">TypeScript</h3>
<p>TypeScript를 사용하면 구성 <code>route</code> 세그먼트에 따라 <code>params</code> 유형의 <code>params</code>을 추가할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper">PageProps&lt;'/route'&gt;</a>, <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper">LayoutProps&lt;'/route'&gt;</a>, <a href="#/docs/app/api-reference/file-conventions/route#route-context-helper">RouteContext&lt;'/route'&gt;</a>를 <code>page</code>, <code>layout</code>, <code>route</code>을 각각 입력할 수 있습니다.</p>
<p><code>params</code> 값은 <code>string</code>, <code>string[]</code> 또는 <code>undefined</code> (선택적인 캐치 전체 세그먼트)로 입력되어, 값이 실행될 때까지 알려지지 않은 것처럼. 사용자는 주소 표시줄에 URL을 입력할 수 있으며, 이러한 광범위한 유형은 애플리케이션 코드가 모든 경우에 처리되도록 도와줍니다.</p>
<table>
<thead>
<tr>
<th>경로</th>
<th><code>params</code> 유형 정의</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>{ slug: string }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>{ slug: string[] }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>{ slug?: string[] }</code></td>
</tr>
<tr>
<td><code>app/[categoryId]/[itemId]/page.js</code></td>
<td><code>{ categoryId: string, itemId: string }</code></td>
</tr>
</tbody></table>
<p><code>params</code>이 제공하는 경로에 대해 작업하는 경우 <code>[locale]</code>는 알려진 언어 코드 세트와 같은 유효한 값의 고정 수를 가질 수 있으며, 사용자가 입력 할 수 있는 잘못된 <code>params</code>을 처리하는 실행 시간 검증을 사용할 수 있으며 알려진 세트에서 좁은 유형과 애플리케이션의 나머지를 할 수 있습니다.</p>
<pre data-lang='tsx title="/app/[locale]/page.tsx"'><code>import { notFound } from 'next/navigation'
import type { Locale } from '@i18n/types'
import { isValidLocale } from '@i18n/utils'

function assertValidLocale(value: string): asserts value is Locale {
  if (!isValidLocale(value)) notFound()
}

export default async function Page(props: PageProps&lt;'/[locale]'&gt;) {
  const { locale } = await props.params // locale is typed as string
  assertValidLocale(locale)
  // locale is now typed as Locale
}</code></pre>
<h2 id="behavior">동작 방식</h2>
<ul>
<li><code>params</code> prop은 약속입니다. <code>async</code>/<code>await</code> 또는 React의 사용 함수를 사용해야 하며, 값을 접근할 수 있습니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>params</code>은 동기 부여되었습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 액세스 할 수 있지만,이 행동은 미래에 감탄 될 것입니다.</li>
</ul>
</li>
</ul>
<h3 id="with-cache-components">캐시 컴포넌트와</h3>
<p>동적 경로 세그먼트를 가진 <a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>를 사용 할 때, 당신이 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>을 사용하는지 여부에 따라 어떻게 퍼짐을 처리하는 방법.</p>
<p><code>generateStaticParams</code>이 없다면, 파라m 값은 미리 렌더링 중 알 수 없으며, 파라ms runtime 데이터를 만듭니다. 낙하 UI를 제공하는 <code>&lt;Suspense&gt;</code> 경계에 파라m 액세스를 감싸야합니다.</p>
<p><code>generateStaticParams</code>을 사용하면 빌드 시간에 사용할 수 있는 샘플 파라미터 값을 제공합니다. 빌드 프로세스는 동적 콘텐츠 및 기타 실행 시간 API가 올바르게 처리되는 것을 검증 한 다음 샘플에 대한 정적 HTML 파일을 생성합니다. runtime params로 렌더링 된 페이지는 성공적인 첫 번째 요청 후 디스크에 저장됩니다.</p>
<p>아래 섹션은 패턴을 모두 보여줍니다.</p>
<h4 id="without-generatestaticparams"><code>generateStaticParams</code> 없이</h4>
<p>모든 params는 실행 시간 자료입니다. Param 접근은 Suspense fallback UI에 의해 감싸야 합니다. Next.js는 빌드 시간에 정적 쉘을 생성하고, 각 요청에 대한 내용 부하를 생성합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>페이지 레벨의 fallback UI를 위해 <a href="#/docs/app/api-reference/file-conventions/loading">loading.tsx</a>도 사용할 수 있습니다.</li>
<li>레이아웃에서, 최고 수준의 <code>params</code>을 기다리고 피하십시오. 이렇게하면 미리 렌더링 된 레이아웃을 방지합니다. 대신 <code>params</code>을 통과하면 필요한 컴포넌트로 아래로 약속합니다. 예를 들어 <a href="#/docs/app/getting-started/caching#maximizing-the-static-shell">정적 쉘을 극대화</a>하십시오.</li>
</ul>
</blockquote>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'

export default function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  return (
    &lt;div&gt;
      &lt;h1&gt;Blog Post&lt;/h1&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        {params.then(({ slug }) =&gt; (
          &lt;Content slug={slug} /&gt;
        ))}
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function Content({ slug }: { slug: string }) {
  const res = await fetch(\`https://api.vercel.app/blog/\${slug}\`)
  const post = await res.json()

  return (
    &lt;article&gt;
      &lt;h2&gt;{post.title}&lt;/h2&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}</code></pre>
<h4 id="with-generatestaticparams"><code>generateStaticParams</code>로</h4>
<p>빌드 시간에 페이지를 미리 미리 결정하는 시간을 제공하십시오. 필요한 모든 경로 또는 하위 세트를 미리 정의 할 수 있습니다.</p>
<p>빌드 프로세스 동안, 경로는 HTML 결과를 수집하는 각 샘플 퍼럼과 함께 실행됩니다. 동적 콘텐츠 또는 실행 시간 데이터가 잘못된 접근되면 빌드가 실패합니다.</p>
<pre data-lang='tsx highlight={3-5,8,19} title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'

export async function generateStaticParams() {
  return [{ slug: '1' }, { slug: '2' }, { slug: '3' }]
}

export default async function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  return (
    &lt;div&gt;
      &lt;h1&gt;Blog Post&lt;/h1&gt;
      &lt;Content slug={slug} /&gt;
    &lt;/div&gt;
  )
}

async function Content({ slug }: { slug: string }) {
  const post = await getPost(slug)
  return (
    &lt;article&gt;
      &lt;h2&gt;{post.title}&lt;/h2&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}

async function getPost(slug: string) {
  'use cache'
  const res = await fetch(\`https://api.vercel.app/blog/\${slug}\`)
  return res.json()
}</code></pre>
<p>Build-time validation만 샘플 퍼러움과 실행되는 코드 경로만 다룹니다. 여러분의 경로가 런타임 API에 접근하는 조건 논리가 있다면, 샘플에 없는 특정 퍼머 값에 접근할 수 없는 경우, 그 자리는 빌드 시간에 유효하지 않습니다.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { cookies } from 'next/headers'

export async function generateStaticParams() {
  return [{ slug: 'public-post' }, { slug: 'hello-world' }]
}

export default async function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  if (slug.startsWith('private-')) {
    // This branch is never executed at build time
    // Runtime requests for 'private-*' slugs will error
    return &lt;PrivatePost slug={slug} /&gt;
  }

  return &lt;PublicPost slug={slug} /&gt;
}

async function PrivatePost({ slug }: { slug: string }) {
  const token = (await cookies()).get('token')
  // ... fetch and render private post using token for auth
}</code></pre>
<p>runtime params는 createStaticParams에 의해 반환되지 않습니다., 유효성은 첫 번째 요청에 발생합니다. 위의 예에서, 개인과 함께 시작 슬러그의 요청은 Suspense 경계없이 Cookies()에 액세스하기 때문에 실패합니다. 상태 분지는 성공적으로 얻고 후속 요청에 디스크에 저장되지 않는 다른 실행 시간 params.</p>
<p>이 문제를 해결하려면 <code>PrivatePost</code>을 Suspense로 포장하십시오.</p>
<pre data-lang='tsx highlight={13-15} title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'

export async function generateStaticParams() {
  return [{ slug: 'public-post' }, { slug: 'hello-world' }]
}

export default async function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  if (slug.startsWith('private-')) {
    return (
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        &lt;PrivatePost slug={slug} /&gt;
      &lt;/Suspense&gt;
    )
  }

  return &lt;PublicPost slug={slug} /&gt;
}

async function PrivatePost({ slug }: { slug: string }) {
  const token = (await cookies()).get('token')
  // ... fetch and render private post using token for auth
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="with-generatestaticparams-1"><code>generateStaticParams</code>로</h3>
<p><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a> 함수는 요청 시간에 대신 빌드 시간에 경로를 생성하는 데 사용될 수 있습니다. <a href="#/docs/app/glossary#prerendering">↗ statically generate</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><code>fetch</code> 내부 <code>generateStaticParams</code> 기능을 사용할 때 요청은 자동으로 삭제됩니다. 이 같은 데이터 레이아웃, 페이지 및 기타 <code>generateStaticParams</code> 기능에 대한 여러 네트워크 통화를 방지하고 빌드 시간을 단축합니다. <a href="#/docs/app/glossary#memoization">↗ automatically deduplicated</a></p>
<h3 id="dynamic-get-route-handlers-with-generatestaticparams"><code>generateStaticParams</code>을 가진 동적인 얻 경로 Handlers</h3>
<p><code>generateStaticParams</code>은 동적 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>와 협력하여 API 응답을 빌드 시간에 할당합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/posts/[id]/route.ts"'><code>export async function generateStaticParams() {
  const posts: { id: number }[] = await fetch(
    'https://api.vercel.app/blog'
  ).then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    id: \`\${post.id}\`,
  }))
}

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[id]'&gt;
) {
  const { id } = await params
  const res = await fetch(\`https://api.vercel.app/blog/\${id}\`)

  if (!res.ok) {
    return Response.json({ error: 'Post not found' }, { status: 404 })
  }

  const post = await res.json()
  return Response.json(post)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/posts/[id]/route.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )

  return posts.map((post) =&gt; ({
    id: \`\${post.id}\`,
  }))
}

export async function GET(request, { params }) {
  const { id } = await params
  const res = await fetch(\`https://api.vercel.app/blog/\${id}\`)

  if (!res.ok) {
    return Response.json({ error: 'Post not found' }, { status: 404 })
  }

  const post = await res.json()
  return Response.json(post)
}</code></pre>
<p>이 예에서 <code>generateStaticParams</code>이 반환 한 모든 블로그 게시물 ID에 대한 경로 핸들러는 빌드 시간에 기본적으로 생성됩니다. 다른 ID에 요청은 요청 시간에 동적 처리됩니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>다음을 할 수 있는 것에 대한 자세한 내용은 다음 섹션을 권장합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>: generateStaticParams 함수에 대한 API 참조.</li>
</ul>
`,
  en: `<p>A URL path is a sequence of path segments. In the App Router, a segment may be <strong>static</strong> (a literal value matched exactly) or <strong>dynamic</strong> (a placeholder that captures a value from the URL). When you don't know a segment's value ahead of time, define a Dynamic Segment to create routes from dynamic data. Next.js passes the captured values to your page via the path <code>params</code> prop, either filled in at request time or prerendered at build time.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Dynamic Segments are often referred to as path params, route params, or URL params.</p>
</blockquote>
<h2 id="convention">Convention</h2>
<p>A Dynamic Segment can be created by wrapping a folder's name in square brackets: <code>[folderName]</code>. For example, a blog could include the following route <code>app/blog/[slug]/page.js</code> where <code>[slug]</code> is the Dynamic Segment for blog posts.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  return &lt;div&gt;My Post: {slug}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default async function Page({ params }) {
  const { slug } = await params
  return &lt;div&gt;My Post: {slug}&lt;/div&gt;
}</code></pre>
<p>Dynamic Segments are passed as the <code>params</code> prop to <a href="#/docs/app/api-reference/file-conventions/layout"><code>layout</code></a>, <a href="#/docs/app/api-reference/file-conventions/page"><code>page</code></a>, <a href="#/docs/app/api-reference/file-conventions/route"><code>route</code></a>, and <a href="#/docs/app/api-reference/functions/generate-metadata#generatemetadata-function"><code>generateMetadata</code></a> functions.</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>Example URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>/blog/a</code></td>
<td><code>{ slug: 'a' }</code></td>
</tr>
<tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>/blog/b</code></td>
<td><code>{ slug: 'b' }</code></td>
</tr>
<tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>/blog/c</code></td>
<td><code>{ slug: 'c' }</code></td>
</tr>
</tbody></table>
<p>Dynamic segments that appear before the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a> are <strong>root parameters</strong>, which can additionally be read from any Server Component with <a href="#/docs/app/api-reference/functions/next-root-params"><code>next/root-params</code></a>.</p>
<h3 id="in-client-components">In Client Components</h3>
<p>In a Client Component <strong>page</strong>, dynamic segments from props can be accessed using the <a href="https://react.dev/reference/react/use"><code>use</code></a> API.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>'use client'
import { use } from 'react'

export default function BlogPostPage({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = use(params)

  return (
    &lt;div&gt;
      &lt;p&gt;{slug}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>'use client'
import { use } from 'react'

export default function BlogPostPage({ params }) {
  const { slug } = use(params)

  return (
    &lt;div&gt;
      &lt;p&gt;{slug}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Alternatively Client Components can use the <a href="#/docs/app/api-reference/functions/use-params"><code>useParams</code></a> hook to access the <code>params</code> anywhere in the Client Component tree.</p>
<h3 id="catch-all-segments">Catch-all Segments</h3>
<p>Dynamic Segments can be extended to <strong>catch-all</strong> subsequent segments by adding an ellipsis inside the brackets <code>[...folderName]</code>.</p>
<p>For example, <code>app/shop/[...slug]/page.js</code> will match <code>/shop/clothes</code>, but also <code>/shop/clothes/tops</code>, <code>/shop/clothes/tops/t-shirts</code>, and so on.</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>Example URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h3 id="optional-catch-all-segments">Optional Catch-all Segments</h3>
<p>Catch-all Segments can be made <strong>optional</strong> by including the parameter in double square brackets: <code>[[...folderName]]</code>.</p>
<p>For example, <code>app/shop/[[...slug]]/page.js</code> will <strong>also</strong> match <code>/shop</code>, in addition to <code>/shop/clothes</code>, <code>/shop/clothes/tops</code>, <code>/shop/clothes/tops/t-shirts</code>.</p>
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
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop</code></td>
<td><code>{ slug: undefined }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop/a</code></td>
<td><code>{ slug: ['a'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop/a/b</code></td>
<td><code>{ slug: ['a', 'b'] }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>/shop/a/b/c</code></td>
<td><code>{ slug: ['a', 'b', 'c'] }</code></td>
</tr>
</tbody></table>
<h3 id="typescript">TypeScript</h3>
<p>When using TypeScript, you can add types for <code>params</code> depending on your configured route segment — use <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper"><code>PageProps&lt;'/route'&gt;</code></a>, <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper"><code>LayoutProps&lt;'/route'&gt;</code></a>, or <a href="#/docs/app/api-reference/file-conventions/route#route-context-helper"><code>RouteContext&lt;'/route'&gt;</code></a> to type <code>params</code> in <code>page</code>, <code>layout</code>, and <code>route</code> respectively.</p>
<p>Route <code>params</code> values are typed as <code>string</code>, <code>string[]</code>, or <code>undefined</code> (for optional catch-all segments), because their values aren't known until runtime. Users can enter any URL into the address bar, and these broad types help ensure that your application code handles all these possible cases.</p>
<table>
<thead>
<tr>
<th>Route</th>
<th><code>params</code> Type Definition</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/[slug]/page.js</code></td>
<td><code>{ slug: string }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>{ slug: string[] }</code></td>
</tr>
<tr>
<td><code>app/shop/[[...slug]]/page.js</code></td>
<td><code>{ slug?: string[] }</code></td>
</tr>
<tr>
<td><code>app/[categoryId]/[itemId]/page.js</code></td>
<td><code>{ categoryId: string, itemId: string }</code></td>
</tr>
</tbody></table>
<p>If you're working on a route where <code>params</code> can only have a fixed number of valid values, such as a <code>[locale]</code> param with a known set of language codes, you can use runtime validation to handle any invalid params a user may enter, and let the rest of your application work with the narrower type from your known set.</p>
<pre data-lang='tsx title="/app/[locale]/page.tsx"'><code>import { notFound } from 'next/navigation'
import type { Locale } from '@i18n/types'
import { isValidLocale } from '@i18n/utils'

function assertValidLocale(value: string): asserts value is Locale {
  if (!isValidLocale(value)) notFound()
}

export default async function Page(props: PageProps&lt;'/[locale]'&gt;) {
  const { locale } = await props.params // locale is typed as string
  assertValidLocale(locale)
  // locale is now typed as Locale
}</code></pre>
<h2 id="behavior">Behavior</h2>
<ul>
<li>Since the <code>params</code> prop is a promise. You must use <code>async</code>/<code>await</code> or React's use function to access the values.<ul>
<li>In version 14 and earlier, <code>params</code> was a synchronous prop. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
</ul>
<h3 id="with-cache-components">With Cache Components</h3>
<p>When using <a href="#/docs/app/getting-started/caching">Cache Components</a> with dynamic route segments, how you handle params depends on whether you use <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>.</p>
<p>Without <code>generateStaticParams</code>, param values are unknown during prerendering, making params runtime data. You must wrap param access in <code>&lt;Suspense&gt;</code> boundaries to provide fallback UI.</p>
<p>With <code>generateStaticParams</code>, you provide sample param values that can be used at build time. The build process validates that dynamic content and other runtime APIs are correctly handled, then generates static HTML files for the samples. Pages rendered with runtime params are saved to disk after a successful first request.</p>
<p>The sections below demonstrate both patterns.</p>
<h4 id="without-generatestaticparams">Without <code>generateStaticParams</code></h4>
<p>All params are runtime data. Param access must be wrapped by Suspense fallback UI. Next.js generates a static shell at build time, and content loads on each request.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>You can also use <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a> for page-level fallback UI.</li>
<li>In layouts, avoid awaiting <code>params</code> at the top level. Doing so prevents the layout from being prerendered. Instead, pass the params promise down to the component that needs it and await there. See <a href="#/docs/app/getting-started/caching#maximizing-the-static-shell">Maximizing the static shell</a> for examples.</li>
</ul>
</blockquote>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'

export default function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  return (
    &lt;div&gt;
      &lt;h1&gt;Blog Post&lt;/h1&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        {params.then(({ slug }) =&gt; (
          &lt;Content slug={slug} /&gt;
        ))}
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function Content({ slug }: { slug: string }) {
  const res = await fetch(\`https://api.vercel.app/blog/\${slug}\`)
  const post = await res.json()

  return (
    &lt;article&gt;
      &lt;h2&gt;{post.title}&lt;/h2&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}</code></pre>
<h4 id="with-generatestaticparams">With <code>generateStaticParams</code></h4>
<p>Provide params ahead of time to prerender pages at build time. You can prerender all routes or a subset depending on your needs.</p>
<p>During the build process, the route is executed with each sample param to collect the HTML result. If dynamic content or runtime data are accessed incorrectly, the build will fail.</p>
<pre data-lang='tsx highlight={3-5,8,19} title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'

export async function generateStaticParams() {
  return [{ slug: '1' }, { slug: '2' }, { slug: '3' }]
}

export default async function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  return (
    &lt;div&gt;
      &lt;h1&gt;Blog Post&lt;/h1&gt;
      &lt;Content slug={slug} /&gt;
    &lt;/div&gt;
  )
}

async function Content({ slug }: { slug: string }) {
  const post = await getPost(slug)
  return (
    &lt;article&gt;
      &lt;h2&gt;{post.title}&lt;/h2&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}

async function getPost(slug: string) {
  'use cache'
  const res = await fetch(\`https://api.vercel.app/blog/\${slug}\`)
  return res.json()
}</code></pre>
<p>Build-time validation only covers code paths that execute with the sample params. If your route has conditional logic that accesses runtime APIs for certain param values not in your samples, those branches won't be validated at build time:</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { cookies } from 'next/headers'

export async function generateStaticParams() {
  return [{ slug: 'public-post' }, { slug: 'hello-world' }]
}

export default async function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  if (slug.startsWith('private-')) {
    // This branch is never executed at build time
    // Runtime requests for 'private-*' slugs will error
    return &lt;PrivatePost slug={slug} /&gt;
  }

  return &lt;PublicPost slug={slug} /&gt;
}

async function PrivatePost({ slug }: { slug: string }) {
  const token = (await cookies()).get('token')
  // ... fetch and render private post using token for auth
}</code></pre>
<p>For runtime params not returned by <code>generateStaticParams</code>, validation occurs during the first request. In the example above, requests for slugs starting with <code>private-</code> will fail because <code>PrivatePost</code> accesses <code>cookies()</code> without a Suspense boundary. Other runtime params that don't hit the conditional branch will render successfully and be saved to disk for subsequent requests.</p>
<p>To fix this, wrap <code>PrivatePost</code> with Suspense:</p>
<pre data-lang='tsx highlight={13-15} title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'

export async function generateStaticParams() {
  return [{ slug: 'public-post' }, { slug: 'hello-world' }]
}

export default async function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  if (slug.startsWith('private-')) {
    return (
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        &lt;PrivatePost slug={slug} /&gt;
      &lt;/Suspense&gt;
    )
  }

  return &lt;PublicPost slug={slug} /&gt;
}

async function PrivatePost({ slug }: { slug: string }) {
  const token = (await cookies()).get('token')
  // ... fetch and render private post using token for auth
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="with-generatestaticparams-1">With <code>generateStaticParams</code></h3>
<p>The <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> function can be used to <a href="#/docs/app/glossary#prerendering">statically generate</a> routes at build time instead of on-demand at request time.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p>When using <code>fetch</code> inside the <code>generateStaticParams</code> function, the requests are <a href="#/docs/app/glossary#memoization">automatically deduplicated</a>. This avoids multiple network calls for the same data Layouts, Pages, and other <code>generateStaticParams</code> functions, speeding up build time.</p>
<h3 id="dynamic-get-route-handlers-with-generatestaticparams">Dynamic GET Route Handlers with <code>generateStaticParams</code></h3>
<p><code>generateStaticParams</code> also works with dynamic <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> to statically generate API responses at build time:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/posts/[id]/route.ts"'><code>export async function generateStaticParams() {
  const posts: { id: number }[] = await fetch(
    'https://api.vercel.app/blog'
  ).then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    id: \`\${post.id}\`,
  }))
}

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[id]'&gt;
) {
  const { id } = await params
  const res = await fetch(\`https://api.vercel.app/blog/\${id}\`)

  if (!res.ok) {
    return Response.json({ error: 'Post not found' }, { status: 404 })
  }

  const post = await res.json()
  return Response.json(post)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/posts/[id]/route.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )

  return posts.map((post) =&gt; ({
    id: \`\${post.id}\`,
  }))
}

export async function GET(request, { params }) {
  const { id } = await params
  const res = await fetch(\`https://api.vercel.app/blog/\${id}\`)

  if (!res.ok) {
    return Response.json({ error: 'Post not found' }, { status: 404 })
  }

  const post = await res.json()
  return Response.json(post)
}</code></pre>
<p>In this example, route handlers for all blog post IDs returned by <code>generateStaticParams</code> will be statically generated at build time. Requests to other IDs will be handled dynamically at request time.</p>
<h2 id="next-steps">Next Steps</h2>
<p>For more information on what to do next, we recommend the following sections</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>: API reference for the generateStaticParams function.</li>
</ul>
`
})
