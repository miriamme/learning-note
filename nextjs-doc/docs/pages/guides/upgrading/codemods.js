registerDocument("/docs/pages/guides/upgrading/codemods", {
  ko: `<p>Codemods는 codebase programmatically에서 실행하는 변환입니다. 이것은 수동으로 각 파일을 통해 이동하지 않고 프로그래밍적으로 적용 할 수 있는 많은 변화가 가능합니다.</p>
<p>Next.js는 API가 업데이트되거나 비활성화 될 때 Next.js codebase를 업그레이드하는 데 도움이되는 Codemod 변환을 제공합니다.</p>
<h2 id="usage">사용법</h2>
<p>터미널에서, (<code>cd</code>)를 프로젝트의 폴더로 탐색하고, 다음 실행:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod &lt;transform&gt; &lt;path&gt;</code></pre>
<p><code>&lt;transform&gt;</code>과 <code>&lt;path&gt;</code>를 적절한 값으로 바꿔주세요.</p>
<ul>
<li><code>transform</code> - <code>transform</code>의 이름</li>
<li><code>path</code> - 파일 또는 디렉터리를 변환</li>
<li><code>--dry</code> 건조 실행, 코드가 편집되지 않습니다</li>
<li><code>--print</code> 비교를 위한 변경된 산출을 인쇄합니다</li>
</ul>
<h2 id="upgrade">업그레이드</h2>
<p>Next.js 애플리케이션을 업그레이드하고, Next.js, React 및 React DOM을 자동으로 실행합니다.</p>
<p>코딩 에이전트가 코드모드를 실행하려면 나머지 마이그레이션 작업을 완료하고, 앱을 확인, 대신 <code>npx next@canary upgrade --agent=latest</code> 실행. 세부 사항에 대한 코딩 에이전트와 업그레이드를 참조하십시오. <a href="#/docs/app/guides/upgrading/agent-upgrade">↗ 코딩 에이전트로 업그레이드하기</a></p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod upgrade [revision]</code></pre>
<h3 id="options">옵션</h3>
<ul>
<li><code>revision</code> (선택 사항) : 업그레이드 유형 (<code>patch</code>, <code>minor</code>, <code>major</code>), NPM dist 태그 (예 : <code>latest</code>, <code>canary</code>, <code>rc</code>) 또는 정확한 버전 (예 : <code>15.0.0</code>)을 지정합니다. 안정 버전 <code>minor</code>에 기본값.</li>
<li><code>--verbose</code>: 향상 과정 도중 상세한 산출을 더 보여주십시오.</li>
<li><code>--skip-react-upgrade</code>: React 의존성, 유형, 과도한, React codemod를 건너뛰기.</li>
<li><code>--skip-eslint-upgrade</code>: <code>eslint</code>, <code>eslint-config-next</code>, <code>@next/eslint-plugin-next</code>, 그리고 <code>next-lint-to-eslint-cli</code>를 건너뛰기. 검증하기 전에 수동으로 필요한 lint 마이그레이션을 완료하십시오.</li>
<li><code>-y, --yes</code>: 모든 대화 형 프롬프트를 건너 뛰고 기본을 허용 (순서 React를 과거 18, 터보팩을 활성화, 모든 권장된 코모드를 적용, React 19 코모드를 실행). 또한, stdin가 TTY (CI, AI 코딩 에이전트 또는 비활성 쉘)가 아닌 경우 자동 활성화되므로 일반적으로 명시적으로 통과 할 필요가 없습니다.</li>
</ul>
<p>예를 들어</p>
<pre data-lang='bash title="Terminal"'><code># Upgrade to the latest patch (e.g. 16.0.7 -&gt; 16.0.8)
npx @next/codemod upgrade patch

# Upgrade to the latest minor (e.g. 15.3.7 -&gt; 15.4.8). This is the default.
npx @next/codemod upgrade minor

# Upgrade to the latest major (e.g. 15.5.7 -&gt; 16.0.7)
npx @next/codemod upgrade major

# Upgrade to a specific version
npx @next/codemod upgrade 16

# Upgrade to the canary release
npx @next/codemod upgrade canary

# Run from an agent or CI: skip every prompt
npx @next/codemod upgrade canary --yes</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>대상 버전이 현재 버전보다 낮거나 낮으면 변경없이 명령 종료합니다.</li>
<li>Skip flags는 대상의 동료 의존성 요건을 우회하지 않습니다. 설치가 실패하면, 의존성을 수리하고 관련 플래그와 동일한 정확한 대상을 재시동합니다. Next.js가 이미 대상에 일치하면 아래 가이드를 사용하여 개별적으로 스트래핑 마이그레이션을 실행합니다.</li>
<li>업그레이드 중, React 19 codemods를 적용하고 실행하기 위해 Next.js codemods가 React 19 codemods를 선택하도록 설정할 수 있습니다.</li>
<li>AI 코딩 에이전트 또는 CI (모든 stdin은 TTY가 아닙니다)에서 호출 할 때, 업그레이드는 비결적으로 실행되며 모든 기본값을 수용합니다. <code>--yes</code>을 터미널에서이 행동을 강제로 통과하십시오.</li>
</ul>
</blockquote>
<h2 id="codemods">코드 변환 도구</h2>
<h3 id="163">16.3</h3>
<h4 id="opt-every-route-out-of-cache-components-validation">Cache 컴포넌트 검증에서 모든 경로에 옵트</h4>
<h5 id="cache-components-instant-false"><code>cache-components-instant-false</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary cache-components-instant-false ./app</code></pre>
<p>이 codemod는 내보내기 const 즉석 = false를 각 <code>{page,layout,default}</code> 파일에 이미 즉시 내보내기하지 않는 애플리케이션 디렉터리에 추가하므로 캐시 컴포넌트를 활성화하고 경로로 옵트 아웃 경로를 제거 할 수 있습니다. 클라이언트 컴포넌트 ("사용 클라이언트")를 건너 뛰고 이미 즉시 선언 된 파일. 생성 된 <code>@next-codemod-ignore</code> 코멘트는 컴파일없이 의도적 인 선택 아웃을 표시합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ cacheComponents</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>./src/app</code>을 <code>src/</code> 프로젝트에서 전달합니다. 잘못된 경로는 <code>0 ok</code>를 실패 대신보고 있으므로 파일 수를 확인합니다.</p>
</blockquote>
<pre data-lang='diff title="app/page.tsx"'><code>+ // @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
+ // Remove this opt-out after verifying the segment passes validation without it.
+ // See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
+ export const instant = false
+
  export default function Page() {
    return &lt;h1&gt;Hello&lt;/h1&gt;
  }</code></pre>
<p>Cache 컴포넌트 가이드를 전체 채택 경로에 마이그레이션. <a href="#/docs/app/guides/migrating-to-cache-components">↗ 캐시 컴포넌트로 이전</a></p>
<h4 id="remove-prefetch--partial-route-segment-config-after-enabling-partial-prefetching">Partial Prefetching을 활성화한 후 <code>prefetch = 'partial'</code> Route Segment Config 제거</h4>
<h5 id="remove-partial-prefetch"><code>remove-partial-prefetch</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary remove-partial-prefetch ./app</code></pre>
<p>이 codemod는 앱 디렉터리에 <code>{page,layout}</code> 파일에서 내보내기 const prefetch = <code>'partial'</code>을 제거하므로, 이제는 per-route opt-ins를 삭제할 수 있습니다. <code>'partial'</code> 값만 제거하고 <code>prefetch = 'force-disabled'</code>와 같은 다른 값을 나타냅니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>./src/app</code>을 <code>src/</code> 프로젝트에서 전달합니다. 잘못된 경로는 <code>0 ok</code>를 실패 대신보고 있으므로 파일 수를 확인합니다.</p>
</blockquote>
<pre data-lang='diff title="app/products/[slug]/page.tsx"'><code>- export const prefetch = 'partial'</code></pre>
<p>전체 채택 경로에 대한 Partial Prefetching 가이드를 채택하십시오. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ 부분 프리페치 도입</a></p>
<h3 id="160">16.0</h3>
<h4 id="remove-experimental_ppr-route-segment-config-from-app-router-pages-and-layouts">App Router 페이지와 레이아웃에서 <code>experimental_ppr</code> Route Segment Config 제거</h4>
<h5 id="remove-experimental-ppr"><code>remove-experimental-ppr</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest remove-experimental-ppr .</code></pre>
<p>이 codemod는 App Router 페이지와 레이아웃에서 <code>experimental_ppr</code> Route Segment Config을 제거합니다.</p>
<pre data-lang='diff title="app/page.tsx"'><code>- export const experimental_ppr = true;</code></pre>
<h4 id="remove-unstable_-prefix-from-stabilized-api">안정화 API에서 <code>unstable_</code> 접두사 제거</h4>
<h5 id="remove-unstable-prefix"><code>remove-unstable-prefix</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest remove-unstable-prefix .</code></pre>
<p>이 codemod는 안정화된 API에서 <code>unstable_</code> 접두사를 제거합니다.</p>
<p>예를 들어</p>
<pre data-lang="ts"><code>import { unstable_cacheTag as cacheTag } from 'next/cache'

cacheTag()</code></pre>
<p>Transforms</p>
<pre data-lang="ts"><code>import { cacheTag } from 'next/cache'

cacheTag()</code></pre>
<h4 id="migrate-from-deprecated-middleware-convention-to-proxy"><code>proxy</code>에 <code>middleware</code> 컨벤션을 deprecated에서 마이그레이션</h4>
<h5 id="middleware-to-proxy"><code>middleware-to-proxy</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest middleware-to-proxy .</code></pre>
<p><code>proxy</code> 컨벤션을 사용하여 deprecated <code>middleware</code> 컨벤션을 사용하여이 코드 모체 프로젝트. 그것은 :</p>
<ul>
<li><code>middleware.&lt;extension&gt;</code>로 <code>proxy.&lt;extension&gt;</code>로 이름을 변경합니다 (예: <code>middleware.ts</code>에서 <code>proxy.ts</code>로)</li>
<li><code>middleware</code>을 <code>proxy</code>로 내보내는 이름</li>
<li>다음 이름.js config 속성 <code>experimental.middlewarePrefetch</code>에서 <code>experimental.proxyPrefetch</code></li>
<li>다음 이름.js config 속성 <code>experimental.middlewareClientMaxBodySize</code>에서 <code>experimental.proxyClientMaxBodySize</code></li>
<li>다음 이름.js config 속성 <code>experimental.externalMiddlewareRewritesResolve</code>에서 <code>experimental.externalProxyRewritesResolve</code></li>
<li>다음 이름.js config 속성 <code>skipMiddlewareUrlNormalize</code>에서 <code>skipProxyUrlNormalize</code></li>
</ul>
<p>예를 들어</p>
<pre data-lang='ts title="middleware.ts"'><code>import { NextResponse } from 'next/server'

export function middleware() {
  return NextResponse.next()
}</code></pre>
<p>Transforms</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'

export function proxy() {
  return NextResponse.next()
}</code></pre>
<h4 id="migrate-from-next-lint-to-eslint-cli"><code>next lint</code>에서 ESLint CLI로 마이그레이션</h4>
<h5 id="next-lint-to-eslint-cli"><code>next-lint-to-eslint-cli</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p>이 codemod는 <code>next lint</code>을 사용하여 로컬 ESLint config를 사용하여 ESLint CLI를 사용하여 프로젝트의 마이그레이션을 합니다. 그것은:</p>
<ul>
<li>Next.js 권장 구성으로 <code>eslint.config.mjs</code> 파일을 만듭니다.</li>
<li><code>package.json</code> 스크립트를 <code>next lint</code> 대신 <code>eslint .</code>를 사용</li>
<li>필요한 ESLint 의존도를 <code>package.json</code>에 추가합니다.</li>
<li>찾을 때 기존 ESLint 구성을 보존</li>
</ul>
<p>예를 들어</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "next lint"
  }
}</code></pre>
<p>Becomes:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "eslint ."
  }
}</code></pre>
<p>그리고 창조:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
    ],
  },
]

export default eslintConfig</code></pre>
<h3 id="150">15.0</h3>
<h4 id="transform-app-router-route-segment-config-runtime-value-from-experimental-edge-to-edge"><code>experimental-edge</code>에서 <code>edge</code>로 변환하는 앱 라우터 루트 세그먼트 Config <code>runtime</code> 값</h4>
<h5 id="app-dir-runtime-config-experimental-edge"><code>app-dir-runtime-config-experimental-edge</code></h5>
<blockquote>
<p><strong>Note:</strong></p>
<p>이 codemod는 App Router로 특정합니다.</p>
</blockquote>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest app-dir-runtime-config-experimental-edge .</code></pre>
<p>이 코모드는 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">Route Segment Config runtime</a> 값 <code>experimental-edge</code>를 <code>edge</code>로 변환합니다.</p>
<p>예를 들어</p>
<pre data-lang="ts"><code>export const runtime = 'experimental-edge'</code></pre>
<p>Transforms</p>
<pre data-lang="ts"><code>export const runtime = 'edge'</code></pre>
<h4 id="migrate-to-async-dynamic-apis">미지레이트를 async Dynamic APIs에</h4>
<p>이전에 지원되는 동시 접근이 이제 비동기 인 적으로 끊는 APIs. 당신은 향상 가이드에서이 끊는 변화에 대해 더 많은 것을 읽을 수 있습니다. <a href="#/docs/app/guides/upgrading/version-15">↗ upgrade guide</a></p>
<h5 id="next-async-request-api"><code>next-async-request-api</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-async-request-api .</code></pre>
<p>이 코모드는 <code>next/headers</code>에서 동적 API(<code>cookies()</code>, <code>headers()</code> 및 <code>draftMode()</code>)를 변환합니다. 이는 현재 <code>React.use()</code>로 제대로 기다리고 있거나 감싸는 동시에 변환됩니다. 자동 마이그레이션이 불가능할 때, codemod는 <code>@next-codemod-error</code> 댓글을 추가하고 임시 <code>UnsafeUnwrapped*</code> 캐스트를 추가 할 수 있습니다. 제거하기 전에 마이그레이션을 완료합니다. 제안된 변경이 적용되지 않는 경우, <code>@next-codemod-ignore</code>과의 지시를 대체하고 왜 설명합니다.</p>
<p>예를 들어 Async Request APIs 마이그레이션 가이드를 참조하십시오. <a href="#/docs/app/guides/upgrading/version-15#async-request-apis-breaking-change">↗ Async Request APIs migration guide</a></p>
<p>예를 들어</p>
<pre data-lang="tsx"><code>import { cookies, headers } from 'next/headers'
const token = cookies().get('token')

function useToken() {
  const token = cookies().get('token')
  return token
}

export default function Page() {
  const name = cookies().get('name')
}

function getHeader() {
  return headers().get('x-foo')
}</code></pre>
<p>Transforms</p>
<pre data-lang="tsx"><code>import { use } from 'react'
import {
  cookies,
  headers,
  type UnsafeUnwrappedCookies,
  type UnsafeUnwrappedHeaders,
} from 'next/headers'
const token =
  /* @next-codemod-error Await this API and update its callers; remove the temporary UnsafeUnwrappedCookies cast after repairing the migration. */
  (cookies() as unknown as UnsafeUnwrappedCookies).get('token')

function useToken() {
  const token = use(cookies()).get('token')
  return token
}

export default async function Page() {
  const name = (await cookies()).get('name')
}

function getHeader() {
  return (
    /* @next-codemod-error Await this API and update its callers; remove the temporary UnsafeUnwrappedHeaders cast after repairing the migration. */
    (headers() as unknown as UnsafeUnwrappedHeaders).get('x-foo')
  )
}</code></pre>
<p><code>params</code> 또는 <code>searchParams</code>의 속성 액세스를 감지하면 페이지 / 경로 항목 (<code>page.js</code>, <code>layout.js</code>, <code>route.js</code>, <code>default.js</code>) 또는 <code>generateMetadata</code> / <code>generateViewport</code> API에서 콜 사이트를 변환하려고 시도하고 속성 액세스를 기다립니다. async를 만들 수 없다면 (클라이언트 컴포넌트와 같은), 그것은 약속을 훼손하기 위해 <code>React.use</code>를 사용할 것입니다.</p>
<p>예를 들어</p>
<pre data-lang="tsx"><code>// page.tsx
export default function Page({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const { value } = searchParams
  if (value === 'foo') {
    // ...
  }
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = params
  return {
    title: \`My Page - \${slug}\`,
  }
}</code></pre>
<p>Transforms</p>
<pre data-lang="tsx"><code>// page.tsx
export default async function Page(props: {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const searchParams = await props.searchParams
  const { value } = searchParams
  if (value === 'foo') {
    // ...
  }
}

export async function generateMetadata(props: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const params = await props.params
  const { slug } = params
  return {
    title: \`My Page - \${slug}\`,
  }
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 codemod가 수동 개입을 요구할 수 있는 위치를 식별할 때, 우리는 정확한 수정을 결정할 수 없습니다, 그것은 수동으로 업데이트해야 하는 사용자를 알기 위해 코드에 주석 또는 typecast를 추가할 것입니다. 이 의견은 @next/codemod로 접두하고, typecast는 <code>UnsafeUnwrapped</code>로 접두합니다. 이 의견이 명시적으로 제거 될 때까지 빌드가 오류가 발생합니다. 더 읽기. <a href="https://nextjs.org/docs/messages/sync-dynamic-apis">↗ Read more</a></p>
</blockquote>
<h4 id="replace-geo-and-ip-properties-of-nextrequest-with-vercelfunctions"><code>geo</code>과 <code>ip</code> 속성을 <code>NextRequest</code>로 <code>@vercel/functions</code>로 교체</h4>
<h5 id="next-request-geo-ip"><code>next-request-geo-ip</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-request-geo-ip .</code></pre>
<p>이 codemod는 <code>@vercel/functions</code>를 설치하고 해당 <code>@vercel/functions</code> 기능을 가진 <code>NextRequest</code>의 지오 및 IP 특성을 변형시킵니다.</p>
<p>예를 들어</p>
<pre data-lang="ts"><code>import type { NextRequest } from 'next/server'

export function GET(req: NextRequest) {
  const { geo, ip } = req
}</code></pre>
<p>Transforms</p>
<pre data-lang="ts"><code>import type { NextRequest } from 'next/server'
import { geolocation, ipAddress } from '@vercel/functions'

export function GET(req: NextRequest) {
  const geo = geolocation(req)
  const ip = ipAddress(req)
}</code></pre>
<h3 id="140">14.0</h3>
<h4 id="migrate-imageresponse-imports"><code>ImageResponse</code> 가져오기</h4>
<h5 id="next-og-import"><code>next-og-import</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-og-import .</code></pre>
<p>이 코모드는 <code>next/server</code>에서 <code>next/og</code>로 가져가 동적 OG 이미지 생성을 위해 변환합니다. <a href="#/docs/app/getting-started/metadata-and-og-images#generated-open-graph-images">↗ Dynamic OG Image Generation</a></p>
<p>예를 들어</p>
<pre data-lang="js"><code>import { ImageResponse } from 'next/server'</code></pre>
<p>Transforms</p>
<pre data-lang="js"><code>import { ImageResponse } from 'next/og'</code></pre>
<h4 id="use-viewport-export"><code>viewport</code> 내보내기</h4>
<h5 id="metadata-to-viewport-export"><code>metadata-to-viewport-export</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest metadata-to-viewport-export .</code></pre>
<p><code>viewport</code> 내보내기에 특정 <code>viewport</code> 메타데이터를 마이그레이션합니다.</p>
<p>예를 들어</p>
<pre data-lang="js"><code>export const metadata = {
  title: 'My App',
  themeColor: 'dark',
  viewport: {
    width: 1,
  },
}</code></pre>
<p>Transforms</p>
<pre data-lang="js"><code>export const metadata = {
  title: 'My App',
}

export const viewport = {
  width: 1,
  themeColor: 'dark',
}</code></pre>
<h3 id="132">13.2</h3>
<h4 id="use-built-in-font">내장 글꼴</h4>
<h5 id="built-in-next-font"><code>built-in-next-font</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest built-in-next-font .</code></pre>
<p>이 코드모드는 <code>@next/font</code> 패키지를 제거하고 <code>@next/font</code> 가져오기를 내장 <code>next/font</code>로 변환합니다.</p>
<p>예를 들어</p>
<pre data-lang="js"><code>import { Inter } from '@next/font/google'</code></pre>
<p>Transforms</p>
<pre data-lang="js"><code>import { Inter } from 'next/font/google'</code></pre>
<h3 id="130">13.0</h3>
<h4 id="rename-next-image-imports">이름 다음 이미지 가져 오기</h4>
<h5 id="next-image-to-legacy-image"><code>next-image-to-legacy-image</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-image-to-legacy-image .</code></pre>
<p>Next.js 10, 11 또는 Next.js 13의 <code>next/legacy/image</code>에 대한 <code>next/image</code> 가져 오기를 안전하게 변경합니다. <code>next/future/image</code>를 <code>next/image</code>로 변경할 수도 있습니다.</p>
<p>예를 들어</p>
<pre data-lang='jsx title="pages/index.js"'><code>import Image1 from 'next/image'
import Image2 from 'next/future/image'

export default function Home() {
  return (
    &lt;div&gt;
      &lt;Image1 src="/test.jpg" width="200" height="300" /&gt;
      &lt;Image2 src="/test.png" width="500" height="400" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Transforms</p>
<pre data-lang='jsx title="pages/index.js"'><code>// 'next/image' becomes 'next/legacy/image'
import Image1 from 'next/legacy/image'
// 'next/future/image' becomes 'next/image'
import Image2 from 'next/image'

export default function Home() {
  return (
    &lt;div&gt;
      &lt;Image1 src="/test.jpg" width="200" height="300" /&gt;
      &lt;Image2 src="/test.png" width="500" height="400" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="migrate-to-the-new-image-component">새로운 이미지 컴포넌트에 마이그레이션</h4>
<h5 id="next-image-experimental"><code>next-image-experimental</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-image-experimental .</code></pre>
<p><code>next/legacy/image</code>에서 새로운 <code>next/image</code>로 댄거스하게 마이그레이션하여 인라인 스타일을 추가하고 사용하지 않은 props를 제거하십시오.</p>
<ul>
<li><code>layout</code> prop을 제거하고 <code>style</code>를 추가합니다.</li>
<li><code>objectFit</code> prop을 제거하고 <code>style</code>를 추가합니다.</li>
<li><code>objectPosition</code> prop을 제거하고 <code>style</code>를 추가합니다.</li>
<li><code>lazyBoundary</code> prop을 제거하십시오.</li>
<li><code>lazyRoot</code> prop을 제거하십시오.</li>
</ul>
<h4 id="remove-a-tags-from-link-components"><code>&lt;a&gt;</code> 태그를 제거 Link Components</h4>
<h5 id="new-link"><code>new-link</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest new-link .</code></pre>
<p>Link 컴포넌트 내부 <code>&lt;a&gt;</code> 태그 제거. <a href="#/docs/pages/api-reference/components/link">↗ Link Components</a></p>
<p>예를 들어</p>
<pre data-lang="jsx"><code>&lt;Link href="/about"&gt;
  &lt;a&gt;About&lt;/a&gt;
&lt;/Link&gt;
// transforms into
&lt;Link href="/about"&gt;
  About
&lt;/Link&gt;

&lt;Link href="/about"&gt;
  &lt;a onClick={() =&gt; console.log('clicked')}&gt;About&lt;/a&gt;
&lt;/Link&gt;
// transforms into
&lt;Link href="/about" onClick={() =&gt; console.log('clicked')}&gt;
  About
&lt;/Link&gt;</code></pre>
<h3 id="11">11</h3>
<h4 id="migrate-from-cra">CRA에서 마이그레이션</h4>
<h5 id="cra-to-next"><code>cra-to-next</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod cra-to-next</code></pre>
<p>Create React App project to Next.js; 페이지 라우터를 만들고 필요한 구성을 생성하여 동작을 일치시킵니다. 클라이언트 측만 렌더링은 SSR 중 <code>window</code> 사용으로 인해 초기 호환성을 방지하기 위해 레버리지되고 다음의 gradual 채택을 허용하기 위해 완벽하게 활성화 될 수 있습니다.js 특정 기능.</p>
<p>이 토론에서이 변화에 관한 피드백을 공유하십시오. <a href="https://github.com/vercel/next.js/discussions/25858">↗ in this discussion</a></p>
<h3 id="10">10</h3>
<h4 id="add-react-imports">React 가져오기 추가</h4>
<h5 id="add-missing-react-import"><code>add-missing-react-import</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod add-missing-react-import</code></pre>
<p><code>React</code>을 가져 오기가 새로운 <code>React</code> JSX가 작업으로 변환 할 수 있는 파일을 변환합니다. <a href="https://reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html">↗ React JSX transform</a></p>
<p>예를 들어</p>
<pre data-lang='jsx title="my-component.js"'><code>export default class Home extends React.Component {
  render() {
    return &lt;div&gt;Hello World&lt;/div&gt;
  }
}</code></pre>
<p>Transforms</p>
<pre data-lang='jsx title="my-component.js"'><code>import React from 'react'
export default class Home extends React.Component {
  render() {
    return &lt;div&gt;Hello World&lt;/div&gt;
  }
}</code></pre>
<h3 id="9">9</h3>
<h4 id="transform-anonymous-components-into-named-components">이름의 컴포넌트로 변환</h4>
<h5 id="name-default-component"><code>name-default-component</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod name-default-component</code></pre>
<p>버전 9 이상.</p>
<p>익명 컴포넌트를 이름으로 변환하여 빠른 리프레시로 작업할 수 있습니다. <a href="https://nextjs.org/blog/next-9-4#fast-refresh">↗ Fast Refresh</a></p>
<p>예를 들어</p>
<pre data-lang='jsx title="my-component.js"'><code>export default function () {
  return &lt;div&gt;Hello World&lt;/div&gt;
}</code></pre>
<p>Transforms</p>
<pre data-lang='jsx title="my-component.js"'><code>export default function MyComponent() {
  return &lt;div&gt;Hello World&lt;/div&gt;
}</code></pre>
<p>컴포넌트는 파일의 이름을 기준으로 낙타 된 이름이 있으며 화살표 함수도 작동합니다.</p>
<h3 id="8">8</h3>
<blockquote>
<p><strong>Note:</strong></p>
<p>내장 AMP 지원 및 이 codemod는 Next.js 16에서 제거되었습니다.</p>
</blockquote>
<h4 id="transform-amp-hoc-into-page-config">Transform AMP HOC를 페이지 구성으로</h4>
<h5 id="withamp-to-config"><code>withamp-to-config</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod withamp-to-config</code></pre>
<p><code>withAmp</code> HOC 를 Next.js 9 페이지 구성으로 변환합니다.</p>
<p>예를 들어</p>
<pre data-lang="js"><code>// Before
import { withAmp } from 'next/amp'

function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export default withAmp(Home)</code></pre>
<pre data-lang="js"><code>// After
export default function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export const config = {
  amp: true,
}</code></pre>
<h3 id="6">6</h3>
<h4 id="use-withrouter"><code>withRouter</code> 사용</h4>
<h5 id="url-to-withrouter"><code>url-to-withrouter</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod url-to-withrouter</code></pre>
<p><code>withRouter</code> 및 <code>router</code> 속성을 사용하여 최고 수준의 페이지에 <code>url</code> 속성을 자동 주입 자동 거부합니다. 자세한 내용은 <a href="https://nextjs.org/docs/messages/url-deprecated">https://nextjs.org/docs/messages/url-deprecated</a></p>
<p>예를 들어</p>
<pre data-lang='js title="From"'><code>import React from 'react'
export default class extends React.Component {
  render() {
    const { pathname } = this.props.url
    return &lt;div&gt;Current pathname: {pathname}&lt;/div&gt;
  }
}</code></pre>
<pre data-lang='js title="To"'><code>import React from 'react'
import { withRouter } from 'next/router'
export default withRouter(
  class extends React.Component {
    render() {
      const { pathname } = this.props.router
      return &lt;div&gt;Current pathname: {pathname}&lt;/div&gt;
    }
  }
)</code></pre>
<p>이것은 하나의 경우입니다. 변환 된 모든 경우 (그리고 테스트) <code>__testfixtures__</code> 디렉터리에서 찾을 수 있습니다. <a href="https://github.com/vercel/next.js/tree/canary/packages/next-codemod/transforms/__testfixtures__/url-to-withrouter">↗ __testfixtures__ directory</a></p>
`,
  en: `<p>Codemods are transformations that run on your codebase programmatically. This allows a large number of changes to be programmatically applied without having to manually go through every file.</p>
<p>Next.js provides Codemod transformations to help upgrade your Next.js codebase when an API is updated or deprecated.</p>
<h2 id="usage">Usage</h2>
<p>In your terminal, navigate (<code>cd</code>) into your project's folder, then run:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod &lt;transform&gt; &lt;path&gt;</code></pre>
<p>Replacing <code>&lt;transform&gt;</code> and <code>&lt;path&gt;</code> with appropriate values.</p>
<ul>
<li><code>transform</code> - name of transform</li>
<li><code>path</code> - files or directory to transform</li>
<li><code>--dry</code> Do a dry-run, no code will be edited</li>
<li><code>--print</code> Prints the changed output for comparison</li>
</ul>
<h2 id="upgrade">Upgrade</h2>
<p>Upgrades your Next.js application, automatically running codemods and updating Next.js, React, and React DOM.</p>
<p>To have a coding agent run the codemods, complete the remaining migration work, and verify the app, run <code>npx next@canary upgrade --agent=latest</code> instead. See <a href="#/docs/app/guides/upgrading/agent-upgrade">Upgrade with a coding agent</a> for details.</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod upgrade [revision]</code></pre>
<h3 id="options">Options</h3>
<ul>
<li><code>revision</code> (optional): Specify the upgrade type (<code>patch</code>, <code>minor</code>, <code>major</code>), an NPM dist tag (e.g. <code>latest</code>, <code>canary</code>, <code>rc</code>), or an exact version (e.g. <code>15.0.0</code>). Defaults to <code>minor</code> for stable versions.</li>
<li><code>--verbose</code>: Show more detailed output during the upgrade process.</li>
<li><code>--skip-react-upgrade</code>: Preserve React dependencies, types, and overrides, and skip React codemods.</li>
<li><code>--skip-eslint-upgrade</code>: Preserve <code>eslint</code>, <code>eslint-config-next</code>, <code>@next/eslint-plugin-next</code>, and skip <code>next-lint-to-eslint-cli</code>. Complete required lint migrations manually before verification.</li>
<li><code>-y, --yes</code>: Skip every interactive prompt and accept its default (upgrade React past 18, enable Turbopack, apply all recommended codemods, run the React 19 codemods). Also auto-enabled when stdin is not a TTY (CI, an AI coding agent, or any non-interactive shell), so you usually don't need to pass it explicitly.</li>
</ul>
<p>For example:</p>
<pre data-lang='bash title="Terminal"'><code># Upgrade to the latest patch (e.g. 16.0.7 -&gt; 16.0.8)
npx @next/codemod upgrade patch

# Upgrade to the latest minor (e.g. 15.3.7 -&gt; 15.4.8). This is the default.
npx @next/codemod upgrade minor

# Upgrade to the latest major (e.g. 15.5.7 -&gt; 16.0.7)
npx @next/codemod upgrade major

# Upgrade to a specific version
npx @next/codemod upgrade 16

# Upgrade to the canary release
npx @next/codemod upgrade canary

# Run from an agent or CI: skip every prompt
npx @next/codemod upgrade canary --yes</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If the target version is the same as or lower than your current version, the command exits without making changes.</li>
<li>The skip flags do not bypass the target's peer dependency requirements. If installation previously failed, repair the dependencies and retry the same exact target with the relevant flag. If Next.js already matches the target, run any skipped migrations individually using the guides below.</li>
<li>During the upgrade, you may be prompted to choose which Next.js codemods to apply and run React 19 codemods if upgrading React.</li>
<li>When invoked by an AI coding agent or in CI (anywhere stdin isn't a TTY), the upgrade runs non-interactively and accepts every default. Pass <code>--yes</code> to force this behavior even from a terminal.</li>
</ul>
</blockquote>
<h2 id="codemods">Codemods</h2>
<h3 id="163">16.3</h3>
<h4 id="opt-every-route-out-of-cache-components-validation">Opt every route out of Cache Components validation</h4>
<h5 id="cache-components-instant-false"><code>cache-components-instant-false</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary cache-components-instant-false ./app</code></pre>
<p>This codemod adds <code>export const instant = false</code> to every <code>{page,layout,default}</code> file in your app directory that doesn't already export <code>instant</code>, so you can enable <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> and then remove the opt-outs route by route. It skips Client Components (<code>"use client"</code>) and files that already declare <code>instant</code>. The generated <code>@next-codemod-ignore</code> comment marks the intentional opt-out without blocking compilation.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Pass <code>./src/app</code> in a <code>src/</code> project. A wrong path reports <code>0 ok</code> instead of failing, so check the file count.</p>
</blockquote>
<pre data-lang='diff title="app/page.tsx"'><code>+ // @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
+ // Remove this opt-out after verifying the segment passes validation without it.
+ // See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
+ export const instant = false
+
  export default function Page() {
    return &lt;h1&gt;Hello&lt;/h1&gt;
  }</code></pre>
<p>See the <a href="#/docs/app/guides/migrating-to-cache-components">Migrating to Cache Components</a> guide for the full adoption path.</p>
<h4 id="remove-prefetch--partial-route-segment-config-after-enabling-partial-prefetching">Remove <code>prefetch = 'partial'</code> Route Segment Config after enabling Partial Prefetching</h4>
<h5 id="remove-partial-prefetch"><code>remove-partial-prefetch</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary remove-partial-prefetch ./app</code></pre>
<p>This codemod removes <code>export const prefetch = 'partial'</code> from the <code>{page,layout}</code> files in your app directory, so you can enable <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> globally and then drop the now-redundant per-route opt-ins. It removes only the <code>'partial'</code> value and leaves other values such as <code>prefetch = 'force-disabled'</code> in place.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Pass <code>./src/app</code> in a <code>src/</code> project. A wrong path reports <code>0 ok</code> instead of failing, so check the file count.</p>
</blockquote>
<pre data-lang='diff title="app/products/[slug]/page.tsx"'><code>- export const prefetch = 'partial'</code></pre>
<p>See the <a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching</a> guide for the full adoption path.</p>
<h3 id="160">16.0</h3>
<h4 id="remove-experimental_ppr-route-segment-config-from-app-router-pages-and-layouts">Remove <code>experimental_ppr</code> Route Segment Config from App Router pages and layouts</h4>
<h5 id="remove-experimental-ppr"><code>remove-experimental-ppr</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest remove-experimental-ppr .</code></pre>
<p>This codemod removes the <code>experimental_ppr</code> Route Segment Config from App Router pages and layouts.</p>
<pre data-lang='diff title="app/page.tsx"'><code>- export const experimental_ppr = true;</code></pre>
<h4 id="remove-unstable_-prefix-from-stabilized-api">Remove <code>unstable_</code> prefix from stabilized API</h4>
<h5 id="remove-unstable-prefix"><code>remove-unstable-prefix</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest remove-unstable-prefix .</code></pre>
<p>This codemod removes the <code>unstable_</code> prefix from stabilized API.</p>
<p>For example:</p>
<pre data-lang="ts"><code>import { unstable_cacheTag as cacheTag } from 'next/cache'

cacheTag()</code></pre>
<p>Transforms into:</p>
<pre data-lang="ts"><code>import { cacheTag } from 'next/cache'

cacheTag()</code></pre>
<h4 id="migrate-from-deprecated-middleware-convention-to-proxy">Migrate from deprecated <code>middleware</code> convention to <code>proxy</code></h4>
<h5 id="middleware-to-proxy"><code>middleware-to-proxy</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest middleware-to-proxy .</code></pre>
<p>This codemod migrates projects from using the deprecated <code>middleware</code> convention to using the <code>proxy</code> convention. It:</p>
<ul>
<li>Renames <code>middleware.&lt;extension&gt;</code> to <code>proxy.&lt;extension&gt;</code> (e.g. <code>middleware.ts</code> to <code>proxy.ts</code>)</li>
<li>Renames named export <code>middleware</code> to <code>proxy</code></li>
<li>Renames Next.js config property <code>experimental.middlewarePrefetch</code> to <code>experimental.proxyPrefetch</code></li>
<li>Renames Next.js config property <code>experimental.middlewareClientMaxBodySize</code> to <code>experimental.proxyClientMaxBodySize</code></li>
<li>Renames Next.js config property <code>experimental.externalMiddlewareRewritesResolve</code> to <code>experimental.externalProxyRewritesResolve</code></li>
<li>Renames Next.js config property <code>skipMiddlewareUrlNormalize</code> to <code>skipProxyUrlNormalize</code></li>
</ul>
<p>For example:</p>
<pre data-lang='ts title="middleware.ts"'><code>import { NextResponse } from 'next/server'

export function middleware() {
  return NextResponse.next()
}</code></pre>
<p>Transforms into:</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'

export function proxy() {
  return NextResponse.next()
}</code></pre>
<h4 id="migrate-from-next-lint-to-eslint-cli">Migrate from <code>next lint</code> to ESLint CLI</h4>
<h5 id="next-lint-to-eslint-cli"><code>next-lint-to-eslint-cli</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p>This codemod migrates projects from using <code>next lint</code> to using the ESLint CLI with your local ESLint config. It:</p>
<ul>
<li>Creates an <code>eslint.config.mjs</code> file with Next.js recommended configurations</li>
<li>Updates <code>package.json</code> scripts to use <code>eslint .</code> instead of <code>next lint</code></li>
<li>Adds necessary ESLint dependencies to <code>package.json</code></li>
<li>Preserves existing ESLint configurations when found</li>
</ul>
<p>For example:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "next lint"
  }
}</code></pre>
<p>Becomes:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "lint": "eslint ."
  }
}</code></pre>
<p>And creates:</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
    ],
  },
]

export default eslintConfig</code></pre>
<h3 id="150">15.0</h3>
<h4 id="transform-app-router-route-segment-config-runtime-value-from-experimental-edge-to-edge">Transform App Router Route Segment Config <code>runtime</code> value from <code>experimental-edge</code> to <code>edge</code></h4>
<h5 id="app-dir-runtime-config-experimental-edge"><code>app-dir-runtime-config-experimental-edge</code></h5>
<blockquote>
<p><strong>Note:</strong></p>
<p>This codemod is App Router specific.</p>
</blockquote>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest app-dir-runtime-config-experimental-edge .</code></pre>
<p>This codemod transforms <a href="#/docs/app/api-reference/file-conventions/route-segment-config/runtime">Route Segment Config <code>runtime</code></a> value <code>experimental-edge</code> to <code>edge</code>.</p>
<p>For example:</p>
<pre data-lang="ts"><code>export const runtime = 'experimental-edge'</code></pre>
<p>Transforms into:</p>
<pre data-lang="ts"><code>export const runtime = 'edge'</code></pre>
<h4 id="migrate-to-async-dynamic-apis">Migrate to async Dynamic APIs</h4>
<p>APIs that opted into dynamic rendering that previously supported synchronous access are now asynchronous. You can read more about this breaking change in the <a href="#/docs/app/guides/upgrading/version-15">upgrade guide</a>.</p>
<h5 id="next-async-request-api"><code>next-async-request-api</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-async-request-api .</code></pre>
<p>This codemod will transform dynamic APIs (<code>cookies()</code>, <code>headers()</code> and <code>draftMode()</code> from <code>next/headers</code>) that are now asynchronous to be properly awaited or wrapped with <code>React.use()</code> if applicable.
When automatic migration isn't possible, the codemod adds an <code>@next-codemod-error</code> comment and may add a temporary <code>UnsafeUnwrapped*</code> cast. Complete the migration before removing them. If the suggested change doesn't apply, replace the directive with <code>@next-codemod-ignore</code> and explain why.</p>
<p>See the <a href="#/docs/app/guides/upgrading/version-15#async-request-apis-breaking-change">Async Request APIs migration guide</a> for examples.</p>
<p>For example:</p>
<pre data-lang="tsx"><code>import { cookies, headers } from 'next/headers'
const token = cookies().get('token')

function useToken() {
  const token = cookies().get('token')
  return token
}

export default function Page() {
  const name = cookies().get('name')
}

function getHeader() {
  return headers().get('x-foo')
}</code></pre>
<p>Transforms into:</p>
<pre data-lang="tsx"><code>import { use } from 'react'
import {
  cookies,
  headers,
  type UnsafeUnwrappedCookies,
  type UnsafeUnwrappedHeaders,
} from 'next/headers'
const token =
  /* @next-codemod-error Await this API and update its callers; remove the temporary UnsafeUnwrappedCookies cast after repairing the migration. */
  (cookies() as unknown as UnsafeUnwrappedCookies).get('token')

function useToken() {
  const token = use(cookies()).get('token')
  return token
}

export default async function Page() {
  const name = (await cookies()).get('name')
}

function getHeader() {
  return (
    /* @next-codemod-error Await this API and update its callers; remove the temporary UnsafeUnwrappedHeaders cast after repairing the migration. */
    (headers() as unknown as UnsafeUnwrappedHeaders).get('x-foo')
  )
}</code></pre>
<p>When we detect property access on the <code>params</code> or <code>searchParams</code> props in the page / route entries (<code>page.js</code>, <code>layout.js</code>, <code>route.js</code>, or <code>default.js</code>) or the <code>generateMetadata</code> / <code>generateViewport</code> APIs,
it will attempt to transform the callsite from a sync to an async function, and await the property access. If it can't be made async (such as with a Client Component), it will use <code>React.use</code> to unwrap the promise .</p>
<p>For example:</p>
<pre data-lang="tsx"><code>// page.tsx
export default function Page({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const { value } = searchParams
  if (value === 'foo') {
    // ...
  }
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = params
  return {
    title: \`My Page - \${slug}\`,
  }
}</code></pre>
<p>Transforms into:</p>
<pre data-lang="tsx"><code>// page.tsx
export default async function Page(props: {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const searchParams = await props.searchParams
  const { value } = searchParams
  if (value === 'foo') {
    // ...
  }
}

export async function generateMetadata(props: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const params = await props.params
  const { slug } = params
  return {
    title: \`My Page - \${slug}\`,
  }
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When this codemod identifies a spot that might require manual intervention, but we aren't able to determine the exact fix, it will add a comment or typecast to the code to inform the user that it needs to be manually updated. These comments are prefixed with <strong>@next/codemod</strong>, and typecasts are prefixed with <code>UnsafeUnwrapped</code>.
Your build will error until these comments are explicitly removed. <a href="https://nextjs.org/docs/messages/sync-dynamic-apis">Read more</a>.</p>
</blockquote>
<h4 id="replace-geo-and-ip-properties-of-nextrequest-with-vercelfunctions">Replace <code>geo</code> and <code>ip</code> properties of <code>NextRequest</code> with <code>@vercel/functions</code></h4>
<h5 id="next-request-geo-ip"><code>next-request-geo-ip</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-request-geo-ip .</code></pre>
<p>This codemod installs <code>@vercel/functions</code> and transforms <code>geo</code> and <code>ip</code> properties of <code>NextRequest</code> with corresponding <code>@vercel/functions</code> features.</p>
<p>For example:</p>
<pre data-lang="ts"><code>import type { NextRequest } from 'next/server'

export function GET(req: NextRequest) {
  const { geo, ip } = req
}</code></pre>
<p>Transforms into:</p>
<pre data-lang="ts"><code>import type { NextRequest } from 'next/server'
import { geolocation, ipAddress } from '@vercel/functions'

export function GET(req: NextRequest) {
  const geo = geolocation(req)
  const ip = ipAddress(req)
}</code></pre>
<h3 id="140">14.0</h3>
<h4 id="migrate-imageresponse-imports">Migrate <code>ImageResponse</code> imports</h4>
<h5 id="next-og-import"><code>next-og-import</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-og-import .</code></pre>
<p>This codemod moves transforms imports from <code>next/server</code> to <code>next/og</code> for usage of <a href="#/docs/app/getting-started/metadata-and-og-images#generated-open-graph-images">Dynamic OG Image Generation</a>.</p>
<p>For example:</p>
<pre data-lang="js"><code>import { ImageResponse } from 'next/server'</code></pre>
<p>Transforms into:</p>
<pre data-lang="js"><code>import { ImageResponse } from 'next/og'</code></pre>
<h4 id="use-viewport-export">Use <code>viewport</code> export</h4>
<h5 id="metadata-to-viewport-export"><code>metadata-to-viewport-export</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest metadata-to-viewport-export .</code></pre>
<p>This codemod migrates certain viewport metadata to <code>viewport</code> export.</p>
<p>For example:</p>
<pre data-lang="js"><code>export const metadata = {
  title: 'My App',
  themeColor: 'dark',
  viewport: {
    width: 1,
  },
}</code></pre>
<p>Transforms into:</p>
<pre data-lang="js"><code>export const metadata = {
  title: 'My App',
}

export const viewport = {
  width: 1,
  themeColor: 'dark',
}</code></pre>
<h3 id="132">13.2</h3>
<h4 id="use-built-in-font">Use Built-in Font</h4>
<h5 id="built-in-next-font"><code>built-in-next-font</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest built-in-next-font .</code></pre>
<p>This codemod uninstalls the <code>@next/font</code> package and transforms <code>@next/font</code> imports into the built-in <code>next/font</code>.</p>
<p>For example:</p>
<pre data-lang="js"><code>import { Inter } from '@next/font/google'</code></pre>
<p>Transforms into:</p>
<pre data-lang="js"><code>import { Inter } from 'next/font/google'</code></pre>
<h3 id="130">13.0</h3>
<h4 id="rename-next-image-imports">Rename Next Image Imports</h4>
<h5 id="next-image-to-legacy-image"><code>next-image-to-legacy-image</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-image-to-legacy-image .</code></pre>
<p>Safely renames <code>next/image</code> imports in existing Next.js 10, 11, or 12 applications to <code>next/legacy/image</code> in Next.js 13. Also renames <code>next/future/image</code> to <code>next/image</code>.</p>
<p>For example:</p>
<pre data-lang='jsx title="pages/index.js"'><code>import Image1 from 'next/image'
import Image2 from 'next/future/image'

export default function Home() {
  return (
    &lt;div&gt;
      &lt;Image1 src="/test.jpg" width="200" height="300" /&gt;
      &lt;Image2 src="/test.png" width="500" height="400" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Transforms into:</p>
<pre data-lang='jsx title="pages/index.js"'><code>// 'next/image' becomes 'next/legacy/image'
import Image1 from 'next/legacy/image'
// 'next/future/image' becomes 'next/image'
import Image2 from 'next/image'

export default function Home() {
  return (
    &lt;div&gt;
      &lt;Image1 src="/test.jpg" width="200" height="300" /&gt;
      &lt;Image2 src="/test.png" width="500" height="400" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="migrate-to-the-new-image-component">Migrate to the New Image Component</h4>
<h5 id="next-image-experimental"><code>next-image-experimental</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest next-image-experimental .</code></pre>
<p>Dangerously migrates from <code>next/legacy/image</code> to the new <code>next/image</code> by adding inline styles and removing unused props.</p>
<ul>
<li>Removes <code>layout</code> prop and adds <code>style</code>.</li>
<li>Removes <code>objectFit</code> prop and adds <code>style</code>.</li>
<li>Removes <code>objectPosition</code> prop and adds <code>style</code>.</li>
<li>Removes <code>lazyBoundary</code> prop.</li>
<li>Removes <code>lazyRoot</code> prop.</li>
</ul>
<h4 id="remove-a-tags-from-link-components">Remove <code>&lt;a&gt;</code> Tags From Link Components</h4>
<h5 id="new-link"><code>new-link</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@latest new-link .</code></pre>
<p>Remove <code>&lt;a&gt;</code> tags inside <a href="#/docs/pages/api-reference/components/link">Link Components</a>.</p>
<p>For example:</p>
<pre data-lang="jsx"><code>&lt;Link href="/about"&gt;
  &lt;a&gt;About&lt;/a&gt;
&lt;/Link&gt;
// transforms into
&lt;Link href="/about"&gt;
  About
&lt;/Link&gt;

&lt;Link href="/about"&gt;
  &lt;a onClick={() =&gt; console.log('clicked')}&gt;About&lt;/a&gt;
&lt;/Link&gt;
// transforms into
&lt;Link href="/about" onClick={() =&gt; console.log('clicked')}&gt;
  About
&lt;/Link&gt;</code></pre>
<h3 id="11">11</h3>
<h4 id="migrate-from-cra">Migrate from CRA</h4>
<h5 id="cra-to-next"><code>cra-to-next</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod cra-to-next</code></pre>
<p>Migrates a Create React App project to Next.js; creating a Pages Router and necessary config to match behavior. Client-side only rendering is leveraged initially to prevent breaking compatibility due to <code>window</code> usage during SSR and can be enabled seamlessly to allow the gradual adoption of Next.js specific features.</p>
<p>Please share any feedback related to this transform <a href="https://github.com/vercel/next.js/discussions/25858">in this discussion</a>.</p>
<h3 id="10">10</h3>
<h4 id="add-react-imports">Add React imports</h4>
<h5 id="add-missing-react-import"><code>add-missing-react-import</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod add-missing-react-import</code></pre>
<p>Transforms files that do not import <code>React</code> to include the import in order for the new <a href="https://reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html">React JSX transform</a> to work.</p>
<p>For example:</p>
<pre data-lang='jsx title="my-component.js"'><code>export default class Home extends React.Component {
  render() {
    return &lt;div&gt;Hello World&lt;/div&gt;
  }
}</code></pre>
<p>Transforms into:</p>
<pre data-lang='jsx title="my-component.js"'><code>import React from 'react'
export default class Home extends React.Component {
  render() {
    return &lt;div&gt;Hello World&lt;/div&gt;
  }
}</code></pre>
<h3 id="9">9</h3>
<h4 id="transform-anonymous-components-into-named-components">Transform Anonymous Components into Named Components</h4>
<h5 id="name-default-component"><code>name-default-component</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod name-default-component</code></pre>
<p><strong>Versions 9 and above.</strong></p>
<p>Transforms anonymous components into named components to make sure they work with <a href="https://nextjs.org/blog/next-9-4#fast-refresh">Fast Refresh</a>.</p>
<p>For example:</p>
<pre data-lang='jsx title="my-component.js"'><code>export default function () {
  return &lt;div&gt;Hello World&lt;/div&gt;
}</code></pre>
<p>Transforms into:</p>
<pre data-lang='jsx title="my-component.js"'><code>export default function MyComponent() {
  return &lt;div&gt;Hello World&lt;/div&gt;
}</code></pre>
<p>The component will have a camel-cased name based on the name of the file, and it also works with arrow functions.</p>
<h3 id="8">8</h3>
<blockquote>
<p><strong>Note:</strong></p>
<p>Built-in AMP support and this codemod have been removed in Next.js 16.</p>
</blockquote>
<h4 id="transform-amp-hoc-into-page-config">Transform AMP HOC into page config</h4>
<h5 id="withamp-to-config"><code>withamp-to-config</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod withamp-to-config</code></pre>
<p>Transforms the <code>withAmp</code> HOC into Next.js 9 page configuration.</p>
<p>For example:</p>
<pre data-lang="js"><code>// Before
import { withAmp } from 'next/amp'

function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export default withAmp(Home)</code></pre>
<pre data-lang="js"><code>// After
export default function Home() {
  return &lt;h1&gt;My AMP Page&lt;/h1&gt;
}

export const config = {
  amp: true,
}</code></pre>
<h3 id="6">6</h3>
<h4 id="use-withrouter">Use <code>withRouter</code></h4>
<h5 id="url-to-withrouter"><code>url-to-withrouter</code></h5>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod url-to-withrouter</code></pre>
<p>Transforms the deprecated automatically injected <code>url</code> property on top level pages to using <code>withRouter</code> and the <code>router</code> property it injects. Read more here: <a href="https://nextjs.org/docs/messages/url-deprecated">https://nextjs.org/docs/messages/url-deprecated</a></p>
<p>For example:</p>
<pre data-lang='js title="From"'><code>import React from 'react'
export default class extends React.Component {
  render() {
    const { pathname } = this.props.url
    return &lt;div&gt;Current pathname: {pathname}&lt;/div&gt;
  }
}</code></pre>
<pre data-lang='js title="To"'><code>import React from 'react'
import { withRouter } from 'next/router'
export default withRouter(
  class extends React.Component {
    render() {
      const { pathname } = this.props.router
      return &lt;div&gt;Current pathname: {pathname}&lt;/div&gt;
    }
  }
)</code></pre>
<p>This is one case. All the cases that are transformed (and tested) can be found in the <a href="https://github.com/vercel/next.js/tree/canary/packages/next-codemod/transforms/__testfixtures__/url-to-withrouter"><code>__testfixtures__</code> directory</a>.</p>
`
})
