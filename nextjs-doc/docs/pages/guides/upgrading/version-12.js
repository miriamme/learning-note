registerDocument("/docs/pages/guides/upgrading/version-12", {
  ko: `<p>12 버전으로 업그레이드하려면 다음 명령을 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm up next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<blockquote>
<p>알아 두기</p>
<p>TypeScript를 사용한다면, <code>@types/react</code>과 <code>@types/react-dom</code>를 해당 버전으로 업그레이드하십시오.</p>
</blockquote>
<h3 id="upgrading-to-122">12.2에 업그레이드</h3>
<p><a href="https://nextjs.org/docs/messages/middleware-upgrade-guide">Middleware</a> - <code>12.2</code> 이전에 Middleware를 사용 한 경우, 자세한 내용은 업그레이드 가이드를 참조하십시오. <a href="https://nextjs.org/docs/messages/middleware-upgrade-guide">↗ upgrade guide</a></p>
<h3 id="upgrading-to-120">12.0에 업그레이드</h3>
<p>최소 Node.js 버전 - 최소 Node.js 버전은 <code>12.0.0</code>에서 <code>12.22.0</code>로 범프되어 기본 ES 모듈 지원을 가진 Node.js의 첫 번째 버전입니다. <a href="https://nodejs.org/en/">↗ Minimum Node.js Version</a></p>
<p>최소 React 버전 - 최소 필수 React 버전은 <code>17.0.2</code>입니다. 터미널에서 다음 명령을 실행할 수 있습니다. <a href="https://react.dev/learn/add-react-to-an-existing-project">↗ Minimum React Version</a></p>
<pre data-lang='bash title="Terminal"'><code>npm install react@latest react-dom@latest

yarn add react@latest react-dom@latest

pnpm update react@latest react-dom@latest

bun add react@latest react-dom@latest</code></pre>
<h4 id="swc-replacing-babel">Babel을 대체 SWC</h4>
<p>Next.js는 이제 Rust 기반 컴파일러 <a href="https://swc.rs/">SWC</a>를 사용하여 JavaScript/TypeScript를 컴파일합니다. 이 새로운 컴파일러는 개별 파일과 최대 5x의 빠른 새로 고침을 컴파일할 때 Babel보다 17x보다 빠르게 증가합니다.</p>
<p>Next.js는 사용자 정의 Babel 구성이있는 애플리케이션과 전체 백워드 호환성을 제공합니다. 다음의 모든 변환은 <code>getStaticProps</code> / <code>getStaticPaths</code> / <code>getServerSideProps</code>의 스타일 - JSx 및 트리 - 쉐이킹과 같은 기본으로 처리됩니다. <a href="#/docs/pages/guides/babel">↗ custom Babel configuration</a></p>
<p>애플리케이션이 사용자 정의 Babel 구성을 가지고있을 때, Next.js는 JavaScript / TypeScript를 컴파일하기 위해 SWC를 사용하여 자동으로 선택 해제하고 Next.js 11에서 사용 된 동일한 방법으로 Babel을 사용하여 다시 떨어질 것입니다.</p>
<p>현재 사용자 정의 Babel 변환이 Rust 기반 SWC 변환에 포트 될 수 있도록 외부 라이브러리와 많은 통합. 이들은 포함하지만 제한되지 않습니다:</p>
<ul>
<li>스타일링 된 부품</li>
<li>Emotion</li>
<li>(주)에이치</li>
</ul>
<p>SWC를 채택하는 데 도움이되는 변환을 우선적으로하려면이 피드백 스레드에서 <code>.babelrc</code>을 제공하십시오. <a href="https://github.com/vercel/next.js/discussions/30174">↗ this feedback thread</a></p>
<h4 id="swc-replacing-terser-for-minification">분화를위한 Terser 교체 SWC</h4>
<p><code>next.config.js</code>의 플래그를 사용하여 7x까지 단축 JavaScript를 위해 SWC로 Terser를 교체 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  swcMinify: true,
}</code></pre>
<p>SWC를 사용하는 분화는 다음 12.1에서 기본적으로가되기 전에 더 실제 Next.js 애플리케이션에 대해 테스트 할 수 있도록 최적화 된 플래그입니다. 분화에 대한 피드백이 있다면,이 피드백 스레드에 남겨주세요. <a href="https://github.com/vercel/next.js/discussions/30237">↗ this feedback thread</a></p>
<h4 id="improvements-to-styled-jsx-css-parsing">styled-jsx CSS 파싱 개선</h4>
<p>Rust 기반 컴파일러의 상단에 스타일링-jsx Babel 변환에 사용되는 것을 기반으로 한 새로운 CSS 파서 구현했습니다. 이 새로운 파서는 CSS의 처리와 CSS를 유효하지 않은 경우 오류가 발생하고 예기치 않은 행동을 일으킬 수 있습니다.</p>
<p>이 변경이 유효하지 않은 CSS는 개발 및 <code>next build</code>의 오류를 발생시킵니다. 이 변경은 styled-jsx 사용에만 영향을 미칩니다.</p>
<h4 id="nextimage-changed-wrapping-element"><code>next/image</code> 변경 래핑 요소</h4>
<p><code>next/image</code>은 <code>&lt;div&gt;</code> 대신 <code>&lt;span&gt;</code> 내부 <code>&lt;img&gt;</code>를 렌더링합니다.</p>
<p>애플리케이션이 <code>.container span</code>과 같은 특정 CSS 타겟팅 스팬이 있다면, Next.js 12로 업그레이드하면 <code>&lt;Image&gt;</code> 컴포넌트 내부 래핑 요소와 일치할 수 있습니다. <code>.container span.item</code>과 같은 특정 클래스에 selector를 제한하여 이를 피할 수 있으며 <code>&lt;span className="item" /&gt;</code>과 같은 className과 관련된 컴포넌트를 업데이트할 수 있습니다.</p>
<p><code>next/image</code> <code>&lt;div&gt;</code> 태그를 대상으로 하는 특정 CSS가 있다면, 예를 들어 <code>.container div</code>, 더 이상 일치하지 않을 수 있습니다. 선택기 <code>.container span</code>를 업데이트하거나, <code>&lt;Image&gt;</code> 컴포넌트와 <code>.container .wrapper</code>과 같은 대상을 감싸는 새로운 <code>&lt;div className="wrapper"&gt;</code>를 추가할 수 있습니다.</p>
<p><code>className</code> prop은 변경되지 않고 <code>&lt;img&gt;</code> 요소에 전달됩니다.</p>
<p>더 많은 정보를 원하시면 문서 보기. <a href="#/docs/pages/api-reference/components/image#styling-images">↗ documentation</a></p>
<h4 id="hmr-connection-now-uses-a-websocket">HMR 연결은 이제 WebSocket을 사용합니다.</h4>
<p>이전, Next.js는 HMR 이벤트를 수신하는 서버 상태 이벤트 연결을 사용했습니다. Next.js 12는 이제 WebSocket 연결을 사용합니다. <a href="https://developer.mozilla.org/docs/Web/API/Server-sent_events">↗ server-sent events</a></p>
<p>다음의 dev 서버에 요청을 프록시 할 때 일부 경우, 업그레이드 요청을 올바르게 처리해야 합니다. 예를 들어 <code>nginx</code>에서 다음 구성을 추가해야 합니다.</p>
<pre data-lang="nginx"><code>location /_next/webpack-hmr {
    proxy_pass http://localhost:3000/_next/webpack-hmr;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}</code></pre>
<p>Apache (2.x)를 사용한다면, 다음 구성을 추가하여 웹 소켓을 서버로 설정할 수 있습니다. 포트, 호스트 이름 및 서버 이름을 검토하십시오.</p>
<pre data-lang=""><code>&lt;VirtualHost *:443&gt;
 # ServerName yourwebsite.local
 ServerName "\${WEBSITE_SERVER_NAME}"
 ProxyPass / http://localhost:3000/
 ProxyPassReverse / http://localhost:3000/
 # Next.js 12 uses websocket
 &lt;Location /_next/webpack-hmr&gt;
    RewriteEngine On
    RewriteCond %{QUERY_STRING} transport=websocket [NC]
    RewriteCond %{HTTP:Upgrade} websocket [NC]
    RewriteCond %{HTTP:Connection} upgrade [NC]
    RewriteRule /(.*) ws://localhost:3000/_next/webpack-hmr/$1 [P,L]
    ProxyPass ws://localhost:3000/_next/webpack-hmr retry=0 timeout=30
    ProxyPassReverse ws://localhost:3000/_next/webpack-hmr
 &lt;/Location&gt;
&lt;/VirtualHost&gt;</code></pre>
<p><code>express</code>과 같은 사용자 정의 서버의 경우, 요청이 올바르게 전달되도록 <code>app.all</code>를 사용해야 합니다. 예 :</p>
<pre data-lang="js"><code>app.all('/_next/webpack-hmr', (req, res) =&gt; {
  nextjsRequestHandler(req, res)
})</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>다음에서.js 16, HMR WebSocket 경로는 <code>/_next/webpack-hmr</code>에서 <code>/_next/hmr</code>로 이름을 변경했습니다.</p>
</blockquote>
<h4 id="webpack-4-support-has-been-removed">Webpack 4 지원이 제거되었습니다.</h4>
<p>webpack 5를 사용한다면 이 섹션을 건너뛸 수 있습니다.</p>
<p>Next.js는 Next.js 11에서 컴파일을 위한 기본으로 웹팩 5을 채택했습니다. 웹팩 5 업그레이드 문서에 통신하기 전에 Next.js 12는 webpack 4에 대한 지원을 제거합니다. <a href="https://nextjs.org/docs/messages/webpack5">↗ webpack 5 upgrading documentation</a></p>
<p>애플리케이션이 여전히 opt-out 플래그를 사용하여 웹팩 4을 사용하여, 이제 웹팩 5 업그레이드 문서에 대한 오류 링크를 볼 수 있습니다. <a href="https://nextjs.org/docs/messages/webpack5">↗ webpack 5 upgrading documentation</a></p>
<h4 id="target-option-deprecated"><code>target</code> 옵션이 사전</h4>
<p><code>next.config.js</code>에서 대상이 없는 경우 이 섹션을 건너뛸 수 있습니다.</p>
<p>대상 옵션은 페이지 실행에 필요한 어떤 종속을 추적하기위한 내장 지원의 호의에서 deprecated되었습니다.</p>
<p><code>next build</code> 동안 Next.js는 각 페이지를 자동으로 추적하고 애플리케이션의 생산 버전을 배포하는 데 필요한 모든 파일을 결정하는 데 의존합니다.</p>
<p><code>target</code> 옵션이 <code>serverless</code>로 설정된 경우, 새 출력을 활용하는 방법에 대한 문서를 읽어주세요. <a href="#/docs/pages/api-reference/config/next-config-js/output">↗ documentation on how to leverage the new output</a></p>
`,
  en: `<p>To upgrade to version 12, run the following command:</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm up next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@12 react@17 react-dom@17 eslint-config-next@12</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their corresponding versions.</p>
</blockquote>
<h3 id="upgrading-to-122">Upgrading to 12.2</h3>
<p><a href="https://nextjs.org/docs/messages/middleware-upgrade-guide">Middleware</a> - If you were using Middleware prior to <code>12.2</code>, please see the <a href="https://nextjs.org/docs/messages/middleware-upgrade-guide">upgrade guide</a> for more information.</p>
<h3 id="upgrading-to-120">Upgrading to 12.0</h3>
<p><a href="https://nodejs.org/en/">Minimum Node.js Version</a> - The minimum Node.js version has been bumped from <code>12.0.0</code> to <code>12.22.0</code> which is the first version of Node.js with native ES Modules support.</p>
<p><a href="https://react.dev/learn/add-react-to-an-existing-project">Minimum React Version</a> - The minimum required React version is <code>17.0.2</code>. To upgrade you can run the following command in the terminal:</p>
<pre data-lang='bash title="Terminal"'><code>npm install react@latest react-dom@latest

yarn add react@latest react-dom@latest

pnpm update react@latest react-dom@latest

bun add react@latest react-dom@latest</code></pre>
<h4 id="swc-replacing-babel">SWC replacing Babel</h4>
<p>Next.js now uses the Rust-based compiler <a href="https://swc.rs/">SWC</a> to compile JavaScript/TypeScript. This new compiler is up to 17x faster than Babel when compiling individual files and up to 5x faster Fast Refresh.</p>
<p>Next.js provides full backward compatibility with applications that have <a href="#/docs/pages/guides/babel">custom Babel configuration</a>. All transformations that Next.js handles by default like styled-jsx and tree-shaking of <code>getStaticProps</code> / <code>getStaticPaths</code> / <code>getServerSideProps</code> have been ported to Rust.</p>
<p>When an application has a custom Babel configuration, Next.js will automatically opt-out of using SWC for compiling JavaScript/TypeScript and will fall back to using Babel in the same way that it was used in Next.js 11.</p>
<p>Many of the integrations with external libraries that currently require custom Babel transformations will be ported to Rust-based SWC transforms in the near future. These include but are not limited to:</p>
<ul>
<li>Styled Components</li>
<li>Emotion</li>
<li>Relay</li>
</ul>
<p>In order to prioritize transforms that will help you adopt SWC, please provide your <code>.babelrc</code> on <a href="https://github.com/vercel/next.js/discussions/30174">this feedback thread</a>.</p>
<h4 id="swc-replacing-terser-for-minification">SWC replacing Terser for minification</h4>
<p>You can opt-in to replacing Terser with SWC for minifying JavaScript up to 7x faster using a flag in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  swcMinify: true,
}</code></pre>
<p>Minification using SWC is an opt-in flag to ensure it can be tested against more real-world Next.js applications before it becomes the default in Next.js 12.1. If you have feedback about minification, please leave it on <a href="https://github.com/vercel/next.js/discussions/30237">this feedback thread</a>.</p>
<h4 id="improvements-to-styled-jsx-css-parsing">Improvements to styled-jsx CSS parsing</h4>
<p>On top of the Rust-based compiler we've implemented a new CSS parser based on the one used for the styled-jsx Babel transform. This new parser has improved handling of CSS and now errors when invalid CSS is used that would previously slip through and cause unexpected behavior.</p>
<p>Because of this change invalid CSS will throw an error during development and <code>next build</code>. This change only affects styled-jsx usage.</p>
<h4 id="nextimage-changed-wrapping-element"><code>next/image</code> changed wrapping element</h4>
<p><code>next/image</code> now renders the <code>&lt;img&gt;</code> inside a <code>&lt;span&gt;</code> instead of <code>&lt;div&gt;</code>.</p>
<p>If your application has specific CSS targeting span such as <code>.container span</code>, upgrading to Next.js 12 might incorrectly match the wrapping element inside the <code>&lt;Image&gt;</code> component. You can avoid this by restricting the selector to a specific class such as <code>.container span.item</code> and updating the relevant component with that className, such as <code>&lt;span className="item" /&gt;</code>.</p>
<p>If your application has specific CSS targeting the <code>next/image</code> <code>&lt;div&gt;</code> tag, for example <code>.container div</code>, it may not match anymore. You can update the selector <code>.container span</code>, or preferably, add a new <code>&lt;div className="wrapper"&gt;</code> wrapping the <code>&lt;Image&gt;</code> component and target that instead such as <code>.container .wrapper</code>.</p>
<p>The <code>className</code> prop is unchanged and will still be passed to the underlying <code>&lt;img&gt;</code> element.</p>
<p>See the <a href="#/docs/pages/api-reference/components/image#styling-images">documentation</a> for more info.</p>
<h4 id="hmr-connection-now-uses-a-websocket">HMR connection now uses a WebSocket</h4>
<p>Previously, Next.js used a <a href="https://developer.mozilla.org/docs/Web/API/Server-sent_events">server-sent events</a> connection to receive HMR events. Next.js 12 now uses a WebSocket connection.</p>
<p>In some cases when proxying requests to the Next.js dev server, you will need to ensure the upgrade request is handled correctly. For example, in <code>nginx</code> you would need to add the following configuration:</p>
<pre data-lang="nginx"><code>location /_next/webpack-hmr {
    proxy_pass http://localhost:3000/_next/webpack-hmr;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}</code></pre>
<p>If you are using Apache (2.x), you can add the following configuration to enable web sockets to the server. Review the port, host name and server names.</p>
<pre data-lang=""><code>&lt;VirtualHost *:443&gt;
 # ServerName yourwebsite.local
 ServerName "\${WEBSITE_SERVER_NAME}"
 ProxyPass / http://localhost:3000/
 ProxyPassReverse / http://localhost:3000/
 # Next.js 12 uses websocket
 &lt;Location /_next/webpack-hmr&gt;
    RewriteEngine On
    RewriteCond %{QUERY_STRING} transport=websocket [NC]
    RewriteCond %{HTTP:Upgrade} websocket [NC]
    RewriteCond %{HTTP:Connection} upgrade [NC]
    RewriteRule /(.*) ws://localhost:3000/_next/webpack-hmr/$1 [P,L]
    ProxyPass ws://localhost:3000/_next/webpack-hmr retry=0 timeout=30
    ProxyPassReverse ws://localhost:3000/_next/webpack-hmr
 &lt;/Location&gt;
&lt;/VirtualHost&gt;</code></pre>
<p>For custom servers, such as <code>express</code>, you may need to use <code>app.all</code> to ensure the request is passed correctly, for example:</p>
<pre data-lang="js"><code>app.all('/_next/webpack-hmr', (req, res) =&gt; {
  nextjsRequestHandler(req, res)
})</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>In Next.js 16, the HMR WebSocket path was renamed from <code>/_next/webpack-hmr</code> to <code>/_next/hmr</code>.</p>
</blockquote>
<h4 id="webpack-4-support-has-been-removed">Webpack 4 support has been removed</h4>
<p>If you are already using webpack 5 you can skip this section.</p>
<p>Next.js has adopted webpack 5 as the default for compilation in Next.js 11. As communicated in the <a href="https://nextjs.org/docs/messages/webpack5">webpack 5 upgrading documentation</a> Next.js 12 removes support for webpack 4.</p>
<p>If your application is still using webpack 4 using the opt-out flag, you will now see an error linking to the <a href="https://nextjs.org/docs/messages/webpack5">webpack 5 upgrading documentation</a>.</p>
<h4 id="target-option-deprecated"><code>target</code> option deprecated</h4>
<p>If you do not have <code>target</code> in <code>next.config.js</code> you can skip this section.</p>
<p>The target option has been deprecated in favor of built-in support for tracing what dependencies are needed to run a page.</p>
<p>During <code>next build</code>, Next.js will automatically trace each page and its dependencies to determine all of the files that are needed for deploying a production version of your application.</p>
<p>If you are currently using the <code>target</code> option set to <code>serverless</code>, please read the <a href="#/docs/pages/api-reference/config/next-config-js/output">documentation on how to leverage the new output</a>.</p>
`
})
