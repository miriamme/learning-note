registerDocument("/docs/app/api-reference/config/next-config-js/sassOptions", {
  ko: `<p><code>sassOptions</code>는 Sass 컴파일러를 구성할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const sassOptions = {
  additionalData: \`
    $var: red;
  \`,
}

const nextConfig: NextConfig = {
  sassOptions: {
    ...sassOptions,
    implementation: 'sass-embedded',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

const sassOptions = {
  additionalData: \`
    $var: red;
  \`,
}

const nextConfig = {
  sassOptions: {
    ...sassOptions,
    implementation: 'sass-embedded',
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>sassOptions</code>은 Next.js가 다른 속성을 유지하지 않기 때문에 <code>implementation</code> 외부를 입력하지 않습니다.</li>
<li>사용자 정의 Sass <code>functions</code>을 정의하기위한 <code>functions</code> 속성은 웹팩과 함께만 지원됩니다. Turbopack을 사용할 때, 사용자 정의 Sass <code>functions</code>은 Turbopack의 Rust 기반 아키텍처가이 옵션을 통해 전달된 JavaScript <code>functions</code>을 직접 실행할 수 없기 때문에 사용할 수 없습니다.</li>
</ul>
</blockquote>
`,
  en: `<p><code>sassOptions</code> allow you to configure the Sass compiler.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const sassOptions = {
  additionalData: \`
    $var: red;
  \`,
}

const nextConfig: NextConfig = {
  sassOptions: {
    ...sassOptions,
    implementation: 'sass-embedded',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */

const sassOptions = {
  additionalData: \`
    $var: red;
  \`,
}

const nextConfig = {
  sassOptions: {
    ...sassOptions,
    implementation: 'sass-embedded',
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>sassOptions</code> are not typed outside of <code>implementation</code> because Next.js does not maintain the other possible properties.</li>
<li>The <code>functions</code> property for defining custom Sass functions is only supported with webpack. When using Turbopack, custom Sass functions are not available because Turbopack's Rust-based architecture cannot directly execute JavaScript functions passed through this option.</li>
</ul>
</blockquote>
`
})
