registerDocument("/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue", {
  ko: `<p><code>turbopack.ignoreIssue</code> 옵션은 특정 <a href="#/docs/app/api-reference/turbopack">Turbopack</a> 오류 및 경고를 필터링 할 수 있으므로 CLI 출력 또는 오류 오버레이에 나타나지 않습니다. 이것은 의도적으로 선택적 의존성과 같은 애플리케이션에 영향을 미치지 않는 알려진 경고를 억제하는 데 유용합니다.</p>
<p>이 옵션은 Turbopack (<code>next dev --turbopack</code>)를 사용할 때만 사용할 수 있습니다.</p>
<h2 id="usage">사용법</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/vendor/**',
      },
    ],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/vendor/**',
      },
    ],
  },
}

module.exports = nextConfig</code></pre>
<h2 id="options">옵션</h2>
<p><code>ignoreIssue</code> 배열의 각 규칙은 다음과 같은 필드를 가진 객체입니다.</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>타입</th>
<th>필수</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue#path"><code>path</code></a></td>
<td><code>string | RegExp</code></td>
<td>예</td>
<td>문제의 파일 경로에 대한 일치</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue#title"><code>title</code></a></td>
<td><code>string | RegExp</code></td>
<td>이름 *</td>
<td>이슈 제목에 대한 일치</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue#description"><code>description</code></a></td>
<td><code>string | RegExp</code></td>
<td>이름 *</td>
<td>문제 설명에 대한 일치</td>
</tr>
</tbody></table>
<p><code>path</code>과 다른 모든 지정된 필드를 규칙에 일치하면 문제가 억제됩니다. <code>path</code> 만 제공되면 일치 파일에서 모든 문제가 억제됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Turbopack 버전의 변경 사항 및 설명은 변경할 수 있습니다. <code>path</code> 필드는 일반적으로 안정되지만 모든 문제 유형에 대해 일관성을 유지하도록 보장되지 않습니다. 가능한 경우 <code>title</code> 또는 <code>description</code> 매칭에 더 구체적인 <code>path</code> 패턴을 사용하여 선호합니다.</p>
</blockquote>
<h3 id="path"><code>path</code></h3>
<p>glob 패턴 (문자일 경우) 또는 문제가 시작된 파일 경로에 대한 일치하는 정규 표현.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      // Glob pattern: suppress issues from any file under vendor/
      { path: '**/vendor/**' },
      // RegExp: suppress issues from files matching a pattern
      { path: /node_modules\\/legacy-lib/ },
    ],
  },
}</code></pre>
<h3 id="title"><code>title</code></h3>
<p>문자열 일치 (문자일 경우) 또는 일반 표현은 문제 제목에 대해 일치합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/src/**',
        title: /^Module not found/,
      },
    ],
  },
}</code></pre>
<h3 id="description"><code>description</code></h3>
<p>문자열 일치 (문자일 경우) 또는 일반 표현은 문제 설명에 대해 일치합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/src/**',
        description: /Cannot find module 'optional-dep'/,
      },
    ],
  },
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="suppressing-warnings-for-optional-dependencies">선택적 의존성에 대한 경고</h3>
<p><code>try/catch</code>을 선택 <code>require()</code> 통화 주위에 사용하는 경우, Turbopack은 "모듈을 찾을 수 없습니다" 경고를보고 할 수 있습니다. 당신은 그것을 억제 할 수 있습니다 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/lib/optional-feature/**',
        title: /^Module not found/,
      },
    ],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/lib/optional-feature/**',
        title: /^Module not found/,
      },
    ],
  },
}

module.exports = nextConfig</code></pre>
<h3 id="combining-multiple-rules">여러 규칙을 결합</h3>
<p>다른 문제를 억제하기 위해 여러 규칙을 지정할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      { path: '**/vendor/**' },
      { path: '**/legacy/**', title: /^Module not found/ },
      { path: /generated\\//, description: /expected identifier/ },
    ],
  },
}</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>turbopack.ignoreIssue</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>Turbopack 구성에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack</a>: Turbopack-specific 옵션과 Next.js 구성</li>
<li><a href="#/docs/app/api-reference/turbopack">Turbopack</a>: Turbopack은 JavaScript 및 TypeScript에 최적화된 증가 번들러이며, Rust에 쓰여져 Next.js로 내장되어 있습니다.</li>
</ul>
`,
  en: `<p>The <code>turbopack.ignoreIssue</code> option allows you to filter out specific <a href="#/docs/app/api-reference/turbopack">Turbopack</a> errors and warnings so they do not appear in the CLI output or the error overlay. This is useful for suppressing known warnings that do not affect your application, such as intentionally unresolved optional dependencies.</p>
<p>This option is only available when using Turbopack (<code>next dev --turbopack</code>).</p>
<h2 id="usage">Usage</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/vendor/**',
      },
    ],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/vendor/**',
      },
    ],
  },
}

module.exports = nextConfig</code></pre>
<h2 id="options">Options</h2>
<p>Each rule in the <code>ignoreIssue</code> array is an object with the following fields:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Type</th>
<th>Required</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue#path"><code>path</code></a></td>
<td><code>string | RegExp</code></td>
<td>Yes</td>
<td>Matches against the file path of the issue</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue#title"><code>title</code></a></td>
<td><code>string | RegExp</code></td>
<td>No</td>
<td>Matches against the issue title</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue#description"><code>description</code></a></td>
<td><code>string | RegExp</code></td>
<td>No</td>
<td>Matches against the issue description</td>
</tr>
</tbody></table>
<p>An issue is suppressed when it matches the <code>path</code> <strong>and</strong> all other specified fields in a rule. If only <code>path</code> is provided, any issue from a matching file is suppressed.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Issue titles and descriptions may change between Turbopack versions. The <code>path</code> field is generally stable, but is not guaranteed to remain consistent for all issue types. When possible, prefer using more specific <code>path</code> patterns over <code>title</code> or <code>description</code> matching.</p>
</blockquote>
<h3 id="path"><code>path</code></h3>
<p>A <strong>glob pattern</strong> (when a string) or <strong>regular expression</strong> that matches against the file path where the issue originated.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      // Glob pattern: suppress issues from any file under vendor/
      { path: '**/vendor/**' },
      // RegExp: suppress issues from files matching a pattern
      { path: /node_modules\\/legacy-lib/ },
    ],
  },
}</code></pre>
<h3 id="title"><code>title</code></h3>
<p>An <strong>exact string match</strong> (when a string) or <strong>regular expression</strong> that matches against the issue title.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/src/**',
        title: /^Module not found/,
      },
    ],
  },
}</code></pre>
<h3 id="description"><code>description</code></h3>
<p>An <strong>exact string match</strong> (when a string) or <strong>regular expression</strong> that matches against the issue description.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/src/**',
        description: /Cannot find module 'optional-dep'/,
      },
    ],
  },
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="suppressing-warnings-for-optional-dependencies">Suppressing warnings for optional dependencies</h3>
<p>If your code uses <code>try/catch</code> around an optional <code>require()</code> call, Turbopack may report a "Module not found" warning. You can suppress it:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/lib/optional-feature/**',
        title: /^Module not found/,
      },
    ],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    ignoreIssue: [
      {
        path: '**/lib/optional-feature/**',
        title: /^Module not found/,
      },
    ],
  },
}

module.exports = nextConfig</code></pre>
<h3 id="combining-multiple-rules">Combining multiple rules</h3>
<p>You can specify multiple rules to suppress different issues:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    ignoreIssue: [
      { path: '**/vendor/**' },
      { path: '**/legacy/**', title: /^Module not found/ },
      { path: /generated\\//, description: /expected identifier/ },
    ],
  },
}</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>turbopack.ignoreIssue</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about Turbopack configuration.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack">turbopack</a>: Configure Next.js with Turbopack-specific options</li>
<li><a href="#/docs/app/api-reference/turbopack">Turbopack</a>: Turbopack is an incremental bundler optimized for JavaScript and TypeScript, written in Rust, and built into Next.js.</li>
</ul>
`
})
