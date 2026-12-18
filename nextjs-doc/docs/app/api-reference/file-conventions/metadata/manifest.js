registerDocument("/docs/app/api-reference/file-conventions/metadata/manifest", {
  ko: `<p><code>app</code> 디렉터리의 <a href="https://developer.mozilla.org/docs/Web/Manifest">Web Manifest Specification</a>과 일치하여 브라우저의 웹 애플리케이션에 대한 정보를 제공 할 <code>manifest.(json|webmanifest)</code> 파일을 추가하거나 생성하십시오.</p>
<h2 id="static-manifest-file">Static Manifest 파일</h2>
<pre data-lang='json title="app/manifest.json | app/manifest.webmanifest"'><code>{
  "name": "My Next.js Application",
  "short_name": "Next.js App",
  "description": "An application built with Next.js",
  "start_url": "/"
  // ...
}</code></pre>
<h2 id="generate-a-manifest-file">Manifest 파일을 생성</h2>
<p><code>manifest.js</code> 또는 <code>manifest.ts</code> 파일을 추가하여 <code>Manifest</code> 객체를 반환합니다. <a href="#/docs/app/api-reference/file-conventions/metadata/manifest#manifest-object">↗ Manifest object</a></p>
<blockquote>
<p>알고 좋은: <code>manifest.js</code>은 요청시 API 또는 동적 설정 옵션을 사용하는 경우 기본적으로 캐시 된 특수 경로 핸들러입니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/guides/caching-without-cache-components#dynamic">↗ dynamic config</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/manifest.ts"'><code>import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Next.js App',
    short_name: 'Next.js App',
    description: 'Next.js App',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff',
    theme_color: '#fff',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/manifest.js"'><code>export default function manifest() {
  return {
    name: 'Next.js App',
    short_name: 'Next.js App',
    description: 'Next.js App',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff',
    theme_color: '#fff',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}</code></pre>
<h3 id="manifest-object">Manifest 개체</h3>
<p>이 표는 새로운 웹 표준으로 업데이트 될 수 있는 다양한 옵션 목록을 포함합니다. 모든 현재 옵션에 대한 정보는 <a href="#/docs/app/api-reference/config/typescript#ide-plugin">TypeScript</a>를 사용하거나 <a href="https://developer.mozilla.org/docs/Web/Manifest">MDN</a> docs를 볼 경우, 코드 편집기의 <code>MetadataRoute.Manifest</code> 유형을 참조합니다.</p>
`,
  en: `<p>Add or generate a <code>manifest.(json|webmanifest)</code> file that matches the <a href="https://developer.mozilla.org/docs/Web/Manifest">Web Manifest Specification</a> in the <strong>root</strong> of <code>app</code> directory to provide information about your web application for the browser.</p>
<h2 id="static-manifest-file">Static Manifest file</h2>
<pre data-lang='json title="app/manifest.json | app/manifest.webmanifest"'><code>{
  "name": "My Next.js Application",
  "short_name": "Next.js App",
  "description": "An application built with Next.js",
  "start_url": "/"
  // ...
}</code></pre>
<h2 id="generate-a-manifest-file">Generate a Manifest file</h2>
<p>Add a <code>manifest.js</code> or <code>manifest.ts</code> file that returns a <a href="#/docs/app/api-reference/file-conventions/metadata/manifest#manifest-object"><code>Manifest</code> object</a>.</p>
<blockquote>
<p>Good to know: <code>manifest.js</code> is a special Route Handlers that is cached by default unless it uses a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> or <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic config</a> option.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/manifest.ts"'><code>import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Next.js App',
    short_name: 'Next.js App',
    description: 'Next.js App',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff',
    theme_color: '#fff',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/manifest.js"'><code>export default function manifest() {
  return {
    name: 'Next.js App',
    short_name: 'Next.js App',
    description: 'Next.js App',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff',
    theme_color: '#fff',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}</code></pre>
<h3 id="manifest-object">Manifest Object</h3>
<p>The manifest object contains an extensive list of options that may be updated due to new web standards. For information on all the current options, refer to the <code>MetadataRoute.Manifest</code> type in your code editor if using <a href="#/docs/app/api-reference/config/typescript#ide-plugin">TypeScript</a> or see the <a href="https://developer.mozilla.org/docs/Web/Manifest">MDN</a> docs.</p>
`
})
