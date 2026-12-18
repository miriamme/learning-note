registerDocument("/docs/pages/api-reference/config/next-config-js/allowedDevOrigins", {
  ko: `<p>Next.js 블록 크로스 라이진 요청은 기본적으로 unauthorized 액세스를 방지하기 위해 개발 중에 dev-only 자산 및 엔드포인트를 차단합니다.</p>
<p>다음을 구성하려면.js 애플리케이션을 구성하려면 호스트 이름 이외의 소스에서 요청을 허용하기 위해 서버가 초기화 된 (<code>localhost</code> 기본적으로), <code>allowedDevOrigins</code> 구성 옵션을 사용합니다.</p>
<p><code>allowedDevOrigins</code>은 개발 모드에서 dev 서버를 요청할 수 있는 추가적인 소스를 설정할 수 있습니다. 예를 들어, <code>local-origin.dev</code>를 <code>localhost</code> 대신 사용하려면 <code>next.config.js</code>을 열고 <code>allowedDevOrigins</code> 구성을 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev'],
}</code></pre>
<p><a href="https://developer.mozilla.org/en-US/docs/Web/API/URL/hostname">hostname</a>의 요청 <code>Origin</code> 헤더는 항목에 대해 일치합니다. <code>http://local-origin.dev:3000/dashboard?tab=1</code>에서 요청을 위해 <code>local-origin.dev</code>입니다. 계획, 포트, 경로, 그리고 쿼리 문자열 무시됩니다. <code>https://</code>없이, 포트없이도, 그 방법을 쓰는 항목.</p>
<p>dev 자산을 로딩하는 스크립트 태그와 같은 no-cors 크로스 사이트 요청은 <code>Origin</code> 헤더를 보냅니다. 대신 <code>Referer</code> 호스트 이름에 해당됩니다.</p>
<p>엔트리는 두 개의 와일드 카드를 통해 확장 할 수 있습니다 : <code>*</code>은 호스트 이름의 정확히 하나의 라벨을 의미하며 <code>**</code>는 하나 이상의 경우입니다. 즉, 목록의 두 항목의 예가 왜, 베어 호스트 이름의 하나이며 하위 도메인에 대해 하나입니다.</p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>일치</th>
<th>일치하지 않음</th>
</tr>
</thead>
<tbody><tr>
<td><code>local-origin.dev</code></td>
<td><code>local-origin.dev</code></td>
<td><code>team.local-origin.dev</code></td>
</tr>
<tr>
<td><code>*.local-origin.dev</code></td>
<td><code>team.local-origin.dev</code></td>
<td>로컬 리긴.dev, <code>team.eu.local-origin.dev</code></td>
</tr>
<tr>
<td><code>**.local-origin.dev</code></td>
<td>팀.local-origin.dev, team.eu.local-ORIgin.dev</td>
<td><code>local-origin.dev</code></td>
</tr>
</tbody></table>
<p>부분 교체는 지원되지 않습니다. <code>*.local-origin.dev</code>보다 <code>team-*.local-origin.dev</code>를 쓰십시오. <code>**</code>를 사용하여 패턴의 시작에서만 지원됩니다.</p>
<p>dev 서버는 이미 <code>localhost</code>, 그 하위 도메인을 허용하고 호스트 이름은 함께 시작되었습니다. 다른 호스트 이름은 원격 개발을 위해 사용되는 터널과 같은 항목이 필요합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  allowedDevOrigins: ['*.tunnel.example.com'],
}</code></pre>
`,
  en: `<p>Next.js blocks cross-origin requests to dev-only assets and endpoints during development by default to prevent unauthorized access.</p>
<p>To configure a Next.js application to allow requests from origins other than the hostname the server was initialized with (<code>localhost</code> by default), use the <code>allowedDevOrigins</code> config option.</p>
<p><code>allowedDevOrigins</code> lets you set additional origins that can request the dev server in development mode. For example, to use <code>local-origin.dev</code> instead of only <code>localhost</code>, open <code>next.config.js</code> and add the <code>allowedDevOrigins</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev'],
}</code></pre>
<p>Only the <a href="https://developer.mozilla.org/en-US/docs/Web/API/URL/hostname"><code>hostname</code></a> of the request's <code>Origin</code> header is matched against your entries. For a request from <code>http://local-origin.dev:3000/dashboard?tab=1</code>, that is <code>local-origin.dev</code>. The scheme, the port, the path, and the query string are ignored. Write your entries that way too, without <code>https://</code> and without a port.</p>
<p>A no-cors cross-site request, such as a script tag loading a dev asset, sends no <code>Origin</code> header. Those are matched on the <code>Referer</code> hostname instead.</p>
<p>Entries can also expand, through two wildcards: a <code>*</code> stands in for exactly one label of the hostname, and <code>**</code> for one or more. That is why the example above lists two entries, one for the bare hostname and one for its subdomains.</p>
<table>
<thead>
<tr>
<th>Entry</th>
<th>Matches</th>
<th>Does not match</th>
</tr>
</thead>
<tbody><tr>
<td><code>local-origin.dev</code></td>
<td><code>local-origin.dev</code></td>
<td><code>team.local-origin.dev</code></td>
</tr>
<tr>
<td><code>*.local-origin.dev</code></td>
<td><code>team.local-origin.dev</code></td>
<td><code>local-origin.dev</code>, <code>team.eu.local-origin.dev</code></td>
</tr>
<tr>
<td><code>**.local-origin.dev</code></td>
<td><code>team.local-origin.dev</code>, <code>team.eu.local-origin.dev</code></td>
<td><code>local-origin.dev</code></td>
</tr>
</tbody></table>
<p>Partial replacement is not supported. Write <code>*.local-origin.dev</code>, rather than <code>team-*.local-origin.dev</code>. Using <code>**</code> is only supported at the start of the pattern.</p>
<p>The dev server already allows <code>localhost</code>, its subdomains, and the hostname it was started with. Any other hostname needs an entry, such as a tunnel used for remote development:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  allowedDevOrigins: ['*.tunnel.example.com'],
}</code></pre>
`
})
