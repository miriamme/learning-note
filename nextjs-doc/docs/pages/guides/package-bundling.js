registerDocument("/docs/pages/guides/package-bundling", {
  ko: `<p>Bundling은 애플리케이션 코드와 클라이언트 및 서버에 최적화된 출력 파일로의 의존성을 결합하는 프로세스입니다. 더 작은 번들로드 빠르고, JavaScript 실행 시간을 감소, 핵심 웹 비틀을 개선, 낮은 서버 콜드 시작 시간. <a href="https://web.dev/articles/vitals">↗ Core Web Vitals</a></p>
<p>Next.js는 코드 분할, 트리 쉐이킹 및 기타 기술에 의해 번들을 자동으로 최적화합니다. 그러나, 당신은 수동으로 번들을 최적화 할 필요가있는 경우 일부 경우가 있습니다.</p>
<p>애플리케이션의 번들을 분석하기위한 두 가지 도구가 있습니다.</p>
<ul>
<li><a href="#/docs/pages/guides/package-bundling#nextjs-bundle-analyzer">Turbopack의 Next.js 번들 분석기</a></li>
<li><a href="#/docs/pages/guides/package-bundling#nextbundle-analyzer-for-webpack">@next/bundle-analyzer 플러그인 Webpack</a></li>
</ul>
<p>이 가이드는 각 도구를 사용하는 방법을 통해 걸어가면 큰 번들을 최적화하는 방법. <a href="#/docs/pages/guides/package-bundling#optimizing-large-bundles">↗ optimize large bundles</a></p>
<h2 id="nextjs-bundle-analyzer">Next.js 번들 분석기</h2>
<blockquote>
<p>v16.1 이상에서 사용할 수 있습니다. 전용 GitHub 토론에서 피드백을 공유하고 Turbopack-bundle-analyzer-demo.vercel.sh에서 데모를 볼 수 있습니다. <a href="https://github.com/vercel/next.js/discussions/86731">↗ dedicated GitHub discussion</a> <a href="https://turbopack-bundle-analyzer-demo.vercel.sh/">↗ turbopack-bundle-analyzer-demo.vercel.sh</a></p>
</blockquote>
<p>Next.js Bundle Analyzer는 Turbopack의 모듈 그래프와 통합됩니다. 서버와 클라이언트 모듈을 정밀하게 가져올 수 있습니다. tracing, 큰 의존성을 쉽게 찾을 수 있습니다. 대화형 번들 분석기 데모를 열고 모듈 그래프를 탐험하십시오.</p>
<h3 id="step-1-run-the-turbopack-bundle-analyzer">1 단계 : Turbopack 번들 분석기 실행</h3>
<p>시작하려면 다음 명령을 실행하고 브라우저에서 대화 형보기를 엽니다.</p>
<p><strong>npm</strong></p>
<pre data-lang='bash title="Terminal"'><code>npx next analyze</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang='bash title="Terminal"'><code>yarn next analyze</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang='bash title="Terminal"'><code>pnpm next analyze</code></pre>
<p><strong>bun</strong></p>
<pre data-lang='bash title="Terminal"'><code>bunx next analyze</code></pre>
<h3 id="step-2-filter-and-inspect-modules">단계 2 : 필터 및 검사 모듈</h3>
<p>UI 내에서 경로, 환경(클라이언트 또는 서버), 유형(JavaScript, CSS, JSON), 또는 파일로 검색할 수 있습니다.</p>
<p><a href="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/videos/bundle-analyzer.mp4">Next.js 번들 분석기 UI 연습</a></p>
<h3 id="step-3-trace-modules-with-import-chains">3 단계 : 가져오기 체인이있는 추적 모듈</h3>
<p>트리맵은 각 모듈을 직사각형으로 보여줍니다. 모듈의 크기는 직사각형의 영역으로 나타낸다.</p>
<p>모듈을 클릭하여 전체 가져오기 체인을 검사하고 응용 분야에서 사용되는 곳을 정확히 볼 수 있습니다.</p>
<p><img alt="Image description missing" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/bundle-analyzer.png"/></p>
<p>Next.js 번들 분석기 가져오기 체인보기</p>
<h3 id="step-4-write-output-to-disk-for-sharing-or-diffing">4 단계 : 공유 또는 디핑을위한 디스크에 출력을 쓰기</h3>
<p>팀메이트와 분석하거나 최적화 전에 번들 크기를 비교하려는 경우 대화형보기를 건너 <code>--output</code> 플래그와 정적 파일로 분석을 저장할 수 있습니다.</p>
<p><strong>npm</strong></p>
<pre data-lang='bash title="Terminal"'><code>npx next analyze --output</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang='bash title="Terminal"'><code>yarn next analyze --output</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang='bash title="Terminal"'><code>pnpm next analyze --output</code></pre>
<p><strong>bun</strong></p>
<pre data-lang='bash title="Terminal"'><code>bunx next analyze --output</code></pre>
<p>이 명령은 <code>.next/diagnostics/analyze</code> 출력을 작성합니다. 다른 디렉터리를 다른 곳에서 복사하여 결과를 비교할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>cp -r .next/diagnostics/analyze ./analyze-before-refactor</code></pre>
<h3 id="export-analysis-data">내보내기 분석 데이터</h3>
<blockquote>
<p>v16.4 이상에서 사용할 수 있습니다. 전용 GitHub 토론에서 피드백을 공유하고 Turbopack-bundle-analyzer-demo.vercel.sh에서 데모를 볼 수 있습니다. <a href="https://github.com/vercel/next.js/discussions/86731">↗ dedicated GitHub discussion</a> <a href="https://turbopack-bundle-analyzer-demo.vercel.sh/">↗ turbopack-bundle-analyzer-demo.vercel.sh</a></p>
</blockquote>
<p><code>next analyze export</code>을 사용하여 저장된 스냅 샷을 스크립트 또는 AI 도구에 대한 JSON 라인으로 스트림, 재구성 또는 서버 시작없이:</p>
<p><strong>npm</strong></p>
<pre data-lang='bash title="Terminal"'><code>npx next analyze --output --snapshot before
npx next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang='bash title="Terminal"'><code>yarn next analyze --output --snapshot before
yarn next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang='bash title="Terminal"'><code>pnpm next analyze --output --snapshot before
pnpm next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p><strong>bun</strong></p>
<pre data-lang='bash title="Terminal"'><code>bunx next analyze --output --snapshot before
bunx next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p>내보내기 옵션에 대한 CLI 참조를 참조하십시오. <a href="#/docs/app/api-reference/cli/next#next-analyze-export-options">↗ CLI reference</a></p>
<blockquote>
<p>번들 분석기를 위해 더 많은 옵션이 사용되며, 다음을 참조하세요.js CLI 참조 docs for a full list.</p>
</blockquote>
<h3 id="give-your-ai-agent-access-to-the-bundle-analyzer">뭉치 해석기에 AI 대리인 접근을 주십시오</h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-bundle-optimizer">next-bundle-optimizer</a> 기술은 데이터 전원 터보팩의 번들 분석기에 AI 에이전트 액세스를 제공하여 사이트 초기 부하 성능에 영향을 미치는 대형 클라이언트 측면 번들의 소스를 자동으로 식별합니다.</p>
<p>먼저, 기술을 설치:</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-bundle-optimizer</code></pre>
<p>그런 다음 에이전트를 프롬프트합니다. 감사 전용 모드에서는 변경없이 보고서를 생성합니다.</p>
<p>이 사이트의 초기 부하 성능의 보고서를 생성하는 차세대 믹서 기술을 사용합니다.</p>
<p>모든 문제를 해결하기 위해 에이전트를 말할 수도 있고, 그 결과에 따라 사이트를 최적화 할 것입니다. 또는 그것은 신속한 경로 제공에 의해 특정 경로에 초점을.</p>
<h2 id="nextbundle-analyzer-for-webpack"><code>@next/bundle-analyzer</code> 웹팩</h2>
<p><a href="https://www.npmjs.com/package/@next/bundle-analyzer">@next/bundle-analyzer</a>은 애플리케이션 번들의 크기를 관리하는 데 도움이되는 플러그인입니다. 각 패키지의 크기와 의존성의 시각적 보고서를 생성합니다. 큰 종속, 분할, 또는 코드를 게으른로드하는 정보를 사용할 수 있습니다. <a href="#/docs/app/guides/lazy-loading">↗ lazy-load</a></p>
<h3 id="step-1-installation">단계 1: 임명</h3>
<p>다음 명령을 실행하여 플러그인을 설치:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @next/bundle-analyzer</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @next/bundle-analyzer</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @next/bundle-analyzer</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @next/bundle-analyzer</code></pre>
<p>그런 다음, 묶음 분석기의 설정을 <code>next.config.js</code>에 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {}

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)</code></pre>
<h3 id="step-2-generating-a-report">2 단계 : 보고서 생성</h3>
<p>다음 명령을 실행하여 번들을 분석하십시오.</p>
<pre data-lang="bash"><code>ANALYZE=true npm run build
# or
ANALYZE=true yarn build
# or
ANALYZE=true pnpm build</code></pre>
<p>보고서는 브라우저에서 세 개의 새로운 탭을 열 것입니다., 당신은 검사 할 수 있습니다.</p>
<h2 id="optimizing-large-bundles">큰 번들을 최적화</h2>
<p>큰 모듈을 확인하면 솔루션은 사용 사례에 따라 달라집니다. 아래는 일반적인 원인과 수정 방법입니다.</p>
<h3 id="packages-with-many-exports">많은 내보내기을 가진 패키지</h3>
<p>수백 개의 모듈을 내보내는 패키지를 사용한다면 (아이콘과 유틸리티 라이브러리와 같은), <code>next.config.js</code> 파일에서 <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports">optimizePackageImports</a> 옵션을 사용하여 그 가져오기이 해결되는 방법을 최적화 할 수 있습니다. 이 옵션은 실제로 사용중인 모듈 만로드됩니다. 여전히 많은 이름의 내보내기과 함께 가져 오기 문의 편의를 제공합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['icon-library'],
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 또한 라이브러리를 자동으로 최적화하므로 <code>optimizePackageImports</code> 목록에 포함되지 않습니다. 지원되는 패키지의 전체 목록을 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports">↗ full list</a></p>
</blockquote>
<h3 id="heavy-client-workloads">무거운 클라이언트의 워크로드</h3>
<p>큰 클라이언트 번들의 일반적인 원인은 클라이언트 컴포넌트에서 비싼 렌더링 작업을 수행하고 있습니다. 이것은 종종 구문 강조, 차트 렌더링, 또는 마크 다운 패싱과 같은 UI로 데이터를 변환하는 라이브러리와 함께 발생합니다.</p>
<p>브라우저 API 또는 사용자 상호 작용이 필요하지 않다면 서버 컴포넌트에서 실행할 수 있습니다.</p>
<p>이 예에서, 프리즘 기반 하이라이트는 클라이언트 컴포넌트에서 실행됩니다. 최종 출력은 <code>&lt;code&gt;</code> 블록이지만 전체 강조 라이브러리는 클라이언트 JavaScript 번들입니다.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>'use client'

import Highlight from 'prism-react-renderer'
import theme from 'prism-react-renderer/themes/github'

export default function Page() {
  const code = \`export function hello() {
    console.log("hi")
  }\`

  return (
    &lt;article&gt;
      &lt;h1&gt;Blog Post Title&lt;/h1&gt;

      {/* The prism package and its tokenization logic are shipped to the client */}
      &lt;Highlight code={code} language="tsx" theme={theme}&gt;
        {({ className, style, tokens, getLineProps, getTokenProps }) =&gt; (
          &lt;pre className={className} style={style}&gt;
            &lt;code&gt;
              {tokens.map((line, i) =&gt; (
                &lt;div key={i} {...getLineProps({ line })}&gt;
                  {line.map((token, key) =&gt; (
                    &lt;span key={key} {...getTokenProps({ token })} /&gt;
                  ))}
                &lt;/div&gt;
              ))}
            &lt;/code&gt;
          &lt;/pre&gt;
        )}
      &lt;/Highlight&gt;
    &lt;/article&gt;
  )
}</code></pre>
<p>클라이언트가 다운로드하고 강조 라이브러리를 실행해야하기 때문에 번들 크기를 증가시킵니다. 결과가 정적 HTML입니다.</p>
<p>대신, Server Component에 logic을 강조하고 서버에서 최종 HTML을 렌더링합니다. 클라이언트는 렌더링 된 마크 업을 받게됩니다.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { codeToHtml } from 'shiki'

export default async function Page() {
  const code = \`export function hello() {
    console.log("hi")
  }\`

  // The Shiki package runs on the server and is never bundled for the client.
  const highlightedHtml = await codeToHtml(code, {
    lang: 'tsx',
    theme: 'github-dark',
  })

  return (
    &lt;article&gt;
      &lt;h1&gt;Blog Post Title&lt;/h1&gt;

      {/* Client receives plain markup */}
      &lt;pre&gt;
        &lt;code dangerouslySetInnerHTML={{ __html: highlightedHtml }} /&gt;
      &lt;/pre&gt;
    &lt;/article&gt;
  )
}</code></pre>
<h3 id="external-packages-that-arent-pre-bundled">미리 번들하지 않는 외부 패키지</h3>
<p>기본적으로, 패키지는 애플리케이션에 가져가 번들지 않습니다. 외부 패키지가 예시되지 않은 경우, 예를 들어, monorepo 또는 <code>node_modules</code>에서 가져온 경우 성능에 영향을 줄 수 있습니다.</p>
<p>특정 패키지를 묶기 위해 <a href="#/docs/app/api-reference/config/next-config-js/transpilePackages">transpilePackages</a> 옵션을 <code>next.config.js</code>로 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<p>모든 패키지를 자동으로 묶기 위해 <a href="#/docs/pages/api-reference/config/next-config-js/bundlePagesRouterDependencies">bundlePagesRouterDependencies</a> 옵션이 <code>next.config.js</code>에서 사용할 수 있습니다. 이 옵션은 <code>false</code>로 기본값입니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<h3 id="opting-specific-packages-out-of-bundling">bundling에서 특정 패키지를 옵팅</h3>
<p>번들에 갖지 않는 패키지를 식별하면 <code>next.config.js</code>의 <a href="#/docs/pages/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a> 옵션을 사용하여 자동 번들링에서 특정 패키지를 선택할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Automatically bundle external packages:
  bundlePagesRouterDependencies: true,
  // Opt specific packages out of bundling:
  serverExternalPackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>next analyze export</code>과 <code>next-bundle-optimizer</code> 기술을 추가합니다.</td>
</tr>
</tbody></table>
<p>생산에 대한 애플리케이션을 최적화하는 것에 대해 더 알아보기.</p>
<ul>
<li>생산: 생산에 Next.js 애플리케이션을 복용하기 전에 최고의 성능과 사용자 경험을 보장하는 권고. <a href="#/docs/pages/guides/production-checklist">↗ Production</a></li>
</ul>
`,
  en: `<p>Bundling is the process of combining your application code and its dependencies into optimized output files for the client and server. Smaller bundles load faster, reduce JavaScript execution time, improve <a href="https://web.dev/articles/vitals">Core Web Vitals</a>, and lower server cold start times.</p>
<p>Next.js automatically optimizes bundles by code splitting, tree-shaking, and other techniques. However, there are some cases where you may need to optimize your bundles manually.</p>
<p>There are two tools for analyzing your application's bundles:</p>
<ul>
<li><a href="#/docs/pages/guides/package-bundling#nextjs-bundle-analyzer">Next.js Bundle Analyzer for Turbopack</a></li>
<li><a href="#/docs/pages/guides/package-bundling#nextbundle-analyzer-for-webpack"><code>@next/bundle-analyzer</code> plugin for Webpack</a></li>
</ul>
<p>This guide will walk you through how to use each tool and how to <a href="#/docs/pages/guides/package-bundling#optimizing-large-bundles">optimize large bundles</a>.</p>
<h2 id="nextjs-bundle-analyzer">Next.js Bundle Analyzer</h2>
<blockquote>
<p>Available in v16.1 and later. You can share feedback in the <a href="https://github.com/vercel/next.js/discussions/86731">dedicated GitHub discussion</a> and view the demo at <a href="https://turbopack-bundle-analyzer-demo.vercel.sh/">turbopack-bundle-analyzer-demo.vercel.sh</a>.</p>
</blockquote>
<p>The Next.js Bundle Analyzer is integrated with Turbopack's module graph. You can inspect server and client modules with precise import tracing, making it easier to find large dependencies. Open the interactive Bundle Analyzer demo to explore the module graph.</p>
<h3 id="step-1-run-the-turbopack-bundle-analyzer">Step 1: Run the Turbopack Bundle Analyzer</h3>
<p>To get started, run the following command and open up the interactive view in your browser.</p>
<p><strong>npm</strong></p>
<pre data-lang='bash title="Terminal"'><code>npx next analyze</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang='bash title="Terminal"'><code>yarn next analyze</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang='bash title="Terminal"'><code>pnpm next analyze</code></pre>
<p><strong>bun</strong></p>
<pre data-lang='bash title="Terminal"'><code>bunx next analyze</code></pre>
<h3 id="step-2-filter-and-inspect-modules">Step 2: Filter and inspect modules</h3>
<p>Within the UI, you can filter by route, environment (client or server), and type (JavaScript, CSS, JSON), or search by file:</p>
<p><a href="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/videos/bundle-analyzer.mp4">Next.js bundle analyzer UI walkthrough</a></p>
<h3 id="step-3-trace-modules-with-import-chains">Step 3: Trace modules with import chains</h3>
<p>The treemap shows each module as a rectangle. Where the size of the module is represented by the area of the rectangle.</p>
<p>Click a module to see its size, inspect its full import chain and see exactly where it’s used in your application:</p>
<p><img alt="Image description missing" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/bundle-analyzer.png"/></p>
<p>Next.js Bundle Analyzer import chain view</p>
<h3 id="step-4-write-output-to-disk-for-sharing-or-diffing">Step 4: Write output to disk for sharing or diffing</h3>
<p>If you want to share the analysis with teammates or compare bundle sizes before/after optimizations, you can skip the interactive view and save the analysis as a static file with the <code>--output</code> flag:</p>
<p><strong>npm</strong></p>
<pre data-lang='bash title="Terminal"'><code>npx next analyze --output</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang='bash title="Terminal"'><code>yarn next analyze --output</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang='bash title="Terminal"'><code>pnpm next analyze --output</code></pre>
<p><strong>bun</strong></p>
<pre data-lang='bash title="Terminal"'><code>bunx next analyze --output</code></pre>
<p>This command writes the output to <code>.next/diagnostics/analyze</code>. You can copy this directory elsewhere to compare results:</p>
<pre data-lang='bash title="Terminal"'><code>cp -r .next/diagnostics/analyze ./analyze-before-refactor</code></pre>
<h3 id="export-analysis-data">Export analysis data</h3>
<blockquote>
<p>Available in v16.4 and later. You can share feedback in the <a href="https://github.com/vercel/next.js/discussions/86731">dedicated GitHub discussion</a> and view the demo at <a href="https://turbopack-bundle-analyzer-demo.vercel.sh/">turbopack-bundle-analyzer-demo.vercel.sh</a>.</p>
</blockquote>
<p>Use <code>next analyze export</code> to stream a saved snapshot as JSON Lines for scripts or AI tools, without rebuilding or starting a server:</p>
<p><strong>npm</strong></p>
<pre data-lang='bash title="Terminal"'><code>npx next analyze --output --snapshot before
npx next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang='bash title="Terminal"'><code>yarn next analyze --output --snapshot before
yarn next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang='bash title="Terminal"'><code>pnpm next analyze --output --snapshot before
pnpm next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p><strong>bun</strong></p>
<pre data-lang='bash title="Terminal"'><code>bunx next analyze --output --snapshot before
bunx next analyze export --snapshot before &gt; bundle-graph.jsonl</code></pre>
<p>See the <a href="#/docs/app/api-reference/cli/next#next-analyze-export-options">CLI reference</a> for export options.</p>
<blockquote>
<p>More options are available for the Bundle Analyzer, see Next.js CLI reference docs for the full list.</p>
</blockquote>
<h3 id="give-your-ai-agent-access-to-the-bundle-analyzer">Give your AI agent access to the bundle analyzer</h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-bundle-optimizer"><code>next-bundle-optimizer</code></a> skill gives your AI agent access to the data powering Turbopack's bundle analyzer to automatically identify sources of large client-side bundles that impact your site's initial load performance.</p>
<p>First, install the skill:</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-bundle-optimizer</code></pre>
<p>Then prompt your agent. In audit-only mode, it produces a report without making any changes:</p>
<p>Use the next-bundle-optimizer skill to produce a report of the initial load performance of this site.</p>
<p>You can also tell your agent to fix any issues, and it will optimize your site based on its findings. Or have it focus on a specific route by providing the route in the prompt.</p>
<h2 id="nextbundle-analyzer-for-webpack"><code>@next/bundle-analyzer</code> for Webpack</h2>
<p>The <a href="https://www.npmjs.com/package/@next/bundle-analyzer"><code>@next/bundle-analyzer</code></a> is a plugin that helps you manage the size of your application bundles. It generates a visual report of the size of each package and their dependencies. You can use the information to remove large dependencies, split, or <a href="#/docs/app/guides/lazy-loading">lazy-load</a> your code.</p>
<h3 id="step-1-installation">Step 1: Installation</h3>
<p>Install the plugin by running the following command:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @next/bundle-analyzer</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @next/bundle-analyzer</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @next/bundle-analyzer</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @next/bundle-analyzer</code></pre>
<p>Then, add the bundle analyzer's settings to your <code>next.config.js</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {}

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)</code></pre>
<h3 id="step-2-generating-a-report">Step 2: Generating a report</h3>
<p>Run the following command to analyze your bundles:</p>
<pre data-lang="bash"><code>ANALYZE=true npm run build
# or
ANALYZE=true yarn build
# or
ANALYZE=true pnpm build</code></pre>
<p>The report will open three new tabs in your browser, which you can inspect.</p>
<h2 id="optimizing-large-bundles">Optimizing large bundles</h2>
<p>Once you've identified a large module, the solution will depend on your use case. Below are common causes and how to fix them:</p>
<h3 id="packages-with-many-exports">Packages with many exports</h3>
<p>If you're using a package that exports hundreds of modules (such as icon and utility libraries), you can optimize how those imports are resolved using the <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports"><code>optimizePackageImports</code></a> option in your <code>next.config.js</code> file. This option will only load the modules you <em>actually</em> use, while still giving you the convenience of writing import statements with many named exports.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['icon-library'],
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js also optimizes some libraries automatically, thus they do not need to be included in the <code>optimizePackageImports</code> list. See the <a href="#/docs/app/api-reference/config/next-config-js/optimizePackageImports">full list</a> of supported packages.</p>
</blockquote>
<h3 id="heavy-client-workloads">Heavy client workloads</h3>
<p>A common cause of large client bundles is doing expensive rendering work in Client Components. This often happens with libraries that exist only to transform data into UI, such as syntax highlighting, chart rendering, or markdown parsing.</p>
<p>If that work does not require browser APIs or user interaction, it can be run in a Server Component.</p>
<p>In this example, a prism based highlighter runs in a Client Component. Even though the final output is just a <code>&lt;code&gt;</code> block, the entire highlighting library is bundled into the client JavaScript bundle:</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>'use client'

import Highlight from 'prism-react-renderer'
import theme from 'prism-react-renderer/themes/github'

export default function Page() {
  const code = \`export function hello() {
    console.log("hi")
  }\`

  return (
    &lt;article&gt;
      &lt;h1&gt;Blog Post Title&lt;/h1&gt;

      {/* The prism package and its tokenization logic are shipped to the client */}
      &lt;Highlight code={code} language="tsx" theme={theme}&gt;
        {({ className, style, tokens, getLineProps, getTokenProps }) =&gt; (
          &lt;pre className={className} style={style}&gt;
            &lt;code&gt;
              {tokens.map((line, i) =&gt; (
                &lt;div key={i} {...getLineProps({ line })}&gt;
                  {line.map((token, key) =&gt; (
                    &lt;span key={key} {...getTokenProps({ token })} /&gt;
                  ))}
                &lt;/div&gt;
              ))}
            &lt;/code&gt;
          &lt;/pre&gt;
        )}
      &lt;/Highlight&gt;
    &lt;/article&gt;
  )
}</code></pre>
<p>This increases bundle size because the client must download and execute the highlighting library, even though the result is static HTML.</p>
<p>Instead, move the highlighting logic to a Server Component and render the final HTML on the server. The client will only receive the rendered markup.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { codeToHtml } from 'shiki'

export default async function Page() {
  const code = \`export function hello() {
    console.log("hi")
  }\`

  // The Shiki package runs on the server and is never bundled for the client.
  const highlightedHtml = await codeToHtml(code, {
    lang: 'tsx',
    theme: 'github-dark',
  })

  return (
    &lt;article&gt;
      &lt;h1&gt;Blog Post Title&lt;/h1&gt;

      {/* Client receives plain markup */}
      &lt;pre&gt;
        &lt;code dangerouslySetInnerHTML={{ __html: highlightedHtml }} /&gt;
      &lt;/pre&gt;
    &lt;/article&gt;
  )
}</code></pre>
<h3 id="external-packages-that-arent-pre-bundled">External packages that aren't pre-bundled</h3>
<p>By default, packages imported into your application are not bundled. This can impact performance if external packages are not pre-bundled, for example, if imported from a monorepo or <code>node_modules</code>.</p>
<p>To bundle specific packages, you can use the <a href="#/docs/app/api-reference/config/next-config-js/transpilePackages"><code>transpilePackages</code></a> option in your <code>next.config.js</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<p>To automatically bundle all packages, you can use the <a href="#/docs/pages/api-reference/config/next-config-js/bundlePagesRouterDependencies"><code>bundlePagesRouterDependencies</code></a> option in your <code>next.config.js</code>. This option defaults to <code>false</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<h3 id="opting-specific-packages-out-of-bundling">Opting specific packages out of bundling</h3>
<p>If you identify packages that shouldn't be in the bundle, you can opt specific packages out of automatic bundling using the <a href="#/docs/pages/api-reference/config/next-config-js/serverExternalPackages"><code>serverExternalPackages</code></a> option in your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Automatically bundle external packages:
  bundlePagesRouterDependencies: true,
  // Opt specific packages out of bundling:
  serverExternalPackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td>Add <code>next analyze export</code> and the <code>next-bundle-optimizer</code> skill.</td>
</tr>
</tbody></table>
<p>Learn more about optimizing your application for production.</p>
<ul>
<li><a href="#/docs/pages/guides/production-checklist">Production</a>: Recommendations to ensure the best performance and user experience before taking your Next.js application to production.</li>
</ul>
`
})
