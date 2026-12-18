registerDocument("/docs/pages/api-reference/config/next-config-js/trailingSlash", {
  ko: `<p>기본적으로 Next.js는 트레일 슬래시 없이 그들의 카운터에 썰기를 썰는 URL을 리디렉션합니다. 예를 들어 <code>/about/</code>은 <code>/about</code>로 리디렉션됩니다. 이 행동을 구성할 수 있습니다 반대 방향으로 행동, 어디 URL을 트레일 스싱 없이는 스싱이 싱싱싱과 함께 그들의 역할을 리디렉션.</p>
<p><code>next.config.js</code>을 열고 <code>trailingSlash</code> 구성을 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
}</code></pre>
<p>이 옵션 설정으로 <code>/about</code> 같은 URL은 <code>/about/</code>로 리디렉션됩니다.</p>
<p><code>trailingSlash: true</code>을 사용할 때 특정 URL은 예외이며, 트레일 슬래시가 부과되지 않습니다.</p>
<ul>
<li>파일과 같은 정적 파일 URL.</li>
<li><code>.well-known/</code>의 모든 경로.</li>
</ul>
<p>예를 들어, 다음 URL은 변경되지 않습니다. <code>/file.txt</code>, <code>images/photos/picture.png</code> 및 <code>.well-known/subfolder/config.json</code>.</p>
<p><a href="#/docs/app/guides/static-exports">output: "export"</a> 구성으로 사용할 때 <code>/about</code> 페이지는 <code>/about/index.html</code> (기본 <code>/about.html</code>에서)를 출력합니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v9.5.0</code></td>
<td><code>trailingSlash</code> 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>By default Next.js will redirect URLs with trailing slashes to their counterpart without a trailing slash. For example <code>/about/</code> will redirect to <code>/about</code>. You can configure this behavior to act the opposite way, where URLs without trailing slashes are redirected to their counterparts with trailing slashes.</p>
<p>Open <code>next.config.js</code> and add the <code>trailingSlash</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  trailingSlash: true,
}</code></pre>
<p>With this option set, URLs like <code>/about</code> will redirect to <code>/about/</code>.</p>
<p>When using <code>trailingSlash: true</code>, certain URLs are exceptions and will not have a trailing slash appended:</p>
<ul>
<li>Static file URLs, such as files with extensions.</li>
<li>Any paths under <code>.well-known/</code>.</li>
</ul>
<p>For example, the following URLs will remain unchanged: <code>/file.txt</code>, <code>images/photos/picture.png</code>, and <code>.well-known/subfolder/config.json</code>.</p>
<p>When used with <a href="#/docs/app/guides/static-exports"><code>output: "export"</code></a> configuration, the <code>/about</code> page will output <code>/about/index.html</code> (instead of the default <code>/about.html</code>).</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v9.5.0</code></td>
<td><code>trailingSlash</code> added.</td>
</tr>
</tbody></table>
`
})
