registerDocument("/docs/app/api-reference/config/next-config-js/authInterrupts", {
  ko: `<blockquote>
<p>이 기능은 현재 수의 채널에서 사용할 수 있으며 변경할 수 있습니다. Next.js를 업그레이드하여 <a href="https://github.com/vercel/next.js/issues">GitHub</a>의 피드백을 공유하십시오. <a href="#/docs/app/getting-started/upgrading#canary-version">↗ upgrading Next.js</a></p>
</blockquote>
<p><code>authInterrupts</code> 구성 옵션은 <a href="#/docs/app/api-reference/functions/forbidden">forbidden</a> 및 <a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a> API를 애플리케이션에 사용할 수 있습니다. 이 기능은 실험 중 <code>authInterrupts</code> 옵션이 <code>next.config.js</code> 파일에서 사용하도록 설정해야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    authInterrupts: true,
  },
}</code></pre>
<ul>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: forbidden 함수를 위한 API 참고.</li>
<li>인증: API 권한 없는 함수에 대한 참조. <a href="#/docs/app/api-reference/functions/unauthorized">↗ unauthorized</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden">forbidden.js</a>: forbidden.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized">unauthorized.js</a>: unauthorized.js 특수 파일에 대한 API 참조.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently available in the canary channel and subject to change. Try it out by <a href="#/docs/app/getting-started/upgrading#canary-version">upgrading Next.js</a>, and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>authInterrupts</code> configuration option allows you to use <a href="#/docs/app/api-reference/functions/forbidden"><code>forbidden</code></a> and <a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized</code></a> APIs in your application. While these functions are experimental, you must enable the <code>authInterrupts</code> option in your <code>next.config.js</code> file to use them:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    authInterrupts: true,
  },
}</code></pre>
<ul>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: API Reference for the forbidden function.</li>
<li><a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a>: API Reference for the unauthorized function.</li>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden">forbidden.js</a>: API reference for the forbidden.js special file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized">unauthorized.js</a>: API reference for the unauthorized.js special file.</li>
</ul>
`
})
