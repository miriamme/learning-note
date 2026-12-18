registerDocument("/docs/pages/api-reference/functions/use-router", {
  ko: `<p>앱의 모든 기능 컴포넌트 내부 <code>router</code> 개체에 액세스하려면 <code>useRouter</code> Hook을 사용할 수 있으며 다음 예를 살펴보십시오. <a href="#/docs/pages/api-reference/functions/use-router#router-object">↗ 라우터 객체</a></p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

function ActiveLink({ children, href }) {
  const router = useRouter()
  const style = {
    marginRight: 10,
    color: router.asPath === href ? 'red' : 'black',
  }

  const handleClick = (e) =&gt; {
    e.preventDefault()
    router.push(href)
  }

  return (
    &lt;a href={href} onClick={handleClick} style={style}&gt;
      {children}
    &lt;/a&gt;
  )
}

export default ActiveLink</code></pre>
<blockquote>
<p><code>useRouter</code>은 <a href="https://react.dev/learn#using-hooks">React Hook</a>이며, 클래스와 함께 사용할 수 없습니다. 함수 컴포넌트에서 클래스를 감싸거나, 사용 할 수 있습니다. <a href="#/docs/pages/api-reference/functions/use-router#withrouter">↗ withRouter</a></p>
</blockquote>
<h2 id="router-object"><code>router</code> 객체</h2>
<p>다음은 <a href="#/docs/pages/api-reference/functions/use-router#top">useRouter</a> 및 <a href="#/docs/pages/api-reference/functions/use-router#withrouter">withRouter</a> 모두에 의해 반환된 <code>router</code> 객체의 정의입니다.</p>
<ul>
<li><code>pathname</code>: <code>String</code> - <code>/pages</code> 이후 제공되는 현재 경로 파일 경로. 따라서 <code>basePath</code>, <code>locale</code> 및 트레일 슬래시 (<code>trailingSlash: true</code>)는 포함되지 않습니다.</li>
<li><code>query</code>: <code>Object</code> - <code>query</code> 문자열은 동적 경로 매개 변수를 포함하여 객체로 파싱됩니다. 페이지가 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">Server-side Rendering</a>을 사용하지 않는 경우 미리 렌더링하는 동안 빈 객체가 될 것입니다. <code>{}</code>에 기본값 <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic route</a></li>
<li><code>asPath</code>: <code>String</code> - 검색 params를 포함한 브라우저에서 보이는 경로와 <code>trailingSlash</code> 구성을 존중. <code>basePath</code> 및 <code>locale</code> 포함되지 않습니다.</li>
<li><code>isFallback</code>: <code>boolean</code> - 현재 페이지가 fallback 모드에 있는지 여부. <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">↗ fallback mode</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a>: <code>String</code> - 활성 <code>basePath</code> ( 활성화된 경우).</li>
<li><code>locale</code>: <code>String</code> - 활성 <code>locale</code> ( 활성화된 경우).</li>
<li><code>locales</code>: <code>String[]</code> - 모든 지원 <code>locales</code> ( 활성화되는 경우에).</li>
<li><code>defaultLocale</code>: <code>String</code> - 현재 기본 로컬( 활성화된 경우).</li>
<li><code>domainLocales</code>: <code>Array&lt;{domain, defaultLocale, locales}&gt;</code> - 모든 구성된 도메인 로컬.</li>
<li><code>isReady</code>: <code>boolean</code> - 라우터 필드가 업데이트된 클라이언트 측과 사용 준비 여부. <code>useEffect</code> 방법의 내부에서만 사용되며, 서버에서 상태 렌더링을 위해 사용하지 않습니다. docs 관련 페이지를 참조해 주세요. <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">↗ automatically statically optimized pages</a></li>
<li><code>isPreview</code>: <code>boolean</code> - 애플리케이션이 현재 미리보기 모드에서 있는지 여부. <a href="#/docs/pages/guides/preview-mode">↗ preview mode</a></li>
</ul>
<blockquote>
<p><code>asPath</code> 필드를 사용하여 서버 측 렌더링 또는 자동 정적 최적화를 사용하여 렌더링 된 경우 클라이언트와 서버간에 잡기로 이어질 수 있습니다. <code>isReady</code> 필드가 <code>true</code>일 때까지 <code>asPath</code>를 사용하지 마십시오. <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">↗ automatic static optimization</a></p>
</blockquote>
<p>다음 방법은 <code>router</code> 내부에 포함되어 있습니다.</p>
<h3 id="routerpush">router.push</h3>
<p>클라이언트 측 전환을 처리, 이 방법은 <a href="#/docs/pages/api-reference/components/link">next/link</a>이 충분하지 않은 경우 유용합니다.</p>
<pre data-lang="js"><code>router.push(url, as, options)</code></pre>
<ul>
<li><code>url</code>: <code>UrlObject | String</code> - <code>UrlObject</code> 속성에 대한 Node.js URL 모듈 문서를 찾아볼 수 있는 URL입니다. <a href="https://nodejs.org/api/url.html#legacy-urlobject">↗ Node.js URL module documentation</a></li>
<li><code>as</code>: <code>UrlObject | String</code> - 브라우저 URL 바에 표시 될 경로에 대한 옵션 장식기. Next.js 9.5.3 이전에는 동적 경로에 사용됩니다.</li>
<li><code>options</code> - 다음 구성 <code>options</code>과 옵션 객체:<ul>
<li><code>scroll</code> - 선택 불린, 탐색 후 페이지 상단으로 스크롤 제어. <code>true</code>로 기본값</li>
<li><a href="#/docs/pages/building-your-application/routing/linking-and-navigating#shallow-routing">shallow</a>: <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>, <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a> 또는 <a href="#/docs/pages/api-reference/functions/get-initial-props">getInitialProps</a>를 다시 실행하지 않고 현재 페이지의 경로를 업데이트합니다. <code>false</code>에 기본값</li>
<li><code>locale</code> - 선택 문자열, 새로운 페이지의 <code>locale</code>를 나타냅니다</li>
</ul>
</li>
</ul>
<blockquote>
<p>외부 URL에 <code>router.push</code>을 사용하지 않아도 됩니다. <a href="https://developer.mozilla.org/docs/Web/API/Window/location">window.location</a>은 그 경우 더 잘 적응됩니다.</p>
</blockquote>
<p><code>pages/about.js</code>로 이동하면 사전 정의된 경로가 있습니다.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/about')}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p><code>pages/post/[pid].js</code> 탐색, 동적 경로는:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/post/abc')}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p><code>pages/login.js</code>로 사용자를 Redirecting, 인증 뒤에 페이지에 유용합니다: <a href="#/docs/pages/guides/authentication">↗ authentication</a></p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Here you would fetch and return the user
const useUser = () =&gt; ({ user: null, loading: false })

export default function Page() {
  const { user, loading } = useUser()
  const router = useRouter()

  useEffect(() =&gt; {
    if (!(user || loading)) {
      router.push('/login')
    }
  }, [user, loading])

  return &lt;p&gt;Redirecting...&lt;/p&gt;
}</code></pre>
<h4 id="resetting-state-after-navigation">탐색 후 재설정 상태</h4>
<p>Next.js에서 동일한 페이지로 나타낼 때 페이지의 상태는 부모 컴포넌트가 변경되지 않는 한 React로 기본적으로 재설정되지 않습니다.</p>
<pre data-lang='jsx title="pages/[slug].js"'><code>import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Page(props) {
  const router = useRouter()
  const [count, setCount] = useState(0)
  return (
    &lt;div&gt;
      &lt;h1&gt;Page: {router.query.slug}&lt;/h1&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Increase count&lt;/button&gt;
      &lt;Link href="/one"&gt;one&lt;/Link&gt; &lt;Link href="/two"&gt;two&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>위 예에서 <code>/one</code>과 <code>/two</code> 사이의 탐색는 카운트를 재설정하지 않습니다. <code>useState</code>는 최고 수준의 React 컴포넌트 인 <code>Page</code>가 동일하기 때문에 렌더링 사이에 유지됩니다.</p>
<p>이 행동을 원하지 않으면 두 가지 옵션이 있습니다.</p>
<ul>
<li><p>수동으로 각 국가가 <code>useEffect</code>을 사용하여 업데이트됩니다. 위의 예에서 다음과 같은 것을 볼 수 있습니다.</p>
<pre data-lang="jsx"><code>useEffect(() =&gt; {
  setCount(0)
}, [router.query.slug])</code></pre>
</li>
<li><p>React <code>key</code>을 사용하여 React를 React로 사용하여 컴포넌트를 다시 작성합니다. 이 작업을 수행하려면 사용자 지정 앱을 사용할 수 있습니다. <a href="https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key">↗ tell React to remount the component</a></p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useRouter } from 'next/router'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()
  return &lt;Component key={router.asPath} {...pageProps} /&gt;
}</code></pre>
</li>
</ul>
<h4 id="with-url-object">URL 객체와</h4>
<p><a href="#/docs/pages/api-reference/components/link#passing-a-url-object">next/link</a>에 사용할 수 있는 동일한 방법으로 URL 객체를 사용할 수 있습니다. <code>url</code> 및 <code>as</code> 매개 변수 모두에 대한 작동:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function ReadMore({ post }) {
  const router = useRouter()

  return (
    &lt;button
      type="button"
      onClick={() =&gt; {
        router.push({
          pathname: '/post/[pid]',
          query: { pid: post.id },
        })
      }}
    &gt;
      Click here to read more
    &lt;/button&gt;
  )
}</code></pre>
<p><code>pathname</code>을 오른 경우, 쿼리는 현재 페이지의 경로 (<code>pathname</code>)보다 브라우저 (<a href="#/docs/pages/api-reference/functions/use-router#router-object">asPath</a>)에서 보이는 URL에 적용됩니다. 이 페이지를 <a href="#/docs/pages/api-reference/config/next-config-js/rewrites">다시 작성</a>합니다: 을 다시 작성하여 제공된 페이지에, 쿼리 전용 탐색은 URL을 다시 작성 대상을 밝혀 대신 요청한 방문자를 보존합니다.</p>
<p><code>as</code> 매개 변수로 URL을 직접 마칠 때 두 값도 다릅니다. <code>pathname</code>를 예로 전달하면 쿼리가 마스킹 URL에 적용되며 다른 페이지로 해결할 수 있습니다.</p>
<pre data-lang="jsx"><code>// On the \`/\` page, with the URL masked as \`/p/1\`
router.push({ pathname: '/', query: { photoId: 2 } }, '/p/2', { shallow: true })</code></pre>
<h3 id="routerreplace">router.replace</h3>
<p><a href="#/docs/pages/api-reference/components/link">next/link</a>의 <code>replace</code> prop과 마찬가지로 <code>router.replace</code>는 <code>history</code> stack에 새로운 URL 항목을 추가하는 것을 방지합니다.</p>
<pre data-lang="js"><code>router.replace(url, as, options)</code></pre>
<ul>
<li><code>router.replace</code>의 API는 <a href="#/docs/pages/api-reference/functions/use-router#routerpush">router.push</a>의 API와 동일합니다.</li>
</ul>
<p>다음 예제를 살펴보십시오.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.replace('/home')}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="routerprefetch">router.prefetch</h3>
<p>빠른 클라이언트 측 전환을위한 Prefetch 페이지. 이 방법은 <a href="#/docs/pages/api-reference/components/link">next/link</a>없이 탐색을위한 유일한 유용합니다. <code>next/link</code>은 사전 표시 페이지의 관리가 자동으로 걸립니다.</p>
<blockquote>
<p>이것은 생산 단지 기능입니다. Next.js는 개발에서 페이지를 미리 읽지 않습니다.</p>
</blockquote>
<pre data-lang="js"><code>router.prefetch(url, as, options)</code></pre>
<ul>
<li><code>url</code> - 명시된 경로(예: <code>/dashboard</code>) 및 동적 경로(예: <code>/product/[id]</code>)를 포함한 사전표시 URL</li>
<li><code>as</code> - <code>url</code>에 대한 옵션 장식. Next.js 9.5.3 이전에는 동적 경로를 prefetch하는 데 사용되었습니다.</li>
<li><code>options</code> - 다음과 같은 허용 필드가있는 옵션 객체 :<ul>
<li><code>locale</code> - 활성 1에서 다른 <code>locale</code>을 제공 할 수 있습니다. <code>false</code> 인 경우 <code>url</code>는 활성 <code>locale</code>이 사용되지 않는 <code>locale</code>을 포함해야 합니다.</li>
</ul>
</li>
</ul>
<p>로그인 페이지를 가지고 있다고 말하자 로그인 후, 사용자를 대시보드로 리디렉션합니다. 그 경우, 우리는 대시보드를 미리 준비하여 더 빠른 전환을 만들 수 있습니다. 다음 예에서:</p>
<pre data-lang="jsx"><code>import { useCallback, useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Login() {
  const router = useRouter()
  const handleSubmit = useCallback((e) =&gt; {
    e.preventDefault()

    fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        /* Form data */
      }),
    }).then((res) =&gt; {
      // Do a fast client-side transition to the already prefetched dashboard page
      if (res.ok) router.push('/dashboard')
    })
  }, [])

  useEffect(() =&gt; {
    // Prefetch the dashboard page
    router.prefetch('/dashboard')
  }, [router])

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      {/* Form fields */}
      &lt;button type="submit"&gt;Login&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h3 id="routerbeforepopstate">router.beforePopState</h3>
<p>일부 경우 (예를 들어, <a href="#/docs/pages/guides/custom-server">Custom Server</a>를 사용하는 경우), 당신은 <a href="https://developer.mozilla.org/docs/Web/API/Window/popstate_event">popstate</a>를 듣고 라우터가 작동하기 전에 뭔가를 할 수 있습니다.</p>
<pre data-lang="js"><code>router.beforePopState(cb)</code></pre>
<ul>
<li><code>cb</code> - 들어오는 <code>popstate</code> 이벤트에 실행하는 기능. 기능은 다음과 같은 props를 가진 객체로 이벤트의 상태를받습니다.<ul>
<li><code>url</code>: <code>String</code> - 새로운 국가를위한 경로. 이것은 일반적으로 <code>page</code>의 이름입니다</li>
<li><code>as</code>: <code>String</code> - 브라우저에서 표시될 URL</li>
<li><code>options</code>: <code>Object</code> - 추가 <code>options</code> 라우터에 의해 전송 <a href="#/docs/pages/api-reference/functions/use-router#routerpush">↗ router.push</a></li>
</ul>
</li>
</ul>
<p><code>cb</code>가 <code>false</code>를 반환하면 Next.js 라우터는 <code>popstate</code>를 처리하지 않으며 그 경우 처리 할 책임이 있습니다. 파일 시스템 라우팅을 비활성화하십시오. <a href="#/docs/pages/guides/custom-server#disabling-file-system-routing">↗ 파일 시스템 라우팅 해제</a></p>
<p>요청을 조작하기 위해 <code>beforePopState</code>을 사용할 수 있거나 다음 예에서 SSR 새로 고침을 강제 할 수 있습니다.</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  useEffect(() =&gt; {
    router.beforePopState(({ url, as, options }) =&gt; {
      // I only want to allow these two routes!
      if (as !== '/' &amp;&amp; as !== '/other') {
        // Have SSR render bad routes as a 404.
        window.location.href = as
        return false
      }

      return true
    })
  }, [router])

  return &lt;p&gt;Welcome to the page&lt;/p&gt;
}</code></pre>
<h3 id="routerback">router.back</h3>
<p>역사상 다시 이동. 브라우저의 백 버튼을 클릭하고 동등. 그것은 <code>window.history.back()</code>을 실행한다.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.back()}&gt;
      Click here to go back
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="routerreload">router.reload</h3>
<p>현재 URL을 다시로드합니다. 브라우저의 새로 고침 버튼을 클릭하여 해당합니다. <code>window.location.reload()</code>을 실행합니다.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.reload()}&gt;
      Click here to reload
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="routerevents">router.events</h3>
<p>Next.js Router 내부의 다른 이벤트들을 듣게 됩니다. 여기에 지원된 이벤트 목록입니다:</p>
<ul>
<li><code>routeChangeStart(url, { shallow })</code> - 경로가 변경 될 때 화재</li>
<li><code>routeChangeComplete(url, { shallow })</code> - 경로가 완전히 변경 될 때 화재</li>
<li><code>routeChangeError(err, url, { shallow })</code> - 경로 변경 시 오류가 발생하거나, 루트로드가 취소될 때 화재<ul>
<li><code>err.cancelled</code> - 탐색이 취소 된 경우 표시</li>
</ul>
</li>
<li><code>beforeHistoryChange(url, { shallow })</code> - 브라우저의 역사를 변경하기 전에 화재</li>
<li><code>hashChangeStart(url, { shallow })</code> - 해시가 변경 될 때 불이 켜지 만 페이지가 아닙니다.</li>
<li><code>hashChangeComplete(url, { shallow })</code> - 해시가 변경 될 때 불이 켜져 있지만 페이지가 아닙니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>url</code>은 <a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a>를 포함한 브라우저에서 표시된 URL입니다.</p>
</blockquote>
<p>예를 들어, 라우터 이벤트 <code>routeChangeStart</code>을 듣고, <code>pages/_app.js</code>를 열고 이벤트에 가입하십시오.</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() =&gt; {
    const handleRouteChange = (url, { shallow }) =&gt; {
      console.log(
        \`App is changing to \${url} \${
          shallow ? 'with' : 'without'
        } shallow routing\`
      )
    }

    router.events.on('routeChangeStart', handleRouteChange)

    // If the component is unmounted, unsubscribe
    // from the event with the \`off\` method:
    return () =&gt; {
      router.events.off('routeChangeStart', handleRouteChange)
    }
  }, [router])

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<blockquote>
<p>이 예제의 <a href="#/docs/pages/building-your-application/routing/custom-app">Custom App</a> (<code>pages/_app.js</code>)를 사용하여 페이지 탐색에 해제되지 않기 때문에 이벤트에 가입 할 수 있지만 애플리케이션에 어떤 컴포넌트에서 라우터 이벤트에 가입 할 수 있습니다.</p>
</blockquote>
<p>라우터 이벤트는 컴포넌트 마운트 (<a href="https://react.dev/reference/react/useEffect">useEffect</a> 또는 <a href="https://react.dev/reference/react/Component#componentdidmount">componentDidMount</a> / ComponentsWillUnmount) 또는 이벤트가 발생했을 때 반드시 등록해야 합니다. <a href="https://react.dev/reference/react/Component#componentwillunmount">↗ componentWillUnmount</a></p>
<p>경로로드가 <code>cancelled</code> (예를 들어, 두 개의 링크가 빠르게 연속)를 클릭하면 <code>routeChangeError</code>이 불을 것입니다. 그리고 <code>err</code>가 <code>true</code>로 설정 한 <code>cancelled</code> 속성을 다음 예로 포함 할 것입니다.</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() =&gt; {
    const handleRouteChangeError = (err, url) =&gt; {
      if (err.cancelled) {
        console.log(\`Route to \${url} was cancelled!\`)
      }
    }

    router.events.on('routeChangeError', handleRouteChangeError)

    // If the component is unmounted, unsubscribe
    // from the event with the \`off\` method:
    return () =&gt; {
      router.events.off('routeChangeError', handleRouteChangeError)
    }
  }, [router])

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h2 id="the-nextcompatrouter-export"><code>next/compat/router</code> 내보내기</h2>
<p><code>useRouter</code> 후크는 <code>app</code>와 <code>pages</code> 디렉터리 모두에서 사용할 수 있습니다.</p>
<p><code>pages</code> 라우터가 장착되지 않을 때 오류를 발생하지 않는 <code>next/router</code>과는 다릅니다. 대신 <code>NextRouter | null</code>의 반환 유형이 있습니다. 개발자가 <code>app</code> 라우터로 전환하여 <code>app</code> 및 <code>pages</code> 모두에서 실행할 수 있도록 컴포넌트를 변환할 수 있습니다.</p>
<p>이전에 본 성분은 다음과 같습니다.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'
const MyComponent = () =&gt; {
  const { isReady, query } = useRouter()
  // ...
}</code></pre>
<p><code>null</code>이 분해될 수 없는 <code>next/compat/router</code>에 변환될 때 오류가 발생될 수 있습니다. 대신, 개발자는 새로운 걸이의 이점을 가지고 갈 수 있을 것입니다:</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/compat/router'
import { useSearchParams } from 'next/navigation'
const MyComponent = () =&gt; {
  const router = useRouter() // may be null or a NextRouter instance
  const searchParams = useSearchParams()
  useEffect(() =&gt; {
    if (router &amp;&amp; !router.isReady) {
      return
    }
    // In \`app/\`, searchParams will be ready immediately with the values, in
    // \`pages/\` it will be available after the router is ready.
    const search = searchParams.get('search')
    // ...
  }, [router, searchParams])
  // ...
}</code></pre>
<p>이 컴포넌트는 이제 <code>pages</code>과 <code>app</code> 디렉터리 모두에서 작동합니다. 컴포넌트가 <code>pages</code>에서 더 이상 사용되지 않을 때, 당신은 compat 라우터에 참조를 제거 할 수 있습니다 :</p>
<pre data-lang="jsx"><code>import { useSearchParams } from 'next/navigation'
const MyComponent = () =&gt; {
  const searchParams = useSearchParams()
  // As this component is only used in \`app/\`, the compat router can be removed.
  const search = searchParams.get('search')
  // ...
}</code></pre>
<h3 id="using-userouter-outside-of-nextjs-context-in-pages">페이지의 Next.js 컨텍스트를 <code>useRouter</code> 외부로 사용</h3>
<p>또 다른 특정 사용 케이스는 페이지 디렉터리에 <code>getServerSideProps</code>와 같은 Next.js 응용 컨텍스트 외부의 컴포넌트를 렌더링 할 때입니다. 이 경우, compat 라우터는 오류를 방지하기 위해 사용될 수 있습니다.</p>
<pre data-lang="jsx"><code>import { renderToString } from 'react-dom/server'
import { useRouter } from 'next/compat/router'
const MyComponent = () =&gt; {
  const router = useRouter() // may be null or a NextRouter instance
  // ...
}
export async function getServerSideProps() {
  const renderedComponent = renderToString(&lt;MyComponent /&gt;)
  return {
    props: {
      renderedComponent,
    },
  }
}</code></pre>
<h2 id="potential-eslint-errors">잠재적 ESLint 오류</h2>
<p><code>router</code> 객체에 접근 가능한 특정 방법은 Promise를 반환합니다. ESLint 규칙이 있는 경우, <a href="https://typescript-eslint.io/rules/no-floating-promises">no-floating-promises</a>가 활성화되어 전 세계적으로 비활성화하거나 영향을받는 줄에 대해 고려하십시오.</p>
<p>애플리케이션이이 규칙을 필요로한다면, <code>void</code>이 약속을 하나야하거나 <code>async</code> 기능을 사용해야하며 <code>await</code>는 Promise, <code>void</code> 함수 호출을 사용합니다. 이 방법은 <code>onClick</code> 핸들러 내부에서 호출되는 경우 적용되지 않습니다.</p>
<p>영향을받는 방법</p>
<ul>
<li><code>router.push</code></li>
<li><code>router.replace</code></li>
<li><code>router.prefetch</code></li>
</ul>
<h3 id="potential-solutions">잠재적 인 솔루션</h3>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Here you would fetch and return the user
const useUser = () =&gt; ({ user: null, loading: false })

export default function Page() {
  const { user, loading } = useUser()
  const router = useRouter()

  useEffect(() =&gt; {
    // disable the linting on the next line - This is the cleanest solution
    // eslint-disable-next-line no-floating-promises
    router.push('/login')

    // void the Promise returned by router.push
    if (!(user || loading)) {
      void router.push('/login')
    }
    // or use an async function, await the Promise, then void the function call
    async function handleRouteChange() {
      if (!(user || loading)) {
        await router.push('/login')
      }
    }
    void handleRouteChange()
  }, [user, loading])

  return &lt;p&gt;Redirecting...&lt;/p&gt;
}</code></pre>
<h2 id="withrouter">withRouter</h2>
<p><a href="#/docs/pages/api-reference/functions/use-router#router-object">useRouter</a>이 가장 적합하지 않은 경우 <code>withRouter</code>는 동일한 <code>router</code> 객체를 어떤 컴포넌트에 추가 할 수 있습니다. <a href="#/docs/pages/api-reference/functions/use-router#router-object">↗ 라우터 객체</a></p>
<h3 id="usage">사용법</h3>
<pre data-lang="jsx"><code>import { withRouter } from 'next/router'

function Page({ router }) {
  return &lt;p&gt;{router.pathname}&lt;/p&gt;
}

export default withRouter(Page)</code></pre>
<h3 id="typescript">TypeScript</h3>
<p><code>withRouter</code> 클래스 컴포넌트을 사용하려면, 컴포넌트은 라우터 프로퍼를 수용해야 합니다.</p>
<pre data-lang="tsx"><code>import React from 'react'
import { withRouter, NextRouter } from 'next/router'

interface WithRouterProps {
  router: NextRouter
}

interface MyComponentProps extends WithRouterProps {}

class MyComponent extends React.Component&lt;MyComponentProps&gt; {
  render() {
    return &lt;p&gt;{this.props.router.pathname}&lt;/p&gt;
  }
}

export default withRouter(MyComponent)</code></pre>
`,
  en: `<p>If you want to access the <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>router</code> object</a> inside any function component in your app, you can use the <code>useRouter</code> hook, take a look at the following example:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

function ActiveLink({ children, href }) {
  const router = useRouter()
  const style = {
    marginRight: 10,
    color: router.asPath === href ? 'red' : 'black',
  }

  const handleClick = (e) =&gt; {
    e.preventDefault()
    router.push(href)
  }

  return (
    &lt;a href={href} onClick={handleClick} style={style}&gt;
      {children}
    &lt;/a&gt;
  )
}

export default ActiveLink</code></pre>
<blockquote>
<p><code>useRouter</code> is a <a href="https://react.dev/learn#using-hooks">React Hook</a>, meaning it cannot be used with classes. You can either use <a href="#/docs/pages/api-reference/functions/use-router#withrouter">withRouter</a> or wrap your class in a function component.</p>
</blockquote>
<h2 id="router-object"><code>router</code> object</h2>
<p>The following is the definition of the <code>router</code> object returned by both <a href="#/docs/pages/api-reference/functions/use-router#top"><code>useRouter</code></a> and <a href="#/docs/pages/api-reference/functions/use-router#withrouter"><code>withRouter</code></a>:</p>
<ul>
<li><code>pathname</code>: <code>String</code> - The path for current route file that comes after <code>/pages</code>. Therefore, <code>basePath</code>, <code>locale</code> and trailing slash (<code>trailingSlash: true</code>) are not included.</li>
<li><code>query</code>: <code>Object</code> - The query string parsed to an object, including <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic route</a> parameters. It will be an empty object during prerendering if the page doesn't use <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">Server-side Rendering</a>. Defaults to <code>{}</code></li>
<li><code>asPath</code>: <code>String</code> - The path as shown in the browser including the search params and respecting the <code>trailingSlash</code> configuration. <code>basePath</code> and <code>locale</code> are not included.</li>
<li><code>isFallback</code>: <code>boolean</code> - Whether the current page is in <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">fallback mode</a>.</li>
<li><code>basePath</code>: <code>String</code> - The active <a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a> (if enabled).</li>
<li><code>locale</code>: <code>String</code> - The active locale (if enabled).</li>
<li><code>locales</code>: <code>String[]</code> - All supported locales (if enabled).</li>
<li><code>defaultLocale</code>: <code>String</code> - The current default locale (if enabled).</li>
<li><code>domainLocales</code>: <code>Array&lt;{domain, defaultLocale, locales}&gt;</code> - Any configured domain locales.</li>
<li><code>isReady</code>: <code>boolean</code> - Whether the router fields are updated client-side and ready for use. Should only be used inside of <code>useEffect</code> methods and not for conditionally rendering on the server. See related docs for use case with <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">automatically statically optimized pages</a></li>
<li><code>isPreview</code>: <code>boolean</code> - Whether the application is currently in <a href="#/docs/pages/guides/preview-mode">preview mode</a>.</li>
</ul>
<blockquote>
<p>Using the <code>asPath</code> field may lead to a mismatch between client and server if the page is rendered using server-side rendering or <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">automatic static optimization</a>. Avoid using <code>asPath</code> until the <code>isReady</code> field is <code>true</code>.</p>
</blockquote>
<p>The following methods are included inside <code>router</code>:</p>
<h3 id="routerpush">router.push</h3>
<p>Handles client-side transitions, this method is useful for cases where <a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a> is not enough.</p>
<pre data-lang="js"><code>router.push(url, as, options)</code></pre>
<ul>
<li><code>url</code>: <code>UrlObject | String</code> - The URL to navigate to (see <a href="https://nodejs.org/api/url.html#legacy-urlobject">Node.js URL module documentation</a> for <code>UrlObject</code> properties).</li>
<li><code>as</code>: <code>UrlObject | String</code> - Optional decorator for the path that will be shown in the browser URL bar. Before Next.js 9.5.3 this was used for dynamic routes.</li>
<li><code>options</code> - Optional object with the following configuration options:<ul>
<li><code>scroll</code> - Optional boolean, controls scrolling to the top of the page after navigation. Defaults to <code>true</code></li>
<li><a href="#/docs/pages/building-your-application/routing/linking-and-navigating#shallow-routing"><code>shallow</code></a>: Update the path of the current page without rerunning <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a>, <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a> or <a href="#/docs/pages/api-reference/functions/get-initial-props"><code>getInitialProps</code></a>. Defaults to <code>false</code></li>
<li><code>locale</code> - Optional string, indicates locale of the new page</li>
</ul>
</li>
</ul>
<blockquote>
<p>You don't need to use <code>router.push</code> for external URLs. <a href="https://developer.mozilla.org/docs/Web/API/Window/location">window.location</a> is better suited for those cases.</p>
</blockquote>
<p>Navigating to <code>pages/about.js</code>, which is a predefined route:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/about')}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p>Navigating <code>pages/post/[pid].js</code>, which is a dynamic route:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/post/abc')}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p>Redirecting the user to <code>pages/login.js</code>, useful for pages behind <a href="#/docs/pages/guides/authentication">authentication</a>:</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Here you would fetch and return the user
const useUser = () =&gt; ({ user: null, loading: false })

export default function Page() {
  const { user, loading } = useUser()
  const router = useRouter()

  useEffect(() =&gt; {
    if (!(user || loading)) {
      router.push('/login')
    }
  }, [user, loading])

  return &lt;p&gt;Redirecting...&lt;/p&gt;
}</code></pre>
<h4 id="resetting-state-after-navigation">Resetting state after navigation</h4>
<p>When navigating to the same page in Next.js, the page's state <strong>will not</strong> be reset by default as React does not unmount unless the parent component has changed.</p>
<pre data-lang='jsx title="pages/[slug].js"'><code>import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Page(props) {
  const router = useRouter()
  const [count, setCount] = useState(0)
  return (
    &lt;div&gt;
      &lt;h1&gt;Page: {router.query.slug}&lt;/h1&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Increase count&lt;/button&gt;
      &lt;Link href="/one"&gt;one&lt;/Link&gt; &lt;Link href="/two"&gt;two&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>In the above example, navigating between <code>/one</code> and <code>/two</code> <strong>will not</strong> reset the count . The <code>useState</code> is maintained between renders because the top-level React component, <code>Page</code>, is the same.</p>
<p>If you do not want this behavior, you have a couple of options:</p>
<ul>
<li><p>Manually ensure each state is updated using <code>useEffect</code>. In the above example, that could look like:</p>
<pre data-lang="jsx"><code>useEffect(() =&gt; {
  setCount(0)
}, [router.query.slug])</code></pre>
</li>
<li><p>Use a React <code>key</code> to <a href="https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key">tell React to remount the component</a>. To do this for all pages, you can use a custom app:</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useRouter } from 'next/router'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()
  return &lt;Component key={router.asPath} {...pageProps} /&gt;
}</code></pre>
</li>
</ul>
<h4 id="with-url-object">With URL object</h4>
<p>You can use a URL object in the same way you can use it for <a href="#/docs/pages/api-reference/components/link#passing-a-url-object"><code>next/link</code></a>. Works for both the <code>url</code> and <code>as</code> parameters:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function ReadMore({ post }) {
  const router = useRouter()

  return (
    &lt;button
      type="button"
      onClick={() =&gt; {
        router.push({
          pathname: '/post/[pid]',
          query: { pid: post.id },
        })
      }}
    &gt;
      Click here to read more
    &lt;/button&gt;
  )
}</code></pre>
<p>If you omit <code>pathname</code>, the query is applied to the URL shown in the browser (<a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>asPath</code></a>) rather than to the current page's route (<code>pathname</code>). This keeps <a href="#/docs/pages/api-reference/config/next-config-js/rewrites">rewrites</a> intact: on a page served by a rewrite, a query-only navigation preserves the URL the visitor requested instead of revealing the rewrite destination.</p>
<p>The two values also differ when you mask the URL yourself with the <code>as</code> parameter. Pass <code>pathname</code> explicitly in that case, otherwise the query is applied to the masked URL and can resolve to a different page:</p>
<pre data-lang="jsx"><code>// On the \`/\` page, with the URL masked as \`/p/1\`
router.push({ pathname: '/', query: { photoId: 2 } }, '/p/2', { shallow: true })</code></pre>
<h3 id="routerreplace">router.replace</h3>
<p>Similar to the <code>replace</code> prop in <a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a>, <code>router.replace</code> will prevent adding a new URL entry into the <code>history</code> stack.</p>
<pre data-lang="js"><code>router.replace(url, as, options)</code></pre>
<ul>
<li>The API for <code>router.replace</code> is exactly the same as the API for <a href="#/docs/pages/api-reference/functions/use-router#routerpush"><code>router.push</code></a>.</li>
</ul>
<p>Take a look at the following example:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.replace('/home')}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="routerprefetch">router.prefetch</h3>
<p>Prefetch pages for faster client-side transitions. This method is only useful for navigations without <a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a>, as <code>next/link</code> takes care of prefetching pages automatically.</p>
<blockquote>
<p>This is a production only feature. Next.js doesn't prefetch pages in development.</p>
</blockquote>
<pre data-lang="js"><code>router.prefetch(url, as, options)</code></pre>
<ul>
<li><code>url</code> - The URL to prefetch, including explicit routes (e.g. <code>/dashboard</code>) and dynamic routes (e.g. <code>/product/[id]</code>)</li>
<li><code>as</code> - Optional decorator for <code>url</code>. Before Next.js 9.5.3 this was used to prefetch dynamic routes.</li>
<li><code>options</code> - Optional object with the following allowed fields:<ul>
<li><code>locale</code> - allows providing a different locale from the active one. If <code>false</code>, <code>url</code> has to include the locale as the active locale won't be used.</li>
</ul>
</li>
</ul>
<p>Let's say you have a login page, and after a login, you redirect the user to the dashboard. For that case, we can prefetch the dashboard to make a faster transition, like in the following example:</p>
<pre data-lang="jsx"><code>import { useCallback, useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Login() {
  const router = useRouter()
  const handleSubmit = useCallback((e) =&gt; {
    e.preventDefault()

    fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        /* Form data */
      }),
    }).then((res) =&gt; {
      // Do a fast client-side transition to the already prefetched dashboard page
      if (res.ok) router.push('/dashboard')
    })
  }, [])

  useEffect(() =&gt; {
    // Prefetch the dashboard page
    router.prefetch('/dashboard')
  }, [router])

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      {/* Form fields */}
      &lt;button type="submit"&gt;Login&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h3 id="routerbeforepopstate">router.beforePopState</h3>
<p>In some cases (for example, if using a <a href="#/docs/pages/guides/custom-server">Custom Server</a>), you may wish to listen to <a href="https://developer.mozilla.org/docs/Web/API/Window/popstate_event">popstate</a> and do something before the router acts on it.</p>
<pre data-lang="js"><code>router.beforePopState(cb)</code></pre>
<ul>
<li><code>cb</code> - The function to run on incoming <code>popstate</code> events. The function receives the state of the event as an object with the following props:<ul>
<li><code>url</code>: <code>String</code> - the route for the new state. This is usually the name of a <code>page</code></li>
<li><code>as</code>: <code>String</code> - the url that will be shown in the browser</li>
<li><code>options</code>: <code>Object</code> - Additional options sent by <a href="#/docs/pages/api-reference/functions/use-router#routerpush">router.push</a></li>
</ul>
</li>
</ul>
<p>If <code>cb</code> returns <code>false</code>, the Next.js router will not handle <code>popstate</code>, and you'll be responsible for handling it in that case. See <a href="#/docs/pages/guides/custom-server#disabling-file-system-routing">Disabling file-system routing</a>.</p>
<p>You could use <code>beforePopState</code> to manipulate the request, or force an SSR refresh, as in the following example:</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  useEffect(() =&gt; {
    router.beforePopState(({ url, as, options }) =&gt; {
      // I only want to allow these two routes!
      if (as !== '/' &amp;&amp; as !== '/other') {
        // Have SSR render bad routes as a 404.
        window.location.href = as
        return false
      }

      return true
    })
  }, [router])

  return &lt;p&gt;Welcome to the page&lt;/p&gt;
}</code></pre>
<h3 id="routerback">router.back</h3>
<p>Navigate back in history. Equivalent to clicking the browser’s back button. It executes <code>window.history.back()</code>.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.back()}&gt;
      Click here to go back
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="routerreload">router.reload</h3>
<p>Reload the current URL. Equivalent to clicking the browser’s refresh button. It executes <code>window.location.reload()</code>.</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.reload()}&gt;
      Click here to reload
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="routerevents">router.events</h3>
<p>You can listen to different events happening inside the Next.js Router. Here's a list of supported events:</p>
<ul>
<li><code>routeChangeStart(url, { shallow })</code> - Fires when a route starts to change</li>
<li><code>routeChangeComplete(url, { shallow })</code> - Fires when a route changed completely</li>
<li><code>routeChangeError(err, url, { shallow })</code> - Fires when there's an error when changing routes, or a route load is cancelled<ul>
<li><code>err.cancelled</code> - Indicates if the navigation was cancelled</li>
</ul>
</li>
<li><code>beforeHistoryChange(url, { shallow })</code> - Fires before changing the browser's history</li>
<li><code>hashChangeStart(url, { shallow })</code> - Fires when the hash will change but not the page</li>
<li><code>hashChangeComplete(url, { shallow })</code> - Fires when the hash has changed but not the page</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Here <code>url</code> is the URL shown in the browser, including the <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code></a>.</p>
</blockquote>
<p>For example, to listen to the router event <code>routeChangeStart</code>, open or create <code>pages/_app.js</code> and subscribe to the event, like so:</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() =&gt; {
    const handleRouteChange = (url, { shallow }) =&gt; {
      console.log(
        \`App is changing to \${url} \${
          shallow ? 'with' : 'without'
        } shallow routing\`
      )
    }

    router.events.on('routeChangeStart', handleRouteChange)

    // If the component is unmounted, unsubscribe
    // from the event with the \`off\` method:
    return () =&gt; {
      router.events.off('routeChangeStart', handleRouteChange)
    }
  }, [router])

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<blockquote>
<p>We use a <a href="#/docs/pages/building-your-application/routing/custom-app">Custom App</a> (<code>pages/_app.js</code>) for this example to subscribe to the event because it's not unmounted on page navigations, but you can subscribe to router events on any component in your application.</p>
</blockquote>
<p>Router events should be registered when a component mounts (<a href="https://react.dev/reference/react/useEffect">useEffect</a> or <a href="https://react.dev/reference/react/Component#componentdidmount">componentDidMount</a> / <a href="https://react.dev/reference/react/Component#componentwillunmount">componentWillUnmount</a>) or imperatively when an event happens.</p>
<p>If a route load is cancelled (for example, by clicking two links rapidly in succession), <code>routeChangeError</code> will fire. And the passed <code>err</code> will contain a <code>cancelled</code> property set to <code>true</code>, as in the following example:</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() =&gt; {
    const handleRouteChangeError = (err, url) =&gt; {
      if (err.cancelled) {
        console.log(\`Route to \${url} was cancelled!\`)
      }
    }

    router.events.on('routeChangeError', handleRouteChangeError)

    // If the component is unmounted, unsubscribe
    // from the event with the \`off\` method:
    return () =&gt; {
      router.events.off('routeChangeError', handleRouteChangeError)
    }
  }, [router])

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h2 id="the-nextcompatrouter-export">The <code>next/compat/router</code> export</h2>
<p>This is the same <code>useRouter</code> hook, but can be used in both <code>app</code> and <code>pages</code> directories.</p>
<p>It differs from <code>next/router</code> in that it does not throw an error when the pages router is not mounted, and instead has a return type of <code>NextRouter | null</code>.
This allows developers to convert components to support running in both <code>app</code> and <code>pages</code> as they transition to the <code>app</code> router.</p>
<p>A component that previously looked like this:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'
const MyComponent = () =&gt; {
  const { isReady, query } = useRouter()
  // ...
}</code></pre>
<p>Will error when converted over to <code>next/compat/router</code>, as <code>null</code> cannot be destructured. Instead, developers will be able to take advantage of new hooks:</p>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/compat/router'
import { useSearchParams } from 'next/navigation'
const MyComponent = () =&gt; {
  const router = useRouter() // may be null or a NextRouter instance
  const searchParams = useSearchParams()
  useEffect(() =&gt; {
    if (router &amp;&amp; !router.isReady) {
      return
    }
    // In \`app/\`, searchParams will be ready immediately with the values, in
    // \`pages/\` it will be available after the router is ready.
    const search = searchParams.get('search')
    // ...
  }, [router, searchParams])
  // ...
}</code></pre>
<p>This component will now work in both <code>pages</code> and <code>app</code> directories. When the component is no longer used in <code>pages</code>, you can remove the references to the compat router:</p>
<pre data-lang="jsx"><code>import { useSearchParams } from 'next/navigation'
const MyComponent = () =&gt; {
  const searchParams = useSearchParams()
  // As this component is only used in \`app/\`, the compat router can be removed.
  const search = searchParams.get('search')
  // ...
}</code></pre>
<h3 id="using-userouter-outside-of-nextjs-context-in-pages">Using <code>useRouter</code> outside of Next.js context in pages</h3>
<p>Another specific use case is when rendering components outside of a Next.js application context, such as inside <code>getServerSideProps</code> on the <code>pages</code> directory. In this case, the compat router can be used to avoid errors:</p>
<pre data-lang="jsx"><code>import { renderToString } from 'react-dom/server'
import { useRouter } from 'next/compat/router'
const MyComponent = () =&gt; {
  const router = useRouter() // may be null or a NextRouter instance
  // ...
}
export async function getServerSideProps() {
  const renderedComponent = renderToString(&lt;MyComponent /&gt;)
  return {
    props: {
      renderedComponent,
    },
  }
}</code></pre>
<h2 id="potential-eslint-errors">Potential ESLint errors</h2>
<p>Certain methods accessible on the <code>router</code> object return a Promise. If you have the ESLint rule, <a href="https://typescript-eslint.io/rules/no-floating-promises">no-floating-promises</a> enabled, consider disabling it either globally, or for the affected line.</p>
<p>If your application needs this rule, you should either <code>void</code> the promise – or use an <code>async</code> function, <code>await</code> the Promise, then void the function call. <strong>This is not applicable when the method is called from inside an <code>onClick</code> handler</strong>.</p>
<p>The affected methods are:</p>
<ul>
<li><code>router.push</code></li>
<li><code>router.replace</code></li>
<li><code>router.prefetch</code></li>
</ul>
<h3 id="potential-solutions">Potential solutions</h3>
<pre data-lang="jsx"><code>import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Here you would fetch and return the user
const useUser = () =&gt; ({ user: null, loading: false })

export default function Page() {
  const { user, loading } = useUser()
  const router = useRouter()

  useEffect(() =&gt; {
    // disable the linting on the next line - This is the cleanest solution
    // eslint-disable-next-line no-floating-promises
    router.push('/login')

    // void the Promise returned by router.push
    if (!(user || loading)) {
      void router.push('/login')
    }
    // or use an async function, await the Promise, then void the function call
    async function handleRouteChange() {
      if (!(user || loading)) {
        await router.push('/login')
      }
    }
    void handleRouteChange()
  }, [user, loading])

  return &lt;p&gt;Redirecting...&lt;/p&gt;
}</code></pre>
<h2 id="withrouter">withRouter</h2>
<p>If <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>useRouter</code></a> is not the best fit for you, <code>withRouter</code> can also add the same <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>router</code> object</a> to any component.</p>
<h3 id="usage">Usage</h3>
<pre data-lang="jsx"><code>import { withRouter } from 'next/router'

function Page({ router }) {
  return &lt;p&gt;{router.pathname}&lt;/p&gt;
}

export default withRouter(Page)</code></pre>
<h3 id="typescript">TypeScript</h3>
<p>To use class components with <code>withRouter</code>, the component needs to accept a router prop:</p>
<pre data-lang="tsx"><code>import React from 'react'
import { withRouter, NextRouter } from 'next/router'

interface WithRouterProps {
  router: NextRouter
}

interface MyComponentProps extends WithRouterProps {}

class MyComponent extends React.Component&lt;MyComponentProps&gt; {
  render() {
    return &lt;p&gt;{this.props.router.pathname}&lt;/p&gt;
  }
}

export default withRouter(MyComponent)</code></pre>
`
})
