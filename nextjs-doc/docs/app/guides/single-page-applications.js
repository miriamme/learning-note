registerDocument("/docs/app/guides/single-page-applications", {
  ko: `<p>클라이언트 측 내비게이션 및 데이터 fetching을 가진 Single-Page Application (SPAs)를 빌드하십시오. Next.js는 동일한 앱에서 클라이언트 및 서버 패턴을 지원하며 기존 SPA는 전체 리깅 없이 마이그레이션할 수 있습니다.</p>
<h2 id="what-is-a-single-page-application">단일 페이지 애플리케이션은 무엇입니까?</h2>
<p>SPA의 정의는 다릅니다. 우리는 다음과 같이 "strict SPA"를 정의 할 것입니다.</p>
<ul>
<li>Client-side 렌더링 (CSR): 앱은 HTML 파일(예: <code>index.html</code>)에 의해 제공됩니다. 모든 경로, 페이지 전환 및 데이터 fetch는 브라우저에서 JavaScript로 처리됩니다.</li>
<li>전체 페이지 재로드 없음: 각 경로에 대한 새로운 문서를 요청하는 것보다, 클라이언트 측 자바 스크립트는 현재 페이지의 DOM과 fetches 데이터를 필요에 따라 조작합니다.</li>
</ul>
<p>Strict SPAs는 종종 페이지가 대화 형이기 전에로드하는 JavaScript의 큰 양을 필요로합니다. 또한 클라이언트 데이터 폭포는 관리 할 수 있습니다. 다음으로 SPA를 구축하면 이러한 문제를 해결할 수 있습니다.</p>
<h2 id="why-use-nextjs-for-spas">왜 SPA에 대한 Next.js를 사용합니까?</h2>
<p>Next.js는 자동으로 JavaScript 번들을 분할하고, 여러 HTML 항목 포인트를 다른 경로로 생성합니다. 이 클라이언트 측에 불필요한 JavaScript 코드를 적재하고 번들 크기를 줄이고 빠른 페이지 부하를 가능하게합니다.</p>
<p><a href="#/docs/app/api-reference/components/link">next/link</a> 컴포넌트는 자동으로 <a href="#/docs/app/api-reference/components/link#prefetch">prefetches</a> 경로, 엄격한 SPA의 빠른 페이지 전환을 제공하지만, 링크 및 공유 URL에 persisting 애플리케이션 라우팅 상태의 이점.</p>
<p>Next.js는 정적 사이트 또는 모든 것이 클라이언트 측을 렌더링하는 엄격한 SPA로 시작할 수 있습니다. 프로젝트가 성장하면 더 많은 서버 기능을 추가할 수 있습니다 (예: <a href="#/docs/app/getting-started/server-and-client-components">React Server 컴포넌트</a>, <a href="#/docs/app/guides/server-actions">Server Actions</a> 등)가 필요합니다.</p>
<h2 id="build-common-spa-patterns">일반적인 SPA 패턴</h2>
<p>다음 예제는 다음에 SPA를 구축하기위한 일반적인 패턴을 다룹니다. JS. 동반자 데모 (출처)은 각 패턴을 수행합니다. <a href="https://next-spa-patterns.labs.vercel.dev">↗ demo</a> <a href="https://github.com/nextjs/next-spa-patterns">↗ source</a></p>
<h3 id="using-reacts-use-within-a-context-provider">Context Provider 내에서 React의 <code>use</code> 사용</h3>
<p><code>use</code> React의 <a href="https://react.dev/reference/react/use">use API</a>를 사용하여 서버에서 클라이언트 컴포넌트로 데이터를 스트리밍할 수 있습니다. 서버 컴포넌트 (모드 또는 레이아웃)에 데이터를 묶고 Promise를 내려갑니다. 클라이언트 컴포넌트는 <code>use()</code>로 뽑아 렌더링 중에 <code>await</code>가 불가능합니다.</p>
<p>서버의 요청을 시작, 앱 렌더링의 나머지 전에, 즉시 응답 스트림을하자 클라이언트 측 요청 폭포를 피.</p>
<p><code>use()</code>로 prop과 unwrap로 단일 Promise를 전달하거나 React 컨텍스트 공급자와 함께 설정할 수 있으므로 클라이언트 컴포넌트는 사용자 정의 후크를 통해 값을 읽을 수 있습니다.</p>
<p>클라이언트 컴포넌트가 영향을 줄 때, 오염, mutations, 또는 요청 deduplication, SWR 또는 TanStack Query와 같은 라이브러리를 사용합니다. 직접 브라우저 fetching에 대한 클라이언트 측 데이터를 보고, Server Component에서 초기 데이터를 제공, Next.js 서버와 클라이언트 캐시와 라이브러리 캐시를 조정. <a href="#/docs/app/guides/client-side-data-fetching">↗ 클라이언트에서 데이터 가져오기</a></p>
<p>서버 컴포넌트 (그, 루트 레이아웃)에 요청을 시작하지 않고 그것을 기다리고, 그리고 공급자에 약속을 전달:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { UserProvider } from './user-provider'
import { getUser } from './user' // some server-side function

export default function RootLayout({ children }: LayoutProps&lt;'/'&gt;) {
  let userPromise = getUser() // do NOT await

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;UserProvider userPromise={userPromise}&gt;{children}&lt;/UserProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { UserProvider } from './user-provider'
import { getUser } from './user' // some server-side function

export default function RootLayout({ children }) {
  let userPromise = getUser() // do NOT await

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;UserProvider userPromise={userPromise}&gt;{children}&lt;/UserProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>트리에서 높은 Promise 설정을 Refetching a Promise는 설정된 Server Component를 다시 실행하므로 앱의 일부만 필요로하므로 루트 레이아웃 대신 해당 하위트리에 제공 업체를 배치합니다. React의 동굴을 참고하여, 상황에 대한 약속을 읽어 보세요. <a href="https://react.dev/reference/react/use#reading-a-promise-from-context">↗ caveat on reading a Promise from context</a></p>
</blockquote>
<p>여러 컴포넌트가 하나의 요청에 동일한 데이터를 읽으면 React의 캐시에서 <code>getUser</code>를 감싸고 단일 통화를 공유합니다. 이 패턴에 대한 React.<a href="https://react.dev/reference/react/cache">cache</a>를 사용하여 데이터를 재사용하십시오. <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">↗ React.cache로 데이터를 재사용</a></p>
<p>공급자는 상황에 따라 약속을 전달합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/user-provider.tsx"'><code>'use client'

import { createContext, useContext } from 'react'

type User = { id: string; name: string }

const UserContext = createContext&lt;Promise&lt;User&gt; | null&gt;(null)

export function useUser() {
  const userPromise = useContext(UserContext)
  if (!userPromise) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return userPromise
}

export function UserProvider({
  children,
  userPromise,
}: {
  children: React.ReactNode
  userPromise: Promise&lt;User&gt;
}) {
  return (
    &lt;UserContext.Provider value={userPromise}&gt;{children}&lt;/UserContext.Provider&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/user-provider.js"'><code>'use client'

import { createContext, useContext } from 'react'

const UserContext = createContext(null)

export function useUser() {
  const userPromise = useContext(UserContext)
  if (!userPromise) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return userPromise
}

export function UserProvider({ children, userPromise }) {
  return (
    &lt;UserContext.Provider value={userPromise}&gt;{children}&lt;/UserContext.Provider&gt;
  )
}</code></pre>
<p>마지막으로, <code>useUser()</code> 후크를 어떤 클라이언트 컴포넌트에 호출하고 <code>use()</code>와 약속을 풀고 데이터가 준비 될 때까지 컴포넌트를 중단합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/profile.tsx"'><code>'use client'

import { use } from 'react'
import { useUser } from './user-provider'

export function Profile() {
  const userPromise = useUser()
  const user = use(userPromise)

  return &lt;p&gt;{user.name}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/profile.js"'><code>'use client'

import { use } from 'react'
import { useUser } from './user-provider'

export function Profile() {
  const userPromise = useUser()
  const user = use(userPromise)

  return &lt;p&gt;{user.name}&lt;/p&gt;
}</code></pre>
<p><a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계에서 소비자를 포장하여 Promise가 해결하는 동안 fallback을 표시합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { Profile } from './profile'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      &lt;Profile /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Suspense } from 'react'
import { Profile } from './profile'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      &lt;Profile /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>Promise (예 : <code>Profile</code> 위)를 소모하는 컴포넌트는 Promise가 해결되는 동안 중단되므로 JavaScript가 로딩되기 전에 스트림을 미리 렌더링 한 HTML을 볼 수 있습니다.</p>
<p>라이브 데모 및 소스 코드를 참조하십시오. <a href="https://next-spa-patterns.labs.vercel.dev/use-context">↗ live demo</a> <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/use-context">↗ source code</a></p>
<h3 id="rendering-components-only-in-the-browser">브라우저에서만 렌더링 구성</h3>
<p>클라이언트 컴포넌트는 미리 렌더링 및 요청 시간 렌더링 중에 서버에서 렌더링 할 수 있습니다. 클라이언트 컴포넌트에 대한 사전 렌더링을 비활성화하고 브라우저에서 렌더링하려면 <code>use(browser())</code>을 컴포넌트에 호출하고 <code>&lt;Suspense&gt;</code> 경계에 컴포넌트를 포장하십시오. <a href="#/docs/app/glossary#prerendering">↗ prerendering</a></p>
<p>어떤 API를 사용해야 하는 것은 다른 컴포넌트가 필요로 하는지에 달려 있습니다:</p>
<table>
<thead>
<tr>
<th>사전등록을 하려면,</th>
<th>제품 정보</th>
</tr>
</thead>
<tbody><tr>
<td>컴포넌트의 코드는 경로의 나머지로로드 할 수 있습니다.</td>
<td><code>use(browser())</code> 내부 <code>&lt;Suspense&gt;</code></td>
</tr>
<tr>
<td>모듈을 가져 오기가 <code>window</code> 또는 <code>document</code>를 읽을 때</td>
<td>ssr : false와 다음 / dynamic</td>
</tr>
<tr>
<td>그 코드는 별도로 로드해야, 컴포넌트가 렌더링 될 때</td>
<td>ssr : false와 다음 / dynamic</td>
</tr>
</tbody></table>
<p>상호 작용이 이미 왼 후만 렌더링 하는 컴포넌트는 미리 렌더링. 컴포넌트가 그렇지 않으면 렌더링 될 때 이러한 API를 사용, 또는 브라우저에서만 렌더링 해야 하는 경우 그러나 문.</p>
<p>컴포넌트의 코드를 별도로로드해야 할지 결정하려면 게으른 부하에 대한 선택. <a href="#/docs/app/guides/lazy-loading#choosing-what-to-lazy-load">↗ 게으른 부하에 대해 선택</a></p>
<p>React 19.3은 <a href="https://react.dev/reference/react-dom/browser">browser</a> API를 포함합니다. 클라이언트 컴포넌트가 첫 <code>browser</code> 렌더링이 서버 렌더링 HTML과 일치할 수 없을 때 <code>use(browser())</code>만 사용하십시오. <code>&lt;Suspense&gt;</code> 경계는 서버 렌더링을 비활성화하지 않습니다. <code>use(browser())</code>는 서버에서 컴포넌트를 suspend합니다.</p>
<p>사전 렌더링 중, <code>use(browser())</code>은 가장 가까운 <code>&lt;Suspense&gt;</code> 경계에 요약합니다. fallback은 컴포넌트의 초기 HTML이 되어, JavaScript를 실행하지 않는 크롤러는 컴포넌트 대신의 fallback을 볼 수 없습니다. 브라우저 전용 경계 밖에서 인덱스해야 하는 내용을 지키십시오. 클라이언트 별 값이 React 로드 전에 볼 필요가 있다면, 하이드레이션 전에 플래시를 방지합니다. <a href="#/docs/app/guides/preventing-flash-before-hydration">↗ Preventing flash before hydration</a></p>
<p>예를 들어, 이 편집기는 <code>localStorage</code>에서 저장된 초안을 읽습니다.</p>
<pre data-lang='jsx title="app/browser-only-editor.jsx"'><code>'use client'

import { use, useState } from 'react'
import { browser } from 'react-dom'

export default function BrowserOnlyEditor() {
  use(browser('The saved draft is stored in localStorage.'))

  const [draft, setDraft] = useState(() =&gt; localStorage.getItem('draft') ?? '')

  function handleChange(event) {
    const nextDraft = event.target.value
    setDraft(nextDraft)
    localStorage.setItem('draft', nextDraft)
  }

  return &lt;textarea value={draft} onChange={handleChange} /&gt;
}</code></pre>
<p>그런 다음 스스펜스 경계에서 포장 :</p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import BrowserOnlyEditor from './browser-only-editor'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading editor…&lt;/p&gt;}&gt;
      &lt;BrowserOnlyEditor /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>브라우저에서 <code>browser()</code>은 <code>undefined</code>를 반환하고 편집기는 가을의 장소에 저장된 초안을 렌더링합니다.</p>
<p><code>use(browser())</code> 호출은 컴포넌트의 렌더링을 감시합니다. 컴포넌트의 모듈은 여전히 사전 렌더링 중 가져오기, 그래서 <code>window</code> 또는 <code>document</code> 모듈의 상단 수준에서, 일부 타사 라이브러리가 수행으로, 컴포넌트 렌더링 전에 던지기.</p>
<p>미리 렌더링하는 모듈을 유지하려면 컴포넌트의 JavaScript를로드하거나 <code>ssr: false</code>를 사용하여 <a href="#/docs/app/guides/lazy-loading#nextdynamic">next/dynamic</a>을 사용하십시오. <code>React.lazy</code>을 동적 <code>import()</code>로 사용하므로 브라우저는 컴포넌트 렌더링이 될 때 JavaScript를 다운로드합니다. <code>ssr: false</code>로 서버는 컴포넌트를 렌더링하고 모듈을 가져다 두 가지를 건너 뛰습니다.</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const ClientOnlyComponent = dynamic(() =&gt; import('./component'), {
  ssr: false,
  loading: () =&gt; &lt;p&gt;Loading…&lt;/p&gt;,
})</code></pre>
<p><code>loading</code> 컴포넌트는 초기 HTML에 위주로 포함되어 있습니다. 이 없이 <code>next/dynamic</code>는 컴포넌트 부하까지 아무것도 렌더링합니다.</p>
<p>이 컴포넌트는 브라우저가 JavaScript를 다운로드 한 후 나타납니다. React는 일괄 처리에 중단 된 콘텐츠를 공개하므로, 한 번에 한 번에 함께 닫을 준비가 된 컴포넌트가 표시됩니다. <a href="https://react.dev/reference/react/Suspense#caveats">Suspense caveats</a>를 참조하십시오.</p>
<p>컴포넌트가 페이지의 가장 큰 Contentful Paint element가 될 가능성이 있다면 가능한 경우 미리 렌더링하십시오. <code>ssr: false</code> 및 <code>loading</code> 옵션을 제거하여 초기 HTML에는 컴포넌트를 포함합니다. 브라우저에서만 컴포넌트를 렌더링하려면 최종 콘텐츠를 닮은 <code>loading</code> 컴포넌트를 제공합니다. <a href="https://web.dev/articles/lcp">↗ Largest Contentful Paint</a></p>
<p>라이브 데모에서 두 가지 접근 방식을 참조하십시오. 데모 소스는 완전한 예가 포함되어 있습니다. <a href="https://next-spa-patterns.labs.vercel.dev/browser-only">↗ live demo</a> <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/browser-only">↗ demo source</a></p>
<h3 id="shallow-routing-on-the-client">클라이언트에 Shallow routing</h3>
<p><a href="#/docs/app/guides/migrating/from-create-react-app">Create React App</a> 또는 <a href="#/docs/app/guides/migrating/from-vite">Vite</a>와 같은 엄격한 SPA에서 마이그레이션하는 경우 URL 상태를 업데이트하는 기존 코드를 가질 수 있습니다. 기본적으로 Next.js 파일 시스템 라우팅을 사용하지 않고 애플리케이션에서 볼 수 있는 수동 전환에 유용합니다.</p>
<p>Next.js는 페이지의 재로드 없이 브라우저의 역사 스택을 업데이트하는 기본 <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/pushState">window.history.pushState</a> 및 <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState">window.history.replaceState</a> 방법을 사용합니다.</p>
<p>Next.js는 <code>pushState</code>과 <code>replaceState</code> 통화를 라우터에 통합하므로 <a href="#/docs/app/api-reference/functions/use-pathname">usePathname</a> 또는 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams</a> 업데이트로 URL 변경이 변경 될 때 컴포넌트를 렌더링합니다. 이벤트 핸들러가 단지 컴포넌트가 URL을 필요로 할 때, <code>usePathname</code> 또는 <code>useSearchParams</code>를 호출 대신 핸들러에서 <code>window.location</code>를 읽으십시오. 두 걸이는 <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">prerendering</a>에 영향을 미칩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/sort-products.tsx"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder: string) {
    const urlSearchParams = new URLSearchParams(window.location.search)
    urlSearchParams.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${urlSearchParams.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/sort-products.js"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder) {
    const urlSearchParams = new URLSearchParams(window.location.search)
    urlSearchParams.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${urlSearchParams.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Next.js에서 라우팅 및 탐색 작업에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/linking-and-navigating#how-navigation-works">↗ routing and navigation</a></p>
<p>라이브 데모 및 소스 코드를 참조하십시오. <a href="https://next-spa-patterns.labs.vercel.dev/shallow-routing">↗ live demo</a> <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/shallow-routing">↗ source code</a></p>
<h3 id="mutating-data-with-server-actions">Server Actions를 사용하여 데이터를 Mutating하는 것</h3>
<p>Interactivity는 종종 데이터를 작성해야 합니다. 클라이언트 컴포넌트는 서버에서 뮤테이션을 실행하기 위해 <a href="#/docs/app/guides/server-actions">Server Action</a>을 호출 할 수 있습니다. 클라이언트 데이터-그림 라이브러리는 클라이언트 측 데이터 fetching 가이드에 표시된 것과 같은 서버 동작의 낙관적인 브라우저 업데이트를 조정할 수 있습니다. 이 섹션의 나머지는 React의 내장 상태 API와 Server Action을 조정합니다. <a href="#/docs/app/guides/client-side-data-fetching#coordinate-mutations">↗ client-side data fetching guide</a></p>
<p>서버 동작은 시간이 걸리며 실패할 수 있습니다. React는 UI가 반응하는 것을 유지하도록 유용한 도구가 있는데, 이는 클라이언트 렌더링 SPA로 즉시 느낄 수 있습니다. 전환, <a href="https://react.dev/reference/react/useOptimistic">useOptimistic</a>, <a href="https://react.dev/reference/react/useActionState">useActionState</a> 및 <a href="https://react.dev/reference/react-dom/hooks/useFormStatus">useFormStatus</a>. <a href="https://react.dev/reference/react/useTransition">↗ transitions</a></p>
<p>그것의 간단한에서 클라이언트 컴포넌트는 전환 내부 서버 동작을 호출하고 피드백에 대한 주를 사용:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/delete-post.tsx"'><code>'use client'

import { useTransition } from 'react'
import { deletePost } from './actions'

export function DeletePost({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()

  return (
    &lt;button
      disabled={isPending}
      onClick={() =&gt; startTransition(() =&gt; deletePost(id))}
    &gt;
      {isPending ? 'Deleting…' : 'Delete'}
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/delete-post.js"'><code>'use client'

import { useTransition } from 'react'
import { deletePost } from './actions'

export function DeletePost({ id }) {
  const [isPending, startTransition] = useTransition()

  return (
    &lt;button
      disabled={isPending}
      onClick={() =&gt; startTransition(() =&gt; deletePost(id))}
    &gt;
      {isPending ? 'Deleting…' : 'Delete'}
    &lt;/button&gt;
  )
}</code></pre>
<p>각 변화가 즉시 나타나는 목록 같이 국가를 위해, 당신은 <code>useOptimistic</code>를 가진 <code>useActionState</code>를 결합할 수 있습니다. 아래 예는 to-do list: a pure reducer는 각 작업이 목록의 변경 사항을 정의하므로 클라이언트와 서버는 그 논리의 하나의 사본을 공유합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/todos-reducer.ts"'><code>export type Todo = { id: string; text: string; done: boolean }

export type TodoAction =
  | { type: 'add'; id: string; text: string }
  | { type: 'toggle'; id: string }
  | { type: 'edit'; id: string; text: string }
  | { type: 'delete'; id: string }

export function todosReducer(todos: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'add':
      return [...todos, { id: action.id, text: action.text, done: false }]
    case 'toggle':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      )
    case 'edit':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, text: action.text } : todo
      )
    case 'delete':
      return todos.filter((todo) =&gt; todo.id !== action.id)
    default:
      return todos
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/todos-reducer.js"'><code>export function todosReducer(todos, action) {
  switch (action.type) {
    case 'add':
      return [...todos, { id: action.id, text: action.text, done: false }]
    case 'toggle':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      )
    case 'edit':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, text: action.text } : todo
      )
    case 'delete':
      return todos.filter((todo) =&gt; todo.id !== action.id)
    default:
      return todos
  }
}</code></pre>
<p>Server Action은 흡진기를 적용하고 결과를 얻고 다음 목록을 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { db } from './db'
import { todosReducer, type Todo, type TodoAction } from './todos-reducer'

export async function saveTodos(
  todos: Todo[],
  action: TodoAction
): Promise&lt;Todo[]&gt; {
  const next = todosReducer(todos, action)
  await db.saveTodos(next)
  return next
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { db } from './db'
import { todosReducer } from './todos-reducer'

export async function saveTodos(todos, action) {
  const next = todosReducer(todos, action)
  await db.saveTodos(next)
  return next
}</code></pre>
<p>클라이언트는 <code>useOptimistic</code>에 동일한 흡진기를 전달하므로 낙관적인 업데이트와 서버는 다음 상태를 동일하게 준수합니다. <code>runAction</code> 돕는 낙관적인 변화를 적용하고 동일한 전환에 있는 서버 동작을 파견합니다, 그래서 각 변화는 즉각 보여줍니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/todo-list.tsx"'><code>'use client'

import { useActionState, useOptimistic, startTransition } from 'react'
import { saveTodos } from './actions'
import { todosReducer, type Todo, type TodoAction } from './todos-reducer'

export function TodoList({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, dispatch, isPending] = useActionState(saveTodos, initialTodos)
  const [optimisticTodos, addOptimistic] = useOptimistic(todos, todosReducer)

  function runAction(action: TodoAction) {
    startTransition(() =&gt; {
      addOptimistic(action)
      dispatch(action)
    })
  }

  return (
    &lt;&gt;
      &lt;form
        action={(formData) =&gt;
          runAction({
            type: 'add',
            id: crypto.randomUUID(),
            text: String(formData.get('text')),
          })
        }
      &gt;
        &lt;input name="text" /&gt;
        &lt;button&gt;Add&lt;/button&gt;
      &lt;/form&gt;
      &lt;ul&gt;
        {optimisticTodos.map((todo) =&gt; (
          &lt;li key={todo.id}&gt;
            &lt;input
              type="checkbox"
              checked={todo.done}
              onChange={() =&gt; runAction({ type: 'toggle', id: todo.id })}
            /&gt;
            &lt;span
              style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
            &gt;
              {todo.text}
            &lt;/span&gt;
            &lt;button onClick={() =&gt; runAction({ type: 'delete', id: todo.id })}&gt;
              Delete
            &lt;/button&gt;
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
      {isPending &amp;&amp; &lt;p&gt;Syncing to server…&lt;/p&gt;}
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/todo-list.js"'><code>'use client'

import { useActionState, useOptimistic, startTransition } from 'react'
import { saveTodos } from './actions'
import { todosReducer } from './todos-reducer'

export function TodoList({ initialTodos }) {
  const [todos, dispatch, isPending] = useActionState(saveTodos, initialTodos)
  const [optimisticTodos, addOptimistic] = useOptimistic(todos, todosReducer)

  function runAction(action) {
    startTransition(() =&gt; {
      addOptimistic(action)
      dispatch(action)
    })
  }

  return (
    &lt;&gt;
      &lt;form
        action={(formData) =&gt;
          runAction({
            type: 'add',
            id: crypto.randomUUID(),
            text: String(formData.get('text')),
          })
        }
      &gt;
        &lt;input name="text" /&gt;
        &lt;button&gt;Add&lt;/button&gt;
      &lt;/form&gt;
      &lt;ul&gt;
        {optimisticTodos.map((todo) =&gt; (
          &lt;li key={todo.id}&gt;
            &lt;input
              type="checkbox"
              checked={todo.done}
              onChange={() =&gt; runAction({ type: 'toggle', id: todo.id })}
            /&gt;
            &lt;span
              style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
            &gt;
              {todo.text}
            &lt;/span&gt;
            &lt;button onClick={() =&gt; runAction({ type: 'delete', id: todo.id })}&gt;
              Delete
            &lt;/button&gt;
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
      {isPending &amp;&amp; &lt;p&gt;Syncing to server…&lt;/p&gt;}
    &lt;/&gt;
  )
}</code></pre>
<p>최적화된 업데이트는 즉시 표시됩니다. <code>useActionState</code>의 공개 플래그는 Server Action이 해결될 때까지 하위 표시 표시(서버에 동기화와 같은)를 표시할 수 있습니다.</p>
<p>라이브 데모 및 소스 코드를 참조하십시오. <a href="https://next-spa-patterns.labs.vercel.dev/mutations">↗ live demo</a> <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/mutations">↗ source code</a></p>
<p>서버 렌더링 앱의 상단에 상호 작용을 추가하는 방법에 대해 자세히 알아 보려면 SPA와 같은 느낌이 들며, 대화 형 앱 가이드와 실행 가능한 데모를 참조하십시오. <a href="#/docs/app/guides/interactive-apps">↗ 상호작용하는 앱 만들기</a></p>
<h2 id="static-export-optional">Static export(옵션)</h2>
<p>Next.js는 또한 완전히 정적 사이트를 생성하는 데 도움이됩니다. 이것은 엄격한 SPAs에 약간의 이점이 있습니다. <a href="#/docs/app/guides/static-exports">↗ static site</a></p>
<ul>
<li>자동 코드 분할: 대신 단일 <code>index.html</code> 배송, Next.js는 경로 당 HTML 파일을 생성, 그래서 방문자는 클라이언트 자바 스크립트 번들에 대 한 대기 없이 콘텐츠를 더 빨리 얻을.</li>
<li>사용자 경험 향상: 모든 루트에 대한 최소 골격 대신, 당신은 각 경로에 대한 완전히 렌더링 된 페이지를 얻을. 사용자가 클라이언트 측을 탐색 할 때, 전환은 여전히 즉시 및 SPA와 같습니다.</li>
</ul>
<p>정적 내보내기을 활성화하려면 구성을 업데이트하십시오.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
}

export default nextConfig</code></pre>
<p><code>next build</code>을 실행한 후, Next.js는 애플리케이션의 HTML/CSS/JS 자산을 가진 <code>out</code> 폴더를 만들 것입니다.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>Next.js 서버 기능은 정적 내보내기과 지원되지 않습니다. 자세히 알아보기. <a href="#/docs/app/guides/static-exports#unsupported-features">↗ 더 알아보기</a></p>
</blockquote>
<h2 id="migrating-existing-projects-to-nextjs">Next.js에 기존 프로젝트를 마이그레이션</h2>
<p>다음으로 Next.js에 incrementally migrate 할 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/guides/migrating/from-create-react-app">Create React App에서 마이그레이션</a></li>
<li><a href="#/docs/app/guides/migrating/from-vite">Vite에서 마이그레이션</a></li>
</ul>
<p>페이지 라우터를 사용하는 SPA를 이미 사용하는 경우, App Router를 incrementally 채택하는 방법을 배울 수 있습니다. <a href="#/docs/app/guides/migrating/app-router-migration">↗ incrementally adopt the App Router</a></p>
<p>관련 가이드 및 참고.</p>
<ul>
<li>클라이언트 측 데이터 fetching: 데이터-그림 라이브러리를 사용하여 클라이언트 컴포넌트의 Fetch 데이터, 선택적으로 Server 컴포넌트의 초기 데이터를 제공, 서버 및 클라이언트 캐시를 좌표. <a href="#/docs/app/guides/client-side-data-fetching">↗ 클라이언트에서 데이터 가져오기</a></li>
<li>대화형 앱: Server Functions, transition, 낙관적 UI 및 Pending Feedback과의 반응형 상호 작용을 구축하는 방법을 알아보세요. <a href="#/docs/app/guides/interactive-apps">↗ Interactive apps</a></li>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
<li><a href="#/docs/app/guides/forms">양식</a>: React Server Actions를 사용하여 Next.js에서 양식을 만드는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/streaming">스트리밍</a>: 다음에 스트리밍이 어떻게 작동하나요?js와 그 데이터를 프로그레시브로 프로그레시브로 렌더링하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/static-exports">Static Exports</a>: Next.js는 정적 사이트 또는 단일 페이지 애플리케이션(SPA)로 시작하며, 서버가 필요한 기능을 사용하기 위해 선택적으로 업그레이드할 수 있습니다.</li>
</ul>
`,
  en: `<p>Build Single-Page Applications (SPAs) with client-side navigation and data fetching. Next.js supports client and server patterns in the same app, and existing SPAs can migrate without a full rewrite.</p>
<h2 id="what-is-a-single-page-application">What is a Single-Page Application?</h2>
<p>The definition of a SPA varies. We'll define a "strict SPA" as:</p>
<ul>
<li><strong>Client-side rendering (CSR)</strong>: The app is served by one HTML file (e.g. <code>index.html</code>). Every route, page transition, and data fetch is handled by JavaScript in the browser.</li>
<li><strong>No full-page reloads</strong>: Rather than requesting a new document for each route, client-side JavaScript manipulates the current page's DOM and fetches data as needed.</li>
</ul>
<p>Strict SPAs often require large amounts of JavaScript to load before the page can be interactive. Further, client data waterfalls can be challenging to manage. Building SPAs with Next.js can address these issues.</p>
<h2 id="why-use-nextjs-for-spas">Why use Next.js for SPAs?</h2>
<p>Next.js can automatically code split your JavaScript bundles, and generate multiple HTML entry points into different routes. This avoids loading unnecessary JavaScript code on the client-side, reducing the bundle size and enabling faster page loads.</p>
<p>The <a href="#/docs/app/api-reference/components/link"><code>next/link</code></a> component automatically <a href="#/docs/app/api-reference/components/link#prefetch">prefetches</a> routes, giving you the fast page transitions of a strict SPA, but with the advantage of persisting application routing state to the URL for linking and sharing.</p>
<p>Next.js can start as a static site or even a strict SPA where everything is rendered client-side. If your project grows, you can progressively add more server features (e.g. <a href="#/docs/app/getting-started/server-and-client-components">React Server Components</a>, <a href="#/docs/app/guides/server-actions">Server Actions</a>, and more) as needed.</p>
<h2 id="build-common-spa-patterns">Build common SPA patterns</h2>
<p>The following examples cover common patterns for building an SPA with Next.js. The companion <a href="https://next-spa-patterns.labs.vercel.dev">demo</a> (<a href="https://github.com/nextjs/next-spa-patterns">source</a>) shows each pattern in action.</p>
<h3 id="using-reacts-use-within-a-context-provider">Using React's <code>use</code> within a Context Provider</h3>
<p>You can use React's <a href="https://react.dev/reference/react/use"><code>use</code> API</a> to stream data from the server to a Client Component. Fetch the data in a Server Component (a parent or layout) and pass the Promise down. The Client Component unwraps it with <code>use()</code>, since it cannot <code>await</code> during render.</p>
<p>Starting the request on the server, before the rest of the app renders, lets the response stream immediately and avoids client-side request waterfalls.</p>
<p>You can pass a single Promise as a prop and unwrap it with <code>use()</code>, or pair it with a React context provider so any Client Component can read the value through a custom hook.</p>
<p>When a Client Component needs focus revalidation, polling, mutations, or request deduplication, use a library such as SWR or TanStack Query. See <a href="#/docs/app/guides/client-side-data-fetching">Client-side data fetching</a> for direct browser fetching, providing initial data from a Server Component, and coordinating the library cache with the Next.js server and client caches.</p>
<p>Start the request in a Server Component (here, the root layout) without awaiting it, and pass the Promise to the provider:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { UserProvider } from './user-provider'
import { getUser } from './user' // some server-side function

export default function RootLayout({ children }: LayoutProps&lt;'/'&gt;) {
  let userPromise = getUser() // do NOT await

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;UserProvider userPromise={userPromise}&gt;{children}&lt;/UserProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { UserProvider } from './user-provider'
import { getUser } from './user' // some server-side function

export default function RootLayout({ children }) {
  let userPromise = getUser() // do NOT await

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;UserProvider userPromise={userPromise}&gt;{children}&lt;/UserProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Refetching a Promise set high in the tree re-runs the Server Component that set it, so for data only part of the app needs, place the provider on that subtree instead of the root layout. See React's <a href="https://react.dev/reference/react/use#reading-a-promise-from-context">caveat on reading a Promise from context</a>.</p>
</blockquote>
<p>If several components read the same data in one request, wrap <code>getUser</code> in React's <a href="https://react.dev/reference/react/cache"><code>cache</code></a> so they share a single call. See <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">Reusing data with <code>React.cache</code></a> for more on this pattern.</p>
<p>The provider forwards the Promise through context:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/user-provider.tsx"'><code>'use client'

import { createContext, useContext } from 'react'

type User = { id: string; name: string }

const UserContext = createContext&lt;Promise&lt;User&gt; | null&gt;(null)

export function useUser() {
  const userPromise = useContext(UserContext)
  if (!userPromise) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return userPromise
}

export function UserProvider({
  children,
  userPromise,
}: {
  children: React.ReactNode
  userPromise: Promise&lt;User&gt;
}) {
  return (
    &lt;UserContext.Provider value={userPromise}&gt;{children}&lt;/UserContext.Provider&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/user-provider.js"'><code>'use client'

import { createContext, useContext } from 'react'

const UserContext = createContext(null)

export function useUser() {
  const userPromise = useContext(UserContext)
  if (!userPromise) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return userPromise
}

export function UserProvider({ children, userPromise }) {
  return (
    &lt;UserContext.Provider value={userPromise}&gt;{children}&lt;/UserContext.Provider&gt;
  )
}</code></pre>
<p>Finally, call the <code>useUser()</code> hook in any Client Component and unwrap the Promise with <code>use()</code>, which suspends the component until the data is ready:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/profile.tsx"'><code>'use client'

import { use } from 'react'
import { useUser } from './user-provider'

export function Profile() {
  const userPromise = useUser()
  const user = use(userPromise)

  return &lt;p&gt;{user.name}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/profile.js"'><code>'use client'

import { use } from 'react'
import { useUser } from './user-provider'

export function Profile() {
  const userPromise = useUser()
  const user = use(userPromise)

  return &lt;p&gt;{user.name}&lt;/p&gt;
}</code></pre>
<p>Wrap the consumer in a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary to show a fallback while the Promise resolves:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { Profile } from './profile'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      &lt;Profile /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { Suspense } from 'react'
import { Profile } from './profile'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      &lt;Profile /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>The component that consumes the Promise (e.g. <code>Profile</code> above) suspends while the Promise resolves, so you see the streamed, prerendered HTML before JavaScript has finished loading.</p>
<p>See the <a href="https://next-spa-patterns.labs.vercel.dev/use-context">live demo</a> and its <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/use-context">source code</a>.</p>
<h3 id="rendering-components-only-in-the-browser">Rendering components only in the browser</h3>
<p>Client Components can render on the server during <a href="#/docs/app/glossary#prerendering">prerendering</a> and request-time rendering. If you want to disable prerendering for a Client Component and render it only in the browser, call <code>use(browser())</code> in the component and wrap the component in a <code>&lt;Suspense&gt;</code> boundary.</p>
<p>Which API to use depends on what else the component needs:</p>
<table>
<thead>
<tr>
<th>You want to skip prerendering, and</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>the component's code can load with the rest of the route</td>
<td><code>use(browser())</code> inside <code>&lt;Suspense&gt;</code></td>
</tr>
<tr>
<td>a module it imports reads <code>window</code> or <code>document</code> when imported</td>
<td><code>next/dynamic</code> with <code>ssr: false</code></td>
</tr>
<tr>
<td>its code should load separately, when the component renders</td>
<td><code>next/dynamic</code> with <code>ssr: false</code></td>
</tr>
</tbody></table>
<p>A component that renders only after an interaction is already left out of prerendering. Use these APIs when the component would otherwise be prerendered, or when it must render only in the browser however it is gated.</p>
<p>To decide whether a component's code should load separately, see <a href="#/docs/app/guides/lazy-loading#choosing-what-to-lazy-load">Choosing what to lazy load</a>.</p>
<p>React 19.3 includes the <a href="https://react.dev/reference/react-dom/browser"><code>browser</code></a> API. Use <code>use(browser())</code> only when a Client Component's first browser render cannot match server-rendered HTML. A <code>&lt;Suspense&gt;</code> boundary alone does not disable server rendering; <code>use(browser())</code> makes the component suspend on the server.</p>
<p>During prerendering, <code>use(browser())</code> suspends to the closest <code>&lt;Suspense&gt;</code> boundary. The fallback becomes the component's initial HTML, so crawlers that don't execute JavaScript see the fallback instead of the component. Keep content that should be indexed outside the browser-only boundary. If the client-specific value needs to be visible before React loads, see <a href="#/docs/app/guides/preventing-flash-before-hydration">Preventing flash before hydration</a>.</p>
<p>For example, this editor reads a saved draft from <code>localStorage</code>:</p>
<pre data-lang='jsx title="app/browser-only-editor.jsx"'><code>'use client'

import { use, useState } from 'react'
import { browser } from 'react-dom'

export default function BrowserOnlyEditor() {
  use(browser('The saved draft is stored in localStorage.'))

  const [draft, setDraft] = useState(() =&gt; localStorage.getItem('draft') ?? '')

  function handleChange(event) {
    const nextDraft = event.target.value
    setDraft(nextDraft)
    localStorage.setItem('draft', nextDraft)
  }

  return &lt;textarea value={draft} onChange={handleChange} /&gt;
}</code></pre>
<p>Then wrap it in a Suspense boundary:</p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import BrowserOnlyEditor from './browser-only-editor'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading editor…&lt;/p&gt;}&gt;
      &lt;BrowserOnlyEditor /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>In the browser, <code>browser()</code> returns <code>undefined</code>, and the editor renders with the saved draft in place of the fallback.</p>
<p>Calling <code>use(browser())</code> guards the component's render. The component's module is still imported during prerendering, so code that reads <code>window</code> or <code>document</code> at the top level of a module, as some third-party libraries do, throws before the component renders.</p>
<p>To keep a module out of prerendering, or to lazy load the component's JavaScript, use <a href="#/docs/app/guides/lazy-loading#nextdynamic"><code>next/dynamic</code></a> with <code>ssr: false</code>. It uses <code>React.lazy</code> with the dynamic <code>import()</code> you pass, so the browser downloads the JavaScript only when the component renders. With <code>ssr: false</code>, the server skips both rendering the component and importing its module:</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const ClientOnlyComponent = dynamic(() =&gt; import('./component'), {
  ssr: false,
  loading: () =&gt; &lt;p&gt;Loading…&lt;/p&gt;,
})</code></pre>
<p>The <code>loading</code> component is included in the initial HTML as a placeholder. Without it, <code>next/dynamic</code> renders nothing until the component loads.</p>
<p>The component appears after the browser downloads its JavaScript. React reveals suspended content in batches, so components that become ready close together appear at once instead of one at a time. See the <a href="https://react.dev/reference/react/Suspense#caveats">Suspense caveats</a>.</p>
<p>If the component is likely to be the page's <a href="https://web.dev/articles/lcp">Largest Contentful Paint</a> element, prerender it when possible. Remove the <code>ssr: false</code> and <code>loading</code> options so the initial HTML includes the component. If you still want to render the component only in the browser, provide a <code>loading</code> component that resembles the final content.</p>
<p>See both approaches in the <a href="https://next-spa-patterns.labs.vercel.dev/browser-only">live demo</a>. The <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/browser-only">demo source</a> contains the complete examples.</p>
<h3 id="shallow-routing-on-the-client">Shallow routing on the client</h3>
<p>If you are migrating from a strict SPA like <a href="#/docs/app/guides/migrating/from-create-react-app">Create React App</a> or <a href="#/docs/app/guides/migrating/from-vite">Vite</a>, you might have existing code which shallow routes to update the URL state. This can be useful for manual transitions between views in your application <em>without</em> using the default Next.js file-system routing.</p>
<p>Next.js lets you use the native <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/pushState"><code>window.history.pushState</code></a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState"><code>window.history.replaceState</code></a> methods to update the browser's history stack without reloading the page.</p>
<p>Next.js integrates <code>pushState</code> and <code>replaceState</code> calls into the router, so components that render with <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname</code></a> or <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams</code></a> update when the URL changes. When an event handler is the only place a component needs the URL, read <code>window.location</code> in the handler instead of calling <code>usePathname</code> or <code>useSearchParams</code>. Both hooks affect <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">prerendering</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/sort-products.tsx"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder: string) {
    const urlSearchParams = new URLSearchParams(window.location.search)
    urlSearchParams.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${urlSearchParams.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/sort-products.js"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder) {
    const urlSearchParams = new URLSearchParams(window.location.search)
    urlSearchParams.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${urlSearchParams.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Learn more about how <a href="#/docs/app/getting-started/linking-and-navigating#how-navigation-works">routing and navigation</a> work in Next.js.</p>
<p>See the <a href="https://next-spa-patterns.labs.vercel.dev/shallow-routing">live demo</a> and its <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/shallow-routing">source code</a>.</p>
<h3 id="mutating-data-with-server-actions">Mutating data with Server Actions</h3>
<p>Interactivity often requires writing data. A Client Component can call a <a href="#/docs/app/guides/server-actions">Server Action</a> to run the mutation on the server. A client data-fetching library can coordinate an optimistic browser update around the same Server Action, as shown in the <a href="#/docs/app/guides/client-side-data-fetching#coordinate-mutations">client-side data fetching guide</a>. The rest of this section coordinates the Server Action with React's built-in state APIs.</p>
<p>A Server Action takes time and can fail. React has useful tools to keep the UI responsive while it runs, so a mutation can feel as instant as a client-rendered SPA: <a href="https://react.dev/reference/react/useTransition">transitions</a>, <a href="https://react.dev/reference/react/useOptimistic"><code>useOptimistic</code></a>, <a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a>, and <a href="https://react.dev/reference/react-dom/hooks/useFormStatus"><code>useFormStatus</code></a>.</p>
<p>At its simplest, a Client Component calls a Server Action inside a transition and uses the pending state for feedback:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/delete-post.tsx"'><code>'use client'

import { useTransition } from 'react'
import { deletePost } from './actions'

export function DeletePost({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()

  return (
    &lt;button
      disabled={isPending}
      onClick={() =&gt; startTransition(() =&gt; deletePost(id))}
    &gt;
      {isPending ? 'Deleting…' : 'Delete'}
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/delete-post.js"'><code>'use client'

import { useTransition } from 'react'
import { deletePost } from './actions'

export function DeletePost({ id }) {
  const [isPending, startTransition] = useTransition()

  return (
    &lt;button
      disabled={isPending}
      onClick={() =&gt; startTransition(() =&gt; deletePost(id))}
    &gt;
      {isPending ? 'Deleting…' : 'Delete'}
    &lt;/button&gt;
  )
}</code></pre>
<p>For list-like state where each change should appear instantly, you can combine <code>useActionState</code> with <code>useOptimistic</code>. The example below is a to-do list: a pure reducer defines how each action changes the list, so the client and server share one copy of that logic:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/todos-reducer.ts"'><code>export type Todo = { id: string; text: string; done: boolean }

export type TodoAction =
  | { type: 'add'; id: string; text: string }
  | { type: 'toggle'; id: string }
  | { type: 'edit'; id: string; text: string }
  | { type: 'delete'; id: string }

export function todosReducer(todos: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'add':
      return [...todos, { id: action.id, text: action.text, done: false }]
    case 'toggle':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      )
    case 'edit':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, text: action.text } : todo
      )
    case 'delete':
      return todos.filter((todo) =&gt; todo.id !== action.id)
    default:
      return todos
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/todos-reducer.js"'><code>export function todosReducer(todos, action) {
  switch (action.type) {
    case 'add':
      return [...todos, { id: action.id, text: action.text, done: false }]
    case 'toggle':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      )
    case 'edit':
      return todos.map((todo) =&gt;
        todo.id === action.id ? { ...todo, text: action.text } : todo
      )
    case 'delete':
      return todos.filter((todo) =&gt; todo.id !== action.id)
    default:
      return todos
  }
}</code></pre>
<p>The Server Action applies the reducer, persists the result, and returns the next list:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { db } from './db'
import { todosReducer, type Todo, type TodoAction } from './todos-reducer'

export async function saveTodos(
  todos: Todo[],
  action: TodoAction
): Promise&lt;Todo[]&gt; {
  const next = todosReducer(todos, action)
  await db.saveTodos(next)
  return next
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { db } from './db'
import { todosReducer } from './todos-reducer'

export async function saveTodos(todos, action) {
  const next = todosReducer(todos, action)
  await db.saveTodos(next)
  return next
}</code></pre>
<p>The client passes the same reducer to <code>useOptimistic</code>, so the optimistic update and the server compute the next state identically. A <code>runAction</code> helper applies the optimistic change and dispatches the Server Action in the same transition, so every change shows immediately:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/todo-list.tsx"'><code>'use client'

import { useActionState, useOptimistic, startTransition } from 'react'
import { saveTodos } from './actions'
import { todosReducer, type Todo, type TodoAction } from './todos-reducer'

export function TodoList({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, dispatch, isPending] = useActionState(saveTodos, initialTodos)
  const [optimisticTodos, addOptimistic] = useOptimistic(todos, todosReducer)

  function runAction(action: TodoAction) {
    startTransition(() =&gt; {
      addOptimistic(action)
      dispatch(action)
    })
  }

  return (
    &lt;&gt;
      &lt;form
        action={(formData) =&gt;
          runAction({
            type: 'add',
            id: crypto.randomUUID(),
            text: String(formData.get('text')),
          })
        }
      &gt;
        &lt;input name="text" /&gt;
        &lt;button&gt;Add&lt;/button&gt;
      &lt;/form&gt;
      &lt;ul&gt;
        {optimisticTodos.map((todo) =&gt; (
          &lt;li key={todo.id}&gt;
            &lt;input
              type="checkbox"
              checked={todo.done}
              onChange={() =&gt; runAction({ type: 'toggle', id: todo.id })}
            /&gt;
            &lt;span
              style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
            &gt;
              {todo.text}
            &lt;/span&gt;
            &lt;button onClick={() =&gt; runAction({ type: 'delete', id: todo.id })}&gt;
              Delete
            &lt;/button&gt;
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
      {isPending &amp;&amp; &lt;p&gt;Syncing to server…&lt;/p&gt;}
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/todo-list.js"'><code>'use client'

import { useActionState, useOptimistic, startTransition } from 'react'
import { saveTodos } from './actions'
import { todosReducer } from './todos-reducer'

export function TodoList({ initialTodos }) {
  const [todos, dispatch, isPending] = useActionState(saveTodos, initialTodos)
  const [optimisticTodos, addOptimistic] = useOptimistic(todos, todosReducer)

  function runAction(action) {
    startTransition(() =&gt; {
      addOptimistic(action)
      dispatch(action)
    })
  }

  return (
    &lt;&gt;
      &lt;form
        action={(formData) =&gt;
          runAction({
            type: 'add',
            id: crypto.randomUUID(),
            text: String(formData.get('text')),
          })
        }
      &gt;
        &lt;input name="text" /&gt;
        &lt;button&gt;Add&lt;/button&gt;
      &lt;/form&gt;
      &lt;ul&gt;
        {optimisticTodos.map((todo) =&gt; (
          &lt;li key={todo.id}&gt;
            &lt;input
              type="checkbox"
              checked={todo.done}
              onChange={() =&gt; runAction({ type: 'toggle', id: todo.id })}
            /&gt;
            &lt;span
              style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
            &gt;
              {todo.text}
            &lt;/span&gt;
            &lt;button onClick={() =&gt; runAction({ type: 'delete', id: todo.id })}&gt;
              Delete
            &lt;/button&gt;
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
      {isPending &amp;&amp; &lt;p&gt;Syncing to server…&lt;/p&gt;}
    &lt;/&gt;
  )
}</code></pre>
<p>The optimistic update shows instantly, while <code>useActionState</code>'s pending flag lets you display a subtle indicator (such as <code>Syncing to server…</code>) until the Server Action resolves.</p>
<p>See the <a href="https://next-spa-patterns.labs.vercel.dev/mutations">live demo</a> and its <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/mutations">source code</a>.</p>
<p>To learn more about adding interactivity on top of server-rendered apps so they feel like SPAs, see the <a href="#/docs/app/guides/interactive-apps">Building interactive apps</a> guide and its runnable demo.</p>
<h2 id="static-export-optional">Static export (optional)</h2>
<p>Next.js also supports generating a fully <a href="#/docs/app/guides/static-exports">static site</a>. This has some advantages over strict SPAs:</p>
<ul>
<li><strong>Automatic code-splitting</strong>: Instead of shipping a single <code>index.html</code>, Next.js will generate an HTML file per route, so your visitors get the content faster without waiting for the client JavaScript bundle.</li>
<li><strong>Improved user experience:</strong> Instead of a minimal skeleton for all routes, you get fully rendered pages for each route. When users navigate client side, transitions are still instant and SPA-like.</li>
</ul>
<p>To enable a static export, update your configuration:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
}

export default nextConfig</code></pre>
<p>After running <code>next build</code>, Next.js will create an <code>out</code> folder with the HTML/CSS/JS assets for your application.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>Next.js server features are not supported with static exports. <a href="#/docs/app/guides/static-exports#unsupported-features">Learn more</a>.</p>
</blockquote>
<h2 id="migrating-existing-projects-to-nextjs">Migrating existing projects to Next.js</h2>
<p>You can incrementally migrate to Next.js by following our guides:</p>
<ul>
<li><a href="#/docs/app/guides/migrating/from-create-react-app">Migrating from Create React App</a></li>
<li><a href="#/docs/app/guides/migrating/from-vite">Migrating from Vite</a></li>
</ul>
<p>If you are already using a SPA with the Pages Router, you can learn how to <a href="#/docs/app/guides/migrating/app-router-migration">incrementally adopt the App Router</a>.</p>
<p>Related guides and references.</p>
<ul>
<li><a href="#/docs/app/guides/client-side-data-fetching">Client-side data fetching</a>: Fetch data in Client Components with a data-fetching library, optionally provide initial data from a Server Component, and coordinate server and client caches.</li>
<li><a href="#/docs/app/guides/interactive-apps">Interactive apps</a>: Learn how to build responsive interactions with Server Functions, transitions, optimistic UI, and pending feedback.</li>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
<li><a href="#/docs/app/guides/forms">Forms</a>: Learn how to create forms in Next.js with React Server Actions.</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a>: Learn how streaming works in Next.js and how to use it to progressively render UI as data becomes available.</li>
<li><a href="#/docs/app/guides/static-exports">Static Exports</a>: Next.js enables starting as a static site or Single-Page Application (SPA), then later optionally upgrading to use features that require a server.</li>
</ul>
`
})
