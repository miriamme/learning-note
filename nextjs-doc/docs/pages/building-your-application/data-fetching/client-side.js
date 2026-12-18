registerDocument("/docs/pages/building-your-application/data-fetching/client-side", {
  ko: `<p>클라이언트 측 데이터 fetching은 귀하의 페이지가 SEO 색인을 요구하지 않을 때 유용합니다. 데이터의 사전 등록이 필요하거나 페이지의 내용이 자주 업데이트해야 합니다. 서버 측 렌더링 API와는 달리, 컴포넌트 수준에서 클라이언트 측 데이터 fetching을 사용할 수 있습니다.</p>
<p>페이지 수준에서 수행하면 데이터가 실행 시간에 태워지고 페이지의 내용이 데이터 변경으로 업데이트됩니다. 컴포넌트 수준에서 사용할 때 데이터는 컴포넌트 마운트의 시간에 fetched, 컴포넌트의 내용은 데이터 변경으로 업데이트됩니다.</p>
<p>클라이언트 측 데이터 fetching을 사용하여 중요한 것은 애플리케이션의 성능과 페이지의 부하 속도에 영향을 줄 수 있습니다. 데이터 fetching은 컴포넌트 또는 페이지 마운트의 시간에 수행되므로 데이터가 캐시되지 않습니다.</p>
<h2 id="client-side-data-fetching-with-useeffect">Client-side data fetching with useEffect</h2>
<p>다음 예제는 useEffect Hook을 사용하여 클라이언트 측에 데이터를 가져올 수 있는 방법을 보여줍니다.</p>
<pre data-lang="jsx"><code>import { useState, useEffect } from 'react'

function Profile() {
  const [data, setData] = useState(null)
  const [isLoading, setLoading] = useState(true)

  useEffect(() =&gt; {
    fetch('/api/profile-data')
      .then((res) =&gt; res.json())
      .then((data) =&gt; {
        setData(data)
        setLoading(false)
      })
  }, [])

  if (isLoading) return &lt;p&gt;Loading...&lt;/p&gt;
  if (!data) return &lt;p&gt;No profile data&lt;/p&gt;

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.name}&lt;/h1&gt;
      &lt;p&gt;{data.bio}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="client-side-data-fetching-with-swr">SWR과 클라이언트 측 데이터 fetching</h2>
<p>Next.js 뒤에 팀은 <a href="https://swr.vercel.app/">SWR</a>라고 불리는 데이터 fetching에 대한 React Hook 라이브러리를 만들었습니다. 클라이언트 측에 데이터를 넣는 경우에 높게 추천됩니다. 그것은 캐싱, 재검증, 초점 추적, 간격에 대한 정제, 그리고 더 많은 것을 취급합니다.</p>
<p>같은 예를 위의 것과 같이 사용하여 SWR을 사용하여 프로파일 데이터를 fetch 할 수 있습니다. SWR은 우리에게 데이터를 자동으로 캐시하고 stale이되면 데이터를 다시 유효하게합니다.</p>
<p>SWR을 사용하는 방법에 대한 자세한 내용은 <a href="https://swr.vercel.app/docs/getting-started">SWR docs</a>를 확인하십시오.</p>
<pre data-lang="jsx"><code>import useSWR from 'swr'

const fetcher = (...args) =&gt; fetch(...args).then((res) =&gt; res.json())

function Profile() {
  const { data, error } = useSWR('/api/profile-data', fetcher)

  if (error) return &lt;div&gt;Failed to load&lt;/div&gt;
  if (!data) return &lt;div&gt;Loading...&lt;/div&gt;

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.name}&lt;/h1&gt;
      &lt;p&gt;{data.bio}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
`,
  en: `<p>Client-side data fetching is useful when your page doesn't require SEO indexing, when you don't need to prerender your data, or when the content of your pages needs to update frequently. Unlike the server-side rendering APIs, you can use client-side data fetching at the component level.</p>
<p>If done at the page level, the data is fetched at runtime, and the content of the page is updated as the data changes. When used at the component level, the data is fetched at the time of the component mount, and the content of the component is updated as the data changes.</p>
<p>It's important to note that using client-side data fetching can affect the performance of your application and the load speed of your pages. This is because the data fetching is done at the time of the component or pages mount, and the data is not cached.</p>
<h2 id="client-side-data-fetching-with-useeffect">Client-side data fetching with useEffect</h2>
<p>The following example shows how you can fetch data on the client side using the useEffect hook.</p>
<pre data-lang="jsx"><code>import { useState, useEffect } from 'react'

function Profile() {
  const [data, setData] = useState(null)
  const [isLoading, setLoading] = useState(true)

  useEffect(() =&gt; {
    fetch('/api/profile-data')
      .then((res) =&gt; res.json())
      .then((data) =&gt; {
        setData(data)
        setLoading(false)
      })
  }, [])

  if (isLoading) return &lt;p&gt;Loading...&lt;/p&gt;
  if (!data) return &lt;p&gt;No profile data&lt;/p&gt;

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.name}&lt;/h1&gt;
      &lt;p&gt;{data.bio}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="client-side-data-fetching-with-swr">Client-side data fetching with SWR</h2>
<p>The team behind Next.js has created a React Hook library for data fetching called <a href="https://swr.vercel.app/"><strong>SWR</strong></a>. It is <strong>highly recommended</strong> if you are fetching data on the client-side. It handles caching, revalidation, focus tracking, refetching on intervals, and more.</p>
<p>Using the same example as above, we can now use SWR to fetch the profile data. SWR will automatically cache the data for us and will revalidate the data if it becomes stale.</p>
<p>For more information on using SWR, check out the <a href="https://swr.vercel.app/docs/getting-started">SWR docs</a>.</p>
<pre data-lang="jsx"><code>import useSWR from 'swr'

const fetcher = (...args) =&gt; fetch(...args).then((res) =&gt; res.json())

function Profile() {
  const { data, error } = useSWR('/api/profile-data', fetcher)

  if (error) return &lt;div&gt;Failed to load&lt;/div&gt;
  if (!data) return &lt;div&gt;Loading...&lt;/div&gt;

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.name}&lt;/h1&gt;
      &lt;p&gt;{data.bio}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
`
})
