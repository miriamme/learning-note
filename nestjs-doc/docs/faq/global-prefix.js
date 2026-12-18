registerDocument("/faq/global-prefix", {
  ko: `<p>HTTP 애플리케이션에 등록된 모든 경로에 대한 접두사를 설정하려면 <code>setGlobalPrefix()</code> 메소드를 <code>INestApplication</code> 인스턴스에 호출합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.setGlobalPrefix('v1');</code></pre>
<p>글로벌 접두사에서 <code>exclude</code> 노선에, <code>exclude</code> 옵션을 사용합니다:</p>
<pre data-lang="typescript"><code>app.setGlobalPrefix('v1', {
  exclude: [{ path: 'health', method: RequestMethod.GET }],
});</code></pre>
<p>또는, 문자열로 경로를 지정할 수 있습니다., 이는 모든 요청 방법을 제외합니다.</p>
<pre data-lang="typescript"><code>app.setGlobalPrefix('v1', { exclude: ['cats'] });</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>path</code> 속성은 <a href="https://github.com/pillarjs/path-to-regexp#parameters">path-to-regexp</a> 패키지를 통해 와일드 카드 매개 변수를 지원합니다. 베어 와일드 카드 asterisks (<code>*</code>)는 deprecated; 사용 매개 변수 (<code>:param</code>) 또는 야생 카드 (<code>*splat</code>) 대신. 이름 와일드카드는 최소 1개의 추가 세그먼트를 필요로 합니다, 그래서 <code>health/*splat</code>는 <code>/health/status</code>를 제외하지만 <code>/health</code> 자체가 아닙니다. 두 가지를 제외하고, 붕대에 와일드 카드를 포장 : <code>health/{*splat&amp;#125;</code>.</p>
</blockquote>
<h2 id="excluded-routes-and-unmatched-requests">예외적인 경로와 일치하지 않는 요청</h2>
<p>예외 경로는 접두사 밖에 등록되지만 Nest는 여전히 핸들러와 일치하지 않는 그들에 대한 요청을 처리합니다. 예를 들어 <code>exclude: ['health']</code>과 <code>GET /health</code> 핸들러만 사용하므로 <code>POST /health</code> 요청은 예외 필터를 통해 진행되며 Nest의 표준 <code>404</code> 응답을 얻습니다.</p>
<p>Express 어댑터를 사용하면 접두사에없는 경로에 요청을 하거나 Nest에 도달하지 못합니다. Express는 기본 <code>404</code> 페이지와 함께 답변합니다. Fastify 어댑터는 Nest에 모든 비유적한 요청을 전달합니다.</p>
<blockquote>
<p>URI 버전 활성화가 활성화 된 <strong>Hint</strong>, exclusions는 버전 세그먼트없이 일치하고 제외 된 루트가 유지됩니다. 예를 들어, <code>exclude: ['health']</code> with <code>defaultVersion: '1'</code>는 <code>/v1/health</code>의 루트를 제공합니다. <a href="#/http/versioning">↗ URI versioning</a></p>
</blockquote>
`,
  en: `<p>To set a prefix for <strong>every route</strong> registered in an HTTP application, call the <code>setGlobalPrefix()</code> method on the <code>INestApplication</code> instance.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.setGlobalPrefix('v1');</code></pre>
<p>To exclude routes from the global prefix, use the <code>exclude</code> option:</p>
<pre data-lang="typescript"><code>app.setGlobalPrefix('v1', {
  exclude: [{ path: 'health', method: RequestMethod.GET }],
});</code></pre>
<p>Alternatively, you can specify a route as a string, which excludes it for every request method:</p>
<pre data-lang="typescript"><code>app.setGlobalPrefix('v1', { exclude: ['cats'] });</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>path</code> property supports wildcard parameters through the <a href="https://github.com/pillarjs/path-to-regexp#parameters">path-to-regexp</a> package. Bare wildcard asterisks (<code>*</code>) are deprecated; use parameters (<code>:param</code>) or named wildcards (<code>*splat</code>) instead. A named wildcard requires at least one extra segment, so <code>health/*splat</code> excludes <code>/health/status</code> but not <code>/health</code> itself. To exclude both, wrap the wildcard in braces: <code>health/{*splat&amp;#125;</code>.</p>
</blockquote>
<h2 id="excluded-routes-and-unmatched-requests">Excluded routes and unmatched requests</h2>
<p>Excluded routes are registered outside the prefix, but Nest still handles requests to them that don't match a handler. For example, with <code>exclude: ['health']</code> and only a <code>GET /health</code> handler, a <code>POST /health</code> request goes through your exception filters and gets Nest's standard <code>404</code> response.</p>
<p>With the Express adapter, a request to a path that is neither under the prefix nor excluded never reaches Nest: Express answers it with its default <code>404</code> page. The Fastify adapter passes every unmatched request to Nest.</p>
<blockquote>
<p><strong>Hint</strong> With <a href="#/http/versioning">URI versioning</a> enabled, exclusions are matched without the version segment, and an excluded route keeps it. For example, <code>exclude: ['health']</code> with <code>defaultVersion: '1'</code> serves the route at <code>/v1/health</code>.</p>
</blockquote>
`
})
