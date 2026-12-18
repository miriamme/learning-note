registerDocument("/docs/pages/building-your-application/data-fetching/get-server-side-props", {
  ko: `<p><code>getServerSideProps</code>은 다음입니다.js 함수는 데이터를 태치하고 요청시 페이지의 내용을 렌더링하는 데 사용됩니다.</p>
<h2 id="example">예제</h2>
<p>페이지 컴포넌트에서 <code>getServerSideProps</code>을 내보내기하여 사용할 수 있습니다. 아래 예는 <code>getServerSideProps</code>의 3rd 파티 API에서 데이터를 가져올 수 있으며, 기사로 페이지에 데이터를 전달합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { InferGetServerSidePropsType, GetServerSideProps } from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getServerSideProps = (async () =&gt; {
  // Fetch data from external API
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo: Repo = await res.json()
  // Pass data to the page via props
  return { props: { repo } }
}) satisfies GetServerSideProps&lt;{ repo: Repo }&gt;

export default function Page({
  repo,
}: InferGetServerSidePropsType&lt;typeof getServerSideProps&gt;) {
  return (
    &lt;main&gt;
      &lt;p&gt;{repo.stargazers_count}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export async function getServerSideProps() {
  // Fetch data from external API
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  // Pass data to the page via props
  return { props: { repo } }
}

export default function Page({ repo }) {
  return (
    &lt;main&gt;
      &lt;p&gt;{repo.stargazers_count}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="when-should-i-use-getserversideprops"><code>getServerSideProps</code>을 사용할 때?</h2>
<p><code>getServerSideProps</code>을 사용해야 하는 경우, 개인 정보 보호 데이터에 의존하는 페이지를 렌더링해야 하며, 요청 시간에만 알려질 수 있는 정보. 예를 들어, <code>authorization</code> 헤더 또는 위치 지정.</p>
<p>요청 시간에 데이터를 넣지 않아도 하거나 데이터를 캐시하고 HTML을 미리 정의하는 것을 선호합니다. <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>을 사용하는 것이 좋습니다.</p>
<h2 id="behavior">동작 방식</h2>
<ul>
<li><code>getServerSideProps</code>은 서버에서 실행합니다.</li>
<li><code>getServerSideProps</code>는 페이지에서만 내보내기될 수 있습니다.</li>
<li><code>getServerSideProps</code>는 JSON을 반환합니다.</li>
<li>사용자가 페이지를 방문할 때 <code>getServerSideProps</code>은 요청 시간에 데이터를 fetch하는 데 사용되며, 데이터는 페이지의 초기 HTML을 렌더링하는 데 사용됩니다.</li>
<li><code>props</code> 페이지 컴포넌트에 전달된 초기 HTML의 일부로 클라이언트에 볼 수 있습니다. 이 페이지는 제대로 하이드레이션 될 수 있도록합니다. <code>props</code> 클라이언트에서 사용할 수없는 민감한 정보를 전달하지 않도록하십시오. <a href="https://react.dev/reference/react-dom/hydrate">↗ hydrated</a></li>
<li>사용자가 <a href="#/docs/pages/api-reference/components/link">next/link</a> 또는 <a href="#/docs/pages/api-reference/functions/use-router">next/router</a>를 통해 페이지를 방문하면 Next.js는 <code>getServerSideProps</code>를 실행하는 서버에 API 요청을 보냅니다.</li>
<li>다음을 호출 할 필요가 없습니다.js <a href="#/docs/pages/building-your-application/routing/api-routes">API Route</a> to fetch data when using <code>getServerSideProps</code> since the function run on the server. 대신, 당신은 CMS, 데이터베이스 또는 다른 타사 APIs 직접 <code>getServerSideProps</code> 호출 할 수 있습니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>getServerSideProps</code>과 함께 사용할 수 있는 매개 변수 및 prop에 대한 <code>getServerSideProps</code> API 참조를 참조하십시오. <a href="#/docs/pages/api-reference/functions/get-server-side-props">↗ getServerSideProps API reference</a></li>
<li>다음 코드 제거 도구를 사용하여 다음을 확인할 수 있습니다. Next.js는 클라이언트 측 번들에서 삭제합니다. <a href="https://next-code-elimination.vercel.app/">↗ next-code-elimination tool</a></li>
</ul>
</blockquote>
<h2 id="error-handling">오류 처리</h2>
<p>오류가 <code>getServerSideProps</code> 내부에 던져지면 <code>pages/500.js</code> 파일을 표시 할 것입니다. 문서 확인 500 페이지에 더 많은 정보를 얻을 수 있는 방법을 생성. 개발 중에 이 파일은 사용되지 않으며 개발 오류 오버레이가 대신 표시됩니다. <a href="#/docs/pages/building-your-application/routing/custom-error#500-page">↗ 500 page</a></p>
<h2 id="edge-cases">Edge Cases</h2>
<h3 id="caching-with-server-side-rendering-ssr">Server-Side Rendering (SSR)로 캐싱</h3>
<p><code>getServerSideProps</code> 내부의 캐싱 헤더 (<code>Cache-Control</code>)를 동적 응답을 캐시 할 수 있습니다. 예를 들어 <a href="https://web.dev/stale-while-revalidate/">stale-while-revalidate</a>를 사용하여.</p>
<pre data-lang="jsx"><code>// This value is considered fresh for ten seconds (s-maxage=10).
// If a request is repeated within the next 10 seconds, the previously
// cached value will still be fresh. If the request is repeated before 59 seconds,
// the cached value will be stale but still render (stale-while-revalidate=59).
//
// In the background, a revalidation request will be made to populate the cache
// with a fresh value. If you refresh the page, you will see the new value.
export async function getServerSideProps({ req, res }) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  return {
    props: {},
  }
}</code></pre>
<p>그러나 <code>cache-control</code>에 도달하기 전에 <a href="#/docs/pages/guides/incremental-static-regeneration">ISR</a>을 가진 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>가 사용 사례에 더 잘 맞는지 확인하는 것이 좋습니다.</p>
`,
  en: `<p><code>getServerSideProps</code> is a Next.js function that can be used to fetch data and render the contents of a page at request time.</p>
<h2 id="example">Example</h2>
<p>You can use <code>getServerSideProps</code> by exporting it from a Page Component. The example below shows how you can fetch data from a 3rd party API in <code>getServerSideProps</code>, and pass the data to the page as props:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { InferGetServerSidePropsType, GetServerSideProps } from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getServerSideProps = (async () =&gt; {
  // Fetch data from external API
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo: Repo = await res.json()
  // Pass data to the page via props
  return { props: { repo } }
}) satisfies GetServerSideProps&lt;{ repo: Repo }&gt;

export default function Page({
  repo,
}: InferGetServerSidePropsType&lt;typeof getServerSideProps&gt;) {
  return (
    &lt;main&gt;
      &lt;p&gt;{repo.stargazers_count}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export async function getServerSideProps() {
  // Fetch data from external API
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  // Pass data to the page via props
  return { props: { repo } }
}

export default function Page({ repo }) {
  return (
    &lt;main&gt;
      &lt;p&gt;{repo.stargazers_count}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="when-should-i-use-getserversideprops">When should I use <code>getServerSideProps</code>?</h2>
<p>You should use <code>getServerSideProps</code> if you need to render a page that relies on personalized user data, or information that can only be known at request time. For example, <code>authorization</code> headers or a geolocation.</p>
<p>If you do not need to fetch the data at request time, or would prefer to cache the data and prerendered HTML, we recommend using <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a>.</p>
<h2 id="behavior">Behavior</h2>
<ul>
<li><code>getServerSideProps</code> runs on the server.</li>
<li><code>getServerSideProps</code> can only be exported from a <strong>page</strong>.</li>
<li><code>getServerSideProps</code> returns JSON.</li>
<li>When a user visits a page, <code>getServerSideProps</code> will be used to fetch data at request time, and the data is used to render the initial HTML of the page.</li>
<li><code>props</code> passed to the page component can be viewed on the client as part of the initial HTML. This is to allow the page to be <a href="https://react.dev/reference/react-dom/hydrate">hydrated</a> correctly. Make sure that you don't pass any sensitive information that shouldn't be available on the client in <code>props</code>.</li>
<li>When a user visits the page through <a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a> or <a href="#/docs/pages/api-reference/functions/use-router"><code>next/router</code></a>, Next.js sends an API request to the server, which runs <code>getServerSideProps</code>.</li>
<li>You do not have to call a Next.js <a href="#/docs/pages/building-your-application/routing/api-routes">API Route</a> to fetch data when using <code>getServerSideProps</code> since the function runs on the server. Instead, you can call a CMS, database, or other third-party APIs directly from inside <code>getServerSideProps</code>.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>See <a href="#/docs/pages/api-reference/functions/get-server-side-props"><code>getServerSideProps</code> API reference</a> for parameters and props that can be used with <code>getServerSideProps</code>.</li>
<li>You can use the <a href="https://next-code-elimination.vercel.app/">next-code-elimination tool</a> to verify what Next.js eliminates from the client-side bundle.</li>
</ul>
</blockquote>
<h2 id="error-handling">Error Handling</h2>
<p>If an error is thrown inside <code>getServerSideProps</code>, it will show the <code>pages/500.js</code> file. Check out the documentation for <a href="#/docs/pages/building-your-application/routing/custom-error#500-page">500 page</a> to learn more on how to create it. During development, this file will not be used and the development error overlay will be shown instead.</p>
<h2 id="edge-cases">Edge Cases</h2>
<h3 id="caching-with-server-side-rendering-ssr">Caching with Server-Side Rendering (SSR)</h3>
<p>You can use caching headers (<code>Cache-Control</code>) inside <code>getServerSideProps</code> to cache dynamic responses. For example, using <a href="https://web.dev/stale-while-revalidate/"><code>stale-while-revalidate</code></a>.</p>
<pre data-lang="jsx"><code>// This value is considered fresh for ten seconds (s-maxage=10).
// If a request is repeated within the next 10 seconds, the previously
// cached value will still be fresh. If the request is repeated before 59 seconds,
// the cached value will be stale but still render (stale-while-revalidate=59).
//
// In the background, a revalidation request will be made to populate the cache
// with a fresh value. If you refresh the page, you will see the new value.
export async function getServerSideProps({ req, res }) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  return {
    props: {},
  }
}</code></pre>
<p>However, before reaching for <code>cache-control</code>, we recommend seeing if <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> with <a href="#/docs/pages/guides/incremental-static-regeneration">ISR</a> is a better fit for your use case.</p>
`
})
