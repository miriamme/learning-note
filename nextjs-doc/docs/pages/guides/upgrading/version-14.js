registerDocument("/docs/pages/guides/upgrading/version-14", {
  ko: `<h2 id="upgrading-from-13-to-14">13에서 14로 업그레이드</h2>
<p>Next.js 버전 14, 다음 명령을 사용하여 선호된 패키지 관리자를 업데이트하려면:</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@next-14 react@18 react-dom@18 &amp;&amp; npm i eslint-config-next@next-14 -D</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@next-14 react@18 react-dom@18 &amp;&amp; yarn add eslint-config-next@next-14 -D</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm i next@next-14 react@18 react-dom@18 &amp;&amp; pnpm i eslint-config-next@next-14 -D</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@next-14 react@18 react-dom@18 &amp;&amp; bun add eslint-config-next@next-14 -D</code></pre>
<blockquote>
<p>알아 두기</p>
<p>TypeScript를 사용한다면, 최신 버전으로 <code>@types/react</code> 및 <code>@types/react-dom</code>를 업그레이드하십시오.</p>
</blockquote>
<h3 id="v14-summary">v14 요약</h3>
<ul>
<li>최소 Node.js 버전은 16.14에서 18.17로 범프되었습니다. 16.x는 end-of-life에 도달했습니다.</li>
<li><code>next export</code> 명령은 <code>output: 'export'</code> 구성의 호의로 제거되었습니다. 자세한 내용은 <a href="#/docs/app/guides/static-exports">docs</a>를 참조하십시오.</li>
<li><code>ImageResponse</code>의 <code>next/server</code> 가져 오기는 <code>next/og</code>로 이름을 변경했습니다. 코드 모드는 안전하고 자동 가져오기을 변경할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#next-og-import">↗ codemod is available</a></li>
<li><code>@next/font</code> 패키지는 내장 <code>next/font</code>의 호의에서 완전히 제거되었습니다. 코드는 안전하고 자동 가져오기을 변경할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#built-in-next-font">↗ codemod is available</a></li>
<li><code>next-swc</code>의 WASM 대상이 제거되었습니다.</li>
</ul>
<h2 id="review-migration-checklist">검토 마이그레이션 체크리스트</h2>
<ul>
<li>앱은 Node.js 18.17 이상을 사용하고 React 18 의존성 및 유형에 대응합니다.</li>
<li><code>next export</code> 대신 <code>output: 'export'</code> 및 <code>next build</code>를 사용할 수 있습니다.</li>
<li><code>ImageResponse</code> 가져오기 <code>next/og</code> 대신 <code>next/server</code>.</li>
<li><code>@next/font</code> 대신 <code>next/font</code>을 가져 오기.</li>
<li>앱은 제거된 <code>next-swc</code> WASM 대상에 의존하지 않습니다.</li>
<li>앱의 지원된 체크 및 영향을 받던 실행 시간 행동 패스.</li>
</ul>
`,
  en: `<h2 id="upgrading-from-13-to-14">Upgrading from 13 to 14</h2>
<p>To update to Next.js version 14, run the following command using your preferred package manager:</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@next-14 react@18 react-dom@18 &amp;&amp; npm i eslint-config-next@next-14 -D</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@next-14 react@18 react-dom@18 &amp;&amp; yarn add eslint-config-next@next-14 -D</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm i next@next-14 react@18 react-dom@18 &amp;&amp; pnpm i eslint-config-next@next-14 -D</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@next-14 react@18 react-dom@18 &amp;&amp; bun add eslint-config-next@next-14 -D</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their latest versions.</p>
</blockquote>
<h3 id="v14-summary">v14 Summary</h3>
<ul>
<li>The minimum Node.js version has been bumped from 16.14 to 18.17, since 16.x has reached end-of-life.</li>
<li>The <code>next export</code> command has been removed in favor of <code>output: 'export'</code> config. Please see the <a href="#/docs/app/guides/static-exports">docs</a> for more information.</li>
<li>The <code>next/server</code> import for <code>ImageResponse</code> was renamed to <code>next/og</code>. A <a href="#/docs/app/guides/upgrading/codemods#next-og-import">codemod is available</a> to safely and automatically rename your imports.</li>
<li>The <code>@next/font</code> package has been fully removed in favor of the built-in <code>next/font</code>. A <a href="#/docs/app/guides/upgrading/codemods#built-in-next-font">codemod is available</a> to safely and automatically rename your imports.</li>
<li>The WASM target for <code>next-swc</code> has been removed.</li>
</ul>
<h2 id="review-migration-checklist">Review migration checklist</h2>
<ul>
<li><input disabled="" type="checkbox"/> The app uses Node.js 18.17 or later and compatible React 18 dependencies and types.</li>
<li><input disabled="" type="checkbox"/> Static exports use <code>output: 'export'</code> and <code>next build</code> instead of <code>next export</code>.</li>
<li><input disabled="" type="checkbox"/> <code>ImageResponse</code> imports use <code>next/og</code> instead of <code>next/server</code>.</li>
<li><input disabled="" type="checkbox"/> Font imports use <code>next/font</code> instead of <code>@next/font</code>.</li>
<li><input disabled="" type="checkbox"/> The app does not rely on the removed <code>next-swc</code> WASM target.</li>
<li><input disabled="" type="checkbox"/> The app's supported checks and affected runtime behavior pass.</li>
</ul>
`
})
