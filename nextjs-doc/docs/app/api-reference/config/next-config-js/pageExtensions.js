registerDocument("/docs/app/api-reference/config/next-config-js/pageExtensions", {
  ko: `<p>기본적으로 Next<code>.js</code>는 다음 확장 파일들을 수용한다: <code>.tsx</code>, <code>.ts</code>, <code>.jsx</code>, <code>.js</code>. 이 매크로다운(<code>.md</code>, <code>.mdx</code>)과 같은 다른 확장을 허용하도록 수정할 수 있다.</p>
<pre data-lang='js title="next.config.js"'><code>const withMDX = require('@next/mdx')()

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
}

module.exports = withMDX(nextConfig)</code></pre>
`,
  en: `<p>By default, Next.js accepts files with the following extensions: <code>.tsx</code>, <code>.ts</code>, <code>.jsx</code>, <code>.js</code>. This can be modified to allow other extensions like markdown (<code>.md</code>, <code>.mdx</code>).</p>
<pre data-lang='js title="next.config.js"'><code>const withMDX = require('@next/mdx')()

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
}

module.exports = withMDX(nextConfig)</code></pre>
`
})
