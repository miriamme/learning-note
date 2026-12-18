registerDocument("/docs/pages/building-your-application/routing/custom-error", {
  ko: `<h2 id="404-page">404 페이지</h2>
<p>404 페이지는 매우 자주 액세스 할 수 있습니다. 서버 렌더링 오류 페이지는 모든 방문에 대한 다음의로드를 증가시킵니다. 이 비용과 느린 경험으로 인해 발생할 수 있습니다.</p>
<p>위쪽 pitfalls를 피하려면 Next.js는 추가 파일을 추가하지 않고 기본적으로 static 404 페이지를 제공합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>기본 404 및 500 페이지는 <code>prefers-color-scheme</code>을 통해 운영 체제의 색상 계획을 따르고 앱 레벨 테마를 읽지 않습니다. <code>pages/404.js</code> 및 <code>pages/500.js</code>가 사용자 정의 <code>App</code> 내부 렌더링하기 때문에 자신의 파일을 제공하면 글로벌 스타일과 테마가 적용됩니다.</p>
</blockquote>
<h3 id="customizing-the-404-page">404 페이지를 사용자 정의</h3>
<p>사용자 정의 404 페이지를 만들려면 <code>pages/404.js</code> 파일을 만들 수 있습니다. 이 파일은 빌드 시간에 기본적으로 생성됩니다.</p>
<pre data-lang='jsx title="pages/404.js"'><code>export default function Custom404() {
  return &lt;h1&gt;404 - Page Not Found&lt;/h1&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 페이지 안에 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>을 사용할 수 있습니다. 빌드 시간에 데이터를 가져야 할 경우.</p>
</blockquote>
<h2 id="500-page">500 페이지에</h2>
<p>Server-rendering the error page for every visit adds complexity to responseing to error. 사용자가 가능한 한 빨리 오류에 대한 응답을 얻을 수 있도록 Next.js는 추가 파일을 추가하지 않고 기본적으로 정적 500 페이지를 제공합니다.</p>
<h3 id="customizing-the-500-page">500 페이지 사용자 정의</h3>
<p>500 페이지를 사용자 정의하려면 <code>pages/500.js</code> 파일을 만들 수 있습니다. 이 파일은 빌드 시간에 기본적으로 생성됩니다.</p>
<pre data-lang='jsx title="pages/500.js"'><code>export default function Custom500() {
  return &lt;h1&gt;500 - Server-side error occurred&lt;/h1&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 페이지 안에 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>을 사용할 수 있습니다. 빌드 시간에 데이터를 가져야 할 경우.</p>
</blockquote>
<h3 id="more-advanced-error-page-customizing">더 고급 오류 페이지 사용자 정의</h3>
<p>500 오류는 <code>Error</code> 컴포넌트에 의해 클라이언트 측과 서버 측 모두 처리됩니다. 당신이 그것을 과도하게하려면, <code>pages/_error.js</code> 파일을 정의하고 다음 코드를 추가하십시오:</p>
<pre data-lang="jsx"><code>function Error({ statusCode }) {
  return (
    &lt;p&gt;
      {statusCode
        ? \`An error \${statusCode} occurred on server\`
        : 'An error occurred on client'}
    &lt;/p&gt;
  )
}

Error.getInitialProps = ({ res, err }) =&gt; {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return { statusCode }
}

export default Error</code></pre>
<blockquote>
<p><code>pages/_error.js</code>은 생산에만 사용됩니다. 개발에서 오류가 발생했는지 알고 통화 스택과 오류를 얻을 수 있습니다.</p>
</blockquote>
<h3 id="reusing-the-built-in-error-page">내장 오류 페이지를 재사용</h3>
<p>내장 오류 페이지를 렌더링하려면 <code>Error</code> 컴포넌트를 가져올 수 있습니다.</p>
<pre data-lang="jsx"><code>import Error from 'next/error'

export async function getServerSideProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const errorCode = res.ok ? false : res.status
  const json = await res.json()

  return {
    props: { errorCode, stars: json.stargazers_count },
  }
}

export default function Page({ errorCode, stars }) {
  if (errorCode) {
    return &lt;Error statusCode={errorCode} /&gt;
  }

  return &lt;div&gt;Next stars: {stars}&lt;/div&gt;
}</code></pre>
<p><code>Error</code> 컴포넌트는 <code>title</code>를 <code>statusCode</code>과 함께 텍스트 메시지를 전달하려는 경우 속성으로 가져갑니다.</p>
<p><code>Error</code> 컴포넌트를 사용자 정의하면 대신 그 것을 가져올 수 있습니다. <code>next/error</code>는 Next.js에 의해 사용되는 기본 컴포넌트를 내보내기합니다.</p>
<h3 id="caveats">동굴</h3>
<ul>
<li><code>Error</code>은 현재 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 또는 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>와 같은 Next.js Data Fetching 메소드를 지원하지 않습니다. <a href="#/docs/pages/building-your-application/data-fetching">↗ Data Fetching methods</a></li>
<li><code>_error</code>은 <code>_app</code>와 같은 예약된 경로명입니다. <code>_error</code>은 오류 페이지의 사용자 정의 레이아웃과 동작을 정의하는 데 사용됩니다. <code>/_error</code>는 404을 렌더링할 때 직접 접속하거나 사용자 정의 서버에서 렌더링 할 때. <a href="#/docs/pages/building-your-application/routing">↗ routing</a> <a href="#/docs/pages/guides/custom-server">↗ custom server</a></li>
</ul>
`,
  en: `<h2 id="404-page">404 Page</h2>
<p>A 404 page may be accessed very often. Server-rendering an error page for every visit increases the load of the Next.js server. This can result in increased costs and slow experiences.</p>
<p>To avoid the above pitfalls, Next.js provides a static 404 page by default without having to add any additional files.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The default 404 and 500 pages follow the operating system's color scheme via <code>prefers-color-scheme</code> and do not read an app-level theme. Because <code>pages/404.js</code> and <code>pages/500.js</code> render inside your custom <code>App</code>, providing your own files lets your global styles and theme apply.</p>
</blockquote>
<h3 id="customizing-the-404-page">Customizing The 404 Page</h3>
<p>To create a custom 404 page you can create a <code>pages/404.js</code> file. This file is statically generated at build time.</p>
<pre data-lang='jsx title="pages/404.js"'><code>export default function Custom404() {
  return &lt;h1&gt;404 - Page Not Found&lt;/h1&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can use <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> inside this page if you need to fetch data at build time.</p>
</blockquote>
<h2 id="500-page">500 Page</h2>
<p>Server-rendering an error page for every visit adds complexity to responding to errors. To help users get responses to errors as fast as possible, Next.js provides a static 500 page by default without having to add any additional files.</p>
<h3 id="customizing-the-500-page">Customizing The 500 Page</h3>
<p>To customize the 500 page you can create a <code>pages/500.js</code> file. This file is statically generated at build time.</p>
<pre data-lang='jsx title="pages/500.js"'><code>export default function Custom500() {
  return &lt;h1&gt;500 - Server-side error occurred&lt;/h1&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can use <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> inside this page if you need to fetch data at build time.</p>
</blockquote>
<h3 id="more-advanced-error-page-customizing">More Advanced Error Page Customizing</h3>
<p>500 errors are handled both client-side and server-side by the <code>Error</code> component. If you wish to override it, define the file <code>pages/_error.js</code> and add the following code:</p>
<pre data-lang="jsx"><code>function Error({ statusCode }) {
  return (
    &lt;p&gt;
      {statusCode
        ? \`An error \${statusCode} occurred on server\`
        : 'An error occurred on client'}
    &lt;/p&gt;
  )
}

Error.getInitialProps = ({ res, err }) =&gt; {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return { statusCode }
}

export default Error</code></pre>
<blockquote>
<p><code>pages/_error.js</code> is only used in production. In development you’ll get an error with the call stack to know where the error originated from.</p>
</blockquote>
<h3 id="reusing-the-built-in-error-page">Reusing the built-in error page</h3>
<p>If you want to render the built-in error page you can by importing the <code>Error</code> component:</p>
<pre data-lang="jsx"><code>import Error from 'next/error'

export async function getServerSideProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const errorCode = res.ok ? false : res.status
  const json = await res.json()

  return {
    props: { errorCode, stars: json.stargazers_count },
  }
}

export default function Page({ errorCode, stars }) {
  if (errorCode) {
    return &lt;Error statusCode={errorCode} /&gt;
  }

  return &lt;div&gt;Next stars: {stars}&lt;/div&gt;
}</code></pre>
<p>The <code>Error</code> component also takes <code>title</code> as a property if you want to pass in a text message along with a <code>statusCode</code>.</p>
<p>If you have a custom <code>Error</code> component be sure to import that one instead. <code>next/error</code> exports the default component used by Next.js.</p>
<h3 id="caveats">Caveats</h3>
<ul>
<li><code>Error</code> does not currently support Next.js <a href="#/docs/pages/building-your-application/data-fetching">Data Fetching methods</a> like <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> or <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>.</li>
<li><code>_error</code>, like <code>_app</code>, is a reserved pathname. <code>_error</code> is used to define the customized layouts and behaviors of the error pages. <code>/_error</code> will render 404 when accessed directly via <a href="#/docs/pages/building-your-application/routing">routing</a> or rendering in a <a href="#/docs/pages/guides/custom-server">custom server</a>.</li>
</ul>
`
})
