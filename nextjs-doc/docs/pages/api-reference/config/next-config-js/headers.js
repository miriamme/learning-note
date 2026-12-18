registerDocument("/docs/pages/api-reference/config/next-config-js/headers", {
  ko: `<p>헤더는 주어진 경로에 들어오는 요청에 응답에 사용자 지정 HTTP 헤더를 설정할 수 있습니다.</p>
<p>custom HTTP 헤더를 설정하려면 다음의 헤더 키를 사용할 수 있습니다.config.js:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/about',
        headers: [
          {
            key: 'x-custom-header',
            value: 'my custom header value',
          },
          {
            key: 'x-another-custom-header',
            value: 'my other custom header value',
          },
        ],
      },
    ]
  },
}</code></pre>
<p><code>headers</code>은 동기 또는 동기화 기능으로 정의 할 수 있습니다. <code>source</code> 및 <code>headers</code> 속성이있는 객체의 배열을 반환하거나 해결해야 합니다.</p>
<ul>
<li><code>source</code>는 수신 요청 경로 패턴입니다.</li>
<li><code>headers</code>은 <code>key</code> 및 <code>value</code> 속성과 함께 응답 헤더 객체의 배열입니다.</li>
<li><code>basePath</code>: <code>false</code> 또는 <code>undefined</code> - <code>false</code>가 <code>basePath</code>이 일치할 때 포함되지 않은 경우, 외부 리깅에만 사용할 수 있습니다.</li>
<li><code>locale</code>: <code>false</code> 또는 <code>undefined</code> - <code>locale</code>이 일치할 때 포함되지 않아야 합니다.</li>
<li><code>has</code>은 <code>type</code>, <code>key</code> 및 <code>value</code> 속성을 가진 <code>has</code> 객체의 배열입니다. <a href="#/docs/pages/api-reference/config/next-config-js/headers#header-cookie-and-query-matching">↗ has objects</a></li>
<li><code>missing</code>은 <code>type</code>, <code>key</code> 및 <code>value</code> 속성을 가진 <code>missing</code> 객체의 배열입니다. <a href="#/docs/pages/api-reference/config/next-config-js/headers#header-cookie-and-query-matching">↗ missing objects</a></li>
</ul>
<p>헤더는 페이지와 <code>/public</code> 파일을 포함하는 파일시스템의 앞에 체크됩니다.</p>
<h2 id="header-overriding-behavior">Header Overriding Behavior</h2>
<p>두 개의 헤더가 동일한 경로와 동일한 헤더 키를 설정하면, 마지막 헤더 키가 첫 번째를 무시합니다. 아래 헤더를 사용하여, path <code>/hello</code>는 세계가 되는 마지막 헤더 값으로 세계가 되고 있는 헤더 <code>x-hello</code>에서 결과를 얻을 것이다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'x-hello',
            value: 'there',
          },
        ],
      },
      {
        source: '/hello',
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="path-matching">Path Matching</h2>
<p>헤더는 <code>source</code> 경로 케이스에 민감하게 일치하며 <code>next.config.js</code>는 케이스에 민감한 것을 만들 수있는 안정적인 옵션이 없습니다. 예를 들어 <code>source</code> <code>/blog/:slug</code>를 가진 헤더는 <code>/Blog/first-post</code> 및 <code>/BLOG/first-post</code>에 설정됩니다.</p>
<p>정확한 맞춤법과 일치하려면 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 <code>request.nextUrl.pathname</code>을 확인하고 대신 응답에 헤더를 설정합니다.</p>
<p>경로 일치는 허용됩니다, 예를 들어 <code>/blog/:slug</code>은 <code>/blog/first-post</code> (중요한 경로 없음)에 일치합니다 :</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/blog/:slug',
        headers: [
          {
            key: 'x-slug',
            value: ':slug', // Matched parameters can be used in the value
          },
          {
            key: 'x-slug-:slug', // Matched parameters can be used in the key
            value: 'my other custom header value',
          },
        ],
      },
    ]
  },
}</code></pre>
<p>패턴 <code>/blog/:slug</code> 일치 <code>/blog/first-post</code> 및 <code>/blog/post-1</code> 하지만 <code>/blog/a/b</code> 같은 배열 경로. 패턴은 시작에 고정, <code>/blog/:slug</code> 일치 하지 않습니다 <code>/archive/blog/first-post</code>.</p>
<p>매개 변수에 modifier를 사용할 수 있습니다: <code>*</code> (zero 또는 더 많은), <code>+</code> (하나 이상), <code>?</code> (zero 또는 하나). 예를 들어, <code>/blog/:slug*</code> 일치 <code>/blog</code>, <code>/blog/a</code>, <code>/blog/a/b/c</code>.</p>
<p><a href="https://github.com/pillarjs/path-to-regexp">path-to-regexp</a> 문서에 더 자세한 내용을 읽어 보세요.</p>
<h3 id="wildcard-path-matching">Wildcard Path Matching</h3>
<p>와일드 카드 경로와 일치하려면 매개 변수가 <code>*</code>을 사용 할 수 있습니다. 예를 들어 <code>/blog/:slug*</code>는 <code>/blog/a/b/c/d/hello-world</code>과 일치합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/blog/:slug*',
        headers: [
          {
            key: 'x-slug',
            value: ':slug*', // Matched parameters can be used in the value
          },
          {
            key: 'x-slug-:slug*', // Matched parameters can be used in the key
            value: 'my other custom header value',
          },
        ],
      },
    ]
  },
}</code></pre>
<h3 id="regex-path-matching">Regex Path Matching</h3>
<p>regex 경로와 일치하려면 매개 변수 후에 모체에서 regex를 감싸 할 수 있습니다. 예를 들어 <code>/blog/:slug(\\\\d{1,})</code>은 <code>/blog/123</code>과 일치하지만 <code>/blog/abc</code>가 아닙니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/blog/:post(\\\\d{1,})',
        headers: [
          {
            key: 'x-post',
            value: ':post',
          },
        ],
      },
    ]
  },
}</code></pre>
<p>다음 문자 <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>:</code>, <code>*</code>, <code>+</code>, <code>?</code>는 regex 경로 일치에 사용, 그래서 소스에서 사용 할 때 비 특별 값으로 그들은 <code>\\\\</code>를 추가하여 탈출해야<code>:</code></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        // this will match \`/english(default)/something\` being requested
        source: '/english\\\\(default\\\\)/:slug',
        headers: [
          {
            key: 'x-header',
            value: 'value',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="header-cookie-and-query-matching">Header, Cookie 및 Query Matching</h2>
<p>헤더, 쿠키, 쿼리 값이 <code>has</code> 필드에 일치하거나 <code>missing</code> 필드에 일치 할 때 헤더를 적용하려면 헤더를 적용 할 수 없습니다. <code>source</code> 및 모든 <code>has</code> 항목 모두 일치해야하며 모든 <code>missing</code> 항목은 헤더에 적용되지 않아야합니다.</p>
<p><code>has</code> 및 <code>missing</code> 항목은 다음 필드를 가질 수 있습니다.</p>
<ul>
<li><code>type</code>: <code>String</code> - <code>header</code>, <code>cookie</code>, <code>host</code> 또는 <code>query</code> 중 하나이어야 합니다.</li>
<li><code>key</code>: <code>String</code> - 선택된 유형에서 <code>key</code>은 상대를 일치시킵니다.</li>
<li><code>value</code>: <code>String</code> 또는 <code>undefined</code> - 값을 체크하려면, 어떤 값이 일치하지 않으면. 문자열과 같은 regex는 값의 특정 부분을 캡처 할 수 있습니다, 예를 들어, 값이 먼저 (?&lt;paramName&gt;.*)은 첫 번째로 사용되며, 두 번째는 다음과 같은 대상에서 사용 될 것입니다 <code>:paramName</code>.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      // if the header \`x-add-header\` is present,
      // the \`x-another-header\` header will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-add-header',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: 'hello',
          },
        ],
      },
      // if the header \`x-no-header\` is not present,
      // the \`x-another-header\` header will be applied
      {
        source: '/:path*',
        missing: [
          {
            type: 'header',
            key: 'x-no-header',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: 'hello',
          },
        ],
      },
      // if the source, query, and cookie are matched,
      // the \`x-authorized\` header will be applied
      {
        source: '/specific/:path*',
        has: [
          {
            type: 'query',
            key: 'page',
            // the page value will not be available in the
            // header key/values since value is provided and
            // doesn't use a named capture group e.g. (?&lt;page&gt;home)
            value: 'home',
          },
          {
            type: 'cookie',
            key: 'authorized',
            value: 'true',
          },
        ],
        headers: [
          {
            key: 'x-authorized',
            value: ':authorized',
          },
        ],
      },
      // if the header \`x-authorized\` is present and
      // contains a matching value, the \`x-another-header\` will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-authorized',
            value: '(?&lt;authorized&gt;yes|true)',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: ':authorized',
          },
        ],
      },
      // if the host is \`example.com\`,
      // this header will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'example.com',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: ':authorized',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="headers-with-basepath-support">basePath 지원으로 헤더</h2>
<p>헤더를 가진 <code>basePath</code> 지원을 레버리지 때 각 <code>source</code>는 <code>basePath</code>로 자동 접두사로 <code>basePath: false</code>를 헤더에 추가하지 않는 경우: <a href="#/docs/app/api-reference/config/next-config-js/basePath">↗ basePath support</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',

  headers() {
    return [
      {
        source: '/with-basePath', // becomes /docs/with-basePath
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        source: '/without-basePath', // is not modified since basePath: false is set
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
        basePath: false,
      },
    ]
  },
}</code></pre>
<h2 id="headers-with-i18n-support">i18n 지원으로 헤더</h2>
<p><code>i18n</code>을 머리에 넣을 때 각 <code>source</code>는 <code>locale: false</code>를 헤더에 추가하지 않고 구성 <code>locales</code>을 처리하는 자동 접두사입니다. <code>locale: false</code>가 사용되면 로컬 <code>source</code>를 올바르게 일치시키기 위해 접두사해야 합니다. <a href="#/docs/pages/guides/internationalization">↗ i18n support</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en', 'fr', 'de'],
    defaultLocale: 'en',
  },

  headers() {
    return [
      {
        source: '/with-locale', // automatically handles all locales
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        // does not handle locales automatically since locale: false is set
        source: '/nl/with-locale-manual',
        locale: false,
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        // this matches '/' since \`en\` is the defaultLocale
        source: '/en',
        locale: false,
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        // this gets converted to /(en|fr|de)/(.*) so will not match the top-level
        // \`/\` or \`/fr\` routes like /:path* would
        source: '/(.*)',
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="cache-control">Cache-Control</h2>
<p>Next.js는 현명한 임의 자산을 위해, 최대-age=31536000의 <code>Cache-Control</code> 헤더를 설정한다. 그것은 overridden 일 수 없습니다. 이 immutable 파일은 파일 이름에 SHA-hash를 포함, 그래서 그들은 안전하게 무한하게 캐시 될 수 있습니다. 예를 들어, <a href="#/docs/app/getting-started/images#local-images">Static Image Imports</a>. 다음의 <code>Cache-Control</code> 헤더를 설정할 수 없습니다.config.js 이 자산에 대한.</p>
<p>그러나 다른 응답 또는 자료에 대한 <code>Cache-Control</code> 헤더를 설정할 수 있습니다.</p>
<p>스테이터스 생성된 페이지의 캐시를 다시 유효하게 하는 경우, 페이지의 <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 함수에 재검증적인 prop을 설정하여 할 수 있습니다. <a href="#/docs/pages/building-your-application/rendering/static-site-generation">↗ statically generated</a></p>
<p><a href="#/docs/pages/building-your-application/routing/api-routes">API Route</a>의 응답을 캐시하려면 <code>res.setHeader</code>을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.setHeader('Cache-Control', 's-maxage=86400')
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=86400')
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p><code>getServerSideProps</code> 내부의 캐싱 헤더 (<code>Cache-Control</code>)를 동적 응답을 캐시 할 수 있습니다. 예를 들어 <a href="https://web.dev/stale-while-revalidate/">stale-while-revalidate</a>를 사용하여.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/index.tsx"'><code>import { GetStaticProps, GetStaticPaths, GetServerSideProps } from 'next'

// This value is considered fresh for ten seconds (s-maxage=10).
// If a request is repeated within the next 10 seconds, the previously
// cached value will still be fresh. If the request is repeated before 59 seconds,
// the cached value will be stale but still render (stale-while-revalidate=59).
//
// In the background, a revalidation request will be made to populate the cache
// with a fresh value. If you refresh the page, you will see the new value.
export const getServerSideProps = (async (context) =&gt; {
  context.res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  return {
    props: {},
  }
}) satisfies GetServerSideProps</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/index.js"'><code>// This value is considered fresh for ten seconds (s-maxage=10).
// If a request is repeated within the next 10 seconds, the previously
// cached value will still be fresh. If the request is repeated before 59 seconds,
// the cached value will be stale but still render (stale-while-revalidate=59).
//
// In the background, a revalidation request will be made to populate the cache
// with a fresh value. If you refresh the page, you will see the new value.
export async function getServerSideProps({ req, res }) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  return {
    props: {},
  }
}</code></pre>
<h2 id="options">옵션</h2>
<h3 id="cors">CORS</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">Cross-Origin Resource Sharing (CORS)</a>는 사이트가 리소스에 액세스 할 수 있는 제어 할 수 있는 보안 기능입니다. API Endpoints에 액세스 할 수 있는 특정 원산지를 허용하는 <code>Access-Control-Allow-Origin</code> 헤더를 설정할 수 있습니다.</p>
<pre data-lang="js"><code>headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*", // Set your origin
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, POST, PUT, DELETE, OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type, Authorization",
          },
        ],
      },
    ];
  },</code></pre>
<h3 id="x-dns-prefetch-control">X-DNS-Prefetch-Control</h3>
<p>이 헤더는 <a href="https://developer.mozilla.org/docs/Glossary/DNS">DNS</a> prefetching을 제어하고 브라우저가 외부 링크, 이미지, CSS, JavaScript 및 기타에 도메인 이름 해상도를 능동적으로 수행 할 수 있도록합니다. 이 예언은 배경에서 수행되므로 DNS는 참조 된 항목이 필요할 때 해결 될 가능성이 더 높습니다. 사용자가 링크 클릭시 대기 시간을 단축합니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control">↗ This header</a></p>
<pre data-lang="js"><code>{
  key: 'X-DNS-Prefetch-Control',
  value: 'on'
}</code></pre>
<h3 id="strict-transport-security">Strict-Transport-Security</h3>
<p>이 헤더는 HTTP를 사용하는 대신 HTTPS를 사용하여만 접근해야 한다. 아래 구성을 사용하여 모든 현재 및 미래의 하위 도메인은 2 년의 <code>max-age</code>에 HTTPS를 사용합니다. 이 블록은 HTTP에서만 제공 할 수 있는 페이지 또는 하위 도메인에 액세스합니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Strict-Transport-Security">↗ This header</a></p>
<pre data-lang="js"><code>{
  key: 'Strict-Transport-Security',
  value: 'max-age=63072000; includeSubDomains; preload'
}</code></pre>
<h3 id="x-frame-options">X-Frame-Options</h3>
<p>이 헤더는 <code>iframe</code> 내에서 표시 될 수 있는지 여부를 나타냅니다. 이것은 clickjacking 공격에 대해 방지 할 수 있습니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Frame-Options">↗ This header</a></p>
<p>이 헤더는 CSP의 <code>frame-ancestors</code> 옵션에 의해 초소화되었습니다. 현대 브라우저에서 더 나은 지원을 가지고 있습니다 (설정 세부 사항에 대한 내용 보안 정책을 참조). <a href="#/docs/app/guides/content-security-policy">↗ Content Security Policy</a></p>
<pre data-lang="js"><code>{
  key: 'X-Frame-Options',
  value: 'SAMEORIGIN'
}</code></pre>
<h3 id="permissions-policy">권한 정책</h3>
<p>이 헤더는 브라우저에서 사용할 수 있는 기능과 API를 제어할 수 있습니다. 이전에 <code>Feature-Policy</code>이라는 이름을 붙였습니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Permissions-Policy">↗ This header</a></p>
<pre data-lang="js"><code>{
  key: 'Permissions-Policy',
  value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
}</code></pre>
<h3 id="x-content-type-options">X-Content-Type-Options</h3>
<p>이 헤더는 <code>Content-Type</code> 헤더가 명시적으로 설정되지 않는 경우 콘텐츠의 유형을 추측하려고 시도하는 브라우저를 방지합니다. 이 사용자는 파일을 업로드하고 공유 할 수 있는 웹 사이트에 XSS 악용을 방지 할 수 있습니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Content-Type-Options">↗ This header</a></p>
<p>예를 들어, 이미지를 다운로드하려고 하는 사용자는, 하지만 실행할 수 있는 다른 <code>Content-Type</code>로 처리 한, 악성 될 수 있습니다. 이 헤더는 브라우저 확장을 다운로드하는 데도 적용됩니다. 이 헤더의 유효 값은 <code>nosniff</code>입니다.</p>
<pre data-lang="js"><code>{
  key: 'X-Content-Type-Options',
  value: 'nosniff'
}</code></pre>
<h3 id="referrer-policy">Referrer-Policy</h3>
<p>이 헤더는 브라우저가 현재 웹 사이트 (origin)에서 다른 것에 탐색 할 때 얼마나 많은 정보를 포함 할 수 있는지 제어합니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Referrer-Policy">↗ This header</a></p>
<pre data-lang="js"><code>{
  key: 'Referrer-Policy',
  value: 'origin-when-cross-origin'
}</code></pre>
<h3 id="content-security-policy">Content-Security-Policy</h3>
<p><a href="#/docs/app/guides/content-security-policy">Content Security Policy</a>를 애플리케이션에 추가하는 것에 대해 자세히 알아보세요.</p>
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
  en: `<p>Headers allow you to set custom HTTP headers on the response to an incoming request on a given path.</p>
<p>To set custom HTTP headers you can use the <code>headers</code> key in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/about',
        headers: [
          {
            key: 'x-custom-header',
            value: 'my custom header value',
          },
          {
            key: 'x-another-custom-header',
            value: 'my other custom header value',
          },
        ],
      },
    ]
  },
}</code></pre>
<p><code>headers</code> can be defined as a synchronous or async function. It should return, or resolve to, an array of objects with <code>source</code> and <code>headers</code> properties:</p>
<ul>
<li><code>source</code> is the incoming request path pattern.</li>
<li><code>headers</code> is an array of response header objects, with <code>key</code> and <code>value</code> properties.</li>
<li><code>basePath</code>: <code>false</code> or <code>undefined</code> - if false the basePath won't be included when matching, can be used for external rewrites only.</li>
<li><code>locale</code>: <code>false</code> or <code>undefined</code> - whether the locale should not be included when matching.</li>
<li><code>has</code> is an array of <a href="#/docs/pages/api-reference/config/next-config-js/headers#header-cookie-and-query-matching">has objects</a> with the <code>type</code>, <code>key</code> and <code>value</code> properties.</li>
<li><code>missing</code> is an array of <a href="#/docs/pages/api-reference/config/next-config-js/headers#header-cookie-and-query-matching">missing objects</a> with the <code>type</code>, <code>key</code> and <code>value</code> properties.</li>
</ul>
<p>Headers are checked before the filesystem which includes pages and <code>/public</code> files.</p>
<h2 id="header-overriding-behavior">Header Overriding Behavior</h2>
<p>If two headers match the same path and set the same header key, the last header key will override the first. Using the below headers, the path <code>/hello</code> will result in the header <code>x-hello</code> being <code>world</code> due to the last header value set being <code>world</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'x-hello',
            value: 'there',
          },
        ],
      },
      {
        source: '/hello',
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="path-matching">Path Matching</h2>
<p>Headers match the <code>source</code> path case-insensitively, and <code>next.config.js</code> has no stable option to make them case-sensitive. For example, headers with the source <code>/blog/:slug</code> are also set on <code>/Blog/first-post</code> and <code>/BLOG/first-post</code>.</p>
<p>To match one exact spelling, check <code>request.nextUrl.pathname</code> in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> and set the header on the response there instead.</p>
<p>Path matches are allowed, for example <code>/blog/:slug</code> will match <code>/blog/first-post</code> (no nested paths):</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/blog/:slug',
        headers: [
          {
            key: 'x-slug',
            value: ':slug', // Matched parameters can be used in the value
          },
          {
            key: 'x-slug-:slug', // Matched parameters can be used in the key
            value: 'my other custom header value',
          },
        ],
      },
    ]
  },
}</code></pre>
<p>The pattern <code>/blog/:slug</code> matches <code>/blog/first-post</code> and <code>/blog/post-1</code> but not a nested path like <code>/blog/a/b</code>. Patterns are anchored to the start, <code>/blog/:slug</code> will not match <code>/archive/blog/first-post</code>.</p>
<p>You can use modifiers on parameters: <code>*</code> (zero or more), <code>+</code> (one or more), <code>?</code> (zero or one). For example, <code>/blog/:slug*</code> matches <code>/blog</code>, <code>/blog/a</code>, and <code>/blog/a/b/c</code>.</p>
<p>Read more details on <a href="https://github.com/pillarjs/path-to-regexp">path-to-regexp</a> documentation.</p>
<h3 id="wildcard-path-matching">Wildcard Path Matching</h3>
<p>To match a wildcard path you can use <code>*</code> after a parameter, for example <code>/blog/:slug*</code> will match <code>/blog/a/b/c/d/hello-world</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/blog/:slug*',
        headers: [
          {
            key: 'x-slug',
            value: ':slug*', // Matched parameters can be used in the value
          },
          {
            key: 'x-slug-:slug*', // Matched parameters can be used in the key
            value: 'my other custom header value',
          },
        ],
      },
    ]
  },
}</code></pre>
<h3 id="regex-path-matching">Regex Path Matching</h3>
<p>To match a regex path you can wrap the regex in parenthesis after a parameter, for example <code>/blog/:slug(\\\\d{1,})</code> will match <code>/blog/123</code> but not <code>/blog/abc</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        source: '/blog/:post(\\\\d{1,})',
        headers: [
          {
            key: 'x-post',
            value: ':post',
          },
        ],
      },
    ]
  },
}</code></pre>
<p>The following characters <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>:</code>, <code>*</code>, <code>+</code>, <code>?</code> are used for regex path matching, so when used in the <code>source</code> as non-special values they must be escaped by adding <code>\\\\</code> before them:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      {
        // this will match \`/english(default)/something\` being requested
        source: '/english\\\\(default\\\\)/:slug',
        headers: [
          {
            key: 'x-header',
            value: 'value',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="header-cookie-and-query-matching">Header, Cookie, and Query Matching</h2>
<p>To only apply a header when header, cookie, or query values also match the <code>has</code> field or don't match the <code>missing</code> field can be used. Both the <code>source</code> and all <code>has</code> items must match and all <code>missing</code> items must not match for the header to be applied.</p>
<p><code>has</code> and <code>missing</code> items can have the following fields:</p>
<ul>
<li><code>type</code>: <code>String</code> - must be either <code>header</code>, <code>cookie</code>, <code>host</code>, or <code>query</code>.</li>
<li><code>key</code>: <code>String</code> - the key from the selected type to match against.</li>
<li><code>value</code>: <code>String</code> or <code>undefined</code> - the value to check for, if undefined any value will match. A regex like string can be used to capture a specific part of the value, e.g. if the value <code>first-(?&lt;paramName&gt;.*)</code> is used for <code>first-second</code> then <code>second</code> will be usable in the destination with <code>:paramName</code>.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  headers() {
    return [
      // if the header \`x-add-header\` is present,
      // the \`x-another-header\` header will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-add-header',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: 'hello',
          },
        ],
      },
      // if the header \`x-no-header\` is not present,
      // the \`x-another-header\` header will be applied
      {
        source: '/:path*',
        missing: [
          {
            type: 'header',
            key: 'x-no-header',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: 'hello',
          },
        ],
      },
      // if the source, query, and cookie are matched,
      // the \`x-authorized\` header will be applied
      {
        source: '/specific/:path*',
        has: [
          {
            type: 'query',
            key: 'page',
            // the page value will not be available in the
            // header key/values since value is provided and
            // doesn't use a named capture group e.g. (?&lt;page&gt;home)
            value: 'home',
          },
          {
            type: 'cookie',
            key: 'authorized',
            value: 'true',
          },
        ],
        headers: [
          {
            key: 'x-authorized',
            value: ':authorized',
          },
        ],
      },
      // if the header \`x-authorized\` is present and
      // contains a matching value, the \`x-another-header\` will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-authorized',
            value: '(?&lt;authorized&gt;yes|true)',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: ':authorized',
          },
        ],
      },
      // if the host is \`example.com\`,
      // this header will be applied
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'example.com',
          },
        ],
        headers: [
          {
            key: 'x-another-header',
            value: ':authorized',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="headers-with-basepath-support">Headers with basePath support</h2>
<p>When leveraging <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code> support</a> with headers each <code>source</code> is automatically prefixed with the <code>basePath</code> unless you add <code>basePath: false</code> to the header:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  basePath: '/docs',

  headers() {
    return [
      {
        source: '/with-basePath', // becomes /docs/with-basePath
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        source: '/without-basePath', // is not modified since basePath: false is set
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
        basePath: false,
      },
    ]
  },
}</code></pre>
<h2 id="headers-with-i18n-support">Headers with i18n support</h2>
<p>When leveraging <a href="#/docs/pages/guides/internationalization"><code>i18n</code> support</a> with headers each <code>source</code> is automatically prefixed to handle the configured <code>locales</code> unless you add <code>locale: false</code> to the header. If <code>locale: false</code> is used you must prefix the <code>source</code> with a locale for it to be matched correctly.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en', 'fr', 'de'],
    defaultLocale: 'en',
  },

  headers() {
    return [
      {
        source: '/with-locale', // automatically handles all locales
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        // does not handle locales automatically since locale: false is set
        source: '/nl/with-locale-manual',
        locale: false,
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        // this matches '/' since \`en\` is the defaultLocale
        source: '/en',
        locale: false,
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
      {
        // this gets converted to /(en|fr|de)/(.*) so will not match the top-level
        // \`/\` or \`/fr\` routes like /:path* would
        source: '/(.*)',
        headers: [
          {
            key: 'x-hello',
            value: 'world',
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="cache-control">Cache-Control</h2>
<p>Next.js sets the <code>Cache-Control</code> header of <code>public, max-age=31536000, immutable</code> for truly immutable assets. It cannot be overridden. These immutable files contain a SHA-hash in the file name, so they can be safely cached indefinitely. For example, <a href="#/docs/app/getting-started/images#local-images">Static Image Imports</a>. You cannot set <code>Cache-Control</code> headers in <code>next.config.js</code> for these assets.</p>
<p>However, you can set <code>Cache-Control</code> headers for other responses or data.</p>
<p>If you need to revalidate the cache of a page that has been <a href="#/docs/pages/building-your-application/rendering/static-site-generation">statically generated</a>, you can do so by setting the <code>revalidate</code> prop in the page's <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> function.</p>
<p>To cache the response from an <a href="#/docs/pages/building-your-application/routing/api-routes">API Route</a>, you can use <code>res.setHeader</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/hello.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse&lt;ResponseData&gt;
) {
  res.setHeader('Cache-Control', 's-maxage=86400')
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/hello.js"'><code>export default function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=86400')
  res.status(200).json({ message: 'Hello from Next.js!' })
}</code></pre>
<p>You can also use caching headers (<code>Cache-Control</code>) inside <code>getServerSideProps</code> to cache dynamic responses. For example, using <a href="https://web.dev/stale-while-revalidate/"><code>stale-while-revalidate</code></a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/index.tsx"'><code>import { GetStaticProps, GetStaticPaths, GetServerSideProps } from 'next'

// This value is considered fresh for ten seconds (s-maxage=10).
// If a request is repeated within the next 10 seconds, the previously
// cached value will still be fresh. If the request is repeated before 59 seconds,
// the cached value will be stale but still render (stale-while-revalidate=59).
//
// In the background, a revalidation request will be made to populate the cache
// with a fresh value. If you refresh the page, you will see the new value.
export const getServerSideProps = (async (context) =&gt; {
  context.res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  return {
    props: {},
  }
}) satisfies GetServerSideProps</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/index.js"'><code>// This value is considered fresh for ten seconds (s-maxage=10).
// If a request is repeated within the next 10 seconds, the previously
// cached value will still be fresh. If the request is repeated before 59 seconds,
// the cached value will be stale but still render (stale-while-revalidate=59).
//
// In the background, a revalidation request will be made to populate the cache
// with a fresh value. If you refresh the page, you will see the new value.
export async function getServerSideProps({ req, res }) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  return {
    props: {},
  }
}</code></pre>
<h2 id="options">Options</h2>
<h3 id="cors">CORS</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">Cross-Origin Resource Sharing (CORS)</a> is a security feature that allows you to control which sites can access your resources. You can set the <code>Access-Control-Allow-Origin</code> header to allow a specific origin to access your API Endpoints.</p>
<pre data-lang="js"><code>headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*", // Set your origin
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, POST, PUT, DELETE, OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type, Authorization",
          },
        ],
      },
    ];
  },</code></pre>
<h3 id="x-dns-prefetch-control">X-DNS-Prefetch-Control</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control">This header</a> controls DNS prefetching, allowing browsers to proactively perform domain name resolution on external links, images, CSS, JavaScript, and more. This prefetching is performed in the background, so the <a href="https://developer.mozilla.org/docs/Glossary/DNS">DNS</a> is more likely to be resolved by the time the referenced items are needed. This reduces latency when the user clicks a link.</p>
<pre data-lang="js"><code>{
  key: 'X-DNS-Prefetch-Control',
  value: 'on'
}</code></pre>
<h3 id="strict-transport-security">Strict-Transport-Security</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Strict-Transport-Security">This header</a> informs browsers it should only be accessed using HTTPS, instead of using HTTP. Using the configuration below, all present and future subdomains will use HTTPS for a <code>max-age</code> of 2 years. This blocks access to pages or subdomains that can only be served over HTTP.</p>
<pre data-lang="js"><code>{
  key: 'Strict-Transport-Security',
  value: 'max-age=63072000; includeSubDomains; preload'
}</code></pre>
<h3 id="x-frame-options">X-Frame-Options</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Frame-Options">This header</a> indicates whether the site should be allowed to be displayed within an <code>iframe</code>. This can prevent against clickjacking attacks.</p>
<p><strong>This header has been superseded by CSP's <code>frame-ancestors</code> option</strong>, which has better support in modern browsers (see <a href="#/docs/app/guides/content-security-policy">Content Security Policy</a> for configuration details).</p>
<pre data-lang="js"><code>{
  key: 'X-Frame-Options',
  value: 'SAMEORIGIN'
}</code></pre>
<h3 id="permissions-policy">Permissions-Policy</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Permissions-Policy">This header</a> allows you to control which features and APIs can be used in the browser. It was previously named <code>Feature-Policy</code>.</p>
<pre data-lang="js"><code>{
  key: 'Permissions-Policy',
  value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
}</code></pre>
<h3 id="x-content-type-options">X-Content-Type-Options</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Content-Type-Options">This header</a> prevents the browser from attempting to guess the type of content if the <code>Content-Type</code> header is not explicitly set. This can prevent XSS exploits for websites that allow users to upload and share files.</p>
<p>For example, a user trying to download an image, but having it treated as a different <code>Content-Type</code> like an executable, which could be malicious. This header also applies to downloading browser extensions. The only valid value for this header is <code>nosniff</code>.</p>
<pre data-lang="js"><code>{
  key: 'X-Content-Type-Options',
  value: 'nosniff'
}</code></pre>
<h3 id="referrer-policy">Referrer-Policy</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Referrer-Policy">This header</a> controls how much information the browser includes when navigating from the current website (origin) to another.</p>
<pre data-lang="js"><code>{
  key: 'Referrer-Policy',
  value: 'origin-when-cross-origin'
}</code></pre>
<h3 id="content-security-policy">Content-Security-Policy</h3>
<p>Learn more about adding a <a href="#/docs/app/guides/content-security-policy">Content Security Policy</a> to your application.</p>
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
