registerDocument("/docs/pages/api-reference/functions/get-static-paths", {
  ko: `<p>동적 루트를 사용하는 페이지에서 <code>getStaticPaths</code>라는 함수를 내보내면 Next.js는 <code>getStaticPaths</code>에 의해 지정된 모든 경로에 정적으로 사전 렌더링됩니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ 동적 라우트</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/repo/[name].tsx"'><code>import type {
  InferGetStaticPropsType,
  GetStaticProps,
  GetStaticPaths,
} from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getStaticPaths = (async () =&gt; {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}) satisfies GetStaticPaths

export const getStaticProps = (async (context) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}) satisfies GetStaticProps&lt;{
  repo: Repo
}&gt;

export default function Page({
  repo,
}: InferGetStaticPropsType&lt;typeof getStaticProps&gt;) {
  return repo.stargazers_count
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/repo/[name].js"'><code>export async function getStaticPaths() {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}

export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<h2 id="getstaticpaths-return-values">getStaticPaths의 반환 값</h2>
<p><code>getStaticPaths</code> 함수는 다음의 필수 속성을 가진 객체를 반환해야 합니다.</p>
<h3 id="paths"><code>paths</code></h3>
<p><code>paths</code> 키는 <code>paths</code>이 우선적으로 결정됩니다. 예를 들어 <code>pages/posts/[id].js</code>라는 동적 루트를 사용하는 페이지가 있다는 것을 suppose합니다. 이 페이지에서 <code>getStaticPaths</code>을 내보내면 <code>paths</code>에 대해 다음을 반환하십시오. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ 동적 라우트</a></p>
<pre data-lang="js"><code>return {
  paths: [
    { params: { id: '1' }},
    {
      params: { id: '2' },
      // with i18n configured the locale for the path can be returned as well
      locale: "en",
    },
  ],
  fallback: ...
}</code></pre>
<p>그런 다음 Next.js는 <code>pages/posts/[id].js</code>의 페이지 컴포넌트를 사용하여 <code>/posts/1</code> 및 <code>/posts/2</code>를 <code>next build</code>에서 생성합니다.</p>
<p>각 <code>params</code> 객체의 값은 페이지 이름에서 사용되는 매개 변수에 일치해야 합니다.</p>
<ul>
<li>페이지 이름은 <code>pages/posts/[postId]/[commentId]</code> 인 경우 <code>params</code>는 <code>postId</code> 및 <code>commentId</code>를 포함해야 합니다.</li>
<li>페이지 이름은 <code>pages/[...slug]</code>과 같은 캐치 모든 루트를 사용한다면 <code>params</code>는 <code>slug</code> (무엇이되는)을 포함해야 합니다. 이 배열이 <code>['hello', 'world']</code> 인 경우 다음 Next.js는 <code>/hello/world</code>의 페이지를 기본적으로 생성합니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes#catch-all-segments">↗ catch-all routes</a></li>
<li>페이지가 선택된 캐치 전체 경로를 사용한다면, <code>null</code>, <code>[]</code>, <code>undefined</code> 또는 <code>false</code>를 사용하여 루트를 렌더링합니다. 예를 들어 <code>pages/[[...slug]]</code>에 <code>slug: false</code>를 공급하면 Next.js는 페이지 <code>/</code>을 기본적으로 생성합니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes#optional-catch-all-segments">↗ optional catch-all route</a></li>
</ul>
<p><code>params</code> 문자열은 case-sensitive이며 이상적으로 경로가 올바르게 생성되도록 정상화되어야합니다. 예를 들어, <code>WoRLD</code>가 파라m에 반환되면 <code>WoRLD</code>가 실제 경로가 방문하지 않는 경우에만 일치합니다.</p>
<p>파라스 객체의 별도의 로컬 필드는 i18n이 설정되면 반환될 수 있으며, 생성된 경로에 대한 <code>locale</code>를 구성합니다. <a href="#/docs/pages/guides/internationalization">↗ i18n is configured</a></p>
<h3 id="fallback-false"><code>fallback: false</code></h3>
<p><code>fallback</code>이 <code>false</code>인 경우 <code>getStaticPaths</code>가 반환되지 않은 경로는 404 페이지에 표시됩니다.</p>
<p><code>next build</code>이 실행되면, Next.js는 <code>getStaticPaths</code>가 <code>fallback: false</code>를 반환하면 <code>getStaticPaths</code>로 반환된 경로만 빌드합니다. 이 옵션은 작은 경로가 생성하거나 새 페이지 데이터가 자주 추가되지 않는 경우 유용합니다. 더 많은 경로 추가를 해야 하는 것을 발견 하는 경우, 당신은 <code>fallback: false</code>를 가지고, 당신은 다시 <code>next build</code> 실행 해야 합니다 그래서 새로운 경로 생성 될 수 있습니다.</p>
<p>다음 예는 <code>pages/posts/[id].js</code>라는 페이지 당 블로그 게시물을 미리 렌더링합니다. 블로그 게시물의 목록은 CMS에서 태워지고 <code>getStaticPaths</code>로 돌아갑니다. 그런 다음 각 페이지의 경우 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>을 사용하여 CMS에서 게시물 데이터를 태칭합니다.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>function Post({ post }) {
  // Render post...
}

// This function gets called at build time
export async function getStaticPaths() {
  // Call an external API endpoint to get posts
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // Get the paths we want to prerender based on posts
  const paths = posts.map((post) =&gt; ({
    params: { id: post.id },
  }))

  // We'll prerender only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false }
}

// This also gets called at build time
export async function getStaticProps({ params }) {
  // params contains the post \`id\`.
  // If the route is like /posts/1, then params.id is 1
  const res = await fetch(\`https://.../posts/\${params.id}\`)
  const post = await res.json()

  // Pass post data to the page via props
  return { props: { post } }
}

export default Post</code></pre>
<h3 id="fallback-true"><code>fallback: true</code></h3>
<p>예제</p>
<ul>
<li><a href="https://react-tweet.vercel.app/">페이지의 큰 수의 정적 생성</a></li>
</ul>
<p><code>fallback</code>이 <code>true</code>인 경우, <code>getStaticProps</code>의 동작은 다음과 같은 방법으로 변경됩니다.</p>
<ul>
<li><code>getStaticPaths</code>에서 반환된 경로는 <code>getStaticProps</code>가 빌드 시간에 <code>HTML</code>에 렌더링됩니다.</li>
<li>빌드 시간에 생성되지 않은 경로는 404 페이지에 결과가 아닙니다. 대신 Next.js는 그런 경로에 첫 번째 요청에 대한 페이지의 "fallback"버전을 제공합니다. Google과 같은 웹 크롤러는 낙하를 제공하지 않고 경로가 <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking">fallback: 'blocking'</a>에서 동작하지 않을 것입니다. <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-pages">↗ “fallback”</a></li>
<li><code>fallback: true</code> 페이지가 <code>next/link</code> 또는 <code>next/router</code> (클라이언트 사이드)를 통해 탐색되면 Next.js는 낙하를 제공하지 않으며 페이지가 <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking">fallback: 'blocking'</a>로 동작합니다.</li>
<li>배경에서 Next.js는 요청한 경로 <code>HTML</code> 및 <code>JSON</code>를 생성합니다. 이것은 <code>getStaticProps</code>를 실행합니다.</li>
<li>완료되면 브라우저는 생성된 경로에 <code>JSON</code>을받습니다. 이 페이지를 자동으로 렌더링하는 데 사용됩니다. 사용자의 관점에서 페이지는 전체 페이지에 fallback 페이지에서 교환됩니다.</li>
<li>같은 시간에, Next.js는 사전 렌더링 된 페이지의 목록에이 경로를 추가합니다. 동일한 경로에 대한 충분한 요청은 생성 된 페이지를 제공 할 것입니다, 다른 페이지와 같은 빌드 시간에 미리 렌더링.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>fallback: true</code>은 <a href="#/docs/pages/guides/static-exports">output: 'export'</a>를 사용할 때 지원되지 않습니다.</p>
</blockquote>
<h4 id="when-is-fallback-true-useful"><code>fallback: true</code>이 유용할 때?</h4>
<p><code>fallback: true</code>은 앱이 데이터에 따라 매우 큰 정적 페이지 수를 가지고 있다면 유용합니다 (그만큼 큰 전자 상거래 사이트와 같은). 모든 제품 페이지를 미리 결정하려면 빌드가 매우 긴 시간을 걸릴 것입니다.</p>
<p>대신, 당신은 페이지의 작은 하위 세트를 생성하고 나머지 <code>fallback: true</code>을 사용합니다. 누군가가 아직 생성되지 않은 페이지를 요청할 때, 사용자는 로딩 표시기 또는 골격 컴포넌트를 가진 페이지를 볼 수 있습니다.</p>
<p><code>getStaticProps</code> 마감 후, 요청된 데이터로 페이지가 렌더링됩니다. 이제부터 동일한 페이지를 요청하는 모든 사람이 statically 사전 렌더링 된 페이지를 얻을 것입니다.</p>
<p>이 기능은 사용자가 항상 빠른 빌드를 보존하고 정적 발생의 이점을 보장한다.</p>
<p><code>fallback: true</code>은 생성된 페이지를 업데이트하지 않습니다. 즉, <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>를 살펴 보겠습니다.</p>
<h3 id="fallback-blocking"><code>fallback: 'blocking'</code></h3>
<p><code>fallback</code>이 <code>'blocking'</code>인 경우 <code>getStaticPaths</code>가 반환하지 않은 새로운 경로는 <code>HTML</code>을 생성하고 SSR과 동일하게 생성하고, SSR과 동일하게 설정할 수 있도록 향후 요청을 위해 캐시되어 있으므로 경로 당 한 번만 발생합니다.</p>
<p><code>getStaticProps</code>은 다음과 같이 동작합니다:</p>
<ul>
<li><code>getStaticPaths</code>에서 반환된 경로는 <code>getStaticProps</code>가 빌드 시간에 <code>HTML</code>에 렌더링됩니다.</li>
<li>빌드 시간에 생성되지 않은 경로는 404 페이지에 결과가 아닙니다. 대신 Next.js는 첫 번째 요청에 SSR을 요청하고 생성 된 <code>HTML</code>을 반환합니다.</li>
<li>완료되면 브라우저는 생성된 경로에 <code>HTML</code>을받습니다. 사용자의 관점에서, 그것은 "브라우저가 페이지 요청"을 "전체 페이지가로드됩니다"로 전환합니다. 로딩/폴더백 상태의 플래시가 없습니다.</li>
<li>같은 시간에, Next.js는 사전 렌더링 된 페이지의 목록에이 경로를 추가합니다. 동일한 경로에 대한 충분한 요청은 생성 된 페이지를 제공 할 것입니다, 다른 페이지와 같은 빌드 시간에 미리 렌더링.</li>
</ul>
<p><code>fallback: 'blocking'</code>은 기본적으로 생성된 페이지를 업데이트하지 않습니다. 생성된 페이지를 업데이트하려면 <code>fallback: 'blocking'</code>과 함께 <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>를 사용하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p><code>fallback: 'blocking'</code>은 <a href="#/docs/pages/guides/static-exports">output: 'export'</a>를 사용할 때 지원되지 않습니다.</p>
</blockquote>
<h3 id="fallback-pages">Fallback 페이지</h3>
<p>페이지의 "fallback"버전에서</p>
<ul>
<li>페이지의 예언은 빈 것입니다.</li>
<li>라우터를 사용하면, 가을백이 렌더링되면 <a href="#/docs/pages/api-reference/functions/use-router">router</a>.isFallback이 <code>true</code>가 될 수 있습니다.</li>
</ul>
<p>다음 예는 <code>isFallback</code>을 사용하여 보여줍니다.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>import { useRouter } from 'next/router'

function Post({ post }) {
  const router = useRouter()

  // If the page is not yet generated, this will be displayed
  // initially until getStaticProps() finishes running
  if (router.isFallback) {
    return &lt;div&gt;Loading...&lt;/div&gt;
  }

  // Render post...
}

// This function gets called at build time
export async function getStaticPaths() {
  return {
    // Only \`/posts/1\` and \`/posts/2\` are generated at build time
    paths: [{ params: { id: '1' } }, { params: { id: '2' } }],
    // Enable statically generating additional pages
    // For example: \`/posts/3\`
    fallback: true,
  }
}

// This also gets called at build time
export async function getStaticProps({ params }) {
  // params contains the post \`id\`.
  // If the route is like /posts/1, then params.id is 1
  const res = await fetch(\`https://.../posts/\${params.id}\`)
  const post = await res.json()

  // Pass post data to the page via props
  return {
    props: { post },
    // Re-generate the post at most once per second
    // if a request comes in
    revalidate: 1,
  }
}

export default Post</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.4.0</code></td>
<td><a href="#/docs/app/getting-started/fetching-data">App Router</a>는 이제 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams()</a>을 포함한 단순 데이터 fetching과 함께 안정적입니다.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>On-Demand Incremental 정적 재생은 안정적입니다. <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">↗ On-Demand Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td>On-Demand Incremental 정적 재생 추가 (베타). <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">↗ On-Demand Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>안정적인 Incremental 정적 재생 <a href="#/docs/pages/guides/incremental-static-regeneration">↗ Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v9.3.0</code></td>
<td><code>getStaticPaths</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>When exporting a function called <code>getStaticPaths</code> from a page that uses <a href="#/docs/pages/building-your-application/routing/dynamic-routes">Dynamic Routes</a>, Next.js will statically prerender all the paths specified by <code>getStaticPaths</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/repo/[name].tsx"'><code>import type {
  InferGetStaticPropsType,
  GetStaticProps,
  GetStaticPaths,
} from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getStaticPaths = (async () =&gt; {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}) satisfies GetStaticPaths

export const getStaticProps = (async (context) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}) satisfies GetStaticProps&lt;{
  repo: Repo
}&gt;

export default function Page({
  repo,
}: InferGetStaticPropsType&lt;typeof getStaticProps&gt;) {
  return repo.stargazers_count
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/repo/[name].js"'><code>export async function getStaticPaths() {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}

export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<h2 id="getstaticpaths-return-values">getStaticPaths return values</h2>
<p>The <code>getStaticPaths</code> function should return an object with the following <strong>required</strong> properties:</p>
<h3 id="paths"><code>paths</code></h3>
<p>The <code>paths</code> key determines which paths will be prerendered. For example, suppose that you have a page that uses <a href="#/docs/pages/building-your-application/routing/dynamic-routes">Dynamic Routes</a> named <code>pages/posts/[id].js</code>. If you export <code>getStaticPaths</code> from this page and return the following for <code>paths</code>:</p>
<pre data-lang="js"><code>return {
  paths: [
    { params: { id: '1' }},
    {
      params: { id: '2' },
      // with i18n configured the locale for the path can be returned as well
      locale: "en",
    },
  ],
  fallback: ...
}</code></pre>
<p>Then, Next.js will statically generate <code>/posts/1</code> and <code>/posts/2</code> during <code>next build</code> using the page component in <code>pages/posts/[id].js</code>.</p>
<p>The value for each <code>params</code> object must match the parameters used in the page name:</p>
<ul>
<li>If the page name is <code>pages/posts/[postId]/[commentId]</code>, then <code>params</code> should contain <code>postId</code> and <code>commentId</code>.</li>
<li>If the page name uses <a href="#/docs/pages/building-your-application/routing/dynamic-routes#catch-all-segments">catch-all routes</a> like <code>pages/[...slug]</code>, then <code>params</code> should contain <code>slug</code> (which is an array). If this array is <code>['hello', 'world']</code>, then Next.js will statically generate the page at <code>/hello/world</code>.</li>
<li>If the page uses an <a href="#/docs/pages/building-your-application/routing/dynamic-routes#optional-catch-all-segments">optional catch-all route</a>, use <code>null</code>, <code>[]</code>, <code>undefined</code> or <code>false</code> to render the root-most route. For example, if you supply <code>slug: false</code> for <code>pages/[[...slug]]</code>, Next.js will statically generate the page <code>/</code>.</li>
</ul>
<p>The <code>params</code> strings are <strong>case-sensitive</strong> and ideally should be normalized to ensure the paths are generated correctly. For example, if <code>WoRLD</code> is returned for a param it will only match if <code>WoRLD</code> is the actual path visited, not <code>world</code> or <code>World</code>.</p>
<p>Separate of the <code>params</code> object a <code>locale</code> field can be returned when <a href="#/docs/pages/guides/internationalization">i18n is configured</a>, which configures the locale for the path being generated.</p>
<h3 id="fallback-false"><code>fallback: false</code></h3>
<p>If <code>fallback</code> is <code>false</code>, then any paths not returned by <code>getStaticPaths</code> will result in a <strong>404 page</strong>.</p>
<p>When <code>next build</code> is run, Next.js will check if <code>getStaticPaths</code> returned <code>fallback: false</code>, it will then build <strong>only</strong> the paths returned by <code>getStaticPaths</code>. This option is useful if you have a small number of paths to create, or new page data is not added often. If you find that you need to add more paths, and you have <code>fallback: false</code>, you will need to run <code>next build</code> again so that the new paths can be generated.</p>
<p>The following example prerenders one blog post per page called <code>pages/posts/[id].js</code>. The list of blog posts will be fetched from a CMS and returned by <code>getStaticPaths</code>. Then, for each page, it fetches the post data from a CMS using <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a>.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>function Post({ post }) {
  // Render post...
}

// This function gets called at build time
export async function getStaticPaths() {
  // Call an external API endpoint to get posts
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // Get the paths we want to prerender based on posts
  const paths = posts.map((post) =&gt; ({
    params: { id: post.id },
  }))

  // We'll prerender only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false }
}

// This also gets called at build time
export async function getStaticProps({ params }) {
  // params contains the post \`id\`.
  // If the route is like /posts/1, then params.id is 1
  const res = await fetch(\`https://.../posts/\${params.id}\`)
  const post = await res.json()

  // Pass post data to the page via props
  return { props: { post } }
}

export default Post</code></pre>
<h3 id="fallback-true"><code>fallback: true</code></h3>
<p><strong>Examples</strong></p>
<ul>
<li><a href="https://react-tweet.vercel.app/">Static generation of a large number of pages</a></li>
</ul>
<p>If <code>fallback</code> is <code>true</code>, then the behavior of <code>getStaticProps</code> changes in the following ways:</p>
<ul>
<li>The paths returned from <code>getStaticPaths</code> will be rendered to <code>HTML</code> at build time by <code>getStaticProps</code>.</li>
<li>The paths that have not been generated at build time will <strong>not</strong> result in a 404 page. Instead, Next.js will serve a <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-pages">“fallback”</a> version of the page on the first request to such a path. Web crawlers, such as Google, won't be served a fallback and instead the path will behave as in <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking"><code>fallback: 'blocking'</code></a>.</li>
<li>When a page with <code>fallback: true</code> is navigated to through <code>next/link</code> or <code>next/router</code> (client-side) Next.js will <em>not</em> serve a fallback and instead the page will behave as <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking"><code>fallback: 'blocking'</code></a>.</li>
<li>In the background, Next.js will statically generate the requested path <code>HTML</code> and <code>JSON</code>. This includes running <code>getStaticProps</code>.</li>
<li>When complete, the browser receives the <code>JSON</code> for the generated path. This will be used to automatically render the page with the required props. From the user’s perspective, the page will be swapped from the fallback page to the full page.</li>
<li>At the same time, Next.js adds this path to the list of prerendered pages. Subsequent requests to the same path will serve the generated page, like other pages prerendered at build time.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>fallback: true</code> is not supported when using <a href="#/docs/pages/guides/static-exports"><code>output: 'export'</code></a>.</p>
</blockquote>
<h4 id="when-is-fallback-true-useful">When is <code>fallback: true</code> useful?</h4>
<p><code>fallback: true</code> is useful if your app has a very large number of static pages that depend on data (such as a very large e-commerce site). If you want to prerender all product pages, the builds would take a very long time.</p>
<p>Instead, you may statically generate a small subset of pages and use <code>fallback: true</code> for the rest. When someone requests a page that is not generated yet, the user will see the page with a loading indicator or skeleton component.</p>
<p>Shortly after, <code>getStaticProps</code> finishes and the page will be rendered with the requested data. From now on, everyone who requests the same page will get the statically prerendered page.</p>
<p>This ensures that users always have a fast experience while preserving fast builds and the benefits of Static Generation.</p>
<p><code>fallback: true</code> will not <em>update</em> generated pages, for that take a look at <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>.</p>
<h3 id="fallback-blocking"><code>fallback: 'blocking'</code></h3>
<p>If <code>fallback</code> is <code>'blocking'</code>, new paths not returned by <code>getStaticPaths</code> will wait for the <code>HTML</code> to be generated, identical to SSR (hence why <em>blocking</em>), and then be cached for future requests so it only happens once per path.</p>
<p><code>getStaticProps</code> will behave as follows:</p>
<ul>
<li>The paths returned from <code>getStaticPaths</code> will be rendered to <code>HTML</code> at build time by <code>getStaticProps</code>.</li>
<li>The paths that have not been generated at build time will <strong>not</strong> result in a 404 page. Instead, Next.js will SSR on the first request and return the generated <code>HTML</code>.</li>
<li>When complete, the browser receives the <code>HTML</code> for the generated path. From the user’s perspective, it will transition from "the browser is requesting the page" to "the full page is loaded". There is no flash of loading/fallback state.</li>
<li>At the same time, Next.js adds this path to the list of prerendered pages. Subsequent requests to the same path will serve the generated page, like other pages prerendered at build time.</li>
</ul>
<p><code>fallback: 'blocking'</code> will not <em>update</em> generated pages by default. To update generated pages, use <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a> in conjunction with <code>fallback: 'blocking'</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>fallback: 'blocking'</code> is not supported when using <a href="#/docs/pages/guides/static-exports"><code>output: 'export'</code></a>.</p>
</blockquote>
<h3 id="fallback-pages">Fallback pages</h3>
<p>In the “fallback” version of a page:</p>
<ul>
<li>The page’s props will be empty.</li>
<li>Using the <a href="#/docs/pages/api-reference/functions/use-router">router</a>, you can detect if the fallback is being rendered, <code>router.isFallback</code> will be <code>true</code>.</li>
</ul>
<p>The following example showcases using <code>isFallback</code>:</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>import { useRouter } from 'next/router'

function Post({ post }) {
  const router = useRouter()

  // If the page is not yet generated, this will be displayed
  // initially until getStaticProps() finishes running
  if (router.isFallback) {
    return &lt;div&gt;Loading...&lt;/div&gt;
  }

  // Render post...
}

// This function gets called at build time
export async function getStaticPaths() {
  return {
    // Only \`/posts/1\` and \`/posts/2\` are generated at build time
    paths: [{ params: { id: '1' } }, { params: { id: '2' } }],
    // Enable statically generating additional pages
    // For example: \`/posts/3\`
    fallback: true,
  }
}

// This also gets called at build time
export async function getStaticProps({ params }) {
  // params contains the post \`id\`.
  // If the route is like /posts/1, then params.id is 1
  const res = await fetch(\`https://.../posts/\${params.id}\`)
  const post = await res.json()

  // Pass post data to the page via props
  return {
    props: { post },
    // Re-generate the post at most once per second
    // if a request comes in
    revalidate: 1,
  }
}

export default Post</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.4.0</code></td>
<td><a href="#/docs/app/getting-started/fetching-data">App Router</a> is now stable with simplified data fetching, including <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams()</code></a></td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td><a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">On-Demand Incremental Static Regeneration</a> is stable.</td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td><a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">On-Demand Incremental Static Regeneration</a> added (beta).</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>Stable <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v9.3.0</code></td>
<td><code>getStaticPaths</code> introduced.</td>
</tr>
</tbody></table>
`
})
