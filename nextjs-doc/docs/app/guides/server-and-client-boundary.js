registerDocument("/docs/app/guides/server-and-client-boundary", {
  ko: `<p>React Server Components (RSC)는 서버와 클라이언트 모듈 그래프 사이의 컴포넌트 트리를 분할합니다. 이 경계는 컴포넌트 코드가 실행되고 그 코드가 브라우저에 배를 결정합니다. RSC는 서버에서만 Server 컴포넌트을 유지하고 대화형 UI를 위한 Client Components를 유지합니다. 단일 트리에 구성, 서버가 RSC 페이로드로 렌더링, UI의 일련 된 설명은 클라이언트 컴포넌트에 참조를 운반. <a href="#/docs/app/glossary#rsc-payload">↗ RSC Payload</a></p>
<p>RSC 이전에 React 컴포넌트는 RSC가 이제 Client Component 모델을 호출하는 것을 따른다. React는 서버에서 HTML에 이러한 컴포넌트를 렌더링할 수 있지만, 같은 코드는 HTML을 물에 넣는 브라우저에 발송될 수 있습니다. Hydration는 초기 HTML 대화형을 만들고 서버와 브라우저에서 일치하는 출력을 생성하는 컴포넌트를 필요로했습니다. 앱은 클라이언트에서 완전히 렌더링 된 것은 빈 쉘을 사용하며 브라우저의 컴포넌트 트리를 마운트 할 수 있습니다. <a href="https://react.dev/reference/react-dom/client/hydrateRoot#hydrating-server-rendered-html">↗ hydrate</a></p>
<pre data-lang="txt"><code>Server Component
├─ Server Component
└─ Client Component
   └─ Client Component</code></pre>
<p>각 컴포넌트의 모듈은 서버 모듈 그래프, 클라이언트 모듈 그래프 또는 둘 다에 속합니다. Next.js는 각 환경에 대해 별도로 그래프를 모두 사용하여 모듈을 컴파일합니다. <a href="#/docs/app/glossary#module-graph">↗ module graph</a></p>
<p>렌더링 중 서버 그래프는 클라이언트 컴포넌트에 대한 참조를 생산하고 그들에게 전달 된 props를 직렬화합니다. 클라이언트 그래프는 서버 그래프를 가져올 수 없습니다. 클라이언트 그래프는 RSC Payload를 통해 참조 및 serialized props를받습니다.</p>
<h2 id="rendering-environments">렌더링 환경</h2>
<p>컴포넌트 이름은 서버와 브라우저 사이에 깨끗한 분할을 제안하지만 렌더링은 두 곳에서 발생합니다. 서버에서 Server Component tree는 RSC Payload를 생성합니다. Next.js는 HTML을 빌드 시간 또는 요청 처리하는 동안 payload 및 Client Components를 사용합니다.</p>
<p>컴포넌트가 실행되는 경우 서버 렌더링을 고려하고 코드가 브라우저에서 실행되는지 여부를 고려하십시오.</p>
<table>
<thead>
<tr>
<th></th>
<th>서버에</th>
<th>브라우저에서</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Server Component</strong></td>
<td>예</td>
<td>이름 *</td>
</tr>
<tr>
<td><strong>Client Component</strong></td>
<td>예</td>
<td>예</td>
</tr>
</tbody></table>
<p>"Client"라는 단어는 클라이언트 컴포넌트가 브라우저에서 실행되는 것을 나타내며 서버 렌더링과 함께 합니다.</p>
<p>직접 방문시, 다음 Client Component는 서버에서 렌더링하고 하이드레이션 중에 브라우저에서 다시 렌더링합니다. 로그는 터미널과 브라우저 콘솔에 나타납니다. 클라이언트 측 내비게이션에서 서버는 RSC Payload를 보내고, 서버 렌더링 HTML 없이 브라우저에서 컴포넌트 렌더링을 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/hello.tsx"'><code>'use client'

export default function Hello() {
  console.log('Hello rendered') // on a direct visit: server, then browser
  return &lt;p&gt;Hello&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/hello.js"'><code>'use client'

export default function Hello() {
  console.log('Hello rendered') // on a direct visit: server, then browser
  return &lt;p&gt;Hello&lt;/p&gt;
}</code></pre>
<p>서버의 클라이언트 컴포넌트를 렌더링하는 것은 HTML을 생산하지만 컴포넌트는 클라이언트 컴포넌트 남아있다.</p>
<p>HTML에 클라이언트 컴포넌트를 렌더링 RSC. 경로에 따라 Next.js는 HTML을 생성하거나 재생할 수 있습니다.</p>
<ul>
<li>정적 사이트 생성 (SSG)을 가진 빌드 시간. <a href="#/docs/app/glossary#prerendering">↗ 정적 사이트 생성(SSG)</a></li>
<li>Incremental Static Regeneration(ISR)를 빌드한 후 <a href="#/docs/app/glossary#incremental-static-regeneration-isr">↗ Incremental Static Regeneration (ISR)</a></li>
<li>서버 측 렌더링 (SSR)을 가진 각 요청을 위해.</li>
</ul>
<p>RSC는 서버에서 Server 컴포넌트를 유지하고 코드 대신 RSC Payload를 방출하는 별도의 프로세스입니다. "Server-rendered"는 HTML을 생산하는 방법을 설명합니다. "Server Component"는 컴포넌트 코드가 실행되는지 여부를 설명합니다. 브라우저에 발송하는지 여부.</p>
<blockquote>
<p>Server 컴포넌트와 SEO</p>
<p>HTML만 읽는 크롤러는 첫 번째 응답을 보고 JavaScript의 아무도를 실행합니다. 서버와 클라이언트 컴포넌트는 HTML을 그 응답에 기여합니다.</p>
<p>SEO는 서버 렌더링이 콘텐츠에 도달 여부에 따라 달라집니다. 사용자 상호 작용 또는 이벤트가 JavaScript를 실행하지 않는 크롤러에 HTML에 나타나지 않는 콘텐츠.</p>
</blockquote>
<p>컴포넌트가 렌더링될 때, 요청, statically 또는 동적으로 빌드할 때에 대한 세부 사항에 대한 렌더링 철학을 참조하십시오. <a href="#/docs/app/guides/rendering-philosophy">↗ Rendering Philosophy</a></p>
<h2 id="how-data-enters-the-tree">데이터가 나무에 들어가는 방법</h2>
<p>RSC 이전에 Next.js 애플리케이션은 일반적으로 <code>getStaticProps</code> 또는 <code>getServerSideProps</code>와 같은 기능을 가진 서버 데이터를 수집 한 다음 프로퍼로서 컴포넌트 트리에 전달했습니다. Data fetching은 트리 렌더링 전에 일어났습니다. 나무는 렌더링 중에 fetching 대신 데이터를 받았습니다.</p>
<pre data-lang="txt"><code>Data
  ↓
Loader or API
  ↓
Props
  ↓
Component tree</code></pre>
<p>서버 컴포넌트가 서버에서만 실행되므로 데이터베이스, 파일 시스템, 내부 서비스 또는 비밀과 같은 리소스에 액세스 할 수 있습니다. 이 컴포넌트는 API 경로가 없는 자체 렌더링 중에 이러한 리소스를 읽습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { PostList } from '@/app/ui/post-list'
import { getPosts } from '@/lib/data'

export default async function Page() {
  const posts = await getPosts() // runs on the server, during render
  return &lt;PostList posts={posts} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { PostList } from '@/app/ui/post-list'
import { getPosts } from '@/lib/data'

export default async function Page() {
  const posts = await getPosts() // runs on the server, during render
  return &lt;PostList posts={posts} /&gt;
}</code></pre>
<p>RSC로, 서버 컴포넌트는 렌더링하는 동안 데이터를 fetch 할 수 있습니다. 별도의 데이터로드 단계는 컴포넌트 트리에 초기 props를 전달하는 데 필요하지 않습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Server Component가 비밀과 서버 전용 데이터를 직접 읽을 수 있기 때문에 클라이언트 컴포넌트에 전달하는 것에 대해 설명합니다.</p>
<p>Props는 일관되고 브라우저에 보내집니다. <a href="#/docs/app/guides/data-security#passing-data-from-server-to-client">Data Security</a>를 참조하십시오.</p>
</blockquote>
<p>Server Components는 UI를 반환하기 전에 모든 데이터를 기다리는 것은 없습니다. 클라이언트 컴포넌트로 서버-그림 데이터를 스트리밍하려면 Server Component의 요청을 시작하고, 프로로 푸딩 약속을 전달하십시오.</p>
<p>클라이언트 컴포넌트는 <a href="https://react.dev/reference/react/use#streaming-data-from-server-to-client">use</a>을 가진 자원으로 약속을 읽습니다. 약속이 끝나는 동안, 가장 가까운 <a href="#/docs/app/glossary#suspense-boundary">Suspense</a> 경계는 그것의 fallback를 보여줍니다. 약속이 해결될 때 클라이언트 컴포넌트는 렌더링합니다.</p>
<p>요청이 클라이언트가 실행되기 전에 시작되기 때문에 클라이언트 컴포넌트는 마운트 후 동일한 데이터를 읽을 필요가 없습니다. 요청된 데이터가 클라이언트 전용 상태 또는 사용자 상호 작용에 따라 브라우저에서 fetch를 시작할 필요가 있습니다.</p>
<p>Identical <code>fetch</code> 요청은 서버 렌더링 중에 수정됩니다. Cache 컴포넌트로, 당신은 데이터 기능 또는 컴포넌트를 캐시하고 페이지의 나머지 부분의 독립적으로 입력 할 수 있습니다. 구현 패턴을 위해 <a href="#/docs/app/getting-started/fetching-data">Fetching Data</a>를 참조하십시오. <a href="#/docs/app/api-reference/functions/fetch#memoization">↗ memoized during a server render</a> <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<h2 id="state-and-interactivity">국가 및 상호 작용</h2>
<p>서버 컴포넌트의 코드는 브라우저에 결코 도달하지 않습니다. 컴포넌트는 다음을 렌더링 할 수 있습니다..js는 탐색, 새로 고침 또는 재발효 후 경로와 같은 경로 렌더링.</p>
<p>클라이언트 컴포넌트의 코드는 브라우저에 도달합니다. React는 초기 부하의 컴포넌트를 하이드레이션하고 클라이언트 측 업데이트는 브라우저에서 렌더링 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>초기 부하에서 RSC Payload는 HTML을 통해 발송됩니다.</p>
<p>Server Component DOM 노드를 직접 넣을 수 있습니다. React의 컴포넌트 트리와 동기화된 DOM을 넣을 수 있습니다.</p>
<p>Server Component 출력을 업데이트하려면 서버에서 컴포넌트를 다시 렌더링합니다. 브라우저가 새로운 RSC Payload를 수신하면 React는 컴포넌트 트리를 재구성하고 DOM을 업데이트합니다. <a href="#/docs/app/guides/streaming#the-component-payload">스트리밍</a>을 참조하십시오.</p>
</blockquote>
<p><code>useState</code>, <code>useEffect</code> 및 이벤트 핸들러는 브라우저에서 실행되는 코드를 필요로하며 업데이트에 응답합니다. 서버 컴포넌트 코드는 브라우저에 도달하지 않고 이러한 클라이언트 측 API를 사용할 수 없습니다.</p>
<p>내장 브라우저 및 HTML 동작은 클라이언트 컴포넌트 없이 상호 작용을 제공할 수 있습니다. 예를 들어:</p>
<ul>
<li><code>&lt;details&gt;</code> 요소가 열리고 닫습니다.</li>
<li><code>&lt;form&gt;</code>은 <code>action</code> prop에 전달된 <a href="#/docs/app/guides/server-actions">Server Function</a>을 통해 제출할 수 있습니다.</li>
<li><code>&lt;video controls&gt;</code> 요소 놀이 및 패러다임을.</li>
</ul>
<p>행동이 필요한 경우 클라이언트 컴포넌트를 사용하여 제어 입력, 라이브 필터 또는 드래그 핸들과 같은 시간 이상 변경 브라우저 상태를 필요로합니다. 브라우저가 필요한 모든 동작을 제공할 때 버튼이나 양식은 클라이언트 컴포넌트를 필요로 하지 않습니다.</p>
<p>각 환경에서 어떤 의미가 있는 실제 목록은 Server 및 Client Components를 사용할 때 볼 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components#when-to-use-server-and-client-components">↗ When to use Server and Client Components</a></p>
<h2 id="crossing-the-boundary">경계를 교차</h2>
<p>클라이언트 입력점을 지정하면 <a href="#/docs/app/api-reference/directives/use-client">'use client'</a> 지시어를 파일 상단에 추가하여 모듈을 지정합니다. 이 지시어는 모듈 그래프에 경계를 그릴 것이며, 두 가지 규칙은 다음과 같이 결정합니다.</p>
<ul>
<li>코드는 가져오기을 통해 교차합니다. 클라이언트 컴포넌트 가져 오기가 클라이언트 번들로 끌어 들입니다. <a href="#/docs/app/glossary#client-bundles">↗ client bundle</a></li>
<li>데이터는 prop을 통해 교차하고, <a href="#/docs/app/getting-started/server-and-client-components#passing-data-from-server-to-client-components">serializable</a>이어야 합니다, 그래서 event handlers 같이 기능은 교차할 수 없습니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>Server Component에서 Client Component throws로 prop으로 함수를 전달합니다. <code>onClick</code>과 같은 이벤트 핸들러는 교차할 수 없습니다. <code>'use server'</code>가 참조된 <a href="#/docs/app/guides/server-actions">Server Function</a>이 표시됩니다.</p>
<p>서버 기능은 유형에 의해 일반 함수에서 구별되지 않습니다. TypeScript 플러그인은 <code>action</code> 또는 <code>Action</code>에서 끝나는 함수로 클라이언트 컴포넌트 프로를 입력할 수 있습니다. 플러그인 플래그는 다른 기능 프로퍼스를 나타냅니다.</p>
</blockquote>
<p>렌더링 된 React 엘리먼트는 직렬화 된 데이터이기 때문에 경계를 교차 할 수 있습니다. <code>children</code>로 렌더링 된 출력을 전달하면 Server Component의 코드를 클라이언트 그래프로 가져 오기 없이 클라이언트 컴포넌트 안에 Server Component 둥지를 배치합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Cart } from '@/app/ui/cart'
import { Modal } from '@/app/ui/modal'

// Page and Cart are Server Components. Modal is a Client Component
export default function Page() {
  return (
    &lt;Modal title={&lt;div&gt;Your cart&lt;/div&gt;}&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Cart } from '@/app/ui/cart'
import { Modal } from '@/app/ui/modal'

// Page and Cart are Server Components. Modal is a Client Component
export default function Page() {
  return (
    &lt;Modal title={&lt;div&gt;Your cart&lt;/div&gt;}&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p><code>children</code> prop은 다른 모든 prop과 같은 행동한다. <code>Modal</code>는 직렬화 된 React 엘리먼트로 <code>title</code> 및 <code>children</code>을 수신하고, 구현에 의해 정의된 위치에 렌더링한다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>'use client'

import { useState, type ReactNode } from 'react'

export function Modal({
  title,
  children,
}: {
  title: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    &lt;div role="dialog"&gt;
      &lt;header&gt;
        {title}
        &lt;button onClick={() =&gt; setOpen(false)}&gt;Close&lt;/button&gt;
      &lt;/header&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>'use client'

import { useState } from 'react'

export function Modal({ title, children }) {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    &lt;div role="dialog"&gt;
      &lt;header&gt;
        {title}
        &lt;button onClick={() =&gt; setOpen(false)}&gt;Close&lt;/button&gt;
      &lt;/header&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>여기서 <code>Cart</code>은 서버에서 실행되며 <code>Modal</code>는 출력을 볼 수 있으며 코드가 절대 없습니다.</p>
<p>소유자와 부모</p>
<p>이 예에서 <code>Page</code>은 두 개의 역할 React가 분리되도록합니다.</p>
<ul>
<li>소유자는 소스가 아이에 대한 JSX를 포함 한 컴포넌트입니다. <code>Page</code>은 <code>Modal</code> 및 <code>Cart</code>를 소유합니다.</li>
<li>부모는 직접 렌더링 된 트리에 아이를 포함. <code>Modal</code>은 <code>Cart</code>의 부모입니다.</li>
</ul>
<p><code>Cart</code>의 소유자는 서버 컴포넌트이므로 <code>Cart</code>은 서버에서 렌더링합니다. <code>Modal</code>는 부모만, <code>Modal</code>는 <code>Cart</code>의 출력을 받지만 코드가 실행되지 않습니다. 이 분리는 클라이언트 컴포넌트가 서버 컴포넌트를 결코 가져오기하지 못하게 표시 할 수 있습니다.</p>
<p>경계의 복합 컴포넌트</p>
<p>화합물 성분은 <code>Menu.Item</code> 또는 <code>Tabs.Panel</code>와 같은 정체되는 재산으로 subcomponents를 드러낼 수 있습니다. 이 본은 모든 조각이 서버 성분 또는 모든 조각이 클라이언트 성분인 경우에 1개의 도표 안에 작동합니다.</p>
<p>정적 회원이 경계를 횡단할 때 패턴이 끊습니다. 클라이언트 컴포넌트를 가져올 서버 컴포넌트는 함수 대신 클라이언트 참조를받습니다. 결과적으로 <code>Menu.Item</code>은 <code>undefined</code>이고 React는 "Element type이 무효"를 던졌습니다.</p>
<p>다른 클라이언트 컴포넌트에서 화합물 클라이언트 컴포넌트를 사용합니다. 서버 컴포넌트에서 조각을 사용하려면 정적 속성 대신 내보내기으로 노출하십시오.</p>
<p>클라이언트 서브 트리에 <code>'use client'</code>만 필요하며, 내부의 모든 파일에 없습니다. 해당 항목에서 가져온 모든 모듈은 클라이언트 모듈 그래프의 일부가됩니다.</p>
<p>공유 컴포넌트를 변경하려면 클라이언트 컴포넌트 래퍼를 만들고 래퍼에 지시어를 배치한다. wrapper는 공유 모듈을 변경하고 애플리케이션 코드에 바인딩을 더 가까이 넣어. <code>useState</code> 또는 <code>useEffect</code>를 호출하는 모든 공유 컴포넌트에 대한 지시어를 추가하지 않습니다.</p>
<p>클라이언트 코드가 경계없이 서버 그래프를 입력하면 컴파일러가 지시를 필요로하는지 확인합니다.</p>
<p>더 많은 패턴을 위해 Interleaving Server 및 Client Components를 참조하십시오. <a href="#/docs/app/getting-started/server-and-client-components#interleaving-server-and-client-components">↗ Server 및 Client 구성을 간소화</a></p>
<p>Next.js에서 사용하는 다른 지시어는 지시어를 참조한다. <a href="#/docs/app/api-reference/directives">↗ directives</a></p>
<h2 id="next-steps">다음 단계</h2>
<p>이 모델을 적용하는 방법을 알아두면 경계가 정의됩니다.</p>
<ul>
<li><a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트와 클라이언트 컴포넌트</a> — 앱의 각 부분을 서버 또는 클라이언트에서 렌더링합니다.</li>
<li>클라이언트를 사용한다: 클라이언트 지시어를 사용하여 클라이언트에 컴포넌트를 렌더링하는 방법을 알아봅시다. <a href="#/docs/app/api-reference/directives/use-client">↗ 고객 지원</a></li>
<li><a href="#/docs/app/getting-started/fetching-data">데이터 가져오기</a> — 데이터를 가져오고 해당 데이터에 의존하는 콘텐츠를 스트리밍합니다.</li>
<li>렌더링 철학 : Next.js가 컴포넌트 수준에서 스펙트럼으로 정적 및 동적 렌더링을 어떻게 대우하고,이 배포를 의미하는지 알아보십시오. <a href="#/docs/app/guides/rendering-philosophy">↗ Rendering Philosophy</a></li>
</ul>
`,
  en: `<p>React Server Components (RSC) split a component tree between server and client module graphs. This boundary determines where component code runs and whether that code ships to the browser. RSC keeps Server Components exclusively on the server and retains Client Components for interactive UI. Both compose in a single tree, which the server renders into the <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>, a serialized description of the UI that carries references to the Client Components inside it.</p>
<p>Before RSC, React components followed what RSC now calls the Client Component model. React could render these components to HTML on the server, but the same code also shipped to the browser to <a href="https://react.dev/reference/react-dom/client/hydrateRoot#hydrating-server-rendered-html">hydrate</a> that HTML. Hydration made the initial HTML interactive and required the component to produce matching output on the server and in the browser. Apps rendered entirely on the client could instead begin with an empty shell and mount the component tree in the browser.</p>
<pre data-lang="txt"><code>Server Component
├─ Server Component
└─ Client Component
   └─ Client Component</code></pre>
<p>Each component's module belongs to the server <a href="#/docs/app/glossary#module-graph">module graph</a>, the client module graph, or both. Next.js compiles a module used by both graphs separately for each environment.</p>
<p>During rendering, the server graph produces references to Client Components and serializes the props passed to them. The client graph does not import the server graph. The client graph receives the references and serialized props through the RSC Payload.</p>
<h2 id="rendering-environments">Rendering environments</h2>
<p>The component names suggest a clean split between server and browser, but rendering happens in both places. On the server, the Server Component tree produces the RSC Payload. Next.js uses the payload and Client Components to render HTML at build time or while handling a request.</p>
<p>When deciding where a component runs, consider both its server render and whether its code runs in the browser:</p>
<table>
<thead>
<tr>
<th></th>
<th>On the server</th>
<th>In the browser</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Server Component</strong></td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td><strong>Client Component</strong></td>
<td>Yes</td>
<td>Yes</td>
</tr>
</tbody></table>
<p>The word "Client" indicates that a Client Component also runs in the browser, alongside its server render.</p>
<p>On a direct visit, the following Client Component renders on the server and again in the browser during hydration. Its log appears in the terminal and the browser console. On a client-side navigation, the server sends the RSC Payload, and the component renders in the browser without server-rendered HTML.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/hello.tsx"'><code>'use client'

export default function Hello() {
  console.log('Hello rendered') // on a direct visit: server, then browser
  return &lt;p&gt;Hello&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/hello.js"'><code>'use client'

export default function Hello() {
  console.log('Hello rendered') // on a direct visit: server, then browser
  return &lt;p&gt;Hello&lt;/p&gt;
}</code></pre>
<p>Rendering a Client Component on the server produces HTML, but the component remains a Client Component.</p>
<p>Rendering Client Components to HTML predates RSC. Depending on the route, Next.js can generate or regenerate HTML:</p>
<ul>
<li>At build time with <a href="#/docs/app/glossary#prerendering">Static Site Generation (SSG)</a>.</li>
<li>After the build with <a href="#/docs/app/glossary#incremental-static-regeneration-isr">Incremental Static Regeneration (ISR)</a>.</li>
<li>For each request with server-side rendering (SSR).</li>
</ul>
<p>RSC is a separate process that keeps Server Component code on the server and emits the RSC Payload instead of shipping that code. "Server-rendered" describes how Next.js produced the HTML. "Server Component" describes where the component code runs and whether that code ships to the browser.</p>
<blockquote>
<p><strong>Server Components and SEO</strong></p>
<p>A crawler that reads only HTML sees the first response and runs none of your JavaScript. Both Server and Client Components contribute HTML to that response.</p>
<p>SEO depends on whether the server render reaches the content. Content gated behind user interaction or an event does not appear in the HTML available to a crawler that does not run JavaScript.</p>
</blockquote>
<p>See <a href="#/docs/app/guides/rendering-philosophy">Rendering Philosophy</a> for details about when a component renders, whether at build time or per request, statically or dynamically.</p>
<h2 id="how-data-enters-the-tree">How data enters the tree</h2>
<p>Before RSC, Next.js applications typically gathered server data with functions such as <code>getStaticProps</code> or <code>getServerSideProps</code>, then passed it to the component tree as props. Data fetching happened before the tree rendered. The tree received data instead of fetching it during render.</p>
<pre data-lang="txt"><code>Data
  ↓
Loader or API
  ↓
Props
  ↓
Component tree</code></pre>
<p>Because a Server Component runs only on the server, it can access resources such as a database, the filesystem, an internal service, or a secret. The component reads these resources during its own render, without an API route that exposes the data to the client first.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { PostList } from '@/app/ui/post-list'
import { getPosts } from '@/lib/data'

export default async function Page() {
  const posts = await getPosts() // runs on the server, during render
  return &lt;PostList posts={posts} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { PostList } from '@/app/ui/post-list'
import { getPosts } from '@/lib/data'

export default async function Page() {
  const posts = await getPosts() // runs on the server, during render
  return &lt;PostList posts={posts} /&gt;
}</code></pre>
<p>With RSC, a Server Component can fetch data while rendering. A separate data-loading step does not need to pass initial props to the component tree.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Because a Server Component can read secrets and server-only data directly, be deliberate about what you pass to Client Components.</p>
<p>Props are serialized and sent to the browser. See <a href="#/docs/app/guides/data-security#passing-data-from-server-to-client">Data Security</a>.</p>
</blockquote>
<p>Server Components do not have to await all data before returning UI. To stream server-fetched data into a Client Component, start the request in a Server Component and pass the pending promise as a prop.</p>
<p>The Client Component reads the promise as a resource with <a href="https://react.dev/reference/react/use#streaming-data-from-server-to-client"><code>use</code></a>. While the promise is pending, the nearest <a href="#/docs/app/glossary#suspense-boundary">Suspense</a> boundary shows its fallback. The Client Component renders when the promise resolves.</p>
<p>Because the request starts before the client runs, the Client Component does not need to fetch the same data after mount. You may still need to start a fetch in the browser when the requested data depends on client-only state or user interaction.</p>
<p>Identical <code>fetch</code> requests are <a href="#/docs/app/api-reference/functions/fetch#memoization">memoized during a server render</a>. With <a href="#/docs/app/getting-started/caching">Cache Components</a>, you can cache a data function or component and revalidate that entry independently of the rest of the page. For implementation patterns, see <a href="#/docs/app/getting-started/fetching-data">Fetching Data</a>.</p>
<h2 id="state-and-interactivity">State and interactivity</h2>
<p>A Server Component's code never reaches the browser. The component can render again when Next.js renders the route, such as during a navigation, refresh, or after revalidation.</p>
<p>A Client Component's code does reach the browser. React hydrates the component on the initial load, and client-side updates can re-render it in the browser.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>On the initial load, the RSC Payload ships with the HTML.</p>
<p>Mutating Server Component DOM nodes directly can put the DOM out of sync with React's component tree.</p>
<p>To update Server Component output, render the component again on the server. When the browser receives a new RSC Payload, React reconciles the component tree and updates the DOM. See <a href="#/docs/app/guides/streaming#the-component-payload">Streaming</a>.</p>
</blockquote>
<p><code>useState</code>, <code>useEffect</code>, and event handlers require code that runs in the browser and responds to updates. Server Component code never reaches the browser, so it cannot use these client-side APIs.</p>
<p>Built-in browser and HTML behavior can provide interactivity without a Client Component. For example:</p>
<ul>
<li>A <code>&lt;details&gt;</code> element opens and closes.</li>
<li>A <code>&lt;form&gt;</code> can submit through a <a href="#/docs/app/guides/server-actions">Server Function</a> passed to its <code>action</code> prop.</li>
<li>A <code>&lt;video controls&gt;</code> element plays and pauses.</li>
</ul>
<p>Use a Client Component when the behavior requires browser state that changes over time, such as a controlled input, live filter, or drag handle. A button or form does not require a Client Component when the browser provides all the required behavior.</p>
<p>For the practical list of what belongs in each environment, see <a href="#/docs/app/getting-started/server-and-client-components#when-to-use-server-and-client-components">When to use Server and Client Components</a>.</p>
<h2 id="crossing-the-boundary">Crossing the boundary</h2>
<p>You mark a module as a client entry point by adding the <a href="#/docs/app/api-reference/directives/use-client"><code>'use client'</code></a> directive at the top of the file, before any imports. The directive draws a boundary in the module graph, and two rules determine what crosses it:</p>
<ul>
<li><strong>Code</strong> crosses through imports. Whatever a Client Component imports is pulled into the <a href="#/docs/app/glossary#client-bundles">client bundle</a>.</li>
<li><strong>Data</strong> crosses through props, and it must be <a href="#/docs/app/getting-started/server-and-client-components#passing-data-from-server-to-client-components">serializable</a>, so functions like event handlers cannot cross.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Passing a function as a prop from a Server Component to a Client Component throws. An event handler like <code>onClick</code> cannot cross. A <a href="#/docs/app/guides/server-actions">Server Function</a> marked with <code>'use server'</code> crosses as a reference.</p>
<p>A Server Function is not distinguishable from a plain function by its type. The TypeScript plugin allows a Client Component prop typed as a function when its name is <code>action</code> or ends in <code>Action</code>. The plugin flags other function props.</p>
</blockquote>
<p>A rendered React element can cross the boundary because it is serializable data. Passing rendered output as <code>children</code> lets a Server Component nest inside a Client Component without importing the Server Component's code into the client graph.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Cart } from '@/app/ui/cart'
import { Modal } from '@/app/ui/modal'

// Page and Cart are Server Components. Modal is a Client Component
export default function Page() {
  return (
    &lt;Modal title={&lt;div&gt;Your cart&lt;/div&gt;}&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Cart } from '@/app/ui/cart'
import { Modal } from '@/app/ui/modal'

// Page and Cart are Server Components. Modal is a Client Component
export default function Page() {
  return (
    &lt;Modal title={&lt;div&gt;Your cart&lt;/div&gt;}&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p>The <code>children</code> prop behaves like any other prop. <code>Modal</code> receives <code>title</code> and <code>children</code> as serialized React elements, then renders them in the positions defined by its implementation.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>'use client'

import { useState, type ReactNode } from 'react'

export function Modal({
  title,
  children,
}: {
  title: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    &lt;div role="dialog"&gt;
      &lt;header&gt;
        {title}
        &lt;button onClick={() =&gt; setOpen(false)}&gt;Close&lt;/button&gt;
      &lt;/header&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>'use client'

import { useState } from 'react'

export function Modal({ title, children }) {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    &lt;div role="dialog"&gt;
      &lt;header&gt;
        {title}
        &lt;button onClick={() =&gt; setOpen(false)}&gt;Close&lt;/button&gt;
      &lt;/header&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>Here, <code>Cart</code> runs on the server, and <code>Modal</code> only ever sees its output, never its code.</p>
<p><strong>Owner and parent</strong></p>
<p>In this example, <code>Page</code> shows two roles React keeps separate:</p>
<ul>
<li>The <strong>owner</strong> is the component whose source contains the JSX for a child. <code>Page</code> owns both <code>Modal</code> and <code>Cart</code>.</li>
<li>The <strong>parent</strong> directly contains the child in the rendered tree. <code>Modal</code> is the parent of <code>Cart</code>.</li>
</ul>
<p>Because <code>Cart</code>'s owner is a Server Component, <code>Cart</code> renders on the server. <code>Modal</code> is only the parent, so <code>Modal</code> receives <code>Cart</code>'s output to place but not its code to run. This separation lets a Client Component display a Server Component it never imported.</p>
<p><strong>Compound components across the boundary</strong></p>
<p>Compound components can expose subcomponents as static properties, such as <code>Menu.Item</code> or <code>Tabs.Panel</code>. This pattern works within one graph when all pieces are Server Components or all pieces are Client Components.</p>
<p>The pattern breaks when a static member crosses the boundary. A Server Component that imports a Client Component receives a client reference instead of the function. As a result, <code>Menu.Item</code> is <code>undefined</code>, and React throws "Element type is invalid."</p>
<p>Use a compound Client Component from another Client Component. To use its pieces from a Server Component, expose them as named exports instead of static properties.</p>
<p>You only need <code>'use client'</code> at the entry to a client subtree, not on every file inside it. Every module imported from that entry becomes part of the client module graph.</p>
<p>To leave a shared component unchanged, create a Client Component wrapper that imports it and place the directive on the wrapper. The wrapper keeps the shared module unchanged and puts the boundary closer to your application code. It also avoids adding the directive to every shared component that calls <code>useState</code> or <code>useEffect</code>.</p>
<p>If client code enters the server graph without a boundary, the compiler points to where you need the directive.</p>
<p>For more patterns, see <a href="#/docs/app/getting-started/server-and-client-components#interleaving-server-and-client-components">Interleaving Server and Client Components</a>.</p>
<p>For the other directives used in Next.js, see the <a href="#/docs/app/api-reference/directives">directives</a> documentation.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn how to apply this model and where the boundary is defined.</p>
<ul>
<li><a href="#/docs/app/getting-started/server-and-client-components">Server and Client Components</a>: Learn how you can use React Server and Client Components to render parts of your application on the server or the client.</li>
<li><a href="#/docs/app/api-reference/directives/use-client">use client</a>: Learn how to use the use client directive to render a component on the client.</li>
<li><a href="#/docs/app/getting-started/fetching-data">Fetching Data</a>: Learn how to fetch data and stream content that depends on data.</li>
<li><a href="#/docs/app/guides/rendering-philosophy">Rendering Philosophy</a>: Learn how Next.js treats static and dynamic rendering as a spectrum at the component level, and what this means for deployment.</li>
</ul>
`
})
