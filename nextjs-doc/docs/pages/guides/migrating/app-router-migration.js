registerDocument("/docs/pages/guides/migrating/app-router-migration", {
  ko: `<p>이 가이드는 당신을 도울 것입니다:</p>
<ul>
<li><a href="#/docs/pages/guides/migrating/app-router-migration#nextjs-version">버전 12에서 버전 13로 Next.js 애플리케이션을 업데이트하십시오.</a></li>
<li><code>pages</code>과 <code>app</code> 디렉터리 모두에서 작업하는 업그레이드 기능 <a href="#/docs/pages/guides/migrating/app-router-migration#upgrading-new-features">↗ 페이지와 앱 디렉터리 모두에서 작업하는 업그레이드 기능</a></li>
<li><code>pages</code>에서 <code>app</code>로 기존 애플리케이션을 마이그레이션 <a href="#/docs/pages/guides/migrating/app-router-migration#migrating-from-pages-to-app">↗ App에 페이지에서 기존 애플리케이션을 마이그레이션</a></li>
</ul>
<h2 id="upgrading">업그레이드</h2>
<h3 id="nodejs-version">Node.js 버전</h3>
<p>Node.js 버전은 이제 v18.17입니다. 자세한 내용은 Node.js 문서를 참조하십시오. <a href="https://nodejs.org/docs/latest-v18.x/api/">↗ Node.js documentation</a></p>
<h3 id="nextjs-version">Next.js 버전</h3>
<p>Next.js 버전 13로 업데이트하려면 다음과 같은 명령을 사용하여 선호된 패키지 관리자를 사용하여 실행하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest</code></pre>
<h3 id="eslint-version">ESLint 버전</h3>
<p>ESLint를 사용한다면 ESLint 버전을 업그레이드해야 합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D eslint-config-next@latest</code></pre>
<blockquote>
<p>알아 두기</p>
<p>ESLint가 영향을 받기 위해 VS Code에서 ESLint 서버를 다시 시작할 수 있습니다. 명령 Palette (<code>cmd+shift+p</code> Mac; <code>ctrl+shift+p</code> Windows)을 열고 <code>ESLint: Restart ESLint Server</code>를 검색하십시오.</p>
</blockquote>
<h2 id="next-steps">다음 단계</h2>
<p>업데이트 된 후 다음 단계를 위해 다음 섹션을 참조하십시오.</p>
<ul>
<li>새로운 기능을 업그레이드: 향상된 이미지 및 링크 컴포넌트와 같은 새로운 기능으로 업그레이드하는 데 도움이되는 가이드. <a href="#/docs/pages/guides/migrating/app-router-migration#upgrading-new-features">↗ Upgrade new features</a></li>
<li><code>pages</code>에서 <code>app</code> 디렉터리로 마이그레이션: <code>pages</code>에서 <code>app</code> 디렉터리로 마이그레이션하는 데 도움이 단계별 가이드. <a href="#/docs/pages/guides/migrating/app-router-migration#migrating-from-pages-to-app">↗ Migrate from the pages to app directory</a></li>
</ul>
<h2 id="upgrading-new-features">새로운 기능 향상</h2>
<p>Next.js 13은 새로운 기능 및 컨벤션과 새로운 앱 라우터를 도입했습니다. 새로운 라우터는 <code>app</code> 디렉터리 및 <code>pages</code> 디렉터리와 공동 제작자에서 사용할 수 있습니다. <a href="#/docs/app">↗ App Router</a></p>
<p>Next.js 13에 업그레이드는 App Router를 사용하지 않습니다. 업데이트된 이미지 컴포넌트, 링크 컴포넌트, 스크립트 컴포넌트 및 글꼴 최적화와 같은 디렉터리 모두에서 작업하는 새로운 기능으로 <code>pages</code>을 계속 사용할 수 있습니다. <a href="#/docs/pages/guides/migrating/app-router-migration#image-component">↗ Image component</a> <a href="#/docs/pages/guides/migrating/app-router-migration#link-component">↗ Link component</a> <a href="#/docs/pages/guides/migrating/app-router-migration#script-component">↗ Script component</a> <a href="#/docs/pages/guides/migrating/app-router-migration#font-optimization">↗ Font optimization</a></p>
<h3 id="image-component"><code>&lt;Image/&gt;</code> 부품</h3>
<p>Next.js 12는 이미지 컴포넌트에 새로운 개선을 임시 가져오기: <code>next/future/image</code>. 이 개선은 더 적은 클라이언트 측 자바 스크립트, 확장 및 스타일 이미지, 더 나은 접근성, 그리고 기본 브라우저 지연 로딩에 쉽게 방법을 포함.</p>
<p>버전 13, 이 새로운 행동은 이제 <code>next/image</code>의 기본입니다.</p>
<p>새로운 이미지 컴포넌트에 마이그레이션하는 데 도움이되는 두 가지 코드가 있습니다.</p>
<ul>
<li><code>next-image-to-legacy-image</code> 코모드: 안전하고 자동 <code>next/image</code> 가져 오기 <code>next/legacy/image</code>를 변경합니다. 기존 컴포넌트는 동일한 동작을 유지할 것입니다. <a href="#/docs/app/guides/upgrading/codemods#next-image-to-legacy-image">↗ next-image-to-legacy-image codemod</a></li>
<li><a href="#/docs/app/guides/upgrading/codemods#next-image-experimental">next-image-experimental codemod</a>: Dangerously는 인라인 스타일을 추가하고 사용하지 않는 props를 제거합니다. 이것은 기존 컴포넌트의 동작을 새로운 기본과 일치시키기 위해 변경합니다. 이 코드를 사용하기 위해서는 먼저 <code>next-image-to-legacy-image</code> codemod를 실행해야 합니다.</li>
</ul>
<h3 id="link-component"><code>&lt;Link&gt;</code> 부품</h3>
<p><a href="#/docs/app/api-reference/components/link">&lt;Link&gt; 컴포넌트</a>는 더 이상 수동으로 <code>&lt;a&gt;</code> 태그를 children로 추가해야 합니다. 이 동작은 버전 12.2의 실험 옵션으로 추가되었으며 이제 기본값입니다. Next.js 13, <code>&lt;Link&gt;</code>은 항상 <code>&lt;a&gt;</code>를 렌더링하고 밑으로 태그로 props를 전달할 수 있습니다. <a href="https://nextjs.org/blog/next-12-2">↗ version 12.2</a></p>
<p>예를 들어</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

// Next.js 12: \`&lt;a&gt;\` has to be nested otherwise it's excluded
&lt;Link href="/about"&gt;
  &lt;a&gt;About&lt;/a&gt;
&lt;/Link&gt;

// Next.js 13: \`&lt;Link&gt;\` always renders \`&lt;a&gt;\` under the hood
&lt;Link href="/about"&gt;
  About
&lt;/Link&gt;</code></pre>
<p>Next.js 13,에 링크를 업그레이드하려면 <a href="#/docs/app/guides/upgrading/codemods#new-link">new-link codemod</a>를 사용할 수 있습니다.</p>
<h3 id="script-component"><code>&lt;Script&gt;</code> 부품</h3>
<p><a href="#/docs/app/api-reference/components/script">next/script</a>의 동작은 <code>pages</code> 및 <code>app</code> 모두 지원하도록 업데이트되었지만, 약간의 변경은 원활한 마이그레이션을 보장하기 위해 만들어졌습니다.</p>
<ul>
<li>이전에 포함 된 모든 이전의 스크립트를 이동합니다 <code>_document.js</code>는 <code>app/layout.tsx</code> 또는 <code>app/[locale]/layout.tsx</code>와 같은 루트 레이아웃에. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></li>
<li>실험 <code>worker</code> 전략은 <code>app</code> 및 스크립트에서 작동하지 않습니다. 이 전략으로 정의되거나 다른 전략을 사용하도록 수정해야 합니다. (예 : <code>lazyOnload</code>).</li>
<li><code>onLoad</code>, <code>onReady</code> 및 <code>onError</code> 핸들러는 서버 컴포넌트에서 작동하지 않으므로 클라이언트 컴포넌트로 이동하거나 altogether를 제거하십시오. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></li>
</ul>
<h3 id="font-optimization">글꼴 최적화</h3>
<p>이전, Next.js는 글꼴 CSS를 인라인으로 글꼴을 최적화 할 수 있도록 도와줍니다. 버전 13은 새로운 <a href="#/docs/app/api-reference/components/font">next/font</a> 모듈을 도입하여 글꼴 로딩 경험을 사용자 정의 할 수 있는 기능을 제공하며 여전히 훌륭한 성능과 프라이버시를 보장합니다. <code>next/font</code>은 <code>pages</code> 및 <code>app</code> 디렉터리 모두에서 지원됩니다. <a href="#/docs/app/api-reference/components/font">↗ inlining font CSS</a></p>
<p>CSS를 <code>pages</code>에서 여전히 작동하지만 <code>app</code>에서 작동하지 않습니다. 대신 <a href="#/docs/app/api-reference/components/font">next/font</a>을 사용해야 합니다. <a href="#/docs/app/api-reference/components/font">↗ inlining CSS</a></p>
<p><code>next/font</code>을 사용하는 방법을 배우는 <a href="#/docs/app/api-reference/components/font">글꼴 최적화</a> 페이지를 참조하십시오.</p>
<h2 id="migrating-from-pages-to-app"><code>pages</code>에서 <code>app</code>로 마이그레이션</h2>
<blockquote>
<p>😀 시계</p>
<p>App Router → YouTube (16 분)를 어떻게 통합하는지 알아보세요. <a href="https://www.youtube.com/watch?v=YQMSietiFm0">↗ YouTube (16 minutes)</a></p>
</blockquote>
<p>App Router로 이동하면 Next.js가 Server Components, Suspense 등과 같은 최고를 구축하는 React 기능을 사용하여 첫 번째 시간일 수 있습니다. 새로운 Next.js 기능과 함께 특별한 파일과 레이아웃과 같은 마이그레이션은 새로운 개념, 정신 모델, 학습의 행동 변화가 의미한다. <a href="#/docs/app/api-reference/file-conventions">↗ special files</a> <a href="#/docs/app/api-reference/file-conventions/layout">↗ layouts</a></p>
<p>이 업데이트의 결합 복잡성을 줄여주고 마이그레이션을 더 작은 단계로 끊어지게 합니다. <code>app</code> 디렉터리는 <code>pages</code> 디렉터리와 동시에 작동하도록 의도적으로 설계되어 incremental 페이지by-page 마이그레이션을 허용합니다.</p>
<ul>
<li><code>app</code> 디렉터리는 배열된 경로와 레이아웃을 지원합니다. 자세히 알아보기. <a href="#/docs/app/getting-started/layouts-and-pages">↗ 더 알아보기</a></li>
<li>경로를 정의하고 특별한 <code>page.js</code> 파일을 정의하는 배열 폴더를 사용하여 경로 세그먼트를 공개적으로 접근 할 수 있습니다. <a href="#/docs/pages/guides/migrating/app-router-migration#step-4-migrating-pages">더 알아보기</a>.</li>
<li>특수 파일 컨벤션은 각 경로 세그먼트에 대한 UI를 만들 수 있습니다. 가장 일반적인 특수 파일은 <code>page.js</code> 및 <code>layout.js</code>입니다. <a href="#/docs/app/api-reference/file-conventions">↗ Special file conventions</a><ul>
<li><code>page.js</code>을 사용하여 UI를 고유하게 경로를 정의합니다.</li>
<li><code>layout.js</code>을 사용하여 여러 루트에서 공유되는 UI를 정의합니다.</li>
<li><code>.js</code>, <code>.jsx</code> 또는 <code>.tsx</code> 파일 확장은 특수 파일에 사용할 수 있습니다.</li>
</ul>
</li>
<li>컴포넌트, 스타일, 테스트, 그리고 더 많은 <code>app</code> 디렉터리에 다른 파일을 찾을 수 있습니다. 자세히 알아보기. <a href="#/docs/app">↗ 더 알아보기</a></li>
<li><code>getServerSideProps</code> 및 <code>getStaticProps</code> 같은 데이터 fetching 기능은 <code>app</code> 내부의 새로운 API로 대체되었습니다. <code>getStaticPaths</code>는 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>로 대체되었습니다. <a href="#/docs/app/getting-started/fetching-data">↗ a new API</a></li>
<li><code>pages/_app.js</code>과 <code>pages/_document.js</code>는 단일 <code>app/layout.js</code> 루트 레이아웃으로 교체되었습니다. 자세히 알아보기. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ 더 알아보기</a></li>
<li><code>pages/_error.js</code>은 더 많은 과립 <code>error.js</code> 특수 파일로 대체되었습니다. 자세히 알아보기. <a href="#/docs/app/getting-started/error-handling">↗ 더 알아보기</a></li>
<li><code>pages/404.js</code>은 <a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a> 파일로 대체되었습니다.</li>
<li><code>pages/api/*</code> API 루트는 <a href="#/docs/app/api-reference/file-conventions/route">route.js</a> (Route Handler) 특수 파일로 대체되었습니다.</li>
</ul>
<h3 id="step-1-creating-the-app-directory">단계 1: <code>app</code> 디렉터리 만들기</h3>
<p>최신 Next.js 버전 업데이트 (필수 13.4 또는 더 큰):</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest</code></pre>
<p>그런 다음 프로젝트의 루트에서 새로운 <code>app</code> 디렉터리를 만듭니다 (또는 <code>src/</code> 디렉터리).</p>
<h3 id="step-2-creating-a-root-layout">2단계: 루트 레이아웃 만들기</h3>
<p><code>app</code> 디렉터리 내부의 새로운 <code>app/layout.tsx</code> 파일을 만듭니다. <code>app</code> 내부의 모든 경로에 적용 할 수 있는 루트 레이아웃입니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ul>
<li><code>app</code> 디렉터리는 루트 레이아웃을 포함해야 합니다.</li>
<li>root layout은 <code>&lt;html&gt;</code>, <code>&lt;body&gt;</code> 태그를 정의해야 합니다. Next.js가 자동으로 생성되지 않습니다.</li>
<li>루트 레이아웃은 <code>pages/_app.tsx</code> 및 <code>pages/_document.tsx</code> 파일을 대체합니다.</li>
<li><code>.js</code>, <code>.jsx</code> 또는 <code>.tsx</code> 확장은 레이아웃 파일에 사용할 수 있습니다.</li>
</ul>
<p><code>&lt;head&gt;</code> HTML 요소를 관리하려면 내장 SEO 지원을 사용할 수 있습니다. <a href="#/docs/app/getting-started/metadata-and-og-images">↗ built-in SEO support</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Welcome to Next.js',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Home',
  description: 'Welcome to Next.js',
}</code></pre>
<h4 id="migrating-_documentjs-and-_appjs"><code>_document.js</code> 및 <code>_app.js</code> 마이그레이션</h4>
<p>기존 <code>_app</code> 또는 <code>_document</code> 파일이 있는 경우, 루트 레이아웃(<code>app/layout.tsx</code>)에 내용(예: 글로벌 스타일)을 복사할 수 있습니다. <code>app/layout.tsx</code>의 스타일은 <code>pages/*</code>에 적용되지 않습니다. <code>_app</code>/<code>_document</code>를 유지해야 하며 <code>pages/*</code> 경로를 끊기지 않도록 하려고 합니다. 완전히 마이그레이션되면, 당신은 안전하게 삭제할 수 있습니다.</p>
<p>React Context 공급자를 사용하는 경우 클라이언트 컴포넌트로 이동해야 합니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></p>
<h4 id="migrating-the-getlayout-pattern-to-layouts-optional"><code>getLayout()</code> 패턴을 레이아웃(선택)로 마이그레이션</h4>
<p>Next.js는 <code>pages</code> 디렉터리의 페이지 레이아웃을 달성하기 위해 페이지 컴포넌트를 추가하는 것을 권장합니다. 이 패턴은 <code>app</code> 디렉터리의 배열 레이아웃에 대한 기본 지원으로 대체 될 수 있습니다. <a href="#/docs/pages/building-your-application/routing/pages-and-layouts#layout-pattern">↗ property to Page components</a> <a href="#/docs/app/api-reference/file-conventions/layout">↗ nested layouts</a></p>
<p>전후와 예시</p>
<p>이전</p>
<pre data-lang='jsx title="components/DashboardLayout.js"'><code>export default function DashboardLayout({ children }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;My Dashboard&lt;/h2&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx title="pages/dashboard/index.js"'><code>import DashboardLayout from '../components/DashboardLayout'

export default function Page() {
  return &lt;p&gt;My Page&lt;/p&gt;
}

Page.getLayout = function getLayout(page) {
  return &lt;DashboardLayout&gt;{page}&lt;/DashboardLayout&gt;
}</code></pre>
<p>후</p>
<ul>
<li><p><code>pages/dashboard/index.js</code>의 <code>Page.getLayout</code> 속성을 제거하고 <code>app</code> 디렉터리에 페이지를 마이그레이션하기위한 단계를 따르십시오. <a href="#/docs/pages/guides/migrating/app-router-migration#step-4-migrating-pages">↗ steps for migrating pages</a></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>export default function Page() {
  return &lt;p&gt;My Page&lt;/p&gt;
}</code></pre>
</li>
<li><p><code>DashboardLayout</code>의 내용을 <code>pages</code> 디렉터리 동작을 유지하도록 새로운 클라이언트 컴포넌트로 이동합니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></p>
<pre data-lang='jsx title="app/dashboard/DashboardLayout.js"'><code>'use client' // this directive should be at top of the file, before any imports.

// This is a Client Component
export default function DashboardLayout({ children }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;My Dashboard&lt;/h2&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
</li>
<li><p><code>DashboardLayout</code>을 <code>app</code> 디렉터리에 새 <code>layout.js</code> 파일로 가져 오기.</p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import DashboardLayout from './DashboardLayout'

// This is a Server Component
export default function Layout({ children }) {
  return &lt;DashboardLayout&gt;{children}&lt;/DashboardLayout&gt;
}</code></pre>
</li>
<li><p><code>DashboardLayout.js</code>(Client Component)의 비동기 부품을 <code>layout.js</code>(Server Component)로 축소하여 컴포넌트 JavaScript의 양을 줄 수 있습니다.</p>
</li>
</ul>
<h3 id="step-3-migrating-nexthead">단계 3: <code>next/head</code> 마이그레이션</h3>
<p><code>pages</code> 디렉터리에서 <code>next/head</code> React 컴포넌트는 <code>title</code> 및 <code>meta</code>와 같은 <code>&lt;head&gt;</code> HTML 요소를 관리하는 데 사용됩니다. <code>app</code> 디렉터리에서 <code>next/head</code>는 새로운 내장 SEO 지원으로 대체됩니다. <a href="#/docs/app/getting-started/metadata-and-og-images">↗ built-in SEO support</a></p>
<p><strong>Before:</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Head from 'next/head'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
      &lt;/Head&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Head from 'next/head'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
      &lt;/Head&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>After:</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Page Title',
}

export default function Page() {
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export const metadata = {
  title: 'My Page Title',
}

export default function Page() {
  return '...'
}</code></pre>
<p>모든 메타데이터 옵션을 참조하십시오. <a href="#/docs/app/api-reference/functions/generate-metadata">↗ See all metadata options</a></p>
<h3 id="step-4-migrating-pages">4 단계 : 마이그레이션 페이지</h3>
<ul>
<li><code>app</code> 디렉터리의 페이지는 Server 컴포넌트입니다. <code>pages</code> 디렉터리에서 <code>pages</code> 디렉터리와 다릅니다. <a href="#/docs/app">↗ app directory</a> <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트</a> <a href="#/docs/app/getting-started/server-and-client-components">↗ 클라이언트 컴포넌트</a></li>
<li><a href="#/docs/app/getting-started/fetching-data">Data fetching</a>은 <code>app</code>에서 변경되었습니다. <code>getServerSideProps</code>, <code>getStaticProps</code> 및 <code>getInitialProps</code>는 단순 API로 대체되었습니다.</li>
<li><code>app</code> 디렉터리는 경로와 특수 <code>page.js</code> 파일을 정의하는 배열 폴더를 사용하여 공개적으로 접근 할 수 있습니다.</li>
<li><table>
<thead>
<tr>
<th><code>pages</code> 디렉터리</th>
<th><code>app</code> 디렉터리</th>
<th>경로</th>
</tr>
</thead>
<tbody><tr>
<td><code>index.js</code></td>
<td><code>page.js</code></td>
<td><code>/</code></td>
</tr>
<tr>
<td><code>about.js</code></td>
<td><code>about/page.js</code></td>
<td><code>/about</code></td>
</tr>
<tr>
<td><code>blog/[slug].js</code></td>
<td><code>blog/[slug]/page.js</code></td>
<td><code>/blog/post-1</code></td>
</tr>
</tbody></table>
</li>
</ul>
<p>페이지의 마이그레이션을 두 개의 주요 단계로 끊는 것이 좋습니다.</p>
<ul>
<li>단계 1: 기본 내보내기된 페이지 컴포넌트를 새로운 클라이언트 컴포넌트로 이동하십시오.</li>
<li>단계 2: <code>app</code> 디렉터리 내부의 새로운 <code>page.js</code> 파일로 새 클라이언트 컴포넌트를 가져.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>이것은 <code>pages</code> 디렉터리에 가장 적합한 행동을 가지고 있기 때문에 가장 쉬운 마이그레이션 경로입니다.</p>
</blockquote>
<p>1 단계 : 새로운 클라이언트 컴포넌트를 만듭니다.</p>
<ul>
<li><code>app</code> 디렉터리 (즉 <code>app/home-page.tsx</code> 또는 이와 유사한) 내부의 새로운 별도의 파일을 생성하여 클라이언트 컴포넌트를 내보내기합니다. 클라이언트 컴포넌트를 정의하려면 <code>'use client'</code> 지시어를 파일 상단에 추가하십시오 (모든 가져 오기를 들어).<ul>
<li>페이지 라우터와 마찬가지로, 초기 페이지로드에서 클라이언트 컴포넌트를 미리 렌더링하는 최적화 단계가 있습니다. <a href="#/docs/app/getting-started/server-and-client-components#on-the-client-first-load">↗ optimization step</a></li>
</ul>
</li>
<li><code>pages/index.js</code>에서 <code>app/home-page.tsx</code>로 기본 내보내기 페이지 컴포넌트를 이동합니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/home-page.tsx"'><code>'use client'

// This is a Client Component (same as components in the \`pages\` directory)
// It receives data as props, has access to state and effects, and is
// prerendered on the server during the initial page load.
export default function HomePage({ recentPosts }) {
  return (
    &lt;div&gt;
      {recentPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;{post.title}&lt;/div&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/home-page.js"'><code>'use client'

// This is a Client Component. It receives data as props and
// has access to state and effects just like Page components
// in the \`pages\` directory.
export default function HomePage({ recentPosts }) {
  return (
    &lt;div&gt;
      {recentPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;{post.title}&lt;/div&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p>2 단계 : 새 페이지를 만들기</p>
<ul>
<li><p><code>app</code> 디렉터리 내부의 새로운 <code>app/page.tsx</code> 파일을 만듭니다. 기본적으로 Server Component입니다.</p>
</li>
<li><p><code>home-page.tsx</code> 클라이언트 컴포넌트를 페이지에 가져 오기.</p>
</li>
<li><p><code>pages/index.js</code>의 데이터를 fetching하면 새 데이터 fetching API를 사용하여 서버 컴포넌트에 데이터를 fetching 로직을 직접 이동하십시오. 자세한 내용은 데이터 fetching 업그레이드 가이드를 참조하십시오. <a href="#/docs/app/getting-started/fetching-data">↗ data fetching APIs</a> <a href="#/docs/pages/guides/migrating/app-router-migration#step-6-migrating-data-fetching-methods">↗ data fetching upgrade guide</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Import your Client Component
import HomePage from './home-page'

async function getPosts() {
  const res = await fetch('https://...')
  const posts = await res.json()
  return posts
}

export default async function Page() {
  // Fetch data directly in a Server Component
  const recentPosts = await getPosts()
  // Forward fetched data to your Client Component
  return &lt;HomePage recentPosts={recentPosts} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Import your Client Component
import HomePage from './home-page'

async function getPosts() {
  const res = await fetch('https://...')
  const posts = await res.json()
  return posts
}

export default async function Page() {
  // Fetch data directly in a Server Component
  const recentPosts = await getPosts()
  // Forward fetched data to your Client Component
  return &lt;HomePage recentPosts={recentPosts} /&gt;
}</code></pre>
</li>
<li><p>이전 페이지가 <code>useRouter</code>을 사용한다면 새로운 여정을 업데이트해야 합니다. 자세히 알아보기. <a href="#/docs/app/api-reference/functions/use-router">↗ 더 알아보기</a></p>
</li>
<li><p>개발 서버를 시작하고 <a href="http://localhost:3000">http://localhost:3000</a>을 방문하십시오. 기존 인덱스 경로를 보아야하며, 이제 앱 디렉터리를 통해 제공해야 합니다.</p>
</li>
</ul>
<h3 id="step-5-migrating-routing-hooks">단계 5: 여정을 옮기는 Migrating 걸이</h3>
<p>새로운 라우터는 <code>app</code> 디렉터리의 새로운 행동을 지원하기 위해 추가되었습니다.</p>
<p><code>app</code>에서 <code>next/navigation</code> : <a href="#/docs/app/api-reference/functions/use-router">useRouter()</a>, <a href="#/docs/app/api-reference/functions/use-pathname">usePathname()</a> 및 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams()</a>에서 가져온 세 개의 새로운 후크를 사용해야 합니다.</p>
<ul>
<li>새로운 <code>useRouter</code> 걸이는 <code>next/navigation</code>에서 가져오기되고 <code>next/router</code>에서 가져오기되는 <code>pages</code>에 있는 <code>useRouter</code> 걸이에 다른 행동이 있습니다.<ul>
<li><code>useRouter</code> 훅은 <code>next/router</code>에서 가져온 <code>app</code> 디렉터리에 지원되지 않지만 <code>pages</code> 디렉터리에서 계속 사용할 수 있습니다. <a href="#/docs/pages/api-reference/functions/use-router">↗ useRouter hook imported from next/router</a></li>
</ul>
</li>
<li>새로운 <code>useRouter</code>은 <code>pathname</code> 문자열을 반환하지 않습니다. 대신 별도의 <code>usePathname</code> 후크를 사용하십시오.</li>
<li>새로운 <code>useRouter</code>은 <code>query</code> 객체를 반환하지 않습니다. 검색 매개 변수와 동적 경로 매개 변수는 이제 분리됩니다. 대신 <code>useSearchParams</code> 및 <code>useParams</code> 후크를 사용하십시오.</li>
<li><code>useSearchParams</code>과 <code>usePathname</code>를 사용하여 페이지 변경을 듣고 함께 사용할 수 있습니다. 자세한 내용은 라우터 이벤트 섹션을 참조하십시오. <a href="#/docs/app/api-reference/functions/use-router#router-events">↗ Router Events</a></li>
<li>이 새로운 걸이는 클라이언트 성분에서만 지원됩니다. 그들은 서버 성분에서 사용될 수 없습니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // ...
}</code></pre>
<p>또한 새로운 <code>useRouter</code> 후크는 다음과 같은 변경 사항이 있습니다.</p>
<ul>
<li><code>isFallback</code>은 <code>fallback</code>가 교체되었기 때문에 제거되었습니다. <a href="#/docs/pages/guides/migrating/app-router-migration#replacing-fallback">↗ been replaced</a></li>
<li><code>locale</code>, <code>locales</code>, <code>defaultLocale</code>, <code>domainLocales</code> 값은 내장 i18n Next.js 기능이 <code>app</code> 디렉터리에 더 이상 필요하지 않습니다. i18n에 대해 자세히 알아보기. <a href="#/docs/app/guides/internationalization">↗ Learn more about i18n</a></li>
<li><code>basePath</code>이 제거되었습니다. 대안은 <code>useRouter</code>의 일부가 아닙니다. 아직 구현되지 않았습니다.</li>
<li><code>asPath</code>은 <code>as</code>의 개념이 새로운 라우터에서 제거되었기 때문에 제거되었습니다.</li>
<li><code>isReady</code>은 더 이상 필요하지 않기 때문에 제거되었습니다. 미리 렌더링하는 동안 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams()</a> Hook을 사용하는 모든 컴포넌트는 미리 렌더링 단계를 건너 뛰고 대신 실행 시간에 클라이언트에 렌더링됩니다. <a href="#/docs/app/glossary#prerendering">↗ prerendering</a></li>
<li><code>route</code>이 제거되었습니다. <code>usePathname</code> 또는 <code>useSelectedLayoutSegments()</code>는 대안을 제공합니다.</li>
<li><code>router.push()</code> 및 <code>router.replace()</code> 더 이상 Promise를 반환하지 않습니다. React Transition으로 경로 변경을 queue하고 즉시 반환합니다. 종료 상태를 보여주기 위해 <code>startTransition</code> 내부에 호출하여 <a href="https://react.dev/reference/react/useTransition">useTransition</a> 및 read <code>isPending</code>. 예를 들어 보류 피드백 필터를 참조하십시오. <a href="#/docs/app/guides/interactive-apps#step-3-filter-with-pending-feedback">↗ Filter with pending feedback</a></li>
</ul>
<p><code>useRouter()</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/use-router">↗ View the useRouter() API reference</a></p>
<h4 id="sharing-components-between-pages-and-app"><code>pages</code>과 <code>app</code> 사이의 구성 구성</h4>
<p><code>pages</code>과 <code>app</code> 라우터 사이에 호환되는 컴포넌트을 유지하려면 <code>next/compat/router</code>에서 <code>useRouter</code> 걸이를 참조하십시오. <code>pages</code> 디렉터리에서 <code>useRouter</code> 후크이지만 라우터간에 컴포넌트를 공유하는 데 사용됩니다. <code>app</code> 라우터에서만 사용할 준비가되면 <code>next/navigation</code>에서 새로운 <code>useRouter</code>로 업데이트됩니다. <a href="#/docs/pages/api-reference/functions/use-router#the-nextcompatrouter-export">↗ useRouter hook from next/compat/router</a> <a href="#/docs/app/api-reference/functions/use-router">↗ useRouter from next/navigation</a></p>
<h3 id="step-6-migrating-data-fetching-methods">단계 6: Data Fetching 방법 마이그레이션</h3>
<p><code>pages</code> 디렉터리는 <code>getServerSideProps</code> 및 <code>getStaticProps</code>를 사용하여 <code>pages</code>에 데이터를 가져다줍니다. <code>app</code> 디렉터리 내부에 <code>fetch()</code> 및 <code>async</code> React Server 컴포넌트의 상단에 내장 된 간단한 API로 변환됩니다. <a href="#/docs/app/getting-started/fetching-data">↗ simpler API</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  // Opt into the Next.js Data Cache for this request.
  // The cached response can be reused across requests and revalidated on demand.
  // Similar to \`getStaticProps\`.
  const cachedData = await fetch('https://...', { cache: 'force-cache' })

  // Opt out of caching for this request.
  // Next.js fetches this from the data source on every request.
  // This is the default fetch behavior.
  // Similar to \`getServerSideProps\`.
  const uncachedData = await fetch('https://...', { cache: 'no-store' })

  // Cache this request, but revalidate it at most every 10 seconds.
  // Similar to \`getStaticProps\` with the \`revalidate\` option.
  const revalidatedData = await fetch('https://...', {
    next: { revalidate: 10 },
  })

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  // Opt into the Next.js Data Cache for this request.
  // The cached response can be reused across requests and revalidated on demand.
  // Similar to \`getStaticProps\`.
  const cachedData = await fetch('https://...', { cache: 'force-cache' })

  // Opt out of caching for this request.
  // Next.js fetches this from the data source on every request.
  // This is the default fetch behavior.
  // Similar to \`getServerSideProps\`.
  const uncachedData = await fetch('https://...', { cache: 'no-store' })

  // Cache this request, but revalidate it at most every 10 seconds.
  // Similar to \`getStaticProps\` with the \`revalidate\` option.
  const revalidatedData = await fetch('https://...', {
    next: { revalidate: 10 },
  })

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h4 id="server-side-rendering-getserversideprops">서버 측 렌더링 (<code>getServerSideProps</code>)</h4>
<p><code>pages</code> 디렉터리에서 <code>getServerSideProps</code>는 서버에서 데이터를 가져오고 파일의 기본에 대한 제안을 전달하는 데 사용됩니다. 페이지의 초기 HTML은 서버에서 우선적으로 "hydrating" 브라우저의 페이지 (통칭)에 따라 수행됩니다.</p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>// \`pages\` directory

export async function getServerSideProps() {
  const res = await fetch(\`https://...\`)
  const projects = await res.json()

  return { props: { projects } }
}

export default function Dashboard({ projects }) {
  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>App Router에서 <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>를 사용하여 React 컴포넌트 내부의 데이터를 fetching할 수 있습니다. 이를 통해 서버에서 렌더링된 HTML을 유지하면서 더 적은 JavaScript를 클라이언트로 보낼 수 있습니다.</p>
<p><code>cache</code> 옵션을 <code>no-store</code>로 설정하면 fetched data가 캐시되지 않아야 할 수 있습니다. <code>pages</code> 디렉터리의 <code>getServerSideProps</code>과 유사합니다. <a href="#/docs/app/getting-started/fetching-data">↗ never be cached</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// \`app\` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(\`https://...\`, { cache: 'no-store' })
  const projects = await res.json()

  return projects
}

export default async function Dashboard() {
  const projects = await getProjects()

  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// \`app\` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(\`https://...\`, { cache: 'no-store' })
  const projects = await res.json()

  return projects
}

export default async function Dashboard() {
  const projects = await getProjects()

  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h4 id="accessing-request-object">Accessing Request Object</h4>
<p><code>pages</code> 디렉터리에서 Node.js HTTP API를 기반으로 요청 기반 데이터를 검색할 수 있습니다.</p>
<p>예를 들어 <code>getServerSideProps</code>의 <code>req</code> 객체를 검색하고 요청의 쿠키 및 헤더를 검색하는 데 사용할 수 있습니다.</p>
<pre data-lang='jsx title="pages/index.js"'><code>// \`pages\` directory

export async function getServerSideProps({ req, query }) {
  const authHeader = req.getHeaders()['authorization'];
  const theme = req.cookies['theme'];

  return { props: { ... }}
}

export default function Page(props) {
  return ...
}</code></pre>
<p><code>app</code> 디렉터리는 요청 데이터를 검색하는 새로운 읽기 전용 기능을 노출합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/headers">headers</a>: 웹 헤더 API를 기반으로하며, 요청 <code>headers</code>을 검색하려면 <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> 내부에 사용될 수 있습니다.</li>
<li><a href="#/docs/app/api-reference/functions/cookies">cookies</a>: 웹 쿠키 API를 기반으로하며 <code>cookies</code>을 검색하는 Server 컴포넌트 안에 사용할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트</a></li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// \`app\` directory
import { cookies, headers } from 'next/headers'

async function getData() {
  const authHeader = (await headers()).get('authorization')

  return '...'
}

export default async function Page() {
  // You can use \`cookies\` or \`headers\` inside Server Components
  // directly or in your data fetching function
  const theme = (await cookies()).get('theme')
  const data = await getData()
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// \`app\` directory
import { cookies, headers } from 'next/headers'

async function getData() {
  const authHeader = (await headers()).get('authorization')

  return '...'
}

export default async function Page() {
  // You can use \`cookies\` or \`headers\` inside Server Components
  // directly or in your data fetching function
  const theme = (await cookies()).get('theme')
  const data = await getData()
  return '...'
}</code></pre>
<h4 id="static-site-generation-getstaticprops">정체되는 위치 발생 (<code>getStaticProps</code>)</h4>
<p><code>pages</code> 디렉터리에서 <code>getStaticProps</code> 함수는 빌드 시간에 페이지를 미리 정의하는 데 사용됩니다. 이 기능은 외부 API에서 데이터를 가져오거나 데이터베이스에서 직접 읽을 수 있으며, 빌드 중에 생성되는 전체 페이지에 이 데이터를 전달합니다.</p>
<pre data-lang='jsx title="pages/index.js"'><code>// \`pages\` directory

export async function getStaticProps() {
  const res = await fetch(\`https://...\`)
  const projects = await res.json()

  return { props: { projects } }
}

export default function Index({ projects }) {
  return projects.map((project) =&gt; &lt;div&gt;{project.name}&lt;/div&gt;)
}</code></pre>
<p><code>app</code> 디렉터리에서 <a href="#/docs/app/api-reference/functions/fetch">fetch()</a>로 fetching 데이터는 <code>cache: 'force-cache'</code>로 기본값으로 설정되며, 수동으로 유효하게 할 때까지 요청 데이터를 캐시합니다. <code>getStaticProps</code> 디렉터리에서 <code>pages</code>과 유사합니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>// \`app\` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(\`https://...\`)
  const projects = await res.json()

  return projects
}

export default async function Index() {
  const projects = await getProjects()

  return projects.map((project) =&gt; &lt;div&gt;{project.name}&lt;/div&gt;)
}</code></pre>
<h4 id="dynamic-paths-getstaticpaths">동적인 경로 (<code>getStaticPaths</code>)</h4>
<p><code>pages</code> 디렉터리에서 <code>getStaticPaths</code> 함수는 빌드 시간에 미리 렌더링해야 동적 경로 정의에 사용됩니다.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>// \`pages\` directory
import PostLayout from '@/components/post-layout'

export async function getStaticPaths() {
  return {
    paths: [{ params: { id: '1' } }, { params: { id: '2' } }],
  }
}

export async function getStaticProps({ params }) {
  const res = await fetch(\`https://.../posts/\${params.id}\`)
  const post = await res.json()

  return { props: { post } }
}

export default function Post({ post }) {
  return &lt;PostLayout post={post} /&gt;
}</code></pre>
<p><code>app</code> 디렉터리에서 <code>getStaticPaths</code>는 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>로 대체됩니다.</p>
<p><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>은 <code>getStaticPaths</code>와 유사하지만, 경로 매개 변수를 반환하고 레이아웃 내부에 사용할 수 있도록 단순화 된 API를 가지고 있습니다. <code>generateStaticParams</code>의 반환 모양은 배열 대신에 세그먼트의 배열 대신 <code>param</code> 개체 또는 해결 된 경로의 문자열입니다. <a href="#/docs/app/api-reference/file-conventions/layout">↗ layouts</a></p>
<pre data-lang='jsx title="app/posts/[id]/page.js"'><code>// \`app\` directory
import PostLayout from '@/components/post-layout'

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }]
}

async function getPost(params) {
  const res = await fetch(\`https://.../posts/\${(await params).id}\`)
  const post = await res.json()

  return post
}

export default async function Post({ params }) {
  const post = await getPost(params)

  return &lt;PostLayout post={post} /&gt;
}</code></pre>
<p>createStatic<code>Params</code> 를 사용하여 새로운 모델에 <code>getStaticPaths</code>보다 더 적합합니다. <code>get</code> prefix는 <code>getStaticProps</code>와 <code>getServerSideProps</code>가 더 이상 필요하지 않다는 것을 더 잘 앉아있는 더 많은 descriptive 생성과 대체됩니다. <code>Paths</code> suffix는 <code>Params</code>에 의해 대체됩니다. 여러 동적 세그먼트로 배열 된 여정에 더 적합합니다.</p>
<hr/>
<h4 id="replacing-fallback"><code>fallback</code>를 눌렀다</h4>
<p><code>pages</code> 디렉터리에서 <code>fallback</code> 속성은 <code>getStaticPaths</code>에서 반환된 페이지의 동작을 정의하는 데 사용됩니다. 이 속성은 <code>true</code>로 설정할 수 있으며, 페이지가 생성되고 있는 동안 <code>fallback</code> 페이지를 표시할 수 있습니다. <code>false</code>는 404 페이지 또는 <code>blocking</code>를 표시하고, 요청 시간에 페이지를 생성합니다.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>// \`pages\` directory

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking'
  };
}

export async function getStaticProps({ params }) {
  ...
}

export default function Post({ post }) {
  return ...
}</code></pre>
<p><code>app</code> 디렉터리에서 <code>config.dynamicParams</code> 속성은 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a> 외부의 params가 처리되는 방법을 제어합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">↗ config.dynamicParams property</a></p>
<ul>
<li><code>true</code>: (과태) <code>generateStaticParams</code>에 포함되지 않은 동적 세그먼트는 수요에 생성됩니다.</li>
<li><code>false</code>: <code>generateStaticParams</code>에 포함되지 않는 동적인 세그먼트는 404를 돌려보낼 것입니다.</li>
</ul>
<p>이 페이지 디렉터리에 <code>getStaticPaths</code>의 <code>true</code> | false | <code>'blocking'</code> 옵션을 대체합니다. <code>fallback: 'blocking'</code> 옵션은 <code>'blocking'</code>과 <code>true</code> 사이의 차이 때문에 <code>dynamicParams</code>에 포함되지 않습니다 스트리밍과 무시할 수 있습니다.</p>
<pre data-lang='jsx title="app/posts/[id]/page.js"'><code>// \`app\` directory

export const dynamicParams = true;

export async function generateStaticParams() {
  return [...]
}

async function getPost(params) {
  ...
}

export default async function Post({ params }) {
  const post = await getPost(params);

  return ...
}</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">dynamicParams</a> 설정에서 <code>true</code> (기본값), 경로 세그먼트가 생성되지 않은 요청되면 서버 렌더링 및 캐시가됩니다.</p>
<h4 id="incremental-static-regeneration-getstaticprops-with-revalidate">침전식 정적 재생 (<code>getStaticProps</code> <code>revalidate</code>)</h4>
<p><code>pages</code> 디렉터리에서 <code>getStaticProps</code> 함수는 <code>revalidate</code> 필드를 추가하여 일정한 시간 후에 페이지를 자동으로 재생할 수 있습니다.</p>
<pre data-lang='jsx title="pages/index.js"'><code>// \`pages\` directory

export async function getStaticProps() {
  const res = await fetch(\`https://.../posts\`)
  const posts = await res.json()

  return {
    props: { posts },
    revalidate: 60,
  }
}

export default function Index({ posts }) {
  return (
    &lt;Layout&gt;
      &lt;PostList posts={posts} /&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
<p><code>app</code> 디렉터리에서 <a href="#/docs/app/api-reference/functions/fetch">fetch()</a>로 fetching 데이터를 사용하여 <code>revalidate</code>을 사용할 수 있으며 지정된 금액의 초에 대한 요청을 캐시합니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>// \`app\` directory

async function getPosts() {
  const res = await fetch(\`https://.../posts\`, { next: { revalidate: 60 } })
  const data = await res.json()

  return data.posts
}

export default async function PostList() {
  const posts = await getPosts()

  return posts.map((post) =&gt; &lt;div&gt;{post.name}&lt;/div&gt;)
}</code></pre>
<h4 id="api-routes">API 라우트</h4>
<p>API Routes는 <code>pages/api</code> 디렉터리에서 변경 없이 계속 작동합니다. 그러나 <code>app</code> 디렉터리의 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>에 의해 대체되었습니다.</p>
<p>Route Handlers는 Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> 및 <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> API를 사용하여 주어진 경로에 대한 사용자 지정 요청 핸들러를 만들 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function GET(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이전에 사용 된 API 경로가 클라이언트에서 외부 API를 호출하는 경우, 이제 보안적으로 fetch 데이터를 대신 <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>를 사용할 수 있습니다. 데이터 fetching에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/fetching-data">↗ data fetching</a></p>
</blockquote>
<h4 id="single-page-applications">Single-Page 애플리케이션</h4>
<p>Single-Page Application (SPA)에서 Next.js로 마이그레이션하면 더 많은 정보를 볼 수 있습니다. <a href="#/docs/app/guides/single-page-applications">↗ documentation</a></p>
<h3 id="step-7-styling">단계 7 : 스타일링</h3>
<p><code>pages</code> 디렉터리에서 글로벌 스타일 시트는 <code>pages/_app.js</code>에만 제한됩니다. <code>app</code> 디렉터리를 사용하면이 제한이 들어 있습니다. 글로벌 스타일은 모든 레이아웃, 페이지 또는 컴포넌트에 추가 될 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/getting-started/css#css-modules">CSS 모듈</a></li>
<li><a href="#/docs/app/getting-started/css#tailwind-css">Tailwind CSS</a></li>
<li><a href="#/docs/app/getting-started/css#global-css">Global Styles</a></li>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a></li>
<li><a href="#/docs/app/getting-started/css#external-stylesheets">External Stylesheets</a></li>
<li><a href="#/docs/app/guides/sass">Sass</a></li>
</ul>
<h4 id="tailwind-css">Tailwind CSS</h4>
<p>Tailwind CSS를 사용한다면 <code>app</code> 디렉터리를 <code>tailwind.config.js</code> 파일에 추가해야 합니다.</p>
<pre data-lang='js title="tailwind.config.js"'><code>module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // &lt;-- Add this line
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}</code></pre>
<p><code>app/layout.js</code> 파일에서 글로벌 스타일을 가져올 수도 있습니다.</p>
<pre data-lang='jsx title="app/layout.js"'><code>import '../styles/globals.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Tailwind CSS로 스타일링에 대해 자세히 알아보기 <a href="#/docs/app/getting-started/css#tailwind-css">↗ styling with Tailwind CSS</a></p>
<h2 id="using-app-router-together-with-pages-router">App Router를 사용하여 페이지 라우터와 함께</h2>
<p>다른 Next.js 라우터에 의해 제공된 경로 사이에 탐색 할 때, 하드 탐색이 될 것입니다. <code>next/link</code>과 자동 링크 prefetching 라우터를 통해 미리 볼 수 없습니다.</p>
<p>대신 App Router와 Pages Router 사이의 탐색을 최적화하여 미리 흠뻑 빠르며 빠른 페이지 전환을 유지할 수 있습니다. 자세히 알아보기. <a href="https://vercel.com/guides/optimizing-hard-navigations">↗ optimize navigations</a> <a href="https://vercel.com/guides/optimizing-hard-navigations">↗ 더 알아보기</a></p>
<h2 id="codemods">코드 변환 도구</h2>
<p>Next.js는 기능이 나타날 때 Codemod 변환을 돕기 위해 Codemod 변환을 제공합니다. 자세한 내용은 <a href="#/docs/app/guides/upgrading/codemods">Codemods</a>를 참조하십시오.</p>
`,
  en: `<p>This guide will help you:</p>
<ul>
<li><a href="#/docs/pages/guides/migrating/app-router-migration#nextjs-version">Update your Next.js application from version 12 to version 13</a></li>
<li><a href="#/docs/pages/guides/migrating/app-router-migration#upgrading-new-features">Upgrade features that work in both the <code>pages</code> and the <code>app</code> directories</a></li>
<li><a href="#/docs/pages/guides/migrating/app-router-migration#migrating-from-pages-to-app">Incrementally migrate your existing application from <code>pages</code> to <code>app</code></a></li>
</ul>
<h2 id="upgrading">Upgrading</h2>
<h3 id="nodejs-version">Node.js Version</h3>
<p>The minimum Node.js version is now <strong>v18.17</strong>. See the <a href="https://nodejs.org/docs/latest-v18.x/api/">Node.js documentation</a> for more information.</p>
<h3 id="nextjs-version">Next.js Version</h3>
<p>To update to Next.js version 13, run the following command using your preferred package manager:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest</code></pre>
<h3 id="eslint-version">ESLint Version</h3>
<p>If you're using ESLint, you need to upgrade your ESLint version:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D eslint-config-next@latest</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You may need to restart the ESLint server in VS Code for the ESLint changes to take effect. Open the Command Palette (<code>cmd+shift+p</code> on Mac; <code>ctrl+shift+p</code> on Windows) and search for <code>ESLint: Restart ESLint Server</code>.</p>
</blockquote>
<h2 id="next-steps">Next Steps</h2>
<p>After you've updated, see the following sections for next steps:</p>
<ul>
<li><a href="#/docs/pages/guides/migrating/app-router-migration#upgrading-new-features">Upgrade new features</a>: A guide to help you upgrade to new features such as the improved Image and Link Components.</li>
<li><a href="#/docs/pages/guides/migrating/app-router-migration#migrating-from-pages-to-app">Migrate from the <code>pages</code> to <code>app</code> directory</a>: A step-by-step guide to help you incrementally migrate from the <code>pages</code> to the <code>app</code> directory.</li>
</ul>
<h2 id="upgrading-new-features">Upgrading New Features</h2>
<p>Next.js 13 introduced the new <a href="#/docs/app">App Router</a> with new features and conventions. The new Router is available in the <code>app</code> directory and co-exists with the <code>pages</code> directory.</p>
<p>Upgrading to Next.js 13 does <strong>not</strong> require using the App Router. You can continue using <code>pages</code> with new features that work in both directories, such as the updated <a href="#/docs/pages/guides/migrating/app-router-migration#image-component">Image component</a>, <a href="#/docs/pages/guides/migrating/app-router-migration#link-component">Link component</a>, <a href="#/docs/pages/guides/migrating/app-router-migration#script-component">Script component</a>, and <a href="#/docs/pages/guides/migrating/app-router-migration#font-optimization">Font optimization</a>.</p>
<h3 id="image-component"><code>&lt;Image/&gt;</code> Component</h3>
<p>Next.js 12 introduced new improvements to the Image Component with a temporary import: <code>next/future/image</code>. These improvements included less client-side JavaScript, easier ways to extend and style images, better accessibility, and native browser lazy loading.</p>
<p>In version 13, this new behavior is now the default for <code>next/image</code>.</p>
<p>There are two codemods to help you migrate to the new Image Component:</p>
<ul>
<li><a href="#/docs/app/guides/upgrading/codemods#next-image-to-legacy-image"><strong><code>next-image-to-legacy-image</code> codemod</strong></a>: Safely and automatically renames <code>next/image</code> imports to <code>next/legacy/image</code>. Existing components will maintain the same behavior.</li>
<li><a href="#/docs/app/guides/upgrading/codemods#next-image-experimental"><strong><code>next-image-experimental</code> codemod</strong></a>: Dangerously adds inline styles and removes unused props. This will change the behavior of existing components to match the new defaults. To use this codemod, you need to run the <code>next-image-to-legacy-image</code> codemod first.</li>
</ul>
<h3 id="link-component"><code>&lt;Link&gt;</code> Component</h3>
<p>The <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> Component</a> no longer requires manually adding an <code>&lt;a&gt;</code> tag as a child. This behavior was added as an experimental option in <a href="https://nextjs.org/blog/next-12-2">version 12.2</a> and is now the default. In Next.js 13, <code>&lt;Link&gt;</code> always renders <code>&lt;a&gt;</code> and allows you to forward props to the underlying tag.</p>
<p>For example:</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

// Next.js 12: \`&lt;a&gt;\` has to be nested otherwise it's excluded
&lt;Link href="/about"&gt;
  &lt;a&gt;About&lt;/a&gt;
&lt;/Link&gt;

// Next.js 13: \`&lt;Link&gt;\` always renders \`&lt;a&gt;\` under the hood
&lt;Link href="/about"&gt;
  About
&lt;/Link&gt;</code></pre>
<p>To upgrade your links to Next.js 13, you can use the <a href="#/docs/app/guides/upgrading/codemods#new-link"><code>new-link</code> codemod</a>.</p>
<h3 id="script-component"><code>&lt;Script&gt;</code> Component</h3>
<p>The behavior of <a href="#/docs/app/api-reference/components/script"><code>next/script</code></a> has been updated to support both <code>pages</code> and <code>app</code>, but some changes need to be made to ensure a smooth migration:</p>
<ul>
<li>Move any <code>beforeInteractive</code> scripts you previously included in <code>_document.js</code> to a <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>, such as <code>app/layout.tsx</code> or <code>app/[locale]/layout.tsx</code>.</li>
<li>The experimental <code>worker</code> strategy does not yet work in <code>app</code> and scripts denoted with this strategy will either have to be removed or modified to use a different strategy (e.g. <code>lazyOnload</code>).</li>
<li><code>onLoad</code>, <code>onReady</code>, and <code>onError</code> handlers will not work in Server Components so make sure to move them to a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a> or remove them altogether.</li>
</ul>
<h3 id="font-optimization">Font Optimization</h3>
<p>Previously, Next.js helped you optimize fonts by <a href="#/docs/app/api-reference/components/font">inlining font CSS</a>. Version 13 introduces the new <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a> module which gives you the ability to customize your font loading experience while still ensuring great performance and privacy. <code>next/font</code> is supported in both the <code>pages</code> and <code>app</code> directories.</p>
<p>While <a href="#/docs/app/api-reference/components/font">inlining CSS</a> still works in <code>pages</code>, it does not work in <code>app</code>. You should use <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a> instead.</p>
<p>See the <a href="#/docs/app/api-reference/components/font">Font Optimization</a> page to learn how to use <code>next/font</code>.</p>
<h2 id="migrating-from-pages-to-app">Migrating from <code>pages</code> to <code>app</code></h2>
<blockquote>
<p><strong>🎥 Watch:</strong></p>
<p>Learn how to incrementally adopt the App Router → <a href="https://www.youtube.com/watch?v=YQMSietiFm0">YouTube (16 minutes)</a>.</p>
</blockquote>
<p>Moving to the App Router may be the first time using React features that Next.js builds on top of such as Server Components, Suspense, and more. When combined with new Next.js features such as <a href="#/docs/app/api-reference/file-conventions">special files</a> and <a href="#/docs/app/api-reference/file-conventions/layout">layouts</a>, migration means new concepts, mental models, and behavioral changes to learn.</p>
<p>We recommend reducing the combined complexity of these updates by breaking down your migration into smaller steps. The <code>app</code> directory is intentionally designed to work simultaneously with the <code>pages</code> directory to allow for incremental page-by-page migration.</p>
<ul>
<li>The <code>app</code> directory supports nested routes <em>and</em> layouts. <a href="#/docs/app/getting-started/layouts-and-pages">Learn more</a>.</li>
<li>Use nested folders to define routes and a special <code>page.js</code> file to make a route segment publicly accessible. <a href="#/docs/pages/guides/migrating/app-router-migration#step-4-migrating-pages">Learn more</a>.</li>
<li><a href="#/docs/app/api-reference/file-conventions">Special file conventions</a> are used to create UI for each route segment. The most common special files are <code>page.js</code> and <code>layout.js</code>.<ul>
<li>Use <code>page.js</code> to define UI unique to a route.</li>
<li>Use <code>layout.js</code> to define UI that is shared across multiple routes.</li>
<li><code>.js</code>, <code>.jsx</code>, or <code>.tsx</code> file extensions can be used for special files.</li>
</ul>
</li>
<li>You can colocate other files inside the <code>app</code> directory such as components, styles, tests, and more. <a href="#/docs/app">Learn more</a>.</li>
<li>Data fetching functions like <code>getServerSideProps</code> and <code>getStaticProps</code> have been replaced with <a href="#/docs/app/getting-started/fetching-data">a new API</a> inside <code>app</code>. <code>getStaticPaths</code> has been replaced with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>.</li>
<li><code>pages/_app.js</code> and <code>pages/_document.js</code> have been replaced with a single <code>app/layout.js</code> root layout. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">Learn more</a>.</li>
<li><code>pages/_error.js</code> has been replaced with more granular <code>error.js</code> special files. <a href="#/docs/app/getting-started/error-handling">Learn more</a>.</li>
<li><code>pages/404.js</code> has been replaced with the <a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found.js</code></a> file.</li>
<li><code>pages/api/*</code> API Routes have been replaced with the <a href="#/docs/app/api-reference/file-conventions/route"><code>route.js</code></a> (Route Handler) special file.</li>
</ul>
<h3 id="step-1-creating-the-app-directory">Step 1: Creating the <code>app</code> directory</h3>
<p>Update to the latest Next.js version (requires 13.4 or greater):</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest</code></pre>
<p>Then, create a new <code>app</code> directory at the root of your project (or <code>src/</code> directory).</p>
<h3 id="step-2-creating-a-root-layout">Step 2: Creating a Root Layout</h3>
<p>Create a new <code>app/layout.tsx</code> file inside the <code>app</code> directory. This is a <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a> that will apply to all routes inside <code>app</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ul>
<li>The <code>app</code> directory <strong>must</strong> include a root layout.</li>
<li>The root layout must define <code>&lt;html&gt;</code>, and <code>&lt;body&gt;</code> tags since Next.js does not automatically create them</li>
<li>The root layout replaces the <code>pages/_app.tsx</code> and <code>pages/_document.tsx</code> files.</li>
<li><code>.js</code>, <code>.jsx</code>, or <code>.tsx</code> extensions can be used for layout files.</li>
</ul>
<p>To manage <code>&lt;head&gt;</code> HTML elements, you can use the <a href="#/docs/app/getting-started/metadata-and-og-images">built-in SEO support</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Welcome to Next.js',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Home',
  description: 'Welcome to Next.js',
}</code></pre>
<h4 id="migrating-_documentjs-and-_appjs">Migrating <code>_document.js</code> and <code>_app.js</code></h4>
<p>If you have an existing <code>_app</code> or <code>_document</code> file, you can copy the contents (e.g. global styles) to the root layout (<code>app/layout.tsx</code>). Styles in <code>app/layout.tsx</code> will <em>not</em> apply to <code>pages/*</code>. You should keep <code>_app</code>/<code>_document</code> while migrating to prevent your <code>pages/*</code> routes from breaking. Once fully migrated, you can then safely delete them.</p>
<p>If you are using any React Context providers, they will need to be moved to a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a>.</p>
<h4 id="migrating-the-getlayout-pattern-to-layouts-optional">Migrating the <code>getLayout()</code> pattern to Layouts (Optional)</h4>
<p>Next.js recommended adding a <a href="#/docs/pages/building-your-application/routing/pages-and-layouts#layout-pattern">property to Page components</a> to achieve per-page layouts in the <code>pages</code> directory. This pattern can be replaced with native support for <a href="#/docs/app/api-reference/file-conventions/layout">nested layouts</a> in the <code>app</code> directory.</p>
<p><strong>See before and after example</strong></p>
<p><strong>Before</strong></p>
<pre data-lang='jsx title="components/DashboardLayout.js"'><code>export default function DashboardLayout({ children }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;My Dashboard&lt;/h2&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='jsx title="pages/dashboard/index.js"'><code>import DashboardLayout from '../components/DashboardLayout'

export default function Page() {
  return &lt;p&gt;My Page&lt;/p&gt;
}

Page.getLayout = function getLayout(page) {
  return &lt;DashboardLayout&gt;{page}&lt;/DashboardLayout&gt;
}</code></pre>
<p><strong>After</strong></p>
<ul>
<li><p>Remove the <code>Page.getLayout</code> property from <code>pages/dashboard/index.js</code> and follow the <a href="#/docs/pages/guides/migrating/app-router-migration#step-4-migrating-pages">steps for migrating pages</a> to the <code>app</code> directory.</p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>export default function Page() {
  return &lt;p&gt;My Page&lt;/p&gt;
}</code></pre>
</li>
<li><p>Move the contents of <code>DashboardLayout</code> into a new <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a> to retain <code>pages</code> directory behavior.</p>
<pre data-lang='jsx title="app/dashboard/DashboardLayout.js"'><code>'use client' // this directive should be at top of the file, before any imports.

// This is a Client Component
export default function DashboardLayout({ children }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;My Dashboard&lt;/h2&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
</li>
<li><p>Import the <code>DashboardLayout</code> into a new <code>layout.js</code> file inside the <code>app</code> directory.</p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import DashboardLayout from './DashboardLayout'

// This is a Server Component
export default function Layout({ children }) {
  return &lt;DashboardLayout&gt;{children}&lt;/DashboardLayout&gt;
}</code></pre>
</li>
<li><p>You can incrementally move non-interactive parts of <code>DashboardLayout.js</code> (Client Component) into <code>layout.js</code> (Server Component) to reduce the amount of component JavaScript you send to the client.</p>
</li>
</ul>
<h3 id="step-3-migrating-nexthead">Step 3: Migrating <code>next/head</code></h3>
<p>In the <code>pages</code> directory, the <code>next/head</code> React component is used to manage <code>&lt;head&gt;</code> HTML elements such as <code>title</code> and <code>meta</code> . In the <code>app</code> directory, <code>next/head</code> is replaced with the new <a href="#/docs/app/getting-started/metadata-and-og-images">built-in SEO support</a>.</p>
<p><strong>Before:</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Head from 'next/head'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
      &lt;/Head&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Head from 'next/head'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
      &lt;/Head&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>After:</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Page Title',
}

export default function Page() {
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export const metadata = {
  title: 'My Page Title',
}

export default function Page() {
  return '...'
}</code></pre>
<p><a href="#/docs/app/api-reference/functions/generate-metadata">See all metadata options</a>.</p>
<h3 id="step-4-migrating-pages">Step 4: Migrating Pages</h3>
<ul>
<li>Pages in the <a href="#/docs/app"><code>app</code> directory</a> are <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> by default. This is different from the <code>pages</code> directory where pages are <a href="#/docs/app/getting-started/server-and-client-components">Client Components</a>.</li>
<li><a href="#/docs/app/getting-started/fetching-data">Data fetching</a> has changed in <code>app</code>. <code>getServerSideProps</code>, <code>getStaticProps</code> and <code>getInitialProps</code> have been replaced with a simpler API.</li>
<li>The <code>app</code> directory uses nested folders to define routes and a special <code>page.js</code> file to make a route segment publicly accessible.</li>
<li><table>
<thead>
<tr>
<th><code>pages</code> Directory</th>
<th><code>app</code> Directory</th>
<th>Route</th>
</tr>
</thead>
<tbody><tr>
<td><code>index.js</code></td>
<td><code>page.js</code></td>
<td><code>/</code></td>
</tr>
<tr>
<td><code>about.js</code></td>
<td><code>about/page.js</code></td>
<td><code>/about</code></td>
</tr>
<tr>
<td><code>blog/[slug].js</code></td>
<td><code>blog/[slug]/page.js</code></td>
<td><code>/blog/post-1</code></td>
</tr>
</tbody></table>
</li>
</ul>
<p>We recommend breaking down the migration of a page into two main steps:</p>
<ul>
<li>Step 1: Move the default exported Page Component into a new Client Component.</li>
<li>Step 2: Import the new Client Component into a new <code>page.js</code> file inside the <code>app</code> directory.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This is the easiest migration path because it has the most comparable behavior to the <code>pages</code> directory.</p>
</blockquote>
<p><strong>Step 1: Create a new Client Component</strong></p>
<ul>
<li>Create a new separate file inside the <code>app</code> directory (i.e. <code>app/home-page.tsx</code> or similar) that exports a Client Component. To define Client Components, add the <code>'use client'</code> directive to the top of the file (before any imports).<ul>
<li>Similar to the Pages Router, there is an <a href="#/docs/app/getting-started/server-and-client-components#on-the-client-first-load">optimization step</a> to prerender Client Components to static HTML on the initial page load.</li>
</ul>
</li>
<li>Move the default exported page component from <code>pages/index.js</code> to <code>app/home-page.tsx</code>.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/home-page.tsx"'><code>'use client'

// This is a Client Component (same as components in the \`pages\` directory)
// It receives data as props, has access to state and effects, and is
// prerendered on the server during the initial page load.
export default function HomePage({ recentPosts }) {
  return (
    &lt;div&gt;
      {recentPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;{post.title}&lt;/div&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/home-page.js"'><code>'use client'

// This is a Client Component. It receives data as props and
// has access to state and effects just like Page components
// in the \`pages\` directory.
export default function HomePage({ recentPosts }) {
  return (
    &lt;div&gt;
      {recentPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;{post.title}&lt;/div&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>Step 2: Create a new page</strong></p>
<ul>
<li><p>Create a new <code>app/page.tsx</code> file inside the <code>app</code> directory. This is a Server Component by default.</p>
</li>
<li><p>Import the <code>home-page.tsx</code> Client Component into the page.</p>
</li>
<li><p>If you were fetching data in <code>pages/index.js</code>, move the data fetching logic directly into the Server Component using the new <a href="#/docs/app/getting-started/fetching-data">data fetching APIs</a>. See the <a href="#/docs/pages/guides/migrating/app-router-migration#step-6-migrating-data-fetching-methods">data fetching upgrade guide</a> for more details.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Import your Client Component
import HomePage from './home-page'

async function getPosts() {
  const res = await fetch('https://...')
  const posts = await res.json()
  return posts
}

export default async function Page() {
  // Fetch data directly in a Server Component
  const recentPosts = await getPosts()
  // Forward fetched data to your Client Component
  return &lt;HomePage recentPosts={recentPosts} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Import your Client Component
import HomePage from './home-page'

async function getPosts() {
  const res = await fetch('https://...')
  const posts = await res.json()
  return posts
}

export default async function Page() {
  // Fetch data directly in a Server Component
  const recentPosts = await getPosts()
  // Forward fetched data to your Client Component
  return &lt;HomePage recentPosts={recentPosts} /&gt;
}</code></pre>
</li>
<li><p>If your previous page used <code>useRouter</code>, you'll need to update to the new routing hooks. <a href="#/docs/app/api-reference/functions/use-router">Learn more</a>.</p>
</li>
<li><p>Start your development server and visit <a href="http://localhost:3000"><code>http://localhost:3000</code></a>. You should see your existing index route, now served through the app directory.</p>
</li>
</ul>
<h3 id="step-5-migrating-routing-hooks">Step 5: Migrating Routing Hooks</h3>
<p>A new router has been added to support the new behavior in the <code>app</code> directory.</p>
<p>In <code>app</code>, you should use the three new hooks imported from <code>next/navigation</code>: <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter()</code></a>, <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname()</code></a>, and <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams()</code></a>.</p>
<ul>
<li>The new <code>useRouter</code> hook is imported from <code>next/navigation</code> and has different behavior to the <code>useRouter</code> hook in <code>pages</code> which is imported from <code>next/router</code>.<ul>
<li>The <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter</code> hook imported from <code>next/router</code></a> is not supported in the <code>app</code> directory but can continue to be used in the <code>pages</code> directory.</li>
</ul>
</li>
<li>The new <code>useRouter</code> does not return the <code>pathname</code> string. Use the separate <code>usePathname</code> hook instead.</li>
<li>The new <code>useRouter</code> does not return the <code>query</code> object. Search parameters and dynamic route parameters are now separate. Use the <code>useSearchParams</code> and <code>useParams</code> hooks instead.</li>
<li>You can use <code>useSearchParams</code> and <code>usePathname</code> together to listen to page changes. See the <a href="#/docs/app/api-reference/functions/use-router#router-events">Router Events</a> section for more details.</li>
<li>These new hooks are only supported in Client Components. They cannot be used in Server Components.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // ...
}</code></pre>
<p>In addition, the new <code>useRouter</code> hook has the following changes:</p>
<ul>
<li><code>isFallback</code> has been removed because <code>fallback</code> has <a href="#/docs/pages/guides/migrating/app-router-migration#replacing-fallback">been replaced</a>.</li>
<li>The <code>locale</code>, <code>locales</code>, <code>defaultLocale</code>, <code>domainLocales</code> values have been removed because built-in i18n Next.js features are no longer necessary in the <code>app</code> directory. <a href="#/docs/app/guides/internationalization">Learn more about i18n</a>.</li>
<li><code>basePath</code> has been removed. The alternative will not be part of <code>useRouter</code>. It has not yet been implemented.</li>
<li><code>asPath</code> has been removed because the concept of <code>as</code> has been removed from the new router.</li>
<li><code>isReady</code> has been removed because it is no longer necessary. During <a href="#/docs/app/glossary#prerendering">prerendering</a>, any component that uses the <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams()</code></a> hook will skip the prerendering step and instead be rendered on the client at runtime.</li>
<li><code>route</code> has been removed. <code>usePathname</code> or <code>useSelectedLayoutSegments()</code> provide an alternative.</li>
<li><code>router.push()</code> and <code>router.replace()</code> no longer return a Promise. They queue the route change as a React Transition and return right away. To show a pending state, call them inside the <code>startTransition</code> returned by <a href="https://react.dev/reference/react/useTransition"><code>useTransition</code></a> and read <code>isPending</code>. See <a href="#/docs/app/guides/interactive-apps#step-3-filter-with-pending-feedback">Filter with pending feedback</a> for an example.</li>
</ul>
<p><a href="#/docs/app/api-reference/functions/use-router">View the <code>useRouter()</code> API reference</a>.</p>
<h4 id="sharing-components-between-pages-and-app">Sharing components between <code>pages</code> and <code>app</code></h4>
<p>To keep components compatible between the <code>pages</code> and <code>app</code> routers, refer to the <a href="#/docs/pages/api-reference/functions/use-router#the-nextcompatrouter-export"><code>useRouter</code> hook from <code>next/compat/router</code></a>.
This is the <code>useRouter</code> hook from the <code>pages</code> directory, but intended to be used while sharing components between routers. Once you are ready to use it only on the <code>app</code> router, update to the new <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code> from <code>next/navigation</code></a>.</p>
<h3 id="step-6-migrating-data-fetching-methods">Step 6: Migrating Data Fetching Methods</h3>
<p>The <code>pages</code> directory uses <code>getServerSideProps</code> and <code>getStaticProps</code> to fetch data for pages. Inside the <code>app</code> directory, these previous data fetching functions are replaced with a <a href="#/docs/app/getting-started/fetching-data">simpler API</a> built on top of <code>fetch()</code> and <code>async</code> React Server Components.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  // Opt into the Next.js Data Cache for this request.
  // The cached response can be reused across requests and revalidated on demand.
  // Similar to \`getStaticProps\`.
  const cachedData = await fetch('https://...', { cache: 'force-cache' })

  // Opt out of caching for this request.
  // Next.js fetches this from the data source on every request.
  // This is the default fetch behavior.
  // Similar to \`getServerSideProps\`.
  const uncachedData = await fetch('https://...', { cache: 'no-store' })

  // Cache this request, but revalidate it at most every 10 seconds.
  // Similar to \`getStaticProps\` with the \`revalidate\` option.
  const revalidatedData = await fetch('https://...', {
    next: { revalidate: 10 },
  })

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  // Opt into the Next.js Data Cache for this request.
  // The cached response can be reused across requests and revalidated on demand.
  // Similar to \`getStaticProps\`.
  const cachedData = await fetch('https://...', { cache: 'force-cache' })

  // Opt out of caching for this request.
  // Next.js fetches this from the data source on every request.
  // This is the default fetch behavior.
  // Similar to \`getServerSideProps\`.
  const uncachedData = await fetch('https://...', { cache: 'no-store' })

  // Cache this request, but revalidate it at most every 10 seconds.
  // Similar to \`getStaticProps\` with the \`revalidate\` option.
  const revalidatedData = await fetch('https://...', {
    next: { revalidate: 10 },
  })

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<h4 id="server-side-rendering-getserversideprops">Server-side Rendering (<code>getServerSideProps</code>)</h4>
<p>In the <code>pages</code> directory, <code>getServerSideProps</code> is used to fetch data on the server and forward props to the default exported React component in the file. The initial HTML for the page is prerendered from the server, followed by "hydrating" the page in the browser (making it interactive).</p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>// \`pages\` directory

export async function getServerSideProps() {
  const res = await fetch(\`https://...\`)
  const projects = await res.json()

  return { props: { projects } }
}

export default function Dashboard({ projects }) {
  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>In the App Router, we can colocate our data fetching inside our React components using <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>. This allows us to send less JavaScript to the client, while maintaining the rendered HTML from the server.</p>
<p>By setting the <code>cache</code> option to <code>no-store</code>, we can indicate that the fetched data should <a href="#/docs/app/getting-started/fetching-data">never be cached</a>. This is similar to <code>getServerSideProps</code> in the <code>pages</code> directory.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// \`app\` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(\`https://...\`, { cache: 'no-store' })
  const projects = await res.json()

  return projects
}

export default async function Dashboard() {
  const projects = await getProjects()

  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>// \`app\` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(\`https://...\`, { cache: 'no-store' })
  const projects = await res.json()

  return projects
}

export default async function Dashboard() {
  const projects = await getProjects()

  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h4 id="accessing-request-object">Accessing Request Object</h4>
<p>In the <code>pages</code> directory, you can retrieve request-based data based on the Node.js HTTP API.</p>
<p>For example, you can retrieve the <code>req</code> object from <code>getServerSideProps</code> and use it to retrieve the request's cookies and headers.</p>
<pre data-lang='jsx title="pages/index.js"'><code>// \`pages\` directory

export async function getServerSideProps({ req, query }) {
  const authHeader = req.getHeaders()['authorization'];
  const theme = req.cookies['theme'];

  return { props: { ... }}
}

export default function Page(props) {
  return ...
}</code></pre>
<p>The <code>app</code> directory exposes new read-only functions to retrieve request data:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a>: Based on the Web Headers API, and can be used inside <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> to retrieve request headers.</li>
<li><a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a>: Based on the Web Cookies API, and can be used inside <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> to retrieve cookies.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// \`app\` directory
import { cookies, headers } from 'next/headers'

async function getData() {
  const authHeader = (await headers()).get('authorization')

  return '...'
}

export default async function Page() {
  // You can use \`cookies\` or \`headers\` inside Server Components
  // directly or in your data fetching function
  const theme = (await cookies()).get('theme')
  const data = await getData()
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// \`app\` directory
import { cookies, headers } from 'next/headers'

async function getData() {
  const authHeader = (await headers()).get('authorization')

  return '...'
}

export default async function Page() {
  // You can use \`cookies\` or \`headers\` inside Server Components
  // directly or in your data fetching function
  const theme = (await cookies()).get('theme')
  const data = await getData()
  return '...'
}</code></pre>
<h4 id="static-site-generation-getstaticprops">Static Site Generation (<code>getStaticProps</code>)</h4>
<p>In the <code>pages</code> directory, the <code>getStaticProps</code> function is used to prerender a page at build time. This function can be used to fetch data from an external API or directly from a database, and pass this data down to the entire page as it's being generated during the build.</p>
<pre data-lang='jsx title="pages/index.js"'><code>// \`pages\` directory

export async function getStaticProps() {
  const res = await fetch(\`https://...\`)
  const projects = await res.json()

  return { props: { projects } }
}

export default function Index({ projects }) {
  return projects.map((project) =&gt; &lt;div&gt;{project.name}&lt;/div&gt;)
}</code></pre>
<p>In the <code>app</code> directory, data fetching with <a href="#/docs/app/api-reference/functions/fetch"><code>fetch()</code></a> will default to <code>cache: 'force-cache'</code>, which will cache the request data until manually invalidated. This is similar to <code>getStaticProps</code> in the <code>pages</code> directory.</p>
<pre data-lang='jsx title="app/page.js"'><code>// \`app\` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(\`https://...\`)
  const projects = await res.json()

  return projects
}

export default async function Index() {
  const projects = await getProjects()

  return projects.map((project) =&gt; &lt;div&gt;{project.name}&lt;/div&gt;)
}</code></pre>
<h4 id="dynamic-paths-getstaticpaths">Dynamic paths (<code>getStaticPaths</code>)</h4>
<p>In the <code>pages</code> directory, the <code>getStaticPaths</code> function is used to define the dynamic paths that should be prerendered at build time.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>// \`pages\` directory
import PostLayout from '@/components/post-layout'

export async function getStaticPaths() {
  return {
    paths: [{ params: { id: '1' } }, { params: { id: '2' } }],
  }
}

export async function getStaticProps({ params }) {
  const res = await fetch(\`https://.../posts/\${params.id}\`)
  const post = await res.json()

  return { props: { post } }
}

export default function Post({ post }) {
  return &lt;PostLayout post={post} /&gt;
}</code></pre>
<p>In the <code>app</code> directory, <code>getStaticPaths</code> is replaced with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>.</p>
<p><a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> behaves similarly to <code>getStaticPaths</code>, but has a simplified API for returning route parameters and can be used inside <a href="#/docs/app/api-reference/file-conventions/layout">layouts</a>. The return shape of <code>generateStaticParams</code> is an array of segments instead of an array of nested <code>param</code> objects or a string of resolved paths.</p>
<pre data-lang='jsx title="app/posts/[id]/page.js"'><code>// \`app\` directory
import PostLayout from '@/components/post-layout'

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }]
}

async function getPost(params) {
  const res = await fetch(\`https://.../posts/\${(await params).id}\`)
  const post = await res.json()

  return post
}

export default async function Post({ params }) {
  const post = await getPost(params)

  return &lt;PostLayout post={post} /&gt;
}</code></pre>
<p>Using the name <code>generateStaticParams</code> is more appropriate than <code>getStaticPaths</code> for the new model in the <code>app</code> directory. The <code>get</code> prefix is replaced with a more descriptive <code>generate</code>, which sits better alone now that <code>getStaticProps</code> and <code>getServerSideProps</code> are no longer necessary. The <code>Paths</code> suffix is replaced by <code>Params</code>, which is more appropriate for nested routing with multiple dynamic segments.</p>
<hr/>
<h4 id="replacing-fallback">Replacing <code>fallback</code></h4>
<p>In the <code>pages</code> directory, the <code>fallback</code> property returned from <code>getStaticPaths</code> is used to define the behavior of a page that isn't prerendered at build time. This property can be set to <code>true</code> to show a fallback page while the page is being generated, <code>false</code> to show a 404 page, or <code>blocking</code> to generate the page at request time.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>// \`pages\` directory

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking'
  };
}

export async function getStaticProps({ params }) {
  ...
}

export default function Post({ post }) {
  return ...
}</code></pre>
<p>In the <code>app</code> directory the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>config.dynamicParams</code> property</a> controls how params outside of <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> are handled:</p>
<ul>
<li><strong><code>true</code></strong>: (default) Dynamic segments not included in <code>generateStaticParams</code> are generated on demand.</li>
<li><strong><code>false</code></strong>: Dynamic segments not included in <code>generateStaticParams</code> will return a 404.</li>
</ul>
<p>This replaces the <code>fallback: true | false | 'blocking'</code> option of <code>getStaticPaths</code> in the <code>pages</code> directory. The <code>fallback: 'blocking'</code> option is not included in <code>dynamicParams</code> because the difference between <code>'blocking'</code> and <code>true</code> is negligible with streaming.</p>
<pre data-lang='jsx title="app/posts/[id]/page.js"'><code>// \`app\` directory

export const dynamicParams = true;

export async function generateStaticParams() {
  return [...]
}

async function getPost(params) {
  ...
}

export default async function Post({ params }) {
  const post = await getPost(params);

  return ...
}</code></pre>
<p>With <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>dynamicParams</code></a> set to <code>true</code> (the default), when a route segment is requested that hasn't been generated, it will be server-rendered and cached.</p>
<h4 id="incremental-static-regeneration-getstaticprops-with-revalidate">Incremental Static Regeneration (<code>getStaticProps</code> with <code>revalidate</code>)</h4>
<p>In the <code>pages</code> directory, the <code>getStaticProps</code> function allows you to add a <code>revalidate</code> field to automatically regenerate a page after a certain amount of time.</p>
<pre data-lang='jsx title="pages/index.js"'><code>// \`pages\` directory

export async function getStaticProps() {
  const res = await fetch(\`https://.../posts\`)
  const posts = await res.json()

  return {
    props: { posts },
    revalidate: 60,
  }
}

export default function Index({ posts }) {
  return (
    &lt;Layout&gt;
      &lt;PostList posts={posts} /&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
<p>In the <code>app</code> directory, data fetching with <a href="#/docs/app/api-reference/functions/fetch"><code>fetch()</code></a> can use <code>revalidate</code>, which will cache the request for the specified amount of seconds.</p>
<pre data-lang='jsx title="app/page.js"'><code>// \`app\` directory

async function getPosts() {
  const res = await fetch(\`https://.../posts\`, { next: { revalidate: 60 } })
  const data = await res.json()

  return data.posts
}

export default async function PostList() {
  const posts = await getPosts()

  return posts.map((post) =&gt; &lt;div&gt;{post.name}&lt;/div&gt;)
}</code></pre>
<h4 id="api-routes">API Routes</h4>
<p>API Routes continue to work in the <code>pages/api</code> directory without any changes. However, they have been replaced by <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> in the <code>app</code> directory.</p>
<p>Route Handlers allow you to create custom request handlers for a given route using the Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> and <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> APIs.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function GET(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you previously used API routes to call an external API from the client, you can now use <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> instead to securely fetch data. Learn more about <a href="#/docs/app/getting-started/fetching-data">data fetching</a>.</p>
</blockquote>
<h4 id="single-page-applications">Single-Page Applications</h4>
<p>If you are also migrating to Next.js from a Single-Page Application (SPA) at the same time, see our <a href="#/docs/app/guides/single-page-applications">documentation</a> to learn more.</p>
<h3 id="step-7-styling">Step 7: Styling</h3>
<p>In the <code>pages</code> directory, global stylesheets are restricted to only <code>pages/_app.js</code>. With the <code>app</code> directory, this restriction has been lifted. Global styles can be added to any layout, page, or component.</p>
<ul>
<li><a href="#/docs/app/getting-started/css#css-modules">CSS Modules</a></li>
<li><a href="#/docs/app/getting-started/css#tailwind-css">Tailwind CSS</a></li>
<li><a href="#/docs/app/getting-started/css#global-css">Global Styles</a></li>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a></li>
<li><a href="#/docs/app/getting-started/css#external-stylesheets">External Stylesheets</a></li>
<li><a href="#/docs/app/guides/sass">Sass</a></li>
</ul>
<h4 id="tailwind-css">Tailwind CSS</h4>
<p>If you're using Tailwind CSS, you'll need to add the <code>app</code> directory to your <code>tailwind.config.js</code> file:</p>
<pre data-lang='js title="tailwind.config.js"'><code>module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // &lt;-- Add this line
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}</code></pre>
<p>You'll also need to import your global styles in your <code>app/layout.js</code> file:</p>
<pre data-lang='jsx title="app/layout.js"'><code>import '../styles/globals.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Learn more about <a href="#/docs/app/getting-started/css#tailwind-css">styling with Tailwind CSS</a></p>
<h2 id="using-app-router-together-with-pages-router">Using App Router together with Pages Router</h2>
<p>When navigating between routes served by the different Next.js routers, there will be a hard navigation. Automatic link prefetching with <code>next/link</code> will not prefetch across routers.</p>
<p>Instead, you can <a href="https://vercel.com/guides/optimizing-hard-navigations">optimize navigations</a> between App Router and Pages Router to retain the prefetched and fast page transitions. <a href="https://vercel.com/guides/optimizing-hard-navigations">Learn more</a>.</p>
<h2 id="codemods">Codemods</h2>
<p>Next.js provides Codemod transformations to help upgrade your codebase when a feature is deprecated. See <a href="#/docs/app/guides/upgrading/codemods">Codemods</a> for more information.</p>
`
})
