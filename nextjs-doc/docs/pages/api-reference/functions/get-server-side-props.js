registerDocument("/docs/pages/api-reference/functions/get-server-side-props", {
  ko: `<p><code>getServerSideProps</code> (Server-Side Rendering) 라는 함수를 페이지에서 내보내면 Next.js는 <code>getServerSideProps</code> 로 반환된 데이터를 사용하여 각 요청에서 이 페이지를 미리 정의합니다. 이 페이지는 자동으로 번역 되었다. 원문 언어: fetch data that changes often, and have the page update to show the most current data.</p>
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
<p><code>getServerSideProps</code>에서 사용하기 위해 최상위 범위에서 모듈을 가져올 수 있습니다. 사용 된 가져 오기는 클라이언트 측에 대해 번들하지 않습니다. 이것은 <code>getServerSideProps</code>에서 서버 측 코드를 직접 쓸 수 있습니다. 데이터베이스에서 데이터를 가져 오기.</p>
<h2 id="context-parameter">Context 매개 변수</h2>
<p><code>context</code> 매개 변수는 다음과 같은 키가 포함 된 객체입니다.</p>
<table>
<thead>
<tr>
<th>이름</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>params</code></td>
<td>이 페이지가 동적 경로를 사용한다면, <code>params</code>는 경로 매개 변수를 포함합니다. 페이지 이름은 <code>[id].js</code>인 경우 <code>params</code>은 <code>{ id: ... }</code>처럼 보일 것입니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic route</a></td>
</tr>
<tr>
<td><code>req</code></td>
<td><code>HTTP</code> IncomingMessage 객체는 <code>cookies</code>의 문자열 키로 매핑하는 객체인 <code>cookies</code> prop을 추가합니다. <a href="https://nodejs.org/api/http.html#http_class_http_incomingmessage">↗ The HTTP IncomingMessage object</a></td>
</tr>
<tr>
<td><code>res</code></td>
<td><code>HTTP</code> 응답 객체. <a href="https://nodejs.org/api/http.html#http_class_http_serverresponse">↗ The HTTP response object</a></td>
</tr>
<tr>
<td><code>query</code></td>
<td>동적 경로 매개 변수를 포함한 쿼리 문자열을 나타내는 객체.</td>
</tr>
<tr>
<td><code>preview</code></td>
<td>(<code>draftMode</code>) <code>preview</code>에 대한 수정은 <a href="#/docs/pages/guides/preview-mode">미리보기 모드</a>와 <code>false</code>에 있는 경우 <code>true</code>입니다.</td>
</tr>
<tr>
<td><code>previewData</code></td>
<td>(<code>draftMode</code>) 미리보기 데이터 세트 <code>setPreviewData</code>. <a href="#/docs/pages/guides/preview-mode">↗ preview</a></td>
</tr>
<tr>
<td><code>draftMode</code></td>
<td><code>draftMode</code>은 <code>true</code>입니다. 페이지가 <a href="#/docs/pages/guides/draft-mode">Draft Mode</a>와 <code>false</code>에 있는 경우.</td>
</tr>
<tr>
<td><code>resolvedUrl</code></td>
<td>클라이언트 전환을 위한 <code>_next/data</code> 접두사를 스트립하는 <code>URL</code>의 표준 버전은 원본 쿼리 값을 포함합니다.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td>활성 로컬 ( 활성화된 경우)를 포함합니다.</td>
</tr>
<tr>
<td><code>locales</code></td>
<td>지원되는 모든 로컬(if enable)를 포함합니다.</td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td>설정된 기본 locale (if enable)를 포함합니다.</td>
</tr>
</tbody></table>
<h2 id="getserversideprops-return-values">getServerSideProps의 반환 값</h2>
<p><code>getServerSideProps</code> 함수는 다음 속성 중 하나와 객체를 반환해야 합니다.</p>
<h3 id="props"><code>props</code></h3>
<p><code>props</code> 객체는 키 값 쌍이며, 각 값이 페이지 컴포넌트에 의해 수신됩니다. <code>props</code>이 전달된 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify">JSON.stringify</a>로 직렬화 될 수 있도록 직렬화 가능한 객체가되어야 합니다. <a href="https://developer.mozilla.org/docs/Glossary/Serialization">↗ serializable object</a></p>
<pre data-lang="jsx"><code>export async function getServerSideProps(context) {
  return {
    props: { message: \`Next.js is awesome\` }, // will be passed to the page component as props
  }
}</code></pre>
<h3 id="notfound"><code>notFound</code></h3>
<p><code>notFound</code> boolean은 <code>404</code> 상태와 <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">404 페이지</a>를 반환 할 수 있습니다. <code>notFound: true</code>로, 페이지는 <code>404</code>를 성공적으로 생성된 페이지가 이전된 경우에도 반환합니다. 이 문서는 사용자 생성된 콘텐츠와 같은 사용 사례를 지원하지 않습니다.</p>
<pre data-lang="js"><code>export async function getServerSideProps(context) {
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  if (!data) {
    return {
      notFound: true,
    }
  }

  return {
    props: { data }, // will be passed to the page component as props
  }
}</code></pre>
<h3 id="redirect"><code>redirect</code></h3>
<p><code>redirect</code> 객체는 내부 및 외부 리소스로 리디렉션 할 수 있습니다. <code>{ destination: string, permanent: boolean }</code>의 모양과 일치해야 합니다. 어떤 드문 경우, 당신은 <code>HTTP</code> 클라이언트가 제대로 <code>redirect</code>에 대한 사용자 정의 상태 코드를 할당해야 합니다. 이 경우 <code>permanent</code> 속성 대신 <code>statusCode</code> 속성을 사용할 수 있지만 둘 다 없습니다.</p>
<pre data-lang="js"><code>export async function getServerSideProps(context) {
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  if (!data) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    }
  }

  return {
    props: {}, // will be passed to the page component as props
  }
}</code></pre>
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
<td><a href="#/docs/app/getting-started/fetching-data">App Router</a>는 이제 단순 데이터 fetching과 안정적입니다.</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>locale</code>, <code>locales</code>, <code>defaultLocale</code> 및 <code>notFound</code> 옵션 추가.</td>
</tr>
<tr>
<td><code>v9.3.0</code></td>
<td><code>getServerSideProps</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>When exporting a function called <code>getServerSideProps</code> (Server-Side Rendering) from a page, Next.js will prerender this page on each request using the data returned by <code>getServerSideProps</code>. This is useful if you want to fetch data that changes often, and have the page update to show the most current data.</p>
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
<p>You can import modules in top-level scope for use in <code>getServerSideProps</code>. Imports used will <strong>not be bundled for the client-side</strong>. This means you can write <strong>server-side code directly in <code>getServerSideProps</code></strong>, including fetching data from your database.</p>
<h2 id="context-parameter">Context parameter</h2>
<p>The <code>context</code> parameter is an object containing the following keys:</p>
<table>
<thead>
<tr>
<th>Name</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>params</code></td>
<td>If this page uses a <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic route</a>, <code>params</code> contains the route parameters. If the page name is <code>[id].js</code>, then <code>params</code> will look like <code>{ id: ... }</code>.</td>
</tr>
<tr>
<td><code>req</code></td>
<td><a href="https://nodejs.org/api/http.html#http_class_http_incomingmessage">The <code>HTTP</code> IncomingMessage object</a>, with an additional <code>cookies</code> prop, which is an object with string keys mapping to string values of cookies.</td>
</tr>
<tr>
<td><code>res</code></td>
<td><a href="https://nodejs.org/api/http.html#http_class_http_serverresponse">The <code>HTTP</code> response object</a>.</td>
</tr>
<tr>
<td><code>query</code></td>
<td>An object representing the query string, including dynamic route parameters.</td>
</tr>
<tr>
<td><code>preview</code></td>
<td>(Deprecated for <code>draftMode</code>) <code>preview</code> is <code>true</code> if the page is in the <a href="#/docs/pages/guides/preview-mode">Preview Mode</a> and <code>false</code> otherwise.</td>
</tr>
<tr>
<td><code>previewData</code></td>
<td>(Deprecated for <code>draftMode</code>) The <a href="#/docs/pages/guides/preview-mode">preview</a> data set by <code>setPreviewData</code>.</td>
</tr>
<tr>
<td><code>draftMode</code></td>
<td><code>draftMode</code> is <code>true</code> if the page is in the <a href="#/docs/pages/guides/draft-mode">Draft Mode</a> and <code>false</code> otherwise.</td>
</tr>
<tr>
<td><code>resolvedUrl</code></td>
<td>A normalized version of the request <code>URL</code> that strips the <code>_next/data</code> prefix for client transitions and includes original query values.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td>Contains the active locale (if enabled).</td>
</tr>
<tr>
<td><code>locales</code></td>
<td>Contains all supported locales (if enabled).</td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td>Contains the configured default locale (if enabled).</td>
</tr>
</tbody></table>
<h2 id="getserversideprops-return-values">getServerSideProps return values</h2>
<p>The <code>getServerSideProps</code> function should return an object with <strong>any one of the following</strong> properties:</p>
<h3 id="props"><code>props</code></h3>
<p>The <code>props</code> object is a key-value pair, where each value is received by the page component. It should be a <a href="https://developer.mozilla.org/docs/Glossary/Serialization">serializable object</a> so that any props passed, could be serialized with <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify"><code>JSON.stringify</code></a>.</p>
<pre data-lang="jsx"><code>export async function getServerSideProps(context) {
  return {
    props: { message: \`Next.js is awesome\` }, // will be passed to the page component as props
  }
}</code></pre>
<h3 id="notfound"><code>notFound</code></h3>
<p>The <code>notFound</code> boolean allows the page to return a <code>404</code> status and <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">404 Page</a>. With <code>notFound: true</code>, the page will return a <code>404</code> even if there was a successfully generated page before. This is meant to support use cases like user-generated content getting removed by its author.</p>
<pre data-lang="js"><code>export async function getServerSideProps(context) {
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  if (!data) {
    return {
      notFound: true,
    }
  }

  return {
    props: { data }, // will be passed to the page component as props
  }
}</code></pre>
<h3 id="redirect"><code>redirect</code></h3>
<p>The <code>redirect</code> object allows redirecting to internal and external resources. It should match the shape of <code>{ destination: string, permanent: boolean }</code>. In some rare cases, you might need to assign a custom status code for older <code>HTTP</code> clients to properly redirect. In these cases, you can use the <code>statusCode</code> property instead of the <code>permanent</code> property, but not both.</p>
<pre data-lang="js"><code>export async function getServerSideProps(context) {
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  if (!data) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    }
  }

  return {
    props: {}, // will be passed to the page component as props
  }
}</code></pre>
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
<td><a href="#/docs/app/getting-started/fetching-data">App Router</a> is now stable with simplified data fetching</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>locale</code>, <code>locales</code>, <code>defaultLocale</code>, and <code>notFound</code> options added.</td>
</tr>
<tr>
<td><code>v9.3.0</code></td>
<td><code>getServerSideProps</code> introduced.</td>
</tr>
</tbody></table>
`
})
