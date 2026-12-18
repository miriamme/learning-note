registerDocument("/docs/app/api-reference/file-conventions/parallel-routes", {
  ko: `<p>병렬 경로는 동시에 또는 조건으로 동일한 레이아웃 내에서 하나 이상의 페이지를 렌더링 할 수 있습니다. 그들은 대시보드와 같은 애플리케이션의 매우 역동적 인 섹션에 유용합니다. 소셜 사이트에 피드.</p>
<p>예를 들어 대시보드를 고려하면 평행한 경로가 <code>team</code> 및 <code>analytics</code> 페이지를 동시에 렌더링할 수 있습니다.</p>
<p><img alt="Parallel Routes Diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes.png"/></p>
<h2 id="convention">협약</h2>
<h3 id="slots">Slots</h3>
<p>평행한 경로은 슬롯을 사용하여 생성됩니다. 슬롯은 <code>@folder</code> 컨벤션과 정의됩니다. 예를 들어, 다음 파일 구조는 두 개의 슬롯을 정의합니다. <code>@analytics</code> 및 <code>@team</code> :</p>
<p><img alt="Parallel Routes File-system Structure" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-file-system.png"/></p>
<p>슬롯은 공유 부모 레이아웃에 대한 예로 전달됩니다. 위의 예에서 <code>app/layout.js</code>의 컴포넌트는 이제 <code>@analytics</code> 및 <code>@team</code> 슬롯 props를 수락하고 <code>children</code> prop과 함께 병렬로 렌더링 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function Layout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode
  analytics: React.ReactNode
  team: React.ReactNode
}) {
  return (
    &lt;&gt;
      {children}
      {team}
      {analytics}
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function Layout({ children, team, analytics }) {
  return (
    &lt;&gt;
      {children}
      {team}
      {analytics}
    &lt;/&gt;
  )
}</code></pre>
<p>그러나 슬롯은 세그먼트를 경로를 경로를 경로를 갖지 않으며 URL 구조에 영향을 미치지 않습니다. 예를 들어, <code>/@analytics/views</code>의 경우, <code>@analytics</code>가 슬롯이기 때문에 URL이 <code>/views</code>가 될 것입니다. 슬롯은 일반 페이지 컴포넌트와 결합하여 경로 세그먼트와 관련된 최종 페이지를 형성합니다. 이 때문에 동일한 경로 세그먼트 수준에서 분리된 사전 렌더링 및 동적 렌더링 슬롯을 가질 수 없습니다. 1개의 구멍이 동적인 경우에, 그 수준에 모든 구멍은 동적인이어야 합니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a> <a href="#/docs/app/glossary#prerendering">↗ prerendered</a> <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamically rendered</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>children</code> prop은 폴더에 매핑 할 필요가 없다는 implicit 슬롯입니다. 이것은 <code>app/page.js</code>가 <code>app/@children/page.js</code>과 동일합니다.</li>
</ul>
</blockquote>
<h3 id="defaultjs"><code>default.js</code></h3>
<p>초기 로드 또는 풀 페이지 리로드 중에 일치하지 않는 슬롯에 대한 낙하로 렌더링 할 <code>default.js</code> 파일을 정의 할 수 있습니다.</p>
<p>다음 폴더 구조를 고려하십시오. <code>@team</code> 슬롯에는 <code>/settings</code> 페이지가 있지만 <code>@analytics</code>는 아닙니다.</p>
<p><img alt="Parallel Routes unmatched routes" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-unmatched-routes.png"/></p>
<p><code>/settings</code>에 탐색 할 때 <code>@team</code> 슬롯은 <code>@analytics</code> 슬롯의 현재 활성 페이지를 유지하면서 <code>/settings</code> 페이지를 렌더링합니다.</p>
<p>새로 고침시 Next.js는 <code>@analytics</code>의 <code>default.js</code>을 렌더링합니다. 이름이 슬롯 (<code>@team</code>, <code>@analytics</code> 등)이 일치 할 수 있으며 <code>default.js</code> 파일을 필요로하며 빌드가 누락되면 실패합니다. 일치하지 않은 이름 슬롯의 <code>404</code>를 돌려 <a href="#/docs/app/api-reference/functions/not-found">notFound()</a>를 호출하는 <code>default.js</code>을 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@analytics/default.tsx"'><code>import { notFound } from 'next/navigation'

export default function Default() {
  notFound()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@analytics/default.js"'><code>import { notFound } from 'next/navigation'

export default function Default() {
  notFound()
}</code></pre>
<p>또한 <code>children</code>이 임의 슬롯이기 때문에 <code>default.js</code> 파일을 만들 필요가 있습니다. <code>children</code>의 낙하를 렌더링 할 때 Next.js는 부모 페이지의 활성 상태를 복구 할 수 없습니다. 슬롯과 달리 <code>children</code>의 누락 된 <code>default.js</code>는 빌드가 실패하지 않습니다. 대신 <code>404</code>는 경로에 렌더링됩니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>빌드는 캐치 모든 세그먼트 내부에있는 이름 슬롯에 <code>default.js</code>을 요구하지 않습니다, 또는 그의 부모 세그먼트는 아이 경로가 없습니다. 그런 슬롯이 일치하지 않는 경우 <code>default.js</code>이 없습니다, <code>404</code>는 렌더링됩니다.</li>
</ul>
</blockquote>
<h2 id="behavior">동작 방식</h2>
<p>기본적으로 Next.js는 각 슬롯의 Active state (또는 subpage)의 트랙을 유지합니다. 그러나 슬롯 내에서 렌더링 된 콘텐츠는 탐색 유형에 따라 다릅니다.</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">Soft Navigation</a>: 클라이언트 측 항법 도중, Next.js는 구멍 내의 부분적인 연출을 실행하고, 다른 구멍의 활동적인 subpages를 유지하고, 비록 그들이 현재 URL 일치하지 않는 경우에. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ partial render</a></li>
<li>Hard Navigation: 전체 페이지로드 후 (browser 새로 고침), Next.js는 현재 URL과 일치하지 않는 슬롯의 활성 상태를 결정할 수 없습니다. 대신 un matching slots에 <a href="#/docs/app/api-reference/file-conventions/parallel-routes#defaultjs">default.js</a> 파일을 렌더링합니다. 일치할 수 있는 Named 슬롯은 <code>default.js</code>를 정의해야 하며, 임의 <code>children</code> 슬롯은 <code>default.js</code>가 존재하지 않는 경우 <code>404</code>을 렌더링합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>default.js</code>을 선택하여 슬롯을 사용하는 것은 실수로 의도되지 않은 페이지의 평행한 경로 렌더링을 보장하는 데 도움이됩니다. <code>default.js</code>의 <code>notFound()</code>를 사용하여 일치하지 않는 경로에 <code>404</code>를 렌더링하거나 <code>null</code>를 돌려 아무것도 렌더링합니다.</li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="with-useselectedlayoutsegments"><code>useSelectedLayoutSegment(s)</code>로</h3>
<p><a href="#/docs/app/api-reference/functions/use-selected-layout-segment">useSelectedLayoutSegment</a>과 <a href="#/docs/app/api-reference/functions/use-selected-layout-segments">useSelectedLayoutSegments</a> 모두 <code>parallelRouteKey</code> 매개 변수를 허용하여 슬롯 내에서 활성 경로 세그먼트를 읽을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function Layout({ auth }: { auth: React.ReactNode }) {
  const loginSegment = useSelectedLayoutSegment('auth')
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function Layout({ auth }) {
  const loginSegment = useSelectedLayoutSegment('auth')
  // ...
}</code></pre>
<p>사용자가 <code>app/@auth/login</code> (또는 <code>/login</code> URL 바)로 탐색하면 <code>loginSegment</code>는 문자열 <code>"login"</code>과 동일합니다.</p>
<h3 id="conditional-routes">조건부 경로</h3>
<p>사용자 역할과 같은 특정 조건을 기반으로하는 평행한 경로를 사용할 수 있습니다. 예를 들어 <code>/admin</code> 또는 <code>/user</code> 역할에 대한 다른 대시보드 페이지를 렌더링하려면:</p>
<p><img alt="Conditional routes diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/conditional-routes-ui.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { checkUserRole } from '@/lib/auth'

export default function Layout({
  user,
  admin,
}: {
  user: React.ReactNode
  admin: React.ReactNode
}) {
  const role = checkUserRole()
  return role === 'admin' ? admin : user
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { checkUserRole } from '@/lib/auth'

export default function Layout({ user, admin }) {
  const role = checkUserRole()
  return role === 'admin' ? admin : user
}</code></pre>
<p>두 슬롯은 서버에서 렌더링, 어느 한 레이아웃 반환에 관계없이. 조건은 사용자가 볼 수 있는 것을 결정합니다. 어떤 실행이 아닙니다. <code>@admin/page.js</code>은 모든 사용자를 위해 데이터 fetches를 실행하고 출력은 브라우저에 전송된 응답에 포함되어 있습니다. 각 슬롯의 페이지 또는 데이터 액세스 레이어에서 인증: <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">↗ Data Access Layer</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/@admin/page.tsx"'><code>import { getAdminStats } from '@/lib/dal'

export default async function AdminPage() {
  const stats = await getAdminStats()
  return &lt;Stats stats={stats} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/@admin/page.js"'><code>import { getAdminStats } from '@/lib/dal'

export default async function AdminPage() {
  const stats = await getAdminStats()
  return &lt;Stats stats={stats} /&gt;
}</code></pre>
<h3 id="tab-groups">Tab 그룹</h3>
<p>슬롯 내부 <code>layout</code>을 추가하여 사용자가 슬롯을 독립적으로 탐색 할 수 있습니다. 이것은 탭을 만드는 데 유용합니다.</p>
<p>예를 들어, <code>@analytics</code> 슬롯에는 두 개의 하위 페이지가 있습니다. <code>/page-views</code> 및 <code>/visitors</code>.</p>
<p><img alt="Analytics slot with two subpages and a layout" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-tab-groups.png"/></p>
<p><code>@analytics</code> 내, <a href="#/docs/app/api-reference/file-conventions/layout">layout</a> 파일을 두 페이지 사이에 탭을 공유합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@analytics/layout.tsx"'><code>import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/page-views"&gt;Page Views&lt;/Link&gt;
        &lt;Link href="/visitors"&gt;Visitors&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@analytics/layout.js"'><code>import Link from 'next/link'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/page-views"&gt;Page Views&lt;/Link&gt;
        &lt;Link href="/visitors"&gt;Visitors&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="modals">Modals에</h3>
<p>평행한 경로은 깊은 연결을 지원하는 modals를 창조하기 위하여 교차하는 경로과 함께 사용될 수 있습니다. 이것은 당신이 모달을 건설할 때 일반적인 문제를 해결하는 것을 허용합니다: <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">↗ 경로 가로채기</a></p>
<ul>
<li>URL을 통해 공유 가능한 modal content 만들기.</li>
<li>페이지가 새로워진 경우, modal을 닫지 않는 상황 보존.</li>
<li>이전 경로로 이동하기보다 뒤쪽 항법에 modal을 닫습니다.</li>
<li>앞으로의 탐색에 대한 modal을 다시 엽니다.</li>
</ul>
<p>다음 UI 패턴을 고려해, 사용자가 클라이언트 측 내비게이션을 사용하여 레이아웃에서 로그인 모드를 열 수 있거나 별도의 <code>/login</code> 페이지를 액세스 할 수 있습니다.</p>
<p><img alt="Parallel Routes Diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-auth-modal.png"/></p>
<p>이 패턴을 구현하려면, <code>/login</code> 경로 만들기로 시작하여 메인 로그인 페이지를 렌더링합니다.</p>
<p><img alt="Parallel Routes Diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-modal-login-page.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/login/page.tsx"'><code>import { Login } from '@/app/ui/login'

export default function Page() {
  return &lt;Login /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/login/page.js"'><code>import { Login } from '@/app/ui/login'

export default function Page() {
  return &lt;Login /&gt;
}</code></pre>
<p>그런 다음 <code>@auth</code> 슬롯 내부는 <a href="#/docs/app/api-reference/file-conventions/default">default.js</a> 파일을 <code>null</code>로 돌려줍니다. 이것은 modal이 활성화되지 않을 때 렌더링되지는 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@auth/default.tsx"'><code>export default function Default() {
  return null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@auth/default.js"'><code>export default function Default() {
  return null
}</code></pre>
<p><code>@auth</code> 슬롯 내부, <code>&lt;Modal&gt;</code> 컴포넌트 및 <code>@auth/(.)login/page.tsx</code> 파일로 children을 가져올 수 있는 <code>/login</code> 경로와 폴더 이름을 <code>/@auth/(.)login/page.tsx</code>로 업데이트합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@auth/(.)login/page.tsx"'><code>import { Modal } from '@/app/ui/modal'
import { Login } from '@/app/ui/login'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Login /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@auth/(.)login/page.js"'><code>import { Modal } from '@/app/ui/modal'
import { Login } from '@/app/ui/login'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Login /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>컨벤션 <code>(.)</code>은 교차로에 사용됩니다. 자세한 내용은 <a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention">Intercepting Routes</a> docs를 참조하십시오.</li>
<li>modal content(<code>&lt;Login&gt;</code>)에서 <code>&lt;Modal&gt;</code> 함수를 분리함으로써 modal, e.g. 양식 내에서 모든 콘텐츠를 보장할 수 있습니다. 자세한 내용은 Client 및 Server 컴포넌트를 Interleaving 참조하십시오. <a href="#/docs/app/guides/forms">↗ forms</a> <a href="#/docs/app/getting-started/server-and-client-components#interleaving-server-and-client-components">↗ Interleaving Client and Server Components</a></li>
</ul>
</blockquote>
<h4 id="opening-the-modal">modal을 열</h4>
<p>이제 Next.js 라우터를 열고 modal을 닫을 수 있습니다. 이 URL은 modal이 열릴 때 올바르게 업데이트되며, 다시 돌아와 앞으로 나타낼 때입니다.</p>
<p>modal을 열고, <code>@auth</code> 슬롯을 부모 레이아웃에 전파하고 <code>children</code> prop과 함께 렌더링합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Link from 'next/link'

export default function Layout({
  auth,
  children,
}: {
  auth: React.ReactNode
  children: React.ReactNode
}) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/login"&gt;Open modal&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{auth}&lt;/div&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Link from 'next/link'

export default function Layout({ auth, children }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/login"&gt;Open modal&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{auth}&lt;/div&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>사용자가 <code>&lt;Link&gt;</code>을 클릭하면 modal은 <code>/login</code> 페이지에 나선 대신 열 것입니다. 그러나 새로 고침 또는 초기 부하에서 <code>/login</code>로 나선하면 사용자를 메인 로그인 페이지로 이동합니다.</p>
<h4 id="closing-the-modal">modal 닫기</h4>
<p><code>router.back()</code> 또는 <code>Link</code> 컴포넌트를 사용하여 modal을 닫을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  return (
    &lt;&gt;
      &lt;button
        onClick={() =&gt; {
          router.back()
        }}
      &gt;
        Close modal
      &lt;/button&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>'use client'

import { useRouter } from 'next/navigation'

export function Modal({ children }) {
  const router = useRouter()

  return (
    &lt;&gt;
      &lt;button
        onClick={() =&gt; {
          router.back()
        }}
      &gt;
        Close modal
      &lt;/button&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><code>Link</code> 컴포넌트를 사용하면 <code>@auth</code> 슬롯을 더 이상 렌더링하지 않은 페이지에서 탐색할 수 있습니다. <code>null</code>를 반환하는 컴포넌트에 평행한 경로가 일치하도록해야 합니다. 예를 들어, 루트 페이지로 돌아가는 경우, <code>@auth/page.tsx</code> 컴포넌트를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>import Link from 'next/link'

export function Modal({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;Link href="/"&gt;Close modal&lt;/Link&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/@auth/page.tsx"'><code>export default function Page() {
  return null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>import Link from 'next/link'

export function Modal({ children }) {
  return (
    &lt;&gt;
      &lt;Link href="/"&gt;Close modal&lt;/Link&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/@auth/page.js"'><code>export default function Page() {
  return null
}</code></pre>
<p>또는 다른 페이지에 탐색하는 경우 (<code>/foo</code>, <code>/foo/bar</code>, 등과 같은), 당신은 catch-all 구멍을 사용할 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@auth/[...catchAll]/page.tsx"'><code>export default function CatchAll() {
  return null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@auth/[...catchAll]/page.js"'><code>export default function CatchAll() {
  return null
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>우리는 우리의 <code>@auth</code> 슬롯의 캐치 모든 경로을 사용하여 병렬 경로가 행동하는 방법 때문에 modal을 닫습니다. 클라이언트 측 항법이 더 이상 슬롯이 눈에 남아있는 경로에, 우리는 <code>null</code>를 반환하는 경로에 슬롯을 일치해야 합니다 modal을 닫습니다.</li>
<li>다른 예는 갤러리에서 사진 모드를 열 수 있으며 전용 <code>/photo/[id]</code> 페이지를 가지고 있거나 사이드 모드로 쇼핑 카트를 열 수 있습니다.</li>
<li>Intercepted 및 Parallel Routes와 modals의 예를 확인하세요. <a href="https://github.com/nextjs/nextgram">↗ View an example</a></li>
</ul>
</blockquote>
<h3 id="loading-and-error-ui">로딩 및 오류 UI</h3>
<p>병렬 경로는 독립적으로 흐를 수 있으며, 각 경로에 대한 독립적 인 오류 및로드 상태를 정의 할 수 있습니다.</p>
<p><img alt="Parallel routes enable custom error and loading states" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-cinematic-universe.png"/></p>
<p>더 많은 정보를 위한 <a href="#/docs/app/api-reference/file-conventions/loading">로딩 UI</a> 및 <a href="#/docs/app/getting-started/error-handling">오류 처리</a> 문서 보기.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/default">default.js</a>: default.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/guides/authentication">인증</a>: Next.js 애플리케이션에서 인증을 구현하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>Parallel Routes allows you to simultaneously or conditionally render one or more pages within the same layout. They are useful for highly dynamic sections of an app, such as dashboards and feeds on social sites.</p>
<p>For example, considering a dashboard, you can use parallel routes to simultaneously render the <code>team</code> and <code>analytics</code> pages:</p>
<p><img alt="Parallel Routes Diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes.png"/></p>
<h2 id="convention">Convention</h2>
<h3 id="slots">Slots</h3>
<p>Parallel routes are created using named <strong>slots</strong>. Slots are defined with the <code>@folder</code> convention. For example, the following file structure defines two slots: <code>@analytics</code> and <code>@team</code>:</p>
<p><img alt="Parallel Routes File-system Structure" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-file-system.png"/></p>
<p>Slots are passed as props to the shared parent layout. For the example above, the component in <code>app/layout.js</code> now accepts the <code>@analytics</code> and <code>@team</code> slots props, and can render them in parallel alongside the <code>children</code> prop:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function Layout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode
  analytics: React.ReactNode
  team: React.ReactNode
}) {
  return (
    &lt;&gt;
      {children}
      {team}
      {analytics}
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function Layout({ children, team, analytics }) {
  return (
    &lt;&gt;
      {children}
      {team}
      {analytics}
    &lt;/&gt;
  )
}</code></pre>
<p>However, slots are <strong>not</strong> route segments and do not affect the URL structure. For example, for <code>/@analytics/views</code>, the URL will be <code>/views</code> since <code>@analytics</code> is a slot. Slots are combined with the regular <a href="#/docs/app/api-reference/file-conventions/page">Page</a> component to form the final page associated with the route segment. Because of this, you cannot have separate <a href="#/docs/app/glossary#prerendering">prerendered</a> and <a href="#/docs/app/glossary#dynamic-rendering">dynamically rendered</a> slots at the same route segment level. If one slot is dynamic, all slots at that level must be dynamic.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>children</code> prop is an implicit slot that does not need to be mapped to a folder. This means <code>app/page.js</code> is equivalent to <code>app/@children/page.js</code>.</li>
</ul>
</blockquote>
<h3 id="defaultjs"><code>default.js</code></h3>
<p>You can define a <code>default.js</code> file to render as a fallback for unmatched slots during the initial load or full-page reload.</p>
<p>Consider the following folder structure. The <code>@team</code> slot has a <code>/settings</code> page, but <code>@analytics</code> does not.</p>
<p><img alt="Parallel Routes unmatched routes" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-unmatched-routes.png"/></p>
<p>When navigating to <code>/settings</code>, the <code>@team</code> slot will render the <code>/settings</code> page while maintaining the currently active page for the <code>@analytics</code> slot.</p>
<p>On refresh, Next.js will render a <code>default.js</code> for <code>@analytics</code>. When a named slot (<code>@team</code>, <code>@analytics</code>, etc.) can be unmatched, it requires a <code>default.js</code> file, and the build fails if one is missing. To return a <code>404</code> for an unmatched named slot, create a <code>default.js</code> that calls <a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@analytics/default.tsx"'><code>import { notFound } from 'next/navigation'

export default function Default() {
  notFound()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@analytics/default.js"'><code>import { notFound } from 'next/navigation'

export default function Default() {
  notFound()
}</code></pre>
<p>Additionally, since <code>children</code> is an implicit slot, you also need to create a <code>default.js</code> file to render a fallback for <code>children</code> when Next.js cannot recover the active state of the parent page. Unlike named slots, a missing <code>default.js</code> for <code>children</code> does not fail the build. Instead, a <code>404</code> is rendered for the route.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The build doesn't require <code>default.js</code> for a named slot that is inside a catch-all segment, or whose parent segment has no child routes. If such a slot is unmatched and has no <code>default.js</code>, a <code>404</code> is rendered.</li>
</ul>
</blockquote>
<h2 id="behavior">Behavior</h2>
<p>By default, Next.js keeps track of the active <em>state</em> (or subpage) for each slot. However, the content rendered within a slot will depend on the type of navigation:</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions"><strong>Soft Navigation</strong></a>: During client-side navigation, Next.js will perform a <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">partial render</a>, changing the subpage within the slot, while maintaining the other slot's active subpages, even if they don't match the current URL.</li>
<li><strong>Hard Navigation</strong>: After a full-page load (browser refresh), Next.js cannot determine the active state for the slots that don't match the current URL. Instead, it will render a <a href="#/docs/app/api-reference/file-conventions/parallel-routes#defaultjs"><code>default.js</code></a> file for the unmatched slots. Named slots that can be unmatched must define a <code>default.js</code>, while the implicit <code>children</code> slot renders a <code>404</code> if <code>default.js</code> doesn't exist.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Requiring <code>default.js</code> for named slots helps ensure that you don't accidentally render a parallel route on a page that it was not intended for. Use <code>notFound()</code> in <code>default.js</code> to render a <code>404</code> for unmatched routes, or return <code>null</code> to render nothing.</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="with-useselectedlayoutsegments">With <code>useSelectedLayoutSegment(s)</code></h3>
<p>Both <a href="#/docs/app/api-reference/functions/use-selected-layout-segment"><code>useSelectedLayoutSegment</code></a> and <a href="#/docs/app/api-reference/functions/use-selected-layout-segments"><code>useSelectedLayoutSegments</code></a> accept a <code>parallelRouteKey</code> parameter, which allows you to read the active route segment within a slot.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function Layout({ auth }: { auth: React.ReactNode }) {
  const loginSegment = useSelectedLayoutSegment('auth')
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function Layout({ auth }) {
  const loginSegment = useSelectedLayoutSegment('auth')
  // ...
}</code></pre>
<p>When a user navigates to <code>app/@auth/login</code> (or <code>/login</code> in the URL bar), <code>loginSegment</code> will be equal to the string <code>"login"</code>.</p>
<h3 id="conditional-routes">Conditional Routes</h3>
<p>You can use Parallel Routes to conditionally render routes based on certain conditions, such as user role. For example, to render a different dashboard page for the <code>/admin</code> or <code>/user</code> roles:</p>
<p><img alt="Conditional routes diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/conditional-routes-ui.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { checkUserRole } from '@/lib/auth'

export default function Layout({
  user,
  admin,
}: {
  user: React.ReactNode
  admin: React.ReactNode
}) {
  const role = checkUserRole()
  return role === 'admin' ? admin : user
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { checkUserRole } from '@/lib/auth'

export default function Layout({ user, admin }) {
  const role = checkUserRole()
  return role === 'admin' ? admin : user
}</code></pre>
<p>Both slots render on the server, regardless of which one the layout returns. The conditional decides what the user sees, not what runs: <code>@admin/page.js</code> executes its data fetches for every user, and its output is included in the response sent to the browser. Authorize inside each slot's page, or in your <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/@admin/page.tsx"'><code>import { getAdminStats } from '@/lib/dal'

export default async function AdminPage() {
  const stats = await getAdminStats()
  return &lt;Stats stats={stats} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/@admin/page.js"'><code>import { getAdminStats } from '@/lib/dal'

export default async function AdminPage() {
  const stats = await getAdminStats()
  return &lt;Stats stats={stats} /&gt;
}</code></pre>
<h3 id="tab-groups">Tab Groups</h3>
<p>You can add a <code>layout</code> inside a slot to allow users to navigate the slot independently. This is useful for creating tabs.</p>
<p>For example, the <code>@analytics</code> slot has two subpages: <code>/page-views</code> and <code>/visitors</code>.</p>
<p><img alt="Analytics slot with two subpages and a layout" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-tab-groups.png"/></p>
<p>Within <code>@analytics</code>, create a <a href="#/docs/app/api-reference/file-conventions/layout"><code>layout</code></a> file to share the tabs between the two pages:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@analytics/layout.tsx"'><code>import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/page-views"&gt;Page Views&lt;/Link&gt;
        &lt;Link href="/visitors"&gt;Visitors&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@analytics/layout.js"'><code>import Link from 'next/link'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/page-views"&gt;Page Views&lt;/Link&gt;
        &lt;Link href="/visitors"&gt;Visitors&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="modals">Modals</h3>
<p>Parallel Routes can be used together with <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">Intercepting Routes</a> to create modals that support deep linking. This allows you to solve common challenges when building modals, such as:</p>
<ul>
<li>Making the modal content <strong>shareable through a URL</strong>.</li>
<li><strong>Preserving context</strong> when the page is refreshed, instead of closing the modal.</li>
<li><strong>Closing the modal on backwards navigation</strong> rather than going to the previous route.</li>
<li><strong>Reopening the modal on forwards navigation</strong>.</li>
</ul>
<p>Consider the following UI pattern, where a user can open a login modal from a layout using client-side navigation, or access a separate <code>/login</code> page:</p>
<p><img alt="Parallel Routes Diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-auth-modal.png"/></p>
<p>To implement this pattern, start by creating a <code>/login</code> route that renders your <strong>main</strong> login page.</p>
<p><img alt="Parallel Routes Diagram" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-modal-login-page.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/login/page.tsx"'><code>import { Login } from '@/app/ui/login'

export default function Page() {
  return &lt;Login /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/login/page.js"'><code>import { Login } from '@/app/ui/login'

export default function Page() {
  return &lt;Login /&gt;
}</code></pre>
<p>Then, inside the <code>@auth</code> slot, add <a href="#/docs/app/api-reference/file-conventions/default"><code>default.js</code></a> file that returns <code>null</code>. This ensures that the modal is not rendered when it's not active.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@auth/default.tsx"'><code>export default function Default() {
  return null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@auth/default.js"'><code>export default function Default() {
  return null
}</code></pre>
<p>Inside your <code>@auth</code> slot, intercept the <code>/login</code> route by importing the <code>&lt;Modal&gt;</code> component and its children into the <code>@auth/(.)login/page.tsx</code> file, and updating the folder name to <code>/@auth/(.)login/page.tsx</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@auth/(.)login/page.tsx"'><code>import { Modal } from '@/app/ui/modal'
import { Login } from '@/app/ui/login'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Login /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@auth/(.)login/page.js"'><code>import { Modal } from '@/app/ui/modal'
import { Login } from '@/app/ui/login'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Login /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The convention <code>(.)</code> is used for intercepting routes. See <a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention">Intercepting Routes</a> docs for more information.</li>
<li>By separating the <code>&lt;Modal&gt;</code> functionality from the modal content (<code>&lt;Login&gt;</code>), you can ensure any content inside the modal, e.g. <a href="#/docs/app/guides/forms">forms</a>, are Server Components. See <a href="#/docs/app/getting-started/server-and-client-components#interleaving-server-and-client-components">Interleaving Client and Server Components</a> for more information.</li>
</ul>
</blockquote>
<h4 id="opening-the-modal">Opening the modal</h4>
<p>Now, you can leverage the Next.js router to open and close the modal. This ensures the URL is correctly updated when the modal is open, and when navigating backwards and forwards.</p>
<p>To open the modal, pass the <code>@auth</code> slot as a prop to the parent layout and render it alongside the <code>children</code> prop.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Link from 'next/link'

export default function Layout({
  auth,
  children,
}: {
  auth: React.ReactNode
  children: React.ReactNode
}) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/login"&gt;Open modal&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{auth}&lt;/div&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Link from 'next/link'

export default function Layout({ auth, children }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/login"&gt;Open modal&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;div&gt;{auth}&lt;/div&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>When the user clicks the <code>&lt;Link&gt;</code>, the modal will open instead of navigating to the <code>/login</code> page. However, on refresh or initial load, navigating to <code>/login</code> will take the user to the main login page.</p>
<h4 id="closing-the-modal">Closing the modal</h4>
<p>You can close the modal by calling <code>router.back()</code> or by using the <code>Link</code> component.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  return (
    &lt;&gt;
      &lt;button
        onClick={() =&gt; {
          router.back()
        }}
      &gt;
        Close modal
      &lt;/button&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>'use client'

import { useRouter } from 'next/navigation'

export function Modal({ children }) {
  const router = useRouter()

  return (
    &lt;&gt;
      &lt;button
        onClick={() =&gt; {
          router.back()
        }}
      &gt;
        Close modal
      &lt;/button&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>When using the <code>Link</code> component to navigate away from a page that shouldn't render the <code>@auth</code> slot anymore, we need to make sure the parallel route matches to a component that returns <code>null</code>. For example, when navigating back to the root page, we create a <code>@auth/page.tsx</code> component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>import Link from 'next/link'

export function Modal({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;Link href="/"&gt;Close modal&lt;/Link&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/@auth/page.tsx"'><code>export default function Page() {
  return null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>import Link from 'next/link'

export function Modal({ children }) {
  return (
    &lt;&gt;
      &lt;Link href="/"&gt;Close modal&lt;/Link&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/@auth/page.js"'><code>export default function Page() {
  return null
}</code></pre>
<p>Or if navigating to any other page (such as <code>/foo</code>, <code>/foo/bar</code>, etc), you can use a catch-all slot:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/@auth/[...catchAll]/page.tsx"'><code>export default function CatchAll() {
  return null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/@auth/[...catchAll]/page.js"'><code>export default function CatchAll() {
  return null
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>We use a catch-all route in our <code>@auth</code> slot to close the modal because of how parallel routes behave. Since client-side navigations to a route that no longer match the slot will remain visible, we need to match the slot to a route that returns <code>null</code> to close the modal.</li>
<li>Other examples could include opening a photo modal in a gallery while also having a dedicated <code>/photo/[id]</code> page, or opening a shopping cart in a side modal.</li>
<li><a href="https://github.com/nextjs/nextgram">View an example</a> of modals with Intercepted and Parallel Routes.</li>
</ul>
</blockquote>
<h3 id="loading-and-error-ui">Loading and Error UI</h3>
<p>Parallel Routes can be streamed independently, allowing you to define independent error and loading states for each route:</p>
<p><img alt="Parallel routes enable custom error and loading states" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/parallel-routes-cinematic-universe.png"/></p>
<p>See the <a href="#/docs/app/api-reference/file-conventions/loading">Loading UI</a> and <a href="#/docs/app/getting-started/error-handling">Error Handling</a> documentation for more information.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/default">default.js</a>: API Reference for the default.js file.</li>
<li><a href="#/docs/app/guides/authentication">Authentication</a>: Learn how to implement authentication in your Next.js application.</li>
</ul>
`
})
