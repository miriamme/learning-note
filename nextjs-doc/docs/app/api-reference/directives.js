registerDocument("/docs/app/api-reference/directives", {
  ko: `<p>다이렉트는 컴파일러와 번들러에게 코드를 치료하는 방법을 알려줄 문자열 리터럴입니다. 자체적으로, 지시어는 일반 문자열처럼 보이지만 Next.js와 React는 그들이 커버하는 코드를 변형시키는 지시로 읽어준다. 지시어는 클라이언트 입력점 또는 서버 함수를 만들 수 있으며, 함수의 또는 컴포넌트의 출력을 캐시할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>지침</th>
<th>정의</th>
<th>효과</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/directives/use-client"><code>'use client'</code></a></td>
<td>React</td>
<td>Server Components의 클라이언트 항목 포인트 생성</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/directives/use-server"><code>'use server'</code></a></td>
<td>React</td>
<td>Server Functions로 서버 측 기능을 노출</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a></td>
<td>Next.js</td>
<td>Caches와 reuses 출력에 따라 코드의 입력</td>
</tr>
</tbody></table>
<p><code>'use cache'</code> 지시어는 <a href="#/docs/app/api-reference/directives/use-cache-remote">'use cache: remote'</a> 및 <a href="#/docs/app/api-reference/directives/use-cache-private">'use cache: private'</a> 변형을 가지고 있다. 캐시된 항목이 저장되는지 제어하기 위해 사용자 지정 캐시 핸들러를 구성한다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ cache handlers</a></p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 개발 및 생산에 컴파일하는 동안 지침을 적용합니다.</p>
<p>오류 오버레이, 지표 및 스택 추적은 생성된 출력보다 소스 파일과 라인에 점입니다.</p>
</blockquote>
<h2 id="where-to-place-a-directive">지시를 배치하는 곳</h2>
<p><code>'use client'</code> 지시어는 파일 상단에 나타나야 하며, 모든 가져오기하기 전에. 모듈이 번들어지기 때문에 전체 모듈에 적용되며, 브라우저에 발송된 파일들을 정의한다. <code>'use client'</code> 인라인을 사용할 수 없다.</p>
<p><code>'use server'</code> 또는 <code>'use cache'</code> 파일을 상단에 배치하여 각 내보내기에 대한 지시를 적용하십시오. 해당 함수에만 적용 할 수 있는 함수의 상단에 지시어를 배치하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/data.ts"'><code>// File-level: applies to every export
'use cache'

export async function getUser(id: string) {
  return { id }
}</code></pre>
<pre data-lang='tsx title="app/user.tsx"'><code>// Function-level: applies to this function only
export async function User() {
  'use cache'
  return &lt;p&gt;User&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/data.js"'><code>// File-level: applies to every export
'use cache'

export async function getUser(id) {
  return { id }
}</code></pre>
<pre data-lang='jsx title="app/user.js"'><code>// Function-level: applies to this function only
export async function User() {
  'use cache'
  return &lt;p&gt;User&lt;/p&gt;
}</code></pre>
<p>서버 모듈의 Declare <code>'use server'</code> 및 <code>'use cache'</code>는 <code>'use client'</code> 모듈에 있지 않습니다.</p>
<p>클라이언트 컴포넌트로 <code>'use server'</code> 또는 <code>'use cache'</code> 기능을 가져 오기 위해 서버 모듈의 상단에 지시어를 배치합니다. 클라이언트 컴포넌트는 서버에서 함수를 호출하는 참조를받습니다.</p>
<p>함수나 컴포넌트에만 적용해야 할 함수 안에서 지시어를 배치한다. 여러 내보내기 함수에 적용해야 할 때, 반복 대신 파일의 상단에 배치한다.</p>
<p>파일 수준 <code>'use server'</code> 또는 <code>'use cache'</code> 지시어에 의해 덮는 모든 내보내기된 기능은 <code>async</code>이어야 합니다.</p>
<h2 id="what-each-directive-requires">각 지시어가 필요한 것</h2>
<p>지시어는 다음과 같은 코드에 규칙을 부과한다:</p>
<ul>
<li><code>'use client'</code>은 서버와 클라이언트 간의 경계로 내보내기을 나타냅니다. 클라이언트 컴포넌트는 경계를 건너는 것이 <a href="https://react.dev/reference/rsc/use-client#serializable-types">serializable</a>이어야합니다. 이벤트 핸들러와 같은 정규 함수는 교차할 수 없지만 Server Functions는 참조로 교차할 수 있습니다.</li>
<li><code>'use server'</code>는 <a href="#/docs/app/glossary#server-function">Server Functions</a>로 덮는 기능을 나타냅니다. 서버 기능은 <code>async</code>이어야 합니다. 클라이언트 컴포넌트에서 호출 할 때, 인수 및 반환 값은 네트워크 전반에 걸쳐 직렬화됩니다. Client Component는 서버에서 함수를 호출하는 참조를 수신하며, 함수의 코드가 아닙니다.</li>
<li><code>'use cache'</code>는 기능 또는 컴포넌트의 출력을 캐시하여 입력을 기반으로합니다. 의거한 기능 및 컴포넌트은 <code>async</code>이어야 합니다. 그들의 인수와 반환 값은 serializable이어야하며, 검사하지 않고 캐시 코드가 패스를 통과하는 비 직렬화 된 값을 제외하고는 안됩니다. 의거 코드는 <code>cookies()</code>, <code>headers()</code>, <code>searchParams</code>와 같은 요청 시간 API를 직접 읽을 수 없습니다.</li>
</ul>
<p>페이지 또는 레이아웃 파일의 상단에 <code>'use cache'</code>, <code>generateMetadata</code> 및 <code>generateStaticParams</code>와 같은 내보내기 된 기능 <code>async</code>이어야합니다.</p>
<h2 id="placement-decides-what-you-cache">배치는 당신이 캐시하는 것을 결정합니다</h2>
<p><code>'use cache'</code>로, 배치는 캐시 항목의 범위를 결정합니다. 페이지 상단의 지시어는 페이지의 출력과 컴포넌트를 가져올 수 있다. data 함수의 함수의 결과만 캐시에 동일한 지시어를 사용한다. 하나의 데이터 요청이 비싼 작업을 수행 할 때, 페이지 대신 함수를 캐시.</p>
<p><a href="#/docs/app/api-reference/directives/use-cache-remote">'use cache: remote'</a>로, 원격 캐시 핸들러 매장 항목. 더 큰 항목은 저장 및 네트워크 비용을 증가 할 수 있습니다.</p>
<ul>
<li>캐시를 사용: 개인: "<a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>" 지시어를 사용하여 runtime request APIs에 접근하는 함수를 캐시하는 방법을 알아보세요.</li>
<li>캐시를 사용: 원격: 원격 캐시를 사용하는 방법을 알아내기: 원격" persistent를 위한 지시, 원격 캐시 핸들러를 사용하여 공유 캐싱. <a href="#/docs/app/api-reference/directives/use-cache-remote">↗ 사용 캐시: 리모트</a></li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li>클라이언트를 사용한다: 클라이언트 지시어를 사용하여 클라이언트에 컴포넌트를 렌더링하는 방법을 알아봅시다. <a href="#/docs/app/api-reference/directives/use-client">↗ 고객 지원</a></li>
<li>server: <a href="#/docs/app/api-reference/directives/use-server">use server</a> 지시어를 사용하여 서버에서 코드를 실행하는 방법을 알아봅니다.</li>
</ul>
`,
  en: `<p>Directives are string literals that tell the compiler and bundler how to treat the code around them. On their own, directives look like plain strings, but Next.js and React read them as instructions that transform the code they cover. A directive can create a client entry point or a Server Function, or cache a function's or component's output.</p>
<table>
<thead>
<tr>
<th>Directive</th>
<th>Defined by</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/directives/use-client"><code>'use client'</code></a></td>
<td>React</td>
<td>Creates a client entry point from Server Components</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/directives/use-server"><code>'use server'</code></a></td>
<td>React</td>
<td>Exposes server-side functions as Server Functions</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a></td>
<td>Next.js</td>
<td>Caches and reuses output based on the code's inputs</td>
</tr>
</tbody></table>
<p>The <code>'use cache'</code> directive also has <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>'use cache: remote'</code></a> and <a href="#/docs/app/api-reference/directives/use-cache-private"><code>'use cache: private'</code></a> variants. Configure custom <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cache handlers</a> to control where cached entries are stored.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js applies directives during compilation in both development and production.</p>
<p>The error overlay, indicators, and stack traces point to your source file and line rather than the generated output.</p>
</blockquote>
<h2 id="where-to-place-a-directive">Where to place a directive</h2>
<p>The <code>'use client'</code> directive must appear at the top of a file, before any imports. It applies to the entire module and defines a file-wide boundary because the module is bundled and shipped to the browser. You cannot use <code>'use client'</code> inline.</p>
<p>Place <code>'use server'</code> or <code>'use cache'</code> at the top of a file to apply the directive to every export. Place either directive at the top of a function to apply it only to that function.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/data.ts"'><code>// File-level: applies to every export
'use cache'

export async function getUser(id: string) {
  return { id }
}</code></pre>
<pre data-lang='tsx title="app/user.tsx"'><code>// Function-level: applies to this function only
export async function User() {
  'use cache'
  return &lt;p&gt;User&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/data.js"'><code>// File-level: applies to every export
'use cache'

export async function getUser(id) {
  return { id }
}</code></pre>
<pre data-lang='jsx title="app/user.js"'><code>// Function-level: applies to this function only
export async function User() {
  'use cache'
  return &lt;p&gt;User&lt;/p&gt;
}</code></pre>
<p>Declare <code>'use server'</code> and <code>'use cache'</code> in server modules, not in a <code>'use client'</code> module.</p>
<p>To import a <code>'use server'</code> or <code>'use cache'</code> function into a Client Component, place the directive at the top of the server module. The Client Component receives a reference that invokes the function on the server.</p>
<p>Place the directive inside a function when it should apply only to that function or component. When it should apply to several exported functions, place it at the top of the file instead of repeating it.</p>
<p>Every exported function covered by a file-level <code>'use server'</code> or <code>'use cache'</code> directive must be <code>async</code>.</p>
<h2 id="what-each-directive-requires">What each directive requires</h2>
<p>A directive imposes rules on the code it covers:</p>
<ul>
<li><strong><code>'use client'</code></strong> marks its exports as the boundary between server and client. Client Component props that cross the boundary must be <a href="https://react.dev/reference/rsc/use-client#serializable-types">serializable</a>. Ordinary functions, such as event handlers, cannot cross, but Server Functions can cross as references.</li>
<li><strong><code>'use server'</code></strong> marks the functions it covers as <a href="#/docs/app/glossary#server-function">Server Functions</a>. Server Functions must be <code>async</code>. When invoked from a Client Component, their arguments and return values are serialized across the network. The Client Component receives a reference that invokes the function on the server, not the function's code.</li>
<li><strong><code>'use cache'</code></strong> caches the output of the functions or components it covers based on their inputs. Cached functions and components must be <code>async</code>. Their arguments and return values must be serializable, except for non-serializable values that the cached code passes through without inspecting. Cached code cannot read request-time APIs like <code>cookies()</code>, <code>headers()</code>, or <code>searchParams</code> directly.</li>
</ul>
<p>With <code>'use cache'</code> at the top of a page or layout file, exported functions such as <code>generateMetadata</code> and <code>generateStaticParams</code> must be <code>async</code>.</p>
<h2 id="placement-decides-what-you-cache">Placement decides what you cache</h2>
<p>With <code>'use cache'</code>, placement determines the scope of a cache entry. A directive at the top of a page caches the page's output and the components it imports. The same directive inside a data function caches only that function's result. When one data request performs the expensive work, cache that function instead of the page.</p>
<p>With <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>'use cache: remote'</code></a>, a remote cache handler stores entries. Larger entries can increase storage and network costs.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>: Learn how to use the "use cache: private" directive to cache functions that access runtime request APIs.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>: Learn how to use the "use cache: remote" directive for persistent, shared caching using remote cache handlers.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/directives/use-client">use client</a>: Learn how to use the use client directive to render a component on the client.</li>
<li><a href="#/docs/app/api-reference/directives/use-server">use server</a>: Learn how to use the use server directive to execute code on the server.</li>
</ul>
`
})
