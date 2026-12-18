registerDocument("/docs/pages/api-reference/config/next-config-js/useLightningcss", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>웹팩을 사용하여 <a href="https://lightningcss.dev">Lightning CSS</a>를 사용하는 실험 지원. Lightning CSS는 빠른 CSS 변압기 및 마이너이며 Rust에 쓰여진 것입니다.</p>
<p>이 옵션이 설정되지 않은 경우, Next.js 웹팩에서 <a href="https://postcss.org/">PostCSS</a>를 기본으로 <a href="https://www.npmjs.com/package/postcss-preset-env">postcss-preset-env</a>을 사용합니다.</p>
<p>Turbopack은 다음 14.2 이후 기본적으로 Lightning CSS를 사용합니다. 이 구성 옵션에는 Turbopack에 영향을 미치지 않습니다. Turbopack은 항상 Lightning CSS를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useLightningcss: false, // default, ignored on Turbopack
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useLightningcss: true, // disables PostCSS on webpack
  },
}

module.exports = nextConfig</code></pre>
<h2 id="lightningcssfeatures"><code>lightningCssFeatures</code></h2>
<p>기본적으로 Lightning CSS는 브라우저 목록 대상을 기반으로 CSS 기능을 transpile로 결정합니다. <code>lightningCssFeatures</code> 옵션은 브라우저 지원에 관계없이 항상 transpiled (<code>include</code>) 또는 transpiled (<code>exclude</code>)에 특정 기능을 강제로이를 무시 할 수 있습니다. <a href="https://browsersl.ist/">↗ browserslist</a></p>
<p>이 웹팩(<code>useLightningcss</code>이 활성화된 경우)과 Turbopack 모두에 적용됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useLightningcss: true,
    lightningCssFeatures: {
      // Always transpile these features, even if targets support them
      include: ['light-dark', 'oklab-colors'],
      // Never transpile these features, even if targets don't support them
      exclude: ['nesting'],
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useLightningcss: true,
    lightningCssFeatures: {
      // Always transpile these features, even if targets support them
      include: ['light-dark', 'oklab-colors'],
      // Never transpile these features, even if targets don't support them
      exclude: ['nesting'],
    },
  },
}

module.exports = nextConfig</code></pre>
<h3 id="options">옵션</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>include</code></td>
<td><code>string[]</code></td>
<td>브라우저 대상에 관계없이 항상 transpile에 특징.</td>
</tr>
<tr>
<td><code>exclude</code></td>
<td><code>string[]</code></td>
<td>브라우저 대상이 요구할 때에도 절대로 옮길 수 있는 기능.</td>
</tr>
</tbody></table>
<h3 id="available-features">사용 가능한 기능</h3>
<p>개인 기능:</p>
<table>
<thead>
<tr>
<th>기능 이름</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>nesting</code></td>
<td><a href="https://drafts.csswg.org/css-nesting/">CSS Nesting</a></td>
</tr>
<tr>
<td><code>not-selector-list</code></td>
<td>여러 선택자 <code>:not</code></td>
</tr>
<tr>
<td><code>dir-selector</code></td>
<td><code>:dir()</code> 선택기</td>
</tr>
<tr>
<td><code>lang-selector-list</code></td>
<td>여러 언어의 <code>:lang()</code></td>
</tr>
<tr>
<td><code>is-selector</code></td>
<td><code>:is()</code> 선택기</td>
</tr>
<tr>
<td><code>text-decoration-thickness-percent</code></td>
<td><code>text-decoration-thickness</code>의 백분율 값</td>
</tr>
<tr>
<td><code>media-interval-syntax</code></td>
<td>Media 쿼리 범위 간격 구문</td>
</tr>
<tr>
<td><code>media-range-syntax</code></td>
<td>미디어 쿼리 범위 구문 (<code>width &gt;= 600px</code>)</td>
</tr>
<tr>
<td><code>custom-media-queries</code></td>
<td><code>@custom-media</code> 규칙</td>
</tr>
<tr>
<td><code>clamp-function</code></td>
<td><code>clamp()</code> 기능</td>
</tr>
<tr>
<td><code>color-function</code></td>
<td><code>color()</code> 기능</td>
</tr>
<tr>
<td><code>oklab-colors</code></td>
<td><code>oklab()</code>와 <code>oklch()</code> 색깔</td>
</tr>
<tr>
<td><code>lab-colors</code></td>
<td><code>lab()</code>와 <code>lch()</code> 색깔</td>
</tr>
<tr>
<td><code>p3-colors</code></td>
<td>전시 P3 색깔</td>
</tr>
<tr>
<td><code>hex-alpha-colors</code></td>
<td>알파와 4 및 8 자리의 헥스 색상</td>
</tr>
<tr>
<td><code>space-separated-color-notation</code></td>
<td>공간 분리 색상 표기 (<code>rgb(0 0 0)</code>)</td>
</tr>
<tr>
<td><code>font-family-system-ui</code></td>
<td><code>system-ui</code> 폰트 가족</td>
</tr>
<tr>
<td><code>double-position-gradients</code></td>
<td>Double-position gradient 정지</td>
</tr>
<tr>
<td><code>vendor-prefixes</code></td>
<td>Vendor-prefixed 속성과 값</td>
</tr>
<tr>
<td><code>logical-properties</code></td>
<td>논리적 특성과 값</td>
</tr>
<tr>
<td><code>light-dark</code></td>
<td><code>light-dark()</code> 색깔 기능</td>
</tr>
</tbody></table>
<p>복합 그룹 (단일 여러 기능을 가능하게하는 경우):</p>
<table>
<thead>
<tr>
<th>그룹 이름에</th>
<th>포함 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>selectors</code></td>
<td><code>nesting</code>, <code>not-selector-list</code>, <code>dir-selector</code>, <code>lang-selector-list</code>, <code>is-selector</code> 등</td>
</tr>
<tr>
<td><code>media-queries</code></td>
<td>미디어-interval-syntax, 미디어-범위-syntax, 사용자 정의-미디어-크리에이션</td>
</tr>
<tr>
<td><code>colors</code></td>
<td><code>color-function</code>, <code>oklab-colors</code>, <code>lab-colors</code>, <code>p3-colors</code>, <code>hex-alpha-colors</code>, <code>space-separated-color-notation</code>, <code>light-dark</code></td>
</tr>
</tbody></table>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>16.2.0</code></td>
<td><code>lightningCssFeatures</code> 추가.</td>
</tr>
<tr>
<td><code>15.1.0</code></td>
<td><code>useSwcCss</code> 지원은 Turbopack에서 제거되었습니다.</td>
</tr>
<tr>
<td><code>14.2.0</code></td>
<td>Turbopack의 기본 CSS 프로세서는 <code>@swc/css</code>에서 Lightning CSS로 변경되었습니다. <code>useLightningcss</code>는 Turbopack에서 무시되었으며 레거시 <code>experimental.turbo.useSwcCss</code> 옵션이 추가되었습니다.</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>Experimental support for using <a href="https://lightningcss.dev">Lightning CSS</a> with webpack. Lightning CSS is a fast CSS transformer and minifier, written in Rust.</p>
<p>If this option is not set, Next.js on webpack uses <a href="https://postcss.org/">PostCSS</a> with <a href="https://www.npmjs.com/package/postcss-preset-env"><code>postcss-preset-env</code></a> by default.</p>
<p>Turbopack uses Lightning CSS by default since Next 14.2. This configuration option has no effect on Turbopack. Turbopack always uses Lightning CSS.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useLightningcss: false, // default, ignored on Turbopack
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useLightningcss: true, // disables PostCSS on webpack
  },
}

module.exports = nextConfig</code></pre>
<h2 id="lightningcssfeatures"><code>lightningCssFeatures</code></h2>
<p>By default, Lightning CSS decides which CSS features to transpile based on your <a href="https://browsersl.ist/">browserslist</a> targets. The <code>lightningCssFeatures</code> option lets you override this by forcing specific features to always be transpiled (<code>include</code>) or never be transpiled (<code>exclude</code>), regardless of browser support.</p>
<p>This applies to both webpack (when <code>useLightningcss</code> is enabled) and Turbopack.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useLightningcss: true,
    lightningCssFeatures: {
      // Always transpile these features, even if targets support them
      include: ['light-dark', 'oklab-colors'],
      // Never transpile these features, even if targets don't support them
      exclude: ['nesting'],
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useLightningcss: true,
    lightningCssFeatures: {
      // Always transpile these features, even if targets support them
      include: ['light-dark', 'oklab-colors'],
      // Never transpile these features, even if targets don't support them
      exclude: ['nesting'],
    },
  },
}

module.exports = nextConfig</code></pre>
<h3 id="options">Options</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>include</code></td>
<td><code>string[]</code></td>
<td>Features to always transpile, regardless of browser targets.</td>
</tr>
<tr>
<td><code>exclude</code></td>
<td><code>string[]</code></td>
<td>Features to never transpile, even when browser targets would require them.</td>
</tr>
</tbody></table>
<h3 id="available-features">Available features</h3>
<p>Individual features:</p>
<table>
<thead>
<tr>
<th>Feature name</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>nesting</code></td>
<td><a href="https://drafts.csswg.org/css-nesting/">CSS Nesting</a></td>
</tr>
<tr>
<td><code>not-selector-list</code></td>
<td><code>:not</code> with multiple selectors</td>
</tr>
<tr>
<td><code>dir-selector</code></td>
<td><code>:dir()</code> selector</td>
</tr>
<tr>
<td><code>lang-selector-list</code></td>
<td><code>:lang()</code> with multiple languages</td>
</tr>
<tr>
<td><code>is-selector</code></td>
<td><code>:is()</code> selector</td>
</tr>
<tr>
<td><code>text-decoration-thickness-percent</code></td>
<td>Percentage values in <code>text-decoration-thickness</code></td>
</tr>
<tr>
<td><code>media-interval-syntax</code></td>
<td>Media query range interval syntax</td>
</tr>
<tr>
<td><code>media-range-syntax</code></td>
<td>Media query range syntax (<code>width &gt;= 600px</code>)</td>
</tr>
<tr>
<td><code>custom-media-queries</code></td>
<td><code>@custom-media</code> rules</td>
</tr>
<tr>
<td><code>clamp-function</code></td>
<td><code>clamp()</code> function</td>
</tr>
<tr>
<td><code>color-function</code></td>
<td><code>color()</code> function</td>
</tr>
<tr>
<td><code>oklab-colors</code></td>
<td><code>oklab()</code> and <code>oklch()</code> colors</td>
</tr>
<tr>
<td><code>lab-colors</code></td>
<td><code>lab()</code> and <code>lch()</code> colors</td>
</tr>
<tr>
<td><code>p3-colors</code></td>
<td>Display P3 colors</td>
</tr>
<tr>
<td><code>hex-alpha-colors</code></td>
<td>4 and 8 digit hex colors with alpha</td>
</tr>
<tr>
<td><code>space-separated-color-notation</code></td>
<td>Space-separated color notation (<code>rgb(0 0 0)</code>)</td>
</tr>
<tr>
<td><code>font-family-system-ui</code></td>
<td><code>system-ui</code> font family</td>
</tr>
<tr>
<td><code>double-position-gradients</code></td>
<td>Double-position gradient stops</td>
</tr>
<tr>
<td><code>vendor-prefixes</code></td>
<td>Vendor-prefixed properties and values</td>
</tr>
<tr>
<td><code>logical-properties</code></td>
<td>Logical properties and values</td>
</tr>
<tr>
<td><code>light-dark</code></td>
<td><code>light-dark()</code> color function</td>
</tr>
</tbody></table>
<p>Composite groups (shorthand for enabling multiple features at once):</p>
<table>
<thead>
<tr>
<th>Group name</th>
<th>Includes</th>
</tr>
</thead>
<tbody><tr>
<td><code>selectors</code></td>
<td><code>nesting</code>, <code>not-selector-list</code>, <code>dir-selector</code>, <code>lang-selector-list</code>, <code>is-selector</code></td>
</tr>
<tr>
<td><code>media-queries</code></td>
<td><code>media-interval-syntax</code>, <code>media-range-syntax</code>, <code>custom-media-queries</code></td>
</tr>
<tr>
<td><code>colors</code></td>
<td><code>color-function</code>, <code>oklab-colors</code>, <code>lab-colors</code>, <code>p3-colors</code>, <code>hex-alpha-colors</code>, <code>space-separated-color-notation</code>, <code>light-dark</code></td>
</tr>
</tbody></table>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>16.2.0</code></td>
<td><code>lightningCssFeatures</code> added.</td>
</tr>
<tr>
<td><code>15.1.0</code></td>
<td>Support for <code>useSwcCss</code> was removed from Turbopack.</td>
</tr>
<tr>
<td><code>14.2.0</code></td>
<td>Turbopack's default CSS processor was changed from <code>@swc/css</code> to Lightning CSS. <code>useLightningcss</code> became ignored on Turbopack, and a legacy <code>experimental.turbo.useSwcCss</code> option was added.</td>
</tr>
</tbody></table>
`
})
