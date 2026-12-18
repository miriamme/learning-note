registerDocument("/docs/pages/guides/custom-webpack", {
  ko: `<p>기본적으로 <code>--webpack</code>은 Next.js로 번들된 웹팩 버전을 사용합니다. 웹팩을 대신에 설치하여 애플리케이션에 웹팩을 설치하고 <code>--custom-webpack</code>를 <code>next dev</code> 또는 <code>next build</code>로 전달합니다. 개발 및 생산 명령을 별도로 실행하십시오. <code>next dev</code>는 중지 될 때까지 실행 유지 :</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D webpack@^5.98.0
pnpm next dev --custom-webpack
pnpm next build --custom-webpack</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D webpack@^5.98.0
npx next dev --custom-webpack
npx next build --custom-webpack</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D webpack@^5.98.0
yarn next dev --custom-webpack
yarn next build --custom-webpack</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D webpack@^5.98.0
bunx next dev --custom-webpack
bunx next build --custom-webpack</code></pre>
<p>자신의 위험에 사용자 정의 웹팩 버전을 사용합니다. Next.js는 설치 된 웹팩 버전을 유효하지 않으며 다른 버전과의 호환성은 보장되지 않습니다. 예제는 <code>^5.98.0</code>을 사용합니다. 이 기능은 웹팩 5.98.0 및 5.111.0으로 테스트됩니다.</p>
<p>Application의 디렉터리에서 설치 명령을 실행합니다. Next.js가 <code>next.config.js</code>을 평가할 때 사용자 정의 버전이 사용 가능하므로 웹팩 구성 및 플러그인이 가져올 수 있습니다. webpack이 애플리케이션에 설치되지 않은 경우 <code>--custom-webpack</code>는 설치 방법을 보여줍니다.</p>
<p>제한된 게양으로 pnpm를 사용하여: Next.js는 pnpm가 호이스트하지 않을 때라도 애플리케이션에서 <code>webpack</code>을 직접 해결합니다. 그러나, 사용자 정의 <code>webpack</code> 플러그인 또는 다른 작업 공간 도구는 자신의 패키지 위치에서 <code>webpack</code>을 해결할 수 있습니다. 그들은 제한된 pnpm의 호라이딩을 가지고 있기 때문에 찾을 수 없다면, <code>webpack</code>을 workspace root의 <code>pnpm-workspace.yaml</code>에서 기존 <code>hoistPattern</code>에 추가하십시오. <a href="https://pnpm.io/settings/node-modules#hoistpattern">↗ hoisting</a></p>
<pre data-lang='yaml title="pnpm-workspace.yaml"'><code>hoistPattern:
  - '*eslint*' # Example existing pattern; keep your own patterns.
  - webpack</code></pre>
<p>다른 모든 패턴을 유지하면 이미 사용합니다. pnpm의 기본 <code>hoistPattern</code> (<code>['*']</code>)를 사용한다면 이 설정을 필요로하지 않습니다. <code>hoist: false</code>로 완전히 호평을 얻지 못하면 <code>hoistPattern</code>을 사용하기 전에 활성화하십시오. pnpm의 노드 모듈 설정을 참고하세요. <a href="https://pnpm.io/settings/node-modules">↗ pnpm's node-modules settings</a></p>
`,
  en: `<p>By default, <code>--webpack</code> uses the webpack version bundled with Next.js. To use webpack installed in your application instead, install webpack in your application and pass <code>--custom-webpack</code> to <code>next dev</code> or <code>next build</code>. Run the development and production commands separately; <code>next dev</code> keeps running until stopped:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D webpack@^5.98.0
pnpm next dev --custom-webpack
pnpm next build --custom-webpack</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D webpack@^5.98.0
npx next dev --custom-webpack
npx next build --custom-webpack</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D webpack@^5.98.0
yarn next dev --custom-webpack
yarn next build --custom-webpack</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D webpack@^5.98.0
bunx next dev --custom-webpack
bunx next build --custom-webpack</code></pre>
<p><strong>Use a custom webpack version at your own risk.</strong> Next.js does not validate the installed webpack version, and compatibility with other versions is not guaranteed. The examples use <code>^5.98.0</code>; this feature is tested with webpack 5.98.0 and 5.111.0.</p>
<p>Run the install command from your application's directory. The custom version is available when Next.js evaluates <code>next.config.js</code>, so your webpack configuration and plugins can import it. If webpack is not installed in the application, <code>--custom-webpack</code> reports how to install it.</p>
<p><strong>Using pnpm with restricted hoisting:</strong> Next.js resolves webpack directly from your application, even when pnpm does not hoist it. However, custom webpack plugins or other workspace tooling may resolve webpack from their own package locations. If they cannot find it because you have restricted pnpm's <a href="https://pnpm.io/settings/node-modules#hoistpattern">hoisting</a>, add <code>webpack</code> to your existing <code>hoistPattern</code> in the workspace root's <code>pnpm-workspace.yaml</code>:</p>
<pre data-lang='yaml title="pnpm-workspace.yaml"'><code>hoistPattern:
  - '*eslint*' # Example existing pattern; keep your own patterns.
  - webpack</code></pre>
<p>Keep any other patterns your project already uses. If you use pnpm's default <code>hoistPattern</code> (<code>['*']</code>), you do not need this setting. If you have disabled hoisting entirely with <code>hoist: false</code>, enable it before using <code>hoistPattern</code>. See <a href="https://pnpm.io/settings/node-modules">pnpm's node-modules settings</a> for details.</p>
`
})
