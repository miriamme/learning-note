registerDocument("/docs/app/guides/lazy-loading", {
  ko: `<p>Next.js의 Lazy 로딩은 JavaScript의 양을 줄이기 위해 필요한 애플리케이션의 초기 로딩 성능을 개선하는 데 도움이됩니다. <a href="https://developer.mozilla.org/docs/Web/Performance/Lazy_loading">↗ Lazy loading</a></p>
<p>클라이언트 컴포넌트 및 가져오기 라이브러리의 적재를 끊을 수 있으며 필요한 경우 클라이언트 번들에서만 포함합니다. 예를 들어 사용자가 열 때까지 modal을 로딩 할 수 있습니다.</p>
<p>다음에서 지연 로딩을 구현할 수 있는 두 가지 방법이 있습니다.js:</p>
<ol>
<li><code>next/dynamic</code>과 동적 가져오기 사용 <a href="#/docs/app/guides/lazy-loading#nextdynamic">↗ Dynamic Imports</a></li>
<li><a href="https://react.dev/reference/react/Suspense">Suspense</a>를 가진 <a href="https://react.dev/reference/react/lazy">React.lazy()</a> 사용하기</li>
</ol>
<p>기본적으로 서버 컴포넌트는 자동으로 코드 분할이며 서버에서 클라이언트에 UI의 조각을 프로그레시브로 전송할 수 있습니다. Lazy 로딩은 클라이언트 컴포넌트에 적용됩니다. <a href="https://developer.mozilla.org/docs/Glossary/Code_splitting">↗ code split</a> <a href="#/docs/app/guides/streaming">↗ streaming</a></p>
<h2 id="nextdynamic"><code>next/dynamic</code></h2>
<p><code>next/dynamic</code>은 <a href="https://react.dev/reference/react/lazy">React.lazy()</a> 및 <a href="https://react.dev/reference/react/Suspense">Suspense</a>의 복합체입니다. 그것은 <code>app</code> 및 <code>pages</code> 디렉터리에서 동일한 방식으로 작동하여 증가 마이그레이션을 허용합니다.</p>
<h2 id="choosing-what-to-lazy-load">게으른 부하에 대해 선택</h2>
<p>Next.js는 이미 경로로 클라이언트 컴포넌트 코드를 분할하므로, 컴포넌트의 코드가 렌더링됩니다. Lazy 로딩은 경로 내에서 코드를 분할합니다. 이 페이지가 처음 로드될 때 화면에 있지 않다는 UI를 사용해서, 클릭에 열거된 modal과 같은 코드를 별도로 요청한다.</p>
<p>각 지연 로드 컴포넌트는 네트워크 요청을 추가하고, 요청은 파일이 작을 때 오버 헤드를 수행. 큰 또는 그 몇몇 방문자 필요이고, 작은 성분을 일반적으로 가져오기하는 게으른 짐 부호. Next.js가 다운로드 크기에 대한 요청의 수를 균형 잡히기 위해 Turbopack이 JavaScript를 펑크하는 방법을 참조하십시오. <a href="https://nextjs.org/blog/turbopack-chunking">↗ How Turbopack chunks your JavaScript</a></p>
<table>
<thead>
<tr>
<th>컴포넌트가</th>
<th>Approach</th>
</tr>
</thead>
<tbody><tr>
<td>페이지로드가 될 때 가시성</td>
<td>일반적으로 가져 오기, 그래서 페이지에 우선 순위</td>
</tr>
<tr>
<td>페이지로드가 있을 때 가시성, 하지만 브라우저에서 렌더링할 수 있습니다.</td>
<td><a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">use(browser())</a> 내부 <code>&lt;Suspense&gt;</code></td>
</tr>
<tr>
<td>답장 상자 또는 다음 탭과 같은 열리게</td>
<td><a href="#/docs/app/guides/lazy-loading#preloading-before-interaction">상호 작용하기 전에 그것을 미리 로드하십시오</a></td>
</tr>
<tr>
<td>modal 또는 채팅 상자와 같은 몇 명의 방문자가 열렸다.</td>
<td><a href="#/docs/app/guides/lazy-loading#loading-on-interaction">상호 작용에로드</a></td>
</tr>
<tr>
<td>페이지로드가 언제인지, <code>window</code> 또는 <code>document</code>를 읽는 모듈에 내장 된 경우</td>
<td><a href="#/docs/app/guides/lazy-loading#skipping-ssr">ssr : false와 다음 / dynamic</a></td>
</tr>
</tbody></table>
<p>사전 로드가 자주 방문자가 컴포넌트를 열지 여부에 따라 달라집니다. 결정을 내릴 분석이 사용하십시오.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>상호 작용 후만 렌더링하는 컴포넌트, 또는 브라우저에서만 존재하는 상태에서, 사전 렌더링의 일부가 아닙니다. <code>use(browser())</code> 또는 <code>ssr: false</code>없이 서버 렌더링에서 유지됩니다.</li>
<li>브라우저에서만 컴포넌트가 렌더링되었는지 보증하기 위해, 그러나 문질러서, 브라우저에서만 렌더링 컴포넌트를 참조하십시오. <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">↗ 브라우저에서만 렌더링 구성</a></li>
<li><code>loading</code> 또는 <code>ssr: false</code>로 <code>next/dynamic</code>는 컴포넌트 주위에 자신의 <code>&lt;Suspense&gt;</code> 경계를 렌더링하고 낙하로 <code>loading</code>을 사용하므로 하나 자신을 추가하지 않습니다. React는 중단된 내용의 다음 배치로 fallback 뒤에 내용이 표시됩니다. 따라서 placeholder를 원할 때 이러한 옵션을 설정하십시오.</li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="importing-client-components">Client Components를 가져 오는 것</h3>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'

// Client Components:
const ComponentA = dynamic(() =&gt; import('../components/A'))
const ComponentB = dynamic(() =&gt; import('../components/B'))
const ComponentC = dynamic(() =&gt; import('../components/C'), { ssr: false })

export default function ClientComponentExample() {
  const [showMore, setShowMore] = useState(false)

  return (
    &lt;div&gt;
      {/* Load immediately, but in a separate client bundle */}
      &lt;ComponentA /&gt;

      {/* Load on demand, only when/if the condition is met */}
      {showMore &amp;&amp; &lt;ComponentB /&gt;}
      &lt;button onClick={() =&gt; setShowMore(!showMore)}&gt;Toggle&lt;/button&gt;

      {/* Load only on the client side */}
      &lt;ComponentC /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>Server Component가 동적으로 Client Component를 가져올 때 자동 코드 분할이 현재 지원되지 않습니다. <a href="https://developer.mozilla.org/docs/Glossary/Code_splitting">↗ code splitting</a></p>
</blockquote>
<h3 id="skipping-ssr">스킵 스킵</h3>
<p><code>React.lazy()</code> 및 Suspense를 사용할 때 클라이언트 컴포넌트는 기본적으로 사전 렌더링됩니다. <a href="https://github.com/reactwg/server-components/discussions/4">↗ prerendered</a></p>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>ssr: false</code> 옵션은 클라이언트 컴포넌트에만 작동하며 클라이언트 컴포넌트로 이동하여 제대로 작업 할 수 있습니다.</p>
</blockquote>
<p>클라이언트 컴포넌트를로드하고 선행을 건너, <code>ssr</code> 옵션을 <code>false</code>로 설정. Next.js는 서버 렌더링에서 컴포넌트의 모듈을 나타낸다, <code>window</code> 또는 <code>document</code>를 읽는 라이브러리에 맞는 경우 가져오기 :</p>
<pre data-lang="jsx"><code>const ComponentC = dynamic(() =&gt; import('../components/C'), { ssr: false })</code></pre>
<p>브라우저에서 코드를 로딩하지 않고도 컴포넌트를 렌더링하려면 브라우저에서 Rendering 컴포넌트를 참조하세요. <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">↗ 브라우저에서만 렌더링 구성</a></p>
<h3 id="importing-server-components">Server 컴포넌트를 가져 오는 것</h3>
<p>서버 컴포넌트를 동적으로 가져 가면 서버 컴포넌트의 children 인 클라이언트 컴포넌트 만 서버 컴포넌트 자체가 아닌 게으른로드됩니다. Server 컴포넌트에서 사용할 때 CSS와 같은 정적 자산을 미리로드 할 수 있습니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import dynamic from 'next/dynamic'

// Server Component:
const ServerComponent = dynamic(() =&gt; import('../components/ServerComponent'))

export default function ServerComponentExample() {
  return (
    &lt;div&gt;
      &lt;ServerComponent /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>ssr: false</code> 옵션은 Server 컴포넌트에서 지원되지 않습니다. Server 컴포넌트에서 사용하려고 하는 경우 오류가 표시됩니다. <code>ssr: false</code>은 Server 컴포넌트의 <code>next/dynamic</code>로 허용되지 않습니다. 클라이언트 컴포넌트로 이동하십시오.</p>
</blockquote>
<h3 id="loading-external-libraries">외부 사물함</h3>
<p>외부 라이브러리는 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/import">import()</a> 함수를 사용하여 수요에 로드될 수 있습니다. 이 예제는 외부 라이브러리 <code>fuse.js</code>를 사용하여 퓨지 검색을 사용합니다. 모듈은 검색 입력의 사용자 유형이 있는 클라이언트에서만 로드됩니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useState } from 'react'

const names = ['Tim', 'Joe', 'Bel', 'Lee']

export default function Page() {
  const [results, setResults] = useState()

  return (
    &lt;div&gt;
      &lt;input
        type="text"
        placeholder="Search"
        onChange={async (e) =&gt; {
          const { value } = e.currentTarget
          // Dynamically load fuse.js
          const Fuse = (await import('fuse.js')).default
          const fuse = new Fuse(names)

          setResults(fuse.search(value))
        }}
      /&gt;
      &lt;pre&gt;Results: {JSON.stringify(results, null, 2)}&lt;/pre&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="adding-a-custom-loading-component">사용자 정의 로딩 컴포넌트를 추가</h3>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import dynamic from 'next/dynamic'

const WithCustomLoading = dynamic(
  () =&gt; import('../components/WithCustomLoading'),
  {
    loading: () =&gt; &lt;p&gt;Loading...&lt;/p&gt;,
  }
)

export default function Page() {
  return (
    &lt;div&gt;
      {/* The loading component will be rendered while  &lt;WithCustomLoading/&gt; is loading */}
      &lt;WithCustomLoading /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="loading-on-interaction">상호 작용에 대한 로드</h3>
<p>상태 렌더링 하는 컴포넌트는 코드를 처음에 로드 하는 사용자가 채팅 상자를 열 때 예를 들어 렌더링, 예를 들어. <code>next/dynamic</code>로로드하고 전환 상태 업데이트. React는 컴포넌트가 준비되어있을 때까지 현재 UI를 유지하며 <code>isPending</code>는 클릭 등록을 표시할 수 있습니다. <a href="https://react.dev/reference/react/useTransition">↗ transition</a></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useState, useTransition } from 'react'
import dynamic from 'next/dynamic'

const ChatBox = dynamic(() =&gt; import('../components/chat-box'))

export default function Page() {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  return (
    &lt;div&gt;
      &lt;button
        disabled={isPending}
        onClick={() =&gt; startTransition(() =&gt; setOpen(true))}
      &gt;
        {isPending ? 'Opening…' : 'Open chat'}
      &lt;/button&gt;
      {open &amp;&amp; &lt;ChatBox /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p>전환 없이, 컴포넌트의 위 가장 가까운 <code>&lt;Suspense&gt;</code> 경계는 코드 부하를 하면서 그 fallback을 보여줍니다.</p>
<blockquote>
<p>알아 두기</p>
<p>경계가 없는 전환을 오늘 컴포넌트 위에 사용하지 않습니다. 하나가 없다면 <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a> 파일이나 <code>&lt;Suspense&gt;</code> 경계가 더 높은 나무에서 나중에 UI를 대체하면 사용자가 컴포넌트를 열 때의 추락으로 감싸는 것이 좋습니다.</p>
</blockquote>
<p>예는 <code>loading</code> 또는 <code>ssr: false</code>를 설정하지 않습니다. 옵션으로 <code>next/dynamic</code>는 <code>loading</code>과 함께 컴포넌트 주위에 자체 <code>&lt;Suspense&gt;</code> 경계를 렌더링합니다. React는 그 fallback을 즉시 표시하고 중단된 내용의 다음 배치로 컴포넌트를 나타냅니다. React space this reveals apart so content doesn't appear piece by piece, 이는 컴포넌트가 코드 로드보다 나중에 표시할 수 있다는 것을 의미한다. 타이밍을 위한 스스펜스 동굴을 보십시오. <a href="https://react.dev/reference/react/Suspense#caveats">↗ Suspense caveats</a></p>
<p>상호 작용이 서버 렌더링의 일부가 아니라면, ssr가 필요하지 않습니다. false는 윈도우 또는 문서를 읽는 모듈에 따라도 윈도우 또는 문서에 따라 달라집니다. 게이트가 미리 설치 중에 열 수 있다면, 컴포넌트는 다른 서버에서 렌더링합니다. 게이트에 관계없이 서버 렌더링에서 유지하려면 브라우저에서만 렌더링 컴포넌트를 참조하십시오. <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">↗ 브라우저에서만 렌더링 구성</a></p>
<h3 id="preloading-before-interaction">상호 작용하기 전에 사전 로드</h3>
<p>컴포넌트가 열릴 가능성이있을 때 상호 작용을 앞서로드하여 대기없이 나타납니다.</p>
<p>숨겨진 <a href="https://react.dev/reference/react/Activity">&lt;Activity&gt;</a> 내부의 컴포넌트을 렌더링합니다. React는, 코드를 로드하고, 모드가 표시될 때 컴포넌트를 보여줍니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { Activity, useState } from 'react'
import dynamic from 'next/dynamic'

const ReplyBox = dynamic(() =&gt; import('../components/reply-box'))

export default function Page() {
  const [open, setOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setOpen(true)}&gt;Reply&lt;/button&gt;
      &lt;Activity mode={open ? 'visible' : 'hidden'}&gt;
        &lt;ReplyBox /&gt;
      &lt;/Activity&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>코드는 모든 방문에 다운로드, 페이지의 수 하이드레이션물 후, 또는 사용자가 컴포넌트를 열지 여부.</p>
<p>사용자가 의도적으로 표시 할 때 코드를 다운로드하려면 다운로드를 시작하거나 트리거를 집중할 때. 사전로드와 <code>next/dynamic</code> 사이의 하나의 로더 기능을 공유하십시오.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { startTransition, useState } from 'react'
import dynamic from 'next/dynamic'

const loadReplyBox = () =&gt; import('../components/reply-box')
const ReplyBox = dynamic(loadReplyBox)

export default function Page() {
  const [open, setOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button
        onMouseEnter={loadReplyBox}
        onFocus={loadReplyBox}
        onClick={() =&gt; startTransition(() =&gt; setOpen(true))}
      &gt;
        Reply
      &lt;/button&gt;
      {open &amp;&amp; &lt;ReplyBox /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p>동일한 로더는 페이지 부하 후, 예를 들어, 다른 순간에서 실행할 수 있습니다. <code>setTimeout</code>에서 전화하거나 <a href="https://developer.mozilla.org/docs/Web/API/Window/requestIdleCallback">requestIdleCallback</a> 브라우저에서 지원하십시오.</p>
<h3 id="importing-named-exports">Named Exports를 가져오기하는 것</h3>
<p>역동적으로 이름을 내보내기 위해 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/import">import()</a> 기능으로 돌아온 Promise에서 반환 할 수 있습니다.</p>
<pre data-lang='jsx title="components/hello.js"'><code>'use client'

export function Hello() {
  return &lt;p&gt;Hello!&lt;/p&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import dynamic from 'next/dynamic'

const ClientComponent = dynamic(() =&gt;
  import('../components/hello').then((mod) =&gt; mod.Hello)
)</code></pre>
<h2 id="magic-comments">Magic 댓글</h2>
<p>Next.js는 동적 가져오기이 번들러 처리하는 방법을 제어하는 마법의 의견을 지원합니다. 이 의견은 동적 <code>import()</code>, <code>require()</code>, <code>require.resolve()</code>, <code>new Worker()</code> 및 <code>new URL()</code> 표현과 함께 작동합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Magic 주석은 정적 <code>import</code> 문 (<code>import x from 'y'</code>)과 작동하지 않습니다. 그들은 동적 표현만으로 작동합니다.</p>
</blockquote>
<h3 id="webpackignore--turbopackignore"><code>webpackIgnore</code> / TurbopackIgnore</h3>
<p>이 의견은 동적 가져오기을 묶는 것을 건너뛰기 위하여. 가져오기 표현은 산출에 있는 것과 같이, runtime-only 단위를 위해 유용한 남겨질 것입니다:</p>
<pre data-lang="js"><code>// Skip bundling - import happens at runtime
const runtime = await import(/* webpackIgnore: true */ 'runtime-module')

// Turbopack-specific variant
const plugin = await import(/* turbopackIgnore: true */ pluginPath)

// Also works with require
const mod = require(/* webpackIgnore: true */ 'runtime-module')</code></pre>
<h3 id="turbopackoptional-turbopack-only"><code>turbopackOptional</code> (터보팩 전용)</h3>
<p>모듈이 존재하지 않을 때 오류를 억제하는이 코멘트를 사용합니다. import는 모듈이 누락된 경우 runtime에서 여전히 throw됩니다.</p>
<pre data-lang="js"><code>// No build error if './optional-feature' doesn't exist
// Runtime will throw MODULE_NOT_FOUND if executed
const feature = await import(/* turbopackOptional: true */ './optional-feature')

// Also works with require
const mod = require(/* turbopackOptional: true */ './optional-module')</code></pre>
<p>이것은 유용하다:</p>
<ul>
<li>설치되지 않을 수 있는 조건부 기능</li>
<li>모듈이 선택되는 플러그인 시스템</li>
<li>몇몇 파일이 아직 존재하지 않을 수 있는 Gradual migrations</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>webpackOptional</code>은 지원되지 않습니다. 대신 <code>turbopackOptional</code>를 Turbopack을 사용할 때 사용하십시오.</p>
</blockquote>
<h3 id="new-url-and-new-worker"><code>new URL()</code> 및 <code>new Worker()</code></h3>
<p>Turbopack은 프로젝트의 파일에 대한 참조로 <code>new URL('./file', import.meta.url)</code>을 취급합니다. 그것은 빌드 출력에 해당 파일을 포함하고 URL을 점에 씁니다. <code>new Worker(new URL(...))</code>의 경우, 그것은 또한 노동자 스크립트를 묶습니다.</p>
<p>단일 표현을 선택하려면 첫 번째 인수 전에 마법의 의견을 배치하십시오. <code>turbopackIgnore</code>로 Turbopack은 표현식을 작성한 것처럼 나타낸다. 따라서 파일은 출력에 포함되거나 빌드 시간에 체크되어 있지 않다. <code>turbopackOptional</code>로, 해결되지 않은 파일이 빌드 오류를 발생시키지 않습니다. 이 경로가 runtime에만 알려져있을 때 유용합니다. 또는 파일은 소스의 일부가 아닙니다.</p>
<pre data-lang="js"><code>// Resolved at runtime, the file is not included in the build output
const url = new URL(/* turbopackIgnore: true */ './data.txt', import.meta.url)

// No build error if './maybe-missing.txt' doesn't exist
const optional = new URL(
  /* turbopackOptional: true */ './maybe-missing.txt',
  import.meta.url
)

// The worker script is not bundled
const worker = new Worker(
  /* turbopackIgnore: true */ new URL('./worker.js', import.meta.url)
)</code></pre>
<p><code>new Worker()</code>의 의견은 노동자에게만 적용됩니다. 둥지 <code>new URL()</code>는 여전히 <code>./worker.js</code>를 자체 의견이 있는 경우 자산으로 포함합니다.</p>
`,
  en: `<p><a href="https://developer.mozilla.org/docs/Web/Performance/Lazy_loading">Lazy loading</a> in Next.js helps improve the initial loading performance of an application by decreasing the amount of JavaScript needed to render a route.</p>
<p>It allows you to defer loading of <strong>Client Components</strong> and imported libraries, and only include them in the client bundle when they're needed. For example, you might want to defer loading a modal until a user clicks to open it.</p>
<p>There are two ways you can implement lazy loading in Next.js:</p>
<ol>
<li>Using <a href="#/docs/app/guides/lazy-loading#nextdynamic">Dynamic Imports</a> with <code>next/dynamic</code></li>
<li>Using <a href="https://react.dev/reference/react/lazy"><code>React.lazy()</code></a> with <a href="https://react.dev/reference/react/Suspense">Suspense</a></li>
</ol>
<p>By default, Server Components are automatically <a href="https://developer.mozilla.org/docs/Glossary/Code_splitting">code split</a>, and you can use <a href="#/docs/app/guides/streaming">streaming</a> to progressively send pieces of UI from the server to the client. Lazy loading applies to Client Components.</p>
<h2 id="nextdynamic"><code>next/dynamic</code></h2>
<p><code>next/dynamic</code> is a composite of <a href="https://react.dev/reference/react/lazy"><code>React.lazy()</code></a> and <a href="https://react.dev/reference/react/Suspense">Suspense</a>. It behaves the same way in the <code>app</code> and <code>pages</code> directories to allow for incremental migration.</p>
<h2 id="choosing-what-to-lazy-load">Choosing what to lazy load</h2>
<p>Next.js already splits Client Component code by route, so a route loads the code for the components it renders. Lazy loading splits code within a route. Use it for UI that is not on screen when the page first loads, such as a modal that opens on a click, so its code is requested separately from the rest of the route.</p>
<p>Each lazy loaded component adds a network request, and requests carry overhead even when the file is small. Lazy load code that is large or that few visitors need, and import small components normally. To learn how Next.js balances the number of requests against download size, see <a href="https://nextjs.org/blog/turbopack-chunking">How Turbopack chunks your JavaScript</a>.</p>
<table>
<thead>
<tr>
<th>The component is</th>
<th>Approach</th>
</tr>
</thead>
<tbody><tr>
<td>Visible when the page loads</td>
<td>Import it normally, so it is prerendered with the page</td>
</tr>
<tr>
<td>Visible when the page loads, but can only render in the browser</td>
<td><a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser"><code>use(browser())</code></a> inside <code>&lt;Suspense&gt;</code></td>
</tr>
<tr>
<td>Likely to be opened, such as a reply box or the next tab</td>
<td><a href="#/docs/app/guides/lazy-loading#preloading-before-interaction">Preload it before the interaction</a></td>
</tr>
<tr>
<td>Opened by few visitors, such as a modal or a chat box</td>
<td><a href="#/docs/app/guides/lazy-loading#loading-on-interaction">Load it on interaction</a></td>
</tr>
<tr>
<td>Visible when the page loads, and built on a module that reads <code>window</code> or <code>document</code> when imported</td>
<td><a href="#/docs/app/guides/lazy-loading#skipping-ssr"><code>next/dynamic</code> with <code>ssr: false</code></a></td>
</tr>
</tbody></table>
<p>Whether to preload depends on how often visitors open the component. Use your analytics to decide.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>A component that renders only after an interaction, or from state that exists only in the browser, is not part of prerendering. It stays out of the server render without <code>use(browser())</code> or <code>ssr: false</code>.</li>
<li>To guarantee that a component renders only in the browser, however it is gated, see <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">Rendering components only in the browser</a>.</li>
<li>With <code>loading</code> or <code>ssr: false</code>, <code>next/dynamic</code> renders its own <code>&lt;Suspense&gt;</code> boundary around the component and uses <code>loading</code> as the fallback, so you don't add one yourself. React reveals content behind a fallback with its next batch of suspended content, so set these options when you want a placeholder.</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="importing-client-components">Importing Client Components</h3>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'

// Client Components:
const ComponentA = dynamic(() =&gt; import('../components/A'))
const ComponentB = dynamic(() =&gt; import('../components/B'))
const ComponentC = dynamic(() =&gt; import('../components/C'), { ssr: false })

export default function ClientComponentExample() {
  const [showMore, setShowMore] = useState(false)

  return (
    &lt;div&gt;
      {/* Load immediately, but in a separate client bundle */}
      &lt;ComponentA /&gt;

      {/* Load on demand, only when/if the condition is met */}
      {showMore &amp;&amp; &lt;ComponentB /&gt;}
      &lt;button onClick={() =&gt; setShowMore(!showMore)}&gt;Toggle&lt;/button&gt;

      {/* Load only on the client side */}
      &lt;ComponentC /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>When a Server Component dynamically imports a Client Component, automatic <a href="https://developer.mozilla.org/docs/Glossary/Code_splitting">code splitting</a> is currently <strong>not</strong> supported.</p>
</blockquote>
<h3 id="skipping-ssr">Skipping SSR</h3>
<p>When using <code>React.lazy()</code> and Suspense, Client Components will be <a href="https://github.com/reactwg/server-components/discussions/4">prerendered</a> (SSR) by default.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>ssr: false</code> option will only work for Client Components, move it into Client Components ensure the client code-splitting working properly.</p>
</blockquote>
<p>To lazy load a Client Component and skip prerendering it, set the <code>ssr</code> option to <code>false</code>. Next.js then leaves the component's module out of the server render, which suits libraries that read <code>window</code> or <code>document</code> when imported:</p>
<pre data-lang="jsx"><code>const ComponentC = dynamic(() =&gt; import('../components/C'), { ssr: false })</code></pre>
<p>To render a component only in the browser without lazy loading its code, see <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">Rendering components only in the browser</a>.</p>
<h3 id="importing-server-components">Importing Server Components</h3>
<p>If you dynamically import a Server Component, only the Client Components that are children of the Server Component will be lazy-loaded - not the Server Component itself.
It will also help preload the static assets such as CSS when you're using it in Server Components.</p>
<pre data-lang='jsx title="app/page.js"'><code>import dynamic from 'next/dynamic'

// Server Component:
const ServerComponent = dynamic(() =&gt; import('../components/ServerComponent'))

export default function ServerComponentExample() {
  return (
    &lt;div&gt;
      &lt;ServerComponent /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>ssr: false</code> option is not supported in Server Components. You will see an error if you try to use it in Server Components.
<code>ssr: false</code> is not allowed with <code>next/dynamic</code> in Server Components. Please move it into a Client Component.</p>
</blockquote>
<h3 id="loading-external-libraries">Loading External Libraries</h3>
<p>External libraries can be loaded on demand using the <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/import"><code>import()</code></a> function. This example uses the external library <code>fuse.js</code> for fuzzy search. The module is only loaded on the client after the user types in the search input.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useState } from 'react'

const names = ['Tim', 'Joe', 'Bel', 'Lee']

export default function Page() {
  const [results, setResults] = useState()

  return (
    &lt;div&gt;
      &lt;input
        type="text"
        placeholder="Search"
        onChange={async (e) =&gt; {
          const { value } = e.currentTarget
          // Dynamically load fuse.js
          const Fuse = (await import('fuse.js')).default
          const fuse = new Fuse(names)

          setResults(fuse.search(value))
        }}
      /&gt;
      &lt;pre&gt;Results: {JSON.stringify(results, null, 2)}&lt;/pre&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="adding-a-custom-loading-component">Adding a custom loading component</h3>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import dynamic from 'next/dynamic'

const WithCustomLoading = dynamic(
  () =&gt; import('../components/WithCustomLoading'),
  {
    loading: () =&gt; &lt;p&gt;Loading...&lt;/p&gt;,
  }
)

export default function Page() {
  return (
    &lt;div&gt;
      {/* The loading component will be rendered while  &lt;WithCustomLoading/&gt; is loading */}
      &lt;WithCustomLoading /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="loading-on-interaction">Loading on interaction</h3>
<p>A component that renders conditionally loads its code the first time it renders, for example when a user opens a chat box. Load it with <code>next/dynamic</code> and update state in a <a href="https://react.dev/reference/react/useTransition">transition</a>. React keeps the current UI on screen until the component is ready, and <code>isPending</code> lets you show that the click registered:</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useState, useTransition } from 'react'
import dynamic from 'next/dynamic'

const ChatBox = dynamic(() =&gt; import('../components/chat-box'))

export default function Page() {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  return (
    &lt;div&gt;
      &lt;button
        disabled={isPending}
        onClick={() =&gt; startTransition(() =&gt; setOpen(true))}
      &gt;
        {isPending ? 'Opening…' : 'Open chat'}
      &lt;/button&gt;
      {open &amp;&amp; &lt;ChatBox /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p>Without a transition, the closest <code>&lt;Suspense&gt;</code> boundary above the component shows its fallback while the code loads.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use a transition even when no boundary is above the component today. Without one, a <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> file or a <code>&lt;Suspense&gt;</code> boundary added higher in the tree later replaces the UI it wraps with its fallback when the user opens the component.</p>
</blockquote>
<p>The example sets neither <code>loading</code> nor <code>ssr: false</code>. With either option, <code>next/dynamic</code> renders its own <code>&lt;Suspense&gt;</code> boundary around the component, with <code>loading</code> as the fallback. React shows that fallback right away and reveals the component with its next batch of suspended content. React spaces these reveals apart so content doesn't appear piece by piece, which means the component can show up later than its code loads. See the <a href="https://react.dev/reference/react/Suspense#caveats">Suspense caveats</a> for the timing.</p>
<p>A component that first renders after an interaction is not part of the server render, so it does not need <code>ssr: false</code>, even when it depends on a module that reads <code>window</code> or <code>document</code> when imported. If the gate can be open during prerendering, the component renders on the server like any other. To keep it out of the server render regardless of the gate, see <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">Rendering components only in the browser</a>.</p>
<h3 id="preloading-before-interaction">Preloading before interaction</h3>
<p>When a component is likely to be opened, load its code ahead of the interaction so it appears without a wait.</p>
<p>Render the component inside a hidden <a href="https://react.dev/reference/react/Activity"><code>&lt;Activity&gt;</code></a>. React prepares hidden content in the background, which loads the code, and shows the component when <code>mode</code> changes to <code>visible</code>:</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { Activity, useState } from 'react'
import dynamic from 'next/dynamic'

const ReplyBox = dynamic(() =&gt; import('../components/reply-box'))

export default function Page() {
  const [open, setOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setOpen(true)}&gt;Reply&lt;/button&gt;
      &lt;Activity mode={open ? 'visible' : 'hidden'}&gt;
        &lt;ReplyBox /&gt;
      &lt;/Activity&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>The code downloads on every visit, shortly after the page hydrates, whether or not the user opens the component.</p>
<p>To download the code only when a user shows intent, start the download when they hover or focus the trigger. Share one loader function between the preload and <code>next/dynamic</code>:</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { startTransition, useState } from 'react'
import dynamic from 'next/dynamic'

const loadReplyBox = () =&gt; import('../components/reply-box')
const ReplyBox = dynamic(loadReplyBox)

export default function Page() {
  const [open, setOpen] = useState(false)

  return (
    &lt;div&gt;
      &lt;button
        onMouseEnter={loadReplyBox}
        onFocus={loadReplyBox}
        onClick={() =&gt; startTransition(() =&gt; setOpen(true))}
      &gt;
        Reply
      &lt;/button&gt;
      {open &amp;&amp; &lt;ReplyBox /&gt;}
    &lt;/div&gt;
  )
}</code></pre>
<p>The same loader can run at other moments, for example shortly after the page loads. Call it from a <code>setTimeout</code>, or from <a href="https://developer.mozilla.org/docs/Web/API/Window/requestIdleCallback"><code>requestIdleCallback</code></a> in browsers that support it.</p>
<h3 id="importing-named-exports">Importing Named Exports</h3>
<p>To dynamically import a named export, you can return it from the Promise returned by <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/import"><code>import()</code></a> function:</p>
<pre data-lang='jsx title="components/hello.js"'><code>'use client'

export function Hello() {
  return &lt;p&gt;Hello!&lt;/p&gt;
}</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import dynamic from 'next/dynamic'

const ClientComponent = dynamic(() =&gt;
  import('../components/hello').then((mod) =&gt; mod.Hello)
)</code></pre>
<h2 id="magic-comments">Magic Comments</h2>
<p>Next.js supports magic comments to control how dynamic imports are handled by the bundler. These comments work with dynamic <code>import()</code>, <code>require()</code>, <code>require.resolve()</code>, <code>new Worker()</code>, and <code>new URL()</code> expressions.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Magic comments do not work with static <code>import</code> statements (<code>import x from 'y'</code>). They only work with dynamic expressions.</p>
</blockquote>
<h3 id="webpackignore--turbopackignore"><code>webpackIgnore</code> / <code>turbopackIgnore</code></h3>
<p>Use these comments to skip bundling a dynamic import. The import expression will be left as-is in the output, useful for runtime-only modules:</p>
<pre data-lang="js"><code>// Skip bundling - import happens at runtime
const runtime = await import(/* webpackIgnore: true */ 'runtime-module')

// Turbopack-specific variant
const plugin = await import(/* turbopackIgnore: true */ pluginPath)

// Also works with require
const mod = require(/* webpackIgnore: true */ 'runtime-module')</code></pre>
<h3 id="turbopackoptional-turbopack-only"><code>turbopackOptional</code> (Turbopack only)</h3>
<p>Use this comment to suppress build errors when a module might not exist. The import will still throw at runtime if the module is missing:</p>
<pre data-lang="js"><code>// No build error if './optional-feature' doesn't exist
// Runtime will throw MODULE_NOT_FOUND if executed
const feature = await import(/* turbopackOptional: true */ './optional-feature')

// Also works with require
const mod = require(/* turbopackOptional: true */ './optional-module')</code></pre>
<p>This is useful for:</p>
<ul>
<li>Conditional features that may not be installed</li>
<li>Plugin systems where modules are optional</li>
<li>Gradual migrations where some files may not exist yet</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>webpackOptional</code> is not supported. Use <code>turbopackOptional</code> instead when using Turbopack.</p>
</blockquote>
<h3 id="new-url-and-new-worker"><code>new URL()</code> and <code>new Worker()</code></h3>
<p>Turbopack treats <code>new URL('./file', import.meta.url)</code> as a reference to a file in your project. It includes that file in the build output and rewrites the URL to point at it. For <code>new Worker(new URL(...))</code>, it also bundles the worker script.</p>
<p>To opt a single expression out, place a magic comment before the first argument. With <code>turbopackIgnore</code>, Turbopack leaves the expression as written, so the file is not included in the output or checked at build time. With <code>turbopackOptional</code>, a file that can't be resolved does not cause a build error. This is useful when the path is only known at runtime, or the file is not part of your source:</p>
<pre data-lang="js"><code>// Resolved at runtime, the file is not included in the build output
const url = new URL(/* turbopackIgnore: true */ './data.txt', import.meta.url)

// No build error if './maybe-missing.txt' doesn't exist
const optional = new URL(
  /* turbopackOptional: true */ './maybe-missing.txt',
  import.meta.url
)

// The worker script is not bundled
const worker = new Worker(
  /* turbopackIgnore: true */ new URL('./worker.js', import.meta.url)
)</code></pre>
<p>A comment on <code>new Worker()</code> applies to the worker only. The nested <code>new URL()</code> still includes <code>./worker.js</code> as an asset unless it has its own comment.</p>
`
})
