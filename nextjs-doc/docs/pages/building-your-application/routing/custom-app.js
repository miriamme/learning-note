registerDocument("/docs/pages/building-your-application/routing/custom-app", {
  ko: `<p>Next.js는 <code>App</code> 컴포넌트를 사용하여 페이지를 초기화합니다. 페이지를 초기화하고 제어 할 수 있습니다.</p>
<ul>
<li>페이지 변경의 공유 레이아웃 만들기</li>
<li>추가 데이터를 페이지에 삽입</li>
<li><a href="#/docs/app/getting-started/css">글로벌 CSS 추가</a></li>
</ul>
<h2 id="usage">사용법</h2>
<p>기본 <code>App</code>을 무시하려면 아래 그림과 같이 <code>pages/_app</code> 파일을 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import type { AppProps } from 'next/app'

export default function MyApp({ Component, pageProps }: AppProps) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.jsx"'><code>export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>컴포넌트 prop은 활성 페이지이므로 경로로 이동할 때마다 컴포넌트는 새로운 페이지로 변경됩니다. 따라서 컴포넌트에 전송하는 모든 props는 페이지에 의해 수신됩니다.</p>
<p><code>pageProps</code>은 우리의 데이터 fetching 방법 중 하나에 의해 페이지에 사전 로드 된 초기 제안과 객체입니다. 그렇지 않으면 빈 객체입니다. <a href="#/docs/pages/building-your-application/data-fetching">↗ data fetching methods</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>앱이 실행되고 사용자 정의 <code>App</code>을 추가하면 개발 서버를 다시 시작할 필요가 있습니다. <code>pages/_app.js</code>가 이전에 존재하지 않았다면 만 필요합니다.</li>
<li><code>App</code>은 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 또는 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>와 같은 Next.js Data Fetching 메소드를 지원하지 않습니다. <a href="#/docs/pages/building-your-application/data-fetching">↗ Data Fetching methods</a></li>
</ul>
</blockquote>
<h2 id="getinitialprops-with-app"><code>App</code>을 사용하여 <code>getInitialProps</code></h2>
<p><a href="#/docs/pages/api-reference/functions/get-initial-props">getInitialProps</a>을 <code>App</code>에서 사용하면 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>없이 페이지에 대한 <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">자동 정적 최적화</a>가 가능합니다.</p>
<p>이 패턴을 사용하지 않는 것이 좋습니다. 대신, 페이지를 쉽게 읽을 수 있도록 App Router를 통합 고려하여 페이지를 배치하고 레이아웃을 쉽게 읽을 수 있습니다. <a href="#/docs/app/guides/migrating/app-router-migration">↗ incrementally adopting</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import App, { AppContext, AppInitialProps, AppProps } from 'next/app'

type AppOwnProps = { example: string }

export default function MyApp({
  Component,
  pageProps,
  example,
}: AppProps &amp; AppOwnProps) {
  return (
    &lt;&gt;
      &lt;p&gt;Data: {example}&lt;/p&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/&gt;
  )
}

MyApp.getInitialProps = async (
  context: AppContext
): Promise&lt;AppOwnProps &amp; AppInitialProps&gt; =&gt; {
  const ctx = await App.getInitialProps(context)

  return { ...ctx, example: 'data' }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.jsx"'><code>import App from 'next/app'

export default function MyApp({ Component, pageProps, example }) {
  return (
    &lt;&gt;
      &lt;p&gt;Data: {example}&lt;/p&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/&gt;
  )
}

MyApp.getInitialProps = async (context) =&gt; {
  const ctx = await App.getInitialProps(context)

  return { ...ctx, example: 'data' }
}</code></pre>
`,
  en: `<p>Next.js uses the <code>App</code> component to initialize pages. You can override it and control the page initialization and:</p>
<ul>
<li>Create a shared layout between page changes</li>
<li>Inject additional data into pages</li>
<li><a href="#/docs/app/getting-started/css">Add global CSS</a></li>
</ul>
<h2 id="usage">Usage</h2>
<p>To override the default <code>App</code>, create the file <code>pages/_app</code> as shown below:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import type { AppProps } from 'next/app'

export default function MyApp({ Component, pageProps }: AppProps) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.jsx"'><code>export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p>The <code>Component</code> prop is the active <code>page</code>, so whenever you navigate between routes, <code>Component</code> will change to the new <code>page</code>. Therefore, any props you send to <code>Component</code> will be received by the <code>page</code>.</p>
<p><code>pageProps</code> is an object with the initial props that were preloaded for your page by one of our <a href="#/docs/pages/building-your-application/data-fetching">data fetching methods</a>, otherwise it's an empty object.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If your app is running and you added a custom <code>App</code>, you'll need to restart the development server. Only required if <code>pages/_app.js</code> didn't exist before.</li>
<li><code>App</code> does not support Next.js <a href="#/docs/pages/building-your-application/data-fetching">Data Fetching methods</a> like <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> or <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>.</li>
</ul>
</blockquote>
<h2 id="getinitialprops-with-app"><code>getInitialProps</code> with <code>App</code></h2>
<p>Using <a href="#/docs/pages/api-reference/functions/get-initial-props"><code>getInitialProps</code></a> in <code>App</code> will disable <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">Automatic Static Optimization</a> for pages without <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a>.</p>
<p><strong>We do not recommend using this pattern.</strong> Instead, consider <a href="#/docs/app/guides/migrating/app-router-migration">incrementally adopting</a> the App Router, which allows you to more easily fetch data for pages and layouts.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import App, { AppContext, AppInitialProps, AppProps } from 'next/app'

type AppOwnProps = { example: string }

export default function MyApp({
  Component,
  pageProps,
  example,
}: AppProps &amp; AppOwnProps) {
  return (
    &lt;&gt;
      &lt;p&gt;Data: {example}&lt;/p&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/&gt;
  )
}

MyApp.getInitialProps = async (
  context: AppContext
): Promise&lt;AppOwnProps &amp; AppInitialProps&gt; =&gt; {
  const ctx = await App.getInitialProps(context)

  return { ...ctx, example: 'data' }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.jsx"'><code>import App from 'next/app'

export default function MyApp({ Component, pageProps, example }) {
  return (
    &lt;&gt;
      &lt;p&gt;Data: {example}&lt;/p&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/&gt;
  )
}

MyApp.getInitialProps = async (context) =&gt; {
  const ctx = await App.getInitialProps(context)

  return { ...ctx, example: 'data' }
}</code></pre>
`
})
