registerDocument("/docs/app/api-reference/config/next-config-js/turbopackChunking", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.turbopackChunking</code>은 Turbopack의 생산 JavaScript chunker를 구성할 수 있습니다. 이 옵션은 chunker가 사용자 행동에 대해 만드는 가정을 변경할 수 있으며, 원시 크기 임계값을 사용하며 실험적인 컴포넌트 펑크 기능을 활성화합니다.</p>
<p>기본적으로 Turbopack의 chunking은 다음과 같이 구성됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    turbopackChunking: {
      minChunkSize: 20000,
      maxChunkCountPerGroup: 40,
      maxMergeChunkSize: 80000,
      maxChunkSize: 400000,
      minServerChunkSize: 1600,
      maxMergeServerChunkSize: 40000,
      maxServerChunkSize: 4000000,
      minComponentChunkSize: 8000,
      generateComponentChunks: false,
    },
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackChunking: {
      minChunkSize: 20000,
      maxChunkCountPerGroup: 40,
      maxMergeChunkSize: 80000,
      maxChunkSize: 400000,
      minServerChunkSize: 1600,
      maxMergeServerChunkSize: 40000,
      maxServerChunkSize: 4000000,
      minComponentChunkSize: 8000,
      generateComponentChunks: false,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="size-thresholds">크기 문턱</h2>
<p>다음 옵션은 어떻게 공격적으로 Turbopack가 클라이언트 측 펑크를 병합하고 큰 펑크가 성장할 수 있는지 제어합니다. 크기는 chunking의 앞에 각 단위를 minify 때문에, 압축되지 않는, 분화한 부호의 바이트에서 입니다. minify-before-chunking 없이, 크기 측정 unminified 부호 및 과태는 아래에 설명된 것과 같이 더 큽니다.</p>
<ul>
<li><code>minChunkSize</code> (기본 <code>20000</code>): Turbopack은 더 큰 것으로 작은 덩크를 merging 작은 덩크로 만드는 이 크기 보다는 더 작은 1개 이상 덩크를 창조할 것입니다. 이 번호를 올리는 것은 더 적은, 더 큰 펑크를 일으킬 것입니다. 그 사이에, 더 낮은 것은 더 작게 펑크를 일으킬 것입니다.</li>
<li><code>maxChunkCountPerGroup</code> (기본 <code>40</code>): Turbopack은 펑크 그룹 당이 많은 펑크를 방출하지 않습니다 (예를 들어, 경로 또는 동적 가져오기). 이 번호를 낮추는 것은 공격적인 merging 및 더 적은 네트워크 요구에 per-page 지도할 것입니다. 더 작은 덩크를 생산하고 탐색 할 때 캐시의 likelihood를 증가합니다.</li>
<li><code>maxMergeChunkSize</code> (기본 <code>80000</code>): Turbopack은 다른 펑크로 이 크기보다 크게 덩크를 병합하지 않습니다. 이 코드는 여러 대형 출력 펑크를 통해 복제 된 큰 펑크에 있습니다.</li>
<li><code>maxChunkSize</code> (기본 <code>400000</code>) : 가장 빠른 최대 예상되는 클라이언트 JavaScript 펑크 크기. Turbopack은 이보다 크게 펑크로 펑크를 병합하고 더 작은 펑크로 더 큰 펑크를 나눕니다. 식별자가 모듈을 분류하고 경로가 가장 다르는 것을 선호합니다 (예 : 두 패키지 사이에), 이는 세분화를 유지하고 관련 펑크 변경을 방지하는 데 도움이됩니다. 한계에 머물려면 <code>minChunkSize</code>보다 크거나 <code>maxChunkCountPerGroup</code>보다 크게 덩크를 만들 수 있습니다. 이 크기보다 더 큰 단일 모듈은 여전히 더 큰 펑크를 생산합니다. 최소 3배 <code>minChunkSize</code>이고 <code>maxMergeChunkSize</code>는 더 크지 않아야 합니다. 그렇지 않으면 Turbopack은 <code>maxChunkSize</code>을 증가하거나 <code>maxMergeChunkSize</code>를 그러므로 감소시키고 경고를 보여줍니다. <code>0</code>로 설정하여 한계를 비활성화합니다.</li>
</ul>
<p>덩굴을 merging 할 때, 무역 떨어져 만드는 것은 항법 성과의 비용에 처음 페이지 짐에 성과에 개량입니다. 이것은 각 추가 네트워크 요청이 비용이 많이 들기 때문에, 그러나, 작은 펑크는 페이지의 맞은편에 재사용 될 가능성이 더 높습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>기본 크기는 다음에서 기본 시작으로 활성화되는 experimental <code>experimental.turbopackMinifyBeforeChunking</code> 옵션을 가정합니다.js 16.5. 이를 통해 Turbopack은 춘킹 전에 각 모듈을 축소하고 분화 된 코드의 바이트 크기 측정합니다. <code>false</code> (또는 분화가 비활성화되어 있음)에 설정하면 Turbopack은 대신 코드가 아닌 기본 임계값과 <code>requestCost</code>를 측정하며, 서버 펑크 임계값을 포함하여 2.5에 의해 다곱됩니다. 특히, 기본 <code>maxChunkSize</code>는 <code>1000000</code>이고 기본 <code>maxServerChunkSize</code>가 <code>10000000</code>입니다. 명시적으로 설정된 값 (포함 <code>0</code>)은 as-is, 그래서 옵션이 비활성화 될 때 그들을 제기해야 할 수 있습니다.</p>
</blockquote>
<h2 id="server-chunks">Server Chunks</h2>
<p>서버 측 JavaScript는 클라이언트 측 JavaScript에만 적용할 수 있는 크기 임계값을 사용합니다. Server-side JavaScript는 별도의 임계값을 사용합니다.</p>
<ul>
<li><code>minServerChunkSize</code> (기본 <code>1600</code>): Turbopack은 최대 펑크 크기를 초과하지 않는 한 작은 펑크를 더 큰 것으로 merging하여이 크기보다 1 Node.js 서버 펑크를 더 작게 만들 것입니다.</li>
<li><code>maxMergeServerChunkSize</code> (기본 <code>40000</code>): Turbopack은 다른 펑크로 이 크기보다 Node.js 서버 펑크를 더 병합하지 않습니다.</li>
<li><code>maxServerChunkSize</code> (기본 <code>4000000</code>): <code>maxChunkSize</code> 처럼, 하지만 서버 (Node.js 및 가장자리) 클라이언트의 펑크 대신 자바 스크립트 펑크. Node.js의 경우 최소 3배 <code>minServerChunkSize</code>이고 <code>maxMergeServerChunkSize</code>는 더 크지 않아야 합니다. 그렇지 않으면 Turbopack은 <code>maxServerChunkSize</code>을 증가하거나 <code>maxMergeServerChunkSize</code>를 그러므로 감소시키고 경고를 보여줍니다. 최대 크기 제한을 비활성화하려면 <code>0</code>로 설정하십시오.</li>
</ul>
<p><code>minServerChunkSize</code> 및 <code>maxMergeServerChunkSize</code>는 Edge 런타임에 적용되지 않습니다. Edge는 최소 8KB (20 KB의 chunking 이전에 축소하지 않고) 및 효과적인 <code>maxServerChunkSize</code>를 병합한 한계로 사용합니다. 최대가 활성화되었지만 최소 3배 미만(24KB 또는 60KB), 경고로 증가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackChunking: {
      minServerChunkSize: 4000,
      maxMergeServerChunkSize: 80000,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="component-chunks">컴포넌트 Chunks</h2>
<p>컴포넌트 펑크는 희생 재사용 할 수없는 합병 펑크의 초기 페이지로드 혜택을 제공하는 것을 목표로하는 실험적 기능입니다. 이 기능은 런타임을 동적으로 선택하여 단일 파일로 병합된 펑크를 로드하거나, 컴포넌트 펑크만 로드할 수 없습니다. 또한, 이미 합병 된 펑크의 일부로로드 된 펑크는 다시 다운로드되지 않습니다.</p>
<p>이 브라우저를 다시 다운로드하는 것은 이미 탐색 할 때.</p>
<ul>
<li><code>generateComponentChunks</code> (기본 <code>false</code>): 활성화 될 때, 각 병합 생산 펑크는 또한 그 컴포넌트 펑크를 방출, 그래서 브라우저 런타임 개별 컴포넌트 펑크를 fetch 할 수 있습니다.</li>
<li><code>minComponentChunkSize</code> (기본 <code>8000</code>) : 이 크기보다 작은 컴포넌트는 자체에 방출되는 단일 컴포넌트로 접어, 많은 작은 덩크를 생산하는 것을 피하기 위해.</li>
</ul>
<h2 id="heuristics">Heuristics</h2>
<p>이 가정을 바꾸는 chunker는 두 개의 덩크를 merging 여부를 무게를 달릴 때 그것을 가치가있다.</p>
<ul>
<li><code>clusters</code> (<code>RegExp</code>, e.g의 배열의 배열. <code>[[/^\\/dashboard/, /^\\/settings/]]</code>): 일반적으로 방문되는 경로의 그룹은 경로 경로에 대한 일치. Turbopack은 탐색가 클러스터 내에서 머물 수 있다고 가정합니다. 클러스터의 경로가 공유한 펑크는 더 많은 eagerly를 병합합니다.</li>
<li><code>firstPageLoadPriority</code> (<code>0</code>와 <code>1</code>) 사이의 숫자 : 단일 페이지로드에 대한 merging chunks의 이점을 크게 무게하는 방법. 더 높은 값은 더 많은 eagerly 병합. 더 나은 가치를하지 않는 경우 사이트의 반송률은 좋은 약점입니다.</li>
<li><code>priorityRoutes</code> (<code>RegExp</code>)의 배열 : 종종 방문자가 (예 : 홈페이지)에 방문한 경로. 클라이언트 측 번들은 다른 페이지로 탐색 할 때 추가 요청 비용에서 단일 루트 요청 비용을 줄이기 위해 더 많은 eagerly 합병됩니다.</li>
<li><code>priorityBoost</code> (기본 <code>1.5</code>): <code>priorityRoutes</code> 경로의 단일 응답 확률에 멀티 플라이어. 더 높은 값은 그 경로의 번들을 더 적극 결합합니다.</li>
<li><code>requestCost</code> (기본 <code>80000</code>): 추가 요청의 예상 비용, 압축의 바이트, 분화 코드. 더 큰 값 bias를 향해 약간, 더 큰 펑크 및 더 적은 요청 전체.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p><code>experimental.turbopackChunking</code> lets you configure Turbopack's production JavaScript
chunker. These options allow you to change the assumptions the chunker makes about user
behavior, tweak the raw size thresholds it uses, and enable the experimental component
chunks feature.</p>
<p>By default, Turbopack's chunking is configured as follows:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    turbopackChunking: {
      minChunkSize: 20000,
      maxChunkCountPerGroup: 40,
      maxMergeChunkSize: 80000,
      maxChunkSize: 400000,
      minServerChunkSize: 1600,
      maxMergeServerChunkSize: 40000,
      maxServerChunkSize: 4000000,
      minComponentChunkSize: 8000,
      generateComponentChunks: false,
    },
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackChunking: {
      minChunkSize: 20000,
      maxChunkCountPerGroup: 40,
      maxMergeChunkSize: 80000,
      maxChunkSize: 400000,
      minServerChunkSize: 1600,
      maxMergeServerChunkSize: 40000,
      maxServerChunkSize: 4000000,
      minComponentChunkSize: 8000,
      generateComponentChunks: false,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="size-thresholds">Size Thresholds</h2>
<p>The following options control how aggressively Turbopack merges client-side chunks and how large
a chunk is allowed to grow. Sizes are in bytes of uncompressed, minified code, because by
default Turbopack minifies each module before chunking. Without minify-before-chunking, sizes
measure unminified code and the defaults are larger, as described below.</p>
<ul>
<li><strong><code>minChunkSize</code></strong> (default <code>20000</code>): Turbopack will avoid creating more
than one chunk smaller than this size by merging small chunks into larger ones.
Raising this number will produce fewer, larger chunks. Meanwhile, lowering it
will produce more chunks that are smaller.</li>
<li><strong><code>maxChunkCountPerGroup</code></strong> (default <code>40</code>): Turbopack will not emit more than
this many chunks per chunk group (eg. a route or a dynamic import). Lowering
this number will lead to more aggressive merging and less network requests
per-page. Raising it will produce smaller chunks and increase the likelihood
of cache hits when navigating.</li>
<li><strong><code>maxMergeChunkSize</code></strong> (default <code>80000</code>): Turbopack never merges a chunk
larger than this size with other chunks. This keeps the code in large chunks
from being duplicated across multiple large output chunks.</li>
<li><strong><code>maxChunkSize</code></strong> (default <code>400000</code>): a best-effort maximum estimated
client JavaScript chunk size. Turbopack never merges chunks into chunks bigger
than this, and splits chunks that are bigger on their own into smaller chunks.
It sorts their modules by identifier and prefers splitting where paths differ
most (e.g. between two packages), which keeps splits deterministic and helps
avoid unrelated chunk changes. To stay under the limit, it may create chunks
smaller than <code>minChunkSize</code> or more chunks than <code>maxChunkCountPerGroup</code>. A
single module bigger than this size still produces a bigger chunk. It must be
at least 3 times <code>minChunkSize</code>, and <code>maxMergeChunkSize</code> must not be bigger.
Otherwise, Turbopack increases <code>maxChunkSize</code> or decreases
<code>maxMergeChunkSize</code> accordingly, and shows a warning. Set it to <code>0</code> to disable
the limit.</li>
</ul>
<p>When merging chunks, the trade-off being made is an improvement to performance on initial page
loads at the cost of navigation performance. This is because each additional network request
being made is costly, however, smaller chunks are more likely to be re-usable across pages.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The default sizes assume the experimental
<code>experimental.turbopackMinifyBeforeChunking</code> option, which is enabled by default starting in
Next.js 16.5. With it, Turbopack minifies each module before chunking and measures sizes in
bytes of minified code. If you set it to <code>false</code> (or minification is disabled), Turbopack
measures unminified code instead, and the default thresholds and <code>requestCost</code>, including the
server chunk thresholds below, are multiplied by 2.5. In
particular, the default <code>maxChunkSize</code> becomes <code>1000000</code> and the default <code>maxServerChunkSize</code>
becomes <code>10000000</code>. Values you set explicitly (including <code>0</code>) are used as-is, so you may need
to raise them when the option is disabled.</p>
</blockquote>
<h2 id="server-chunks">Server Chunks</h2>
<p>The size thresholds above only apply to client-side JavaScript. Server-side JavaScript uses
separate thresholds:</p>
<ul>
<li><strong><code>minServerChunkSize</code></strong> (default <code>1600</code>): Turbopack will avoid creating more than one Node.js
server chunk smaller than this size by merging small chunks into larger ones, unless the
maximum chunk size takes precedence.</li>
<li><strong><code>maxMergeServerChunkSize</code></strong> (default <code>40000</code>): Turbopack never merges a Node.js server chunk
larger than this size with other chunks.</li>
<li><strong><code>maxServerChunkSize</code></strong> (default <code>4000000</code>): like <code>maxChunkSize</code>, but for server (Node.js and
edge) JavaScript chunks instead of client chunks. For Node.js, it must be at least 3 times
<code>minServerChunkSize</code>, and <code>maxMergeServerChunkSize</code> must not be bigger. Otherwise, Turbopack
increases <code>maxServerChunkSize</code> or decreases <code>maxMergeServerChunkSize</code> accordingly, and shows a
warning. Set it to <code>0</code> to disable the maximum size limit.</li>
</ul>
<p><code>minServerChunkSize</code> and <code>maxMergeServerChunkSize</code> don't apply to the Edge runtime. Edge uses a
minimum of 8 KB (20 KB without minifying before chunking) and the effective <code>maxServerChunkSize</code>
as its merge limit. If its maximum is enabled but below 3 times that minimum (24 KB or 60 KB,
respectively), it is increased with a warning.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackChunking: {
      minServerChunkSize: 4000,
      maxMergeServerChunkSize: 80000,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="component-chunks">Component Chunks</h2>
<p>Producing component chunks is an experimental feature that aims to give you the initial
page load benefits of merged chunks without sacrificing reusability. This feature lets
the runtime dynamically choose whether to load a merged chunk as a single file, or to
load only the component chunks it doesn't already have. Additionally, chunks that were
already loaded as part of a merged chunk will not be re-downloaded.</p>
<p>This avoids re-downloading JavaScript the browser already has when navigating.</p>
<ul>
<li><strong><code>generateComponentChunks</code></strong> (default <code>false</code>): when enabled, each merged
production chunk also emits its constituent component chunks alongside it, so
the browser runtime can fetch individual component chunks.</li>
<li><strong><code>minComponentChunkSize</code></strong> (default <code>8000</code>): component chunks smaller than
this size are folded into a single component instead of being emitted on their own,
to avoid producing many tiny chunks.</li>
</ul>
<h2 id="heuristics">Heuristics</h2>
<p>These change the assumptions the chunker makes when weighing whether merging two
chunks is worth it.</p>
<ul>
<li><strong><code>clusters</code></strong> (an array of arrays of <code>RegExp</code>, e.g.
<code>[[/^\\/dashboard/, /^\\/settings/]]</code>): groups of routes that are commonly
visited together, matched against the route pathname. Turbopack assumes
navigations are likely to stay within a cluster, so chunks shared by a
cluster's routes are merged more eagerly.</li>
<li><strong><code>firstPageLoadPriority</code></strong> (a number between <code>0</code> and <code>1</code>): how heavily to
weight the benefit of merging chunks for a single page load. Higher values
merge more eagerly. If you don't have a better value, your site's bounce rate
is a good approximation.</li>
<li><strong><code>priorityRoutes</code></strong> (an array of <code>RegExp</code>): routes that are often the first
page a visitor lands on (e.g. the homepage). Their client-side bundles are
merged more eagerly to reduce the single-route request cost, at the cost of
extra requests when navigating to other pages.</li>
<li><strong><code>priorityBoost</code></strong> (default <code>1.5</code>): a multiplier on the single-request
probability of <code>priorityRoutes</code> routes. Higher values merge those routes'
bundles more aggressively.</li>
<li><strong><code>requestCost</code></strong> (default <code>80000</code>): the estimated cost of an
additional request, in bytes of uncompressed, minified code. Larger values
bias toward fewer, larger chunks and fewer requests overall.</li>
</ul>
`
})
