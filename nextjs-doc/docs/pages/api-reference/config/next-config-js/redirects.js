registerDocument("/docs/pages/api-reference/config/next-config-js/redirects", {
  ko: `<p>Redirects는 다른 목적지 경로로 들어오는 요청 경로를 리디렉션할 수 있습니다.</p>
<p><code>redirects</code>을 사용하려면 <code>next.config.js</code>의 <code>redirects</code> 키를 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
    ]
  },
}</code></pre>
<p><code>redirects</code>은 동기 또는 동기화 기능으로 정의 할 수 있습니다. <code>source</code>, <code>destination</code> 및 <code>permanent</code> 속성이있는 객체의 배열을 반환하거나 해결해야 합니다.</p>
<ul>
<li><code>source</code>은 들어오는 요청에 대한 일치하는 경로 패턴입니다. <a href="#/docs/pages/api-reference/config/next-config-js/redirects#path-matching">↗ path pattern</a></li>
<li><code>destination</code>는 경로로 가고 싶은 경로입니다.</li>
<li>영구적 또는 <code>false</code> - <code>true</code>가 클라이언트 / 검색 엔진을 지시하는 308 상태 코드를 사용하여 리디렉션을 캐시하는 경우 <code>false</code>가 임시 307 상태 코드를 사용하고 캐시되지 않는 경우.</li>
</ul>
<blockquote>
<p>왜 Next.js는 307 및 308을 사용합니까? 전통적으로 <code>302</code>은 임시 리디렉션을 위해 사용되었으며 영구 리디렉션을 위해 301 개의 브라우저가 원래 방법과 관계없이 리디렉션을 요청 방법을 변경했습니다. 예를 들어 브라우저가 <code>POST /v1/users</code>에 요청을 요청한 경우 위치 <code>/v2/users</code>로 <code>302</code>를 반환한 상태 코드가 반환된 경우, 이후 요청은 예상된 <code>POST /v2/users</code> 대신 <code>/v2/users</code>를 <code>GET</code>할 수 있습니다. Next.js는 307 임시 리디렉션을 사용하고 308 영구 리디렉션 상태 코드를 명시적으로 사용 된 요청 방법을 보존합니다.</p>
</blockquote>
<ul>
<li><code>basePath</code>: <code>false</code> 또는 <code>undefined</code> - <code>false</code>가 <code>basePath</code>이 일치할 때 포함되지 않은 경우, 외부 리디렉션에만 사용할 수 있습니다.</li>
<li><code>locale</code>: <code>false</code> 또는 <code>undefined</code> - <code>locale</code>이 일치할 때 포함되지 않아야 합니다.</li>
<li><code>has</code>은 <code>type</code>, <code>key</code> 및 <code>value</code> 속성을 가진 <code>has</code> 객체의 배열입니다. <a href="#/docs/pages/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">↗ has objects</a></li>
<li><code>missing</code>은 <code>type</code>, <code>key</code> 및 <code>value</code> 속성을 가진 <code>missing</code> 객체의 배열입니다. <a href="#/docs/pages/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">↗ missing objects</a></li>
</ul>
<p>Redirects는 페이지와 <code>/public</code> 파일을 포함하는 파일시스템의 앞에 검사됩니다.</p>
<p>페이지 라우터를 사용할 때 리디렉션은 클라이언트 측 라우팅 (<code>Link</code>, <code>router.push</code>)에 적용되지 않고 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>가 현재와 경로 일치합니다.</p>
<p>리다이렉트가 적용되면, 요청에서 제공되는 쿼리 값은 리다이렉트 대상을 통해 전달됩니다. 예를 들어, 다음 리다이렉트 구성을 참조하십시오.</p>
<pre data-lang="js"><code>{
  source: '/old-blog/:path*',
  destination: '/blog/:path*',
  permanent: false
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>source</code> 및 <code>destination</code> 경로의 경로 매개 변수에서 식민지 <code>:</code> 전에 앞으로 슬래시 <code>/</code>을 포함하도록 기억하십시오. 그렇지 않으면 경로는 리터 문자열로 처리되며 무한 리디렉션을 유발하는 위험을 실행합니다.</p>
</blockquote>
<p><code>/old-blog/post-1?hello=world</code>이 요청되면 클라이언트가 <code>/blog/post-1?hello=world</code>로 리디렉션됩니다.</p>
<h2 id="path-matching">Path Matching</h2>
<p>Redirects는 <code>source</code> 경로 케이스에 민감하게 일치하며 <code>next.config.js</code>는 케이스에 민감한 것을 만들 수있는 안정적인 옵션이 없습니다. 예를 들어 <code>/About</code>에서 <code>/about</code>로 리디렉션을 <code>/about</code>로 바꿔 놓고, 목적지가 스스로 리디렉션합니다. 을 읽고 헤더는 <code>source</code>과 동일한 방식으로 일치합니다. <a href="#/docs/app/api-reference/config/next-config-js/rewrites#path-matching">↗ Rewrites</a> <a href="#/docs/app/api-reference/config/next-config-js/headers#path-matching">↗ headers</a></p>
<p>예를 들어, 문자 케이스만 변경하는 리디렉션을 위해, 프록시에 리디렉션 <code>next.config.js</code> 규칙을 대체합니다. <code>request.nextUrl.pathname === '/About'</code>를 리디렉션하기 전에 체크하십시오. 더 낮은 케이스 경로가 페이지에 계속됩니다. <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">↗ redirect in Proxy</a></p>
<p>경로 일치는 허용됩니다, 예를 들어 <code>/old-blog/:slug</code>은 <code>/old-blog/first-post</code> (중요한 경로 없음)에 일치합니다 :</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/old-blog/:slug',
        destination: '/news/:slug', // Matched parameters can be used in the destination
        permanent: true,
      },
    ]
  },
}</code></pre>
<p>패턴 <code>/old-blog/:slug</code>은 <code>/old-blog/first-post</code> 및 <code>/old-blog/post-1</code>하지만 <code>/old-blog/a/b</code> (집중 경로 없음)과 일치합니다. 패턴은 시작에 고정됩니다 : <code>/old-blog/:slug</code>은 <code>/archive/old-blog/first-post</code>과 일치하지 않습니다.</p>
<p>매개 변수에 modifier를 사용할 수 있습니다: <code>*</code> (zero 또는 더 많은), <code>+</code> (하나 이상), <code>?</code> (zero 또는 하나). 예를 들어, <code>/blog/:slug*</code> 일치 <code>/blog</code>, <code>/blog/a</code>, <code>/blog/a/b/c</code>.</p>
<p><a href="https://github.com/pillarjs/path-to-regexp">path-to-regexp</a> 문서에 더 자세한 내용을 읽어 보세요.</p>
<h3 id="wildcard-path-matching">Wildcard Path Matching</h3>
<p>와일드 카드 경로와 일치하려면 매개 변수가 <code>*</code>을 사용 할 수 있습니다. 예를 들어 <code>/blog/:slug*</code>는 <code>/blog/a/b/c/d/hello-world</code>과 일치합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/blog/:slug*',
        destination: '/news/:slug*', // Matched parameters can be used in the destination
        permanent: true,
      },
    ]
  },
}</code></pre>
<h3 id="regex-path-matching">Regex Path Matching</h3>
<p>regex 경로에 일치하려면 매개 변수 후에괄호에서 regex를 감싸 할 수 있습니다. 예를 들어 <code>/post/:slug(\\\\d{1,})</code>은 <code>/post/123</code>과 일치하지만 <code>/post/abc</code>가 아닙니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/post/:slug(\\\\d{1,})',
        destination: '/news/:slug', // Matched parameters can be used in the destination
        permanent: false,
      },
    ]
  },
}</code></pre>
<p>다음 문자 <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>:</code>, <code>*</code>, <code>+</code>, <code>?</code>는 regex 경로 일치에 사용, 그래서 소스에서 사용 할 때 비 특별 값으로 그들은 <code>\\\\</code>를 추가하여 탈출해야<code>:</code></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        // this will match \`/english(default)/something\` being requested
        source: '/english\\\\(default\\\\)/:slug',
        destination: '/en-us/:slug',
        permanent: false,
      },
    ]
  },
}</code></pre>
<h2 id="header-cookie-and-query-matching">Header, Cookie 및 Query Matching</h2>
<p>헤더, 쿠키, 쿼리 값이 <code>has</code> 필드에 일치하거나 <code>missing</code> 필드에 일치하지 않는 경우 리디렉션 만 일치합니다. <code>source</code> 및 모든 <code>has</code> 항목 모두 일치해야하며 모든 <code>missing</code> 항목은 리디렉션에 일치하지 않아야합니다.</p>
<p><code>has</code> 및 <code>missing</code> 항목은 다음 필드를 가질 수 있습니다.</p>
<ul>
<li><code>type</code>: <code>String</code> - <code>header</code>, <code>cookie</code>, <code>host</code> 또는 <code>query</code> 중 하나이어야 합니다.</li>
<li><code>key</code>: <code>String</code> - 선택된 유형에서 <code>key</code>은 상대를 일치시킵니다.</li>
<li><code>value</code>: <code>String</code> 또는 <code>undefined</code> - 값을 체크하려면, 어떤 값이 일치하지 않으면. 문자열과 같은 regex는 값의 특정 부분을 캡처 할 수 있습니다, 예를 들어, 값이 먼저 (?&lt;paramName&gt;.*)은 첫 번째로 사용되며, 두 번째는 다음과 같은 대상에서 사용 될 것입니다 <code>:paramName</code>.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      // if the header \`x-redirect-me\` is present,
      // this redirect will be applied
      {
        source: '/:path((?!another-page$).*)',
        has: [
          {
            type: 'header',
            key: 'x-redirect-me',
          },
        ],
        permanent: false,
        destination: '/another-page',
      },
      // if the header \`x-do-not-redirect\` is present,
      // this redirect will NOT be applied
      {
        source: '/:path((?!another-page$).*)',
        missing: [
          {
            type: 'header',
            key: 'x-do-not-redirect',
          },
        ],
        permanent: false,
        destination: '/another-page',
      },
      // if the source, query, and cookie are matched,
      // this redirect will be applied
      {
        source: '/specific/:path*',
        has: [
          {
            type: 'query',
            key: 'page',
            // the page value will not be available in the
            // destination since value is provided and doesn't
            // use a named capture group e.g. (?&lt;page&gt;home)
            value: 'home',
          },
          {
            type: 'cookie',
            key: 'authorized',
            value: 'true',
          },
        ],
        permanent: false,
        destination: '/another/:path*',
      },
      // if the header \`x-authorized\` is present and
      // contains a matching value, this redirect will be applied
      {
        source: '/',
        has: [
          {
            type: 'header',
            key: 'x-authorized',
            value: '(?&lt;authorized&gt;yes|true)',
          },
        ],
        permanent: false,
        destination: '/home?authorized=:authorized',
      },
      // if the host is \`example.com\`,
      // this redirect will be applied
      {
        source: '/:path((?!another-page$).*)',
        has: [
          {
            type: 'host',
            value: 'example.com',
          },
        ],
        permanent: false,
        destination: '/another-page',
      },
    ]
  },
}</code></pre>
<h3 id="redirects-with-basepath-support">BasePath 지원과 Redirects</h3>
<p><code>basePath</code>를 활용하면 각 소스와 목적지를 리디렉션하여 <code>basePath</code>를 추가하면 <code>basePath</code>를 자동으로 접목합니다. 리디렉션에 false를 추가합니다. <a href="#/docs/app/api-reference/config/next-config-js/basePath">↗ basePath support</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',

  redirects() {
    return [
      {
        source: '/with-basePath', // automatically becomes /docs/with-basePath
        destination: '/another', // automatically becomes /docs/another
        permanent: false,
      },
      {
        // does not add /docs since basePath: false is set
        source: '/without-basePath',
        destination: 'https://example.com',
        basePath: false,
        permanent: false,
      },
    ]
  },
}</code></pre>
<h3 id="redirects-with-i18n-support">i18n 지원과 Redirects</h3>
<p><code>i18n</code>을 리디렉션으로 <code>source</code> 및 <code>destination</code>를 레버링하면 <code>locales</code>를 리디렉션에 추가할 수 없는 <code>locale: false</code>를 핸들링할 수 있습니다. <code>locale: false</code>가 사용되면 <code>source</code> 및 <code>destination</code>을 로컬로 접어 올바르게 일치해야 합니다. <a href="#/docs/pages/guides/internationalization">↗ i18n support</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en', 'fr', 'de'],
    defaultLocale: 'en',
  },

  redirects() {
    return [
      {
        source: '/with-locale', // automatically handles all locales
        destination: '/another', // automatically passes the locale on
        permanent: false,
      },
      {
        // does not handle locales automatically since locale: false is set
        source: '/nl/with-locale-manual',
        destination: '/nl/another',
        locale: false,
        permanent: false,
      },
      {
        // this matches '/' since \`en\` is the defaultLocale
        source: '/en',
        destination: '/en/another',
        locale: false,
        permanent: false,
      },
      // it's possible to match all locales even when locale: false is set
      {
        source: '/:locale/page',
        destination: '/en/newpage',
        permanent: false,
        locale: false,
      },
      {
        // this gets converted to /(en|fr|de)/(.*) so will not match the top-level
        // \`/\` or \`/fr\` routes like /:path* would
        source: '/(.*)',
        destination: '/another',
        permanent: false,
      },
    ]
  },
}</code></pre>
<p>일부 드문 경우, 이전 HTTP 클라이언트에 대한 사용자 정의 상태 코드를 올바르게 리디렉션 할 필요가 있습니다. 이 경우 <code>permanent</code> 속성 대신 <code>statusCode</code> 속성을 사용할 수 있지만 둘 다 없습니다. IE11 호환성을 보장하려면 <code>Refresh</code> 헤더는 308 상태 코드에 자동으로 추가됩니다.</p>
<h2 id="other-redirects">다른 Redirects</h2>
<ul>
<li>API 경로 및 경로 핸들러 내부, 수신 요청에 따라 리디렉션 할 수 있습니다. <a href="#/docs/pages/building-your-application/routing/api-routes">↗ API 라우트</a> <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 및 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a> 내부는 요청시 특정 페이지를 리디렉션 할 수 있습니다.</li>
</ul>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.3.0</code></td>
<td><code>missing</code> 추가.</td>
</tr>
<tr>
<td><code>v10.2.0</code></td>
<td><code>has</code> 추가.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td><code>redirects</code> 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>Redirects allow you to redirect an incoming request path to a different destination path.</p>
<p>To use redirects you can use the <code>redirects</code> key in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
    ]
  },
}</code></pre>
<p><code>redirects</code> can be defined as a synchronous or async function. It should return, or resolve to, an array of objects with <code>source</code>, <code>destination</code>, and <code>permanent</code> properties:</p>
<ul>
<li><code>source</code> is the <a href="#/docs/pages/api-reference/config/next-config-js/redirects#path-matching">path pattern</a> to match against the incoming request.</li>
<li><code>destination</code> is the path you want to route to.</li>
<li><code>permanent</code> <code>true</code> or <code>false</code> - if <code>true</code> will use the 308 status code which instructs clients/search engines to cache the redirect forever, if <code>false</code> will use the 307 status code which is temporary and is not cached.</li>
</ul>
<blockquote>
<p><strong>Why does Next.js use 307 and 308?</strong> Traditionally a 302 was used for a temporary redirect, and a 301 for a permanent redirect, but many browsers changed the request method of the redirect to <code>GET</code>, regardless of the original method. For example, if the browser made a request to <code>POST /v1/users</code> which returned status code <code>302</code> with location <code>/v2/users</code>, the subsequent request might be <code>GET /v2/users</code> instead of the expected <code>POST /v2/users</code>. Next.js uses the 307 temporary redirect, and 308 permanent redirect status codes to explicitly preserve the request method used.</p>
</blockquote>
<ul>
<li><code>basePath</code>: <code>false</code> or <code>undefined</code> - if false the <code>basePath</code> won't be included when matching, can be used for external redirects only.</li>
<li><code>locale</code>: <code>false</code> or <code>undefined</code> - whether the locale should not be included when matching.</li>
<li><code>has</code> is an array of <a href="#/docs/pages/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">has objects</a> with the <code>type</code>, <code>key</code> and <code>value</code> properties.</li>
<li><code>missing</code> is an array of <a href="#/docs/pages/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">missing objects</a> with the <code>type</code>, <code>key</code> and <code>value</code> properties.</li>
</ul>
<p>Redirects are checked before the filesystem which includes pages and <code>/public</code> files.</p>
<p>When using the Pages Router, redirects are not applied to client-side routing (<code>Link</code>, <code>router.push</code>) unless <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> is present and matches the path.</p>
<p>When a redirect is applied, any query values provided in the request will be passed through to the redirect destination. For example, see the following redirect configuration:</p>
<pre data-lang="js"><code>{
  source: '/old-blog/:path*',
  destination: '/blog/:path*',
  permanent: false
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Remember to include the forward slash <code>/</code> before the colon <code>:</code> in path parameters of the <code>source</code> and <code>destination</code> paths, otherwise the path will be treated as a literal string and you run the risk of causing infinite redirects.</p>
</blockquote>
<p>When <code>/old-blog/post-1?hello=world</code> is requested, the client will be redirected to <code>/blog/post-1?hello=world</code>.</p>
<h2 id="path-matching">Path Matching</h2>
<p>Redirects match the <code>source</code> path case-insensitively, and <code>next.config.js</code> has no stable option to make them case-sensitive. For example, a redirect from <code>/About</code> to <code>/about</code> also matches <code>/about</code>, so the destination redirects to itself. <a href="#/docs/app/api-reference/config/next-config-js/rewrites#path-matching">Rewrites</a> and <a href="#/docs/app/api-reference/config/next-config-js/headers#path-matching">headers</a> match their <code>source</code> the same way.</p>
<p>To match one exact spelling, for example a redirect that only changes letter case, replace the <code>next.config.js</code> rule with a <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">redirect in Proxy</a>. Check <code>request.nextUrl.pathname === '/About'</code> before redirecting so the lowercase path continues to the page.</p>
<p>Path matches are allowed, for example <code>/old-blog/:slug</code> will match <code>/old-blog/first-post</code> (no nested paths):</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/old-blog/:slug',
        destination: '/news/:slug', // Matched parameters can be used in the destination
        permanent: true,
      },
    ]
  },
}</code></pre>
<p>The pattern <code>/old-blog/:slug</code> matches <code>/old-blog/first-post</code> and <code>/old-blog/post-1</code> but not <code>/old-blog/a/b</code> (no nested paths). Patterns are anchored to the start: <code>/old-blog/:slug</code> will not match <code>/archive/old-blog/first-post</code>.</p>
<p>You can use modifiers on parameters: <code>*</code> (zero or more), <code>+</code> (one or more), <code>?</code> (zero or one). For example, <code>/blog/:slug*</code> matches <code>/blog</code>, <code>/blog/a</code>, and <code>/blog/a/b/c</code>.</p>
<p>Read more details on <a href="https://github.com/pillarjs/path-to-regexp">path-to-regexp</a> documentation.</p>
<h3 id="wildcard-path-matching">Wildcard Path Matching</h3>
<p>To match a wildcard path you can use <code>*</code> after a parameter, for example <code>/blog/:slug*</code> will match <code>/blog/a/b/c/d/hello-world</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/blog/:slug*',
        destination: '/news/:slug*', // Matched parameters can be used in the destination
        permanent: true,
      },
    ]
  },
}</code></pre>
<h3 id="regex-path-matching">Regex Path Matching</h3>
<p>To match a regex path you can wrap the regex in parentheses after a parameter, for example <code>/post/:slug(\\\\d{1,})</code> will match <code>/post/123</code> but not <code>/post/abc</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        source: '/post/:slug(\\\\d{1,})',
        destination: '/news/:slug', // Matched parameters can be used in the destination
        permanent: false,
      },
    ]
  },
}</code></pre>
<p>The following characters <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>:</code>, <code>*</code>, <code>+</code>, <code>?</code> are used for regex path matching, so when used in the <code>source</code> as non-special values they must be escaped by adding <code>\\\\</code> before them:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      {
        // this will match \`/english(default)/something\` being requested
        source: '/english\\\\(default\\\\)/:slug',
        destination: '/en-us/:slug',
        permanent: false,
      },
    ]
  },
}</code></pre>
<h2 id="header-cookie-and-query-matching">Header, Cookie, and Query Matching</h2>
<p>To only match a redirect when header, cookie, or query values also match the <code>has</code> field or don't match the <code>missing</code> field can be used. Both the <code>source</code> and all <code>has</code> items must match and all <code>missing</code> items must not match for the redirect to be applied.</p>
<p><code>has</code> and <code>missing</code> items can have the following fields:</p>
<ul>
<li><code>type</code>: <code>String</code> - must be either <code>header</code>, <code>cookie</code>, <code>host</code>, or <code>query</code>.</li>
<li><code>key</code>: <code>String</code> - the key from the selected type to match against.</li>
<li><code>value</code>: <code>String</code> or <code>undefined</code> - the value to check for, if undefined any value will match. A regex like string can be used to capture a specific part of the value, e.g. if the value <code>first-(?&lt;paramName&gt;.*)</code> is used for <code>first-second</code> then <code>second</code> will be usable in the destination with <code>:paramName</code>.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  redirects() {
    return [
      // if the header \`x-redirect-me\` is present,
      // this redirect will be applied
      {
        source: '/:path((?!another-page$).*)',
        has: [
          {
            type: 'header',
            key: 'x-redirect-me',
          },
        ],
        permanent: false,
        destination: '/another-page',
      },
      // if the header \`x-do-not-redirect\` is present,
      // this redirect will NOT be applied
      {
        source: '/:path((?!another-page$).*)',
        missing: [
          {
            type: 'header',
            key: 'x-do-not-redirect',
          },
        ],
        permanent: false,
        destination: '/another-page',
      },
      // if the source, query, and cookie are matched,
      // this redirect will be applied
      {
        source: '/specific/:path*',
        has: [
          {
            type: 'query',
            key: 'page',
            // the page value will not be available in the
            // destination since value is provided and doesn't
            // use a named capture group e.g. (?&lt;page&gt;home)
            value: 'home',
          },
          {
            type: 'cookie',
            key: 'authorized',
            value: 'true',
          },
        ],
        permanent: false,
        destination: '/another/:path*',
      },
      // if the header \`x-authorized\` is present and
      // contains a matching value, this redirect will be applied
      {
        source: '/',
        has: [
          {
            type: 'header',
            key: 'x-authorized',
            value: '(?&lt;authorized&gt;yes|true)',
          },
        ],
        permanent: false,
        destination: '/home?authorized=:authorized',
      },
      // if the host is \`example.com\`,
      // this redirect will be applied
      {
        source: '/:path((?!another-page$).*)',
        has: [
          {
            type: 'host',
            value: 'example.com',
          },
        ],
        permanent: false,
        destination: '/another-page',
      },
    ]
  },
}</code></pre>
<h3 id="redirects-with-basepath-support">Redirects with basePath support</h3>
<p>When leveraging <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code> support</a> with redirects each <code>source</code> and <code>destination</code> is automatically prefixed with the <code>basePath</code> unless you add <code>basePath: false</code> to the redirect:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',

  redirects() {
    return [
      {
        source: '/with-basePath', // automatically becomes /docs/with-basePath
        destination: '/another', // automatically becomes /docs/another
        permanent: false,
      },
      {
        // does not add /docs since basePath: false is set
        source: '/without-basePath',
        destination: 'https://example.com',
        basePath: false,
        permanent: false,
      },
    ]
  },
}</code></pre>
<h3 id="redirects-with-i18n-support">Redirects with i18n support</h3>
<p>When leveraging <a href="#/docs/pages/guides/internationalization"><code>i18n</code> support</a> with redirects each <code>source</code> and <code>destination</code> is automatically prefixed to handle the configured <code>locales</code> unless you add <code>locale: false</code> to the redirect. If <code>locale: false</code> is used you must prefix the <code>source</code> and <code>destination</code> with a locale for it to be matched correctly.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en', 'fr', 'de'],
    defaultLocale: 'en',
  },

  redirects() {
    return [
      {
        source: '/with-locale', // automatically handles all locales
        destination: '/another', // automatically passes the locale on
        permanent: false,
      },
      {
        // does not handle locales automatically since locale: false is set
        source: '/nl/with-locale-manual',
        destination: '/nl/another',
        locale: false,
        permanent: false,
      },
      {
        // this matches '/' since \`en\` is the defaultLocale
        source: '/en',
        destination: '/en/another',
        locale: false,
        permanent: false,
      },
      // it's possible to match all locales even when locale: false is set
      {
        source: '/:locale/page',
        destination: '/en/newpage',
        permanent: false,
        locale: false,
      },
      {
        // this gets converted to /(en|fr|de)/(.*) so will not match the top-level
        // \`/\` or \`/fr\` routes like /:path* would
        source: '/(.*)',
        destination: '/another',
        permanent: false,
      },
    ]
  },
}</code></pre>
<p>In some rare cases, you might need to assign a custom status code for older HTTP Clients to properly redirect. In these cases, you can use the <code>statusCode</code> property instead of the <code>permanent</code> property, but not both. To ensure IE11 compatibility, a <code>Refresh</code> header is automatically added for the 308 status code.</p>
<h2 id="other-redirects">Other Redirects</h2>
<ul>
<li>Inside <a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a> and <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, you can redirect based on the incoming request.</li>
<li>Inside <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> and <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>, you can redirect specific pages at request-time.</li>
</ul>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.3.0</code></td>
<td><code>missing</code> added.</td>
</tr>
<tr>
<td><code>v10.2.0</code></td>
<td><code>has</code> added.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td><code>redirects</code> added.</td>
</tr>
</tbody></table>
`
})
