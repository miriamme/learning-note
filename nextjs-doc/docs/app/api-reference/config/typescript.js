registerDocument("/docs/app/api-reference/config/typescript", {
  ko: `<p>Next.js는 TypeScript를 내장하여 필요한 패키지를 자동으로 설치하고 <code>create-next-app</code>을 사용하여 새로운 프로젝트를 만들 때 적절한 설정을 구성합니다.</p>
<p>기존 프로젝트에 TypeScript를 추가하려면 <code>.ts</code> / <code>.tsx</code>로 파일을 이름을 변경하십시오. <code>next dev</code> 및 <code>next build</code>를 실행하여 필요한 의존도를 자동으로 설치하고 권장 설정 옵션으로 <code>tsconfig.json</code> 파일을 추가하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p>이미 <code>jsconfig.json</code> 파일이 있는 경우, 이전 <code>jsconfig.json</code>에서 새 <code>tsconfig.json</code> 파일로 경로 컴파일러 옵션을 복사하고, 이전 <code>jsconfig.json</code> 파일을 삭제합니다.</p>
</blockquote>
<h2 id="using-typescript-7">TypeScript 7.를 사용하여</h2>
<p><a href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/">TypeScript 7</a>은 현재 JavaScript 컴파일러 API를 제공하지 않습니다. <code>next build</code> 중에 TypeScript 7을 사용하려면 프로젝트에 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D typescript@^7</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D typescript@^7</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D typescript@^7</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D typescript@^7</code></pre>
<p>Next.js는 프로젝트 로컬 <code>tsc</code> CLI를 기본적으로 사용하므로 추가 구성이 필요하지 않습니다. 대신 JavaScript 컴파일러 API를 사용하려면 <a href="#/docs/app/api-reference/config/next-config-js/useTypeScriptCli">experimental.useTypeScriptCli</a>를 <code>false</code>로 설정하십시오.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>CLI 유형 검사는 네이티브 <code>tsc</code> 진단을 인쇄합니다. 다음을 적용하지 않습니다.js-specific code 프레임 또는 경로, 페이지, 레이아웃, 또는 경로 핸들러에 대한 오류를 다시 작성합니다.</li>
<li>CLI는 <code>tsconfig</code> 파일에 의해 선택된 전체 프로젝트를 확인합니다. 이 테스트 파일과 <code>.next/dev/types</code>를 포함하면 그 구성에 의해 포함 됩니다. <a href="#/docs/app/api-reference/cli/next#next-build-options">next build --debug-build-paths</a>는 입력된 파일이 좁은지 않습니다. 이 옵션과 함께 사용할 때 경고를 생성합니다.</li>
<li><a href="#/docs/app/api-reference/config/typescript#custom-tsconfig-path">typescript.tsconfigPath</a>은 <code>tsc</code>로 전달된 구성을 선택해야 합니다. <a href="#/docs/app/api-reference/config/typescript#disabling-typescript-errors-in-production">typescript.ignoreBuildErrors</a>는 CLI 검수기를 포함한 유형 검사 단계를 건너 뛰고 있습니다.</li>
<li><code>experimental.useTypeScriptCli</code>은 실험적이고 행동이 변경 될 수 있습니다.</li>
</ul>
</blockquote>
<h2 id="ide-plugin">IDE 플러그인</h2>
<p>Next.js는 VS Code 등의 편집기에서 고급 타입 검사와 자동 완성을 사용할 수 있도록 전용 TypeScript 플러그인과 타입 검사기를 제공합니다.</p>
<p>VS Code에서 다음 순서로 플러그인을 활성화하세요.</p>
<ol>
<li>명령 팔레트를 엽니다(<code>Ctrl/⌘</code> + <code>Shift</code> + <code>P</code>).</li>
<li>“TypeScript: Select TypeScript Version”을 검색합니다.</li>
<li>“Use Workspace Version”을 선택합니다.</li>
</ol>
<p><img alt="TypeScript Command Palette" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/typescript-command-palette.png"/></p>
<p>이제 파일을 편집 할 때 사용자 정의 플러그인이 활성화됩니다. 기본적으로 프로젝트 로컬 <code>tsc</code> CLI는 <code>next build</code>를 실행할 때 사용됩니다. <a href="#/docs/app/api-reference/config/typescript#using-typescript-7">experimental.useTypeScriptCli</a>를 <code>false</code>로 설정하여 사용자 정의 유형 체크너를 대신 사용하십시오.</p>
<p>TypeScript 플러그인</p>
<ul>
<li>세그먼트 설정 옵션의 유효값이 전달되는 경우 경고. <a href="#/docs/app/api-reference/file-conventions/route-segment-config">↗ segment config options</a></li>
<li>사용 가능한 옵션 및 in-context 문서 표시.</li>
<li><code>'use client'</code> 지시어를 올바르게 사용하도록 한다.</li>
<li>클라이언트 후크 (<code>useState</code>)를 처리하는 것은 클라이언트 컴포넌트에서만 사용됩니다.</li>
</ul>
<blockquote>
<p>😀 시계</p>
<p>내장형 타입 스크립트 플러그인 → YouTube (3 분)에 대해 알아 <a href="https://www.youtube.com/watch?v=pqMqn9fKEf8">↗ YouTube (3 minutes)</a></p>
</blockquote>
<h2 id="end-to-end-type-safety">End-to-End Type Safety</h2>
<p>Next.js App Router는 유형의 안전이 강화되었습니다. 이 기능은 다음과 같습니다.</p>
<ol>
<li><code>fetch</code>ing 함수와 페이지 사이의 데이터의 일련이 없습니다. 컴포넌트, 레이아웃 및 서버의 페이지에 <code>fetch</code>을 직접 사용할 수 있습니다. 이 데이터는 React의 소비에 대한 클라이언트 측에 전달하기 위해 serialized (converted to string)가 필요하지 않습니다. 대신 <code>app</code>는 Server 컴포넌트를 기본적으로 사용하므로 <code>Date</code>, <code>Map</code>, <code>Set</code> 등과 같은 값을 사용할 수 있으며 추가 단계가 없는 경우 더 많은 값을 사용할 수 있습니다. 이전에는 다음의 서버와 클라이언트 사이에 경계를 입력해야 합니다.js-specific type.</li>
<li>컴포넌트 사이의 간소화 된 데이터 흐름 : 루트 레이아웃의 호의 <code>_app</code>의 제거로, 그것은 이제 컴포넌트와 <code>pages</code> 사이의 데이터 흐름을 시각화하는 것이 더 쉽습니다. 이전, 개인 <code>pages</code> 및 <code>_app</code> 사이의 데이터는 유형이 어렵고 혼란스러운 버그를 소개 할 수 있었다. App Router에서 데이터를 태칭하는 것은 더 이상 문제가 없습니다. <a href="#/docs/app/getting-started/fetching-data">↗ colocated data fetching</a></li>
</ol>
<p><a href="#/docs/app/getting-started/fetching-data">Data Fetching in Next.js</a>는 이제 데이터베이스 또는 콘텐츠 공급자 선택에 대해 사전 작성 없이 최종 업데이트 유형의 안전에 가까운 역할을 합니다.</p>
<p>우리는 당신이 정상적인 TypeScript로 기대할 것 같이 응답 데이터를 입력할 수 있습니다. 예를 들면:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>async function getData() {
  const res = await fetch('https://api.example.com/...')
  // The return value is *not* serialized
  // You can return Date, Map, Set, etc.
  return res.json()
}

export default async function Page() {
  const name = await getData()

  return '...'
}</code></pre>
<p>완전한 엔드 투 엔드 타입 안전에 대한, 이 또한 데이터베이스 또는 콘텐츠 제공 업체가 TypeScript를 지원해야 합니다. 이것은 <a href="https://en.wikipedia.org/wiki/Object%E2%80%93relational_mapping">ORM</a> 또는 유형 안전 쿼리 빌더를 사용하여 수행 할 수 있습니다.</p>
<h2 id="route-aware-type-helpers">Route-Aware Type Helpers</h2>
<p>Next.js는 App Router 경로 유형의 글로벌 돕기 생성. 이들은 <code>next dev</code>, <code>next build</code> 또는 <a href="#/docs/app/api-reference/cli/next#next-typegen-options">next typegen</a>를 통해 가져오기 없이 사용할 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/page#page-props-helper"><code>PageProps</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper"><code>LayoutProps</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route#route-context-helper"><code>RouteContext</code></a></li>
</ul>
<p>Route 리터는 경로 그룹 폴더를 제외하고 동적 세그먼트를 보존합니다. <a href="#/docs/app/api-reference/file-conventions/route-groups">↗ route group</a></p>
<table>
<thead>
<tr>
<th>파일 형식</th>
<th>Type Helper</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/(marketing)/blog/[slug]/page.tsx</code></td>
<td><code>PageProps&lt;'/blog/[slug]'&gt;</code></td>
</tr>
<tr>
<td><code>app/(marketing)/layout.tsx</code></td>
<td><code>LayoutProps&lt;'/'&gt;</code></td>
</tr>
<tr>
<td><code>app/(api)/users/[id]/route.ts</code></td>
<td><code>RouteContext&lt;'/users/[id]'&gt;</code></td>
</tr>
</tbody></table>
<h2 id="next-envdts"><code>next-env.d.ts</code></h2>
<p>Next.js는 프로젝트 루트에 <code>next-env.d.ts</code> 파일을 생성합니다. 이 파일 참조 Next.js 유형 정의, TypeScript를 사용하여 비 코드 가져오기 (이미지, 스타일 시트, 기타) 및 Next.js-specific 유형을 인식 할 수 있습니다.</p>
<p><code>next dev</code>, <code>next build</code> 또는 <a href="#/docs/app/api-reference/cli/next#next-typegen-options">next typegen</a>를 실행하면 이 파일을 재생합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>next-env.d.ts</code>은 Next.js에 의해 관리됩니다. 그 내용은 구현 세부 사항이며 시간이 넘을 수 있습니다. <code>.gitignore</code>에 추가하십시오. 이미 파일을 추적하면 Git에서 제거하십시오. 이 파일을 수동으로 편집하지 마십시오.</li>
<li><code>tsconfig.json</code> <code>include</code> 배열 (<code>create-next-app</code>는 자동으로) 파일에 있어야합니다.</li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="type-checking-nextjs-configuration-files">Next.js 구성 파일 확인</h3>
<p><code>next.config.ts</code>을 사용하여 TypeScript 및 import 타입을 사용할 수 있습니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
}

export default nextConfig</code></pre>
<p><code>next.config.ts</code>의 모듈 해상도는 현재 CommonJS에 제한됩니다. 그러나 ECMAScript Module (ESM) 구문은 Node.js 기본 TypeScript 해결기를 사용하여 Node.js v22.10.0 이상에서 사용할 수 있습니다. <a href="#/docs/app/api-reference/config/typescript#using-nodejs-native-typescript-resolver-for-nextconfigts">↗ using Node.js native TypeScript resolver</a></p>
<p><code>next.config.js</code> 파일을 사용할 때, JSDoc을 사용하여 IDE에서 확인한 일부 유형이 추가될 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
}

module.exports = nextConfig</code></pre>
<h3 id="using-nodejs-native-typescript-resolver-for-nextconfigts">Node.js Native TypeScript Resolver를 사용하여 <code>next.config.ts</code>에 대해</h3>
<blockquote>
<p><strong>Note:</strong></p>
<p>Node.js v22.10.0+에서만 사용 가능하며, 기능 활성화시만 사용할 수 있습니다. Next.js는 활성화하지 않습니다.</p>
</blockquote>
<p>Next.js는 <a href="https://nodejs.org/api/process.html#processfeaturestypescript">process.features.typescript</a>을 통해 Node.js native TypeScript 해결자를 검출하고 v22.10.0에 추가했습니다. 현재 <code>next.config.ts</code>는 <code>await</code>과 동적 <code>import()</code>을 포함한 네이티브 ESM을 사용할 수 있습니다. 이 메커니즘은 Node의 해결자의 기능과 제한을 상속합니다. <a href="https://nodejs.org/api/typescript.html">↗ Node.js native TypeScript resolver</a></p>
<p>Node.js 버전 v22.18.0+에서 <code>process.features.typescript</code>은 기본적으로 활성화됩니다. v22.10.0와 22.17.x 사이의 버전의 경우 <code>NODE_OPTIONS=--experimental-transform-types</code>로 선택됩니다.</p>
<pre data-lang='bash title="Terminal"'><code>NODE_OPTIONS=--experimental-transform-types next &lt;command&gt;</code></pre>
<h4 id="for-commonjs-projects-default">CommonJS Projects (기본값)</h4>
<p><code>next.config.ts</code>은 CommonJS 프로젝트의 네이티브 ESM 구문을 지원하지만 Node.js는 아직 <code>next.config.ts</code>이 기본적으로 CommonJS 파일이며, Node.js에서 모듈 구문이 감지되면 ESM 파일들을 다시 비교합니다. 따라서, 우리는 명시적으로 ESM 모듈을 나타내는 CommonJS 프로젝트에 대한 <code>next.config.mts</code> 파일을 사용하는 것이 좋습니다.</p>
<pre data-lang='ts title="next.config.mts"'><code>import type { NextConfig } from 'next'

// Top-level await and dynamic import are supported
const flags = await import('./flags.js').then((m) =&gt; m.default ?? m)

const nextConfig: NextConfig = {
  /* config options here */
  typedRoutes: Boolean(flags?.typedRoutes),
}

export default nextConfig</code></pre>
<h4 id="for-esm-projects">ESM Projects</h4>
<p><code>"type"</code>이 <code>package.json</code>에서 <code>"module"</code>로 설정되면 프로젝트는 ESM을 사용합니다. Node.js docs에서 이 설정에 대해 자세히 알아보세요. 이 경우, ESM 구문으로 <code>next.config.ts</code>를 직접 쓸 수 있습니다. <a href="https://nodejs.org/api/packages.html#type">↗ in the Node.js docs</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>"type": "module"</code>을 <code>package.json</code>에서 사용하면 프로젝트의 모든 <code>.js</code> 및 <code>.ts</code> 파일이 기본적으로 ESM 모듈로 처리됩니다. 필요한 경우 CommonJS 구문을 <code>.cjs</code> 또는 <code>.cts</code> 확장으로 변경할 수 있습니다.</p>
</blockquote>
<h3 id="statically-typed-links">Statically Typed 링크</h3>
<p>Next.js는 <code>next/link</code>을 사용 할 때 태스 및 기타 오류를 방지하기 위해 자원을 입력 할 수 있으며 페이지 사이에 탐색 할 때 유형의 안전이 향상됩니다.</p>
<p><code>next/link</code>의 <code>href</code> prop에 대한 페이지와 앱 라우터 모두에서 작동합니다. 앱 라우터에서 <code>push</code>, <code>replace</code> 및 <code>prefetch</code>과 같은 <code>next/navigation</code> 방법을 유형합니다. 그것은 페이지 라우터의 <code>next/router</code> 방법을 입력하지 않습니다.</p>
<p>리터 <code>href</code> 문자열은 유효하며, 비 리터 <code>href</code>s는 <code>as Route</code>로 캐스트를 요구할 수 있습니다.</p>
<p>이 기능을 선택하려면 <code>typedRoutes</code>을 활성화해야하며, TypeScript를 사용해야 합니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typedRoutes: true,
}

export default nextConfig</code></pre>
<p>Next.js는 <code>.next/types</code>의 링크 정의를 생성하여 애플리케이션의 모든 기존 경로에 대한 정보를 포함하며 TypeScript는 잘못된 링크에 대한 귀하의 편집기에서 피드백을 제공 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>create-next-app</code>없이 프로젝트를 설정하면 생성 된 Next.js 유형이 <code>.next/types/**/*.ts</code>를 <code>include</code> 배열에 <code>tsconfig.json</code>에 추가하여 포함되어 있습니다.</p>
</blockquote>
<pre data-lang='json highlight={4} title="tsconfig.json"'><code>{
  "include": [
    "next-env.d.ts",
    ".next/types/**/*.ts",
    "**/*.ts",
    "**/*.tsx"
  ],
  "exclude": ["node_modules"]
}</code></pre>
<p>현재, 지원에는 동적 세그먼트를 포함하여 문자열 리터럴이 포함되어 있습니다. 비 리터럴 문자열의 경우 <code>as Route</code>로 수동으로 캐스팅해야 합니다. 아래 예는 <code>next/link</code> 및 <code>next/navigation</code> 사용법을 보여줍니다.</p>
<pre data-lang='tsx title="app/example-client.tsx"'><code>'use client'

import type { Route } from 'next'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Example() {
  const router = useRouter()
  const slug = 'nextjs'

  return (
    &lt;&gt;
      {/* Link: literal and dynamic */}
      &lt;Link href="/about" /&gt;
      &lt;Link href={\`/blog/\${slug}\`} /&gt;
      &lt;Link href={('/blog/' + slug) as Route} /&gt;
      {/* TypeScript error if href is not a valid route */}
      &lt;Link href="/aboot" /&gt;

      {/* Router: literal and dynamic strings are validated */}
      &lt;button onClick={() =&gt; router.push('/about')}&gt;Push About&lt;/button&gt;
      &lt;button onClick={() =&gt; router.replace(\`/blog/\${slug}\`)}&gt;
        Replace Blog
      &lt;/button&gt;
      &lt;button onClick={() =&gt; router.prefetch('/contact')}&gt;
        Prefetch Contact
      &lt;/button&gt;

      {/* For non-literal strings, cast to Route */}
      &lt;button onClick={() =&gt; router.push(('/blog/' + slug) as Route)}&gt;
        Push Non-literal Blog
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>프록시에 의해 정의된 리디렉션 경로에 대한 동일 적용:</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/proxy-redirect') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}</code></pre>
<pre data-lang='tsx title="app/some/page.tsx"'><code>import type { Route } from 'next'
import Link from 'next/link'

export default function Page() {
  return &lt;Link href={'/proxy-redirect' as Route}&gt;Link Text&lt;/Link&gt;
}</code></pre>
<p><code>next/link</code>를 감싸는 사용자 정의 컴포넌트에서 <code>href</code>을 허용하려면 일반을 사용하십시오.</p>
<pre data-lang="tsx"><code>import type { Route } from 'next'
import Link from 'next/link'

function Card&lt;T extends string&gt;({ href }: { href: Route&lt;T&gt; | URL }) {
  return (
    &lt;Link href={href}&gt;
      &lt;div&gt;My Card&lt;/div&gt;
    &lt;/Link&gt;
  )
}</code></pre>
<p>간단한 데이터 구조를 입력하고 링크 렌더링을 할 수 있습니다 :</p>
<pre data-lang='ts title="components/nav-items.ts"'><code>import type { Route } from 'next'

type NavItem&lt;T extends string = string&gt; = {
  href: T
  label: string
}

export const navItems: NavItem&lt;Route&gt;[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
]</code></pre>
<p>그런 다음, 링크 렌더링 항목에 대한지도 :</p>
<pre data-lang='tsx title="components/nav.tsx"'><code>import Link from 'next/link'
import { navItems } from './nav-items'

export function Nav() {
  return (
    &lt;nav&gt;
      {navItems.map((item) =&gt; (
        &lt;Link key={item.href} href={item.href}&gt;
          {item.label}
        &lt;/Link&gt;
      ))}
    &lt;/nav&gt;
  )
}</code></pre>
<blockquote>
<p>어떻게 작동합니까?</p>
<p>실행시 <code>next typegen</code>, <code>next dev</code> 또는 <code>next build</code>, Next.js는 <code>.next</code> 내부의 숨겨진 <code>.d.ts</code> 파일을 생성하여 애플리케이션에 대한 모든 기존 경로에 대한 정보를 포함 (<code>href</code> 유형의 <code>Link</code>). 이 <code>.d.ts</code> 파일은 <code>tsconfig.json</code> 및 TypeScript 컴파일러에 포함되어 있으며 <code>.d.ts</code>가 확인되며 잘못된 링크에 대한 편집기에서 피드백을 제공합니다.</p>
</blockquote>
<h3 id="type-intellisense-for-environment-variables">환경 변수에 대한 IntelliSense를 입력</h3>
<p>개발 중 Next.js는 <code>.next/types</code>의 <code>.d.ts</code> 파일을 생성하여 편집자의 IntelliSense에 대한 로드된 환경 변수에 대한 정보를 포함합니다. 동일한 환경 변수 키가 여러 파일에서 정의되면 <a href="#/docs/app/guides/environment-variables#environment-variable-load-order">환경 변수 로드 주문</a>에 따라 deduplicated.</p>
<p>이 기능을 선택하려면 <code>experimental.typedEnv</code>을 활성화해야하며, TypeScript를 사용해야 합니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    typedEnv: true,
  },
}

export default nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Types는 <code>.env.production*</code> 파일에서 기본적으로 변수를 제외하는 개발 실행 시간에 로드된 환경 변수에 근거하여 생성됩니다. 생산적 변수를 포함하려면 <code>next dev</code>를 <code>NODE_ENV=production</code>로 실행하십시오.</p>
</blockquote>
<h3 id="with-async-server-components">Async Server 컴포넌트와</h3>
<p>TypeScript를 가진 <code>async</code> Server Component를 사용하려면 TypeScript <code>5.1.3</code> 이상, <code>@types/react</code> <code>18.2.8</code> 이상으로 사용해야 합니다.</p>
<p>TypeScript의 이전 버전을 사용한다면, <code>'Promise&lt;Element&gt;' is not a valid JSX element</code> 유형 오류가 보일 수 있습니다. TypeScript와 <code>@types/react</code>의 최신 버전으로 업데이트하면 이 문제를 해결해야 합니다.</p>
<h3 id="incremental-type-checking">Incremental 유형 검사</h3>
<p><code>v10.2.1</code> Next.js가 <code>tsconfig.json</code>에서 활성화될 때 incremental type을 지원하므로 더 큰 애플리케이션에 입력할 수 있습니다. <a href="https://www.typescriptlang.org/tsconfig#incremental">↗ incremental type checking</a></p>
<h3 id="custom-tsconfig-path">관례 <code>tsconfig</code> 경로</h3>
<p>일부 경우에 빌드 또는 툴링에 대한 다른 TypeScript 구성을 사용하려면. 이를 위해 <code>next.config.ts</code>의 <code>typescript.tsconfigPath</code>을 다음의 <code>tsconfig</code> 파일로 설정하십시오.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typescript: {
    tsconfigPath: 'tsconfig.build.json',
  },
}

export default nextConfig</code></pre>
<p>예를 들어, 생산 빌드에 대한 다른 구성으로 전환합니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  typescript: {
    tsconfigPath: isProd ? 'tsconfig.build.json' : 'tsconfig.json',
  },
}

export default nextConfig</code></pre>
<p>왜 당신은 빌드에 별도의 <code>tsconfig</code>을 사용할 수 있습니다</p>
<p>모노레포지와 같은 시나리오에서 편안한 체크를 할 필요가 있습니다., 빌드는 또한 프로젝트의 표준과 일치하지 않는 공유 의존성을 검증, 또는 CI에서 느슨한 체크를 계속 전달하는 동안 로컬로 엄격한 TypeScript 설정 (그리고 여전히 잘못을 강조하기 위해 IDE를 원).</p>
<p>예를 들어, 프로젝트가 <code>useUnknownInCatchVariables</code>을 사용하지만 일부 모노레포 의존성 여전히 <code>any</code>를 가정합니다.</p>
<pre data-lang='json title="tsconfig.build.json"'><code>{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "useUnknownInCatchVariables": false
  }
}</code></pre>
<p><code>tsconfig.json</code>을 통해 엄격한 편집기를 유지하면서 생산 빌드를 사용하면 편안한 설정을 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>IDEs는 일반적으로 진단 및 IntelliSense에 대한 <code>tsconfig.json</code>을 읽습니다. 따라서 생산 빌드가 교체 된 구성을 사용할 때 IDE 경고를 볼 수 있습니다. 편집기에서 패리티를 원하면 중요한 옵션이 있습니다.</li>
<li>개발에서 <code>tsconfig.json</code>만 변경할 수 있습니다. <code>typescript.tsconfigPath</code>를 통해 다른 파일 이름을 편집하면 dev 서버를 다시 시작하여 변경 사항을 적용할 수 있습니다.</li>
<li>구성된 파일은 <code>next dev</code>, <code>next build</code>, <code>next typegen</code>에서 사용됩니다.</li>
</ul>
</blockquote>
<h3 id="custom-distdir">관례 <code>distDir</code></h3>
<p>Next.js는 <code>tsconfig.json</code>을 업데이트하여 <a href="#/docs/app/api-reference/config/next-config-js/distDir">distDir</a>에서 생성된 유형이 포함될 수 있습니다. <code>distDir</code>를 변경하면, 이전 경로가 포함될 수 있습니다.</p>
<h3 id="disabling-typescript-errors-in-production">TypeScript 오류를 생산</h3>
<p>Next.js는 TypeScript 오류가 프로젝트에 존재하는 경우 생산 빌드 (<code>next build</code>)를 실패합니다.</p>
<p>Next.js와 같은 경우 애플리케이션이 오류가 발생했을 때라도 생산 코드를 위험하게 생산할 수 있습니다. 내장형 검사 단계가 비활성화됩니다.</p>
<p>사용 중인 경우, 빌드 또는 배포 프로세스의 일부로 유형 체크를 실행해야 합니다. 그렇지 않으면 매우 위험합니다.</p>
<p><code>next.config.ts</code>를 열고 <a href="#/docs/app/api-reference/config/next-config-js/typescript">typescript</a> config에서 무시BuildErrors 옵션을 활성화하십시오.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
}

export default nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p>TypeScript 오류를 확인하려면 <code>tsc --noEmit</code>을 실행할 수 있습니다. 이는 배포하기 전에 TypeScript 오류를 확인하기 위해 CI/CD 파이프라인에 유용합니다.</p>
</blockquote>
<h3 id="custom-type-declarations">사용자 정의 유형 선언</h3>
<p>사용자 정의 유형을 선언 할 때, <code>next-env.d.ts</code>을 수정하기 위해 유혹 될 수 있습니다. 그러나이 파일은 자동으로 생성되므로 변경 사항이 중복됩니다. 대신 새로운 파일을 만들려면 <code>new-types.d.ts</code>를 호출하고 <code>tsconfig.json</code>에 참조하십시오.</p>
<pre data-lang='json title="tsconfig.json"'><code>{
  "compilerOptions": {
    "skipLibCheck": true
    //...truncated...
  },
  "include": [
    "new-types.d.ts",
    "next-env.d.ts",
    ".next/types/**/*.ts",
    "**/*.ts",
    "**/*.tsx"
  ],
  "exclude": ["node_modules"]
}</code></pre>
<h2 id="version-changes">버전 변경</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td>TypeScript 프로젝트에 추가된 <a href="#/docs/app/api-reference/config/typescript#type-checking-nextjs-configuration-files">next.config.ts</a> 지원.</td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td>정적 유형의 링크는 베타에서 사용할 수 있습니다.</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td><a href="#/docs/architecture/nextjs-compiler">SWC</a>는 기본적으로 TypeScript와 TSX를 컴파일하여 더 빠른 빌드를 위해 사용됩니다.</td>
</tr>
<tr>
<td><code>v10.2.1</code></td>
<td><code>tsconfig.json</code>에서 활성화할 때 추가된 지원 확인을 처리할 수 있습니다. <a href="https://www.typescriptlang.org/tsconfig#incremental">↗ Incremental 유형 검사</a></td>
</tr>
</tbody></table>
`,
  en: `<p>Next.js comes with built-in TypeScript, automatically installing the necessary packages and configuring the proper settings when you create a new project with <code>create-next-app</code>.</p>
<p>To add TypeScript to an existing project, rename a file to <code>.ts</code> / <code>.tsx</code>. Run <code>next dev</code> and <code>next build</code> to automatically install the necessary dependencies and add a <code>tsconfig.json</code> file with the recommended config options.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you already have a <code>jsconfig.json</code> file, copy the <code>paths</code> compiler option from the old <code>jsconfig.json</code> into the new <code>tsconfig.json</code> file, and delete the old <code>jsconfig.json</code> file.</p>
</blockquote>
<h2 id="using-typescript-7">Using TypeScript 7</h2>
<p><a href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/">TypeScript 7</a> does not currently provide the JavaScript compiler API. To use TypeScript 7 during <code>next build</code>, install it in your project:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D typescript@^7</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D typescript@^7</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D typescript@^7</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D typescript@^7</code></pre>
<p>Next.js uses the project-local <code>tsc</code> CLI by default, so no additional configuration is required. To use the JavaScript compiler API instead, set <a href="#/docs/app/api-reference/config/next-config-js/useTypeScriptCli"><code>experimental.useTypeScriptCli</code></a> to <code>false</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>CLI type checking prints the native <code>tsc</code> diagnostics. It does not apply Next.js-specific code frames or rewrite errors for routes, pages, layouts, or route handlers.</li>
<li>The CLI checks the complete project selected by your <code>tsconfig</code> file. This includes test files and <code>.next/dev/types</code> when they are included by that configuration. <a href="#/docs/app/api-reference/cli/next#next-build-options"><code>next build --debug-build-paths</code></a> does not narrow the files that are type checked and produces a warning when used with this option.</li>
<li><a href="#/docs/app/api-reference/config/typescript#custom-tsconfig-path"><code>typescript.tsconfigPath</code></a> continues to select the configuration passed to <code>tsc</code>. <a href="#/docs/app/api-reference/config/typescript#disabling-typescript-errors-in-production"><code>typescript.ignoreBuildErrors</code></a> skips the type-checking step, including the CLI checker.</li>
<li><code>experimental.useTypeScriptCli</code> is experimental and its behavior may change.</li>
</ul>
</blockquote>
<h2 id="ide-plugin">IDE Plugin</h2>
<p>Next.js includes a custom TypeScript plugin and type checker, which VSCode and other code editors can use for advanced type-checking and auto-completion.</p>
<p>You can enable the plugin in VS Code by:</p>
<ol>
<li>Opening the command palette (<code>Ctrl/⌘</code> + <code>Shift</code> + <code>P</code>)</li>
<li>Searching for "TypeScript: Select TypeScript Version"</li>
<li>Selecting "Use Workspace Version"</li>
</ol>
<p><img alt="TypeScript Command Palette" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/typescript-command-palette.png"/></p>
<p>Now, when editing files, the custom plugin will be enabled. By default, the project-local <code>tsc</code> CLI is used when running <code>next build</code>. Set <a href="#/docs/app/api-reference/config/typescript#using-typescript-7"><code>experimental.useTypeScriptCli</code></a> to <code>false</code> to use the custom type checker instead.</p>
<p>The TypeScript plugin can help with:</p>
<ul>
<li>Warning if invalid values for <a href="#/docs/app/api-reference/file-conventions/route-segment-config">segment config options</a> are passed.</li>
<li>Showing available options and in-context documentation.</li>
<li>Ensuring the <code>'use client'</code> directive is used correctly.</li>
<li>Ensuring client hooks (like <code>useState</code>) are only used in Client Components.</li>
</ul>
<blockquote>
<p><strong>🎥 Watch:</strong></p>
<p>Learn about the built-in TypeScript plugin → <a href="https://www.youtube.com/watch?v=pqMqn9fKEf8">YouTube (3 minutes)</a></p>
</blockquote>
<h2 id="end-to-end-type-safety">End-to-End Type Safety</h2>
<p>The Next.js App Router has <strong>enhanced type safety</strong>. This includes:</p>
<ol>
<li><strong>No serialization of data between fetching function and page</strong>: You can <code>fetch</code> directly in components, layouts, and pages on the server. This data <em>does not</em> need to be serialized (converted to a string) to be passed to the client side for consumption in React. Instead, since <code>app</code> uses Server Components by default, we can use values like <code>Date</code>, <code>Map</code>, <code>Set</code>, and more without any extra steps. Previously, you needed to manually type the boundary between server and client with Next.js-specific types.</li>
<li><strong>Streamlined data flow between components</strong>: With the removal of <code>_app</code> in favor of root layouts, it is now easier to visualize the data flow between components and pages. Previously, data flowing between individual <code>pages</code> and <code>_app</code> were difficult to type and could introduce confusing bugs. With <a href="#/docs/app/getting-started/fetching-data">colocated data fetching</a> in the App Router, this is no longer an issue.</li>
</ol>
<p><a href="#/docs/app/getting-started/fetching-data">Data Fetching in Next.js</a> now provides as close to end-to-end type safety as possible without being prescriptive about your database or content provider selection.</p>
<p>We're able to type the response data as you would expect with normal TypeScript. For example:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>async function getData() {
  const res = await fetch('https://api.example.com/...')
  // The return value is *not* serialized
  // You can return Date, Map, Set, etc.
  return res.json()
}

export default async function Page() {
  const name = await getData()

  return '...'
}</code></pre>
<p>For <em>complete</em> end-to-end type safety, this also requires your database or content provider to support TypeScript. This could be through using an <a href="https://en.wikipedia.org/wiki/Object%E2%80%93relational_mapping">ORM</a> or type-safe query builder.</p>
<h2 id="route-aware-type-helpers">Route-Aware Type Helpers</h2>
<p>Next.js generates global helpers for App Router route types. These are available without imports and are generated during <code>next dev</code>, <code>next build</code>, or via <a href="#/docs/app/api-reference/cli/next#next-typegen-options"><code>next typegen</code></a>:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/page#page-props-helper"><code>PageProps</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper"><code>LayoutProps</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route#route-context-helper"><code>RouteContext</code></a></li>
</ul>
<p>Route literals exclude <a href="#/docs/app/api-reference/file-conventions/route-groups">route group</a> folders and preserve dynamic segments:</p>
<table>
<thead>
<tr>
<th>File</th>
<th>Type helper</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/(marketing)/blog/[slug]/page.tsx</code></td>
<td><code>PageProps&lt;'/blog/[slug]'&gt;</code></td>
</tr>
<tr>
<td><code>app/(marketing)/layout.tsx</code></td>
<td><code>LayoutProps&lt;'/'&gt;</code></td>
</tr>
<tr>
<td><code>app/(api)/users/[id]/route.ts</code></td>
<td><code>RouteContext&lt;'/users/[id]'&gt;</code></td>
</tr>
</tbody></table>
<h2 id="next-envdts"><code>next-env.d.ts</code></h2>
<p>Next.js generates a <code>next-env.d.ts</code> file in your project root. This file references Next.js type definitions, allowing TypeScript to recognize non-code imports (images, stylesheets, etc.) and Next.js-specific types.</p>
<p>Running <code>next dev</code>, <code>next build</code>, or <a href="#/docs/app/api-reference/cli/next#next-typegen-options"><code>next typegen</code></a> regenerates this file.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>next-env.d.ts</code> is managed by Next.js. Its contents are an implementation detail and may change over time. Add it to <code>.gitignore</code>. If your project already tracks the file, remove it from Git. Do not edit this file manually.</li>
<li>The file must be in your <code>tsconfig.json</code> <code>include</code> array (<code>create-next-app</code> does this automatically).</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="type-checking-nextjs-configuration-files">Type Checking Next.js Configuration Files</h3>
<p>You can use TypeScript and import types in your Next.js configuration by using <code>next.config.ts</code>.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
}

export default nextConfig</code></pre>
<p>Module resolution in <code>next.config.ts</code> is currently limited to CommonJS. However, ECMAScript Modules (ESM) syntax is available when <a href="#/docs/app/api-reference/config/typescript#using-nodejs-native-typescript-resolver-for-nextconfigts">using Node.js native TypeScript resolver</a> for Node.js v22.10.0 and higher.</p>
<p>When using the <code>next.config.js</code> file, you can add some type checking in your IDE using JSDoc as below:</p>
<pre data-lang='js title="next.config.js"'><code>// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
}

module.exports = nextConfig</code></pre>
<h3 id="using-nodejs-native-typescript-resolver-for-nextconfigts">Using Node.js Native TypeScript Resolver for <code>next.config.ts</code></h3>
<blockquote>
<p><strong>Note:</strong></p>
<p>Available on Node.js v22.10.0+ and only when the feature is enabled. Next.js does not enable it.</p>
</blockquote>
<p>Next.js detects the <a href="https://nodejs.org/api/typescript.html">Node.js native TypeScript resolver</a> via <a href="https://nodejs.org/api/process.html#processfeaturestypescript"><code>process.features.typescript</code></a>, added in <strong>v22.10.0</strong>. When present, <code>next.config.ts</code> can use native ESM, including top‑level <code>await</code> and dynamic <code>import()</code>. This mechanism inherits the capabilities and limitations of Node's resolver.</p>
<p>In Node.js versions <strong>v22.18.0+</strong>, <code>process.features.typescript</code> is enabled by default. For versions between <strong>v22.10.0</strong> and <strong>22.17.x</strong>, opt in with <code>NODE_OPTIONS=--experimental-transform-types</code>:</p>
<pre data-lang='bash title="Terminal"'><code>NODE_OPTIONS=--experimental-transform-types next &lt;command&gt;</code></pre>
<h4 id="for-commonjs-projects-default">For CommonJS Projects (Default)</h4>
<p>Although <code>next.config.ts</code> supports native ESM syntax in CommonJS projects, Node.js will still assume <code>next.config.ts</code> is a CommonJS file by default, resulting in Node.js reparsing the file as ESM when module syntax is detected. Therefore, we recommend using the <code>next.config.mts</code> file for CommonJS projects to explicitly indicate it's an ESM module:</p>
<pre data-lang='ts title="next.config.mts"'><code>import type { NextConfig } from 'next'

// Top-level await and dynamic import are supported
const flags = await import('./flags.js').then((m) =&gt; m.default ?? m)

const nextConfig: NextConfig = {
  /* config options here */
  typedRoutes: Boolean(flags?.typedRoutes),
}

export default nextConfig</code></pre>
<h4 id="for-esm-projects">For ESM Projects</h4>
<p>When <code>"type"</code> is set to <code>"module"</code> in <code>package.json</code>, your project uses ESM. Learn more about this setting <a href="https://nodejs.org/api/packages.html#type">in the Node.js docs</a>. In this case, you can write <code>next.config.ts</code> directly with ESM syntax.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When using <code>"type": "module"</code> in your <code>package.json</code>, all <code>.js</code> and <code>.ts</code> files in your project are treated as ESM modules by default. You may need to rename files with CommonJS syntax to <code>.cjs</code> or <code>.cts</code> extensions if needed.</p>
</blockquote>
<h3 id="statically-typed-links">Statically Typed Links</h3>
<p>Next.js can statically type links to prevent typos and other errors when using <code>next/link</code>, improving type safety when navigating between pages.</p>
<p>Works in both the Pages and App Router for the <code>href</code> prop in <code>next/link</code>. In the App Router, it also types <code>next/navigation</code> methods like <code>push</code>, <code>replace</code>, and <code>prefetch</code>. It does not type <code>next/router</code> methods in Pages Router.</p>
<p>Literal <code>href</code> strings are validated, while non-literal <code>href</code>s may require a cast with <code>as Route</code>.</p>
<p>To opt-into this feature, <code>typedRoutes</code> needs to be enabled and the project needs to be using TypeScript.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typedRoutes: true,
}

export default nextConfig</code></pre>
<p>Next.js will generate a link definition in <code>.next/types</code> that contains information about all existing routes in your application, which TypeScript can then use to provide feedback in your editor about invalid links.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you set up your project without <code>create-next-app</code>, ensure the generated Next.js types are included by adding <code>.next/types/**/*.ts</code> to the <code>include</code> array in your <code>tsconfig.json</code>:</p>
</blockquote>
<pre data-lang='json highlight={4} title="tsconfig.json"'><code>{
  "include": [
    "next-env.d.ts",
    ".next/types/**/*.ts",
    "**/*.ts",
    "**/*.tsx"
  ],
  "exclude": ["node_modules"]
}</code></pre>
<p>Currently, support includes any string literal, including dynamic segments. For non-literal strings, you need to manually cast with <code>as Route</code>. The example below shows both <code>next/link</code> and <code>next/navigation</code> usage:</p>
<pre data-lang='tsx title="app/example-client.tsx"'><code>'use client'

import type { Route } from 'next'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Example() {
  const router = useRouter()
  const slug = 'nextjs'

  return (
    &lt;&gt;
      {/* Link: literal and dynamic */}
      &lt;Link href="/about" /&gt;
      &lt;Link href={\`/blog/\${slug}\`} /&gt;
      &lt;Link href={('/blog/' + slug) as Route} /&gt;
      {/* TypeScript error if href is not a valid route */}
      &lt;Link href="/aboot" /&gt;

      {/* Router: literal and dynamic strings are validated */}
      &lt;button onClick={() =&gt; router.push('/about')}&gt;Push About&lt;/button&gt;
      &lt;button onClick={() =&gt; router.replace(\`/blog/\${slug}\`)}&gt;
        Replace Blog
      &lt;/button&gt;
      &lt;button onClick={() =&gt; router.prefetch('/contact')}&gt;
        Prefetch Contact
      &lt;/button&gt;

      {/* For non-literal strings, cast to Route */}
      &lt;button onClick={() =&gt; router.push(('/blog/' + slug) as Route)}&gt;
        Push Non-literal Blog
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>The same applies for redirecting routes defined by proxy:</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/proxy-redirect') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}</code></pre>
<pre data-lang='tsx title="app/some/page.tsx"'><code>import type { Route } from 'next'
import Link from 'next/link'

export default function Page() {
  return &lt;Link href={'/proxy-redirect' as Route}&gt;Link Text&lt;/Link&gt;
}</code></pre>
<p>To accept <code>href</code> in a custom component wrapping <code>next/link</code>, use a generic:</p>
<pre data-lang="tsx"><code>import type { Route } from 'next'
import Link from 'next/link'

function Card&lt;T extends string&gt;({ href }: { href: Route&lt;T&gt; | URL }) {
  return (
    &lt;Link href={href}&gt;
      &lt;div&gt;My Card&lt;/div&gt;
    &lt;/Link&gt;
  )
}</code></pre>
<p>You can also type a simple data structure and iterate to render links:</p>
<pre data-lang='ts title="components/nav-items.ts"'><code>import type { Route } from 'next'

type NavItem&lt;T extends string = string&gt; = {
  href: T
  label: string
}

export const navItems: NavItem&lt;Route&gt;[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
]</code></pre>
<p>Then, map over the items to render <code>Link</code>s:</p>
<pre data-lang='tsx title="components/nav.tsx"'><code>import Link from 'next/link'
import { navItems } from './nav-items'

export function Nav() {
  return (
    &lt;nav&gt;
      {navItems.map((item) =&gt; (
        &lt;Link key={item.href} href={item.href}&gt;
          {item.label}
        &lt;/Link&gt;
      ))}
    &lt;/nav&gt;
  )
}</code></pre>
<blockquote>
<p><strong>How does it work?</strong></p>
<p>When running, <code>next typegen</code>, <code>next dev</code> or <code>next build</code>, Next.js generates a hidden <code>.d.ts</code> file inside <code>.next</code> that contains information about all existing routes in your application (all valid routes as the <code>href</code> type of <code>Link</code>). This <code>.d.ts</code> file is included in <code>tsconfig.json</code> and the TypeScript compiler will check that <code>.d.ts</code> and provide feedback in your editor about invalid links.</p>
</blockquote>
<h3 id="type-intellisense-for-environment-variables">Type IntelliSense for Environment Variables</h3>
<p>During development, Next.js generates a <code>.d.ts</code> file in <code>.next/types</code> that contains information about the loaded environment variables for your editor's IntelliSense. If the same environment variable key is defined in multiple files, it is deduplicated according to the <a href="#/docs/app/guides/environment-variables#environment-variable-load-order">Environment Variable Load Order</a>.</p>
<p>To opt-into this feature, <code>experimental.typedEnv</code> needs to be enabled and the project needs to be using TypeScript.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    typedEnv: true,
  },
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Types are generated based on the environment variables loaded at development runtime, which excludes variables from <code>.env.production*</code> files by default. To include production-specific variables, run <code>next dev</code> with <code>NODE_ENV=production</code>.</p>
</blockquote>
<h3 id="with-async-server-components">With Async Server Components</h3>
<p>To use an <code>async</code> Server Component with TypeScript, ensure you are using TypeScript <code>5.1.3</code> or higher and <code>@types/react</code> <code>18.2.8</code> or higher.</p>
<p>If you are using an older version of TypeScript, you may see a <code>'Promise&lt;Element&gt;' is not a valid JSX element</code> type error. Updating to the latest version of TypeScript and <code>@types/react</code> should resolve this issue.</p>
<h3 id="incremental-type-checking">Incremental type checking</h3>
<p>Since <code>v10.2.1</code> Next.js supports <a href="https://www.typescriptlang.org/tsconfig#incremental">incremental type checking</a> when enabled in your <code>tsconfig.json</code>, this can help speed up type checking in larger applications.</p>
<h3 id="custom-tsconfig-path">Custom <code>tsconfig</code> path</h3>
<p>In some cases, you might want to use a different TypeScript configuration for builds or tooling. To do that, set <code>typescript.tsconfigPath</code> in <code>next.config.ts</code> to point Next.js to another <code>tsconfig</code> file.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typescript: {
    tsconfigPath: 'tsconfig.build.json',
  },
}

export default nextConfig</code></pre>
<p>For example, switch to a different config for production builds:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  typescript: {
    tsconfigPath: isProd ? 'tsconfig.build.json' : 'tsconfig.json',
  },
}

export default nextConfig</code></pre>
<p><strong>Why you might use a separate <code>tsconfig</code> for builds</strong></p>
<p>You might need to relax checks in scenarios like monorepos, where the build also validates shared dependencies that don't match your project's standards, or when loosening checks in CI to continue delivering while migrating locally to stricter TypeScript settings (and still wanting your IDE to highlight misuse).</p>
<p>For example, if your project uses <code>useUnknownInCatchVariables</code> but some monorepo dependencies still assume <code>any</code>:</p>
<pre data-lang='json title="tsconfig.build.json"'><code>{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "useUnknownInCatchVariables": false
  }
}</code></pre>
<p>This keeps your editor strict via <code>tsconfig.json</code> while allowing the production build to use relaxed settings.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>IDEs typically read <code>tsconfig.json</code> for diagnostics and IntelliSense, so you can still see IDE warnings while production builds use the alternate config. Mirror critical options if you want parity in the editor.</li>
<li>In development, only <code>tsconfig.json</code> is watched for changes. If you edit a different file name via <code>typescript.tsconfigPath</code>, restart the dev server to apply changes.</li>
<li>The configured file is used in <code>next dev</code>, <code>next build</code>, and <code>next typegen</code>.</li>
</ul>
</blockquote>
<h3 id="custom-distdir">Custom <code>distDir</code></h3>
<p>Next.js updates your <code>tsconfig.json</code> to include the generated types in your <a href="#/docs/app/api-reference/config/next-config-js/distDir"><code>distDir</code></a>. If you change <code>distDir</code>, you may need to manually remove the old paths from <code>include</code>.</p>
<h3 id="disabling-typescript-errors-in-production">Disabling TypeScript errors in production</h3>
<p>Next.js fails your <strong>production build</strong> (<code>next build</code>) when TypeScript errors are present in your project.</p>
<p>If you'd like Next.js to dangerously produce production code even when your application has errors, you can disable the built-in type checking step.</p>
<p>If disabled, be sure you are running type checks as part of your build or deploy process, otherwise this can be very dangerous.</p>
<p>Open <code>next.config.ts</code> and enable the <code>ignoreBuildErrors</code> option in the <a href="#/docs/app/api-reference/config/next-config-js/typescript"><code>typescript</code></a> config:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can run <code>tsc --noEmit</code> to check for TypeScript errors yourself before building. This is useful for CI/CD pipelines where you'd like to check for TypeScript errors before deploying.</p>
</blockquote>
<h3 id="custom-type-declarations">Custom type declarations</h3>
<p>When you need to declare custom types, you might be tempted to modify <code>next-env.d.ts</code>. However, this file is automatically generated, so any changes you make will be overwritten. Instead, you should create a new file, let's call it <code>new-types.d.ts</code>, and reference it in your <code>tsconfig.json</code>:</p>
<pre data-lang='json title="tsconfig.json"'><code>{
  "compilerOptions": {
    "skipLibCheck": true
    //...truncated...
  },
  "include": [
    "new-types.d.ts",
    "next-env.d.ts",
    ".next/types/**/*.ts",
    "**/*.ts",
    "**/*.tsx"
  ],
  "exclude": ["node_modules"]
}</code></pre>
<h2 id="version-changes">Version Changes</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><a href="#/docs/app/api-reference/config/typescript#type-checking-nextjs-configuration-files"><code>next.config.ts</code></a> support added for TypeScript projects.</td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td>Statically typed links are available in beta.</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td><a href="#/docs/architecture/nextjs-compiler">SWC</a> is now used by default to compile TypeScript and TSX for faster builds.</td>
</tr>
<tr>
<td><code>v10.2.1</code></td>
<td><a href="https://www.typescriptlang.org/tsconfig#incremental">Incremental type checking</a> support added when enabled in your <code>tsconfig.json</code>.</td>
</tr>
</tbody></table>
`
})
