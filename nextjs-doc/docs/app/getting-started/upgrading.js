registerDocument("/docs/app/getting-started/upgrading", {
  ko: `<h2 id="latest-version">최신 버전</h2>
<p>다음의 최신 버전으로 업데이트하려면 <code>upgrade</code> 명령을 사용할 수 있습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next upgrade</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next upgrade</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next upgrade</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next upgrade</code></pre>
<p>Next.js 16.1.0 이전 버전은 <code>upgrade</code> 명령을 지원하지 않으며 별도의 패키지를 사용해야 합니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary upgrade latest</code></pre>
<p>코딩 에이전트가 수행하고 업그레이드를 확인하려면 실행 :</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>다른 정책 및 업그레이드 알림에 대한 코딩 에이전트로 업그레이드하십시오. <a href="#/docs/app/guides/upgrading/agent-upgrade">↗ 코딩 에이전트로 업그레이드하기</a></p>
<p>수동으로 업그레이드하려면 최신 Next.js 및 React 버전을 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm i next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<h2 id="canary-version">Canary 버전</h2>
<p>최신의 카달로 업데이트하려면 다음의 최신 버전에서 확인하고 모든 것은 예상대로 작동합니다. 그런 다음 다음 다음 명령을 실행하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@canary</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i next@canary</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@canary</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@canary</code></pre>
<h3 id="features-available-in-canary">Canary에서 사용할 수 있는 기능</h3>
<p>다음 기능은 현재 수의에서 사용할 수 있습니다.</p>
<p><strong>Authentication</strong>:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/forbidden"><code>forbidden</code></a></li>
<li><a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden"><code>forbidden.js</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized"><code>unauthorized.js</code></a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/authInterrupts"><code>authInterrupts</code></a></li>
</ul>
<h2 id="version-guides">버전 가이드</h2>
<p>심층 업그레이드 지침에 대한 버전 가이드를 참조하십시오.</p>
<ul>
<li>버전 16: 버전 15에서 16로 Next.js 애플리케이션을 업그레이드하십시오. <a href="#/docs/app/guides/upgrading/version-16">↗ Version 16</a></li>
<li>버전 15: 버전 14에서 15로 Next.js 애플리케이션을 업그레이드하십시오. <a href="#/docs/app/guides/upgrading/version-15">↗ Version 15</a></li>
<li>버전 14: 버전 13에서 14로 Next.js 애플리케이션을 업그레이드하십시오. <a href="#/docs/app/guides/upgrading/version-14">↗ Version 14</a></li>
</ul>
`,
  en: `<h2 id="latest-version">Latest version</h2>
<p>To update to the latest version of Next.js, you can use the <code>upgrade</code> command:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next upgrade</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next upgrade</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next upgrade</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next upgrade</code></pre>
<p>Versions before Next.js 16.1.0 do not support the <code>upgrade</code> command and need to use a separate package instead:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary upgrade latest</code></pre>
<p>To have a coding agent perform and verify the upgrade, run:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>See <a href="#/docs/app/guides/upgrading/agent-upgrade">Upgrade with a coding agent</a> for other policies and upgrade reminders.</p>
<p>If you prefer to upgrade manually, install the latest Next.js and React versions:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm i next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<h2 id="canary-version">Canary version</h2>
<p>To update to the latest canary, make sure you're on the latest version of Next.js and everything is working as expected. Then, run the following command:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@canary</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm i next@canary</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@canary</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@canary</code></pre>
<h3 id="features-available-in-canary">Features available in canary</h3>
<p>The following features are currently available in canary:</p>
<p><strong>Authentication</strong>:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/forbidden"><code>forbidden</code></a></li>
<li><a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden"><code>forbidden.js</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized"><code>unauthorized.js</code></a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/authInterrupts"><code>authInterrupts</code></a></li>
</ul>
<h2 id="version-guides">Version guides</h2>
<p>See the version guides for in-depth upgrade instructions.</p>
<ul>
<li><a href="#/docs/app/guides/upgrading/version-16">Version 16</a>: Upgrade your Next.js Application from Version 15 to 16.</li>
<li><a href="#/docs/app/guides/upgrading/version-15">Version 15</a>: Upgrade your Next.js Application from Version 14 to 15.</li>
<li><a href="#/docs/app/guides/upgrading/version-14">Version 14</a>: Upgrade your Next.js Application from Version 13 to 14.</li>
</ul>
`
})
