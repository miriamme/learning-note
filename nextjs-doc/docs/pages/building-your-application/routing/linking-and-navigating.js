registerDocument("/docs/pages/building-your-application/routing/linking-and-navigating", {
  ko: `<p>Next.js 라우터는 단일 페이지 애플리케이션과 유사 페이지간에 클라이언트 측 경로 전환을 할 수 있습니다.</p>
<p><code>Link</code>라는 React 컴포넌트는 클라이언트 측 경로 전환을 수행하도록 제공됩니다.</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

function Home() {
  return (
    &lt;ul&gt;
      &lt;li&gt;
        &lt;Link href="/"&gt;Home&lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link href="/about"&gt;About Us&lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link href="/blog/hello-world"&gt;Blog Post&lt;/Link&gt;
      &lt;/li&gt;
    &lt;/ul&gt;
  )
}

export default Home</code></pre>
<p>위의 예는 여러 링크를 사용합니다. 각지도는 알려진 페이지에 경로 (<code>href</code>)를 맵합니다.</p>
<ul>
<li><code>/</code> → <code>pages/index.js</code>를</li>
<li><code>/about</code> → <code>pages/about.js</code>를</li>
<li><code>/blog/hello-world</code> → <code>pages/blog/[slug].js</code>를</li>
</ul>
<p>viewport (initially 또는 스크롤을 통해)의 모든 <code>&lt;Link /&gt;</code>은 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">Static Generation</a>을 사용하여 페이지에 대한 기본 (응용 데이터 포함)에 의해 미리 표시됩니다. 서버 렌더링 경로에 대한 대응 데이터는 <code>&lt;Link /&gt;</code>이 클릭될 때만 fetched. <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">↗ server-rendered</a></p>
<h2 id="linking-to-dynamic-paths">동적 경로에 연결</h2>
<p>동적인 경로 세그먼트를 위해 편리한 경로에 관해서는, 경로를 창조하기 위하여 interpolation를 사용할 수 있습니다. 예를 들면, 를 보여주기 위하여는, 를 가진 성분에 전달된 포스트의 명부를 버팀대로: <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic route segments</a></p>
<pre data-lang="jsx"><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${encodeURIComponent(post.slug)}\`}&gt;
            {post.title}
          &lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<blockquote>
<p><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent">encodeURIComponent</a>은 utf-8 호환 경로 유지 예제에서 사용됩니다.</p>
</blockquote>
<p>URL 개체를 사용하여 대체적으로</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link
            href={{
              pathname: '/blog/[slug]',
              query: { slug: post.slug },
            }}
          &gt;
            {post.title}
          &lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<p>이제는 interpolation을 사용하여 경로를 만들지 않고 <code>href</code>의 URL 객체를 사용합니다.</p>
<ul>
<li><code>pathname</code>은 <code>pages</code> 디렉터리의 페이지의 이름입니다. 이 경우 <code>/blog/[slug]</code>.</li>
<li><code>query</code>은 동적 세그먼트를 가진 객체입니다. 이 경우 <code>slug</code>.</li>
</ul>
<h2 id="injecting-the-router">라우터를 주사</h2>
<p>React 컴포넌트의 <code>router</code> 객체에 액세스하려면 <a href="#/docs/pages/api-reference/functions/use-router">useRouter</a> 또는 <a href="#/docs/pages/api-reference/functions/use-router#withrouter">withRouter</a>을 사용할 수 있습니다. <a href="#/docs/pages/api-reference/functions/use-router#router-object">↗ 라우터 객체</a></p>
<p>일반적으로 <a href="#/docs/pages/api-reference/functions/use-router">useRouter</a>을 사용하는 것이 좋습니다.</p>
<h2 id="imperative-routing">임의의 여정</h2>
<p><a href="#/docs/pages/api-reference/components/link">next/link</a>은 routing 요구의 대부분을 커버 할 수 있어야하지만, <code>next/router</code>에 대한 문서를 살펴 보면서 클라이언트 측 내비게이션을 할 수 있습니다. <a href="#/docs/pages/api-reference/functions/use-router">↗ documentation for next/router</a></p>
<p>다음 예제는 <a href="#/docs/pages/api-reference/functions/use-router">useRouter</a>과 기본 페이지 탐색 방법을 보여줍니다.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function ReadMore() {
  const router = useRouter()

  return (
    &lt;button onClick={() =&gt; router.push('/about')}&gt;
      Click here to read more
    &lt;/button&gt;
  )
}</code></pre>
<h2 id="shallow-routing">Shallow Routing</h2>
<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-shallow-routing">Shallow Routing</a></li>
</ul>
<p>Shallow routing은 데이터 fetching 방법을 다시 실행하지 않고 URL을 변경할 수 있으며 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>, <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 및 <a href="#/docs/pages/api-reference/functions/get-initial-props">getInitialProps</a>이 포함되어 있습니다.</p>
<p>업데이트된 경로명과 <a href="#/docs/pages/api-reference/functions/use-router#router-object">라우터 객체</a>를 통해 쿼리를 받게 됩니다 (UseRouter 또는 <a href="#/docs/pages/api-reference/functions/use-router#withrouter">withRouter</a>에 의해 추가됨), 국가를 잃지 않고. <a href="#/docs/pages/api-reference/functions/use-router">↗ useRouter</a></p>
<p><code>shallow</code> 라우팅을 활성화하려면 <code>shallow</code> 옵션을 <code>true</code>로 설정하십시오. 다음 예제를 고려하십시오.</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Current URL is '/'
function Page() {
  const router = useRouter()

  useEffect(() =&gt; {
    // Always do navigations after the first render
    router.push('/?counter=10', undefined, { shallow: true })
  }, [])

  useEffect(() =&gt; {
    // The counter changed!
  }, [router.query.counter])
}

export default Page</code></pre>
<p>URL은 <code>/?counter=10</code>로 업데이트되며 페이지는 대체되지 않습니다. 경로의 상태만 변경됩니다.</p>
<p>아래에서 <a href="https://react.dev/reference/react/Component#componentdidupdate">componentDidUpdate</a>을 통해 URL 변경을 볼 수 있습니다.</p>
<pre data-lang="jsx"><code>componentDidUpdate(prevProps) {
  const { pathname, query } = this.props.router
  // verify props have changed to avoid an infinite loop
  if (query.counter !== prevProps.router.query.counter) {
    // fetch data based on the new query
  }
}</code></pre>
<h3 id="caveats">동굴</h3>
<p>현재 페이지의 URL 변경에 대해서만 사용할 수 있습니다. 예를 들어, <code>pages/about.js</code>라고 하는 다른 페이지를 가지고 있다고 가정해봅시다.</p>
<pre data-lang="js"><code>router.push('/?counter=10', '/about?counter=10', { shallow: true })</code></pre>
<p>그 새로운 페이지이므로 현재 페이지를 언로드 할 수 있으므로, 새 것을로드하고 데이터가 얕은 여정을 요청했지만 기다릴 수 없습니다.</p>
<p>의문은 프록시와 함께 사용할 때, 이전에 프록시없이 수행한 현재 페이지와 일치하지 않을 것입니다. Proxy는 동적인 을 덮고 얕은 을 곱한 데이터 fetch 없이 클라이언트 측을 확인할 수 없으므로 얕은 경로를 변경해야 합니다.</p>
`,
  en: `<p>The Next.js router allows you to do client-side route transitions between pages, similar to a single-page application.</p>
<p>A React component called <code>Link</code> is provided to do this client-side route transition.</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

function Home() {
  return (
    &lt;ul&gt;
      &lt;li&gt;
        &lt;Link href="/"&gt;Home&lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link href="/about"&gt;About Us&lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link href="/blog/hello-world"&gt;Blog Post&lt;/Link&gt;
      &lt;/li&gt;
    &lt;/ul&gt;
  )
}

export default Home</code></pre>
<p>The example above uses multiple links. Each one maps a path (<code>href</code>) to a known page:</p>
<ul>
<li><code>/</code> → <code>pages/index.js</code></li>
<li><code>/about</code> → <code>pages/about.js</code></li>
<li><code>/blog/hello-world</code> → <code>pages/blog/[slug].js</code></li>
</ul>
<p>Any <code>&lt;Link /&gt;</code> in the viewport (initially or through scroll) will be prefetched by default (including the corresponding data) for pages using <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">Static Generation</a>. The corresponding data for <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">server-rendered</a> routes is fetched <em>only when</em> the <code>&lt;Link /&gt;</code> is clicked.</p>
<h2 id="linking-to-dynamic-paths">Linking to dynamic paths</h2>
<p>You can also use interpolation to create the path, which comes in handy for <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic route segments</a>. For example, to show a list of posts which have been passed to the component as a prop:</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${encodeURIComponent(post.slug)}\`}&gt;
            {post.title}
          &lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<blockquote>
<p><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent"><code>encodeURIComponent</code></a> is used in the example to keep the path utf-8 compatible.</p>
</blockquote>
<p>Alternatively, using a URL Object:</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link
            href={{
              pathname: '/blog/[slug]',
              query: { slug: post.slug },
            }}
          &gt;
            {post.title}
          &lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<p>Now, instead of using interpolation to create the path, we use a URL object in <code>href</code> where:</p>
<ul>
<li><code>pathname</code> is the name of the page in the <code>pages</code> directory. <code>/blog/[slug]</code> in this case.</li>
<li><code>query</code> is an object with the dynamic segment. <code>slug</code> in this case.</li>
</ul>
<h2 id="injecting-the-router">Injecting the router</h2>
<p>To access the <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>router</code> object</a> in a React component you can use <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter</code></a> or <a href="#/docs/pages/api-reference/functions/use-router#withrouter"><code>withRouter</code></a>.</p>
<p>In general we recommend using <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter</code></a>.</p>
<h2 id="imperative-routing">Imperative Routing</h2>
<p><a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a> should be able to cover most of your routing needs, but you can also do client-side navigations without it, take a look at the <a href="#/docs/pages/api-reference/functions/use-router">documentation for <code>next/router</code></a>.</p>
<p>The following example shows how to do basic page navigations with <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter</code></a>:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function ReadMore() {
  const router = useRouter()

  return (
    &lt;button onClick={() =&gt; router.push('/about')}&gt;
      Click here to read more
    &lt;/button&gt;
  )
}</code></pre>
<h2 id="shallow-routing">Shallow Routing</h2>
<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-shallow-routing">Shallow Routing</a></li>
</ul>
<p>Shallow routing allows you to change the URL without running data fetching methods again, that includes <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>, <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a>, and <a href="#/docs/pages/api-reference/functions/get-initial-props"><code>getInitialProps</code></a>.</p>
<p>You'll receive the updated <code>pathname</code> and the <code>query</code> via the <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>router</code> object</a> (added by <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter</code></a> or <a href="#/docs/pages/api-reference/functions/use-router#withrouter"><code>withRouter</code></a>), without losing state.</p>
<p>To enable shallow routing, set the <code>shallow</code> option to <code>true</code>. Consider the following example:</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Current URL is '/'
function Page() {
  const router = useRouter()

  useEffect(() =&gt; {
    // Always do navigations after the first render
    router.push('/?counter=10', undefined, { shallow: true })
  }, [])

  useEffect(() =&gt; {
    // The counter changed!
  }, [router.query.counter])
}

export default Page</code></pre>
<p>The URL will get updated to <code>/?counter=10</code> and the page won't get replaced, only the state of the route is changed.</p>
<p>You can also watch for URL changes via <a href="https://react.dev/reference/react/Component#componentdidupdate"><code>componentDidUpdate</code></a> as shown below:</p>
<pre data-lang="jsx"><code>componentDidUpdate(prevProps) {
  const { pathname, query } = this.props.router
  // verify props have changed to avoid an infinite loop
  if (query.counter !== prevProps.router.query.counter) {
    // fetch data based on the new query
  }
}</code></pre>
<h3 id="caveats">Caveats</h3>
<p>Shallow routing <strong>only</strong> works for URL changes in the current page. For example, let's assume we have another page called <code>pages/about.js</code>, and you run this:</p>
<pre data-lang="js"><code>router.push('/?counter=10', '/about?counter=10', { shallow: true })</code></pre>
<p>Since that's a new page, it'll unload the current page, load the new one and wait for data fetching even though we asked to do shallow routing.</p>
<p>When shallow routing is used with proxy it will not ensure the new page matches the current page like previously done without proxy. This is due to proxy being able to rewrite dynamically and can't be verified client-side without a data fetch which is skipped with shallow, so a shallow route change must always be treated as shallow.</p>
`
})
