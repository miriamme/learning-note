registerDocument("/docs/pages/building-your-application/rendering", {
  ko: `<p>기본적으로, Next.js는 모든 페이지를 미리 렌더링합니다. 즉, Next.js는 클라이언트 측 JavaScript에 의해 수행 된 모든 것을 가지고 있지만, HTML을 생성한다는 것을 의미합니다. 우선 순위는 더 나은 성능과 SEO에서 발생할 수 있습니다.</p>
<p>각 생성된 HTML은 페이지에 필요한 최소한의 JavaScript 코드와 관련이 있습니다. 브라우저에 의해 페이지가 로드될 때, 자바스크립트 코드가 실행되고, 페이지가 완전히 대화형(이 프로세스는 React에서 하이드레이션라고 합니다)를 만듭니다. <a href="https://react.dev/reference/react-dom/client/hydrateRoot">↗ hydration</a></p>
<h3 id="prerendering">Prerendering</h3>
<p>Next.js에는 2가지 형태의 사전 렌더링이 있습니다. 정적 생성과 서버 측 렌더링. 차이점은 페이지에 HTML을 생성하는 경우입니다.</p>
<ul>
<li>정적 발생: HTML은 빌드 시간에 생성되며 각 요청에 재사용됩니다.</li>
<li>Server-side Rendering: HTML은 각 요청에 생성됩니다.</li>
</ul>
<p>중요하게, Next.js는 각 페이지에 사용하려는 양식을 미리 렌더링하는 것을 선택할 수 있습니다. 대부분의 페이지에 대한 Static Generation을 사용하여 "hybrid" Next.js 앱을 만들 수 있으며 Server-side Rendering을 사용하여 다른 사람들을 위해.</p>
<p>Server-side Rendering을 통해 Static Generation을 사용하는 것이 좋습니다. 정적 생성된 페이지는 성능 향상을 위한 추가 구성 없이 CDN에 의해 캐시될 수 있습니다. 그러나 일부 경우에 Server-side Rendering은 유일한 옵션이 될 수 있습니다.</p>
<p>또한, 정적 발생이나 Server-side Rendering과 함께 클라이언트 측 데이터를 fetching할 수 있습니다. 즉, 페이지의 일부 부분은 clientide JavaScript에 의해 완전히 렌더링 될 수 있습니다. 더 많은 것을 배우려면 <a href="#/docs/pages/building-your-application/data-fetching/client-side">Data Fetching</a> 문서를 살펴보십시오.</p>
<ul>
<li><a href="#/docs/pages/building-your-application/rendering/server-side-rendering">Server-side Rendering (SSR)</a>: 각 요청에 페이지 렌더링하기 위해 Server-side Rendering을 사용합니다.</li>
<li><a href="#/docs/pages/building-your-application/rendering/static-site-generation">Static Site Generation (SSG)</a>: 정적 사이트 생성 (SSG)을 사용하여 페이지가 빌드 시간에 미리 렌더링합니다.</li>
<li><a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">Automatic Static Optimization</a>: Next.js는 자동으로 앱을 활성화하여 언제든 정적 HTML이 될 수 있습니다. 어떻게 작동했는지 알아보세요.</li>
<li><a href="#/docs/pages/building-your-application/rendering/client-side-rendering">Client-side Rendering (CSR)</a>: 페이지 라우터에서 클라이언트 측 렌더링을 구현하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>By default, Next.js <strong>prerenders</strong> every page. This means that Next.js generates HTML for each page in advance, instead of having it all done by client-side JavaScript. Prerendering can result in better performance and SEO.</p>
<p>Each generated HTML is associated with minimal JavaScript code necessary for that page. When a page is loaded by the browser, its JavaScript code runs and makes the page fully interactive (this process is called <a href="https://react.dev/reference/react-dom/client/hydrateRoot">hydration</a> in React).</p>
<h3 id="prerendering">Prerendering</h3>
<p>Next.js has two forms of prerendering: <strong>Static Generation</strong> and <strong>Server-side Rendering</strong>. The difference is in <strong>when</strong> it generates the HTML for a page.</p>
<ul>
<li>Static Generation: The HTML is generated at <strong>build time</strong> and will be reused on each request.</li>
<li>Server-side Rendering: The HTML is generated on <strong>each request</strong>.</li>
</ul>
<p>Importantly, Next.js lets you choose which prerendering form you'd like to use for each page. You can create a "hybrid" Next.js app by using Static Generation for most pages and using Server-side Rendering for others.</p>
<p>We recommend using Static Generation over Server-side Rendering for performance reasons. Statically generated pages can be cached by CDN with no extra configuration to boost performance. However, in some cases, Server-side Rendering might be the only option.</p>
<p>You can also use client-side data fetching along with Static Generation or Server-side Rendering. That means some parts of a page can be rendered entirely by clientside JavaScript. To learn more, take a look at the <a href="#/docs/pages/building-your-application/data-fetching/client-side">Data Fetching</a> documentation.</p>
<ul>
<li><a href="#/docs/pages/building-your-application/rendering/server-side-rendering">Server-side Rendering (SSR)</a>: Use Server-side Rendering to render pages on each request.</li>
<li><a href="#/docs/pages/building-your-application/rendering/static-site-generation">Static Site Generation (SSG)</a>: Use Static Site Generation (SSG) to prerender pages at build time.</li>
<li><a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">Automatic Static Optimization</a>: Next.js automatically optimizes your app to be static HTML whenever possible. Learn how it works here.</li>
<li><a href="#/docs/pages/building-your-application/rendering/client-side-rendering">Client-side Rendering (CSR)</a>: Learn how to implement client-side rendering in the Pages Router.</li>
</ul>
`
})
