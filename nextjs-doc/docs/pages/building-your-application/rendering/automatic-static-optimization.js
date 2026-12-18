registerDocument("/docs/pages/building-your-application/rendering/automatic-static-optimization", {
  ko: `<p>Next.js는 자동으로 페이지가 정적 (이전)인지 확인하여 데이터 요구 사항을 차단하지 않는 경우를 결정합니다. 이 결정은 <code>getServerSideProps</code> 및 <code>getInitialProps</code>의 부재에 의해 이루어집니다.</p>
<p>이 기능은 차세대 서버 렌더링 및 statically 생성된 페이지를 포함하는 차세대 하이브리드 애플리케이션을 가능하게 합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Statically 생성된 페이지는 여전히 민감합니다. Next.js는 애플리케이션 클라이언트 측을 하이드레이션하여 전체 상호 작용을 제공합니다.</p>
</blockquote>
<p>이 기능의 주요 이점 중 하나는 최적화된 페이지가 서버 측 계산을 필요로 하지 않으며, 여러 CDN 위치에서 최종 사용자에게 즉시 스트리밍할 수 있습니다. 결과는 사용자를 위한 매우 빠른 선적 경험입니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p><code>getServerSideProps</code> 또는 <code>getInitialProps</code>가 페이지에 존재한다면, Next.js는 페이지에 주문한 다음, per-request(meaning <a href="#/docs/pages/building-your-application/rendering/server-side-rendering">Server-Side Rendering</a>)를 설정할 수 있습니다.</p>
<p>위의 경우, Next.js는 페이지가 정적 HTML을 미리 렌더링하여 자동으로 페이지를 최적화 할 것입니다.</p>
<p>우선, 라우터 <code>query</code> 객체는 <code>query</code> 정보가 이 단계에서 제공되지 않기 때문에 빈 것입니다. hydration 후, Next.js는 <code>query</code> 객체의 경로 매개 변수를 제공하기 위해 애플리케이션에 업데이트를 트리거합니다.</p>
<p>쿼리가 다른 렌더링을 트리거 한 후 업데이트 될 경우:</p>
<ul>
<li>은밀한 경로를 자랑합니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic-route</a></li>
<li>페이지는 URL에 있는 쿼리 값이 있습니다.</li>
<li>을 읽는 것은 <code>next.config.js</code>에서 구성되어 있기 때문에 <code>query</code>에서 파삭하고 제공 할 수 있는 매개 변수가 있을 수 있습니다. <a href="#/docs/pages/api-reference/config/next-config-js/rewrites">↗ Rewrites</a></li>
</ul>
<p>쿼리가 완전히 업데이트되고 사용할 준비가 된 경우 <code>isReady</code> 필드를 <a href="#/docs/pages/api-reference/functions/use-router#router-object">next/router</a>로 활용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>을 사용하는 페이지에 동적 경로로 추가 된 매개 변수는 항상 <code>query</code> 객체 내부에서 사용할 수 있습니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic routes</a></p>
</blockquote>
<p><code>next build</code>은 statically 최적화 된 페이지에 대한 <code>.html</code> 파일을 방출합니다. 예를 들어, 페이지 <code>pages/about.js</code>의 결과가 될 것입니다.</p>
<pre data-lang='bash title="Terminal"'><code>.next/server/pages/about.html</code></pre>
<p>그리고 <code>getServerSideProps</code>을 페이지에 추가하면, 다음 JavaScript가됩니다.</p>
<pre data-lang='bash title="Terminal"'><code>.next/server/pages/about.js</code></pre>
<h2 id="caveats">동굴</h2>
<ul>
<li><code>getInitialProps</code>로 사용자 정의 <code>App</code>이있는 경우이 최적화는 정적 발생없이 페이지에서 꺼집니다. <a href="#/docs/pages/building-your-application/routing/custom-app">↗ custom App</a> <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">↗ Static Generation</a></li>
<li><code>getInitialProps</code>로 <code>Document</code>을 사용자 정의하면 <code>ctx.req</code>가 페이지가 서버 측 렌더링되기 전에 정의된지 확인해야 합니다. <code>ctx.req</code>는 사전 렌더링 된 페이지에 <code>undefined</code>가 될 것입니다. <a href="#/docs/pages/building-your-application/routing/custom-document">↗ custom Document</a></li>
<li>라우터가 진정한 인더스트리 필드가 될 때까지 렌더링 트리의 다음 / 루트에 <code>asPath</code> 값을 사용하지 마십시오. 클라이언트에 <code>asPath</code>만 알고 있는 정체되는 최적화된 페이지는 서버가 아닌, 그래서 그것을 버팀목으로 사용하여 잘못될 수 있습니다. Active-class-name 예제는 prop로 <code>asPath</code>를 사용하는 방법을 보여줍니다. <a href="#/docs/pages/api-reference/functions/use-router#router-object">↗ next/router</a> <a href="https://github.com/vercel/next.js/tree/canary/examples/active-class-name">↗ active-class-name example</a></li>
</ul>
`,
  en: `<p>Next.js automatically determines that a page is static (can be prerendered) if it has no blocking data requirements. This determination is made by the absence of <code>getServerSideProps</code> and <code>getInitialProps</code> in the page.</p>
<p>This feature allows Next.js to emit hybrid applications that contain <strong>both server-rendered and statically generated pages</strong>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Statically generated pages are still reactive. Next.js will hydrate your application client-side to give it full interactivity.</p>
</blockquote>
<p>One of the main benefits of this feature is that optimized pages require no server-side computation, and can be instantly streamed to the end-user from multiple CDN locations. The result is an <em>ultra fast</em> loading experience for your users.</p>
<h2 id="how-it-works">How it works</h2>
<p>If <code>getServerSideProps</code> or <code>getInitialProps</code> is present in a page, Next.js will switch to render the page on-demand, per-request (meaning <a href="#/docs/pages/building-your-application/rendering/server-side-rendering">Server-Side Rendering</a>).</p>
<p>If the above is not the case, Next.js will <strong>statically optimize</strong> your page automatically by prerendering the page to static HTML.</p>
<p>During prerendering, the router's <code>query</code> object will be empty since we do not have <code>query</code> information to provide during this phase. After hydration, Next.js will trigger an update to your application to provide the route parameters in the <code>query</code> object.</p>
<p>The cases where the query will be updated after hydration triggering another render are:</p>
<ul>
<li>The page is a <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic-route</a>.</li>
<li>The page has query values in the URL.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/rewrites">Rewrites</a> are configured in your <code>next.config.js</code> since these can have parameters that may need to be parsed and provided in the <code>query</code>.</li>
</ul>
<p>To be able to distinguish if the query is fully updated and ready for use, you can leverage the <code>isReady</code> field on <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>next/router</code></a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Parameters added with <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic routes</a> to a page that's using <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> will always be available inside the <code>query</code> object.</p>
</blockquote>
<p><code>next build</code> will emit <code>.html</code> files for statically optimized pages. For example, the result for the page <code>pages/about.js</code> would be:</p>
<pre data-lang='bash title="Terminal"'><code>.next/server/pages/about.html</code></pre>
<p>And if you add <code>getServerSideProps</code> to the page, it will then be JavaScript, like so:</p>
<pre data-lang='bash title="Terminal"'><code>.next/server/pages/about.js</code></pre>
<h2 id="caveats">Caveats</h2>
<ul>
<li>If you have a <a href="#/docs/pages/building-your-application/routing/custom-app">custom <code>App</code></a> with <code>getInitialProps</code> then this optimization will be turned off in pages without <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">Static Generation</a>.</li>
<li>If you have a <a href="#/docs/pages/building-your-application/routing/custom-document">custom <code>Document</code></a> with <code>getInitialProps</code> be sure you check if <code>ctx.req</code> is defined before assuming the page is server-side rendered. <code>ctx.req</code> will be <code>undefined</code> for pages that are prerendered.</li>
<li>Avoid using the <code>asPath</code> value on <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>next/router</code></a> in the rendering tree until the router's <code>isReady</code> field is <code>true</code>. Statically optimized pages only know <code>asPath</code> on the client and not the server, so using it as a prop may lead to mismatch errors. The <a href="https://github.com/vercel/next.js/tree/canary/examples/active-class-name"><code>active-class-name</code> example</a> demonstrates one way to use <code>asPath</code> as a prop.</li>
</ul>
`
})
