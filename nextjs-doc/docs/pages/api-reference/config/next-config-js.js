registerDocument("/docs/pages/api-reference/config/next-config-js", {
  ko: `<p>Next.js는 프로젝트 디렉터리의 루트에 <code>next.config.js</code> 파일을 통해 구성 할 수 있습니다 (예 : <code>package.json</code>) 기본 내보내기.</p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
}

module.exports = nextConfig</code></pre>
<h2 id="ecmascript-modules">ECMAScript Modules</h2>
<p><code>next.config.js</code>은 JSON 파일이 아닌 정규 Node.js 모듈입니다. Next.js 서버에서 사용되며 단계 구축을 얻고 브라우저 빌드에 포함되지 않습니다.</p>
<p>ECMAScript 모듈이 필요한 경우, <code>next.config.mjs</code>을 사용할 수 있습니다: <a href="https://nodejs.org/api/esm.html">↗ ECMAScript modules</a></p>
<pre data-lang='js title="next.config.mjs"'><code>// @ts-check

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  /* config options here */
}

export default nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>next.config</code> 와 <code>.cjs</code> 또는 <code>.cts</code> 확장은 현재 지원되지 않습니다.</p>
</blockquote>
<h2 id="configuration-as-a-function">함수로 구성</h2>
<p>또한 기능을 사용할 수 있습니다</p>
<pre data-lang='js title="next.config.mjs"'><code>// @ts-check

export default (phase, { defaultConfig }) =&gt; {
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    /* config options here */
  }
  return nextConfig
}</code></pre>
<h3 id="async-configuration">Async Configuration</h3>
<p>Next.js 12.1.0 이후, 동기화 기능을 사용할 수 있습니다:</p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

module.exports = async (phase, { defaultConfig }) =&gt; {
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    /* config options here */
  }
  return nextConfig
}</code></pre>
<h3 id="phase">(주)</h3>
<p><code>phase</code>는 현재 상황에 따라 구성이 로드됩니다. 사용 가능한 단계를 볼 수 있습니다. 단계는 <code>next/constants</code>에서 가져올 수 있습니다. <a href="https://github.com/vercel/next.js/blob/5e6b008b561caf2710ab7be63320a3d549474a5b/packages/next/shared/lib/constants.ts#L19-L23">↗ available phases</a></p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

module.exports = (phase, { defaultConfig }) =&gt; {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      /* development only config options here */
    }
  }

  return {
    /* config options for all phases except development here */
  }
}</code></pre>
<h2 id="typescript">TypeScript</h2>
<p>프로젝트에서 TypeScript를 사용하는 경우, <code>next.config.ts</code>을 사용하여 구성에 TypeScript를 사용할 수 있습니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
}

export default nextConfig</code></pre>
<p>주석된 줄은 <code>next.config.js</code>에 의해 허용된 구성을 넣을 수 있는 곳입니다. 이 파일에 정의된 것입니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/config-shared.ts">↗ defined in this file</a></p>
<p>그러나 구성의 아무도 요구되고, 각 구성이 무엇인지 이해하는 것이 필요하지 않습니다. 대신,이 섹션에서 활성화하거나 수정 할 필요가있는 기능을 검색하고 수행 할 수 있습니다.</p>
<blockquote>
<p>대상 Node.js 버전에서 사용할 수없는 새로운 JavaScript 기능을 사용하지 마십시오. <code>next.config.js</code>은 Webpack 또는 Babel에 의해 구부리지 않습니다.</p>
</blockquote>
<p>이 문서는 모든 사용 가능한 구성 옵션:</p>
<h2 id="unit-testing-experimental">Unit Testing (experimental)</h2>
<p>Next.js 15.1에서 시작된 <code>next/experimental/testing/server</code> 패키지에는 단위 테스트 <code>next.config.js</code> 파일을 돕기 위한 유틸리티가 포함되어 있습니다.</p>
<p><code>unstable_getResponseFromNextConfig</code> 함수는 <a href="#/docs/app/api-reference/config/next-config-js/headers">headers</a>, <a href="#/docs/app/api-reference/config/next-config-js/redirects">redirects</a>, <a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a> 함수를 <code>next.config.js</code>에서 제공된 요청 정보를 사용하여 <code>NextResponse</code>을 라우팅 결과로 반환합니다.</p>
<blockquote>
<p><code>unstable_getResponseFromNextConfig</code>의 응답은 <code>next.config.js</code> 필드를 고려하고 프록시 또는 파일 시스템 경로 고려하지 않습니다. 따라서 생산의 결과는 단위 테스트보다 다를 수 있습니다.</p>
</blockquote>
<pre data-lang="js"><code>import {
  getRedirectUrl,
  unstable_getResponseFromNextConfig,
} from 'next/experimental/testing/server'

const response = await unstable_getResponseFromNextConfig({
  url: 'https://nextjs.org/test',
  nextConfig: {
    async redirects() {
      return [{ source: '/test', destination: '/test2', permanent: false }]
    },
  },
})
expect(response.status).toEqual(307)
expect(getRedirectUrl(response)).toEqual('https://nextjs.org/test2')</code></pre>
<ul>
<li><a href="#/docs/pages/api-reference/config/next-config-js/adapterPath">adapterPath</a>: Next.js에 대한 사용자 정의 어댑터를 구성하여 빌드 프로세스에 훅합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/allowedDevOrigins">allowedDevOrigins</a>: dev 서버를 요청할 수 있는 추가적인 근원을 구성하기 위하여 \`allowedDevOrigins\`를 사용하십시오.</li>
<li>AssetPrefix: 당신의 CDN을 구성하는 AssetPrefix config 옵션을 사용하는 방법을 알아보세요. <a href="#/docs/pages/api-reference/config/next-config-js/assetPrefix">↗ assetPrefix</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/basePath">basePath</a>: 도메인의 하위 경로 아래 Next.js 애플리케이션을 배포하려면 \`basePath\`를 사용하십시오.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/bundlePagesRouterDependencies">bundlePagesRouterDependencies</a>: 페이지 라우터에 대한 자동 의존성 번들</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/compress">압축</a>: Next.js는 렌더링된 콘텐츠와 정적 파일을 압축하는 gzip 압축을 제공합니다. 서버 대상에서만 작동합니다. 여기에 대해 자세히 알아보세요.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/crossOrigin">crossOrigin</a>: \`crossOrigin\` 옵션을 사용하여 \`next/script\`와 \`next/head\`에 의해 생성된 \`script\` 태그에 crossOrigin 태그를 추가합니다.</li>
<li>deployId: 버전 skew 보호 및 캐시 busting에 사용되는 배포 식별자를 구성합니다. <a href="#/docs/pages/api-reference/config/next-config-js/deploymentId">↗ deploymentId</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/devIndicators">devIndicators</a>: 최적화된 페이지는 기본적으로 최적화된 경우 당신이 알고 있는 지표를 포함합니다. 여기에서 그것을 옵트아웃할 수 있습니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/distDir">distDir</a>: default .next 디렉터리 대신 사용하도록 사용자 정의 빌드 디렉터리를 설정합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/enablePrerenderSourceMaps">enablePrerenderSourceMaps</a>: next build에서 미리 렌더링하는 동안 오류에 대한 소스 맵을 활성화합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/env">env</a>: 빌드 시간에 Next.js 애플리케이션에서 환경 변수를 추가하고 액세스하는 방법을 알아보세요.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/exportPathMap">exportPathMap</a>: \`next export\`를 사용할 때 HTML 파일로 내보내는 페이지를 사용자 지정합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/generateBuildId">generateBuildId</a>: 애플리케이션이 제공되고 있는 현재 빌드를 식별하는 데 사용되는 빌드 ID를 구성합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/generateEtags">generateEtags</a>: Next.js는 기본적으로 모든 페이지에 대한 etags를 생성합니다. 이 태그 생성을 비활성화하는 방법에 대해 자세히 알아보세요.</li>
<li>헤더: 사용자 지정 HTTP 헤더를 Next.js 앱에 추가합니다. <a href="#/docs/pages/api-reference/config/next-config-js/headers">↗ headers</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/httpAgentOptions">httpAgentOptions</a>: Next.js는 기본적으로 HTTP Keep-Alive를 자동으로 사용합니다. HTTP Keep-Alive를 비활성화하는 방법에 대해 자세히 알아보세요.</li>
<li>이미지: next/image 장전기를 위한 주문 윤곽 <a href="#/docs/pages/api-reference/config/next-config-js/images">↗ images</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/logging">logging</a>: 개발 모드에서 Next.js를 실행할 때 터미널에서 로깅 동작을 구성합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/onDemandEntries">onDemandEntries</a>: Next.js가 개발중인 메모리 페이지에서 어떻게 dispose하고 유지하도록 구성하십시오.</li>
<li>낙관적용: 최적화된PackageImports API 참조Next.js Config 옵션 <a href="#/docs/pages/api-reference/config/next-config-js/optimizePackageImports">↗ optimizePackageImports</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/output">output</a>: Next.js는 각 페이지에 의해 필요한 파일을 자동으로 추적하여 애플리케이션의 쉽게 배포할 수 있습니다. 어떻게 작동합니까?</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/pageExtensions">pageExtensions</a>: Pages Router에서 페이지를 다시 해결할 때 Next.js에 의해 사용되는 기본 페이지 확장을 확장합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/poweredByHeader">poweredByHeader</a>: Next.js는 기본적으로 \`x-powered-by\` 헤더를 추가합니다. 여기에서 옵트아웃을 알아보세요.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/productionBrowserSourceMaps">productionBrowserSourceMaps</a>: 생산 빌드 중에 브라우저 소스 맵 생성을 활성화합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/proxyClientMaxBodySize">experimental.proxyClientMaxBodySize</a>: 프록시를 사용할 때 최대 요청 신체 크기를 구성합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/reactStrictMode">reactStrictMode</a>: 완전한 Next.js 런타임은 이제 Strict Mode-compliant이며, 옵트인을 어떻게 배우는지 알아봅니다.</li>
<li>리디렉션: Next.js 앱에 리디렉션을 추가합니다. <a href="#/docs/pages/api-reference/config/next-config-js/redirects">↗ redirects</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/rewrites">rewrites</a>: Next.js 앱에 다시 쓰기를 추가합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a>: 'bundlePagesRouterDependencies'에서 의존성 번들링을 활성화한 Opt-out 특정 의존성.</li>
<li>SkipProxyUrlNormalize: Proxy가 Next.js의 정상화 된 버전 대신 원래 요청을 볼 수 있습니다. 이전 SkipMiddlewareUrlNormalize. <a href="#/docs/pages/api-reference/config/next-config-js/skipProxyUrlNormalize">↗ skipProxyUrlNormalize</a></li>
<li>SkipTrailingSlashRedirect: 자동적인 추적 슬래시 리디렉션을 비활성화하여 프록시에서 추적을 처리할 수 있습니다. <a href="#/docs/pages/api-reference/config/next-config-js/skipTrailingSlashRedirect">↗ skipTrailingSlashRedirect</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/trailingSlash">trailingSlash</a>: 의문을 해결하기 위해 Next.js 페이지를 구성하거나 트레일 슬래시 없이.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/transpilePackages">transpilePackages</a>: 로컬 패키지 (monrepos와 같은) 또는 외부 의존성 (\`node_modules\`)에서 자동 변속 및 번들 의존성.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/turbopack">Turbopack</a>: Turbopack-specific 옵션과 Next.js 구성</li>
<li>TurbopackChunking: Turbopack이 생산에서 펑크로 클라이언트 측 JavaScript를 분할하는 방법을 구성합니다. <a href="#/docs/pages/api-reference/config/next-config-js/turbopackChunking">↗ turbopackChunking</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/typescript">typescript</a>: Next.js는 기본적으로 TypeScript 오류를 보고합니다. 이 행동을 옵트아웃하는 것을 알아보세요.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/urlImports">urlImports</a>: 다음을 구성합니다.js 외부 URL에서 모듈을 가져올 수 있습니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/useLightningcss">useLightningcss</a>: Lightning CSS를 위한 실험적인 지원.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/useTypeScriptCli">useTypeScriptCli</a>: 생산 빌드 중에 검사하는 타입에 대한 프로젝트-local TypeScript CLI를 실행합니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/webVitalsAttribution">webVitalsAttribution</a>: WebVitalsAttribution 옵션을 사용하여 웹 비틀 문제의 소스를 피할 수 있습니다.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/webpack">webpack</a>: Next.js에서 사용하는 webpack config를 사용자 정의하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>Next.js can be configured through a <code>next.config.js</code> file in the root of your project directory (for example, by <code>package.json</code>) with a default export.</p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
}

module.exports = nextConfig</code></pre>
<h2 id="ecmascript-modules">ECMAScript Modules</h2>
<p><code>next.config.js</code> is a regular Node.js module, not a JSON file. It gets used by the Next.js server and build phases, and it's not included in the browser build.</p>
<p>If you need <a href="https://nodejs.org/api/esm.html">ECMAScript modules</a>, you can use <code>next.config.mjs</code>:</p>
<pre data-lang='js title="next.config.mjs"'><code>// @ts-check

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  /* config options here */
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>next.config</code> with the <code>.cjs</code> or <code>.cts</code> extensions are currently <strong>not</strong> supported.</p>
</blockquote>
<h2 id="configuration-as-a-function">Configuration as a Function</h2>
<p>You can also use a function:</p>
<pre data-lang='js title="next.config.mjs"'><code>// @ts-check

export default (phase, { defaultConfig }) =&gt; {
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    /* config options here */
  }
  return nextConfig
}</code></pre>
<h3 id="async-configuration">Async Configuration</h3>
<p>Since Next.js 12.1.0, you can use an async function:</p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

module.exports = async (phase, { defaultConfig }) =&gt; {
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    /* config options here */
  }
  return nextConfig
}</code></pre>
<h3 id="phase">Phase</h3>
<p><code>phase</code> is the current context in which the configuration is loaded. You can see the <a href="https://github.com/vercel/next.js/blob/5e6b008b561caf2710ab7be63320a3d549474a5b/packages/next/shared/lib/constants.ts#L19-L23">available phases</a>. Phases can be imported from <code>next/constants</code>:</p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

module.exports = (phase, { defaultConfig }) =&gt; {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      /* development only config options here */
    }
  }

  return {
    /* config options for all phases except development here */
  }
}</code></pre>
<h2 id="typescript">TypeScript</h2>
<p>If you are using TypeScript in your project, you can use <code>next.config.ts</code> to use TypeScript in your configuration:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
}

export default nextConfig</code></pre>
<p>The commented lines are the place where you can put the configs allowed by <code>next.config.js</code>, which are <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/config-shared.ts">defined in this file</a>.</p>
<p>However, none of the configs are required, and it's not necessary to understand what each config does. Instead, search for the features you need to enable or modify in this section and they will show you what to do.</p>
<blockquote>
<p>Avoid using new JavaScript features not available in your target Node.js version. <code>next.config.js</code> will not be parsed by Webpack or Babel.</p>
</blockquote>
<p>This page documents all the available configuration options:</p>
<h2 id="unit-testing-experimental">Unit Testing (experimental)</h2>
<p>Starting in Next.js 15.1, the <code>next/experimental/testing/server</code> package contains utilities to help unit test <code>next.config.js</code> files.</p>
<p>The <code>unstable_getResponseFromNextConfig</code> function runs the <a href="#/docs/app/api-reference/config/next-config-js/headers"><code>headers</code></a>, <a href="#/docs/app/api-reference/config/next-config-js/redirects"><code>redirects</code></a>, and <a href="#/docs/app/api-reference/config/next-config-js/rewrites"><code>rewrites</code></a> functions from <code>next.config.js</code> with the provided request information and returns <code>NextResponse</code> with the results of the routing.</p>
<blockquote>
<p>The response from <code>unstable_getResponseFromNextConfig</code> only considers <code>next.config.js</code> fields and does not consider proxy or filesystem routes, so the result in production may be different than the unit test.</p>
</blockquote>
<pre data-lang="js"><code>import {
  getRedirectUrl,
  unstable_getResponseFromNextConfig,
} from 'next/experimental/testing/server'

const response = await unstable_getResponseFromNextConfig({
  url: 'https://nextjs.org/test',
  nextConfig: {
    async redirects() {
      return [{ source: '/test', destination: '/test2', permanent: false }]
    },
  },
})
expect(response.status).toEqual(307)
expect(getRedirectUrl(response)).toEqual('https://nextjs.org/test2')</code></pre>
<ul>
<li><a href="#/docs/pages/api-reference/config/next-config-js/adapterPath">adapterPath</a>: Configure a custom adapter for Next.js to hook into the build process.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/allowedDevOrigins">allowedDevOrigins</a>: Use \`allowedDevOrigins\` to configure additional origins that can request the dev server.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/assetPrefix">assetPrefix</a>: Learn how to use the assetPrefix config option to configure your CDN.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/basePath">basePath</a>: Use \`basePath\` to deploy a Next.js application under a sub-path of a domain.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/bundlePagesRouterDependencies">bundlePagesRouterDependencies</a>: Enable automatic dependency bundling for Pages Router</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/compress">compress</a>: Next.js provides gzip compression to compress rendered content and static files, it only works with the server target. Learn more about it here.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/crossOrigin">crossOrigin</a>: Use the \`crossOrigin\` option to add a crossOrigin tag on the \`script\` tags generated by \`next/script\` and \`next/head\`.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/deploymentId">deploymentId</a>: Configure a deployment identifier used for version skew protection and cache busting.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/devIndicators">devIndicators</a>: Optimized pages include an indicator to let you know if it's being statically optimized. You can opt-out of it here.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/distDir">distDir</a>: Set a custom build directory to use instead of the default .next directory.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/enablePrerenderSourceMaps">enablePrerenderSourceMaps</a>: Enable source maps for errors during prerendering in next build.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/env">env</a>: Learn to add and access environment variables in your Next.js application at build time.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/exportPathMap">exportPathMap</a>: Customize the pages that will be exported as HTML files when using \`next export\`.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/generateBuildId">generateBuildId</a>: Configure the build id, which is used to identify the current build in which your application is being served.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/generateEtags">generateEtags</a>: Next.js will generate etags for every page by default. Learn more about how to disable etag generation here.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/headers">headers</a>: Add custom HTTP headers to your Next.js app.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/httpAgentOptions">httpAgentOptions</a>: Next.js will automatically use HTTP Keep-Alive by default. Learn more about how to disable HTTP Keep-Alive here.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/images">images</a>: Custom configuration for the next/image loader</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/logging">logging</a>: Configure logging behavior in the terminal when running Next.js in development mode.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/onDemandEntries">onDemandEntries</a>: Configure how Next.js will dispose and keep in memory pages created in development.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/optimizePackageImports">optimizePackageImports</a>: API Reference for optimizePackageImports Next.js Config Option</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/output">output</a>: Next.js automatically traces which files are needed by each page to allow for easy deployment of your application. Learn how it works here.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/pageExtensions">pageExtensions</a>: Extend the default page extensions used by Next.js when resolving pages in the Pages Router.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/poweredByHeader">poweredByHeader</a>: Next.js will add the \`x-powered-by\` header by default. Learn to opt-out of it here.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/productionBrowserSourceMaps">productionBrowserSourceMaps</a>: Enables browser source map generation during the production build.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/proxyClientMaxBodySize">experimental.proxyClientMaxBodySize</a>: Configure the maximum request body size when using proxy.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/reactStrictMode">reactStrictMode</a>: The complete Next.js runtime is now Strict Mode-compliant, learn how to opt-in</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/redirects">redirects</a>: Add redirects to your Next.js app.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/rewrites">rewrites</a>: Add rewrites to your Next.js app.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a>: Opt-out specific dependencies from the dependency bundling enabled by \`bundlePagesRouterDependencies\`.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/skipProxyUrlNormalize">skipProxyUrlNormalize</a>: Let Proxy see the original request instead of Next.js's normalized version. Formerly skipMiddlewareUrlNormalize.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/skipTrailingSlashRedirect">skipTrailingSlashRedirect</a>: Disable the automatic trailing slash redirects so you can handle trailing slashes yourself in Proxy.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/trailingSlash">trailingSlash</a>: Configure Next.js pages to resolve with or without a trailing slash.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/transpilePackages">transpilePackages</a>: Automatically transpile and bundle dependencies from local packages (like monorepos) or from external dependencies (\`node_modules\`).</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/turbopack">turbopack</a>: Configure Next.js with Turbopack-specific options</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/turbopackChunking">turbopackChunking</a>: Configure how Turbopack splits your client-side JavaScript into chunks in production.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/typescript">typescript</a>: Next.js reports TypeScript errors by default. Learn to opt-out of this behavior here.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/urlImports">urlImports</a>: Configure Next.js to allow importing modules from external URLs.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/useLightningcss">useLightningcss</a>: Enable experimental support for Lightning CSS.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/useTypeScriptCli">useTypeScriptCli</a>: Run the project-local TypeScript CLI for type checking during production builds.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/webVitalsAttribution">webVitalsAttribution</a>: Learn how to use the webVitalsAttribution option to pinpoint the source of Web Vitals issues.</li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/webpack">webpack</a>: Learn how to customize the webpack config used by Next.js</li>
</ul>
`
})
