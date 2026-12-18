registerDocument("/docs/app/api-reference/config/next-config-js/turbopackLocalPostcssConfig", {
  ko: `<p><code>turbopackLocalPostcssConfig</code> 옵션은 Turbopack이 <code>postcss.config.js</code> 파일을 해결하는 방법을 변경합니다. 활성화되면, Turbopack은 CSS 파일 자체 디렉터리에서 시작 설정에 대한 검색을 먼저, 다음 프로젝트 루트로 돌아갑니다. 기본적으로 Turbopack은 프로젝트 루트를 먼저 확인하고 루트 레벨 <code>postcss.config.js</code>를 의미하며, 하위디렉터리에 설정하는 것이 항상 우선합니다.</p>
<p>이 옵션은 Turbopack (<code>next dev</code> 또는 <code>next build</code>)를 사용할 때만 관련이 있습니다.</p>
<h2 id="usage">사용법</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackLocalPostcssConfig: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackLocalPostcssConfig: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="behavior">동작 방식</h2>
<table>
<thead>
<tr>
<th>설정</th>
<th>Config 해상도 순서</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code> (과태)</td>
<td>Project root → CSS 파일 디렉터리</td>
</tr>
<tr>
<td><code>true</code></td>
<td>CSS 파일의 디렉터리 → 프로젝트 루트</td>
</tr>
</tbody></table>
<p>기본적으로 동작으로, 프로젝트 루트의 <code>postcss.config.js</code>는 모든 CSS 파일에 사용되며, root config가 존재하지 않는 경우에만 per-directory configs가 적용됩니다. 이 를 반전하는 TurbopackLocalPostcssConfig를 제거하십시오: configs는 precedence를 가지고 가고, 루트 구성은 fallback로 봉사합니다.</p>
<h2 id="example">예제</h2>
<p>이 프로젝트는 여러 앱이나 디자인 시스템 패키지를 가진 모노레포와 같은 다른 디렉터리에서 다른 PostCSS 변형이 필요한 프로젝트에 유용합니다.</p>
<pre data-lang=""><code>my-app/
├── postcss.config.js          ← fallback (applied if no local config is found)
├── app/
│   └── page.module.css        ← uses root config
└── packages/
    └── ui/
        ├── postcss.config.js  ← takes precedence for files in this directory
        └── button.module.css  ← uses packages/ui/postcss.config.js</code></pre>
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
<td><code>turbopackLocalPostcssConfig</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>turbopackLocalPostcssConfig</code> option changes how Turbopack resolves <code>postcss.config.js</code> files. When enabled, Turbopack searches for the config starting from the CSS file's own directory first, then falls back to the project root. By default, Turbopack checks the project root first, meaning a root-level <code>postcss.config.js</code> always takes precedence over configs in subdirectories.</p>
<p>This option is only relevant when using Turbopack (<code>next dev</code> or <code>next build</code>).</p>
<h2 id="usage">Usage</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackLocalPostcssConfig: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackLocalPostcssConfig: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="behavior">Behavior</h2>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Config resolution order</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code> (default)</td>
<td>Project root → CSS file's directory</td>
</tr>
<tr>
<td><code>true</code></td>
<td>CSS file's directory → project root</td>
</tr>
</tbody></table>
<p>With the default behavior, a <code>postcss.config.js</code> at the project root is used for all CSS files, and per-directory configs are only applied if no root config exists. Enabling <code>turbopackLocalPostcssConfig</code> reverses this: per-directory configs take precedence, and the root config serves as the fallback.</p>
<h2 id="example">Example</h2>
<p>This is useful for projects that need different PostCSS transforms in different directories, such as a monorepo with multiple apps or design system packages:</p>
<pre data-lang=""><code>my-app/
├── postcss.config.js          ← fallback (applied if no local config is found)
├── app/
│   └── page.module.css        ← uses root config
└── packages/
    └── ui/
        ├── postcss.config.js  ← takes precedence for files in this directory
        └── button.module.css  ← uses packages/ui/postcss.config.js</code></pre>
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
<td><code>turbopackLocalPostcssConfig</code> introduced.</td>
</tr>
</tbody></table>
`
})
