registerDocument("/docs/app/getting-started/server-and-client-components", {
  ko: `<p>레이아웃과 페이지는 기본적으로 <a href="https://react.dev/reference/rsc/server-components">서버 컴포넌트</a>입니다. 서버에서 데이터를 가져와 UI의 일부를 렌더링하고, 필요하면 결과를 캐시한 뒤 클라이언트로 스트리밍할 수 있습니다. 사용자 상호작용이나 브라우저 API가 필요하면 <a href="https://react.dev/reference/rsc/use-client">클라이언트 컴포넌트</a>를 추가하세요.</p>
<p>이 문서에서는 두 컴포넌트가 Next.js에서 동작하는 방식과 각각의 사용 시점을 설명합니다. 앱에서 함께 구성하는 방법도 예제로 살펴봅니다.</p>
<blockquote>
<p>알아 두기</p>
<p>각 컴포넌트가 실행되는 위치와 경계의 동작 방식은 <a href="#/docs/app/guides/server-and-client-boundary">서버와 클라이언트의 경계</a>를 참고하세요.</p>
</blockquote>
<h2 id="when-to-use-server-and-client-components">서버 컴포넌트와 클라이언트 컴포넌트는 언제 사용하나요?</h2>
<p>클라이언트와 서버는 각각 사용할 수 있는 기능이 다릅니다. 용도에 따라 두 종류의 컴포넌트를 선택해 적절한 환경에서 로직을 실행할 수 있습니다.</p>
<p>다음 기능이 필요하면 클라이언트 컴포넌트를 사용하세요.</p>
<ul>
<li>상태와 이벤트 핸들러(예를 들어 <code>onClick</code>, <code>onChange</code>) <a href="https://react.dev/learn/managing-state">↗ State</a> <a href="https://react.dev/learn/responding-to-events">↗ event handlers</a></li>
<li><code>useEffect</code> 같은 생명주기 로직 <a href="https://react.dev/learn/lifecycle-of-reactive-effects">↗ Lifecycle logic</a></li>
<li><code>localStorage</code>, <code>window</code>, <code>navigator.geolocation</code> 같은 브라우저 전용 API</li>
<li>사용자 정의 훅 <a href="https://react.dev/learn/reusing-logic-with-custom-hooks">↗ Custom hooks</a></li>
</ul>
<p>다음 작업에는 서버 컴포넌트를 사용하세요.</p>
<ul>
<li>데이터베이스나 API 등 데이터 원본과 가까운 곳에서 데이터 가져오기</li>
<li>API 키, 토큰 등 비밀 정보를 클라이언트에 노출하지 않고 사용하기</li>
<li>브라우저로 전송하는 JavaScript 양 줄이기</li>
<li>최초 콘텐츠 표시 시간(FCP)을 개선하고 클라이언트에 콘텐츠를 점진적으로 스트리밍하기 <a href="https://web.dev/fcp/">↗ 첫 번째 Contentful Paint (FCP)</a></li>
</ul>
<p>예를 들어 <code>&lt;Page&gt;</code> 서버 컴포넌트는 게시물 데이터를 가져와 사용자 상호작용을 처리하는 <code>&lt;LikeButton&gt;</code>에 props로 전달합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,17} title="app/[id]/page.tsx"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const post = await getPost(id)

  return (
    &lt;div&gt;
      &lt;main&gt;
        &lt;h1&gt;{post.title}&lt;/h1&gt;
        {/* ... */}
        &lt;LikeButton likes={post.likes} /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx highlight={1} title="app/ui/like-button.tsx"'><code>'use client'

import { useState } from 'react'

export default function LikeButton({ likes }: { likes: number }) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,13} title="app/[id]/page.js"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({ params }) {
  const { id } = await params
  const post = await getPost(id)

  return (
    &lt;div&gt;
      &lt;main&gt;
        &lt;h1&gt;{post.title}&lt;/h1&gt;
        {/* ... */}
        &lt;LikeButton likes={post.likes} /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx highlight={1} title="app/ui/like-button.js"'><code>'use client'

import { useState } from 'react'

export default function LikeButton({ likes }) {
  // ...
}</code></pre>
<h2 id="how-do-server-and-client-components-work-in-nextjs">서버와 클라이언트 컴포넌트는 Next.js에서 어떻게 작동합니까?</h2>
<h3 id="on-the-server">서버에</h3>
<p>서버에서 Next.js는 React의 API를 사용하여 Orchestrate 렌더링을 사용합니다. 렌더링 작업은 개별 경로 세그먼트 (레이아웃 및 페이지)로 분할되며, 병렬 경로 슬롯을 포함하여 표시되지 않습니다. <a href="#/docs/app/getting-started/layouts-and-pages">↗ layouts and pages</a> <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ parallel route slots</a></p>
<ul>
<li>Server Components는 React Server Component Payload(RSC Payload)라는 특수 데이터 형식으로 렌더링됩니다.</li>
<li>클라이언트 컴포넌트 및 RSC Payload는 HTML을 미리 정의하는 데 사용됩니다. <a href="#/docs/app/glossary#prerendering">↗ prerender</a></li>
</ul>
<blockquote>
<p>React Server 컴포넌트 탑재량(RSC)란 무엇인가요?</p>
<p>RSC Payload는 React Server 컴포넌트 트리의 컴팩트하고 직렬화된 표현입니다. 이 클라이언트의 React가 사용해서 브라우저의 DOM을 업데이트합니다. RSC Payload는 다음과 같습니다.</p>
<ul>
<li>Server 구성의 렌더링 된 결과</li>
<li>클라이언트 컴포넌트가 렌더링되고 JavaScript 파일에 참조되어야하는 곳 홀더</li>
<li>Server Component에서 Client Component로 전달된 모든 props</li>
</ul>
</blockquote>
<h3 id="on-the-client-first-load">클라이언트 (첫 번째 로드)에</h3>
<p>그런 다음 클라이언트에서:</p>
<ol>
<li>HTML은 즉시 사용자가 경로의 빠른 비동기 미리보기를 보여줍니다.</li>
<li>RSC Payload는 클라이언트와 서버 컴포넌트 나무를 재구성하는 데 사용됩니다.</li>
<li>JavaScript는 hydrate Client Components에 사용되며, 애플리케이션 대화형을 만듭니다.</li>
</ol>
<blockquote>
<p>하이드레이션는 무엇입니까?</p>
<p>Hydration는 React의 이벤트 핸들러를 DOM에 부착하는 프로세스로 정적 HTML 대화식으로 만듭니다. <a href="https://react.dev/learn/responding-to-events">↗ event handlers</a></p>
</blockquote>
<h3 id="subsequent-navigations">Subsequent Navigations</h3>
<p>이후의 항법:</p>
<ul>
<li>RSC Payload는 즉시 항법을 위해 미리 흠뻑 취하고 구부립니다.</li>
<li>클라이언트 컴포넌트는 서버 렌더링 HTML없이 클라이언트에 완전히 렌더링됩니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="using-client-components">Client Components를 사용하여</h3>
<p><a href="https://react.dev/reference/rsc/use-client">"use client"</a> 지시어를 파일 상단에 추가하여 클라이언트 컴포넌트를 만들 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/ui/counter.tsx"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;{count} likes&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Click me&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/ui/counter.js"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;{count} likes&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Click me&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>"use client"</code>은 Server와 Client Module graphs(trees) 간의 경계를 선언하는 데 사용됩니다.</p>
<p>파일이 <code>"use client"</code>로 표시되면, 모든 가져오기과 컴포넌트는 클라이언트 번들에 직접 포함되어 있습니다. 즉, 클라이언트에 대한 의도 된 모든 컴포넌트에 지시어를 추가할 필요가 없습니다.</p>
<p>이 동작은 모듈을 가져와 직접 렌더링하는 컴포넌트의 모듈 그래프의 일부인 컴포넌트에 적용됩니다. 그것은 children 또는 다른 버팀대로 통과된 서버 성분에 적용하지 않습니다. 그 컴포넌트는 클라이언트 컴포넌트의 모듈 그래프로 가져올 수 없습니다. 서버에서 렌더링되고 클라이언트 컴포넌트에 전달되어 렌더링 된 출력. <a href="#/docs/app/glossary#module-graph">↗ module graph</a></p>
<p>Server 및 Client Components를 어떻게 통합할 수 있는지 확인해보세요. <a href="#/docs/app/getting-started/server-and-client-components#interleaving-server-and-client-components">↗ Server 및 Client 구성을 간소화</a></p>
<h3 id="reducing-js-bundle-size">JS 번들 크기를 줄이는</h3>
<p>클라이언트 JavaScript 번들의 크기를 줄이기 위해 클라이언트 컴포넌트로 UI의 큰 부분을 표시 대신 상호 작용 컴포넌트를 정의하는 파일의 상단에 <code>'use client'</code>을 추가하십시오.</p>
<p>예를 들어, <code>&lt;Layout&gt;</code> 컴포넌트는 로고와 탐색 링크와 같은 주로 정적 요소가 포함되어 있지만 대화 형 검색 막대가 포함되어 있습니다. <code>&lt;Search /&gt;</code>는 클라이언트 컴포넌트가 될 필요가 있으며, 나머지 레이아웃은 서버 컴포넌트를 유지할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={12} title="app/layout.tsx"'><code>// Client Component
import Search from './search'
// Server Component
import Logo from './logo'

// Layout is a Server Component by default
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Logo /&gt;
        &lt;Search /&gt;
      &lt;/nav&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='tsx highlight={1} title="app/ui/search.tsx"'><code>'use client'

export default function Search() {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={12} title="app/layout.js"'><code>// Client Component
import Search from './search'
// Server Component
import Logo from './logo'

// Layout is a Server Component by default
export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Logo /&gt;
        &lt;Search /&gt;
      &lt;/nav&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='jsx highlight={1} title="app/ui/search.js"'><code>'use client'

export default function Search() {
  // ...
}</code></pre>
<h3 id="passing-data-from-server-to-client-components">Server에서 Client Components로 데이터 전달</h3>
<p>서버 컴포넌트에서 클라이언트 컴포넌트로 데이터를 전달할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,12} title="app/[id]/page.tsx"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const post = await getPost(id)

  return &lt;LikeButton likes={post.likes} /&gt;
}</code></pre>
<pre data-lang='tsx highlight={1} title="app/ui/like-button.tsx"'><code>'use client'

export default function LikeButton({ likes }: { likes: number }) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,8} title="app/[id]/page.js"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({ params }) {
  const { id } = await params
  const post = await getPost(id)

  return &lt;LikeButton likes={post.likes} /&gt;
}</code></pre>
<pre data-lang='jsx highlight={1} title="app/ui/like-button.js"'><code>'use client'

export default function LikeButton({ likes }) {
  // ...
}</code></pre>
<p>Props는 <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>로 일관되게 하고, 처음 로드에 페이지의 HTML에 inlined이고 클라이언트 측 항법에 fetched. 클라이언트 컴포넌트는 <code>post.likes</code>과 같은 필드를 사용하여 전체 <code>post</code> 객체 대신 사용합니다.</p>
<p>또는 Server Component에서 <a href="https://react.dev/reference/react/use">use API</a>를 사용하여 클라이언트 컴포넌트로 데이터를 스트림할 수 있습니다. 예를 들어. <a href="#/docs/app/getting-started/fetching-data#streaming-data-with-the-use-api">↗ example</a></p>
<blockquote>
<p>알아 두기</p>
<p>Client Components에 전달된 Prop은 React가 <a href="https://react.dev/reference/react/use-server#serializable-parameters-and-return-values">serializable</a>해야 합니다.</p>
</blockquote>
<h3 id="interleaving-server-and-client-components">Server 및 Client 구성을 간소화</h3>
<p>클라이언트 컴포넌트로 서버 컴포넌트를 전달할 수 있습니다. 이는 클라이언트 컴포넌트 내에서 시각적으로 배열된 UI를 구현할 수 있습니다.</p>
<p>일반적인 패턴은 <code>children</code>을 사용하여 <code>&lt;ClientComponent&gt;</code>의 슬롯을 만들 수 있습니다. 예를 들어, 클라이언트 상태 toggle 가시성을 사용하는 <code>&lt;Modal&gt;</code> 컴포넌트 내부 서버에서 데이터를 태치하는 <code>&lt;Cart&gt;</code> 컴포넌트.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>'use client'

export default function Modal({ children }: { children: React.ReactNode }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>'use client'

export default function Modal({ children }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p>그런 다음 부모 서버 컴포넌트 (예 : <code>&lt;Page&gt;</code>)에서 <code>&lt;Cart&gt;</code>를 <code>&lt;Modal&gt;</code>의 children로 전달할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7} title="app/page.tsx"'><code>import Modal from './ui/modal'
import Cart from './ui/cart'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7} title="app/page.js"'><code>import Modal from './ui/modal'
import Cart from './ui/cart'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p>이 패턴에서 Server Components는 클라이언트 컴포넌트에 props로 전달될 때 서버 앞에 렌더링됩니다. React Server Component Payload는 서버 컴포넌트의 렌더링 결과, 클라이언트 컴포넌트가 JavaScript 파일에 렌더링되고 참조되어야하는 플레이스 홀더를 포함합니다.</p>
<h3 id="context-providers">Context 공급자</h3>
<p><a href="https://react.dev/learn/passing-data-deeply-with-context">React context</a>는 현재 테마와 같은 글로벌 상태를 공유하는 데 일반적으로 사용됩니다. 그러나 React context는 Server Components에서 지원되지 않습니다.</p>
<p>context를 사용하려면 <code>children</code>을 수락하는 클라이언트 컴포넌트를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/theme-provider.tsx"'><code>'use client'

import { createContext } from 'react'

export const ThemeContext = createContext({})

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return &lt;ThemeContext.Provider value="dark"&gt;{children}&lt;/ThemeContext.Provider&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/theme-provider.js"'><code>'use client'

import { createContext } from 'react'

export const ThemeContext = createContext({})

export default function ThemeProvider({ children }) {
  return &lt;ThemeContext.Provider value="dark"&gt;{children}&lt;/ThemeContext.Provider&gt;
}</code></pre>
<p>그런 다음 Server Component (e.g. <code>layout</code>)로 가져 오기 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import ThemeProvider from './theme-provider'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;ThemeProvider&gt;{children}&lt;/ThemeProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import ThemeProvider from './theme-provider'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;ThemeProvider&gt;{children}&lt;/ThemeProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>서버 컴포넌트는 이제 직접 제공 업체를 렌더링 할 수 있으며, 앱의 모든 다른 클라이언트 컴포넌트는이 컨텍스트를 소비 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>트리에서 가능한 한 깊이로 제공 업체를 렌더링 해야 합니다 – <code>ThemeProvider</code> 전체 <code>&lt;html&gt;</code> 문서 대신 <code>{children}</code>만 포장 하는 방법을 통지 합니다. 이것은 다음에 대 한 쉽게 만들 수 있습니다. 서버 컴포넌트의 정적 부분을 최적화.</p>
</blockquote>
<p>context를 통해 서버-fetched 데이터를 전달하고 <code>use()</code> 클라이언트 컴포넌트에서 읽을 수 있으며 Context Provider 내에서 React의 <code>use</code>를 사용하여 볼 수 있습니다. <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">↗ Context Provider 내에서 React의 사용 사용</a></p>
<h3 id="third-party-components">제 3 자 컴포넌트</h3>
<p>클라이언트 전용 기능에 의존하는 타사 컴포넌트을 사용할 때 클라이언트 컴포넌트에 포장 할 수 있습니다.</p>
<p>예를 들어 <code>&lt;Carousel /&gt;</code>은 <code>acme-carousel</code> 패키지에서 가져올 수 있습니다. 이 컴포넌트는 <code>useState</code>를 사용하지만 <code>"use client"</code> 지시어가 아직 없다는 것을 정의하는 모듈을 사용합니다.</p>
<p>클라이언트 컴포넌트 내에서 <code>&lt;Carousel /&gt;</code>을 사용한다면 예상대로 작업할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/gallery.tsx"'><code>'use client'

import { useState } from 'react'
import { Carousel } from 'acme-carousel'

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setIsOpen(true)}&gt;View pictures&lt;/button&gt;
      {/* Works, since Carousel is used within a Client Component */}
      {isOpen &amp;&amp; &lt;Carousel /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/gallery.js"'><code>'use client'

import { useState } from 'react'
import { Carousel } from 'acme-carousel'

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setIsOpen(true)}&gt;View pictures&lt;/button&gt;
      {/*  Works, since Carousel is used within a Client Component */}
      {isOpen &amp;&amp; &lt;Carousel /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p>그러나 Server Component 내에서 직접 사용하려고 하는 경우 오류가 보일 것입니다. Next.js가 <code>&lt;Carousel /&gt;</code>을 사용 하지 않기 때문에 클라이언트 전용 기능을 사용 합니다.</p>
<p>이를 수정하려면, 클라이언트 전용 기능에 의존하는 타사 컴포넌트를 자체 클라이언트 컴포넌트에 다시 감싸는 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/carousel.tsx"'><code>'use client'

import { Carousel } from 'acme-carousel'

export default Carousel</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/carousel.js"'><code>'use client'

import { Carousel } from 'acme-carousel'

export default Carousel</code></pre>
<p>이제 서버 컴포넌트 내에서 <code>&lt;Carousel /&gt;</code>을 직접 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Carousel from './carousel'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p&gt;View pictures&lt;/p&gt;
      {/*  Works, since Carousel is a Client Component */}
      &lt;Carousel /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Carousel from './carousel'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p&gt;View pictures&lt;/p&gt;
      {/*  Works, since Carousel is a Client Component */}
      &lt;Carousel /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p>도서관 저자에 대한 조언</p>
<p>컴포넌트 라이브러리를 구축하면 클라이언트 전용 기능에 의존하는 항목 점에 <code>"use client"</code> 지시어를 추가합니다. 이로 인해 사용자가 래퍼를 만들 필요없는 Server 컴포넌트로 컴포넌트를 가져올 수 있습니다.</p>
<p>묶음을 묶는 것은 <code>"use client"</code> 지시어를 벗길 수 있습니다. <a href="https://github.com/shuding/react-wrap-balancer/blob/main/tsup.config.ts#L10-L13">React Wrap Balancer</a>와 <a href="https://github.com/vercel/analytics/blob/main/packages/web/tsup.config.js#L26-L30">Vercel Analytics</a> 저장소에 <code>"use client"</code> 지시어를 포함하는 esbuild를 구성하는 방법을 찾을 수 있습니다.</p>
</blockquote>
<h3 id="preventing-environment-poisoning">환경 중독</h3>
<p>JavaScript 모듈은 Server 및 Client 컴포넌트 모듈 모두간에 공유할 수 있습니다. 즉, 클라이언트에 서버 전용 코드를 실수로 가져올 수 있습니다. 예를 들어 다음 기능을 고려하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="lib/data.ts"'><code>export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY,
    },
  })

  return res.json()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="lib/data.js"'><code>export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY,
    },
  })

  return res.json()
}</code></pre>
<p>이 기능은 클라이언트에 노출되지 않아야 <code>API_KEY</code>을 포함합니다.</p>
<p>Next.js에서는 <code>NEXT_PUBLIC_</code>과 접두어만 환경 변수만 클라이언트 번들에 포함되어 있습니다. 변수가 접두되지 않은 경우 Next.js는 빈 문자열로 대체합니다.</p>
<p>결과적으로 <code>getData()</code>이 가져오기되고 클라이언트에서 실행될 수 있지만 예상대로 작동하지 않습니다.</p>
<p>클라이언트 컴포넌트에 있는 사고를 방지하기 위하여, 당신은 <code>server-only</code> 포장을 사용할 수 있습니다. <a href="https://www.npmjs.com/package/server-only">↗ server-only package</a></p>
<p>그런 다음 서버 전용 코드를 포함하는 파일로 패키지를 가져 오기 :</p>
<pre data-lang='js title="lib/data.js"'><code>import 'server-only'

export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY,
    },
  })

  return res.json()
}</code></pre>
<p>이제 클라이언트 컴포넌트로 모듈을 가져 오려고하면 빌드 시간 오류가 있습니다.</p>
<p>해당 클라이언트 전용 패키지는 클라이언트 전용 로직을 포함하는 모듈을 표시하는 데 사용할 수 있습니다. 코드는 윈도우 오브젝트에 액세스합니다. <a href="https://www.npmjs.com/package/client-only">↗ client-only package</a></p>
<p>다음에서 <code>server-only</code> 또는 <code>client-only</code> 설치가 선택적입니다. 그러나, linting 규칙 플래그가 더 이상 의존하는 경우, 문제를 피하기 위해 설치 할 수 있습니다.</p>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install server-only</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add server-only</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add server-only</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add server-only</code></pre>
<p>Next.js는 <code>server-only</code>과 <code>client-only</code>를 내부로 처리하여 모듈이 잘못 환경에서 사용할 때 clearer 오류 메시지를 제공하도록 합니다. NPM의 이러한 패키지의 내용은 Next.js에 의해 사용되지 않습니다.</p>
<p>Next.js는 <code>server-only</code>과 <code>client-only</code>의 자체 타입 선언을 제공하며, <a href="https://www.typescriptlang.org/tsconfig/#noUncheckedSideEffectImports">noUncheckedSideEffectImports</a>가 활성화된 TypeScript 구성을 제공합니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>이 페이지에 언급된 API에 대해 자세히 알아보세요.</p>
<ul>
<li>클라이언트를 사용한다: 클라이언트 지시어를 사용하여 클라이언트에 컴포넌트를 렌더링하는 방법을 알아봅시다. <a href="#/docs/app/api-reference/directives/use-client">↗ 고객 지원</a></li>
<li><a href="#/docs/app/guides/server-and-client-boundary">Server and Client Boundary</a>: Server 및 Client Components가 App Router에서 실행되는지 알아보세요.</li>
</ul>
`,
  en: `<p>By default, layouts and pages are <a href="https://react.dev/reference/rsc/server-components">Server Components</a>, which lets you fetch data and render parts of your UI on the server, optionally cache the result, and stream it to the client. When you need interactivity or browser APIs, you can use <a href="https://react.dev/reference/rsc/use-client">Client Components</a> to layer in functionality.</p>
<p>This page explains how Server and Client Components work in Next.js and when to use them, with examples of how to compose them together in your application.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>For an explanation of where each component type runs and how the boundary works, see <a href="#/docs/app/guides/server-and-client-boundary">The Server and Client Boundary</a>.</p>
</blockquote>
<h2 id="when-to-use-server-and-client-components">When to use Server and Client Components?</h2>
<p>The client and server environments have different capabilities. Server and Client Components allow you to run logic in each environment depending on your use case.</p>
<p>Use <strong>Client Components</strong> when you need:</p>
<ul>
<li><a href="https://react.dev/learn/managing-state">State</a> and <a href="https://react.dev/learn/responding-to-events">event handlers</a>. E.g. <code>onClick</code>, <code>onChange</code>.</li>
<li><a href="https://react.dev/learn/lifecycle-of-reactive-effects">Lifecycle logic</a>. E.g. <code>useEffect</code>.</li>
<li>Browser-only APIs. E.g. <code>localStorage</code>, <code>window</code>, <code>navigator.geolocation</code>, etc.</li>
<li><a href="https://react.dev/learn/reusing-logic-with-custom-hooks">Custom hooks</a>.</li>
</ul>
<p>Use <strong>Server Components</strong> when you need:</p>
<ul>
<li>Fetch data from databases or APIs close to the source.</li>
<li>Use API keys, tokens, and other secrets without exposing them to the client.</li>
<li>Reduce the amount of JavaScript sent to the browser.</li>
<li>Improve the <a href="https://web.dev/fcp/">First Contentful Paint (FCP)</a>, and stream content progressively to the client.</li>
</ul>
<p>For example, the <code>&lt;Page&gt;</code> component is a Server Component that fetches data about a post, and passes it as props to the <code>&lt;LikeButton&gt;</code> which handles client-side interactivity.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,17} title="app/[id]/page.tsx"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const post = await getPost(id)

  return (
    &lt;div&gt;
      &lt;main&gt;
        &lt;h1&gt;{post.title}&lt;/h1&gt;
        {/* ... */}
        &lt;LikeButton likes={post.likes} /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx highlight={1} title="app/ui/like-button.tsx"'><code>'use client'

import { useState } from 'react'

export default function LikeButton({ likes }: { likes: number }) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,13} title="app/[id]/page.js"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({ params }) {
  const { id } = await params
  const post = await getPost(id)

  return (
    &lt;div&gt;
      &lt;main&gt;
        &lt;h1&gt;{post.title}&lt;/h1&gt;
        {/* ... */}
        &lt;LikeButton likes={post.likes} /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx highlight={1} title="app/ui/like-button.js"'><code>'use client'

import { useState } from 'react'

export default function LikeButton({ likes }) {
  // ...
}</code></pre>
<h2 id="how-do-server-and-client-components-work-in-nextjs">How do Server and Client Components work in Next.js?</h2>
<h3 id="on-the-server">On the server</h3>
<p>On the server, Next.js uses React's APIs to orchestrate rendering. The rendering work is split into chunks, by individual route segments (<a href="#/docs/app/getting-started/layouts-and-pages">layouts and pages</a>), including <a href="#/docs/app/api-reference/file-conventions/parallel-routes">parallel route slots</a> whether or not they are displayed:</p>
<ul>
<li><strong>Server Components</strong> are rendered into a special data format called the React Server Component Payload (RSC Payload).</li>
<li><strong>Client Components</strong> and the RSC Payload are used to <a href="#/docs/app/glossary#prerendering">prerender</a> HTML.</li>
</ul>
<blockquote>
<p><strong>What is the React Server Component Payload (RSC)?</strong></p>
<p>The RSC Payload is a compact, serialized representation of the rendered React Server Components tree. It's used by React on the client to update the browser's DOM. The RSC Payload contains:</p>
<ul>
<li>The rendered result of Server Components</li>
<li>Placeholders for where Client Components should be rendered and references to their JavaScript files</li>
<li>Any props passed from a Server Component to a Client Component</li>
</ul>
</blockquote>
<h3 id="on-the-client-first-load">On the client (first load)</h3>
<p>Then, on the client:</p>
<ol>
<li><strong>HTML</strong> is used to immediately show a fast non-interactive preview of the route to the user.</li>
<li><strong>RSC Payload</strong> is used to reconcile the Client and Server Component trees.</li>
<li><strong>JavaScript</strong> is used to hydrate Client Components and make the application interactive.</li>
</ol>
<blockquote>
<p><strong>What is hydration?</strong></p>
<p>Hydration is React's process for attaching <a href="https://react.dev/learn/responding-to-events">event handlers</a> to the DOM, to make the static HTML interactive.</p>
</blockquote>
<h3 id="subsequent-navigations">Subsequent Navigations</h3>
<p>On subsequent navigations:</p>
<ul>
<li>The <strong>RSC Payload</strong> is prefetched and cached for instant navigation.</li>
<li><strong>Client Components</strong> are rendered entirely on the client, without the server-rendered HTML.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="using-client-components">Using Client Components</h3>
<p>You can create a Client Component by adding the <a href="https://react.dev/reference/rsc/use-client"><code>"use client"</code></a> directive at the top of the file, above your imports.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/ui/counter.tsx"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;{count} likes&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Click me&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/ui/counter.js"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;{count} likes&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Click me&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>"use client"</code> is used to declare a <strong>boundary</strong> between the Server and Client module graphs (trees).</p>
<p>Once a file is marked with <code>"use client"</code>, <strong>all of its imports and the components it directly renders are included in the client bundle</strong>. This means you don’t need to add the directive to every component that is intended for the client.</p>
<p>This behavior applies to components that are part of the Client Component’s <a href="#/docs/app/glossary#module-graph">module graph</a>, which includes the modules it imports and the components it renders directly. It does not apply to Server Components passed as children or other props. Those components are not imported into the Client Component’s module graph. They are rendered on the server and passed to the Client Component as rendered output.</p>
<p>See <a href="#/docs/app/getting-started/server-and-client-components#interleaving-server-and-client-components">Interleaving Server and Client Components</a> for how Server and Client Components can be combined.</p>
<h3 id="reducing-js-bundle-size">Reducing JS bundle size</h3>
<p>To reduce the size of your client JavaScript bundles, add <code>'use client'</code> at the top of the files that define your interactive components instead of marking large parts of your UI as Client Components.</p>
<p>For example, the <code>&lt;Layout&gt;</code> component contains mostly static elements like a logo and navigation links, but includes an interactive search bar. <code>&lt;Search /&gt;</code> needs to be a Client Component, while the rest of the layout can stay a Server Component.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={12} title="app/layout.tsx"'><code>// Client Component
import Search from './search'
// Server Component
import Logo from './logo'

// Layout is a Server Component by default
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Logo /&gt;
        &lt;Search /&gt;
      &lt;/nav&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='tsx highlight={1} title="app/ui/search.tsx"'><code>'use client'

export default function Search() {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={12} title="app/layout.js"'><code>// Client Component
import Search from './search'
// Server Component
import Logo from './logo'

// Layout is a Server Component by default
export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Logo /&gt;
        &lt;Search /&gt;
      &lt;/nav&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='jsx highlight={1} title="app/ui/search.js"'><code>'use client'

export default function Search() {
  // ...
}</code></pre>
<h3 id="passing-data-from-server-to-client-components">Passing data from Server to Client Components</h3>
<p>You can pass data from Server Components to Client Components using props.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,12} title="app/[id]/page.tsx"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const post = await getPost(id)

  return &lt;LikeButton likes={post.likes} /&gt;
}</code></pre>
<pre data-lang='tsx highlight={1} title="app/ui/like-button.tsx"'><code>'use client'

export default function LikeButton({ likes }: { likes: number }) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,8} title="app/[id]/page.js"'><code>import LikeButton from '@/app/ui/like-button'
import { getPost } from '@/lib/data'

export default async function Page({ params }) {
  const { id } = await params
  const post = await getPost(id)

  return &lt;LikeButton likes={post.likes} /&gt;
}</code></pre>
<pre data-lang='jsx highlight={1} title="app/ui/like-button.js"'><code>'use client'

export default function LikeButton({ likes }) {
  // ...
}</code></pre>
<p>Props are serialized into the <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>, which is inlined in the page's HTML on the initial load and fetched on client-side navigations. Pass Client Components only the fields they use, like <code>post.likes</code> in this example, instead of the whole <code>post</code> object.</p>
<p>Alternatively, you can stream data from a Server Component to a Client Component with the <a href="https://react.dev/reference/react/use"><code>use</code> API</a>. See an <a href="#/docs/app/getting-started/fetching-data#streaming-data-with-the-use-api">example</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Props passed to Client Components need to be <a href="https://react.dev/reference/react/use-server#serializable-parameters-and-return-values">serializable</a> by React.</p>
</blockquote>
<h3 id="interleaving-server-and-client-components">Interleaving Server and Client Components</h3>
<p>You can pass Server Components as a prop to a Client Component. This allows you to visually nest server-rendered UI within Client components.</p>
<p>A common pattern is to use <code>children</code> to create a <em>slot</em> in a <code>&lt;ClientComponent&gt;</code>. For example, a <code>&lt;Cart&gt;</code> component that fetches data on the server, inside a <code>&lt;Modal&gt;</code> component that uses client state to toggle visibility.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/modal.tsx"'><code>'use client'

export default function Modal({ children }: { children: React.ReactNode }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/modal.js"'><code>'use client'

export default function Modal({ children }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p>Then, in a parent Server Component (e.g.<code>&lt;Page&gt;</code>), you can pass a <code>&lt;Cart&gt;</code> as the child of the <code>&lt;Modal&gt;</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7} title="app/page.tsx"'><code>import Modal from './ui/modal'
import Cart from './ui/cart'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7} title="app/page.js"'><code>import Modal from './ui/modal'
import Cart from './ui/cart'

export default function Page() {
  return (
    &lt;Modal&gt;
      &lt;Cart /&gt;
    &lt;/Modal&gt;
  )
}</code></pre>
<p>In this pattern, Server Components are rendered on the server ahead of time, even when passed as props to Client Components. The React Server Component Payload contains the rendered result of those Server Components, plus placeholders for where Client Components should be rendered and references to their JavaScript files.</p>
<h3 id="context-providers">Context providers</h3>
<p><a href="https://react.dev/learn/passing-data-deeply-with-context">React context</a> is commonly used to share global state like the current theme. However, React context is not supported in Server Components.</p>
<p>To use context, create a Client Component that accepts <code>children</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/theme-provider.tsx"'><code>'use client'

import { createContext } from 'react'

export const ThemeContext = createContext({})

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return &lt;ThemeContext.Provider value="dark"&gt;{children}&lt;/ThemeContext.Provider&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/theme-provider.js"'><code>'use client'

import { createContext } from 'react'

export const ThemeContext = createContext({})

export default function ThemeProvider({ children }) {
  return &lt;ThemeContext.Provider value="dark"&gt;{children}&lt;/ThemeContext.Provider&gt;
}</code></pre>
<p>Then, import it into a Server Component (e.g. <code>layout</code>):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import ThemeProvider from './theme-provider'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;ThemeProvider&gt;{children}&lt;/ThemeProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import ThemeProvider from './theme-provider'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;ThemeProvider&gt;{children}&lt;/ThemeProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Your Server Component will now be able to directly render your provider, and all other Client Components throughout your app will be able to consume this context.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You should render providers as deep as possible in the tree – notice how <code>ThemeProvider</code> only wraps <code>{children}</code> instead of the entire <code>&lt;html&gt;</code> document. This makes it easier for Next.js to optimize the static parts of your Server Components.</p>
</blockquote>
<p>To pass server-fetched data through context and read it in Client Components with <code>use()</code>, see <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">Using React's <code>use</code> within a Context Provider</a>.</p>
<h3 id="third-party-components">Third-party components</h3>
<p>When using a third-party component that relies on client-only features, you can wrap it in a Client Component to ensure it works as expected.</p>
<p>For example, the <code>&lt;Carousel /&gt;</code> can be imported from the <code>acme-carousel</code> package. This component uses <code>useState</code>, but the module that defines it doesn't yet have the <code>"use client"</code> directive.</p>
<p>If you use <code>&lt;Carousel /&gt;</code> within a Client Component, it will work as expected:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/gallery.tsx"'><code>'use client'

import { useState } from 'react'
import { Carousel } from 'acme-carousel'

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setIsOpen(true)}&gt;View pictures&lt;/button&gt;
      {/* Works, since Carousel is used within a Client Component */}
      {isOpen &amp;&amp; &lt;Carousel /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/gallery.js"'><code>'use client'

import { useState } from 'react'
import { Carousel } from 'acme-carousel'

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setIsOpen(true)}&gt;View pictures&lt;/button&gt;
      {/*  Works, since Carousel is used within a Client Component */}
      {isOpen &amp;&amp; &lt;Carousel /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p>However, if you try to use it directly within a Server Component, you'll see an error. This is because Next.js doesn't know <code>&lt;Carousel /&gt;</code> is using client-only features.</p>
<p>To fix this, you can wrap third-party components that rely on client-only features in your own Client Components:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/carousel.tsx"'><code>'use client'

import { Carousel } from 'acme-carousel'

export default Carousel</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/carousel.js"'><code>'use client'

import { Carousel } from 'acme-carousel'

export default Carousel</code></pre>
<p>Now, you can use <code>&lt;Carousel /&gt;</code> directly within a Server Component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Carousel from './carousel'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p&gt;View pictures&lt;/p&gt;
      {/*  Works, since Carousel is a Client Component */}
      &lt;Carousel /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Carousel from './carousel'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;p&gt;View pictures&lt;/p&gt;
      {/*  Works, since Carousel is a Client Component */}
      &lt;Carousel /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Advice for Library Authors</strong></p>
<p>If you’re building a component library, add the <code>"use client"</code> directive to entry points that rely on client-only features. This lets your users import components into Server Components without needing to create wrappers.</p>
<p>It's worth noting some bundlers might strip out <code>"use client"</code> directives. You can find an example of how to configure esbuild to include the <code>"use client"</code> directive in the <a href="https://github.com/shuding/react-wrap-balancer/blob/main/tsup.config.ts#L10-L13">React Wrap Balancer</a> and <a href="https://github.com/vercel/analytics/blob/main/packages/web/tsup.config.js#L26-L30">Vercel Analytics</a> repositories.</p>
</blockquote>
<h3 id="preventing-environment-poisoning">Preventing environment poisoning</h3>
<p>JavaScript modules can be shared between both Server and Client Components modules. This means it's possible to accidentally import server-only code into the client. For example, consider the following function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="lib/data.ts"'><code>export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY,
    },
  })

  return res.json()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="lib/data.js"'><code>export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY,
    },
  })

  return res.json()
}</code></pre>
<p>This function contains an <code>API_KEY</code> that should never be exposed to the client.</p>
<p>In Next.js, only environment variables prefixed with <code>NEXT_PUBLIC_</code> are included in the client bundle. If variables are not prefixed, Next.js replaces them with an empty string.</p>
<p>As a result, even though <code>getData()</code> can be imported and executed on the client, it won't work as expected.</p>
<p>To prevent accidental usage in Client Components, you can use the <a href="https://www.npmjs.com/package/server-only"><code>server-only</code> package</a>.</p>
<p>Then, import the package into a file that contains server-only code:</p>
<pre data-lang='js title="lib/data.js"'><code>import 'server-only'

export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY,
    },
  })

  return res.json()
}</code></pre>
<p>Now, if you try to import the module into a Client Component, there will be a build-time error.</p>
<p>The corresponding <a href="https://www.npmjs.com/package/client-only"><code>client-only</code> package</a> can be used to mark modules that contain client-only logic like code that accesses the <code>window</code> object.</p>
<p>In Next.js, installing <code>server-only</code> or <code>client-only</code> is <strong>optional</strong>. However, if your linting rules flag extraneous dependencies, you may install them to avoid issues.</p>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install server-only</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add server-only</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add server-only</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add server-only</code></pre>
<p>Next.js handles <code>server-only</code> and <code>client-only</code> imports internally to provide clearer error messages when a module is used in the wrong environment. The contents of these packages from NPM are not used by Next.js.</p>
<p>Next.js also provides its own type declarations for <code>server-only</code> and <code>client-only</code>, for TypeScript configurations where <a href="https://www.typescriptlang.org/tsconfig/#noUncheckedSideEffectImports"><code>noUncheckedSideEffectImports</code></a> is active.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about the APIs mentioned in this page.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-client">use client</a>: Learn how to use the use client directive to render a component on the client.</li>
<li><a href="#/docs/app/guides/server-and-client-boundary">Server and Client Boundary</a>: Learn where Server and Client Components run in the App Router and how the boundary between them works.</li>
</ul>
`
})
