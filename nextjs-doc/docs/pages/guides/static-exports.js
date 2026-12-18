registerDocument("/docs/pages/guides/static-exports", {
  ko: `<p>Next.js는 정적 사이트 또는 단일 페이지 애플리케이션 (SPA)로 시작을 가능하게하며, 나중에 서버가 필요한 기능을 사용하기 위해 업그레이드 할 수 있습니다.</p>
<p><code>next build</code>을 실행할 때, Next.js는 경로 당 HTML 파일을 생성합니다. 엄격한 SPA를 개별 HTML 파일로 끊기면 Next.js는 클라이언트 측에 불필요한 JavaScript 코드를 적재하고 번들 크기를 줄이고 빠른 페이지 부하를 가능하게 할 수 있습니다.</p>
<p>Next.js는 이 정적 내보내기을 지원하므로 HTML/CSS/JS 정적 자산을 제공 할 수 있는 웹 서버에서 배포 및 호스팅 할 수 있습니다.</p>
<h2 id="configuration">설정</h2>
<p>정적 내보내기을 가능하게하려면 <code>next.config.js</code> 내부 출력 모드를 변경하십시오.</p>
<pre data-lang='js highlight={5} title="next.config.js"'><code>/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: 'export',

  // Optional: Change links \`/me\` -&gt; \`/me/\` and emit \`/me.html\` -&gt; \`/me/index.html\`
  // trailingSlash: true,

  // Optional: Prevent automatic \`/me\` -&gt; \`/me/\`, instead preserve \`href\`
  // skipTrailingSlashRedirect: true,

  // Optional: Change the output directory \`out\` -&gt; \`dist\`
  // distDir: 'dist',
}

module.exports = nextConfig</code></pre>
<p><code>next build</code>을 실행한 후, Next.js는 애플리케이션의 HTML/CSS/JS 자산을 가진 <code>out</code> 폴더를 만들 것입니다.</p>
<p><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a> 및 <a href="#/docs/pages/building-your-application/data-fetching/get-static-paths">getStaticPaths</a>를 활용하여 <code>pages</code> 디렉터리의 각 페이지에 HTML 파일을 생성 할 수 있습니다 (또는 동적 경로에 더 많은). <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic routes</a></p>
<h2 id="supported-features">지원되는 특징</h2>
<p>코어의 대다수 Next.js는 정적 사이트를 구축하는 데 필요한 기능들을 다음과 같이 지원한다.</p>
<ul>
<li><code>getStaticPaths</code>을 사용할 때 동적 경로 <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ getStaticPaths를 사용할 때 동적 경로</a></li>
<li><code>next/link</code>로 Prefetching</li>
<li>Preloading JavaScript</li>
<li><a href="#/docs/pages/guides/lazy-loading">Dynamic Imports</a></li>
<li>모든 스타일링 옵션 (예: CSS 모듈, styled-jsx)</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/client-side">클라이언트에서 데이터 가져오기</a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-paths"><code>getStaticPaths</code></a></li>
</ul>
<h3 id="image-optimization">이미지 최적화</h3>
<p><code>next/image</code>을 통한 <a href="#/docs/app/api-reference/components/image">이미지 최적화</a>는 <code>next.config.js</code>의 사용자 정의 이미지 로더를 정의하여 정적 내보내기과 함께 사용할 수 있습니다. 예를 들어 Cloudinary와 같은 서비스를 최적화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    loader: 'custom',
    loaderFile: './my-loader.ts',
  },
}

module.exports = nextConfig</code></pre>
<p>이 사용자 정의 로더는 원격 소스에서 이미지를 읽는 방법을 정의합니다. 예를 들어, 다음 로더는 Cloudinary의 URL을 구성합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="my-loader.ts"'><code>export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string
  width: number
  quality?: number
}) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`]
  return \`https://res.cloudinary.com/demo/image/upload/\${params.join(
    ','
  )}\${src}\`
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="my-loader.js"'><code>export default function cloudinaryLoader({ src, width, quality }) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`]
  return \`https://res.cloudinary.com/demo/image/upload/\${params.join(
    ','
  )}\${src}\`
}</code></pre>
<p>애플리케이션에서 <code>next/image</code>을 사용할 수 있으며 Cloudinary의 이미지에 상대적인 경로 정의 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image alt="turtles" src="/turtles.jpg" width={300} height={300} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image alt="turtles" src="/turtles.jpg" width={300} height={300} /&gt;
}</code></pre>
<h2 id="unsupported-features">지원되는 특징</h2>
<p>Node.js 서버 또는 동적 논리가 필요한 기능은 빌드 프로세스 중에 컴파일할 수 없는 기능이며, 지원되지 않습니다.</p>
<ul>
<li><a href="#/docs/pages/guides/internationalization">국제화 된 여정</a></li>
<li><a href="#/docs/pages/building-your-application/routing/api-routes">API 라우트</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/rewrites">Rewrites</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/redirects">Redirects</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/headers">헤더</a></li>
<li><a href="#/docs/pages/api-reference/file-conventions/proxy">프록시</a></li>
<li><a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a></li>
<li>기본 <code>loader</code>과의 <a href="#/docs/pages/api-reference/components/image">이미지 최적화</a></li>
<li><a href="#/docs/pages/guides/draft-mode">Draft 모드</a></li>
<li><a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">getStaticPaths 와 fallback: true</a></li>
<li><a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking">getStaticPaths 와 fallback: '블록'</a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a></li>
</ul>
<h2 id="deploying">배포</h2>
<p>정적 내보내기을 통해 Next.js는 HTML/CSS/JS 정적 자산을 제공 할 수 있는 웹 서버에서 배포 및 호스팅 할 수 있습니다.</p>
<p><code>next build</code>을 실행할 때, Next.js는 <code>out</code> 폴더에 정적 내보내기을 생성합니다. 예를 들어, 다음 경로가 있는지를 알려줍니다.</p>
<ul>
<li><code>/</code></li>
<li><code>/blog/[id]</code></li>
</ul>
<p><code>next build</code>을 실행한 후, Next.js는 다음 파일을 생성합니다.</p>
<ul>
<li><code>/out/index.html</code></li>
<li><code>/out/404.html</code></li>
<li><code>/out/blog/post-1.html</code></li>
<li><code>/out/blog/post-2.html</code></li>
</ul>
<p>Nginx와 같은 정적 호스트를 사용하는 경우, 수신 요청에서 올바른 파일로 다시 작성할 수 있습니다.</p>
<pre data-lang='nginx title="nginx.conf"'><code>server {
  listen 80;
  server_name acme.com;

  root /var/www/out;

  location / {
      try_files $uri $uri.html $uri/ =404;
  }

  # This is necessary when \`trailingSlash: false\`.
  # You can omit this when \`trailingSlash: true\`.
  location /blog/ {
      rewrite ^/blog/(.*)$ /blog/$1.html break;
  }

  error_page 404 /404.html;
  location = /404.html {
      internal;
  }
}</code></pre>
<p>GitHub Pages에 배포하려면 새 프로젝트를 만들거나 기존 프로젝트를 구성하는 참조를 위해 <a href="https://github.com/nextjs/deploy-github-pages">템플릿</a>을 사용합니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.0.0</code></td>
<td><code>next export</code>은 <code>"output": "export"</code>의 호의에서 제거되었습니다.</td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td>App Router(Stable)는 React Server 컴포넌트 및 Route Handlers를 사용하여 향상된 정적 내보내기 지원을 추가합니다.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>next export</code>는 <code>"output": "export"</code>로 분해되고 대체됩니다.</td>
</tr>
</tbody></table>
`,
  en: `<p>Next.js enables starting as a static site or Single-Page Application (SPA), then later optionally upgrading to use features that require a server.</p>
<p>When running <code>next build</code>, Next.js generates an HTML file per route. By breaking a strict SPA into individual HTML files, Next.js can avoid loading unnecessary JavaScript code on the client-side, reducing the bundle size and enabling faster page loads.</p>
<p>Since Next.js supports this static export, it can be deployed and hosted on any web server that can serve HTML/CSS/JS static assets.</p>
<h2 id="configuration">Configuration</h2>
<p>To enable a static export, change the output mode inside <code>next.config.js</code>:</p>
<pre data-lang='js highlight={5} title="next.config.js"'><code>/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: 'export',

  // Optional: Change links \`/me\` -&gt; \`/me/\` and emit \`/me.html\` -&gt; \`/me/index.html\`
  // trailingSlash: true,

  // Optional: Prevent automatic \`/me\` -&gt; \`/me/\`, instead preserve \`href\`
  // skipTrailingSlashRedirect: true,

  // Optional: Change the output directory \`out\` -&gt; \`dist\`
  // distDir: 'dist',
}

module.exports = nextConfig</code></pre>
<p>After running <code>next build</code>, Next.js will create an <code>out</code> folder with the HTML/CSS/JS assets for your application.</p>
<p>You can utilize <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a> and <a href="#/docs/pages/building-your-application/data-fetching/get-static-paths"><code>getStaticPaths</code></a> to generate an HTML file for each page in your <code>pages</code> directory (or more for <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic routes</a>).</p>
<h2 id="supported-features">Supported Features</h2>
<p>The majority of core Next.js features needed to build a static site are supported, including:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Routes when using <code>getStaticPaths</code></a></li>
<li>Prefetching with <code>next/link</code></li>
<li>Preloading JavaScript</li>
<li><a href="#/docs/pages/guides/lazy-loading">Dynamic Imports</a></li>
<li>Any styling options (e.g. CSS Modules, styled-jsx)</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/client-side">Client-side data fetching</a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-paths"><code>getStaticPaths</code></a></li>
</ul>
<h3 id="image-optimization">Image Optimization</h3>
<p><a href="#/docs/app/api-reference/components/image">Image Optimization</a> through <code>next/image</code> can be used with a static export by defining a custom image loader in <code>next.config.js</code>. For example, you can optimize images with a service like Cloudinary:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    loader: 'custom',
    loaderFile: './my-loader.ts',
  },
}

module.exports = nextConfig</code></pre>
<p>This custom loader will define how to fetch images from a remote source. For example, the following loader will construct the URL for Cloudinary:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="my-loader.ts"'><code>export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string
  width: number
  quality?: number
}) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`]
  return \`https://res.cloudinary.com/demo/image/upload/\${params.join(
    ','
  )}\${src}\`
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="my-loader.js"'><code>export default function cloudinaryLoader({ src, width, quality }) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`]
  return \`https://res.cloudinary.com/demo/image/upload/\${params.join(
    ','
  )}\${src}\`
}</code></pre>
<p>You can then use <code>next/image</code> in your application, defining relative paths to the image in Cloudinary:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image alt="turtles" src="/turtles.jpg" width={300} height={300} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image alt="turtles" src="/turtles.jpg" width={300} height={300} /&gt;
}</code></pre>
<h2 id="unsupported-features">Unsupported Features</h2>
<p>Features that require a Node.js server, or dynamic logic that cannot be computed during the build process, are <strong>not</strong> supported:</p>
<ul>
<li><a href="#/docs/pages/guides/internationalization">Internationalized Routing</a></li>
<li><a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/rewrites">Rewrites</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/redirects">Redirects</a></li>
<li><a href="#/docs/pages/api-reference/config/next-config-js/headers">Headers</a></li>
<li><a href="#/docs/pages/api-reference/file-conventions/proxy">Proxy</a></li>
<li><a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a></li>
<li><a href="#/docs/pages/api-reference/components/image">Image Optimization</a> with the default <code>loader</code></li>
<li><a href="#/docs/pages/guides/draft-mode">Draft Mode</a></li>
<li><a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true"><code>getStaticPaths</code> with <code>fallback: true</code></a></li>
<li><a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking"><code>getStaticPaths</code> with <code>fallback: 'blocking'</code></a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a></li>
</ul>
<h2 id="deploying">Deploying</h2>
<p>With a static export, Next.js can be deployed and hosted on any web server that can serve HTML/CSS/JS static assets.</p>
<p>When running <code>next build</code>, Next.js generates the static export into the <code>out</code> folder. For example, let's say you have the following routes:</p>
<ul>
<li><code>/</code></li>
<li><code>/blog/[id]</code></li>
</ul>
<p>After running <code>next build</code>, Next.js will generate the following files:</p>
<ul>
<li><code>/out/index.html</code></li>
<li><code>/out/404.html</code></li>
<li><code>/out/blog/post-1.html</code></li>
<li><code>/out/blog/post-2.html</code></li>
</ul>
<p>If you are using a static host like Nginx, you can configure rewrites from incoming requests to the correct files:</p>
<pre data-lang='nginx title="nginx.conf"'><code>server {
  listen 80;
  server_name acme.com;

  root /var/www/out;

  location / {
      try_files $uri $uri.html $uri/ =404;
  }

  # This is necessary when \`trailingSlash: false\`.
  # You can omit this when \`trailingSlash: true\`.
  location /blog/ {
      rewrite ^/blog/(.*)$ /blog/$1.html break;
  }

  error_page 404 /404.html;
  location = /404.html {
      internal;
  }
}</code></pre>
<p>To deploy to GitHub Pages, use our <a href="https://github.com/nextjs/deploy-github-pages">template</a> to create a new project or as a reference for configuring an existing project.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.0.0</code></td>
<td><code>next export</code> has been removed in favor of <code>"output": "export"</code></td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td>App Router (Stable) adds enhanced static export support, including using React Server Components and Route Handlers.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>next export</code> is deprecated and replaced with <code>"output": "export"</code></td>
</tr>
</tbody></table>
`
})
