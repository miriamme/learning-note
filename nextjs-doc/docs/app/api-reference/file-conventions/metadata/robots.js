registerDocument("/docs/app/api-reference/file-conventions/metadata/robots", {
  ko: `<p><code>app</code> 디렉터리의 <a href="https://en.wikipedia.org/wiki/Robots.txt#Standard">Robots Exclusion Standard</a>와 일치하는 <code>robots.txt</code> 파일을 추가하거나 생성하여 사이트에 액세스 할 수 있는 URL을 검색 엔진 크롤러를 알려줍니다.</p>
<h2 id="static-robotstxt">정체되는 <code>robots.txt</code></h2>
<pre data-lang='txt title="app/robots.txt"'><code>User-Agent: *
Allow: /
Disallow: /private/

Sitemap: https://acme.com/sitemap.xml</code></pre>
<h2 id="generate-a-robots-file">로봇 파일을 생성</h2>
<p><code>robots.js</code> 또는 <code>robots.ts</code> 파일을 추가하여 <code>Robots</code> 객체를 반환합니다. <a href="#/docs/app/api-reference/file-conventions/metadata/robots#robots-object">↗ 로봇 객체</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>robots.js</code>은 요청시 API 또는 동적 설정 옵션을 사용하지 않는 한 기본적으로 캐시 된 특수 경로 핸들러입니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/guides/caching-without-cache-components#dynamic">↗ dynamic config</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/robots.ts"'><code>import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/robots.js"'><code>export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p>Output:</p>
<pre data-lang="txt"><code>User-Agent: *
Allow: /
Disallow: /private/

Sitemap: https://acme.com/sitemap.xml</code></pre>
<h3 id="customizing-specific-user-agents">특정 사용자 에이전트를 사용자 정의</h3>
<p>봇은 <code>rules</code> 속성에 사용자 에이전트의 배열을 통과하여 사이트를 추적하는 방법을 사용자 정의 할 수 있습니다. 예를 들어:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/robots.ts"'><code>import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: ['/'],
        disallow: '/private/',
      },
      {
        userAgent: ['Applebot', 'Bingbot'],
        disallow: ['/'],
      },
    ],
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/robots.js"'><code>export default function robots() {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: ['/'],
        disallow: ['/private/'],
      },
      {
        userAgent: ['Applebot', 'Bingbot'],
        disallow: ['/'],
      },
    ],
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p>Output:</p>
<pre data-lang="txt"><code>User-Agent: Googlebot
Allow: /
Disallow: /private/

User-Agent: Applebot
Disallow: /

User-Agent: Bingbot
Disallow: /

Sitemap: https://acme.com/sitemap.xml</code></pre>
<h3 id="non-standard-directives">비표준 지시어</h3>
<p>일부 검색 엔진 지원 지침은 <code>Request-Rate</code> (Seznam) 또는 <code>Clean-param</code> (Yandex)와 같은 로봇 제외 표준의 일부가 아닙니다. 규칙에 <code>other</code> 필드를 통해 이것을 통과하십시오. 키는 케이싱과 배열 값을 유지하고, 항목 당 하나의 라인을 방출, 규칙 <code>User-Agent</code> 블록에 범위를. <a href="https://en.wikipedia.org/wiki/Robots.txt#Standard">↗ Robots Exclusion Standard</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/robots.ts"'><code>import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: 'SeznamBot',
        allow: '/',
        other: {
          'Request-Rate': '10/1m',
        },
      },
    ],
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/robots.js"'><code>export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: 'SeznamBot',
        allow: '/',
        other: {
          'Request-Rate': '10/1m',
        },
      },
    ],
  }
}</code></pre>
<p>Output:</p>
<pre data-lang="txt"><code>User-Agent: *
Allow: /

User-Agent: SeznamBot
Allow: /
Request-Rate: 10/1m</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>other</code>의 값은 verbatim을 통해 전달됩니다. Next.js는 지시어 이름이나 값을 유효하지 않습니다. 따라서 정확한 구문을 위한 대상 검색 엔진의 문서를 참조합니다.</p>
</blockquote>
<h3 id="robots-object">로봇 객체</h3>
<pre data-lang="tsx"><code>type Robots = {
  rules:
    | {
        userAgent?: string | string[]
        allow?: string | string[]
        disallow?: string | string[]
        crawlDelay?: number
        other?: Record&lt;string, string | number | Array&lt;string | number&gt;&gt;
      }
    | Array&lt;{
        userAgent: string | string[]
        allow?: string | string[]
        disallow?: string | string[]
        crawlDelay?: number
        other?: Record&lt;string, string | number | Array&lt;string | number&gt;&gt;
      }&gt;
  sitemap?: string | string[]
  host?: string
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
<td><code>v16.3.0</code></td>
<td>비표준 per-agent 지시어에 대한 <code>other</code> 필드를 추가했습니다.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>robots</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>Add or generate a <code>robots.txt</code> file that matches the <a href="https://en.wikipedia.org/wiki/Robots.txt#Standard">Robots Exclusion Standard</a> in the <strong>root</strong> of <code>app</code> directory to tell search engine crawlers which URLs they can access on your site.</p>
<h2 id="static-robotstxt">Static <code>robots.txt</code></h2>
<pre data-lang='txt title="app/robots.txt"'><code>User-Agent: *
Allow: /
Disallow: /private/

Sitemap: https://acme.com/sitemap.xml</code></pre>
<h2 id="generate-a-robots-file">Generate a Robots file</h2>
<p>Add a <code>robots.js</code> or <code>robots.ts</code> file that returns a <a href="#/docs/app/api-reference/file-conventions/metadata/robots#robots-object"><code>Robots</code> object</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>robots.js</code> is a special Route Handler that is cached by default unless it uses a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> or <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic config</a> option.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/robots.ts"'><code>import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/robots.js"'><code>export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p>Output:</p>
<pre data-lang="txt"><code>User-Agent: *
Allow: /
Disallow: /private/

Sitemap: https://acme.com/sitemap.xml</code></pre>
<h3 id="customizing-specific-user-agents">Customizing specific user agents</h3>
<p>You can customize how individual search engine bots crawl your site by passing an array of user agents to the <code>rules</code> property. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/robots.ts"'><code>import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: ['/'],
        disallow: '/private/',
      },
      {
        userAgent: ['Applebot', 'Bingbot'],
        disallow: ['/'],
      },
    ],
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/robots.js"'><code>export default function robots() {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: ['/'],
        disallow: ['/private/'],
      },
      {
        userAgent: ['Applebot', 'Bingbot'],
        disallow: ['/'],
      },
    ],
    sitemap: 'https://acme.com/sitemap.xml',
  }
}</code></pre>
<p>Output:</p>
<pre data-lang="txt"><code>User-Agent: Googlebot
Allow: /
Disallow: /private/

User-Agent: Applebot
Disallow: /

User-Agent: Bingbot
Disallow: /

Sitemap: https://acme.com/sitemap.xml</code></pre>
<h3 id="non-standard-directives">Non-standard directives</h3>
<p>Some search engines support directives that aren't part of the <a href="https://en.wikipedia.org/wiki/Robots.txt#Standard">Robots Exclusion Standard</a>, such as <code>Request-Rate</code> (Seznam) or <code>Clean-param</code> (Yandex). Pass these through the <code>other</code> field on a rule. Keys preserve their casing and array values emit one line per entry, scoped to the rule's <code>User-Agent</code> block.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/robots.ts"'><code>import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: 'SeznamBot',
        allow: '/',
        other: {
          'Request-Rate': '10/1m',
        },
      },
    ],
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/robots.js"'><code>export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: 'SeznamBot',
        allow: '/',
        other: {
          'Request-Rate': '10/1m',
        },
      },
    ],
  }
}</code></pre>
<p>Output:</p>
<pre data-lang="txt"><code>User-Agent: *
Allow: /

User-Agent: SeznamBot
Allow: /
Request-Rate: 10/1m</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Values in <code>other</code> are passed through verbatim. Next.js does not validate directive names or values, so refer to the target search engine's documentation for the exact syntax.</p>
</blockquote>
<h3 id="robots-object">Robots object</h3>
<pre data-lang="tsx"><code>type Robots = {
  rules:
    | {
        userAgent?: string | string[]
        allow?: string | string[]
        disallow?: string | string[]
        crawlDelay?: number
        other?: Record&lt;string, string | number | Array&lt;string | number&gt;&gt;
      }
    | Array&lt;{
        userAgent: string | string[]
        allow?: string | string[]
        disallow?: string | string[]
        crawlDelay?: number
        other?: Record&lt;string, string | number | Array&lt;string | number&gt;&gt;
      }&gt;
  sitemap?: string | string[]
  host?: string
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
<td><code>v16.3.0</code></td>
<td>Added <code>other</code> field for non-standard per-agent directives.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>robots</code> introduced.</td>
</tr>
</tbody></table>
`
})
