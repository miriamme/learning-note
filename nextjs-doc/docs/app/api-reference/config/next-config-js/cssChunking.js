registerDocument("/docs/app/api-reference/config/next-config-js/cssChunking", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>CSS Chunking은 웹 애플리케이션의 성능을 향상시키기 위해 사용되는 전략으로 분할 및 CSS 파일을 펑크로 재 주문. CSS는 CSS를 닫는 경로가 한 번에 모든 애플리케이션의 CSS를 로딩하는 대신 필요합니다.</p>
<p><code>next.config.js</code> 파일에서 <code>experimental.cssChunking</code> 옵션을 사용하여 CSS 파일이 chunked하는 방법을 제어 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    cssChunking: true, // default
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cssChunking: true, // default
  },
}

module.exports = nextConfig</code></pre>
<h2 id="options">옵션</h2>
<ul>
<li><code>true</code> (기본값) (웹팩 및 Turbopack): Next.js는 CSS 파일을 병합하려고 할 때마다, 파일 간의 명시적 및 불용성 의존성을 제거하여 펑크의 수를 줄이고 요청의 수를 줄일 수 있습니다.</li>
<li><code>false</code> (webpack 만) : Next.js는 CSS 파일을 병합하거나 재주문하려고하지 않습니다.</li>
<li><code>'strict'</code> (웹팩 전용): Next.js는 CSS 파일을 올바른 순서로 로드합니다. 그들은 파일로 가져갈 것이며, 더 많은 펑크와 요청에 이어질 수 있습니다.</li>
<li><code>'graph'</code> (Turbopack 만): Next.js는 각 경로 다운로드를 균형을 잡는 경로에 그룹 CSS에 비용 기반 그래픽 알고리즘을 사용하고 요청을 사용합니다.</li>
</ul>
<h2 id="choosing-a-strategy">전략을 선택</h2>
<p>대부분의 애플리케이션에 대한 기본 (<code>true</code>)는 번들러의 올바른 선택입니다. CSS를 결합하여 더 적은 요청을 만듭니다. 특정 이유에만 다른 전략에 도달하십시오.</p>
<p>Turbopack에서, 그 이유는 보통 성능입니다. <code>graph</code>로 전환하여 CSS가 경로에 공유되는 방법을 조정하고, 더 많은 요청 비용으로 사용되지 않은 CSS를 경로 다운로드를 절단합니다 (발효 요청 및 그룹화 참조). <a href="#/docs/app/api-reference/config/next-config-js/cssChunking#balancing-requests-and-grouping">↗ Balancing 요청과 그룹화</a></p>
<p>we<code>b</code>p<code>a</code>ck에서, 그 이유는 보통 정량이다. 예기치 않은 CSS 동작으로 실행하면 <code>'strict'</code>로 전환합니다. 예를 들어, 다른 가져오기 주문 (B, 또는 <code>b</code> 전에)을 사용하여 다른 파일에서 <code>a.css</code> 및 <code>b.css</code>를 가져올 경우, <code>true</code>는 어떤 순서로 합병하고 그 사이에 의존하지 않는다 가정합니다. <code>b.css</code>가 <code>a.css</code>에 의존하면 <code>'strict'</code>는 합병을 방지하고 더 많은 펑크 및 요청의 비용으로 가져오기 주문에로드합니다. 완전히 merging를 비활성화하는 <code>false</code>를 사용합니다.</p>
<h2 id="debugging-what-a-route-actually-uses">실제로 어떤 루트를 사용 하는 데 부를림</h2>
<p>어떤 사용하지 않는 CSS는 허용되지만 대부분의 앱은 아무것도 변경할 필요가 없습니다. 체크에서 CSS를 렌더링 차단하는 것이 가치가 있습니다. <a href="https://developer.chrome.com/docs/lighthouse/performance/unused-css-rules">Lighthouse</a>는 예상치 못한 절감을 가진 비교적 사용하지 않는 CSS 기회를 갖게 되며 Chrome DevTools는 커버리지 패널에 있는 스타일 시트당 표시를 보여 주며, 사용 표시 줄은 각 스타일시트의 적용 CSS를 녹색과 회색으로 사용하지 않는 CSS를 보여줍니다. <a href="https://developer.chrome.com/docs/devtools/coverage">↗ Coverage panel</a></p>
<p>보고서를 읽을 때, 상호 작용에 적용하는 스타일에 대한 시계 : hover, <code>:focus</code>, 또는 메뉴 및 modals에 대한 JavaScript에 의해 구명, Coverage는 당신이 트리거 할 때까지 사용하지 않는 것으로 계산합니다.</p>
<p>이 사용하지 않은 CSS의 소스는 두 가지 중 하나입니다. CSS는 스타일의 스타일의 경로를 가져다주는 데 사용되는 규칙을 제거하거나 스타일 시트로 이동하여 소스에 고정하는 경로 (<a href="#/docs/app/getting-started/css#css-modules">CSS Modules</a>)을 사용하여이 자연을 scoping 스타일로 가져다줍니다.</p>
<p>또는 번들러는 다른 스타일 시트를 공유 펑크로 묶었습니다. 즉 chunking 전략에 의해 지배됩니다. Turbopack에서 <code>graph</code> 모드는 공격적으로 CSS 병합하는 방법을 미세 조정 할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/cssChunking#choosing-a-strategy">↗ chunking strategy</a> <a href="#/docs/app/api-reference/config/next-config-js/cssChunking#balancing-requests-and-grouping">↗ graph mode</a></p>
<h2 id="balancing-requests-and-grouping">Balancing 요청과 그룹화</h2>
<p><code>graph</code> 전략 그룹 CSS는 공유 펑크로 요청을 잘라냅니다. 문자열 형태로 설정하면 기본 튜닝을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    cssChunking: 'graph',
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cssChunking: 'graph',
  },
}

module.exports = nextConfig</code></pre>
<p>균형이 잡히기 위해서는 대신 객체를 전달하십시오. <code>requestCost</code>과 <code>weightDistribution</code> 모두 선택 사항이므로 변경하려는 것들만 포함하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    cssChunking: {
      type: 'graph',
      requestCost: 100000,
      weightDistribution: 0.1,
    },
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cssChunking: {
      type: 'graph',
      requestCost: 100000,
      weightDistribution: 0.1,
    },
  },
}

module.exports = nextConfig</code></pre>
<ul>
<li><code>requestCost</code> (기본 <code>20000</code>): 각 추가 CSS 요청의 바이트에서 추정된 비용. 더 큰 공유 펑크, 그리고 더 많은 요청을 전체적으로 대가치.</li>
<li><code>weightDistribution</code> (기본 <code>0.1</code>): 공유된 펑크의 비용이 로드하는 경로에 걸쳐 배포되는 방법을 제어하고, CSS를 얼마나 많은 각 경로 가져오기에 의해 무게를 달. <code>0</code>는 모든 경로가 동일하게 무게를 나타냅니다. 더 높은 값은 CSS를 더 적은 경로로 더 많은 무게를 제공하므로, 추가 CSS를 대신하는 알고리즘은 큰 경로에 더 적은 통지가 될 수 있습니다.</li>
</ul>
<h3 id="how-graph-decides-what-to-merge"><code>graph</code>가 합병하는 것을 결정하는 방법</h3>
<p>CSS를 공유 펑크로 잉여하는 것은 기본적으로 (<code>true</code>)가 이미 동작하는 것입니다. <code>graph</code>는 merging과 Splitting 사이의 라인을 그리는 것을 제어 할 수 있습니다.</p>
<p>stylesheet를 공유하는 두 가지 경로 가져 오기 :</p>
<pre data-lang="txt"><code>/a → [shared.css, only-a.css]
/b → [shared.css]</code></pre>
<p><code>/b</code>은 <code>only-a.css</code>를 가져 오지 않으므로, 공유 펑크에서 <code>only-a.css</code>를 유지하거나 소유하십시오.</p>
<p>이 병합을 유지 <code>/a</code>는 단일 요청에 CSS를로드합니다. 비용은 <code>/b</code>이며, 이제는 결코 가져오기하지 못하더라도 만 a.css를 다운로드합니다.</p>
<p>여분 <code>/b</code> 그 바이트를 분할하지만, 이제 <code>/a</code>는 두 가지 요청을 만들 수 있습니다. 고정 된 헤리티지와 함께 기본 선택.</p>
<p><code>requestCost</code> 옵션은 <code>graph</code> 가격 거래 방법 : 하나의 추가 요청의 비 유입 CSS의 양입니다. <code>only-a.css</code>가 <code>requestCost</code> 미만에서 잘 유지하면서 <code>only-a.css</code>가 병합하고 요청을 초과하는 충분한 양을 한 번 나눕니다.</p>
<p>결정은 어떤 드라이브가 비 유입되지 않은 CSS의 크기가 병합이 경로에 밀어, 공유 펑크의 크기보다 훨씬 더 가입. 20 KB의 기본 <code>requestCost</code>로 <code>only-a.css</code>는 자체 펑크를 적립하기 전에 크기가 약한 것을 초과해야하므로 작은 스타일 시트가 병합됩니다.</p>
<p>그래프 알고리즘 개요</p>
<p>높은 수준에서 알고리즘은 개별 CSS 파일과 함께 작동합니다. CSS의 주문 목록에서 시작합니다. 각 루트 가져 오기 :</p>
<pre data-lang="txt"><code>/dashboard  → [reset.css, theme.css, layout.css, dashboard.css]
/settings   → [reset.css, theme.css, layout.css, settings.css]
/login      → [reset.css, login.css]</code></pre>
<p>이에서 두 CSS 파일을 가져와 무게가 많은 그래프를 구축하면 더 많은 경로가 동일한 순서로 함께 가져갑니다. 그것은 종종 삽입 된 파일을 유지 한 단일 라인으로 그래프를 평평하게하고, 예를 들어, 펑크로 줄을 분할하는 장소가 절단합니다.</p>
<pre data-lang="txt"><code>reset theme layout │ dashboard │ settings │ login
└──── chunk 1 ────┘   chunk 2     chunk 3    chunk 4</code></pre>
<p>경로를로드는 모든 펑크 파일을 가져 오기, 그래서 <code>/dashboard</code>로드 펑크 1 및 2 <code>/login</code>로드 펑크 1 및 4.</p>
<p>알고리즘은 모든 경로, 밸런싱 바이트 및 요청을 통해 총 다운로드 비용을 최소화하기 위해 펑크를 분할하는 위치를 선택합니다. 그것은 총을 최적화, 자신의 각 경로, 그래서 루트는 어떤 CSS를 수행 할 수 없습니다 때 그것은 결코 전체 비용을 유지 할 때 가져오기. 두 가지 옵션이 무게를 조절하는 것</p>
<ul>
<li><code>requestCost</code>: <code>reset.css</code>, <code>theme.css</code>, <code>layout.css</code>는 하나의 펑크를 공유하므로 3 대신 하나의 요청을 만들 수 있습니다. <code>requestCost</code>은 바이트 요청에 대한 가격입니다 : 인상과 알고리즘은이처럼 더 많은 합병, 더 큰 다운로드를 몇 가지 요청으로 거래; <code>0</code>를 향해 낮추고 펑크를 분할, 그래서 그들이 가져 오기에 가까운 다운로드를 경로를 다운로드하지만 더 많은 요청을합니다.</li>
<li><code>weightDistribution</code>: <code>/login</code>는 chunk 1에서 <code>reset.css</code>만 필요로 하지만 <code>theme.css</code>와 <code>layout.css</code>를 다운로드할 수 있으므로, 그들은 펑크를 공유합니다. 이 옵션은 알고리즘이 얼마나 많은 것을 결정합니다. <code>0</code>, <code>/login</code> 및 <code>/dashboard</code> 카운트가 동일하게, 그래서 그것은 여분의 타고를 따라하자; <code>/login</code>, 더 많은 것을 위해 계산 같은 작은 CSS를 가져와 경로, 그래서 알고리즘은 더 많은 요청의 비용에서, 가져오기하지 않는 CSS를 예비하는 데 작동.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>CSS Chunking is a strategy used to improve the performance of your web application by splitting and re-ordering CSS files into chunks. This lets a route load close to only the CSS it needs, instead of loading all the application's CSS at once.</p>
<p>You can control how CSS files are chunked using the <code>experimental.cssChunking</code> option in your <code>next.config.js</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    cssChunking: true, // default
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cssChunking: true, // default
  },
}

module.exports = nextConfig</code></pre>
<h2 id="options">Options</h2>
<ul>
<li><strong><code>true</code> (default)</strong> (<strong>webpack and Turbopack</strong>): Next.js will try to merge CSS files whenever possible, determining explicit and implicit dependencies between files from import order to reduce the number of chunks and therefore the number of requests.</li>
<li><strong><code>false</code></strong> (<strong>webpack only</strong>): Next.js will not attempt to merge or re-order your CSS files.</li>
<li><strong><code>'strict'</code></strong> (<strong>webpack only</strong>): Next.js will load CSS files in the correct order they are imported into your files, which can lead to more chunks and requests.</li>
<li><strong><code>'graph'</code></strong> (<strong>Turbopack only</strong>): Next.js uses a cost-based graph algorithm to group CSS across your routes, balancing the bytes each route downloads and the requests it makes.</li>
</ul>
<h2 id="choosing-a-strategy">Choosing a strategy</h2>
<p>For most applications, the default (<code>true</code>) is the right choice in either bundler: it merges CSS to make fewer requests. Reach for another strategy only for a specific reason.</p>
<p>In Turbopack, that reason is usually performance. Switch to <code>graph</code> to tune how CSS is shared across routes, cutting the unused CSS a route downloads at the cost of more requests (see <a href="#/docs/app/api-reference/config/next-config-js/cssChunking#balancing-requests-and-grouping">Balancing requests and grouping</a>).</p>
<p>In webpack, that reason is usually correctness. Switch to <code>'strict'</code> if you run into unexpected CSS behavior. For example, if you import <code>a.css</code> and <code>b.css</code> in different files using a different <code>import</code> order (<code>a</code> before <code>b</code>, or <code>b</code> before <code>a</code>), <code>true</code> merges them in any order and assumes there are no dependencies between them; if <code>b.css</code> depends on <code>a.css</code>, <code>'strict'</code> prevents the merge and loads them in import order, at the cost of more chunks and requests. Use <code>false</code> to disable merging entirely.</p>
<h2 id="debugging-what-a-route-actually-uses">Debugging what a route actually uses</h2>
<p>While some unused CSS is acceptable, and most apps do not need to change anything, it is worth keeping render-blocking CSS in check. <a href="https://developer.chrome.com/docs/lighthouse/performance/unused-css-rules">Lighthouse</a> flags this as a <strong>Reduce unused CSS</strong> opportunity with an estimated saving, and Chrome DevTools shows it per stylesheet in its <a href="https://developer.chrome.com/docs/devtools/coverage">Coverage panel</a>, where a usage bar shows each stylesheet's applied CSS in green and unused CSS in gray.</p>
<p>When reading the report, watch out for styles that only apply on interaction, such as <code>:hover</code>, <code>:focus</code>, or classes toggled by JavaScript for menus and modals, since Coverage counts them as unused until you trigger them.</p>
<p>The source of this unused CSS is one of two things. Either it is dead CSS in a stylesheet your route imports, which you fix in your source by removing the unused rules or moving them into a stylesheet only the routes that use them import (<a href="#/docs/app/getting-started/css#css-modules">CSS Modules</a> make this natural by scoping styles to the component that imports them).</p>
<p>Or the bundler merged another stylesheet into a shared chunk that your route loads. That is governed by your <a href="#/docs/app/api-reference/config/next-config-js/cssChunking#choosing-a-strategy">chunking strategy</a>. In Turbopack, <a href="#/docs/app/api-reference/config/next-config-js/cssChunking#balancing-requests-and-grouping"><code>graph</code> mode</a> lets you fine-tune how aggressively CSS merges.</p>
<h2 id="balancing-requests-and-grouping">Balancing requests and grouping</h2>
<p>The <code>graph</code> strategy groups CSS into shared chunks to cut requests. Turn it on with the string form, which uses the default tuning:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    cssChunking: 'graph',
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cssChunking: 'graph',
  },
}

module.exports = nextConfig</code></pre>
<p>To shift that balance, pass an object instead. Both <code>requestCost</code> and <code>weightDistribution</code> are optional, so include only the one you want to change:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig = {
  experimental: {
    cssChunking: {
      type: 'graph',
      requestCost: 100000,
      weightDistribution: 0.1,
    },
  },
} satisfies NextConfig

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cssChunking: {
      type: 'graph',
      requestCost: 100000,
      weightDistribution: 0.1,
    },
  },
}

module.exports = nextConfig</code></pre>
<ul>
<li><strong><code>requestCost</code></strong> (default <code>20000</code>): the estimated cost, in bytes, of each additional CSS request. Larger values bias toward fewer, larger shared chunks, and fewer requests overall.</li>
<li><strong><code>weightDistribution</code></strong> (default <code>0.1</code>): controls how a shared chunk's cost is distributed across the routes that load it, weighted by how much CSS each route imports. <code>0</code> weights every route equally; higher values give more weight to routes that import less CSS, so the algorithm prioritizes routes with less CSS, assuming extra CSS is less noticeable on large routes.</li>
</ul>
<h3 id="how-graph-decides-what-to-merge">How <code>graph</code> decides what to merge</h3>
<p>Merging CSS into shared chunks is what the default (<code>true</code>) already does; <code>graph</code> just lets you control where it draws the line between merging and splitting.</p>
<p>Take two routes that share a stylesheet:</p>
<pre data-lang="txt"><code>/a → [shared.css, only-a.css]
/b → [shared.css]</code></pre>
<p>Here, <code>/b</code> never imports <code>only-a.css</code>, so there is one decision to make: keep <code>only-a.css</code> in the shared chunk, or give it its own.</p>
<p>Keeping it merged lets <code>/a</code> load all its CSS in a single request. The cost is that <code>/b</code>, which also loads that shared chunk, now downloads <code>only-a.css</code> even though it never imported it.</p>
<p>Splitting it out spares <code>/b</code> those bytes, but now <code>/a</code> has to make two requests. The default picks between these with a fixed heuristic.</p>
<p>The <code>requestCost</code> option is how <code>graph</code> prices that trade: the amount of un-imported CSS worth one extra request. It keeps <code>only-a.css</code> merged while <code>only-a.css</code> stays well under <code>requestCost</code>, and splits it out once it grows large enough to outweigh the request.</p>
<p>What drives the decision is the size of the un-imported CSS a merge would push onto a route, much more than the size of the shared chunk it joins. With the default <code>requestCost</code> of about 20 KB, <code>only-a.css</code> would have to exceed roughly that size before it earns its own chunk, so small stylesheets stay merged.</p>
<p><strong>Graph algorithm overview</strong></p>
<p>At a high level, the algorithm works with individual CSS files. It starts from the ordered list of CSS each route imports:</p>
<pre data-lang="txt"><code>/dashboard  → [reset.css, theme.css, layout.css, dashboard.css]
/settings   → [reset.css, theme.css, layout.css, settings.css]
/login      → [reset.css, login.css]</code></pre>
<p>From these it builds a weighted graph where two CSS files get a heavier edge the more routes import them together in the same order. It flattens that graph into a single line that keeps frequently-paired files adjacent, then places <em>cuts</em> that divide the line into chunks, for example:</p>
<pre data-lang="txt"><code>reset theme layout │ dashboard │ settings │ login
└──── chunk 1 ────┘   chunk 2     chunk 3    chunk 4</code></pre>
<p>A route loads every chunk holding a file it imports, so <code>/dashboard</code> loads chunks 1 and 2 while <code>/login</code> loads chunks 1 and 4.</p>
<p>The algorithm chooses where to split chunks to minimize the total download cost across all routes, balancing bytes and requests. It optimizes that total, not each route on its own, so a route can end up carrying some CSS it never imported when that keeps the overall cost down. The two options control the weighing:</p>
<ul>
<li><strong><code>requestCost</code></strong>: <code>reset.css</code>, <code>theme.css</code>, and <code>layout.css</code> share one chunk, so a route that needs them makes one request instead of three. <code>requestCost</code> is the price of a request in bytes: raise it and the algorithm merges more like this, trading larger downloads for fewer requests; lower it toward <code>0</code> and it splits chunks apart, so routes download closer to only what they import but make more requests.</li>
<li><strong><code>weightDistribution</code></strong>: <code>/login</code> needs only <code>reset.css</code> from chunk 1 but downloads <code>theme.css</code> and <code>layout.css</code> too, since they share that chunk. This option decides how much the algorithm minds that. At <code>0</code>, <code>/login</code> and <code>/dashboard</code> count equally, so it lets the extra ride along; raise it and routes that import little CSS, like <code>/login</code>, count for more, so the algorithm works to spare them CSS they never imported, at the cost of more requests overall.</li>
</ul>
`
})
