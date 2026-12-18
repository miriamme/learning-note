registerDocument("/docs/pages/api-reference/config/next-config-js/transpilePackages", {
  ko: `<p><code>transpilePackages</code>을 사용하여 컴파일하고 묶음 실행 코드로 치료 대신 의존성을 묶습니다. 값은 <code>@scope/pkg</code>와 같은 범위의 이름을 포함하여 패키지 이름입니다. 경로와 glob 패턴은 지원되지 않습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['package-name', '@scope/pkg'],
}

module.exports = nextConfig</code></pre>
<p><code>next-transpile-modules</code> 패키지를 교체합니다.</p>
<h2 id="when-you-need-it">필요할 때</h2>
<p>Turbopack transpiles 작업 공간 패키지 (npm, pnpm, 또는 원사 작업 공간) 라우터 모두에서 모노레포에서 자동으로. Webpack은 App Router와 동일합니다. <code>transpilePackages</code>에 패키지를 추가하면 :</p>
<ul>
<li><code>node_modules</code> 의존성선은 raw TypeScript 또는 JSX를 발송합니다. Next.js는 <code>node_modules</code> 내부에 코드를 기본적으로 컴파일하지 않습니다. 패키지를 나열하면 일반 JavaScript에 패키지를 빌드하고 컴파일된 출력에서 <code>main</code>/<code>exports</code>를 포인트로 만들 수 있습니다.</li>
<li>페이지 라우터에 웹팩을 구축하고 다음 앱의 디렉터리 밖에 의존도의 소스가 살고 있습니다. 예를 들어, <code>apps/web</code> 앱이 동일한 모노레포에서 <code>packages/ui</code>를 가져 오는 경우.</li>
<li>페이지 라우터를 사용하고 <code>node_modules</code> 의존성을 묶어 경로로 사용합니다. 페이지 라우터는 실행시 Node.js <code>require</code>를 통해 <code>node_modules</code> 서버 측 의존성을로드합니다. 패키지를 리스트로 묶어 소스를 대신 경로를 묶습니다. 앱 라우터는 이미 <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a>에 나열된 경우 서버 컴포넌트 및 경로 핸들러 의존성을 묶습니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>패키지는 <code>transpilePackages</code>과 <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a> 모두에서 나타날 수 없습니다. Next.js는 빌드 시작을 던집니다. <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports">optimizePackageImports</a>에 나열된 패키지와 <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/lib/default-transpiled-packages.json">default-transpiled-packages.json</a>의 항목이 자동으로 추가됩니다. 반복 할 필요가 없습니다.</p>
</blockquote>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>transpilePackages</code> 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>Use <code>transpilePackages</code> to compile and bundle a dependency instead of treating it as untouched runtime code. Values are package names, including scoped names like <code>@scope/pkg</code>. Paths and glob patterns are not supported.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['package-name', '@scope/pkg'],
}

module.exports = nextConfig</code></pre>
<p>This replaces the <code>next-transpile-modules</code> package.</p>
<h2 id="when-you-need-it">When you need it</h2>
<p>Turbopack transpiles workspace packages (npm, pnpm, or Yarn workspaces) in your monorepo automatically under both routers. Webpack does the same for the App Router. Add a package to <code>transpilePackages</code> when:</p>
<ul>
<li><strong>A <code>node_modules</code> dependency ships raw TypeScript or JSX.</strong> Next.js does not compile code inside <code>node_modules</code> by default. Listing the package opts it in, or you can build the package to plain JavaScript and point its <code>main</code>/<code>exports</code> at the compiled output.</li>
<li><strong>You build with webpack for the Pages Router and the dependency's source lives outside the next app's directory.</strong> For example, an <code>apps/web</code> app importing <code>packages/ui</code> in the same monorepo.</li>
<li><strong>You use the Pages Router and want a <code>node_modules</code> dependency bundled into the route.</strong> Pages Router loads <code>node_modules</code> server-side dependencies through Node.js <code>require</code> at runtime. List the package to bundle its source into the route instead. App Router already bundles Server Component and Route Handler dependencies unless the package is listed in <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages"><code>serverExternalPackages</code></a>.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A package cannot appear in both <code>transpilePackages</code> and <a href="#/docs/app/api-reference/config/next-config-js/serverExternalPackages"><code>serverExternalPackages</code></a>; Next.js throws at build start if it does. Packages listed in <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports"><code>optimizePackageImports</code></a> and the entries in <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/lib/default-transpiled-packages.json"><code>default-transpiled-packages.json</code></a> are added automatically; you do not need to repeat them.</p>
</blockquote>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>transpilePackages</code> added.</td>
</tr>
</tbody></table>
`
})
