registerDocument("/docs/app/api-reference/config/next-config-js/staticGeneration", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>staticGeneration*</code> 옵션은 고급 사용 사례에 대한 정적 세대 프로세스를 구성 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    staticGenerationRetryCount: 1,
    staticGenerationMaxConcurrency: 8,
    staticGenerationMinPagesPerWorker: 25,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  experimental: {
    staticGenerationRetryCount: 1,
    staticGenerationMaxConcurrency: 8,
    staticGenerationMinPagesPerWorker: 25,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="config-options">Config 옵션</h2>
<p>다음 옵션은 다음과 같습니다.</p>
<ul>
<li><code>staticGenerationRetryCount</code>: 빌드 실패하기 전에 실패한 페이지 생성을 재시동할 수 있는 시간의 수.</li>
<li><code>staticGenerationMaxConcurrency</code>: 노동자 당 가공될 페이지의 최대 수는.</li>
<li><code>staticGenerationMinPagesPerWorker</code>: 새로운 노동자를 시작하기 전에 처리되는 최소 페이지 수.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>staticGeneration*</code> options allow you to configure the Static Generation process for advanced use cases.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    staticGenerationRetryCount: 1,
    staticGenerationMaxConcurrency: 8,
    staticGenerationMinPagesPerWorker: 25,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  experimental: {
    staticGenerationRetryCount: 1,
    staticGenerationMaxConcurrency: 8,
    staticGenerationMinPagesPerWorker: 25,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="config-options">Config Options</h2>
<p>The following options are available:</p>
<ul>
<li><code>staticGenerationRetryCount</code>: The number of times to retry a failed page generation before failing the build.</li>
<li><code>staticGenerationMaxConcurrency</code>: The maximum number of pages to be processed per worker.</li>
<li><code>staticGenerationMinPagesPerWorker</code>: The minimum number of pages to be processed before starting a new worker.</li>
</ul>
`
})
