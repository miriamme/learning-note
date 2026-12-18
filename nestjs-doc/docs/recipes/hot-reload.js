registerDocument("/recipes/hot-reload", {
  ko: `<p>TypeScript 컴파일은 애플리케이션의 부트 스트랩 시간에 가장 큰 영향을 주었습니다. <a href="https://github.com/webpack/webpack">webpack</a> HMR (Hot-Module 보충)로, 당신은 변화가 생기는 때마다 전체 프로젝트를 recompile 필요가 없습니다. 이 두드러지게 시간이 걸리는 즉시 애플리케이션을 줄이고 훨씬 빠르게 개발할 수 있습니다.</p>
<blockquote>
<p>경고 <code>webpack</code>은 <code>dist</code> 폴더에 자산 (예 : <code>graphql</code> 파일)을 자동으로 복사하지 않습니다. 마찬가지로 <code>webpack</code>은 <code>TypeOrmModule</code>의 <code>entities</code> 속성 인 정적 glob 경로와 호환되지 않습니다.</p>
</blockquote>
<blockquote>
<p>NestJS v12의 경고, webpack 빌더는 <strong>deprecated</strong>이고 Rspack는 monorepos를 위한 기본 묶음 장치입니다. 이 레시피는 웹팩 기반 CommonJS 프로젝트를 대상으로합니다. 이는 이 문서에서 다른 곳에서 사용되는 ESM top-level <code>await</code>보다 <code>module.hot</code> 및 일반 <code>bootstrap()</code> 통화를 사용하는 이유입니다. 새로운 프로젝트를 위해, <code>--builder rspack</code>를 선호합니다.</p>
</blockquote>
<h2 id="with-cli">CLI와</h2>
<p><a href="#/cli/overview">Nest CLI</a>를 사용한다면 구성 프로세스가 곧 시작됩니다. CLI는 <code>webpack</code>을 감싸고 <code>HotModuleReplacementPlugin</code>를 사용하도록 합니다.</p>
<h2 id="installation">설치</h2>
<p>먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save-dev webpack-node-externals run-script-webpack-plugin webpack</code></pre>
<blockquote>
<p>힌트 당신이 원사 베리 (아연 원사 아닙니다)를 사용한다면, <code>webpack-node-externals</code> 대신 <code>webpack-pnp-externals</code> 패키지를 설치하십시오.</p>
</blockquote>
<h2 id="configuration">설정</h2>
<p>설치가 완료되면, <code>webpack-hmr.config.js</code> 파일을 애플리케이션의 루트 디렉터리에 생성합니다.</p>
<pre data-lang="typescript"><code>const nodeExternals = require('webpack-node-externals');
const { RunScriptWebpackPlugin } = require('run-script-webpack-plugin');

module.exports = function (options, webpack) {
  return {
    ...options,
    entry: ['webpack/hot/poll?100', options.entry],
    externals: [
      nodeExternals({
        allowlist: ['webpack/hot/poll?100'],
      }),
    ],
    plugins: [
      ...options.plugins,
      new webpack.HotModuleReplacementPlugin(),
      new webpack.WatchIgnorePlugin({
        paths: [/\\.js$/, /\\.d\\.ts$/],
      }),
      new RunScriptWebpackPlugin({ name: options.output.filename, autoRestart: false }),
    ],
  };
};</code></pre>
<blockquote>
<p><code>externals</code> 구성 속성에서 <code>nodeExternals</code>을 사용하는 대신 원사 Berry ( 고전적인 원사)를 가진 <strong>Hint</strong>는 <code>webpack-pnp-externals</code> 패키지에서 <code>WebpackPnpExternals</code>를 사용합니다. <code>WebpackPnpExternals({ exclude: ['webpack/hot/poll?100'] })</code>.</p>
</blockquote>
<p>이 함수는 기본 <code>webpack</code> 구성을 첫 번째 인수로 포함하는 원래 객체를 가지고 있으며, Nest CLI에 의해 사용되는 <code>webpack</code> 패키지에 대한 참조를 두 번째 인수로 사용합니다. <code>HotModuleReplacementPlugin</code>, <code>WatchIgnorePlugin</code>, <code>RunScriptWebpackPlugin</code> 플러그인으로 수정된 <code>webpack</code> 구성을 반환합니다.</p>
<h2 id="hot-module-replacement">핫 모듈 교체</h2>
<p><strong>HMR</strong>를 활성화하려면 애플리케이션 입력 파일을 엽니 다 (<code>main.ts</code>) 다음 웹팩 관련 지침을 추가하십시오.</p>
<pre data-lang="typescript"><code>declare const module: any;

async function bootstrap() {
  if (module.hot?.data?.closePromise) {
    // wait for the previous application instance to fully shut down
    await module.hot.data.closePromise;
  }

  const app = await NestFactory.create(AppModule, {
    forceCloseConnections: !!module.hot,
  });
  await app.listen(process.env.PORT ?? 3000);

  if (module.hot) {
    module.hot.accept();
    module.hot.dispose((data: any) =&gt; {
      data.closePromise = app.close();
    });
  }
}
bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>app.close()</code>은 비동기이지만 웹팩은 <code>dispose()</code> 콜백을 기다리지 않습니다. <code>module.hot.data</code>에 반환된 약속을 stashing 은 다음 애플리케이션 인스턴스가 다시 연결하기 전에 기다리는 것을 허용한다. (<code>forceCloseConnections</code>로 전환)는 <code>EADDRINUSE</code> 오류를 다시로드에 방지한다.</p>
</blockquote>
<p>실행 프로세스를 단순화하려면 <code>package.json</code> 파일에 스크립트를 추가하십시오.</p>
<pre data-lang="json"><code>"start:dev": "nest build --webpack --webpackPath webpack-hmr.config.js --watch"</code></pre>
<p>그런 다음 다음 명령을 실행하십시오.</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<h2 id="without-cli">CLI 없이</h2>
<p><a href="#/cli/overview">Nest CLI</a>를 사용하지 않으면 구성이 약간 더 복잡하며 더 많은 수동 단계를 필요로 합니다.</p>
<h2 id="installation-1">설치</h2>
<p>먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save-dev webpack webpack-cli webpack-node-externals ts-loader run-script-webpack-plugin</code></pre>
<blockquote>
<p>힌트 당신이 원사 베리 (아연 원사 아닙니다)를 사용한다면, <code>webpack-node-externals</code> 대신 <code>webpack-pnp-externals</code> 패키지를 설치하십시오.</p>
</blockquote>
<h2 id="configuration-1">설정</h2>
<p>설치가 완료되면, <code>webpack.config.js</code> 파일을 애플리케이션의 루트 디렉터리에 생성합니다.</p>
<pre data-lang="typescript"><code>const webpack = require('webpack');
const path = require('path');
const nodeExternals = require('webpack-node-externals');
const { RunScriptWebpackPlugin } = require('run-script-webpack-plugin');

module.exports = {
  entry: ['webpack/hot/poll?100', './src/main.ts'],
  target: 'node',
  externals: [
    nodeExternals({
      allowlist: ['webpack/hot/poll?100'],
    }),
  ],
  module: {
    rules: [
      {
        test: /.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  mode: 'development',
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },
  plugins: [new webpack.HotModuleReplacementPlugin(), new RunScriptWebpackPlugin({ name: 'server.js', autoRestart: false })],
  output: {
    path: path.join(__dirname, 'dist'),
    filename: 'server.js',
  },
};</code></pre>
<blockquote>
<p><code>externals</code> 구성 속성에서 <code>nodeExternals</code>을 사용하는 대신 원사 Berry ( 고전적인 원사)를 가진 <strong>Hint</strong>는 <code>webpack-pnp-externals</code> 패키지에서 <code>WebpackPnpExternals</code>를 사용합니다. <code>WebpackPnpExternals({ exclude: ['webpack/hot/poll?100'] })</code>.</p>
</blockquote>
<p>이 구성은 웹팩에게 애플리케이션에 대한 몇 가지 필수 것들을 알려줍니다. 입력 파일의 위치, 컴파일된 파일을 보유하는 디렉터리 및 소스 파일을 컴파일하는 데 사용되는 로드러. 이 파일이 정상적으로 사용할 수 있습니다. 즉, 모든 옵션을 완벽하게 이해하지 못하더라도.</p>
<h2 id="hot-module-replacement-1">핫 모듈 교체</h2>
<p><strong>HMR</strong>를 활성화하려면 애플리케이션 입력 파일을 엽니 다 (<code>main.ts</code>) 다음 웹팩 관련 지침을 추가하십시오.</p>
<pre data-lang="typescript"><code>declare const module: any;

async function bootstrap() {
  if (module.hot?.data?.closePromise) {
    // wait for the previous application instance to fully shut down
    await module.hot.data.closePromise;
  }

  const app = await NestFactory.create(AppModule, {
    forceCloseConnections: !!module.hot,
  });
  await app.listen(process.env.PORT ?? 3000);

  if (module.hot) {
    module.hot.accept();
    module.hot.dispose((data: any) =&gt; {
      data.closePromise = app.close();
    });
  }
}
bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>app.close()</code>은 비동기이지만 웹팩은 <code>dispose()</code> 콜백을 기다리지 않습니다. <code>module.hot.data</code>에 반환된 약속을 stashing 은 다음 애플리케이션 인스턴스가 다시 연결하기 전에 기다리는 것을 허용한다. (<code>forceCloseConnections</code>로 전환)는 <code>EADDRINUSE</code> 오류를 다시로드에 방지한다.</p>
</blockquote>
<p>실행 프로세스를 단순화하려면 <code>package.json</code> 파일에 스크립트를 추가하십시오.</p>
<pre data-lang="json"><code>"start:dev": "webpack --config webpack.config.js --watch"</code></pre>
<p>그런 다음 다음 명령을 실행하십시오.</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<h2 id="example">예제</h2>
<p>GitHub의 webpack 샘플에서 작업 예제를 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/08-webpack">↗ webpack sample</a></p>
`,
  en: `<p><strong>TypeScript compilation</strong> has the biggest impact on your application's bootstrapping time. With <a href="https://github.com/webpack/webpack">webpack</a> HMR (Hot-Module Replacement), you don't need to recompile the entire project each time a change occurs. This significantly decreases the time it takes to instantiate your application and makes iterative development much faster.</p>
<blockquote>
<p><strong>Warning</strong> <code>webpack</code> doesn't automatically copy your assets (e.g., <code>graphql</code> files) to the <code>dist</code> folder. Similarly, <code>webpack</code> isn't compatible with static glob paths (e.g., the <code>entities</code> property in <code>TypeOrmModule</code>).</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> As of NestJS v12, the webpack builder is <strong>deprecated</strong> and Rspack is the default bundler for monorepos. This recipe targets webpack-based CommonJS projects, which is why the examples below use <code>module.hot</code> and a plain <code>bootstrap()</code> call rather than the ESM top-level <code>await</code> used elsewhere in these docs. For new projects, prefer <code>--builder rspack</code>.</p>
</blockquote>
<h2 id="with-cli">With CLI</h2>
<p>If you use the <a href="#/cli/overview">Nest CLI</a>, the configuration process is straightforward. The CLI wraps <code>webpack</code>, which lets you use the <code>HotModuleReplacementPlugin</code>.</p>
<h2 id="installation">Installation</h2>
<p>First, install the required packages:</p>
<pre data-lang="bash"><code>$ npm i --save-dev webpack-node-externals run-script-webpack-plugin webpack</code></pre>
<blockquote>
<p><strong>Hint</strong> If you use <strong>Yarn Berry</strong> (not classic Yarn), install the <code>webpack-pnp-externals</code> package instead of <code>webpack-node-externals</code>.</p>
</blockquote>
<h2 id="configuration">Configuration</h2>
<p>Once the installation is complete, create a <code>webpack-hmr.config.js</code> file in the root directory of your application:</p>
<pre data-lang="typescript"><code>const nodeExternals = require('webpack-node-externals');
const { RunScriptWebpackPlugin } = require('run-script-webpack-plugin');

module.exports = function (options, webpack) {
  return {
    ...options,
    entry: ['webpack/hot/poll?100', options.entry],
    externals: [
      nodeExternals({
        allowlist: ['webpack/hot/poll?100'],
      }),
    ],
    plugins: [
      ...options.plugins,
      new webpack.HotModuleReplacementPlugin(),
      new webpack.WatchIgnorePlugin({
        paths: [/\\.js$/, /\\.d\\.ts$/],
      }),
      new RunScriptWebpackPlugin({ name: options.output.filename, autoRestart: false }),
    ],
  };
};</code></pre>
<blockquote>
<p><strong>Hint</strong> With <strong>Yarn Berry</strong> (not classic Yarn), instead of using <code>nodeExternals</code> in the <code>externals</code> configuration property, use <code>WebpackPnpExternals</code> from the <code>webpack-pnp-externals</code> package: <code>WebpackPnpExternals({ exclude: ['webpack/hot/poll?100'] })</code>.</p>
</blockquote>
<p>This function takes the original object containing the default webpack configuration as its first argument, and a reference to the underlying <code>webpack</code> package used by the Nest CLI as its second argument. It returns a modified webpack configuration with the <code>HotModuleReplacementPlugin</code>, <code>WatchIgnorePlugin</code>, and <code>RunScriptWebpackPlugin</code> plugins.</p>
<h2 id="hot-module-replacement">Hot-Module Replacement</h2>
<p>To enable <strong>HMR</strong>, open the application entry file (<code>main.ts</code>) and add the following webpack-related instructions:</p>
<pre data-lang="typescript"><code>declare const module: any;

async function bootstrap() {
  if (module.hot?.data?.closePromise) {
    // wait for the previous application instance to fully shut down
    await module.hot.data.closePromise;
  }

  const app = await NestFactory.create(AppModule, {
    forceCloseConnections: !!module.hot,
  });
  await app.listen(process.env.PORT ?? 3000);

  if (module.hot) {
    module.hot.accept();
    module.hot.dispose((data: any) =&gt; {
      data.closePromise = app.close();
    });
  }
}
bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>app.close()</code> is asynchronous, but webpack does not await the <code>dispose()</code> callback. Stashing the returned promise on <code>module.hot.data</code> lets the next application instance await it before binding to the port again, which (together with <code>forceCloseConnections</code>) prevents <code>EADDRINUSE</code> errors on reload.</p>
</blockquote>
<p>To simplify the execution process, add a script to your <code>package.json</code> file:</p>
<pre data-lang="json"><code>"start:dev": "nest build --webpack --webpackPath webpack-hmr.config.js --watch"</code></pre>
<p>Then run the following command:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<h2 id="without-cli">Without CLI</h2>
<p>If you don't use the <a href="#/cli/overview">Nest CLI</a>, the configuration is slightly more complex and requires more manual steps.</p>
<h2 id="installation-1">Installation</h2>
<p>First, install the required packages:</p>
<pre data-lang="bash"><code>$ npm i --save-dev webpack webpack-cli webpack-node-externals ts-loader run-script-webpack-plugin</code></pre>
<blockquote>
<p><strong>Hint</strong> If you use <strong>Yarn Berry</strong> (not classic Yarn), install the <code>webpack-pnp-externals</code> package instead of <code>webpack-node-externals</code>.</p>
</blockquote>
<h2 id="configuration-1">Configuration</h2>
<p>Once the installation is complete, create a <code>webpack.config.js</code> file in the root directory of your application:</p>
<pre data-lang="typescript"><code>const webpack = require('webpack');
const path = require('path');
const nodeExternals = require('webpack-node-externals');
const { RunScriptWebpackPlugin } = require('run-script-webpack-plugin');

module.exports = {
  entry: ['webpack/hot/poll?100', './src/main.ts'],
  target: 'node',
  externals: [
    nodeExternals({
      allowlist: ['webpack/hot/poll?100'],
    }),
  ],
  module: {
    rules: [
      {
        test: /.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  mode: 'development',
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },
  plugins: [new webpack.HotModuleReplacementPlugin(), new RunScriptWebpackPlugin({ name: 'server.js', autoRestart: false })],
  output: {
    path: path.join(__dirname, 'dist'),
    filename: 'server.js',
  },
};</code></pre>
<blockquote>
<p><strong>Hint</strong> With <strong>Yarn Berry</strong> (not classic Yarn), instead of using <code>nodeExternals</code> in the <code>externals</code> configuration property, use <code>WebpackPnpExternals</code> from the <code>webpack-pnp-externals</code> package: <code>WebpackPnpExternals({ exclude: ['webpack/hot/poll?100'] })</code>.</p>
</blockquote>
<p>This configuration tells webpack a few essential things about your application: the location of the entry file, the directory that holds the <strong>compiled</strong> files, and the loader used to compile source files. You can generally use this file as-is, even if you don't fully understand all of the options.</p>
<h2 id="hot-module-replacement-1">Hot-Module Replacement</h2>
<p>To enable <strong>HMR</strong>, open the application entry file (<code>main.ts</code>) and add the following webpack-related instructions:</p>
<pre data-lang="typescript"><code>declare const module: any;

async function bootstrap() {
  if (module.hot?.data?.closePromise) {
    // wait for the previous application instance to fully shut down
    await module.hot.data.closePromise;
  }

  const app = await NestFactory.create(AppModule, {
    forceCloseConnections: !!module.hot,
  });
  await app.listen(process.env.PORT ?? 3000);

  if (module.hot) {
    module.hot.accept();
    module.hot.dispose((data: any) =&gt; {
      data.closePromise = app.close();
    });
  }
}
bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>app.close()</code> is asynchronous, but webpack does not await the <code>dispose()</code> callback. Stashing the returned promise on <code>module.hot.data</code> lets the next application instance await it before binding to the port again, which (together with <code>forceCloseConnections</code>) prevents <code>EADDRINUSE</code> errors on reload.</p>
</blockquote>
<p>To simplify the execution process, add a script to your <code>package.json</code> file:</p>
<pre data-lang="json"><code>"start:dev": "webpack --config webpack.config.js --watch"</code></pre>
<p>Then run the following command:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/08-webpack">webpack sample</a> on GitHub.</p>
`
})
