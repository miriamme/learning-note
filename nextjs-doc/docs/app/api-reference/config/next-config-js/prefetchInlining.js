registerDocument("/docs/app/api-reference/config/next-config-js/prefetchInlining", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>앱 라우터가 경로를 미리 태워 때, 각각 요청 대신 단일 응답으로 작은 세그먼트 응답을 묶을 수 있습니다. 이 경로를 통해 공유된 세그먼트 데이터를 duplicating 비용에 prefetch 요청의 수를 줄입니다. 이 동작은 기본적으로 켜져 있으며 대부분의 앱은 그 방법을 떠난다.</p>
<p><code>experimental.prefetchInlining</code> 옵션은 이 동작을 무시하거나 탐색 문제 또는 측정 요청 볼륨을 디버깅하면서 비활성화 할 수 있습니다. 대부분의 애플리케이션에 대해서는 기본 동작을 변경할 필요가 없습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>인리닝 동작은 앱 라우터의 영구적인 부분입니다. <code>experimental.prefetchInlining</code> 구성만이 실험적이므로 옵션이 여전히 변경 될 수 있습니다.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p>미리 덮음을 끄는 것은, <code>experimental.prefetchInlining</code>를 <code>false</code>에 놓았습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    prefetchInlining: false,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    prefetchInlining: false,
  },
}

module.exports = nextConfig</code></pre>
<p>inlining 대신 임계값을 무시하려면 객체를 전달합니다. omit 값은 기본값을 유지하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    prefetchInlining: {
      maxSize: 2048,
      maxBundleSize: 10240,
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    prefetchInlining: {
      maxSize: 2048,
      maxBundleSize: 10240,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="reference">레퍼런스</h2>
<table>
<thead>
<tr>
<th>값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>true</code></td>
<td>기본 임계값과의 사전 표를 합니다. 기본값은 입니다.</td>
</tr>
<tr>
<td><code>false</code></td>
<td>의외선을 해제합니다. 각 세그먼트는 자신의 요청으로 prefetched.</td>
</tr>
<tr>
<td><code>object</code></td>
<td><code>maxSize</code> 또는 <code>maxBundleSize</code>를 사용하여 사전 표를합니다.</td>
</tr>
</tbody></table>
<p>객체를 전달할 때, 다음 옵션은 임계값을 제어합니다. 둘 다 gzip-compressed 세그먼트 응답 바이트로 측정됩니다.</p>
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
<td><code>maxSize</code></td>
<td><code>number</code></td>
<td><code>2048</code></td>
<td>단일 세그먼트 응답은 여전히 인슐린에 대한 자격이 될 수 있습니다.</td>
</tr>
<tr>
<td><code>maxBundleSize</code></td>
<td><code>number</code></td>
<td><code>10240</code></td>
<td>경로에 따라 1 번의 사전 표시 응답으로 줄 수있는 가장 큰 총 크기.</td>
</tr>
</tbody></table>
<p>더 낮은 임계 값은 더 많은 데이터를 인라인으로 고정하고 더 많은 요청을 자르는 것입니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>(주)</th>
</tr>
</thead>
<tbody><tr>
<td>16.3.0</td>
<td><code>experimental.prefetchInlining</code>은 기본적으로 활성화합니다.</td>
</tr>
<tr>
<td>16.2.0</td>
<td><code>experimental.prefetchInlining</code> 추가.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조 및 가이드를 볼 수 있습니다.</p>
<ul>
<li>링크 컴포넌트: 내장된 \`next/link\` 컴포넌트와 빠른 클라이언트 측 내비게이션을 활성화합니다. <a href="#/docs/app/api-reference/components/link">↗ Link 컴포넌트</a></li>
<li><a href="#/docs/app/guides/prefetching">Prefetching</a>: Next.js에서 prefetching을 구성하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>When the App Router prefetches a route, it can bundle small segment responses into a single response instead of requesting each one separately. This reduces the number of prefetch requests at the cost of duplicating some shared segment data across routes. This behavior is on by default, and most apps should leave it that way.</p>
<p>The <code>experimental.prefetchInlining</code> option lets you override this behavior or disable inlining while debugging navigation issues or measuring request volume. For most applications, there is no need to change the default behavior.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The inlining behavior is a permanent part of the App Router. Only the <code>experimental.prefetchInlining</code> configuration is experimental, so its options may still change.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>To turn off prefetch inlining, set <code>experimental.prefetchInlining</code> to <code>false</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    prefetchInlining: false,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    prefetchInlining: false,
  },
}

module.exports = nextConfig</code></pre>
<p>To override the thresholds instead of disabling inlining, pass an object. Any value you omit keeps its default:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    prefetchInlining: {
      maxSize: 2048,
      maxBundleSize: 10240,
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    prefetchInlining: {
      maxSize: 2048,
      maxBundleSize: 10240,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="reference">Reference</h2>
<table>
<thead>
<tr>
<th>Value</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>true</code></td>
<td>Inlines prefetch responses with the default thresholds. This is the default.</td>
</tr>
<tr>
<td><code>false</code></td>
<td>Disables prefetch inlining. Each segment is prefetched as its own request.</td>
</tr>
<tr>
<td><code>object</code></td>
<td>Inlines prefetch responses using the <code>maxSize</code> or <code>maxBundleSize</code> you set.</td>
</tr>
</tbody></table>
<p>When you pass an object, the following options control the thresholds. Both are measured in bytes of the gzip-compressed segment response:</p>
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
<td><code>maxSize</code></td>
<td><code>number</code></td>
<td><code>2048</code></td>
<td>Largest a single segment response can be to still be eligible for inlining.</td>
</tr>
<tr>
<td><code>maxBundleSize</code></td>
<td><code>number</code></td>
<td><code>10240</code></td>
<td>Largest total size that can be inlined into one bundled prefetch response along a path.</td>
</tr>
</tbody></table>
<p>Lower thresholds keep more per-segment deduplication; higher thresholds inline more data and cut request count further.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Change</th>
</tr>
</thead>
<tbody><tr>
<td>16.3.0</td>
<td><code>experimental.prefetchInlining</code> enabled by default.</td>
</tr>
<tr>
<td>16.2.0</td>
<td><code>experimental.prefetchInlining</code> added.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>View related API references and guides.</p>
<ul>
<li><a href="#/docs/app/api-reference/components/link">Link Component</a>: Enable fast client-side navigation with the built-in \`next/link\` component.</li>
<li><a href="#/docs/app/guides/prefetching">Prefetching</a>: Learn how to configure prefetching in Next.js</li>
</ul>
`
})
