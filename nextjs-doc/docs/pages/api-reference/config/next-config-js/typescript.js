registerDocument("/docs/pages/api-reference/config/next-config-js/typescript", {
  ko: `<p><code>next.config.js</code>의 <code>typescript</code> 옵션과 TypeScript 동작을 구성합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: 'tsconfig.json',
  },
}</code></pre>
<h2 id="options">옵션</h2>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>ignoreBuildErrors</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>TypeScript 오류로도 완료할 수 있도록 제작을 허용합니다.</td>
</tr>
<tr>
<td><code>tsconfigPath</code></td>
<td><code>string</code></td>
<td><code>'tsconfig.json'</code></td>
<td><code>tsconfig.json</code> 파일에 경로.</td>
</tr>
</tbody></table>
<h2 id="ignorebuilderrors"><code>ignoreBuildErrors</code></h2>
<p>Next.js는 TypeScript 오류가 프로젝트에 존재하는 경우 생산 빌드 (<code>next build</code>)를 실패합니다.</p>
<p>Next.js와 같은 경우 애플리케이션이 오류가 발생했을 때라도 생산 코드를 위험하게 생산할 수 있습니다. 내장형 검사 단계가 비활성화됩니다.</p>
<p>이 완전히 TypeScript 유형 검사 단계를 건너 뛰는 것을 참고하십시오. TypeScript를 실행하지 않으며 오류를 억제하지 않습니다. 완전히 체크를 우회합니다.</p>
<p>사용 중인 경우, 빌드 또는 배포 프로세스의 일부로 유형 체크를 실행해야 합니다. 그렇지 않으면 매우 위험합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
}</code></pre>
<h2 id="tsconfigpath"><code>tsconfigPath</code></h2>
<p>빌드 또는 툴링에 대한 다른 TypeScript 구성 파일을 사용하십시오:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  typescript: {
    tsconfigPath: 'tsconfig.build.json',
  },
}</code></pre>
<p>TypeScript 구성 페이지를 더 자세히 보기. <a href="#/docs/app/api-reference/config/typescript#custom-tsconfig-path">↗ TypeScript configuration</a></p>
`,
  en: `<p>Configure TypeScript behavior with the <code>typescript</code> option in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: 'tsconfig.json',
  },
}</code></pre>
<h2 id="options">Options</h2>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>ignoreBuildErrors</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Allow production builds to complete even with TypeScript errors.</td>
</tr>
<tr>
<td><code>tsconfigPath</code></td>
<td><code>string</code></td>
<td><code>'tsconfig.json'</code></td>
<td>Path to a custom <code>tsconfig.json</code> file.</td>
</tr>
</tbody></table>
<h2 id="ignorebuilderrors"><code>ignoreBuildErrors</code></h2>
<p>Next.js fails your <strong>production build</strong> (<code>next build</code>) when TypeScript errors are present in your project.</p>
<p>If you'd like Next.js to dangerously produce production code even when your application has errors, you can disable the built-in type checking step.</p>
<p>Note that this completely skips the TypeScript type checking step. It does not run TypeScript and suppress errors, it bypasses the check entirely.</p>
<p>If disabled, be sure you are running type checks as part of your build or deploy process, otherwise this can be very dangerous.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
}</code></pre>
<h2 id="tsconfigpath"><code>tsconfigPath</code></h2>
<p>Use a different TypeScript configuration file for builds or tooling:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  typescript: {
    tsconfigPath: 'tsconfig.build.json',
  },
}</code></pre>
<p>See the <a href="#/docs/app/api-reference/config/typescript#custom-tsconfig-path">TypeScript configuration</a> page for more details.</p>
`
})
