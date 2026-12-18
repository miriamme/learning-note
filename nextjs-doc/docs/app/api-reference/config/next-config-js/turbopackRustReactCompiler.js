registerDocument("/docs/app/api-reference/config/next-config-js/turbopackRustReactCompiler", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.turbopackRustReactCompiler</code> 옵션은 <a href="#/docs/app/api-reference/config/next-config-js/reactCompiler">React Compiler</a>의 기본 Rust 버전을 활성화하여 Turbopack 내부에서 Node.js를 통해 표준 Babel 버전과 같이 기본 코드로 직접 실행할 수 있습니다. 일반적으로 눈에 띄는 성능 개선에 결과.</p>
<p>이 옵션은 기본적으로되기 전에 피드백을 수집하는 실험으로 해제됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable the React Compiler
  reactCompiler: true,
  experimental: {
    // Use the Rust port instead of the Babel transform
    turbopackRustReactCompiler: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable the React Compiler
  reactCompiler: true,
  experimental: {
    // Use the Rust port instead of the Babel transform
    turbopackRustReactCompiler: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="good-to-know">좋은 알고</h2>
<blockquote>
<ul>
<li>이 옵션은 <a href="#/docs/app/api-reference/config/next-config-js/reactCompiler">reactCompiler</a>을 활성화해야 합니다. 구현 실행을 선택하지만 컴파일러를 자체로 설정하지 않습니다.</li>
<li>이 옵션은 Turbopack에서만 지원됩니다. 웹팩을 사용하여 오류를 발생시킵니다.</li>
<li>활성화되면 <code>babel-plugin-react-compiler</code>을 설치하지 않아도됩니다. Rust 컴파일러는 Turbopack 내부에서 기본적으로 실행됩니다.</li>
</ul>
</blockquote>
<p>컴파일러를 사용하는 방법에 대한 세부 사항에 대한 <code>reactCompiler</code> 옵션 문서를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/reactCompiler">↗ reactCompiler option documentation</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td>Rust React Compiler의 실험 <code>turbopackRustReactCompiler</code> 옵션 도입</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.turbopackRustReactCompiler</code> option enables the native Rust version of the <a href="#/docs/app/api-reference/config/next-config-js/reactCompiler">React Compiler</a>, running it directly inside Turbopack as native code instead of through Node.js as it does with the standard Babel version. This typically results in a noticeable performance improvement.</p>
<p>This option is released as experimental to gather feedback before it becomes the default.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable the React Compiler
  reactCompiler: true,
  experimental: {
    // Use the Rust port instead of the Babel transform
    turbopackRustReactCompiler: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable the React Compiler
  reactCompiler: true,
  experimental: {
    // Use the Rust port instead of the Babel transform
    turbopackRustReactCompiler: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="good-to-know">Good to know</h2>
<blockquote>
<ul>
<li>This option requires <a href="#/docs/app/api-reference/config/next-config-js/reactCompiler"><code>reactCompiler</code></a> to be enabled. It selects which implementation runs, but does not turn the compiler on by itself.</li>
<li>This option is only supported with Turbopack. Using it with webpack will throw an error.</li>
<li>When enabled, you do not need to install <code>babel-plugin-react-compiler</code>. The Rust compiler runs natively inside Turbopack.</li>
</ul>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/config/next-config-js/reactCompiler"><code>reactCompiler</code> option documentation</a> for details on how to use the compiler.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td>Introduced the experimental <code>turbopackRustReactCompiler</code> option for the native Rust React Compiler.</td>
</tr>
</tbody></table>
`
})
