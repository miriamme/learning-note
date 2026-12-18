registerDocument("/fundamentals/platform-agnosticism", {
  ko: `<p>Nest는 플랫폼 -agnostic 프레임워크입니다. 재사용 가능한 논리 부품을 개발하고 다양한 종류의 응용 분야에 사용할 수 있습니다. 예를 들어 대부분의 구성 요소는 다른 하위 HTTP 서버 프레임워크 (예를 들어, Express 및 Fastify)를 가로지르지 않고도 다른 유형의 애플리케이션 (예를들면 HTTP 서버, 다른 전송 레이어와 마이크로서비스, WebSockets)을 통해 변경할 수 있습니다.</p>
<h2 id="build-once-use-everywhere">한번 빌드를 설명하고, 어디에나 사용하세요.</h2>
<p>문서 <strong>개요</strong>는 주로 HTTP 서버 프레임워크(예: REST API 또는 MVC-style 서버 측 렌더링 앱 제공)를 사용하여 코딩 기술을 보여줍니다. 그러나 모든 건물 블록은 다른 운송 층 (<a href="#/microservices/basics">microservices</a> 또는 <a href="#/websockets/gateways">WebSockets</a>)의 상단에 사용할 수 있습니다.</p>
<p>Nest는 전용 <a href="#/graphql/quick-start">GraphQL</a> 모듈을 갖추고 있습니다. REST API와 GraphQL을 사용해서 API 레이어로 사용할 수 있습니다.</p>
<p>또한, 애플리케이션 컨텍스트 기능은 cron 작업 및 CLI 앱을 포함한 Nest의 최상위 Node.js 애플리케이션의 모든 종류를 구축할 수 있습니다. <a href="#/standalone-applications">↗ application context</a></p>
<p>Nest는 Node.js 앱을 위한 전체 권장 플랫폼으로 구성되며, 모듈성 및 재사용성에 더 높은 수준의 기능을 제공합니다. 한번 빌드하면 어디서든 사용할 수 있습니다.</p>
`,
  en: `<p>Nest is a platform-agnostic framework. You can develop <strong>reusable logical parts</strong> and use them across different types of applications. For example, most components can be reused without change across different underlying HTTP server frameworks (e.g., Express and Fastify), and even across different <em>types</em> of applications (e.g., HTTP servers, microservices with different transport layers, and WebSockets).</p>
<h2 id="build-once-use-everywhere">Build once, use everywhere</h2>
<p>The <strong>Overview</strong> section of the documentation primarily shows coding techniques using HTTP server frameworks (e.g., apps providing a REST API or an MVC-style server-side rendered app). However, all those building blocks can be used on top of different transport layers (<a href="#/microservices/basics">microservices</a> or <a href="#/websockets/gateways">WebSockets</a>).</p>
<p>Nest also comes with a dedicated <a href="#/graphql/quick-start">GraphQL</a> module. You can use GraphQL as your API layer interchangeably with a REST API.</p>
<p>In addition, the <a href="#/standalone-applications">application context</a> feature lets you build any kind of Node.js application on top of Nest, including cron jobs and CLI apps.</p>
<p>Nest aims to be a full-fledged platform for Node.js apps that brings a higher level of modularity and reusability to your applications. Build once, use everywhere.</p>
`
})
