registerDocument("/recipes/socket-activation", {
  ko: `<p>소켓 활성화로, 서비스 관리자는 당신의 신청을 위한 듣는 소켓을 엽니다. 체계적인 듣는 항구에, 시작합니다 신청이 첫번째 연결이 도착할 때, 그리고 소켓을 위에 핸드를 시작합니다. 애플리케이션이 시작되거나 재시작하는 동안 도착하는 연결은 대신 커널의 큐에 기다립니다. <a href="https://systemd.io/">↗ systemd</a></p>
<p>이것은 거의 불균형, 내부 공구, 관리 패널, 또는 발달 또는 staging 기계의 많은 서비스로 불리는 서비스를 위해 유용합니다. 신청이 요청없이 몇 번 출구를 닫으면, 그런 서비스는 아무도 그것을 사용하지 않는 동안 메모리를 보유하지 않습니다. 비용은 추운 시작입니다. 일시 중지 후 첫 번째 요청은 Node.js가 애플리케이션 및 Nest 부트 스트랩을로드 할 때까지 기다립니다.</p>
<blockquote>
<p>서비스 관리자가 전달 한 소켓에 <strong>Hint</strong> Listening은 Node.js의 <a href="https://nodejs.org/api/net.html#serverlistenhandle-backlog-callback">server.listen()</a>의 기능입니다. Windows에서 지원되지 않습니다.</p>
</blockquote>
<h2 id="systemd-units">systemd 단위</h2>
<p>소켓 단위를, 예를 들면 <code>/etc/systemd/system/my-app.socket</code>를 창조하십시오:</p>
<pre data-lang="bash"><code>[Socket]
ListenStream=3000

[Install]
WantedBy=sockets.target</code></pre>
<p>다음에, 같은 이름과 서비스 단위를 만들, <code>/etc/systemd/system/my-app.service</code>:</p>
<pre data-lang="bash"><code>[Service]
WorkingDirectory=/srv/my-app
ExecStart=/usr/bin/node dist/main.js
Restart=on-failure</code></pre>
<p>그런 다음 소켓 만 활성화하십시오. systemd는 첫 번째 연결에서 <code>my-app.service</code>을 시작합니다.</p>
<pre data-lang="bash"><code>$ sudo systemctl daemon-reload
$ sudo systemctl enable --now my-app.socket</code></pre>
<blockquote>
<p><code>ExecStart</code>에서 <code>node</code>을 직접 시작합니다. 시스템 된 파일 descriptor <code>3</code>로 소켓을 통과하고 <code>LISTEN_FDS</code> 및 <code>LISTEN_PID</code> 환경 변수를 설정하면 <code>LISTEN_PID</code>가 시작된 프로세스의 ID입니다. <code>npm start</code>, <code>nest start</code> 또는 쉘 스크립트를 사이에 사용하면 <code>LISTEN_PID</code>는 애플리케이션의 프로세스와 일치하지 않습니다. 아래 부츠 스트랩은 포트에 들러서 <code>EADDRINUSE</code>로 실패했습니다. 이미 시스템이 붙기 때문에.</p>
</blockquote>
<blockquote>
<p>단위 파일없이 시도하는 <strong>Hint</strong>, <code>systemd-socket-activate --listen=3000 node dist/main.js</code>을 실행. 소켓을 동일한 방식으로 통과하지만 한 번만 애플리케이션을 시작합니다. <code>NODE_ENV</code>와 같은 변수를 전달하지 않습니다. <code>--setenv=NODE_ENV</code>로 이름을 붙지 않는 경우.</p>
</blockquote>
<h2 id="bootstrap">부트 스트랩</h2>
<p><code>main.ts</code> 파일에서, 애플리케이션이이 방법을 시작했을 때 통과 된 소켓을 듣고, 그렇지 않으면 포트에 :</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  // Set by systemd when it passes the listening socket to this process
  const activated =
    process.env.LISTEN_FDS === '1' &amp;&amp;
    process.env.LISTEN_PID === String(process.pid);

  if (activated) {
    await app.listen({ fd: 3 } as any);
  } else {
    await app.listen(process.env.PORT ?? 3000);
  }
}

await bootstrap();</code></pre>
<p>Express 및 Node 어댑터는 Node.js의 <code>server.listen()</code>에 옵션 객체를 전달하지만 <code>listen()</code> 태핑은 포트만 허용하므로 캐스트를 사용합니다. Fastify 어댑터는 <code>fd</code>을 입력 한 듣 옵션에 허용합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
);
// ...
await app.listen({ fd: 3 });</code></pre>
<h2 id="exiting-when-idle">idle이 종료하는 것</h2>
<p>systemd는 자체에 애플리케이션을 중지하지 않습니다. 메모리를 무료로하려면 요청없이 몇 번의 애플리케이션을 종료하고 시스템화가 다시 다음 연결에서 시작합니다. 다음 돕는 HTTP 서버에서 in-flight 요청을 계산하므로 모든 어댑터와 작동하며 라우트 핸들러에 도달하지 않는 요청을 볼 수 있습니다.</p>
<pre data-lang='typescript title="exit-when-idle.ts"'><code>import type { INestApplication } from '@nestjs/common';
import type { Server } from 'node:http';

export function exitWhenIdle(app: INestApplication, idleMs: number) {
  const server: Server = app.getHttpServer();
  let inFlight = 0;
  let timer: NodeJS.Timeout | undefined;

  const scheduleExit = () =&gt; {
    timer = setTimeout(async () =&gt; {
      await app.close();
      process.exit(0);
    }, idleMs);
  };

  server.on('request', (req, res) =&gt; {
    inFlight++;
    clearTimeout(timer);
    res.once('close', () =&gt; {
      if (--inFlight === 0) {
        scheduleExit();
      }
    });
  });
  scheduleExit();
}</code></pre>
<p>한 번 신청이 통과 한 소켓에 들립니다.</p>
<pre data-lang="typescript"><code>if (activated) {
  await app.listen({ fd: 3 } as any);
  exitWhenIdle(app, 5 * 60_000); // Exit after 5 minutes without requests
}</code></pre>
<p><code>app.close()</code>은 <code>enableShutdownHooks()</code>와 동일한 폐쇄 후크를 실행하면 <code>SIGTERM</code>로 서비스를 중지합니다. <code>0</code> 출구는 서비스가 깨끗하게 중단되었는지, 그래서 <code>Restart=on-failure</code>는 다시 시작하지 않습니다. 체계적으로 소켓의 그것의 자신의 사본을 유지, 그래서 애플리케이션 출구가 다음 시작을 기다리고있는 동안 도착하는 연결. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ shutdown hooks</a></p>
<p>helper는 HTTP 요청만을 계산합니다. 서버가 중단될 때까지 서버가 중단된 이벤트 스트림을 계산하지만, 웹소켓 연결이 실행되지 않습니다. 애플리케이션 사용 하는 경우 WebSockets, 또한 서버의 <code>upgrade</code> 이벤트의 소켓을 계산할 때까지.</p>
<h2 id="things-to-keep-in-mind">마음에서 계속해야 할 것들</h2>
<ul>
<li><code>Restart=on-failure</code>을 사용하지 않는 <code>Restart=always</code>. <code>always</code>로, 시스템화는 idle에 종료한 후 다시 애플리케이션을 시작합니다.</li>
<li>애플리케이션에 요청을 보내고 실행을 유지하고 시간을 보내는 상태 검사 및 가동 시간 모니터.</li>
<li>일정한 작업 (<a href="#/application/task-scheduling">작업 스케줄링</a> 참조) 및 큐어 소비자는 애플리케이션이 중지되는 동안 실행되지 않습니다. 유지되는 과정에서 실행하십시오.</li>
<li>일시 중지 후 첫 번째 요청은 async 프로바이더가 열린 데이터베이스 연결을 포함하여 전체 부트 스트랩을 기다립니다. <a href="#/faq/serverless">Serverless</a> 장은 단축하는 방법을 보여줍니다. Node.js는 컴파일 캐시를 시작 사이에 재사용할 수 있습니다. <code>Environment=NODE_COMPILE_CACHE=/var/cache/my-app</code>과 <code>CacheDirectory=my-app</code>를 서비스 단위로 추가합니다. Node.js는 프로세스 종료 시 캐시를 작성하고 <code>enableShutdownHooks()</code>가 작성하지 않고 <code>SIGTERM</code>에 의해 사망한 프로세스를 작성합니다. <a href="#/fundamentals/async-providers">↗ async providers</a> <a href="https://nodejs.org/api/module.html#module-compile-cache">↗ compile cache</a></li>
</ul>
`,
  en: `<p>With socket activation, the service manager opens the listening socket for your application. <a href="https://systemd.io/">systemd</a> listens on the port, starts the application when the first connection arrives, and hands the socket over to it. Connections that arrive while the application starts or restarts wait in the kernel's queue instead of being refused.</p>
<p>This is useful for services that are called rarely, such as internal tools, admin panels, or the many services of a development or staging machine. If the application also exits after some time without requests, such a service holds no memory while nobody uses it. The cost is a cold start: the first request after a pause waits until Node.js loads the application and Nest bootstraps it.</p>
<blockquote>
<p><strong>Hint</strong> Listening on a socket passed by the service manager is a feature of Node.js's <a href="https://nodejs.org/api/net.html#serverlistenhandle-backlog-callback"><code>server.listen()</code></a>. It is not supported on Windows.</p>
</blockquote>
<h2 id="systemd-units">systemd units</h2>
<p>Create a socket unit, for example <code>/etc/systemd/system/my-app.socket</code>:</p>
<pre data-lang="bash"><code>[Socket]
ListenStream=3000

[Install]
WantedBy=sockets.target</code></pre>
<p>Next to it, create a service unit with the same name, <code>/etc/systemd/system/my-app.service</code>:</p>
<pre data-lang="bash"><code>[Service]
WorkingDirectory=/srv/my-app
ExecStart=/usr/bin/node dist/main.js
Restart=on-failure</code></pre>
<p>Then enable the socket only. systemd starts <code>my-app.service</code> on the first connection:</p>
<pre data-lang="bash"><code>$ sudo systemctl daemon-reload
$ sudo systemctl enable --now my-app.socket</code></pre>
<blockquote>
<p><strong>Warning</strong> Start <code>node</code> directly in <code>ExecStart</code>. systemd passes the socket as file descriptor <code>3</code> and sets the <code>LISTEN_FDS</code> and <code>LISTEN_PID</code> environment variables, where <code>LISTEN_PID</code> is the ID of the process it started. With <code>npm start</code>, <code>nest start</code>, or a shell script in between, <code>LISTEN_PID</code> doesn't match your application's process. The bootstrap below then falls back to listening on the port, which fails with <code>EADDRINUSE</code> because systemd already holds it.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> To try it without unit files, run <code>systemd-socket-activate --listen=3000 node dist/main.js</code>. It passes the socket the same way, but starts the application only once. It also doesn't forward variables such as <code>NODE_ENV</code> unless you name them with <code>--setenv=NODE_ENV</code>.</p>
</blockquote>
<h2 id="bootstrap">Bootstrap</h2>
<p>In your <code>main.ts</code> file, listen on the passed socket when the application was started this way, and on a port otherwise:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  // Set by systemd when it passes the listening socket to this process
  const activated =
    process.env.LISTEN_FDS === '1' &amp;&amp;
    process.env.LISTEN_PID === String(process.pid);

  if (activated) {
    await app.listen({ fd: 3 } as any);
  } else {
    await app.listen(process.env.PORT ?? 3000);
  }
}

await bootstrap();</code></pre>
<p>The Express and Node adapters pass the options object to Node.js's <code>server.listen()</code> as is, but their <code>listen()</code> typings accept only a port, hence the cast. The Fastify adapter accepts <code>fd</code> in its typed listen options:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
);
// ...
await app.listen({ fd: 3 });</code></pre>
<h2 id="exiting-when-idle">Exiting when idle</h2>
<p>systemd doesn't stop the application on its own. To free its memory, let the application exit after some time without requests, and systemd starts it again on the next connection. The following helper counts in-flight requests on the underlying HTTP server, so it works with every adapter and also sees requests that never reach a route handler:</p>
<pre data-lang='typescript title="exit-when-idle.ts"'><code>import type { INestApplication } from '@nestjs/common';
import type { Server } from 'node:http';

export function exitWhenIdle(app: INestApplication, idleMs: number) {
  const server: Server = app.getHttpServer();
  let inFlight = 0;
  let timer: NodeJS.Timeout | undefined;

  const scheduleExit = () =&gt; {
    timer = setTimeout(async () =&gt; {
      await app.close();
      process.exit(0);
    }, idleMs);
  };

  server.on('request', (req, res) =&gt; {
    inFlight++;
    clearTimeout(timer);
    res.once('close', () =&gt; {
      if (--inFlight === 0) {
        scheduleExit();
      }
    });
  });
  scheduleExit();
}</code></pre>
<p>Call it once the application listens on the passed socket:</p>
<pre data-lang="typescript"><code>if (activated) {
  await app.listen({ fd: 3 } as any);
  exitWhenIdle(app, 5 * 60_000); // Exit after 5 minutes without requests
}</code></pre>
<p><code>app.close()</code> runs the same <a href="#/fundamentals/lifecycle-events#application-shutdown">shutdown hooks</a> as <code>enableShutdownHooks()</code> does when systemd stops the service with <code>SIGTERM</code>. Exit code <code>0</code> tells systemd that the service stopped cleanly, so <code>Restart=on-failure</code> doesn't start it again. systemd keeps its own copy of the socket open, so a connection that arrives while the application exits waits for the next start.</p>
<p>The helper counts HTTP requests only. A server-sent events stream counts until the client disconnects, but an open WebSocket connection doesn't. If your application uses WebSockets, also count the sockets of the server's <code>upgrade</code> event until they close.</p>
<h2 id="things-to-keep-in-mind">Things to keep in mind</h2>
<ul>
<li>Use <code>Restart=on-failure</code>, not <code>Restart=always</code>. With <code>always</code>, systemd starts the application again right after it exits on idle.</li>
<li>Health checks and uptime monitors that send requests to the application start it and keep it running.</li>
<li>Scheduled jobs (see <a href="#/application/task-scheduling">Task scheduling</a>) and queue consumers don't run while the application is stopped. Run them in a process that stays up.</li>
<li>The first request after a pause waits for the whole bootstrap, including database connections opened by <a href="#/fundamentals/async-providers">async providers</a>. The <a href="#/faq/serverless">Serverless</a> chapter shows ways to shorten it. Node.js can also reuse its <a href="https://nodejs.org/api/module.html#module-compile-cache">compile cache</a> between starts: add <code>Environment=NODE_COMPILE_CACHE=/var/cache/my-app</code> and <code>CacheDirectory=my-app</code> to the service unit. Node.js writes the cache when the process exits, and a process killed by <code>SIGTERM</code> without <code>enableShutdownHooks()</code> doesn't write it.</li>
</ul>
`
})
