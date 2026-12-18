registerDocument("/docs/pages/guides/migrating/from-create-react-app", {
  ko: `<p>이 가이드는 차세대 Create React App (CRA) 사이트가 Next.js로 마이그레이션할 수 있도록 도와줍니다.</p>
<h2 id="why-switch">왜 스위치?</h2>
<p>Create React App에서 Next.js로 전환할 수 있는 몇 가지 이유가 있습니다.</p>
<h3 id="slow-initial-page-loading-time">느린 초기 페이지 로딩 시간</h3>
<p>React App을 생성하면 클라이언트 측 렌더링을 사용합니다. 클라이언트 측은 단일 페이지 애플리케이션(SPAs)로도 알려진 단일 페이지 애플리케이션(SPAs)으로도 초기 페이지 로딩 시간을 줄여줍니다. 이 두 가지 이유로 인해 발생합니다. <a href="#/docs/app/guides/single-page-applications">↗ single-page applications (SPAs)</a></p>
<ol>
<li>브라우저는 React 코드와 전체 애플리케이션 번들을 기다리며 코드를 다운로드하기 전에 실행해야 하며 데이터를 로드할 수 있습니다.</li>
<li>애플리케이션 코드는 모든 새로운 기능과 신뢰할 수 있는 기능을 통해 성장합니다.</li>
</ol>
<h3 id="no-automatic-code-splitting">자동 코드 분할</h3>
<p>느린 로딩 시간이 이전의 문제는 코드 분할으로 다소 mitigated 수 있습니다. 그러나, 당신은 수동으로 분할 코드를 수행하려고하면, 당신은 즉시 네트워크 폭포를 소개 할 수 있습니다. Next.js는 라우터에 내장 된 자동 코드 분할 및 트리 쉐이킹을 제공하며 파이프라인을 구축합니다.</p>
<h3 id="network-waterfalls">네트워크 폭포</h3>
<p>애플리케이션이 데이터를 태치할 수 있는 순차적 클라이언트 서버 요청을 만들 때 빈번한 성능의 일반적인 원인. <a href="#/docs/app/guides/single-page-applications">SPA</a>에서 데이터 fetching에 대한 하나의 패턴은 위주를 렌더링하고, 그 다음 컴포넌트가 장착 된 후 데이터를 fetch. 불행히도, 아이 컴포넌트는 부모가 자신의 데이터를로드 한 후 데이터를 태칭하기 시작 할 수 있으며, 요청의 "물량"을 수행 할 수 있습니다.</p>
<p>클라이언트 측 데이터 fetching은 Next.js에서 지원되지만 Next.js는 서버로 데이터를 태깅 할 수 있습니다. 이는 종종 클라이언트 서버 폭포 altogether를 제거합니다.</p>
<h3 id="fast-and-intentional-loading-states">빠른 및 의도적 로드 상태</h3>
<p>React Suspense를 통해 스트리밍을 위한 내장 지원으로, 네트워크 폭포를 생성하지 않고 UI 로드의 일부와 주문에 대해 정의할 수 있습니다. <a href="#/docs/app/getting-started/linking-and-navigating#streaming">↗ streaming through React Suspense</a></p>
<p>이 페이지를 구축 할 수 있습니다. 즉, 레이아웃을로드하고 삭제합니다. <a href="https://vercel.com/blog/how-core-web-vitals-affect-seo">↗ layout shifts</a></p>
<h3 id="choose-the-data-fetching-strategy">데이터 fetching 전략을 선택하십시오.</h3>
<p>필요 사항에 따라 Next.js는 페이지 또는 컴포넌트 수준에 데이터 fetching 전략을 선택할 수 있습니다. 예를 들어, CMS에서 데이터를 가져오고 필요할 때 빠른 부하 속도, 요청 시간 (SSR)에서 빌드 시간 (SSG)에 블로그 게시물을 렌더링 할 수 있습니다.</p>
<h3 id="proxy">프록시</h3>
<p>Next.js 프록시는 요청이 완료되기 전에 서버에서 코드를 실행할 수 있습니다. 예를 들어, 사용자가 정본 전용 페이지에 프록시에 로그인 페이지로 리디렉션하여 unauthenticated content의 플래시를 피할 수 있습니다. A/B 테스트, 실험, 국제화와 같은 기능을 사용할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/proxy">↗ Next.js Proxy</a> <a href="#/docs/app/guides/internationalization">↗ internationalization</a></p>
<h3 id="built-in-optimizations">내장 최적화</h3>
<p><a href="#/docs/app/api-reference/components/image">이미지</a>, 글꼴 및 타사 스크립트는 종종 애플리케이션의 성능에 큰 영향을 갖습니다. Next.js는 당신을 위해 자동으로 최적화하는 특수 컴포넌트 및 API를 포함합니다. <a href="#/docs/app/api-reference/components/font">↗ fonts</a> <a href="#/docs/app/guides/scripts">↗ third-party scripts</a></p>
<h2 id="migration-steps">마이그레이션 단계</h2>
<p>다음을 채택할 수 있도록 가능한 한 빨리 Next.js 애플리케이션을 작업하는 것이 목표입니다. Next.js 기능 incrementally. 시작하려면 기존 라우터를 교체하지 않고도 순수 클라이언트 측 애플리케이션(<a href="#/docs/app/guides/single-page-applications">SPA</a>)로 애플리케이션을 치료할 것입니다. 이것은 복잡성과 합병 충돌을 감소시킵니다.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>package.json</code>, 사용자 정의 서비스 노동자, 또는 특정 Babel / 웹팩 tweaks의 사용자 정의 <code>homepage</code> 필드와 같은 고급 CRA 구성을 사용하는 경우 다음의이 기능 복제 또는 적응에 대한 팁의 끝에서 추가 고려 섹션을 참조하십시오.</p>
</blockquote>
<h3 id="step-1-install-the-nextjs-dependency">단계 1: Next.js 의존성 설치</h3>
<p>기존 프로젝트에 Next.js 설치:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest</code></pre>
<h3 id="step-2-create-the-nextjs-configuration-file">단계 2: Next.js 구성 파일을 만듭니다</h3>
<p>프로젝트의 루트에서 <code>next.config.ts</code>을 작성하십시오 (<code>package.json</code>로 동일한 레벨). 이 파일은 Next.js 구성 옵션을 보유합니다. <a href="#/docs/app/api-reference/config/next-config-js">↗ Next.js configuration options</a></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export', // Outputs a Single-Page Application (SPA)
  distDir: 'build', // Changes the build output directory to \`build\`
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>output: 'export'</code>을 사용하면 정적 내보내기을 수행하고 있습니다. SSR 또는 API와 같은 서버 측 기능에 액세스 할 수 없습니다. Next.js 서버 기능을 활용하기 위해이 라인을 제거 할 수 있습니다.</p>
</blockquote>
<h3 id="step-3-create-the-root-layout">3 단계 : 루트 레이아웃 만들기</h3>
<p>Next.js <a href="#/docs/app">App Router</a> 애플리케이션은 모든 페이지를 감싸는 <a href="#/docs/app/getting-started/server-and-client-components">React Server Component</a>인 <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a> 파일이 포함되어 있어야 합니다.</p>
<p>CRA 애플리케이션에서 루트 레이아웃 파일의 가장 가까운 해당은 <code>public/index.html</code>, <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> 및 <code>&lt;body&gt;</code> 태그를 포함하는 것입니다.</p>
<ol>
<li><code>src</code> 폴더 내부의 새로운 <code>app</code> 디렉터리를 작성 (또는 루트에서 <code>app</code>을 선호하는 경우 프로젝트 루트에서).</li>
<li><code>app</code> 디렉터리 안에 <code>layout.tsx</code> (또는 <code>layout.js</code>) 파일을 만듭니다.</li>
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
<p>이제 이전 <code>index.html</code>의 내용을 <code>&lt;RootLayout&gt;</code> 컴포넌트로 복사합니다. <code>body div#root</code> (및 <code>body noscript</code>)를 <code>&lt;div id="root"&gt;{children}&lt;/div&gt;</code>로 대체하십시오.</p>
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
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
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
        &lt;meta charset="UTF-8" /&gt;
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 CRA의 <code>public/manifest.json</code>, 추가 아이콘그래피 및 기본으로 설정 <a href="#/docs/app/guides/testing">테스트</a>를 무시합니다. 이 경우 Next.js는 <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a> 및 테스트 설정과 함께 지원했습니다. <a href="#/docs/app/guides/testing">↗ testing configuration</a></p>
</blockquote>
<h3 id="step-4-metadata">단계 4 : Metadata</h3>
<p>Next.js는 <code>&lt;meta charset="UTF-8" /&gt;</code> 및 <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;</code> 태그를 자동으로 포함하므로 <code>&lt;head&gt;</code>에서 제거 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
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
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><code>favicon.ico</code>, <code>icon.png</code>, <code>robots.txt</code>와 같은 모든 메타데이터 파일이 <code>&lt;head&gt;</code> 태그에 자동으로 추가되어 <code>app</code> 디렉터리의 최상위에 배치됩니다. <code>app</code> 디렉터리에 모든 지원 파일을 이동 한 후 안전하게 <code>&lt;link&gt;</code> 태그를 삭제할 수 있습니다. <a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">↗ metadata files</a> <a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">↗ all supported files</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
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
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>마지막으로, Next.js는 <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>를 사용하여 마지막 <code>&lt;head&gt;</code> 태그를 관리 할 수 있습니다. 내보내기 <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-object">metadata 객체</a>로 최종 <code>metadata</code> 정보를 이동하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'React App',
  description: 'Web site created with Next.js.',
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
  title: 'React App',
  description: 'Web site created with Next.js.',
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
<h3 id="step-5-styles">단계 5 : 스타일</h3>
<p>CRA와 같이, Next.js는 <a href="#/docs/app/getting-started/css#css-modules">CSS 모듈</a>을 상자에 지원합니다. 또한 글로벌 CSS 가져 오기도 지원합니다. <a href="#/docs/app/getting-started/css#global-css">↗ global CSS imports</a></p>
<p>글로벌 CSS 파일이 있는 경우, <code>app/layout.tsx</code>로 가져가십시오.</p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import '../index.css'

export const metadata = {
  title: 'React App',
  description: 'Web site created with Next.js.',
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
<p>Tailwind CSS를 사용한다면, 설치 문서가 표시됩니다. <a href="#/docs/app/getting-started/css#tailwind-css">↗ installation docs</a></p>
<h3 id="step-6-create-the-entrypoint-page">6 단계 : Entrypoint 페이지를 만듭니다.</h3>
<p>React App을 생성하면 <code>src/index.tsx</code>(또는 <code>index.js</code>)를 입력한 후, <code>app</code> 디렉터리 내부의 각 폴더에 <code>page.tsx</code>를 입력해야 합니다.</p>
<p>이제 SPA로 앱을 유지하고 모든 루트를 가로지르고 싶다면 선택적 캐치 올 루트를 사용합니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">↗ optional catch-all route</a></p>
<ol>
<li><code>app</code> 내부 <code>[[...slug]]</code> 디렉터리를 만듭니다.</li>
</ol>
<pre data-lang="bash"><code>app
 ┣ [[...slug]]
 ┃ ┗ page.tsx
 ┣ layout.tsx</code></pre>
<ol start="2">
<li><code>page.tsx</code>에 다음을 추가하십시오:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<p>이 Next.js는 빈 슬러그 (<code>/</code>)의 단일 경로를 생성하기 위해 동일한 페이지로 모든 경로를 효과적으로 매핑합니다. 이 페이지는 서버 컴포넌트이며 정적 HTML로 사전 렌더링됩니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Server Component</a></p>
<h3 id="step-7-add-a-client-only-entrypoint">단계 7: 클라이언트 전용 Entrypoint 추가</h3>
<p>다음으로, 우리는 클라이언트 컴포넌트 내부의 CRA의 루트 앱 컴포넌트를 포함하므로 모든 논리가 클라이언트 측에 남아 있습니다. 다음을 사용하여 첫 번째 시간이라면 클라이언트 컴포넌트 (기본값)가 서버에서 여전히 우선 순위를 알 수 있습니다. 클라이언트 측 JavaScript를 실행하는 추가 기능을 가지고 있다고 생각할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></p>
<p><code>client.tsx</code> (또는 <code>client.js</code>)를 <code>app/[[...slug]]/</code>에서 생성하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/client.tsx"'><code>'use client'

import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/client.js"'><code>'use client'

import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<ul>
<li><code>'use client'</code> 지시어는 클라이언트 컴포넌트를 파일한다.</li>
<li><code>dynamic</code> 가져오기 <code>ssr: false</code> 는 서버 측 렌더링을 가능하게 합니다. <code>&lt;App /&gt;</code> 컴포넌트, 그것은 진정으로 클라이언트 전용 (SPA).</li>
</ul>
<p>이제 <code>page.tsx</code> (또는 <code>page.js</code>)를 업데이트하여 새로운 컴포넌트를 사용:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<h3 id="step-8-update-static-image-imports">단계 8: 정체되는 이미지 가져오기품을 새롭게 하십시오</h3>
<p>CRA에서 이미지 파일을 가져 오기는 문자열로 public URL을 반환합니다.</p>
<pre data-lang="tsx"><code>import image from './img.png'

export default function App() {
  return &lt;img src={image} /&gt;
}</code></pre>
<p>Next.js로, 정적 이미지 가져오기는 객체를 반환합니다. 객체는 Next.js <code>&lt;Image&gt;</code> 컴포넌트와 직접 사용할 수 있거나 기존 <code>&lt;img&gt;</code> 태그를 사용하여 객체의 <code>src</code> 특성을 사용할 수 있습니다. <a href="#/docs/app/api-reference/components/image">↗ &lt;Image&gt; component</a></p>
<p><code>&lt;Image&gt;</code> 컴포넌트는 자동 이미지 최적화의 추가 이점을 가지고 있습니다. <code>&lt;Image&gt;</code> 컴포넌트는 이미지의 치수를 기반으로 <code>&lt;img&gt;</code>의 결과의 너비와 높이 특성을 자동으로 설정합니다. 이미지 부하가 있을 때 레이아웃이 변경됩니다. 그러나 앱이 다른 스타일링 없이 스타일링되는 크기 중 하나만 이미지가 포함되는 경우 문제가 발생할 수 있습니다. 자동에 스타일이 없다면, 차원은 <code>&lt;img&gt;</code> 차원 속성의 값으로 기본값으로, 이는 찡그림을 표시 할 수 있는 이미지를 일으킬 수 있습니다. <a href="#/docs/app/api-reference/components/image">↗ automatic image optimization</a></p>
<p><code>&lt;img&gt;</code> 태그를 유지하면 애플리케이션의 변화의 양을 감소시키고 위의 문제를 방지합니다. <code>&lt;Image&gt;</code> 컴포넌트에 옵션으로 나중에 마이그레이션할 수 있으며, 로드를 구성하거나, 자동 이미지 최적화를 갖춘 default Next.js 서버로 이동하여 이미지를 최적화하는 데 사용할 수 있습니다. <a href="#/docs/app/api-reference/components/image#loader">↗ configuring a loader</a></p>
<p><code>/public</code>에서 상대 가져오기된 이미지에 대한 절대 가져오기 경로 변환:</p>
<pre data-lang="tsx"><code>// Before
import logo from '/logo.png'

// After
import logo from '../public/logo.png'</code></pre>
<p><code>&lt;img&gt;</code> 태그에 전체 이미지 객체 대신 이미지 <code>src</code> 속성을 전달하십시오.</p>
<pre data-lang="tsx"><code>// Before
&lt;img src={logo} /&gt;

// After
&lt;img src={logo.src} /&gt;</code></pre>
<p>또는, 파일명에 따라 이미지 자산의 공개 URL을 참조할 수 있습니다. 예를 들어, <code>public/logo.png</code>은 <code>src</code> 값이 될 <code>/logo.png</code>의 애플리케이션에 대한 이미지를 제공합니다.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>TypeScript를 사용한다면 <code>src</code> 속성에 접근할 때 type errors가 발생할 수 있습니다. 수정하려면 <code>tsconfig.json</code> 파일의 배열을 포함해 <code>next-env.d.ts</code>를 추가해야 합니다. Next.js는 자동으로 단계 9.에 애플리케이션을 실행할 때이 파일을 생성합니다. <a href="https://www.typescriptlang.org/tsconfig#include">↗ include array</a></p>
</blockquote>
<h3 id="step-9-migrate-environment-variables">단계 9 : Migrate Environment 변수</h3>
<p>Next.js는 CRA와 유사한 환경 변수를 지원하지만 브라우저에 노출하려는 모든 변수에 대한 <code>NEXT_PUBLIC_</code> 접두사를 요구합니다. <a href="#/docs/app/guides/environment-variables">↗ environment variables</a></p>
<p>주요 차이점은 클라이언트 측에서 환경 변수를 노출하기 위해 사용되는 접두사입니다. <code>REACT_APP_</code> 접두사와 <code>NEXT_PUBLIC_</code>의 모든 환경 변수를 변경합니다.</p>
<h3 id="step-10-update-scripts-in-packagejson">10 단계 : <code>package.json</code>의 스크립트 업데이트</h3>
<p><code>package.json</code> 스크립트를 업데이트하여 Next.js 명령을 사용하십시오. 또한 <code>.next</code> 및 <code>next-env.d.ts</code>를 <code>.gitignore</code>로 추가하십시오.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "npx serve@latest ./build"
  }
}</code></pre>
<pre data-lang='txt title=".gitignore"'><code># ...
.next
next-env.d.ts</code></pre>
<p>지금 당신은 실행할 수 있습니다:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev</code></pre>
<p><a href="http://localhost:3000">http://localhost:3000</a>을 엽니다. Next.js에서 실행한 애플리케이션을 볼 수 있어야 합니다. ( SPA 모드에서).</p>
<h3 id="step-11-clean-up">단계 11: 청소</h3>
<p>React App을 만들기에 특화된 artifacts를 제거할 수 있습니다:</p>
<ul>
<li><code>public/index.html</code></li>
<li><code>src/index.tsx</code></li>
<li><code>src/react-app-env.d.ts</code></li>
<li><code>reportWebVitals</code> 설정</li>
<li><code>react-scripts</code> 의존도 (<code>package.json</code>에서 제거)</li>
</ul>
<h2 id="additional-considerations">추가 고려 사항</h2>
<h3 id="using-a-custom-homepage-in-cra">CRA에서 사용자 정의 <code>homepage</code> 사용</h3>
<p>CRA 패키지.json의 홈페이지 필드를 사용하면 특정 하위 경로에서 앱을 제공 할 수 있습니다. 다음의 <code>basePath</code> 구성을 사용하여 Next.js에서 다음과 같은 기능을 복제 할 수 있습니다.config.ts : <a href="#/docs/app/api-reference/config/next-config-js/basePath">↗ basePath configuration</a></p>
<pre data-lang='ts title="next.config.ts"'><code>import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  basePath: '/my-subpath',
  // ...
}

export default nextConfig</code></pre>
<h3 id="handling-a-custom-service-worker">사용자 정의 <code>Service Worker</code> 처리</h3>
<p>CRA의 서비스 노동자 (예 : <code>create-react-app</code>)에서 <code>serviceWorker.js</code>을 사용하는 경우 다음 구문을 사용하여이 서비스 노동자를 등록 할 수 있습니다.</p>
<pre data-lang="ts"><code>await navigator.serviceWorker.register(new URL('../serviceWorker.js', import.meta.url), ...)</code></pre>
<p>Next.js로 <a href="#/docs/app/guides/progressive-web-apps">Progressive Web Applications (PWAs)</a>를 만드는 방법에 대해 자세히 알아보십시오.</p>
<h3 id="proxying-api-requests">API 요청 프록시</h3>
<p>CRA 앱이 <code>package.json</code>의 <code>proxy</code> 필드를 사용하여 백엔드 서버에 요청을 전달하면 <code>next.config.ts</code>의 Next.js 리쓰기로 이것을 복제할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/rewrites">↗ Next.js rewrites</a></p>
<pre data-lang='ts title="next.config.ts"'><code>import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://your-backend.com/:path*',
      },
    ]
  },
}</code></pre>
<h3 id="custom-webpack">Custom Webpack</h3>
<p>CRA의 사용자 정의 웹팩 또는 Babel 구성을 가지고 있다면, 다음을 확장할 수 있습니다.js의 구성은 <code>next.config.ts</code>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) =&gt; {
    // Modify the webpack config here
    return config
  },
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>--webpack</code>을 <code>dev</code> 스크립트에 추가하여 Webpack을 사용해야 합니다.</p>
</blockquote>
<h3 id="typescript-setup">TypeScript Setup</h3>
<p>Next.js는 <code>tsconfig.json</code>이 있는 경우 TypeScript를 자동으로 설정합니다. <code>next-env.d.ts</code>가 <code>tsconfig.json</code> <code>include</code> 배열에 나열된 것을 확인합니다.</p>
<pre data-lang="json"><code>{
  "include": ["next-env.d.ts", "app/**/*", "src/**/*"]
}</code></pre>
<h2 id="bundler-compatibility">Bundler 호환성</h2>
<p>React App을 작성하면 bundling을 위해 webpack을 사용합니다. Next.js는 이제 로컬 개발의 <a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack</a>에 기본적으로 기본값입니다.</p>
<pre data-lang="bash"><code>next dev  # Uses Turbopack by default</code></pre>
<p>Webpack을 대신 사용하려면 (CRA에 모방):</p>
<pre data-lang="bash"><code>next dev --webpack</code></pre>
<p>CRA에서 고급 웹팩 설정이 필요한 경우 사용자 정의 웹팩 구성을 제공 할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/webpack">↗ custom webpack configuration</a></p>
<h2 id="next-steps">다음 단계</h2>
<p>모든 것이 일한 경우, 이제는 Single-page 애플리케이션으로 실행되는 Next.js 애플리케이션을 실행합니다. 이제는 서버 측 렌더링 또는 파일 기반 라우팅과 같은 Next.js 기능을 레버리지는 없지만, 이제는 너무 증가 할 수 있습니다.</p>
<ul>
<li>React Router에서 Next.js 앱 라우터로 마이그레이션: <a href="#/docs/app">↗ Next.js App Router</a><ul>
<li>자동 코드 분할</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">서버 렌더링 스트리밍</a></li>
<li><a href="#/docs/app/getting-started/server-and-client-components">React Server 컴포넌트</a></li>
</ul>
</li>
<li><code>&lt;Image&gt;</code> 컴포넌트로 이미지를 최적화 <a href="#/docs/app/api-reference/components/image">↗ &lt;Image&gt; component</a></li>
<li><a href="#/docs/app/api-reference/components/font">next/font</a>로 글꼴 최적화</li>
<li><code>&lt;Script&gt;</code> 컴포넌트로 타사 스크립트를 최적화 <a href="#/docs/app/guides/scripts">↗ &lt;Script&gt; component</a></li>
<li>Next.js 권장 규칙과 함께 ESLint 사용 <a href="#/docs/app/api-reference/config/eslint#setup-eslint">↗ recommended rules</a></li>
</ul>
<blockquote>
<p><strong>Note:</strong></p>
<p>정적 내보내기 (<code>output: 'export'</code>)을 사용하여 현재 <code>useParams</code> 후크 또는 기타 서버 기능을 지원하지 않습니다. 다음 기능을 사용하기 위해 <code>output: 'export'</code>을 <code>next.config.ts</code>에서 제거하십시오. <a href="https://github.com/vercel/next.js/issues/54393">↗ does not currently support</a></p>
</blockquote>
`,
  en: `<p>This guide will help you migrate an existing Create React App (CRA) site to Next.js.</p>
<h2 id="why-switch">Why Switch?</h2>
<p>There are several reasons why you might want to switch from Create React App to Next.js:</p>
<h3 id="slow-initial-page-loading-time">Slow initial page loading time</h3>
<p>Create React App uses purely client-side rendering. Client-side only applications, also known as <a href="#/docs/app/guides/single-page-applications">single-page applications (SPAs)</a>, often experience slow initial page loading time. This happens due to a couple of reasons:</p>
<ol>
<li>The browser needs to wait for the React code and your entire application bundle to download and run before your code is able to send requests to load data.</li>
<li>Your application code grows with every new feature and dependency you add.</li>
</ol>
<h3 id="no-automatic-code-splitting">No automatic code splitting</h3>
<p>The previous issue of slow loading times can be somewhat mitigated with code splitting. However, if you try to do code splitting manually, you can inadvertently introduce network waterfalls. Next.js provides automatic code splitting and tree-shaking built into its router and build pipeline.</p>
<h3 id="network-waterfalls">Network waterfalls</h3>
<p>A common cause of poor performance occurs when applications make sequential client-server requests to fetch data. One pattern for data fetching in a <a href="#/docs/app/guides/single-page-applications">SPA</a> is to render a placeholder, and then fetch data after the component has mounted. Unfortunately, a child component can only begin fetching data after its parent has finished loading its own data, resulting in a “waterfall” of requests.</p>
<p>While client-side data fetching is supported in Next.js, Next.js also lets you move data fetching to the server. This often eliminates client-server waterfalls altogether.</p>
<h3 id="fast-and-intentional-loading-states">Fast and intentional loading states</h3>
<p>With built-in support for <a href="#/docs/app/getting-started/linking-and-navigating#streaming">streaming through React Suspense</a>, you can define which parts of your UI load first and in what order, without creating network waterfalls.</p>
<p>This enables you to build pages that are faster to load and eliminate <a href="https://vercel.com/blog/how-core-web-vitals-affect-seo">layout shifts</a>.</p>
<h3 id="choose-the-data-fetching-strategy">Choose the data fetching strategy</h3>
<p>Depending on your needs, Next.js allows you to choose your data fetching strategy on a page or component-level basis. For example, you could fetch data from your CMS and render blog posts at build time (SSG) for quick load speeds, or fetch data at request time (SSR) when necessary.</p>
<h3 id="proxy">Proxy</h3>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">Next.js Proxy</a> allows you to run code on the server before a request is completed. For instance, you can avoid a flash of unauthenticated content by redirecting a user to a login page in the proxy for authenticated-only pages. You can also use it for features like A/B testing, experimentation, and <a href="#/docs/app/guides/internationalization">internationalization</a>.</p>
<h3 id="built-in-optimizations">Built-in Optimizations</h3>
<p><a href="#/docs/app/api-reference/components/image">Images</a>, <a href="#/docs/app/api-reference/components/font">fonts</a>, and <a href="#/docs/app/guides/scripts">third-party scripts</a> often have a large impact on an application’s performance. Next.js includes specialized components and APIs that automatically optimize them for you.</p>
<h2 id="migration-steps">Migration Steps</h2>
<p>Our goal is to get a working Next.js application as quickly as possible so that you can then adopt Next.js features incrementally. To begin with, we’ll treat your application as a purely client-side application (<a href="#/docs/app/guides/single-page-applications">SPA</a>) without immediately replacing your existing router. This reduces complexity and merge conflicts.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>If you are using advanced CRA configurations such as a custom <code>homepage</code> field in your <code>package.json</code>, a custom service worker, or specific Babel/webpack tweaks, please see the <strong>Additional Considerations</strong> section at the end of this guide for tips on replicating or adapting these features in Next.js.</p>
</blockquote>
<h3 id="step-1-install-the-nextjs-dependency">Step 1: Install the Next.js Dependency</h3>
<p>Install Next.js in your existing project:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest</code></pre>
<h3 id="step-2-create-the-nextjs-configuration-file">Step 2: Create the Next.js Configuration File</h3>
<p>Create a <code>next.config.ts</code> at the root of your project (same level as your <code>package.json</code>). This file holds your <a href="#/docs/app/api-reference/config/next-config-js">Next.js configuration options</a>.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export', // Outputs a Single-Page Application (SPA)
  distDir: 'build', // Changes the build output directory to \`build\`
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>Using <code>output: 'export'</code> means you’re doing a static export. You will <strong>not</strong> have access to server-side features like SSR or APIs. You can remove this line to leverage Next.js server features.</p>
</blockquote>
<h3 id="step-3-create-the-root-layout">Step 3: Create the Root Layout</h3>
<p>A Next.js <a href="#/docs/app">App Router</a> application must include a <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a> file, which is a <a href="#/docs/app/getting-started/server-and-client-components">React Server Component</a> that will wrap all your pages.</p>
<p>The closest equivalent of the root layout file in a CRA application is <code>public/index.html</code>, which includes your <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, and <code>&lt;body&gt;</code> tags.</p>
<ol>
<li>Create a new <code>app</code> directory inside your <code>src</code> folder (or at your project root if you prefer <code>app</code> at the root).</li>
<li>Inside the <code>app</code> directory, create a <code>layout.tsx</code> (or <code>layout.js</code>) file:</li>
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
<p>Now copy the content of your old <code>index.html</code> into this <code>&lt;RootLayout&gt;</code> component. Replace <code>body div#root</code> (and <code>body noscript</code>) with <code>&lt;div id="root"&gt;{children}&lt;/div&gt;</code>.</p>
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
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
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
        &lt;meta charset="UTF-8" /&gt;
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js ignores CRA’s <code>public/manifest.json</code>, additional iconography, and <a href="#/docs/app/guides/testing">testing configuration</a> by default. If you need these, Next.js has support with its <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a> and <a href="#/docs/app/guides/testing">Testing</a> setup.</p>
</blockquote>
<h3 id="step-4-metadata">Step 4: Metadata</h3>
<p>Next.js automatically includes the <code>&lt;meta charset="UTF-8" /&gt;</code> and <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;</code> tags, so you can remove them from <code>&lt;head&gt;</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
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
        &lt;link rel="icon" href="%PUBLIC_URL%/favicon.ico" /&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Any <a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">metadata files</a> such as <code>favicon.ico</code>, <code>icon.png</code>, <code>robots.txt</code> are automatically added to the application <code>&lt;head&gt;</code> tag as long as you have them placed into the top level of the <code>app</code> directory. After moving <a href="#/docs/app/getting-started/metadata-and-og-images#file-based-metadata">all supported files</a> into the <code>app</code> directory you can safely delete their <code>&lt;link&gt;</code> tags:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;head&gt;
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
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
        &lt;title&gt;React App&lt;/title&gt;
        &lt;meta name="description" content="Web site created..." /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;div id="root"&gt;{children}&lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Finally, Next.js can manage your last <code>&lt;head&gt;</code> tags with the <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>. Move your final metadata info into an exported <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-object"><code>metadata</code> object</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'React App',
  description: 'Web site created with Next.js.',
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
  title: 'React App',
  description: 'Web site created with Next.js.',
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
<p>With the above changes, you shifted from declaring everything in your <code>index.html</code> to using Next.js' convention-based approach built into the framework (<a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>). This approach enables you to more easily improve your SEO and web shareability of your pages.</p>
<h3 id="step-5-styles">Step 5: Styles</h3>
<p>Like CRA, Next.js supports <a href="#/docs/app/getting-started/css#css-modules">CSS Modules</a> out of the box. It also supports <a href="#/docs/app/getting-started/css#global-css">global CSS imports</a>.</p>
<p>If you have a global CSS file, import it into your <code>app/layout.tsx</code>:</p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import '../index.css'

export const metadata = {
  title: 'React App',
  description: 'Web site created with Next.js.',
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
<p>If you're using Tailwind CSS, see our <a href="#/docs/app/getting-started/css#tailwind-css">installation docs</a>.</p>
<h3 id="step-6-create-the-entrypoint-page">Step 6: Create the Entrypoint Page</h3>
<p>Create React App uses <code>src/index.tsx</code> (or <code>index.js</code>) as the entry point. In Next.js (App Router), each folder inside the <code>app</code> directory corresponds to a route, and each folder should have a <code>page.tsx</code>.</p>
<p>Since we want to keep the app as an SPA for now and intercept <strong>all</strong> routes, we’ll use an <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">optional catch-all route</a>.</p>
<ol>
<li><strong>Create a <code>[[...slug]]</code> directory inside <code>app</code>.</strong></li>
</ol>
<pre data-lang="bash"><code>app
 ┣ [[...slug]]
 ┃ ┗ page.tsx
 ┣ layout.tsx</code></pre>
<ol start="2">
<li><strong>Add the following to <code>page.tsx</code></strong>:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return '...' // We'll update this
}</code></pre>
<p>This tells Next.js to generate a single route for the empty slug (<code>/</code>), effectively mapping <strong>all</strong> routes to the same page. This page is a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>, prerendered into static HTML.</p>
<h3 id="step-7-add-a-client-only-entrypoint">Step 7: Add a Client-Only Entrypoint</h3>
<p>Next, we’ll embed your CRA’s root App component inside a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a> so that all logic remains client-side. If this is your first time using Next.js, it's worth knowing that Client Components (by default) are still prerendered on the server. You can think about them as having the additional capability of running client-side JavaScript.</p>
<p>Create a <code>client.tsx</code> (or <code>client.js</code>) in <code>app/[[...slug]]/</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/client.tsx"'><code>'use client'

import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/client.js"'><code>'use client'

import dynamic from 'next/dynamic'

const App = dynamic(() =&gt; import('../../App'), { ssr: false })

export function ClientOnly() {
  return &lt;App /&gt;
}</code></pre>
<ul>
<li>The <code>'use client'</code> directive makes this file a <strong>Client Component</strong>.</li>
<li>The <code>dynamic</code> import with <code>ssr: false</code> disables server-side rendering for the <code>&lt;App /&gt;</code> component, making it truly client-only (SPA).</li>
</ul>
<p>Now update your <code>page.tsx</code> (or <code>page.js</code>) to use your new component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[[...slug]]/page.tsx"'><code>import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[[...slug]]/page.js"'><code>import { ClientOnly } from './client'

export function generateStaticParams() {
  return [{ slug: [''] }]
}

export default function Page() {
  return &lt;ClientOnly /&gt;
}</code></pre>
<h3 id="step-8-update-static-image-imports">Step 8: Update Static Image Imports</h3>
<p>In CRA, importing an image file returns its public URL as a string:</p>
<pre data-lang="tsx"><code>import image from './img.png'

export default function App() {
  return &lt;img src={image} /&gt;
}</code></pre>
<p>With Next.js, static image imports return an object. The object can then be used directly with the Next.js <a href="#/docs/app/api-reference/components/image"><code>&lt;Image&gt;</code> component</a>, or you can use the object's <code>src</code> property with your existing <code>&lt;img&gt;</code> tag.</p>
<p>The <code>&lt;Image&gt;</code> component has the added benefits of <a href="#/docs/app/api-reference/components/image">automatic image optimization</a>. The <code>&lt;Image&gt;</code> component automatically sets the <code>width</code> and <code>height</code> attributes of the resulting <code>&lt;img&gt;</code> based on the image's dimensions. This prevents layout shifts when the image loads. However, this can cause issues if your app contains images with only one of their dimensions being styled without the other styled to <code>auto</code>. When not styled to <code>auto</code>, the dimension will default to the <code>&lt;img&gt;</code> dimension attribute's value, which can cause the image to appear distorted.</p>
<p>Keeping the <code>&lt;img&gt;</code> tag will reduce the amount of changes in your application and prevent the above issues. You can then optionally later migrate to the <code>&lt;Image&gt;</code> component to take advantage of optimizing images by <a href="#/docs/app/api-reference/components/image#loader">configuring a loader</a>, or moving to the default Next.js server which has automatic image optimization.</p>
<p><strong>Convert absolute import paths for images imported from <code>/public</code> into relative imports:</strong></p>
<pre data-lang="tsx"><code>// Before
import logo from '/logo.png'

// After
import logo from '../public/logo.png'</code></pre>
<p><strong>Pass the image <code>src</code> property instead of the whole image object to your <code>&lt;img&gt;</code> tag:</strong></p>
<pre data-lang="tsx"><code>// Before
&lt;img src={logo} /&gt;

// After
&lt;img src={logo.src} /&gt;</code></pre>
<p>Alternatively, you can reference the public URL for the image asset based on the filename. For example, <code>public/logo.png</code> will serve the image at <code>/logo.png</code> for your application, which would be the <code>src</code> value.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>If you're using TypeScript, you might encounter type errors when accessing the <code>src</code> property. To fix them, you need to add <code>next-env.d.ts</code> to the <a href="https://www.typescriptlang.org/tsconfig#include"><code>include</code> array</a> of your <code>tsconfig.json</code> file. Next.js will automatically generate this file when you run your application on step 9.</p>
</blockquote>
<h3 id="step-9-migrate-environment-variables">Step 9: Migrate Environment Variables</h3>
<p>Next.js supports <a href="#/docs/app/guides/environment-variables">environment variables</a> similarly to CRA but <strong>requires</strong> a <code>NEXT_PUBLIC_</code> prefix for any variable you want to expose in the browser.</p>
<p>The main difference is the prefix used to expose environment variables on the client-side. Change all environment variables with the <code>REACT_APP_</code> prefix to <code>NEXT_PUBLIC_</code>.</p>
<h3 id="step-10-update-scripts-in-packagejson">Step 10: Update Scripts in <code>package.json</code></h3>
<p>Update your <code>package.json</code> scripts to use Next.js commands. Also, add <code>.next</code> and <code>next-env.d.ts</code> to your <code>.gitignore</code>:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "npx serve@latest ./build"
  }
}</code></pre>
<pre data-lang='txt title=".gitignore"'><code># ...
.next
next-env.d.ts</code></pre>
<p>Now you can run:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev</code></pre>
<p>Open <a href="http://localhost:3000">http://localhost:3000</a>. You should see your application now running on Next.js (in SPA mode).</p>
<h3 id="step-11-clean-up">Step 11: Clean Up</h3>
<p>You can now remove artifacts that are specific to Create React App:</p>
<ul>
<li><code>public/index.html</code></li>
<li><code>src/index.tsx</code></li>
<li><code>src/react-app-env.d.ts</code></li>
<li>The <code>reportWebVitals</code> setup</li>
<li>The <code>react-scripts</code> dependency (uninstall it from <code>package.json</code>)</li>
</ul>
<h2 id="additional-considerations">Additional Considerations</h2>
<h3 id="using-a-custom-homepage-in-cra">Using a Custom <code>homepage</code> in CRA</h3>
<p>If you used the <code>homepage</code> field in your CRA <code>package.json</code> to serve the app under a specific subpath, you can replicate that in Next.js using the <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code> configuration</a> in <code>next.config.ts</code>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  basePath: '/my-subpath',
  // ...
}

export default nextConfig</code></pre>
<h3 id="handling-a-custom-service-worker">Handling a Custom <code>Service Worker</code></h3>
<p>If you used CRA’s service worker (e.g., <code>serviceWorker.js</code> from <code>create-react-app</code>), you can register this service worker using the following syntax:</p>
<pre data-lang="ts"><code>await navigator.serviceWorker.register(new URL('../serviceWorker.js', import.meta.url), ...)</code></pre>
<p>Learn more about how to create <a href="#/docs/app/guides/progressive-web-apps">Progressive Web Applications (PWAs)</a> with Next.js.</p>
<h3 id="proxying-api-requests">Proxying API Requests</h3>
<p>If your CRA app used the <code>proxy</code> field in <code>package.json</code> to forward requests to a backend server, you can replicate this with <a href="#/docs/app/api-reference/config/next-config-js/rewrites">Next.js rewrites</a> in <code>next.config.ts</code>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://your-backend.com/:path*',
      },
    ]
  },
}</code></pre>
<h3 id="custom-webpack">Custom Webpack</h3>
<p>If you had a custom webpack or Babel configuration in CRA, you can extend Next.js’s config in <code>next.config.ts</code>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) =&gt; {
    // Modify the webpack config here
    return config
  },
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>This will require using Webpack by adding <code>--webpack</code> to your <code>dev</code> script.</p>
</blockquote>
<h3 id="typescript-setup">TypeScript Setup</h3>
<p>Next.js automatically sets up TypeScript if you have a <code>tsconfig.json</code>. Make sure <code>next-env.d.ts</code> is listed in your <code>tsconfig.json</code> <code>include</code> array:</p>
<pre data-lang="json"><code>{
  "include": ["next-env.d.ts", "app/**/*", "src/**/*"]
}</code></pre>
<h2 id="bundler-compatibility">Bundler Compatibility</h2>
<p>Create React App uses webpack for bundling. Next.js now defaults to <a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack</a> for faster local development:</p>
<pre data-lang="bash"><code>next dev  # Uses Turbopack by default</code></pre>
<p>To use Webpack instead (similar to CRA):</p>
<pre data-lang="bash"><code>next dev --webpack</code></pre>
<p>You can still provide a <a href="#/docs/app/api-reference/config/next-config-js/webpack">custom webpack configuration</a> if you need to migrate advanced webpack settings from CRA.</p>
<h2 id="next-steps">Next Steps</h2>
<p>If everything worked, you now have a functioning Next.js application running as a single-page application. You aren’t yet leveraging Next.js features like server-side rendering or file-based routing, but you can now do so incrementally:</p>
<ul>
<li><strong>Migrate from React Router</strong> to the <a href="#/docs/app">Next.js App Router</a> for:<ul>
<li>Automatic code splitting</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">Streaming server rendering</a></li>
<li><a href="#/docs/app/getting-started/server-and-client-components">React Server Components</a></li>
</ul>
</li>
<li><strong>Optimize images</strong> with the <a href="#/docs/app/api-reference/components/image"><code>&lt;Image&gt;</code> component</a></li>
<li><strong>Optimize fonts</strong> with <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a></li>
<li><strong>Optimize third-party scripts</strong> with the <a href="#/docs/app/guides/scripts"><code>&lt;Script&gt;</code> component</a></li>
<li><strong>Enable ESLint</strong> with Next.js <a href="#/docs/app/api-reference/config/eslint#setup-eslint">recommended rules</a></li>
</ul>
<blockquote>
<p><strong>Note:</strong></p>
<p>Using a static export (<code>output: 'export'</code>) <a href="https://github.com/vercel/next.js/issues/54393">does not currently support</a> the <code>useParams</code> hook or other server features. To use all Next.js features, remove <code>output: 'export'</code> from your <code>next.config.ts</code>.</p>
</blockquote>
`
})
