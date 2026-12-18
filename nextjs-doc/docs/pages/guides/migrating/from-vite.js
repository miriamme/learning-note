registerDocument("/docs/pages/guides/migrating/from-vite", {
  ko: `<p>이 가이드는 차세대 Vite 애플리케이션을 Next.js로 마이그레이션할 수 있습니다.</p>
<h2 id="why-switch">왜 스위치?</h2>
<p>Vite에서 Next.js로 전환 할 수 있는 몇 가지 이유가 있습니다.</p>
<h3 id="slow-initial-page-loading-time">느린 초기 페이지 로딩 시간</h3>
<p>React의 기본 Vite 플러그인과 애플리케이션을 구축한 경우, 애플리케이션은 순으로 클라이언트 측 애플리케이션입니다. 클라이언트 측은 단 하나 페이지 신청 (SPAs)로, 수시로 경험 느린 처음 페이지 로딩 시간 알려집니다. 이 두 가지 이유로 인해 발생합니다. <a href="https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react">↗ default Vite plugin for React</a></p>
<ol>
<li>브라우저는 React 코드와 전체 애플리케이션 번들을 기다리며 코드를 다운로드하기 전에 실행해야 하며 일부 데이터를 로드할 수 있는 요청을 보낼 수 있습니다.</li>
<li>애플리케이션 코드는 모든 새로운 기능과 추가 의존성으로 성장합니다.</li>
</ol>
<h3 id="no-automatic-code-splitting">자동 코드 분할</h3>
<p>느린 로딩 시간이 이전의 문제는 코드 분할으로 다소 관리 될 수 있습니다. 그러나, 당신은 수동으로 분할 코드를 수행하려고하면, 당신은 종종 성능이 악화됩니다. 그것은 쉽게 inadvertently 소개 네트워크 폭포는 코드를 분할 수동으로. Next.js는 라우터에 내장 된 자동 코드 분할을 제공합니다.</p>
<h3 id="network-waterfalls">네트워크 폭포</h3>
<p>애플리케이션이 데이터를 태치할 수 있는 순차적 클라이언트 서버 요청을 만들 때 빈번한 성능의 일반적인 원인. SPA에서 데이터 fetching에 대한 일반적인 패턴은 처음에는 placeholder를 렌더링하고 컴포넌트이 장착 된 후 데이터를 fetch합니다. 불행히도, 이 의미는 부모 컴포넌트가 자신의 데이터를로드 할 때까지 fetching 시작 할 수없는 children 컴포넌트.</p>
<p>클라이언트의 데이터를 fetching하는 것은 Next.js와 함께 지원되지만 클라이언트 서버 폭포를 제거 할 수 있는 서버로 데이터를 전송하는 옵션을 제공합니다.</p>
<h3 id="fast-and-intentional-loading-states">빠른 및 의도적 로드 상태</h3>
<p>React Suspense를 통해 스트리밍을 위한 내장 지원으로, 네트워크 폭포를 도입하지 않고 먼저 로드하고 싶은 UI의 일부가 더 의도적으로 될 수 있습니다. <a href="#/docs/app/getting-started/linking-and-navigating#streaming">↗ streaming through React Suspense</a></p>
<p>이 페이지를 구축 할 수 있습니다. 즉, 레이아웃을로드하고 삭제합니다. <a href="https://vercel.com/blog/how-core-web-vitals-affect-seo">↗ layout shifts</a></p>
<h3 id="choose-the-data-fetching-strategy">데이터 fetching 전략을 선택하십시오.</h3>
<p>다음을 위해서는 다음을 따르십시오.js는 페이지와 컴포넌트에 데이터를 fetching 전략을 선택할 수 있습니다. 서버의 요청 시간에 빌드 시간, 또는 클라이언트에서 fetch로 결정할 수 있습니다. 예를 들어 CMS에서 데이터를 가져와 빌드 시간에 블로그 게시물을 렌더링 할 수 있습니다. 즉, CDN에서 효율적으로 캐시 할 수 있습니다.</p>
<h3 id="proxy">프록시</h3>
<p>Next.js 프록시는 요청이 완료되기 전에 서버에서 코드를 실행할 수 있습니다. 사용자가 로그인 페이지로 리디렉션하여 정통 전용 페이지를 방문할 때 불연성 콘텐츠의 플래시를 방지하는 것이 특히 유용합니다. 프록시는 실험과 국제화에도 유용합니다. <a href="#/docs/app/api-reference/file-conventions/proxy">↗ Next.js Proxy</a> <a href="#/docs/app/guides/internationalization">↗ internationalization</a></p>
<h3 id="built-in-optimizations">내장 최적화</h3>
<p><a href="#/docs/app/api-reference/components/image">이미지</a>, 글꼴 및 제 3 자 스크립트는 종종 애플리케이션의 성능에 큰 영향을 갖는다. Next.js는 당신을 위해 그들을 자동으로 최적화 내장 컴포넌트와 함께 제공됩니다. <a href="#/docs/app/api-reference/components/font">↗ fonts</a> <a href="#/docs/app/guides/scripts">↗ third-party scripts</a></p>
<h2 id="migration-steps">마이그레이션 단계</h2>
<p>이 마이그레이션을 가진 우리의 목표는 가능한 한 빨리 작업 Next.js 애플리케이션을 얻을 것이다, 그래서 당신은 다음을 채택할 수 있습니다. JS 기능 증가. 시작하려면 기존 라우터를 마이그레이션하지 않고도 순수 클라이언트 측 애플리케이션 (SPA)로 유지됩니다. 이 돕는 마이그레이션 과정에서 발생하는 문제의 가능성을 최소화하고 합병을 감소시킵니다.</p>
<h3 id="step-1-install-the-nextjs-dependency">단계 1: Next.js 의존성 설치</h3>
<p>당신이해야 할 첫 번째 것은 신뢰할 수 있는 <code>next</code>을 설치하는 것입니다 :</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest</code></pre>
<h3 id="step-2-create-the-nextjs-configuration-file">단계 2: Next.js 구성 파일을 만듭니다</h3>
<p>프로젝트의 루트에서 <code>next.config.mjs</code>을 만듭니다. 이 파일은 Next.js 설정 옵션을 보유합니다. <a href="#/docs/app/api-reference/config/next-config-js">↗ Next.js configuration options</a></p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Outputs a Single-Page Application (SPA).
  distDir: './dist', // Changes the build output directory to \`./dist/\`.
}

export default nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next<code>.js</code> 설정 파일에 대한 <code>.js</code> 또는 <code>.mjs</code> 중 하나를 사용할 수 있습니다.</p>
</blockquote>
<h3 id="step-3-update-typescript-configuration">3 단계 : TypeScript 구성 업데이트</h3>
<p>TypeScript를 사용한다면, 다음의 변경 사항으로 <code>tsconfig.json</code> 파일을 업데이트해야 하며, 다음의 변경 사항이 다음의 변경 사항과 호환됩니다. TypeScript를 사용하지 않으면 이 단계를 건너뛰실 수 있습니다.</p>
<ol>
<li><code>tsconfig.node.json</code>에 프로젝트 참조 제거 <a href="https://www.typescriptlang.org/tsconfig#references">↗ project reference</a></li>
<li><code>./dist/types/**/*.ts</code> 및 <code>./next-env.d.ts</code>를 <code>include</code> 배열에 추가하십시오. <a href="https://www.typescriptlang.org/tsconfig#include">↗ include array</a></li>
<li><code>./node_modules</code>을 <code>exclude</code> 배열에 추가 <a href="https://www.typescriptlang.org/tsconfig#exclude">↗ exclude array</a></li>
<li><code>{ "name": "next" }</code>을 <code>plugins</code> 배열에 <code>compilerOptions</code> 추가하십시오: <code>"plugins": [{ "name": "next" }]</code> <a href="https://www.typescriptlang.org/tsconfig#plugins">↗ plugins array in compilerOptions</a></li>
<li><a href="https://www.typescriptlang.org/tsconfig#esModuleInterop">esModuleInterop</a>을 <code>true</code>로 설정: <code>"esModuleInterop": true</code></li>
<li><a href="https://www.typescriptlang.org/tsconfig#jsx">jsx</a>을 <code>react-jsx</code>로 설정: <code>"jsx": "react-jsx"</code></li>
<li><a href="https://www.typescriptlang.org/tsconfig#allowJs">allowJs</a>을 <code>true</code>로 설정: <code>"allowJs": true</code></li>
<li><a href="https://www.typescriptlang.org/tsconfig#forceConsistentCasingInFileNames">forceConsistentCasingInFileNames</a>을 <code>true</code>로 설정: <code>"forceConsistentCasingInFileNames": true</code></li>
<li><a href="https://www.typescriptlang.org/tsconfig#incremental">incremental</a>을 <code>true</code>로 설정: <code>"incremental": true</code></li>
</ol>
<p>다음은 그 변경 사항이있는 <code>tsconfig.json</code> 작업의 예입니다.</p>
<pre data-lang='json title="tsconfig.json"'><code>{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "allowJs": true,
    "forceConsistentCasingInFileNames": true,
    "incremental": true,
    "plugins": [{ "name": "next" }]
  },
  "include": ["./src", "./dist/types/**/*.ts", "./next-env.d.ts"],
  "exclude": ["./node_modules"]
}</code></pre>
<p><a href="#/docs/app/api-reference/config/typescript#ide-plugin">Next.js docs</a>에서 TypeScript를 구성하는 방법에 대한 자세한 정보를 찾을 수 있습니다.</p>
<h3 id="step-4-create-the-root-layout">4 단계 : 루트 레이아웃 만들기</h3>
<p>A Next.js <a href="#/docs/app">App Router</a> 애플리케이션은 애플리케이션의 모든 페이지를 감싸는 <a href="#/docs/app/getting-started/server-and-client-components">React Server Component</a>인 루트 레이아웃 파일이 포함되어야 합니다. 이 파일은 <code>app</code> 디렉터리의 최상위 수준에서 정의됩니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<p>Vite 애플리케이션의 루트 레이아웃 파일과 가장 가까운 것은 <code>index.html</code> 파일이며 <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> 및 <code>&lt;body&gt;</code> 태그가 포함되어 있습니다. <a href="https://vitejs.dev/guide/#index-html-and-project-root">↗ index.html file</a></p>
<p>이 단계에서 <code>index.html</code> 파일을 루트 레이아웃 파일로 변환 할 수 있습니다.</p>
<ol>
<li><code>src</code> 폴더에 새로운 <code>app</code> 디렉터리를 만듭니다.</li>
<li><code>app</code> 디렉터리 내부의 새로운 <code>layout.tsx</code> 파일을 만듭니다.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return '...'
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>.js</code>, <code>.jsx</code> 또는 <code>.tsx</code> 확장은 레이아웃 파일에 사용할 수 있습니다.</p>
</blockquote>
<ol start="3">
<li><code>index.html</code> 파일을 이전에 생성한 <code>&lt;RootLayout&gt;</code> 컴포넌트로 복사하여 <code>body.div#root</code> 및 <code>body.script</code> 태그를 <code>&lt;div id="root"&gt;{children}&lt;/div&gt;</code>로 교체하십시오.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;meta charSet="UTF-8" /&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1.0" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;meta charSet="UTF-8" /&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1.0" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ol start="4">
<li>Next.js는 이미 기본적으로 메타 charset 및 메타 뷰포트 태그가 포함되어 있으므로 <code>&lt;head&gt;</code>에서 안전하게 제거 할 수 있습니다. <a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta#charset">↗ meta charset</a> <a href="https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag">↗ meta viewport</a></li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ol start="5">
<li><code>favicon.ico</code>, <code>icon.png</code>, <code>robots.txt</code>와 같은 모든 메타데이터 파일이 <code>&lt;head&gt;</code> 태그에 자동으로 추가되어 <code>app</code> 디렉터리의 최상위에 배치됩니다. <code>app</code> 디렉터리에 모든 지원 파일을 이동 한 후 안전하게 <code>&lt;link&gt;</code> 태그를 삭제할 수 있습니다. <a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">↗ metadata files</a> <a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">↗ all supported files</a></li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ol start="6">
<li>마지막으로, Next.js는 <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>를 사용하여 마지막 <code>&lt;head&gt;</code> 태그를 관리 할 수 있습니다. 내보내기 <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-object">metadata 객체</a>로 최종 <code>metadata</code> 정보를 이동하십시오.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My App',
  description: 'My App is a...',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'My App',
  description: 'My App is a...',
}

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>위의 변경으로, 다음을 사용하여 <code>index.html</code>의 모든 것을 선언하여 마이그레이션했습니다.js의 Framework (<a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>)에 내장 된 컨벤션 기반 접근. 이 접근은 SEO와 웹 공유 기능을 쉽게 개선할 수 있습니다.</p>
<h3 id="step-5-create-the-entrypoint-page">5 단계 : Entrypoint 페이지를 만듭니다</h3>
<p>Next.js에서 <code>page.tsx</code> 파일을 생성하여 애플리케이션에 대한 엔트리포인트를 선언합니다. Vite의이 파일과의 가장 가까운 해당 파일은 <code>main.tsx</code> 파일입니다. 이 단계에서 애플리케이션의 엔트리포인트를 설정할 수 있습니다.</p>
<ol>
<li><code>[[...slug]]</code> 디렉터리를 <code>app</code> 디렉터리에 생성합니다.</li>
</ol>
<p>이 가이드에서 우리는 먼저 SPA (Single Page Application)로 설정하기 위해, 당신은 당신의 애플리케이션의 모든 가능한 경로을 잡기 위해 페이지 엔트리 포인트가 필요합니다. 그에 대한, 당신의 <code>app</code> 디렉터리에 새로운 <code>[[...slug]]</code> 디렉터리를 만듭니다.</p>
<p>이 디렉터리는 선택된 catch-all 경로 세그먼트라고하는 것입니다. Next.js는 파일 시스템 기반 라우터를 사용하여 폴더를 정의하는 데 사용됩니다. 이 특수 디렉터리는 모든 애플리케이션의 경로가 <code>page.tsx</code> 파일에 지시 될 수 있는지 확인합니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">↗ optional catch-all route segment</a></p>
<ol start="2">
<li><code>app/[[...slug]]</code> 디렉터리 내부의 새로운 <code>page.tsx</code> 파일을 다음 내용으로 만듭니다.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>import '../../index.css'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>import '../../index.css'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>.js</code>, <code>.jsx</code> 또는 <code>.tsx</code> 확장은 페이지 파일에 사용할 수 있습니다.</p>
</blockquote>
<p>이 파일은 서버 컴포넌트입니다. <code>next build</code>을 실행하면 파일이 정적 자산으로 미리 렌더링됩니다. 동적 코드가 필요하지 않습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Server Component</a></p>
<p>이 파일은 우리의 글로벌 CSS를 가져 와서 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>에게 알려줍니다. 우리는 <code>/</code>의 인덱스 루트를 생성하는 것입니다.</p>
<p>이제 클라이언트 전용을 실행할 Vite 애플리케이션의 나머지를 이동할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/client.tsx"'><code>'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/client.js"'><code>'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<p>이 파일은 <code>'use client'</code> 지시어에 의해 정의된 클라이언트 컴포넌트입니다. 클라이언트 컴포넌트는 클라이언트에 전송되기 전에 서버에서 HTML로 미리 렌더링됩니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a> <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">↗ prerendered to HTML</a></p>
<p>클라이언트 전용 애플리케이션을 시작하려면, <code>App</code> 컴포넌트에서 미리 정의할 수 있도록 Next.js를 구성할 수 있습니다.</p>
<pre data-lang="tsx"><code>const App = dynamic(() =&gt; import('../../App'), { ssr: false })</code></pre>
<p>이제 새로운 컴포넌트를 사용하려면 엔트리포인트 페이지를 업데이트하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>import '../../index.css'
import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>import '../../index.css'
import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<h3 id="step-6-update-static-image-imports">단계 6: 정체되는 이미지 가져오기품을 새롭게 하십시오</h3>
<p>Next.js는 Vite에서 정적 이미지 가져 오기를 약간 다룹니다. Vite를 사용하면 이미지 파일을 가져올 때 문자열로 공개 URL을 반환합니다.</p>
<pre data-lang='tsx title="App.tsx"'><code>import image from './img.png' // \`image\` will be '/assets/img.2d8efhg.png' in production

export default function App() {
  return &lt;img src={image} /&gt;
}</code></pre>
<p>Next.js로, 정적 이미지 가져오기는 객체를 반환합니다. 객체는 Next.js <code>&lt;Image&gt;</code> 컴포넌트와 직접 사용할 수 있거나 기존 <code>&lt;img&gt;</code> 태그를 사용하여 객체의 <code>src</code> 특성을 사용할 수 있습니다. <a href="#/docs/app/api-reference/components/image">↗ &lt;Image&gt; component</a></p>
<p><code>&lt;Image&gt;</code> 컴포넌트는 자동 이미지 최적화의 추가 이점을 가지고 있습니다. <code>&lt;Image&gt;</code> 컴포넌트는 이미지의 치수를 기반으로 <code>&lt;img&gt;</code>의 결과의 너비와 높이 특성을 자동으로 설정합니다. 이미지 부하가 있을 때 레이아웃이 변경됩니다. 그러나 앱이 다른 스타일링 없이 스타일링되는 크기 중 하나만 이미지가 포함되는 경우 문제가 발생할 수 있습니다. 자동에 스타일이 없다면, 차원은 <code>&lt;img&gt;</code> 차원 속성의 값으로 기본값으로, 이는 찡그림을 표시 할 수 있는 이미지를 일으킬 수 있습니다. <a href="#/docs/app/api-reference/components/image">↗ automatic image optimization</a></p>
<p><code>&lt;img&gt;</code> 태그를 유지하면 애플리케이션의 변화의 양을 감소시키고 위의 문제를 방지합니다. <code>&lt;Image&gt;</code> 컴포넌트에 옵션으로 나중에 마이그레이션할 수 있으며, 로드를 구성하거나, 자동 이미지 최적화를 갖춘 default Next.js 서버로 이동하여 이미지를 최적화하는 데 사용할 수 있습니다. <a href="#/docs/app/api-reference/components/image#loader">↗ configuring a loader</a></p>
<ol>
<li><code>/public</code>에서 상대 가져오기된 이미지에 대한 절대 가져오기 경로 변환:</li>
</ol>
<pre data-lang="tsx"><code>// Before
import logo from '/logo.png'

// After
import logo from '../public/logo.png'</code></pre>
<ol start="2">
<li><code>&lt;img&gt;</code> 태그에 전체 이미지 객체 대신 이미지 <code>src</code> 속성을 전달하십시오.</li>
</ol>
<pre data-lang="tsx"><code>// Before
&lt;img src={logo} /&gt;

// After
&lt;img src={logo.src} /&gt;</code></pre>
<p>또는, 파일명에 따라 이미지 자산의 공개 URL을 참조할 수 있습니다. 예를 들어, <code>public/logo.png</code>은 <code>src</code> 값이 될 <code>/logo.png</code>의 애플리케이션에 대한 이미지를 제공합니다.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>TypeScript를 사용한다면, <code>src</code> 속성에 액세스할 때 유형 오류가 발생할 수 있습니다. 이제는 안전하게 무시할 수 있습니다. 이 가이드의 끝으로 고정됩니다.</p>
</blockquote>
<h3 id="step-7-migrate-the-environment-variables">단계 7: 환경 변수를 마이그레이션</h3>
<p>Next.js는 Vite와 유사한 <code>.env</code> 환경 변수에 대한 지원을 가지고 있습니다. 주요 차이점은 클라이언트 측의 환경 변수를 노출하는 데 사용되는 접두사입니다. <a href="#/docs/app/guides/environment-variables">↗ environment variables</a></p>
<ul>
<li><code>VITE_</code> 접두사와 모든 환경 변수를 <code>NEXT_PUBLIC_</code>로 변경합니다.</li>
</ul>
<p>Turbopack은 Vite의 내장 <code>import.meta.env.MODE</code>, <code>DEV</code>, <code>PROD</code>, <code>BASE_URL</code> 및 <code>SSR</code> 속성을 지원하며 변경이 필요없습니다. <code>BASE_URL</code>는 Next.js <a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a> 구성을 반영하고 Vite의 형식과 일치하는 트레일 슬래시가 포함되어 있습니다.</p>
<p><code>import.meta.glob</code>은 Turbopack (기본 Next.js 번들러)에 의해 지원되며 변경이 필요하지 않습니다.</p>
<p>터보팩은 Vite의 <code>?raw</code> 및 <code>?url</code> 쿼리에 대한 내장 처리가 없습니다. 따라서 <code>as</code> 옵션 (Vite 5) 및 <code>query</code> 교체는 <code>next.config.ts</code>의 일치 규칙이 필요합니다.</p>
<pre data-lang="js"><code>// Before (Vite)
const modules = import.meta.glob('./dir/*.txt', { as: 'raw' })

// After (Next.js / Turbopack)
const modules = import.meta.glob('./dir/*.txt', { query: '?raw' })</code></pre>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // Any file imported with \`?raw\` is loaded as a string
      '*': { condition: { query: '?raw' }, type: 'text' },
    },
  },
}

export default nextConfig</code></pre>
<p>전체 API에 대한 <a href="#/docs/app/api-reference/turbopack#importmetaglob">import.meta.glob docs</a>를 참조하십시오.</p>
<p>Vite 애플리케이션 정의 기본 URL을 구성하면 <code>next.config.mjs</code> 파일에 해당 <a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a>을 설정하십시오.</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Outputs a Single-Page Application (SPA).
  distDir: './dist', // Changes the build output directory to \`./dist/\`.
  basePath: '/some-base-path',
}

export default nextConfig</code></pre>
<h3 id="step-8-update-scripts-in-packagejson">단계 8: <code>package.json</code>의 업데이트 스크립트</h3>
<p>이제 Next.js에 성공적으로 마이그레이션하면 테스트 할 애플리케이션을 실행할 수 있어야 합니다. 그러나 이전에 <code>scripts</code>을 Next.js 관련 명령으로 <code>package.json</code>에서 업데이트해야 하며 <code>.next</code> 및 <code>next-env.d.ts</code>를 <code>.gitignore</code>로 추가하십시오.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<pre data-lang='txt title=".gitignore"'><code># ...
.next
next-env.d.ts
dist</code></pre>
<p>이제 <code>npm run dev</code>을 실행하고 <a href="http://localhost:3000">http://localhost:3000</a>를 엽니다. 이제 Next.js에서 실행한 애플리케이션을 볼 수 있어야 합니다.</p>
<blockquote>
<p><strong>Example:</strong></p>
<p>Next.js에 마이그레이션된 Vite 애플리케이션의 작업 예에 대한이 풀 요청을 체크 아웃하십시오. <a href="https://github.com/inngest/vite-to-nextjs/pull/1">↗ this pull request</a></p>
</blockquote>
<h3 id="step-9-clean-up">9 단계 : 정리</h3>
<p>이제 Vite 관련 artifacts에서 코드를 정리할 수 있습니다.</p>
<ul>
<li><code>main.tsx</code> 삭제</li>
<li><code>index.html</code> 삭제</li>
<li><code>vite-env.d.ts</code> 삭제</li>
<li><code>tsconfig.node.json</code> 삭제</li>
<li><code>vite.config.ts</code> 삭제</li>
<li>Vite 의존성을 제거</li>
</ul>
<h2 id="next-steps">다음 단계</h2>
<p>계획에 따라 모든 것이 갔다면 이제는 Single-page 애플리케이션으로 실행되는 Next.js 애플리케이션을 실행할 수 있습니다. 그러나, 당신은 아직 다음의 대부분을 활용하지 않습니다.js의 혜택, 하지만 당신은 지금 모든 혜택을 다시 제거 할 증가 변경을 시작 할 수 있습니다. 다음을 할 수 있는 것은 다음과 같습니다:</p>
<ul>
<li>React Router에서 <a href="#/docs/app">Next.js App Router</a>로 마이그레이션하여 다음을 얻을 수 있습니다:<ul>
<li>자동 코드 분할</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">Server-Rendering 스트리밍</a></li>
<li><a href="#/docs/app/getting-started/server-and-client-components">React Server 컴포넌트</a></li>
</ul>
</li>
<li><a href="#/docs/app/api-reference/components/image">&lt;Image&gt; 컴포넌트로 이미지를 최적화</a></li>
<li><a href="#/docs/app/api-reference/components/font">next/font로 글꼴 최적화</a></li>
<li><code>&lt;Script&gt;</code> 컴포넌트로 타사 스크립트를 최적화 <a href="#/docs/app/guides/scripts">↗ &lt;Script&gt; 구성을 가진 제3자 스크립트를 최적화</a></li>
<li><a href="#/docs/app/api-reference/config/eslint">Next.js 규칙을 지원하는 ESLint 구성을 업데이트하십시오.</a></li>
</ul>
`,
  en: `<p>This guide will help you migrate an existing Vite application to Next.js.</p>
<h2 id="why-switch">Why Switch?</h2>
<p>There are several reasons why you might want to switch from Vite to Next.js:</p>
<h3 id="slow-initial-page-loading-time">Slow initial page loading time</h3>
<p>If you have built your application with the <a href="https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react">default Vite plugin for React</a>, your application is a purely client-side application. Client-side only applications, also known as single-page applications (SPAs), often experience slow initial page loading time. This happens due to a couple of reasons:</p>
<ol>
<li>The browser needs to wait for the React code and your entire application bundle to download and run before your code is able to send requests to load some data.</li>
<li>Your application code grows with every new feature and extra dependency you add.</li>
</ol>
<h3 id="no-automatic-code-splitting">No automatic code splitting</h3>
<p>The previous issue of slow loading times can be somewhat managed with code splitting. However, if you try to do code splitting manually, you'll often make performance worse. It's easy to inadvertently introduce network waterfalls when code-splitting manually. Next.js provides automatic code splitting built into its router.</p>
<h3 id="network-waterfalls">Network waterfalls</h3>
<p>A common cause of poor performance occurs when applications make sequential client-server requests to fetch data. One common pattern for data fetching in an SPA is to initially render a placeholder, and then fetch data after the component has mounted. Unfortunately, this means that a child component that fetches data can't start fetching until the parent component has finished loading its own data.</p>
<p>While fetching data on the client is supported with Next.js, it also gives you the option to shift data fetching to the server, which can eliminate client-server waterfalls.</p>
<h3 id="fast-and-intentional-loading-states">Fast and intentional loading states</h3>
<p>With built-in support for <a href="#/docs/app/getting-started/linking-and-navigating#streaming">streaming through React Suspense</a>, you can be more intentional about which parts of your UI you want to load first and in what order without introducing network waterfalls.</p>
<p>This enables you to build pages that are faster to load and eliminate <a href="https://vercel.com/blog/how-core-web-vitals-affect-seo">layout shifts</a>.</p>
<h3 id="choose-the-data-fetching-strategy">Choose the data fetching strategy</h3>
<p>Depending on your needs, Next.js allows you to choose your data fetching strategy on a page and component basis. You can decide to fetch at build time, at request time on the server, or on the client. For example, you can fetch data from your CMS and render your blog posts at build time, which can then be efficiently cached on a CDN.</p>
<h3 id="proxy">Proxy</h3>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">Next.js Proxy</a> allows you to run code on the server before a request is completed. This is especially useful to avoid having a flash of unauthenticated content when the user visits an authenticated-only page by redirecting the user to a login page. The proxy is also useful for experimentation and <a href="#/docs/app/guides/internationalization">internationalization</a>.</p>
<h3 id="built-in-optimizations">Built-in Optimizations</h3>
<p><a href="#/docs/app/api-reference/components/image">Images</a>, <a href="#/docs/app/api-reference/components/font">fonts</a>, and <a href="#/docs/app/guides/scripts">third-party scripts</a> often have significant impact on an application's performance. Next.js comes with built-in components that automatically optimize those for you.</p>
<h2 id="migration-steps">Migration Steps</h2>
<p>Our goal with this migration is to get a working Next.js application as quickly as possible, so that
you can then adopt Next.js features incrementally. To begin with, we'll keep it as a purely
client-side application (SPA) without migrating your existing router. This helps minimize the
chances of encountering issues during the migration process and reduces merge conflicts.</p>
<h3 id="step-1-install-the-nextjs-dependency">Step 1: Install the Next.js Dependency</h3>
<p>The first thing you need to do is to install <code>next</code> as a dependency:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest</code></pre>
<h3 id="step-2-create-the-nextjs-configuration-file">Step 2: Create the Next.js Configuration File</h3>
<p>Create a <code>next.config.mjs</code> at the root of your project. This file will hold your
<a href="#/docs/app/api-reference/config/next-config-js">Next.js configuration options</a>.</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Outputs a Single-Page Application (SPA).
  distDir: './dist', // Changes the build output directory to \`./dist/\`.
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can use either <code>.js</code> or <code>.mjs</code> for your Next.js configuration file.</p>
</blockquote>
<h3 id="step-3-update-typescript-configuration">Step 3: Update TypeScript Configuration</h3>
<p>If you're using TypeScript, you need to update your <code>tsconfig.json</code> file with the following changes
to make it compatible with Next.js. If you're not using TypeScript, you can skip this step.</p>
<ol>
<li>Remove the <a href="https://www.typescriptlang.org/tsconfig#references">project reference</a> to <code>tsconfig.node.json</code></li>
<li>Add <code>./dist/types/**/*.ts</code> and <code>./next-env.d.ts</code> to the <a href="https://www.typescriptlang.org/tsconfig#include"><code>include</code> array</a></li>
<li>Add <code>./node_modules</code> to the <a href="https://www.typescriptlang.org/tsconfig#exclude"><code>exclude</code> array</a></li>
<li>Add <code>{ "name": "next" }</code> to the <a href="https://www.typescriptlang.org/tsconfig#plugins"><code>plugins</code> array in <code>compilerOptions</code></a>: <code>"plugins": [{ "name": "next" }]</code></li>
<li>Set <a href="https://www.typescriptlang.org/tsconfig#esModuleInterop"><code>esModuleInterop</code></a> to <code>true</code>: <code>"esModuleInterop": true</code></li>
<li>Set <a href="https://www.typescriptlang.org/tsconfig#jsx"><code>jsx</code></a> to <code>react-jsx</code>: <code>"jsx": "react-jsx"</code></li>
<li>Set <a href="https://www.typescriptlang.org/tsconfig#allowJs"><code>allowJs</code></a> to <code>true</code>: <code>"allowJs": true</code></li>
<li>Set <a href="https://www.typescriptlang.org/tsconfig#forceConsistentCasingInFileNames"><code>forceConsistentCasingInFileNames</code></a> to <code>true</code>: <code>"forceConsistentCasingInFileNames": true</code></li>
<li>Set <a href="https://www.typescriptlang.org/tsconfig#incremental"><code>incremental</code></a> to <code>true</code>: <code>"incremental": true</code></li>
</ol>
<p>Here's an example of a working <code>tsconfig.json</code> with those changes:</p>
<pre data-lang='json title="tsconfig.json"'><code>{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "allowJs": true,
    "forceConsistentCasingInFileNames": true,
    "incremental": true,
    "plugins": [{ "name": "next" }]
  },
  "include": ["./src", "./dist/types/**/*.ts", "./next-env.d.ts"],
  "exclude": ["./node_modules"]
}</code></pre>
<p>You can find more information about configuring TypeScript on the
<a href="#/docs/app/api-reference/config/typescript#ide-plugin">Next.js docs</a>.</p>
<h3 id="step-4-create-the-root-layout">Step 4: Create the Root Layout</h3>
<p>A Next.js <a href="#/docs/app">App Router</a> application must include a
<a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>
file, which is a <a href="#/docs/app/getting-started/server-and-client-components">React Server Component</a>
that will wrap all pages in your application. This file is defined at the top level of the <code>app</code>
directory.</p>
<p>The closest equivalent to the root layout file in a Vite application is the
<a href="https://vitejs.dev/guide/#index-html-and-project-root"><code>index.html</code> file</a>, which contains your
<code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, and <code>&lt;body&gt;</code> tags.</p>
<p>In this step, you'll convert your <code>index.html</code> file into a root layout file:</p>
<ol>
<li>Create a new <code>app</code> directory in your <code>src</code> folder.</li>
<li>Create a new <code>layout.tsx</code> file inside that <code>app</code> directory:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return '...'
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>.js</code>, <code>.jsx</code>, or <code>.tsx</code> extensions can be used for Layout files.</p>
</blockquote>
<ol start="3">
<li>Copy the content of your <code>index.html</code> file into the previously created <code>&lt;RootLayout&gt;</code> component while
replacing the <code>body.div#root</code> and <code>body.script</code> tags with <code>&lt;div id="root"&gt;{children}&lt;/div&gt;</code>:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;meta charSet="UTF-8" /&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1.0" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;meta charSet="UTF-8" /&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1.0" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ol start="4">
<li>Next.js already includes by default the
<a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta#charset">meta charset</a> and
<a href="https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag">meta viewport</a> tags, so you
can safely remove those from your <code>&lt;head&gt;</code>:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;link rel="icon" type="image/svg+xml" href="/icon.svg" /&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ol start="5">
<li>Any <a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">metadata files</a>
such as <code>favicon.ico</code>, <code>icon.png</code>, <code>robots.txt</code> are automatically added to the application
<code>&lt;head&gt;</code> tag as long as you have them placed into the top level of the <code>app</code> directory. After
moving
<a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">all supported files</a>
into the <code>app</code> directory you can safely delete their <code>&lt;link&gt;</code> tags:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;title&gt;My App&lt;/title&gt;
        &lt;meta name="description" content="My App is a..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ol start="6">
<li>Finally, Next.js can manage your last <code>&lt;head&gt;</code> tags with the
<a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>. Move your final metadata
info into an exported
<a href="#/docs/app/api-reference/functions/generate-metadata#metadata-object"><code>metadata</code> object</a>:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My App',
  description: 'My App is a...',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'My App',
  description: 'My App is a...',
}

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>With the above changes, you shifted from declaring everything in your <code>index.html</code> to using Next.js'
convention-based approach built into the framework
(<a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>). This approach enables you
to more easily improve your SEO and web shareability of your pages.</p>
<h3 id="step-5-create-the-entrypoint-page">Step 5: Create the Entrypoint Page</h3>
<p>On Next.js you declare an entrypoint for your application by creating a <code>page.tsx</code> file. The
closest equivalent of this file on Vite is your <code>main.tsx</code> file. In this step, you’ll set up the
entrypoint of your application.</p>
<ol>
<li><strong>Create a <code>[[...slug]]</code> directory in your <code>app</code> directory.</strong></li>
</ol>
<p>Since in this guide we're aiming first to set up our Next.js as an SPA (Single Page Application), you need your page entrypoint to catch all possible routes of your application. For that, create a new <code>[[...slug]]</code> directory in your <code>app</code> directory.</p>
<p>This directory is what is called an <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">optional catch-all route segment</a>. Next.js uses a file-system based router where folders are used to define routes. This special directory will make sure that all routes of your application will be directed to its containing <code>page.tsx</code> file.</p>
<ol start="2">
<li><strong>Create a new <code>page.tsx</code> file inside the <code>app/[[...slug]]</code> directory with the following content:</strong></li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>import '../../index.css'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>import '../../index.css'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>.js</code>, <code>.jsx</code>, or <code>.tsx</code> extensions can be used for Page files.</p>
</blockquote>
<p>This file is a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>. When you run <code>next build</code>, the file is prerendered into a static asset. It does <em>not</em> require any dynamic code.</p>
<p>This file imports our global CSS and tells <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> we are only going to generate one route, the index route at <code>/</code>.</p>
<p>Now, let's move the rest of our Vite application which will run client-only.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/client.tsx"'><code>'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/client.js"'><code>'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<p>This file is a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a>, defined by the <code>'use client'</code>
directive. Client Components are still <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">prerendered to HTML</a> on the server before being sent to the client.</p>
<p>Since we want a client-only application to start, we can configure Next.js to disable prerendering from the <code>App</code> component down.</p>
<pre data-lang="tsx"><code>const App = dynamic(() =&gt; import('../../App'), { ssr: false })</code></pre>
<p>Now, update your entrypoint page to use the new component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>import '../../index.css'
import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>import '../../index.css'
import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<h3 id="step-6-update-static-image-imports">Step 6: Update Static Image Imports</h3>
<p>Next.js handles static image imports slightly different from Vite. With Vite, importing an image
file will return its public URL as a string:</p>
<pre data-lang='tsx title="App.tsx"'><code>import image from './img.png' // \`image\` will be '/assets/img.2d8efhg.png' in production

export default function App() {
  return &lt;img src={image} /&gt;
}</code></pre>
<p>With Next.js, static image imports return an object. The object can then be used directly with the
Next.js <a href="#/docs/app/api-reference/components/image"><code>&lt;Image&gt;</code> component</a>, or you can use the object's
<code>src</code> property with your existing <code>&lt;img&gt;</code> tag.</p>
<p>The <code>&lt;Image&gt;</code> component has the added benefits of
<a href="#/docs/app/api-reference/components/image">automatic image optimization</a>. The <code>&lt;Image&gt;</code>
component automatically sets the <code>width</code> and <code>height</code> attributes of the resulting <code>&lt;img&gt;</code> based on
the image's dimensions. This prevents layout shifts when the image loads. However, this can cause
issues if your app contains images with only one of their dimensions being styled without the other
styled to <code>auto</code>. When not styled to <code>auto</code>, the dimension will default to the <code>&lt;img&gt;</code> dimension
attribute's value, which can cause the image to appear distorted.</p>
<p>Keeping the <code>&lt;img&gt;</code> tag will reduce the amount of changes in your application and prevent the above
issues. You can then optionally later migrate to the <code>&lt;Image&gt;</code> component to take advantage of optimizing images by <a href="#/docs/app/api-reference/components/image#loader">configuring a loader</a>, or moving to the default Next.js server which has automatic image optimization.</p>
<ol>
<li><strong>Convert absolute import paths for images imported from <code>/public</code> into relative imports:</strong></li>
</ol>
<pre data-lang="tsx"><code>// Before
import logo from '/logo.png'

// After
import logo from '../public/logo.png'</code></pre>
<ol start="2">
<li><strong>Pass the image <code>src</code> property instead of the whole image object to your <code>&lt;img&gt;</code> tag:</strong></li>
</ol>
<pre data-lang="tsx"><code>// Before
&lt;img src={logo} /&gt;

// After
&lt;img src={logo.src} /&gt;</code></pre>
<p>Alternatively, you can reference the public URL for the image asset based on the filename. For example, <code>public/logo.png</code> will serve the image at <code>/logo.png</code> for your application, which would be the <code>src</code> value.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>If you're using TypeScript, you might encounter type errors when accessing the <code>src</code>
property. You can safely ignore those for now. They will be fixed by the end of this guide.</p>
</blockquote>
<h3 id="step-7-migrate-the-environment-variables">Step 7: Migrate the Environment Variables</h3>
<p>Next.js has support for <code>.env</code>
<a href="#/docs/app/guides/environment-variables">environment variables</a>
similar to Vite. The main difference is the prefix used to expose environment variables on the
client-side.</p>
<ul>
<li>Change all environment variables with the <code>VITE_</code> prefix to <code>NEXT_PUBLIC_</code>.</li>
</ul>
<p>Turbopack supports Vite's built-in <code>import.meta.env.MODE</code>, <code>DEV</code>, <code>PROD</code>, <code>BASE_URL</code>, and <code>SSR</code>
properties with no changes needed. <code>BASE_URL</code> reflects the Next.js
<a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code></a> configuration and includes a
trailing slash, matching Vite's format.</p>
<p><strong><code>import.meta.glob</code></strong> is supported by Turbopack (the default Next.js bundler) with no changes needed.</p>
<p>Turbopack has no built-in handling for Vite's <code>?raw</code> and <code>?url</code> queries, so the <code>as</code> option (deprecated in Vite 5) and its <code>query</code> replacement need a matching rule in <code>next.config.ts</code>:</p>
<pre data-lang="js"><code>// Before (Vite)
const modules = import.meta.glob('./dir/*.txt', { as: 'raw' })

// After (Next.js / Turbopack)
const modules = import.meta.glob('./dir/*.txt', { query: '?raw' })</code></pre>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // Any file imported with \`?raw\` is loaded as a string
      '*': { condition: { query: '?raw' }, type: 'text' },
    },
  },
}

export default nextConfig</code></pre>
<p>See the <a href="#/docs/app/api-reference/turbopack#importmetaglob">import.meta.glob docs</a> for the full API.</p>
<p>If your Vite application configured a custom base URL, set the equivalent
<a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code></a> in your <code>next.config.mjs</code> file:</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Outputs a Single-Page Application (SPA).
  distDir: './dist', // Changes the build output directory to \`./dist/\`.
  basePath: '/some-base-path',
}

export default nextConfig</code></pre>
<h3 id="step-8-update-scripts-in-packagejson">Step 8: Update Scripts in <code>package.json</code></h3>
<p>You should now be able to run your application to test if you successfully migrated to Next.js. But
before that, you need to update your <code>scripts</code> in your <code>package.json</code> with Next.js related commands,
and add <code>.next</code> and <code>next-env.d.ts</code> to your <code>.gitignore</code>:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<pre data-lang='txt title=".gitignore"'><code># ...
.next
next-env.d.ts
dist</code></pre>
<p>Now run <code>npm run dev</code>, and open <a href="http://localhost:3000"><code>http://localhost:3000</code></a>. You should see your application now running on Next.js.</p>
<blockquote>
<p><strong>Example:</strong></p>
<p>Check out <a href="https://github.com/inngest/vite-to-nextjs/pull/1">this pull request</a> for a
working example of a Vite application migrated to Next.js.</p>
</blockquote>
<h3 id="step-9-clean-up">Step 9: Clean Up</h3>
<p>You can now clean up your codebase from Vite related artifacts:</p>
<ul>
<li>Delete <code>main.tsx</code></li>
<li>Delete <code>index.html</code></li>
<li>Delete <code>vite-env.d.ts</code></li>
<li>Delete <code>tsconfig.node.json</code></li>
<li>Delete <code>vite.config.ts</code></li>
<li>Uninstall Vite dependencies</li>
</ul>
<h2 id="next-steps">Next Steps</h2>
<p>If everything went according to plan, you now have a functioning Next.js application running as a
single-page application. However, you aren't yet taking advantage of most of Next.js' benefits, but
you can now start making incremental changes to reap all the benefits. Here's what you might want to
do next:</p>
<ul>
<li>Migrate from React Router to the <a href="#/docs/app">Next.js App Router</a> to get:<ul>
<li>Automatic code splitting</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">Streaming Server-Rendering</a></li>
<li><a href="#/docs/app/getting-started/server-and-client-components">React Server Components</a></li>
</ul>
</li>
<li><a href="#/docs/app/api-reference/components/image">Optimize images with the <code>&lt;Image&gt;</code> component</a></li>
<li><a href="#/docs/app/api-reference/components/font">Optimize fonts with <code>next/font</code></a></li>
<li><a href="#/docs/app/guides/scripts">Optimize third-party scripts with the <code>&lt;Script&gt;</code> component</a></li>
<li><a href="#/docs/app/api-reference/config/eslint">Update your ESLint configuration to support Next.js rules</a></li>
</ul>
`
})
