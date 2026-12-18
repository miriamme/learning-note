registerDocument("/docs/app/guides/memory-usage", {
  ko: `<p>응용 분야가 성장하고 더 많은 기능을 풍부하게 되면서 로컬 또는 생산 빌드를 만들 때 더 많은 리소스를 요구할 수 있습니다.</p>
<p>메모리를 최적화하고 Next.js에서 일반적인 메모리 문제를 해결하는 전략과 기술을 탐구합시다.</p>
<h2 id="reduce-number-of-dependencies">의존도의 감소 수</h2>
<p>큰 양의 의존도가 더 많은 메모리를 사용할 수 있는 애플리케이션입니다.</p>
<p>번들 분석기는 성능과 메모리 사용을 개선하기 위해 제거 될 수있는 애플리케이션에 큰 의존성을 조사 할 수 있습니다. <a href="#/docs/app/guides/package-bundling">↗ Bundle Analyzer</a></p>
<h2 id="try-experimentalwebpackmemoryoptimizations"><code>experimental.webpackMemoryOptimizations</code>을 사용해보십시오.</h2>
<p><code>v15.0.0</code>에서 시작하면 <code>experimental.webpackMemoryOptimizations: true</code>를 <code>next.config.js</code> 파일에 추가하여 최대 메모리 사용량을 줄이면서 Webpack에서 동작을 변경할 수 있지만 약간의 금액을 통해 컴파일 시간을 늘릴 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 기능은 현재 더 많은 프로젝트에 테스트하는 실험이지만, 저소득점이 될 것으로 간주됩니다.</p>
</blockquote>
<h2 id="run-next-build-with---experimental-debug-memory-usage"><code>next build</code>을 <code>--experimental-debug-memory-usage</code>로 실행</h2>
<p><code>14.2.0</code>에서 시작하면 <code>next build --experimental-debug-memory-usage</code>를 실행하여 Next.js가 빌드를 통해 지속적으로 메모리 사용 정보를 출력할 수 있습니다. heap 사용 및 쓰레기 수집 통계. Heap snapshots는 메모리 사용이 설정한 제한에 닫을 때 자동으로 촬영됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 기능은 Webpack config를 가지고 있지 않는 한 자동 활성화 된 Webpack 빌드 작업자 옵션과 호환되지 않습니다.</p>
</blockquote>
<h2 id="record-a-heap-profile">heap 프로필을 기록</h2>
<p>메모리 문제를 살펴 보려면 Node.js에서 heap 프로파일을 기록하고 Chrome DevTools에서 메모리 누출의 잠재적 인 소스를 식별 할 수 있습니다.</p>
<p>터미널에서 <code>--heap-prof</code> 플래그를 Node.js로 전달하면 Next.js 빌드를 시작할 때:</p>
<pre data-lang="sh"><code>node --heap-prof node_modules/next/dist/bin/next build</code></pre>
<p>빌드의 끝에서 <code>.heapprofile</code> 파일은 Node.js에 의해 생성됩니다.</p>
<p>Chrome DevTools에서 메모리 탭을 열고 "Load Profile"버튼을 클릭하여 파일을 시각화 할 수 있습니다.</p>
<h2 id="analyze-a-snapshot-of-the-heap">항문의 스냅 샷</h2>
<p>Application의 메모리 사용을 분석하기 위해 검사 도구를 사용할 수 있습니다.</p>
<p><code>next build</code> 또는 <code>next dev</code> 명령을 실행하면 명령의 시작 부분에 <code>NODE_OPTIONS=--inspect</code>을 추가합니다. 이것은 기본 포트에 검사기 대리인을 노출할 것입니다. 사용자 코드 시작 전에 휴식을 취하려면 <code>--inspect-brk</code>를 대신 통과 할 수 있습니다. 프로세스가 실행되는 동안 Chrome DevTools와 같은 도구를 사용하여 디버깅 포트에 연결하여 메모리가 유지되는 것을 볼 수 있도록 힙의 스냅 샷을 기록하고 분석 할 수 있습니다.</p>
<p><code>14.2.0</code>에서 시작하면 <code>next build</code>를 <code>--experimental-debug-memory-usage</code> 플래그로 실행하여 더 쉽게 힙 스냅 샷을 찍을 수 있습니다.</p>
<p>이 모드에서 실행하는 동안, 당신은 어떤 시점에서 프로세스에 <code>SIGUSR2</code> 신호를 보낼 수 있으며, 프로세스는 힙 스냅 샷을 취할 것입니다.</p>
<p>heap snapshot는 Next.js 애플리케이션의 프로젝트 루트에 저장되며 Chrome DevTools와 같은 모든 헬프 분석기에서 메모리가 유지되는 것을 볼 수 있습니다. 이 모드는 Webpack 빌드 작업자와 호환되지 않습니다.</p>
<p>더 많은 정보를 위해 heap snapshots를 기록하고 분석하는 방법을 보십시오. <a href="https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots">↗ how to record and analyze heap snapshots</a></p>
<h2 id="webpack-build-worker">Webpack 빌드 작업자</h2>
<p>Webpack 빌드 작업자는 빌드 중에 애플리케이션의 메모리 사용을 줄일 수있는 별도 Node.js 작업자 내부의 Webpack 컴파일을 실행할 수 있습니다.</p>
<p>이 옵션은 기본적으로 <code>v14.1.0</code>에서 시작된 사용자 정의 웹팩 구성이 없는 경우 활성화됩니다.</p>
<p>Next.js의 이전 버전을 사용하거나 사용자 정의 웹팩 구성을 가지고 있다면 <code>experimental.webpackBuildWorker: true</code> 내부 <code>next.config.js</code>를 설정하여이 옵션을 활성화 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 기능은 모든 사용자 정의 웹팩 플러그인과 호환되지 않을 수 있습니다.</p>
</blockquote>
<h2 id="disable-webpack-cache">Webpack 캐시를 비활성화</h2>
<p>Webpack 캐시는 메모리 및 / 또는 디스크에 생성 된 웹팩 모듈을 저장하여 빌드 속도를 향상시킵니다. 이것은 성능에 도움이되지만 캐시 된 데이터를 저장하기 위해 애플리케이션의 메모리 사용을 늘릴 것입니다. <a href="https://webpack.js.org/configuration/cache/">↗ Webpack cache</a></p>
<p>이 행동을 비활성화하여 사용자 지정 Webpack 구성을 애플리케이션에 추가 할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/webpack">↗ custom Webpack configuration</a></p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (
    config,
    { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
  ) =&gt; {
    if (config.cache &amp;&amp; !dev) {
      config.cache = Object.freeze({
        type: 'memory',
      })
    }
    // Important: return the modified config
    return config
  },
}

export default nextConfig</code></pre>
<h2 id="disable-static-analysis">Disable 정적 분석</h2>
<p>Typechecking은 많은 메모리를 요구할 수 있습니다. 특히 대형 프로젝트. 그러나 대부분의 프로젝트는 이미 이러한 작업을 처리하는 전용 CI 런너가 있습니다. 빌드가 "Running TypeScript"단계에서 나만의 문제를 발생시킬 때, 빌드 중에 이 작업을 비활성화할 수 있습니다.</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
}

export default nextConfig</code></pre>
<ul>
<li><a href="#/docs/app/api-reference/config/typescript#disabling-typescript-errors-in-production">TypeScript Errors를 무시하기</a></li>
</ul>
<p>오류가 발생하면 오류가 발생할 수 있습니다. 우리는 강력하게 정적 분석이 완료된 후 생산에 빌드를 홍보하는 것이 좋습니다. Vercel에 배포하면, 맞춤 작업이 성공한 후 제작에 빌드를 홍보하는 방법을 배우기 위해 배치를 개선하는 데 대한 가이드를 확인할 수 있습니다. <a href="https://vercel.com/docs/deployments/managing-deployments#staging-and-promoting-a-production-deployment">↗ guide for staging deployments</a></p>
<h2 id="disable-source-maps">Disable source maps</h2>
<p>소스 맵 생성은 빌드 과정에서 추가 메모리를 소비합니다.</p>
<p><code>productionBrowserSourceMaps: false</code> 및 <code>experimental.serverSourceMaps: false</code>를 Next.js 구성에 추가하여 소스 맵 생성을 비활성화할 수 있습니다.</p>
<p>Next.js는 <code>next build</code>의 사전 렌더링 단계 동안 기본적으로 소스 맵을 사용합니다. 그 단계 ( "Generating static pages") 동안 지속적으로 메모리 문제를 발생하면 <code>enablePrerenderSourceMaps: false</code>를 Next.js 구성에 추가하여 해당 단계의 소스 맵을 비활성화 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>일부 플러그인은 소스 맵을 켜고 사용자 정의 구성이 비활성화 될 수 있습니다.</p>
</blockquote>
<h2 id="edge-memory-issues">Edge 메모리 문제</h2>
<p>Next.js <code>v14.1.3</code>은 Edge runtime을 사용할 때 메모리 문제를 수정했습니다. 이 버전 (또는 나중에)에 업데이트하여 문제를 해결하십시오.</p>
<h2 id="preloading-entries">Preloading Entries</h2>
<p>Next.js 서버가 시작되면 요청 시간에 비해 각 페이지의 JavaScript 모듈을 메모리로 이전합니다.</p>
<p>이 최적화는 더 큰 초기 메모리 풋프린트 교환에서 빠른 응답 시간을 허용합니다.</p>
<p>이 최적화를 비활성화하려면 <code>experimental.preloadEntriesOnStart</code> 플래그를 <code>false</code>로 설정합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  experimental: {
    preloadEntriesOnStart: false,
  },
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const config = {
  experimental: {
    preloadEntriesOnStart: false,
  },
}

export default config</code></pre>
<p>Next.js는 이러한 JavaScript 모듈을 언로드하지 않습니다. 이 최적화가 비활성화 된 것을 의미하며, Next.js 서버의 메모리 풋프린트는 결국 모든 페이지가 요청된 경우 동일합니다.</p>
`,
  en: `<p>As applications grow and become more feature rich, they can demand more resources when developing locally or creating production builds.</p>
<p>Let's explore some strategies and techniques to optimize memory and address common memory issues in Next.js.</p>
<h2 id="reduce-number-of-dependencies">Reduce number of dependencies</h2>
<p>Applications with a large amount of dependencies will use more memory.</p>
<p>The <a href="#/docs/app/guides/package-bundling">Bundle Analyzer</a> can help you investigate large dependencies in your application that may be able to be removed to improve performance and memory usage.</p>
<h2 id="try-experimentalwebpackmemoryoptimizations">Try <code>experimental.webpackMemoryOptimizations</code></h2>
<p>Starting in <code>v15.0.0</code>, you can add <code>experimental.webpackMemoryOptimizations: true</code> to your <code>next.config.js</code> file to change behavior in Webpack that reduces max memory usage but may increase compilation times by a slight amount.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This feature is currently experimental to test on more projects first, but it is considered to be low-risk.</p>
</blockquote>
<h2 id="run-next-build-with---experimental-debug-memory-usage">Run <code>next build</code> with <code>--experimental-debug-memory-usage</code></h2>
<p>Starting in <code>14.2.0</code>, you can run <code>next build --experimental-debug-memory-usage</code> to run the build in a mode where Next.js will print out information about memory usage continuously throughout the build, such as heap usage and garbage collection statistics. Heap snapshots will also be taken automatically when memory usage gets close to the configured limit.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This feature is not compatible with the Webpack build worker option which is auto-enabled unless you have custom webpack config.</p>
</blockquote>
<h2 id="record-a-heap-profile">Record a heap profile</h2>
<p>To look for memory issues, you can record a heap profile from Node.js and load it in Chrome DevTools to identify potential sources of memory leaks.</p>
<p>In your terminal, pass the <code>--heap-prof</code> flag to Node.js when starting your Next.js build:</p>
<pre data-lang="sh"><code>node --heap-prof node_modules/next/dist/bin/next build</code></pre>
<p>At the end of the build, a <code>.heapprofile</code> file will be created by Node.js.</p>
<p>In Chrome DevTools, you can open the Memory tab and click on the "Load Profile" button to visualize the file.</p>
<h2 id="analyze-a-snapshot-of-the-heap">Analyze a snapshot of the heap</h2>
<p>You can use an inspector tool to analyze the memory usage of the application.</p>
<p>When running the <code>next build</code> or <code>next dev</code> command, add <code>NODE_OPTIONS=--inspect</code> to the beginning of the command. This will expose the inspector agent on the default port.
If you wish to break before any user code starts, you can pass <code>--inspect-brk</code> instead. While the process is running, you can use a tool such as Chrome DevTools to connect to the debugging port to record and analyze a snapshot of the heap to see what memory is being retained.</p>
<p>Starting in <code>14.2.0</code>, you can also run <code>next build</code> with the <code>--experimental-debug-memory-usage</code> flag to make it easier to take heap snapshots.</p>
<p>While running in this mode, you can send a <code>SIGUSR2</code> signal to the process at any point, and the process will take a heap snapshot.</p>
<p>The heap snapshot will be saved to the project root of the Next.js application and can be loaded in any heap analyzer, such as Chrome DevTools, to see what memory is retained. This mode is not yet compatible with Webpack build workers.</p>
<p>See <a href="https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots">how to record and analyze heap snapshots</a> for more information.</p>
<h2 id="webpack-build-worker">Webpack build worker</h2>
<p>The Webpack build worker allows you to run Webpack compilations inside a separate Node.js worker which will decrease memory usage of your application during builds.</p>
<p>This option is enabled by default if your application does not have a custom Webpack configuration starting in <code>v14.1.0</code>.</p>
<p>If you are using an older version of Next.js or you have a custom Webpack configuration, you can enable this option by setting <code>experimental.webpackBuildWorker: true</code> inside your <code>next.config.js</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This feature may not be compatible with all custom Webpack plugins.</p>
</blockquote>
<h2 id="disable-webpack-cache">Disable Webpack cache</h2>
<p>The <a href="https://webpack.js.org/configuration/cache/">Webpack cache</a> saves generated Webpack modules in memory and/or to disk to improve the speed of builds. This can
help with performance, but it will also increase the memory usage of your application to store the cached data.</p>
<p>You can disable this behavior by adding a <a href="#/docs/app/api-reference/config/next-config-js/webpack">custom Webpack configuration</a> to your application:</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (
    config,
    { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
  ) =&gt; {
    if (config.cache &amp;&amp; !dev) {
      config.cache = Object.freeze({
        type: 'memory',
      })
    }
    // Important: return the modified config
    return config
  },
}

export default nextConfig</code></pre>
<h2 id="disable-static-analysis">Disable static analysis</h2>
<p>Typechecking may require a lot of memory, especially in large projects.
However, most projects have a dedicated CI runner that already handles these tasks.
When the build produces out-of-memory issues during the "Running TypeScript" step, you can disable this task during builds:</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
}

export default nextConfig</code></pre>
<ul>
<li><a href="#/docs/app/api-reference/config/typescript#disabling-typescript-errors-in-production">Ignoring TypeScript Errors</a></li>
</ul>
<p>Keep in mind that this may produce faulty deploys due to type errors.
We strongly recommend only promoting builds to production after static analysis has completed.
If you deploy to Vercel, you can check out the <a href="https://vercel.com/docs/deployments/managing-deployments#staging-and-promoting-a-production-deployment">guide for staging deployments</a> to learn how to promote builds to production after custom tasks have succeeded.</p>
<h2 id="disable-source-maps">Disable source maps</h2>
<p>Generating source maps consumes extra memory during the build process.</p>
<p>You can disable source map generation by adding <code>productionBrowserSourceMaps: false</code> and <code>experimental.serverSourceMaps: false</code> to your Next.js configuration.</p>
<p>Next.js will use source maps by default during the prerender phase of <code>next build</code>.
If you consistently encounter memory issues during that phase (after "Generating static pages"),
you can try disabling source maps in that phase by adding <code>enablePrerenderSourceMaps: false</code> to your Next.js configuration.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Some plugins may turn on source maps and may require custom configuration to disable.</p>
</blockquote>
<h2 id="edge-memory-issues">Edge memory issues</h2>
<p>Next.js <code>v14.1.3</code> fixed a memory issue when using the Edge runtime. Please update to this version (or later) to see if it addresses your issue.</p>
<h2 id="preloading-entries">Preloading Entries</h2>
<p>When the Next.js server starts, it preloads each page's JavaScript modules into memory, rather than at request time.</p>
<p>This optimization allows for faster response times, in exchange for a larger initial memory footprint.</p>
<p>To disable this optimization, set the <code>experimental.preloadEntriesOnStart</code> flag to <code>false</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  experimental: {
    preloadEntriesOnStart: false,
  },
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const config = {
  experimental: {
    preloadEntriesOnStart: false,
  },
}

export default config</code></pre>
<p>Next.js doesn't unload these JavaScript modules, meaning that even with this optimization disabled, the memory footprint of your Next.js server will eventually be the same if all pages are eventually requested.</p>
`
})
