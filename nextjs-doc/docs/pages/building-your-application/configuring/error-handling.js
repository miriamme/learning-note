registerDocument("/docs/pages/building-your-application/configuring/error-handling", {
  ko: `<p>이 문서는 개발, 서버 측 및 클라이언트 측 오류를 처리할 수 있는 방법을 설명합니다.</p>
<h2 id="handling-errors-in-development">개발의 오류 처리</h2>
<p>Next.js 애플리케이션의 개발 단계 동안 실행 시간 오류가있을 때, 당신은 오버레이를 만날 것입니다. 웹 페이지를 다루는 modal입니다. 개발 서버가 <code>pnpm dev</code>, <code>npm run dev</code>, <code>yarn dev</code>, <code>bun dev</code>를 통해 <code>next dev</code>을 사용하거나 생산에서 표시되지 않을 때만 볼 수 있습니다. 오류 수정은 자동으로 오버레이를 해소합니다.</p>
<h2 id="handling-server-errors">Server Errors _ 서버 오류 처리</h2>
<p>Next.js는 기본적으로 애플리케이션에서 발생하는 서버 측 오류를 처리하는 정적 500 페이지를 제공합니다. <code>pages/500.js</code> 파일을 생성하여 이 페이지를 사용자 정의 할 수 있습니다. <a href="#/docs/pages/building-your-application/routing/custom-error#customizing-the-500-page">↗ customize this page</a></p>
<p>애플리케이션에 500 페이지가 특정 오류를 표시하지 않습니다.</p>
<p><code>file not found</code>과 같은 특정 실행 오류를 처리하는 404 페이지를 사용할 수 있습니다. <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">↗ 404 page</a></p>
<h2 id="handling-client-errors">고객 오류 처리</h2>
<p>React <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">Error Boundaries</a>는 클라이언트의 JavaScript 오류를 처리하는 우아한 방법입니다. 충돌에서 페이지를 방지하는 외에도 사용자 정의의 낙하 컴포넌트 및 로그 오류 정보를 제공 할 수 있습니다.</p>
<p>Next.js 애플리케이션에 대한 오류 경계를 사용하려면 클래스 컴포넌트 <code>ErrorBoundary</code>을 만들고 <code>Component</code> 프로퍼티를 <code>pages/_app.js</code> 파일에 감싸야합니다. 이 컴포넌트는 다음과 같습니다.</p>
<ul>
<li>오류가 발생한 후 fallback UI 렌더링</li>
<li>Application의 상태를 재설정하는 방법을 제공합니다</li>
<li>Log 오류 정보</li>
</ul>
<p><code>React.Component</code>를 확장하여 <code>ErrorBoundary</code> 클래스 컴포넌트을 만들 수 있습니다. 예를 들어:</p>
<pre data-lang="jsx"><code>class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)

    // Define a state variable to track whether is an error or not
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI

    return { hasError: true }
  }
  componentDidCatch(error, errorInfo) {
    // You can use your own error logging service here
    console.log({ error, errorInfo })
  }
  render() {
    // Check if the error is thrown
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        &lt;div&gt;
          &lt;h2&gt;Oops, there is an error!&lt;/h2&gt;
          &lt;button
            type="button"
            onClick={() =&gt; this.setState({ hasError: false })}
          &gt;
            Try again?
          &lt;/button&gt;
        &lt;/div&gt;
      )
    }

    // Return children components in case of no error

    return this.props.children
  }
}

export default ErrorBoundary</code></pre>
<p><code>ErrorBoundary</code> 컴포넌트는 <code>hasError</code> 상태의 트랙을 유지. 이 상태 변수의 값은 불린입니다. <code>hasError</code>의 값이 <code>true</code> 인 경우 <code>ErrorBoundary</code> 컴포넌트는 낙하 UI를 렌더링합니다. 그렇지 않으면, 그것은 children 컴포넌트를 렌더링합니다.</p>
<p><code>ErrorBoundary</code> 컴포넌트를 작성한 후 <code>pages/_app.js</code> 파일에서 Next.js 애플리케이션에서 <code>Component</code> prop을 감싸기로 가져가십시오.</p>
<pre data-lang="jsx"><code>// Import the ErrorBoundary component
import ErrorBoundary from '../components/ErrorBoundary'

function MyApp({ Component, pageProps }) {
  return (
    // Wrap the Component prop with ErrorBoundary component
    &lt;ErrorBoundary&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/ErrorBoundary&gt;
  )
}

export default MyApp</code></pre>
<p>React 문서에서 <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">Error Boundaries</a>에 대해 더 알아볼 수 있습니다.</p>
<h3 id="reporting-errors">Reporting Errors</h3>
<p>클라이언트 오류를 모니터링하려면 <a href="https://github.com/vercel/next.js/tree/canary/examples/with-sentry">Sentry</a>, Bugsnag 또는 Datadog과 같은 서비스를 사용하십시오.</p>
`,
  en: `<p>This documentation explains how you can handle development, server-side, and client-side errors.</p>
<h2 id="handling-errors-in-development">Handling Errors in Development</h2>
<p>When there is a runtime error during the development phase of your Next.js application, you will encounter an <strong>overlay</strong>. It is a modal that covers the webpage. It is <strong>only</strong> visible when the development server runs using <code>next dev</code> via <code>pnpm dev</code>, <code>npm run dev</code>, <code>yarn dev</code>, or <code>bun dev</code> and will not be shown in production. Fixing the error will automatically dismiss the overlay.</p>
<h2 id="handling-server-errors">Handling Server Errors</h2>
<p>Next.js provides a static 500 page by default to handle server-side errors that occur in your application. You can also <a href="#/docs/pages/building-your-application/routing/custom-error#customizing-the-500-page">customize this page</a> by creating a <code>pages/500.js</code> file.</p>
<p>Having a 500 page in your application does not show specific errors to the app user.</p>
<p>You can also use <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">404 page</a> to handle specific runtime error like <code>file not found</code>.</p>
<h2 id="handling-client-errors">Handling Client Errors</h2>
<p>React <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">Error Boundaries</a> is a graceful way to handle a JavaScript error on the client so that the other parts of the application continue working. In addition to preventing the page from crashing, it allows you to provide a custom fallback component and even log error information.</p>
<p>To use Error Boundaries for your Next.js application, you must create a class component <code>ErrorBoundary</code> and wrap the <code>Component</code> prop in the <code>pages/_app.js</code> file. This component will be responsible to:</p>
<ul>
<li>Render a fallback UI after an error is thrown</li>
<li>Provide a way to reset the Application's state</li>
<li>Log error information</li>
</ul>
<p>You can create an <code>ErrorBoundary</code> class component by extending <code>React.Component</code>. For example:</p>
<pre data-lang="jsx"><code>class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)

    // Define a state variable to track whether is an error or not
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI

    return { hasError: true }
  }
  componentDidCatch(error, errorInfo) {
    // You can use your own error logging service here
    console.log({ error, errorInfo })
  }
  render() {
    // Check if the error is thrown
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        &lt;div&gt;
          &lt;h2&gt;Oops, there is an error!&lt;/h2&gt;
          &lt;button
            type="button"
            onClick={() =&gt; this.setState({ hasError: false })}
          &gt;
            Try again?
          &lt;/button&gt;
        &lt;/div&gt;
      )
    }

    // Return children components in case of no error

    return this.props.children
  }
}

export default ErrorBoundary</code></pre>
<p>The <code>ErrorBoundary</code> component keeps track of an <code>hasError</code> state. The value of this state variable is a boolean. When the value of <code>hasError</code> is <code>true</code>, then the <code>ErrorBoundary</code> component will render a fallback UI. Otherwise, it will render the children components.</p>
<p>After creating an <code>ErrorBoundary</code> component, import it in the <code>pages/_app.js</code> file to wrap the <code>Component</code> prop in your Next.js application.</p>
<pre data-lang="jsx"><code>// Import the ErrorBoundary component
import ErrorBoundary from '../components/ErrorBoundary'

function MyApp({ Component, pageProps }) {
  return (
    // Wrap the Component prop with ErrorBoundary component
    &lt;ErrorBoundary&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/ErrorBoundary&gt;
  )
}

export default MyApp</code></pre>
<p>You can learn more about <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">Error Boundaries</a> in React's documentation.</p>
<h3 id="reporting-errors">Reporting Errors</h3>
<p>To monitor client errors, use a service like <a href="https://github.com/vercel/next.js/tree/canary/examples/with-sentry">Sentry</a>, Bugsnag or Datadog.</p>
`
})
