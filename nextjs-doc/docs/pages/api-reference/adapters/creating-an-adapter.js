registerDocument("/docs/pages/api-reference/adapters/creating-an-adapter", {
  ko: `<p>어댑터는 <code>NextAdapter</code> 인터페이스를 구현하는 객체를 내보내는 모듈입니다.</p>
<p>공용영역은 <code>next</code> 포장에서 가져오기될 수 있습니다:</p>
<pre data-lang="typescript"><code>import type { NextAdapter } from 'next'</code></pre>
<p>인터페이스는 다음과 같이 정의됩니다:</p>
<pre data-lang="typescript"><code>type Route = {
  source?: string
  sourceRegex: string
  destination?: string
  headers?: Record&lt;string, string&gt;
  has?: RouteHas[]
  missing?: RouteHas[]
  status?: number
  priority?: boolean
}

export interface AdapterOutputs {
  pages: Array&lt;AdapterOutput['PAGES']&gt;
  middleware?: AdapterOutput['MIDDLEWARE']
  appPages: Array&lt;AdapterOutput['APP_PAGE']&gt;
  pagesApi: Array&lt;AdapterOutput['PAGES_API']&gt;
  appRoutes: Array&lt;AdapterOutput['APP_ROUTE']&gt;
  prerenders: Array&lt;AdapterOutput['PRERENDER']&gt;
  staticFiles: Array&lt;AdapterOutput['STATIC_FILE']&gt;
}

export interface NextAdapterCapabilities {
  supportsHtmlLimitedBotPrerenders?: boolean
  supportsPrerenderMethodBypass?: boolean
}

export interface NextAdapter {
  name: string
  getCapabilities?: (ctx: {
    config: NextConfigComplete
  }) =&gt; NextAdapterCapabilities
  modifyConfig?: (
    config: NextConfigComplete,
    ctx: {
      phase: PHASE_TYPE
      nextVersion: string
      projectDir: string
    }
  ) =&gt; Promise&lt;NextConfigComplete&gt; | NextConfigComplete
  onBuildComplete?: (ctx: {
    routing: {
      beforeMiddleware: Array&lt;Route&gt;
      middlewareMatchers: Array&lt;Route&gt;
      beforeFiles: Array&lt;Route&gt;
      afterFiles: Array&lt;Route&gt;
      dynamicRoutes: Array&lt;Route&gt;
      onMatch: Array&lt;Route&gt;
      fallback: Array&lt;Route&gt;
      shouldNormalizeNextData: boolean
      rsc: RoutesManifest['rsc']
    }
    outputs: AdapterOutputs
    projectDir: string
    repoRoot: string
    distDir: string
    config: NextConfigComplete
    nextVersion: string
    buildId: string
  }) =&gt; Promise&lt;void&gt; | void
}</code></pre>
<h2 id="basic-adapter-structure">Basic Adapter 구조</h2>
<p>최소 어댑터 예입니다.</p>
<pre data-lang='js title="my-adapter.js"'><code>/** @type {import('next').NextAdapter} */
const adapter = {
  name: 'my-custom-adapter',

  async modifyConfig(config, { phase }) {
    // Modify the Next.js config based on the build phase
    if (phase === 'phase-production-build') {
      return {
        ...config,
        // Add your modifications
      }
    }
    return config
  },

  async onBuildComplete({
    routing,
    outputs,
    projectDir,
    repoRoot,
    distDir,
    config,
    nextVersion,
    buildId,
  }) {
    // Process the build output
    console.log('Build completed with', outputs.pages.length, 'pages')
    console.log('Build ID:', buildId)
    console.log('Dynamic routes:', routing.dynamicRoutes.length)

    // Access emitted output entries
    for (const page of outputs.pages) {
      console.log('Page:', page.pathname, 'at', page.filePath)
    }

    for (const apiRoute of outputs.pagesApi) {
      console.log('API Route:', apiRoute.pathname, 'at', apiRoute.filePath)
    }

    for (const appPage of outputs.appPages) {
      console.log('App Page:', appPage.pathname, 'at', appPage.filePath)
    }

    for (const prerender of outputs.prerenders) {
      console.log('Prerendered:', prerender.pathname)
    }
  },
}

module.exports = adapter</code></pre>
`,
  en: `<p>An adapter is a module that exports an object implementing the <code>NextAdapter</code> interface.</p>
<p>The interface can be imported from the <code>next</code> package:</p>
<pre data-lang="typescript"><code>import type { NextAdapter } from 'next'</code></pre>
<p>The interface is defined as follows:</p>
<pre data-lang="typescript"><code>type Route = {
  source?: string
  sourceRegex: string
  destination?: string
  headers?: Record&lt;string, string&gt;
  has?: RouteHas[]
  missing?: RouteHas[]
  status?: number
  priority?: boolean
}

export interface AdapterOutputs {
  pages: Array&lt;AdapterOutput['PAGES']&gt;
  middleware?: AdapterOutput['MIDDLEWARE']
  appPages: Array&lt;AdapterOutput['APP_PAGE']&gt;
  pagesApi: Array&lt;AdapterOutput['PAGES_API']&gt;
  appRoutes: Array&lt;AdapterOutput['APP_ROUTE']&gt;
  prerenders: Array&lt;AdapterOutput['PRERENDER']&gt;
  staticFiles: Array&lt;AdapterOutput['STATIC_FILE']&gt;
}

export interface NextAdapterCapabilities {
  supportsHtmlLimitedBotPrerenders?: boolean
  supportsPrerenderMethodBypass?: boolean
}

export interface NextAdapter {
  name: string
  getCapabilities?: (ctx: {
    config: NextConfigComplete
  }) =&gt; NextAdapterCapabilities
  modifyConfig?: (
    config: NextConfigComplete,
    ctx: {
      phase: PHASE_TYPE
      nextVersion: string
      projectDir: string
    }
  ) =&gt; Promise&lt;NextConfigComplete&gt; | NextConfigComplete
  onBuildComplete?: (ctx: {
    routing: {
      beforeMiddleware: Array&lt;Route&gt;
      middlewareMatchers: Array&lt;Route&gt;
      beforeFiles: Array&lt;Route&gt;
      afterFiles: Array&lt;Route&gt;
      dynamicRoutes: Array&lt;Route&gt;
      onMatch: Array&lt;Route&gt;
      fallback: Array&lt;Route&gt;
      shouldNormalizeNextData: boolean
      rsc: RoutesManifest['rsc']
    }
    outputs: AdapterOutputs
    projectDir: string
    repoRoot: string
    distDir: string
    config: NextConfigComplete
    nextVersion: string
    buildId: string
  }) =&gt; Promise&lt;void&gt; | void
}</code></pre>
<h2 id="basic-adapter-structure">Basic Adapter Structure</h2>
<p>Here's a minimal adapter example:</p>
<pre data-lang='js title="my-adapter.js"'><code>/** @type {import('next').NextAdapter} */
const adapter = {
  name: 'my-custom-adapter',

  async modifyConfig(config, { phase }) {
    // Modify the Next.js config based on the build phase
    if (phase === 'phase-production-build') {
      return {
        ...config,
        // Add your modifications
      }
    }
    return config
  },

  async onBuildComplete({
    routing,
    outputs,
    projectDir,
    repoRoot,
    distDir,
    config,
    nextVersion,
    buildId,
  }) {
    // Process the build output
    console.log('Build completed with', outputs.pages.length, 'pages')
    console.log('Build ID:', buildId)
    console.log('Dynamic routes:', routing.dynamicRoutes.length)

    // Access emitted output entries
    for (const page of outputs.pages) {
      console.log('Page:', page.pathname, 'at', page.filePath)
    }

    for (const apiRoute of outputs.pagesApi) {
      console.log('API Route:', apiRoute.pathname, 'at', apiRoute.filePath)
    }

    for (const appPage of outputs.appPages) {
      console.log('App Page:', appPage.pathname, 'at', appPage.filePath)
    }

    for (const prerender of outputs.prerenders) {
      console.log('Prerendered:', prerender.pathname)
    }
  },
}

module.exports = adapter</code></pre>
`
})
