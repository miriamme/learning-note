registerDocument("/docs/pages/api-reference/functions/get-initial-props", {
  ko: `<blockquote>
<p>알아 두기</p>
<p><code>getInitialProps</code>은 레거시 API입니다. <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 또는 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>를 대신 사용하는 것이 좋습니다.</p>
</blockquote>
<p><code>getInitialProps</code>은 페이지의 기본 내보내기 React 컴포넌트에 추가할 수 있는 <code>async</code> 함가져오기니다. 서버 측 모두에서 실행되며, 페이지 전환 중에 클라이언트 측에 다시 실행됩니다. 함수의 결과는 React 컴포넌트에 <code>props</code>로 전달됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import { NextPageContext } from 'next'

Page.getInitialProps = async (ctx: NextPageContext) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const json = await res.json()
  return { stars: json.stargazers_count }
}

export default function Page({ stars }: { stars: number }) {
  return stars
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>Page.getInitialProps = async (ctx) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const json = await res.json()
  return { stars: json.stargazers_count }
}

export default function Page({ stars }) {
  return stars
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>getInitialProps</code>에서 반환된 데이터는 서버 렌더링시 직렬화됩니다. <code>getInitialProps</code>의 반환된 객체를 유지하면 <code>Date</code>, <code>Map</code> 또는 <code>Set</code>를 사용하지 않는 <code>Object</code>입니다.</li>
<li>초기 페이지로드의 경우 <code>getInitialProps</code>은 서버에서만 실행됩니다. <code>getInitialProps</code>은 <a href="#/docs/pages/api-reference/components/link">next/link</a> 컴포넌트 또는 <a href="#/docs/pages/api-reference/functions/use-router">next/router</a>를 사용하여 다른 경로로 탐색 할 때 클라이언트에서 실행됩니다.</li>
<li><code>getInitialProps</code>이 사용자 정의 <code>_app.js</code>에 사용되며 <code>getServerSideProps</code>을 사용하여 탐색 된 페이지는 <code>getInitialProps</code>이 서버에서만 실행됩니다.</li>
</ul>
</blockquote>
<h2 id="context-object">Context 개체</h2>
<p><code>getInitialProps</code>은 <code>context</code>라는 단일 인수를받습니다. 다음 속성을 가진 객체입니다.</p>
<table>
<thead>
<tr>
<th>이름</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>pathname</code></td>
<td>현재 경로, <code>/pages</code>의 페이지 경로</td>
</tr>
<tr>
<td><code>query</code></td>
<td>URL의 Query 문자열, 객체로 파</td>
</tr>
<tr>
<td><code>asPath</code></td>
<td>브라우저에서 보이는 실제 경로 (Query 포함)의 <code>String</code></td>
</tr>
<tr>
<td><code>req</code></td>
<td>HTTP 요청 객체 (서버만 해당) <a href="https://nodejs.org/api/http.html#http_class_http_incomingmessage">↗ HTTP request object</a></td>
</tr>
<tr>
<td><code>res</code></td>
<td>HTTP 응답 객체 (서버 전용) <a href="https://nodejs.org/api/http.html#http_class_http_serverresponse">↗ HTTP response object</a></td>
</tr>
<tr>
<td><code>err</code></td>
<td>오류가 렌더링 중 오류가 발생하면</td>
</tr>
</tbody></table>
<h2 id="caveats">동굴</h2>
<ul>
<li><code>getInitialProps</code>은 <code>pages/</code> 최상위 파일에서만 사용할 수 있으며, 배열된 컴포넌트에 없습니다. 컴포넌트 수준에서 배열된 데이터가 있어 <a href="#/docs/app/getting-started/fetching-data">App Router</a>를 탐험해 보세요.</li>
<li>경로를 정적 또는 동적인지 여부에 관계없이 <code>getInitialProps</code>에서 <code>props</code>로 반환된 모든 데이터는 초기 HTML에서 클라이언트 측에 검사될 수 있습니다. 이 페이지는 제대로 하이드레이션 될 수 있도록합니다. <code>props</code> 클라이언트에서 사용할 수없는 민감한 정보를 전달하지 않도록하십시오. <a href="https://react.dev/reference/react-dom/hydrate">↗ hydrated</a></li>
</ul>
`,
  en: `<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>getInitialProps</code> is a legacy API. We recommend using <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> or <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a> instead.</p>
</blockquote>
<p><code>getInitialProps</code> is an <code>async</code> function that can be added to the default exported React component for the page. It will run on both the server-side and again on the client-side during page transitions. The result of the function will be forwarded to the React component as <code>props</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import { NextPageContext } from 'next'

Page.getInitialProps = async (ctx: NextPageContext) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const json = await res.json()
  return { stars: json.stargazers_count }
}

export default function Page({ stars }: { stars: number }) {
  return stars
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>Page.getInitialProps = async (ctx) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const json = await res.json()
  return { stars: json.stargazers_count }
}

export default function Page({ stars }) {
  return stars
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Data returned from <code>getInitialProps</code> is serialized when server rendering. Ensure the returned object from <code>getInitialProps</code> is a plain <code>Object</code>, and not using <code>Date</code>, <code>Map</code> or <code>Set</code>.</li>
<li>For the initial page load, <code>getInitialProps</code> will run on the server only. <code>getInitialProps</code> will then also run on the client when navigating to a different route with the <a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a> component or by using <a href="#/docs/pages/api-reference/functions/use-router"><code>next/router</code></a>.</li>
<li>If <code>getInitialProps</code> is used in a custom <code>_app.js</code>, and the page being navigated to is using <code>getServerSideProps</code>, then <code>getInitialProps</code> will <strong>only</strong> run on the server.</li>
</ul>
</blockquote>
<h2 id="context-object">Context Object</h2>
<p><code>getInitialProps</code> receives a single argument called <code>context</code>, which is an object with the following properties:</p>
<table>
<thead>
<tr>
<th>Name</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>pathname</code></td>
<td>Current route, the path of the page in <code>/pages</code></td>
</tr>
<tr>
<td><code>query</code></td>
<td>Query string of the URL, parsed as an object</td>
</tr>
<tr>
<td><code>asPath</code></td>
<td><code>String</code> of the actual path (including the query) shown in the browser</td>
</tr>
<tr>
<td><code>req</code></td>
<td><a href="https://nodejs.org/api/http.html#http_class_http_incomingmessage">HTTP request object</a> (server only)</td>
</tr>
<tr>
<td><code>res</code></td>
<td><a href="https://nodejs.org/api/http.html#http_class_http_serverresponse">HTTP response object</a> (server only)</td>
</tr>
<tr>
<td><code>err</code></td>
<td>Error object if any error is encountered during the rendering</td>
</tr>
</tbody></table>
<h2 id="caveats">Caveats</h2>
<ul>
<li><code>getInitialProps</code> can only be used in <code>pages/</code> top level files, and not in nested components. To have nested data fetching at the component level, consider exploring the <a href="#/docs/app/getting-started/fetching-data">App Router</a>.</li>
<li>Regardless of whether your route is static or dynamic, any data returned from <code>getInitialProps</code> as <code>props</code> will be able to be examined on the client-side in the initial HTML. This is to allow the page to be <a href="https://react.dev/reference/react-dom/hydrate">hydrated</a> correctly. Make sure that you don't pass any sensitive information that shouldn't be available on the client in <code>props</code>.</li>
</ul>
`
})
