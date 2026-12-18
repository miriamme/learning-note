registerDocument("/docs/app/api-reference/file-conventions", {
  ko: `<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: 메타데이터 파일 형식의 API 문서.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config">Route Segment Config</a>: Next.js 경로 세그먼트에 대한 옵션을 구성하는 방법에 대해 알아보세요.</li>
<li><a href="#/docs/app/api-reference/file-conventions/default">default.js</a>: default.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a>: 동적 세그먼트를 사용하여 URL 경로 퍼러를 읽고 동적 데이터에서 경로를 생성합니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/error">error.js</a>: 오류.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden">forbidden.js</a>: forbidden.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/instrumentation-client">instrumentation-client.js</a>: 다음의 애플리케이션의 프론트엔드 성능을 추적하고 모니터링하는 클라이언트 측 계측을 추가하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/file-conventions/instrumentation">instrumentation.js</a>: instrumentation.js 파일에 대한 API 참조.</li>
<li>경로의 상호명: 현재 레이아웃 내에서 새로운 경로를 로드하기 위해 교차점을 사용하여 브라우저 URL을 마커링하고, modals와 같은 고급 라우팅 패턴에 유용합니다. <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">↗ 경로 가로채기</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a>: layout.js 파일에 대한 API 참조.</li>
<li>Load.js: load.js 파일에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/mdx-components">mdx-components.js</a>: mdx-components.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a>: not-found.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/page">page.js</a>: 페이지의 API 참조.js 파일.</li>
<li>평행한 경로: 동시에 탐색될 수 있는 동일한 전망에 있는 1개 또는 더 많은 페이지를 집중하십시오. 높게 동적인 신청을 위한 본. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ 병렬 라우트</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy-go">proxy.go</a>: proxy.go 파일 규정을 가진 실험적인 Go Proxy (middleware)를 쓰기 위한 API 참고.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: proxy.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/public-folder">public</a>: Next.js는 이미지와 같은 정적 파일을 제공 할 수 있습니다., public directory. 당신은 어떻게 작동 하는지 배울 수 있습니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-go">route.go</a>: route.go 파일 규정을 가진 실험적인 Go API endpoints를 건축하는 API 참고.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-groups">Route Groups</a>: Route Groups는 Next.js 애플리케이션을 다른 섹션으로 분할하는 데 사용될 수 있습니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: route.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/src-folder">src</a>: root \`pages\` 디렉터리에 \`src\`폴더를 대체할 때 페이지를 저장합니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/template">template.js</a>: Template.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized">unauthorized.js</a>: unauthorized.js 특수 파일에 대한 API 참조.</li>
</ul>
`,
  en: `<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: API documentation for the metadata file conventions.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config">Route Segment Config</a>: Learn about how to configure options for Next.js route segments.</li>
<li><a href="#/docs/app/api-reference/file-conventions/default">default.js</a>: API Reference for the default.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a>: Use Dynamic Segments to read URL path params and generate routes from dynamic data.</li>
<li><a href="#/docs/app/api-reference/file-conventions/error">error.js</a>: API reference for the error.js special file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden">forbidden.js</a>: API reference for the forbidden.js special file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/instrumentation-client">instrumentation-client.js</a>: Learn how to add client-side instrumentation to track and monitor your Next.js application's frontend performance.</li>
<li><a href="#/docs/app/api-reference/file-conventions/instrumentation">instrumentation.js</a>: API reference for the instrumentation.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/intercepting-routes">Intercepting Routes</a>: Use intercepting routes to load a new route within the current layout while masking the browser URL, useful for advanced routing patterns such as modals.</li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a>: API reference for the layout.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>: API reference for the loading.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/mdx-components">mdx-components.js</a>: API reference for the mdx-components.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a>: API reference for the not-found.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/page">page.js</a>: API reference for the page.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/parallel-routes">Parallel Routes</a>: Simultaneously render one or more pages in the same view that can be navigated independently. A pattern for highly dynamic applications.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy-go">proxy.go</a>: API reference for writing experimental Go Proxy (middleware) with the proxy.go file convention.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: API reference for the proxy.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/public-folder">public</a>: Next.js allows you to serve static files, like images, in the public directory. You can learn how it works here.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-go">route.go</a>: API reference for building experimental Go API endpoints with the route.go file convention.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-groups">Route Groups</a>: Route Groups can be used to partition your Next.js application into different sections.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: API reference for the route.js special file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/src-folder">src</a>: Save pages under the \`src\` folder as an alternative to the root \`pages\` directory.</li>
<li><a href="#/docs/app/api-reference/file-conventions/template">template.js</a>: API Reference for the template.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized">unauthorized.js</a>: API reference for the unauthorized.js special file.</li>
</ul>
`
})
