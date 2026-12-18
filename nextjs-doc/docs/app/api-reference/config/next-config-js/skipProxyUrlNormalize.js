registerDocument("/docs/app/api-reference/config/next-config-js/skipProxyUrlNormalize", {
  ko: `<p><code>skipProxyUrlNormalize</code>을 활성화하면 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>는 Next.js의 정상화 된 버전 대신 원래 요청을 볼 수 있습니다. 이에는 클라이언트 측 탐색 중에 사용되는 내부 URL, 쿼리 매개 변수 및 헤더가 포함됩니다.</p>
<p>대부분의 프로젝트는이 옵션을 필요로하지 않습니다. 그것은 고급 프록시 플래그 중 하나이며 특정 라우팅 케이스와 디버깅을 의미합니다. <a href="#/docs/app/api-reference/file-conventions/proxy#advanced-proxy-flags">↗ advanced Proxy flags</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  skipProxyUrlNormalize: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  skipProxyUrlNormalize: true,
}

module.exports = nextConfig</code></pre>
<h2 id="reference">레퍼런스</h2>
<p>클라이언트 측 내비게이션 중, Next.js는 전체 문서 부하로 대상 URL을 요청하는 것보다 내부 요청을 사용합니다. 기본적으로 Next.js는 프록시에 도달하기 전에 요청을 정상화하므로 프록시는 클라이언트 측 내비게이션과 전체 페이지 부하 모두 동일한 대상 URL을 볼 수 있습니다.</p>
<p>Next.js는 프록시가 반환되는 것을 정상화합니다. 그래서 URL을 다시 작성하거나 다시 변환하는 것은 일치해야 합니다.</p>
<p><code>skipProxyUrlNormalize: true</code>과는 달리, 정상적인화는 실행되지 않습니다. 프록시는 전송된 요청을 수신하고, 해당 목적지는 쓰기 또는 쓰기로 전송됩니다.</p>
<table>
<thead>
<tr>
<th>기본값</th>
<th><code>skipProxyUrlNormalize: true</code>로</th>
</tr>
</thead>
<tbody><tr>
<td><code>request.nextUrl</code>은 내부 데이터 URL을 경로로 다시 해결하고 locale를 추출합니다.</td>
<td>요청된 경로명을 입력합니다.</td>
</tr>
<tr>
<td><code>request.url</code>은 정상화 된 URL입니다.</td>
<td>원래 요청 URL</td>
</tr>
<tr>
<td>내부 <code>_rsc</code> 쿼리 매개 변수는 스트립</td>
<td>Preserved</td>
</tr>
<tr>
<td>Next.js 내부 내비게이션 헤더 (<code>rsc</code>, <code>next-router-state-tree</code>, <code>next-router-prefetch</code>, <code>next-router-segment-prefetch</code>, <code>next-hmr-refresh</code>)는 <code>request.headers</code>에서 제거됩니다.</td>
<td>Preserved</td>
</tr>
<tr>
<td><code>NextResponse.rewrite()</code> 목적지는 빌드 ID로 재동화됩니다.</td>
<td>작성된 것과 같이 문장</td>
</tr>
<tr>
<td><code>NextResponse.redirect()</code> <code>Location</code>는 상대 URL에 대한 의존입니다.</td>
<td>쓰다린 글을 쓰고, 뿌려진 슬래시 보존</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/trailingSlash">trailingSlash: true</a>로, 스릴슈는 프록시 실행 전에 부과됩니다.</td>
<td>변경되지 않고 통과 한 Pathname</td>
</tr>
</tbody></table>
<h3 id="deprecated-alias">Deprecated alias</h3>
<p>이 옵션의 이전 이름은 <code>skipMiddlewareUrlNormalize</code>, 프록시가 미들웨어라고 호출했을 때. 여전히 작동하고 퇴행 경고를 기록합니다. 한 번에 두 번 설정 :</p>
<pre data-lang='bash title="Terminal"'><code>Config options \`skipProxyUrlNormalize\` and \`skipMiddlewareUrlNormalize\` cannot be set at the same time. Please use \`skipProxyUrlNormalize\` instead.</code></pre>
<p>버전 16 codemod는 당신을 위해 이름을 변경합니다. <a href="#/docs/app/guides/upgrading/codemods#160">↗ version 16 codemod</a></p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li>내부 내비게이션 헤더를 사용하여 클라이언트 측 내비게이션 및 전체 페이지로드에 대한 다른 내용을 반환합니다.</li>
<li>프록시가 실행되는 제한이 필요하지 않습니다. <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">matcher</a> 구성은 여전히 대상 URL을 일치시킵니다.</li>
<li>요청 및 응답 프록시는 변경을 볼 수 있습니다. <code>redirects</code>, <code>rewrites</code>는 <code>next.config.js</code>에서 파일시스템 라우팅과 같은 동작을 합니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="reading-the-url-as-the-client-sent-it">클라이언트가 그것을 보낸 것처럼 URL을 읽는</h3>
<p>클라이언트 측 항법 도중, Next.js는 <code>_rsc</code> 쿼리 매개변수를 추가하고 내부 항법 우두머리는 요청에. 활성화된 선택권으로, Proxy는 둘 다 읽을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import type { NextRequest } from 'next/server'

export default function proxy(request: NextRequest) {
  console.log(request.nextUrl.searchParams.get('_rsc'))
  // Enabled: the value Next.js added to the request
  // Disabled: null

  console.log(request.headers.get('rsc'))
  // Enabled: '1' during client-side navigation
  // Disabled: null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export default function proxy(request) {
  console.log(request.nextUrl.searchParams.get('_rsc'))
  // Enabled: the value Next.js added to the request
  // Disabled: null

  console.log(request.headers.get('rsc'))
  // Enabled: '1' during client-side navigation
  // Disabled: null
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
<td><code>v16.0.0</code></td>
<td><code>skipMiddlewareUrlNormalize</code>에서 <code>skipProxyUrlNormalize</code>로 이름을 변경합니다.</td>
</tr>
<tr>
<td><code>v13.1.0</code></td>
<td><code>skipMiddlewareUrlNormalize</code> 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>Enabling <code>skipProxyUrlNormalize</code> lets <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> see the original request instead of Next.js's normalized version. This includes internal URLs, query parameters, and headers used during client-side navigation.</p>
<p><strong>Most projects don't need this option.</strong> It is one of the <a href="#/docs/app/api-reference/file-conventions/proxy#advanced-proxy-flags">advanced Proxy flags</a>, meant for specific routing cases and debugging.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  skipProxyUrlNormalize: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  skipProxyUrlNormalize: true,
}

module.exports = nextConfig</code></pre>
<h2 id="reference">Reference</h2>
<p>During client-side navigation, Next.js uses an internal request rather than requesting the destination URL as a full document load. By default, Next.js normalizes that request before it reaches Proxy, so Proxy sees the same destination URL for both client-side navigation and a full page load.</p>
<p>Next.js also normalizes what Proxy returns, so any URL you rewrite or redirect to is rewritten to match.</p>
<p>With <code>skipProxyUrlNormalize: true</code>, neither normalization runs. Proxy receives the request as sent, and the destinations it rewrites or redirects to are sent as written:</p>
<table>
<thead>
<tr>
<th>Default</th>
<th>With <code>skipProxyUrlNormalize: true</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>request.nextUrl</code> resolves the internal data URL back to the route path and extracts the locale</td>
<td>Holds the requested pathname as sent</td>
</tr>
<tr>
<td><code>request.url</code> is the normalized URL</td>
<td>Is the original request URL</td>
</tr>
<tr>
<td>The internal <code>_rsc</code> query parameter is stripped</td>
<td>Preserved</td>
</tr>
<tr>
<td>Next.js internal navigation headers (<code>rsc</code>, <code>next-router-state-tree</code>, <code>next-router-prefetch</code>, <code>next-router-segment-prefetch</code>, <code>next-hmr-refresh</code>) are removed from <code>request.headers</code></td>
<td>Preserved</td>
</tr>
<tr>
<td><code>NextResponse.rewrite()</code> destinations are re-serialized with the build ID</td>
<td>Sent as written</td>
</tr>
<tr>
<td><code>NextResponse.redirect()</code> <code>Location</code> is rewritten to a relative URL</td>
<td>Sent as written, trailing slash preserved</td>
</tr>
<tr>
<td>With <a href="#/docs/app/api-reference/config/next-config-js/trailingSlash"><code>trailingSlash: true</code></a>, a trailing slash is appended before Proxy runs</td>
<td>Pathname passed through unchanged</td>
</tr>
</tbody></table>
<h3 id="deprecated-alias">Deprecated alias</h3>
<p>The former name of this option is <code>skipMiddlewareUrlNormalize</code>, from when Proxy was called Middleware. It still works and logs a deprecation warning. Setting both at once throws:</p>
<pre data-lang='bash title="Terminal"'><code>Config options \`skipProxyUrlNormalize\` and \`skipMiddlewareUrlNormalize\` cannot be set at the same time. Please use \`skipProxyUrlNormalize\` instead.</code></pre>
<p>The <a href="#/docs/app/guides/upgrading/codemods#160">version 16 codemod</a> renames it for you.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>Avoid using the internal navigation headers to return different content for client-side navigation and full page loads.</li>
<li>You do not need this option to limit which routes Proxy runs on. The <a href="#/docs/app/api-reference/file-conventions/proxy#matcher"><code>matcher</code></a> config still matches the destination URL either way.</li>
<li>Only the request and response Proxy sees change. Filesystem routing, <code>redirects</code>, and <code>rewrites</code> from <code>next.config.js</code> behave the same.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="reading-the-url-as-the-client-sent-it">Reading the URL as the client sent it</h3>
<p>During client-side navigation, Next.js adds an <code>_rsc</code> query parameter and its internal navigation headers to the request. With the option enabled, Proxy can read both.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import type { NextRequest } from 'next/server'

export default function proxy(request: NextRequest) {
  console.log(request.nextUrl.searchParams.get('_rsc'))
  // Enabled: the value Next.js added to the request
  // Disabled: null

  console.log(request.headers.get('rsc'))
  // Enabled: '1' during client-side navigation
  // Disabled: null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export default function proxy(request) {
  console.log(request.nextUrl.searchParams.get('_rsc'))
  // Enabled: the value Next.js added to the request
  // Disabled: null

  console.log(request.headers.get('rsc'))
  // Enabled: '1' during client-side navigation
  // Disabled: null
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
<td><code>v16.0.0</code></td>
<td>Renamed from <code>skipMiddlewareUrlNormalize</code> to <code>skipProxyUrlNormalize</code>.</td>
</tr>
<tr>
<td><code>v13.1.0</code></td>
<td><code>skipMiddlewareUrlNormalize</code> added.</td>
</tr>
</tbody></table>
`
})
