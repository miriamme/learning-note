registerDocument("/docs/app/guides/adopting-partial-prefetching", {
  ko: `<p><a href="#/docs/app/glossary#partial-prefetching">Partial Prefetching</a>은 <code>&lt;Link&gt;</code>가 Cache 컴포넌트 경로에 대한 다운로드를 변경합니다. Partial Prefetching을 사용하면 <code>&lt;Link&gt;</code>은 경로의 앱 쉘을 미리 태치합니다. 정적 내용과 URL에 따라하지 않는 캐시 된 내용. Next.js는 경로 당 하나의 앱 쉘을 구축하고 이전처럼 각 링크가 링크를 미리 덮어 넣는 것보다 모든 링크를 재사용합니다. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<p>앱 쉘보다 더 많은 것을 미리 읽으려면 링크는 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>과의 링크가 미리 덮어 낼 수 있습니다. 미리 표를 <code>params</code>, <code>searchParams</code> 또는 전체 URL에 따라 캐시된 URL 별 콘텐츠를 수정할 수 있습니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetching</a></p>
<p>along the way, Next.js 표면의 즉각적인 탐색 통찰력 개발, 링크를 나 바꾸기 위해 경로. <a href="#/docs/app/guides/instant-navigation">↗ instant navigation</a></p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>이 활성화되면 Partial Prefetching 만 작동합니다.</p>
</blockquote>
<h2 id="use-the-adoption-skill-recommended">채택 기술을 사용하십시오 (추천)</h2>
<p><a href="#/docs/app/guides/ai-agents#next-partial-prefetching-adoption">next-partial-prefetching-adoption</a> 기술은 코딩 에이전트와이 채택을 구동한다. <code>&lt;Link prefetch={true}&gt;</code> 통화를 검토하면 생산 테스트 장비가 사용할 때 <code>instant()</code> 테스트로 보존할 수 있는 사전 표시된 UI를 캡처하고, 이 가이드 커버를 통찰력을 위한 각 경로가 표시됩니다. <a href="#/docs/app/guides/adopting-partial-prefetching#verify-prefetched-ui-with-tests">↗ instant() tests</a></p>
<p>기술을 설치</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-adoption</code></pre>
<p>그런 다음이 프롬프트를 주십시요:</p>
<p>다음 부분의 사전 준비를 통해 이 프로젝트에서 Partial Prefetching을 채택하십시오.</p>
<h2 id="or-adopt-by-hand">또는 손으로 채택</h2>
<p>손으로 기존 앱을 채택하려면:</p>
<ol>
<li>기존의 전체 프리팹을 검토하고 각 목적지의 일부가 미리 덮여 있어야한다는 것을 선택하십시오. <code>instant()</code> 테스트를 사용하여 회귀 범위를 추가 할 수 있습니다. <a href="#/docs/app/guides/adopting-partial-prefetching#migrate-existing-full-prefetches">↗ Review existing full prefetches</a> <a href="#/docs/app/guides/adopting-partial-prefetching#verify-prefetched-ui-with-tests">↗ instant() tests</a></li>
<li><code>partialPrefetching</code>을 활성화합니다. 더 큰 마이그레이션을 위해, 당신은 글로벌 플래그 오프로 incrementally 채택할 수 있습니다. 미리 피트 인사이트의 동적 데이터는 여전히 레거시 전체 prefetch를 사용하는 각 목적지를 식별합니다. <a href="#/docs/app/guides/adopting-partial-prefetching#enable-partial-prefetching">↗ Enable partialPrefetching</a> <a href="#/docs/app/guides/adopting-partial-prefetching#adopting-incrementally">↗ adopt incrementally</a> <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial">↗ dynamic data during prefetching</a></li>
<li>Suspense 뒤에 URL 데이터를 이동하고 Suspense 통찰력의 URL 데이터를 해결합니다. <a href="#/docs/app/guides/adopting-partial-prefetching#move-url-data-behind-suspense">↗ Suspense의 URL 데이터를 이동</a> <a href="https://nextjs.org/docs/messages/instant-shell-url-data">↗ URL data outside of Suspense</a></li>
<li>선택적으로, 미리 표를 URL 데이터는 탐색 후 스트리밍이 충분하지 않습니다. <a href="#/docs/app/guides/adopting-partial-prefetching#prefetching-url-data">↗ prefetch URL data</a></li>
</ol>
<p>두 통찰력은 개발 전용이며 결코 빌드를 차단하지 않습니다. 각 수정을 위한 docs 페이지를 링크하는 고정 카드로 dev 오버레이에 나타납니다. 경로가 채택 할 준비가되지 않으면, 페이지 또는 레이아웃에서 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant = false</a>을 내보내 즉시 유효성 검증을 경로를 선택, 나중에 반환.</p>
<h2 id="enable-partial-prefetching">Enable Partial Prefetching</h2>
<blockquote>
<p>알아 두기</p>
<p>기존 앱에서 Partial Prefetching을 활성화하기 전에 <a href="#/docs/app/guides/adopting-partial-prefetching#migrate-existing-full-prefetches">&lt;Link prefetch={true}&gt;</a>이 전달한 UI를 검토합니다. 이 링크는 레거시 전체 prefetch를 사용하고 Partial Prefetching을 활성화시킵니다.</p>
</blockquote>
<p><code>next.config.ts</code>에서 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a> 사용 가능:</p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>플래그를 활성화한 후, 기본 동작을 사용하여 링크, <code>prefetch="auto"</code> 또는 <code>prefetch={true}</code>는 목적지의 앱 쉘을 미리 덮습니다. <code>prefetch={true}</code>과의 링크는 캐시 된 URL 별 콘텐츠를 해결할 수 있지만, 더 이상 레거시 전체 prefetch에서 uncached 동적 콘텐츠를 포함하지 않습니다. 새로운 프로젝트는 이 감사없이 플래그를 활성화 할 수 있으므로 그들은 무효 전체 prefetches가 무효가 없기 때문에.</p>
<blockquote>
<p>알아 두기</p>
<p><code>cacheComponents</code>이 <code>partialPrefetching</code> 값 없이 활성화되면, Next.js는 <code>true</code> 또는 <code>false</code>로 설정할 경고를 기록합니다. <code>false</code>를 설정하면 이전의 프리팹 챗 동작을 유지하고 이 가이드를 통해 작업합니다. 두 기능은 다음 주요 릴리스에서 모든 곳에서 사용할 수 있으며 옵션이 제거됩니다.</p>
</blockquote>
<h2 id="what-changes-for-link"><code>&lt;Link&gt;</code>의 변화</h2>
<table>
<thead>
<tr>
<th><code>&lt;Link&gt;</code> 프로</th>
<th>(Cache Components default) 이전에</th>
<th>Partial Prefetching 후</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;Link href="/x"&gt;</code></td>
<td>캐시된 페이지 렌더링을 Prefetched.</td>
<td><code>/x</code>의 공유 앱 쉘을 Prefetches.</td>
</tr>
<tr>
<td><code>&lt;Link href="/x" prefetch&gt;</code></td>
<td>캐시된 페이지 렌더링 및 동적 콘텐츠 Prefetched.</td>
<td>앱 쉘을 Prefetches, <code>/x</code>이 읽을 때 <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a>을 통해 캐시 된 URL 별 콘텐츠를 읽습니다.</td>
</tr>
<tr>
<td><code>&lt;Link href="/x" prefetch={false}&gt;</code></td>
<td>이 링크에 대한 사전 표를 해제.</td>
<td>변하지 않는. 여전히 비활성화.</td>
</tr>
</tbody></table>
<p>App Shell은 동적 퍼머와 관계없이 모든 링크를 통해 공유되므로 동일한 목적지에 많은 <code>&lt;Link&gt;</code>를 렌더링하지 않는 것은 작업을 곱하지 않습니다.</p>
<h2 id="migrate-existing-full-prefetches">기존의 전체 prefetches</h2>
<p>Partial Prefetching 전에 효과적인 <code>prefetch</code> 값이 <code>true</code>가 uncached 동적 콘텐츠를 포함한 전체 목적지를 미리 태치하는 <code>&lt;Link&gt;</code>입니다. <code>prefetch={true}</code>, bare <code>prefetch</code> prop, 래퍼 또는 <code>true</code>에 해결하는 조건부 prop이 포함되어 있습니다. 기본 값, <code>prefetch="auto"</code> 및 <code>prefetch={false}</code>는 레거시 전체 <code>prefetch</code>를 사용하지 않습니다.</p>
<p>레거시 전체 프리피치는 더 많은 UI를 가지고 있습니다. 대부분의 경우, 목적지의 상단의 기본 내용은 네비게이션 전에 사용되어야하며, 이차 또는 자주 변경 내용이 나중에 스트림 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>cookies()</code> 및 <code>headers()</code>는 URL에 미리 묶지 않습니다. 그들은 링크 당 세션 당, 아니, 그래서 앱 쉘은 여전히 세션 콘텐츠를 운반합니다. <code>params</code> 및 <code>searchParams</code>는 링크 당 변화하는 <a href="#/docs/app/glossary#url-data">URL 데이터</a> 만 공유 앱 쉘에 포함되지 않습니다.</p>
</blockquote>
<h3 id="verify-prefetched-ui-with-tests">테스트와 사전표시 UI</h3>
<p>마이그레이션 프로그램을 검증하려면 <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a> 테스트는 기존의 전체 프리팹에서 사용할 수 있어야 UI를 캡처 할 수 있습니다. 동일한 목적지에 다른 링크가 다른 prefetch 설정을 사용할 수 있기 때문에 정확한 소스 링크를 테스트:</p>
<pre data-lang='ts highlight={7-16} title="e2e/product-navigation.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('preserves the prefetched product summary', async ({ page }) =&gt; {
  await page.goto('/products')

  await instant(page, async () =&gt; {
    const link = page.getByRole('link', { name: 'Baseball Cap' })
    await expect(link).toBeVisible()
    await link.click()
    await page.waitForURL((url) =&gt; url.pathname === '/products/baseball-cap')

    await expect(
      page.getByRole('heading', { name: 'Baseball Cap' })
    ).toBeVisible()
    await expect(page.getByTestId('product-summary')).toBeVisible()
  })
})</code></pre>
<p>이 기본을 실행하여 생산 빌드에 대한 부분적임 자동적인 prefetching이 <code>next dev</code>에서 실행되지 않기 때문에 비활성화. 그런 다음 목적지를 채택 한 후 동일한 테스트를 다시 실행합니다. 실패하면 선택한 UI가 더 이상 미리 흠뻑 빠지 않습니다. 재사용 가능한 데이터 또는 하위 트리를 캐시하면 회귀 적용으로 통과 테스트를 유지합니다.</p>
<h3 id="static-or-cached-content">정적 또는 캐시 된 내용</h3>
<p>출력은 이미 App Shell에서 있습니다. 이제 번거로운 <code>prefetch={true}</code>을 제거하십시오.</p>
<pre data-lang='tsx title="app/nav.tsx"'><code>// Before
&lt;Link href="/about" prefetch={true}&gt;About&lt;/Link&gt;
// After
&lt;Link href="/about"&gt;About&lt;/Link&gt;</code></pre>
<h3 id="uncached-content">Uncached 내용</h3>
<p><code>use cache</code>로 캐시를 넣기 때문에 App Shell에 포함 된 다음 링크에서 <code>prefetch={true}</code>를 제거하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/products')
  return &lt;ProductList products={await res.json()} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// After - cached, so the App Shell carries it
async function getProducts() {
  'use cache'
  const res = await fetch('https://api.example.com/products')
  return res.json()
}

export default async function Page() {
  return &lt;ProductList products={await getProducts()} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/page.js"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/products')
  return &lt;ProductList products={await res.json()} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/products/page.js"'><code>// After - cached, so the App Shell carries it
async function getProducts() {
  'use cache'
  const res = await fetch('https://api.example.com/products')
  return res.json()
}

export default async function Page() {
  return &lt;ProductList products={await getProducts()} /&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>App Shell은 스테이플 시간이 적어도 5 분 이상인 캐시 된 콘텐츠를 운반합니다. 이는 초를 제외한 모든 미리 설정된 기본 프로파일을 보유합니다. 부족한 콘텐츠는 대신 탐색 후 스트림을 스트리밍합니다. 사전등록을 하세요. <a href="#/docs/app/api-reference/functions/cacheLife#stale">↗ stale</a> <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ Prerendering 행동</a></p>
</blockquote>
<h3 id="session-content">세션 내용</h3>
<p><a href="#/docs/app/api-reference/functions/cookies">cookies()</a> 또는 <a href="#/docs/app/api-reference/functions/headers">headers()</a> 뒤에 내용은 세션 당 변화하고, 링크 당, 세션 데이터는 App Shell에서 해결하므로 세션 콘텐츠가 여전히 포함되어 있습니다. 캐시 함수 밖에 세션 값을 읽고, 그것을 전달, 다음 링크에서 <code>prefetch={true}</code>를 제거: <a href="#/docs/app/guides/optimizing-prefetching#include-session-data-in-the-shell">↗ session data resolves in the App Shell</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// Before
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  const topics = await db.topics.forTeam(team)
  return &lt;TopicList topics={topics} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// After - the lookup is cached behind the session value
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function getTopics(team: string | undefined) {
  'use cache'
  return db.topics.forTeam(team)
}

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  return &lt;TopicList topics={await getTopics(team)} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// Before
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  const topics = await db.topics.forTeam(team)
  return &lt;TopicList topics={topics} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// After - the lookup is cached behind the session value
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function getTopics(team) {
  'use cache'
  return db.topics.forTeam(team)
}

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  return &lt;TopicList topics={await getTopics(team)} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<h3 id="url-data">URL 데이터</h3>
<p><a href="#/docs/app/glossary#url-data">URL 데이터</a> (<code>params</code>, <code>searchParams</code>)는 링크 당 변화하므로 <code>&lt;Suspense&gt;</code> 경계 뒤에 탐색 후 공유 앱 쉘 및 스트림에 포함될 수 없습니다. 링크는 <code>prefetch={true}</code>을 유지하고 URL 데이터를 Prefetching은 클릭의 내용을 미리 표시합니다. <a href="#/docs/app/guides/adopting-partial-prefetching#prefetching-url-data">↗ Prefetching URL 데이터</a></p>
<h3 id="real-time-content">실시간 콘텐츠</h3>
<p>실시간 콘텐츠의 프리피치는 클릭으로 stale이 될 것입니다. 보존할 수 없습니다. <code>prefetch={true}</code>을 제거하고 <code>&lt;Suspense&gt;</code> 경계 뒤에 콘텐츠 스트림을 하자.</p>
<table>
<thead>
<tr>
<th>목적지</th>
<th>추천</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#static-or-cached-content">완전히 정적, 또는 이미 캐시 된 내용</a></td>
<td>지금 과다한 <code>prefetch={true}</code> 제거.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#uncached-content">클릭을 앞서 유지하고 싶은 콘텐츠를 전달</a></td>
<td><code>use cache</code>로 캐시하면 <code>prefetch={true}</code>를 제거합니다.</td>
</tr>
<tr>
<td><code>cookies()</code> 또는 <code>headers()</code>에 따라 제공되는 콘텐츠 제공 <a href="#/docs/app/guides/adopting-partial-prefetching#session-content">↗ 쿠키() 또는 헤더에 따라 제공되는 콘텐츠 제공()</a></td>
<td>세션 값 뒤에 룩업을 캐시하고, <code>prefetch={true}</code>을 제거하십시오.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#url-data">URL 데이터를 읽거나 그것에 따라 저장된 콘텐츠를 읽으십시오.</a></td>
<td><code>prefetch={true}</code>을 클릭하여 클릭의 내용을 미리 해결하십시오.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#real-time-content">요청 당 신선하게 유지해야하는 실시간 콘텐츠 제공</a></td>
<td><code>prefetch={true}</code>을 제거하고 콘텐츠 스트림을 하자.</td>
</tr>
</tbody></table>
<h2 id="adopting-incrementally">incrementally 채택</h2>
<p>Adoption은 하나의 변화에 발생하지 않습니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch = 'partial'</a>은 하나의 경로에 대한 링크가 미리 표시되어 있으므로 글로벌 플래그가 여전히 꺼져 있으므로, 각 목적지를 직접 채택하고 배포 할 수 있습니다.</p>
<p>대상이 Partial Prefetching에 선택하기 전에 <code>prefetch={true}</code>은 레거시 전체 prefetch를 수행합니다. 개발의 링크 중 하나에 대한 탐색은 미리 흠뻑 빠르며, 목적지를 naming하고 그 수정을 지적합니다. <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial">↗ dynamic data during prefetching</a></p>
<p>업그레이드: Partial Prefetching에 Opt <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial#opt-into-partial-prefetching">↗ Opt into Partial Prefetching</a></p>
<pre data-lang=""><code>// page.tsx or layout.tsx
export const prefetch = 'partial'</code></pre>
<p>Disable: 기본 prefetch 사용 <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial#use-the-default-prefetch">↗ Use the default prefetch</a></p>
<pre data-lang=""><code>&lt;Link href="/dashboard"&gt;
  Dashboard
&lt;/Link&gt;</code></pre>
<p>각 카드는 클릭 가능 하 고 패턴, 코드 샘플, 및 무역 오프 페이지를 열 수 있습니다.</p>
<ol>
<li><p>한 목적지로 시작하십시오. 예정된 사전 예약 UI를 보존하고 위의 패턴을 사용하여 <code>prefetch={true}</code> 링크를 업데이트하십시오. 그런 다음 <code>export const prefetch = 'partial'</code>를 페이지 또는 레이아웃에 추가하십시오. 경로에 모든 링크에 대한 통찰력을 명확하게하십시오. <a href="#/docs/app/guides/adopting-partial-prefetching#migrate-existing-full-prefetches">↗ patterns above</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// Before
export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// After - adopted without the global flag
export const prefetch = 'partial'

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// Before
export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// After - adopted without the global flag
export const prefetch = 'partial'

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>페이지 또는 레이아웃이 이미 <a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a>을 호출하면 다른 이름 아래 가져 오기, 예를 들어 <code>import { prefetch as prefetchStage } from 'next/cache'</code>, 그래서 <code>prefetch</code> 내보내기과 충돌하지 않습니다.</p>
</blockquote>
</li>
<li><p>변경을 배포합니다. 채택된 목적지에 대한 링크는 App Shell을로드하고 통찰력은 도달하지 않은 목적지에 대한 서핑을 유지합니다.</p>
</li>
<li><p>범위의 모든 목적지까지 반복, 그 다음 플래그를 활성화. <a href="#/docs/app/guides/adopting-partial-prefetching#enable-partial-prefetching">↗ enable the flag</a></p>
<blockquote>
<p>알아 두기</p>
<p>플래그를 활성화하면 목록이 없는 퍼퓸의 퍼스트립을 위한 앱 쉘을 업그레이드 시작해, 이는 펄스가 되지 않습니다. <code>generateStaticParams</code>로 경로에, 각 URL에 첫 번째 방문은 백그라운드 렌더링과 ISR 캐시 쓰기를 트리거하지 않았습니다. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ upgrading App Shells for unlisted params</a></p>
</blockquote>
</li>
</ol>
<p>per-route <code>prefetch = 'partial'</code> 내보내기은 이제 중복됩니다. 제거 부분 프리 펫 코모드와 함께 한 패스에서 제거하면, 이는 내보내기 const <code>prefetch = 'partial'</code> 를 각 페이지와 레이아웃에서 구합니다. <a href="#/docs/app/guides/upgrading/codemods#remove-partial-prefetch">↗ remove-partial-prefetch</a></p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary remove-partial-prefetch ./app</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>./src/app</code>을 <code>src/</code> 프로젝트에서 전달합니다. 잘못된 경로는 <code>0 ok</code>를 실패 대신보고 있으므로 파일 수를 확인합니다.</p>
</blockquote>
<p>codemod는 <code>'partial'</code> 값만 제거하고 <code>prefetch = 'force-disabled'</code>와 같은 다른 값을 나타냅니다.</p>
<h2 id="move-url-data-behind-suspense">Suspense의 URL 데이터를 이동</h2>
<p>flag가 활성화된 상태에서 Next.js는 개발에서 탐색한 대로 각 App Shell을 검증합니다. 앱 쉘은 경로에 각 링크를 걸쳐 공유하므로 단일 URL에 속한 데이터를 포함 할 수 없습니다. <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params</a> 또는 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> 외부 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계 넥타이 링크의 URL에 포탄과 표면 Suspense 통찰력의 외부 URL 데이터를, 경로 및 고정에 대한 지적: <a href="https://nextjs.org/docs/messages/instant-shell-url-data">↗ URL data outside of Suspense</a></p>
<p>스트림: 랩에서 또는 스스펜스로 이동 <a href="https://nextjs.org/docs/messages/instant-shell-url-data#wrap-in-or-move-into-suspense">↗ Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;Details params={params} /&gt;
&lt;/Suspense&gt;</code></pre>
<p>블록: 경로를 차단 허용 <a href="https://nextjs.org/docs/messages/instant-shell-url-data#allow-blocking-route">↗ Allow blocking route</a></p>
<pre data-lang=""><code>// page.tsx or layout.tsx
export const instant = false</code></pre>
<p>통찰력은 빌드를 차단하지 않고이 패스는 플래그가 켜지면 언제든지 발생할 수 있습니다. <code>next dev</code>의 모든 루트를로드하여 확인하십시오.</p>
<p>수정은 경계 밖에 루트의 URL-independent 부분을 유지하고 <code>params</code> 또는 <code>searchParams</code>를 <code>&lt;Suspense&gt;</code>에 감싸는 children로 읽는 것입니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// Before - awaiting params at the top ties the App Shell to one URL
export default async function Page({ params }: PageProps&lt;'/products/[slug]'&gt;) {
  const { slug } = await params
  const product = await getProduct(slug)
  return (
    &lt;ProductLayout&gt;
      &lt;Details product={product} /&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// After - pass the promise down without awaiting it
import { Suspense } from 'react'
import { ProductDetails } from './product-details'

export default function Page({ params }: PageProps&lt;'/products/[slug]'&gt;) {
  return (
    &lt;ProductLayout&gt;
      &lt;Suspense fallback={&lt;DetailsSkeleton /&gt;}&gt;
        &lt;ProductDetails params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[slug]/page.js"'><code>// Before - awaiting params at the top ties the App Shell to one URL
export default async function Page({ params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return (
    &lt;ProductLayout&gt;
      &lt;Details product={product} /&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/products/[slug]/page.js"'><code>// After - pass the promise down without awaiting it
import { Suspense } from 'react'
import { ProductDetails } from './product-details'

export default function Page({ params }) {
  return (
    &lt;ProductLayout&gt;
      &lt;Suspense fallback={&lt;DetailsSkeleton /&gt;}&gt;
        &lt;ProductDetails params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<p>자녀는 경계 안에서 약속을 기다립니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[slug]/product-details.tsx"'><code>export async function ProductDetails({
  params,
}: Pick&lt;PageProps&lt;'/products/[slug]'&gt;, 'params'&gt;) {
  const { slug } = await params
  const product = await getProduct(slug)
  return &lt;Details product={product} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[slug]/product-details.js"'><code>export async function ProductDetails({ params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return &lt;Details product={product} /&gt;
}</code></pre>
<p>공유 앱 쉘에서 경계를 벗어나 모든 것을 공유하고, URL 별 지역은 네비게이션에 렌더링합니다. 로드 또는 탐색은 다시 탐색하고 페이지를 여전히 의미있는 UI를 페인트합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>params</code> 또는 <code>searchParams</code>는 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>()의 URL 데이터로 <code>generateMetadata</code> 표면 내부를 읽습니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime">↗ URL data in generateMetadata()</a></p>
</blockquote>
<h2 id="prefetching-url-data">Prefetching URL 데이터</h2>
<p><a href="#/docs/app/glossary#url-data">URL 데이터</a>에 따라 달라지는 내용 (<code>params</code>, <code>searchParams</code>)는 공유 앱 쉘에 포함되지 않아 탐색 후 스트림이 있습니다. 퍼 링크 프리피칭은 <code>prefetch={true}</code>과의 링크에 대한 클릭을 앞서 해결합니다. prefetchable 링크 당 서버 invocation의 비용. prefetch time에서 콘텐츠 resolvable을 만들기 위해, <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>와 읽는 뒤에 캐시하십시오. <code>searchParams</code>를 읽는 검색 페이지: <a href="#/docs/app/guides/optimizing-prefetching">↗ Per-link prefetching</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/search/page.tsx"'><code>// Before - the results stream in after navigation
import { Suspense } from 'react'

async function getResults(query: string) {
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({
  searchParams,
}: Pick&lt;PageProps&lt;'/search'&gt;, 'searchParams'&gt;) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }: PageProps&lt;'/search'&gt;) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/search/page.tsx"'><code>// After - the results are cached and prefetched behind the resolved searchParams
import { Suspense } from 'react'

async function getResults(query: string) {
  'use cache'
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({
  searchParams,
}: Pick&lt;PageProps&lt;'/search'&gt;, 'searchParams'&gt;) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }: PageProps&lt;'/search'&gt;) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/search/page.js"'><code>// Before - the results stream in after navigation
import { Suspense } from 'react'

async function getResults(query) {
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({ searchParams }) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/search/page.js"'><code>// After - the results are cached and prefetched behind the resolved searchParams
import { Suspense } from 'react'

async function getResults(query) {
  'use cache'
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({ searchParams }) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>최적화된 prefetching guide cover when the cost pays off and the caching pattern behind runtime reads. <a href="#/docs/app/guides/optimizing-prefetching">↗ Optimizing prefetching guide</a></p>
<h2 id="next-steps">다음 단계</h2>
<p>미리 읽는 및 즉시 항법에 관하여 더 많은 것을 알아내십시오.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li>부분표시: 각 경로의 정적 부분만 묶기 위해서 기본 링크 prefetch 동작을 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch config</a>: 클라이언트 탐색 중에 경로 세그먼트가 어떻게 미리 표시되는지 구성하십시오.</li>
</ul>
`,
  en: `<p><a href="#/docs/app/glossary#partial-prefetching">Partial Prefetching</a> changes what a <code>&lt;Link&gt;</code> downloads for a Cache Components route. With Partial Prefetching enabled, a <code>&lt;Link&gt;</code> prefetches the route's <a href="#/docs/app/glossary#app-shell">App Shell</a>: its static content and the cached content that doesn't depend on the URL. Next.js builds one App Shell per route and reuses it for every link to that route, rather than prefetching each link separately as it did before.</p>
<p>To prefetch more than the App Shell, a link can opt into <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a> with <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a>. The prefetch can then resolve cached URL-specific content that depends on <code>params</code>, <code>searchParams</code>, or the full URL.</p>
<p>Along the way, Next.js surfaces <a href="#/docs/app/guides/instant-navigation">instant navigation</a> insights in development, naming the link or route to change.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Partial Prefetching only works when <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled.</p>
</blockquote>
<h2 id="use-the-adoption-skill-recommended">Use the adoption skill (recommended)</h2>
<p>The <a href="#/docs/app/guides/ai-agents#next-partial-prefetching-adoption"><code>next-partial-prefetching-adoption</code></a> skill drives this adoption with a coding agent. It reviews your <code>&lt;Link prefetch={true}&gt;</code> calls, captures the prefetched UI to preserve with <a href="#/docs/app/guides/adopting-partial-prefetching#verify-prefetched-ui-with-tests"><code>instant()</code> tests</a> when a production test rig is available, then enables the flag and checks each route for the insights this guide covers.</p>
<p>Install the skill:</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-adoption</code></pre>
<p>Then give the agent this prompt:</p>
<p>Adopt Partial Prefetching in this project using the next-partial-prefetching-adoption skill.</p>
<h2 id="or-adopt-by-hand">Or adopt by hand</h2>
<p>To adopt an existing app by hand:</p>
<ol>
<li><a href="#/docs/app/guides/adopting-partial-prefetching#migrate-existing-full-prefetches">Review existing full prefetches</a> and choose which part of each destination should continue to be prefetched. You can use <a href="#/docs/app/guides/adopting-partial-prefetching#verify-prefetched-ui-with-tests"><code>instant()</code> tests</a> to add regression coverage.</li>
<li><a href="#/docs/app/guides/adopting-partial-prefetching#enable-partial-prefetching">Enable <code>partialPrefetching</code></a>. For larger migrations, you can <a href="#/docs/app/guides/adopting-partial-prefetching#adopting-incrementally">adopt incrementally</a> with the global flag off. The <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial">dynamic data during prefetching</a> insight identifies each destination that still uses the legacy full prefetch.</li>
<li><a href="#/docs/app/guides/adopting-partial-prefetching#move-url-data-behind-suspense">Move URL data behind Suspense</a>, resolving the <a href="https://nextjs.org/docs/messages/instant-shell-url-data">URL data outside of Suspense</a> insight.</li>
<li>Optionally, <a href="#/docs/app/guides/adopting-partial-prefetching#prefetching-url-data">prefetch URL data</a> on the routes where streaming in after navigation isn't enough.</li>
</ol>
<p>Both insights are development-only and never block the build. They appear in the dev overlay with fix cards that link the docs page for each fix. If a route isn't ready to adopt, export <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant"><code>instant = false</code></a> from its page or layout to opt the route out of instant-navigation validation, and return to it later.</p>
<h2 id="enable-partial-prefetching">Enable Partial Prefetching</h2>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In an existing app, review the UI delivered by <a href="#/docs/app/guides/adopting-partial-prefetching#migrate-existing-full-prefetches"><code>&lt;Link prefetch={true}&gt;</code></a> before enabling Partial Prefetching. These links use the legacy full prefetch, and enabling Partial Prefetching changes their behavior.</p>
</blockquote>
<p>Enable <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> in <code>next.config.ts</code>:</p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>After enabling the flag, links using the default behavior, <code>prefetch="auto"</code>, or <code>prefetch={true}</code> prefetch the destination's App Shell. A link with <code>prefetch={true}</code> can also resolve cached URL-specific content, but it no longer includes uncached dynamic content from the legacy full prefetch. New projects can enable the flag without this audit because they have no legacy full prefetches to migrate.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When <code>cacheComponents</code> is enabled without a <code>partialPrefetching</code> value, Next.js logs a warning asking you to set it to <code>true</code> or <code>false</code>. Set <code>false</code> only to keep the previous prefetch behavior while you work through this guide. Both features will be enabled everywhere in the next major release, and the options will be removed.</p>
</blockquote>
<h2 id="what-changes-for-link">What changes for <code>&lt;Link&gt;</code></h2>
<table>
<thead>
<tr>
<th><code>&lt;Link&gt;</code> prop</th>
<th>Before (Cache Components default)</th>
<th>After Partial Prefetching</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;Link href="/x"&gt;</code></td>
<td>Prefetched the cached page render.</td>
<td>Prefetches the shared App Shell for <code>/x</code>.</td>
</tr>
<tr>
<td><code>&lt;Link href="/x" prefetch&gt;</code></td>
<td>Prefetched the cached page render <strong>and</strong> any dynamic content.</td>
<td>Prefetches the App Shell, plus cached URL-specific content through <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a> when <code>/x</code> reads it.</td>
</tr>
<tr>
<td><code>&lt;Link href="/x" prefetch={false}&gt;</code></td>
<td>Disabled prefetching for this link.</td>
<td>Unchanged. Still disabled.</td>
</tr>
</tbody></table>
<p>The App Shell is shared across every link to a given route, regardless of dynamic params, so rendering many <code>&lt;Link&gt;</code>s to the same destination doesn't multiply the work.</p>
<h2 id="migrate-existing-full-prefetches">Migrate existing full prefetches</h2>
<p>Before Partial Prefetching, a <code>&lt;Link&gt;</code> whose effective <code>prefetch</code> value is <code>true</code> prefetches the complete destination, including uncached dynamic content. This includes <code>prefetch={true}</code>, the bare <code>prefetch</code> prop, and wrapper or conditional props that resolve to <code>true</code>. The default value, <code>prefetch="auto"</code>, and <code>prefetch={false}</code> don't use the legacy full prefetch.</p>
<p>A legacy full prefetch can include more UI than the navigation needs. In most cases, the primary content at the top of the destination should be available before navigation, while secondary or frequently changing content can stream afterward.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>cookies()</code> and <code>headers()</code> don't tie a prefetch to a URL. They vary per session, not per link, so the App Shell still carries session content. Only <code>params</code> and <code>searchParams</code> are <a href="#/docs/app/glossary#url-data">URL data</a>, which varies per link and can't be included in the shared App Shell.</p>
</blockquote>
<h3 id="verify-prefetched-ui-with-tests">Verify prefetched UI with tests</h3>
<p>To verify the migration programmatically, an <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> test can capture the UI that should stay available from an existing full prefetch. Test the exact source link because different links to the same destination can use different prefetch settings:</p>
<pre data-lang='ts highlight={7-16} title="e2e/product-navigation.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('preserves the prefetched product summary', async ({ page }) =&gt; {
  await page.goto('/products')

  await instant(page, async () =&gt; {
    const link = page.getByRole('link', { name: 'Baseball Cap' })
    await expect(link).toBeVisible()
    await link.click()
    await page.waitForURL((url) =&gt; url.pathname === '/products/baseball-cap')

    await expect(
      page.getByRole('heading', { name: 'Baseball Cap' })
    ).toBeVisible()
    await expect(page.getByTestId('product-summary')).toBeVisible()
  })
})</code></pre>
<p>Run this baseline against a production build with <code>partialPrefetching</code> disabled because automatic prefetching doesn't run in <code>next dev</code>. Then rerun the same test after adopting the destination. If it fails, the selected UI is no longer prefetched. Cache the reusable data or subtree that should stay available, then keep the passing test as regression coverage.</p>
<h3 id="static-or-cached-content">Static or cached content</h3>
<p>The output is already in the App Shell. Remove the now-redundant <code>prefetch={true}</code>:</p>
<pre data-lang='tsx title="app/nav.tsx"'><code>// Before
&lt;Link href="/about" prefetch={true}&gt;About&lt;/Link&gt;
// After
&lt;Link href="/about"&gt;About&lt;/Link&gt;</code></pre>
<h3 id="uncached-content">Uncached content</h3>
<p>Cache it with <code>use cache</code> so it gets included in the App Shell, then remove <code>prefetch={true}</code> from the links:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/products')
  return &lt;ProductList products={await res.json()} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// After - cached, so the App Shell carries it
async function getProducts() {
  'use cache'
  const res = await fetch('https://api.example.com/products')
  return res.json()
}

export default async function Page() {
  return &lt;ProductList products={await getProducts()} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/page.js"'><code>// Before
export default async function Page() {
  const res = await fetch('https://api.example.com/products')
  return &lt;ProductList products={await res.json()} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/products/page.js"'><code>// After - cached, so the App Shell carries it
async function getProducts() {
  'use cache'
  const res = await fetch('https://api.example.com/products')
  return res.json()
}

export default async function Page() {
  return &lt;ProductList products={await getProducts()} /&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The App Shell carries cached content whose <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> time is at least 5 minutes, which holds for the <code>default</code> profile used above and every preset except <code>seconds</code>. Shorter-lived content streams in after the navigation instead. See <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">Prerendering behavior</a>.</p>
</blockquote>
<h3 id="session-content">Session content</h3>
<p>Content behind <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a> or <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a> varies per session, not per link, and <a href="#/docs/app/guides/optimizing-prefetching#include-session-data-in-the-shell">session data resolves in the App Shell</a>, so cached session content still gets included. Read the session value outside the cached function and pass it in, then remove <code>prefetch={true}</code> from the links:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// Before
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  const topics = await db.topics.forTeam(team)
  return &lt;TopicList topics={topics} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// After - the lookup is cached behind the session value
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function getTopics(team: string | undefined) {
  'use cache'
  return db.topics.forTeam(team)
}

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  return &lt;TopicList topics={await getTopics(team)} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// Before
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  const topics = await db.topics.forTeam(team)
  return &lt;TopicList topics={topics} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// After - the lookup is cached behind the session value
import { Suspense } from 'react'
import { cookies } from 'next/headers'

async function getTopics(team) {
  'use cache'
  return db.topics.forTeam(team)
}

async function TeamTopics() {
  const team = (await cookies()).get('team')?.value
  return &lt;TopicList topics={await getTopics(team)} /&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;TeamTopics /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<h3 id="url-data">URL data</h3>
<p><a href="#/docs/app/glossary#url-data">URL data</a> (<code>params</code>, <code>searchParams</code>) varies per link, so content that depends on it can't be included in the shared App Shell and streams in after navigation from behind its <code>&lt;Suspense&gt;</code> boundary. The links keep <code>prefetch={true}</code>, and <a href="#/docs/app/guides/adopting-partial-prefetching#prefetching-url-data">Prefetching URL data</a> covers prefetching the content ahead of the click.</p>
<h3 id="real-time-content">Real-time content</h3>
<p>A prefetch of real-time content would be stale by the click, so there is nothing to preserve. Remove <code>prefetch={true}</code> and let the content stream in from behind its <code>&lt;Suspense&gt;</code> boundary.</p>
<table>
<thead>
<tr>
<th>Destination</th>
<th>Recommendation</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#static-or-cached-content">Fully static, or content already cached</a></td>
<td>Remove the now-redundant <code>prefetch={true}</code>.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#uncached-content">Delivered uncached content you want kept ahead of the click</a></td>
<td>Cache it with <code>use cache</code>, then remove <code>prefetch={true}</code>.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#session-content">Delivered content that depends on <code>cookies()</code> or <code>headers()</code></a></td>
<td>Cache the lookup behind the session value, then remove <code>prefetch={true}</code>.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#url-data">Reads URL data, or has cached content that depends on it</a></td>
<td>Keep <code>prefetch={true}</code> to resolve the content ahead of the click.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/adopting-partial-prefetching#real-time-content">Delivers real-time content that must stay fresh per request</a></td>
<td>Remove <code>prefetch={true}</code> and let the content stream in.</td>
</tr>
</tbody></table>
<h2 id="adopting-incrementally">Adopting incrementally</h2>
<p>Adoption doesn't have to happen in one change. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch"><code>prefetch = 'partial'</code></a> changes how links to one route are prefetched, so with the global flag still off, you can adopt and deploy each destination on its own.</p>
<p>Before a destination opts into Partial Prefetching, <code>prefetch={true}</code> performs the legacy full prefetch. Navigating through one of these links in development surfaces the <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial">dynamic data during prefetching</a> insight, naming the destination and pointing at its fixes:</p>
<p>Upgrade: <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial#opt-into-partial-prefetching">Opt into Partial Prefetching</a></p>
<pre data-lang=""><code>// page.tsx or layout.tsx
export const prefetch = 'partial'</code></pre>
<p>Disable: <a href="https://nextjs.org/docs/messages/instant-link-prefetch-partial#use-the-default-prefetch">Use the default prefetch</a></p>
<pre data-lang=""><code>&lt;Link href="/dashboard"&gt;
  Dashboard
&lt;/Link&gt;</code></pre>
<p>Each card is clickable and opens a page with patterns, code samples, and trade-offs.</p>
<ol>
<li><p>Start with one destination. Preserve the intended prefetched UI and update its <code>prefetch={true}</code> links using the <a href="#/docs/app/guides/adopting-partial-prefetching#migrate-existing-full-prefetches">patterns above</a>. Then add <code>export const prefetch = 'partial'</code> to its page or layout, which clears the insight for every link pointing at the route:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// Before
export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// After - adopted without the global flag
export const prefetch = 'partial'

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// Before
export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// After - adopted without the global flag
export const prefetch = 'partial'

export default function Page() {
  return &lt;Dashboard /&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If the page or layout already calls <a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a>, import it under another name, for example <code>import { prefetch as prefetchStage } from 'next/cache'</code>, so it doesn't collide with the <code>prefetch</code> export.</p>
</blockquote>
</li>
<li><p>Deploy the change. Links to the adopted destination load the App Shell, and the insight keeps surfacing for the destinations you haven't reached.</p>
</li>
<li><p>Repeat until every destination in scope is adopted, then <a href="#/docs/app/guides/adopting-partial-prefetching#enable-partial-prefetching">enable the flag</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Enabling the flag also starts <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">upgrading App Shells for unlisted params</a>, which the per-route exports don't do. On routes with <code>generateStaticParams</code>, the first visit to each URL it didn't return triggers a background render and an ISR cache write.</p>
</blockquote>
</li>
</ol>
<p>The per-route <code>prefetch = 'partial'</code> exports are now redundant. Remove them in one pass with the <a href="#/docs/app/guides/upgrading/codemods#remove-partial-prefetch"><code>remove-partial-prefetch</code></a> codemod, which strips <code>export const prefetch = 'partial'</code> from every <code>page</code> and <code>layout</code>:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary remove-partial-prefetch ./app</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Pass <code>./src/app</code> in a <code>src/</code> project. A wrong path reports <code>0 ok</code> instead of failing, so check the file count.</p>
</blockquote>
<p>The codemod removes only the <code>'partial'</code> value and leaves other values such as <code>prefetch = 'force-disabled'</code> in place.</p>
<h2 id="move-url-data-behind-suspense">Move URL data behind Suspense</h2>
<p>With the flag enabled, Next.js validates each App Shell as you navigate in development. The App Shell is shared across every link to a route, so it can't contain data that belongs to a single URL. Reading <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code></a> or <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> outside a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary ties the shell to the link's URL and surfaces the <a href="https://nextjs.org/docs/messages/instant-shell-url-data">URL data outside of Suspense</a> insight, naming the route and pointing at its fixes:</p>
<p>Stream: <a href="https://nextjs.org/docs/messages/instant-shell-url-data#wrap-in-or-move-into-suspense">Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;Details params={params} /&gt;
&lt;/Suspense&gt;</code></pre>
<p>Block: <a href="https://nextjs.org/docs/messages/instant-shell-url-data#allow-blocking-route">Allow blocking route</a></p>
<pre data-lang=""><code>// page.tsx or layout.tsx
export const instant = false</code></pre>
<p>The insight never blocks the build, so this pass can happen any time after the flag is on. Load every route in <code>next dev</code> to check for it.</p>
<p>The fix is to keep the URL-independent parts of the route outside the boundary and move the <code>params</code> or <code>searchParams</code> read into a child wrapped in <code>&lt;Suspense&gt;</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// Before - awaiting params at the top ties the App Shell to one URL
export default async function Page({ params }: PageProps&lt;'/products/[slug]'&gt;) {
  const { slug } = await params
  const product = await getProduct(slug)
  return (
    &lt;ProductLayout&gt;
      &lt;Details product={product} /&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// After - pass the promise down without awaiting it
import { Suspense } from 'react'
import { ProductDetails } from './product-details'

export default function Page({ params }: PageProps&lt;'/products/[slug]'&gt;) {
  return (
    &lt;ProductLayout&gt;
      &lt;Suspense fallback={&lt;DetailsSkeleton /&gt;}&gt;
        &lt;ProductDetails params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[slug]/page.js"'><code>// Before - awaiting params at the top ties the App Shell to one URL
export default async function Page({ params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return (
    &lt;ProductLayout&gt;
      &lt;Details product={product} /&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/products/[slug]/page.js"'><code>// After - pass the promise down without awaiting it
import { Suspense } from 'react'
import { ProductDetails } from './product-details'

export default function Page({ params }) {
  return (
    &lt;ProductLayout&gt;
      &lt;Suspense fallback={&lt;DetailsSkeleton /&gt;}&gt;
        &lt;ProductDetails params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/ProductLayout&gt;
  )
}</code></pre>
<p>The child awaits the promise inside the boundary:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[slug]/product-details.tsx"'><code>export async function ProductDetails({
  params,
}: Pick&lt;PageProps&lt;'/products/[slug]'&gt;, 'params'&gt;) {
  const { slug } = await params
  const product = await getProduct(slug)
  return &lt;Details product={product} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[slug]/product-details.js"'><code>export async function ProductDetails({ params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return &lt;Details product={product} /&gt;
}</code></pre>
<p>Everything outside the boundary stays in the shared App Shell, and only the URL-specific region renders per navigation. Load or navigate to the route again to confirm the insight is gone and the page still paints meaningful UI.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A <code>params</code> or <code>searchParams</code> read inside <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> surfaces as <a href="https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime">URL data in <code>generateMetadata()</code></a> instead.</p>
</blockquote>
<h2 id="prefetching-url-data">Prefetching URL data</h2>
<p>Content that depends on <a href="#/docs/app/glossary#url-data">URL data</a> (<code>params</code>, <code>searchParams</code>) can't be included in the shared App Shell, so it streams in after navigation. <a href="#/docs/app/guides/optimizing-prefetching">Per-link prefetching</a> resolves it ahead of the click for links with <code>prefetch={true}</code>, at the cost of a server invocation per prefetchable link. To make the content resolvable at prefetch time, cache it behind the read with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>. For a search page that reads <code>searchParams</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/search/page.tsx"'><code>// Before - the results stream in after navigation
import { Suspense } from 'react'

async function getResults(query: string) {
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({
  searchParams,
}: Pick&lt;PageProps&lt;'/search'&gt;, 'searchParams'&gt;) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }: PageProps&lt;'/search'&gt;) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/search/page.tsx"'><code>// After - the results are cached and prefetched behind the resolved searchParams
import { Suspense } from 'react'

async function getResults(query: string) {
  'use cache'
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({
  searchParams,
}: Pick&lt;PageProps&lt;'/search'&gt;, 'searchParams'&gt;) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }: PageProps&lt;'/search'&gt;) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/search/page.js"'><code>// Before - the results stream in after navigation
import { Suspense } from 'react'

async function getResults(query) {
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({ searchParams }) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/search/page.js"'><code>// After - the results are cached and prefetched behind the resolved searchParams
import { Suspense } from 'react'

async function getResults(query) {
  'use cache'
  const res = await fetch(\`https://api.example.com/search?q=\${query}\`)
  return res.json()
}

async function Results({ searchParams }) {
  const { q } = await searchParams
  return &lt;ResultList results={await getResults(q)} /&gt;
}

export default function Page({ searchParams }) {
  return (
    &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
      &lt;Results searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>The <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching guide</a> covers when the cost pays off and the caching patterns behind runtime reads.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about prefetching and instant navigations.</p>
<ul>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a>: Configure the default link prefetch behavior to fetch only the static parts of each route.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch config</a>: Configure how a route segment is prefetched during client navigation.</li>
</ul>
`
})
