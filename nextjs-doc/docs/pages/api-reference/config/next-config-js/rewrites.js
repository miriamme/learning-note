registerDocument("/docs/pages/api-reference/config/next-config-js/rewrites", {
  ko: `<p>을 읽을 수 있습니다. 들어오는 요청 경로에 다른 목적지 경로.</p>
<p>URL 프록시와 마스크로 동작을 묶어 대상 경로가 나타나면, 사이트의 위치가 변경되지 않습니다. 대조적으로 리디렉션은 새로운 페이지로 다시 시작하고 URL 변경을 표시합니다. <a href="#/docs/pages/api-reference/config/next-config-js/redirects">↗ redirects</a></p>
<p><code>rewrites</code>을 사용하려면 <code>next.config.js</code>의 <code>rewrites</code> 키를 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/about',
        destination: '/',
      },
    ]
  },
}</code></pre>
<p>을 읽는 클라이언트 측 여정에 적용됩니다. 위의 예에서 <code>&lt;Link href="/about"&gt;</code>로 탐색하는 것은 <code>/about</code>로 URL을 유지하면서 <code>/</code>에서 콘텐츠를 제공합니다.</p>
<p><code>rewrites</code>은 동기 또는 동기화 기능으로 정의 할 수 있습니다. <code>source</code> 및 <code>destination</code> 속성을 가진 객체를 보유하거나, 배열 또는 배열 (아래 참조)의 객체를 반환하거나 해결해야 합니다.</p>
<ul>
<li><code>source</code>: <code>String</code> - 들어오는 요청 경로 패턴입니다.</li>
<li><code>destination</code>: <code>String</code>는 경로로 이동할 수 있는 경로입니다.</li>
<li><code>basePath</code>: <code>false</code> 또는 <code>undefined</code> - <code>false</code>가 <code>basePath</code>이 일치할 때 포함되지 않은 경우, 외부 리깅에만 사용할 수 있습니다.</li>
<li><code>locale</code>: <code>false</code> 또는 <code>undefined</code> - <code>locale</code>이 일치할 때 포함되지 않아야 합니다.</li>
<li><code>has</code>은 <code>type</code>, <code>key</code> 및 <code>value</code> 속성을 가진 <code>has</code> 객체의 배열입니다. <a href="#/docs/pages/api-reference/config/next-config-js/rewrites#header-cookie-and-query-matching">↗ has objects</a></li>
<li><code>missing</code>은 <code>type</code>, <code>key</code> 및 <code>value</code> 속성을 가진 <code>missing</code> 객체의 배열입니다. <a href="#/docs/pages/api-reference/config/next-config-js/rewrites#header-cookie-and-query-matching">↗ missing objects</a></li>
</ul>
<p><code>rewrites</code> 함수가 배열을 반환하면 <code>rewrites</code>는 파일시스템(페이지 및 <code>/public</code> 파일)을 확인한 후 동적 경로의 앞에 적용됩니다. <code>rewrites</code> 함수가 특정 모양과 배열의 객체를 반환하면, 이 동작은 <code>v10.1</code>의 Next.js:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return {
      beforeFiles: [
        // These rewrites are checked after headers/redirects
        // and before all files including _next/static and public files which
        // allows overriding page files
        {
          source: '/some-page',
          destination: '/somewhere-else',
          has: [{ type: 'query', key: 'overrideMe' }],
        },
      ],
      afterFiles: [
        // These rewrites are checked after pages/public files
        // are checked but before dynamic routes
        {
          source: '/non-existent',
          destination: '/somewhere-else',
        },
      ],
      fallback: [
        // These rewrites are checked after both pages/public files
        // and dynamic routes are checked
        {
          source: '/:path*',
          destination: \`https://my-old-site.com/:path*\`,
        },
      ],
    }
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>beforeFiles</code>에서 다시 쓰기는 소스 일치 후 파일 시스템 / 역학 경로 즉시 확인하지 않습니다, 그들은 모든 <code>beforeFiles</code>이 체크되어 때까지 계속.</p>
</blockquote>
<p>Next.js 경로는 다음과 같습니다.</p>
<ol>
<li>헤더는 체크/applied <a href="#/docs/pages/api-reference/config/next-config-js/headers">↗ headers</a></li>
<li>리다이렉트/applied <a href="#/docs/pages/api-reference/config/next-config-js/redirects">↗ redirects</a></li>
<li><code>beforeFiles</code> 리깅: 각 항목에 대 한, <code>source</code> 요청 일치 하는 경우, <code>destination</code>에 rewritten.</li>
<li><a href="#/docs/pages/api-reference/file-conventions/public-folder">public directory</a>, <code>_next/static</code> 파일 및 비동기 페이지의 정적 파일이 체크/예약</li>
<li><code>afterFiles</code> 리쓰기 주문에서 시도. <code>source</code>가 요청을 일치하면 <code>destination</code>에 리쓰기됩니다. 정적 파일, 페이지 또는 동적 경로로 해결하는 첫 번째 리쓰기가 제공됩니다.</li>
<li>동적 경로 (예, <code>pages/blog/[slug].tsx</code>)는 현재 경로에 대한 일치</li>
<li><code>fallback</code> <code>rewrites</code>는 체크/응용되고, 이것은 404 페이지를 렌더링하기 전에 적용되고 동적 경로/모든 정적 자산이 검사된 후. <code>fallback</code>: <code>getStaticPaths</code>에서 true/'blocking'을 사용하는 경우 <code>fallback</code> <code>rewrites</code>는 <code>next.config.js</code>에서 정의되지 않습니다. <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">↗ fallback: true/'blocking'</a></li>
</ol>
<h2 id="rewrite-parameters">Rewrite 매개 변수</h2>
<p>매개변수를 다시 씁니다 때 매개변수는 매개변수의 아무도 <code>destination</code>에서 사용되지 않는 경우에 기본적으로 쿼리에서 전달될 것입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/old-about/:path*',
        destination: '/about', // The :path parameter isn't used here so will be automatically passed in the query
      },
    ]
  },
}</code></pre>
<p>매개변수가 대상에서 사용되지 않은 경우 매개변수의 아무도 쿼리에서 자동으로 전달됩니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/docs/:path*',
        destination: '/:path*', // The :path parameter is used here so will not be automatically passed in the query
      },
    ]
  },
}</code></pre>
<p><code>destination</code>에 쿼리를 지정하여 <code>destination</code>에 이미 사용되어 쿼리에서 수동으로 매개 변수를 전달할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/:first/:second',
        destination: '/:first?second=:second',
        // Since the :first parameter is used in the destination the :second parameter
        // will not automatically be added in the query although we can manually add it
        // as shown above
      },
    ]
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">자동 정적 최적화</a> 또는 재 작성에서 임펄스를 미리 렌더링하는 정적 페이지는 하이드레이션 후 클라이언트에 멸망되며 쿼리에 제공됩니다. <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">↗ prerendering</a></p>
</blockquote>
<h2 id="path-matching">Path Matching</h2>
<p>을 읽는 소스 경로 case-insensitively in <code>beforeFiles</code>, <code>afterFiles</code>, 그리고 <code>fallback</code>, 그리고 <code>next.config.js</code>는 그 경우 감지를 할 수 있는 안정적인 옵션이 없습니다. 예를 들어, 소스 <code>/blog/:slug</code>도 일치 <code>/Blog/first-post</code> 및 <code>/BLOG/first-post</code>와 다시 쓰기.</p>
<p>한 가지 정확한 맞춤법과 일치하려면 <code>request.nextUrl.pathname</code>을 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 확인하고 <code>NextResponse.rewrite()</code>를 호출하십시오.</p>
<p>경로 일치는 허용됩니다, 예를 들어 <code>/blog/:slug</code>은 <code>/blog/first-post</code> (중요한 경로 없음)에 일치합니다 :</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/blog/:slug',
        destination: '/news/:slug', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<p>패턴 <code>/blog/:slug</code>은 <code>/blog/first-post</code> 및 <code>/blog/post-1</code>하지만 <code>/blog/a/b</code> (집중 경로 없음)과 일치합니다. 패턴은 시작에 고정됩니다 : <code>/blog/:slug</code>은 <code>/archive/blog/first-post</code>과 일치하지 않습니다.</p>
<p>매개 변수에 modifier를 사용할 수 있습니다: <code>*</code> (zero 또는 더 많은), <code>+</code> (하나 이상), <code>?</code> (zero 또는 하나). 예를 들어, <code>/blog/:slug*</code> 일치 <code>/blog</code>, <code>/blog/a</code>, <code>/blog/a/b/c</code>.</p>
<p><a href="https://github.com/pillarjs/path-to-regexp">path-to-regexp</a> 문서에 더 자세한 내용을 읽어 보세요.</p>
<h3 id="wildcard-path-matching">Wildcard Path Matching</h3>
<p>와일드 카드 경로와 일치하려면 매개 변수가 <code>*</code>을 사용 할 수 있습니다. 예를 들어 <code>/blog/:slug*</code>는 <code>/blog/a/b/c/d/hello-world</code>과 일치합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/blog/:slug*',
        destination: '/news/:slug*', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<h3 id="regex-path-matching">Regex Path Matching</h3>
<p>regex 경로와 일치하려면 매개 변수 후에 모체에서 regex를 감싸 할 수 있습니다. 예를 들어 <code>/blog/:slug(\\\\d{1,})</code>은 <code>/blog/123</code>과 일치하지만 <code>/blog/abc</code>가 아닙니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/old-blog/:post(\\\\d{1,})',
        destination: '/blog/:post', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<p>다음 문자 <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>[</code>, <code>]</code>, <code>|</code>, <code>\\</code>, <code>^</code>, <code>.</code>, <code>:</code>, <code>*</code>, <code>+</code>, <code>-</code>, <code>?</code>, <code>$</code>는 regex 경로 일치에 사용, 그래서 소스에서 사용 할 때 그들은 <code>\\\\</code>를 추가하여 탈출해야<code>:</code></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        // this will match \`/english(default)/something\` being requested
        source: '/english\\\\(default\\\\)/:slug',
        destination: '/en-us/:slug',
      },
    ]
  },
}</code></pre>
<h2 id="header-cookie-and-query-matching">Header, Cookie 및 Query Matching</h2>
<p>헤더, 쿠키, 쿼리 값이 <code>has</code> 필드에 일치하거나 <code>missing</code> 필드에 일치 할 때 다시 쓰기 만 일치 할 수 있습니다. <code>source</code> 및 모든 <code>has</code> 항목 모두 일치해야하며 모든 <code>missing</code> 항목은 적용 할 재 작성에 일치하지 않아야합니다.</p>
<p><code>has</code> 및 <code>missing</code> 항목은 다음 필드를 가질 수 있습니다.</p>
<ul>
<li><code>type</code>: <code>String</code> - <code>header</code>, <code>cookie</code>, <code>host</code> 또는 <code>query</code> 중 하나이어야 합니다.</li>
<li><code>key</code>: <code>String</code> - 선택된 유형에서 <code>key</code>은 상대를 일치시킵니다.</li>
<li><code>value</code>: <code>String</code> 또는 <code>undefined</code> - 값을 체크하려면, 어떤 값이 일치하지 않으면. 문자열과 같은 regex는 값의 특정 부분을 캡처 할 수 있습니다, 예를 들어, 값이 먼저 (?&lt;paramName&gt;.*)은 첫 번째로 사용되며, 두 번째는 다음과 같은 대상에서 사용 될 것입니다 <code>:paramName</code>.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      // if the header \`x-rewrite-me\` is present,
      // this rewrite will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-rewrite-me',
          },
        ],
        destination: '/another-page',
      },
      // if the header \`x-rewrite-me\` is not present,
      // this rewrite will be applied
      {
        source: '/:path*',
        missing: [
          {
            type: 'header',
            key: 'x-rewrite-me',
          },
        ],
        destination: '/another-page',
      },
      // if the source, query, and cookie are matched,
      // this rewrite will be applied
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
        destination: '/:path*/home',
      },
      // if the header \`x-authorized\` is present and
      // contains a matching value, this rewrite will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-authorized',
            value: '(?&lt;authorized&gt;yes|true)',
          },
        ],
        destination: '/home?authorized=:authorized',
      },
      // if the host is \`example.com\`,
      // this rewrite will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'example.com',
          },
        ],
        destination: '/another-page',
      },
    ]
  },
}</code></pre>
<h2 id="rewriting-to-an-external-url">외부 URL에 대한 재 작성</h2>
<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-zones">여러 영역에서</a></li>
</ul>
<p>을 읽을 수 있습니다 외부 URL. 이것은 특히 다음을 incrementally 채택에 유용합니다. 다음은 <code>/blog</code> 을 읽을 수 있는 예입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/blog',
        destination: 'https://example.com/blog',
      },
      {
        source: '/blog/:slug',
        destination: 'https://example.com/blog/:slug', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<p><code>trailingSlash: true</code>을 사용한다면 <code>source</code> 매개 변수의 트레일 스래시를 삽입해야 합니다. <code>destination</code> 서버가 트레일 스래시를 기대하면 <code>destination</code> 매개 변수에 포함되어야합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
  rewrites() {
    return [
      {
        source: '/blog/',
        destination: 'https://example.com/blog/',
      },
      {
        source: '/blog/:path*/',
        destination: 'https://example.com/blog/:path*/',
      },
    ]
  },
}</code></pre>
<h3 id="incremental-adoption-of-nextjs">Next.js의 증가적 채택</h3>
<p>다음이 있습니다.js는 다음을 확인한 후 기존 웹 사이트에 프록시를 다시 떨어질 수 있습니다. Next.js 경로.</p>
<p>다음 페이지에 더 많은 페이지를 마이그레이션 할 때 설정을 다시 작성하지 않아도됩니다.js</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return {
      fallback: [
        {
          source: '/:path*',
          destination: \`https://custom-routes-proxying-endpoint.vercel.app/:path*\`,
        },
      ],
    }
  },
}</code></pre>
<h3 id="rewrites-with-basepath-support">BasePath 지원으로 다시 쓰기</h3>
<p><code>basePath</code> 지원이 각 <code>source</code> 및 <code>destination</code>를 다시 작성하면 <code>basePath</code>과 자동으로 <code>basePath: false</code>을 다시 작성할 수 없게 됩니다. <a href="#/docs/app/api-reference/config/next-config-js/basePath">↗ basePath support</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',

  rewrites() {
    return [
      {
        source: '/with-basePath', // automatically becomes /docs/with-basePath
        destination: '/another', // automatically becomes /docs/another
      },
      {
        // does not add /docs to /without-basePath since basePath: false is set
        // Note: this cannot be used for internal rewrites e.g. \`destination: '/another'\`
        source: '/without-basePath',
        destination: 'https://example.com',
        basePath: false,
      },
    ]
  },
}</code></pre>
<h3 id="rewrites-with-i18n-support">i18n 지원으로 다시 쓰기</h3>
<p><code>i18n</code> 지원이 각 <code>source</code> 및 <code>destination</code>를 다시 작성하면 <code>locales</code>를 핸들링하는 것을 자동으로 접목하여 <code>locale: false</code>를 다시 작성할 수 있습니다. <code>locale: false</code>가 사용되면 <code>source</code> 및 <code>destination</code>을 로컬로 접어 올바르게 일치해야 합니다. <a href="#/docs/pages/guides/internationalization">↗ i18n support</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en', 'fr', 'de'],
    defaultLocale: 'en',
  },

  rewrites() {
    return [
      {
        source: '/with-locale', // automatically handles all locales
        destination: '/another', // automatically passes the locale on
      },
      {
        // does not handle locales automatically since locale: false is set
        source: '/nl/with-locale-manual',
        destination: '/nl/another',
        locale: false,
      },
      {
        // this matches '/' since \`en\` is the defaultLocale
        source: '/en',
        destination: '/en/another',
        locale: false,
      },
      {
        // it's possible to match all locales even when locale: false is set
        source: '/:locale/api-alias/:path*',
        destination: '/api/:path*',
        locale: false,
      },
      {
        // this gets converted to /(en|fr|de)/(.*) so will not match the top-level
        // \`/\` or \`/fr\` routes like /:path* would
        source: '/(.*)',
        destination: '/another',
      },
    ]
  },
}</code></pre>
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
<td>헤더 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>Rewrites allow you to map an incoming request path to a different destination path.</p>
<p>Rewrites act as a URL proxy and mask the destination path, making it appear the user hasn't changed their location on the site. In contrast, <a href="#/docs/pages/api-reference/config/next-config-js/redirects">redirects</a> will reroute to a new page and show the URL changes.</p>
<p>To use rewrites you can use the <code>rewrites</code> key in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/about',
        destination: '/',
      },
    ]
  },
}</code></pre>
<p>Rewrites are applied to client-side routing. In the example above, navigating to <code>&lt;Link href="/about"&gt;</code> will serve content from <code>/</code> while keeping the URL as <code>/about</code>.</p>
<p><code>rewrites</code> can be defined as a synchronous or async function. It should return, or resolve to, either an array or an object of arrays (see below) holding objects with <code>source</code> and <code>destination</code> properties:</p>
<ul>
<li><code>source</code>: <code>String</code> - is the incoming request path pattern.</li>
<li><code>destination</code>: <code>String</code> is the path you want to route to.</li>
<li><code>basePath</code>: <code>false</code> or <code>undefined</code> - if false the basePath won't be included when matching, can be used for external rewrites only.</li>
<li><code>locale</code>: <code>false</code> or <code>undefined</code> - whether the locale should not be included when matching.</li>
<li><code>has</code> is an array of <a href="#/docs/pages/api-reference/config/next-config-js/rewrites#header-cookie-and-query-matching">has objects</a> with the <code>type</code>, <code>key</code> and <code>value</code> properties.</li>
<li><code>missing</code> is an array of <a href="#/docs/pages/api-reference/config/next-config-js/rewrites#header-cookie-and-query-matching">missing objects</a> with the <code>type</code>, <code>key</code> and <code>value</code> properties.</li>
</ul>
<p>When the <code>rewrites</code> function returns an array, rewrites are applied after checking the filesystem (pages and <code>/public</code> files) and before dynamic routes. When the <code>rewrites</code> function returns an object of arrays with a specific shape, this behavior can be changed and more finely controlled, as of <code>v10.1</code> of Next.js:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return {
      beforeFiles: [
        // These rewrites are checked after headers/redirects
        // and before all files including _next/static and public files which
        // allows overriding page files
        {
          source: '/some-page',
          destination: '/somewhere-else',
          has: [{ type: 'query', key: 'overrideMe' }],
        },
      ],
      afterFiles: [
        // These rewrites are checked after pages/public files
        // are checked but before dynamic routes
        {
          source: '/non-existent',
          destination: '/somewhere-else',
        },
      ],
      fallback: [
        // These rewrites are checked after both pages/public files
        // and dynamic routes are checked
        {
          source: '/:path*',
          destination: \`https://my-old-site.com/:path*\`,
        },
      ],
    }
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>rewrites in <code>beforeFiles</code> do not check the filesystem/dynamic routes immediately after matching a source, they continue until all <code>beforeFiles</code> have been checked.</p>
</blockquote>
<p>The order Next.js routes are checked is:</p>
<ol>
<li><a href="#/docs/pages/api-reference/config/next-config-js/headers">headers</a> are checked/applied</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/redirects">redirects</a> are checked/applied</li>
<li><code>beforeFiles</code> rewrites: for each entry, if <code>source</code> matches the request, it's rewritten to <code>destination</code>.</li>
<li>static files from the <a href="#/docs/pages/api-reference/file-conventions/public-folder">public directory</a>, <code>_next/static</code> files, and non-dynamic pages are checked/served</li>
<li><code>afterFiles</code> rewrites are tried in order. If a <code>source</code> matches the request, it's rewritten to <code>destination</code>; the first rewrite that resolves to a static file, page, or dynamic route is served.</li>
<li>dynamic routes (e.g., <code>pages/blog/[slug].tsx</code>) are matched against the current path</li>
<li><code>fallback</code> rewrites are checked/applied, these are applied before rendering the 404 page and after dynamic routes/all static assets have been checked. If you use <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">fallback: true/'blocking'</a> in <code>getStaticPaths</code>, the fallback <code>rewrites</code> defined in your <code>next.config.js</code> will <em>not</em> be run.</li>
</ol>
<h2 id="rewrite-parameters">Rewrite parameters</h2>
<p>When using parameters in a rewrite the parameters will be passed in the query by default when none of the parameters are used in the <code>destination</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/old-about/:path*',
        destination: '/about', // The :path parameter isn't used here so will be automatically passed in the query
      },
    ]
  },
}</code></pre>
<p>If a parameter is used in the destination none of the parameters will be automatically passed in the query.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/docs/:path*',
        destination: '/:path*', // The :path parameter is used here so will not be automatically passed in the query
      },
    ]
  },
}</code></pre>
<p>You can still pass the parameters manually in the query if one is already used in the destination by specifying the query in the <code>destination</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/:first/:second',
        destination: '/:first?second=:second',
        // Since the :first parameter is used in the destination the :second parameter
        // will not automatically be added in the query although we can manually add it
        // as shown above
      },
    ]
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Static pages from <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">Automatic Static Optimization</a> or <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">prerendering</a> params from rewrites will be parsed on the client after hydration and provided in the query.</p>
</blockquote>
<h2 id="path-matching">Path Matching</h2>
<p>Rewrites match the <code>source</code> path case-insensitively in <code>beforeFiles</code>, <code>afterFiles</code>, and <code>fallback</code>, and <code>next.config.js</code> has no stable option to make them case-sensitive. For example, a rewrite with the source <code>/blog/:slug</code> also matches <code>/Blog/first-post</code> and <code>/BLOG/first-post</code>.</p>
<p>To match one exact spelling, check <code>request.nextUrl.pathname</code> in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> and call <code>NextResponse.rewrite()</code> there instead.</p>
<p>Path matches are allowed, for example <code>/blog/:slug</code> will match <code>/blog/first-post</code> (no nested paths):</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/blog/:slug',
        destination: '/news/:slug', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<p>The pattern <code>/blog/:slug</code> matches <code>/blog/first-post</code> and <code>/blog/post-1</code> but not <code>/blog/a/b</code> (no nested paths). Patterns are anchored to the start: <code>/blog/:slug</code> will not match <code>/archive/blog/first-post</code>.</p>
<p>You can use modifiers on parameters: <code>*</code> (zero or more), <code>+</code> (one or more), <code>?</code> (zero or one). For example, <code>/blog/:slug*</code> matches <code>/blog</code>, <code>/blog/a</code>, and <code>/blog/a/b/c</code>.</p>
<p>Read more details on <a href="https://github.com/pillarjs/path-to-regexp">path-to-regexp</a> documentation.</p>
<h3 id="wildcard-path-matching">Wildcard Path Matching</h3>
<p>To match a wildcard path you can use <code>*</code> after a parameter, for example <code>/blog/:slug*</code> will match <code>/blog/a/b/c/d/hello-world</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/blog/:slug*',
        destination: '/news/:slug*', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<h3 id="regex-path-matching">Regex Path Matching</h3>
<p>To match a regex path you can wrap the regex in parenthesis after a parameter, for example <code>/blog/:slug(\\\\d{1,})</code> will match <code>/blog/123</code> but not <code>/blog/abc</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/old-blog/:post(\\\\d{1,})',
        destination: '/blog/:post', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<p>The following characters <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>[</code>, <code>]</code>, <code>|</code>, <code>\\</code>, <code>^</code>, <code>.</code>, <code>:</code>, <code>*</code>, <code>+</code>, <code>-</code>, <code>?</code>, <code>$</code> are used for regex path matching, so when used in the <code>source</code> as non-special values they must be escaped by adding <code>\\\\</code> before them:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        // this will match \`/english(default)/something\` being requested
        source: '/english\\\\(default\\\\)/:slug',
        destination: '/en-us/:slug',
      },
    ]
  },
}</code></pre>
<h2 id="header-cookie-and-query-matching">Header, Cookie, and Query Matching</h2>
<p>To only match a rewrite when header, cookie, or query values also match the <code>has</code> field or don't match the <code>missing</code> field can be used. Both the <code>source</code> and all <code>has</code> items must match and all <code>missing</code> items must not match for the rewrite to be applied.</p>
<p><code>has</code> and <code>missing</code> items can have the following fields:</p>
<ul>
<li><code>type</code>: <code>String</code> - must be either <code>header</code>, <code>cookie</code>, <code>host</code>, or <code>query</code>.</li>
<li><code>key</code>: <code>String</code> - the key from the selected type to match against.</li>
<li><code>value</code>: <code>String</code> or <code>undefined</code> - the value to check for, if undefined any value will match. A regex like string can be used to capture a specific part of the value, e.g. if the value <code>first-(?&lt;paramName&gt;.*)</code> is used for <code>first-second</code> then <code>second</code> will be usable in the destination with <code>:paramName</code>.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      // if the header \`x-rewrite-me\` is present,
      // this rewrite will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-rewrite-me',
          },
        ],
        destination: '/another-page',
      },
      // if the header \`x-rewrite-me\` is not present,
      // this rewrite will be applied
      {
        source: '/:path*',
        missing: [
          {
            type: 'header',
            key: 'x-rewrite-me',
          },
        ],
        destination: '/another-page',
      },
      // if the source, query, and cookie are matched,
      // this rewrite will be applied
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
        destination: '/:path*/home',
      },
      // if the header \`x-authorized\` is present and
      // contains a matching value, this rewrite will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-authorized',
            value: '(?&lt;authorized&gt;yes|true)',
          },
        ],
        destination: '/home?authorized=:authorized',
      },
      // if the host is \`example.com\`,
      // this rewrite will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'example.com',
          },
        ],
        destination: '/another-page',
      },
    ]
  },
}</code></pre>
<h2 id="rewriting-to-an-external-url">Rewriting to an external URL</h2>
<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-zones">Using Multiple Zones</a></li>
</ul>
<p>Rewrites allow you to rewrite to an external URL. This is especially useful for incrementally adopting Next.js. The following is an example rewrite for redirecting the <code>/blog</code> route of your main app to an external site.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return [
      {
        source: '/blog',
        destination: 'https://example.com/blog',
      },
      {
        source: '/blog/:slug',
        destination: 'https://example.com/blog/:slug', // Matched parameters can be used in the destination
      },
    ]
  },
}</code></pre>
<p>If you're using <code>trailingSlash: true</code>, you also need to insert a trailing slash in the <code>source</code> parameter. If the destination server is also expecting a trailing slash it should be included in the <code>destination</code> parameter as well.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
  rewrites() {
    return [
      {
        source: '/blog/',
        destination: 'https://example.com/blog/',
      },
      {
        source: '/blog/:path*/',
        destination: 'https://example.com/blog/:path*/',
      },
    ]
  },
}</code></pre>
<h3 id="incremental-adoption-of-nextjs">Incremental adoption of Next.js</h3>
<p>You can also have Next.js fall back to proxying to an existing website after checking all Next.js routes.</p>
<p>This way you don't have to change the rewrites configuration when migrating more pages to Next.js</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  rewrites() {
    return {
      fallback: [
        {
          source: '/:path*',
          destination: \`https://custom-routes-proxying-endpoint.vercel.app/:path*\`,
        },
      ],
    }
  },
}</code></pre>
<h3 id="rewrites-with-basepath-support">Rewrites with basePath support</h3>
<p>When leveraging <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code> support</a> with rewrites each <code>source</code> and <code>destination</code> is automatically prefixed with the <code>basePath</code> unless you add <code>basePath: false</code> to the rewrite:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',

  rewrites() {
    return [
      {
        source: '/with-basePath', // automatically becomes /docs/with-basePath
        destination: '/another', // automatically becomes /docs/another
      },
      {
        // does not add /docs to /without-basePath since basePath: false is set
        // Note: this cannot be used for internal rewrites e.g. \`destination: '/another'\`
        source: '/without-basePath',
        destination: 'https://example.com',
        basePath: false,
      },
    ]
  },
}</code></pre>
<h3 id="rewrites-with-i18n-support">Rewrites with i18n support</h3>
<p>When leveraging <a href="#/docs/pages/guides/internationalization"><code>i18n</code> support</a> with rewrites each <code>source</code> and <code>destination</code> is automatically prefixed to handle the configured <code>locales</code> unless you add <code>locale: false</code> to the rewrite. If <code>locale: false</code> is used you must prefix the <code>source</code> and <code>destination</code> with a locale for it to be matched correctly.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en', 'fr', 'de'],
    defaultLocale: 'en',
  },

  rewrites() {
    return [
      {
        source: '/with-locale', // automatically handles all locales
        destination: '/another', // automatically passes the locale on
      },
      {
        // does not handle locales automatically since locale: false is set
        source: '/nl/with-locale-manual',
        destination: '/nl/another',
        locale: false,
      },
      {
        // this matches '/' since \`en\` is the defaultLocale
        source: '/en',
        destination: '/en/another',
        locale: false,
      },
      {
        // it's possible to match all locales even when locale: false is set
        source: '/:locale/api-alias/:path*',
        destination: '/api/:path*',
        locale: false,
      },
      {
        // this gets converted to /(en|fr|de)/(.*) so will not match the top-level
        // \`/\` or \`/fr\` routes like /:path* would
        source: '/(.*)',
        destination: '/another',
      },
    ]
  },
}</code></pre>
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
<td>Headers added.</td>
</tr>
</tbody></table>
`
})
