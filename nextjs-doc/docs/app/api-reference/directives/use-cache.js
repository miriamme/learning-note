registerDocument("/docs/app/api-reference/directives/use-cache", {
  ko: `<p><code>use cache</code> 지시어는 경로를 표시할 수 있도록, React 컴포넌트 또는 캐시할 수 있는 함수를 지정할 수 있습니다. 파일의 상단에 사용 될 수 있다 파일에 모든 내보내기이 캐시되어야 하는, 또는 기능의 상단에 인라인 또는 컴포넌트 반환 값 캐시. <code>use cache</code>을 사용하는 기능과 컴포넌트는 동기화해야 합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>쿠키나 헤더를 사용하려면, 캐시된 범위 밖에서 읽어서 값을 인수로 전달합니다. 이것은 선호한 패턴입니다.</li>
<li>in-memory 캐시가 런타임 데이터에 충분하지 않다면 <a href="#/docs/app/api-reference/directives/use-cache-remote">'use cache: remote'</a>은 플랫폼이 전용 캐시 핸들러를 제공 할 수 있지만 캐시를 확인하고 일반적으로 incurs 플랫폼 수수료를 확인하기 위해 네트워크 왕복을 요구합니다.</li>
<li>준수 요구 사항 또는 실행 시간 데이터를 <code>use cache</code> 범위에 전달할 수 없으면 <a href="#/docs/app/api-reference/directives/use-cache-private">'use cache: private'</a>를 참조하십시오.</li>
</ul>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>use cache</code>은 캐시 컴포넌트 기능입니다. 이를 활성화하려면 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a> 파일을 <code>next.config.ts</code> 파일에 추가하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p>그런 다음, 기능, 컴포넌트 또는 파일 수준에서 <code>use cache</code>을 추가하십시오. 그 결과 및 컴포넌트는 동기화해야 합니다.</p>
<pre data-lang="tsx"><code>// Function level
export async function getData() {
  'use cache'
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}

// Component level
export async function MyComponent() {
  'use cache'
  return &lt;&gt;&lt;/&gt;
}</code></pre>
<p>파일 수준에서 사용될 때, 각 내보내기한 기능은 캐시한 기능이고 또한 async이어야 합니다:</p>
<pre data-lang="tsx"><code>// File level
'use cache'

export default async function Page() {
  // ...
}</code></pre>
<h2 id="how-use-cache-works"><code>use cache</code>의 작동 원리</h2>
<h3 id="cache-keys">캐시 키</h3>
<p>캐시 입력의 키는 입력의 직렬화 된 버전을 사용하여 생성됩니다.</p>
<ol>
<li>Function ID - codebase의 함수 위치 및 서명의 안전한 해시</li>
<li>Serializable 인수 - props (component) 또는 함수 인수</li>
<li>구현 - 캐시 함수의 모듈의 해시와 모듈은 Next.js 버전과 함께 가져 오기를 나타냅니다. 그 코드를 편집하거나 Next.js를 업그레이드하면 함수의 캐시 항목이 유효하게됩니다.</li>
<li>Runtime 환경 변수 - 환경 변수의 값의 해시는 실행시에 캐시 된 코드를 읽습니다.</li>
<li>HMR는 해시 (개발 전용)을 새로 고침 - 핫 모듈 교체에 캐시를 유효성</li>
</ol>
<p>Next.js는 Turbopack을 사용하여 생산 빌드에서 구현 해시를 계산합니다. 개발, 웹팩, 또는 캐시된 코드가 <code>process.env</code>를 읽을 때, 이는 분석되지 않는 방식 (예를 들어, <code>process.env[key]</code>), 키에는 구현 해시 및 환경 변수의 구조 ID가 포함되어 있으므로 새로운 빌드는 모든 캐시 항목을 잘못합니다. deployId가 구성되면 캐시 키 목적으로 빌드 ID를 무시합니다. <a href="#/docs/app/api-reference/config/next-config-js/deploymentId">↗ deploymentId</a></p>
<p>캐시 함수는 외부 범위에서 변수를 참조할 때, 이러한 변수는 자동으로 캡처하고 인수로 바인딩되며 캐시 키의 일부를 만듭니다.</p>
<pre data-lang='tsx title="lib/data.ts"'><code>async function Component({ userId }: { userId: string }) {
  const getData = async (filter: string) =&gt; {
    'use cache'
    // Cache key includes both userId (from closure) and filter (argument)
    const res = await fetch(
      \`https://api.example.com/users/\${userId}/data?filter=\${filter}\`
    )
    return res.json()
  }

  return getData('active')
}</code></pre>
<p>위의 스니펫에서 <code>userId</code>은 외부 범위에서 캡처하고 <code>filter</code>는 인수로 전달되므로 <code>getData</code> 기능의 캐시 키의 일부가됩니다. 즉, 다른 사용자와 <code>filter</code> 조합이 별도의 캐시 항목을 가질 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>캐시 함수가 root 매개변수를 읽을 때, 실제로 읽는 것은 캐시 키의 일부가됩니다. <a href="#/docs/app/api-reference/functions/next-root-params">↗ root parameters</a></p>
</blockquote>
<h3 id="cache-output">캐시 출력</h3>
<p>캐시된 기능은 동일한 입력을 위해 동일한 산출을 일으킵니다. 입력의 주어진 세트를 가진 첫번째 호출은 기능 몸을 실행하고 그것의 산출을 저장합니다. 같은 입력으로 나중에 호출하면 렌더링 패스 내에서 출력, 요청을 가로 질러, 항목이 지속되는 것과 같이.</p>
<p>출력은 캐시 핸들러에 의해 저장되며, 기본적으로 메모리에 저장되며, 유효하지 않을 때까지 지속됩니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ cache handler</a> <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">↗ in memory</a> <a href="#/docs/app/api-reference/directives/use-cache#revalidation">↗ revalidate</a></p>
<pre data-lang='tsx title="lib/orders.ts"'><code>import { cacheLife } from 'next/cache'

export async function getOrderSummary(accountId: string) {
  'use cache'
  cacheLife('hours')

  const orders = await getOrders(accountId)
  const totals = await getOrderTotals(accountId)

  return { orders, totals }
}

export async function getOrders(accountId: string) {
  'use cache'
  cacheLife('hours')

  return db.orders.findMany({ where: { accountId } })
}

export async function getOrderTotals(accountId: string) {
  return db.orders.aggregate({ where: { accountId }, _sum: { amount: true } })
}</code></pre>
<p>위의 예에서, 각 <code>accountId</code>은 <code>getOrderSummary</code>에 대한 자체 항목이 있으며 직렬 <code>{ orders, totals }</code> 객체를 반환합니다. <code>getOrders</code>에 통화는 자신의 항목이 있으며, 동일한 <code>accountId</code>에 의해 키워집니다. 초기 통화가 요약하거나 직접 입력하면 이미 하나 채워진 <code>db.orders.findMany</code>는 실행되지 않으며 그 주문은 요약 출력의 일부가됩니다. 내부 수명이 주변의 입장에 영향을 미치는 방법에 대한 둥지 캐싱 행동을 참조하십시오. <a href="#/docs/app/api-reference/functions/cacheLife#nested-caching-behavior">↗ nested caching behavior</a></p>
<p><code>getOrderTotals</code>이 캐시되지 않는 참고. 애플리케이션의 다른 부분을 읽을 수 있도록 내보내기 때문에 신선한 총을 uncached 범위에 읽을 수 있습니다. <code>getOrderSummary</code> 내부, 비록, 총 쿼리는 <code>'hours'</code> 평생 설정에 따라 실행할 때만 실행됩니다.</p>
<p>Cache 컴포넌트로, 미리 렌더링을 채우고,이 출력은 경로의 정적 쉘에 기여하고 그것의 <a href="#/docs/app/getting-started/caching#prefetching">prefetch</a>에 기여할 수 있습니다. 캐시 수명은 너무 짧은 저장을 안전하게 대신 요청 시간에 해결 구멍. 임계값에 대한 사전 정의 동작을 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a> <a href="#/docs/app/getting-started/caching#prerendering">↗ static shell</a> <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ prerendering behavior</a></p>
<h2 id="serialization">일련화</h2>
<p>기능 및 반환 값에 대한 Arguments는 serializable이어야합니다.</p>
<p>완전한 참고를 위해, 보십시오:</p>
<ul>
<li>Serializable 인수 - React Server 컴포넌트 serialization 사용 <a href="https://react.dev/reference/rsc/use-server#serializable-parameters-and-return-values">↗ Serializable arguments</a></li>
<li>Serializable Return type - React 클라이언트 컴포넌트 serialization 사용 <a href="https://react.dev/reference/rsc/use-client#serializable-types">↗ Serializable return types</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>Arguments와 반환 값은 다른 serialization 체계를 이용합니다. Server Component serialization (변환자용)는 Client Component serialization (반환 값용)보다 더 제한적입니다. JSX 엘리먼트를 반환할 수 있지만, pass-through 패턴을 사용하지 않는 인수로 허용할 수 없습니다.</p>
</blockquote>
<h3 id="supported-types">지원 유형</h3>
<p><strong>Arguments:</strong></p>
<ul>
<li>원시: <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code></li>
<li>일반 객체: <code>{ key: value }</code></li>
<li>배열: <code>[1, 2, 3]</code></li>
<li>날짜, 지도, 세트, TypedArrays, ArrayBuffers</li>
<li>React 엘리먼트(Pass-through only)</li>
</ul>
<p>반환 값</p>
<ul>
<li>인수와 동일, JSX 요소 플러스</li>
</ul>
<h3 id="unsupported-types">지원되지 않은 유형</h3>
<ul>
<li>Class 인스턴스</li>
<li>Functions (Pass-through 제외)</li>
<li>Symbols, WeakMaps, WeakSets</li>
<li>URL 인스턴스</li>
</ul>
<pre data-lang='tsx title="app/components/user-card.tsx"'><code>// Valid - primitives and plain objects
async function UserCard({
  id,
  config,
}: {
  id: string
  config: { theme: string }
}) {
  'use cache'
  return &lt;div&gt;{id}&lt;/div&gt;
}

// Invalid - class instance
async function UserProfile({ user }: { user: UserClass }) {
  'use cache'
  // Error: Cannot serialize class instance
  return &lt;div&gt;{user.name}&lt;/div&gt;
}</code></pre>
<h3 id="pass-through-non-serializable-arguments">Pass-through (비 직렬 인수)</h3>
<p>비동기적인 가치를 사용할 수 있습니다. 즉, 이를 통해 <code>children</code>과 Server Actions를 구성할 수 있습니다.</p>
<pre data-lang='tsx title="app/components/cached-wrapper.tsx"'><code>async function CachedWrapper({ children }: { children: ReactNode }) {
  'use cache'
  // Don't read or modify children - just pass it through
  return (
    &lt;div className="wrapper"&gt;
      &lt;header&gt;Cached Header&lt;/header&gt;
      {children}
    &lt;/div&gt;
  )
}

// Usage: children can be dynamic
export default function Page() {
  return (
    &lt;CachedWrapper&gt;
      &lt;DynamicComponent /&gt; {/* Not cached, passed through */}
    &lt;/CachedWrapper&gt;
  )
}</code></pre>
<p>캐시된 컴포넌트를 통해 Server Actions를 전달할 수 있습니다.</p>
<pre data-lang='tsx title="app/components/cached-form.tsx"'><code>async function CachedForm({ action }: { action: () =&gt; Promise&lt;void&gt; }) {
  'use cache'
  // Don't call action here - just pass it through
  return &lt;form action={action}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<h3 id="thrown-errors">Thrown 오류</h3>
<p>오류는 캐시된 함수 내부에 버려진 연속화 경계, 심지어 서버에서 다른 함수에 의해 붙잡을 때. 콜러는 재건축된 오류를 받습니다. <code>code</code> 또는 <code>status</code>와 같은 사용자 정의 오류 클래스 및 속성은 보존되지 않습니다. <code>error instanceof CustomError</code> 실패와 같은 검사를 확인하십시오.</p>
<p>개발에서 오류는 원래 <code>name</code>, <code>message</code> 및 디버깅을 위해 스택을 유지합니다. 생산에서 원래 <code>name</code> 및 <code>message</code>는 일반적인 오류로 대체되며 <code>digest</code>는 서버 로그의 원래 오류로 분리되어 있습니다.</p>
<p>예상 실패를 위해, <code>{ ok: false, code: 'NOT_FOUND' }</code>과 같은 serializable 가치를 돌려, 분기는 콜러에 반환 값. <a href="#/docs/app/getting-started/error-handling#handling-expected-errors">↗ expected failures</a></p>
<h2 id="constraints">제약</h2>
<p>의거한 기능은 격리된 환경에서 실행됩니다. 다음의 제약은 캐시 행동이 예측할 수 있고 안전합니다.</p>
<h3 id="request-time-apis">Request-time API</h3>
<p>의거한 기능 및 컴포넌트는 <code>cookies()</code>, <code>headers()</code> 또는 <code>searchParams</code>과 같은 실행 시간 API에 액세스 할 수 없으며 제한은 통화 스택을 따릅니다. 이 중 하나를 읽는 데 도움이되는 캐시 된 함수는 <a href="https://nextjs.org/docs/messages/next-request-in-use-cache">next-request-in-use-cache</a> 오류와 같은 방법을 실패합니다. 동적인 렌더링 경로에 이 표면이 경로가 실행될 때, 그래서 <code>next build</code>를 통과하고 <code>next start</code>의 밑에 실패할 수 있습니다. 캐시된 범위 밖에서 이러한 값을 읽고 인수로 전달하십시오.</p>
<h3 id="runtime-caching-considerations">Runtime 캐싱 고려 사항</h3>
<p><code>use cache</code>은 정적 쉘에 uncached 데이터를 포함하도록 설계되었지만, in-memory LRU (Least 최근에 사용) 저장을 사용하여 런타임에서 데이터를 캐시 할 수 있습니다.</p>
<p>기본 in-memory 핸들러와 함께, runtime 캐시 동작은 호스팅 환경에 따라 달라집니다.</p>
<table>
<thead>
<tr>
<th>- 연혁</th>
<th>Runtime Caching Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Serverless</strong></td>
<td>Cache 항목은 일반적으로 요청 (각 요청은 다른 인스턴스가 될 수 있음) 또는 재 유효성에 따라 persist하지 않습니다. 빌드 타임 캐싱은 일반적으로 작동합니다.</td>
</tr>
<tr>
<td><strong>Self-hosted</strong></td>
<td>요청을 통해 캐시 항목 persist. <a href="#/docs/app/api-reference/config/next-config-js/cacheMaxMemorySize">cacheMaxMemorySize</a>을 사용하여 캐시 크기를 제어하십시오.</td>
</tr>
</tbody></table>
<p>예를 들어, 서버 환경에서 두 페이지가 공유 한 캐시 된 함수는 각 정적 쉘의 유효성, 지속적 메모리를 가진 자체 호스팅 또는 환경에서는 캐시 된 출력이 여전히 신선하다면 재사용됩니다.</p>
<p>서버 인스턴스의 태그가 유효하지 않은 경우, <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a>을 참조하십시오.</p>
<p>호스팅 제공 업체는 기본 캐시 핸들러를 대체 할 수 있으며, 일부 실행시 <code>use cache</code> 출력을 저장하지 않습니다. 우선순위에 따른 값은 여전히 나중에 요청으로 재사용되지만, 요청 시간에 따른 값은 아닙니다. 호스팅 공급자의 실행 시간 캐싱 행동에 대한 문서 확인.</p>
<p>기본 in-memory 캐시가 충분하지 않다면, 또는 공급자는 실행 시간 출력을 저장하지 않습니다. 플랫폼이 전용 캐시 핸들러를 제공 할 수 있도록 <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>을 고려하십시오 (Redis 또는 KV 데이터베이스와 동일). 이 도움말은 데이터 소스에 대한 조회수를 줄이지 않고 총 트래픽에 스케일을 갖지 못합니다. 비용이 들지만 (저장, 네트워크 대기 시간, 플랫폼 수수료).</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>기본적으로 메모리 핸들러로 Serverless 인스턴스는 ephemeral이므로 <code>use cache: remote</code>과는 달리 요청 사이에 항목이 재사용되지 않을 수 있습니다. In-memory 항목은 새로운 배포에 손실되며 내구성이 있는 캐시 핸들러의 항목이 재사용될 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache-remote#persistence-across-deploys">배포를 통해 Persistence</a>를 참조하십시오.</p>
</blockquote>
<p>매우 드물게, 준수 요구 사항 또는 코드를 다시 설정할 수 없을 때 <code>use cache</code> 범위에 인수로 실행 시간 데이터를 전달할 수 없습니다, 당신은 <a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>를 필요로 할 수 있습니다.</p>
<h3 id="draft-mode">Draft 모드</h3>
<p><a href="#/docs/app/guides/draft-mode">Draft 모드</a>가 활성화되면 모든 캐시된 기능 및 컴포넌트가 모든 요청에 재 컴파일할 때 결과가 캐시에 저장되지 않습니다. 이 글을 작성하면 텍스트가 항상 신선하게 됩니다.</p>
<p><code>use cache</code> 범위 내에서 <code>isEnabled</code>Mode() 을 읽을 수 있지만, 쿠키() 및 헤더()와 같은 다른 실행 시간 API는 허용되지 않습니다. 권장 패턴에 대한 기능을 캐시하는 실행 시간 값을 참조하십시오. <a href="#/docs/app/api-reference/functions/draft-mode">↗ draftMode()</a> <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">↗ 기능 캐시에 runtime 값을 전달</a></p>
<pre data-lang='tsx title="app/components/content.tsx"'><code>import { draftMode } from 'next/headers'

async function Content() {
  'use cache'

  const { isEnabled } = await draftMode()
  const url = isEnabled
    ? 'https://draft.example.com/content'
    : 'https://production.example.com/content'

  const data = await fetch(url)
  return &lt;article&gt;{/* ... */}&lt;/article&gt;
}</code></pre>
<p>캐싱 지시어 범위 내에서 <code>enable()</code> 또는 <code>disable()</code>를 호출하면 오류를 발생시킵니다. 다이어그램은 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> 또는 <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>에서만 구할 수 있습니다.</p>
<h3 id="reactcache-isolation">React.cache 고립</h3>
<p><a href="https://react.dev/reference/react/cache">React.cache</a>은 <code>use cache</code> 경계 안쪽에 격리된 범위에서 작동합니다. <code>use cache</code> 기능의 <code>React.cache</code>를 통해 저장되는 가치는 그것 안쪽에 눈에 보이지 않습니다.</p>
<p><code>React.cache</code>을 사용할 수 없으므로 <code>use cache</code> 범위로 데이터를 전달할 수 없습니다.</p>
<pre data-lang="tsx"><code>import { cache } from 'react'

const store = cache(() =&gt; ({ current: null as string | null }))

function Parent() {
  const shared = store()
  shared.current = 'value from parent'
  return &lt;Child /&gt;
}

async function Child() {
  'use cache'
  const shared = store()
  // shared.current is null, not 'value from parent'
  // use cache has its own isolated React.cache scope
  return &lt;div&gt;{shared.current}&lt;/div&gt;
}</code></pre>
<p>이 고립은 캐시된 기능을 예측할 수 있는, 각자 달성한 행동을 지킵니다. <code>use cache</code> 범위로 자료를 통과하기 위하여는, 대신 기능 인자를 이용합니다.</p>
<h2 id="use-cache-at-runtime">런타임에 <code>use cache</code></h2>
<p>서버에서 캐시 항목은 in-memory에 저장되며 캐시 라이프 구성에서 재 유효성 및 만료 시간을 존중합니다. 다음.config.js 파일에 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a> 구성으로 캐시 저장을 사용자 정의 할 수 있습니다.</p>
<p>클라이언트에서 서버 캐시의 내용은 <code>stale</code> 시간에 의해 정의된 기간 동안 브라우저의 메모리에 저장됩니다. 클라이언트 라우터는 구성에 관계없이 최소 30 초 <code>stale</code> 시간을 시행합니다.</p>
<p><code>x-nextjs-stale-time</code> 응답 헤더는 서버에서 클라이언트로 캐시 수명을 전달하며 좌표를 보장합니다.</p>
<h2 id="revalidation">Revalidation</h2>
<p>의거한 기능은 재검증 및 만료된 시간에 근거를 둔 기능 태그를 통해 그들의 캐시 라이프 프로파일, 또는 주문형. 이 두 가지 접근법은 상호적으로 독점적이고 종종 페어링되지 않습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache#time-based-revalidation">Time-based</a>: <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>을 가진 세트 내구 후에 자동적으로 재개하십시오.</li>
<li>주문형: <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a> 및 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a> 또는 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>로 뮤테이션 후 유효성. <a href="#/docs/app/api-reference/directives/use-cache#on-demand-revalidation">↗ On-demand</a></li>
</ul>
<p>예를 들어, 저자가 <code>max</code>와 <code>cacheTag</code>와 같은 긴 <code>cacheLife</code>을 사용할 수 있을 때만 변경되는 블로그 게시물은 포스트가 저장될 때 수요에 영향을 미칩니다. 하루 내내 업데이트 된 최근 게시물 목록은 <code>hours</code>과 같은 짧은 프로필을 사용하여 수동 유효성없이 자체로 새로 고침 할 수 있습니다.</p>
<h3 id="time-based-revalidation">Time 기반 재검증</h3>
<p>캐시 라이프를 모든 사용 캐시 범위에서 캐시 라이프와 함께 명시된 캐시 수명을 설정합니다. 기본 프로파일 또는 주변 캐시에 따라 콜 사이트에서 캐시 동작을 명확하게합니다. <a href="#/docs/app/api-reference/functions/cacheLife">↗ cacheLife</a></p>
<pre data-lang='tsx title="lib/data.ts"'><code>import { cacheLife } from 'next/cache'

async function getData() {
  'use cache'
  cacheLife('hours') // Use built-in 'hours' profile
  const res = await fetch('https://api.example.com/data')
  return res.json()
}</code></pre>
<p><code>cacheLife</code>을 오른다면 <code>default</code> 프로파일이 적용되며, 수명은 콜 사이트에서 더 이상 명시되지 않습니다.</p>
<ul>
<li>stale : 5 분 (클라이언트 사이드)</li>
<li>재검증: 15분 (서버 사이드)</li>
<li>만료: 시간이 만료되지 않습니다</li>
</ul>
<pre data-lang='tsx title="lib/data.ts"'><code>async function getData() {
  'use cache'
  // Implicitly uses the 'default' profile
  const res = await fetch('https://api.example.com/data')
  return res.json()
}</code></pre>
<p>명시된 캐시 라이프 없이 한 번에 짧은 사용 캐시를 나타낸 것은 미리 렌더링 중에 빌드를 실패합니다. 규칙과 수정을 위해 <a href="#/docs/app/api-reference/functions/cacheLife#nested-short-lived-caches">짧은 라이브 캐시</a>를 나타낸다. <a href="#/docs/app/api-reference/functions/cacheLife">↗ cacheLife</a></p>
<h3 id="on-demand-revalidation">On-demand revalidation</h3>
<p><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>, <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>를 사용해서 사용 가능한 캐시가 유효성 검사를 위해:</p>
<pre data-lang='tsx title="lib/data.ts"'><code>import { cacheTag } from 'next/cache'

async function getProducts() {
  'use cache'
  cacheTag('products')
  const res = await fetch('https://api.example.com/products')
  return res.json()
}</code></pre>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'

export async function updateProduct() {
  await db.products.update(...)
  updateTag('products') // Invalidates all 'products' caches
}</code></pre>
<p><code>cacheLife</code>과 <code>cacheTag</code> 모두 클라이언트와 서버 캐싱 레이어를 통합하여 한 곳에서 캐싱 세마틱을 구성하고 어디서나 적용 할 수 있습니다.</p>
<h2 id="examples">예제</h2>
<h3 id="caching-function-output-with-use-cache"><code>use cache</code>로 출력되는 캐싱 기능</h3>
<p>컴포넌트 및 경로에 <code>use cache</code>을 비동기 기능에 추가 할 수 있습니다. 네트워크 요청, 데이터베이스 쿼리 또는 느린 계산을 캐시 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={2} title="app/actions.ts"'><code>export async function getData() {
  'use cache'

  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={2} title="app/actions.js"'><code>export async function getData() {
  'use cache'

  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>는 지시어를 적용하지 않습니다. 그래서 <code>use cache</code>은 프록시에 영향을 미치지 않습니다. 다른 곳에서는 프록시가 가져올 때 Proxy가 일반 함수로 실행되는 함가져오기니다. <a href="#/docs/app/api-reference/directives">↗ directive transforms</a></p>
<p><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 또는 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>를 호출하여 프록시가 캐시 범위를 만들지 않기 때문에 그 함수가 던져집니다.</p>
<h3 id="caching-a-components-output-with-use-cache"><code>use cache</code>로 컴포넌트의 출력을 캐싱</h3>
<p>컴포넌트 수준에서 <code>use cache</code>을 사용하여 그 컴포넌트 내에서 수행 된 모든 fetches 또는 계산을 캐시 할 수 있습니다. 캐시 항목은 일련 된 props로 인해 각 인스턴스의 동일한 값을 생성합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={2} title="app/components/bookings.tsx"'><code>export async function Bookings({ type = 'haircut' }: BookingsProps) {
  'use cache'
  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }
  return //...
}

interface BookingsProps {
  type: string
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={2} title="app/components/bookings.js"'><code>export async function Bookings({ type = 'haircut' }) {
  'use cache'
  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }
  return //...
}</code></pre>
<h3 id="interleaving">Interleaving</h3>
<p>React에서 <code>children</code> 또는 슬롯과 구성은 유연한 컴포넌트를 구축하기위한 잘 알려진 패턴입니다. <code>use cache</code>를 사용할 때 UI를 계속 구성할 수 있습니다. 반환된 JSX에서 <code>children</code>, 또는 다른 구성 슬롯으로 포함 된 것은 캐시 항목에 영향을 미치지 않고 캐시 된 컴포넌트를 통해 전달됩니다.</p>
<p>JSX 슬롯의 모든 것을 캐시 할 수 있는 기능 자체의 몸 안쪽에 직접 참조하지 않는 한, 반환 출력의 존재는 캐시 입력에 영향을 미치지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const uncachedData = await getData()
  return (
    // Pass compositional slots as props, e.g. header and children
    &lt;CacheComponent header={&lt;h1&gt;Home&lt;/h1&gt;}&gt;
      {/* DynamicComponent is provided as the children slot */}
      &lt;DynamicComponent data={uncachedData} /&gt;
    &lt;/CacheComponent&gt;
  )
}

async function CacheComponent({
  header, // header: a compositional slot, injected as a prop
  children, // children: another slot for nested composition
}: {
  header: ReactNode
  children: ReactNode
}) {
  'use cache'
  const res = await fetch('https://api.example.com/cached-data')
  const cachedData = await res.json()
  return (
    &lt;div&gt;
      {header}
      &lt;PrerenderedComponent data={cachedData} /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  const uncachedData = await getData()
  return (
    // Pass compositional slots as props, e.g. header and children
    &lt;CacheComponent header={&lt;h1&gt;Home&lt;/h1&gt;}&gt;
      {/* DynamicComponent is provided as the children slot */}
      &lt;DynamicComponent data={uncachedData} /&gt;
    &lt;/CacheComponent&gt;
  )
}

async function CacheComponent({
  header, // header: a compositional slot, injected as a prop
  children, // children: another slot for nested composition
}) {
  'use cache'
  const res = await fetch('https://api.example.com/cached-data')
  const cachedData = await res.json()
  return (
    &lt;div&gt;
      {header}
      &lt;PrerenderedComponent data={cachedData} /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>캐시된 컴포넌트를 클라이언트 컴포넌트로 전달할 수도 있습니다. 캐시 가능한 함수 안에 호출하지 않고 서버 동작을 전달할 수도 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import ClientComponent from './ClientComponent'

export default async function Page() {
  const performUpdate = async () =&gt; {
    'use server'
    // Perform some server-side update
    await db.update(...)
  }

  return &lt;CachedComponent performUpdate={performUpdate} /&gt;
}

async function CachedComponent({
  performUpdate,
}: {
  performUpdate: () =&gt; Promise&lt;void&gt;
}) {
  'use cache'
  // Do not call performUpdate here
  return &lt;ClientComponent action={performUpdate} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/ClientComponent.tsx"'><code>'use client'

export default function ClientComponent({
  action,
}: {
  action: () =&gt; Promise&lt;void&gt;
}) {
  return &lt;button onClick={action}&gt;Update&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import ClientComponent from './ClientComponent'

export default async function Page() {
  const performUpdate = async () =&gt; {
    'use server'
    // Perform some server-side update
    await db.update(...)
  }

  return &lt;CachedComponent performUpdate={performUpdate} /&gt;
}

async function CachedComponent({ performUpdate }) {
  'use cache'
  // Do not call performUpdate here
  return &lt;ClientComponent action={performUpdate} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/ClientComponent.js"'><code>'use client'

export default function ClientComponent({ action }) {
  return &lt;button onClick={action}&gt;Update&lt;/button&gt;
}</code></pre>
<h3 id="caching-a-modules-exports-with-use-cache"><code>use cache</code>로 모듈의 내보내기</h3>
<p>파일 상단의 지시를 접목은 각 하나에 반복하는 대신, 각 내보내기을 다룹니다. 각 내보내기한 기능은 async이어야 합니다.</p>
<pre data-lang='tsx title="app/lib/reports.ts"'><code>'use cache'

export async function getMonthlyTotals(accountId: string) {
  return db.orders.aggregate({ where: { accountId }, _sum: { amount: true } })
}

export async function getTopProducts() {
  return db.products.findMany({ orderBy: { sales: 'desc' }, take: 10 })
}</code></pre>
<p>Framework 함수 내보내기는 다른 것과 같이 덮여 있으므로 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>과 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>는 이러한 파일에서 동기화해야 합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>캐시된 지시어(<code>use cache</code>, <a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>, <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>)가 파일 상단에 있는 경우, 클라이언트 컴포넌트에 내보내기된 함수를 가져올 수 있으며 직접 호출할 수 있습니다. 서버에서 실행하고 서버 함수와 유사한 결과를 반환합니다. 서버에서 캐시 된 함수를 호출하고 결과를 props로 전달합니다. <a href="#/docs/app/glossary#server-function">↗ Server Function</a></li>
<li>내보내기된 기능은 클라이언트 성분에 유효합니다. 다른 내보내기은 상수 및 물체와 같은, 클라이언트가 수신하는 것을 떨어졌다, 그래서 하나가 "export가 존재하지 않는" 오류와 빌드 실패. 지시어 없이 별도의 파일로 공유된 값을 이동합니다.</li>
</ul>
</blockquote>
<h3 id="caching-a-route-segments-output-with-use-cache"><code>use cache</code>로 경로를 설정</h3>
<p><code>page</code> 또는 <code>layout</code> 파일은 모듈이므로 같은 규칙을 따르는 파일 레벨 지침이 있습니다. 각 경로 세그먼트는 별도의 입력점이며, 독립적으로 캐시됩니다. 전체 경로의 사전하려면 <code>use cache</code>을 각 세그먼트 파일의 상단에 추가하십시오. 렌더링 <code>page</code>, <code>layout</code> 및 평행 경로 슬롯. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ parallel route</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>'use cache'

export default async function Layout({ children }: { children: ReactNode }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>'use cache'

export default async function Layout({ children }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p>캐시 <code>layout</code>는 <code>children</code>를 캐시하지 않습니다. 슬롯이 엔트리에 영향을 미치지 않고 통과 한 이후로 렌더링합니다. <a href="#/docs/app/api-reference/directives/use-cache#interleaving">Interleaving</a>을 참조하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use cache'

async function Users() {
  const res = await fetch('https://api.example.com/users')
  const users = await res.json()
  // loop through users
}

export default async function Page() {
  return (
    &lt;main&gt;
      &lt;Users /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use cache'

async function Users() {
  const res = await fetch('https://api.example.com/users')
  const users = await res.json()
  // loop through users
}

export default async function Page() {
  return (
    &lt;main&gt;
      &lt;Users /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="debugging-cache-behavior">Debugging 캐시 행동</h3>
<h4 id="verbose-logging">Verbose 로깅</h4>
<p>동위 캐시 로깅에 대한 <code>NEXT_PRIVATE_DEBUG_CACHE=1</code> 설정 :</p>
<pre data-lang="bash"><code>NEXT_PRIVATE_DEBUG_CACHE=1 npm run dev
# or for production
NEXT_PRIVATE_DEBUG_CACHE=1 npm run start</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 환경 변수는 ISR 및 기타 캐싱 메커니즘을 기록합니다. 자세한 내용은 올바른 생산 동작을 확인 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration#verifying-correct-production-behavior">↗ 올바른 생산 행동</a></p>
</blockquote>
<h4 id="console-log-replays">콘솔 로그 재생</h4>
<p>개발에서, 캐시 함수에서 콘솔 로그는 <code>Cache</code> 접두사로 나타났습니다.</p>
<h3 id="build-hangs-cache-timeout">Hangs (Cache Timeout)를 빌드하십시오.</h3>
<p>빌드가 걸려지면 <code>use cache</code> 경계 밖에서 생성된 실행 시간 데이터에 대한 해결을 하는 약속에 액세스할 수 있습니다. 캐시된 함수는 빌드 중에 해결되지 않는 데이터에 대한 대기를 지연시켜 기본값으로 54초 후에 타임아웃을 발생시킵니다.</p>
<p>빌드 타임아웃이 오류 메시지를 볼 때:</p>
<blockquote>
<p>오류: 루트 "/blog/[slug]": <code>"use cache"</code> 함수는 너무 오래 전부터 일어났습니다. 가장 일반적인 원인은 <code>params</code> 또는 <code>searchParams</code>와 같은 비난된 요청 별 인수를 캐시 함수로 전달합니다. 함수를 호출하기 전에 데이터를 해결하고 필요한 값만 전달합니다.</p>
</blockquote>
<p>이런 일이 일어나는 일반적인 방법: 이러한 약속을 전달, 폐쇄를 통해 액세스, 또는 공유 저장소 (지도)에서 그들을 검색.</p>
<blockquote>
<p>알아 두기</p>
<p><code>cookies()</code> 또는 <code>headers()</code> 내부 <code>use cache</code>를 직접 호출하면 다른 오류가 즉시 실패합니다. <a href="https://nextjs.org/docs/messages/next-request-in-use-cache">↗ different error</a></p>
</blockquote>
<p>런타임 데이터 프로미스를 props로 전달:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Dynamic /&gt;
    &lt;/Suspense&gt;
  )
}

async function Dynamic() {
  const cookieStore = cookies()
  return &lt;Cached promise={cookieStore} /&gt; // Build hangs
}

async function Cached({ promise }: { promise: Promise&lt;unknown&gt; }) {
  'use cache'
  const data = await promise // Waits for runtime data during build
  return &lt;p&gt;..&lt;/p&gt;
}</code></pre>
<p><code>Dynamic</code> 부품의 <code>cookies</code> 저장소를 Await, <code>Cached</code> 부품에 쿠키 값을 전달합니다.</p>
<p>Shared deduplication storage</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Problem: Map stores dynamic Promises, accessed by cached code
import { Suspense } from 'react'

const cache = new Map&lt;string, Promise&lt;string&gt;&gt;()

export default function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        &lt;Dynamic id="data" /&gt;
      &lt;/Suspense&gt;
      &lt;Cached id="data" /&gt;
    &lt;/&gt;
  )
}

async function Dynamic({ id }: { id: string }) {
  // Stores dynamic Promise in shared Map
  cache.set(
    id,
    fetch(\`https://api.example.com/\${id}\`).then((r) =&gt; r.text())
  )
  return &lt;p&gt;Dynamic&lt;/p&gt;
}

async function Cached({ id }: { id: string }) {
  'use cache'
  return &lt;p&gt;{await cache.get(id)}&lt;/p&gt; // Build hangs - retrieves dynamic Promise
}</code></pre>
<p>Next.js의 내장 <code>fetch()</code> deduplication을 사용하거나 캐시 및 uncached contexts에 대한 별도의지도를 사용합니다.</p>
<h2 id="platform-support">플랫폼 지원</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>지원</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js 서버에서</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker 컨테이너</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>이름 *</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">어댑터</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>self-hosting Next.js가 실행될 때 캐싱을 구성하는 방법을 알아보세요. <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ configure caching</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>"use cache"</code> 안정화 및 캐시 컴포넌트 기능 활성화.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>"use cache"</code>은 실험적인 기능으로 도입되었습니다.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조를 볼 수 있습니다.</p>
<ul>
<li>캐시를 사용: 개인: "<a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>" 지시어를 사용하여 runtime request APIs에 접근하는 함수를 캐시하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheLife">cacheLife</a>: Next.js에서 cacheLife 구성을 설정하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Next.js에서 캐시 지시를 사용하는 사용자 정의 캐시 핸들러 구성.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Next.js 애플리케이션에서 캐시 유효성을 관리하기 위해 cacheTag 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: 캐시 기능이나 컴포넌트을 위한 캐시 만료 시간을 설정하는 캐시 라이프 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: revalidateTag 함수의 API 참조.</li>
</ul>
`,
  en: `<p>The <code>use cache</code> directive allows you to mark a route, React component, or a function as cacheable. It can be used at the top of a file to indicate that all exports in the file should be cached, or inline at the top of a function or component to cache the return value. Functions and components that use <code>use cache</code> must be async.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>To use cookies or headers, read them outside cached scopes and pass values as arguments. This is the preferred pattern.</li>
<li>If the in-memory cache isn't sufficient for runtime data, <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>'use cache: remote'</code></a> allows platforms to provide a dedicated cache handler, though it requires a network roundtrip to check the cache and typically incurs platform fees.</li>
<li>For compliance requirements or when you can't refactor to pass runtime data as arguments to a <code>use cache</code> scope, see <a href="#/docs/app/api-reference/directives/use-cache-private"><code>'use cache: private'</code></a>.</li>
</ul>
</blockquote>
<h2 id="usage">Usage</h2>
<p><code>use cache</code> is a Cache Components feature. To enable it, add the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> option to your <code>next.config.ts</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p>Then, add <code>use cache</code> at the function, component, or file level. Cached functions and components must be async:</p>
<pre data-lang="tsx"><code>// Function level
export async function getData() {
  'use cache'
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}

// Component level
export async function MyComponent() {
  'use cache'
  return &lt;&gt;&lt;/&gt;
}</code></pre>
<p>When used at file level, every exported function becomes a cached function and must also be async:</p>
<pre data-lang="tsx"><code>// File level
'use cache'

export default async function Page() {
  // ...
}</code></pre>
<h2 id="how-use-cache-works">How <code>use cache</code> works</h2>
<h3 id="cache-keys">Cache keys</h3>
<p>A cache entry's key is generated using a serialized version of its inputs, which includes:</p>
<ol>
<li><strong>Function ID</strong> - A secure hash of the function's location and signature in the codebase</li>
<li><strong>Serializable arguments</strong> - Props (for components) or function arguments</li>
<li><strong>Implementation</strong> - A hash of the cached function's module and the modules it imports, together with the Next.js version. Editing that code or upgrading Next.js invalidates the function's cache entries.</li>
<li><strong>Runtime environment variables</strong> - A hash of the values of the environment variables the cached code reads at runtime</li>
<li><strong>HMR refresh hash</strong> (development only) - Invalidates cache on hot module replacement</li>
</ol>
<p>Next.js computes the implementation hash in production builds with Turbopack. In development, with webpack, or when the cached code reads <code>process.env</code> in a way that can't be analyzed statically (for example, <code>process.env[key]</code>), the key includes the build ID in place of the implementation hash and environment variables, so a new build invalidates all cache entries. If <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> is configured, it overrides the build ID for cache key purposes.</p>
<p>When a cached function references variables from outer scopes, those variables are automatically captured and bound as arguments, making them part of the cache key.</p>
<pre data-lang='tsx title="lib/data.ts"'><code>async function Component({ userId }: { userId: string }) {
  const getData = async (filter: string) =&gt; {
    'use cache'
    // Cache key includes both userId (from closure) and filter (argument)
    const res = await fetch(
      \`https://api.example.com/users/\${userId}/data?filter=\${filter}\`
    )
    return res.json()
  }

  return getData('active')
}</code></pre>
<p>In the snippet above, <code>userId</code> is captured from the outer scope and <code>filter</code> is passed as an argument, so both become part of the <code>getData</code> function's cache key. This means different user and filter combinations will have separate cache entries.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When a cached function reads <a href="#/docs/app/api-reference/functions/next-root-params">root parameters</a>, only the ones it actually reads become part of its cache key.</p>
</blockquote>
<h3 id="cache-output">Cache output</h3>
<p>A cached function produces the same output for the same inputs. The first call with a given set of inputs runs the function body and stores its output. Every later call with the same inputs reuses that output, within a render pass and across requests, for as long as the entry lasts.</p>
<p>Outputs are stored by a <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cache handler</a>, <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">in memory</a> by default, and last until they <a href="#/docs/app/api-reference/directives/use-cache#revalidation">revalidate</a>.</p>
<pre data-lang='tsx title="lib/orders.ts"'><code>import { cacheLife } from 'next/cache'

export async function getOrderSummary(accountId: string) {
  'use cache'
  cacheLife('hours')

  const orders = await getOrders(accountId)
  const totals = await getOrderTotals(accountId)

  return { orders, totals }
}

export async function getOrders(accountId: string) {
  'use cache'
  cacheLife('hours')

  return db.orders.findMany({ where: { accountId } })
}

export async function getOrderTotals(accountId: string) {
  return db.orders.aggregate({ where: { accountId }, _sum: { amount: true } })
}</code></pre>
<p>In the example above, each <code>accountId</code> has its own entry for <code>getOrderSummary</code>, holding the serialized <code>{ orders, totals }</code> object it returns. Calls to <code>getOrders</code> have their own entries, keyed by the same <code>accountId</code>. If an earlier call, through the summary or directly, already filled one, <code>db.orders.findMany</code> doesn't run and those orders become part of the summary's output. See <a href="#/docs/app/api-reference/functions/cacheLife#nested-caching-behavior">nested caching behavior</a> for how an inner lifetime affects the entry around it.</p>
<p>Note that <code>getOrderTotals</code> is not cached. It is exported so other parts of the application can read fresh totals in an uncached scope. Inside <code>getOrderSummary</code>, though, the totals query only runs when that function runs following the <code>'hours'</code> lifetime set there.</p>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, prerendering fills the entry and keeps rendering, so this output contributes to the route's <a href="#/docs/app/getting-started/caching#prerendering">static shell</a> and can contribute to its <a href="#/docs/app/getting-started/caching#prefetching">prefetch</a>. A cache life too short to store safely leaves a hole that resolves at request time instead. See <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">prerendering behavior</a> for the thresholds.</p>
<h2 id="serialization">Serialization</h2>
<p>Arguments to cached functions and their return values must be serializable.</p>
<p>For a complete reference, see:</p>
<ul>
<li><a href="https://react.dev/reference/rsc/use-server#serializable-parameters-and-return-values">Serializable arguments</a> - Uses <strong>React Server Components</strong> serialization</li>
<li><a href="https://react.dev/reference/rsc/use-client#serializable-types">Serializable return types</a> - Uses <strong>React Client Components</strong> serialization</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Arguments and return values use different serialization systems. Server Component serialization (for arguments) is more restrictive than Client Component serialization (for return values). This means you can return JSX elements but cannot accept them as arguments unless using pass-through patterns.</p>
</blockquote>
<h3 id="supported-types">Supported types</h3>
<p><strong>Arguments:</strong></p>
<ul>
<li>Primitives: <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code></li>
<li>Plain objects: <code>{ key: value }</code></li>
<li>Arrays: <code>[1, 2, 3]</code></li>
<li>Dates, Maps, Sets, TypedArrays, ArrayBuffers</li>
<li>React elements (as pass-through only)</li>
</ul>
<p><strong>Return values:</strong></p>
<ul>
<li>Same as arguments, plus JSX elements</li>
</ul>
<h3 id="unsupported-types">Unsupported types</h3>
<ul>
<li>Class instances</li>
<li>Functions (except as pass-through)</li>
<li>Symbols, WeakMaps, WeakSets</li>
<li>URL instances</li>
</ul>
<pre data-lang='tsx title="app/components/user-card.tsx"'><code>// Valid - primitives and plain objects
async function UserCard({
  id,
  config,
}: {
  id: string
  config: { theme: string }
}) {
  'use cache'
  return &lt;div&gt;{id}&lt;/div&gt;
}

// Invalid - class instance
async function UserProfile({ user }: { user: UserClass }) {
  'use cache'
  // Error: Cannot serialize class instance
  return &lt;div&gt;{user.name}&lt;/div&gt;
}</code></pre>
<h3 id="pass-through-non-serializable-arguments">Pass-through (non-serializable arguments)</h3>
<p>You can accept non-serializable values <strong>as long as you don't introspect them</strong>. This enables composition patterns with <code>children</code> and Server Actions:</p>
<pre data-lang='tsx title="app/components/cached-wrapper.tsx"'><code>async function CachedWrapper({ children }: { children: ReactNode }) {
  'use cache'
  // Don't read or modify children - just pass it through
  return (
    &lt;div className="wrapper"&gt;
      &lt;header&gt;Cached Header&lt;/header&gt;
      {children}
    &lt;/div&gt;
  )
}

// Usage: children can be dynamic
export default function Page() {
  return (
    &lt;CachedWrapper&gt;
      &lt;DynamicComponent /&gt; {/* Not cached, passed through */}
    &lt;/CachedWrapper&gt;
  )
}</code></pre>
<p>You can also pass Server Actions through cached components:</p>
<pre data-lang='tsx title="app/components/cached-form.tsx"'><code>async function CachedForm({ action }: { action: () =&gt; Promise&lt;void&gt; }) {
  'use cache'
  // Don't call action here - just pass it through
  return &lt;form action={action}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<h3 id="thrown-errors">Thrown errors</h3>
<p>Errors thrown inside a cached function cross a serialization boundary, even when caught by another function on the server. The caller receives a reconstructed error. Custom error classes and properties, such as <code>code</code> or <code>status</code>, are not preserved, so checks like <code>error instanceof CustomError</code> fail.</p>
<p>In development, the error retains its original <code>name</code>, <code>message</code>, and stack for debugging. In production, the original name and message are replaced with a generic error, and a <code>digest</code> is included to correlate it with the original error in server logs.</p>
<p>For <a href="#/docs/app/getting-started/error-handling#handling-expected-errors">expected failures</a>, return a serializable value, such as <code>{ ok: false, code: 'NOT_FOUND' }</code>, and branch on the returned value in the caller.</p>
<h2 id="constraints">Constraints</h2>
<p>Cached functions execute in an isolated environment. The following constraints ensure cache behavior remains predictable and secure.</p>
<h3 id="request-time-apis">Request-time APIs</h3>
<p>Cached functions and components <strong>cannot</strong> access runtime APIs like <code>cookies()</code>, <code>headers()</code>, or <code>searchParams</code>, and the restriction follows the call stack: a helper the cached function calls that reads one of these fails the same way, with the <a href="https://nextjs.org/docs/messages/next-request-in-use-cache"><code>next-request-in-use-cache</code></a> error. On a dynamically rendered route this surfaces when the route runs, so it can pass <code>next build</code> and fail under <code>next start</code>. Read these values outside the cached scope and pass them as arguments.</p>
<h3 id="runtime-caching-considerations">Runtime caching considerations</h3>
<p>While <code>use cache</code> is designed primarily to include uncached data in the static shell, it can also cache data at runtime using in-memory LRU (Least Recently Used) storage.</p>
<p>With the default in-memory handler, runtime cache behavior depends on your hosting environment:</p>
<table>
<thead>
<tr>
<th>Environment</th>
<th>Runtime Caching Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Serverless</strong></td>
<td>Cache entries typically don't persist across requests (each request can be a different instance), or during revalidation. Build-time caching works normally.</td>
</tr>
<tr>
<td><strong>Self-hosted</strong></td>
<td>Cache entries persist across requests. Control cache size with <a href="#/docs/app/api-reference/config/next-config-js/cacheMaxMemorySize"><code>cacheMaxMemorySize</code></a>.</td>
</tr>
</tbody></table>
<p>For example, in a serverless environment, a cached function shared by two pages executes on each static shell revalidation, whereas in self-hosted or environments with persistent memory, the cached output is reused if it's still fresh.</p>
<p>For tag invalidation across server instances, see <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a>.</p>
<p>Hosting providers can replace the default cache handler, and some do not store <code>use cache</code> output at runtime. Values computed during prerendering are still reused by later requests, but values computed at request time are not. Check your hosting provider's documentation for its runtime caching behavior.</p>
<p>If the default in-memory cache isn't enough, or your provider does not store runtime output, consider <strong><a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a></strong> which allows platforms to provide a dedicated cache handler (like Redis or KV database). This helps reduce hits against data sources not scaled to your total traffic, though it comes with costs (storage, network latency, platform fees).</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>With the default in-memory handler, serverless instances are ephemeral, so entries may not be reused between requests, unlike with <code>use cache: remote</code>. In-memory entries are also lost on a new deploy, while entries in a durable cache handler can be reused. See <a href="#/docs/app/api-reference/directives/use-cache-remote#persistence-across-deploys">Persistence across deploys</a>.</p>
</blockquote>
<p>Very rarely, for compliance requirements or when you can't refactor your code to pass runtime data as arguments to a <code>use cache</code> scope, you might need <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a>.</p>
<h3 id="draft-mode">Draft Mode</h3>
<p>When <a href="#/docs/app/guides/draft-mode">Draft Mode</a> is enabled, all cached functions and components re-execute on every request, and results are not saved to the cache. This ensures draft content is always fresh without requiring any changes to your caching code.</p>
<p>You can read <code>isEnabled</code> from <a href="#/docs/app/api-reference/functions/draft-mode"><code>draftMode()</code></a> inside a <code>use cache</code> scope, however, other runtime APIs like <code>cookies()</code> and <code>headers()</code> are not allowed, even when Draft Mode is active. See <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">Passing runtime values to cached functions</a> for the recommended pattern.</p>
<pre data-lang='tsx title="app/components/content.tsx"'><code>import { draftMode } from 'next/headers'

async function Content() {
  'use cache'

  const { isEnabled } = await draftMode()
  const url = isEnabled
    ? 'https://draft.example.com/content'
    : 'https://production.example.com/content'

  const data = await fetch(url)
  return &lt;article&gt;{/* ... */}&lt;/article&gt;
}</code></pre>
<p>Calling <code>enable()</code> or <code>disable()</code> inside a caching directive scope will also throw an error. Draft Mode can only be toggled in <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> or <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>.</p>
<h3 id="reactcache-isolation">React.cache isolation</h3>
<p><a href="https://react.dev/reference/react/cache"><code>React.cache</code></a> operates in an isolated scope inside <code>use cache</code> boundaries. Values stored via <code>React.cache</code> outside a <code>use cache</code> function are not visible inside it.</p>
<p>This means you cannot use <code>React.cache</code> to pass data into a <code>use cache</code> scope:</p>
<pre data-lang="tsx"><code>import { cache } from 'react'

const store = cache(() =&gt; ({ current: null as string | null }))

function Parent() {
  const shared = store()
  shared.current = 'value from parent'
  return &lt;Child /&gt;
}

async function Child() {
  'use cache'
  const shared = store()
  // shared.current is null, not 'value from parent'
  // use cache has its own isolated React.cache scope
  return &lt;div&gt;{shared.current}&lt;/div&gt;
}</code></pre>
<p>This isolation ensures cached functions have predictable, self-contained behavior. To pass data into a <code>use cache</code> scope, use function arguments instead.</p>
<h2 id="use-cache-at-runtime"><code>use cache</code> at runtime</h2>
<p>On the <strong>server</strong>, cache entries are stored in-memory and respect the <code>revalidate</code> and <code>expire</code> times from your <code>cacheLife</code> configuration. You can customize the cache storage by configuring <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a> in your <code>next.config.js</code> file.</p>
<p>On the <strong>client</strong>, content from the server cache is stored in the browser's memory for the duration defined by the <code>stale</code> time. The client router enforces a <strong>minimum 30-second stale time</strong>, regardless of configuration.</p>
<p>The <code>x-nextjs-stale-time</code> response header communicates cache lifetime from server to client, ensuring coordinated behavior.</p>
<h2 id="revalidation">Revalidation</h2>
<p>Cached functions revalidate based on the <code>revalidate</code> and <code>expire</code> times in their <code>cacheLife</code> profile, or on-demand through tags. These two approaches are not mutually exclusive and are often paired:</p>
<ul>
<li><strong><a href="#/docs/app/api-reference/directives/use-cache#time-based-revalidation">Time-based</a></strong>: refresh automatically after a set duration with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>.</li>
<li><strong><a href="#/docs/app/api-reference/directives/use-cache#on-demand-revalidation">On-demand</a></strong>: invalidate after a mutation with <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> and <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> or <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>.</li>
</ul>
<p>For example, a blog post that changes only when its author edits it can use a long <code>cacheLife</code> like <code>max</code> with a <code>cacheTag</code>, then invalidate on demand when the post is saved. A list of recent posts that updates throughout the day can use a shorter profile like <code>hours</code> to refresh on its own, without manual invalidation.</p>
<h3 id="time-based-revalidation">Time-based revalidation</h3>
<p>Set an explicit cache lifetime with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> in every <code>use cache</code> scope. It makes the cache behavior clear at the call site, instead of depending on the <code>default</code> profile or surrounding caches.</p>
<pre data-lang='tsx title="lib/data.ts"'><code>import { cacheLife } from 'next/cache'

async function getData() {
  'use cache'
  cacheLife('hours') // Use built-in 'hours' profile
  const res = await fetch('https://api.example.com/data')
  return res.json()
}</code></pre>
<p>If you omit <code>cacheLife</code>, the <code>default</code> profile applies and the lifetime is no longer explicit at the call site:</p>
<ul>
<li><strong>stale</strong>: 5 minutes (client-side)</li>
<li><strong>revalidate</strong>: 15 minutes (server-side)</li>
<li><strong>expire</strong>: never expires by time</li>
</ul>
<pre data-lang='tsx title="lib/data.ts"'><code>async function getData() {
  'use cache'
  // Implicitly uses the 'default' profile
  const res = await fetch('https://api.example.com/data')
  return res.json()
}</code></pre>
<p>Nesting a short-lived use cache inside one without an explicit <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> fails the build during prerendering. See <a href="#/docs/app/api-reference/functions/cacheLife#nested-short-lived-caches">Nested short-lived caches</a> for the rule and fix.</p>
<h3 id="on-demand-revalidation">On-demand revalidation</h3>
<p>Use <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a>, <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>, or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> for on-demand cache invalidation:</p>
<pre data-lang='tsx title="lib/data.ts"'><code>import { cacheTag } from 'next/cache'

async function getProducts() {
  'use cache'
  cacheTag('products')
  const res = await fetch('https://api.example.com/products')
  return res.json()
}</code></pre>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'

export async function updateProduct() {
  await db.products.update(...)
  updateTag('products') // Invalidates all 'products' caches
}</code></pre>
<p>Both <code>cacheLife</code> and <code>cacheTag</code> integrate across client and server caching layers, meaning you configure your caching semantics in one place and they apply everywhere.</p>
<h2 id="examples">Examples</h2>
<h3 id="caching-function-output-with-use-cache">Caching function output with <code>use cache</code></h3>
<p>You can add <code>use cache</code> to any asynchronous function, not only to components and routes. You might want to cache a network request, a database query, or a slow computation.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={2} title="app/actions.ts"'><code>export async function getData() {
  'use cache'

  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={2} title="app/actions.js"'><code>export async function getData() {
  'use cache'

  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> does not apply <a href="#/docs/app/api-reference/directives">directive transforms</a>, so <code>use cache</code> has no effect in Proxy. A function that is cached elsewhere in your application runs as an ordinary function when Proxy imports it.</p>
<p>Calling <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> or <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> in that function throws because Proxy does not create a cache scope.</p>
<h3 id="caching-a-components-output-with-use-cache">Caching a component's output with <code>use cache</code></h3>
<p>You can use <code>use cache</code> at the component level to cache any fetches or computations performed within that component. The cache entry will be reused as long as the serialized props produce the same value in each instance.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={2} title="app/components/bookings.tsx"'><code>export async function Bookings({ type = 'haircut' }: BookingsProps) {
  'use cache'
  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }
  return //...
}

interface BookingsProps {
  type: string
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={2} title="app/components/bookings.js"'><code>export async function Bookings({ type = 'haircut' }) {
  'use cache'
  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }
  return //...
}</code></pre>
<h3 id="interleaving">Interleaving</h3>
<p>In React, composition with <code>children</code> or slots is a well-known pattern for building flexible components. When using <code>use cache</code>, you can continue to compose your UI in this way. Anything included as <code>children</code>, or other compositional slots, in the returned JSX will be passed through the cached component without affecting its cache entry.</p>
<p>As long as you don't directly reference any of the JSX slots inside the body of the cacheable function itself, their presence in the returned output won't affect the cache entry.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const uncachedData = await getData()
  return (
    // Pass compositional slots as props, e.g. header and children
    &lt;CacheComponent header={&lt;h1&gt;Home&lt;/h1&gt;}&gt;
      {/* DynamicComponent is provided as the children slot */}
      &lt;DynamicComponent data={uncachedData} /&gt;
    &lt;/CacheComponent&gt;
  )
}

async function CacheComponent({
  header, // header: a compositional slot, injected as a prop
  children, // children: another slot for nested composition
}: {
  header: ReactNode
  children: ReactNode
}) {
  'use cache'
  const res = await fetch('https://api.example.com/cached-data')
  const cachedData = await res.json()
  return (
    &lt;div&gt;
      {header}
      &lt;PrerenderedComponent data={cachedData} /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  const uncachedData = await getData()
  return (
    // Pass compositional slots as props, e.g. header and children
    &lt;CacheComponent header={&lt;h1&gt;Home&lt;/h1&gt;}&gt;
      {/* DynamicComponent is provided as the children slot */}
      &lt;DynamicComponent data={uncachedData} /&gt;
    &lt;/CacheComponent&gt;
  )
}

async function CacheComponent({
  header, // header: a compositional slot, injected as a prop
  children, // children: another slot for nested composition
}) {
  'use cache'
  const res = await fetch('https://api.example.com/cached-data')
  const cachedData = await res.json()
  return (
    &lt;div&gt;
      {header}
      &lt;PrerenderedComponent data={cachedData} /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>You can also pass Server Actions through cached components to Client Components without invoking them inside the cacheable function.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import ClientComponent from './ClientComponent'

export default async function Page() {
  const performUpdate = async () =&gt; {
    'use server'
    // Perform some server-side update
    await db.update(...)
  }

  return &lt;CachedComponent performUpdate={performUpdate} /&gt;
}

async function CachedComponent({
  performUpdate,
}: {
  performUpdate: () =&gt; Promise&lt;void&gt;
}) {
  'use cache'
  // Do not call performUpdate here
  return &lt;ClientComponent action={performUpdate} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/ClientComponent.tsx"'><code>'use client'

export default function ClientComponent({
  action,
}: {
  action: () =&gt; Promise&lt;void&gt;
}) {
  return &lt;button onClick={action}&gt;Update&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import ClientComponent from './ClientComponent'

export default async function Page() {
  const performUpdate = async () =&gt; {
    'use server'
    // Perform some server-side update
    await db.update(...)
  }

  return &lt;CachedComponent performUpdate={performUpdate} /&gt;
}

async function CachedComponent({ performUpdate }) {
  'use cache'
  // Do not call performUpdate here
  return &lt;ClientComponent action={performUpdate} /&gt;
}</code></pre>
<pre data-lang='jsx title="app/ClientComponent.js"'><code>'use client'

export default function ClientComponent({ action }) {
  return &lt;button onClick={action}&gt;Update&lt;/button&gt;
}</code></pre>
<h3 id="caching-a-modules-exports-with-use-cache">Caching a module's exports with <code>use cache</code></h3>
<p>Placing the directive at the top of a file covers every export, instead of repeating it on each one. Every exported function it covers must be async.</p>
<pre data-lang='tsx title="app/lib/reports.ts"'><code>'use cache'

export async function getMonthlyTotals(accountId: string) {
  return db.orders.aggregate({ where: { accountId }, _sum: { amount: true } })
}

export async function getTopProducts() {
  return db.products.findMany({ orderBy: { sales: 'desc' }, take: 10 })
}</code></pre>
<p>Framework function exports are covered like any other, so <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> and <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> must be async in such a file.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>When a cached directive (<code>use cache</code>, <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a>, or <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a>) is at the top of a file, you can import its exported functions into a Client Component and call them directly; they run on the server and return the result, similar to a <a href="#/docs/app/glossary#server-function">Server Function</a>. Prefer calling cached functions on the server and passing results down as props.</li>
<li>Only exported functions are available to Client Components. Other exports, such as constants and objects, are dropped from what the client receives, so importing one fails the build with an "export doesn't exist" error. Move shared values to a separate file without the directive.</li>
</ul>
</blockquote>
<h3 id="caching-a-route-segments-output-with-use-cache">Caching a route segment's output with <code>use cache</code></h3>
<p>A <code>page</code> or <code>layout</code> file is a module too, so a file-level directive there follows the same rules. Each route segment is a separate entry point and is cached independently. To prerender a whole route, add <code>use cache</code> to the top of every segment file it renders: the <code>page</code>, the <code>layout</code>, and any <a href="#/docs/app/api-reference/file-conventions/parallel-routes">parallel route</a> slots.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>'use cache'

export default async function Layout({ children }: { children: ReactNode }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>'use cache'

export default async function Layout({ children }) {
  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p>A cached <code>layout</code> does not cache the <code>children</code> it renders, since slots pass through without affecting its entry. See <a href="#/docs/app/api-reference/directives/use-cache#interleaving">Interleaving</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use cache'

async function Users() {
  const res = await fetch('https://api.example.com/users')
  const users = await res.json()
  // loop through users
}

export default async function Page() {
  return (
    &lt;main&gt;
      &lt;Users /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use cache'

async function Users() {
  const res = await fetch('https://api.example.com/users')
  const users = await res.json()
  // loop through users
}

export default async function Page() {
  return (
    &lt;main&gt;
      &lt;Users /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="debugging-cache-behavior">Debugging cache behavior</h3>
<h4 id="verbose-logging">Verbose logging</h4>
<p>Set <code>NEXT_PRIVATE_DEBUG_CACHE=1</code> for verbose cache logging:</p>
<pre data-lang="bash"><code>NEXT_PRIVATE_DEBUG_CACHE=1 npm run dev
# or for production
NEXT_PRIVATE_DEBUG_CACHE=1 npm run start</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This environment variable also logs ISR and other caching mechanisms. See <a href="#/docs/app/guides/incremental-static-regeneration#verifying-correct-production-behavior">Verifying correct production behavior</a> for more details.</p>
</blockquote>
<h4 id="console-log-replays">Console log replays</h4>
<p>In development, console logs from cached functions appear with a <code>Cache</code> prefix.</p>
<h3 id="build-hangs-cache-timeout">Build Hangs (Cache Timeout)</h3>
<p>If your build hangs, you're accessing Promises that resolve to uncached or runtime data, created outside a <code>use cache</code> boundary. The cached function waits for data that can't resolve during the build, causing a timeout after 54 seconds by default.</p>
<p>When the build timeouts you'll see this error message:</p>
<blockquote>
<p>Error: Route "/blog/[slug]": A <code>"use cache"</code> function took too long during prerendering. The most common cause is passing unresolved request-specific arguments, such as <code>params</code> or <code>searchParams</code>, into the cached function. Resolve the data before calling the function and pass only the values you need.</p>
</blockquote>
<p>Common ways this happens: passing such Promises as props, accessing them via closure, or retrieving them from shared storage (Maps).</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Directly calling <code>cookies()</code> or <code>headers()</code> inside <code>use cache</code> fails immediately with a <a href="https://nextjs.org/docs/messages/next-request-in-use-cache">different error</a>, not a timeout.</p>
</blockquote>
<p><strong>Passing runtime data Promises as props:</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Dynamic /&gt;
    &lt;/Suspense&gt;
  )
}

async function Dynamic() {
  const cookieStore = cookies()
  return &lt;Cached promise={cookieStore} /&gt; // Build hangs
}

async function Cached({ promise }: { promise: Promise&lt;unknown&gt; }) {
  'use cache'
  const data = await promise // Waits for runtime data during build
  return &lt;p&gt;..&lt;/p&gt;
}</code></pre>
<p>Await the <code>cookies</code> store in the <code>Dynamic</code> component, and pass a cookie value to the <code>Cached</code> component.</p>
<p><strong>Shared deduplication storage:</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Problem: Map stores dynamic Promises, accessed by cached code
import { Suspense } from 'react'

const cache = new Map&lt;string, Promise&lt;string&gt;&gt;()

export default function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        &lt;Dynamic id="data" /&gt;
      &lt;/Suspense&gt;
      &lt;Cached id="data" /&gt;
    &lt;/&gt;
  )
}

async function Dynamic({ id }: { id: string }) {
  // Stores dynamic Promise in shared Map
  cache.set(
    id,
    fetch(\`https://api.example.com/\${id}\`).then((r) =&gt; r.text())
  )
  return &lt;p&gt;Dynamic&lt;/p&gt;
}

async function Cached({ id }: { id: string }) {
  'use cache'
  return &lt;p&gt;{await cache.get(id)}&lt;/p&gt; // Build hangs - retrieves dynamic Promise
}</code></pre>
<p>Use Next.js's built-in <code>fetch()</code> deduplication or use separate Maps for cached and uncached contexts.</p>
<h2 id="platform-support">Platform Support</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>Supported</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js server</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker container</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>No</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">Adapters</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>Learn how to <a href="#/docs/app/guides/self-hosting#caching-and-isr">configure caching</a> when self-hosting Next.js.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>"use cache"</code> stabilized and is enabled with the Cache Components feature.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>"use cache"</code> is introduced as an experimental feature.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>View related API references.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>: Learn how to use the "use cache: private" directive to cache functions that access runtime request APIs.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheLife">cacheLife</a>: Learn how to set up cacheLife configurations in Next.js.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Configure custom cache handlers for use cache directives in Next.js.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Learn how to use the cacheTag function to manage cache invalidation in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: Learn how to use the cacheLife function to set the cache expiration time for a cached function or component.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: API Reference for the revalidateTag function.</li>
</ul>
`
})
