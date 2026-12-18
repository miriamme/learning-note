registerDocument("/docs/app/api-reference/file-conventions/route-segment-config/preferredRegion", {
  ko: `<blockquote>
<p><strong>Deprecated:</strong></p>
<p><code>preferredRegion</code> 경로 세그먼트 구성은 deprecated. 경로 파일에서 <code>preferredRegion</code> 내보내기을 제거하십시오. 세부 사항에 대한 deprecation 메시지를 참조하십시오. <a href="https://nextjs.org/docs/messages/preferred-region-deprecated">↗ deprecation message</a></p>
</blockquote>
<p><code>preferredRegion</code> 옵션은 경로 세그먼트에 대한 선호하는 배포 영역을 지정할 수 있습니다. 이 값은 배포 플랫폼에 전달됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const preferredRegion = // string || string[]</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const preferredRegion = // string || string[]</code></pre>
<ul>
<li><code>string</code>: 특정 지역에 루트를 배포합니다. 유효한 지역 코드는 플랫폼 별입니다. 예를 들어, <code>'iad1'</code>.</li>
<li><code>string[]</code>: 여러 특정 지역에 루트를 배포합니다. 이 루트는 목록에서 선택된 단일 하나가 아닌 모든 목록 영역으로 배포됩니다. 예를 들어, <code>['iad1', 'sfo1']</code>.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>preferredRegion</code>이 지정되지 않은 경우, 가장 가까운 부모 레이아웃의 옵션을 상속합니다. 루트 레이아웃은 <code>'auto'</code>로 기본입니다. Route Handlers는 자체 내보내기만 사용합니다.</li>
<li>아이 세그먼트의 값은 부모를 무시하지 않습니다, 값은 합병되지 않습니다.</li>
<li>Next.js는 배포 플랫폼으로 지역 값을 전달합니다. 정확한 행동과 사용 가능한 지역 코드는 플랫폼 별입니다. 지원되는 값에 대한 배포 플랫폼의 문서에 참조하십시오.</li>
</ul>
</blockquote>
<h2 id="vercel">Vercel</h2>
<p>Vercel의 Next.js를 배포하면 이전에 <code>export const runtime = 'edge'</code>과 함께 지원되었습니다. <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">↗ deprecated</a></p>
<ul>
<li><code>'auto'</code> (기본값): 기본 지역을 사용합니다.</li>
<li><code>'global'</code>: 모든 availableregions에 경로 배포.</li>
<li><code>'home'</code>: 집 지역으로의 루트를 배치하는 예.</li>
</ul>
<p>지원되지 않은 값이 전달되면 오류가 발생합니다.</p>
`,
  en: `<blockquote>
<p><strong>Deprecated:</strong></p>
<p>The <code>preferredRegion</code> route segment config is deprecated. Remove the <code>preferredRegion</code> export from your route files. See the <a href="https://nextjs.org/docs/messages/preferred-region-deprecated">deprecation message</a> for details.</p>
</blockquote>
<p>The <code>preferredRegion</code> option allows you to specify the preferred deployment region for a route segment. This value is passed to your deployment platform.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const preferredRegion = // string || string[]</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="layout.js | page.js | route.js"'><code>export const preferredRegion = // string || string[]</code></pre>
<ul>
<li><strong><code>string</code></strong>: Deploy the route to a specific region. Available region codes are platform-specific. For example, <code>'iad1'</code>.</li>
<li><strong><code>string[]</code></strong>: Deploy the route to multiple specific regions. The route is deployed to <strong>all</strong> listed regions, not a single one chosen from the list. For example, <code>['iad1', 'sfo1']</code>.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If a <code>preferredRegion</code> is not specified, it will inherit the option of the nearest parent layout. The root layout defaults to <code>'auto'</code>. Route Handlers use only their own export.</li>
<li>A child segment's value overrides the parent, values are not merged.</li>
<li>Next.js passes the region values through to the deployment platform. The exact behavior and available region codes are platform-specific. Refer to your deployment platform's documentation for supported values.</li>
</ul>
</blockquote>
<h2 id="vercel">Vercel</h2>
<p>If deploying Next.js on Vercel, regions were previously only supported with <code>export const runtime = 'edge'</code>, which is now <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">deprecated</a>. The following options can be passed:</p>
<ul>
<li><strong><code>'auto'</code></strong> (default): Uses the default region.</li>
<li><strong><code>'global'</code></strong>: Prefer deploying the route to all availableregions.</li>
<li><strong><code>'home'</code></strong>: Prefer deploying the route to the home region.</li>
</ul>
<p>If an unsupported value is passed, an error will be thrown.</p>
`
})
