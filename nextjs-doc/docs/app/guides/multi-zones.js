registerDocument("/docs/app/guides/multi-zones", {
  ko: `<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-zones">영역과</a></li>
</ul>
<p>Multi-Zones는 도메인에 큰 애플리케이션을 분리하는 micro-frontends에 접근하는 접근 방식입니다. 이 애플리케이션에 다른 페이지와 관련이없는 페이지의 컬렉션이있을 때 유용합니다. 별도의 영역(즉, 별도의 애플리케이션)에 해당 페이지를 이동하면, 빌드 시간을 개선하고 지역 중 하나만 필요한 코드를 제거 할 수 있는 각 애플리케이션의 크기를 줄일 수 있습니다. 애플리케이션이 decoupled이기 때문에 Multi-Zones는 도메인에서 다른 애플리케이션을 통해 프레임워크의 자신의 선택을 사용할 수 있습니다.</p>
<p>예를 들어, 당신은 분할하려는 페이지의 다음 세트가 있다고 말하자 :</p>
<ul>
<li><code>/blog/*</code> 모든 블로그 게시물에 대 한</li>
<li><code>/dashboard/*</code> 사용자가 대쉬보드에 로그인할 때 모든 페이지에 대한</li>
<li><code>/*</code> 웹 사이트의 나머지는 다른 영역으로 덮지 않습니다.</li>
</ul>
<p>Multi-Zones 지원으로, 당신은 동일한 도메인에 제공 한 세 가지 애플리케이션을 만들 수 있으며 사용자와 동일하지만, 독립적으로 애플리케이션의 각각을 개발 및 배포 할 수 있습니다.</p>
<p><img alt="Three zones: A, B, C. Showing a hard navigation between routes from different zones, and soft navigations between routes within the same zone." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/multi-zones.png"/></p>
<p>동일한 영역의 페이지 사이에 탐색은 부드러운 탐색을 수행 할 것입니다, 페이지의 재로드가 필요없는 탐색. 예를 들어,이 다이어그램에서 <code>/</code>에서 <code>/products</code>로 탐색는 부드러운 탐색이 될 것입니다.</p>
<p><code>/</code>에서 <code>/dashboard</code>와 같은 다른 영역에서 페이지에 한 영역에서 페이지 탐색하면 현재 페이지의 리소스를 내리고 새로운 페이지의 리소스를로드하는 하드 탐색을 수행 할 수 있습니다. 자주 방문한 페이지는 같은 영역에서 열심히 탐색을 피하기 위해 살아야 합니다.</p>
<h2 id="how-to-define-a-zone">영역을 정의하는 방법</h2>
<p>A Zone은 다른 영역의 페이지와 정적 파일과 충돌을 방지하기 위해 AssetPrefix를 구성하는 일반 Next.js 애플리케이션입니다. <a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">↗ assetPrefix</a></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  assetPrefix: '/blog-static',
}</code></pre>
<p>JavaScript와 CSS와 같은 Next.js 자산은 <code>assetPrefix</code>과 접두사하여 다른 영역에서 자산과 충돌하지 않도록해야 합니다. 이 자산은 각 영역의 <code>/assetPrefix/_next/...</code> 아래에서 제공 될 것입니다.</p>
<p>다른 더 구체적인 영역으로 경로를 처리하는 기본 애플리케이션은 <code>assetPrefix</code>이 필요하지 않습니다.</p>
<p>Next.js 15보다 이전 버전에서는 정적 자산을 처리하는 추가 리깅이 필요할 수도 있습니다. 이것은 Next.js 15에서 더 이상 필요하지 않습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  assetPrefix: '/blog-static',
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/blog-static/_next/:path+',
          destination: '/_next/:path+',
        },
      ],
    }
  },
}</code></pre>
<h2 id="how-to-route-requests-to-the-right-zone">오른쪽 영역에 요청하는 방법</h2>
<p>Multi Zones set-up을 사용하면 다른 애플리케이션에 의해 제공됩니다. HTTP 프록시를 사용하여 이것을 할 수 있지만 Next.js 애플리케이션 중 하나도 전체 도메인의 요청을 경로로 사용할 수 있습니다.</p>
<p>Next.js 애플리케이션을 사용하여 올바른 영역으로 경로를 경로를 따라 <a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a>을 사용할 수 있습니다. 각 경로는 다른 영역에서 제공, 당신은 다른 영역의 도메인에 그 경로를 보내 의문 규칙을 추가 할 것입니다, 그리고 당신은 또한 정적 자산에 대한 요청을 다시 작성해야 합니다. 예를 들어</p>
<pre data-lang='js title="next.config.js"'><code>async rewrites() {
    return [
        {
            source: '/blog',
            destination: \`\${process.env.BLOG_DOMAIN}/blog\`,
        },
        {
            source: '/blog/:path+',
            destination: \`\${process.env.BLOG_DOMAIN}/blog/:path+\`,
        },
        {
            source: '/blog-static/:path+',
            destination: \`\${process.env.BLOG_DOMAIN}/blog-static/:path+\`,
        }
    ];
}</code></pre>
<p><code>destination</code>은 영역에서 제공 한 URL이 있어야, 계획 및 도메인을 포함. 이것은 영역의 생산 도메인에 포인트를해야, 하지만 그것은 또한 로컬 개발 <code>localhost</code>에 대한 요청을 경로에 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>URL 경로는 영역에 독특해야 합니다. 예를 들어, <code>/blog</code>을 제공하는 두 영역은 룰렛 충돌을 만들 것입니다.</p>
</blockquote>
<h3 id="routing-requests-using-proxy">프록시를 사용하여 루팅 요청</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a>을 통한 라우팅 요청은 요청시 대기 시간이 줄어들기 때문에, 프록시는 routing이 필요할 때도 동적 결정이 필요할 때도 사용할 수 있습니다. 예를 들어, 경로를 옮길 수 있는 경로를 결정하는 기능 플래그를 사용하는 경우 프록시를 사용할 수 있습니다.</p>
<pre data-lang='js title="proxy.js"'><code>export async function proxy(request) {
  const { pathname, search } = request.nextUrl
  if (pathname === '/your-path' &amp;&amp; myFeatureFlag.isEnabled()) {
    return NextResponse.rewrite(\`\${rewriteDomain}\${pathname}\${search}\`)
  }
}</code></pre>
<h2 id="linking-between-zones">영역 간의 연결</h2>
<p>다른 영역의 경로에 대한 링크는 Next.js <a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a> 컴포넌트 대신 태그를 사용해야 합니다. 다음은 Next.js가 prefetch 및 soft explore to <code>a</code>ny Rel<code>a</code>t p<code>a</code>th in <code>&lt;Link&gt;</code> 컴포넌트로 이동하려고하기 때문에 지역 전체에 작동하지 않습니다.</p>
<h2 id="sharing-code">공유 코드</h2>
<p>다른 영역을 만들 Next.js 애플리케이션은 어떤 저장소에 살고 있습니다. 그러나, 그것은 종종 <a href="https://en.wikipedia.org/wiki/Monorepo">monorepo</a>에서 코드를 쉽게 공유하는 데 이러한 영역을 넣어 편리합니다. 다른 저장소에 살고있는 영역, 코드도 공유 할 수 있습니다 공공 또는 개인 NPM 패키지.</p>
<p>다른 영역의 페이지가 다른 시간에 출시 될 수 있으므로, 기능 플래그는 다른 영역에서 unison에 기능을 활성화하거나 비활성화 할 수 있습니다.</p>
<h2 id="server-actions">Server Actions</h2>
<p>Multi-Zones를 사용하여 서버 동작을 사용할 때, 도메인에 직면한 사용자의 선호도를 허용해야 합니다. <code>next.config.js</code> 파일에서 다음 줄을 추가하십시오. <a href="#/docs/app/getting-started/mutating-data">↗ Server Actions</a></p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ['your-production-domain.com'],
    },
  },
}</code></pre>
<p>자세한 내용은 <a href="#/docs/app/api-reference/config/next-config-js/serverActions#allowedorigins">experimental.serverActions.allowedOrigins</a> 참조.</p>
`,
  en: `<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-zones">With Zones</a></li>
</ul>
<p>Multi-Zones are an approach to micro-frontends that separate a large application on a domain into smaller Next.js applications that each serve a set of paths. This is useful when there are collections of pages unrelated to the other pages in the application. By moving those pages to a separate zone (i.e., a separate application), you can reduce the size of each application which improves build times and removes code that is only necessary for one of the zones. Since applications are decoupled, Multi-Zones also allows other applications on the domain to use their own choice of framework.</p>
<p>For example, let's say you have the following set of pages that you would like to split up:</p>
<ul>
<li><code>/blog/*</code> for all blog posts</li>
<li><code>/dashboard/*</code> for all pages when the user is logged-in to the dashboard</li>
<li><code>/*</code> for the rest of your website not covered by other zones</li>
</ul>
<p>With Multi-Zones support, you can create three applications that all are served on the same domain and look the same to the user, but you can develop and deploy each of the applications independently.</p>
<p><img alt="Three zones: A, B, C. Showing a hard navigation between routes from different zones, and soft navigations between routes within the same zone." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/multi-zones.png"/></p>
<p>Navigating between pages in the same zone will perform soft navigations, a navigation that does not require reloading the page. For example, in this diagram, navigating from <code>/</code> to <code>/products</code> will be a soft navigation.</p>
<p>Navigating from a page in one zone to a page in another zone, such as from <code>/</code> to <code>/dashboard</code>, will perform a hard navigation, unloading the resources of the current page and loading the resources of the new page. Pages that are frequently visited together should live in the same zone to avoid hard navigations.</p>
<h2 id="how-to-define-a-zone">How to define a zone</h2>
<p>A zone is a normal Next.js application where you also configure an <a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">assetPrefix</a> to avoid conflicts with pages and static files in other zones.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  assetPrefix: '/blog-static',
}</code></pre>
<p>Next.js assets, such as JavaScript and CSS, will be prefixed with <code>assetPrefix</code> to make sure that they don't conflict with assets from other zones. These assets will be served under <code>/assetPrefix/_next/...</code> for each of the zones.</p>
<p>The default application handling all paths not routed to another more specific zone does not need an <code>assetPrefix</code>.</p>
<p>In versions older than Next.js 15, you may also need an additional rewrite to handle the static assets. This is no longer necessary in Next.js 15.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  assetPrefix: '/blog-static',
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/blog-static/_next/:path+',
          destination: '/_next/:path+',
        },
      ],
    }
  },
}</code></pre>
<h2 id="how-to-route-requests-to-the-right-zone">How to route requests to the right zone</h2>
<p>With the Multi Zones set-up, you need to route the paths to the correct zone since they are served by different applications. You can use any HTTP proxy to do this, but one of the Next.js applications can also be used to route requests for the entire domain.</p>
<p>To route to the correct zone using a Next.js application, you can use <a href="#/docs/app/api-reference/config/next-config-js/rewrites"><code>rewrites</code></a>. For each path served by a different zone, you would add a rewrite rule to send that path to the domain of the other zone, and you also need to rewrite the requests for the static assets. For example:</p>
<pre data-lang='js title="next.config.js"'><code>async rewrites() {
    return [
        {
            source: '/blog',
            destination: \`\${process.env.BLOG_DOMAIN}/blog\`,
        },
        {
            source: '/blog/:path+',
            destination: \`\${process.env.BLOG_DOMAIN}/blog/:path+\`,
        },
        {
            source: '/blog-static/:path+',
            destination: \`\${process.env.BLOG_DOMAIN}/blog-static/:path+\`,
        }
    ];
}</code></pre>
<p><code>destination</code> should be a URL that is served by the zone, including scheme and domain. This should point to the zone's production domain, but it can also be used to route requests to <code>localhost</code> in local development.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>URL paths should be unique to a zone. For example, two zones trying to serve <code>/blog</code> would create a routing conflict.</p>
</blockquote>
<h3 id="routing-requests-using-proxy">Routing requests using proxy</h3>
<p>Routing requests through <a href="#/docs/app/api-reference/config/next-config-js/rewrites"><code>rewrites</code></a> is recommended to minimize latency overhead for the requests, but proxy can also be used when there is a need for a dynamic decision when routing. For example, if you are using a feature flag to decide where a path should be routed such as during a migration, you can use proxy.</p>
<pre data-lang='js title="proxy.js"'><code>export async function proxy(request) {
  const { pathname, search } = request.nextUrl
  if (pathname === '/your-path' &amp;&amp; myFeatureFlag.isEnabled()) {
    return NextResponse.rewrite(\`\${rewriteDomain}\${pathname}\${search}\`)
  }
}</code></pre>
<h2 id="linking-between-zones">Linking between zones</h2>
<p>Links to paths in a different zone should use an <code>a</code> tag instead of the Next.js <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> component. This is because Next.js will try to prefetch and soft navigate to any relative path in <code>&lt;Link&gt;</code> component, which will not work across zones.</p>
<h2 id="sharing-code">Sharing code</h2>
<p>The Next.js applications that make up the different zones can live in any repository. However, it is often convenient to put these zones in a <a href="https://en.wikipedia.org/wiki/Monorepo">monorepo</a> to more easily share code. For zones that live in different repositories, code can also be shared using public or private NPM packages.</p>
<p>Since the pages in different zones may be released at different times, feature flags can be useful for enabling or disabling features in unison across the different zones.</p>
<h2 id="server-actions">Server Actions</h2>
<p>When using <a href="#/docs/app/getting-started/mutating-data">Server Actions</a> with Multi-Zones, you must explicitly allow the user-facing origin since your user facing domain may serve multiple applications. In your <code>next.config.js</code> file, add the following lines:</p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ['your-production-domain.com'],
    },
  },
}</code></pre>
<p>See <a href="#/docs/app/api-reference/config/next-config-js/serverActions#allowedorigins"><code>experimental.serverActions.allowedOrigins</code></a> for more information.</p>
`
})
