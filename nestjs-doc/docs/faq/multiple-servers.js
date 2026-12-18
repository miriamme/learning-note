registerDocument("/faq/multiple-servers", {
  ko: `<p>HTTPS 프로토콜을 사용하는 애플리케이션을 만들려면 <code>NestFactory.create()</code> 방법로 전달되는 옵션 객체의 <code>httpsOptions</code> 속성을 설정하십시오.</p>
<pre data-lang="typescript"><code>const httpsOptions = {
  key: fs.readFileSync('./secrets/private-key.pem'),
  cert: fs.readFileSync('./secrets/public-certificate.pem'),
};
const app = await NestFactory.create(AppModule, {
  httpsOptions,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p><code>FastifyAdapter</code>을 사용한다면, 다음과 같이 애플리케이션을 만듭니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({ https: httpsOptions }),
);</code></pre>
<h2 id="multiple-simultaneous-servers">여러 동시 서버</h2>
<p>다음 요리법은 여러 포트에 동시에 듣는 Nest 애플리케이션을 만드는 방법을 보여줍니다 (예 : HTTP 포트 및 HTTPS 포트에서,) :</p>
<pre data-lang="typescript"><code>const httpsOptions = {
  key: fs.readFileSync('./secrets/private-key.pem'),
  cert: fs.readFileSync('./secrets/public-certificate.pem'),
};

const server = express();
const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
await app.init();

const httpServer = http.createServer(server).listen(3000);
const httpsServer = https.createServer(httpsOptions, server).listen(443);</code></pre>
<p><code>http.createServer()</code>과 <code>https.createServer()</code>로 서버를 생성했기 때문에 Nest는 <code>app.close()</code>를 호출하거나 프로세스가 종료 신호를 수신할 때 그(것)들을 닫지 않습니다. <code>OnApplicationShutdown</code> Hook을 구현하는 프로바이더와 함께 예를 들어, 스스로를 닫아야 합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class ShutdownObserver implements OnApplicationShutdown {
  private httpServers: http.Server[] = [];

  public addHttpServer(server: http.Server): void {
    this.httpServers.push(server);
  }

  public async onApplicationShutdown(): Promise&lt;void&gt; {
    await Promise.all(
      this.httpServers.map(
        (server) =&gt;
          new Promise((resolve, reject) =&gt; {
            server.close((error) =&gt; {
              if (error) {
                reject(error);
              } else {
                resolve(null);
              }
            });
          }),
      ),
    );
  }
}

const shutdownObserver = app.get(ShutdownObserver);
shutdownObserver.addHttpServer(httpServer);
shutdownObserver.addHttpServer(httpsServer);</code></pre>
<blockquote>
<p><code>ExpressAdapter</code>은 <code>@nestjs/platform-express</code> 패키지에서 가져오기됩니다. <code>http</code> 및 <code>https</code> 모듈은 Node.js로 내장되어 있습니다.</p>
</blockquote>
<blockquote>
<p>이 레시피는 GraphQL 구독과 함께 작동하지 않습니다. <a href="#/graphql/subscriptions">↗ GraphQL subscriptions</a></p>
</blockquote>
`,
  en: `<p>To create an application that uses the HTTPS protocol, set the <code>httpsOptions</code> property in the options object passed to the <code>NestFactory.create()</code> method:</p>
<pre data-lang="typescript"><code>const httpsOptions = {
  key: fs.readFileSync('./secrets/private-key.pem'),
  cert: fs.readFileSync('./secrets/public-certificate.pem'),
};
const app = await NestFactory.create(AppModule, {
  httpsOptions,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>If you use the <code>FastifyAdapter</code>, create the application as follows:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({ https: httpsOptions }),
);</code></pre>
<h2 id="multiple-simultaneous-servers">Multiple simultaneous servers</h2>
<p>The following recipe shows how to create a Nest application that listens on multiple ports simultaneously (for example, on an HTTP port and an HTTPS port):</p>
<pre data-lang="typescript"><code>const httpsOptions = {
  key: fs.readFileSync('./secrets/private-key.pem'),
  cert: fs.readFileSync('./secrets/public-certificate.pem'),
};

const server = express();
const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
await app.init();

const httpServer = http.createServer(server).listen(3000);
const httpsServer = https.createServer(httpsOptions, server).listen(443);</code></pre>
<p>Because we created the servers ourselves with <code>http.createServer()</code> and <code>https.createServer()</code>, Nest doesn't close them when you call <code>app.close()</code> or when the process receives a termination signal. You need to close them yourself, for example with a provider that implements the <code>OnApplicationShutdown</code> hook:</p>
<pre data-lang="typescript"><code>@Injectable()
export class ShutdownObserver implements OnApplicationShutdown {
  private httpServers: http.Server[] = [];

  public addHttpServer(server: http.Server): void {
    this.httpServers.push(server);
  }

  public async onApplicationShutdown(): Promise&lt;void&gt; {
    await Promise.all(
      this.httpServers.map(
        (server) =&gt;
          new Promise((resolve, reject) =&gt; {
            server.close((error) =&gt; {
              if (error) {
                reject(error);
              } else {
                resolve(null);
              }
            });
          }),
      ),
    );
  }
}

const shutdownObserver = app.get(ShutdownObserver);
shutdownObserver.addHttpServer(httpServer);
shutdownObserver.addHttpServer(httpsServer);</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ExpressAdapter</code> is imported from the <code>@nestjs/platform-express</code> package. The <code>http</code> and <code>https</code> modules are built into Node.js.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> This recipe does not work with <a href="#/graphql/subscriptions">GraphQL subscriptions</a>.</p>
</blockquote>
`
})
