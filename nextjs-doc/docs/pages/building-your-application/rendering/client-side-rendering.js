registerDocument("/docs/pages/building-your-application/rendering/client-side-rendering", {
  ko: `<p>React를 사용하여 Client-Side Rendering (CSR)에서 브라우저는 최소 HTML 페이지를 다운로드하고 페이지에 필요한 JavaScript를 다운로드합니다. JavaScript는 DOM을 업데이트하고 페이지를 렌더링하는 데 사용됩니다. 이 애플리케이션은 첫 번째로드 될 때, 사용자는 전체 페이지를 볼 수하기 전에 약간의 지연을 알 수 있습니다, 이 페이지가 완전히 모든 JavaScript가 다운로드 될 때까지 렌더링되지 않기 때문에, 파싱, 실행.</p>
<p>페이지가 처음 로드 된 후, 같은 웹 사이트에서 다른 페이지로 탐색 일반적으로 더 빠르며 필요한 데이터가 태치되어야하며 JavaScript는 전체 페이지가 새로 고침없이 페이지의 부품을 다시 렌더링 할 수 있습니다.</p>
<p>Next.js에서는 클라이언트 측 렌더링을 구현할 수 있는 두 가지 방법이 있습니다.</p>
<ol>
<li>React의 <code>useEffect()</code> Hook을 사용하여 서버 측 렌더링 방법 대신 페이지 안쪽에 (<a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 및 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>).</li>
<li><a href="https://swr.vercel.app/">SWR</a> 또는 <a href="https://tanstack.com/query/latest/">TanStack Query</a>와 같은 데이터 fetching 라이브러리를 사용하여 클라이언트의 데이터를 fetch합니다 (추천).</li>
</ol>
<p>다음의 <code>useEffect()</code>을 사용하여 다음과 같습니다.js 페이지:</p>
<pre data-lang='jsx title="pages/index.js"'><code>import React, { useState, useEffect } from 'react'

export function Page() {
  const [data, setData] = useState(null)

  useEffect(() =&gt; {
    const fetchData = async () =&gt; {
      const response = await fetch('https://api.example.com/data')
      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`)
      }
      const result = await response.json()
      setData(result)
    }

    fetchData().catch((e) =&gt; {
      // handle the error as needed
      console.error('An error occurred while fetching the data: ', e)
    })
  }, [])

  return &lt;p&gt;{data ? \`Your data: \${data}\` : 'Loading...'}&lt;/p&gt;
}</code></pre>
<p>위의 예에서 컴포넌트는 렌더링 <code>Loading...</code>에 의해 시작된다. 그런 다음 데이터가 fetched되면 데이터가 다시 렌더링되고 데이터를 표시합니다.</p>
<p><code>useEffect</code>의 데이터를 읽는 것은 이전 React 애플리케이션에서 볼 수 있는 패턴이지만, 더 나은 성능, 캐싱, 낙관적인 업데이트 및 더 많은 데이터-그림 라이브러리를 사용하는 것이 좋습니다. <a href="https://swr.vercel.app/">SWR</a>을 사용하여 최소 예시로 클라이언트의 데이터를 fetch합니다.</p>
<pre data-lang='jsx title="pages/index.js"'><code>import useSWR from 'swr'

export function Page() {
  const { data, error, isLoading } = useSWR(
    'https://api.example.com/data',
    fetcher
  )

  if (error) return &lt;p&gt;Failed to load.&lt;/p&gt;
  if (isLoading) return &lt;p&gt;Loading...&lt;/p&gt;

  return &lt;p&gt;Your Data: {data}&lt;/p&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>CSR이 SEO에 영향을 줄 수 있음을 염두에 두고 있습니다. 일부 검색 엔진 크롤러는 JavaScript를 실행하지 않을 수 있으므로 애플리케이션의 초기 빈 또는 로드 상태를 볼 수 있습니다. 또한, 느린 인터넷 연결이나 장치를 가진 사용자를 위한 성능 문제로 이어질 수 있습니다. 이로 인해 모든 JavaScript를 로드하고 전체 페이지를 볼 수 있기 전에 실행할 수 있습니다. Next.js는 서버 측 렌더링, 정적 사이트 생성 및 클라이언트 측 렌더링의 조합을 사용할 수 있도록하는 하이브리드 접근 방식을 촉진하여 애플리케이션의 각 페이지의 필요에 따라. App Router에서, 페이지가 렌더링되는 동안 Suspense로 로딩 UI를 사용하여 로딩 지표를 표시할 수도 있습니다. <a href="#/docs/pages/building-your-application/rendering/server-side-rendering">↗ server-side rendering</a> <a href="#/docs/pages/building-your-application/rendering/static-site-generation">↗ static site generation</a> <a href="#/docs/app/api-reference/file-conventions/loading">↗ Loading UI with Suspense</a></p>
</blockquote>
<p>Next.js의 대안 렌더링 방법에 대해 알아보세요.</p>
<ul>
<li><a href="#/docs/pages/building-your-application/rendering/server-side-rendering">Server-side Rendering (SSR)</a>: 각 요청에 페이지 렌더링하기 위해 Server-side Rendering을 사용합니다.</li>
<li><a href="#/docs/pages/building-your-application/rendering/static-site-generation">Static Site Generation (SSG)</a>: 정적 사이트 생성 (SSG)을 사용하여 페이지가 빌드 시간에 미리 렌더링합니다.</li>
<li><a href="#/docs/pages/guides/incremental-static-regeneration">ISR</a>: Incremental Static Regeneration를 사용하여 실행시에 정적 페이지를 생성하거나 업데이트하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>In Client-Side Rendering (CSR) with React, the browser downloads a minimal HTML page and the JavaScript needed for the page. The JavaScript is then used to update the DOM and render the page. When the application is first loaded, the user may notice a slight delay before they can see the full page, this is because the page isn't fully rendered until all the JavaScript is downloaded, parsed, and executed.</p>
<p>After the page has been loaded for the first time, navigating to other pages on the same website is typically faster, as only necessary data needs to be fetched, and JavaScript can re-render parts of the page without requiring a full page refresh.</p>
<p>In Next.js, there are two ways you can implement client-side rendering:</p>
<ol>
<li>Using React's <code>useEffect()</code> hook inside your pages instead of the server-side rendering methods (<a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> and <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>).</li>
<li>Using a data fetching library like <a href="https://swr.vercel.app/">SWR</a> or <a href="https://tanstack.com/query/latest/">TanStack Query</a> to fetch data on the client (recommended).</li>
</ol>
<p>Here's an example of using <code>useEffect()</code> inside a Next.js page:</p>
<pre data-lang='jsx title="pages/index.js"'><code>import React, { useState, useEffect } from 'react'

export function Page() {
  const [data, setData] = useState(null)

  useEffect(() =&gt; {
    const fetchData = async () =&gt; {
      const response = await fetch('https://api.example.com/data')
      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`)
      }
      const result = await response.json()
      setData(result)
    }

    fetchData().catch((e) =&gt; {
      // handle the error as needed
      console.error('An error occurred while fetching the data: ', e)
    })
  }, [])

  return &lt;p&gt;{data ? \`Your data: \${data}\` : 'Loading...'}&lt;/p&gt;
}</code></pre>
<p>In the example above, the component starts by rendering <code>Loading...</code>. Then, once the data is fetched, it re-renders and displays the data.</p>
<p>Although fetching data in a <code>useEffect</code> is a pattern you may see in older React Applications, we recommend using a data-fetching library for better performance, caching, optimistic updates, and more. Here's a minimum example using <a href="https://swr.vercel.app/">SWR</a> to fetch data on the client:</p>
<pre data-lang='jsx title="pages/index.js"'><code>import useSWR from 'swr'

export function Page() {
  const { data, error, isLoading } = useSWR(
    'https://api.example.com/data',
    fetcher
  )

  if (error) return &lt;p&gt;Failed to load.&lt;/p&gt;
  if (isLoading) return &lt;p&gt;Loading...&lt;/p&gt;

  return &lt;p&gt;Your Data: {data}&lt;/p&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Keep in mind that CSR can impact SEO. Some search engine crawlers might not execute JavaScript and therefore only see the initial empty or loading state of your application. It can also lead to performance issues for users with slower internet connections or devices, as they need to wait for all the JavaScript to load and run before they can see the full page. Next.js promotes a hybrid approach that allows you to use a combination of <a href="#/docs/pages/building-your-application/rendering/server-side-rendering">server-side rendering</a>, <a href="#/docs/pages/building-your-application/rendering/static-site-generation">static site generation</a>, and client-side rendering, <strong>depending on the needs of each page</strong> in your application. In the App Router, you can also use <a href="#/docs/app/api-reference/file-conventions/loading">Loading UI with Suspense</a> to show a loading indicator while the page is being rendered.</p>
</blockquote>
<p>Learn about the alternative rendering methods in Next.js.</p>
<ul>
<li><a href="#/docs/pages/building-your-application/rendering/server-side-rendering">Server-side Rendering (SSR)</a>: Use Server-side Rendering to render pages on each request.</li>
<li><a href="#/docs/pages/building-your-application/rendering/static-site-generation">Static Site Generation (SSG)</a>: Use Static Site Generation (SSG) to prerender pages at build time.</li>
<li><a href="#/docs/pages/guides/incremental-static-regeneration">ISR</a>: Learn how to create or update static pages at runtime with Incremental Static Regeneration.</li>
</ul>
`
})
