registerDocument("/docs/pages/building-your-application/data-fetching/get-static-props", {
  ko: `<p><code>getStaticProps</code> (Static Site Generation)라는 기능을 페이지에서 내보내면 Next.js는 <code>getStaticProps</code>에 의해 반환된 props를 사용하여이 페이지를 빌드하는 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { InferGetStaticPropsType, GetStaticProps } from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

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
<pre data-lang='jsx title="pages/index.js"'><code>export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<blockquote>
<p>렌더링 유형의 결정이 아닌, <code>props</code>은 페이지 컴포넌트로 전달되며 초기 HTML에서 클라이언트 측에 볼 수 있습니다. 이 페이지는 제대로 하이드레이션 될 수 있도록합니다. <code>props</code> 클라이언트에서 사용할 수없는 민감한 정보를 전달하지 않도록하십시오. <a href="https://react.dev/reference/react-dom/hydrate">↗ hydrated</a></p>
</blockquote>
<p><code>getStaticProps</code> API 참고는 <code>getStaticProps</code>과 함께 사용할 수 있는 모든 매개 변수와 props를 다룹니다. <a href="#/docs/pages/api-reference/functions/get-static-props">↗ getStaticProps API reference</a></p>
<h2 id="when-should-i-use-getstaticprops">getStaticProps를 사용할 때?</h2>
<p><code>getStaticProps</code>을 사용해야 합니다.:</p>
<ul>
<li>페이지를 렌더링하는 데 필요한 데이터는 사용자의 요청을 앞서 빌드 시간에 사용할 수 있습니다.</li>
<li>데이터는 headless CMS에서 제공됩니다.</li>
<li>페이지는 사전 렌더링되어야 ( SEO 용) 매우 빠른 - <code>getStaticProps</code>은 <code>HTML</code> 및 <code>JSON</code> 파일을 생성, 성능을위한 CDN에 의해 캐시 될 수있는 모두</li>
<li>데이터는 공개적으로 캐시 될 수 있습니다 (사용자 별). 이 조건은 Proxy를 사용하여 경로를 다시 작성하여 특정 상황에서 우회 할 수 있습니다.</li>
</ul>
<h2 id="when-does-getstaticprops-run">getStaticProps가 실행될 때</h2>
<p><code>getStaticProps</code>은 항상 서버에서 실행되며 클라이언트에 절대 없습니다. <code>getStaticProps</code> 내부에 작성된 코드를 유효하게 할 수 있습니다. 클라이언트 측 번들에서 이 도구로 제거됩니다. <a href="https://next-code-elimination.vercel.app/">↗ with this tool</a></p>
<ul>
<li><code>getStaticProps</code>은 항상 <code>next build</code>에서 실행됩니다.</li>
<li><code>getStaticProps</code>은 <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">fallback: true</a>를 사용할 때 배경에서 실행됩니다.</li>
<li><code>getStaticProps</code>은 <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking">fallback: blocking</a>를 사용할 때 초기 렌더링 전에 호출됩니다.</li>
<li><code>getStaticProps</code>은 <code>revalidate</code>를 사용할 때 배경에서 실행됩니다.</li>
<li><code>getStaticProps</code>은 <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">revalidate()</a>를 사용할 때 배경에 주문형으로 실행됩니다.</li>
</ul>
<p><a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>와 결합하면, <code>getStaticProps</code>은 스테이플 페이지가 재검증되고, 브라우저에 신선한 페이지가 제공되고 있습니다.</p>
<p><code>getStaticProps</code>은 수신 요청 (Query 매개 변수 또는 HTTP 헤더와 같은)에 액세스 할 필요가 없습니다. 정적 HTML을 생성합니다. 페이지에 대한 요청에 액세스 할 필요가 있다면, <code>getStaticProps</code>에 <a href="#/docs/pages/api-reference/file-conventions/proxy">프록시</a>를 사용하여 고려하십시오.</p>
<h2 id="using-getstaticprops-to-fetch-data-from-a-cms">getStaticProps를 사용하여 CMS에서 데이터를 fetch하십시오.</h2>
<p>다음 예제는 CMS에서 블로그 게시물의 목록을 읽을 수있는 방법을 보여줍니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog.tsx"'><code>// posts will be populated at build time by getStaticProps()
export default function Blog({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // By returning { props: { posts } }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts,
    },
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog.js"'><code>// posts will be populated at build time by getStaticProps()
export default function Blog({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // By returning { props: { posts } }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts,
    },
  }
}</code></pre>
<p><code>getStaticProps</code> API 참고는 <code>getStaticProps</code>과 함께 사용할 수 있는 모든 매개 변수와 props를 다룹니다. <a href="#/docs/pages/api-reference/functions/get-static-props">↗ getStaticProps API reference</a></p>
<h2 id="write-server-side-code-directly">직접 서버 측 코드를 작성</h2>
<p><code>getStaticProps</code>은 서버 측에서만 실행되므로 클라이언트 측에서 실행하지 않습니다. 브라우저의 JS 번들에 포함되지 않으므로 브라우저로 전송하지 않고 직접 데이터베이스 쿼리를 작성할 수 있습니다.</p>
<p><code>getStaticProps</code>에서 API 경로를 fetching 대신 (외부 소스에서 자체 fetches 데이터), <code>getStaticProps</code>에서 서버 측 코드를 직접 쓸 수 있습니다.</p>
<p>다음 예제를 가져 가라. API 경로는 CMS에서 일부 데이터를 읽기 위해 사용됩니다. 그 API 경로는 <code>getStaticProps</code>에서 직접 호출됩니다. 이 추가 통화를 생산하고, 성능을 감소시킵니다. 대신 CMS의 데이터를 fetching하기위한 논리는 <code>lib/</code> 디렉터리를 사용하여 공유 할 수 있습니다. 그런 다음 <code>getStaticProps</code>과 공유 할 수 있습니다.</p>
<pre data-lang='js title="lib/load-posts.js"'><code>// The following function is shared
// with getStaticProps and API routes
// from a \`lib/\` directory
export async function loadPosts() {
  // Call an external API endpoint to get posts
  const res = await fetch('https://.../posts/')
  const data = await res.json()

  return data
}</code></pre>
<pre data-lang='jsx title="pages/blog.js"'><code>// pages/blog.js
import { loadPosts } from '../lib/load-posts'

// This function runs only on the server side
export async function getStaticProps() {
  // Instead of fetching your \`/api\` route you can call the same
  // function directly in \`getStaticProps\`
  const posts = await loadPosts()

  // Props returned will be passed to the page component
  return { props: { posts } }
}</code></pre>
<p>또는 API 경로를 fetch data로 사용하지 않는 경우 <a href="https://developer.mozilla.org/docs/Web/API/Fetch_API">fetch()</a> API는 <code>getStaticProps</code>에서 fetch data로 직접 사용할 수 있습니다.</p>
<p>Next.js가 클라이언트 측 번들에서 삭제하는 것을 확인하려면 다음 코드 제거 도구를 사용할 수 있습니다. <a href="https://next-code-elimination.vercel.app/">↗ next-code-elimination tool</a></p>
<h2 id="statically-generates-both-html-and-json">HTML과 JSON 모두</h2>
<p><code>getStaticProps</code> 페이지가 빌드 시간에 미리 렌더링되면 HTML 파일 외에도 Next.js는 <code>getStaticProps</code>을 실행하는 결과를 유지 한 JSON 파일을 생성합니다.</p>
<p>이 JSON 파일은 <a href="#/docs/pages/api-reference/components/link">next/link</a> 또는 <a href="#/docs/pages/api-reference/functions/use-router">next/router</a>를 통해 클라이언트 측 라우팅에 사용됩니다. <code>getStaticProps</code>, Next.js를 사용하여 사전 렌더링 된 페이지로 이동하면이 JSON 파일 (구조 시간에 사전 처리)을 태우고 페이지 컴포넌트에 대한 prop으로 사용합니다. 클라이언트 측 페이지 전환은 <code>getStaticProps</code>를 내보내는 JSON만 사용되지 않습니다.</p>
<p>Incremental Static Generation을 사용할 때 <code>getStaticProps</code>은 클라이언트 측 네비게이션에 필요한 JSON을 생성하기 위해 배경에서 실행됩니다. 같은 페이지에 만들어진 여러 요청의 형태로 볼 수 있지만, 이것은 의도하고 최종 사용자 성능에 영향을 미치지 않습니다.</p>
<h2 id="where-can-i-use-getstaticprops">GetStaticProps를 사용할 수 있는 곳</h2>
<p><code>getStaticProps</code>은 페이지에서만 내보내기할 수 있습니다. 비 페이지 파일, <code>_app</code>, <code>_document</code> 또는 <code>_error</code>에서 그것을 내보내기할 수 없습니다.</p>
<p>이 제한의 이유 중 하나는 React가 페이지가 렌더링되기 전에 필요한 모든 데이터를 가지고 있어야한다는 것입니다.</p>
<p>또한, <code>getStaticProps</code>을 독립 기능으로 내보내기만 해야 합니다. <code>getStaticProps</code>을 페이지 컴포넌트의 속성으로 추가하면 작동하지 않습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>사용자 정의 애플리케이션을 만든 경우, <code>pageProps</code>을 링크 된 문서에 표시된 페이지 컴포넌트에 전달하는 것을 보장, 그렇지 않으면 props가 비어있을 것입니다. <a href="#/docs/pages/building-your-application/routing/custom-app">↗ custom app</a></p>
</blockquote>
<h2 id="runs-on-every-request-in-development">개발의 모든 요청에 실행</h2>
<p>개발 (<code>next dev</code>)에서 <code>getStaticProps</code>는 모든 요청에 호출됩니다.</p>
<h2 id="preview-mode">미리보기 모드</h2>
<p>여러분의 미션을 받으시려면, 미션을 해주세요. 미션을 받으시려면, 미션을 받으시려면, 미션을 받으시려면, 미션을 하셔야 합니다. <a href="#/docs/pages/guides/preview-mode">↗ 미리보기 모드</a></p>
`,
  en: `<p>If you export a function called <code>getStaticProps</code> (Static Site Generation) from a page, Next.js will prerender this page at build time using the props returned by <code>getStaticProps</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { InferGetStaticPropsType, GetStaticProps } from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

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
<pre data-lang='jsx title="pages/index.js"'><code>export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<blockquote>
<p>Note that irrespective of rendering type, any <code>props</code> will be passed to the page component and can be viewed on the client-side in the initial HTML. This is to allow the page to be <a href="https://react.dev/reference/react-dom/hydrate">hydrated</a> correctly. Make sure that you don't pass any sensitive information that shouldn't be available on the client in <code>props</code>.</p>
</blockquote>
<p>The <a href="#/docs/pages/api-reference/functions/get-static-props"><code>getStaticProps</code> API reference</a> covers all parameters and props that can be used with <code>getStaticProps</code>.</p>
<h2 id="when-should-i-use-getstaticprops">When should I use getStaticProps?</h2>
<p>You should use <code>getStaticProps</code> if:</p>
<ul>
<li>The data required to render the page is available at build time ahead of a user’s request</li>
<li>The data comes from a headless CMS</li>
<li>The page must be prerendered (for SEO) and be very fast — <code>getStaticProps</code> generates <code>HTML</code> and <code>JSON</code> files, both of which can be cached by a CDN for performance</li>
<li>The data can be publicly cached (not user-specific). This condition can be bypassed in certain specific situation by using a Proxy to rewrite the path.</li>
</ul>
<h2 id="when-does-getstaticprops-run">When does getStaticProps run</h2>
<p><code>getStaticProps</code> always runs on the server and never on the client. You can validate code written inside <code>getStaticProps</code> is removed from the client-side bundle <a href="https://next-code-elimination.vercel.app/">with this tool</a>.</p>
<ul>
<li><code>getStaticProps</code> always runs during <code>next build</code></li>
<li><code>getStaticProps</code> runs in the background when using <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true"><code>fallback: true</code></a></li>
<li><code>getStaticProps</code> is called before initial render when using <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking"><code>fallback: blocking</code></a></li>
<li><code>getStaticProps</code> runs in the background when using <code>revalidate</code></li>
<li><code>getStaticProps</code> runs on-demand in the background when using <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate"><code>revalidate()</code></a></li>
</ul>
<p>When combined with <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>, <code>getStaticProps</code> will run in the background while the stale page is being revalidated, and the fresh page served to the browser.</p>
<p><code>getStaticProps</code> does not have access to the incoming request (such as query parameters or HTTP headers) as it generates static HTML. If you need access to the request for your page, consider using <a href="#/docs/pages/api-reference/file-conventions/proxy">Proxy</a> in addition to <code>getStaticProps</code>.</p>
<h2 id="using-getstaticprops-to-fetch-data-from-a-cms">Using getStaticProps to fetch data from a CMS</h2>
<p>The following example shows how you can fetch a list of blog posts from a CMS.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog.tsx"'><code>// posts will be populated at build time by getStaticProps()
export default function Blog({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // By returning { props: { posts } }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts,
    },
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog.js"'><code>// posts will be populated at build time by getStaticProps()
export default function Blog({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // By returning { props: { posts } }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts,
    },
  }
}</code></pre>
<p>The <a href="#/docs/pages/api-reference/functions/get-static-props"><code>getStaticProps</code> API reference</a> covers all parameters and props that can be used with <code>getStaticProps</code>.</p>
<h2 id="write-server-side-code-directly">Write server-side code directly</h2>
<p>As <code>getStaticProps</code> runs only on the server-side, it will never run on the client-side. It won’t even be included in the JS bundle for the browser, so you can write direct database queries without them being sent to browsers.</p>
<p>This means that instead of fetching an <strong>API route</strong> from <code>getStaticProps</code> (that itself fetches data from an external source), you can write the server-side code directly in <code>getStaticProps</code>.</p>
<p>Take the following example. An API route is used to fetch some data from a CMS. That API route is then called directly from <code>getStaticProps</code>. This produces an additional call, reducing performance. Instead, the logic for fetching the data from the CMS can be shared by using a <code>lib/</code> directory. Then it can be shared with <code>getStaticProps</code>.</p>
<pre data-lang='js title="lib/load-posts.js"'><code>// The following function is shared
// with getStaticProps and API routes
// from a \`lib/\` directory
export async function loadPosts() {
  // Call an external API endpoint to get posts
  const res = await fetch('https://.../posts/')
  const data = await res.json()

  return data
}</code></pre>
<pre data-lang='jsx title="pages/blog.js"'><code>// pages/blog.js
import { loadPosts } from '../lib/load-posts'

// This function runs only on the server side
export async function getStaticProps() {
  // Instead of fetching your \`/api\` route you can call the same
  // function directly in \`getStaticProps\`
  const posts = await loadPosts()

  // Props returned will be passed to the page component
  return { props: { posts } }
}</code></pre>
<p>Alternatively, if you are <strong>not</strong> using API routes to fetch data, then the <a href="https://developer.mozilla.org/docs/Web/API/Fetch_API"><code>fetch()</code></a> API <em>can</em> be used directly in <code>getStaticProps</code> to fetch data.</p>
<p>To verify what Next.js eliminates from the client-side bundle, you can use the <a href="https://next-code-elimination.vercel.app/">next-code-elimination tool</a>.</p>
<h2 id="statically-generates-both-html-and-json">Statically generates both HTML and JSON</h2>
<p>When a page with <code>getStaticProps</code> is prerendered at build time, in addition to the page HTML file, Next.js generates a JSON file holding the result of running <code>getStaticProps</code>.</p>
<p>This JSON file will be used in client-side routing through <a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a> or <a href="#/docs/pages/api-reference/functions/use-router"><code>next/router</code></a>. When you navigate to a page that’s prerendered using <code>getStaticProps</code>, Next.js fetches this JSON file (pre-computed at build time) and uses it as the props for the page component. This means that client-side page transitions will <strong>not</strong> call <code>getStaticProps</code> as only the exported JSON is used.</p>
<p>When using Incremental Static Generation, <code>getStaticProps</code> will be executed in the background to generate the JSON needed for client-side navigation. You may see this in the form of multiple requests being made for the same page, however, this is intended and has no impact on end-user performance.</p>
<h2 id="where-can-i-use-getstaticprops">Where can I use getStaticProps</h2>
<p><code>getStaticProps</code> can only be exported from a <strong>page</strong>. You <strong>cannot</strong> export it from non-page files, <code>_app</code>, <code>_document</code>, or <code>_error</code>.</p>
<p>One of the reasons for this restriction is that React needs to have all the required data before the page is rendered.</p>
<p>Also, you must use export <code>getStaticProps</code> as a standalone function — it will <strong>not</strong> work if you add <code>getStaticProps</code> as a property of the page component.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>if you have created a <a href="#/docs/pages/building-your-application/routing/custom-app">custom app</a>, ensure you are passing the <code>pageProps</code> to the page component as shown in the linked document, otherwise the props will be empty.</p>
</blockquote>
<h2 id="runs-on-every-request-in-development">Runs on every request in development</h2>
<p>In development (<code>next dev</code>), <code>getStaticProps</code> will be called on every request.</p>
<h2 id="preview-mode">Preview Mode</h2>
<p>You can temporarily bypass static generation and render the page at <strong>request time</strong> instead of build time using <a href="#/docs/pages/guides/preview-mode"><strong>Preview Mode</strong></a>. For example, you might be using a headless CMS and want to preview drafts before they're published.</p>
`
})
