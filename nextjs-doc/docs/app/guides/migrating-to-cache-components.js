registerDocument("/docs/app/guides/migrating-to-cache-components", {
  ko: `<p>Cache 컴포넌트이 활성화되면 <code>dynamic</code>, <code>revalidate</code>, <code>fetchCache</code>과 같은 경로 세그먼트 구성이 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 및 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 교체됩니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p>이 마이그레이션은 즉시 탐색 검증에 의해 구동됩니다. Cache 컴포넌트가 활성화되어 Next.js는 각 경로가 즉시 렌더링하고 오류 또는 통찰력으로 차단되는 코드를 표면이 있는지 여부를 개발하는 데 유효합니다.</p>
<h2 id="use-the-adoption-skill-recommended">채택 기술을 사용하십시오 (추천)</h2>
<p><a href="#/docs/app/guides/ai-agents#next-cache-components-adoption">next-cache-components-adoption</a> 기술은 코딩 에이전트와이 마이그레이션을 구동, 한 번에 한 기능, 모든 기능 경계에서 검사. 그것은 두 가지 모드를 지원:</p>
<ul>
<li>Incremental. 검증에서 모든 경로를 선택 한 단일 기계 PR을 열고, 다음 각 기능을 따라 업 PR로 발송합니다. 이 자동화는 아래에서 증가시키는 채택을 자동화합니다. <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">↗ incrementally 채택</a></li>
<li>직접. 1개의 분지에 있는 각 경로을 채택합니다.</li>
</ul>
<p>기술을 설치</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-adoption</code></pre>
<p>그런 다음이 프롬프트를 주십시요:</p>
<p>다음 캐시 컴포넌트-adoption 기술을 사용하여이 프로젝트의 캐시 컴포넌트를 채택한다.</p>
<h2 id="or-migrate-by-hand">손으로 또는 마이그레이션</h2>
<p>손으로 기존 앱을 마이그레이션하면 순서대로 몇 단계가 표시됩니다.</p>
<ol>
<li><code>next.config.ts</code>의 Cache 컴포넌트. <a href="#/docs/app/guides/migrating-to-cache-components#enable-cache-components">↗ Enable Cache 컴포넌트</a></li>
<li>접근 방식을 결정하십시오. 모든 경로를 지금 변환하거나 검증을 먼저 끄고 한 번에 변환하여 증가 경로를 채택하십시오. <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">↗ adopt incrementally</a> <a href="#/docs/app/guides/migrating-to-cache-components#opting-out-of-validation">↗ opting routes out of validation</a></li>
<li>유효성 검사 오류를 따르고 표면이 발생하며, Cache 부품과 Cache 구성을 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 또는 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>의 실행 시간 데이터를 감싸는 데 없는 데이터를 매번 구성합니다. 각 설정과 API를 커버 아래의 각 키 섹션. <a href="#/docs/app/guides/migrating-to-cache-components#following-validation">↗ Follow the validation errors and insights</a></li>
</ol>
<p>기존 <code>fetch</code> 및 <code>unstable_cache</code> 캐싱은 작동을 유지. <code>unstable_cache</code> 마이그레이션 옵션이며 나중에 발생할 수 있습니다.</p>
<p>일부 표면이 자신의 단계가</p>
<ul>
<li>동적 퍼퓸 루트를 들어, <a href="#/docs/app/guides/migrating-to-cache-components#generatestaticparams-and-dynamicparams">generateStaticParams</a> 지침을 따르십시오.</li>
<li>메타데이터의 경우 <code>generateMetadata</code>과 <code>generateViewport</code> 지도를 따르십시오. <a href="#/docs/app/guides/migrating-to-cache-components#generatemetadata-and-generateviewport">↗ generateMetadata 및 generateViewport</a></li>
</ul>
<p>아래 섹션은 각 구성과 API를 커버하고 캐시 컴포넌트의 밑에 수행 할 수 있습니다.</p>
<h2 id="enable-cache-components">Enable Cache 컴포넌트</h2>
<p>캐시 컴포넌트는 다음을 요구합니다.js 16. 다음을 위해서는 먼저 업그레이드하십시오. 16 업그레이드 가이드. 이전 버전에서 사용하려면 16을 계속 도달하기 전에 업그레이드 가이드를 통해 작동합니다. <a href="#/docs/app/guides/upgrading/version-16">↗ version 16 upgrade guide</a> <a href="#/docs/app/guides/upgrading">↗ upgrade guides</a></p>
<p><code>next.config.ts</code>의 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a> 플래그를 활성화:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>experimental.dynamicIO</code> 또는 <code>experimental.useCache</code>를 사용하던 경우 <code>cacheComponents</code>는 그(것)들을 대체합니다. 버전 16 업그레이드 가이드를 참조하십시오. <a href="#/docs/app/guides/upgrading/version-16#experimentaldynamicio-and-experimentalusecache">↗ version 16 upgrade guide</a></p>
</blockquote>
<p>플래그를 활성화한 후, <code>dynamic</code>, <code>revalidate</code> 또는 <code>fetchCache</code>을 내보내는 경로 세그먼트는 오류가 발생합니다. 그 구성을 대체하여 시작하십시오. 아래의 섹션은 각 것을 설명합니다.</p>
<h2 id="opting-out-of-validation">검증을 통한</h2>
<p>유효한 통찰력 또는 오류는 즉시 렌더링되지 않습니다. 권장 사항을 따르는 것에 의해 해결 : <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>을 사용하여 데이터를 캐시하거나 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>에서 포장하십시오. 아직 주소를 입력하지 못하면 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant</a> config를 <code>false</code>로 설정하여 ( 레이아웃, 페이지, 병렬 슬롯)을 올리는 세그먼트에 설정한 다음 나중에 다시 돌아옵니다.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export const instant = false</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>instant = false</code>은 블록을 허용하는 세그먼트를 표시합니다. 동적인 경로가 아니라, 진정한 사전 렌더링 가능한 경로는 여전히 정적 쉘을 발송하지 않습니다. 또한 비동기 IO 빌드 오류가 명확하지 않습니다 : <code>new Date()</code>, <code>Math.random()</code>, <code>crypto.randomUUID()</code>과 같은 호출은 여전히 사전 렌더링을 실패합니다. incrementally를 채택하십시오. <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">↗ incrementally 채택</a></p>
</blockquote>
<h2 id="adopting-incrementally">incrementally 채택</h2>
<p>한 번에 모든 경로을 마이그레이션 할 필요가 없습니다. <code>instant = false</code>은 전체 애플리케이션을 구축하고 첫 번째 실행을 얻고, 한 번에 경로을 변환 할 수 있습니다.</p>
<ol>
<li><p>각 경로 세그먼트 구성을 실행하고 기동을 활성화합니다. <a href="#/docs/app/guides/migrating-to-cache-components#dynamic--force-dynamic">dynamic = "force-dynamic"</a>, <a href="#/docs/app/guides/migrating-to-cache-components#dynamic--force-static">dynamic = "force-static"</a>, <a href="#/docs/app/guides/migrating-to-cache-components#dynamic--error">dynamic = "error"</a>, <a href="#/docs/app/guides/migrating-to-cache-components#revalidate">revalidate</a>, <a href="#/docs/app/guides/migrating-to-cache-components#fetchcache">fetchCache</a>에 대한 아래의 관련 섹션을 따르십시오. 동적 퍼퓸 루트를 들어, <a href="#/docs/app/guides/migrating-to-cache-components#generatestaticparams-and-dynamicparams">generateStaticParams</a> 지도를 따릅니다. 아직도 즉시 더 이상 일을 필요로하는 경로.</p>
</li>
<li><p>준비가 되지 않은 경로에서. 통찰력 또는 오류가 나타나는 곳, 그것을 제기하는 세그먼트에 즉시 = false를 설정합니다. 전체 앱에서 한 패스를 수행하려면 캐시 컴포넌트 인 턴시 코드가 실행되며, 모든 페이지, 레이아웃 및 기본에 대한 선택 아웃을 추가하는 것은 이미 즉시 선언하지 않습니다. <a href="#/docs/app/guides/upgrading/codemods#cache-components-instant-false">↗ cache-components-instant-false</a></p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary cache-components-instant-false ./app</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>./src/app</code>을 <code>src/</code> 프로젝트에서 전달합니다. 잘못된 경로는 <code>0 ok</code>를 실패 대신보고 있으므로 파일 수를 확인합니다.</p>
</blockquote>
<p>앱은 건물과 서빙을 유지하고, 이제는 옵트 아웃 경로에 대한 검증을 갖게됩니다.</p>
</li>
<li><p>비동기 IO 오류 수정. <code>instant = false</code>을 설정하면 <code>Date.now()</code> 또는 <code>new Date()</code>, <a href="https://nextjs.org/docs/messages/blocking-prerender-random">Math.random()</a> 또는 암호화 API에 대한 오류를 명확하게하지 않습니다. 서버 컴포넌트의 신선한 값에 대해서는 <code>&lt;Suspense&gt;</code>의 컴포넌트를 감싸고 <code>io()</code>를 읽기 전에 기다리십시오. 공유할 수 있는 경우 대신 값들을 캐시합니다. 클라이언트 컴포넌트가 렌더링 중 값을 읽으면, Suspense에서 포장하십시오. <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time">↗ Date.now() or new Date()</a> <a href="https://nextjs.org/docs/messages/blocking-prerender-crypto">↗ crypto APIs</a> <a href="#/docs/app/api-reference/functions/io">↗ await io()</a> <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time-client#wrap-in-or-move-into-suspense">↗ wrap it in Suspense</a></p>
</li>
<li><p>한 번에 한 경로를 변환합니다. 경로에서 <code>instant = false</code>을 제거 한 다음 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>로 캐싱 데이터에 대한 통찰력을 해결하거나 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>에서 실행 시간 데이터를 감싸. 경로가 선택되지 때까지 반복하십시오.</p>
</li>
</ol>
<h2 id="following-validation">유효성에 따라</h2>
<p>Cache 컴포넌트는 개발 및 표면 오류 및 통찰력에 루트를 검증합니다. 일부는이처럼 보이고, 영향을받는 컴포넌트를 남는 것은 수정을 지적합니다.</p>
<p>Cache: 컴포넌트 또는 데이터 캐시 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">↗ Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;
}</code></pre>
<p>스트림: 랩에서 또는 스스펜스로 이동 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">↗ Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>각 카드는 클릭 가능 하 고 패턴, 코드 샘플, 및 무역 오프 페이지를 열 수 있습니다. 그들이 사라질 때까지 통찰력과 오류를 통해 일. 전체 검증 작업 흐름을 위해 DevTools 및 CI 테스트는 즉각적인 탐색 가이드를 참조하십시오. <a href="#/docs/app/guides/instant-navigation">↗ instant navigation guide</a></p>
<p>Insights는 HTTP 응답에서 표시하지 않습니다. 오프 종료 경로는 여전히 <code>200</code>을 반환하여 렌더링 HTML에서 dev. 통찰력은 dev 오버레이, dev-server 로그 또는 MCP <code>get_errors</code> 도구에서만 나타납니다. 그(것)들을 보시려면, 오버레이(또는 MCP)를 읽어 보세요. <a href="#/docs/app/guides/mcp">↗ MCP get_errors tool</a></p>
<h2 id="dynamic--force-dynamic"><code>dynamic = "force-dynamic"</code></h2>
<p>config를 제거한다. Cache 컴포넌트가 없다면 <code>dynamic = 'force-dynamic'</code>은 모든 요청에 대한 전체 경로 렌더링하고 <code>fetch</code> 요청을 uncached했다. Cache 컴포넌트, uncached 데이터 및 요청 시간 APIs 이미 요청 시간에 실행. Next.js는 정적 또는 캐시 된 UI를 그들 주위에 미리 정의합니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></p>
<p>config 제거 후, 어떤 유효성 오류나 통찰력을 따르십시오. <a href="#/docs/app/guides/migrating-to-cache-components#following-validation">↗ follow any validation errors or insights</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const dynamic = 'force-dynamic'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const dynamic = 'force-dynamic'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="dynamic--force-static"><code>dynamic = "force-static"</code></h2>
<p>config를 제거하고, 그 캐싱을 명시합니다. 캐시 컴포넌트가 없다면, <code>dynamic = 'force-static'</code>은 경로를 미리 강제로 강제로, 데이터를 캐시하고 <code>cookies()</code>, <code>headers()</code> 및 <code>useSearchParams()</code>가 빈 값을 반환합니다.</p>
<p><a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 및 적절한 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 재사용되어야하는 캐시 데이터. 구성을 제거한 후, 요청시 API는 실제 요청 값을 읽습니다. 경로가 완전히 미리 결정되어야하는 경우 의존성을 제거하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const dynamic = 'force-static'

export default async function Page() {
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cacheLife } from 'next/cache'

// After
export default async function Page() {
  'use cache'
  cacheLife('max')
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const dynamic = 'force-static'

export default async function Page() {
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { cacheLife } from 'next/cache'

// After
export default async function Page() {
  'use cache'
  cacheLife('max')
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h3 id="enforce-static-output">Enforce 정적 출력</h3>
<blockquote>
<p>알아 두기</p>
<p><code>ensureStatic</code>은 Next.js 16.4 이상에서 사용할 수 있습니다. 이 단계는 선택 사항입니다. 이 이동 후 경로를 여전히 정적 출력 요구 사항이 있다면 추가하십시오.</p>
</blockquote>
<p>완전 정적 경로를 요구하려면, 그것의 캐싱을 마이그레이션 한 후 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation">ensureStatic = 'navigation'</a>을 추가:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export const ensureStatic = 'navigation'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export const ensureStatic = 'navigation'</code></pre>
<p><code>dynamic = 'force-static'</code>과는 달리 <code>ensureStatic</code>는 요청시 API를 반환 빈 값으로 만들지 않습니다. 요청 별 서버 작업이 사전 렌더링 된 경로가 막을 경우 오류를보고합니다. 앱 쉘 또는 링크 프리피치만 정적을 유지해야 하는 경우, 제한적 레벨을 선택하십시오. 페이지를 유지 static. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></p>
<h2 id="dynamic--error"><code>dynamic = "error"</code></h2>
<p>config를 제거하십시오. 캐시 컴포넌트가 없다면 <code>dynamic = 'error'</code>은 기본으로 캐시된 <code>fetch</code> 요청을 미리 정의하고 처리하는 경로가 필요합니다. 데이터 또는 요청 시간 API가 사전 렌더링을 막을 때 오류를 발생시킵니다.</p>
<p>config 제거 후 <code>fetch</code>은 더 이상 캐시된 기본값을 상속합니다. 경로의 기존 캐싱 동작을 보존하려면 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>에서 요청을 포장하고 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 평생을 설정합니다. 경로가 기본적으로 재적으로하지 않았다면, 교체가 필요하지 않습니다.</p>
<h3 id="enforce-static-validation">Enforce 정적 검증</h3>
<blockquote>
<p>알아 두기</p>
<p><code>ensureStatic</code>은 Next.js 16.4 이상에서 사용할 수 있습니다. 이 단계는 선택 사항입니다. 이 이동 후 경로를 여전히 정적 출력 요구 사항이 있다면 추가하십시오.</p>
</blockquote>
<p>완전 정적 경로를 요구하려면, 경로의 캐싱을 명시한 후 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation">ensureStatic = 'navigation'</a>을 추가하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export const ensureStatic = 'navigation'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export const ensureStatic = 'navigation'</code></pre>
<p>앱 쉘 또는 링크 프리팹만 정적을 유지해야 할 때 제한적 수준의 사용. 레벨을 선택하는 방법에 대한 페이지를 고정 참조. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></p>
<h2 id="revalidate"><code>revalidate</code></h2>
<p><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>와 함께 0보다 더 큰 재검증 시간을 대체하십시오. Cache 컴포넌트가 없다면, 전체 경로의 기본 유효성 시간을 설정한다. 캐시 컴포넌트로, 캐시가 되게해야 하는 데이터 또는 UI의 주위에 캐시를 사용하며, 캐시라이프와 함께 수명을 설정합니다. <a href="#/docs/app/api-reference/directives/use-cache">↗ 사용 캐시</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const revalidate = 3600 // 1 hour

export default async function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
import { cacheLife } from 'next/cache'

export default async function Page() {
  'use cache'
  cacheLife('hours')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const revalidate = 3600 // 1 hour

export default async function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
import { cacheLife } from 'next/cache'

export default async function Page() {
  'use cache'
  cacheLife('hours')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>revalidate</code> 값이 내장 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 프로파일 (<code>'seconds'</code>, <code>'minutes'</code>, <code>'hours'</code>, <code>'days'</code>, <code>'weeks'</code>, <code>'max'</code>)과 일치하지 않는 경우, 가장 가까운 것을 선택하거나, 당신의 컨벤션과 일치하기 위해 사용자 정의 프로파일을 정의하십시오. <code>default</code>을 포함한 내장 프로파일을 재정립할 수도 있습니다. 타이밍이 애플리케이션의 캐싱 요구와 일치하지 않을 때도 있습니다. <a href="#/docs/app/api-reference/functions/cacheLife#custom-cache-profiles">↗ custom profile</a> <a href="#/docs/app/api-reference/functions/cacheLife#overriding-the-default-cache-profiles">↗ redefine a built-in profile</a></p>
</blockquote>
<p><code>revalidate = 0</code>의 경우 구성을 제거하십시오. 이미 Cache 컴포넌트와 요청 시간에 실행되지 않은 데이터. 모든 요청에 대해 실행해야 할 때 <code>use cache</code> 범위 밖에 데이터 유지.</p>
<h2 id="fetchcache"><code>fetchCache</code></h2>
<p>config를 제거하고 데이터 소스에서 캐싱을 설정한다. 캐시 컴포넌트없이, <code>fetchCache</code>는 변경 또는 경로의 모든 <code>fetch</code> 요청에 대한 캐시 옵션을 제한. 캐시 컴포넌트로, <code>fetch</code>es는 사용 캐시 범위 내에서 실행하지 않는 한 un<code>cache</code>d.</p>
<p><code>default-cache</code>, <code>only-cache</code> 또는 <code>force-cache</code>의 경우 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>에서 캐시 된 데이터를 감싸십시오. <code>default-no-store</code>, <code>only-no-store</code> 또는 <code>force-no-store</code>의 경우 캐시 범위 내에서 데이터를 남깁니다. <code>force-no-store</code> 이전에 명시된 캐시 옵션을 오버로드하면 옵션이 제거됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const fetchCache = 'force-cache'</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
export default async function Page() {
  'use cache'
  // All fetches here are cached
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const fetchCache = 'force-cache'</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
export default async function Page() {
  'use cache'
  // All fetches here are cached
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="fetch-cache-options"><code>fetch</code> 캐시 옵션</h2>
<p><code>cache</code> 및 <code>next</code> 옵션으로 <code>use cache</code>를 이동합니다.</p>
<p>캐시 컴포넌트가 없다면 <code>cache: 'force-cache'</code>과 요청을 캐시하고 <code>next: { revalidate, tags }</code>로 조정하십시오.</p>
<p>캐시 컴포넌트로 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 기능에 fetch를 감싸. 그 범위 내에서 Fetches는 자동으로 캐시되고 <code>revalidate</code> 및 <code>tags</code>는 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 및 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>가됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'force-cache',
    next: { revalidate: 3600, tags: ['data'] },
  })
  const data = await res.json()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'

async function getData() {
  'use cache'
  cacheLife('hours')
  cacheTag('data')
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'force-cache',
    next: { revalidate: 3600, tags: ['data'] },
  })
  const data = await res.json()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'

async function getData() {
  'use cache'
  cacheLife('hours')
  cacheTag('data')
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p>지속적 차이를 참고하십시오. <code>fetch</code> Data Cache persists는 배포 및 서버리스 인스턴스의 맞은 응답을 캐시합니다.</p>
<p><code>use cache</code>는 in-memory 저장에 기본적으로, 그래서 서버가 파괴되면 항목이 삭제됩니다. <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a> 또는 캐시 핸들러를 사용하여 예를 들어 찢어지게 살아남을 스토리지를 제공합니다. 튼튼한 저장으로, 항목은 배치를 통해 persist를 할 수 있습니다. 캐시된 함수의 코드는 변경되지 않습니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ cache handler</a> <a href="#/docs/app/api-reference/directives/use-cache-remote#persistence-across-deploys">↗ persist across deployments</a></p>
<h2 id="unstable_cache"><code>unstable_cache</code></h2>
<p>예약안내</p>
<p><code>unstable_cache</code>은 캐시 컴포넌트와 함께 계속 작동합니다. 나중에 장소에두고 마이그레이션 할 수 있습니다.</p>
<p>그것을 마이그레이션하려면, <code>'use cache'</code> 지시어와 함께 감싸는 함수를 켭니다. 캐시 키는 인수에서 자동으로 파생되므로 키 부분 배열이 더 이상 필요하지 않으며 <code>options</code> 객체 맵은 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 및 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>로 자동 맵입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>// Before
import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getUser = unstable_cache(
  async (id: string) =&gt; {
    return db.query.users.findFirst({ where: eq(users.id, id) })
  },
  ['user'], // cache key prefix
  { tags: ['users'], revalidate: 3600 }
)</code></pre>
<pre data-lang='tsx title="app/lib/data.ts"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/lib/db'

export async function getUser(id: string) {
  'use cache'
  cacheLife('hours')
  cacheTag('users')
  return db.query.users.findFirst({ where: eq(users.id, id) })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/data.js"'><code>// Before
import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getUser = unstable_cache(
  async (id) =&gt; {
    return db.query.users.findFirst({ where: eq(users.id, id) })
  },
  ['user'], // cache key prefix
  { tags: ['users'], revalidate: 3600 }
)</code></pre>
<pre data-lang='js title="app/lib/data.js"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/lib/db'

export async function getUser(id) {
  'use cache'
  cacheLife('hours')
  cacheTag('users')
  return db.query.users.findFirst({ where: eq(users.id, id) })
}</code></pre>
<p><code>fetch</code> Data Cache와 마찬가지로 <code>unstable_cache</code> persists는 배포 및 서버가 없는 인스턴스를 통해 캐시된 값을 매깁니다. <code>use cache</code>로 동일한 persistence는 내구성이 뛰어난 스토리지를 요구합니다. 저장 세부 사항에 대한 <a href="#/docs/app/guides/migrating-to-cache-components#fetch-cache-options">fetch 캐시 옵션</a>을 참조하십시오.</p>
<h2 id="reactcache"><code>React.cache</code></h2>
<p>일반적으로 변경이 없습니다. <code>React.cache</code>은 React 렌더링 내에서 일치 통화를 분리하는 것을 계속합니다.</p>
<p>그러나 각 캐시 함수는 격리된 React 캐시 범위를 가지고 있습니다. 별도의 캐시 함수에서 호출하면 <code>React.cache</code> 결과를 공유하지 않습니다. Cache Function이 데이터를 미리 로드하고 다른 사람들이 그것을 소비할 때와 같은.</p>
<p>helper가 요청 데이터를 읽고 일치하면 Cache Function 범위에서 작업을 공유해야하며 <a href="#/docs/app/api-reference/directives/use-cache-private">'use cache: private'</a>을 사용하여 React wrapper를 대체합니다. 함수만 요청시 스코프 deduplication을 필요로 하는 경우, <code>cacheLife({ stale: Infinity })</code>를 사용하므로 루트의 stale 시간을 낮춰서는 안됩니다. Private Cache Function 결과는 생산 요청을 통해 서버 캐시에 저장되지 않습니다.</p>
<h2 id="on-demand-revalidation-revalidatetag-revalidatepath-updatetag">주문 재부동산 (<code>revalidateTag</code>, <code>revalidatePath</code>, <code>updateTag</code>)</h2>
<p>On-demand invalidation은 캐시 된 데이터를 태깅하고 이벤트 후 만료하여 작동합니다. <code>fetch</code> <code>next.tags</code> 옵션 대신 <code>use cache</code> 기능 내부 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a> 태그 데이터는 다음 원하는 행동으로 잘못된 API를 선택하십시오.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: 사용자가 즉시 볼 수 있도록 mutations에 대한 (읽을 수 있는-자신-쓰기). Server Action에서 호출하면 태그를 만료하므로 다음 요청은 stale 콘텐츠 대신 신선한 데이터를 기다립니다.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: stale-while-revalidate에 대한. 캐시 프로파일은 두 번째 인수로 요구되며 예를 들어 <code>'max'</code>을 사용하여 캐시 된 데이터를 사용하여 배경에 새로 고침합니다. Server Actions 및 Route Handlers에서 작동합니다.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: 이전 캐싱 모델에서 변경.</li>
</ul>
<p><code>updateTag</code>은 캐시 컴포넌트 (이전 캐싱 모델과 함께 작동)에 독점적이지 않지만, 마이그레이션은 그것을 채택하는 좋은 시간입니다. Server Action의 뮤테이션 후, 사용자가 자신의 변화를 바로 볼 때 도달합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'
import { updateTag } from 'next/cache'

export async function createPost(formData: FormData) {
  // Create the post, then show it immediately on the next request
  updateTag('posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'
import { updateTag } from 'next/cache'

export async function createPost(formData) {
  // Create the post, then show it immediately on the next request
  updateTag('posts')
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>updateTag</code>은 Server Action에서 호출 할 수 있습니다. 다른 곳에서는 던져. Route Handlers 또는 webhooks에서 캐시 프로파일 대신 <code>revalidateTag</code>를 사용하십시오.</p>
</blockquote>
<p><code>'max'</code>을 <code>revalidateTag</code>로 전달하여 stale-while-revalidate semantics 태그를 만료하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/webhook/route.ts"'><code>// Before
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts')
  return Response.json({ ok: true })
}</code></pre>
<pre data-lang='tsx title="app/api/webhook/route.ts"'><code>// After - Pass a cache profile
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts', 'max')
  return Response.json({ ok: true })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/webhook/route.js"'><code>// Before
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts')
  return Response.json({ ok: true })
}</code></pre>
<pre data-lang='js title="app/api/webhook/route.js"'><code>// After - Pass a cache profile
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts', 'max')
  return Response.json({ ok: true })
}</code></pre>
<h2 id="unstable_nostore"><code>unstable_noStore</code></h2>
<p>필요하지. <code>unstable_noStore</code> (<code>noStore()</code>) 캐싱의 컴포넌트를 선택. 캐시 컴포넌트, 아무것도 당신이 <code>use cache</code>를 추가하지 않는 한 캐시, 그래서 당신은 그것을 제거 할 수. 컴포넌트가 요청 시간에 실행해야하는 경우, 작업 전에 <a href="#/docs/app/api-reference/functions/connection">connection()</a> 호출 <code>&lt;Suspense&gt;</code>에서 포장.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
import { unstable_noStore as noStore } from 'next/cache'

export default async function Page() {
  noStore()
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After - uncached by default, just remove noStore()
export default async function Page() {
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
import { unstable_noStore as noStore } from 'next/cache'

export default async function Page() {
  noStore()
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After - uncached by default, just remove noStore()
export default async function Page() {
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="generatestaticparams-and-dynamicparams"><code>generateStaticParams</code> 및 <code>dynamicParams</code></h2>
<p>Cache 컴포넌트는 동적 경로 처리 params를 변경합니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic routes</a></p>
<h3 id="generatestaticparams-must-return-at-least-one-param"><code>generateStaticParams</code>은 적어도 하나의 패기로 돌아야 합니다.</h3>
<p>빈 배열을 다시 시작 오류. 캐시 컴포넌트없이, <code>[]</code> 의 턴너를 반환하는 첫 번째 실행 시간 방문에 모든 경로. 캐시 컴포넌트로 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>는 적어도 하나의 파라m을 반환해야 합니다. Next.js는 루트를 미리 정의하고 비 빈적 정적 쉘을 생산할 수 있습니다. 빈 배열은 <a href="https://nextjs.org/docs/messages/empty-generate-static-params">empty-generate-static-params</a>를 올리고 있습니다. <a href="#/docs/app/glossary#static-shell">↗ static shell</a></p>
<p><code>generateStaticParams</code>을 유지하고 적어도 하나의 실제 퍼머를 반환합니다. 내보내기을 제거하면 ISR의 경로를 선택하므로 Next.js는 모든 요청에 렌더링하여 <code>use cache</code>를 데이터에 사용할 때도 있습니다. Cache 컴포넌트와 ISR을 읽고 <code>generateStaticParams</code> 사전 렌더링 동적 경로 및 unlisted 경로가 행동하는 방법을 배우십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// Before - defer all paths to runtime
export async function generateStaticParams() {
  return []
}</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// After - return at least one param to prerender
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  return posts.slice(0, 1).map((post) =&gt; ({ slug: post.slug }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// Before - defer all paths to runtime
export async function generateStaticParams() {
  return []
}</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// After - return at least one param to prerender
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  return posts.slice(0, 1).map((post) =&gt; ({ slug: post.slug }))
}</code></pre>
<p>반환하지 않는 경로는 여전히 요청 시간에 제공됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> 없이 <code>generateStaticParams</code>을 사용할 때 <code>params</code> 외부 <code>&lt;Suspense&gt;</code>를 기다리며, ISR을 비거한 경로로 보존할 수 있습니다. unlisted path 렌더링을 통해 fallback을 봉사하려면 Partial Prefetching을 활성화하고 <code>params</code> 내부 <code>&lt;Suspense&gt;</code>를 기다립니다. 세부 사항에 대한 Cache 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
</blockquote>
<h3 id="dynamicparams-is-not-supported"><code>dynamicParams</code>은 지원되지 않습니다</h3>
<p>캐시 컴포넌트를 활성화 할 때 <code>dynamicParams</code> 내보내기를 제거하십시오. 누락 된 내용을 처리하는 방법에 대한 캐시 컴포넌트와 <code>dynamicParams</code>을 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams#with-cache-components">↗ dynamicParams with Cache Components</a></p>
<h3 id="await-params-inside-suspense"><code>&lt;Suspense&gt;</code> 내부 Await <code>params</code></h3>
<p><code>generateStaticParams</code>을 사용하지 않는 경로에 대해서는 <code>params</code>가 컴포넌트의 상단에 기다리는 대신 <a href="#/docs/app/api-reference/file-conventions/loading">&lt;Suspense&gt;</a> 경계로 약속합니다. <code>params</code>가 알 수 없는 동안 Next.js가 정적 쉘을 미리 렌더링합니다. <code>generateStaticParams</code>을 사용하는 경로의 경우, 위의 ISR 지도를 따르십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// Before - awaiting params at the top blocks the shell
export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  return &lt;Post slug={slug} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'

// After - await inside Suspense so the shell can prerender
export default function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Post params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Post({ params }: Pick&lt;PageProps&lt;'/blog/[slug]'&gt;, 'params'&gt;) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// Before - awaiting params at the top blocks the shell
export default async function Page({ params }) {
  const { slug } = await params
  return &lt;Post slug={slug} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { Suspense } from 'react'

// After - await inside Suspense so the shell can prerender
export default function Page({ params }) {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Post params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Post({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<p>경로를 읽는 클라이언트 걸이는 동일한 Suspense 본을 따릅니다. 경로의 경로가 완전히 알려져있을 때, 그들은 사전 렌더링하고 경계가 필요. pathname이 아직 알려진 동적 params에 따라 컴포넌트가 앉는 곳을 멈춘 후, Hooks suspend가 있습니다. 공유 레이아웃의 nav 또는 Breadcrumb, 예를 들어, suspends while Next.js는 동적 인 파라스가 있는 아래의 모든 경로에 대한 정적 쉘을 생성합니다. <code>&lt;Suspense&gt;</code>의 후크를 읽는 컴포넌트를 포장 (작은 잎에 읽는 것을 읽으십시오 그래서 나머지는 미리 렌더링), 또는 빌드 실패 :</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname</code></a></li>
<li><a href="#/docs/app/api-reference/functions/use-params"><code>useParams</code></a></li>
<li><a href="#/docs/app/api-reference/functions/use-selected-layout-segment"><code>useSelectedLayoutSegment</code></a></li>
<li><a href="#/docs/app/api-reference/functions/use-selected-layout-segments"><code>useSelectedLayoutSegments</code></a></li>
</ul>
<p><a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams</a> Hook은 항상 <code>&lt;Suspense&gt;</code> 경계를 필요로 합니다. 검색 파라스는 요청 시간에만 알려져 있습니다. 다음을 참조하십시오. <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">↗ Next.js encountered URL data in a Client Component outside of Suspense</a></p>
<h2 id="cookies-headers-and-searchparams"><code>cookies</code>, <code>headers</code> 및 <code>searchParams</code></h2>
<p><a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>의 Wrap runtime 데이터 액세스. 캐시 컴포넌트없이 <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>, <a href="#/docs/app/api-reference/functions/headers">headers()</a> 또는 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a>을 읽는 것은 동적 렌더링으로 전체 경로를 선택합니다. Cache 컴포넌트로 <code>&lt;Suspense&gt;</code> 경계 표면 바깥 쪽에 액세스하여 차단-prerender-runtime 통찰력을 제공합니다. <code>&lt;Suspense&gt;</code>에 감싸인 부품에 액세스를 이동하여 정적 쉘과 동적 부분 스트림으로 페이지의 나머지를 요청 시간에 연결합니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime">↗ blocking-prerender-runtime insight</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

// Before - reading cookies at the top makes the whole route dynamic
export default async function Page() {
  const theme = (await cookies()).get('theme')?.value
  return &lt;Dashboard theme={theme} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

// After - the page prerenders; only Dashboard streams at request time
export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Dashboard /&gt;
    &lt;/Suspense&gt;
  )
}

async function Dashboard() {
  const theme = (await cookies()).get('theme')?.value
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

// Before - reading cookies at the top makes the whole route dynamic
export default async function Page() {
  const theme = (await cookies()).get('theme')?.value
  return &lt;Dashboard theme={theme} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

// After - the page prerenders; only Dashboard streams at request time
export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Dashboard /&gt;
    &lt;/Suspense&gt;
  )
}

async function Dashboard() {
  const theme = (await cookies()).get('theme')?.value
  // ...
}</code></pre>
<p>귀하의 페이지는 <code>params</code>과 <code>searchParams</code>를 버리고 둘 다 약속합니다. 동일한 패턴을 적용: <code>&lt;Suspense&gt;</code>-Wrapped 컴포넌트을 통해 직선을 전달하여 prop과 <code>await</code>를 통해 페이지 상단에 비해, 오히려. <code>.then()</code>와 약속 인라인을 풀고 평평한 값을 전달할 수도 있습니다. 비슷한 패턴을 <a href="#/docs/app/guides/streaming#push-dynamic-access-down">스트리밍</a>하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'

export default function Page({ searchParams }: PageProps&lt;'/'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Results({ searchParams }: Pick&lt;PageProps&lt;'/'&gt;, 'searchParams'&gt;) {
  const { query } = await searchParams
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Suspense } from 'react'

export default function Page({ searchParams }) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Results({ searchParams }) {
  const { query } = await searchParams
  // ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>쿠키 또는 헤더 값이 루트 레이아웃 (<code>lang</code>, <code>dir</code>, <code>data-theme</code> 등)의 <code>&lt;html&gt;</code> 요소에 속성을 구동하면 서버에서 전체 서브 트리 요청-바운드를 읽을 수 있으므로 <code>&lt;Suspense&gt;</code>에서 포장하는 children가 없습니다. <code>&lt;head&gt;</code>의 인라인 <code>&lt;script&gt;</code>는 페인트가 쉘 정적을 유지하기 전에 속성을 설정; 패턴에 대한 하이드레이션 전에 플래시를 방지합니다. <a href="#/docs/app/guides/preventing-flash-before-hydration">↗ Preventing flash before hydration</a></p>
</blockquote>
<h2 id="route-handlers-get">경로 핸들러 (<code>GET</code>)</h2>
<p><code>dynamic = 'force-static'</code> 및 <code>revalidate</code>를 <code>use cache</code> 및 <code>cacheLife</code>로 교체하십시오.</p>
<p>캐시 컴포넌트로 <code>GET</code> <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>는 페이지와 동일한 모델을 따릅니다. 그들은 uncached 또는 runtime 데이터에 액세스하지 않는 경우 미리 렌더링됩니다. <code>dynamic</code> 및 <code>revalidate</code> 구성을 제거하고 <code>use cache</code>로 표시된 별도의 기능으로 캐시되어야 하는 데이터 액세스를 이동하십시오. <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 재검증 시간을 설정한다. 지시어는 <code>GET</code> 내보내기 자체에 적용되지 않을 수 있으므로 핸들러가 캐시된 돕기를 호출합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/products/route.ts"'><code>// Before
export const dynamic = 'force-static'

export async function GET() {
  const products = await db.query('SELECT * FROM products')
  return Response.json(products)
}</code></pre>
<pre data-lang='ts title="app/api/products/route.ts"'><code>// After
import { cacheLife } from 'next/cache'

export async function GET() {
  const products = await getProducts()
  return Response.json(products)
}

async function getProducts() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM products')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/products/route.js"'><code>// Before
export const dynamic = 'force-static'

export async function GET() {
  const products = await db.query('SELECT * FROM products')
  return Response.json(products)
}</code></pre>
<pre data-lang='js title="app/api/products/route.js"'><code>// After
import { cacheLife } from 'next/cache'

export async function GET() {
  const products = await getProducts()
  return Response.json(products)
}

async function getProducts() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM products')
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>GET</code> 핸들러의 읽지 않은 상태 또는 실행 시간 데이터를 던져서 미리 렌더링합니다. <code>try/catch</code>는 이미 다른 작업의 주위에 가지고 <code>catch</code>는 bail-out. <code>catch</code> 블록이 오류를 로그하면 빌드 출력에 소음을 추가합니다. <code>experimental.hideLogsAfterAbort: true</code>를 설정하여 로그를 떼어 내는 후 방출.</p>
</blockquote>
<h3 id="sitemaps-that-read-the-current-time-or-random-values">현재 시간 또는 임의 값을 읽는 사이트</h3>
<p><code>use cache</code>과 <code>cacheLife</code>를 <code>new Date()</code>로 <code>lastModified</code>를 설정하는 <code>sitemap</code> 함수에 추가하십시오.</p>
<p><code>GET</code> export와는 달리, <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.js</a> 파일의 사이트 맵 함수는 <code>use cache</code> 지시어를 직접 받아, 함수 <code>async</code>를 만들고 지시어를 추가한다. 예를 들어 Cache Components를 사용하여 사이트 맵을 미리 정의한다. <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#prerendering-with-cache-components">↗ prerendering a sitemap with Cache Components</a></p>
<p>Cache 컴포넌트 전에, 현재의 시간을 읽는 사이트 맵은 빌드 시간에 우선 순위를 매겼습니다. Cache 컴포넌트와 지시어가 없다면, sitemap은 모든 요청에 생성되며, 빌드는 오류를 보고하지 않습니다. <code>Math.random()</code>과 <code>crypto.randomUUID()</code>와 같은 다른 임의 값과 타임스탬프와 동일하게 발생합니다. 결과를 확인하려면 <code>next build</code> 인쇄가 표시된 루트 테이블을 확인하려면, 사전 렌더링 된 사이트 맵이 <code>○</code> (Static) 표시된 경로 테이블을 확인하십시오. <a href="#/docs/app/getting-started/caching#random-values-and-timestamps">↗ random values and timestamps</a></p>
<h2 id="generatemetadata-and-generateviewport"><code>generateMetadata</code> 및 <code>generateViewport</code></h2>
<p><code>use cache</code>을 가진 Cache 외부 자료, 또는 의도적으로 동적인 페이지를 표시하십시오. Cache 컴포넌트에서 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a> 및 <a href="#/docs/app/api-reference/functions/generate-viewport">generateViewport</a>는 컴포넌트와 같은 규칙을 따릅니다. 런타임 데이터 (<code>cookies()</code>, <code>headers()</code>, <code>params</code>, <code>searchParams</code>) 또는 페이지의 나머지가 그렇지 않으면 사전 렌더링 될 때 데이터가 깨지지 않는 경우 Next.js는 오류를 제기하므로 선택이 명시되어 있습니다. 메타데이터가 외부에 의존하지만 실행되지 않는 경우, <code>use cache</code>을 추가합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export async function generateMetadata() {
  const { title, description } = await db.query('site-metadata')
  return { title, description }
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After - cache external data
export async function generateMetadata() {
  'use cache'
  const { title, description } = await db.query('site-metadata')
  return { title, description }
}</code></pre>
<p>metadata가 정품적으로 runtime 데이터를 필요로한다면 <code>&lt;Suspense&gt;</code>에서 <code>generateMetadata</code>을 감싸지 못할 수 있습니다. 대신, 동적 마커 컴포넌트을 페이지에 추가하여 정적 콘텐츠는 여전히 미리 렌더링되어 있지만 메타데이터 스트림이 있습니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'

export async function generateMetadata() {
  // reads runtime data
  return { title: 'Personalized Title' }
}

async function DynamicMarker() {
  return (
    &lt;Suspense fallback={null}&gt;
      &lt;Connection /&gt;
    &lt;/Suspense&gt;
  )
}

async function Connection() {
  await connection()
  return null
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;article&gt;Static content&lt;/article&gt;
      &lt;DynamicMarker /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>마커는 UI가 없어서 빈 fallback을 사용합니다. <a href="#/docs/app/guides/streaming#choosing-a-fallback">↗ empty fallback</a></p>
<p>Cache 컴포넌트와 <code>generateViewport</code>를 사용하여 <code>generateMetadata</code>을 참조하여 Cache 컴포넌트와 전체 고정 옵션 및 거래 오프를 설정합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#with-cache-components">↗ generateMetadata with Cache Components</a> <a href="#/docs/app/api-reference/functions/generate-viewport#with-cache-components">↗ generateViewport with Cache Components</a></p>
<h2 id="runtime--edge"><code>runtime = 'edge'</code></h2>
<p><code>runtime</code> 내보내기을 제거하십시오. Cache 컴포넌트는 Node.js <code>runtime</code>을 필요로 하며, <code>runtime</code> 경로 세그먼트 구성을 지원하지 않습니다. <code>runtime = 'nodejs'</code>로 설정할 때도 내보내기을 제거하십시오. 경로가 <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">deprecated</a> <code>runtime = 'edge'</code> 내보내기을 사용한다면 가장자리 동작을 필요로 할 때 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>를 제거하고 사용하십시오. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">↗ runtime route segment config</a></p>
<h2 id="experimental_ppr"><code>experimental_ppr</code></h2>
<p>제거. 대신 <code>cacheComponents</code>을 활성화하십시오. Next.js 16 실험적인 Partial Prerendering flag (<code>experimental.ppr</code>) 및 <code>experimental_ppr</code> 경로 세그먼트 구성을 제거합니다. 부분적인 Prerendering는 이제 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>의 일부이므로 <code>next.config</code> 및 <code>experimental_ppr</code>에서 <code>experimental.ppr</code>를 제거하십시오. <a href="#/docs/app/guides/upgrading/codemods#remove-experimental_ppr-route-segment-config-from-app-router-pages-and-layouts">codemod</a>는 세그먼트 구성을 제거합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before - no longer needed
export const experimental_ppr = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After - remove it; cacheComponents enables Partial Prerendering
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before - no longer needed
export const experimental_ppr = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After - remove it; cacheComponents enables Partial Prerendering
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="ui-state-preservation">UI state 보전</h2>
<p>컴포넌트 상태 이제는 탐색을 통해 지속됩니다. Cache 컴포넌트로 Next.js는 <a href="https://react.dev/reference/react/Activity#activity">"hidden"</a> 모드의 React <a href="https://react.dev/reference/react/Activity">&lt;Activity&gt;</a> 컴포넌트를 사용하여 루트를 유지하면서도 그에 맞게 설정할 수 있습니다. 효과는 정상적으로 청소하고 재 실행, 그러나 <code>useState</code> 가치, 모양 입력, 및 스크롤 위치는 더 이상 멀리 탐색하고 뒤를 때 재설정하지 않습니다.</p>
<p>여러분의 코드가 명확한 상태로 유지되지 않은 경우, 명시된 리셋 로직을 추가해야 할 수 있습니다.</p>
<ul>
<li>드롭다운과 팝업: 다시 탐색 할 때 열려. <code>useLayoutEffect</code> 정리 기능에서 그들을 닫습니다.</li>
<li>초기화 논리와 대화: 대화 상자 상태에 따라 달라지는 효과(입력과 같은)는 상태가 보존된 경우 재불이 되지 않습니다. 대신 URL에서 실행된 대화 상자 상태.</li>
<li>제출 후 양식: 입력 값과 <code>useActionState</code> 결과 (교육/오류 메시지) 응답 때 반환. 가능한 경우 제출 핸들러 또는 사용자 행동에 재설정, 그렇지 않으면 정리 효과를 사용합니다.</li>
</ul>
<p>각 패턴의 상세한 예시를 위한 탐색을 통해 UI 상태를 보존합니다. <a href="#/docs/app/guides/preserving-ui-state">↗ Preserving UI state across navigations</a></p>
<h2 id="next-steps">다음 단계</h2>
<p>Cache 컴포넌트가 활성화될 때 다른 행동 변화에 대해 알아봅니다.</p>
<ul>
<li>정적 쉘 최적화: Cache 컴포넌트를 사용하여 요청시 콘텐츠 스트림을 사용할 수 있는 레이아웃, 탐색 및 유용한 로드 상태를 유지할 수 있는 방법을 알아보세요. <a href="#/docs/app/guides/optimizing-the-static-shell">↗ 정적 셸 최적화</a></li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
<li>UI 상태를 보존: React의 Activity 컴포넌트가 Next.js의 탐색을 통해 UI 상태를 보존하는 방법을 알아보세요. <a href="#/docs/app/guides/preserving-ui-state">↗ Preserving UI state</a></li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: 동적 경로의 하위 세트를 미리 정의하는 방법을 알아 보려면 나머지를 위해 App Shells를 봉사하고, 첫 번째 방문 후 업그레이드하십시오.</li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
</ul>
`,
  en: `<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled, route segment configs like <code>dynamic</code>, <code>revalidate</code>, and <code>fetchCache</code> are replaced by <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> and <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>.</p>
<p>The migration is driven by <strong>instant navigation validation</strong>. With Cache Components enabled, Next.js validates in development whether navigating into each route renders instantly, and surfaces the code that would block it as an error or insight.</p>
<h2 id="use-the-adoption-skill-recommended">Use the adoption skill (recommended)</h2>
<p>The <a href="#/docs/app/guides/ai-agents#next-cache-components-adoption"><code>next-cache-components-adoption</code></a> skill drives this migration with a coding agent, one feature at a time, checking in at every feature boundary. It supports two modes:</p>
<ul>
<li><strong>Incremental.</strong> Opens a single mechanical PR that opts every route out of validation, then ships each feature as a follow-up PR. This automates the <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">Adopting incrementally</a> flow below.</li>
<li><strong>Direct.</strong> Adopts every route in place on one branch.</li>
</ul>
<p>Install the skill:</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-adoption</code></pre>
<p>Then give the agent this prompt:</p>
<p>Adopt Cache Components in this project using the next-cache-components-adoption skill.</p>
<h2 id="or-migrate-by-hand">Or migrate by hand</h2>
<p>Migrating an existing app by hand follows a few steps, in order:</p>
<ol>
<li><a href="#/docs/app/guides/migrating-to-cache-components#enable-cache-components">Enable Cache Components</a> in <code>next.config.ts</code>.</li>
<li>Decide your approach: convert every route now, or <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">adopt incrementally</a> by <a href="#/docs/app/guides/migrating-to-cache-components#opting-out-of-validation">opting routes out of validation</a> first and converting one at a time.</li>
<li><a href="#/docs/app/guides/migrating-to-cache-components#following-validation">Follow the validation errors and insights</a> it surfaces, replacing each route segment config with its Cache Components equivalent and caching uncached data with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> or wrapping runtime data in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>. The per-key sections below cover each config and API.</li>
</ol>
<p>Your existing <code>fetch</code> and <code>unstable_cache</code> caching keeps working. Migrating <code>unstable_cache</code> is optional and can happen later.</p>
<p>Some surfaces have their own steps:</p>
<ul>
<li>For routes with dynamic params, follow the <a href="#/docs/app/guides/migrating-to-cache-components#generatestaticparams-and-dynamicparams"><code>generateStaticParams</code></a> guidance.</li>
<li>For metadata, follow the <a href="#/docs/app/guides/migrating-to-cache-components#generatemetadata-and-generateviewport"><code>generateMetadata</code> and <code>generateViewport</code></a> guidance.</li>
</ul>
<p>The sections below cover each config and API and what to do with it under Cache Components.</p>
<h2 id="enable-cache-components">Enable Cache Components</h2>
<p>Cache Components requires Next.js 16. If you're on Next.js 15 or earlier, upgrade first by following the <a href="#/docs/app/guides/upgrading/version-16">version 16 upgrade guide</a>. Coming from an older version, work through the <a href="#/docs/app/guides/upgrading">upgrade guides</a> to reach 16 before continuing.</p>
<p>Then enable the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> flag in <code>next.config.ts</code>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you were using <code>experimental.dynamicIO</code> or <code>experimental.useCache</code>, <code>cacheComponents</code> replaces them. See the <a href="#/docs/app/guides/upgrading/version-16#experimentaldynamicio-and-experimentalusecache">version 16 upgrade guide</a>.</p>
</blockquote>
<p>After enabling the flag, route segments that still export <code>dynamic</code>, <code>revalidate</code>, or <code>fetchCache</code> will error. Start by replacing those configs. The sections below explain what to do for each one.</p>
<h2 id="opting-out-of-validation">Opting out of validation</h2>
<p>A validation insight or error tells you a route won't render instantly. Resolve it by following the recommendation: cache the data with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> or wrap it in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>. If you're not ready to address it yet, set the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant"><code>instant</code></a> config to <code>false</code> on the segment that raised it (a layout, page, or parallel slot), then come back to it later.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export const instant = false</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>instant = false</code> marks a segment as <em>allowed to block</em>. It does not force the route to be dynamic, so a genuinely prerenderable route still ships a static shell. It also does not clear synchronous IO build errors: calls like <code>new Date()</code>, <code>Math.random()</code>, and <code>crypto.randomUUID()</code> still fail the prerender. See <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">Adopting incrementally</a>.</p>
</blockquote>
<h2 id="adopting-incrementally">Adopting incrementally</h2>
<p>You don't have to migrate every route at once. <code>instant = false</code> lets you get the whole app building and running first, then convert routes one at a time:</p>
<ol>
<li><p><strong>Enable the flag and migrate each route segment config.</strong> Follow the relevant sections below for <a href="#/docs/app/guides/migrating-to-cache-components#dynamic--force-dynamic"><code>dynamic = "force-dynamic"</code></a>, <a href="#/docs/app/guides/migrating-to-cache-components#dynamic--force-static"><code>dynamic = "force-static"</code></a>, <a href="#/docs/app/guides/migrating-to-cache-components#dynamic--error"><code>dynamic = "error"</code></a>, <a href="#/docs/app/guides/migrating-to-cache-components#revalidate"><code>revalidate</code></a>, and <a href="#/docs/app/guides/migrating-to-cache-components#fetchcache"><code>fetchCache</code></a>. For routes with dynamic params, also follow the <a href="#/docs/app/guides/migrating-to-cache-components#generatestaticparams-and-dynamicparams"><code>generateStaticParams</code></a> guidance. Routes that still render instantly need no further work.</p>
</li>
<li><p><strong>Opt out the routes that aren't ready.</strong> Where an insight or error appears, set <code>instant = false</code> on the segment that raised it. To do this in one pass across the whole app, run the <a href="#/docs/app/guides/upgrading/codemods#cache-components-instant-false"><code>cache-components-instant-false</code></a> codemod, which adds the opt-out to every <code>page</code>, <code>layout</code>, and <code>default</code> that doesn't already declare <code>instant</code>:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary cache-components-instant-false ./app</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Pass <code>./src/app</code> in a <code>src/</code> project. A wrong path reports <code>0 ok</code> instead of failing, so check the file count.</p>
</blockquote>
<p>The app keeps building and serving, now with validation deferred for the opted-out routes.</p>
</li>
<li><p><strong>Fix synchronous IO errors.</strong> Setting <code>instant = false</code> does not clear prerender errors for <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time"><code>Date.now()</code> or <code>new Date()</code></a>, <a href="https://nextjs.org/docs/messages/blocking-prerender-random"><code>Math.random()</code></a>, or <a href="https://nextjs.org/docs/messages/blocking-prerender-crypto">crypto APIs</a>. For a fresh value in a Server Component, wrap the component in <code>&lt;Suspense&gt;</code> and <a href="#/docs/app/api-reference/functions/io">await <code>io()</code></a> before the read. Cache the value instead if it can be shared. If a Client Component reads the value during render, <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time-client#wrap-in-or-move-into-suspense">wrap it in Suspense</a>.</p>
</li>
<li><p><strong>Convert one route at a time.</strong> Remove <code>instant = false</code> from a route, then resolve its insights by caching data with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> or wrapping runtime data in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>. Repeat until no routes opt out.</p>
</li>
</ol>
<h2 id="following-validation">Following validation</h2>
<p>Cache Components validates your routes in development and surfaces errors and insights in the dev overlay. Some look like this, naming the affected component and pointing at a fix:</p>
<p>Cache: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;
}</code></pre>
<p>Stream: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>Each card is clickable and opens a page with patterns, code samples, and trade-offs. Work through the insights and errors until they're gone. For the full validation workflow, the DevTools, and CI testing, see the <a href="#/docs/app/guides/instant-navigation">instant navigation guide</a>.</p>
<p>Insights don't show up in the HTTP response. An offending route still returns <code>200</code> with rendered HTML in dev. The insight only appears in the dev overlay, the dev-server log, or the <a href="#/docs/app/guides/mcp">MCP <code>get_errors</code> tool</a>. To see them, read the overlay (or query the MCP).</p>
<h2 id="dynamic--force-dynamic"><code>dynamic = "force-dynamic"</code></h2>
<p><strong>Remove the config.</strong> Without Cache Components, <code>dynamic = 'force-dynamic'</code> rendered the entire route for every request and made its <code>fetch</code> requests uncached. With Cache Components, uncached data and <a href="#/docs/app/glossary#request-time-apis">Request-time APIs</a> already run at request time. Next.js prerenders any static or cached UI around them.</p>
<p>After removing the config, <a href="#/docs/app/guides/migrating-to-cache-components#following-validation">follow any validation errors or insights</a> that appear.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const dynamic = 'force-dynamic'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const dynamic = 'force-dynamic'

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="dynamic--force-static"><code>dynamic = "force-static"</code></h2>
<p><strong>Remove the config, then make its caching explicit.</strong> Without Cache Components, <code>dynamic = 'force-static'</code> forced the route to prerender, cached its data, and made <code>cookies()</code>, <code>headers()</code>, and <code>useSearchParams()</code> return empty values.</p>
<p>Cache data that should be reused with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> and a suitable <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>. After removing the config, Request-time APIs read actual request values. Remove those dependencies if the route must remain fully prerendered.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const dynamic = 'force-static'

export default async function Page() {
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cacheLife } from 'next/cache'

// After
export default async function Page() {
  'use cache'
  cacheLife('max')
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const dynamic = 'force-static'

export default async function Page() {
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { cacheLife } from 'next/cache'

// After
export default async function Page() {
  'use cache'
  cacheLife('max')
  const data = await fetch('https://api.example.com/data')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h3 id="enforce-static-output">Enforce static output</h3>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>ensureStatic</code> is available in Next.js 16.4 and later. This step is optional. Add it only if the route still has a static output requirement after the migration.</p>
</blockquote>
<p>To require a completely static route, add <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation"><code>ensureStatic = 'navigation'</code></a> after migrating its caching:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export const ensureStatic = 'navigation'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export const ensureStatic = 'navigation'</code></pre>
<p>Unlike <code>dynamic = 'force-static'</code>, <code>ensureStatic</code> does not make Request-time APIs return empty values. It reports an error if request-specific server work prevents the route from being prerendered. If only the App Shell or per-link prefetch must stay static, choose a less restrictive level. See <a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a>.</p>
<h2 id="dynamic--error"><code>dynamic = "error"</code></h2>
<p><strong>Remove the config.</strong> Without Cache Components, <code>dynamic = 'error'</code> required the route to prerender and treated <code>fetch</code> requests as cached by default. It raised an error only when uncached data or a Request-time API prevented prerendering.</p>
<p>After removing the config, <code>fetch</code> no longer inherits that cached default. To preserve the route's existing caching behavior, wrap those requests in <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> and set their lifetime with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>. If the route did not rely on the default, no replacement is needed.</p>
<h3 id="enforce-static-validation">Enforce static validation</h3>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>ensureStatic</code> is available in Next.js 16.4 and later. This step is optional. Add it only if the route still has a static output requirement after the migration.</p>
</blockquote>
<p>To require a completely static route, add <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation"><code>ensureStatic = 'navigation'</code></a> after making the route's caching explicit:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export const ensureStatic = 'navigation'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export const ensureStatic = 'navigation'</code></pre>
<p>Use a less restrictive level when only the App Shell or per-link prefetch must stay static. See <a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a> for how to choose a level.</p>
<h2 id="revalidate"><code>revalidate</code></h2>
<p><strong>Replace revalidation times greater than zero with <code>cacheLife</code>.</strong> Without Cache Components, <code>revalidate</code> set the default revalidation time for an entire route. With Cache Components, place <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> around the data or UI that should be cached, then set its lifetime with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const revalidate = 3600 // 1 hour

export default async function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
import { cacheLife } from 'next/cache'

export default async function Page() {
  'use cache'
  cacheLife('hours')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const revalidate = 3600 // 1 hour

export default async function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
import { cacheLife } from 'next/cache'

export default async function Page() {
  'use cache'
  cacheLife('hours')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If your <code>revalidate</code> value doesn't match a built-in <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> profile (<code>'seconds'</code>, <code>'minutes'</code>, <code>'hours'</code>, <code>'days'</code>, <code>'weeks'</code>, <code>'max'</code>), pick the closest one or define a <a href="#/docs/app/api-reference/functions/cacheLife#custom-cache-profiles">custom profile</a> to match your conventions. You can also <a href="#/docs/app/api-reference/functions/cacheLife#overriding-the-default-cache-profiles">redefine a built-in profile</a>, including <code>default</code>, when its timings don't match your application's caching needs.</p>
</blockquote>
<p>For <code>revalidate = 0</code>, remove the config. Uncached data already runs at request time with Cache Components. Keep data outside a <code>use cache</code> scope when it must run for every request.</p>
<h2 id="fetchcache"><code>fetchCache</code></h2>
<p><strong>Remove the config and set caching at the data source.</strong> Without Cache Components, <code>fetchCache</code> changed or restricted the <code>cache</code> option for every <code>fetch</code> request in a route. With Cache Components, fetches are uncached unless they run inside a <code>use cache</code> scope.</p>
<p>For <code>default-cache</code>, <code>only-cache</code>, or <code>force-cache</code>, wrap the data that should remain cached in <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>. For <code>default-no-store</code>, <code>only-no-store</code>, or <code>force-no-store</code>, leave the data outside a cache scope. If <code>force-no-store</code> previously overrode an explicit cache option, remove that option as well.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export const fetchCache = 'force-cache'</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
export default async function Page() {
  'use cache'
  // All fetches here are cached
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export const fetchCache = 'force-cache'</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
export default async function Page() {
  'use cache'
  // All fetches here are cached
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="fetch-cache-options"><code>fetch</code> cache options</h2>
<p><strong>Move <code>cache</code> and <code>next</code> options to <code>use cache</code>.</strong></p>
<p>Without Cache Components, you cache a request with <code>cache: 'force-cache'</code> and tune it with <code>next: { revalidate, tags }</code>.</p>
<p>With Cache Components, wrap the fetch in a <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> function. Fetches inside that scope are cached automatically, and <code>revalidate</code> and <code>tags</code> become <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> and <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'force-cache',
    next: { revalidate: 3600, tags: ['data'] },
  })
  const data = await res.json()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'

async function getData() {
  'use cache'
  cacheLife('hours')
  cacheTag('data')
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'force-cache',
    next: { revalidate: 3600, tags: ['data'] },
  })
  const data = await res.json()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'

async function getData() {
  'use cache'
  cacheLife('hours')
  cacheTag('data')
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p>Note the persistence difference. The <code>fetch</code> Data Cache persists cached responses across deployments and across serverless instances.</p>
<p><code>use cache</code> defaults to in-memory storage, so its entries are discarded when the serverless instance is destroyed. Use <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a> or a <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cache handler</a> for storage that survives instance teardown. With durable storage, entries can also <a href="#/docs/app/api-reference/directives/use-cache-remote#persistence-across-deploys">persist across deployments</a> while the cached function's code is unchanged.</p>
<h2 id="unstable_cache"><code>unstable_cache</code></h2>
<p><strong>No change required.</strong></p>
<p><code>unstable_cache</code> continues to work with Cache Components. You can leave it in place and migrate it later.</p>
<p>If you choose to migrate it, turn the wrapped function into a function with the <code>'use cache'</code> directive. The cache key is derived automatically from the arguments, so the key-parts array is no longer needed, and the <code>options</code> object maps to <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> and <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>// Before
import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getUser = unstable_cache(
  async (id: string) =&gt; {
    return db.query.users.findFirst({ where: eq(users.id, id) })
  },
  ['user'], // cache key prefix
  { tags: ['users'], revalidate: 3600 }
)</code></pre>
<pre data-lang='tsx title="app/lib/data.ts"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/lib/db'

export async function getUser(id: string) {
  'use cache'
  cacheLife('hours')
  cacheTag('users')
  return db.query.users.findFirst({ where: eq(users.id, id) })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/data.js"'><code>// Before
import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getUser = unstable_cache(
  async (id) =&gt; {
    return db.query.users.findFirst({ where: eq(users.id, id) })
  },
  ['user'], // cache key prefix
  { tags: ['users'], revalidate: 3600 }
)</code></pre>
<pre data-lang='js title="app/lib/data.js"'><code>// After
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/lib/db'

export async function getUser(id) {
  'use cache'
  cacheLife('hours')
  cacheTag('users')
  return db.query.users.findFirst({ where: eq(users.id, id) })
}</code></pre>
<p>Like the <code>fetch</code> Data Cache, <code>unstable_cache</code> persists cached values across deployments and serverless instances. With <code>use cache</code>, the same persistence requires durable storage. See <a href="#/docs/app/guides/migrating-to-cache-components#fetch-cache-options"><code>fetch</code> cache options</a> above for the storage details.</p>
<h2 id="reactcache"><code>React.cache</code></h2>
<p><strong>Usually no change.</strong> <code>React.cache</code> continues to deduplicate matching calls within a React render.</p>
<p>However, each Cache Function has an isolated React cache scope. Calls from separate Cache Functions do not share a <code>React.cache</code> result, such as when one Cache Function preloads data and another consumes it.</p>
<p>When a helper reads request data and matching calls need to share work across Cache Function scopes, replace the React wrapper with <a href="#/docs/app/api-reference/directives/use-cache-private"><code>'use cache: private'</code></a>. If the function only needs request-scoped deduplication, use <code>cacheLife({ stale: Infinity })</code> so it does not lower the route's stale time. Private Cache Function results are not stored in a server cache across production requests.</p>
<h2 id="on-demand-revalidation-revalidatetag-revalidatepath-updatetag">On-demand revalidation (<code>revalidateTag</code>, <code>revalidatePath</code>, <code>updateTag</code>)</h2>
<p>On-demand invalidation still works by tagging cached data and expiring it after an event. Tag data with <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> inside a <code>use cache</code> function instead of the <code>fetch</code> <code>next.tags</code> option, then choose the invalidation API by the behavior you want:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>: for mutations whose result the user must see immediately (read-your-own-writes). Called from a Server Action, it expires the tag so the next request waits for fresh data instead of serving stale content.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a>: for stale-while-revalidate. A cache profile is <strong>required</strong> as the second argument, for example use <code>'max'</code> to serve cached data while it refreshes in the background. Works in Server Actions and Route Handlers.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a>: unchanged from the previous caching model.</li>
</ul>
<p><code>updateTag</code> isn't exclusive to Cache Components (it also works with the previous caching model), but migrating is a good time to adopt it. After a mutation in a Server Action, reach for it when the user should see their own change right away.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'
import { updateTag } from 'next/cache'

export async function createPost(formData: FormData) {
  // Create the post, then show it immediately on the next request
  updateTag('posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'
import { updateTag } from 'next/cache'

export async function createPost(formData) {
  // Create the post, then show it immediately on the next request
  updateTag('posts')
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>updateTag</code> can only be called from a Server Action; calling it elsewhere throws. In Route Handlers or webhooks, use <code>revalidateTag</code> instead with a cache profile.</p>
</blockquote>
<p>Pass <code>'max'</code> as the second argument to <code>revalidateTag</code> to expire the tag with stale-while-revalidate semantics:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/webhook/route.ts"'><code>// Before
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts')
  return Response.json({ ok: true })
}</code></pre>
<pre data-lang='tsx title="app/api/webhook/route.ts"'><code>// After - Pass a cache profile
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts', 'max')
  return Response.json({ ok: true })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/webhook/route.js"'><code>// Before
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts')
  return Response.json({ ok: true })
}</code></pre>
<pre data-lang='js title="app/api/webhook/route.js"'><code>// After - Pass a cache profile
import { revalidateTag } from 'next/cache'

export async function POST() {
  revalidateTag('posts', 'max')
  return Response.json({ ok: true })
}</code></pre>
<h2 id="unstable_nostore"><code>unstable_noStore</code></h2>
<p><strong>Not needed.</strong> <code>unstable_noStore</code> (<code>noStore()</code>) opts a component out of caching. With Cache Components, nothing is cached unless you add <code>use cache</code>, so you can remove it. If a component must run at request time, call <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> before the work and wrap it in <code>&lt;Suspense&gt;</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
import { unstable_noStore as noStore } from 'next/cache'

export default async function Page() {
  noStore()
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After - uncached by default, just remove noStore()
export default async function Page() {
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
import { unstable_noStore as noStore } from 'next/cache'

export default async function Page() {
  noStore()
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After - uncached by default, just remove noStore()
export default async function Page() {
  const data = await db.query('...')
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="generatestaticparams-and-dynamicparams"><code>generateStaticParams</code> and <code>dynamicParams</code></h2>
<p>Cache Components changes how <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic routes</a> handle params.</p>
<h3 id="generatestaticparams-must-return-at-least-one-param"><code>generateStaticParams</code> must return at least one param</h3>
<p><strong>Returning an empty array now errors.</strong> Without Cache Components, returning <code>[]</code> defers every path to the first runtime visit. With Cache Components, <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> must return at least one param so Next.js can prerender the route and validate it produces a non-empty <a href="#/docs/app/glossary#static-shell">static shell</a>. An empty array raises <a href="https://nextjs.org/docs/messages/empty-generate-static-params"><code>empty-generate-static-params</code></a>.</p>
<p>Keep <code>generateStaticParams</code> and return at least one real param. Removing the export opts the route out of ISR, so Next.js renders it on every request, even when it uses <code>use cache</code> for data. Read <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> to learn how <code>generateStaticParams</code> prerenders dynamic routes and how unlisted paths behave.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// Before - defer all paths to runtime
export async function generateStaticParams() {
  return []
}</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// After - return at least one param to prerender
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  return posts.slice(0, 1).map((post) =&gt; ({ slug: post.slug }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// Before - defer all paths to runtime
export async function generateStaticParams() {
  return []
}</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// After - return at least one param to prerender
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  return posts.slice(0, 1).map((post) =&gt; ({ slug: post.slug }))
}</code></pre>
<p>Paths you don't return are still served at request time.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When you use <code>generateStaticParams</code> without Partial Prefetching, await <code>params</code> outside <code>&lt;Suspense&gt;</code> to preserve ISR for unlisted paths. To serve a fallback while an unlisted path renders, enable <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> and await <code>params</code> inside <code>&lt;Suspense&gt;</code>. See <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> for details.</p>
</blockquote>
<h3 id="dynamicparams-is-not-supported"><code>dynamicParams</code> is not supported</h3>
<p>Remove <code>dynamicParams</code> exports when enabling Cache Components. See <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams#with-cache-components"><code>dynamicParams</code> with Cache Components</a> for how to handle missing content.</p>
<h3 id="await-params-inside-suspense">Await <code>params</code> inside <code>&lt;Suspense&gt;</code></h3>
<p>For routes that don't use <code>generateStaticParams</code>, pass the <code>params</code> promise into a <a href="#/docs/app/api-reference/file-conventions/loading"><code>&lt;Suspense&gt;</code></a> boundary instead of awaiting it at the top of the component. This lets Next.js prerender a static shell while the params remain unknown. For routes that use <code>generateStaticParams</code>, follow the ISR guidance above.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// Before - awaiting params at the top blocks the shell
export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  return &lt;Post slug={slug} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'

// After - await inside Suspense so the shell can prerender
export default function Page({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Post params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Post({ params }: Pick&lt;PageProps&lt;'/blog/[slug]'&gt;, 'params'&gt;) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// Before - awaiting params at the top blocks the shell
export default async function Page({ params }) {
  const { slug } = await params
  return &lt;Post slug={slug} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { Suspense } from 'react'

// After - await inside Suspense so the shell can prerender
export default function Page({ params }) {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Post params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Post({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<p>Client hooks that read the route follow the same Suspense pattern. When the route's pathname is fully known, they resolve during prerendering and need no boundary. When the pathname depends on dynamic params not yet known, the hooks suspend wherever the component sits. A nav or breadcrumb in a shared layout, for instance, suspends while Next.js generates the static shell for any route below it that has dynamic params. Wrap the component that reads the hook in <code>&lt;Suspense&gt;</code> (push the read down to the smallest leaf so the rest stays prerendered), or the build fails:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname</code></a></li>
<li><a href="#/docs/app/api-reference/functions/use-params"><code>useParams</code></a></li>
<li><a href="#/docs/app/api-reference/functions/use-selected-layout-segment"><code>useSelectedLayoutSegment</code></a></li>
<li><a href="#/docs/app/api-reference/functions/use-selected-layout-segments"><code>useSelectedLayoutSegments</code></a></li>
</ul>
<p>The <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams</code></a> hook always needs a <code>&lt;Suspense&gt;</code> boundary, since search params are only known at request time. See <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">Next.js encountered URL data in a Client Component outside of Suspense</a> for fixes.</p>
<h2 id="cookies-headers-and-searchparams"><code>cookies</code>, <code>headers</code>, and <code>searchParams</code></h2>
<p><strong>Wrap runtime data access in <code>&lt;Suspense&gt;</code>.</strong> Without Cache Components, reading <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a>, <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a>, or <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> opts the whole route into dynamic rendering. With Cache Components, accessing them outside a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary surfaces the <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime"><strong>blocking-prerender-runtime</strong> insight</a>. Move the access into a component wrapped in <code>&lt;Suspense&gt;</code> so the rest of the page prerenders as a static shell and the dynamic part streams in at request time.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

// Before - reading cookies at the top makes the whole route dynamic
export default async function Page() {
  const theme = (await cookies()).get('theme')?.value
  return &lt;Dashboard theme={theme} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

// After - the page prerenders; only Dashboard streams at request time
export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Dashboard /&gt;
    &lt;/Suspense&gt;
  )
}

async function Dashboard() {
  const theme = (await cookies()).get('theme')?.value
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

// Before - reading cookies at the top makes the whole route dynamic
export default async function Page() {
  const theme = (await cookies()).get('theme')?.value
  return &lt;Dashboard theme={theme} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

// After - the page prerenders; only Dashboard streams at request time
export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Dashboard /&gt;
    &lt;/Suspense&gt;
  )
}

async function Dashboard() {
  const theme = (await cookies()).get('theme')?.value
  // ...
}</code></pre>
<p>Your page receives <code>params</code> and <code>searchParams</code> as props, and both are promises. Apply the same pattern: pass the promise straight through to the <code>&lt;Suspense&gt;</code>-wrapped component as a prop and <code>await</code> it there, rather than at the top of the page. You can also unwrap the promise inline with <code>.then()</code> and pass a plain value down; see <a href="#/docs/app/guides/streaming#push-dynamic-access-down">Streaming</a> for a similar pattern.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'

export default function Page({ searchParams }: PageProps&lt;'/'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Results({ searchParams }: Pick&lt;PageProps&lt;'/'&gt;, 'searchParams'&gt;) {
  const { query } = await searchParams
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Suspense } from 'react'

export default function Page({ searchParams }) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Results({ searchParams }) {
  const { query } = await searchParams
  // ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When a cookie or header value drives an attribute on the <code>&lt;html&gt;</code> element in the root layout (<code>lang</code>, <code>dir</code>, <code>data-theme</code>, etc.), reading it on the server makes the whole subtree request-bound, so there's no child to wrap in <code>&lt;Suspense&gt;</code>. An inline <code>&lt;script&gt;</code> in <code>&lt;head&gt;</code> that sets the attribute before paint keeps the shell static; see <a href="#/docs/app/guides/preventing-flash-before-hydration">Preventing flash before hydration</a> for the pattern.</p>
</blockquote>
<h2 id="route-handlers-get">Route Handlers (<code>GET</code>)</h2>
<p><strong>Replace <code>dynamic = 'force-static'</code> and <code>revalidate</code> with <code>use cache</code> and <code>cacheLife</code>.</strong></p>
<p>With Cache Components, <code>GET</code> <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> follow the same model as pages: they prerender when they don't access uncached or runtime data. Remove the <code>dynamic</code> and <code>revalidate</code> configs and move data access that should be cached into a separate function marked with <code>use cache</code>. Set its revalidation time with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>. The directive can't be applied to the <code>GET</code> export itself, so the handler calls a cached helper.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/products/route.ts"'><code>// Before
export const dynamic = 'force-static'

export async function GET() {
  const products = await db.query('SELECT * FROM products')
  return Response.json(products)
}</code></pre>
<pre data-lang='ts title="app/api/products/route.ts"'><code>// After
import { cacheLife } from 'next/cache'

export async function GET() {
  const products = await getProducts()
  return Response.json(products)
}

async function getProducts() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM products')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/products/route.js"'><code>// Before
export const dynamic = 'force-static'

export async function GET() {
  const products = await db.query('SELECT * FROM products')
  return Response.json(products)
}</code></pre>
<pre data-lang='js title="app/api/products/route.js"'><code>// After
import { cacheLife } from 'next/cache'

export async function GET() {
  const products = await getProducts()
  return Response.json(products)
}

async function getProducts() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM products')
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Reading uncached or runtime data in a <code>GET</code> handler bails out of prerendering by <strong>throwing</strong>. A <code>try/catch</code> you already have around other operations will catch that bail-out. If the <code>catch</code> block logs the error, it adds noise to the build output. Set <code>experimental.hideLogsAfterAbort: true</code> to hide logs emitted after a bail-out.</p>
</blockquote>
<h3 id="sitemaps-that-read-the-current-time-or-random-values">Sitemaps that read the current time or random values</h3>
<p><strong>Add <code>use cache</code> and <code>cacheLife</code> to a <code>sitemap</code> function that sets <code>lastModified</code> with <code>new Date()</code>.</strong></p>
<p>Unlike a <code>GET</code> export, the <code>sitemap</code> function in a <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap"><code>sitemap.js</code></a> file accepts the <code>use cache</code> directive directly, so make the function <code>async</code> and add the directive to it. See <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#prerendering-with-cache-components">prerendering a sitemap with Cache Components</a> for an example.</p>
<p>Before Cache Components, a sitemap that reads the current time was prerendered at build time. With Cache Components and without the directive, the sitemap is generated on every request, and the build does not report an error. The same happens with other <a href="#/docs/app/getting-started/caching#random-values-and-timestamps">random values and timestamps</a>, such as <code>Math.random()</code> and <code>crypto.randomUUID()</code>. To confirm the result, check the route table that <code>next build</code> prints, where a prerendered sitemap is marked <code>○</code> (Static).</p>
<h2 id="generatemetadata-and-generateviewport"><code>generateMetadata</code> and <code>generateViewport</code></h2>
<p><strong>Cache external data with <code>use cache</code>, or mark intentionally dynamic pages.</strong> Under Cache Components, <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> and <a href="#/docs/app/api-reference/functions/generate-viewport"><code>generateViewport</code></a> follow the same rules as components. If they read runtime data (<code>cookies()</code>, <code>headers()</code>, <code>params</code>, <code>searchParams</code>) or fetch uncached data while the rest of the page is otherwise prerenderable, Next.js raises an error so the choice is explicit. If the metadata depends on external but not runtime data, add <code>use cache</code>.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
export async function generateMetadata() {
  const { title, description } = await db.query('site-metadata')
  return { title, description }
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After - cache external data
export async function generateMetadata() {
  'use cache'
  const { title, description } = await db.query('site-metadata')
  return { title, description }
}</code></pre>
<p>If the metadata genuinely needs runtime data, you can't wrap <code>generateMetadata</code> in <code>&lt;Suspense&gt;</code>. Instead, add a dynamic marker component to the page so the static content still prerenders while the metadata streams in.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'

export async function generateMetadata() {
  // reads runtime data
  return { title: 'Personalized Title' }
}

async function DynamicMarker() {
  return (
    &lt;Suspense fallback={null}&gt;
      &lt;Connection /&gt;
    &lt;/Suspense&gt;
  )
}

async function Connection() {
  await connection()
  return null
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;article&gt;Static content&lt;/article&gt;
      &lt;DynamicMarker /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>The marker renders no UI, so it uses an <a href="#/docs/app/guides/streaming#choosing-a-fallback">empty fallback</a>.</p>
<p>See <a href="#/docs/app/api-reference/functions/generate-metadata#with-cache-components"><code>generateMetadata</code> with Cache Components</a> and <a href="#/docs/app/api-reference/functions/generate-viewport#with-cache-components"><code>generateViewport</code> with Cache Components</a> for the full set of fix options and trade-offs.</p>
<h2 id="runtime--edge"><code>runtime = 'edge'</code></h2>
<p><strong>Remove the <code>runtime</code> export.</strong> Cache Components requires the Node.js runtime, which is the default, and does not support the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime"><code>runtime</code> route segment config</a>. Remove the export even when it is set to <code>runtime = 'nodejs'</code>. If a route uses the <a href="https://nextjs.org/docs/messages/edge-runtime-deprecated">deprecated</a> <code>runtime = 'edge'</code> export, remove it and use <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> when you need edge behavior.</p>
<h2 id="experimental_ppr"><code>experimental_ppr</code></h2>
<p><strong>Removed. Enable <code>cacheComponents</code> instead.</strong> Next.js 16 removes the experimental Partial Prerendering flag (<code>experimental.ppr</code>) and the <code>experimental_ppr</code> route segment config. Partial Prerendering is now part of <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, so remove <code>experimental.ppr</code> from <code>next.config</code> and <code>experimental_ppr</code> from your segments. A <a href="#/docs/app/guides/upgrading/codemods#remove-experimental_ppr-route-segment-config-from-app-router-pages-and-layouts">codemod</a> removes the segment config for you.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before - no longer needed
export const experimental_ppr = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>// After - remove it; cacheComponents enables Partial Prerendering
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before - no longer needed
export const experimental_ppr = true

export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>// After - remove it; cacheComponents enables Partial Prerendering
export default function Page() {
  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h2 id="ui-state-preservation">UI state preservation</h2>
<p><strong>Component state now persists across navigations.</strong> With Cache Components, Next.js preserves routes using React's <a href="https://react.dev/reference/react/Activity"><code>&lt;Activity&gt;</code></a> component in <a href="https://react.dev/reference/react/Activity#activity"><code>"hidden"</code></a> mode instead of unmounting them. Effects clean up and re-run normally, but <code>useState</code> values, form inputs, and scroll position are no longer reset when navigating away and back.</p>
<p>If your code relied on unmounting to clear state, you may need to add explicit reset logic:</p>
<ul>
<li><strong>Dropdowns and popovers</strong>: stay open when navigating back. Close them in a <code>useLayoutEffect</code> cleanup function.</li>
<li><strong>Dialogs with initialization logic</strong>: Effects that depend on dialog state (like focusing an input) won't re-fire if the state was preserved. Derive dialog state from the URL instead.</li>
<li><strong>Forms after submission</strong>: input values and <code>useActionState</code> results (success/error messages) persist when returning. Reset in the submit handler or user action when possible, otherwise use a cleanup effect.</li>
</ul>
<p>See <a href="#/docs/app/guides/preserving-ui-state">Preserving UI state across navigations</a> for detailed examples of each pattern.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn about other behavior changes when Cache Components is enabled.</p>
<ul>
<li><a href="#/docs/app/guides/optimizing-the-static-shell">Optimizing the static shell</a>: Learn how to use Cache Components to keep layouts, navigation, and useful loading states available while request-time content streams.</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
<li><a href="#/docs/app/guides/preserving-ui-state">Preserving UI state</a>: Learn how React's Activity component preserves UI state across navigations in Next.js and how to control what resets.</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: Learn how to prerender a subset of dynamic routes, serve App Shells for the rest, and upgrade them after the first visit.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
</ul>
`
})
