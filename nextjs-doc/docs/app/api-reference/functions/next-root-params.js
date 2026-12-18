registerDocument("/docs/app/api-reference/functions/next-root-params", {
  ko: `<p><code>next/root-params</code> 모듈은 <a href="#/docs/app/glossary#server-component">서버 컴포넌트</a>에 루트 레벨 매개 변수에 액세스하기위한 getter 기능을 제공합니다. 각 루트 매개 변수는 현재 경로의 매개 변수 값에 해결하는 async 함수로 내보내기됩니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ parameters</a></p>
<p>내보내기 이름은 동적 세그먼트 폴더 이름에서 생성됩니다. 예를 들어, 루트 레이아웃이 <code>app/[locale]</code> 내부 인 경우 <code>locale</code>를 <code>next/root-params</code>에서 가져 오기.</p>
<p>이 값은 언어 또는 로컬 세그먼트와 같은 값에 유용합니다. 예를 들어 공유 유틸리티, 레이아웃 및 심하게 배열 된 컴포넌트에 대한 예를 들어, props로 전달하지 않고.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,5} title="app/[lang]/layout.tsx"'><code>import { lang } from 'next/root-params'

export default async function RootLayout(props: LayoutProps&lt;'/[lang]'&gt;) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{props.children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/[lang]/layout.js"'><code>import { lang } from 'next/root-params'

export default async function RootLayout({ children }) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>루트 매개 변수는 루트 레이아웃 전에 나타나는 동적 세그먼트입니다. 정규 <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params prop</a>과는 달리, 루트 매개 변수 getters는 prop 드릴링 없이 애플리케이션에 어떤 서버 컴포넌트에서 호출 될 수 있습니다. 왜 루트 매개 변수가 더 자세한 내용은 특별하다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic segments</a> <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a> <a href="#/docs/app/api-reference/functions/next-root-params#why-root-parameters-are-special">↗ 왜 루트 매개 변수가 특별한</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>루트 매개 변수 이름은 유효한 자바 스크립트 기능 식별자이어야한다. Kebab-cased 세그먼트 이름 (예 : <code>[post-slug]</code>)은 지원되지 않으며 dev 시간 또는 빌드 중 오류가 발생합니다.</li>
<li><code>next/root-params</code>은 서버 컴포넌트에서 사용할 수 있습니다. 클라이언트 컴포넌트, 서버 동작, 또는 루트 핸들러에서 사용할 수 없습니다. <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>에 대한 지원은 향후 릴리스에 계획됩니다.</li>
<li>다음 / 루트 - 파라스 내보내기의 유형은 <code>next dev</code>, <code>next build</code> 또는 다음 typegen에서 생성됩니다. <code>PageProps</code> 및 layoutProps와 동일합니다. <a href="#/docs/app/api-reference/cli/next#next-typegen-options">↗ next typegen</a> <a href="#/docs/app/api-reference/config/typescript#route-aware-type-helpers">↗ PageProps and LayoutProps</a></li>
</ul>
</blockquote>
<h2 id="root-parameters-and-generatestaticparams">뿌리 모수와 <code>generateStaticParams</code></h2>
<p>루트 매개 변수는 당신이 그들을 정의하는 경로를 만들 때 곧 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a> 기능은 Cache 컴포넌트에서만 요구되며, 각 루트 매개 변수는 적어도 하나의 값 또는 빌드 실패해야 합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p>단일 루트 매개 변수와</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={11,12,13} title="app/[lang]/layout.tsx"'><code>import { lang } from 'next/root-params'

export default async function RootLayout(props: LayoutProps&lt;'/[lang]'&gt;) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{props.children}&lt;/body&gt;
    &lt;/html&gt;
  )
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={11,12,13} title="app/[lang]/layout.js"'><code>import { lang } from 'next/root-params'

export default async function RootLayout({ children }) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }]
}</code></pre>
<p>여러 루트 매개 변수로, 각 값을 반환:</p>
<pre data-lang='tsx title="app/[lang]/[locale]/layout.tsx"'><code>export async function generateStaticParams() {
  return [
    { lang: 'en', locale: 'us' },
    { lang: 'en', locale: 'uk' },
  ]
}</code></pre>
<h3 id="reading-root-parameters-in-a-nested-generatestaticparams">배열 된 <code>generateStaticParams</code>의 루트 매개 변수를 읽으십시오.</h3>
<p>배열된 세그먼트의 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a> 안에, 당신은 <code>params</code> 인수에서 파괴하는 대신 그것의 getter로 루트 매개 변수를 직접 읽을 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,4} title="app/[lang]/posts/[slug]/page.tsx"'><code>import { lang } from 'next/root-params'

export async function generateStaticParams() {
  const language = await lang()
  const posts = await fetch(
    \`https://api.example.com/posts?lang=\${language}\`
  ).then((res) =&gt; res.json())
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function Page() {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,4} title="app/[lang]/posts/[slug]/page.js"'><code>import { lang } from 'next/root-params'

export async function generateStaticParams() {
  const language = await lang()
  const posts = await fetch(
    \`https://api.example.com/posts?lang=\${language}\`
  ).then((res) =&gt; res.json())
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function Page() {
  // ...
}</code></pre>
<h2 id="root-parameters-and-other-route-parameters">뿌리 모수 및 다른 경로 모수</h2>
<p>루트 매개 변수는 루트 레이아웃 파일 경로에 나타나는 동적 세그먼트의 경로 매개 변가져오기니다. 루트 트리의 다른 루트 매개 변수는 <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params prop</a>을 통해 액세스됩니다. <a href="#/docs/app/glossary#dynamic-route-segments">↗ dynamic segments</a></p>
<p>이 파일 구조를 주기:</p>
<ul>
<li><code>app/[lang]/layout.tsx</code> (뿌리 레이아웃)</li>
<li><code>app/[lang]/posts/[slug]/page.tsx</code></li>
</ul>
<p><code>lang</code>은 루트 매개 변가져오기니다. <code>slug</code>는 일반 경로 매개 변가져오기니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,7} title="app/[lang]/posts/[slug]/page.tsx"'><code>import { lang } from 'next/root-params'

export default async function PostPage(
  props: PageProps&lt;'/[lang]/posts/[slug]'&gt;
) {
  const { slug } = await props.params
  const language = await lang()

  return (
    &lt;article&gt;
      &lt;p&gt;Language: {language}&lt;/p&gt;
      &lt;p&gt;Post: {slug}&lt;/p&gt;
    &lt;/article&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/[lang]/posts/[slug]/page.js"'><code>import { lang } from 'next/root-params'

export default async function PostPage({ params }) {
  const { slug } = await params
  const language = await lang()

  return (
    &lt;article&gt;
      &lt;p&gt;Language: {language}&lt;/p&gt;
      &lt;p&gt;Post: {slug}&lt;/p&gt;
    &lt;/article&gt;
  )
}</code></pre>
<h2 id="accessing-root-parameters-in-shared-code">공유 코드에 루트 매개 변수 접근</h2>
<p>Root Parameter getters는 모듈 가져 오기이며, Server Component 또는 Server-side 유틸리티에서 호출 할 수 있으며 레이아웃 및 페이지가 아닙니다.</p>
<pre data-lang='tsx highlight={4} title="lib/get-translations.ts"'><code>import { lang } from 'next/root-params'

export async function getTranslations() {
  const language = await lang()
  // Load translations based on the root language parameter
  return import(\`@/locales/\${language}.json\`)
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>next/root-params</code>를 사용하는 파일에 <code>import 'server-only'</code>을 추가 할 필요가 없습니다. 이미 클라이언트 컴포넌트에서 사용 한 경우 빌드 시간에 실패합니다.</p>
</blockquote>
<h2 id="behavior-with-caching-directives">캐싱 지시어를 가진 Behavior</h2>
<p>root 매개변수 getters는 가져온 함수이므로 Next.js는 캐시 함수를 사용하는 것을 추적할 수 있습니다. 그 루트 매개 변수는 캐시 키의 일부가되므로 캐시 항목은 관련 파라미터 값에 따라 나뉩니다. <a href="#/docs/app/api-reference/directives/use-cache">↗ cached</a> <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">↗ cache key</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7} title="app/[lang]/components/cached-nav.tsx"'><code>import { lang } from 'next/root-params'

// The cache key for this function only includes \`lang\`,
// not every dynamic segment in the route.
async function getNavigation() {
  'use cache'
  const language = await lang()
  const res = await fetch(\`https://api.example.com/nav?lang=\${language}\`)
  return res.json()
}

export default async function CachedNav() {
  const nav = await getNavigation()
  return &lt;nav&gt;{/* render nav items */}&lt;/nav&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7} title="app/[lang]/components/cached-nav.js"'><code>import { lang } from 'next/root-params'

// The cache key for this function only includes \`lang\`,
// not every dynamic segment in the route.
async function getNavigation() {
  'use cache'
  const language = await lang()
  const res = await fetch(\`https://api.example.com/nav?lang=\${language}\`)
  return res.json()
}

export default async function CachedNav() {
  const nav = await getNavigation()
  return &lt;nav&gt;{/* render nav items */}&lt;/nav&gt;
}</code></pre>
<p>정규적인 <code>params</code> prop을 사용하면 캐시된 함수 밖에 <code>params</code>를 기다리며 인수로 값을 전달해야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6,17} title="app/[lang]/page.tsx"'><code>import { lang } from 'next/root-params'

// With root params: call directly inside the cached function
async function getDataWithRootParams() {
  'use cache'
  const language = await lang()
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

// Without root params: await params outside, pass as argument
async function getDataWithParams(language: string) {
  'use cache'
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

export default async function Page(props: PageProps&lt;'/[lang]'&gt;) {
  const { lang: language } = await props.params
  const data = await getDataWithParams(language)
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6,17} title="app/[lang]/page.js"'><code>import { lang } from 'next/root-params'

// With root params: call directly inside the cached function
async function getDataWithRootParams() {
  'use cache'
  const language = await lang()
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

// Without root params: await params outside, pass as argument
async function getDataWithParams(language) {
  'use cache'
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

export default async function Page({ params }) {
  const { lang: language } = await params
  const data = await getDataWithParams(language)
  // ...
}</code></pre>
<h2 id="multiple-root-layouts">여러 루트 레이아웃</h2>
<p>애플리케이션이 다른 매개 변수와 여러 루트 레이아웃을 가지고있을 때, getter 함수는 모든 가능한 경로에 사용을위한 계정으로 입력됩니다. 모든 루트 레이아웃에 존재하지 않는 매개 변수는 <code>string | undefined</code>을 가지고 있습니다.</p>
<p>이 파일 구조를 주기:</p>
<ul>
<li><code>app/dashboard/[id]/layout.tsx</code> (<code>id</code>와 루트 레이아웃)</li>
<li><code>app/marketing/layout.tsx</code> (<code>id</code>없이 루트 레이아웃)</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/dashboard/[id]/page.tsx"'><code>import { id } from 'next/root-params'

export default async function DashboardPage() {
  const dashboardId = await id() // string | undefined
  return &lt;div&gt;Dashboard: {dashboardId}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/dashboard/[id]/page.js"'><code>import { id } from 'next/root-params'

export default async function DashboardPage() {
  const dashboardId = await id() // string | undefined
  return &lt;div&gt;Dashboard: {dashboardId}&lt;/div&gt;
}</code></pre>
<p><code>id</code>은 마케팅 루트 레이아웃에 존재하지 않기 때문에 <code>await id()</code>는 <code>undefined</code>을 반환합니다.</p>
<h2 id="catch-all-and-optional-catch-all-segments">캐치 올 및 옵션 캐치 올 세그먼트</h2>
<p>Root Parameter work with catch-all and Selection catch-all 세그먼트: <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">↗ catch-all and optional catch-all</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/docs/[...path]/layout.tsx"'><code>import { path } from 'next/root-params'

export default async function DocsLayout(
  props: LayoutProps&lt;'/docs/[...path]'&gt;
) {
  const segments = await path() // string[] | undefined
  return (
    &lt;div&gt;
      &lt;nav&gt;Path: {segments?.join(' / ')}&lt;/nav&gt;
      {props.children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/docs/[...path]/layout.js"'><code>import { path } from 'next/root-params'

export default async function DocsLayout({ children }) {
  const segments = await path() // string[] | undefined
  return (
    &lt;div&gt;
      &lt;nav&gt;Path: {segments?.join(' / ')}&lt;/nav&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="returns">반환값</h2>
<p>각 루트 매개 변수 getter는 <code>Promise</code>을 반환하여 다음 중 하나에 해결:</p>
<table>
<thead>
<tr>
<th>세그먼트 유형</th>
<th>예제</th>
<th>반환 유형</th>
</tr>
</thead>
<tbody><tr>
<td>(주)삼성</td>
<td><code>[id]</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td>Catch-all</td>
<td><code>[...path]</code></td>
<td><code>string[]</code></td>
</tr>
<tr>
<td>선택된 캐치 전체</td>
<td><code>[[...path]]</code></td>
<td><code>string[] | undefined</code></td>
</tr>
</tbody></table>
<p>매개변수가 현재 경로의 루트 레이아웃에 존재하지 않는 경우 (다중 루트 레이아웃 참조), 반환 유형은 <code>undefined</code>을 포함한다. <a href="#/docs/app/api-reference/functions/next-root-params#multiple-root-layouts">↗ 여러 루트 레이아웃</a></p>
<h2 id="restrictions">제한</h2>
<p>이 중 대부분은 루트 매개 변수의 영구적 제약입니다. 예외는 아직 지원되지 않는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>이지만 향후 릴리스에 계획되어 있습니다.</p>
<h3 id="server-components-only">Server 컴포넌트 만</h3>
<p>Root 매개변수 getters는 서버 성분에서 단지 사용될 수 있습니다:</p>
<pre data-lang="tsx"><code>// This will cause a build error
'use client'

import { lang } from 'next/root-params' // Error: Cannot import in Client Component</code></pre>
<h3 id="not-available-in-unstable_cache"><code>unstable_cache</code>에서 사용할 수 없습니다.</h3>
<p><code>unstable_cache</code> 내부의 루트 매개 변수 getter 호출은 실행 시간 오류를 던집니다. 대신 <a href="#/docs/app/api-reference/directives/use-cache">"use cache"</a>를 사용하십시오.</p>
<pre data-lang="tsx"><code>import { lang } from 'next/root-params'
import { unstable_cache } from 'next/cache'

const getCachedData = unstable_cache(async () =&gt; {
  const language = await lang() // Error: Not supported inside unstable_cache
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
})</code></pre>
<h3 id="not-available-in-server-actions">Server Actions에서 사용할 수 없습니다.</h3>
<pre data-lang="tsx"><code>import { lang } from 'next/root-params'

async function submitForm() {
  'use server'
  const language = await lang() // Error: Not supported in Server Actions
}</code></pre>
<h2 id="why-root-parameters-are-special">왜 루트 매개 변수가 특별한</h2>
<p>루트 레이아웃은 최상위 렌더링 경계입니다. 루트 레이아웃 아래 모든 경로에 의해 공유되기 전에 경로 매개 변수, 그 트리에 어떤 서버 컴포넌트에서 액세스하는 것이 안전. 경로 매개변수는 더 깊은 경로에 따라 다릅니다. 즉, children 페이지가 렌더링되고 있으므로 <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params prop</a>을 통해 페이지 또는 레이아웃을 정의합니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<pre data-lang="txt"><code>app/
  [lang]/              ← root parameter (shared by all routes below)
    layout.tsx         ← root layout
    page.tsx           ← has no slug, doesn't know about blog or store
    blog/
      [slug]/          ← route parameter
        page.tsx
    store/
      [...slug]/       ← catch-all route parameter with the same name
        page.tsx</code></pre>
<p>이 예에서 <code>lang</code>은 단지 루트 매개 변가져오기니다. 루트 레이아웃의 <code>page.tsx</code>는 <code>slug</code>가 전혀 없습니다. 블로그와 저장 지점 모두 <code>slug</code>를 정의하지만, 다른 세그먼트 유형 (<code>[slug]</code> vs <code>[...slug]</code>). 각 경로은 자체 경로 매개 변수에 대해 알고 있습니다. 같은 이름은 다른 유형, 다른 의미를 가질 수 있습니다, 또는 경로에 따라 모든에 존재하지. 이것은 왜 루트 레이아웃 아래의 경로 매개 변수가 <code>params</code> prop을 통해 접근되어 글로벌 겟터보다.</p>
<p>예외는 여러 루트 레이아웃입니다. 다른 루트 레이아웃이 다른 경로 매개 변수를 정의할 때, getter 함수는 주어진 매개 변수가 존재하지 않을 수있는 경로에 대한 계정으로 <code>undefined</code>을 포함합니다. <a href="#/docs/app/api-reference/functions/next-root-params#multiple-root-layouts">↗ multiple root layouts</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>next/root-params</code> 소개.</td>
</tr>
</tbody></table>
<p>관련 API 참조 및 컨벤션.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a>: layout.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>: generateStaticParams 함수에 대한 API 참조.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a>: 동적 세그먼트를 사용하여 URL 경로 퍼러를 읽고 동적 데이터에서 경로를 생성합니다.</li>
</ul>
`,
  en: `<p>The <code>next/root-params</code> module provides getter functions for accessing root-level <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">parameters</a> in <a href="#/docs/app/glossary#server-component"><strong>Server Components</strong></a>. Each root parameter is exported as an async function that resolves to the parameter value for the current route.</p>
<p>The export names are generated from your dynamic segment folder names. For example, if your root layout is inside <code>app/[locale]</code>, you import <code>locale</code> from <code>next/root-params</code>.</p>
<p>This is useful for values like a language or locale segment that need to be accessed across your application, for example in shared utilities, layouts, and deeply nested components, without passing them down as props.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,5} title="app/[lang]/layout.tsx"'><code>import { lang } from 'next/root-params'

export default async function RootLayout(props: LayoutProps&lt;'/[lang]'&gt;) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{props.children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/[lang]/layout.js"'><code>import { lang } from 'next/root-params'

export default async function RootLayout({ children }) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Root parameters are the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic segments</a> that appear before the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>. Unlike the regular <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code> prop</a>, root parameter getters can be called from any Server Component in your application without prop drilling. See <a href="#/docs/app/api-reference/functions/next-root-params#why-root-parameters-are-special">Why root parameters are special</a> for more details.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Root parameter names must be valid JavaScript function identifiers. Kebab-cased segment names (e.g. <code>[post-slug]</code>) are not supported and will cause an error at dev time or during build.</li>
<li><code>next/root-params</code> can be used in Server Components. It cannot be used in Client Components, Server Actions, or <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>. Support for Route Handlers is planned for a future release.</li>
<li>Types for the <code>next/root-params</code> exports are generated during <code>next dev</code>, <code>next build</code>, or <a href="#/docs/app/api-reference/cli/next#next-typegen-options"><code>next typegen</code></a>, the same as <a href="#/docs/app/api-reference/config/typescript#route-aware-type-helpers"><code>PageProps</code> and <code>LayoutProps</code></a>.</li>
</ul>
</blockquote>
<h2 id="root-parameters-and-generatestaticparams">Root parameters and <code>generateStaticParams</code></h2>
<p>Root parameters are available as soon as you create the routes that define them. A <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> function is only required with <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, where each root parameter must have at least one value or the build fails.</p>
<p>With a single root parameter:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={11,12,13} title="app/[lang]/layout.tsx"'><code>import { lang } from 'next/root-params'

export default async function RootLayout(props: LayoutProps&lt;'/[lang]'&gt;) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{props.children}&lt;/body&gt;
    &lt;/html&gt;
  )
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }]
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={11,12,13} title="app/[lang]/layout.js"'><code>import { lang } from 'next/root-params'

export default async function RootLayout({ children }) {
  return (
    &lt;html lang={await lang()}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }]
}</code></pre>
<p>With multiple root parameters, return a value for each:</p>
<pre data-lang='tsx title="app/[lang]/[locale]/layout.tsx"'><code>export async function generateStaticParams() {
  return [
    { lang: 'en', locale: 'us' },
    { lang: 'en', locale: 'uk' },
  ]
}</code></pre>
<h3 id="reading-root-parameters-in-a-nested-generatestaticparams">Reading root parameters in a nested <code>generateStaticParams</code></h3>
<p>Inside a nested segment's <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>, you can read a root parameter directly with its getter, instead of destructuring it from the <code>params</code> argument:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,4} title="app/[lang]/posts/[slug]/page.tsx"'><code>import { lang } from 'next/root-params'

export async function generateStaticParams() {
  const language = await lang()
  const posts = await fetch(
    \`https://api.example.com/posts?lang=\${language}\`
  ).then((res) =&gt; res.json())
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function Page() {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,4} title="app/[lang]/posts/[slug]/page.js"'><code>import { lang } from 'next/root-params'

export async function generateStaticParams() {
  const language = await lang()
  const posts = await fetch(
    \`https://api.example.com/posts?lang=\${language}\`
  ).then((res) =&gt; res.json())
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function Page() {
  // ...
}</code></pre>
<h2 id="root-parameters-and-other-route-parameters">Root parameters and other route parameters</h2>
<p>Root parameters are the route parameters from <a href="#/docs/app/glossary#dynamic-route-segments">dynamic segments</a> that appear in the path up to the root layout file. Other route parameters deeper in the route tree are accessed through the <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code> prop</a>.</p>
<p>Given this file structure:</p>
<ul>
<li><code>app/[lang]/layout.tsx</code> (root layout)</li>
<li><code>app/[lang]/posts/[slug]/page.tsx</code></li>
</ul>
<p>Only <code>lang</code> is a root parameter. <code>slug</code> is a regular route parameter:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,7} title="app/[lang]/posts/[slug]/page.tsx"'><code>import { lang } from 'next/root-params'

export default async function PostPage(
  props: PageProps&lt;'/[lang]/posts/[slug]'&gt;
) {
  const { slug } = await props.params
  const language = await lang()

  return (
    &lt;article&gt;
      &lt;p&gt;Language: {language}&lt;/p&gt;
      &lt;p&gt;Post: {slug}&lt;/p&gt;
    &lt;/article&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/[lang]/posts/[slug]/page.js"'><code>import { lang } from 'next/root-params'

export default async function PostPage({ params }) {
  const { slug } = await params
  const language = await lang()

  return (
    &lt;article&gt;
      &lt;p&gt;Language: {language}&lt;/p&gt;
      &lt;p&gt;Post: {slug}&lt;/p&gt;
    &lt;/article&gt;
  )
}</code></pre>
<h2 id="accessing-root-parameters-in-shared-code">Accessing root parameters in shared code</h2>
<p>Root parameter getters are module imports, they can be called from any Server Component or server-side utility, not just layouts and pages:</p>
<pre data-lang='tsx highlight={4} title="lib/get-translations.ts"'><code>import { lang } from 'next/root-params'

export async function getTranslations() {
  const language = await lang()
  // Load translations based on the root language parameter
  return import(\`@/locales/\${language}.json\`)
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You do not need to add <code>import 'server-only'</code> to files that use <code>next/root-params</code>. The import already fails at build time if used in a Client Component.</p>
</blockquote>
<h2 id="behavior-with-caching-directives">Behavior with caching directives</h2>
<p>Because root parameter getters are imported functions, Next.js can track which ones a <a href="#/docs/app/api-reference/directives/use-cache">cached</a> function uses. Only those root parameters become part of the <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">cache key</a>, so cache entries are not split across unrelated parameter values.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7} title="app/[lang]/components/cached-nav.tsx"'><code>import { lang } from 'next/root-params'

// The cache key for this function only includes \`lang\`,
// not every dynamic segment in the route.
async function getNavigation() {
  'use cache'
  const language = await lang()
  const res = await fetch(\`https://api.example.com/nav?lang=\${language}\`)
  return res.json()
}

export default async function CachedNav() {
  const nav = await getNavigation()
  return &lt;nav&gt;{/* render nav items */}&lt;/nav&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7} title="app/[lang]/components/cached-nav.js"'><code>import { lang } from 'next/root-params'

// The cache key for this function only includes \`lang\`,
// not every dynamic segment in the route.
async function getNavigation() {
  'use cache'
  const language = await lang()
  const res = await fetch(\`https://api.example.com/nav?lang=\${language}\`)
  return res.json()
}

export default async function CachedNav() {
  const nav = await getNavigation()
  return &lt;nav&gt;{/* render nav items */}&lt;/nav&gt;
}</code></pre>
<p>With the regular <code>params</code> prop, you would need to <code>await params</code> outside the cached function and pass the value in as an argument:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6,17} title="app/[lang]/page.tsx"'><code>import { lang } from 'next/root-params'

// With root params: call directly inside the cached function
async function getDataWithRootParams() {
  'use cache'
  const language = await lang()
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

// Without root params: await params outside, pass as argument
async function getDataWithParams(language: string) {
  'use cache'
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

export default async function Page(props: PageProps&lt;'/[lang]'&gt;) {
  const { lang: language } = await props.params
  const data = await getDataWithParams(language)
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6,17} title="app/[lang]/page.js"'><code>import { lang } from 'next/root-params'

// With root params: call directly inside the cached function
async function getDataWithRootParams() {
  'use cache'
  const language = await lang()
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

// Without root params: await params outside, pass as argument
async function getDataWithParams(language) {
  'use cache'
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
}

export default async function Page({ params }) {
  const { lang: language } = await params
  const data = await getDataWithParams(language)
  // ...
}</code></pre>
<h2 id="multiple-root-layouts">Multiple root layouts</h2>
<p>When an application has multiple root layouts with different parameters, getter functions are typed to account for usage in any of all possible routes. A parameter that does not exist in every root layout has the type <code>string | undefined</code>.</p>
<p>Given this file structure:</p>
<ul>
<li><code>app/dashboard/[id]/layout.tsx</code> (root layout with <code>id</code>)</li>
<li><code>app/marketing/layout.tsx</code> (root layout without <code>id</code>)</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/dashboard/[id]/page.tsx"'><code>import { id } from 'next/root-params'

export default async function DashboardPage() {
  const dashboardId = await id() // string | undefined
  return &lt;div&gt;Dashboard: {dashboardId}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/dashboard/[id]/page.js"'><code>import { id } from 'next/root-params'

export default async function DashboardPage() {
  const dashboardId = await id() // string | undefined
  return &lt;div&gt;Dashboard: {dashboardId}&lt;/div&gt;
}</code></pre>
<p>Since <code>id</code> does not exist in the marketing root layout, <code>await id()</code> returns <code>undefined</code> when accessed from marketing routes.</p>
<h2 id="catch-all-and-optional-catch-all-segments">Catch-all and optional catch-all segments</h2>
<p>Root parameters work with <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">catch-all and optional catch-all</a> segments:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/docs/[...path]/layout.tsx"'><code>import { path } from 'next/root-params'

export default async function DocsLayout(
  props: LayoutProps&lt;'/docs/[...path]'&gt;
) {
  const segments = await path() // string[] | undefined
  return (
    &lt;div&gt;
      &lt;nav&gt;Path: {segments?.join(' / ')}&lt;/nav&gt;
      {props.children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/docs/[...path]/layout.js"'><code>import { path } from 'next/root-params'

export default async function DocsLayout({ children }) {
  const segments = await path() // string[] | undefined
  return (
    &lt;div&gt;
      &lt;nav&gt;Path: {segments?.join(' / ')}&lt;/nav&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="returns">Returns</h2>
<p>Each root parameter getter returns a <code>Promise</code> that resolves to one of the following:</p>
<table>
<thead>
<tr>
<th>Segment type</th>
<th>Example</th>
<th>Return type</th>
</tr>
</thead>
<tbody><tr>
<td>Dynamic</td>
<td><code>[id]</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td>Catch-all</td>
<td><code>[...path]</code></td>
<td><code>string[]</code></td>
</tr>
<tr>
<td>Optional catch-all</td>
<td><code>[[...path]]</code></td>
<td><code>string[] | undefined</code></td>
</tr>
</tbody></table>
<p>If the parameter does not exist in the current route's root layout (see <a href="#/docs/app/api-reference/functions/next-root-params#multiple-root-layouts">Multiple root layouts</a>), the return type includes <code>undefined</code>.</p>
<h2 id="restrictions">Restrictions</h2>
<p>Most of these are permanent constraints of how root parameters work. The exception is <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, which are not supported yet but are planned for a future release.</p>
<h3 id="server-components-only">Server Components only</h3>
<p>Root parameter getters can only be used in Server Components:</p>
<pre data-lang="tsx"><code>// This will cause a build error
'use client'

import { lang } from 'next/root-params' // Error: Cannot import in Client Component</code></pre>
<h3 id="not-available-in-unstable_cache">Not available in <code>unstable_cache</code></h3>
<p>Calling a root parameter getter inside <code>unstable_cache</code> will throw a runtime error. Use <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code></a> instead.</p>
<pre data-lang="tsx"><code>import { lang } from 'next/root-params'
import { unstable_cache } from 'next/cache'

const getCachedData = unstable_cache(async () =&gt; {
  const language = await lang() // Error: Not supported inside unstable_cache
  return fetch(\`https://api.example.com/data?lang=\${language}\`)
})</code></pre>
<h3 id="not-available-in-server-actions">Not available in Server Actions</h3>
<pre data-lang="tsx"><code>import { lang } from 'next/root-params'

async function submitForm() {
  'use server'
  const language = await lang() // Error: Not supported in Server Actions
}</code></pre>
<h2 id="why-root-parameters-are-special">Why root parameters are special</h2>
<p>The <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a> is the top-level rendering boundary. The route parameters before it are shared by all routes under that root layout, which is what makes them safe to access from any Server Component in that tree. Route parameters deeper in the route vary depending on which child page is being rendered, so they are only available through the <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code> prop</a> in the page or layout that defines them.</p>
<pre data-lang="txt"><code>app/
  [lang]/              ← root parameter (shared by all routes below)
    layout.tsx         ← root layout
    page.tsx           ← has no slug, doesn't know about blog or store
    blog/
      [slug]/          ← route parameter
        page.tsx
    store/
      [...slug]/       ← catch-all route parameter with the same name
        page.tsx</code></pre>
<p>In this example, <code>lang</code> is the only root parameter. The <code>page.tsx</code> directly under the root layout has no <code>slug</code> at all. The blog and store branches both define <code>slug</code>, but with different segment types (<code>[slug]</code> vs <code>[...slug]</code>). Each route only knows about its own route parameters. The same name can have different types, different meanings, or not exist at all depending on the route. This is why route parameters below the root layout are accessed through the <code>params</code> prop rather than as global getters.</p>
<p>The exception is <a href="#/docs/app/api-reference/functions/next-root-params#multiple-root-layouts">multiple root layouts</a>. When different root layouts define different route parameters, the getter functions include <code>undefined</code> in their return type to account for routes where a given parameter may not exist.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>next/root-params</code> introduced.</td>
</tr>
</tbody></table>
<p>Related API references and conventions.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a>: API reference for the layout.js file.</li>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>: API reference for the generateStaticParams function.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a>: Use Dynamic Segments to read URL path params and generate routes from dynamic data.</li>
</ul>
`
})
