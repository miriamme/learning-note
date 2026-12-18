registerDocument("/faq/cloudflare-workers", {
  ko: `<p>Cloudflare 노동자와 Nest는 다른 문제를 해결하고, 많은 시스템은 둘 다 사용합니다. Workers는 Cloudflare의 네트워크에서 작은 기능을 실행하며 각 사용자에게는 서버가 실행되지 않습니다. Nest는, 보통 긴 실행 Node.js 프로세스를 구성합니다. 이 페이지는 당신이 선택하는 데 도움이됩니다.</p>
<h2 id="when-to-use-which">사용 할 때</h2>
<table>
<thead>
<tr>
<th>당신이 건물</th>
<th>더 나은 적합</th>
<th>왜</th>
</tr>
</thead>
<tbody><tr>
<td>사이트 또는 API 앞에 논리: 리디렉션, A/B 테스트, 리다이빙 헤더, 토큰 확인</td>
<td>노동자</td>
<td>그것은 모든 사용자에 가까운 실행, 요청 전에 당신의 기원에 도달</td>
</tr>
<tr>
<td>몇 가지 경로와 작은 API, 스파이크 또는 모든 것에 몹시 오는 트래픽</td>
<td>노동자</td>
<td>idle이 없으면 서버가 실행되지 않습니다.</td>
</tr>
<tr>
<td>많은 모듈과 함께 백업, 또는 여러 개발자가 작업</td>
<td>Nest</td>
<td>모듈, 의존성 주입, 가드 및 파이프는 하나의 구조를 제공하고, 서비스는 테스트가 쉽습니다.</td>
</tr>
<tr>
<td>거래와 연결 풀과 관계있는 데이터베이스</td>
<td>Nest</td>
<td>긴 실행 과정은 풀을 유지합니다. 노동자는 Hyperdrive 또는 D1를 통해 데이터베이스에 도달</td>
</tr>
<tr>
<td>몇 분 동안 실행되는 배경 작업, 또는 큐 소비자</td>
<td>Nest</td>
<td>여러분의 프로세스에서 퀘스트와 일정한 작업이 실행됩니다. 작업자는 퀘스트, Cron Triggers 및 Workflows가 있습니다. 이는 Cloudflare의 자체입니다. <a href="#/application/queues">↗ 큐</a> <a href="#/application/task-scheduling">↗ scheduled jobs</a></td>
</tr>
<tr>
<td>중 CPU 또는 메모리 작업, 또는 네이티브 Node.js 모듈</td>
<td>Nest</td>
<td>노동자의 격리는 한계가 있습니다, 아래에 목록으로 만드는</td>
</tr>
<tr>
<td>많은 방과 WebSockets</td>
<td>어느 쪽</td>
<td>Nest는 <a href="#/websockets/gateways">게이트웨이</a>를 가지고 있으며, Workers는 튼튼한 객체가 있습니다.</td>
</tr>
<tr>
<td>다른 클라우드에서 실행 중인 경우, 또는 자체 서버에서</td>
<td>Nest</td>
<td>Node.js가 어디에서나 실행되며, KV와 D1과 같은 작업자 바인딩이 Cloudflare에 코드를 묶습니다.</td>
</tr>
</tbody></table>
<p>Cloudflare는 한계를 나열합니다. 쓰기의 시간에, isolate는 128 MB의 메모리와 1 초를 시작, 그리고 요청은 기본으로 CPU 시간의 30 초를, 최대 5 유료 계획에서 분. <a href="https://developers.cloudflare.com/workers/platform/limits/">↗ lists its limits</a></p>
<h2 id="use-both">모두 사용</h2>
<p>작업자는 Nest 애플리케이션의 앞에 앉아있을 수 있습니다 : 그것은 가장자리에 할 수 있는 답변, 나머지를 전달합니다. 쿠키, 헤더 및 신체는 변경되지 않습니다 :</p>
<pre data-lang='typescript title="worker.ts"'><code>interface Env {
  API_ORIGIN: string;
}

export default {
  fetch(request: Request, env: Env) {
    const { pathname, search } = new URL(request.url);
    if (pathname.startsWith('/api/')) {
      return fetch(\`\${env.API_ORIGIN}\${pathname}\${search}\`, request);
    }
    return new Response(\`Hello from \${request.cf?.colo ?? 'the edge'}\`);
  },
};</code></pre>
<p>Nest는 Node.js 호스트(<a href="#/deployment">Deployment</a> 참조)에서 실행되며, <a href="https://developers.cloudflare.com/containers/">Cloudflare Containers</a>를 포함한 컨테이너 이미지를 작업자에 따라 실행합니다.</p>
<h2 id="can-nest-run-on-a-worker">Nest가 노동자에 달려 있습니까?</h2>
<p>그것은 할 수 있지만 Nest는 공식적으로 그것을 지원하지 않으며, 그것은 거의 모두의 최고입니다. 노동자는 <code>node:http</code>를 실행, 그래서 Express 어댑터는 <code>workerd</code>에서 시작합니다. 컨트롤러와 프로바이더와 함께 애플리케이션은 약 500 KB의 삭제에 온다. 기대하는 것:</p>
<ul>
<li>의존성 주입은 <code>@Inject()</code>을 필요로 합니다. esbuild를 가진 노동자 뭉치, 이는 데코레이터 메타데이터를 방출하지 않는, 그래서 의존성은 <code>constructor(@Inject(TodosService) todos: TodosService)</code>로 지명된 그것의 토큰을 필요로 합니다.</li>
<li>선택 패키지는 별명으로 갖춰야 합니다. <code>class-validator</code>과 <code>@nestjs/microservices</code>와 같은 Nest 짐 포장은 설치되면, 그리고 번들러는 어쨌든 해결하기 위하여 묶습니다.</li>
<li>애플리케이션 bootstraps는 새로운 고립 된 모든, 그리고 그 시간은 시작 제한에 대한 계산. 메모리의 상태는 고립 사이에서 공유되지 않습니다.</li>
<li>일부 기능은 <a href="#/websockets/gateways">WebSocket Gateways</a>, Shutdown Hooks 및 TCP microservice 수송과 같은 사용할 수 없습니다. <a href="#/fundamentals/lifecycle-events">↗ shutdown hooks</a> <a href="#/microservices/basics">↗ microservice transports</a></li>
</ul>
<p>당신이 후원자의 대부분을 원하면, 그들을 위해 작성된 프레임워크는 더 나은 적합. Nest를 원한다면, 긴 실행 과정을 얻을 수있는 위치를 실행하고, 앞의 노동자를 넣어.</p>
`,
  en: `<p>Cloudflare Workers and Nest solve different problems, and many systems use both. Workers run small functions across Cloudflare's network, close to each user, with no server to keep running. Nest organizes a backend, usually a long-running Node.js process. This page helps you choose.</p>
<h2 id="when-to-use-which">When to use which</h2>
<table>
<thead>
<tr>
<th>What you're building</th>
<th>Better fit</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Logic in front of a site or an API: redirects, A/B tests, rewriting headers, checking a token</td>
<td>Workers</td>
<td>It runs close to every user, before a request reaches your origin</td>
</tr>
<tr>
<td>A small API with a few routes, and traffic that comes in spikes or barely at all</td>
<td>Workers</td>
<td>It costs nothing while idle, and there's no server to run</td>
</tr>
<tr>
<td>A backend with many modules, or several developers working on it</td>
<td>Nest</td>
<td>Modules, dependency injection, guards and pipes give it one structure, and services are easy to test</td>
</tr>
<tr>
<td>A relational database with transactions and a connection pool</td>
<td>Nest</td>
<td>A long-running process keeps its pool. A Worker reaches a database through Hyperdrive or D1</td>
</tr>
<tr>
<td>Background jobs that run for minutes, or queue consumers</td>
<td>Nest</td>
<td><a href="#/application/queues">Queues</a> and <a href="#/application/task-scheduling">scheduled jobs</a> run in your process. Workers have Queues, Cron Triggers and Workflows, which are Cloudflare's own</td>
</tr>
<tr>
<td>Heavy CPU or memory work, or native Node.js modules</td>
<td>Nest</td>
<td>A Worker's isolate has limits, listed below</td>
</tr>
<tr>
<td>WebSockets with many rooms</td>
<td>Either</td>
<td>Nest has <a href="#/websockets/gateways">gateways</a>, and Workers have Durable Objects</td>
</tr>
<tr>
<td>Something that has to run on another cloud, or on your own servers</td>
<td>Nest</td>
<td>It runs anywhere Node.js does, while Worker bindings such as KV and D1 tie the code to Cloudflare</td>
</tr>
</tbody></table>
<p>Cloudflare <a href="https://developers.cloudflare.com/workers/platform/limits/">lists its limits</a>, which may change. At the time of writing, an isolate gets 128 MB of memory and one second to start, and a request gets 30 seconds of CPU time by default, up to 5 minutes on a paid plan.</p>
<h2 id="use-both">Use both</h2>
<p>A Worker can sit in front of a Nest application: it answers what it can at the edge, and passes the rest on. Cookies, headers and bodies go through unchanged:</p>
<pre data-lang='typescript title="worker.ts"'><code>interface Env {
  API_ORIGIN: string;
}

export default {
  fetch(request: Request, env: Env) {
    const { pathname, search } = new URL(request.url);
    if (pathname.startsWith('/api/')) {
      return fetch(\`\${env.API_ORIGIN}\${pathname}\${search}\`, request);
    }
    return new Response(\`Hello from \${request.cf?.colo ?? 'the edge'}\`);
  },
};</code></pre>
<p>Nest then runs on any Node.js host (see <a href="#/deployment">Deployment</a>), including <a href="https://developers.cloudflare.com/containers/">Cloudflare Containers</a>, which run a container image alongside your Workers.</p>
<h2 id="can-nest-run-on-a-worker">Can Nest run on a Worker?</h2>
<p>It can, but Nest doesn't officially support it, and it's rarely the best of both. Workers implement <code>node:http</code>, so the Express adapter starts in <code>workerd</code>. An application with a controller and a provider comes to about 500 KB gzipped. What to expect:</p>
<ul>
<li><strong>Dependency injection needs <code>@Inject()</code>.</strong> Workers bundle with esbuild, which doesn't emit decorator metadata, so a dependency needs its token named, as with <code>constructor(@Inject(TodosService) todos: TodosService)</code>.</li>
<li><strong>Optional packages have to be aliased.</strong> Nest loads packages such as <code>class-validator</code> and <code>@nestjs/microservices</code> only if they're installed, and the bundler tries to resolve them anyway.</li>
<li><strong>The application bootstraps in every new isolate</strong>, and that time counts against the startup limit. State in memory isn't shared between isolates.</li>
<li><strong>Some features aren't available</strong>, such as <a href="#/websockets/gateways">WebSocket gateways</a>, <a href="#/fundamentals/lifecycle-events">shutdown hooks</a> and TCP <a href="#/microservices/basics">microservice transports</a>.</li>
</ul>
<p>If you want Workers for most of the backend, a framework written for them is a better fit. If you want Nest, run it where it gets a long-running process, and put a Worker in front.</p>
`
})
