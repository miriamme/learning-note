registerDocument("/docs/pages/building-your-application/data-fetching", {
  ko: `<p>Next.js에서 데이터 fetching은 애플리케이션의 사용 사례에 따라 다른 방식으로 콘텐츠를 렌더링 할 수 있습니다. 이 기능은 Server-side Rendering 또는 Static Generation과 사전 렌더링, Incremental Static Regeneration와 함께 실행 또는 생성 콘텐츠가 포함되어 있습니다.</p>
<h2 id="examples">예제</h2>
<ul>
<li>Agility CMS 예제 (<a href="https://next-blog-agilitycms.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-agilitycms">↗ Agility CMS Example</a></li>
<li>Builder.io 예제 (<a href="https://cms-builder-io.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-builder-io">↗ Builder.io Example</a></li>
<li>ButterCMS 예제 (<a href="https://next-blog-buttercms.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-buttercms">↗ ButterCMS Example</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-contentful">Contentful Example</a> (<a href="https://app-router-contentful.vercel.app/">Demo</a>)</li>
<li>Cosmic 예제 (<a href="https://next-blog-cosmic.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-cosmic">↗ Cosmic Example</a></li>
<li>DatoCMS 예제 (<a href="https://next-blog-datocms.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-datocms">↗ DatoCMS Example</a></li>
<li>DotCMS 예제 (<a href="https://nextjs-dotcms-blog.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-dotcms">↗ DotCMS Example</a></li>
<li>Drupal 예제 (<a href="https://cms-drupal.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-drupal">↗ Drupal Example</a></li>
<li>Enterspeed 예제 (<a href="https://next-blog-demo.enterspeed.com/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-enterspeed">↗ Enterspeed Example</a></li>
<li>GraphCMS 예제 (<a href="https://next-blog-graphcms.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-graphcms">↗ GraphCMS Example</a></li>
<li>Keystone 예제 (<a href="https://nextjs-keystone-demo.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-keystonejs-embedded">↗ Keystone Example</a></li>
<li>Kontent.ai 예제 (<a href="https://next-blog-kontent-ai.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-kontent-ai">↗ Kontent.ai Example</a></li>
<li>Makeswift 예제 (<a href="https://nextjs-makeswift-example.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-makeswift">↗ Makeswift Example</a></li>
<li>Plasmic 예제 (<a href="https://nextjs-plasmic-example.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-plasmic">↗ Plasmic Example</a></li>
<li>Prepr 예제 (<a href="https://next-blog-prepr.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-prepr">↗ Prepr Example</a></li>
<li>Prismic 예제 (<a href="https://next-blog-prismic.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-prismic">↗ Prismic Example</a></li>
<li>Sanity 예제 (<a href="https://next-blog.sanity.build/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-sanity">↗ Sanity Example</a></li>
<li>Sitecore XM Cloud 예제 (<a href="https://vercel-sitecore-xmcloud-demo.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-sitecore-xmcloud">↗ Sitecore XM Cloud Example</a></li>
<li>Storyblok 예제 (<a href="https://next-blog-storyblok.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-storyblok">↗ Storyblok Example</a></li>
<li>끈적한 예제 (<a href="https://next-blog-strapi.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-strapi">↗ Strapi Example</a></li>
<li>TakeShape 예제 (<a href="https://next-blog-takeshape.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-takeshape">↗ TakeShape Example</a></li>
<li>Tina 예제 (<a href="https://cms-tina-example.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-tina">↗ Tina Example</a></li>
<li>Umbraco 예제 (<a href="https://nextjs-umbraco-sample-blog.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-umbraco">↗ Umbraco Example</a></li>
<li>Umbraco Heartcore 예제 (<a href="https://next-blog-umbraco-heartcore.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-umbraco-heartcore">↗ Umbraco Heartcore Example</a></li>
<li>Webiny 예제 (<a href="https://webiny-headlesscms-nextjs-example.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-webiny">↗ Webiny Example</a></li>
<li>WordPress 예제 (<a href="https://next-blog-wordpress.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/cms-wordpress">↗ WordPress Example</a></li>
<li>블로그 스타터 예제 (<a href="https://next-blog-starter.vercel.app/">Demo</a>) <a href="https://github.com/vercel/next.js/tree/canary/examples/blog-starter">↗ Blog Starter Example</a></li>
<li><a href="https://react-tweet.vercel.app/">Static Tweet (Demo)</a></li>
</ul>
<ul>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>: Fetch data를 생성하고 \`getStaticProps\`로 정적 페이지를 생성합니다. Next.js에서 데이터 fetching에 대한 자세한 내용을 알아보십시오.</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-paths">getStaticPaths</a>: Fetch data를 생성하고 \`getStaticPaths\`로 정적 페이지를 생성합니다. Next.js에서 데이터 fetching에 대한 자세한 내용을 알아보십시오.</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>: \`getServerSideProps\`와 각 요청에 대한 Fetch 데이터.</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/client-side">Client-side Fetching</a>: 클라이언트 측 데이터 fetching에 대해 알아보세요. SWR를 사용하는 방법, 캐싱, 재검증, 포커스 트래킹, 간격에 대한 정제를 처리하는 데이터 fetching React Hook 라이브러리.</li>
</ul>
`,
  en: `<p>Data fetching in Next.js allows you to render your content in different ways, depending on your application's use case. These include prerendering with <strong>Server-side Rendering</strong> or <strong>Static Generation</strong>, and updating or creating content at runtime with <strong>Incremental Static Regeneration</strong>.</p>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-agilitycms">Agility CMS Example</a> (<a href="https://next-blog-agilitycms.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-builder-io">Builder.io Example</a> (<a href="https://cms-builder-io.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-buttercms">ButterCMS Example</a> (<a href="https://next-blog-buttercms.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-contentful">Contentful Example</a> (<a href="https://app-router-contentful.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-cosmic">Cosmic Example</a> (<a href="https://next-blog-cosmic.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-datocms">DatoCMS Example</a> (<a href="https://next-blog-datocms.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-dotcms">DotCMS Example</a> (<a href="https://nextjs-dotcms-blog.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-drupal">Drupal Example</a> (<a href="https://cms-drupal.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-enterspeed">Enterspeed Example</a> (<a href="https://next-blog-demo.enterspeed.com/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-graphcms">GraphCMS Example</a> (<a href="https://next-blog-graphcms.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-keystonejs-embedded">Keystone Example</a> (<a href="https://nextjs-keystone-demo.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-kontent-ai">Kontent.ai Example</a> (<a href="https://next-blog-kontent-ai.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-makeswift">Makeswift Example</a> (<a href="https://nextjs-makeswift-example.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-plasmic">Plasmic Example</a> (<a href="https://nextjs-plasmic-example.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-prepr">Prepr Example</a> (<a href="https://next-blog-prepr.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-prismic">Prismic Example</a> (<a href="https://next-blog-prismic.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-sanity">Sanity Example</a> (<a href="https://next-blog.sanity.build/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-sitecore-xmcloud">Sitecore XM Cloud Example</a> (<a href="https://vercel-sitecore-xmcloud-demo.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-storyblok">Storyblok Example</a> (<a href="https://next-blog-storyblok.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-strapi">Strapi Example</a> (<a href="https://next-blog-strapi.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-takeshape">TakeShape Example</a> (<a href="https://next-blog-takeshape.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-tina">Tina Example</a> (<a href="https://cms-tina-example.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-umbraco">Umbraco Example</a> (<a href="https://nextjs-umbraco-sample-blog.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-umbraco-heartcore">Umbraco Heartcore Example</a> (<a href="https://next-blog-umbraco-heartcore.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-webiny">Webiny Example</a> (<a href="https://webiny-headlesscms-nextjs-example.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/cms-wordpress">WordPress Example</a> (<a href="https://next-blog-wordpress.vercel.app/">Demo</a>)</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/blog-starter">Blog Starter Example</a> (<a href="https://next-blog-starter.vercel.app/">Demo</a>)</li>
<li><a href="https://react-tweet.vercel.app/">Static Tweet (Demo)</a></li>
</ul>
<ul>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>: Fetch data and generate static pages with \`getStaticProps\`. Learn more about this API for data fetching in Next.js.</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-paths">getStaticPaths</a>: Fetch data and generate static pages with \`getStaticPaths\`. Learn more about this API for data fetching in Next.js.</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>: Fetch data on each request with \`getServerSideProps\`.</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/client-side">Client-side Fetching</a>: Learn about client-side data fetching, and how to use SWR, a data fetching React Hook library that handles caching, revalidation, focus tracking, refetching on interval and more.</li>
</ul>
`
})
