registerDocument("/docs/app/guides/client-side-data-fetching", {
  ko: `<p>많은 앱은 클라이언트 데이터-그림 라이브러리 없이 반응적인 상호 작용을 제공할 수 있습니다. 클라이언트 컴포넌트만 서버 데이터를 한 번 읽을 필요가 있다면 Promise를 통과하고 React의 <code>use()</code>로 뽑아냅니다. <a href="#/docs/app/getting-started/fetching-data#streaming-data-with-the-use-api">↗ pass it a Promise and unwrap it with React's use()</a></p>
<p>이 데이터에 대한 라이브러리를 추가하지 않고 클라이언트에 재검증하지 않도록 합니다. Server Functions, transitions,Optimizetic UI 및 pending Feedback을 사용하여 패턴에 대한 상호 작용하는 앱을 참조하십시오. <a href="#/docs/app/guides/interactive-apps">↗ 상호작용하는 앱 만들기</a></p>
<p><a href="https://swr.vercel.app">SWR</a>, <a href="https://tanstack.com/query">TanStack Query</a>, 또는 <a href="https://www.apollographql.com/docs/react">Apollo Client</a>와 같은 클라이언트 데이터-그림 라이브러리를 사용하여 클라이언트 컴포넌트가 공유 브라우저 캐시가 필요합니다. 이 라이브러리는 초점 재검증, 간격의 투표, 요청 deduplication, 또는 컴포넌트의 최적화된 업데이트를 추가할 수 있습니다.</p>
<h2 id="choose-a-client-fetching-pattern">고객 fetching 패턴을 선택하십시오.</h2>
<p>먼저 서버에서 데이터를 필요로 하는지 결정하거나 하이드레이션 후 브라우저 요청을 기다릴 수 있습니다. 클라이언트 데이터-그림 라이브러리는 세 가지 일반적인 패턴을 지원합니다.</p>
<table>
<thead>
<tr>
<th>패턴</th>
<th>SWR</th>
<th>TanStack Query</th>
<th>데이터가 사용할 때</th>
</tr>
</thead>
<tbody><tr>
<td>인라인 로딩 상태</td>
<td><code>useSWR</code></td>
<td><code>useQuery</code></td>
<td>하이드레이션 후 브라우저 요청</td>
</tr>
<tr>
<td>Suspense 로딩 상태</td>
<td>suspense : true로 <code>useSWR</code></td>
<td><code>useSuspenseQuery</code></td>
<td>하이드레이션 후 브라우저 요청</td>
</tr>
<tr>
<td>서버에서 제공</td>
<td><code>&lt;SWRConfig fallback&gt;</code></td>
<td><code>&lt;HydrationBoundary&gt;</code></td>
<td>Server에서 초기 렌더링 또는 스트림</td>
</tr>
</tbody></table>
<p>각 컴포넌트가 자체 로딩 UI를 렌더링할 때 인라인 로드 상태를 사용합니다. 인터페이스의 부분이 나타날 수 있는 경계 및 좌표에 로드 UI를 정의하는 <a href="#/docs/app/getting-started/fetching-data#streaming">Suspense</a>를 사용합니다. 클라이언트 전용 fetching의 경우, 원하는 로딩 경험을 일치하는 패턴을 선택합니다. Suspense 좌표 렌더링, 데이터 라이브러리 및 컴포넌트 구조가 요청 시작을 결정하는 동안.</p>
<p>자동 완성과 같은 브라우저 중심의 상호 작용을 위해, 당신은 클라이언트 전용 본을 사용할 수 있습니다. 초기 결과는 하이드레이션 및 브라우저 요청을 기다립니다. 이는 종종 상호 작용까지 필요로하지 않는 데이터의 올바른 거래가됩니다.</p>
<p><a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>의 초기 데이터를 제공하면 초기 렌더링이 필요한 것을 알 수 있습니다. 초기 렌더링 또는 스스펜스를 통해 스트림에 값을 포함 할 수 있습니다. 라이브러리는 React Server Component 페이로드에서 수신하고 브라우저에서 계속 관리할 수 있습니다.</p>
<h2 id="cache-server-data-with-cache-components-optional">Cache 컴포넌트(옵션)로 서버 데이터</h2>
<p>초기 데이터 제공 및 서버에서 캐싱은 독립적 인 선택입니다. 서버 읽기 또는 렌더링 된보기가 재사용되어야 할 때 캐시 컴포넌트를 추가하십시오. 모두 활성화되면 3 개의 캐시 레이어는 관련 데이터를 보유 할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>(주)엠씨</th>
<th>어떤 상점</th>
<th>Freshness 컨트롤</th>
</tr>
</thead>
<tbody><tr>
<td>Next.js 서버 캐시</td>
<td>의거한 자료 및 서버 컴포넌트 출력</td>
<td><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> <code>revalidate</code> 및 <code>expire</code></td>
</tr>
<tr>
<td>Next.js 클라이언트 캐시</td>
<td>React Server Component는 방문하고 사전 표를 위한 페이로드를 제공합니다.</td>
<td><a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> <code>stale</code></td>
</tr>
<tr>
<td>Client data-fetching library</td>
<td>SWR 키 또는 TanStack 쿼리 키에 저장 브라우저 데이터</td>
<td>도서관의 재검증 옵션과 mutations</td>
</tr>
</tbody></table>
<p>Next.js <a href="#/docs/app/guides/prefetching">prefetching</a>은 탐색 전에 클라이언트 캐시에서 루트의 React Server Component 페이로드를 배치 할 수 있습니다.</p>
<p>캐시 레이어는 독립적 인 신선 정책을 유지하고 일치 할 필요가 없습니다. 캐시 식별 및 뮤테이션 무효는 층 전체에 걸쳐 조정해야 합니다.</p>
<h2 id="coordinate-mutations">좌표</h2>
<p>서버 컴포넌트, 데이터-그림 라이브러리, 그리고 mutations는 데이터 흐름의 다른 부분을 관리:</p>
<ul>
<li>Server Components는 초기 데이터를 제공하며, 그 자체를 구분하는 세그먼트에 따라 달라집니다.</li>
<li>Data-fetching library는 공유된 캐시 정체성 아래 브라우저 값을 저장합니다.</li>
<li>Mutations는 브라우저 캐시를 즉시 업데이트하고 캐시 된 서버 데이터를 유효성 검사하여 다음 렌더링을 신선한 값을 읽을 수 있습니다.</li>
</ul>
<p>최적화된 업데이트는 쓰기가 실패한 경우 이전 브라우저 값을 복원해야 합니다. 서버가 캐시되지 않은 경우 서버 태그가 잘못되지 않습니다.</p>
<p>mutation 후, 잘못된 서버가 초기 데이터를 제공 한 것을 읽었습니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>사용할 때</th>
<th>다음 서버 읽기</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag(tag)</code></a></td>
<td>Server Action은 즉시 업데이트가 가능해야 합니다.</td>
<td>신선한 자료의 기대</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag(tag, 'max')</code></a></td>
<td>업데이트는 수동 또는 stale 데이터가 허용됩니다.</td>
<td>재검증하면서 Serves stale 데이터</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag(tag, { expire: 0 })</code></a></td>
<td>webhook 또는 외부 시스템은 즉각적인 만료를 요구합니다.</td>
<td>신선한 자료의 기대</td>
</tr>
</tbody></table>
<h2 id="apply-these-patterns-with-swr-or-tanstack-query">SWR 또는 TanStack Query와 이러한 패턴을 적용</h2>
<ul>
<li><a href="#/docs/app/guides/client-side-data-fetching/swr">SWR과 클라이언트 측 데이터 fetching</a></li>
<li><a href="#/docs/app/guides/client-side-data-fetching/tanstack-query">TanStack Query와 클라이언트 측 데이터 fetching</a></li>
</ul>
<p>라이브 <code>next-spa-patterns</code> 데모 및 소스 코드에서 두 패턴을 참조하십시오. <a href="https://next-spa-patterns.labs.vercel.dev">↗ next-spa-patterns demo</a> <a href="https://github.com/nextjs/next-spa-patterns">↗ source code</a></p>
<p>관련 가이드 및 참고.</p>
<ul>
<li><a href="#/docs/app/getting-started/fetching-data">데이터 가져오기</a> — 데이터를 가져오고 해당 데이터에 의존하는 콘텐츠를 스트리밍합니다.</li>
<li><a href="#/docs/app/guides/single-page-applications">SPAs</a>: Next.js는 Single-Page Application (SPA)를 완전히 지원합니다.</li>
<li>대화형 앱: Server Functions, transition, 낙관적 UI 및 Pending Feedback과의 반응형 상호 작용을 구축하는 방법을 알아보세요. <a href="#/docs/app/guides/interactive-apps">↗ Interactive apps</a></li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
</ul>
`,
  en: `<p>Many apps can provide responsive interactions without a client data-fetching library. If a Client Component only needs to read server data once, <a href="#/docs/app/getting-started/fetching-data#streaming-data-with-the-use-api">pass it a Promise and unwrap it with React's <code>use()</code></a>.</p>
<p>This avoids adding a library for data that never revalidates on the client. See <a href="#/docs/app/guides/interactive-apps">Building interactive apps</a> for patterns using Server Functions, transitions, optimistic UI, and pending feedback.</p>
<p>Use a client data-fetching library such as <a href="https://swr.vercel.app">SWR</a>, <a href="https://tanstack.com/query">TanStack Query</a>, or <a href="https://www.apollographql.com/docs/react">Apollo Client</a> when Client Components need a shared browser cache. These libraries can add focus revalidation, interval polling, request deduplication, or optimistic updates across components.</p>
<h2 id="choose-a-client-fetching-pattern">Choose a client fetching pattern</h2>
<p>First decide whether the initial view needs data from the server or can wait for a browser request after hydration. Client data-fetching libraries support three common patterns:</p>
<table>
<thead>
<tr>
<th>Pattern</th>
<th>SWR</th>
<th>TanStack Query</th>
<th>When data becomes available</th>
</tr>
</thead>
<tbody><tr>
<td>Inline loading states</td>
<td><code>useSWR</code></td>
<td><code>useQuery</code></td>
<td>Browser request after hydration</td>
</tr>
<tr>
<td>Suspense loading states</td>
<td><code>useSWR</code> with <code>suspense: true</code></td>
<td><code>useSuspenseQuery</code></td>
<td>Browser request after hydration</td>
</tr>
<tr>
<td>Provided by the server</td>
<td><code>&lt;SWRConfig fallback&gt;</code></td>
<td><code>&lt;HydrationBoundary&gt;</code></td>
<td>Initial render or streamed from server</td>
</tr>
</tbody></table>
<p>Use inline loading states when each component should render its own loading UI. Use <a href="#/docs/app/getting-started/fetching-data#streaming">Suspense</a> to define loading UI at a boundary and coordinate which parts of the interface reveal together or progressively. For client-only fetching, choose the pattern that matches the loading experience you want. Suspense coordinates rendering, while the data library and component structure determine when requests start.</p>
<p>For browser-driven interactions such as autocomplete, you can use either client-only pattern. The initial result waits for hydration and a browser request, which is often the right tradeoff for data that is not needed until an interaction.</p>
<p>Provide initial data from a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a> when the server knows what the initial render needs. The value can be included in the initial render or streamed through Suspense. The library receives it in the React Server Component payload and can continue managing it in the browser.</p>
<h2 id="cache-server-data-with-cache-components-optional">Cache server data with Cache Components (optional)</h2>
<p>Providing initial data and caching it on the server are independent choices. Add Cache Components when the server read or rendered view should be reused. When both are enabled, three cache layers can hold related data:</p>
<table>
<thead>
<tr>
<th>Layer</th>
<th>What it stores</th>
<th>Freshness control</th>
</tr>
</thead>
<tbody><tr>
<td>Next.js server cache</td>
<td>Cached data and Server Component output</td>
<td><a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> <code>revalidate</code> and <code>expire</code></td>
</tr>
<tr>
<td>Next.js client cache</td>
<td>React Server Component payloads for visited and prefetched routes</td>
<td><a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> <code>stale</code></td>
</tr>
<tr>
<td>Client data-fetching library</td>
<td>Browser data stored under an SWR key or TanStack query key</td>
<td>The library's revalidation options and mutations</td>
</tr>
</tbody></table>
<p>Next.js <a href="#/docs/app/guides/prefetching">prefetching</a> can place a route's React Server Component payload in the client cache before navigation.</p>
<p>The cache layers keep independent freshness policies and do not need matching durations. Cache identities and mutation invalidation must stay coordinated across layers.</p>
<h2 id="coordinate-mutations">Coordinate mutations</h2>
<p>Server Components, data-fetching libraries, and mutations manage different parts of the data flow:</p>
<ul>
<li><strong>Server Components</strong> provide the initial data, scoped to the segment that owns it.</li>
<li><strong>The data-fetching library</strong> stores the browser value under a shared cache identity.</li>
<li><strong>Mutations</strong> can update the browser cache immediately and invalidate cached server data so the next render can read a fresh value.</li>
</ul>
<p>An optimistic update should restore the previous browser value if the write fails. If the server read is not cached, there is no server tag to invalidate.</p>
<p>After a mutation, invalidate any cached server read that provided the initial data:</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Use when</th>
<th>Next server read</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag(tag)</code></a></td>
<td>A Server Action must make its update visible immediately</td>
<td>Waits for fresh data</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag(tag, 'max')</code></a></td>
<td>The update is passive or stale data is acceptable</td>
<td>Serves stale data while revalidating</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag(tag, { expire: 0 })</code></a></td>
<td>A webhook or external system requires immediate expiration</td>
<td>Waits for fresh data</td>
</tr>
</tbody></table>
<h2 id="apply-these-patterns-with-swr-or-tanstack-query">Apply these patterns with SWR or TanStack Query</h2>
<ul>
<li><a href="#/docs/app/guides/client-side-data-fetching/swr">Client-side data fetching with SWR</a></li>
<li><a href="#/docs/app/guides/client-side-data-fetching/tanstack-query">Client-side data fetching with TanStack Query</a></li>
</ul>
<p>See both patterns in the live <a href="https://next-spa-patterns.labs.vercel.dev"><code>next-spa-patterns</code> demo</a> and its <a href="https://github.com/nextjs/next-spa-patterns">source code</a>.</p>
<p>Related guides and references.</p>
<ul>
<li><a href="#/docs/app/getting-started/fetching-data">Fetching Data</a>: Learn how to fetch data and stream content that depends on data.</li>
<li><a href="#/docs/app/guides/single-page-applications">SPAs</a>: Next.js fully supports building Single-Page Applications (SPAs).</li>
<li><a href="#/docs/app/guides/interactive-apps">Interactive apps</a>: Learn how to build responsive interactions with Server Functions, transitions, optimistic UI, and pending feedback.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
</ul>
`
})
