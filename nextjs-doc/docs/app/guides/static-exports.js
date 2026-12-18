registerDocument("/docs/app/guides/static-exports", {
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
<h2 id="supported-features">지원되는 특징</h2>
<p>Next.js의 핵심은 정적 내보내기을 지원하기 위해 설계되었습니다.</p>
<h3 id="server-components">서버 컴포넌트</h3>
<p><code>next build</code>을 실행하면 정적 내보내기을 생성 할 때 <code>app</code> 디렉터리 내부의 서버 컴포넌트가 기존 정적 현장 생성과 유사하게 빌드 중에 실행됩니다.</p>
<p>결과 컴포넌트는 초기 페이지로드의 정적 HTML로 렌더링되며, 경로 간의 클라이언트 탐색을위한 정적 페이로드가됩니다. 동적 서버 기능을 사용하지 않는 한, 정적 내보내기을 사용할 때 변경 사항이 필요하지 않습니다. <a href="#/docs/app/guides/static-exports#unsupported-features">↗ dynamic server functions</a></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  // This fetch will run on the server during \`next build\`
  const res = await fetch('https://api.example.com/...')
  const data = await res.json()

  return &lt;main&gt;...&lt;/main&gt;
}</code></pre>
<h3 id="client-components">클라이언트 컴포넌트</h3>
<p>클라이언트에서 데이터를 태칭하는 것을 수행하려면 <a href="https://github.com/vercel/swr">SWR</a>을 사용하여 요청을 메모에 설정할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/other/page.tsx"'><code>'use client'

import useSWR from 'swr'

const fetcher = (url: string) =&gt; fetch(url).then((r) =&gt; r.json())

export default function Page() {
  const { data, error } = useSWR(
    \`https://jsonplaceholder.typicode.com/posts/1\`,
    fetcher
  )
  if (error) return 'Failed to load'
  if (!data) return 'Loading...'

  return data.title
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/other/page.js"'><code>'use client'

import useSWR from 'swr'

const fetcher = (url) =&gt; fetch(url).then((r) =&gt; r.json())

export default function Page() {
  const { data, error } = useSWR(
    \`https://jsonplaceholder.typicode.com/posts/1\`,
    fetcher
  )
  if (error) return 'Failed to load'
  if (!data) return 'Loading...'

  return data.title
}</code></pre>
<p>경로 전환은 클라이언트 측이 발생하기 때문에,이 전통적인 SPA와 같은 행동. 예를 들어, 다음과 같은 인덱스 경로는 클라이언트의 다른 게시물로 이동할 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Index Page&lt;/h1&gt;
      &lt;hr /&gt;
      &lt;ul&gt;
        &lt;li&gt;
          &lt;Link href="/post/1"&gt;Post 1&lt;/Link&gt;
        &lt;/li&gt;
        &lt;li&gt;
          &lt;Link href="/post/2"&gt;Post 2&lt;/Link&gt;
        &lt;/li&gt;
      &lt;/ul&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Index Page&lt;/h1&gt;
      &lt;hr /&gt;
      &lt;ul&gt;
        &lt;li&gt;
          &lt;Link href="/post/1"&gt;Post 1&lt;/Link&gt;
        &lt;/li&gt;
        &lt;li&gt;
          &lt;Link href="/post/2"&gt;Post 2&lt;/Link&gt;
        &lt;/li&gt;
      &lt;/ul&gt;
    &lt;/&gt;
  )
}</code></pre>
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
<h3 id="route-handlers">라우트 핸들러</h3>
<p>Route Handlers는 <code>next build</code>를 실행할 때 정적 응답을 렌더링합니다. <code>GET</code> HTTP 동사만 지원됩니다. 이 는 캐시 또는 uncached 자료에서 정적 HTML, JSON, TXT 또는 다른 파일을 생성하는 데 사용할 수 있습니다. Route Handlers를 미리 보장하기 위해 정적 내보내기이 활성화되면, 정적 내보내기이 활성화되면, handler를 정적으로 표시해야 합니다. 예를 들어</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/data.json/route.ts"'><code>export const dynamic = 'force-static'

export async function GET() {
  return Response.json({ name: 'Lee' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/data.json/route.js"'><code>export const dynamic = 'force-static'

export async function GET() {
  return Response.json({ name: 'Lee' })
}</code></pre>
<p>위 파일 <code>app/data.json/route.ts</code>는 <code>next build</code> 중 정적 파일로 렌더링되며 <code>data.json</code>를 <code>{ name: 'Lee' }</code>로 생성합니다.</p>
<p>수신 요청에서 동적 값을 읽을 필요가 있다면, 정적 내보내기을 사용할 수 없습니다.</p>
<h3 id="browser-apis">Browser APIs</h3>
<p>클라이언트 컴포넌트는 <code>next build</code> 중 HTML에 우선 순위가 있습니다. <code>window</code>, <code>localStorage</code> 및 <code>navigator</code> 같은 웹 API가 서버에서 사용할 수 없기 때문에 브라우저에서 실행할 때만 이러한 API에 안전하게 액세스해야 합니다. 예를 들어: <a href="https://developer.mozilla.org/docs/Web/API">↗ Web APIs</a></p>
<pre data-lang="jsx"><code>'use client';

import { useEffect } from 'react';

export default function ClientComponent() {
  useEffect(() =&gt; {
    // You now have access to \`window\`
    console.log(window.innerHeight);
  }, [])

  return ...;
}</code></pre>
<h2 id="unsupported-features">지원되는 특징</h2>
<p>Node.js 서버 또는 동적 논리가 필요한 기능은 빌드 프로세스 중에 컴파일할 수 없는 기능이며, 지원되지 않습니다.</p>
<ul>
<li><code>dynamicParams: true</code>과의 동적인 경로 <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ 동적 라우트</a></li>
<li><code>generateStaticParams()</code>없이 동적인 경로 <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ 동적 라우트</a></li>
<li>요청에 의존하는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a></li>
<li><a href="#/docs/app/api-reference/functions/cookies">Cookies</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/rewrites">Rewrites</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/redirects">Redirects</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/headers">헤더</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a></li>
<li><a href="#/docs/app/guides/incremental-static-regeneration">Incremental Static Regeneration</a></li>
<li>기본 <code>loader</code>과의 <a href="#/docs/app/api-reference/components/image">이미지 최적화</a></li>
<li><a href="#/docs/app/guides/draft-mode">Draft 모드</a></li>
<li><a href="#/docs/app/getting-started/mutating-data">Server Actions</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/intercepting-routes">경로 가로채기</a></li>
</ul>
<p><code>next dev</code>이 기능의 모든 기능을 사용하려면 <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic</a> 옵션 설정과 비슷한 <code>error</code>에서 루트 레이아웃에서 <code>error</code>로 표시됩니다.</p>
<pre data-lang="jsx"><code>export const dynamic = 'error'</code></pre>
<h3 id="with-cache-components">캐시 컴포넌트와</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a> 및 부분 프리피칭은 정적 내보내기과 아직 지원되지 않습니다. <code>output: 'export'</code>을 사용할 때 <code>cacheComponents</code> 및 <code>partialPrefetching</code>를 사용하지 마십시오. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ Partial Prefetching</a></p>
<p>정적 내보내기은 요청 시간에 Next.js 서버가 없습니다. 그래서 모든 서버 렌더링 된 콘텐츠는 빌드 중에 생성되어야합니다.</p>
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
<h2 id="supported-features">Supported Features</h2>
<p>The core of Next.js has been designed to support static exports.</p>
<h3 id="server-components">Server Components</h3>
<p>When you run <code>next build</code> to generate a static export, Server Components consumed inside the <code>app</code> directory will run during the build, similar to traditional static-site generation.</p>
<p>The resulting component will be rendered into static HTML for the initial page load and a static payload for client navigation between routes. No changes are required for your Server Components when using the static export, unless they consume <a href="#/docs/app/guides/static-exports#unsupported-features">dynamic server functions</a>.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  // This fetch will run on the server during \`next build\`
  const res = await fetch('https://api.example.com/...')
  const data = await res.json()

  return &lt;main&gt;...&lt;/main&gt;
}</code></pre>
<h3 id="client-components">Client Components</h3>
<p>If you want to perform data fetching on the client, you can use a Client Component with <a href="https://github.com/vercel/swr">SWR</a> to memoize requests.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/other/page.tsx"'><code>'use client'

import useSWR from 'swr'

const fetcher = (url: string) =&gt; fetch(url).then((r) =&gt; r.json())

export default function Page() {
  const { data, error } = useSWR(
    \`https://jsonplaceholder.typicode.com/posts/1\`,
    fetcher
  )
  if (error) return 'Failed to load'
  if (!data) return 'Loading...'

  return data.title
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/other/page.js"'><code>'use client'

import useSWR from 'swr'

const fetcher = (url) =&gt; fetch(url).then((r) =&gt; r.json())

export default function Page() {
  const { data, error } = useSWR(
    \`https://jsonplaceholder.typicode.com/posts/1\`,
    fetcher
  )
  if (error) return 'Failed to load'
  if (!data) return 'Loading...'

  return data.title
}</code></pre>
<p>Since route transitions happen client-side, this behaves like a traditional SPA. For example, the following index route allows you to navigate to different posts on the client:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Index Page&lt;/h1&gt;
      &lt;hr /&gt;
      &lt;ul&gt;
        &lt;li&gt;
          &lt;Link href="/post/1"&gt;Post 1&lt;/Link&gt;
        &lt;/li&gt;
        &lt;li&gt;
          &lt;Link href="/post/2"&gt;Post 2&lt;/Link&gt;
        &lt;/li&gt;
      &lt;/ul&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Index Page&lt;/h1&gt;
      &lt;hr /&gt;
      &lt;ul&gt;
        &lt;li&gt;
          &lt;Link href="/post/1"&gt;Post 1&lt;/Link&gt;
        &lt;/li&gt;
        &lt;li&gt;
          &lt;Link href="/post/2"&gt;Post 2&lt;/Link&gt;
        &lt;/li&gt;
      &lt;/ul&gt;
    &lt;/&gt;
  )
}</code></pre>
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
<h3 id="route-handlers">Route Handlers</h3>
<p>Route Handlers will render a static response when running <code>next build</code>. Only the <code>GET</code> HTTP verb is supported. This can be used to generate static HTML, JSON, TXT, or other files from cached or uncached data. To ensure Route Handlers are prerendered, you must explicitly mark the handler as static by adding <code>export const dynamic = 'force-static'</code> when a static export is enabled. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/data.json/route.ts"'><code>export const dynamic = 'force-static'

export async function GET() {
  return Response.json({ name: 'Lee' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/data.json/route.js"'><code>export const dynamic = 'force-static'

export async function GET() {
  return Response.json({ name: 'Lee' })
}</code></pre>
<p>The above file <code>app/data.json/route.ts</code> will render to a static file during <code>next build</code>, producing <code>data.json</code> containing <code>{ name: 'Lee' }</code>.</p>
<p>If you need to read dynamic values from the incoming request, you cannot use a static export.</p>
<h3 id="browser-apis">Browser APIs</h3>
<p>Client Components are prerendered to HTML during <code>next build</code>. Because <a href="https://developer.mozilla.org/docs/Web/API">Web APIs</a> like <code>window</code>, <code>localStorage</code>, and <code>navigator</code> are not available on the server, you need to safely access these APIs only when running in the browser. For example:</p>
<pre data-lang="jsx"><code>'use client';

import { useEffect } from 'react';

export default function ClientComponent() {
  useEffect(() =&gt; {
    // You now have access to \`window\`
    console.log(window.innerHeight);
  }, [])

  return ...;
}</code></pre>
<h2 id="unsupported-features">Unsupported Features</h2>
<p>Features that require a Node.js server, or dynamic logic that cannot be computed during the build process, are <strong>not</strong> supported:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Routes</a> with <code>dynamicParams: true</code></li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Routes</a> without <code>generateStaticParams()</code></li>
<li><a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> that rely on Request</li>
<li><a href="#/docs/app/api-reference/functions/cookies">Cookies</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/rewrites">Rewrites</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/redirects">Redirects</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/headers">Headers</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a></li>
<li><a href="#/docs/app/guides/incremental-static-regeneration">Incremental Static Regeneration</a></li>
<li><a href="#/docs/app/api-reference/components/image">Image Optimization</a> with the default <code>loader</code></li>
<li><a href="#/docs/app/guides/draft-mode">Draft Mode</a></li>
<li><a href="#/docs/app/getting-started/mutating-data">Server Actions</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/intercepting-routes">Intercepting Routes</a></li>
</ul>
<p>Attempting to use any of these features with <code>next dev</code> will result in an error, similar to setting the <a href="#/docs/app/guides/caching-without-cache-components#dynamic"><code>dynamic</code></a> option to <code>error</code> in the root layout.</p>
<pre data-lang="jsx"><code>export const dynamic = 'error'</code></pre>
<h3 id="with-cache-components">With Cache Components</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> are not yet supported with static exports. Disable <code>cacheComponents</code> and <code>partialPrefetching</code> when using <code>output: 'export'</code>.</p>
<p>A static export has no Next.js server at request time, so all server-rendered content must be generated during the build.</p>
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
