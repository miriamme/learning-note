registerDocument("/docs/pages/building-your-application/rendering/server-side-rendering", {
  ko: `<blockquote>
<p>또한 "SSR"또는 "Dynamic Rendering"라고합니다.</p>
</blockquote>
<p>페이지가 Server-side Rendering을 사용한다면, 각 요청에 HTML이 생성됩니다.</p>
<p>페이지를 위해 Server-side Rendering을 사용하려면 <code>export</code>라는 <code>async</code> 함수가 <code>getServerSideProps</code>라고 합니다. 이 함수는 각 요청에 서버로 호출됩니다.</p>
<p>예를 들어, 페이지가 자주 업데이트 된 데이터를 미리 결정해야한다는 것을 suppose (외부 API에서 가져온). 이 데이터를 태깅하는 <code>getServerSideProps</code>을 작성하고 <code>Page</code>에 다음과 같이 전달할 수 있습니다.</p>
<pre data-lang="jsx"><code>export default function Page({ data }) {
  // Render data...
}

// This gets called on every request
export async function getServerSideProps() {
  // Fetch data from external API
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  // Pass data to the page via props
  return { props: { data } }
}</code></pre>
<p>볼 수 있듯이 <code>getServerSideProps</code>은 <code>getStaticProps</code>와 유사하지만 차이점은 <code>getServerSideProps</code>이 빌드 시간에 대신 모든 요청에 실행된다는 것입니다.</p>
<p><code>getServerSideProps</code>가 어떻게 작동하는지 자세히 알아 보려면 Data Fetching 문서를 확인하십시오. <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">↗ Data Fetching documentation</a></p>
`,
  en: `<blockquote>
<p>Also referred to as "SSR" or "Dynamic Rendering".</p>
</blockquote>
<p>If a page uses <strong>Server-side Rendering</strong>, the page HTML is generated on <strong>each request</strong>.</p>
<p>To use Server-side Rendering for a page, you need to <code>export</code> an <code>async</code> function called <code>getServerSideProps</code>. This function will be called by the server on every request.</p>
<p>For example, suppose that your page needs to prerender frequently updated data (fetched from an external API). You can write <code>getServerSideProps</code> which fetches this data and passes it to <code>Page</code> like below:</p>
<pre data-lang="jsx"><code>export default function Page({ data }) {
  // Render data...
}

// This gets called on every request
export async function getServerSideProps() {
  // Fetch data from external API
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  // Pass data to the page via props
  return { props: { data } }
}</code></pre>
<p>As you can see, <code>getServerSideProps</code> is similar to <code>getStaticProps</code>, but the difference is that <code>getServerSideProps</code> is run on every request instead of on build time.</p>
<p>To learn more about how <code>getServerSideProps</code> works, check out our <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">Data Fetching documentation</a>.</p>
`
})
