registerDocument("/docs/app/api-reference/config/next-config-js/mdxRs", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>@next/mdx</code> 실험용 사용. 새로운 Rust 컴파일러를 사용하여 MDX 파일을 컴파일한다.</p>
<pre data-lang='js title="next.config.js"'><code>const withMDX = require('@next/mdx')()

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  experimental: {
    mdxRs: true,
  },
}

module.exports = withMDX(nextConfig)</code></pre>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>For experimental use with <code>@next/mdx</code>. Compiles MDX files using the new Rust compiler.</p>
<pre data-lang='js title="next.config.js"'><code>const withMDX = require('@next/mdx')()

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  experimental: {
    mdxRs: true,
  },
}

module.exports = withMDX(nextConfig)</code></pre>
`
})
