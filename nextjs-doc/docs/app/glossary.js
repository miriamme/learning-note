registerDocument("/docs/app/glossary", {
  ko: `<p>이 글라이더는 다음의 문서 전체에 사용된 일반적인 용어를 정의합니다. routing, 렌더링, 캐싱과 관련된 용어를 포함하여.</p>
<h1 id="a">A</h1>
<h2 id="app-router">App Router</h2>
<p>Next.js 라우터는 React Server 컴포넌트의 상단에 내장된 13 버전에서 도입되었습니다. 그것은 파일 시스템 기반 라우팅을 사용하고 레이아웃, 배열 라우팅, 로드 상태, 오류 처리 등을 지원합니다. App Router 문서에서 자세히 알아보세요. <a href="#/docs/app">↗ App Router documentation</a></p>
<h2 id="app-shell">App Shell</h2>
<p>URL 데이터에 의존하지 않는 페이지의 부분을 포함하는 per-route prerender. 의 내용이 포함될 때의 <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a> 시간은 적어도 5 분, 포탄이 더 짧은 살아남은 내용이 신선한 체재 보다는 더 긴 동안 재사용되기 때문에. 쿠키() 또는 헤더()를 읽는 경로는 세션 데이터를 포함해 클라이언트의 세션 당 캐시된 것을 생성합니다. 클라이언트 항법 도중 과태 prefetch payload로 사용해, 연결 prefetch가 준비되어 있지 않을 때 선적 국가, 그리고 캐시 성분을 가진 ISR를 위한 fallback. <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetch</a> <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
<h1 id="b">B</h1>
<h2 id="build-time">빌드 시간</h2>
<p>애플리케이션이 컴파일될 때 단계입니다. 빌드 시간 동안 Next.js는 생산에 최적화된 파일로 코드를 변환하고 정적 페이지를 생성하고 배포할 자산을 준비합니다. <code>next build</code> CLI 참조를 참조하십시오. <a href="#/docs/app/api-reference/cli/next#next-build-options">↗ next build CLI reference</a></p>
<h1 id="c">C</h1>
<h2 id="cache-components">캐시 컴포넌트</h2>
<p><code>"use cache"</code> 지시어를 사용하여 컴포넌트와 기능 수준 캐싱을 활성화하는 기능입니다. Cache 컴포넌트는 즉시 제공된 정적 HTML 쉘을 미리 렌더링하여 한 번의 경로 내에서 정적, 캐시 및 동적 콘텐츠를 혼합 할 수 있습니다. 동적 콘텐츠 스트림이 준비되어있을 때. <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife()</a>로 캐시 지속 시간을 구성, <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag()</a>로 캐시 된 데이터를 캐시하고 <a href="#/docs/app/api-reference/functions/updateTag">updateTag()</a>로 주문한 잘못된. Cache 컴포넌트 가이드에서 더 알아보기. <a href="#/docs/app/api-reference/directives/use-cache">↗ "use cache" directive</a> <a href="#/docs/app/getting-started/caching">↗ Cache Components guide</a></p>
<h2 id="catch-all-segments">Catch-all Segments</h2>
<p><code>[...folder]/page.js</code> 구문을 사용하여 여러 URL 부품을 일치 할 수 있는 <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">동적 경로 세그먼트</a>. 이 세그먼트는 모든 나머지 URL 세그먼트를 캡처하고 문서 사이트 또는 파일 브라우저와 같은 기능을 구현하는 데 유용합니다. Dynamic Route Segments에서 자세히 알아보세요.</p>
<h2 id="client-bundles">Client Bundles</h2>
<p>브라우저에 전송된 JavaScript 번들. Next.js는 모듈 그래프를 기반으로 한 이 자동 분할하여 초기 페이로드 크기와 각 페이지에 필요한 코드를로드합니다. <a href="#/docs/app/glossary#module-graph">↗ module graph</a></p>
<h2 id="client-component">Client Component</h2>
<p>브라우저에서 실행되는 React 컴포넌트. Next.js에서 Client Components는 초기 페이지 생성 중에 서버에서 렌더링할 수 있습니다. 그들은 국가, 효과, 이벤트 핸들러 및 브라우저 API를 사용할 수 있으며, 파일의 상단에 <code>"use client"</code> 지시어로 표시됩니다. Server 및 Client 컴포넌트에 대해 자세히 알아보세요. <a href="#/docs/app/glossary#use-client-directive">↗ "use client" directive</a> <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트와 클라이언트 컴포넌트</a></p>
<h2 id="client-side-navigation">Client-side 탐색</h2>
<p>페이지 콘텐츠 업데이트가 동적으로 전체 페이지 재로드 없이. Next.js는 <code>&lt;Link&gt;</code> 컴포넌트로 클라이언트 측 내비게이션을 사용하고 공유된 레이아웃을 상호작용하고 보존하는 브라우저 상태를 유지합니다. Linking 및 Navigating에서 자세히 알아보세요. <a href="#/docs/app/api-reference/components/link">↗ &lt;Link&gt; component</a> <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ 링크와 페이지 이동</a></p>
<h2 id="client-cache">Client Cache</h2>
<p><a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>를 저장하는 브라우저의 in-memory 캐시는 방문한 경로와 prefetched 경로에 저장합니다. 클라이언트 측 항법 도중, Next.js는 서버 요청 없이 즉시 시동된 배치 및 선적 상태를 봉사합니다. 페이지는 기본적으로 캐시되지 않지만 브라우저 백/앞 탐색 중에 재사용됩니다. <a href="#/docs/app/glossary#client-side-navigation">↗ client-side navigation</a> <a href="#/docs/app/glossary#layout">↗ layouts</a> <a href="#/docs/app/glossary#loading-ui">↗ loading states</a></p>
<p>클라이언트 캐시는 페이지를 새로 고침에 명확하게됩니다. 그것은 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>, <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>, <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>, <a href="#/docs/app/api-reference/functions/use-router">router.refresh</a>, <a href="#/docs/app/api-reference/functions/cookies">cookies.set</a> 또는 <a href="#/docs/app/api-reference/functions/cookies">cookies.delete</a>와 프로그래밍 가능한 잘못된 풀그릴 수 있습니다.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/staleTimes">staleTimes</a>의 클라이언트 캐시 기간을 전 세계적으로 구성하거나, 캐시라이프의 <code>stale</code> 속성을 통해 per-route를 구성할 수 있습니다. <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior">↗ cacheLife</a></p>
<h2 id="code-splitting">Code Splitting</h2>
<p>경로를 기반으로 한 더 작은 JavaScript 펑크로 애플리케이션을 분할하는 과정. 모든 코드의 앞에 적재하는 대신, 현재 경로에 필요한 코드는, 초기 로드 시간을 감소시키기 위해 적재됩니다. Next.js는 경로를 기반으로 코드 분할을 자동으로 수행합니다. Package Bundling 가이드에서 자세히 알아보세요. <a href="#/docs/app/guides/package-bundling">↗ Package Bundling guide</a></p>
<h1 id="d">D</h1>
<h2 id="dynamic-rendering">Dynamic 렌더링</h2>
<p>컴포넌트가 빌드 시간보다 훨씬 더 많은 요청 시간에 렌더링 될 때. 컴포넌트는 요청 시간 API를 사용하는 경우 동적된다. <a href="#/docs/app/glossary#build-time">↗ build time</a> <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></p>
<h2 id="dynamic-route-segments">동적 경로 세그먼트</h2>
<p>요청 시간에 데이터에서 생성되는 Route 세그먼트. Square Brackets (e.g., <code>[slug]</code>)에 폴더 이름을 감싸서 생성하면 블로그 게시물이나 제품 페이지와 같은 동적 데이터에서 경로를 만들 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Route Segments</a>에서 자세히 알아보세요. <a href="#/docs/app/glossary#route-segment">↗ Route segments</a></p>
<h1 id="e">E</h1>
<h2 id="environment-variables">환경 변수</h2>
<p>빌드 시간 또는 요청 시간에 접근 할 수 있는 구성 값. Next.js에서 <code>NEXT_PUBLIC_</code>과의 변수가 브라우저에 노출되어 다른 사람이 사용할 수 있는 서버 측. <a href="#/docs/app/guides/environment-variables">환경 변수</a>에 더 자세히 알아보기.</p>
<h2 id="error-boundary">오류 경계</h2>
<p>아이 컴포넌트 트리에 JavaScript 오류를 잡는 React 컴포넌트는 미백 UI를 표시한다. Next.js에서 <code>error.js</code> 파일을 자동으로 오류 경계에 있는 경로 세그먼트를 감싸는 것을 자동적으로 만듭니다. <a href="#/docs/app/getting-started/error-handling">오류 처리</a>에서 자세히 알아보세요. <a href="#/docs/app/api-reference/file-conventions/error">↗ error.js file</a></p>
<h1 id="f">F</h1>
<h2 id="font-optimization">글꼴 최적화</h2>
<p><a href="#/docs/app/api-reference/components/font">next/font</a>을 사용하여 자동 <a href="#/docs/app/getting-started/fonts">글꼴</a> 최적화. Next.js 자체 호스트 글꼴, 레이아웃 이동 제거, 성능에 대한 모범 사례 적용. Google 글꼴 및 로컬 글꼴 파일과 함께 작동합니다. 글꼴에서 더 자세히 알아보기.</p>
<h2 id="file-system-caching">File-system 캐싱</h2>
<p>컴파일러를 저장하는 Turbopack 기능은 디스크에서 실행되는 것을 저장하고, <code>next dev</code> 또는 <code>next build</code> 명령어를 통해 작업을 줄이며, 더 빠르게 컴파일 시간을 컴파일합니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">Turbopack FileSystem Caching</a>에서 자세히 알아보세요.</p>
<h1 id="h">H</h1>
<h2 id="hydration">Hydration</h2>
<p>React의 이벤트 핸들러를 DOM에 연결하여 서버 렌더링 static HTML 대화형을 만듭니다. 하이드레이션 중 React는 클라이언트 측 JavaScript를 사용하여 서버 렌더링 마크 업을 재구성합니다. Server 및 Client 컴포넌트에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">↗ 서버 컴포넌트와 클라이언트 컴포넌트</a></p>
<h1 id="i">I</h1>
<h2 id="import-aliases">Aliases를 가져옵니다</h2>
<p>자주 사용되는 감독을 위한 짧은 참고를 제공하는 사용자 정의 경로 매핑. import aliases는 상대 가져오기의 복잡성을 감소시키고 코드를 더 읽기 쉽고 유지할 수 있습니다. 절대 가져오기 및 모듈 경로 Aliases에서 더 알아보기. <a href="#/docs/app/getting-started/installation#set-up-absolute-imports-and-module-path-aliases">↗ Absolute Imports and Module Path Aliases</a></p>
<h2 id="incremental-static-regeneration-isr">Incremental Static Regeneration (ISR)</h2>
<p>전체 사이트를 재건축하지 않고 정적 콘텐츠를 업데이트 할 수 있는 기술. ISR은 트래픽이 들어오는 배경에 페이지를 다시 유효하게하면서 페이지의 정적 생성을 사용할 수 있습니다. ISR 가이드에서 자세히 알아볼 수 있습니다. Cache 컴포넌트을 사용할 때, ISR은 캐시 컴포넌트을 사용합니다. <a href="#/docs/app/guides/incremental-static-regeneration">↗ ISR guide</a> <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
<blockquote>
<p>알아 두기</p>
<p>Next.js에서 ISR은 <a href="#/docs/app/glossary#revalidation">Revalidation</a>으로도 알려져 있습니다.</p>
</blockquote>
<h2 id="intercepting-routes">경로 가로채기</h2>
<p>현재 레이아웃 내에서 다른 애플리케이션의 루트를로드 할 수 있도록 라우팅 패턴. 사용자 전환 컨텍스트 없이 콘텐츠(modals)를 표시하는 데 유용하며 URL 공유를 유지하면서 을 더 알아보기 <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">Intercepting Routes</a>.</p>
<h2 id="image-optimization">이미지 최적화</h2>
<p><code>&lt;Image&gt;</code> 컴포넌트을 사용하여 자동 <a href="#/docs/app/getting-started/images">이미지</a> 최적화. Next.js는 이미지의 온-demand를 최적화하고 WebP와 같은 현대 형식으로 제공되며, 자동적으로 지연 로딩 및 반응형화 기능을 처리합니다. 이미지에서 더 자세히 알아보세요. <a href="#/docs/app/api-reference/components/image">↗ &lt;Image&gt; component</a></p>
<h1 id="l">L</h1>
<h2 id="layout">(주)디지</h2>
<p>여러 페이지 사이에 공유되는 UI. 레이아웃 보존 상태, 대화식 유지, 탐색에 렌더링하지 마십시오. <code>layout.js</code> 파일에서 React 컴포넌트를 내보내기하여 정의합니다. 레이아웃 및 페이지에 더 자세히 알아보기. <a href="#/docs/app/api-reference/file-conventions/layout">↗ layout.js file</a> <a href="#/docs/app/getting-started/layouts-and-pages">↗ 레이아웃과 페이지</a></p>
<h2 id="loading-ui">로딩 UI</h2>
<p>가을에 대한 UI는 경로 세그먼트가 로딩 중입니다. <code>loading.js</code> 파일을 폴더에 추가하여 생성한 후, 자동으로 <a href="#/docs/app/glossary#suspense-boundary">Suspense 경계</a>에 페이지를 감싸고 있습니다. <a href="#/docs/app/api-reference/file-conventions/loading">로딩 UI</a>에서 더 많은 것을 알아보세요. <a href="#/docs/app/glossary#route-segment">↗ route segment</a> <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js file</a></p>
<h1 id="m">M</h1>
<h2 id="module-graph">모듈 그래프</h2>
<p>앱의 파일 의존성 그래프. 각 파일(모듈)은 노드이며, import/export 관계는 가장자리를 형성한다. Next.js는 최적의 번들링 및 코드 분할 전략을 결정하기 위해이 그래프를 분석합니다. Server 및 Client 컴포넌트에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/server-and-client-components#reducing-js-bundle-size">↗ 서버 컴포넌트와 클라이언트 컴포넌트</a></p>
<h2 id="metadata">Metadata</h2>
<p>브라우저 및 검색 엔진에 의해 사용되는 페이지에 대한 정보 제목, 설명 및 Graph 이미지를 엽니 다. Next.js에서 <a href="#/docs/app/api-reference/functions/generate-metadata">metadata export</a> 또는 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata function</a> 를 사용하여 <code>metadata</code>을 정의합니다. Metadata 및 OG Images에서 자세히 알아보세요. <a href="#/docs/app/getting-started/metadata-and-og-images">↗ Metadata and OG Images</a></p>
<h2 id="memoization">Memoization</h2>
<p>렌더링 패스 (request) 동안 동일한 함수를 호출하는 함수의 반환 값이 한번 실행합니다. 다음에서.js, 동일한 URL과 옵션이있는 <code>fetch</code> <code>GET</code> 요청은 서버 컴포넌트, 레이아웃, 페이지 및 <code>generateMetadata</code><code>generateStaticParams</code> (그러나 React 컴포넌트 트리의 일부가 없기 때문에 핸들러를 자동적으로 측정하지 않습니다). <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a></p>
<p>비 <code>fetch</code> 작업의 경우 React <a href="https://react.dev/reference/react/cache">cache</a> 함수를 사용합니다. <code>fetch</code> API 참조에서 자세히 알아보세요. <a href="#/docs/app/api-reference/functions/fetch">↗ fetch API reference</a></p>
<h2 id="middleware">Middleware</h2>
<p><a href="#/docs/app/glossary#proxy">Proxy</a>를 참조하세요.</p>
<h1 id="n">N</h1>
<h2 id="navigation-stages">Navigation Stages</h2>
<p>서버 렌더링 작업이 클라이언트 탐색 중에 사용할 수 있는 점. <a href="#/docs/app/glossary#partial-prefetching">Partial Prefetching</a>을 통해 단계는 앱 쉘, 퍼 링크 프리 펫, 탐색입니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">ensureStatic</a>, <a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a> 및 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a> API 참조에서 자세히 알아보세요. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<h2 id="not-found">Not Found</h2>
<p><code>notFound()</code> 함수가 호출될 때 경로가 존재하지 않거나 표시된 특수 컴포넌트. 앱 디렉터리에 <code>not-found.js</code> 파일을 추가하여 생성. <a href="#/docs/app/getting-started/error-handling#not-found">오류 처리</a>에서 자세히 알아보세요. <a href="#/docs/app/api-reference/functions/not-found">↗ notFound() function</a> <a href="#/docs/app/api-reference/file-conventions/not-found">↗ not-found.js file</a></p>
<h1 id="p">P</h1>
<h2 id="private-folders">Private Folders</h2>
<p>폴더는 routing 시스템에서 제외되는 underscore (e.g., <code>_components</code>)로 접두합니다. 이 폴더는 코드 조직에 사용되며 접근 가능한 경로 생성하지 않고 공유 유틸리티를 사용합니다. 개인 폴더에서 자세히 알아보세요. <a href="#/docs/app/getting-started/project-structure#private-folders">↗ Private Folders</a></p>
<h2 id="page">이름 *</h2>
<p>루트에 독특하다 UI. <code>app</code> 디렉터리 내 <code>page.js</code> 파일에서 React 컴포넌트를 내보내기함으로써 정의됩니다. <a href="#/docs/app/getting-started/layouts-and-pages">레이아웃과 페이지</a>에 더 자세히 알아보세요. <a href="#/docs/app/api-reference/file-conventions/page">↗ page.js file</a></p>
<h2 id="parallel-routes">병렬 라우트</h2>
<p>동시에 또는 조건으로 동일한 레이아웃 내에서 여러 페이지를 렌더링 할 수 있는 패턴. <code>@folder</code> 컨벤션과 슬롯을 사용하여 생성, 대쉬보드, 모드 및 복잡한 레이아웃에 유용합니다. 평행한 경로에서 더 알아보기. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ 병렬 라우트</a></p>
<h2 id="partial-prefetching">Partial Prefetching</h2>
<p>Cache 컴포넌트 경로에 대한 prefetching 전략은 <code>&lt;Link&gt;</code>가 전체 페이지 대신 기본적으로 per-route <a href="#/docs/app/glossary#app-shell">App Shell</a>을 prefetches합니다. 부분적으로 컴파일할 수 있습니다.: true in <code>next.config.ts</code>. 의약을 더 알아보기 <a href="#/docs/app/glossary#cache-components">↗ 캐시 컴포넌트</a> <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching: true</a> <a href="#/docs/app/guides/adopting-partial-prefetching">↗ Adopting Partial Prefetching guide</a></p>
<h2 id="partial-prerendering-ppr">Partial Prerendering (PPR)</h2>
<p>단일 경로에서 사전 렌더링 및 동적 렌더링을 결합하는 렌더링 최적화. 정적 쉘은 즉시 진행되며, 동적인 콘텐츠 스트림이 준비되어 있을 때, 모두 렌더링 전략을 제공합니다. Cache 컴포넌트에서 더 자세히 알아보기. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<h2 id="prefetching">프리페치</h2>
<p>사용자의 이전의 배경에 있는 경로를로드합니다. Next.js는 뷰포트를 입력할 때 <code>&lt;Link&gt;</code> 컴포넌트와 연결된 자동 프리피트치 경로가 즉시 느껴집니다. Prefetching 가이드에서 더 알아보기. <a href="#/docs/app/api-reference/components/link">↗ &lt;Link&gt; component</a> <a href="#/docs/app/guides/prefetching">↗ Prefetching guide</a></p>
<h2 id="prerendering">Prerendering</h2>
<p>컴포넌트가 빌드 시간 또는 재검증 동안 배경에서 렌더링 될 때. 결과는 HTML과 <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>이며, CDN에서 캐시되고 제공 될 수 있습니다. Prerendering은 <a href="#/docs/app/glossary#request-time-apis">Request-time API</a>를 사용하지 않는 컴포넌트에 대한 기본입니다. <a href="#/docs/app/glossary#build-time">↗ build time</a> <a href="#/docs/app/glossary#revalidation">↗ revalidation</a></p>
<h2 id="proxy">프록시</h2>
<p>요청하기 전에 서버에서 코드를 실행하는 파일 (<a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>)는 완료됩니다. 로깅, 리디렉션, 리디렉션과 같은 서버 측 논리를 구현하는 데 사용됩니다. 이전에 Middleware로 알려져 있습니다. 프록시 가이드에서 더 많은 것을 알아보세요. <a href="#/docs/app/getting-started/proxy">↗ Proxy guide</a></p>
<h1 id="r">R</h1>
<h2 id="redirect">Redirect</h2>
<p>한 URL에서 다른 사람에게 전송. Next.js에서 리디렉션은 <a href="#/docs/app/api-reference/config/next-config-js/redirects">next.config.js</a>에서 설정할 수 있으며 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 리디렉션하거나 <code>redirect()</code> 함수로 프로그래밍을 트리거합니다. 리디렉션에서 더 자세히 알아보세요. <a href="#/docs/app/api-reference/functions/redirect">↗ redirect() function</a> <a href="#/docs/app/guides/redirecting">↗ Redirecting</a></p>
<h2 id="request-time-apis">Request-time API</h2>
<p>요청 별 데이터를 액세스하는 기능, 동적 렌더링으로 선택하는 컴포넌트를 발생. 이들은 다음과 같습니다 : <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies">cookies()</a> - 액세스 요청 쿠키</li>
<li><a href="#/docs/app/api-reference/functions/headers">headers()</a> - 액세스 요청 헤더</li>
<li><a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> - 액세스 URL 쿼리 매개 변수</li>
<li><a href="#/docs/app/api-reference/functions/draft-mode">draftMode()</a> - 사용 가능 또는 확인 초안 모드</li>
</ul>
<h2 id="runtime-rendering">Runtime 렌더링</h2>
<p>동적 렌더링을 참조하십시오. <a href="#/docs/app/glossary#dynamic-rendering">↗ Dynamic 렌더링</a></p>
<h2 id="revalidation">Revalidation</h2>
<p>캐시 된 데이터를 업데이트하는 프로세스. 시간 기반 (<a href="#/docs/app/api-reference/functions/cacheLife">cacheLife()</a> 캐시 기간을 설정하는 경우) 또는 주문형 (<a href="#/docs/app/api-reference/functions/cacheTag">cacheTag()</a>를 사용하여 데이터에 태그, 다음 <a href="#/docs/app/api-reference/functions/updateTag">updateTag()</a>을 유효성 검사) 할 수 있습니다. 캐싱 및 재 검증에서 더 자세히 알아보세요. <a href="#/docs/app/getting-started/caching">↗ Caching and Revalidating</a></p>
<h2 id="rewrite">Rewrite</h2>
<p>브라우저에서 URL을 변경하지 않고 다른 대상 경로로 들어오는 요청 경로를 매핑합니다. <a href="#/docs/app/api-reference/config/next-config-js/rewrites">next.config.js</a>에서 설정하거나 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 반환합니다. 외부 서비스 또는 레거시 URL로 프록시하는 데 유용합니다.</p>
<h2 id="route-groups">라우트 그룹</h2>
<p>URL 구조에 영향을 미치지 않고 경로 구성 방법. 부모의 폴더 이름을 감싸기 (예를 들어, <code>(marketing)</code>), 경로 그룹은 관련 경로를 구성하고 그룹 레이아웃을 활성화하는 데 도움이됩니다. <a href="#/docs/app/api-reference/file-conventions/route-groups">Route Groups</a>에서 자세히 알아보기. <a href="#/docs/app/glossary#layout">↗ layouts</a></p>
<h2 id="route-handler">Route Handler</h2>
<p>특정 경로에 HTTP 요청을 처리하는 기능, <code>route.js</code> 파일에 정의. 루트 핸들러는 웹 요청 및 응답 API를 사용 하 고 <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code> 및 <code>OPTIONS</code> 방법을 처리할 수 있습니다. 더 많은 루트 핸들러에서 알아보세요. <a href="#/docs/app/api-reference/file-conventions/route">↗ route.js file</a> <a href="#/docs/app/getting-started/route-handlers">↗ 라우트 핸들러</a></p>
<h2 id="route-segment">루트 세그먼트</h2>
<p><code>app</code> 디렉터리에 폴더에 정의된 URL 경로 (단두 개의 슬픔)의 일부. 각 폴더는 URL 구조의 세그먼트를 나타냅니다. <a href="#/docs/app/getting-started/project-structure">프로젝트 구조</a>에서 더 알아보기.</p>
<h2 id="rsc-payload">RSC Payload</h2>
<p>React Server Component Payload는 React Server 컴포넌트 트리의 컴팩트한 이진 표현입니다. Server Components, Client Components의 위주자, props의 렌더링 결과를 포함하고 있습니다. Server 및 Client 컴포넌트에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">↗ 서버 컴포넌트와 클라이언트 컴포넌트</a></p>
<h1 id="s">S</h1>
<h2 id="server-component">Server Component</h2>
<p>App Router의 기본 컴포넌트 유형. 서버 컴포넌트는 서버에 직접 데이터를 가져올 수 있으며 클라이언트 JavaScript 번들에 추가하지 않습니다. 그들은 국가 또는 브라우저 API를 사용할 수 없습니다. Server 및 Client 컴포넌트에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트와 클라이언트 컴포넌트</a></p>
<h2 id="server-action">Server Action</h2>
<p>클라이언트 컴포넌트에 전달되는 서버 기능 또는 양식 작업을 바인딩합니다. 서버 작업은 일반적으로 양식 제출 및 데이터 mutations에 사용됩니다. Server Actions 및 Mutations에서 자세히 알아보기. <a href="#/docs/app/glossary#server-function">↗ Server Function</a> <a href="#/docs/app/guides/server-actions">↗ 서버 액션과 데이터 변경</a></p>
<h2 id="server-function">Server Function</h2>
<p>서버에서 실행되는 비동기 함수는 <code>"use server"</code> 지시어로 표시되어 있습니다. Server Functions는 Client Components에서 호출 할 수 있습니다. 클라이언트 컴포넌트 또는 양식 작업을 경계로 전달할 때, <a href="#/docs/app/glossary#server-action">Server Actions</a>라고합니다. <a href="https://react.dev/reference/rsc/server-functions">React Server Functions</a>에서 자세히 알아보세요. <a href="#/docs/app/api-reference/directives/use-server">↗ "use server" directive</a></p>
<h2 id="static-export">Static Export</h2>
<p>HTML, CSS 및 JavaScript 파일로 완벽한 정적 사이트를 생성하는 배포 모드. <code>next.config.js</code>에서 <code>output: 'export'</code>을 설정하여 사용 가능. 정적 내보내기는 Node.js 서버 없이 정적 파일 서버에서 호스팅할 수 있습니다. <a href="#/docs/app/guides/static-exports">Static Exports</a>에서 자세히 알아보세요.</p>
<h2 id="static-rendering">Static 렌더링</h2>
<p>을 참조 <a href="#/docs/app/glossary#prerendering">Prerendering</a>.</p>
<h2 id="static-assets">Static Assets</h2>
<p>이미지, 글꼴, 비디오 및 처리없이 직접 제공되는 기타 미디어와 같은 파일. 정적 자산은 일반적으로 <code>public</code> 디렉터리에 저장되며 상대 경로에 의해 참조됩니다. <a href="#/docs/app/api-reference/file-conventions/public-folder">Static Assets</a>에서 자세히 알아보기.</p>
<h2 id="static-shell">Static Shell</h2>
<p>브라우저에 즉시 제공된 페이지의 사전 HTML 구조. <a href="#/docs/app/glossary#partial-prerendering-ppr">Partial Prerendering</a>을 통해 정적 쉘은 전적으로 렌더링 가능한 콘텐츠를 포함하고 <a href="#/docs/app/glossary#suspense-boundary">Suspense boundary</a> fallbacks for dynamic content that streams in later.</p>
<h2 id="streaming">스트리밍</h2>
<p>서버가 웹페이지의 부분을 클라이언트로 전송할 수 있는 기술로, 전체 페이지가 렌더링될 때 기다리는 것보다도 준비되어 있습니다. <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a> 또는 수동 <code>&lt;Suspense&gt;</code> 경계로 자동 활성화. 스트리밍 가이드에서 더 알아보기. <a href="#/docs/app/guides/streaming">↗ Streaming guide</a></p>
<h2 id="suspense-boundary">Suspense 경계</h2>
<p>A React <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 컴포넌트는 동기화된 컨텐츠를 감싸고, fallback UI를 표시하고, 로드 중입니다. Next.js에서, Suspense boundaries는 정적 쉘이 종료되고 스트리밍이 시작되는 것을 정의하며, <a href="#/docs/app/glossary#partial-prerendering-ppr">Partial Prerendering</a>을 가능하게 합니다. <a href="#/docs/app/glossary#static-shell">↗ static shell</a> <a href="#/docs/app/glossary#streaming">↗ streaming</a></p>
<h1 id="t">T</h1>
<h2 id="turbopack">Turbopack</h2>
<p>Next.js에 내장 된 빠르고 Rust 기반 번들러. <a href="#/docs/app/api-reference/turbopack">Turbopack</a>은 <code>next dev</code>의 기본 번들러이며 <code>next build</code>에 사용할 수 있습니다. Webpack과 비교하여 훨씬 빠른 컴파일 시간을 제공합니다. Turbopack에서 자세히 알아보세요.</p>
<h2 id="tree-shaking">트리 쉐이킹</h2>
<p>빌드 과정에서 JavaScript 번들에서 사용하지 않는 코드를 제거하는 프로세스. Next.js는 묶음 크기를 줄이기 위해 코드를 자동으로 트리 샤프트. 더 알아보기 패키지 번들 가이드. <a href="#/docs/app/guides/package-bundling">↗ Package Bundling guide</a></p>
<h1 id="u">U</h1>
<h2 id="url-data">URL 데이터</h2>
<p>경로를 식별하는 데이터는 경로를 지정하고, 경로를 지정합니다. 앱 라우터에서 <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params</a> 및 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> 및 <a href="#/docs/app/api-reference/functions/use-pathname">usePathname</a>와 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams</a>와 같은 것을 읽는 클라이언트 후크를 의미합니다. URL 데이터는 링크 당, 세션 당, 그래서 공유 앱 쉘의 일부가 될 수 없습니다. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<h2 id="use-cache-directive"><code>"use cache"</code> 방향</h2>
<p>캐쉬블로 컴포넌트이나 함수를 표시하는 지시어. 파일에 있는 모든 내보내기이 캐시할 수 있는 것을 나타내기 위하여 파일의 정상에 배치될 수 있습니다, 또는 기능의 정상에 인라인 또는 성분은 캐시할 수 있는 것과 같이 특정한 범위를 표시하기 위하여. <code>"use cache"</code> 참조에서 더 알아보기. <a href="#/docs/app/api-reference/directives/use-cache">↗ "use cache" reference</a></p>
<h2 id="use-client-directive"><code>"use client"</code> 방향</h2>
<p>서버와 클라이언트 코드 사이의 경계를 나타내는 특수 React 지시어. 파일 상단에 배치해야하며, 모든 가져오기이나 기타 코드 전에. React Components, helper 함수, 변수 선언, 모든 가져오기된 의존성들이 클라이언트 번들에 포함되어야 합니다. <code>"use client"</code> 참조에서 더 알아보기. <a href="#/docs/app/glossary#client-bundles">↗ client bundle</a> <a href="#/docs/app/api-reference/directives/use-client">↗ "use client" reference</a></p>
<h2 id="use-server-directive"><code>"use server"</code> 방향</h2>
<p>클라이언트 측 부호에서 호출될 수 있는 서버 기능으로 기능을 표하는 지시. 파일에 있는 모든 내보내기이 서버 기능, 또는 특정 함수를 표시하는 기능의 정상에 인라인인지 나타내는 파일의 정상에 둘 수 있습니다. <code>"use server"</code> 참조에서 더 알아보기. <a href="#/docs/app/glossary#server-function">↗ Server Function</a> <a href="#/docs/app/api-reference/directives/use-server">↗ "use server" reference</a></p>
<h1 id="v">V</h1>
<h2 id="version-skew">버전 스쿠우</h2>
<p>애플리케이션의 새로운 버전이 배포 된 후, 여전히 활성된 클라이언트는 이전 빌드에서 JavaScript, CSS 또는 데이터를 참조 할 수 있습니다. 클라이언트와 서버 버전 간의 이 잘못은 버전 스쿠우라고하며, 누락된 자산, 서버 동작 오류 및 탐색 실패를 일으킬 수 있습니다. Next.js는 <a href="#/docs/app/api-reference/config/next-config-js/deploymentId">deploymentId</a>을 사용하여 버전 스쿠우를 감지하고 처리합니다. Self-Hosting에서 더 알아보기 - 버전 Skew. <a href="#/docs/app/guides/self-hosting#version-skew">↗ Self-Hosting - 버전 Skew</a></p>
`,
  en: `<p>This glossary defines common terms used throughout the Next.js documentation, including terms related to routing, rendering, and caching.</p>
<h1 id="a">A</h1>
<h2 id="app-router">App Router</h2>
<p>The Next.js router introduced in version 13, built on top of React Server Components. It uses file-system based routing and supports layouts, nested routing, loading states, error handling, and more. Learn more in the <a href="#/docs/app">App Router documentation</a>.</p>
<h2 id="app-shell">App Shell</h2>
<p>A per-route prerender containing the parts of a page that don't depend on URL data. Cached content is included when its <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> time is at least 5 minutes, since the shell is reused for longer than shorter-lived content stays fresh. Routes that read <code>cookies()</code> or <code>headers()</code> produce one that also includes session data, cached per session on the client. Used as the default prefetch payload during client navigations, the loading state when a <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetch</a> is not ready, and the fallback for <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>.</p>
<h1 id="b">B</h1>
<h2 id="build-time">Build time</h2>
<p>The stage when your application is being compiled. During build time, Next.js transforms your code into optimized files for production, generates static pages, and prepares assets for deployment. See the <a href="#/docs/app/api-reference/cli/next#next-build-options"><code>next build</code> CLI reference</a>.</p>
<h1 id="c">C</h1>
<h2 id="cache-components">Cache Components</h2>
<p>A feature that enables component and function-level caching using the <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code> directive</a>. Cache Components allows you to mix static, cached, and dynamic content within a single route by prerendering a static HTML shell that's served immediately, while dynamic content streams in when ready. Configure cache duration with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife()</code></a>, tag cached data with <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag()</code></a>, and invalidate on-demand with <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag()</code></a>. Learn more in the <a href="#/docs/app/getting-started/caching">Cache Components guide</a>.</p>
<h2 id="catch-all-segments">Catch-all Segments</h2>
<p>Dynamic route segments that can match multiple URL parts using the <code>[...folder]/page.js</code> syntax. These segments capture all remaining URL segments and are useful for implementing features like documentation sites or file browsers. Learn more in <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">Dynamic Route Segments</a>.</p>
<h2 id="client-bundles">Client Bundles</h2>
<p>JavaScript bundles sent to the browser. Next.js splits these automatically based on the <a href="#/docs/app/glossary#module-graph">module graph</a> to reduce initial payload size and load only the necessary code for each page.</p>
<h2 id="client-component">Client Component</h2>
<p>A React component that runs in the browser. In Next.js, Client Components can also be rendered on the server during initial page generation. They can use state, effects, event handlers, and browser APIs, and are marked with the <a href="#/docs/app/glossary#use-client-directive"><code>"use client"</code> directive</a> at the top of a file. Learn more in <a href="#/docs/app/getting-started/server-and-client-components">Server and Client Components</a>.</p>
<h2 id="client-side-navigation">Client-side navigation</h2>
<p>A navigation technique where the page content updates dynamically without a full page reload. Next.js uses client-side navigation with the <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> component</a>, keeping shared layouts interactive and preserving browser state. Learn more in <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">Linking and Navigating</a>.</p>
<h2 id="client-cache">Client Cache</h2>
<p>An in-memory cache in the browser that stores <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a> for visited and prefetched routes. During <a href="#/docs/app/glossary#client-side-navigation">client-side navigation</a>, Next.js serves cached <a href="#/docs/app/glossary#layout">layouts</a> and <a href="#/docs/app/glossary#loading-ui">loading states</a> instantly without a server request. Pages are not cached by default but are reused during browser back/forward navigation.</p>
<p>The client cache is cleared on page refresh. It can be invalidated programmatically with <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a>, <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a>, <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>, <a href="#/docs/app/api-reference/functions/use-router"><code>router.refresh</code></a>, <a href="#/docs/app/api-reference/functions/cookies"><code>cookies.set</code></a>, or <a href="#/docs/app/api-reference/functions/cookies"><code>cookies.delete</code></a>.</p>
<p>You can configure the client cache duration with <a href="#/docs/app/api-reference/config/next-config-js/staleTimes"><code>staleTimes</code></a> globally, or per-route via the <code>stale</code> property in <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior"><code>cacheLife</code></a> (recommended).</p>
<h2 id="code-splitting">Code Splitting</h2>
<p>The process of dividing your application into smaller JavaScript chunks based on routes. Instead of loading all code upfront, only the code needed for the current route is loaded, reducing initial load time. Next.js automatically performs code splitting based on routes. Learn more in the <a href="#/docs/app/guides/package-bundling">Package Bundling guide</a>.</p>
<h1 id="d">D</h1>
<h2 id="dynamic-rendering">Dynamic rendering</h2>
<p>When a component is rendered at request time rather than <a href="#/docs/app/glossary#build-time">build time</a>. A component becomes dynamic when it uses <a href="#/docs/app/glossary#request-time-apis">Request-time APIs</a>.</p>
<h2 id="dynamic-route-segments">Dynamic route segments</h2>
<p><a href="#/docs/app/glossary#route-segment">Route segments</a> that are generated from data at request time. Created by wrapping a folder name in square brackets (e.g., <code>[slug]</code>), they allow you to create routes from dynamic data like blog posts or product pages. Learn more in <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Route Segments</a>.</p>
<h1 id="e">E</h1>
<h2 id="environment-variables">Environment Variables</h2>
<p>Configuration values accessible at build time or request time. In Next.js, variables prefixed with <code>NEXT_PUBLIC_</code> are exposed to the browser, while others are only available server-side. Learn more in <a href="#/docs/app/guides/environment-variables">Environment Variables</a>.</p>
<h2 id="error-boundary">Error Boundary</h2>
<p>A React component that catches JavaScript errors in its child component tree and displays a fallback UI. In Next.js, create an <a href="#/docs/app/api-reference/file-conventions/error"><code>error.js</code> file</a> to automatically wrap a route segment in an error boundary. Learn more in <a href="#/docs/app/getting-started/error-handling">Error Handling</a>.</p>
<h1 id="f">F</h1>
<h2 id="font-optimization">Font Optimization</h2>
<p>Automatic font optimization using <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a>. Next.js self-hosts fonts, eliminates layout shift, and applies best practices for performance. Works with Google Fonts and local font files. Learn more in <a href="#/docs/app/getting-started/fonts">Fonts</a>.</p>
<h2 id="file-system-caching">File-system caching</h2>
<p>A Turbopack feature that stores compiler artifacts on disk between runs, reducing work across <code>next dev</code> or <code>next build</code> commands for significantly faster compile times. Learn more in <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">Turbopack FileSystem Caching</a>.</p>
<h1 id="h">H</h1>
<h2 id="hydration">Hydration</h2>
<p>React's process of attaching event handlers to the DOM to make server-rendered static HTML interactive. During hydration, React reconciles the server-rendered markup with the client-side JavaScript. Learn more in <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">Server and Client Components</a>.</p>
<h1 id="i">I</h1>
<h2 id="import-aliases">Import Aliases</h2>
<p>Custom path mappings that provide shorthand references for frequently used directories. Import aliases reduce the complexity of relative imports and make code more readable and maintainable. Learn more in <a href="#/docs/app/getting-started/installation#set-up-absolute-imports-and-module-path-aliases">Absolute Imports and Module Path Aliases</a>.</p>
<h2 id="incremental-static-regeneration-isr">Incremental Static Regeneration (ISR)</h2>
<p>A technique that allows you to update static content without rebuilding the entire site. ISR enables you to use static generation on a per-page basis while revalidating pages in the background as traffic comes in. Learn more in the <a href="#/docs/app/guides/incremental-static-regeneration">ISR guide</a> or, when using Cache Components, <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In Next.js, ISR is also known as <a href="#/docs/app/glossary#revalidation">Revalidation</a>.</p>
</blockquote>
<h2 id="intercepting-routes">Intercepting Routes</h2>
<p>A routing pattern that allows loading a route from another part of your application within the current layout. Useful for displaying content (like modals) without the user switching context, while keeping the URL shareable. Learn more in <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">Intercepting Routes</a>.</p>
<h2 id="image-optimization">Image Optimization</h2>
<p>Automatic image optimization using the <a href="#/docs/app/api-reference/components/image"><code>&lt;Image&gt;</code> component</a>. Next.js optimizes images on-demand, serves them in modern formats like WebP, and automatically handles lazy loading and responsive sizing. Learn more in <a href="#/docs/app/getting-started/images">Images</a>.</p>
<h1 id="l">L</h1>
<h2 id="layout">Layout</h2>
<p>UI that is shared between multiple pages. Layouts preserve state, remain interactive, and do not re-render on navigation. Defined by exporting a React component from a <a href="#/docs/app/api-reference/file-conventions/layout"><code>layout.js</code> file</a>. Learn more in <a href="#/docs/app/getting-started/layouts-and-pages">Layouts and Pages</a>.</p>
<h2 id="loading-ui">Loading UI</h2>
<p>Fallback UI shown while a <a href="#/docs/app/glossary#route-segment">route segment</a> is loading. Created by adding a <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code> file</a> to a folder, which automatically wraps the page in a <a href="#/docs/app/glossary#suspense-boundary">Suspense boundary</a>. Learn more in <a href="#/docs/app/api-reference/file-conventions/loading">Loading UI</a>.</p>
<h1 id="m">M</h1>
<h2 id="module-graph">Module Graph</h2>
<p>A graph of file dependencies in your app. Each file (module) is a node, and import/export relationships form the edges. Next.js analyzes this graph to determine optimal bundling and code-splitting strategies. Learn more in <a href="#/docs/app/getting-started/server-and-client-components#reducing-js-bundle-size">Server and Client Components</a>.</p>
<h2 id="metadata">Metadata</h2>
<p>Information about a page used by browsers and search engines, such as title, description, and Open Graph images. In Next.js, define metadata using the <a href="#/docs/app/api-reference/functions/generate-metadata"><code>metadata</code> export</a> or <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code> function</a> in layout or page files. Learn more in <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata and OG Images</a>.</p>
<h2 id="memoization">Memoization</h2>
<p>Caching the return value of a function so that calling the same function multiple times during a render pass (request) only executes it once. In Next.js, <code>fetch</code> <code>GET</code> requests with the same URL and options are automatically memoized across Server Components, layouts, pages, and <code>generateMetadata</code>/<code>generateStaticParams</code> (but not <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> since they are not part of the React component tree).</p>
<p>For non-<code>fetch</code> operations, use the React <a href="https://react.dev/reference/react/cache"><code>cache</code></a> function. Learn more in the <a href="#/docs/app/api-reference/functions/fetch"><code>fetch</code> API reference</a>.</p>
<h2 id="middleware">Middleware</h2>
<p>See <a href="#/docs/app/glossary#proxy">Proxy</a>.</p>
<h1 id="n">N</h1>
<h2 id="navigation-stages">Navigation stages</h2>
<p>The points at which server-rendered work becomes available during a client navigation. With <a href="#/docs/app/glossary#partial-prefetching">Partial Prefetching</a>, the stages are the <a href="#/docs/app/glossary#app-shell">App Shell</a>, a per-link prefetch, and the navigation. Learn more in the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic"><code>ensureStatic</code></a>, <a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a>, and <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a> API references.</p>
<h2 id="not-found">Not Found</h2>
<p>A special component shown when a route doesn't exist or when the <a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code> function</a> is called. Created by adding a <a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found.js</code> file</a> to your app directory. Learn more in <a href="#/docs/app/getting-started/error-handling#not-found">Error Handling</a>.</p>
<h1 id="p">P</h1>
<h2 id="private-folders">Private Folders</h2>
<p>Folders prefixed with an underscore (e.g., <code>_components</code>) that are excluded from the routing system. These folders are used for code organization and shared utilities without creating accessible routes. Learn more in <a href="#/docs/app/getting-started/project-structure#private-folders">Private Folders</a>.</p>
<h2 id="page">Page</h2>
<p>UI that is unique to a route. Defined by exporting a React component from a <a href="#/docs/app/api-reference/file-conventions/page"><code>page.js</code> file</a> within the <code>app</code> directory. Learn more in <a href="#/docs/app/getting-started/layouts-and-pages">Layouts and Pages</a>.</p>
<h2 id="parallel-routes">Parallel Routes</h2>
<p>A pattern that allows simultaneously or conditionally rendering multiple pages within the same layout. Created using named slots with the <code>@folder</code> convention, useful for dashboards, modals, and complex layouts. Learn more in <a href="#/docs/app/api-reference/file-conventions/parallel-routes">Parallel Routes</a>.</p>
<h2 id="partial-prefetching">Partial Prefetching</h2>
<p>A prefetching strategy for <a href="#/docs/app/glossary#cache-components">Cache Components</a> routes where a <code>&lt;Link&gt;</code> prefetches a per-route <a href="#/docs/app/glossary#app-shell">App Shell</a> by default instead of the full page. Enable it with <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching: true</code></a> in <code>next.config.ts</code>. Learn more in the <a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching guide</a>.</p>
<h2 id="partial-prerendering-ppr">Partial Prerendering (PPR)</h2>
<p>A rendering optimization that combines prerendering and dynamic rendering in a single route. The static shell is served immediately while dynamic content streams in when ready, providing the best of both rendering strategies. Learn more in <a href="#/docs/app/getting-started/caching">Cache Components</a>.</p>
<h2 id="prefetching">Prefetching</h2>
<p>Loading a route in the background before the user navigates to it. Next.js automatically prefetches routes linked with the <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> component</a> when they enter the viewport, making navigation feel instant. Learn more in the <a href="#/docs/app/guides/prefetching">Prefetching guide</a>.</p>
<h2 id="prerendering">Prerendering</h2>
<p>When a component is rendered at <a href="#/docs/app/glossary#build-time">build time</a> or in the background during <a href="#/docs/app/glossary#revalidation">revalidation</a>. The result is HTML and <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>, which can be cached and served from a CDN. Prerendering is the default for components that don't use <a href="#/docs/app/glossary#request-time-apis">Request-time APIs</a>.</p>
<h2 id="proxy">Proxy</h2>
<p>A file (<a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy.js</code></a>) that runs code on the server before request is completed. Used to implement server-side logic like logging, redirects, and rewrites. Formerly known as Middleware. Learn more in the <a href="#/docs/app/getting-started/proxy">Proxy guide</a>.</p>
<h1 id="r">R</h1>
<h2 id="redirect">Redirect</h2>
<p>Sending users from one URL to another. In Next.js, redirects can be configured in <a href="#/docs/app/api-reference/config/next-config-js/redirects"><code>next.config.js</code></a>, returned from <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>, or triggered programmatically with the <a href="#/docs/app/api-reference/functions/redirect"><code>redirect()</code> function</a>. Learn more in <a href="#/docs/app/guides/redirecting">Redirecting</a>.</p>
<h2 id="request-time-apis">Request-time APIs</h2>
<p>Functions that access request-specific data, causing a component to opt into <a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a>. These include:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a> - Access request cookies</li>
<li><a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a> - Access request headers</li>
<li><a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> - Access URL query parameters</li>
<li><a href="#/docs/app/api-reference/functions/draft-mode"><code>draftMode()</code></a> - Enable or check draft mode</li>
</ul>
<h2 id="runtime-rendering">Runtime rendering</h2>
<p>See <a href="#/docs/app/glossary#dynamic-rendering">Dynamic rendering</a>.</p>
<h2 id="revalidation">Revalidation</h2>
<p>The process of updating cached data. Can be time-based (using <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife()</code></a> to set cache duration) or on-demand (using <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag()</code></a> to tag data, then <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag()</code></a> to invalidate). Learn more in <a href="#/docs/app/getting-started/caching">Caching and Revalidating</a>.</p>
<h2 id="rewrite">Rewrite</h2>
<p>Mapping an incoming request path to a different destination path without changing the URL in the browser. Configured in <a href="#/docs/app/api-reference/config/next-config-js/rewrites"><code>next.config.js</code></a> or returned from <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>. Useful for proxying to external services or legacy URLs.</p>
<h2 id="route-groups">Route Groups</h2>
<p>A way to organize routes without affecting the URL structure. Created by wrapping a folder name in parentheses (e.g., <code>(marketing)</code>), route groups help organize related routes and enable per-group <a href="#/docs/app/glossary#layout">layouts</a>. Learn more in <a href="#/docs/app/api-reference/file-conventions/route-groups">Route Groups</a>.</p>
<h2 id="route-handler">Route Handler</h2>
<p>A function that handles HTTP requests for a specific route, defined in a <a href="#/docs/app/api-reference/file-conventions/route"><code>route.js</code> file</a>. Route Handlers use the Web Request and Response APIs and can handle <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods. Learn more in <a href="#/docs/app/getting-started/route-handlers">Route Handlers</a>.</p>
<h2 id="route-segment">Route Segment</h2>
<p>A part of the URL path (between two slashes) defined by a folder in the <code>app</code> directory. Each folder represents a segment in the URL structure. Learn more in <a href="#/docs/app/getting-started/project-structure">Project Structure</a>.</p>
<h2 id="rsc-payload">RSC Payload</h2>
<p>The React Server Component Payload is a compact binary representation of the rendered React Server Components tree. It contains the rendered result of Server Components, placeholders for Client Components, and props passed between them. Learn more in <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">Server and Client Components</a>.</p>
<h1 id="s">S</h1>
<h2 id="server-component">Server Component</h2>
<p>The default component type in the App Router. Server Components render on the server, can fetch data directly, and don't add to the client JavaScript bundle. They cannot use state or browser APIs. Learn more in <a href="#/docs/app/getting-started/server-and-client-components">Server and Client Components</a>.</p>
<h2 id="server-action">Server Action</h2>
<p>A <a href="#/docs/app/glossary#server-function">Server Function</a> that is passed to a Client Component as a prop or bound to a form action. Server Actions are commonly used for form submissions and data mutations. Learn more in <a href="#/docs/app/guides/server-actions">Server Actions and Mutations</a>.</p>
<h2 id="server-function">Server Function</h2>
<p>An asynchronous function that runs on the server, marked with the <a href="#/docs/app/api-reference/directives/use-server"><code>"use server"</code> directive</a>. Server Functions can be invoked from Client Components. When passed as a prop to a Client Component or bound to a form action, they are called <a href="#/docs/app/glossary#server-action">Server Actions</a>. Learn more in <a href="https://react.dev/reference/rsc/server-functions">React Server Functions</a>.</p>
<h2 id="static-export">Static Export</h2>
<p>A deployment mode that generates a fully static site with HTML, CSS, and JavaScript files. Enabled by setting <code>output: 'export'</code> in <code>next.config.js</code>. Static exports can be hosted on any static file server without a Node.js server. Learn more in <a href="#/docs/app/guides/static-exports">Static Exports</a>.</p>
<h2 id="static-rendering">Static rendering</h2>
<p>See <a href="#/docs/app/glossary#prerendering">Prerendering</a>.</p>
<h2 id="static-assets">Static Assets</h2>
<p>Files such as images, fonts, videos, and other media that are served directly without processing. Static assets are typically stored in the <code>public</code> directory and referenced by their relative paths. Learn more in <a href="#/docs/app/api-reference/file-conventions/public-folder">Static Assets</a>.</p>
<h2 id="static-shell">Static Shell</h2>
<p>The prerendered HTML structure of a page that's served immediately to the browser. With <a href="#/docs/app/glossary#partial-prerendering-ppr">Partial Prerendering</a>, the static shell includes all statically renderable content plus <a href="#/docs/app/glossary#suspense-boundary">Suspense boundary</a> fallbacks for dynamic content that streams in later.</p>
<h2 id="streaming">Streaming</h2>
<p>A technique that allows the server to send parts of a page to the client as they become ready, rather than waiting for the entire page to render. Enabled automatically with <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> or manual <code>&lt;Suspense&gt;</code> boundaries. Learn more in the <a href="#/docs/app/guides/streaming">Streaming guide</a>.</p>
<h2 id="suspense-boundary">Suspense boundary</h2>
<p>A React <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> component that wraps async content and displays fallback UI while it loads. In Next.js, Suspense boundaries define where the <a href="#/docs/app/glossary#static-shell">static shell</a> ends and <a href="#/docs/app/glossary#streaming">streaming</a> begins, enabling <a href="#/docs/app/glossary#partial-prerendering-ppr">Partial Prerendering</a>.</p>
<h1 id="t">T</h1>
<h2 id="turbopack">Turbopack</h2>
<p>A fast, Rust-based bundler built for Next.js. Turbopack is the default bundler for <code>next dev</code> and available for <code>next build</code>. It provides significantly faster compilation times compared to Webpack. Learn more in <a href="#/docs/app/api-reference/turbopack">Turbopack</a>.</p>
<h2 id="tree-shaking">Tree Shaking</h2>
<p>The process of removing unused code from your JavaScript bundles during the build process. Next.js automatically tree-shakes your code to reduce bundle sizes. Learn more in the <a href="#/docs/app/guides/package-bundling">Package Bundling guide</a>.</p>
<h1 id="u">U</h1>
<h2 id="url-data">URL data</h2>
<p>Data that identifies a specific URL, such as the pathname and query parameters. In the App Router this means <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code></a> and <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a>, and the client hooks that read them like <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname</code></a> and <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams</code></a>. URL data varies per link, not per session, so it can't be part of a shared <a href="#/docs/app/glossary#app-shell">App Shell</a>.</p>
<h2 id="use-cache-directive"><code>"use cache"</code> Directive</h2>
<p>A directive that marks a component or function as cacheable. It can be placed at the top of a file to indicate that all exports in the file are cacheable, or inline at the top of a function or component to mark that specific scope as cacheable. Learn more in the <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code> reference</a>.</p>
<h2 id="use-client-directive"><code>"use client"</code> Directive</h2>
<p>A special React directive that marks the boundary between server and client code. It must be placed at the top of a file, before any imports or other code. It indicates that React Components, helper functions, variable declarations, and all imported dependencies should be included in the <a href="#/docs/app/glossary#client-bundles">client bundle</a>. Learn more in the <a href="#/docs/app/api-reference/directives/use-client"><code>"use client"</code> reference</a>.</p>
<h2 id="use-server-directive"><code>"use server"</code> Directive</h2>
<p>A directive that marks a function as a <a href="#/docs/app/glossary#server-function">Server Function</a> that can be called from client-side code. It can be placed at the top of a file to indicate that all exports in the file are Server Functions, or inline at the top of a function to mark that specific function. Learn more in the <a href="#/docs/app/api-reference/directives/use-server"><code>"use server"</code> reference</a>.</p>
<h1 id="v">V</h1>
<h2 id="version-skew">Version skew</h2>
<p>After a new version of your application is deployed, clients that are still active may reference JavaScript, CSS, or data from an older build. This mismatch between client and server versions is called version skew, and it can cause missing assets, Server Action errors, and navigation failures. Next.js uses <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> to detect and handle version skew. Learn more in <a href="#/docs/app/guides/self-hosting#version-skew">Self-Hosting - Version Skew</a>.</p>
`
})
