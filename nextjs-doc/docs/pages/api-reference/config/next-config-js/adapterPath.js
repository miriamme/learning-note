registerDocument("/docs/pages/api-reference/config/next-config-js/adapterPath", {
  ko: `<p>Next.js는 내장 어댑터 API를 제공합니다. 배포 플랫폼 또는 빌드 시스템을 통해 Next.js 빌드 프로세스와 통합할 수 있습니다.</p>
<p>전체 참조 구현을 위해 <a href="https://github.com/nextjs/adapter-vercel">nextjs/adapter-vercel</a> 어댑터를 참조하십시오.</p>
<h2 id="configuration">설정</h2>
<p>어댑터를 사용하려면 <code>adapterPath</code>의 어댑터 모듈에 경로를 지정하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  adapterPath: require.resolve('./my-adapter.js'),
}

module.exports = nextConfig</code></pre>
<p>또는 <code>NEXT_ADAPTER_PATH</code>은 배포 플랫폼에서 Zero-config 사용량을 설정할 수 있습니다.</p>
<h2 id="adapters">어댑터</h2>
<p>전체 어댑터 구현 세부 사항에 대 한, 전용 어댑터 섹션을 사용:</p>
<ul>
<li><a href="#/docs/app/api-reference/adapters/configuration">설정</a></li>
<li><a href="#/docs/app/api-reference/adapters/creating-an-adapter">어댑터 만들기</a></li>
<li><a href="#/docs/app/api-reference/adapters/api-reference">API 레퍼런스</a></li>
<li><a href="#/docs/app/api-reference/adapters/testing-adapters">어댑터 테스트</a></li>
<li><a href="#/docs/app/api-reference/adapters/routing-with-next-routing">@next/routing으로 라우팅하기</a></li>
<li><a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">어댑터에 PPR 구현</a></li>
<li><a href="#/docs/app/api-reference/adapters/runtime-integration">런타임 통합</a></li>
<li><a href="#/docs/app/api-reference/adapters/invoking-entrypoints">진입점 호출</a></li>
<li><a href="#/docs/app/api-reference/adapters/output-types">출력 유형</a></li>
<li><a href="#/docs/app/api-reference/adapters/routing-information">라우팅 정보</a></li>
<li><a href="#/docs/app/api-reference/adapters/use-cases">사용 사례</a></li>
</ul>
<h2 id="creating-an-adapter">어댑터 만들기</h2>
<p><a href="#/docs/app/api-reference/adapters/creating-an-adapter">어댑터 만들기</a>.</p>
<h2 id="api-reference">API 레퍼런스</h2>
<p>API 참조. <a href="#/docs/app/api-reference/adapters/api-reference">↗ API 레퍼런스</a></p>
<h2 id="testing-adapters">어댑터 테스트</h2>
<p>테스트 어댑터를 참조하십시오. <a href="#/docs/app/api-reference/adapters/testing-adapters">↗ 어댑터 테스트</a></p>
<h2 id="routing-with-nextrouting"><code>@next/routing</code>으로 라우팅하기</h2>
<p><code>@next/routing</code>로 여정을 보세요. <a href="#/docs/app/api-reference/adapters/routing-with-next-routing">↗ @next/routing으로 라우팅하기</a></p>
<h2 id="implementing-ppr-in-an-adapter">어댑터에 PPR 구현</h2>
<p>어댑터에서 PPR 구현을 참조하십시오. <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">↗ 어댑터에 PPR 구현</a></p>
<h2 id="runtime-integration">런타임 통합</h2>
<p>Runtime 통합을 참조하십시오. <a href="#/docs/app/api-reference/adapters/runtime-integration">↗ 런타임 통합</a></p>
<h2 id="invoking-entrypoints">진입점 호출</h2>
<p><a href="#/docs/app/api-reference/adapters/invoking-entrypoints">Invoking Entrypoints</a>를 참조하십시오.</p>
<h2 id="output-types">출력 유형</h2>
<p><a href="#/docs/app/api-reference/adapters/output-types">출력 유형</a> 보기.</p>
<h2 id="routing-information">라우팅 정보</h2>
<p>See <a href="#/docs/app/api-reference/adapters/routing-information">Routing Information</a>.</p>
<h2 id="use-cases">사용 사례</h2>
<p><a href="#/docs/app/api-reference/adapters/use-cases">사용 사례</a> 보기.</p>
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
<td><code>adapterPath</code> 안정화 및 <code>experimental.adapterPath</code>에서 최고 수준의 <code>adapterPath</code> 옵션으로 이동.</td>
</tr>
</tbody></table>
`,
  en: `<p>Next.js provides a built-in adapters API. It allows deployment platforms or build systems to integrate with the Next.js build process.</p>
<p>For a full reference implementation, see the <a href="https://github.com/nextjs/adapter-vercel"><code>nextjs/adapter-vercel</code></a> adapter.</p>
<h2 id="configuration">Configuration</h2>
<p>To use an adapter, specify the path to your adapter module in <code>adapterPath</code>:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  adapterPath: require.resolve('./my-adapter.js'),
}

module.exports = nextConfig</code></pre>
<p>Alternatively <code>NEXT_ADAPTER_PATH</code> can be set to enable zero-config usage in deployment platforms.</p>
<h2 id="adapters">Adapters</h2>
<p>For full adapter implementation details, use the dedicated Adapters section:</p>
<ul>
<li><a href="#/docs/app/api-reference/adapters/configuration">Configuration</a></li>
<li><a href="#/docs/app/api-reference/adapters/creating-an-adapter">Creating an Adapter</a></li>
<li><a href="#/docs/app/api-reference/adapters/api-reference">API Reference</a></li>
<li><a href="#/docs/app/api-reference/adapters/testing-adapters">Testing Adapters</a></li>
<li><a href="#/docs/app/api-reference/adapters/routing-with-next-routing">Routing with <code>@next/routing</code></a></li>
<li><a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">Implementing PPR in an Adapter</a></li>
<li><a href="#/docs/app/api-reference/adapters/runtime-integration">Runtime Integration</a></li>
<li><a href="#/docs/app/api-reference/adapters/invoking-entrypoints">Invoking Entrypoints</a></li>
<li><a href="#/docs/app/api-reference/adapters/output-types">Output Types</a></li>
<li><a href="#/docs/app/api-reference/adapters/routing-information">Routing Information</a></li>
<li><a href="#/docs/app/api-reference/adapters/use-cases">Use Cases</a></li>
</ul>
<h2 id="creating-an-adapter">Creating an Adapter</h2>
<p>See <a href="#/docs/app/api-reference/adapters/creating-an-adapter">Creating an Adapter</a>.</p>
<h2 id="api-reference">API Reference</h2>
<p>See <a href="#/docs/app/api-reference/adapters/api-reference">API Reference</a>.</p>
<h2 id="testing-adapters">Testing Adapters</h2>
<p>See <a href="#/docs/app/api-reference/adapters/testing-adapters">Testing Adapters</a>.</p>
<h2 id="routing-with-nextrouting">Routing with <code>@next/routing</code></h2>
<p>See <a href="#/docs/app/api-reference/adapters/routing-with-next-routing">Routing with <code>@next/routing</code></a>.</p>
<h2 id="implementing-ppr-in-an-adapter">Implementing PPR in an Adapter</h2>
<p>See <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">Implementing PPR in an Adapter</a>.</p>
<h2 id="runtime-integration">Runtime Integration</h2>
<p>See <a href="#/docs/app/api-reference/adapters/runtime-integration">Runtime Integration</a>.</p>
<h2 id="invoking-entrypoints">Invoking Entrypoints</h2>
<p>See <a href="#/docs/app/api-reference/adapters/invoking-entrypoints">Invoking Entrypoints</a>.</p>
<h2 id="output-types">Output Types</h2>
<p>See <a href="#/docs/app/api-reference/adapters/output-types">Output Types</a>.</p>
<h2 id="routing-information">Routing Information</h2>
<p>See <a href="#/docs/app/api-reference/adapters/routing-information">Routing Information</a>.</p>
<h2 id="use-cases">Use Cases</h2>
<p>See <a href="#/docs/app/api-reference/adapters/use-cases">Use Cases</a>.</p>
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
<td><code>adapterPath</code> stabilized and moved from <code>experimental.adapterPath</code> to the top-level <code>adapterPath</code> option.</td>
</tr>
</tbody></table>
`
})
