registerDocument("/docs/pages/building-your-application/routing/custom-document", {
  ko: `<p>사용자 정의 <code>Document</code>은 <code>&lt;html&gt;</code> 및 <code>&lt;body&gt;</code> 태그를 업데이트하여 페이지를 렌더링 할 수 있습니다. <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">↗ Page</a></p>
<p>기본 <code>Document</code>을 무시하려면 아래 그림과 같이 <code>pages/_document</code> 파일을 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html lang="en"&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_document.jsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html lang="en"&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>_document</code>은 서버에서만 렌더링되므로 <code>onClick</code> 같은 이벤트 핸들러는 이 파일에서 사용할 수 없습니다.</li>
<li><code>&lt;Html&gt;</code>, <code>&lt;Head /&gt;</code>, <code>&lt;Main /&gt;</code> 및 <code>&lt;NextScript /&gt;</code>는 페이지에 제대로 렌더링해야 합니다.</li>
</ul>
</blockquote>
<h2 id="caveats">동굴</h2>
<ul>
<li><code>_document</code>에서 사용되는 <code>&lt;Head /&gt;</code> 컴포넌트는 <a href="#/docs/pages/api-reference/components/head">next/head</a>과 동일하지 않습니다. <code>&lt;Head /&gt;</code> 컴포넌트은 모든 페이지에 공통되는 <code>&lt;head&gt;</code> 코드에만 사용되어야 합니다. <code>&lt;title&gt;</code> 태그와 같은 다른 모든 경우, 우리는 귀하의 페이지 또는 컴포넌트에 <a href="#/docs/pages/api-reference/components/head">next/head</a>을 사용하는 것이 좋습니다.</li>
<li><code>&lt;Main /&gt;</code> 이외의 React 컴포넌트는 브라우저에서 초기화되지 않습니다. <code>styled-jsx</code>와 같은 응용 논리를 추가하지 마십시오. 모든 페이지에 공유 된 컴포넌트를 필요로한다면 (메뉴 또는 도구 모음과 같은), 대신 <a href="#/docs/pages/building-your-application/routing/pages-and-layouts#layout-pattern">레이아웃</a>을 읽으십시오.</li>
<li><code>Document</code>은 현재 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 또는 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>와 같은 Next.js Data Fetching 메소드를 지원하지 않습니다. <a href="#/docs/pages/building-your-application/data-fetching">↗ Data Fetching methods</a></li>
</ul>
<h2 id="customizing-renderpage"><code>renderPage</code> 맞춤화</h2>
<p><code>renderPage</code>을 사용자 정의하는 것은 고급이며 CSS-in-JS와 같은 라이브러리에만 필요합니다. 서버 측 렌더링을 지원할 수 있습니다. 이것은 <code>styled-jsx</code> 지원 내장에 필요하지 않습니다.</p>
<p>이 패턴을 사용하지 않는 것이 좋습니다. 대신, 페이지를 쉽게 읽을 수 있도록 App Router를 통합 고려하여 페이지를 배치하고 레이아웃을 쉽게 읽을 수 있습니다. <a href="#/docs/app/guides/migrating/app-router-migration">↗ incrementally adopting</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import Document, {
  Html,
  Head,
  Main,
  NextScript,
  DocumentContext,
  DocumentInitialProps,
} from 'next/document'

class MyDocument extends Document {
  static async getInitialProps(
    ctx: DocumentContext
  ): Promise&lt;DocumentInitialProps&gt; {
    const originalRenderPage = ctx.renderPage

    // Run the React rendering logic synchronously
    ctx.renderPage = () =&gt;
      originalRenderPage({
        // Useful for wrapping the whole react tree
        enhanceApp: (App) =&gt; App,
        // Useful for wrapping in a per-page basis
        enhanceComponent: (Component) =&gt; Component,
      })

    // Run the parent \`getInitialProps\`, it now includes the custom \`renderPage\`
    const initialProps = await Document.getInitialProps(ctx)

    return initialProps
  }

  render() {
    return (
      &lt;Html lang="en"&gt;
        &lt;Head /&gt;
        &lt;body&gt;
          &lt;Main /&gt;
          &lt;NextScript /&gt;
        &lt;/body&gt;
      &lt;/Html&gt;
    )
  }
}

export default MyDocument</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_document.jsx"'><code>import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const originalRenderPage = ctx.renderPage

    // Run the React rendering logic synchronously
    ctx.renderPage = () =&gt;
      originalRenderPage({
        // Useful for wrapping the whole react tree
        enhanceApp: (App) =&gt; App,
        // Useful for wrapping in a per-page basis
        enhanceComponent: (Component) =&gt; Component,
      })

    // Run the parent \`getInitialProps\`, it now includes the custom \`renderPage\`
    const initialProps = await Document.getInitialProps(ctx)

    return initialProps
  }

  render() {
    return (
      &lt;Html lang="en"&gt;
        &lt;Head /&gt;
        &lt;body&gt;
          &lt;Main /&gt;
          &lt;NextScript /&gt;
        &lt;/body&gt;
      &lt;/Html&gt;
    )
  }
}

export default MyDocument</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>getInitialProps</code> in <code>_document</code>는 클라이언트 측 전환 중에 호출되지 않습니다.</li>
<li><code>_document</code>의 <code>ctx</code> 객체는 <a href="#/docs/pages/api-reference/functions/get-initial-props#context-object">getInitialProps</a>에서 수신된 것으로 <code>renderPage</code>의 추가가 됩니다.</li>
</ul>
</blockquote>
`,
  en: `<p>A custom <code>Document</code> can update the <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags used to render a <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">Page</a>.</p>
<p>To override the default <code>Document</code>, create the file <code>pages/_document</code> as shown below:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html lang="en"&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_document.jsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html lang="en"&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>_document</code> is only rendered on the server, so event handlers like <code>onClick</code> cannot be used in this file.</li>
<li><code>&lt;Html&gt;</code>, <code>&lt;Head /&gt;</code>, <code>&lt;Main /&gt;</code> and <code>&lt;NextScript /&gt;</code> are required for the page to be properly rendered.</li>
</ul>
</blockquote>
<h2 id="caveats">Caveats</h2>
<ul>
<li>The <code>&lt;Head /&gt;</code> component used in <code>_document</code> is not the same as <a href="#/docs/pages/api-reference/components/head"><code>next/head</code></a>. The <code>&lt;Head /&gt;</code> component used here should only be used for any <code>&lt;head&gt;</code> code that is common for all pages. For all other cases, such as <code>&lt;title&gt;</code> tags, we recommend using <a href="#/docs/pages/api-reference/components/head"><code>next/head</code></a> in your pages or components.</li>
<li>React components outside of <code>&lt;Main /&gt;</code> will not be initialized by the browser. Do <em>not</em> add application logic here or custom CSS (like <code>styled-jsx</code>). If you need shared components in all your pages (like a menu or a toolbar), read <a href="#/docs/pages/building-your-application/routing/pages-and-layouts#layout-pattern">Layouts</a> instead.</li>
<li><code>Document</code> currently does not support Next.js <a href="#/docs/pages/building-your-application/data-fetching">Data Fetching methods</a> like <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> or <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>.</li>
</ul>
<h2 id="customizing-renderpage">Customizing <code>renderPage</code></h2>
<p>Customizing <code>renderPage</code> is advanced and only needed for libraries like CSS-in-JS to support server-side rendering. This is not needed for built-in <code>styled-jsx</code> support.</p>
<p><strong>We do not recommend using this pattern.</strong> Instead, consider <a href="#/docs/app/guides/migrating/app-router-migration">incrementally adopting</a> the App Router, which allows you to more easily fetch data for pages and layouts.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import Document, {
  Html,
  Head,
  Main,
  NextScript,
  DocumentContext,
  DocumentInitialProps,
} from 'next/document'

class MyDocument extends Document {
  static async getInitialProps(
    ctx: DocumentContext
  ): Promise&lt;DocumentInitialProps&gt; {
    const originalRenderPage = ctx.renderPage

    // Run the React rendering logic synchronously
    ctx.renderPage = () =&gt;
      originalRenderPage({
        // Useful for wrapping the whole react tree
        enhanceApp: (App) =&gt; App,
        // Useful for wrapping in a per-page basis
        enhanceComponent: (Component) =&gt; Component,
      })

    // Run the parent \`getInitialProps\`, it now includes the custom \`renderPage\`
    const initialProps = await Document.getInitialProps(ctx)

    return initialProps
  }

  render() {
    return (
      &lt;Html lang="en"&gt;
        &lt;Head /&gt;
        &lt;body&gt;
          &lt;Main /&gt;
          &lt;NextScript /&gt;
        &lt;/body&gt;
      &lt;/Html&gt;
    )
  }
}

export default MyDocument</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_document.jsx"'><code>import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const originalRenderPage = ctx.renderPage

    // Run the React rendering logic synchronously
    ctx.renderPage = () =&gt;
      originalRenderPage({
        // Useful for wrapping the whole react tree
        enhanceApp: (App) =&gt; App,
        // Useful for wrapping in a per-page basis
        enhanceComponent: (Component) =&gt; Component,
      })

    // Run the parent \`getInitialProps\`, it now includes the custom \`renderPage\`
    const initialProps = await Document.getInitialProps(ctx)

    return initialProps
  }

  render() {
    return (
      &lt;Html lang="en"&gt;
        &lt;Head /&gt;
        &lt;body&gt;
          &lt;Main /&gt;
          &lt;NextScript /&gt;
        &lt;/body&gt;
      &lt;/Html&gt;
    )
  }
}

export default MyDocument</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>getInitialProps</code> in <code>_document</code> is not called during client-side transitions.</li>
<li>The <code>ctx</code> object for <code>_document</code> is equivalent to the one received in <a href="#/docs/pages/api-reference/functions/get-initial-props#context-object"><code>getInitialProps</code></a>, with the addition of <code>renderPage</code>.</li>
</ul>
</blockquote>
`
})
