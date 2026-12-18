registerDocument("/docs/app/api-reference/config/next-config-js/serverActions", {
  ko: `<p>Server Actions 행동을 구성하는 옵션은 Next.js 애플리케이션에서 동작합니다. 보안 경계를 포함하여 Server Actions 작업이 어떻게 작동합니까? Server Actions 가이드를 참조하십시오. <a href="#/docs/app/guides/server-actions">↗ Server Actions guide</a></p>
<h2 id="allowedorigins"><code>allowedOrigins</code></h2>
<p><code>experimental.serverActions.allowedOrigins</code>은 Server Actions가 호출될 수 있는 추가 신뢰할 수 있는 호스트의 목록입니다.</p>
<p>cross-site request forgery (CSRF)를 방지하려면 Next.js는 <code>x-forwarded-host</code>를 가진 <code>x-forwarded-host</code>를 가진 요청의 <code>Origin</code> 헤더에 호스트를 비교하거나 <code>x-forwarded-host</code>가 absent 때 호스트를 비교합니다. 잘못된 것은, 기원 호스트가 <code>allowedOrigins</code>에 참여하지 않는 한 거부됩니다. <code>Origin</code> 헤더가 없는 요청은 이 비교를 우회합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Server Action은 Next.js 14 이상에서 기본적으로 안정적이며 활성화됩니다. <code>allowedOrigins</code> 및 <code>bodySizeLimit</code> 옵션은 실험을 유지하고 <code>experimental.serverActions</code> 아래에서 구성해야 합니다.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

module.exports = {
  experimental: {
    serverActions: {
      allowedOrigins: ['my-proxy.com', '*.my-proxy.com'],
    },
  },
}</code></pre>
<h3 id="host-matching">호스트 매칭</h3>
<p>요청 <code>Origin</code> 헤더의 <a href="https://developer.mozilla.org/en-US/docs/Web/API/URL/host">host</a>만이 URL이 하나가 나타날 때 호스트 이름과 포트에 대해 일치합니다. <code>https://my-proxy.com/checkout</code>에서 요청을 위해 <code>my-proxy.com</code>입니다. <code>https://my-proxy.com:8443/checkout</code>, <code>my-proxy.com:8443</code>에서 하나. 동일한 방법을 작성하십시오.</p>
<p>엔트리는 두 개의 와일드 카드를 통해 확장 할 수 있습니다 : <code>*</code>은 호스트의 정확히 하나의 라벨을 의미하며 <code>**</code>는 하나 이상의 경우. 즉, 목록의 두 항목의 예가 왜, 베어 호스트에 대한 하나이며 하위 도메인에 대해 하나.</p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>일치</th>
<th>일치하지 않음</th>
</tr>
</thead>
<tbody><tr>
<td><code>my-proxy.com</code></td>
<td><code>my-proxy.com</code></td>
<td><code>my-proxy.com:8443</code>, <code>app.my-proxy.com</code></td>
</tr>
<tr>
<td><code>*.my-proxy.com</code></td>
<td><code>app.my-proxy.com</code></td>
<td><code>my-proxy.com</code>, <code>app.my-proxy.com:8443</code></td>
</tr>
<tr>
<td><code>**.my-proxy.com</code></td>
<td><code>app.my-proxy.com</code>, <code>app.eu.my-proxy.com</code></td>
<td><code>my-proxy.com</code></td>
</tr>
<tr>
<td><code>my-proxy.com:8443</code></td>
<td><code>my-proxy.com:8443</code></td>
<td><code>my-proxy.com</code></td>
</tr>
</tbody></table>
<p>부분 교체는 지원되지 않습니다. <code>*.my-proxy.com</code>보다 <code>app-*.my-proxy.com</code>를 쓰십시오. <code>**</code>를 사용하여 패턴의 시작에서만 지원됩니다. 포트는 와일드 카드가 될 수 있으므로 전체에서 작성하십시오. <code>my-proxy.com:8443</code>, 또는 <code>*.my-proxy.com:8443</code>는 하위 도메인에 사용됩니다.</p>
<h3 id="reverse-proxies-and-development-tunnels">역 프록시 및 개발 터널</h3>
<p>역 프록시 뒤에, 입력은 프록시가 <code>x-forwarded-host</code>의 공개 호스트를 전달하는 데 걸리는 것이 필요하지 않습니다. 대신 자체 호스트를 전달할 때, 브라우저는 <code>my-proxy.com</code>를 보내며 서버가 <code>localhost:3000</code>와 같은 것을 보고, 잘못이 목록이 무엇인지: 브라우저의 주소 표시줄에 보이는 호스트는 서버 보고서를 추가하지 않는 한, 추가하는 것입니다.</p>
<p>체크는 생산뿐만 아니라 개발에서 실행되므로 목록은 배포 된 앱에 적용되며 로컬 작업에만 적용되지 않습니다.</p>
<p>최상위 <a href="#/docs/app/api-reference/config/next-config-js/allowedDevOrigins">allowedDevOrigins</a> 옵션은 개발 서버 자산과 엔드포인트에 대한 액세스를 별도로 제어합니다. 해당 리소스에 액세스하면 터널 호스트명을 추가합니다. Server Actions가 호스트 비교를 실패하면 <code>experimental.serverActions.allowedOrigins</code>에 추가하십시오. 설정이 모두 필요한 터널:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

module.exports = {
  allowedDevOrigins: ['*.tunnel.example.com'],
  experimental: {
    serverActions: {
      allowedOrigins: ['*.tunnel.example.com'],
    },
  },
}</code></pre>
<h2 id="bodysizelimit"><code>bodySizeLimit</code></h2>
<p>기본적으로 서버 동작에 전송된 요청 몸의 최대 크기는 1MB이며, 데이터의 다량을 파싱하는 과도한 서버 리소스의 소비를 방지하기 위해, DDoS 공격도 가능합니다.</p>
<p>그러나 <code>experimental.serverActions.bodySizeLimit</code> 옵션을 사용하여이 제한을 구성 할 수 있습니다. 바이트 수 또는 바이트로 지원하는 문자열 형식을 가져갈 수 있습니다. 예를 들어 <code>1000</code>, <code>'500kb'</code> 또는 <code>'3mb'</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

module.exports = {
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
}</code></pre>
<p>제한은 <code>multipart/form-data</code>이 경계, 부분 헤더 및 필드 메타데이터에 추가하는 바이트를 포함하여 HTTP 요청 몸에 적용됩니다. 구성 값에 가까운 업로드를 기대하면 이 오버 헤드에 대한 일부 방을 남깁니다. 전형적인 멀티 파트 업로드의 경우, 10-20 KB는 엄지의 합리적인 규칙입니다.</p>
<h2 id="enabling-server-actions-v13">Enabling Server Actions (v13)</h2>
<p>Server Actions는 Next.js 14,에 있는 안정된 기능으로 기본적으로 활성화됩니다. 그러나, 다음의 이전 버전을 사용하는 경우 <code>experimental.serverActions</code>에서 <code>true</code>로 설정하여 활성화할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const config = {
  experimental: {
    serverActions: true,
  },
}

module.exports = config</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
</ul>
`,
  en: `<p>Options for configuring Server Actions behavior in your Next.js application. For how Server Actions work, including the security boundary these options tune, see the <a href="#/docs/app/guides/server-actions">Server Actions guide</a>.</p>
<h2 id="allowedorigins"><code>allowedOrigins</code></h2>
<p><code>experimental.serverActions.allowedOrigins</code> is a list of additional trusted hosts from which Server Actions can be invoked.</p>
<p>To prevent cross-site request forgery (CSRF), Next.js compares the host in the request's <code>Origin</code> header with <code>x-forwarded-host</code>, or <code>host</code> when <code>x-forwarded-host</code> is absent. A mismatch is rejected unless the origin host matches an entry in <code>allowedOrigins</code>. Requests without an <code>Origin</code> header bypass this comparison.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Server Actions are stable and enabled by default in Next.js 14 and later. The <code>allowedOrigins</code> and <code>bodySizeLimit</code> options remain experimental and must be configured under <code>experimental.serverActions</code>.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

module.exports = {
  experimental: {
    serverActions: {
      allowedOrigins: ['my-proxy.com', '*.my-proxy.com'],
    },
  },
}</code></pre>
<h3 id="host-matching">Host matching</h3>
<p>Only the <a href="https://developer.mozilla.org/en-US/docs/Web/API/URL/host"><code>host</code></a> of the request's <code>Origin</code> header is matched against your entries, which is the hostname plus the port when the URL carries one. For a request from <code>https://my-proxy.com/checkout</code>, that is <code>my-proxy.com</code>. For one from <code>https://my-proxy.com:8443/checkout</code>, <code>my-proxy.com:8443</code>. Write your entries the same way.</p>
<p>Entries can also expand, through two wildcards: a <code>*</code> stands in for exactly one label of the host, and <code>**</code> for one or more. That is why the example above lists two entries, one for the bare host and one for its subdomains.</p>
<table>
<thead>
<tr>
<th>Entry</th>
<th>Matches</th>
<th>Does not match</th>
</tr>
</thead>
<tbody><tr>
<td><code>my-proxy.com</code></td>
<td><code>my-proxy.com</code></td>
<td><code>my-proxy.com:8443</code>, <code>app.my-proxy.com</code></td>
</tr>
<tr>
<td><code>*.my-proxy.com</code></td>
<td><code>app.my-proxy.com</code></td>
<td><code>my-proxy.com</code>, <code>app.my-proxy.com:8443</code></td>
</tr>
<tr>
<td><code>**.my-proxy.com</code></td>
<td><code>app.my-proxy.com</code>, <code>app.eu.my-proxy.com</code></td>
<td><code>my-proxy.com</code></td>
</tr>
<tr>
<td><code>my-proxy.com:8443</code></td>
<td><code>my-proxy.com:8443</code></td>
<td><code>my-proxy.com</code></td>
</tr>
</tbody></table>
<p>Partial replacement is not supported. Write <code>*.my-proxy.com</code>, rather than <code>app-*.my-proxy.com</code>. Using <code>**</code> is only supported at the start of the pattern. A port cannot be wildcarded, so write it out in full: <code>my-proxy.com:8443</code>, or <code>*.my-proxy.com:8443</code> for its subdomains.</p>
<h3 id="reverse-proxies-and-development-tunnels">Reverse proxies and development tunnels</h3>
<p>Behind a reverse proxy, no entry is needed as long as the proxy forwards the public host in <code>x-forwarded-host</code>. When it forwards its own host instead, the browser sends <code>my-proxy.com</code> while the server reports something like <code>localhost:3000</code>, and that mismatch is what this list is for: the host visible in the browser's address bar is the one to add, not the internal one the server reports.</p>
<p>The check runs in production as well as in development, so the list applies to your deployed app and not only to local work.</p>
<p>The top-level <a href="#/docs/app/api-reference/config/next-config-js/allowedDevOrigins"><code>allowedDevOrigins</code></a> option controls access to development-server assets and endpoints separately. Add a tunnel hostname there if access to those resources is blocked. Add it to <code>experimental.serverActions.allowedOrigins</code> if Server Actions fail the host comparison. For a tunnel that needs both settings:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

module.exports = {
  allowedDevOrigins: ['*.tunnel.example.com'],
  experimental: {
    serverActions: {
      allowedOrigins: ['*.tunnel.example.com'],
    },
  },
}</code></pre>
<h2 id="bodysizelimit"><code>bodySizeLimit</code></h2>
<p>By default, the maximum size of the request body sent to a Server Action is 1MB, to prevent the consumption of excessive server resources in parsing large amounts of data, as well as potential DDoS attacks.</p>
<p>However, you can configure this limit using the <code>experimental.serverActions.bodySizeLimit</code> option. It can take the number of bytes or any string format supported by bytes, for example <code>1000</code>, <code>'500kb'</code> or <code>'3mb'</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

module.exports = {
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
}</code></pre>
<p>The limit applies to the raw HTTP request body, including the bytes that <code>multipart/form-data</code> adds for boundaries, part headers, and field metadata. If you expect uploads close to the configured value, leave some room for this overhead. For typical multipart uploads, an additional 10–20 KB is a reasonable rule of thumb.</p>
<h2 id="enabling-server-actions-v13">Enabling Server Actions (v13)</h2>
<p>Server Actions became a stable feature in Next.js 14, and are enabled by default. However, if you are using an earlier version of Next.js, you can enable them by setting <code>experimental.serverActions</code> to <code>true</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const config = {
  experimental: {
    serverActions: true,
  },
}

module.exports = config</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
</ul>
`
})
