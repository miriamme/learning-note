registerDocument("/docs/app/guides/upgrading/version-15", {
  ko: `<h2 id="upgrading-from-14-to-15">14에서 15까지의 업그레이드</h2>
<p>Next.js 버전 15에 업데이트하려면 <code>upgrade</code> codemod를 사용할 수 있습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary upgrade latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary upgrade latest</code></pre>
<p>수동으로 수행하려면 최신 Next &amp; React 버전을 설치해야 합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>피어 의존성 경고를 볼 경우, <code>react</code> 및 <code>react-dom</code>를 제안한 버전으로 업데이트하거나 <code>--force</code> 또는 <code>--legacy-peer-deps</code> 플래그를 사용하여 경고를 무시해야 합니다. 이 두 번 필요 없습니다. Next.js 15 및 React 19는 안정됩니다.</li>
</ul>
</blockquote>
<h2 id="react-19">React 19</h2>
<ul>
<li><p><code>react</code>과 <code>react-dom</code>의 최소 버전은 현재 19입니다.</p>
</li>
<li><p><code>useFormState</code>은 <code>useActionState</code>로 대체되었습니다. <code>useFormState</code> Hook은 React 19,에서 여전히 사용할 수 있지만, deprecated 이고 미래의 릴리스에서 제거됩니다. <code>useActionState</code>는 <code>pending</code> 국가를 직접 읽는 것과 같은 추가 특성을 추천하고 포함합니다. <a href="https://react.dev/reference/react/useActionState">더 알아보기</a></p>
</li>
<li><p><code>useFormStatus</code>은 이제 <code>data</code>, <code>method</code>, <code>action</code>과 같은 추가 키를 포함합니다. React 19,를 사용하지 않는 경우 <code>pending</code> 키만 사용할 수 있습니다. 자세히 알아보기. <a href="https://react.dev/reference/react-dom/hooks/useFormStatus">↗ 더 알아보기</a></p>
</li>
<li><p>React 19 업그레이드 가이드에서 더 많은 것을 읽으십시오. <a href="https://react.dev/blog/2024/04/25/react-19-upgrade-guide">↗ React 19 upgrade guide</a></p>
</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>TypeScript를 사용한다면, 최신 버전으로 <code>@types/react</code> 및 <code>@types/react-dom</code>를 업그레이드하십시오.</p>
</blockquote>
<h2 id="async-request-apis-breaking-change">Async Request APIs (Breaking changes)</h2>
<p>요청 정보에 의존하는 이전 동기 요청 시간 API는 이제 비동기적이다:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a></li>
<li><a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a></li>
<li><a href="#/docs/app/api-reference/functions/draft-mode"><code>draftMode</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a>, <a href="#/docs/app/api-reference/file-conventions/page">page.js</a>, <a href="#/docs/app/api-reference/file-conventions/route">route.js</a>, <a href="#/docs/app/api-reference/file-conventions/default">default.js</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">twitter-image</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">icon</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">apple-icon</a>의 <code>params</code>입니다.</li>
<li><code>searchParams</code> 에서 <a href="#/docs/app/api-reference/file-conventions/page">page.js</a></li>
</ul>
<p>이동 부담을 쉽게하기 위해, 코모드는 프로세스를 자동화 할 수 있으며 API는 일시적으로 동시 액세스 할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#150">↗ codemod is available</a></p>
<h3 id="cookies"><code>cookies</code></h3>
<h4 id="recommended-async-usage">권장 Async 사용법</h4>
<pre data-lang="tsx"><code>import { cookies } from 'next/headers'

// Before
const cookieStore = cookies()
const token = cookieStore.get('token')

// After
const cookieStore = await cookies()
const token = cookieStore.get('token')</code></pre>
<h4 id="temporary-synchronous-usage">임시 동시 사용법</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies, type UnsafeUnwrappedCookies } from 'next/headers'

// Before
const cookieStore = cookies()
const token = cookieStore.get('token')

// After
const cookieStore = cookies() as unknown as UnsafeUnwrappedCookies
// will log a warning in dev
const token = cookieStore.get('token')</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

// Before
const cookieStore = cookies()
const token = cookieStore.get('token')

// After
const cookieStore = cookies()
// will log a warning in dev
const token = cookieStore.get('token')</code></pre>
<h3 id="headers"><code>headers</code></h3>
<h4 id="recommended-async-usage-1">권장 Async 사용법</h4>
<pre data-lang="tsx"><code>import { headers } from 'next/headers'

// Before
const headersList = headers()
const userAgent = headersList.get('user-agent')

// After
const headersList = await headers()
const userAgent = headersList.get('user-agent')</code></pre>
<h4 id="temporary-synchronous-usage-1">임시 동시 사용법</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { headers, type UnsafeUnwrappedHeaders } from 'next/headers'

// Before
const headersList = headers()
const userAgent = headersList.get('user-agent')

// After
const headersList = headers() as unknown as UnsafeUnwrappedHeaders
// will log a warning in dev
const userAgent = headersList.get('user-agent')</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { headers } from 'next/headers'

// Before
const headersList = headers()
const userAgent = headersList.get('user-agent')

// After
const headersList = headers()
// will log a warning in dev
const userAgent = headersList.get('user-agent')</code></pre>
<h3 id="draftmode"><code>draftMode</code></h3>
<h4 id="recommended-async-usage-2">권장 Async 사용법</h4>
<pre data-lang="tsx"><code>import { draftMode } from 'next/headers'

// Before
const { isEnabled } = draftMode()

// After
const { isEnabled } = await draftMode()</code></pre>
<h4 id="temporary-synchronous-usage-2">임시 동시 사용법</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { draftMode, type UnsafeUnwrappedDraftMode } from 'next/headers'

// Before
const { isEnabled } = draftMode()

// After
// will log a warning in dev
const { isEnabled } = draftMode() as unknown as UnsafeUnwrappedDraftMode</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { draftMode } from 'next/headers'

// Before
const { isEnabled } = draftMode()

// After
// will log a warning in dev
const { isEnabled } = draftMode()</code></pre>
<h3 id="params--searchparams"><code>params</code> 및 <code>searchParams</code></h3>
<h4 id="asynchronous-layout">Asynchronous Layout</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>// Before
type Params = { slug: string }

export function generateMetadata({ params }: { params: Params }) {
  const { slug } = params
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Params
}) {
  const { slug } = params
}

// After
type Params = Promise&lt;{ slug: string }&gt;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Params
}) {
  const { slug } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>// Before
export function generateMetadata({ params }) {
  const { slug } = params
}

export default async function Layout({ children, params }) {
  const { slug } = params
}

// After
export async function generateMetadata({ params }) {
  const { slug } = await params
}

export default async function Layout({ children, params }) {
  const { slug } = await params
}</code></pre>
<h4 id="synchronous-layout">동기화 레이아웃</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>// Before
type Params = { slug: string }

export default function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Params
}) {
  const { slug } = params
}

// After
import { use } from 'react'

type Params = Promise&lt;{ slug: string }&gt;

export default function Layout(props: {
  children: React.ReactNode
  params: Params
}) {
  const params = use(props.params)
  const slug = params.slug
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>// Before
export default function Layout({ children, params }) {
  const { slug } = params
}

// After
import { use } from 'react'
export default async function Layout(props) {
  const params = use(props.params)
  const slug = params.slug
}
</code></pre>
<h4 id="asynchronous-page">Asynchronous Page</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
type Params = { slug: string }
type SearchParams = { [key: string]: string | string[] | undefined }

export function generateMetadata({
  params,
  searchParams,
}: {
  params: Params
  searchParams: SearchParams
}) {
  const { slug } = params
  const { query } = searchParams
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Params
  searchParams: SearchParams
}) {
  const { slug } = params
  const { query } = searchParams
}

// After
type Params = Promise&lt;{ slug: string }&gt;
type SearchParams = Promise&lt;{ [key: string]: string | string[] | undefined }&gt;

export async function generateMetadata(props: {
  params: Params
  searchParams: SearchParams
}) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}

export default async function Page(props: {
  params: Params
  searchParams: SearchParams
}) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export function generateMetadata({ params, searchParams }) {
  const { slug } = params
  const { query } = searchParams
}

export default function Page({ params, searchParams }) {
  const { slug } = params
  const { query } = searchParams
}

// After
export async function generateMetadata(props) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}

export default async function Page(props) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}</code></pre>
<h4 id="synchronous-page">동기화된 페이지</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

// Before
type Params = { slug: string }
type SearchParams = { [key: string]: string | string[] | undefined }

export default function Page({
  params,
  searchParams,
}: {
  params: Params
  searchParams: SearchParams
}) {
  const { slug } = params
  const { query } = searchParams
}

// After
import { use } from 'react'

type Params = Promise&lt;{ slug: string }&gt;
type SearchParams = Promise&lt;{ [key: string]: string | string[] | undefined }&gt;

export default function Page(props: {
  params: Params
  searchParams: SearchParams
}) {
  const params = use(props.params)
  const searchParams = use(props.searchParams)
  const slug = params.slug
  const query = searchParams.query
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export default function Page({ params, searchParams }) {
  const { slug } = params
  const { query } = searchParams
}

// After
import { use } from "react"

export default function Page(props) {
  const params = use(props.params)
  const searchParams = use(props.searchParams)
  const slug = params.slug
  const query = searchParams.query
}
</code></pre>
<h4 id="route-handlers">라우트 핸들러</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/route.ts"'><code>// Before
type Params = { slug: string }

export async function GET(request: Request, segmentData: { params: Params }) {
  const params = segmentData.params
  const slug = params.slug
}

// After
type Params = Promise&lt;{ slug: string }&gt;

export async function GET(request: Request, segmentData: { params: Params }) {
  const params = await segmentData.params
  const slug = params.slug
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>// Before
export async function GET(request, segmentData) {
  const params = segmentData.params
  const slug = params.slug
}

// After
export async function GET(request, segmentData) {
  const params = await segmentData.params
  const slug = params.slug
}</code></pre>
<h2 id="runtime-configuration-breaking-change"><code>runtime</code> 구성 (축소 변경)</h2>
<p><code>runtime</code> 세그먼트 구성 이전에 <code>experimental-edge</code>의 값을 <code>edge</code>에 지원. 두 구성 모두 동일한 것을 참조하고, 옵션을 단순화하기 위해, 우리는 이제 <code>experimental-edge</code>가 사용되면 오류가됩니다. 이를 수정하려면 <code>runtime</code> 구성을 <code>edge</code>로 업데이트하십시오. <a href="#/docs/app/guides/upgrading/codemods#app-dir-runtime-config-experimental-edge">codemod</a>는 자동으로이 작업을 수행 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">↗ segment configuration</a></p>
<h2 id="fetch-requests"><code>fetch</code> 요청</h2>
<p><a href="#/docs/app/api-reference/functions/fetch">fetch 요청</a>은 더 이상 기본적으로 캐시되지 않습니다.</p>
<p>캐싱에 특정 <code>fetch</code> 요청을 선택하려면 <code>cache: 'force-cache'</code> 옵션을 통과 할 수 있습니다.</p>
<pre data-lang='js title="app/layout.js"'><code>export default async function RootLayout() {
  const a = await fetch('https://...') // Not Cached
  const b = await fetch('https://...', { cache: 'force-cache' }) // Cached

  // ...
}</code></pre>
<p>레이아웃 또는 페이지에 모든 <code>fetch</code> 요청을 캐싱으로 선택하려면 <code>export const fetchCache = 'default-cache'</code> 세그먼트 구성 옵션을 사용할 수 있습니다. <code>fetch</code> 요청이 <code>cache</code> 옵션을 지정하면 대신 사용할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config">↗ segment config option</a></p>
<pre data-lang='js title="app/layout.js"'><code>// Since this is the root layout, all fetch requests in the app
// that don't set their own cache option will be cached.
export const fetchCache = 'default-cache'

export default async function RootLayout() {
  const a = await fetch('https://...') // Cached
  const b = await fetch('https://...', { cache: 'no-store' }) // Not cached

  // ...
}</code></pre>
<h2 id="route-handlers-1">라우트 핸들러</h2>
<p><a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>의 <code>GET</code> 기능은 기본적으로 더 이상 캐시되지 않습니다. <code>GET</code> 메소드를 캐싱으로 선택하려면 Route Handler 파일에서 <code>export const dynamic = 'force-static'</code>와 같은 루트 구성 옵션을 사용할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config">↗ route config option</a></p>
<pre data-lang='js title="app/api/route.js"'><code>export const dynamic = 'force-static'

export async function GET() {}</code></pre>
<h2 id="client-cache">Client Cache</h2>
<p><code>&lt;Link&gt;</code> 또는 <code>useRouter</code>를 통해 페이지의 탐색을 할 때, 페이지 세그먼트는 클라이언트 캐시에서 더 이상 재사용되지 않습니다. 그러나 브라우저가 뒤로 및 앞으로 탐색 및 공유 레이아웃에 대해 여전히 재사용됩니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ page</a> <a href="#/docs/app/glossary#client-cache">↗ Client Cache</a></p>
<p>페이지를 캐싱으로 설정하려면 <a href="#/docs/app/api-reference/config/next-config-js/staleTimes">staleTimes</a> 구성 옵션을 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
  },
}

module.exports = nextConfig</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a> 및 로드 상태는 여전히 캐시 및 탐색에 재사용됩니다. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading states</a></p>
<h2 id="nextfont"><code>next/font</code></h2>
<p>@<a href="#/docs/app/api-reference/components/font">next/font</a> 패키지는 내장 <code>next/font</code>의 호의에서 제거되었습니다. 코드는 안전하고 자동으로 가져오기을 변경할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#built-in-next-font">↗ codemod is available</a></p>
<pre data-lang='js title="app/layout.js"'><code>// Before
import { Inter } from '@next/font/google'

// After
import { Inter } from 'next/font/google'</code></pre>
<h2 id="bundlepagesrouterdependencies">bundlePagesRouterDependencies</h2>
<p><code>experimental.bundlePagesExternals</code>은 이제 안정적이고 <code>bundlePagesRouterDependencies</code>로 이름을 변경합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    bundlePagesExternals: true,
  },

  // After
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<h2 id="serverexternalpackages">serverExternalPackages</h2>
<p><code>experimental.serverComponentsExternalPackages</code>은 이제 안정적이고 <code>serverExternalPackages</code>로 이름을 변경합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    serverComponentsExternalPackages: ['package-name'],
  },

  // After
  serverExternalPackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<h2 id="speed-insights">Speed Insights</h2>
<p>Speed Insights의 자동 계측은 Next.js 15에서 제거되었습니다.</p>
<p>Speed Insights를 계속 사용하려면 <a href="https://vercel.com/docs/speed-insights/quickstart">Vercel Speed Insights Quickstart</a> 가이드를 따르십시오.</p>
<h2 id="nextrequest-geolocation"><code>NextRequest</code> 위치</h2>
<p><code>NextRequest</code>의 지오 및 IP 속성은 호스팅 제공 업체에 의해 이러한 값으로 제거되었습니다. 이 마이그레이션을 자동화 할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#150">↗ codemod</a></p>
<p>Vercel을 사용한다면, 대신 <a href="https://vercel.com/docs/functions/functions-api-reference/vercel-functions-package">@vercel/functions</a>에서 <code>geolocation</code> 및 <code>ipAddress</code> 함수를 사용할 수 있습니다.</p>
<pre data-lang='ts title="middleware.ts"'><code>import { geolocation } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { city } = geolocation(request)

  // ...
}</code></pre>
<pre data-lang='ts title="middleware.ts"'><code>import { ipAddress } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const ip = ipAddress(request)

  // ...
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="installation-fails-after-upgrading-to-react-19">설치는 React 19로 업그레이드 한 후 실패</h3>
<ul>
<li>다른 패키지의 동료 종속성 리젝트 React 19, 역동적 반응, 반응-dom, 그들의 유형, 그리고 <code>react-is</code> (현재) 이전 버전으로, 대상 Next.js 버전과 라우터가 지원됩니다.</li>
<li><code>package.json</code> 또는 <code>pnpm-workspace.yaml</code>의 업그레이드에 의해 추가된 React 유형의 과도 또는 해상도를 복원하거나 제거하십시오.</li>
<li>설치가 업그레이드 명령을 중단하면 <code>--skip-react-upgrade</code>과 동일한 정확한 대상을 복원하여 수리된 종속을 보존합니다. Next.js가 이미 대상을 일치하면 종속성을 설치하고 개인적으로 건너뛰는 코드 모듈을 실행합니다. 앱의 체크를 실행합니다.</li>
</ul>
<h3 id="installation-fails-after-upgrading-to-eslint-9">설치는 ESLint 9에 격상한 후에 실패합니다</h3>
<ul>
<li>다른 패키지의 동료 종점이 ESLint 9를 거부하면 이전 lint 구성과 함께 <code>eslint</code>, <code>eslint-config-next</code> 및 <code>@next/eslint-plugin-next</code> (현재)의 이전 호환 버전을 복원합니다.</li>
<li>설치가 업그레이드 명령을 중단하면 <code>--skip-eslint-upgrade</code>과 동일한 정확한 대상을 복원하여 수리된 의존도를 보존합니다. Next.js가 이미 대상을 일치하면 종속성을 설치하고 개인적으로 건너뛰는 코드 모듈을 실행합니다. 필요한 모든 lint 마이그레이션을 수동으로 완료하면 앱의 lint 체크를 실행합니다.</li>
</ul>
<h2 id="review-migration-checklist">검토 마이그레이션 체크리스트</h2>
<p>앱과 관련된 변경 사항을 적용한 후, 이 작업을 완료하기 전에 이러한 작업 항목을 검토하십시오.</p>
<ul>
<li><p>React 의존도와 유형은 앱의 라우터에 대한 React 19 요구사항을 충족합니다.</p>
</li>
<li><p><code>@next/font</code> 대신 <code>next/font</code>을 가져 오기.</p>
</li>
<li><p><code>bundlePagesExternals</code> 및 <code>serverComponentsExternalPackages</code> 설정을 기존하는 것은 패키지 구성을 보존하면서 문서화된 안정적인 이름을 사용합니다.</p>
</li>
<li><p><code>NextRequest</code> <code>geo</code> 및 <code>ip</code> 소비자는 실제 호스팅 공급자에 적합한 소스를 사용합니다.</p>
</li>
<li><p>자동 속도 Insights 계측에 의존하는 앱은 여전히 필요할 경우 명시적 통합이 있습니다.</p>
</li>
<li><p>앱의 지원된 체크 및 영향을 받던 실행 시간 행동 패스. 필요한 실패를 다시 시작하면 마이그레이션 불완전을 유지한다.</p>
</li>
<li><p>Async Request API access, 영향을받는 돕기 및 통화를 포함한, migrated. 코드 오류 의견과 <code>UnsafeUnwrapped</code> 캐스트 대신 완료된 수리로 치료합니다.</p>
</li>
<li><p>경로 세그먼트 런타임 설정 더 이상 <code>experimental-edge</code>을 사용하지 않습니다.</p>
</li>
</ul>
`,
  en: `<h2 id="upgrading-from-14-to-15">Upgrading from 14 to 15</h2>
<p>To update to Next.js version 15, you can use the <code>upgrade</code> codemod:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary upgrade latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary upgrade latest</code></pre>
<p>If you prefer to do it manually, ensure that you're installing the latest Next &amp; React versions:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest eslint-config-next@latest</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If you see a peer dependencies warning, you may need to update <code>react</code> and <code>react-dom</code> to the suggested versions, or use the <code>--force</code> or <code>--legacy-peer-deps</code> flag to ignore the warning. This won't be necessary once both Next.js 15 and React 19 are stable.</li>
</ul>
</blockquote>
<h2 id="react-19">React 19</h2>
<ul>
<li><p>The minimum versions of <code>react</code> and <code>react-dom</code> is now 19.</p>
</li>
<li><p><code>useFormState</code> has been replaced by <code>useActionState</code>. The <code>useFormState</code> hook is still available in React 19, but it is deprecated and will be removed in a future release. <code>useActionState</code> is recommended and includes additional properties like reading the <code>pending</code> state directly. <a href="https://react.dev/reference/react/useActionState">Learn more</a>.</p>
</li>
<li><p><code>useFormStatus</code> now includes additional keys like <code>data</code>, <code>method</code>, and <code>action</code>. If you are not using React 19, only the <code>pending</code> key is available. <a href="https://react.dev/reference/react-dom/hooks/useFormStatus">Learn more</a>.</p>
</li>
<li><p>Read more in the <a href="https://react.dev/blog/2024/04/25/react-19-upgrade-guide">React 19 upgrade guide</a>.</p>
</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their latest versions.</p>
</blockquote>
<h2 id="async-request-apis-breaking-change">Async Request APIs (Breaking change)</h2>
<p>Previously synchronous Request-time APIs that rely on request information are now <strong>asynchronous</strong>:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a></li>
<li><a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a></li>
<li><a href="#/docs/app/api-reference/functions/draft-mode"><code>draftMode</code></a></li>
<li><code>params</code> in <a href="#/docs/app/api-reference/file-conventions/layout"><code>layout.js</code></a>, <a href="#/docs/app/api-reference/file-conventions/page"><code>page.js</code></a>, <a href="#/docs/app/api-reference/file-conventions/route"><code>route.js</code></a>, <a href="#/docs/app/api-reference/file-conventions/default"><code>default.js</code></a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image"><code>opengraph-image</code></a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image"><code>twitter-image</code></a>, <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons"><code>icon</code></a>, and <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons"><code>apple-icon</code></a>.</li>
<li><code>searchParams</code> in <a href="#/docs/app/api-reference/file-conventions/page"><code>page.js</code></a></li>
</ul>
<p>To ease the burden of migration, a <a href="#/docs/app/guides/upgrading/codemods#150">codemod is available</a> to automate the process and the APIs can temporarily be accessed synchronously.</p>
<h3 id="cookies"><code>cookies</code></h3>
<h4 id="recommended-async-usage">Recommended Async Usage</h4>
<pre data-lang="tsx"><code>import { cookies } from 'next/headers'

// Before
const cookieStore = cookies()
const token = cookieStore.get('token')

// After
const cookieStore = await cookies()
const token = cookieStore.get('token')</code></pre>
<h4 id="temporary-synchronous-usage">Temporary Synchronous Usage</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies, type UnsafeUnwrappedCookies } from 'next/headers'

// Before
const cookieStore = cookies()
const token = cookieStore.get('token')

// After
const cookieStore = cookies() as unknown as UnsafeUnwrappedCookies
// will log a warning in dev
const token = cookieStore.get('token')</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

// Before
const cookieStore = cookies()
const token = cookieStore.get('token')

// After
const cookieStore = cookies()
// will log a warning in dev
const token = cookieStore.get('token')</code></pre>
<h3 id="headers"><code>headers</code></h3>
<h4 id="recommended-async-usage-1">Recommended Async Usage</h4>
<pre data-lang="tsx"><code>import { headers } from 'next/headers'

// Before
const headersList = headers()
const userAgent = headersList.get('user-agent')

// After
const headersList = await headers()
const userAgent = headersList.get('user-agent')</code></pre>
<h4 id="temporary-synchronous-usage-1">Temporary Synchronous Usage</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { headers, type UnsafeUnwrappedHeaders } from 'next/headers'

// Before
const headersList = headers()
const userAgent = headersList.get('user-agent')

// After
const headersList = headers() as unknown as UnsafeUnwrappedHeaders
// will log a warning in dev
const userAgent = headersList.get('user-agent')</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { headers } from 'next/headers'

// Before
const headersList = headers()
const userAgent = headersList.get('user-agent')

// After
const headersList = headers()
// will log a warning in dev
const userAgent = headersList.get('user-agent')</code></pre>
<h3 id="draftmode"><code>draftMode</code></h3>
<h4 id="recommended-async-usage-2">Recommended Async Usage</h4>
<pre data-lang="tsx"><code>import { draftMode } from 'next/headers'

// Before
const { isEnabled } = draftMode()

// After
const { isEnabled } = await draftMode()</code></pre>
<h4 id="temporary-synchronous-usage-2">Temporary Synchronous Usage</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { draftMode, type UnsafeUnwrappedDraftMode } from 'next/headers'

// Before
const { isEnabled } = draftMode()

// After
// will log a warning in dev
const { isEnabled } = draftMode() as unknown as UnsafeUnwrappedDraftMode</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { draftMode } from 'next/headers'

// Before
const { isEnabled } = draftMode()

// After
// will log a warning in dev
const { isEnabled } = draftMode()</code></pre>
<h3 id="params--searchparams"><code>params</code> &amp; <code>searchParams</code></h3>
<h4 id="asynchronous-layout">Asynchronous Layout</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>// Before
type Params = { slug: string }

export function generateMetadata({ params }: { params: Params }) {
  const { slug } = params
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Params
}) {
  const { slug } = params
}

// After
type Params = Promise&lt;{ slug: string }&gt;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Params
}) {
  const { slug } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>// Before
export function generateMetadata({ params }) {
  const { slug } = params
}

export default async function Layout({ children, params }) {
  const { slug } = params
}

// After
export async function generateMetadata({ params }) {
  const { slug } = await params
}

export default async function Layout({ children, params }) {
  const { slug } = await params
}</code></pre>
<h4 id="synchronous-layout">Synchronous Layout</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>// Before
type Params = { slug: string }

export default function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Params
}) {
  const { slug } = params
}

// After
import { use } from 'react'

type Params = Promise&lt;{ slug: string }&gt;

export default function Layout(props: {
  children: React.ReactNode
  params: Params
}) {
  const params = use(props.params)
  const slug = params.slug
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>// Before
export default function Layout({ children, params }) {
  const { slug } = params
}

// After
import { use } from 'react'
export default async function Layout(props) {
  const params = use(props.params)
  const slug = params.slug
}
</code></pre>
<h4 id="asynchronous-page">Asynchronous Page</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Before
type Params = { slug: string }
type SearchParams = { [key: string]: string | string[] | undefined }

export function generateMetadata({
  params,
  searchParams,
}: {
  params: Params
  searchParams: SearchParams
}) {
  const { slug } = params
  const { query } = searchParams
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Params
  searchParams: SearchParams
}) {
  const { slug } = params
  const { query } = searchParams
}

// After
type Params = Promise&lt;{ slug: string }&gt;
type SearchParams = Promise&lt;{ [key: string]: string | string[] | undefined }&gt;

export async function generateMetadata(props: {
  params: Params
  searchParams: SearchParams
}) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}

export default async function Page(props: {
  params: Params
  searchParams: SearchParams
}) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export function generateMetadata({ params, searchParams }) {
  const { slug } = params
  const { query } = searchParams
}

export default function Page({ params, searchParams }) {
  const { slug } = params
  const { query } = searchParams
}

// After
export async function generateMetadata(props) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}

export default async function Page(props) {
  const params = await props.params
  const searchParams = await props.searchParams
  const slug = params.slug
  const query = searchParams.query
}</code></pre>
<h4 id="synchronous-page">Synchronous Page</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

// Before
type Params = { slug: string }
type SearchParams = { [key: string]: string | string[] | undefined }

export default function Page({
  params,
  searchParams,
}: {
  params: Params
  searchParams: SearchParams
}) {
  const { slug } = params
  const { query } = searchParams
}

// After
import { use } from 'react'

type Params = Promise&lt;{ slug: string }&gt;
type SearchParams = Promise&lt;{ [key: string]: string | string[] | undefined }&gt;

export default function Page(props: {
  params: Params
  searchParams: SearchParams
}) {
  const params = use(props.params)
  const searchParams = use(props.searchParams)
  const slug = params.slug
  const query = searchParams.query
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>// Before
export default function Page({ params, searchParams }) {
  const { slug } = params
  const { query } = searchParams
}

// After
import { use } from "react"

export default function Page(props) {
  const params = use(props.params)
  const searchParams = use(props.searchParams)
  const slug = params.slug
  const query = searchParams.query
}
</code></pre>
<h4 id="route-handlers">Route Handlers</h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/route.ts"'><code>// Before
type Params = { slug: string }

export async function GET(request: Request, segmentData: { params: Params }) {
  const params = segmentData.params
  const slug = params.slug
}

// After
type Params = Promise&lt;{ slug: string }&gt;

export async function GET(request: Request, segmentData: { params: Params }) {
  const params = await segmentData.params
  const slug = params.slug
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>// Before
export async function GET(request, segmentData) {
  const params = segmentData.params
  const slug = params.slug
}

// After
export async function GET(request, segmentData) {
  const params = await segmentData.params
  const slug = params.slug
}</code></pre>
<h2 id="runtime-configuration-breaking-change"><code>runtime</code> configuration (Breaking change)</h2>
<p>The <code>runtime</code> <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">segment configuration</a> previously supported a value of <code>experimental-edge</code> in addition to <code>edge</code>. Both configurations refer to the same thing, and to simplify the options, we will now error if <code>experimental-edge</code> is used. To fix this, update your <code>runtime</code> configuration to <code>edge</code>. A <a href="#/docs/app/guides/upgrading/codemods#app-dir-runtime-config-experimental-edge">codemod</a> is available to automatically do this.</p>
<h2 id="fetch-requests"><code>fetch</code> requests</h2>
<p><a href="#/docs/app/api-reference/functions/fetch"><code>fetch</code> requests</a> are no longer cached by default.</p>
<p>To opt specific <code>fetch</code> requests into caching, you can pass the <code>cache: 'force-cache'</code> option.</p>
<pre data-lang='js title="app/layout.js"'><code>export default async function RootLayout() {
  const a = await fetch('https://...') // Not Cached
  const b = await fetch('https://...', { cache: 'force-cache' }) // Cached

  // ...
}</code></pre>
<p>To opt all <code>fetch</code> requests in a layout or page into caching, you can use the <code>export const fetchCache = 'default-cache'</code> <a href="#/docs/app/api-reference/file-conventions/route-segment-config">segment config option</a>. If individual <code>fetch</code> requests specify a <code>cache</code> option, that will be used instead.</p>
<pre data-lang='js title="app/layout.js"'><code>// Since this is the root layout, all fetch requests in the app
// that don't set their own cache option will be cached.
export const fetchCache = 'default-cache'

export default async function RootLayout() {
  const a = await fetch('https://...') // Cached
  const b = await fetch('https://...', { cache: 'no-store' }) // Not cached

  // ...
}</code></pre>
<h2 id="route-handlers-1">Route Handlers</h2>
<p><code>GET</code> functions in <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> are no longer cached by default. To opt <code>GET</code> methods into caching, you can use a <a href="#/docs/app/api-reference/file-conventions/route-segment-config">route config option</a> such as <code>export const dynamic = 'force-static'</code> in your Route Handler file.</p>
<pre data-lang='js title="app/api/route.js"'><code>export const dynamic = 'force-static'

export async function GET() {}</code></pre>
<h2 id="client-cache">Client Cache</h2>
<p>When navigating between pages via <code>&lt;Link&gt;</code> or <code>useRouter</code>, <a href="#/docs/app/api-reference/file-conventions/page">page</a> segments are no longer reused from the <a href="#/docs/app/glossary#client-cache">Client Cache</a>. However, they are still reused during browser backward and forward navigation and for shared layouts.</p>
<p>To opt page segments into caching, you can use the <a href="#/docs/app/api-reference/config/next-config-js/staleTimes"><code>staleTimes</code></a> config option:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
  },
}

module.exports = nextConfig</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/layout">Layouts</a> and <a href="#/docs/app/api-reference/file-conventions/loading">loading states</a> are still cached and reused on navigation.</p>
<h2 id="nextfont"><code>next/font</code></h2>
<p>The <code>@next/font</code> package has been removed in favor of the built-in <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a>. A <a href="#/docs/app/guides/upgrading/codemods#built-in-next-font">codemod is available</a> to safely and automatically rename your imports.</p>
<pre data-lang='js title="app/layout.js"'><code>// Before
import { Inter } from '@next/font/google'

// After
import { Inter } from 'next/font/google'</code></pre>
<h2 id="bundlepagesrouterdependencies">bundlePagesRouterDependencies</h2>
<p><code>experimental.bundlePagesExternals</code> is now stable and renamed to <code>bundlePagesRouterDependencies</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    bundlePagesExternals: true,
  },

  // After
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<h2 id="serverexternalpackages">serverExternalPackages</h2>
<p><code>experimental.serverComponentsExternalPackages</code> is now stable and renamed to <code>serverExternalPackages</code>.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // Before
  experimental: {
    serverComponentsExternalPackages: ['package-name'],
  },

  // After
  serverExternalPackages: ['package-name'],
}

module.exports = nextConfig</code></pre>
<h2 id="speed-insights">Speed Insights</h2>
<p>Auto instrumentation for Speed Insights was removed in Next.js 15.</p>
<p>To continue using Speed Insights, follow the <a href="https://vercel.com/docs/speed-insights/quickstart">Vercel Speed Insights Quickstart</a> guide.</p>
<h2 id="nextrequest-geolocation"><code>NextRequest</code> Geolocation</h2>
<p>The <code>geo</code> and <code>ip</code> properties on <code>NextRequest</code> have been removed as these values are provided by your hosting provider. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available to automate this migration.</p>
<p>If you are using Vercel, you can alternatively use the <code>geolocation</code> and <code>ipAddress</code> functions from <a href="https://vercel.com/docs/functions/functions-api-reference/vercel-functions-package"><code>@vercel/functions</code></a> instead:</p>
<pre data-lang='ts title="middleware.ts"'><code>import { geolocation } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { city } = geolocation(request)

  // ...
}</code></pre>
<pre data-lang='ts title="middleware.ts"'><code>import { ipAddress } from '@vercel/functions'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const ip = ipAddress(request)

  // ...
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="installation-fails-after-upgrading-to-react-19">Installation fails after upgrading to React 19</h3>
<ul>
<li><input disabled="" type="checkbox"/> If another package's peer dependencies reject React 19, revert <code>react</code>, <code>react-dom</code>, their types, and <code>react-is</code> (if present) to the previous versions, provided the target Next.js version and router support them.</li>
<li><input disabled="" type="checkbox"/> Restore or remove React type overrides or resolutions added by the upgrade in <code>package.json</code> or <code>pnpm-workspace.yaml</code>.</li>
<li><input disabled="" type="checkbox"/> If installation interrupted the upgrade command, retry the same exact target with <code>--skip-react-upgrade</code> to preserve the repaired dependencies. If Next.js already matches the target, install dependencies and run any skipped codemods individually. Run the app's checks.</li>
</ul>
<h3 id="installation-fails-after-upgrading-to-eslint-9">Installation fails after upgrading to ESLint 9</h3>
<ul>
<li><input disabled="" type="checkbox"/> If another package's peer dependencies reject ESLint 9, restore the previous compatible versions of <code>eslint</code>, <code>eslint-config-next</code>, and <code>@next/eslint-plugin-next</code> (if present), along with the previous lint configuration.</li>
<li><input disabled="" type="checkbox"/> If installation interrupted the upgrade command, retry the same exact target with <code>--skip-eslint-upgrade</code> to preserve the repaired dependency. If Next.js already matches the target, install dependencies and run any skipped codemods individually. Complete any required lint migration manually, then run the app's lint checks.</li>
</ul>
<h2 id="review-migration-checklist">Review migration checklist</h2>
<p>After applying the changes relevant to your app, review these action items before
you consider the migration complete:</p>
<ul>
<li><p><input disabled="" type="checkbox"/> React dependencies and types meet the React 19 requirements for the app's router.</p>
</li>
<li><p><input disabled="" type="checkbox"/> Font imports use <code>next/font</code> instead of <code>@next/font</code>.</p>
</li>
<li><p><input disabled="" type="checkbox"/> Existing <code>bundlePagesExternals</code> and <code>serverComponentsExternalPackages</code> settings use their documented stable names while preserving package configuration.</p>
</li>
<li><p><input disabled="" type="checkbox"/> <code>NextRequest</code> <code>geo</code> and <code>ip</code> consumers use an appropriate source for the actual hosting provider.</p>
</li>
<li><p><input disabled="" type="checkbox"/> Apps that relied on automatic Speed Insights instrumentation have an explicit integration if they still need it.</p>
</li>
<li><p><input disabled="" type="checkbox"/> The app's supported checks and affected runtime behavior pass. Remaining required failures keep the migration incomplete.</p>
</li>
<li><p><input disabled="" type="checkbox"/> Async Request API access, including affected helpers and callers, is migrated. Resolve codemod error comments and <code>UnsafeUnwrapped</code> casts instead of treating them as completed repairs.</p>
</li>
<li><p><input disabled="" type="checkbox"/> Route segment runtime settings no longer use <code>experimental-edge</code>.</p>
</li>
</ul>
`
})
