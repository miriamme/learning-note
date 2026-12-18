registerDocument("/docs/app/api-reference/config/next-config-js/deploymentId", {
  ko: `<p><code>deploymentId</code> 옵션은 배포에 대한 식별자를 설정할 수 있습니다. 이 식별자는 롤링 배포 중에 버전 스쿠우 보호 및 캐시 busting에 사용됩니다. <a href="#/docs/app/guides/self-hosting#version-skew">↗ version skew</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  deploymentId: 'my-deployment-id',
}</code></pre>
<p><code>NEXT_DEPLOYMENT_ID</code> 환경 변수를 사용하여 배포 ID를 설정할 수 있습니다.</p>
<pre data-lang="bash"><code>NEXT_DEPLOYMENT_ID=my-deployment-id next build</code></pre>
<blockquote>
<p>알아 두기</p>
<p>a non-empty <code>NEXT_DEPLOYMENT_ID</code> 환경 변수는 <code>next.config.js</code>에 배포된 값에 대해 우선적으로 수행됩니다.</p>
</blockquote>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p><code>deploymentId</code>이 구성되면 Next.js:</p>
<ol>
<li><code>?dpl=&lt;deploymentId&gt;</code>을 정적 자산 URL(JavaScript, CSS, 이미지)에 Appends</li>
<li><code>x-deployment-id</code> 헤더를 클라이언트 측 네비게이션 요청에 추가</li>
<li><code>x-nextjs-deployment-id</code> 헤더를 네비게이션 응답에 추가합니다.</li>
<li><code>&lt;html&gt;</code> 요소에 <code>data-dpl-id</code> 속성을 주사</li>
<li>deployId를 <code>'use cache'</code> 캐시 키에서 빌드 ID의 장소에 사용합니다. 키가 빌드 ID를 포함하면 배포 ID가 캐시 항목이 유효하지 않습니다. <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">↗ 'use cache' cache key</a></li>
</ol>
<p>클라이언트가 배포 ID와 서버 (응답 헤더를 통해) 사이에 mismatch를 감지하면 클라이언트 측 내비게이션 대신 하드 네비게이션 (전체 페이지 재부하)를 트리거합니다. 이 기능은 항상 일관된 배포판에서 자산과 서버 기능을받습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 수신 요청에 <code>?dpl=</code> 쿼리 매개 변수를 읽지 않습니다. 쿼리 매개 변수는 캐시 버스팅 (브라우저와 CDNs fetch 신선한 자산을 처리), 라우팅에 대한. 버전이 필요한 경우, 호스팅 제공업체 또는 CDN 문서에 문의하여 배포 기반 라우팅을 구현합니다.</p>
</blockquote>
<h2 id="use-cases">사용 사례</h2>
<h3 id="rolling-deployments">롤링 배포</h3>
<p>롤링 배포 중에 일부 서버 인스턴스는 다른 사람이 여전히 오래된 버전을 실행하는 동안 새로운 버전을 실행할 수 있습니다. 배포 ID없이 사용자는 이전과 새로운 자산의 혼합을받을 수 있습니다. 오류를 발생.</p>
<p>설정할 때 <code>deploymentId</code> 을 설정하면:</p>
<ul>
<li>클라이언트는 항상 일치 배치 버전에서 자산을 요청</li>
<li>Mismatches는 올바른 자산을 잡아 전체 재로드를 트리거합니다.</li>
<li>Server Functions는 배포 경계에서 올바르게 작동합니다.</li>
</ul>
<h3 id="multi-server-environments">멀티 서버 환경</h3>
<p>로드밸런서 뒤에 Next.js 애플리케이션의 여러 인스턴스를 실행할 때, 동일한 배포에 대한 모든 인스턴스는 동일한 <code>deploymentId</code>을 사용해야 합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  deploymentId: process.env.DEPLOYMENT_VERSION || process.env.GIT_SHA,
}</code></pre>
<p>1-deployment 값은 요청이 배포에 의해 경로를 갖는 경우에만 skew를 피합니다. Next.js는 <code>?dpl=</code>에 경로를 하지 않습니다. 따라서 라우팅은 호스트 또는 CDN에서 제공됩니다. 이외, 롤아웃 중에 다른 배포에서 인스턴스를 도달하는 클라이언트는 탐색보다는 다시로드됩니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td>페이지 라우터는 빌드 ID보다는 응답 헤더에서 버전 스쿠를 감지하고 <code>deploymentId</code>이 설정되면 빌드 ID가 일정합니다.</td>
</tr>
<tr>
<td><code>v14.1.4</code></td>
<td><code>deploymentId</code>은 최고 수준의 구성 옵션으로 안정화되었습니다.</td>
</tr>
<tr>
<td><code>v13.4.10</code></td>
<td><code>experimental.deploymentId</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<ul>
<li><a href="#/docs/app/guides/self-hosting#version-skew">Self-Hosting - 버전 Skew</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/generateBuildId">generateBuildId</a></li>
</ul>
`,
  en: `<p>The <code>deploymentId</code> option allows you to set an identifier for your deployment. This identifier is used for <a href="#/docs/app/guides/self-hosting#version-skew">version skew</a> protection and cache busting during rolling deployments.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  deploymentId: 'my-deployment-id',
}</code></pre>
<p>You can also set the deployment ID using the <code>NEXT_DEPLOYMENT_ID</code> environment variable:</p>
<pre data-lang="bash"><code>NEXT_DEPLOYMENT_ID=my-deployment-id next build</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A non-empty <code>NEXT_DEPLOYMENT_ID</code> environment variable takes precedence over the <code>deploymentId</code> value in <code>next.config.js</code>.</p>
</blockquote>
<h2 id="how-it-works">How it works</h2>
<p>When a <code>deploymentId</code> is configured, Next.js:</p>
<ol>
<li>Appends <code>?dpl=&lt;deploymentId&gt;</code> to static asset URLs (JavaScript, CSS, images)</li>
<li>Adds an <code>x-deployment-id</code> header to client-side navigation requests</li>
<li>Adds an <code>x-nextjs-deployment-id</code> header to navigation responses</li>
<li>Injects a <code>data-dpl-id</code> attribute on the <code>&lt;html&gt;</code> element</li>
<li>Uses the <code>deploymentId</code> in place of the build ID in the <a href="#/docs/app/api-reference/directives/use-cache#cache-keys"><code>'use cache'</code> cache key</a>. When the key includes a build ID, changing the deployment ID invalidates those cache entries</li>
</ol>
<p>When the client detects a mismatch between its deployment ID and the server's (via the response header), it triggers a hard navigation (full page reload) instead of a client-side navigation. This ensures users always receive assets and Server Functions from a consistent deployment version.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js does not read the <code>?dpl=</code> query parameter on incoming requests. The query parameter is for cache busting (ensuring browsers and CDNs fetch fresh assets), not for routing. If you need version-aware routing, consult your hosting provider or CDN's documentation for implementing deployment-based routing.</p>
</blockquote>
<h2 id="use-cases">Use cases</h2>
<h3 id="rolling-deployments">Rolling deployments</h3>
<p>During a rolling deployment, some server instances may be running the new version while others are still running the old version. Without a deployment ID, users might receive a mix of old and new assets, causing errors.</p>
<p>Setting a consistent <code>deploymentId</code> per deployment ensures:</p>
<ul>
<li>Clients always request assets from a matching deployment version</li>
<li>Mismatches trigger a full reload to fetch the correct assets</li>
<li>Server Functions work correctly across deployment boundaries</li>
</ul>
<h3 id="multi-server-environments">Multi-server environments</h3>
<p>When running multiple instances of your Next.js application behind a load balancer, all instances for the same deployment should use the same <code>deploymentId</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  deploymentId: process.env.DEPLOYMENT_VERSION || process.env.GIT_SHA,
}</code></pre>
<p>A per-deployment value only avoids skew if requests are also routed by deployment. Next.js does not route on <code>?dpl=</code>, so that routing comes from your host or CDN. Without it, clients that reach an instance from another deployment during a rollout will reload rather than navigate.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td>Pages Router detects version skew from the response header rather than the build ID, and the build ID is constant when <code>deploymentId</code> is set.</td>
</tr>
<tr>
<td><code>v14.1.4</code></td>
<td><code>deploymentId</code> stabilized as top-level config option.</td>
</tr>
<tr>
<td><code>v13.4.10</code></td>
<td><code>experimental.deploymentId</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<ul>
<li><a href="#/docs/app/guides/self-hosting#version-skew">Self-Hosting - Version Skew</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/generateBuildId">generateBuildId</a></li>
</ul>
`
})
