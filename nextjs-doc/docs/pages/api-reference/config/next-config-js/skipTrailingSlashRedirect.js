registerDocument("/docs/pages/api-reference/config/next-config-js/skipTrailingSlashRedirect", {
  ko: `<p><code>skipTrailingSlashRedirect</code>을 활성화하는 자동 리디렉션을 해제하거나 트레일 슬래시를 제거. 당신은 당신이 여전히 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 원하는 모든 리디렉션을 처리.</p>
<p>대부분의 프로젝트는이 옵션을 필요로하지 않습니다. 그것은 고급 프록시 플래그 중 하나이며 특정 라우팅 케이스와 디버깅을 의미합니다. <a href="#/docs/app/api-reference/file-conventions/proxy#advanced-proxy-flags">↗ advanced Proxy flags</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
}

module.exports = nextConfig</code></pre>
<h2 id="reference">레퍼런스</h2>
<p>기본적으로 Next.js는 모든 요청을 리디렉션하여 <a href="#/docs/app/api-reference/config/next-config-js/trailingSlash">trailingSlash</a> 설정을 일치시킵니다.</p>
<table>
<thead>
<tr>
<th><code>trailingSlash</code></th>
<th>(주)</th>
<th>기본 응답</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code></td>
<td><code>/about</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>false</code></td>
<td><code>/about/</code></td>
<td><code>308</code> 리디렉션 <code>/about</code></td>
</tr>
<tr>
<td><code>true</code></td>
<td><code>/about</code></td>
<td><code>308</code> 리디렉션 <code>/about/</code></td>
</tr>
<tr>
<td><code>true</code></td>
<td><code>/about/</code></td>
<td><code>200</code></td>
</tr>
</tbody></table>
<p><code>skipTrailingSlashRedirect</code>을 활성화하면 서버 응답과 클라이언트 측 항법에 영향을 줍니다:</p>
<ul>
<li><code>/about</code>과 <code>/about/</code> 반환 <code>200</code> 모두. 네이터는 다른 것에 리디렉션합니다.</li>
<li>Next.js는 클라이언트 측 내비게이션 중의 뾰루지를 바꾸는 것을 멈추게 합니다. <a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>과 라우터 URL은 정확히 기록된 경로로 유지됩니다.</li>
</ul>
<p><code>redirects</code>과 <code>rewrites</code>는 <code>next.config.js</code>에서 여전히 적용됩니다.</p>
<h3 id="paths-that-contain-a-dot">도트를 포함 하는 경로</h3>
<p>마지막 경로 세그먼트가 도트를 포함하면, Next.js는 파일로 경로를 처리하고 <code>trailingSlash</code> 설정에 관계없이 트레일 슬래시를 제거합니다. 이전 세그먼트에서 점은 <code>.well-known/</code> 아래를 제외하고는 <code>trailingSlash</code>이 <code>true</code>이 기본 리디렉션에서 제외됩니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th><code>trailingSlash: true</code></th>
<th><code>trailingSlash: false</code></th>
<th><code>skipTrailingSlashRedirect: true</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/about</code></td>
<td><code>308</code> 리디렉션 <code>/about/</code></td>
<td><code>200</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/about/</code></td>
<td><code>200</code></td>
<td><code>308</code> 리디렉션 <code>/about</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/gcc.git/</code></td>
<td><code>308</code> 리디렉션 <code>/gcc.git</code></td>
<td><code>308</code> 리디렉션 <code>/gcc.git</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/version/1.2.3/</code></td>
<td><code>308</code> 리디렉션 <code>/version/1.2.3</code></td>
<td><code>308</code> 리디렉션 <code>/version/1.2.3</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/version/1.2.3/my-page/</code></td>
<td><code>200</code></td>
<td><code>308</code> 리디렉션 <code>/version/1.2.3/my-page</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/.well-known/x/</code></td>
<td><code>200</code></td>
<td><code>308</code> 리디렉션 <code>/.well-known/x</code></td>
<td><code>200</code></td>
</tr>
</tbody></table>
<p><code>skipTrailingSlashRedirect</code> 활성화를 통해, 이 리다이렉션의 아무도 생성되고 모든 경로는 어느 양식이 요청되었는지에서 제공됩니다.</p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/trailingSlash">trailingSlash</a>를 설정하기 전에. 여전히 URL을 제어합니다. Next.js 출력의 출력 파일명과 출력을 생성합니다. 'export'. <a href="#/docs/app/guides/static-exports">↗ output: 'export'</a></li>
<li>출력 : 'export'로, <code>/me</code>에서 <code>/me</code>로의 해결 대신 <code>href</code>를 보존합니다. <a href="#/docs/app/guides/static-exports">Static Exports</a>를 참조하십시오.</li>
<li><code>/about</code>과 <code>/about/</code> 모두에서 하나의 페이지를 제공 검색 엔진이 두 URL을 제공합니다. 메타데이터의 대문 URL을 설정하거나 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에 리디렉션합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#alternates">↗ canonical URL</a></li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="handling-trailing-slashes-in-proxy">프록시에서 썰매를 처리하는 방법</h3>
<p><code>skipTrailingSlashRedirect</code> 활성화, Next.js 더 이상 트레일 슬픔을 추가하지만 프록시는 여전히 선택적으로 추가 할 수 있습니다. 이 예제는 기존의 접두사를 설정하지 않고 자체 경로에 떨어뜨리고 슬래시를 추가합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const legacyPrefixes = ['/docs', '/blog']

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (legacyPrefixes.some((prefix) =&gt; pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // Apply trailing slash handling, skipping files and \`.well-known\` paths
  if (
    !pathname.endsWith('/') &amp;&amp;
    !pathname.match(/((?!\\.well-known(?:\\/.*)?)(?:[^/]+\\/)*[^/]+\\.\\w+)/)
  ) {
    return NextResponse.redirect(new URL(\`\${pathname}/\`, request.nextUrl))
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

const legacyPrefixes = ['/docs', '/blog']

export default function proxy(request) {
  const { pathname } = request.nextUrl

  if (legacyPrefixes.some((prefix) =&gt; pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // Apply trailing slash handling, skipping files and \`.well-known\` paths
  if (
    !pathname.endsWith('/') &amp;&amp;
    !pathname.match(/((?!\\.well-known(?:\\/.*)?)(?:[^/]+\\/)*[^/]+\\.\\w+)/)
  ) {
    return NextResponse.redirect(new URL(\`\${pathname}/\`, request.nextUrl))
  }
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
<td><code>v13.1.0</code></td>
<td><code>skipTrailingSlashRedirect</code> 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>Enabling <code>skipTrailingSlashRedirect</code> turns off the automatic redirects that add or remove a trailing slash. You handle any redirecting you still want in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>.</p>
<p><strong>Most projects don't need this option.</strong> It is one of the <a href="#/docs/app/api-reference/file-conventions/proxy#advanced-proxy-flags">advanced Proxy flags</a>, meant for specific routing cases and debugging.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
}

module.exports = nextConfig</code></pre>
<h2 id="reference">Reference</h2>
<p>By default, Next.js redirects every request so the trailing slash matches your <a href="#/docs/app/api-reference/config/next-config-js/trailingSlash"><code>trailingSlash</code></a> setting.</p>
<table>
<thead>
<tr>
<th><code>trailingSlash</code></th>
<th>Request</th>
<th>Default response</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code></td>
<td><code>/about</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>false</code></td>
<td><code>/about/</code></td>
<td><code>308</code> redirect to <code>/about</code></td>
</tr>
<tr>
<td><code>true</code></td>
<td><code>/about</code></td>
<td><code>308</code> redirect to <code>/about/</code></td>
</tr>
<tr>
<td><code>true</code></td>
<td><code>/about/</code></td>
<td><code>200</code></td>
</tr>
</tbody></table>
<p>Enabling <code>skipTrailingSlashRedirect</code> affects both server responses and client-side navigation:</p>
<ul>
<li>Both <code>/about</code> and <code>/about/</code> return <code>200</code>. Neither redirects to the other.</li>
<li>Next.js stops changing trailing slashes during client-side navigation. <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> and router URLs keep the path exactly as written.</li>
</ul>
<p>Your own <code>redirects</code> and <code>rewrites</code> from <code>next.config.js</code> still apply.</p>
<h3 id="paths-that-contain-a-dot">Paths that contain a dot</h3>
<p>If the last path segment contains a dot, Next.js treats the path as a file and removes the trailing slash, regardless of the <code>trailingSlash</code> setting. A dot in an earlier segment has no effect, except under <code>.well-known/</code>, which is exempt from the default redirects when <code>trailingSlash</code> is <code>true</code>.</p>
<table>
<thead>
<tr>
<th>Request</th>
<th><code>trailingSlash: true</code></th>
<th><code>trailingSlash: false</code></th>
<th><code>skipTrailingSlashRedirect: true</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/about</code></td>
<td><code>308</code> redirect to <code>/about/</code></td>
<td><code>200</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/about/</code></td>
<td><code>200</code></td>
<td><code>308</code> redirect to <code>/about</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/gcc.git/</code></td>
<td><code>308</code> redirect to <code>/gcc.git</code></td>
<td><code>308</code> redirect to <code>/gcc.git</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/version/1.2.3/</code></td>
<td><code>308</code> redirect to <code>/version/1.2.3</code></td>
<td><code>308</code> redirect to <code>/version/1.2.3</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/version/1.2.3/my-page/</code></td>
<td><code>200</code></td>
<td><code>308</code> redirect to <code>/version/1.2.3/my-page</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>/.well-known/x/</code></td>
<td><code>200</code></td>
<td><code>308</code> redirect to <code>/.well-known/x</code></td>
<td><code>200</code></td>
</tr>
</tbody></table>
<p>With <code>skipTrailingSlashRedirect</code> enabled, none of these redirects are generated and every path is served at whichever form was requested.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>Keep setting <a href="#/docs/app/api-reference/config/next-config-js/trailingSlash"><code>trailingSlash</code></a> as you did before. It still controls the URLs Next.js generates and the output filenames for <a href="#/docs/app/guides/static-exports"><code>output: 'export'</code></a>.</li>
<li>With <code>output: 'export'</code>, this preserves the <code>href</code> instead of resolving <code>/me</code> to <code>/me/</code>. See <a href="#/docs/app/guides/static-exports">Static Exports</a>.</li>
<li>Serving one page at both <code>/about</code> and <code>/about/</code> gives search engines two URLs for it. Set a <a href="#/docs/app/api-reference/functions/generate-metadata#alternates">canonical URL</a> in your metadata, or redirect in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="handling-trailing-slashes-in-proxy">Handling trailing slashes in Proxy</h3>
<p>With <code>skipTrailingSlashRedirect</code> enabled, Next.js no longer adds trailing slashes, but Proxy can still add them selectively. This example adds a trailing slash to your own routes while leaving a set of legacy prefixes untouched, which makes an incremental migration easier.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const legacyPrefixes = ['/docs', '/blog']

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (legacyPrefixes.some((prefix) =&gt; pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // Apply trailing slash handling, skipping files and \`.well-known\` paths
  if (
    !pathname.endsWith('/') &amp;&amp;
    !pathname.match(/((?!\\.well-known(?:\\/.*)?)(?:[^/]+\\/)*[^/]+\\.\\w+)/)
  ) {
    return NextResponse.redirect(new URL(\`\${pathname}/\`, request.nextUrl))
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

const legacyPrefixes = ['/docs', '/blog']

export default function proxy(request) {
  const { pathname } = request.nextUrl

  if (legacyPrefixes.some((prefix) =&gt; pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // Apply trailing slash handling, skipping files and \`.well-known\` paths
  if (
    !pathname.endsWith('/') &amp;&amp;
    !pathname.match(/((?!\\.well-known(?:\\/.*)?)(?:[^/]+\\/)*[^/]+\\.\\w+)/)
  ) {
    return NextResponse.redirect(new URL(\`\${pathname}/\`, request.nextUrl))
  }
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
<td><code>v13.1.0</code></td>
<td><code>skipTrailingSlashRedirect</code> added.</td>
</tr>
</tbody></table>
`
})
