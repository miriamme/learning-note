registerDocument("/docs/pages/guides/upgrading/version-11", {
  ko: `<p>11 버전으로 업그레이드하려면 다음 명령을 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@11 react@17 react-dom@17</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@11 react@17 react-dom@17</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm up next@11 react@17 react-dom@17</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@11 react@17 react-dom@17</code></pre>
<blockquote>
<p>알아 두기</p>
<p>TypeScript를 사용한다면, <code>@types/react</code>과 <code>@types/react-dom</code>를 해당 버전으로 업그레이드하십시오.</p>
</blockquote>
<h3 id="webpack-5">Webpack 5</h3>
<p>Webpack 5는 이제 모든 Next.js 애플리케이션에 대한 기본입니다. 사용자 정의 웹팩 구성이 없다면, 애플리케이션은 이미 webpack 5.를 사용 사용자 정의 웹팩 구성이 있는 경우, 다음을 참조할 수 있습니다.js webpack 5 업그레이드 가이드에 대한 문서. <a href="https://nextjs.org/docs/messages/webpack5">↗ Next.js webpack 5 documentation</a></p>
<h3 id="cleaning-the-distdir-is-now-a-default"><code>distDir</code>을 청소하면 기본적으로</h3>
<p>빌드 출력 디렉터리 (과태 <code>.next</code>)는 이제 Next.js 캐시를 제외하고 기본적으로 삭제됩니다. 자세한 내용은 <code>distDir</code> RFC를 청소하는 것을 참조할 수 있습니다. <a href="https://github.com/vercel/next.js/discussions/6009">↗ the cleaning distDir RFC</a></p>
<p>이 행동에 의존하는 경우 이전에 <code>cleanDistDir: false</code> 플래그를 <code>next.config.js</code>에 추가하여 새로운 기본 동작을 비활성화할 수 있습니다.</p>
<h3 id="port-is-now-supported-for-next-dev-and-next-start"><code>PORT</code>은 이제 <code>next dev</code> 및 <code>next start</code>에 지원됩니다.</h3>
<p>Next.js 11는 포트를 설정하기 위해 <code>PORT</code> 환경 변수를 지원합니다. <code>-p</code>/<code>--port</code>를 사용하면 여전히 권장되지만 <code>-p</code>를 사용하지 않는 경우 <code>PORT</code>을 대안으로 사용할 수 있습니다.</p>
<p>Example:</p>
<pre data-lang=""><code>PORT=4000 next start</code></pre>
<h3 id="nextconfigjs-customization-to-import-images"><code>next.config.js</code> 사용자 정의 이미지를 가져 오기</h3>
<p>Next.js 11는 <code>next/image</code>과 정적 이미지 가져 오기를 지원합니다. 이 새로운 기능은 이미지 가져 오기를 처리 할 수 있습니다. 이전에 <code>next-images</code> 또는 <code>next-optimized-images</code> 패키지를 추가하면 <code>next/image</code>을 사용하여 새로운 내장 지원으로 이동하거나 기능을 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    disableStaticImages: true,
  },
}</code></pre>
<h3 id="remove-supercomponentdidcatch-from-pages_appjs">페이지/_app.js에서 <code>super.componentDidCatch()</code> 제거</h3>
<p><code>next/app</code> 컴포넌트의 <code>componentDidCatch</code>는 더 이상 필요하지 않은 것과 같이 Next.js 9에서 deprecated 였고 no-op이되었습니다. Next.js 11에서 제거되었습니다.</p>
<p>페이지/_app.js가 사용자 정의 컴포넌트DidCatch 메소드를 가지고 있다면 <code>super.componentDidCatch</code>를 더 이상 필요하지 않습니다.</p>
<h3 id="remove-container-from-pages_appjs">페이지 /_app.js에서 컨테이너를 제거</h3>
<p>이 내보내기은 Next.js 9에서 더 이상 필요하지 않고 개발 중에 경고를 가진 no-op이기 때문에 deprecated되었습니다. Next.js 11에서 제거되었습니다.</p>
<p>페이지/_app.js가 컨테이너를 <code>next/app</code>에서 가져가면 컨테이너를 제거할 수 있습니다. 더 많은 문서를 알아보세요. <a href="https://nextjs.org/docs/messages/app-container-deprecated">↗ the documentation</a></p>
<h3 id="remove-propsurl-usage-from-page-components">페이지 구성에서 <code>props.url</code> 사용 제거</h3>
<p>이 속성은 Next.js 4에서 deprecated 였고 개발 중에 경고를 보였습니다. <code>getStaticProps</code> / <code>getServerSideProps</code>의 도입으로 이미 <code>props.url</code>의 사용을 중단했습니다. Next.js 11에서 완전히 제거되었습니다.</p>
<p>문서에 더 많은 것을 배울 수 있습니다. <a href="https://nextjs.org/docs/messages/url-deprecated">↗ the documentation</a></p>
<h3 id="remove-unsized-property-on-nextimage"><code>next/image</code>에 <code>unsized</code> 속성 제거</h3>
<p><code>next/image</code>의 <code>unsized</code> 속성은 Next.js 10.0.1에서 deprecated되었습니다. 대신 <code>layout="fill"</code>를 사용할 수 있습니다. Next.js 11 <code>unsized</code>이 제거되었습니다.</p>
<h3 id="remove-modules-property-on-nextdynamic"><code>next/dynamic</code>에 <code>modules</code> 속성 제거</h3>
<p><code>modules</code> 및 <code>render</code> 옵션은 다음 9.5에서 나타났습니다. <code>next/dynamic</code> API가 <code>React.lazy</code>에 더 가까이 <code>next/dynamic</code> API를 만들기 위해 수행되었습니다. 다음 js 11에서 <code>modules</code> 및 <code>render</code> 옵션이 제거되었습니다.</p>
<p>이 옵션은 Next.js 8 이후 문서에 언급되지 않았습니다. 애플리케이션이 사용중인 것이 더 적은 가능성이 있습니다.</p>
<p><code>modules</code> 및 <code>render</code>를 사용한다면 문서를 참조할 수 있습니다. <a href="https://nextjs.org/docs/messages/next-dynamic-modules">↗ the documentation</a></p>
<h3 id="remove-headrewind"><code>Head.rewind</code> 제거</h3>
<p><code>Head.rewind</code>은 Next.js 9.5 이후 no-op이 되었으며, Next.js 11에서 제거되었습니다. <code>Head.rewind</code>의 사용을 안전하게 제거 할 수 있습니다.</p>
<h3 id="momentjs-locales-excluded-by-default">기본적으로 Moment.js 로컬</h3>
<p>Moment.js는 기본적으로 로컬의 많은 번역을 포함합니다. Next.js는 이제 Moment.js를 사용하여 애플리케이션의 번들 크기를 최적화하여 이러한 로컬들을 자동으로 제외합니다.</p>
<p>특정한 locale를 적재하기 위하여는 이 스니펫을 이용합니다:</p>
<pre data-lang="js"><code>import moment from 'moment'
import 'moment/locale/ja'

moment.locale('ja')</code></pre>
<p>새로운 행동을 원하지 않는 경우 <code>excludeDefaultMomentLocales: false</code>을 <code>next.config.js</code>로 추가하여이 새로운 기본을 선택 할 수 있습니다. 이 새로운 최적화를 비활성화하지 않는 것이 매우 좋습니다. Moment.js의 크기를 크게 줄입니다.</p>
<h3 id="update-usage-of-routerevents"><code>router.events</code>의 업데이트 사용</h3>
<p>렌더링 중 <code>router.events</code>에 액세스하는 경우, Next.js 11 <code>router.events</code>은 사전 렌더링 중 더 이상 제공되지 않습니다. <code>useEffect</code>에서 <code>router.events</code>에 액세스 할 수 있습니다.</p>
<pre data-lang="js"><code>useEffect(() =&gt; {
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
}, [router])</code></pre>
<p><code>router.router.events</code>을 사용한다면, 내부 속성이 공개되지 않은 경우 <code>router.events</code>를 사용해야 합니다.</p>
<h2 id="react-16-to-17">React 16에서 17로</h2>
<p><code>React</code> 17는 더 넓은 <code>React</code> 생태계에 long-time Next.js 기능을 제공하는 새로운 <a href="https://reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html">JSX Transform</a>을 도입했습니다. JSX를 사용할 때 'react'에서 <code>React</code>를 가져올 필요가 없습니다. <code>React</code> 17 Next.js를 사용하면 자동으로 새로운 변환을 사용합니다. 이 변환은 <code>React</code> 변수의 글로벌을 만들지 않습니다. 이전 Next.js 구현의 무인화 부작용이 없었습니다. codemod는 실수로 <code>React</code>를 사용하지 않고 자동으로 수정할 수 있습니다. <a href="#/docs/pages/guides/upgrading/codemods#add-missing-react-import">↗ codemod is available</a></p>
<p>대부분의 애플리케이션은 이미 React의 최신 버전을 사용하고 있습니다. Next.js 11 는 최소 React 버전이 17.0.2로 업데이트되었습니다.</p>
<p>다음 명령을 실행할 수 있습니다.</p>
<pre data-lang=""><code>npm install react@latest react-dom@latest</code></pre>
<p>또는 <code>yarn</code>를 사용:</p>
<pre data-lang=""><code>yarn add react@latest react-dom@latest</code></pre>
`,
  en: `<p>To upgrade to version 11, run the following command:</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@11 react@17 react-dom@17</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@11 react@17 react-dom@17</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm up next@11 react@17 react-dom@17</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@11 react@17 react-dom@17</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their corresponding versions.</p>
</blockquote>
<h3 id="webpack-5">Webpack 5</h3>
<p>Webpack 5 is now the default for all Next.js applications. If you did not have a custom webpack configuration, your application is already using webpack 5. If you do have a custom webpack configuration, you can refer to the <a href="https://nextjs.org/docs/messages/webpack5">Next.js webpack 5 documentation</a> for upgrade guidance.</p>
<h3 id="cleaning-the-distdir-is-now-a-default">Cleaning the <code>distDir</code> is now a default</h3>
<p>The build output directory (defaults to <code>.next</code>) is now cleared by default except for the Next.js caches. You can refer to <a href="https://github.com/vercel/next.js/discussions/6009">the cleaning <code>distDir</code> RFC</a> for more information.</p>
<p>If your application was relying on this behavior previously you can disable the new default behavior by adding the <code>cleanDistDir: false</code> flag in <code>next.config.js</code>.</p>
<h3 id="port-is-now-supported-for-next-dev-and-next-start"><code>PORT</code> is now supported for <code>next dev</code> and <code>next start</code></h3>
<p>Next.js 11 supports the <code>PORT</code> environment variable to set the port the application runs on. Using <code>-p</code>/<code>--port</code> is still recommended but if you were prohibited from using <code>-p</code> in any way you can now use <code>PORT</code> as an alternative:</p>
<p>Example:</p>
<pre data-lang=""><code>PORT=4000 next start</code></pre>
<h3 id="nextconfigjs-customization-to-import-images"><code>next.config.js</code> customization to import images</h3>
<p>Next.js 11 supports static image imports with <code>next/image</code>. This new feature relies on being able to process image imports. If you previously added the <code>next-images</code> or <code>next-optimized-images</code> packages you can either move to the new built-in support using <code>next/image</code> or disable the feature:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    disableStaticImages: true,
  },
}</code></pre>
<h3 id="remove-supercomponentdidcatch-from-pages_appjs">Remove <code>super.componentDidCatch()</code> from <code>pages/_app.js</code></h3>
<p>The <code>next/app</code> component's <code>componentDidCatch</code> was deprecated in Next.js 9 as it's no longer needed and has since been a no-op. In Next.js 11, it was removed.</p>
<p>If your <code>pages/_app.js</code> has a custom <code>componentDidCatch</code> method you can remove <code>super.componentDidCatch</code> as it is no longer needed.</p>
<h3 id="remove-container-from-pages_appjs">Remove <code>Container</code> from <code>pages/_app.js</code></h3>
<p>This export was deprecated in Next.js 9 as it's no longer needed and has since been a no-op with a warning during development. In Next.js 11 it was removed.</p>
<p>If your <code>pages/_app.js</code> imports <code>Container</code> from <code>next/app</code> you can remove <code>Container</code> as it was removed. Learn more in <a href="https://nextjs.org/docs/messages/app-container-deprecated">the documentation</a>.</p>
<h3 id="remove-propsurl-usage-from-page-components">Remove <code>props.url</code> usage from page components</h3>
<p>This property was deprecated in Next.js 4 and has since shown a warning during development. With the introduction of <code>getStaticProps</code> / <code>getServerSideProps</code> these methods already disallowed the usage of <code>props.url</code>. In Next.js 11, it was removed completely.</p>
<p>You can learn more in <a href="https://nextjs.org/docs/messages/url-deprecated">the documentation</a>.</p>
<h3 id="remove-unsized-property-on-nextimage">Remove <code>unsized</code> property on <code>next/image</code></h3>
<p>The <code>unsized</code> property on <code>next/image</code> was deprecated in Next.js 10.0.1. You can use <code>layout="fill"</code> instead. In Next.js 11 <code>unsized</code> was removed.</p>
<h3 id="remove-modules-property-on-nextdynamic">Remove <code>modules</code> property on <code>next/dynamic</code></h3>
<p>The <code>modules</code> and <code>render</code> option for <code>next/dynamic</code> were deprecated in Next.js 9.5. This was done in order to make the <code>next/dynamic</code> API closer to <code>React.lazy</code>. In Next.js 11, the <code>modules</code> and <code>render</code> options were removed.</p>
<p>This option hasn't been mentioned in the documentation since Next.js 8 so it's less likely that your application is using it.</p>
<p>If your application does use <code>modules</code> and <code>render</code> you can refer to <a href="https://nextjs.org/docs/messages/next-dynamic-modules">the documentation</a>.</p>
<h3 id="remove-headrewind">Remove <code>Head.rewind</code></h3>
<p><code>Head.rewind</code> has been a no-op since Next.js 9.5, in Next.js 11 it was removed. You can safely remove your usage of <code>Head.rewind</code>.</p>
<h3 id="momentjs-locales-excluded-by-default">Moment.js locales excluded by default</h3>
<p>Moment.js includes translations for a lot of locales by default. Next.js now automatically excludes these locales by default to optimize bundle size for applications using Moment.js.</p>
<p>To load a specific locale use this snippet:</p>
<pre data-lang="js"><code>import moment from 'moment'
import 'moment/locale/ja'

moment.locale('ja')</code></pre>
<p>You can opt-out of this new default by adding <code>excludeDefaultMomentLocales: false</code> to <code>next.config.js</code> if you do not want the new behavior, do note it's highly recommended to not disable this new optimization as it significantly reduces the size of Moment.js.</p>
<h3 id="update-usage-of-routerevents">Update usage of <code>router.events</code></h3>
<p>In case you're accessing <code>router.events</code> during rendering, in Next.js 11 <code>router.events</code> is no longer provided during prerendering. Ensure you're accessing <code>router.events</code> in <code>useEffect</code>:</p>
<pre data-lang="js"><code>useEffect(() =&gt; {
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
}, [router])</code></pre>
<p>If your application uses <code>router.router.events</code> which was an internal property that was not public please make sure to use <code>router.events</code> as well.</p>
<h2 id="react-16-to-17">React 16 to 17</h2>
<p>React 17 introduced a new <a href="https://reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html">JSX Transform</a> that brings a long-time Next.js feature to the wider React ecosystem: Not having to <code>import React from 'react'</code> when using JSX. When using React 17 Next.js will automatically use the new transform. This transform does not make the <code>React</code> variable global, which was an unintended side-effect of the previous Next.js implementation. A <a href="#/docs/pages/guides/upgrading/codemods#add-missing-react-import">codemod is available</a> to automatically fix cases where you accidentally used <code>React</code> without importing it.</p>
<p>Most applications already use the latest version of React, with Next.js 11 the minimum React version has been updated to 17.0.2.</p>
<p>To upgrade you can run the following command:</p>
<pre data-lang=""><code>npm install react@latest react-dom@latest</code></pre>
<p>Or using <code>yarn</code>:</p>
<pre data-lang=""><code>yarn add react@latest react-dom@latest</code></pre>
`
})
