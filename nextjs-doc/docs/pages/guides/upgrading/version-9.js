registerDocument("/docs/pages/guides/upgrading/version-9", {
  ko: `<p>9 버전으로 업그레이드하려면 다음 명령을 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@9</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@9</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm up next@9</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@9</code></pre>
<blockquote>
<p>알아 두기</p>
<p>TypeScript를 사용한다면, <code>@types/react</code>과 <code>@types/react-dom</code>를 해당 버전으로 업그레이드하십시오.</p>
</blockquote>
<h2 id="check-your-custom-app-file-pages_appjs">사용자 지정 앱 파일 확인 (<code>pages/_app.js</code>)</h2>
<p>이전에 <a href="#/docs/pages/building-your-application/routing/custom-app">Custom &lt;App&gt;</a> 예제를 복사하면 <code>getInitialProps</code>를 제거 할 수 있습니다.</p>
<p><code>getInitialProps</code> (가능)에서 <code>pages/_app.js</code> 제거 (가능) 새로운 Next.js 기능을 활용하기 위해 중요합니다!</p>
<p>다음 <code>getInitialProps</code>은 아무것도하지 않으며 제거 될 수 있습니다.</p>
<pre data-lang="js"><code>class MyApp extends App {
  // Remove me, I do nothing!
  static async getInitialProps({ Component, ctx }) {
    let pageProps = {}

    if (Component.getInitialProps) {
      pageProps = await Component.getInitialProps(ctx)
    }

    return { pageProps }
  }

  render() {
    // ... etc
  }
}</code></pre>
<h2 id="breaking-changes">변경 사항</h2>
<h3 id="zeitnext-typescript-is-no-longer-necessary"><code>@zeit/next-typescript</code>은 더 이상 필요하지 않습니다</h3>
<p>Next.js는 이제 사용 <code>@zeit/next-typescript</code>을 무시하고 제거 할 경고합니다. <code>next.config.js</code>에서이 플러그인을 제거하십시오.</p>
<p>사용자 정의 <code>.babelrc</code> (현재 경우)에서 <code>@zeit/next-typescript/babel</code>에 대한 참조를 제거하십시오.</p>
<p><a href="https://github.com/Realytics/fork-ts-checker-webpack-plugin/issues">fork-ts-checker-webpack-plugin</a>의 사용은 <code>next.config.js</code>에서 제거해야 합니다.</p>
<p>TypeScript 정의는 <code>next</code> 패키지로 출판되어 있으며, <code>@types/next</code>를 사용하지 않아도 됩니다.</p>
<p>다음 유형은 다릅니다.</p>
<blockquote>
<p>이 목록은 커뮤니티가 업그레이드하는 데 도움이되도록 만들어졌습니다. 다른 차이점을 발견하면 다른 사용자를 도울 수있는이 목록에 pull-request를 보내야합니다.</p>
</blockquote>
<p>From:</p>
<pre data-lang="tsx"><code>import { NextContext } from 'next'
import { NextAppContext, DefaultAppIProps } from 'next/app'
import { NextDocumentContext, DefaultDocumentIProps } from 'next/document'</code></pre>
<p>으로</p>
<pre data-lang="tsx"><code>import { NextPageContext } from 'next'
import { AppContext, AppInitialProps } from 'next/app'
import { DocumentContext, DocumentInitialProps } from 'next/document'</code></pre>
<h3 id="the-config-key-is-now-an-export-on-a-page"><code>config</code> 키는 이제 페이지에 내보내기</h3>
<p>더 이상 페이지 (즉, 내보내기 { <code>config</code>} / <code>export const config ...</code>)에서 설정된 사용자 정의 변수를 내보내지 않을 수 있습니다. 이 내보내진 변수는 이제 Opt-in AMP 및 API Route 기능과 같은 페이지 레벨 Next.js 구성을 지정하는 데 사용됩니다.</p>
<p>비Next.js-Purposed <code>config</code> export를 다른 것에 이름을 붙여야 합니다.</p>
<h3 id="nextdynamic-no-longer-renders-loading-by-default-while-loading"><code>next/dynamic</code> 더 이상 "loading..."을 기본으로 로딩 중</h3>
<p>동적 컴포넌트는 <code>loading</code>이 기본으로 렌더링되지 않습니다. <code>loading</code> 속성을 설정하여이 동작을 사용자 정의 할 수 있습니다.</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const DynamicComponentWithCustomLoading = dynamic(
  () =&gt; import('../components/hello2'),
  {
    loading: () =&gt; &lt;p&gt;Loading&lt;/p&gt;,
  }
)</code></pre>
<h3 id="withamp-has-been-removed-in-favor-of-an-exported-configuration-object"><code>withAmp</code>는 내보내기한 윤곽 목표의 호의에서 제거되었습니다</h3>
<p>Next.js는 이제 페이지 레벨 구성의 개념을 가지고 있으므로 <code>withAmp</code>의 더 높은 주문 컴포넌트는 일관성을 제거했습니다.</p>
<p>이 변경은 다음의 명령을 실행하여 자동으로 마이그레이션할 수 있습니다. Next.js 프로젝트의 루트:</p>
<pre data-lang='bash title="Terminal"'><code>curl -L https://github.com/vercel/next-codemod/archive/master.tar.gz | tar -xz --strip=2 next-codemod-master/transforms/withamp-to-config.js npx jscodeshift -t ./withamp-to-config.js pages/**/*.js</code></pre>
<p>손으로이 마이그레이션을 수행하려면, 또는 codemod가 생성되는 것을 볼 수 있습니다. 아래 참조:</p>
<p>이전</p>
<pre data-lang="jsx"><code>import { withAmp } from 'next/amp'

function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export default withAmp(Home)
// or
export default withAmp(Home, { hybrid: true })</code></pre>
<p>후</p>
<pre data-lang="jsx"><code>export default function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export const config = {
  amp: true,
  // or
  amp: 'hybrid',
}</code></pre>
<h3 id="next-export-no-longer-exports-pages-as-indexhtml"><code>next export</code> 더 이상 <code>index.html</code>로 페이지 내보내기</h3>
<p><code>pages/about.js</code>을 내보내는 것은 <code>out/about/index.html</code>로 발생한다. 이 행동은 <code>out/about.html</code>에서 발생하게 되었다.</p>
<p>다음 내용으로 <code>next.config.js</code>을 생성하여 이전 행동으로 되돌릴 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
}</code></pre>
<h3 id="pagesapi-is-treated-differently"><code>pages/api/</code>는 다르게 대우됩니다</h3>
<p><code>pages/api/</code>의 페이지는 API Route로 간주됩니다. 이 디렉터리의 페이지는 클라이언트 측 번들을 더 이상 포함하지 않습니다. <a href="https://nextjs.org/blog/next-9#api-routes">↗ API 라우트</a></p>
<h2 id="deprecated-features">Deprecated 기능</h2>
<h3 id="nextdynamic-has-deprecated-loading-multiple-modules-at-once"><code>next/dynamic</code>은 한 번에 여러 모듈을 적재하는 데</h3>
<p>한 번에 여러 모듈을로드 할 수 있는 능력은 <code>next/dynamic</code>에서 압축의 구현 (<code>React.lazy</code> 및 <code>Suspense</code>)에 더 가까이 나타났습니다.</p>
<p>이 행동에 의존하는 업데이트 코드는 상대적으로 간단합니다! 우리는 당신이 당신의 애플리케이션을 마이그레이션하는 데 도움이되기 전에 / 후의 예를 제공했습니다:</p>
<p>이전</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const HelloBundle = dynamic({
  modules: () =&gt; {
    const components = {
      Hello1: () =&gt; import('../components/hello1').then((m) =&gt; m.default),
      Hello2: () =&gt; import('../components/hello2').then((m) =&gt; m.default),
    }

    return components
  },
  render: (props, { Hello1, Hello2 }) =&gt; (
    &lt;div&gt;
      &lt;h1&gt;{props.title}&lt;/h1&gt;
      &lt;Hello1 /&gt;
      &lt;Hello2 /&gt;
    &lt;/div&gt;
  ),
})

function DynamicBundle() {
  return &lt;HelloBundle title="Dynamic Bundle" /&gt;
}

export default DynamicBundle</code></pre>
<p>후</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const Hello1 = dynamic(() =&gt; import('../components/hello1'))
const Hello2 = dynamic(() =&gt; import('../components/hello2'))

function HelloBundle({ title }) {
  return (
    &lt;div&gt;
      &lt;h1&gt;{title}&lt;/h1&gt;
      &lt;Hello1 /&gt;
      &lt;Hello2 /&gt;
    &lt;/div&gt;
  )
}

function DynamicBundle() {
  return &lt;HelloBundle title="Dynamic Bundle" /&gt;
}

export default DynamicBundle</code></pre>
`,
  en: `<p>To upgrade to version 9, run the following command:</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@9</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@9</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm up next@9</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@9</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their corresponding versions.</p>
</blockquote>
<h2 id="check-your-custom-app-file-pages_appjs">Check your Custom App File (<code>pages/_app.js</code>)</h2>
<p>If you previously copied the <a href="#/docs/pages/building-your-application/routing/custom-app">Custom <code>&lt;App&gt;</code></a> example, you may be able to remove your <code>getInitialProps</code>.</p>
<p>Removing <code>getInitialProps</code> from <code>pages/_app.js</code> (when possible) is important to leverage new Next.js features!</p>
<p>The following <code>getInitialProps</code> does nothing and may be removed:</p>
<pre data-lang="js"><code>class MyApp extends App {
  // Remove me, I do nothing!
  static async getInitialProps({ Component, ctx }) {
    let pageProps = {}

    if (Component.getInitialProps) {
      pageProps = await Component.getInitialProps(ctx)
    }

    return { pageProps }
  }

  render() {
    // ... etc
  }
}</code></pre>
<h2 id="breaking-changes">Breaking Changes</h2>
<h3 id="zeitnext-typescript-is-no-longer-necessary"><code>@zeit/next-typescript</code> is no longer necessary</h3>
<p>Next.js will now ignore usage <code>@zeit/next-typescript</code> and warn you to remove it. Please remove this plugin from your <code>next.config.js</code>.</p>
<p>Remove references to <code>@zeit/next-typescript/babel</code> from your custom <code>.babelrc</code> (if present).</p>
<p>The usage of <a href="https://github.com/Realytics/fork-ts-checker-webpack-plugin/issues"><code>fork-ts-checker-webpack-plugin</code></a> should also be removed from your <code>next.config.js</code>.</p>
<p>TypeScript Definitions are published with the <code>next</code> package, so you need to uninstall <code>@types/next</code> as they would conflict.</p>
<p>The following types are different:</p>
<blockquote>
<p>This list was created by the community to help you upgrade, if you find other differences please send a pull-request to this list to help other users.</p>
</blockquote>
<p>From:</p>
<pre data-lang="tsx"><code>import { NextContext } from 'next'
import { NextAppContext, DefaultAppIProps } from 'next/app'
import { NextDocumentContext, DefaultDocumentIProps } from 'next/document'</code></pre>
<p>to</p>
<pre data-lang="tsx"><code>import { NextPageContext } from 'next'
import { AppContext, AppInitialProps } from 'next/app'
import { DocumentContext, DocumentInitialProps } from 'next/document'</code></pre>
<h3 id="the-config-key-is-now-an-export-on-a-page">The <code>config</code> key is now an export on a page</h3>
<p>You may no longer export a custom variable named <code>config</code> from a page (i.e. <code>export { config }</code> / <code>export const config ...</code>).
This exported variable is now used to specify page-level Next.js configuration like Opt-in AMP and API Route features.</p>
<p>You must rename a non-Next.js-purposed <code>config</code> export to something different.</p>
<h3 id="nextdynamic-no-longer-renders-loading-by-default-while-loading"><code>next/dynamic</code> no longer renders "loading..." by default while loading</h3>
<p>Dynamic components will not render anything by default while loading. You can still customize this behavior by setting the <code>loading</code> property:</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const DynamicComponentWithCustomLoading = dynamic(
  () =&gt; import('../components/hello2'),
  {
    loading: () =&gt; &lt;p&gt;Loading&lt;/p&gt;,
  }
)</code></pre>
<h3 id="withamp-has-been-removed-in-favor-of-an-exported-configuration-object"><code>withAmp</code> has been removed in favor of an exported configuration object</h3>
<p>Next.js now has the concept of page-level configuration, so the <code>withAmp</code> higher-order component has been removed for consistency.</p>
<p>This change can be <strong>automatically migrated by running the following commands in the root of your Next.js project:</strong></p>
<pre data-lang='bash title="Terminal"'><code>curl -L https://github.com/vercel/next-codemod/archive/master.tar.gz | tar -xz --strip=2 next-codemod-master/transforms/withamp-to-config.js npx jscodeshift -t ./withamp-to-config.js pages/**/*.js</code></pre>
<p>To perform this migration by hand, or view what the codemod will produce, see below:</p>
<p><strong>Before</strong></p>
<pre data-lang="jsx"><code>import { withAmp } from 'next/amp'

function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export default withAmp(Home)
// or
export default withAmp(Home, { hybrid: true })</code></pre>
<p><strong>After</strong></p>
<pre data-lang="jsx"><code>export default function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export const config = {
  amp: true,
  // or
  amp: 'hybrid',
}</code></pre>
<h3 id="next-export-no-longer-exports-pages-as-indexhtml"><code>next export</code> no longer exports pages as <code>index.html</code></h3>
<p>Previously, exporting <code>pages/about.js</code> would result in <code>out/about/index.html</code>. This behavior has been changed to result in <code>out/about.html</code>.</p>
<p>You can revert to the previous behavior by creating a <code>next.config.js</code> with the following content:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
}</code></pre>
<h3 id="pagesapi-is-treated-differently"><code>pages/api/</code> is treated differently</h3>
<p>Pages in <code>pages/api/</code> are now considered <a href="https://nextjs.org/blog/next-9#api-routes">API Routes</a>.
Pages in this directory will no longer contain a client-side bundle.</p>
<h2 id="deprecated-features">Deprecated Features</h2>
<h3 id="nextdynamic-has-deprecated-loading-multiple-modules-at-once"><code>next/dynamic</code> has deprecated loading multiple modules at once</h3>
<p>The ability to load multiple modules at once has been deprecated in <code>next/dynamic</code> to be closer to React's implementation (<code>React.lazy</code> and <code>Suspense</code>).</p>
<p>Updating code that relies on this behavior is relatively straightforward! We've provided an example of a before/after to help you migrate your application:</p>
<p><strong>Before</strong></p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const HelloBundle = dynamic({
  modules: () =&gt; {
    const components = {
      Hello1: () =&gt; import('../components/hello1').then((m) =&gt; m.default),
      Hello2: () =&gt; import('../components/hello2').then((m) =&gt; m.default),
    }

    return components
  },
  render: (props, { Hello1, Hello2 }) =&gt; (
    &lt;div&gt;
      &lt;h1&gt;{props.title}&lt;/h1&gt;
      &lt;Hello1 /&gt;
      &lt;Hello2 /&gt;
    &lt;/div&gt;
  ),
})

function DynamicBundle() {
  return &lt;HelloBundle title="Dynamic Bundle" /&gt;
}

export default DynamicBundle</code></pre>
<p><strong>After</strong></p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const Hello1 = dynamic(() =&gt; import('../components/hello1'))
const Hello2 = dynamic(() =&gt; import('../components/hello2'))

function HelloBundle({ title }) {
  return (
    &lt;div&gt;
      &lt;h1&gt;{title}&lt;/h1&gt;
      &lt;Hello1 /&gt;
      &lt;Hello2 /&gt;
    &lt;/div&gt;
  )
}

function DynamicBundle() {
  return &lt;HelloBundle title="Dynamic Bundle" /&gt;
}

export default DynamicBundle</code></pre>
`
})
